# cropRED Add-on, Probe 0.0.1-probe

**Nur auf einem Testsystem installieren:** frisches Home Assistant OS, eigene leere InfluxDB, keine echten Geräte, kein Backup einer laufenden Anlage. Liegt schon eine cropRED-Installation vor (`packages/cropred_*.yaml`), startet das Add-on nicht.

## Voraussetzungen auf dem Testsystem

| Was | Version |
|---|---|
| Home Assistant OS / Core | 18.4 / 2026.11.2 |
| Add-on InfluxDB (1.x) | 6.0.1 |
| Integration „Node-RED Companion“ (Marketplace) | 5.0.0 |
| Karte button-card | 7.0.1 |
| Karte vertical-stack-in-card | 1.1.4 |
| Karte apexcharts-card | 2.2.3 |
| Karte lovelace-multiline-text-input-card | 1.0.8 |
| Karte custom-card-features | 4.11.3 |
| Karte card-mod | 4.2.1 |

## Installation

1. InfluxDB-Add-on installieren und starten. Darin die Datenbank `cropred` und einen Benutzer mit Rechten darauf anlegen (diese Probe legt beides nicht selbst an).
2. Das Add-on bereitstellen, auf einem von zwei Wegen:
   - Repository: **Einstellungen → Add-ons → Add-on Store → ⋮ → Repositories** und `https://github.com/cropRED/cropred` eintragen (setzt voraus, dass Repository und Image öffentlich sind).
   - Lokal: den Ordner `cropred` aus dem Zip nach `/addons/` des Testsystems kopieren (Samba oder Terminal & SSH), dann **⋮ → Nach Updates suchen**.
3. **cropRED** installieren (ein lokaler Bau dauert einige Minuten).
4. Add-on starten. Es schreibt `packages/cropred.yaml` und `dashboards/growbox.yaml` in die HA-Konfiguration.
5. In `configuration.yaml` ergänzen (vorhandene Blöcke erweitern, nicht doppelt anlegen):

   ```yaml
   homeassistant:
     packages: !include_dir_named packages

   lovelace:
     dashboards:
       growbox-dashboard:
         mode: yaml
         filename: dashboards/growbox.yaml
         title: cropRED
         show_in_sidebar: true
         require_admin: false
   ```

6. Konfiguration prüfen, Home Assistant neu starten, Add-on neu starten.
7. cropRED in der Seitenleiste öffnen (Node-RED-Editor): im InfluxDB-Konfig-Knoten Benutzer und Passwort eintragen und deployen. Zugangsdaten nie in Dateien schreiben.
8. Bereich (Area) `cropred` anlegen und die Geräte oder Attrappen zuordnen. Ab Werk ist keine Rolle gebunden: im Dashboard unter Binding je Rolle die Entity wählen; Aktoren werden erst nach **Confirm** wirksam.

## Grenzen dieser Probe

- Helfer und Dashboard stammen aus einer bestehenden Anlage: Startwerte passen nicht unbedingt, das Dashboard zeigt teils feste Gerätenamen.
- Logos und Versionsanzeige fehlen.
- Datei-Speicher: Ordner `context/` im dauerhaften Add-on-Ordner (`addon_configs/…_cropred/`).
- Ein Update ersetzt `flows.json` (Sicherung `flows.json.<alte Version>.bak`), Paket und Dashboard.

## Lizenz

Siehe `LICENSE.md`. Die Liste der Drittkomponenten (`THIRD-PARTY-NOTICES`) liegt im gebauten Image unter `/opt/cropred/THIRD-PARTY-NOTICES` und liegt jedem Release bei.
