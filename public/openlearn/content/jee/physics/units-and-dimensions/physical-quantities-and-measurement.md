## Introduction

Imagine walking into a room where two grandmasters are playing a game of chess, and nobody has given you the rulebook. At first, every move looks mysterious. After watching for a long time, you begin to notice patterns how a bishop glides diagonally or how a knight hops in an L-shape. **Physics** works the same way: it is the study of nature and its laws, where we observe everyday events and work backward to uncover the hidden rules governing the universe.

Why does measurement matter here? You cannot test or state a rule of nature using vague words like "fast," "heavy," or "bright." To turn observations into precise physical laws, you need numbers attached to agreed-upon standards a distance in metres, a time in seconds, a mass in kilograms.

**Prerequisites:** Basic arithmetic, simple ratios, and familiarity with rearranging elementary algebraic equations (such as solving $a \times b = c$).

## Physics as Nature's Chess Game

Richard Feynman offered a vivid analogy for what it means to understand nature. Suppose you do not know the rules of chess, yet you are allowed to watch the players make moves. By watching the game for a long time, you can deduce some of the rules and use them to explain why a player chose a particular move. Even if you know all the rules, predicting the best move in a complex board position remains challenging yet knowing the basic rules is the minimum requirement for making any progress.

There is another twist to this game. Watching only part of a match might lead you to guess a rule incorrectly. Suddenly, an experienced player makes a move you have never seen before, surprising you and forcing you to discard your old guess and frame a better rule.

In this analogy:

- **Nature** is the grand chess player.
- **Events in nature** (a falling apple, a glowing bulb, a moving car) are the moves on the board.
- **Laws of physics** are the basic rules we deduce by watching those moves. Whenever a new event defies our earlier rule, we declare the old rule inapplicable or wrong and discover a new one.

## Physical Quantities and Measurement

To express the rules of nature mathematically, we need measurable properties. **Physical quantities** are all quantities that can be measured and used to define the laws of nature. Common examples include **time**, **length**, **mass**, **force**, and **work done**. In physics, we study these physical quantities and the relationships between them.

**Measurement** is the comparison of a given quantity with a standard of the same physical quantity. When you measure the length of a table with a metre stick, you are simply counting how many times the standard "1 metre" fits into the table's length.

### The Magnitude Relation ($n u = \text{constant}$)

Every measurement has two parts: a **numerical value** ($n$) and a **unit** ($u$). Think about measuring the length of a room. Whether you state it as $5\text{ m}$ or $500\text{ cm}$, the actual physical length of the room has not changed only the size of the unit you used to count it has changed.

Intuitively, if you choose a *smaller* unit (like centimetres instead of metres), you will need *more* of them to cover the same physical length, so the numerical value increases. This leads directly to the fundamental magnitude relation:

$$
\text{Magnitude of a physical quantity} = (\text{Numerical value})(\text{unit}) = n u
$$

Because the actual magnitude of a physical quantity never changes when we express it in a different unit, the product of the numerical value and the unit always remains constant:

$$
n u = \text{constant}
$$

If the same physical quantity is expressed in two different units $u_1$ and $u_2$ with corresponding numerical values $n_1$ and $n_2$, we get:

$$
n_1 u_1 = n_2 u_2
$$

From $n u = \text{constant}$, we can also see that the numerical value is inversely proportional to the size of the unit:

$$
n \propto \frac{1}{u}
$$

A larger unit gives a smaller numerical value, and a smaller unit gives a larger numerical value.

## Classification of Physical Quantities

Physical quantities are classified into two categories based on whether they stand on their own or are built from other quantities:

```mermaid
flowchart TD
    PQ["Physical Quantities"] --> FQ["Fundamental (Basic) Quantities<br/>Independent; 7 chosen by CGPM"]
    PQ --> DQ["Derived Quantities<br/>Depend on / derived from fundamental quantities"]
    FQ --> EX1["Length, Time, Mass, Temperature,<br/>Electric Current, Luminous Intensity,<br/>Amount of Substance"]
    DQ --> EX2["Volume, Pressure, Density,<br/>Speed, Force, Work Done"]
```

### Fundamental (Basic) Quantities

**Fundamental (or basic) quantities** are the elementary quantities that cover the entire span of physics. Any other physical quantity can be derived from them, and all basic quantities in a chosen set must be **independent of each other**.

### CGPM's Seven Fundamental Quantities

An international organization named **CGPM** (General Conference on Weights and Measures) chose seven physical quantities as basic or fundamental quantities for our system of measurement:

![Diagram showing the seven SI base units as labeled circles](assets/si-base-units.webp)
*Figure: The seven SI base units corresponding to CGPM's seven fundamental quantities.*

| S.No. | Fundamental Quantity | Dimensional Symbol | SI Unit | Unit Symbol |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Length | $[L]$ | Metre | $\text{m}$ |
| 2 | Time | $[T]$ | Second | $\text{s}$ |
| 3 | Mass | $[M]$ | Kilogram | $\text{kg}$ |
| 4 | Temperature | $[K]$ | Kelvin | $\text{K}$ |
| 5 | Electrical current | $[A]$ | Ampere | $\text{A}$ |
| 6 | Luminous Intensity | $[Cd]$ | Candela | $\text{cd}$ |
| 7 | Amount of Substance | $[mol]$ | Mole | $\text{mol}$ |

These seven quantities are the elementary quantities chosen on our planet as the standard foundation of measurement.

### The Independence Criterion for Basic Quantities

Why did CGPM pick those seven, and could we pick a different set? In fact, **any set of independent quantities** can be chosen as basic quantities, as long as all other physical quantities can be derived from them and no quantity in the chosen set can be written purely in terms of the others in that same set.

For example, suppose on some other planet scientists chose the following seven quantities as basic quantities:

- Area ($A$)
- Velocity ($V$)
- Density ($\rho$)
- Specific Heat Capacity ($S$)
- Resistance ($R$)
- Luminous Intensity ($Cd$)
- Amount of substance ($mol$)

This is a **valid alternative set** because none of these seven quantities can be expressed solely in terms of the remaining six.

By contrast, you **cannot** choose:

- **Distance ($d$), Time ($t$), and Velocity ($v$)** together as basic quantities, because they are linked by the relation $V = \frac{d}{t}$ (they are not independent).
- **Length ($L$), Area ($A$), and Velocity ($V$)** together as basic quantities, because $\text{Area} = (\text{Length})^2$, so Length and Area are not independent of each other.

### Derived Quantities

**Derived quantities** are physical quantities that depend upon fundamental quantities or can be derived from fundamental quantities.

Three classic examples are:

- **Volume:** Depends on length multiplied three times ($\text{length} \times \text{breadth} \times \text{height}$), with SI unit $\text{m}^3$.
- **Density:** Defined as mass per unit volume ($\frac{M}{V}$), with SI unit $\text{kg/m}^3$ (or $\text{kg m}^{-3}$).
- **Pressure:** Defined as force per unit area ($\frac{\text{Force}}{\text{Area}}$), with SI unit $\text{kg m}^{-1}\text{s}^{-2}$ (also called pascal, $\text{Pa}$).

## Progressive Worked Examples

### Example 1: Comparing Numerical Values Across Units

**Idea / Strategy:** Use the invariance of magnitude ($n_1 u_1 = n_2 u_2$) and inverse proportionality ($n \propto \frac{1}{u}$) to relate numerical values in two different units.

A student measures the length of a laboratory bench as $2.5\text{ m}$ and records it in centimetres as $250\text{ cm}$. Verify the $n u = \text{constant}$ relation and identify which unit is larger.

**Step 1:** Identify the numerical values and units in both representations.
In the first measurement, $n_1 = 2.5$ and $u_1 = \text{m}$.
In the second measurement, $n_2 = 250$ and $u_2 = \text{cm}$.

**Step 2:** Substitute $1\text{ m} = 100\text{ cm}$ into $n_1 u_1$ to compare with $n_2 u_2$.

$$
n_1 u_1 = 2.5 \times (100\text{ cm}) = 250\text{ cm} = n_2 u_2
$$

**Step 3:** Compare the unit sizes and numerical values.
Since $1\text{ m} > 1\text{ cm}$, the metre is the larger unit, so its numerical value ($2.5$) is smaller than the numerical value in centimetres ($250$), confirming $n \propto \frac{1}{u}$.

### Example 2: Expressing Derived Quantities in Terms of Base Units

**Idea / Strategy:** Break each derived quantity down into its defining physical formula and substitute the SI base units for Length ($\text{m}$), Mass ($\text{kg}$), and Time ($\text{s}$).

Express the SI units of **Density** and **Pressure** purely in terms of the CGPM fundamental units.

**Step 1:** Find the derived unit of **Density**.
Density is mass divided by volume, and volume is $\text{length} \times \text{breadth} \times \text{height}$:

$$
\text{Unit of Volume} = \text{m} \times \text{m} \times \text{m} = \text{m}^3
$$

$$
\text{Unit of Density} = \frac{\text{Unit of Mass}}{\text{Unit of Volume}} = \frac{\text{kg}}{\text{m}^3} = \text{kg m}^{-3}
$$

**Step 2:** Find the derived unit of **Force** first (needed for Pressure).
Force is mass times acceleration ($\text{m/s}^2$):

$$
\text{Unit of Force} = \text{kg} \times \frac{\text{m}}{\text{s}^2} = \text{kg m s}^{-2}
$$

**Step 3:** Find the derived unit of **Pressure**.
Pressure is force divided by area ($\text{m}^2$):

$$
\text{Unit of Pressure} = \frac{\text{kg m s}^{-2}}{\text{m}^2} = \text{kg m}^{-1}\text{s}^{-2}
$$

### Example 3: Testing Independence of a Proposed Set of Basic Quantities

**Idea / Strategy:** Check whether any quantity in the proposed set can be written purely in terms of the other quantities in the same set. If such a relation exists, the set is invalid.

Determine whether the set $\{ \text{Length } (L), \text{ Area } (A), \text{ Velocity } (V) \}$ can be chosen as fundamental quantities, and contrast it with $\{ \text{Area } (A), \text{ Velocity } (V), \text{ Density } (\rho) \}$.

**Step 1:** Test the first set $\{ L, A, V \}$.
Area is defined as the square of length:

$$
A = L^2
$$

Because $A$ depends directly on $L$, these quantities are **not independent**. Therefore, $\{ L, A, V \}$ **cannot** be chosen as basic quantities.

**Step 2:** Test the second set $\{ A, V, \rho \}$.
- Area ($A$) involves only length ($L^2$).
- Velocity ($V$) involves length and time ($L T^{-1}$) time cannot be obtained from $A$ alone.
- Density ($\rho$) involves mass and length ($M L^{-3}$) mass cannot be obtained from $A$ and $V$ alone.

Since none of $A$, $V$, or $\rho$ can be expressed purely in terms of the other two, they are mutually independent and form a **valid** subset of basic quantities.

## Quick Formula Summary

| Quantity / Relation | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Magnitude of a physical quantity | $\text{Magnitude} = n u$ | $n$ = numerical value, $u$ = unit |
| Unit-conversion invariance | $n_1 u_1 = n_2 u_2$ | Product $n u$ stays constant across units |
| Inverse proportionality | $n \propto \frac{1}{u}$ | Smaller unit gives larger numerical value |
| Volume (derived) | $V = l \times b \times h$ | SI unit: $\text{m}^3$ |
| Density (derived) | $\rho = \frac{M}{V}$ | SI unit: $\text{kg m}^{-3}$ |
| Pressure (derived) | $P = \frac{\text{Force}}{\text{Area}}$ | SI unit: $\text{kg m}^{-1}\text{s}^{-2}$ |

## Common Mistakes and JEE Traps

1. **Thinking the magnitude changes when the unit changes**
   - **Wrong:** Thinking $1000\text{ mm}$ is a "larger physical length" than $1\text{ m}$ because $1000 > 1$.
   - **Right:** Both represent the exact same magnitude ($n_1 u_1 = n_2 u_2$). Only the numerical value $n$ increases because the unit $u$ became smaller ($n \propto \frac{1}{u}$).

2. **Picking dependent quantities as fundamental quantities**
   - **Wrong:** Assuming any three familiar quantities like $\{ \text{distance } d, \text{ time } t, \text{ velocity } v \}$ or $\{ \text{Length } L, \text{ Area } A, \text{ Velocity } V \}$ can serve as basic quantities.
   - **Right:** Basic quantities must be mutually independent. Since $V = \frac{d}{t}$ and $A = L^2$, neither set is independent and both are invalid.

3. **Assuming CGPM's seven quantities are the only possible fundamental set in the universe**
   - **Wrong:** Believing Length, Mass, and Time are the *only* quantities that can ever be fundamental.
   - **Right:** Any set of independent quantities (such as Area $A$, Velocity $V$, Density $\rho$, Specific Heat Capacity $S$, Resistance $R$, Luminous Intensity $Cd$, and $mol$) can be chosen as basic quantities, provided all other quantities can be derived from them.

## Quick Check (Try It Yourself)

1. A physical quantity is measured as $n_1$ in a unit $u_1$ and $n_2$ in a unit $u_2$. If $u_1$ is $100$ times larger than $u_2$, what is the ratio $\frac{n_1}{n_2}$?

<details>
<summary>Show Answer & Explanation</summary>

Since the magnitude of a physical quantity remains constant, $n_1 u_1 = n_2 u_2$. Given $u_1 = 100 u_2$:

$$
\frac{n_1}{n_2} = \frac{u_2}{u_1} = \frac{u_2}{100 u_2} = \frac{1}{100}
$$

Because $u_1$ is larger, its numerical value $n_1$ is smaller by the same factor ($n \propto \frac{1}{u}$).

</details>

2. List all seven fundamental quantities chosen by CGPM along with their dimensional symbols and SI unit symbols.

<details>
<summary>Show Answer & Explanation</summary>

The seven CGPM fundamental quantities are:
1. Length ($[L]$)   metre ($\text{m}$)
2. Time ($[T]$)   second ($\text{s}$)
3. Mass ($[M]$)   kilogram ($\text{kg}$)
4. Temperature ($[K]$)   kelvin ($\text{K}$)
5. Electrical current ($[A]$)   ampere ($\text{A}$)
6. Luminous Intensity ($[Cd]$)   candela ($\text{cd}$)
7. Amount of Substance ($[mol]$)   mole ($\text{mol}$)

</details>

3. Can $\{ \text{Length } (L), \text{ Area } (A), \text{ Time } (T) \}$ be chosen as a set of fundamental quantities? Explain why or why not.

<details>
<summary>Show Answer & Explanation</summary>

No, it cannot be chosen as a set of fundamental quantities. Fundamental quantities must be independent of each other, whereas Area depends directly on Length through $\text{Area} = (\text{Length})^2$.

</details>

