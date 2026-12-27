---
deckId: "jee-physics-motion-in-two-dimensions-projectile-motion-on-inclined-plane-deck-01"
lessonId: "jee-physics-motion-in-two-dimensions-projectile-motion-on-inclined-plane"
title: "Projectile Motion on an Inclined Plane - Deck 1"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Core definitions, velocity and acceleration components, time of flight, range formulas, and optimal projection angles on inclined planes."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinematics, inclined-plane, coordinates]
- **Source:** lesson-notes

**Front:** Why is it advantageous to choose a tilted coordinate system aligned with the inclined plane rather than standard horizontal and vertical axes?
**Hint:** Think about how the boundary (the surface of the incline) is represented when the $x$-axis is parallel to the slope.
**Solution:**
**Answer:**
1. The inclined plane coincides with the $x$-axis ($y = 0$), making the landing condition extremely simple: $s_y = 0$.
2. It eliminates the need to solve complex transcendental simultaneous equations for the intersection of a parabola with a slanted line.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinematics, inclined-plane, axes]
- **Source:** lesson-notes

**Front:** In the tilted coordinate system for an inclined plane of inclination angle $\beta$, how are the $x$-axis and $y$-axis defined relative to the surface?
**Hint:** Consider which axis lies along the slope and which axis is perpendicular to it.
**Solution:**
**Answer:**
1. The **$x$-axis** is chosen along the inclined plane (positive uphill or downhill depending on projection direction).
2. The **$y$-axis** is chosen perpendicular to the inclined plane, pointing outward (above) the surface.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [kinematics, gravity, components]
- **Source:** lesson-notes

**Front:** Why does gravitational acceleration $\vec{g}$ possess components along **both** the $x$-axis and the $y$-axis in the tilted coordinate system?
**Hint:** Gravity always acts vertically downward, but our coordinate axes are rotated by angle $\beta$ from the horizontal and vertical.
**Solution:**
**Answer:**
1. Gravity vector $\vec{g}$ acts strictly vertically downward.
2. Because the axes are tilted by angle $\beta$, projecting $\vec{g}$ onto axes parallel and perpendicular to the incline yields non-zero components along both axes.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [velocity, components, incline]
- **Source:** lesson-notes

**Front:** If a projectile is launched from an inclined plane (inclination $\beta$) with speed $u$ at angle $\alpha$ relative to the incline, what are the initial velocity components $u_x$ and $u_y$?
**Hint:** Use standard vector resolution along the axes parallel and perpendicular to the incline.
**Solution:**
**Answer:**
1. Component along the incline: $u_x = u \cos\alpha$.
2. Component perpendicular to the incline: $u_y = u \sin\alpha$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [acceleration, gravity, incline]
- **Source:** lesson-notes

**Front:** What are the components of gravitational acceleration $a_x$ (along the incline) and $a_y$ (perpendicular to the incline) when a projectile is launched **up** an incline of angle $\beta$?
**Hint:** Gravity pulls downhill along the slope and inward toward the surface.
**Solution:**
**Answer:**
1. Perpendicular component: $a_y = -g \cos\beta$ (always directed into the plane).
2. Parallel component (up the incline): $a_x = -g \sin\beta$ (acts downhill, opposing upward motion).

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [acceleration, gravity, downhill]
- **Source:** lesson-notes

**Front:** How do the acceleration components $a_x$ and $a_y$ change if the projectile is launched **down** an inclined plane of angle $\beta$?
**Hint:** Consider whether gravity aids or opposes motion along the downhill $x$-axis.
**Solution:**
**Answer:**
1. Perpendicular component remains: $a_y = -g \cos\beta$.
2. Parallel component (down the incline): $a_x = +g \sin\beta$ (acts downhill, assisting the motion).

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [time-of-flight, kinematics, derivation]
- **Source:** lesson-notes

**Front:** Derive the time of flight $T$ for a projectile launched up or down an inclined plane with initial speed $u$ and angle $\alpha$ with the incline.
**Hint:** Set perpendicular displacement $s_y = 0$ for the full duration $t = T$.
**Solution:**
**Answer:**
1. Use vertical kinematics: $s_y = u_y t + \frac{1}{2}a_y t^2 \implies 0 = (u \sin\alpha)T - \frac{1}{2}(g \cos\beta)T^2$.
2. Since $T \neq 0$, divide by $T$: $0 = u \sin\alpha - \frac{1}{2}g \cos\beta T$.
3. Solve for $T$: $T = \frac{2u \sin\alpha}{g \cos\beta}$.

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [range, incline, derivation]
- **Source:** lesson-notes

**Front:** Derive the range formula $R$ for a projectile launched **up** an incline of angle $\beta$ with speed $u$ at angle $\alpha$ to the incline.
**Hint:** Substitute time of flight $T$ into the $x$-axis kinematic displacement equation $s_x = u_x T + \frac{1}{2}a_x T^2$.
**Solution:**
**Answer:**
1. Write $s_x = (u \cos\alpha)T - \frac{1}{2}(g \sin\beta)T^2$ with $T = \frac{2u \sin\alpha}{g \cos\beta}$.
2. Factor and use trigonometric identity $\cos\alpha \cos\beta - \sin\alpha \sin\beta = \cos(\alpha + \beta)$.
3. Result: $R = \frac{2u^2 \sin\alpha \cos(\alpha + \beta)}{g \cos^2\beta}$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [range, downhill, formula]
- **Source:** lesson-notes

**Front:** What is the range formula $R$ for a projectile launched **down** an inclined plane of angle $\beta$ with initial speed $u$ and angle $\alpha$ with the incline?
**Hint:** Note the change in sign for $a_x$ along the downhill incline.
**Solution:**
**Answer:**
1. Acceleration along the incline is $a_x = +g \sin\beta$.
2. Substituting into $s_x = u_x T + \frac{1}{2}a_x T^2$ yields addition instead of subtraction in the numerator factor.
3. Result: $R = \frac{2u^2 \sin\alpha \cos(\alpha - \beta)}{g \cos^2\beta}$.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [maximum-range, optimal-angle, incline]
- **Source:** lesson-notes

**Front:** What is the optimal launch angle $\alpha_{\text{opt}}$ relative to the incline to achieve the maximum range when shooting **up** an incline of angle $\beta$?
**Hint:** Express range in terms of $\sin(2\alpha + \beta)$ and maximize it.
**Solution:**
**Answer:**
1. Express range as $R = \frac{u^2}{g \cos^2\beta}[\sin(2\alpha + \beta) - \sin\beta]$.
2. Set $\sin(2\alpha + \beta) = 1$, so $2\alpha + \beta = \frac{\pi}{2}$.
3. Result: $\alpha_{\text{opt}} = \frac{\pi}{4} - \frac{\beta}{2}$.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [maximum-range, downhill, optimal-angle]
- **Source:** lesson-notes

**Front:** What is the optimal launch angle $\alpha_{\text{opt}}$ relative to the incline to achieve the maximum range when shooting **down** an incline of angle $\beta$?
**Hint:** Maximize $\sin(2\alpha - \beta)$ in the down-the-incline range expression.
**Solution:**
**Answer:**
1. Range expression for down the incline contains $\sin(2\alpha - \beta) + \sin\beta$.
2. Set $\sin(2\alpha - \beta) = 1$, so $2\alpha - \beta = \frac{\pi}{2}$.
3. Result: $\alpha_{\text{opt}} = \frac{\pi}{4} + \frac{\beta}{2}$.

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [maximum-range, uphill, formula]
- **Source:** lesson-notes

**Front:** What is the maximum possible range $R_{\max}$ when launching a projectile up an inclined plane of angle $\beta$ with speed $u$?
**Hint:** Substitute $\alpha_{\text{opt}}$ and simplify using $\cos^2\beta = 1 - \sin^2\beta$.
**Solution:**
**Answer:**
1. Substitute $\sin(2\alpha + \beta) = 1$ into the maximized range equation.
2. Simplify denominator using $(1 - \sin\beta)(1 + \sin\beta)$.
3. Result: $R_{\max} = \frac{u^2}{g(1 + \sin\beta)}$.

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [maximum-range, downhill, formula]
- **Source:** lesson-notes

**Front:** What is the maximum possible range $R_{\max}$ when launching a projectile down an inclined plane of angle $\beta$ with speed $u$?
**Hint:** Substitute $\alpha_{\text{opt}}$ into the down-the-incline range formula.
**Solution:**
**Answer:**
1. Substitute $\sin(2\alpha - \beta) = 1$ into the maximized range equation.
2. Simplify denominator and cancel terms.
3. Result: $R_{\max} = \frac{u^2}{g(1 - \sin\beta)}$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [symmetry, time-of-flight, comparison]
- **Source:** lesson-notes

**Front:** Compare the time of flight for a projectile launched **up** an incline versus **down** an incline at the same speed $u$ and angle $\alpha$ with the incline.
**Hint:** Look at which axis determines when the projectile returns to $s_y = 0$.
**Solution:**
**Answer:**
1. Both times of flight depend solely on perpendicular motion ($s_y = 0$ and $a_y = -g \cos\beta$).
2. Therefore, the time of flight is **identical** in both cases: $T = \frac{2u \sin\alpha}{g \cos\beta}$.

## Card 15
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [maximum-range, comparison, ratio]
- **Source:** lesson-notes

**Front:** What is the ratio of the maximum range down the incline to the maximum range up the incline ($R_{\max,\text{down}} / R_{\max,\text{up}}$) for a given speed $u$ and incline angle $\beta$?
**Hint:** Divide $R_{\max,\text{down}} = \frac{u^2}{g(1 - \sin\beta)}$ by $R_{\max,\text{up}} = \frac{u^2}{g(1 + \sin\beta)}$.
**Solution:**
**Answer:**
1. Write ratio: $\frac{R_{\max,\text{down}}}{R_{\max,\text{up}}} = \frac{u^2 / [g(1 - \sin\beta)]}{u^2 / [g(1 + \sin\beta)]}$.
2. Cancel common terms $u^2 / g$.
3. Result: $\frac{1 + \sin\beta}{1 - \sin\beta}$.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [horizontal-projection, incline, range]
- **Source:** lesson-notes

**Front:** A particle is projected horizontally with speed $u$ from the top of an incline of angle $\theta$. How far down the incline ($S$) does it strike?
**Hint:** Use the trajectory equation in standard horizontal/vertical coordinates or the down-the-incline range formula with $\alpha = \beta = \theta$.
**Solution:**
**Answer:**
1. Set $x = S\cos\theta$ and $y = -S\sin\theta$ in the trajectory equation $-S\sin\theta = -\frac{g(S\cos\theta)^2}{2u^2}$.
2. Solve for $S$ after dividing by $S \neq 0$.
3. Result: $S = \frac{2u^2 \sin\theta}{g \cos^2\theta}$.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [perpendicular-launch, incline, time-of-flight]
- **Source:** lesson-notes

**Front:** A projectile is launched with speed $v$ **perpendicular** to a plane inclined at angle $\theta$ to the horizontal. What is its time of flight $T$?
**Hint:** Here the initial velocity lies entirely along the perpendicular axis ($u_y = v$, $u_x = 0$).
**Solution:**
**Answer:**
1. Perpendicular initial velocity $u_y = v$ and acceleration $a_y = -g \cos\theta$.
2. Set $s_y = 0 \implies 0 = vT - \frac{1}{2}(g \cos\theta)T^2$.
3. Solve for $T$: $T = \frac{2v}{g \cos\theta}$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, acceleration, incline-trap]
- **Source:** lesson-notes

**Front:** What is the most common mistake students make regarding horizontal velocity $v_x$ when analyzing projectile motion on an inclined plane?
**Hint:** Remember that gravity is not strictly perpendicular to the motion when axes are tilted.
**Solution:**
**Answer:**
1. **Wrong assumption:** Assuming $v_x = u \cos\alpha$ remains constant throughout the flight.
2. **Correct reality:** Because $a_x = \mp g \sin\beta \neq 0$, the velocity along the incline changes continuously due to the parallel component of gravity.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometry, resolution, gravity]
- **Source:** lesson-notes
- **Asset:** assets/inclined-plane.webp

**Front:** Referring to the inclined plane diagram, how does the angle of the incline $\beta$ relate to the angle between the vertical and the line perpendicular to the incline?
**Hint:** Use complementary angle geometry in the right-angled triangle formed by the horizontal, vertical, and incline.
**Solution:**
**Answer:**
1. The incline makes angle $\beta$ with the horizontal.
2. The angle between the vertical and the line perpendicular to the incline is also equal to $\beta$, which dictates how gravity resolves into $g \cos\beta$ and $g \sin\beta$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [collision, inclined-plane, relative-motion]
- **Source:** quiz-bank

**Front:** Particle $A$ is released from rest at point $P$ on a smooth incline of angle $\alpha$. Simultaneously, particle $B$ is projected from $P$ with speed $u$ at angle $\beta$ above the horizontal. If they collide on the plane, what relation must hold between $\alpha$ and $\beta$?
**Hint:** Compare the displacement equations of both particles along the inclined plane where both experience acceleration $g\sin\alpha$.
**Solution:**
**Answer:**
1. Particle $A$ displacement: $s_A = \frac{1}{2}g\sin\alpha\, t^2$.
2. Particle $B$ displacement: $s_B = u\cos(\alpha + \beta)t + \frac{1}{2}g\sin\alpha\, t^2$.
3. Equating $s_A = s_B$ for $t > 0$ gives $u\cos(\alpha + \beta)t = 0 \implies \alpha + \beta = \frac{\pi}{2}$.
