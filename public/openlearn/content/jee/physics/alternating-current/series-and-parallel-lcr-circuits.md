# Series and Parallel L-C-R Circuits

## Introduction

Have you ever wondered how a radio receiver tunes into a single station out of hundreds of overlapping broadcast signals, or why electrical engineers carefully balance inductors and capacitors in power grids? The answer lies in **L-C-R circuits** circuits that combine a resistor ($R$), an inductor ($L$), and a capacitor ($C$).

Think of an L-C-R circuit like a car's suspension system on a bumpy road. The **resistor** acts like the shock absorber, dissipating energy as heat. The **inductor** acts like the heavy mass of the car, resisting sudden changes in motion (just as an inductor resists sudden changes in current). The **capacitor** acts like the spring, storing and releasing energy back and forth (just as a capacitor stores and releases electric charge). When you drive at different speeds (frequencies), the spring and mass can either fight each other or work together, dramatically changing how smoothly the system responds.

Before diving into L-C-R circuits, make sure you are comfortable with how individual components behave in an AC circuit:
- Across a pure **resistor** ($R$), voltage $V_R = I R$ is **in phase** with current $I$.
- Across a pure **inductor** ($L$), voltage $V_L = I X_L$ **leads** current $I$ by $\frac{\pi}{2}$ ($90^\circ$), where inductive reactance is $X_L = \omega L = 2\pi f L$.
- Across a pure **capacitor** ($C$), voltage $V_C = I X_C$ **lags** behind current $I$ by $\frac{\pi}{2}$ ($90^\circ$), where capacitive reactance is $X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$.

---

## Series L-C-R Circuit

### Circuit Setup and Why Simple Addition Fails

In a **series L-C-R circuit**, a resistor $R$, an inductor $L$, and a capacitor $C$ are connected end-to-end in a single loop with an alternating emf source $E = E_0 \sin \omega t$.

![Series RLC circuit schematic with resistor R, inductor L, and capacitor C connected in series](assets/series-rlc-circuit.webp)
*Figure: Schematic of a series L-C-R circuit with resistor R, inductor L, and capacitor C sharing a common current I under an applied voltage V.*

Because all three components sit on the same single path, the **instantaneous current $I$ has the same amplitude and phase** through $L$, $C$, and $R$ at every moment. At any instant $t$, the potential differences across the three elements are:

$$
V_R = I R, \qquad V_L = I X_L, \qquad V_C = I X_C
$$

Here is the crucial catch: in a DC circuit, you could simply add the voltages as $V_R + V_L + V_C$. In an AC circuit, however, **$E \neq V_R + V_L + V_C$** as plain numbers, because $V_R$, $V_L$, and $V_C$ reach their peaks at different times. To combine them accurately, we use a **phasor diagram**, treating alternating voltages as rotating vectors.

### Phasor Diagram and Resultant EMF

Since the current $I$ is common to all three elements in series, we draw the current phasor $I$ along the horizontal reference axis ($X$-axis):

![Phasor diagram for a series RLC circuit showing resistive, inductive, capacitive, and resultant vectors](assets/series-rlc-phasor-diagram-svg.webp)
*Figure: Phasor diagram of a series L-C-R circuit illustrating the resistive component along the horizontal axis, opposing inductive and capacitive phasors along the vertical axis, and the resultant phasor.*

1. **$V_R$** is in phase with $I$, so its phasor points **horizontally to the right** (along $I$).
2. **$V_L$** leads $I$ by $90^\circ$ ($\frac{\pi}{2}$), so its phasor points **vertically upward**.
3. **$V_C$** lags behind $I$ by $90^\circ$ ($\frac{\pi}{2}$), so its phasor points **vertically downward**.

Notice that $V_L$ and $V_C$ point in **exact opposite directions** ($180^\circ$ or $\pi$ apart). When two vectors point in opposite directions, their combined effect along the vertical axis is simply their difference, $(V_L - V_C)$:
- If $V_L > V_C$, the net reactive voltage $(V_L - V_C)$ points **upward**.
- If $V_C > V_L$, the net reactive voltage $(V_C - V_L)$ points **downward**.

Now we have two perpendicular phasors: $V_R$ horizontally and $(V_L - V_C)$ vertically. By the Pythagorean theorem, the magnitude of the resultant applied emf $E$ is:

$$
E = \sqrt{V_R^2 + (V_L - V_C)^2}
$$

### Deriving Current, Impedance ($Z$), and Phase Angle ($\phi$)

Substitute $V_R = I R$, $V_L = I X_L$, and $V_C = I X_C$ into the resultant emf equation:

$$
E = \sqrt{(I R)^2 + (I X_L - I X_C)^2} = I \sqrt{R^2 + (X_L - X_C)^2}
$$

Solving for the current $I$ gives:

$$
I = \frac{E}{\sqrt{R^2 + (X_L - X_C)^2}}
$$

Comparing this with Ohm's law ($I = \frac{E}{Z}$), the effective opposition offered by the series L-C-R circuit to the flow of AC is called the **impedance** ($Z$):

$$
Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2}
$$

From the right triangle formed by the phasors, the **phase angle** $\phi$ between the applied emf $E$ and the current $I$ satisfies:

$$
\tan \phi = \frac{V_L - V_C}{V_R} = \frac{X_L - X_C}{R}
$$

When $X_L > X_C$, $\tan \phi$ is positive, meaning the applied emf $E$ leads the current $I$ by angle $\phi$. When $X_C > X_L$, $\tan \phi$ is negative, meaning $E$ lags behind $I$.

---

## Series L-C-R vs. Parallel L-C-R Circuits

While a **series** L-C-R circuit shares the same **current** across all elements and adds voltages vectorially, a **parallel** L-C-R circuit connects $R$, $L$, and $C$ across the same AC source, so all three branches share the same **voltage** $V$ and we add branch currents vectorially.

![Parallel RLC circuit schematic with resistor R, inductor L, and capacitor C in parallel branches](assets/parallel-rlc-circuit.webp)
*Figure: Schematic of a parallel L-C-R circuit where resistor R, inductor L, and capacitor C share a common voltage V while carrying separate branch currents.*

Before comparing them side by side, let us introduce the parallel counterparts of resistance, reactance, and impedance:
- **Conductance** $G = \frac{1}{R}$ (unit: mho or siemens, $\text{S}$)
- **Inductive susceptance** $S_L = \frac{1}{X_L}$ (unit: mho or $\text{S}$)
- **Capacitive susceptance** $S_C = \frac{1}{X_C}$ (unit: mho or $\text{S}$)
- **Admittance** $Y = \frac{1}{Z}$ (unit: mho or $\text{S}$), which measures how easily AC flows through the circuit.

In a parallel L-C-R circuit, the common voltage $V$ is drawn along the horizontal reference axis:
- $I_R = \frac{V}{R} = V G$ is **in phase** with $V$ (horizontal).
- $I_C = \frac{V}{X_C} = V S_C$ **leads** $V$ by $90^\circ$ (vertically upward).
- $I_L = \frac{V}{X_L} = V S_L$ **lags** behind $V$ by $90^\circ$ (vertically downward).

Here is the complete comparison between Series and Parallel L-C-R circuits:

| Feature | Series L-C-R Circuit | Parallel L-C-R Circuit |
| :--- | :--- | :--- |
| **Circuit Connection** | $R$, $L$, and $C$ connected end-to-end in a single loop with the AC source. | $R$, $L$, and $C$ connected in parallel branches across the AC source. |
| **Common Quantity** | Current $I$ is the same through $R$, $L$, and $C$. | Voltage $V$ is the same across $R$, $L$, and $C$. |
| **Phasor Diagram Reference** | Current $I$ along $+X$-axis; $V_R$ along $I$, $V_L$ along $+Y$, $V_C$ along $-Y$. | Voltage $V$ along $+X$-axis; $I_R$ along $V$, $I_C$ along $+Y$, $I_L$ along $-Y$. |
| **Case (i): Inductive Voltage / Capacitive Current** | If $V_L > V_C$: net vertical voltage is $(V_L - V_C)$ upward along $+Y$; $V_R$ is along $+X$. | If $I_C > I_L$: net vertical current is $(I_C - I_L)$ upward along $+Y$; $I_R$ is along $+X$. |
| **Case (ii): Capacitive Voltage / Inductive Current** | If $V_C > V_L$: net vertical voltage is $(V_C - V_L)$ downward along $-Y$; $V_R$ is along $+X$. | If $I_L > I_C$: net vertical current is $(I_L - I_C)$ downward along $-Y$; $I_R$ is along $+X$. |
| **Resultant Source Equation** | $V = \sqrt{V_R^2 + (V_L - V_C)^2}$ | $I = \sqrt{I_R^2 + (I_L - I_C)^2}$ |
| **Impedance ($Z$) vs. Admittance ($Y$)** | $Z = \sqrt{R^2 + (X_L - X_C)^2}$ | $Y = \sqrt{G^2 + (S_L - S_C)^2}$ |
| **Phase Angle ($\tan \phi$)** | $\tan \phi = \frac{X_L - X_C}{R} = \frac{V_L - V_C}{V_R}$ | $\tan \phi = \frac{S_L - S_C}{G} = \frac{I_L - I_C}{I_R}$ |
| **Characteristic Triangle** | **Impedance triangle**: horizontal base $R$, vertical side $X = X_L - X_C$, hypotenuse $Z$, angle $\phi$ between $R$ and $Z$. | **Admittance triangle**: horizontal base $G$, vertical side $S_L - S_C$ (downward), hypotenuse $Y$, angle $\phi$ between $G$ and $Y$. |

---

## Golden Key Points

These four rules will help you instantly determine the behavior of any L-C-R circuit without getting lost in algebra:

### 1. Inductive vs. Capacitive Nature (Series)
- If $X_L > X_C$, then $V$ leads $I$, $\phi$ is **positive**, and the circuit is **inductive** in nature.
- If $X_C > X_L$, then $V$ lags behind $I$, $\phi$ is **negative**, and the circuit is **capacitive** in nature.

### 2. Inductive vs. Capacitive Nature (Parallel)
- If $S_L > S_C$ (which means $X_L < X_C$, so more current flows through the inductor), then $V$ leads $I$, $\phi$ is **positive**, and the circuit is **inductive** in nature.
- If $S_C > S_L$ (which means $X_C < X_L$, so more current flows through the capacitor), then $V$ lags behind $I$, $\phi$ is **negative**, and the circuit is **capacitive** in nature.

### 3. Can Component Voltage or Current Exceed the Source?
In an AC circuit, the voltage across $L$ or $C$ (in series) or the current through $L$ or $C$ (in parallel) **can be greater than the source voltage or source current, but ONLY when the circuit contains both $L$ and $C$**. Across a resistor $R$, the voltage or current is **never** greater than the source voltage or source current. Why? Because $V_L$ and $V_C$ (or $I_L$ and $I_C$) are $180^\circ$ out of phase and partially cancel each other out, allowing each individual reactive component to hold a large voltage (or current) while their difference stays smaller than the source.

### 4. Phase Difference Between $I_L$ and $I_C$ in Parallel AC
In a parallel AC circuit, $I_C$ leads the common voltage $V$ by $\frac{\pi}{2}$ and $I_L$ lags behind $V$ by $\frac{\pi}{2}$. Therefore, the phase difference between $I_L$ and $I_C$ is always $\pi$ ($180^\circ$).

---

## Progressive Worked Examples

### Example 1: Finding Ammeter Reading and Component Voltages in a Series L-C-R Circuit

A series L-C-R circuit has $R = 10\,\Omega$, $X_L = 20\,\Omega$, and $X_C = 10\,\Omega$ connected in series with an AC ammeter and an alternating voltage source $E = 100 \sin(100\pi t)\text{ V}$. Find the reading of the AC ammeter, and calculate the potential differences across the resistor ($V_R$) and the capacitor ($V_C$).

**Idea / Strategy:** Compute the total impedance $Z$ from $R$, $X_L$, and $X_C$. Use the peak source voltage $V_0 = 100\text{ V}$ to find the peak current $I_0$, convert $I_0$ to the RMS current (since an AC ammeter always reads the RMS value), and then multiply $I_{\text{rms}}$ by $R$ and $X_C$.

**Step 1: Calculate the impedance $Z$.**

$$
Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{10^2 + (20 - 10)^2} = \sqrt{100 + 100} = 10\sqrt{2}\,\Omega
$$

**Step 2: Find the peak current $I_0$ and the AC ammeter reading ($I_{\text{rms}}$).**
From $E = 100 \sin(100\pi t)\text{ V}$, the peak voltage is $V_0 = 100\text{ V}$.

$$
I_0 = \frac{V_0}{Z} = \frac{100}{10\sqrt{2}} = \frac{10}{\sqrt{2}}\text{ A}
$$

Since an AC ammeter reads the RMS value:

$$
I_{\text{rms}} = \frac{I_0}{\sqrt{2}} = \frac{10}{\sqrt{2} \times \sqrt{2}} = \frac{10}{2} = 5\text{ A}
$$

**Step 3: Calculate the potential differences $V_R$ and $V_C$.**

$$
V_R = I_{\text{rms}} R = 5 \times 10 = 50\text{ V}
$$

$$
V_C = I_{\text{rms}} X_C = 5 \times 10 = 50\text{ V}
$$

---

### Example 2: Finding RMS Current from $L$, $C$, $R$, and Frequency

In a series L-C-R circuit connected to an AC source, $R = 300\,\Omega$, $C = 20\,\mu\text{F}$, $L = 1.0\text{ H}$, $E_{\text{rms}} = 50\text{ V}$, and $f = \frac{50}{\pi}\text{ Hz}$. Find the RMS current in the circuit.

**Idea / Strategy:** First convert the frequency $f$ into angular frequency $\omega = 2\pi f$. Then compute $X_L = \omega L$ and $X_C = \frac{1}{\omega C}$, find the impedance $Z$, and divide $E_{\text{rms}}$ by $Z$ to get $I_{\text{rms}}$.

**Step 1: Find the angular frequency $\omega$ and the reactances $X_L$ and $X_C$.**

$$
\omega = 2\pi f = 2\pi \times \frac{50}{\pi} = 100\text{ rad/s}
$$

$$
X_L = \omega L = 100 \times 1.0 = 100\,\Omega
$$

$$
X_C = \frac{1}{\omega C} = \frac{1}{100 \times 20 \times 10^{-6}} = \frac{1}{2 \times 10^{-3}} = \frac{10^3}{2} = 500\,\Omega
$$

**Step 2: Calculate the impedance $Z$ and RMS current $I_{\text{rms}}$.**

$$
Z = \sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2} = \sqrt{(300)^2 + (100 - 500)^2} = \sqrt{300^2 + (-400)^2} = 100\sqrt{9 + 16} = 500\,\Omega
$$

$$
I_{\text{rms}} = \frac{E_{\text{rms}}}{Z} = \frac{50}{500} = \frac{1}{10} = 0.1\text{ A}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Series Resultant EMF** | $E = \sqrt{V_R^2 + (V_L - V_C)^2}$ | Net voltage across series L-C-R ($\text{V}$) |
| **Series Impedance** | $Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2}$ | Total opposition in series L-C-R ($\Omega$) |
| **Series Current** | $I = \frac{E}{\sqrt{R^2 + (X_L - X_C)^2}}$ | Current in series L-C-R ($\text{A}$) |
| **Series Phase Angle** | $\tan \phi = \frac{X_L - X_C}{R} = \frac{V_L - V_C}{V_R}$ | Phase angle by which $E$ leads $I$ (rad or degrees) |
| **Parallel Resultant Current** | $I = \sqrt{I_R^2 + (I_L - I_C)^2}$ | Net source current in parallel L-C-R ($\text{A}$) |
| **Parallel Admittance** | $Y = \sqrt{G^2 + (S_L - S_C)^2}$ | Reciprocal of impedance $Y = \frac{1}{Z}$ (mho or $\text{S}$) |
| **Parallel Phase Angle** | $\tan \phi = \frac{S_L - S_C}{G} = \frac{I_L - I_C}{I_R}$ | Phase angle between $V$ and $I$ (rad or degrees) |

---

## Common Mistakes and JEE Traps

1. **Adding voltages algebraically in a series L-C-R circuit**
   - **Wrong:** $E = V_R + V_L + V_C$
   - **Right:** $E = \sqrt{V_R^2 + (V_L - V_C)^2}$ because $V_R$, $V_L$, and $V_C$ have different phases ($V_L$ and $V_C$ are $180^\circ$ apart, and both are $90^\circ$ from $V_R$).
2. **Assuming component voltages can never exceed the source voltage**
   - **Wrong:** Thinking $V_L$ or $V_C$ must always be less than $E$.
   - **Right:** $V_L$ or $V_C$ can exceed $E$ whenever **both $L$ and $C$** are present in the circuit (because $V_L$ and $V_C$ partially cancel). Only $V_R$ can never exceed $E$.
3. **Confusing series and parallel inductive/capacitive conditions**
   - **Wrong:** Assuming $X_L > X_C$ means inductive in a parallel circuit too.
   - **Right:** In series, $X_L > X_C$ is inductive. In parallel, **susceptances** determine the dominant branch: $S_L > S_C$ (meaning $X_L < X_C$) makes the parallel circuit inductive.
4. **Forgetting that AC meters read RMS values**
   - **Wrong:** Plugging $V_0$ from $E = V_0 \sin \omega t$ into $I = V_0 / Z$ and calling it the ammeter reading.
   - **Right:** An AC ammeter always reads $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$.

---

## Quick Check (Try It Yourself)

1. A series L-C-R circuit has $R = 40\,\Omega$, $X_L = 70\,\Omega$, and $X_C = 40\,\Omega$. Find its impedance $Z$ and state whether the circuit is inductive or capacitive.

<details>
<summary>Show Answer & Explanation</summary>

Using the impedance formula:

$$Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{40^2 + (70 - 40)^2} = \sqrt{40^2 + 30^2} = 50\,\Omega$$

Since $X_L > X_C$ ($70\,\Omega > 40\,\Omega$), the applied voltage leads the current ($\phi$ is positive), so the circuit is **inductive** in nature.

</details>

2. In a parallel L-C-R circuit, the branch currents are $I_R = 3\text{ A}$, $I_L = 6\text{ A}$, and $I_C = 2\text{ A}$. Calculate the total source current $I$ and $\tan \phi$.

<details>
<summary>Show Answer & Explanation</summary>

Using the parallel current formula:

$$I = \sqrt{I_R^2 + (I_L - I_C)^2} = \sqrt{3^2 + (6 - 2)^2} = \sqrt{9 + 16} = 5\text{ A}$$

The phase angle satisfies:

$$\tan \phi = \frac{I_L - I_C}{I_R} = \frac{6 - 2}{3} = \frac{4}{3}$$

</details>

3. Can the voltage across a resistor $R$ in a series L-C-R circuit ever exceed the source voltage $E$? Explain briefly.

<details>
<summary>Show Answer & Explanation</summary>

**No.** In an AC circuit, the voltage across $R$ is **never** greater than the source voltage $E$ (since $E = \sqrt{V_R^2 + (V_L - V_C)^2} \ge V_R$). Only the voltages across $L$ or $C$ can exceed the source voltage, and that happens only when both $L$ and $C$ are present in the circuit.

</details>

