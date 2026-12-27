## Introduction

Real-world objects are rarely single, simple shapes like a lone sphere or a uniform rod. A hammer combines a wooden handle with a heavy steel head, an airplane wing has cutouts for fuel tanks and landing gear, and machine parts often have holes drilled through them. Finding the **center of mass (COM)** of such combined or hollowed-out shapes is essential for predicting how they balance, rotate, or move under external forces.

![Diagram showing intersecting plumb lines on a flat 2D shape meeting at its center of mass](assets/com-plumb-line-2d.webp)
*Figure: Intersecting vertical plumb lines drawn from different suspension points on an irregular flat lamina meet at a single balance point, the center of mass.*

Think of balancing a broom on your finger. You do not need to integrate over every wood fiber and bristle separately. Instead, you can treat the handle as one lump of mass at its midpoint and the brush as another lump of mass at its midpoint, and then find the balance point between those two lumps. Similarly, if you punch a hole out of a cardboard disc, the balance point shifts away from the hole just as if you removed a weight from one side of a seesaw.

**Prerequisites:** Before starting, you should be comfortable with:
- The discrete center of mass formula for point masses in Cartesian coordinates.
- Symmetry arguments for uniform bodies (for a uniform body, the COM lies at its geometric center, and if mass is symmetric about an axis, the perpendicular COM coordinate is zero).
- Surface mass density $\sigma = \frac{M}{A}$ for flat two-dimensional plates (laminae).

---

## Center of Mass of Composite Bodies

Suppose you glue or join two uniform bodies together for instance, a circular disc and a square plate. Integrating over the entire combined shape from scratch would be tedious. Fortunately, we can use a much simpler two-step idea.

![Diagram illustrating how to find the center of mass of an L-shaped lamina by splitting it into two rectangles](assets/composite-l-shape-com.webp)
*Figure: An L-shaped composite lamina is divided into two rectangles in two different ways, and the intersection O of the lines AB and CD joining the component centers locates the overall center of mass.*

Every uniform component body behaves, for the purpose of locating the overall COM, as if its entire mass were concentrated at a single point: **its own center of mass**. Once each component is replaced by a point mass at its own COM, the problem reduces to finding the COM of discrete point masses!

If body 1 has mass $m_1$ with its COM at $(x_1, y_1)$ and body 2 has mass $m_2$ with its COM at $(x_2, y_2)$, then the coordinates $(x_c, y_c)$ of the composite body's center of mass are:

$$
x_c = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}
$$

$$
y_c = \frac{m_1 y_1 + m_2 y_2}{m_1 + m_2}
$$

This extends naturally to any number of components by summing $m_i x_i$ and $m_i y_i$ in the numerator and $m_i$ in the denominator.

```mermaid
flowchart TD
    A["Identify the shape type"] --> B["Composite Body (parts joined together)"]
    A --> C["Truncated Body (cavity or cutout removed)"]
    B --> B1["1. Choose a convenient coordinate origin"]
    B1 --> B2["2. Find mass m_i and COM (x_i, y_i) of each part"]
    B2 --> B3["3. Treat each part as a point mass at its COM"]
    B3 --> B4["4. Compute x_c and y_c using weighted average"]
    C --> C1["1. Choose origin at original body's COM if symmetric"]
    C1 --> C2["2. Find m_ob, x_ob for original and m_rp, x_rp for removed part"]
    C2 --> C3["3. Find remaining mass m_tb = m_ob - m_rp"]
    C3 --> C4["4. Apply superposition: m_tb x_tb + m_rp x_rp = m_ob x_ob"]
```

*Figure: Decision workflow for locating the center of mass of composite and truncated bodies.*

### Example 1: Uniform Disc Joined to a Uniform Square Plate

A uniform circular disc of radius $r$ is joined edge-to-edge to a uniform square plate of side $2r$. Both have the same uniform surface mass density $\sigma$. Choose the origin $O$ at the leftmost point of the disc, with the $x$-axis passing horizontally through the centers of both shapes and the $y$-axis tangent to the disc at $O$. Find the coordinates of the center of mass of the composite body.

**Idea / Strategy:** Replace both the disc and the square plate by equivalent point masses located at their respective geometric centers, express their masses in terms of $\sigma$ and their areas, and then apply the two-particle COM formula.

**Step 1: Find the mass and COM of the disc.**

The area of a disc of radius $r$ is $\pi r^2$, so its mass is:

$$
m_d = \sigma \pi r^2
$$

Since the disc is tangent to the $y$-axis at $O$ and extends to $x = 2r$, its geometric center lies at:

$$
x_d = r, \quad y_d = 0
$$

**Step 2: Find the mass and COM of the square plate.**

The square plate has side $2r$, so its area is $(2r)^2 = 4r^2$ and its mass is:

$$
m_p = \sigma (4r^2) = 4\sigma r^2
$$

The square plate starts where the disc ends ($x = 2r$) and extends to $x = 4r$. Its geometric center lies halfway across its width and centered on the $x$-axis:

$$
x_p = 2r + r = 3r, \quad y_p = 0
$$

**Step 3: Compute the composite center of mass $(x_c, y_c)$.**

Substitute $m_d$, $m_p$, $x_d$, and $x_p$ into the $x$-coordinate formula:

$$
x_c = \frac{m_d x_d + m_p x_p}{m_d + m_p} = \frac{(\sigma \pi r^2)(r) + (4\sigma r^2)(3r)}{\sigma \pi r^2 + 4\sigma r^2}
$$

Factor out $\sigma r^2$ from both the numerator and denominator and cancel it:

$$
x_c = \frac{\sigma r^3 (\pi + 12)}{\sigma r^2 (\pi + 4)} = \frac{r(\pi + 12)}{\pi + 4}
$$

For the $y$-coordinate, both $y_d = 0$ and $y_p = 0$ (and the system is symmetric about the $x$-axis):

$$
y_c = \frac{m_d y_d + m_p y_p}{m_d + m_p} = 0
$$

Therefore, the center of mass of the composite body is at $\left(\frac{r(\pi + 12)}{\pi + 4}, 0\right)$.

---

## Center of Mass of Truncated Bodies (Cavity Problems)

A **truncated body** is formed by removing a portion (creating a cavity or cutout) from a larger body. At first glance, the remaining shape looks awkward to analyze directly.

We solve cavity problems cleanly using the **superposition principle**: if we take the truncated body and put the removed portion back into its exact original place, we recover the original intact body!

Keeping the coordinate frame fixed, let:
- $m_{tb}$ and $x_{tb}$ be the mass and COM $x$-coordinate of the **truncated body**,
- $m_{rp}$ and $x_{rp}$ be the mass and COM $x$-coordinate of the **removed portion**,
- $m_{ob}$ and $x_{ob}$ be the mass and COM $x$-coordinate of the **original body**.

Because the truncated body and the removed portion together form the original body, their combined mass moments equal the mass moment of the original body:

$$
m_{tb} x_{tb} + m_{rp} x_{rp} = m_{ob} x_{ob}
$$

Solving for $x_{tb}$ gives the working formula for truncated bodies:

$$
x_{tb} = \frac{m_{ob} x_{ob} - m_{rp} x_{rp}}{m_{tb}}
$$

Here, the mass of the truncated body is simply $m_{tb} = m_{ob} - m_{rp}$. The exact same relation holds for the $y$-coordinate $y_{tb}$. Notice how clean this is: the removed portion enters with a minus sign, just like a negative mass!

### Example 2: Uniform Disc with a Tangential Circular Cavity

A uniform circular disc of radius $r$ and surface mass density $\sigma$ has a smaller circular disc of radius $\frac{r}{2}$ removed tangentially from its right side (so the cavity's rim touches the center of the original disc and the outer rim of the original disc). Find the center of mass of the remaining truncated disc.

**Idea / Strategy:** Place the origin $O$ at the center of the original disc so that $x_{ob} = 0$, express the masses of the original disc, removed disc, and truncated disc using $\sigma$, and apply the superposition equation.

**Step 1: Set up the coordinates and find the masses.**

Place the origin $O$ at the center of the original disc of radius $r$, with the $x$-axis passing through the center of the removed circular portion.

- Mass of the original body:

$$
m_{ob} = \sigma \pi r^2
$$

- Mass of the removed portion (radius $\frac{r}{2}$):

$$
m_{rp} = \sigma \pi \left(\frac{r}{2}\right)^2 = \frac{\sigma \pi r^2}{4}
$$

- Mass of the truncated body:

$$
m_{tb} = m_{ob} - m_{rp} = \sigma \left\{\pi \left(r^2 - \frac{r^2}{4}\right)\right\} = \frac{3\sigma \pi r^2}{4}
$$

**Step 2: Locate the individual centers of mass.**

- The original disc is centered at the origin:

$$
x_{ob} = 0
$$

- The removed disc of radius $\frac{r}{2}$ lies between $x = 0$ and $x = r$, so its center is at:

$$
x_{rp} = \frac{r}{2}
$$

**Step 3: Apply the superposition formula.**

Substitute these values into $x_{tb} = \frac{m_{ob} x_{ob} - m_{rp} x_{rp}}{m_{tb}}$:

$$
x_{tb} = \frac{(\sigma \pi r^2)(0) - \left(\frac{\sigma \pi r^2}{4}\right)\left(\frac{r}{2}\right)}{\frac{3\sigma \pi r^2}{4}}
$$

Cancel $\sigma \pi r^2$ from the numerator and denominator:

$$
x_{tb} = \frac{-\frac{r}{8}}{\frac{3}{4}} = -\frac{r}{8} \times \frac{4}{3} = -\frac{r}{6}
$$

By symmetry about the $x$-axis, $y_{tb} = 0$. Thus, the center of mass of the truncated disc lies at $\left(-\frac{r}{6}, 0\right)$ shifted to the left, away from the cavity, as expected!

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Surface mass density | $\sigma = \frac{M}{A}$ | Mass per unit area of a uniform lamina ($\text{kg/m}^2$) |
| Composite body COM ($x$) | $x_c = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$ | $x$-coordinate of COM for two joined bodies ($\text{m}$) |
| Composite body COM ($y$) | $y_c = \frac{m_1 y_1 + m_2 y_2}{m_1 + m_2}$ | $y$-coordinate of COM for two joined bodies ($\text{m}$) |
| Superposition balance | $m_{tb} x_{tb} + m_{rp} x_{rp} = m_{ob} x_{ob}$ | Mass moment balance linking truncated, removed, and original bodies ($\text{kg}\cdot\text{m}$) |
| Truncated body COM ($x$) | $x_{tb} = \frac{m_{ob} x_{ob} - m_{rp} x_{rp}}{m_{tb}}$ | $x$-coordinate of COM after removing a cavity, where $m_{tb} = m_{ob} - m_{rp}$ ($\text{m}$) |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| **Using $m_{ob}$ in the denominator of the cavity formula:** Writing $x_{tb} = \frac{m_{ob} x_{ob} - m_{rp} x_{rp}}{m_{ob}}$. | Always divide by the **remaining mass** $m_{tb} = m_{ob} - m_{rp}$, because the truncated body only has mass $m_{tb}$. |
| **Averaging coordinates without weighting by mass/area:** Writing $x_c = \frac{x_1 + x_2}{2}$ for a disc and square of different areas. | Always weight each COM coordinate by its mass (or area, when $\sigma$ is uniform): $x_c = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$. |
| **Forgetting that cavity radius scales mass quadratically:** Assuming a hole of radius $r/2$ removes half the mass of a disc of radius $r$. | For a uniform 2D lamina, mass is proportional to **area** ($\pi R^2$), so halving the radius gives $\frac{1}{4}$ of the original mass. |

---

## Quick Check (Try It Yourself)

**Question 1:** Two uniform square plates of the same material and thickness have sides $a$ and $2a$. They are placed side-by-side along the $x$-axis, symmetric about the $x$-axis, with the smaller plate spanning $x = 0$ to $x = a$ and the larger plate spanning $x = a$ to $x = 3a$. Find $x_c$ of the composite plate.

<details>
<summary>Show Answer & Explanation</summary>

Let $\sigma$ be the uniform surface mass density.
- Smaller square: $m_1 = \sigma a^2$, with COM at $x_1 = \frac{a}{2}$.
- Larger square: $m_2 = \sigma (2a)^2 = 4\sigma a^2$, with COM at $x_2 = a + a = 2a$.

Using the composite COM formula:

$$
x_c = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \frac{\sigma a^2 \left(\frac{a}{2}\right) + 4\sigma a^2 (2a)}{\sigma a^2 + 4\sigma a^2} = \frac{\frac{17}{2} a}{5} = \frac{17a}{10}
$$

</details>

**Question 2:** A uniform circular disc of radius $R$ has a concentric circular hole of radius $\frac{R}{2}$ cut out from its center. Where does the center of mass of the remaining annular disc lie?

<details>
<summary>Show Answer & Explanation</summary>

Choose the origin at the center of the original disc, so $x_{ob} = 0$ and $y_{ob} = 0$. Because the hole is concentric, its COM is also at the origin: $x_{rp} = 0$ and $y_{rp} = 0$.

Applying $x_{tb} = \frac{m_{ob} x_{ob} - m_{rp} x_{rp}}{m_{tb}}$ gives:

$$
x_{tb} = \frac{m_{ob}(0) - m_{rp}(0)}{m_{tb}} = 0
$$

Similarly, $y_{tb} = 0$. The center of mass remains at the geometric center of the original disc (note that the COM lies inside the empty hole, not on the material itself).

</details>

**Question 3:** A uniform square plate of side $2a$ is centered at the origin $(0, 0)$. A circular disc of radius $\frac{a}{2}$ is removed from it with the cavity's center at $\left(\frac{a}{2}, 0\right)$. Find the $x$-coordinate of the center of mass of the remaining plate.

<details>
<summary>Show Answer & Explanation</summary>

Let $\sigma$ be the uniform surface mass density:
- Original square plate: $m_{ob} = \sigma (2a)^2 = 4\sigma a^2$, $x_{ob} = 0$.
- Removed circular disc: $m_{rp} = \sigma \pi \left(\frac{a}{2}\right)^2 = \frac{\sigma \pi a^2}{4}$, $x_{rp} = \frac{a}{2}$.
- Truncated plate: $m_{tb} = m_{ob} - m_{rp} = \sigma a^2 \left(4 - \frac{\pi}{4}\right) = \frac{\sigma a^2 (16 - \pi)}{4}$.

Using the superposition formula:

$$
x_{tb} = \frac{m_{ob} x_{ob} - m_{rp} x_{rp}}{m_{tb}} = \frac{0 - \left(\frac{\sigma \pi a^2}{4}\right)\left(\frac{a}{2}\right)}{\frac{\sigma a^2 (16 - \pi)}{4}} = -\frac{\pi a}{2(16 - \pi)}
$$

</details>

