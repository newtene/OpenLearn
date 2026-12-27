---
deckId: "jee-physics-center-of-mass-momentum-and-collision-com-continuous-bodies-deck-01"
lessonId: "jee-physics-center-of-mass-momentum-and-collision-com-continuous-bodies"
title: "Center of Mass of Continuous Mass Distributions Deck 1"
subject: "Physics"
chapter: "Center of Mass Momentum and Collision"
description: "Foundational definitions, symmetry rules, 1D rods, and basic continuous mass integrals."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [com, continuous-bodies, definition]
- **Source:** com-continuous-bodies.md - Introduction

**Front:** What physical significance does the center of mass (COM) hold for a continuous extended body, such as a wooden ruler or a cricket bat?
**Hint:** Think about balancing an object on a single finger and how mass is distributed around a representative point.
**Solution:**
**Answer:** 
1. The center of mass is the single representative point where the entire mass of an extended body can be considered concentrated for translational motion.
2. When supported at its COM (e.g., resting on a finger), the net torque due to gravity about that point is zero, allowing stable balancing.
3. For asymmetrical objects like a cricket bat, the COM shifts toward the heavier, thicker end.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [com, continuous-bodies, formula]
- **Source:** com-continuous-bodies.md - From Discrete Particles to Continuous Bodies

**Front:** How does the discrete center of mass position vector $\vec{r}_{cm} = \frac{1}{M}\sum m_i \vec{r}_i$ transition to continuous mass distributions in calculus?
**Hint:** Replace the discrete summation symbol $\sum$ with an integral and individual mass points $m_i$ with differential mass elements $dm$.
**Solution:**
**Answer:** 
1. The discrete sum over point masses $\sum m_i \vec{r}_i$ becomes an integral over mass elements: $\int \vec{r}\,dm$.
2. The total mass $M = \sum m_i$ becomes the integral of the differential mass elements: $M = \int dm$.
3. The continuous position vector formula is $\vec{r}_{cm} = \frac{1}{M}\int \vec{r}\,dm$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [com, continuous-bodies, cartesian-coordinates, formula]
- **Source:** com-continuous-bodies.md - From Discrete Particles to Continuous Bodies

**Front:** Write down the three scalar Cartesian coordinate formulas ($x_{cm}$, $y_{cm}$, $z_{cm}$) for the center of mass of a 3D continuous body.
**Hint:** Break the position vector $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$ into its three perpendicular components under the integral.
**Solution:**
**Answer:** 
1. For the $x$-coordinate: $x_{cm} = \frac{\int x\,dm}{\int dm}$
2. For the $y$-coordinate: $y_{cm} = \frac{\int y\,dm}{\int dm}$
3. For the $z$-coordinate: $z_{cm} = \frac{\int z\,dm}{\int dm}$ where $\int dm = M$ is the total mass of the body.

---

## Card 4
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [com, continuous-bodies, symmetry, rules]
- **Source:** com-continuous-bodies.md - Symmetry Rules

**Front:** State the axis symmetry rule for locating the center of mass without performing explicit integration.
**Hint:** Consider what happens to the sum of positive and negative position moments when a body has a mirror-image mass distribution across a coordinate axis.
**Solution:**
**Answer:** 
1. If an object has a symmetric mass distribution about a coordinate axis (e.g., the $x$-axis), every mass element $dm$ at $+y$ has an identical mass element at $-y$.
2. Their perpendicular moments cancel out pairwise in the integral $\int y\,dm$.
3. Therefore, the COM coordinate perpendicular to the axis of symmetry is zero ($y_{cm} = 0$).

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [com, continuous-bodies, density, definition]
- **Source:** com-continuous-bodies.md - Types of Mass Distributions

**Front:** Define linear mass density ($\lambda$), surface mass density ($\sigma$), and volume mass density ($\rho$), along with their differential mass elements ($dm$).
**Hint:** Think of mass per unit length, area, and volume respectively for 1D, 2D, and 3D objects.
**Solution:**
**Answer:** 
1. Linear mass density $\lambda = \frac{dm}{dx}$ (units $\text{kg/m}$), with $dm = \lambda\,dx$ for 1D objects.
2. Surface mass density $\sigma = \frac{dm}{dA}$ (units $\text{kg/m}^2$), with $dm = \sigma\,dA$ for 2D objects.
3. Volume mass density $\rho = \frac{dm}{dV}$ (units $\text{kg/m}^3$), with $dm = \rho\,dV$ for 3D objects.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, rod, derivation]
- **Source:** com-continuous-bodies.md - Example 1: Uniform Rod

**Front:** Derive the center of mass $x_{CM}$ of a uniform rod of mass $M$ and length $L$ lying along the $x$-axis from $x = 0$ to $x = L$.
**Hint:** Set $\lambda = M/L$, express $dm = \lambda\,dx$, and evaluate the definite integral $\int_0^L x\,dm / M$.
**Solution:**
**Answer:** 
1. Linear density is constant: $\lambda = \frac{M}{L}$, so $dm = \frac{M}{L}\,dx$.
2. Set up the integral: $x_{CM} = \frac{1}{M}\int_0^L x \left(\frac{M}{L}\,dx\right) = \frac{1}{L}\int_0^L x\,dx$.
3. Evaluate the integral: $\frac{1}{L}\left[\frac{x^2}{2}\right]_0^L = \frac{L^2}{2L} = \frac{L}{2}$.
4. Conclusion: The COM is at $\left(\frac{L}{2}, 0, 0\right)$, exactly at the geometric center.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, rod, application]
- **Source:** com-continuous-bodies.md - Example 1: Uniform Rod / MCQ 1

**Front:** A uniform rod of length $L = 6\text{ m}$ lies along the $x$-axis from $x = 0$ to $x = 6\text{ m}$. What are the coordinates of its center of mass?
**Hint:** Use the result $x_{CM} = L/2$ for a uniform rod placed between $0$ and $L$.
**Solution:**
**Answer:** 
1. For a uniform rod of length $L$ from $x = 0$ to $x = L$, the center of mass is located at $x_{CM} = \frac{L}{2}$.
2. Substituting $L = 6\text{ m}$: $x_{CM} = \frac{6}{2} = 3\text{ m}$.
3. By symmetry along the rod axis, $y_{CM} = 0$ and $z_{CM} = 0$.
4. Final coordinates: $(3\text{ m}, 0, 0)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, non-uniform-rod, derivation]
- **Source:** com-continuous-bodies.md - Example 2: Non-Uniform Rod

**Front:** A rod of length $L$ lies along the $x$-axis from $x = 0$ to $x = L$ with linear mass density $\lambda = Rx$ (where $R$ is a positive constant). Derive its center of mass $x_{COM}$.
**Hint:** Note that total mass $M = \int_0^L \lambda\,dx$ must be evaluated explicitly because density is non-constant.
**Solution:**
**Answer:** 
1. Elemental mass is $dm = \lambda\,dx = Rx\,dx$.
2. Set up the COM ratio: $x_{COM} = \frac{\int_0^L x(Rx\,dx)}{\int_0^L Rx\,dx}$.
3. Evaluate numerator and denominator: $\int_0^L x^2\,dx = \frac{L^3}{3}$ and $\int_0^L x\,dx = \frac{L^2}{2}$.
4. Simplify: $x_{COM} = \frac{L^3/3}{L^2/2} = \frac{2L}{3}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, non-uniform-rod, application]
- **Source:** com-continuous-bodies.md - Example 2: Non-Uniform Rod

**Front:** A $9\text{ m}$ long non-uniform rod lies along the $x$-axis from $x = 0$ to $x = 9\text{ m}$ with linear mass density $\lambda = 2x$. Calculate the $x$-coordinate of its center of mass.
**Hint:** Apply the formula $x_{COM} = \frac{2L}{3}$ derived for linear density proportional to position (${\lambda = Rx}$).
**Solution:**
**Answer:** 
1. The density profile $\lambda = 2x$ matches the form $\lambda = Rx$ with $R = 2$ and length $L = 9\text{ m}$.
2. Using the derived formula for linear density $\lambda \propto x$: $x_{COM} = \frac{2L}{3}$.
3. Substitute $L = 9\text{ m}$: $x_{COM} = \frac{2(9)}{3} = 6\text{ m}$.
4. The center of mass is shifted toward the heavier end at $x = 6\text{ m}$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, uniform-vs-non-uniform, comparison]
- **Source:** com-continuous-bodies.md - Example 1 & Example 2

**Front:** Compare the center of mass positions for a uniform rod ($\lambda = \text{constant}$) versus a non-uniform rod ($\lambda = Rx$) of the same length $L$, both spanning $x = 0$ to $x = L$.
**Hint:** Compare $L/2$ with $2L/3$ and consider where the mass is concentrated in each case.
**Solution:**
**Answer:** 
1. Uniform rod ($\lambda = \text{const}$): Mass is symmetrically distributed, placing COM exactly at the midpoint $x_{CM} = \frac{L}{2}$.
2. Non-uniform rod ($\lambda = Rx$): Mass increases linearly with $x$, making the right half heavier.
3. Consequently, the COM shifts toward the heavier end to $x_{COM} = \frac{2L}{3} \approx 0.67L$.
4. Physical takeaway: The center of mass always shifts toward the region of higher mass density.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [com, continuous-bodies, balance, diagram]
- **Asset:** assets/com-balance-support.webp
- **Source:** com-continuous-bodies.md - Introduction

**Front:** Referring to the balancing object diagram, what is the geometric relationship between the support point $P$ and the center of mass $C$ when an extended body is in stable equilibrium?
**Hint:** Look at the vertical alignment of the support point and the center of mass in the balance illustration.
**Solution:**
**Answer:** 
1. In stable equilibrium under gravity, the center of mass $C$ must lie on the exact same vertical plumb line directly below the support point $P$.
2. This alignment ensures that the normal reaction force at the support point and the downward gravitational force acting at $C$ are collinear, producing zero net torque.

---

## Card 12
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, plumb-line, diagram]
- **Asset:** assets/com-plumb-line-2d.webp
- **Source:** com-continuous-bodies.md - From Discrete Particles to Continuous Bodies

**Front:** Explain the experimental plumb-line method shown in the diagram for finding the center of mass of an irregular 2D lamina.
**Hint:** Think about suspending a flat plate from two different pivot points and tracing the vertical line of gravity each time.
**Solution:**
**Answer:** 
1. Suspend the irregular plate freely from a pivot point $P$ and let it hang alongside a weighted plumb line.
2. Trace the vertical line marked by the plumb line on the plate.
3. Repeat the suspension from a second distinct pivot point and trace the new vertical line.
4. The unique intersection point of these two plumb lines gives the center of mass of the 2D lamina.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, trap, integration-limits]
- **Source:** com-continuous-bodies.md - From Discrete Particles to Continuous Bodies

**Front:** **JEE Trap:** A student sets up the center of mass integral for a rod of length $L$ as $x_{cm} = \frac{\int_{-L/2}^{L/2} x\,dm}{\int dm}$. What common mistake did they make, and how does it affect the result if the rod is placed from $x = 0$ to $x = L$?
**Hint:** Check whether the coordinate system origin matches the integration limits chosen by the student.
**Solution:**
**Answer:** 
1. The student mismatched the rod's physical placement ($0$ to $L$) with symmetric integration limits ($-\frac{L}{2}$ to $\frac{L}{2}$).
2. For a rod spanning $0$ to $L$, the correct limits are $0$ to $L$, yielding $x_{cm} = L/2$.
3. If integrated from $-\frac{L}{2}$ to $\frac{L}{2}$, the origin is assumed at the rod's center, yielding $x_{cm} = 0$.
4. Always align your integration limits strictly with your chosen coordinate system origin.

---

## Card 14
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [com, continuous-bodies, quiz, practice]
- **Source:** com-continuous-bodies.quiz.json - Question 2

**Front:** If a continuous 2D lamina has a perfectly symmetric mass distribution about the $y$-axis, which coordinate of its center of mass is guaranteed to be zero?
**Hint:** Consider pairwise cancellation of mass elements located at $+x$ and $-x$.
**Solution:**
**Answer:** 
1. Symmetry about the $y$-axis means for every mass element $dm$ at $(x, y)$, there is a corresponding mass element at $(-x, y)$.
2. In the integral $x_{cm} = \frac{\int x\,dm}{M}$, the positive and negative $x$ contributions cancel out exactly.
3. Therefore, $x_{cm} = 0$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, application, density-integral]
- **Source:** com-continuous-bodies.md - Example 2

**Front:** A rod of length $L = 3\text{ m}$ has linear mass density $\lambda = 4x^2$. Find the total mass $M$ of the rod.
**Hint:** Integrate the differential mass element $dm = \lambda\,dx = 4x^2\,dx$ from $x = 0$ to $x = 3$.
**Solution:**
**Answer:** 
1. Total mass is given by $M = \int_0^L dm = \int_0^3 4x^2\,dx$.
2. Integrate power function: $M = 4 \left[\frac{x^3}{3}\right]_0^3$.
3. Evaluate: $4 \left(\frac{27}{3} - 0\right) = 4(9) = 36\text{ kg}$.
4. The total mass of the rod is $36\text{ kg}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, differential-elements, formula]
- **Source:** com-continuous-bodies.md - Types of Mass Distributions

**Front:** What differential mass element $dm$ should be used when computing the center of mass of a thin circular arc or wire of radius $R$ in terms of angular coordinate $\theta$?
**Hint:** Express arc length element $ds$ in terms of radius $R$ and infinitesimal angle $d\theta$, then multiply by linear density $\lambda$.
**Solution:**
**Answer:** 
1. The infinitesimal arc length along a circle of radius $R$ is $ds = R\,d\theta$.
2. Using linear mass density $\lambda$, the differential mass element is $dm = \lambda\,ds = \lambda R\,d\theta$.
3. For a uniform arc of total mass $M$ and total angle $\theta_0$, $\lambda = \frac{M}{R\theta_0}$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [com, continuous-bodies, workflow, definition]
- **Source:** com-continuous-bodies.md - Types of Mass Distributions

**Front:** According to the decision workflow for continuous COM problems, what is the very first step you must execute before identifying body dimensions?
**Hint:** Think about setting up your reference frame and coordinate system.
**Solution:**
**Answer:** 
1. Step 1: Choose a convenient origin and coordinate axes (Cartesian or polar) that exploit any existing symmetry of the body.
2. Step 2: Check for symmetry to immediately set perpendicular COM coordinates to zero where applicable.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [com, continuous-bodies, trap, mass-vs-coordinate]
- **Source:** com-continuous-bodies.md - Example 2

**Front:** **JEE Trap:** When calculating $x_{COM} = \frac{\int x\,dm}{\int dm}$ for a non-uniform rod where $\lambda = Rx$, can you cancel $x$ inside the integral as $\frac{\int x(Rx\,dx)}{\int Rx\,dx} = \frac{\int x^2\,dx}{\int x\,dx}$? Why or why not?
**Hint:** Examine whether $x$ is an operator, a constant, or a variable of integration that depends on position.
**Solution:**
**Answer:** 
1. You cannot cancel $x$ because $x$ is the variable of integration (position), not a constant factor.
2. However, the constant coefficient $R$ (and any other multiplicative constants independent of $x$) can be factored out and cancelled from both numerator and denominator.
3. The correct evaluation requires computing the separate definite integrals $\int_0^L x^2\,dx$ and $\int_0^L x\,dx$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, application, symmetry]
- **Source:** com-continuous-bodies.md - Symmetry Rules

**Front:** A uniform square lamina of side length $a$ lies in the $xy$-plane with its vertices at $(0,0)$, $(a,0)$, $(a,a)$, and $(0,a)$. Without integration, determine its center of mass $(x_{cm}, y_{cm})$.
**Hint:** Use the uniform body symmetry rule regarding geometric centers.
**Solution:**
**Answer:** 
1. The lamina is a 2D uniform square plate, which has complete geometric and mass symmetry about both its horizontal and vertical mid-axes.
2. By the uniform body symmetry rule, the center of mass lies at the exact geometric center of the square.
3. The geometric center coordinates are $\left(\frac{a}{2}, \frac{a}{2}\right)$.
4. Therefore, $x_{cm} = \frac{a}{2}$ and $y_{cm} = \frac{a}{2}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [com, continuous-bodies, quiz, practice]
- **Source:** com-continuous-bodies.quiz.json - Question 3

**Front:** A rod of length $L$ is placed along the $x$-axis from $x = 0$ to $x = L$ with linear mass density $\lambda = Rx$. What is the $x$-coordinate of its center of mass?
**Hint:** Set up the ratio of integrals $\frac{\int_0^L x(\lambda\,dx)}{\int_0^L \lambda\,dx}$.
**Solution:**
**Answer:** 
1. Substitute $\lambda = Rx$, giving $dm = Rx\,dx$.
2. Compute numerator: $\int_0^L x(Rx\,dx) = R \int_0^L x^2\,dx = R\frac{L^3}{3}$.
3. Compute denominator: $\int_0^L Rx\,dx = R \frac{L^2}{2}$.
4. Divide: $x_{COM} = \frac{R L^3 / 3}{R L^2 / 2} = \frac{2L}{3}$.
