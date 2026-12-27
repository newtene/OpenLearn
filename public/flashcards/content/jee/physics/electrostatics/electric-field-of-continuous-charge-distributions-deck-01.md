---
deckId: "jee-physics-electrostatics-electric-field-of-continuous-charge-distributions-deck-01"
lessonId: "jee-physics-electrostatics-electric-field-of-continuous-charge-distributions"
title: "Continuous Charge Distributions and Line Charges"
subject: "Physics"
chapter: "Electrostatics"
description: "Flashcards covering linear, surface, and volume charge densities, finite line charges, infinite line charges, and semi-infinite wires."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [charge-density, electrostatics, linear-charge-density]
- **Source:** Electric Field of Continuous Charge Distributions (Introduction)
- **Asset:** assets/line-charge-integration.webp

**Front:** What is linear charge density ($\lambda$), what are its SI units, and for what dimensional geometries is it used?

**Hint:** Think about how charge is distributed along 1-dimensional objects like straight wires or circular rings.

**Solution:**
**Answer:** Linear charge density $\lambda = \frac{dq}{dl}$ represents the charge per unit length, measured in coulombs per metre ($\text{C/m}$), and is used exclusively for 1-dimensional continuous charge geometries such as straight wires, curved arcs, and thin rings.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [charge-density, surface-charge-density]
- **Source:** Electric Field of Continuous Charge Distributions (Introduction)

**Front:** Define surface charge density ($\sigma$), its SI units, and typical physical systems where it applies.

**Hint:** Consider 2-dimensional boundaries or thin flat plates and discs.

**Solution:**
**Answer:** Surface charge density $\sigma = \frac{dq}{dA}$ is the charge per unit surface area, measured in coulombs per square metre ($\text{C/m}^2$), applied to 2-dimensional structures such as flat circular discs, conducting shells, and infinite sheets.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [charge-density, volume-charge-density]
- **Source:** Electric Field of Continuous Charge Distributions (Introduction)

**Front:** What is volume charge density ($\rho$), what is its unit, and when is it necessary?

**Hint:** Think about 3-dimensional bulk materials like thick slabs or solid spheres.

**Solution:**
**Answer:** Volume charge density $\rho = \frac{dq}{dV}$ is the charge per unit volume, measured in coulombs per cubic metre ($\text{C/m}^3$), required for 3-dimensional bulk distributions like thick insulating slabs and solid spheres.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [line-charge, finite-wire, electric-field]
- **Source:** Electric Field of Continuous Charge Distributions (Finite Line Charge of Uniform Linear Density $\lambda$)
- **Asset:** assets/line-charge-integration.webp

**Front:** What are the general formulas for the perpendicular component ($E_x$) and parallel component ($E_y$) of the electric field at distance $r$ from a finite straight wire with ends at angles $\theta_1$ and $\theta_2$?

**Hint:** Recall the integration of $dE\cos\theta$ and $dE\sin\theta$ over angle limits $-\theta_2$ to $+\theta_1$.

**Solution:**
**Answer:** The perpendicular component is $E_x = \frac{k\lambda}{r}(\sin\theta_1 + \sin\theta_2)$ and the parallel component is $E_y = \frac{k\lambda}{r}(\cos\theta_2 - \cos\theta_1)$, where $k = \frac{1}{4\pi\varepsilon_0}$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [infinite-line-charge, electric-field]
- **Source:** Electric Field of Continuous Charge Distributions (Infinitely Long Line Charge)

**Front:** Give the exact formula for the electric field at a perpendicular distance $r$ from an infinitely long straight wire carrying uniform linear charge density $\lambda$.

**Hint:** Substitute $\theta_1 = \theta_2 = 90^\circ$ into the finite wire formula.

**Solution:**
**Answer:** The electric field of an infinite line charge is $E = \frac{2k\lambda}{r} = \frac{\lambda}{2\pi\varepsilon_0 r}$, pointing purely radially outward (or inward if $\lambda < 0$).

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [semi-infinite-wire, electric-field]
- **Source:** Electric Field of Continuous Charge Distributions (Semi-Infinite Line Charge)

**Front:** What are the components $E_x$ and $E_y$ and the net magnitude $E_{\text{net}}$ of the electric field at a perpendicular distance $r$ from the end point of a semi-infinite straight wire?

**Hint:** Set $\theta_1 = 90^\circ$ and $\theta_2 = 0^\circ$ in the finite wire formulas.

**Solution:**
**Answer:** The components are $E_x = \frac{k\lambda}{r}$ and $E_y = \frac{k\lambda}{r}$, yielding a net magnitude $E_{\text{net}} = \frac{\sqrt{2}k\lambda}{r}$ directed at $45^\circ$ to the perpendicular line.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [line-charge, integration, differential-element]
- **Source:** Electric Field of Continuous Charge Distributions (Finite Line Charge of Uniform Linear Density $\lambda$)

**Front:** Outline the substitution steps used to integrate $dE_x = \frac{k\lambda \cos\theta\,dx}{r^2 + x^2}$ for a finite wire by changing variable $x$ to angle $\theta$.

**Hint:** Use the right triangle relation between $x$, perpendicular distance $r$, and angle $\theta$.

**Solution:**
**Answer:** 
1. Substitute $x = r\tan\theta$, so differential $dx = r\sec^2\theta\,d\theta$.
2. Note that $r^2 + x^2 = r^2(1 + \tan^2\theta) = r^2\sec^2\theta$.
3. Substitute into the integral: $\frac{k\lambda(r\sec^2\theta\,d\theta)}{r^2\sec^2\theta}\cos\theta = \frac{k\lambda}{r}\cos\theta\,d\theta$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [infinite-line-charge, symmetry]
- **Source:** Electric Field of Continuous Charge Distributions (Infinitely Long Line Charge)

**Front:** Explain why the parallel component $E_y$ vanishes for an infinitely long uniform line charge.

**Hint:** Consider the symmetry of elements located at equal distances above and below the perpendicular drop point $A$.

**Solution:**
**Answer:** By symmetry, for every differential charge element $dq$ at distance $+y$ above point $A$, there is an identical element at $-y$ below $A$ that produces an equal and opposite parallel component $dE_y$, causing all parallel contributions to cancel out completely.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [asymmetric-wire, problem-solving]
- **Source:** Electric Field of Continuous Charge Distributions (Example 1: Electric Field of an Asymmetric Long Wire)

**Front:** A long straight wire extends to $+\infty$ upward ($\theta_1 = 90^\circ$), but its lower end stops such that $\theta_2 = -37^\circ$ relative to the perpendicular. Find $E_x$ and $E_y$.

**Hint:** Use $\sin(-37^\circ) = -3/5$ and $\cos(-37^\circ) = 4/5$ in the finite wire formulas.

**Solution:**
**Answer:** $E_x = \frac{k\lambda}{r}(1 - \frac{3}{5}) = \frac{2k\lambda}{5r}$ and $E_y = \frac{k\lambda}{r}(\frac{4}{5} - 0) = \frac{4k\lambda}{5r}$.

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [distance-dependence, inverse-linear]
- **Source:** Electric Field of Continuous Charge Distributions (Infinitely Long Line Charge)

**Front:** How does the electric field magnitude $E$ change if you double the perpendicular distance $r$ from an infinitely long uniform line charge?

**Hint:** Examine the proportionality $E \propto \frac{1}{r}$.

**Solution:**
**Answer:** The electric field magnitude is halved ($E$ becomes $\frac{E_0}{2}$), because $E$ is inversely proportional to the first power of distance $r$ for an infinite line charge.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [point-charge, line-charge, distance-scaling]
- **Source:** Electric Field of Continuous Charge Distributions (Infinitely Long Line Charge & Introduction)

**Front:** Contrast the distance dependence of the electric field for a point charge versus an infinitely long line charge.

**Hint:** Compare $E \propto \frac{1}{r^2}$ with $E \propto \frac{1}{r}$.

**Solution:**
**Answer:** A point charge electric field falls off as $E \propto \frac{1}{r^2}$ (inverse-square law), whereas an infinite line charge electric field falls off much slower as $E \propto \frac{1}{r}$ (inverse-linear law) due to the extended accumulation of charge.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [finite-wire, infinite-wire, limit]
- **Source:** Electric Field of Continuous Charge Distributions (Infinitely Long Line Charge)

**Front:** Under what geometric condition does the general finite wire formula reduce to the infinite line charge formula?

**Hint:** Consider what happens to viewing angles $\theta_1$ and $\theta_2$ when length $L \gg r$.

**Solution:**
**Answer:** When the length of the wire is much greater than the perpendicular distance $r$ ($L \gg r$), the viewing angles to both ends approach $90^\circ$ ($\theta_1 \to 90^\circ$, $\theta_2 \to 90^\circ$), reducing $\frac{k\lambda}{r}(\sin\theta_1 + \sin\theta_2)$ to $\frac{2k\lambda}{r}$.

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, angles, sign-convention]
- **Source:** Electric Field of Continuous Charge Distributions (Common Mistakes and JEE Traps)

**Front:** What is the common mistake when computing $E_x$ for a finite wire whose ends lie on the same side of the perpendicular drop point $P$, and how do you avoid it?

**Hint:** Remember that angles measured on opposite sides of the perpendicular have opposite signs.

**Solution:**
**Answer:** The trap is treating both angles as positive. If an end does not cross the perpendicular line, its angle is measured in the opposite sense (e.g., negative $\theta_2$), so $\sin\theta_2$ must be subtracted or assigned the correct negative sign.

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, integration, line-charge]
- **Source:** Electric Field of Continuous Charge Distributions (Finite Line Charge of Uniform Linear Density $\lambda$)
- **Asset:** assets/line-charge-integration.webp

**Front:** In the geometric integration diagram for a finite line charge, what does the variable $x$ represent and how is the distance from element $dq$ to field point $P$ expressed?

**Hint:** Look at the right-angled triangle formed by perpendicular distance $r$, coordinate $x$, and hypotenuse to $P$.

**Solution:**
**Answer:** $x$ represents the longitudinal distance along the wire from the foot of the perpendicular $A$ to the charge element $dq$, and the hypotenuse distance from $dq$ to $P$ is $\sqrt{r^2 + x^2}$.

## Card 15
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derivative, line-charge]
- **Source:** Electric Field of Continuous Charge Distributions (Quick Check 1 & Quiz ecd-1)

**Front:** A straight wire of infinite length carries uniform linear charge density $\lambda$. If $r = 0.1\text{ m}$ and $\lambda = 2\mu\text{C/m}$, what is the magnitude of $E$ at distance $r$? ($k = 9 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$)

**Hint:** Use $E = \frac{2k\lambda}{r}$.

**Solution:**
**Answer:** $E = \frac{2(9 \times 10^9)(2 \times 10^{-6})}{0.1} = \frac{3.6 \times 10^4}{0.1} = 3.6 \times 10^5\text{ N/C}$.

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [charge-densities, summary]
- **Source:** Electric Field of Continuous Charge Distributions (Introduction & Quick Summary Table)

**Front:** Summarize the three standard charge densities ($\lambda$, $\sigma$, $\rho$), their symbols, and their corresponding dimensional dimensions.

**Hint:** 1D is length, 2D is area, 3D is volume.

**Solution:**
**Answer:** 
1. Linear charge density $\lambda = \frac{dq}{dl}$ (1D, $\text{C/m}$).
2. Surface charge density $\sigma = \frac{dq}{dA}$ (2D, $\text{C/m}^2$).
3. Volume charge density $\rho = \frac{dq}{dV}$ (3D, $\text{C/m}^3$).

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [finite-wire, parallel-component]
- **Source:** Electric Field of Continuous Charge Distributions (Finite Line Charge of Uniform Linear Density $\lambda$)

**Front:** Under what exact physical condition will the parallel electric field component $E_y$ of a finite wire be identically zero?

**Hint:** Look at the symmetry of $\theta_1$ and $\theta_2$ in $E_y = \frac{k\lambda}{r}(\cos\theta_2 - \cos\theta_1)$.

**Solution:**
**Answer:** $E_y = 0$ when $\theta_1 = \theta_2$, which occurs when the field point $P$ lies on the perpendicular bisector of the finite wire, making the upper and lower halves symmetric.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [semi-infinite-wire, direction]
- **Source:** Electric Field of Continuous Charge Distributions (Semi-Infinite Line Charge)

**Front:** What is the angle of the net electric field vector with respect to the perpendicular line for a semi-infinite wire starting at the foot of the perpendicular?

**Hint:** Compare $E_x$ and $E_y$ for $\theta_1 = 90^\circ$ and $\theta_2 = 0^\circ$.

**Solution:**
**Answer:** Since $E_x = \frac{k\lambda}{r}$ and $E_y = \frac{k\lambda}{r}$ are equal, $\tan\phi = \frac{E_y}{E_x} = 1$, so the net electric field vector makes an angle of $45^\circ$ with the perpendicular line.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [units, dimensions, proportionality]
- **Source:** Electric Field of Continuous Charge Distributions (Infinitely Long Line Charge)

**Front:** A student claims that for an infinite line charge, doubling the charge density $\lambda$ quadruples the electric field $E$. Is this correct?

**Hint:** Check $E = \frac{2k\lambda}{r}$.

**Solution:**
**Answer:** Incorrect. The electric field $E = \frac{2k\lambda}{r}$ is directly proportional to $\lambda$ ($E \propto \lambda$), so doubling $\lambda$ only doubles the electric field, not quadruples it.

## Card 20
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [line-field, decay-rate]
- **Source:** Electric Field of Continuous Charge Distributions (Infinitely Long Line Charge & Introduction)

**Front:** Why does the electric field of an infinite line charge drop off as $\frac{1}{r}$ rather than $\frac{1}{r^2}$?

**Hint:** Consider how the number of contributing charge elements at distance $R$ scales in a cylindrical vs spherical shell.

**Solution:**
**Answer:** As distance $r$ increases, the cylindrical surface area enclosing the field grows in proportion to $r$ ($2\pi r L$), whereas for a point charge, the spherical area grows as $r^2$. Flux conservation forces $E \times (2\pi r L) \propto \lambda L$, resulting in $E \propto \frac{1}{r}$.
