# Module 4: Dimmer for light and exhaust (0–10 V)

**Goal:** cropRED sets the brightness of the lamp and the speed of the exhaust fan in %, not just on and off.

One board with two channels does both: channel 0 for the light, channel 1 for the fan. Use one or both.

## What you need

| Part | Note |
|---|---|
| ESP32 (e.g. ESP32 Dev Kit) | |
| GP8403 board (I²C DAC, two outputs 0–10 V) | |
| Lamp with a 0–10 V dim input | reference grow: SanLight EVO 60; its dim input takes a Wieland plug (RST20i3 series) that matches the socket on the lamp – compare with your socket before you order (the community thread below names RST20i3F for the EVO series) |
| EC fan with a 0–10 V input | reference grow: Prima Klima PK125-ECblue, connected with a standard RJ45 patch cable (T568B) |

> The GP8403 only delivers the control signal. Lamp and fan keep their own power supply.

## Build

1. **ESP32 to GP8403:** **SDA** to **GPIO21**, **SCL** to **GPIO22**, **GND** to **GND**, **VCC** to **5V**.
2. **Light (SanLight EVO):** **VOUT0** to **dim+**, **GND** to **dim−** of the lamp. Which pin of the Wieland plug is dim+ and dim− is shown in the [Home Assistant community thread "Controlling SANLight Grow room LED lights with HomeAssistant"](https://community.home-assistant.io/t/controlling-sanlight-grow-room-led-lights-with-homeassistant/560189), confirmed there by SanLight support.
3. **Fan (Prima Klima PK125-ECblue, RJ45, T568B):**

   | GP8403 | RJ45 pin | Wire |
   |---|---|---|
   | **VOUT1** | **4** | blue |
   | **GND** | **5** | white-blue |
   | – | 3 (white-green, +10 V output of the fan) | **leave free** |
   | – | 7 / 8 | **do not bridge** |

   > ⚠️ The manufacturer's RJ45 sheet does not match this fan; the pins above are measured on the real device. Pin 3 is a 10 V *output* – do not connect VOUT or GND to it.
4. **Set the trimmer P1 on the fan's board to about 25 %** (only with the mains plug pulled: the board carries 230 V). Fan and external signal follow "the higher value wins": P1 is the minimum speed and the fallback if ESP, Wi-Fi or Home Assistant fail. From the factory P1 may sit at 100 % – then the fan ignores any external signal and the input looks dead. DAC values below the P1 setting have no effect.

> **Shelly Dimmer 0/1-10V does not work here.** It is a passive dimmer (it pulls a voltage down), but the fan's input needs an active 0–10 V source like the GP8403.
>
> **Other EC fans:** check the trimmer first, then measure all pins against the fan's 10 V output to find ground, input and output. Change one thing at a time.

## ESPHome

Head as in [step 5](../05-your-hardware.md#esphome-the-common-head) (`esphome`, `logger`, `api` with `!secret`, `ota`, `wifi`), with `esp32: board: esp32dev`. Then:

```yaml
i2c:
  sda: GPIO21
  scl: GPIO22

gp8403:
  id: my_gp8403
  voltage: 10V          # output range 0–10 V for both channels
  address: 0x5f         # set by the DIP switches on the board; check with an I²C scan

output:
  - platform: gp8403
    id: dim_light
    gp8403_id: my_gp8403
    channel: 0
  - platform: gp8403
    id: dim_fan
    gp8403_id: my_gp8403
    channel: 1

light:
  - platform: monochromatic
    output: dim_light
    name: "Light dimmer"
    gamma_correct: 1     # keep it: 40 % = 4 V

fan:
  - platform: speed
    output: dim_fan
    name: "Exhaust dimmer"
    speed_count: 100
```

**Good to know**
- **Keep `gamma_correct: 1`.** Without it, 40 % gives about 0.8 V instead of 4 V.
- If the fan runs at full speed at 0 V, add `inverted: true` to its output.
- After a restart the GP8403 starts at 0 V; the fan then runs at its trimmer minimum.
- Mount the fan decoupled (straps or rubber) with a flexible hose; at 30–40 % it is much quieter than at full speed.

## In Home Assistant

1. Settings → Devices & services: the device appears under **Discovered** → **Configure**.
2. Assign the device to the area **cropred**.

## In cropRED

1. In **Binding**, choose *Light dimmer* for **Light dimmer** (`light_dimmer_pct`) and *Exhaust dimmer* for **Exhaust dimmer** (`env_exhaust_dimmer_pct`), each with **Confirm**.
2. The light: in **Program** of the **Light** card in the Cockpit set up to four steps, each a phase (P0 to P2), minutes after the phase start and a dimmer value in %, for example 20 % at P0 + 0 and 50 % at P0 + 5. While the light is off (P3) the dimmer is 0 %.
3. The fan: in **Program** of the **Exhaust** card choose the target *Dimmer* and a % for each step, or use the slider in the **Exhaust** card. Or choose *Temp* (below).

## Target Temp: more air when the canopy gets warm

With *Temp* a step has two values in the **Exhaust** card: **%**, the base level, and **max °C**. The fan never runs below the base level. When the canopy is warmer than max °C, cropRED adds a boost on top: fast up while it is warm, slowly down once it cools. It needs the canopy temperature (`env_canopy_temp_c`, [Module 3](03-climate.md)). The rest is set once for the tent in **Setup → Settings**, group *Exhaust · target Temp*:

| Setting | Start value | What it does |
|---|---|---|
| **Average** | 5 min | The canopy temperature is averaged over this time; one odd reading does not move the fan. |
| **Gain** | 5 %/°C | The boost aims at gain × (average − max °C): 1 °C too warm means 5 % more. |
| **Cap** | 60 % | Temp never raises the dimmer above this. A base level above the cap stays. |
| **Rate up** | 5 %/min | The boost rises by at most this per minute while it is warmer than max °C and not getting cooler. |
| **Rate down** | 1 % | The boost falls by this while the temperature falls, or once it is below max °C minus the hysteresis… |
| **Rate down interval** | 2 min | …every this many minutes. |
| **Trend window** | 3 min | Rising, steady or falling: the average now against the average this many minutes ago. |
| **Trend deadband** | 0.1 °C | A smaller change counts as steady. |
| **Hysteresis** | 0.5 °C | Between max °C minus this and max °C the boost holds, unless the temperature falls. |

The **Exhaust** card shows the line, for example "Temp · 28 °C ↑ (max 27) · +5 %" (↑ rising, ↓ falling, → steady). A new base level applies at once. After a restart of Node-RED the boost starts at 0.

**Example** with the start values, base level 40 %, max 27 °C:

- The average reaches 28.0 °C and is rising: the boost aims at 5 × 1.0 = 5 % and gets there in one minute. The fan runs at 45 %.
- 28.6 °C, still rising: the aim is 8 %, one minute later 48 %.
- Now the air helps, the average is 0.2 °C lower than 3 minutes ago: the boost falls by 1 % every 2 minutes, 47 %, 46 %, …
- At 26.8 °C, steady: the boost holds (between 26.5 and 27 °C).
- Below 26.5 °C it keeps falling until the fan is back at 40 %. At 40 °C the dimmer would stop at the cap, 60 %.

## Done when

With a multimeter on VOUT0 (or VOUT1) against GND: 40 % gives 4.0 V, 90 % gives 9.0 V. The lamp dims, the fan changes speed.

---

← [Your hardware](../05-your-hardware.md)
