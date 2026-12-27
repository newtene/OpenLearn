---
deckId: "jee-physics-center-of-mass-momentum-and-collision-com-discrete-particles-deck-01"
lessonId: "jee-physics-center-of-mass-momentum-and-collision-com-discrete-particles"
title: "Center of Mass of Discrete Particle Systems - Deck 1"
subject: "Physics"
chapter: "Center of Mass Momentum and Collision"
description: "Master definitions, vector/scalar position formulas, mass moments, two-particle ratios, coordinates, and system properties for discrete particle systems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [center-of-mass, physical-significance, translational-motion]
- **Source:** lesson-notes-introduction

**Front:** 
What physical characteristic defines the Center of Mass (COM) of a system when an external force is applied directly to it?

**Hint:** 
Think about what happens to the rotation vs translation of a thrown spoon or bat when its balance point is pushed.

**Solution:** 
**Answer:** 
1. The Center of Mass moves as if the entire mass of the system is concentrated at that single point.
2. When a net external force acts directly at the COM, the system undergoes pure translational motion with zero rotational motion.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [center-of-mass, geometry, position-properties]
- **Source:** lesson-notes-what-is-com

**Front:** 
Must the Center of Mass of a physical system necessarily lie inside the physical material or mass of the body? Give an example.

**Hint:** 
Consider hollow objects like a ring or a horseshoe.

**Solution:** 
**Answer:** 
1. No, the COM is a mathematical point and may or may not lie on the physical body.
2. Example: A uniform hollow ring or circular hoop has its COM at its empty geometric center, which is completely outside the material.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [moment-of-mass, definition, particle-systems]
- **Source:** lesson-notes-position-vector-formula

**Front:** 
In a system of discrete particles, what is the physical and mathematical definition of the "moment of mass" for the $i$-th particle of mass $m_i$ located at position vector $\vec{r}_i$?

**Hint:** 
It is the product of two fundamental quantities associated with the particle relative to a chosen reference origin.

**Solution:** 
**Answer:** 
1. The moment of mass of the $i$-th particle is defined as the product $m_i \vec{r}_i$.
2. It represents the rotational tendency or mass weighting of that particle with respect to the chosen origin $O$, measured in units of $\text{kg}\cdot\text{m}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [position-vector, formula, discrete-particles]
- **Source:** lesson-notes-position-vector-formula

**Front:** 
Write the general vector formula for the position vector $\vec{r}_{cm}$ of the center of mass for a system of $N$ discrete particles of masses $m_1, m_2, \dots, m_n$ with position vectors $\vec{r}_1, \vec{r}_2, \dots, \vec{r}_n$.

**Hint:** 
It is a mass-weighted average of individual position vectors divided by total mass.

**Solution:** 
**Answer:** 
1. $\vec{r}_{cm} = \frac{\sum_{i=1}^{n} m_i \vec{r}_i}{\sum_{i=1}^{n} m_i} = \frac{1}{M}\sum_{i=1}^{n} m_i \vec{r}_i$.
2. Here $M = \sum m_i$ is the total mass of the system.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cartesian-coordinates, scalar-formulas, 3d-space]
- **Source:** lesson-notes-cartesian-coordinates

**Front:** 
What are the three scalar component formulas for the Cartesian coordinates $(x_{cm}, y_{cm}, z_{cm})$ of the center of mass for $N$ discrete particles having masses $m_i$ at coordinates $(x_i, y_i, z_i)$?

**Hint:** 
Apply the weighted average formula independently to the $x$, $y$, and $z$ coordinates.

**Solution:** 
**Answer:** 
1. $x_{cm} = \frac{\sum_{i=1}^{n} m_i x_i}{\sum_{i=1}^{n} m_i}$
2. $y_{cm} = \frac{\sum_{i=1}^{n} m_i y_i}{\sum_{i=1}^{n} m_i}$
3. $z_{cm} = \frac{\sum_{i=1}^{n} m_i z_i}{\sum_{i=1}^{n} m_i}$

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [origin-at-com, zero-mass-moment, property]
- **Source:** lesson-notes-origin-at-com

**Front:** 
Starting from the general position vector definition of the center of mass, derive the condition that holds when the coordinate origin $O$ is placed directly at the center of mass.

**Hint:** 
Substitute $\vec{r}_{cm} = \vec{0}$ into the position vector equation and simplify.

**Solution:** 
**Answer:** 
1. Start with $\vec{r}_{cm} = \frac{\sum m_i \vec{r}_i}{M} = \vec{0}$.
2. Multiply both sides by total mass $M$.
3. Result: $\sum_{i=1}^{n} m_i \vec{r}_i = \vec{0}$, meaning the sum of all mass moments about the COM is zero.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [two-particles, inverse-ratio, derivation]
- **Source:** lesson-notes-position-of-com-two-particles

**Front:** 
For a two-particle system with masses $m_1$ and $m_2$ separated by distance $r$, derive the distance ratio $d_1/d_2 = m_2/m_1$ of the center of mass from each particle by choosing the origin at the COM.

**Hint:** 
Place $m_1$ at $-d_1$ and $m_2$ at $+d_2$ and use the zero mass-moment property.

**Solution:** 
**Answer:** 
1. With origin at COM ($x_{cm} = 0$), $0 = \frac{m_1(-d_1) + m_2(d_2)}{m_1 + m_2}$.
2. Clearing the denominator gives $m_1 d_1 - m_2 d_2 = 0 \implies m_1 d_1 = m_2 d_2$.
3. Rearranging yields $\frac{d_1}{d_2} = \frac{m_2}{m_1}$, proving $d \propto \frac{1}{m}$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [two-particles, symmetrical-masses, distance]
- **Source:** lesson-notes-position-of-com-two-particles

**Front:** 
Two particles of equal mass $m$ are placed at a distance $r$ apart. Where is their center of mass located relative to the two particles?

**Hint:** 
Substitute $m_1 = m_2 = m$ into the two-particle mass-distance relation.

**Solution:** 
**Answer:** 
1. Using $m_1 d_1 = m_2 d_2$ with $m_1 = m_2 = m$ gives $d_1 = d_2$.
2. Since $d_1 + d_2 = r$, we get $d_1 = d_2 = \frac{r}{2}$.
3. The center of mass lies exactly **midway** between the two equal masses.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [unequal-masses, distance-ratio, positioning]
- **Source:** lesson-notes-position-of-com-two-particles

**Front:** 
Two masses $m_1 = 2\text{ kg}$ and $m_2 = 6\text{ kg}$ are separated by $8\text{ m}$. What is the distance of their center of mass from the $2\text{ kg}$ mass?

**Hint:** 
Let distance from $2\text{ kg}$ be $d_1$ and from $6\text{ kg}$ be $d_2$, with $d_1 + d_2 = 8$. Use $m_1 d_1 = m_2 d_2$.

**Solution:** 
**Answer:** 
1. Apply $2 d_1 = 6 d_2 \implies d_1 = 3 d_2$.
2. Substitute $d_1 + d_2 = 8 \implies 3 d_2 + d_2 = 8 \implies 4 d_2 = 8 \implies d_2 = 2\text{ m}$.
3. Therefore, $d_1 = 3(2) = 6\text{ m}$ from the $2\text{ kg}$ particle.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [mass-ratio, distance-comparison, heavier-mass]
- **Source:** lesson-notes-position-of-com-two-particles

## Asset: content/jee/physics/atomic-physics/assets/two-body-center-of-mass.webp

**Front:** 
Compare the proximity of the center of mass to the two constituent particles in a two-particle system. Is the COM always closer to the lighter or heavier mass?

**Hint:** 
Examine the relation $\frac{d_1}{d_2} = \frac{m_2}{m_1}$.

**Solution:** 
**Answer:** 
1. Since $\frac{d_1}{d_2} = \frac{m_2}{m_1}$, distance is inversely proportional to mass ($d \propto 1/m$).
2. The center of mass is **always closer to the heavier mass** and farther from the lighter mass.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, coordinate-setup, origin-choice]
- **Source:** lesson-notes-common-mistakes

**Front:** 
A student calculates the center of mass of a system of particles but gets a completely different set of coordinates than their classmate. Does this mean one of them is necessarily wrong? Explain why.

**Hint:** 
What arbitrary choice is made before calculating position vectors $\vec{r}_i$?

**Solution:** 
**Answer:** 
1. Not necessarily wrong. Position vectors and Cartesian coordinates depend entirely on the choice of the coordinate **origin $O$**.
2. While the numerical coordinates $(x_{cm}, y_{cm})$ change when the origin is shifted, the **actual physical location** of the center of mass in space remains invariant.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, weighted-average, simple-average]
- **Source:** lesson-notes-common-mistakes

**Front:** 
Why is it incorrect to calculate the center of mass of two unequal masses $m_1$ and $m_2$ at positions $x_1$ and $x_2$ simply by taking the arithmetic mean $\frac{x_1 + x_2}{2}$?

**Hint:** 
Think about which mass exerts a stronger pull on the balance point.

**Solution:** 
**Answer:** 
1. The simple arithmetic mean assumes equal weighting (equivalent to $m_1 = m_2$).
2. For unequal masses, heavier particles pull the balance point closer, so you must use the mass-weighted average $\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [strobe-diagram, parabolic-motion, tossed-object]
- **Source:** lesson-notes-introduction

## Asset: assets/thrown-spoon-com-parabola.webp

**Front:** 
Describe the trajectory of the center of mass of a irregularly shaped rigid object (like a tossed spoon or wrench) moving freely under gravity, as illustrated by strobe photography.

**Hint:** 
Even though the body tumbles and rotates wildly, what does its balance point do?

**Solution:** 
**Answer:** 
1. The body rotates and tumbles complexly around its center of mass.
2. However, the center of mass itself follows a smooth, uninterrupted **parabolic trajectory** identical to the path of a single point mass in projectile motion.

---

## Card 14
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, particle-system, coordinates]
- **Source:** lesson-notes-worked-examples

**Front:** 
Three particles of masses $1\text{ kg}$, $2\text{ kg}$, and $3\text{ kg}$ are located on the $x$-axis at $x = 1\text{ m}$, $x = 2\text{ m}$, and $x = 3\text{ m}$, respectively. What is the $x$-coordinate of their center of mass?

**Options:**
A) $2\text{ m}$
B) $\frac{7}{3}\text{ m}$
C) $\frac{5}{2}\text{ m}$
D) $\frac{8}{3}\text{ m}$

**Hint:** 
Use $x_{cm} = \frac{\sum m_i x_i}{\sum m_i}$.

**Solution:** 
**Answer:** 
B
1. Total mass $M = 1 + 2 + 3 = 6\text{ kg}$.
2. Numerator: $(1)(1) + (2)(2) + (3)(3) = 1 + 4 + 9 = 14$.
3. $x_{cm} = \frac{14}{6} = \frac{7}{3}\text{ m}$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [3d-vectors, vector-addition, mass-moments]
- **Source:** lesson-notes-worked-examples

**Front:** 
Two particles of masses $m_1 = 2\text{ kg}$ and $m_2 = 4\text{ kg}$ have position vectors $\vec{r}_1 = (2\hat{i} - \hat{j} + 3\hat{k})\text{ m}$ and $\vec{r}_2 = (-\hat{i} + 2\hat{j})\text{ m}$. Find the position vector $\vec{r}_3$ of a third particle of mass $m_3 = 2\text{ kg}$ such that the system's center of mass is at the origin.

**Hint:** 
Set $\sum m_i \vec{r}_i = \vec{0}$ since the COM is at the origin.

**Solution:** 
**Answer:** 
1. Condition: $m_1\vec{r}_1 + m_2\vec{r}_2 + m_3\vec{r}_3 = \vec{0}$.
2. Substitute: $2(2\hat{i} - \hat{j} + 3\hat{k}) + 4(-\hat{i} + 2\hat{j}) + 2\vec{r}_3 = \vec{0}$.
3. Simplify: $(4 - 4)\hat{i} + (-2 + 8)\hat{j} + 6\hat{k} + 2\vec{r}_3 = \vec{0} \implies 6\hat{j} + 6\hat{k} + 2\vec{r}_3 = \vec{0}$.
4. Solve: $\vec{r}_3 = (-3\hat{j} - 3\hat{k})\text{ m}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [total-mass, summation, formula]
- **Source:** lesson-notes-quick-formula-summary

**Front:** 
What expression represents the total mass $M$ of a discrete system of $N$ particles, and how does it appear in the denominator of the center of mass formula?

**Hint:** 
It is the scalar sum of all individual particle masses.

**Solution:** 
**Answer:** 
1. Total mass $M = \sum_{i=1}^{n} m_i = m_1 + m_2 + \dots + m_n$.
2. It appears as the universal normalizing denominator in all center of mass formulas ($\vec{r}_{cm} = \frac{1}{M}\sum m_i\vec{r}_i$) to yield the weighted average.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [equilateral-triangle, geometry, coordinates]
- **Source:** lesson-notes-worked-examples

## Asset: assets/triangle-centroid-medians.webp

**Front:** 
Three bodies of equal mass $m$ are placed at the vertices of an equilateral triangle of side length $a$. What is the geometric position of their center of mass relative to the triangle?

**Hint:** 
By symmetry, where do the medians of an equilateral triangle intersect?

**Solution:** 
**Answer:** 
1. By symmetry and coordinate calculation, the center of mass lies at the **centroid** of the equilateral triangle.
2. If the base is along the $x$-axis from $(0,0)$ to $(a,0)$, the COM coordinates are $\left(\frac{a}{2}, \frac{a\sqrt{3}}{6}\right)$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, distance-ratio, inverse-proportionality]
- **Source:** lesson-notes-common-mistakes

**Front:** 
A JEE aspirant writes $\frac{d_1}{d_2} = \frac{m_1}{m_2}$ when finding the center of mass of two particles. Identify the error in this proportion.

**Hint:** 
Check whether distance is directly or inversely proportional to mass ($m_1 d_1 = m_2 d_2$).

**Solution:** 
**Answer:** 
1. The relation from $m_1 d_1 = m_2 d_2$ is $\frac{d_1}{d_2} = \frac{m_2}{m_1}$.
2. The student inverted the mass ratio. Distance from the COM is **inversely proportional** to mass ($d \propto 1/m$), meaning the heavier mass is closer to the COM.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [imaginary-point, particle-system, concept]
- **Source:** lesson-notes-what-is-com

**Front:** 
Is the Center of Mass of a system affected by internal forces (such as intermolecular bonds, collisions, or explosions between particles)? Why or why not?

**Hint:** 
Consider Newton's third law and internal forces within a system.

**Solution:** 
**Answer:** 
1. No, internal forces occur in equal and opposite action-reaction pairs (Newton's Third Law).
2. Consequently, internal forces cancel out in summation and cannot alter the motion or position of the center of mass; only **external forces** can accelerate or shift the COM.

---

## Card 20
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [summary-table, mass-moments, components]
- **Source:** lesson-notes-quick-formula-summary

**Front:** 
Summarize the Cartesian coordinate formula for $y_{cm}$ in a system of $N$ discrete particles and state its units in SI.

**Hint:** 
Numerator is mass times $y$-coordinates; denominator is total mass.

**Solution:** 
**Answer:** 
1. Formula: $y_{cm} = \frac{\sum_{i=1}^{n} m_i y_i}{\sum_{i=1}^{n} m_i} = \frac{m_1 y_1 + m_2 y_2 + \dots + m_n y_n}{m_1 + m_2 + \dots + m_n}$.
2. SI Unit: Meters ($\text{m}$).
