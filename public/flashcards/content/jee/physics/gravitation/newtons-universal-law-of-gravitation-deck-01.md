---
deckId: "jee-physics-gravitation-newtons-universal-law-of-gravitation-deck-01"
lessonId: "jee-physics-gravitation-newtons-universal-law-of-gravitation"
title: "Newton's Universal Law of Gravitation Deck 1"
subject: "Physics"
chapter: "Gravitation"
description: "Core definitions, formulas, derivations, applications, comparisons, traps, diagram, and quick quiz on Newton's Law of Gravitation and Superposition."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitation, newton-law, fundamentals]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** What is Newton's Universal Law of Gravitation and how is it mathematically expressed for two point masses $m_1$ and $m_2$ separated by distance $r$?

**Hint:** Think about the attractive force between any two objects in the universe and its dependence on mass and distance.

**Solution:**
**Answer:** Newton's law states that every particle in the universe attracts every other particle with a force proportional to the product of their masses and inversely proportional to the square of the distance between them.
1. Mathematical formula: $F = \frac{G m_1 m_2}{r^2}$.
2. $G$ is the universal gravitational constant.
3. The force acts along the line joining the centers of the two point masses.


## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitation, universal-constant, units]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** What is the physical significance and SI unit of the Universal Gravitational Constant $G$?

**Hint:** Consider what $G$ measures and find its units from $F = G m_1 m_2 / r^2$.

**Solution:**
**Answer:** $G$ is a universal constant representing the gravitational force between two unit masses separated by unit distance.
1. SI unit: $\text{N}\cdot\text{m}^2/\text{kg}^2$ or $\text{m}^3/\text{kg}\cdot\text{s}^2$.
2. Accepted numerical value: $6.67 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$.
3. It is independent of the intervening medium, temperature, or pressure.


## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [gravitation, dimensional-analysis, constants]
- **Source:** newtons-universal-law-of-gravitation.quiz.json

**Front:** Derive the dimensional formula for the universal gravitational constant $G$.

**Hint:** Use the gravitational force equation $F = \frac{G m_1 m_2}{r^2}$ and substitute fundamental dimensions for force, mass, and length.

**Solution:**
**Answer:** The dimensional formula is $[\text{M}^{-1}\text{L}^3\text{T}^{-2}]$.
1. Rearrange $F = \frac{G m_1 m_2}{r^2}$ to get $G = \frac{F r^2}{m_1 m_2}$.
2. Substitute dimensions: $[F] = [\text{M}\text{L}\text{T}^{-2}]$, $[r] = [\text{L}]$, $[m_1] = [m_2] = [\text{M}]$.
3. $[G] = \frac{[\text{M}\text{L}\text{T}^{-2}][\text{L}^2]}{[\text{M}^2]} = [\text{M}^{-1}\text{L}^3\text{T}^{-2}]$.


## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [gravitation, vector-form, force]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** What is the vector form of Newton's Law of Gravitation for mass $m_1$ at position $\vec{r}_1$ and mass $m_2$ at position $\vec{r}_2$?

**Hint:** Include the unit vector along the line of action and ensure the direction correctly indicates attraction.

**Solution:**
**Answer:** The vector force $\vec{F}_{12}$ exerted on $m_1$ by $m_2$ is given by:
1. $\vec{F}_{12} = -\frac{G m_1 m_2}{r^2} \hat{r}_{12}$ where $\vec{r}_{12} = \vec{r}_1 - \vec{r}_2$ and $r = |\vec{r}_1 - \vec{r}_2|$.
2. Alternatively, $\vec{F}_{12} = \frac{G m_1 m_2}{|\vec{r}_1 - \vec{r}_2|^3} (\vec{r}_2 - \vec{r}_1)$.
3. The negative sign indicates an attractive (inward) force directed towards the other mass.


## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gravitation, superposition-principle, net-force]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** How is the Principle of Superposition applied to calculate the net gravitational force on a test mass $m$ due to multiple surrounding masses $m_1, m_2, \dots, m_n$?

**Hint:** Think about vector addition of forces acting independently on the body.

**Solution:**
**Answer:** The net gravitational force is the vector sum of individual gravitational forces exerted by each mass.
1. $\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n$.
2. $\vec{F}_{\text{net}} = \sum_{i=1}^{n} \frac{G m m_i}{r_i^2} \hat{r}_i$.
3. The presence of other bodies does not alter the gravitational force between any two individual masses.


## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gravitation, zero-force-point, equilibrium]
- **Source:** newtons-universal-law-of-gravitation.quiz.json

**Front:** Two stationary particles of masses $M_1$ and $M_2$ are separated by distance $d$. What is the distance $r$ from $M_1$ where a third mass $m$ experiences zero net gravitational force?

**Hint:** Equate the magnitude of gravitational pull from $M_1$ and $M_2$ on the intermediate mass $m$.

**Solution:**
**Answer:** The distance $r$ from $M_1$ is given by $r = \frac{d \sqrt{M_1}}{\sqrt{M_1} + \sqrt{M_2}}$.
1. Equate opposing forces: $\frac{G M_1 m}{r^2} = \frac{G M_2 m}{(d - r)^2}$.
2. Take square roots: $\frac{\sqrt{M_1}}{r} = \frac{\sqrt{M_2}}{d - r}$.
3. Solve for $r$ to obtain the formula.


## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [gravitation, circular-motion, equilateral-triangle]
- **Source:** newtons-universal-law-of-gravitation.quiz.json

**Front:** Three identical particles of mass $m$ move in a circle of radius $r$ under their mutual gravitational attraction while maintaining an equilateral triangle of side $a$. What is their orbital speed $v$?

**Hint:** Find the net force on one particle due to the other two and equate it to $\frac{m v^2}{r}$.

**Solution:**
**Answer:** The orbital speed is $v = \sqrt{\frac{\sqrt{3} G m}{a}}$.
1. Net force on one particle: $F_{\text{net}} = 2 \left(\frac{G m^2}{a^2}\right) \cos 30^\circ = \frac{\sqrt{3} G m^2}{a^2}$.
2. Radius of circular orbit: $r = \frac{a}{\sqrt{3}}$.
3. Equate $\frac{m v^2}{r} = \frac{\sqrt{3} G m^2}{a^2}$ and solve for $v$.


## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [gravitation, continuous-mass-distribution, rod]
- **Source:** newtons-universal-law-of-gravitation.quiz.json

**Front:** What is the gravitational force between a point mass $m$ and a uniform rod of mass $M$ and length $l$ placed along its axis at a distance $a$ from the nearest end?

**Hint:** Integrate differential force $dF = \frac{G m (dM)}{(x+a)^2}$ along the length of the rod.

**Solution:**
**Answer:** $F = \frac{G M m}{a(l + a)}$.
1. Mass element $dM = \frac{M}{l} dx$ at distance $x$ from the near end.
2. Integrate $F = \int_0^l \frac{G m (M/l) dx}{(x+a)^2}$.
3. Evaluating yields $\frac{G M m}{l} \left[ -\frac{1}{x+a} \right]_0^l = \frac{G M m}{a(l+a)}$.


## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gravitation, shell-theorem, spherical-symmetry]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** State the gravitational shell theorem regarding the force exerted by a uniform hollow spherical shell of mass $M$ on an external point mass $m$ at distance $r$ from its center ($r > R$).

**Hint:** Treat the entire mass of the shell as concentrated at a single point.

**Solution:**
**Answer:** For an external point mass ($r > R$), a uniform spherical shell behaves as if all its mass is concentrated at its center.
1. Gravitational force: $F = \frac{G M m}{r^2}$.
2. This allows spherical planets and stars to be treated as point masses in celestial mechanics when calculating external orbits.
3. Derived using integration over spherical surface elements.


## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [gravitation, shell-theorem, interior-force]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** What is the gravitational force exerted by a uniform spherical shell of mass $M$ and radius $R$ on a point mass $m$ placed inside the shell ($r < R$)?

**Hint:** Consider the cancellation of gravitational pulls from opposite surface areas subtending equal solid angles.

**Solution:**
**Answer:** The net gravitational force on any mass placed inside a uniform spherical shell is exactly zero.
1. $F_{\text{net}} = 0$ for all points where $r < R$.
2. Opposing surface elements exert equal and opposite gravitational forces that cancel out completely.
3. This is analogous to electrostatic shielding inside a charged conducting shell.


## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [gravitation, kepler-laws, planetary-motion]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** How does Newton's Law of Gravitation explain Kepler's Third Law ($T^2 \propto R^3$) for circular planetary orbits around the Sun of mass $M$?

**Hint:** Equate gravitational force to the centripetal force required for circular orbit.

**Solution:**
**Answer:** Equating gravitational force to centripetal force yields Kepler's Third Law.
1. $\frac{G M m}{R^2} = m \omega^2 R = m \left(\frac{2\pi}{T}\right)^2 R$.
2. Simplify to $\frac{G M}{R^2} = \frac{4\pi^2 R}{T^2}$.
3. Rearrange to get $T^2 = \left(\frac{4\pi^2}{G M}\right) R^3$, proving $T^2 \propto R^3$.


## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gravitation, earth-gravity, acceleration-due-to-gravity]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** Express the acceleration due to gravity $g$ at the surface of a planet of mass $M$ and radius $R$ in terms of $G$, $M$, and $R$.

**Hint:** Use Newton's second law and the gravitational force between the planet and an object of mass $m$ on its surface.

**Solution:**
**Answer:** $g = \frac{G M}{R^2}$.
1. Gravitational force on mass $m$: $F = \frac{G M m}{R^2}$.
2. Weight force: $W = mg$.
3. Equating $mg = \frac{G M m}{R^2}$ gives $g = \frac{G M}{R^2}$ independent of the test mass $m$.


## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gravitation, density, variation-of-g]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** How does the expression for surface gravity $g$ change when planet mass $M$ is expressed in terms of uniform density $\rho$ and radius $R$?

**Hint:** Substitute $M = \frac{4}{3}\pi R^3 \rho$ into $g = \frac{G M}{R^2}$.

**Solution:**
**Answer:** $g = \frac{4}{3} \pi G \rho R$.
1. Volume of spherical planet $V = \frac{4}{3}\pi R^3$.
2. Mass $M = \frac{4}{3}\pi R^3 \rho$.
3. Substitute into $g = \frac{G}{R^2} \left(\frac{4}{3}\pi R^3 \rho\right)$ to get $g = \frac{4}{3}\pi G \rho R$.


## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [gravitation, electrostatics, comparison]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** What are two key similarities and two key differences between Newton's Law of Gravitation and Coulomb's Law of Electrostatics?

**Hint:** Compare inverse-square dependence, central nature, and types of forces (attractive vs. repulsive).

**Solution:**
**Answer:** 
1. Similarities: Both follow an inverse-square distance dependence ($1/r^2$) and both are central forces acting along the line joining centers.
2. Differences: Gravitational force is always attractive, whereas electrostatic force can be either attractive or repulsive.
3. Gravitational force is extremely weak compared to electrostatic force for fundamental particles.


## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [gravitation, medium-independence, shielding]
- **Source:** newtons-universal-law-of-gravitation.quiz.json

**Front:** Does the gravitational force between two masses depend on the medium placed between them? Explain.

**Hint:** Think about whether placing water, lead, or a vacuum between two masses changes their gravitational attraction.

**Solution:**
**Answer:** No, gravitational force is completely independent of the intervening medium.
1. Unlike electrostatic force (which depends on permittivity $\epsilon$ of the medium), gravitational force has no screening or medium-dependent factor.
2. The force formula $F = \frac{G m_1 m_2}{r^2}$ remains unchanged regardless of surrounding matter.


## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [gravitation, common-mistakes, point-mass-approximation]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** **Trap:** Can Newton's law of gravitation $F = \frac{G m_1 m_2}{r^2}$ be applied directly to two large extended bodies of arbitrary shape with distance $r$ measured between their nearest points? Why is this a trap?

**Hint:** Consider whether extended bodies act as point masses and where $r$ must be measured from.

**Solution:**
**Answer:** No! $r$ must be measured between their centers of mass (for spherically symmetric bodies), not their nearest or farthest surfaces.
1. For arbitrary extended shapes, simple distance between surfaces fails.
2. Integration over mass elements or the center-of-mass approximation is required unless both bodies can be treated as point masses ($r \gg \text{dimensions}$).


## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [gravitation, action-reaction, newton-laws]
- **Source:** newtons-universal-law-of-gravitation.md

**Front:** **Trap:** Earth exerts a gravitational force $F$ on an orbiting satellite. Does the satellite exert a smaller, equal, or larger gravitational force on Earth? Explain.

**Hint:** Recall Newton's Third Law of motion for gravitational interaction pairs.

**Solution:**
**Answer:** Equal in magnitude! The satellite exerts an exactly equal and opposite force $F$ on Earth.
1. Gravitational forces form an action-reaction pair.
2. Although the force is equal, Earth's acceleration is negligibly small ($a_E = F/M_E$) due to its enormous mass, whereas the satellite's acceleration is large ($a_s = F/m_s$).


## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [gravitation, force-vectors, superposition-diagram]
- **Source:** newtons-universal-law-of-gravitation.md
- **Asset:** content/jee/physics/newtons-laws-of-motion-and-friction/assets/universal-gravitation.webp

**Front:** Describe the vector orientation and direction of forces when two point masses $m_1$ and $m_2$ are placed at distance $r$ apart, as shown in the lesson diagram.

**Hint:** Look at the line joining their centers and the direction of mutual attraction.

**Solution:**
**Answer:** 
1. The force vectors act directly along the straight line joining the centers of $m_1$ and $m_2$.
2. They point toward each other, representing mutual attraction.
3. The magnitudes of the two forces are equal ($\vec{F}_{12} = -\vec{F}_{21}$).


## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [gravitation, self-test, mcq-review]
- **Source:** newtons-universal-law-of-gravitation.quiz.json

**Front:** If the distance between two point masses is doubled while their masses remain unchanged, what happens to the gravitational force between them?

**Hint:** Examine the $1/r^2$ dependence in Newton's Law of Gravitation.

**Solution:**
**Answer:** The gravitational force decreases to one-fourth ($\frac{1}{4}$) of its original value.
1. Formula: $F \propto \frac{1}{r^2}$.
2. If $r$ becomes $2r$, then $F' = \frac{G m_1 m_2}{(2r)^2} = \frac{1}{4} \frac{G m_1 m_2}{r^2} = \frac{F}{4}$.


## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [gravitation, self-test, review]
- **Source:** newtons-universal-law-of-gravitation.quiz.json

**Front:** A spherical planet has mass $M$ and radius $R$. If both its mass and radius are doubled, how does the acceleration due to gravity $g'$ at its surface compare to the original $g$?

**Hint:** Use $g = \frac{G M}{R^2}$ and substitute $M' = 2M$ and $R' = 2R$.

**Solution:**
**Answer:** The new surface gravity $g'$ becomes half ($g/2$) of the original value $g$.
1. Original gravity: $g = \frac{G M}{R^2}$.
2. New gravity: $g' = \frac{G (2M)}{(2R)^2} = \frac{2 G M}{4 R^2} = \frac{1}{2} \left(\frac{G M}{R^2}\right) = \frac{g}{2}$.
