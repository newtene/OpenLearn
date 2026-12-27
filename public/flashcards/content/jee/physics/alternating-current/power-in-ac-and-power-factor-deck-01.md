---
deckId: "jee-physics-alternating-current-power-in-ac-and-power-factor-deck-01"
lessonId: "jee-physics-alternating-current-power-in-ac-and-power-factor"
title: "Power in AC Circuits Fundamentals and Power Factor"
subject: "Physics"
chapter: "Alternating Current"
description: "Core definitions, instantaneous vs average power derivation, power factor formulas, and fundamental circuit behavior."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ac-power, basics]
- **Source:** lesson-intro

**Front:** What is instantaneous power in an AC circuit and why does it fluctuate rapidly?

**Hint:** Think about what happens when alternating voltage and current change direction continuously.

**Solution:**
**Answer:** Instantaneous power is the product of instantaneous voltage and current ($P = VI$) at any exact moment $t$. Because sinusoidal AC voltage and current continuously reverse direction and oscillate in time, the instantaneous power swings rapidly between positive and negative values.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ac-power, average-power]
- **Source:** lesson-intro

**Front:** Why is average power (true power) more important than instantaneous power in practical electrical engineering?

**Hint:** Consider what devices like electric heaters or electricity meters actually measure over time.

**Solution:**
**Answer:** Practical electrical appliances consume energy over an extended duration. Average power represents the net work done or thermal energy dissipated per second over a complete AC cycle, which determines electricity consumption and heating effects.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [power-factor, terminology]
- **Source:** power-factor

**Front:** Define the power factor ($\cos \phi$) of an AC circuit in terms of power quantities.

**Hint:** Look at the ratio relating true work-producing power to total apparent voltage-current product.

**Solution:**
**Answer:** The power factor is defined as the ratio of average (true) power to apparent (rms) power in an AC circuit: $\cos \phi = \frac{P_{\text{av}}}{V_{\text{rms}} I_{\text{rms}}}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ac-power, rms-values]
- **Source:** instantaneous-vs-average-power

**Front:** Write the general formula for average power $P_{\text{av}}$ in a series LCR circuit in terms of rms values and phase angle.

**Hint:** It involves $V_{\text{rms}}$, $I_{\text{rms}}$, and the cosine of the phase difference.

**Solution:**
**Answer:** The average power is given by:
$$
P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos \phi
$$
where $\phi$ is the phase angle between voltage and current.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [impedance, power-factor]
- **Source:** power-factor

**Front:** Express the power factor $\cos \phi$ of a series LCR circuit using circuit component parameters $R$ and $Z$.

**Hint:** Think about the right-angled impedance triangle where $R$ forms the base and $Z$ forms the hypotenuse.

**Solution:**
**Answer:** The power factor in terms of impedance parameters is:
$$
cos \phi = \frac{R}{Z}
$$
where $R$ is resistance and $Z = \sqrt{R^2 + (X_L - X_C)^2}$ is total impedance.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ac-power, peak-values]
- **Source:** instantaneous-vs-average-power

**Front:** State the formula for average power $P_{\text{av}}$ using peak voltage $V_0$ and peak current $I_0$.

**Hint:** Remember how peak values relate to rms values via $\sqrt{2}$.

**Solution:**
**Answer:** Using peak values, the average power formula is:
$$
P_{\text{av}} = \frac{V_0 I_0 \cos \phi}{2}
$$
derived from $V_{\text{rms}} = \frac{V_0}{\sqrt{2}}$ and $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [current-components, active-current]
- **Source:** active-wattless-current

**Front:** What is the mathematical expression for the active (wattfull) component of the rms current?

**Hint:** It is the projection of the current phasor along the voltage phasor axis.

**Solution:**
**Answer:** The active (wattfull) current component is:
$$
I_{\text{active}} = I_{\text{rms}} \cos \phi
$$
This component is in phase with the voltage and does all the actual work or heat dissipation.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [current-components, wattless-current]
- **Source:** active-wattless-current

**Front:** What is the mathematical expression for the inactive (wattless) component of the rms current?

**Hint:** It is the quadrature component perpendicular to the voltage phasor.

**Solution:**
**Answer:** The inactive (wattless) current component is:
$$
I_{\text{wattless}} = I_{\text{rms}} \sin \phi
$$
This component is $90^\circ$ out of phase with voltage and consumes zero net average power over a complete cycle.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, instantaneous-power]
- **Source:** instantaneous-vs-average-power

**Front:** Outline the trigonometric expansion of instantaneous power $P = V_0 \sin \omega t \cdot I_0 \sin(\omega t - \phi)$ before taking the cycle average.

**Hint:** Use the sine subtraction identity $\sin(A - B) = \sin A \cos B - \cos A \sin B$.

**Solution:**
**Answer:** 
1. Expand the current term: $\sin(\omega t - \phi) = \sin \omega t \cos \phi - \cos \omega t \sin \phi$.
2. Multiply by $V_0 I_0 \sin \omega t$:
$$
P = V_0 I_0 \sin^2 \omega t \cos \phi - V_0 I_0 \sin \omega t \cos \omega t \sin \phi
$$

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, cycle-averaging]
- **Source:** instantaneous-vs-average-power

**Front:** Complete the cycle integration step by stating the average values of $\sin^2 \omega t$ and $\sin \omega t \cos \omega t$ over one complete period $T$.

**Hint:** Think about the area under sine-squared and double-angle sine curves over a full period.

**Solution:**
**Answer:** 
1. The average of $\sin^2 \omega t$ over a full period is $\frac{1}{T} \int_0^T \sin^2 \omega t \, dt = \frac{1}{2}$.
2. The average of $\sin \omega t \cos \omega t = \frac{1}{2}\sin(2\omega t)$ over a full period is $0$.
3. Thus, the second term vanishes in average power.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [pure-resistor, power-dissipation]
- **Source:** golden-key-points

**Front:** What is the power factor and average power dissipated in a pure resistive AC circuit ($X_L = 0, X_C = 0$)?

**Hint:** When voltage and current are perfectly in phase, what is $\phi$?

**Solution:**
**Answer:** 
1. Phase difference $\phi = 0$.
2. Power factor $\cos \phi = \cos 0 = 1$ (maximum).
3. Average power is $P_{\text{av}} = V_{\text{rms}} I_{\text{rms}}$.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [pure-inductor, power-dissipation]
- **Source:** golden-key-points

**Front:** Why does an ideal pure inductor consume zero average power in an AC circuit?

**Hint:** Consider the phase angle between voltage and current in a pure inductor.

**Solution:**
**Answer:** 
1. In a pure inductor, voltage leads current by $\phi = \frac{\pi}{2}$.
2. The power factor is $\cos\left(\frac{\pi}{2}\right) = 0$.
3. Therefore, $P_{\text{av}} = 0$; energy stored during current buildup is completely returned to the source during current decay.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [choke-coil, efficiency]
- **Source:** golden-key-points

**Front:** How does a choke coil limit alternating current in fluorescent tube circuits with minimal energy wastage?

**Hint:** A choke coil is an inductor with very low resistance $r$.

**Solution:**
**Answer:** 
1. A choke coil has high inductance $L$ and negligible ohmic resistance $r \to 0$.
2. Its power factor $\cos \phi = \frac{r}{Z}$ is extremely close to $0$.
3. It provides high inductive reactance to restrict current without generating significant Joule heating losses.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [resonance, max-power]
- **Source:** golden-key-points

**Front:** What happens to the power factor and average power of a series LCR circuit when it reaches electrical resonance?

**Hint:** At resonance, inductive reactance equals capacitive reactance ($X_L = X_C$).

**Solution:**
**Answer:** 
1. When $X_L = X_C$, net reactance is zero, so impedance $Z = R$ (minimum).
2. Phase angle $\phi = 0$, so power factor reaches its maximum possible value of $\cos \phi = 1$.
3. Average power reaches its maximum value: $P_{\text{av}} = \frac{V_{\text{rms}}^2}{R}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [power-types, comparison]
- **Source:** four-kinds-of-power

**Front:** Distinguish clearly between Apparent Power ($P_{\text{rms}}$) and True / Average Power ($P_{\text{av}}$).

**Hint:** One ignores phase difference while the other accounts for it.

**Solution:**
**Answer:** 
1. Apparent power ($P_{\text{rms}} = V_{\text{rms}} I_{\text{rms}}$) is simply the product of rms voltage and rms current without regard to phase.
2. Average power ($P_{\text{av}} = V_{\text{rms}} I_{\text{rms}} \cos \phi$) represents the actual work-producing power delivered, scaled by the power factor.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [power-factor, leading-lagging]
- **Source:** power-factor

**Front:** Compare leading power factor and lagging power factor in terms of circuit reactance and phase relationship.

**Hint:** Which one occurs when capacitive reactance dominates versus inductive reactance?

**Solution:**
**Answer:** 
1. **Lagging power factor:** Occurs when $X_L > X_C$ (inductive circuit); current lags behind voltage ($\phi > 0$).
2. **Leading power factor:** Occurs when $X_C > X_L$ (capacitive circuit); current leads voltage ($\phi < 0$).

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, peak-rms-trap]
- **Source:** common-mistakes

**Front:** Identify the error: A student calculates average power using $P_{\text{av}} = V_0 I_0 \cos \phi$ directly from peak voltage and peak current without any factors.

**Hint:** Check how peak values relate to rms values in the power formula derivation.

**Solution:**
**Answer:** 
1. **Error:** Forgetting the factor of $\frac{1}{2}$ arising from the average of $\sin^2 \omega t$.
2. **Correction:** The correct formula using peak values is $P_{\text{av}} = \frac{1}{2} V_0 I_0 \cos \phi = V_{\text{rms}} I_{\text{rms}} \cos \phi$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, circuit-identification]
- **Source:** common-mistakes

**Front:** Identify the error: Concluding that an AC circuit where current leads voltage contains exclusively a resistor and a capacitor, with absolute exclusion of an inductor.

**Hint:** Think about net reactance condition $X_C > X_L$.

**Solution:**
**Answer:** 
1. **Error:** Assuming zero inductance is required for a leading power factor.
2. **Correction:** While $R$ and $C$ must be present, an inductor $L$ can also be present as long as the net capacitive reactance exceeds the inductive reactance ($X_C > X_L$).

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [phasor-diagram, active-reactive]
- **Source:** active-wattless-current

**Front:** Describe the phasor relationship between total rms current $I_{\text{rms}}$, active current $I_{\text{rms}} \cos \phi$, and wattless current $I_{\text{rms}} \sin \phi$ relative to voltage $V$.

**Hint:** Think of a right-angled triangle formed by current components along and perpendicular to the voltage vector.

**Solution:**
**Answer:** 
1. Voltage $V$ is taken along the horizontal reference axis.
2. Total current $I_{\text{rms}}$ makes an angle $\phi$ with $V$.
3. Active current $I_{\text{rms}} \cos \phi$ lies along the horizontal axis (in phase with $V$).
4. Wattless current $I_{\text{rms}} \sin \phi$ lies along the vertical axis ($90^\circ$ out of phase with $V$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-problem, power-factor-calc]
- **Source:** worked-examples

**Front:** An AC source of $200\text{ V}$ rms supplies a circuit drawing $10\text{ A}$ rms current, dissipating $1500\text{ W}$ of true power. What is the power factor of this circuit?

**Hint:** Use the definition $\cos \phi = \frac{P_{\text{av}}}{V_{\text{rms}} I_{\text{rms}}}$.

**Solution:**
**Answer:** 
1. Apparent power $P_{\text{rms}} = V_{\text{rms}} I_{\text{rms}} = 200 \times 10 = 2000\text{ W}$.
2. Power factor $\cos \phi = \frac{P_{\text{av}}}{P_{\text{rms}}} = \frac{1500}{2000} = 0.75$ (or $\frac{3}{4}$).

---
