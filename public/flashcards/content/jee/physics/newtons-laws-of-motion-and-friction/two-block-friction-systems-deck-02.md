---
deckId: "jee-physics-newtons-laws-of-motion-and-friction-two-block-friction-systems-deck-02"
lessonId: "jee-physics-newtons-laws-of-motion-and-friction-two-block-friction-systems"
title: "Two-Block Systems with Friction - Deck 2"
subject: "Physics"
chapter: "Newton's Laws of Motion and Friction"
description: "Advanced two-block problems, varying external forces, threshold force for simultaneous motion, and relative acceleration analysis."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [threshold-force, simultaneous-motion]
- **Source:** lesson-intro

**Front:** What is meant by the threshold force $F_{\text{threshold}}$ applied to the lower block in a two-block system where force is already applied to the upper block?

**Hint:** The minimum applied force needed to prevent relative slip or synchronize accelerations.

**Solution:**
**Answer:** The external force value at which the two blocks just transition from independent slipping to moving together.
1. When force on the lower block is below threshold, blocks slip.
2. At the exact threshold value, limiting static friction is fully utilized while maintaining identical accelerations.

---

## Card 2
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [relative-motion, relative-acceleration]
- **Source:** lesson-intro

**Front:** How is relative acceleration $a_{\text{rel}}$ between two slipping blocks defined in terms of their individual horizontal accelerations $a_A$ and $a_B$?

**Hint:** Magnitude of vector difference between the two accelerations.

**Solution:**
**Answer:** $a_{\text{rel}} = |a_A - a_B|$
1. Represents how fast the separation or closing distance between the blocks changes.
2. Zero when blocks move together without slipping.

---

## Card 3
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [threshold-force-formula, derivation]
- **Source:** lesson-intro

**Front:** For a system with upper block $m_A$ receiving force $F_1$ and lower block $m_B$ receiving force $F_2$, write the condition for equal accelerations at the limiting friction threshold.

**Hint:** Set $a_A = a_B$ using limiting friction $f_{\max} = \mu_s N$.

**Solution:**
**Answer:** $\frac{F_1 - f_{\max}}{m_A} = \frac{F_2 + f_{\max}}{m_B}$
1. Upper block is slowed by friction $f_{\max}$.
2. Lower block is accelerated by external force $F_2$ and forward friction $f_{\max}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [friction-zero-condition, formula]
- **Source:** lesson-intro

**Front:** When both stacked blocks move together under forces applied to both, what condition on the mutual static friction $f$ indicates it has dropped to zero?

**Hint:** When the required internal force transmission vanishes.

**Solution:**
**Answer:** $f = 0$, meaning $a_A = \frac{F_1}{m_A}$ and $a_B = \frac{F_2}{m_B}$ are equal.
1. The blocks accelerate purely due to their respective external forces without needing friction to couple them.
2. Further increase in lower block force reverses the direction of static friction.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [maximum-lower-force, formula]
- **Source:** lesson-intro

**Front:** Write the formula for the maximum external force $F_{\max}$ that can be applied to the lower block without causing the upper block to slip backward relative to the lower block.

**Hint:** Derived by equating maximum static friction capacity during joint acceleration.

**Solution:**
**Answer:** $F_{\max} = (m_A + m_B)\frac{f_{\max}}{m_A}$ (when force is on lower block).
1. Ensures the upper block receives sufficient forward frictional acceleration from the lower block.
2. Exceeding this causes the upper block to lag behind (slip backward).

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [threshold-force-derivation]
- **Source:** lesson-intro

**Front:** Derive the threshold force $F = 150\text{ N}$ applied to the lower block $B$ ($20\text{ kg}$) when upper block $A$ ($10\text{ kg}$) has $120\text{ N}$ applied and $\mu_s = 0.3$ ($g = 10\text{ m/s}^2$).

**Hint:** Set upper block acceleration equal to lower block acceleration at limiting friction $f_{\max} = 30\text{ N}$.

**Solution:**
**Answer:** $a_A = \frac{120 - 30}{10} = 9\text{ m/s}^2$; set $\frac{F + 30}{20} = 9 \implies F = 150\text{ N}$.
1. Limiting friction $f_{\max} = 0.3 \times 10 \times 10 = 30\text{ N}$.
2. Upper block acceleration with $30\text{ N}$ backward friction is $9\text{ m/s}^2$.
3. For lower block to match $9\text{ m/s}^2$ with $30\text{ N}$ forward friction: $\frac{F + 30}{20} = 9 \implies F = 150\text{ N}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [zero-friction-force-derivation]
- **Source:** lesson-intro

**Front:** Derive the value of the external force $F$ on the lower block $B$ ($20\text{ kg}$) required for the static friction $f$ to become zero while moving together with upper block $A$ ($10\text{ kg}$, $120\text{ N}$ applied, $g = 10\text{ m/s}^2$).

**Hint:** Set $f = 0$ in the equations of motion for both blocks.

**Solution:**
**Answer:** $F = 240\text{ N}$.
1. When $f = 0$, upper block acceleration is $a_A = \frac{120}{10} = 12\text{ m/s}^2$.
2. For lower block to have $a_B = 12\text{ m/s}^2$ with zero friction: $\frac{F}{20} = 12 \implies F = 240\text{ N}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, advanced-two-block]
- **Source:** lesson-intro

**Front:** A $10\text{ kg}$ upper block $A$ ($120\text{ N}$ applied) rests on a $20\text{ kg}$ lower block $B$ on a smooth floor ($\mu_s = \mu_k = 0.3$, $g = 10\text{ m/s}^2$). If $F = 0$ is applied to $B$, find acceleration $a_A$.

**Hint:** Friction opposes upper block motion; $f_k = 30\text{ N}$.

**Solution:**
**Answer:** $a_A = 9\text{ m/s}^2$.
1. Kinetic friction $f_k = 0.3 \times 10 \times 10 = 30\text{ N}$ acts backward on $A$.
2. $a_A = \frac{120 - 30}{10} = 9\text{ m/s}^2$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, lower-block-acceleration]
- **Source:** lesson-intro

**Front:** In the setup of Card 8 ($120\text{ N}$ on $10\text{ kg}$ block $A$, $F = 0$ on $20\text{ kg}$ block $B$, $\mu_k = 0.3$, smooth floor, $g = 10\text{ m/s}^2$), find acceleration $a_B$.

**Hint:** The only horizontal force on lower block $B$ is forward kinetic friction $f_k = 30\text{ N}$.

**Solution:**
**Answer:** $a_B = 1.5\text{ m/s}^2$.
1. Kinetic friction $f_k = 30\text{ N}$ acts forward on $B$.
2. $a_B = \frac{30}{20} = 1.5\text{ m/s}^2$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, force-regimes]
- **Source:** lesson-intro

**Front:** In the multi-regime problem where $120\text{ N}$ is on $10\text{ kg}$ block $A$ and variable $F$ is on $20\text{ kg}$ block $B$ ($\mu_s = 0.3$), what happens to static friction $f$ as $F$ increases from $0$ to $150\text{ N}$?

**Hint:** Blocks are slipping for $0 \le F < 150\text{ N}$.

**Solution:**
**Answer:** Kinetic friction remains constant at $30\text{ N}$ while blocks slip independently.
1. For $0 \le F < 150\text{ N}$, the applied force $F$ on $B$ is too small to prevent slipping.
2. Friction is kinetic and locked at $f_k = 30\text{ N}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, friction-reduction]
- **Source:** lesson-intro

**Front:** In the same system ($120\text{ N}$ on $A$, variable $F$ on $B$, $\mu_s = 0.3$), what happens to static friction $f$ as $F$ increases from $150\text{ N}$ to $240\text{ N}$?

**Hint:** Static friction is now active; how does its magnitude change as blocks move together?

**Solution:**
**Answer:** Static friction decreases monotonically from $30\text{ N}$ down to $0\text{ N}$.
1. At $F = 150\text{ N}$, static friction is at its maximum limit $30\text{ N}$.
2. As $F$ increases further, less friction is needed to keep block $B$ accelerating with block $A$, so $f$ drops to $0$ at $F = 240\text{ N}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [friction-direction, comparison]
- **Source:** lesson-intro

**Front:** Compare the direction of friction acting on the upper block $A$ when it is pulled forward versus when it is a passenger block being accelerated purely by the lower block.

**Hint:** Friction always opposes relative motion or impending relative motion.

**Solution:**
**Answer:** When pulled forward, friction opposes its motion (acts backward); when accelerated by lower block, friction acts forward in the direction of motion.
1. On the pulled upper block, relative motion is forward, so friction acts backward.
2. On an unpushed upper block dragged by a moving lower block, relative motion of upper block tends backward, so friction acts forward.

---

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [acceleration-comparison, slipping-vs-joint]
- **Source:** lesson-intro

**Front:** Compare the behavior of accelerations $a_A$ and $a_B$ in Case 1 (move together) versus Case 2 (move separately).

**Hint:** Equality of accelerations vs unequal accelerations.

**Solution:**
**Answer:** In Case 1, $a_A = a_B = a_{\text{common}}$; in Case 2, $a_A \neq a_B$ due to relative slipping.
1. Joint motion forces both blocks to share a single kinematic acceleration.
2. Slipping decouples their equations of motion, resulting in distinct accelerations determined by $f_k$.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, friction-direction-trap]
- **Source:** lesson-intro

**Front:** What is the danger of assuming friction on the lower block always points backward regardless of which block is pulled?

**Hint:** Friction opposes relative sliding, which depends on relative velocities.

**Solution:**
**Answer:** It leads to incorrect sign conventions and wrong acceleration directions.
1. Friction on the lower block points in the direction of motion of the upper block (Newton's 3rd law reaction).
2. Assuming it always opposes the external pull ignores the actual relative slip tendency.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, zero-friction-misconception]
- **Source:** lesson-intro

**Front:** Why is it incorrect to assume that static friction between stacked blocks can never be zero while they are moving together?

**Hint:** Think about the force regime where external forces alone provide identical accelerations.

**Solution:**
**Answer:** Static friction can be exactly zero if the external forces applied to each block naturally yield identical accelerations ($a_A = a_B$).
1. Friction is only required when external forces alone would cause different accelerations.
2. If external forces match the mass ratio ($F_1/m_1 = F_2/m_2$), zero friction is needed.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [table-summary, force-regimes]
- **Source:** lesson-intro

**Front:** In the force regime summary table for lower block force $F$ ($0 \le F \le 240\text{ N}$ with $120\text{ N}$ on upper block), what is the acceleration of the upper block when $F = 0$?

**Hint:** Upper block acceleration is determined by $120\text{ N}$ minus kinetic friction $30\text{ N}$.

**Solution:**
**Answer:** $9\text{ m/s}^2$.
1. $a_A = \frac{120 - 30}{10} = 9\text{ m/s}^2$.
2. Remains constant at $9\text{ m/s}^2$ throughout the slipping regime ($0 \le F < 150\text{ N}$).

---

## Card 17
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [table-summary, joint-acceleration]
- **Source:** lesson-intro

**Front:** In the same regime table, what is the common acceleration of both blocks when $F = 150\text{ N}$ (the threshold of joint motion)?

**Hint:** At threshold, lower block acceleration equals upper block acceleration ($9\text{ m/s}^2$).

**Solution:**
**Answer:** $9\text{ m/s}^2$.
1. Lower block acceleration at $F = 150\text{ N}$ with $30\text{ N}$ forward static friction is $\frac{150 + 30}{20} = 9\text{ m/s}^2$.
2. Matches upper block acceleration exactly.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [assessment, threshold-mcq]
- **Source:** lesson-intro

**Front:** A $10\text{ kg}$ block ($120\text{ N}$ applied) rests on a $20\text{ kg}$ block on a smooth floor ($\mu_s = 0.3$, $g = 10\text{ m/s}^2$). What minimum force $F$ on the lower block achieves joint motion?

**Hint:** Use the threshold derivation equating $a_A$ and $a_B$ at $f_{\max} = 30\text{ N}$.

**Solution:**
**Answer:** $150\text{ N}$.
1. Upper block acceleration with $30\text{ N}$ friction is $9\text{ m/s}^2$.
2. Lower block acceleration requires $\frac{F + 30}{20} = 9 \implies F = 150\text{ N}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [assessment, friction-zero-mcq]
- **Source:** lesson-intro

**Front:** In the system of Card 18 ($10\text{ kg}$ with $120\text{ N}$ on $20\text{ kg}$, $\mu_s = 0.3$), what force $F$ on the lower block makes static friction between the blocks zero?

**Hint:** Set $f = 0$ so both blocks accelerate independently at $12\text{ m/s}^2$.

**Solution:**
**Answer:** $240\text{ N}$.
1. Upper block acceleration with $f = 0$ is $a_A = \frac{120}{10} = 12\text{ m/s}^2$.
2. Lower block acceleration requires $\frac{F}{20} = 12 \implies F = 240\text{ N}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [assessment, comprehensive-mcq]
- **Source:** lesson-intro

**Front:** Why does increasing the lower block force $F$ beyond $150\text{ N}$ in the two-block system cause the required static friction to decrease?

**Hint:** As lower block is pushed harder, it catches up and reduces the friction drag needed from upper block.

**Solution:**
**Answer:** A stronger push on the lower block assists its acceleration, reducing the share of force required from the frictional coupling.
1. Lower block naturally accelerates faster under higher $F$.
2. Less backward friction is needed on upper block to synchronize their accelerations as $F$ increases toward $240\text{ N}$.
