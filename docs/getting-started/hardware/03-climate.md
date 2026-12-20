# Module 3: Temperature and humidity

**Goal:** cropRED knows the climate in the tent – at the canopy, near the pots, and if you like in the air that comes in and goes out.

## Where the sensors go

| Position | Role in cropRED | Where |
|---|---|---|
| **Canopy** | `env_canopy_temp_c`, `env_canopy_humidity_pct` | at the height of the plant tops, out of direct light |
| **Bottom** | `env_bottom_temp_c`, `env_bottom_humidity_pct` | low in the tent, near the pots |
| **Inflow** (optional) | `env_inflow_temp_c`, `env_inflow_humidity_pct` | at the air intake |
| **Outflow** (optional) | `env_outflow_temp_c`, `env_outflow_humidity_pct` | at the exhaust |

Start with the canopy; add the others when you want to see more.

## What you need

One ESP (D1 Mini, ESP8266) per position, and one of these sensors. Both work well:

| Sensor | Note |
|---|---|
| **SHT35** (I²C module) | the smaller, neater sensor |
| **DHT22** (as a module, with pull-up on board) | the classic |

One ESP per sensor is a choice, not a must: several sensors could share one ESP. Separate ESPs keep them independent – if one fails or is moved, the others keep running.

## Build

- **SHT35:** **VCC** to **3V3**, **GND** to **GND**, **SDA** to **D2** (GPIO4), **SCL** to **D1** (GPIO5).
- **DHT22:** **VCC** to **3V3**, **GND** to **GND**, **DATA** to **D3**.

## ESPHome

Both variants share the same head (`esphome`, `esp8266: board: d1_mini`, `logger`, `api` with `!secret`, `ota`, `wifi` – the [common head](../05-your-hardware.md#esphome-the-common-head) of step 5). Then:

**SHT35**

```yaml
i2c:
  sda: GPIO4
  scl: GPIO5

sensor:
  - platform: sht3xd
    temperature:
      name: "Canopy Temperature"
    humidity:
      name: "Canopy Humidity"
    address: 0x44
    update_interval: 15s
```

**DHT22**

```yaml
sensor:
  - platform: dht
    pin: D3
    temperature:
      name: "Canopy Temperature"
    humidity:
      name: "Canopy Humidity"
    model: DHT22_TYPE2   # if it reads nothing, try: DHT22
    update_interval: 60s
```

Name each device after its position (`sth-canopy`, `sth-bottom`, …), so you find it again in Binding.

## In Home Assistant

1. Settings → Devices & services: the device appears under **Discovered** → **Configure**.
2. Assign the device to the area **cropred**.

## In cropRED

In **Binding**, card **Climate**, choose temperature and humidity for each position you have (for example *Canopy Temperature* for the role **Canopy temperature**, `env_canopy_temp_c`). Sensors need no Confirm.

## Done when

The card **Climate · canopy** in the Cockpit shows temperature and humidity for each bound position.

---

← [Your hardware](../05-your-hardware.md)
