## Introduction

When you toss a ball straight up, it slows down, stops at a peak height, and falls back to the ground. If you throw it faster, it climbs higher before returning. This raises a natural question: is there a critical speed so high that the ball never falls back at all, even without any rocket engines firing along the way?

Think of Earth's gravity like a deep valley. Rolling a ball up the side of the valley with a small push lets it climb partway up before rolling back down. If you give it just enough initial kinetic energy to reach the flat rim at the very top where the slope finally flattens out to zero it will coast out of the valley and never return. That minimum launch speed is called the **escape speed**.

Understanding escape speed is essential for space exploration, planetary science (such as why some planets retain atmospheres and others lose them), and JEE Gravitation problems involving energy conservation. Before diving in, make sure you are comfortable with:
- Kinetic energy: $K = \frac{1}{2}mv^2$
- Gravitational potential energy of a two-mass system: $U = -\frac{GMm}{r}$
- Conservation of mechanical energy: $K_i + U_i = K_f + U_f$

---

## Definition of Escape Speed

**Escape speed** is the minimum speed required to send a body out of the gravitational field of a planet that is, to send it to $r \to \infty$ where the planet's gravitational pull vanishes.

Why "minimum" speed? Because if the body reaches $r \to \infty$ with any leftover speed, you launched it faster than necessary. At the exact threshold of escape, the body just barely reaches $r \to \infty$ and comes to rest there ($v \to 0$).

---

## Escape Speed at Earth's Surface

To find this minimum speed, we do not need to track the body's acceleration at every instant gravity weakens as $\frac{1}{r^2}$ as the body moves away, which would require calculus if we used forces. Instead, because gravity is a conservative force, we can compare the total mechanical energy at the start (on Earth's surface) with the total mechanical energy at the end ($r \to \infty$).

![Newton's cannonball thought experiment showing sub-orbital, circular, elliptical, and escape trajectories around Earth](assets/newton-cannon.webp)
*Figure: Increasing launch speed transitions a projectile from falling back to Earth into closed orbits and finally an escape trajectory.*

### Step-by-Step Derivation Using Energy Conservation

Consider a particle of mass $m_0$ on the surface of Earth, which has mass $M_e$ and radius $R$. Suppose we project the particle with speed $v$ so that it just reaches $r \to \infty$, where its speed becomes $v_f \to 0$.

At the initial position (Earth's surface, $r = R$):

$$
K_i = \frac{1}{2} m_0 v^2, \qquad U_i = -\frac{G M_e m_0}{R}
$$

At the final position ($r \to \infty$, where $v \to 0$):

$$
K_f = 0, \qquad U_f = -\frac{G M_e m_0}{r \to \infty} = 0
$$

Applying conservation of mechanical energy ($K_i + U_i = K_f + U_f$):

$$
\frac{1}{2} m_0 v^2 + m_0 \left(-\frac{G M_e}{R}\right) = 0 + 0
$$

$$
\frac{1}{2} m_0 v^2 = \frac{G M_e m_0}{R}
$$

Canceling $m_0$ from both sides and solving for $v$ gives the escape speed $v_e$ from Earth's surface:

$$
v_e = \sqrt{\frac{2 G M_e}{R}}
$$

Substituting the standard values of $G$, $M_e$, and $R$ for Earth yields:

$$
v_e = 11.2\text{ km/s}
$$

---

## What Escape Speed Depends On (and What It Does Not)

Notice how $m_0$ canceled out completely in the derivation above, and notice that energy is a scalar quantity it has no direction. This leads to a clean separation between what affects escape speed and what does not.

| Factor | Affects Escape Speed? | Reason |
| :--- | :--- | :--- |
| Planet mass ($M_e$) | Yes | Directly determines gravitational pull and potential well depth ($\propto \sqrt{M_e}$) |
| Planet size / radius ($R$) | Yes | Determines how close the surface is to the planet's center ($\propto \frac{1}{\sqrt{R}}$) |
| Launch position | Yes | Potential energy $U_i$ depends on where the body starts (surface, altitude, or inside) |
| Mass of projected body ($m_0$) | No | $m_0$ cancels out of $\frac{1}{2}m_0 v^2 = \frac{GM_e m_0}{R}$ |
| Angle of projection | No | Energy conservation is scalar; any direction (that avoids hitting the planet) requires the same $v_e$ |

---

## Behavior When Thrown with Escape Speed

If a body is thrown from Earth's surface with escape speed ($11.2\text{ km/s}$), it escapes Earth's gravitational field and never returns to Earth's surface. However, it is still inside the Sun's gravitational field, so once free of Earth, it starts revolving around the Sun.

![Comparison of projectile trajectories from Earth at different initial speeds up to escape velocity](assets/escape-trajectories.webp)
*Figure: Trajectory D illustrates a body launched with escape speed leaving Earth's gravitational field without returning.*

---

## Worked Examples

### Example 1: Escaping from Inside Earth

A very small groove is made in the Earth (mass $M_e$, radius $R$), and a particle of mass $m_0$ is placed at a distance $\frac{R}{2}$ from the centre. Find the escape speed of the particle from that place.

**Idea / Strategy:** Because the particle starts inside the Earth at $r = \frac{R}{2}$, its initial gravitational potential energy is not $-\frac{GM_e m_0}{R}$. Instead, we use the gravitational potential inside a uniform solid sphere, $V(r) = -\frac{GM_e}{2R^3}(3R^2 - r^2)$, and apply conservation of mechanical energy to $r \to \infty$.

Suppose we project the particle with speed $v$ along the groove so that it just reaches $r \to \infty$ with $v_f \to 0$.

At $r = \frac{R}{2}$, the initial potential energy is:

$$
U_i = m_0 \left[-\frac{G M_e}{2R^3} \left(3R^2 - \left(\frac{R}{2}\right)^2\right)\right]
$$

Simplify the expression inside the parentheses:

$$
3R^2 - \frac{R^2}{4} = \frac{11R^2}{4}
$$

So:

$$
U_i = -\frac{G M_e m_0}{2R^3} \left(\frac{11R^2}{4}\right) = -\frac{11 G M_e m_0}{8R}
$$

At $r \to \infty$, both kinetic and potential energy are zero ($K_f = 0$ and $U_f = 0$). Applying conservation of mechanical energy ($K_i + U_i = K_f + U_f$):

$$
\frac{1}{2} m_0 v^2 - \frac{11 G M_e m_0}{8R} = 0 + 0
$$

$$
\frac{1}{2} v^2 = \frac{11 G M_e}{8R}
$$

$$
v^2 = \frac{11 G M_e}{4R}
$$

Therefore, the escape speed from that position is:

$$
v_e = \sqrt{\frac{11 G M_e}{4R}}
$$

### Example 2: Escaping a Planet by Jumping

Find the radius of a planet on which a person escapes through jumping, given that the jumping capacity of the person on Earth is $1.5\text{ m}$ and the density of the planet is the same as that of Earth.

**Idea / Strategy:** A person's legs impart the same maximum launch speed $v$ regardless of which planet they stand on. We relate this launch speed $v$ to the jump height $h = 1.5\text{ m}$ on Earth, set it equal to the escape speed of the planet, and use the equal-density condition ($M = \frac{4}{3}\pi R^3 \rho$) to solve for the planet's radius $R_p$.

On Earth (mass $M_E$, radius $R_E$), the person jumps to a maximum height $h = 1.5\text{ m}$ against surface gravity $g_E = \frac{G M_E}{R_E^2}$. Using conservation of energy (or $v^2 = 2 g_E h$):

$$
\frac{1}{2} m v^2 = m \left(\frac{G M_E}{R_E^2}\right) h
$$

On the planet (mass $M_p$, radius $R_p$), the same initial kinetic energy $\frac{1}{2} m v^2$ must be just enough to escape to $r \to \infty$:

$$
\frac{1}{2} m v^2 - \frac{G M_p m}{R_p} = 0 \implies \frac{1}{2} m v^2 = \frac{G M_p m}{R_p}
$$

Equating the two expressions for $\frac{1}{2} m v^2$:

$$
\frac{G M_p m}{R_p} = \frac{G M_E m}{R_E^2} h \implies \frac{M_p}{R_p} = \frac{M_E h}{R_E^2}
$$

Since the planet and Earth have the same uniform density $\rho$, we substitute $M_p = \frac{4}{3}\pi R_p^3 \rho$ and $M_E = \frac{4}{3}\pi R_E^3 \rho$:

$$
\frac{\frac{4}{3}\pi R_p^3 \rho}{R_p} = \frac{\frac{4}{3}\pi R_E^3 \rho}{R_E^2} h
$$

$$
R_p^2 = R_E h
$$

Taking the square root gives the planet's radius:

$$
R_p = \sqrt{R_E h}
$$

With $h = 1.5\text{ m}$, this is $R_p = \sqrt{1.5\, R_E}$ (using $R_E \approx 6.4 \times 10^6\text{ m}$ gives $R_p \approx 3.1 \times 10^3\text{ m} \approx 3.1\text{ km}$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Escape speed (surface) | $v_e = \sqrt{\frac{2GM_e}{R}}$ | Minimum speed to reach $r \to \infty$ from surface ($\text{m/s}$) |
| Escape speed on Earth | $v_e = 11.2\text{ km/s}$ | Numerical value at Earth's surface ($\text{km/s}$) |
| Escape speed inside uniform sphere at $r = \frac{R}{2}$ | $v_e = \sqrt{\frac{11GM_e}{4R}}$ | Minimum speed to reach $r \to \infty$ from $r = \frac{R}{2}$ ($\text{m/s}$) |
| Planet radius for escape by jumping (same $\rho$) | $R_p = \sqrt{R_E h}$ | Radius where jump height $h$ on Earth equals escape ($\text{m}$) |

---

## Common Mistakes and JEE Traps

| Trap / Mistake | Why It Is Wrong | Correct Approach |
| :--- | :--- | :--- |
| Assuming heavier objects need a higher escape speed | Students confuse total energy required ($\frac{1}{2}m_0 v_e^2$) with speed ($v_e$) | The body's mass $m_0$ cancels out; $v_e$ is independent of $m_0$ |
| Thinking escape speed depends on launch angle | Projectile range depends on angle, so students assume escape speed does too | Energy conservation is scalar; $v_e$ is independent of projection angle (ignoring air resistance and collisions with the planet) |
| Using $U_i = -\frac{GM_e m_0}{r}$ inside a solid planet | That formula only holds outside or on the surface ($r \ge R$) | Inside a uniform sphere ($r < R$), use $U_i = -\frac{GM_e m_0}{2R^3}(3R^2 - r^2)$ |
| Thinking a body launched at $v_e$ from Earth stops completely in deep space | It escapes Earth's gravity, not the Sun's | Once it leaves Earth's gravitational field, it revolves around the Sun |

---

## Quick Check (Try It Yourself)

1. Two rockets of masses $1000\text{ kg}$ and $5000\text{ kg}$ are launched from Earth's surface, one vertically and one at $45^\circ$ to the horizontal. What is the ratio of their escape speeds?

<details>
<summary>Show Answer & Explanation</summary>

The ratio is $1 : 1$.

Escape speed at Earth's surface is $v_e = \sqrt{\frac{2GM_e}{R}}$, which is independent of both the mass of the projected body ($m_0$) and the angle of projection.

</details>

2. A particle is projected from Earth's surface with a speed equal to Earth's escape speed ($11.2\text{ km/s}$). What happens to it after it leaves Earth's gravitational field?

<details>
<summary>Show Answer & Explanation</summary>

It never returns to Earth's surface, and it starts revolving around the Sun.

Reaching $r \to \infty$ with respect to Earth means it has escaped Earth's gravitational field, while still remaining bound in the Sun's gravitational field.

</details>

3. Compare the escape speed from a groove at distance $\frac{R}{2}$ inside Earth to the escape speed from Earth's surface ($v_e = \sqrt{\frac{2GM_e}{R}}$). Which is larger, and by what factor?

<details>
<summary>Show Answer & Explanation</summary>

The escape speed from $r = \frac{R}{2}$ is larger by a factor of $\sqrt{\frac{11}{8}}$.

From Example 1, the escape speed at $r = \frac{R}{2}$ is:

$$
v_{\text{groove}} = \sqrt{\frac{11GM_e}{4R}} = \sqrt{\frac{11}{8}} \sqrt{\frac{2GM_e}{R}} = \sqrt{\frac{11}{8}}\, v_e
$$

</details>

