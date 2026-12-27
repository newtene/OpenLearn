---
deckId: "jee-physics-magnetic-effects-of-current-biot-savart-law-and-straight-conductors-deck-01"
lessonId: "jee-physics-magnetic-effects-of-current-biot-savart-law-and-straight-conductors"
title: "Biot-Savart Law and Straight Conductors Deck 1"
subject: "Physics"
chapter: "Magnetic Effects of Current"
description: "Core definitions, scalar and vector Biot-Savart law forms, straight wire magnetic field derivation, special cases, and parallel conductor problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [biot-savart-law, magnetic-field, current-element]
- **Source:** lesson-intro-and-biot-savart

**Front:** What physical phenomenon establishes that electric currents produce magnetic fields in the surrounding space, and what experimental law quantifies this effect for a tiny current element?
**Hint:** Think about the fundamental electromagnetic discovery by Oersted and the differential law formulated by two French physicists.
**Solution:**
**Answer:**
1. Oersted's discovery proved that electric currents generate magnetic fields.
2. Biot-Savart's Law provides the mathematical rule calculating the infinitesimal magnetic field $d\vec{B}$ produced by a tiny current element $i \, d\vec{l}$ at a test point.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [biot-savart-law, scalar-form, permeability]
- **Source:** lesson-scalar-vector-forms

**Front:** State the scalar form of Biot-Savart's law for the magnetic field magnitude $dB$ due to a current element $i \, dl$, including the proportionality constant and terms.
**Hint:** Relate current, length element, inverse square distance, and sine of the angle between element and position vector.
**Solution:**
**Answer:**
1. Formula: $dB = \frac{\mu_0}{4\pi} \frac{i \, dl \sin\theta}{r^2}$.
2. Here, $\mu_0$ is the permeability of free space ($4\pi \times 10^{-7} \, \text{T}\cdot\text{m/A}$), $i$ is current, $dl$ is elemental length, $r$ is distance, and $\theta$ is the angle between $d\vec{l}$ and $\vec{r}$.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [permeability, free-space, units]
- **Source:** lesson-scalar-vector-forms

**Front:** What is the permeability of free space $\mu_0$, its numerical value with SI units, and the exact value of the proportionality constant $\frac{\mu_0}{4\pi}$?
**Hint:** Consider magnetic analogues to Coulomb's constant $k = \frac{1}{4\pi\varepsilon_0}$ in electrostatics.
**Solution:**
**Answer:**
1. $\mu_0 = 4\pi \times 10^{-7} \, \text{T}\cdot\text{m/A}$ (or $\text{H/m}$).
2. The proportionality constant in Biot-Savart's law is $\frac{\mu_0}{4\pi} = 10^{-7} \, \text{T}\cdot\text{m/A}$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [biot-savart-law, vector-form, cross-product]
- **Source:** lesson-scalar-vector-forms

**Front:** Write the complete vector form of Biot-Savart's law for $d\vec{B}$ and explain why the denominator contains $r^3$ instead of $r^2$.
**Hint:** Express $d\vec{l} \times \vec{r}$ in terms of magnitudes and see what power of $r$ appears in the resulting denominator.
**Solution:**
**Answer:**
1. Vector form: $d\vec{B} = \frac{\mu_0}{4\pi} \frac{i (d\vec{l} \times \vec{r})}{r^3}$.
2. The numerator cross product $d\vec{l} \times \vec{r}$ has magnitude $dl \cdot r \sin\theta$, which introduces an extra factor of $r$. Thus, dividing by $r^3$ yields the correct $r^2$ inverse-square dependence.

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [straight-wire, integration, derivation]
- **Source:** lesson-straight-conductor-derivation

**Front:** Outline the substitution steps used to integrate Biot-Savart's law for a straight wire, expressing elemental length $dl$ and distance $r$ in terms of perpendicular distance $d$ and angle $\theta$.
**Hint:** Use right-triangle relations with $l = d \tan\theta$ and $r = d \sec\theta$.
**Solution:**
**Answer:**
1. Let $l = d \tan\theta$, so differentiating gives $dl = d \sec^2\theta \, d\theta$.
2. The distance from element to point is $r = d \sec\theta$.
3. Substituting these into $dB = \frac{\mu_0 I}{4\pi} \frac{dl \cos\theta}{r^2}$ simplifies the integrand to $\frac{\mu_0 I}{4\pi d} \cos\theta \, d\theta$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [straight-wire, finite-wire, formula]
- **Source:** lesson-straight-conductor-derivation

**Front:** What is the magnetic field formula at a perpendicular distance $d$ from a finite straight wire whose ends subtend angles $\theta_1$ and $\theta_2$ at the test point?
**Hint:** Integrate $\frac{\mu_0 I}{4\pi d} \cos\theta \, d\theta$ from $-\theta_2$ to $\theta_1$.
**Solution:**
**Answer:**
1. Formula: $B = \frac{\mu_0 I}{4\pi d} (\sin\theta_1 + \sin\theta_2)$.
2. $\theta_1$ and $\theta_2$ are the angles made by the lines joining the test point to the two ends of the wire with the perpendicular drop line.

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [infinite-wire, special-case, formula]
- **Source:** lesson-straight-conductor-derivation

**Front:** Derive the magnetic field formula for an infinitely long straight wire carrying current $I$ at perpendicular distance $d$ from the wire.
**Hint:** Take the limit as $\theta_1 \to 90^\circ$ and $\theta_2 \to 90^\circ$ in the finite wire formula.
**Solution:**
**Answer:**
1. For an infinitely long wire, $\theta_1 = 90^\circ$ and $\theta_2 = 90^\circ$.
2. Substitute into $B = \frac{\mu_0 I}{4\pi d}(\sin\theta_1 + \sin\theta_2)$:
$B = \frac{\mu_0 I}{4\pi d}(\sin 90^\circ + \sin 90^\circ) = \frac{\mu_0 I}{2\pi d}$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [semi-infinite-wire, special-case, formula]
- **Source:** lesson-straight-conductor-derivation

**Front:** What is the magnetic field at a perpendicular distance $d$ from a semi-infinite straight wire at a point directly opposite one end ($\theta_1 = 0^\circ, \theta_2 = 90^\circ$)?
**Hint:** Evaluate $B = \frac{\mu_0 I}{4\pi d}(\sin 0^\circ + \sin 90^\circ)$.
**Solution:**
**Answer:**
1. Substitute $\theta_1 = 0^\circ$ and $\theta_2 = 90^\circ$ into the finite wire formula.
2. Result: $B = \frac{\mu_0 I}{4\pi d}(0 + 1) = \frac{\mu_0 I}{4\pi d}$ (exactly half the field of an infinite wire).

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [straight-wire, geometry, field-dependence]
- **Source:** lesson-straight-conductor-derivation

**Front:** Compare the magnetic field distance dependence for an infinitely long straight wire ($B \propto d^{-1}$) with the electrostatic electric field of an infinite line charge ($E \propto d^{-1}$). Why do both exhibit $1/d$ dependence?
**Hint:** Consider cylindrical symmetry and Gauss's law vs Ampere's law.
**Solution:**
**Answer:**
1. Both fields fall off as $\frac{1}{d}$ because the integration of a 1D source (line current or line charge) over an infinite cylinder of radius $d$ spreads the field flux over a cylindrical surface area proportional to $d$ ($2\pi d \cdot l$).
2. In contrast, point sources yield inverse-square ($1/r^2$) spherical dependence.

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [right-hand-rule, magnetic-field-lines, direction]
- **Source:** lesson-cylindrical-symmetry

**Front:** State the Right-Hand Thumb Rule for determining the direction of magnetic field lines around a straight current-carrying conductor.
**Hint:** Imagine gripping the wire with your right hand.
**Solution:**
**Answer:**
1. Point your right-hand thumb in the direction of the conventional current $I$.
2. The curl of your fingers around the wire points in the direction of the circular magnetic field lines (MFI).

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [cross-product, direction, common-mistakes]
- **Source:** lesson-straight-conductor-derivation

**Front:** A student uses left hand instead of right hand for the Biot-Savart cross product $d\vec{l} \times \vec{r}$ and concludes the field direction is reversed. What is the correct rule to avoid this sign trap?
**Hint:** Always explicitly use the right-hand rule for cross products and vector directions in magnetism.
**Solution:**
**Answer:**
1. Magnetic formulas containing fundamental constants and cross products (like $\mu_0$ and $d\vec{l} \times \vec{r}$) strictly obey right-handed coordinate systems.
2. Always use your right hand: thumb for current ($+z$), fingers curling for azimuthal field ($+\hat{\phi}$), or palm/fingers for cross products.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parallel-wires, force, magnetic-field-superposition]
- **Source:** worked-example-2

**Front:** Two long parallel wires separated by $10\text{ m}$ carry currents $2\text{ A}$ (upwards) and $5\text{ A}$ (downwards). What is the net magnetic field magnitude at point $P_2$ located $2\text{ m}$ to the right of the $2\text{ A}$ wire (between the wires)?
**Hint:** Both wires produce fields pointing into the page ($\otimes$) at $P_2$. Add their magnitudes.
**Solution:**
**Answer:**
1. Distance from $2\text{ A}$ wire is $2\text{ m}$; distance from $5\text{ A}$ wire is $10 - 2 = 8\text{ m}$.
2. Both fields point into the page ($\otimes$): $B = \frac{\mu_0(2)}{2\pi(2)} + \frac{\mu_0(5)}{2\pi(8)} = \frac{\mu_0}{2\pi}(1 + \frac{5}{8}) = \frac{13\mu_0}{16\pi}$.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cylindrical-symmetry, field-lines, coordinates]
- **Source:** lesson-cylindrical-symmetry

**Front:** Why are magnetic field lines around an infinitely long straight wire concentric circles centered on the wire?
**Hint:** Consider what happens to the wire if you rotate it around its own axis or translate it along its length.
**Solution:**
**Answer:**
1. Due to cylindrical symmetry, translating the infinite wire along its axis or rotating it around its axis leaves the physical system unchanged.
2. Consequently, the field magnitude depends only on radial distance $r$, and field lines form concentric circles in planes perpendicular to the wire.

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [rectangular-loop, magnetic-field, centre]
- **Source:** open-quiz-bssw-5

**Front:** What is the formula for the magnetic field at the centre of a rectangular loop of sides $A$ and $B$ carrying current $i$?
**Hint:** Sum the contributions of all four finite wire segments meeting at the centre.
**Solution:**
**Answer:**
1. Each of the four sides contributes equally to the centre field, with perpendicular distance to side $A$ being $B/2$ and to side $B$ being $A/2$.
2. Total field $B = \frac{2\mu_0 i}{\pi} \left(\frac{A^2 + B^2}{AB \sqrt{A^2 + B^2}}\right)$ or evaluated per specific side angle limits.

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [sheet-current, integration, Ampere-law-alternative]
- **Source:** open-quiz-bssw-6

**Front:** A wide metal sheet of width $w$ carries uniformly distributed total current $I$. Set up the integral for the magnetic field at a coplanar point $P$ at distance $a$ from its edge.
**Hint:** Divide the sheet into strips of width $dx$ carrying current $dI = \frac{I}{w}dx$.
**Solution:**
**Answer:**
1. Each strip at distance $x$ contributes $dB = \frac{\mu_0 (I/w) dx}{2\pi x}$.
2. Integrating from $x = a$ to $x = a + w$ gives $B = \frac{\mu_0 I}{2\pi w} \ln\left(\frac{a + w}{a}\right)$.

## Card 16
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [symmetric-wire, perpendicular-bisector, derivation]
- **Source:** lesson-straight-conductor-derivation

**Front:** Write the magnetic field expression at distance $a$ from the perpendicular bisector of a finite straight wire of total length $2L$.
**Hint:** Use symmetric angle limits where $\sin\theta = \frac{L}{\sqrt{L^2 + a^2}}$.
**Solution:**
**Answer:**
1. For a symmetric wire of length $2L$, $\theta_1 = \theta_2 = \theta$.
2. Substituting $\sin\theta = \frac{L}{\sqrt{L^2 + a^2}}$ into the finite wire formula yields $B = \frac{\mu_0 I L}{2\pi a \sqrt{L^2 + a^2}}$.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [angle-definition, perpendicular, common-mistakes]
- **Source:** lesson-straight-conductor-derivation

**Front:** What is a common mistake when identifying angles $\theta_1$ and $\theta_2$ in the straight-wire formula $B = \frac{\mu_0 I}{4\pi d}(\sin\theta_1 + \sin\theta_2)$?
**Hint:** Are $\theta_1$ and $\theta_2$ measured relative to the wire axis or the perpendicular drop line?
**Solution:**
**Answer:**
1. Mistake: Measuring angles relative to the wire itself instead of the perpendicular line dropped from the test point to the wire.
2. Correction: $\theta_1$ and $\theta_2$ are always the angles between the perpendicular drop line and the lines connecting the test point to the wire ends.

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [biot-savart, coulomb-law, comparison]
- **Source:** lesson-scalar-vector-forms

**Front:** Compare Biot-Savart's law for magnetism with Coulomb's law for electrostatics regarding their distance dependence and directional orientation.
**Hint:** Note the inverse square law similarity versus cross-product directional dependence.
**Solution:**
**Answer:**
1. Similarity: Both are inverse-square laws ($1/r^2$ magnitude dependence) representing central or elemental field contributions.
2. Difference: Coulomb's law acts along the line joining point charges ($\vec{r}$), whereas Biot-Savart's law involves a cross product ($d\vec{l} \times \vec{r}$), making $d\vec{B}$ perpendicular to both current element and position vector.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [notation, vector-representation, into-out-of-page]
- **Source:** lesson-cylindrical-symmetry

**Front:** In magnetic field diagrams, what do the symbols $(\otimes)$ and $(\odot)$ represent regarding vector directions perpendicular to the page?
**Hint:** Think of the tip and tail of an arrow or dart flying relative to the page.
**Solution:**
**Answer:**
1. $\otimes$ represents a vector pointing **into** the page (like the tail feathers of an arrow receding from view).
2. $\odot$ represents a vector pointing **out of** the page (like the sharp point of an arrow coming toward you).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, assessment, straight-wire]
- **Source:** lesson-quiz-review

**Front:** **Self-Test MCQ:** A semi-infinite straight wire carries current $I$. Point $P$ lies at perpendicular distance $d$ directly opposite one end ($\theta_1 = 0^\circ, \theta_2 = 90^\circ$). What is $B$?
Options: (A) $\frac{\mu_0 I}{2\pi d}$, (B) $\frac{\mu_0 I}{4\pi d}$, (C) $\frac{\mu_0 I}{8\pi d}$, (D) $0$.
**Hint:** Use the finite wire formula with $\sin 0^\circ = 0$ and $\sin 90^\circ = 1$.
**Solution:**
**Answer:**
1. Correct Option: **B** ($\frac{\mu_0 I}{4\pi d}$).
2. Explanation: $B = \frac{\mu_0 I}{4\pi d}(\sin 0^\circ + \sin 90^\circ) = \frac{\mu_0 I}{4\pi d}$.
