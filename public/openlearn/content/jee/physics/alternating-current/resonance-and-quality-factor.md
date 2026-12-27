## Introduction

Have you ever turned the tuning knob on an old FM radio and heard static suddenly snap into crystal-clear music? Out of dozens of radio stations broadcasting electromagnetic waves through the air simultaneously, your radio picks out **just one** frequency and amplifies it while ignoring all the rest. That selective superpower is **electrical resonance**.

In an alternating current (AC) circuit, resistors oppose current equally at all frequencies, whereas inductors and capacitors respond strongly and oppositely to changes in frequency. When you combine an inductor ($L$) and a capacitor ($C$) in the same circuit, there is one special frequency where their opposing effects cancel each other out. At that frequency, the circuit's response changes dramatically: in a series circuit, the current surges to a maximum; in a parallel circuit, the total current drawn from the source drops to a minimum.

Before diving into this lesson, you should be comfortable with:
- Inductive reactance ($X_L = \omega L = 2\pi f L$) and capacitive reactance ($X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$)
- Impedance ($Z$) and phase angle ($\phi$) in a series $L$-$C$-$R$ circuit
- RMS voltage ($V_{\text{rms}}$) and RMS current ($I_{\text{rms}}$)

---

## What Is Resonance?

Imagine pushing a child on a swing. If you push at random intervals, the swing barely moves. If you match your pushes to the swing's **natural frequency**, even gentle pushes build up a huge amplitude.

An electrical circuit behaves the same way. **Resonance** occurs when the natural frequency of the circuit equals the frequency of the applied alternating voltage.

For resonance to occur in an AC circuit, **both an inductor ($L$) and a capacitor ($C$) must be present**. A pure $R$-$L$ or pure $R$-$C$ circuit cannot resonate because it takes two energy-storing elements an inductor storing magnetic energy and a capacitor storing electric energy exchanging energy back and forth to create a natural oscillation frequency.

There are two main types of electrical resonance:
1. **Series Resonance** (components connected end-to-end in a single loop)
2. **Parallel Resonance** (inductive and capacitive branches connected in parallel across the source)

---

## Series Resonance

Consider a resistor $R$, an inductor $L$, and a capacitor $C$ connected in series across an AC source of RMS voltage $V$ and variable frequency $f$ (angular frequency $\omega = 2\pi f$).

![Series RLC circuit diagram with AC source V, resistor R, inductor L, and capacitor C](assets/series-rlc-circuit.webp)
*Figure: A series L-C-R circuit showing the AC voltage source V connected end-to-end with resistor R, inductor L, and capacitor C carrying the same current I.*

In a series $L$-$C$-$R$ circuit, the impedance $Z$ and phase angle $\phi$ between the applied voltage and current are:

$$
Z = \sqrt{R^2 + (X_L - X_C)^2}
$$

$$
\tan\phi = \frac{X_L - X_C}{R}
$$

Because $X_L = \omega L$ increases with frequency while $X_C = \frac{1}{\omega C}$ decreases with frequency, there is a unique frequency where the two reactances become equal. At that point, the $(X_L - X_C)$ term vanishes completely!

### Conditions at Series Resonance

At the resonant frequency $f_r$, the following five conditions hold simultaneously:

1. **Equal reactances:** $X_L = X_C$
2. **Equal reactive voltages:** Since the same current $I$ flows through all series elements, $V_L = I X_L$ and $V_C = I X_C$, so $V_L = V_C$. Because $V_L$ leads $I$ by $90^\circ$ and $V_C$ lags $I$ by $90^\circ$, they are $180^\circ$ out of phase and cancel each other out.
3. **Zero phase difference:** $\phi = 0$, meaning the applied voltage $V$ and current $I$ are in the same phase (purely resistive behavior).
4. **Minimum impedance:** $Z_{\min} = \sqrt{R^2 + 0^2} = R$.
5. **Maximum current:** $I_{\max} = \frac{V}{Z_{\min}} = \frac{V}{R}$.

### Derivation of the Resonant Frequency

Starting from the resonance condition $X_L = X_C$:

$$
\omega_r L = \frac{1}{\omega_r C}
$$

Multiply both sides by $\omega_r$ and divide by $L$:

$$
\omega_r^2 = \frac{1}{LC}
$$

Taking the positive square root gives the **resonant angular frequency**:

$$
\omega_r = \frac{1}{\sqrt{LC}}
$$

Since $\omega_r = 2\pi f_r$, the **resonant frequency** in hertz ($\text{Hz}$) is:

$$
f_r = \frac{1}{2\pi\sqrt{LC}}
$$

Notice that $f_r$ depends **only on $L$ and $C$**, not on the resistance $R$.

### Variation of Impedance ($Z$) and Current ($I$) with Frequency ($f$)

To understand how a series $L$-$C$-$R$ circuit behaves across the entire frequency spectrum, compare $X_L$ and $X_C$ on either side of $f_r$:

| Frequency Range | Reactance Comparison | Dominant Nature | Phase Angle ($\phi$) | Impedance ($Z$) & Current ($I$) Behavior |
| :--- | :--- | :--- | :--- | :--- |
| $f < f_r$ | $X_L < X_C$ | Capacitive | Negative ($I$ leads $V$) | As $f$ increases toward $f_r$, $Z$ decreases and $I$ increases |
| $f = f_r$ | $X_L = X_C$ | Purely Resistive | $\phi = 0$ ($V$ and $I$ in phase) | $Z$ reaches its minimum ($Z_{\min} = R$); $I$ reaches its maximum ($I_{\max} = V/R$) |
| $f > f_r$ | $X_L > X_C$ | Inductive | Positive ($V$ leads $I$) | As $f$ increases beyond $f_r$, $Z$ increases and $I$ decreases |

As frequency $f$ increases from $0$:
- On a **$Z$-$f$ graph**, the impedance $Z$ starts very large (because $X_C \to \infty$ as $f \to 0$), **first decreases** to a minimum value $Z_{\min} = R$ at $f = f_r$, and **then increases** as $X_L$ grows linearly with $f$.
- On an **$I$-$f$ graph**, the current $I = V/Z$ starts at $0$, **first increases** to a sharp peak $I_{\max} = V/R$ at $f = f_r$, and **then decreases** back toward $0$ at high frequencies.

### Acceptor Circuit and Radio/TV Tuning

Because a series resonant circuit offers **minimum impedance** at $f = f_r$, it most readily accepts the current whose frequency matches its natural frequency out of many incoming signals of different frequencies. For this reason, a series resonant circuit is called an **acceptor circuit**.

In **radio or TV tuning**, the antenna picks up signals at many different frequencies simultaneously. By adjusting a variable capacitor (or inductor) in the tuning circuit, you change $f_r = \frac{1}{2\pi\sqrt{LC}}$ until it matches the frequency of your desired station. That station's signal experiences minimum impedance and produces the strongest current, while all other stations are suppressed.

---

## Half-Power Frequencies, Bandwidth, and Quality Factor ($Q$)

A resonance curve ($I$ vs. $f$) has a peak at $f_r$, but how narrow or broad is that peak? To measure this, we look at how quickly the current and the power dissipated in the resistor drops off as we move away from $f_r$.

### Half-Power Frequencies and Bandwidth

The average power dissipated in the circuit is $P = I^2 R$. At resonance, power is maximum:

$$
P_{\max} = I_{\max}^2 R
$$

The **half-power frequencies** $f_1$ (below $f_r$) and $f_2$ (above $f_r$) are the two frequencies at which the power drops to **half of its maximum value**:

$$
P = \frac{P_{\max}}{2} \implies I^2 R = \frac{I_{\max}^2 R}{2} \implies I = \frac{I_{\max}}{\sqrt{2}}
$$

The **bandwidth** ($\Delta f$) of the resonant circuit is the width of the frequency interval between the two half-power frequencies:

$$
\Delta f = f_2 - f_1
$$

A smaller bandwidth means the circuit is more selective it accepts a narrower slice of frequencies around $f_r$.

### Quality Factor ($Q$)

The **Quality factor ($Q$-factor)** of an AC circuit gives a measure of how much energy is stored in the reactive components ($L$ and $C$) compared to how much energy is lost as heat in the resistor ($R$) each cycle:

$$
Q = 2\pi \left(\frac{\text{maximum energy stored per cycle}}{\text{maximum energy loss per cycle}}\right)
$$

Key properties of $Q$:
- It represents the **sharpness of resonance** (higher $Q$ means a sharper, narrower peak).
- It is a **unitless and dimensionless** quantity.

In terms of circuit parameters at resonance, $Q$ can be written in several equivalent forms:

$$
Q = \frac{(X_L)_r}{R} = \frac{(X_C)_r}{R} = \frac{2\pi f_r L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{f_r}{\Delta f} = \frac{f_r}{\text{bandwidth}}
$$

Let us verify how $\frac{2\pi f_r L}{R}$ leads to $\frac{1}{R}\sqrt{\frac{L}{C}}$: substitute $2\pi f_r = \omega_r = \frac{1}{\sqrt{LC}}$ into $\frac{\omega_r L}{R}$:

$$
Q = \frac{1}{R} \left(\frac{L}{\sqrt{LC}}\right) = \frac{1}{R}\sqrt{\frac{L}{C}}
$$

### Magnification Factor

Even though $V_L$ and $V_C$ cancel each other out in the total loop voltage at resonance, each individual voltage across $L$ or $C$ can be **much larger** than the applied source voltage $E$:

$$
V_L = I_{\max} (X_L)_r = \left(\frac{E}{R}\right)(X_L)_r = \left(\frac{(X_L)_r}{R}\right) E = Q E
$$

Similarly, since $V_L = V_C$ at resonance:

$$
V_L = V_C = Q E
$$

Thus, at resonance, the **Magnification factor equals the $Q$-factor**. If $Q = 50$ and the supply is $10\text{ V}$, the voltage across the inductor and capacitor reaches $500\text{ V}$ each!

### Sharpness of Resonance and Effect of Resistance $R$

Sharpness of resonance is directly proportional to both the quality factor and the magnification factor:

$$
\text{Sharpness} \propto \text{Quality factor } (Q) \propto \text{Magnification factor}
$$

Look at the formula $Q = \frac{1}{R}\sqrt{\frac{L}{C}}$ and $I_{\max} = \frac{V}{R}$. If you keep $L$ and $C$ fixed and compare three resistors $R_1 < R_2 < R_3$:
- Decreasing $R$ increases $I_{\max}$, increases $Q$, and narrows the bandwidth $\Delta f = \frac{f_r}{Q}$.
- Therefore, **$R$ decreases $\implies$ $Q$ increases $\implies$ Sharpness increases**.
- On an $I$-$f$ graph showing curves for $R_1 < R_2 < R_3$, all three curves peak at the **same resonant frequency** $f_r$, with $R_1$ producing the tallest, sharpest peak and $R_3$ producing the lowest, flattest curve.

---

## Parallel Resonance

Now consider an inductor $L$ and a capacitor $C$ connected in **parallel** with a resistor $R$ across an AC source of voltage $V$ (so $V$ is the same across every branch).

![Parallel RLC circuit diagram with AC source V and parallel branches R, L, and C](assets/parallel-rlc-circuit.webp)
*Figure: A parallel L-C-R circuit showing the resistor R, inductor L, and capacitor C connected in parallel branches across the same AC voltage V.*

In a parallel $L$-$C$-$R$ circuit, instead of adding impedances, it is easier to add branch currents or equivalently, **admittances** ($Y = 1/Z$). Using conductance $G = 1/R$, inductive susceptance $S_L = 1/X_L$, and capacitive susceptance $S_C = 1/X_C$:

$$
I = \sqrt{I_R^2 + (I_L - I_C)^2}
$$

$$
Y = \sqrt{G^2 + (S_L - S_C)^2}
$$

$$
\tan\phi = \frac{S_L - S_C}{G} = \frac{I_L - I_C}{I_R}
$$

Notice that $I_L$ lags $V$ by $90^\circ$ while $I_C$ leads $V$ by $90^\circ$, so $I_L$ and $I_C$ are $180^\circ$ out of phase and oppose each other in the main line!

### Conditions at Parallel Resonance

At the parallel resonant frequency $f_r$:

1. **Equal susceptances:** $S_L = S_C$ (which again means $X_L = X_C$).
2. **Equal reactive branch currents:** $I_L = I_C$. Because they are $180^\circ$ out of phase, they cancel each other out in the external line, leaving only the resistive current $I_R$.
3. **Zero phase difference:** $\phi = 0$ ($V$ and total current $I$ are in phase).
4. **Maximum impedance:** $Z_{\max} = R$ (since $Y_{\min} = G = 1/R$).
5. **Minimum current:** $I_{\min} = \frac{V}{R}$ (for an ideal $L$-$C$ parallel combination with no resistive branch, $I_{\min} = 0$).

### Resonant Frequency and Frequency Variation

From $S_L = S_C \implies X_L = X_C$, the resonant frequency is again:

![Frequency response graph of a parallel RLC circuit showing impedance peak at resonance](assets/parallel-rlc-frequency-response.webp)
*Figure: Frequency response of a parallel RLC circuit plotting circuit response against frequency, showing the resonant peak in impedance (and corresponding dip in line current) at the resonant frequency.*

$$
f_r = \frac{1}{2\pi\sqrt{LC}}
$$

However, the frequency-response curves of a parallel resonant circuit are the **exact opposite** of a series resonant circuit:

| Frequency Range | Susceptance Comparison | Dominant Nature | Phase Angle ($\phi$) | Impedance ($Z$) & Current ($I$) Behavior |
| :--- | :--- | :--- | :--- | :--- |
| $f < f_r$ | $S_L > S_C$ (since $X_L < X_C$) | Inductive | Positive ($V$ leads $I$) | As $f$ increases toward $f_r$, $Z$ increases and $I$ decreases |
| $f = f_r$ | $S_L = S_C$ | Purely Resistive | $\phi = 0$ | $Z$ reaches its maximum ($Z_{\max} = R$); $I$ reaches its minimum ($I_{\min} = V/R$) |
| $f > f_r$ | $S_C > S_L$ (since $X_C < X_L$) | Capacitive | Negative ($V$ lags $I$) | As $f$ increases beyond $f_r$, $Z$ decreases and $I$ increases |

- On a **$Z$-$f$ graph**, as $f$ increases, $Z$ **first increases** to a peak $Z_{\max}$ at $f_r$ and **then decreases**.
- On an **$I$-$f$ graph**, as $f$ increases, $I$ **first decreases** to a minimum $I_{\min} = V/R$ at $f_r$ and **then increases**.

### Tank Circuit with Resistance $R$ in the Inductive Branch

In a practical **tank circuit**, a real inductor coil has its own winding resistance $R$ in series with $L$, and this $L$-$R$ branch is connected in parallel with a capacitor $C$ across an AC source.

Because $R$ is in series with $L$ (not a separate parallel branch), the resonant frequency shifts slightly from $\frac{1}{2\pi\sqrt{LC}}$:

$$
f_r = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}
$$

At this resonant frequency, the maximum impedance offered by the tank circuit is:

$$
Z_{\max} = \frac{L}{RC}
$$

For a real resonant frequency to exist, the expression inside the square root must be positive, giving the **condition for resonance**:

$$
\frac{1}{LC} > \frac{R^2}{L^2}
$$

---

## Progressive Worked Examples

### Example 1: Frequency for Maximum Voltage Across $R$

A series $L$-$C$-$R$ circuit consists of a resistor $R$, a capacitor $C = \frac{1}{\pi}\ \mu\text{F}$, and an inductor $L = \frac{1}{\pi}\ \text{H}$ connected to a variable-frequency AC source. For what frequency will the voltage across the resistance $R$ be maximum?

**Idea / Strategy:** The voltage across the resistor is $V_R = I R$. Since $R$ is constant, $V_R$ is maximum when the current $I$ is maximum which happens at **series resonance**.

1. Convert $C$ to farads:

$$
C = \frac{1}{\pi}\ \mu\text{F} = \frac{1}{\pi} \times 10^{-6}\text{ F}
$$

2. Apply the series resonant frequency formula $f_r = \frac{1}{2\pi\sqrt{LC}}$:

$$
f_r = \frac{1}{2\pi\sqrt{\left(\frac{1}{\pi}\right)\left(\frac{1}{\pi} \times 10^{-6}\right)}}
$$

3. Simplify the square root:

$$
f_r = \frac{1}{2\pi \left(\frac{1}{\pi} \times 10^{-3}\right)} = \frac{1}{2 \times 10^{-3}} = 500\text{ Hz}
$$

**Answer:** The voltage across $R$ is maximum at $f = 500\text{ Hz}$.

---

### Example 2: Series $L$-$C$-$R$ Circuit at Resonance ($110\text{ V}, 60\text{ Hz}$)

A capacitor, a resistor $R = 220\ \Omega$, and a $40\text{ mH}$ inductor are connected in series to an AC source of $110\text{ V}, 60\text{ Hz}$. Voltmeters across $L$ and $C$ both read $300\text{ V}$, and the voltmeter across $R$ reads $X\text{ V}$. Calculate the capacitance $C$ of the capacitor if the current is in phase with the voltage. Also calculate the values of $X$ and the circuit current $I$.

**Idea / Strategy:** "Current is in phase with the voltage" ($\phi = 0$, confirmed by $V_L = V_C = 300\text{ V}$) tells us the circuit is at **resonance**. Use $\omega L = \frac{1}{\omega C}$ to find $C$, and use $V_R = V$ and $I = V/R$ for $X$ and $I$.

1. List the given values: $L = 40\text{ mH} = 40 \times 10^{-3}\text{ H}$, $R = 220\ \Omega$, $V = 110\text{ V}$, $f = 60\text{ Hz}$.
2. At resonance, $\omega L = \frac{1}{\omega C}$, so:

$$
C = \frac{1}{\omega^2 L} = \frac{1}{4\pi^2 f^2 L}
$$

3. Substitute the numerical values:

$$
C = \frac{1}{4\pi^2 \times (60)^2 \times 40 \times 10^{-3}} \approx 176\ \mu\text{F}
$$

4. At resonance, $V_L$ and $V_C$ ($300\text{ V}$ each) cancel out, so the entire source voltage drops across $R$:

$$
V = V_R \implies X = 110\text{ V}
$$

5. Calculate the current at resonance:

$$
I = \frac{V}{R} = \frac{110}{220} = 0.5\text{ A}
$$

**Answer:** $C \approx 176\ \mu\text{F}$, $X = 110\text{ V}$, and $I = 0.5\text{ A}$.

---

### Example 3: Finding Coil Resistance from Resonance and Using It with a DC Battery

A coil, a capacitor, and an AC source of RMS voltage $24\text{ V}$ are connected in series. By varying the frequency of the source, a maximum RMS current of $6\text{ A}$ is observed. If this coil is then connected to a battery of EMF $12\text{ V}$ and internal resistance $4\ \Omega$, calculate the current through the coil.

**Idea / Strategy:** Maximum RMS current in a series AC circuit occurs at resonance, where $I_{\max} = V/R$. This gives the resistance $R$ of the coil. Then treat the coil as a simple resistor $R$ in the DC battery circuit (since an inductor offers zero reactance to steady DC).

1. At resonance, impedance equals the coil's resistance $R$:

$$
I_{\max} = \frac{V}{R} \implies R = \frac{V}{I_{\max}} = \frac{24}{6} = 4\ \Omega
$$

2. When the coil is connected to the battery ($E = 12\text{ V}$, internal resistance $r = 4\ \Omega$), the steady DC current is:

$$
I = \frac{E}{R + r} = \frac{12}{4 + 4} = 1.5\text{ A}
$$

**Answer:** The current through the coil is $1.5\text{ A}$.

---

### Example 4: Radio Receiver Tuning at the $300\text{ m}$ Band

A radio receiver receives a message at the $300\text{ m}$ wavelength band. If the available inductance is $1\text{ mH}$, calculate the required capacitance.

**Idea / Strategy:** First convert the radio wave's wavelength $\lambda$ into its frequency $f$ using the speed of electromagnetic waves $c = 3 \times 10^8\text{ m/s}$. Then set the receiver's resonant frequency $f_r$ equal to $f$ and solve for $C$.

1. Find the frequency of the incoming electromagnetic wave:

$$
c = f\lambda \implies f = \frac{c}{\lambda} = \frac{3 \times 10^8}{300} = 10^6\text{ Hz}
$$

2. Set $f_r = f = 10^6\text{ Hz}$ with $L = 1\text{ mH} = 10^{-3}\text{ H}$:

$$
f_r = \frac{1}{2\pi\sqrt{LC}} \implies f_r^2 = \frac{1}{4\pi^2 LC}
$$

3. Solve for $C$:

$$
C = \frac{1}{4\pi^2 L f_r^2} = \frac{1}{4\pi^2 \times 10^{-3} \times 10^{12}} \approx 25 \times 10^{-12}\text{ F} = 25\text{ pF}
$$

**Answer:** The required capacitance is approximately $25\text{ pF}$.

---

### Example 5: Parallel $L$-$C$ Circuit Current Sketch from $1\text{ kHz}$ to $3\text{ kHz}$

In an $L$-$C$ circuit, a parallel combination of an inductance $L = 0.01\text{ H}$ and a capacitor $C = 1\ \mu\text{F}$ is connected to a variable-frequency AC source. Describe the rough sketch of the current variation as the frequency is changed from $1\text{ kHz}$ to $3\text{ kHz}$.

**Idea / Strategy:** Compute the parallel resonant frequency $f_r = \frac{1}{2\pi\sqrt{LC}}$. Since this is an ideal parallel $L$-$C$ circuit, the line current drops to zero at $f_r$ and rises on both sides of $f_r$.

1. Calculate the resonant frequency:

$$
f_r = \frac{1}{2\pi\sqrt{LC}} = \frac{1}{2\pi\sqrt{0.01 \times 10^{-6}}} = \frac{1}{2\pi \times 10^{-4}} = \frac{10^4}{2\pi} \approx 1.6\text{ kHz}
$$

2. Analyze the $I$-$f$ behavior from $1\text{ kHz}$ to $3\text{ kHz}$:
   - At $f = 1\text{ kHz}$ ($f < f_r$), a non-zero inductive current flows.
   - As $f$ increases from $1\text{ kHz}$ to $1.6\text{ kHz}$, the line current **decreases** and reaches **zero** at $f_r \approx 1.6\text{ kHz}$.
   - As $f$ increases further from $1.6\text{ kHz}$ to $3\text{ kHz}$ ($f > f_r$), the line current **increases** again (now capacitive).

**Answer:** The $I$-$f$ curve is a V-shaped or U-shaped dip that decreases from $1\text{ kHz}$, touches $I = 0$ at $f_r \approx 1.6\text{ kHz}$, and rises again up to $3\text{ kHz}$.

---

![Series rlc frequency response](assets/series-rlc-frequency-response.webp)
*Figure: Series rlc frequency response.*

![High low q factor resonance](assets/high-low-q-factor-resonance.webp)
*Figure: High low q factor resonance.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Resonant angular frequency | $\omega_r = \frac{1}{\sqrt{LC}}$ | Angular frequency at resonance ($\text{rad/s}$) |
| Resonant frequency (series & ideal parallel) | $f_r = \frac{1}{2\pi\sqrt{LC}}$ | Frequency at which $X_L = X_C$ ($\text{Hz}$) |
| Series resonance impedance & current | $Z_{\min} = R$, $I_{\max} = \frac{V}{R}$ | Minimum impedance ($\Omega$), maximum current ($\text{A}$) |
| Parallel resonance impedance & current | $Z_{\max} = R$, $I_{\min} = \frac{V}{R}$ | Maximum impedance ($\Omega$), minimum current ($\text{A}$) |
| Half-power current | $I = \frac{I_{\max}}{\sqrt{2}}$ | Current where power is $P_{\max}/2$ ($\text{A}$) |
| Bandwidth | $\Delta f = f_2 - f_1 = \frac{f_r}{Q}$ | Frequency width between half-power points ($\text{Hz}$) |
| Quality factor ($Q$) | $Q = \frac{(X_L)_r}{R} = \frac{(X_C)_r}{R} = \frac{2\pi f_r L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{f_r}{\Delta f}$ | Sharpness of resonance (unitless, dimensionless) |
| Magnification at resonance | $V_L = V_C = Q E$ | Reactive voltage across $L$ or $C$ ($\text{V}$) |
| Tank circuit ($R$ in series with $L$, parallel with $C$) | $f_r = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}$, $Z_{\max} = \frac{L}{RC}$ | Valid when $\frac{1}{LC} > \frac{R^2}{L^2}$ |

---

## Common Mistakes and JEE Traps

- **Trap 1: Thinking a series $L$-$C$-$R$ circuit is inductive below $f_r$.**
  - **Wrong:** Since $X_L \propto f$, at low frequencies $f < f_r$ the inductor dominates.
  - **Right:** At low frequencies ($f < f_r$), $X_C = \frac{1}{2\pi f C}$ becomes very large while $X_L$ is small, so $X_C > X_L$ and the **series** circuit is **capacitive**. (In contrast, a **parallel** circuit is **inductive** for $f < f_r$ because $S_L > S_C$.)

- **Trap 2: Assuming $V_L$ and $V_C$ cannot exceed the source voltage $E$.**
  - **Wrong:** By Kirchhoff's loop rule, $V_L$ and $V_C$ must each be smaller than $E$.
  - **Right:** At resonance, $V_L$ and $V_C$ are $180^\circ$ out of phase and cancel each other out, so each can be $Q$ times larger than $E$ ($V_L = V_C = Q E$). Only $V_R$ can never exceed the source voltage.

- **Trap 3: Using $f_r = \frac{1}{2\pi\sqrt{LC}}$ for a tank circuit with coil resistance $R$.**
  - **Wrong:** Applying $f_r = \frac{1}{2\pi\sqrt{LC}}$ and $Z_{\max} = R$ when $R$ is in series with $L$ in a parallel tank circuit.
  - **Right:** When $R$ is in the inductive branch, use $f_r = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}$ and $Z_{\max} = \frac{L}{RC}$ (provided $\frac{1}{LC} > \frac{R^2}{L^2}$).

- **Trap 4: Confusing how $R$ affects $f_r$ vs. sharpness in a series $L$-$C$-$R$ circuit.**
  - **Wrong:** Increasing $R$ shifts the series resonant frequency $f_r$ to the right.
  - **Right:** $f_r = \frac{1}{2\pi\sqrt{LC}}$ is independent of $R$. Increasing $R$ only lowers $I_{\max}$, reduces $Q$, and flattens the resonance peak.

---

## Quick Check (Try It Yourself)

1. A series $L$-$C$-$R$ circuit has $L = 0.5\text{ H}$, $C = 8\ \mu\text{F}$, and $R = 25\ \Omega$. Find the resonant angular frequency $\omega_r$ and the quality factor $Q$.

<details>
<summary>Show Answer & Explanation</summary>

1. Resonant angular frequency:

$$\omega_r = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{0.5 \times 8 \times 10^{-6}}} = \frac{1}{\sqrt{4 \times 10^{-6}}} = \frac{1}{2 \times 10^{-3}} = 500\text{ rad/s}$$

2. Quality factor:

$$Q = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{1}{25}\sqrt{\frac{0.5}{8 \times 10^{-6}}} = \frac{1}{25}\sqrt{62500} = \frac{250}{25} = 10$$

</details>

2. A series $L$-$C$-$R$ circuit resonates at $f_r = 1000\text{ Hz}$ with $Q = 20$. Find its bandwidth $\Delta f$. If it is connected to a $15\text{ V}$ AC source, what is the voltage across the inductor at resonance?

<details>
<summary>Show Answer & Explanation</summary>

1. Bandwidth from $Q = \frac{f_r}{\Delta f}$:

$$\Delta f = \frac{f_r}{Q} = \frac{1000}{20} = 50\text{ Hz}$$

2. Voltage across the inductor at resonance:

$$V_L = Q E = 20 \times 15 = 300\text{ V}$$

</details>

3. A parallel tank circuit has an inductive branch with $L = 0.2\text{ H}$ and $R = 10\ \Omega$, connected in parallel with a capacitor $C = 50\ \mu\text{F}$. Verify whether resonance is possible and calculate the maximum impedance $Z_{\max}$ at resonance.

<details>
<summary>Show Answer & Explanation</summary>

1. Check the resonance condition $\frac{1}{LC} > \frac{R^2}{L^2}$:

$$\frac{1}{LC} = \frac{1}{0.2 \times 50 \times 10^{-6}} = 10^5\text{ s}^{-2}$$

$$\frac{R^2}{L^2} = \frac{10^2}{(0.2)^2} = \frac{100}{0.04} = 2500\text{ s}^{-2}$$

Since $10^5 > 2500$, resonance is possible.

2. Maximum impedance at resonance:

$$Z_{\max} = \frac{L}{RC} = \frac{0.2}{10 \times 50 \times 10^{-6}} = \frac{0.2}{5 \times 10^{-4}} = 400\ \Omega$$

</details>

