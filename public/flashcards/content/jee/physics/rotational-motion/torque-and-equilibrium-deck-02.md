---
deckId: "jee-physics-rotational-motion-torque-and-equilibrium-deck-02"
lessonId: "jee-physics-rotational-motion-torque-and-equilibrium"
title: "Force Couples and Independence of Reference Point"
subject: "Physics"
chapter: "Rotational Motion"
description: "Explore force couples, parallel equal and opposite forces, pure rotation, and invariance of torque when net force is zero."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [force-couple, steering-wheel, definition]
- **Source:** torque-and-equilibrium.md

**Front:** What is a "force couple" (or couple)? Give a classic everyday example.

**Hint:** Think of two equal and opposite parallel forces acting along different lines.

**Solution:**
**Answer:**
1. A force couple consists of two forces of **equal magnitude** acting in **opposite directions** along **parallel, non-collinear lines of action**.
2. **Everyday Example:** Turning a steering wheel with two hands pushing up on one side and pulling down on the other.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [couple-torque, formula, parallel-forces]
- **Source:** torque-and-equilibrium.md

**Front:** State the formula for the magnitude of the torque produced by a force couple consisting of two forces of magnitude $F$ separated by perpendicular distance $d$.

**Hint:** Sum the torques of both forces about any point between them.

**Solution:**
**Answer:**
1. The magnitude of the torque due to a force couple is $\tau = F d$.
2. Here $F$ is the magnitude of either force, and $d$ is the perpendicular distance between their parallel lines of action.
3. If expressed as $2d$ between outer lines, $\tau = F(2d)$ depending on definition, but standard separation $d$ gives $\tau = Fd$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [net-force, zero-force, pure-rotation]
- **Source:** torque-and-equilibrium.md

**Front:** What is the net translational force ($\vec{F}_{\text{net}}$) exerted by a force couple on a rigid body? What kind of motion does a couple produce?

**Hint:** Two equal and opposite vectors add up to what vector sum?

**Solution:**
**Answer:**
1. The net translational force is $\vec{F}_{\text{net}} = \vec{F} + (-\vec{F}) = 0$.
2. Because net force is zero, a couple produces **no linear acceleration** of the center of mass.
3. It produces **pure rotation** (turning tendency) about any point.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [couple-torque, reference-point, independence]
- **Source:** torque-and-equilibrium.md

**Front:** Prove that the torque of a force couple about a reference point $A$ located *between* the two lines of action (at distances $x_1$ and $x_2$ from them, where $x_1 + x_2 = d$) equals $Fd$.

**Hint:** Add the torques produced by both forces about point $A$, noting their rotational senses.

**Solution:**
**Answer:**
1. Let the two forces be $\vec{F}$ separated by distance $d = x_1 + x_2$.
2. Both forces tend to rotate the body in the same direction about point $A$.
3. Net torque $\tau_A = x_1 F + x_2 F = F(x_1 + x_2) = Fd$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [couple-torque, exterior-pivot, independence]
- **Source:** torque-and-equilibrium.md

**Front:** Prove that the torque of a force couple about a reference point $B$ located *outside* both lines of action (at distances $y_1$ and $y_2$, where $y_1 - y_2 = d$) also equals $Fd$.

**Hint:** The closer force creates one sign of torque and the farther force creates the opposite sign.

**Solution:**
**Answer:**
1. Let point $B$ be at perpendicular distance $y_1$ from the closer force and $y_2$ from the farther force, with $y_1 - y_2 = d$.
2. The two forces produce torques in opposite rotational senses about $B$.
3. Net torque $\tau_B = y_1 F - y_2 F = F(y_1 - y_2) = Fd$.

---

## Card 6
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [force-couple-diagram, visual-geometry, parallel-forces]
- **Source:** torque-and-equilibrium.md
- **Asset:** assets/force-couple.webp

**Front:** According to the diagram in `assets/force-couple.webp`, how are the two forces and their perpendicular separation $d$ oriented to form a couple?

**Hint:** Inspect the parallel dashed lines and opposing arrows.

**Solution:**
**Answer:**
1. The diagram shows two equal and opposite parallel force vectors $\vec{F}$ pointing in opposite directions along parallel lines of action.
2. The perpendicular separation between these two parallel lines is labeled as $d$.
3. Neither force line passes through the other, creating a pure rotational couple moment $Fd$.

---

## Card 7
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [general-proof, net-force-zero, torque-invariance]
- **Source:** torque-and-equilibrium.md

**Front:** Prove mathematically that if a system of forces has a zero vector sum ($\sum \vec{F}_i = 0$), its net torque is identical about any two reference points $O$ and $O'$.

**Hint:** Express position vectors relative to $O'$ as $\vec{r}'_i$ where $\vec{r}_i = \vec{R} + \vec{r}'_i$.

**Solution:**
**Answer:**
1. Let $\vec{R} = \overrightarrow{OO'}$. Then $\vec{r}_i = \vec{R} + \vec{r}'_i$.
2. Net torque about $O$ is $\vec{\tau}_O = \sum \vec{r}_i \times \vec{F}_i = \sum (\vec{R} + \vec{r}'_i) \times \vec{F}_i$.
3. Expanding gives $\vec{R} \times (\sum \vec{F}_i) + \sum \vec{r}'_i \times \vec{F}_i$. Since $\sum \vec{F}_i = 0$, the first term vanishes, leaving $\vec{\tau}_O = \sum \vec{r}'_i \times \vec{F}_i = \vec{\tau}_{O'}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [steering-wheel, couple-application, rotational-dynamics]
- **Source:** torque-and-equilibrium.md

**Front:** When a driver turns a steering wheel using two hands with equal and opposite forces, why is the resulting torque independent of where the steering column axis is placed?

**Hint:** Use the property of force couples where net force is zero.

**Solution:**
**Answer:**
1. Two hands applying equal and opposite forces on a steering wheel form a force couple.
2. The vector sum of these two forces is zero ($\vec{F}_{\text{net}} = 0$).
3. Because net force is zero, the net torque of a couple is invariant and identical about **every** reference point, including the steering column center.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [single-force-vs-couple, torque-comparison]
- **Source:** torque-and-equilibrium.md

**Front:** Compare the net force and torque characteristics of a single eccentric force acting on a body versus a force couple acting on a body.

**Hint:** Does a single force produce $\vec{F}_{\text{net}} = 0$? Does a couple?

**Solution:**
**Answer:**
1. **Single Eccentric Force:** Produces both non-zero net force ($\vec{F}_{\text{net}} = \vec{F} \neq 0$) and non-zero torque about a pivot. Causes simultaneous linear acceleration and angular acceleration.
2. **Force Couple:** Produces zero net force ($\vec{F}_{\text{net}} = 0$) but non-zero net torque ($\tau = Fd$). Causes pure angular acceleration with zero linear acceleration of the center of mass.

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, couple-translation, zero-force]
- **Source:** torque-and-equilibrium.md

**Front:** **JEE Trap:** A student states that a force couple can accelerate a body's center of mass if the two forces are applied at different distances from the center. Evaluate this claim.

**Hint:** What is the vector sum $\vec{F}_1 + \vec{F}_2$ for a couple regardless of application points?

**Solution:**
**Answer:**
1. **Incorrect.** A force couple is defined by two forces that are equal in magnitude and strictly opposite in direction ($\vec{F}_2 = -\vec{F}_1$).
2. The vector sum $\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 = 0$ always, regardless of where the forces are applied.
3. Therefore, a couple can never impart linear acceleration ($\vec{a}_{\text{cm}} = 0$), only angular acceleration.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [non-collinear, parallel-forces, couple-criteria]
- **Source:** torque-and-equilibrium.md

**Front:** Why must the two forces forming a couple have **non-collinear** lines of action? What happens if their lines of action coincide?

**Hint:** If $d = 0$, what is the torque $Fd$?

**Solution:**
**Answer:**
1. Non-collinear means their parallel lines of action are separated by a perpendicular distance $d > 0$.
2. If their lines of action coincided ($d = 0$), the separation would be zero, resulting in zero torque ($\tau = F(0) = 0$).
3. In that case, two equal and opposite forces along the same line would simply cancel each other out completely (equilibrium/rest).

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [equilibrium-consequence, torque-invariance, proof]
- **Source:** torque-and-equilibrium.md

**Front:** State the crucial theorem connecting $\vec{F}_{\text{net}} = 0$ and torque about multiple reference points, and explain its problem-solving utility.

**Hint:** If net force is zero, how does torque about pivot A relate to torque about pivot B?

**Solution:**
**Answer:**
1. **Theorem:** If $\vec{F}_{\text{net}} = 0$ for a system, the net torque is identical about every point in space ($\vec{\tau}_A = \vec{\tau}_B$).
2. **Consequence:** If $\vec{F}_{\text{net}} = 0$ and $\vec{\tau}_{\text{net}} = 0$ about **one** point, then $\vec{\tau}_{\text{net}} = 0$ about **any** point.
3. **Utility:** In statics, this allows us to choose any convenient pivot point (e.g., through unknown hinge forces) to calculate torque without needing to check other points.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [compass-needle, magnetic-couple, physics-example]
- **Source:** torque-and-equilibrium.md

**Front:** Give a physical example from electromagnetism where a force couple acts on an object without exerting any net translational force.

**Hint:** Think of a magnetic dipole or compass needle placed in a uniform magnetic field.

**Solution:**
**Answer:**
1. A magnetic needle or current loop placed in a **uniform magnetic field** $\vec{B}$.
2. The magnetic forces on the north and south poles are equal and opposite ($\vec{F}$ and $-\vec{F}$), giving $\vec{F}_{\text{net}} = 0$.
3. However, they form a couple that exerts a restoring torque $\tau = MB \sin\theta$, aligning the needle with the field without translating it.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-couple, cross-product, rotational-moment]
- **Source:** torque-and-equilibrium.md

**Front:** Express the vector torque of a couple $\vec{\tau}$ formed by force $\vec{F}$ acting at position $\vec{r}_1$ and $-\vec{F}$ acting at $\vec{r}_2$ with respect to a common origin.

**Hint:** $\vec{\tau} = \vec{r}_1 \times \vec{F} + \vec{r}_2 \times (-\vec{F})$. Factor out $\vec{F}$.

**Solution:**
**Answer:**
1. $\vec{\tau} = \vec{r}_1 \times \vec{F} + \vec{r}_2 \times (-\vec{F})$
2. $\vec{\tau} = (\vec{r}_1 - \vec{r}_2) \times \vec{F}$
3. Since $\vec{r}_1 - \vec{r}_2 = \vec{r}$ is the relative position vector between the two application points, the couple torque depends solely on the separation vector and force, independent of the origin.

---

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [couple-vs-single-force, equivalence, mechanics]
- **Source:** torque-and-equilibrium.md

**Front:** Can a single force acting on a rigid body be replaced by an equivalent system consisting of a force at some point and a couple? Explain.

**Hint:** Think of shifting a force parallel to itself by adding equal and opposite forces at a new point.

**Solution:**
**Answer:**
1. **Yes.** Any single force $\vec{F}$ acting at point $A$ can be translated to a new point $B$ by adding a force $\vec{F}$ and $-\vec{F}$ at $B$.
2. The force $\vec{F}$ at $B$ maintains the same translational effect as at $A$.
3. The remaining pair ($\vec{F}$ at $A$ and $-\vec{F}$ at $B$) forms a force couple providing the necessary corrective torque $\vec{r} \times \vec{F}$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tap-handles, valve-turning, couple-application]
- **Source:** torque-and-equilibrium.md

**Front:** Why do water taps or laboratory valves feature cross-handles or two-pronged knobs rather than a single asymmetrical tab?

**Hint:** Two fingers naturally apply what type of force arrangement?

**Solution:**
**Answer:**
1. Two fingers on opposite sides of a cross-handle naturally apply a **force couple** (pushing forward with one finger and pulling back with the other).
2. A couple produces pure rotation about the valve stem without putting lateral bending stress or side-load on the valve shaft.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, couple-magnitude, distance]
- **Source:** torque-and-equilibrium.md

**Front:** **JEE Trap:** If the distance between the two lines of action of a force couple is doubled while the force magnitude is halved, what happens to the magnitude of the couple's torque?

**Hint:** Use $\tau = Fd$. If $F \to F/2$ and $d \to 2d$, what is the product?

**Solution:**
**Answer:**
1. Initial torque: $\tau_1 = F d$.
2. New force $F' = \frac{F}{2}$, new distance $d' = 2d$.
3. New torque: $\tau_2 = \left(\frac{F}{2}\right)(2d) = F d = \tau_1$.
4. The torque **remains unchanged**.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pure-rotation, couple-effect, definition]
- **Source:** torque-and-equilibrium.md

**Front:** What is meant by the term "pure rotation" when discussing the action of a force couple?

**Hint:** Contrast with general plane motion involving translation and rotation.

**Solution:**
**Answer:**
1. Pure rotation means every point on the rigid body rotates in circular paths about axes without any linear displacement or translation of the center of mass.
2. It occurs because the net external force of a couple is identically zero ($\vec{F}_{\text{net}} = 0$).

---

## Card 19
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [couple-equivalence, parallel-axis, torque]
- **Source:** torque-and-equilibrium.md

**Front:** Prove that the moment of a couple is unaltered if the forces are moved to any new parallel positions in their same respective planes, provided the moment magnitude $Fd$ remains constant.

**Hint:** Check the cross-product independence of origin when $\vec{F}_{\text{net}} = 0$.

**Solution:**
**Answer:**
1. The torque of a couple depends only on the cross product $(\vec{r}_1 - \vec{r}_2) \times \vec{F}$.
2. Shifting forces along their parallel planes changes neither the vector separation $(\vec{r}_1 - \vec{r}_2)$ perpendicular to $\vec{F}$ nor the force magnitude $F$.
3. Thus, the torque vector remains strictly invariant under such parallel displacements in the plane.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, couple-properties, multiple-choice-style]
- **Source:** torque-and-equilibrium.md

**Front:** **Review Quiz Card:** Which of the following statements is strictly **true** regarding a force couple acting on a rigid body?
A) It produces linear acceleration proportional to $2F/m$.
B) Its torque magnitude depends on the choice of the origin.
C) Its net torque is identical about every point in space.
D) It can be balanced by a single non-zero force.

**Hint:** Review properties: $\vec{F}_{\text{net}} = 0$, torque invariance, and static equilibrium requirements.

**Solution:**
**Answer:**
1. **Correct Option:** **C) Its net torque is identical about every point in space.**
2. **Explanation:** Since $\vec{F}_{\text{net}} = 0$ for a force couple, the net torque is independent of the reference origin ($\vec{\tau}_O = \vec{\tau}_{O'}$). Option A is false ($\vec{F}_{\text{net}} = 0$). Option B is false. Option D is false because a single force has $\vec{F} \neq 0$ and cannot balance a pure couple unless combined with another couple.
