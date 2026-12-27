## Introduction

Have you ever wondered how engineers measure the speed of water rushing through a municipal pipeline without cutting it open, or why a water jet from a hole near the middle of a bucket shoots farther across the floor than a jet from the very bottom? Both questions are answered by applying **Bernoulli's equation** and the **equation of continuity** to everyday fluid flow.

Think of a garden hose: when you partially cover the nozzle with your thumb, the water speeds up as it squeezes through the narrower opening. Inside a pipe, that same speedup comes at the expense of fluid pressure. A **venturimeter** exploits this pressure drop to measure flow speed, while **Torricelli's theorem** applies the exact same energy-conservation idea to a fluid escaping through a hole in a tank.

Before diving in, make sure you are comfortable with two foundational tools from fluid dynamics:

- **Equation of Continuity (Conservation of Mass):** For an incompressible fluid in steady flow, the volume flow rate stays constant along a tube: $A_1 v_1 = A_2 v_2$.
- **Bernoulli's Equation (Conservation of Energy):** For steady, incompressible, non-viscous flow along a streamline, the total mechanical energy per unit volume is constant:

$$
P + \rho g h + \frac{1}{2}\rho v^2 = \text{constant}
$$

## Venturimeter: Measuring Flow Speed in a Pipe

A **venturimeter** is a horizontal pipe with a smooth constriction (a narrow throat) used to measure the flow speed and volume discharge of a liquid. Two vertical piezometer tubes attached at the wide section (point 1, cross-sectional area $A_1$) and the narrow throat (point 2, cross-sectional area $A_2$) act as pressure gauges. Because the fluid speeds up in the narrow throat, the pressure there drops, so the liquid column stands lower in the second tube by a height difference $h$.

![Diagram of a horizontal venturimeter showing fluid flowing from a wide section into a narrow throat with vertical pressure tubes.](assets/venturimeter-diagram.webp)
*Figure: Venturimeter showing higher pressure in the wide section and lower pressure in the narrow throat, creating a measurable height difference.*

### Step 1: Apply Bernoulli's Equation Horizontally

Since the pipe is horizontal, both points 1 and 2 lie at the same vertical height ($h_1 = h_2$). The potential energy per unit volume $\rho g h$ cancels out from both sides of Bernoulli's equation:

$$
P_1 + \frac{1}{2}\rho v_1^2 = P_2 + \frac{1}{2}\rho v_2^2
$$

### Step 2: Eliminate $v_2$ Using Continuity

From the equation of continuity for an incompressible fluid, the volume entering the wide section per second equals the volume leaving the throat per second:

$$
A_1 v_1 = A_2 v_2 \implies v_2 = \frac{A_1 v_1}{A_2}
$$

Substituting $v_2$ into Bernoulli's equation and isolating the pressure difference $P_1 - P_2$ gives:

$$
P_1 - P_2 = \frac{1}{2}\rho v_2^2 - \frac{1}{2}\rho v_1^2 = \frac{1}{2}\rho v_1^2 \left[\left(\frac{A_1}{A_2}\right)^2 - 1\right]
$$

### Step 3: Connect Pressure Difference to the Manometer Height $h$

The pressure difference between the wide section and the throat supports the difference in liquid column height $h$ in the two vertical tubes:

$$
P_1 - P_2 = \rho g h
$$

Equating the two expressions for $P_1 - P_2$ lets us solve directly for the flow speed $v_1$ in the wide section:

$$
\rho g h = \frac{1}{2}\rho v_1^2 \left[\left(\frac{A_1}{A_2}\right)^2 - 1\right]
$$

$$
v_1 = \sqrt{\frac{2gh}{\left(\frac{A_1}{A_2}\right)^2 - 1}}
$$

### Step 4: Volume Discharge Rate

The **volume discharge** (volume flow rate $\frac{dV}{dt}$) is the cross-sectional area multiplied by the flow speed:

$$
\frac{dV}{dt} = A_1 v_1 = A_1 \sqrt{\frac{2gh}{\left(\frac{A_1}{A_2}\right)^2 - 1}}
$$

Notice that the fluid density $\rho$ cancels out completely when the same liquid fills the vertical tubes.

## Speed of Efflux and Torricelli's Theorem

Suppose a large open tank is filled with a liquid, and a small hole (called an **orifice** $O$) is made on its side at a depth $h$ below the free surface. The speed at which the liquid streams out of the orifice is called the **speed of efflux** ($v$).

![Diagram of an open tank with a side orifice showing liquid emerging as a parabolic jet.](assets/torricelli-efflux-diagram.webp)
*Figure: Liquid emerging from a side orifice in an open tank at a speed equal to that of free fall from the liquid surface.*

Intuitively, the weight of the liquid column of height $h$ above the orifice pushes the fluid out, converting gravitational potential energy into kinetic energy. Because the tank is much wider than the orifice, the top surface sinks so slowly that its speed can be taken as zero ($v_{\text{surface}} \approx 0$). Moreover, both the open top surface and the emerging jet at the orifice are exposed to the same atmospheric pressure $P_0$.

### Deriving the Speed of Efflux

Consider a streamline starting at the free surface and ending at the orifice $O$. Taking the horizontal level of the orifice as our zero-height reference:

- **Total energy per unit volume at the liquid surface:**

$$
E_{\text{surface}} = 0 + \rho g h + P_0
$$

- **Total energy per unit volume at the orifice:**

$$
E_{\text{orifice}} = \frac{1}{2}\rho v^2 + 0 + P_0
$$

By Bernoulli's equation for steady flow, $E_{\text{surface}} = E_{\text{orifice}}$:

$$
\rho g h + P_0 = \frac{1}{2}\rho v^2 + P_0
$$

The atmospheric pressure $P_0$ and density $\rho$ cancel out, leaving:

$$
v = \sqrt{2gh}
$$

This result is **Torricelli's Theorem**: the velocity of efflux of a liquid flowing out of an orifice is the same as the speed it would attain if allowed to fall freely through the vertical height $h$ between the liquid surface and the orifice.

## Horizontal Range of the Efflux Jet

Once the liquid exits horizontally from the orifice with speed $v = \sqrt{2gh}$, it behaves just like a horizontal projectile falling under gravity. Suppose the total height of the liquid in the tank is $H$, and the orifice is at depth $h$ below the top surface. Then the orifice sits at a height $H - h$ above the ground.

### Step 1: Vertical Fall Time

In the vertical direction, the fluid starts with zero vertical velocity and falls through a distance $H - h$ under gravity:

$$
H - h = \frac{1}{2}gt^2 \implies t = \sqrt{\frac{2(H - h)}{g}}
$$

### Step 2: Horizontal Range $R$

In the horizontal direction, there is no acceleration, so the range $R$ on the ground is simply horizontal speed times fall time:

$$
R = v t = \sqrt{2gh} \sqrt{\frac{2(H - h)}{g}} = 2\sqrt{h(H - h)}
$$

### Step 3: Symmetry of the Range

Look closely at the formula $R = 2\sqrt{h(H - h)}$. If we punch a second hole at depth $H - h$ below the surface (that is, at height $h$ above the ground), its range $R_{H-h}$ is:

$$
R_{H-h} = 2\sqrt{(H - h)\left[H - (H - h)\right]} = 2\sqrt{(H - h)h} = R_h
$$

Thus, **two holes at equal distances from the top and bottom of the tank produce the exact same horizontal range**. A shallow hole has low efflux speed but a long fall time; a deep hole has high efflux speed but a short fall time.

### Step 4: Proof of Maximum Range

To find the depth $h$ that maximizes $R$, it is easiest to maximize $R^2 = 4(Hh - h^2)$ by setting its derivative with respect to $h$ equal to zero:

$$
\frac{d(R^2)}{dh} = 4(H - 2h) = 0 \implies h = \frac{H}{2}
$$

Substituting $h = \frac{H}{2}$ back into the range formula gives the maximum possible range:

$$
R_{\max} = 2\sqrt{\frac{H}{2}\left(H - \frac{H}{2}\right)} = H
$$

The jet reaches farthest a distance equal to the full height $H$ of the liquid when the orifice is placed exactly halfway down the tank.

## Time Taken to Empty a Tank

When a tank drains through a hole at the bottom, the water level $y$ drops continuously, which means the efflux speed $v = \sqrt{2gy}$ also decreases over time. Because the flow rate is not constant, we cannot simply divide total volume by initial flow rate; we must use calculus.

Consider a tank of uniform cross-sectional area $A$ filled initially to height $H$, with a small hole of cross-sectional area $a$ at the bottom. At an instant when the liquid height is $y$:

- The efflux speed is $v = \sqrt{2gy}$.
- The volume of liquid leaving the hole per second is $\frac{dV_1}{dt} = a v = a\sqrt{2gy}$.
- The volume of liquid dropping inside the tank per second is $\frac{dV_2}{dt} = A\left(-\frac{dy}{dt}\right)$ (the minus sign accounts for $y$ decreasing as $t$ increases).

Equating the two rates gives the governing differential relation:

$$
a\sqrt{2gy} = -A\frac{dy}{dt}
$$

### Integrating from $H$ to $0$

Separating variables and integrating from $y = H$ at $t = 0$ to $y = 0$ at $t = t$:

$$
\int_0^t dt = -\frac{A}{a\sqrt{2g}} \int_H^0 y^{-1/2}\,dy
$$

Evaluating the integral:

$$
t = \frac{2A}{a\sqrt{2g}}\left[\sqrt{y}\right]_0^H = \frac{2A}{a\sqrt{2g}}\sqrt{H} = \frac{A}{a}\sqrt{\frac{2H}{g}}
$$

## Worked Examples

### Example 1: Flow Rate in a Constricted Horizontal Tube

Water flows steadily through a horizontal tube between point $x$ (cross-sectional area $A_x = 3\text{ cm}^2$) and point $y$ (cross-sectional area $A_y = 1.5\text{ cm}^2$). The pressure drops by $600\text{ N/m}^2$ from $x$ to $y$. Find the volume rate of flow of water through the tube. (Take $\rho = 1000\text{ kg/m}^3$.)

**Idea / Strategy:** Relate the two speeds $v_x$ and $v_y$ using the equation of continuity, then substitute into the horizontal Bernoulli equation to solve for $v_x$ and multiply by $A_x$.

1. **Apply continuity:**

$$
\frac{v_y}{v_x} = \frac{A_x}{A_y} = \frac{3\text{ cm}^2}{1.5\text{ cm}^2} = 2 \implies v_y = 2v_x
$$

2. **Apply Bernoulli's equation (horizontal tube, so $h_x = h_y$):**

$$
P_x + \frac{1}{2}\rho v_x^2 = P_y + \frac{1}{2}\rho v_y^2
$$

$$
P_x - P_y = \frac{1}{2}\rho (2v_x)^2 - \frac{1}{2}\rho v_x^2 = \frac{3}{2}\rho v_x^2
$$

3. **Substitute values and solve for $v_x$:**

$$
600 = \frac{3}{2}(1000)v_x^2 \implies v_x^2 = 0.4\text{ m}^2/\text{s}^2 \implies v_x = \sqrt{0.4} \approx 0.63\text{ m/s}
$$

4. **Calculate the volume flow rate:**

$$
\frac{dV}{dt} = A_x v_x = (3\text{ cm}^2)(63\text{ cm/s}) = 189\text{ cm}^3/\text{s}
$$

### Example 2: Cylindrical Tank with a Bottom Tap

A cylindrical container of cross-sectional area $A$ is filled with water up to a height $h = 20\text{ cm}$. Water exits through a tap of cross-sectional area $a$ at the bottom of the container, where $\left(\frac{a}{A}\right)^{1/2} = 0.02$ and $h_0 = 20\text{ cm}$ is a depth below the tap. Find:

1. The velocity of water $v_2$ just after opening the tap (take $g = 10\text{ m/s}^2$).
2. The cross-sectional area $a'$ of the falling water stream at a depth $h_0$ below the tap (take $g = 9.8\text{ m/s}^2$).
3. The total time taken for the container to become empty (take $g = 10\text{ m/s}^2$).

**Idea / Strategy:** Use Bernoulli's equation + continuity for (1) between the top surface and tap, then for (2) between the tap and depth $h_0$ below it, and finally integrate $a v_2\,dt = -A\,dx$ for (3).

1. **Initial efflux velocity ($v_2$) just after opening the tap:**

   Applying Bernoulli's equation between the free surface (1) and the tap (2), where both are at atmospheric pressure $P_a$:

$$
P_a + \rho g h + \frac{1}{2}\rho v_1^2 = P_a + \frac{1}{2}\rho v_2^2
$$

   By continuity, $A v_1 = a v_2 \implies v_1 = \frac{a}{A}v_2$. Substituting $v_1$ gives:

$$
\rho g h + \frac{1}{2}\rho \left(\frac{a}{A}\right)^2 v_2^2 = \frac{1}{2}\rho v_2^2 \implies v_2 = \sqrt{\frac{2gh}{1 - \frac{a^2}{A^2}}}
$$

   Since $\left(\frac{a}{A}\right)^{1/2} = 0.02$, we have $\frac{a}{A} = 0.0004$, so $\frac{a^2}{A^2} \ll 1$. Thus:

$$
v_2 \approx \sqrt{2 \times 10 \times 0.20} = \sqrt{4} = 2\text{ m/s}
$$

2. **Stream cross-section ($a'$) at depth $h_0$ below the tap:**

   Applying Bernoulli's equation between the tap (2) and the cross-section at depth $h_0$ (3), both at atmospheric pressure:

$$
\frac{1}{2}\rho v_2^2 + \rho g h_0 = \frac{1}{2}\rho v_3^2
$$

   From continuity, $a v_2 = a' v_3 \implies v_3 = \frac{a}{a'}v_2$. Substituting $v_3$ and dividing by $\frac{1}{2}\rho$:

$$
v_2^2 + 2gh_0 = \left(\frac{a}{a'}\right)^2 v_2^2
$$

   Substituting $v_2 = 2\text{ m/s}$, $g = 9.8\text{ m/s}^2$, and $h_0 = 0.20\text{ m}$:

$$
\left(\frac{a}{a'}\right)^2 = 1 + \frac{2(9.8)(0.20)}{2^2} = 1 + 0.98 = 1.98 \implies a' = \frac{a}{\sqrt{1.98}}
$$

3. **Total time to empty the container:**

   At any instant when the water height is $x$, $v_2 = \sqrt{20x}$ (using $g = 10\text{ m/s}^2$). Equating the volume leaving the tap to the decrease in volume in the tank:

$$
a v_2\,dt = -A\,dx \implies a\sqrt{20x}\,dt = -A\,dx
$$

   Integrating from $x = h = 0.20\text{ m}$ to $x = 0$:

$$
t = -\frac{A}{a\sqrt{20}} \int_{0.20}^{0} x^{-1/2}\,dx = \frac{A}{a\sqrt{20}}\left(2\sqrt{h}\right) = \frac{2A}{a}\sqrt{\frac{0.20}{20}} = \frac{2A}{a}(0.1)
$$

   Since $\left(\frac{a}{A}\right)^{1/2} = 0.02$, we have $\frac{A}{a} = \frac{1}{0.0004} = 2500$. Therefore:

$$
t = 2 \times 2500 \times 0.1 = 500\text{ s}
$$

### Example 3: Ratio of Times to Empty the First Half vs. Second Half

A tank of cross-sectional area $A$ is filled with a liquid up to height $H$. A small hole of area $a$ is made at the bottom. Let $t_1$ be the time taken to empty the first half of the tank (from $H$ to $H/2$) and $t_2$ be the time taken to empty the remaining half (from $H/2$ to $0$). Find the ratio $\frac{t_1}{t_2}$.

**Idea / Strategy:** Integrate the same differential equation $dt = -\frac{A}{a\sqrt{2g}} y^{-1/2}\,dy$ over two separate intervals: $H \to H/2$ for $t_1$, and $H/2 \to 0$ for $t_2$.

1. **Time $t_1$ for the first half ($y$ from $H$ to $H/2$):**

$$
t_1 = -\frac{A}{a\sqrt{2g}} \int_{H}^{H/2} y^{-1/2}\,dy = \frac{2A}{a\sqrt{2g}}\left[\sqrt{H} - \sqrt{\frac{H}{2}}\right] = \frac{A}{a}\sqrt{\frac{H}{g}}\left(\sqrt{2} - 1\right)
$$

2. **Time $t_2$ for the second half ($y$ from $H/2$ to $0$):**

$$
t_2 = -\frac{A}{a\sqrt{2g}} \int_{H/2}^{0} y^{-1/2}\,dy = \frac{2A}{a\sqrt{2g}}\left[\sqrt{\frac{H}{2}} - 0\right] = \frac{A}{a}\sqrt{\frac{H}{g}}
$$

3. **Take the ratio:**

$$
\frac{t_1}{t_2} = \sqrt{2} - 1 \approx 0.414
$$

Notice that $t_1 < t_2$: the top half empties more than twice as fast as the bottom half because the hydrostatic pressure and therefore the efflux speed is higher at the beginning.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Venturimeter pressure difference | $P_1 - P_2 = \frac{1}{2}\rho v_1^2 \left[\left(\frac{A_1}{A_2}\right)^2 - 1\right] = \rho g h$ | Pressure drop between wide section ($A_1$) and throat ($A_2$) ($\text{Pa}$ or $\text{N/m}^2$) |
| Venturimeter flow speed | $v_1 = \sqrt{\frac{2gh}{\left(\frac{A_1}{A_2}\right)^2 - 1}}$ | Fluid speed in the wide pipe ($\text{m/s}$) |
| Venturimeter volume discharge | $\frac{dV}{dt} = A_1 v_1$ | Volume of fluid flowing per second ($\text{m}^3/\text{s}$) |
| Speed of efflux (Torricelli) | $v = \sqrt{2gh}$ | Exit speed from orifice at depth $h$ below surface ($\text{m/s}$) |
| Vertical fall time of jet | $t = \sqrt{\frac{2(H - h)}{g}}$ | Time for jet from depth $h$ to hit ground ($\text{s}$) |
| Horizontal range of jet | $R = 2\sqrt{h(H - h)}$ | Horizontal distance on ground ($\text{m}$); maximum $R_{\max} = H$ at $h = H/2$ |
| Tank emptying time | $t = \frac{A}{a}\sqrt{\frac{2H}{g}}$ | Total time to drain tank of area $A$, height $H$, through hole $a$ ($\text{s}$) |

## Common Mistakes and JEE Traps

1. **Forgetting to square the area ratio in the venturimeter formula:**
   - **Wrong:** Writing $v_1 = \sqrt{\frac{2gh}{\frac{A_1}{A_2} - 1}}$.
   - **Right:** From $v_2 = \frac{A_1}{A_2}v_1$, squaring $v_2$ gives $\left(\frac{A_1}{A_2}\right)^2$, so $v_1 = \sqrt{\frac{2gh}{\left(\frac{A_1}{A_2}\right)^2 - 1}}$.

2. **Mixing up $h$ and $H - h$ in Torricelli's theorem and range:**
   - **Wrong:** Using the height above the ground ($H - h$) in $v = \sqrt{2gh}$.
   - **Right:** In $v = \sqrt{2gh}$, $h$ is ALWAYS the vertical depth of the orifice **below the free liquid surface**, while $H - h$ is the height of the orifice **above the ground** (which determines fall time).

3. **Assuming a tank empties at constant speed:**
   - **Wrong:** Computing emptying time as $t = \frac{\text{Volume}}{\text{Initial flow rate}} = \frac{AH}{a\sqrt{2gH}} = \frac{A}{a}\sqrt{\frac{H}{2g}}$.
   - **Right:** Because the water level drops, the efflux speed decreases as $\sqrt{2gy}$. Integrating gives $t = \frac{A}{a}\sqrt{\frac{2H}{g}}$, which is **twice** the constant-rate estimate.

## Quick Check (Try It Yourself)

1. A venturimeter has a pipe area $A_1 = 4A_2$ at the wide section compared to the throat, and the liquid level difference in its two vertical tubes is $h$. What is the flow speed $v_1$ in the wide section in terms of $g$ and $h$?

<details>
<summary>Show Answer & Explanation</summary>

Using the venturimeter flow-speed formula with $\frac{A_1}{A_2} = 4$:

$$v_1 = \sqrt{\frac{2gh}{\left(\frac{A_1}{A_2}\right)^2 - 1}} = \sqrt{\frac{2gh}{4^2 - 1}} = \sqrt{\frac{2gh}{15}}$$

</details>

2. A large open tank is filled with water to a height $H = 8\text{ m}$. At what depth $h$ below the free surface should a small hole be punched so that the horizontal range $R$ on the ground is maximum, and what is that maximum range?

<details>
<summary>Show Answer & Explanation</summary>

The horizontal range $R = 2\sqrt{h(H - h)}$ is maximum at $h = \frac{H}{2}$, where $R_{\max} = H$.

For $H = 8\text{ m}$:

$$h = \frac{8}{2} = 4\text{ m}, \quad R_{\max} = 8\text{ m}$$

</details>

3. A cylindrical tank takes $100\text{ s}$ to empty completely through a small hole at its bottom. How long does it take to empty only the **first half** of the tank? (Use $\sqrt{2} \approx 1.414$.)

<details>
<summary>Show Answer & Explanation</summary>

The total emptying time is $t = t_1 + t_2 = \frac{A}{a}\sqrt{\frac{2H}{g}}$, while the time for the first half is $t_1 = \frac{A}{a}\sqrt{\frac{H}{g}}(\sqrt{2} - 1) = t\left(1 - \frac{1}{\sqrt{2}}\right)$.

$$t_1 = 100\left(1 - \frac{1}{1.414}\right) \approx 100(1 - 0.707) = 29.3\text{ s}$$

</details>

