---
deckId: "jee-physics-gravitation-acceleration-due-to-gravity-and-variations-deck-01"
lessonId: "jee-physics-gravitation-acceleration-due-to-gravity-and-variations"
title: "Acceleration Due to Gravity and Its Variations Deck 1"
subject: "Physics"
chapter: "Gravitation"
description: "Comprehensive flashcards covering definition, surface formulas, density forms, altitude variations, depth variations, Earth shape, rotation, apparent weight, and weightlessness."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitation, acceleration-due-to-gravity, mass]
- **Source:** lesson-notes

**Front:** What is the fundamental physical distinction between **gravitational mass** ($m_G$) and **inertial mass** ($m_I$) in the context of free fall?

**Hint:** Think about how a body responds to a gravitational pull versus how it resists changes in its state of motion under a force.

**Solution:**
**Answer:**
1. **Gravitational Mass ($m_G$):** The property that determines the magnitude of gravitational force experienced or exerted by a body in a gravitational field ($\vec{F} = m_G \vec{E}$).
2. **Inertial Mass ($m_I$):** The property that measures a body's resistance to acceleration under any net force by Newton's second law ($\vec{F} = m_I \vec{a}$).
3. **Equivalence:** Experiments confirm $m_I = m_G$, which leads directly to $\vec{g} = \vec{E}$ for freely falling bodies.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [gravitation, surface-gravity, radius]
- **Source:** lesson-notes

**Front:** Write the standard formula for acceleration due to gravity $g$ on the surface of a spherical planet of mass $M_e$ and radius $R_e$.

**Hint:** Apply Newton's Universal Law of Gravitation to a test mass $m$ placed on the planet's surface and equate it to weight $mg$.

**Solution:**
**Answer:**
1. Gravitational force on surface mass $m$: $F = \frac{G M_e m}{R_e^2}$.
2. Equating to weight: $mg = \frac{G M_e m}{R_e^2}$.
3. Dividing both sides by $m$ yields $g = \frac{G M_e}{R_e^2}$.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gravitation, density, surface-gravity]
- **Source:** lesson-notes

**Front:** Express the surface acceleration due to gravity $g$ in terms of the planet's radius $R_e$, mean density $\rho$, and gravitational constant $G$.

**Hint:** Substitute the mass $M_e$ of a uniform sphere in terms of its volume and mean density into the surface gravity formula.

**Solution:**
**Answer:**
1. Mass of a uniform sphere of density $\rho$: $M_e = \frac{4}{3} \pi R_e^3 \rho$.
2. Substitute into surface gravity $g = \frac{G M_e}{R_e^2}$:
   $$g = \frac{G \left(\frac{4}{3} \pi R_e^3 \rho\right)}{R_e^2}$$
3. Simplify to get $g = \frac{4}{3} \pi G R_e \rho$.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gravitation, altitude, binomial-approximation]
- **Source:** lesson-notes

**Front:** Derive the approximate formula for acceleration due to gravity $g_h$ at a small height $h$ ($h \ll R_e$) above Earth's surface.

**Hint:** Start with the exact altitude equation $g_h = \frac{GM_e}{(R_e+h)^2}$, factor out $R_e$, and apply the binomial expansion $(1+x)^{-n} \approx 1 - nx$.

**Solution:**
**Answer:**
1. Exact formula: $g_h = \frac{G M_e}{(R_e + h)^2} = \frac{G M_e}{R_e^2 (1 + h/R_e)^2} = g \left(1 + \frac{h}{R_e}\right)^{-2}$.
2. Since $h \ll R_e$, apply binomial expansion $(1 + x)^{-2} \approx 1 - 2x$:
   $$g_h \approx g \left(1 - \frac{2h}{R_e}\right)$$
3. The decrease is $\Delta g = \frac{2gh}{R_e}$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gravitation, altitude, percentage]
- **Source:** lesson-notes

**Front:** If a satellite orbits at a small height $h$ ($h \ll R_e$) above Earth's surface, what is the exact algebraic formula for its **percentage decrease** in $g$?

**Hint:** Use the fractional change definition $\frac{g - g_h}{g} \times 100\%$ with the small-height approximation for $g_h$.

**Solution:**
**Answer:**
1. Small-height approximation: $g_h \approx g \left(1 - \frac{2h}{R_e}\right)$.
2. Difference from surface gravity: $g - g_h \approx \frac{2gh}{R_e}$.
3. Percentage decrease: $\frac{g - g_h}{g} \times 100\% = \frac{2h}{R_e} \times 100\%$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gravitation, depth, uniform-density]
- **Source:** lesson-notes

**Front:** Derive the expression for acceleration due to gravity $g_d$ at a depth $d$ below Earth's surface assuming uniform density $\rho$.

**Hint:** Explain why the outer shell of thickness $d$ exerts zero net force and apply the density formula to the inner sphere of radius $R_e - d$.

**Solution:**
**Answer:**
1. At depth $d$, the outer spherical shell surrounds you and exerts zero net gravitational force.
2. Only the inner core of radius $(R_e - d)$ pulls you: $M' = \frac{4}{3} \pi (R_e - d)^3 \rho$.
3. Gravity $g_d = \frac{G M'}{(R_e - d)^2} = \frac{4}{3} \pi G (R_e - d) \rho = g \left(1 - \frac{d}{R_e}\right)$.

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [gravitation, depth, centre-of-earth]
- **Source:** lesson-notes

**Front:** What is the value of acceleration due to gravity $g$ and the apparent weight of a body at the exact **centre of the Earth** ($d = R_e$)?

**Hint:** Substitute $d = R_e$ into the depth variation formula $g_d = g(1 - d/R_e)$.

**Solution:**
**Answer:**
1. Substitute $d = R_e$ into $g_d = g \left(1 - \frac{d}{R_e}\right)$:
   $$g_{\text{centre}} = g \left(1 - \frac{R_e}{R_e}\right) = 0$$
2. Since mass $m$ is non-zero, apparent weight $W = mg_{\text{centre}} = 0\text{ N}$.
3. The body is in a state of complete gravitational balance at the centre.

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [gravitation, altitude, depth, rate-of-change]
- **Source:** lesson-notes

**Front:** For small distances ($h = d \ll R_e$), how do the rates of decrease of $g$ with altitude versus depth compare?

**Hint:** Write down $\Delta g$ for altitude ($\frac{2gh}{R_e}$) and depth ($\frac{gd}{R_e}$) and take their ratio when $h = d$.

**Solution:**
**Answer:**
1. Altitude decrease for small $h$: $\Delta g_{\text{alt}} = \frac{2gh}{R_e}$.
2. Depth decrease for depth $d$: $\Delta g_{\text{depth}} = \frac{gd}{R_e}$.
3. For $h = d$, $\Delta g_{\text{alt}} = 2 \Delta g_{\text{depth}}$, meaning $g$ decreases twice as fast with height as it does with depth.

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [gravitation, profile, distance-from-centre]
- **Source:** lesson-notes
- **Asset:** assets/earth-gravity-prem.webp

**Front:** Describe qualitatively how the acceleration due to gravity $g'$ varies with distance $r$ from the centre of an idealized uniform Earth both **inside** ($r \le R_e$) and **outside** ($r > R_e$).

**Hint:** Refer to the linear proportionality inside the planet and the inverse-square law outside.

**Solution:**
**Answer:**
1. **Inside ($r \le R_e$):** $g' = \frac{4}{3} \pi G r \rho$, so $g' \propto r$ (linear increase from $0$ at the centre to $g$ at the surface).
2. **Outside ($r > R_e$):** $g' = \frac{G M_e}{r^2}$, so $g' \propto \frac{1}{r^2}$ (inverse-square decrease toward zero in deep space).
3. Maximum value of $g'$ occurs precisely at the surface ($r = R_e$).

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [gravitation, earth-shape, poles, equator]
- **Source:** lesson-notes

**Front:** Why is the acceleration due to gravity at the geographic poles ($g_{\text{pole}}$) greater than at the equator ($g_{\text{equator}}$) due to the **shape** of the Earth alone?

**Hint:** Consider the equatorial bulge and polar flattening in relation to the inverse-square distance formula $g = \frac{GM_e}{R^2}$.

**Solution:**
**Answer:**
1. Earth is an oblate spheroid; its equatorial radius is about $21\text{ km}$ larger than its polar radius ($R_{\text{eq}} > R_{\text{pole}}$).
2. Since $g = \frac{GM_e}{R^2}$, a smaller radius at the poles yields a stronger gravitational pull.
3. Therefore, shape alone makes $g_{\text{pole}} > g_{\text{equator}}$.

## Card 11
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [gravitation, rotation, latitude, effective-gravity]
- **Source:** lesson-notes

**Front:** Write the general formula for effective acceleration due to gravity $g'$ at latitude $\theta$ on a rotating Earth with angular speed $\omega$ and radius $R_e$.

**Hint:** Combine true gravity directed toward the centre and centrifugal acceleration $R_e\omega^2\cos\theta$ directed outward perpendicular to the rotation axis using vector subtraction or the law of cosines.

**Solution:**
**Answer:**
1. Gravitational pull is $g$ toward centre; centrifugal acceleration is $R_e \omega^2 \cos\theta$ outward from the axis.
2. The angle between them is $180^\circ - \theta$.
3. Resultant formula:
   $$g' = g \left[1 + \left(\frac{R_e \omega^2}{g}\right)^2 \cos^2\theta - \frac{2 R_e \omega^2}{g} \cos^2\theta\right]^{1/2}$$

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gravitation, rotation, equator, poles]
- **Source:** lesson-notes

**Front:** What are the simplified expressions for effective gravity $g'$ at (a) the equator and (b) the poles due to Earth's rotation?

**Hint:** Evaluate the latitude formula at $\theta = 0^\circ$ (equator) and $\theta = 90^\circ$ (poles).

**Solution:**
**Answer:**
1. **At Equator ($\theta = 0^\circ, \cos 0^\circ = 1$):**
   $$g_{\text{eq}} = g - R_e \omega^2$$
2. **At Poles ($\theta = 90^\circ, \cos 90^\circ = 0$):**
   $$g_{\text{pole}} = g$$
3. Rotation reduces gravity maximum at the equator and has zero effect at the poles.

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [gravitation, rotation, latitude, common-mistakes]
- **Source:** lesson-notes

**Front:** What is a common mistake when defining the latitude angle $\theta$ in the Earth rotation gravity formula, and how is $\theta$ correctly measured?

**Hint:** Do not confuse latitude with colatitude or polar angle measured from the north axis.

**Solution:**
**Answer:**
1. **Wrong:** Measuring $\theta$ as the angle from the north pole or vertical axis.
2. **Right:** $\theta$ is the **latitude** measured from the equatorial plane ($\theta = 0^\circ$ at the equator, $\theta = 90^\circ$ at the poles).
3. Using colatitude instead of latitude inverts sine and cosine terms for centrifugal components.

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitation, apparent-weight, normal-reaction]
- **Source:** lesson-notes

**Front:** What physical quantity does a weighing machine actually measure when a person stands on it, and how does it relate to apparent weight?

**Hint:** Think about the contact force exerted by the scale platform on your feet.

**Solution:**
**Answer:**
1. A weighing machine measures the **normal reaction force ($N$)** exerted by its platform on the object.
2. **Apparent weight** is defined as equal in magnitude to this normal reaction $N$.
3. Thus, apparent weight equals $mg_{\text{app}}$, which can differ from true gravitational weight $mg$ if the system is accelerating.

## Card 15
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gravitation, weightlessness, satellite, orbital-motion]
- **Source:** lesson-notes

**Front:** Explain why astronauts experience a state of **weightlessness** inside an orbiting satellite even though Earth's gravity is still acting on them at that altitude.

**Hint:** Set up the equation of motion for a body inside a satellite in circular orbit where centripetal acceleration matches local gravity $g_h$.

**Solution:**
**Answer:**
1. True gravitational force at height $h$ is $mg_h = \frac{GMm}{(R_e+h)^2}$.
2. Both the satellite and the astronaut accelerate toward Earth's centre with centripetal acceleration $a = \frac{v_0^2}{r} = g_h$.
3. Normal reaction $N = m(g_h - a) = m(g_h - g_h) = 0$, so the scale reads zero (weightlessness).

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [gravitation, true-weight, apparent-weight, satellite]
- **Source:** lesson-notes

**Front:** Contrast **true gravitational weight** versus **apparent weight** for an object inside a satellite orbiting at height $h$ above Earth.

**Hint:** One depends on distance from Earth's centre while the other depends on local frame acceleration.

**Solution:**
**Answer:**
1. **True Gravitational Weight:** $W_{\text{true}} = \frac{mg}{(1 + h/R_e)^2}$, which is non-zero and accounts for Earth's actual gravitational pull at altitude $h$.
2. **Apparent Weight:** $W_{\text{app}} = m(g_h - a) = 0\text{ N}$ because the spacecraft is in free fall ($a = g_h$).
3. Gravity still holds the satellite in orbit, but the floor exerts no upward normal force on the astronaut.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [gravitation, altitude-formula, common-mistakes]
- **Source:** lesson-notes

**Front:** Why is it a critical error to use the small-height binomial approximation $g_h \approx g\left(1 - \frac{2h}{R_e}\right)$ when calculating $g_h$ at an altitude $h = R_e$?

**Hint:** Test what value the approximation gives at $h = R_e$ compared to the exact inverse-square formula.

**Solution:**
**Answer:**
1. At $h = R_e$, the approximation yields $g_h \approx g(1 - 2) = -g$, which is physically absurd.
2. The binomial expansion is valid **only** when $h \ll R_e$.
3. For large heights ($h \ge R_e$), one must always use the exact formula $g_h = \frac{g}{(1 + h/R_e)^2}$, which correctly gives $g_{R_e} = \frac{g}{4}$.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gravitation, artificial-gravity, rotation, satellite]
- **Source:** lesson-notes

**Front:** How can **artificial gravity** be generated inside a space station or spacecraft that is currently in free-fall weightlessness?

**Hint:** Think about using rotation to simulate a centrifugal body force mimicking Earth's gravity.

**Solution:**
**Answer:**
1. Rotate the space station about its central axis with angular speed $\omega$.
2. The outer hull pushes inward on objects to provide centripetal force, creating an outward centrifugal pseudo-force in the rotating frame.
3. This normal reaction simulates an effective gravity $g_{\text{art}} = R\omega^2$, allowing crew members to walk normally on the inner rim.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [gravitation, centrifugal-force, latitude, vector-diagram]
- **Source:** lesson-notes
- **Asset:** assets/gravity-centrifugal-earth.webp

**Front:** In the vector diagram of forces on a rotating Earth at latitude $\theta$, what are the relative orientations and directions of true gravity $\vec{g}$ and the centrifugal force vector?

**Hint:** True gravity points toward the centre while centrifugal force points outward from the rotation axis.

**Solution:**
**Answer:**
1. **True Gravity ($\vec{g}$):** Directed radially inward along line $OP$ toward the centre of the Earth.
2. **Centrifugal Force ($m\omega^2 R_e \cos\theta$):** Directed perpendicularly outward away from the Earth's north-south axis of rotation.
3. The angle between them is $(180^\circ - \theta)$, leading to the vector parallelogram resultant $g'$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [gravitation, planet-comparison, density, surface-gravity]
- **Source:** lesson-notes

**Front:** Two spherical planets $A$ and $B$ have equal mass. Planet $A$ has radius $R$, while Planet $B$ has radius $2R$. If the surface gravity of Planet $A$ is $g$, what is the surface gravity of Planet $B$?

**Hint:** Use the surface gravity formula in terms of mass and radius: $g = \frac{GM}{R^2}$.

**Solution:**
**Answer:**
1. Surface gravity formula: $g = \frac{GM}{R^2}$.
2. For Planet $A$: $g_A = \frac{GM}{R^2} = g$.
3. For Planet $B$: $g_B = \frac{GM}{(2R)^2} = \frac{GM}{4R^2} = \frac{g_A}{4} = \frac{g}{4}$.
