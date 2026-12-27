## Introduction

Why does a spinning ice skater speed up when she pulls her arms in, and why does a door swing open faster when you push near the handle rather than near the hinges? Both phenomena are governed by **angular momentum** and **angular impulse** the rotational counterparts of linear momentum and linear impulse. Understanding how angular momentum is defined, when it is conserved, and how sudden impacts (collisions) transfer rotational motion is essential for analyzing everything from planetary orbits and gyroscopes to hinged rods and rotating turntables.

Before diving in, make sure you are comfortable with **cross products of vectors**, **moment of inertia ($I$)** of standard rigid bodies (such as a rod, ring, and disc), and the basics of **torque ($\vec{\tau} = \vec{r} \times \vec{F}$)** and **linear impulse-momentum**.

---

## Angular Momentum of a Particle

Imagine a particle moving in a straight line past a fixed reference point $O$. Even though the particle is not moving in a circle, it still possesses a rotational "twist" or tendency to sweep around $O$. This quantity is its **angular momentum** about $O$.

![2D diagram breaking velocity into parallel and perpendicular components relative to position vector r](assets/angular-momentum-2d-components.webp)
*Figure: Resolving velocity into parallel and perpendicular components to compute L = r p_perp.*

![3D vector diagram showing position vector r, linear momentum p, and angular momentum L = r cross p](assets/angular-momentum-vector.webp)
*Figure: Angular momentum L is perpendicular to the plane containing the position vector r and momentum vector p.*

The angular momentum $\vec{L}$ of a particle of linear momentum $\vec{P} = m\vec{v}$ about a reference point $O$ is defined as the cross product of its position vector $\vec{r}$ (measured from $O$ to the particle) and its linear momentum $\vec{P}$:

$$
\vec{L} = \vec{r} \times \vec{P}
$$

The magnitude of $\vec{L}$ can be written in three equivalent ways depending on which geometric quantity is easiest to find:

$$
L = r P \sin\theta = r_\perp P = P_\perp r
$$

Here:
- $\theta$ is the angle between $\vec{r}$ and $\vec{P}$.
- $r_\perp = r \sin\theta$ is the **perpendicular distance** from the reference point $O$ to the line of motion of the particle (the lever arm).
- $P_\perp = P \sin\theta$ is the component of momentum perpendicular to $\vec{r}$.
- The SI unit of angular momentum is $\text{kg m}^2/\text{s}$ (also written as $\text{J s}$).

### Example 1: Angular Momentum of a Projectile

**Idea / Strategy:** Use $L = r_\perp P$ (perpendicular distance from the point of projection times the momentum) at each specified instant of the projectile's flight.

A particle of mass $m$ is projected from horizontal ground with an initial velocity $u$ making an angle $\theta$ with the horizontal. Find the angular momentum of the particle about the point of projection $O$ when:
1. It just starts its motion.
2. It is at the highest point of its path.
3. It just strikes the ground.

**Step 1: At the start of motion (point $O$)**
At the moment of projection, the particle is at $O$, so $\vec{r} = \vec{0}$. Therefore:

$$
L_O = 0
$$

**Step 2: At the highest point (point $A$)**
At the highest point, the vertical velocity is zero, so the velocity is purely horizontal with magnitude $u \cos\theta$. The line of motion is horizontal at a height $H = \frac{u^2 \sin^2\theta}{2g}$ above $O$. Thus, the perpendicular distance from $O$ to the line of motion is $r_\perp = H$:

$$
L_A = H \times (m u \cos\theta) = \left(\frac{u^2 \sin^2\theta}{2g}\right) m u \cos\theta = \frac{m u^3 \sin^2\theta \cos\theta}{2g}
$$

**Step 3: Just as it strikes the ground (point $B$)**
At point $B$, the particle is at a horizontal distance equal to the range $R = \frac{u^2 \sin 2\theta}{g}$ from $O$. Its horizontal velocity component $u \cos\theta$ passes directly through $O$ (giving zero perpendicular distance), while its vertical velocity component $u \sin\theta$ is directed downward at perpendicular distance $R$ from $O$:

$$
L_B = R \times (m u \sin\theta) = \left(\frac{u^2 \sin 2\theta}{g}\right) m u \sin\theta
$$

---

### Example 2: Particle Moving Along a Straight Line

**Idea / Strategy:** Find the perpendicular distance $d$ from the origin to the given straight line, then multiply by the linear momentum $mv$.

A particle of mass $m$ is moving along the line $y = \sqrt{3}x + 10$ with velocity $v$. Find its angular momentum about the origin.

**Step 1: Find the intercepts and slope angle**
At $x = 0$, $y = 10$. At $y = 0$, $x = -\frac{10}{\sqrt{3}}$. The slope of the line is $\tan\alpha = \sqrt{3}$, so the line makes an angle of $60^\circ$ with the $x$-axis.

**Step 2: Calculate the perpendicular distance $d$ from the origin**
Using the right triangle formed by the axes and the line:

$$
d = \frac{10}{\sqrt{3}} \sin 60^\circ = \frac{10}{\sqrt{3}} \times \frac{\sqrt{3}}{2} = 5
$$

**Step 3: Compute the angular momentum**

$$
L = d \times (mv) = 5mv
$$

---

## Angular Momentum of a Rigid Body About a Fixed Axis

A rigid body rotating about a fixed axis $AB$ with angular speed $\omega$ is simply a collection of $n$ particles, each moving in a circle of radius $r_i$ centered on the axis with speed $v_i = \omega r_i$.

Adding the angular momentum of every particle about the axis $AB$:

$$
L_{AB} = L_1 + L_2 + \dots + L_n = m_1 r_1 (\omega r_1) + m_2 r_2 (\omega r_2) + \dots + m_n r_n (\omega r_n)
$$

Factoring out the common angular speed $\omega$:

$$
L_{AB} = \left(\sum_{i=1}^{n} m_i r_i^2\right)\omega = I_H \omega
$$

Here, $I_H$ is the **moment of inertia** of the rigid body about the fixed (hinge) axis of rotation $AB$.

### Example 3: Disc with Attached Particles

**Idea / Strategy:** Total angular momentum about the fixed axis is the sum of the angular momenta of the disc and each attached point mass.

A disc of mass $m$ and radius $R$ is rotating about an axis passing through its center and perpendicular to its plane with angular velocity $\omega$. Two particles of the same mass $m$ are attached diametrically opposite on its circumference. Calculate the angular momentum of the system.

**Step 1: Write the angular momentum of each component**
For the uniform disc about its central perpendicular axis, $I_{\text{disc}} = \frac{1}{2}mR^2$. Each particle at the rim has speed $\omega R$ at distance $R$ from the axis.

**Step 2: Sum the contributions**

$$
L_{\text{sys}} = L_{\text{disc}} + L_{m_1} + L_{m_2} = \left(\frac{mR^2}{2}\right)\omega + m(\omega R)R + m(\omega R)R = \frac{5}{2}mR^2\omega
$$

---

## Angular Momentum of an Inverted Conical Pendulum

In fixed-axis rotation of a symmetric body, $\vec{L}$ points along the axis of rotation. However, when a mass revolves in a circle that does *not* lie in the plane containing the reference point $O$, the angular momentum vector $\vec{L}$ does **not** point along $\vec{\omega}$!

![Conical pendulum geometry showing mass moving in a horizontal circle at angle theta to the vertical](content/jee/physics/circular-motion/assets/conical-pendulum-fbd.webp)
*Figure: Geometry of a conical pendulum where the bob sweeps a horizontal circle at angle theta to the vertical axis.*

Consider an **inverted conical pendulum**: a particle of mass $m$ attached to a massless rod of length $\ell$ hinged at $O$, rotating about the vertical $z$-axis with constant angular velocity $\omega$ while making a constant angle $\theta$ with the vertical.

At the instant the rod lies in the $x$-$z$ plane:
- The position vector of the particle from $O$ is:

$$
\vec{r} = \ell \sin\theta\,\hat{i} + \ell \cos\theta\,\hat{k}
$$

- The particle moves in a horizontal circle of radius $\ell \sin\theta$, so its velocity at this instant points along $+\hat{j}$:

$$
\vec{v} = (\ell \sin\theta)\omega\,\hat{j}
$$

- Computing the cross product $\vec{L} = \vec{r} \times m\vec{v}$:

$$
\vec{L} = (\ell \sin\theta\,\hat{i} + \ell \cos\theta\,\hat{k}) \times m(\ell \sin\theta)\omega\,\hat{j}
$$

Using $\hat{i} \times \hat{j} = \hat{k}$ and $\hat{k} \times \hat{j} = -\hat{i}$:

$$
\vec{L} = m\ell^2 \sin^2\theta\,\omega\,\hat{k} - m\ell^2 \omega \sin\theta \cos\theta\,\hat{i}
$$

**Precession of the $\vec{L}$ Vector:**
Notice that $\vec{L}$ is perpendicular to both $\vec{r}$ and $\vec{p}$. Its magnitude $|\vec{L}| = m\ell^2 \omega \sin\theta$ stays constant, but its direction is continuously changing! As the particle swings around the $z$-axis, the $\vec{L}$ vector sweeps out a cone a motion called **precession**. The vertical ($z$) component $m\ell^2 \sin^2\theta\,\omega\,\hat{k}$ remains constant, while the horizontal component travels around the circle with the particle.

---

## Relation Between Torque and Angular Momentum

In translational motion, net external force equals the rate of change of linear momentum ($\vec{F}_{\text{ext}} = \frac{d\vec{P}}{dt}$). Let us derive the rotational equivalent by differentiating $\vec{L} = \vec{r} \times \vec{P}$ with respect to time in an **inertial frame**:

$$
\frac{d\vec{L}}{dt} = \frac{d}{dt}(\vec{r} \times \vec{P}) = \left(\frac{d\vec{r}}{dt} \times \vec{P}\right) + \left(\vec{r} \times \frac{d\vec{P}}{dt}\right)
$$

Since $\frac{d\vec{r}}{dt} = \vec{V}$ is parallel to $\vec{P} = m\vec{V}$, their cross product $\vec{V} \times \vec{P} = \vec{0}$. Also, in an inertial frame, $\frac{d\vec{P}}{dt} = \vec{F}$, and $\vec{r} \times \vec{F} = \vec{\tau}_{\text{ext}}$. Therefore:

$$
\vec{\tau}_{\text{ext}} = \frac{d\vec{L}}{dt}
$$

Taking the component along any fixed axis of rotation gives:

$$
\tau_{\text{axis}} = \frac{dL_{\text{axis}}}{dt}
$$

*(Important: $\vec{\tau}_{\text{net}} = \frac{d\vec{L}}{dt}$ is valid only in an inertial frame.)*

### Example 4: Disc Under a Time-Varying Tangential Force

**Idea / Strategy:** Equate the net torque about the center to $\frac{dL}{dt} = I\frac{d\omega}{dt}$ and integrate from $t = 0$ to $t$.

A disc of mass $M$ and radius $R$ is free to rotate about an axis passing through its center and perpendicular to its plane. A tangential force $F = 2t$ is applied at the rim. Calculate the angular velocity at time $t$ (starting from rest).

**Step 1: Set up the torque-angular momentum equation**
The torque about the center $O$ is $\tau_{\text{net}} = RF$. Using $\tau_{\text{net}} = \frac{dL}{dt} = I\frac{d\omega}{dt}$ with $I = \frac{MR^2}{2}$:

$$
R F = \left(\frac{MR^2}{2}\right)\frac{d\omega}{dt}
$$

**Step 2: Substitute $F = 2t$ and integrate**

$$
R \int_0^t 2t\,dt = \frac{MR^2}{2} \int_0^\omega d\omega
$$

$$
R t^2 = \frac{MR^2}{2}\omega \implies \omega = \frac{2t^2}{MR}
$$

---

## Conservation of Angular Momentum

From $\tau_{\text{axis}} = \frac{dL_{\text{axis}}}{dt}$, if the net external torque about an axis is zero ($\tau_{\text{axis}} = 0$), then the angular momentum of the system about that axis remains constant:

$$
L_{\text{axis}} = \text{constant} \implies L_i = L_f
$$

In **two-body rotatory systems**, internal forces (like friction between a person and a turntable, or normal forces between sliding rings and a rod) occur in action-reaction pairs that produce **zero net internal torque** about the axis of rotation. Thus, the total angular momentum of the combined system is conserved.

### Two-Body Rotatory Systems

```mermaid
flowchart TD
    A["Check External Torque About Axis"] -->|"tau_axis = 0"| B["Conserve Angular Momentum: L_i = L_f"]
    B --> C["System Initially at Rest: L_i = 0"]
    B --> D["System Initially Rotating: I_i omega_i = I_f omega_f"]
    C --> E["Bodies rotate in opposite directions: I_1 omega_1 = I_2 omega_2"]
    D --> F["Changing I changes omega: e.g. rings sliding or mass sticking"]
```

For an **insect crawling on the rim of a disc** mounted on a frictionless vertical axis $OO'$ (initially at rest), internal friction exerts equal and opposite torques on the insect and the disc. Conserving angular momentum about $OO'$:

$$
\vec{L}_{\text{insect}} + \vec{L}_{\text{disc}} = \vec{0} \implies I_1 \omega_1 = I_2 \omega_2
$$

Differentiating with respect to time gives $I_1 \alpha_1 = I_2 \alpha_2$, and integrating with respect to time gives $I_1 \theta_1 = I_2 \theta_2$.

### Example 5: Man Walking on a Rotating Turntable

**Idea / Strategy:** Because the shaft is frictionless, external torque on the (man + turntable) system about the vertical axis is zero, so total angular momentum remains zero.

A man of mass $100\text{ kg}$ stands at the rim of a turntable of radius $2\text{ m}$ and moment of inertia $4000\text{ kg m}^2$ mounted on a vertical frictionless shaft at its center. The whole system is initially at rest. The man walks along the outer edge of the turntable with a velocity of $1\text{ m/s}$ relative to the earth. Calculate:
1. The angular velocity and direction of rotation of the turntable.
2. The angle through which the turntable rotates when the man reaches his initial position on the turntable.
3. The angle through which the turntable rotates when the man reaches his initial position relative to the earth.

**Step 1: Find the angular velocity of the turntable**
Let the man move anti-clockwise (positive). His angular velocity relative to the earth is $\omega_m = \frac{v}{r} = \frac{1}{2} = 0.5\text{ rad/s}$, and his moment of inertia is $I_m = m r^2 = 100(2)^2 = 400\text{ kg m}^2$. By conservation of angular momentum ($\vec{L}_i = \vec{L}_f$):

$$
0 = I_m \omega_m + I_t \omega_t \implies \omega_t = -\frac{I_m \omega_m}{I_t} = -\frac{100(2)^2(0.5)}{4000} = -\frac{1}{20}\text{ rad/s} = -0.05\text{ rad/s}
$$

The turntable rotates **clockwise** (opposite to the man) at $0.05\text{ rad/s}$.

**Step 2: Angle rotated for one revolution relative to the turntable**
The relative angular displacement is $\theta_{mt} = \theta_m - \theta_t = 2\pi$, so $\omega_m t - \omega_t t = 2\pi$:

$$
t = \frac{2\pi}{\omega_m - \omega_t} = \frac{2\pi}{0.5 - (-0.05)} = \frac{2\pi}{0.55}\text{ s}
$$

The angular displacement of the turntable is:

$$
\theta_t = \omega_t t = -0.05 \times \frac{2\pi}{0.55} = -\frac{2\pi}{11}\text{ rad}
$$

So the turntable rotates through $\frac{2\pi}{11}\text{ rad}$ clockwise.

**Step 3: Angle rotated for one revolution relative to the earth**
Here $\theta_m = 2\pi$, so the time taken is $t = \frac{2\pi}{\omega_m} = \frac{2\pi}{0.5}\text{ s}$. During this time:

$$
\theta_t = \omega_t t = -0.05 \times \frac{2\pi}{0.5} = -\frac{\pi}{5}\text{ rad}
$$

Thus, the turntable rotates through $\frac{\pi}{5}\text{ rad}$ ($36^\circ$) in the clockwise direction.

---

### Example 6: Rings Sliding Outward on a Rotating Rod

**Idea / Strategy:** No external torque acts about the vertical axis, so angular momentum is conserved; since the rings slide smoothly without friction, mechanical energy is also conserved.

A uniform rod of mass $M$ and length $l$ is rotating with angular velocity $\omega$ about a vertical axis through its center. Two rings, each of mass $m$, are initially situated on the axis. As the rod rotates, the rings slide outward. Find:
1. The angular velocity of the rod when the rings reach the ends of the rod.
2. The velocity of the rings when they leave the rod.

**Step 1: Conserve angular momentum when the rings reach the ends ($r = l/2$)**
Initially, the rings are on the axis ($r = 0$), so they contribute zero moment of inertia. When they reach the ends, each ring is at distance $l/2$ from the axis:

$$
\frac{Ml^2}{12}\omega + 0 + 0 = \left(\frac{Ml^2}{12} + m\frac{l^2}{4} + m\frac{l^2}{4}\right)\omega_1
$$

$$
\omega_1 = \frac{\frac{M}{12}\omega}{\frac{M}{12} + \frac{m}{2}} = \frac{M\omega}{M + 6m}
$$

**Step 2: Conserve mechanical energy to find the speed $V$ of each ring**
Total kinetic energy before equals total kinetic energy when the rings reach the ends (note $V^2 = V_\perp^2 + V_\parallel^2$, where $V_\perp = \omega_1 l/2$ is the tangential speed and $V_\parallel$ is the radial speed):

$$
\frac{1}{2}\left(\frac{Ml^2}{12}\right)\omega^2 = \frac{1}{2}\left(\frac{Ml^2}{12}\right)\omega_1^2 + 2\left(\frac{1}{2}mV^2\right)
$$

Substituting $\omega_1 = \frac{M\omega}{M + 6m}$:

$$
\frac{Ml^2\omega^2}{12}\left[1 - \frac{M^2}{(M + 6m)^2}\right] = 2mV^2
$$

$$
V^2 = \frac{Ml^2\omega^2}{24m}\left[\frac{(M + 6m - M)(M + 6m + M)}{(M + 6m)^2}\right] = \frac{Ml^2\omega^2}{24m}\left[\frac{12m(M + 3m)}{(M + 6m)^2}\right]
$$

$$
V = \sqrt{\frac{Ml^2\omega^2(M + 3m)}{2(M + 6m)^2}}
$$

---

## Angular Impulse

Just as a large force acting over a short time produces a linear impulse $\vec{I} = \int \vec{F}\,dt = \Delta\vec{P}$, a torque acting over a time interval produces an **angular impulse** $\vec{J}$:

$$
\vec{J} = \int \vec{\tau}\,dt
$$

The SI unit of angular impulse is $\text{N s m}$. By integrating $\vec{\tau}_{\text{net}} = \frac{d\vec{L}}{dt}$, we obtain the **angular impulse-momentum theorem**:

$$
\vec{J}_{\text{net}} = \vec{L}_f - \vec{L}_i
$$

When a sharp linear impulse $\vec{I}_{\text{linear}}$ is delivered at a position $\vec{r}$ from the reference point, the angular impulse it produces is:

$$
\vec{J} = \vec{r} \times \vec{I}_{\text{linear}}
$$

---

## Rigid Body Collisions

When a moving particle or ball strikes a hinged rigid body, **linear momentum is NOT conserved** because the hinge exerts a large, impulsive reaction force $\vec{I}_H$ during the brief collision. However, since the hinge reaction passes directly through the hinge $O$, its torque and angular impulse about $O$ are **zero**. Therefore, **angular momentum of the (body + particle) system is conserved about the hinge $O$**.

### Example 7: Particle Sticking to a Hinged Rod (End vs. Midpoint)

**Idea / Strategy:** Conserve angular momentum of the (rod + particle) system about the hinge $O$ during the collision, then use linear impulse-momentum on the entire system to find the hinge impulse.

A uniform rod of mass $M$ and length $L$ is hinged at point $O$ (one end). A particle of the same mass $M$ travelling horizontally with velocity $u_0$ strikes the rod and sticks to it.

**Case A: Particle strikes at the far end ($r = L$)**
1. **Angular velocity after collision:** Conserving angular momentum about $O$ ($\tau_{\text{net}, O} = 0$, so $L_i = L_f$):

$$
Mu_0 L + 0 = M(\omega L)L + \frac{ML^2}{3}\omega \implies Mu_0 L = \frac{4}{3}ML^2\omega \implies \omega = \frac{3u_0}{4L}
$$

2. **Impulse on the particle:**

$$
I_{\text{particle}} = P_f - P_i = M\omega L - Mu_0 = M\left(\frac{3u_0}{4}\right) - Mu_0 = -\frac{Mu_0}{4}
$$

3. **Impulse of the hinge force:** Treating (rod + particle) as the system, the net external linear impulse is the hinge impulse $\vec{I}_H = \vec{P}_{f,\text{sys}} - \vec{P}_{i,\text{sys}}$. Since the center of mass of the rod moves at $\omega L/2$:

$$
I_H = \left(M\omega L + M\frac{\omega L}{2}\right) - Mu_0 = M\left(\frac{3u_0}{4}\right) + M\left(\frac{3u_0}{8}\right) - Mu_0 = \frac{Mu_0}{8}\,\hat{i}
$$

**Case B: Particle strikes at the midpoint ($r = L/2$)**
Following the same principle ($L_i = L_f$ about $O$), the initial angular momentum is $Mu_0 \frac{L}{2}$. In the standard formulation where the rod's moment of inertia $\frac{ML^2}{3}$ dominates:

$$
\frac{Mu_0 L}{2} + 0 = 0 + \frac{ML^2}{3}\omega \implies \omega = \frac{3u_0}{2L}
$$

---

### Example 8: Ball Colliding with a Hinged Rod (Coefficient of Restitution $e$)

**Idea / Strategy:** Combine conservation of angular momentum about the hinge $O$ with Newton's law of restitution at the point of contact (the lower end of the rod).

A uniform rod of mass $M$ and length $L$ is suspended from a fixed hinge $O$ and can rotate freely in a vertical plane. A small ball of mass $m$ moving horizontally with velocity $v_0$ strikes the lower end of the rod with coefficient of restitution $e$. Find the velocity of the ball $v_B'$ and the angular velocity of the rod $\omega'$ immediately after impact.

**Step 1: Conserve angular momentum about the hinge $O$**
Weights are finite and contribute negligible impulse during the brief impact, while the hinge reaction has zero angular impulse about $O$:

$$
L_{B1} + L_{R1} = L_{B2} + L_{R2} \implies mv_0 L + 0 = mv_B' L + I_O \omega'
$$

Substituting $I_O = \frac{1}{3}ML^2$:

$$
3mv_B' + ML\omega' = 3mv_0 \quad \text{--- (1)}
$$

**Step 2: Apply the coefficient of restitution equation**
Before impact, the lower end of the rod is at rest; immediately after impact, it moves right with speed $L\omega'$:

$$
e = \frac{v_{\text{rod end}}' - v_B'}{v_0 - 0} \implies L\omega' - v_B' = ev_0 \quad \text{--- (2)}
$$

**Step 3: Solve equations (1) and (2) simultaneously**
From (2), $L\omega' = v_B' + ev_0$. Substituting into (1):

$$
3mv_B' + M(v_B' + ev_0) = 3mv_0 \implies v_B' = \frac{(3m - eM)v_0}{3m + M}
$$

Substituting $v_B'$ back into (2) gives the angular velocity of the rod:

$$
\omega' = \frac{3(1 + e)mv_0}{(3m + M)L}
$$

---

### Example 9: Thin Rod Receiving a Normal Impulse $J$

**Idea / Strategy:** Apply the angular impulse-momentum theorem about the upper hinge to find $L$ and $\omega$, then compute kinetic energy and midpoint velocity.

A thin uniform rod of mass $m$ and length $l$ is free to rotate about its upper end. When at rest, it receives a normal impulse $J$ at its lowest point. Find, immediately after impact:
1. The angular momentum of the rod about the hinge.
2. The angular velocity of the rod.
3. The kinetic energy of the rod.
4. The linear velocity of the midpoint of the rod.

**Step 1: Angular momentum of the rod**
Since the rod starts from rest, its angular momentum equals the angular impulse about the hinge:

$$
L = Jl
$$

**Step 2: Angular velocity of the rod**
Using $L = I_H \omega$ with $I_H = \frac{ml^2}{3}$:

$$
Jl = \frac{ml^2}{3}\omega \implies \omega = \frac{3J}{ml}
$$

**Step 3: Kinetic energy of the rod**

$$
KE = \frac{1}{2}I_H \omega^2 = \frac{1}{2}\left(\frac{ml^2}{3}\right)\left(\frac{3J}{ml}\right)^2 = \frac{3J^2}{2m}
$$

**Step 4: Linear velocity of the midpoint**
The midpoint is at distance $l/2$ from the hinge:

$$
v_{\text{mid}} = \omega \left(\frac{l}{2}\right) = \left(\frac{3J}{ml}\right)\frac{l}{2} = \frac{3J}{2m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Angular momentum (particle) | $\vec{L} = \vec{r} \times \vec{P}$, $L = r_\perp P = P_\perp r$ | Rotational momentum about point $O$ ($\text{kg m}^2/\text{s}$ or $\text{J s}$) |
| Angular momentum (fixed axis) | $L_{AB} = I_H \omega$ | Rigid body rotating about fixed axis $AB$ ($\text{kg m}^2/\text{s}$) |
| Inverted conical pendulum | $\vec{L} = m\ell^2\sin^2\theta\,\omega\,\hat{k} - m\ell^2\omega\sin\theta\cos\theta\,\hat{i}$ | $\vec{L}$ precesses around $z$-axis; $L_z$ is constant |
| Torque-angular momentum | $\vec{\tau}_{\text{ext}} = \frac{d\vec{L}}{dt}$, $\tau_{\text{axis}} = \frac{dL_{\text{axis}}}{dt}$ | Valid only in an inertial frame ($\text{N m}$) |
| Conservation of $L$ | $\tau_{\text{axis}} = 0 \implies L_i = L_f$ | Constant angular momentum about the axis |
| Angular impulse | $\vec{J} = \int \vec{\tau}\,dt = \vec{L}_f - \vec{L}_i = \vec{r} \times \vec{I}_{\text{linear}}$ | Change in angular momentum ($\text{N s m}$) |
| Ball-hinged rod collision | $v_B' = \frac{(3m - eM)v_0}{3m + M}$, $\omega' = \frac{3(1 + e)mv_0}{(3m + M)L}$ | Post-impact ball speed ($\text{m/s}$) and rod $\omega'$ ($\text{rad/s}$) |
| Normal impulse $J$ on hinged rod | $L = Jl$, $\omega = \frac{3J}{ml}$, $KE = \frac{3J^2}{2m}$, $v_{\text{mid}} = \frac{3J}{2m}$ | Rod of mass $m$, length $l$ struck at lowest point |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correction (Right) |
| :--- | :--- |
| Conserving **linear momentum** during a collision with a hinged rod. | **Never** conserve linear momentum if the body is hinged the hinge exerts an impulsive reaction force. Conserve **angular momentum about the hinge** instead. |
| Assuming $\vec{L}$ is always parallel to $\vec{\omega}$ for any rotating system. | For asymmetric systems like an **inverted conical pendulum**, $\vec{L}$ has a horizontal component that precesses; only $L_z$ is constant. |
| Applying $\vec{\tau}_{\text{net}} = \frac{d\vec{L}}{dt}$ in an accelerating (non-inertial) frame without pseudo-forces. | $\vec{\tau}_{\text{net}} = \frac{d\vec{L}}{dt}$ is valid **only in an inertial frame** (or about the center of mass). |
| Using $e = \frac{v_{\text{COM}}' - v_B'}{v_0}$ for a ball hitting the end of a hinged rod. | Apply restitution at the **point of contact** (the lower end of the rod, moving at $L\omega'$), not the center of mass. |

---

## Quick Check (Try It Yourself)

1. A uniform circular ring of mass $400\text{ g}$ and radius $10\text{ cm}$ rotates about one of its diameters at $20\text{ rad/s}$. Find its kinetic energy and angular momentum about the axis of rotation.

<details>
<summary>Show Answer & Explanation</summary>

The moment of inertia of the circular ring about its diameter is:

$$
I = \frac{1}{2}MR^2 = \frac{1}{2}(0.400\text{ kg})(0.10\text{ m})^2 = 2 \times 10^{-3}\text{ kg m}^2
$$

The kinetic energy is:

$$
K = \frac{1}{2}I\omega^2 = \frac{1}{2}(2 \times 10^{-3})(20)^2 = 0.4\text{ J}
$$

The angular momentum about the axis of rotation is:

$$
L = I\omega = (2 \times 10^{-3})(20) = 0.04\text{ kg m}^2/\text{s} = 0.04\text{ J s}
$$

</details>

2. A disc of mass $M$ and radius $r$ rotates about its axis with angular velocity $\omega$. A particle of mass $m$ falls vertically onto its rim and sticks to it. Find the final angular velocity $\omega'$ of the combined system.

<details>
<summary>Show Answer & Explanation</summary>

No external torque acts about the axis of rotation, so angular momentum is conserved ($I_1\omega_1 = I_2\omega_2$):

$$
\left(\frac{Mr^2}{2}\right)\omega = \left(\frac{Mr^2}{2} + mr^2\right)\omega'
$$

Solving for $\omega'$:

$$
\omega' = \left(\frac{M}{M + 2m}\right)\omega
$$

</details>

3. A star in the form of a uniform sphere of mass $M$ and radius $R$ rotates about its axis with angular velocity $\omega_0$. Due to internal forces, its radius shrinks uniformly to $R/2$. Find its new angular velocity $\omega$.

<details>
<summary>Show Answer & Explanation</summary>

Since only internal forces act, $\tau_{\text{net}} = 0$ and angular momentum is conserved ($I_i \omega_i = I_f \omega_f$):

$$
\frac{2}{5}MR^2\omega_0 = \frac{2}{5}M\left(\frac{R}{2}\right)^2\omega
$$

$$
\omega = 4\omega_0
$$

</details>

