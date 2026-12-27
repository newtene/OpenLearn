## Introduction

Imagine standing in a steady rainstorm holding a hula hoop. How much rain passes through the hoop depends on three things: how hard it is raining, how big the hoop is, and how you tilt it. Hold the hoop flat against the falling rain, and the maximum amount of water passes through; hold it edge-on, and almost none passes through.

**Electric flux** is the exact same idea, except instead of raindrops, we count **electric field lines** passing through a surface. And once we know how to count field lines crossing a closed surface, **Gauss's law** gives us a powerful shortcut: the total electric flux out of any closed surface depends *only* on the net electric charge trapped inside it. This turns messy, three-dimensional vector integrals into simple symmetry arguments.

**Prerequisites:** Before starting, you should be comfortable with basic electric fields ($\vec{E}$), vector dot products ($\vec{A} \cdot \vec{B} = AB\cos\theta$), and the idea of electric field lines.

---

## What Is Electric Flux?

Before writing down an equation, think about what makes more field lines pierce a surface. A stronger electric field packs more lines into the same space, a larger surface area catches more lines, and tilting the surface perpendicular to the field maximizes the catch.

![Diagram of a vector field passing through a differential surface element dS with unit normal n](assets/electric-flux-surface-element.webp)
*Figure: Flux of a vector field through a curved surface, showing the differential area element dS and its outward unit normal vector n.*

Consider a surface placed in an electric field $\vec{E}$. Choose a tiny area element $d\vec{S}$ on this surface. Because orientation matters, we treat $d\vec{S}$ as a vector whose magnitude is the area $dS$ and whose direction is perpendicular (normal) to the surface along the unit normal vector $\hat{n}$.

The electric flux $d\phi$ through this small area element is defined as the dot product of the electric field and the area vector:

$$
d\phi = \vec{E} \cdot d\vec{S} = E \, dS \cos\theta
$$

Here, $\theta$ is the angle between $\vec{E}$ and the normal $\hat{n}$. We can also group the terms as $d\phi = (E \cos\theta) \, dS = E_n \, dS$, where $E_n$ is the component of the electric field along $d\vec{S}$.

To find the total electric flux $\phi$ over the entire surface $S$, we add up (integrate) the contributions from all area elements:

$$
\phi = \int_S \vec{E} \cdot d\vec{S} = \int_S E_n \, dS
$$

If the electric field $\vec{E}$ is **uniform** (constant in both magnitude and direction) over a flat surface of total area vector $\vec{S}$, the integral simplifies to:

$$
\phi = \vec{E} \cdot \vec{S} = E S \cos\theta
$$

### Physical Meaning, Units, and Special Cases

- **Physical meaning:** Electric flux through a surface represents the total number of electric lines of force crossing that surface. It is a property of the electric field.
- **Scalar nature:** Electric flux is a **scalar** quantity. Depending on the angle $\theta$, it can be positive, negative, or zero.
- **SI units:** $\text{N m}^2\text{ C}^{-1}$ (also written as $\text{J m C}^{-1}$).

Two extreme orientations show how the angle $\theta$ controls the flux through a flat surface of area $S$ in a uniform field $E$:

- **Field normal to the surface:** The electric field $\vec{E}$ is parallel to the normal $\hat{n}$, so $\theta = 0^\circ$ and $\cos 0^\circ = 1$. The flux is maximum: $\phi = ES$.
- **Field parallel to the surface (grazing):** The electric field $\vec{E}$ skims along the surface, perpendicular to the normal $\hat{n}$, so $\theta = 90^\circ$ and $\cos 90^\circ = 0$. No field lines cross the surface, so $\phi = 0$.

---

## Flux Through Curved Surfaces and Projected Area

What if a surface is curved instead of flat? Integrating $\vec{E} \cdot d\vec{S}$ over a curved surface sounds tedious, but in a uniform electric field, **projected area** makes it effortless.

Suppose a flat circular surface of radius $R$ is placed perpendicular to a uniform electric field $\vec{E}$. The flux passing through it is simply:

$$
\phi = E (\pi R^2)
$$

Now replace that flat disc with a **hemispherical surface** of the same radius $R$, oriented so its circular rim faces the same uniform field $\vec{E}$. Let us calculate the flux through the curved hemisphere step by step:

1. Take a small area element $dS$ on the curved surface, where its normal makes an angle $\theta$ with $\vec{E}$.
2. Because $\vec{E}$ is uniform, pull $E$ outside the integral:

$$
\phi = \int E \, dS \cos\theta = E \int dS \cos\theta
$$

3. Each term $dS \cos\theta$ is the **projection** of the small curved patch onto the flat circular base of the hemisphere. Adding all these projections covers the entire flat circular base of area $\pi R^2$:

$$
\int dS \cos\theta = \pi R^2
$$

4. Therefore, the flux through the hemisphere is:

$$
\phi = E (\pi R^2)
$$

This gives the exact same answer as the flat circular disc. In fact, if you take *any* shaped surface (a flat disc, a hemisphere, or an irregular bumpy surface) bounded by the same circular rim in a uniform field, the exact same number of field lines pass through all of them:

$$
\phi_1 = \phi_2 = \phi_3 = E(\pi R^2)
$$

**Key takeaway:** If the number of electric field lines passing through two surfaces is the same, the electric flux passing through those surfaces is also the same, **irrespective of the shape of the surface**.

---

## Flux Through a Closed Surface Enclosing a Charge

Now let us switch from an open surface in a uniform field to a **closed surface** surrounding a point charge $+Q$.

![Spherical Gaussian surface surrounding a central positive point charge with radial electric field lines](assets/spherical-gaussian-surface-point-charge.webp)
*Figure: A spherical closed surface centered on a positive point charge, with radial electric field lines piercing the surface perpendicularly.*

Place a point charge $+Q$ at the center of an imaginary sphere of radius $R$. At every point on the sphere:

- The electric field points radially outward with uniform magnitude $E = \frac{1}{4\pi\varepsilon_0} \frac{Q}{R^2}$.
- The outward normal $d\vec{S}$ also points radially outward, so the angle between $\vec{E}$ and $d\vec{S}$ is $\theta = 0^\circ$ everywhere.

Let us compute the total outward flux through the spherical surface:

$$
\phi = \oint \vec{E} \cdot d\vec{S} = \oint E \, dS \cos 0^\circ = E \oint dS
$$

Since the total surface area of a sphere of radius $R$ is $\oint dS = 4\pi R^2$, we substitute $E$ and the area:

$$
\phi = \left( \frac{1}{4\pi\varepsilon_0} \frac{Q}{R^2} \right) (4\pi R^2) = \frac{Q}{\varepsilon_0}
$$

Notice that the radius $R$ cancels out completely! Now imagine enclosing the same charge $+Q$ inside any irregularly shaped closed surface instead of a sphere. Because the exact same number of electric field lines radiates outward from $+Q$ and pierces the surrounding closed surface, the net flux is still:

$$
\phi = \frac{Q}{\varepsilon_0}
$$

That remarkable result is the heart of Gauss's law.

---

## Gauss's Law in Electrostatics

Stated by the mathematician Karl F. Gauss, **Gauss's law** (or Gauss's theorem) relates the electric field on any closed hypothetical surface called a **Gaussian surface** to the net charge enclosed within it. Its validity is confirmed by experiments, and it is especially useful for finding electric fields of symmetric charge distributions.

![Arbitrary closed Gaussian surface enclosing electric charges with field lines crossing the boundary](assets/arbitrary-gaussian-surface-charges.webp)
*Figure: An irregularly shaped closed Gaussian surface around charges, illustrating that total outward electric flux depends only on the net enclosed charge.*

**Statement:** The surface integral of the electric field intensity over any closed hypothetical surface (Gaussian surface) in free space is equal to $\frac{1}{\varepsilon_0}$ times the total charge enclosed within the surface, where $\varepsilon_0$ is the permittivity of free space.

If $S$ is the Gaussian surface and $\sum_{i=1}^{n} q_i$ is the total charge enclosed inside it, the integral form of Gauss's law is:

$$
\phi = \oint \vec{E} \cdot d\vec{S} = \frac{1}{\varepsilon_0} \sum_{i=1}^{n} q_i
$$

The circle on the integral sign ($\oint$) indicates that the integration is carried out over the entire **closed** surface.

### Six Essential Properties of Gaussian Surfaces

Before applying Gauss's law to problems, keep these six properties firmly in mind:

![Closed Gaussian surface with an exterior point charge whose field lines enter and exit the surface](assets/gaussian-surface-exterior-charge.webp)
*Figure: Electric field lines from an exterior point charge entering and exiting a closed Gaussian surface, resulting in zero net flux.*

| Property | Rule | What It Means in Practice |
| :--- | :--- | :--- |
| 1. Shape independence | Flux through a Gaussian surface is independent of its shape. | A cube, sphere, or lumpy bag enclosing the same charge $Q$ all have flux $Q/\varepsilon_0$. |
| 2. Enclosed charge only | Flux depends only on the total charge present *inside* the Gaussian surface. | Charges outside the surface contribute zero net flux. |
| 3. Position independence | Flux is independent of the position of charges *inside* the Gaussian surface. | Moving an interior charge off-center changes $\vec{E}$ locally, not the total flux. |
| 4. Total field on the surface | $\vec{E}$ at any point on the Gaussian surface is due to *all* charges (both inside and outside). | Never assume outside charges do not affect $\vec{E}$ on the surface! |
| 5. Sign convention | Outgoing flux is positive; incoming flux is negative. | The outward unit normal $\hat{n}$ is taken as positive by convention. |
| 6. Zero flux vs. zero field | $\phi = 0$ does **not** imply $E = 0$ everywhere on the surface, whereas $E = 0$ at every point **does** imply $\phi = 0$. | Incoming and outgoing flux can cancel to give $\phi = 0$ even when $\vec{E} \neq 0$ (e.g., an external charge). |

---

## Progressive Worked Examples

### Example 1: Gaussian Surface with Multiple Interior and Exterior Charges

Suppose a closed Gaussian surface encloses three charges: $q_1 = 2\ \mu\text{C}$, $q_2 = -3\ \mu\text{C}$, and $q_3 = 4\ \mu\text{C}$. Three other charges lie outside the surface: $q_4 = -6\ \mu\text{C}$, $q_5 = 2\ \mu\text{C}$, and $q_6 = 3\ \mu\text{C}$. Find the net electric flux through the Gaussian surface.

**Idea / Strategy:** By Gauss's law, only the charges *inside* the closed surface contribute to the net flux. Ignore all exterior charges, sum the interior charges algebraically, and divide by $\varepsilon_0$.

**Step 1:** Identify and sum the enclosed charges:

$$
Q_{\text{in}} = q_1 + q_2 + q_3 = 2\ \mu\text{C} + (-3\ \mu\text{C}) + 4\ \mu\text{C} = 3\ \mu\text{C} = 3 \times 10^{-6}\text{ C}
$$

**Step 2:** Apply Gauss's law (the exterior charges $q_4$, $q_5$, and $q_6$ contribute zero net flux):

$$
\phi = \frac{Q_{\text{in}}}{\varepsilon_0} = \frac{3 \times 10^{-6}}{\varepsilon_0}\text{ N m}^2/\text{C}
$$

---

### Example 2: Flux Through an Open Hemisphere with Interior and Exterior Charges

A point charge $+q$ is placed at the center of curvature of an open hemispherical surface, and another point charge $+q_0$ is placed outside the hemisphere. Find the net electric flux through the hemispherical surface.

**Idea / Strategy:** Use the superposition principle for flux and complete the symmetry. Imagine capping the open hemisphere with an identical upper hemisphere to form a closed sphere around $+q$, while analyzing the field lines of $+q_0$ separately.

**Step 1: Flux due to $+q$ at the center.**
Imagine placing an identical upper hemisphere over the given lower hemisphere to form a full closed sphere with $+q$ at its center. By Gauss's law, the total flux through the entire sphere is:

$$
\phi_{\text{sphere}} = \frac{q}{\varepsilon_0}
$$

Because $+q$ is positioned symmetrically with respect to the upper and lower hemispheres, half of the flux passes through each half:

$$
\phi_q = \frac{q}{2\varepsilon_0}
$$

**Step 2: Flux due to $+q_0$ outside.**
Every electric field line from the external charge $+q_0$ that enters the open hemispherical surface must also exit it. Therefore, the incoming flux and outgoing flux due to $+q_0$ cancel completely:

$$
\phi_{q_0} = 0
$$

**Step 3: Total flux.**
Adding both contributions gives:

$$
\phi_{\text{net}} = \phi_q + \phi_{q_0} = \frac{q}{2\varepsilon_0} + 0 = \frac{q}{2\varepsilon_0}
$$

---

### Example 3: Flux Through One Face of a Cube

A point charge $Q$ is placed at a distance $\frac{a}{2}$ directly above the center of a horizontal square surface of edge $a$. Find the electric flux through the square surface.

**Idea / Strategy:** Complete a closed, symmetric Gaussian surface around $Q$. Placing $Q$ at distance $\frac{a}{2}$ above the center of a square of side $a$ places it at the exact center of a cube of side $a$.

**Step 1:** Imagine five additional square faces of edge $a$ to form a closed cube of side $a$ with the charge $Q$ at its center.

**Step 2:** By Gauss's law, the total electric flux passing out of the entire cube is:

$$
\phi_{\text{cube}} = \frac{Q}{\varepsilon_0}
$$

**Step 3:** Because $Q$ is at the center of the cube, all 6 faces are completely symmetric with respect to $Q$. Dividing the total flux equally among the 6 faces gives the flux through the single square surface:

$$
\phi_{\text{face}} = \frac{Q}{6\varepsilon_0}
$$

---

### Example 4: Finding Enclosed Charge from Incoming and Outgoing Flux

For a closed surface, the outgoing electric flux values through three regions are $20$, $30$, and $10$ (in SI units), and the incoming electric flux through a fourth region is $15$ (in SI units). Find the net charge enclosed by the closed surface.

**Idea / Strategy:** Apply the sign convention for closed surfaces (outgoing flux is positive, incoming flux is negative) to find $\phi_{\text{net}}$, then use Gauss's law to solve for $q_{\text{in}}$.

**Step 1:** Calculate the net flux through the closed surface:

$$
\phi_{\text{net}} = (+20) + (+30) + (+10) + (-15) = 45\text{ N m}^2/\text{C}
$$

**Step 2:** Apply Gauss's law $\phi_{\text{net}} = \frac{q_{\text{in}}}{\varepsilon_0}$:

$$
45 = \frac{q_{\text{in}}}{\varepsilon_0} \implies q_{\text{in}} = 45\varepsilon_0\text{ C}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Elementary electric flux | $d\phi = \vec{E} \cdot d\vec{S} = E \, dS \cos\theta$ | Flux through small area $dS$; $\theta$ is angle between $\vec{E}$ and normal ($\text{N m}^2/\text{C}$) |
| Flux (general surface) | $\phi = \int_S \vec{E} \cdot d\vec{S} = \int_S E_n \, dS$ | Total flux over open surface $S$ ($\text{N m}^2/\text{C}$) |
| Flux (uniform field, flat area) | $\phi = \vec{E} \cdot \vec{S} = ES\cos\theta$ | Uniform $\vec{E}$ over flat area $S$ ($\text{N m}^2/\text{C}$) |
| Flux through hemisphere (uniform $\vec{E}$) | $\phi = E(\pi R^2)$ | Using projected circular area $\pi R^2$ ($\text{N m}^2/\text{C}$) |
| Gauss's law (integral form) | $\phi = \oint \vec{E} \cdot d\vec{S} = \frac{1}{\varepsilon_0} \sum_{i=1}^{n} q_i$ | Net outward flux through closed surface equals $Q_{\text{in}}/\varepsilon_0$ ($\text{N m}^2/\text{C}$) |
| Flux through one cube face (center charge) | $\phi_{\text{face}} = \frac{Q}{6\varepsilon_0}$ | Charge $Q$ at distance $a/2$ from center of square of side $a$ ($\text{N m}^2/\text{C}$) |

---

## Common Mistakes and JEE Traps

- **Trap 1: Thinking $\phi = 0$ means $\vec{E} = 0$ everywhere on the surface.**
  - *Wrong:* "The net flux through my Gaussian sphere is zero, so the electric field on the sphere must be zero."
  - *Right:* $\phi = 0$ only means the *net* enclosed charge is zero (or incoming flux equals outgoing flux). An external charge creates a nonzero $\vec{E}$ on the surface even though $\phi = 0$. Conversely, $E = 0$ everywhere on the surface *does* guarantee $\phi = 0$.

- **Trap 2: Including external charges in $Q_{\text{in}}$, or ignoring them when finding $\vec{E}$.**
  - *Wrong:* Adding outside charges to $\sum q_i$ when calculating net flux, or assuming $\vec{E}$ on the Gaussian surface depends only on interior charges.
  - *Right:* Only interior charges determine the **net flux** $\phi$, while *all* charges (inside and outside) determine the **electric field** $\vec{E}$ at points on the surface.

- **Trap 3: Measuring $\theta$ from the surface instead of the normal.**
  - *Wrong:* Using $\theta = 0^\circ$ when $\vec{E}$ is parallel to a flat sheet.
  - *Right:* $\theta$ is always the angle between $\vec{E}$ and the **normal** $\hat{n}$ to the surface. When $\vec{E}$ is parallel (grazing) to the surface, $\theta = 90^\circ$ and $\phi = 0$.

- **Trap 4: Forgetting the sign of incoming vs. outgoing flux.**
  - *Wrong:* Adding incoming and outgoing flux magnitudes together as positive numbers.
  - *Right:* For any closed surface, the normal points outward, so outgoing flux is **positive** and incoming flux is **negative**.

---

## Quick Check (Try It Yourself)

1. A point charge $Q$ is placed at the corner of a square of side $a$ (in the plane of the square). What is the electric flux through the square?

<details>
<summary>Show Answer & Explanation</summary>

The electric flux through the square is $0$.

Because the point charge $Q$ lies in the same plane as the square, the electric field vector $\vec{E}$ at every point on the square lies along the plane of the square, which is perpendicular to the area normal $d\vec{S}$ ($\theta = 90^\circ$). Thus, no electric field lines cross the square, and:

$$\phi = \int E \, dS \cos 90^\circ = 0$$

</details>

2. A hemispherical surface of radius $R$ is placed in a uniform electric field $\vec{E}$ directed parallel to its axis (perpendicular to its circular base). What is the magnitude of the electric flux passing through the curved hemispherical surface?

<details>
<summary>Show Answer & Explanation</summary>

The magnitude of the electric flux is $E\pi R^2$.

Using the projected area method for a uniform field:

$$
\phi = \int E \, dS \cos\theta = E \int dS \cos\theta = E(\pi R^2)
$$

Because the projection of the curved hemisphere onto its base is a circle of area $\pi R^2$, it intercepts the exact same number of field lines as a flat circular disc of radius $R$.

</details>

3. A closed Gaussian surface encloses charges $+5\ \mu\text{C}$ and $-2\ \mu\text{C}$, while a charge of $+10\ \mu\text{C}$ is located just outside the surface. What is the net outward electric flux through the surface?

<details>
<summary>Show Answer & Explanation</summary>

The net outward electric flux is $\frac{3 \times 10^{-6}}{\varepsilon_0}\text{ N m}^2/\text{C}$.

By Gauss's law, only the charges inside the Gaussian surface contribute to the net flux:

$$
Q_{\text{in}} = +5\ \mu\text{C} + (-2\ \mu\text{C}) = 3\ \mu\text{C} = 3 \times 10^{-6}\text{ C}
$$

The external $+10\ \mu\text{C}$ charge contributes zero net flux. Therefore:

$$
\phi = \frac{Q_{\text{in}}}{\varepsilon_0} = \frac{3 \times 10^{-6}}{\varepsilon_0}\text{ N m}^2/\text{C}
$$

</details>

