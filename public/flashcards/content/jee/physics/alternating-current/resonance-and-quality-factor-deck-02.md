---
deckId: "jee-physics-alternating-current-resonance-and-quality-factor-deck-02"
lessonId: "jee-physics-alternating-current-resonance-and-quality-factor"
title: "Resonance, Bandwidth, and Quality Factor - Deck 2"
subject: "Physics"
chapter: "Alternating Current"
description: "Half-power frequencies, bandwidth, quality factor, magnification factor, parallel resonance, and tank circuits."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [bandwidth, half-power-frequencies, definitions]
- **Source:** lesson notes / Half-Power Frequencies, Bandwidth, and Quality Factor ($Q$)

**Front:** What are half-power frequencies ($f_1$ and $f_2$) in an AC resonant circuit, and how is the power dissipated at these frequencies related to maximum power $P_{\max}$?
**Hint:** Look at the factor by which power drops relative to resonance.
**Solution:**
**Answer:** 
1. Half-power frequencies are the two frequencies (one below $f_r$, one above) where the average power dissipated in the circuit drops to exactly half of its maximum resonant value ($P = P_{\max}/2$).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [quality-factor, sharpness, definitions]
- **Source:** lesson notes / Quality Factor ($Q$)

**Front:** What physical property of an AC resonant circuit does the Quality factor ($Q$-factor) quantify, and is it a dimensionless quantity?
**Hint:** Consider energy storage versus energy dissipation per cycle.
**Solution:**
**Answer:** 
1. The $Q$-factor measures the sharpness of resonance (the selectivity of the circuit).
2. Yes, it is a completely unitless and dimensionless quantity representing the ratio of stored reactive energy to dissipated energy per cycle.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formulas, quality-factor, bandwidth]
- **Source:** lesson notes / Quality Factor ($Q$)

**Front:** Write the mathematical relationship connecting the quality factor ($Q$), resonant frequency ($f_r$), and bandwidth ($\Delta f$).
**Hint:** $Q$ is inversely proportional to bandwidth.
**Solution:**
**Answer:** $Q = \frac{f_r}{\Delta f} = \frac{f_r}{f_2 - f_1}$, where $\Delta f$ is the bandwidth between the half-power frequencies.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, quality-factor, circuit-parameters]
- **Source:** lesson notes / Quality Factor ($Q$)

**Front:** What are the standard equivalent circuit-parameter formulas for the quality factor $Q$ of a series $L$-$C$-$R$ circuit in terms of $R$, $L$, $C$, and resonance reactances?
**Hint:** Relate inductive reactance $(X_L)_r$ to resistance $R$, or use square roots of $L$ and $C$.
**Solution:**
**Answer:** $Q = \frac{(X_L)_r}{R} = \frac{(X_C)_r}{R} = \frac{2\pi f_r L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$.

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivations, quality-factor, formulas]
- **Source:** lesson notes / Quality Factor ($Q$)

**Front:** Starting from $Q = \frac{\omega_r L}{R}$, derive the expression $Q = \frac{1}{R}\sqrt{\frac{L}{C}}$ by substituting $\omega_r = \frac{1}{\sqrt{LC}}$.
**Hint:** Substitute $\omega_r$ into the reactance-to-resistance ratio and simplify the radical.
**Solution:**
**Answer:** 
1. Start with $Q = \frac{\omega_r L}{R}$.
2. Substitute $\omega_r = \frac{1}{\sqrt{LC}}$: $Q = \frac{1}{R} \left(\frac{L}{\sqrt{LC}}\right)$.
3. Simplify $\frac{L}{\sqrt{LC}}$ to $\sqrt{\frac{L}{C}}$, yielding $Q = \frac{1}{R}\sqrt{\frac{L}{C}}$.

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [applications, magnification-factor, reactive-voltages]
- **Source:** lesson notes / Magnification Factor

**Front:** What is the magnitude of the voltage across the inductor ($V_L$) or capacitor ($V_C$) at series resonance in terms of the applied source voltage $E$ and the $Q$-factor?
**Hint:** Express $V_L$ as $I_{\max} X_L$ and substitute $I_{\max} = E/R$.
**Solution:**
**Answer:** 
1. $V_L = V_C = Q E$.
2. At resonance, the reactive voltages equal the product of the $Q$-factor and the source voltage, meaning reactive components can experience voltages much higher than the supply.

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, parallel-resonance, series-resonance]
- **Source:** lesson notes / Conditions at Parallel Resonance & Resonant Frequency

**Front:** How do parallel resonant circuits differ from series resonant circuits regarding their total impedance $Z$ and line current $I$ behavior at resonance?
**Hint:** Compare $Z_{\min}$ and $I_{\max}$ in series with $Z_{\max}$ and $I_{\min}$ in parallel.
**Solution:**
**Answer:** 
1. Series resonance produces **minimum impedance** ($Z_{\min} = R$) and **maximum current** ($I_{\max} = V/R$).
2. Parallel resonance produces **maximum impedance** ($Z_{\max} = R$) and **minimum line current** ($I_{\min} = V/R$) due to branch current cancellation.

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, susceptance, parallel-resonance]
- **Source:** lesson notes / Conditions at Parallel Resonance

**Front:** What condition must be met between inductive susceptance ($S_L$) and capacitive susceptance ($S_C$) in a parallel $L$-$C$-$R$ circuit at resonance?
**Hint:** Susceptance is the reciprocal of reactance ($S = 1/X$).
**Solution:**
**Answer:** Inductive susceptance must equal capacitive susceptance ($S_L = S_C$), which implies $X_L = X_C$, leading to the cancellation of reactive branch currents $I_L = I_C$.

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [formulas, tank-circuit, parallel-resonance]
- **Source:** lesson notes / Tank Circuit with Resistance $R$ in the Inductive Branch

**Front:** For a practical tank circuit where coil resistance $R$ is in series with inductor $L$ and placed in parallel with capacitor $C$, what are the formulas for resonant frequency $f_r$ and maximum impedance $Z_{\max}$?
**Hint:** Include the correction term involving $R^2/L^2$ inside the square root.
**Solution:**
**Answer:** 
1. Resonant frequency: $f_r = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}$.
2. Maximum impedance: $Z_{\max} = \frac{L}{RC}$.

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, parallel-resonance, tank-circuit]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 3)

**Front:** A student uses the standard formula $f_r = \frac{1}{2\pi\sqrt{LC}}$ for a practical tank circuit where the inductor coil has significant internal resistance $R$. Is this valid? What condition must hold for resonance to occur?
**Hint:** Check whether coil resistance shifts the parallel resonant frequency.
**Solution:**
**Answer:** 
1. Invalid. When coil resistance $R$ is present in series with $L$, the correct formula is $f_r = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}$.
2. Resonance is only possible if $\frac{1}{LC} > \frac{R^2}{L^2}$.

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagrams, parallel-circuit, tank-circuit]
- **Source:** lesson notes / Parallel Resonance
- **Asset:** assets/parallel-rlc-circuit.webp

**Front:** Describe how the resistor $R$, inductor $L$, and capacitor $C$ are interconnected in a parallel $L$-$C$-$R$ circuit connected across an AC source $V$.
**Hint:** Think about parallel branches sharing the same applied voltage $V$.
**Solution:**
**Answer:** The resistor $R$, inductor $L$, and capacitor $C$ are connected in parallel branches across the same AC source $V$, so the identical voltage $V$ appears across each individual branch.

## Card 12
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, quality-factor, bandwidth]
- **Source:** lesson notes / Quick Check 2 & Quiz item res-3

**Front:** A series $L$-$C$-$R$ circuit resonates at $f_r = 1000\text{ Hz}$ with a quality factor $Q = 20$. Calculate its bandwidth $\Delta f$.
**Hint:** Use the relation $\Delta f = \frac{f_r}{Q}$.
**Solution:**
**Answer:** 
1. Substitute values into the bandwidth formula: $\Delta f = \frac{f_r}{Q} = \frac{1000\text{ Hz}}{20} = 50\text{ Hz}$.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definitions, sharpness, quality-factor]
- **Source:** lesson notes / Sharpness of Resonance and Effect of Resistance $R$

**Front:** How is the sharpness of resonance related to the Quality factor ($Q$) and the Magnification factor in an AC circuit?
**Hint:** Both factors indicate how pronounced the resonance peak is.
**Solution:**
**Answer:** Sharpness of resonance is directly proportional to both the Quality factor ($Q$) and the Magnification factor ($\text{Sharpness} \propto Q \propto \text{Magnification factor}$).

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [applications, resonance-curves, resistance]
- **Source:** lesson notes / Sharpness of Resonance and Effect of Resistance $R$

**Front:** When comparing three series $L$-$C$-$R$ resonance curves for increasing resistance values ($R_1 < R_2 < R_3$) with fixed $L$ and $C$, how do their peak heights, widths, and resonant frequencies compare?
**Hint:** Recall that $f_r$ is independent of $R$, but $I_{\max} = V/R$ and $Q = \frac{1}{R}\sqrt{\frac{L}{C}}$.
**Solution:**
**Answer:** 
1. All three curves peak at the exact same resonant frequency $f_r$.
2. $R_1$ produces the tallest, sharpest peak with the narrowest bandwidth; $R_3$ produces the lowest, flattest peak with the widest bandwidth.

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivations, half-power, current]
- **Source:** lesson notes / Half-Power Frequencies, Bandwidth, and Quality Factor ($Q$)

**Front:** Derive the condition for half-power frequencies in terms of peak current $I_{\max}$ starting from average power dissipation $P = I^2 R$.
**Hint:** Set $P = \frac{P_{\max}}{2}$ and substitute $P = I^2 R$.
**Solution:**
**Answer:** 
1. Set power at half-power frequency equal to half of max power: $I^2 R = \frac{I_{\max}^2 R}{2}$.
2. Cancel $R$ from both sides: $I^2 = \frac{I_{\max}^2}{2}$.
3. Take the square root: $I = \frac{I_{\max}}{\sqrt{2}}$.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, magnification, voltages]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 2)

**Front:** A student asserts that in a series $L$-$C$-$R$ circuit at resonance, the RMS voltage across the inductor $V_L$ cannot exceed the source voltage $E$. Is this statement correct? Explain.
**Hint:** Recall the magnification factor $V_L = Q E$.
**Solution:**
**Answer:** 
1. Incorrect. At resonance, $V_L = Q E$.
2. Since $Q$ can easily be 50 or 100, $V_L$ and $V_C$ can be many times larger than the source voltage $E$ due to reactive voltage cancellation.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagrams, frequency-response, parallel-resonance]
- **Source:** lesson notes / Resonant Frequency and Frequency Variation
- **Asset:** assets/parallel-rlc-frequency-response.webp

**Front:** What key feature does the frequency-response curve of impedance for a parallel $L$-$C$-$R$ circuit show at the resonant frequency $f_r$?
**Hint:** Compare impedance behavior at $f_r$ in parallel versus series circuits.
**Solution:**
**Answer:** The impedance curve exhibits a sharp upward peak (maximum impedance $Z_{\max} = R$), corresponding to a minimum in line current drawn from the AC source.

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, tank-circuit, parallel-resonance]
- **Source:** lesson notes / Quick Check 3 & Quiz item res-5

**Front:** A parallel tank circuit has an inductive branch with $L = 0.2\text{ H}$ and $R = 10\ \Omega$, and capacitor $C = 50\ \mu\text{F}$. What is its maximum impedance $Z_{\max}$ at resonance?
**Hint:** Use the formula $Z_{\max} = \frac{L}{RC}$.
**Solution:**
**Answer:** 
1. Substitute values into $Z_{\max} = \frac{L}{RC}$:
$$Z_{\max} = \frac{0.2}{10 \times 50 \times 10^{-6}} = \frac{0.2}{5 \times 10^{-4}} = 400\ \Omega$$.

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definitions, admittance, parallel-resonance]
- **Source:** lesson notes / Parallel Resonance

**Front:** Why is it mathematically more convenient to use admittances ($Y = 1/Z$) and susceptances rather than impedances when analyzing parallel $L$-$C$-$R$ circuits?
**Hint:** In parallel circuits, admittances (conductance $G$ and susceptances $S_L, S_C$) add directly.
**Solution:**
**Answer:** Admittances add algebraically in parallel branches just like resistors in series, making calculations of total line current and phase much simpler than combining complex parallel impedances.

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [applications, d-c-battery, coil-resistance]
- **Source:** lesson notes / Progressive Worked Examples (Example 3)

**Front:** An AC coil gives maximum current $6\text{ A}$ from a $24\text{ V}$ AC source at resonance. If connected to a $12\text{ V}$ DC battery with $4\ \Omega$ internal resistance, what steady current flows?
**Hint:** Find coil resistance $R$ from AC resonance ($R = V/I_{\max}$), then use Ohm's law for the DC battery circuit.
**Solution:**
**Answer:** 
1. Coil resistance: $R = \frac{24\text{ V}}{6\text{ A}} = 4\ \Omega$.
2. DC current with battery ($E = 12\text{ V}$, internal resistance $r = 4\ \Omega$): $I = \frac{E}{R + r} = \frac{12}{4 + 4} = 1.5\text{ A}$.
