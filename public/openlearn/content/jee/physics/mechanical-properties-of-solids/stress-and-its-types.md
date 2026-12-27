## Introduction

Imagine pulling on both ends of a rubber band or pressing down on a metal spring. Even though you are applying an external push or pull, the object pushes back against your hands and tries to snap back to its original size and shape once you let go. Understanding how materials resist deformation and when they might stretch, twist, or break is the foundation of **elasticity** and structural engineering, from designing bridges that carry heavy traffic to predicting how tall a mountain can grow before the rock at its base begins to flow.

In everyday life, you can think of a solid as a three-dimensional grid of atoms connected by tiny springs. When no external force acts on the solid, every atom sits peacefully in its equilibrium position. The moment an external **deforming force** pushes or pulls the solid, the atoms shift closer together or farther apart, stretching or compressing those microscopic springs. Immediately, internal **restoring forces** arise inside the material to pull the atoms back to equilibrium.

Before diving into stress, you should be comfortable with:
- Basic **force** (in newtons, $\text{N}$) and **area** (in $\text{m}^2$).
- Resolving a force vector into perpendicular ($\sin\theta$) and parallel ($\cos\theta$) components.

---

## What Is Stress?

When you apply an external force to deform a solid, the material resists from within. At equilibrium, the magnitude of this **internal restoring force** ($F_{\text{internal}}$) equals the applied **external deforming force** ($F_{\text{external}}$). However, the same force spread over a thick steel pillar produces a much gentler internal effect than the same force concentrated on a thin wire. To capture how intensely the material is being stressed at any cross-section, we divide the restoring force by the area over which it acts.

**Stress** is defined as the internal restoring force acting per unit area of cross-section of the deformed body:

$$
\text{Stress} = \frac{\text{Internal restoring force}}{\text{Area of cross-section}} = \frac{F_{\text{internal}}}{A} = \frac{F_{\text{external}}}{A}
$$

### Tensor Nature, SI Unit, and Dimensions

Unlike mass (a scalar) or velocity (a vector), stress cannot be described by a single magnitude and a single direction. Because **stress depends on the direction of the force as well as the direction (orientation) of the area of application**, it is a **tensor** quantity.

- **SI Unit:** $\text{N m}^{-2}$ (also written as $\text{N/m}^2$ or pascal, $\text{Pa}$).
- **Dimensions:** Since force has dimensions $[M^1 L^1 T^{-2}]$ and area has dimensions $[L^2]$, the dimensional formula of stress is:

$$
[\text{Stress}] = \frac{[M^1 L^1 T^{-2}]}{[L^2]} = [M^1 L^{-1} T^{-2}]
$$

---

## Types of Stress

Depending on how the deforming force is directed relative to the surface of the body, stress is classified into three main types:

```mermaid
flowchart TD
    S["Stress (F / A)"] --> L["(a) Longitudinal Stress<br/>(Force normal to surface)"]
    S --> T["(b) Tangential / Shear Stress<br/>(Force parallel to surface)"]
    S --> V["(c) Volume / Bulk / Hydraulic Stress<br/>(Uniform fluid pressure on all sides)"]
    L --> Ten["(i) Tensile Stress<br/>(Increase in length)"]
    L --> Com["(ii) Compressive Stress<br/>(Decrease in length)"]
```

### (a) Longitudinal Stress

When the applied force and hence the internal restoring stress is **normal (perpendicular) to the surface** of the body, it is called **longitudinal stress** (or normal stress). Because the force acts along the length of a rod or cylinder of cross-sectional area $A$, we write:

![Diagram showing normal tensile stress acting perpendicular to the cross-section of an axially loaded bar.](assets/longitudinal-stress.webp)
*Figure: Longitudinal (normal) stress acting perpendicular to the cross-sectional area of a bar under axial load.*

$$
\sigma = \frac{F}{A}
$$

Here, the restoring force is proportional to the cross-sectional area ($F \propto A$). Longitudinal stress comes in two forms:

- **(i) Tensile Stress:** The longitudinal stress produced due to an **increase in length** of a body. For example, consider a cylinder of original length $\ell$ fixed to a rigid wall at one end and pulled outward by a force $F$ at the other end. Its length increases by $\Delta \ell$, while the internal restoring force pulls inward to resist the stretching.
- **(ii) Compressive Stress:** The longitudinal stress produced due to a **decrease in length** of a body. For example, if a cylinder of length $\ell$ rests on a flat surface and a force $F$ pushes downward on its top face, its length decreases by $\Delta \ell$, while the internal restoring force pushes outward to resist the squashing.

### (b) Tangential Stress or Shear Stress

What if you push *sideways* along the top cover of a thick book resting on a table? The book does not get longer or shorter instead, its rectangular cross-section tilts into a parallelogram.

![Diagram showing opposing tangential forces acting parallel to the faces of a block causing shear deformation.](assets/shear-stress.webp)
*Figure: Tangential (shear) stress caused by parallel forces acting along opposite faces of a solid block.*

When the applied external force is **tangential or parallel to the surface** of a body, the stress developed is called **tangential stress** or **shear stress**. Due to shear stress, the **shape** of the body changes or it gets **twisted**.

Consider a cube $ABCD$ of side $L$ resting on a surface, where opposing tangential forces $F$ act parallel to the top face and bottom face, each of area $\text{Area}$:

$$
\text{Shear stress} = \frac{F}{\text{Area}}
$$

### (c) Volume, Bulk, or Hydraulic Stress

Now imagine submerging a solid sphere of volume $V$ deep underwater. The surrounding fluid does not pull or twist the sphere in just one direction; instead, it presses **inward normally on all sides** of the object. If the fluid pressure is $P$, then on any small surface patch of area $A_i$, the fluid exerts an inward normal force $F = P A_i$. As a result, the solid is compressed uniformly from all directions, and its volume decreases to $V - \Delta V$.

![Diagram showing uniform inward normal pressure acting on all faces of a submerged body.](assets/hydrostatic-stress.webp)
*Figure: Volume (hydraulic) stress acting normally inward on all surfaces of a submerged object.*

This uniform fluid pressure $P$ acting per unit surface area is the **volume stress** (also called **bulk stress** or **hydraulic stress**):

$$
\text{Volume stress} = \text{Pressure} = \frac{F}{A} = P
$$

Like the other types of stress, volume stress has the SI unit $\text{N/m}^2$ or $\text{Pa}$.

---

## Worked Examples

### Example 1: Inclined Force on a Fixed Block

A fixed rectangular block has dimensions $5\text{ m} \times 2\text{ m} \times 1\text{ m}$ (length $5\text{ m}$, width $2\text{ m}$, height $1\text{ m}$). A force of $100\text{ N}$ is uniformly applied on the upper surface at an angle of $30^\circ$ to the horizontal upper face. Find the longitudinal stress and tangential stress on the block.

**Idea / Strategy:** Resolve the $100\text{ N}$ force into two components relative to the upper surface: one perpendicular (normal) to the surface for longitudinal stress, and one parallel (tangential) to the surface for tangential stress. Then divide each component by the area of the upper surface.

1. **Find the area of the upper surface:**
   The upper face has length $5\text{ m}$ and width $2\text{ m}$, so:

$$
A = 5\text{ m} \times 2\text{ m} = 10\text{ m}^2
$$

2. **Calculate the longitudinal (normal) stress ($\sigma_1$):**
   The component of the $100\text{ N}$ force perpendicular to the upper surface is $100 \sin 30^\circ$. Dividing by the area $A$:

$$
\sigma_1 = \frac{100 \sin 30^\circ}{5 \times 2} = \frac{100 \times \frac{1}{2}}{10} = 5\text{ N/m}^2
$$

3. **Calculate the tangential (shear) stress ($\sigma_2$):**
   The component of the $100\text{ N}$ force parallel to the upper surface is $100 \cos 30^\circ$. Dividing by the area $A$:

$$
\sigma_2 = \frac{100 \cos 30^\circ}{5 \times 2} = \frac{100 \times \frac{\sqrt{3}}{2}}{10} = 5\sqrt{3}\text{ N/m}^2
$$

Thus, the longitudinal stress is $5\text{ N/m}^2$ and the tangential stress is $5\sqrt{3}\text{ N/m}^2$.

### Example 2: Stress on an Oblique Plane Inside a Tensile Bar

A uniform bar of cross-sectional area $A$ is pulled along its axis by a tensile force $F$. Consider an imaginary oblique plane inside the bar of area $A'$ inclined at an angle $\theta$ to the axis of the bar. Find the longitudinal stress and shear stress acting on the plane $A'$.

**Idea / Strategy:** First relate the oblique area $A'$ to the cross-sectional area $A$ using trigonometry. Next, resolve the axial force $F$ into components perpendicular ($F_{\perp}$) and tangential ($F_t$) to the plane $A'$, and divide by $A'$.

1. **Relate the oblique area $A'$ to the cross-sectional area $A$:**
   From the geometry of the bar, the projection of the oblique plane $A'$ onto the cross-section perpendicular to the axis gives:

$$
\sin\theta = \frac{A}{A'} \implies A' = \frac{A}{\sin\theta}
$$

2. **Resolve the tensile force $F$ relative to the oblique plane:**
   - Force normal (perpendicular) to $A'$: $F_{\perp} = F \sin\theta$
   - Force tangential (parallel) to $A'$: $F_t = F \cos\theta$

3. **Calculate the longitudinal stress on $A'$:**

$$
\text{Longitudinal stress} = \frac{F_{\perp}}{A'} = \frac{F \sin\theta}{A / \sin\theta} = \frac{F \sin^2\theta}{A}
$$

4. **Calculate the shear stress on $A'$:**
   Using the trigonometric identity $\sin(2\theta) = 2\sin\theta\cos\theta$:

$$
\text{Shear stress} = \frac{F_t}{A'} = \frac{F \cos\theta}{A / \sin\theta} = \frac{F \sin\theta \cos\theta}{A} = \frac{F \sin(2\theta)}{2A}
$$

Notice that even though the external pull $F$ is purely axial, an internal tilted plane experiences **both** longitudinal stress and shear stress!

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| General Stress | $\text{Stress} = \frac{F_{\text{internal}}}{A} = \frac{F_{\text{external}}}{A}$ | Tensor; SI unit $\text{N m}^{-2}$ ($\text{Pa}$); Dimensions $[M^1 L^{-1} T^{-2}]$ |
| Longitudinal Stress | $\sigma = \frac{F_{\perp}}{A}$ | Normal to surface; tensile (length increases) or compressive (length decreases) |
| Tangential (Shear) Stress | $\tau = \frac{F_{\parallel}}{\text{Area}}$ | Parallel to surface; changes shape or twists the body |
| Volume (Hydraulic) Stress | $P = \frac{F}{A}$ | Uniform inward fluid pressure on all sides; $\text{N m}^{-2}$ or $\text{Pa}$ |
| Stress on Oblique Plane (at angle $\theta$ to axis) | $\sigma = \frac{F \sin^2\theta}{A}$, $\tau = \frac{F \sin(2\theta)}{2A}$ | Normal and shear stress on plane of area $A' = \frac{A}{\sin\theta}$ |

---

## Common Mistakes and JEE Traps

1. **Treating Stress as a Vector (or Scalar):**
   - *Wrong:* Assuming stress is a vector because force is a vector.
   - *Right:* Stress depends on both the direction of the force and the orientation of the surface area, making it a **tensor**.

2. **Using the Wrong Area in Inclined-Plane Problems:**
   - *Wrong:* Dividing $F_{\perp}$ or $F_t$ by the bar's perpendicular cross-sectional area $A$ when asked for stress on an oblique plane $A'$.
   - *Right:* Always divide by the **actual area of the plane** on which the stress acts, $A' = \frac{A}{\sin\theta}$, which introduces an extra $\sin\theta$ factor.

3. **Mixing Up $\sin\theta$ and $\cos\theta$ for Force Components:**
   - *Wrong:* Automatically writing $F \cos\theta$ for normal stress and $F \sin\theta$ for shear stress without checking where $\theta$ is measured.
   - *Right:* Always check the diagram: when $\theta$ is the angle between the force (or bar axis) and the surface/plane, $F_{\perp} = F\sin\theta$ and $F_{\parallel} = F\cos\theta$.

---

## Quick Check (Try It Yourself)

1. A steel rod of cross-sectional area $2 \times 10^{-4}\text{ m}^2$ is pulled along its length by a force of $400\text{ N}$. Calculate the tensile stress developed in the rod.

<details>
<summary>Show Answer & Explanation</summary>

Since the force acts normal to the cross-section and stretches the rod, the tensile stress is:

$$
\sigma = \frac{F}{A} = \frac{400\text{ N}}{2 \times 10^{-4}\text{ m}^2} = 2 \times 10^6\text{ N m}^{-2}
$$

</details>

2. A bar of cross-sectional area $A$ is under an axial tensile force $F$. At what angle $\theta$ (measured between the oblique plane and the bar's axis) is the shear stress on the oblique plane maximum, and what is its maximum value?

<details>
<summary>Show Answer & Explanation</summary>

From Example 2, the shear stress on an oblique plane at angle $\theta$ to the axis is:

$$
\tau = \frac{F \sin(2\theta)}{2A}
$$

The function $\sin(2\theta)$ reaches its maximum value of $1$ when $2\theta = 90^\circ$, which gives $\theta = 45^\circ$. Substituting $\sin(2\theta) = 1$, the maximum shear stress is:

$$
\tau_{\max} = \frac{F}{2A}
$$

</details>

3. A force of $200\text{ N}$ is applied uniformly on the top face (area $4\text{ m}^2$) of a fixed block at an angle of $60^\circ$ to the top surface. Find the longitudinal stress and tangential stress.

<details>
<summary>Show Answer & Explanation</summary>

Resolve the $200\text{ N}$ force relative to the top surface of area $A = 4\text{ m}^2$:

- Normal component: $F_{\perp} = 200 \sin 60^\circ = 200 \times \frac{\sqrt{3}}{2} = 100\sqrt{3}\text{ N}$

$$
\sigma_{\text{longitudinal}} = \frac{100\sqrt{3}}{4} = 25\sqrt{3}\text{ N m}^{-2}
$$

- Tangential component: $F_{\parallel} = 200 \cos 60^\circ = 200 \times \frac{1}{2} = 100\text{ N}$

$$
\sigma_{\text{tangential}} = \frac{100}{4} = 25\text{ N m}^{-2}
$$

</details>

