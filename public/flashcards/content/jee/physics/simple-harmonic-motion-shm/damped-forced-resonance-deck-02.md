---
deckId: "jee-physics-simple-harmonic-motion-shm-damped-forced-resonance-deck-02"
lessonId: "jee-physics-simple-harmonic-motion-shm-damped-forced-resonance"
title: "Damped Oscillations, Forced Oscillations, and Resonance - Deck 2"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Forced oscillations, steady-state response, resonance conditions, sharpness, and power transfer."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [forced-oscillations, driving-force, basics]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is a forced (or driven) oscillation, and why is an external periodic force necessary?
**Hint:** Think about what happens to free damped oscillations over time without external energy input.
**Solution:**
**Answer:** A forced oscillation is an oscillation maintained by an external periodic driving force. An external force is necessary because damping continuously drains mechanical energy from the system, which must be replenished to prevent the oscillations from dying out.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [forced-oscillations, differential-equation, equations]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Write down the differential equation of motion for a damped spring-block oscillator subjected to an external driving force $F(t) = F_0 \cos(\omega_d t + \phi')$.
**Hint:** Include inertia ($ma$), damping ($bv$), spring restoring force ($kx$), and the driving force.
**Solution:**
**Answer:** The differential equation is:
$$m\frac{d^2x}{dt^2} + b\frac{dx}{dt} + kx = F_0 \cos(\omega_d t + \phi') + mg$$
or shifting equilibrium to eliminate gravity:
$$m\frac{d^2x}{dt^2} + b\frac{dx}{dt} + kx = F_0 \cos(\omega_d t + \phi')$$

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [steady-state, forced-oscillations, concepts]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** At what frequency does a forced oscillator vibrate in the steady-state condition after transient terms have died out?
**Hint:** Compare the natural frequency $\omega_0$ and the driving frequency $\omega_d$.
**Solution:**
**Answer:** In the steady-state condition, the oscillator always vibrates at the **driving frequency $\omega_d$** of the external periodic force, regardless of its own natural angular frequency $\omega_0$.

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [amplitude, forced-oscillations, formulas]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is the general formula for the steady-state amplitude $A$ of a forced oscillator driven at frequency $\omega_d$?
**Hint:** The denominator involves square root of $(\omega_d^2 - \omega_0^2)^2$ plus a damping rate term.
**Solution:**
**Answer:** The steady-state amplitude is:
$$A = \frac{F_0 / m}{\sqrt{(\omega_d^2 - \omega_0^2)^2 + \left(\dfrac{b\omega_d}{m}\right)^2}}$$
where $F_0$ is the driving force amplitude, $b$ is the damping coefficient, and $\omega_0 = \sqrt{k/m}$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [forced-oscillations, small-damping, formulas]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What does the forced oscillation amplitude formula simplify to under the small-damping approximation ($b \to 0$ and $\omega_d \neq \omega_0$)?
**Hint:** Drop the damping term $\left(\frac{b\omega_d}{m}\right)^2$ from the denominator.
**Solution:**
**Answer:** For very small damping and $\omega_d \neq \omega_0$, the amplitude simplifies to:
$$A \approx \frac{F_0}{m(\omega_0^2 - \omega_d^2)}$$

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [resonance, definition, concepts]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is **resonance**, and under what condition does it occur in a forced oscillator?
**Hint:** Look at the frequency matching condition between the driving force and the oscillator.
**Solution:**
**Answer:** Resonance is the phenomenon where a forced oscillator responds with maximum amplitude and energy transfer. It occurs when the driving angular frequency matches the natural angular frequency of the system:
$$\omega_d = \omega_0$$

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [resonance-amplitude, formulas, math]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is the maximum steady-state amplitude $A_{\max}$ at resonance ($\omega_d = \omega_0$)?
**Hint:** Substitute $\omega_d = \omega_0$ into the general forced amplitude formula.
**Solution:**
**Answer:** At resonance ($\omega_d = \omega_0$), the $(\omega_d^2 - \omega_0^2)^2$ term vanishes, yielding:
$$A_{\max} = \frac{F_0 / m}{b\omega_0 / m} = \frac{F_0}{b\omega_0}$$
This shows that maximum amplitude is inversely proportional to the damping coefficient $b$.

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [resonance-curves, amplitude, visualization]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** How does the amount of damping ($b$) affect the height and sharpness of the resonance peak in an amplitude versus driving frequency graph?
**Hint:** Think of weak damping vs strong damping curves.
**Solution:**
**Answer:** The **weaker the damping** (smaller $b$), the **taller and sharper** the resonance peak at $\omega_d = \omega_0$. Higher damping broadens the peak and significantly lowers the maximum resonance amplitude.

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [power-transfer, resonance, physics]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is the phase relationship between the external driving force and the velocity of the oscillating body at resonance?
**Hint:** Think about instantaneous power $P = Fv$ and when power transfer is maximized.
**Solution:**
**Answer:** At resonance ($\omega_d = \omega_0$), the applied driving force is **exactly in phase with the velocity** ($v$) of the oscillator. This ensures that the driving force always pushes in the direction of motion, maximizing power transfer ($P = F_0 v$).

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [applications, resonance, engineering]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Give two real-world examples where resonance can cause structural damage or failure if not properly controlled.
**Hint:** Think of civil engineering structures subjected to periodic forces like wind or seismic activity.
**Solution:**
**Answer:** 
1. **Suspension bridges** driven by periodic wind gusts (e.g., vortex shedding matching the bridge's torsional natural frequency).
2. **Buildings during earthquakes**, where seismic waves match the building's natural sway frequency, causing destructive resonant oscillations.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [applications, electronics, resonance]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** How is resonance utilized in radio and telecommunication tuning circuits?
**Hint:** Think about selecting a single frequency signal out of many broadcasted signals.
**Solution:**
**Answer:** Tuning circuits use electrical resonance (in $LCR$ circuits) to selectively amplify a weak signal at a specific desired broadcast frequency $\omega_0$ while rejecting all other unwanted frequencies.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, forced-oscillations, calculations]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** A particle of mass $m = 2\text{ kg}$ has a natural frequency $\omega_0 = 10\text{ rad/s}$. If a driving force $F_0 = 20\text{ N}$ acts at frequency $\omega_d = 6\text{ rad/s}$ with negligible damping, estimate its steady-state amplitude.
**Hint:** Use the small-damping approximate formula $A \approx \frac{F_0}{m(\omega_0^2 - \omega_d^2)}$.
**Solution:**
**Answer:**
1. Formula: $A \approx \frac{F_0}{m(\omega_0^2 - \omega_d^2)}$
2. Substitute values: $m = 2$, $F_0 = 20$, $\omega_0 = 10$, $\omega_d = 6$.
3. $A \approx \frac{20}{2(10^2 - 6^2)} = \frac{10}{100 - 36} = \frac{10}{64} = \frac{5}{32}\text{ m} \approx 0.156\text{ m}$.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [frequency-shift, damped-vs-natural, math]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Compare the natural angular frequency $\omega_0$, the underdamped frequency $\omega$, and the resonance frequency for maximum amplitude in a forced oscillator.
**Hint:** Are resonance frequency and underdamped frequency identical?
**Solution:**
**Answer:** 
1. Natural frequency: $\omega_0 = \sqrt{k/m}$.
2. Damped free oscillation frequency: $\omega = \sqrt{\omega_0^2 - \lambda^2} < \omega_0$.
3. Resonance frequency for peak amplitude (with small damping): occurs very close to $\omega_0$ (specifically $\omega_{\text{res}} = \sqrt{\omega_0^2 - 2\lambda^2}$, which equals $\omega_0$ as $b \to 0$).

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, frequency-confusion, traps]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** **JEE Trap:** A student claims that a forced oscillator driven at $\omega_d = 8\text{ rad/s}$ vibrates with a mixture of frequencies $\omega_0$ and $\omega_d$ in the steady state. Is this correct?
**Hint:** Think about what happens to transient terms after a long time.
**Solution:**
**Answer:** **Incorrect.** In the transient phase immediately after turning on the force, both natural and driving frequencies appear. However, in the **steady state**, all transient motion dies out due to damping, and the oscillator vibrates **strictly at the driving frequency $\omega_d$**.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, resonance-peak, traps]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** **JEE Trap:** Does increasing the damping coefficient $b$ increase or decrease the maximum amplitude at resonance?
**Hint:** Look at the resonance amplitude formula $A_{\max} = \frac{F_0}{b\omega_0}$.
**Solution:**
**Answer:** **Decreases.** Since $A_{\max} = \frac{F_0}{b\omega_0}$, maximum amplitude is inversely proportional to $b$. Increasing damping flattens and lowers the resonance peak.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [energy-balance, forced-oscillations, concepts]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What energy condition is satisfied when a forced oscillator reaches its steady-state amplitude?
**Hint:** Compare the energy supplied per cycle by the external force versus energy dissipated by damping.
**Solution:**
**Answer:** In the steady state, the energy supplied per cycle by the external driving force exactly equals the energy dissipated per cycle by viscous damping ($E_{\text{supplied}} = E_{\text{dissipated}}$), keeping total mechanical energy constant.

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [summary-table, forced-amplitude, formulas]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** Summarize the dependence of forced steady-state amplitude $A$ on driving force amplitude $F_0$, mass $m$, and damping coefficient $b$.
**Hint:** Review the terms in numerator and denominator of the forced amplitude formula.
**Solution:**
**Answer:** 
- Directly proportional to driving force amplitude ($A \propto F_0$).
- Inversely proportional to mass ($A \propto 1/m$).
- Controlled in denominator by frequency mismatch $(\omega_d^2 - \omega_0^2)^2$ and damping loss $(b\omega_d/m)^2$.

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [free-vs-forced, comparison, concepts]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What is the fundamental difference between free oscillations (damped or undamped) and forced oscillations regarding frequency?
**Hint:** What determines the oscillation frequency in each case?
**Solution:**
**Answer:** 
- **Free oscillations** vibrate at the system's own natural frequency ($\omega_0$ or $\omega$).
- **Forced oscillations** (in steady state) vibrate at the **external driving frequency $\omega_d$**, set by the driving source.

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [sharpness-of-resonance, quality-factor, concepts]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.md

**Front:** What physical parameter determines the "sharpness" of resonance in a driven harmonic oscillator?
**Hint:** Relate sharpness to energy losses per cycle or damping magnitude $b$.
**Solution:**
**Answer:** The sharpness of resonance is determined by the **damping coefficient $b$** (often quantified by the Quality factor $Q$). Lower damping yields a narrower, sharper resonance peak, meaning the amplitude drops off very rapidly when $\omega_d$ deviates slightly from $\omega_0$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, resonance, mcq]
- **Source:** public/openlearn/content/jee/physics/simple-harmonic-motion-shm/damped-forced-resonance.quiz.json

**Front:** In steady-state forced oscillations, both amplitude and mechanical energy reach their maximum values at resonance. What frequency condition defines this state?
**Hint:** Match the driving frequency to the intrinsic frequency of the spring-mass system.
**Solution:**
**Answer:** Resonance occurs when the driving angular frequency equals the natural angular frequency ($\omega_d = \omega_0$). At this point, power transfer from the driving force to the oscillator is maximized.
