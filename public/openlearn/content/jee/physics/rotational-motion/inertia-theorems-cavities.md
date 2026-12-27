## Introduction

Imagine trying to spin a bicycle wheel around its central axle versus trying to swing that same wheel around an axis touching its outer rim. Even though the wheel's total mass has not changed, it feels noticeably harder to start and stop spinning when the axis is shifted away from the center. That resistance to changes in rotational motion is the **moment of inertia** ($I$), and it depends critically on how mass is distributed relative to the chosen axis of rotation.

In practice, calculating $I = \int r^2 \, dm$ from scratch by integration for every new axis or every cut-out shape would be tedious and error-prone. Fortunately, two powerful geometric theorems the **Perpendicular Axis Theorem** and the **Parallel Axis Theorem** along with the **principle of superposition** for cavities let us find the moment of inertia for almost any standard shape or off-center axis in just a few algebraic steps.

### Prerequisites

Before diving in, make sure you are comfortable with:
- The basic definition of moment of inertia for point masses ($I = \sum m_i r_i^2$) and continuous bodies ($I = \int r^2 \, dm$).
- Standard moments of inertia about central axes: a uniform rod of mass $M$ and length $L$ about its center perpendicular to its length ($\frac{1}{12}ML^2$), a circular ring of mass $M$ and radius $R$ about its central perpendicular axis ($MR^2$), a uniform disc ($\frac{1}{2}MR^2$), and a solid sphere ($\frac{2}{5}MR^2$).
- Locating the center of mass (CM) of simple symmetric bodies such as triangles, squares, and spheres.

---

## The Perpendicular Axis Theorem

### Intuition

Suppose you have a flat, paper-thin sheet a **planar lamina** lying flat on a tabletop (the $x$-$y$ plane). Every tiny mass element $dm$ sits at coordinates $(x, y)$, so its squared distance from the $z$-axis (which sticks straight up out of the table) is $r^2 = x^2 + y^2$. Because the perpendicular distance to the $x$-axis is $|y|$ and to the $y$-axis is $|x|$, adding the moments of inertia about the two in-plane axes naturally gives the moment of inertia about the out-of-plane axis.

### Statement and Conditions

For any **planar lamina** (a two-dimensional object of negligible thickness) lying in the $x$-$y$ plane:

$$
I_z = I_x + I_y
$$

where:
- $I_x$ and $I_y$ are the moments of inertia about two **mutually perpendicular axes** $x$ and $y$ lying **in the plane** of the lamina.
- $I_z$ is the moment of inertia about an axis **$z$ perpendicular to the plane** of the lamina, passing through the point of intersection of the $x$- and $y$-axes.

### Key Conditions to Remember

- **2D objects only:** The Perpendicular Axis Theorem applies **only** to flat, planar laminae (such as rings, discs, and flat plates). It does **not** apply to 3D objects like spheres, cylinders, or cubes.
- **Any intersection point works:** The point where the three mutually perpendicular axes meet does **not** have to be the center of mass; it can be any point in the plane of the body (on the body or even outside it).

---

## The Parallel Axis Theorem

![Diagram illustrating the Parallel Axis Theorem with a center-of-mass axis and a parallel shifted axis separated by distance d](assets/parallel-axis-theorem.webp)
*Figure: Parallel Axis Theorem: shifting an axis parallel to the center-of-mass axis by distance d adds Md^2 to the moment of inertia.*

### Intuition

If you know how hard it is to spin an object about an axis passing through its center of mass, what happens when you shift that axis sideways to a new parallel position at distance $d$? Every particle in the object now has to swing in a larger overall circle around the new axis. Remarkably, the extra rotational inertia equals the exact same amount as if the object's entire mass $M$ were concentrated at its center of mass at distance $d$ from the new axis.

### Statement and Applicability

Unlike the Perpendicular Axis Theorem, the **Parallel Axis Theorem** applies to **both planar (2D) and 3-dimensional objects**. If $I_{\text{CM}}$ is the moment of inertia about an axis passing through the center of mass (CM), then the moment of inertia $I$ about any **parallel axis** at a perpendicular distance $d$ from the CM axis is:

$$
I = I_{\text{CM}} + Md^2
$$

where $M$ is the total mass of the body and $d$ is the perpendicular distance between the two parallel axes.

### Step-by-Step Derivation

Place the origin of our coordinate system at the center of mass (CM) of the rigid body, and let the CM axis run along the $z$-axis. Then the moment of inertia about the CM axis is:

$$
I_{\text{CM}} = \sum_i m_i \left(x_i^2 + y_i^2\right)
$$

Now consider a parallel axis passing through a point $P(a, b)$ in the $x$-$y$ plane, so the perpendicular distance between the two axes satisfies $d^2 = a^2 + b^2$. The perpendicular distance squared of the $i$-th particle $(x_i, y_i)$ from this new parallel axis is $(x_i - a)^2 + (y_i - b)^2$. Therefore:

$$
I_P = \sum_i m_i \left[(x_i - a)^2 + (y_i - b)^2\right]
$$

Expanding the squares inside the sum:

$$
I_P = \sum_i m_i \left(x_i^2 + y_i^2\right) + \left(a^2 + b^2\right) \sum_i m_i - 2a \sum_i m_i x_i - 2b \sum_i m_i y_i
$$

Because the origin is at the center of mass, $\sum_i m_i x_i = 0$ and $\sum_i m_i y_i = 0$. The two cross-terms vanish, leaving:

$$
I_P = I_{\text{CM}} + Md^2
$$

### Important Consequences

- **Minimum at the CM:** Because $Md^2 \ge 0$, among all parallel axes, the moment of inertia is **minimum** about the axis passing through the center of mass.
- **Equal distance, equal inertia:** All parallel axes located at the same perpendicular distance $d$ from the center of mass have the exact same moment of inertia.

---

## Decision Guide: Which Theorem Should You Use?

```mermaid
flowchart TD
    A["Need Moment of Inertia about a new axis"] --> B{"Is the object a flat 2D lamina?"}
    B -- "Yes" --> C{"Are you relating two in-plane perpendicular axes to a third out-of-plane axis at the same intersection?"}
    B -- "No (3D object)" --> D["Use Parallel Axis Theorem: I = I_CM + Md^2"]
    C -- "Yes" --> E["Use Perpendicular Axis Theorem: I_z = I_x + I_y"]
    C -- "No (axis is shifted parallel to CM axis)" --> D
```

---

## Standard Applications of the Theorems

### Circular Ring About a Diameter

A uniform circular ring of mass $M$ and radius $R$ is a planar body. About the $z$-axis passing through its center and perpendicular to its plane, every mass element is at distance $R$, so $I_z = MR^2$.

![Diagram of a thin circular ring showing its central axis and radius](assets/ring-moment-of-inertia.webp)
*Figure: A uniform circular ring of mass M and radius R, whose central perpendicular moment of inertia MR^2 is used with the Perpendicular Axis Theorem to find I = (1/2)MR^2 about a diameter.*

Let the $x$- and $y$-axes be two mutually perpendicular diameters in the plane of the ring. By symmetry, the mass distribution looks identical around both diameters, so $I_x = I_y$. Applying the Perpendicular Axis Theorem:

$$
I_z = I_x + I_y \implies MR^2 = 2I_{\text{diameter}}
$$

$$
I_{\text{diameter}} = \frac{1}{2}MR^2
$$

### Rectangular Plate About a Central Perpendicular Axis

Consider a uniform rectangular plate of mass $M$, length $l$, and breadth $b$. Imagine slicing the plate into thin uniform strips parallel to the length $l$ (each of mass $dm$ and length $l$). Each strip has a moment of inertia $\frac{1}{12} dm \, l^2$ about the central in-plane axis parallel to breadth $b$ (axis $1$). Integrating over all strips gives $I_1 = \frac{1}{12}Ml^2$. Similarly, slicing parallel to breadth $b$ gives $I_2 = \frac{1}{12}Mb^2$ about the central in-plane axis parallel to length $l$ (axis $2$).

Since axes $1$ and $2$ lie in the plane of the plate and intersect perpendicularly at its center, the Perpendicular Axis Theorem gives the moment of inertia $I_3$ about the central axis perpendicular to the plate:

$$
I_3 = I_1 + I_2 = \frac{Ml^2}{12} + \frac{Mb^2}{12} = \frac{M\left(l^2 + b^2\right)}{12}
$$

### Square Plate About In-Plane and Perpendicular Axes Through CM

For a uniform square plate of mass $m$ and side $a$, setting $l = b = a$ in the rectangular plate formula immediately yields the moment of inertia about the central axis perpendicular to the plate:

$$
I_{\perp} = \frac{m\left(a^2 + a^2\right)}{12} = \frac{ma^2}{6}
$$

Now consider any pair of mutually perpendicular axes in the plane of the square passing through its center of mass $C$ for example, axes parallel to the sides, or the two diagonals. By symmetry, both axes in the pair have the same moment of inertia $I$. By the Perpendicular Axis Theorem:

$$
I + I = I_{\perp} = \frac{ma^2}{6} \implies I = \frac{ma^2}{12}
$$

In fact, **every** axis lying in the plane of a uniform square plate and passing through its center of mass has the same moment of inertia:

$$
I_{\text{in-plane, CM}} = \frac{ma^2}{12}
$$

---

## Progressive Worked Examples

### Example 1: Cross of Two Identical Rods About a Bisector

Two uniform identical rods, each of mass $M$ and length $L$, are joined perpendicularly at their midpoints to form a cross. Find the moment of inertia of the cross about an angle bisector lying in the plane of the cross.

**Idea / Strategy:** First find the moment of inertia of the cross about the axis perpendicular to its plane through the center by adding the moments of inertia of the two rods. Then use symmetry and the Perpendicular Axis Theorem to find the moment of inertia about the in-plane bisector.

About the axis $z$ perpendicular to the plane of the cross and passing through its center, each rod has a moment of inertia $\frac{1}{12}ML^2$. Since moments of inertia about the same axis add directly:

$$
I_z = \frac{ML^2}{12} + \frac{ML^2}{12} = \frac{ML^2}{6}
$$

Now draw the two angle bisectors in the plane of the cross. They are mutually perpendicular and intersect at the center of the cross. By symmetry, the moment of inertia of the cross about each bisector is the same, say $I$. Applying the Perpendicular Axis Theorem:

$$
I_z = I + I \implies \frac{ML^2}{6} = 2I
$$

$$
I = \frac{ML^2}{12}
$$

### Example 2: Triangular Plate About Axes $AA'$, $BB'$, and $CC'$

A uniform right-angled isosceles triangular plate of mass $M$ has two equal sides of length $a$. Axis $AA'$ lies along the hypotenuse, axis $BB'$ lies in the plane of the plate perpendicular to $AA'$ through the midpoint of the hypotenuse, axis $CC'$ is parallel to $AA'$ and passes through the center of mass (COM) of the triangle, and an axis through $C$ (midpoint of $AA'$) is perpendicular to the plane of the plate. Find the moment of inertia of the triangular plate about $AA'$, $BB'$, $CC'$, and the perpendicular axis through $C$.

**Idea / Strategy:** Complete the triangular plate into a uniform square plate of side $a$ and total mass $2M$ by attaching an identical mirror-image triangle along the hypotenuse $AA'$. Use the known results for a square plate, then divide by $2$ by symmetry, and finally apply the Parallel Axis Theorem to shift from $AA'$ to the COM axis $CC'$.

First, consider the complete square plate of mass $2M$ and side $a$. Its moment of inertia about any in-plane diagonal passing through its center is $\frac{(2M)a^2}{12} = \frac{Ma^2}{6}$, and about the central perpendicular axis through $C$ is $\frac{(2M)a^2}{6} = \frac{Ma^2}{3}$.

Because the original triangular plate is one-half of this square and both halves are symmetrically placed with respect to the diagonals $AA'$ and $BB'$:

$$
I_{AA'} = I_{BB'} = \frac{1}{2} \left(\frac{Ma^2}{6}\right) = \frac{Ma^2}{12}
$$

Next, for the axis perpendicular to the plane of the triangular plate passing through $C$ (the midpoint of $AA'$), we can apply the Perpendicular Axis Theorem directly to the triangular plate using the mutually perpendicular in-plane axes $AA'$ and $BB'$:

$$
I_C = I_{AA'} + I_{BB'} = \frac{Ma^2}{12} + \frac{Ma^2}{12} = \frac{Ma^2}{6}
$$

Finally, to find $I_{CC'}$, note that the hypotenuse of the right-angled isosceles triangle has length $a\sqrt{2}$, so the altitude from the right-angle vertex to the hypotenuse $AA'$ is $h = \frac{a}{\sqrt{2}}$. The COM of a uniform triangular plate lies at a distance $\frac{h}{3}$ from the base $AA'$:

$$
d = \frac{1}{3}\left(\frac{a}{\sqrt{2}}\right) = \frac{a}{3\sqrt{2}}
$$

Since $CC'$ passes through the COM and is parallel to $AA'$, the Parallel Axis Theorem gives $I_{AA'} = I_{CC'} + Md^2$:

$$
\frac{Ma^2}{12} = I_{CC'} + M\left(\frac{a}{3\sqrt{2}}\right)^2 = I_{CC'} + \frac{Ma^2}{18}
$$

Solving for $I_{CC'}$:

$$
I_{CC'} = \frac{Ma^2}{12} - \frac{Ma^2}{18} = \frac{3Ma^2 - 2Ma^2}{36} = \frac{Ma^2}{36}
$$

---

## Cavity and Removed-Mass Problems (Superposition)

![Diagram of a uniform solid sphere with a central rotational axis](assets/solid-sphere-inertia.webp)
*Figure: A uniform solid sphere of radius R and central moment of inertia (2/5)MR^2, which serves as the complete-body reference in spherical cavity superposition problems.*

### Intuition

How do you find the moment of inertia of an object that has a chunk carved out of it? Instead of setting up ugly integration limits around a hole, use **superposition**: imagine filling the hole back in with positive mass $+\rho$ so the object becomes a complete, symmetric shape, and then place a "negative mass" object of density $-\rho$ in the exact shape and position of the cavity. Adding the two together cancels the mass inside the cavity while leaving the rest of the body intact.

### The Superposition Formula

Always compute both moments of inertia **about the exact same axis**:

$$
I_{\text{net}} = I_{\text{complete}} - I_{\text{removed}}
$$

If the cavity's center of mass does not lie on the chosen axis, use the **Parallel Axis Theorem** to find $I_{\text{removed}}$ about that axis before subtracting.

### Example 3: Solid Sphere with an Off-Center Spherical Cavity

A spherical cavity of radius $\frac{R}{2}$ is cut from a uniform solid sphere of radius $R$ such that the cavity touches the outer surface of the sphere. If the mass of the **remaining** part of the sphere is $M$, find the density of the material and the moment of inertia of the remaining body about an axis passing through the center $O$ of the original sphere (and perpendicular to the line joining $O$ to the center of the cavity).

**Idea / Strategy:** Express the uniform density $\rho$ in terms of the remaining mass $M$ by subtracting the cavity volume from the full sphere volume. Then compute $I_{\text{complete}}$ and $I_{\text{removed}}$ about the same axis through $O$ (using the Parallel Axis Theorem for the cavity) and subtract.

First, find the density $\rho$ using the remaining mass $M$:

$$
\rho = \frac{M}{\frac{4}{3}\pi R^3 - \frac{4}{3}\pi\left(\frac{R}{2}\right)^3} = \frac{M}{\frac{4}{3}\pi R^3\left(1 - \frac{1}{8}\right)} = \frac{M}{\frac{7}{6}\pi R^3} = \frac{6M}{7\pi R^3}
$$

Now calculate the mass of the complete (un-carved) sphere:

$$
M_{\text{complete}} = \rho \cdot \frac{4}{3}\pi R^3 = \left(\frac{6M}{7\pi R^3}\right)\left(\frac{4}{3}\pi R^3\right) = \frac{8}{7}M
$$

Its moment of inertia about the axis through its center $O$ is:

$$
I_{\text{complete}} = \frac{2}{5} M_{\text{complete}} R^2 = \frac{2}{5}\left(\frac{8}{7}M\right)R^2 = \frac{16}{35}MR^2
$$

Next, find the mass of the removed spherical cavity of radius $\frac{R}{2}$:

$$
M_{\text{removed}} = \rho \cdot \frac{4}{3}\pi\left(\frac{R}{2}\right)^3 = \left(\frac{6M}{7\pi R^3}\right)\left(\frac{4\pi R^3}{3 \times 8}\right) = \frac{1}{7}M
$$

Because the cavity of radius $\frac{R}{2}$ touches the outer surface of the sphere of radius $R$, the center of the cavity lies at a distance $d = R - \frac{R}{2} = \frac{R}{2}$ from $O$. Applying the Parallel Axis Theorem to the removed sphere about the axis through $O$:

$$
I_{\text{removed}} = \frac{2}{5}M_{\text{removed}}\left(\frac{R}{2}\right)^2 + M_{\text{removed}}\left(\frac{R}{2}\right)^2 = \frac{7}{5}M_{\text{removed}}\left(\frac{R^2}{4}\right)
$$

Substituting $M_{\text{removed}} = \frac{1}{7}M$:

$$
I_{\text{removed}} = \frac{7}{5}\left(\frac{1}{7}M\right)\frac{R^2}{4} = \frac{1}{20}MR^2
$$

Finally, subtract $I_{\text{removed}}$ from $I_{\text{complete}}$ to obtain the net moment of inertia about $O$:

$$
I_{\text{net}} = I_{\text{complete}} - I_{\text{removed}} = \frac{16}{35}MR^2 - \frac{1}{20}MR^2 = \frac{64 - 7}{140}MR^2 = \frac{57}{140}MR^2
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Perpendicular Axis Theorem | $I_z = I_x + I_y$ | 2D planar laminae only; $x, y$ in-plane perpendicular axes, $z$ perpendicular to plane ($\text{kg}\cdot\text{m}^2$ or $\text{kg m}^2$) |
| Parallel Axis Theorem | $I = I_{\text{CM}} + Md^2$ | 2D and 3D bodies; $d$ is perpendicular distance from CM axis ($\text{kg m}^2$) |
| Circular Ring (Diameter) | $I = \frac{1}{2}MR^2$ | Uniform ring of mass $M$, radius $R$ about any diameter ($\text{kg m}^2$) |
| Rectangular Plate (Central $\perp$ Axis) | $I = \frac{M(l^2 + b^2)}{12}$ | Uniform plate of mass $M$, length $l$, breadth $b$ ($\text{kg m}^2$) |
| Square Plate (CM Axes) | $I_{\text{in-plane}} = \frac{ma^2}{12}$, $I_{\perp} = \frac{ma^2}{6}$ | Uniform square plate of mass $m$, side $a$ ($\text{kg m}^2$) |
| Cross of Two Identical Rods (Bisector) | $I = \frac{ML^2}{12}$ | Two rods, each of mass $M$ and length $L$, about an in-plane bisector ($\text{kg m}^2$) |
| Triangular Plate (Illustration 30) | $I_{AA'} = I_{BB'} = \frac{Ma^2}{12}$, $I_C = \frac{Ma^2}{6}$, $I_{CC'} = \frac{Ma^2}{36}$ | Right-angled isosceles plate, mass $M$, equal sides $a$ ($\text{kg m}^2$) |
| Superposition (Cavity) | $I_{\text{net}} = I_{\text{complete}} - I_{\text{removed}}$ | Both terms evaluated about the same axis ($\text{kg m}^2$) |

---

## Common Mistakes and JEE Traps

1. **Applying the Perpendicular Axis Theorem to 3D bodies**
   - **Wrong:** Saying $I_z = I_x + I_y$ for a solid sphere or cylinder, which would falsely suggest $I_z = \frac{2}{5}MR^2 + \frac{2}{5}MR^2 = \frac{4}{5}MR^2$.
   - **Right:** The Perpendicular Axis Theorem is strictly valid **only for planar (2D) laminae**. For 3D objects, use symmetry or the Parallel Axis Theorem.

2. **Shifting between two non-CM axes directly with $Md^2$**
   - **Wrong:** Computing $I_2 = I_1 + Md^2$ when neither axis passes through the center of mass (for instance, jumping directly from $AA'$ to another non-CM parallel axis without going through $CC'$).
   - **Right:** In $I = I_{\text{CM}} + Md^2$, one of the two parallel axes **must** pass through the center of mass. Always shift to the CM axis first ($I_{\text{CM}} = I_1 - Md_1^2$), then shift to the target axis ($I_2 = I_{\text{CM}} + Md_2^2$).

3. **Confusing the mass $M$ in cavity problems**
   - **Wrong:** Using $M$ (the mass of the **remaining** body) as the mass of the complete sphere in $\frac{2}{5}MR^2$.
   - **Right:** Read carefully whether $M$ is the mass of the original complete body or the remaining body. When $M$ is the remaining mass (as in the sphere with radius $R/2$ cavity), first find $\rho = \frac{6M}{7\pi R^3}$, then use $M_{\text{complete}} = \frac{8}{7}M$ and $M_{\text{removed}} = \frac{1}{7}M$.

4. **Forgetting the Parallel Axis term for an off-center cavity**
   - **Wrong:** Subtracting only $\frac{2}{5}M_{\text{removed}}(R/2)^2$ when the cavity is centered at distance $R/2$ from the axis $O$.
   - **Right:** Both $I_{\text{complete}}$ and $I_{\text{removed}}$ must be evaluated about the **same axis** $O$, so $I_{\text{removed}} = I_{\text{CM, cavity}} + M_{\text{removed}} d^2$.

---

## Quick Check (Try It Yourself)

1. A uniform circular ring has mass $M$ and radius $R$. What is its moment of inertia about an axis tangent to the rim and lying **in the plane** of the ring?

<details>
<summary>Show Answer & Explanation</summary>

First, the moment of inertia about a diameter (which passes through the CM and lies in the plane) is $I_{\text{CM}} = \frac{1}{2}MR^2$.

A tangent in the plane of the ring is parallel to a diameter at a perpendicular distance $d = R$. By the Parallel Axis Theorem:

$$
I_{\text{tangent, in-plane}} = I_{\text{CM}} + MR^2 = \frac{1}{2}MR^2 + MR^2 = \frac{3}{2}MR^2
$$

</details>

2. Can the Perpendicular Axis Theorem be used to relate the moments of inertia of a uniform solid cube about three mutually perpendicular axes passing through its center? Why or why not?

<details>
<summary>Show Answer & Explanation</summary>

**No.** The Perpendicular Axis Theorem applies **only to flat, two-dimensional (planar) laminae**. A solid cube is a three-dimensional body whose mass elements have non-zero $z$-coordinates, so $r^2 \ne x^2 + y^2$ in general.

</details>

3. In Illustration 30 (the right-angled isosceles triangular plate of mass $M$ and equal sides $a$), why is $I_{CC'} = \frac{Ma^2}{36}$ smaller than $I_{AA'} = \frac{Ma^2}{12}$?

<details>
<summary>Show Answer & Explanation</summary>

Axis $CC'$ passes through the **center of mass** of the triangular plate, whereas axis $AA'$ is parallel to $CC'$ at a distance $d = \frac{a}{3\sqrt{2}}$. By the Parallel Axis Theorem, the moment of inertia is **minimum** about the axis passing through the center of mass, so $I_{CC'} = I_{AA'} - Md^2 = \frac{Ma^2}{12} - \frac{Ma^2}{18} = \frac{Ma^2}{36}$.

</details>

