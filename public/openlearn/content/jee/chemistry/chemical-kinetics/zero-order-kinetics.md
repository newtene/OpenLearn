## Introduction

Most chemical reactions slow down as reactants get used up fewer molecules left means fewer collisions per second. **Zero order reactions** break this everyday pattern: they proceed at a **constant speed** from start to finish, completely unaffected by how much reactant remains.

Think of a busy highway tollbooth with only two open lanes during rush hour. Even if the line of waiting cars doubles from 100 to 200, the tollbooth can still only process cars at the exact same fixed rate limited by the two open lanes, not by the length of the queue. In chemistry, this happens when a reaction is bottlenecked by something else, such as a saturated metal catalyst surface or a limited enzyme capacity.

Before diving in, make sure you are comfortable with:
- **Rate of reaction** as the change in concentration per unit time ($-\frac{d[A]}{dt}$ for a reactant $A$).
- **Rate law** expressions of the form $\text{Rate} = k[A]^n$, where $n$ is the order of the reaction.
- Basic **definite integration** ($\int dx = x$).

---

## What Is a Zero Order Reaction?

A **zero order reaction** is a reaction in which the rate of reaction remains completely **independent of the concentration of the reactant**. Mathematically, the order $n = 0$, so the rate is equal to the rate constant itself:

$$
r = k
$$

Zero order reactions are relatively uncommon, because they only occur under special conditions where the reactant concentration is no longer the limiting factor. Typical examples include some **enzyme-catalysed reactions** and **reactions occurring on metal surfaces**.

### Examples of Zero Order Reactions

1. **Photochemical combination of hydrogen and chlorine:**

$$
\text{H}_2(g) + \text{Cl}_2(g) \longrightarrow 2\text{HCl}(g)
$$

2. **Thermal decomposition of ammonia on a platinum surface at high pressure:**

$$
2\text{NH}_3(g) \xrightarrow{\text{Pt}, \, \Delta} \text{N}_2(g) + 3\text{H}_2(g)
$$

3. **Adsorption of gases on metal surfaces at high pressure:** When gas pressure $P$ is high, the entire metal surface becomes completely covered by gas molecules. Because all active sites on the surface are occupied, increasing the pressure or concentration further cannot speed up the reaction, so the order becomes $0$.

---

## Derivation of the Integrated Rate Law

Consider a general single-reactant zero order reaction:

$$
A \longrightarrow B
$$

Because the reaction is zero order ($m = 0$), the differential rate law is:

$$
\text{Rate} = -\frac{d[A]}{dt} = k[A]^0 = k
$$

Let $C_0$ (also written $[A]_0$) be the initial concentration of reactant $A$ at time $t = 0$, and let $C_t$ (also written $[A]_t$) be its concentration at time $t$.

### Step 1: Separate the variables

Multiply both sides by $dt$ and keep the minus sign on the concentration side:

$$
-d[A] = k \, dt
$$

### Step 2: Integrate from initial state to time $t$

Integrate $[A]$ from $C_0$ to $C_t$, and $t$ from $0$ to $t$:

$$
-\int_{C_0}^{C_t} d[A] = \int_{0}^{t} k \, dt
$$

### Step 3: Evaluate the limits

Since $k$ is a constant, it pulls out of the integral:

$$
-(C_t - C_0) = kt
$$

$$
C_0 - C_t = kt
$$

Rearranging for $C_t$ gives the **integrated rate law for a zero order reaction**:

$$
C_t = C_0 - kt
$$

### Unit of the Rate Constant $k$

For any $n$th order reaction, the unit of $k$ is given by $(\text{mol L}^{-1})^{1-n} \text{ time}^{-1}$. Setting $n = 0$:

$$
\text{Unit of } k = (\text{mol L}^{-1})^{1-0} \text{ s}^{-1} = \text{mol L}^{-1} \text{ s}^{-1}
$$

Notice that for a zero order reaction, the unit of $k$ is **identical** to the unit of the rate of reaction itself.

---

## Completion Time and Half-Life Period

Unlike first order reactions which theoretically take infinite time to finish a zero order reaction drops at a constant rate and therefore reaches zero concentration in a **finite amount of time**.

### Time for Completion ($t_{100\%}$)

The reaction is $100\%$ complete when all of reactant $A$ is consumed, meaning $C_t = 0$. Substituting $C_t = 0$ into $C_t = C_0 - kt$:

$$
0 = C_0 - kt_{100\%}
$$

$$
t_{100\%} = \frac{C_0}{k}
$$

### Half-Life Period ($t_{1/2}$)

The **half-life period ($t_{1/2}$)** is the time taken for half of the initial reactant to react. At $t = t_{1/2}$, the remaining concentration is $C_t = \frac{C_0}{2}$. Substituting this into $C_0 - C_t = kt$:

$$
kt_{1/2} = C_0 - \frac{C_0}{2} = \frac{C_0}{2}
$$

$$
t_{1/2} = \frac{C_0}{2k}
$$

Notice two key properties here:
- $t_{1/2}$ is **directly proportional to the initial concentration** $C_0$ ($t_{1/2} \propto C_0$).
- Comparing the two formulas shows that $t_{100\%} = 2t_{1/2}$.

---

## Graphs for Zero Order Reactions

Because $C_t = C_0 - kt$ is a linear equation of the form $y = c + mx$, zero order reactions produce clean straight-line graphs. Let us examine all five standard plots for $A \rightarrow B$:

| Plot | Equation | Shape & Key Features |
| :--- | :--- | :--- |
| **Conc. $[A]$ vs $t$** | $[A]_t = C_0 - kt$ | Straight line with **negative slope** ($-k$) and y-intercept $C_0$; hits the time axis at $t = C_0/k$. |
| **Conc. $[B]$ vs $t$** | $[B]_t = kt$ | Straight line starting from the **origin** $(0,0)$ with **positive slope** ($+k$), rising until $[B] = C_0$ at $t = C_0/k$. |
| **$t_{1/2}$ vs Conc. ($C_0$)** | $t_{1/2} = \frac{1}{2k} C_0$ | Straight line passing through the **origin** $(0,0)$ with **positive slope** $\frac{1}{2k}$. |
| **Rate vs Conc. ($[A]$)** | $\text{Rate} = k$ | **Horizontal straight line** parallel to the concentration axis at height $k$. |
| **Rate vs $t$** | $\text{Rate} = k$ | **Horizontal straight line** parallel to the time axis at height $k$ (until completion at $t = C_0/k$). |

---

## Progressive Worked Examples

### Example 1: Finding Half-Life and Completion Time from Concentration Data

For a zero order reaction $A \longrightarrow B$, the initial concentration of $A$ is $0.01\text{ M}$ and its concentration after $10\text{ s}$ is $0.008\text{ M}$. Find $t_{50\%}$ and $t_{100\%}$.

**Idea / Strategy:** First use the integrated rate law $C_t = C_0 - kt$ with the given data at $t = 10\text{ s}$ to find the rate constant $k$. Then plug $k$ and $[A]_0$ into the formulas for $t_{50\%}$ and $t_{100\%}$.

**Step 1: Find the rate constant $k$**

$$
[A]_t = [A]_0 - kt
$$

$$
0.008 = 0.01 - k \times 10
$$

$$
10k = 0.01 - 0.008 = 0.002
$$

$$
k = 0.0002\text{ mol L}^{-1}\text{ s}^{-1}
$$

**Step 2: Calculate $t_{50\%}$ ($t_{1/2}$)**

$$
t_{50\%} = \frac{[A]_0}{2k} = \frac{0.01}{2 \times 0.0002} = \frac{0.01}{0.0004} = 25\text{ s}
$$

**Step 3: Calculate $t_{100\%}$**

$$
t_{100\%} = \frac{[A]_0}{k} = \frac{0.01}{0.0002} = 50\text{ s}
$$

---

### Example 2: Finding $t_{50\%}$ from Percentage Completion

If the time for $75\%$ completion of a zero order reaction is $5\text{ min}$, find $t_{50\%}$.

**Idea / Strategy:** When only percentages are given, assume $[A]_0 = 100$. At $75\%$ completion, $75$ parts have reacted so $25$ parts remain. Find $k$ in percentage-per-minute units, then solve for the time when $50$ parts remain.

**Step 1: Use $t_{75\%} = 5\text{ min}$ to find $k$**

Let $[A]_0 = 100$. At $t = 5\text{ min}$, $[A]_t = 100 - 75 = 25$:

$$
[A]_t = [A]_0 - kt
$$

$$
25 = 100 - k \times 5
$$

$$
5k = 75 \implies k = 15\text{ min}^{-1}
$$

**Step 2: Find $t_{50\%}$**

At $50\%$ completion, $[A]_t = 100 - 50 = 50$:

$$
50 = 100 - 15 \times t_{50\%}
$$

$$
15 \, t_{50\%} = 50 \implies t_{50\%} = \frac{50}{15}\text{ min}
$$

---

### Example 3: Finding Initial Concentration $[A]_0$

For a zero order reaction, the concentration of reactant is $0.5\text{ M}$ after $25\text{ s}$. Find the initial concentration of the reactant if $k = 2 \times 10^{-2}\text{ mol L}^{-1}\text{ s}^{-1}$.

**Idea / Strategy:** Substitute $[A]_t$, $t$, and $k$ directly into $[A]_t = [A]_0 - kt$ and solve for $[A]_0$.

$$
[A]_t = [A]_0 - kt
$$

$$
0.5 = [A]_0 - (2 \times 10^{-2}) \times 25
$$

$$
0.5 = [A]_0 - 0.5
$$

$$
[A]_0 = 1\text{ M}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Differential Rate Law** | $r = -\frac{d[A]}{dt} = k[A]^0 = k$ | Rate is constant and independent of $[A]$; $\text{mol L}^{-1}\text{ s}^{-1}$ |
| **Integrated Rate Law** | $C_t = C_0 - kt$ | Reactant concentration at time $t$; $\text{mol L}^{-1}$ (or $\text{M}$) |
| **Rate Constant ($k$)** | $k = \frac{C_0 - C_t}{t}$ | Same unit as rate; $\text{mol L}^{-1}\text{ s}^{-1}$ |
| **Half-Life ($t_{1/2}$)** | $t_{1/2} = \frac{C_0}{2k}$ | Time for $50\%$ reaction; directly proportional to $C_0$; $\text{s}$ (or $\text{min}$) |
| **Completion Time ($t_{100\%}$)** | $t_{100\%} = \frac{C_0}{k} = 2t_{1/2}$ | Time for $100\%$ reaction ($C_t = 0$); $\text{s}$ (or $\text{min}$) |

---

## Common Mistakes and JEE Traps

1. **Assuming $t_{1/2}$ is constant:**
   - **Wrong:** Thinking $t_{1/2}$ does not depend on $C_0$ (confusing zero order with first order) and claiming $t_{75\%} = 2t_{1/2}$.
   - **Right:** For zero order, $t_{1/2} = \frac{C_0}{2k} \propto C_0$. The second half-life is half as long as the first, so $t_{75\%} = 1.5 \, t_{1/2}$ and $t_{100\%} = 2 \, t_{1/2}$.

2. **Confusing the units of $k$:**
   - **Wrong:** Writing the unit of $k$ as $\text{s}^{-1}$ (which is for first order).
   - **Right:** For zero order, $k$ has the exact same unit as rate: $\text{mol L}^{-1}\text{ s}^{-1}$ (or $\text{atm s}^{-1}$ for gaseous pressure).

3. **Misreading the $[A]$ vs $t$ slope sign:**
   - **Wrong:** Taking the slope of $[A]$ vs $t$ as $+k$.
   - **Right:** Since $[A]_t = C_0 - kt$, the slope of $[A]$ vs $t$ is $-k$ (negative), whereas the slope of product $[B]$ vs $t$ is $+k$ (positive).

---

## Quick Check (Try It Yourself)

1. A zero order reaction starts with $[A]_0 = 0.4\text{ M}$ and has a rate constant $k = 0.02\text{ mol L}^{-1}\text{ s}^{-1}$. Calculate $t_{1/2}$ and $t_{100\%}$.

<details>
<summary>Show Answer & Explanation</summary>

Using the half-life formula:

$$
t_{1/2} = \frac{C_0}{2k} = \frac{0.4}{2 \times 0.02} = \frac{0.4}{0.04} = 10\text{ s}
$$

Using the completion time formula:

$$
t_{100\%} = \frac{C_0}{k} = \frac{0.4}{0.02} = 20\text{ s}
$$

</details>

2. For a zero order reaction, $t_{1/2}$ is $12\text{ min}$ when $[A]_0 = 0.6\text{ M}$. What will $t_{1/2}$ be if the initial concentration is doubled to $1.2\text{ M}$?

<details>
<summary>Show Answer & Explanation</summary>

Since $t_{1/2} = \frac{C_0}{2k}$, the half-life is directly proportional to the initial concentration $C_0$ ($t_{1/2} \propto C_0$). Doubling $C_0$ doubles $t_{1/2}$:

$$
t_{1/2,\text{new}} = 2 \times 12\text{ min} = 24\text{ min}
$$

</details>

3. Why does the decomposition of $\text{NH}_3(g)$ on a platinum catalyst become a zero order reaction at high pressure?

<details>
<summary>Show Answer & Explanation</summary>

At high pressure, the entire platinum metal surface gets completely covered by adsorbed $\text{NH}_3$ molecules. Because all active surface sites are saturated, the reaction rate becomes independent of pressure and concentration, making the order $0$.

</details>

