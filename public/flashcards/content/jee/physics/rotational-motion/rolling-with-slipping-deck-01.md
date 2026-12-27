---
deckId: "jee-physics-rotational-motion-rolling-with-slipping-deck-01"
lessonId: "jee-physics-rotational-motion-rolling-with-slipping"
subject: "Physics"
chapter: "Rotational Motion"
title: "Rolling with Slipping and Transition to Pure Rolling Deck 01"
description: "Core concepts, equations, derivations, and problem types for rolling with slipping and transition to pure rolling."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** rolling-with-slipping, kinematics, pure-rolling
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** What defines pure rolling motion of a circular rigid body of radius $R$ on a horizontal surface in terms of center-of-mass velocity $v$ and angular velocity $\omega$?

**Hint:** Consider the instantaneous velocity of the lowermost point of contact with the ground.

**Solution:**
**Answer:** Pure rolling occurs when $v = \omega R$, meaning the instantaneous velocity of the point of contact relative to the surface is zero.

---

## Card 2
- **Asset:** assets/crtm-decomposition.webp
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** kinematics, rolling-motion, translation-rotation
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** In the superposition model of rolling motion shown in the diagram, how is the motion of any point on the rim represented?

**Hint:** Think of how pure translation and pure rotation combine vectorially.

**Solution:**
**Answer:** The velocity of any point on the rim is the vector sum of its translational velocity $v$ (due to center of mass motion) and rotational velocity $\omega R$ (due to rotation about the center of mass).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** forward-slipping, kinetic-friction, direction
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** When a circular body moves with forward slipping ($v > \omega R$), what is the direction and effect of kinetic friction $f_k$?

**Hint:** Kinetic friction always opposes relative sliding at the contact point.

**Solution:**
**Answer:** Kinetic friction acts backward (opposing forward motion), which simultaneously decreases the linear velocity $v$ and increases the angular velocity $\omega$ until $v = \omega R$.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** backward-slipping, kinetic-friction, direction
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** When a circular body moves with backward slipping ($v < \omega R$), what is the direction and effect of kinetic friction $f_k$?

**Hint:** Look at the relative sliding direction of the bottom point when $\omega R > v$.

**Solution:**
**Answer:** Kinetic friction acts forward (in the direction of motion), which simultaneously increases the linear velocity $v$ and decreases the angular velocity $\omega$ until $v = \omega R$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** pure-sliding, linear-acceleration, friction
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** If a non-spinning body of mass $m$ is projected with initial linear velocity $v_0$ and $\omega_0 = 0$ on a rough horizontal surface with coefficient of kinetic friction $\mu$, what is the linear retardation $a$ of its center of mass?

**Hint:** Apply Newton's second law horizontally with $f_k = \mu N$.

**Solution:**
**Answer:** $a = \mu g$, since normal reaction $N = mg$ and retardation $a = \frac{f_k}{m} = \frac{\mu mg}{m} = \mu g$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** angular-acceleration, radius-of-gyration, torque
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** For a body of radius $R$ and moment of inertia $I = mK^2$ experiencing kinetic friction $f_k = \mu mg$, what is its angular acceleration $\alpha$ about the center of mass?

**Hint:** Use torque $\tau = f_k R$ and $\alpha = \frac{\tau}{I}$.

**Solution:**
**Answer:** $\alpha = \frac{\mu g R}{K^2}$, derived from $\alpha = \frac{\mu mg R}{mK^2} = \frac{\mu g R}{K^2}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** time-to-pure-rolling, sliding-to-rolling, formula
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** Write the formula for the time $t$ taken by a body projected with velocity $v_0$ and $\omega_0 = 0$ on a rough surface to transition from pure sliding to pure rolling, in terms of $v_0$, $\mu$, $g$, $R$, and radius of gyration $K$.

**Hint:** Equate $v(t) = v_0 - \mu gt$ and $\omega(t)R = \left(\frac{\mu g R}{K^2}t\right)R$ at the condition $v = \omega R$.

**Solution:**
**Answer:** $t = \frac{v_0}{\mu g \left(1 + \frac{R^2}{K^2}\right)}$, obtained by solving $v_0 - \mu gt = \frac{\mu g R^2}{K^2}t$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** final-velocity, pure-rolling, radius-of-gyration
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** What is the final pure rolling velocity $v$ of a body initially projected with pure sliding speed $v_0$ and $\omega_0 = 0$?

**Hint:** Substitute the time $t$ back into $v = v_0 - \mu gt$ and simplify using the shape factor $K^2/R^2$.

**Solution:**
**Answer:** $v = \frac{v_0}{1 + \frac{K^2}{R^2}}$, which depends only on the initial speed and shape factor, and is completely independent of the coefficient of friction $\mu$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** energy-loss, work-done, kinetic-friction
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** Derive the expression for the mechanical energy lost ($|W_f|$) due to kinetic friction during the transition from pure sliding ($v_0, \omega_0 = 0$) to pure rolling.

**Hint:** Compute $|W_f| = K_i - K_f$ where initial kinetic energy $K_i = \frac{1}{2}mv_0^2$ and final kinetic energy $K_f = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2$.

**Solution:**
**Answer:** $|W_f| = \frac{1}{2}mv_0^2 - \frac{1}{2}m\frac{v_0^2}{1 + K^2/R^2} = \frac{mv_0^2}{2\left(1 + \frac{R^2}{K^2}\right)}$, representing the heat dissipated by kinetic friction.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** solid-disc, sliding-to-rolling, velocity
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** A uniform disc ($K^2/R^2 = 1/2$) is projected on a rough horizontal surface with pure sliding velocity $v_0$ and $\omega_0 = 0$. What fraction of its initial velocity is retained when pure rolling begins?

**Hint:** Substitute $K^2/R^2 = 1/2$ into the final pure rolling velocity formula $v = \frac{v_0}{1 + K^2/R^2}$.

**Solution:**
**Answer:** $v = \frac{v_0}{1 + 1/2} = \frac{2v_0}{3}$, meaning the disc retains two-thirds of its initial sliding velocity.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** solid-sphere, sliding-to-rolling, velocity
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** A solid sphere ($K^2/R^2 = 2/5$) is projected on a rough horizontal surface with pure sliding velocity $v_0$ and $\omega_0 = 0$. What is its final pure rolling velocity?

**Hint:** Use the shape factor $K^2/R^2 = 2/5$ for a solid sphere in the general formula.

**Solution:**
**Answer:** $v = \frac{v_0}{1 + 2/5} = \frac{5v_0}{7}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ring-vs-sphere, transition-time, comparison
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** Between a thin ring ($K^2/R^2 = 1$) and a solid sphere ($K^2/R^2 = 2/5$), which one takes longer to transition from pure sliding ($v_0, \omega_0 = 0$) to pure rolling on the same rough surface?

**Hint:** Look at the denominator term $\left(1 + \frac{R^2}{K^2}\right)$ in the time formula $t = \frac{v_0}{\mu g (1 + R^2/K^2)}$.

**Solution:**
**Answer:** The thin ring takes longer because its larger moment of inertia ($K^2/R^2 = 1$) requires more time for friction to spin it up to the rolling condition compared to the solid sphere ($R^2/K^2 = 5/2$).

---

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** pure-spin-to-rolling, solid-cylinder, kinematics
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** A uniform solid cylinder of radius $R$ is given a pure spin with initial angular velocity $\omega_0$ and $v_0 = 0$, then placed on a rough surface. What are the angular velocity $\omega$ and linear velocity $v$ when pure rolling starts?

**Hint:** Kinetic friction acts forward ($a = \mu g$) and creates a retarding torque ($\alpha = \frac{2\mu g}{R}$). Solve $v = \omega R$ at transition.

**Solution:**
**Answer:** $\omega = \frac{\omega_0}{3}$ and $v = \frac{\omega_0 R}{3}$, because forward friction accelerates translation while decelerating rotation until $v = \omega R$.

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** pure-spin-to-rolling, distance-travelled, formula
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** For the solid cylinder in pure spin transition ($\omega_0, v_0 = 0$), what distance $s$ does it travel before pure rolling begins?

**Hint:** Use kinematic relation $v^2 = 2as$ with $a = \mu g$ and final velocity $v = \frac{\omega_0 R}{3}$.

**Solution:**
**Answer:** $s = \frac{\omega_0^2 R^2}{18\mu g}$, derived from $s = \frac{v^2}{2a} = \frac{(\omega_0 R/3)^2}{2\mu g} = \frac{\omega_0^2 R^2}{18\mu g}$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** friction-independence, final-velocity, common-mistake
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** A student claims that doubling the coefficient of kinetic friction $\mu$ between a sliding cylinder and the floor will double its final pure rolling velocity $v$. Why is this claim incorrect?

**Hint:** Review the derivation of final velocity $v = \frac{v_0}{1 + K^2/R^2}$. Does $\mu$ appear in the final expression?

**Solution:**
**Answer:** The final pure rolling velocity depends only on initial velocity $v_0$ and shape factor $K^2/R^2$. Friction $\mu$ affects *how fast* (time $t$) pure rolling is reached, but not the final speed itself.

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** zero-final-velocity, angular-momentum, conservation
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** A uniform disc of mass $m$ and radius $R$ is projected with linear speed $v$ and anticlockwise angular velocity $\omega_0$ on a rough horizontal surface. Derive the condition on $\omega_0$ for the disc to eventually come to a complete stop.

**Hint:** Angular momentum about the fixed contact point on the ground is conserved when external net torque about that contact point is zero.

**Solution:**
**Answer:** $\omega_0 = \frac{2v}{R}$, derived by setting conserved angular momentum $L = mvR - I_{CM}\omega_0 = 0$ with $I_{CM} = \frac{1}{2}mR^2$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** stopping-condition, hollow-sphere, time-equality
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** A hollow sphere is projected horizontally along a rough surface with linear speed $v$ to the right and anticlockwise angular velocity $\omega_0$. What is the ratio $\frac{v}{\omega_0}$ for the sphere to come to a complete stop?

**Hint:** Equate the time taken for linear velocity to drop to zero ($t_1 = \frac{v}{\mu g}$) with the time for angular velocity to drop to zero ($t_2 = \frac{I_{CM}\omega_0}{f_k R}$).

**Solution:**
**Answer:** $\frac{v}{\omega_0} = \frac{2R}{3}$, since $I_{CM} = \frac{2}{3}mR^2$, giving angular deceleration $\alpha = \frac{3\mu g}{2R}$ and $t_2 = \frac{2\omega_0 R}{3\mu g}$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** smooth-vs-rough, surface-effect, pure-rolling
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** What happens to a spinning body with $v \neq \omega R$ when placed on a perfectly smooth (frictionless) horizontal table?

**Hint:** Consider the magnitude of kinetic friction $f_k$ on a frictionless surface.

**Solution:**
**Answer:** Since $f_k = 0$ on a smooth surface, neither linear velocity $v$ nor angular velocity $\omega$ changes; the body continues slipping indefinitely and can never transition to pure rolling.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** contact-point-velocity, slipping, misconceptions
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.md

**Front:** A student assumes that whenever a body rolls on a surface, the friction acting at the contact point is always static friction. When does this assumption fail?

**Hint:** Think about what kind of friction acts when the contact point is actually sliding.

**Solution:**
**Answer:** The assumption fails during rolling with slipping (or pure sliding), where relative motion exists at the contact point, requiring kinetic friction ($f_k = \mu N$) rather than static friction.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** conceptual-mcq, sliding-to-rolling, rolling-with-slipping
- **Source:** public/openlearn/content/jee/physics/rotational-motion/rolling-with-slipping.quiz.json

**Front:** A uniform disc ($K^2/R^2 = 1/2$) is projected on a rough horizontal surface with pure sliding velocity $v_0$ and $\omega_0 = 0$. What is its linear velocity once pure rolling begins? (Refer to Quiz Question rws-2)

**Hint:** Use the standard formula $v = \frac{v_0}{1 + K^2/R^2}$ with $K^2/R^2 = 1/2$.

**Solution:**
**Answer:** Option B: $\frac{2v_0}{3}$, calculated as $v = \frac{v_0}{1 + 1/2} = \frac{2v_0}{3}$.
