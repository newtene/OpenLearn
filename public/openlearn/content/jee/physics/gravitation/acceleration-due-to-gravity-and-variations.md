# Acceleration Due to Gravity and Its Variations

## Introduction

Have you ever wondered why an astronaut floats effortlessly inside an orbiting space station, even though Earth's gravity at that altitude is still nearly as strong as it is on the ground? Or why a sensitive spring balance would show a slightly different reading for the exact same gold bar at the equator compared to the North Pole?

Think of Earth's gravitational pull like the warmth radiating from a campfire. Close to the fire, the warmth is intense; as you walk farther away, it weakens smoothly. If you could somehow step inside a giant, uniform glowing sphere of heat, the warmth pulling you inward would actually fade to zero right at the very centre because all sides would pull equally. Gravity behaves in a remarkably similar way and when Earth's own spin and slightly squashed shape are added to the mix, the effective pull you feel depends on where you stand, how high you climb, how deep you dig, and even how fast you are moving.

Before diving into this lesson, you should be comfortable with:
- Newton's Universal Law of Gravitation ($F = \frac{Gm_1 m_2}{r^2}$)
- Basic vector addition (specifically the parallelogram law of vector addition)
- Binomial approximation for small quantities: $(1 + x)^n \approx 1 + nx$ when $|x| \ll 1$

---

## Acceleration Due to Gravity ($g$)

When you drop a stone near Earth's surface, it speeds up downward because Earth pulls on it. **Acceleration due to gravity** ($g$) is the acceleration that a freely falling body near the Earth's surface acquires due to the Earth's gravitational pull.

### Gravitational Mass vs. Inertial Mass

To connect gravitational force to acceleration, we distinguish two fundamental properties of matter:

- **Gravitational mass ($m_G$):** The property by virtue of which a body experiences or exerts a gravitational pull on another body. If $\vec{E}$ is the gravitational field intensity due to the Earth at a point $P$, the gravitational force on the body is $m_G \vec{E}$.
- **Inertial mass ($m_I$):** The property by virtue of which a body opposes any change in its state of rest or uniform motion. By Newton's second law, the net force needed to give the body an acceleration $\vec{g}$ is $m_I \vec{g}$.

Equating the two expressions for the gravitational force acting on the freely falling body gives:

$$
m_I \vec{g} = m_G \vec{E}
$$

Experiments show that the inertial mass and gravitational mass are equal to a great degree of accuracy for all bodies ($m_I = m_G$). Cancelling them gives:

$$
\vec{g} = \vec{E}
$$

Therefore, the gravitational field intensity on the surface of the Earth is numerically equal to the acceleration due to gravity ($g$) at that location.

### Surface Formula in Terms of Mass and Density

For calculating $g$ outside or on the surface, the Earth's mass distribution is assumed to be spherical and symmetrical, so its entire mass $M_e$ can be treated as concentrated at its centre. A body of mass $m$ on the surface (at distance $R_e$ from the centre, where $R_e$ is the radius of the Earth) experiences a gravitational pull equal to its weight $mg$:

$$
mg = \frac{G M_e m}{R_e^2}
$$

Dividing both sides by $m$ yields the standard surface formula:

$$
g = \frac{G M_e}{R_e^2}
$$

If we model the Earth as a uniform sphere of mean density $\rho$, its mass is $M_e = \frac{4}{3} \pi R_e^3 \rho$. Substituting this into the equation above gives $g$ in terms of radius and density:

$$
g = \frac{G \left(\frac{4}{3} \pi R_e^3 \rho\right)}{R_e^2} = \frac{4}{3} \pi G R_e \rho
$$

Notice something crucial from both forms: $g$ does not depend on the mass $m$ of the falling object a heavy boulder and a small pebble experience the exact same gravitational acceleration in the absence of air resistance.

---

## Variations of Acceleration Due to Gravity

The value of $g$ is not truly constant everywhere. It changes with altitude, depth below the surface, the non-spherical shape of the Earth, and the Earth's daily rotation.

### Effect of Altitude (Height Above the Surface)

As you climb a mountain or launch a satellite higher above Earth's surface, your distance from Earth's centre increases from $R_e$ to $R_e + h$. Since gravitational pull weakens with the square of the distance, $g$ must decrease with altitude.

![Graph showing Earth's gravitational acceleration decreasing with altitude above the surface](assets/earth-gravity-vs-altitude.webp)
*Figure: Variation of Earth's gravitational acceleration with altitude above the surface.*

Let $g_h$ be the acceleration due to gravity at a height $h$ above the Earth's surface:

$$
g_h = \frac{G M_e}{(R_e + h)^2}
$$

Factoring out $R_e^2$ from the denominator and using $g = \frac{G M_e}{R_e^2}$:

$$
g_h = \frac{G M_e}{R_e^2 \left(1 + \frac{h}{R_e}\right)^2} = g \left(1 + \frac{h}{R_e}\right)^{-2}
$$

This exact formula works for **any** height $h$. When the height is much smaller than Earth's radius ($h \ll R_e$), we can apply the binomial approximation $(1 + x)^{-2} \approx 1 - 2x$:

$$
g_h \approx g \left(1 - \frac{2h}{R_e}\right) \quad \text{for } h \ll R_e
$$

From this small-height approximation, the decrease in $g$ at height $h$ is:

$$
\Delta g = g - g_h = \frac{2gh}{R_e}
$$

And the **percentage decrease** in the value of $g$ with height $h$ is:

$$
\frac{g - g_h}{g} \times 100\% = \frac{2h}{R_e} \times 100\%
$$

### Effect of Depth Below the Surface

Intuitively, you might expect $g$ to increase as you tunnel toward Earth's centre because you are getting closer to the centre. However, as you descend to a depth $d$, the outer spherical shell of Earth above you surrounds you on all sides and exerts zero net gravitational force on you. Only the inner sphere of radius $(R_e - d)$ pulls you toward the centre!

Assuming Earth has uniform density $\rho$, the surface value is:

$$
g = \frac{4}{3} \pi G R_e \rho
$$

At a depth $d$ below the surface, only the inner solid sphere of radius $(R_e - d)$ contributes to the gravitational pull. Thus, the acceleration due to gravity $g_d$ at depth $d$ is:

$$
g_d = \frac{4}{3} \pi G (R_e - d) \rho
$$

Dividing the expression for $g_d$ by the expression for $g$:

$$
\frac{g_d}{g} = \frac{R_e - d}{R_e} = 1 - \frac{d}{R_e}
$$

$$
g_d = g \left(1 - \frac{d}{R_e}\right)
$$

Notice that unlike the altitude formula, this depth formula is exact for a uniform sphere no small-$d$ approximation is needed!

Two important consequences follow immediately:
- **At the centre of the Earth ($d = R_e$):**

$$
g_{\text{centre}} = g \left(1 - \frac{R_e}{R_e}\right) = 0
$$

Therefore, the weight ($mg$) of any body at the centre of the Earth is zero, even though its mass remains unchanged.
- **Percentage decrease with depth:**

$$
\frac{g - g_d}{g} \times 100\% = \frac{d}{R_e} \times 100\%
$$

Comparing the two percentage formulas shows that for small distances ($h = d \ll R_e$), $g$ decreases twice as fast with altitude ($\frac{2h}{R_e}$) as it does with depth ($\frac{d}{R_e}$).

### Graph of g' vs Distance r from the Centre

Let $r$ be the distance from the centre of the Earth. Combining the depth and altitude results gives the complete profile of $g'$ from the centre out into deep space:
- **Inside the Earth ($0 \le r \le R_e$):** Here $r = R_e - d$, so $g' = g \frac{r}{R_e}$, meaning $g' \propto r$ (a straight line rising from $0$ at the centre to $g$ at the surface).
- **Outside the Earth ($r > R_e$):** Here $r = R_e + h$, so $g' = \frac{G M_e}{r^2}$, meaning $g' \propto \frac{1}{r^2}$ (a curve decreasing toward zero as $r \to \infty$).

![Graph of Earth's gravity versus distance from the centre, comparing constant density and realistic models](assets/earth-gravity-prem.webp)
*Figure: Variation of Earth's gravitational acceleration with distance from the centre, including the idealized constant-density case (linear inside, inverse-square outside).*

Thus, for a uniform Earth, $g'$ reaches its maximum value $g$ right at the surface ($r = R_e$).

### Effect of Shape of the Earth

The Earth is not a perfect sphere; it bulges slightly at the equator and flattens at the poles. Specifically, the **equatorial radius is about $21\text{ km}$ longer than the polar radius**.

Because $g = \frac{G M_e}{R_e^2}$ is inversely proportional to the square of the distance from the centre, a smaller radius at the poles means a stronger gravitational pull:

$$
g_{\text{pole}} > g_{\text{equator}}
$$

Consequently, the weight ($mg$) of a body increases as it is taken from the equator to the pole.

### Effect of Rotation of the Earth

Earth spins about its north-south axis with angular velocity $\omega$. Any object resting on Earth's surface at latitude $\theta$ is actually moving in a horizontal circle of radius $r = R_e \cos\theta$ around the rotation axis. From the rotating frame of the Earth, this circular motion produces an outward centrifugal force $m\omega^2 r = m\omega^2 R_e \cos\theta$ that partially counteracts gravity.

![Vector diagram showing gravitational force toward Earth's centre and outward centrifugal force at a given latitude](assets/gravity-centrifugal-earth.webp)
*Figure: Directions of the gravitational force toward the centre and the outward centrifugal force on the rotating Earth's surface.*

Let us derive the effective (apparent) gravity $g'$ at latitude $\theta$ step by step:

1. **Forces acting on mass $m$ at point $P$ (latitude $\theta$):**
   - True gravitational force $mg$, directed toward the centre $O$ of the Earth.
   - Centrifugal force $m\omega^2 R_e \cos\theta$, directed radially outward from the rotation axis (along the horizontal circle).
2. **Angle between the two forces:** Since the radius $OP$ makes an angle $\theta$ with the equatorial plane, the angle between the inward vector $mg$ and the outward centrifugal vector $m\omega^2 R_e \cos\theta$ is $(180^\circ - \theta)$.
3. **Apply the parallelogram law of vector addition:** The magnitude $F$ of the resultant force acting on mass $m$ is:

$$
F = \left[(mg)^2 + (m\omega^2 R_e \cos\theta)^2 + 2(mg)(m\omega^2 R_e \cos\theta)\cos(180^\circ - \theta)\right]^{1/2}
$$

Using $\cos(180^\circ - \theta) = -\cos\theta$:

$$
F = \left[(mg)^2 + (m\omega^2 R_e \cos\theta)^2 - 2 m^2 g \omega^2 R_e \cos^2\theta\right]^{1/2}
$$

Factoring out $mg$ and dividing by $m$ gives the effective acceleration due to gravity $g' = \frac{F}{m}$:

$$
g' = g \left[1 + \left(\frac{R_e \omega^2}{g}\right)^2 \cos^2\theta - \frac{2 R_e \omega^2}{g} \cos^2\theta\right]^{1/2}
$$

Now check the two extreme latitudes:

- **At the poles ($\theta = 90^\circ$):** Since $\cos 90^\circ = 0$, all rotation terms vanish:

$$
g_{\text{pole}} = g
$$

- **At the equator ($\theta = 0^\circ$):** Since $\cos 0^\circ = 1$, the expression inside the square root becomes a perfect square $\left(1 - \frac{R_e \omega^2}{g}\right)^2$:

$$
g_{\text{equator}} = g \left(1 - \frac{R_e \omega^2}{g}\right) = g - R_e \omega^2
$$

Once again, rotation alone makes $g_{\text{pole}} > g_{\text{equator}}$.

If a body is taken from the pole (where effective gravity is $g$) to the equator (where effective gravity is $g' = g\left(1 - \frac{R_e \omega^2}{g}\right)$), the **percentage change in weight** is:

$$
\frac{mg - mg\left(1 - \frac{R_e \omega^2}{g}\right)}{mg} \times 100\% = \frac{m R_e \omega^2}{mg} \times 100\% = \frac{R_e \omega^2}{g} \times 100\%
$$

---

## Apparent Weight, Free Fall, and Weightlessness

Before analyzing astronauts in orbit, let us clarify what a weighing scale actually measures.

- **Apparent Weight:** The apparent weight of a body is equal to the normal reaction $N$ exerted on it by the supporting surface, which is also the reading of a weighing machine:

$$
\text{Apparent weight} = \text{Normal reaction} = \text{Reading of weighing machine} = m g_{\text{app}}
$$

- **Free Fall:** The motion of an object is referred to as **free fall** if its acceleration is equal to the acceleration due to gravity ($\vec{a} = -\frac{GM}{r^2}\hat{r}$).

### Weightlessness in Orbiting Satellites

A state of free fall is called a **state of weightlessness**. Consider a body of mass $m$ inside a satellite (which does not produce its own gravity) orbiting the Earth at a height $h$ above its surface.

The true gravitational weight of the body at height $h$ is:

$$
\text{True weight} = m g_h = \frac{m G M}{(R + h)^2} = \frac{mg}{\left(1 + \frac{h}{R}\right)^2}
$$

However, the satellite and everything inside it are accelerating toward the Earth's centre with centripetal acceleration $a$. Because the normal reaction $N$ provides the difference between gravity and $ma$, the apparent weight is:

$$
\text{Apparent weight} = m(g_h - a)
$$

For a satellite in a circular orbit of radius $r = R + h$ with orbital speed $v_0$, the centripetal acceleration is:

$$
a = \frac{v_0^2}{r} = \frac{GM}{r^2} = \frac{GM}{(R + h)^2} = g_h
$$

Substituting $a = g_h$ into the apparent weight formula gives:

$$
\text{Apparent weight} = m(g_h - g_h) = 0
$$

Even though Earth's gravity is still pulling strongly on the astronaut, both the astronaut and the space station are falling around the Earth at the exact same rate $g_h$, so the floor exerts zero normal reaction.

### Artificial Gravity

The condition of weightlessness in a satellite can be overcome by creating **artificial gravity** achieved by rotating the satellite about its own axis in addition to its orbital revolution around the planet.

---

## Progressive Worked Examples

### Example 1: Comparing Surface Gravitational Fields of Two Planets

Find the ratio of gravitational field on the surface of two planets which are of uniform mass density and have radii $R_1$ and $R_2$ if:
(a) they are of the same mass,
(b) they are of the same density.

**Idea / Strategy:**
Since gravitational field intensity on a planet's surface is numerically equal to $g$, express $g$ in terms of mass $M$ and radius $R$ for part (a), and in terms of density $\rho$ and radius $R$ for part (b).

**Solution:**
The surface gravitational field intensity (acceleration due to gravity) of a uniform spherical planet of mass $M$, radius $R$, and density $\rho$ is:

$$
g = \frac{GM}{R^2} = \frac{G \left(\frac{4}{3} \pi R^3 \rho\right)}{R^2} = \left(\frac{4\pi G R}{3}\right)\rho
$$

**(a) Same mass ($M_1 = M_2 = M$):**
Using $g = \frac{GM}{R^2}$, we see that $g \propto \frac{1}{R^2}$ when $M$ is constant:

$$
\frac{g_1}{g_2} = \frac{GM / R_1^2}{GM / R_2^2} = \frac{R_2^2}{R_1^2}
$$

**(b) Same density ($\rho_1 = \rho_2 = \rho$):**
Using $g = \frac{4}{3} \pi G R \rho$, we see that $g \propto R$ when $\rho$ is constant:

$$
\frac{g_1}{g_2} = \frac{\frac{4}{3}\pi G R_1 \rho}{\frac{4}{3}\pi G R_2 \rho} = \frac{R_1}{R_2}
$$

---

### Example 2: Rotation Speed for Half Apparent Gravity at the Equator

At some planet of radius $R$, the apparent acceleration due to gravity $g_{\text{app}}$ at the equator is equal to half of $g_{\text{app}}$ at the poles. Find the angular velocity $\omega$ of rotation of the planet in terms of $g$ and $R$.

**Idea / Strategy:**
Use the rotation formulas for apparent gravity at the poles ($\theta = 90^\circ$) and at the equator ($\theta = 0^\circ$), then set $g_e = \frac{1}{2} g_p$.

**Solution:**
At the poles ($\theta = 90^\circ$), rotation has no effect:

$$
g_p = g
$$

At the equator ($\theta = 0^\circ$), the apparent acceleration due to gravity is reduced by centrifugal effects:

$$
g_e = g - R\omega^2
$$

According to the problem, $g_e = \frac{1}{2} g_p$:

$$
g - R\omega^2 = \frac{1}{2} g
$$

Rearranging to solve for $\omega^2$:

$$
R\omega^2 = g - \frac{1}{2}g = \frac{g}{2}
$$

$$
\omega^2 = \frac{g}{2R} \implies \omega = \sqrt{\frac{g}{2R}}
$$

---

### Example 3: Matching Percentage Drop at Altitude and Depth

At what small height $h$ above the Earth's surface (with $h \ll R_e$) is the percentage decrease in $g$ equal to the percentage decrease in $g$ at a depth $d = 20\text{ km}$ below the surface?

**Idea / Strategy:**
Write the percentage decrease formulas for small altitude $h$ and depth $d$, then equate them directly.

**Solution:**
For a small height $h \ll R_e$, the percentage decrease in $g$ is:

$$
\left(\frac{\Delta g}{g}\right)_{\text{height}} \times 100\% = \frac{2h}{R_e} \times 100\%
$$

For a depth $d$, the percentage decrease in $g$ is:

$$
\left(\frac{\Delta g}{g}\right)_{\text{depth}} \times 100\% = \frac{d}{R_e} \times 100\%
$$

Equating the two percentage decreases:

$$
\frac{2h}{R_e} \times 100\% = \frac{d}{R_e} \times 100\%
$$

$$
2h = d \implies h = \frac{d}{2} = \frac{20\text{ km}}{2} = 10\text{ km}
$$

Thus, climbing $10\text{ km}$ upward reduces $g$ by the same percentage as tunneling $20\text{ km}$ downward.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Gravitational vs. inertial mass | $m_I \vec{g} = m_G \vec{E} \implies \vec{g} = \vec{E}$ | $\vec{E}$ in $\text{N kg}^{-1}$, $\vec{g}$ in $\text{m s}^{-2}$ |
| Surface $g$ (mass form) | $g = \frac{G M_e}{R_e^2}$ | $M_e$: Earth mass ($\text{kg}$), $R_e$: Earth radius ($\text{m}$) |
| Surface $g$ (density form) | $g = \frac{4}{3} \pi G R_e \rho$ | $\rho$: mean density ($\text{kg m}^{-3}$) |
| Gravity at altitude $h$ (exact) | $g_h = \frac{G M_e}{(R_e + h)^2} = g\left(1 + \frac{h}{R_e}\right)^{-2}$ | Valid for all $h \ge 0$ ($\text{m s}^{-2}$) |
| Gravity at altitude $h$ ($h \ll R_e$) | $g_h \approx g\left(1 - \frac{2h}{R_e}\right)$ | $\Delta g = \frac{2gh}{R_e}$, % decrease $= \frac{2h}{R_e}\times 100\%$ |
| Gravity at depth $d$ | $g_d = g\left(1 - \frac{d}{R_e}\right)$ | $g_{\text{centre}} = 0$, % decrease $= \frac{d}{R_e}\times 100\%$ |
| Gravity at latitude $\theta$ (rotation) | $g' = g\left[1 + \left(\frac{R_e\omega^2}{g}\right)^2\cos^2\theta - \frac{2R_e\omega^2}{g}\cos^2\theta\right]^{1/2}$ | $\omega$: Earth's angular speed ($\text{rad s}^{-1}$) |
| Gravity at pole & equator (rotation) | $g_{\text{pole}} = g, \quad g_{\text{equator}} = g\left(1 - \frac{R_e\omega^2}{g}\right)$ | % weight change (pole to equator) $= \frac{R_e\omega^2}{g}\times 100\%$ |
| Apparent weight | $W_{\text{app}} = N = m g_{\text{app}}$ | Normal reaction / scale reading ($\text{N}$) |
| Orbiting satellite apparent weight | $W_{\text{app}} = m(g_h - a) = 0$ | Since $a = \frac{v_0^2}{r} = g_h$ (weightlessness) |

---

## Common Mistakes and JEE Traps

1. **Using the approximate altitude formula for large heights:**
   - **Wrong:** Using $g_h = g\left(1 - \frac{2h}{R_e}\right)$ when $h = R_e$ (giving $g_h = -g$, which is physically impossible).
   - **Right:** Use $g_h = g\left(1 - \frac{2h}{R_e}\right)$ **only** when $h \ll R_e$. For large heights such as $h = R_e$ or $h = 2R_e$, always use the exact formula $g_h = \frac{g}{\left(1 + \frac{h}{R_e}\right)^2}$.

2. **Confusing true weight with apparent weight in a satellite:**
   - **Wrong:** Saying Earth's gravity is zero in an orbiting satellite ($g_h = 0$) because astronauts float.
   - **Right:** The true weight $mg_h = \frac{mg}{(1 + h/R)^2}$ is **not** zero. Weightlessness occurs because the satellite is in free fall with $a = g_h$, making the **apparent weight** $m(g_h - a) = 0$.

3. **Thinking $g$ increases as you go deeper inside the Earth:**
   - **Wrong:** Assuming $g \propto \frac{1}{r^2}$ inside the Earth so $g$ blows up as $r \to 0$.
   - **Right:** Inside a uniform Earth, only the inner sphere of radius $r = R_e - d$ pulls the mass, so $g_d \propto r$ linearly and drops to $0$ at the centre.

4. **Using $\theta$ as the angle from the pole instead of latitude:**
   - **Wrong:** Setting $\theta = 0^\circ$ at the poles in the rotation formula.
   - **Right:** $\theta$ is the **latitude** measured from the equatorial plane: $\theta = 0^\circ$ at the equator ($\cos\theta = 1$) and $\theta = 90^\circ$ at the poles ($\cos\theta = 0$).

---

## Quick Check (Try It Yourself)

1. A body weighs $100\text{ N}$ on the surface of the Earth. What is its weight at the centre of the Earth?

<details>
<summary>Show Answer & Explanation</summary>

Its weight at the centre of the Earth is **$0\text{ N}$**.

At the centre of the Earth, the depth is $d = R_e$. Substituting into the depth formula:

$$g_{\text{centre}} = g\left(1 - \frac{R_e}{R_e}\right) = 0$$

Since weight is $W = m g_{\text{centre}}$, the weight becomes $0\text{ N}$ (while the mass $m$ remains unchanged).

</details>

2. At what height $h$ above the Earth's surface does the acceleration due to gravity drop to $\frac{1}{9}$ of its surface value $g$? (Express your answer in terms of $R_e$.)

<details>
<summary>Show Answer & Explanation</summary>

The height is **$h = 2R_e$**.

Because the drop is large, we must use the exact altitude formula rather than the small-$h$ approximation:

$$g_h = \frac{g}{\left(1 + \frac{h}{R_e}\right)^2} = \frac{g}{9}$$

Taking the positive square root of both sides:

$$1 + \frac{h}{R_e} = 3 \implies \frac{h}{R_e} = 2 \implies h = 2R_e$$

</details>

3. What is the percentage decrease in the value of $g$ at a depth equal to $\frac{R_e}{4}$ below the Earth's surface?

<details>
<summary>Show Answer & Explanation</summary>

The percentage decrease is **$25\%$**.

Using the percentage decrease formula for depth $d$:

$$\frac{g - g_d}{g} \times 100\% = \frac{d}{R_e} \times 100\%$$

Substituting $d = \frac{R_e}{4}$:

$$\frac{R_e / 4}{R_e} \times 100\% = \frac{1}{4} \times 100\% = 25\%$$

</details>

