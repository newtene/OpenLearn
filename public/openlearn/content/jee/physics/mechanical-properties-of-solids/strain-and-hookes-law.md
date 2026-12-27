## Introduction

Imagine stretching a rubber band, squeezing a sponge ball underwater, or pushing sideways on the top cover of a thick book resting on a table. In each case, you apply an external force that changes the object's length, volume, or shape, and once you let go, the object tries to snap back to its original form.

In physics, a force that changes the size, shape, or both of a body is called a **deforming force**, and the property by which a body tends to regain its original size and shape after the deforming force is removed is called **elasticity**. When a body is deformed, internal restoring forces develop between its molecules like tiny springs connecting neighboring atoms that pull the body back toward equilibrium.

**Prerequisites:** Before starting this lesson, you should be familiar with **stress** (internal restoring force per unit cross-sectional area, $\sigma = F/A$, with SI unit $\text{N m}^{-2}$ or $\text{Pa}$), basic trigonometry ($\tan \phi \approx \phi$ for small angles in radians), and unit conversions (such as $\text{mm}$ and $\text{cm}$ to $\text{m}$).

---

## What Is Strain?

When you stretch a $10\text{ m}$ cable by $1\text{ cm}$, it barely notices; when you stretch a $5\text{ cm}$ rubber band by $1\text{ cm}$, it is stretched significantly. The absolute change in size alone does not tell us how severely a material is deformed we need to compare the change to the original size.

**Strain** ($\varepsilon$) is defined as the ratio of the change in configuration (length, volume, or shape) to the original configuration of the body:

$$
\varepsilon = \frac{\text{change in configuration}}{\text{original configuration}}
$$

Because strain is a ratio of two quantities with the exact same dimensions (such as length divided by length, or volume divided by volume), **strain has no unit and is completely dimensionless**.

```mermaid
flowchart TD
    A[Deforming Force Applied] --> B{What Changes?}
    B -->|Length changes| C[Longitudinal Strain]
    B -->|Volume changes| D[Volume / Hydraulic Strain]
    B -->|Shape changes| E[Shear Strain]
    C --> F[Young's Modulus Y]
    D --> G[Bulk Modulus K or B]
    E --> H[Modulus of Rigidity eta]
```

---

## Three Types of Strain

Depending on how the deforming force acts on a body, strain is classified into three distinct types.

### 1. Longitudinal Strain

When a deforming force acts along the length of a body (such as pulling or compressing a wire or rod), it produces a change in length. **Longitudinal strain** ($\varepsilon_{\ell}$) is defined as the ratio of the change in length ($\Delta L$) to the original length ($L$):

$$
\varepsilon_{\ell} = \frac{\text{change in length}}{\text{original length}} = \frac{\Delta L}{L}
$$

Whether the wire is stretched (tensile) or compressed (compressive), longitudinal strain measures the fractional change in length.

### 2. Volume Strain (Hydraulic Strain)

When a solid object is submerged in a fluid, the fluid presses inward uniformly from all directions, reducing the object's volume from $V$ to $V - \Delta V$. **Volume strain** (also called **hydraulic strain**, $\varepsilon_v$) is defined as the ratio of the change in volume ($\Delta V$) to the original volume ($V$):

![Diagram showing uniform inward normal pressure acting on all faces of a body](assets/hydrostatic-stress.webp)
*Figure: Uniform normal pressure acting inward on all sides produces volume (hydraulic) strain without shear.*

$$
\varepsilon_v = \frac{\Delta V}{V}
$$

In spherical compression, every point on the surface moves inward radially, so the volume decreases by $\Delta V$ while the overall shape remains spherical.

### 3. Shear Strain

When a tangential (parallel) force $F$ is applied to the top face of a block whose bottom face is fixed, the block's layers slide slightly relative to each other without changing its volume. In a 3D cube with a fixed bottom face, the vertical edges tilt forward through an angle $\phi$, and in a 2D side view of height $\ell$, the top edge shifts laterally by a distance $x$.

![2D side view of a block undergoing simple shear deformation by an angle](assets/simple-shear-2d.webp)
*Figure: 2D side view of shear deformation: the top face shifts laterally relative to the fixed base, tilting vertical edges by the shear angle.*

**Shear strain** is defined as the angle $\phi$ (always measured in **radians**) through which a face originally perpendicular to the fixed face is turned:

$$
\tan \phi = \frac{x}{\ell}
$$

For small deformations, $\tan \phi \approx \phi$, which gives:

$$
\phi = \frac{x}{\ell}
$$

---

## Hooke's Law and Modulus of Elasticity

If you hang a small weight from a steel wire, it stretches slightly, and when you remove the weight, it returns to its original length. Keep adding weights, and up to a certain limit, the extension stays proportional to the load.

![Graph illustrating the linear Hooke's law region and deviation beyond the elastic limit](assets/hookes-law-spring.webp)
*Figure: Within the elastic limit, restoring force or stress is proportional to deformation, deviating once the limit is exceeded.*

**Hooke's Law** states that **within the elastic limit, stress is directly proportional to strain**:

$$
\text{stress} \propto \text{strain}
$$

Introducing a proportionality constant gives:

$$
\text{stress} = \text{constant} \times \text{strain}
$$

$$
\frac{\text{stress}}{\text{strain}} = \text{Modulus of Elasticity}
$$

Here, the **elastic limit** is the maximum stress up to which a body regains its original dimensions completely once the external deforming force is removed. (More precisely, on a stress-strain graph, stress is strictly proportional to strain up to the **limit of proportionality**, and the body still returns to its original length up to the **elastic limit**.)

Key properties of the **Modulus of Elasticity**:
- It **depends on the nature of the material** of the body.
- It is **independent of the dimensions** of the body (such as its length, cross-sectional area, or volume).
- Since strain is dimensionless, the modulus of elasticity has the same SI unit as stress: $\text{N m}^{-2}$ or **Pascal** ($\text{Pa}$).

---

## The Three Moduli of Elasticity

Corresponding to the three types of strain, there are three moduli of elasticity. Each measures how strongly a material resists a specific type of deformation.

### 1. Young's Modulus of Elasticity

**Young's modulus** ($Y$) measures a material's resistance to stretching or compressing along a line. It is defined as the ratio of normal (longitudinal) stress to longitudinal strain:

![Diagram of a bar of length L0 and cross-sectional area A stretched by force F](assets/youngs-modulus-variables.webp)
*Figure: Longitudinal stress (F/A) and longitudinal strain (Delta L / L0) combine to define Young's modulus as a material-intrinsic property.*

$$
Y = \frac{\text{Longitudinal stress}}{\text{Longitudinal strain}} = \frac{F / A}{\Delta L / L} = \frac{F L}{A \Delta L}
$$

where $F$ is the normal force applied, $A$ is the cross-sectional area, $L$ is the original length, and $\Delta L$ is the change in length.

### 2. Bulk Modulus of Elasticity

**Bulk modulus** ($K$ or $B$) measures a material's resistance to uniform compression from all sides. It is defined as the ratio of volume stress (the applied pressure $p$ or change in pressure $\Delta P$) to volume strain:

$$
B = \frac{p}{-\Delta V / V} = -\frac{p V}{\Delta V}
$$

When written in terms of a pressure change $\Delta P$, it is:

$$
B = -\frac{V \, \Delta P}{\Delta V}
$$

The negative sign indicates that an increase in pressure causes a decrease in volume. Solids are much harder to compress than liquids or gases, so $B_{\text{solids}} > B_{\text{liquids}} > B_{\text{gases}}$. The reciprocal of bulk modulus ($1/B$) is called **compressibility** (SI unit: $\text{N}^{-1}\text{ m}^2$ or $\text{Pa}^{-1}$).

### 3. Modulus of Rigidity (Shear Modulus)

**Modulus of rigidity** (also called **shear modulus**, $\eta$) measures a material's resistance to a change in shape under a tangential force. Within the elastic limit, it is defined as the ratio of shearing stress to shearing strain:

$$
\eta = \frac{\text{shearing stress}}{\text{shearing strain}} = \frac{F_{\text{tangential}} / A}{\phi} = \frac{F_{\text{tangential}}}{A \phi}
$$

Remember that the angle of shear $\phi$ must always be substituted in **radians**.

---

## Progressive Worked Examples

### Example 1: Longitudinal Strain and Stress in a Steel Wire

A steel wire of length $4.0\text{ m}$ and cross-sectional area $2.0\text{ mm}^2$ is stretched by $2.00\text{ mm}$. Given Young's modulus of steel $Y = 2.0 \times 10^{11}\text{ N m}^{-2}$, find the longitudinal strain and the tensile stress in the wire.

**Idea / Strategy:** Convert the extension to meters, compute the longitudinal strain using $\Delta L / L$, and then use Hooke's law ($\text{stress} = Y \times \text{strain}$) to find the stress.

**Step 1: Convert units and find longitudinal strain.**

$$
\Delta L = 2.00\text{ mm} = 2.0 \times 10^{-3}\text{ m}, \quad L = 4.0\text{ m}
$$

$$
\varepsilon_{\ell} = \frac{\Delta L}{L} = \frac{2.0 \times 10^{-3}\text{ m}}{4.0\text{ m}} = 5.0 \times 10^{-4}
$$

**Step 2: Apply Hooke's Law for Young's modulus.**

$$
\text{Stress} = Y \times \varepsilon_{\ell} = (2.0 \times 10^{11}\text{ N m}^{-2}) \times (5.0 \times 10^{-4}) = 1.0 \times 10^{8}\text{ N m}^{-2}
$$

**Answer:** The longitudinal strain is $5.0 \times 10^{-4}$ (dimensionless) and the tensile stress is $1.0 \times 10^{8}\text{ N m}^{-2}$.

---

### Example 2: Shear Strain and Lateral Displacement of a Rubber Cube

A rubber cube of side $5\text{ cm}$ has its bottom face fixed while a tangential force of $1800\text{ N}$ is applied to the opposite face. If the modulus of rigidity for rubber is $\eta = 2.4 \times 10^{6}\text{ N m}^{-2}$, find the shearing strain and the lateral displacement of the strained face.

**Idea / Strategy:** Use the modulus of rigidity formula $\eta = \frac{F}{A \phi}$ to solve for the shear strain $\phi$ in radians, then use $\phi = \frac{x}{\ell}$ to find the lateral displacement $x$.

**Step 1: Calculate the area of the face.**

$$
\ell = 5\text{ cm} = 5 \times 10^{-2}\text{ m}
$$

$$
A = \ell^2 = (5 \times 10^{-2}\text{ m})^2 = 25 \times 10^{-4}\text{ m}^2
$$

**Step 2: Find the shearing strain $\phi$.**

$$
\phi = \frac{F}{A \eta} = \frac{1800}{(25 \times 10^{-4}) \times (2.4 \times 10^{6})} = \frac{1800}{6000} = 0.3\text{ rad}
$$

**Step 3: Find the lateral displacement $x$.**

$$
\frac{x}{\ell} = \phi \implies x = \phi \ell = 0.3 \times (5 \times 10^{-2}\text{ m}) = 1.5 \times 10^{-2}\text{ m} = 1.5\text{ cm}
$$

**Answer:** The shearing strain is $0.3\text{ rad}$ and the lateral displacement is $1.5\text{ cm}$.

---

### Example 3: Hydraulic Compression Under a Piston

A solid sphere of volume $V$ and bulk modulus $B$ is placed inside a fluid-filled cylinder fitted with a frictionless piston of cross-sectional area $A$ and mass $M$. Find the volume strain $\frac{\Delta V}{V}$ produced in the sphere due to the weight of the piston.

**Idea / Strategy:** The weight of the piston creates an extra fluid pressure $\Delta P = \frac{Mg}{A}$ on all sides of the sphere. Relate this pressure increase to the volume strain using the definition of bulk modulus.

**Step 1: Find the extra pressure applied by the piston.**

$$
\Delta P = \frac{\text{Force}}{\text{Area}} = \frac{Mg}{A}
$$

**Step 2: Apply the bulk modulus relation.**

$$
B = \frac{\Delta P}{\Delta V / V}
$$

Rearranging for the magnitude of volume strain:

$$
\frac{\Delta V}{V} = \frac{\Delta P}{B} = \frac{Mg}{A B}
$$

**Answer:** The volume strain produced in the sphere is $\frac{Mg}{A B}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Strain | $\varepsilon = \frac{\text{change in configuration}}{\text{original configuration}}$ | Fractional deformation; dimensionless (no unit) |
| Longitudinal Strain | $\varepsilon_{\ell} = \frac{\Delta L}{L}$ | Fractional change in length; dimensionless |
| Volume (Hydraulic) Strain | $\varepsilon_v = \frac{\Delta V}{V}$ | Fractional change in volume; dimensionless |
| Shear Strain | $\phi \approx \tan \phi = \frac{x}{\ell}$ | Angular deformation in radians ($\text{rad}$) |
| Hooke's Law | $\frac{\text{stress}}{\text{strain}} = \text{Modulus of Elasticity}$ | Valid within elastic limit; $\text{N m}^{-2}$ or $\text{Pa}$ |
| Young's Modulus | $Y = \frac{F L}{A \Delta L}$ | Resistance to length change; $\text{N m}^{-2}$ or $\text{Pa}$ |
| Bulk Modulus | $B = -\frac{p V}{\Delta V} = -\frac{V \, \Delta P}{\Delta V}$ | Resistance to volume change; $\text{N m}^{-2}$ or $\text{Pa}$ |
| Modulus of Rigidity | $\eta = \frac{F_{\text{tangential}}}{A \phi}$ | Resistance to shape change; $\text{N m}^{-2}$ or $\text{Pa}$ |

---

## Common Mistakes and JEE Traps

| Trap / Wrong Thinking | Correct Physics |
| :--- | :--- |
| **Thinking modulus of elasticity depends on wire length or thickness.** Students often think doubling the length of a wire halves its Young's modulus. | **Modulus of elasticity is a material property.** $Y$, $B$, and $\eta$ depend only on the nature of the material and are independent of the object's dimensions. |
| **Plugging shear angle $\phi$ in degrees into $\eta = \frac{F}{A \phi}$.** | **Always use radians for $\phi$.** The approximation $\tan \phi \approx \phi = \frac{x}{\ell}$ is valid only when $\phi$ is measured in radians. |
| **Assuming Hooke's law holds all the way to the breaking point.** | **Hooke's law applies only within the elastic limit** (strictly up to the limit of proportionality). Beyond the elastic limit, the material undergoes permanent plastic deformation. |
| **Assigning units like $\text{m}$ or $\text{Pa}$ to strain.** | **Strain is dimensionless and unitless** because it is a ratio of two quantities with identical units. |

---

## Quick Check (Try It Yourself)

**Question 1:** A metal rod of original length $2.5\text{ m}$ stretches by $1.25\text{ mm}$ when pulled by a tensile force. What is the longitudinal strain in the rod?

<details>
<summary>Show Answer & Explanation</summary>

Convert the extension to meters: $\Delta L = 1.25\text{ mm} = 1.25 \times 10^{-3}\text{ m}$.

$$
\varepsilon_{\ell} = \frac{\Delta L}{L} = \frac{1.25 \times 10^{-3}\text{ m}}{2.5\text{ m}} = 5.0 \times 10^{-4}
$$

The longitudinal strain is $5.0 \times 10^{-4}$ (dimensionless).

</details>

**Question 2:** Two wires $A$ and $B$ are made of the same steel. Wire $A$ has length $L$ and radius $r$, while wire $B$ has length $2L$ and radius $2r$. How do their Young's moduli $Y_A$ and $Y_B$ compare?

<details>
<summary>Show Answer & Explanation</summary>

$Y_A = Y_B$.

Young's modulus depends only on the nature of the material and is completely independent of the dimensions (length and radius) of the wire. Since both wires are made of steel, their Young's moduli are identical.

</details>

**Question 3:** A cube of height $10\text{ cm}$ has its bottom face fixed. A tangential force shifts the top face laterally by $0.5\text{ mm}$. Calculate the shear strain in radians.

<details>
<summary>Show Answer & Explanation</summary>

Convert both lengths to meters: $x = 0.5\text{ mm} = 5.0 \times 10^{-4}\text{ m}$ and $\ell = 10\text{ cm} = 0.10\text{ m}$.

$$
\phi \approx \frac{x}{\ell} = \frac{5.0 \times 10^{-4}\text{ m}}{0.10\text{ m}} = 5.0 \times 10^{-3}\text{ rad}
$$

The shear strain is $5.0 \times 10^{-3}\text{ rad}$.

</details>

