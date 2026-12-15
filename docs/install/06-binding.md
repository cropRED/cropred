# Step 6: Binding

**Goal:** each role you have points to a device, and every switch is confirmed.

Open the dashboard **cropRED**, view **Binding** (the plug icon at the top). It has one card per part of the tent, in the order of the Cockpit: Water, Light, Exhaust, Climate, Camera, Slot 01 to Slot 04. The line at the top sums it up: put the device in area **cropred** → choose the entity → **Confirm** (switches only). Out of the box no role is bound.

<img src="../images/binding-light.png" alt="Binding, light mode" width="600">

For each role you have:

1. **Choose the entity.** Tap the entity line below the role name (it says **none** at first). For a switch it first asks "Are you sure?"; press **OK**. A dialog opens (for example "Bind light_on Entity"): open its list, pick your device and close the dialog (✕). The list only offers entities in the area `cropred` that fit the role (step 5).
2. **Switch the role on.** Tap **inactive** below the selection; for a switch, confirm with **OK**. It now says **active**, and a switch shows **pending**.
3. **Switches only: press Confirm.** The orange button **Confirm** appears while the role is **pending**; press it and confirm with **OK**. The status turns **ok**.

   <img src="../images/install-binding-confirm-light.png" alt="The role Light on/off is active and pending, with the button Confirm" width="320">

   Until you confirm, cropRED does not switch the new device. This also holds when you change a binding later: the old device stays in use until you press Confirm.

Leave **adjust** as it is: a fresh installation sets it for you (on/off for switches, brightness % for dimmers).

The status next to each role:

| Status | Meaning |
|---|---|
| ok | bound, active, the device answers |
| silent | bound, but no new value for a while |
| pending | a switch waits for **Confirm** |
| unavailable | the device does not answer |
| missing | the chosen entity no longer exists |
| inactive | the role is switched off |

**only open** at the top hides the roles that are ok, silent or inactive.

**Central pump is optional.** If each pot has its own pump, bind it as the slot's **Valve** and leave **Pump** unbound. cropRED then counts the water from that device alone. A pump per pot should switch itself off after a safe time in the device: if Home Assistant or the app restarts in the middle of a shot, cropRED cannot switch it off until the next shot.

What you don't bind doesn't show up in the Cockpit.

**Done when:** **Light on/off** and the **Valve** of each pot you will use show **ok** and **active**. The card **Next step** in the Cockpit no longer asks you to bind or confirm a role.

[Overview](README.md) · Back: [Step 5](05-hardware.md) · Next: [Step 7 Phase timer and watering](07-phase-timer-and-watering.md)
