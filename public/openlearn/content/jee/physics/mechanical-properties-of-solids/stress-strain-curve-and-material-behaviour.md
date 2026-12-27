## Introduction

Imagine pulling on a rubber band, a copper wire, and a piece of chalk. The rubber band stretches easily and snaps back. The copper wire stretches slightly at first, then bends permanently if you pull hard enough, and only snaps after stretching noticeably. The chalk barely stretches at all before snapping cleanly in two.

Why do different solids respond so differently to stretching forces, and how do engineers decide how thick a steel cable must be so a bridge or elevator never snaps? To answer this, we study how **strain** varies with **stress** across the full loading history of a solid from gentle, reversible stretching all the way to permanent deformation and fracture.

Before diving in, recall three foundational ideas:

- **Deforming force and restoring force:** Applying an external force displaces molecules from their equilibrium positions, creating internal restoring forces. **Elasticity** is the property by which a body tends to regain its original size and shape when the deforming force is removed, whereas **plasticity** is the inability to regain the original shape (resulting in permanent deformation).
- **Longitudinal stress ($\sigma$):** The internal restoring force per unit cross-sectional area, given by $\sigma = \frac{F}{A}$, with SI unit $\text{N m}^{-2}$ (or $\text{Pa}$).
- **Longitudinal strain ($\epsilon$):** The dimensionless ratio of change in length to original length, given by $\epsilon = \frac{\Delta L}{L}$.

---

## Variation of Strain with Stress

When a wire is stretched by an increasing load, we can plot **stress** on the vertical axis against **strain** on the horizontal axis. For small loads, the extension produced in the wire is directly proportional to the applied load, and removing the load returns the wire to its exact original length.

As the load increases further, the wire still returns to its original length upon unloading, up to a critical threshold called the **elastic limit**. The elastic limit is the maximum stress up to which, if the external deforming force is removed, the body regains its original dimensions. Beyond this limit, permanent deformation sets in, and eventually the wire breaks.

```mermaid
flowchart LR
    O["O: Unloaded"] -->|"Linear & Elastic (Hooke's Law)"| A["A: Limit of Proportionality"]
    A -->|"Non-linear & Elastic"| B["B: Elastic Limit"]
    B -->|"Large strain for small stress"| C["C: Yield Point"]
    C -->|"Permanent deformation"| D["D: Breaking / Ultimate Point"]
    D -->|"Necking / Failure"| E["E: Fracture"]
```

---

## The Stress-Strain Curve (Points O, A, B, C, D, E)

A complete stress-strain curve for a typical metal wire has six key landmarks $O$, $A$, $B$, $C$, $D$, and $E$ each marking a distinct physical stage of material behaviour.

![Typical stress-strain curve for a ductile material showing proportional limit, elastic limit, yield strength, ultimate tensile strength, and fracture](assets/stress-strain-ductile.webp)
*Figure: Typical stress-strain curve for a ductile material illustrating the linear proportional region, elastic limit, yield region, plastic deformation up to ultimate tensile strength, and fracture.*

### Region OA: Limit of Proportionality

From the origin $O$ to point $A$, the stress-strain graph is a straight line. Here, stress is directly proportional to strain:

$$
\text{Stress} \propto \text{Strain}
$$

This is **Hooke's law**, and the slope of the straight line $OA$ gives the **Young's modulus ($Y$)** of the material. If the load is removed anywhere along $OA$, the wire returns completely to its original length. Point $A$ is called the **limit of proportionality**.

### Region OB: Elastic Limit (and Non-Linear Elastic Region AB)

Between $A$ and $B$, the graph curves slightly meaning stress is no longer proportional to strain, so Hooke's law does not hold in $AB$. However, if the deforming force is removed anywhere between $A$ and $B$, the wire **still** returns to its original length. Therefore, the entire region $OB$ represents elastic behaviour, and point $B$ is called the **elastic limit**.

### Point C: Yield Point

As we go beyond point $B$, even a very small increase in stress produces a very large increase in strain. This behaviour is observed around point $C$, where the wire begins to flow like a viscous fluid. Point $C$ is called the **yield point**.

### Region CD: Plastic Behaviour

Between $C$ and $D$, the material undergoes **plastic deformation**. If the load is removed in this region, the wire does not return to its original length; it retains a permanent change in dimension. The range $CD$ is called the **plastic range** (or plastic behaviour region).

### Point D: Ultimate / Breaking Point

If the stress is increased further beyond $C$, the wire reaches a maximum stress at point $D$, called the **ultimate point** or **breaking point**. The stress corresponding to point $D$ is called the **breaking stress** or **tensile strength** of the material.

### Region DE: Fracture

Beyond the breaking point $D$, the wire cannot sustain the applied stress and undergoes **fracture**, finally snapping at point $E$.

| Point / Region | Name | Behaviour of the Material |
| :--- | :--- | :--- |
| $OA$ | Limit of proportionality | Linear graph; stress $\propto$ strain (Hooke's law holds); fully elastic |
| $AB$ | Non-linear elastic region | Non-linear graph; Hooke's law fails, but wire still regains original length on unloading |
| $OB$ | Elastic limit | Maximum stress for complete recovery of original dimensions |
| $C$ | Yield point | Very large strain for a very small increase in stress; material flows like a viscous fluid |
| $CD$ | Plastic range | Permanent deformation; wire does not return to original length |
| $D$ | Ultimate / Breaking point | Corresponds to breaking stress (tensile strength) |
| $DE$ | Fracture | Material breaks/snaps at $E$ |

---

## Ductile vs. Brittle Materials

Not all solids have the same plastic range $CD$. Comparing the width of the plastic region separates engineering materials into two major categories: **ductile** and **brittle**.

![Comparison of stress-strain curves for a brittle material and a ductile material](assets/ductile-vs-brittle.webp)
*Figure: Comparison of stress-strain behaviour: brittle materials fracture shortly after the elastic limit with minimal plastic strain, whereas ductile materials undergo extensive plastic deformation before fracture.*

**Ductile materials** have a relatively large plastic range $CD$. They undergo significant permanent deformation (stretching and thinning) after crossing the elastic limit before finally breaking.

**Brittle materials** have a relatively small plastic range. They break almost as soon as their elastic limit is crossed, showing virtually no permanent deformation before fracture.

| Property | Ductile Materials | Brittle Materials |
| :--- | :--- | :--- |
| Plastic range ($CD$) | Relatively large | Relatively small |
| Behaviour after elastic limit | Undergo large permanent deformation before breaking | Break almost immediately after crossing the elastic limit |
| Stress-strain graph shape | Long curve extending far to the right past the elastic limit before reaching breaking point | Steep curve that ends abruptly near the elastic limit; ultimate strength and breaking point coincide or lie very close |

---

## Breaking Stress, Working Stress, Safety Factor, and Breaking Strain

When designing structures or selecting wires to carry loads, four closely related quantities govern failure and safety.

### Breaking Stress and Breaking Force

The **breaking stress** (or tensile strength) is the maximum stress a material can withstand before breaking:

$$
\text{Breaking stress} = \frac{\text{Breaking force}}{\text{Area of cross-section}}
$$

A crucial distinction must be made between **breaking stress** and **breaking force**:

- **Breaking stress is a constant for a given material.** Whether a copper wire is thin or thick, its breaking stress is the same.
- **Breaking force depends on the cross-sectional area** of the wire for a given material, because:

$$
\text{Breaking force} = \text{Breaking stress} \times \text{Area of cross-section}
$$

Doubling the cross-sectional area of a wire doubles the force needed to break it, even though the breaking stress of the material stays unchanged.

### Working Stress and Safety Factor

In real-world engineering, structures are never loaded all the way up to their breaking stress. The actual stress a component is designed to bear during normal operation is called the **working stress**. The working stress is always kept much lower than the breaking stress so that the **safety factor** has a large value:

$$
\text{Safety factor} = \frac{\text{Breaking stress}}{\text{Working stress}}
$$

### Breaking Strain

Just as breaking stress measures the maximum stress before failure, **breaking strain** measures the fractional change in dimension at the breaking point:

$$
\text{Breaking strain} = \frac{\text{Elongation or compression}}{\text{Original dimension}}
$$

Because it is a ratio of two lengths (or dimensions), breaking strain is dimensionless and has no units.

---

## Elastic Fatigue

If you bend a metal paperclip back and forth repeatedly, it becomes weaker and eventually snaps even though a single bend never exceeded its breaking force.

**Elastic fatigue** is the loss of strength of a material due to repeated strains acting on it over time. Because of elastic fatigue, the material used in bridges loses its elastic strength after prolonged use under repeated traffic loads, which is why **bridges are declared unsafe after a long time of their use**.

---

## Progressive Worked Examples

### Example 1: Breaking Stress vs. Breaking Force

**Idea / Strategy:** Use the fact that breaking stress is a material constant, while breaking force scales directly with cross-sectional area ($F = \sigma_b A$).

A steel wire of cross-sectional area $2.0 \text{ mm}^2$ breaks under a maximum tensile force of $800 \text{ N}$. Find:
1. The breaking stress of steel.
2. The breaking force for another wire of the same steel whose radius is double that of the first wire.

**Step 1: Convert area to SI units and find breaking stress.**

$$
A_1 = 2.0 \text{ mm}^2 = 2.0 \times 10^{-6} \text{ m}^2
$$

$$
\text{Breaking stress} = \frac{\text{Breaking force}}{A_1} = \frac{800 \text{ N}}{2.0 \times 10^{-6} \text{ m}^2} = 4.0 \times 10^8 \text{ N m}^{-2}
$$

**Step 2: Find the cross-sectional area of the second wire.**

Since area $A = \pi r^2$, doubling the radius ($r_2 = 2 r_1$) multiplies the area by $2^2 = 4$:

$$
A_2 = 4 A_1 = 4 \times 2.0 \times 10^{-6} \text{ m}^2 = 8.0 \times 10^{-6} \text{ m}^2
$$

**Step 3: Compute the new breaking force using the constant breaking stress.**

$$
\text{Breaking force}_2 = \text{Breaking stress} \times A_2 = (4.0 \times 10^8 \text{ N m}^{-2}) \times (8.0 \times 10^{-6} \text{ m}^2) = 3200 \text{ N}
$$

---

### Example 2: Working Stress and Safety Factor

**Idea / Strategy:** First compute the allowed working stress from the safety factor definition, then use $\text{Working stress} = \frac{F}{A_{\min}}$ to find the minimum required cross-sectional area.

A crane cable is made of an alloy with a breaking stress of $4.5 \times 10^8 \text{ N m}^{-2}$. If the cable must support a maximum load of $9.0 \times 10^4 \text{ N}$ with a safety factor of $5$, what is the minimum cross-sectional area of the cable?

**Step 1: Calculate the working stress.**

$$
\text{Safety factor} = \frac{\text{Breaking stress}}{\text{Working stress}}
$$

$$
\text{Working stress} = \frac{\text{Breaking stress}}{\text{Safety factor}} = \frac{4.5 \times 10^8 \text{ N m}^{-2}}{5} = 9.0 \times 10^7 \text{ N m}^{-2}
$$

**Step 2: Calculate the minimum cross-sectional area.**

$$
A_{\min} = \frac{\text{Load}}{\text{Working stress}} = \frac{9.0 \times 10^4 \text{ N}}{9.0 \times 10^7 \text{ N m}^{-2}} = 1.0 \times 10^{-3} \text{ m}^2
$$

Converting to $\text{cm}^2$: $1.0 \times 10^{-3} \text{ m}^2 = 10 \text{ cm}^2$.

---

### Example 3: Breaking Strain

**Idea / Strategy:** Apply the definition of breaking strain as the ratio of elongation at fracture to the original length, ensuring both lengths are in the same unit.

A metal wire of original length $2.0 \text{ m}$ elongates by $4.0 \text{ mm}$ just before breaking. Calculate the breaking strain of the wire.

**Step 1: Express both lengths in metres.**

$$
L = 2.0 \text{ m}, \quad \Delta L = 4.0 \text{ mm} = 4.0 \times 10^{-3} \text{ m}
$$

**Step 2: Divide elongation by original length.**

$$
\text{Breaking strain} = \frac{\Delta L}{L} = \frac{4.0 \times 10^{-3} \text{ m}}{2.0 \text{ m}} = 2.0 \times 10^{-3}
$$

The breaking strain is $2.0 \times 10^{-3}$ (dimensionless).

---

### Example 4: Identifying Material Behaviour from Curve Features

**Idea / Strategy:** Match each experimental observation to the corresponding point or region ($O, A, B, C, D, E$) and classify the material using the size of the plastic range $CD$.

During a tensile test on two wires $P$ and $Q$:
- Wire $P$ obeys Hooke's law up to stress $\sigma_1$, continues to recover its original length up to stress $\sigma_2 > \sigma_1$ along a curved path, begins to flow like a viscous fluid at $\sigma_3$, and stretches extensively before breaking at $\sigma_4$.
- Wire $Q$ snaps almost immediately after crossing its elastic limit.

1. Identify the points corresponding to $\sigma_1$, $\sigma_2$, $\sigma_3$, and $\sigma_4$ for wire $P$.
2. Classify $P$ and $Q$ as ductile or brittle.

**Solution:**
1. On the stress-strain curve of wire $P$:
   - $\sigma_1$ is the **limit of proportionality ($A$)**, where linear proportionality ends.
   - $\sigma_2$ is the **elastic limit ($B$)**, the maximum stress for complete elastic recovery.
   - $\sigma_3$ is the **yield point ($C$)**, where the wire flows like a viscous fluid for a very small stress increase.
   - $\sigma_4$ is the **breaking point ($D$)**, corresponding to the **breaking stress** (tensile strength).
2. Wire $P$ has a large plastic range ($CD$) and deforms permanently before breaking, so **$P$ is ductile**. Wire $Q$ has a very small plastic range and breaks as soon as the elastic limit is crossed, so **$Q$ is brittle**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Breaking stress | $\sigma_b = \frac{F_{\text{breaking}}}{A}$ | Maximum stress before breaking; constant for a material ($\text{N m}^{-2}$ or $\text{Pa}$) |
| Breaking force | $F_{\text{breaking}} = \sigma_b \times A$ | Maximum load a wire can bear; depends on cross-sectional area ($\text{N}$) |
| Safety factor | $\text{Safety factor} = \frac{\text{Breaking stress}}{\text{Working stress}}$ | Ratio kept large so working stress stays below breaking stress (dimensionless) |
| Breaking strain | $\epsilon_b = \frac{\Delta L}{L}$ | Elongation or compression divided by original dimension at failure (dimensionless) |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| Assuming Hooke's law ($\text{stress} \propto \text{strain}$) holds all the way up to the elastic limit $B$. | Hooke's law holds only up to the **limit of proportionality ($A$)**. In region $AB$, the material is still elastic, but the curve is **non-linear**. |
| Thinking a thicker wire of the same material has a higher breaking stress. | **Breaking stress** is constant for a material. A thicker wire has a larger **breaking force** because $F_{\text{breaking}} = \text{Breaking stress} \times A$. |
| Confusing the yield point $C$ with the breaking point $D$. | At **yield point $C$**, the material begins to flow like a viscous fluid with large strain for a tiny stress increase; at **breaking point $D$**, it reaches its ultimate tensile strength before fracturing at $E$. |
| Assuming a material is safe forever as long as the load stays below the breaking force. | Repeated strains over time cause **elastic fatigue**, reducing the material's strength which is why bridges are declared unsafe after long use. |

---

## Quick Check (Try It Yourself)

1. In a stress-strain curve, a wire is loaded to a point between $A$ (limit of proportionality) and $B$ (elastic limit), and then the load is completely removed. Will the wire have any permanent elongation? Explain.

<details>
<summary>Show Answer & Explanation</summary>

No, the wire will have **no permanent elongation**.

Although the stress-strain graph in region $AB$ is non-linear (meaning stress is not proportional to strain), point $B$ is the **elastic limit**. For any stress up to $B$, removing the external deforming force allows the wire to regain its original length completely.

</details>

2. Two wires $X$ and $Y$ are made of the same material, but wire $X$ has twice the length and half the diameter of wire $Y$. What is the ratio of the breaking stress of $X$ to that of $Y$, and what is the ratio of their breaking forces?

<details>
<summary>Show Answer & Explanation</summary>

- **Ratio of breaking stresses:** $1 : 1$. Breaking stress is a constant property of the material and does not depend on length or cross-sectional area.
- **Ratio of breaking forces:** Since $d_X = \frac{1}{2} d_Y$, the cross-sectional area $A = \frac{\pi d^2}{4}$ satisfies:

$$
\frac{A_X}{A_Y} = \left(\frac{d_X}{d_Y}\right)^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}
$$

Because $\text{Breaking force} = \text{Breaking stress} \times A$ and breaking stress is the same for both wires, the ratio of breaking forces is:

$$
\frac{F_X}{F_Y} = \frac{1}{4}
$$

</details>

3. A steel rod has a breaking stress of $5.0 \times 10^8 \text{ N m}^{-2}$ and is designed with a safety factor of $10$. What is its working stress?

<details>
<summary>Show Answer & Explanation</summary>

Using the safety factor formula:

$$
\text{Safety factor} = \frac{\text{Breaking stress}}{\text{Working stress}}
$$

$$
\text{Working stress} = \frac{5.0 \times 10^8 \text{ N m}^{-2}}{10} = 5.0 \times 10^7 \text{ N m}^{-2}
$$

</details>

