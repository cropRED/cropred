# Dryback

Overnight the pot gives water back to the plant and the air. The next morning cropRED waters it back up to the first drain. That water, counted from lights-on to the first drain, is the **refill**: how much the pot dried back since the last shot of the day before.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/dryback-dark.png">
  <img src="images/dryback-light.png" alt="The Cockpit of a real run on 19.11. at 08:20 with the numbers 1 to 5 on the dryback: the curve below FC, the FC line, the raw sensor value, Dryback now and last night's values" width="900">
</picture>

The picture is slot 01 of a real run on 19.11. at 08:20, with the 3.5 days before; the header on top shows the same moment. The numbers are explained in the [README](../README.md).

## The ml are the truth, the % are the scale

- **Refill (ml):** counted from the shots, from lights-on to the first drain of the term. The soil sensor plays no part in it.
- **Refill (%):** the refill divided by the pot's **span**. The scale is fixed: 100 % is field capacity (FC, the pot drains), 0 % would be bone dry. Real substrate never gets there.

- **Span:** the water the pot holds between bone dry and FC. It comes from the calibration ([Get started, step 9](getting-started/09-start-a-run.md)):
    - WHC factor = ((FC weight − base weight) ÷ base weight) ÷ (1 − base moisture)
    - span = WHC factor × base weight

**Example, slot 01:** base weight 4,400 g, FC weight 5,800 g, base moisture 50 %.

- WHC factor = (1,400 ÷ 4,400) ÷ 0.5 = 0.636.
- Span = 0.636 × 4,400 g = 2,800 ml.

- A refill of 700 ml is 700 ÷ 2,800 = **25 %**.

Without a calibration the % stay n/a. The ml are still counted, and later calibrations change only the %, never the ml.

## Reading the sensor: k

The soil sensor gives a raw value (ADC); higher means drier. cropRED links it to the ml with **k**, in ml per ADC step, and learns k from the refills:

- **Trough:** the driest raw value of the term, usually just before the first P1 shot.
- **SMFC:** the wettest raw value in P1 up to the first drain, the sensor value at FC.

- **k of a day** = refill ÷ (trough − SMFC).
- **k** = the median of the last 7 clean days. A day is clean without hand watering, without a change of the phase per slot and without a jump of the sensor. k starts fresh with a new run and when you repot.

From k come two estimates. They are always shown as estimates and never replace the refill:

- **Forecast** for the next refill = (trough − last SMFC) × k, at the first P1 shot.
- **Below FC now** = (raw value now − last SMFC) × k. **Dryback now** is that in % of the span. The Pot card shows it as **Dryback**, with the ml to FC below; its details (ⓘ) show the **Moisture**, that is 100 % minus Dryback now.

**Example, term ending 19.11., slot 01:**

- Trough 381, last SMFC 360, k 32.3 ml/ADC → forecast (381 − 360) × 32.3 = 678 ml.
- Refill 700 ml → **forecast error** 678 − 700 = −22 ml.

- New SMFC 355 → k of this day 700 ÷ (381 − 355) = 26.9 ml/ADC, one more value for the median. The new median is 32.0 ml/ADC; the card in the picture already shows it, and the next night's forecast uses it.

- At 08:20, the moment of the picture: raw value 373 → (373 − 355) × 32.0 = 576 ml below FC, that is 20.6 % of the span. The card works from the rounded %, so it shows Dryback 21 %, 577 ml to FC and, in its details, Moisture 79 %.

## A big dryback

On 16.11. P1 ended without a drain, so that night has no refill. The next night the pot needed **840 ml (30 %)** to drain. The forecast said 1,143 ml, because it used k 38.1 and the SMFC from two days before. A night without drain keeps the last anchor, and the forecast after it is less sure.

The refill in ml is the number to compare from night to night and from run to run: it shows how much the plant drinks and how far you let the pot dry.

---

← [Irrigation](irrigation.md) · [README](../README.md) →
