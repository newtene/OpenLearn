---
deckId: "jee-physics-alternating-current-power-in-ac-and-power-factor-deck-02"
lessonId: "jee-physics-alternating-current-power-in-ac-and-power-factor"
title: "Power in AC Circuits Worked Examples and Advanced Problems"
subject: "Physics"
chapter: "Alternating Current"
description: "Comprehensive problem-solving on RC/RL/LCR circuits, frequency dependency of power factor, wattless current calculations, and JEE traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ac-power, apparent-power]
- **Source:** four-kinds-of-power

**Front:** What units are commonly used to express apparent power ($P_{\text{rms}} = V_{\text{rms}} I_{\text{rms}}$) to distinguish it from true active power in watts?

**Hint:** Think of the product of volts and amperes.

**Solution:**
**Answer:** Apparent power is commonly expressed in volt-amperes ($\text{VA}$) or kilovolt-amperes ($\text{kVA}$), whereas active power consumed as heat or work is expressed in watts ($\text{W}$).

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reactance, capacitance]
- **Source:** worked-examples

**Front:** Write the formula for capacitive reactance $X_C$ as a function of angular frequency $\omega$ (or frequency $f$) and capacitance $C$.

**Hint:** Capacitive reactance is inversely proportional to frequency and capacitance.

**Solution:**
**Answer:** The capacitive reactance is given by:
$$
X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}
$$

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reactance, inductance]
- **Source:** worked-examples

**Front:** Write the formula for inductive reactance $X_L$ as a function of angular frequency $\omega$ (or frequency $f$) and inductance $L$.

**Hint:** Inductive reactance is directly proportional to frequency.

**Solution:**
**Answer:** The inductive reactance is given by:
$$
X_L = \omega L = 2\pi f L
$$

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [impedance, rlc-circuit]
- **Source:** worked-examples

**Front:** State the general expression for impedance $Z$ of a series LCR circuit containing resistance $R$, inductive reactance $X_L$, and capacitive reactance $X_C$.

**Hint:** Combine $R$ and net reactance $(X_L - X_C)$ using Pythagoras theorem.

**Solution:**
**Answer:** The total impedance is:
$$
Z = \sqrt{R^2 + (X_L - X_C)^2}
$$

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [frequency-dependence, power-factor]
- **Source:** worked-examples

**Front:** Explain why doubling the frequency $f$ of an AC source changes the inductive reactance $X_L$ and impedance $Z$ of an RL series circuit.

**Hint:** Recall that $X_L = 2\pi f L$ while $R$ remains constant with frequency.

**Solution:**
**Answer:** 
1. Inductive reactance is $X_L = 2\pi f L$, so doubling $f$ doubles $X_L$ to $2X_L$.
2. Resistance $R$ remains constant.
3. The new impedance becomes $Z' = \sqrt{R^2 + (2X_L)^2}$, which is greater than $\sqrt{R^2 + X_L^2}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rc-circuit, power-calculation]
- **Source:** worked-examples

**Front:** For a series RC circuit with $R = 500\ \Omega$ and $X_C = 500\ \Omega$, what is the power factor $\cos \phi$?

**Hint:** Use $\cos \phi = \frac{R}{Z}$ where $Z = \sqrt{R^2 + X_C^2}$.

**Solution:**
**Answer:** 
1. Impedance $Z = \sqrt{500^2 + 500^2} = 500\sqrt{2}\ \Omega$.
2. Power factor $\cos \phi = \frac{R}{Z} = \frac{500}{500\sqrt{2}} = \frac{1}{\sqrt{2}} \approx 0.707$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rc-circuit, power-dissipation]
- **Source:** worked-examples

**Front:** If a $10\text{ V}$ rms AC source is connected to the RC circuit in Card 6 ($R = 500\ \Omega, X_C = 500\ \Omega$), what is the average power dissipated?

**Hint:** Use $P_{\text{av}} = \frac{V_{\text{rms}}^2}{Z} \cos \phi$.

**Solution:**
**Answer:** 
1. $P_{\text{av}} = \frac{V_{\text{rms}}^2}{Z} \cos \phi = \frac{10^2}{500\sqrt{2}} \times \frac{1}{\sqrt{2}}$.
2. $P_{\text{av}} = \frac{100}{1000} = 0.1\text{ W}$ (or $100\text{ mW}$).

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [instantaneous-equations, circuit-analysis]
- **Source:** worked-examples

**Front:** Given $V = 100 \sin(100t)\text{ V}$ and $I = 100 \sin(100t + \frac{\pi}{3})\text{ mA}$, what is the phase difference $\phi$ and whether current leads or lags?

**Hint:** Compare the phase argument inside the sine functions.

**Solution:**
**Answer:** 
1. Current has a phase of $+ \frac{\pi}{3}$ relative to voltage $0$.
2. Current leads voltage by $\frac{\pi}{3}$ ($60^\circ$).
3. The phase angle is $\phi = -\frac{\pi}{3}$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [instantaneous-equations, impedance-calc]
- **Source:** worked-examples

**Front:** For $V_0 = 100\text{ V}$ and $I_0 = 100\text{ mA}$, what is the peak impedance $Z$ of the circuit?

**Hint:** Use Ohm's law ratio $Z = \frac{V_0}{I_0}$ with $I_0 = 0.1\text{ A}$.

**Solution:**
**Answer:** 
1. Peak current $I_0 = 100\text{ mA} = 0.1\text{ A}$.
2. Impedance $Z = \frac{V_0}{I_0} = \frac{100}{0.1} = 1000\ \Omega = 1\text{ k}\Omega$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [instantaneous-equations, power-calc]
- **Source:** worked-examples

**Front:** Calculate the average power dissipated when $V_0 = 100\text{ V}$, $I_0 = 100\text{ mA}$, and $\phi = -\frac{\pi}{3}$.

**Hint:** Use $P_{\text{av}} = \frac{V_0 I_0 \cos \phi}{2}$.

**Solution:**
**Answer:** 
1. $P_{\text{av}} = \frac{100 \times 0.1 \times \cos(60^\circ)}{2}$.
2. $P_{\text{av}} = \frac{10 \times 0.5}{2} = \frac{5}{2} = 2.5\text{ W}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [wattless-current, calculation]
- **Source:** worked-examples

**Front:** An AC supply of $200\text{ V}$ with $10\text{ A}$ current consumes $1500\text{ W}$. Find its power factor.

**Hint:** $\cos \phi = \frac{\text{True power}}{\text{Apparent power}}$.

**Solution:**
**Answer:** 
1. Apparent power = $200 \times 10 = 2000\text{ W}$.
2. $\cos \phi = \frac{1500}{2000} = \frac{3}{4} = 0.75$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wattless-current, calculation]
- **Source:** worked-examples

**Front:** Continuing from Card 11 ($\cos \phi = 0.75$, $I_{\text{rms}} = 10\text{ A}$), calculate the magnitude of the wattless current.

**Hint:** First find $\sin \phi = \sqrt{1 - \cos^2 \phi}$, then multiply by $I_{\text{rms}}$.

**Solution:**
**Answer:** 
1. $\sin \phi = \sqrt{1 - (0.75)^2} = \sqrt{1 - \frac{9}{16}} = \frac{\sqrt{7}}{4}$.
2. Wattless current = $I_{\text{rms}} \sin \phi = 10 \times \frac{\sqrt{7}}{4} = \frac{5\sqrt{7}}{2}\text{ A}$ (or $2.5\sqrt{7}\text{ A}$).

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [coil-frequency, power-factor]
- **Source:** worked-examples

**Front:** A coil has a power factor of $0.866$ ($\frac{\sqrt{3}}{2}$) at $60\text{ Hz}$. What is its inductive reactance relative to its resistance ($X_L$ vs $R$)?

**Hint:** $\cos \phi = \frac{R}{\sqrt{R^2 + X_L^2}} = 0.866$.

**Solution:**
**Answer:** 
1. $\cos \phi = \frac{\sqrt{3}}{2}$, so $\frac{R}{Z} = \frac{\sqrt{3}}{2} \implies R = \frac{\sqrt{3}}{2} Z$.
2. Inductive reactance $X_L = \sqrt{Z^2 - R^2} = \sqrt{Z^2 - \frac{3}{4}Z^2} = \frac{Z}{2} \implies X_L = \frac{R}{\sqrt{3}}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [coil-frequency, power-factor]
- **Source:** worked-examples

**Front:** If the frequency in Card 13 is tripled from $60\text{ Hz}$ to $180\text{ Hz}$, what happens to $X_L$ and what is the new power factor?

**Hint:** $X_L'$ becomes $3X_L$, then compute new $Z' = \sqrt{R^2 + (X_L')^2}$.

**Solution:**
**Answer:** 
1. New reactance $X_L' = 3X_L = 3\left(\frac{R}{\sqrt{3}}\right) = \sqrt{3}R$.
2. New impedance $Z' = \sqrt{R^2 + (\sqrt{3}R)^2} = \sqrt{4R^2} = 2R$.
3. New power factor $\cos \phi' = \frac{R}{2R} = 0.5$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [power-triangle, impedance-triangle]
- **Source:** worked-examples

**Front:** How is the AC power triangle related to the impedance triangle of a series RLC circuit?

**Hint:** Multiply each side of the impedance triangle $(R, X, Z)$ by $I_{\text{rms}}^2$.

**Solution:**
**Answer:** 
1. The impedance triangle has sides $R$ (resistance), $X = |X_L - X_C|$ (reactance), and $Z$ (impedance).
2. Multiplying by $I_{\text{rms}}^2$ yields the power triangle with sides $P = I_{\text{rms}}^2 R$ (active power), $Q = I_{\text{rms}}^2 X$ (reactive power), and $S = I_{\text{rms}}^2 Z$ (apparent power).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, frequency-dependence]
- **Source:** common-mistakes

**Front:** Identify the error: Assuming that doubling the frequency of an AC source doubles the power factor $\cos \phi$ of an RL circuit.

**Hint:** Check how frequency affects $X_L$ versus $Z$.

**Solution:**
**Answer:** 
1. **Error:** Assuming linear scaling of power factor with frequency.
2. **Correction:** $\cos \phi = \frac{R}{\sqrt{R^2 + (2\pi f L)^2}}$. As $f$ increases, $X_L$ increases, making the denominator larger, which **decreases** (worsens) the power factor, it never increases it.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, rms-voltmeter]
- **Source:** common-mistakes

**Front:** Identify the error: A student reads $220\text{ V}$ on an AC voltmeter connected across an outlet and uses $220\text{ V}$ as the peak voltage $V_0$ in power calculations.

**Hint:** What do AC voltmeters and ammeters measure by default?

**Solution:**
**Answer:** 
1. **Error:** Confusing rms value with peak value.
2. **Correction:** AC meters always display **rms values** ($V_{\text{rms}}$), not peak values ($V_0$). Peak voltage is $V_0 = \sqrt{2} V_{\text{rms}} \approx 311\text{ V}$ for a $220\text{ V}$ supply.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [power-triangle, reactive-power]
- **Source:** worked-examples

**Front:** In the AC power triangle, what does the vertical side representing reactive power ($Q$) signify physically?

**Hint:** It represents energy oscillating between the source and reactive fields.

**Solution:**
**Answer:** 
1. Reactive power $Q = V_{\text{rms}} I_{\text{rms}} \sin \phi$ represents the rate of energy exchange (sloshing back and forth) between the source and the magnetic/electric fields of inductors and capacitors.
2. It does zero net work over a cycle.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-problem, rl-power]
- **Source:** worked-examples

**Front:** A series RL circuit has $R = 300\ \Omega$ and $X_L = 400\ \Omega$ connected to a $100\text{ V}$ rms AC source. What is the rms current in the circuit?

**Hint:** First find $Z = \sqrt{R^2 + X_L^2}$, then use $I_{\text{rms}} = \frac{V_{\text{rms}}}{Z}$.

**Solution:**
**Answer:** 
1. $Z = \sqrt{300^2 + 400^2} = 500\ \Omega$.
2. $I_{\text{rms}} = \frac{100}{500} = 0.2\text{ A}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-problem, rl-power-dissipation]
- **Source:** worked-examples

**Front:** Using the circuit values from Card 19 ($R = 300\ \Omega, X_L = 400\ \Omega, V_{\text{rms}} = 100\text{ V}, I_{\text{rms}} = 0.2\text{ A}$), calculate the average power dissipated.

**Hint:** Use $P_{\text{av}} = I_{\text{rms}}^2 R$ or $V_{\text{rms}} I_{\text{rms}} \cos \phi$.

**Solution:**
**Answer:** 
1. Power factor $\cos \phi = \frac{R}{Z} = \frac{300}{500} = 0.6$.
2. $P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos \phi = 100 \times 0.2 \times 0.6 = 12\text{ W}$ (alternatively, $I_{\text{rms}}^2 R = (0.2)^2 \times 300 = 0.04 \times 300 = 12\text{ W}$).

---
