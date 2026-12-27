---
deckId: "jee-physics-gravitation-gravitational-potential-and-electrostatics-analogy-deck-01"
lessonId: "jee-physics-gravitation-gravitational-potential-and-electrostatics-analogy"
title: "Gravitational Potential and Electrostatics Analogy Deck 1"
subject: "Physics"
chapter: "Gravitation"
description: "Core definitions, formulas, derivations, applications, comparisons, traps, and diagrams for gravitational potential and electrostatics analogy."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitational-potential, definition, basics]
- **Source:** lesson-notes

**Front:**
Define gravitational potential $V$ at a point in a gravitational field and explain why its value is always negative.

**Hint:**
Think about the reference point (infinity) where potential is zero and whether external work is required to bring a unit mass closer.

**Solution:**
**Answer:**
1. Gravitational potential $V$ is defined as the work done by an external agent in bringing a unit mass ($1\text{ kg}$) slowly from infinity to that point ($V = \frac{W_{\text{ext}}}{m}$).
2. Because gravity is always attractive, gravity pulls an inward-moving mass, so the external agent must exert an outward force to prevent acceleration, doing negative work.
3. Taking $V = 0$ at infinity, the potential everywhere else is negative ($V < 0$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [gravitational-potential, point-mass, formula]
- **Source:** lesson-notes

**Front:**
State the formula for the gravitational potential $V$ due to a point mass $M$ at a radial distance $r$, along with its SI unit and dimensional formula.

**Hint:**
Integrate the gravitational force from $\infty$ to $r$ with a negative sign.

**Solution:**
**Answer:**
1. Formula: $V = -\frac{GM}{r}$
2. SI Unit: $\text{J kg}^{-1}$ (joules per kilogram)
3. Dimensional formula: $[M^0 L^2 T^{-2}]$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gravitational-potential, point-mass, derivation]
- **Source:** lesson-notes

**Front:**
Derive the gravitational potential $V = -\frac{GM}{r}$ due to a point mass $M$ at distance $r$ starting from the integral definition of work.

**Hint:**
Set up the work integral $W = \int_{\infty}^{r} F \, dr$ where $F = \frac{GM}{r^2}$.

**Solution:**
**Answer:**
1. The infinitesimal work done in moving a unit mass through $dr$ towards $M$ is $dW = F \, dr = \frac{GM}{r^2} \, dr$.
2. Integrating from infinity to distance $r$:
   $$W = \int_{\infty}^{r} \frac{GM}{r^2} \, dr = \left[-\frac{GM}{r}\right]_{\infty}^{r} = -\frac{GM}{r}$$
3. Thus, $V = -\frac{GM}{r}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gravitational-potential, ring, formula]
- **Source:** lesson-notes

**Front:**
Write down the formula for the gravitational potential at a point on the axis of a uniform ring of mass $M$ and radius $R$ at distance $x$ from its centre, and specify its value at the centre.

**Hint:**
Use scalar addition since every mass element on the ring is equidistant from the axial point.

**Solution:**
**Answer:**
1. Axial potential at distance $x$:
   $$V = -\frac{GM}{\sqrt{R^2 + x^2}}$$
2. Potential at the centre ($x = 0$):
   $$V_{\text{centre}} = -\frac{GM}{R}$$

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gravitational-potential, ring, derivation]
- **Source:** lesson-notes

**Front:**
Derive the gravitational potential at an axial point $P$ at distance $x$ from the centre of a uniform circular ring of mass $M$ and radius $R$.

**Hint:**
Break the ring into mass elements $m_1, m_2, \dots$ and note that each element is at distance $\sqrt{R^2 + x^2}$ from $P$.

**Solution:**
**Answer:**
1. By the Pythagorean theorem, each mass element $m_i$ on the ring lies at distance $\sqrt{R^2 + x^2}$ from $P$.
2. Since potential is a scalar, sum all elements:
   $$V_P = -\frac{Gm_1}{\sqrt{R^2 + x^2}} - \frac{Gm_2}{\sqrt{R^2 + x^2}} - \dots = -\frac{G}{\sqrt{R^2 + x^2}}(m_1 + m_2 + \dots)$$
3. Substituting $\sum m_i = M$ gives $V_P = -\frac{GM}{\sqrt{R^2 + x^2}}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gravitational-field, potential-gradient, formula]
- **Source:** lesson-notes

**Front:**
State the differential relation between the gravitational field $E$ and gravitational potential $V$ in one dimension and in three dimensions (gradient form).

**Hint:**
The field equals the negative derivative of potential with respect to position.

**Solution:**
**Answer:**
1. One dimension:
   $$E = -\frac{dV}{dr}$$
2. Three dimensions (gradient form):
   $$\vec{E} = -\nabla V = -\left(\frac{\partial V}{\partial x}\hat{i} + \frac{\partial V}{\partial y}\hat{j} + \frac{\partial V}{\partial z}\hat{k}\right)$$

---

## Card 7
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [electrostatics, gravitation, analogy]
- **Source:** lesson-notes

**Front:**
Compare the point formulas for Electric Field / Potential versus Gravitational Field / Potential. How do mass and charge differences affect the signs?

**Hint:**
Replace $kQ$ with $-GM$ for gravitation.

**Solution:**
**Answer:**
1. Electrostatics: $E = \frac{kQ}{r^2}$, $V = \frac{kQ}{r}$ (can be positive or negative depending on charge sign).
2. Gravitation: $g = \frac{GM}{r^2}$, $V_G = -\frac{GM}{r}$ (mass is strictly positive, making gravitational potential always negative).
3. Analogy substitution: Swap $q \leftrightarrow m$ and $k \leftrightarrow -G$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gravitational-potential, spherical-shell, application]
- **Source:** lesson-notes

**Front:**
What are the gravitational field $g$ and gravitational potential $V$ inside ($r < R$) and outside ($r > R$) a thin uniform spherical shell of mass $M$ and radius $R$?

**Hint:**
Inside a shell, the net gravitational field is zero, which means potential is constant.

**Solution:**
**Answer:**
1. Outside ($r > R$): $g = \frac{GM}{r^2}$, $V = -\frac{GM}{r}$ (behaves as point mass).
2. Inside ($r < R$): $g = 0$, $V = -\frac{GM}{R}$ (constant potential equal to surface value).
3. Self-energy of thin shell: $U = -\frac{GM^2}{2R}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gravitational-potential, solid-sphere, application]
- **Source:** lesson-notes

**Front:**
What are the gravitational field $g$ and gravitational potential $V$ inside ($r < R$) and outside ($r > R$) a uniform solid sphere of mass $M$ and radius $R$?

**Hint:**
Inside a solid sphere, field grows linearly with $r$, and potential involves a quadratic expression in $r$.

**Solution:**
**Answer:**
1. Outside ($r > R$): $g = \frac{GM}{r^2}$, $V = -\frac{GM}{r}$.
2. Inside ($r < R$): $g = \frac{GMr}{R^3}$, $V = -\frac{GM}{2R^3}(3R^2 - r^2)$.
3. Centre potential ($r = 0$): $V_{\text{centre}} = -\frac{3GM}{2R}$; Self-energy: $U = -\frac{3GM^2}{5R}$.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [gravitational-potential, traps, common-mistakes]
- **Source:** lesson-notes

**Front:**
Explain the common misconception: "Since the gravitational field inside a hollow spherical shell is zero, the gravitational potential inside the shell must also be zero." Why is this wrong?

**Hint:**
Remember that $g = -\frac{dV}{dr} = 0$ implies $V$ is constant, not necessarily zero.

**Solution:**
**Answer:**
1. Wrong reasoning: Assuming $g = 0$ implies $V = 0$ everywhere inside.
2. Correct reasoning: $g = -\frac{dV}{dr} = 0$ means the derivative of potential is zero, so $V$ is **constant**, not zero.
3. The potential inside a thin shell of radius $R$ is constant at $V = -\frac{GM}{R}$, matching its value at the surface.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [gravitational-potential, minus-sign, traps]
- **Source:** lesson-notes

**Front:**
Why is writing $V = +\frac{GM}{r}$ a serious error in gravitation, unlike its electrostatics counterpart $V = \frac{kQ}{r}$ for a positive charge?

**Hint:**
Consider the attractive nature of gravity and the choice of zero potential at infinity.

**Solution:**
**Answer:**
1. In electrostatics, potential due to a positive charge is positive because work is required to bring a positive test charge closer against repulsion.
2. In gravitation, mass is always positive and gravity is always attractive.
3. Bringing a mass from infinity requires negative work by the external agent, keeping $V = -\frac{GM}{r}$ strictly negative.

---

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [gravitational-field, equipotential-surfaces, diagram]
- **Source:** lesson-notes
- **Asset:** assets/grav-field-equipotentials.webp

**Front:**
Describe the geometric relationship between gravitational field lines and equipotential surfaces around an isolated spherical mass, referencing the provided diagram.

**Hint:**
Field lines point radially inward, and equipotential surfaces form concentric spheres.

**Solution:**
**Answer:**
1. Gravitational field lines point radially inward toward the centre of the mass.
2. Equipotential surfaces form concentric spheres centred at the mass.
3. Field lines are always perpendicular ($\left.90^\circ\right)$ to the equipotential surfaces at every point.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [gravitational-potential, solid-sphere, diagram]
- **Source:** lesson-notes
- **Asset:** assets/gravity-potential-curve.webp

**Front:**
Describe how the gravitational potential varies graphically as a function of radial distance $r$ both inside and outside a uniform solid sphere, based on the lesson diagram.

**Hint:**
At the centre $V$ is most negative ($-\frac{3GM}{2R}$), drops quadratically inside, and follows $-\frac{GM}{r}$ outside.

**Solution:**
**Answer:**
1. At the centre ($r = 0$), $V$ is at its minimum (most negative) value of $-\frac{3GM}{2R}$.
2. Inside the sphere ($r < R$), $V$ varies quadratically, curving smoothly to match the surface value $-\frac{GM}{R}$.
3. Outside the sphere ($r > R$), $V$ increases asymptotically toward zero following $-\frac{GM}{r}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [spherical-cavity, gravitational-field, superposition]
- **Source:** lesson-notes

**Front:**
A uniform solid sphere has a spherical cavity inside it. Explain how negative-density superposition proves that the gravitational field inside the cavity is completely uniform.

**Hint:**
Represent the cavitated sphere as a full solid sphere of density $+\rho$ plus a smaller sphere of density $-\rho$.

**Solution:**
**Answer:**
1. Model the body as a full sphere of density $+\rho$ (centre $O$) and a cavity sphere of density $-\rho$ (centre $C$).
2. The field inside a uniform sphere at position vector $\vec{r}$ from its centre is $\vec{g} = \frac{4}{3}\pi G\rho \, \vec{r}$.
3. Superimposing the two fields at any internal point $P$:
   $$\vec{g} = \frac{4}{3}\pi G\rho \, \overrightarrow{OP} + \frac{4}{3}\pi G\rho \, \overrightarrow{PO} = \frac{4}{3}\pi G\rho \, \overrightarrow{OC}$$
4. Since $\overrightarrow{OC}$ is constant vector, the field inside the cavity is uniform in magnitude and direction.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [earth-tunnel, shm, time-period]
- **Source:** lesson-notes

**Front:**
Show that a particle released in a smooth straight tunnel dug along any chord (or diameter) of a uniform Earth performs Simple Harmonic Motion (SHM) and state its time period $T$.

**Hint:**
Resolve the linear gravitational field component along the tunnel and show $a = -\omega^2 x$.

**Solution:**
**Answer:**
1. Inside a uniform Earth at radial distance $r$, $g = \frac{GM_e r}{R^3}$.
2. The restoring acceleration component along the tunnel at displacement $x$ from the midpoint is:
   $$a = g\sin\theta = \left(\frac{GM_e r}{R^3}\right)\sin\theta = \left(\frac{GM_e}{R^3}\right)x$$
3. Since $a \propto x$, motion is SHM with $\omega = \sqrt{\frac{GM_e}{R^3}}$ and time period:
   $$T = 2\pi\sqrt{\frac{R^3}{GM_e}}$$

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [infinite-line, infinite-sheet, formulas]
- **Source:** lesson-notes

**Front:**
State the gravitational field formulas for (a) an infinite linear mass with linear density $\lambda$, and (b) an infinite uniform sheet of mass with surface density $\sigma$.

**Hint:**
Use Gauss's law analogy for gravitation: $g = 2\pi G \sigma$ for a sheet and $g = \frac{2G\lambda}{r}$ for a line.

**Solution:**
**Answer:**
1. Infinite linear mass ($\lambda$):
   $$g = \frac{2G\lambda}{r}, \quad V_B - V_A = 2G\lambda \ln\left(\frac{r_2}{r_1}\right)$$
2. Infinite sheet of mass ($\sigma$):
   $$g = 2\pi G\sigma$$

---

## Card 17
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [potential-gradient, work-done, derivation]
- **Source:** lesson-notes

**Front:**
Derive the relation $dV = -E \, dr$ for a unit mass moved slowly through an infinitesimal displacement $dr$ in the direction of a gravitational field $E$.

**Hint:**
Equate the force exerted by the external agent to $-E$ and note $dW_{\text{ext}} = F_{\text{ext}} \, dr$.

**Solution:**
**Answer:**
1. Gravitational force on a unit mass is $E$ in the direction of the field.
2. To move it slowly without acceleration, an external agent must apply an equal and opposite force $F_{\text{ext}} = -E$.
3. The work done by the external agent equals the potential change:
   $$dV = F_{\text{ext}} \, dr = -E \, dr \implies E = -\frac{dV}{dr}$$

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [earth-tunnel, chord-tunnel, traps]
- **Source:** lesson-notes

**Front:**
Why do students often mistakenly think that a particle dropped in a shorter chord tunnel through Earth will oscillate with a shorter time period than a diameter tunnel? How is it resolved?

**Hint:**
Both the restoring force and the tunnel length scale with $\sin\theta$.

**Solution:**
**Answer:**
1. Misconception: Shorter chord means shorter path, so it should oscillate faster.
2. Resolution: While the chord length is shorter, the component of gravitational force parallel to the chord is also reduced by factor $\sin\theta$.
3. The ratio of restoring force to displacement remains $\frac{GM_e}{R^3}$, yielding the exact same time period $T = 2\pi\sqrt{\frac{R^3}{GM_e}}$ for every straight tunnel.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [work-done, potential-difference, calculation]
- **Source:** lesson-notes

**Front:**
If the gravitational potential at point $P$ is $-2\text{ J/kg}$ and at point $Q$ is $-4\text{ J/kg}$, find the work done by an external agent in moving a $3\text{ kg}$ mass slowly from $P$ to $Q$.

**Hint:**
Use $W_{\text{ext}} = m(V_Q - V_P)$.

**Solution:**
**Answer:**
1. Formula: $W_{\text{ext}} = m(V_f - V_i) = m(V_Q - V_P)$.
2. Substitute values: $m = 3\text{ kg}$, $V_P = -2$, $V_Q = -4$.
3. Calculation:
   $$W_{\text{ext}} = 3(-4 - (-2)) = 3(-2) = -6\text{ J}$$

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [gravitational-potential, conceptual-quiz, review]
- **Source:** lesson-notes

**Front:**
A uniform solid sphere of mass $M$ and radius $R$ has potential $V_{\text{surface}} = -\frac{GM}{R}$ at its surface. What is the ratio of its potential at the centre to its potential at the surface ($V_{\text{centre}} / V_{\text{surface}}$)?

**Hint:**
Calculate $V_{\text{centre}} = -\frac{3GM}{2R}$ and divide by $V_{\text{surface}}$.

**Solution:**
**Answer:**
1. Surface potential: $V_{\text{surface}} = -\frac{GM}{R}$.
2. Centre potential ($r = 0$): $V_{\text{centre}} = -\frac{3GM}{2R}$.
3. Ratio:
   $$\frac{V_{\text{centre}}}{V_{\text{surface}}} = \frac{-3GM / 2R}{-GM / R} = \frac{3}{2} = 1.5$$
