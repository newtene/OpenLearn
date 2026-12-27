---
deckId: "jee-physics-rotational-motion-fixed-axis-dynamics-deck-01"
lessonId: "jee-physics-rotational-motion-fixed-axis-dynamics"
title: "Dynamics of Rotation About a Fixed Axis: Deck 1"
subject: "Physics"
chapter: "Rotational Motion"
description: "Covers torque decomposition, moment of inertia about fixed axes, translational CM motion in rotation, rotational kinetic energy, angular acceleration upon release, rough inertial pulleys, and vertical hinge forces."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [torque, fixed-axis-rotation, radial-force]
- **Source:** lesson-notes

**Front:** Why does the radial (centripetal) force component $m_i \omega^2 r_i$ acting on any particle inside a rigidly rotating body contribute zero torque about the fixed axis of rotation $AB$?

**Hint:** Think about the line of action of the radial force relative to the axis of rotation $AB$.

**Solution:**
**Answer:** The radial force points directly toward the fixed axis of rotation $AB$, meaning its line of action intersects the axis. Consequently, its perpendicular distance (lever arm) from the axis is zero, resulting in zero torque about $AB$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rotational-dynamics, center-of-mass, net-force]
- **Source:** lesson-notes

**Front:** For a rigid body rotating about a fixed axis that does **not** pass through its center of mass ($r_{\text{CM}} \neq 0$), must the net external force on the body be zero? Explain.

**Hint:** Consider the acceleration of the center of mass when the axis is off-center.

**Solution:**
**Answer:** No, the net external force is **not** zero. Because the center of mass moves in a circular path of radius $r_{\text{CM}}$ around the fixed axis, it possesses a centripetal acceleration $a_C = \omega^2 r_{\text{CM}}$, requiring a non-zero net external force $F_{\text{ext}} = M \omega^2 r_{\text{CM}}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [hinge-work, work-energy-theorem, mechanical-energy]
- **Source:** lesson-notes

**Front:** When a rigid body swings or rotates about a fixed hinge, why does the hinge reaction force do zero work on the body during its motion?

**Hint:** Examine the displacement of the point of application of the hinge force.

**Solution:**
**Answer:** The hinge is completely fixed in space, so the displacement of the point of application of the hinge reaction force is strictly zero ($ds = 0$). Since work is $W = \int \vec{F} \cdot d\vec{s}$, the hinge reaction force does zero work, allowing mechanical energy to be conserved.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [rough-pulley, string-tension, non-slip]
- **Source:** lesson-notes

**Front:** In real systems with a massive rough pulley where a string does not slip, why are the string tensions on either side of the pulley ($T_1$ and $T_2$) unequal ($T_1 \neq T_2$)?

**Hint:** What is required for a massive pulley to have a non-zero angular acceleration $\alpha$?

**Solution:**
**Answer:** A massive pulley has a non-zero moment of inertia $I$. To impart an angular acceleration $\alpha$ to the pulley, there must be a net torque acting on it about its axle, which requires the opposing string tensions to differ: $(T_2 - T_1)R = I\alpha$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [torque-formula, angular-acceleration, moment-of-inertia]
- **Source:** lesson-notes

**Front:** Write the fundamental rotational dynamic equation relating the net external torque about a fixed axis of rotation to the angular acceleration $\alpha$ and the moment of inertia $I$.

**Hint:** Think of the rotational analogue of Newton's second law ($F = ma$).

**Solution:**
**Answer:** 
$$\tau_{\text{ext, hinge}} = I_{\text{hinge}} \alpha$$
where $\tau_{\text{ext, hinge}}$ is the net external torque about the axis, $I_{\text{hinge}}$ is the moment of inertia about that axis, and $\alpha$ is the angular acceleration.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rotational-kinetic-energy, energy-formula]
- **Source:** lesson-notes

**Front:** State the formula for the rotational kinetic energy of a rigid body rotating about a fixed axis with angular speed $\omega$ and moment of inertia $I$.

**Hint:** Compare with translational kinetic energy $\frac{1}{2}mv^2$ by substituting $I$ for $m$ and $\omega$ for $v$.

**Solution:**
**Answer:** 
$$KE = \frac{1}{2} I \omega^2$$
where $I$ is the moment of inertia about the axis of rotation and $\omega$ is the angular speed in radians per second.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cm-acceleration, radial-force, tangential-force]
- **Source:** lesson-notes

**Front:** What are the expressions for the centripetal (radial) and tangential components of the net external force acting on a rigid body of mass $M$ whose center of mass orbits a fixed axis at distance $r_{\text{CM}}$ with angular speed $\omega$ and angular acceleration $\alpha$?

**Hint:** Express $a_C$ and $a_t$ in terms of $r_{\text{CM}}$, $\omega$, and $\alpha$.

**Solution:**
**Answer:** 
- Radial (centripetal) force component:
$$F_C = M \omega^2 r_{\text{CM}}$$
- Tangential force component:
$$F_t = M \alpha r_{\text{CM}}$$

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hinge-force, vertical-plane, radial-component]
- **Source:** lesson-notes

**Front:** For a uniform rod of mass $m$ and length $l$ hinged at one end and rotating in a vertical plane, write the equation governing the radial component of the hinge force $N_1$ directed along the rod toward the pivot when the rod makes an angle $\theta$ below the horizontal.

**Hint:** Apply $F_{\parallel, \text{net}} = m a_r$ along the rod taking gravity and $N_1$ into account.

**Solution:**
**Answer:** 
$$N_1 - mg \sin\theta = m \omega^2 \frac{l}{2} \implies N_1 = mg \sin\theta + \frac{1}{2} m \omega^2 l$$
where $\frac{l}{2}$ is the distance to the center of mass.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, total-torque, moment-of-inertia]
- **Source:** lesson-notes

**Front:** Outline the derivation showing that the total torque about a fixed axis $AB$ for a rigid body equals $I\alpha$.

**Hint:** Sum the tangential torque $\tau_i = (m_i r_i \alpha)r_i$ over all particles $i$.

**Solution:**
**Answer:** 
1. The tangential force on particle $i$ is $F_{t,i} = m_i r_i \alpha$, and its torque about the axis is $\tau_i = F_{t,i} r_i = m_i r_i^2 \alpha$.
2. Summing over all particles in the rigid body (where all share the same $\alpha$):
$$\tau_{\text{total}} = \sum_i m_i r_i^2 \alpha = \left(\sum_i m_i r_i^2\right)\alpha = I\alpha$$
3. Internal action-reaction torques cancel out, leaving $\tau_{\text{ext, hinge}} = I\alpha$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, energy-conservation, disc-chord]
- **Source:** lesson-notes

**Front:** Derive the total moment of inertia about a fixed horizontal chord $PQ$ at distance $R/4$ from the center $C$ for a uniform disc of mass $m$ and radius $R$ combined with a particle of mass $m$ fixed at the edge point $A$ (where $AC \perp PQ$).

**Hint:** Use the parallel-axis theorem for the disc about $PQ$ and $I = mr^2$ for the particle at distance $R + R/4$.

**Solution:**
**Answer:** 
1. Disc moment of inertia about diameter is $\frac{1}{4}mR^2$; by parallel-axis theorem for chord at $R/4$:
$$I_{\text{disc}} = \frac{1}{4}mR^2 + m\left(\frac{R}{4}\right)^2 = \frac{5}{16}mR^2$$
2. Particle $A$ is at distance $R + \frac{R}{4} = \frac{5R}{4}$ from $PQ$, so $I_{\text{particle}} = m\left(\frac{5R}{4}\right)^2 = \frac{25}{16}mR^2$.
3. Total moment of inertia:
$$I_{PQ} = \frac{5}{16}mR^2 + \frac{25}{16}mR^2 = \frac{15}{8}mR^2$$

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [angular-acceleration, hinged-rod, problem-solving]
- **Source:** lesson-notes

**Front:** A uniform rod of mass $m$ and length $l$ is hinged at one end and held horizontal. Find its initial angular acceleration $\alpha$ immediately after release.

**Hint:** Use $I_O = \frac{ml^2}{3}$ and torque $\tau_O = mg\frac{l}{2}$.

**Solution:**
**Answer:** 
1. The moment of inertia about the end hinge is $I_O = \frac{ml^2}{3}$.
2. The gravitational torque about the hinge is $\tau_O = mg\frac{l}{2}$.
3. Equating torque to $I_O \alpha$:
$$mg\frac{l}{2} = \frac{ml^2}{3}\alpha \implies \alpha = \frac{3g}{2l}$$

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [square-plate, hinge-release, angular-acceleration]
- **Source:** lesson-notes

**Front:** A uniform square plate of mass $m$ and side $a$ is hinged at one corner with its plane vertical. If released from rest with its diagonal through the hinge horizontal, what is its initial angular acceleration $\alpha$?

**Hint:** The center of mass is at distance $d = \frac{a}{\sqrt{2}}$ from the corner hinge, and $I_{\text{CM}} = \frac{ma^2}{6}$.

**Solution:**
**Answer:** 
1. Using the parallel-axis theorem, $I_O = \frac{ma^2}{6} + m\left(\frac{a}{\sqrt{2}}\right)^2 = \frac{2}{3}ma^2$.
2. The gravitational torque about the corner hinge is $\tau_O = mg\left(\frac{a}{\sqrt{2}}\right)$.
3. Solving $\tau_O = I_O \alpha$:
$$\alpha = \frac{mg\frac{a}{\sqrt{2}}}{\frac{2}{3}ma^2} = \frac{3g}{2\sqrt{2}a}$$

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rough-pulley, atwood-machine, acceleration]
- **Source:** lesson-notes

**Front:** A block of mass $m$ on a smooth $30^\circ$ incline is connected via a string over a disc pulley of mass $M$ and radius $R$ to a hanging block of mass $2m$. Assuming no slipping, what is the system acceleration $a$?

**Hint:** Write $T_1 - mg\sin 30^\circ = ma$, $2mg - T_2 = 2ma$, and $(T_2 - T_1)R = \left(\frac{1}{2}MR^2\right)\left(\frac{a}{R}\right)$.

**Solution:**
**Answer:** 
1. Equations of motion: $T_1 - \frac{1}{2}mg = ma$ and $2mg - T_2 = 2ma$.
2. Pulley torque equation: $T_2 - T_1 = \frac{M}{2}a$.
3. Adding all three equations eliminates tensions:
$$2mg - \frac{1}{2}mg = \left(3m + \frac{M}{2}\right)a \implies a = \_{6m + M}$$

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [energy-conservation, disc-chord, angular-speed]
- **Source:** lesson-notes

**Front:** A disc of mass $m, R$ with a particle $m$ at its rim is released from rest from a vertical position held by a horizontal chord at $R/4$ from its center. When it reaches its lowest position, what is its angular speed $\omega$?

**Hint:** Equate total potential energy loss $\Delta U = 3mgR$ to $\frac{1}{2}I_{PQ}\omega^2$ where $I_{PQ} = \frac{15}{8}mR^2$.

**Solution:**
**Answer:** 
1. Total loss in gravitational potential energy is $\Delta U = mg\left(\frac{R}{2}\right) + mg\left(\frac{5R}{2}\right) = 3mgR$.
2. Equating to rotational kinetic energy:
$$3mgR = \frac{1}{2}\left(\frac{15}{8}mR^2\right)\omega^2 \implies \omega = \sqrt{\frac{48g}{15R}} = \sqrt{\frac{16g}{5R}}$$

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [axis-location, moment-of-inertia, ring-vs-disc]
- **Source:** lesson-notes

**Front:** Compare the initial angular acceleration $\alpha$ immediately after release from a horizontal position for a uniform disc versus a uniform ring of identical mass $m$ and radius $R$, both hinged at their rim perpendicular to their plane.

**Hint:** Compare their hinge moments of inertia: $I_{\text{disc}} = \frac{3}{2}mR^2$ vs $I_{\text{ring}} = 2mR^2$.

**Solution:**
**Answer:** 
1. Disc torque and inertia: $\tau = mgR$, $I_{\text{disc}} = \frac{3}{2}mR^2 \implies \alpha_{\text{disc}} = \frac{2g}{3R}$.
2. Ring torque and inertia: $\tau = mgR$, $I_{\text{ring}} = 2mR^2 \implies \alpha_{\text{ring}} = \frac{g}{2R}$.
3. The disc has a higher angular acceleration ($\frac{2}{3} \frac{g}{R}$ vs $\frac{1}{2} \frac{g}{R}$) because its moment of inertia about the rim is smaller.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [cm-axis, force-comparison]
- **Source:** lesson-notes

**Front:** Contrast the net external force acting on a rigid body rotating about a fixed axis when the axis passes through the center of mass versus when it does not pass through the center of mass.

**Hint:** Use $\vec{F}_{\text{ext}} = M\vec{a}_{\text{CM}}$ and evaluate $a_{\text{CM}}$ in both cases.

**Solution:**
**Answer:** 
- When the axis passes through the CM ($r_{\text{CM}} = 0$), $a_{\text{CM}} = 0$, so the net external force is strictly zero ($\vec{F}_{\text{ext}} = \vec{0}$).
- When the axis does not pass through the CM ($r_{\text{CM}} \neq 0$), the CM accelerates in a circle, so the net external force is non-zero ($\vec{F}_{\text{ext}} = M\omega^2 r_{\text{CM}}$ radially inward).

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, massless-pulley, string-tension]
- **Source:** lesson-notes

**Front:** **JEE Trap Alert:** A student assumes that whenever a string passes over a pulley in a multi-block system, the string tension is identical on both sides ($T_1 = T_2$). Under what physical condition is this assumption **false**, and what is the consequence?

**Hint:** Think about whether the pulley is ideal (massless) or real (inertial with mass).

**Solution:**
**Answer:** 
- **Trap:** Assuming equal tensions when the pulley has mass and a rough rim.
- **Correction:** If the pulley has mass and a rough surface ($I \neq 0$), a non-zero net torque is required to rotate it ($\tau = I\alpha$), which means $T_1 \neq T_2$. Equal tensions occur only for ideal massless or frictionless pulleys.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, hinge-force, release-instant]
- **Source:** lesson-notes

**Front:** **JEE Trap Alert:** When a uniform rod is released from rest in a horizontal position from an end hinge, a student sets the radial hinge force $N_1 = 0$ because the angular speed $\omega = 0$ at the instant of release. Is this correct? Explain.

**Hint:** Check whether gravity has a component along the rod when it is horizontal.

**Solution:**
**Answer:** 
- **Trap:** Assuming $N_1 = 0$ simply because $\omega = 0$.
- **Correction:** When the rod is horizontal ($\theta = 0^\circ$), gravity acts perpendicular to the rod, so $\sin 0^\circ = 0 \implies N_1 = 0$ **only** at that exact instant. However, as soon as the rod rotates to an angle $\theta > 0$, gravity has a component $mg\sin\theta$ along the rod, so the radial hinge force becomes $N_1 = mg\sin\theta + m\omega^2 \frac{l}{2}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram-analysis, force-decomposition, fixed-axis]
- **Source:** lesson-notes
- **Asset:** assets/torque-fixed-axis-svg.webp

**Front:** Referring to the force decomposition diagram for a particle rotating about a fixed axis, explain why the radial force component generates zero torque while the tangential component generates torque $m_i r_i^2 \alpha$.

**Hint:** Inspect the line of action and angle with respect to the rotation axis $AB$.

**Solution:**
**Answer:** 
1. The radial force points directly toward the axis $AB$, intersecting it with zero lever arm, yielding zero torque.
2. The tangential force acts perpendicular to the radial line at distance $r_i$ from the axis, producing a torque magnitude of $(m_i r_i \alpha) \times r_i = m_i r_i^2 \alpha$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, rod-hinge-acceleration, mcq-practice]
- **Source:** lesson-notes

**Front:** A uniform rod of mass $M$ and length $L$ is hinged at a distance $L/4$ from one end and held horizontal. What is its angular acceleration immediately after release? (Recap from lesson quiz)

**Hint:** Use $d = L/2 - L/4 = L/4$ and parallel-axis theorem $I_O = \frac{ML^2}{12} + M(L/4)^2$.

**Solution:**
**Answer:** 
1. Distance from hinge to CM is $d = \frac{L}{4}$.
2. Moment of inertia about hinge: $I_O = \frac{ML^2}{12} + M\left(\frac{L}{4}\right)^2 = \frac{7ML^2}{48}$.
3. Torque about hinge: $\tau = Mg\frac{L}{4}$.
4. Angular acceleration: $\alpha = \frac{Mg(L/4)}{7ML^2/48} = \frac{12g}{7L}$.
