# Module 1: Light on and off

**Goal:** the lamp follows the grow day – on at lights-on, off at lights-off. Your first success with cropRED.

## What you need

| Part | Note |
|---|---|
| Shelly smart plug (or one channel of a Shelly power strip) | switches the lamp |

> 💡 **Why Shelly and not Philips Hue?** The reference grow started with Hue. With the Hue bridge, Node-RED crashed again and again without a clear reason; others in the community report the same, and there was no fix. Shelly has run without problems since.

## Build

1. **Register the Shelly** in the Shelly app (Wi-Fi, firmware update).
2. Plug the lamp into the Shelly.

## In Home Assistant

1. Settings → Devices & services → add the **Shelly** integration; the plug appears.
2. Assign the device to the area **cropred**.
   > With a **power strip**, each socket is a device of its own: assign **each** socket to the area `cropred`. Home Assistant does not pass the area on from the strip to its sockets.

## In cropRED

1. In **Binding**, choose the Shelly switch for **Light on/off** (`light_on`) and press **Confirm**.
2. In the Cockpit, card **Phase timer**, set **Light on · P0** and **Light off · P3** and press **Apply** (details in step 7).
3. The **Event bus** in the Cockpit must be **live**.

## Done when

At lights-on the lamp switches on, at lights-off it switches off. In **Tent control** the switch shows *auto: light_on*.

---

← [Your hardware](../05-your-hardware.md)
