# Module 9 (optional): Camera

**Goal:** the Cockpit shows a picture of the tent – a still image that refreshes, and the live view on a long press.

## What you need

A camera that Home Assistant can integrate. Reference grow: **Reolink E1**, with the Reolink integration of Home Assistant.

## In Home Assistant

1. Settings → Devices & services → add the **Reolink** integration (it usually finds the camera on its own).
2. **Enable the entities you need.** Out of the box the Reolink integration only turns on the *Fluent* stream (low resolution); *Clear* (high resolution) and the snapshot entities (*Snapshots Fluent*, *Snapshots Clear*) are off. Settings → Devices & services → Reolink → the camera → entities → enable *Clear* and *Snapshots Clear* (or the Fluent ones).
3. If streams stay missing: in the camera's own settings (Reolink app) the network services (HTTP/HTTPS, RTSP, ONVIF) may be switched off; recent firmware turns them off by default.
4. Assign the device to the area **cropred**.

## In cropRED

In **Binding**, choose the snapshot entity for **Still image** (`cam_still`) and the stream for **Live image** (`cam_live`). Cameras need no Confirm.

## Done when

The **Camera** card in the Cockpit shows the picture and refreshes about every 10 seconds; a long press opens the live view.

---

← [Your hardware](../05-your-hardware.md)
