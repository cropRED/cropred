// cropRED: start values for the settings helpers, set once per helper and installation.
// List: /opt/cropred/startwerte.json ({ "input_number.cfg_p0_duration_min": 90, ... }), built from the settings catalogue.
// State: <add-on config>/.cropred_startwerte.json ({ "done": [entity ids], "fresh": true|absent }), written by init-cropred:
//   fresh installation -> { "done": [], "fresh": true }; existing installation without this file -> { "done": "ALL" } (mark everything as done, set nothing).
// Switches (input_boolean, e.g. the event bus, decision 10.12.2026 "F4") get their start value only on a fresh installation ("fresh": true): an update
// never switches on something the user may have switched off on purpose. The same holds for the adjustment of the actuator roles
// (input_select.bind_<role>_transform, decision 13.12.2026): an update never changes how an existing installation drives its devices.
// Rules: a helper is set only if it exists in Home Assistant and still has its fresh value (input_number: its minimum; input_select: "none" or
// the first option). A value the user already changed is never overwritten; the helper is marked as done either way. Helpers added in a later
// version are not in "done" yet and get their start value then. Errors are logged and never stop the add-on.
'use strict';
const fs = require('fs');

const FRESH_ONLY = /^input_select\.bind_[a-z0-9_]+_transform$/;   // adjustment of the actuator roles: only on a fresh installation

function fresh(st) {
    const a = st.attributes || {};
    if (st.entity_id.startsWith('input_number.')) { return Number(st.state) === Number(a.min); }
    if (st.entity_id.startsWith('input_select.')) { return st.state === 'none' || st.state === (a.options || [])[0] || st.state === 'unknown'; }
    if (st.entity_id.startsWith('input_boolean.')) { return st.state === 'off' || st.state === 'unknown'; }
    return false;
}

function call(entity, value) {
    const domain = entity.split('.')[0];
    if (domain === 'input_number') { return { domain, service: 'set_value', data: { entity_id: entity, value: Number(value) } }; }
    if (domain === 'input_select') { return { domain, service: 'select_option', data: { entity_id: entity, option: String(value) } }; }
    if (domain === 'input_boolean' && ['on', 'off'].includes(String(value))) { return { domain, service: String(value) === 'on' ? 'turn_on' : 'turn_off', data: { entity_id: entity } }; }
    return null;
}

// api: { getState(entity) -> state object or null, callService(domain, service, data) }, log(text)
async function apply(list, state, api, log) {
    const done = new Set(state.done === 'ALL' ? Object.keys(list) : (Array.isArray(state.done) ? state.done : []));
    const changed = [];
    for (const entity of Object.keys(list)) {
        if (done.has(entity)) { continue; }
        let st;
        try { st = await api.getState(entity); } catch (e) { log('Start value skipped (Home Assistant not reachable): ' + entity + ' - ' + e.message); continue; }
        if (!st) { continue; }   // helper does not exist (yet): try again at the next start
        const c = call(entity, list[entity]);
        if (!c) { log('Start value skipped (unsupported domain): ' + entity); done.add(entity); changed.push(entity); continue; }
        if (c.domain === 'input_boolean' && state.fresh !== true) { log('Start value skipped (switch, not a fresh installation): ' + entity); done.add(entity); changed.push(entity); continue; }
        if (FRESH_ONLY.test(entity) && state.fresh !== true) { log('Start value skipped (role adjustment, not a fresh installation): ' + entity); done.add(entity); changed.push(entity); continue; }
        if (!fresh(st)) {
            log('Start value kept (already set): ' + entity + ' = ' + st.state);
        } else {
            try { await api.callService(c.domain, c.service, c.data); log('Startwert gesetzt: ' + entity + ' = ' + list[entity]); }
            catch (e) { log('Start value failed: ' + entity + ' - ' + e.message); continue; }
        }
        done.add(entity); changed.push(entity);
    }
    return { done: Array.from(done).sort(), changed };
}

function supervisorApi(token, base) {
    const h = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
    return {
        async getState(entity) {
            const r = await fetch(base + '/states/' + entity, { headers: h });
            if (r.status === 404) { return null; }
            if (!r.ok) { throw new Error('HTTP ' + r.status); }
            return r.json();
        },
        async callService(domain, service, data) {
            const r = await fetch(base + '/services/' + domain + '/' + service, { method: 'POST', headers: h, body: JSON.stringify(data) });
            if (!r.ok) { throw new Error('HTTP ' + r.status); }
        }
    };
}

async function main() {
    const listFile = process.env.CROPRED_STARTWERTE || '/opt/cropred/startwerte.json';
    const stateFile = process.env.CROPRED_STARTWERTE_STATE || '/config/.cropred_startwerte.json';
    const base = process.env.CROPRED_HA_API || 'http://supervisor/core/api';
    const log = t => console.log('[cropred] ' + t);
    let list, state;
    try { list = JSON.parse(fs.readFileSync(listFile, 'utf8')); } catch (e) { log('Start values: no list (' + e.message + ')'); return; }
    try { state = JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch (e) { log('Start values: no state file, nothing set'); return; }
    const api = supervisorApi(process.env.SUPERVISOR_TOKEN || '', base);
    // Befund 34 (10.12.2026): At the first start the helpers do not exist yet (the package is loaded only after the first restart of Home Assistant).
    // The service therefore repeats every 30 s until every helper is done, at most 2 hours, without a restart of the add-on. While Home Assistant is
    // not reachable (starting, restarting) a round is skipped silently. Example: first start 20:37 -> 0 done; restart of Home Assistant 20:38 -> next
    // round after it -> 34 done, service rests. Helpers still missing after 2 hours are set at a later start.
    const total = Object.keys(list).length;
    const up = async () => { try { const r = await fetch(base + '/', { headers: { Authorization: 'Bearer ' + (process.env.SUPERVISOR_TOKEN || '') } }); return r.ok; } catch (e) { return false; } };
    const rounds = Number(process.env.CROPRED_STARTWERTE_ROUNDS || 240), pause = Number(process.env.CROPRED_STARTWERTE_PAUSE_MS || 30000);
    let done = state.done === 'ALL' ? Object.keys(list) : (Array.isArray(state.done) ? state.done : []);
    for (let i = 0; i < rounds; i++) {
        if (await up()) {
            const res = await apply(list, { done, fresh: state.fresh }, api, log);
            done = res.done;
            if (res.changed.length || i === 0) {
                fs.writeFileSync(stateFile, JSON.stringify(Object.assign({ done }, state.fresh === true ? { fresh: true } : {}), null, 1) + '\n');
                log('Start values: ' + res.changed.length + ' helper(s) handled, ' + done.length + ' of ' + total + ' done.');
            }
            if (done.length >= total) { return; }
        }
        await new Promise(r => setTimeout(r, pause));
    }
    log('Start values: ' + (total - done.length) + ' helper(s) still missing; they are set at a later start of the add-on.');
}

module.exports = { apply, fresh, call, main, FRESH_ONLY };
if (require.main === module) { main().catch(e => console.log('[cropred] Start values failed: ' + e.message)); }
