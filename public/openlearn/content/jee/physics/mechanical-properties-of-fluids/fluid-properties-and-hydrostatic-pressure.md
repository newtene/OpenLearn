## Introduction

Have you ever wondered why your ears pop when you dive to the bottom of a deep swimming pool, or why a dam wall is built much thicker at its base than at the top? Both of these everyday experiences are governed by the physics of **fluids at rest** how fluids respond to forces and how pressure builds up with depth.

Think of a fluid as a crowd of marbles in a bowl compared to a solid block of ice. If you push sideways on the top of an ice cube resting on a table, it tilts slightly and holds its shape. If you push sideways on the surface of water, the water simply flows and keeps moving for as long as you push it. This single difference explains why fluids conform to the shape of their containers and why underwater pressure acts equally in every direction.

Before diving into this lesson, you should be comfortable with basic mechanics concepts: mass, volume, force (in Newtons), area conversions (especially $\text{cm}^2$ to $\text{m}^2$), and acceleration due to gravity ($g$).

## What Is a Fluid?

Fluid mechanics deals with the behavior of fluids both at rest and in motion. Intuitively, we know that liquids pour and gases expand, whereas solids hold a definite shape. In physics, we define a **fluid** precisely by how it responds to a sideways, or **shear (tangential)**, stress.

A **fluid** is a substance that deforms continuously under the application of a shear (tangential) stress, no matter how small that shear stress may be. Because it cannot resist a sideways push without flowing, we can equivalently define a fluid as **a substance that cannot sustain a shear stress when at rest**. Both **liquids** and **gases (or vapors)** are fluids.

### Solid vs. Fluid Under Shear Stress

To see this contrast clearly, imagine placing a block of material between two parallel plates a fixed bottom plate and a top plate to which we apply a constant tangential force $F$:

![Diagram showing a tangential shear force deforming the top of a block while the base is held fixed.](content/jee/physics/mechanical-properties-of-solids/assets/shear-stress.webp)
*Figure: Shear deformation under a tangential force: a solid reaches a fixed deformation angle, whereas a fluid deforms continuously.*

- **Solid:** When a tangential force $F$ is applied to the top face, the solid shears by a fixed, finite angle and reaches a new equilibrium shape. Once deformed, internal restoring forces balance $F$, and the deformation stops.
- **Fluid:** When the same tangential force $F$ is applied, the fluid layers slide past one another continuously. The angle of deformation keeps increasing with time as long as the force is applied, because a fluid at rest has no mechanism to sustain a tangential stress.

## Density and Relative Density (Specific Gravity)

Before we can calculate how heavy a fluid is or how much pressure it exerts, we need a way to describe how tightly packed its mass is.

### Density

**Density** ($\rho$) of any substance is defined as its mass per unit volume. Intuitively, a cubic meter of mercury packs far more mass than a cubic meter of water, so mercury has a much higher density.

$$
\rho = \frac{\text{Mass}}{\text{Volume}} = \frac{m}{V}
$$

Its SI unit is $\text{kg/m}^3$, and its CGS unit is $\text{g/cm}^3$.

### Relative Density (Specific Gravity)

When working with liquids, it is often convenient to compare a substance's density to a familiar reference: **water at $4^\circ\text{C}$**. This ratio is called **Relative Density (RD)**, also referred to as **specific gravity**.

$$
\text{RD} = \frac{\text{Density of substance}}{\text{Density of water at } 4^\circ\text{C}}
$$

Because $\text{RD}$ is a ratio of two densities, it is a **pure number with no units**.

| Unit System | Density of Water at $4^\circ\text{C}$ | Key Property |
| :--- | :--- | :--- |
| CGS | $1\text{ g/cm}^3$ | Numerically, $\text{RD}$ equals density in $\text{g/cm}^3$ |
| SI | $1000\text{ kg/m}^3$ | Absolute density in SI is $\text{RD} \times 1000\text{ kg/m}^3$ |

### Example 1: Converting Relative Density to CGS and SI Units

The relative density of an oil is $0.8$. Find the absolute density of the oil in CGS and SI units.

**Idea / Strategy:** Use the definition of relative density and the standard density of water at $4^\circ\text{C}$ in CGS ($1\text{ g/cm}^3$) and SI ($1000\text{ kg/m}^3$).

1. In CGS units, the density of water at $4^\circ\text{C}$ is $1\text{ g/cm}^3$, so the numerical value of $\text{RD}$ directly gives the density in $\text{g/cm}^3$:

$$
\rho_{\text{CGS}} = \text{RD} \times 1\text{ g/cm}^3 = 0.8\text{ g/cm}^3
$$

2. In SI units, the density of water at $4^\circ\text{C}$ is $1000\text{ kg/m}^3$:

$$
\rho_{\text{SI}} = \text{RD} \times 1000\text{ kg/m}^3 = 0.8 \times 1000\text{ kg/m}^3 = 800\text{ kg/m}^3
$$

**Answer:** The absolute density of the oil is $0.8\text{ g/cm}^3$ in CGS units and $800\text{ kg/m}^3$ in SI units.

## Pressure in a Fluid

Even when a fluid as a whole is completely at rest, its molecules are in constant random motion, colliding with container walls and any submerged object. Because a fluid at rest cannot sustain shear stress, every force it exerts on a surface must act **perpendicular (normal)** to that surface.

Imagine a tiny flat surface of area $dA$ inside a fluid at rest. The fluid on both sides pushes on this imaginary surface with equal and opposite normal forces $dF_\perp$ (otherwise, the surface would accelerate and the fluid would not stay at rest). **Pressure** $P$ at that point is defined as the normal force per unit area:

$$
P = \frac{dF_\perp}{dA}
$$

If the pressure is the same at all points across a finite plane surface of area $A$, this simplifies to:

$$
P = \frac{F_\perp}{A}
$$

where $F_\perp$ is the normal force acting on one side of the surface.

### Units and Scalar Nature of Pressure

- **SI Unit:** The Pascal ($\text{Pa}$), where $1\text{ Pa} = 1.0\text{ N/m}^2$.
- **Bar:** A unit used principally in meteorology, where $1\text{ Bar} = 10^5\text{ Pa}$.
- **Scalar Quantity:** Fluid pressure acts perpendicular to any surface placed in the fluid, regardless of how that surface is tilted or oriented. Therefore, pressure has **no intrinsic direction of its own** it is a **scalar** quantity. By contrast, force is a vector with a definite direction.
- **Isotropy at a Point:** At any given point inside a static fluid, the pressure is the same in all directions ($P_1 = P_2 = P_3 = P_4$).

## Atmospheric, Absolute, and Gauge Pressure

We live at the bottom of an ocean of air. The weight of the Earth's atmosphere presses down on everything at the surface, creating **atmospheric pressure** ($P_0$). Atmospheric pressure varies with weather and elevation, and its average normal value at sea level is:

$$
P_0 = 1.013 \times 10^5\text{ Pa}
$$

When measuring pressure in a tire, a tank, or underwater, we often care about how much *extra* pressure exists above the surrounding air pressure. This leads to two distinct pressure terms:

- **Absolute Pressure:** The total pressure at a point, measured relative to a complete vacuum. Absolute pressure is always greater than or equal to zero ($P_{\text{abs}} \ge 0$).
- **Gauge Pressure:** The excess pressure above atmospheric pressure. Unlike absolute pressure, gauge pressure **can be negative** (for instance, in a partial vacuum where total pressure is less than $P_0$).

$$
\text{Gauge pressure} = \text{Absolute pressure} - \text{Atmospheric pressure}
$$

## Variation of Pressure in Fluids at Rest

How does pressure change as we move sideways or deeper inside a fluid? Pressure variation in fluids can be classified systematically based on whether the fluid is in equilibrium or accelerating:

```mermaid
flowchart TD
    A["Variation of Pressure in Fluids"] --> B["Fluids at rest or at uniform speed"]
    A --> C["Fluids under constant acceleration"]
    B --> D["In a horizontal plane (P_A = P_B)"]
    B --> E["With vertical height or depth (P = P_0 + h rho g)"]
    C --> F["Horizontal acceleration"]
    C --> G["Vertical acceleration"]
    C --> H["Rotation"]
```

In this lesson, we focus on the left branch: **fluids at rest or moving at uniform speed**.

### Equal Pressure in a Horizontal Plane

Consider two points $A$ and $B$ lying on the same horizontal line inside a static fluid. Imagine a small horizontal cylinder of fluid connecting $A$ and $B$, with identical small vertical end faces of area $\Delta A_A = \Delta A_B = \Delta A$.

![Diagram showing points at the same horizontal depth in a static fluid having equal pressure.](assets/pressure-horizontal-plane.webp)
*Figure: In a static continuous fluid, all points at the same horizontal level experience the same pressure.*

The horizontal forces acting on this fluid cylinder along the line $AB$ are $P_A \Delta A_A$ pushing to the right and $P_B \Delta A_B$ pushing to the left. Because the fluid is in equilibrium (no horizontal acceleration), these forces must balance:

$$
P_A \Delta A_A = P_B \Delta A_B
$$

Since $\Delta A_A = \Delta A_B$, we get:

$$
P_A = P_B
$$

In the **same continuous liquid at rest**, the pressure is identical at all points at the same horizontal level.

### Variation of Pressure with Vertical Depth

Now consider moving vertically downward from the free surface of a liquid (where the pressure is atmospheric pressure $P_0$) to a depth $h$ below the surface. Imagine a vertical fluid cylinder of cross-sectional area $A$ extending from the surface down to depth $h$.

![Diagram illustrating increasing hydrostatic pressure with depth below the free surface, including atmospheric pressure above.](assets/pressure-vertical-depth.webp)
*Figure: Hydrostatic pressure increases linearly with vertical depth h below the free surface according to P = P0 + h rho g.*

The vertical forces acting on this cylinder are:
- Downward force from the air at the top face: $P_0 A$
- Downward weight of the fluid in the cylinder: $mg = (\rho A h)g$
- Upward force from the surrounding fluid at the bottom face: $P A$

Since the fluid cylinder is in vertical equilibrium, the upward force must balance the total downward force:

$$
P A = P_0 A + \rho A h g
$$

Dividing both sides by $A$ gives the fundamental hydrostatic pressure equation:

$$
P = P_0 + h \rho g
$$

Here, $P$ is the **absolute pressure** at depth $h$, and $h \rho g$ is the **gauge pressure** due to the liquid column.

### The Hydrostatic Paradox

Look closely at the equation $P = P_0 + h \rho g$. Notice what is *missing*: the shape of the container, the width of the vessel, and the total volume of fluid! Pressure at a given depth $h$ in a static fluid depends **only** on the vertical depth $h$, the fluid density $\rho$, and $g$.

![Diagram illustrating the hydrostatic paradox where pressure at the base depends on vertical depth rather than total fluid weight.](assets/hydrostatic-paradox.webp)
*Figure: The hydrostatic paradox: pressure and force on the base depend on vertical depth, not on the shape or total weight of the fluid.*

This leads to a surprising result known as the **hydrostatic paradox**: if you pour water to the same vertical height $h$ into differently shaped vessels that all have the same base area $A$, the force exerted by the fluid on the base ($F = P A$) is identical in every vessel even though the vessels hold completely different weights of water! In a narrow-necked vessel with a wide base, the downward force on the base can actually be **greater** than the total weight of the water inside.

## Worked Examples

### Example 2: Force Exerted by a Mercury Column on a Beaker Base

A beaker of circular cross-section of radius $4\text{ cm}$ is filled with mercury up to a height of $10\text{ cm}$. Find the force exerted by the mercury on the bottom of the beaker. Take atmospheric pressure $P_0 = 10^5\text{ N/m}^2$, density of mercury $\rho = 13600\text{ kg/m}^3$, and $g = 10\text{ m/s}^2$.

**Idea / Strategy:** First find the total (absolute) pressure at the bottom of the beaker using $P = P_0 + h\rho g$, then multiply by the circular base area $A = \pi r^2$ to get the normal force.

1. Convert the given dimensions to SI units:

$$
h = 10\text{ cm} = 0.1\text{ m}, \quad r = 4\text{ cm} = 0.04\text{ m}
$$

2. At the free surface of the mercury, the pressure equals atmospheric pressure, $P_0 = 10^5\text{ N/m}^2$. Calculate the absolute pressure at the bottom:

$$
P_{\text{bottom}} = P_0 + h\rho g
$$

$$
P_{\text{bottom}} = 10^5\text{ N/m}^2 + (0.1\text{ m})\left(13600\text{ kg/m}^3\right)\left(10\text{ m/s}^2\right)
$$

$$
P_{\text{bottom}} = 10^5\text{ N/m}^2 + 13600\text{ N/m}^2 = 1.136 \times 10^5\text{ N/m}^2
$$

3. Calculate the area of the circular bottom ($A = \pi r^2$ with $\pi \approx 3.14$) and multiply by the bottom pressure to find the force:

$$
F = P_{\text{bottom}} \times A = \left(1.136 \times 10^5\text{ N/m}^2\right) \times (3.14 \times 0.04\text{ m} \times 0.04\text{ m}) \approx 571\text{ N}
$$

**Answer:** The force exerted by the mercury on the bottom of the beaker is $571\text{ N}$.

### Example 3: Net Force on the Base vs. Weight of Water in an L-Shaped Vessel

An L-shaped vessel is filled with water of density $\rho_w = 10^3\text{ kg/m}^3$ (take $g = 10\text{ m/s}^2$). The narrow vertical arm has a cross-sectional area $A_1 = 10\text{ cm}^2$ and holds a water column of height $h_1 = 5\text{ cm}$ above the horizontal arm. The wide horizontal section has a height $h_2 = 1\text{ cm}$ and a base area $A_2 = 50\text{ cm}^2$.
1. Find the net force acting at the base of the vessel (due to the water).
2. Find the total weight of water in the vessel.

**Idea / Strategy:** For the net force on the base due to the water, compute the gauge pressure at the full depth $h = h_1 + h_2 = 6\text{ cm}$ and multiply by the base area $A_2$. For the weight, sum the volumes of the two rectangular/cylindrical sections ($A_1 h_1 + A_2 h_2$) and multiply by $\rho_w g$.

1. **Net force at the base:** The total vertical height of the water above the base is $h = 5\text{ cm} + 1\text{ cm} = 6\text{ cm} = 6 \times 10^{-2}\text{ m}$. The gauge pressure at the base is:

$$
P = \rho_w g h = (10^3)(10)(6 \times 10^{-2}) = 600\text{ Pa}
$$

Multiplying this pressure by the base area $A_2 = 50\text{ cm}^2 = 50 \times 10^{-4}\text{ m}^2$:

$$
F = P A_2 = (600)(50 \times 10^{-4}) = 3\text{ N}
$$

2. **Weight of water in the vessel:** The total volume of water is $V = A_1 h_1 + A_2 h_2$. Converting areas and heights to SI units:

$$
W = \rho_w g (A_1 h_1 + A_2 h_2)
$$

$$
W = (10^3)(10)\left[(10 \times 10^{-4})(5 \times 10^{-2}) + (50 \times 10^{-4})(1 \times 10^{-2})\right]
$$

$$
W = 10^4 \left[5 \times 10^{-5} + 5 \times 10^{-5}\right] = 1\text{ N}
$$

**Answer:** The net force acting at the base of the vessel is $3\text{ N}$, while the total weight of the water is only $1\text{ N}$ a striking demonstration of the hydrostatic paradox!

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Density | $\rho = \frac{m}{V}$ | Mass per unit volume ($\text{kg/m}^3$ in SI; $\text{g/cm}^3$ in CGS) |
| Relative Density (Specific Gravity) | $\text{RD} = \frac{\rho_{\text{substance}}}{\rho_{\text{water at } 4^\circ\text{C}}}$ | Dimensionless ratio ($\rho_{\text{water}} = 1\text{ g/cm}^3 = 1000\text{ kg/m}^3$) |
| Fluid Pressure | $P = \frac{dF_\perp}{dA}$ or $P = \frac{F_\perp}{A}$ | Normal force per unit area ($1\text{ Pa} = 1\text{ N/m}^2$; $1\text{ Bar} = 10^5\text{ Pa}$) |
| Gauge Pressure | $P_{\text{gauge}} = P_{\text{abs}} - P_0$ | Excess pressure above atmospheric pressure ($P_0 = 1.013 \times 10^5\text{ Pa}$) |
| Hydrostatic Pressure at Depth $h$ | $P = P_0 + h\rho g$ | Absolute pressure at vertical depth $h$ in a static fluid |

## Common Mistakes and JEE Traps

- **Treating pressure as a vector:** Students often try to resolve pressure into components like a force vector. *Right approach:* Pressure is a **scalar**; it has no intrinsic direction. Only the force $d\vec{F} = P\,dA\,\hat{n}$ acting perpendicular to a specific surface is a vector.
- **Assuming gauge pressure must be positive:** Because absolute pressure cannot be negative ($P_{\text{abs}} \ge 0$), students sometimes assume gauge pressure cannot be negative either. *Right approach:* Gauge pressure is $P_{\text{abs}} - P_0$, so whenever $P_{\text{abs}} < P_0$ (such as inside a partial vacuum), **gauge pressure is negative**.
- **Equating force on the base to the weight of the liquid:** In non-cylindrical vessels (like funnels, cones, or L-shaped tubes), using $F = W$ gives the wrong answer. *Right approach:* Always calculate the force on a flat horizontal base using $F = P_{\text{base}} A_{\text{base}}$, where $P_{\text{base}}$ depends on the vertical height $h$ of the liquid column.
- **Forgetting to convert $\text{cm}^2$ to $\text{m}^2$:** When using $A$ in $\text{cm}^2$, students often multiply by $10^{-2}$ instead of $10^{-4}$. *Right approach:* $1\text{ cm}^2 = (10^{-2}\text{ m})^2 = 10^{-4}\text{ m}^2$.

## Quick Check (Try It Yourself)

1. A fluid is placed between two parallel plates, and a tiny tangential force of $0.001\text{ N}$ is applied to the top plate. Will the fluid reach a static deformed state like a solid, or will it keep deforming? Explain briefly.

<details>
<summary>Show Answer & Explanation</summary>

It will **keep deforming continuously** for as long as the tangential force is applied. By definition, a fluid cannot sustain a shear (tangential) stress when at rest and deforms continuously under any shear stress, no matter how small.

</details>

2. A sealed tank has an absolute pressure of $0.713 \times 10^5\text{ Pa}$ on a day when atmospheric pressure is $1.013 \times 10^5\text{ Pa}$. What is the gauge pressure inside the tank?

<details>
<summary>Show Answer & Explanation</summary>

Using $\text{Gauge pressure} = \text{Absolute pressure} - \text{Atmospheric pressure}$:

$$
P_{\text{gauge}} = 0.713 \times 10^5\text{ Pa} - 1.013 \times 10^5\text{ Pa} = -0.300 \times 10^5\text{ Pa} = -3.0 \times 10^4\text{ Pa}
$$

The gauge pressure is negative because the absolute pressure inside the tank is below atmospheric pressure.

</details>

3. What is the gauge pressure at a depth of $2\text{ m}$ below the surface of an oil with relative density $0.8$? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

First find the SI density of the oil:

$$
\rho_{\text{oil}} = \text{RD} \times 1000\text{ kg/m}^3 = 0.8 \times 1000\text{ kg/m}^3 = 800\text{ kg/m}^3
$$

Now compute the gauge pressure $P_{\text{gauge}} = h \rho_{\text{oil}} g$:

$$
P_{\text{gauge}} = (2\text{ m})(800\text{ kg/m}^3)(10\text{ m/s}^2) = 1.6 \times 10^4\text{ Pa}
$$

</details>

