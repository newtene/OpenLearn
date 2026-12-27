# Power in AC Circuits and Power Factor

## Introduction

Have you ever wondered why an electric heater gets scorching hot while a ceiling fan's regulator or a fluorescent tube light's choke coil barely warms up, even though alternating current (AC) flows through all of them? In direct current (DC) circuits, calculating power is straightforward: you simply multiply voltage and current ($P = VI$). In AC circuits, however, both voltage and current oscillate continuously, and they do not always reach their peaks at the same time.

Think of pushing a child on a swing. If you push at the exact moment the swing moves forward (in phase), all your effort transfers useful energy to the swing. If you push sideways or out of sync (out of phase), you still exert force, but much of that effort does no net work over a full back-and-forth cycle. In an AC circuit, the phase difference $\phi$ between voltage and current plays that exact role determining how much electrical energy is actually converted into heat, light, or mechanical work versus how much simply sloshes back and forth between the source and the circuit.

Before diving in, make sure you are comfortable with sinusoidal AC equations ($V = V_0 \sin \omega t$), root-mean-square (rms) values ($V_{\text{rms}} = \frac{V_0}{\sqrt{2}}$ and $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$), phase difference $\phi$, and impedance $Z$ of a series LCR circuit.

---

## Instantaneous Power vs. Average Power in an LCR Circuit

![Schematic diagram of a series RLC circuit with an AC source](assets/series-rlc-circuit.webp)
*Figure: Series RLC circuit showing the alternating voltage source V connected in series with resistor R, inductor L, and capacitor C carrying current I.*

### Intuition First

Because AC voltage and current change direction every half-cycle, the power delivered at a single instant called **instantaneous power** fluctuates rapidly from moment to moment. What actually matters for your electricity bill or for heating a resistor is the **average power** dissipated over one complete time period $T$.

Let us derive the exact expression for this average power in a general series LCR circuit.

### Step 1: Write the Instantaneous Voltage, Current, and Power

Suppose an alternating voltage is applied across an LCR circuit, and the resulting current lags behind the voltage by a phase angle $\phi$:

$$
V = V_0 \sin \omega t
$$

$$
I = I_0 \sin(\omega t - \phi)
$$

The instantaneous power $P$ at any time $t$ is the product of the instantaneous voltage and instantaneous current:

$$
P = VI = (V_0 \sin \omega t)\left[I_0 \sin(\omega t - \phi)\right]
$$

Using the trigonometric identity $\sin(\omega t - \phi) = \sin \omega t \cos \phi - \cos \omega t \sin \phi$, we expand $P$:

$$
P = V_0 I_0 \sin \omega t (\sin \omega t \cos \phi - \sin \phi \cos \omega t)
$$

$$
P = V_0 I_0 \sin^2 \omega t \cos \phi - V_0 I_0 \sin \omega t \cos \omega t \sin \phi
$$

### Step 2: Average Over One Complete Cycle

To find the average power $\langle P \rangle$ over a full time period $T$, we integrate $P$ from $0$ to $T$ and divide by $T$:

![Waveforms of AC voltage, lagging current, instantaneous power, active power, and reactive power over time](assets/ac-instantaneous-power-waveforms.webp)
*Figure: Time-domain plot of sinusoidal voltage, current lagging by 50 degrees, and instantaneous power oscillating about a positive average (active) power.*

$$
\langle P \rangle = \frac{1}{T} \int_0^T \left(V_0 I_0 \sin^2 \omega t \cos \phi - V_0 I_0 \sin \omega t \cos \omega t \sin \phi\right) dt
$$

Since $V_0$, $I_0$, $\cos \phi$, and $\sin \phi$ are constants for a given circuit, we can pull them out of the time integrals:

$$
\langle P \rangle = V_0 I_0 \cos \phi \left(\frac{1}{T} \int_0^T \sin^2 \omega t \, dt\right) - V_0 I_0 \sin \phi \left(\frac{1}{T} \int_0^T \sin \omega t \cos \omega t \, dt\right)
$$

Over one complete cycle of period $T$, the average values of these trigonometric functions are:

- $\langle \sin^2 \omega t \rangle = \frac{1}{T} \int_0^T \sin^2 \omega t \, dt = \frac{1}{2}$
- $\langle \sin \omega t \cos \omega t \rangle = \frac{1}{T} \int_0^T \sin \omega t \cos \omega t \, dt = 0$

### Step 3: Express in Terms of Peak and RMS Values

Substituting these cycle averages back into our expression gives:

$$
\langle P \rangle = V_0 I_0 \cos \phi \left(\frac{1}{2}\right) - 0 \times \sin \phi
$$

$$
\langle P \rangle = \frac{V_0 I_0 \cos \phi}{2}
$$

Since $V_{\text{rms}} = \frac{V_0}{\sqrt{2}}$ and $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$, we can rewrite $\frac{V_0 I_0}{2}$ as $\left(\frac{V_0}{\sqrt{2}}\right)\left(\frac{I_0}{\sqrt{2}}\right) = V_{\text{rms}} I_{\text{rms}}$:

$$
\langle P \rangle = V_{\text{rms}} I_{\text{rms}} \cos \phi
$$

---

## Four Kinds of Power in AC Circuits

In AC problems, four different power terms appear frequently. Mixing them up is a common source of error, so let us compare them side by side.

| Power Term | Formula | Physical Meaning |
| :--- | :--- | :--- |
| **Instantaneous power** | $P = VI$ | Power at a specific instant $t$ |
| **Average / Actual power / Power loss** | $P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos \phi$ | True power actually consumed or dissipated over a cycle |
| **Virtual / Apparent / RMS power** | $P_{\text{rms}} = V_{\text{rms}} I_{\text{rms}}$ | Product of rms voltage and rms current (ignoring phase) |
| **Peak power** | $P_0 = V_0 I_0$ | Product of peak voltage and peak current |

Notice that actual (average) power equals the apparent (rms) power multiplied by $\cos \phi$.

---

## Active (Wattfull) vs. Inactive (Wattless) Current

![Phasor diagram showing voltage, lagging current, active current component, and reactive current component](assets/wattfull-wattless-current-phasor.webp)
*Figure: Phasor diagram decomposing the lagging current phasor I into an in-phase active (wattfull) component and a 90-degree quadrature reactive (wattless) component relative to voltage V.*

### Intuition First

Why does only part of the rms current contribute to average power? Think of resolving the current phasor $I_{\text{rms}}$ into two perpendicular components relative to the voltage phasor $V_{\text{rms}}$:

1. **Active component (Wattfull / Workfull current):** The component $I_{\text{rms}} \cos \phi$ is **in phase** with the voltage. Because it is aligned with voltage, it is responsible for all the actual power dissipation ($P_{\text{av}} = V_{\text{rms}} \times I_{\text{rms}} \cos \phi$).
2. **Inactive component (Wattless / Workless current):** The component $I_{\text{rms}} \sin \phi$ is **in quadrature ($90^\circ$ out of phase)** with the voltage. Over a full cycle, a current that is $90^\circ$ out of phase with voltage consumes zero average power it merely charges and discharges magnetic or electric fields without dissipating heat.

$$
\text{Wattfull current} = I_{\text{rms}} \cos \phi
$$

$$
\text{Wattless current} = I_{\text{rms}} \sin \phi
$$

---

## Power Factor ($\cos \phi$)

The factor $\cos \phi$ in the average power formula is called the **power factor** of the AC circuit. It tells us what fraction of the apparent (rms) power is actually converted into useful power or heat:

$$
\text{Power factor } (\cos \phi) = \frac{\text{Average power}}{\text{rms power}}
$$

From the impedance triangle of a series LCR circuit, the cosine of the phase angle $\phi$ is also the ratio of resistance $R$ to total impedance $Z$:

$$
\cos \phi = \frac{R}{Z}
$$

### Leading vs. Lagging Power Factor

A power factor value by itself (such as $0.5$) only tells you the magnitude of $\cos \phi$; you also need to know whether current is ahead of or behind voltage:

- **Leading power factor:** Current $I$ leads voltage $V$ (capacitive behavior, $X_C > X_L$).
- **Lagging power factor:** Current $I$ lags behind voltage $V$ (inductive behavior, $X_L > X_C$).

---

## Golden Key Points and Circuit Summary

Keep these essential facts in mind when solving AC power problems:

- **Average power never exceeds rms power:** Because $\cos \phi \le 1$, we always have $P_{\text{av}} \le P_{\text{rms}}$.
- **Range of power factor:** Since $|\cos \phi|$ lies between $0$ and $1$ for passive RLC circuits, the power factor varies from $0$ to $1$.
- **Maximum power factor at resonance:** At resonance in an LCR circuit, $X_L = X_C$, so the phase difference is $\phi = 0$. Therefore, the power factor is maximum ($\cos \phi = 1$) and $P_{\text{av}} = V_{\text{rms}} I_{\text{rms}}$.

The table below summarizes the phase angle, power factor, and average power for individual ideal components and a choke coil.

| Pure / Ideal Element | Phase Difference $\phi$ | Phase Relationship ($V$ vs. $I$) | Power Factor ($\cos \phi$) | Average Power ($P_{\text{av}}$) |
| :--- | :--- | :--- | :--- | :--- |
| **Resistor ($R$)** | $0$ | $V$ and $I$ are in the same phase | $1$ (maximum) | $V_{\text{rms}} I_{\text{rms}}$ |
| **Inductor ($L$)** | $+\frac{\pi}{2}$ | $V$ leads $I$ | $0$ | $0$ |
| **Capacitor ($C$)** | $-\frac{\pi}{2}$ | $V$ lags $I$ | $0$ | $0$ |
| **Choke coil** | $+\frac{\pi}{2}$ | $V$ leads $I$ | $0$ | $0$ |

*(Note: An ideal choke coil has negligible ohmic resistance $r \to 0$ and large inductance $L$, so $\cos \phi = \frac{r}{\sqrt{r^2 + \omega^2 L^2}} \approx \frac{r}{\omega L} \to 0$, allowing it to limit AC current with almost zero energy loss.)*

---

## Progressive Worked Examples

### Example 1: Power Factor and Power Dissipated in a Series RC Circuit

A voltage of $10\text{ V}$ and frequency $10^3\text{ Hz}$ is applied to a $\frac{1}{\pi}\ \mu\text{F}$ capacitor in series with a resistor of $500\ \Omega$. Find the power factor of the circuit and the power dissipated.

**Idea / Strategy:** Remember that an unspecified AC voltage ($10\text{ V}$) is always the rms value $V_{\text{rms}}$. First compute the capacitive reactance $X_C$, then find the impedance $Z = \sqrt{R^2 + X_C^2}$, and finally use $\cos \phi = \frac{R}{Z}$ and $P = \frac{V_{\text{rms}}^2}{Z} \cos \phi$.

**Step 1: Calculate the capacitive reactance $X_C$.**

$$
X_C = \frac{1}{2\pi f C} = \frac{1}{2\pi \times 10^3 \times \frac{1}{\pi} \times 10^{-6}} = \frac{1}{2 \times 10^{-3}} = 500\ \Omega
$$

**Step 2: Calculate the total impedance $Z$.**

$$
Z = \sqrt{R^2 + X_C^2} = \sqrt{(500)^2 + (500)^2} = 500\sqrt{2}\ \Omega
$$

**Step 3: Find the power factor $\cos \phi$.**

$$
\cos \phi = \frac{R}{Z} = \frac{500}{500\sqrt{2}} = \frac{1}{\sqrt{2}}
$$

**Step 4: Find the average power dissipated.**

$$
P = V_{\text{rms}} I_{\text{rms}} \cos \phi = \frac{V_{\text{rms}}^2}{Z} \cos \phi = \frac{(10)^2}{500\sqrt{2}} \times \frac{1}{\sqrt{2}} = \frac{100}{1000} = \frac{1}{10}\text{ W}
$$

---

### Example 2: Full Circuit Analysis from Instantaneous Equations

If $V = 100 \sin(100t)\text{ V}$ and $I = 100 \sin\left(100t + \frac{\pi}{3}\right)\text{ mA}$ for an AC circuit, find:
1. The phase difference between $V$ and $I$
2. Total impedance, resistance, and reactance
3. Power factor and power dissipated
4. Components contained in the circuit

**Idea / Strategy:** Read $V_0$, $I_0$, and the phase angle directly from the sine equations. Use $Z = \frac{V_0}{I_0}$, then resolve $Z$ into $R = Z \cos \phi$ and $X = Z \sin |\phi|$ using the impedance triangle.

**Step 1: Identify the phase difference.**

Comparing $V = 100 \sin(100t)$ and $I = 100 \sin\left(100t + \frac{\pi}{3}\right)\text{ mA}$, the current leads the voltage by $\frac{\pi}{3}$:

$$
\phi = -\frac{\pi}{3} \quad (I \text{ leads } V)
$$

**Step 2: Calculate impedance, resistance, and reactance.**

Convert the peak current to amperes: $I_0 = 100\text{ mA} = 100 \times 10^{-3}\text{ A} = 0.1\text{ A}$.

$$
Z = \frac{V_0}{I_0} = \frac{100}{100 \times 10^{-3}} = 1000\ \Omega = 1\text{ k}\Omega
$$

Using $\cos 60^\circ = \frac{1}{2}$ and $\sin 60^\circ = \frac{\sqrt{3}}{2}$:

$$
R = Z \cos 60^\circ = 1000 \times \frac{1}{2} = 500\ \Omega
$$

$$
X = Z \sin 60^\circ = 1000 \times \frac{\sqrt{3}}{2} = 500\sqrt{3}\ \Omega
$$

**Step 3: Find the power factor and power dissipated.**

Since $\phi = -60^\circ$ and current leads voltage:

$$
\cos \phi = \cos(-60^\circ) = 0.5 \text{ (leading)}
$$

Using $V_{\text{rms}} = \frac{100}{\sqrt{2}}\text{ V}$ and $I_{\text{rms}} = \frac{0.1}{\sqrt{2}}\text{ A}$:

$$
P = V_{\text{rms}} I_{\text{rms}} \cos \phi = \frac{100}{\sqrt{2}} \times \frac{0.1}{\sqrt{2}} \times \frac{1}{2} = \frac{10}{2} \times \frac{1}{2} = 2.5\text{ W}
$$

**Step 4: Determine the circuit components.**

- Since $\phi \neq \frac{\pi}{2}$ (meaning $R \neq 0$), the circuit **must contain a resistor ($R$)**.
- Since $\phi$ is negative ($I$ leads $V$), the circuit **must contain a capacitor ($C$)**. An inductor ($L$) may also be present, provided $X_C > X_L$.

---

### Example 3: Calculating Wattless Current

A circuit consisting of an inductance and a resistance is joined to a $200\text{ V}$ AC supply. It draws a current of $10\text{ A}$, and the power used in the circuit is $1500\text{ W}$. Calculate the wattless current.

**Idea / Strategy:** Find the apparent power $V_{\text{rms}} I_{\text{rms}}$, take the ratio of true power to apparent power to get $\cos \phi$, and then compute the wattless current $I_{\text{rms}} \sin \phi$.

**Step 1: Find the apparent power and power factor.**

$$
\text{Apparent power} = V_{\text{rms}} I_{\text{rms}} = 200 \times 10 = 2000\text{ W}
$$

$$
\cos \phi = \frac{\text{True power}}{\text{Apparent power}} = \frac{1500}{2000} = \frac{3}{4}
$$

**Step 2: Calculate the wattless current.**

Using $\sin \phi = \sqrt{1 - \cos^2 \phi}$:

$$
\text{Wattless current} = I_{\text{rms}} \sin \phi = 10 \sqrt{1 - \left(\frac{3}{4}\right)^2} = 10 \sqrt{1 - \frac{9}{16}} = 10 \sqrt{\frac{7}{16}} = \frac{10\sqrt{7}}{4}\text{ A}
$$

---

### Example 4: Effect of Changing Frequency on a Coil's Power Factor

A coil has a power factor of $0.866$ at $60\text{ Hz}$. What will be its power factor at $180\text{ Hz}$?

**Idea / Strategy:** A practical coil behaves like a series $R$-$L$ circuit. Its resistance $R$ does not change with frequency, whereas its inductive reactance $X_L = \omega L = 2\pi f L$ is directly proportional to frequency $f$. Express $R$ and the initial $X_L$ in terms of the initial impedance $Z$, scale $X_L$ by the frequency ratio $\frac{180}{60} = 3$, and compute the new impedance $Z'$.

**Step 1: Express $R$ and initial inductive reactance $\omega L$ in terms of $Z$.**

At $f = 60\text{ Hz}$, $\cos \phi = 0.866$:

$$
R = Z \cos \phi = 0.866 Z
$$

Since $Z = \sqrt{R^2 + (\omega L)^2}$:

$$
\omega L = \sqrt{Z^2 - R^2} = \sqrt{Z^2 - (0.866 Z)^2} = 0.5 Z
$$

**Step 2: Find the new inductive reactance at $f' = 180\text{ Hz}$.**

Because $f' = 3f$, the angular frequency triples ($\omega' = 3\omega$), so the inductive reactance also triples:

$$
\omega' L = 3(\omega L) = 3 \times 0.5 Z = 1.5 Z
$$

**Step 3: Calculate the new impedance $Z'$ and new power factor.**

$$
Z' = \sqrt{R^2 + (\omega' L)^2} = \sqrt{(0.866 Z)^2 + (1.5 Z)^2} = Z \sqrt{(0.866)^2 + (1.5)^2} = 1.732 Z
$$

$$
\text{New power factor} = \frac{R}{Z'} = \frac{0.866 Z}{1.732 Z} = 0.5
$$

---

![Ac power triangle](assets/ac-power-triangle.webp)
*Figure: Ac power triangle.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Instantaneous power** | $P = VI$ | Power at instant $t$ ($\text{W}$) |
| **Average / Actual power** | $P_{\text{av}} = \frac{V_0 I_0 \cos \phi}{2} = V_{\text{rms}} I_{\text{rms}} \cos \phi$ | True power dissipated per cycle ($\text{W}$) |
| **Virtual / Apparent / RMS power** | $P_{\text{rms}} = V_{\text{rms}} I_{\text{rms}}$ | Product of rms voltage and rms current ($\text{W}$ or $\text{VA}$) |
| **Peak power** | $P_0 = V_0 I_0$ | Product of peak voltage and peak current ($\text{W}$) |
| **Power factor** | $\cos \phi = \frac{P_{\text{av}}}{P_{\text{rms}}} = \frac{R}{Z}$ | Dimensionless ratio ($0 \le \cos \phi \le 1$) |
| **Active (wattfull) current** | $I_{\text{active}} = I_{\text{rms}} \cos \phi$ | Current component in phase with voltage ($\text{A}$) |
| **Inactive (wattless) current** | $I_{\text{wattless}} = I_{\text{rms}} \sin \phi$ | Current component at $90^\circ$ to voltage ($\text{A}$) |

---

## Common Mistakes and JEE Traps

1. **Using peak values in $V_{\text{rms}} I_{\text{rms}} \cos \phi$ without dividing by $2$:**
   - **Wrong:** Writing $P_{\text{av}} = V_0 I_0 \cos \phi$ when given $V = V_0 \sin \omega t$ and $I = I_0 \sin(\omega t - \phi)$.
   - **Right:** Either convert to rms first ($V_{\text{rms}} = \frac{V_0}{\sqrt{2}}$, $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$) or use $P_{\text{av}} = \frac{V_0 I_0 \cos \phi}{2}$.

2. **Confusing apparent power with average power:**
   - **Wrong:** Multiplying the AC voltmeter and ammeter readings ($V_{\text{rms}} I_{\text{rms}}$) and calling it the power dissipated.
   - **Right:** $V_{\text{rms}} I_{\text{rms}}$ is the **apparent (rms) power**. You must multiply by $\cos \phi$ to get the actual power dissipated; therefore, $P_{\text{av}} \le P_{\text{rms}}$.

3. **Assuming a circuit with leading current contains only a capacitor:**
   - **Wrong:** Concluding from $I = I_0 \sin(\omega t + \frac{\pi}{3})$ that the circuit has only $R$ and $C$.
   - **Right:** While $R$ and $C$ must be present (since $0 < |\phi| < \frac{\pi}{2}$ and $I$ leads $V$), an inductor $L$ may also be present as long as $X_C > X_L$.

---

## Quick Check (Try It Yourself)

**Question 1:** A pure inductor of reactance $50\ \Omega$ is connected to a $200\text{ V}$, $50\text{ Hz}$ AC supply. What is the average power consumed over one complete cycle?

<details>
<summary>Show Answer & Explanation</summary>

The average power consumed is **$0\text{ W}$**.

In a pure inductor, the voltage leads the current by $\phi = +\frac{\pi}{2}$. Therefore, the power factor is $\cos\left(\frac{\pi}{2}\right) = 0$, and:

$$P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos \phi = 0$$

</details>

**Question 2:** An AC circuit connected to a $100\text{ V}$ rms source draws an rms current of $4\text{ A}$ and dissipates $240\text{ W}$ of average power. Find the power factor and the wattless current.

<details>
<summary>Show Answer & Explanation</summary>

- **Power factor:** $\cos \phi = \frac{P_{\text{av}}}{V_{\text{rms}} I_{\text{rms}}} = \frac{240}{100 \times 4} = \frac{240}{400} = 0.6$
- **Wattless current:** Since $\cos \phi = 0.6 = \frac{3}{5}$, we have $\sin \phi = \sqrt{1 - (0.6)^2} = 0.8$. Thus:

$$I_{\text{wattless}} = I_{\text{rms}} \sin \phi = 4 \times 0.8 = 3.2\text{ A}$$

</details>

**Question 3:** At resonance in a series LCR circuit with $R = 20\ \Omega$, $X_L = 50\ \Omega$, and $X_C = 50\ \Omega$, a $100\text{ V}$ rms supply is connected. What is the power factor and the average power dissipated?

<details>
<summary>Show Answer & Explanation</summary>

At resonance, $X_L = X_C$, so $\phi = 0$ and $Z = R = 20\ \Omega$.

- **Power factor:** $\cos \phi = \cos 0 = 1$ (maximum).
- **Average power dissipated:**

$$
P_{\text{av}} = \frac{V_{\text{rms}}^2}{R} = \frac{(100)^2}{20} = 500\text{ W}
$$

</details>

