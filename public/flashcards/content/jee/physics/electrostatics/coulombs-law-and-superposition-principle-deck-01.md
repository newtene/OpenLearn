---
deckId: "jee-physics-electrostatics-coulombs-law-and-superposition-principle-deck-01"
lessonId: "jee-physics-electrostatics-coulombs-law-and-superposition-principle"
title: "Coulomb's Law and Superposition Principle - Deck 1"
subject: "Physics"
chapter: "Electrostatics"
description: "Core concepts of Coulomb's law, point charges, permittivity, dimensional analysis, dielectric constant, and scalar force calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** electrostatics, point-charges, basics
- **Source:** lesson notes (Introduction / Coulomb's Law)

**Front:** What is a point charge in electrostatics, and under what condition is this approximation valid?

**Hint:** Think about the physical dimensions of a charged body compared to its separation from other charges.

**Solution:**
**Answer:**
1. A point charge is a charged body whose physical size is negligible compared to the distance separating it from other charges.
2. The approximation is valid when two charged objects are separated by a distance much larger than their individual radii, allowing their charge to be treated as concentrated at a single geometric point.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** coulombs-law, scalar-form, electrostatics
- **Source:** lesson notes (Coulomb's Law Scalar Form)

**Front:** State the scalar form of Coulomb's law for the magnitude of electrostatic force between two point charges in vacuum.

**Hint:** Consider the proportionality to charge product and inverse square of distance.

**Solution:**
**Answer:**
1. The scalar form is given by \(F = \frac{k q_1 q_2}{r^2}\).
2. Here, \(q_1\) and \(q_2\) are the magnitudes of the two point charges, \(r\) is the straight-line distance between them, and \(k = \frac{1}{4\pi\varepsilon_0}\) is the electrostatic proportionality constant.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** permittivity, constants, vacuum
- **Source:** lesson notes (Permittivity of Free Space)

**Front:** What is the physical significance of the permittivity of free space (\(\varepsilon_0\)) in electrostatics?

**Hint:** Consider how the medium or vacuum between charges affects electrical interactions.

**Solution:**
**Answer:**
1. Permittivity of free space (\(\varepsilon_0\)) measures the ability of a vacuum to permit electric field lines or store electrical energy.
2. It dictates how strongly vacuum resists the formation of electric force between charges, appearing in the denominator of Coulomb's constant \(k = \frac{1}{4\pi\varepsilon_0}\).

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** dimensional-analysis, permittivity, units
- **Source:** lesson notes (Dimensional Formula of Permittivity)

**Front:** Derive the dimensional formula for permittivity of free space \(\varepsilon_0\) starting from Coulomb's law.

**Hint:** Isolate \(\varepsilon_0\) from \(F = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}\) and substitute fundamental dimensions of force, charge, and distance.

**Solution:**
**Answer:**
1. Rearrange Coulomb's law: \(\varepsilon_0 = \frac{q_1 q_2}{4\pi F r^2}\).
2. Substitute dimensions: \([q] = [T A]\), \([F] = [M L T^{-2}]\), and \([r] = [L]\).
3. Combine: \([\varepsilon_0] = \frac{[T A][T A]}{[M L T^{-2}][L^2]} = [M^{-1} L^{-3} T^4 A^2]\).

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** inverse-square-law, distance-scaling, force
- **Source:** lesson notes (Coulomb's Law Scalar Form)

**Front:** If the distance between two stationary point charges in a vacuum is halved, how does the electrostatic force between them change?

**Hint:** Use the inverse-square dependence \(F \propto \frac{1}{r^2}\).

**Solution:**
**Answer:**
1. According to Coulomb's law, \(F \propto \frac{1}{r^2}\).
2. If distance \(r\) becomes \(\frac{r}{2}\), the new force becomes \(F' = \frac{k q_1 q_2}{(r/2)^2} = 4 \left(\frac{k q_1 q_2}{r^2}\right) = 4F\).
3. The electrostatic force increases by a factor of 4.

---

## Card 6
- **Type:** definition
- **Difficulty:** medium
- **Tags:** medium, dielectric-constant, relative-permittivity
- **Source:** lesson notes (Effect of Medium and Relative Permittivity)

**Front:** Define relative permittivity (\(\varepsilon_r\)) or dielectric constant of a medium in terms of absolute permittivities.

**Hint:** It is a ratio comparing a medium's permittivity to that of vacuum.

**Solution:**
**Answer:**
1. Relative permittivity \(\varepsilon_r\) (or dielectric constant \(K\)) is defined as the ratio of the absolute permittivity of the medium (\(\varepsilon\)) to the permittivity of free space (\(\varepsilon_0\)): \(\varepsilon_r = \frac{\varepsilon}{\varepsilon_0}\).
2. It is a dimensionless quantity greater than or equal to 1.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** medium, force-reduction, dielectrics
- **Source:** lesson notes (Effect of Medium and Relative Permittivity)

**Front:** How does submerging two charges in an infinite insulating medium with dielectric constant \(\varepsilon_r\) affect the electrostatic force between them compared to vacuum?

**Hint:** Substitute \(\varepsilon = \varepsilon_0 \varepsilon_r\) into Coulomb's law.

**Solution:**
**Answer:**
1. The force in the medium is given by \(F_{\text{medium}} = \frac{1}{4\pi\varepsilon_0 \varepsilon_r} \frac{q_1 q_2}{r^2}\).
2. Thus, \(F_{\text{medium}} = \frac{F_{\text{vacuum}}}{\varepsilon_r}\).
3. The electrostatic force is reduced by a factor equal to the dielectric constant of the medium.

---

## Card 8
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** units, cgs, si, charge
- **Source:** lesson notes (Introduction / Prerequisites)

**Front:** Compare the SI unit of charge (Coulomb) with the CGS electrostatic unit (statC / esu), and state their conversion factor.

**Hint:** Recall \(1\text{ C} = 3 \times 10^9\text{ esu}\).

**Solution:**
**Answer:**
1. The SI unit of electric charge is the Coulomb (\(\text{C}\)), while the CGS electrostatic unit is the statcoulomb or esu.
2. The conversion relation is \(1\text{ C} = 3 \times 10^9\text{ esu}\) (derived from the speed of light in CGS units).

---

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** cgs-units, coulomb-constant, vacuum
- **Source:** lesson notes (Worked Example 4 / CGS Units)

**Front:** In CGS (Gaussian) system, what is the value of the electrostatic constant \(k = \frac{1}{4\pi\varepsilon_0}\) for charges in vacuum, and what are its units?

**Hint:** In CGS, Coulomb's law simplifies because \(4\pi\varepsilon_0 = 1\).

**Solution:**
**Answer:**
1. In the CGS system for vacuum, \(k = 1\), so Coulomb's law is simply \(F = \frac{q_1 q_2}{r^2}\).
2. The units of force, charge, and distance in CGS are dyne, statC, and cm respectively, so \(k\) is dimensionless in CGS.

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** properties, electrostatic-force, action-reaction
- **Source:** lesson notes (Fundamental Properties - Action-Reaction)

**Front:** Why does a small charge \(q\) experience the exact same magnitude of electrostatic force from a large charge \(Q\) as \(Q\) experiences from \(q\)?

**Hint:** Relate this to Newton's third law of motion.

**Solution:**
**Answer:**
1. Electrostatic forces between two point charges form an action-reaction pair.
2. By Coulomb's law, \(F_{12}\) and \(F_{21}\) depend on the product of both charges (\(q_1 q_2\)) and the same separation distance, making them equal in magnitude and opposite in direction regardless of the individual charge values.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** conservative-force, properties, work
- **Source:** lesson notes (Fundamental Properties - Conservative Nature)

**Front:** What physical implication does the conservative nature of the electrostatic force have on the work done in moving a charge around a closed loop?

**Hint:** Think about path independence and potential energy.

**Solution:**
**Answer:**
1. Because the electrostatic force is conservative, the work done by the electrostatic force in moving a point charge along any closed loop is exactly zero (\(\oint \vec{F} \cdot d\vec{r} = 0\)).
2. The work done depends only on the initial and final positions, not on the path taken.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** central-force, angular-momentum, conservation
- **Source:** lesson notes (Fundamental Properties - Central Force)

**Front:** Why is the angular momentum of one particle conserved with respect to another in an isolated two-particle electrostatic system?

**Hint:** Consider the line of action of central forces and torque.

**Solution:**
**Answer:**
1. Electrostatic forces always act strictly along the line joining the two point charges, making them central forces.
2. Since the line of action passes through the center of mass or position of the other particle, the net internal torque about that particle is zero (\(\vec{\tau} = \vec{r} \times \vec{F} = 0\)), ensuring conservation of angular momentum.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** order-of-magnitude, coulomb, large-force
- **Source:** lesson notes (Worked Example 1)

**Front:** Calculate the electrostatic force between two \(+1\text{ C}\) charges separated by \(1\text{ m}\) in air, and explain why \(1\text{ C}\) is rarely encountered on isolated laboratory bodies.

**Hint:** Use \(F = \frac{9 \times 10^9 \times 1 \times 1}{1^2}\).

**Solution:**
**Answer:**
1. Calculating: \(F = \frac{(9 \times 10^9\text{ N m}^2/\text{C}^2)(1\text{ C})(1\text{ C})}{(1\text{ m})^2} = 9 \times 10^9\text{ N}\).
2. This force (\(\approx 9 \times 10^8\text{ kg}\) weight) is astronomically huge, which is why isolated charges in lab settings are typically measured in microcoulombs (\(\mu\text{C}\)) or nanocoulombs (\(\text{nC}\)).

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** vector-form, coulombs-law, unit-vector
- **Source:** lesson notes (Vector Form of Coulomb's Law)

**Front:** Write the complete vector form of Coulomb's law for force on charge \(q_2\) due to \(q_1\) in terms of position vector \(\vec{r}\), explaining the role of \(|\vec{r}|^3\).

**Hint:** Start with \(\hat{r} = \frac{\vec{r}}{|\vec{r}|}\) applied to scalar Coulomb's law.

**Solution:**
**Answer:**
1. Vector form: \(\vec{F}_{21} = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{|\vec{r}|^2} \hat{r}\).
2. Substituting unit vector \(\hat{r} = \frac{\vec{r}}{|\vec{r}|}\) yields \(\vec{F}_{21} = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{|\vec{r}|^3} \vec{r}\).
3. The cube term \(|\vec{r}|^3\) in the denominator arises because one factor of \(|\vec{r}|\) combines with the vector \(\vec{r}\) to form the unit vector \(\hat{r}\), preserving the inverse-square law.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** vector-form, signs, attractive-repulsive
- **Source:** lesson notes (Vector Form of Coulomb's Law)

**Front:** How do algebraic signs of charges \(q_1\) and \(q_2\) automatically determine whether the vector electrostatic force is attractive or repulsive?

**Hint:** Examine the sign of product \(q_1 q_2\) multiplying position vector \(\vec{r}\).

**Solution:**
**Answer:**
1. In vector Coulomb's law, charges must be substituted with their signs (\(+\) or \(-\)).
2. If \(q_1 q_2 > 0\) (like signs), the force vector points along \(\vec{r}\) (away from source, repulsion).
3. If \(q_1 q_2 < 0\) (unlike signs), the force vector points along \(-\vec{r}\) (toward source, attraction).

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** visual, attraction-repulsion, point-charges
- **Source:** lesson notes (Figure: Coulomb's Law Attraction/Repulsion)

**Front:** Describe the line of action and relative direction of electrostatic forces between two positive point charges versus one positive and one negative point charge.

**Hint:** Think about lines joining charges and vector directions.

**Solution:**
**Answer:**
1. The forces always act along the straight line joining the centers of the two point charges.
2. For two positive (like) charges, the force vectors point directly away from each other (repulsion).
3. For one positive and one negative (opposite) charge, the force vectors point directly toward each other (attraction).

---

## Card 17
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** quiz-derived, dimensions, permittivity
- **Source:** quiz question clb-1

**Front:** [Quiz Check] What is the dimensional formula of permittivity of free space \(\varepsilon_0\)?

**Hint:** Use \(\varepsilon_0 = \frac{q^2}{F r^2}\) with \([q] = [T A]\).

**Solution:**
**Answer:**
1. \(\varepsilon_0 = \frac{q_1 q_2}{4\pi F r^2}\).
2. Substituting dimensions: \(\frac{[T A]^2}{[M L T^{-2}][L^2]} = [M^{-1} L^{-3} T^4 A^2]\).

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-derived, medium, water
- **Source:** quiz question clb-2

**Front:** [Quiz Check] Two charges repel with \(243\text{ N}\) in vacuum. If placed in water (\(\varepsilon_r = 81\)) at the same separation, what is the new force?

**Hint:** Use \(F_{\text{medium}} = \frac{F_{\text{vacuum}}}{\varepsilon_r}\).

**Solution:**
**Answer:**
1. Apply dielectric reduction formula: \(F_{\text{water}} = \frac{243}{81}\).
2. Calculating gives \(3\text{ N}\).

---

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** dielectrics, table, extremes
- **Source:** lesson notes (Effect of Medium Table)

**Front:** What are the relative permittivity (\(\varepsilon_r\)) values for air and an ideal metal, and what do they signify physically?

**Hint:** Air is nearly vacuum; metals shield electrostatic fields completely.

**Solution:**
**Answer:**
1. For air, \(\varepsilon_r \approx 1\), meaning it has virtually no shielding effect compared to vacuum.
2. For an ideal metal, \(\varepsilon_r = \infty\), meaning internal electrostatic forces drop to zero as mobile electrons screen external fields completely.

---

## Card 20
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, medium, distance
- **Source:** lesson notes (Effect of Medium / Common Traps)

**Front:** A student claims that if charges are immersed in a medium of dielectric constant \(\varepsilon_r = 4\), the distance between them must be doubled to keep the force the same as in vacuum. Is this correct?

**Hint:** Set \(F = \frac{k q_1 q_2}{\varepsilon_r r^2} = \frac{k q_1 q_2}{r_{\text{new}}^2}\) and solve for \(r_{\text{new}}\).

**Solution:**
**Answer:**
1. Equating vacuum force to medium force: \(\frac{1}{r^2} = \frac{1}{\varepsilon_r r_{\text{new}}^2}\).
2. Solving for \(r_{\text{new}}\): \(r_{\text{new}} = \frac{r}{\sqrt{\varepsilon_r}} = \frac{r}{\sqrt{4}} = \frac{r}{2}\).
3. The distance must be **halved**, not doubled, to maintain the same force.
