## Introduction

Think about pushing open a heavy wooden door, watching a ceiling fan spin up when you flip the switch, or seeing a playground merry-go-round pick up speed. In every one of these everyday situations, an object is not sliding across a floor it is **rotating about a fixed axis** (the door hinges, the ceiling fan shaft, or the central pole of the merry-go-round).

Why does this matter? In pure translational motion, every point on an object moves along parallel paths with the same velocity and acceleration, so Newton's second law $\vec{F}_{\text{ext}} = M\vec{a}_{\text{CM}}$ tells the whole story. In fixed-axis rotation, however, particles at different distances from the axis travel in circles of different radii at different speeds. To predict how fast a hinged rod swings down, how quickly an Atwood machine with a heavy pulley accelerates, or what force the hinges must withstand without breaking, we need the rotational counterpart of Newton's second law.

**Prerequisites:** Before diving in, you should be comfortable with:
- Rotational kinematics ($\theta$, $\omega$, $\alpha$, and $v = \omega r$, $a_t = \alpha r$, $a_c = \omega^2 r$)
- Computing the moment of inertia $I$ of standard bodies (ring, disc, rod, square plate) and applying the parallel-axis theorem ($I = I_{\text{CM}} + Md^2$)
- Definition of torque ($\vec{\tau} = \vec{r} \times \vec{F}$) and work-energy conservation

## Torque and Angular Acceleration About a Fixed Axis

When you push a door near its handle, it swings open much more easily than when you push near the hinges with the same force. Even though the force is identical, the *rotational effect* the torque depends on how far from the axis you apply it. Let us turn this intuition into an exact equation for any rigid body rotating about a fixed axis $AB$.

![Diagram showing a force applied to a particle rotating about a fixed axis, decomposed into radial and tangential components.](assets/torque-fixed-axis-svg.webp)
*Figure: Force decomposition into perpendicular (tangential) and radial components for a particle rotating about a fixed axis.*

Consider a rigid body of arbitrary shape rotating about a fixed axis $AB$. Pick a tiny particle $P$ of mass $m_i$ inside the body, located at a perpendicular distance $r_i$ from the axis $AB$. As the body rotates with angular speed $\omega$ and angular acceleration $\alpha$, every particle moves in a circle centered on $AB$:

1. **Radial (centripetal) acceleration:** The particle accelerates toward the axis with $a_{r,i} = \frac{v_i^2}{r_i} = \omega^2 r_i$. Therefore, the radial force acting on it is:

$$
F_{r,i} = m_i \omega^2 r_i
$$

2. **Tangential acceleration:** The particle's speed changes at the rate $a_{t,i} = \frac{d|v_i|}{dt} = r_i \frac{d\omega}{dt} = r_i \alpha$. Therefore, the tangential force acting on it is:

$$
F_{t,i} = m_i r_i \alpha
$$

Now let us find the torque of these two force components about the fixed axis $AB$:
- The radial force $m_i \omega^2 r_i$ points directly toward the axis $AB$, so its line of action intersects the axis. Its torque about $AB$ is **zero**.
- The tangential force $m_i r_i \alpha$ is perpendicular to both the radial line and the axis $AB$ (skew and perpendicular to the axis). Its torque about $AB$ is:

$$
\tau_i = (m_i r_i \alpha) \times r_i = m_i r_i^2 \alpha
$$

Because the body is rigid, every particle shares the exact same angular acceleration $\alpha$. Summing the torques over all particles in the body gives the total torque about $AB$:

$$
\tau_{\text{total}} = \sum_{i} m_i r_i^2 \alpha = \left(\sum_{i} m_i r_i^2\right) \alpha = I \alpha
$$

where $I = \sum_i m_i r_i^2$ is the **moment of inertia** of the body about the axis of rotation $AB$. Since internal action-reaction forces between particles occur in equal and opposite collinear pairs, their torques cancel out. Only external forces contribute to the net torque about the hinge axis:

$$
\tau_{\text{ext, hinge}} = I_{\text{hinge}} \alpha
$$

Here, $\tau_{\text{ext, hinge}}$ is the resultant external torque acting on the body about the axis of rotation, $I_{\text{hinge}}$ is the moment of inertia about that same axis, and $\alpha$ is the angular acceleration of the body.

## Translational Dynamics of the Center of Mass in Fixed-Axis Rotation

Even though a hinged body is pinned in place and cannot fly away, its **center of mass (CM)** still moves along a circular arc if the axis does not pass through the CM. That means Newton's translational laws still apply to the system as a whole!

For any rigid body of total mass $M$ rotating about a fixed axis, the total linear momentum $\vec{P}$ and net external force $\vec{F}_{\text{ext}}$ are governed by the motion of the center of mass:

$$
\vec{P} = M\vec{v}_{\text{CM}}
$$

$$
\vec{F}_{\text{ext}} = M\vec{a}_{\text{CM}}
$$

Since the center of mass moves in a circle of radius $r_{\text{CM}}$ around the fixed axis, its acceleration $\vec{a}_{\text{CM}}$ has two perpendicular components: one pointing toward the axis (centripetal) and one tangent to the circular path (tangential). Correspondingly, the net external force on the body (including gravity and the hinge reaction) has two components:

- **Centripetal (radial) force component:**

$$
F_C = m a_C = \frac{m v_{\text{CM}}^2}{r_{\text{CM}}} = m \omega^2 r_{\text{CM}}
$$

- **Tangential force component:**

$$
F_t = m a_t = m \alpha r_{\text{CM}}
$$

Notice two important physical cases that follow directly from $\vec{F}_{\text{ext}} = M\vec{a}_{\text{CM}}$:
- **Axis passes through the CM ($r_{\text{CM}} = 0$):** Here $a_{\text{CM}} = 0$, so the net external force on the body is **zero** ($\vec{F}_{\text{ext}} = \vec{0}$). Even with zero net force, the angular velocity $\omega$ can still vary if there is a net external torque (for example, a symmetric wheel spun up by a couple).
- **Axis does NOT pass through the CM ($r_{\text{CM}} \neq 0$):** Here the net external force is **not zero** ($\vec{F}_{\text{ext}} \neq \vec{0}$), because at least a centripetal force $m\omega^2 r_{\text{CM}}$ is needed to keep the CM moving in a circle. In this situation, it is still possible for the angular velocity $\omega$ to be constant (for instance, when $\alpha = 0$ so $F_t = 0$, while $F_C \neq 0$).

## Rotational Kinetic Energy and Mechanical Energy Conservation

A spinning flywheel stores energy even when its center stays in one place. Why? Because every individual particle in the body is moving!

If a rigid body rotates about a fixed axis with angular speed $\omega$, the $i$-th particle at perpendicular distance $r_i$ from the axis moves with speed $v_i = \omega r_i$. Summing the kinetic energies of all particles gives the total **rotational kinetic energy**:

$$
KE = \frac{1}{2} m_1 v_1^2 + \frac{1}{2} m_2 v_2^2 + \dots = \frac{1}{2} (m_1 r_1^2 + m_2 r_2^2 + \dots) \omega^2 = \frac{1}{2} I \omega^2
$$

When a hinged body swings in a vertical plane under gravity, its gravitational potential energy depends on the vertical height $h_{\text{CM}}$ of its center of mass:

$$
U = M g h_{\text{CM}}
$$

By the work-energy theorem, $W_g + W_H = KE_f - KE_i$. Because the hinge is fixed (zero displacement at the point of application), the **hinge reaction force does zero work** ($W_H = 0$). Therefore, total mechanical energy is conserved as the body swings:

$$
KE_i + U_i = KE_f + U_f
$$

## Angular Acceleration of Hinged Bodies Just After Release

Suppose you hold a rigid body horizontally from a hinge $O$ and let go. At the very instant of release, the angular speed is still zero ($\omega = 0$), so there is no centripetal acceleration yet only gravitational torque acts about the hinge to produce an initial angular acceleration $\alpha$.

![Thin uniform rod of length L rotating about an axis perpendicular to its length through one end.](assets/rod-hinged-end-svg.webp)
*Figure: A uniform rod rotating about a fixed axis perpendicular to its length.*

### Step-by-Step Method

1. Find the moment of inertia $I_O$ about the hinge axis using the parallel-axis theorem ($I_O = I_{\text{CM}} + Md^2$).
2. Compute the torque about the hinge $O$. Since the hinge force passes through $O$, $\tau_{H/O} = 0$. Gravity acts at the CM, giving $\tau_{mg/O} = mg \, r_{\perp}$.
3. Apply $\tau_{\text{ext}, O} = I_O \alpha$ to solve for $\alpha$.

Let us compare four classic hinged bodies released from a horizontal position (taking clockwise rotation as positive):

| Body (Mass $m$) | Axis Location | $I_O$ About Hinge | Torque $\tau_{mg/O}$ | Initial $\alpha$ |
| :--- | :--- | :--- | :--- | :--- |
| Uniform Disc (radius $R$) | Rim, perpendicular to plane | $\frac{1}{2}mR^2 + mR^2 = \frac{3}{2}mR^2$ | $mgR$ | $\frac{2g}{3R}$ |
| Uniform Disc (radius $R$) | Rim, tangent in plane | $\frac{1}{4}mR^2 + mR^2 = \frac{5}{4}mR^2$ | $mgR$ | $\frac{4g}{5R}$ |
| Uniform Ring (radius $R$) | Rim, perpendicular to plane | $mR^2 + mR^2 = 2mR^2$ | $mgR$ | $\frac{g}{2R}$ |
| Square Plate (side $a$) | Corner, perpendicular to plane | $\frac{ma^2}{6} + m\left(\frac{a}{\sqrt{2}}\right)^2 = \frac{2}{3}ma^2$ | $mg\frac{a}{\sqrt{2}}$ | $\frac{3g}{2\sqrt{2}a}$ |
| Uniform Rod (length $L$) | At distance $L/4$ from one end | $\frac{mL^2}{12} + m\left(\frac{L}{4}\right)^2 = \frac{7}{48}mL^2$ | $mg\frac{L}{4}$ | $\frac{12g}{7L}$ |

## Angular Acceleration of an Inertial Rough Pulley

In introductory mechanics, pulleys are often treated as massless and frictionless, which forces the string tension to be identical on both sides. In reality, a pulley has mass $M$, radius $R$, and moment of inertia $I$, and its rim is **rough** so the string does not slip on it.

![Atwood machine diagram showing two masses connected by a string over a pulley.](content/jee/physics/newtons-laws-of-motion-and-friction/assets/atwood-machine.webp)
*Figure: Two blocks connected over an inertial rough pulley where differing string tensions produce angular acceleration.*

If the string accelerates without slipping over a rough inertial pulley, the pulley must rotate with angular acceleration $\alpha = \frac{a}{R}$. For the pulley to have a non-zero angular acceleration, there must be a net torque on it meaning the tensions on the two sides of the pulley **cannot be equal** ($T_1 \neq T_2$):

$$
(T_{\text{driving}} - T_{\text{opposing}}) R = I \alpha
$$

Together with the translational equations $F_{\text{net}} = ma$ for each hanging or sliding block and the no-slipping constraint $a = \alpha R$, you can solve for $a$, $\alpha$, and both tensions $T_1$ and $T_2$.

## Hinge Force on a Uniform Rod Rotating in a Vertical Plane

When a uniform rod of mass $m$ and length $L$ is hinged at one end and rotates in a vertical plane, the hinge exerts a reaction force $\vec{H}$ to keep the pivot fixed. How do we find $\vec{H}$ at any instant?

![Rigid body pivoted at a hinge point and swinging in a vertical plane under gravity acting at its center of mass.](content/jee/physics/simple-harmonic-motion-shm/assets/compound-pendulum.webp)
*Figure: A rigid body pivoted at a fixed hinge swinging in a vertical plane under gravity.*

Instead of trying to guess the direction of $\vec{H}$, break the motion of the rod's center of mass (located at distance $r_{\text{CM}} = \frac{L}{2}$ from the hinge) into two perpendicular directions: **parallel to the rod** (radial, toward the hinge) and **perpendicular to the rod** (tangential).

The net force components acting on the center of mass must equal $m\vec{a}_{\text{CM}}$:

$$
F_{\parallel, \text{net}} = m \omega^2 \frac{L}{2}
$$

$$
F_{\perp, \text{net}} = m \alpha \frac{L}{2}
$$

If only the hinge force acts (for example, rotation in a horizontal plane with no gravity in that plane), the magnitude of the hinge force is simply:

$$
F_H = \sqrt{F_{\parallel}^2 + F_{\perp}^2}
$$

When the rod rotates in a **vertical plane** under gravity at an angle $\theta$ below the horizontal, let $N_1$ be the hinge force component along the rod (toward the hinge) and $N_2$ be the hinge force component perpendicular to the rod (upward/opposing gravity's perpendicular component). Applying $\vec{F}_{\text{ext}} = m\vec{a}_{\text{CM}}$:

1. **Along the rod (radial):**

$$
N_1 - mg \sin\theta = m \omega^2 \frac{L}{2}
$$

2. **Perpendicular to the rod (tangential):**

$$
mg \cos\theta - N_2 = m \alpha \frac{L}{2}
$$

The total hinge reaction force magnitude is then:

$$
H = \sqrt{N_1^2 + N_2^2}
$$

To evaluate $N_1$ and $N_2$ at any angle $\theta$, you find $\alpha$ from $\tau_O = I_O \alpha$ and $\omega^2$ from conservation of mechanical energy.

## Progressive Worked Examples

### Example 1: Hinged Uniform Rod Released Horizontally

**Idea / Strategy:** Use $\tau_O = I_O \alpha$ about the hinge to find the initial angular acceleration $\alpha$, and then use $a_t = \alpha r$ to find the tangential accelerations of points at different distances from the hinge.

A uniform rod of mass $m$ and length $l$ is hinged at one end $O$ and held horizontal. Find its angular acceleration just after release, as well as the tangential accelerations of point $A$ (at distance $l/4$ from $O$) and point $B$ (at the midpoint, distance $l/2$ from $O$).

1. **Moment of inertia about $O$:** For a uniform rod hinged at one end, $I_O = \frac{ml^2}{3}$.
2. **Torque about $O$:** The hinge force passes through $O$ ($\tau_{H/O} = 0$). Gravity $mg$ acts downward at the midpoint $l/2$:

$$
\tau_{mg/O} = mg \frac{l}{2}
$$

3. **Angular acceleration:** Applying $\tau_{\text{ext}, O} = I_O \alpha$:

$$
mg \frac{l}{2} = \frac{ml^2}{3} \alpha \implies \alpha = \frac{3g}{2l}
$$

4. **Tangential accelerations of $A$ and $B$:**

$$
a_A = \alpha \left(\frac{l}{4}\right) = \left(\frac{3g}{2l}\right)\left(\frac{l}{4}\right) = \frac{3g}{8}
$$

$$
a_B = \alpha \left(\frac{l}{2}\right) = \left(\frac{3g}{2l}\right)\left(\frac{l}{2}\right) = \frac{3g}{4}
$$

### Example 2: Hinged Disc, Square Plate, Ring, and Rod at $L/4$

**Idea / Strategy:** For each body released from a horizontal position, compute $I_O = I_{\text{CM}} + Md^2$ about the hinge $O$ and equate $mg d$ to $I_O \alpha$.

Find the angular acceleration immediately after release for:
1. A uniform disc ($m, R$) hinged at its rim with the axis perpendicular to its plane.
2. A uniform square plate ($m, a$) hinged at one corner with the axis perpendicular to its plane.
3. A uniform disc ($m, R$) hinged at its rim with the axis tangent to the rim in the plane of the disc.
4. A uniform rod ($M, L$) hinged at a distance $L/4$ from one end.

**Part 1 (Disc, perpendicular axis):**

$$
I_O = \frac{1}{2}mR^2 + mR^2 = \frac{3}{2}mR^2
$$

$$
mgR = \frac{3}{2}mR^2 \alpha \implies \alpha = \frac{2g}{3R}
$$

**Part 2 (Square plate, corner axis):** The distance from a corner to the center of the square is $d = \frac{a}{\sqrt{2}}$, and $I_{\text{CM}} = \frac{ma^2}{6}$.

$$
I_O = \frac{ma^2}{6} + m\left(\frac{a}{\sqrt{2}}\right)^2 = \frac{ma^2}{6} + \frac{ma^2}{2} = \frac{4}{6}ma^2 = \frac{2}{3}ma^2
$$

$$
mg\left(\frac{a}{\sqrt{2}}\right) = \frac{2}{3}ma^2 \alpha \implies \alpha = \frac{3g}{2\sqrt{2}a}
$$

**Part 3 (Disc, in-plane tangent axis):** The moment of inertia about a diameter is $\frac{1}{4}mR^2$.

$$
I_O = \frac{1}{4}mR^2 + mR^2 = \frac{5}{4}mR^2
$$

$$
mgR = \frac{5}{4}mR^2 \alpha \implies \alpha = \frac{4g}{5R}
$$

**Part 4 (Rod hinged at $L/4$ from one end):** The distance from the hinge $O$ to the CM (at $L/2$) is $d = \frac{L}{2} - \frac{L}{4} = \frac{L}{4}$.

$$
I_O = \frac{ML^2}{12} + M\left(\frac{L}{4}\right)^2 = \frac{ML^2}{12} + \frac{ML^2}{16} = \frac{7ML^2}{48}
$$

$$
Mg\left(\frac{L}{4}\right) = \frac{7ML^2}{48} \alpha \implies \alpha = \frac{12g}{7L}
$$

*(Note: For a uniform ring of mass $m$ and radius $R$ hinged at its rim with the axis perpendicular to its plane, $I_O = mR^2 + mR^2 = 2mR^2$, giving $\alpha = \frac{g}{2R}$.)*

### Example 3: Inertial Rough Pulley on an Inclined Plane

**Idea / Strategy:** Write Newton's second law for each block, write $\tau = I\alpha$ for the rough pulley using distinct tensions $T_1$ and $T_2$, and link them with the no-slipping condition $a = R\alpha$.

A block of mass $m$ on a smooth $30^\circ$ incline is connected by a light string over a rough disc pulley of mass $M$ and radius $R$ to a hanging block of mass $2m$. Assuming no slipping between the string and pulley, find the acceleration $a$ of the blocks.

1. **Equation for block $m$ (moving up the incline):**

$$
T_1 - mg \sin 30^\circ = ma \quad \text{...(1)}
$$

2. **Equation for block $2m$ (moving downward):**

$$
2mg - T_2 = 2ma \quad \text{...(2)}
$$

3. **Rotational equation for the disc pulley ($I = \frac{1}{2}MR^2$):**

$$
(T_2 - T_1)R = I\alpha = \left(\frac{1}{2}MR^2\right)\left(\frac{a}{R}\right) \implies T_2 - T_1 = \frac{M}{2}a \quad \text{...(3)}
$$

4. **Solve by adding (1), (2), and (3):**

$$
2mg - mg \sin 30^\circ = \left(m + 2m + \frac{M}{2}\right)a
$$

$$
2mg - \frac{1}{2}mg = \left(3m + \frac{M}{2}\right)a \implies \frac{3}{2}mg = \left(\frac{6m + M}{2}\right)a
$$

$$
a = \frac{3mg}{6m + M}
$$

### Example 4: Hinge Force on a Rod Rotating in a Vertical Plane

**Idea / Strategy:** Find $\alpha$ from torque about the hinge and $\omega^2$ from energy conservation at angle $\theta$ below the horizontal, then solve for the radial ($N_1$) and tangential ($N_2$) hinge force components.

A uniform rod of mass $m$ and length $l$ is hinged at one end and released from a horizontal position. Find the hinge force components $N_1$ (along the rod) and $N_2$ (perpendicular to the rod) when the rod makes an angle $\theta$ below the horizontal.

1. **Angular acceleration at angle $\theta$:**

$$
mg \cos\theta \left(\frac{l}{2}\right) = \frac{ml^2}{3}\alpha \implies \alpha = \frac{3g \cos\theta}{2l}
$$

2. **Angular speed $\omega$ from mechanical energy conservation:** The CM drops by a vertical height $\frac{l}{2}\sin\theta$:

$$
mg\left(\frac{l}{2}\sin\theta\right) = \frac{1}{2}\left(\frac{ml^2}{3}\right)\omega^2 \implies \omega^2 = \frac{3g \sin\theta}{l}
$$

3. **Radial and tangential accelerations of the CM:**

$$
a_r = \omega^2 \frac{l}{2} = \frac{3g \sin\theta}{2}, \qquad a_t = \alpha \frac{l}{2} = \frac{3g \cos\theta}{4}
$$

4. **Hinge force components:**

$$
N_1 - mg\sin\theta = m a_r = \frac{3mg\sin\theta}{2} \implies N_1 = \frac{5mg\sin\theta}{2}
$$

$$
mg\cos\theta - N_2 = m a_t = \frac{3mg\cos\theta}{4} \implies N_2 = \frac{mg\cos\theta}{4}
$$

$$
N = \sqrt{N_1^2 + N_2^2} = \frac{mg}{4}\sqrt{100\sin^2\theta + \cos^2\theta}
$$

*(Special case: If the rod is released from rest at $\theta = 37^\circ$ below the horizontal, then at the instant of release $\omega = 0$, so $N_1 = mg\sin 37^\circ = \frac{3mg}{5}$? Wait careful with component labels! At $\theta = 37^\circ$ immediately after release with $\omega = 0$, the radial acceleration is zero so the radial hinge force balances $mg\sin 37^\circ = \frac{3mg}{5}$, while the tangential hinge force satisfies $mg\cos 37^\circ - N_{\perp} = m\left(\frac{3g\cos 37^\circ}{4}\right) \implies N_{\perp} = \frac{mg\cos 37^\circ}{4} = \frac{mg}{5}$, giving total hinge force $N = \sqrt{\left(\frac{3mg}{5}\right)^2 + \left(\frac{mg}{5}\right)^2} = \frac{mg\sqrt{10}}{5}$.)*

### Example 5: Disc Hinged Along a Chord $PQ$ at Distance $R/4$ from Center

**Idea / Strategy:** Compute the total moment of inertia $I_{PQ}$ of the disc-plus-particle system about the chord $PQ$ using the parallel-axis theorem, then equate the total loss in gravitational potential energy to the rotational kinetic energy $\frac{1}{2} I_{PQ} \omega^2$.

A uniform circular disc has radius $R$ and mass $m$. A particle also of mass $m$ is fixed at a point $A$ on the edge of the disc. The disc can rotate freely about a fixed horizontal chord $PQ$ at a distance $R/4$ from the center $C$ of the disc, with line $AC$ perpendicular to $PQ$. Initially, the disc is held vertical with $A$ at its highest position (distance $R + \frac{R}{4} = \frac{5R}{4}$ above $PQ$). It is released from rest and rotates about $PQ$. Find the angular speed $\omega$ and linear speed $v_A$ of the particle when it reaches its lowest position.

1. **Moment of inertia of the disc about chord $PQ$:** The moment of inertia of a disc about a diameter is $\frac{1}{4}mR^2$. By the parallel-axis theorem for a parallel chord at distance $R/4$ from $C$:

$$
I_{\text{disc}, PQ} = \frac{1}{4}mR^2 + m\left(\frac{R}{4}\right)^2 = \frac{1}{4}mR^2 + \frac{1}{16}mR^2 = \frac{5}{16}mR^2
$$

2. **Moment of inertia of the particle $A$ about $PQ$:** Since $A$ is at distance $R + \frac{R}{4} = \frac{5R}{4}$ from $PQ$:

$$
I_{\text{particle}, PQ} = m\left(\frac{5R}{4}\right)^2 = \frac{25}{16}mR^2
$$

3. **Total moment of inertia about $PQ$:**

$$
I_{PQ} = \frac{5}{16}mR^2 + \frac{25}{16}mR^2 = \frac{30}{16}mR^2 = \frac{15}{8}mR^2
$$

4. **Conservation of mechanical energy:** From highest to lowest position:
   - The center of the disc $C$ drops from $\frac{R}{4}$ above $PQ$ to $\frac{R}{4}$ below $PQ$, a vertical drop of $\frac{R}{2}$.
   - The particle $A$ drops from $\frac{5R}{4}$ above $PQ$ to $\frac{5R}{4}$ below $PQ$, a vertical drop of $\frac{5R}{2}$.
   - Total loss in gravitational potential energy:

$$
\Delta U = mg\left(\frac{R}{2}\right) + mg\left(\frac{5R}{2}\right) = 3mgR
$$

Equating $\Delta U$ to the rotational kinetic energy $\frac{1}{2} I_{PQ} \omega^2$:

$$
3mgR = \frac{1}{2} \left(\frac{15}{8}mR^2\right) \omega^2 = \frac{15}{16}mR^2 \omega^2
$$

$$
\omega^2 = \frac{48g}{15R} \implies \omega = \sqrt{\frac{48g}{15R}} = \sqrt{\frac{16g}{5R}}
$$

5. **Linear speed of particle $A$ at the lowest position:**

$$
v_A = \omega \left(\frac{5R}{4}\right) = \frac{5R}{4} \sqrt{\frac{16g}{5R}} = \sqrt{5gR}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Rotational Equation of Motion | $\tau_{\text{ext, hinge}} = I_{\text{hinge}} \alpha$ | Net external torque ($\text{N}\cdot\text{m}$) equals moment of inertia ($\text{kg}\cdot\text{m}^2$) times angular acceleration ($\text{rad/s}^2$) |
| Linear Momentum of CM | $\vec{P} = M\vec{v}_{\text{CM}}$ | Total linear momentum ($\text{kg}\cdot\text{m/s}$) of a rigid body of mass $M$ |
| Centripetal Force on CM | $F_C = m \omega^2 r_{\text{CM}}$ | Radial inward force component ($\text{N}$) on the center of mass |
| Tangential Force on CM | $F_t = m \alpha r_{\text{CM}}$ | Tangential force component ($\text{N}$) on the center of mass |
| Rotational Kinetic Energy | $KE = \frac{1}{2} I \omega^2$ | Kinetic energy ($\text{J}$) of a rigid body rotating about a fixed axis |
| Rod Hinged at $L/4$ (Release) | $\alpha = \frac{12g}{7L}$ | Initial angular acceleration ($\text{rad/s}^2$) when released from horizontal |
| Hinge Force Magnitude | $F_H = \sqrt{F_{\parallel}^2 + F_{\perp}^2}$ | Resultant hinge reaction ($\text{N}$) from radial ($F_{\parallel}$) and tangential ($F_{\perp}$) components |

## Common Mistakes and JEE Traps

1. **Assuming tension is the same on both sides of a rough inertial pulley:**
   - **Wrong:** Setting $T_1 = T_2 = T$ when the pulley has mass $M$ and moment of inertia $I$.
   - **Right:** A rough inertial pulley needs a net torque $(T_2 - T_1)R = I\alpha$ to accelerate, so $T_1 \neq T_2$. Only a massless or frictionless pulley has equal tension on both sides.

2. **Forgetting to include the hinge reaction in $\vec{F}_{\text{ext}} = M\vec{a}_{\text{CM}}$:**
   - **Wrong:** Writing $mg = M a_{\text{CM}}$ for a hinged rod swinging in a vertical plane.
   - **Right:** The hinge exerts an external reaction force $\vec{H}$ on the rod! While $\vec{H}$ produces zero torque about the hinge ($\tau_{H/O} = 0$) and does zero work ($W_H = 0$), it **must** be included in the translational force equation $\vec{H} + m\vec{g} = M\vec{a}_{\text{CM}}$.

3. **Using $I_{\text{CM}}$ instead of $I_{\text{hinge}}$ in $\tau = I\alpha$ and $KE = \frac{1}{2}I\omega^2$:**
   - **Wrong:** Using $\frac{mL^2}{12}$ for a rod hinged at one end or at $L/4$.
   - **Right:** Always compute $I_{\text{hinge}}$ about the **actual axis of rotation** using the parallel-axis theorem $I_{\text{hinge}} = I_{\text{CM}} + Md^2$.

4. **Using $\alpha = \text{constant}$ throughout a vertical swing:**
   - **Wrong:** Using $\omega^2 = 2\alpha \theta$ as a hinged rod swings from horizontal to vertical.
   - **Right:** Because the gravitational torque $\tau = mg\frac{L}{2}\cos\theta$ changes with $\theta$, $\alpha$ is NOT constant. Always use mechanical energy conservation to find $\omega$ at a new angle $\theta$.

## Quick Check (Try It Yourself)

**Question 1:** A uniform rod of mass $M$ and length $L$ is hinged at one end and released from rest in a horizontal position. What is the initial tangential acceleration of its free end?

<details>
<summary>Show Answer & Explanation</summary>

At the instant of release from horizontal, the torque about the hinge is $\tau = Mg\frac{L}{2}$ and $I_O = \frac{ML^2}{3}$. Thus:

$$\alpha = \frac{\tau}{I_O} = \frac{Mg(L/2)}{ML^2/3} = \frac{3g}{2L}$$

The free end is at distance $r = L$ from the hinge, so its tangential acceleration is:

$$a_t = \alpha L = \left(\frac{3g}{2L}\right) L = \frac{3g}{2}$$

</details>

**Question 2:** Two blocks of masses $2\text{ kg}$ and $3\text{ kg}$ hang from a light string passing without slipping over a rough pulley of radius $R$ and moment of inertia $I$. Write the expression for the linear acceleration $a$ of the blocks in terms of $g$, $I$, and $R$.

<details>
<summary>Show Answer & Explanation</summary>

Let $T_1$ be the tension on the $3\text{ kg}$ side and $T_2$ on the $2\text{ kg}$ side. The equations of motion are:

$$3g - T_1 = 3a, \qquad T_2 - 2g = 2a, \qquad (T_1 - T_2)R = I\alpha = I\frac{a}{R}$$

Adding the three equations (after dividing the third by $R$):

$$3g - 2g = \left(3 + 2 + \frac{I}{R^2}\right)a \implies a = \frac{g}{5 + \frac{I}{R^2}}$$

</details>

**Question 3:** A uniform rod of mass $m$ and length $L$ is hinged at one end and released from a horizontal position. What is the magnitude of the hinge reaction force just after release?

<details>
<summary>Show Answer & Explanation</summary>

Immediately after release ($\theta = 0$), $\omega = 0$, so the radial (parallel) component of the hinge force is $N_1 = 0$. The angular acceleration is $\alpha = \frac{3g}{2L}$, so the tangential acceleration of the CM is $a_t = \alpha \frac{L}{2} = \frac{3g}{4}$. From $mg - N_2 = m a_t$:

$$N_2 = mg - \frac{3mg}{4} = \frac{mg}{4}$$

Therefore, the magnitude of the hinge force is $H = \frac{mg}{4}$ (directed upward).

</details>

