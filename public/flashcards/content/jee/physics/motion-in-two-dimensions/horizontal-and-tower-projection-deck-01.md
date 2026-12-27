---
deckId: "jee-physics-motion-in-two-dimensions-horizontal-and-tower-projection-deck-01"
lessonId: "jee-physics-motion-in-two-dimensions-horizontal-and-tower-projection"
title: "Horizontal Projection and Tower Projection Fundamentals"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Core concepts, formulas, derivations, applications, traps, and diagrams for horizontal projection and tower projection."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [horizontal-projection, kinematics, fundamentals]
- **Source:** lesson-intro

**Front:** What is horizontal projection, and what physical principle allows us to analyze its horizontal and vertical motions independently?

**Hint:** Think about gravity's direction and whether horizontal forces act on a free-falling projectile in a vacuum.

**Solution:**
**Answer:** Horizontal projection is the motion of an object launched parallel to the horizontal from an elevated height under uniform gravity. They are independent because gravity acts purely vertically ($a_y = -g$), leaving horizontal acceleration $a_x = 0$ so horizontal velocity remains constant without interfering with vertical free fall.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [time-of-flight, horizontal-projection, height]
- **Source:** lesson-time-of-flight

**Front:** Define the time of flight $t$ for a body projected horizontally from a height $h$, and state what variables it depends upon.

**Hint:** Look at the vertical motion equation starting with initial vertical velocity $u_y = 0$.

**Solution:**
**Answer:** The time of flight is the total duration $t$ the projectile takes to fall from height $h$ to the ground. It is given by $t = \sqrt{\frac{2h}{g}}$ and depends solely on the vertical drop height $h$ and acceleration due to gravity $g$, being completely independent of the horizontal launch speed $u$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [horizontal-range, projectile, kinematics]
- **Source:** lesson-horizontal-range

**Front:** What is the physical definition of horizontal range $R$ in horizontal projection, and how is it calculated from launch speed and time of flight?

**Hint:** Range is the ground distance measured from the base of the tower to the impact point.

**Solution:**
**Answer:** Horizontal range $R$ is the total horizontal distance covered by the projectile from the base of the cliff or tower to its landing point. Since horizontal acceleration is zero ($a_x = 0$), it is calculated as the product of constant horizontal speed and time of flight: $R = u \cdot t = u\sqrt{\frac{2h}{g}}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, horizontal-projection, time-of-flight]
- **Source:** lesson-time-of-flight

**Front:** Write the exact formula for the time of flight $t$ of a body projected horizontally from height $h$ and derive it in one step from vertical kinematics.

**Hint:** Use $S_y = u_y t + \frac{1}{2}a_y t^2$ with $S_y = -h$, $u_y = 0$, and $a_y = -g$.

**Solution:**
**Answer:** The formula is $t = \sqrt{\frac{2h}{g}}$. Derivation: $-h = 0 \cdot t + \frac{1}{2}(-g)t^2 \implies h = \frac{1}{2}gt^2 \implies t = \sqrt{\frac{2h}{g}}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, horizontal-range, projectile]
- **Source:** lesson-horizontal-range

**Front:** State the formula for horizontal range $R$ of a projectile launched horizontally from height $h$ with speed $u$.

**Hint:** Substitute the time of flight expression into the horizontal displacement formula $S_x = u_x t$.

**Solution:**
**Answer:** The formula is $R = u\sqrt{\frac{2h}{g}}$. Since $u_x = u$ and $t = \sqrt{\frac{2h}{g}}$, multiplying them directly yields the horizontal range.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, velocity, instantaneous-speed]
- **Source:** lesson-velocity-at-point

**Front:** Write the formulas for the velocity components $v_x$ and $v_y$, instantaneous speed $v$, and angle $\theta$ below the horizontal at any time $t$ for a horizontally projected body.

**Hint:** Remember $v_x = u$, $v_y = -gt$, and combine them using Pythagoras and tangent.

**Solution:**
**Answer:** 
1. $v_x = u$
2. $v_y = -gt$ (magnitude $gt$ downward)
3. Instantaneous speed $v = \sqrt{v_x^2 + v_y^2} = \sqrt{u^2 + g^2t^2}$
4. Direction angle $\tan\theta = \frac{|v_y|}{v_x} = \frac{gt}{u}$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, impact-velocity, ground]
- **Source:** lesson-impact-velocity

**Front:** Give the formula for the impact speed $v$ of a horizontally projected projectile just before it strikes the ground after falling through height $h$.

**Hint:** Use $v_y^2 = u_y^2 + 2a_y S_y$ where $u_y = 0$, $a_y = -g$, and $S_y = -h$.

**Solution:**
**Answer:** The impact speed formula is $v = \sqrt{u^2 + 2gh}$. Vertical impact component is $v_y = \sqrt{2gh}$, which combines with horizontal component $v_x = u$ to give $v = \sqrt{u^2 + (\sqrt{2gh})^2} = \sqrt{u^2 + 2gh}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [formula, trajectory-equation, parabola]
- **Source:** lesson-equation-of-trajectory

**Front:** Derive the equation of trajectory $y$ as a function of $x$ for a horizontal projection launched from the origin $(0,0)$ with speed $u$.

**Hint:** Eliminate time $t$ between $x = ut$ and $y = -\frac{1}{2}gt^2$.

**Solution:**
**Answer:** The equation is $y = -\frac{gx^2}{2u^2}$. Derivation: From $x = ut$, we get $t = \frac{x}{u}$. Substituting into $y = -\frac{1}{2}gt^2$ yields $y = -\frac{1}{2}g\left(\frac{x}{u}\right)^2 = -\frac{gx^2}{2u^2}$, representing a downward-opening parabola.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, time-of-flight, vertical-kinematics]
- **Source:** lesson-time-of-flight

**Front:** Show the step-by-step derivation of the time of flight $t = \sqrt{\frac{2h}{g}}$ for horizontal projection from height $h$.

**Hint:** Set up vertical displacement with origin at the launch point and ground at $y = -h$.

**Solution:**
**Answer:** 
1. Choose origin at launch point; initial vertical position $y_0 = 0$, final vertical position $y = -h$.
2. Initial vertical velocity $u_y = 0$; vertical acceleration $a_y = -g$.
3. Apply kinematic equation $S_y = u_y t + \frac{1}{2}a_y t^2$: $-h = 0 \cdot t + \frac{1}{2}(-g)t^2$.
4. Simplify and solve for $t$: $h = \frac{1}{2}gt^2 \implies t = \sqrt{\frac{2h}{g}}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, tower-projection, quadratic-time]
- **Source:** lesson-projection-from-tower-case-ii

**Front:** Derive the quadratic equation for the time of flight $T$ when a projectile is launched from a tower of height $h$ at an angle $\theta$ above the horizontal.

**Hint:** Use vertical displacement $S_y = -h$, initial vertical velocity $u_y = u\sin\theta$, and $a_y = -g$.

**Solution:**
**Answer:** 
1. Launch point is origin $(0,0)$; landing point is at vertical displacement $S_y = -h$.
2. Initial vertical component is $u_y = u\sin\theta$ and vertical acceleration is $a_y = -g$.
3. Apply $S_y = u_y T + \frac{1}{2}a_y T^2$: $-h = (u\sin\theta)T + \frac{1}{2}(-g)T^2$.
4. Rearrange into standard quadratic form: $\frac{1}{2}gT^2 - (u\sin\theta)T - h = 0$, or $gT^2 - 2u\sin\theta\,T - 2h = 0$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, stunt-rider, numerical]
- **Source:** lesson-worked-example-1

**Front:** A stunt rider drives off a cliff edge with horizontal speed $v_0 = 9\text{ m/s}$. After $t = 0.5\text{ s}$, what is his vertical coordinate $y$? ($g = 10\text{ m/s}^2$)

**Hint:** Use $y = -\frac{1}{2}gt^2$ with $g = 10$ and $t = 0.5$.

**Solution:**
**Answer:** $y = -1.25\text{ m}$. Calculation: $y = -\frac{1}{2}(10)(0.5)^2 = -5(0.25) = -1.25\text{ m}$, indicating he is $1.25\text{ m}$ below the cliff edge.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, tower-height, range]
- **Source:** lesson-worked-example-2

**Front:** A ball is thrown from a tower at $10\text{ m/s}$ at $37^\circ$ above horizontal and lands $16\text{ m}$ from the base. Find the time of flight $T$. ($\cos 37^\circ = 0.8$)

**Hint:** Use $R = u_x T$ where $u_x = u\cos 37^\circ$.

**Solution:**
**Answer:** $T = 2\text{ s}$. Calculation: $u_x = 10 \times 0.8 = 8\text{ m/s}$. Since $R = u_x T \implies 16 = 8T$, we get $T = 2\text{ s}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, max-height, tower-projection]
- **Source:** lesson-worked-example-3

**Front:** From an $11\text{ m}$ tower, a stone is projected at $10\text{ m/s}$ at $37^\circ$ above horizontal. What is its maximum height above the ground? ($g = 10$, $\sin 37^\circ = 0.6$)

**Hint:** Max height above tower is $\frac{u_y^2}{2g}$. Add tower height $h = 11\text{ m}$.

**Solution:**
**Answer:** $12.8\text{ m}$. Calculation: $u_y = 10(0.6) = 6\text{ m/s}$. Height above tower top is $\frac{6^2}{2(10)} = \frac{36}{20} = 1.8\text{ m}$. Total height above ground = $11 + 1.8 = 12.8\text{ m}$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, below-horizontal, time-of-flight]
- **Source:** lesson-worked-example-4

**Front:** A stone is thrown from a $25\text{ m}$ tower at $10\text{ m/s}$ at $30^\circ$ below horizontal ($g = 10\text{ m/s}^2$). Set up the quadratic equation for its time of flight $T$.

**Hint:** Use Case (iii) formula $h = (u\sin\theta)T + \frac{1}{2}gT^2$.

**Solution:**
**Answer:** $5T^2 + 5T - 25 = 0$ (or $T^2 + T - 5 = 0$). Calculation: $h = 25$, $u_y = 10\sin 30^\circ = 5\text{ m/s}$, $\frac{1}{2}g = 5$, giving $25 = 5T + 5T^2$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, tower-cases, impact-speed]
- **Source:** lesson-projection-from-tower

**Front:** Compare the impact speeds on the ground for three identical projectiles thrown from a tower of height $h$ with speed $u$ at: (i) horizontal, (ii) $\theta$ above horizontal, (iii) $\theta$ below horizontal. Which one hits fastest?

**Hint:** Think about conservation of mechanical energy or the work-energy theorem ($v_B = \sqrt{u^2 + 2gh}$).

**Solution:**
**Answer:** All three projectiles hit the ground with the **exact same impact speed** $v_B = \sqrt{u^2 + 2gh}$. The launch angle $\theta$ does not affect the final impact speed because gravity is conservative and does the same net work over vertical drop $h$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, flight-time, above-vs-below]
- **Source:** lesson-worked-examples-3-4

**Front:** Compare the time of flight of a projectile thrown upward at angle $+\theta$ from a tower versus one thrown downward at angle $-\theta$ with the same speed $u$ from the same height $h$. Which has a longer flight time?

**Hint:** Upward projection goes up first before falling down, while downward projection starts dropping immediately.

**Solution:**
**Answer:** The projectile thrown upward ($+\theta$) always has a **longer time of flight** than the one thrown downward ($-\theta$). Upward projection must first rise, reach a peak, and fall back down past the tower top, whereas downward projection immediately gains downward displacement.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, common-mistake, sign-convention]
- **Source:** lesson-common-mistakes-1

**Front:** What is the most common sign error students make when applying vertical kinematics $S_y = u_y T + \frac{1}{2}a_y T^2$ for a projectile launched from a tower?

**Hint:** Check whether the ground is above or below the origin $(0,0)$ and what value $S_y$ should take.

**Solution:**
**Answer:** Writing $+h$ instead of $-h$ for vertical displacement $S_y$. Since the origin is at the tower top and the ground is below it, $S_y = -h$, yielding $-h = u_y T - \frac{1}{2}gT^2$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, formula-misuse, ground-to-ground]
- **Source:** lesson-common-mistakes-2

**Front:** Why is it incorrect to use the ground-to-ground range formula $R = \frac{u^2\sin 2\theta}{g}$ for a projectile launched from the top of a building?

**Hint:** Check the boundary condition for initial and final vertical coordinates in ground-to-ground formulas.

**Solution:**
**Answer:** Ground-to-ground formulas assume initial and final vertical positions are identical ($S_y = 0$). For a tower, the landing point is at $S_y = -h$ (below the launch level), so using $S_y = 0$ formulas leads to massive errors in time of flight and range.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, horizontal-projectile, assets]
- **Source:** lesson-horizontal-projection-from-height

**Front:** Referring to the lesson diagram `assets/horizontal-projectile-motion-svg.webp`, describe the physical trajectory curve and how horizontal and vertical velocities behave over time.

**Hint:** Look at the horizontal column ($a_x = 0$) versus the vertical column ($a_y = -g$).

**Solution:**
**Answer:** The trajectory is a downward-opening parabola. The horizontal velocity component remains constant throughout the flight ($v_x = u$), while the vertical velocity component increases linearly downward from zero ($v_y = -gt$) due to constant gravitational acceleration.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, assessment, horizontal-projection]
- **Source:** lesson-quick-check-1

**Front:** A stone is thrown horizontally at $15\text{ m/s}$ from a $45\text{ m}$ high cliff ($g = 10\text{ m/s}^2$). Calculate its time of flight $t$ and horizontal range $R$.

**Hint:** First use $t = \sqrt{\frac{2h}{g}}$, then $R = u \cdot t$.

**Solution:**
**Answer:** Time of flight $t = 3\text{ s}$, Range $R = 45\text{ m}$. Calculation: $t = \sqrt{\frac{2 \times 45}{10}} = \sqrt{9} = 3\text{ s}$. Range $R = 15 \times 3 = 45\text{ m}$.
