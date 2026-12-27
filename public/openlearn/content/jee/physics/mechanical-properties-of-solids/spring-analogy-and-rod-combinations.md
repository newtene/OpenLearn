# Spring Analogy and Rod Combinations

## Introduction

When you pull on a steel wire or hang a heavy load from a metal rod, it stretches even if the change in length is too small to see with the naked eye. In mechanics, we already have a powerful toolkit for analyzing elastic stretching: **springs**, which obey Hooke's law ($F = kx$), combine easily in series and parallel, and store elastic potential energy ($\frac{1}{2}kx^2$).

Think of any solid elastic rod as an **extremely stiff spring**. Just like a coil spring in a suspension system or a bungee cord, a metal rod resists stretching with a restoring force proportional to its extension. By mapping every elastic rod to an equivalent spring, complex multi-rod structures and impact-loading problems become straightforward spring-network problems.

**Prerequisites:**
- Definition of longitudinal stress ($\frac{F}{A}$) and longitudinal strain ($\frac{\Delta l}{l}$)
- Young's modulus ($Y = \frac{\text{Stress}}{\text{Strain}}$) within the elastic limit
- Work-energy theorem and conservation of mechanical energy

---

## Analogy of a Rod as a Spring

Before writing down the equivalence, let us see why a solid rod behaves like a spring. At the microscopic level, atoms in a solid sit in equilibrium positions held together by interatomic forces, which act like tiny springs connecting neighbouring atoms. When an external tensile force $F$ pulls on the rod, the atoms are displaced slightly from equilibrium, generating an internal restoring force equal in magnitude to $F$.

![Diagram illustrating Hooke's law for an elastic spring under applied force and extension](assets/hookes-law-spring.webp)
*Figure: Hooke's law relationship between applied force and extension for an elastic spring, directly analogous to a stretched solid rod with equivalent stiffness k = AY/l.*

Within the elastic limit, Young's modulus $Y$ relates normal stress to longitudinal strain:

$$
Y = \frac{\text{Stress}}{\text{Strain}} = \frac{F / A}{\Delta l / l} = \frac{Fl}{A \Delta l}
$$

Rearranging this equation to isolate the applied force $F$ in terms of the extension $\Delta l$ gives:

$$
F = \left(\frac{AY}{l}\right) \Delta l
$$

Compare this directly with Hooke's law for an ideal spring, $F = k \Delta l$. The quantity multiplying $\Delta l$ is constant for a given rod:

$$
k = \frac{AY}{l}
$$

Here, $k$ is the **equivalent spring constant** of the rod. Unlike $Y$ (which depends only on the material), the equivalent spring constant $k$ depends on **both**:
1. **Material property:** Young's modulus $Y$ (stiffer materials give larger $k$).
2. **Geometry of the rod:** cross-sectional area $A$ (thicker rods are stiffer, larger $k$) and natural length $l$ (longer rods stretch more easily for the same force, smaller $k$).

Because the rod behaves identically to a spring of stiffness $k = \frac{AY}{l}$, the **elastic potential energy (strain energy)** stored in the stretched rod for an extension $x = \Delta l$ is also given by the spring formula:

$$
U = \frac{1}{2} k x^2 = \frac{1}{2} \left(\frac{AY}{l}\right) x^2
$$

---

## Combinations of Rods Mapped to Spring Networks

When multiple rods of different materials or dimensions are joined together, we can replace each rod $i$ with an equivalent spring of spring constant $K_i = \frac{A_i Y_i}{l_i}$, and then apply standard series and parallel spring rules.

```mermaid
flowchart TD
    A["Rod Network"] --> B["Replace each rod with spring K_i = A_i Y_i / l_i"]
    B --> C{"How are rods connected?"}
    C -->|"End-to-end (same force)"| D["Series: 1/K_eq = 1/K_1 + 1/K_2"]
    C -->|"Side-by-side (same extension)"| E["Parallel: K_eq = K_a + K_b"]
    D --> F["Reduce step-by-step to single K_eq"]
    E --> F
```

### Rods in Series

When two rods are joined end-to-end say, Rod 1 with parameters $(A_1, Y_1, l_1)$ and Rod 2 with parameters $(A_2, Y_2, l_2)$ and a force $F$ pulls on the free end, **both rods experience the same tension $F$** (assuming massless rods). The total extension is the sum of the individual extensions: $\Delta l_{\text{total}} = \Delta l_1 + \Delta l_2$.

![Schematic of two springs connected in series supporting a load](assets/springs-in-series.webp)
*Figure: Two springs connected end-to-end in series, representing two rods of constants K1 and K2 experiencing the same tension and adding extensions.*

Replacing the two rods with two springs in series having spring constants:

$$
K_1 = \frac{A_1 Y_1}{l_1}, \qquad K_2 = \frac{A_2 Y_2}{l_2}
$$

Since $\Delta l_{\text{total}} = \frac{F}{K_{\text{eq}}} = \frac{F}{K_1} + \frac{F}{K_2}$, dividing by $F$ gives:

$$
\frac{1}{K_{\text{eq}}} = \frac{1}{K_1} + \frac{1}{K_2}
$$

Solving for $K_{\text{eq}}$ in terms of $K_1$ and $K_2$:

$$
K_{\text{eq}} = \frac{K_1 K_2}{K_1 + K_2}
$$

Now substitute $K_1 = \frac{A_1 Y_1}{l_1}$ and $K_2 = \frac{A_2 Y_2}{l_2}$:

$$
\frac{1}{K_{\text{eq}}} = \frac{l_1}{A_1 Y_1} + \frac{l_2}{A_2 Y_2} = \frac{A_2 Y_2 l_1 + A_1 Y_1 l_2}{A_1 A_2 Y_1 Y_2}
$$

Inverting this expression gives the equivalent spring constant directly in terms of rod geometry and material properties:

$$
K_{\text{eq}} = \frac{A_1 A_2 Y_1 Y_2}{A_1 Y_1 l_2 + A_2 Y_2 l_1}
$$

### Rods in Parallel and Mixed Networks

When two elastic branches are connected side-by-side between a rigid support at the top and a rigid horizontal bar at the bottom, both branches undergo the **same extension** $x$, while the total applied load $F$ splits between them ($F = F_{\text{left}} + F_{\text{right}}$). Therefore, springs in parallel add directly:

![Schematic of two springs connected in parallel supporting a load](assets/springs-in-parallel.webp)
*Figure: Two springs connected side-by-side in parallel, representing elastic branches that undergo equal extension and share the total load.*

$$
K_{\text{parallel}} = K_{\text{left}} + K_{\text{right}}
$$

Consider a **mixed series-parallel rod-spring system**:
- The **left branch** consists of two rods in series: $(A_1, Y_1, l_1)$ and $(A_2, Y_2, l_2)$, with spring constants $K_1 = \frac{A_1 Y_1}{l_1}$ and $K_2 = \frac{A_2 Y_2}{l_2}$.
- The **right branch** consists of a single rod: $(A_3, Y_3, l_3)$, with spring constant $K_3 = \frac{A_3 Y_3}{l_3}$.
- Both branches are attached to a common rigid support at the top and a horizontal bar at the bottom pulled downward by a force $F$.

To find the equivalent spring constant of the entire mixed network:
1. First combine the two series springs in the left branch:

$$
K_{12} = \frac{K_1 K_2}{K_1 + K_2}
$$

2. Since the combined left branch ($K_{12}$) is in parallel with the right branch ($K_3$), add their spring constants:

$$
K_{\text{eq}} = K_{12} + K_3 = \frac{K_1 K_2}{K_1 + K_2} + K_3
$$

---

## Progressive Worked Examples

### Example 1: Equivalent Stiffness of Two Rods in Series

Two uniform rods are joined end-to-end and suspended vertically. Rod 1 has cross-sectional area $A$, length $l$, and Young's modulus $Y$. Rod 2 has cross-sectional area $2A$, length $l$, and Young's modulus $2Y$. Find the equivalent spring constant $K_{\text{eq}}$ of the combination.

**Idea / Strategy:** Convert each rod into its equivalent spring using $k = \frac{AY}{l}$, then combine the two springs in series using $K_{\text{eq}} = \frac{K_1 K_2}{K_1 + K_2}$.

**Step 1:** Find the equivalent spring constant of each rod:

$$
K_1 = \frac{A_1 Y_1}{l_1} = \frac{AY}{l}
$$

$$
K_2 = \frac{A_2 Y_2}{l_2} = \frac{(2A)(2Y)}{l} = \frac{4AY}{l} = 4K_1
$$

**Step 2:** Apply the series combination formula:

$$
K_{\text{eq}} = \frac{K_1 K_2}{K_1 + K_2} = \frac{K_1 (4K_1)}{K_1 + 4K_1} = \frac{4K_1^2}{5K_1} = \frac{4}{5} K_1
$$

**Step 3:** Substitute $K_1 = \frac{AY}{l}$:

$$
K_{\text{eq}} = \frac{4AY}{5l}
$$

---

### Example 2: Mixed Series-Parallel Rod-Spring Network

A rigid horizontal bar is supported from a ceiling by two vertical branches and pulled downward by a force $F$. The left branch has two rods in series with equivalent spring constants $K_1 = 6k$ and $K_2 = 3k$. The right branch has a single rod with equivalent spring constant $K_3 = 2k$. Find the equivalent spring constant $K_{\text{eq}}$ of the entire system and the total downward displacement $x$ of the bar.

**Idea / Strategy:** Reduce the series branch first to get $K_{12}$, then add $K_3$ in parallel, and finally use $F = K_{\text{eq}} x$.

**Step 1:** Combine the series rods in the left branch:

$$
K_{12} = \frac{K_1 K_2}{K_1 + K_2} = \frac{(6k)(3k)}{6k + 3k} = \frac{18k^2}{9k} = 2k
$$

**Step 2:** Combine the left branch ($K_{12}$) in parallel with the right branch ($K_3$):

$$
K_{\text{eq}} = K_{12} + K_3 = 2k + 2k = 4k
$$

**Step 3:** Find the downward displacement $x$ under force $F$:

$$
x = \frac{F}{K_{\text{eq}}} = \frac{F}{4k}
$$

---

### Example 3: Ball Dropped onto a Massless Hanger Attached to Two Series Rods

A ball of mass $m$ drops from a height $h$ and sticks to a massless hanger attached to the bottom of two massless rods connected in series, with parameters $(A_1, Y_1, l_1)$ and $(A_2, Y_2, l_2)$. Neglecting overturning, find:
1. The equivalent spring constant $K_{\text{eq}}$ of the rod system.
2. The maximum extension $x_{\max}$ in the rod system, expressed in terms of $K_{\text{eq}}$.

**Idea / Strategy:** Replace the two series rods by a single equivalent spring of constant $K_{\text{eq}}$. At the instant of maximum extension $x$, the ball comes momentarily to rest, so all lost gravitational potential energy is converted into elastic potential energy of the equivalent spring.

**Step 1: Find the equivalent spring constant $K_{\text{eq}}$**

The individual spring constants of the two rods are:

$$
K_1 = \frac{A_1 Y_1}{l_1}, \qquad K_2 = \frac{A_2 Y_2}{l_2}
$$

Since the rods are in series:

$$
K_{\text{eq}} = \frac{K_1 K_2}{K_1 + K_2} = \frac{A_1 A_2 Y_1 Y_2}{A_1 Y_1 l_2 + A_2 Y_2 l_1}
$$

**Step 2: Apply conservation of mechanical energy**

The ball falls a total vertical distance of $(h + x)$ from its release point to the lowest point of maximum extension $x$. At both the initial release point and the lowest point, the kinetic energy is zero. Equating the loss in gravitational potential energy to the gain in elastic potential energy:

$$
mg(h + x) = \frac{1}{2} K_{\text{eq}} x^2
$$

Notice that $K_{\text{eq}} = \frac{K_1 K_2}{K_1 + K_2}$, so this is equivalent to:

$$
mg(h + x) = \frac{1}{2} \left(\frac{K_1 K_2}{K_1 + K_2}\right) x^2
$$

**Step 3: Solve the quadratic equation for $x$**

Multiply both sides by $2$ and rearrange into standard quadratic form:

$$
2mgh + 2mgx = K_{\text{eq}} x^2
$$

$$
K_{\text{eq}} x^2 - 2mgx - 2mgh = 0
$$

Apply the quadratic formula $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ with $a = K_{\text{eq}}$, $b = -2mg$, and $c = -2mgh$:

$$
x = \frac{2mg \pm \sqrt{4m^2 g^2 + 8mgh K_{\text{eq}}}}{2 K_{\text{eq}}}
$$

Divide numerator and denominator by $2$:

$$
x = \frac{mg}{K_{\text{eq}}} \pm \sqrt{\left(\frac{mg}{K_{\text{eq}}}\right)^2 + \frac{2mgh}{K_{\text{eq}}}}
$$

**Step 4: Select the physically valid root**

Since the extension $x_{\max}$ must be positive, we take the positive sign:

$$
x_{\max} = \frac{mg}{K_{\text{eq}}} + \sqrt{\left(\frac{mg}{K_{\text{eq}}}\right)^2 + \frac{2mgh}{K_{\text{eq}}}}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Equivalent spring constant of a rod | $k = \frac{AY}{l}$ | Effective stiffness ($\text{N m}^{-1}$); depends on area $A$, Young's modulus $Y$, length $l$ |
| Hooke's law for a rod | $F = k \Delta l = \left(\frac{AY}{l}\right) \Delta l$ | Restoring/applied axial force ($\text{N}$) for extension $\Delta l$ ($\text{m}$) |
| Elastic potential energy in rod | $U = \frac{1}{2} k x^2$ | Strain energy stored ($\text{J}$) for extension $x = \Delta l$ |
| Two rods in series | $K_{\text{eq}} = \frac{K_1 K_2}{K_1 + K_2} = \frac{A_1 A_2 Y_1 Y_2}{A_1 Y_1 l_2 + A_2 Y_2 l_1}$ | Same tension in both rods; extensions add ($\text{N m}^{-1}$) |
| Rods in parallel | $K_{\text{eq}} = K_a + K_b$ | Same extension in both branches; forces add ($\text{N m}^{-1}$) |
| Mixed series-parallel ($K_1, K_2$ series, parallel with $K_3$) | $K_{\text{eq}} = \frac{K_1 K_2}{K_1 + K_2} + K_3$ | Equivalent stiffness of a 3-rod mixed network ($\text{N m}^{-1}$) |
| Energy conservation (mass $m$ dropped from $h$) | $mg(h + x) = \frac{1}{2} K_{\text{eq}} x^2$ | Relates drop height $h$ and maximum extension $x$ ($\text{J}$) |
| Maximum extension (ball-hanger drop) | $x_{\max} = \frac{mg}{K_{\text{eq}}} + \sqrt{\left(\frac{mg}{K_{\text{eq}}}\right)^2 + \frac{2mgh}{K_{\text{eq}}}}$ | Maximum elongation of the rod system ($\text{m}$) |

---

## Common Mistakes and JEE Traps

- **Confusing $K_{\text{eq}}$ formulas for series vs. parallel:**
  - *Wrong:* Adding $K_1 + K_2$ for two rods joined end-to-end.
  - *Right:* End-to-end rods share the same force and their extensions add, so they are in **series**: $\frac{1}{K_{\text{eq}}} = \frac{1}{K_1} + \frac{1}{K_2}$. Side-by-side rods sharing the same extension are in **parallel**: $K_{\text{eq}} = K_1 + K_2$.
- **Forgetting the extra gravitational potential energy during extension in drop problems:**
  - *Wrong:* Writing $mgh = \frac{1}{2} K_{\text{eq}} x^2$ when a mass $m$ drops from height $h$ onto a hanger.
  - *Right:* As the rod stretches by $x$, the mass descends an additional distance $x$, so the total drop is $(h + x)$. Energy conservation must be $mg(h + x) = \frac{1}{2} K_{\text{eq}} x^2$.
- **Assuming maximum extension equals static equilibrium extension when $h = 0$:**
  - *Wrong:* Setting $x_{\max} = \frac{mg}{K_{\text{eq}}}$ when a mass is released from rest just touching the unstretched hanger ($h = 0$).
  - *Right:* Setting $h = 0$ in $x_{\max} = \frac{mg}{K_{\text{eq}}} + \sqrt{\left(\frac{mg}{K_{\text{eq}}}\right)^2 + \frac{2mgh}{K_{\text{eq}}}}$ gives $x_{\max} = \frac{2mg}{K_{\text{eq}}}$ twice the static equilibrium extension, because the mass has kinetic energy as it passes through the equilibrium position.
- **Mixing up $l_1$ and $l_2$ in the expanded series formula:**
  - *Wrong:* Writing $K_{\text{eq}} = \frac{A_1 A_2 Y_1 Y_2}{A_1 Y_1 l_1 + A_2 Y_2 l_2}$.
  - *Right:* Cross-multiplying $\frac{l_1}{A_1 Y_1} + \frac{l_2}{A_2 Y_2}$ pairs $A_1 Y_1$ with $l_2$ and $A_2 Y_2$ with $l_1$: $K_{\text{eq}} = \frac{A_1 A_2 Y_1 Y_2}{A_1 Y_1 l_2 + A_2 Y_2 l_1}$.

---

## Quick Check (Try It Yourself)

**Question 1:** A cylindrical rod of length $l$, cross-sectional area $A$, and Young's modulus $Y$ is replaced by another rod of the same material with length $2l$ and cross-sectional area $\frac{A}{2}$. What is the new equivalent spring constant $k'$ in terms of the original $k$?

<details>
<summary>Show Answer & Explanation</summary>

The equivalent spring constant of a rod is $k = \frac{AY}{l}$. For the new rod, $A' = \frac{A}{2}$, $l' = 2l$, and $Y' = Y$:

$$k' = \frac{A' Y'}{l'} = \frac{(A/2) Y}{2l} = \frac{1}{4} \left(\frac{AY}{l}\right) = \frac{k}{4}$$

</details>

**Question 2:** In a mixed rod-spring network, two rods with equivalent spring constants $K_1 = 2K$ and $K_2 = 2K$ are connected in series, and this series branch is connected in parallel with a third rod of spring constant $K_3 = K$. Find the equivalent spring constant $K_{\text{eq}}$ of the network.

<details>
<summary>Show Answer & Explanation</summary>

First, combine $K_1$ and $K_2$ in series:

$$K_{12} = \frac{K_1 K_2}{K_1 + K_2} = \frac{(2K)(2K)}{2K + 2K} = \frac{4K^2}{4K} = K$$

Next, combine $K_{12}$ in parallel with $K_3$:

$$K_{\text{eq}} = K_{12} + K_3 = K + K = 2K$$

</details>

**Question 3:** A ball of mass $m$ is dropped from a height $h = \frac{3mg}{2K_{\text{eq}}}$ onto a massless hanger attached to a series rod system of equivalent spring constant $K_{\text{eq}}$. Find the maximum extension $x_{\max}$ in terms of $m$, $g$, and $K_{\text{eq}}$.

<details>
<summary>Show Answer & Explanation</summary>

Substitute $h = \frac{3mg}{2K_{\text{eq}}}$ into the maximum extension formula:

$$x_{\max} = \frac{mg}{K_{\text{eq}}} + \sqrt{\left(\frac{mg}{K_{\text{eq}}}\right)^2 + \frac{2mg}{K_{\text{eq}}} \left(\frac{3mg}{2K_{\text{eq}}}\right)}$$

Simplify the term inside the square root:

$$x_{\max} = \frac{mg}{K_{\text{eq}}} + \sqrt{\left(\frac{mg}{K_{\text{eq}}}\right)^2 + 3\left(\frac{mg}{K_{\text{eq}}}\right)^2} = \frac{mg}{K_{\text{eq}}} + \sqrt{4\left(\frac{mg}{K_{\text{eq}}}\right)^2}$$

$$x_{\max} = \frac{mg}{K_{\text{eq}}} + \frac{2mg}{K_{\text{eq}}} = \frac{3mg}{K_{\text{eq}}}$$

</details>

