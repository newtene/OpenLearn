# Satellite Motion, Energy, and Geostationary Orbits

## Introduction

Every time you check a live weather map, watch a satellite television broadcast, or use GPS navigation, you are relying on artificial satellites silently circling the Earth. Understanding how these satellites stay aloft without falling and how much energy it takes to place them into a specific orbit or move them from one orbit to another is one of the most practical applications of Newtonian gravitation.

Think of swinging a stone tied to a string in a horizontal circle. If you let go, the stone flies off in a straight line; if you stop swinging, gravity pulls it straight down. A satellite in circular orbit is in a constant state of free fall toward the Earth, yet its sideways (tangential) speed is just fast enough that the Earth curves away beneath it at the exact same rate it falls.

Before diving into this lesson, you should be comfortable with:
- Newton's law of universal gravitation ($F = \frac{GMm}{r^2}$)
- Uniform circular motion and centripetal force ($\frac{mv^2}{r}$)
- Gravitational potential energy ($U = -\frac{GMm}{r}$) and conservation of mechanical energy
- Kepler's third law of planetary motion ($T^2 \propto r^3$)

---

## Circular Motion of a Satellite Around a Planet

Suppose a satellite of mass $m_0$ is placed at a distance $r$ from the centre of a planet of mass $M_e$. If the satellite has no sideways velocity, the planet's gravitational pull drags it straight down until it collides with the surface. To avoid collision and maintain a circular orbit of radius $r$, the satellite must move tangentially at a precise speed so that gravity provides the exact centripetal force required to bend its path into a circle.

### Deriving the Orbital Velocity

Equating the gravitational force of attraction to the required centripetal force for circular motion:

$$
\frac{GM_e m_0}{r^2} = \frac{m_0 v^2}{r}
$$

Cancelling $m_0$ and one factor of $r$ from both sides gives $v^2 = \frac{GM_e}{r}$. Taking the square root yields the **orbital velocity** ($v_0$):

$$
v_0 = \sqrt{\frac{GM_e}{r}}
$$

Notice that the orbital velocity does not depend on the mass $m_0$ of the satellite a heavy space station and a tiny CubeSat at the same orbital radius $r$ must travel at the exact same speed.

---

## Essential Conditions for a Stable Satellite Orbit

Not every circular path around the Earth is a physically possible orbit. Because gravity always pulls directly toward the centre of the Earth, the orbital plane and centre are strictly constrained:

1. **Coincident Centres:** The centre of the satellite's circular orbit must coincide with the centre of the Earth.
2. **Plane Through Earth's Centre:** The plane of the satellite's orbit must pass through the centre of the Earth.

For example, a satellite cannot orbit in a circle parallel to the equator at a northern latitude (such as directly over $45^\circ\text{ N}$), because the gravitational force points toward the Earth's centre, not toward the centre of that latitude circle. Only orbits whose planes slice through the Earth's centre (such as equatorial or polar orbits) satisfy this requirement, and equatorial orbits are stable for geostationary applications.

---

## Energy of a Satellite in Circular Orbit

When a satellite orbits a planet, it possesses both **kinetic energy** (due to its orbital motion) and **gravitational potential energy** (due to its position in the planet's gravitational field). Let us see how these two energies relate to each other.

### Kinetic Energy ($KE$)

From the force-balance equation $\frac{m_0 v_0^2}{r} = \frac{GM_e m_0}{r^2}$, we have $m_0 v_0^2 = \frac{GM_e m_0}{r}$. Substituting this into $KE = \frac{1}{2}m_0 v_0^2$:

$$
KE = \frac{GM_e m_0}{2r}
$$

### Gravitational Potential Energy ($U$ or $PE$)

Taking the reference of zero potential energy at infinity, the gravitational potential energy of the planet-satellite system at separation $r$ is:

$$
U = -\frac{GM_e m_0}{r}
$$

### Total Mechanical Energy ($TE$)

Adding the kinetic and potential energies gives the total mechanical energy:

$$
TE = KE + PE = \frac{GM_e m_0}{2r} + \left(-\frac{GM_e m_0}{r}\right)
$$

$$
TE = -\frac{GM_e m_0}{2r}
$$

The negative sign of the total energy is physically crucial: it indicates that the satellite is **bound** to the planet in a closed system and cannot escape to infinity on its own.

---

## Binding Energy and Orbit Transfers

If a satellite is bound to a planet with negative total energy, how much energy would we need to supply so that it just breaks free and reaches infinity with zero speed?

### Binding Energy ($BE$)

The **binding energy** of a closed system is defined as the modulus (magnitude) of its total mechanical energy. It represents the minimum energy required to unbind the satellite from the planet's gravitational pull:

$$
BE = -TE = \frac{GMm}{2r} = \frac{1}{2}mv_0^2
$$

We can also express binding energy in terms of the satellite's angular momentum $L = m v_0 r$. Since $v_0 = \frac{L}{mr}$, substituting into $\frac{1}{2}mv_0^2$ gives:

$$
BE = \frac{L^2}{2mr^2}
$$

Putting all these relationships together for any circular orbit:

$$
BE = KE = -TE = -\frac{PE}{2}
$$

### Work Done in Changing a Satellite's Orbit

Suppose we want to transfer a satellite of mass $m$ from a circular orbit of radius $r_1$ to another circular orbit of radius $r_2$ around a planet of mass $M$. By the work-energy theorem, the external work done ($W$) equals the change in total mechanical energy of the system:

$$
W = E_2 - E_1 = \left(-\frac{GMm}{2r_2}\right) - \left(-\frac{GMm}{2r_1}\right)
$$

$$
W = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right)
$$

Notice that if $r_2 > r_1$ (raising the satellite to a higher orbit), $W$ is positive we must supply energy to lift the satellite, even though its orbital speed in the higher orbit will actually be smaller!

---

## Geostationary Satellites

Imagine trying to aim a satellite dish on your roof toward a satellite that zips across the sky every 90 minutes. You would need a motorized tracking dish. To avoid this, communication and weather satellites are placed in a **geostationary orbit** so that, from the ground, the satellite appears completely motionless in the sky.

![Diagram of a satellite in a circular geosynchronous orbit around the Earth](content/jee/physics/units-and-dimensions/assets/satellite-orbit.webp)
*Figure: A satellite orbiting in Earth's equatorial plane with the same angular speed as Earth's rotation appears stationary from the ground.*

### Conditions for a Geostationary Satellite

The Earth rotates about its axis from West to East with angular velocity $\omega_{\text{Earth}}$ and a time period $T_{\text{Earth}} = 24\text{ hours}$. For a satellite to appear stationary relative to an observer on Earth, it must satisfy all essential conditions of satellite motion along with these specific requirements:

1. **Same Angular Velocity and Time Period:** $\omega_{\text{sat}} = \omega_{\text{Earth}}$ and $T_{\text{sat}} = T_{\text{Earth}} = 24\text{ hours}$.
2. **Equatorial Plane:** The orbit must lie in the Earth's equatorial plane (passing through Earth's centre).
3. **West-to-East Revolution:** The satellite must revolve in the same sense as Earth's rotation (West to East).
4. **Parking Orbit:** This special circular orbit is also called a **parking orbit**.

### Orbital Radius, Height, and Speed

Using Kepler's third law for circular orbits around the Earth:

![Scale diagram comparing Low Earth Orbit, Medium Earth Orbit, GPS, and Geostationary Orbit around Earth](assets/orbits-scale-diagram.webp)
*Figure: Scale comparison of Earth orbits showing the geostationary orbit high above Low and Medium Earth Orbits.*

$$
T^2 = \left(\frac{4\pi^2}{GM_e}\right) r^3
$$

Substituting $T = 24\text{ hours}$ and the Earth's constants yields the standard geostationary parameters:

| Parameter | Symbol | Value |
| :--- | :--- | :--- |
| Time period | $T$ | $24\text{ hours}$ |
| Orbital radius (from Earth's centre) | $r$ | $6.6 R_e$ |
| Height above Earth's surface | $h$ | $5.6 R_e \approx 36000\text{ km}$ |
| Orbital velocity | $v_0$ | $3.1\text{ km/s}$ |

### Maximum Receivable Latitude and Surface Area Covered

Because the Earth is a sphere, a single geostationary satellite cannot send line-of-sight signals all the way to the North and South Poles. Look at the tangent line drawn from the satellite (at height $h$ above the surface, distance $R_e + h$ from the centre) to the Earth's surface.

At the point of tangency, the radius $R_e$ is perpendicular to the line of sight. Therefore, the **maximum latitude** $\theta$ at which a signal can be received satisfies:

$$
\cos\theta = \frac{R_e}{R_e + h} \implies \theta = \cos^{-1}\left(\frac{R_e}{R_e + h}\right)
$$

The solid angle $\Omega$ subtended by the visible spherical cap at Earth's centre is $\Omega = 2\pi(1 - \cos\theta) = 2\pi\left(1 - \frac{R_e}{R_e + h}\right) = \frac{2\pi h}{R_e + h}$. Multiplying by $R_e^2$ gives the **Earth surface area covered** ($S$) by one geostationary satellite:

$$
S = \Omega R_e^2 = \frac{2\pi h R_e^2}{R_e + h}
$$

Conversely, the **Earth surface area escaped** (not visible to the satellite) is the remaining area of the sphere $4\pi R^2 - S$. Using $\theta_2 = 90^\circ - \theta$ where $\cos\theta_2 = \frac{R}{R + h}$:

$$
\text{Area escaped} = 4\pi R^2 - 2\pi R^2(1 - \cos\theta_2) = 2\pi R^2 + 2\pi R^2 \cos(90^\circ - \theta) = 2\pi R^2(1 + \sin\theta)
$$

---

## Progressive Worked Examples

### Example 1: Eastward vs Westward Near-Earth Equatorial Satellites

A satellite moves eastwards very near to the surface of the Earth in the equatorial plane with speed $v_0$. Another satellite moves at the same height with the same speed in the equatorial plane, but westwards. If $R$ is the radius of the Earth and $\omega$ is the angular speed of the Earth about its own axis, find the approximate difference in the two time periods as observed on the Earth.

**Idea / Strategy:** An observer standing on the rotating Earth moves eastwards with linear speed $R\omega$. Find the relative speed of each satellite with respect to the Earth's surface, then compute each observed period $T = \frac{2\pi R}{v_{\text{rel}}}$ and subtract them.

1. For the **westward-moving satellite**, the satellite and the Earth's surface move in opposite directions, so their relative speed is:

$$
v_{\text{rel, west}} = v_0 + R\omega
$$

2. Its observed time period is:

$$
T_{\text{west}} = \frac{2\pi R}{v_0 + R\omega}
$$

3. For the **eastward-moving satellite**, both move in the same direction, so their relative speed is:

$$
v_{\text{rel, east}} = v_0 - R\omega
$$

4. Its observed time period is:

$$
T_{\text{east}} = \frac{2\pi R}{v_0 - R\omega}
$$

5. Taking the difference $\Delta T = T_{\text{east}} - T_{\text{west}}$:

$$
\Delta T = 2\pi R\left(\frac{1}{v_0 - R\omega} - \frac{1}{v_0 + R\omega}\right) = 2\pi R\left(\frac{2R\omega}{v_0^2 - R^2\omega^2}\right) = \frac{4\pi\omega R^2}{v_0^2 - R^2\omega^2}
$$

---

### Example 2: Minimum Kinetic Energy to Launch a Satellite to Height $R$

A satellite of mass $m$, initially at rest on the Earth's surface, is launched into a circular orbit at a height equal to the radius $R$ of the Earth. Find the minimum kinetic energy required.

**Idea / Strategy:** Apply conservation of mechanical energy between the launch point on the Earth's surface (radius $R$) and the final circular orbit (radius $r = R + h = 2R$), using the orbital velocity at $r = 2R$.

1. At the Earth's surface, the initial potential energy is $U_i = -\frac{GMm}{R}$ and the initial kinetic energy is $K_i$ (the minimum launch energy we want to find).
2. In a circular orbit at height $h = R$, the orbital radius is $r = 2R$. The orbital speed $v_0$ satisfies:

$$
v_0^2 = \frac{GM}{2R}
$$

3. Applying conservation of mechanical energy ($U_i + K_i = U_f + K_f$):

$$
-\frac{GMm}{R} + K_i = -\frac{GMm}{2R} + \frac{1}{2}m v_0^2
$$

4. Substitute $v_0^2 = \frac{GM}{2R}$ and solve for $K_i$:

$$
K_i = \frac{GMm}{R} - \frac{GMm}{2R} + \frac{1}{2}m\left(\frac{GM}{2R}\right) = \frac{GMm}{2R} + \frac{GMm}{4R} = \frac{3GMm}{4R}
$$

5. Using $g = \frac{GM}{R^2}$ (so $GM = gR^2$):

$$
K_i = \frac{3}{4}mgR
$$

---

### Example 3: Orbital Decay Time Under Cosmic Dust Drag

An artificial satellite of mass $m$ revolves around a planet of mass $M$ in a circular orbit of radius $nR$, where $R$ is the radius of the planet. Due to cosmic dust, the satellite experiences a resistance force $F = av^2$ (where $a$ is a constant). Calculate how long the satellite stays in space before falling onto the planet's surface.

**Idea / Strategy:** Relate the infinitesimal loss of total mechanical energy $dE$ over a radial drop $dr$ to the work $dW$ done by the drag force in time $dt$, then integrate from $r = nR$ to $r = R$.

1. At any instantaneous orbital radius $r$, the orbital speed is $v = \sqrt{\frac{GM}{r}}$, so the magnitude of the drag force is:

$$
F = av^2 = \frac{GMa}{r}
$$

2. The work done by this resistance force in time $dt$ (where $dx = v\,dt$) is:

$$
dW = -F v\,dt = -\frac{GMa}{r}\sqrt{\frac{GM}{r}}\,dt = -\frac{(GM)^{3/2}a}{r^{3/2}}\,dt
$$

3. The total mechanical energy of the satellite in circular orbit at radius $r$ is $E = -\frac{GMm}{2r}$. Differentiating with respect to $r$:

$$
\frac{dE}{dr} = \frac{GMm}{2r^2} \implies dE = \frac{GMm}{2r^2}\,dr
$$

4. By the work-energy theorem, the change in mechanical energy equals the work done by the non-conservative drag force ($dE = dW$):

$$
\frac{GMm}{2r^2}\,dr = -\frac{(GM)^{3/2}a}{r^{3/2}}\,dt
$$

5. Rearranging for $dt$:

$$
dt = -\frac{m}{2a\sqrt{GM}} r^{-1/2}\,dr
$$

6. Integrating from the initial radius $r = nR$ (at $t = 0$) to the planet's surface $r = R$:

$$
t = -\frac{m}{2a\sqrt{GM}} \int_{nR}^{R} r^{-1/2}\,dr = \frac{m}{2a\sqrt{GM}} \left[2\sqrt{r}\right]_{R}^{nR} = \frac{m\sqrt{R}(\sqrt{n} - 1)}{a\sqrt{GM}}
$$

7. Substituting $GM = gR^2$ (so $\sqrt{GM} = R\sqrt{g}$):

$$
t = \frac{m}{a\sqrt{gR}}(\sqrt{n} - 1)
$$

---

### Example 4: Two Coplanar Satellites at Closest Approach

Two satellites $S_1$ and $S_2$ revolve around a planet in coplanar circular orbits in the same sense. Their periods of revolution are $T_1 = 1\text{ h}$ and $T_2 = 8\text{ h}$, respectively. The orbital radius of $S_1$ is $R_1 = 10^4\text{ km}$. When $S_2$ is closest to $S_1$, find:
1. the speed of $S_2$ relative to $S_1$, and
2. the angular speed of $S_2$ as observed by an astronaut in $S_1$.

**Idea / Strategy:** Use Kepler's third law ($T^2 \propto R^3$) to find $R_2$, calculate both linear orbital speeds $v = \frac{2\pi R}{T}$, and then evaluate the relative linear speed and relative angular speed at closest approach (when the satellites are radially aligned on the same side of the planet).

1. By Kepler's third law:

$$
\left(\frac{R_2}{R_1}\right)^3 = \left(\frac{T_2}{T_1}\right)^2 = \left(\frac{8\text{ h}}{1\text{ h}}\right)^2 = 64 \implies \frac{R_2}{R_1} = 4
$$

So $R_2 = 4R_1 = 4 \times 10^4\text{ km}$.

2. Compute the linear orbital speeds of $S_1$ and $S_2$:

$$
v_1 = \frac{2\pi R_1}{T_1} = \frac{2\pi \times 10^4\text{ km}}{1\text{ h}} = 2\pi \times 10^4\text{ km/h}
$$

$$
v_2 = \frac{2\pi R_2}{T_2} = \frac{2\pi \times 4 \times 10^4\text{ km}}{8\text{ h}} = \pi \times 10^4\text{ km/h}
$$

3. **Relative speed at closest approach:** When $S_2$ is closest to $S_1$, both satellites lie on the same radial line from the planet's centre and move in the same direction. Thus, the speed of $S_2$ relative to $S_1$ is:

$$
v_{\text{rel}} = |v_2 - v_1| = |\pi \times 10^4 - 2\pi \times 10^4| = \pi \times 10^4\text{ km/h}
$$

4. **Angular speed observed from $S_1$:** At closest separation, the distance between $S_1$ and $S_2$ is $R_2 - R_1 = 4 \times 10^4 - 10^4 = 3 \times 10^4\text{ km}$, and their relative velocity is perpendicular to the line joining them. Therefore, the angular speed of $S_2$ as seen by an astronaut in $S_1$ is:

$$
\omega = \frac{v_{\text{rel}}}{R_2 - R_1} = \frac{\pi \times 10^4\text{ km/h}}{3 \times 10^4\text{ km}} = \frac{\pi}{3}\text{ rad/h}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Orbital velocity | $v_0 = \sqrt{\frac{GM_e}{r}}$ | Tangential speed for circular orbit ($\text{m/s}$) |
| Kinetic energy in orbit | $KE = \frac{GM_e m_0}{2r}$ | Positive energy of orbital motion ($\text{J}$) |
| Potential energy in orbit | $U = -\frac{GM_e m_0}{r}$ | Negative gravitational potential energy ($\text{J}$) |
| Total energy in orbit | $TE = -\frac{GM_e m_0}{2r}$ | Negative value indicates bound system ($\text{J}$) |
| Binding energy | $BE = -TE = \frac{GMm}{2r} = \frac{L^2}{2mr^2} = KE = -\frac{PE}{2}$ | Minimum energy to unbind satellite ($\text{J}$) |
| Work to change orbit | $W = E_2 - E_1 = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right)$ | External work to move from $r_1$ to $r_2$ ($\text{J}$) |
| Geostationary radius & height | $r = 6.6 R_e$, $h = 5.6 R_e \approx 36000\text{ km}$ | For $T = 24\text{ h}$ and $v_0 = 3.1\text{ km/s}$ |
| Max receivable latitude | $\theta = \cos^{-1}\left(\frac{R_e}{R_e + h}\right)$ | Horizon limit for geostationary signals ($\text{rad}$ or $^\circ$) |
| Earth area covered | $S = \frac{2\pi h R_e^2}{R_e + h}$ | Surface area visible to satellite ($\text{m}^2$) |
| Earth area escaped | $S_{\text{esc}} = 2\pi R^2(1 + \sin\theta)$ | Surface area outside satellite coverage ($\text{m}^2$) |

---

## Common Mistakes and JEE Traps

1. **Height vs. Orbital Radius ($h$ vs. $r$):**
   - *Wrong:* Plugging height $h$ directly into $v_0 = \sqrt{\frac{GM_e}{h}}$ or $TE = -\frac{GM_e m_0}{2h}$.
   - *Right:* Always measure $r$ from the **centre** of the Earth: $r = R_e + h$. For instance, launching to a height $h = R_e$ means $r = 2R_e$.

2. **Forgetting Final Kinetic Energy When Launching into Orbit:**
   - *Wrong:* Computing the launch energy to height $h$ as just $\Delta U = U_f - U_i$.
   - *Right:* A satellite in circular orbit at height $h$ also needs kinetic energy $K_f = \frac{1}{2}mv_0^2$. You must include both $\Delta U$ and $K_f$ (giving $K_i = \frac{3}{4}mgR$ for $h = R$, not $\frac{1}{2}mgR$).

3. **Confusing Total Energy with Potential Energy:**
   - *Wrong:* Writing $W = U_2 - U_1$ for changing a satellite's circular orbit.
   - *Right:* Both potential and kinetic energy change when moving between circular orbits, so $W = E_2 - E_1 = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right)$.

4. **Sign of Eastward vs. Westward Relative Speeds:**
   - *Wrong:* Assuming both satellites have the same observed period from Earth's surface.
   - *Right:* Earth rotates West to East, so an eastward satellite's relative speed is $v_0 - R\omega$ (longer observed period), whereas a westward satellite's relative speed is $v_0 + R\omega$ (shorter observed period).

---

## Quick Check (Try It Yourself)

1. A satellite is in a circular orbit with kinetic energy $K$. What are its potential energy $U$, total energy $TE$, and binding energy $BE$ in terms of $K$?

<details>
<summary>Show Answer & Explanation</summary>

Using the circular-orbit energy identity $BE = KE = -TE = -\frac{PE}{2}$:

- Potential energy: $U = -2K$
- Total energy: $TE = -K$
- Binding energy: $BE = K$

</details>

2. How much external work is required to shift a satellite of mass $m$ from a circular orbit of radius $2R$ to a circular orbit of radius $3R$ around a planet of mass $M$?

<details>
<summary>Show Answer & Explanation</summary>

Using $W = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right)$ with $r_1 = 2R$ and $r_2 = 3R$:

$$
W = \frac{GMm}{2}\left(\frac{1}{2R} - \frac{1}{3R}\right) = \frac{GMm}{2}\left(\frac{1}{6R}\right) = \frac{GMm}{12R}
$$

</details>

3. Why can a geostationary satellite NOT stay directly overhead above a city at $45^\circ\text{ N}$ latitude?

<details>
<summary>Show Answer & Explanation</summary>

One of the essential conditions for satellite motion is that the plane of the satellite's orbit must pass through the **centre of the Earth**. An orbit staying permanently above $45^\circ\text{ N}$ would lie in a plane parallel to the equator that does not pass through Earth's centre, which is impossible under central gravity. Therefore, a geostationary orbit must lie in the equatorial plane.

</details>

