---
deckId: "jee-physics-magnetic-effects-of-current-amperes-circuital-law-applications-deck-02"
lessonId: "jee-physics-magnetic-effects-of-current-amperes-circuital-law-applications"
title: "Ampere Circuital Law and Symmetric Current Distributions Deck 2"
subject: "Physics"
chapter: "Magnetic Effects of Current"
description: "Advanced applications of Ampere's circuital law including solid cylinders, sheets, toroidal coils, and multi-wire loop integrals."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [toroid, closed-loop, magnetic-core]
- **Source:** amperes-circuital-law-applications.md

**Front:** What is a toroid, and why is it considered a self-contained magnetic containment system?
**Hint:** Think about the geometry of a solenoid bent into a closed circular ring.
**Solution:**
**Answer:** A toroid is a long solenoid bent into a circular ring; its magnetic field is entirely confined inside its core.
1. It consists of closely wound insulated wire turns around a doughnut-shaped ring (torus).
2. Because the magnetic field lines form closed concentric circles entirely within the core, no flux leaks outside.
3. Consequently, both the interior hole and the exterior space experience zero magnetic field.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [toroid, magnetic-field, radius]
- **Source:** amperes-circuital-law-applications.md

**Front:** What is the formula for the magnetic field inside the core of a toroid with $N$ total turns carrying current $I$ at radius $r$ from its center?
**Hint:** Apply Ampere's law to a circular loop of radius $r$ inside the toroid core.
**Solution:**
**Answer:** $B = \frac{\mu_0 N I}{2\pi r}$.
1. Choose a circular Amperian loop of radius $r$ inside the toroidal core.
2. The loop encloses all $N$ turns of the winding, so $I_{\text{enc}} = N I$.
3. Applying Ampere's law gives $B(2\pi r) = \mu_0 N I \implies B = \frac{\mu_0 N I}{2\pi r}$.

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [current-density, non-uniform, volume-current]
- **Source:** amperes-circuital-law-applications.md

**Front:** How is the total current $I$ related to a non-uniform current density $J(r)$ across a circular cross-section of radius $R$?
**Hint:** Integrate the current density over elementary circular rings $2\pi r \, dr$.
**Solution:**
**Answer:** $I = \int_0^R J(r) (2\pi r \, dr)$.
1. Consider an infinitesimal ring of radius $r$ and thickness $dr$ having area $dA = 2\pi r \, dr$.
2. The current through this ring is $dI = J(r) \, dA = J(r) 2\pi r \, dr$.
3. Integrating from $r = 0$ to $R$ yields the total enclosed current $I$.

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [non-uniform-cylinder, magnetic-field, integration]
- **Source:** amperes-circuital-law-applications.md

**Front:** A long solid cylinder of radius $R$ carries a non-uniform current density $J = \alpha r$. What is the magnetic field inside the cylinder at radius $r < R$?
**Hint:** First integrate $J = \alpha r$ to find the enclosed current $I_e$ within radius $r$.
**Solution:**
**Answer:** $B = \frac{\mu_0 \alpha r^2}{3}$.
1. Enclosed current $I_e = \int_0^r (\alpha r') (2\pi r' \, dr') = 2\pi \alpha \frac{r^3}{3}$.
2. Apply Ampere's law: $B(2\pi r) = \mu_0 \left(2\pi \alpha \frac{r^3}{3}\right)$.
3. Simplify to get $B = \frac{\mu_0 \alpha r^2}{3}$.

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [coaxial-cable, outer-shell, magnetic-field]
- **Source:** amperes-circuital-law-applications.md

**Front:** For a coaxial cable with an inner wire and outer shell of inner radius $b$ and outer radius $c$ carrying equal current $i_0$, what is the magnetic field in the region $b < x < c$?
**Hint:** Account for the fraction of the outer shell's current enclosed at radius $x$.
**Solution:**
**Answer:** $B = \frac{\mu_0 i_0 (c^2 + x^2 - 2b^2)}{2\pi x (c^2 - b^2)}$.
1. Enclosed current includes the entire inner wire ($i_0$) plus the fractional area of the outer shell: $i_0 \frac{x^2 - b^2}{c^2 - b^2}$.
2. Total enclosed current $I_{\text{enc}} = i_0 \left(1 + \frac{x^2 - b^2}{c^2 - b^2}\right) = i_0 \frac{c^2 + x^2 - 2b^2}{c^2 - b^2}$.
3. Dividing by $2\pi x$ gives the formula for $B$.

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [infinite-sheet, derivation, amperes-law]
- **Source:** amperes-circuital-law-applications.md

**Front:** Outline the derivation of the magnetic field near an infinite flat conducting sheet carrying linear current density $j$.
**Hint:** Use a rectangular loop straddling the sheet symmetrically.
**Solution:**
**Answer:** Apply Ampere's law to a rectangular loop of side $l$ straddling the sheet.
1. The magnetic field is parallel to the sheet and directed oppositely on either side.
2. Circulation around the rectangular loop gives $\oint \vec{B} \cdot d\vec{l} = 2Bl$.
3. Enclosed current is $j l$, so $2Bl = \mu_0 j l \implies B = \frac{\mu_0 j}{2}$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [toroid, derivation, amperes-law]
- **Source:** amperes-circuital-law-applications.md

**Front:** Outline the derivation of the magnetic field inside a toroid core of radius $r$ with $N$ total turns and current $I$.
**Hint:** Use a circular Amperian loop of radius $r$ inside the core.
**Solution:**
**Answer:** Apply Ampere's law around a circular loop of radius $r$ concentric with the toroid.
1. By symmetry, magnetic field lines are concentric circles of radius $r$ inside the core with constant magnitude $B$.
2. The line integral evaluates to $\oint \vec{B} \cdot d\vec{l} = B(2\pi r)$.
3. Equate to $\mu_0 N I$ (since $N$ turns pierce the loop) to get $B = \frac{\mu_0 N I}{2\pi r}$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [magnetic-shielding, coaxial-cable, application]
- **Source:** amperes-circuital-law-applications.md

**Front:** Why are coaxial cables widely used for high-frequency signal transmission in terms of magnetic shielding?
**Hint:** Consider the net current enclosed outside the cable shield.
**Solution:**
**Answer:** Equal and opposite currents in the inner wire and outer shield cancel external magnetic fields ($B = 0$).
1. The inner conductor carries signal current $+I$ and the outer braid carries return current $-I$.
2. Any external loop encloses net current $I_{\text{enc}} = +I - I = 0$.
3. This completely prevents electromagnetic interference and external magnetic pickup.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [solenoid, toroid, comparison]
- **Source:** amperes-circuital-law-applications.md

**Front:** What is the primary advantage of a toroid over a straight finite solenoid in magnetic confinement?
**Hint:** Think about flux leakage at the ends of a solenoid.
**Solution:**
**Answer:** A toroid eliminates end effects and magnetic flux leakage entirely.
1. A straight finite solenoid has open ends where magnetic field lines diverge, causing flux leakage.
2. A toroid forms a continuous closed loop with no ends, trapping all magnetic flux inside the core.

## Card 10
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [uniform-vs-non-uniform, cylinder, magnetic-field]
- **Source:** amperes-circuital-law-applications.md

**Front:** Contrast how the internal magnetic field $B(r)$ scales with radius $r$ for a uniformly distributed solid cylinder versus a non-uniform cylinder with $J = \alpha r$.
**Hint:** Compare $B \propto r$ with $B \propto r^2$.
**Solution:**
**Answer:** Uniform current gives $B \propto r$, whereas $J = \alpha r$ gives $B \propto r^2$.
1. For uniform current density, enclosed current grows as $r^2$, making $B \propto r$.
2. For $J = \alpha r$, enclosed current grows as $r^3$, making $B \propto r^2$.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sheet-vs-wire, magnetic-field, decay]
- **Source:** amperes-circuital-law-applications.md

**Front:** Compare the distance dependence of the magnetic field for an infinite straight wire versus an infinite flat current sheet.
**Hint:** Recall $B \propto 1/r$ for a wire and $B$ is constant for a sheet.
**Solution:**
**Answer:** Wire field decays inversely with distance ($1/r$), while sheet field is independent of distance.
1. For a straight wire, $B = \frac{\mu_0 i}{2\pi r}$ decreases with distance $r$.
2. For an infinite sheet, $B = \frac{\mu_0 j}{2}$ remains constant regardless of distance $d$.

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [toroid-turns, radius-dependence, trap]
- **Source:** amperes-circuital-law-applications.md

**Front:** Is the magnetic field inside a toroid uniform across its cross-section (from inner radius $R_1$ to outer radius $R_2$)? Explain.
**Hint:** Check the radius dependence in $B = \frac{\mu_0 N I}{2\pi r}$.
**Solution:**
**Answer:** No, the field is non-uniform because $B$ varies inversely with radius $r$ ($B \propto 1/r$).
1. The formula $B = \frac{\mu_0 N I}{2\pi r}$ depends explicitly on distance $r$ from the central axis.
2. Therefore, the field is slightly stronger near the inner radius $R_1$ than near the outer radius $R_2$.

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [current-density-integral, radius-power, trap]
- **Source:** amperes-circuital-law-applications.md

**Front:** When calculating enclosed current for $J = \alpha r$, why can't we simply multiply $J$ by $\pi r^2$?
**Hint:** Current density $J$ is not constant across the area.
**Solution:**
**Answer:** Because $J$ varies with radius $r$, requiring integration over elementary rings $2\pi r \, dr$.
1. Multiplying variable $J$ by area $\pi r^2$ assumes $J$ is uniform.
2. Since $J = \alpha r$ changes with position, we must integrate $dI = J(r)(2\pi r \, dr)$.

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [coaxial-cable, cross-section, asset]
- **Source:** amperes-circuital-law-applications.md

**Front:** What cross-sectional regions are typically analyzed when applying Ampere's law to a coaxial cable?
**Hint:** Inner core, between conductors, inside outer shell, and outside cable.
**Solution:**
**Answer:** Four distinct regions: inside inner wire ($r < a$), between conductors ($a < r < b$), inside outer shell ($b < r < c$), and outside cable ($r > c$).
1. Region 1 ($r < a$): Encloses partial inner wire current.
2. Region 2 ($a < r < b$): Encloses full inner wire current ($+I$).
3. Region 3 ($b < r < c$): Encloses inner wire plus fractional outer shell current.
4. Region 4 ($r > c$): Encloses net zero current ($+I - I = 0$).

## Card 15
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [toroid-winding, magnetic-flux, asset]
- **Source:** amperes-circuital-law-applications.md
- **Asset:** content/jee/physics/circular-motion/assets/right-hand-grip-rule.webp

**Front:** How do right-hand winding rules apply to determining the magnetic field direction inside a toroid core?
**Hint:** Curl fingers along current in the windings.
**Solution:**
**Answer:** Curling right-hand fingers in the direction of current in the toroid turns points the thumb along the internal magnetic field direction.
1. Follow the current as it circulates around the toroidal core.
2. Curl your right-hand fingers in that current direction.
3. Your thumb points along the circular magnetic field lines inside the core.

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, infinite-sheet, review]
- **Source:** amperes-circuital-law-applications.quiz.json

**Front:** What is the magnetic field magnitude at distance $d$ from an infinite flat conducting sheet with linear current density $j$?
**Hint:** Use rectangular Amperian loop $2Bl = \mu_0 j l$.
**Solution:**
**Answer:** $\frac{\mu_0 j}{2}$.
1. Applying Ampere's law to a rectangular loop straddling the sheet gives $2Bl = \mu_0 j l$.
2. Solving for $B$ yields $\frac{\mu_0 j}{2}$ (independent of distance $d$).
3. (Matches option C of quiz acl-4).

## Card 17
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [mcq, coaxial-cable, review]
- **Source:** amperes-circuital-law-applications.quiz.json

**Front:** In a coaxial cable with inner wire radius $a$, outer shell inner radius $b$ and outer radius $c$ carrying equal current $i_0$, what is $B$ for $b < x < c$?
**Hint:** Enclosed current is $i_0$ plus fractional outer shell current.
**Solution:**
**Answer:** $\frac{\mu_0 i_0 (c^2 + x^2 - 2b^2)}{2\pi x (c^2 - b^2)}$.
1. Enclosed current is $i_{\text{net}} = i_0 + i_0 \frac{x^2 - b^2}{c^2 - b^2} = i_0 \frac{c^2 + x^2 - 2b^2}{c^2 - b^2}$.
2. Dividing by $2\pi x$ yields the formula.
3. (Matches option B of quiz acl-5).

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [mcq, non-uniform-cylinder, review]
- **Source:** amperes-circuital-law-applications.quiz.json

**Front:** A cylinder with $J = \alpha r$ and a uniform cylinder of radius $R$ have equal $B$ at $r = R$. What is the ratio $B_{\text{non-uniform}} / B_{\text{uniform}}$ at $r = R/2$?
**Hint:** Compare $(r/R)^2$ with $(r/R)$.
**Solution:**
**Answer:** $\frac{1}{2}$.
1. Non-uniform field scales as $r^2$, so at $r = R/2$ it is $(1/2)^2 = 1/4$ of $B(R)$.
2. Uniform field scales as $r$, so at $r = R/2$ it is $1/2$ of $B(R)$.
3. Ratio is $(1/4) / (1/2) = 1/2$. (Matches option A of quiz acl-6).

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [circulation, multiple-wires, formula]
- **Source:** amperes-circuital-law-applications.md

**Front:** How is the circulation $\oint \vec{B} \cdot d\vec{l}$ evaluated when a closed loop encloses multiple wires carrying currents $I_1, I_2, I_3$ with varying directions?
**Hint:** Use algebraic sum based on right-hand rule sign convention.
**Solution:**
**Answer:** $\oint \vec{B} \cdot d\vec{l} = \mu_0 \sum I_{\text{enc}}$ with signed currents.
1. Assign positive sense to the loop and use right-hand rule for positive current direction.
2. Sum all enclosed currents algebraically taking direction into account.
3. Multiply the net sum by $\mu_0$.

## Card 20
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [sign-convention, loop-sense, definition]
- **Source:** amperes-circuital-law-applications.md

**Front:** According to the right-hand thumb sign convention for Amperian loops, if a loop is traversed anticlockwise, which direction of current is considered positive?
**Hint:** Curl your right-hand fingers anticlockwise and observe your thumb.
**Solution:**
**Answer:** Upward (or out of the page, towards you).
1. Curl your right-hand fingers in the direction of the anticlockwise loop arrow.
2. Your stretched right thumb points upwards (out of the page).
3. Therefore, currents directed outwards/upwards are positive ($+$).
