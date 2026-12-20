# Module 8: Drain sensor

**Goal:** cropRED notices when water runs out at the bottom of the pot. The first drain ends the P1 shots of the pot and marks field capacity.

## What you need

| Part | Note |
|---|---|
| [DrainMaster drainage stand with tray](https://drain-master.de/produkt/drainmaster-abtropfstaender/) | one per pot; the standard size (24 × 24 cm) suits pots up to about 11–15 l, the XL size larger pots |
| Capacitive soil moisture sensor v1.2, sealed in epoxy | one per pot, sealed as in the [soil moisture module](07-soil-moisture.md) |
| 2 plastic standoffs of different length, with plastic screws (M2.5 or M3) | from PCB accessories |
| Hard glue (e.g. UHU hart) | |
| ESP32 (e.g. ESP32 Dev Kit) and an ADS1115 board | one for up to four pots: the ADS1115 has four analog inputs |
| Drill, 2.5 mm | |

## Build

1. **Drill two holes** (2.5 mm) into the DrainMaster stand, one in front of its drain opening and one behind it.
2. **Screw the two standoffs** into the holes, hanging down under the stand. No sealing needed.
3. **Glue the sealed sensor** onto the two standoffs, the electronics at the short standoff. Because the standoffs differ in length, the sensor hangs at a slant: drain water falls on it and runs off to the tip, away from the electronics, instead of standing on it. So the sensor reads *wet* while water flows and dries again quickly afterwards.

   <img src="../../images/drain-mount.svg" alt="Side view: pot on the DrainMaster stand, the sealed sensor hangs slanted on a short and a long standoff below the drain opening of the stand, electronics at the high end" width="900">
4. **Wiring:** ADS1115 **SDA** to **GPIO21**, **SCL** to **GPIO22**, **VDD** to **3V3**, **GND** to **GND**; the sensors' **AOUT** to **A0**–**A3** (pot 1–4), their **VCC** to **3V3**, **GND** to **GND**.

## ESPHome

```yaml
esphome:
  name: 4p-drain-01
  friendly_name: 4P-Drain-01

esp32:
  board: esp32dev
  framework:
    type: arduino

logger:
  baud_rate: 0

api:
  encryption:
    key: !secret drain_01_api_key

ota:
  - platform: esphome

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password

i2c:
  sda: GPIO21
  scl: GPIO22

ads1115:
  - address: 0x48

sensor:
  - platform: ads1115
    multiplexer: 'A0_GND'
    gain: 4.096
    name: "Drain Detect 01"
    id: drain_moisture_1
    update_interval: 60s
    filters:
      - calibrate_linear:
          - 2.15 -> 0.0     # dry
          - 1.00 -> 100.0   # wet
      - clamp:
          min_value: 0.0
          max_value: 100.0
    unit_of_measurement: "%"
    accuracy_decimals: 1
  # the same for A1_GND (02), A2_GND (03), A3_GND (04)
```

The voltages for *dry* and *wet* fit the reference sensors. Check your own: read the voltage once dry and once with the sensor wet, and put those two values into `calibrate_linear`.

## In Home Assistant

1. Settings → Devices & services: the device appears under **Discovered** → **Configure**.
2. Assign the device to the area **cropred**.

## In cropRED

In **Binding**, choose *Drain Detect 01* for the **Drain sensor** of **Slot 01** (`slot01_drain_adc`), 02 for Slot 02 and so on. Sensors need no Confirm.

## Done when

Pour a little water over the sensor: the value jumps up (from about 0 % towards 100 %) and falls again when it dries. During a run, the slot card shows **Drain in term**.

---

← [Your hardware](../05-your-hardware.md)
