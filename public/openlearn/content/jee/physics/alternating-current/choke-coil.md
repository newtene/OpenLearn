## Introduction

Imagine you are trying to slow down a fast-flowing stream of water. You could block part of the pipe with a rough sponge it slows the water down, but the friction heats up the sponge and wastes energy. Alternatively, you could use a smooth, heavy turbine wheel that pushes back against changes in flow without wasting energy as heat. In electrical circuits, controlling alternating current (AC) faces the exact same challenge.

If you use a simple resistor to reduce current in a circuit, electrical energy is continuously converted into heat at a rate of $I^2 R$ joules per second. While this is acceptable or even desired in a toaster or heater, it is a huge waste of energy when you just want to limit current for a fluorescent tube light or a motor. A **choke coil** (also called a **ballast**) solves this problem in AC circuits by using self-inductance to oppose the flow of current with almost zero heat loss.

Before diving into this lesson, you should be comfortable with basic AC concepts: root-mean-square (rms) voltage and current, inductive reactance ($X_L = \omega L$), capacitive reactance ($X_C = \frac{1}{\omega C}$), and the phasor relationship in a series $L\text{-}R$ circuit ($V = \sqrt{V_R^2 + V_L^2}$).

## Why We Need a Choke Coil: AC vs. DC Current Control

In a **direct current (DC)** circuit, current flows steadily in one direction. An ideal inductor offers zero opposition to steady DC because the current is not changing, meaning inductive reactance $X_L = 2\pi f L = 0$ when frequency $f = 0$. Therefore, in a DC circuit, the only practical way to reduce current is to add a **resistance** in series. The price you pay is a continuous loss of electrical energy as heat:

$$
P_{\text{loss}} = I^2 R
$$

In an **alternating current (AC)** circuit, however, the current reverses direction periodically. Because the current is constantly changing, an inductor continuously opposes these changes by generating a back EMF. This allows a **choke coil** to limit the AC current effectively while dissipating very little energy as heat.

| Feature | Controlling DC with a Resistor | Controlling AC with a Choke Coil |
| :--- | :--- | :--- |
| **Mechanism of Opposition** | Ohmic resistance ($R$) | Inductive reactance ($X_L = \omega L$) and tiny coil resistance ($r$) |
| **Energy Loss as Heat** | High ($I^2 R$ per second) | Very small ($P_{\text{av}} \to 0$) |
| **Practical Use** | Simple DC current limiting | AC appliances such as fluorescent tube lights |

## Construction of a Choke Coil

To maximize its ability to oppose AC without wasting energy as heat, a choke coil is built with two specific design choices:

![Diagram comparing large eddy current loops in a solid core with reduced eddy currents in a laminated core](assets/laminated-core-eddy-currents.webp)
*Figure: Solid iron core (left) allows large circulating eddy currents (I) perpendicular to the magnetic field (B), whereas a laminated core with thin insulating coatings (C) restricts eddy currents to narrow loops and reduces heat loss.*

1. **Thick copper coil:** The coil is made of copper wire with very low ohmic resistance $r$, minimizing $I^2 r$ heating.
2. **Soft iron laminated core:** The copper coil is wound over a **soft iron laminated core**. Soft iron has high magnetic permeability (which boosts the self-inductance $L$) and low hysteresis loss. Laminating the core into thin insulated sheets reduces eddy current losses caused by the alternating magnetic flux.

## The Series $L\text{-}R$ Circuit Model and Power Loss

Because no real copper wire has strictly zero resistance, a practical choke coil connected to an external load of resistance $R$ is modeled as a **series $L\text{-}R$ circuit**, where $r$ is the very small internal resistance of the choke coil itself.

### Impedance and Current

In a series $L\text{-}R$ circuit driven by an AC source of rms voltage $E$ and angular frequency $\omega = 2\pi f$, the total resistance is $(R + r)$ and the inductive reactance is $\omega L$. Since the resistive voltage and inductive voltage are $90^\circ$ out of phase, the total impedance $Z$ and current $I$ are:

![Schematic of a resistor R and inductor L connected in series with an AC voltage source](assets/ac-rl-series-circuit.webp)
*Figure: Series R-L circuit diagram showing an AC voltage source connected in series with a resistor (R) and an inductor (L) representing the choke coil.*

$$
Z = \sqrt{(R + r)^2 + (\omega L)^2}
$$

$$
I = \frac{E}{Z} = \frac{E}{\sqrt{(R + r)^2 + (\omega L)^2}}
$$

Because the choke coil has a **large inductance $L$**, the term $\omega L$ is large, making the impedance $Z$ large and reducing the current $I$ appreciably.

### Why Power Loss Approaches Zero

For any AC circuit, the average power dissipated is given by:

$$
P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos\phi
$$

Here, $\cos\phi$ is the **power factor** of the choke coil alone. For the choke coil (which has resistance $r$ and inductance $L$), the impedance of the coil is $\sqrt{r^2 + \omega^2 L^2}$, so its power factor is:

$$
\cos\phi = \frac{r}{Z_{\text{coil}}} = \frac{r}{\sqrt{r^2 + \omega^2 L^2}}
$$

Since the coil is designed so that its resistance $r$ is very small compared to its inductive reactance $\omega L$ ($r \ll \omega L$), we can approximate $\sqrt{r^2 + \omega^2 L^2} \approx \omega L$:

$$
\cos\phi \approx \frac{r}{\omega L} \to 0
$$

As $\cos\phi \to 0$ (meaning the phase angle $\phi \to +\frac{\pi}{2}$, with voltage leading current by nearly $90^\circ$), the average power loss in the choke coil approaches zero:

$$
P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos\phi \to 0
$$

In an ideal choke coil ($r = 0$), $\phi = \frac{\pi}{2}$, $\cos\phi = 0$, and the average power consumed is strictly $0$.

## Application: Fluorescent Tube Light Circuit

One of the most familiar everyday uses of a choke coil is in a **fluorescent tube light**. A standard tube light circuit consists of five key components arranged to start the discharge and then safely limit the running current:

![Circuit diagram of a fluorescent tube light with AC power supply, series ballast choke, filaments, and parallel starter](assets/fluorescent-tube-light-circuit.webp)
*Figure: Classic fluorescent lamp circuit showing the fluorescent tube (A), AC power supply (B), starter (C) with bi-metallic switch (D) and capacitor (E) in parallel, filaments (F), and series choke ballast (G).*

| Component | Connection & Role in the Circuit |
| :--- | :--- |
| **AC Source & Switch** | Supplies alternating voltage and turns the circuit on or off. |
| **Choke Coil (Ballast)** | Connected in **series** with the AC source and the tube light rod; provides a high voltage kick at startup and limits the steady-state AC current with minimal power loss. |
| **Tube Light Rod** | Contains filaments at both ends through which the main AC current flows once the gas ionizes. |
| **Starter** | Connected in **parallel** across the tube light rod (between the two filament ends) to preheat the filaments and trigger the initial arc when the switch is closed. |

## Choke Coil vs. Capacitor for AC Current Control

You might wonder: an ideal **capacitor** also has a phase difference of $\frac{\pi}{2}$ (current leads voltage by $90^\circ$), so its power factor is $\cos(-\frac{\pi}{2}) = 0$, and its average power consumption is also zero. Can a capacitor of suitable capacitance replace a choke coil to reduce AC current without power dissipation?

![Two time-domain plots comparing voltage and current phase shifts in a capacitor and an inductor](assets/vi-phase-capacitor-inductor.webp)
*Figure: Voltage and current versus time for a capacitor (top, current leading voltage by 90 degrees) and an inductor (bottom, voltage leading current by 90 degrees), showing why both yield zero average power dissipation.*

**Yes, theoretically it can.** Both a choke coil and a capacitor can limit AC current without dissipating power as heat.

However, in practice, a **choke coil is preferred over a capacitor** for one decisive reason: **cost**. The cost of a capacitor capable of providing the same reactance as an inductor is much higher than the cost of a choke coil.

## Progressive Worked Examples

### Example 1: Finding Voltage Across a Choke Coil in Series with a Resistor

A choke coil and a resistance are connected in series in an AC circuit, and a potential of $130\text{ V}$ is applied to the circuit. If the potential difference across the resistance is $50\text{ V}$, what is the potential difference across the choke coil?

**Idea / Strategy:** In a series $L\text{-}R$ circuit, the voltage across the resistor ($V_R$) and the voltage across the ideal inductor/choke coil ($V_L$) are $90^\circ$ out of phase, so they add vectorially via the Pythagorean theorem rather than simple arithmetic.

**Step 1: Write the phasor voltage relation.**
The total applied rms voltage $V$ is related to $V_R$ and $V_L$ by:

$$
V = \sqrt{V_R^2 + V_L^2}
$$

**Step 2: Solve for $V_L$.**
Substitute $V = 130\text{ V}$ and $V_R = 50\text{ V}$:

$$
V_L = \sqrt{V^2 - V_R^2} = \sqrt{(130)^2 - (50)^2} = \sqrt{16900 - 2500} = \sqrt{14400} = 120\text{ V}
$$

Notice how $V_R + V_L = 50\text{ V} + 120\text{ V} = 170\text{ V}$, which is greater than the applied $130\text{ V}$ a classic consequence of the $90^\circ$ phase difference.

### Example 2: Designing a Choke Coil for a DC-Rated Lamp on an AC Supply

An electric lamp which runs at $80\text{ V}$ DC consumes $10\text{ A}$ current. The lamp is connected to a $100\text{ V}$, $50\text{ Hz}$ AC source. Compute the inductance of the choke coil required.

**Idea / Strategy:** First find the lamp's ohmic resistance $R$ from its DC rating. Then find the total impedance $Z$ needed to keep the same $10\text{ A}$ current on the $100\text{ V}$ AC source, and use $Z = \sqrt{R^2 + (\omega L)^2}$ to solve for $L$.

**Step 1: Find the resistance $R$ of the lamp.**
From the DC operating condition ($V_{\text{DC}} = 80\text{ V}$, $I = 10\text{ A}$):

$$
R = \frac{V_{\text{DC}}}{I} = \frac{80}{10} = 8\ \Omega
$$

**Step 2: Find the required total impedance $Z$ on the AC supply.**
To maintain the same current $I = 10\text{ A}$ when connected to $V_{\text{AC}} = 100\text{ V}$:

$$
Z = \frac{V_{\text{AC}}}{I} = \frac{100}{10} = 10\ \Omega
$$

**Step 3: Relate impedance to inductive reactance $\omega L$.**
Since the lamp ($R$) and choke coil ($L$) are in series:

$$
Z = \sqrt{R^2 + (\omega L)^2}
$$

$$
(\omega L)^2 = Z^2 - R^2 = (10)^2 - (8)^2 = 100 - 64 = 36
$$

$$
\omega L = 6\ \Omega
$$

**Step 4: Calculate the inductance $L$.**
With $f = 50\text{ Hz}$, the angular frequency is $\omega = 2\pi f = 2\pi \times 50 = 100\pi\text{ rad/s}$:

$$
L = \frac{6}{\omega} = \frac{6}{2\pi \times 50} \approx 0.02\text{ H}
$$

### Example 3: Comparing a Series Resistor vs. a Choke Coil for a Rated Lamp

Calculate the resistance or inductance required to operate a lamp rated $(60\text{ V}, 10\text{ W})$ from an AC source of $(100\text{ V}, 50\text{ Hz})$.

**Idea / Strategy:** First determine the safe operating current of the lamp from its power and voltage ratings. For a series resistor, voltages add algebraically because both are in phase with the current. For a series inductor, voltages add in quadrature ($V_{\text{lamp}}^2 + V_L^2 = V^2$).

**Step 1: Find the rated current through the lamp.**
The maximum voltage across the lamp is $V_{\text{lamp}} = 60\text{ V}$ and its power is $10\text{ W}$, so:

$$
I = \frac{\text{Wattage}}{\text{Voltage}} = \frac{10}{60} = \frac{1}{6}\text{ A}
$$

**Step 2: Part (a)   Required series resistance $R$.**
When a resistor $R$ is placed in series with the resistive lamp, the voltages are in phase and add directly:

$$
V_{\text{lamp}} + V_R = 100 \implies V_R = 100 - 60 = 40\text{ V}
$$

Using Ohm's law $V_R = I R$:

$$
40 = \frac{1}{6} R \implies R = 240\ \Omega
$$

**Step 3: Part (b)   Required series inductance $L$.**
When an inductor $L$ is placed in series with the lamp, $V_{\text{lamp}}$ and $V_L$ are $90^\circ$ out of phase:

$$
V_{\text{lamp}}^2 + V_L^2 = V^2
$$

$$
(60)^2 + V_L^2 = (100)^2 \implies V_L = \sqrt{10000 - 3600} = 80\text{ V}
$$

Using $V_L = I X_L$ with $I = \frac{1}{6}\text{ A}$:

$$
X_L = \frac{V_L}{I} = 80 \times 6 = 480\ \Omega
$$

Finally, since $X_L = 2\pi f L$ with $f = 50\text{ Hz}$:

$$
L = \frac{X_L}{2\pi f} = \frac{480}{2\pi \times 50} \approx 1.5\text{ H}
$$

### Example 4: Choke Coil in Series with a Capacitor at Resonance

A choke coil of resistance $R$ and inductance $L$ is connected in series with a capacitor $C$, and the complete combination is connected to an AC voltage source. The circuit resonates when the angular frequency of the supply is $\omega = \omega_0$.
1. Find the relation between $\omega_0$, $L$, and $C$.
2. What is the phase difference between $V$ and $I$ at resonance, and does it change when the resistance $R$ of the choke coil is zero?

**Idea / Strategy:** A choke coil with resistance $R$ and inductance $L$ in series with a capacitor $C$ forms a standard series $L\text{-}C\text{-}R$ circuit. At resonance, inductive reactance equals capacitive reactance ($X_L = X_C$), making the circuit purely resistive.

**Step 1: Find the resonant angular frequency $\omega_0$.**
At resonance, $X_L = X_C$:

$$
\omega_0 L = \frac{1}{\omega_0 C} \implies \omega_0^2 = \frac{1}{LC} \implies \omega_0 = \frac{1}{\sqrt{LC}}
$$

**Step 2: Find the phase difference $\phi$ at resonance.**
At resonance, the total impedance is minimum and equals $Z = R$. Therefore, the power factor is:

$$
\cos\phi = \frac{R}{Z} = \frac{R}{R} = 1 \implies \phi = 0
$$

Even if the resistance of the choke coil were zero ($R = 0$), the reactances $X_L$ and $X_C$ still cancel out completely at $\omega = \omega_0$, so the phase difference between $V$ and $I$ at resonance is **always zero** (independent of $R$).

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Series $L\text{-}R$ Impedance** | $Z = \sqrt{(R + r)^2 + (\omega L)^2}$ | Total opposition to AC ($\Omega$); $r$ is coil resistance |
| **Circuit Current** | $I = \frac{E}{Z} = \frac{E}{\sqrt{(R + r)^2 + (\omega L)^2}}$ | RMS current ($\text{A}$) for applied rms voltage $E$ ($\text{V}$) |
| **Choke Coil Power Factor** | $\cos\phi = \frac{r}{\sqrt{r^2 + \omega^2 L^2}} \approx \frac{r}{\omega L}$ | Dimensionless ratio ($0$ to $1$); approaches $0$ for small $r$ |
| **Average Power Loss** | $P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos\phi$ | Actual power dissipated as heat ($\text{W}$); $\to 0$ in a choke |
| **Series Voltage Relation** | $V = \sqrt{V_R^2 + V_L^2}$ | Total rms voltage ($\text{V}$) across series $R$ and ideal $L$ |
| **Series Resonance Frequency** | $\omega_0 = \frac{1}{\sqrt{LC}}$ | Resonant angular frequency ($\text{rad/s}$) with series $C$ |

## Common Mistakes and JEE Traps

1. **Adding voltages algebraically in an $L\text{-}R$ circuit:**
   - **Wrong:** Writing $V = V_R + V_L$ when a choke coil is in series with a resistor or lamp (e.g., saying $V_L = 130 - 50 = 80\text{ V}$).
   - **Right:** Voltages across $R$ and $L$ are $90^\circ$ out of phase, so always use $V = \sqrt{V_R^2 + V_L^2}$ (giving $V_L = \sqrt{130^2 - 50^2} = 120\text{ V}$).
2. **Assuming a choke coil works in a DC circuit:**
   - **Wrong:** Thinking a choke coil can limit steady DC current without energy loss.
   - **Right:** For DC, $f = 0 \implies X_L = 2\pi f L = 0$, so an ideal choke offers no reactance to steady DC. Only resistance limits steady DC.
3. **Thinking a choke coil's phase angle changes at resonance when $R \to 0$:**
   - **Wrong:** Thinking that if $R = 0$, $\cos\phi = \frac{R}{Z} = \frac{0}{0}$ becomes undefined or non-zero at resonance.
   - **Right:** At series resonance ($\omega_0 = \frac{1}{\sqrt{LC}}$), $X_L = X_C$ cancels the reactive part, so the phase difference between $V$ and $I$ is **always zero** regardless of $R$.

## Quick Check (Try It Yourself)

**Question 1:** Why is a choke coil preferred over a resistor for reducing current in an AC circuit, and why is it preferred over a capacitor?

<details>
<summary>Show Answer & Explanation</summary>

A choke coil is preferred over a resistor because a resistor dissipates electrical energy continuously as heat ($I^2 R$), whereas a choke coil has very small resistance $r$ and large inductance $L$, so its power factor $\cos\phi \approx \frac{r}{\omega L} \to 0$ and average power loss $P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos\phi \to 0$.

Although a capacitor can also reduce AC current with zero average power dissipation, a choke coil is preferred over a capacitor because the **cost of a capacitor** of the same reactance is much higher than the cost of an inductance (choke coil).

</details>

**Question 2:** A $100\text{ V}$ DC lamp draws $5\text{ A}$ current. If it is connected to a $260\text{ V}$, $50\text{ Hz}$ AC supply in series with an ideal choke coil, what inductive reactance $X_L$ is needed to keep the current at $5\text{ A}$?

<details>
<summary>Show Answer & Explanation</summary>

First, find the resistance of the lamp from its DC rating:

$$
R = \frac{V_{\text{DC}}}{I} = \frac{100}{5} = 20\ \Omega
$$

Next, find the total impedance required on the $260\text{ V}$ AC supply to maintain $I = 5\text{ A}$:

$$
Z = \frac{V_{\text{AC}}}{I} = \frac{260}{5} = 52\ \Omega
$$

Using $Z = \sqrt{R^2 + X_L^2}$:

$$
X_L = \sqrt{Z^2 - R^2} = \sqrt{52^2 - 20^2} = \sqrt{2704 - 400} = \sqrt{2304} = 48\ \Omega
$$

</details>

**Question 3:** A choke coil of resistance $r$ and inductance $L$ is connected in series with a capacitor $C$ across an AC source of angular frequency $\omega = \frac{1}{\sqrt{LC}}$. What is the power factor of the circuit?

<details>
<summary>Show Answer & Explanation</summary>

At $\omega = \frac{1}{\sqrt{LC}}$, the circuit is at **series resonance**, where $X_L = X_C$. Therefore, the total impedance is $Z = \sqrt{r^2 + (X_L - X_C)^2} = r$.

The power factor is:

$$
\cos\phi = \frac{r}{Z} = \frac{r}{r} = 1
$$

The phase difference is $\phi = 0$, independent of the value of $r$.

</details>

