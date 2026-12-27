---
deckId: "jee-physics-current-electricity-resistance-temperature-dependence-and-colour-coding-deck-01"
lessonId: "jee-physics-current-electricity-resistance-temperature-dependence-and-colour-coding"
title: "Electrical Resistance, Resistivity, and Stretching of Wires"
subject: "Physics"
chapter: "Current Electricity"
description: "Covers microscopic origin of resistance, resistivity, conductivity, and wire stretching at constant volume."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [resistance, micro-origin, relaxation-time]
- **Source:** lesson-notes

**Front:**
What physical quantity represents the average time interval between successive collisions of free electrons with positive ions in a metallic conductor?

**Hint:**
It governs how long an electron accelerates before its momentum is randomized by the lattice ion crystal.

**Solution:**
**Answer:**
1. Relaxation time ($\tau$) is the average time between collisions of charge carriers.
2. It determines electron mobility and material conductivity.


## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [resistance, microscopic, drift-velocity]
- **Source:** lesson-notes

**Front:**
Write the microscopic expression for electrical resistance $R$ of a uniform conductor in terms of number density $n$, charge $e$, mass $m$, relaxation time $\tau$, length $\ell$, and cross-sectional area $A$.

**Hint:**
Start from Ohm's law derived via current density $J = ne v_d$ and substitute $v_d = \frac{eE}{m}\tau$.

**Solution:**
**Answer:**
1. $R = \frac{m\ell}{ne^2\tau A}$
2. Here $\rho = \frac{m}{ne^2\tau}$ is the material resistivity.


## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, ohm-law, microscopic-origin]
- **Source:** lesson-notes

**Front:**
Show how Ohm's law ($V = IR$) is obtained starting from the current equation $I = neAv_d$ and drift velocity $v_d = \frac{eE}{m}\tau$.

**Hint:**
Express electric field $E$ as $V/\ell$ and current density $J = I/A$, then group terms into resistivity.

**Solution:**
**Answer:**
1. Substitute $v_d$: $I = neA \left(\frac{eE}{m}\tau\right) = \left(\frac{ne^2\tau}{m}\right)EA$.
2. Write $J = \frac{I}{A} = \sigma E$ where $\sigma = \frac{ne^2\tau}{m}$.
3. Substitute $E = \frac{V}{\ell}$ to get $\frac{I}{A} = \sigma \frac{V}{\ell} \implies V = \left(\frac{m\ell}{ne^2\tau A}\right)I = IR$.


## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [resistivity, specific-resistance, units]
- **Source:** lesson-notes

**Front:**
Define electrical resistivity ($\rho$) of a material and state its SI unit.

**Hint:**
It is the resistance offered by a unit cube of the material with unit length and unit cross-sectional area.

**Solution:**
**Answer:**
1. Resistivity $\rho = \frac{RA}{\ell}$ represents the resistance of a conductor of unit length and unit cross-sectional area.
2. SI unit: ohm-metre ($\Omega\text{-m}$).


## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conductivity, resistivity, relation]
- **Source:** lesson-notes

**Front:**
What is the relation between electrical conductivity ($\sigma$) and resistivity ($\rho$), and what is its microscopic formula in terms of $n$, $e$, $\tau$, and $m$?

**Hint:**
Conductivity is the reciprocal of resistivity, measuring how easily charge flows.

**Solution:**
**Answer:**
1. $\sigma = \frac{1}{\rho}$
2. Microscopic formula: $\sigma = \frac{ne^2\tau}{m}$ with SI unit $\text{S/m}$ or $\Omega^{-1}\text{-m}^{-1}$.


## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [resistivity, materials, order]
- **Source:** lesson-notes

**Front:**
Arrange the resistivities of alloys, conductors, and semiconductors in decreasing order.

**Hint:**
Metals conduct best, alloys have high impurity scattering, and semiconductors lie in between.

**Solution:**
**Answer:**
1. Order: $\rho_{\text{alloy}} > \rho_{\text{semiconductor}} > \rho_{\text{conductor}}$.
2. Alloys have high resistivity due to disordered lattice scattering.


## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cuboid-resistance, geometry, dimensions]
- **Source:** lesson-notes

**Asset:** assets/resistivity-geometry.webp

**Front:**
A rectangular cuboid of resistivity $\rho$ has edge lengths $a$, $b$, and $c$. What is the resistance across the faces separated by distance $c$?

**Hint:**
Identify the current path length ($\ell$) and the perpendicular cross-sectional area ($A$).

**Solution:**
**Answer:**
1. Current travels distance $\ell = c$.
2. Perpendicular cross-sectional area $A = ab$.
3. Resistance $R = \frac{\rho c}{ab}$.


## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [resistance, dimensions, cuboid, common-mistake]
- **Source:** lesson-notes

**Front:**
Why can't resistance be calculated simply as $\rho \times \text{volume}$ or $\rho \times (\text{any side length})$ without considering current direction?

**Hint:**
Resistance depends strictly on which opposite faces the terminals are connected across.

**Solution:**
**Answer:**
1. Resistance depends on the specific geometry of current flow: $R = \rho \frac{\ell}{A}$.
2. $\ell$ must be the length parallel to the current and $A$ the area perpendicular to it; interchanging them yields incorrect values.


## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [stretching-wire, length, resistance-ratio]
- **Source:** lesson-notes

**Front:**
Derive the relation between initial resistance $R_1$ and final resistance $R_2$ when a wire is stretched to length $\ell_2$ at constant volume.

**Hint:**
Use volume conservation $A_1\ell_1 = A_2\ell_2$ and $R \propto \frac{\ell}{A}$.

**Solution:**
**Answer:**
1. Since volume is constant, $\frac{A_1}{A_2} = \frac{\ell_2}{\ell_1}$.
2. Resistance ratio: $\frac{R_1}{R_2} = \frac{\rho \ell_1 / A_1}{\rho \ell_2 / A_2} = \left(\frac{\ell_1}{\ell_2}\right)\left(\frac{A_2}{A_1}\right) = \left(\frac{\ell_1}{\ell_2}\right)^2$.


## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [stretching-wire, radius, resistance-power]
- **Source:** lesson-notes

**Front:**
If a wire is stretched such that its radius changes from $r_1$ to $r_2$ at constant volume, express the new resistance $R_2$ in terms of initial resistance $R_1$ and radii.

**Hint:**
Express cross-sectional area as $A = \pi r^2$ and use volume conservation $r_1^2\ell_1 = r_2^2\ell_2$.

**Solution:**
**Answer:**
1. Length ratio $\frac{\ell_1}{\ell_2} = \left(\frac{r_2}{r_1}\right)^2$.
2. Since $\frac{R_1}{R_2} = \left(\frac{\ell_1}{\ell_2}\right)^2$, we get $\frac{R_1}{R_2} = \left(\frac{r_2}{r_1}\right)^4$.
3. Thus $R_2 = R_1 \left(\frac{r_1}{r_2}\right)^4$.


## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [stretching-wire, numerical, constant-volume]
- **Source:** lesson-notes

**Front:**
A wire of resistance $20\ \Omega$ is stretched uniformly to 3 times its original length. Calculate its new resistance.

**Hint:**
Use the formula $\frac{R_1}{R_2} = \left(\frac{\ell_1}{\ell_2}\right)^2$.

**Solution:**
**Answer:**
1. Given $\ell_2 = 3\ell_1$, so $\frac{\ell_1}{\ell_2} = \frac{1}{3}$.
2. $\frac{R_1}{R_2} = \left(\frac{1}{3}\right)^2 = \frac{1}{9}$.
3. $R_2 = 9 R_1 = 9 \times 20\ \Omega = 180\ \Omega$.


## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [small-stretch, percentage-change, approximation]
- **Source:** lesson-notes

**Front:**
A wire is stretched to increase its length by $2\%$. Using the small percentage change approximation, find the percentage increase in its resistance.

**Hint:**
For small fractional change $\frac{\Delta \ell}{\ell}$, $\frac{\Delta R}{R} \approx 2\frac{\Delta \ell}{\ell}$.

**Solution:**
**Answer:**
1. From $R \propto \ell^2$, taking differentials gives $\frac{\Delta R}{R} = 2 \frac{\Delta \ell}{\ell}$.
2. Percentage change in resistance $= 2 \times 2\% = 4\%$.


## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [stretching-wire, mass-vs-volume, common-mistake]
- **Source:** lesson-notes

**Front:**
When a wire is stretched, why is volume conservation used rather than assuming cross-sectional area remains constant?

**Hint:**
Pulling a wire to make it longer inherently pulls it thinner.

**Solution:**
**Answer:**
1. Stretching pulls the metal, reducing its cross-sectional area $A$ while increasing length $\ell$.
2. Mass and volume remain constant ($AL = \text{constant}$), unlike cutting or adding material.


## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, resistivity, visual]
- **Source:** lesson-notes

**Asset:** assets/resistivity-geometry.webp

**Front:**
Referring to the resistivity geometry diagram, how do length $\ell$ and cross-sectional area $A$ appear relative to each other?

**Hint:**
Examine the cylindrical conductor dimensions.

**Solution:**
**Answer:**
1. Length $\ell$ is measured along the axis parallel to current flow.
2. Cross-sectional area $A$ is the plane surface perpendicular to current flow.


## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [microscopic, conductivity, electron-density]
- **Source:** lesson-notes

**Front:**
How does an increase in free electron density $n$ affect the conductivity $\sigma$ of a conductor, assuming other parameters remain constant?

**Hint:**
Look at $\sigma = \frac{ne^2\tau}{m}$.

**Solution:**
**Answer:**
1. Conductivity $\sigma$ is directly proportional to $n$.
2. More free charge carriers lead to higher conductivity and lower resistivity.


## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [resistance-ratio, cuboid, edges]
- **Source:** lesson-notes

**Front:**
For a cuboid with edges $a$, $b$, and $c$, write the expression for the ratio of resistances $R_{AB} : R_{CD} : R_{EF}$ across the three pairs of opposite faces.

**Hint:**
Use $R = \rho \frac{\ell}{A}$ for each pair of faces and simplify.

**Solution:**
**Answer:**
1. $R_{AB} = \frac{\rho c}{ab}$, $R_{CD} = \frac{\rho b}{ac}$, $R_{EF} = \frac{\rho a}{bc}$.
2. Ratio is $\frac{c}{ab} : \frac{b}{ac} : \frac{a}{bc} = c^2 : b^2 : a^2$.


## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-anchor, resistivity-order, materials]
- **Source:** lesson-notes

**Front:**
Based on material classification, which category possesses the highest resistivity among conductors, semiconductors, and alloys?

**Hint:**
Alloys like nichrome or manganin are engineered to have high resistivity and low temperature coefficients.

**Solution:**
**Answer:**
1. Alloys have the highest resistivity due to alloy scattering.
2. Order: $\rho_{\text{alloy}} > \rho_{\text{semiconductor}} > \rho_{\text{conductor}}$.


## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-anchor, radius-stretch, resistance]
- **Source:** lesson-notes

**Front:**
If a wire's radius is decreased by $1\%$ upon stretching, what is the approximate percentage increase in its resistance?

**Hint:**
Use $R \propto r^{-4}$ for constant volume stretching.

**Solution:**
**Answer:**
1. $\frac{\Delta R}{R} \approx -4 \frac{\Delta r}{r}$.
2. With $\frac{\Delta r}{r} = -1\%$, $\frac{\Delta R}{R} = -4(-1\%) = 4\%$.


## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [microscopic, conductivity, derivation]
- **Source:** lesson-notes

**Front:**
Derive the expression for electrical conductivity $\sigma$ starting from current density $J = ne v_d$ and electric field $E$.

**Hint:**
Substitute $v_d = \frac{eE}{m}\tau$ into $J = ne v_d$ and equate with $J = \sigma E$.

**Solution:**
**Answer:**
1. $J = ne \left(\frac{eE}{m}\tau\right) = \left(\frac{ne^2\tau}{m}\right)E$.
2. Comparing with $J = \sigma E$ gives $\sigma = \frac{ne^2\tau}{m}$.


## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [stretching-wire, cross-section, area]
- **Source:** lesson-notes

**Front:**
A wire is stretched to double its length. By what factor does its cross-sectional area decrease?

**Hint:**
Apply volume conservation $A_1\ell_1 = A_2\ell_2$.

**Solution:**
**Answer:**
1. $A_1 \ell_1 = A_2 (2\ell_1)$.
2. $A_2 = \frac{A_1}{2}$.
3. Area decreases by a factor of 2.
