---
deckId: "jee-physics-simple-harmonic-motion-shm-shm-energy-deck-01"
lessonId: "jee-physics-simple-harmonic-motion-shm-shm-energy"
title: "Potential Kinetic Total and Average Energy in SHM"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Comprehensive flashcards covering potential energy, kinetic energy, total mechanical energy, graphs, and time vs position averages in SHM."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [potential-energy, conservative-force, shm]
- **Source:** lesson-notes

**Front:** Why is the restoring force $F = -kx$ in simple harmonic motion classified as a conservative force?

**Hint:** Think about whether the work done by this force depends on the path taken or only on the initial and final positions.

**Solution:**
**Answer:** A force is conservative if the work done by it around any closed loop is zero and depends only on position. Since $F = -kx$ depends solely on the coordinate $x$ and can be derived from a position-dependent potential energy function $U(x)$, it is conservative.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [potential-energy, baseline, equilibrium]
- **Source:** lesson-notes

**Front:** What physical quantity does $U_0$ represent in the general potential energy expression $U(x) = \frac{1}{2}kx^2 + U_0$?

**Hint:** Consider what $x = 0$ corresponds to in an oscillator.

**Solution:**
**Answer:** $U_0$ represents the potential energy stored at the equilibrium (mean) position where $x = 0$. In most standard textbook problems, $U_0$ is chosen to be $0$, but if a baseline potential exists, it must be included in the total energy.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [potential-energy, turning-points, extremes]
- **Source:** lesson-notes

**Front:** At what specific points in an oscillator's trajectory does its potential energy reach its absolute maximum value?

**Hint:** Look at where the displacement $x$ is largest in magnitude.

**Solution:**
**Answer:** Potential energy reaches its maximum value $U_{\max} = \frac{1}{2}kA^2 + U_0$ at the extreme positions (turning points) where $x = \pm A$, because the displacement squared $x^2$ is maximized there.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [potential-energy, formula, displacement]
- **Source:** lesson-notes

**Front:** Write the standard formula for potential energy as a function of displacement $x$ for a particle executing SHM (assuming $U_0 = 0$).

**Hint:** Integrate the restoring force $F = kx$ from $0$ to $x$.

**Solution:**
**Answer:** $U(x) = \frac{1}{2}kx^2 = \frac{1}{2}m\omega^2 x^2$, where $k$ is the force constant, $m$ is mass, and $\omega$ is the angular frequency.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [potential-energy, time-dependence, shm]
- **Source:** lesson-notes

**Front:** Express the potential energy of a simple harmonic oscillator as a function of time $t$, given initial phase $\phi = 0$ and $U_0 = 0$.

**Hint:** Substitute the displacement-time relation $x = A\sin(\omega t)$ into the position potential energy formula.

**Solution:**
**Answer:** $U(t) = \frac{1}{2}kA^2 \sin^2(\omega t) = \frac{1}{2}m\omega^2 A^2 \sin^2(\omega t)$, showing that potential energy oscillates with frequency $2\omega$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetic-energy, formula, displacement]
- **Source:** lesson-notes

**Front:** What is the formula for the kinetic energy $K(x)$ of an oscillator in terms of displacement $x$, mass $m$, and angular frequency $\omega$?

**Hint:** Use the velocity formula $v = \omega\sqrt{A^2 - x^2}$ in $K = \frac{1}{2}mv^2$.

**Solution:**
**Answer:** $K(x) = \frac{1}{2}m\omega^2(A^2 - x^2) = \frac{1}{2}k(A^2 - x^2)$, which is maximum at the mean position ($x = 0$) and zero at the extremes ($x = \pm A$).

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [total-energy, mechanical-energy, conservation]
- **Source:** lesson-notes

**Front:** Write the expression for the total mechanical energy $E$ of an undamped simple harmonic oscillator in terms of force constant $k$ and amplitude $A$.

**Hint:** Add potential energy at maximum displacement to kinetic energy at maximum displacement.

**Solution:**
**Answer:** $E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2$, which remains strictly constant throughout the entire oscillation cycle (assuming $U_0 = 0$).

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [potential-energy, calculus, work-done]
- **Source:** lesson-notes

**Front:** Outline the work-energy steps used to derive the potential energy formula $U(x) = \frac{1}{2}kx^2$ from the restoring force $F = -kx$.

**Hint:** Integrate $dW = -F\,dx$ from $0$ to $x$.

**Solution:**
**Answer:** 
1. External work to displace by $dx$ is $dW = -F\,dx = kx\,dx$.
2. Integrate from $x = 0$ to $x$: $\int dU = \int_0^x kx\,dx$.
3. Resulting in $U(x) - U_0 = \frac{1}{2}kx^2$, giving $U(x) = \frac{1}{2}kx^2$ for $U_0 = 0$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [total-energy, conservation, time-independence]
- **Source:** lesson-notes

**Front:** Show algebraically how adding $U(t)$ and $K(t)$ proves that total mechanical energy $E$ is independent of time $t$.

**Hint:** Use the trigonometric identity $\sin^2\theta + \cos^2\theta = 1$.

**Solution:**
**Answer:**
1. $E = U(t) + K(t) = \frac{1}{2}m\omega^2 A^2 \sin^2(\omega t) + \frac{1}{2}m\omega^2 A^2 \cos^2(\omega t)$.
2. Factor out $\frac{1}{2}m\omega^2 A^2$: $E = \frac{1}{2}m\omega^2 A^2 [\sin^2(\omega t) + \cos^2(\omega t)]$.
3. Since $\sin^2\theta + \cos^2\theta = 1$, $E = \frac{1}{2}m\omega^2 A^2 = \text{constant}$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [amplitude, energy, proportionality]
- **Source:** lesson-notes

**Front:** If the amplitude of a simple harmonic oscillator is doubled while its mass and frequency remain unchanged, by what factor does its total mechanical energy change?

**Hint:** Examine how $E$ depends on $A$ in the formula $E = \frac{1}{2}kA^2$.

**Solution:**
**Answer:** Total energy is proportional to the square of the amplitude ($E \propto A^2$). Doubling the amplitude ($2A$) increases the total mechanical energy by a factor of $2^2 = 4$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [displacement, energy-ratio, problem-solving]
- **Source:** lesson-notes

**Front:** At what displacement $x$ in terms of amplitude $A$ is the kinetic energy of a simple harmonic oscillator exactly equal to its potential energy (with $U_0 = 0$)?

**Hint:** Set $\frac{1}{2}k(A^2 - x^2) = \frac{1}{2}kx^2$ and solve for $x$.

**Solution:**
**Answer:** Setting $K = U$ gives $A^2 - x^2 = x^2 \implies 2x^2 = A^2$, which yields $x = \pm \frac{A}{\sqrt{2}}$ (approx. $\pm 0.707A$).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [potential-energy, total-energy, calculation]
- **Source:** lesson-notes

**Front:** A particle in SHM has a potential energy of $2.5\text{ J}$ when its displacement is $x = A/2$ (with $U_0 = 0$). What is its total mechanical energy?

**Hint:** Note that $U(A/2) = \frac{1}{4}(\frac{1}{2}kA^2)$.

**Solution:**
**Answer:** 
1. $U(A/2) = \frac{1}{2}k(A/2)^2 = \frac{1}{4}(\frac{1}{2}kA^2) = \frac{1}{4}E$.
2. Since $U = 2.5\text{ J}$, the total energy $E = 4 \times 2.5\text{ J} = 10\text{ J}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [frequency, oscillation, kinetic-potential]
- **Source:** lesson-notes

**Front:** If a particle executes SHM with frequency $f$, what is the frequency of oscillation of its kinetic energy and potential energy?

**Hint:** Check whether $K \propto \cos^2(\omega t)$ completes one or two cycles per period $T$.

**Solution:**
**Answer:** Both kinetic energy and potential energy oscillate with frequency $2f$ (and period $T/2$), because $\sin^2(\omega t)$ and $\cos^2(\omega t)$ complete two full cycles in the time $T$ it takes displacement to complete one cycle.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [averages, time-average, position-average]
- **Source:** lesson-notes

**Front:** Why do the time-averaged kinetic and potential energies differ from their position-averaged counterparts over one cycle in SHM?

**Hint:** Consider whether the particle spends equal time at all positions during its motion.

**Solution:**
**Answer:** The particle moves slower near the turning points ($x = \pm A$) and faster near the mean position ($x = 0$), spending more time where potential energy is high and less time where kinetic energy is high, resulting in different weighting for time vs position averages.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, baseline, potential-energy]
- **Source:** lesson-notes

**Front:** What is the most common error when calculating total mechanical energy for a system where potential energy at the mean position is non-zero ($U_0 \neq 0$)?

**Hint:** Do not blindly assume $E = \frac{1}{2}kA^2$.

**Solution:**
**Answer:** Assuming $E = \frac{1}{2}kA^2$ ignoring $U_0$. When $U_0 \neq 0$, the correct total mechanical energy is $E = \frac{1}{2}kA^2 + U_0$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, frequency, energy-oscillation]
- **Source:** lesson-notes

**Front:** Why is it incorrect to state that kinetic energy oscillates at the same frequency $f$ as displacement $x$?

**Hint:** Look at the squared trigonometric term in $K(t) = \frac{1}{2}m\omega^2 A^2 \cos^2(\omega t)$.

**Solution:**
**Answer:** Because $K(t)$ depends on $\cos^2(\omega t)$, which reaches its maximum twice per cycle (at both $x = 0$ crossings), making the energy oscillation frequency $2f$, not $f$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, potential-energy, parabola]
- **Source:** lesson-notes

**Front:** Describe the geometric shape of the potential energy curve $U(x) = \frac{1}{2}kx^2$ when plotted against displacement $x$.

**Hint:** Notice the quadratic $x^2$ dependence with positive coefficient.

**Solution:**
**Answer:** It is an upward-opening parabola centered at the equilibrium position $x = 0$, having a flat zero-slope minimum at $x = 0$ and rising symmetrically to $\frac{1}{2}kA^2$ at $x = \pm A$.
- **Asset:** assets/shm-potential-parabola.webp

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, energy-vs-time, intersection]
- **Source:** lesson-notes

**Front:** In an energy versus time graph for SHM (starting at $x = 0$), at what fraction of the time period $T$ do the kinetic energy and potential energy curves intersect?

**Hint:** Recall when $K = U$, which corresponds to phase $\omega t = \pi/4$.

**Solution:**
**Answer:** They intersect at $t = T/8$ (where $\omega t = \pi/4$), at which instant $K = U = E/2$.
- **Asset:** assets/shm-energy-vs-time.webp

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, position-averages, shm-energy]
- **Source:** lesson-notes

**Front:** For a particle in SHM with $U_0 = 0$, what is the ratio of the position-averaged kinetic energy $\langle KE \rangle_x$ to the position-averaged potential energy $\langle PE \rangle_x$ between $-A$ and $+A$?

**Hint:** Recall that $\langle KE \rangle_x = \frac{1}{3}kA^2$ and $\langle PE \rangle_x = \frac{1}{6}kA^2$.

**Solution:**
**Answer:** 
1. $\langle KE \rangle_x = \frac{1}{3}kA^2$ and $\langle PE \rangle_x = \frac{1}{6}kA^2$.
2. The ratio is $\frac{1/3}{1/6} = 2 : 1$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, potential-well, angular-frequency]
- **Source:** lesson-notes

**Front:** A particle of mass $0.1\text{ kg}$ has potential energy $U(x) = 5x(x - 4)\text{ J}$. What is its angular frequency $\omega$ of small oscillations?

**Hint:** Expand $U(x)$, find $F = -dU/dx$, identify force constant $k$, and use $\omega = \sqrt{k/m}$.

**Solution:**
**Answer:**
1. $U(x) = 5x^2 - 20x \implies F = -\frac{dU}{dx} = -10(x - 2)$.
2. Force constant $k = 10\text{ N/m}$.
3. $\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{10}{0.1}} = 10\text{ s}^{-1}$.
