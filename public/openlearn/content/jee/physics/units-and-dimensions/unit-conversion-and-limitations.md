## Introduction

Imagine you are buying apples at a market. Whether you ask for $1\text{ kg}$ of apples or $1000\text{ g}$ of apples, the actual amount of fruit in your bag does not change at all. Only the number and the unit change together: when the unit gets smaller (from kilograms to grams), the numerical value gets larger (from $1$ to $1000$).

In physics and engineering, scientists constantly switch between different systems of measurement such as the **SI (MKS)** system used in modern science and the **CGS** system still common in certain lab measurements or even invent custom unit systems tailored to a specific problem. Understanding how to convert quantities reliably between systems saves you from costly calculation errors. At the same time, knowing where dimensional analysis *stops* working is just as important as knowing how to use it, so you never try to force a tool to solve a problem it cannot handle.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic fundamental quantities (mass $M$, length $L$, time $T$), writing dimensional formulas for derived quantities like force ($[MLT^{-2}]$) and energy ($[ML^2T^{-2}]$), and the Principle of Homogeneity.

---

## Conversion of Units

### The Core Idea: Magnitude Stays Constant

Whenever you measure a physical quantity, you express its magnitude as the product of a numerical value ($n$) and a unit ($u$):

$$
Q = n u
$$

Because the physical quantity itself does not change when you switch measuring sticks, its total magnitude remains constant across all unit systems. If $n_1, n_2, n_3$ are the numerical values of the same physical quantity in units $u_1, u_2, u_3$, then:

$$
n_1 u_1 = n_2 u_2 = n_3 u_3
$$

In general, we write:

$$
n u = \text{constant} \quad \text{or} \quad n \propto \frac{1}{u}
$$

This inverse relationship tells us something very intuitive: **when the unit becomes smaller, the numerical value increases** (and vice versa).

For example, consider a length of $1\text{ m}$:

$$
1\text{ m} = 100\text{ cm} = 1000\text{ mm}
$$

Here, $\text{m} > \text{cm} > \text{mm}$, so the numerical values grow in the opposite order: $1 < 100 < 1000$.

### General Formula for Converting Between Systems

Suppose a physical quantity has dimensional formula $[M^a L^b T^c]$. In System 1, its fundamental units are $M_1, L_1, T_1$ and its numerical value is $n_1$. In System 2, its fundamental units are $M_2, L_2, T_2$ and we want to find its new numerical value $n_2$.

Setting $n_1 u_1 = n_2 u_2$:

$$
n_1 [M_1^a L_1^b T_1^c] = n_2 [M_2^a L_2^b T_2^c]
$$

Solving for $n_2$ gives the universal unit-conversion formula:

$$
n_2 = n_1 \left(\frac{M_1}{M_2}\right)^a \left(\frac{L_1}{L_2}\right)^b \left(\frac{T_1}{T_2}\right)^c
$$

```mermaid
flowchart TD
    A["Identify the physical quantity and its dimensional formula [M^a L^b T^c]"] --> B["List known values: n1, M1, L1, T1 and target units M2, L2, T2"]
    B --> C["Apply n1 u1 = n2 u2"]
    C --> D["Compute n2 = n1 (M1/M2)^a (L1/L2)^b (T1/T2)^c"]
    D --> E["Write final answer as n2 u2"]
```

---

## Worked Examples: Standard Unit Conversions

### Example 1: Converting $1\text{ N}$ (SI) to the CGS System

**Idea / Strategy:** Force is a derived quantity with dimensional formula $[M^1 L^1 T^{-2}]$. Use $n_1 u_1 = n_2 u_2$ with SI base units ($\text{kg}, \text{m}, \text{s}$) on the left and CGS base units ($\text{g}, \text{cm}, \text{s}$) on the right.

**Step 1: Write the dimensional formula and units.**
The dimensional formula of force is $[F] = [M L T^{-2}]$.
- In SI: $n_1 = 1$, $u_1 = \frac{\text{kg m}}{\text{s}^2}$ (called $1\text{ N}$).
- In CGS: $u_2 = \frac{\text{g cm}}{\text{s}^2}$ (called $1\text{ dyne}$).

**Step 2: Apply $n_1 u_1 = n_2 u_2$.**

$$
1 \left(\frac{\text{kg m}}{\text{s}^2}\right) = n_2 \left(\frac{\text{g cm}}{\text{s}^2}\right)
$$

**Step 3: Solve for $n_2$ by grouping matching base units.**

$$
n_2 = 1 \left(\frac{1\text{ kg}}{1\text{ g}}\right)^1 \left(\frac{1\text{ m}}{1\text{ cm}}\right)^1 \left(\frac{1\text{ s}}{1\text{ s}}\right)^{-2}
$$

Substitute $1\text{ kg} = 10^3\text{ g}$ and $1\text{ m} = 100\text{ cm} = 10^2\text{ cm}$:

$$
n_2 = 1 \left(\frac{10^3\text{ g}}{1\text{ g}}\right) \left(\frac{10^2\text{ cm}}{1\text{ cm}}\right) (1)^{-2} = 10^3 \times 10^2 = 10^5
$$

**Result:**

$$
1\text{ N} = 10^5\text{ dyne}
$$

---

### Example 2: Converting $1\text{ Joule}$ (SI) to the CGS System

**Idea / Strategy:** Energy (or work) has dimensional formula $[M^1 L^2 T^{-2}]$. Notice that length is now raised to the power $2$, which means the meter-to-centimeter conversion factor gets squared.

**Step 1: Write the dimensional formula and units.**
The dimensional formula of energy is $[E] = [M^1 L^2 T^{-2}]$.
- In SI: $n_1 = 1$, $u_1 = \frac{\text{kg m}^2}{\text{s}^2}$ (called $1\text{ Joule}$).
- In CGS: $u_2 = \frac{\text{g cm}^2}{\text{s}^2}$ (called $1\text{ Erg}$).

**Step 2: Apply $n_1 u_1 = n_2 u_2$.**

$$
1 \left(\frac{\text{kg m}^2}{\text{s}^2}\right) = n_2 \left(\frac{\text{g cm}^2}{\text{s}^2}\right)
$$

**Step 3: Solve for $n_2$.**

$$
n_2 = 1 \left(\frac{1\text{ kg}}{1\text{ g}}\right)^1 \left(\frac{1\text{ m}}{1\text{ cm}}\right)^2 \left(\frac{1\text{ s}}{1\text{ s}}\right)^{-2}
$$

Substitute $1\text{ kg} = 10^3\text{ g}$ and $1\text{ m} = 100\text{ cm}$:

$$
n_2 = 1 \left(\frac{10^3\text{ g}}{1\text{ g}}\right) \left(\frac{100\text{ cm}}{1\text{ cm}}\right)^2 (1)^{-2} = 10^3 \times 10^4 = 10^7
$$

**Result:**

$$
1\text{ Joule} = 10^7\text{ Erg}
$$

---

### Example 3: Converting the Universal Gravitational Constant $G$ from SI to CGS

**Idea / Strategy:** In SI, $G = 6.67 \times 10^{-11}\text{ m}^3 / (\text{kg s}^2)$, with dimensional formula $[M^{-1} L^3 T^{-2}]$. We can directly replace each SI base unit in the fraction with its CGS equivalent.

**Step 1: Write $G$ in SI base units.**

$$
G = 6.67 \times 10^{-11} \times \frac{\text{m}^3}{\text{kg s}^2}
$$

**Step 2: Substitute $1\text{ m} = 100\text{ cm}$, $1\text{ kg} = 1000\text{ g}$, and $1\text{ s} = 1\text{ s}$.**

$$
G = 6.67 \times 10^{-11} \times \frac{(100\text{ cm})^3}{1000\text{ g} \times (1\text{ s})^2}
$$

**Step 3: Simplify the powers of $10$.**
Since $(100)^3 = (10^2)^3 = 10^6$ and $1000 = 10^3$:

$$
G = 6.67 \times 10^{-11} \times \frac{10^6\text{ cm}^3}{10^3\text{ g s}^2} = 6.67 \times 10^{-11} \times 10^3\frac{\text{cm}^3}{\text{g s}^2}
$$

**Result:**

$$
G = 6.67 \times 10^{-8}\text{ cm}^3 / (\text{g s}^2)
$$

---

## Conversion to a New Hypothetical System

Sometimes a problem invents a brand-new system of units where the base units are not $1\text{ m}$, $1\text{ kg}$, and $1\text{ s}$, but custom sizes like $10\text{ cm}$, $10\text{ g}$, and $0.1\text{ s}$. The exact same principle ($n_1 u_1 = n_2 u_2$) applies just plug the new base units into the ratio!

### Example 4: Unit of Force in a Hypothetical System

In a particular system, the units of length, mass, and time are chosen to be $10\text{ cm}$, $10\text{ g}$, and $0.1\text{ s}$ respectively. What is the unit of force in this system equivalent to in Newtons?

**Idea / Strategy:** Express both $1\text{ dyne}$ (CGS unit of force) and $1\text{ }x$ (the unit of force in the new system) using $[F] = [M L T^{-2}]$, take their ratio to find $1\text{ }x$ in dynes, and then convert dynes to Newtons using $1\text{ N} = 10^5\text{ dyne}$.

**Step 1: Write $1\text{ dyne}$ and $1\text{ }x$ in terms of base units.**
- In CGS: $1\text{ dyne} = (1\text{ g})(1\text{ cm})(1\text{ s})^{-2}$
- In the new system: $1\text{ }x = (10\text{ g})(10\text{ cm})(0.1\text{ s})^{-2}$

**Step 2: Take the ratio $\frac{1\text{ dyne}}{1\text{ }x}$.**

$$
\frac{1\text{ dyne}}{1\text{ }x} = \left(\frac{1\text{ g}}{10\text{ g}}\right) \left(\frac{1\text{ cm}}{10\text{ cm}}\right) \left(\frac{1\text{ s}}{0.1\text{ s}}\right)^{-2}
$$

Notice that $\frac{1\text{ s}}{0.1\text{ s}} = 10$, so $(10)^{-2} = \frac{1}{100}$:

$$
\frac{1\text{ dyne}}{1\text{ }x} = \frac{1}{10} \times \frac{1}{10} \times \frac{1}{100} = \frac{1}{10,000}
$$

**Step 3: Convert to Newtons.**

$$
1\text{ }x = 10^4\text{ dyne}
$$

Since $1\text{ N} = 10^5\text{ dyne}$, multiplying both sides by $10$ gives:

$$
10\text{ }x = 10^5\text{ dyne} = 1\text{ N} \implies x = \frac{1}{10}\text{ N}
$$

**Result:** The unit of force in the new system is $\frac{1}{10}\text{ N}$.

---

### Example 5: Scaling Units of Length and Force to Find the New Unit of Energy

If the units of length and force are each increased four times, how does the unit of energy change?

**Idea / Strategy:** Factor the dimensional formula of energy $[E] = [M L^2 T^{-2}]$ into $[F][L]$ so we can directly substitute the scaling factors for force and length.

**Step 1: Rewrite $[E]$ in terms of force and length.**

$$
[E] = [M L^2 T^{-2}] = [M L T^{-2}][L] = [F][L]
$$

**Step 2: Apply the $4\times$ scaling to both force and length.**
Let the new unit of energy be $E'$:

$$
E' = (4 [M L T^{-2}])(4 L) = 16 [M L^2 T^{-2}]
$$

**Result:** The unit of energy increases $16$ times.

---

## Limitations of Dimensional Analysis

Dimensional analysis is a powerful tool for checking equations and deriving simple relationships, but it is not magic. It has four clear, fundamental limitations you must keep in mind.

### 1. No Information About Dimensionless Constants

Dimensional analysis yields only an empirical formula it cannot tell you the value of any pure number or dimensionless constant in an equation.

![Diagram of a simple gravity pendulum showing a bob suspended by a rod of length l](content/jee/physics/thermal-properties-of-matter/assets/simple-pendulum.webp)
*Figure: A simple gravity pendulum. Dimensional analysis determines how the time period depends on length and gravitational acceleration, but cannot find the dimensionless constant 2 pi.*

For example, when deriving the time period $T$ of a simple pendulum of length $\ell$ under gravity $g$, dimensional analysis gives:

$$
T = (\text{some number}) \sqrt{\frac{\ell}{g}}
$$

Because pure numbers have dimensions $[M^0 L^0 T^0]$, dimensional analysis cannot distinguish between:

$$
T = 2\sqrt{\frac{\ell}{g}}, \qquad T = 50\sqrt{\frac{\ell}{g}}, \qquad \text{or} \qquad T = 2\pi\sqrt{\frac{\ell}{g}}
$$

Only experiments (or full theoretical derivations) can reveal that the actual constant is $2\pi$.

### 2. Fails for Sums and Differences

This method works **only** when a physical quantity depends on other quantities through **multiplication and power relations** of the form:

$$
f = x^a y^b z^c
$$

It completely fails if a physical quantity depends on the **sum or difference** of two or more terms, such as:

$$
f = x + y - z
$$

For instance, you cannot derive the kinematic equation:

$$
S = ut + \frac{1}{2}at^2
$$

using dimensional analysis, because it is a sum of two separate terms ($ut$ and $\frac{1}{2}at^2$). Similarly, dimensional analysis cannot tell you whether a pendulum's time period has an additive constant like $T = \sqrt{\frac{\ell}{g}} + t_0$.

### 3. Fails for Trigonometric, Logarithmic, and Exponential Relations

Dimensional analysis works only when the dependence is a **power function**. It cannot derive formulas where a quantity depends on another quantity through:
- **Trigonometric functions** (such as $\sin\theta$ or $\cos\theta$)
- **Logarithmic functions** (such as $\log x$)
- **Exponential functions** (such as $e^x$)

Because these functions and their arguments are all dimensionless, dimensional analysis is blind to them. For example, it cannot distinguish $T = \sqrt{\frac{\ell}{g}}$ from $T = \sqrt{\frac{\ell}{g}}\sin(\dots)$ or $T = \sqrt{\frac{\ell}{g}}\log(\dots)$.

### 4. Limited to at Most Three Dependent Parameters in Mechanics

In mechanics, every dimensional equation equates the powers of only three fundamental dimensions: mass ($M$), length ($L$), and time ($T$). That gives you **only three algebraic equations**.

Because three equations can uniquely solve for at most **three unknown exponents**, dimensional analysis works in mechanics only when the quantity depends on **at most three independent parameters** never more than three.

---

## Quick Formula Summary

| Quantity / Concept | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Magnitude of a physical quantity | $Q = n u$ | $n$ = numerical value, $u$ = unit; $nu = \text{constant}$ |
| Unit conversion across systems | $n_1 u_1 = n_2 u_2 = n_3 u_3$ | Smaller unit $\implies$ larger numerical value |
| General conversion formula | $n_2 = n_1 \left(\frac{M_1}{M_2}\right)^a \left(\frac{L_1}{L_2}\right)^b \left(\frac{T_1}{T_2}\right)^c$ | For a quantity with dimensions $[M^a L^b T^c]$ |
| Force (SI to CGS) | $1\text{ N} = 10^5\text{ dyne}$ | $\text{N} = \text{kg m s}^{-2}$, $\text{dyne} = \text{g cm s}^{-2}$ |
| Energy / Work (SI to CGS) | $1\text{ Joule} = 10^7\text{ Erg}$ | $\text{J} = \text{kg m}^2\text{ s}^{-2}$, $\text{Erg} = \text{g cm}^2\text{ s}^{-2}$ |
| Gravitational constant $G$ | $6.67 \times 10^{-11}\text{ m}^3/(\text{kg s}^2) = 6.67 \times 10^{-8}\text{ cm}^3/(\text{g s}^2)$ | Dimensions: $[M^{-1} L^3 T^{-2}]$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to apply the exponent to the conversion factor:**
   - *Wrong:* When converting $1\text{ J} = 1\text{ kg m}^2/\text{s}^2$ to CGS, writing $1\text{ m}^2 = 100\text{ cm}^2$ and getting $10^3 \times 10^2 = 10^5\text{ Erg}$.
   - *Right:* Square the conversion factor too! $1\text{ m}^2 = (100\text{ cm})^2 = 10^4\text{ cm}^2$, giving $10^3 \times 10^4 = 10^7\text{ Erg}$.

2. **Inverting the ratio $\frac{M_1}{M_2}$ in hypothetical systems:**
   - *Wrong:* Confusing which system is $1$ (given) and which is $2$ (target), especially when $T_2 = 0.1\text{ s}$ is smaller than $1\text{ s}$ and raised to a negative power like $-2$.
   - *Right:* Always write $n_1 u_1 = n_2 u_2$ explicitly first, and keep units inside every fraction (e.g., $\left(\frac{1\text{ s}}{0.1\text{ s}}\right)^{-2} = 10^{-2} = \frac{1}{100}$) so you never flip a ratio by mistake.

3. **Assuming a dimensionally correct equation is physically complete:**
   - *Wrong:* Concluding that $T = \sqrt{\ell/g}$ is the exact formula for a pendulum because $[T] = [\sqrt{\ell/g}]$.
   - *Right:* Dimensional analysis cannot detect missing dimensionless constants like $2\pi$, nor can it detect extra terms like $+ \frac{1}{2}at^2$ or trigonometric factors like $\sin\theta$.

---

## Quick Check (Try It Yourself)

1. Using $n_1 u_1 = n_2 u_2$, convert a density of $1\text{ g}/\text{cm}^3$ into the SI system ($\text{kg}/\text{m}^3$).

<details>
<summary>Show Answer & Explanation</summary>

The dimensional formula of density is $[M^1 L^{-3} T^0]$. Using $n_1 u_1 = n_2 u_2$:

$$
n_2 = 1 \left(\frac{1\text{ g}}{1\text{ kg}}\right)^1 \left(\frac{1\text{ cm}}{1\text{ m}}\right)^{-3} = \left(\frac{1}{10^3}\right) \left(\frac{1}{10^{-2}}\right)^{-3} = 10^{-3} \times (10^{-2})^{-3} = 10^{-3} \times 10^6 = 10^3
$$

So, $1\text{ g}/\text{cm}^3 = 1000\text{ kg}/\text{m}^3$.

</details>

2. In a new system of units, the unit of mass is doubled, the unit of length is halved, and the unit of time is kept unchanged. How does the unit of force change compared to the SI unit?

<details>
<summary>Show Answer & Explanation</summary>

Force has dimensional formula $[F] = [M^1 L^1 T^{-2}]$. Replacing $M \to 2M$, $L \to \frac{1}{2}L$, and $T \to T$:

$$
F' = (2M)\left(\frac{1}{2}L\right)T^{-2} = 1 \cdot (M L T^{-2}) = F
$$

The unit of force remains **unchanged**.

</details>

3. Can dimensional analysis be used to derive the formula for the position of a particle moving with constant acceleration, $S = ut + \frac{1}{2}at^2$? Why or why not?

<details>
<summary>Show Answer & Explanation</summary>

**No.** Dimensional analysis only works when a physical quantity depends on other quantities through multiplication and power relations ($f = x^a y^b z^c$). It fails when the formula involves a sum or difference of terms ($f = x + y - z$), such as $ut + \frac{1}{2}at^2$, and it also cannot determine dimensionless constants like $\frac{1}{2}$.

</details>

