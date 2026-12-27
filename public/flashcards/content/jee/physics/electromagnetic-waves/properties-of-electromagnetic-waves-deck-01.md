---
deckId: "jee-physics-electromagnetic-waves-properties-of-electromagnetic-waves-deck-01"
lessonId: "jee-physics-electromagnetic-waves-properties-of-electromagnetic-waves"
title: "Properties, Speed, and Energy of Electromagnetic Waves - Deck 1"
subject: "Physics"
chapter: "Electromagnetic Waves"
description: "Master foundational concepts, production sources, transverse geometry, vacuum vs medium speed, amplitude ratio, and energy density of electromagnetic waves."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [source, em-waves, charges]
- **Source:** lesson-intro

**Front:** What type of electric charge motion or condition is required to produce electromagnetic waves, and why do stationary or uniformly moving charges fail to radiate them?

**Hint:** Think about whether static fields or steady currents create self-sustaining traveling ripples.

**Solution:**
**Answer:** An **accelerated charge** or an **oscillating charge** produces electromagnetic waves.
1. A stationary charge creates only a static electric field.
2. A charge moving at constant velocity creates steady electric and magnetic fields.
3. Neither forms a radiating, self-sustaining disturbance; only acceleration or oscillation continually disturbs surrounding fields to send waves outward.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [oscillations, electric-field, magnetic-field]
- **Source:** lesson-intro

**Front:** When an electromagnetic wave propagates through space, what are the key phase and frequency relationships between its oscillating electric field vector ($\vec{E}$) and magnetic field vector ($\vec{B}$)?

**Hint:** Consider whether they peak and cross zero at different times or together.

**Solution:**
**Answer:** The electric and magnetic fields have大人 the **exact same frequency** and are in the **exact same phase**.
1. Both $\vec{E}$ and $\vec{B}$ complete the exact same number of oscillations per second.
2. Both reach their maximum values, pass through zero, and reverse direction at the exact same instants in time and positions in space.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transverse-nature, propagation, geometry]
- **Source:** lesson-intro

**Front:** Why are electromagnetic waves classified as **transverse waves**, and what is the relative orientation of $\vec{E}$, $\vec{B}$, and the direction of wave propagation?

**Hint:** Think about perpendicular axes in 3D coordinate space.

**Solution:**
**Answer:** Electromagnetic waves are transverse because their field oscillations are perpendicular to the wave's travel direction.
1. The electric field vector $\vec{E}$ and magnetic field vector $\vec{B}$ vibrate mutually perpendicular to each other.
2. Both vectors are also perpendicular to the direction in which the wave propagates.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [speed-of-light, vacuum, permittivity, permeability]
- **Source:** lesson-speed

**Front:** Write Maxwell's formula relating the speed of electromagnetic waves in vacuum ($c$) to vacuum permittivity ($\varepsilon_0$) and vacuum permeability ($\mu_0$).

**Hint:** It involves an inverse square root combination of fundamental constants.

**Solution:**
**Answer:** $c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}}$
1. In free space (vacuum), the speed of electromagnetic waves is determined entirely by $\mu_0$ and $\varepsilon_0$.
2. Substituting standard values yields $c \approx 3 \times 10^8\text{ m s}^{-1}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [medium-speed, permittivity, permeability, refractive-index]
- **Source:** lesson-speed

**Front:** State the formula for the velocity ($v$) of an electromagnetic wave in a material medium with relative permeability $\mu_r$ and relative permittivity $\varepsilon_r$.

**Hint:** Replace vacuum constants with absolute medium constants ($\mu_0 \mu_r$ and $\varepsilon_0 \varepsilon_r$).

**Solution:**
**Answer:** $v = \frac{1}{\sqrt{\mu_0 \mu_r \varepsilon_0 \varepsilon_r}} = \frac{c}{\sqrt{\mu_r \varepsilon_r}}$
1. Absolute permeability is $\mu_0 \mu_r$ and absolute permittivity is $\varepsilon_0 \varepsilon_r$.
2. Factoring out $\frac{1}{\sqrt{\mu_0 \varepsilon_0}}$ gives $v = \frac{c}{\sqrt{\mu_r \varepsilon_r}}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [amplitude-ratio, electric-field, magnetic-field, speed-of-light]
- **Source:** lesson-energy

**Front:** Show how the ratio of the electric field amplitude ($E_0$) to the magnetic field amplitude ($B_0$) in vacuum equals the speed of light $c$.

**Hint:** Use Maxwell's wave equations linking spatial derivatives of $\vec{E}$ and $\vec{B}$ with time derivatives.

**Solution:**
**Answer:** $c = \frac{E_0}{B_0}$
1. From electromagnetic wave equations, spatial variations satisfy $\frac{\partial E}{\partial x} = -\frac{\partial B}{\partial t}$ and $\frac{\partial B}{\partial x} = -\mu_0 \varepsilon_0 \frac{\partial E}{\partial t}$.
2. For sinusoidal fields with amplitudes $E_0$ and $B_0$, taking peak ratios gives $k E_0 = \omega B_0$.
3. Since the wave speed is $c = \frac{\omega}{k}$, substituting gives $c = \frac{E_0}{B_0}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [energy-density, electric-energy, magnetic-energy, equivalence]
- **Source:** lesson-energy

**Front:** Prove that the average electric energy density equals the average magnetic energy density in an electromagnetic wave: $\frac{1}{2}\varepsilon_0 E_0^2 = \frac{B_0^2}{2\mu_0}$.

**Hint:** Substitute $E_0 = c B_0$ and $c^2 = \frac{1}{\mu_0 \varepsilon_0}$ into the electric energy density expression.

**Solution:**
**Answer:** $\frac{1}{2}\varepsilon_0 E_0^2 = \frac{1}{2}\varepsilon_0 (c B_0)^2 = \frac{1}{2}\varepsilon_0 c^2 B_0^2 = \frac{B_0^2}{2\mu_0}$
1. Start with average electric energy density $U_E = \frac{1}{2}\varepsilon_0 E_0^2$.
2. Substitute $E_0 = c B_0$ to get $\frac{1}{2}\varepsilon_0 c^2 B_0^2$.
3. Substitute $c^2 = \frac{1}{\mu_0 \varepsilon_0}$ to simplify $\varepsilon_0 c^2$ to $\frac{1}{\mu_0}$, yielding $\frac{B_0^2}{2\mu_0}$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [numerical, magnetic-amplitude, vacuum]
- **Source:** worked-example-1

**Front:** An electromagnetic wave in vacuum has an electric field amplitude $E_0 = 60\text{ V m}^{-1}$. Calculate its magnetic field amplitude $B_0$ (take $c = 3 \times 10^8\text{ m s}^{-1}$).

**Hint:** Rearrange $c = \frac{E_0}{B_0}$ to solve for $B_0$.

**Solution:**
**Answer:** $B_0 = 2 \times 10^{-7}\text{ T}$
1. Use $B_0 = \frac{E_0}{c}$.
2. Substitute $E_0 = 60\text{ V m}^{-1}$ and $c = 3 \times 10^8\text{ m s}^{-1}$.
3. Calculate $B_0 = \frac{60}{3 \times 10^8} = 2 \times 10^{-7}\text{ T}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, medium-speed, relative-permittivity]
- **Source:** worked-example-2

**Front:** Find the velocity of an electromagnetic wave in a non-magnetic medium ($\mu_r = 1$) with relative permittivity $\varepsilon_r = 4$ ($c = 3 \times 10^8\text{ m s}^{-1}$).

**Hint:** Use $v = \frac{c}{\sqrt{\mu_r \varepsilon_r}}$.

**Solution:**
**Answer:** $v = 1.5 \times 10^8\text{ m s}^{-1}$
1. Write the formula $v = \frac{c}{\sqrt{\mu_r \varepsilon_r}}$.
2. Substitute $\mu_r = 1$, $\varepsilon_r = 4$, and $c = 3 \times 10^8\text{ m s}^{-1}$.
3. Evaluate $v = \frac{3 \times 10^8}{\sqrt{4}} = \frac{3 \times 10^8}{2} = 1.5 \times 10^8\text{ m s}^{-1}$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [vacuum-speed, frequency-independence, dispersion]
- **Source:** lesson-speed

**Front:** How does the speed of electromagnetic waves of different frequencies (e.g., radio waves vs. gamma rays) compare when traveling through a vacuum versus a material medium?

**Hint:** Think about whether a prism separates light in empty space.

**Solution:**
**Answer:** In vacuum, all frequencies travel at the **same speed** ($c$); in a material medium, speed **depends on frequency**.
1. Vacuum: Speed is independent of frequency ($c = 3 \times 10^8\text{ m s}^{-1}$ for all wavelengths).
2. Medium: Speed varies with frequency due to dispersion (e.g., red light travels faster than violet light in glass).

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [red-light, violet-light, medium-speed]
- **Source:** lesson-speed

**Front:** In a material medium such as glass, which travels faster: red light (lower frequency) or violet light (higher frequency)?

**Hint:** Recall refractive index relation $n = \frac{c}{v}$ and Cauchy's dispersion relation where $n_{\text{violet}} > n_{\text{red}}$.

**Solution:**
**Answer:** **Red light** travels faster than violet light in a material medium.
1. Refractive index $n$ is higher for violet light than for red light ($n_{\text{violet}} > n_{\text{red}}$).
2. Since velocity in a medium is $v = \frac{c}{n}$, a higher refractive index means a lower speed. Thus, $v_{\text{red}} > v_{\text{violet}}$.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, phase-difference, geometry]
- **Source:** lesson-traps

**Front:** **JEE Trap:** A student claims that because the electric field $\vec{E}$ and magnetic field $\vec{B}$ are perpendicular in 3D space, they must have a phase difference of $90^\circ$ ($\pi/2$). Is this correct? Why or why not?

**Hint:** Distinguish between spatial orientation and temporal oscillation phase.

**Solution:**
**Answer:** **Incorrect.** $\vec{E}$ and $\vec{B}$ are perpendicular in space but have a phase difference of **$0$** (they are in phase).
1. They oscillate with the same frequency and same phase in time.
2. When $\vec{E}$ reaches its peak magnitude, $\vec{B}$ also reaches its peak magnitude simultaneously at the same point in space.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, energy-density, summation]
- **Source:** lesson-traps

**Front:** **JEE Trap:** A student calculates the total average energy density $U_{\text{av}}$ of an electromagnetic wave by adding electric and magnetic energy densities: $U_{\text{av}} = \left(\frac{1}{2}\varepsilon_0 E_0^2\right) + \left(\frac{B_0^2}{2\mu_0}\right) = \varepsilon_0 E_0^2$. Explain the error.

**Hint:** Check whether each expression already represents the total energy or just one half of it.

**Solution:**
**Answer:** **Incorrect addition.** Each expression ($\frac{1}{2}\varepsilon_0 E_0^2$ or $\frac{B_0^2}{2\mu_0}$) already represents the **total** average energy density $U_{\text{av}}$.
1. Energy is shared equally: half is electric and half is magnetic.
2. $\frac{1}{2}\varepsilon_0 E_0^2$ is the total average energy density, not half of it. Adding them would double the actual energy density.

---

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [transverse-wave, 3d-geometry, asset-reference]
- **Source:** lesson-intro
- **Asset:** assets/em-wave-3d-transverse.webp

**Front:** Describe the 3D spatial orientation of a transverse electromagnetic wave propagating along the $+X$-direction if $\vec{E}$ oscillates along the $Y$-axis.

**Hint:** Use right-hand rule or mutually orthogonal axes ($X$, $Y$, $Z$).

**Solution:**
**Answer:** $\vec{E}$ oscillates along the $Y$-axis, $\vec{B}$ oscillates along the $Z$-axis, and propagation is along the $X$-axis.
1. The electric field vector vibrates up and down in the $Y$-direction.
2. The magnetic field vector vibrates back and forth in the $Z$-direction.
3. Both vectors remain mutually perpendicular to each other and to the $X$-axis propagation vector.

---

## Card 15
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [numerical, energy-density, magnetic-amplitude]
- **Source:** lesson-energy

**Front:** An electromagnetic wave in vacuum has a magnetic field amplitude $B_0 = 2 \times 10^{-6}\text{ T}$. Given $\mu_0 = 4\pi \times 10^{-7}\text{ T m A}^{-1}$, calculate its average energy density $U_{\text{av}}$.

**Hint:** Use $U_{\text{av}} = \frac{B_0^2}{2\mu_0}$.

**Solution:**
**Answer:** $U_{\text{av}} = \frac{5 \times 10^{-6}}{\pi}\text{ J m}^{-3}$
1. Apply the formula $U_{\text{av}} = \frac{B_0^2}{2\mu_0}$.
2. Substitute $B_0 = 2 \times 10^{-6}\text{ T}$ and $\mu_0 = 4\pi \times 10^{-7}$.
3. Calculate $\frac{(2 \times 10^{-6})^2}{2(4\pi \times 10^{-7})} = \frac{4 \times 10^{-12}}{8\pi \times 10^{-7}} = \frac{5 \times 10^{-6}}{\pi}\text{ J m}^{-3}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [energy-density, electric-field, magnetic-field, formulas]
- **Source:** lesson-energy

**Front:** Write down the two alternative expressions for the average energy density $U_{\text{av}}$ of an electromagnetic wave in vacuum, one containing $E_0$ and the other containing $B_0$.

**Hint:** Recall that energy is shared equally between electric and magnetic fields.

**Solution:**
**Answer:** $U_{\text{av}} = \frac{1}{2}\varepsilon_0 E_0^2 = \frac{B_0^2}{2\mu_0}$
1. The electric field contribution to average energy density is $\frac{1}{2}\varepsilon_0 E_0^2$.
2. The magnetic field contribution is $\frac{B_0^2}{2\mu_0}$.
3. Both expressions are equal because energy is shared equally between the two oscillating fields.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [jee-level, energy-density, electric-amplitude]
- **Source:** worked-example-3

**Front:** A plane EM wave in vacuum has electric field amplitude $E_0 = 120\text{ V m}^{-1}$ with $\varepsilon_0 = 8.85 \times 10^{-12}\text{ C}^2\text{ N}^{-1}\text{ m}^{-2}$. Find its average energy density $U_{\text{av}}$.

**Hint:** Use $U_{\text{av}} = \frac{1}{2}\varepsilon_0 E_0^2$.

**Solution:**
**Answer:** $U_{\text{av}} = 6.37 \times 10^{-8}\text{ J m}^{-3}$
1. Use $U_{\text{av}} = \frac{1}{2} \varepsilon_0 E_0^2$.
2. Substitute $\varepsilon_0 = 8.85 \times 10^{-12}$ and $E_0 = 120$.
3. Compute $\frac{1}{2} \times (8.85 \times 10^{-12}) \times 14400 = 4.425 \times 10^{-12} \times 14400 = 6.372 \times 10^{-8}\text{ J m}^{-3}$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [medium-properties, permeability, permittivity]
- **Source:** lesson-speed

**Front:** What do $\mu_r$ and $\varepsilon_r$ represent in the formula for the speed of an electromagnetic wave in a material medium?

**Hint:** They are dimensionless ratios relative to free space constants $\mu_0$ and $\varepsilon_0$.

**Solution:**
**Answer:** $\mu_r$ is the **relative permeability** and $\varepsilon_r$ is the **relative permittivity** (dielectric constant) of the medium.
1. $\mu_r = \frac{\mu}{\mu_0}$ measures the magnetic response of the medium.
2. $\varepsilon_r = \frac{\varepsilon}{\varepsilon_0}$ measures the electrical polarization response of the medium.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, charge-motion, acceleration]
- **Source:** lesson-traps

**Front:** **JEE Trap:** A student states that an electron moving through a wire at a steady drift velocity emits electromagnetic waves. Is this statement correct?

**Hint:** Check the source condition for electromagnetic radiation.

**Solution:**
**Answer:** **Incorrect.** Steady drift velocity does not produce electromagnetic waves.
1. Uniform motion only produces static or steady magnetic fields around the wire.
2. Radiating electromagnetic waves requires **acceleration** (changing velocity or oscillation).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-synthesis, speed-ratio, refractive-index]
- **Source:** lesson-speed

**Front:** If the relative permittivity of a medium is $\varepsilon_r = 9$ and relative permeability is $\mu_r = 1$, by what factor is the speed of light reduced in this medium compared to vacuum?

**Hint:** Use $v = \frac{c}{\sqrt{\mu_r \varepsilon_r}}$.

**Solution:**
**Answer:** The speed is reduced by a factor of **$3$** (i.e., $v = \frac{c}{3}$).
1. Formula: $v = \frac{c}{\sqrt{\mu_r \varepsilon_r}}$.
2. Substitute $\mu_r = 1$ and $\varepsilon_r = 9$: $\sqrt{1 \times 9} = 3$.
3. Therefore, $v = \frac{c}{3}$, so the speed is one-third of the vacuum speed $c$.
