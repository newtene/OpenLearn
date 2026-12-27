---
deckId: "jee-physics-center-of-mass-momentum-and-collision-head-on-collisions-deck-01"
lessonId: "jee-physics-center-of-mass-momentum-and-collision-head-on-collisions"
title: "One-Dimensional Head-On Collisions and Energy Loss Deck 1"
subject: "Physics"
chapter: "Center of Mass Momentum and Collision"
description: "Master foundational principles of 1D head-on collisions, coefficient of restitution, deformation and reformation impulses, general velocity formulas, and kinetic energy loss."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [collision, line-of-impact, kinematics]
- **Source:** head-on-collisions.md

**Front:**
What defines a one-dimensional "head-on" collision between two colliding bodies?

**Hint:**
Think about the relationship between the direction of the relative velocities and the geometric line normal to the touching surfaces.

**Solution:**
**Answer:**
1. A collision is head-on when the velocities of both colliding particles lie along the exact same straight line—the Line of Impact (LOI)—both before and after the collision.
2. Because motion is restricted to a single axis, velocities can be treated as signed scalars without vector components.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [coefficient-of-restitution, collision-phases]
- **Source:** head-on-collisions.md

**Front:**
What physical property does the coefficient of restitution $e$ measure, and what is its range for contact collisions?

**Hint:**
It compares the recovery speed of separation to the approach speed before impact.

**Solution:**
**Answer:**
1. The coefficient of restitution $e$ measures the degree to which colliding bodies reform and bounce back after compression.
2. It is defined as the ratio of the relative speed of separation along the line of impact to the relative speed of approach ($e = \frac{v_2 - v_1}{u_1 - u_2}$).
3. For macroscopic contact collisions, $e$ ranges between $0$ and $1$ ($0 \le e \le 1$).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [collision-phases, impulse, reformation]
- **Source:** head-on-collisions.md

**Front:**
What distinguishes the deformation stage from the reformation stage during a mechanical collision between two solid bodies?

**Hint:**
Consider what happens at the instant of maximum compression and how internal forces act before and after that moment.

**Solution:**
**Answer:**
1. **Deformation stage:** Occurs from initial contact until maximum compression is reached, where both bodies momentarily share a common velocity $v$.
2. **Reformation stage:** Occurs from maximum compression until the bodies bounce apart and separate.
3. The impulse during deformation ($J_D$) arises from compression forces, while the impulse during reformation ($J_R$) arises from material elasticity as the bodies spring back.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [momentum-conservation, line-of-impact]
- **Source:** head-on-collisions.md

**Front:**
Write the equation for the conservation of linear momentum along the line of impact for two colliding masses $m_1$ and $m_2$ with initial velocities $u_1, u_2$ and final velocities $v_1, v_2$.

**Hint:**
Internal normal forces are equal and opposite, so the net external impulsive force along the LOI is zero.

**Solution:**
**Answer:**
1. Total momentum before collision equals total momentum after collision.
2. Equation:
$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$$
3. This holds true at every instant during the collision because internal impact forces cancel out for the system.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [restitution, relative-velocity]
- **Source:** head-on-collisions.md

**Front:**
Express the relation between approach speed, separation speed, and the coefficient of restitution $e$ in a 1D head-on collision.

**Hint:**
Relate relative velocities before and after impact using $e$.

**Solution:**
**Answer:**
1. The relative separation speed is $e$ times the relative approach speed.
2. Equation:
$$v_2 - v_1 = e(u_1 - u_2)$$
3. Here $u_1 > u_2$ is assumed so the bodies approach each other.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [common-velocity, maximum-deformation]
- **Source:** head-on-collisions.md

**Front:**
What is the formula for the common velocity $v$ shared by two colliding bodies at the exact instant of maximum deformation?

**Hint:**
Use momentum conservation at maximum compression where both bodies move together at velocity $v$.

**Solution:**
**Answer:**
1. At maximum deformation, both bodies have identical velocity $v$.
2. Applying momentum conservation: $(m_1 + m_2)v = m_1 u_1 + m_2 u_2$.
3. Formula:
$$v = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [final-velocity, general-formula]
- **Source:** head-on-collisions.md

**Front:**
State the general formula for the final velocity $v_1$ of mass $m_1$ after a 1D head-on collision with mass $m_2$.

**Hint:**
Combine the momentum conservation equation and the restitution relation $v_2 = v_1 + e(u_1 - u_2)$.

**Solution:**
**Answer:**
1. Substitute $v_2$ from the restitution equation into momentum conservation and solve for $v_1$.
2. Formula:
$$v_1 = \frac{m_1 u_1 + m_2 u_2 - m_2 e(u_1 - u_2)}{m_1 + m_2}$$
3. This works for any arbitrary masses and coefficient of restitution $e$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [final-velocity, general-formula]
- **Source:** head-on-collisions.md

**Front:**
State the general formula for the final velocity $v_2$ of mass $m_2$ after a 1D head-on collision with mass $m_1$.

**Hint:**
Symmetrically substitute $v_1 = v_2 - e(u_1 - u_2)$ into the momentum conservation equation.

**Solution:**
**Answer:**
1. Solve the system of conservation of momentum and restitution for $v_2$.
2. Formula:
$$v_2 = \frac{m_1 u_1 + m_2 u_2 + m_1 e(u_1 - u_2)}{m_1 + m_2}$$
3. Notice the positive sign before the $m_1 e(u_1 - u_2)$ numerator term compared to $v_1$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetic-energy-loss, reduced-mass]
- **Source:** head-on-collisions.md

**Front:**
Write the formula for the kinetic energy loss ($KE_{\text{loss}}$) in a 1D head-on collision in terms of reduced mass $\mu$, initial approach speed $v_{\text{app}}$, and coefficient of restitution $e$.

**Hint:**
Express kinetic energy in the center-of-mass frame where only the relative motion energy changes.

**Solution:**
**Answer:**
1. Reduced mass is $\mu = \frac{m_1 m_2}{m_1 + m_2}$ and approach speed is $v_{\text{app}} = u_1 - u_2$.
2. Formula:
$$KE_{\text{loss}} = \frac{1}{2} \mu v_{\text{app}}^2 (1 - e^2)$$
3. For an elastic collision ($e = 1$), energy loss is zero.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, final-velocity, momentum-conservation]
- **Source:** head-on-collisions.md

**Front:**
Derive the expression for final velocity $v_1$ given $m_1, m_2, u_1, u_2,$ and $e$.

**Hint:**
Eliminate $v_2$ using $v_2 = v_1 + e(u_1 - u_2)$ inside $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$.

**Solution:**
**Answer:**
1. Write momentum conservation: $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$.
2. Substitute $v_2 = v_1 + e(u_1 - u_2)$ into it: $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 [v_1 + e(u_1 - u_2)]$.
3. Group $v_1$ terms: $(m_1 + m_2)v_1 = m_1 u_1 + m_2 u_2 - m_2 e(u_1 - u_2)$.
4. Divide by $(m_1 + m_2)$ to yield $v_1 = \frac{m_1 u_1 + m_2 u_2 - m_2 e(u_1 - u_2)}{m_1 + m_2}$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, kinetic-energy-loss, center-of-mass]
- **Source:** head-on-collisions.md

**Front:**
Show how the center-of-mass frame decomposition leads to the $KE_{\text{loss}} = \frac{1}{2}\mu v_{\text{app}}^2(1 - e^2)$ formula.

**Hint:**
Separate total ground-frame kinetic energy into COM kinetic energy ($\frac{1}{2}M v_{\text{cm}}^2$) and relative motion kinetic energy ($\frac{1}{2}\mu v^2$).

**Solution:**
**Answer:**
1. Ground kinetic energy splits into $KE = \frac{1}{2}M v_{\text{cm}}^2 + \frac{1}{2}\mu v_{\text{rel}}^2$.
2. Since external force is zero, $v_{\text{cm}}$ remains constant throughout the collision.
3. Taking $KE_i - KE_f$, the COM term cancels out entirely, leaving $\Delta KE = \frac{1}{2}\mu v_{\text{app}}^2 - \frac{1}{2}\mu v_{\text{sep}}^2$.
4. Substituting $v_{\text{sep}} = e v_{\text{app}}$ yields $KE_{\text{loss}} = \frac{1}{2}\mu v_{\text{app}}^2(1 - e^2)$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [equal-mass, elastic-collision, velocity-exchange]
- **Source:** head-on-collisions.md

**Front:**
What happens to the velocities of two identical masses ($m_1 = m_2 = m$) when they undergo a perfectly elastic ($e = 1$) head-on collision?

**Hint:**
Substitute $m_1 = m_2$ and $e = 1$ into the general final velocity formulas.

**Solution:**
**Answer:**
1. Using $v_1 = \frac{m u_1 + m u_2 - m(1)(u_1 - u_2)}{2m} = u_2$.
2. Using $v_2 = \frac{m u_1 + m u_2 + m(1)(u_1 - u_2)}{2m} = u_1$.
3. The two identical particles completely exchange their velocities upon impact.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [perfectly-inelastic, sticky-collision, max-loss]
- **Source:** head-on-collisions.md

**Front:**
A moving body collides head-on with a stationary body of equal mass and they stick together ($e = 0$). What fraction of the initial kinetic energy is lost?

**Hint:**
Compute initial kinetic energy and compare it to the kinetic energy of the combined mass moving at velocity $\frac{u_1}{2}$.

**Solution:**
**Answer:**
1. Initial KE: $KE_i = \frac{1}{2} m u_1^2$.
2. Common final velocity: $v = \frac{m u_1 + 0}{2m} = \frac{u_1}{2}$.
3. Final KE: $KE_f = \frac{1}{2}(2m)\left(\frac{u_1}{2}\right)^2 = \frac{1}{4}m u_1^2 = \frac{1}{2}KE_i$.
4. Exactly $50\%$ ($\frac{1}{2}$) of the initial kinetic energy is lost in a perfectly inelastic collision between equal masses.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [heavy-target, massive-body, approximation]
- **Source:** head-on-collisions.md

**Front:**
A light particle of mass $m_2$ collides elastically ($e = 1$) head-on with a massive stationary wall of mass $m_1$ ($m_1 \gg m_2$). What is the final velocity of the light particle?

**Hint:**
Apply the heavy-target limit where $m_1 \gg m_2$ and the wall's velocity $u_1 = 0$.

**Solution:**
**Answer:**
1. Using the general formula for $v_2$ with $u_1 = 0$ and $m_1 \gg m_2$:
$$v_2 = \frac{m_1(0) + m_2 u_2 + m_1(1)(0 - u_2)}{m_1 + m_2}$$
2. Dividing numerator and denominator by $m_1$ (since $\frac{m_2}{m_1} \approx 0$): $v_2 \approx -u_2$.
3. The light particle bounces back with the same speed in the opposite direction.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [elastic, inelastic, comparison, energy-loss]
- **Source:** head-on-collisions.md

**Front:**
Compare the kinetic energy loss in an elastic collision ($e = 1$), an inelastic collision ($0 < e < 1$), and a perfectly inelastic collision ($e = 0$).

**Hint:**
Look at the $(1 - e^2)$ term in the kinetic energy loss formula.

**Solution:**
**Answer:**
1. **Elastic ($e = 1$):** $KE_{\text{loss}} = 0$; mechanical energy is fully conserved.
2. **Inelastic ($0 < e < 1$):** $0 < KE_{\text{loss}} < \frac{1}{2}\mu v_{\text{app}}^2$; partial energy loss due to imperfect reformation.
3. **Perfectly inelastic ($e = 0$):** $KE_{\text{loss}} = \frac{1}{2}\mu v_{\text{app}}^2$; maximum possible kinetic energy loss as bodies stick together.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [impulses, deformation, reformation]
- **Source:** head-on-collisions.md

**Front:**
What is the relationship between the impulse of deformation ($J_D$) and the impulse of reformation ($J_R$), and how does the coefficient of restitution $e$ connect them?

**Hint:**
Consider the ratio of restitution forces during the two distinct phases of impact.

**Solution:**
**Answer:**
1. Impulse of deformation $J_D$ acts during compression up to maximum velocity $v$.
2. Impulse of reformation $J_R$ acts during expansion as bodies separate.
3. The coefficient of restitution is defined as their ratio:
$$e = \frac{J_R}{J_D}$$
4. Thus, $J_R = e J_D$, showing that reformation impulse is a fraction $e$ of the deformation impulse.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, signs, relative-speed]
- **Source:** head-on-collisions.md

**Front:**
Why is it a critical mistake to write $u_1 - u_2$ as $u_1 + u_2$ when two bodies move in the same direction, and how do sign conventions prevent this trap?

**Hint:**
Velocities are signed scalars along the coordinate axis. Direction matters before magnitude.

**Solution:**
**Answer:**
1. Approach speed is defined algebraically as $u_1 - u_2$ (assuming $u_1$ chases $u_2$ from behind).
2. If body 2 is moving left ($u_2$ is negative), subtracting a negative number correctly adds its magnitude: $u_1 - (-u_2) = u_1 + u_2$.
3. Blindly adding speeds without respecting vector signs leads to severe calculation errors when velocities point in opposite directions.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, deformation-energy, energy-loss]
- **Source:** head-on-collisions.md

**Front:**
What is the common misconception regarding the maximum potential energy of deformation ($U$) and the final kinetic energy loss ($KE_{\text{loss}}$) in a collision?

**Hint:**
Does all the kinetic energy lost at maximum compression stay lost permanently?

**Solution:**
**Answer:**
1. **Trap:** Assuming all kinetic energy lost up to maximum compression ($U$) is permanently dissipated.
2. **Reality:** $U$ represents the kinetic energy lost *only up to maximum deformation*. During the subsequent reformation phase, a fraction of $U$ is converted back into kinetic energy (unless $e = 0$).
3. Permanent $KE_{\text{loss}}$ is given by $\frac{1}{2}\mu v_{\text{app}}^2(1 - e^2)$, which accounts for incomplete reformation.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, collision-phases, flowchart]
- **Source:** head-on-collisions.md
- **Asset:** assets/basic-types-of-collisions.webp

**Front:**
Based on the classification flowchart of 1D head-on collisions, what are the three distinct regimes defined by the coefficient of restitution $e$?

**Hint:**
Review the values $e = 1$, $0 < e < 1$, and $e = 0$.

**Solution:**
**Answer:**
1. **$e = 1$ (Elastic):** Full reformation, zero kinetic energy loss.
2. **$0 < e < 1$ (Inelastic):** Partial reformation, some kinetic energy lost.
3. **$e = 0$ (Perfectly inelastic):** Zero reformation, bodies stick together, maximum kinetic energy loss.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, problem-solving, restitution]
- **Source:** head-on-collisions.quiz.json

**Front:**
A $2\text{ kg}$ ball moving at $6\text{ m/s}$ collides head-on with a stationary $4\text{ kg}$ ball. If the coefficient of restitution is $e = 0.5$, what is the kinetic energy lost in the collision?

**Hint:**
Calculate reduced mass $\mu$, approach speed $v_{\text{app}}$, and apply $KE_{\text{loss}} = \frac{1}{2}\mu v_{\text{app}}^2(1 - e^2)$.

**Solution:**
**Answer:**
1. Reduced mass $\mu = \frac{2 \times 4}{2 + 4} = \frac{4}{3}\text{ kg}$ and approach speed $v_{\text{app}} = 6 - 0 = 6\text{ m/s}$.
2. Compute $1 - e^2 = 1 - (0.5)^2 = 1 - 0.25 = 0.75$.
3. $KE_{\text{loss}} = \frac{1}{2} \left(\frac{4}{3}\right) (6)^2 (0.75) = 24 \times 0.75 = 18\text{ J}$.
