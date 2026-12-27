---
deckId: "jee-physics-gravitation-escape-speed-deck-01"
lessonId: "jee-physics-gravitation-escape-speed"
title: "Escape Speed Fundamentals and Derivation"
subject: "Physics"
chapter: "Gravitation"
description: "Core definitions, energy conservation derivation, independence of mass and angle, surface vs inner escape speed, and trajectory transitions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [escape-speed, definition, fundamentals]
- **Source:** lesson notes / definition of escape speed

**Front:**
What is the fundamental physical definition of **escape speed** ($v_e$) from a planet's surface?

**Hint:**
Think about what happens to the gravitational potential energy and distance as a body leaves the planet.

**Solution:**
**Answer:**
1. Escape speed is the minimum initial speed required for a body to break completely free from a planet's gravitational field.
2. It represents the threshold speed needed to coast out to infinite distance ($r \to \infty$) where the gravitational pull vanishes.
3. At this exact threshold, the body reaches infinity with zero residual kinetic energy ($v_f \to 0$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [escape-speed, formula, surface-gravity]
- **Source:** lesson notes / escape speed formula

**Front:**
State the standard formula for the escape speed $v_e$ of a body from the surface of a planet of mass $M_e$ and radius $R$.

**Hint:**
Use conservation of mechanical energy between the surface ($r = R$) and infinity ($r \to \infty$).

**Solution:**
**Answer:**
1. Equate initial kinetic and gravitational potential energy to zero at infinity: $\frac{1}{2}m_0 v_e^2 - \frac{GM_e m_0}{R} = 0$.
2. Cancel the mass of the body $m_0$ from both sides.
3. Solve for $v_e$ to obtain the formula: \(v_e = \sqrt{\frac{2GM_e}{R}}\).

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [escape-speed, derivation, energy-conservation]
- **Source:** lesson notes / derivation steps

**Front:**
Outline the step-by-step energy conservation principle used to derive the escape speed formula from a planet's surface.

**Hint:**
Write down the total mechanical energy $E_i$ at $r = R$ and $E_f$ at $r \to \infty$.

**Solution:**
**Answer:**
1. Initial mechanical energy at surface ($r = R$): \(K_i + U_i = \frac{1}{2}m_0 v^2 - \frac{GM_e m_0}{R}\).
2. Final mechanical energy at infinity ($r \to \infty$): \(K_f + U_f = 0 + 0 = 0\).
3. Apply conservation of mechanical energy ($E_i = E_f$): \(\frac{1}{2}m_0 v^2 = \frac{GM_e m_0}{R}\), which yields \(v_e = \sqrt{\frac{2GM_e}{R}}\).

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [escape-speed, earth-value, numerical]
- **Source:** lesson notes / Earth numerical escape speed

**Front:**
What is the numerical value of the escape speed from Earth's surface, and what assumptions underlie this standard value?

**Hint:**
Substitute standard gravitational constant $G$, Earth mass $M_e$, and Earth radius $R$ into \(v_e = \sqrt{\frac{2GM_e}{R}}\).

**Solution:**
**Answer:**
1. Substituting $G \approx 6.67 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$, $M_e \approx 6 \times 10^{24}\text{ kg}$, and $R \approx 6400\text{ km}$.
2. The calculated numerical value is approximately \(11.2\text{ km/s}\).
3. This assumes launch from Earth's surface and ignores atmospheric drag and rotation of Earth.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [escape-speed, orbital-speed, comparison]
- **Source:** lesson notes / orbital vs escape speed relationship

**Front:**
What is the exact mathematical relationship between the escape speed $v_e$ from a planet's surface and the orbital speed $v_o$ of a satellite revolving in a circular orbit just above the planet's surface?

**Hint:**
Write down $v_o = \sqrt{\frac{GM}{R}}$ and compare it with $v_e = \sqrt{\frac{2GM}{R}}$.

**Solution:**
**Answer:**
1. Orbital speed for a low-Earth orbit is \(v_o = \sqrt{\frac{GM}{R}}\).
2. Escape speed from the surface is \(v_e = \sqrt{\frac{2GM}{R}}\).
3. Therefore, escape speed is exactly \(\sqrt{2}\) times the low-orbit speed: \(v_e = \sqrt{2}\, v_o\).

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [escape-speed, common-mistakes, mass-independence]
- **Source:** lesson notes / Common Mistakes and JEE Traps

**Front:**
A heavy rocket of mass $5000\text{ kg}$ and a lightweight probe of mass $500\text{ kg}$ are launched from Earth's surface. Which one requires a higher escape speed?

**Hint:**
Look at how mass $m_0$ appears in the energy conservation equation \(\frac{1}{2}m_0 v^2 = \frac{GM_e m_0}{R}\).

**Solution:**
**Answer:**
1. Both require the exact same escape speed (\(11.2\text{ km/s}\)).
2. The mass of the projected body ($m_0$) cancels out completely during the derivation.
3. Heavier objects require more kinetic energy (\(K = \frac{1}{2}mv^2\)), but their required *speed* is identical.

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [escape-speed, angle-independence, traps]
- **Source:** lesson notes / Common Mistakes and JEE Traps

**Front:**
Does launching a spacecraft at an angle of $45^\circ$ to the vertical change the escape speed required compared to vertical launch? Explain.

**Hint:**
Is mechanical energy conservation a vector or a scalar relation?

**Solution:**
**Answer:**
1. No, the required escape speed is completely independent of the launch angle.
2. Mechanical energy is a scalar quantity, depending only on the initial magnitude of velocity $v$, not its direction.
3. Any direction that avoids colliding with the planet requires the exact same magnitude \(v_e = \sqrt{\frac{2GM_e}{R}}\).

---

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [escape-speed, trajectories, diagram, newton-cannon]
- **Source:** lesson notes / Newton's cannonball diagram

**Asset:** assets/newton-cannon.webp

**Front:**
Referring to Newton's cannonball thought experiment diagram, describe how increasing the initial launch speed of a projectile transitions its trajectory from sub-orbital to escape.

**Hint:**
Trace the progression from falling back to Earth to circular, elliptical, and finally open trajectories.

**Solution:**
**Answer:**
1. Low initial speeds result in parabolic arcs that intersect Earth's surface (falling back).
2. At orbital speed, the curve matches Earth's curvature, creating a closed circular or elliptical orbit.
3. When the launch speed reaches the threshold escape speed ($11.2\text{ km/s}$), the trajectory opens into a parabola or hyperbola that never intersects Earth again.

---

## Card 9
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [escape-speed, inner-earth, potential-energy]
- **Source:** lesson notes / Example 1 (Escaping from Inside Earth)

**Front:**
Why can you **not** use the standard potential energy formula $U = -\frac{GMm}{R}$ when calculating the escape speed of a particle located *inside* a solid planet at distance $r < R$?

**Hint:**
Consider what portion of the planet's mass contributes to gravitational attraction when you are inside a solid sphere.

**Solution:**
**Answer:**
1. The formula $U = -\frac{GMm}{R}$ assumes the test mass is outside or on the surface of a spherically symmetric mass distribution.
2. Inside a uniform solid sphere ($r < R$), the gravitational potential is given by \(V(r) = -\frac{GM_e}{2R^3}(3R^2 - r^2)\).
3. Shell theorem implies only the enclosed mass contributes to the internal potential field, changing the potential energy expression.

---

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [escape-speed, groove, internal-potential, formula]
- **Source:** lesson notes / Example 1 derivation

**Front:**
State the formula for the escape speed $v_e$ of a particle placed inside a uniform solid Earth of mass $M_e$ and radius $R$ at a distance of $r = \frac{R}{2}$ from the centre.

**Hint:**
Evaluate $U_i = m_0 V(r)$ at $r = \frac{R}{2}$ and equate $\frac{1}{2}m_0 v^2 + U_i = 0$.

**Solution:**
**Answer:**
1. At $r = \frac{R}{2}$, potential energy is \(U_i = -\frac{11GM_e m_0}{8R}\).
2. Energy conservation \(\frac{1}{2}m_0 v^2 = \frac{11GM_e m_0}{8R}\) gives \(v^2 = \frac{11GM_e}{4R}\).
3. Therefore, the escape speed is \(v_e = \sqrt{\frac{11GM_e}{4R}}\).

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [escape-speed, derivation, internal-groove]
- **Source:** lesson notes / Example 1 steps

**Front:**
Derive the escape speed from a groove at $r = \frac{R}{2}$ inside Earth starting from the internal gravitational potential energy formula.

**Hint:**
Substitute $r = \frac{R}{2}$ into \(U = -\frac{GM_e m_0}{2R^3}(3R^2 - r^2)\) and set kinetic energy equal to $-U_i$.

**Solution:**
**Answer:**
1. Substitute $r = \frac{R}{2}$ into internal potential: \(3R^2 - \left(\frac{R}{2}\right)^2 = \frac{11R^2}{4}\).
2. Thus \(U_i = -\frac{GM_e m_0}{2R^3}\left(\frac{11R^2}{4}\right) = -\frac{11GM_e m_0}{8R}\).
3. Equating $\frac{1}{2}m_0 v^2 = -U_i$ yields \(v_e = \sqrt{\frac{11GM_e}{4R}}\).

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [escape-speed, comparison, surface-vs-interior]
- **Source:** lesson notes / Quick Check 3 & Example 1

**Front:**
Compare the escape speed from a groove at $r = \frac{R}{2}$ inside Earth with the escape speed from Earth's surface ($v_e = \sqrt{\frac{2GM_e}{R}}$). Which is larger and by what factor?

**Hint:**
Find the ratio \(\frac{\sqrt{11/4}}{\sqrt{2}}\).

**Solution:**
**Answer:**
1. Surface escape speed: \(v_{\text{surface}} = \sqrt{\frac{8GM_e}{4R}}\).
2. Groove escape speed at $r = \frac{R}{2}$: \(v_{\text{groove}} = \sqrt{\frac{11GM_e}{4R}}\).
3. The groove escape speed is larger by a factor of \(\sqrt{\frac{11}{8}}\) because the particle is deeper inside the gravitational potential well.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [escape-speed, jumping, planet-radius, application]
- **Source:** lesson notes / Example 2 (Escaping a Planet by Jumping)

**Front:**
A person can jump to height $h$ on Earth. If a planet has the **same uniform density** $\rho$ as Earth, what condition relates the planet's radius $R_p$ to Earth's radius $R_E$ and jump height $h$ for the person to escape the planet by jumping?

**Hint:**
Equate the person's jump kinetic energy on Earth to the escape energy requirement on the planet, then substitute $M = \frac{4}{3}\pi R^3 \rho$.

**Solution:**
**Answer:**
1. Equating jump energy to escape energy gives \(\frac{M_p}{R_p} = \frac{M_E h}{R_E^2}\).
2. Substituting equal density mass formulas (\(M = \frac{4}{3}\pi R^3 \rho\)) results in \(R_p^2 = R_E h\).
3. Solving for planet radius yields \(R_p = \sqrt{R_E h}\).

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [escape-speed, solar-system, escape-trajectory]
- **Source:** lesson notes / Behavior When Thrown with Escape Speed

**Front:**
If a spacecraft is launched from Earth's surface with exactly Earth's escape speed ($11.2\text{ km/s}$), does it escape the entire Solar System? Explain what happens after it leaves Earth.

**Hint:**
Consider the gravitational influence of the Sun compared to Earth.

**Solution:**
**Answer:**
1. No, it does not escape the Solar System; it only escapes Earth's local gravitational field.
2. Once it moves sufficiently far from Earth, Earth's gravity becomes negligible ($r \to \infty$ relative to Earth).
3. However, the spacecraft remains bound within the Sun's gravitational potential well and enters an independent heliocentric orbit around the Sun.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [escape-speed, diagram, trajectories, asset]
- **Source:** lesson notes / Escape trajectories diagram

**Asset:** assets/escape-trajectories.webp

**Front:**
In standard trajectory diagrams comparing launch velocities (such as trajectory D), what distinguishes an escape trajectory from closed elliptical orbits around Earth?

**Hint:**
Look at whether the trajectory curve ever closes back toward the planet.

**Solution:**
**Answer:**
1. Closed elliptical orbits loop back around Earth, meaning the body remains bound.
2. Trajectory D (launched at $\ge 11.2\text{ km/s}$) follows an open parabolic or hyperbolic path.
3. The body moves indefinitely away from Earth with non-negative mechanical energy, never returning to Earth's surface.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [escape-speed, potential-energy, traps, sign-convention]
- **Source:** lesson notes / Common Mistakes and JEE Traps

**Front:**
A student writes the total mechanical energy of a body on Earth's surface as \(E = \frac{1}{2}m v^2 + \frac{GMm}{R}\) (with a positive potential energy term). Explain why this is a critical sign error.

**Hint:**
Is gravitational potential energy bound (negative) or unbound (positive)?

**Solution:**
**Answer:**
1. Gravitational potential energy for a two-mass system is defined with a negative sign: \(U = -\frac{GMm}{r}\).
2. The negative sign signifies a bound system in a potential well (work must be supplied to pull them apart).
3. Writing it as positive would imply gravity is repulsive and energy increases when particles get closer, violating energy conservation.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [escape-speed, potential-well, analogy]
- **Source:** lesson notes / Introduction analogy

**Front:**
Explain the everyday analogy of rolling a ball out of a deep valley to understand the concept of escape speed.

**Hint:**
What represents the bottom of the valley, the slope, and the flat plain at the top?

**Solution:**
**Answer:**
1. The deep valley represents Earth's attractive gravitational potential well.
2. Rolling the ball up the slope corresponds to doing work against gravity as distance $r$ increases.
3. Giving the ball just enough initial kinetic energy to reach the flat rim at the top (where slope and gravitational pull vanish) corresponds to launching with escape speed.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [escape-speed, acceleration-due-to-gravity, formula]
- **Source:** lesson notes / alternative escape speed formulas

**Front:**
Express the escape speed formula $v_e = \sqrt{\frac{2GM_e}{R}}$ in terms of Earth's surface acceleration due to gravity $g$ and radius $R$.

**Hint:**
Use the relation \(g = \frac{GM_e}{R^2}\) (so \(GM_e = g R^2\)).

**Solution:**
**Answer:**
1. Recall that surface gravity is \(g = \frac{GM_e}{R^2}\), which gives \(GM_e = g R^2\).
2. Substitute $GM_e$ into the escape speed formula: \(v_e = \sqrt{\frac{2(g R^2)}{R}}\).
3. Simplify to obtain the alternate form: \(v_e = \sqrt{2gR}\).

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [escape-speed, planetary-atmosphere, comparison]
- **Source:** lesson notes / Applications of escape speed

**Front:**
Why do giant planets like Jupiter and Saturn retain light gases like hydrogen and helium in their atmospheres, while smaller bodies like the Moon and Mercury have lost them?

**Hint:**
Compare thermal root-mean-square speeds of gas molecules with planetary escape speeds.

**Solution:**
**Answer:**
1. Giant planets have extremely large masses and radii, resulting in very high escape speeds ($v_e \approx 60\text{ km/s}$ for Jupiter).
2. Smaller bodies have low escape speeds ($v_e \approx 2.4\text{ km/s}$ for the Moon).
3. If a planet's escape speed is much greater than the thermal root-mean-square speed of atmospheric gas molecules, the gas cannot escape into space and is retained.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [escape-speed, practice, conceptual-quiz]
- **Source:** lesson notes / Quick Check & Quiz adaptation

**Front:**
A particle is projected from Earth's surface with half of the escape speed ($v = \frac{v_e}{2}$). To what maximum height $h$ above Earth's surface will it rise in terms of Earth's radius $R$?

**Hint:**
Use conservation of mechanical energy between the surface ($r = R$) and maximum height ($r = R + h$).

**Solution:**
**Answer:**
1. Apply energy conservation: \(\frac{1}{2}m_0 \left(\frac{v_e}{2}\right)^2 - \frac{GM_e m_0}{R} = 0 - \frac{GM_e m_0}{R + h}\).
2. Since \(v_e^2 = \frac{2GM_e}{R}\), the initial kinetic energy is \(\frac{1}{2}m_0 \left(\frac{2GM_e}{4R}\right) = \frac{GM_e m_0}{4R}\).
3. Substituting and solving gives \(-\frac{3GM_e m_0}{4R} = -\frac{GM_e m_0}{R + h}\), leading to \(R + h = \frac{4}{3}R \implies h = \frac{R}{3}\).
