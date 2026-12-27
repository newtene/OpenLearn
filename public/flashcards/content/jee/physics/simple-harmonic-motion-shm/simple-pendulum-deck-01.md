---
deckId: "jee-physics-simple-harmonic-motion-shm-simple-pendulum-deck-01"
lessonId: "jee-physics-simple-harmonic-motion-shm-simple-pendulum"
title: "Angular SHM and Simple Pendulum Fundamentals Deck 1"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Covers angular SHM fundamentals, simple pendulum force and torque derivations, seconds pendulum, long pendulums, and liquid immersion."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [angular-shm, restoring-torque, fundamentals]
- **Source:** lesson notes

**Front:** What condition must the restoring torque satisfy for a rotational system to execute angular simple harmonic motion?

**Hint:** Think about the proportionality relationship between torque and angular displacement.

**Solution:**
**Answer:** 
1. The restoring torque $	au$ must be directly proportional to the angular displacement $	heta$ from the equilibrium position.
2. It must be directed opposite to the displacement, expressed as $	au = -C	heta$, where $C$ is the restoring torque constant.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [simple-pendulum, definition, mechanics]
- **Source:** lesson notes

**Front:** What are the idealized mechanical components that define a theoretical simple pendulum?

**Hint:** Consider the mass distribution and string properties assumed in the basic model.

**Solution:**
**Answer:** 
1. A heavy point mass (called the bob).
2. Suspended by a weightless, inextensible string of length $l$ from a rigid support.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [seconds-pendulum, time-period]
- **Source:** lesson notes

**Front:** What is the precise definition and time period of a second's pendulum?

**Hint:** Consider how long it takes to swing from one extreme to the other and its total period.

**Solution:**
**Answer:** 
1. A second's pendulum is a simple pendulum whose complete time period is exactly $2\text{ s}$.
2. It takes $1\text{ s}$ to swing from one extreme position to the other extreme position.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [angular-shm, frequency, time-period]
- **Source:** lesson notes

**Front:** What are the mathematical formulas for the angular frequency $\omega$ and time period $T$ of an angular SHM system with moment of inertia $I$ and torsional constant $C$?

**Hint:** Compare the differential equation $\frac{d^2\theta}{dt^2} + \frac{C}{I}\theta = 0$ with standard SHM.

**Solution:**
**Answer:** 
1. Angular frequency: $\omega = \sqrt{\frac{C}{I}}$
2. Time period: $T = 2\pi\sqrt{\frac{I}{C}}$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [simple-pendulum, time-period, length-gravity]
- **Source:** lesson notes

**Front:** What is the standard formula for the time period $T$ of a simple pendulum of length $l$ under acceleration due to gravity $g$?

**Hint:** Derived from the small-angle approximation $\sin\theta \approx \theta$.

**Solution:**
**Answer:** 
1. The time period formula is $T = 2\pi\sqrt{\frac{l}{g}}$.
2. It is valid only for small angular amplitudes where $\sin\theta \approx \theta$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [pendulum-in-liquid, buoyancy, effective-gravity]
- **Source:** lesson notes

**Front:** How does the time period formula modify when a pendulum bob of density $\rho$ is fully immersed in a liquid of lower density $\sigma$?

**Hint:** Account for upward buoyant force reducing net downward pull.

**Solution:**
**Answer:** 
1. The buoyant force reduces the effective downward gravity to $g_{\text{eff}} = g\left(1 - \frac{\sigma}{\rho}\right)$.
2. The modified time period is $T = 2\pi\sqrt{\frac{l}{\left(1 - \frac{\sigma}{\rho}\right)g}}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [long-pendulum, earth-radius, gravity]
- **Source:** lesson notes

**Front:** What is the exact time period formula for a pendulum whose length $l$ is comparable to the radius of Earth $R_e$?

**Hint:** Account for Earth's curvature so gravity is not assumed uniform and parallel.

**Solution:**
**Answer:** 
1. The curvature-corrected formula is $T = 2\pi\sqrt{\frac{R_e}{g\left(1 + \frac{R_e}{l}\right)}}$.
2. When $l \ll R_e$, this smoothly reduces to the standard $2\pi\sqrt{l/g}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [infinite-length, maximum-period]
- **Source:** lesson notes

**Front:** What is the maximum possible time period $T_{\max}$ of a simple pendulum when its length is extended to infinity ($l \to \infty$)?

**Hint:** Evaluate the limit of the long-pendulum formula as $l$ approaches infinity.

**Solution:**
**Answer:** 
1. As $l \to \infty$, the term $\frac{R_e}{l} \to 0$.
2. The maximum time period is $T_{\max} = 2\pi\sqrt{\frac{R_e}{g}} \approx 84.6\text{ minutes}$ (or about $1.5\text{ hours}$).

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [angular-shm, differential-equation, torque]
- **Source:** lesson notes

**Front:** Derive the differential equation of angular SHM starting from Newton's second law for rotation $\tau = I\alpha$.

**Hint:** Substitute $\tau = -C\theta$ and relate angular acceleration $\alpha$ to second derivative of $\theta$.

**Solution:**
**Answer:** 
1. Restoring torque is $\tau = -C\theta$ and rotational equation is $\tau = I\alpha = I\frac{d^2\theta}{dt^2}$.
2. Equating them gives $I\frac{d^2\theta}{dt^2} = -C\theta \implies \frac{d^2\theta}{dt^2} + \frac{C}{I}\theta = 0$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [simple-pendulum, force-method, small-angle]
- **Source:** lesson notes

**Front:** Using the force method, how do you arrive at the SHM acceleration equation for a simple pendulum displaced by angle $\theta$?

**Hint:** Resolve weight $mg$ into components along and perpendicular to the string, then use $\sin\theta \approx y/l$.

**Solution:**
**Answer:** 
1. Tangential restoring force is $F = -mg\sin\theta$. For small $\theta$, $\sin\theta \approx \frac{y}{l}$.
2. Substituting $ma = -mg\frac{y}{l}$ gives $a = -\left(\frac{g}{l}\right)y$, proving linear SHM along the arc.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [spherical-bob, centre-of-mass, water-drain]
- **Source:** lesson notes

**Front:** A hollow spherical pendulum bob filled with water has a small hole at the bottom. How does its time period change as water gradually drains out?

**Hint:** Track how the position of the centre of mass of the spherical bob changes during drainage.

**Solution:**
**Answer:** 
1. As water drains, the centre of mass first moves downwards, increasing effective length $l$ and thus increasing $T$.
2. As it empties further, the centre of mass rises back to the geometric center, decreasing $T$ back to its original value.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [swing, centre-of-mass, effective-length]
- **Source:** lesson notes

**Front:** Why does a person standing up on a playground swing cause the swing to oscillate faster?

**Hint:** Consider how body posture affects the suspension centre of mass.

**Solution:**
**Answer:** 
1. Standing up raises the person's centre of mass closer to the pivot point.
2. This decreases the effective length $l$, and since $T = 2\pi\sqrt{l/g}$, a smaller $l$ results in a smaller time period $T$ (faster oscillations).

---

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [moon-gravity, pendulum-clock, slow-clock]
- **Source:** lesson notes

**Front:** If a precision pendulum clock is transported from Earth to the Moon, does it run fast or slow, and by what factor does its period change?

**Hint:** Moon's gravity is one-sixth of Earth's ($g_M = g_E/6$).

**Solution:**
**Answer:** 
1. Since $g_M = g_E/6$, the time period becomes $T_M = \sqrt{6}\,T_E$.
2. Each oscillation takes longer, so the clock runs **slow**.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [damping, air-resistance, time-period]
- **Source:** lesson notes

**Front:** How does small air resistance (damping) affect the time period of a simple pendulum compared to vacuum?

**Hint:** Examine the damped angular frequency formula $\omega = \sqrt{\omega_0^2 - \lambda^2}$.

**Solution:**
**Answer:** 
1. Damping reduces the angular frequency: $\omega = \sqrt{\omega_0^2 - \lambda^2} < \omega_0$.
2. Since $T = 2\pi/\omega$, air resistance slightly **increases** the time period compared to vacuum.

---

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [linear-shm, angular-shm, analogy]
- **Source:** lesson notes

**Front:** What are the rotational analogues of mass $m$ and force constant $k$ in angular SHM?

**Hint:** Look at torque equations versus linear force equations.

**Solution:**
**Answer:** 
1. Linear mass $m$ corresponds to the **moment of inertia** $I$ in rotational motion.
2. Linear force constant $k$ corresponds to the **restoring torque constant** $C$ in angular SHM.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [earth-moon, time-period, ratio]
- **Source:** lesson notes

**Front:** How do the frequencies of identical simple pendulums on Earth and the Moon compare?

**Hint:** Frequency $n = \frac{1}{T}$ and $T_M = \sqrt{6}\,T_E$.

**Solution:**
**Answer:** 
1. Time period on Moon is $T_M = \sqrt{6}\,T_E$.
2. Frequency $n = 1/T$, so frequency on the Moon is $n_M = \frac{1}{\sqrt{6}}\,n_E$ (it oscillates slower).

---

## Card 17
- **Type:** trap
- **Difficulty:** easy
- **Tags:** [mass-independence, misconceptions, bob-material]
- **Source:** lesson notes

**Front:** A student claims replacing an iron pendulum bob with a heavier lead bob of identical radius will shorten the time period. Is this correct?

**Hint:** Check whether mass appears in the formula $T = 2\pi\sqrt{l/g}$.

**Solution:**
**Answer:** 
1. **Incorrect.**
2. The time period formula $T = 2\pi\sqrt{l/g}$ depends only on effective length $l$ and gravity $g$, not on mass or material density, provided radius (and thus COM) is unchanged.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [clock-speed, gravity, misconceptions]
- **Source:** lesson notes

**Front:** A common mistake is thinking a clock with a pendulum runs faster on a mountain or planet with weaker gravity. Why is this reasoning flawed?

**Hint:** Relate weaker gravity to time period duration per tick.

**Solution:**
**Answer:** 
1. Weaker gravity ($g$ decreases) increases the time period $T$ ($T \propto 1/\sqrt{g}$).
2. Because each swing takes longer, fewer swings occur per hour, so the clock actually loses time (runs **slow**).

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [model, simple-pendulum, geometry]
- **Source:** lesson notes
- **Asset:** content/jee/physics/thermal-properties-of-matter/assets/simple-pendulum.webp

**Front:** According to the standard geometric model of an ideal simple pendulum, what parameters define its configuration at any displacement angle $\theta$?

**Hint:** Look at the pivot, string length, and bob mass in the diagram.

**Solution:**
**Answer:** 
1. A fixed pivot point at the top.
2. An inextensible string of length $l$ and a point mass $m$ (bob) displaced by angle $\theta$ from the vertical.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derived, mass-independence, bob-material]
- **Source:** quiz question 1

**Front:** If a solid iron bob of a simple pendulum is replaced by a solid aluminium bob of the exact same radius, how does the time period change?

**Hint:** Recall mass independence in the ideal pendulum formula.

**Solution:**
**Answer:** 
1. The time period remains **unchanged**.
2. Formula $T = 2\pi\sqrt{l/g}$ is independent of mass, and since radius is identical, effective length $l$ remains the same.

