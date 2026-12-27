# Center of Mass of Continuous Mass Distributions

## Introduction

Have you ever tried balancing a wooden ruler or a cricket bat on one finger? With a uniform ruler, your finger naturally finds the exact midpoint. With a cricket bat, however, the balance point shifts toward the thicker, heavier blade. That balance point is the **center of mass (COM)** the single point that represents the average position of all the mass in an object.

![Diagram of a balancing object with center of mass C below support point P](assets/com-balance-support.webp)
*Figure: Diagram of a balancing object showing the center of mass (C) resting directly below the support point (P) for stable equilibrium.*

So far, you may have calculated the center of mass for a handful of separate point masses ($m_1, m_2, \dots, m_n$). Real-world objects like rods, rings, plates, and spheres are not made of three or four isolated dots; their mass is spread out smoothly and continuously. To find the center of mass of such **continuous mass distributions**, we replace discrete summation with integration.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- The discrete center of mass formula $\vec{r}_{cm} = \frac{1}{M}\sum m_i \vec{r}_i$
- Basic definite integration, specifically $\int x^n\,dx$ and $\int \sin\theta\,d\theta$

---

## From Discrete Particles to Continuous Bodies

Imagine taking a solid metal plate and slicing it into millions of microscopic dust specks, each with a tiny mass $dm$ located at position $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$. Because each speck is infinitesimally small, we can treat it as a point mass. Adding up the mass moments $\vec{r}\,dm$ of all these specks turns the discrete sum $\sum m_i \vec{r}_i$ into an integral $\int \vec{r}\,dm$, and the total mass $M = \sum m_i$ becomes $\int dm$.

![Plumb-line method showing intersecting vertical lines on an irregular 2D plate](assets/com-plumb-line-2d.webp)
*Figure: Experimental plumb-line setup for locating the center of mass of an irregular two-dimensional plate at the intersection of two vertical suspension lines.*

$$
M = \int dm
$$

$$
\vec{r}_{cm} = \frac{1}{M}\int \vec{r}\,dm
$$

In Cartesian coordinates, we break this vector equation into three separate scalar equations, choosing the limits of integration to cover the entire body:

$$
x_{cm} = \frac{\int x\,dm}{\int dm}, \qquad y_{cm} = \frac{\int y\,dm}{\int dm}, \qquad z_{cm} = \frac{\int z\,dm}{\int dm}
$$

Here, $(x, y, z)$ are the coordinates of the center of mass of the tiny element $dm$.

---

## Symmetry Rules: Shortcuts Before You Integrate

Before jumping into calculus, always check if the object has **symmetry**. Imagine a butterfly-shaped plate centered on the $x$-axis: for every tiny mass $dm$ at $+y$, there is an identical mass $dm$ at $-y$. Their $y$-moments cancel out completely!

1. **Axis Symmetry:** If an object has a symmetric mass distribution about the $x$-axis, then $y_{cm} = 0$. Conversely, if it is symmetric about the $y$-axis, then $x_{cm} = 0$.
2. **Uniform Bodies:** For a body with uniform density, the center of mass always lies at its **geometric center** (such as the center of a circle, square, rectangle, or sphere).

---

## Types of Mass Distributions

To evaluate $\int x\,dm$ or $\int y\,dm$, we must express the tiny mass element $dm$ in terms of a spatial coordinate like $dx$, $dA$, or $dV$. Which one we choose depends on the geometry of the body whether it is effectively 1D (like a thin wire), 2D (like a flat sheet), or 3D (like a solid block).

| Distribution Type | Symbol & Definition | Uniform Case | Differential Element | Common Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Linear mass density** | $\lambda = \text{mass per unit length}$ | $\lambda = \frac{M}{L}$ | $dm = \lambda\,dx$ | Rod, ring, circular arc |
| **Surface mass density** | $\sigma = \text{mass per unit area}$ | $\sigma = \frac{M}{A}$ | $dm = \sigma\,dA$ | Laminae: triangular, rectangular, or square plates, discs |
| **Volume mass density** | $\rho = \text{mass per unit volume}$ | $\rho = \frac{M}{V}$ | $dm = \rho\,dV$ | Solid sphere, solid cylinder, solid hemisphere |

Use the decision workflow below whenever you set up a continuous COM integral:

```mermaid
flowchart TD
    A[Choose origin and coordinate axes] --> B{Check symmetry}
    B -->|Symmetric about an axis| C[Set perpendicular COM coordinate to 0]
    B -->|No symmetry| D[Compute all required coordinates]
    C --> E{Identify body dimension}
    D --> E
    E -->|1D: Rod, ring, arc| F[Use linear density lambda and dm = lambda dx]
    E -->|2D: Plate, disc| G[Use surface density sigma and dm = sigma dA]
    E -->|3D: Sphere, cylinder| H[Use volume density rho and dm = rho dV]
    F --> I[Integrate r dm divided by M]
    G --> I
    H --> I
```

---

## Standard Derivations and Progressive Worked Examples

### Example 1: Center of Mass of a Uniform Rod

Find the center of mass of a uniform rod of mass $M$ and length $L$ lying along the $x$-axis from $x = 0$ to $x = L$.

**Idea / Strategy:** Slice the rod into tiny segments of width $dx$ at distance $x$ from the origin. Since the rod is uniform, its linear mass density is constant ($\lambda = M/L$).

1. Write the mass of the differential element $dx$ located at $(x, 0, 0)$:

$$
dm = \lambda\,dx = \frac{M}{L}\,dx
$$

2. Since the rod lies entirely on the $x$-axis, $y = 0$ and $z = 0$ for every element, so $y_{CM} = 0$ and $z_{CM} = 0$.

3. Compute $x_{CM}$ by integrating from $x = 0$ to $x = L$:

$$
x_{CM} = \frac{\int_0^L x\,dm}{\int dm} = \frac{\int_0^L x \left(\frac{M}{L}\,dx\right)}{M} = \frac{1}{L}\int_0^L x\,dx
$$

4. Evaluate the definite integral:

$$
x_{CM} = \frac{1}{L}\left[\frac{x^2}{2}\right]_0^L = \frac{1}{L}\left(\frac{L^2}{2} - 0\right) = \frac{L}{2}
$$

Thus, the coordinates of the COM of the uniform rod are $\left(\frac{L}{2}, 0, 0\right)$ right at its geometric center.

---

### Example 2: Center of Mass of a Non-Uniform Rod

A rod of length $L$ is placed along the $x$-axis between $x = 0$ and $x = L$. Its linear mass density $\lambda$ varies with distance $x$ from the origin as $\lambda = Rx$, where $R$ is a positive constant. Find the position of the center of mass of this rod.

**Idea / Strategy:** Because $\lambda$ increases with $x$, the rod gets heavier toward $x = L$, so we expect the COM to shift past $L/2$. We must integrate both $\int x\,dm$ and $\int dm$ because the total mass $M$ is not given directly.

1. Write the mass $dm$ of an element of width $dx$ at position $(x, 0, 0)$:

$$
dm = \lambda\,dx = Rx\,dx
$$

2. Note that $y_{COM} = 0$ and $z_{COM} = 0$ since the rod lies along the $x$-axis.

3. Set up the integral for $x_{COM}$ from $x = 0$ to $x = L$:

$$
x_{COM} = \frac{\int_0^L x\,dm}{\int_0^L dm} = \frac{\int_0^L x(Rx\,dx)}{\int_0^L Rx\,dx} = \frac{R\int_0^L x^2\,dx}{R\int_0^L x\,dx}
$$

4. Cancel the constant $R$ and evaluate both integrals:

$$
x_{COM} = \frac{\left[\frac{x^3}{3}\right]_0^L}{\left[\frac{x^2}{2}\right]_0^L} = \frac{\frac{L^3}{3}}{\frac{L^2}{2}} = \frac{2L}{3}
$$

Hence, the center of mass of the rod lies at $\left(\frac{2L}{3}, 0, 0\right)$, which is indeed shifted toward the heavier end.

---

### Example 3: Center of Mass of a Semicircular Ring

Find the center of mass of a uniform semicircular ring of mass $M$ and radius $R$ lying in the upper half of the $xy$-plane with its center at the origin.

**Idea / Strategy:** By symmetry about the $y$-axis, $x_{cm} = 0$. To find $y_{cm}$, choose an elemental arc of length $R\,d\theta$ at an angle $\theta$ from the positive $x$-axis, where $\theta$ varies from $0$ to $\pi$.

1. Calculate the uniform linear mass density $\lambda$ of the semicircular ring (total length $\pi R$):

$$
\lambda = \frac{M}{\pi R}
$$

2. For an elemental arc of angular width $d\theta$ at angle $\theta$, the arc length is $R\,d\theta$, so its mass is:

$$
dm = \lambda (R\,d\theta) = \frac{M}{\pi R}(R\,d\theta) = \frac{M}{\pi}\,d\theta
$$

3. The $y$-coordinate of this elemental arc is $y = R\sin\theta$. Substitute $y$ and $dm$ into $y_{cm} = \frac{1}{M}\int y\,dm$:

$$
y_{cm} = \frac{1}{M}\int_0^\pi (R\sin\theta)\left(\frac{M}{\pi}\,d\theta\right) = \frac{R}{\pi}\int_0^\pi \sin\theta\,d\theta
$$

4. Evaluate the integral:

$$
y_{cm} = \frac{R}{\pi}\left[-\cos\theta\right]_0^\pi = \frac{R}{\pi}\left(-\cos\pi - (-\cos 0)\right) = \frac{R}{\pi}(1 + 1) = \frac{2R}{\pi}
$$

Thus, the COM of a uniform semicircular ring is at $\left(0, \frac{2R}{\pi}\right)$. Notice that this point lies outside the wire itself!

---

### Example 4: Center of Mass of a Semicircular Disc

Find the center of mass of a uniform semicircular disc of mass $M$ and radius $R$ lying in the upper half of the $xy$-plane with its center at the origin.

![Diagram showing the centroid of a uniform semicircular disc](assets/com-semicircular-disc.webp)
*Figure: Diagram of a uniform semicircular disc illustrating its center of mass located along the vertical axis of symmetry above the flat base.*

**Idea / Strategy:** By symmetry about the $y$-axis, $x_{cm} = 0$. Instead of using double integrals, build the disc out of thin concentric semicircular rings of radius $x$ and width $dx$ (from $x = 0$ to $x = R$), using the result we just proved in Example 3 for each elemental ring!

1. Calculate the uniform surface mass density $\sigma$ of the semicircular disc (total area $\frac{1}{2}\pi R^2$):

$$
\sigma = \frac{M}{\frac{1}{2}\pi R^2} = \frac{2M}{\pi R^2}
$$

2. Consider an elemental semicircular ring of radius $x$ and thickness $dx$. Its area is $dA = (\pi x)\,dx$, so its mass is:

$$
dm = \sigma\,dA = \frac{2M}{\pi R^2}(\pi x\,dx) = \frac{2Mx}{R^2}\,dx
$$

3. From Example 3, the center of mass of a semicircular ring of radius $x$ lies on the $y$-axis at $y_{\text{ring}} = \frac{2x}{\pi}$.

4. Integrate $y_{\text{ring}}\,dm$ from $x = 0$ to $x = R$:

$$
y_{cm} = \frac{1}{M}\int_0^R y_{\text{ring}}\,dm = \frac{1}{M}\int_0^R \left(\frac{2x}{\pi}\right)\left(\frac{2Mx}{R^2}\,dx\right) = \frac{4}{\pi R^2}\int_0^R x^2\,dx
$$

5. Evaluate the integral:

$$
y_{cm} = \frac{4}{\pi R^2}\left[\frac{x^3}{3}\right]_0^R = \frac{4}{\pi R^2}\left(\frac{R^3}{3}\right) = \frac{4R}{3\pi}
$$

Thus, the COM of a uniform semicircular disc is at $\left(0, \frac{4R}{3\pi}\right)$.

---

### Example 5: Center of Mass of a Solid Hemisphere

Find the center of mass of a uniform solid hemisphere of mass $M$ and radius $R$ resting with its flat base on the $xz$-plane and centered at the origin (extending along $+y$).

**Idea / Strategy:** By symmetry about the $y$-axis, $x_{cm} = 0$ and $z_{cm} = 0$. Slice the hemisphere horizontally into thin elemental discs of width $dy$ at a distance $y$ from the center, where $y$ goes from $0$ to $R$.

1. Calculate the uniform volume mass density $\rho$ of the solid hemisphere (total volume $\frac{2}{3}\pi R^3$):

$$
\rho = \frac{M}{\frac{2}{3}\pi R^3} = \frac{3M}{2\pi R^3}
$$

2. At height $y$ above the base, the radius $r$ of the elemental disc satisfies $r^2 + y^2 = R^2$, so $r = \sqrt{R^2 - y^2}$. The volume of this elemental disc of thickness $dy$ is:

$$
dV = \pi r^2\,dy = \pi (R^2 - y^2)\,dy
$$

3. The mass $dm$ of the elemental disc is:

$$
dm = \rho\,dV = \frac{3M}{2\pi R^3}\pi (R^2 - y^2)\,dy = \frac{3M}{2R^3}(R^2 - y^2)\,dy
$$

4. Since every point on this horizontal disc is at height $y$, substitute $dm$ into $y_{cm} = \frac{1}{M}\int_0^R y\,dm$:

$$
y_{cm} = \frac{1}{M}\int_0^R y \left[\frac{3M}{2R^3}(R^2 - y^2)\,dy\right] = \frac{3}{2R^3}\int_0^R (R^2 y - y^3)\,dy
$$

5. Evaluate the definite integral:

$$
y_{cm} = \frac{3}{2R^3}\left[\frac{R^2 y^2}{2} - \frac{y^4}{4}\right]_0^R = \frac{3}{2R^3}\left(\frac{R^4}{2} - \frac{R^4}{4}\right) = \frac{3}{2R^3}\left(\frac{R^4}{4}\right) = \frac{3R}{8}
$$

Thus, the COM of a uniform solid hemisphere lies along its axis of symmetry at a distance $\frac{3R}{8}$ from the flat base.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| **COM Position Vector** | $\vec{r}_{cm} = \frac{1}{M}\int \vec{r}\,dm$ | Position of COM ($\text{m}$), with $M = \int dm$ ($\text{kg}$) |
| **Cartesian COM** | $x_{cm} = \frac{\int x\,dm}{\int dm}$, $y_{cm} = \frac{\int y\,dm}{\int dm}$, $z_{cm} = \frac{\int z\,dm}{\int dm}$ | Scalar COM coordinates ($\text{m}$) |
| **Linear Mass Density** | $\lambda = \frac{dm}{dx}$ (uniform: $\lambda = \frac{M}{L}$) | Mass per unit length ($\text{kg/m}$) |
| **Surface Mass Density** | $\sigma = \frac{dm}{dA}$ (uniform: $\sigma = \frac{M}{A}$) | Mass per unit area ($\text{kg/m}^2$) |
| **Volume Mass Density** | $\rho = \frac{dm}{dV}$ (uniform: $\rho = \frac{M}{V}$) | Mass per unit volume ($\text{kg/m}^3$) |
| **Uniform Rod** | $x_{CM} = \frac{L}{2}$ | Distance from one end ($\text{m}$) |
| **Non-Uniform Rod ($\lambda = Rx$)** | $x_{COM} = \frac{2L}{3}$ | Distance from origin $x = 0$ ($\text{m}$) |
| **Semicircular Ring** | $y_{cm} = \frac{2R}{\pi}$ | Height above center along symmetry axis ($\text{m}$) |
| **Semicircular Disc** | $y_{cm} = \frac{4R}{3\pi}$ | Height above center along symmetry axis ($\text{m}$) |
| **Solid Hemisphere** | $y_{cm} = \frac{3R}{8}$ | Height above flat base along symmetry axis ($\text{m}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to integrate $dm$ in the denominator for non-uniform bodies:**
   - **Wrong:** Writing $x_{cm} = \frac{1}{M}\int x\lambda\,dx$ and assuming $M = \lambda L$ when $\lambda$ varies with $x$.
   - **Right:** Always compute the total mass as $M = \int dm = \int \lambda\,dx$ (just like in Example 2, where $M = \int_0^L Rx\,dx = \frac{1}{2}RL^2$).

2. **Using the wrong $y$-coordinate for an extended elemental strip or ring:**
   - **Wrong:** Taking $y = x$ for the elemental semicircular ring of radius $x$ when deriving the COM of a semicircular disc.
   - **Right:** You must use the **COM coordinate of the element itself**! For a semicircular ring of radius $x$, its COM is at $y_{\text{ring}} = \frac{2x}{\pi}$, not at $x$.

3. **Mixing up the semicircular ring, semicircular disc, and solid hemisphere formulas:**
   - **Wrong:** Using $\frac{2R}{\pi}$ for a semicircular disc or $\frac{4R}{3\pi}$ for a solid hemisphere.
   - **Right:** Keep a quick sanity check on the fractions: $\frac{2R}{\pi} \approx 0.64R$ (ring: all mass is at the rim), $\frac{4R}{3\pi} \approx 0.42R$ (disc: mass is spread inward), and $\frac{3R}{8} = 0.375R$ (solid hemisphere: even more mass is concentrated near the wide base).

---

## Quick Check (Try It Yourself)

1. A uniform rod of length $6\text{ m}$ lies along the $x$-axis from $x = 2\text{ m}$ to $x = 8\text{ m}$. What is the $x$-coordinate of its center of mass?

<details>
<summary>Show Answer & Explanation</summary>

By symmetry, the center of mass of a uniform rod lies at its geometric midpoint:

$$x_{CM} = \frac{2 + 8}{2} = 5\text{ m}$$

You can also verify this by integrating $\frac{1}{L}\int_2^8 x\,dx = \frac{1}{6}\left[\frac{x^2}{2}\right]_2^8 = \frac{64 - 4}{12} = 5\text{ m}$.

</details>

2. A uniform semicircular wire of radius $R$ and a uniform semicircular disc of the same radius $R$ both lie in the $xy$-plane with their centers at the origin and flat edges along the $x$-axis. Which one has its center of mass higher along the $y$-axis?

<details>
<summary>Show Answer & Explanation</summary>

The **semicircular wire (ring)** has its COM higher along the $y$-axis.

- For the semicircular ring: $y_{cm} = \frac{2R}{\pi} \approx 0.637R$.
- For the semicircular disc: $y_{cm} = \frac{4R}{3\pi} \approx 0.424R$.

Intuitively, all the mass of the ring sits at the outer rim (distance $R$), whereas the disc has substantial area and therefore mass close to the $x$-axis, pulling its COM downward.

</details>

3. A non-uniform rod of length $L$ lies along the $x$-axis from $x = 0$ to $x = L$ with linear mass density $\lambda = kx^2$ (where $k$ is a positive constant). Find $x_{cm}$.

<details>
<summary>Show Answer & Explanation</summary>

Using $dm = \lambda\,dx = kx^2\,dx$:

$$
x_{cm} = \frac{\int_0^L x(kx^2\,dx)}{\int_0^L kx^2\,dx} = \frac{\int_0^L x^3\,dx}{\int_0^L x^2\,dx} = \frac{\left[\frac{x^4}{4}\right]_0^L}{\left[\frac{x^3}{3}\right]_0^L} = \frac{L^4 / 4}{L^3 / 3} = \frac{3L}{4}
$$

</details>

