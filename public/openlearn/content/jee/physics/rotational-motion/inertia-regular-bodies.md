## Introduction

Imagine trying to spin a heavy bicycle wheel versus spinning a solid wooden disc of the exact same mass and radius. Even though both weigh the same on a scale, the bicycle wheel feels noticeably harder to start spinning and harder to stop. Why? Because in the wheel, almost all the mass sits far out along the rim, whereas in the disc, the mass is spread evenly all the way to the center.

In rotational motion, **Moment of Inertia ($I$)** plays the exact same role that mass plays in linear motion: it measures how strongly a rigid body resists changes in its angular velocity. Unlike mass, however, moment of inertia is not an intrinsic constant of an object alone it depends on the **axis of rotation**, the **shape** of the body, its **size**, and the **density distribution** of its material. **Radius of Gyration ($K$)** complements this idea by telling us the single effective distance from the axis where you could concentrate the entire mass of the body without changing its moment of inertia.

### Prerequisites

Before diving into the formulas for regular bodies, you should be comfortable with:
- The basic definition of moment of inertia for a point mass ($I = mr^2$) and continuous bodies ($I = \int r^2 \, dm$).
- The **Parallel Axis Theorem**: $I = I_{\text{CM}} + Md^2$ (valid for both 2D and 3D bodies).
- The **Perpendicular Axis Theorem**: $I_z = I_x + I_y$ (valid only for 2D planar laminar bodies).

![Diagram illustrating the parallel axis theorem with center of mass axis and parallel shifted axis](assets/parallel-axis-theorem-svg.webp)
*Figure: Parallel Axis Theorem: shifting the rotation axis by perpendicular distance d from the center-of-mass axis.*

---

## Understanding Moment of Inertia and Radius of Gyration

When a rigid body rotates about a fixed axis, every particle in the body moves in a circle around that axis with the same angular speed $\omega$. A particle of mass $m_i$ at a perpendicular distance $r_i$ from the axis has linear speed $v_i = \omega r_i$, so the total rotational kinetic energy is:

$$
K_{\text{rot}} = \frac{1}{2} I \omega^2 \quad \text{where} \quad I = \sum m_i r_i^2
$$

For continuous bodies, the sum becomes an integral over all mass elements $dm$ at perpendicular distance $r$ from the axis:

$$
I = \int r^2 \, dm
$$

### What Is the Radius of Gyration ($K$)?

Suppose you want to replace a complex rigid body of mass $M$ with a single point mass $M$ placed at a distance $K$ from the rotation axis such that it has the exact same moment of inertia $I$. That effective radial distance $K$ is called the **radius of gyration**:

$$
I = M K^2 \implies K = \sqrt{\frac{I}{M}}
$$

The radius of gyration is a scalar quantity with dimensions of length (SI unit: $\text{m}$). It has no meaning unless the axis of rotation is specified. Crucially:
- $K$ **depends on** the axis of rotation and the distribution of mass around that axis.
- $K$ **does not depend on** the total mass $M$ of a uniform body or on angular quantities like $\theta$ or $\omega$.
- For **symmetrical separation** (removing a symmetric sector from a uniform disc) or **symmetrical attachment** (stacking an identical disc coaxially), $K$ remains unchanged because $I$ and $M$ scale by the same factor. For **unsymmetrical** separation or attachment, $K$ changes.

---

## Step-by-Step Derivations of Key Regular Bodies

Before looking at the master reference table, let us see how the core formulas are built from integration and the two axis theorems.

### Thin Uniform Rod

Consider a thin uniform rod of mass $M$ and length $L$. If an axis passes through its center of mass (CM) and makes an angle $\theta$ with the rod, take a small element of length $dx$ at distance $x$ from the center. Its mass is $dm = \frac{M}{L} dx$, and its perpendicular distance from the axis is $r = x \sin\theta$. Integrating from $-L/2$ to $+L/2$:

![Thin uniform rod rotating about an axis perpendicular to its length through one end](assets/rod-hinged-end-svg.webp)
*Figure: Thin uniform rod rotating about an axis perpendicular to its length and passing through one end.*

$$
I = \int_{-L/2}^{L/2} \frac{M}{L} (x \sin\theta)^2 \, dx = \frac{M L^2}{12} \sin^2\theta
$$

- When the axis is **perpendicular to the rod through the CM** ($\theta = 90^\circ$):

$$
I_{\text{CM}} = \frac{ML^2}{12}, \qquad K = \frac{L}{\sqrt{12}}
$$

- When the axis is **perpendicular to the rod through one end** (using the Parallel Axis Theorem with $d = L/2$):

$$
I_{\text{end}} = \frac{ML^2}{12} + M\left(\frac{L}{2}\right)^2 = \frac{ML^2}{3}, \qquad K = \frac{L}{\sqrt{3}}
$$

### Circular Ring and Circular Disc

For a **circular ring** of mass $M$ and radius $R$, every mass element lies at the exact same distance $R$ from the central perpendicular axis, so $I_z = MR^2$. By symmetry, any two perpendicular diameters have equal moment of inertia ($I_x = I_y$). Applying the Perpendicular Axis Theorem ($I_z = I_x + I_y$) gives $I_{\text{diam}} = \frac{1}{2}MR^2$.

![Uniform circular disc rotating about its central perpendicular axis](assets/moment-of-inertia-disc-svg.webp)
*Figure: Uniform circular disc of mass M and radius R rotating about the central axis perpendicular to its plane.*

For a **uniform circular disc** of mass $M$ and radius $R$, we slice the disc into concentric elemental rings of radius $r$ and thickness $dr$. The mass of each elemental ring is $dm = \frac{M}{\pi R^2} (2\pi r \, dr)$. Integrating $dI = r^2 \, dm$ from $0$ to $R$:

$$
I_z = \int_0^R \frac{2M}{R^2} r^3 \, dr = \frac{1}{2}MR^2
$$

Applying the Perpendicular Axis Theorem ($I_z = I_x + I_y$ with $I_x = I_y$) gives the moment of inertia about any diameter:

$$
I_{\text{diam}} = \frac{1}{4}MR^2
$$

Tangential axes for both the ring and the disc follow directly from the Parallel Axis Theorem with $d = R$. Notice also that moving mass parallel to the axis of rotation does not change $I$, so a **solid cylinder** about its geometrical axis behaves like a stack of discs ($I = \frac{1}{2}MR^2$), and a **hollow cylinder** about its geometrical axis behaves like a stack of rings ($I = MR^2$), independent of its length $L$.

### Hollow Sphere and Solid Sphere

For a **hollow spherical shell** of mass $M$ and radius $R$ rotating about a diameter, we slice the sphere into thin circular rings at latitude $\theta$ with radius $r = R\cos\theta$ and width $R\,d\theta$. Each ring has mass $dm = \frac{M}{4\pi R^2} \cdot 2\pi(R\cos\theta) R\,d\theta = \frac{M}{2}\cos\theta \, d\theta$ and $dI = dm (R\cos\theta)^2$. Integrating from $\theta = -\pi/2$ to $+\pi/2$:

$$
I_{\text{hollow, diam}} = \frac{MR^2}{2} \int_{-\pi/2}^{\pi/2} \cos^3\theta \, d\theta = \frac{2}{3}MR^2
$$

For a **solid sphere** of mass $M$ and radius $R$, integrating concentric spherical shells yields:

$$
I_{\text{solid, diam}} = \frac{2}{5}MR^2
$$

Applying the Parallel Axis Theorem ($d = R$) gives the tangential moments of inertia: $\frac{5}{3}MR^2$ for the hollow sphere and $\frac{7}{5}MR^2$ for the solid sphere.

### Rectangular Plate and Square Plate

For a **uniform rectangular plate** of mass $M$, length $a$, and breadth $b$:
- Each thin strip parallel to side $a$ acts like a rod of length $a$ rotating about its center, giving $I_a = \frac{Ma^2}{12}$ (axis through CM, in the plane, perpendicular to side $a$).
- Similarly, for an axis in the plane through the CM perpendicular to side $b$, $I_b = \frac{Mb^2}{12}$.
- By the Perpendicular Axis Theorem, for an axis through the CM **perpendicular to the plane** of the plate:

$$
I_{\text{CM}, \perp} = \frac{M(a^2 + b^2)}{12}
$$

- For an axis **passing along edge $b$** in the plane of the plate, each strip of length $a$ rotates about its end, giving $I_{\text{edge}} = \frac{Ma^2}{3}$.

For a **square plate** of side $a$ ($b = a$), $I_{\text{CM}, \perp} = \frac{Ma^2}{6}$. By symmetry and the Perpendicular Axis Theorem, **every axis lying in the plane of the square plate and passing through its center of mass** (whether parallel to a side, along a diagonal, or at any angle) has the exact same moment of inertia:

$$
I_{\text{in-plane, CM}} = \frac{Ma^2}{12}
$$

---

## Comprehensive Reference Table of Regular Rigid Bodies

Use this master table to look up the Moment of Inertia ($I$) and Radius of Gyration ($K$) for all standard regular bodies and axis positions.

![Diagrams of five basic regular bodies showing their moments of inertia and rotation axes](assets/moments-of-inertia-shapes.webp)
*Figure: Standard moments of inertia for basic regular bodies including a hoop, disc/cylinder, rectangular plate, thin rod, and sphere.*

| Shape of the Body | Position of the Axis of Rotation | Moment of Inertia ($I$) | Radius of Gyration ($K$) |
| :--- | :--- | :--- | :--- |
| **Circular Ring** (mass $M$, radius $R$) | (a) Perpendicular to plane, passing through CM | $MR^2$ | $R$ |
| **Circular Ring** | (b) About a diametric axis | $\frac{1}{2}MR^2$ | $\frac{R}{\sqrt{2}}$ |
| **Circular Ring** | (c) Tangential to rim, perpendicular to plane | $2MR^2$ | $\sqrt{2}\,R$ |
| **Circular Ring** | (d) Tangential to rim, lying in the plane | $\frac{3}{2}MR^2$ | $\sqrt{\frac{3}{2}}\,R$ |
| **Circular Disc** (mass $M$, radius $R$) | (a) Perpendicular to plane, passing through CM | $\frac{1}{2}MR^2$ | $\frac{R}{\sqrt{2}}$ |
| **Circular Disc** | (b) About a diametric axis | $\frac{1}{4}MR^2$ | $\frac{R}{2}$ |
| **Circular Disc** | (c) Tangential to rim, lying in the plane | $\frac{5}{4}MR^2$ | $\frac{\sqrt{5}}{2}\,R$ |
| **Circular Disc** | (d) Tangential to rim, perpendicular to plane | $\frac{3}{2}MR^2$ | $\sqrt{\frac{3}{2}}\,R$ |
| **Annular Disc** (inner $R_1$, outer $R_2$) | (a) Perpendicular to plane, passing through CM | $\frac{M}{2}(R_1^2 + R_2^2)$ | $\sqrt{\frac{R_1^2 + R_2^2}{2}}$ |
| **Annular Disc** | (b) About a diametric axis | $\frac{M}{4}(R_1^2 + R_2^2)$ | $\frac{\sqrt{R_1^2 + R_2^2}}{2}$ |
| **Solid Sphere** (mass $M$, radius $R$) | (a) About a diametric axis through CM | $\frac{2}{5}MR^2$ | $\sqrt{\frac{2}{5}}\,R$ |
| **Solid Sphere** | (b) About a tangent to the sphere | $\frac{7}{5}MR^2$ | $\sqrt{\frac{7}{5}}\,R$ |
| **Hollow Sphere** (mass $M$, radius $R$) | (a) About a diametric axis through CM | $\frac{2}{3}MR^2$ | $\sqrt{\frac{2}{3}}\,R$ |
| **Hollow Sphere** | (b) About a tangent to the surface | $\frac{5}{3}MR^2$ | $\sqrt{\frac{5}{3}}\,R$ |
| **Thin Uniform Rod** (mass $M$, length $L$) | (a) Perpendicular to length, through CM | $\frac{ML^2}{12}$ | $\frac{L}{\sqrt{12}}$ |
| **Thin Uniform Rod** | (b) Perpendicular to length, through one end | $\frac{ML^2}{3}$ | $\frac{L}{\sqrt{3}}$ |
| **Hollow Cylinder** (mass $M$, radius $R$, length $L$) | (a) About its geometrical axis (parallel to length) | $MR^2$ | $R$ |
| **Hollow Cylinder** | (b) Perpendicular to length, through CM | $\frac{MR^2}{2} + \frac{ML^2}{12}$ | $\sqrt{\frac{R^2}{2} + \frac{L^2}{12}}$ |
| **Hollow Cylinder** | (c) Perpendicular to length, through one end | $\frac{MR^2}{2} + \frac{ML^2}{3}$ | $\sqrt{\frac{R^2}{2} + \frac{L^2}{3}}$ |
| **Solid Cylinder** (mass $M$, radius $R$, length $L$) | (a) About its geometrical axis (parallel to length) | $\frac{MR^2}{2}$ | $\frac{R}{\sqrt{2}}$ |
| **Solid Cylinder** | (b) Tangential to surface, parallel to geometrical axis | $\frac{3}{2}MR^2$ | $\sqrt{\frac{3}{2}}\,R$ |
| **Solid Cylinder** | (c) Perpendicular to length, through CM | $\frac{ML^2}{12} + \frac{MR^2}{4}$ | $\sqrt{\frac{L^2}{12} + \frac{R^2}{4}}$ |
| **Rectangular Plate** (length $a$, breadth $b$) | (a) Through CM in plane, perpendicular to side $b$ | $\frac{Mb^2}{12}$ | $\frac{b}{2\sqrt{3}}$ |
| **Rectangular Plate** | (b) Through CM in plane, perpendicular to side $a$ | $\frac{Ma^2}{12}$ | $\frac{a}{2\sqrt{3}}$ |
| **Rectangular Plate** | (c) Through CM, perpendicular to its plane | $\frac{M(a^2 + b^2)}{12}$ | $\sqrt{\frac{a^2 + b^2}{12}}$ |
| **Square Plate** (side $a$) | (a) Through CM, perpendicular to its plane | $\frac{Ma^2}{6}$ | $\frac{a}{\sqrt{6}}$ |
| **Square Plate** | (b) Any axis in plane, passing through CM | $\frac{Ma^2}{12}$ | $\frac{a}{\sqrt{12}}$ |
| **Triangular Lamina** (equilateral, side $a$) | Through CM, perpendicular to its plane | $\frac{Ma^2}{12}$ | $\frac{a}{\sqrt{12}}$ |
| **Triangular Prism** (base side $a$) | Through CM, perpendicular to triangular face | $\frac{Ma^2}{12}$ | $\frac{a}{\sqrt{12}}$ |
| **Cube** (side $a$) | Through CM, perpendicular to a face | $\frac{Ma^2}{6}$ | $\frac{a}{\sqrt{6}}$ |

---

## Choosing the Right Approach for Moment of Inertia Problems

```mermaid
flowchart TD
    A[Identify Body & Axis] --> B{Is it a standard axis in the table?}
    B -- Yes --> C[Read I directly and compute K = sqrt I/M]
    B -- No --> D{Is the axis parallel to a known CM axis?}
    D -- Yes --> E[Use Parallel Axis Theorem: I = I_CM + M d^2]
    D -- No --> F{Is it a 2D lamina with 2 known in-plane axes?}
    F -- Yes --> G[Use Perpendicular Axis Theorem: I_z = I_x + I_y]
    F -- No --> H[Use symmetry, negative-mass cavity, or integration]
```

---

## Worked Examples

### Example 1: Radius of Gyration of a Solid Sphere About Its Tangent

Find the moment of inertia and radius of gyration of a uniform solid sphere of mass $m$ and radius $R$ about an axis tangent to its surface.

**Idea / Strategy:** Start from the known moment of inertia about a diametric axis passing through the center of mass, then shift the axis to the tangent using the Parallel Axis Theorem.

1. The moment of inertia of a solid sphere about a diameter through its center of mass is:

$$
I_{\text{CM}} = \frac{2}{5}mR^2
$$

2. A tangent to the surface is parallel to a diameter and lies at a perpendicular distance $d = R$ from the center of mass. By the Parallel Axis Theorem:

$$
I_{\text{tangent}} = I_{\text{CM}} + md^2 = \frac{2}{5}mR^2 + mR^2 = \frac{7}{5}mR^2
$$

3. Equating this to $mK^2$ to find the radius of gyration $K$:

$$
mK^2 = \frac{7}{5}mR^2 \implies K = \sqrt{\frac{7}{5}}\,R
$$

### Example 2: Moment of Inertia of a Cross Made of Two Rods

Two uniform identical rods, each of mass $M$ and length $L$, are joined at their midpoints to form a perpendicular cross. Find the moment of inertia of the cross about a bisector lying in the plane of the cross (making $45^\circ$ with each rod).

**Idea / Strategy:** First find the total moment of inertia about the axis perpendicular to the plane of the cross through its center, then use symmetry and the Perpendicular Axis Theorem to split it equally between the two perpendicular bisectors.

1. For an axis passing through the center of the cross and perpendicular to its plane, each rod rotates about its midpoint perpendicular to its length, contributing $\frac{ML^2}{12}$. Adding both rods about the same axis:

$$
I_z = \frac{ML^2}{12} + \frac{ML^2}{12} = \frac{ML^2}{6}
$$

2. Let the two mutually perpendicular bisectors in the plane of the cross be the $x$-axis and $y$-axis. By symmetry, $I_x = I_y = I$.

3. Applying the Perpendicular Axis Theorem ($I_z = I_x + I_y$):

$$
\frac{ML^2}{6} = I + I = 2I \implies I = \frac{ML^2}{12}
$$

### Example 3: Disc with a Circular Cavity (Negative-Mass Superposition)

A circular hole of radius $R/3$ is cut out from a uniform circular disc of radius $R$ and original mass $M$ (with areal mass density $\sigma$), such that the edge of the hole touches the outer rim of the disc. Find the moment of inertia of the remaining part about an axis passing through the center $O$ of the original disc and perpendicular to its plane.

**Idea / Strategy:** Treat the complete disc as having positive mass density $+\sigma$ and the removed cavity as a smaller disc of negative mass density $-\sigma$, then add their moments of inertia about the same axis through $O$.

1. Let $\sigma = \frac{M}{\pi R^2}$ be the mass per unit area. The moment of inertia of the complete disc about $O$ is:

$$
I_{\sigma} = \frac{1}{2}(\sigma \pi R^2)R^2 = \frac{1}{2}MR^2
$$

2. The removed hole has radius $r = \frac{R}{3}$ and negative mass $m_- = -\sigma \pi \left(\frac{R}{3}\right)^2 = -\frac{M}{9}$. Since its edge touches the rim of the main disc, its center is at distance $d = R - \frac{R}{3} = \frac{2R}{3}$ from $O$.

3. By the Parallel Axis Theorem, the contribution of the negative-mass hole about $O$ is:

$$
I_{-\sigma} = \frac{1}{2} m_- r^2 + m_- d^2 = -\frac{M}{9} \left[\frac{1}{2}\left(\frac{R}{3}\right)^2 + \left(\frac{2R}{3}\right)^2\right] = -\frac{M}{9}\left(\frac{R^2}{18} + \frac{4R^2}{9}\right) = -\frac{1}{18}MR^2
$$

4. Adding the two contributions gives the net moment of inertia about $O$:

$$
I_O = I_{\sigma} + I_{-\sigma} = \frac{1}{2}MR^2 - \frac{1}{18}MR^2 = \frac{4}{9}MR^2
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Point-mass moment of inertia | $I = mr^2$ | Mass $m$ at perpendicular distance $r$ from axis; $\text{kg}\cdot\text{m}^2$ |
| Continuous-body moment of inertia | $I = \int r^2 \, dm$ | Integral of $r^2$ over all mass elements $dm$; $\text{kg}\cdot\text{m}^2$ |
| Radius of gyration | $K = \sqrt{\frac{I}{M}}$ | Effective radial distance where $I = MK^2$; $\text{m}$ |
| Parallel Axis Theorem | $I = I_{\text{CM}} + Md^2$ | Valid for 2D and 3D bodies; $d$ is distance from CM axis |
| Perpendicular Axis Theorem | $I_z = I_x + I_y$ | Valid only for 2D planar laminas in the $x$-$y$ plane |

---

## Common Mistakes and JEE Traps

1. **Applying the Parallel Axis Theorem from a non-CM axis**
   - Wrong: Writing $I_2 = I_1 + Md^2$ between two arbitrary parallel axes when neither passes through the center of mass.
   - Right: One of the two axes MUST pass through the center of mass ($I = I_{\text{CM}} + Md^2$). To go from one non-CM axis to another, first go back to $I_{\text{CM}}$, then shift to the new axis.

2. **Applying the Perpendicular Axis Theorem to 3D bodies**
   - Wrong: Using $I_z = I_x + I_y$ for a solid sphere, cylinder, or cube.
   - Right: The Perpendicular Axis Theorem applies ONLY to 2D planar laminar bodies (like rings, discs, and flat plates).

3. **Confusing solid and hollow cylinder/sphere coefficients**
   - Wrong: Swapping $\frac{2}{5}MR^2$ (solid sphere) with $\frac{2}{3}MR^2$ (hollow sphere), or $\frac{1}{2}MR^2$ (solid cylinder) with $MR^2$ (hollow cylinder).
   - Right: Hollow objects always have more mass concentrated farther from the axis than solid objects of the same $M$ and $R$, so $I_{\text{hollow}} > I_{\text{solid}}$ ($\frac{2}{3} > \frac{2}{5}$ and $1 > \frac{1}{2}$).

4. **Thinking the radius of gyration $K$ depends on total mass $M$**
   - Wrong: Doubling the mass of a uniform disc (same $R$) and thinking $K$ doubles.
   - Right: $K = \sqrt{I/M}$ depends only on geometry and mass distribution relative to the axis. For a uniform disc about its central perpendicular axis, $K = R/\sqrt{2}$ regardless of $M$.

---

## Quick Check (Try It Yourself)

1. A uniform circular disc of mass $M$ and radius $R$ rotates about an axis tangential to its rim and lying in its own plane. What are its moment of inertia $I$ and radius of gyration $K$?

<details>
<summary>Show Answer & Explanation</summary>

First take the diametric axis through the center of mass: $I_{\text{diam}} = \frac{1}{4}MR^2$. The tangential axis in the plane is parallel to this diameter at a distance $d = R$. Using the Parallel Axis Theorem:

$$
I = \frac{1}{4}MR^2 + MR^2 = \frac{5}{4}MR^2
$$

Setting $MK^2 = \frac{5}{4}MR^2$ gives:

$$
K = \frac{\sqrt{5}}{2}\,R
$$

</details>

2. A uniform hollow cylinder of mass $M$, radius $R$, and length $L$ rotates about an axis perpendicular to its length and passing through one end. Write the expression for its moment of inertia $I$.

<details>
<summary>Show Answer & Explanation</summary>

About an axis perpendicular to its length through the center of mass, $I_{\text{CM}} = \frac{MR^2}{2} + \frac{ML^2}{12}$. Shifting this axis by $d = L/2$ to one end using the Parallel Axis Theorem:

$$
I_{\text{end}} = \frac{MR^2}{2} + \frac{ML^2}{12} + M\left(\frac{L}{2}\right)^2 = \frac{MR^2}{2} + \frac{ML^2}{3}
$$

</details>

3. A quarter-disc of mass $m$ and radius $R$ is cut from a uniform circular disc. What is its moment of inertia about an axis passing through the center of the original disc and perpendicular to its plane?

<details>
<summary>Show Answer & Explanation</summary>

Because the quarter-disc is a symmetrical sector, every mass element has the same radial distribution as in a full disc. Integrating $dI = r^2 \, dm$ with $dm = \frac{m}{(\pi R^2/4)} \left(\frac{\pi r \, dr}{2}\right) = \frac{2m r \, dr}{R^2}$ from $0$ to $R$ gives:

$$
I = \frac{1}{2}mR^2
$$

Notice that the formula in terms of the sector's own mass $m$ is identical to that of the full disc!

</details>

