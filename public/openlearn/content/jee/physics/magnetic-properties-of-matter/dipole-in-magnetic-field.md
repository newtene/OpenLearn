## Introduction

Why does a compass needle always swing around to point north, even if you spin it in your hand first? And why does it wobble back and forth before settling down? The answer lies in how a **magnetic dipole** behaves when placed inside an external magnetic field. This single principle powers compasses, electric motors, moving-coil galvanometers, and oscillation magnetometers used to measure Earth's magnetic field.

Think of a weathervane on a rooftop. When the wind blows uniformly, the wind does not push the entire weathervane off the roof instead, it twists the vane until it lines up with the wind. If you nudge the vane slightly away from that alignment, the wind pushes it back, causing it to oscillate about its equilibrium position. A bar magnet in a uniform magnetic field behaves in the exact same way.

Before diving in, make sure you are comfortable with three prerequisite ideas:

- **Magnetic dipole moment ($\vec{M}$):** A bar magnet of pole strength $m$ and magnetic length $\ell_m$ (or $2a$) has dipole moment $M = m \ell_m$, directed from its South pole ($-m$) to its North pole ($+m$).
- **Force on an individual pole:** In a magnetic field $\vec{B}$, a North pole ($+m$) experiences a force $\vec{F} = +m\vec{B}$ along $\vec{B}$, while a South pole ($-m$) experiences $\vec{F} = -m\vec{B}$ opposite to $\vec{B}$.
- **Rotational mechanics and SHM:** Torque $\tau = I\alpha$ and the condition for simple harmonic motion ($\alpha = -\omega^2 \theta$).

---

## Magnetic Dipole in a Uniform External Magnetic Field

Imagine placing a bar magnet of pole strength $m$ and magnetic length $2a$ (so $M = 2ma$) in a uniform external magnetic field $\vec{B}$, such that $\vec{M}$ makes an angle $\theta$ with $\vec{B}$. Because the field is uniform, $\vec{B}$ has the exact same magnitude and direction at both poles.

![Magnetic dipole oriented at an angle inside a uniform external magnetic field](assets/magnetic-dipole-uniform-field-svg.webp)
*Figure: A magnetic dipole in a uniform external magnetic field experiences equal and opposite forces at its poles that produce a pure aligning torque with zero net translational force.*

### Net Force on the Dipole

The North pole ($+m$) feels a force $mB$ in the direction of $\vec{B}$, and the South pole ($-m$) feels a force $mB$ in the exact opposite direction. Since these two forces are equal in magnitude and opposite in direction, they cancel out completely for any angle $\theta$:

$$
\vec{F}_{\text{res}} = +m\vec{B} + (-m\vec{B}) = \vec{0}
$$

A uniform magnetic field never causes translational motion of a magnetic dipole it can only rotate it.

### Torque and Its Independence of Reference Point

Although the two forces cancel as vectors, they do not act along the same line (unless $\theta = 0^\circ$ or $180^\circ$). Together, they form a **couple** that tends to rotate the magnet to align $\vec{M}$ with $\vec{B}$.

Each force has magnitude $mB$, and the perpendicular distance between their lines of action is $2a \sin\theta$. Multiplying the force by this lever arm gives the magnitude of the torque:

$$
\tau = (mB)(2a \sin\theta) = (2ma) B \sin\theta = MB \sin\theta
$$

In vector form, the torque always acts in the direction of $\vec{M} \times \vec{B}$:

$$
\vec{\tau} = \vec{M} \times \vec{B}
$$

Because the two forces form a pure couple ($\vec{F}_{\text{res}} = \vec{0}$), the torque $\vec{\tau}$ is **independent of the reference point** it has the exact same value about the centre, either pole, or any arbitrary point in space.

### Potential Energy and Equilibrium Positions

Rotating a dipole against the magnetic torque requires work, which is stored as magnetic potential energy $U$. Choosing the zero-potential-energy reference at $\theta = 90^\circ$, the potential energy at angle $\theta$ is:

![Bar magnet rotated through multiple orientations in a uniform magnetic field](assets/magnet-rotation-uniform-field-svg.webp)
*Figure: A bar magnet shown at different orientations in a uniform magnetic field, illustrating how rotating the dipole away from alignment requires work against the magnetic torque.*

$$
U = -MB \cos\theta = -\vec{M} \cdot \vec{B}
$$

When an external agent rotates the dipole slowly from an initial angle $\theta_1$ to a final angle $\theta_2$, the work done is the change in potential energy:

$$
W = U_f - U_i = (-MB\cos\theta_2) - (-MB\cos\theta_1) = MB(\cos\theta_1 - \cos\theta_2)
$$

In particular, if you start from $\theta_1 = 0^\circ$ and rotate to an angle $\theta$, the work done is $W = MB(1 - \cos\theta)$.

The table below summarizes the key orientations of $\vec{M}$ relative to $\vec{B}$:

| Orientation ($\theta$) | Torque ($\tau$) | Potential Energy ($U$) | Work from $\theta = 0^\circ$ ($W$) | Equilibrium State |
| :--- | :--- | :--- | :--- | :--- |
| $\theta = 0^\circ$ ($\vec{M} \parallel \vec{B}$) | $0$ (minimum) | $-MB$ (minimum) | $0$ (minimum) | **Stable equilibrium** |
| $\theta = 90^\circ$ ($\vec{M} \perp \vec{B}$) | $MB$ (maximum) | $0$ | $MB$ | No equilibrium |
| $\theta = \pi$ or $180^\circ$ ($\vec{M}$ antiparallel to $\vec{B}$) | $0$ | $+MB$ (maximum) | $2MB$ (maximum) | **Unstable equilibrium** |

Why is $\theta = 0^\circ$ stable while $\theta = \pi$ is unstable? At $\theta = 0^\circ$, potential energy is at its minimum; any small tilt creates a restoring torque that pulls $\vec{M}$ back toward $\theta = 0^\circ$. At $\theta = \pi$, potential energy is at its maximum; even a tiny nudge creates a torque that flips the magnet all the way away from $\theta = \pi$.

---

## Angular SHM and the Oscillation Magnetometer

What happens when a magnet resting in stable equilibrium ($\theta = 0^\circ$) is given a **small** angular displacement $\theta$ and released? The magnetic torque acts as a restoring torque trying to bring it back to $\theta = 0^\circ$:

$$
\tau = -MB \sin\theta
$$

### Derivation of Angular Frequency and Time Period

Applying Newton's second law for rotation ($\tau = I\alpha$), where $I$ is the moment of inertia of the magnet about its axis of rotation:

$$
I\alpha = -MB \sin\theta
$$

For small angular displacements ($\theta$ in radians), we use the approximation $\sin\theta \approx \theta$:

$$
I\alpha = -MB\theta \implies \alpha = -\left(\frac{MB}{I}\right)\theta
$$

Comparing this directly with the standard equation for angular simple harmonic motion, $\alpha = -\omega^2 \theta$, we obtain the angular frequency $\omega$:

$$
\omega = \sqrt{\frac{MB}{I}}
$$

Since $T = \frac{2\pi}{\omega}$, the time period of small oscillations is:

$$
T = 2\pi\sqrt{\frac{I}{MB}}
$$

Here, $I = I_{\text{cm}}$ if the dipole is free to rotate about its centre of mass, and $I = I_{\text{hinge}}$ if the dipole is hinged at some other point.

### Large-Angle Oscillations

If the dipole is released from a **large** angle (for example, $60^\circ$ or $120^\circ$), the small-angle approximation $\sin\theta \approx \theta$ no longer holds. The restoring torque is still $-MB\sin\theta$, so the magnet still swings back and forth symmetrically about $\theta = 0^\circ$. Therefore, the motion is **oscillatory and periodic**, with amplitude equal to the release angle, **but it is not SHM**.

---

## Magnetic Dipole in a Non-Uniform External Magnetic Field

When the external magnetic field is **non-uniform**, the field strength (or direction) at the North pole differs from that at the South pole. As a result, the forces on $+m$ and $-m$ no longer cancel, and the net force $\vec{F}_{\text{res}}$ is generally non-zero.

![Magnetic dipole experiencing a net translational force in a non-uniform magnetic field](assets/magnetic-dipole-gradient-force-jpg.webp)
*Figure: In a non-uniform magnetic field with varying field-line density, the two poles experience unequal magnetic forces, resulting in a net translational force on the dipole.*

**No special shortcut formulas apply here.** Instead, follow a direct two-step pole-force method:

1. Find the magnetic field $\vec{B}_1$ at the South pole ($-m$) and $\vec{B}_2$ at the North pole ($+m$).
2. Compute the individual pole forces $\vec{F}_1 = -m\vec{B}_1$ and $\vec{F}_2 = +m\vec{B}_2$, then add them as vectors to get $\vec{F}_{\text{res}}$ and take their moments about the centre to get $\vec{\tau}$.

The flowchart below summarizes how to choose the right analysis path for any dipole problem:

```mermaid
flowchart TD
    A[Magnetic Dipole in External Field B] --> B{Is B uniform?}
    B -- Yes --> C[Net Force F_res = 0]
    C --> D[Torque = M B sin theta, U = -M B cos theta]
    D --> E{Small displacement from theta = 0?}
    E -- Yes --> F[Angular SHM: T = 2 pi sqrt I / MB]
    E -- No --> G[Periodic oscillatory motion, NOT SHM]
    B -- No --> H[Find B at each pole separately]
    H --> I[Compute F_+ = +m B_+ and F_- = -m B_-]
    I --> J[Sum vectors for F_res and take moments for tau]
```

---

## Worked Examples

### Example 1: Work Done in Rotating a Bar Magnet

A bar magnet having a magnetic moment of $1.0 \times 10^{-4}\text{ J/T}$ is free to rotate in a horizontal plane. A horizontal magnetic field $B = 4 \times 10^{-5}\text{ T}$ exists in the space. Find the work done in rotating the magnet slowly from a direction parallel to the field to a direction $60^\circ$ from the field.

**Idea / Strategy:** Because the magnet is rotated slowly (quasi-statically), there is no change in kinetic energy. The work done by the external agent equals the change in magnetic potential energy between $\theta_1 = 0^\circ$ and $\theta_2 = 60^\circ$.

1. Write the work-energy relation for rotation in a uniform field:

$$
W = U_f - U_i = (-MB\cos\theta_2) - (-MB\cos\theta_1) = -MB(\cos 60^\circ - \cos 0^\circ)
$$

2. Substitute $\cos 60^\circ = \frac{1}{2}$ and $\cos 0^\circ = 1$:

$$
W = -MB\left(\frac{1}{2} - 1\right) = \frac{1}{2}MB
$$

3. Substitute the given values $M = 1.0 \times 10^{-4}\text{ J/T}$ and $B = 4 \times 10^{-5}\text{ T}$:

$$
W = \frac{1}{2} \times (1.0 \times 10^{-4}\text{ J/T}) \times (4 \times 10^{-5}\text{ T}) = 2.0 \times 10^{-9}\text{ J}
$$

---

### Example 2: Dipole Released from $120^\circ$ in a Uniform Field

A magnet of magnetic dipole moment $M$ is released from rest in a uniform magnetic field of induction $B$ at an angle $\theta = 120^\circ$ with $\vec{B}$. Find:

1. Its kinetic energy at $\theta = 90^\circ$.
2. Its maximum kinetic energy during the motion.
3. Whether it performs SHM, oscillation, or periodic motion, and its amplitude.

**Idea / Strategy:** Only the conservative magnetic torque acts on the dipole, so total mechanical energy ($U + \text{KE}$) is conserved throughout the motion.

**Part 1: Kinetic energy at $\theta = 90^\circ$**

Apply conservation of mechanical energy between $\theta = 120^\circ$ (where $\text{KE} = 0$) and $\theta = 90^\circ$:

$$
U_{120^\circ} + 0 = U_{90^\circ} + \text{KE}
$$

$$
-MB\cos 120^\circ = -MB\cos 90^\circ + \text{KE}
$$

Since $\cos 120^\circ = -\frac{1}{2}$ and $\cos 90^\circ = 0$:

$$
-MB\left(-\frac{1}{2}\right) = 0 + \text{KE} \implies \text{KE} = \frac{MB}{2}
$$

**Part 2: Maximum kinetic energy**

Kinetic energy is maximum where potential energy $U = -MB\cos\theta$ is minimum, which occurs at $\theta = 0^\circ$. (Equivalently, from $\theta = 120^\circ$ to $\theta = 0^\circ$, the torque always acts in the same rotational direction, continuously speeding up the magnet until $\theta = 0^\circ$, after which the torque reverses.)

Apply energy conservation between $\theta = 120^\circ$ and $\theta = 0^\circ$:

$$
-MB\cos 120^\circ + 0 = -MB\cos 0^\circ + (\text{KE})_{\max}
$$

$$
\frac{MB}{2} = -MB + (\text{KE})_{\max} \implies (\text{KE})_{\max} = \frac{3MB}{2}
$$

**Part 3: Nature of motion and amplitude**

Because the initial angle $\theta = 120^\circ$ is not small, $\sin\theta \neq \theta$, so the motion is **not SHM**. However, the magnet swings back and forth symmetrically between $+120^\circ$ and $-120^\circ$, so the motion is **oscillatory and periodic** with an **amplitude of $120^\circ$**.

---

### Example 3: Oscillation Magnetometer

A bar magnet of mass $100\text{ g}$, length $7.0\text{ cm}$, width $1.0\text{ cm}$, and height $0.50\text{ cm}$ takes $\frac{\pi}{2}\text{ s}$ to complete an oscillation in an oscillation magnetometer placed in a horizontal magnetic field of $25\ \mu\text{T}$.

1. Find the magnetic moment of the magnet.
2. If the magnet is placed in the magnetometer with its $0.50\text{ cm}$ edge horizontal, what would be the new time period?

**Idea / Strategy:** An oscillation magnetometer measures small horizontal oscillations of a bar magnet, governed by $T = 2\pi\sqrt{\frac{I}{MB}}$. Changing which edge is horizontal changes the moment of inertia $I$ about the vertical suspension axis while keeping $M$ and $B$ constant.

**Part 1: Magnetic moment $M$**

1. Calculate the moment of inertia of the cuboid magnet about its vertical axis through the centre (with length $L = 7.0\text{ cm}$ and width $b = 1.0\text{ cm}$ horizontal):

$$
I = \frac{m'}{12}(L^2 + b^2) = \frac{100 \times 10^{-3}}{12}\left[(7.0 \times 10^{-2})^2 + (1.0 \times 10^{-2})^2\right]\text{ kg m}^2
$$

$$
I = \frac{0.1}{12} \times (49 + 1) \times 10^{-4} = \frac{25}{6} \times 10^{-5}\text{ kg m}^2
$$

2. Rearrange $T = 2\pi\sqrt{\frac{I}{MB}}$ to solve for $M$:

$$
M = \frac{4\pi^2 I}{B T^2}
$$

3. Substitute $I = \frac{25}{6} \times 10^{-5}\text{ kg m}^2$, $B = 25 \times 10^{-6}\text{ T}$, and $T = \frac{\pi}{2}\text{ s}$:

$$
M = \frac{4\pi^2 \times \frac{25}{6} \times 10^{-5}}{(25 \times 10^{-6}) \times \left(\frac{\pi}{2}\right)^2} = \frac{4 \times 25 \times 10^{-5} \times 4}{6 \times 25 \times 10^{-6}} = \frac{160}{6} \approx 27\text{ A m}^2
$$

**Part 2: New time period $T'$**

1. With the $0.50\text{ cm}$ edge horizontal, the new horizontal width is $b' = 0.50\text{ cm}$, so the new moment of inertia is $I' = \frac{m'}{12}(L^2 + b'^2)$.
2. Since $M$ and $B$ are unchanged, take the ratio of the two time periods:

$$
\frac{T'}{T} = \sqrt{\frac{I'}{I}} = \sqrt{\frac{L^2 + b'^2}{L^2 + b^2}} = \sqrt{\frac{(7.0)^2 + (0.50)^2}{(7.0)^2 + (1.0)^2}} = \sqrt{\frac{49.25}{50}} = 0.992
$$

3. Multiply by $T = \frac{\pi}{2}\text{ s}$:

$$
T' = 0.992 \times \frac{\pi}{2}\text{ s} = 0.496\pi\text{ s}
$$

---

### Example 4: Torque Between Two Perpendicular Dipoles

A short magnetic dipole of moment $M_1$ lies along the perpendicular bisector (equatorial line) of another short dipole of moment $M_2$ at a centre-to-centre distance $r$ ($r \gg a$, where $2a$ is the length of $M_1$). Find the torque on $M_1$ due to $M_2$.

![Diagram of a magnetic dipole showing axial and equatorial positions](assets/magnetic-dipole-field-geometry.webp)
*Figure: Geometric representation of a magnetic dipole illustrating its poles and the equatorial line where the field of one dipole acts on the perpendicular dipole.*

**Idea / Strategy:** Because $M_2$ produces a non-uniform magnetic field that weakens with distance, we treat $M_1$ as two poles $+m$ and $-m$ separated by $2a$ (where $M_1 = 2ma$), find the field due to $M_2$ at each pole, and sum the torques about the centre of $M_1$.

1. Every point along the axis of $M_1$ lies on the equatorial line of $M_2$. At an equatorial distance $d$ from $M_2$, the magnetic field due to $M_2$ has magnitude $\frac{\mu_0}{4\pi}\frac{M_2}{d^3}$ and points antiparallel to $\vec{M}_2$ (downward if $\vec{M}_2$ points upward).
2. The South pole ($-m$) of $M_1$ is at distance $r - a$ from $M_2$, and the North pole ($+m$) is at distance $r + a$. The magnitudes of the fields at these poles are:

$$
B_1 = \frac{\mu_0}{4\pi}\frac{M_2}{(r - a)^3}, \qquad B_2 = \frac{\mu_0}{4\pi}\frac{M_2}{(r + a)^3}
$$

3. The force on $-m$ is $F_1 = mB_1$ (upward, opposite to $\vec{B}_1$) and the force on $+m$ is $F_2 = mB_2$ (downward, along $\vec{B}_2$). Both forces twist $M_1$ in the same rotational sense about its centre, each with lever arm $a$:

$$
\tau = F_1 a + F_2 a = (F_1 + F_2)a = \left[\frac{\mu_0}{4\pi}\frac{M_2}{(r - a)^3}m + \frac{\mu_0}{4\pi}\frac{M_2}{(r + a)^3}m\right]a
$$

4. Since $a \ll r$, we approximate $(r - a)^3 \approx r^3$ and $(r + a)^3 \approx r^3$:

$$
\tau \approx \frac{\mu_0}{4\pi} M_2 m \left(\frac{1}{r^3} + \frac{1}{r^3}\right)a = \frac{\mu_0 M_2 (2ma)}{4\pi r^3} = \frac{\mu_0 M_1 M_2}{4\pi r^3}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Net force in uniform field | $\vec{F}_{\text{res}} = \vec{0}$ | Zero for any orientation $\theta$ ($\text{N}$) |
| Torque in uniform field | $\vec{\tau} = \vec{M} \times \vec{B}$, $\tau = MB\sin\theta$ | Independent of reference point ($\text{N m}$) |
| Potential energy | $U = -MB\cos\theta = -\vec{M} \cdot \vec{B}$ | Minimum at $\theta = 0^\circ$, maximum at $\theta = \pi$ ($\text{J}$) |
| Work done in slow rotation | $W = MB(\cos\theta_1 - \cos\theta_2)$ | External work from $\theta_1$ to $\theta_2$ ($\text{J}$) |
| Angular SHM equation | $I\alpha = -MB\theta$ | Valid only for small $\theta$ ($\text{rad/s}^2$) |
| Angular frequency of SHM | $\omega = \sqrt{\frac{MB}{I}}$ | $I = I_{\text{cm}}$ (free) or $I_{\text{hinge}}$ (hinged) ($\text{rad/s}$) |
| Time period of SHM | $T = 2\pi\sqrt{\frac{I}{MB}}$ | Small-amplitude oscillation period ($\text{s}$) |

---

## Common Mistakes and JEE Traps

1. **Treating large-angle oscillations as SHM:**
   - **Wrong:** Assuming a magnet released from $\theta = 90^\circ$ or $120^\circ$ executes SHM with period $T = 2\pi\sqrt{\frac{I}{MB}}$.
   - **Right:** The approximation $\sin\theta \approx \theta$ only holds for small angles. Large-angle motion is **oscillatory and periodic**, but **not SHM**.

2. **Forgetting the minus sign in potential energy:**
   - **Wrong:** Writing $U = +MB\cos\theta$ and concluding $\theta = 0^\circ$ is unstable or getting negative work when rotating away from $\theta = 0^\circ$.
   - **Right:** $U = -MB\cos\theta$, so $U$ is minimum ($-MB$) at $\theta = 0^\circ$ (stable equilibrium) and maximum ($+MB$) at $\theta = \pi$ (unstable equilibrium).

3. **Using uniform-field shortcuts in a non-uniform field:**
   - **Wrong:** Setting $F_{\text{res}} = 0$ when a dipole is placed near another magnet or in a spatially varying field.
   - **Right:** In a non-uniform field, $\vec{B}$ differs at the two poles, so calculate $\vec{F}_+ = +m\vec{B}_+$ and $\vec{F}_- = -m\vec{B}_-$ separately to find both $\vec{F}_{\text{res}}$ and $\vec{\tau}$.

---

## Quick Check (Try It Yourself)

**Question 1:** A magnetic dipole of moment $\vec{M}$ is aligned antiparallel to a uniform magnetic field $\vec{B}$ ($\theta = \pi$). What are the torque, potential energy, and equilibrium type at this orientation?

<details>
<summary>Show Answer & Explanation</summary>

At $\theta = \pi$, $\sin\pi = 0$ and $\cos\pi = -1$. Therefore:

- Torque: $\tau = MB\sin\pi = 0$.
- Potential energy: $U = -MB\cos\pi = +MB$ (maximum).
- Equilibrium: **Unstable equilibrium**, because any tiny angular displacement creates a torque that rotates the dipole away from $\theta = \pi$ toward $\theta = 0$.

</details>

**Question 2:** A bar magnet hinged at one end (moment of inertia $I_{\text{hinge}}$) oscillates with small amplitude in a uniform magnetic field $B$. How does its time period compare to when it is free to rotate about its centre of mass (moment of inertia $I_{\text{cm}}$)?

<details>
<summary>Show Answer & Explanation</summary>

Since $T = 2\pi\sqrt{\frac{I}{MB}}$, the time period depends on the moment of inertia about the actual axis of rotation:

$$T_{\text{hinged}} = 2\pi\sqrt{\frac{I_{\text{hinge}}}{MB}}, \qquad T_{\text{free}} = 2\pi\sqrt{\frac{I_{\text{cm}}}{MB}}$$

Because $I_{\text{hinge}} > I_{\text{cm}}$ (by the parallel-axis theorem), the hinged magnet has a **longer time period** than the free magnet.

</details>

**Question 3:** A magnetic dipole of moment $M$ is released from rest at $\theta = 90^\circ$ in a uniform magnetic field $B$. What is its maximum kinetic energy?

<details>
<summary>Show Answer & Explanation</summary>

Maximum kinetic energy occurs at minimum potential energy ($\theta = 0^\circ$). Applying conservation of mechanical energy between $\theta = 90^\circ$ and $\theta = 0^\circ$:

$$-MB\cos 90^\circ + 0 = -MB\cos 0^\circ + (\text{KE})_{\max}$$

$$0 = -MB + (\text{KE})_{\max} \implies (\text{KE})_{\max} = MB$$

</details>

