## Introduction

Every structure we rely on from suspension bridge cables and elevator ropes to rotating turbine blades stretches slightly when pulled. If you pull on a rubber band and a steel wire of the exact same length and thickness with the same force, the rubber band stretches dramatically while the steel wire barely budges. Why do different materials respond so differently to the same pull, and what happens when the pulling force itself changes along the length of a rope or a spinning rod?

Answering these questions is essential in physics and engineering because real-world cables and rods do not just carry external weights; they also support their own weight or experience internal tension from rotation. In this lesson, you will learn how **Young's modulus** quantifies a material's stiffness under stretching, how to analyze stepped rods and multi-wire systems, and how to use calculus (and a clever average-stress shortcut) to find total elongation when tension varies with position.

**Prerequisites:** Before starting, you should be comfortable with the basic definitions of longitudinal stress ($F/A$) and longitudinal strain ($\Delta L / L$), Hooke's law within the elastic limit, rotational equilibrium ($\tau_{\text{net}} = 0$), centripetal force ($m\omega^2 R$), and basic definite integration ($\int x\,dx$ and $\int x^2\,dx$).

## Young's Modulus of Elasticity

When a deforming force pulls on a solid body, its atoms are displaced from their equilibrium positions, creating internal intermolecular restoring forces that try to bring the body back to its original shape and size. Within the **elastic limit**, **Hooke's law** states that stress is directly proportional to strain:

![Comparison of two materials with different Young's moduli under tensile and compressive loading](assets/youngs-modulus-tensile-loading.webp)
*Figure: Deformation under identical tensile or compressive loading depends on the Young's modulus of the material.*

$$
\text{Stress} \propto \text{Strain}
$$

$$
\frac{\text{Stress}}{\text{Strain}} = \text{Modulus of Elasticity}
$$

This proportionality constant depends only on the **nature of the material** and is completely independent of the object's dimensions (such as its length or cross-sectional area). Its SI unit is $\text{N/m}^2$ or Pascal ($\text{Pa}$).

When the deforming force is normal to the cross-sectional surface and changes the length of a wire or rod, the relevant constant is **Young's modulus of elasticity ($Y$)**.

### Defining Young's Modulus for a Hanging Wire

Consider a uniform wire of original length $L$ and cross-sectional area $A$ suspended vertically from a rigid support. When a downward stretching force $F$ is applied at its lower end, the wire elongates by $\Delta L$:

- **Longitudinal (normal) stress** is the internal restoring force per unit cross-sectional area: $\frac{F}{A}$.
- **Longitudinal strain** is the fractional change in length (dimensionless): $\frac{\Delta L}{L}$.

Young's modulus $Y$ is the ratio of longitudinal stress to longitudinal strain:

$$
Y = \frac{\text{Longitudinal stress}}{\text{Longitudinal strain}} = \frac{F/A}{\Delta L / L} = \frac{FL}{A \Delta L}
$$

Rearranging this formula gives the elongation $\Delta L$ produced by a uniform tension $F$:

$$
\Delta L = \frac{FL}{AY}
$$

Notice the physical intuition: a longer wire ($L$) stretches more, while a thicker wire ($A$) or a stiffer material ($Y$) stretches less.

## Worked Examples: Constant and Coupled Tension

Before tackling continuously varying tension, let us build confidence with two classic problems where tension is constant within each segment or shared between two wires.

### Example 1: Stepped Vertical Rod Under a Hanging Load

A vertical stepped rod $A\text{-}B\text{-}C\text{-}D$ hangs from a fixed ceiling at $A$, with uniform cross-sectional area $A = 10^{-7}\text{ m}^2$ throughout. Its three segments have the following properties:

| Segment | Length ($L$) | Young's Modulus ($Y$) |
|---|---|---|
| $AB$ | $0.1\text{ m}$ | $2.5 \times 10^{10}\text{ N/m}^2$ |
| $BC$ | $0.2\text{ m}$ | $4 \times 10^{10}\text{ N/m}^2$ |
| $CD$ | $0.15\text{ m}$ | $1 \times 10^{10}\text{ N/m}^2$ |

A mass $M = 10\text{ kg}$ is suspended from the bottom point $D$. Find the downward shift of points $B$, $C$, and $D$. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Because the rod is massless and all three segments are connected in series, the same downward tension $F = Mg$ acts through every segment. Each segment stretches independently according to $\Delta L = \frac{FL}{AY}$, and the total downward shift of any point is the sum of the elongations of all segments above it.

**Step 1: Find the tension force $F$.**

$$
F = Mg = 10 \times 10 = 100\text{ N}
$$

**Step 2: Calculate the shift of point $B$ ($\Delta L_B$).**

Point $B$ moves downward solely due to the stretching of segment $AB$:

$$
\Delta L_B = \Delta L_{AB} = \frac{F L_{AB}}{A Y_{AB}} = \frac{100 \times 0.1}{10^{-7} \times 2.5 \times 10^{10}} = 4 \times 10^{-3}\text{ m} = 4\text{ mm}
$$

**Step 3: Calculate the shift of point $C$ ($\Delta L_C$).**

Point $C$ moves downward by the shift of $B$ plus the elongation of segment $BC$:

$$
\Delta L_{BC} = \frac{100 \times 0.2}{10^{-7} \times 4 \times 10^{10}} = 5 \times 10^{-3}\text{ m} = 5\text{ mm}
$$

$$
\Delta L_C = \Delta L_B + \Delta L_{BC} = 4\text{ mm} + 5\text{ mm} = 9\text{ mm}
$$

**Step 4: Calculate the shift of point $D$ ($\Delta L_D$).**

Point $D$ moves downward by the shift of $C$ plus the elongation of segment $CD$:

$$
\Delta L_{CD} = \frac{100 \times 0.15}{10^{-7} \times 1 \times 10^{10}} = 15 \times 10^{-3}\text{ m} = 15\text{ mm}
$$

$$
\Delta L_D = \Delta L_C + \Delta L_{CD} = 9\text{ mm} + 15\text{ mm} = 24\text{ mm}
$$

Thus, the shifts are $\Delta L_B = 4\text{ mm}$, $\Delta L_C = 9\text{ mm}$, and $\Delta L_D = 24\text{ mm}$.

### Example 2: Horizontal Massless Rod Suspended by Two Wires

A horizontal massless rod of length $3L$ is suspended from a rigid ceiling by two vertical wires at its ends. Both wires have the same length $L$ and cross-sectional area $A$, but different Young's moduli $Y_1$ (left wire) and $Y_2$ (right wire). A mass $m$ is hung from a point $O$ on the rod at a distance $2L$ from the left wire and $L$ from the right wire. Find the ratio $\frac{Y_1}{Y_2}$ so that the rod remains horizontal after hanging the mass.

**Idea / Strategy:** For the rod to remain horizontal, both wires must elongate by the exact same amount ($\Delta L_1 = \Delta L_2$). At the same time, for the rod to stay in rotational equilibrium, the net torque about the load point $O$ must be zero, which fixes the ratio of the tensions $T_1 / T_2$.

**Step 1: Apply the equal-elongation condition.**

Since $\Delta L_1 = \Delta L_2$:

$$
\frac{T_1 L}{A Y_1} = \frac{T_2 L}{A Y_2}
$$

Canceling $L$ and $A$ from both sides gives:

$$
\frac{T_1}{Y_1} = \frac{T_2}{Y_2} \implies \frac{Y_1}{Y_2} = \frac{T_1}{T_2}
$$

**Step 2: Apply rotational equilibrium about point $O$.**

Taking torques about the point $O$ where $mg$ acts (so $mg$ produces zero torque):

$$
\tau_{\text{net}} = 0 \implies T_1 (2L) - T_2 (L) = 0
$$

$$
\frac{T_1}{T_2} = \frac{1}{2}
$$

**Step 3: Combine the two equations.**

$$
\frac{Y_1}{Y_2} = \frac{T_1}{T_2} = \frac{1}{2}
$$

Because the mass is twice as close to the right wire, the right wire carries twice the tension ($T_2 = 2T_1$); to stretch by the same amount under twice the tension, the right wire must be twice as stiff ($Y_2 = 2Y_1$).

## Elongation Under Variable Tension

In the examples above, tension was constant along each wire because we neglected the wire's own mass. What happens when a heavy rope hangs under its own weight, or when a massive rod spins in a circle? In both cases, different cross-sections support different amounts of mass, so tension and therefore stress and strain varies continuously along the length.

The strategy for any variable-tension problem is always the same: slice the object into an infinitesimal element $dx$, find the local tension $T(x)$, write its tiny elongation $dy$ using Young's modulus, and integrate over the entire length.

### Elongation of a Hanging Rope Due to Its Own Weight

Consider a uniform rope of total mass $M$, length $L$, cross-sectional area $A$, and Young's modulus $Y$ hanging vertically from a ceiling.

At the very bottom (free end), there is no rope below it to support, so the tension and stress are **minimum (zero)**. At the top hanging point, the cross-section supports the entire weight $Mg$, so the stress is **maximum** ($\frac{Mg}{A}$).

To find the total elongation $\Delta l$, consider a small element of length $dx$ at a distance $x$ from the **lower end**.

### Step-by-Step Derivation for a Hanging Rope

The mass per unit length of the uniform rope is $\frac{M}{L}$. The portion of the rope below distance $x$ has mass $\left(\frac{M}{L}\right)x$, so the tension $T$ at position $x$ is:

$$
T = \left(\frac{M}{L}\right) x g
$$

Dividing by the cross-sectional area $A$ gives the longitudinal stress at distance $x$:

$$
\text{Stress} = \frac{T}{A} = \left(\frac{M}{L}\right) \frac{xg}{A}
$$

Let $dy$ be the small increase in length of the element $dx$. The local longitudinal strain is $\frac{dy}{dx}$. Applying Young's modulus $Y = \frac{\text{Stress}}{\text{Strain}}$:

$$
Y = \frac{\left(\frac{M}{L}\right)\frac{xg}{A}}{\frac{dy}{dx}} \implies \left(\frac{M}{L}\right)\frac{xg}{A}\,dx = Y\,dy
$$

Integrating over the full length of the rope from $x = 0$ to $x = L$ (and $y = 0$ to $y = \Delta l$):

$$
\frac{Mg}{LA} \int_0^L x\,dx = Y \int_0^{\Delta l} dy
$$

$$
\frac{Mg}{LA} \left(\frac{L^2}{2}\right) = Y \Delta l
$$

$$
\Delta l = \frac{MgL}{2AY}
$$

**Average-Stress Method Note:** Because the stress varies **linearly** with $x$ from $0$ at the lower end to $\frac{Mg}{A}$ at the top hanging point, you can also find the total elongation using the average stress:

$$
\text{Average stress} = \frac{0 + \frac{Mg}{A}}{2} = \frac{Mg}{2A}
$$

$$
\Delta l = \frac{(\text{Average stress}) \times L}{Y} = \frac{MgL}{2AY}
$$

Notice that a rope elongates under its own weight by exactly **half** as much as a massless rope of the same length carrying a concentrated mass $M$ at its bottom end!

### Elongation of a Rotating Horizontal Rod

Now consider a uniform horizontal rod of mass $M$, length $L$, cross-sectional area $A$, and Young's modulus $Y$, hinged at one end and rotated in a horizontal plane with constant angular velocity $\omega$.

Why does the rod stretch? Every piece of the rod requires a centripetal force to move in a circle, and that inward force is supplied by the internal tension in the rod. At the outer free end ($x = L$), there is no mass beyond it, so tension is zero; at the hinged axis ($x = 0$), the tension must pull the entire rod inward, so tension is maximum.

### Step-by-Step Derivation for a Rotating Rod

Consider an infinitesimal element of length $dx$ at a distance $x$ from the axis of rotation. The portion of the rod lying beyond this element (from $x$ to $L$) has length $(L - x)$ and mass:

$$
m = \frac{M}{L}(L - x)
$$

Because the rod is uniform, the center of mass of this outer portion lies at its midpoint a distance $\frac{L - x}{2}$ beyond $x$. Therefore, the radial distance $R$ of its center of mass from the axis of rotation is:

$$
R = x + \frac{L - x}{2} = \frac{L + x}{2}
$$

Applying $F_{\text{ext}} = m a_{\text{com}}$ to this outer portion, the tension $T$ at distance $x$ provides the required centripetal force:

$$
T = m \omega^2 R = \frac{M}{L}(L - x)\,\omega^2 \left(\frac{L + x}{2}\right) = \frac{M \omega^2}{2L}(L^2 - x^2)
$$

The small elongation $dL$ of the element $dx$ under tension $T$ is:

$$
dL = \frac{T\,dx}{AY} = \frac{M \omega^2 (L^2 - x^2)}{2LAY}\,dx
$$

Integrating from $x = 0$ to $x = L$ gives the total elongation $\Delta L$:

$$
\Delta L = \frac{M \omega^2}{2AY} \int_0^L \frac{L^2 - x^2}{L}\,dx = \frac{M \omega^2}{2AY} \left( \int_0^L L\,dx - \int_0^L \frac{x^2}{L}\,dx \right)
$$

$$
\Delta L = \frac{M \omega^2}{2AY} \left( L^2 - \frac{L^2}{3} \right) = \frac{M \omega^2}{2AY} \times \frac{2L^2}{3}
$$

$$
\Delta L = \frac{M \omega^2 L^2}{3AY}
$$

Notice why the average-stress shortcut does **not** work here: the tension $T(x) \propto (L^2 - x^2)$ varies **quadratically** with $x$, not linearly!

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Young's Modulus | $Y = \frac{FL}{A \Delta L}$ | Ratio of longitudinal stress to longitudinal strain ($\text{N/m}^2$ or $\text{Pa}$) |
| Elongation (Uniform Tension) | $\Delta L = \frac{FL}{AY}$ | Change in length under constant axial force $F$ ($\text{m}$) |
| Tension in Hanging Rope | $T(x) = \left(\frac{M}{L}\right)xg$ | Tension at distance $x$ from the lower free end ($\text{N}$) |
| Elongation Due to Own Weight | $\Delta l = \frac{MgL}{2AY}$ | Total stretch of a uniform hanging rope of mass $M$ ($\text{m}$) |
| Tension in Rotating Rod | $T(x) = \frac{M\omega^2}{2L}(L^2 - x^2)$ | Tension at distance $x$ from the rotation axis ($\text{N}$) |
| Elongation of Rotating Rod | $\Delta L = \frac{M\omega^2 L^2}{3AY}$ | Total stretch of a uniform rod rotating at angular speed $\omega$ ($\text{m}$) |

## Common Mistakes and JEE Traps

1. **Treating Young's modulus as dependent on length or area:**
   - **Wrong:** Doubling the length of a wire doubles its Young's modulus $Y$.
   - **Right:** $Y$ depends *only* on the nature of the material and is independent of dimensions ($L$, $A$). Doubling $L$ doubles the elongation $\Delta L$, not $Y$.

2. **Forgetting cumulative shifts in stepped rods:**
   - **Wrong:** Reporting the shift of point $C$ in a stepped rod $A\text{-}B\text{-}C\text{-}D$ as just $\Delta L_{BC}$.
   - **Right:** Each lower point shifts by the *sum* of the elongations of all segments above it ($\Delta L_C = \Delta L_{AB} + \Delta L_{BC}$).

3. **Using the average-stress shortcut for nonlinear stress:**
   - **Wrong:** Applying $\text{Average stress} = \frac{T_{\max} + 0}{2}$ to a rotating horizontal rod, which would give $\frac{M\omega^2 L^2}{4AY}$.
   - **Right:** The average-stress method works *only* when stress varies linearly with position (as in a hanging rope). For a rotating rod, $T(x)$ is quadratic in $x$, so you must integrate to get $\frac{M\omega^2 L^2}{3AY}$.

4. **Measuring $x$ from the wrong end in variable-tension derivations:**
   - **Wrong:** Writing $T = \left(\frac{M}{L}\right)xg$ where $x$ is measured from the top ceiling.
   - **Right:** $T(x) = \left(\frac{M}{L}\right)xg$ is valid only when $x$ is measured from the **lower free end** (where $T = 0$ at $x = 0$). In the rotating rod, $x$ is measured from the **hinged axis** (where $T$ is maximum at $x = 0$ and zero at $x = L$).

## Quick Check (Try It Yourself)

1. A uniform wire of length $L$, cross-sectional area $A$, and Young's modulus $Y$ is stretched by a force $F$ to produce an elongation $\Delta L$. If the wire is replaced by another wire of the same material with length $2L$ and cross-sectional area $2A$ under the same force $F$, what is the new elongation?

<details>
<summary>Show Answer & Explanation</summary>

The new elongation is **$\Delta L$** (unchanged).

Since both wires are made of the same material, Young's modulus $Y$ is the same. Using $\Delta L' = \frac{F L'}{A' Y}$:

$$\Delta L' = \frac{F (2L)}{(2A) Y} = \frac{FL}{AY} = \Delta L$$

</details>

2. A uniform vertical rope of mass $M$ and length $L$ hangs from a ceiling. What is the ratio of the longitudinal stress at the midpoint of the rope ($x = L/2$ from the bottom) to the longitudinal stress at the top hanging point?

<details>
<summary>Show Answer & Explanation</summary>

The ratio is **$1 : 2$** (or $\frac{1}{2}$).

Since $T(x) = \left(\frac{M}{L}\right)xg$, the stress at distance $x$ from the bottom is $\sigma(x) = \frac{Mxg}{LA}$. At the midpoint ($x = L/2$), $\sigma_{\text{mid}} = \frac{Mg}{2A}$. At the top ($x = L$), $\sigma_{\text{top}} = \frac{Mg}{A}$. Thus:

$$\frac{\sigma_{\text{mid}}}{\sigma_{\text{top}}} = \frac{1}{2}$$

</details>

3. A uniform horizontal rod of mass $M$, length $L$, area $A$, and Young's modulus $Y$ rotates about one end with angular velocity $\omega$. If the angular velocity is doubled to $2\omega$, by what factor does the total elongation $\Delta L$ increase?

<details>
<summary>Show Answer & Explanation</summary>

The total elongation increases by a factor of **$4$**.

From the rotating-rod formula $\Delta L = \frac{M \omega^2 L^2}{3AY}$, elongation is proportional to $\omega^2$. Replacing $\omega$ with $2\omega$ multiplies $\Delta L$ by $(2)^2 = 4$.

</details>

