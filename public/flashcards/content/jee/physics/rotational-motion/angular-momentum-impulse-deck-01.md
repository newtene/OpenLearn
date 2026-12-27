---
deckId: "jee-physics-rotational-motion-angular-momentum-impulse-deck-01"
lessonId: "jee-physics-rotational-motion-angular-momentum-impulse"
title: "Angular Momentum, Angular Impulse, and Collisions Deck 1"
subject: "Physics"
chapter: "Rotational Motion"
description: "Master angular momentum of particles and rigid bodies, torque-angular momentum relation, conservation laws, angular impulse, and hinged collisions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["angular-momentum", "particle", "cross-product"]
- **Source:** angular-momentum-impulse.md

**Front:**
What is the fundamental vector definition of the angular momentum $\vec{L}$ of a particle of linear momentum $\vec{P}$ about a reference point $O$?

**Hint:**
Think of the rotational analogue of linear momentum in terms of position vector and momentum vector.

**Solution:**
**Answer:**
1. Defined as the cross product $\vec{L} = \vec{r} \times \vec{P}$, where $\vec{r}$ is the position vector from point $O$ to the particle.
2. For linear momentum $\vec{P} = m\vec{v}$, this becomes $\vec{L} = m(\vec{r} \times \vec{v})$.
3. Its SI unit is $\text{kg m}^2/\text{s}$ or $\text{J s}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** ["angular-momentum", "perpendicular-distance", "lever-arm"]
- **Source:** angular-momentum-impulse.md

**Front:**
How can the magnitude of the angular momentum $L$ of a particle be expressed using the perpendicular distance $r_\perp$ (lever arm) from reference point $O$ to the line of motion?

**Hint:**
Relate $L = r P \sin\theta$ to the perpendicular distance from the axis of rotation to the particle's velocity vector.

**Solution:**
**Answer:**
1. $L = r_\perp P = r_\perp(mv)$.
2. Here $r_\perp = r \sin\theta$ is the perpendicular distance from reference point $O$ to the particle's straight-line trajectory.
3. Alternatively, $L = r P_\perp$, where $P_\perp = P \sin\theta$ is the momentum component perpendicular to $\vec{r}$.

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["angular-momentum", "projectile-motion", "highest-point"]
- **Source:** angular-momentum-impulse.md

**Front:**
A particle of mass $m$ is projected with speed $u$ at angle $\theta$ from horizontal ground. What is its angular momentum about the point of projection when it reaches the highest point of its trajectory?

**Hint:**
At the highest point, find the vertical height $H$ and the horizontal velocity component $u \cos\theta$.

**Solution:**
**Answer:**
1. Max height $H = \frac{u^2 \sin^2\theta}{2g}$ acts as the perpendicular distance $r_\perp$ from the point of projection.
2. The horizontal velocity at the apex is $v_x = u \cos\theta$, giving momentum $P = mu \cos\theta$.
3. Thus, $L = H(mu \cos\theta) = \frac{mu^3 \sin^2\theta \cos\theta}{2g}$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ["torque", "angular-momentum", "rate-of-change"]
- **Source:** angular-momentum-impulse.md

**Front:**
Derive the rotational equation of motion $\vec{\tau}_{\text{ext}} = \frac{d\vec{L}}{dt}$ for a particle in an inertial frame starting from $\vec{L} = \vec{r} \times \vec{P}$.

**Hint:**
Differentiate $\vec{r} \times \vec{P}$ with respect to time using product rule and substitute $\frac{d\vec{r}}{dt}$ and $\frac{d\vec{P}}{dt}$.

**Solution:**
**Answer:**
1. Start with $\frac{d\vec{L}}{dt} = \frac{d}{dt}(\vec{r} \times \vec{P}) = \left(\frac{d\vec{r}}{dt} \times \vec{P}\right) + \left(\vec{r} \times \frac{d\vec{P}}{dt}\right)$.
2. Note $\frac{d\vec{r}}{dt} = \vec{v}$ is parallel to $\vec{P} = m\vec{v}$, so $\vec{v} \times \vec{P} = \vec{0}$.
3. In an inertial frame, $\frac{d\vec{P}}{dt} = \vec{F}_{\text{ext}}$, giving $\vec{r} \times \vec{F}_{\text{ext}} = \vec{\tau}_{\text{ext}}$, so $\vec{\tau}_{\text{ext}} = \frac{d\vec{L}}{dt}$.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["rigid-body", "fixed-axis", "moment-of-inertia"]
- **Source:** angular-momentum-impulse.md

**Front:**
What is the formula for the angular momentum $L_{AB}$ of a rigid body rotating about a fixed axis $AB$ with angular speed $\omega$?

**Hint:**
Sum the angular momenta of all constituent particles $m_i$ rotating at distance $r_i$ from the axis.

**Solution:**
**Answer:**
1. $L_{AB} = I_H \omega$, where $I_H = \sum m_i r_i^2$ is the moment of inertia about the fixed axis $AB$.
2. Every particle moves in a circle of radius $r_i$ with speed $v_i = \omega r_i$.
3. Summing $m_i r_i v_i$ yields $I_H \omega$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["conical-pendulum", "precession", "angular-momentum"]
- **Source:** angular-momentum-impulse.md

**Front:**
For an inverted conical pendulum (mass $m$, rod length $\ell$, angle $\theta$ to the vertical, rotating at angular speed $\omega$), what is the vector expression for its angular momentum $\vec{L}$ about the pivot $O$?

**Hint:**
Compute $\vec{r} \times m\vec{v}$ when the rod is in the $x$-$z$ plane, noting $\vec{r} = \ell\sin\theta\hat{i} + \ell\cos\theta\hat{k}$ and $\vec{v} = \ell\sin\theta\,\omega\hat{j}$.

**Solution:**
**Answer:**
1. $\vec{L} = (\ell\sin\theta\hat{i} + \ell\cos\theta\hat{k}) \times m(\ell\sin\theta\,\omega\hat{j})$.
2. Using $\hat{i}\times\hat{j}=\hat{k}$ and $\hat{k}\times\hat{j}=-\hat{i}$:
3. $\vec{L} = m\ell^2\sin^2\theta\,\omega\,\hat{k} - m\ell^2\omega\sin\theta\cos\theta\,\hat{i}$ (the horizontal component precesses).

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** ["angular-momentum", "conical-pendulum", "direction"]
- **Source:** angular-momentum-impulse.md

**Front:**
Why does the angular momentum vector $\vec{L}$ of an inverted conical pendulum not point along the rotation axis or the rod? What motion does $\vec{L}$ undergo?

**Hint:**
Examine the vector cross product $\vec{r} \times \vec{p}$ when the position vector is not perpendicular to the velocity vector.

**Solution:**
**Answer:**
1. $\vec{L}$ has a constant vertical component $L_z = m\ell^2\sin^2\theta\,\omega$ and a rotating horizontal component.
2. Its magnitude is constant, but its direction changes continuously as it sweeps out a cone.
3. This continuous rotation of the $\vec{L}$ vector itself is called precession.

---

## Card 8
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** ["conservation", "torque", "inertial-frame"]
- **Source:** angular-momentum-impulse.md

**Front:**
Under what exact physical condition is the total angular momentum $L$ of a system conserved about a fixed axis or point?

**Hint:**
Look at the differential relation $\tau_{\text{axis}} = \frac{dL_{\text{axis}}}{dt}$.

**Solution:**
**Answer:**
1. When the net external torque acting on the system about that axis or point is zero ($\tau_{\text{ext, axis}} = 0$).
2. Internal torques (action-reaction pairs between parts of the system) cancel out and do not change total angular momentum.
3. Therefore, $L_i = L_f$ (Conservation of Angular Momentum).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["turntable", "man-walking", "conservation"]
- **Source:** angular-momentum-impulse.md

**Front:**
A man stands on a frictionless turntable of moment of inertia $I_t$ initially at rest. He walks along the rim of radius $R$ at speed $v$ relative to the earth. What is the angular velocity $\omega_t$ of the turntable?

**Hint:**
Use conservation of total angular momentum about the vertical rotation axis ($L_i = 0$).

**Solution:**
**Answer:**
1. Total initial angular momentum $L_i = 0$.
2. Final angular momentum: $I_m \omega_m + I_t \omega_t = 0$, where $I_m = mR^2$ and $\omega_m = v/R$.
3. Solving yields $\omega_t = -\frac{mR v}{I_t}$, meaning the turntable rotates in the opposite direction.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["rings-sliding", "rotating-rod", "conservation"]
- **Source:** angular-momentum-impulse.md

**Front:**
A uniform rod of mass $M$ and length $l$ rotates with angular velocity $\omega$ about a vertical axis through its center. Two rings of mass $m$ slide outward from the center to the ends ($r = l/2$). What is the final angular velocity $\omega_1$?

**Hint:**
Equate initial moment of inertia times $\omega$ to final moment of inertia times $\omega_1$.

**Solution:**
**Answer:**
1. Initial $I_i = \frac{Ml^2}{12}$ (rings at center contribute zero $mr^2$).
2. Final $I_f = \frac{Ml^2}{12} + m\left(\frac{l}{2}\right)^2 + m\left(\frac{l}{2}\right)^2 = \frac{Ml^2}{12} + \frac{ml^2}{2}$.
3. Conserving $L$: $\frac{Ml^2}{12}\omega = \left(\frac{Ml^2}{12} + \frac{ml^2}{2}\right)\omega_1 \implies \omega_1 = \frac{M\omega}{M + 6m}$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["angular-impulse", "torque", "time-integral"]
- **Source:** angular-momentum-impulse.md

**Front:**
What is **angular impulse** ($\vec{J}$), how is it mathematically defined, and what is the angular impulse-momentum theorem?

**Hint:**
Think of angular impulse as the rotational analogue of linear impulse $\int \vec{F} dt = \Delta\vec{P}$.

**Solution:**
**Answer:**
1. Angular impulse $\vec{J} = \int \tau \, dt$, representing the time integral of torque.
2. Its SI unit is $\text{N s m}$ or $\text{kg m}^2/\text{s}$.
3. Angular impulse-momentum theorem: $\vec{J}_{\text{net}} = \vec{L}_f - \vec{L}_i$, stating net angular impulse equals change in angular momentum.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["angular-impulse", "linear-impulse", "cross-product"]
- **Source:** angular-momentum-impulse.md

**Front:**
How is the angular impulse $\vec{J}$ about a point $O$ related to a sharp linear impulse $\vec{I}_{\text{linear}}$ delivered at position vector $\vec{r}$ from $O$?

**Hint:**
Take the time integral of torque $\vec{\tau} = \vec{r} \times \vec{F}_{\text{ext}}$.

**Solution:**
**Answer:**
1. $\vec{J} = \int (\vec{r} \times \vec{F}_{\text{ext}}) \, dt$.
2. Since position $\vec{r}$ is constant during an instantaneous impact, $\vec{J} = \vec{r} \times \int \vec{F}_{\text{ext}} \, dt$.
3. Therefore, $\vec{J} = \vec{r} \times \vec{I}_{\text{linear}}$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** ["collisions", "hinged-rod", "linear-momentum"]
- **Source:** angular-momentum-impulse.md

**Front:**
When a moving particle strikes and sticks to a hinged rod, why is **linear momentum NOT conserved** during the collision, while angular momentum about the hinge IS conserved?

**Hint:**
Consider the external forces acting on the (rod + particle) system during the impact.

**Solution:**
**Answer:**
1. The hinge exerts a massive, impulsive reaction force $\vec{I}_H$ on the rod during the collision, which is an external linear force that changes total linear momentum.
2. However, because this reaction force acts directly at the hinge $O$, its line of action passes through $O$, producing zero torque.
3. Thus, angular momentum about the hinge $O$ is conserved ($\tau_{\text{ext, hinge}} = 0$).

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** ["collisions", "hinged-rod", "particle-collision"]
- **Source:** angular-momentum-impulse.md

**Front:**
A uniform rod of mass $M$ and length $L$ is hinged at one end $O$. A particle of mass $M$ moving horizontally with velocity $u_0$ strikes the far end ($r = L$) and sticks. Derive the post-collision angular velocity $\omega$.

**Hint:**
Use conservation of angular momentum about the hinge $O$: $L_i = L_f$.

**Solution:**
**Answer:**
1. Initial angular momentum about $O$: $L_i = M u_0 L$.
2. Final moment of inertia about $O$: $I_O = \frac{ML^2}{3} (\text{rod}) + M L^2 (\text{particle}) = \frac{4}{3}ML^2$.
3. $L_f = I_O \omega = \frac{4}{3}ML^2 \omega$. Equating $L_i = L_f \implies \omega = \frac{3u_0}{4L}$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["hinge-impulse", "collisions", "rod-particle"]
- **Source:** angular-momentum-impulse.md

**Front:**
In Card 14 (mass $M$, length $L$, particle $M$ hitting end at $u_0$, $\omega = \frac{3u_0}{4L}$), what is the horizontal impulse delivered by the hinge during the collision?

**Hint:**
Use the linear impulse-momentum theorem on the (rod + particle) system: $I_H = P_{f,\text{sys}} - P_{i,\text{sys}}$.

**Solution:**
**Answer:**
1. Initial linear momentum $P_i = Mu_0$.
2. Final linear momentum of system = (momentum of rod COM) + (momentum of particle).
3. $P_f = M\left(\omega \frac{L}{2}\right) + M(\omega L) = \frac{3}{2}M\omega L = \frac{3}{2}M\left(\frac{3u_0}{4L}\right)L = \frac{9}{8}Mu_0$.
4. Hinge impulse $I_H = P_f - P_i = \frac{9}{8}Mu_0 - Mu_0 = \frac{Mu_0}{8}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** ["restitution", "hinged-rod", "ball-collision"]
- **Source:** angular-momentum-impulse.md

**Front:**
A ball of mass $m$ moving at $v_0$ strikes the lower end of a hinged rod of mass $M$ and length $L$ with coefficient of restitution $e$. What is the angular velocity $\omega'$ of the rod immediately after impact?

**Hint:**
Combine angular momentum conservation about the hinge with the restitution equation $e = \frac{v_{\text{rod end}}' - v_B'}{v_0}$.

**Solution:**
**Answer:**
1. Angular momentum conservation about hinge: $3mv_B' + ML\omega' = 3mv_0$.
2. Restitution at contact point: $L\omega' - v_B' = ev_0$.
3. Solving simultaneously yields $\omega' = \frac{3(1 + e)mv_0}{(3m + M)L}$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["normal-impulse", "hinged-rod", "kinetic-energy"]
- **Source:** angular-momentum-impulse.md

**Front:**
A thin uniform rod of mass $m$ and length $l$ at rest is hinged at its upper end. It receives a normal impulse $J$ at its lowest point. What is the resulting kinetic energy of the rod?

**Hint:**
Find angular momentum $L = Jl$ and use $KE = \frac{1}{2}I_H \omega^2$ where $I_H = \frac{ml^2}{3}$.

**Solution:**
**Answer:**
1. Angular momentum about hinge: $L = Jl$.
2. Angular velocity: $\omega = \frac{L}{I_H} = \frac{Jl}{ml^2/3} = \frac{3J}{ml}$.
3. Kinetic energy: $KE = \frac{1}{2}\left(\frac{ml^2}{3}\right)\left(\frac{3J}{ml}\right)^2 = \frac{3J^2}{2m}$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** ["angular-momentum", "components", "vector"]
- **Source:** angular-momentum-impulse.md

**Front:**
Describe how the angular momentum $\vec{L} = \vec{r} \times \vec{P}$ of a 2D particle can be resolved into perpendicular distance and momentum components.

**Hint:**
Mention $r_\perp P$ and $r P_\perp$.

**Solution:**
**Answer:**
1. $L = r_\perp P$, where $r_\perp = r\sin\theta$ is the perpendicular distance from the reference point to the line of motion (lever arm).
2. $L = r P_\perp$, where $P_\perp = P\sin\theta$ is the component of momentum perpendicular to the position vector $\vec{r}$.
3. Both formulations yield identical scalar magnitude for $L$.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** ["frame-of-reference", "torque", "inertial-frame"]
- **Source:** angular-momentum-impulse.md

**Front:**
Is the relation $\vec{\tau}_{\text{net}} = \frac{d\vec{L}}{dt}$ valid in any accelerating (non-inertial) reference frame? Explain.

**Hint:**
Consider pseudo-forces and whether they exert torques about the reference point.

**Solution:**
**Answer:**
1. No, $\vec{\tau}_{\text{net}} = \frac{d\vec{L}}{dt}$ is valid **only in an inertial frame** (or when calculated about the center of mass of the system).
2. In a non-inertial frame, pseudo-forces must be included, and extra fictitious torque terms arise.
3. Always evaluate torque and angular momentum in an inertial frame unless using CM reference frames.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** ["quiz-anchor", "turntable", "conservation"]
- **Source:** angular-momentum-impulse.md

**Front:**
A uniform disc of mass $M$ and radius $R$ rotates with angular velocity $\omega$ on a frictionless bearing. A second disc of mass $M/2$ and radius $R$ is gently placed coaxially on top. What is the final angular velocity?

**Hint:**
Apply conservation of angular momentum about the fixed central axis: $I_i \omega_i = I_f \omega_f$.

**Solution:**
**Answer:**
1. Initial moment of inertia $I_i = \frac{MR^2}{2}$.
2. Final moment of inertia $I_f = \frac{MR^2}{2} + \frac{(M/2)R^2}{2} = \frac{3}{4}MR^2$.
3. $\left(\frac{MR^2}{2}\right)\omega = \left(\frac{3}{4}MR^2\right)\omega' \implies \omega' = \frac{2}{3}\omega$.
