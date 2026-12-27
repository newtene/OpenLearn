---
deckId: "jee-physics-magnetic-effects-of-current-amperes-circuital-law-applications-deck-01"
lessonId: "jee-physics-magnetic-effects-of-current-amperes-circuital-law-applications"
title: "Ampere Circuital Law and Symmetric Current Distributions Deck 1"
subject: "Physics"
chapter: "Magnetic Effects of Current"
description: "Core principles of Ampere's circuital law, circulation integrals, sign conventions, and fundamental symmetries for straight and hollow conductors."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circulation, amperes-law, line-integral]
- **Source:** amperes-circuital-law-applications.md

**Front:** What does the line integral $\oint \vec{B} \cdot d\vec{l}$ represent physically when evaluated around a closed loop in a magnetic field?
**Hint:** Think about walking along a closed path and measuring the component of the magnetic field tangent to your step.
**Solution:**
**Answer:** The circulation of the magnetic field.
1. It measures the cumulative tangential component of the magnetic field $\vec{B}$ along a closed loop.
2. Mathematically, it is expressed as $\oint \vec{B} \cdot d\vec{l}$.
3. It serves as the left-hand side of Ampere's circuital law, equating magnetic swirl to enclosed current.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [amperes-law, permeability, enclosed-current]
- **Source:** amperes-circuital-law-applications.md

**Front:** State Ampere's circuital law in equation form and define each term on the right-hand side.
**Hint:** Relate the closed loop line integral of $\vec{B}$ to the permeability of free space and current.
**Solution:**
**Answer:** $\oint \vec{B} \cdot d\vec{l} = \mu_0 i_{\text{enc}}$.
1. $\oint \vec{B} \cdot d\vec{l}$ is the magnetic field circulation around a closed loop.
2. $\mu_0$ is the permeability of free space ($4\pi \times 10^{-7} \, \text{T}\cdot\text{m/A}$).
3. $i_{\text{enc}}$ is the net algebraic sum of currents crossing the area bounded by the loop.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [amperian-loop, symmetry, magnetic-field]
- **Source:** amperes-circuital-law-applications.md

**Front:** What is an Amperian loop, and what three conditions make it ideal for solving magnetic fields?
**Hint:** It is an imaginary closed path chosen to exploit the symmetry of the current distribution.
**Solution:**
**Answer:** An imaginary closed path where $\vec{B}$ is either constant & tangential, normal, or zero.
1. It is chosen to match the symmetry of the current distribution.
2. At every point on the loop, $\vec{B}$ must be tangential with constant magnitude $B$, perpendicular ($\vec{B} \cdot d\vec{l} = 0$), or zero.
3. This reduces the vector line integral to simple scalar multiplication $BL = \mu_0 i_{\text{enc}}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [amperes-law, fundamental-equation]
- **Source:** amperes-circuital-law-applications.md

**Front:** Write the simplified algebraic form of Ampere's law when $B$ is uniform and tangential along a length $L$ of the Amperian loop.
**Hint:** Simplify $\oint \vec{B} \cdot d\vec{l} = \mu_0 I_e$ when $B$ and $dl$ are parallel and $B$ is constant.
**Solution:**
**Answer:** $B L = \mu_0 I_e$.
1. Since $B$ is constant and parallel to $dl$, $\oint \vec{B} \cdot d\vec{l} = B \oint dl$.
2. The integral of $dl$ over the active path length $L$ is $L$.
3. Therefore, $BL = \mu_0 I_e$, where $I_e$ is the net enclosed current.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [straight-wire, magnetic-field, amperian-loop]
- **Source:** amperes-circuital-law-applications.md

**Front:** What is the formula for the magnetic field at a perpendicular distance $R$ from an infinitely long straight wire carrying current $i$?
**Hint:** Use a circular Amperian loop of radius $R$ centered on the wire.
**Solution:**
**Answer:** $B = \frac{\mu_0 i}{2\pi R}$.
1. Apply Ampere's law around a circular loop of radius $R$: $B(2\pi R) = \mu_0 i$.
2. Solve for $B$: $B = \frac{\mu_0 i}{2\pi R}$.
3. The field falls off inversely with distance ($1/R$).

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hollow-cylinder, magnetic-field, surface-current]
- **Source:** amperes-circuital-law-applications.md

**Front:** For an infinite hollow cylindrical shell of radius $R$ carrying total current $I$, what is the magnetic field inside the hollow core ($r < R$) and outside ($r > R$)?
**Hint:** Consider whether a circular loop of radius $r$ encloses any current in each region.
**Solution:**
**Answer:** $B_{\text{in}} = 0$ for $r < R$, and $B_{\text{out}} = \frac{\mu_0 I}{2\pi r}$ for $r \ge R$.
1. For $r < R$, the Amperian loop encloses zero current, so $B_{\text{in}} = 0$.
2. For $r \ge R$, the loop encloses the entire current $I$, so $B(2\pi r) = \mu_0 I$.
3. Solving gives $B_{\text{out}} = \frac{\mu_0 I}{2\pi r}$.

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [solid-cylinder, internal-field, current-density]
- **Source:** amperes-circuital-law-applications.md

**Front:** A solid infinite cylinder of radius $R$ carries a uniform total current $I$. What is the magnetic field at an internal point $r < R$?
**Hint:** Find the fraction of current enclosed within radius $r$ using the uniform current density.
**Solution:**
**Answer:** $B = \frac{\mu_0 I r}{2\pi R^2}$.
1. Enclosed current is $I_e = I \left(\frac{\pi r^2}{\pi R^2}\right) = I \frac{r^2}{R^2}$.
2. Apply Ampere's law: $B(2\pi r) = \mu_0 I \frac{r^2}{R^2}$.
3. Solve for $B$: $B = \frac{\mu_0 I r}{2\pi R^2}$ (proportional to $r$).

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [infinite-sheet, current-density, magnetic-field]
- **Source:** amperes-circuital-law-applications.md

**Front:** What is the magnetic field magnitude at a distance $d$ from an infinite flat conducting sheet carrying uniform linear current density $j$ ($\text{A/m}$)?
**Hint:** Use a rectangular Amperian loop straddling the sheet perpendicularly.
**Solution:**
**Answer:** $B = \frac{\mu_0 j}{2}$.
1. Choose a rectangular loop of side length $l$ straddling the sheet with two sides parallel to the field.
2. Circulation is $2Bl = \mu_0 (j l)$, as current enclosed is $j l$.
3. Solving gives $B = \frac{\mu_0 j}{2}$, which is independent of distance $d$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [straight-wire, amperian-loop, derivation]
- **Source:** amperes-circuital-law-applications.md

**Front:** Outline the two key steps in deriving the magnetic field of an infinite straight wire using Ampere's circuital law.
**Hint:** Choose the correct loop geometry and evaluate the line integral.
**Solution:**
**Answer:** Choose a concentric circular loop and equate circulation to $\mu_0 i$.
1. By symmetry, magnetic field lines are concentric circles centered on the wire with constant magnitude $B$ at radius $R$.
2. Evaluate $\oint \vec{B} \cdot d\vec{l} = B(2\pi R) = \mu_0 i$, yielding $B = \frac{\mu_0 i}{2\pi R}$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [solid-cylinder, internal-field, derivation]
- **Source:** amperes-circuital-law-applications.md

**Front:** Outline the derivation for the internal magnetic field ($r < R$) of a solid cylinder carrying total current $I$ uniformly across radius $R$.
**Hint:** Express current density $J$ and compute $I_{\text{enc}}$ for radius $r$.
**Solution:**
**Answer:** Compute enclosed current via area ratio and apply Ampere's law.
1. Current density $J = \frac{I}{\pi R^2}$. Enclosed current for radius $r < R$ is $I_e = J (\pi r^2) = I \frac{r^2}{R^2}$.
2. Apply Ampere's law: $B(2\pi r) = \mu_0 I \frac{r^2}{R^2}$.
3. Simplify to get $B = \frac{\mu_0 I r}{2\pi R^2}$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [coaxial-cable, magnetic-field, shielding]
- **Source:** amperes-circuital-law-applications.md

**Front:** In a coaxial cable with equal and opposite currents in the inner wire and outer shell, what is the magnetic field outside the cable ($r > \text{outer radius}$)?
**Hint:** Consider the net enclosed current of equal and opposite currents.
**Solution:**
**Answer:** $B = 0$.
1. The inner conductor carries current $+I$ and the outer shell carries return current $-I$.
2. Any Amperian loop enclosing both conductors has net enclosed current $I_{\text{enc}} = +I - I = 0$.
3. By Ampere's law, $B(2\pi r) = 0 \implies B = 0$, providing perfect magnetic shielding.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [toroid, magnetic-field, containment]
- **Source:** amperes-circuital-law-applications.md

**Front:** Why is the magnetic field strictly zero *outside* an ideal toroid (both in the central hole and outside the outer radius)?
**Hint:** Examine the net current enclosed by circular loops in those regions.
**Solution:**
**Answer:** Because any circular loop outside the toroid encloses zero net current.
1. A loop inside the central hole encloses no turns of the toroid winding ($I_{\text{enc}} = 0$).
2. A loop outside the toroid encloses equal upward and downward currents from the windings ($I_{\text{enc}} = +N I - N I = 0$).
3. Thus, the magnetic field is entirely confined inside the toroidal core.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [biot-savart, amperes-law, comparison]
- **Source:** amperes-circuital-law-applications.md

**Front:** Compare Biot-Savart law and Ampere's circuital law regarding their applicability and ease of use in highly symmetric systems.
**Hint:** Think of vector integration versus algebraic line integrals.
**Solution:**
**Answer:** Both are universally equivalent, but Ampere's law turns complex 3D integration into simple algebra for symmetric systems.
1. Biot-Savart law integrates differential current elements $Id\vec{l} \times \hat{r}$, which can be tedious.
2. Ampere's law relates circulation to enclosed current ($\oint \vec{B} \cdot d\vec{l} = \mu_0 i_{\text{enc}}$).
3. Under high symmetry, Ampere's law yields solutions in few steps whereas Biot-Savart requires heavy calculus.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hollow-cylinder, solid-cylinder, field-profile]
- **Source:** amperes-circuital-law-applications.md

**Front:** Contrast the internal magnetic field behavior ($r < R$) between a hollow cylinder and a solid cylinder carrying the same total current $I$.
**Hint:** Check enclosed current for $r < R$ in both cases.
**Solution:**
**Answer:** Hollow cylinder has $B_{\text{in}} = 0$, while solid cylinder has $B_{\text{in}} \propto r$.
1. Hollow cylinder has zero current in the core ($I_e = 0$), so $B_{\text{in}} = 0$.
2. Solid cylinder has current distributed across its cross-section, so $I_e$ grows as $r^2$, making $B_{\text{in}} = \frac{\mu_0 I r}{2\pi R^2}$ increase linearly with $r$.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [enclosed-current, external-current, trap]
- **Source:** amperes-circuital-law-applications.md

**Front:** Does an external current (lying outside the Amperian loop) affect the value of the line integral $\oint \vec{B} \cdot d\vec{l}$? Explain.
**Hint:** Check what appears on the right-hand side of Ampere's law versus the left-hand side.
**Solution:**
**Answer:** No, external currents do not contribute to $i_{\text{enc}}$, but they *do* contribute to the resultant $\vec{B}$ field on the left-hand side.
1. The right-hand side $i_{\text{enc}}$ only counts currents crossing the area bounded by the loop (excluding external currents).
2. However, the left-hand side $\vec{B}$ is the *resultant* field produced by *all* currents everywhere (including external currents).
3. In high symmetry, external contributions often cancel out, but conceptually $\vec{B}$ includes them.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [sign-convention, direction, trap]
- **Source:** amperes-circuital-law-applications.md

**Front:** If a closed Amperian loop is traversed in a clockwise direction, how does the right-hand rule determine the sign of enclosed currents?
**Hint:** Curl your right-hand fingers in the direction of the loop.
**Solution:**
**Answer:** Fingers curl clockwise; thumb points *away* from you (into the page, $\otimes$), making currents into the page positive.
1. Stretching your right thumb while fingers curl clockwise points your thumb *away* from you (into the page).
2. Currents directed into the page are positive ($+$); currents directed out of the page are negative ($-$).
3. Reversing loop traversal reverses the sign convention for $i_{\text{enc}}$.

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [right-hand-rule, sign-convention, asset]
- **Source:** amperes-circuital-law-applications.md
- **Asset:** content/jee/physics/circular-motion/assets/right-hand-grip-rule.webp

**Front:** What physical relationship does the diagram in `content/jee/physics/circular-motion/assets/right-hand-grip-rule.webp` illustrate regarding currents and magnetic fields?
**Hint:** Look at the direction of the thumb and curled fingers.
**Solution:**
**Answer:** The right-hand thumb rule linking current direction to circular magnetic field lines.
1. The thumb points along the conventional current $I$.
2. The curled fingers indicate the direction of the induced magnetic field lines $\vec{B}$.
3. It establishes the orientation used in Ampere's law sign conventions.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [amperian-loop, straight-wire, asset]
- **Source:** amperes-circuital-law-applications.md
- **Asset:** assets/line-integral-straight-wire.webp

**Front:** What does the diagram `assets/line-integral-straight-wire.webp` demonstrate about the Amperian loop chosen for a straight wire?
**Hint:** Examine the geometry of the loop relative to the wire.
**Solution:**
**Answer:** A circular Amperian loop centered on a straight wire where $\vec{B}$ is tangential and constant.
1. The loop is a circle of radius $R$ lying in a plane perpendicular to the wire.
2. The magnetic field vector $\vec{B}$ is everywhere tangent to the circle, ensuring $\vec{B} \cdot d\vec{l} = B \, dl$.
3. This circular symmetry allows pulling $B$ out of the line integral.

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [mcq, amperes-law, review]
- **Source:** amperes-circuital-law-applications.quiz.json

**Front:** In Ampere's law $\oint \vec{B} \cdot d\vec{l} = \mu_0 i_{\text{enc}}$, what is the exact origin of $\vec{B}$ on the left-hand side?
**Hint:** Does it include only enclosed currents or all currents in the universe?
**Solution:**
**Answer:** $\vec{B}$ is the resultant field due to all currents anywhere in space.
1. The left-hand side field $\vec{B}$ is the total superposition of magnetic fields from all sources.
2. The right-hand side $i_{\text{enc}}$ only counts currents enclosed by the loop.
3. (Matches option B of quiz acl-1).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, hollow-cylinder, review]
- **Source:** amperes-circuital-law-applications.quiz.json

**Front:** What is the magnetic field inside an infinitely long hollow conducting cylinder of radius $R$ carrying steady current $I$ at distance $r = R/2$?
**Hint:** Check whether an Amperian loop of radius $R/2$ encloses any current.
**Solution:**
**Answer:** Zero ($0$).
1. For $r < R$, a circular Amperian loop encloses zero current ($I_e = 0$).
2. By Ampere's law, $B(2\pi r) = \mu_0(0) \implies B = 0$.
3. (Matches option C of quiz acl-2).
