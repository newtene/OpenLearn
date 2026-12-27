## Introduction

Have you ever wondered how a rocket launch decides whether a spacecraft crashes back into the ocean, settles into a steady orbit around Earth, or leaves our planet forever to visit Mars? Or how two stars in deep space can dance around each other in a cosmic waltz without crashing together? Both questions come down to the same core physics: how **gravity**, **speed**, and **energy** shape the path of moving objects.

Think of throwing a ball horizontally from the top of a very tall mountain. If you toss it gently, it curves downward and hits the ground nearby. Throw it harder, and it travels farther before landing. If you could throw it fast enough and there were no air resistance Earth's surface would curve away beneath the ball at the exact same rate the ball falls, putting it into a continuous loop around the planet. Push the speed even higher, and the loop stretches into an oval, until finally the ball breaks free from Earth's gravitational pull altogether.

Before diving into this lesson, you should be comfortable with:
- Newton's law of universal gravitation ($F = \frac{Gm_1m_2}{r^2}$) and gravitational potential energy ($U = -\frac{Gm_1m_2}{r}$).
- Centripetal force ($F_c = \frac{mv^2}{r} = m\omega^2 r$) and angular momentum ($L = mvr \sin\theta$).
- Conservation of mechanical energy and centre of mass for a two-body system.

---

## Tangential Projection and Orbital Trajectories

Suppose a body of mass $m$ is projected **tangentially** (perpendicular to the radial line from Earth's centre, i.e., at angle $\frac{\pi}{2}$) from a height $h$ above Earth's surface. Its initial distance from Earth's centre is:

![Newton's cannonball diagram showing suborbital return, circular orbit, elliptical orbit, and escape trajectories from a height above Earth](assets/newton-cannon.webp)
*Figure: Tangential projection from a height above Earth's surface: depending on the launch speed, the projectile returns to Earth, enters a circular or elliptical orbit, or escapes Earth's gravity.*

$$
r = R + h
$$

where $R$ is the radius of Earth and $M_e$ (or $M$) is the mass of Earth. The exact shape of the trajectory whether the body falls back, orbits in a circle or ellipse, or escapes to infinity depends entirely on the projection speed $v$.

To understand the boundary between crashing into Earth and staying in orbit, we first find the **minimum tangential speed** needed so that the body just grazes Earth's surface at the opposite side of its path.

### Deriving the Grazing Velocity

When a particle is projected tangentially from point $A$ at height $h$ ($r = R + h$) with the minimum speed $v_A$ required to just graze Earth's surface at the diametrically opposite point $B$, its path is an ellipse. The centre of Earth lies at the **farther focus** of this ellipse, making $A$ the apogee (farthest point) and $B$ the perigee (closest point).

At both vertices $A$ and $B$ of the ellipse, the velocity is perpendicular to the radial line, and the ellipse has the **same radius of curvature** $\rho$. Applying Newton's second law along the radial direction at $A$ and $B$:

$$
\frac{mv_A^2}{\rho} = \frac{GM_e m}{r^2} \quad \text{and} \quad \frac{mv_B^2}{\rho} = \frac{GM_e m}{R^2}
$$

By conservation of mechanical energy between $A$ and $B$:

$$
-\frac{GM_e m}{r} + \frac{1}{2}mv_A^2 = -\frac{GM_e m}{R} + \frac{1}{2}mv_B^2
$$

Rearranging to group potential and kinetic energy terms:

$$
GM_e m \left(\frac{1}{R} - \frac{1}{r}\right) = \frac{1}{2}\left(mv_B^2 - mv_A^2\right)
$$

Substitute $mv_A^2 = \frac{\rho GM_e m}{r^2}$ and $mv_B^2 = \frac{\rho GM_e m}{R^2}$:

$$
GM_e m \left(\frac{r - R}{Rr}\right) = \frac{1}{2}\rho GM_e m \left(\frac{1}{R^2} - \frac{1}{r^2}\right) = \frac{1}{2}\rho GM_e m \frac{(r - R)(r + R)}{R^2 r^2}
$$

Canceling $GM_e m \frac{(r - R)}{Rr}$ from both sides gives the radius of curvature:

$$
\rho = \frac{2Rr}{R + r} = \frac{2R(R + h)}{2R + h}
$$

Substituting $\rho$ back into $v_A^2 = \frac{\rho GM_e}{r^2}$ yields the minimum grazing velocity:

$$
v_A^2 = \frac{2GM_e R}{r(r + R)} = \frac{GM_e}{r}\left(\frac{2R}{r + R}\right)
$$

$$
v_{\text{min}} = \sqrt{\frac{GM_e}{r}\left(\frac{2R}{r + R}\right)}
$$

### The Six Trajectory Regimes

Two other benchmark speeds control the shape of the trajectory at distance $r$:
- **Critical (orbital) velocity** for a circular orbit: $v_c = \sqrt{\frac{GM_e}{r}}$.
- **Escape velocity** from distance $r$: $v_{\text{esc}} = \sqrt{\frac{2GM_e}{r}}$.

Depending on how the projection speed $v$ compares with $v_{\text{min}}$, $v_c$, and $v_{\text{esc}}$, six distinct outcomes occur.

```mermaid
flowchart TD
    A["Tangential projection at r = R + h"] --> B{"Compare v with benchmarks"}
    B -->|"v < v_min"| C["Body returns to Earth"]
    B -->|"v_min < v < v_c"| D["Ellipse: Earth at far-focus"]
    B -->|"v = v_c"| E["Circular orbit of radius r"]
    B -->|"v_c < v < v_esc (TE < 0)"| F["Ellipse: Earth at near-focus"]
    B -->|"v = v_esc (TE = 0)"| G["Parabolic escape path"]
    B -->|"v > v_esc (TE > 0)"| H["Hyperbolic escape path"]
```

### Regime 1: Suborbital Return to Earth

$$
v < \sqrt{\frac{GM}{r}\left(\frac{2R}{r + R}\right)}
$$

The projection speed is below the grazing threshold, so the curved path intersects Earth's surface and the body returns to Earth.

### Regime 2: Elliptical Orbit with Earth at the Far-Focus

$$
\sqrt{\frac{GM}{r}} > v > \sqrt{\frac{GM}{r}\left(\frac{2R}{r + R}\right)}
$$

Here the body has enough speed to clear Earth's surface, but less than the circular orbital speed. It enters a closed elliptical orbit with Earth's centre at the **far-focus** relative to the point of projection (the launch point is the apogee).

### Regime 3: Circular Orbit

$$
v = \sqrt{\frac{GM_e}{r}}
$$

When the projection speed equals the critical velocity of the orbit, the gravitational pull exactly supplies the centripetal force needed for a **circular orbit of radius $r$**.

### Regime 4: Elliptical Orbit with Earth at the Near-Focus

$$
\sqrt{\frac{2GM_e}{r}} > v > \sqrt{\frac{GM_e}{r}} \quad (\text{Total Energy } TE < 0)
$$

Because $v$ exceeds the circular speed, the body swings outward beyond radius $r$, but since $TE < 0$ it remains gravitationally bound. It follows an elliptical orbit with Earth's centre at the **near-focus** relative to the point of projection (the launch point is the perigee).

### Regime 5: Parabolic Escape

$$
v = v_{\text{esc}} = \sqrt{\frac{2GM_e}{r}} \quad (TE = 0)
$$

The kinetic energy exactly balances the negative gravitational potential energy, making total mechanical energy zero. The body just escapes Earth's gravity along a **parabolic path**.

### Regime 6: Hyperbolic Escape

$$
v > v_{\text{esc}} = \sqrt{\frac{2GM_e}{r}} \quad (TE > 0)
$$

With excess kinetic energy, total mechanical energy is positive. The body escapes Earth's gravity along an open **hyperbolic path** and still has residual speed at infinity.

The table below summarizes all six regimes side by side for quick comparison.

| Speed Condition | Total Energy ($TE$) | Trajectory Shape | Earth's Position / Outcome |
|---|---|---|---|
| $v < \sqrt{\frac{GM}{r}\left(\frac{2R}{r+R}\right)}$ | $TE < 0$ | Intersects Earth | Body returns to Earth |
| $\sqrt{\frac{GM}{r}} > v > \sqrt{\frac{GM}{r}\left(\frac{2R}{r+R}\right)}$ | $TE < 0$ | Elliptical orbit | Earth is at the **far-focus** |
| $v = \sqrt{\frac{GM_e}{r}}$ | $TE < 0$ | Circular orbit of radius $r$ | Earth is at the **centre** |
| $\sqrt{\frac{2GM_e}{r}} > v > \sqrt{\frac{GM_e}{r}}$ | $TE < 0$ | Elliptical orbit | Earth is at the **near-focus** |
| $v = v_{\text{esc}} = \sqrt{\frac{2GM_e}{r}}$ | $TE = 0$ | Parabolic path | Body just escapes Earth's gravity |
| $v > v_{\text{esc}} = \sqrt{\frac{2GM_e}{r}}$ | $TE > 0$ | Hyperbolic path | Body escapes Earth's gravity |

---

## Double (Binary) Star System

When a planet orbits the Sun, the Sun is so massive that we treat it as fixed. However, when **two stars of comparable mass** $m_1$ and $m_2$ (separated by distance $r$) interact under their mutual gravitational attraction, neither star stays still. Instead, both revolve in circular orbits around their **common centre of mass (COM)**. Such a pair is called a **binary star system** (or double star system).

### Why Both Stars Share the Same Angular Velocity and Period

Because there is no external force on the two-star system, the centre of mass remains at rest. For the COM to stay fixed on the line joining the two stars at all times, both stars must always remain on opposite sides of the COM, sweeping out the same angle in the same time:

$$
\omega_1 = \omega_2 = \omega \quad \text{and} \quad T_1 = T_2 = T
$$

### Distances from the Centre of Mass

Let $r_1$ be the distance of star $m_1$ from the COM, and $r_2$ be the distance of star $m_2$ from the COM. By definition of the centre of mass and the total separation $r$:

$$
m_1 r_1 = m_2 r_2 \quad \text{and} \quad r_1 + r_2 = r
$$

Solving these two equations together gives the orbital radii:

$$
r_1 = \frac{m_2 r}{m_1 + m_2}, \qquad r_2 = \frac{m_1 r}{m_1 + m_2}
$$

Notice the inverse relationship: the **heavier star orbits closer** to the centre of mass, while the **lighter star orbits farther** from it.

### Angular Velocity and Time Period

The mutual gravitational force $F = \frac{Gm_1 m_2}{r^2}$ provides the centripetal force for each star's circular motion:

$$
\frac{Gm_1 m_2}{r^2} = m_1 \omega^2 r_1 = m_2 \omega^2 r_2
$$

Substituting $r_1 = \frac{m_2 r}{m_1 + m_2}$ into $\frac{Gm_1 m_2}{r^2} = m_1 \omega^2 r_1$:

$$
\frac{Gm_1 m_2}{r^2} = m_1 \omega^2 \left(\frac{m_2 r}{m_1 + m_2}\right)
$$

Canceling $m_1 m_2$ from both sides gives the common angular velocity:

$$
\omega^2 = \frac{G(m_1 + m_2)}{r^3}
$$

And the common time period of revolution is:

$$
T = \frac{2\pi}{\omega} = 2\pi \sqrt{\frac{r^3}{G(m_1 + m_2)}}
$$

### System Angular Momentum and Reduced Mass

The total angular momentum $L$ of the binary star system about its centre of mass is the sum of the individual angular momenta:

$$
L = m_1 v_1 r_1 + m_2 v_2 r_2
$$

Since $v_1 = \omega r_1$ and $v_2 = \omega r_2$:

$$
L = \left(m_1 r_1^2 + m_2 r_2^2\right)\omega
$$

Substitute $r_1 = \frac{m_2 r}{m_1 + m_2}$ and $r_2 = \frac{m_1 r}{m_1 + m_2}$:

$$
L = \left[m_1 \frac{m_2^2 r^2}{(m_1 + m_2)^2} + m_2 \frac{m_1^2 r^2}{(m_1 + m_2)^2}\right]\omega = \frac{m_1 m_2 (m_2 + m_1)}{(m_1 + m_2)^2} \omega r^2 = \left(\frac{m_1 m_2}{m_1 + m_2}\right)\omega r^2
$$

Defining the **reduced mass** of the system as $\mu = \frac{m_1 m_2}{m_1 + m_2}$, the system angular momentum takes the compact form:

$$
L = \mu \omega r^2
$$

---

## Progressive Worked Examples

### Example 1: Grazing Velocity from Height $h = R$

**Idea / Strategy:** Use the grazing velocity formula $v_{\text{min}} = \sqrt{\frac{GM_e}{r}\left(\frac{2R}{r+R}\right)}$ with $r = R + h$, and compare it with the circular orbital speed at the same height.

Suppose a particle is projected tangentially from a height $h = R$ above Earth's surface. Find the minimum speed required so that it just grazes Earth's surface, and compare it with the circular orbital speed at that height.

**Step 1: Find the distance from Earth's centre.**

$$
r = R + h = R + R = 2R
$$

**Step 2: Apply the minimum grazing velocity formula.**

$$
v_{\text{min}} = \sqrt{\frac{GM_e}{r}\left(\frac{2R}{r + R}\right)} = \sqrt{\frac{GM_e}{2R}\left(\frac{2R}{2R + R}\right)} = \sqrt{\frac{GM_e}{3R}}
$$

**Step 3: Compare with the circular orbital speed $v_c$.**

$$
v_c = \sqrt{\frac{GM_e}{r}} = \sqrt{\frac{GM_e}{2R}}
$$

Since $\sqrt{\frac{GM_e}{3R}} < \sqrt{\frac{GM_e}{2R}}$, any speed between $\sqrt{\frac{GM_e}{3R}}$ and $\sqrt{\frac{GM_e}{2R}}$ puts the particle into an elliptical orbit with Earth at the **far-focus**.

---

### Example 2: Binary Star System with Masses $m$ and $2m$

**Idea / Strategy:** First locate the centre of mass to find the orbital radius of each star, then equate the mutual gravitational force to each star's centripetal force to find speeds, period, kinetic energies, and angular momenta.

In a double star system, two stars Star-1 of mass $m$ and Star-2 of mass $2m$ are separated by a distance $d$ and rotate about their common centre of mass. Deduce the period of revolution $T$, find their orbital speeds $v_1$ and $v_2$, compare their speeds, periods, kinetic energies, and angular momenta, and show that $\frac{L_{\text{big}}}{L_{\text{small}}} = \frac{KE_{\text{big}}}{KE_{\text{small}}}$.

**Step 1: Locate the centre of mass.**

Using $r_1 = \frac{m_2 d}{m_1 + m_2}$ and $r_2 = \frac{m_1 d}{m_1 + m_2}$ with $m_1 = m$ and $m_2 = 2m$:

$$
r_1 = \frac{2m}{m + 2m} d = \frac{2d}{3} \quad (\text{for smaller star } m)
$$

$$
r_2 = \frac{m}{m + 2m} d = \frac{d}{3} \quad (\text{for bigger star } 2m)
$$

**Step 2: Find the period of revolution $T$.**

The gravitational force on either star is:

$$
F = \frac{G(2m)m}{d^2}
$$

Considering the rotation of the smaller star (mass $m$, radius $\frac{2d}{3}$), this force supplies the centripetal force $m\omega^2 r_1$ (the bigger star gives the exact same value $\frac{2md\omega^2}{3}$):

$$
\frac{G(2m)m}{d^2} = m\left(\frac{2d}{3}\right)\omega^2 \implies \omega^2 = \frac{3Gm}{d^3}
$$

Therefore, the period of revolution is:

$$
T = \frac{2\pi}{\omega} = 2\pi \sqrt{\frac{d^3}{3Gm}}
$$

**Step 3: Find the orbital speeds $v_1$ and $v_2$.**

For Star-1 (mass $m$, radius $\frac{2d}{3}$):

$$
\frac{G(2m)m}{d^2} = \frac{mv_1^2}{2d/3} \implies v_1^2 = \frac{4Gm}{3d} \implies v_1 = 2\sqrt{\frac{Gm}{3d}}
$$

For Star-2 (mass $2m$, radius $\frac{d}{3}$):

$$
\frac{G(2m)m}{d^2} = \frac{(2m)v_2^2}{d/3} \implies v_2^2 = \frac{Gm}{3d} \implies v_2 = \sqrt{\frac{Gm}{3d}}
$$

Thus, the speed ratio is:

$$
\frac{v_1}{v_2} = \frac{2}{1}
$$

**Step 4: Compare time periods, kinetic energies, and angular momenta.**

- **Time periods:** $T_1 = \frac{2\pi(2d/3)}{v_1}$ and $T_2 = \frac{2\pi(d/3)}{v_2}$, which gives $\frac{T_1}{T_2} = \frac{1}{1}$.
- **Kinetic energies:** $KE_1 = \frac{1}{2}mv_1^2 = \frac{2Gm^2}{3d}$ and $KE_2 = \frac{1}{2}(2m)v_2^2 = \frac{Gm^2}{3d}$, so $\frac{KE_1}{KE_2} = \frac{2}{1}$.
- **Angular momenta:** $L_1 = mv_1\left(\frac{2d}{3}\right)$ and $L_2 = 2mv_2\left(\frac{d}{3}\right)$, so $\frac{L_1}{L_2} = \frac{2}{1}$.

| Quantity | Star-1 (Mass $m$, $r_1 = \frac{2d}{3}$) | Star-2 (Mass $2m$, $r_2 = \frac{d}{3}$) | Ratio (Star-1 / Star-2) |
|---|---|---|---|
| Orbital Speed | $v_1 = 2\sqrt{\frac{Gm}{3d}}$ | $v_2 = \sqrt{\frac{Gm}{3d}}$ | $\frac{v_1}{v_2} = \frac{2}{1}$ |
| Time Period | $T_1 = \frac{2\pi(2d/3)}{v_1} = 2\pi\sqrt{\frac{d^3}{3Gm}}$ | $T_2 = \frac{2\pi(d/3)}{v_2} = 2\pi\sqrt{\frac{d^3}{3Gm}}$ | $\frac{T_1}{T_2} = \frac{1}{1}$ |
| Kinetic Energy | $KE_1 = \frac{1}{2}mv_1^2$ | $KE_2 = \frac{1}{2}(2m)v_2^2$ | $\frac{KE_1}{KE_2} = \frac{2}{1}$ |
| Angular Momentum | $L_1 = mv_1\left(\frac{2d}{3}\right)$ | $L_2 = 2mv_2\left(\frac{d}{3}\right)$ | $\frac{L_1}{L_2} = \frac{2}{1}$ |

**Step 5: Prove that the ratio of angular momenta equals the ratio of kinetic energies.**

Using moments of inertia about the centre of mass ($I = mr^2$):

$$
I_{\text{big}} = (2m)\left(\frac{d}{3}\right)^2 = \frac{2md^2}{9}, \qquad I_{\text{small}} = m\left(\frac{2d}{3}\right)^2 = \frac{4md^2}{9}
$$

Since both stars have the same angular velocity $\omega$:

$$
\frac{(I\omega)_{\text{big}}}{(I\omega)_{\text{small}}} = \frac{I_{\text{big}}}{I_{\text{small}}} = \frac{(2m)(d/3)^2}{m(2d/3)^2} = \frac{1}{2}
$$

Similarly, the ratio of their kinetic energies is:

$$
\frac{\left(\frac{1}{2}I\omega^2\right)_{\text{big}}}{\left(\frac{1}{2}I\omega^2\right)_{\text{small}}} = \frac{I_{\text{big}}}{I_{\text{small}}} = \frac{1}{2}
$$

Both ratios equal $\frac{1}{2}$, proving that the ratio of their angular momenta about the centre of mass is the same as the ratio of their kinetic energies.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Grazing velocity at $r = R + h$ | $v_{\text{min}} = \sqrt{\frac{GM_e}{r}\left(\frac{2R}{r+R}\right)}$ | Minimum tangential speed to clear Earth's surface ($\text{m/s}$) |
| Circular orbital velocity | $v_c = \sqrt{\frac{GM_e}{r}}$ | Speed for a circular orbit of radius $r$ ($\text{m/s}$) |
| Escape velocity at distance $r$ | $v_{\text{esc}} = \sqrt{\frac{2GM_e}{r}}$ | Speed for $TE = 0$ parabolic escape ($\text{m/s}$) |
| Binary star orbital radii | $r_1 = \frac{m_2 r}{m_1 + m_2}, \quad r_2 = \frac{m_1 r}{m_1 + m_2}$ | Distances of $m_1, m_2$ from COM ($\text{m}$) |
| Binary star angular velocity | $\omega^2 = \frac{G(m_1 + m_2)}{r^3}$ | Common angular speed of both stars ($\text{rad/s}$) |
| Binary star time period | $T = 2\pi\sqrt{\frac{r^3}{G(m_1 + m_2)}}$ | Common orbital period $T_1 = T_2$ ($\text{s}$) |
| Reduced mass | $\mu = \frac{m_1 m_2}{m_1 + m_2}$ | Effective mass of two-body system ($\text{kg}$) |
| Binary system angular momentum | $L = \mu \omega r^2$ | Total angular momentum about COM ($\text{kg m}^2/\text{s}$) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming Earth is always at the *near-focus* of an elliptical orbit for any launch speed below escape velocity.
   **Right:** When $v_{\text{min}} < v < v_c$, the projection point is the **apogee**, so Earth is at the **far-focus**. Earth is at the **near-focus** only when $v_c < v < v_{\text{esc}}$.

2. **Wrong:** Using the separation distance $r$ (or $d$) as the orbital radius in the centripetal force equation $\frac{mv^2}{r}$ for a binary star.
   **Right:** The gravitational force depends on the **total separation** $r$ ($\frac{Gm_1 m_2}{r^2}$), whereas the centripetal force for star $m_1$ uses its **distance from the COM** $r_1$ ($m_1 \omega^2 r_1$ or $\frac{m_1 v_1^2}{r_1}$).

3. **Wrong:** Thinking the heavier star in a binary pair moves faster or has more kinetic energy.
   **Right:** Since $m_1 r_1 = m_2 r_2$ and $\omega$ is the same, $v \propto r \propto \frac{1}{m}$. The **lighter star** has the larger orbit, higher speed, greater kinetic energy, and larger angular momentum ($v_1/v_2 = KE_1/KE_2 = L_1/L_2 = m_2/m_1$).

4. **Wrong:** Confusing the binary star period $T = 2\pi\sqrt{\frac{r^3}{G(m_1 + m_2)}}$ with the single-planet period $T = 2\pi\sqrt{\frac{r^3}{GM}}$.
   **Right:** In a binary system where both masses are comparable, the denominator must contain the **sum of both masses** $(m_1 + m_2)$, not just one star's mass.

---

## Quick Check (Try It Yourself)

**Question 1:** A satellite at a distance $r = 3R$ from Earth's centre is projected tangentially with speed $v = \sqrt{\frac{GM_e}{2R}}$. What is the shape of its trajectory, and where is Earth's centre located?

<details>
<summary>Show Answer & Explanation</summary>

At $r = 3R$, the circular orbital speed is:

$$v_c = \sqrt{\frac{GM_e}{3R}}$$

The escape velocity at $r = 3R$ is:

$$v_{\text{esc}} = \sqrt{\frac{2GM_e}{3R}}$$

Compare the given speed $v = \sqrt{\frac{GM_e}{2R}}$ with $v_c$ and $v_{\text{esc}}$: since $\frac{1}{3} < \frac{1}{2} < \frac{2}{3}$, we have $v_c < v < v_{\text{esc}}$ (with $TE < 0$). Therefore, the satellite moves in an **elliptical orbit with Earth at the near-focus** relative to the point of projection.

</details>

**Question 2:** Two stars of masses $m$ and $3m$ separated by distance $d$ form a binary system revolving about their common centre of mass. Find the ratio of the kinetic energy of the lighter star to that of the heavier star ($\frac{KE_{\text{light}}}{KE_{\text{heavy}}}$).

<details>
<summary>Show Answer & Explanation</summary>

Both stars share the same angular velocity $\omega$, so $KE = \frac{1}{2}I\omega^2 \propto I = mr^2$.

The distances from the centre of mass are $r_{\text{light}} = \frac{3d}{4}$ and $r_{\text{heavy}} = \frac{d}{4}$.

$$\frac{KE_{\text{light}}}{KE_{\text{heavy}}} = \frac{m\left(\frac{3d}{4}\right)^2}{3m\left(\frac{d}{4}\right)^2} = \frac{9}{3} = 3 : 1$$

</details>

**Question 3:** A binary star system consists of two stars of masses $m_1$ and $m_2$ separated by distance $r$. If the total angular momentum of the system about its centre of mass is $L$, express $L$ in terms of $G$, $m_1$, $m_2$, and $r$.

<details>
<summary>Show Answer & Explanation</summary>

The system angular momentum is $L = \mu \omega r^2$, where the reduced mass is $\mu = \frac{m_1 m_2}{m_1 + m_2}$ and the angular velocity is $\omega = \sqrt{\frac{G(m_1 + m_2)}{r^3}}$.

Substituting $\mu$ and $\omega$:

$$L = \left(\frac{m_1 m_2}{m_1 + m_2}\right) \sqrt{\frac{G(m_1 + m_2)}{r^3}} r^2 = m_1 m_2 \sqrt{\frac{Gr}{m_1 + m_2}}$$

</details>

