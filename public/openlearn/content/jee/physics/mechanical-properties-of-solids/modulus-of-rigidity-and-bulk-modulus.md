## Introduction

Imagine pushing sideways on the top cover of a thick paperback book while holding its bottom cover flat against a desk. The book does not stretch longer or shrink smaller instead, its rectangular side tilts into a parallelogram. Now imagine squeezing a sealed rubber ball evenly from every direction underwater: its shape stays spherical, but its total volume shrinks slightly.

These two everyday deformations **twisting or tilting a shape** and **squeezing a volume** are governed by two fundamental elastic constants: the **modulus of rigidity** (also called the **shear modulus**) and the **bulk modulus**. Together with Young's modulus, they describe how solids and fluids resist mechanical deformation within their elastic limit.

**Prerequisites:** Before starting this lesson, you should be comfortable with the basic definitions of **stress** (internal restoring force per unit area, $\text{N m}^{-2}$ or $\text{Pa}$), **strain** (ratio of change in configuration to original configuration, dimensionless), and **Hooke's law** (within the elastic limit, $\text{stress} \propto \text{strain}$).

---

## Modulus of Rigidity (Shear Modulus)

When a force is applied **tangentially** (parallel) to the surface of a solid body while the opposite face is held fixed, the body changes its **shape** without changing its volume. Because fluids (liquids and gases) have no definite shape of their own, they cannot sustain a tangential restoring force and therefore possess no modulus of rigidity.

### Shearing Stress, Shearing Strain, and Modulus of Rigidity

Consider a solid block whose bottom face is fixed on a horizontal surface, and a tangential force $F_{\text{tangential}}$ (or simply $F$) is applied uniformly across its top face of area $A$.

![Diagram of a pure shear unit cell showing lateral displacement and shear angle](assets/shear-strain-unit-cell-svg.webp)
*Figure: A solid block subjected to tangential shear stress deforms by a small shear angle, shifting its top face laterally while its bottom face remains fixed.*

- **Shearing stress** is the tangential restoring force per unit area:

$$
\text{Shearing stress} = \frac{F_{\text{tangential}}}{A}
$$

- **Shearing strain** measures how much the vertical edges tilt. If a face originally perpendicular to the fixed face turns through a small angle $\phi$, and the top face shifts laterally by a distance $x$ relative to the fixed face at height $\ell$, then:

$$
\tan \phi = \frac{x}{\ell}
$$

For small elastic deformations, $\tan \phi \approx \phi$ (when $\phi$ is measured in radians), so:

$$
\text{Shearing strain} = \phi \approx \frac{x}{\ell}
$$

By Hooke's law, within the elastic limit, the ratio of shearing stress to shearing strain is a constant for the material. This constant is called the **modulus of rigidity** (or **shear modulus**), denoted by $\eta$:

$$
\eta = \frac{\text{Shearing stress}}{\text{Shearing strain}} = \frac{F_{\text{tangential}} / A}{\phi} = \frac{F_{\text{tangential}}}{A \phi}
$$

If the rectangular top face has dimensions $b$ and $c$, its area is $A = bc$, giving:

$$
\eta = \frac{F}{bc \phi}
$$

**Important Unit Rule:** The angle of shear $\phi$ must **always be taken in radians** (never in degrees). Since $\phi$ in radians is dimensionless, the SI unit of $\eta$ is the same as stress: $\text{N m}^{-2}$ or $\text{Pa}$. Like all moduli of elasticity, $\eta$ depends only on the nature of the material and is independent of the object's dimensions.

### Example 1: Shearing a Rubber Cube

A rubber cube of side $5\text{ cm}$ has one face fixed, while a tangential force of $1800\text{ N}$ is applied to the opposite face. If the modulus of rigidity for rubber is $\eta = 2.4 \times 10^6\text{ N/m}^2$, find (a) the shearing strain and (b) the lateral displacement of the strained face.

**Idea / Strategy:** Convert the cube's side length to meters to find the area $A$ of the top face, use $\eta = \frac{F}{A\phi}$ to solve for the shearing strain $\phi$ in radians, and then use $x = L\phi$ to find the lateral displacement.

**Step 1: Convert given quantities to SI units.**

- Side length of the cube: $L = 5\text{ cm} = 5 \times 10^{-2}\text{ m}$
- Area of the face: $A = L^2 = (5 \times 10^{-2}\text{ m})^2 = 25 \times 10^{-4}\text{ m}^2$
- Tangential force: $F = 1800\text{ N}$
- Modulus of rigidity: $\eta = 2.4 \times 10^6\text{ N/m}^2$

**Step 2: Calculate the shearing strain $\phi$.**

From $\frac{F}{A} = \eta \phi$:

$$
\phi = \frac{F}{A \eta} = \frac{1800}{25 \times 10^{-4} \times 2.4 \times 10^6}
$$

Simplify the denominator: $25 \times 10^{-4} \times 2.4 \times 10^6 = 25 \times 2.4 \times 10^2 = 6000$.

$$
\phi = \frac{1800}{6000} = \frac{3}{10} = 0.3\text{ rad}
$$

**Step 3: Calculate the lateral displacement $x$.**

Since $\phi = \frac{x}{L}$ for small deformations:

$$
x = L \phi = (5 \times 10^{-2}\text{ m}) \times 0.3 = 1.5 \times 10^{-2}\text{ m} = 1.5\text{ cm}
$$

**Answer:** The shearing strain is $0.3\text{ rad}$ and the lateral displacement is $1.5\text{ cm}$.

---

## Bulk Modulus and Compressibility

Unlike shape elasticity, **volume elasticity** is possessed by **all** states of matter solids, liquids, and gases because the volume of any substance can be altered by applying uniform inward pressure from all sides.

### Volume Stress, Volumetric Strain, and Bulk Modulus

When an object of initial volume $V$ is submerged in a fluid, the fluid presses inward normally on every surface with pressure $p$ (or an excess pressure $\Delta P$). This uniform pressure acts as the **volume stress** (or hydraulic stress):

![Diagram of hydrostatic volume stress acting normally on all faces of a volume element](assets/hydrostatic-stress.webp)
*Figure: Uniform normal pressure acting inward on all sides of a body produces volume stress and volumetric strain without shear.*

$$
\text{Volume stress} = \frac{F}{A} = p
$$

In response, the volume changes by $\Delta V$. The **volumetric strain** (or volume strain) is the fractional change in volume:

$$
\text{Volumetric strain} = \frac{\Delta V}{V}
$$

Within the elastic limit, the **bulk modulus** $B$ is defined as the ratio of volume stress to volumetric strain:

$$
B = \frac{\text{Pressure}}{\text{Volumetric strain}} = \frac{p}{-\Delta V / V} = -\frac{pV}{\Delta V}
$$

**Significance of the Negative Sign:** An increase in pressure ($p > 0$ or $\Delta P > 0$) always causes a **decrease** in volume ($\Delta V < 0$). Including the negative sign ensures that the bulk modulus $B$ is a **positive** quantity.

When a small change in pressure $\Delta P$ produces a volume change $\Delta V$, the bulk modulus is written in difference or differential form:

$$
B = -\frac{\Delta P}{\Delta V / V} = -V \frac{\Delta P}{\Delta V} = -V \frac{dP}{dV}
$$

### Compressibility

How easily can a substance be squeezed? The **compressibility** of a material is defined as the reciprocal of its bulk modulus:

$$
\text{Compressibility} = \frac{1}{B}
$$

A large bulk modulus means low compressibility (hard to squeeze), while a small bulk modulus means high compressibility (easy to squeeze). Its SI unit is $\text{N}^{-1}\text{ m}^2$ or $\text{Pa}^{-1}$.

### Comparing Solids, Liquids, and Gases

Because particles in solids are tightly packed, solids resist volume changes much more strongly than liquids, and liquids resist much more strongly than gases:

$$
B_{\text{solids}} > B_{\text{liquids}} > B_{\text{gases}}
$$

As a general order-of-magnitude comparison:

- $B_{\text{solids}} \approx 50 \, B_{\text{liquids}}$
- $B_{\text{gases}} \approx 10^{-8} \, B_{\text{solids}}$

| State of Matter | Relative Bulk Modulus | Relative Compressibility |
| :--- | :--- | :--- |
| Solids | Highest ($B_{\text{solids}} \approx 50 \, B_{\text{liquids}}$) | Lowest |
| Liquids | Intermediate | Intermediate |
| Gases | Lowest ($B_{\text{gases}} \approx 10^{-8} \, B_{\text{solids}}$) | Highest |

---

## Thermodynamic Bulk Moduli of Gases

For gases, how much the volume shrinks under a given pressure increase depends on whether heat is allowed to flow during compression. In thermodynamics, two ideal processes define two distinct bulk moduli for a gas at pressure $P$:

### Isothermal Bulk Modulus

In an **isothermal process**, temperature stays constant, so $PV = \text{constant}$. Differentiating gives $P\,dV + V\,dP = 0$, or $-V\frac{dP}{dV} = P$. Therefore, the isothermal bulk modulus of a gas equals its pressure:

$$
B_{\text{isothermal}} = P
$$

### Adiabatic Bulk Modulus

In an **adiabatic process**, no heat enters or leaves the gas, so $PV^{\gamma} = \text{constant}$, where $\gamma = \frac{C_p}{C_v}$ is the ratio of specific heats. Differentiating gives $\gamma P V^{\gamma - 1}\,dV + V^{\gamma}\,dP = 0$, or $-V\frac{dP}{dV} = \gamma P$. Therefore, the adiabatic bulk modulus of a gas is:

$$
B_{\text{adiabatic}} = \gamma P \quad \left(\text{where } \gamma = \frac{C_p}{C_v}\right)
$$

Notice that since $\gamma > 1$ for gases, $B_{\text{adiabatic}} > B_{\text{isothermal}}$ a gas is stiffer when compressed rapidly without heat loss.

### Example 2: Compressing a Fluid with a Piston

A fluid of volume $V$ and bulk modulus $B$ is enclosed in a cylinder fitted with a frictionless piston of cross-sectional area $A$ and mass $M$. Find the fractional decrease in volume $\frac{\Delta V}{V}$ caused by the weight of the piston.

**Idea / Strategy:** The weight of the piston ($Mg$) distributes over its area $A$ to create an excess pressure $\Delta P$. Substitute this $\Delta P$ into the bulk modulus definition to solve for the volumetric strain.

**Step 1: Find the excess pressure $\Delta P$ applied by the piston.**

The downward force exerted by the piston is its weight $Mg$, acting over area $A$:

$$
\Delta P = \frac{Mg}{A}
$$

**Step 2: Apply the bulk modulus formula.**

Using the magnitude of the bulk modulus relation $B = \frac{\Delta P}{\Delta V / V}$ (where $\Delta V$ here represents the magnitude of volume decrease):

$$
\frac{\Delta V}{V} = \frac{\Delta P}{B} = \frac{Mg}{AB}
$$

**Answer:** The fractional decrease in volume is $\frac{\Delta V}{V} = \frac{Mg}{AB}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Shearing stress | $\frac{F_{\text{tangential}}}{A}$ | Tangential force per unit area ($\text{N m}^{-2}$ or $\text{Pa}$) |
| Shearing strain | $\phi \approx \frac{x}{\ell}$ | Angle of shear in radians (dimensionless) |
| Modulus of rigidity ($\eta$) | $\eta = \frac{F_{\text{tangential}}}{A\phi} = \frac{F}{bc\phi}$ | Resistance to shape change ($\text{N m}^{-2}$ or $\text{Pa}$) |
| Bulk modulus ($B$) | $B = -\frac{pV}{\Delta V} = -V\frac{dP}{dV}$ | Resistance to volume change ($\text{N m}^{-2}$ or $\text{Pa}$) |
| Compressibility | $\frac{1}{B}$ | Ease of volume compression ($\text{N}^{-1}\text{ m}^2$ or $\text{Pa}^{-1}$) |
| Isothermal bulk modulus (gas) | $B = P$ | Constant-temperature gas compression ($\text{Pa}$) |
| Adiabatic bulk modulus (gas) | $B = \gamma P$ | No-heat-exchange gas compression, $\gamma = \frac{C_p}{C_v}$ ($\text{Pa}$) |

---

## Common Mistakes and JEE Traps

- **Using degrees instead of radians for shear strain:** Plugging $\phi$ in degrees into $\eta = \frac{F}{A\phi}$ gives an answer off by a factor of $\frac{\pi}{180}$. **Right approach:** Always convert the angle of shear $\phi$ to radians first.
- **Using the wrong area in shear stress:** Students sometimes use the side face area instead of the face **parallel** to the tangential force. **Right approach:** In $\eta = \frac{F}{A\phi}$, $A$ is always the area of the surface over which the tangential force $F$ acts (such as $bc$ for the top face).
- **Forgetting the negative sign in bulk modulus:** Dropping the minus sign in $B = -\frac{pV}{\Delta V}$ when $\Delta V$ is negative leads to a negative bulk modulus. **Right approach:** Remember that $\Delta V < 0$ when pressure increases, so the minus sign keeps $B > 0$.
- **Confusing isothermal and adiabatic bulk moduli of gases:** Treating $B = P$ as universal for all gas processes is a common trap. **Right approach:** Use $B = P$ only for isothermal processes and $B = \gamma P$ for adiabatic processes.

---

## Quick Check (Try It Yourself)

1. A solid block of height $L = 10\text{ cm}$ and top face area $A = 0.02\text{ m}^2$ has its bottom fixed. A tangential force of $400\text{ N}$ shifts the top face laterally by $0.2\text{ cm}$. Calculate the shearing strain and the modulus of rigidity of the block.

<details>
<summary>Show Answer & Explanation</summary>

First, find the shearing strain $\phi$:

$$
\phi = \frac{x}{L} = \frac{0.2\text{ cm}}{10\text{ cm}} = 0.02\text{ rad}
$$

Next, calculate the shearing stress:

$$
\text{Shearing stress} = \frac{F}{A} = \frac{400\text{ N}}{0.02\text{ m}^2} = 2.0 \times 10^4\text{ N/m}^2
$$

Finally, compute the modulus of rigidity:

$$
\eta = \frac{\text{Shearing stress}}{\phi} = \frac{2.0 \times 10^4}{0.02} = 1.0 \times 10^6\text{ N/m}^2
$$

</details>

2. A liquid has a bulk modulus $B = 2.0 \times 10^9\text{ Pa}$. Find its compressibility and the fractional decrease in its volume when the pressure is increased by $4.0 \times 10^6\text{ Pa}$.

<details>
<summary>Show Answer & Explanation</summary>

The compressibility is the reciprocal of the bulk modulus:

$$
\text{Compressibility} = \frac{1}{B} = \frac{1}{2.0 \times 10^9\text{ Pa}} = 5.0 \times 10^{-10}\text{ Pa}^{-1}
$$

The fractional decrease in volume is:

$$
-\frac{\Delta V}{V} = \frac{\Delta P}{B} = \frac{4.0 \times 10^6\text{ Pa}}{2.0 \times 10^9\text{ Pa}} = 2.0 \times 10^{-3}
$$

</details>

3. An ideal gas at pressure $P = 1.0 \times 10^5\text{ Pa}$ has $\gamma = \frac{C_p}{C_v} = 1.4$. What are its isothermal bulk modulus and adiabatic bulk modulus?

<details>
<summary>Show Answer & Explanation</summary>

For an isothermal process, the bulk modulus equals the gas pressure:

$$
B_{\text{isothermal}} = P = 1.0 \times 10^5\text{ Pa}
$$

For an adiabatic process, the bulk modulus is $\gamma P$:

$$
B_{\text{adiabatic}} = \gamma P = 1.4 \times 1.0 \times 10^5\text{ Pa} = 1.4 \times 10^5\text{ Pa}
$$

</details>

