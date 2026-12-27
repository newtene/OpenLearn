---
deckId: "jee-physics-simple-harmonic-motion-shm-shm-kinematics-graphs-deck-01"
lessonId: "jee-physics-simple-harmonic-motion-shm-shm-kinematics-graphs"
title: "SHM Kinematics and Graphs - Deck 1"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Core kinematics equations, displacement, velocity, acceleration, phase relationships, and graphical representations in SHM."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinematics, displacement, shm-fundamentals]
- **Source:** shm-kinematics-graphs.md

**Front:** What is the fundamental displacement equation of a particle executing Simple Harmonic Motion (SHM) as a function of time?

**Hint:** Think about the simplest periodic function starting at the mean position ($x=0$ at $t=0$) involving angular frequency and initial phase.

**Solution:**
**Answer:**
1. The standard displacement equation is $x = A \sin(\omega t + \phi)$.
2. Here, $x$ is instantaneous displacement, $A$ is amplitude, $\omega$ is angular frequency, and $\phi$ is initial phase.
3. This equation describes a symmetric back-and-forth oscillation between $+A$ and $-A$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [amplitude, definitions, shm-fundamentals]
- **Source:** shm-kinematics-graphs.md

**Front:** Define the amplitude ($A$) of simple harmonic motion and state its SI unit and dimensions.

**Hint:** It represents the maximum extent of vibration or oscillation from the equilibrium position.

**Solution:**
**Answer:**
1. Amplitude ($A$) is the maximum displacement of a particle from its mean (equilibrium) position on either side.
2. SI unit: meter ($\text{m}$).
3. Dimensions: $[M^0 L^1 T^0]$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [angular-frequency, time-period, frequency]
- **Source:** shm-kinematics-graphs.md

**Front:** What is the relationship between angular frequency ($\omega$), time period ($T$), and frequency ($f$) in SHM?

**Hint:** Angular frequency measures how fast the phase changes in radians per second.

**Solution:**
**Answer:**
1. Angular frequency is given by $\omega = \frac{2\pi}{T}$.
2. Since frequency $f = \frac{1}{T}$, we also have $\omega = 2\pi f$.
3. SI unit for $\omega$ is $\text{rad/s}$, for $f$ is $\text{Hz}$ ($\text{s}^{-1}$), and for $T$ is $\text{s}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [velocity, calculus, differentiation]
- **Source:** shm-kinematics-graphs.md

**Front:** Derive the instantaneous velocity ($v$) of an SHM particle as a function of time by differentiating the displacement equation $x = A \sin(\omega t + \phi)$.

**Hint:** Apply the chain rule for differentiation with respect to time $t$.

**Solution:**
**Answer:**
1. Velocity is the time derivative of displacement: $v = \frac{dx}{dt} = \frac{d}{dt}\left[A \sin(\omega t + \phi)\right]$.
2. Using the chain rule, $\frac{d}{dt}[\sin(\omega t + \phi)] = \omega \cos(\omega t + \phi)$.
3. Thus, the velocity equation is $v = A\omega \cos(\omega t + \phi)$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [velocity, phase-relationship, trigonometry]
- **Source:** shm-kinematics-graphs.md

**Front:** Using trigonometric identities, express the SHM velocity equation $v = A\omega \cos(\omega t + \phi)$ in terms of a sine function and state its phase relationship with displacement.

**Hint:** Use the identity $\cos \theta = \sin(\theta + \frac{\pi}{2})$.

**Solution:**
**Answer:**
1. Rewrite cosine as sine with a phase shift: $v = A\omega \sin\left(\omega t + \phi + \frac{\pi}{2}\right)$.
2. Compare this with displacement $x = A \sin(\omega t + \phi)$.
3. Conclusion: Velocity leads displacement by a phase angle of $\frac{\pi}{2}$ radians ($90^\circ$).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [velocity, max-velocity, mean-position]
- **Source:** shm-kinematics-graphs.md

**Front:** At what position in SHM is the speed maximum, and what is the expression for this maximum speed?

**Hint:** Consider where the particle passes through equilibrium with maximum kinetic energy.

**Solution:**
**Answer:**
1. Speed is maximum at the mean position ($x = 0$) where $\cos(\omega t + \phi) = \pm 1$.
2. Substituting into $v = A\omega \cos(\omega t + \phi)$, we get $v_{\max} = \omega A$.
3. At extreme positions ($x = \pm A$), the speed is minimum ($v = 0$).

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [velocity-displacement, ellipse, kinematics]
- **Source:** shm-kinematics-graphs.md

**Front:** Derive the velocity-displacement relation $v = \pm \omega \sqrt{A^2 - x^2}$ without involving time $t$.

**Hint:** Square and add $\frac{x}{A} = \sin(\omega t + \phi)$ and $\frac{v}{A\omega} = \cos(\omega t + \phi)$, then use $\sin^2\theta + \cos^2\theta = 1$.

**Solution:**
**Answer:**
1. From $x = A \sin(\omega t + \phi)$ and $v = A\omega \cos(\omega t + \phi)$, write $\left(\frac{x}{A}\right)^2 + \left(\frac{v}{A\omega}\right)^2 = \sin^2\theta + \cos^2\theta = 1$.
2. Rearrange for $v^2$: $\frac{v^2}{(A\omega)^2} = 1 - \frac{x^2}{A^2}$.
3. Solve for $v$ to get $v = \pm \omega \sqrt{A^2 - x^2}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [acceleration, calculus, differentiation]
- **Source:** shm-kinematics-graphs.md

**Front:** Derive the acceleration ($a$) equation of SHM as a function of time by differentiating the velocity equation $v = A\omega \cos(\omega t + \phi)$.

**Hint:** Differentiate $v$ with respect to time $t$ using standard derivative rules.

**Solution:**
**Answer:**
1. Acceleration is the time derivative of velocity: $a = \frac{dv}{dt} = \frac{d}{dt}\left[A\omega \cos(\omega t + \phi)\right]$.
2. The derivative of $\cos(\omega t + \phi)$ with respect to $t$ is $-\omega \sin(\omega t + \phi)$.
3. Thus, $a = -\omega^2 A \sin(\omega t + \phi)$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [acceleration, restoring-force, shm-definition]
- **Source:** shm-kinematics-graphs.md

**Front:** Express the acceleration $a$ of an SHM particle directly in terms of its displacement $x$ and explain the physical significance of the negative sign.

**Hint:** Substitute the displacement equation $x = A \sin(\omega t + \phi)$ into the time-domain acceleration formula.

**Solution:**
**Answer:**
1. Starting from $a = -\omega^2 \left[A \sin(\omega t + \phi)\right]$, substitute $x = A \sin(\omega t + \phi)$ to obtain $a = -\omega^2 x$.
2. The negative sign indicates that acceleration (and restoring force) is always directed opposite to displacement, pointing towards the mean position.
3. Magnitude of acceleration is maximum at extreme positions ($x = \pm A$) and zero at the mean position ($x = 0$).

---

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, acceleration-displacement, straight-line]
- **Asset:** assets/shm-xva-graphs.webp
- **Source:** shm-kinematics-graphs.md

**Front:** What is the geometric nature of the graph between acceleration ($a$) and displacement ($x$) in SHM, and what does its slope represent?

**Hint:** Look at the equation $a = -\omega^2 x$ in the form $y = mx + c$.

**Solution:**
**Answer:**
1. The $a$-$x$ graph is a straight line passing through the origin $(0,0)$.
2. Its equation is $a = -\omega^2 x$, so it has a negative slope equal to $-\omega^2$.
3. The steepness of the line ($\omega^2$) increases for systems with higher angular frequencies.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [phase, displacement-velocity-acceleration, trigonometry]
- **Source:** shm-kinematics-graphs.md

**Front:** Compare the phase relationships among displacement ($x$), velocity ($v$), and acceleration ($a$) in SHM. What is the phase difference between velocity and acceleration?

**Hint:** Write all three in terms of sine functions with the same phase base $\omega t + \phi$.

**Solution:**
**Answer:**
1. Displacement: $x = A \sin(\omega t + \phi)$.
2. Velocity: $v = A\omega \sin(\omega t + \phi + \frac{\pi}{2})$ (leads displacement by $\frac{\pi}{2}$).
3. Acceleration: $a = \omega^2 A \sin(\omega t + \phi + \pi)$ (leads velocity by $\frac{\pi}{2}$ and is out of phase with displacement by $\pi$).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [velocity-displacement, ellipse, graphing]
- **Source:** shm-kinematics-graphs.md

**Front:** What geometric curve does the velocity-displacement ($v$-$x$) relation $\frac{x^2}{A^2} + \frac{v^2}{(A\omega)^2} = 1$ represent, and what are its intercepts on the $x$ and $v$ axes?

**Hint:** Compare this equation to standard conic section equations centered at the origin.

**Solution:**
**Answer:**
1. The equation represents an ellipse centered at the origin in the $x$-$v$ plane.
2. Horizontal intercepts on the $x$-axis are at $(\pm A, 0)$.
3. Vertical intercepts on the $v$-axis are at $(0, \pm A\omega)$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [velocity-displacement, ellipse-shape, omega]
- **Source:** shm-kinematics-graphs.md

**Front:** Under what condition on angular frequency $\omega$ is the $v$-$x$ ellipse elongated along the velocity ($v$) axis versus the displacement ($x$) axis?

**Hint:** Compare the semi-axes lengths $A$ and $A\omega$.

**Solution:**
**Answer:**
1. The semi-axes are $A$ (along $x$) and $A\omega$ (along $v$).
2. When $\omega > 1$, $A\omega > A$, so the ellipse is elongated along the $v$-axis.
3. When $\omega < 1$, $A\omega < A$, so it is elongated along the $x$-axis; when $\omega = 1$, it is a circle of radius $A$.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [acceleration-velocity, ellipse, derivation]
- **Source:** shm-kinematics-graphs.md

**Front:** Derive the relation between acceleration ($a$) and velocity ($v$) by eliminating time $t$, and state the shape of the resulting $a$-$v$ graph.

**Hint:** Square and add $\frac{v}{A\omega} = \cos(\omega t + \phi)$ and $\frac{a}{-\omega^2 A} = \sin(\omega t + \phi)$.

**Solution:**
**Answer:**
1. From $v = A\omega \cos(\omega t + \phi)$ and $a = -\omega^2 A \sin(\omega t + \phi)$, write $\left(\frac{v}{A\omega}\right)^2 + \left(\frac{a}{-\omega^2 A}\right)^2 = \cos^2\theta + \sin^2\theta = 1$.
2. This simplifies to $\frac{v^2}{(A\omega)^2} + \frac{a^2}{(\omega^2 A)^2} = 1$.
3. This is an ellipse centered at the origin with intercepts $(\pm A\omega, 0)$ on the $v$-axis and $(0, \pm \omega^2 A)$ on the $a$-axis.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, acceleration, phase-sign]
- **Source:** shm-kinematics-graphs.md

**Front:** **Common Trap:** A student writes the acceleration of SHM as $a = +\omega^2 x$ instead of $a = -\omega^2 x$. What physical principle does this mistake violate?

**Hint:** Consider the direction of the restoring force relative to displacement from equilibrium.

**Solution:**
**Answer:**
1. The positive sign implies that acceleration pushes the particle further away from the mean position (repulsive force), leading to exponential runaway rather than bounded oscillation.
2. The correct negative sign ($a = -\omega^2 x$) reflects a restoring force directed towards the equilibrium position.
3. Failing to include the negative sign ruins all energy and turning-point calculations.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, velocity, extreme-position]
- **Source:** shm-kinematics-graphs.md

**Front:** **Common Trap:** A student states that velocity is maximum at the extreme positions ($x = \pm A$) because the displacement is largest there. Why is this incorrect?

**Hint:** Think about what happens to a pendulum bob or mass on a spring at the turning points.

**Solution:**
**Answer:**
1. At the extreme positions ($x = \pm A$), the particle momentarily comes to rest before reversing direction, so $v = 0$.
2. Velocity is actually maximum at the mean position ($x = 0$) where restoring force and potential energy are zero and kinetic energy is peak ($v_{\max} = \omega A$).
3. Confusing displacement magnitude with velocity magnitude is a frequent beginner error.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical-problem, ratio, acceleration-speed]
- **Source:** shm-kinematics-graphs.md

**Front:** A particle executes SHM with amplitude $A = 5\text{ cm}$ and $\omega = 4\text{ rad/s}$. Calculate the ratio of the magnitude of acceleration to speed at $x = 3\text{ cm}$.

**Hint:** Use $|a| = \omega^2 x$ and $|v| = \omega \sqrt{A^2 - x^2}$.

**Solution:**
**Answer:**
1. Acceleration magnitude at $x = 3\text{ cm}$: $|a| = 4^2 \times 3 = 48\text{ cm/s}^2$.
2. Speed at $x = 3\text{ cm}$: $|v| = 4 \sqrt{5^2 - 3^2} = 4 \times 4 = 16\text{ cm/s}$.
3. Ratio $\frac{|a|}{|v|} = \frac{48}{16} = 3\text{ s}^{-1}$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [frequency-calculation, ellipse-intercepts, numerical]
- **Source:** shm-kinematics-graphs.md

**Front:** The velocity-displacement relation for an SHM particle is $\frac{x^2}{9} + \frac{v^2}{144\pi^2} = 1$ ($x$ in cm, $v$ in cm/s). Find its frequency $f$.

**Hint:** Compare with $\frac{x^2}{A^2} + \frac{v^2}{(A\omega)^2} = 1$ to find $A$ and $A\omega$.

**Solution:**
**Answer:**
1. Here $A^2 = 9 \implies A = 3\text{ cm}$, and $(A\omega)^2 = 144\pi^2 \implies A\omega = 12\pi\text{ cm/s}$.
2. Solve for $\omega$: $\omega = \frac{12\pi}{3} = 4\pi\text{ rad/s}$.
3. Frequency $f = \frac{\omega}{2\pi} = \frac{4\pi}{2\pi} = 2\text{ Hz}$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [graphs, sinusoidal-curves, phase-shift]
- **Source:** shm-kinematics-graphs.md

**Front:** When plotting $x(t)$, $v(t)$, and $a(t)$ versus time $t$ on the same time axis, what are the relative horizontal shifts (phase offsets) between adjacent curves?

**Hint:** Examine sine vs cosine and their derivatives over time.

**Solution:**
**Answer:**
1. Displacement $x(t) = A \sin(\omega t)$ starts at $0$ and rises.
2. Velocity $v(t) = A\omega \cos(\omega t)$ starts at maximum and is shifted ahead (to the left) by $\frac{\pi}{2}$ radians ($T/4$).
3. Acceleration $a(t) = -\omega^2 A \sin(\omega t)$ starts at $0$ in the negative direction, shifted by $\pi$ radians relative to displacement.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derivative, a-v-ellipse, frequency-period]
- **Source:** shm-kinematics-graphs.quiz.json

**Front:** An $a$-$v$ ellipse for an SHM particle has intercepts $(\pm 10\pi, 0)$ on the $v$-axis (in $\text{m/s}$) and $(0, \pm 200\pi^2)$ on the $a$-axis (in $\text{m/s}^2$). Determine amplitude $A$ and time period $T$.

**Hint:** Use $v_{\max} = A\omega$ and $a_{\max} = \omega^2 A$, noting that $\omega = \frac{a_{\max}}{v_{\max}}$.

**Solution:**
**Answer:**
1. From intercepts, $A\omega = 10\pi$ and $\omega^2 A = 200\pi^2$.
2. Divide $a_{\max}$ by $v_{\max}$: $\omega = \frac{200\pi^2}{10\pi} = 20\pi\text{ rad/s}$.
3. Time period $T = \frac{2\pi}{\omega} = \frac{2\pi}{20\pi} = 0.1\text{ s}$; Amplitude $A = \frac{10\pi}{20\pi} = 0.5\text{ m}$.
