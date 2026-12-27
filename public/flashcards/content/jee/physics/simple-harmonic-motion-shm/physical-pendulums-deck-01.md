---
deckId: "jee-physics-simple-harmonic-motion-shm-physical-pendulums-deck-01"
lessonId: "jee-physics-simple-harmonic-motion-shm-physical-pendulums"
title: "Physical Pendulums Compound and Torsional Deck 1"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Master physical pendulums, compound pendulums, torsional oscillators, moment of inertia, parallel axis theorem, and series/parallel torsional combinations through 20 rigorous JEE cards."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [compound-pendulum, rigid-body, shm]
- **Source:** lesson-intro

**Front:**
What is a compound pendulum, and how does it differ fundamentally from an idealized simple pendulum?

**Hint:**
Think about mass distribution and whether the oscillating body is a point mass or an extended rigid object.

**Solution:**
**Answer:** A compound pendulum is any extended rigid body suspended from a fixed horizontal axis (not passing through its center of mass) that oscillates under gravity. Unlike an idealized simple pendulum which concentrates all mass in a point mass at the end of a massless string, a compound pendulum accounts for the actual size, shape, and distributed moment of inertia of the rigid body.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [torsional-pendulum, torsion-wire, elastic-torque]
- **Source:** torsional-pendulum-intro

**Front:**
What is a torsional pendulum, and what physical mechanism provides its restoring torque?

**Hint:**
Consider how a suspended horizontal disc behaves when twisted by a vertical wire attached to its center.

**Solution:**
**Answer:** A torsional pendulum consists of an extended object suspended at its center of mass by a light vertical torsion wire. The restoring torque arises from the elastic twisting (shear) of the wire when the object is rotated horizontally, obeying Hooke's law for rotation ($\tau = -C\theta$).

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [compound-pendulum, time-period, formula]
- **Source:** compound-pendulum-derivation

**Front:**
State the general time period formula for a compound pendulum in terms of its moment of inertia $I$ about the pivot, mass $m$, acceleration due to gravity $g$, and pivot-to-COM distance $d$.

**Hint:**
Recall the angular frequency formula $\omega = \sqrt{\frac{mgd}{I}}$ and use $T = \frac{2\pi}{\omega}$.

**Solution:**
**Answer:** The time period of a compound pendulum is given by:
$$
T = 2\pi \sqrt{\frac{I}{mgd}}
$$
where $I$ is the moment of inertia about the axis of suspension (pivot).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [torsional-pendulum, time-period, formula]
- **Source:** torsional-pendulum-derivation

**Front:**
Write the formula for the time period of torsional oscillations of a suspended body in terms of its moment of inertia $I$ about the suspension axis and the torsional constant $C$ of the wire.

**Hint:**
Relate the differential equation $\frac{d^2\theta}{dt^2} + \frac{C}{I}\theta = 0$ to angular frequency $\omega$.

**Solution:**
**Answer:** The time period of a torsional pendulum is:
$$
T = 2\pi \sqrt{\frac{I}{C}}
$$
where $C$ is the restoring torque per unit angular twist ($\text{N m/rad}$).

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [compound-pendulum, parallel-axis-theorem, inertia]
- **Source:** compound-pendulum-step5

**Front:**
Express the compound pendulum time period formula explicitly using the parallel axis theorem, incorporating the center-of-mass moment of inertia $I_{\text{com}}$ and radius of gyration $k$.

**Hint:**
Substitute $I = I_{\text{com}} + md^2$ and $I_{\text{com}} = mk^2$ into $T = 2\pi \sqrt{\frac{I}{mgd}}$.

**Solution:**
**Answer:** By the parallel axis theorem, $I = I_{\text{com}} + md^2 = mk^2 + md^2$. Substituting this into the compound pendulum formula yields:
$$
T = 2\pi \sqrt{\frac{I_{\text{com}} + md^2}{mgd}} = 2\pi \sqrt{\frac{k^2 + d^2}{gd}}
$$

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [compound-pendulum, uniform-rod, calculation]
- **Source:** example-1

**Front:**
A uniform rod of mass $m$ and length $l$ is pivoted at a distance $d = \frac{2l}{3}$ from its center of mass. Find its moment of inertia $I$ about the pivot.

**Hint:**
Use $I = I_{\text{com}} + md^2$ where $I_{\text{com}} = \frac{ml^2}{12}$ for a rod.

**Solution:**
**Answer:** 
1. Center of mass moment of inertia: $I_{\text{com}} = \frac{ml^2}{12}$.
2. Apply parallel axis theorem with $d = \frac{2l}{3}$:
$$
I = \frac{ml^2}{12} + m\left(\frac{2l}{3}\right)^2 = \frac{ml^2}{12} + \frac{4ml^2}{9}
$$
3. Simplifying with common denominator $36$:
$$
I = \frac{3ml^2 + 16ml^2}{36} = \frac{19ml^2}{36}
$$

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [compound-pendulum, rod, time-period]
- **Source:** example-1

**Front:**
Using $I = \frac{19ml^2}{36}$ and $d = \frac{2l}{3}$, compute the time period $T$ of small oscillations for this pivoted uniform rod.

**Hint:**
Substitute $I$ and $d$ into $T = 2\pi \sqrt{\frac{I}{mgd}}$.

**Solution:**
**Answer:**
1. Substitute into the formula:
$$
T = 2\pi \sqrt{\frac{\frac{19ml^2}{36}}{mg\left(\frac{2l}{3}\right)}}
$$
2. Simplify the fraction inside the square root:
$$
\frac{19l^2}{36} \times \frac{3}{2gl} = \frac{19l}{24g}
$$
3. Final time period: $T = 2\pi \sqrt{\frac{19l}{24g}}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [compound-pendulum, disc, point-mass]
- **Source:** example-2

**Front:**
A uniform disc of mass $M = 2\text{ kg}$ and radius $R = 5\text{ m}$ is pivoted at its center $O$. A particle of mass $m = 1\text{ kg}$ is attached to its periphery. What is the distance $d$ of the combined center of mass from the pivot $O$?

**Hint:**
Use the center of mass formula $d = \frac{\sum m_i x_i}{\sum m_i}$ taking the pivot $O$ as the origin.

**Solution:**
**Answer:**
1. Disc COM is at distance $0$ from $O$; particle is at distance $R = 5\text{ m}$.
2. Compute weighted average:
$$
d = \frac{M(0) + mR}{M + m} = \frac{2(0) + 1(5)}{2 + 1} = \frac{5}{3}\text{ m}
$$

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [compound-pendulum, disc, moment-of-inertia]
- **Source:** example-2

**Front:**
For the disc ($M = 2\text{ kg}$, $R = 5\text{ m}$) with a point mass ($m = 1\text{ kg}$) on its periphery pivoted at center $O$, calculate the total moment of inertia $I$ about $O$ and time period $T$ ($g = 10\text{ m/s}^2$).

**Hint:**
$I = I_{\text{disc}} + I_{\text{particle}} = \frac{1}{2}MR^2 + mR^2$.

**Solution:**
**Answer:**
1. Total moment of inertia about pivot $O$:
$$
I = \frac{1}{2}(2)(5^2) + 1(5^2) = 25 + 25 = 50\text{ kg m}^2
$$
2. Time period with $M_{\text{total}} = 3\text{ kg}$ and $d = \frac{5}{3}\text{ m}$:
$$
T = 2\pi \sqrt{\frac{50}{3 \times 10 \times \frac{5}{3}}} = 2\pi \sqrt{\frac{50}{50}} = 2\pi\text{ s}
$$

---

## Card 10
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [simple-pendulum, compound-pendulum, comparison]
- **Source:** compound-pendulum-derivation

**Front:**
Under what limiting condition does the general compound pendulum formula $T = 2\pi \sqrt{\frac{I_{\text{com}} + md^2}{mgd}}$ reduce to the simple pendulum formula $T = 2\pi \sqrt{\frac{d}{g}}$?

**Hint:**
Consider what happens when the mass distribution radius of gyration $k \to 0$ ($I_{\text{com}} \to 0$).

**Solution:**
**Answer:** If all the mass of the rigid body is concentrated at its center of mass such that $I_{\text{com}} = 0$ (or $k = 0$), the formula simplifies to:
$$
T = 2\pi \sqrt{\frac{md^2}{mgd}} = 2\pi \sqrt{\frac{d}{g}}
$$
which is identical to a simple pendulum of length $d$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [torsional-pendulum, gravity, comparison]
- **Source:** torsional-pendulum-derivation

**Front:**
How does the time period of a torsional pendulum depend on the acceleration due to gravity $g$, and what implications does this have in space?

**Hint:**
Look at the formula $T = 2\pi \sqrt{\frac{I}{C}}$ to see which variables are present.

**Solution:**
**Answer:** The time period of a torsional pendulum ($T = 2\pi \sqrt{\frac{I}{C}}$) is completely independent of $g$. Therefore, a torsional pendulum will oscillate with the exact same frequency and time period on Earth, on the Moon, or in zero-gravity space.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [torsional-wires, series-combination, formula]
- **Source:** series-combination

**Front:**
State the equivalent torsional constant $C_{\text{series}}$ when two torsional wires of constants $C_1$ and $C_2$ are connected end-to-end in series.

**Hint:**
Use the condition that torque is equal ($\tau_1 = \tau_2 = \tau$) and twist angles add ($\theta = \theta_1 + \theta_2$).

**Solution:**
**Answer:** The equivalent torsional constant in series is:
$$
\frac{1}{C_{\text{series}}} = \frac{1}{C_1} + \frac{1}{C_2} \implies C_{\text{series}} = \frac{C_1 C_2}{C_1 + C_2}
$$

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [torsional-wires, parallel-combination, formula]
- **Source:** parallel-combination

**Front:**
State the equivalent torsional constant $C_{\text{parallel}}$ when an oscillating object is connected between two torsional wires of constants $C_1$ and $C_2$ in parallel.

**Hint:**
Use the condition that twist angles are equal ($\theta_1 = \theta_2 = \theta$) and torques add ($\tau_{\text{net}} = \tau_1 + \tau_2$).

**Solution:**
**Answer:** The equivalent torsional constant in parallel is:
$$
C_{\text{parallel}} = C_1 + C_2
$$

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [torsional-wires, series-parallel, calculation]
- **Source:** example-4

**Front:**
A disc is fastened with two rods of torsional constants $6C$ and $3C$. In Case 1 they are in series ($T_1$), and in Case 2 they are in parallel ($T_2$). Find the equivalent torsional constants $C_1$ and $C_2$.

**Hint:**
Use $C_{\text{series}} = \frac{C_1 C_2}{C_1 + C_2}$ and $C_{\text{parallel}} = C_1 + C_2$.

**Solution:**
**Answer:**
1. Series combination ($C_1$):
$$
C_1 = \frac{(6C)(3C)}{6C + 3C} = \frac{18C^2}{9C} = 2C
$$
2. Parallel combination ($C_2$):
$$
C_2 = 6C + 3C = 9C
$$

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [torsional-wires, time-period-ratio, calculation]
- **Source:** example-4

**Front:**
Using $C_1 = 2C$ and $C_2 = 9C$ for the series and parallel torsional wire arrangements of a disc, calculate the ratio of time periods squared $\left(\frac{T_1}{T_2}\right)^2$.

**Hint:**
Since $T = 2\pi \sqrt{\frac{I}{C}}$, note that $T \propto \frac{1}{\sqrt{C}}$.

**Solution:**
**Answer:**
1. Since $T \propto \frac{1}{\sqrt{C}}$, the ratio $\frac{T_1}{T_2} = \sqrt{\frac{C_2}{C_1}}$.
2. Square both sides:
$$
\left(\frac{T_1}{T_2}\right)^2 = \frac{C_2}{C_1} = \frac{9C}{2C} = \frac{9}{2}
$$

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [compound-pendulum, rod-sphere, torque]
- **Source:** example-3

**Front:**
A rod of length $l$ and mass $m$ pivoted at one end has a solid sphere of mass $m$ and radius $R$ attached at its free end, free to rotate about its center. Write the restoring torque $\tau$ for a small angular displacement $\theta$.

**Hint:**
The rod COM is at $\frac{l}{2}$ and the sphere COM is at distance $l$ from the pivot.

**Solution:**
**Answer:**
1. Gravitational torque from the rod: $\tau_{\text{rod}} = -mg\left(\frac{l}{2}\right)\sin\theta$.
2. Gravitational torque from the sphere: $\tau_{\text{sphere}} = -mgl\sin\theta$.
3. Net torque for small $\theta$ ($\sin\theta \approx \theta$):
$$
\tau = -\left(\frac{1}{2}mgl + mgl\right)\theta = -\frac{3}{2}mgl\theta
$$

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [compound-pendulum, rod-sphere, inertia]
- **Source:** example-3

**Front:**
For the rod-sphere system (rod mass $m$, length $l$; sphere mass $m$, radius $R$, free to rotate about its center) pivoted at the rod's end, find the total moment of inertia $I$ about the pivot.

**Hint:**
Since the sphere is free to rotate about its own center, it does not spin with the rod; what is its contribution to the pivot's moment of inertia?

**Solution:**
**Answer:**
1. Moment of inertia of rod about pivot: $I_{\text{rod}} = \frac{ml^2}{3}$.
2. Moment of inertia of sphere about pivot (since it is free to rotate about its center, it only acts as a point mass at distance $l$): $I_{\text{sphere}} = ml^2$.
3. Total moment of inertia:
$$
I = \frac{ml^2}{3} + ml^2 = \frac{4ml^2}{3}
$$

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, parallel-axis-theorem, compound-pendulum]
- **Source:** common-mistakes-1

**Front:**
What is the classic student trap regarding the moment of inertia used in compound pendulum time period calculations, and how do you avoid it?

**Hint:**
Check whether $I_{\text{com}}$ or $I$ about the pivot should be used in $T = 2\pi \sqrt{\frac{I}{mgd}}$.

**Solution:**
**Answer:** 
- **Trap:** Plugging $I_{\text{com}}$ directly into the time period formula instead of the moment of inertia about the actual pivot.
- **Correct approach:** Always apply the parallel axis theorem $I = I_{\text{com}} + md^2$ to find the moment of inertia about the suspension axis $S$ before calculating $T$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, rotating-attachments, inertia]
- **Source:** common-mistakes-2

**Front:**
When a solid sphere is attached to the end of a pivoted rod, why is its spin inertia ($\frac{2}{5}mR^2$) omitted if the sphere is free to rotate about its center?

**Hint:**
Consider whether the sphere is forced to rotate about the pivot axis or if it maintains its orientation independently.

**Solution:**
**Answer:** 
- **Explanation:** If the sphere is mounted on a frictionless pin at the end of the rod, it remains non-spinning relative to space as the rod swings. Thus, its rotational kinetic energy includes only translational motion about the pivot ($ml^2$), not internal rotation ($\frac{2}{5}mR^2$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-anchor, compound-pendulum, frequency]
- **Source:** physical-pendulums-quiz-php5

**Front:**
A metal rod ($l = 1.25\text{ m}$, mass $m$) pivoted at one end has a solid sphere ($m$, $R = 0.25\text{ m}$, free to rotate about its center) attached at its free end. Taking $g = 10\text{ m/s}^2$, what is the value of $\omega^2$ for small vertical oscillations?

**Hint:**
Use $\omega^2 = \frac{|\tau_{\text{coeff}}|}{I} = \frac{\frac{3}{2}mgl}{\frac{4}{3}ml^2} = \frac{9g}{8l}$.

**Solution:**
**Answer:**
1. Substitute $\tau = \frac{3}{2}mgl\theta$ and $I = \frac{4}{3}ml^2$ into $\omega^2 = \frac{\text{torque coeff}}{I}$:
$$
\omega^2 = \frac{\frac{3}{2}mg}{\frac{4}{3}ml} = \frac{9g}{8l}
$$
2. Substitute $g = 10$ and $l = 1.25$:
$$
\omega^2 = \frac{9 \times 10}{8 \times 1.25} = \frac{90}{10} = 9\text{ (rad/s)}^2
$$
