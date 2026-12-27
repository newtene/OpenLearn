---
deckId: "jee-physics-rotational-motion-torque-and-equilibrium-deck-01"
lessonId: "jee-physics-rotational-motion-torque-and-equilibrium"
title: "Torque, Moment Arm, and Fixed-Axis Torque"
subject: "Physics"
chapter: "Rotational Motion"
description: "Master vector definition of torque, moment arm geometry, torque about a fixed axis in 3D, and skew line cases."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [torque, vector-product, fundamentals]
- **Source:** torque-and-equilibrium.md

**Front:** What physical quantity does torque quantify in rotational mechanics, and how is it related to linear force?

**Hint:** Think of how force causes linear acceleration and what measures the turning or twisting tendency about a pivot.

**Solution:**
**Answer:**
1. Torque (moment of force) quantifies the rotational turning or twisting effect of a force about a pivot or axis.
2. While force $\vec{F}$ accelerates an object linearly ($m\vec{a}$), torque $\vec{\tau}$ accelerates it angularly ($\alpha$).
3. It depends on both the magnitude of the applied force and its perpendicular distance from the reference point.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [torque, cross-product, vector-formula]
- **Source:** torque-and-equilibrium.md

**Front:** Write the vector equation defining the torque $\vec{\tau}$ of a force $\vec{F}$ applied at point $P$ with respect to a reference point $Q$, where $\vec{r} = \overrightarrow{QP}$.

**Hint:** Torque is defined as the cross product of position vector and force vector.

**Solution:**
**Answer:**
1. The vector equation for torque is $\vec{\tau} = \vec{r} \times \vec{F}$.
2. Here $\vec{r}$ is the position vector from the reference point $Q$ to the point of application $P$.
3. The SI unit is newton-meter ($\text{N m}$).

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [torque-magnitude, moment-arm, trigonometry]
- **Source:** torque-and-equilibrium.md

**Front:** State the three equivalent algebraic expressions for the magnitude of torque $|\vec{\tau}|$, involving angle $\theta$, perpendicular distance $r_{\perp}$, and perpendicular force component $F_{\perp}$.

**Hint:** Expand $|\vec{r} \times \vec{F}|$ using sine of the angle and group terms into lever arm or perpendicular force.

**Solution:**
**Answer:**
1. In terms of angle $\theta$: $|\vec{\tau}| = r F \sin\theta$.
2. In terms of moment arm ($r_{\perp} = r \sin\theta$): $|\vec{\tau}| = r_{\perp} F$.
3. In terms of perpendicular force component ($F_{\perp} = F \sin\theta$): $|\vec{\tau}| = r F_{\perp}$.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [moment-arm, lever-arm, geometry]
- **Source:** torque-and-equilibrium.md

**Front:** What is the "moment arm" (or lever arm) of a force with respect to a reference point, and how is it defined geometrically?

**Hint:** It is the perpendicular distance from the pivot to a specific geometric line associated with the force vector.

**Solution:**
**Answer:**
1. The moment arm (or lever arm) is the perpendicular distance from the reference pivot point to the **line of action** of the force.
2. Geometrically, it is given by $r_{\perp} = r \sin\theta$, where $\theta$ is the angle between $\vec{r}$ and $\vec{F}$.
3. Torque magnitude is simply force multiplied by this moment arm ($F \cdot r_{\perp}$).

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [right-hand-rule, vector-direction, cross-product]
- **Source:** torque-and-equilibrium.md

**Front:** Explain how the direction of the torque vector $\vec{\tau} = \vec{r} \times \vec{F}$ is determined using the right-hand thumb rule.

**Hint:** Curl your fingers from the first vector in the cross product toward the second vector.

**Solution:**
**Answer:**
1. Point or curl the fingers of your right hand along the position vector $\vec{r}$ from the pivot.
2. Rotate (sweep) your fingers through the angle $\theta$ toward the direction of the force vector $\gdef\F{\vec{F}}\F$.
3. Your extended right thumb points in the exact direction of the torque vector $\vec{\tau}$, which is perpendicular to the plane containing $\vec{r}$ and $\vec{F}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [fixed-axis, torque-component, 3d-geometry]
- **Source:** torque-and-equilibrium.md

**Front:** How is the torque of a force $\vec{F}$ about a fixed axis of rotation $AB$ defined in a three-dimensional system?

**Hint:** Calculate torque about any point on the axis and take its component along the axis direction.

**Solution:**
**Answer:**
1. Choose any reference point $O$ lying on the axis of rotation $AB$.
2. Compute the full torque vector about $O$: $\vec{\tau}_O = \vec{r} \times \vec{F}$.
3. The torque about axis $AB$ ($\tau_{AB}$) is defined as the scalar component of $\vec{\tau}_O$ along the direction vector of axis $AB$.

---

## Card 7
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [moment-arm, visual-geometry, torque-diagram]
- **Source:** torque-and-equilibrium.md
- **Asset:** assets/moment-arm.webp

**Front:** According to the diagram in `assets/moment-arm.webp`, what represents the lever arm $r \sin\theta$ relative to the line of action of the force?

**Hint:** Examine the perpendicular drop from the reference point $Q$ onto the extended line of force.

**Solution:**
**Answer:**
1. The lever arm $r \sin\theta$ is the perpendicular segment dropped from the reference point $Q$ directly onto the line of action of force $\vec{F}$.
2. It forms a right-angled triangle with the position vector $\vec{r}$ as the hypotenuse.
3. Torque magnitude is the product of force $F$ and this perpendicular segment length.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [skew-lines, fixed-axis, cases-i-iv]
- **Source:** torque-and-equilibrium.md

**Front:** Compare Case I and Case II for the torque of a force $\vec{F}$ about an axis $AB$. Under what conditions is the torque about the axis zero in both cases?

**Hint:** Look at the relative orientation of the force vector to the axis line and whether they intersect.

**Solution:**
**Answer:**
1. **Case I ($\vec{F} \parallel AB$):** Torque about $AB$ is $0$ because $\vec{r} \times \vec{F}$ is perpendicular to $\vec{F}$ (and thus perpendicular to $AB$), giving zero component along $AB$.
2. **Case II ($\vec{F}$ intersects $AB$):** Torque about $AB$ is $0$ because choosing the pivot $O$ at the intersection point makes $\vec{r}$ and $\vec{F}$ collinear ($\vec{r} \times \vec{F} = 0$).

---

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [skew-lines, common-perpendicular, case-iii]
- **Source:** torque-and-equilibrium.md

**Front:** In Case III ($\vec{F} \perp AB$, but $\vec{F}$ and axis $AB$ are skew lines), what is the formula for the torque about axis $AB$, and what does $OS$ represent?

**Hint:** Use the plane perpendicular to the axis passing through the intersection point $O$.

**Solution:**
**Answer:**
1. The formula for the torque about axis $AB$ is $\tau_{AB} = F \cdot OS$.
2. Here, $OS$ is the length of the common perpendicular dropped from point $O$ (on axis $AB$) onto the line of action of $\vec{F}$.
3. Since $\vec{F}$ lies in the plane perpendicular to $AB$, $OS$ acts as the effective moment arm about axis $AB$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [skew-lines, non-perpendicular, case-iv]
- **Source:** torque-and-equilibrium.md

**Front:** How do you calculate the torque about axis $AB$ in Case IV, where force $\vec{F}$ and axis $AB$ are skew and **not** perpendicular?

**Hint:** Resolve the force into components parallel and perpendicular to the axis.

**Solution:**
**Answer:**
1. Resolve the force $\vec{F}$ into two components: $\vec{F}_{\parallel}$ (parallel to axis $AB$) and $\vec{F}_{\perp}$ (perpendicular to axis $AB$).
2. The parallel component $\vec{F}_{\parallel}$ produces zero torque about axis $AB$ (Case I).
3. The perpendicular component $\vec{F}_{\perp}$ is evaluated using Case III, yielding $\tau_{AB} = F_{\perp} \cdot OS$.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, pivot-choice, torque-invariance]
- **Source:** torque-and-equilibrium.md

**Front:** **JEE Trap:** A student claims that changing the reference pivot point $O$ changes the net torque on a rigid body even when the net force is zero. Is this correct? Explain.

**Hint:** Review the proof when $\vec{F}_{\text{net}} = 0$. Does torque depend on the pivot when net force is zero?

**Solution:**
**Answer:**
1. **Incorrect.** When the net force $\vec{F}_{\text{net}} = \sum \vec{F}_i = 0$, the torque is **completely independent** of the choice of reference point.
2. The shift term $\vec{R} \times (\sum \vec{F}_i)$ vanishes identically.
3. Therefore, $\vec{\tau}_O = \vec{\tau}_{O'}$, meaning torque is invariant under any shift of origin when net force is zero.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [si-units, dimensions, torque]
- **Source:** torque-and-equilibrium.md

**Front:** What are the SI unit and dimensional formula of torque? How do they compare to work or energy?

**Hint:** Torque is force times distance ($\text{N} \cdot \text{m}$), whereas work is dot product of force and displacement.

**Solution:**
**Answer:**
1. **SI Unit:** Newton-meter ($\text{N m}$).
2. **Dimensional Formula:** $[\text{M L}^2 \text{T}^{-2}]$, which is identical to work and energy.
3. **Distinction:** Torque is a vector quantity measured in $\text{N m}$ (not Joules), whereas work/energy is a scalar quantity.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [component-form, cartesian-torque, cross-product]
- **Source:** torque-and-equilibrium.md

**Front:** Write the determinant form of the cross product $\vec{\tau} = \vec{r} \times \vec{F}$ in Cartesian coordinates $(x, y, z)$ and $(F_x, F_y, F_z)$.

**Hint:** Set up a $3 \times 3$ determinant with unit vectors $\hat{i}, \hat{j}, \hat{k}$ in the first row.

**Solution:**
**Answer:**
1. The determinant expansion is:
$$
\vec{\tau} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ x & y & z \\ F_x & F_y & F_z \end{vmatrix}
$$
2. Expanding gives:
$$
\vec{\tau} = (yF_z - zF_y)\hat{i} - (xF_z - zF_x)\hat{j} + (xF_y - yF_x)\hat{k}
$$

---

## Card 14
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [lever-arm, geometry, sine-rule]
- **Source:** torque-and-equilibrium.md

**Front:** Derive why the torque magnitude $|\vec{\tau}| = r F \sin\theta$ can be interpreted as either $(r \sin\theta)F$ or $r(F \sin\theta)$.

**Hint:** Use associative property of scalar multiplication in cross product magnitude.

**Solution:**
**Answer:**
1. The magnitude of $\vec{r} \times \vec{F}$ is given by $|\vec{r}| |\vec{F}| \sin\theta = r F \sin\theta$.
2. By grouping terms, $r(F \sin\theta) = r F_{\perp}$, where $F_{\perp}$ is the component of force perpendicular to the position vector.
3. Alternatively, $(r \sin\theta)F = r_{\perp} F$, where $r_{\perp}$ is the perpendicular moment arm from the pivot to the line of action.

---

## Card 15
- **Type:** application
- **Difficulty:** easy
- **Tags:** [practical-example, door-handles, leverage]
- **Source:** torque-and-equilibrium.md

**Front:** Why are door handles placed as far away from the hinges (axis of rotation) as possible?

**Hint:** Consider the relationship between moment arm $r$ and torque $\tau$ for a given applied force $F$.

**Solution:**
**Answer:**
1. Torque magnitude is $\tau = r F \sin\theta$.
2. By placing the handle at the maximum possible distance $r$ from the hinges, the moment arm is maximized.
3. This ensures that a minimal applied force $F$ produces the required torque to easily swing the heavy door open.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [force-vs-torque, translational-vs-rotational]
- **Source:** torque-and-equilibrium.md

**Front:** Compare the roles of force in translational motion and torque in rotational motion across acceleration, equilibrium, and effectiveness.

**Hint:** Think $F = ma$ vs $\tau = I\alpha$, and line of action vs line of motion.

**Solution:**
**Answer:**
1. **Cause of Motion:** Force causes linear acceleration ($\vec{F}_{\text{net}} = m\vec{a}_{\text{cm}}$); torque causes angular acceleration ($\tau_{\text{net}} = I\alpha$).
2. **Equilibrium:** Translational equilibrium requires $\sum \vec{F} = 0$; rotational equilibrium requires $\sum \vec{\tau} = 0$ about any point.
3. **Effectiveness:** Force effectiveness depends on magnitude and direction; torque effectiveness depends on magnitude, direction, and perpendicular distance (moment arm) from the pivot.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, collinear-forces, torque-zero]
- **Source:** torque-and-equilibrium.md

**Front:** **JEE Trap:** If the net force on a rigid body is non-zero, can its net torque about **some** pivot point still be zero? Give an example.

**Hint:** Consider a single force acting directly through the center of mass or pivot point.

**Solution:**
**Answer:**
1. **Yes.** If a single force $\vec{F}$ is applied directly at a point whose position vector relative to pivot $O$ is parallel to $\vec{F}$ (or passes through $O$), then $\vec{r} \times \vec{F} = 0$.
2. Here, net force is $\vec{F} \neq 0$, but the net torque about pivot $O$ is zero ($\tau_O = 0$).
3. Thus, torque being zero about one point does not imply zero net force or translational equilibrium.

---

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [line-of-action, torque-geometry, definition]
- **Source:** torque-and-equilibrium.md

**Front:** Define the "line of action" of a force and explain its significance in calculating torque about a point.

**Hint:** Extend the force vector infinitely in both directions along its line.

**Solution:**
**Answer:**
1. The line of action of a force is the infinite straight line passing through the point of application along the direction of the force vector $\vec{F}$.
2. **Significance:** The torque of a force about any pivot depends only on its line of action, not on the exact position along that line where the force is applied (sliding the force along its line of action preserves $\vec{r} \times \vec{F}$).

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wrench-mechanics, torque-maximization, application]
- **Source:** torque-and-equilibrium.md

**Front:** When tightening a bolt with a wrench, why is pushing perpendicular to the wrench handle much more effective than pushing at an acute angle?

**Hint:** Examine the $\sin\theta$ term in $\tau = r F \sin\theta$.

**Solution:**
**Answer:**
1. Torque is given by $\tau = r F \sin\theta$, where $\theta$ is the angle between the wrench handle ($\vec{r}$) and the force ($\vec{F}$).
2. When pushing perpendicularly, $\theta = 90^{\circ}$, so $\sin(90^{\circ}) = 1$, maximizing the torque ($\tau = rF$).
3. If pushed at an acute angle $\theta < 90^{\circ}$, $\sin\theta < 1$, reducing the effective torque for the same applied effort.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, torque-axis, multiple-choice-style]
- **Source:** torque-and-equilibrium.md

**Front:** **Review Quiz Card:** A force $\vec{F}$ has a line of action that intersects the rotation axis $AB$. What is the magnitude of its torque about axis $AB$, and why?

**Hint:** Review Case II of fixed-axis torque. What is $\vec{r}$ when chosen at the intersection point?

**Solution:**
**Answer:**
1. **Answer:** The torque about axis $AB$ is **zero ($0$)**.
2. **Reason:** By choosing the reference point $O$ at the intersection of the force's line of action and axis $AB$, the position vector $\vec{r} = 0$ (or collinear with $\vec{F}$), making $\vec{\tau}_O = \vec{r} \times \vec{F} = 0$.
3. Consequently, its component along axis $AB$ is identically zero.
