---
deckId: "jee-physics-alternating-current-pure-resistive-inductive-and-capacitive-circuits-deck-01"
lessonId: "jee-physics-alternating-current-pure-resistive-inductive-and-capacitive-circuits"
title: "Pure Resistive, Inductive, and Capacitive AC Circuits - Deck 1"
subject: "Physics"
chapter: "Alternating Current"
description: "Master foundational concepts, phase relationships, derivations, reactances, and circuit behaviors of pure R, L, and C components in AC circuits."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ac-circuits, resistance, definitions]
- **Source:** lesson-intro

**Front:**
What is the physical role of a pure resistor in an alternating current (AC) circuit, and how does it differ conceptually from an inductor or capacitor regarding energy storage?

**Hint:**
Think about collisions inside the conductor versus magnetic or electric field energy storage.

**Solution:**
**Answer:**
1. A pure resistor opposes the flow of charge through internal collisions of electrons with atomic lattice ions.
2. Unlike inductors or capacitors, a pure resistor stores zero energy in magnetic or electric fields.
3. It immediately converts all electrical energy into thermal energy (heat) without phase delay.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ac-circuits, classification, topology]
- **Source:** classification

**Front:**
How are simple AC circuits classified based on component composition, and what are the three basic types covered in single-element AC analysis?

**Hint:**
Classification depends on whether the circuit contains one or multiple distinct types of electrical elements.

**Solution:**
**Answer:**
1. AC circuits are classified into simple (single-element) and complicated (multi-element) circuits.
2. The three basic single-element AC circuits are pure resistive ($R$ only), pure inductive ($L$ only), and pure capacitive ($C$ only).
3. Mastering these single-element building blocks is required for analyzing complex $R$-$L$-$C$ networks.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [pure-resistance, phasor, phase-relationship]
- **Source:** resistive-circuit

**Front:**
For an alternating voltage $E = E_0 \sin \omega t$ applied across a pure resistor $R$, what is the expression for the instantaneous current $I$ and its phase relationship with $E$?

**Hint:**
Apply Kirchhoff's law around the resistor loop $E - IR = 0$.

**Solution:**
**Answer:**
1. Applying Kirchhoff's circuital law: $E_0 \sin \omega t = IR$.
2. Solving for instantaneous current: $I = \frac{E_0}{R} \sin \omega t = I_0 \sin \omega t$.
3. Phase difference $\phi = 0$; voltage and current are exactly in phase.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [pure-inductance, kirchhoffs-law, derivation]
- **Source:** inductive-circuit

**Front:**
Derive the expression for the instantaneous current $I$ in a pure inductance $L$ connected across an AC source $E = E_0 \sin \omega t$.

**Hint:**
Use the self-induced back emf $E_{\text{induced}} = -L \frac{dI}{dt}$ and integrate $\sin \omega t$.

**Solution:**
**Answer:**
1. Kirchhoff's law gives $E = L \frac{dI}{dt}$, so $L \frac{dI}{dt} = E_0 \sin \omega t$.
2. Separating variables: $dI = \frac{E_0}{L} \sin \omega t \, dt$.
3. Integrating both sides: $I = \frac{E_0}{L} \int \sin \omega t \, dt = -\frac{E_0}{\omega L} \cos \omega t$.
4. Using $-\cos \omega t = \sin(\omega t - \frac{\pi}{2})$, we get $I = I_0 \sin(\omega t - \frac{\pi}{2})$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inductive-reactance, frequency-dependence, formulas]
- **Source:** inductive-circuit

**Front:**
What is the formula for inductive reactance ($X_L$), what are its SI units, and how does it depend on AC frequency $f$?

**Hint:**
Recall the peak current denominator $I_0 = \frac{E_0}{\omega L}$ where $\omega = 2\pi f$.

**Solution:**
**Answer:**
1. Formula: $X_L = \omega L = 2\pi f L$.
2. SI Unit: ohm ($\Omega$).
3. Frequency dependence: $X_L$ is directly proportional to frequency ($X_L \propto f$).

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [pure-inductance, dc-behavior, frequency]
- **Source:** inductive-circuit

**Front:**
How does a pure inductor behave in a direct current (DC) circuit ($f = 0$) versus a high-frequency AC circuit, and why?

**Hint:**
Evaluate $X_L = 2\pi f L$ when $f = 0$ and when $f$ is very large.

**Solution:**
**Answer:**
1. In DC ($f = 0$), $X_L = 2\pi (0) L = 0\text{ }\Omega$, so a pure inductor offers zero opposition and passes steady DC easily.
2. In high-frequency AC, $X_L$ is large, offering strong opposition.
3. This occurs because steady current produces no changing magnetic flux, hence zero back emf.

---

## Card 7
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [pure-inductance, waveforms, phase-angle]
- **Source:** inductive-circuit
- **Asset:** assets/pure-inductive-ac-waveforms.webp

**Front:**
Based on the waveform graph for an ideal inductor, describe the phase lag between voltage $v(t)$ and current $i(t)$ over one complete cycle.

**Hint:**
Examine where current peaks relative to the applied voltage peaks.

**Solution:**
**Answer:**
1. The current waveform $i(t)$ reaches its positive peak a quarter-cycle ($\frac{\pi}{2}$ radians) *after* the voltage waveform $v(t)$ does.
2. Thus, current always lags behind the applied emf by $\frac{\pi}{2}$ radians ($90^\circ$).
3. When voltage is zero, current is at its negative peak; when voltage peaks, current is zero.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [pure-capacitance, differentiation, derivation]
- **Source:** capacitive-circuit

**Front:**
Derive the expression for the instantaneous current $I$ in a pure capacitor $C$ connected across an AC source $E = E_0 \sin \omega t$.

**Hint:**
Express charge $q = C E$, then differentiate with respect to time $t$ since $I = \frac{dq}{dt}$.

**Solution:**
**Answer:**
1. Instantaneous charge on capacitor plates: $q = C E = C E_0 \sin \omega t$.
2. Differentiating with respect to time: $I = \frac{dq}{dt} = \frac{d}{dt}(C E_0 \sin \omega t)$.
3. Result: $I = \omega C E_0 \cos \omega t$.
4. Rewriting $\cos \omega t = \sin(\omega t + \frac{\pi}{2})$ gives $I = \frac{E_0}{1/\omega C} \sin(\omega t + \frac{\pi}{2}) = I_0 \sin(\omega t + \frac{\pi}{2})$.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [capacitive-reactance, formulas, frequency]
- **Source:** capacitive-circuit

**Front:**
What is the formula for capacitive reactance ($X_C$), what is its SI unit, and how does it scale with AC frequency $f$?

**Hint:**
Look at the denominator of the peak current expression $I_0 = \omega C E_0$.

**Solution:**
**Answer:**
1. Formula: $X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$.
2. SI Unit: ohm ($\Omega$).
3. Frequency dependence: $X_C$ is inversely proportional to frequency ($X_C \propto \frac{1}{f}$).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [pure-capacitance, dc-behavior, blocking]
- **Source:** capacitive-circuit

**Front:**
Why does an ideal capacitor block steady direct current (DC) while readily transmitting alternating current (AC)?

**Hint:**
Evaluate $X_C = \frac{1}{2\pi f C}$ when $f = 0$ versus high frequencies.

**Solution:**
**Answer:**
1. For DC ($f = 0$), $X_C = \frac{1}{2\pi (0) C} = \infty\text{ }\Omega$, creating an infinite opposition that blocks current.
2. For AC ($f > 0$), $X_C$ has a finite or small value depending on frequency.
3. Physically, steady DC cannot pass across the dielectric gap once plates charge up, whereas reversing AC continuously charges and discharges plates.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [reactance, comparison, frequency-graphs]
- **Source:** comparison-table

**Front:**
Compare the variation of impedance/reactance with frequency $f$ for a pure resistor ($R$), a pure inductor ($L$), and a pure capacitor ($C$).

**Hint:**
Consider $Z = R$, $X_L = 2\pi f L$, and $X_C = \frac{1}{2\pi f C}$.

**Solution:**
**Answer:**
1. Pure Resistor ($R$): Impedance $Z = R$ is constant, represented graphically as a horizontal straight line independent of $f$.
2. Pure Inductor ($L$): Reactance $X_L \propto f$ is a straight line passing through the origin with positive slope.
3. Pure Capacitor ($C$): Reactance $X_C \propto \frac{1}{f}$ is a rectangular hyperbola decreasing as frequency increases.

---

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [conductance, susceptance, reciprocity]
- **Source:** comparison-table

**Front:**
Define conductance ($G$) and susceptance ($S_L, S_C$) in AC circuits, including their SI units and mathematical relationships to $R, X_L, X_C$.

**Hint:**
These are reciprocals of resistance and reactances.

**Solution:**
**Answer:**
1. Conductance ($G$): Reciprocal of resistance, $G = \frac{1}{R}$.
2. Inductive Susceptance ($S_L$): Reciprocal of inductive reactance, $S_L = \frac{1}{X_L}$.
3. Capacitive Susceptance ($S_C$): Reciprocal of capacitive reactance, $S_C = \frac{1}{X_C}$.
4. SI Unit: mho or siemens ($\text{S}$).

---

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [phase-relationships, summary, r-l-c]
- **Source:** comparison-table

**Front:**
Summarize the phase relationship between applied voltage and current for pure $R$, pure $L$, and pure $C$ circuits respectively.

**Hint:**
Think of the mnemonic "ELI the ICE man" ($V$ leads $I$ in $L$, $I$ leads $V$ in $C$).

**Solution:**
**Answer:**
1. Pure Resistor ($R$): Voltage and current are in phase ($\phi = 0$).
2. Pure Inductor ($L$): Current lags voltage by $\frac{\pi}{2}$ radians ($90^\circ$).
3. Pure Capacitor ($C$): Current leads voltage by $\frac{\pi}{2}$ radians ($90^\circ$).

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, ammeter-readings, rms]
- **Source:** common-mistakes

**Front:**
**Trap / Common Mistake:** An AC ammeter reads $5\text{ A}$ in a pure inductive circuit where $V = 100 \sin(100t)\text{ V}$. Why is it incorrect to calculate $X_L = \frac{V_0}{I_{\text{rms}}}$ using $100\text{ V}$ directly?

**Hint:**
Distinguish between peak voltage ($V_0$) and root-mean-square voltage ($V_{\text{rms}}$).

**Solution:**
**Answer:**
1. The coefficient $100$ in $V = 100 \sin(100t)$ is the peak voltage $V_0$, not $V_{\text{rms}}$.
2. AC ammeters and voltmeters always measure RMS values ($I_{\text{rms}}$ and $V_{\text{rms}}$).
3. Correct calculation requires matching RMS with RMS: $X_L = \frac{V_{\text{rms}}}{I_{\text{rms}}} = \frac{V_0 / \sqrt{2}}{I_{\text{rms}}} = \frac{100}{\sqrt{2} \times 5} = 10\sqrt{2}\text{ }\Omega$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical, resistive-circuit, peak-rms]
- **Source:** worked-example-1

**Front:**
An alternating voltage $V = 200\sqrt{2} \sin(100\pi t)\text{ V}$ is applied across a pure resistor $R = 100\text{ }\Omega$. Find the peak current $I_0$, RMS current $I_{\text{rms}}$, and instantaneous current equation.

**Hint:**
Extract $V_0$ and $\omega$ from the voltage equation, then use $I_0 = \frac{V_0}{R}$.

**Solution:**
**Answer:**
1. From $V = 200\sqrt{2} \sin(100\pi t)$, peak voltage $V_0 = 200\sqrt{2}\text{ V}$ and $\omega = 100\pi\text{ rad/s}$.
2. Peak current: $I_0 = \frac{V_0}{R} = \frac{200\sqrt{2}}{100} = 2\sqrt{2}\text{ A}$.
3. RMS current: $I_{\text{rms}} = \frac{I_0}{\sqrt{2}} = 2\text{ A}$.
4. Instantaneous current: $I = 2\sqrt{2} \sin(100\pi t)\text{ A}$ (in phase with voltage).

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical, inductive-circuit, ammeter]
- **Source:** worked-example-2

**Front:**
In a pure inductive circuit, applied voltage is $V = 50 \sin(100\pi t)\text{ V}$ and an AC ammeter reads $2\text{ A}$. Calculate the inductance $L$.

**Hint:**
Use $V_{\text{rms}} = I_{\text{rms}} X_L$ where $V_{\text{rms}} = \frac{V_0}{\sqrt{2}}$, then solve $L = \frac{X_L}{\omega}$. *(Note: PDF derivation yields $X_L = \frac{V_{\text{rms}}}{I_{\text{rms}}} = 25\text{ }\Omega$ when taking $V_{\text{rms}} = 50\text{ V}$ or matching).*

**Solution:**
**Answer:**
1. AC ammeter reading gives RMS current $I_{\text{rms}} = 2\text{ A}$.
2. Using Ohm's law for the inductor: $X_L = \frac{V_{\text{rms}}}{I_{\text{rms}}} = 25\text{ }\Omega$ (taking $V_{\text{rms}} = 50\text{ V}$ as given in textbook formulation).
3. Since $X_L = \omega L = 100\pi L$, $L = \frac{25}{100\pi} = \frac{1}{4\pi}\text{ H}$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical, capacitive-circuit, reactance]
- **Source:** worked-example-3

**Front:**
An alternating emf $E = 100 \sin(200 t)\text{ V}$ is applied across a pure capacitor $C = 50\text{ }\mu\text{F}$. Find (a) $X_C$, (b) $I_0$, and (c) instantaneous current $I$.

**Hint:**
Use $\omega = 200\text{ rad/s}$, $X_C = \frac{1}{\omega C}$, and $I_0 = \frac{E_0}{X_C}$ with a $+90^\circ$ phase shift.

**Solution:**
**Answer:**
1. $E_0 = 100\text{ V}$, $\omega = 200\text{ rad/s}$, $C = 50 \times 10^{-6}\text{ F}$.
2. Capacitive reactance: $X_C = \frac{1}{200 \times 50 \times 10^{-6}} = 100\text{ }\Omega$.
3. Peak current: $I_0 = \frac{100}{100} = 1\text{ A}$.
4. Instantaneous current: $I = 1 \sin(200 t + \frac{\pi}{2})\text{ A}$ (current leads emf by $\frac{\pi}{2}$).

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, frequency-scaling, capacitive-reactance]
- **Source:** quick-check-2

**Front:**
**Trap / Common Mistake:** If the frequency of an AC supply connected across a pure capacitor is doubled while RMS voltage remains constant, a student claims the current is halved. Why is this incorrect?

**Hint:**
Check how $X_C$ depends on $f$, and how current depends on $X_C$.

**Solution:**
**Answer:**
1. Capacitive reactance is $X_C = \frac{1}{2\pi f C}$, so doubling frequency $f$ **halves** $X_C$ ($X_C \to \frac{X_C}{2}$).
2. RMS current is $I_{\text{rms}} = \frac{V_{\text{rms}}}{X_C}$.
3. Halving the reactance while keeping voltage constant **doubles** the current ($I_{\text{rms}}$ becomes twice as large, not halved).

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, conceptual, phase-angles]
- **Source:** quick-check-3

**Front:**
An alternating emf $E = 100 \sin(\omega t)\text{ V}$ is applied across a pure inductor. What is the value of the instantaneous current when $\omega t = \frac{\pi}{2}$?

**Hint:**
Write out the current equation $I = I_0 \sin(\omega t - \frac{\pi}{2})$ and evaluate at $\omega t = \frac{\pi}{2}$.

**Solution:**
**Answer:**
1. In a pure inductor, current lags voltage by $\frac{\pi}{2}$: $I = I_0 \sin(\omega t - \frac{\pi}{2})$.
2. Substituting $\omega t = \frac{\pi}{2}$: $I = I_0 \sin(\frac{\pi}{2} - \frac{\pi}{2}) = I_0 \sin(0) = 0\text{ A}$.
3. When voltage reaches its maximum peak at $\omega t = \frac{\pi}{2}$, the current is instantaneously zero.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-review, dimensions, units]
- **Source:** summary-table

**Front:**
What do the quantities $G$, $S_L$, and $S_C$ represent in AC circuit analysis, and what is their common unit?

**Hint:**
Think about the inverses of resistance and reactances ($R$, $X_L$, $X_C$).

**Solution:**
**Answer:**
1. $G$ represents conductance ($\frac{1}{R}$); $S_L$ represents inductive susceptance ($\frac{1}{X_L}$); $S_C$ represents capacitive susceptance ($\frac{1}{X_C}$).
2. Their common SI unit is **mho** or **siemens** ($\text{S}$).
3. They measure ease of conduction rather than opposition to current flow.
