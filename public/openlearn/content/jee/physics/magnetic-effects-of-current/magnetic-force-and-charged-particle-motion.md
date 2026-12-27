## Introduction

When a charged particle enters a magnetic field, it experiences a force that behaves quite differently from gravity or electric forces. Instead of pushing the particle faster or slower along its path, a magnetic force always nudges it sideways, perpendicular to its motion. This single geometric rule explains why auroras spiral toward Earth's poles, how mass spectrometers separate isotopes by weight, and how particle accelerators steer beams along curved tracks.

Think of skating on frictionless ice while holding onto a rope anchored to a post. The rope pulls you inward at right angles to your skates. It never speeds you up or slows you down it only bends your path into a circle. A uniform magnetic field acts just like that invisible rope for a moving charge.

**Prerequisites:** Before starting this lesson, you should be comfortable with vector cross products ($\vec{a} \times \vec{b}$), the right-hand rule for cross products, uniform circular motion (centripetal acceleration $a_c = v^2/R$), and basic kinematics.

---

## Magnetic Force on a Moving Charge

A stationary electric charge feels no magnetic force. Only when a charge $q$ moves with an instantaneous velocity $\vec{v}$ through a region containing a magnetic field $\vec{B}$ does it experience a magnetic force $\vec{F}$.

$$
\vec{F} = q(\vec{v} \times \vec{B})
$$

Here, $q$ must be substituted **with its algebraic sign** (positive or negative). The magnitude of this force is:

$$
F = |q| v B \sin\theta
$$

where $\theta$ is the angle between the velocity vector $\vec{v}$ and the magnetic field vector $\vec{B}$.

### Direction and the Sign of Charge

By the definition of the cross product, $\vec{v} \times \vec{B}$ is perpendicular to the plane containing $\vec{v}$ and $\vec{B}$, pointing in the direction given by the right-hand rule (curl your fingers from $\vec{v}$ toward $\vec{B}$; your thumb points along $\vec{v} \times \vec{B}$).

![Right-hand rule showing velocity v, magnetic field B, and magnetic force F](assets/right-hand-rule-lorentz.webp)
*Figure: Right-hand rule for determining the direction of the magnetic force on a positive charge moving with velocity v in a magnetic field B.*

- If $q > 0$, $\vec{F}$ points in the **same** direction as $\vec{v} \times \vec{B}$.
- If $q < 0$, $\vec{F}$ points in the **opposite** direction to $\vec{v} \times \vec{B}$.

### Key Properties: Zero Power, Zero Work, Constant Speed

Because $\vec{F}$ comes from a cross product involving $\vec{v}$ and $\vec{B}$, two fundamental perpendicularity conditions always hold:

$$
\vec{F} \perp \vec{v} \quad \text{and} \quad \vec{F} \perp \vec{B}
$$

This perpendicularity has an immediate consequence for energy. The instantaneous power $P$ delivered by the magnetic force is:

$$
P = \vec{F} \cdot \vec{v} = F v \cos 90^\circ = 0
$$

Since power is the rate of doing work ($P = dW/dt$), the work done by a pure magnetic force is **zero** during every part of the motion ($dW = \vec{F} \cdot d\vec{r} = 0$). By the work-energy theorem ($\Delta K = W_{\text{net}}$), a magnetic force **cannot change the speed or kinetic energy** of a charged particle. It can only change the **direction** of the velocity vector.

---

## Motion in a Uniform Magnetic Field

When a charged particle moves in a region where $\vec{B}$ is uniform (constant in both magnitude and direction) and no other forces act, its trajectory depends entirely on the angle $\theta$ between its initial velocity $\vec{v}$ and $\vec{B}$.

```mermaid
flowchart TD
    A["Charged particle in uniform magnetic field B"] --> B{"Is v = 0?"}
    B -- Yes --> C["F = 0: Particle remains at rest"]
    B -- No --> D{"Angle theta between v and B"}
    D -- "0 or 180 deg (parallel / antiparallel)" --> E["F = 0: Straight line at constant velocity"]
    D -- "90 deg (perpendicular)" --> F["Circular path in plane perp to B"]
    D -- "Any other angle (0 < theta < 180, theta != 90)" --> G["Helical path along B"]
```

### Case 1: Stationary Charge ($v = 0$)

If the particle is released from rest ($v = 0$), the magnetic force is zero ($\vec{F} = q(\vec{0} \times \vec{B}) = \vec{0}$). With no acceleration, the particle remains at rest.

### Case 2: Parallel or Antiparallel Velocity ($\theta = 0^\circ$ or $180^\circ$)

When $\vec{v} \parallel \vec{B}$ (either in the same direction, $\theta = 0^\circ$, or opposite direction, $\theta = 180^\circ$), $\sin\theta = 0$, so:

$$
F = |q| v B \sin\theta = 0
$$

Since $\vec{a} = \vec{F}/m = \vec{0}$, the velocity $\vec{v}$ remains constant, and the particle moves along a **straight line** at constant speed.

### Case 3: Perpendicular Velocity ($\theta = 90^\circ$)   Circular Motion

Suppose a uniform magnetic field $\vec{B}$ points along the $z$-axis, and a particle of mass $m$ and charge $q$ enters with initial velocity $\vec{v}$ in the $xy$-plane (so $\vec{v} \perp \vec{B}$).

![Charged particle moving in a uniform magnetic field](assets/charged-particle-uniform-b-svg.webp)
*Figure: Trajectory of a charged particle under the Lorentz force in a uniform magnetic field.*

Because $\vec{F} \perp \vec{B}$, there is no force component along the $z$-axis ($F_z = 0$). Since there is also no initial velocity along $z$, the particle remains confined to the $xy$-plane forever.

Throughout the motion, $\vec{v}$ stays perpendicular to $\vec{B}$, and the speed $v$ stays constant. Therefore, the magnitude of the magnetic force remains constant:

$$
F = qvB = \text{constant}
$$

A force of constant magnitude that is always perpendicular to velocity acts as a pure **centripetal force**, bending the path into a **circle** of constant radius $R$:

$$
\frac{mv^2}{R} = qvB
$$

Solving for the radius $R$:

$$
R = \frac{mv}{qB} = \frac{p}{qB}
$$

where $p = mv$ is the linear momentum of the particle.

If the particle is accelerated from rest through a potential difference $\Delta V$ before entering the magnetic field, its kinetic energy is $K = q\Delta V = \frac{1}{2}mv^2$, giving $v = \sqrt{\frac{2q\Delta V}{m}}$. Substituting this into $R = \frac{mv}{qB}$ (or using $p = \sqrt{2mK}$):

$$
R = \frac{\sqrt{2mK}}{qB} = \frac{\sqrt{2mq\Delta V}}{qB} = \frac{1}{B}\sqrt{\frac{2m\Delta V}{q}}
$$

#### Time Period, Frequency, and Angular Frequency

For uniform circular motion, $v = \omega R$. Substituting $R = \frac{mv}{qB}$ gives the angular frequency $\omega$:

$$
\omega = \frac{v}{R} = \frac{qB}{m}
$$

The time period $T$ (time for one full revolution) and frequency $f$ are:

$$
T = \frac{2\pi}{\omega} = \frac{2\pi m}{qB}
$$

$$
f = \frac{1}{T} = \frac{qB}{2\pi m}
$$

Notice a remarkable fact: **$\omega$, $T$, and $f$ are completely independent of the particle's speed $v$ and orbital radius $R$.** A faster particle traces a larger circle, and the extra distance $2\pi R$ cancels the higher speed $v$ so the lap time $T$ stays identical.

---

## Angular Deviation Through a Transverse Magnetic Field Region

What happens if the uniform magnetic field does not fill all of space, but only occupies a slab of finite thickness $d$?

Suppose a charged particle enters perpendicular to the boundary of a transverse magnetic field region of width $d$ (with $\vec{B}$ perpendicular to $\vec{v}$). Inside the slab, the particle follows a circular arc of radius $R = \frac{mv}{qB}$. Once it exits the slab, the magnetic force vanishes and it flies off in a straight line tangent to the exit point.

Let $\alpha$ be the angle of deviation between the emerging velocity and the initial velocity. By geometry, the radius drawn to the entry point and the radius drawn to the exit point also subtend the angle $\alpha$ at the center of the circular arc. Projecting the arc's chord along the slab thickness $d$ gives:

$$
\sin\alpha = \frac{d}{R} = \frac{dqB}{mv}
$$

If the particle was initially accelerated from rest through a potential difference $V$, then $\frac{1}{2}mv^2 = qV \implies v = \sqrt{\frac{2qV}{m}}$. Substituting this into the expression for $\sin\alpha$:

$$
\sin\alpha = \frac{dqB}{m\sqrt{2qV/m}} = dB\sqrt{\frac{q}{2mV}}
$$

Note that if $d \ge R$, the particle cannot cross the slab it turns around completely and exits back through the same face it entered (a $180^\circ$ deflection, i.e., a semicircle).

---

## Helical Path for Oblique Entry

Now consider the most general case in a uniform magnetic field: a particle enters with velocity $\vec{v}$ at an arbitrary angle $\theta$ ($\theta \neq 0^\circ, 90^\circ, 180^\circ$) to $\vec{B}$.

![Helical path of a charged particle entering a uniform magnetic field at an oblique angle](assets/helical-path-magnetic-svg.webp)
*Figure: Helical trajectory produced when a charged particle enters a uniform magnetic field with both parallel and perpendicular velocity components.*

The strategy is to resolve $\vec{v}$ into two independent components:

1. **Parallel component:** $v_\parallel = v\cos\theta$ (along $\vec{B}$)
2. **Perpendicular component:** $v_\perp = v\sin\theta$ (perpendicular to $\vec{B}$)

Because $\vec{F} = q(\vec{v} \times \vec{B})$ is always perpendicular to $\vec{B}$, the magnetic force has **zero component along $\vec{B}$**. Thus, $v_\parallel = v\cos\theta$ remains **unchanged** throughout the motion.

Meanwhile, in the plane perpendicular to $\vec{B}$, the component $v_\perp = v\sin\theta$ produces uniform circular motion with radius:

$$
R = \frac{m v_\perp}{qB} = \frac{m v \sin\theta}{qB}
$$

and time period:

$$
T = \frac{2\pi m}{qB}
$$

Combining the steady drift along $\vec{B}$ with the circular motion perpendicular to $\vec{B}$ produces a **helix** (a corkscrew trajectory) whose axis is parallel to $\vec{B}$.

### Pitch of the Helix

The **pitch** $P$ is the linear distance the particle advances along the magnetic field direction during one complete revolution (time $T$):

$$
P = v_\parallel T = (v\cos\theta)\left(\frac{2\pi m}{qB}\right) = \frac{2\pi m v \cos\theta}{qB}
$$

---

## Worked Examples

### Example 1: Mass Ratio from Semicircular Radii

Particle $A$ with charge $q$ and mass $m_A$, and particle $B$ with charge $2q$ and mass $m_B$, are accelerated from rest by the same potential difference $\Delta V$. They then enter a uniform magnetic field perpendicular to their velocities and are deflected into semicircular paths of radii $R$ and $2R$, respectively. Find the mass ratio $m_A / m_B$.

**Idea / Strategy:** Relate kinetic energy gained from $\Delta V$ to speed $v$, substitute into the circular radius formula $R = mv/qB$, and take the ratio of the two radii.

**Step 1:** Find the speed gained by a particle of charge $Q$ and mass $m$ accelerated through $\Delta V$:

$$
\frac{1}{2}mv^2 = Q\Delta V \implies v = \sqrt{\frac{2Q\Delta V}{m}}
$$

**Step 2:** Express the radius of the semicircular path in terms of $m$, $Q$, $\Delta V$, and $B$:

$$
r = \frac{mv}{QB} = \frac{m}{QB}\sqrt{\frac{2Q\Delta V}{m}} = \frac{1}{B}\sqrt{\frac{2m\Delta V}{Q}}
$$

**Step 3:** Since $B$ and $\Delta V$ are the same for both particles, $r \propto \sqrt{\frac{m}{Q}}$, or $m \propto Q r^2$. Taking the ratio:

$$
\frac{m_A}{m_B} = \left(\frac{q_A}{q_B}\right)\left(\frac{r_A}{r_B}\right)^2 = \left(\frac{q}{2q}\right)\left(\frac{R}{2R}\right)^2 = \frac{1}{2} \times \frac{1}{4} = \frac{1}{8}
$$

---

### Example 2: Proton Deviated by a Magnetic Field Slab

A proton ($q = 1.6 \times 10^{-19}\text{ C}$, $m = 1.67 \times 10^{-27}\text{ kg}$) accelerated from rest by a potential difference $V = 500\text{ kV}$ flies perpendicularly into a uniform transverse magnetic field of induction $B = 0.51\text{ T}$. The field occupies a region of thickness $d = 10\text{ cm}$. Find the angle $\alpha$ through which the proton deviates from its initial direction of motion.

**Idea / Strategy:** Use the transverse slab deviation formula $\sin\alpha = dB\sqrt{\frac{q}{2mV}}$, converting all given quantities to SI units.

**Step 1:** Convert the given values to SI units:
- $d = 10\text{ cm} = 0.10\text{ m}$
- $V = 500\text{ kV} = 5 \times 10^5\text{ V}$
- $B = 0.51\text{ T}$

**Step 2:** Apply $\sin\alpha = dB\sqrt{\frac{q}{2mV}}$:

$$
\sin\alpha = (0.10)(0.51)\sqrt{\frac{1.6 \times 10^{-19}}{2 \times 1.67 \times 10^{-27} \times 5 \times 10^5}}
$$

$$
\sin\alpha = 0.051\sqrt{\frac{1.6 \times 10^{-19}}{1.67 \times 10^{-21}}} = 0.051\sqrt{95.8} \approx 0.051 \times 9.79 \approx 0.50
$$

**Step 3:** Solve for $\alpha$:

$$
\alpha = \sin^{-1}(0.50) = 30^\circ
$$

---

### Example 3: Helical Parameters After Acceleration Through $V_0$

A particle of mass $m$ and charge $q$ is accelerated from rest through a potential difference $V_0$ and enters a uniform magnetic field $B$ at an angle $\theta$ with the field. Find the radius $R$ and pitch $P$ of the resulting helix.

**Idea / Strategy:** Find the entry speed $v$ from energy conservation ($qV_0 = \frac{1}{2}mv^2$), then resolve $v$ into $v_\perp = v\sin\theta$ and $v_\parallel = v\cos\theta$ to compute $R$ and $P = v_\parallel T$.

**Step 1:** Find the total entry speed $v$:

$$
qV_0 = \frac{1}{2}mv^2 \implies v = \sqrt{\frac{2qV_0}{m}}
$$

**Step 2:** Calculate the radius $R$ using $v_\perp = v\sin\theta$:

$$
R = \frac{m v_\perp}{qB} = \frac{m\sin\theta}{qB}\sqrt{\frac{2qV_0}{m}} = \frac{1}{B}\sqrt{\frac{2mV_0}{q}}\sin\theta
$$

**Step 3:** Use the time period $T = \frac{2\pi m}{qB}$ and $v_\parallel = v\cos\theta$ to find the pitch $P$:

$$
P = v_\parallel T = \left(\sqrt{\frac{2qV_0}{m}}\cos\theta\right)\left(\frac{2\pi m}{qB}\right) = \frac{2\pi}{B}\sqrt{\frac{2mV_0}{q}}\cos\theta
$$

---

### Example 4: Charge Projected Toward a Long Straight Current-Carrying Wire

A long, straight wire carries a steady current $i$. A particle of positive charge $q$ and mass $m$, initially at a perpendicular distance $x_0$ from the wire, is projected directly toward the wire with speed $v$. Find the minimum separation between the wire and the particle.

**Idea / Strategy:** The magnetic field of the wire is non-uniform ($B = \frac{\mu_0 i}{2\pi x}$), so the path is not circular. However, the magnetic force still does zero work, so speed $v$ remains constant ($v_x^2 + v_y^2 = v^2$). Write Newton's second law along the $x$-axis and integrate using the chain rule.

**Step 1:** Set up coordinates: place the wire along the $Y$-axis with current $i$ directed downward ($-\hat{j}$) and the particle initially at $P(x_0, 0)$ moving in the $-x$ direction. To the right of the wire ($x > 0$), the magnetic field points out of the page ($+\hat{k}$):

$$
\vec{B} = \frac{\mu_0 i}{2\pi x}\hat{k}
$$

Because there is no initial $z$-velocity and $\vec{F}$ lies in the $XY$-plane, the particle stays in the $XY$-plane.

**Step 2:** Compute the magnetic force $\vec{F} = q(\vec{v} \times \vec{B})$ for $\vec{v} = v_x\hat{i} + v_y\hat{j}$:

$$
\vec{F} = q(v_x\hat{i} + v_y\hat{j}) \times \left(\frac{\mu_0 i}{2\pi x}\hat{k}\right) = -\frac{\mu_0 q i v_x}{2\pi x}\hat{j} + \frac{\mu_0 q i v_y}{2\pi x}\hat{i}
$$

Thus, the $x$-component of acceleration is:

$$
a_x = \frac{F_x}{m} = \left(\frac{\mu_0 q i}{2\pi m}\right)\frac{v_y}{x} = \frac{\lambda v_y}{x}
$$

where $\lambda = \frac{\mu_0 q i}{2\pi m}$ is a positive constant.

**Step 3:** Use the chain rule $a_x = \frac{dv_x}{dt} = v_x\frac{dv_x}{dx}$ and conservation of speed $v_x^2 + v_y^2 = v^2$. Differentiating $v_x^2 + v_y^2 = v^2$ gives:

$$
v_x\,dv_x = -v_y\,dv_y
$$

Substituting into $v_x\frac{dv_x}{dx} = \frac{\lambda v_y}{x}$:

$$
-\frac{v_y\,dv_y}{dx} = \frac{\lambda v_y}{x} \implies \frac{dx}{x} = -\frac{dv_y}{\lambda}
$$

**Step 4:** Integrate from the initial state ($x = x_0$, $v_y = 0$) to the point of minimum separation, where $v_x = 0$ and therefore $v_y = v$:

$$
\int_{x_0}^{x_{\min}} \frac{dx}{x} = -\frac{1}{\lambda}\int_{0}^{v} dv_y
$$

$$
\ln\left(\frac{x_{\min}}{x_0}\right) = -\frac{v}{\lambda} \implies x_{\min} = x_0 e^{-v/\lambda} = x_0 \exp\left(-\frac{2\pi m v}{\mu_0 q i}\right)
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Magnetic Force (Vector) | $\vec{F} = q(\vec{v} \times \vec{B})$ | Force in $\text{N}$; substitute $q$ with sign |
| Magnetic Power | $P = \vec{F} \cdot \vec{v} = 0$ | Zero work done; speed $v$ and $K$ stay constant |
| Circular Radius ($v \perp B$) | $R = \frac{mv}{qB} = \frac{p}{qB} = \frac{\sqrt{2mK}}{qB}$ | Radius in $\text{m}$; $p$ in $\text{kg}\cdot\text{m/s}$, $K$ in $\text{J}$ |
| Radius from Potential $\Delta V$ | $R = \frac{1}{B}\sqrt{\frac{2m\Delta V}{q}}$ | Accelerated from rest through $\Delta V$ (in $\text{V}$) |
| Angular Frequency | $\omega = \frac{qB}{m}$ | In $\text{rad/s}$; independent of $v$ and $R$ |
| Time Period | $T = \frac{2\pi m}{qB}$ | Time for one revolution in $\text{s}$; independent of $v$ |
| Slab Deviation Angle | $\sin\alpha = \frac{d}{R} = dB\sqrt{\frac{q}{2mV}}$ | Slab thickness $d$ (in $\text{m}$), valid for $d < R$ |
| Helical Radius | $R = \frac{mv\sin\theta}{qB}$ | $\theta$ is angle between $\vec{v}$ and $\vec{B}$ |
| Helical Pitch | $P = v\cos\theta \, T = \frac{2\pi m v \cos\theta}{qB}$ | Axial advance per revolution in $\text{m}$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the sign of $q$ in $\vec{F} = q(\vec{v} \times \vec{B})$:**
   - *Wrong:* Using the right-hand rule for $\vec{v} \times \vec{B}$ and assuming an electron deflects in that direction.
   - *Right:* Always reverse the direction of $\vec{v} \times \vec{B}$ for negative charges ($q < 0$).

2. **Thinking the time period $T$ depends on speed or kinetic energy:**
   - *Wrong:* Assuming a faster proton takes less (or more) time to complete one circular orbit in a uniform $\vec{B}$.
   - *Right:* $T = \frac{2\pi m}{qB}$ is independent of $v$, $K$, and $R$. Only the radius $R$ grows with $v$.

3. **Using $\sin\alpha = d/R$ when $d \ge R$:**
   - *Wrong:* Plugging $d > R$ into $\sin\alpha = d/R$ and getting $\sin\alpha > 1$.
   - *Right:* If $d \ge R$, the particle completes a semicircle inside the field and exits from the same side it entered ($\alpha = 180^\circ$).

4. **Using total speed $v$ instead of $v_\perp$ in the helical radius:**
   - *Wrong:* Writing $R = \frac{mv}{qB}$ for oblique entry at angle $\theta$.
   - *Right:* Only $v_\perp = v\sin\theta$ drives circular motion, so $R = \frac{mv\sin\theta}{qB}$, while $v_\parallel = v\cos\theta$ determines the pitch $P = v_\parallel T$.

---

## Quick Check (Try It Yourself)

1. A proton and an alpha particle enter a uniform magnetic field $\vec{B}$ perpendicularly with the **same kinetic energy**. What is the ratio of their circular orbital radii $R_p : R_\alpha$? (Take $m_\alpha = 4m_p$ and $q_\alpha = 2q_p$.)

<details>
<summary>Show Answer & Explanation</summary>

Since $R = \frac{\sqrt{2mK}}{qB}$ and $K$ and $B$ are identical for both particles:

$$R \propto \frac{\sqrt{m}}{q}$$

Therefore:

$$\frac{R_p}{R_\alpha} = \frac{\sqrt{m_p}/q_p}{\sqrt{4m_p}/(2q_p)} = \frac{1}{2/2} = 1$$

So the ratio is $1 : 1$.

</details>

2. An electron enters a uniform magnetic field of $0.02\text{ T}$ at an angle of $60^\circ$ to the field lines. Does its speed increase, decrease, or remain constant? What is the shape of its trajectory?

<details>
<summary>Show Answer & Explanation</summary>

Its **speed remains constant** because the magnetic force $\vec{F} = q(\vec{v} \times \vec{B})$ is always perpendicular to $\vec{v}$, so it does zero work ($P = \vec{F} \cdot \vec{v} = 0$).

Because the entry angle is $60^\circ$ (neither $0^\circ$, $90^\circ$, nor $180^\circ$), the trajectory is a **helix** whose axis is parallel to $\vec{B}$.

</details>

3. A charged particle enters a uniform transverse magnetic field slab of thickness $d$ perpendicularly. If its accelerating voltage $V$ is quadrupled ($V \to 4V$), how does $\sin\alpha$ change (assuming $d < R$ in both cases)?

<details>
<summary>Show Answer & Explanation</summary>

From the slab deviation formula:

$$\sin\alpha = dB\sqrt{\frac{q}{2mV}} \propto \frac{1}{\sqrt{V}}$$

When $V$ is quadrupled ($V \to 4V$), $\sqrt{V}$ doubles, so $\sin\alpha$ becomes **half** of its original value.

</details>

