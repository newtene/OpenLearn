---
deckId: "jee-physics-gravitation-gravitational-field-intensity-deck-01"
lessonId: "jee-physics-gravitation-gravitational-field-intensity"
title: "Gravitational Field Intensity: Core Concepts and Point Masses"
subject: "Physics"
chapter: "Gravitation"
description: "Covers the definition, units, dimensional formula, vector nature, and point mass gravitational field intensity."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitational-field, basics]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What is a gravitational field, and how does the trampoline analogy help conceptualize it?

**Hint:**
Think about how a heavy object resting on an elastic sheet affects the space around it before any other object is placed.

**Solution:**
**Answer:**
1. A gravitational field is the space surrounding a body where its gravitational force of attraction is experienced by other masses.
2. In the trampoline analogy, a heavy bowling ball curves the elastic mat, creating a slope that pulls nearby marbles inward.
3. Similarly, every mass modifies the surrounding space, and the field dictates the attractive pull at every location.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitational-field-intensity, definition]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
How is gravitational field intensity $\vec{E}$ defined mathematically at any point in space?

**Hint:**
Consider the ratio of the force felt by a small test mass placed at that point to the mass itself.

**Solution:**
**Answer:**
1. Gravitational field intensity $\vec{E}$ is defined as the gravitational force experienced per unit test mass placed at that point.
2. Mathematically, it is expressed as $\vec{E} = \frac{\vec{F}}{m}$.
3. In magnitude, $E = \frac{F}{m}$, representing the local gravitational pull per unit mass.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [units, dimensions, gravitational-field-intensity]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What are the SI unit, alternative unit, and dimensional formula of gravitational field intensity?

**Hint:**
Derive it from the defining ratio of force over mass using fundamental dimensions $[M]$, $[L]$, and $[T]$.

**Solution:**
**Answer:**
1. **SI Unit:** $\text{N kg}^{-1}$ (or $\text{N/kg}$), which is equivalent to acceleration units $\text{m s}^{-2}$.
2. **Dimensional Formula:** $[E] = \frac{[M L T^{-2}]}{[M]} = [M^0 L T^{-2}]$.

---

## Card 4
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [electrostatics, analogy, gravitational-field]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
How does gravitational field intensity parallel electric field intensity in electrostatics, and what is the key difference in sign?

**Hint:**
Compare the source quantities (mass vs. charge) and the nature of the interaction forces.

**Solution:**
**Answer:**
1. Charge $q$ is replaced by mass $m$, and the electrostatic constant $K$ is replaced by universal constant $G$.
2. Electric field can be repulsive or attractive depending on charge signs, whereas gravitational field is strictly attractive.
3. Therefore, gravitational field vectors always point inward toward the source mass.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [point-mass, magnitude, formula]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Write the formula for the magnitude of gravitational field intensity at a distance $r$ from a point mass $M$.

**Hint:**
Combine Newton's law of universal gravitation with the definition $E = \frac{F}{m_0}$.

**Solution:**
**Answer:**
1. Gravitational force on a test mass $m_0$ at distance $r$ is $F = \frac{G M m_0}{r^2}$.
2. Dividing by $m_0$, the field magnitude is $E = \frac{G M}{r^2}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-form, point-mass, direction]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Express gravitational field intensity in vector form for a point mass $M$ located at the origin acting on a test mass at position vector $\vec{r}$.

**Hint:**
Include the unit vector $\hat{r}$ and account for the attractive nature of gravity using a negative sign.

**Solution:**
**Answer:**
1. The position vector from source mass to test mass is $\vec{r}$, with unit vector $\hat{r} = \frac{\vec{r}}{r}$.
2. Because gravitational force is always attractive (directed toward the source mass), the vector field is:
$$
\vec{E} = -\frac{G M}{r^2}\hat{r}
$$

---

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [field-lines, point-mass, visualization]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Asset:** assets/point-mass-field-lines.webp

**Front:**
Describe the pattern and direction of gravitational field lines around an isolated point mass or uniform sphere.

**Hint:**
Think about whether field lines originate or terminate at masses, and how they behave with distance.

**Solution:**
**Answer:**
1. Field lines point radially inward toward the centre of the mass because gravity is strictly attractive.
2. The lines become denser (closer together) near the mass, representing stronger field intensity ($E \propto \frac{1}{r^2}$).
3. Farther away from the mass, the lines spread out, reflecting weaker field intensity.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [vector-form, common-mistakes, direction]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Why is the negative sign crucial in the vector expression $\vec{E} = -\frac{GM}{r^2}\hat{r}$, and what common mistake do students make by copying electrostatics?

**Hint:**
Compare how positive test charges behave in electric fields versus how test masses behave in gravitational fields.

**Solution:**
**Answer:**
1. In electrostatics, electric field points radially outward from a positive charge, matching $\hat{r}$.
2. In gravitation, mass is always positive and force is always attractive (pulling toward the source).
3. The negative sign ensures $\vec{E}$ points opposite to $\hat{r}$ (inward toward the source mass). Omitting it reverses the direction incorrectly.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [superposition-principle, discrete-masses]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
State the principle of superposition for gravitational field intensity due to a system of multiple discrete masses $M_1, M_2, \dots, M_n$.

**Hint:**
Think about how gravitational forces combine vectorially when multiple bodies are present.

**Solution:**
**Answer:**
1. Gravitational field obeys the principle of linear superposition.
2. The net gravitational field $\vec{E}_{\text{net}}$ at any point is the vector sum of individual gravitational fields produced by each mass independently:
$$
\vec{E}_{\text{net}} = \sum_{i=1}^{n} \vec{E}_i = \sum_{i=1}^{n} -\frac{G M_i}{r_i^2}\hat{r}_i
$$

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [symmetric-masses, neutral-point]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Two fixed point masses $M$ and $4M$ are separated by distance $L$. At what position along the line joining them is the net gravitational field intensity zero?

**Hint:**
Set the magnitude of the field due to mass $M$ equal to the field due to mass $4M$ at an intermediate point.

**Solution:**
**Answer:**
1. Let the neutral point be at distance $x$ from mass $M$, so its distance from $4M$ is $L - x$.
2. Equating field magnitudes:
$$
\frac{G M}{x^2} = \frac{G (4M)}{(L - x)^2}
$$
3. Taking square roots: $\frac{1}{x} = \frac{2}{L - x} \implies L - x = 2x \implies x = \frac{L}{3}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [equilateral-triangle, vector-summation]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Three identical point masses $M$ are placed at the vertices of an equilateral triangle of side length $a$. What is the magnitude of the gravitational field intensity at the centroid of the triangle?

**Hint:**
Use symmetry and vector resolution at $120^\circ$ angles.

**Solution:**
**Answer:**
1. By symmetry, the fields due to the three masses at the centroid are equal in magnitude ($E_0 = \frac{GM}{r^2}$) and act at $120^\circ$ to each other.
2. The resultant of any two vectors of equal magnitude $E_0$ at $120^\circ$ is equal in magnitude to $E_0$ and directed opposite to the third vector.
3. Therefore, the three field vectors cancel out completely, giving a net gravitational field intensity of **$0$**.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [four-masses, square-symmetry]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Four identical masses $M$ are placed at the four corners of a square of side $L$. What is the net gravitational field intensity at the centre of the square?

**Hint:**
Examine the direction of the gravitational pull exerted by opposite corners.

**Solution:**
**Answer:**
1. Each corner mass exerts a gravitational pull toward itself on a test mass at the centre.
2. Opposite corners pull with equal force in exactly opposite directions along the diagonals.
3. The opposing vectors cancel out pairwise across both diagonals, resulting in a net gravitational field intensity of **$0$**.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dimensional-analysis, inverse-square-law]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
If the gravitational force law were $F = \frac{G m_1 m_2}{r^3}$ instead of $r^2$, what would be the dimensional formula of the resulting gravitational field intensity?

**Hint:**
Apply the definition $E = \frac{F}{m}$ using the modified force dependence on distance $r$.

**Solution:**
**Answer:**
1. Modified force dimension: $[F'] = \frac{[G][M^2]}{[L^3]} = \frac{[M^{-1} L^3 T^{-2}][M^2]}{[L^3]} = [M L T^{-2}]$.
2. Field intensity dimension: $[E'] = \frac{[F']}{[m]} = \frac{[M L T^{-2}]}{[M]} = [M^0 L T^{-2}]$.
3. Note that while force dimensions change, the force-per-unit-mass dimension remains $[M^0 L T^{-2}]$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-square, scaling]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
If the distance from a point mass is doubled, by what factor does the gravitational field intensity change?

**Hint:**
Examine the inverse-square dependence $E \propto \frac{1}{r^2}$.

**Solution:**
**Answer:**
1. Gravitational field intensity varies inversely as the square of the distance: $E \propto \frac{1}{r^2}$.
2. When distance $r$ becomes $2r$, the new field is $E' = \frac{GM}{(2r)^2} = \frac{GM}{4r^2} = \frac{E}{4}$.
3. The field intensity decreases to one-fourth of its original value.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [test-mass, independence]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Does the gravitational field intensity at a given point due to a source mass $M$ depend on the magnitude of the test mass $m_0$ placed at that point? Explain.

**Hint:**
Check the formula $E = \frac{F}{m_0}$ where $F = \frac{GMm_0}{r^2}$.

**Solution:**
**Answer:**
1. **No**, it does not depend on the test mass $m_0$.
2. Substituting $F = \frac{GMm_0}{r^2}$ into $E = \frac{F}{m_0}$, the test mass $m_0$ cancels out: $E = \frac{GM}{r^2}$.
3. Gravitational field is a property of the space surrounding the source mass $M$, independent of any probe used to measure it.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [binary-star, gravitational-field]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Two stars of masses $M$ and $2M$ are separated by distance $L$. Find the distance from the star of mass $M$ along their line of centres where the gravitational field intensity is zero.

**Hint:**
Set up the distance ratio equation similar to the neutral point calculation.

**Solution:**
**Answer:**
1. Let the point be at distance $x$ from mass $M$, and $L - x$ from mass $2M$.
2. Equating field magnitudes: $\frac{GM}{x^2} = \frac{G(2M)}{(L-x)^2}$.
3. Simplifying: $(L-x)^2 = 2x^2 \implies L - x = \sqrt{2}x \implies x = \frac{L}{\sqrt{2} + 1} = (\sqrt{2}-1)L$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [radial-field, inverse-square]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What characterizes a spherically symmetric gravitational field in terms of field lines and equipotential surfaces?

**Hint:**
Think about the geometry of point masses and spheres.

**Solution:**
**Answer:**
1. Field lines are radial straight lines pointing directly toward the centre of symmetry.
2. Equipotential surfaces form concentric spherical shells centered at the source mass.
3. Gravitational field intensity is everywhere perpendicular to the equipotential spherical surfaces.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [scaling, point-mass]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
If both the mass of a point mass is doubled and its distance from a reference point is tripled, what is the new gravitational field intensity in terms of the original $E$?

**Hint:**
Substitute $M' = 2M$ and $r' = 3r$ into $E = \frac{GM}{r^2}$.

**Solution:**
**Answer:**
1. Original field: $E = \frac{GM}{r^2}$.
2. New field: $E' = \frac{G(2M)}{(3r)^2} = \frac{2GM}{9r^2} = \frac{2}{9}E$.
3. The new intensity is $\frac{2}{9}$ of the original value.

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [gravity-vs-electrostatics, force-laws]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Compare the gravitational field intensity of a point mass with the electric field intensity of a point charge in terms of magnitude formula and direction convention.

**Hint:**
Recall Coulomb's law vs Newton's law and how charges interact vs masses.

**Solution:**
**Answer:**
1. **Magnitude formulas:** Gravitational $E = \frac{GM}{r^2}$; Electric $E = \frac{kq}{r^2}$. Both follow an inverse-square law.
2. **Direction:** Gravitational field always points inward toward the mass; electric field points outward from a positive charge and inward toward a negative charge.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [conceptual, review-quiz]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.quiz.json

**Front:**
A uniform spherical shell has mass $M$ and radius $R$. What is the gravitational field intensity at a point located at distance $r = \frac{R}{3}$ from its centre?

**Hint:**
Recall the shell theorem property for interior points of a hollow shell.

**Solution:**
**Answer:**
1. For a uniform spherical shell, the gravitational field intensity at any interior point ($r < R$) is zero ($E = 0$).
2. The gravitational contributions from all opposing elements of the shell cancel out completely inside the cavity.
3. Therefore, the gravitational field intensity at $r = \frac{R}{3}$ is **$0$**.
