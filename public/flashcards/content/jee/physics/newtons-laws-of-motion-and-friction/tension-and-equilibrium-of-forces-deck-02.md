---
deckId: "jee-physics-newtons-laws-of-motion-and-friction-tension-and-equilibrium-of-forces-deck-02"
lessonId: "jee-physics-newtons-laws-of-motion-and-friction-tension-and-equilibrium-of-forces"
subject: "Physics"
chapter: "Newton's Laws of Motion and Friction"
title: "Vertical Multi-Block Systems and Equilibrium of Forces"
description: "Master vertical multi-block string systems, upward/downward acceleration, translational equilibrium, concurrent forces, Lami's theorem, and component resolution."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equilibrium, translational-equilibrium, mechanics]
- **Source:** equilibrium-of-concurrent-forces

**Front:** What is the condition for translational equilibrium of a body in an inertial frame?

**Hint:** Think about net force and linear acceleration according to Newton's First and Second Laws.

**Solution:**
**Answer:** The vector sum of all external forces acting on the body must be zero ($\sum \vec{F} = \vec{0}$).
1. Zero net force means zero linear acceleration ($\vec{a} = \vec{0}$).
2. The body may be at rest (static equilibrium) or moving with constant velocity (dynamic equilibrium).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equilibrium, Lami-theorem, coplanar-forces]
- **Source:** graphical-method-lamis-theorem

**Front:** State Lami's Theorem for three concurrent, coplanar forces in static equilibrium.

**Hint:** Relate each force magnitude to the sine of the angle between the *other two* forces.

**Solution:**
**Answer:** Each force is proportional to the sine of the angle between the other two forces: $\frac{F_1}{\sin A} = \frac{F_2}{\sin B} = \frac{F_3}{\sin C}$.
1. Here $A$ is the angle between $\vec{F}_2$ and $\vec{F}_3$, $B$ is between $\vec{F}_1$ and $\vec{F}_3$, and $C$ is between $\vec{F}_1$ and $\vec{F}_2$.
2. Applies strictly to three concurrent, coplanar forces in equilibrium.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [equilibrium, cartesian-components, forces]
- **Source:** analytical-cartesian-component-method

**Front:** When resolving forces for translational equilibrium in a 2D Cartesian coordinate system, what must the sum of components equal along the $x$ and $y$ axes?

**Hint:** Apply $\sum \vec{F} = \vec{0}$ component-wise.

**Solution:**
**Answer:** $\sum F_x = 0$ and $\sum F_y = 0$
1. Independent resolution along orthogonal axes ensures vector equilibrium.
2. Every force's $x$-components must cancel out ($\sum F_{ix} = 0$), and every $y$-component must cancel out ($\sum F_{iy} = 0$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vertical-blocks, tension, acceleration]
- **Source:** example-1

**Front:** In a vertical two-block system where mass $m_2$ is suspended below mass $m_1$ by massless strings and the system accelerates upward at $a$, what is the tension $T_2$ in the lower string?

**Hint:** Draw the Free Body Diagram for the bottom block $m_2$ alone.

**Solution:**
**Answer:** $T_2 = m_2(g + a)$
1. FBD of lower block ($m_2$): upward tension $T_2$, downward weight $m_2 g$, upward acceleration $a$.
2. Equation of motion: $T_2 - m_2 g = m_2 a \implies T_2 = m_2(g + a)$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vertical-blocks, upper-tension, acceleration]
- **Source:** example-1

**Front:** For the vertical two-block system ($m_1$ above $m_2$, accelerating upward at $a$), what is the formula for the tension $T_1$ in the upper string supporting $m_1$?

**Hint:** Consider the forces acting on the upper block $m_1$, including both its weight and the lower string tension $T_2$.

**Solution:**
**Answer:** $T_1 = T_2 + m_1(g + a) = (m_1 + m_2)(g + a)$
1. FBD of upper block ($m_1$): upward tension $T_1$, downward weight $m_1 g$, and downward lower string tension $T_2$.
2. Equation of motion: $T_1 - T_2 - m_1 g = m_1 a \implies T_1 = T_2 + m_1 g + m_1 a = (m_1 + m_2)(g + a)$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vertical-blocks, step-by-step, derivation]
- **Source:** example-1

**Front:** Derive the tensions $T_1$ and $T_2$ for a $2\text{ kg}$ block ($m_1$) suspended above a $3\text{ kg}$ block ($m_2$) accelerating upward at $5\text{ m/s}^2$ ($g = 10\text{ m/s}^2$).

**Hint:** Start with the bottom block to find $T_2$, then use $T_2$ for the top block.

**Solution:**
**Answer:** $T_2 = 45\text{ N}$ and $T_1 = 75\text{ N}$
1. Bottom block ($3\text{ kg}$): $T_2 - 3(10) = 3(5) \implies T_2 - 30 = 15 \implies T_2 = 45\text{ N}$.
2. Top block ($2\text{ kg}$): $T_1 - 45 - 2(10) = 2(5) \implies T_1 - 65 = 10 \implies T_1 = 75\text{ N}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vertical-blocks, static-equilibrium, numerical]
- **Source:** quick-check-2

**Front:** In the same two-block system ($2\text{ kg}$ block above $3\text{ kg}$ block) at **rest** ($a = 0$), what are tensions $T_1$ and $T_2$? ($g = 10\text{ m/s}^2$)

**Hint:** Set $a = 0$ in the vertical equilibrium equations.

**Solution:**
**Answer:** $T_2 = 30\text{ N}$ and $T_1 = 50\text{ N}$
1. Bottom block ($3\text{ kg}$): $T_2 - 3g = 0 \implies T_2 = 30\text{ N}$.
2. Top block ($2\text{ kg}$): $T_1 - T_2 - 2g = 0 \implies T_1 - 30 - 20 = 0 \implies T_1 = 50\text{ N}$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [equilibrium, Lami-theorem, numerical]
- **Source:** example-3

**Front:** A ring is in equilibrium under three coplanar forces: $F_3 = 100\text{ N}$ pointing vertically down, $F_1$ pointing horizontally right, and $F_2$ pointing up-left making $150^\circ$ with $F_1$. Find $F_2$.

**Hint:** Apply Lami's Theorem using the angle opposite to $F_2$ ($90^\circ$) and $F_3$ ($150^\circ$).

**Solution:**
**Answer:** $F_2 = 200\text{ N}$
1. Angle opposite $F_2$ (between $F_1$ and $F_3$) is $90^\circ$. Angle opposite $F_3$ (between $F_1$ and $F_2$) is $150^\circ$.
2. Lami's ratio: $\frac{F_2}{\sin 90^\circ} = \frac{F_3}{\sin 150^\circ}$.
3. Calculation: $\frac{F_2}{1} = \frac{100}{1/2} = 200\text{ N}$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [equilibrium, Lami-theorem, numerical]
- **Source:** example-3

**Front:** For the same three-force system in equilibrium ($F_3 = 100\text{ N}$ down, $F_1$ right, $F_2 = 200\text{ N}$ at $150^\circ$ to $F_1$), find the magnitude of $F_1$.

**Hint:** Use Lami's Theorem with angle $120^\circ$ opposite to $F_1$.

**Solution:**
**Answer:** $F_1 = 100\sqrt{3}\text{ N}$
1. Angles around a point sum to $360^\circ$. With $150^\circ$ and $90^\circ$, the angle opposite $F_1$ is $360^\circ - 150^\circ - 90^\circ = 120^\circ$.
2. Lami's relation: $\frac{F_1}{\sin 120^\circ} = \frac{F_3}{\sin 150^\circ} = 200$.
3. Calculation: $F_1 = 200 \times \sin 120^\circ = 200 \times \frac{\sqrt{3}}{2} = 100\sqrt{3}\text{ N}$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [equilibrium, forces-number, properties]
- **Source:** equilibrium-of-concurrent-forces

**Front:** Compare the requirements for a body in equilibrium under two external forces versus three external forces.

**Hint:** Consider vector addition and lines of action or geometry.

**Solution:**
**Answer:** Two forces must be equal and opposite along the same line; three forces must be coplanar and form a closed vector triangle.
1. Two forces ($\vec{F}_1 + \vec{F}_2 = \vec{0}$) $\implies \vec{F}_1 = -\vec{F}_2$.
2. Three forces ($\vec{F}_1 + \vec{F}_2 + \vec{F}_3 = \vec{0}$) $\implies$ coplanar, concurrent, and form a closed triangle.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [equilibrium-methods, Lami-theorem, components]
- **Source:** graphical-method-lamis-theorem

**Front:** When is it more advantageous to use Lami's Theorem versus Cartesian component resolution for three concurrent forces in equilibrium?

**Hint:** Look at whether the angles between forces are given directly.

**Solution:**
**Answer:** Lami's Theorem is faster when direct angles between the three concurrent forces are known; Cartesian components are better when forces are aligned along coordinate axes or when there are four or more forces.
1. Lami's Theorem avoids explicit angle resolution into $x$ and $y$.
2. Components handle arbitrary numbers of forces and angled coordinate frames systematically.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [Lami-theorem, common-mistakes, trap]
- **Source:** common-mistakes

**Front:** **JEE Trap:** Can Lami's Theorem be applied directly when four concurrent forces act on a particle in equilibrium? Explain.

**Hint:** Check the premise and scope of Lami's Theorem.

**Solution:**
**Answer:** No, Lami's Theorem applies **strictly** to **three** coplanar concurrent forces.
1. For four or more forces, you must use Cartesian component equations ($\sum F_x = 0$, $\sum F_y = 0$).
2. Using Lami's Theorem on four forces will yield incorrect results.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [Lami-theorem, angles, common-mistakes]
- **Source:** common-mistakes

**Front:** **JEE Trap:** In Lami's Theorem $\frac{F_1}{\sin A} = \frac{F_2}{\sin B} = \frac{F_3}{\sin C}$, what is the common error made regarding angles $A$, $B$, and $C$?

**Hint:** Check whether $A$ is the angle adjacent to $F_1$ or opposite to it.

**Solution:**
**Answer:** Using the angle *adjacent* to a force instead of the angle *opposite* to it (the angle between the *other two* forces).
1. $A$ must be the angle between $\vec{F}_2$ and $\vec{F}_3$ (opposite to $\vec{F}_1$).
2. Using interior triangle angles requires the angles of the closed force triangle, not the exterior spatial angles.

---

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [equilibrium, Lami-theorem, diagram]
- **Source:** graphical-method-lamis-theorem
- **Asset:** assets/lamis-theorem.webp

**Front:** **Asset Question:** In the diagram for Lami's Theorem showing three concurrent forces, how are the angles $A$, $B$, and $C$ defined relative to the force vectors?

**Hint:** Look at the angle subtended between two force vectors meeting at a point.

**Solution:**
**Answer:** Each angle is measured directly between the lines of action of the other two force vectors meeting at the concurrent point.
1. The angle opposite $\vec{F}_1$ is the angle between $\vec{F}_2$ and $\vec{F}_3$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [equilibrium, flowchart, decision-tree]
- **Source:** analytical-cartesian-component-method

**Front:** According to the flowchart for concurrent forces in equilibrium, what is the recommended first step when dealing with four or more forces?

**Hint:** Look at how parallel or anti-parallel forces can simplify the system.

**Solution:**
**Answer:** Check for parallel or anti-parallel forces and combine them first.
1. Simplifying parallel/anti-parallel forces reduces the force count.
2. If it reduces to three forces, you can use Lami's theorem or a closed triangle; otherwise, use Cartesian components.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [equilibrium, ratio, quiz-derived]
- **Source:** quick-check-3

**Front:** Three concurrent coplanar forces $\vec{F}_1, \vec{F}_2, \vec{F}_3$ are in equilibrium. If the angle between $\vec{F}_1$ and $\vec{F}_2$ is $90^\circ$ and between $\vec{F}_2$ and $\vec{F}_3$ is $150^\circ$, what is the ratio $F_1 : F_3$?

**Hint:** Find the angle opposite $F_1$ ($150^\circ$) and opposite $F_3$ ($90^\circ$), then apply Lami's Theorem.

**Solution:**
**Answer:** $1 : 2$
1. Angle opposite $F_1$ is $150^\circ$; angle opposite $F_3$ is $90^\circ$.
2. By Lami's Theorem: $\frac{F_1}{\sin 150^\circ} = \frac{F_3}{\sin 90^\circ}$.
3. Ratio: $\frac{F_1}{F_3} = \frac{\sin 150^\circ}{\sin 90^\circ} = \frac{1/2}{1} = \frac{1}{2}$ ($\implies F_1 : F_3 = 1 : 2$).

---

## Card 17
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [Lami-theorem, quiz-derived, equilibrium]
- **Source:** teq-5

**Front:** Three coplanar concurrent forces $\vec{F}_1, \vec{F}_2, \vec{F}_3$ are in equilibrium. Angle between $\vec{F}_2, \vec{F}_3$ is $30^\circ$, and between $\vec{F}_1, \vec{F}_3$ is $60^\circ$. If $F_1 = 10\text{ N}$, find $F_2$.

**Hint:** Angle opposite $F_1$ is $30^\circ$ and opposite $F_2$ is $60^\circ$. Use Lami's Theorem.

**Solution:**
**Answer:** $10\sqrt{3}\text{ N}$
1. Angle opposite $F_1$ is $30^\circ$; angle opposite $F_2$ is $60^\circ$.
2. Lami's formula: $\frac{F_1}{\sin 30^\circ} = \frac{F_2}{\sin 60^\circ}$.
3. Calculation: $F_2 = 10 \times \frac{\sin 60^\circ}{\sin 30^\circ} = 10 \times \frac{\sqrt{3}/2}{1/2} = 10\sqrt{3}\text{ N}$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [vertical-blocks, ratio, quiz-derived]
- **Source:** teq-4

**Front:** A $2\text{ kg}$ block is suspended above a $3\text{ kg}$ block by massless strings, accelerating upward at $5\text{ m/s}^2$ ($g=10\text{ m/s}^2$). What is the ratio $T_1 / T_2$ of upper to lower string tension?

**Hint:** Find $T_1 = 75\text{ N}$ and $T_2 = 45\text{ N}$ first, then take their ratio.

**Solution:**
**Answer:** $\frac{5}{3}$
1. Lower string tension: $T_2 = 3(10 + 5) = 45\text{ N}$.
2. Upper string tension: $T_1 = (2 + 3)(10 + 5) = 75\text{ N}$.
3. Ratio: $\frac{T_1}{T_2} = \frac{75}{45} = \frac{5}{3}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [equilibrium, two-forces, quiz-derived]
- **Source:** teq-2

**Front:** A body is in translational equilibrium under exactly two external forces. Which condition must be satisfied by the two forces?

**Hint:** Apply $\sum \vec{F} = \vec{0}$ to two vectors.

**Solution:**
**Answer:** They must be equal in magnitude and opposite in direction ($\vec{F}_1 = -\vec{F}_2$).
1. $\vec{F}_1 + \vec{F}_2 = \vec{0} \implies \vec{F}_1 = -\vec{F}_2$.
2. This means equal magnitudes and collinear opposing directions.

---

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equilibrium, static-dynamic, definitions]
- **Source:** equilibrium-of-concurrent-forces

**Front:** Distinguish between static equilibrium and dynamic equilibrium for a body in translational equilibrium.

**Hint:** Consider whether the body is stationary or moving.

**Solution:**
**Answer:** In static equilibrium the body is at rest ($\vec{v} = \vec{0}$); in dynamic equilibrium the body moves with constant non-zero velocity ($\vec{v} = \text{constant}$).
1. Both require zero net external force ($\sum \vec{F} = \vec{0}$) and zero acceleration ($\sum \vec{a} = \vec{0}$).
2. The distinction lies entirely in whether the constant velocity vector is zero or non-zero.
