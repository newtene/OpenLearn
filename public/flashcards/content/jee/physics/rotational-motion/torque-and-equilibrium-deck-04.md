---
deckId: "jee-physics-rotational-motion-torque-and-equilibrium-deck-04"
lessonId: "jee-physics-rotational-motion-torque-and-equilibrium"
title: "Toppling vs Sliding and Threshold Analysis"
subject: "Physics"
chapter: "Rotational Motion"
description: "Master normal reaction shift, toppling threshold conditions, sliding vs toppling criteria, and inclined plane tipping."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [toppling, sliding, block-mechanics]
- **Source:** torque-and-equilibrium.md

**Front:** When a horizontal push is applied to a box resting on a rough floor, what two competing mechanical failures can occur as the push increases?

**Hint:** Think about horizontal motion along the floor versus tipping over the front edge.

**Solution:**
**Answer:**
1. **Sliding:** The box overcomes static friction and starts translating across the floor.
2. **Toppling:** The box tips over (rotates) about its front edge before sliding begins.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [normal-reaction, pressure-distribution, shift]
- **Source:** torque-and-equilibrium.md

**Front:** What happens to the line of action of the resultant normal reaction force $N$ when a horizontal pushing force $F$ is applied at the center of mass of a resting block?

**Hint:** Think about how the torque of friction about the center of mass must be balanced.

**Solution:**
**Answer:**
1. Without horizontal force, normal reaction $N$ passes uniformly through the center of the base.
2. When horizontal force $F$ creates a frictional torque about the center of mass, $N$ **shifts forward** toward the leading edge.
3. This forward shift creates an opposing restoring torque to maintain rotational equilibrium.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [toppling-threshold, formula, block-dimensions]
- **Source:** torque-and-equilibrium.md

**Front:** For a uniform rectangular block of mass $m$, base width $a$, and height $b$, write the formula for the maximum horizontal force $F_{\max}$ applied at the center of mass just before toppling occurs.

**Hint:** Balance torques about the leading edge or center of mass at the verge of toppling ($N$ shifts by $a/2$).

**Solution:**
**Answer:**
1. At the verge of toppling, normal reaction $N$ acts at the extreme front edge, creating a moment arm of $a/2$ from the center of mass.
2. Torque balance about COM: $f_r \left(\frac{b}{2}\right) = N \left(\frac{a}{2}\right)$.
3. Since $f_r = F_{\max}$ and $N = mg$, $F_{\max} = mg \frac{a}{b}$.

---

## Card 4
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sliding-vs-toppling, coefficient-friction, condition]
- **Source:** torque-and-equilibrium.md

**Front:** State the exact condition in terms of coefficient of static friction $\mu$, base width $a$, and height $b$ for a block to **slide before toppling** when pushed at the center of mass.

**Hint:** Compare $F_{\max} = mg(a/b)$ with limiting static friction $f_{\text{limiting}} = \mu mg$.

**Solution:**
**Answer:**
1. The block slides before toppling if the force required to topple exceeds the limiting friction: $F_{\max} > f_{\text{limiting}}$.
2. $mg \frac{a}{b} > \mu mg \implies \mu < \frac{a}{b}$.
3. Thus, if $\mu < \frac{a}{b}$, the block always slides first.

---

## Card 5
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [toppling-condition, friction-threshold, blocks]
- **Source:** torque-and-equilibrium.md

**Front:** State the condition for a uniform rectangular block to **topple before sliding** when a horizontal force is applied at its center of mass.

**Hint:** The limiting friction must exceed the toppling threshold force.

**Solution:**
**Answer:**
1. The block topples before sliding if $\mu \ge \frac{a}{b}$ and the applied force $F$ exceeds $mg \frac{a}{b}$.
2. Under this condition, friction is large enough to prevent sliding, allowing the normal reaction to reach the edge and cause the block to tip over.

---

## Card 6
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [flowchart-logic, toppling-decision, sliding]
- **Source:** torque-and-equilibrium.md
- **Asset:** assets/force-couple.webp

**Front:** *Note: Referencing block sliding/toppling logic tree.* According to the stability analysis flowchart for a block of width $a$ and height $b$, what happens if $\mu < \frac{a}{b}$ once sliding begins?

**Hint:** Once sliding starts, does friction increase or stay constant at $\mu mg$?

**Solution:**
**Answer:**
1. If $\mu < \frac{a}{b}$, sliding begins before the toppling threshold is reached.
2. Once sliding occurs, kinetic friction remains constant at $\mu mg$, which is insufficient to provide the torque needed for toppling at any force level.
3. Therefore, the block will **never topple** once sliding starts in this regime.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [top-pull, corner-force, toppling]
- **Source:** torque-and-equilibrium.md

**Front:** A uniform block of mass $m$, width $a$, and height $b$ has a horizontal force $F$ applied at its **top-right corner** instead of the center of mass. What is the minimum force $F_{\min}$ required to topple it?

**Hint:** Take torque about the bottom-right edge where normal reaction shifts.

**Solution:**
**Answer:**
1. Take torque about the bottom-right pivot edge at the verge of toppling.
2. The weight $mg$ acts at distance $a/2$ from the pivot, creating a restoring torque $mg \frac{a}{2}$.
3. The applied force $F$ acts at height $b$, creating an overturning torque $F_{\min} b$.
4. Equating torques: $F_{\min} b = mg \frac{a}{2} \implies F_{\min} = \frac{mg a}{2b}$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [com-vs-top-force, ratio, toppling]
- **Source:** torque-and-equilibrium.md

**Front:** Compare the minimum force needed to topple a block when pulled at the **top corner** ($F_{\min} = \frac{mga}{2b}$) versus when pushed at the **center of mass** ($F_{\max} = \frac{mga}{b}$). What is their ratio?

**Hint:** Divide $F_{\min}$ by $F_{\max}$.

**Solution:**
**Answer:**
1. Top corner toppling force: $F_{\min} = \frac{mga}{2b}$.
2. Center of mass toppling force: $F_{\max} = \frac{mga}{b}$.
3. Ratio: $\frac{F_{\min}}{F_{\max}} = \frac{1}{2}$.
4. It takes **half** the force to topple a block when applied at the top corner compared to the center of mass, because the lever arm about the pivot is doubled ($b$ vs $b/2$).

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, smooth-surface, toppling-trap]
- **Source:** torque-and-equilibrium.md

**Front:** **JEE Trap:** Can a block ever topple on a perfectly smooth (frictionless, $\mu = 0$) horizontal floor when pushed horizontally at its center of mass? Explain.

**Hint:** What creates the torque about the center of mass when pushed at the COM?

**Solution:**
**Answer:**
1. **No.** On a smooth floor ($\mu = 0$), there is zero friction ($f = 0$).
2. A horizontal push at the center of mass produces zero torque about the COM because its line of action passes through the COM.
3. With zero friction and zero torque about COM, the block will simply slide smoothly with infinite acceleration and **never topple**.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inclined-plane, cylinder-toppling, geometry]
- **Source:** torque-and-equilibrium.md

**Front:** A uniform cylinder of radius $r = 15\text{ cm}$ and height $h = 60\text{ cm}$ rests upright on a rough inclined plane of angle $\theta$. What is the critical condition for the cylinder to topple as $\theta$ increases?

**Hint:** The line of action of weight mg must pass outside the base edge of the cylinder.

**Solution:**
**Answer:**
1. As the plane angle $\theta$ increases, the normal reaction shifts toward the downhill edge of the circular base.
2. Toppling occurs when the vertical line of action of weight $mg$ passes through the downhill edge of the base.
3. From geometry, this condition is $\tan\theta = \frac{r}{h/2} = \frac{2r}{h}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inclined-plane, friction-vs-toppling, calculation]
- **Source:** torque-and-equilibrium.md

**Front:** For the cylinder in Card 10 ($r = 15\text{ cm}, h = 60\text{ cm}$), what is the minimum coefficient of friction $\mu$ required for the cylinder to topple before sliding on the inclined plane?

**Hint:** Compare sliding condition ($\tan\theta = \mu$) with toppling condition ($\tan\theta = 2r/h$).

**Solution:**
**Answer:**
1. The cylinder slides when $\tan\theta > \mu$.
2. The cylinder topples when $\tan\theta > \frac{2r}{h} = \frac{2(15)}{60} = 0.50$.
3. For toppling to happen before sliding, the threshold for toppling must be reached before sliding, requiring $\mu \ge 0.50$.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [base-of-support, stability, physics]
- **Source:** torque-and-equilibrium.md

**Front:** Define the "base of support" of a rigid body resting on a surface, and state the golden rule of toppling stability.

**Hint:** Where must the vertical line of action of the center of mass fall relative to the base?

**Solution:**
**Answer:**
1. **Base of Support:** The polygon formed by all the points of contact between the body and its supporting surface.
2. **Stability Rule:** An object remains stable against toppling as long as the vertical line of action of its total weight (passing through the center of mass) falls **within** its base of support.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [leaning-tower, stability, center-of-gravity]
- **Source:** torque-and-equilibrium.md

**Front:** Why does a leaning structure (like the Leaning Tower of Pisa) remain stable as long as its center of gravity stays vertically above its base?

**Hint:** Consider the restoring torque created when the weight line falls inside the footprint.

**Solution:**
**Answer:**
1. As long as the vertical line of action of weight falls inside the base footprint, the normal reaction can shift to provide a counterbalancing restoring torque.
2. If the building leans so far that the center of gravity projects outside the base, the restoring torque disappears and a toppling torque takes over, causing collapse.

---

## Card 14
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [block-tilt, angle-of-repose, geometry]
- **Source:** torque-and-equilibrium.md

**Front:** Derive the maximum tilt angle $\theta_{\max}$ for a block of width $a$ and height $b$ resting on an incline before it tips over.

**Hint:** Draw the diagonal from COM to edge. When does the weight vector fall outside the edge?

**Solution:**
**Answer:**
1. When tilted by angle $\theta$, the line of weight makes angle $\theta$ with the vertical symmetry axis of the block.
2. Toppling occurs when the vertical weight line passes through the lower edge.
3. From triangle geometry at the base, $\tan\theta_{\max} = \frac{a/2}{b/2} = \frac{a}{b}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [wide-vs-narrow, stability, design]
- **Source:** torque-and-equilibrium.md

**Front:** Compare a wide, low-profile sports car with a tall, narrow delivery van in terms of their resistance to toppling during sharp turns.

**Hint:** Compare base width $a$, height $b$, and ratio $a/b$.

**Solution:**
**Answer:**
1. **Sports Car:** Large base width $a$ and low center of mass height $b$, giving a large $a/b$ ratio and high resistance to toppling ($\mu < a/b$ is easily satisfied).
2. **Narrow Van:** Small base width and high center of mass, making it much more susceptible to toppling on sharp turns when lateral centrifugal force acts at the COM.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, normal-reaction, edge-contact]
- **Source:** torque-and-equilibrium.md

**Front:** **JEE Trap:** When a block is on the exact verge of toppling, is the normal reaction distributed uniformly across the base? Explain.

**Hint:** Look at where the resultant normal reaction acts at the verge of toppling.

**Solution:**
**Answer:**
1. **No.** At the verge of toppling, the entire normal reaction $N$ concentrates entirely on the single leading pivot edge of the block.
2. The contact pressure drops to zero everywhere else across the base.
3. This extreme non-uniform pressure distribution is necessary to shift the line of action of $N$ to the extreme corner.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [pushing-vs-pulling, stability, mechanics]
- **Source:** torque-and-equilibrium.md

**Front:** Is it easier to tip a heavy cabinet over by pushing it near the top or pulling it near the bottom? Why?

**Hint:** Compare the torque created about the bottom edge by a top push versus a bottom pull.

**Solution:**
**Answer:**
1. Pushing near the **top** creates a large overturning torque ($\tau = F \times b$) about the bottom edge.
2. Pulling near the **bottom** creates a very small overturning torque due to the small lever arm $b$.
3. Therefore, pushing near the top causes toppling much more easily.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical-problem, block-toppling, threshold]
- **Source:** torque-and-equilibrium.md

**Front:** A uniform rectangular block of mass $10\text{ kg}$, width $0.4\text{ m}$, and height $0.8\text{ m}$ rests on a rough floor ($\mu = 0.6$). A horizontal force $F$ is applied at its center of mass. Will the block slide or topple first? ($g = 10\text{ m/s}^2$).

**Hint:** Calculate $a/b$ and compare with $\mu$, or compare $F_{\max}$ with $f_{\text{limiting}}$.

**Solution:**
**Answer:**
1. Base ratio: $\frac{a}{b} = \frac{0.4}{0.8} = 0.5$.
2. Coefficient of friction: $\mu = 0.6$.
3. Since $\mu (0.6) > \frac{a}{b} (0.5)$, the toppling threshold $F_{\max} = mg \frac{a}{b} = 10(10)(0.5) = 50\text{ N}$ is reached before the limiting friction $f_{\text{lim}} = 0.6(100) = 60\text{ N}$.
4. Therefore, the block will **topple first** at $F = 50\text{ N}$.

---

## Card 19
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [normal-shift, torque-balance, derivation]
- **Source:** torque-and-equilibrium.md

**Front:** Derive the expression for the forward shift $x$ of the normal reaction $N$ from the center of the base when a horizontal force $F$ is applied at height $h$ above the floor on a block of weight $mg$.

**Hint:** Take torque about the center of mass: $F \times h = N \times x$.

**Solution:**
**Answer:**
1. Let $x$ be the forward distance of normal reaction $N$ from the centerline of the base.
2. For rotational equilibrium about the center of mass: clockwise torque of applied force $F \cdot h$ must equal counterclockwise torque of normal reaction $N \cdot x$.
3. Since $N = mg$, $F h = mg x \implies x = \frac{F h}{mg}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, toppling-criteria, multiple-choice-style]
- **Source:** torque-and-equilibrium.md

**Front:** **Review Quiz Card:** A uniform rectangular block of width $a$ and height $b$ rests on a rough floor with coefficient of friction $\mu$. A horizontal force is applied at its center of mass. Under what condition will the block slide before toppling?
A) $\mu > \frac{a}{b}$
B) $\mu < \frac{a}{b}$
C) $\mu = \frac{b}{a}$
D) $\mu < \frac{b}{2a}$

**Hint:** Review the derivation comparing $F_{\max} = mg(a/b)$ and $\mu mg$.

**Solution:**
**Answer:**
1. **Correct Option:** **B) $\mu < \frac{a}{b}$**
2. **Explanation:** Sliding occurs when applied force exceeds limiting friction ($\mu mg$). Toppling occurs when applied force exceeds $mg(a/b)$. If $\mu < a/b$, the maximum force before toppling is greater than the limiting friction, so the block slides first before reaching the toppling threshold.
