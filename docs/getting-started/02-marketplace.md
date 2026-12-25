# Step 2: Marketplace

**Goal:** Home Assistant has the integration **Node-RED Companion** and the six dashboard cards that the cropRED dashboard uses.

The Marketplace is built into Home Assistant and replaces HACS. You don't need HACS.

1. Open **Settings → Marketplace**.
2. The first time, it asks you to confirm the risk ("Before you install from the Marketplace"). Tick **I understand the risks and agree** and press **Continue**.

   <img src="../images/install-marketplace-risk-light.png" alt="The Marketplace asks to confirm the risk before the first install" width="400">

3. Search for **Node-RED Companion**, open it and press **Install**. A second question says "You install this at your own risk"; press **Install** there too. Every item in the Marketplace asks this once.
4. Install the six cards the same way. Search by the name in the left column; the Marketplace shows them with the name on the right:

   | Search for | Shown as |
   |---|---|
   | button-card | button-card |
   | vertical-stack-in-card | Vertical Stack In Card |
   | lovelace-multiline-text-input-card | Multiline Text Input Card |
   | custom-card-features | Custom Features for Home Assistant Cards |
   | card-mod | card-mod |
   | plotly-graph-card | Plotly Graph Card (draws all charts in the Cockpit) |

   After each install the page says the card "is installed and added to your dashboard resources", and a dialog asks you to reload the browser ("You need to reload your browser for the updated resources …"); press **Reload**. Clear the search field (✕) before the next search. If the Marketplace says **GitHub limit reached**, wait up to an hour and try again, or connect GitHub.
5. Add the integration: **Settings → Devices & services → Add integration**, search for **Node-RED**, choose **Node-RED Companion**, press **Submit**, then **Finish**. (Right after installing Node-RED Companion, its Marketplace page also offers a button **Set up** for the same thing.)

No restart is needed.

**Done when:** **Settings → Devices & services** lists the integration **Node-RED**, and **Settings → Marketplace → Installed** lists Node-RED Companion and the six cards.

---

← [Step 1 Home Assistant OS](01-home-assistant-os.md) · [Step 3 InfluxDB](03-influxdb.md) →
