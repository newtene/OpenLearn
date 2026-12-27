# Rectifiers and Filter Circuits

## Introduction

Every wall outlet in your home supplies **alternating current (AC)**, which reverses direction many times per second. However, almost every electronic device you use your phone charger, laptop, LED television, and digital circuits requires steady **direct current (DC)** flowing in a single direction. A **rectifier** is the electronic circuit that bridges this gap by converting AC into DC.

Think of a rectifier like a **one-way turnstile** at a subway station. Even if people push back and forth from both directions, the turnstile only lets traffic move forward in one direction. In electronics, a **p-n junction diode** acts as this one-way gate:
- Under **forward bias**, an ideal diode behaves like an **ON switch** with forward resistance $R_f = 0$, allowing current to pass.
- Under **reverse bias**, an ideal diode behaves like an **OFF switch** with resistance $R_f = \infty$, blocking current.

Before diving into rectifier circuits, make sure you are comfortable with basic p-n junction biasing (forward vs. reverse bias), Ohm's law, and the difference between peak, RMS, and average (DC) values of a sinusoidal wave.

---

## What Is a Rectifier?

A **rectifier** is a device used for converting alternating current (AC) into direct current (DC). Because a single p-n junction diode conducts appreciably only when forward biased, placing diodes in the path of an AC signal strips away or flips the negative half-cycles, producing a **unidirectional pulsating output**.

We can classify practical diode rectifiers into three main configurations:
1. **Half-Wave Rectifier** (uses 1 diode)
2. **Full-Wave Centre-Tap Rectifier** (uses 2 diodes)
3. **Full-Wave Bridge Rectifier** (uses 4 diodes)

---

### Half-Wave Rectifier (1 Diode)

A **half-wave rectifier** uses a single p-n junction diode $D$ connected in series with a load resistance $R_L$ across the secondary terminals $S_1$ and $S_2$ of a transformer (note that a transformer is not strictly necessary for half-wave rectification, though it is commonly used to step voltage up or down).

![Circuit diagram of a half-wave rectifier with a transformer, single diode, and load resistor](assets/half-wave-rectifier.webp)
*Figure: Half-wave rectifier circuit showing a single diode in series with the load across the transformer secondary.*

How does it work across one complete AC cycle?
- **During the positive half-cycle:** Terminal $S_1$ is positive and $S_2$ is negative. The diode $D$ is **forward biased** (ON switch), so current flows through the load resistance $R_L$ (from $A$ to $B$), producing an output voltage across $R_L$.
- **During the negative half-cycle:** Terminal $S_1$ becomes negative and $S_2$ becomes positive. The diode $D$ is **reverse biased** (OFF switch). Practically no current flows through $R_L$, so the output voltage is zero.

Because only the positive half-cycles pass through, the output is a **unidirectional pulsating DC** with gaps during every negative half-cycle.

#### Peak Inverse Voltage (PIV) for a Half-Wave Rectifier

When the diode is reverse biased during the negative half-cycle, it must withstand the full maximum voltage across the secondary coil without breaking down. Thus, the **Peak Inverse Voltage (PIV)** is:

$$
\text{PIV} = V_s = V_m
$$

where $V_s$ is the maximum voltage across the secondary coil and $V_m$ is the peak value of the output voltage.

---

### Full-Wave Centre-Tap Rectifier (2 Diodes)

Throwing away half of every AC cycle wastes power and leaves large gaps in the output. When a circuit rectifies the **whole of the AC wave**, it is called a **full-wave rectifier**.

![Circuit diagram of a centre-tapped full-wave rectifier with two diodes and a centre-tapped transformer](assets/centre-tap-rectifier.webp)
*Figure: Full-wave centre-tap rectifier circuit using two diodes connected to opposite ends of a centre-tapped secondary winding.*

A **centre-tap full-wave rectifier** requires a **centre-tapped transformer** and **two diodes** ($D_1$ and $D_2$). The AC signal is fed to the primary of the transformer, and the load resistance $R_L$ is connected between the common junction of the two diodes (point $A$) and the centre tap of the secondary coil (point $B$).

- **During the positive half-cycle:** Let $S_1$ be positive and $S_2$ be negative. Diode $D_1$ is **forward biased** (ON) and $D_2$ is **reverse biased** (OFF). Only $D_1$ conducts, and current flows through $R_L$ from $A$ to $B$.
- **During the negative half-cycle:** Now $S_1$ is negative and $S_2$ is positive. Diode $D_1$ is **reverse biased** (OFF) and $D_2$ is **forward biased** (ON). Only $D_2$ conducts, and current **still flows through $R_L$ from $A$ to $B$**.

Whether the input signal is positive or negative, current always flows through the load resistance $R_L$ in the same direction, yielding full-wave rectification.

#### Peak Inverse Voltage (PIV) for a Centre-Tap Rectifier

When $D_1$ conducts, the voltage across $R_L$ is approximately $V_m$ (half of the secondary winding's peak voltage). At the same instant, the other half of the secondary winding adds an equal voltage $V_m$ across the non-conducting diode $D_2$. Therefore, the reverse-biased diode must withstand **twice** the peak output voltage:

$$
\text{PIV} = V_s = 2V_m
$$

---

### Bridge Rectifier (4 Diodes)

A **bridge rectifier** achieves full-wave rectification using **four diodes** ($D_1, D_2, D_3, D_4$) arranged in a bridge network, without requiring a centre-tapped transformer.

![Circuit diagram of a four-diode full-wave bridge rectifier connected to a load resistor](assets/bridge-rectifier.webp)
*Figure: Full-wave bridge rectifier arrangement using four diodes so current flows through the load in the same direction on both half-cycles.*

- **During the positive half-cycle:** Diodes **$D_1$ and $D_4$** are forward biased (ON switch), while **$D_2$ and $D_3$** are reverse biased (OFF switch). Current flows through $D_1$, across $R_L$, and returns via $D_4$.
- **During the negative half-cycle:** Diodes **$D_2$ and $D_3$** are forward biased (ON switch), while **$D_1$ and $D_4$** are reverse biased (OFF switch). Current flows through $D_2$, across $R_L$ in the **same direction**, and returns via $D_3$.

#### Key Properties of a Bridge Rectifier

1. **Peak Inverse Voltage:** Each reverse-biased diode only experiences the maximum secondary voltage once, so:

$$
\text{PIV} = V_s = V_m
$$

2. **Effective Forward Resistance:** Because **two diodes conduct in series** during every half-cycle, the total forward resistance $R_f$ in the bridge rectifier is twice the forward resistance $r_d$ of a single forward-biased p-n junction diode:

$$
R_f = 2r_d
$$

---

## Quantifying Rectifier Performance

To compare how well different rectifiers convert AC to steady DC, we measure three key parameters: **Form Factor**, **Ripple Factor**, and **Rectifier Efficiency**.

### Form Factor ($F$)

Intuitively, a steady DC signal has the same RMS value and average (DC) value, so their ratio would be $1$. Any pulsing waveform has an RMS value larger than its average value. The **Form Factor ($F$)** measures the shape of the pulsating waveform as the ratio of its RMS value to its DC (average) value:

$$
F = \frac{I_{\text{rms}}}{I_{\text{dc}}} = \frac{E_{\text{rms}}}{E_{\text{dc}}}
$$

#### Form Factor for a Half-Wave Rectifier

For a half-wave rectifier, the RMS current is $I_{\text{rms}} = \frac{I_m}{2}$ and the DC current is $I_{\text{dc}} = \frac{I_m}{\pi}$. Dividing the two gives:

$$
F_{\text{HWR}} = \frac{I_m / 2}{I_m / \pi} = \frac{\pi}{2}
$$

#### Form Factor for a Full-Wave (Centre-Tap or Bridge) Rectifier

For a full-wave rectifier, the RMS current is $I_{\text{rms}} = \frac{I_m}{\sqrt{2}}$ and the DC current is $I_{\text{dc}} = \frac{2I_m}{\pi}$. Dividing the two gives:

$$
F_{\text{FWR}} = \frac{I_m / \sqrt{2}}{2I_m / \pi} = \frac{\pi}{2\sqrt{2}}
$$

---

### Ripple and Ripple Factor ($r$)

In the output of any rectifier, unwanted **AC components** are still present alongside the desired DC component. These AC fluctuations are called **ripple**, and their size relative to the DC output is measured by the **ripple factor ($r$)**. For a good rectifier, the ripple factor must be **very low**.

Because the total output current consists of both a DC component $I_{\text{dc}}$ and an AC ripple component $I_{\text{ac}}$ (the RMS value of the AC component present in the output), the total RMS current is:

$$
I_{\text{rms}} = \sqrt{I_{\text{ac}}^2 + I_{\text{dc}}^2}
$$

#### Deriving the Ripple Factor Formula

Starting from the definition $r = \frac{I_{\text{ac}}}{I_{\text{dc}}}$, we can solve the RMS equation for $I_{\text{ac}} = \sqrt{I_{\text{rms}}^2 - I_{\text{dc}}^2}$ and divide by $I_{\text{dc}}$:

$$
r = \frac{I_{\text{ac}}}{I_{\text{dc}}} = \sqrt{\left(\frac{I_{\text{rms}}}{I_{\text{dc}}}\right)^2 - 1} = \sqrt{F^2 - 1}
$$

Using the form factors we just found:
- **Half-wave rectifier:** $r = \sqrt{\left(\frac{\pi}{2}\right)^2 - 1} \approx 1.21$ (the AC ripple is larger than the DC output!).
- **Full-wave and bridge rectifiers:** $r = \sqrt{\left(\frac{\pi}{2\sqrt{2}}\right)^2 - 1} \approx 0.482$ (much smoother than half-wave).

---

### Rectifier Efficiency ($\eta$)

**Rectifier efficiency ($\eta$)** tells us what fraction of the total AC input power ($P_{\text{ac}}$) is successfully converted into useful DC output power ($P_{\text{dc}}$) across the load resistance $R_L$:

$$
\eta = \frac{P_{\text{dc}}}{P_{\text{ac}}} = \frac{I_{\text{dc}}^2 R_L}{I_{\text{rms}}^2 (R_f + R_L)}
$$

#### Half-Wave Rectifier Efficiency

Substituting $I_{\text{dc}} = \frac{I_m}{\pi}$ and $I_{\text{rms}} = \frac{I_m}{2}$ gives $\frac{I_{\text{dc}}^2}{I_{\text{rms}}^2} = \frac{4}{\pi^2} \approx 0.406$. Therefore:

$$
\eta_{\text{HWR}} = \frac{0.406}{1 + \frac{R_f}{R_L}}
$$

- If $R_f \ll R_L$, then $\eta_{\max} = 40.6\%$.
- **Special Note:** If $R_f = R_L$, then $\eta = \frac{0.406}{2} = 20.3\%$.

#### Full-Wave and Bridge Rectifier Efficiency

Substituting $I_{\text{dc}} = \frac{2I_m}{\pi}$ and $I_{\text{rms}} = \frac{I_m}{\sqrt{2}}$ gives $\frac{I_{\text{dc}}^2}{I_{\text{rms}}^2} = \frac{8}{\pi^2} \approx 0.812$. Therefore:

$$
\eta_{\text{FWR}} = \frac{0.812}{1 + \frac{R_f}{R_L}}
$$

- If $R_f \ll R_L$, then $\eta_{\max} = 81.2\%$.
- **Special Note:** If $R_f = R_L$, then $\eta = \frac{0.812}{2} = 40.6\%$.
- Remember that for a **bridge rectifier**, $R_f = 2r_d$.

---

### Ripple Frequency and Pulse Rate

For a standard $50\text{ Hz}$ AC input signal, each complete cycle contains one positive half-pulse and one negative half-pulse, giving an input pulse rate of $100\text{ s}^{-1}$.

- **Half-Wave Rectifier:** Only the positive half-cycles appear at the output, so one output pulse occurs per input cycle.
  - **Ripple frequency:** $50\text{ Hz}$
  - **Output number of pulses:** $50\text{ s}^{-1}$
- **Full-Wave Rectifier (Centre-Tap or Bridge):** Both positive and negative half-cycles are converted into positive output pulses, so two output pulses occur per input cycle.
  - **Ripple frequency:** $100\text{ Hz}$
  - **Output number of pulses:** $100\text{ s}^{-1}$

---

## Comparison Between Average Rectifiers

The table below summarizes all key electrical parameters across the three rectifier topologies (where $V_{\text{in}}$ is the peak input voltage, $r_d$ is the forward resistance of a single diode, and $R_L$ is the load resistance):

| Parameter | Half-Wave | Centre-Tap | Full-Wave Bridge |
|---|---|---|---|
| Number of Diodes | $1$ | $2$ | $4$ |
| Transformer necessary | No | Yes | No |
| Peak secondary voltage | $V_s$ | $V_s$ | $V_s$ |
| Peak Inverse Voltage (peak output $= V_m$) | $V_s = V_m$ | $V_s = 2V_m$ | $V_s = V_m$ |
| Peak load current, $I_m$ | $\frac{V_{\text{in}}}{r_d + R_L}$ | $\frac{V_{\text{in}}}{r_d + R_L}$ | $\frac{V_{\text{in}}}{2r_d + R_L}$ |
| RMS current, $I_{\text{rms}}$ | $\frac{I_m}{2}$ | $\frac{I_m}{\sqrt{2}}$ | $\frac{I_m}{\sqrt{2}}$ |
| DC current, $I_{\text{dc}}$ | $\frac{I_m}{\pi}$ | $\frac{2I_m}{\pi}$ | $\frac{2I_m}{\pi}$ |
| Ripple factor, $r$ | $1.21$ | $0.482$ | $0.482$ |
| Rectification efficiency (max) | $40.6\%$ | $81.2\%$ | $81.2\%$ |
| Ripple frequency (input $= 50\text{ Hz}$) | $50\text{ Hz}$ | $100\text{ Hz}$ | $100\text{ Hz}$ |

---

## Filter Circuits

Even a full-wave rectifier has a ripple factor of $0.482$, meaning its output still fluctuates significantly. **Filter circuits** are placed between the rectifier output and the load $R_L$ to **reduce AC components** (ripple) and deliver a much smoother DC voltage.

```mermaid
flowchart LR
    A["AC Input"] --> B["Rectifier"]
    B -->|"Pulsating DC (DC + AC ripple)"| C["Filter Circuit (C, L-C, or pi)"]
    C -->|"Smoothed DC"| D["Load Resistance RL"]
```

### Capacitor Filter

A **capacitor filter** places a capacitor $C$ in **parallel** with the load resistance $R_L$. Because a capacitor blocks steady DC and offers a low-impedance bypass path to AC, the AC ripple is shunted through $C$ while the DC passes on to $R_L$, smoothing the output waveform.

### L–C Filter

An **L–C filter** adds an inductor $L$ in **series** before the parallel capacitor $C$ and load $R_L$. The inductor opposes changes in current, blocking much of the AC component so that only $\text{DC} + \text{low AC}$ reaches the capacitor. The parallel capacitor $C$ then bypasses the remaining AC, leaving a smoother DC across $R_L$.

### The π-Filter (Best Filter)

The **$\pi$-filter** (pi-filter) is the **best filter** among these designs. It uses a capacitor $C_1$ in parallel at the input, followed by an inductor $L$ in series, and a second capacitor $C_2$ in parallel across the load $R_L$ (forming the shape of the Greek letter $\pi$).
- $C_1$ bypasses a large portion of the AC ripple right at the rectifier output.
- $L$ blocks most of the remaining AC, passing $\text{DC} + \text{low AC}$.
- $C_2$ bypasses any residual AC, delivering **approximately pure DC** to the load $R_L$.

![Schematic of a pi-topology low-pass filter with two shunt capacitors and a series inductor](assets/pi-filter.webp)
*Figure: Topology of a pi-filter: two parallel capacitors flanking a series inductor to bypass AC ripple and pass smooth DC.*

---

## Special-Purpose Diodes: Varactor and Diode Laser

### Variable Capacitor (Varactor)

A p-n junction diode can be used as a **variable capacitor** (called a **varactor**). In this device, the **depletion layer acts as the dielectric material**, while the remaining **P and N regions act as the metallic plates** of a capacitor.

### Diode Laser

A **diode laser** is a special form of **Light Emitting Diode (LED)** whose special construction helps produce **stimulated radiation**, as in a laser (unlike a standard LED, which emits spontaneous light radiation when forward biased).

---

## Worked Examples

### Example 1: Half-Wave Rectifier Current and Efficiency

A half-wave rectifier is supplied with a peak input voltage $V_{\text{in}} = 20\text{ V}$. The diode has a forward resistance $r_d = 10\,\Omega$, and the load resistance is $R_L = 190\,\Omega$. Find the peak load current $I_m$, DC current $I_{\text{dc}}$, RMS current $I_{\text{rms}}$, and rectification efficiency $\eta$.

**Idea / Strategy:** Use the half-wave rectifier formulas directly from the comparison table: first compute $I_m$ from total circuit resistance $r_d + R_L$, then find $I_{\text{dc}}$, $I_{\text{rms}}$, and $\eta$.

1. **Peak load current:**

$$
I_m = \frac{V_{\text{in}}}{r_d + R_L} = \frac{20}{10 + 190} = \frac{20}{200} = 0.1\text{ A}
$$

2. **DC current:**

$$
I_{\text{dc}} = \frac{I_m}{\pi} = \frac{0.1}{\pi} \approx 0.0318\text{ A}
$$

3. **RMS current:**

$$
I_{\text{rms}} = \frac{I_m}{2} = \frac{0.1}{2} = 0.05\text{ A}
$$

4. **Rectification efficiency:**

$$
\eta = \frac{0.406}{1 + \frac{r_d}{R_L}} = \frac{0.406}{1 + \frac{10}{190}} = \frac{0.406}{1.0526} \approx 0.3857 = 38.6\%
$$

---

### Example 2: Bridge Rectifier Analysis

A full-wave bridge rectifier uses four identical diodes, each with forward resistance $r_d = 5\,\Omega$, connected to a load $R_L = 90\,\Omega$ and an AC supply of peak voltage $V_{\text{in}} = 30\text{ V}$ at $50\text{ Hz}$. Calculate the peak current $I_m$, DC current $I_{\text{dc}}$, efficiency $\eta$, ripple frequency, and PIV. Compare the PIV with a centre-tap rectifier giving the same peak output voltage.

**Idea / Strategy:** Remember that two diodes conduct in series in a bridge rectifier, so $R_f = 2r_d$. For a bridge rectifier, $\text{PIV} = V_m$, whereas for a centre-tap rectifier, $\text{PIV} = 2V_m$.

1. **Effective forward resistance:**

$$
R_f = 2r_d = 2 \times 5\,\Omega = 10\,\Omega
$$

2. **Peak load current:**

$$
I_m = \frac{V_{\text{in}}}{2r_d + R_L} = \frac{30}{10 + 90} = \frac{30}{100} = 0.3\text{ A}
$$

3. **DC current:**

$$
I_{\text{dc}} = \frac{2I_m}{\pi} = \frac{2 \times 0.3}{\pi} = \frac{0.6}{\pi} \approx 0.191\text{ A}
$$

4. **Rectification efficiency:**

$$
\eta = \frac{0.812}{1 + \frac{R_f}{R_L}} = \frac{0.812}{1 + \frac{10}{90}} = \frac{0.812}{10 / 9} = 0.812 \times 0.9 = 0.7308 = 73.1\%
$$

5. **Ripple frequency and PIV:**
   - For a $50\text{ Hz}$ input, the full-wave ripple frequency is $100\text{ Hz}$.
   - For the bridge rectifier, $\text{PIV} = V_m = 30\text{ V}$ (for a centre-tap rectifier with the same peak output $V_m = 30\text{ V}$, $\text{PIV} = 2V_m = 60\text{ V}$).

---

### Example 3: Ripple Factor, Form Factor, and Equal-Resistance Efficiency

A rectifier has a form factor $F = \frac{\pi}{2\sqrt{2}}$ and operates with $R_f = R_L$. If its DC output current is $I_{\text{dc}} = 2\text{ A}$, find the ripple factor $r$, the RMS AC ripple current $I_{\text{ac}}$, and the efficiency $\eta$.

**Idea / Strategy:** Identify the rectifier type from $F$, compute $r = \sqrt{F^2 - 1}$, find $I_{\text{ac}} = r I_{\text{dc}}$, and apply the special condition $R_f = R_L$ for efficiency.

1. **Identify rectifier type:** $F = \frac{\pi}{2\sqrt{2}}$ is the form factor of a **full-wave rectifier** (centre-tap or bridge).
2. **Ripple factor:**

$$
r = \sqrt{F^2 - 1} = \sqrt{\frac{\pi^2}{8} - 1} \approx 0.482
$$

3. **RMS AC ripple current:**

$$
I_{\text{ac}} = r I_{\text{dc}} = 0.482 \times 2\text{ A} = 0.964\text{ A}
$$

4. **Efficiency when $R_f = R_L$:**

$$
\eta = \frac{0.812}{1 + \frac{R_f}{R_L}} = \frac{0.812}{1 + 1} = 0.406 = 40.6\%
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Form Factor | $F = \frac{I_{\text{rms}}}{I_{\text{dc}}} = \frac{E_{\text{rms}}}{E_{\text{dc}}}$ | Dimensionless; $\frac{\pi}{2}$ (HWR), $\frac{\pi}{2\sqrt{2}}$ (FWR) |
| Total RMS Output Current | $I_{\text{rms}} = \sqrt{I_{\text{ac}}^2 + I_{\text{dc}}^2}$ | Amperes ($\text{A}$) |
| Ripple Factor | $r = \frac{I_{\text{ac}}}{I_{\text{dc}}} = \sqrt{\left(\frac{I_{\text{rms}}}{I_{\text{dc}}}\right)^2 - 1} = \sqrt{F^2 - 1}$ | Dimensionless; $1.21$ (HWR), $0.482$ (FWR) |
| Rectifier Efficiency | $\eta = \frac{P_{\text{dc}}}{P_{\text{ac}}} = \frac{I_{\text{dc}}^2 R_L}{I_{\text{rms}}^2 (R_f + R_L)}$ | Dimensionless (or $\%$); max $40.6\%$ (HWR), $81.2\%$ (FWR) |
| HWR Efficiency | $\eta = \frac{0.406}{1 + R_f / R_L}$ | $20.3\%$ when $R_f = R_L$ |
| FWR / Bridge Efficiency | $\eta = \frac{0.812}{1 + R_f / R_L}$ | $40.6\%$ when $R_f = R_L$ |
| Bridge Effective Forward Resistance | $R_f = 2r_d$ | Ohms ($\Omega$); two diodes conduct in series |

---

## Common Mistakes and JEE Traps

1. **Forgetting $R_f = 2r_d$ in a Bridge Rectifier:**
   - *Wrong:* Using $I_m = \frac{V_{\text{in}}}{r_d + R_L}$ for a bridge rectifier.
   - *Right:* Two diodes conduct in series in every half-cycle of a bridge rectifier, so $R_f = 2r_d$ and $I_m = \frac{V_{\text{in}}}{2r_d + R_L}$.
2. **Mixing Up PIV of Centre-Tap vs. Bridge Rectifiers:**
   - *Wrong:* Assuming all full-wave rectifiers have $\text{PIV} = 2V_m$.
   - *Right:* Centre-tap full-wave rectifiers have $\text{PIV} = 2V_m$, whereas **bridge** rectifiers (and half-wave rectifiers) have $\text{PIV} = V_m$.
3. **Confusing Ripple Frequency with Input Frequency:**
   - *Wrong:* Taking the output ripple frequency of a full-wave rectifier to be $50\text{ Hz}$ for a $50\text{ Hz}$ AC input.
   - *Right:* A half-wave rectifier has a ripple frequency of $50\text{ Hz}$ (pulse rate $50\text{ s}^{-1}$), while a full-wave rectifier (centre-tap or bridge) doubles it to $100\text{ Hz}$ (pulse rate $100\text{ s}^{-1}$).
4. **Assuming Maximum Efficiency Always Applies:**
   - *Wrong:* Quoting $40.6\%$ (HWR) or $81.2\%$ (FWR) even when diode resistance $R_f$ is comparable to $R_L$.
   - *Right:* Maximum efficiency holds only when $R_f \ll R_L$. If $R_f = R_L$, efficiency drops by half ($20.3\%$ for HWR and $40.6\%$ for FWR).

---

## Quick Check (Try It Yourself)

1. A half-wave rectifier has diode forward resistance $r_d$ equal to the load resistance $R_L$. What is its rectification efficiency?

<details>
<summary>Show Answer & Explanation</summary>

For a half-wave rectifier, the efficiency is:

$$\eta = \frac{0.406}{1 + \frac{R_f}{R_L}}$$

When $R_f = r_d = R_L$, $\frac{R_f}{R_L} = 1$, so:

$$\eta = \frac{0.406}{1 + 1} = 0.203 = 20.3\%$$

</details>

2. In a bridge rectifier during the negative half-cycle of the input AC signal, which diodes conduct and which are reverse biased?

<details>
<summary>Show Answer & Explanation</summary>

During the negative half-cycle, diodes **$D_2$ and $D_3$** are forward biased (ON switch) and conduct, while diodes **$D_1$ and $D_4$** are reverse biased (OFF switch).

</details>

3. What acts as the dielectric material and what acts as the metallic plates in a varactor (variable capacitor) diode?

<details>
<summary>Show Answer & Explanation</summary>

In a varactor diode, the **depletion layer** acts as the **dielectric material**, and the remaining **P and N parts** act as the **metallic plates** of the capacitor.

</details>

