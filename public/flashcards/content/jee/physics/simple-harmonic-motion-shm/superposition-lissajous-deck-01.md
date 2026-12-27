---
deckId: "jee-physics-simple-harmonic-motion-shm-superposition-lissajous-deck-01"
lessonId: "jee-physics-simple-harmonic-motion-shm-superposition-lissajous"
title: "Superposition of SHMs and Lissajous Figures Deck 1"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Comprehensive flashcards covering the principle of superposition, collinear SHM combination, phasor addition, and perpendicular Lissajous figures."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [superposition, principles, fundamentals]
- **Source:** lesson notes (The Principle of Superposition)
- **Front:** What is the principle of superposition when applied to simultaneous oscillatory motions?
- **Hint:** Think about how individual displacements combine at any instant.
- **Solution:** **Answer:** The net displacement of a particle simultaneously subjected to two or more independent oscillatory motions is equal to the vector sum of the individual displacements at any given instant.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [superposition, displacement, formulas]
- **Source:** lesson notes (The Principle of Superposition)
- **Front:** If a block has displacement $x_1$ relative to a cart and the cart has displacement $x_2$ relative to the ground, what is the resultant displacement $x_{\text{res}}$ of the block relative to the ground?
- **Hint:** Apply vector addition of relative displacements.
- **Solution:** **Answer:** $x_{\text{res}} = x_1 + x_2$. The total displacement relative to the ground is the direct sum of the displacement relative to the moving frame and the frame's displacement.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [collinear, frequency, conditions]
- **Source:** lesson notes (Collinear Superposition of SHMs)
- **Front:** Under what exact frequency condition does the collinear superposition of two SHMs result in another Simple Harmonic Motion?
- **Hint:** Look at the angular frequencies $\omega_1$ and $\omega_2$.
- **Solution:** **Answer:** The two collinear SHMs must have the **exact same angular frequency** ($\omega_1 = \omega_2 = \omega$). If their frequencies differ, the resultant motion is periodic and oscillatory but not SHM.

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [collinear, acceleration, equations]
- **Source:** lesson notes (Collinear Superposition - Different Frequencies)
- **Front:** Prove why the collinear superposition of two SHMs with unequal frequencies ($\omega_1 \neq \omega_2$) fails to satisfy the definition of SHM by examining acceleration.
- **Hint:** Differentiate $x_{\text{res}} = x_1 + x_2$ twice with respect to time $t$.
- **Solution:** **Answer:** 
1. The net displacement is $x_{\text{res}} = A_1\sin(\omega_1 t + \phi_1) + A_2\sin(\omega_2 t + \phi_2)$.
2. Differentiating twice gives acceleration $a = -\omega_1^2 x_1 - \omega_2^2 x_2$.
3. Since $\omega_1 \neq \omega_2$, we cannot factor out a single $-\omega^2$ to write $a = -\omega^2 x_{\text{res}}$, violating the defining condition of SHM ($a \propto -x$).

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [amplitude, resultant, trigonometry]
- **Source:** lesson notes (Collinear Superposition - Same Frequency)
- **Front:** What is the formula for the resultant amplitude $A_{\text{net}}$ when two collinear SHMs of amplitudes $A_1$ and $A_2$ combine with a constant phase difference $\theta$?
- **Hint:** Analogous to the law of cosines in vector addition.
- **Solution:** **Answer:** 
$$A_{\text{net}} = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \cos\theta}$$
where $\theta = \phi_2 - \phi_1$ is the phase difference between the two constituent SHMs.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [phase-shift, trigonometry, formulas]
- **Source:** lesson notes (Collinear Superposition - Same Frequency)
- **Front:** Write the formula for the phase shift $\alpha$ of the resultant collinear SHM relative to the first oscillation, given amplitudes $A_1, A_2$ and phase difference $\theta$.
- **Hint:** Ratio of the perpendicular component to the parallel component in phasor addition.
- **Solution:** **Answer:** 
$$\tan\alpha = \frac{A_2\sin\theta}{A_1 + A_2\cos\theta}$$
This gives the angular offset of the resultant wave relative to the phase $\phi_1$ of the first wave.

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [special-cases, phase, maximum-amplitude]
- **Source:** lesson notes (Collinear Superposition - Same Frequency)
- **Front:** What is the maximum possible resultant amplitude $A_{\text{max}}$ when two collinear SHMs of amplitudes $A_1$ and $A_2$ (same frequency) are combined, and what is the required phase difference $\theta$?
- **Hint:** Constructive interference when waves are fully aligned.
- **Solution:** **Answer:** 
1. **Condition:** $\theta = 0$ (in phase).
2. **Resultant Amplitude:** $A_{\text{max}} = A_1 + A_2$. The two component SHMs reinforce each other fully.

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [special-cases, phase, minimum-amplitude]
- **Source:** lesson notes (Collinear Superposition - Same Frequency)
- **Front:** What is the minimum possible resultant amplitude $A_{\text{min}}$ when two collinear SHMs of amplitudes $A_1$ and $A_2$ (same frequency) are combined, and what is the required phase difference $\theta$?
- **Hint:** Destructive interference when waves oppose each other.
- **Solution:** **Answer:** 
1. **Condition:** $\theta = \pi$ (out of phase / anti-phase).
2. **Resultant Amplitude:** $A_{\text{min}} = |A_1 - A_2|$. The two component SHMs oppose each other maximally.

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [phasors, graphical-method, rotation]
- **Source:** lesson notes (Graphical Phasor Addition)
- **Asset:** assets/phasor-summation.webp
- **Front:** In graphical phasor addition for collinear SHMs of the same frequency $\omega$, why do the relative angles between the rotating vectors remain constant in time?
- **Hint:** Consider how all phasors rotate around the origin.
- **Solution:** **Answer:** 
1. All component SHMs share the exact same angular frequency $\omega$.
2. Their phases are given by $(\omega t + \phi_i)$.
3. The time-dependent part $\omega_t$ advances at the exact same rate for every phasor, so the angle between any two phasors ($\phi_2 - \phi_1 = \theta$) remains completely frozen in time.

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [lissajous, figures, 2d-motion]
- **Source:** lesson notes (Perpendicular Superposition and Lissajous Figures)
- **Front:** What is a Lissajous figure, and what physical system produces them naturally?
- **Hint:** Think about motion constrained in two perpendicular directions.
- **Solution:** **Answer:** 
1. **Definition:** A Lissajous figure is the 2D curve traced by a particle subjected simultaneously to two independent perpendicular harmonic oscillations ($x(t)$ and $y(t)$).
2. **System:** A mass attached to both horizontal and vertical springs.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lissajous, straight-line, phase]
- **Source:** lesson notes (Perpendicular Superposition - Case 1)
- **Front:** When two perpendicular SHMs have equal frequencies ($\omega_1 = \omega_2$) and a phase difference $\theta = 0$ or $\theta = \pi$, what is the geometric path traced by the particle?
- **Hint:** Eliminate time $t$ from $x = A\sin(\omega t)$ and $y = B\sin(\omega t + \theta)$.
- **Solution:** **Answer:** 
1. **Path:** A straight line passing through the origin.
2. **Equation:** $y = \frac{B}{A}x$ (for $\theta = 0$) or $y = -\frac{B}{A}x$ (for $\theta = \pi$).
3. The particle executes simple harmonic motion along this straight line.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [lissajous, ellipse, circle]
- **Source:** lesson notes (Perpendicular Superposition - Case 2)
- **Front:** What curve is traced by a particle undergoing two perpendicular SHMs of the same frequency ($\omega_1 = \omega_2$) when the phase difference is $\theta = \frac{\pi}{2}$? Under what condition does this curve become a circle?
- **Hint:** Use $\sin^2(\omega t) + \cos^2(\omega t) = 1$.
- **Solution:** **Answer:** 
1. **Curve:** An upright ellipse given by $\frac{x^2}{A^2} + \frac{y^2}{B^2} = 1$.
2. **Circle Condition:** When the amplitudes are equal ($A = B$), the equation simplifies to $x^2 + y^2 = A^2$, which is a circle of radius $A$.

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [lissajous, frequency-ratio, multi-loop]
- **Source:** lesson notes (Perpendicular Superposition - Unequal Frequencies)
- **Front:** What type of Lissajous figure is produced when two perpendicular SHMs have a frequency ratio of $\omega_y = 2\omega_x$?
- **Hint:** Think of the number 8 shape.
- **Solution:** **Answer:** A **figure-eight curve** (or double-loop Lissajous pattern), where the vertical oscillation completes two full cycles for every single horizontal cycle.

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [phasors, algebra, derivation]
- **Source:** lesson notes (Worked Example 2)
- **Front:** Show that the displacement $x = A\left(\sin(\omega t) - \sqrt{3}\cos(\omega t)\right)$ represents an SHM, and find its resultant amplitude.
- **Hint:** Multiply and divide by $2$, then use the sine subtraction formula $\sin(P - Q)$.
- **Solution:** **Answer:** 
1. Rewrite as $x = 2A\left(\frac{1}{2}\sin(\omega t) - \frac{\sqrt{3}}{2}\cos(\omega t)\right)$.
2. Substitute $\cos(\frac{\pi}{3}) = \frac{1}{2}$ and $\sin(\frac{\pi}{3}) = \frac{\sqrt{3}}{2}$: $x = 2A\left(\sin(\omega t)\cos\frac{\pi}{3} - \cos(\omega t)\sin\frac{\pi}{3}\right)$.
3. Apply trig identity: $x = 2A\sin\left(\omega t - \frac{\pi}{3}\right)$, which is an SHM with amplitude $2A$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [collinear, perpendicular, contrast]
- **Source:** lesson notes (Summary & Traps)
- **Front:** Compare the resultant amplitude of two SHMs of amplitudes $A$ and $B$ (same frequency, in-phase $\theta = 0$) when combined **collinearly** versus **perpendicularly**.
- **Hint:** Collinear adds displacements along one line; perpendicular forms a 2D vector/line.
- **Solution:** **Answer:** 
1. **Collinear ($\theta = 0$):** Resultant amplitude is scalar sum $A + B$.
2. **Perpendicular ($\theta = 0$):** Traces a straight line $y = \frac{B}{A}x$ with resultant amplitude $\sqrt{A^2 + B^2}$ (vector hypotenuse).

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [frequencies, shm, classification]
- **Source:** lesson notes (Collinear Superposition & Quick Check 2)
- **Front:** Why does $x = 4\sin(\omega t) + 5\sin(3\omega t)$ fail to be Simple Harmonic Motion even though every term is a sine function?
- **Hint:** Check the acceleration condition $a = -\omega^2 x$.
- **Solution:** **Answer:** 
1. The component frequencies ($\omega$ and $3\omega$) are different.
2. The acceleration is $a = -4\omega^2\sin(\omega t) - 45\omega^2\sin(3\omega t)$, which cannot be factored into the form $a = -\Omega^2 x_{\text{res}}$. Thus it is periodic but not SHM.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trigonometry, phase-difference, common-mistakes]
- **Source:** lesson notes (Common Mistakes and JEE Traps)
- **Front:** A student claims that the phase difference between $x_1 = 3\sin(\omega t)$ and $x_2 = 4\cos(\omega t)$ is $\theta = 0$ because both have no explicit phase angle. Explain why this is incorrect and find the correct phase difference.
- **Hint:** Both functions must be expressed in the same trigonometric form (both sine or both cosine) with positive amplitudes.
- **Solution:** **Answer:** 
1. **Error:** Comparing sine and cosine directly as if they are in phase.
2. **Correction:** Rewrite $x_2$ as a sine function: $x_2 = 4\sin\left(\omega t + \frac{\pi}{2}\right)$.
3. The true phase difference is $\theta = \frac{\pi}{2} - 0 = \frac{\pi}{2}$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [superposition, misconception, jee-traps]
- **Source:** lesson notes (Common Mistakes and JEE Traps)
- **Front:** True or False: The superposition of any two periodic motions is always another Simple Harmonic Motion. Justify your answer.
- **Hint:** Think about Fourier's theorem or sums of different frequencies.
- **Solution:** **Answer:** 
**False.** The sum of two periodic motions (or even two SHMs) is periodic only if the ratio of their frequencies is a rational number, and it is **not** SHM unless they are collinear and share the exact same angular frequency $\omega$.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, quiz-rephrase, amplitude]
- **Source:** lesson notes (Quick Check 1)
- **Front:** Two collinear SHMs are given by $x_1 = 6\sin(\omega t)$ and $x_2 = 8\cos(\omega t)$. What is the exact resultant amplitude of the combined motion?
- **Hint:** Convert $x_2$ to sine form and find the phase angle between them.
- **Solution:** **Answer:** 
1. Convert $x_2 = 8\sin\left(\omega t + \frac{\pi}{2}\right)$, so phase difference $\theta = \frac{\pi}{2}$.
2. Apply amplitude formula: $A_{\text{net}} = \sqrt{6^2 + 8^2 + 2(6)(8)\cos\frac{\pi}{2}}$.
3. Since $\cos\frac{\pi}{2} = 0$, $A_{\text{net}} = \sqrt{36 + 64} = \sqrt{100} = 10$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice, quiz-rephrase, lissajous]
- **Source:** lesson notes (Perpendicular Superposition - Case 2 & Quick Check 3)
- **Front:** A particle experiences two perpendicular SHMs: $x = 5\sin(\omega t)$ and $y = 5\sin\left(\omega t + \frac{\pi}{2}\right)$. What specific geometric shape does its trajectory form, and what is its characteristic dimension?
- **Hint:** Equal amplitudes and a $\pi/2$ phase shift.
- **Solution:** **Answer:** 
1. Since $\omega_1 = \omega_2$, $\theta = \frac{\pi}{2}$, and amplitudes are equal ($A = B = 5$), the equation is $x^2 + y^2 = 5^2$.
2. **Shape:** A circle.
3. **Dimension:** Radius $R = 5$.
