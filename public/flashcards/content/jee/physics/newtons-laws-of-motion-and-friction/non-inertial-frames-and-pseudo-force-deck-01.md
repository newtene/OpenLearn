---
deckId: "jee-physics-newtons-laws-of-motion-and-friction-non-inertial-frames-and-pseudo-force-deck-01"
lessonId: "jee-physics-newtons-laws-of-motion-and-friction-non-inertial-frames-and-pseudo-force"
title: "Non-Inertial Frames, Pseudo Force, and Apparent Weight in Lifts"
subject: "Physics"
chapter: "Newton's Laws of Motion and Friction"
description: "Master inertial vs non-inertial frames, pseudo force vectors, apparent weight in elevators across all lift motions, free fall, and wedge dynamics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [frames, inertial-frame, definition]
- **Source:** lesson-intro

**Front:**
What defines an inertial frame of reference in mechanics?

**Hint:**
Think about the acceleration and velocity requirements of the coordinate system.

**Solution:**
**Answer:** An inertial frame is a coordinate system that is either at rest or moving with a constant (uniform) velocity, meaning its acceleration with respect to an absolute inertial observer is zero ($\vec{a} = 0$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [frames, non-inertial-frame, definition]
- **Source:** lesson-intro

**Front:**
What distinguishes a non-inertial frame of reference from an inertial one?

**Hint:**
Focus on whether uniform motion or acceleration determines the classification.

**Solution:**
**Answer:** A non-inertial frame is any frame of reference that is **accelerating** ($\vec{a}_{\text{frame}} \neq 0$). In such a frame, Newton's second law fails unless fictitious forces are introduced.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [pseudo-force, definition, fictitious-force]
- **Source:** pseudo-force-properties

**Front:**
Why is a pseudo force also referred to as a fictitious or inertial force?

**Hint:**
Consider the origin of the force—does it arise from physical contact or fields between bodies?

**Solution:**
**Answer:** It is called fictitious because it does not originate from any physical interaction or mutual attraction between two bodies in the universe, meaning it has no Newton's third-law reaction pair.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [pseudo-force, formula, vector-form]
- **Source:** pseudo-force-properties

**Front:**
Write the vector formula for a pseudo force $\vec{F}_{\text{pseudo}}$ acting on an object of mass $m$ inside a frame accelerating with $\vec{a}_{\text{frame}}$.

**Hint:**
Remember the minus sign indicating the direction relative to frame acceleration.

**Solution:**
**Answer:** 
$$
\vec{F}_{\text{pseudo}} = -m\vec{a}_{\text{frame}}
$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [apparent-weight, lift-motion, formula]
- **Source:** apparent-weight-lifts

**Front:**
What is the formula for the apparent weight ($W_{\text{app}}$) or normal reaction $N$ of a person of mass $m$ in a lift accelerating upward with acceleration $a$?

**Hint:**
Consider both gravitational weight and the downward pseudo force acting in the lift frame.

**Solution:**
**Answer:** 
$$
W_{\text{app}} = N = m(g + a)
$$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [apparent-weight, lift-motion, formula]
- **Source:** apparent-weight-lifts

**Front:**
What is the formula for the apparent weight ($W_{\text{app}}$) of a person of mass $m$ in a lift accelerating downward with acceleration $a$?

**Hint:**
The pseudo force acts upward when the lift accelerates downward.

**Solution:**
**Answer:** 
$$
W_{\text{app}} = N = m(g - a)
$$

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [free-fall, weightlessness, formula]
- **Source:** apparent-weight-lifts

**Front:**
What is the apparent weight of a body of mass $m$ inside an elevator undergoing free fall ($a = g$ downward)?

**Hint:**
Substitute $a = g$ into the downward acceleration formula.

**Solution:**
**Answer:** 
$$
W_{\text{app}} = m(g - g) = 0
$$
The body experiences complete weightlessness.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [relative-acceleration, derivation, Newton-laws]
- **Source:** elevator-derivation

**Front:**
Starting from relative acceleration kinematics $\vec{a}_{B,\text{elevator}} = \vec{a}_{B,G} - \vec{a}_{\text{elevator},G}$, derive how the pseudo force term appears in the elevator's frame.

**Hint:**
Multiply both sides by mass $m$ and rearrange real external forces from the ground frame.

**Solution:**
**Answer:** 
1. Multiply by $m$: $m\vec{a}_{B,\text{elevator}} = m\vec{a}_{B,G} - m\vec{a}_{\text{elevator},G}$.
2. Recognize $m\vec{a}_{B,G} = \sum \vec{F}_{\text{real}}$.
3. Rearrange: $\sum \vec{F}_{\text{real}} + (-m\vec{a}_{\text{elevator},G}) = m\vec{a}_{B,\text{elevator}}$, where $-m\vec{a}_{\text{elevator},G}$ is $\vec{F}_{\text{pseudo}}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [wedge-block, derivation, non-inertial-frame]
- **Source:** worked-example-3

**Front:**
For a block of mass $m$ staying stationary on a smooth wedge of inclination $\theta$ and mass $M$, derive the required horizontal acceleration $a$ of the wedge using the wedge frame.

**Hint:**
Set net force to zero in the wedge frame and balance components along and perpendicular to the incline.

**Solution:**
**Answer:** 
1. In the wedge frame, real forces ($mg$ down, $N$ normal) and pseudo force ($ma$ left) balance: $N\cos\theta = mg$ and $N\sin\theta = ma$.
2. Divide the horizontal equation by the vertical equation: $\frac{N\sin\theta}{N\cos\theta} = \frac{ma}{mg} \implies \tan\theta = \frac{a}{g}$.
3. Result: $a = g\tan\theta$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-pseudo-force, application, coordinate-geometry]
- **Source:** worked-example-2

**Front:**
A block of mass $2\text{ kg}$ is kept in a box moving with velocity $2\hat{i}\text{ m/s}$ and acceleration $(-3\hat{i} + 4\hat{j})\text{ m/s}^2$. What is the pseudo force vector on the block?

**Hint:**
Remember that frame velocity is irrelevant; use only mass and frame acceleration vector.

**Solution:**
**Answer:** 
$$
\vec{F}_{\text{pseudo}} = -m\vec{a}_{\text{frame}} = -2(-3\hat{i} + 4\hat{j}) = (6\hat{i} - 8\hat{j})\text{ N}
$$

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lift-motion, retarding-motion, application]
- **Source:** quick-check-1

**Front:**
A person of mass $60\text{ kg}$ stands on a weighing scale in a lift moving downward and slowing down at $2\text{ m/s}^2$ ($g = 10\text{ m/s}^2$). Calculate the scale reading.

**Hint:**
Slowing down while moving downward means the acceleration vector is directed upward.

**Solution:**
**Answer:** 
1. Upward acceleration $a = 2\text{ m/s}^2$.
2. Apparent weight formula: $N = m(g + a)$.
3. Calculation: $60(10 + 2) = 720\text{ N}$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [wedge-force, system-acceleration, application]
- **Source:** worked-example-3

**Front:**
A smooth wedge of mass $M = 3\text{ kg}$ and $\theta = 45^\circ$ carries a block of mass $m = 1\text{ kg}$. Find the horizontal force $F$ to keep the block stationary ($g = 10\text{ m/s}^2$).

**Hint:**
Calculate the required acceleration $a = g\tan\theta$, then apply $F = (M + m)a$.

**Solution:**
**Answer:** 
1. Required acceleration: $a = g\tan 45^\circ = 10\text{ m/s}^2$.
2. Total mass: $M + m = 3 + 1 = 4\text{ kg}$.
3. Force: $F = (M + m)a = 4 \times 10 = 40\text{ N}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [frame-comparison, block-acceleration, application]
- **Source:** worked-example-1

**Front:**
A $5\text{ kg}$ block on a smooth table has a $5\text{ N}$ horizontal force. An observer $C$ accelerates right at $3\text{ m/s}^2$. What is the block's acceleration in $C$'s frame?

**Hint:**
Add the pseudo force $m a_C$ acting left in observer $C$'s non-inertial frame.

**Solution:**
**Answer:** 
1. Pseudo force left: $5 \times 3 = 15\text{ N}$.
2. Net force left: $15 - 5 = 10\text{ N}$.
3. Acceleration in $C$: $\frac{10}{5} = 2\text{ m/s}^2$ to the left.

---

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [inertial-vs-non-inertial, comparison, frames]
- **Source:** inertial-vs-non-inertial-frames

**Front:**
Compare how Newton's second law is applied in an inertial frame versus a non-inertial frame.

**Hint:**
Consider whether extra forces are required in the equations of motion.

**Solution:**
**Answer:** 
- **Inertial frame:** $\sum \vec{F}_{\text{real}} = m\vec{a}$ (only real physical forces).
- **Non-inertial frame:** $\sum \vec{F}_{\text{real}} + \vec{F}_{\text{pseudo}} = m\vec{a}_{\text{rel}}$ (real forces plus pseudo force).

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ground-vs-lift, apparent-weight, comparison]
- **Source:** elevator-derivation

**Front:**
Compare the normal reaction $N$ experienced by a passenger in a lift accelerating upward ($a$) versus accelerating downward ($a$).

**Hint:**
Check whether the pseudo force acts downward or upward in each case.

**Solution:**
**Answer:** 
- **Upward acceleration:** $N = m(g + a)$ (apparent weight increases).
- **Downward acceleration:** $N = m(g - a)$ (apparent weight decreases).

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, pseudo-force, ground-frame, trap]
- **Source:** common-mistakes-1

**Front:**
**Trap Alert:** Why is it incorrect to include a pseudo force when writing the equation of motion from the ground frame?

**Hint:**
Recall which frames satisfy Newton's laws with real forces only.

**Solution:**
**Answer:** The ground frame is an inertial frame ($\vec{a} = 0$). Pseudo forces are mathematical artifacts introduced *only* in non-inertial (accelerating) frames to make Newton's laws hold. Including them in an inertial frame yields incorrect results.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, velocity-vs-acceleration, trap]
- **Source:** common-mistakes-2

**Front:**
**Trap Alert:** An elevator moves upward at a constant speed of $10\text{ m/s}$. Does a passenger on a scale feel heavier ($N > mg$)? Explain.

**Hint:**
Does constant velocity imply acceleration?

**Solution:**
**Answer:** No. A constant velocity means acceleration $a = 0$, so no pseudo force acts. The scale reading remains $N = mg$. Only *acceleration* (changing velocity magnitude or direction) creates a pseudo force.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, retarding-motion, trap]
- **Source:** common-mistakes-3

**Front:**
**Trap Alert:** A lift is moving *upward* but slowing down at $2\text{ m/s}^2$. Does the passenger feel heavier or lighter? Explain why.

**Hint:**
Focus on the direction of the acceleration vector, not the direction of motion.

**Solution:**
**Answer:** The passenger feels **lighter** ($N = m(g - a)$). Even though motion is upward, slowing down means the acceleration vector points downward, making the pseudo force act upward and reduce the normal reaction.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [fbd, lift-observer, diagram-concept]
- **Source:** apparent-weight-lifts-assets

**Front:**
Describe the essential forces shown in the Free Body Diagram of a passenger standing on a weighing scale inside an accelerating elevator.

**Hint:**
Think of vertical forces acting on the passenger's body.

**Solution:**
**Answer:** 
1. Downward gravitational force ($mg$).
2. Upward normal reaction ($N$) exerted by the scale floor.
3. In the non-inertial elevator frame, an additional vertical pseudo force ($-m\vec{a}_{\text{lift}}$) is also included.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-anchor, multi-concept, assessment]
- **Source:** quiz-prf-6

**Front:**
A $2\text{ kg}$ block rests on a smooth $6\text{ kg}$ wedge ($\theta = 30^\circ$). What horizontal force $F$ keeps the block stationary relative to the wedge? ($g = 10\text{ m/s}^2$)

**Hint:**
Use $a = g\tan\theta$ for the system acceleration and multiply by total mass $(M + m)$.

**Solution:**
**Answer:** 
1. Acceleration $a = 10\tan 30^\circ = \frac{10}{\sqrt{3}}\text{ m/s}^2$.
2. Total mass $M + m = 6 + 2 = 8\text{ kg}$.
3. Force $F = 8 \times \frac{10}{\sqrt{3}} = \frac{80}{\sqrt{3}}\text{ N}$.

