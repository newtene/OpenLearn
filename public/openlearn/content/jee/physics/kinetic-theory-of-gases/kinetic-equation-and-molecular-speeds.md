# Kinetic Equation of a Gas and Molecular Speeds

## Introduction

Have you ever wondered why an inflated basketball feels firm when you press it, or why a car tire's pressure rises on a hot summer afternoon? Inside that ball or tire, trillions of tiny gas molecules are constantly zipping around at hundreds of meters per second, bouncing off the inner walls. Every single bounce gives the wall a microscopic push. Multiplied across billions of collisions every second, those tiny pushes add up to a steady, measurable **pressure**.

The **Kinetic Theory of Gases** bridges the gap between the invisible microscopic world of individual moving molecules and the macroscopic quantities we measure in the lab **pressure ($P$)**, **volume ($V$)**, **density ($\rho$)**, and **absolute temperature ($T$)**.

Before diving in, make sure you are comfortable with:
- Newton's second law in impulse-momentum form ($F = \frac{\Delta p}{\Delta t}$)
- Basic geometry of a sphere (surface area $4\pi R^2$ and volume $\frac{4}{3}\pi R^3$)
- The ideal gas equation ($PV = nRT$)

---

## Pressure Exerted by a Gas in a Spherical Container

To understand how molecular collisions create pressure, imagine a single rubber ball bouncing endlessly inside a hollow sphere. Even though each bounce is brief, the rapid sequence of bounces produces an average outward force on the wall.

![Gas molecules colliding with container walls to produce pressure](assets/kinetic-theory-gas-pressure.webp)
*Figure: Diagram of gas molecules moving randomly and colliding with the container walls to exert outward pressure, illustrating how microscopic molecular agitation relates to temperature.*

Let us derive the exact expression for gas pressure using a spherical container of radius $R$ containing $N$ gas molecules, each of mass $m$.

### Step 1: Momentum Change in a Single Collision

Suppose a molecule of mass $m$ moves with speed $v$ and strikes the inner wall of the spherical container at an angle $\theta$ to the radial normal (the line connecting the collision point to the center of the sphere).

In an elastic collision with the smooth wall:
- The velocity component **along the tangent** to the wall ($v\sin\theta$) remains unchanged.
- The velocity component **perpendicular (normal) to the wall** ($v\cos\theta$) reverses its direction completely, changing from $+v\cos\theta$ toward the wall to $-v\cos\theta$ away from the wall.

Therefore, the magnitude of the change in momentum of the molecule in one collision is:

$$
\Delta p = m v \cos\theta - (-m v \cos\theta) = 2 m v \cos\theta
$$

### Step 2: Time Between Two Successive Collisions

After bouncing off the wall at angle $\theta$, the molecule travels in a straight line across the interior of the sphere until it hits the wall again. By the geometry of a circle (the great-circle cross section containing the trajectory), the chord between two successive collision points has length $2R\cos\theta$.

Since the molecule travels this distance at constant speed $v$, the time interval $\Delta t$ between two consecutive collisions with the wall is:

$$
\Delta t = \frac{2 R \cos\theta}{v}
$$

### Step 3: Average Force Exerted by One Molecule

By Newton's second law, the average force $F_1$ exerted by this single molecule on the wall is the rate of change of momentum:

$$
F_1 = \frac{\Delta p}{\Delta t} = \frac{2 m v \cos\theta}{\left(\frac{2 R \cos\theta}{v}\right)} = \frac{m v^2}{R}
$$

Notice something remarkable: $\cos\theta$ cancels out completely! Regardless of the angle $\theta$ at which the molecule hits the spherical wall, the average force it exerts depends only on $m$, $v^2$, and $R$.

### Step 4: Total Force from $N$ Molecules

Now consider all $N$ molecules inside the sphere, moving with individual speeds $v_1, v_2, v_3, \dots, v_N$. Summing the force contribution of each molecule gives the total outward force on the spherical wall:

$$
F_{\text{total}} = \frac{m}{R}\left(v_1^2 + v_2^2 + v_3^2 + \dots + v_N^2\right)
$$

Recall that the **root-mean-square speed** $v_{\text{rms}}$ is defined by:

$$
v_{\text{rms}}^2 = \frac{v_1^2 + v_2^2 + v_3^2 + \dots + v_N^2}{N}
$$

Substituting $v_1^2 + v_2^2 + \dots + v_N^2 = N v_{\text{rms}}^2$ into the total force equation gives:

$$
F_{\text{total}} = \frac{m N}{R} v_{\text{rms}}^2
$$

### Step 5: The Kinetic Equation of a Gas

Pressure is total force divided by the total inner surface area of the sphere ($A = 4\pi R^2$):

$$
P = \frac{F_{\text{total}}}{4\pi R^2} = \frac{m N v_{\text{rms}}^2}{4\pi R^3}
$$

To express this in terms of the container's volume $V = \frac{4}{3}\pi R^3$, note that $4\pi R^3 = 3 \left(\frac{4}{3}\pi R^3\right) = 3V$. Substituting this in gives the **Kinetic Equation of a Gas**:

$$
P = \frac{1}{3} \left(\frac{m N}{V}\right) v_{\text{rms}}^2
$$

Since $mN = M'$ is the total mass of the gas and $\rho = \frac{M'}{V}$ is the density of the gas, we can write this equation in three equivalent forms:

$$
P = \frac{1}{3}\left(\frac{m N}{V}\right)v_{\text{rms}}^2 = \frac{1}{3}\rho v_{\text{rms}}^2 = \frac{1}{3}\left(\frac{M'}{V}\right)v_{\text{rms}}^2
$$

Here:
- $m$ is the mass of each molecule
- $N$ is the total number of molecules
- $M' = mN$ is the total mass of the gas
- $V$ is the volume of the gas
- $\rho$ is the density of the gas

---

## Boltzmann Constant and Molecular Speeds

Gas molecules do not all move at the same speed some move slowly, some move very fast, and most cluster around intermediate speeds. Because of this distribution of speeds, physicists characterize a gas using three distinct speeds: **root-mean-square speed ($v_{\text{rms}}$)**, **average speed ($v_{\text{avg}}$)**, and **most probable speed ($v_{\text{mp}}$)**.

Before writing their formulas in terms of single-molecule mass $m$, we introduce the **Boltzmann constant ($K$)**, which serves as the gas constant per molecule:

$$
K = \frac{R}{N_A} = 1.38 \times 10^{-23}\text{ J/K}
$$

where $R$ is the universal gas constant and $N_A$ is Avogadro's number.

### Root-Mean-Square Speed ($v_{\text{rms}}$)

Rearranging $P = \frac{1}{3}\rho v_{\text{rms}}^2$ gives $v_{\text{rms}} = \sqrt{\frac{3P}{\rho}}$. Using the ideal gas law $PV = nRT$ (with $n = \frac{M'}{M}$ where $M$ is the molar mass in $\text{kg}$, so $\frac{P}{\rho} = \frac{RT}{M} = \frac{KT}{m}$):

$$
v_{\text{rms}} = \sqrt{\frac{3P}{\rho}} = \sqrt{\frac{3RT}{M\text{ (in kg)}}} = \sqrt{\frac{3KT}{m}}
$$

### Average Speed ($v_{\text{avg}}$)

The arithmetic mean of the speeds of all $N$ molecules is $v_{\text{avg}} = \frac{v_1 + v_2 + \dots + v_N}{N}$. In terms of gas parameters:

$$
v_{\text{avg}} = \frac{v_1 + v_2 + \dots + v_N}{N} = \sqrt{\frac{8RT}{\pi M}} = \sqrt{\frac{8P}{\pi \rho}} = \sqrt{\frac{8KT}{\pi m}}
$$

### Most Probable Speed ($v_{\text{mp}}$)

The speed possessed by the largest fraction of molecules in the gas is:

$$
v_{\text{mp}} = \sqrt{\frac{2RT}{M}} = \sqrt{\frac{2P}{\rho}} = \sqrt{\frac{2KT}{m}}
$$

### Comparison of the Three Molecular Speeds

Comparing the numerical prefactors ($\sqrt{3} \approx 1.732$, $\sqrt{8/\pi} \approx 1.596$, and $\sqrt{2} \approx 1.414$), the three speeds always follow the strict ordering:

![Maxwell-Boltzmann speed distribution curves at different temperatures showing characteristic molecular speeds](assets/maxwell-boltzmann-molecular-speeds.webp)
*Figure: Maxwell-Boltzmann speed distribution plotting probability density against molecular speed for multiple temperatures, with points along the curves marking the most likely, average, and thermal speeds.*

$$
v_{\text{rms}} > v_{\text{avg}} > v_{\text{mp}}
$$

| Speed Type | Formula in $(T, M)$ | Formula in $(P, \rho)$ | Formula in $(T, m)$ | Relative Factor ($\times \sqrt{RT/M}$) |
| :--- | :--- | :--- | :--- | :--- |
| Root-mean-square ($v_{\text{rms}}$) | $\sqrt{\frac{3RT}{M}}$ | $\sqrt{\frac{3P}{\rho}}$ | $\sqrt{\frac{3KT}{m}}$ | $\sqrt{3} \approx 1.732$ |
| Average ($v_{\text{avg}}$) | $\sqrt{\frac{8RT}{\pi M}}$ | $\sqrt{\frac{8P}{\pi \rho}}$ | $\sqrt{\frac{8KT}{\pi m}}$ | $\sqrt{\frac{8}{\pi}} \approx 1.596$ |
| Most probable ($v_{\text{mp}}$) | $\sqrt{\frac{2RT}{M}}$ | $\sqrt{\frac{2P}{\rho}}$ | $\sqrt{\frac{2KT}{m}}$ | $\sqrt{2} \approx 1.414$ |

---

## Translational Kinetic Energy and Isotropic Random Motion

Temperature is not just an arbitrary number on a thermometer at the molecular level, it is a direct measure of the average translational kinetic energy of the molecules.

### Average Translational Kinetic Energy per Molecule

The average translational kinetic energy of a single molecule is the total translational kinetic energy of all $N$ molecules divided by $N$:

$$
\text{KE}_{\text{avg}} = \frac{\frac{1}{2}m\left(v_1^2 + v_2^2 + \dots + v_N^2\right)}{N} = \frac{1}{2} m v_{\text{rms}}^2
$$

Substituting $v_{\text{rms}}^2 = \frac{3KT}{m}$:

$$
\text{KE}_{\text{avg}} = \frac{1}{2} m \left(\frac{3KT}{m}\right) = \frac{3}{2} K T
$$

Notice that the average translational kinetic energy of a gas molecule depends **only on the absolute temperature $T$**, and is completely independent of the molecule's mass, pressure, or container volume.

### Isotropic Random Motion Components

In 3D space, a molecule's velocity squared splits into three perpendicular components: $v^2 = v_x^2 + v_y^2 + v_z^2$. Averaging over all $N$ molecules:

$$
\frac{3}{2}KT = \frac{1}{2}m v_{\text{rms}}^2 = \frac{1}{2}m\left[\frac{\left(v_{1x}^2 + v_{2x}^2 + \dots + v_{Nx}^2\right) + \left(v_{1y}^2 + \dots + v_{Ny}^2\right) + \left(v_{1z}^2 + \dots + v_{Nz}^2\right)}{N}\right]
$$

Written in terms of mean-square components $\langle v_x^2 \rangle$, $\langle v_y^2 \rangle$, and $\langle v_z^2 \rangle$:

$$
\frac{3}{2}KT = \frac{1}{2}m\langle v_x^2 \rangle + \frac{1}{2}m\langle v_y^2 \rangle + \frac{1}{2}m\langle v_z^2 \rangle
$$

Because gas molecules move in completely random directions with no preferred axis (isotropic motion), all three directional averages are equal:

$$
\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle
$$

Consequently, the average translational kinetic energy splits equally across the three spatial axes:

$$
\frac{1}{2}m\langle v_x^2 \rangle = \frac{1}{2}m\langle v_y^2 \rangle = \frac{1}{2}m\langle v_z^2 \rangle = \frac{1}{2} K T
$$

---

## Worked Examples

### Example 1: Ratio of Molecular Speeds at a Fixed Temperature

For an ideal gas at temperature $T$ and molar mass $M$, find the ratio $v_{\text{rms}} : v_{\text{avg}} : v_{\text{mp}}$.

**Idea / Strategy:** Write all three speeds in terms of $R$, $T$, and $M$, then cancel the common factor $\sqrt{\frac{RT}{M}}$.

**Step 1:** Write each molecular speed formula:

$$
v_{\text{rms}} = \sqrt{\frac{3RT}{M}}, \quad v_{\text{avg}} = \sqrt{\frac{8RT}{\pi M}}, \quad v_{\text{mp}} = \sqrt{\frac{2RT}{M}}
$$

**Step 2:** Divide all three expressions by $\sqrt{\frac{RT}{M}}$:

$$
v_{\text{rms}} : v_{\text{avg}} : v_{\text{mp}} = \sqrt{3} : \sqrt{\frac{8}{\pi}} : \sqrt{2}
$$

**Step 3:** Evaluate numerically ($\pi \approx 3.1416$):

$$
v_{\text{rms}} : v_{\text{avg}} : v_{\text{mp}} \approx 1.732 : 1.596 : 1.414
$$

This confirms $v_{\text{rms}} > v_{\text{avg}} > v_{\text{mp}}$.

---

### Example 2: Finding RMS Speed from Gas Pressure and Density

A gas of density $\rho = 1.2\text{ kg/m}^3$ exerts a pressure $P = 1.0 \times 10^5\text{ N/m}^2$ on the walls of its container. Calculate the root-mean-square speed $v_{\text{rms}}$ of the gas molecules.

**Idea / Strategy:** Use the direct relation between pressure, density, and $v_{\text{rms}}$ from the kinetic equation of a gas.

**Step 1:** Recall the kinetic equation in terms of density:

$$
P = \frac{1}{3}\rho v_{\text{rms}}^2
$$

**Step 2:** Solve for $v_{\text{rms}}$:

$$
v_{\text{rms}} = \sqrt{\frac{3P}{\rho}}
$$

**Step 3:** Substitute $P = 1.0 \times 10^5\text{ N/m}^2$ and $\rho = 1.2\text{ kg/m}^3$:

$$
v_{\text{rms}} = \sqrt{\frac{3 \times 1.0 \times 10^5}{1.2}} = \sqrt{2.5 \times 10^5} = 500\text{ m/s}
$$

---

### Example 3: Translational Kinetic Energy, Directional Components, and Temperature Scaling

An ideal gas is maintained at $T_1 = 300\text{ K}$. Using $K = 1.38 \times 10^{-23}\text{ J/K}$, find:
(a) the average translational kinetic energy of a single molecule,
(b) the average kinetic energy associated with motion along the $x$-axis alone, $\frac{1}{2}m\langle v_x^2 \rangle$, and
(c) the factor by which $v_{\text{rms}}$ changes if the temperature is raised to $T_2 = 1200\text{ K}$.

**Idea / Strategy:** Use $\text{KE}_{\text{avg}} = \frac{3}{2}KT$ for total translational energy, isotropy ($\frac{1}{2}KT$ per axis) for the $x$-component, and $v_{\text{rms}} \propto \sqrt{T}$ for temperature scaling.

**Step 1 (Part a):** Compute the average translational kinetic energy per molecule at $T_1 = 300\text{ K}$:

$$
\text{KE}_{\text{avg}} = \frac{3}{2} K T_1 = \frac{3}{2} \times \left(1.38 \times 10^{-23}\text{ J/K}\right) \times 300\text{ K} = 6.21 \times 10^{-21}\text{ J}
$$

**Step 2 (Part b):** By isotropic random motion, $\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle$, so:

$$
\frac{1}{2}m\langle v_x^2 \rangle = \frac{1}{2} K T_1 = \frac{1}{2} \times \left(1.38 \times 10^{-23}\text{ J/K}\right) \times 300\text{ K} = 2.07 \times 10^{-21}\text{ J}
$$

**Step 3 (Part c):** Since $v_{\text{rms}} = \sqrt{\frac{3KT}{m}} \propto \sqrt{T}$:

$$
\frac{v_{\text{rms},2}}{v_{\text{rms},1}} = \sqrt{\frac{T_2}{T_1}} = \sqrt{\frac{1200}{300}} = \sqrt{4} = 2
$$

Thus, $v_{\text{rms}}$ doubles when the absolute temperature increases from $300\text{ K}$ to $1200\text{ K}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Momentum change per collision | $\Delta p = 2 m v \cos\theta$ | Elastic collision at angle $\theta$ to radial normal ($\text{kg}\cdot\text{m/s}$) |
| Time between collisions | $\Delta t = \frac{2R\cos\theta}{v}$ | Spherical container of radius $R$ ($\text{s}$) |
| Force per molecule | $F_1 = \frac{mv^2}{R}$ | Independent of collision angle $\theta$ ($\text{N}$) |
| Kinetic equation of gas | $P = \frac{1}{3}\left(\frac{mN}{V}\right)v_{\text{rms}}^2 = \frac{1}{3}\rho v_{\text{rms}}^2 = \frac{1}{3}\left(\frac{M'}{V}\right)v_{\text{rms}}^2$ | $M' = mN$ is total gas mass; $\rho = M'/V$ ($\text{N/m}^2$ or $\text{Pa}$) |
| Boltzmann constant | $K = \frac{R}{N_A} = 1.38 \times 10^{-23}\text{ J/K}$ | Gas constant per molecule |
| RMS speed | $v_{\text{rms}} = \sqrt{\frac{3P}{\rho}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3KT}{m}}$ | $M$ in $\text{kg/mol}$, $m$ in $\text{kg}$ ($\text{m/s}$) |
| Average speed | $v_{\text{avg}} = \sqrt{\frac{8P}{\pi\rho}} = \sqrt{\frac{8RT}{\pi M}} = \sqrt{\frac{8KT}{\pi m}}$ | Arithmetic mean of molecular speeds ($\text{m/s}$) |
| Most probable speed | $v_{\text{mp}} = \sqrt{\frac{2P}{\rho}} = \sqrt{\frac{2RT}{M}} = \sqrt{\frac{2KT}{m}}$ | Speed of maximum fraction of molecules ($\text{m/s}$) |
| Avg. translational KE (1 molecule) | $\text{KE}_{\text{avg}} = \frac{1}{2}m v_{\text{rms}}^2 = \frac{3}{2}KT$ | Depends only on $T$ ($\text{J}$) |
| Directional KE component | $\frac{1}{2}m\langle v_x^2 \rangle = \frac{1}{2}m\langle v_y^2 \rangle = \frac{1}{2}m\langle v_z^2 \rangle = \frac{1}{2}KT$ | Equal split due to $\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle$ |

---

## Common Mistakes and JEE Traps

1. **Using grams instead of kilograms for molar mass $M$**
   - **Wrong:** Substituting $M = 32$ for $\text{O}_2$ into $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ when $R = 8.314\text{ J/(mol}\cdot\text{K)}$.
   - **Right:** Always convert $M$ to $\text{kg/mol}$ (e.g., $M = 32 \times 10^{-3}\text{ kg/mol}$) so units match SI ($\text{m/s}$).

2. **Confusing average speed with RMS speed when computing kinetic energy**
   - **Wrong:** Writing $\text{KE}_{\text{avg}} = \frac{1}{2} m v_{\text{avg}}^2$.
   - **Right:** Average translational kinetic energy uses the mean of the squares, so $\text{KE}_{\text{avg}} = \frac{1}{2} m v_{\text{rms}}^2 = \frac{3}{2}KT$.

3. **Thinking molecular force on a spherical wall depends on the angle $\theta$**
   - **Wrong:** Leaving $\cos\theta$ in $F_1$ because $\Delta p = 2mv\cos\theta$.
   - **Right:** Both $\Delta p$ and $\Delta t$ are proportional to $\cos\theta$, so $\cos\theta$ cancels out and $F_1 = \frac{mv^2}{R}$.

4. **Using Celsius temperature instead of Kelvin in speed or energy ratios**
   - **Wrong:** Doubling $T$ from $27^\circ\text{C}$ to $54^\circ\text{C}$ and claiming $v_{\text{rms}}$ increases by $\sqrt{2}$.
   - **Right:** Always convert to Kelvin ($T(\text{K}) = t(^\circ\text{C}) + 273$) before applying $v_{\text{rms}} \propto \sqrt{T}$ or $\text{KE}_{\text{avg}} = \frac{3}{2}KT$.

---

## Quick Check (Try It Yourself)

1. **Momentum Change in a Spherical Container:** A gas molecule of mass $m$ moving with speed $v$ strikes the inner wall of a spherical container of radius $R$ at an angle $\theta$ to the radial normal. What is the magnitude of its change in momentum $\Delta p$ in one elastic collision?

<details>
<summary>Show Answer & Explanation</summary>

The tangential velocity component ($v\sin\theta$) is unchanged, while the normal component ($v\cos\theta$) reverses direction from $+v\cos\theta$ to $-v\cos\theta$. Therefore:

$$\Delta p = 2 m v \cos\theta$$

</details>

2. **Ordering of Molecular Speeds:** For an ideal gas at a given temperature $T$, arrange $v_{\text{rms}}$, $v_{\text{avg}}$, and $v_{\text{mp}}$ in descending order.

<details>
<summary>Show Answer & Explanation</summary>

Since $\sqrt{3} > \sqrt{\frac{8}{\pi}} > \sqrt{2}$ (approximately $1.732 > 1.596 > 1.414$), the descending order is:

$$
v_{\text{rms}} > v_{\text{avg}} > v_{\text{mp}}
$$

</details>

3. **Temperature Dependence of Translational Kinetic Energy:** If the absolute temperature $T$ of an ideal gas is tripled, by what factor does the average translational kinetic energy per molecule change?

<details>
<summary>Show Answer & Explanation</summary>

Since $\text{KE}_{\text{avg}} = \frac{3}{2}KT$, it is directly proportional to the absolute temperature $T$. Tripling $T$ triples the average translational kinetic energy per molecule (a factor of $3$).

</details>

