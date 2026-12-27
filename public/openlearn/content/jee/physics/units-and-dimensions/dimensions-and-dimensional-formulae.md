## Introduction

Imagine trying to build a LEGO castle when everyone in your group uses different-sized bricks some measure in inches, others in centimeters, and a few in hand-spans. Before you even snap two pieces together, you need to know *what kind* of thing you are measuring: is it a length, a mass, or a time? In physics, **dimensions** play the exact role of identifying the fundamental nature of any physical quantity, regardless of which unit system (SI, CGS, or FPS) you happen to use.

Why does this matter? First, dimensions let you check whether an equation in physics makes sense before you plug in a single number. Second, they help you convert effortlessly between unit systems and even derive relationships between physical quantities when you only know what variables are involved.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic algebra (especially laws of exponents like $x^a \times x^b = x^{a+b}$ and $\frac{1}{x^n} = x^{-n}$) and familiar with the seven fundamental physical quantities and their SI base units (metre, kilogram, second, kelvin, ampere, candela, and mole).

---

## Base Quantities and Dimension Symbols

All physical quantities can be divided into **fundamental (base) quantities** and **derived quantities**. Fundamental quantities are elementary quantities that are independent of each other meaning none of them can be expressed in terms of the others. Derived quantities, on the other hand, are built by combining fundamental quantities through multiplication, division, or powers.

![Diagram of the seven SI base units and their interdependency](assets/si-base-units-svg.webp)
*Figure: The seven SI base units (metre, kilogram, second, kelvin, ampere, candela, and mole) form the foundation from which derived quantities and dimensional formulae are built.*

To talk about the nature of any derived quantity without tying ourselves to a specific unit like metres or feet, we assign a capital letter symbol to each base quantity. Here are the base quantity dimension symbols you will use throughout physics:

| Physical Quantity | Dimension Symbol |
| :--- | :---: |
| Mass | $M$ |
| Length | $L$ |
| Time | $T$ |
| Temperature | $\theta$ or $K$ |
| Electric current | $I$ or $A$ |
| Amount of substance | $\text{Mol}$ |

*(Note: Luminous intensity is the seventh fundamental quantity, represented by $\text{Cd}$.)*

---

## What Are Dimensions and Dimensional Formulae?

Think of a physical quantity like a recipe made from basic ingredients ($M$, $L$, $T$, etc.). Just as a recipe tells you how many cups of flour or sugar you need, **dimensions** tell you how many times each fundamental quantity appears in the formula for a derived quantity.

**Definition:** **Dimensions** of a physical quantity are the powers to which the fundamental quantities must be raised to represent the given physical quantity.

### Dimensional Formula Notation

When we express a physical quantity in terms of base quantities, we enclose it in **square brackets** `[...]` to remind ourselves that the equation is among the *dimensions* and not among the *magnitudes*.

For example, we write the dimensional formula of force as:

$$
[\text{Force}] = [M L T^{-2}]
$$

Such an expression for a physical quantity in terms of the base quantities is called its **dimensional formula**. It represents both *which* base quantities are included in that quantity and *how* (to what power) they are included.

### Equivalent Verbal Statement

Every dimensional formula can be stated in two completely equivalent, interchangeable ways:

1. **Bracket notation:** The dimensional formula of force is $[M L T^{-2}]$ (or $[M^1 L^1 T^{-2}]$).
2. **Verbal statement:** The dimensions of force are $1$ in mass, $1$ in length, and $-2$ in time.

Notice how the exponents ($1$, $1$, and $-2$) in $[M^1 L^1 T^{-2}]$ directly match the powers stated in words!

---

## Step-by-Step Worked Examples

Let us now build dimensional formulae for key physical quantities, starting from simple mechanical quantities and moving toward fluid mechanics, gravitation, and non-standard base systems.

### Example 1: Finding the Dimensions of Force

**Idea / Strategy:** Break force down using Newton's second law ($\text{Force} = \text{Mass} \times \text{Acceleration}$), and rewrite acceleration in terms of length and time.

Start with the defining relation for force:

$$
\text{Force} = \text{Mass} \times \text{Acceleration}
$$

Since acceleration is velocity divided by time, and velocity is length divided by time:

$$
\text{Force} = \text{Mass} \times \frac{\text{Velocity}}{\text{Time}} = \text{Mass} \times \frac{\text{Length}}{(\text{Time})^2}
$$

Bring $(\text{Time})^2$ to the numerator using negative exponents:

$$
\text{Force} = \text{Mass} \times \text{Length} \times (\text{Time})^{-2}
$$

Therefore, the dimensions of force are **$1$ in mass, $1$ in length, and $-2$ in time**, and its dimensional formula is:

$$
[\text{Force}] = [M L T^{-2}]
$$

---

### Example 2: Finding the Dimensions of Power

**Idea / Strategy:** Express power as energy (or work) divided by time, then substitute the known dimensions of work/energy.

Power $P$ is defined as the rate of doing work (or transferring energy):

$$
P = \frac{\text{Energy}}{\text{Time}} = \frac{\text{Work}}{\text{Time}}
$$

In SI base units, work has units of $\text{kg m}^2\text{ s}^{-2}$, which corresponds to the dimensional formula $[M^1 L^2 T^{-2}]$. Dividing by time $[T^1]$:

$$
[P] = \frac{[M^1 L^2 T^{-2}]}{[T^1]} = [M^1 L^2 T^{-3}]
$$

In SI units, this corresponds to $\text{kg m}^2\text{ s}^{-3}$.

---

### Example 3: Finding the Dimensions of Torque

**Idea / Strategy:** Use the definition of torque as the moment of force ($\text{Force} \times \text{Perpendicular distance}$) and multiply their dimensions.

![Diagram showing force and perpendicular moment arm distance for torque](content/jee/physics/rotational-motion/assets/moment-arm.webp)
*Figure: Torque depends on the applied force and the perpendicular distance (moment arm) from the axis of rotation.*

Torque $\tau$ is given by:

$$
\tau = \text{Force} \times \text{Perpendicular distance}
$$

Using SI units, force is $\text{kg m s}^{-2}$ and distance is $\text{m}$:

$$
\text{Unit of } \tau = \text{kg m s}^{-2} \times \text{m} = \text{kg m}^2\text{ s}^{-2}
$$

Converting directly to base dimension symbols gives:

$$
[\tau] = [M^1 L^2 T^{-2}]
$$

*(Notice that torque and work/energy have the exact same dimensional formula $[M^1 L^2 T^{-2}]$, even though they are physically different concepts!)*

---

### Example 4: Finding the Dimensions of Angular Momentum

**Idea / Strategy:** Write angular momentum for a particle as $L = M \times V \times r$, substitute the units/dimensions of mass, velocity, and radius, and combine powers.

Angular momentum $L$ is given by:

$$
L = M \times V \times r
$$

Substitute the SI units for mass ($\text{kg}$), velocity ($\text{m s}^{-1}$), and distance $r$ ($\text{m}$):

$$
\text{Unit of } L = \text{kg} \times (\text{m s}^{-1}) \times \text{m} = \text{kg m}^2\text{ s}^{-1}
$$

Replacing $\text{kg} \to M$, $\text{m} \to L$, and $\text{s} \to T$:

$$
[L] = [M^1 L^2 T^{-1}]
$$

---

### Example 5: Finding the Dimensions of Coefficient of Viscosity

**Idea / Strategy:** Rearrange Stokes' formula $F_v = 6\pi \eta r v$ to isolate the coefficient of viscosity $\eta$, and drop the dimensionless numerical constant $6\pi$.

The viscous force $F_v$ acting on a sphere of radius $r$ moving at velocity $v$ through a fluid of viscosity $\eta$ is:

$$
F_v = 6\pi \eta r v
$$

Rearranging for $\eta$:

$$
\eta = \frac{F_v}{6\pi r v}
$$

Since $6\pi$ is a pure number with no dimensions, we take the dimensional formula of both sides:

$$
[\eta] = \frac{[F_v]}{[r][v]} = \frac{[M L T^{-2}]}{[L][L T^{-1}]} = \frac{[M L T^{-2}]}{[L^2 T^{-1}]} = [M L^{-1} T^{-1}]
$$

---

### Example 6: Finding the Dimensions of Pressure and the Pascal

**Idea / Strategy:** Divide the dimensional formula of force by the dimensional formula of area.

Pressure $P$ is force per unit area:

$$
P = \frac{\text{Force}}{\text{Area}}
$$

Substitute $[F] = [M^1 L^1 T^{-2}]$ and $[\text{Area}] = [L^2]$:

$$
[P] = \frac{[M^1 L^1 T^{-2}]}{[L^2]} = [M^1 L^{-1} T^{-2}]
$$

Its SI unit is $\text{kg m}^{-1}\text{ s}^{-2}$, which is defined as **$1\text{ pascal}$ ($\text{Pa}$)**.

---

### Example 7: Finding the Dimensions of Surface Tension

**Idea / Strategy:** Use the definition of surface tension as force per unit length on an imaginary line.

Surface tension $S$ is given by:

$$
S = \frac{\text{Force}}{\text{Length}}
$$

Substitute $[F] = [M^1 L^1 T^{-2}]$ and $[\text{Length}] = [L]$:

$$
[S] = \frac{[M^1 L^1 T^{-2}]}{[L]} = [M^1 L^0 T^{-2}]
$$

Because $L^0 = 1$, length cancels out completely. Its SI base unit is $\text{kg s}^{-2}$ (or $\text{N/m}$).

---

### Example 8: Finding the Dimensions of the Universal Gravitational Constant $G$

**Idea / Strategy:** Isolate $G$ from the gravitational acceleration formula $g = \frac{GM}{r^2}$ and substitute the dimensions of $g$, $r$, and $M$.

From Newton's law of gravitation, the acceleration due to gravity $g$ at distance $r$ from a mass $M$ is:

$$
g = \frac{GM}{r^2}
$$

Solve for $G$:

$$
G = \frac{g r^2}{M}
$$

Substitute the units of $g$ ($\text{m s}^{-2}$), $r^2$ ($\text{m}^2$), and $M$ ($\text{kg}$):

$$
\text{Unit of } G = \frac{(\text{m s}^{-2})(\text{m}^2)}{\text{kg}} = \text{kg}^{-1}\text{ m}^3\text{ s}^{-2}
$$

Converting to dimensional symbols gives:

$$
[G] = [M^{-1} L^3 T^{-2}]
$$

---

## Complete Reference: Units and Dimensions of Physical Quantities

Before memorizing dozens of dimensional formulae, notice a pattern: almost every mechanical quantity is just a combination of $M$, $L$, and $T$, while thermal quantities bring in Kelvin ($K$). Keeping a few core formulas in mind like Force ($ML/T^2$), Energy ($ML^2/T^2$), and Power ($ML^2/T^3$) lets you derive nearly every entry in the table below on the spot.

| Quantity | Common Symbol | SI Unit | Dimension |
| :--- | :---: | :--- | :---: |
| Displacement | $s$ | Metre ($\text{m}$) | $L$ |
| Mass | $m, M$ | Kilogram ($\text{kg}$) | $M$ |
| Time | $t$ | Second ($\text{s}$) | $T$ |
| Area | $A$ | $\text{m}^2$ | $L^2$ |
| Volume | $V$ | $\text{m}^3$ | $L^3$ |
| Density | $\rho$ | $\text{kg/m}^3$ | $M/L^3$ |
| Velocity | $v, u$ | $\text{m/s}$ | $L/T$ |
| Acceleration | $a$ | $\text{m/s}^2$ | $L/T^2$ |
| Force | $F$ | Newton ($\text{N}$) | $ML/T^2$ |
| Work | $W$ | Joule ($\text{J}$) ($= \text{N--m}$) | $ML^2/T^2$ |
| Energy | $E, U, K$ | Joule ($\text{J}$) | $ML^2/T^2$ |
| Power | $P$ | Watt ($\text{W}$) ($= \text{J/s}$) | $ML^2/T^3$ |
| Momentum | $p$ | $\text{kg--m/s}$ | $ML/T$ |
| Gravitational constant | $G$ | $\text{N--m}^2/\text{kg}^2$ | $L^3/MT^2$ |
| Angle | $\theta, \phi$ | Radian | Dimensionless |
| Angular velocity | $\omega$ | Radian/$\text{s}$ | $T^{-1}$ |
| Angular acceleration | $\alpha$ | Radian/$\text{s}^2$ | $T^{-2}$ |
| Angular momentum | $L$ | $\text{kg--m}^2/\text{s}$ | $ML^2/T$ |
| Moment of inertia | $I$ | $\text{kg--m}^2$ | $ML^2$ |
| Torque | $\tau$ | $\text{N--m}$ | $ML^2/T^2$ |
| Angular frequency | $\omega$ | Radian/$\text{s}$ | $T^{-1}$ |
| Frequency | $\nu$ | Hertz ($\text{Hz}$) | $T^{-1}$ |
| Period | $T$ | $\text{s}$ | $T$ |
| Young's modulus | $Y$ | $\text{N/m}^2$ | $M/LT^2$ |
| Bulk modulus | $B$ | $\text{N/m}^2$ | $M/LT^2$ |
| Shear modulus | $\eta$ | $\text{N/m}^2$ | $M/LT^2$ |
| Surface tension | $S$ | $\text{N/m}$ | $M/T^2$ |
| Coefficient of viscosity | $\eta$ | $\text{N--s/m}^2$ | $M/LT$ |
| Pressure | $P, p$ | $\text{N/m}^2, \text{Pa}$ | $M/LT^2$ |
| Wavelength | $\lambda$ | $\text{m}$ | $L$ |
| Intensity of wave | $I$ | $\text{W/m}^2$ | $M/T^3$ |
| Temperature | $T$ | Kelvin ($\text{K}$) | $K$ |
| Specific heat capacity | $c$ | $\text{J/kg--K}$ | $L^2/T^2K$ |
| Stefan's constant | $\sigma$ | $\text{W/m}^2\text{--K}^4$ | $M/T^3K^4$ |
| Heat | $Q$ | $\text{J}$ | $ML^2/T^2$ |
| Thermal conductivity | $K$ | $\text{W/m--K}$ | $ML/T^3K$ |

---

## Special Cases: Dimensionless Quantities and Custom Base Systems

Not every physical quantity has dimensions and surprisingly, having **no dimensions** does not always mean having **no unit**. Moreover, the choice of $M$, $L$, and $T$ as our base quantities is a convention; any set of independent quantities can serve as a basis. Let us explore both ideas through two classic examples.

### Example 9: Unitless vs. Dimensionless Quantities

**Idea / Strategy:** Compare a ratio of two identical quantities that has no unit (like strain) with an angular ratio that carries a supplementary unit (like plane angle).

![Circle diagram illustrating angle in terms of arc length and radius](assets/radian-angle-definition-svg.webp)
*Figure: Plane angle is defined as the ratio of arc length to radius, making it dimensionless while still carrying the unit radian.*

1. **Can there be a physical quantity which has no unit and no dimensions?**
   **Yes   strain.** Strain is defined as the ratio of change in dimension to the original dimension (for example, $\frac{\Delta L}{L}$), so both its units and its dimensions $[L]/[L] = [M^0 L^0 T^0]$ cancel out completely.

2. **Can a physical quantity have a unit without having dimensions?**
   **Yes   angle with unit radian.** Angle is defined as arc length divided by radius:

$$
[\theta] = \left[\frac{s}{r}\right] = \frac{[L]}{[L]} = [M^0 L^0 T^0]
$$

So angle is completely dimensionless, yet it still carries the supplementary unit **radian**.

---

### Example 10: Dimensions of Mass in a Custom Base System ($V$, $T$, $F$)

**Idea / Strategy:** Express mass directly in terms of force, velocity, and time using $\text{Force} = \text{Mass} \times \text{Acceleration}$.

Suppose velocity ($V$), time ($T$), and force ($F$) are chosen as the basic quantities instead of $M$, $L$, and $T$. Find the dimensions of mass in this system.

Dimensionally, we know:

$$
\text{Force} = \text{Mass} \times \text{Acceleration}
$$

Write acceleration as velocity divided by time:

$$
\text{Force} = \text{Mass} \times \frac{\text{Velocity}}{\text{Time}}
$$

Solve for Mass:

$$
\text{Mass} = \frac{\text{Force} \times \text{Time}}{\text{Velocity}}
$$

Writing this in bracket notation using our new base symbols $F$, $T$, and $V$:

$$
[\text{Mass}] = [F T V^{-1}]
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Force ($F$) | $[M L T^{-2}]$ | Mass $\times$ Acceleration; Newton ($\text{N}$) or $\text{kg m s}^{-2}$ |
| Work / Energy / Torque | $[M L^2 T^{-2}]$ | Force $\times$ Distance; Joule ($\text{J}$) or $\text{N--m}$ |
| Power ($P$) | $[M L^2 T^{-3}]$ | Energy / Time; Watt ($\text{W}$) or $\text{kg m}^2\text{ s}^{-3}$ |
| Pressure / Elastic Moduli | $[M L^{-1} T^{-2}]$ | Force / Area; Pascal ($\text{Pa}$) or $\text{kg m}^{-1}\text{ s}^{-2}$ |
| Surface Tension ($S$) | $[M L^0 T^{-2}]$ | Force / Length; $\text{N/m}$ or $\text{kg s}^{-2}$ |
| Coefficient of Viscosity ($\eta$) | $[M L^{-1} T^{-1}]$ | From $F_v = 6\pi \eta r v$; $\text{N--s/m}^2$ |
| Gravitational Constant ($G$) | $[M^{-1} L^3 T^{-2}]$ | From $g = \frac{GM}{r^2}$; $\text{kg}^{-1}\text{ m}^3\text{ s}^{-2}$ |
| Angular Momentum ($L$) | $[M L^2 T^{-1}]$ | $M \times V \times r$; $\text{kg--m}^2/\text{s}$ |

---

## Common Mistakes and JEE Traps

- **Mistake 1: Assuming a dimensionless quantity must be unitless.**
  **Wrong:** "Angle has dimensions $[M^0 L^0 T^0]$, so it has no unit."
  **Right:** Angle is dimensionless ($[s/r] = [L]/[L] = [L^0]$), yet it has the supplementary SI unit **radian**. Strain, by contrast, has neither dimensions nor a unit.

- **Mistake 2: Including numerical constants like $6\pi$ in dimensional formulae.**
  **Wrong:** Writing $[\eta] = \frac{[F_v]}{6\pi [r][v]}$ and trying to assign units to $6\pi$.
  **Right:** Pure numbers such as $6\pi$ are dimensionless, so $[\eta] = \frac{[F_v]}{[r][v]} = [M L^{-1} T^{-1}]$.

- **Mistake 3: Confusing quantities that share the same dimensional formula.**
  **Wrong:** Assuming two quantities are the same physical quantity because both have dimensions $[M L^2 T^{-2}]$ (for example, Torque and Work/Energy) or $[M L^{-1} T^{-2}]$ (Pressure and Young's modulus).
  **Right:** Different physical quantities can share identical dimensional formulae; dimensions describe how a quantity scales with base quantities, not its complete physical meaning.

- **Mistake 4: Treating $M$, $L$, $T$ as the only possible base quantities.**
  **Wrong:** Assuming mass always has dimensions $[M^1 L^0 T^0]$ even when a problem defines a new set of fundamental quantities.
  **Right:** Any independent set of quantities (such as $V$, $T$, and $F$) can be chosen as basic quantities, in which case $[\text{Mass}] = [F T V^{-1}]$.

---

## Quick Check (Try It Yourself)

1. State the dimensional formula of **pressure** and express $1\text{ pascal}$ in terms of SI base units ($\text{kg}$, $\text{m}$, $\text{s}$).

<details>
<summary>Show Answer & Explanation</summary>

Pressure is defined as $P = \frac{\text{Force}}{\text{Area}}$. Substituting $[F] = [M^1 L^1 T^{-2}]$ and $[\text{Area}] = [L^2]$ gives:

$$
[P] = \frac{[M^1 L^1 T^{-2}]}{[L^2]} = [M^1 L^{-1} T^{-2}]
$$

In SI base units, $1\text{ pascal} = 1\text{ kg m}^{-1}\text{ s}^{-2}$.

</details>

2. Give one example of a physical quantity that has a **unit without dimensions**, and one example of a physical quantity that has **neither unit nor dimensions**.

<details>
<summary>Show Answer & Explanation</summary>

- **Unit without dimensions:** Plane angle ($\theta$), which has the unit **radian** even though $[\theta] = [s/r] = [L]/[L] = [M^0 L^0 T^0]$.
- **Neither unit nor dimensions:** **Strain**, which is a ratio of two identical quantities (such as change in length divided by original length).

</details>

3. If velocity ($V$), time ($T$), and force ($F$) are chosen as fundamental quantities, what is the dimensional formula of **mass**?

<details>
<summary>Show Answer & Explanation</summary>

From Newton's second law, $\text{Force} = \text{Mass} \times \frac{\text{Velocity}}{\text{Time}}$. Rearranging for mass:

$$
\text{Mass} = \frac{\text{Force} \times \text{Time}}{\text{Velocity}}
$$

Therefore, $[\text{Mass}] = [F T V^{-1}]$.

</details>

