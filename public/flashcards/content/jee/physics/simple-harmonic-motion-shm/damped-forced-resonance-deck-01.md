---
deckId: "jee-physics-simple-harmonic-motion-shm-damped-forced-resonance-deck-01"
lessonId: "jee-physics-simple-harmonic-motion-shm-damped-forced-resonance"
title: "Damped Oscillations, Forced Oscillations, and Resonance - Deck 1"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Core definitions, damping force equations, oscillation regimes, and amplitude decay formulas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [damped-oscillations, damping-force, basics]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is a damped oscillation, and why does a real-world oscillator eventually come to rest?
**Hint:** Think about the continuous interaction between the moving mass and its surrounding medium, and what happens to mechanical energy.
**Solution:**
**Answer:** A damped oscillation is a vibration whose amplitude and mechanical energy gradually decrease over time. Real-world oscillators come to rest because resistive forces like air drag and friction continuously dissipate mechanical energy into heat.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [damping-force, math, definitions]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is the mathematical expression for the viscous damping force acting on a moving object at low speeds?
**Hint:** The resistive force is directly proportional to velocity and acts in the opposite direction.
**Solution:**
**Answer:** The damping force is given by:
$$F_d = -bv$$
where $b$ is the positive damping constant and $v$ is the velocity of the oscillating object.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [differential-equation, damped-oscillations, equations]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Write down the second-order linear differential equation of motion for a vertical spring-block damped oscillator.
**Hint:** Apply Newton's second law considering gravity, spring restoring force, and viscous damping force.
**Solution:**
**Answer:** The differential equation of motion is:
$$m\frac{d^2x}{dt^2} + b\frac{dx}{dt} + kx = mg$$
or in homogeneous form without gravity by shifting the equilibrium coordinate:
$$m\frac{d^2x}{dt^2} + b\frac{dx}{dt} + kx = 0$$

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [angular-frequency, damping-constant, math]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Define the damping decay constant $\lambda$ and natural angular frequency $\omega_0$, and give the formula for the angular frequency $\omega$ of an underdamped oscillator.
**Hint:** Express $\lambda$ in terms of $b$ and $m$, and $\omega_0$ in terms of $k$ and $m$.
**Solution:**
**Answer:** 
1. Damping constant: $\lambda = \dfrac{b}{2m}$
2. Natural angular frequency: $\omega_0 = \sqrt{\dfrac{k}{m}}$
3. Damped angular frequency:
$$\omega = \sqrt{\omega_0^2 - \lambda^2} = \sqrt{\frac{k}{m} - \frac{b^2}{4m^2}}$$

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [time-period, damped-oscillations, formulas]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is the formula for the time period $T$ of an underdamped oscillator, and how does it compare to the natural time period $T_0$?
**Hint:** Use the relation between time period and angular frequency $\omega$.
**Solution:**
**Answer:** The damped time period is:
$$T = \frac{2\pi}{\omega} = \frac{2\pi}{\sqrt{\omega_0^2 - \lambda^2}}$$
Since $\sqrt{\omega_0^2 - \lambda^2} < \omega_0$, the damped time period is strictly greater than the natural time period ($T > T_0$).

## Card 6
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [time-period, damping, concepts]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Does the time period of a damped oscillator change as its amplitude decays over time? Explain.
**Hint:** Look at the parameters $k$, $m$, and $b$ in the formula for $T$.
**Solution:**
**Answer:** No. The time period $T = \frac{2\pi}{\sqrt{\omega_0^2 - \lambda^2}}$ depends only on mass $m$, spring constant $k$, and damping coefficient $b$, none of which change as the amplitude decays. Thus, the time period remains constant with time.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [amplitude-decay, exponential, formulas]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** How does the amplitude $A(t)$ of an underdamped oscillator vary with time? Write the equation.
**Hint:** It involves an initial amplitude $A_0$, an exponential decay factor, and the damping decay constant $\lambda$.
**Solution:**
**Answer:** The amplitude decay envelope is given by:
$$A(t) = A_0 e^{-\lambda t} = A_0 e^{-\frac{b}{2m}t}$$
where $A_0$ is the initial amplitude at $t = 0$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mechanical-energy, energy-decay, formulas]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Write the equation for the time-dependent mechanical energy $E(t)$ of a weakly damped harmonic oscillator.
**Hint:** Mechanical energy is proportional to the square of the amplitude ($E \propto A^2$).
**Solution:**
**Answer:** Since $E = \frac{1}{2}kA^2$ and $A(t) = A_0 e^{-\lambda t}$, the mechanical energy decays as:
$$E(t) = \frac{1}{2}k A_0^2 e^{-2\lambda t} = E_0 e^{-2\lambda t}$$
where $E_0 = \frac{1}{2}kA_0^2$ is the initial energy and the energy decay constant is $2\lambda$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [half-time, half-life, amplitude]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Derive the formula for the amplitude half-time $t_h$ (the time required for the amplitude to drop to half its initial value).
**Hint:** Set $A(t_h) = \frac{A_0}{2}$ in the amplitude decay equation and solve for $t_h$.
**Solution:**
**Answer:**
1. Substitute into decay equation: $\frac{A_0}{2} = A_0 e^{-\lambda t_h}$
2. Take reciprocal: $e^{\lambda t_h} = 2$
3. Take natural logarithm: $\lambda t_h = \ln(2)$
4. Result: $t_h = \frac{\ln(2)}{\lambda} = \frac{0.693}{\lambda}$

## Card 10
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [half-time, energy-vs-amplitude, traps]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** How does the half-time of mechanical energy compare to the half-time of amplitude in a damped oscillator?
**Hint:** Compare the decay exponents in $A(t) \propto e^{-\lambda t}$ and $E(t) \propto e^{-2\lambda t}$.
**Solution:**
**Answer:** Energy decays at rate $2\lambda$ while amplitude decays at rate $\lambda$. Therefore, the mechanical energy half-time is exactly half of the amplitude half-time:
$$t_{1/2,\text{ energy}} = \frac{t_h}{2} = \frac{\ln(2)}{2\lambda}$$

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [damping-regimes, underdamped, definitions]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What defines an **underdamped** oscillation regime in terms of $\lambda$ and $\omega_0$ (or $b^2$ and $4mk$)?
**Hint:** Compare the damping decay constant to the natural angular frequency.
**Solution:**
**Answer:** An underdamped system occurs when the damping is relatively weak, such that:
$$\lambda < \omega_0 \quad (\text{or } b^2 < 4mk)$$
In this regime, the system oscillates with a progressively decreasing amplitude.

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [damping-regimes, critically-damped, definitions]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is a **critically damped** oscillator, and what is its primary physical significance?
**Hint:** Look at the condition $\lambda = \omega_0$ and how fast the system returns to rest.
**Solution:**
**Answer:** A critically damped oscillator satisfies $\lambda = \omega_0$ ($b^2 = 4mk$). Its physical significance is that it returns the system to equilibrium in the **shortest possible time without oscillating** (fastest non-oscillatory return).

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [damping-regimes, overdamped, definitions]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What characterizes an **overdamped** oscillator, and does it oscillate?
**Hint:** Consider the condition $\lambda > \omega_0$ and what happens to the expression $\omega = \sqrt{\omega_0^2 - \lambda^2}$.
**Solution:**
**Answer:** An overdamped system satisfies $\lambda > \omega_0$ ($b^2 > 4mk$). Here $\omega$ becomes imaginary, meaning the system **does not oscillate at all**; it returns sluggishly and exponentially to equilibrium.

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [damping-regimes, flowchart, visualization]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Describe how damping regimes are classified based on the comparison between $b^2$ and $4mk$.
**Hint:** Consider three cases: $b^2 = 0$, $0 < b^2 < 4mk$, $b^2 = 4mk$, and $b^2 > 4mk$.
**Solution:**
**Answer:**
1. $b^2 = 0$: Undamped (constant amplitude).
2. $b^2 < 4mk$: Underdamped (oscillates with decaying amplitude).
3. $b^2 = 4mk$: Critically damped (fastest non-oscillatory return).
4. $b^2 > 4mk$: Overdamped (slow exponential return without oscillation).

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [damped-oscillations, problems, calculations]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** A damped oscillator's amplitude is reduced to $\frac{1}{3}$ of its initial value after $100$ oscillations. What fraction of the initial amplitude remains after $200$ oscillations?
**Hint:** Use the exponential property $A(2t) = [A(t)]^2 / A_0$ or work with decay factors.
**Solution:**
**Answer:**
1. After $100$ oscillations ($t = 100T$), $e^{-100\lambda T} = \frac{1}{3}$.
2. After $200$ oscillations ($t = 200T$), amplitude is $A_0 (e^{-100\lambda T})^2$.
3. Substituting gives $A_0 \left(\frac{1}{3}\right)^2 = \frac{A_0}{9}$.
**Answer:** $\frac{1}{9}$ of the initial value.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, energy-half-life, traps]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** **JEE Trap:** A student assumes that if the amplitude half-life of a damped oscillator is $10\text{ s}$, the mechanical energy half-life is also $10\text{ s}$. Is this correct? Why or why not?
**Hint:** Remember that mechanical energy depends on $A^2$, doubling the decay rate in the exponent.
**Solution:**
**Answer:** **Incorrect.** Amplitude decays as $e^{-\lambda t}$ (half-life $\frac{\ln 2}{\lambda}$), but mechanical energy decays as $e^{-2\lambda t}$ (half-life $\frac{\ln 2}{2\lambda}$). Thus, the energy half-life is $5\text{ s}$, exactly half of the amplitude half-life.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, time-period, traps]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** **JEE Trap:** Does the time period of a damped pendulum increase continuously as the oscillations die down? Explain.
**Hint:** Check whether the damped time period formula contains time $t$.
**Solution:**
**Answer:** **No.** While damping makes the time period $T$ larger than the vacuum period $T_0$, the formula $T = \frac{2\pi}{\sqrt{\omega_0^2 - \lambda^2}}$ depends only on $m$, $k$, and $b$. It is independent of time and amplitude, so $T$ remains **constant**.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical, damping-constant, calculations]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** If the amplitude of a damped oscillator drops to $0.6 A_0$ at $t = 10\text{ s}$, calculate the damping constant $\lambda$ (given $\ln 3 = 1.1$, $\ln 5 = 1.61$).
**Hint:** Set $e^{-10\lambda} = 0.6 = \frac{3}{5}$ and take natural logarithms on both sides.
**Solution:**
**Answer:**
1. $e^{-10\lambda} = \frac{3}{5}$
2. $-10\lambda = \ln(3) - \ln(5) = 1.1 - 1.61 = -0.51$
3. $\lambda = \frac{0.51}{10} \approx 0.05\text{ s}^{-1}$.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [damping-regimes, comparison, concepts]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Compare the return time to equilibrium for a critically damped system versus an overdamped system with heavy damping.
**Hint:** Which one reaches equilibrium faster without oscillating?
**Solution:**
**Answer:** A critically damped system returns to equilibrium in the **fastest possible time**. An overdamped system has heavier damping ($\lambda > \omega_0$), which causes a more sluggish, slower return to equilibrium without oscillating.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, damped-oscillations, mcq]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.quiz.json

**Front:** A simple pendulum oscillating in a viscous fluid has a time period $T$ compared to its vacuum period $T_0$. Which of the following is true?
**Hint:** Recall how damping affects angular frequency $\omega$ and consequently time period $T$.
**Solution:**
**Answer:** $T > T_0$ and $T$ remains constant with time. Damping reduces angular frequency ($\omega < \omega_0$), which increases the time period ($T > T_0$), and since $m$, $k$, and $b$ are constant, $T$ does not change over time.
