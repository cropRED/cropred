# Module 6 (optional): Valves for up to four pots

**Goal:** one pump waters up to four pots, each with its own valve, so every pot gets its own shots.

## What you need

| Part | Note |
|---|---|
| D1 Mini (ESP8266) | controls the valves |
| 4 × mini solenoid valve, 5 V, for 6 mm hose, **normally closed** | small plastic valve body with hose barbs, metal coil, short red/black cable with a 2-pin plug; if power or the ESP fails, the valves stay shut and no pot floods |
| 8-channel driver board with built-in flyback diodes | switches the valves; two channels in parallel per valve, so the driver is not overloaded |
| 12 V plug-in power supply and a step-down module to 5 V | power for the D1 Mini and the valves |
| Gardena Micro-Drip hoses, T-pieces | pump to the four valves in parallel, each valve to its pot |

<img src="../../images/valve.svg" alt="Mini solenoid valve: 5 V coil, valve body with hose barbs in and out, red/black cable with a 2-pin plug; normally closed" width="520">

## Build

1. **Power:** 12 V supply → step-down module → 5 V for the D1 Mini (5V pin) and the valves.
2. **Driver:** the D1 Mini pins **D5, D6, D1, D2** drive the inputs of the driver (valve 1–4); each valve hangs on **two driver channels in parallel**. The flyback diodes of the driver protect it when a valve coil switches off.
3. **Water:** the pump's hose splits into four (in parallel), one valve per pot, then Micro-Drip hose and drippers to the pot.

<img src="../../images/valve-module.svg" alt="Wiring of the valve module: 12 V supply, step-down to 5 V, D1 Mini pins D5, D6, D1, D2 to the driver inputs in pairs, driver outputs in pairs to the minus side of valves 1–4, valves on +5 V, driver COM on +5 V; below the water path from the pump through valves 1–4 to pots 1–4" width="900">

## ESPHome

Head as in [step 5](../05-your-hardware.md#esphome-the-common-head) (`esp8266: board: d1_mini`). Then, for each pot (here pot 1; pots 2–4 with D6, D1, D2):

```yaml
switch:
  - platform: gpio
    pin: D5
    id: relais_1
    internal: true             # not shown in HA; the valve below is
    restore_mode: ALWAYS_OFF   # closed after every start

valve:
  - platform: template
    name: "Pot_1"
    lambda: |-
      return id(relais_1).state ? VALVE_OPEN : VALVE_CLOSED;
    open_action:
      - switch.turn_on: relais_1
    close_action:
      - switch.turn_off: relais_1
```

The valve reports the state of its output, not a guess.

## In Home Assistant

1. Settings → Devices & services: the device appears under **Discovered** → **Configure**.
2. Assign the device to the area **cropred**.

## In cropRED

In **Binding**, choose *Pot_1* for the **Valve** of **Slot 01** (`slot01_water_valve`), *Pot_2* for Slot 02 and so on, each with **Confirm**. The pump stays on `irr_pump` (pump module).

## Done when

In **Binding** each **Valve** shows **ok**. During a run, at the first shot in P1, only the valve of that slot opens.

---

← [Your hardware](../05-your-hardware.md)
