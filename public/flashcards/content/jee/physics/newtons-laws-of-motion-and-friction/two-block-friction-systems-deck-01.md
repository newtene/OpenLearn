---
deckId: "jee-physics-newtons-laws-of-motion-and-friction-two-block-friction-systems-deck-01"
lessonId: "jee-physics-newtons-laws-of-motion-and-friction-two-block-friction-systems"
title: "Two-Block Systems with Friction - Deck 1"
subject: "Physics"
chapter: "Newton's Laws of Motion and Friction"
description: "Core definitions, friction laws, static vs kinetic friction, free body diagrams, and basic no-slip condition tests for stacked blocks."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [friction, two-block-systems, basics]
- **Source:** lesson-intro

**Front:** What physical phenomenon coupling stacked blocks allows an unpushed upper or lower block to accelerate horizontally when no external force is directly applied to it?

**Hint:** Think about the contact surface between two adjacent bodies resisting relative motion.

**Solution:**
**Answer:** Static friction ($f_s$).
1. When an external force is applied to one of two stacked blocks, friction at their contact interface transmits force between them.
2. Static friction acts as the horizontal force accelerating the unpushed block.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [static-friction, self-adjusting, limiting-friction]
- **Source:** lesson-intro

**Front:** Why is static friction ($f_s$) at the contact interface between two stacked blocks described as a self-adjusting variable force?

**Hint:** Consider how static friction behaves before slipping occurs versus its maximum possible limit.

**Solution:**
**Answer:** It takes whatever value is necessary to prevent relative slipping up to a maximum limit.
1. Static friction does not have a fixed magnitude until it reaches threshold slipping.
2. It automatically matches the required force from $F = ma$ until $(f_s)_{\max}$ is reached.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetic-friction, slipping, sliding]
- **Source:** lesson-intro

**Front:** What physical condition marks the exact transition from static friction to kinetic friction at the contact surface between two blocks?

**Hint:** Think about whether the two surfaces are locked together or sliding past each other.

**Solution:**
**Answer:** The onset of relative slipping between the contact surfaces.
1. While locked together without relative motion, static friction operates ($f_s \le \mu_s N$).
2. The moment relative sliding begins, kinetic friction ($f_k = \mu_k N$) takes over.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [limiting-friction, formula, normal-force]
- **Source:** lesson-intro

**Front:** Write the standard formula for the maximum static friction (limiting friction) $(f_s)_{\max}$ between two stacked blocks in terms of coefficient of static friction $\mu_s$ and normal reaction $N$.

**Hint:** Multiply the static friction coefficient by the contact normal force.

**Solution:**
**Answer:** $(f_s)_{\max} = \mu_s N$
1. $\mu_s$ is the coefficient of static friction between the block surfaces.
2. $N$ is the normal reaction force perpendicular to the contact interface between the blocks.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [kinetic-friction, formula, sliding]
- **Source:** lesson-intro

**Front:** Write the formula for kinetic friction $f_k$ once relative motion begins between two sliding blocks in terms of $\mu_k$ and normal reaction $N$.

**Hint:** Similar to limiting friction, but uses kinetic friction coefficient.

**Solution:**
**Answer:** $f_k = \mu_k N$
1. $\mu_k$ is the coefficient of kinetic friction.
2. $N$ is the normal reaction at the contact interface between the sliding blocks.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [newtons-third-law, friction-pairs]
- **Source:** lesson-intro

**Front:** According to Newton's Third Law, how do the friction forces exerted by block $A$ on block $B$ ($f_{AB}$) and block $B$ on block $A$ ($f_{BA}$) relate in magnitude and direction?

**Hint:** Action and reaction forces between two interacting objects.

**Solution:**
**Answer:** Equal in magnitude and opposite in direction ($f_{AB} = -f_{BA}$).
1. They form an internal action-reaction pair at the contact interface.
2. They do not cancel when analyzing the combined two-block system, but act in opposite directions on separate FBDs.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [common-acceleration, case-1, formula]
- **Source:** lesson-intro

**Front:** When two stacked blocks of masses $m_A$ and $m_B$ move together without relative slipping under a net external force $F_{\text{net, ext}}$, what is their common acceleration $a$?

**Hint:** Treat both blocks as a single combined system of mass $m_A + m_B$.

**Solution:**
**Answer:** $a = \frac{F_{\text{net, ext}}}{m_A + m_B}$
1. Combine the masses since internal friction forces cancel out for the system.
2. Divide the net external horizontal force by the total mass.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [no-slip-condition, inequality]
- **Source:** lesson-intro

**Front:** State the mathematical inequality condition that must be satisfied for two stacked blocks to move together without relative slipping.

**Hint:** Compare required static friction with limiting static friction.

**Solution:**
**Answer:** $f_{\text{required}} \le (f_s)_{\max}$
1. $f_{\text{required}}$ is calculated by applying $F = ma$ to one block assuming common acceleration.
2. $(f_s)_{\max} = \mu_s N$ is the maximum capacity of the contact surface.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [eight-step-method, derivation, workflow]
- **Source:** lesson-intro

**Front:** Derive the logical sequence for testing whether two stacked blocks move together or slip in the 8-step method.

**Hint:** Start with FBDs, assume move together, find required friction, and compare.

**Solution:**
**Answer:** Assume Case 1 (move together), compute required $f$, and test $f \le \mu_s N$.
1. Draw FBDs and assume no relative slipping (Case 1).
2. Compute common acceleration $a = \frac{F_{\text{ext}}}{m_1 + m_2}$.
3. Find required friction $f$ from one block's FBD and verify if $f \le \mu_s N$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [slipping-case, separate-acceleration]
- **Source:** lesson-intro

**Front:** Outline the derivation steps for finding individual accelerations $a_A$ and $a_B$ when the no-slip condition fails ($f > f_{\max}$).

**Hint:** Replace static friction with kinetic friction and write separate equations of motion.

**Solution:**
**Answer:** Substitute $f_k = \mu_k N$ into individual block FBDs and solve $F_{\text{net}} = ma$ separately.
1. Replace unknown static friction with kinetic friction $f_k = \mu_k N$.
2. Write Newton's second law for upper block $A$: $a_A = \frac{F_{\text{ext}} - f_k}{m_A}$.
3. Write Newton's second law for lower block $B$: $a_B = \frac{f_k}{m_B}$ (assuming smooth floor).

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, blocks-moving-together]
- **Source:** lesson-intro
- **Asset:** assets/friction-force-diagram.webp

**Front:** A $10\text{ kg}$ upper block $A$ rests on a $20\text{ kg}$ lower block $B$ on a smooth floor ($\mu = 0.5$, $g = 10\text{ m/s}^2$). If $60\text{ N}$ is applied to block $A$, what is the common acceleration?

**Hint:** Check limiting friction and test Case 1 assumption with total mass $30\text{ kg}$.

**Solution:**
**Answer:** $a = 2\text{ m/s}^2$.
1. Total mass of system $m_A + m_B = 10 + 20 = 30\text{ kg}$.
2. Common acceleration $a = \frac{60}{30} = 2\text{ m/s}^2$.
3. Required friction on $20\text{ kg}$ block is $20 \times 2 = 40\text{ N} \le 50\text{ N} (f_{\max})$, so they move together.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, actual-friction]
- **Source:** lesson-intro

**Front:** In the previous setup ($10\text{ kg}$ on $20\text{ kg}$, $\mu = 0.5$, $F = 60\text{ N}$ on upper block, $g = 10\text{ m/s}^2$), what is the actual friction force acting between the two blocks?

**Hint:** Apply $F = ma$ to the lower $20\text{ kg}$ block using its common acceleration.

**Solution:**
**Answer:** $40\text{ N}$.
1. Lower block $B$ ($20\text{ kg}$) accelerates at $2\text{ m/s}^2$.
2. The only horizontal force on block $B$ is friction $f$.
3. $f = m_B a = 20\text{ kg} \times 2\text{ m/s}^2 = 40\text{ N}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, blocks-slipping]
- **Source:** lesson-intro

**Front:** A $10\text{ kg}$ block $A$ is on a $10\text{ kg}$ block $B$ on a smooth floor ($\mu = 0.5$, $g = 10\text{ m/s}^2$). If $101\text{ N}$ is applied horizontally to $A$, find acceleration $a_A$.

**Hint:** Test move together first ($a = 5.05\text{ m/s}^2$), check required friction ($50.5\text{ N} > 50\text{ N}$), then use kinetic friction.

**Solution:**
**Answer:** $a_A = 5.1\text{ m/s}^2$.
1. Limiting friction $f_{\max} = 0.5 \times 10 \times 10 = 50\text{ N}$.
2. Since required friction $50.5\text{ N} > 50\text{ N}$, blocks slip and kinetic friction $f_k = 50\text{ N}$ acts.
3. $a_A = \frac{101 - 50}{10} = 5.1\text{ m/s}^2$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, blocks-slipping]
- **Source:** lesson-intro

**Front:** In the setup of Card 13 ($10\text{ kg}$ on $10\text{ kg}$, $\mu = 0.5$, $F = 101\text{ N}$ on $A$, smooth floor, $g = 10\text{ m/s}^2$), find the acceleration $a_B$ of the lower block.

**Hint:** The only horizontal force on lower block $B$ after slipping is kinetic friction $f_k = 50\text{ N}$.

**Solution:**
**Answer:** $a_B = 5\text{ m/s}^2$.
1. Kinetic friction $f_k = 50\text{ N}$ acts forward on lower block $B$ ($10\text{ kg}$).
2. $a_B = \frac{f_k}{m_B} = \frac{50}{10} = 5\text{ m/s}^2$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [static-vs-kinetic, friction-comparison]
- **Source:** lesson-intro
- **Asset:** assets/static-to-kinetic-friction.webp

**Front:** Compare how static friction and kinetic friction behave regarding magnitude and dependence on relative motion between stacked blocks.

**Hint:** Think variable self-adjusting vs constant sliding value.

**Solution:**
**Answer:** Static friction is variable ($0 \le f_s \le \mu_s N$) opposing impending motion, while kinetic friction is constant ($f_k = \mu_k N$) opposing active relative sliding.
1. Static friction adjusts to keep blocks locked together.
2. Kinetic friction has a fixed magnitude once sliding starts and does not depend on relative velocity magnitude.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [interface-normal-force, comparison]
- **Source:** lesson-intro

**Front:** Contrast the normal force acting at the interface between two stacked blocks ($N_1$) with the normal force acting between the lower block and the ground ($N_2$).

**Hint:** Consider whose weight rests on each surface.

**Solution:**
**Answer:** $N_1 = m_A g$ (depends only on upper block weight), while $N_2 = (m_A + m_B)g$ (depends on total weight of both blocks).
2. The friction between blocks depends strictly on $N_1$, not $N_2$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, limiting-friction-trap]
- **Source:** lesson-intro

**Front:** Why is it a trap to assume friction between stacked blocks immediately equals $\mu_s N$ the moment an external force is applied?

**Hint:** Remember the property of static friction before reaching its threshold.

**Solution:**
**Answer:** Static friction is self-adjusting and only equals $\mu_s N$ at the exact threshold of slipping.
1. Below the threshold, static friction equals the required force to maintain joint motion.
2. Assuming maximum friction prematurely leads to incorrect acceleration calculations.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, normal-force-trap]
- **Source:** lesson-intro

**Front:** What is the common error when calculating the limiting friction between an upper block $A$ and lower block $B$, and what is the correct normal force to use?

**Hint:** Do not use the total combined weight of both blocks for the upper interface.

**Solution:**
**Answer:** Error: Using $(m_A + m_B)g$. Correct: Using $m_A g$ because only upper block weight presses the upper interface.
1. The contact surface between $A$ and $B$ only supports block $A$.
2. Using total weight exaggerates the limiting friction capacity.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [fbd, diagram, action-reaction]
- **Source:** lesson-intro

**Front:** Describe how friction forces must be represented on separate Free Body Diagrams (FBDs) for two stacked blocks to satisfy Newton's Third Law.

**Hint:** Action-reaction pair directions at the shared contact boundary.

**Solution:**
**Answer:** Equal in magnitude, drawn in opposite directions on block $A$ and block $B$.
1. If friction acts backward on upper block $A$, it must act forward on lower block $B$.
2. Drawing them in the same direction violates Newton's Third Law.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, assessment]
- **Source:** lesson-intro

**Front:** A $10\text{ kg}$ block rests on a $20\text{ kg}$ block on a smooth floor with $\mu = 0.5$ ($g = 10\text{ m/s}^2$). If a horizontal force of $60\text{ N}$ is applied to the upper block, what conclusion is reached when checking the required friction?

**Hint:** Required friction is $40\text{ N}$, compare with $f_{\max} = 50\text{ N}$.

**Solution:**
**Answer:** Required friction ($40\text{ N}$) is less than limiting friction ($50\text{ N}$), so blocks move together at $2\text{ m/s}^2$.
1. Common acceleration $a = \frac{60}{30} = 2\text{ m/s}^2$.
2. Required friction $f = 20 \times 2 = 40\text{ N} \le 50\text{ N}$, confirming Case 1.
