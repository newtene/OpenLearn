---
deckId: "jee-physics-circular-motion-circular-motion-kinematics-and-angular-variables-deck-01"
lessonId: "jee-physics-circular-motion-circular-motion-kinematics-and-angular-variables"
title: "Circular Motion Kinematics and Angular Variables Deck 1"
subject: "Physics"
chapter: "Circular Motion"
description: "Master definitions, angular variables, vectors, unit conversions, and basic kinematics equations of circular motion."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circular-motion, kinematics, definitions]
- **Source:** lesson-intro

**Front:** What defines circular motion of a particle with respect to a centre \(O\)?
**Hint:** Think about the distance maintained between the particle and the reference point $O$ throughout its motion.
**Solution:**
**Answer:** 
1. The particle moves in a plane such that its distance from a fixed (or moving) centre \(O\) remains constant.
2. This constant distance is called the radius \(r\) of the circular path.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circular-motion, angular-position]
- **Source:** variables-angular-position

**Front:** What two elements are required to specify the angular position \(\theta\) of a particle \(P\) on a circle?
**Hint:** You need a fixed point from which to measure and a starting line from which to count angles.
**Solution:**
**Answer:** 
1. An origin (usually the centre \(O\) of the circle).
2. A reference line (such as the positive \(X\)-axis, \(OX\)).

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circular-motion, angular-displacement]
- **Source:** variables-angular-displacement

**Front:** What does angular displacement (\(\Delta\theta\)) depend on, and what does it independent of between origin and reference line?
**Hint:** Consider shifting your baseline axis versus shifting your centre point.
**Solution:**
**Answer:** 
1. Angular displacement depends on the choice of origin.
2. It is completely independent of the choice of reference line because shifting the reference line shifts both initial and final angles by the exact same amount.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circular-motion, units, conversion]
- **Source:** variables-angular-displacement

**Front:** State the exact conversion relation between radians, degrees, and complete revolutions.
**Hint:** One complete circle corresponds to \(360^\circ\) or \(2\pi\) radians.
**Solution:**
**Answer:** 
1. \(2\pi\text{ rad} = 360^\circ = 1\text{ rev}\).
2. Therefore, \(1\text{ rad} = \frac{180^\circ}{\pi} \approx 57.3^\circ\).

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [circular-motion, vectors, angular-displacement]
- **Source:** variables-angular-displacement

**Front:** Contrast the vector/scalar nature of finite angular displacement (\(\theta\)) versus infinitesimally small angular displacement (\(d\vec{\theta}\)).
**Hint:** Test commutativity of addition for finite rotations versus small rotations.
**Solution:**
**Answer:** 
1. Finite angular displacement (\(\theta\)) is a **scalar** because finite rotations do not commute (\(\theta_1 + \theta_2 \neq \theta_2 + \theta_1\)).
2. Infinitesimally small angular displacement (\(d\vec{\theta}\)) is a **vector** because small rotations commute (\(d\vec{\theta}_1 + d\vec{\theta}_2 = d\vec{\theta}_2 + d\vec{\theta}_1\)) and follow the right-hand thumb rule.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circular-motion, angular-velocity, frequency]
- **Source:** variables-angular-velocity

**Front:** Write the formula relating average angular velocity (\(\omega_{\text{av}}\)) to time period \(T\) and frequency \(f\).
**Hint:** In one complete time period \(T\), the position vector sweeps an angle of \(2\pi\) radians.
**Solution:**
**Answer:** 
1. \(\omega_{\text{av}} = \frac{2\pi}{T}\).
2. Since frequency \(f = \frac{1}{T}\), we have \(\omega_{\text{av}} = 2\pi f\).

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circular-motion, angular-velocity]
- **Source:** variables-angular-velocity

**Front:** How is instantaneous angular velocity \(\vec{\omega}\) defined mathematically from angular displacement \(\vec{\theta}\)?
**Hint:** Take the time derivative of angular displacement vector.
**Solution:**
**Answer:** 
1. \(\vec{\omega} = \lim_{\Delta t \to 0} \frac{\Delta\vec{\theta}}{\Delta t} = \frac{d\vec{\theta}}{dt}\).
2. It is an axial vector directed along the axis of rotation.

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [circular-motion, earth, rigid-body]
- **Source:** quick-check-1

**Front:** What is the angular velocity \(\omega\) of any point on Earth about Earth's axis of rotation in rad/hr?
**Hint:** Earth completes one full rotation in 24 hours.
**Solution:**
**Answer:** 
1. Time period \(T = 24\text{ hours}\).
2. \(\omega = \frac{2\pi}{T} = \frac{2\pi}{24} = \frac{\pi}{12}\text{ rad/hr}\).

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circular-motion, rigid-body, angular-velocity]
- **Source:** variables-angular-velocity

**Front:** Why is instantaneous angular velocity considered a characteristic of a rigid body as a whole rather than a specific point?
**Hint:** Consider how different points on a spinning wheel or rigid body move relative to each other.
**Solution:**
**Answer:** 
1. For any rigid body, every point on the body rotates through the exact same angle \(\Delta\theta\) in the exact same time interval \(\Delta t\).
2. Thus, \(\omega\) is uniform across all points of a rigid body.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [circular-motion, angular-acceleration, chain-rule]
- **Source:** variables-angular-acceleration

**Front:** Express instantaneous angular acceleration \(\vec{\alpha}\) in terms of angular position \(\theta\) using the chain rule.
**Hint:** Write \(\alpha = \frac{d\omega}{dt}\) and expand using \(\frac{d\omega}{d\theta}\frac{d\theta}{dt}\).
**Solution:**
**Answer:** 
1. \(\vec{\alpha} = \frac{d\omega}{dt} = \frac{d\omega}{d\theta}\frac{d\theta}{dt}\).
2. Since \(\frac{d\theta}{dt} = \omega\), we obtain \(\alpha = \omega \frac{d\omega}{d\theta}\).

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [circular-motion, visuals, right-hand-rule]
- **Source:** variables-angular-displacement
- **Asset:** assets/right-hand-grip-rule.webp

**Front:** According to the Right-Hand Grip Rule illustrated for circular motion, what does the outstretched thumb represent?
**Hint:** Curl your right-hand fingers in the direction of particle rotation.
**Solution:**
**Answer:** 
1. The outstretched thumb points in the direction of the axial vectors (\(d\vec{\theta}\), \(\vec{\omega}\), or \(\vec{\alpha}\)).
2. This vector is perpendicular to the plane of the circular motion along the rotation axis.

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circular-motion, kinematics, constant-acceleration]
- **Source:** equations-of-circular-motion

**Front:** Write the three primary rotational kinematic equations for motion with constant angular acceleration \(\alpha\).
**Hint:** Mirror \(v = u + at\), \(s = ut + \frac{1}{2}at^2\), and \(v^2 = u^2 + 2as\).
**Solution:**
**Answer:** 
1. \(\omega = \omega_0 + \alpha t\)
2. \(\theta = \omega_0 t + \frac{1}{2}\alpha t^2\)
3. \(\omega^2 = \omega_0^2 + 2\alpha\theta\)

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [circular-motion, nth-second, kinematics]
- **Source:** equations-of-circular-motion

**Front:** What is the formula for the angular displacement \(\theta_{n\text{th}}\) covered by a particle in the exactly \(n\text{th}\) second under constant \(\alpha\)?
**Hint:** Compute \(S(n) - S(n-1)\).
**Solution:**
**Answer:** 
1. \(\theta_{n\text{th}} = \omega_0 + \frac{\alpha}{2}(2n - 1)\).
2. Derived by subtracting angular displacement in \((n-1)\) seconds from displacement in \(n\) seconds.

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [circular-motion, mapping, translation-rotation]
- **Source:** equations-of-circular-motion

**Front:** Fill in the rotational analogs for linear variables: initial velocity \(u\), displacement \(s\), and acceleration \(a\).
**Hint:** Think \(\omega_0\), \(\theta\), and \(\alpha\).
**Solution:**
**Answer:** 
1. Initial velocity \(u \leftrightarrow \omega_0\) (initial angular velocity).
2. Linear displacement \(s \leftrightarrow \theta\) (angular displacement).
3. Linear acceleration \(a \leftrightarrow \alpha\) (angular acceleration).

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [circular-motion, worked-example, nth-second]
- **Source:** quick-check-2

**Front:** A particle starts from rest (\(\omega_0 = 0\)) with constant \(\alpha = 2\text{ rad/s}^2\). Find its angular displacement in the \(4\text{th}\) second.
**Hint:** Apply \(\theta_{n\text{th}} = \omega_0 + \frac{\alpha}{2}(2n - 1)\) with \(n=4\).
**Solution:**
**Answer:** 
1. \(\theta_{4\text{th}} = 0 + \frac{2}{2}(2(4) - 1)\).
2. \(\theta_{4\text{th}} = 1 \times 7 = 7\text{ rad}\).

## Card 16
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [circular-motion, average-velocity, chord]
- **Source:** worked-example-1

**Front:** When a particle moves by \(\theta = \frac{\pi}{2}\) in a circle of radius \(R\) at constant speed \(v\), what is the magnitude of its net displacement vector?
**Hint:** Use the Pythagorean theorem on the initial and final position vectors which are mutually perpendicular.
**Solution:**
**Answer:** 
1. Initial and final position vectors form a right-angled isosceles triangle with sides \(R\) and \(R\).
2. Magnitude of displacement \(|\Delta\vec{r}| = \sqrt{R^2 + R^2} = \sqrt{2}R\).

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [circular-motion, average-velocity, ratio]
- **Source:** worked-example-1

**Front:** For a particle moving at constant speed \(v\) covering \(\theta = \frac{\pi}{2}\), what is the ratio of average velocity magnitude to instantaneous speed \(v\)?
**Hint:** \(v_{\text{av}} = \frac{|\Delta\vec{r}|}{\Delta t}\) and \(\Delta t = \frac{\theta R}{v}\).
**Solution:**
**Answer:** 
1. Time \(t = \frac{(\pi/2)R}{v} = \frac{\pi R}{2v}\).
2. Average velocity \(v_{\text{av}} = \frac{\sqrt{2}R}{\pi R / (2v)} = \frac{2\sqrt{2}}{\pi}v\).
3. Ratio \(\frac{v_{\text{av}}}{v} = \frac{2\sqrt{2}}{\pi}\).

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [circular-motion, common-mistakes, vectors]
- **Source:** common-mistakes-1

**Front:** Why is it incorrect to treat finite angular displacement \(\theta\) as a vector in calculations?
**Hint:** Test whether rotation order matters for finite angles like \(90^\circ\) around \(X\) then \(Y\).
**Solution:**
**Answer:** 
1. Finite angular displacements do not obey the commutative law of vector addition (\(\theta_1 + \theta_2 \neq \theta_2 + \theta_1\)).
2. Only infinitesimally small rotations commute and qualify as vectors.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [circular-motion, common-mistakes, units]
- **Source:** common-mistakes-2

**Front:** What common error occurs when substituting revolutions \(n\) directly into angular kinematic equations without conversion?
**Hint:** Check the required unit for angle \(\theta\) in standard kinematic formulas.
**Solution:**
**Answer:** 
1. Kinematic formulas require angle \(\theta\) in **radians**, not revolutions.
2. Substituting \(n\) directly without multiplying by \(2\pi\) leads to incorrect dimensional/numerical results.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [circular-motion, quiz-derived, kinematics]
- **Source:** ang-5

**Front:** A fan with \(\omega_0 = 80\text{ rad/s}\) decelerates uniformly. After \(4n\) rotations, its speed drops to \(40\text{ rad/s}\). What is its speed after \(2n\) rotations?
**Hint:** Use \(\omega^2 = \omega_0^2 + 2\alpha\theta\) with \(\theta_1 = 2\pi(4n)\) and \(\theta_2 = 2\pi(2n)\), then take the ratio.
**Solution:**
**Answer:** 
1. For \(4n\) rotations: \(40^2 - 80^2 = 2\alpha(8\pi n)\).
2. For \(2n\) rotations: \(\omega_{2n}^2 - 80^2 = 2\alpha(4\pi n)\).
3. Taking the ratio gives \(\frac{-4800}{\omega_{2n}^2 - 6400} = 2 \implies \omega_{2n}^2 = 4000 \implies \omega_{2n} = 20\sqrt{10}\text{ rad/s}\).
