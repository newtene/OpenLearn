---
deckId: "jee-physics-electromagnetic-induction-lc-oscillations-deck-01"
lessonId: "jee-physics-electromagnetic-induction-lc-oscillations"
title: "LC Oscillations: Core Principles, Differential Equation & Energy Conservation"
subject: "Physics"
chapter: "Electromagnetic Induction"
description: "Covers the fundamental physical analogy of LC oscillations, Kirchhoff's loop equation, differential equation of SHM, angular frequency, initial phase, and electromagnetic energy conservation."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [lc-oscillations, basics, electric-energy, magnetic-energy]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
In an ideal LC circuit containing a charged capacitor and an inductor with zero resistance, what fundamental physical process occurs continuously without any external AC source?

**Hint:**
Think about what happens to energy stored in the electric field of the capacitor versus the magnetic field of the inductor over time.

**Solution:**
**Answer:**
1. The capacitor and inductor trade electrical and magnetic energy back and forth continuously.
2. The capacitor's electric field energy converts into the inductor's magnetic field energy via current.
3. This creates undamped electrical oscillations similar to a frictionless mechanical pendulum.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [lc-oscillations, mechanical-analogy, pendulum, energy-conversion]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
In the mechanical pendulum analogy for an LC circuit, what physical quantities correspond directly to the capacitor (storing electric potential energy) and the inductor (storing magnetic energy)?

**Hint:**
Consider gravitational potential energy versus kinetic energy (inertia/motion) in a swinging pendulum.

**Solution:**
**Answer:**
1. The capacitor corresponds to height/position storing potential energy ($U_E = \frac{Q^2}{2C}$).
2. The inductor corresponds to mass/inertia and motion storing kinetic/magnetic energy ($U_B = \frac{1}{2}LI^2$).
3. The charge oscillating back and forth plays the role of the swinging displacement.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [lc-oscillations, initial-conditions, charge, current]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
At $t = 0$, a fully charged capacitor with maximum charge $Q_0$ is connected across a resistanceless inductor $L$. What are the initial values of capacitor charge $Q$ and circuit current $I$ at this exact instant?

**Hint:**
Examine the state right before discharge begins when the switch is just closed.

**Solution:**
**Answer:**
1. At $t = 0$, the capacitor holds maximum charge: $Q(0) = Q_0$.
2. The current has not yet begun to flow: $I(0) = 0$.
3. All the total electromagnetic energy of the system is stored entirely in the electric field between the capacitor plates.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [lc-oscillations, current-definition, charge-rate]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
When a capacitor discharges through an inductor, the charge $Q$ on the initially positive plate decreases as positive charge flows out. Write the exact mathematical relation between current $I$ and the rate of change of charge $\frac{dQ}{dt}$.

**Hint:**
Remember that current is rate of flow of charge, but since $Q$ is decreasing with time, consider the sign convention.

**Solution:**
**Answer:**
1. Current is the rate of flow of charge out of the capacitor plate: $I = -\frac{dQ}{dt}$.
2. The negative sign accounts for the fact that charge $Q$ decreases ($\frac{dQ}{dt} < 0$) as current flows.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [lc-oscillations, kirchhoff-law, loop-rule, differential-equation]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
Apply Kirchhoff's loop rule to a closed resistanceless LC loop containing an inductor $L$ and capacitor $C$ at time $t$, and express the resulting voltage balance equation in terms of $I$ and $Q$.

**Hint:**
The induced back emf across the inductor is $L\frac{dI}{dt}$ and the potential difference across the capacitor is $\frac{Q}{C}$.

**Solution:**
**Answer:**
1. Sum of potential drops around the loop equals zero: $L\frac{dI}{dt} - \frac{Q}{C} = 0$.
2. The inductor opposes current change with back emf $L\frac{dI}{dt}$, balanced by the capacitor voltage $\frac{Q}{C}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [lc-oscillations, differential-equation, shm, derivation]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
Starting from Kirchhoff's loop equation $L\frac{dI}{dt} - \frac{Q}{C} = 0$ and the relation $I = -\frac{dQ}{dt}$, derive the second-order differential equation for LC oscillations: $\frac{d^2Q}{dt^2} + \frac{1}{LC}Q = 0$.

**Hint:**
Substitute $\frac{dI}{dt} = -\frac{d^2Q}{dt^2}$ into the loop equation and rearrange terms.

**Solution:**
**Answer:**
1. Substitute $I = -\frac{dQ}{dt}$, giving $\frac{dI}{dt} = -\frac{d^2Q}{dt^2}$.
2. Insert into $L\frac{dI}{dt} - \frac{Q}{C} = 0$ to get $-L\frac{d^2Q}{dt^2} - \frac{Q}{C} = 0$.
3. Divide by $-L$ and rearrange to obtain $\frac{d^2Q}{dt^2} + \frac{1}{LC}Q = 0$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [lc-oscillations, angular-frequency, formula]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
By comparing the LC differential equation $\frac{d^2Q}{dt^2} + \frac{1}{LC}Q = 0$ with the standard Simple Harmonic Motion (SHM) equation $\frac{d^2Q}{dt^2} + \omega^2 Q = 0$, state the formula for the angular frequency $\omega$.

**Hint:**
Equate the coefficient of $Q$ in the LC equation to $\omega^2$.

**Solution:**
**Answer:**
1. Standard SHM equation: $\frac{d^2Q}{dt^2} + \omega^2 Q = 0$.
2. Matching coefficients gives $\omega^2 = \frac{1}{LC}$.
3. Angular frequency: $\omega = \frac{1}{\sqrt{LC}}$ (in rad/s).

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [lc-oscillations, time-variation, charge, cosine-function]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
Write the general equation for the instantaneous charge $Q(t)$ on the capacitor as a function of time $t$, given that $Q(0) = Q_0$ and angular frequency is $\omega$.

**Hint:**
The solution to $\frac{d^2Q}{dt^2} + \omega^2 Q = 0$ with initial displacement $Q_0$ at $t = 0$ is a cosine wave.

**Solution:**
**Answer:**
1. The solution matching $Q(0) = Q_0$ and $\frac{dQ}{dt}(0) = 0$ is $Q(t) = Q_0 \cos(\omega t)$.
2. Alternatively expressed in sine form: $Q(t) = Q_0 \sin\left(\omega t + \frac{\pi}{2}\right)$.

---

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [lc-oscillations, initial-phase, sine-form]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
When expressing the charge oscillation in the standard sine form $Q(t) = Q_0 \sin(\omega t + \phi)$, what is the exact value of the initial phase angle $\phi$ for a capacitor initially charged to $+Q_0$ at $t = 0$?

**Hint:**
Use the trigonometric identity $\cos(\theta) = \sin\left(\theta + \frac{\pi}{2}\right)$.

**Solution:**
**Answer:**
1. We have $Q(t) = Q_0 \cos(\omega t)$.
2. Converting cosine to sine: $\cos(\omega t) = \sin\left(\omega t + \frac{\pi}{2}\right)$.
3. The initial phase angle is $\phi = \frac{\pi}{2}\text{ rad}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [lc-oscillations, current-derivation, peak-current]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
Starting from $Q(t) = Q_0 \cos(\omega t)$ and $I = -\frac{dQ}{dt}$, derive the instantaneous current $I(t)$ and identify the peak current $I_0$.

**Hint:**
Differentiate $Q_0 \cos(\omega t)$ with respect to time $t$ using the chain rule.

**Solution:**
**Answer:**
1. Differentiate $Q(t)$: $I = -\frac{d}{dt}\left[Q_0 \cos(\omega t)\right] = -Q_0(-\omega \sin(\omega t))$.
2. Resulting current: $I(t) = Q_0 \omega \sin(\omega t) = I_0 \sin(\omega t)$.
3. Peak current amplitude: $I_0 = Q_0 \omega = \frac{Q_0}{\sqrt{LC}}$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [lc-oscillations, phase-difference, charge-current]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
What is the phase difference between charge $Q(t)$ and current $I(t)$ in an LC oscillation, and what does this imply about their maximums?

**Hint:**
Compare $Q = Q_0 \cos(\omega t)$ with $I = I_0 \sin(\omega t)$.

**Solution:**
**Answer:**
1. $Q$ varies as $\cos(\omega t)$ while $I$ varies as $\sin(\omega t)$.
2. The phase difference between charge and current is $\frac{\pi}{2}$ radians ($90^\circ$).
3. When charge is maximum ($Q = \pm Q_0$), current is zero ($I = 0$); when charge is zero, current reaches its peak ($I = \pm I_0$).

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [lc-oscillations, energy-conservation, total-energy]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
Write the formula for the total electromagnetic energy $U(t)$ in a resistanceless LC circuit at any intermediate time $t$ in terms of charge $Q$, current $I$, capacitance $C$, and inductance $L$.

**Hint:**
Sum the electric energy stored in the capacitor and the magnetic energy stored in the inductor.

**Solution:**
**Answer:**
1. Electric energy in capacitor: $U_E = \frac{Q^2}{2C}$.
2. Magnetic energy in inductor: $U_B = \frac{1}{2}LI^2$.
3. Total energy: $U(t) = \frac{Q^2}{2C} + \frac{1}{2}LI^2$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [lc-oscillations, energy-conservation, algebraic-proof]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
Substitute $Q(t) = Q_0 \cos(\omega t)$ and $I(t) = Q_0 \omega \sin(\omega t)$ into the energy equation $U(t) = \frac{Q^2}{2C} + \frac{1}{2}LI^2$, and prove algebraically that $U(t) = \frac{Q_0^2}{2C}$ (constant).

**Hint:**
Use $\omega^2 = \frac{1}{LC}$ and the trigonometric identity $\cos^2(\theta) + \sin^2(\theta) = 1$.

**Solution:**
**Answer:**
1. Substitute $Q$ and $I$: $U(t) = \frac{Q_0^2 \cos^2(\omega t)}{2C} + \frac{1}{2}L (Q_0 \omega \sin(\omega t))^2$.
2. Expand second term using $\omega^2 = \frac{1}{LC}$: $\frac{1}{2}L Q_0^2 \left(\frac{1}{LC}\right) \sin^2(\omega t) = \frac{Q_0^2}{2C}\sin^2(\omega t)$.
3. Factor out $\frac{Q_0^2}{2C}$: $U(t) = \frac{Q_0^2}{2C}[\cos^2(\omega t) + \sin^2(\omega t)] = \frac{Q_0^2}{2C}$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lc-oscillations, numerical, angular-frequency, peak-current]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
A $2\text{ }\mu\text{F}$ capacitor charged to $40\text{ }\mu\text{C}$ is connected across an $8\text{ mH}$ inductor. Calculate the angular frequency $\omega$ of the oscillations.

**Hint:**
Use $\omega = \frac{1}{\sqrt{LC}}$ with $C = 2 \times 10^{-6}\text{ F}$ and $L = 8 \times 10^{-3}\text{ H}$.

**Solution:**
**Answer:**
1. $LC = (8 \times 10^{-3})(2 \times 10^{-6}) = 16 \times 10^{-9} = 160 \times 10^{-10}\text{ s}^2$.
2. $\omega = \frac{1}{\sqrt{160 \times 10^{-10}}} = \frac{10^5}{4\sqrt{10}}\text{ rad/s}$.
3. $\omega \approx 7.91 \times 10^3\text{ rad/s}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lc-oscillations, numerical, peak-current]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
Using the values from the previous card ($C = 2\text{ }\mu\text{F}$, $Q_0 = 40\text{ }\mu\text{C}$, $L = 8\text{ mH}$), calculate the peak current $I_0$ in the LC circuit.

**Hint:**
Use $I_0 = Q_0 \omega$ or $I_0 = \frac{Q_0}{\sqrt{LC}}$.

**Solution:**
**Answer:**
1. Formula: $I_0 = Q_0 \omega = (40 \times 10^{-6}\text{ C}) \left(\frac{10^5}{4\sqrt{10}}\text{ rad/s}\right)$.
2. $I_0 = \frac{40 \times 10^{-1}}{4\sqrt{10}} = \frac{1}{\sqrt{10}}\text{ A}$.
3. $I_0 \approx 0.316\text{ A}$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lc-oscillations, energy-states, partial-charge]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
In a resistanceless LC circuit with maximum charge $Q_0$, determine the magnitude of the current $I$ when the capacitor charge drops to $Q = \frac{Q_0}{2}$.

**Hint:**
Use energy conservation $\frac{Q_0^2}{2C} = \frac{Q^2}{2C} + \frac{1}{2}LI^2$ and substitute $Q = \frac{Q_0}{2}$.

**Solution:**
**Answer:**
1. Energy equation: $\frac{Q_0^2}{2C} = \frac{(Q_0/2)^2}{2C} + \frac{1}{2}LI^2 = \frac{Q_0^2}{8C} + \frac{1}{2}LI^2$.
2. $\frac{1}{2}LI^2 = \frac{Q_0^2}{2C} - \frac{Q_0^2}{8C} = \frac{3Q_0^2}{8C}$.
3. Solving for $I$: $I^2 = \frac{3Q_0^2}{4LC} \implies I = \frac{\sqrt{3}}{2} \frac{Q_0}{\sqrt{LC}} = \frac{\sqrt{3}}{2}I_0$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [lc-oscillations, plate-charge, time-calculation]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
At $t = 0$, plate-1 of a capacitor has $+q_0$ and discharges through an inductor. Find the earliest time $t_1$ when plate-2 attains half of the maximum positive charge ($+\frac{q_0}{2}$).

**Hint:**
When plate-2 has $+\frac{q_0}{2}$, plate-1 has charge $q_1 = -\frac{q_0}{2}$. Solve $\cos(\omega t_1) = -\frac{1}{2}$.

**Solution:**
**Answer:**
1. Charge on plate-1 is $q_1 = q_0 \cos(\omega t)$.
2. Plate-2 having $+\frac{q_0}{2}$ means $q_1 = -\frac{q_0}{2}$, so $\cos(\omega t_1) = -\frac{1}{2}$.
3. First positive angle is $\omega t_1 = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$.
4. Time $t_1 = \frac{2\pi}{3\omega} = \frac{2\pi}{3}\sqrt{LC}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [lc-oscillations, common-mistakes, angular-frequency-formula]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
What is the common JEE trap regarding the formula for angular frequency $\omega$ derived from $\frac{d^2Q}{dt^2} + \frac{1}{LC}Q = 0$, and what is the correct expression?

**Hint:**
Check whether $\omega$ is equal to $\frac{1}{LC}$ or $\frac{1}{\sqrt{LC}}$.

**Solution:**
**Answer:**
1. **Wrong:** Forgetting the square root and writing $\omega = \frac{1}{LC}$.
2. **Right:** Comparing with standard SHM equation $\frac{d^2Q}{dt^2} + \omega^2 Q = 0$ gives $\omega^2 = \frac{1}{LC}$, so $\omega = \frac{1}{\sqrt{LC}}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [lc-oscillations, energy-transfer, quarter-cycle]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
Describe the state of energy and current in an LC circuit at $t = \frac{T}{4}$ (one-quarter of a full oscillation period $T$), starting from maximum capacitor charge at $t = 0$.

**Hint:**
At $t = 0$, $Q = Q_0, I = 0$. After a quarter cycle, charge becomes zero. Where does all the energy go?

**Solution:**
**Answer:**
1. Capacitor charge becomes zero ($Q = 0$), so electric energy is zero ($U_E = 0$).
2. Current reaches its maximum peak value ($I = \pm I_0$).
3. All electromagnetic energy is stored entirely in the magnetic field of the inductor ($U_B = \frac{1}{2}LI_0^2$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [lc-oscillations, challenge-question, phase-time]
- **Source:** openlearn/content/jee/physics/electromagnetic-induction/lc-oscillations.md

**Front:**
In an ideal LC circuit where $Q(0) = Q_0$, at what earliest time $t > 0$ does the capacitor store equal amounts of electric and magnetic energy?

**Hint:**
Equate electric energy $\frac{Q_0^2}{2C}\cos^2(\omega t)$ to magnetic energy $\frac{1}{2}LI_0^2\sin^2(\omega t)$, or use $Q = \frac{Q_0}{\sqrt{2}}$.

**Solution:**
**Answer:**
1. Equal energy condition: $\frac{Q^2}{2C} = \frac{1}{2}LI^2 = \frac{1}{2}\left(\frac{Q_0^2}{2C}\right) \implies Q = \frac{Q_0}{\sqrt{2}}$.
2. Since $Q = Q_0 \cos(\omega t)$, we have $\cos(\omega t) = \frac{1}{\sqrt{2}}$.
3. Earliest positive time: $\omega t = \frac{\pi}{4} \implies t = \frac{\pi}{4\omega} = \frac{\pi}{4}\sqrt{LC}$.
