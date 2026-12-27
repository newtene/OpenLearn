---
deckId: "jee-physics-circular-motion-curvilinear-motion-and-radius-of-curvature-deck-01"
lessonId: "jee-physics-circular-motion-curvilinear-motion-and-radius-of-curvature"
title: "Curvilinear Motion and Radius of Curvature Deck 1"
subject: "Physics"
chapter: "Circular Motion"
description: "Core concepts, formulas, derivations, applications, comparisons, traps, diagrams, and quizzes on curvilinear motion and radius of curvature."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [curvilinear-motion, kinematics, acceleration]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** What is general curvilinear motion, and why can it not be fully described by circular motion equations with a constant radius?

**Hint:** Think about how the path of a car on a winding mountain road differs from a car driving around a fixed circular track.

**Solution:**
**Answer:** In general curvilinear motion, a particle moves along an arbitrary curved path where the sharpness of turning (radius of curvature) changes continuously from point to point, unlike uniform circular motion which maintains a single fixed radius.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [tangential-acceleration, speed, kinematics]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** What is tangential acceleration ($a_t$), and what specific physical role does it play in curvilinear motion?

**Hint:** Consider which component of acceleration acts parallel to the instantaneous velocity vector.

**Solution:**
**Answer:** Tangential acceleration ($a_t$) is the component of net acceleration directed along the instantaneous velocity vector. Its sole physical role is to change the **magnitude of velocity (speed)** of the particle.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [normal-acceleration, centripetal, velocity-direction]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** What is normal acceleration ($a_n$), and what specific physical role does it play in curved paths?

**Hint:** Think about the component of acceleration perpendicular to velocity and which way it points relative to a turn.

**Solution:**
**Answer:** Normal acceleration ($a_n$) is the component of net acceleration perpendicular to the instantaneous velocity vector, pointing toward the concave side of the curve. Its sole physical role is to change the **direction of velocity**.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [tangential-acceleration, derivative, speed]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** Write the mathematical formula for tangential acceleration ($a_t$) in terms of speed $v$ as a function of time $t$.

**Hint:** It involves the time derivative of the scalar speed rather than the vector velocity.

**Solution:**
**Answer:** 
$$a_t = \frac{d|\vec{v}|}{dt} = \frac{dv}{dt}$$
where $|\vec{v}|$ or $v$ represents the instantaneous speed of the particle.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [normal-acceleration, radius-of-curvature, speed]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** Write the formula relating normal acceleration $a_n$, instantaneous speed $v$, and radius of curvature $R$.

**Hint:** It is the exact same relation used for centripetal acceleration in uniform circular motion.

**Solution:**
**Answer:** 
$$a_n = \frac{v^2}{R}$$
where $v$ is the instantaneous speed and $R$ is the instantaneous radius of curvature of the path.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [net-acceleration, pythagorean, vector-components]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** How is the net acceleration magnitude $a_{\text{net}}$ related to tangential acceleration $a_t$ and normal acceleration $a_n$?

**Hint:** Recall that $a_t$ and $a_n$ are mutually perpendicular components of the acceleration vector.

**Solution:**
**Answer:** 
$$a_{\text{net}} = \sqrt{a_t^2 + a_n^2}$$
Since $a_t$ acts along the tangent and $a_n$ acts perpendicular to it, their vector sum forms a right-angled triangle.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [radius-of-curvature, formula-rearrangement, kinematics]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** Starting from the normal acceleration expression $a_n = \frac{v^2}{R}$, derive the formula for the radius of curvature $R$ and explain its physical interpretation.

**Hint:** Rearrange the equation to isolate $R$, and note what variables determine it.

**Solution:**
**Answer:** 
1. Start with the normal acceleration relation: \(a_n = \frac{v^2}{R}\).
2. Rearrange algebraically to solve for $R$: \(R = \frac{v^2}{a_n}\).
3. **Interpretation:** $R$ represents the radius of the osculating (matching) circle at that point on the curve.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [velocity-vector, acceleration-resolution, calculus]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** Given a velocity vector $\vec{v} = 3\hat{i} + 2t\hat{j}\text{ m/s}$, derive the tangential acceleration $a_t$ at $t = 2\text{ s}$ using speed differentiation.

**Hint:** First find speed $v(t) = |\vec{v}|$, then take its derivative with respect to time $t$.

**Solution:**
**Answer:** 
1. Speed $v = \sqrt{3^2 + (2t)^2} = \sqrt{9 + 4t^2}$.
2. Tangential acceleration is $a_t = \frac{dv}{dt} = \frac{1}{2\sqrt{9 + 4t^2}}(8t) = \frac{4t}{\sqrt{9 + 4t^2}}$.
3. At $t = 2\text{ s}$, $a_t = \frac{4(2)}{\sqrt{9 + 4(4)}} = \frac{8}{5}\text{ m/s}^2$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [projectile-motion, radius-of-curvature, highest-point]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** A projectile is launched with speed $40\text{ m/s}$ at an angle of $60^\circ$ with the horizontal ($g = 10\text{ m/s}^2$). Calculate the radius of curvature $R$ at its highest point.

**Hint:** At the highest point, find the horizontal speed and recognize that gravity acts purely normal to the velocity.

**Solution:**
**Answer:** 
1. At the highest point, $v_y = 0$, so speed $v = u\cos 60^\circ = 40 \times \frac{1}{2} = 20\text{ m/s}$.
2. Net acceleration is $g = 10\text{ m/s}^2$ downwards, which is completely perpendicular to the horizontal velocity ($a_n = g$).
3. $R = \frac{v^2}{a_n} = \frac{20^2}{10} = \frac{400}{10} = 40\text{ m}$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [projectile-motion, angle-resolution, radius-of-curvature]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** A projectile is projected with speed $50\text{ m/s}$ at an angle of $53^\circ$ above the horizontal ($g = 10\text{ m/s}^2$). Find the normal acceleration $a_n$ and radius of curvature $R$ at $t = 1\text{ s}$.

**Hint:** Find $v_x$ and $v_y$ at $t = 1\text{ s}$, determine the velocity direction angle, and resolve $g$ perpendicular to $\vec{v}$.

**Solution:**
**Answer:** 
1. $v_x = 50\cos 53^\circ = 30\text{ m/s}$, $v_y = 50\sin 53^\circ - 10(1) = 30\text{ m/s}$. Speed $v = 30\sqrt{2}\text{ m/s}$ at $45^\circ$.
2. Normal acceleration $a_n = g\cos 45^\circ = \frac{10}{\sqrt{2}}\text{ m/s}^2$.
3. $R = \frac{v^2}{a_n} = \frac{(30\sqrt{2})^2}{10/\sqrt{2}} = 180\sqrt{2}\text{ m}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [constant-speed, curved-path, drone]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** A drone flies along a parabolic path at a constant speed of $30\text{ m/s}$. If the radius of curvature at the highest point of the path is $90\text{ m}$, what is the drone's net acceleration at that point?

**Hint:** Since speed is constant, what is the tangential acceleration $a_t$? Then compute $a_n$.

**Solution:**
**Answer:** 
1. Constant speed means $a_t = \frac{dv}{dt} = 0$.
2. Normal acceleration $a_n = \frac{v^2}{R} = \frac{30^2}{90} = \frac{900}{90} = 10\text{ m/s}^2$.
3. Net acceleration $a_{\text{net}} = \sqrt{a_t^2 + a_n^2} = \sqrt{0^2 + 10^2} = 10\text{ m/s}^2$.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [conceptual-property, radius-of-curvature, independence]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** Two objects—a slow bicycle and a fast sports car—travel along the exact same curved mountain road. Does the radius of curvature $R$ at a specific hairpin turn depend on whether the vehicle is slow or fast? Explain.

**Hint:** Think about whether radius of curvature is a property of the vehicle's motion or the geometric shape of the road.

**Solution:**
**Answer:** 
No. The radius of curvature $R$ is strictly a **geometric property of the curve** itself, completely independent of the particle's speed or mass. Both vehicles experience the exact same $R$ at that specific location on the road.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [acceleration-comparison, total-acceleration, tangential-acceleration]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** Contrast $\left|\frac{d\vec{v}}{dt}\right|$ and $\frac{d|\vec{v}|}{dt}$ in curvilinear motion. What physical quantity does each represent?

**Hint:** One represents vector rate of change magnitude (net acceleration), while the other represents scalar rate of change (speed change).

**Solution:**
**Answer:** 
1. \(\left|\frac{d\vec{v}}{dt}\right| = a_{\text{net}} = \sqrt{a_t^2 + a_n^2}\) is the magnitude of the **total (net) acceleration vector**.
2. \(\frac{d|\vec{v}|}{dt} = a_t\) is the rate of change of **scalar speed** (tangential acceleration). They are generally not equal unless $a_n = 0$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [work-done, tangential-acceleration, normal-acceleration]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** Compare the work done by tangential acceleration ($a_t$) versus normal acceleration ($a_n$) on a moving particle.

**Hint:** Consider the angle between each acceleration component and the instantaneous velocity vector $\vec{v}$.

**Solution:**
**Answer:** 
1. **Tangential acceleration ($a_t$):** Acts parallel to $\vec{v}$ (angle $0^\circ$ or $180^\circ$), so it does non-zero work to change the particle's kinetic energy (speed).
2. **Normal acceleration ($a_n$):** Acts perpendicular to $\vec{v}$ (angle $90^\circ$), so the dot product of force and displacement is zero; it does **no work**.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, radius-of-curvature, gravity-trap]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** **JEE Trap Alert:** A student claims that for any projectile moving under gravity, the radius of curvature at any point can always be calculated using $R = \frac{v^2}{g}$. Why is this reasoning incorrect?

**Hint:** Check whether gravity is always perpendicular to velocity at every point along a parabolic trajectory.

**Solution:**
**Answer:** 
Gravity \(g\) is the net acceleration, not the **normal** acceleration \(a_n\). Except at the highest point, \(g\) is not perpendicular to \(\vec{v}\). The correct formula is \(R = \frac{v^2}{a_n}\), where \(a_n = g\cos\theta\) (with $\theta$ being the angle between \(\vec{a}_{\text{net}}\) and the normal).

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, speed-vs-velocity, kinematics]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** **JEE Trap Alert:** If a car rounds a curve with a constant speedometer reading (constant speed), does it experience zero acceleration? Explain.

**Hint:** Remember that acceleration measures the rate of change of the velocity **vector**, not just speed.

**Solution:**
**Answer:** 
No. Even though speed is constant (\(a_t = 0\)), the **direction** of motion is continuously changing. This produces a non-zero normal acceleration \(a_n = \frac{v^2}{R}\) directed toward the inside of the curve, making \(a_{\text{net}} = a_n \neq 0\).

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [osculating-circle, geometric-diagram, radius-of-curvature]
- **Source:** curvilinear-motion-and-radius-of-curvature.md
- **Asset:** assets/osculating-circle-radius-of-curvature.webp

**Front:** Referring to the osculating circle diagram, what geometric circle is constructed at point $P$ on an arbitrary curved path, and what is its radius called?

**Hint:** Think about a circle that snugly kisses the curve at point $P$ matching its exact curvature.

**Solution:**
**Answer:** 
An osculating circle is constructed at point $P$ so that it matches the tangent and curvature of the path at that exact spot. Its radius is called the **radius of curvature ($R$)** of the path at point $P$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [acceleration-components, vector-resolution, diagram]
- **Source:** curvilinear-motion-and-radius-of-curvature.md
- **Asset:** assets/curvilinear-acceleration-components.webp

**Front:** In the planar curvilinear acceleration diagram, how are the tangential component $a_t$ and normal component $a_n$ oriented relative to the instantaneous velocity vector $\vec{v}$?

**Hint:** One is parallel to the path, while the other points toward the concave side.

**Solution:**
**Answer:** 
- Tangential component ($a_t$) is directed **along** the tangent line of velocity $\vec{v}$.
- Normal component ($a_n$) is directed **perpendicular** to velocity $\vec{v}$ pointing toward the concave (inside) side of the curved path.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-question, vector-acceleration, components]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** A particle has velocity $\vec{v} = 4\hat{i} + 3t\hat{j}\text{ m/s}$. Determine its tangential acceleration $a_t$ at $t = 1\text{ s}$.

**Hint:** Find speed $v(t) = \sqrt{16 + 9t^2}$ and differentiate with respect to time $t$.

**Solution:**
**Answer:** 
1. Speed \(v = \sqrt{4^2 + (3t)^2} = \sqrt{16 + 9t^2}\).
2. Tangential acceleration \(a_t = \frac{dv}{dt} = \frac{18t}{2\sqrt{16 + 9t^2}} = \frac{9t}{\sqrt{16 + 9t^2}}\).
3. At \(t = 1\text{ s}\), \(a_t = \frac{9(1)}{\sqrt{16 + 9}} = \frac{9}{5}\text{ m/s}^2\).

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [practice-question, conceptual, radius-of-curvature]
- **Source:** curvilinear-motion-and-radius-of-curvature.md

**Front:** A particle moves along a curved path with instantaneous speed $12\text{ m/s}$ and normal acceleration $4\text{ m/s}^2$. What is the radius of curvature of the path at this instant?

**Hint:** Use the standard relation $R = \frac{v^2}{a_n}$.

**Solution:**
**Answer:** 
1. Apply the formula: \(R = \frac{v^2}{a_n}\).
2. Substitute \(v = 12\text{ m/s}\) and \(a_n = 4\text{ m/s}^2\).
3. \(R = \frac{12^2}{4} = \frac{144}{4} = 36\text{ m}\).
