# Step 1: Home Assistant OS

**Goal:** Home Assistant OS runs on your machine and you can log in from the browser.

You need a machine for **Home Assistant OS**, 64-bit (amd64 or aarch64). cropRED is an app (add-on), so it needs Home Assistant OS.

1. Install Home Assistant OS with the official guide: <https://www.home-assistant.io/installation/>. Follow it as written; cropRED needs nothing special here.
2. Finish the onboarding (your user account, location, units).
3. Keep Home Assistant up to date: cropRED needs Core **2026.11.0 or newer** and does not install on older versions.
4. Make sure there is no earlier cropRED installation. On a fresh system there is none. If the folder `packages` in your configuration already holds files named `cropred_*.yaml`, the cropRED add-on refuses to start.

**Done when:** you can log in from the browser.

---

[Step 2 Marketplace](02-marketplace.md) →
