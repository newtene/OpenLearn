## Introduction

Imagine trying to buy fabric or time a race without a shared ruler or clock. If one person measures length in "handspans" and another measures it in "steps," nobody can agree on how long a table really is. Physics faces this exact problem on a much larger scale: to discover and communicate the laws of nature, every measurement must mean the exact same thing to everyone, everywhere.

In this lesson, you will learn what a **unit** is, the four properties a good unit must satisfy, how different **systems of units** (FPS, CGS, MKS, and SI) evolved, and how units are classified into **fundamental**, **derived**, and **supplementary** units.

**Prerequisites:** Basic arithmetic (multiplication, division, and exponents like $s^{-1}$ or $m^2$) and familiarity with everyday quantities such as length, mass, and time.

---

## Physical Quantities and Measurement

Before defining a unit, we need to know what we are measuring. Any quantity that can be measured and used to express the laws of nature is called a **physical quantity** for example, length, mass, time, force, and work done.

**Measurement** is simply the comparison of an unknown quantity with a known, fixed standard of the same physical quantity. When you measure a rod as $2\text{ m}$ long, you are saying it is $2$ times the standard metre.

Every measurement has two parts: a numerical value $n$ and a unit $u$.

$$
\text{Magnitude of a physical quantity} = n \times u = \text{constant}
$$

Because the actual physical size of the quantity does not change when you switch units (for instance, $1\text{ m} = 100\text{ cm}$), the numerical value and the size of the unit are inversely related:

$$
n_1 u_1 = n_2 u_2 \quad \text{and} \quad n \propto \frac{1}{u}
$$

If you choose a smaller unit, the numerical value gets larger; if you choose a larger unit, the numerical value gets smaller.

Physical quantities fall into two broad groups:

1. **Fundamental (Basic) Quantities:** Elementary quantities that are independent of one another and cover the entire span of physics. An international body called the **CGPM (General Conference on Weights and Measures)** selected seven physical quantities as fundamental.
2. **Derived Quantities:** Quantities that depend on, or can be derived from, fundamental quantities (such as volume, density, and pressure).

---

## What Is a Unit? (And Its Four Basic Properties)

A **unit** is the chosen standard magnitude of a physical quantity used to measure all other magnitudes of that same quantity such as the second for time, the metre for length, or the kilogram for mass.

Not just any reference qualifies as a reliable scientific unit. To be useful across laboratories, countries, and centuries, a unit must satisfy four basic properties:

1. **Well defined:** Its definition must be clear and unambiguous so there is no confusion about its exact size.
2. **Easily available and reproducible:** Anyone should be able to access or reproduce the standard without extreme difficulty.
3. **Invariable:** It must not change with time, place, or person. For example, using a human **step** as a unit of length is **not invariable**, because different people have different stride lengths.
4. **Accepted by all:** Scientists and everyday users around the world must agree to use it so measurements can be shared universally.

---

## Systems of Units

A **system of units** is a complete set of fundamental and derived units used to measure physical quantities. Over time, four major systems have been used in science and engineering:

| System of Units | Also Known As | Base Unit of Length | Base Unit of Mass | Base Unit of Time |
| :--- | :--- | :--- | :--- | :--- |
| **FPS System** | British Engineering System | Foot ($\text{ft}$) | Pound ($\text{lb}$) | Second ($\text{s}$) |
| **CGS System** | Gaussian System | Centimetre ($\text{cm}$) | Gram ($\text{g}$) | Second ($\text{s}$) |
| **MKS System** |   | Metre ($\text{m}$) | Kilogram ($\text{kg}$) | Second ($\text{s}$) |
| **SI System** | Rationalised MKS System | Metre ($\text{m}$) | Kilogram ($\text{kg}$) | Second ($\text{s}$) |

### Why SI Became the Global Standard

The **International System (SI) of Units** is a modification and expansion of the MKS system, which is why it is also called the **Rationalised MKS system**. While FPS, CGS, and MKS focus on three mechanical base quantities (length, mass, and time), the SI system expands this foundation to cover all branches of physics and chemistry by including **seven fundamental (base) units** and **two supplementary units**.

---

## Classification of Units

In the SI system, all units are grouped into three categories based on whether they stand alone, are built from base units, or measure angles.

```mermaid
flowchart TD
    A["SI Units"] --> B["Fundamental (Base) Units (7)"]
    A --> C["Derived Units"]
    A --> D["Supplementary Units (2)"]
    D --> E["Plane Angle: radian"]
    D --> F["Solid Angle: steradian"]
```

### Fundamental (Base) Units

The units of fundamental quantities are called **fundamental units** or **base units**. They are independent of one another. In the SI system, there are exactly seven base units:

![Diagram showing the seven SI base units: second, kilogram, mole, candela, kelvin, ampere, and metre](assets/si-base-units.webp)
*Figure: The seven SI base units and their interdependencies.*

| S.No. | Physical Quantity | SI Unit | Symbol |
| :--- | :--- | :--- | :--- |
| 1 | Length | Metre | $\text{m}$ |
| 2 | Mass | Kilogram | $\text{kg}$ |
| 3 | Time | Second | $\text{s}$ |
| 4 | Temperature | Kelvin | $\text{K}$ |
| 5 | Electric current | Ampere | $\text{A}$ |
| 6 | Luminous intensity | Candela | $\text{cd}$ |
| 7 | Amount of substance | Mole | $\text{mol}$ |

### Derived Units

The units of derived quantities that is, units that can be expressed in terms of the fundamental base units are called **derived units**. Whenever you combine base quantities through multiplication or division, their units combine in the exact same way.

Here is how common derived units are built directly from base units:

### Area

Area is length multiplied by breadth ($l \times b$). Since both are lengths measured in metres ($\text{m}$):

$$
\text{Unit of Area} = \text{m} \times \text{m} = \text{m}^2
$$

### Volume

Volume is length multiplied by breadth multiplied by height ($l \times b \times h$):

$$
\text{Unit of Volume} = \text{m} \times \text{m} \times \text{m} = \text{m}^3
$$

### Density

Density is mass divided by volume ($\frac{M}{V}$):

$$
\text{Unit of Density} = \frac{\text{kg}}{\text{m}^3} = \text{kg m}^{-3}
$$

### Force

Force is mass multiplied by acceleration ($M \times a$), where acceleration has units of $\frac{\text{m}}{\text{s}^2}$:

$$
\text{Unit of Force} = \text{kg} \times \frac{\text{m}}{\text{s}^2} = \text{kg m s}^{-2}
$$

Some derived units are given special names in honour of great scientists. The SI unit of force, $\text{kg m s}^{-2}$, is named the **Newton ($\text{N}$)**.

### Pressure

Pressure is force divided by area ($\frac{\text{Force}}{\text{Area}}$):

$$
\text{Unit of Pressure} = \frac{\text{kg m s}^{-2}}{\text{m}^2} = \text{kg m}^{-1}\text{s}^{-2}
$$

### Frequency

Frequency measures how many cycles occur per second, so its unit is $\text{s}^{-1}$. In honour of Heinrich Hertz, this unit is named **Hertz ($\text{Hz}$)**:

$$
1\text{ Hz} = 1\text{ s}^{-1}
$$

### Supplementary Units

In addition to the seven base units, the SI system defines two **supplementary units** for two purely geometric quantities:

![Diagram illustrating a solid angle of 1 steradian projecting an area of r squared on a sphere of radius r](assets/steradian-solid-angle.webp)
*Figure: A solid angle measured in steradians, the second SI supplementary unit.*

![Diagram illustrating a plane angle of 1 radian subtended by an arc equal in length to the radius](assets/radian-plane-angle.webp)
*Figure: A plane angle measured in radians, one of the two SI supplementary units.*

1. **Plane angle** (a 2D angle in a flat plane) is measured in **radian** ($\text{rad}$).
2. **Solid angle** (a 3D conical angle in space) is measured in **steradian** ($\text{sr}$).

---

## Worked Examples

### Example 1: Finding the Unit of Speed

**Problem:** Find the SI unit of speed.

**Idea / Strategy:** Speed is defined as the distance travelled per unit time. To find its unit, divide the base unit of distance (length) by the base unit of time.

**Step 1:** Write the defining formula for speed:

$$
\text{Speed} = \frac{\text{Distance}}{\text{Time}}
$$

**Step 2:** Substitute the SI base unit of distance ($\text{metre}$, $\text{m}$) and time ($\text{second}$, $\text{s}$):

$$
\text{Unit of speed} = \frac{\text{Unit of distance}}{\text{Unit of time}} = \frac{\text{metre}}{\text{second}} = \text{m/s} = \text{m s}^{-1}
$$

So, the SI unit of speed is $\text{m/s}$ (or $\text{m s}^{-1}$).

---

### Example 2: Deriving the Unit of Pressure from Base Units

**Problem:** Derive the SI base-unit expression for pressure starting from force and area.

**Idea / Strategy:** Express pressure in terms of force and area, then replace force with its base-unit expression ($\text{kg m s}^{-2}$) and area with $\text{m}^2$.

**Step 1:** Write the definition of pressure:

$$
\text{Pressure} = \frac{\text{Force}}{\text{Area}}
$$

**Step 2:** Substitute the unit of force ($\text{kg m s}^{-2}$) and the unit of area ($\text{m}^2$):

$$
\text{Unit of Pressure} = \frac{\text{kg m s}^{-2}}{\text{m}^2}
$$

**Step 3:** Simplify the power of $\text{m}$ using $\frac{\text{m}^1}{\text{m}^2} = \text{m}^{1-2} = \text{m}^{-1}$:

$$
\text{Unit of Pressure} = \text{kg m}^{-1}\text{s}^{-2}
$$

Thus, the SI derived unit of pressure in terms of base units is $\text{kg m}^{-1}\text{s}^{-2}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / SI Units |
| :--- | :--- | :--- |
| Measurement relation | $n_1 u_1 = n_2 u_2$ | Numerical value $\times$ unit is constant ($n \propto \frac{1}{u}$) |
| Area | $A = l \times b$ | $\text{m}^2$ |
| Volume | $V = l \times b \times h$ | $\text{m}^3$ |
| Density | $\rho = \frac{M}{V}$ | $\text{kg/m}^3$ or $\text{kg m}^{-3}$ |
| Speed | $v = \frac{\text{Distance}}{\text{Time}}$ | $\text{m/s}$ or $\text{m s}^{-1}$ |
| Force | $F = M \times a$ | $\text{kg m s}^{-2} = \text{Newton (N)}$ |
| Pressure | $P = \frac{\text{Force}}{\text{Area}}$ | $\text{kg m}^{-1}\text{s}^{-2}$ |
| Frequency | $\nu = \frac{1}{T}$ | $\text{Hertz (Hz)} = \text{s}^{-1}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing "gram" with the SI base unit of mass:**
   - **Wrong:** Thinking the SI base unit of mass is gram ($\text{g}$) because metre ($\text{m}$) and second ($\text{s}$) have no prefixes.
   - **Right:** Gram ($\text{g}$) is the CGS base unit. The SI base unit of mass is the **kilogram ($\text{kg}$)**.

2. **Treating variable human measurements as valid units:**
   - **Wrong:** Assuming any everyday distance like a "step" or "footstep" satisfies the properties of a standard unit.
   - **Right:** A unit must be **invariable**. A step varies from person to person, so it fails the invariability requirement.

3. **Mixing up radian and steradian:**
   - **Wrong:** Using radian for 3D solid angles or steradian for 2D plane angles.
   - **Right:** **Radian** is the supplementary unit for **plane angle**, while **steradian** is the supplementary unit for **solid angle**.

4. **Forgetting negative exponents when moving units from denominator to numerator:**
   - **Wrong:** Writing pressure as $\text{kg m s}^{-2}$ or density as $\text{kg m}^3$.
   - **Right:** Dividing by $\text{m}^3$ gives $\text{m}^{-3}$, so density is $\text{kg m}^{-3}$ and pressure is $\frac{\text{kg m s}^{-2}}{\text{m}^2} = \text{kg m}^{-1}\text{s}^{-2}$.

---

## Quick Check (Try It Yourself)

1. Why is a human "step" not suitable as a standard unit of length? Which of the four basic properties of a unit does it violate?

<details>
<summary>Show Answer & Explanation</summary>

A human step is not suitable as a standard unit of length because step length differs from person to person (and even for the same person). It violates the property that a unit must be **invariable**.

</details>

2. Which system of units is also known as the **Gaussian System**, and what are its three fundamental units?

<details>
<summary>Show Answer & Explanation</summary>

The **CGS (Centimetre Gram Second) System** is also known as the Gaussian System. Its three fundamental units are **centimetre ($\text{cm}$)** for length, **gram ($\text{g}$)** for mass, and **second ($\text{s}$)** for time.

</details>

3. Express the SI unit of **force** ($\text{Newton}$) and **frequency** ($\text{Hertz}$) purely in terms of SI base units.

<details>
<summary>Show Answer & Explanation</summary>

- **Force (Newton, $\text{N}$):** Since $\text{Force} = \text{Mass} \times \text{Acceleration}$, its base-unit form is $\text{kg m s}^{-2}$.
- **Frequency (Hertz, $\text{Hz}$):** Its base-unit form is $\text{s}^{-1}$.

</details>

