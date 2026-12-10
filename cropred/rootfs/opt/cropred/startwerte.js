// cropRED: start values for the settings helpers, set once per helper and installation.
// List: /opt/cropred/startwerte.json ({ "input_number.cfg_p0_duration_min": 90, ... }), built from the settings catalogue.
// State: <add-on config>/.cropred_startwerte.json ({ "done": [entity ids] }), written by init-cropred:
//   fresh installation -> { "done": [] }; existing installation without this file -> { "done": "ALL" } (mark everything as done, set nothing).
// Rules: a helper is set only if it exists in Home Assistant and still has its fresh value (input_number: its minimum; input_select: "none" or
// the first option). A value the user already changed is never overwritten; the helper is marked as done either way. Helpers added in a later
// version are not in "done" yet and get their start value then. Errors are logged and never stop the add-on.
'use strict';
const fs = require('fs');

function fresh(st) {
    const a = st.attributes || {};
    if (st.entity_id.startsWith('input_number.')) { return Number(st.state) === Number(a.min); }
    if (st.entity_id.startsWith('input_select.')) { return st.state === 'none' || st.state === (a.options || [])[0] || st.state === 'unknown'; }
    return false;
}

function call(entity, value) {
    const domain = entity.split('.')[0];
    if (domain === 'input_number') { return { domain, service: 'set_value', data: { entity_id: entity, value: Number(value) } }; }
    if (domain === 'input_select') { return { domain, service: 'select_option', data: { entity_id: entity, option: String(value) } }; }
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
    // Home Assistant may still be starting: wait up to 10 minutes for its API. Helpers that do not exist yet (package not loaded before the
    // first restart of Home Assistant) stay open and are set at a later start.
    for (let i = 0; i < 60; i++) {
        try { const r = await fetch(base + '/', { headers: { Authorization: 'Bearer ' + (process.env.SUPERVISOR_TOKEN || '') } }); if (r.ok) { break; } } catch (e) { /* not reachable yet */ }
        await new Promise(r => setTimeout(r, 10000));
    }
    const res = await apply(list, state, api, log);
    fs.writeFileSync(stateFile, JSON.stringify({ done: res.done }, null, 1) + '\n');
    log('Start values: ' + res.changed.length + ' helper(s) handled, ' + res.done.length + ' of ' + Object.keys(list).length + ' done.');
}

module.exports = { apply, fresh, call };
if (require.main === module) { main().catch(e => console.log('[cropred] Start values failed: ' + e.message)); }
