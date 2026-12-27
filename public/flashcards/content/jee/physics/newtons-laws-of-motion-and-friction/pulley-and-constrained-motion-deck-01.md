---
deckId: "jee-physics-newtons-laws-of-motion-and-friction-pulley-and-constrained-motion-deck-01"
lessonId: "jee-physics-newtons-laws-of-motion-and-friction-pulley-and-constrained-motion"
title: "Pulley Systems and Constrained Motion - Deck 1"
subject: "Physics"
chapter: "Newton's Laws of Motion and Friction"
description: "Core definitions, ideal string/pulley assumptions, and fundamental Atwood machine dynamics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pulley, definitions, fundamentals]
- **Source:** pulley-and-constrained-motion.md

**Front:** What is the primary mechanical function of an ideal pulley in classical mechanics?

**Hint:** Think about what happens to a cord passing over a smooth, weightless wheel.

**Solution:**
**Answer:** An ideal pulley changes the direction of the cord joining two bodies without altering the magnitude of the tension within a continuous massless string.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [string, definitions, fundamentals]
- **Source:** pulley-and-constrained-motion.md

**Front:** What two key idealizations define an "ideal string" in introductory mechanics problems?

**Hint:** Consider mass and stretching characteristics.

**Solution:**
**Answer:** 
1. Massless (so tension is uniform throughout its length).
2. Inextensible (cannot stretch, meaning connected objects share equal displacement, velocity, and acceleration magnitudes).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [constrained-motion, definitions, fundamentals]
- **Source:** pulley-and-constrained-motion.md

**Front:** What is constrained motion, and what force type typically maintains this restriction?

**Hint:** Think of a block sliding on a wedge or objects linked by a taut rope.

**Solution:**
**Answer:** Constrained motion occurs when an object's movement is restricted by physical boundaries, links, or strings. It is maintained by constraint forces such as tension or normal reactions.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [system-acceleration, formula, dynamics]
- **Source:** pulley-and-constrained-motion.md

**Front:** What is the general heuristic formula for the acceleration $a$ of a single-string connected system of masses?

**Hint:** Ratio of net driving force to total inertia.

**Solution:**
**Answer:** 
$$a = \frac{\text{Net pulling force}}{\text{Total mass to be pulled}}$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [atwood-machine, formula, acceleration]
- **Source:** pulley-and-constrained-motion.md

**Front:** State the exact formula for the acceleration $a$ of an Atwood machine with masses $m_1$ and $m_2$ ($m_1 > m_2$).

**Hint:** Net gravitational pull divided by total mass.

**Solution:**
**Answer:** 
$$a = \frac{m_1 - m_2}{m_1 + m_2}g$$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [atwood-machine, formula, tension]
- **Source:** pulley-and-constrained-motion.md

**Front:** Write the formula for string tension $T$ in a standard Atwood machine with masses $m_1$ and $m_2$.

**Hint:** Derived by substituting acceleration back into either mass's equation of motion.

**Solution:**
**Answer:** 
$$T = \frac{2m_1 m_2}{m_1 + m_2}g$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [atwood-machine, formula, suspension-reaction]
- **Source:** pulley-and-constrained-motion.md

**Front:** What is the formula for the upward reaction force $R$ exerted by the ceiling support holding a fixed Atwood pulley?

**Hint:** Two downward string tensions pull on the pulley axle.

**Solution:**
**Answer:** 
$$R = 2T = \frac{4m_1 m_2}{m_1 + m_2}g$$

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [atwood-machine, derivation, newtons-laws]
- **Source:** pulley-and-constrained-motion.md

**Front:** Show the two individual equations of motion for masses $m_1$ ($> m_2$) in an Atwood machine and combine them to eliminate tension $T$.

**Hint:** Write Newton's second law for $m_1$ (downward) and $m_2$ (upward), then add.

**Solution:**
**Answer:** 
1. $m_1 g - T = m_1 a$
2. $T - m_2 g = m_2 a$
Adding them cancels $T$: $(m_1 - m_2)g = (m_1 + m_2)a \implies a = \frac{m_1 - m_2}{m_1 + m_2}g$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [system-dynamics, derivation, Newton-third-law]
- **Source:** pulley-and-constrained-motion.md

**Front:** How does summing individual equations of motion for a multi-object system eliminate internal tensions?

**Hint:** Invoke Newton's Third Law action-reaction pairs.

**Solution:**
**Answer:** Internal tensions appear as equal and opposite internal forces on connected bodies; by Newton's Third Law, they cancel out when summing all equations, leaving only external forces: $\left(\sum \vec{F}_{\text{ext}}\right)_{\text{sys}} = \sum m_i \vec{a}_i$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [table-hanging, application, solved-problem]
- **Source:** pulley-and-constrained-motion.md

**Front:** A block of mass $m_1 = 4\text{ kg}$ rests on a smooth table, connected over a pulley to hanging mass $m_2 = 1\text{ kg}$. Find acceleration $a$ ($g = 10\text{ m/s}^2$).

**Hint:** Only $m_2 g$ drives the motion, while total mass is $m_1 + m_2$.

**Solution:**
**Answer:** 
$$a = \frac{m_2 g}{m_1 + m_2} = \frac{1 \times 10}{4 + 1} = 2\text{ m/s}^2$$

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [table-hanging, application, tension]
- **Source:** pulley-and-constrained-motion.md

**Front:** For the setup in Card 10 ($m_1 = 4\text{ kg}$, $m_2 = 1\text{ kg}$, $a = 2\text{ m/s}^2$), what is the string tension $T$?

**Hint:** Use the horizontal block's equation of motion ($T = m_1 a$).

**Solution:**
**Answer:** 
$$T = m_1 a = 4\text{ kg} \times 2\text{ m/s}^2 = 8\text{ N}$$

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [monkey-rope, application, jee-problem]
- **Source:** pulley-and-constrained-motion.md

**Front:** A $12\text{ kg}$ monkey climbs a light rope attached to a $16\text{ kg}$ crate on the ground ($g = 10\text{ m/s}^2$). What tension $T$ makes the crate just lose contact?

**Hint:** Normal force $N = 0$ at lift-off threshold.

**Solution:**
**Answer:** 
$$T = 16\text{ kg} \times 10\text{ m/s}^2 = 160\text{ N}$$

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [monkey-rope, application, acceleration]
- **Source:** pulley-and-constrained-motion.md

**Front:** Using the tension $T = 160\text{ N}$ from Card 12, find the upward acceleration $a$ of the $12\text{ kg}$ monkey.

**Hint:** Apply Newton's second law on the monkey: $T - mg = ma$.

**Solution:**
**Answer:** 
$$160 - (12 \times 10) = 12a \implies 40 = 12a \implies a = \frac{10}{3} \approx 3.33\text{ m/s}^2$$

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conceptual-trap, comparison, acceleration]
- **Source:** pulley-and-constrained-motion.md

**Front:** Compare acceleration when a mass $m$ is pulled by an external force $F = 2mg$ versus when a hanging mass $2m$ is attached. Why do they differ?

**Hint:** Inertia of the second body.

**Solution:**
**Answer:** External force $2mg$ accelerates only mass $m$ ($a = g$), whereas hanging mass $2m$ adds its own inertia to the system denominator ($m + 2m = 3m$), giving $a = \frac{g}{3}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [equal-masses, comparison, static-equilibrium]
- **Source:** pulley-and-constrained-motion.md

**Front:** What are the system acceleration $a$, string tension $T$, and pulley suspension reaction $R$ when two equal masses $m_1 = m_2 = m$ hang over a pulley?

**Hint:** Neither side overpowers the other.

**Solution:**
**Answer:** 
$$a = 0,\; T = mg,\; R = 2mg$$

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, trap, suspension-reaction]
- **Source:** pulley-and-constrained-motion.md

**Front:** Why is it incorrect to write suspension reaction $R = (m_1 + m_2)g$ for an accelerating Atwood machine ($m_1 \neq m_2$)?

**Hint:** Consider whether the system is in static equilibrium.

**Solution:**
**Answer:** Because the system is accelerating, string tension $T$ is less than either block's weight. The correct suspension reaction is $R = 2T = \frac{4m_1 m_2}{m_1 + m_2}g$, which is strictly less than $(m_1 + m_2)g$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, trap, tension]
- **Source:** pulley-and-constrained-motion.md

**Front:** What is the pitfall of assuming string tension is uniform across a system containing multiple separate strings or a middle block?

**Hint:** Think about Case IV with a middle block $M$.

**Solution:**
**Answer:** Tension is uniform only along a single continuous massless string. When separate strings or intermediary blocks are present (e.g., $T_1$ and $T_2$), tensions on different segments are generally unequal.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [atwood-machine, diagram, visual-understanding]
- **Source:** pulley-and-constrained-motion.md

**Front:** Describe the physical layout and directional motion of a standard Atwood machine represented in FBD diagrams.

**Hint:** Two unequal hanging masses over a single fixed pulley.

**Solution:**
**Answer:** Mass $m_1$ ($> m_2$) hangs on one side accelerating vertically downward, while $m_2$ hangs on the other side accelerating vertically upward with the same magnitude $a$ via a single connecting cord over a fixed pulley.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [inclined-plane, diagram, force-components]
- **Source:** pulley-and-constrained-motion.md

**Front:** In a pulley system with a mass on an inclined plane, what is the role of the component $mg \cos\theta$?

**Hint:** Perpendicular to the sliding surface.

**Solution:**
**Answer:** $mg \cos\theta$ is balanced perpendicularly by the normal reaction force $N$ from the inclined plane; it does not contribute to motion along the incline (unlike $mg \sin\theta$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, practice, atwood-reaction]
- **Source:** pulley-and-constrained-motion.quiz.json

**Front:** In an Atwood machine with masses $5\text{ kg}$ and $3\text{ kg}$ ($g = 10\text{ m/s}^2$), what is the suspension reaction force $R$?

**Hint:** Find $T$ first ($37.5\text{ N}$), then double it.

**Solution:**
**Answer:** 
$$T = \frac{2(5)(3)}{5 + 3}(10) = 37.5\text{ N} \implies R = 2T = 75\text{ N}$$
