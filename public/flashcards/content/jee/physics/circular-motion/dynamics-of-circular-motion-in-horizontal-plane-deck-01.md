---
deckId: "jee-physics-circular-motion-dynamics-of-circular-motion-in-horizontal-plane-deck-01"
lessonId: "jee-physics-circular-motion-dynamics-of-circular-motion-in-horizontal-plane"
title: "Dynamics of Circular Motion in Horizontal Plane - Deck 1"
subject: "Physics"
chapter: "Circular Motion"
description: "Comprehensive flashcard deck covering centripetal and tangential forces, conical pendulums, spring-mass circular motion, hemispherical bowls, and friction dynamics in horizontal circular motion."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dynamics, circular-motion, centripetal-force]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** What is the physical origin and role of centripetal force $F_c$ in circular motion?

**Hint:** Think about whether centripetal force is a new fundamental force or a resultant vector component.

**Solution:**
**Answer:**
1. Centripetal force is **not** a new, independent physical force added to a free-body diagram.
2. It represents the *net inward radial force* ($\sum F_c$) acting toward the center of the circular path.
3. In actual systems, this resultant is provided by real physical interactions such as tension, normal reaction, static friction, or gravity.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [dynamics, circular-motion, formulas]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** What are the standard formulas for centripetal force $F_c$ in terms of linear speed $v$, radius $r$, mass $m$, and angular speed $\omega$?

**Hint:** Recall Newton's second law combined with centripetal acceleration $a_c = v^2/r = \omega^2 r$.

**Solution:**
**Answer:**
1. In terms of linear speed $v$ and radius $r$: \( F_c = \frac{mv^2}{r} \).
2. In terms of angular speed $\omega$ and radius $r$: \( F_c = m\omega^2 r \).
3. Here, \( m \) is the mass of the revolving body.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [dynamics, non-uniform-circular-motion, tangential-force]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** When does a particle experience a non-zero tangential force $F_t$ in circular motion, and what does it govern?

**Hint:** Consider the difference between uniform speed and changing speed along a circular path.

**Solution:**
**Answer:**
1. A non-zero tangential force $F_t$ exists only in **non-uniform circular motion (NUCM)** when the speed of the particle varies with time.
2. It acts along the tangent to the circular path.
3. It governs the rate of change of speed: \( F_t = ma_t = m\frac{dv}{dt} = m\alpha r \), where $\alpha$ is angular acceleration.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dynamics, net-force, nucm]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** How do you compute the total net force magnitude $F_{\text{net}}$ acting on a particle in non-uniform circular motion when both radial and tangential accelerations are present?

**Hint:** Radial and tangential components are mutually perpendicular. Use Pythagoras' theorem.

**Solution:**
**Answer:**
1. Radial force component: \( \sum F_c = \frac{mv^2}{r} \).
2. Tangential force component: \( \sum F_t = ma_t \).
3. Total net force magnitude: \( F_{\text{net}} = \sqrt{(\sum F_c)^2 + (\sum F_t)^2} = m\sqrt{a_t^2 + a_c^2} \).

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [dynamics, conical-pendulum, time-period]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** For a conical pendulum of string length $L$ revolving in a horizontal circle with the string making angle $\theta$ with the vertical, derive the expression for its angular speed $\omega$.

**Hint:** Separate forces into vertical equilibrium ($\sum F_y = 0$) and horizontal radial motion ($\sum F_x = m\omega^2 r$).

**Solution:**
**Answer:**
1. Vertical equilibrium: \( T\cos\theta = mg \).
2. Radial motion: \( T\sin\theta = m\omega^2 r \), where radius of circle is \( r = L\sin\theta \).
3. Divide radial equation by vertical equation: \( \frac{T\sin\theta}{T\cos\theta} = \frac{m\omega^2 L\sin\theta}{mg} \implies \tan\theta = \frac{\omega^2 L\sin\theta}{g} \).
4. Simplifying \( \sin\theta \) gives \( \omega = \sqrt{\frac{g}{L\cos\theta}} \).

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [dynamics, conical-pendulum, time-period]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** What is the formula for the time period $T_{\text{period}}$ of a conical pendulum of length $L$ and vertical angle $\theta$?

**Hint:** Use the angular speed relation \( T_{\text{period}} = \frac{2\pi}{\omega} \).

**Solution:**
**Answer:**
1. Angular speed is \( \omega = \sqrt{\frac{g}{L\cos\theta}} \).
2. Time period: \( T_{\text{period}} = \frac{2\pi}{\omega} = 2\pi \sqrt{\frac{L\cos\theta}{g}} \).
3. Note that as \( \theta \to 0 \), \( T \approx 2\pi\sqrt{L/g} \), matching a simple pendulum.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [dynamics, spring-mass, horizontal-circle]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** A block of mass $m$ is attached to a light spring of natural length $\ell$ and stiffness $k$, rotating in a horizontal circle on a smooth surface at angular speed $\omega$. If the extended radius is $r = \ell + x$, set up the equilibrium equation for $x$.

**Hint:** Spring force provides the entire centripetal force.

**Solution:**
**Answer:**
1. Spring extension is \( x \), so the radius of the circular path is \( r = \ell + x \).
2. Spring force (tension) is \( T = kx \).
3. Equating spring force to centripetal force: \( kx = m\omega^2(\ell + x) \).
4. Solving for extension: \( x = \frac{m\omega^2\ell}{k - m\omega^2} \).

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [dynamics, hemispherical-bowl, rotating-frame]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** A small ball rotates without slipping inside a smooth hemispherical bowl of radius $R$ rotating about its vertical axis at angular speed $\omega$. If the radius vector to the ball makes an angle $\alpha$ with the downward vertical, express $\omega$ in terms of $g$, $R$, and $\alpha$.

**Hint:** Write vertical force equilibrium and horizontal radial force equations using normal reaction $N$.

**Solution:**
**Answer:**
1. Radius of horizontal circle: \( r = R\sin\alpha \).
2. Vertical equilibrium: \( N\cos\alpha = mg \implies N = \frac{mg}{\cos\alpha} \).
3. Radial equation: \( N\sin\alpha = m(R\sin\alpha)\omega^2 \).
4. Substituting \( N \): \( \left(\frac{mg}{\cos\alpha}\right)\sin\alpha = mR\omega^2\sin\alpha \implies \omega = \sqrt{\frac{g}{R\cos\alpha}} \).

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [dynamics, ucm, nucm, comparison]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** Compare the net force vector and acceleration vector directions in Uniform Circular Motion (UCM) versus Non-Uniform Circular Motion (NUCM).

**Hint:** Think about whether a tangential acceleration component exists in each case.

**Solution:**
**Answer:**
1. **UCM:** Speed is constant, so tangential acceleration \( a_t = 0 \). Net acceleration and net force point strictly inward along the radius toward the center.
2. **NUCM:** Speed changes with time, so tangential acceleration \( a_t \neq 0 \). Net acceleration and net force point at an angle to the radius, combining inward radial and tangential components.

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [dynamics, friction, centripetal-force, common-mistakes]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** A block of mass $m$ rotates in a horizontal circle of radius $R$ on a rough table with coefficient of friction $\mu$ at speed $v = \sqrt{2\mu g R}$, attached to a string. Why is tension not simply \( \frac{mv^2}{R} \)?

**Hint:** Check whether the required centripetal force exceeds the maximum available static friction \( \mu mg \).

**Solution:**
**Answer:**
1. Required centripetal force is \( \frac{mv^2}{R} = \frac{m(2\mu g R)}{R} = 2\mu mg \).
2. Maximum limiting friction is \( f_{\max} = \mu mg \).
3. Since \( 2\mu mg > \mu mg \), friction alone cannot provide the required inward force. Both string tension $T$ and maximum static friction act inward: \( T + \mu mg = 2\mu mg \implies T = \mu mg \).

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dynamics, vertical-groove, normal-reaction]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** In a horizontal circular motion setup where a block moves inside a smooth vertical circular groove on a smooth floor, what force provides the centripetal force?

**Hint:** Separate vertical floor support from horizontal wall contact.

**Solution:**
**Answer:**
1. The smooth floor supports the weight of the block vertically (\( N_{\text{floor}} = mg \)).
2. The smooth vertical wall of the groove exerts a horizontal normal reaction \( N_{\text{wall}} \) directed toward the center of curvature.
3. This normal reaction \( N_{\text{wall}} = \frac{mv^2}{r} \) acts as the centripetal force.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [dynamics, time-dependent, acceleration, nucm]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** Derive the expression for the magnitude of net force $F_{\text{net}}$ on a particle of mass $m$ starting from rest at $t = 0$ in a circle of radius $R$ with constant tangential acceleration $a$.

**Hint:** Find speed $v(t)$ using kinematics, then compute centripetal acceleration $a_c(t)$ and combine components.

**Solution:**
**Answer:**
1. Speed at time $t$ starting from rest with tangential acceleration $a$: \( v = at \).
2. Centripetal acceleration: \( a_c = \frac{v^2}{R} = \frac{a^2 t^2}{R} \).
3. Tangential acceleration magnitude is \( a_t = a \).
4. Net force: \( F_{\text{net}} = m\sqrt{a_t^2 + a_c^2} = ma\sqrt{1 + \frac{a^2 t^4}{R^2}} \).

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dynamics, angular-variables, speed]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** What is the relation between angular speed $\omega$, frequency $f$, time period $T_{\text{period}}$, and linear speed $v$ for a body in horizontal circular motion of radius $r$?

**Hint:** One complete revolution covers angle $2\pi$ radians in time $T_{\text{period}}$.

**Solution:**
**Answer:**
1. Angular speed: \( \omega = \frac{2\pi}{T_{\text{period}}} = 2\pi f \).
2. Linear speed: \( v = \omega r = \frac{2\pi r}{T_{\text{period}}} = 2\pi r f \).
3. Frequency $f$ is measured in Hertz (rev/s).

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [dynamics, horizontal-circle, tension]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** A mass $m$ is tied to a string of length $L$ and revolved in a horizontal circle on a frictionless table with angular speed $\omega$. What is the tension $T$ in the string?

**Hint:** The entire tension provides the horizontal inward pull.

**Solution:**
**Answer:**
1. The radius of the circular path is equal to the string length \( r = L \).
2. Applying Newton's second law along the radial direction: \( T = m\omega^2 L \).
3. In terms of linear speed $v$: \( T = \frac{mv^2}{L} \).

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [dynamics, fbd, vectors]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** Describe the orientation of the radial, tangential, and net acceleration vectors in general non-uniform circular motion.

**Hint:** Consider their mutual perpendicularity and how they add vectorially.

**Solution:**
**Answer:**
1. **Radial acceleration vector ($\vec{a}_c$):** Directed strictly inward along the radius toward the center of curvature.
2. **Tangential acceleration vector ($\vec{a}_t$):** Directed along the tangent line perpendicular to the radius.
3. **Net acceleration vector ($\vec{a}_{\text{net}}$):** The vector sum of $\vec{a}_c$ and $\vec{a}_t$, pointing inward and forward (in direction of motion if speeding up) at an angle \( \phi = \tan^{-1}(a_c/a_t) \) relative to the tangent.

---

## Card 16
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [dynamics, radial-vs-tangential, forces]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** What is the fundamental difference between the roles of radial forces and tangential forces in circular motion dynamics?

**Hint:** One changes direction; the other changes magnitude of velocity.

**Solution:**
**Answer:**
1. **Radial forces ($\sum F_c$):** Act perpendicular to the velocity vector, continuously bending the trajectory into a circle without changing the speed ($v$).
2. **Tangential forces ($\sum F_t$):** Act parallel to the velocity vector, changing the magnitude of velocity (speeding up or slowing down) without altering the radius of curvature.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [dynamics, conical-pendulum, misconceptions]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** In a conical pendulum, why is the tension $T$ in the string strictly greater than the gravitational weight $mg$ of the bob?

**Hint:** Look at the vertical equilibrium equation \( T\cos\theta = mg \).

**Solution:**
**Answer:**
1. Vertical equilibrium requires \( T\cos\theta = mg \).
2. Since the angle $\theta$ with the vertical is strictly between \( 0^\circ \) and \( 90^\circ \), \( \cos\theta < 1 \).
3. Therefore, \( T = \frac{mg}{\cos\theta} \), meaning $T$ must be greater than $mg$ to support the weight while providing the vertical component.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [dynamics, quiz-adaptation, conical-pendulum]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.quiz.json

**Front:** A conical pendulum has string length $L$ and revolves in a horizontal circle where the string makes angle $\theta$ with the vertical. If its frequency of revolution is doubled, how does the required angle $\theta$ change?

**Hint:** Recall \( \cos\theta = \frac{g}{L\omega^2} \) and analyze how $\cos\theta$ responds to doubling angular frequency $\omega$.

**Solution:**
**Answer:**
1. From conical pendulum dynamics: \( \omega = \sqrt{\frac{g}{L\cos\theta}} \implies \cos\theta = \frac{g}{L\omega^2} \).
2. If frequency \( f \) (and thus angular speed \( \omega = 2\pi f \)) is doubled, \( \omega^2 \) increases by a factor of 4.
3. Therefore, \( \cos\theta \) decreases by a factor of 4, meaning \( \theta \) increases significantly (the bob swings outward to a larger radius).

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dynamics, problem-solving, fbd]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.md

**Front:** What is the first essential step in solving any horizontal circular motion dynamics problem involving connected bodies or strings?

**Hint:** Think about identifying all interacting forces before writing equations.

**Solution:**
**Answer:**
1. Draw a clear, accurate **Free-Body Diagram (FBD)** of the moving body in the plane of motion.
2. Identify all real physical forces acting on the body (gravity, tension, normal reaction, friction, spring force).
3. Choose a convenient coordinate system aligned with the radial (inward) and tangential axes.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [dynamics, quiz-adaptation, spring-force]
- **Source:** dynamics-of-circular-motion-in-horizontal-plane.quiz.json

**Front:** A mass $m$ is attached to a spring of natural length $\ell$ and spring constant $k$ rotating in a horizontal circle. What physical condition sets the absolute upper limit on the angular speed $\omega$ for stable circular motion in this setup?

**Hint:** Examine the denominator in the spring extension formula \( x = \frac{m\omega^2\ell}{k - m\omega^2} \).

**Solution:**
**Answer:**
1. The extension formula is \( x = \frac{m\omega^2\ell}{k - m\omega^2} \).
2. For physical extension $x$ to be positive and finite, the denominator must be positive: \( k - m\omega^2 > 0 \).
3. Therefore, the angular speed must strictly satisfy \( \omega < \sqrt{\frac{k}{m}} \). As \( \omega \to \sqrt{k/m} \), the extension and tension approach infinity.
