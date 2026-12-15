# Step 3: InfluxDB

**Goal:** an InfluxDB 1.x database named `cropred` exists, with a user that may read and write it.

cropRED writes every grow into this database. It does not create the database or the user itself.

1. Open **Settings → Apps → Install app**, search for **InfluxDB** and open **InfluxDB v1** ("InfluxDB 1.x time series database with Chronograf and Kapacitor"). Press **Install**, then **Start**.
2. Press **Open Web UI**. The web interface has a bar of icons on the left; the crown is **InfluxDB Admin**. Open it.

   <img src="../images/install-influxdb-admin-light.png" alt="InfluxDB Admin with the tabs Databases, Users, Queries and the button Create Database" width="600">

3. Tab **Databases**: press **Create Database**, type `cropred` and press the green check mark.
4. Tab **Users**: press **Create User**, enter a user name and a password of your choice and press **Create**.
5. The page of the new user opens. In the row `cropred` under **Database Permissions**, click **WRITE** and **READ** so that both are highlighted, then press **Apply Changes** at the top right.

   <img src="../images/install-influxdb-user-light.png" alt="The new user with WRITE and READ on cropred selected and the button Apply Changes" width="600">

6. Write down the user name and the password. You enter them in step 4.

**Done when:** the tab **Users** shows your user with **Read Write** in the column `cropred`. The final check comes later: in step 4 the point **InfluxDB** of the Cockpit card **Next step** turns green.

[Overview](README.md) · Back: [Step 2](02-marketplace.md) · Next: [Step 4 cropRED](04-install-cropred.md)
