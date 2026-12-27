---
deckId: "jee-physics-simple-harmonic-motion-shm-periodic-oscillatory-motion-deck-01"
lessonId: "jee-physics-simple-harmonic-motion-shm-periodic-oscillatory-motion"
title: "Periodic and Oscillatory Motion and Harmonic Functions"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Comprehensive flashcards covering periodic motion, oscillatory motion, frequency, harmonic functions, sine and cosine waves, combined trigonometric periods, and incline oscillation time periods."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [periodic-motion, kinematics, definitions]
- **Source:** lesson-intro

**Front:** What is the precise definition of **periodic motion** in physics?

**Hint:** Think about what condition must hold regarding the motion repeating itself over time.

**Solution:**
**Answer:** Periodic motion is any motion that repeats its exact position and state at regular, fixed intervals of time.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [oscillatory-motion, mean-position, definitions]
- **Source:** lesson-oscillatory-motion

**Front:** What distinguishes **oscillatory** (or vibratory) motion from general periodic motion?

**Hint:** Look for the requirement of a "to and fro" movement about a specific spatial point.

**Solution:**
**Answer:** Oscillatory motion requires the body to move back and forth (to and fro) about a fixed central point known as the mean or equilibrium position.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [harmonic-functions, trigonometry, definitions]
- **Source:** lesson-harmonic-functions

**Front:** What is a **harmonic function** in the context of oscillations and waves?

**Hint:** Consider which trigonometric functions are bounded and repeat smoothly with a constant amplitude.

**Solution:**
**Answer:** A harmonic function is a trigonometric function of constant amplitude and single frequency (specifically, sine and cosine functions) that describes smooth, repeating oscillations.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [frequency, time-period, formulas]
- **Source:** lesson-frequency

**Front:** Write the mathematical relationship connecting frequency ($f$) and time period ($T$).

**Hint:** Frequency counts how many cycles happen per unit time, whereas time period is the duration of one cycle.

**Solution:**
**Answer:** $$f = \frac{1}{T}$$
where $f$ is frequency in hertz ($\text{Hz}$) and $T$ is the time period in seconds ($\text{s}$).

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [angular-frequency, time-period, formulas]
- **Source:** lesson-harmonic-functions

**Front:** What is the formula relating angular frequency ($\omega$) and time period ($T$) for a harmonic function?

**Hint:** One full cycle corresponds to an angle of $2\pi$ radians in the argument $\omega t$.

**Solution:**
**Answer:** $$T = \frac{2\pi}{\omega}$$
where $\omega$ is the angular frequency in $\text{rad/s}$ and $T$ is the time period in seconds.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-identities, wave-combination, formulas]
- **Source:** lesson-progressive-worked-examples

**Front:** Express the linear combination $f(t) = \sin(\omega t) + \cos(\omega t)$ as a single harmonic sine wave with a phase shift.

**Hint:** Multiply and divide the expression by $\sqrt{2}$ and use the angle sum identity for sine.

**Solution:**
**Answer:** 
1. Factor out $\sqrt{2}$: $\sqrt{2}\left(\frac{1}{\sqrt{2}}\sin(\omega t) + \frac{1}{\sqrt{2}}\cos(\omega t)\right)$.
2. Substitute $\sin(\pi/4) = \cos(\pi/4) = 1/\sqrt{2}$.
3. Result: $$\sqrt{2}\sin\left(\omega t + \frac{\pi}{4}\right)$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inclined-plane, kinematics, formulas]
- **Source:** lesson-progressive-worked-examples

**Front:** What is the formula for the sliding time $T_1$ of a ball released from rest at height $H$ down a frictionless inclined plane of angle $\theta$?

**Hint:** Use constant acceleration along the incline $s = u t + \frac{1}{2} a t^2$ where $s = H/\sin\theta$ and $a = g\sin\theta$.

**Solution:**
**Answer:** 
1. Distance along incline $s = \frac{H}{\sin\theta}$ and acceleration $a = g\sin\theta$.
2. $\frac{H}{\sin\theta} = \frac{1}{2}(g\sin\theta)T_1^2$.
3. Solving for $T_1$: $$T_1 = \sqrt{\frac{2H}{g\sin^2\theta}}$$

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [harmonic-functions, time-period, derivations]
- **Source:** lesson-harmonic-functions

**Front:** Derive the time period $T$ of the harmonic function $f(t) = A\cos(\omega t)$ using the condition that the argument increases by $2\pi$ per cycle.

**Hint:** Set the argument at time $t + T$ equal to the argument at time $t$ plus $2\pi$.

**Solution:**
**Answer:** 
1. The function repeats when its argument increases by $2\pi$: $\omega(t + T) = \omega t + 2\pi$.
2. Expand: $\omega t + \omega T = \omega t + 2\pi$.
3. Cancel $\omega t$: $\omega T = 2\pi \implies T = \frac{2\pi}{\omega}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [combined-functions, periodicity, derivations]
- **Source:** lesson-progressive-worked-examples

**Front:** Explain why the function $f_2(t) = \sin(\omega t) + \cos(2\omega t) + \sin(4\omega t)$ is periodic with period $T = \frac{2\pi}{\omega}$.

**Hint:** Find the individual periods $T_1, T_2, T_3$ and check if $T_1$ is a common integer multiple of all three.

**Solution:**
**Answer:** 
1. Individual periods are $T_1 = \frac{2\pi}{\omega}$, $T_2 = \frac{\pi}{\omega} = \frac{T_1}{2}$, and $T_3 = \frac{\pi}{2\omega} = \frac{T_1}{4}$.
2. Since $T_1$ is an exact integer multiple ($1$, $2$, and $4$ times) of each term's period, all terms repeat simultaneously after $T = \frac{2\pi}{\omega}$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [planet-motion, periodic-motion, applications]
- **Source:** lesson-periodic-motion

**Front:** Why is the orbital motion of the Earth around the Sun classified as **periodic** but **not oscillatory**?

**Hint:** Consider whether the Earth moves back and forth along a line about a central mean position.

**Solution:**
**Answer:** 
1. It is periodic because it repeats its complete orbit around the Sun every year.
2. It is not oscillatory because it does not move back and forth (to and fro) about a fixed mean equilibrium position.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sitar-wire, oscillatory-motion, applications]
- **Source:** lesson-oscillatory-motion

**Front:** When a sitar string is plucked, what makes its motion both **periodic** and **oscillatory**?

**Hint:** Check both the to-and-fro motion about a resting position and the regular repetition in time.

**Solution:**
**Answer:** 
1. It is oscillatory because it vibrates back and forth about its straight resting line (mean position).
2. It is periodic because these to-and-fro vibrations repeat at regular, equal time intervals producing a steady musical note.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [ball-inclines, mechanics, time-period, applications]
- **Source:** lesson-progressive-worked-examples

**Front:** A ball is released from rest at $H = 40\text{ m}$ on a $45^\circ$ frictionless incline meeting a symmetric second incline ($g = 10\text{ m/s}^2$). What is the total time period of oscillation?

**Hint:** Calculate the one-way slide time $T_1$ and remember that a full oscillation requires going down and up both inclines in a round trip.

**Solution:**
**Answer:** 
1. Slide time $T_1 = \sqrt{\frac{2 \times 40}{10 \times (1/2)}} = 4\text{ s}$. By symmetry, climb time $T_2 = 4\text{ s}$.
2. Total round-trip time period: $T = 2(T_1 + T_2) = 2(4 + 4) = 16\text{ s}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [periodic-vs-oscillatory, concepts, comparisons]
- **Source:** lesson-periodic-vs-oscillatory

**Front:** What is the fundamental logical difference between **periodic motion** and **oscillatory motion**?

**Hint:** One requires repetition in time; the other requires a to-and-fro trajectory about a center.

**Solution:**
**Answer:** 
1. Periodic motion only requires repetition after a fixed time interval $T$ (no back-and-forth required).
2. Oscillatory motion requires movement to and fro about a mean equilibrium position (need not strictly repeat in equal time intervals).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [harmonic-vs-non-harmonic, functions, comparisons]
- **Source:** lesson-harmonic-functions

**Front:** Why are tangent ($\tan\theta$) and secant ($\sec\theta$) functions classified as **non-harmonic** even though they are periodic?

**Hint:** Look at what happens to their values at certain angles like $\pi/2$ or $3\pi/2$.

**Solution:**
**Answer:** 
1. Harmonic functions must remain bounded with a constant amplitude across all time.
2. $\tan\theta$ and $\sec\theta$ shoot off to infinity at odd multiples of $\pi/2$, making them unbounded and thus non-harmonic.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, periodic-motion, traps]
- **Source:** lesson-common-mistakes

**Front:** **JEE Trap:** A student claims: *"Every periodic motion is also oscillatory because it comes back to where it started."* Is this correct? Why or why not?

**Hint:** Think about planetary orbits or rotation of a wheel.

**Solution:**
**Answer:** 
1. Incorrect. 
2. A motion like Earth orbiting the Sun is periodic but never moves to and fro about a mean position, so it is not oscillatory.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, time-period, traps]
- **Source:** lesson-common-mistakes

**Front:** **JEE Trap:** In calculating the time period of the ball oscillating between two inclined planes (Example 2), a student adds $T_1 + T_2 = 8\text{ s}$ and calls it the time period. Where is the error?

**Hint:** How many segments make up one complete cycle (returning to the initial release point)?

**Solution:**
**Answer:** 
1. $T_1 + T_2$ only covers going from the top of Incline 1 to the top of Incline 2 (half a cycle).
2. To complete one full oscillation, the ball must also return down Incline 2 and up Incline 1, doubling the time to $2(4 + 4) = 16\text{ s}$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [visuals, pendulum, assets, diagrams]
- **Source:** lesson-periodic-motion

**Front:** Based on the lesson illustration of a simple pendulum, what physical feature defines its mean position?

**Hint:** Where does the bob hang when it is completely at rest?

**Solution:**
**Answer:** 
- **Asset:** assets/simple-pendulum.webp
- The mean position is the lowest vertical equilibrium point directly beneath the suspension pivot where the net force on the bob is zero.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visuals, harmonic-waves, assets, diagrams]
- **Source:** lesson-harmonic-functions

**Front:** Referencing the harmonic function wave plot, what do the parameters $A$ and $T$ represent geometrically on the curve?

**Hint:** Look at the peak height from the center line and the horizontal distance between consecutive matching peaks.

**Solution:**
**Answer:** 
- **Asset:** assets/shm-displacement-wave.webp
- $A$ represents the peak amplitude (maximum vertical displacement from zero), and $T$ represents the wavelength/period (horizontal distance for one full wave cycle).

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, time-period, frequency, quiz-practice]
- **Source:** lesson-quick-check

**Front:** If a wall clock pendulum completes $30$ full oscillations in $60\text{ seconds}$, what are its time period $T$ and frequency $f$?

**Hint:** Divide total time by total oscillations for $T$, then take the reciprocal for $f$.

**Solution:**
**Answer:** 
1. Time period $T = \frac{60\text{ s}}{30} = 2\text{ s}$.
2. Frequency $f = \frac{1}{T} = \frac{1}{2\text{ s}} = 0.5\text{ Hz}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice, harmonic-classification, quiz-practice]
- **Source:** lesson-quick-check

**Front:** Classify the function $y = A_0 e^{-kt}\sin(\omega t)$ as harmonic or non-harmonic, and give the physical reason why.

**Hint:** Examine whether the amplitude factor $A_0 e^{-kt}$ remains constant over time.

**Solution:**
**Answer:** 
1. **Non-harmonic.**
2. Although it uses a sine function, its amplitude $A_0 e^{-kt}$ decays continuously with time (damped oscillation), violating the constant amplitude requirement for harmonic functions.
