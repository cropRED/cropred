# Module 2: Exhaust on and off

**Goal:** the Shelly is the main switch of the exhaust fan, by hand. cropRED never switches it by itself.

## What you need

| Part | Note |
|---|---|
| Shelly smart plug (or one channel of a Shelly power strip) | switches the exhaust fan |

## Build and Home Assistant

As in module 1: register the Shelly in the Shelly app, add it with the Shelly integration, assign it (or its socket) to the area **cropred**.

## In cropRED

1. In **Binding**, choose the Shelly switch for **Exhaust on/off** (`env_exhaust_on`) and press **Confirm**.
2. The **Exhaust** card in the Cockpit shows this switch as *manual*. Off cuts the power of the fan; nothing switches it back on automatically.
3. The exhaust program (**Program** in the **Exhaust** card; out of the box *Fan auto* in every phase) does not use this switch. It works through the roles **Exhaust direct** and **Exhaust high**, or through the dimmer (module 4).

## Done when

The **Exhaust** card shows *manual · on*, and its switch turns the fan off and on again.

---

← [Your hardware](../05-your-hardware.md)
