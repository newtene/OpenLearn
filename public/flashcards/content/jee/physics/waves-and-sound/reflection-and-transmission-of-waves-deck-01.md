---
deckId: "jee-physics-waves-and-sound-reflection-and-transmission-of-waves-deck-01"
lessonId: "jee-physics-waves-and-sound-reflection-and-transmission-of-waves"
title: "Reflection and Transmission of Waves: Fundamentals and Boundary Conditions"
subject: "Physics"
chapter: "Waves and Sound"
description: "Core definitions, boundary types, fixed vs free end reflection, and wave behavior at media junctions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reflection, transmission, wave-basics]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** What fundamentally happens to a wave when it encounters a boundary between two different media, such as a string meeting a bridge or sound hitting a wall?
**Hint:** Think about whether the wave completely disappears or splits into multiple components.
**Solution:**
**Answer:** Part of the wave energy bounces backward (**reflection**), and if the second medium can support wave propagation, part of it continues forward into the new medium (**transmission**).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [fixed-end, reflection, phase-change]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** What is the physical nature of a fixed-end boundary on a taut string, and how does it affect a reflected wave pulse?
**Hint:** Consider whether the endpoint of the string is allowed to move transversely.
**Solution:**
**Answer:** A fixed end is rigidly clamped and cannot move. The wall exerts an equal and opposite reaction force, causing the reflected wave to undergo a phase inversion of $180^\circ$ ($\pi$ radians).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [free-end, reflection, phase-change]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** What constitutes a free (loose) end boundary for a transverse wave on a string, and what is the phase change upon reflection?
**Hint:** Think of a ring sliding frictionlessly on a vertical rod.
**Solution:**
**Answer:** A free end is completely unconstrained to move transversely. The endpoint overshoots and whips back in the same orientation, resulting in **no phase change** ($\Delta\phi = 0$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [string-speed, tension, mass-density]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** Write the formula relating the speed $v$ of a transverse wave on a taut string to its tension $T$ and linear mass density $\mu$.
**Hint:** Speed increases with pulling force and decreases with heavier strings.
**Solution:**
**Answer:** 
$$v = \sqrt{\frac{T}{\mu}}$$
where $T$ is the string tension and $\mu$ is the mass per unit length.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reflected-amplitude, boundary-conditions, wave-speed]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** State the formula for the reflected amplitude $A_r$ of a wave traveling from Medium 1 ($v_1$) into Medium 2 ($v_2$).
**Hint:** It depends on the difference in wave speeds divided by their sum, multiplied by the incident amplitude $A_i$.
**Solution:**
**Answer:** 
$$A_r = \left(\frac{v_2 - v_1}{v_1 + v_2}\right) A_i$$
where $v_1$ is the speed in the incident medium and $v_2$ is the speed in the second medium.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transmitted-amplitude, boundary-conditions, wave-speed]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** State the formula for the transmitted amplitude $A_t$ when an incident wave of amplitude $A_i$ crosses from Medium 1 ($v_1$) into Medium 2 ($v_2$).
**Hint:** The numerator contains twice the speed of the second medium.
**Solution:**
**Answer:** 
$$A_t = \left(\frac{2v_2}{v_1 + v_2}\right) A_i$$
where $v_2$ is the wave speed in the transmission medium.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [boundary-continuity, displacement, derivation]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** Starting from the boundary condition that the string cannot tear or snap at $x = 0$, derive the relation between incident ($A_i$), reflected ($A_r$), and transmitted ($A_t$) amplitudes.
**Hint:** Equate the sum of incident and reflected displacements to the transmitted displacement at the junction $x = 0$ for all time $t$.
**Solution:**
**Answer:** 
1. Write the displacement continuity at $x = 0$: $y_i + y_r = y_t$.
2. Substitute the wave equations evaluated at $x = 0$: $A_i \sin(\omega t) + A_r \sin(\omega t) = A_t \sin(\omega t)$.
3. Divide by $\sin(\omega t)$ to obtain:
$$A_i + A_r = A_t$$

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [slope-continuity, boundary-conditions, derivation]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** Using the condition of continuous slope across the junction at $x = 0$, set up the partial derivatives equation that leads to the second boundary amplitude relation.
**Hint:** Equate the spatial derivative of the incoming/reflected waves to the spatial derivative of the transmitted wave at $x = 0$.
**Solution:**
**Answer:** 
1. Enforce slope continuity: $\frac{\partial y_i}{\partial x} + \frac{\partial y_r}{\partial x} = \frac{\partial y_t}{\partial x}$ at $x = 0$.
2. Differentiate the wave forms: $-\frac{A_i \omega}{v_1} \cos(\omega t) + \frac{A_r \omega}{v_1} \cos(\omega t) = -\frac{A_t \omega}{v_2} \cos(\omega t)$.
3. Simplify by dividing by $-\frac{\omega}{v_1}\cos(\omega t)$:
$$A_i - A_r = \left(\frac{v_1}{v_2}\right) A_t$$

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [denser-medium, string-speed, linear-mass-density]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** Two strings of different linear mass densities $\mu_1$ and $\mu_2$ (${\mu_2 > \mu_1}$) are joined under identical tension $T$. Which string acts as the denser medium for wave propagation, and why?
**Hint:** Relate linear mass density to wave speed using $v = \sqrt{T/\mu}$.
**Solution:**
**Answer:** 
1. Since $v = \sqrt{T/\mu}$ and tension $T$ is equal, speed is inversely proportional to $\sqrt{\mu}$.
2. Because $\mu_2 > \mu_1$, the wave speed in string 2 is smaller ($v_2 < v_1$).
3. **String 2 is the denser medium** because waves travel slower in it.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [amplitude-calculation, reflection, transmission]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** A wave pulse of amplitude $A_i = 6\text{ cm}$ travels in a light string ($v_1 = 20\text{ m/s}$) toward a heavier string ($v_2 = 10\text{ m/s}$). Calculate the reflected amplitude $A_r$ and transmitted amplitude $A_t$.
**Hint:** Substitute $v_1 = 20$, $v_2 = 10$, and $A_i = 6$ into the speed-ratio amplitude formulas.
**Solution:**
**Answer:** 
1. Reflected amplitude: $A_r = \left(\frac{10 - 20}{20 + 10}\right)(6) = \left(\frac{-10}{30}\right)(6) = -2\text{ cm}$.
2. Transmitted amplitude: $A_t = \left(\frac{2 \times 10}{20 + 10}\right)(6) = \left(\frac{20}{30}\right)(6) = +4\text{ cm}$.
3. Result: $A_r = -2\text{ cm}$ (inverted), $A_t = +4\text{ cm}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-equation, reflected-wave, transmitted-wave]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** An incident wave $y_i = 0.04 \sin\left[100\left(t - \frac{x}{40}\right)\right]\text{ m}$ hits a boundary at $x = 0$ where the wave speed becomes $v_2 = 60\text{ m/s}$. Write the equation for the reflected wave $y_r(x, t)$.
**Hint:** Remember that the reflected wave travels in the opposite direction ($-x$-axis), so the sign between $t$ and $x/v_1$ is positive.
**Solution:**
**Answer:** 
1. From $y_i$, $A_i = 0.04\text{ m}$, $\omega = 100\text{ rad/s}$, and $v_1 = 40\text{ m/s}$.
2. Calculate $A_r = \left(\frac{60 - 40}{40 + 60}\right)(0.04) = 0.008\text{ m}$.
3. Reflected wave equation:
$$y_r(x, t) = 0.008 \sin\left[100\left(t + \frac{x}{40}\right)\right]\text{ m}$$

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wave-equation, transmitted-wave, boundary]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** Using the same incident wave $y_i = 0.04 \sin\left[100\left(t - \frac{x}{40}\right)\right]\text{ m}$ and transmission speed $v_2 = 60\text{ m/s}$ from Card 11, write the equation for the transmitted wave $y_t(x, t)$.
**Hint:** Frequency $\omega$ and direction remain unchanged, but amplitude and wave speed change.
**Solution:**
**Answer:** 
1. Calculate transmitted amplitude: $A_t = \left(\frac{2 \times 60}{40 + 60}\right)(0.04) = 0.048\text{ m}$.
2. Transmitted wave travels forward in Medium 2 with speed $v_2 = 60\text{ m/s}$.
3. Transmitted wave equation:
$$y_t(x, t) = 0.048 \sin\left[100\left(t - \frac{x}{60}\right)\right]\text{ m}$$

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [properties, reflection, transmission, frequency]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** During reflection and transmission of a mechanical wave at a boundary, which key wave property remains **completely unchanged** across both processes?
**Hint:** Think about what drives the boundary oscillation from the source.
**Solution:**
**Answer:** 
Frequency ($f$), time period ($T$), and angular frequency ($\omega$) remain **completely unchanged** because the boundary oscillates at the exact rate driven by the incident wave.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [wavelength, wave-speed, transmission]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** How do wave speed $v$ and wavelength $\lambda$ behave when a wave passes from a rarer medium into a denser medium ($v_2 < v_1$)?
**Hint:** Use $v = f\lambda$ with constant frequency $f$.
**Solution:**
**Answer:** 
Both wave speed $v$ and wavelength $\lambda$ **decrease** proportionally in the denser medium since $\frac{\lambda_2}{\lambda_1} = \frac{v_2}{v_1} < 1$ while frequency $f$ remains constant.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [amplitude-trap, rarer-medium, energy-conservation]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** **JEE Trap:** Why is it physically possible for the transmitted amplitude $A_t$ to be strictly greater than the incident amplitude $A_i$ when a wave enters a rarer medium ($v_2 > v_1$), without violating energy conservation?
**Hint:** Look at the formula $\frac{2v_2}{v_1 + v_2}$ when $v_2 > v_1$, and consider how energy flux depends on wave speed and impedance.
**Solution:**
**Answer:** 
1. When $v_2 > v_1$, the factor $\frac{2v_2}{v_1 + v_2}$ exceeds $1$, making $A_t > A_i$.
2. This does not violate energy conservation because energy intensity depends on medium density and wave speed, not amplitude alone.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [frequency-trap, wave-transmission, common-mistake]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** **JEE Trap:** A student claims that when a sound wave passes from air into water, its frequency changes because its speed changes dramatically. Explain why this reasoning is incorrect.
**Hint:** What sets the frequency of a wave propagating across a continuous boundary?
**Solution:**
**Answer:** 
The frequency is determined entirely by the source. The boundary oscillates at the exact frequency of the incident wave, so frequency $f$ **never changes** upon transmission; only speed and wavelength change.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [fixed-end, reflection, phase-inversion, assets]
- **Source:** reflection-and-transmission-of-waves.md
- **Asset:** assets/wave-reflection-fixed-end.webp

**Front:** Describe the visual representation and physical meaning shown in `assets/wave-reflection-fixed-end.webp` regarding transverse wave reflection at a rigid boundary.
**Hint:** Look at the orientation of the pulse before and after hitting the fixed clamp.
**Solution:**
**Answer:** 
The diagram illustrates an upward-displaced incident pulse hitting a rigid fixed wall and reflecting as a downward-displaced pulse, demonstrating the $180^\circ$ ($\pi$ radians) phase inversion.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [free-end, reflection, upright, assets]
- **Source:** reflection-and-transmission-of-waves.md
- **Asset:** assets/wave-reflection-loose-end.webp

**Front:** What key physical feature is illustrated in `assets/wave-reflection-loose-end.webp` when a wave pulse reflects from a free (loose) end?
**Hint:** Check whether the reflected pulse flips upside down or stays upright.
**Solution:**
**Answer:** 
The diagram shows an upward incident pulse reflecting from a frictionless loose end and returning as an upright upward pulse, illustrating zero phase change ($\Delta\phi = 0$).

---

## Card 19
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [transmission, fixed-boundary, partial-reflection, assets]
- **Source:** reflection-and-transmission-of-waves.md
- **Asset:** assets/wave-reflection-transmission-fixed.webp

**Front:** Referring to `assets/wave-reflection-transmission-fixed.webp`, what happens to a wave pulse encountering a junction leading into a denser medium?
**Hint:** Notice which wave is inverted and which wave remains upright.
**Solution:**
**Answer:** 
The diagram shows partial reflection and transmission at a boundary entering a denser medium: the reflected pulse is inverted (flipped upside down), while the transmitted pulse continues forward upright.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, amplitude-ratio, speed-ratio]
- **Source:** reflection-and-transmission-of-waves.md

**Front:** An incident wave strikes a boundary at $x = 0$ with a medium of wave speed $v_2$. If the reflected wave has half the amplitude of the incident wave and is inverted, what is the ratio of the incident speed to the transmission speed, $v_1 / v_2$?
**Hint:** Set $A_r = -\frac{1}{2} A_i$ in the reflection formula and solve for $v_1 / v_2$.
**Solution:**
**Answer:** 
1. Given $A_r = -\frac{1}{2}A_i$, use $A_r = \left(\frac{v_2 - v_1}{v_1 + v_2}\right)A_i$.
2. $-\frac{1}{2} = \frac{v_2 - v_1}{v_1 + v_2} \implies -(v_1 + v_2) = 2(v_2 - v_1)$.
3. Simplifying gives $-v_1 - v_2 = 2v_2 - 2v_1 \implies v_1 = 3v_2$, so $\frac{v_1}{v_2} = 3$.
