# Module 5: Water with a Gardena pump

**Goal:** cropRED switches the pump that brings water from the tank to the pots.

## What you need

| Part | Note |
|---|---|
| Gardena pump of the holiday irrigation (spare part 01275-00.510.00) | sits in the water tank |
| Gardena control transformer with timer (spare part 01407-00.510.00) | powers the pump |
| Shelly smart plug | switches the transformer |
| Gardena Micro-Drip hoses and drippers | from the pump to the pots; reference grow: 4 Gardena drippers per pot, fixed 30 ml/min each (the start values in cropRED) |

> 💡 Bought as spare parts, pump and transformer cost about €120 together (Gardena shop, Dec 2026). A complete Gardena holiday irrigation set can be cheaper.

## Build

1. Put the pump in the tank and connect it to the transformer.
2. Plug the transformer into the Shelly.
3. **Set the Gardena timer to 1 minute.** It is the watchdog: whenever the Shelly switches on, the pump runs at most one minute – even if a switch-off command never arrives.
4. **With one pot:** pump → Micro-Drip hose → drippers. Then no valve is needed (the valve module is optional).
5. In cropRED the number of drippers and their flow per minute decide how many ml a shot gives; keep them in line with what you built: **Setup**, **Drippers** in the card of each slot, and **Flow per dripper** under **Settings**.

## In Home Assistant

As in module 1: Shelly app, Shelly integration, area **cropred**.

## In cropRED

In **Binding**, choose the Shelly switch for **Pump** (`irr_pump`) and press **Confirm**.
- **One pot, no valve:** bind the Shelly to the **Valve** of **Slot 01** (`slot01_water_valve`) instead and leave the pump role unbound. cropRED then counts the switch at the slot as pump and valve.

## Done when

At the first shot in P1 the pump runs for the shot length, and the slot card counts the water.

---

← [Your hardware](../05-your-hardware.md)
