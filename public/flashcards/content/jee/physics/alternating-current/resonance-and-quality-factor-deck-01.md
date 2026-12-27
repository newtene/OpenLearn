---
deckId: "jee-physics-alternating-current-resonance-and-quality-factor-deck-01"
lessonId: "jee-physics-alternating-current-resonance-and-quality-factor"
title: "Resonance, Bandwidth, and Quality Factor - Deck 1"
subject: "Physics"
chapter: "Alternating Current"
description: "Core definitions, series resonance conditions, impedance and current variation, acceptor circuits, and radio tuning."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [resonance, ac-circuits, definitions]
- **Source:** lesson notes / What Is Resonance?

**Front:** What physical phenomenon occurs in an AC circuit containing both an inductor and a capacitor when the frequency of the applied voltage matches the natural frequency of the circuit?
**Hint:** Think about pushing a swing at its natural tempo to produce maximum amplitude.
**Solution:**
**Answer:** Resonance occurs when the applied AC frequency equals the natural frequency of the $L$-$C$ combination, causing a dramatic surge in circuit response (maximum current in series or minimum current in parallel).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [series-resonance, acceptor-circuit, radio-tuning]
- **Source:** lesson notes / Series Resonance

**Front:** Why is a series $L$-$C$-$R$ circuit referred to as an "acceptor circuit"?
**Hint:** Consider how its impedance behaves at resonance compared to other frequencies.
**Solution:**
**Answer:** It offers minimum impedance ($Z_{\min} = R$) at the resonant frequency, thereby accepting and maximizing the current of that specific frequency while offering higher impedance to all other frequencies.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reactance, definitions, series-resonance]
- **Source:** lesson notes / Conditions at Series Resonance

**Front:** What condition must be satisfied between inductive reactance ($X_L$) and capacitive reactance ($X_C$) for a series $L$-$C$-$R$ circuit to achieve resonance?
**Hint:** Look at what happens to the $(X_L - X_C)$ term in the impedance formula $Z = \sqrt{R^2 + (X_L - X_C)^2}$.
**Solution:**
**Answer:** Inductive reactance must exactly equal capacitive reactance ($X_L = X_C$), so their effects cancel each other out completely in the impedance expression.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formulas, resonant-frequency, series-resonance]
- **Source:** lesson notes / Derivation of the Resonant Frequency

**Front:** What is the formula for the resonant angular frequency ($\omega_r$) and resonant frequency ($f_r$) of a series $L$-$C$-$R$ circuit in terms of $L$ and $C$?
**Hint:** Set $\omega L = \frac{1}{\omega C}$ and solve for $\omega$.
**Solution:**
**Answer:** The resonant angular frequency is $\omega_r = \frac{1}{\sqrt{LC}}$, and the resonant frequency in hertz is $f_r = \frac{1}{2\pi\sqrt{LC}}$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formulas, impedance, current, series-resonance]
- **Source:** lesson notes / Conditions at Series Resonance

**Front:** What are the expressions for minimum impedance ($Z_{\min}$) and maximum current ($I_{\max}$) in a series $L$-$C$-$R$ circuit driven by an AC source of RMS voltage $V$ at resonance?
**Hint:** Substitute $X_L = X_C$ into $Z = \sqrt{R^2 + (X_L - X_C)^2}$ and apply Ohm's law.
**Solution:**
**Answer:** $Z_{\min} = R$ and $I_{\max} = \frac{V}{R}$, because the reactive impedance term vanishes entirely at resonance.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivations, resonant-frequency, series-resonance]
- **Source:** lesson notes / Derivation of the Resonant Frequency

**Front:** Derive the formula for the resonant angular frequency $\omega_r$ starting from the fundamental resonance condition $X_L = X_C$.
**Hint:** Express $X_L$ and $X_C$ in terms of angular frequency $\omega_r$, inductance $L$, and capacitance $C$, then isolate $\omega_r^2$.
**Solution:**
**Answer:** 
1. Write the equality of reactances: $\omega_r L = \frac{1}{\omega_r C}$.
2. Multiply both sides by $\omega_r$ and divide by $L$: $\omega_r^2 = \frac{1}{LC}$.
3. Take the positive square root: $\omega_r = \frac{1}{\sqrt{LC}}$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [applications, radio-tuning, acceptor-circuit]
- **Source:** lesson notes / Acceptor Circuit and Radio/TV Tuning

**Front:** How is a variable capacitor used in a radio receiver's series resonant circuit to tune into a specific broadcast station?
**Hint:** Examine how changing $C$ affects the resonant frequency $f_r = \frac{1}{2\pi\sqrt{LC}}$.
**Solution:**
**Answer:** 
1. The antenna collects signals across many frequencies simultaneously.
2. Adjusting the variable capacitor changes $f_r$ of the tuning circuit.
3. When $f_r$ matches the target station's frequency, impedance drops to $R$, maximizing that station's current while suppressing others.

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, frequency-response, series-resonance]
- **Source:** lesson notes / Variation of Impedance ($Z$) and Current ($I$) with Frequency ($f$)

**Front:** How do the impedance $Z$ and current $I$ behave as the AC frequency $f$ increases from below $f_r$ to above $f_r$ in a series $L$-$C$-$R$ circuit?
**Hint:** Consider whether capacitive or inductive reactance dominates in each frequency regime.
**Solution:**
**Answer:** 
1. For $f < f_r$ ($X_L < X_C$), $Z$ decreases and $I$ increases as $f$ rises.
2. At $f = f_r$, $Z$ reaches its minimum ($R$) and $I$ reaches its maximum ($V/R$).
3. For $f > f_r$ ($X_L > X_C$), $Z$ increases and $I$ decreases as $f$ rises.

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, conceptual-errors, series-resonance]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 1)

**Front:** A student claims that a series $L$-$C$-$R$ circuit is inductive at frequencies well below its resonant frequency ($f < f_r$). Is this correct? Explain why.
**Hint:** Compare the frequency dependence of $X_L = \omega L$ and $X_C = \frac{1}{\omega C}$ as $f \to 0$.
**Solution:**
**Answer:** 
1. Incorrect. As $f \to 0$, $X_C = \frac{1}{2\pi f C}$ grows extremely large while $X_L$ approaches zero.
2. Therefore, $X_C > X_L$ for $f < f_r$, making the series circuit **capacitive** (with current leading voltage).

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, resistance, series-resonance]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 4)

**Front:** If the resistance $R$ of a series $L$-$C$-$R$ circuit is increased, does its resonant frequency $f_r = \frac{1}{2\pi\sqrt{LC}}$ change? Explain.
**Hint:** Look at the parameters that appear inside the square root formula for $f_r$.
**Solution:**
**Answer:** 
1. No, $f_r$ remains completely unchanged because the formula depends solely on $L$ and $C$.
2. Increasing $R$ only increases minimum impedance ($Z_{\min} = R$), decreases peak current ($I_{\max}$), and broadens the resonance curve.

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagrams, circuits, series-resonance]
- **Source:** lesson notes / Series Resonance
- **Asset:** assets/series-rlc-circuit.webp

**Front:** Describe the physical layout and component connections in the schematic diagram of a series $L$-$C$-$R$ circuit connected to an AC source $V$.
**Hint:** Think about how components share a single current loop.
**Solution:**
**Answer:** The AC voltage source $V$ is connected in a single closed loop end-to-end with the resistor $R$, inductor $L$, and capacitor $C$, ensuring that the exact same alternating current $I$ flows through every component.

## Card 12
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, conceptual, series-resonance]
- **Source:** lesson notes / Quick Check 1 & Quiz item res-1

**Front:** What is the phase difference $\phi$ between the applied voltage and current in a series $L$-$C$-$R$ circuit at resonance, and why?
**Hint:** Evaluate $\tan\phi = \frac{X_L - X_C}{R}$ when $X_L = X_C$.
**Solution:**
**Answer:** 
1. The phase difference is $\phi = 0^\circ$.
2. At resonance, inductive and capacitive reactances cancel ($X_L - X_C = 0$), making the circuit purely resistive.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [phase-angle, series-resonance, definitions]
- **Source:** lesson notes / Variation of Impedance ($Z$) and Current ($I$) with Frequency ($f$)

**Front:** What is the nature of the circuit and the phase relationship between voltage and current when a series $L$-$C$-$R$ circuit operates at a frequency $f > f_r$?
**Hint:** Compare $X_L$ and $X_C$ at high frequencies.
**Solution:**
**Answer:** 
1. The circuit is inductive ($X_L > X_C$).
2. The applied voltage leads the current (positive phase angle $\phi > 0$).

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, reactive-voltages, series-resonance]
- **Source:** lesson notes / Conditions at Series Resonance

**Front:** At series resonance, what is the relationship between the RMS voltages across the inductor ($V_L$) and the capacitor ($V_C$), and what is their phase relationship?
**Hint:** Use $V_L = I X_L$ and $V_C = I X_C$ along with their respective phase shifts relative to current $I$.
**Solution:**
**Answer:** 
1. $V_L = V_C$ in magnitude because $X_L = X_C$ and current is identical.
2. They are $180^\circ$ out of phase ($V_L$ leads current by $90^\circ$, $V_C$ lags current by $90^\circ$), causing them to cancel each other out in the total loop voltage.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [applications, wavelength, radio-tuning]
- **Source:** lesson notes / Progressive Worked Examples (Example 4)

**Front:** A radio receiver tunes to a wavelength $\lambda = 300\text{ m}$ using an inductor $L = 1\text{ mH}$. How do you determine the required frequency before calculating $C$?
**Hint:** Use the wave propagation relation between speed of light $c$, frequency $f$, and wavelength $\lambda$.
**Solution:**
**Answer:** 
1. Use $c = f\lambda$, where $c = 3 \times 10^8\text{ m/s}$.
2. Calculate the required resonant frequency as $f_r = \frac{c}{\lambda} = \frac{3 \times 10^8}{300} = 10^6\text{ Hz}$ before substituting into the $LC$ tuning formula.

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definitions, impedance, series-resonance]
- **Source:** lesson notes / What Is Resonance?

**Front:** Why is a pure $R$-$L$ or pure $R$-$C$ circuit incapable of exhibiting electrical resonance?
**Hint:** Resonance requires an exchange of energy between two distinct energy-storing elements.
**Solution:**
**Answer:** Resonance requires two energy-storing elements (an inductor storing magnetic energy and a capacitor storing electric energy) to exchange energy back and forth; a circuit with only one reactive element lacks a natural oscillation frequency.

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, impedance, series-rlc]
- **Source:** lesson notes / Series Resonance

**Front:** Write the general impedance formula $Z$ and phase angle formula $\tan\phi$ for a series $L$-$C$-$R$ circuit connected to an AC source.
**Hint:** Combine resistor resistance $R$, inductive reactance $X_L$, and capacitive reactance $X_C$ vectorially.
**Solution:**
**Answer:** 
1. Impedance: $Z = \sqrt{R^2 + (X_L - X_C)^2}$.
2. Phase angle: $\tan\phi = \frac{X_L - X_C}{R}$.

## Card 18
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivations, frequency, series-resonance]
- **Source:** lesson notes / Progressive Worked Examples (Example 1)

**Front:** For a series $L$-$C$-$R$ circuit with $L = \frac{1}{\pi}\text{ H}$ and $C = \frac{1}{\pi}\ \mu\text{F}$, derive the frequency $f_r$ at which the voltage across $R$ is maximum.
**Hint:** Maximum voltage across $R$ ($V_R = I R$) occurs at series resonance. Substitute $L$ and $C$ into $f_r = \frac{1}{2\pi\sqrt{LC}}$.
**Solution:**
**Answer:** 
1. Substitute $L = \frac{1}{\pi}$ and $C = \frac{10^{-6}}{\pi}$ into $f_r = \frac{1}{2\pi\sqrt{LC}}$.
2. $\sqrt{LC} = \sqrt{\frac{1}{\pi} \times \frac{10^{-6}}{\pi}} = \frac{10^{-3}}{\pi}$.
3. $f_r = \frac{1}{2\pi \left(\frac{10^{-3}}{\pi}\right)} = \frac{1}{2 \times 10^{-3}} = 500\text{ Hz}$.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, resonance-condition, series-resonance]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 3)

**Front:** Can you determine the resonant frequency of a series $L$-$C$-$R$ circuit if you only know the values of $R$ and $L$? Explain why or why not.
**Hint:** Check which parameters appear in the standard formula $f_r = \frac{1}{2\pi\sqrt{LC}}$.
**Solution:**
**Answer:** 
1. No, you cannot.
2. The resonant frequency depends exclusively on $L$ and $C$ ($f_r = \frac{1}{2\pi\sqrt{LC}}$); resistance $R$ has no effect on $f_r$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, impedance, series-resonance]
- **Source:** lesson notes / Variation of Impedance ($Z$) and Current ($I$) with Frequency ($f$)

**Front:** Describe the shape of the impedance ($Z$) versus frequency ($f$) curve for a series $L$-$C$-$R$ circuit and identify its turning point.
**Hint:** Think about how $X_C$ dominates at low $f$ and $X_L$ dominates at high $f$.
**Solution:**
**Answer:** 
1. The $Z$-$f$ curve is a smooth U-shaped curve.
2. Impedance starts very high at low frequencies, drops to a minimum $Z_{\min} = R$ at the resonant frequency $f_r$, and then rises again at high frequencies.
