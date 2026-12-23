# cropRED add-on 0.1.15-beta

cropRED automates and logs a grow tent in Home Assistant: irrigation in crop steering phases, light, exhaust and climate with your own hardware, and a full grow diary from seed to harvest.

**Status: public beta.** cropRED runs a real grow every day, but it is new to other setups. It is an assistant, not an autopilot: watch what it does, especially in the first days after you bind your pumps, valves and lamps, and don't trust it blindly.

**Get started:** https://github.com/cropRED/cropred/blob/main/docs/getting-started/README.md

## Known limitations

- If a cropRED installation already exists (`packages/cropred_*.yaml`), the add-on refuses to start.
- At the first start the log shows cache and connection errors until Home Assistant is connected (about 5 seconds), and `401` errors from InfluxDB until the InfluxDB user and password are set in the add-on configuration.
- Helpers and dashboard come from an existing installation: start values of device-related settings (PPFD, drippers, pump dead time) are those of the reference system.
- File storage: folder `context/` in the persistent add-on folder.
- An update replaces `flows.json` (backup `flows.json.<old version>.bak`), the package and the dashboard.

## Your responsibility

cropRED is not legal advice. You are responsible for complying with the laws that apply to you, in particular the laws on growing cannabis.

## License

See `LICENSE.md`. The list of third-party components (`THIRD-PARTY-NOTICES`) is in the built image at `/opt/cropred/THIRD-PARTY-NOTICES` and accompanies every release.
