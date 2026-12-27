## Introduction

Have you ever wondered why railway tracks are laid with small gaps between consecutive steel rails, or why a tight metal lid on a glass jar loosens when you run it under hot water? Both everyday phenomena happen because solids change their size when their temperature changes a behavior called **thermal expansion**.

Think of a solid as a massive 3D lattice of atoms connected by microscopic springs. At any temperature above absolute zero, these atoms are constantly jiggling around their equilibrium positions. When you heat the solid, you pump thermal energy into those vibrations, causing the atoms to push slightly farther apart on average. Even though each atomic spacing grows by a tiny fraction of a nanometer, multiplying that tiny shift across trillions of atoms produces a measurable and sometimes structurally critical expansion of the entire object.

### Prerequisites

Before diving in, you should be comfortable with:

- Basic algebra and scientific notation (handling small numbers like $10^{-6}$)
- Temperature scales and temperature differences ($\Delta T$ in $^\circ\text{C}$ and $\text{K}$ are numerically identical)
- Basic geometry of rectangles, circles, cubes, and spheres
- Elementary single-variable integration (for cases where the expansion coefficient varies)

---

## Atomic Origin of Thermal Expansion

When matter is heated without undergoing a change in state, it usually expands. To understand *why* heating pushes atoms farther apart rather than just making them vibrate symmetrically around the same spot, we need to look at the **potential energy $U(r)$ versus interatomic distance $r$ curve**.

Imagine two neighboring atoms in a solid. If you try to push them closer together than their equilibrium spacing, strong repulsive forces make the potential energy $U(r)$ shoot up steeply. If you pull them farther apart, the attractive force weakens more gradually, so $U(r)$ rises much more gently on the right side. This makes the $U(r)$ versus $r$ curve **asymmetric** (anharmonic).

At a lower temperature $T_1$, the atoms vibrate with total energy $E_1$ between a minimum separation $r_{1,\text{min}}$ and a maximum separation $r_{1,\text{max}}$, giving an average interatomic distance $r_{1,\text{avg}}$. When the temperature rises to $T_2$ ($T_2 > T_1$), the amplitude of vibration and hence the energy of the atoms increases from $E_1$ to $E_2$ ($E_2 > E_1$). Because the potential well is shallower on the right (larger $r$) than on the left (smaller $r$), $r_{2,\text{max}}$ shifts outward much more than $r_{2,\text{min}}$ shifts inward. As a result, the average distance between the atoms increases from $r_{1,\text{avg}}$ to $r_{2,\text{avg}}$:

$$
r_{2,\text{avg}} > r_{1,\text{avg}}
$$

Due to this increase in the average distance between atoms, the solid as a whole expands.

**What if the curve were symmetric?** Had the potential energy curve been perfectly symmetrical (like an ideal harmonic spring), increasing the energy from $E_1$ to $E_2$ would widen the vibration equally on both sides. The midpoint $r_{\text{avg}}$ would stay fixed at the equilibrium position, and **no thermal expansion would take place** in spite of heating.

---

## Types of Thermal Expansion

Actually, thermal expansion is always a **three-dimensional (3D)** phenomenon when a solid is heated, it expands in all directions. However, depending on the shape of the object and what we care about measuring, we classify expansion into three convenient types:

1. **Linear Expansion (1D):** When the other two dimensions of an object (such as the thickness and width of a thin rod or wire) are negligible compared to its length, observations are significant only along one dimension.
2. **Superficial or Areal Expansion (2D):** When a thin flat sheet or plate is heated, we track the change in its surface area.
3. **Volume Expansion (3D):** When a solid block, sphere, or container is heated, we track the change in its total volume.

```mermaid
flowchart TD
    A["Solid Heated by ΔT"] --> B{"Which dimensions matter?"}
    B -->|"1D (Rod / Wire)"| C["Linear Expansion: ΔL = α L₀ ΔT"]
    B -->|"2D (Thin Plate / Sheet)"| D["Areal Expansion: ΔA = β A₀ ΔT (β = 2α)"]
    B -->|"3D (Cube / Sphere / Solid)"| E["Volume Expansion: ΔV = γ V₀ ΔT (γ = 3α)"]
```

### Linear Expansion: Stretching in One Dimension

Consider a thin rod of original length $L_0$ at an initial temperature $T$. When the rod is heated by a small temperature $\Delta T$ (in $^\circ\text{C}$ or $\text{K}$), experiments show that the increase in length $\Delta L$ is directly proportional to both the original length $L_0$ and the temperature change $\Delta T$. For an infinitesimal temperature change $dT$, the infinitesimal change in length $dL$ is:

![Diagram showing a rod of original length L0 expanding by delta L when temperature increases](assets/linear-expansion-svg.webp)
*Figure: Linear thermal expansion of a solid rod: an increase in temperature produces a length increase proportional to the initial length.*

$$
dL = \alpha L_0 \, dT
$$

For a constant $\alpha$ over a temperature change $\Delta T$, integrating gives:

$$
\Delta L = \alpha L_0 \Delta T
$$

Here, $\alpha$ is called the **coefficient of linear expansion**, defined as the fractional change in length per unit change in temperature:

$$
\alpha = \frac{\Delta L}{L_0 \Delta T}
$$

Because $\Delta L / L_0$ is dimensionless, the unit of $\alpha$ is $^\circ\text{C}^{-1}$ or $\text{K}^{-1}$ (also written $1/^\circ\text{C}$ or $1/\text{K}$). Since a change of $1^\circ\text{C}$ equals a change of $1\text{ K}$, $\alpha$ has the exact same numerical value in both units.

Adding the change $\Delta L$ to the original length $L_0$ gives the final length $L$ after heating (valid when $\alpha \Delta T \ll 1$, which holds for almost all solids):

$$
L = L_0 + \Delta L = L_0(1 + \alpha \Delta T)
$$

### When $\alpha$ Varies with Distance or Temperature

In most introductory problems, $\alpha$ is treated as a constant. However, in non-uniform materials or across wide temperature ranges, $\alpha$ can vary with position or temperature. In both cases, we fall back on calculus by adding up tiny contributions.

**Case 1: $\alpha$ varies with distance along the rod ($\alpha = ax + b$)**

Imagine slicing a rod into tiny segments of length $dx$ at position $x$. Each tiny segment has its own local coefficient $\alpha(x) = ax + b$, so when heated by $\Delta T$, that segment expands by $d(\Delta L) = (ax + b)\Delta T \, dx$. Integrating across the entire length of the rod gives the total expansion:

$$
\Delta L = \int (ax + b) \Delta T \, dx
$$

**Case 2: $\alpha$ varies with temperature ($\alpha = f(T)$)**

If $\alpha$ changes as the temperature rises, we cannot multiply by a single $\Delta T$. Instead, we start from the differential form $dL = \alpha L_0 \, dT$ and integrate over the temperature range:

$$
\Delta L = \int \alpha L_0 \, dT
$$

### Superficial (Areal) Expansion: Stretching in Two Dimensions

Now consider a flat square plate of side $\ell_0$ at temperature $T$, so its initial area is $A_0 = \ell_0^2$. When heated by $\Delta T$, each side expands linearly to $\ell = \ell_0(1 + \alpha \Delta T)$.

Let us find the new area $A = \ell^2$:

$$
A = \left[\ell_0(1 + \alpha \Delta T)\right]^2 = \ell_0^2 \left(1 + 2\alpha \Delta T + \alpha^2 (\Delta T)^2\right)
$$

Since $\alpha$ for solids is typically around $10^{-5}\text{ }^\circ\text{C}^{-1}$, the product $\alpha \Delta T \ll 1$, making the squared term $\alpha^2 (\Delta T)^2$ negligibly small. Dropping that tiny term gives:

$$
A \approx A_0(1 + 2\alpha \Delta T)
$$

By definition, we write areal expansion in terms of the **coefficient of superficial (areal) expansion** $\beta$:

$$
A = A_0(1 + \beta \Delta T)
$$

Comparing the two expressions for $A$, we immediately see:

$$
\beta = 2\alpha
$$

### Volume Expansion: Stretching in Three Dimensions

Next, consider a solid cube of side $\ell_0$ at temperature $T$, with initial volume $V_0 = \ell_0^3$. When heated by $\Delta T$, each edge expands to $\ell = \ell_0(1 + \alpha \Delta T)$, so the new volume $V = \ell^3$ is:

![Diagram showing a 3D solid block expanding in volume from V0 by delta V upon heating](assets/volume-expansion-svg.webp)
*Figure: Volumetric thermal expansion of a solid: heating causes expansion along all three dimensions simultaneously.*

$$
V = \left[\ell_0(1 + \alpha \Delta T)\right]^3 = \ell_0^3 \left(1 + 3\alpha \Delta T + 3\alpha^2 (\Delta T)^2 + \alpha^3 (\Delta T)^3\right)
$$

Again, since $\alpha \Delta T \ll 1$, we neglect the $(\Delta T)^2$ and $(\Delta T)^3$ terms:

$$
V \approx V_0(1 + 3\alpha \Delta T)
$$

Writing volume expansion in terms of the **coefficient of volume expansion** $\gamma$:

$$
V = V_0(1 + \gamma \Delta T)
$$

Comparing the two expressions yields:

$$
\gamma = 3\alpha
$$

Putting linear, superficial, and volume expansion together for an isotropic solid gives a classic, memorable ratio:

$$
\alpha : \beta : \gamma = 1 : 2 : 3
$$

All three coefficients ($\alpha$, $\beta$, and $\gamma$) share the same units: $^\circ\text{C}^{-1}$ or $\text{K}^{-1}$.

---

## Isotropic Expansion of Plates and Cavities

A solid is **isotropic** if it expands at the same rate in all directions. A great way to visualize isotropic thermal expansion is to think of it as a **photographic enlargement** (zooming in uniformly): *every* linear distance between any two points on the object increases by the same fractional factor $\alpha \Delta T$.

This principle clears up one of the most common misconceptions in physics: **what happens to a hole or cavity inside a solid when it is heated?**

Students often guess that the surrounding metal expands *into* the hole and makes it smaller. That does **not** happen! Imagine cutting a circular disc out of a metal plate, heating both the plate and the removed disc by the same $\Delta T$, and then trying to put the disc back. Because the disc expands, its diameter increases. Since the plate expands uniformly in all directions, the circular hole in the plate expands by the exact same amount so the disc still fits snugly.

Similarly, for a concentric flat ring with inner radius $R_1$ and outer radius $R_2$:

- As the intermolecular distance between atoms increases on heating, the inner perimeter ($2\pi R_1$) increases, so $R_1$ increases.
- The outer perimeter ($2\pi R_2$) also increases, so $R_2$ increases.
- Observing the atomic arrangement in the radial direction, the spacing between atoms along the thickness $R_2 - R_1$ also increases, so $R_2 - R_1$ increases.

In short, **every** dimension outer lengths, inner diameters, gaps, and thicknesses increases when an isotropic solid is heated.

---

## Progressive Worked Examples

### Example 1: Linear Expansion of an Iron Rod

An iron rod of length $50\text{ cm}$ is heated from $20^\circ\text{C}$ to $100^\circ\text{C}$. Find the length of the rod at $100^\circ\text{C}$ if $\alpha_{\text{iron}} = 12 \times 10^{-6}\text{ }^\circ\text{C}^{-1}$.

**Idea / Strategy:** Identify the initial length $\ell_1$, the temperature rise $\Delta T = T_2 - T_1$, and apply the linear expansion formula $\ell_2 = \ell_1[1 + \alpha(T_2 - T_1)]$ directly.

**Step 1: List the given quantities.**

- Initial length: $\ell_1 = 50\text{ cm}$
- Temperature change: $\Delta T = T_2 - T_1 = 100^\circ\text{C} - 20^\circ\text{C} = 80^\circ\text{C}$
- Coefficient of linear expansion: $\alpha = 12 \times 10^{-6}\text{ }^\circ\text{C}^{-1}$

**Step 2: Apply the linear expansion formula.**

$$
\ell_2 = \ell_1\left[1 + \alpha(T_2 - T_1)\right]
$$

$$
\ell_2 = 50\left(1 + 12 \times 10^{-6} \times 80\right)
$$

$$
\ell_2 = 50\left(1 + 96 \times 10^{-5}\right) = 50 + 48 \times 10^{-3} = 50.048\text{ cm}
$$

The length of the iron rod at $100^\circ\text{C}$ is **$50.048\text{ cm}$**.

---

### Example 2: Rectangular Plate with a Circular Cavity

A rectangular metal plate has length $a$, width $b$, a circular cavity of diameter $c$, and a distance $d$ from the top edge of the cavity to the top edge of the plate. If we increase its temperature, which of the dimensions $a$, $b$, $c$, and $d$ will increase?

**Idea / Strategy:** Apply the rule of isotropic thermal expansion every distance between any two points on the object scales up uniformly when heated.

**Step 1: Analyze each dimension.**

- Dimensions $a$ and $b$ are the outer edges of the plate, so they increase.
- Dimension $c$ is the diameter of the circular cavity. Because the atoms around the rim of the hole move outward as the perimeter expands, $c$ increases.
- Dimension $d$ is the radial distance between the cavity rim and the outer edge; because the atomic spacing in that direction increases, $d$ increases.

**Conclusion:** All four dimensions **$a$, $b$, $c$, and $d$** will increase.

---

### Example 3: Concentric Ring Radii

A flat metallic ring has an inner radius $R_1$ and an outer radius $R_2$. When its temperature is increased, which of the following increases: (A) $R_1$, (B) $R_2$, (C) $R_2 - R_1$, or (D) All of the above?

**Idea / Strategy:** Check how both the inner/outer circumferences and the radial thickness behave when interatomic distances increase.

**Step 1: Check the inner and outer radii.**
As the intermolecular distance between atoms increases on heating, both the inner perimeter ($2\pi R_1$) and the outer perimeter ($2\pi R_2$) increase. Thus, both $R_1$ and $R_2$ increase.

**Step 2: Check the radial thickness $R_2 - R_1$.**
Looking at the atomic arrangement along the radial direction, the spacing between atoms increases as well, so the thickness $R_2 - R_1$ also increases. (Mathematically, $\Delta(R_2 - R_1) = (R_2 - R_1)\alpha \Delta T > 0$.)

**Conclusion:** **(D) All of the above** ($R_1$, $R_2$, and $R_2 - R_1$ all increase).

---

### Example 4: Metal Sheet Area Expansion (Two Methods)

A metal sheet is $50\text{ cm}$ long and $8\text{ cm}$ wide at $0^\circ\text{C}$. At $100^\circ\text{C}$, its surface area becomes $400.1\text{ cm}^2$. Find the coefficient of linear expansion $\alpha$ of the metal.

**Idea / Strategy:** Solve this in two ways to see how linear and areal expansion connect: Method 1 expands each side linearly and multiplies them; Method 2 uses the areal expansion coefficient $\beta = 2\alpha$ directly.

**Method 1: Using linear expansion of length and width**

At $0^\circ\text{C}$, the initial dimensions are $L_0 = 50\text{ cm}$ and $W_0 = 8\text{ cm}$, with $\Delta T = 100^\circ\text{C}$. At $100^\circ\text{C}$:

$$
50(1 + \alpha \Delta T) \times 8(1 + \alpha \Delta T) = 400.1
$$

Neglecting the $(\alpha \Delta T)^2$ term since $\alpha \Delta T \ll 1$:

$$
400(1 + 2\alpha \Delta T) = 400.1
$$

$$
400 \times 2\alpha \times 100 = 0.1
$$

$$
\alpha = \frac{0.1}{80000} = 1.25 \times 10^{-6}\text{ }^\circ\text{C}^{-1}
$$

**Method 2: Using the areal expansion coefficient $\beta$**

The initial area is $A_0 = 50 \times 8 = 400\text{ cm}^2$, and the change in area is $\Delta A = 400.1 - 400 = 0.1\text{ cm}^2$.

$$
\beta = \frac{\Delta A}{A_0 \Delta T} = \frac{0.1}{400 \times 100} = \frac{10^{-5}}{4} = 2.5 \times 10^{-6}\text{ }^\circ\text{C}^{-1}
$$

Since $\beta = 2\alpha$:

$$
\alpha = \frac{\beta}{2} = \frac{2.5 \times 10^{-6}}{2} = 1.25 \times 10^{-6}\text{ }^\circ\text{C}^{-1}
$$

Both methods give **$\alpha = 1.25 \times 10^{-6}\text{ }^\circ\text{C}^{-1}$**.

---

### Example 5: Finding $\alpha$ from a Percentage Volume Increase

If the volume of a metal block increases by $0.12\%$ when its temperature is increased by $20^\circ\text{C}$, find its coefficient of linear expansion $\alpha$.

**Idea / Strategy:** Convert the percentage increase into the fractional volume change $\Delta V / V_0$, find $\gamma = \frac{\Delta V}{V_0 \Delta T}$, and use $\gamma = 3\alpha$.

**Step 1: Express the fractional volume change.**

$$
\frac{\Delta V}{V_0} = \frac{0.12}{100} = 12 \times 10^{-4}
$$

**Step 2: Relate $\gamma$ to $\alpha$.**

$$
\gamma = \frac{\Delta V}{V_0 \Delta T} = 3\alpha
$$

$$
3\alpha = \frac{12 \times 10^{-4}}{20}
$$

$$
\alpha = \frac{4 \times 10^{-4}}{20} = \frac{1}{5} \times 10^{-4} = 0.2 \times 10^{-4}\text{ }^\circ\text{C}^{-1} = 2 \times 10^{-5}\text{ }^\circ\text{C}^{-1}
$$

The coefficient of linear expansion is **$2 \times 10^{-5}\text{ }^\circ\text{C}^{-1}$** (or $0.2 \times 10^{-4}\text{ }^\circ\text{C}^{-1}$).

---

### Example 6: Volume Increase of a Heated Metal Sphere

The radius of a metal sphere at room temperature $T$ is $R$, and the coefficient of linear expansion of the metal is $\alpha$. The sphere is heated slightly by a temperature $\Delta T$ so that its new temperature is $T + \Delta T$. Find the approximate increase in the volume of the sphere.

**Idea / Strategy:** Use $\frac{\Delta V}{V} = \gamma \Delta T = 3\alpha \Delta T$ together with the volume of a sphere $V = \frac{4}{3}\pi R^3$.

**Step 1: Write the fractional volume expansion.**

$$
\frac{\Delta V}{V} = 3\alpha \Delta T
$$

**Step 2: Substitute $V = \frac{4}{3}\pi R^3$.**

$$
\Delta V = \left(\frac{4}{3}\pi R^3\right)(3\alpha \Delta T) = 4\pi R^3 \alpha \Delta T
$$

The approximate increase in volume is **$4\pi R^3 \alpha \Delta T$**.

---

### Example 7: Temperature-Independent Length Difference of Two Rods

The difference between the lengths of a certain brass rod and a steel rod is claimed to be constant at all temperatures. Is this possible? If so, what condition must their lengths satisfy?

**Idea / Strategy:** Write the expanded lengths $L'_B$ and $L'_S$ after a temperature change $\Delta \theta$, subtract them, and set the temperature-dependent term to zero.

**Step 1: Write the lengths after a temperature change $\Delta \theta$.**

Let $L_B$ and $L_S$ be the lengths of the brass and steel rods at the initial temperature, with linear expansion coefficients $\alpha_B$ and $\alpha_S$. After changing temperature by $\Delta \theta$:

$$
L'_B = L_B(1 + \alpha_B \Delta \theta), \qquad L'_S = L_S(1 + \alpha_S \Delta \theta)
$$

**Step 2: Compute the new difference in lengths.**

$$
L'_B - L'_S = (L_B - L_S) + (L_B \alpha_B - L_S \alpha_S)\Delta \theta
$$

**Step 3: Set the condition for $L'_B - L'_S = L_B - L_S$ at all temperatures ($\Delta \theta \neq 0$).**

$$
L_B \alpha_B - L_S \alpha_S = 0
$$

$$
\frac{L_B}{L_S} = \frac{\alpha_S}{\alpha_B}
$$

**Conclusion:** Yes, it is possible! The difference in the lengths of the two rods will be independent of temperature if their initial lengths are in the **inverse ratio** of their coefficients of linear expansion.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Linear Expansion (Differential) | $dL = \alpha L_0 \, dT$ | Infinitesimal length change; $\alpha$ in $^\circ\text{C}^{-1}$ or $\text{K}^{-1}$ |
| Linear Expansion (Finite) | $\Delta L = \alpha L_0 \Delta T$ | Change in length for constant $\alpha$ |
| Final Length | $L = L_0(1 + \alpha \Delta T)$ | Valid when $\alpha \Delta T \ll 1$ |
| Position-Varying $\alpha = ax + b$ | $\Delta L = \int (ax + b)\Delta T \, dx$ | Total expansion when $\alpha$ varies along $x$ |
| Temperature-Varying $\alpha = f(T)$ | $\Delta L = \int \alpha L_0 \, dT$ | Total expansion when $\alpha$ varies with $T$ |
| Superficial (Areal) Expansion | $A = A_0(1 + \beta \Delta T)$ | $\beta = 2\alpha$ (for isotropic solids), units $^\circ\text{C}^{-1}$ or $\text{K}^{-1}$ |
| Volume Expansion | $V = V_0(1 + \gamma \Delta T)$ | $\gamma = 3\alpha$ (for isotropic solids), units $^\circ\text{C}^{-1}$ or $\text{K}^{-1}$ |
| Expansion Coefficient Ratio | $\alpha : \beta : \gamma = 1 : 2 : 3$ | Relation for isotropic solids |
| Constant Length Difference | $\frac{L_1}{L_2} = \frac{\alpha_2}{\alpha_1}$ | Condition for $L'_1 - L'_2 = L_1 - L_2$ at all $T$ |

---

## Common Mistakes and JEE Traps

1. **Thinking a hole shrinks when a plate is heated**
   - *Wrong:* The metal expands inward and fills the hole, so the cavity diameter decreases.
   - *Right:* Isotropic thermal expansion scales every distance uniformly outward like a photographic zoom cavity diameters and inner ring radii **increase**.

2. **Forgetting to convert $\gamma$ or $\beta$ back to $\alpha$**
   - *Wrong:* Using $\frac{\Delta V}{V_0 \Delta T}$ directly as $\alpha$, or using $\alpha$ in place of $\gamma = 3\alpha$ in volume problems.
   - *Right:* Always check whether the question gives or asks for $\alpha$, $\beta = 2\alpha$, or $\gamma = 3\alpha$.

3. **Confusing equal length difference with equal length**
   - *Wrong:* Assuming two rods of different metals must have equal lengths ($L_B = L_S$) to maintain a constant difference at all temperatures.
   - *Right:* To keep $L_B - L_S$ constant, their expansions $\Delta L_B = L_B \alpha_B \Delta T$ and $\Delta L_S = L_S \alpha_S \Delta T$ must be equal, which requires $L_B / L_S = \alpha_S / \alpha_B$.

4. **Using $\Delta L = \alpha L_0 \Delta T$ when $\alpha$ is a function of $x$ or $T$**
   - *Wrong:* Plugging $\alpha(x)$ or $\alpha(T)$ directly into $\alpha L_0 \Delta T$ without integrating.
   - *Right:* Integrate $\int (ax + b)\Delta T \, dx$ when $\alpha$ varies with distance, or $\int \alpha L_0 \, dT$ when $\alpha$ varies with temperature.

---

## Quick Check (Try It Yourself)

**Question 1:** Why would a solid with a perfectly symmetrical potential energy $U(r)$ versus interatomic distance $r$ curve *not* undergo thermal expansion when heated?

<details>
<summary>Show Answer & Explanation</summary>

When temperature increases from $T_1$ to $T_2$, the vibrational energy of the atoms rises from $E_1$ to $E_2$. If the $U(r)$ curve were perfectly symmetrical around the equilibrium spacing, the minimum and maximum separations ($r_{\text{min}}$ and $r_{\text{max}}$) would shift by equal amounts on both sides. Therefore, the average interatomic distance $r_{\text{avg}}$ would remain unchanged, and no thermal expansion would occur.

</details>

**Question 2:** A solid metal cube of volume $1000\text{ cm}^3$ is heated by $50^\circ\text{C}$. If the coefficient of linear expansion of the metal is $\alpha = 1.5 \times 10^{-5}\text{ }^\circ\text{C}^{-1}$, calculate the increase in its volume $\Delta V$.

<details>
<summary>Show Answer & Explanation</summary>

First, find the coefficient of volume expansion:

$$
\gamma = 3\alpha = 3 \times 1.5 \times 10^{-5} = 4.5 \times 10^{-5}\text{ }^\circ\text{C}^{-1}
$$

Now calculate the volume increase:

$$
\Delta V = V_0 \gamma \Delta T = 1000 \times 4.5 \times 10^{-5} \times 50 = 2.25\text{ cm}^3
$$

</details>

**Question 3:** A brass rod ($\alpha_B = 1.9 \times 10^{-5}\text{ }^\circ\text{C}^{-1}$) and a steel rod ($\alpha_S = 1.2 \times 10^{-5}\text{ }^\circ\text{C}^{-1}$) must maintain a constant difference in length of $14\text{ cm}$ at all temperatures, with the steel rod being longer. What should the length of the brass rod be?

<details>
<summary>Show Answer & Explanation</summary>

For the difference in length to remain constant at all temperatures:

$$
\frac{L_B}{L_S} = \frac{\alpha_S}{\alpha_B} = \frac{1.2 \times 10^{-5}}{1.9 \times 10^{-5}} = \frac{12}{19}
$$

Let $L_B = 12k$ and $L_S = 19k$. Given $L_S - L_B = 14\text{ cm}$:

$$
19k - 12k = 14 \implies 7k = 14 \implies k = 2\text{ cm}
$$

Therefore, the length of the brass rod is:

$$
L_B = 12 \times 2 = 24\text{ cm}
$$

</details>

