## Introduction

When you look up at the night sky, planets seem to wander across a backdrop of stars. Centuries ago, Johannes Kepler uncovered three mathematical rules that govern how every planet orbits the Sun and the very same rules govern how moons orbit planets and how artificial satellites circle Earth. Whether engineers are placing a communication satellite into orbit or astronomers are predicting when Jupiter will complete its next trip around the Sun, Kepler's laws provide the essential toolkit.

Think of an ice skater spinning on ice. When the skater pulls their arms inward, they spin much faster; when they stretch their arms outward, they slow down. A planet orbiting the Sun behaves in much the same way: it speeds up as it swings closer to the Sun and slows down as it moves farther away, all while sweeping out space at a steady, predictable pace.

Before diving in, it helps to be comfortable with three basic ideas:
- **Newton's Law of Gravitation**: The attractive force between two masses separated by distance $r$ is $F = \frac{GMm}{r^2}$.
- **Centripetal Force**: An object of mass $m$ moving in a circle of radius $r$ at speed $v$ requires a net inward force $\frac{mv^2}{r}$.
- **Angular Momentum Conservation**: When no net external torque acts on a body about a point, its angular momentum $L = mvr\sin\theta$ about that point stays constant.

## Kepler's Law of Orbit

Before measuring how fast a planet moves or how long a year lasts, we first need to know the shape of its path. Kepler's First Law also called **Kepler's Law of Orbit** tells us the geometry of planetary trajectories.

![Elliptical orbit of a planet with the Sun at one focus](assets/kepler-first-law.webp)
*Figure: Kepler's First Law: a planet moves along an elliptical path with the Sun located at one focus.*

Each planet moves around the Sun in a circular path or an elliptical path with the Sun located at one of its foci. In fact, a circle is simply a special case (subset) of an ellipse where the two foci merge at the center.

For an ellipse described by $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, $a$ is the **semi-major axis** (half the longest diameter) and $b$ is the **semi-minor axis** (half the shortest diameter). The total area enclosed by the ellipse is $A = \pi a b$.

## Kepler's Law of Areas (Law of Areal Velocity)

Imagine drawing a line (the radius vector $\vec{r}$) from the center of the Sun to a planet. As the planet travels along its orbit, this line sweeps across an area like a windshield wiper. Kepler discovered a remarkable symmetry: the line sweeps out equal areas in equal intervals of time.

![Planet sweeping out equal areas in equal times along an elliptical orbit](assets/kepler-second-law.webp)
*Figure: Kepler's Second Law: the radius vector from the Sun to the planet sweeps out equal areas in equal intervals of time.*

### Why Angular Momentum Is Conserved

To see why this happens, look at the force acting on the planet. The gravitational force exerted by the Sun on the planet always points directly along the line joining the planet to the center of the Sun. Because the line of action of this force passes straight through the center of the Sun, its lever arm about the Sun is zero, which means the torque about the Sun is zero:

$$
\tau_{\text{about Sun}} = 0
$$

Since torque equals the rate of change of angular momentum ($\tau = \frac{dL}{dt}$), zero torque means the angular momentum of the planet about the Sun remains constant:

$$
\frac{dL}{dt} = 0 \implies L_{\text{planet/Sun}} = m v r \sin\theta = \text{constant}
$$

Here, $m$ is the mass of the planet, $v$ is its speed, $r$ is its distance from the Sun, and $\theta$ is the angle between the radius vector $\vec{r}$ and the velocity vector $\vec{v}$.

### Deriving the Rate of Area Swept

Suppose in a tiny time interval $dt$, the planet moves a small distance $v\,dt$ from point $A$ to point $B$. During this interval, the radius vector $\vec{r}$ sweeps out a narrow wedge $OAB$ (with $O$ at the Sun), which can be treated as a triangle.

The base of this triangle is $r$, and its perpendicular height is $v\,dt\sin\theta$. Using the area of a triangle, $\frac{1}{2} \times \text{base} \times \text{height}$, the small area $dA$ swept in time $dt$ is:

$$
dA = \frac{1}{2} r (v\,dt\sin\theta)
$$

Dividing both sides by $dt$ gives the **areal velocity** (the rate at which area is swept):

$$
\frac{dA}{dt} = \frac{1}{2} v r \sin\theta
$$

Multiplying the numerator and denominator by the planet's mass $m$ connects this directly to angular momentum $L = m v r \sin\theta$:

$$
\frac{dA}{dt} = \frac{m v r \sin\theta}{2m} = \frac{L}{2m} = \text{constant}
$$

Because both $L$ and $m$ are constant for a given orbiting planet, the rate of area swept by the radius vector is constant throughout the orbit.

### Orbital Period in Terms of Angular Momentum

Because $\frac{dA}{dt} = \frac{L}{2m}$ is constant, we can find the total time period $T$ for one complete revolution around an elliptical orbit by integrating over one full cycle. As time $t$ goes from $0$ to $T$, the swept area $A$ goes from $0$ to the total area of the ellipse, $\pi a b$:

$$
\int_{0}^{\pi a b} dA = \int_{0}^{T} \frac{L}{2m}\,dt
$$

Evaluating both sides gives:

$$
\pi a b = \frac{L}{2m} T
$$

Solving for $T$ yields the orbital period:

$$
T = \frac{2\pi m a b}{L}
$$

## Kepler's Law of Time Period

While the Law of Areas connects a single planet's speed to its position, Kepler's Third Law the **Law of Time Period** compares different planets orbiting the same Sun. Planets farther from the Sun not only have a longer path to travel, they also move more slowly because gravity is weaker at larger distances.

![Diagram comparing two elliptical planetary orbits with semi-major axes a1 and a2 around a common focus](assets/kepler-laws-overview.webp)
*Figure: Comparison of two planetary orbits around the Sun, illustrating how orbital period scales with the semi-major axis.*

### Derivation for a Circular Orbit

Consider a planet of mass $m_0$ revolving around the Sun of mass $M_s$ in a circular orbit of radius $r$ with speed $v$. The gravitational attraction provides the necessary centripetal force:

$$
\frac{m_0 v^2}{r} = \frac{G M_s m_0}{r^2}
$$

Canceling $m_0$ and one factor of $r$, we find the orbital speed $v$:

$$
v = \sqrt{\frac{G M_s}{r}}
$$

The time period $T$ is the circumference of the circle divided by the orbital speed:

$$
T = \frac{2\pi r}{v} = 2\pi r \sqrt{\frac{r}{G M_s}}
$$

Squaring both sides gives:

$$
T^2 = \left(\frac{4\pi^2}{G M_s}\right) r^3
$$

Since $\frac{4\pi^2}{G M_s}$ is a constant for all planets orbiting the same Sun, we arrive at Kepler's Law of Time Period:

$$
T^2 \propto r^3
$$

### Generalization to Elliptical Orbits

For planets moving in elliptical orbits rather than perfect circles, the same proportionality holds when the circular radius $r$ is replaced by the **semi-major axis** $a$ of the ellipse:

$$
T^2 \propto a^3
$$

## Graphical Representation of Kepler's Third Law

Visualizing how $T$ depends on orbital radius $r$ (or $R$) helps us spot the power-law relationship immediately.

### Graph of $T$ vs $r$

From $T^2 \propto r^3$, taking the square root of both sides gives:

$$
T \propto r^{3/2}
$$

Because the exponent $\frac{3}{2}$ is greater than $1$, a plot of $T$ (vertical axis) against $r$ (horizontal axis) starts at the origin and curves upward with an increasingly steep slope.

### Graph of $\log T$ vs $\log R$

Taking logarithms is a standard way to turn a power-law curve into a straight line. Starting from:

$$
T^2 = \left(\frac{4\pi^2}{G M_s}\right) R^3
$$

Take the logarithm of both sides:

$$
2\log T = \log\left(\frac{4\pi^2}{G M_s}\right) + 3\log R
$$

Divide the entire equation by $2$:

$$
\log T = \frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right) + \frac{3}{2}\log R
$$

Comparing this with the straight-line equation $y = m x + C$ (with $y = \log T$ and $x = \log R$):
- **Slope**: $\frac{3}{2}$
- **y-intercept**: $C = \frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right)$

Thus, plotting $\log T$ versus $\log R$ produces a straight line with slope $\frac{3}{2}$ and y-intercept $C = \frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right)$.

## Worked Examples

### Example 1: Time Period of a Planet in an Elliptical Orbit

A planet of mass $m$ is revolving around the Sun in an elliptical path given by $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$. If the angular momentum of the planet about the Sun is $L$, find the time period of revolution.

**Idea / Strategy:** Use the constant areal velocity $\frac{dA}{dt} = \frac{L}{2m}$ and integrate over one full orbit, where the total area swept is the area of the ellipse, $A = \pi a b$.

From Kepler's Law of Areas, the rate of area swept by the radius vector is constant:

$$
\frac{dA}{dt} = \frac{L}{2m}
$$

Separating the variables and integrating from $t = 0$ (when $A = 0$) to $t = T$ (when $A = \pi a b$):

$$
\int_{0}^{\pi a b} dA = \int_{0}^{T} \frac{L}{2m}\,dt
$$

$$
\pi a b = \frac{L}{2m} T
$$

Rearranging for $T$:

$$
T = \frac{2\pi m a b}{L}
$$

### Example 2: Comparing the Orbital Periods of Earth and Jupiter

The Earth and Jupiter are two planets orbiting the Sun. Suppose the orbital radius of the Earth is $10^7\text{ m}$ and that of Jupiter is $4 \times 10^7\text{ m}$. If the time period of revolution of Earth is $T_{\text{Earth}} = 365\text{ days}$, find the time period of revolution of Jupiter.

**Idea / Strategy:** Both planets orbit the same central body (the Sun), so the constant $\frac{4\pi^2}{G M_s}$ cancels when we take the ratio using $T^2 \propto r^3$.

Write Kepler's Third Law as a ratio for Jupiter and Earth:

$$
\left(\frac{T_{\text{Jupiter}}}{T_{\text{Earth}}}\right)^2 = \left(\frac{r_{\text{Jupiter}}}{r_{\text{Earth}}}\right)^3
$$

Substitute the given values ($r_{\text{Earth}} = 10^7\text{ m}$, $r_{\text{Jupiter}} = 4 \times 10^7\text{ m}$, and $T_{\text{Earth}} = 365\text{ days}$):

$$
\left(\frac{T_{\text{Jupiter}}}{365\text{ days}}\right)^2 = \left(\frac{4 \times 10^7}{10^7}\right)^3 = 4^3 = 64
$$

Take the square root of both sides:

$$
\frac{T_{\text{Jupiter}}}{365\text{ days}} = \sqrt{64} = 8
$$

Multiply both sides by $365\text{ days}$:

$$
T_{\text{Jupiter}} = 8 \times 365\text{ days}
$$

### Example 3: Finding an Unknown Orbital Radius from Time Periods

Two satellites $S_1$ and $S_2$ revolve around a planet in coplanar circular orbits in the same sense. Their periods of revolution are $1\text{ h}$ and $8\text{ h}$ respectively. If the radius of the orbit of $S_1$ is $R_1 = 10^4\text{ km}$, find the orbital radius $R_2$ of $S_2$.

**Idea / Strategy:** Since both satellites orbit the same planet, apply $T^2 \propto R^3$ as a ratio between $S_2$ and $S_1$.

Set up the ratio from Kepler's Law of Time Period:

$$
\left(\frac{R_2}{R_1}\right)^3 = \left(\frac{T_2}{T_1}\right)^2
$$

Substitute $T_1 = 1\text{ h}$ and $T_2 = 8\text{ h}$:

$$
\left(\frac{R_2}{R_1}\right)^3 = \left(\frac{8\text{ h}}{1\text{ h}}\right)^2 = 64
$$

Take the cube root of both sides:

$$
\frac{R_2}{R_1} = 64^{1/3} = 4
$$

Multiply by $R_1 = 10^4\text{ km}$:

$$
R_2 = 4 R_1 = 4 \times 10^4\text{ km}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Angular momentum of planet | $L = m v r \sin\theta$ | Conserved about the Sun ($\text{kg}\cdot\text{m}^2/\text{s}$) |
| Areal velocity | $\frac{dA}{dt} = \frac{1}{2} v r \sin\theta = \frac{L}{2m}$ | Constant rate of area swept ($\text{m}^2/\text{s}$) |
| Period (elliptical, via $L$) | $T = \frac{2\pi m a b}{L}$ | $a$: semi-major axis, $b$: semi-minor axis ($\text{s}$) |
| Circular orbital speed | $v = \sqrt{\frac{G M_s}{r}}$ | $M_s$: mass of central body, $r$: orbital radius ($\text{m}/\text{s}$) |
| Law of Time Period (circular) | $T^2 = \left(\frac{4\pi^2}{G M_s}\right) r^3$ | $T^2 \propto r^3$ for planets around the same Sun ($\text{s}^2$) |
| Law of Time Period (elliptical) | $T^2 \propto a^3$ | $a$: semi-major axis of the elliptical orbit |
| Log-log linear relation | $\log T = \frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right) + \frac{3}{2}\log R$ | Straight line with slope $\frac{3}{2}$ and intercept $\frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right)$ |

## Common Mistakes and JEE Traps

| Common Mistake | Correct Concept |
| :--- | :--- |
| Assuming $T^2 \propto r^3$ lets you compare Earth's orbit around the Sun with the Moon's orbit around Earth. | The proportionality constant $\frac{4\pi^2}{G M_s}$ depends on the central body's mass $M_s$. You can only equate $\frac{T_1^2}{r_1^3} = \frac{T_2^2}{r_2^3}$ when both bodies orbit the **same** central mass. |
| Using the semi-minor axis $b$ or the perihelion distance in $T^2 \propto a^3$ for an ellipse. | For an elliptical orbit, the time period depends only on the **semi-major axis** $a$, not on $b$ or the eccentricity. |
| Thinking the linear speed $v$ of a planet is constant in an elliptical orbit. | Angular momentum $L = mvr\sin\theta$ and areal velocity $\frac{dA}{dt} = \frac{L}{2m}$ are constant, which means speed $v$ increases when $r$ decreases and decreases when $r$ increases. |
| Mixing up the slope of $\log T$ vs $\log R$ as $3$ or $\frac{2}{3}$. | Because $T^2 \propto R^3 \implies T \propto R^{3/2}$, taking logs gives $\log T = \frac{3}{2}\log R + C$, so the slope of $\log T$ vs $\log R$ is $\frac{3}{2}$. |

## Quick Check (Try It Yourself)

1. A planet of mass $m$ orbits the Sun with constant angular momentum $L$. If its distance from the Sun decreases to half its value at a point where $\theta = 90^\circ$ at both positions, what happens to its areal velocity $\frac{dA}{dt}$?

<details>
<summary>Show Answer & Explanation</summary>

The areal velocity $\frac{dA}{dt}$ **remains unchanged**.

By Kepler's Law of Areas, the gravitational force passes through the center of the Sun, so torque is zero and angular momentum $L$ is conserved. Therefore:

$$
\frac{dA}{dt} = \frac{L}{2m} = \text{constant}
$$

Even though the planet speeds up to twice its speed when $r$ halves, the rate at which area is swept stays exactly the same.

</details>

2. Two planets orbit the same star in circular orbits of radii $R$ and $9R$. If the inner planet has an orbital period of $T$, what is the orbital period of the outer planet?

<details>
<summary>Show Answer & Explanation</summary>

The outer planet's orbital period is $27T$.

Using Kepler's Law of Time Period ($T^2 \propto r^3$) for two planets orbiting the same star:

$$
\left(\frac{T_2}{T_1}\right)^2 = \left(\frac{r_2}{r_1}\right)^3 = \left(\frac{9R}{R}\right)^3 = 9^3 = 729
$$

Taking the square root of both sides:

$$
\frac{T_2}{T} = \sqrt{729} = 27 \implies T_2 = 27T
$$

</details>

3. On a graph of $\log T$ (vertical axis) versus $\log R$ (horizontal axis) for planets orbiting a star of mass $M_s$, what are the slope and the y-intercept?

<details>
<summary>Show Answer & Explanation</summary>

The slope is $\frac{3}{2}$ and the y-intercept is $C = \frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right)$.

Starting from $T^2 = \left(\frac{4\pi^2}{G M_s}\right) R^3$ and taking logarithms of both sides:

$$
2\log T = \log\left(\frac{4\pi^2}{G M_s}\right) + 3\log R
$$

$$
\log T = \frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right) + \frac{3}{2}\log R
$$

Matching this to $y = m x + C$ gives slope $m = \frac{3}{2}$ and y-intercept $C = \frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right)$.

</details>

