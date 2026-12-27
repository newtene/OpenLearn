## Introduction

Imagine baking cookies in an oven or watching an iron gate rust in the rain. Knowing *whether* a reaction can happen is only half the story in chemistry and industry, we also need to know *how fast* it happens. A reaction that takes a fraction of a second behaves very differently from one that takes years, and controlling that speed is essential in everything from manufacturing ammonia to designing medicines.

Think of a crowded hallway: the more people walking through it at once, the more often they bump into each other. In a similar way, chemical reactions usually speed up when reactant molecules are more crowded (higher concentration) and slow down as reactants get used up.

Before diving in, make sure you are comfortable with:
- Writing balanced chemical equations and reading stoichiometric coefficients.
- Molar concentration (moles per liter, $\text{mol L}^{-1}$ or $\text{M}$).
- The basic definition of **rate of reaction**: for $a\text{A} + b\text{B} \rightarrow c\text{C} + d\text{D}$,

$$
\text{Rate} = -\frac{1}{a}\frac{d[\text{A}]}{dt} = -\frac{1}{b}\frac{d[\text{B}]}{dt} = \frac{1}{c}\frac{d[\text{C}]}{dt} = \frac{1}{d}\frac{d[\text{D}]}{dt}
$$

## Rate Law and Differential Rate Equation

When you look at a balanced chemical equation, it is tempting to assume that the reaction rate depends on the reactant concentrations raised to their stoichiometric coefficients. However, real reactions often proceed through multiple hidden steps, so the balanced equation alone cannot tell us how concentration affects speed. We have to measure it in the lab.

The experimental mathematical expression that links the rate of a reaction to the molar concentrations of its reactants is called the **rate law**.

Consider a general reaction:

$$
a\text{A} + b\text{B} \rightarrow \text{Product}
$$

Experimentally, the rate is proportional to the product of the molar concentrations of the reactants, each raised to a specific power:

$$
\text{Rate} \propto [\text{A}]^x [\text{B}]^y
$$

Replacing the proportionality sign with a constant $k$ gives the **differential rate equation** (also called the **rate expression**):

$$
\text{Rate} = k[\text{A}]^x [\text{B}]^y
$$

Here:
- $[\text{A}]$ and $[\text{B}]$ are the molar concentrations of reactants $\text{A}$ and $\text{B}$.
- $x$ and $y$ are **experimentally determined exponents**. They **may or may not** be equal to the stoichiometric coefficients $a$ and $b$.
- $k$ is the proportionality constant, known as the **rate constant** or **specific reaction rate**.

In general, for any reaction, we can write:

$$
\text{Rate} \propto (\text{conc.})^{\text{order}} \implies \text{Rate} = k(\text{conc.})^{\text{order}}
$$

## Rate Constant ($k$)

Why is $k$ also called the **specific reaction rate**? Imagine setting the concentration of every reactant equal to $1\text{ mol L}^{-1}$ (unit concentration). Substituting $[\text{A}] = 1$ and $[\text{B}] = 1$ into the rate law gives:

$$
\text{Rate} = k(1)^x(1)^y = k
$$

So, the **rate constant ($k$)** is simply the rate of the reaction when all reactants are at unit concentration.

Two crucial properties of $k$ to remember:
- **Independent of concentration:** Changing the concentration of reactants changes the *rate* of the reaction, not $k$.
- **Depends only on temperature and catalyst:** Raising the temperature or adding a catalyst changes the value of $k$.

## Order of Reaction

If the rate law tells us *how* concentrations affect the rate, the **order of reaction** gives us a single number summarizing that sensitivity.

The **order of reaction** is defined as the sum of the powers of the concentration terms present in the rate law expression.

For the rate law $\text{Rate} = k[\text{A}]^x [\text{B}]^y$:
- $x$ is the **order with respect to $\text{A}$**.
- $y$ is the **order with respect to $\text{B}$**.
- $n = x + y$ is the **overall order of the reaction**.

Key characteristics of reaction order:
- **Experimental quantity:** You cannot read it off a balanced chemical equation (except when a reaction is known to be an *elementary*, single-step reaction, where orders equal stoichiometric coefficients).
- **Can take various values:** Order with respect to a reactant or overall can be **zero**, **positive** (integer), **fractional**, or even **negative**.
- **Shows concentration sensitivity:** For example, if $x = 0$ (zero order in $\text{A}$), changing $[\text{A}]$ has no effect on the rate. If $x = 2$, doubling $[\text{A}]$ quadruples the rate.

## Units of Rate Constant ($k$)

Because the rate of reaction always has fixed units (such as $\text{mol L}^{-1}\text{ time}^{-1}$), but the concentration term $[\text{A}]^n$ changes its power with the order $n$, the rate constant $k$ must adjust its units so that both sides of the rate equation match.

Let us derive the general unit of $k$ step by step for a reaction $\text{A} \rightarrow \text{Product}$ with $\text{Rate} = k[\text{A}]^n$:

### Step 1: Rearrange for $k$

$$
k = \frac{\text{Rate}}{[\text{A}]^n}
$$

### Step 2: Substitute the units of rate and concentration

$$
\text{Unit of } k = \frac{\text{mol L}^{-1}\text{ time}^{-1}}{(\text{mol L}^{-1})^n}
$$

### Step 3: Simplify the exponent

$$
\text{Unit of } k = \left(\frac{\text{mol}}{\text{L}}\right)^{1-n} \text{time}^{-1}
$$

For **gaseous reactions**, when rate and concentrations are expressed in terms of pressure ($\text{atm}$), the general unit of $k$ becomes:

$$
\text{Unit of } k = (\text{atm})^{1-n} \text{time}^{-1}
$$

Plugging in $n = 0, 1, 2$ gives the most common specific units:

| Order ($n$) | Rate Law | General Substitution | Specific Unit of $k$ (Concentration) | Specific Unit of $k$ (Gas, $\text{atm}$) |
| :--- | :--- | :--- | :--- | :--- |
| $n = 0$ (Zero order) | $\text{Rate} = k[\text{A}]^0 = k$ | $(\text{mol L}^{-1})^{1-0}\text{ time}^{-1}$ | $\text{mol L}^{-1}\text{ time}^{-1}$ | $\text{atm time}^{-1}$ |
| $n = 1$ (First order) | $\text{Rate} = k[\text{A}]^1$ | $(\text{mol L}^{-1})^{1-1}\text{ time}^{-1}$ | $\text{time}^{-1}$ | $\text{time}^{-1}$ |
| $n = 2$ (Second order) | $\text{Rate} = k[\text{A}]^2$ | $(\text{mol L}^{-1})^{1-2}\text{ time}^{-1}$ | $\text{mol}^{-1}\text{ L time}^{-1}$ | $\text{atm}^{-1}\text{ time}^{-1}$ |

Notice a neat pattern: for a **zero-order** reaction, $k$ has the exact same units as the rate of reaction itself; for a **first-order** reaction, $k$ depends only on time ($\text{s}^{-1}$, $\text{min}^{-1}$, etc.) and not on concentration or pressure units at all.

## Worked Examples

### Example 1: Relating Rate Constants of Different Species

For the reaction $2\text{NH}_3 \rightarrow \text{N}_2 + 3\text{H}_2$, suppose the rates of disappearance and appearance are given by:

$$
-\frac{d[\text{NH}_3]}{dt} = k_1[\text{NH}_3], \quad \frac{d[\text{N}_2]}{dt} = k_2[\text{NH}_3], \quad \frac{d[\text{H}_2]}{dt} = k_3[\text{NH}_3]
$$

Find the relation between $k_1$, $k_2$, and $k_3$.

**Idea / Strategy:** All three individual species rates are linked to the single overall rate of reaction through their stoichiometric coefficients. Equate them first, then substitute the $k$ expressions.

**Step 1: Write the stoichiometric rate relation**

$$
\text{Rate of reaction} = -\frac{1}{2}\frac{d[\text{NH}_3]}{dt} = \frac{d[\text{N}_2]}{dt} = \frac{1}{3}\frac{d[\text{H}_2]}{dt}
$$

**Step 2: Substitute the given expressions**

$$
\frac{1}{2}k_1[\text{NH}_3] = k_2[\text{NH}_3] = \frac{1}{3}k_3[\text{NH}_3]
$$

**Step 3: Cancel $[\text{NH}_3]$ and clear fractions**

Dividing all terms by $[\text{NH}_3]$ gives:

$$
\frac{k_1}{2} = k_2 = \frac{k_3}{3}
$$

Multiplying throughout by $6$ (the least common multiple of $2$ and $3$) gives:

$$
3k_1 = 6k_2 = 2k_3
$$

### Example 2: Effect of Concentration, Pressure, and Volume Changes on Rate

The rate law for the gaseous reaction $\text{A}(g) + 2\text{B}(g) \rightarrow \text{C}(g)$ is $r = k[\text{A}][\text{B}]^2$. Find the effect on the rate of reaction ($r'$) if:
1. Concentrations of both $\text{A}$ and $\text{B}$ are tripled.
2. Pressure of only $\text{B}$ is halved.
3. Volume of the container is reduced to $1/4\text{th}$ of the initial volume.

**Idea / Strategy:** Express the new concentrations $[\text{A}]'$ and $[\text{B}]'$ in terms of the original $[\text{A}]$ and $[\text{B}]$, and substitute them into $r' = k[\text{A}]'[\text{B}]'^2$. Remember that for gases at constant temperature, $C = \frac{P}{RT}$ (concentration is directly proportional to partial pressure) and $C = \frac{n}{V}$ (concentration is inversely proportional to volume).

### Part 1: Concentrations of both $\text{A}$ and $\text{B}$ are tripled

Here, $[\text{A}]' = 3[\text{A}]$ and $[\text{B}]' = 3[\text{B}]$.

$$
r' = k(3[\text{A}])(3[\text{B}])^2 = 3 \times 9 \times k[\text{A}][\text{B}]^2 = 27r
$$

The rate increases to **$27$ times** the initial rate.

### Part 2: Pressure of only $\text{B}$ is halved

Since $C = \frac{P}{RT}$ at constant temperature, halving the pressure of $\text{B}$ reduces $[\text{B}]$ to half: $[\text{B}]' = \frac{1}{2}[\text{B}]$, while $[\text{A}]' = [\text{A}]$.

$$
r' = k[\text{A}]\left(\frac{1}{2}[\text{B}]\right)^2 = \frac{1}{4}k[\text{A}][\text{B}]^2 = \frac{r}{4}
$$

The rate becomes **$1/4\text{th}$** of the initial rate.

### Part 3: Volume of the container is reduced to $1/4\text{th}$ of the initial volume

Since molar concentration is moles divided by volume, reducing the volume to $1/4\text{th}$ increases the concentration of every gas by $4$ times: $[\text{A}]' = 4[\text{A}]$ and $[\text{B}]' = 4[\text{B}]$.

$$
r' = k(4[\text{A}])(4[\text{B}])^2 = 4 \times 16 \times k[\text{A}][\text{B}]^2 = 64r
$$

The rate increases to **$64$ times** the initial rate.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Differential rate equation | $\text{Rate} = k[\text{A}]^x[\text{B}]^y$ | $k$ = rate constant; $x, y$ = experimental orders |
| Overall order of reaction | $n = x + y$ | Sum of concentration exponents in rate law |
| General unit of $k$ (solution) | $\left(\frac{\text{mol}}{\text{L}}\right)^{1-n}\text{time}^{-1}$ | Depends on overall order $n$ |
| General unit of $k$ (gas) | $(\text{atm})^{1-n}\text{time}^{-1}$ | Pressure-based unit for gaseous reactions |
| Zero-order unit of $k$ | $\text{mol L}^{-1}\text{ time}^{-1}$ | $n = 0$; same unit as rate |
| First-order unit of $k$ | $\text{time}^{-1}$ | $n = 1$; independent of concentration units |
| Second-order unit of $k$ | $\text{mol}^{-1}\text{ L time}^{-1}$ | $n = 2$ |

## Common Mistakes and JEE Traps

- **Trap 1: Copying stoichiometric coefficients into the rate law.**
  - *Wrong:* For $a\text{A} + b\text{B} \rightarrow \text{Product}$, assuming $\text{Rate} = k[\text{A}]^a[\text{B}]^b$ automatically.
  - *Right:* Exponents $x$ and $y$ in $\text{Rate} = k[\text{A}]^x[\text{B}]^y$ are **experimental** and only equal $a$ and $b$ if the reaction is known to be elementary.

- **Trap 2: Thinking $k$ changes when concentration changes.**
  - *Wrong:* Doubling $[\text{A}]$ doubles $k$.
  - *Right:* $k$ is **independent of reactant concentration**. Doubling $[\text{A}]$ changes the *rate*, while $k$ changes only with **temperature** or a **catalyst**.

- **Trap 3: Mixing up rate constants of species with different stoichiometry.**
  - *Wrong:* Assuming $k_1 = k_2 = k_3$ when $-\frac{d[\text{NH}_3]}{dt} = k_1[\text{NH}_3]$, $\frac{d[\text{N}_2]}{dt} = k_2[\text{NH}_3]$, and $\frac{d[\text{H}_2]}{dt} = k_3[\text{NH}_3]$ for $2\text{NH}_3 \rightarrow \text{N}_2 + 3\text{H}_2$.
  - *Right:* Always divide each rate by its stoichiometric coefficient first ($\frac{k_1}{2} = k_2 = \frac{k_3}{3}$, giving $3k_1 = 6k_2 = 2k_3$).

## Quick Check (Try It Yourself)

1. A reaction has the rate law $\text{Rate} = k[\text{A}]^{1/2}[\text{B}]^{3/2}$. What is the overall order of the reaction, and what is the unit of $k$ if time is in seconds and concentration is in $\text{mol L}^{-1}$?

<details>
<summary>Show Answer & Explanation</summary>

The overall order is the sum of the exponents in the rate law:

$$
n = \frac{1}{2} + \frac{3}{2} = 2
$$

Substituting $n = 2$ into the general unit formula $\left(\frac{\text{mol}}{\text{L}}\right)^{1-n}\text{time}^{-1}$:

$$
\text{Unit of } k = (\text{mol L}^{-1})^{1-2}\text{ s}^{-1} = \text{mol}^{-1}\text{ L s}^{-1}
$$

</details>

2. If the rate constant of a gaseous reaction has the unit $\text{atm}^{-2}\text{ min}^{-1}$, what is the overall order of the reaction?

<details>
<summary>Show Answer & Explanation</summary>

For a gaseous reaction, the unit of $k$ is $(\text{atm})^{1-n}\text{ time}^{-1}$. Matching the exponent of $\text{atm}$:

$$
1 - n = -2 \implies n = 3
$$

So the overall order of the reaction is **$3$** (third order).

</details>

3. For the reaction $2\text{A} + \text{B} \rightarrow \text{Products}$, the rate law is found to be $r = k[\text{A}]^2[\text{B}]^0$. What happens to the rate if the concentration of $\text{A}$ is doubled and the concentration of $\text{B}$ is tripled?

<details>
<summary>Show Answer & Explanation</summary>

Let $[\text{A}]' = 2[\text{A}]$ and $[\text{B}]' = 3[\text{B}]$. Since the order with respect to $\text{B}$ is $0$, $(3[\text{B}])^0 = 1$:

$$
r' = k(2[\text{A}])^2(3[\text{B}])^0 = 4 \times k[\text{A}]^2 = 4r
$$

The rate becomes **$4$ times** the initial rate (changing $[\text{B}]$ has no effect).

</details>

