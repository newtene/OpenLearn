## Introduction

When chemists study a reaction like $aA + bB \rightarrow \text{Products}$, they cannot simply read the balanced chemical equation to know how fast the reaction runs or how concentration affects the speed. The rate law is:

$$
\text{Rate} = k[A]^x[B]^y
$$

Here, the exponents $x$ and $y$ are the **orders of reaction** with respect to $A$ and $B$, and their sum $n = x + y$ is the **overall order of reaction**. Unlike stoichiometric coefficients $a$ and $b$, reaction orders are purely **experimental quantities** they can be zero, positive integers, fractions, or even negative, and they must be measured in the laboratory.

Think of determining reaction order like figuring out how a car's fuel consumption depends on speed and passenger load. You cannot guess the formula just by looking at the car's blueprint; you have to run controlled tests changing one variable at a time, tracking how fast fuel drops over a trip, or seeing how long it takes to burn half a tank.

Before diving into the four experimental methods, make sure you are comfortable with:
- **Rate law and rate constant ($k$):** $\text{Rate} = k(\text{concentration})^n$, where $k$ has units $(\text{mol L}^{-1})^{1-n}\text{ time}^{-1}$.
- **Integrated rate laws:** $[C]_t = [C]_0 - kt$ for zero order, and $kt = 2.303 \log\left(\frac{[C]_0}{[C]_t}\right)$ for first order.
- **Half-life ($t_{1/2}$):** The time required for half of the initial reactant to react.

---

## Choosing a Method: A Quick Decision Guide

Depending on how many reactants are involved and what kind of data you have (rates, concentration-time tables, or half-lives), you can choose the most direct method:

```mermaid
flowchart TD
    A["Experimental Data Available"] --> B{"Multiple reactants?"}
    B -- "Yes, can vary one at a time" --> C["Initial Rate Method"]
    B -- "Yes, but complex / many reactants" --> D["Ostwald Isolation Method (excess all except one)"]
    B -- "No (single reactant or isolated)" --> E{"What is measured?"}
    E -- "Concentration or Pressure vs. Time" --> F["Integrated Rate Law Method (Hit-and-Trial / Graphical)"]
    E -- "Half-lives at different [C0]" --> G["Method of Half-Lives"]
```

---

## Method 1: Initial Rate Method

### Intuition and Formula

If you want to know how much one ingredient affects a recipe's outcome, you change only that ingredient while keeping every other ingredient fixed. The **initial rate method** applies this exact logic right at the start of a reaction ($t = 0$), when initial concentrations $[C_0]$ are known accurately and reverse reactions have not yet interfered.

Consider a reaction where we vary the initial concentration of one reactant (say $A$) from $[C_0]_1$ to $[C_0]_2$ in two separate experiments, while keeping all other reactant concentrations and temperature constant:

$$
r_{01} = k[C_0]_1^a
$$

$$
r_{02} = k[C_0]_2^a
$$

Dividing the first equation by the second cancels out the rate constant $k$ and all constant reactant terms:

$$
\frac{r_{01}}{r_{02}} = \left(\frac{[C_0]_1}{[C_0]_2}\right)^a
$$

From this ratio, the order $a$ with respect to that reactant can be solved directly (often by inspection, or by taking logarithms if $a$ is fractional).

### Example 1: Determining Order from Initial Rate Data

**Idea / Strategy:** Pick pairs of experiments where only *one* reactant's initial concentration changes while the other stays constant, then apply the ratio formula to find each exponent separately.

Consider the following experimental data for the reaction $A + B \rightarrow \text{Products}$:

| Experiment | Initial $[A]$ ($\text{M}$) | Initial $[B]$ ($\text{M}$) | Initial Rate ($\text{mol s}^{-1}$) |
| :--- | :--- | :--- | :--- |
| 1 | $0.10$ | $1.0$ | $2.1 \times 10^{-3}$ |
| 2 | $0.20$ | $1.0$ | $8.4 \times 10^{-3}$ |
| 3 | $0.20$ | $2.0$ | $8.4 \times 10^{-3}$ |

Determine the order of reaction with respect to $A$, with respect to $B$, and the overall order of reaction.

**Step 1: Find the order with respect to $A$ (let it be $a$).**
Compare Experiments 1 and 2, because $[B]_0$ is held constant at $1.0\text{ M}$ while $[A]_0$ doubles from $0.10\text{ M}$ to $0.20\text{ M}$:

$$
\frac{r_{02}}{r_{01}} = \left(\frac{[A]_{02}}{[A]_{01}}\right)^a
$$

$$
\frac{8.4 \times 10^{-3}}{2.1 \times 10^{-3}} = \left(\frac{0.20}{0.10}\right)^a
$$

$$
4 = (2)^a \implies a = 2
$$

Thus, the order with respect to $A$ is $2$.

**Step 2: Find the order with respect to $B$ (let it be $b$).**
Compare Experiments 2 and 3, because $[A]_0$ is held constant at $0.20\text{ M}$ while $[B]_0$ doubles from $1.0\text{ M}$ to $2.0\text{ M}$:

$$
\frac{r_{03}}{r_{02}} = \left(\frac{[B]_{03}}{[B]_{02}}\right)^b
$$

$$
\frac{8.4 \times 10^{-3}}{8.4 \times 10^{-3}} = \left(\frac{2.0}{1.0}\right)^b
$$

$$
1 = (2)^b \implies b = 0
$$

Thus, the order with respect to $B$ is $0$ (the rate is independent of $[B]$).

**Step 3: Find the overall order of reaction.**

$$
\text{Overall order} = a + b = 2 + 0 = 2
$$

---

## Method 2: Integrated Rate Law Method

### Intuition: Hit-and-Trial and Graphical Fitting

Often, instead of running multiple experiments at different initial concentrations, a chemist runs **one** experiment and measures how the reactant concentration (or gas pressure) changes over time. To find the order from a single concentration-time table, we use the **integrated rate law method** (also called the **hit-and-trial method**).

Here is how it works:
1. **Hit-and-Trial (Numerical) Check:** Plug the $(t, [C]_t)$ data pairs into the integrated rate equation for zero order, then first order, then second order, calculating $k$ at each time $t$. Whichever order gives a **constant value of $k$** across all time points is the true order of the reaction.
2. **Graphical Check:** Plot the data according to each order's linear form. Whichever plot produces a **straight line** identifies the order:
   - **Zero order:** $[C]_t$ vs. $t$ is a straight line with slope $-k$.
   - **First order:** $\ln[C]_t$ (or $\log[C]_t$) vs. $t$ is a straight line with slope $-k$ (or $-\frac{k}{2.303}$).
   - **Second order:** $\frac{1}{[C]_t}$ vs. $t$ is a straight line with slope $+k$.

### Example 2: Decomposition of $\text{N}_2\text{O}_5$ in $\text{CCl}_4$ at $318\text{ K}$

**Idea / Strategy:** Test the concentration-time data in the zero-order and first-order integrated rate equations to see which yields a constant rate constant $k$, then compute $t_{1/2}$.

The rate of decomposition of $\text{N}_2\text{O}_5$ in $\text{CCl}_4$ solution at $318\text{ K}$ gave the following results:

| $t$ ($\text{min}$) | $0$ | $135$ | $342$ | $683$ | $1693$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $c$ ($\text{M}$) | $2.08$ | $1.91$ | $1.67$ | $1.35$ | $0.57$ |

Find the order of the reaction, its rate constant $k$, and its half-life period $t_{1/2}$.

**Step 1: Test for zero order ($k = \frac{C_0 - C_t}{t}$).**
- At $t = 135\text{ min}$: $k = \frac{2.08 - 1.91}{135} = \frac{0.17}{135} \approx 1.26 \times 10^{-3}\text{ M min}^{-1}$
- At $t = 683\text{ min}$: $k = \frac{2.08 - 1.35}{683} = \frac{0.73}{683} \approx 1.07 \times 10^{-3}\text{ M min}^{-1}$

Since $k$ decreases noticeably over time, the reaction is **not** zero order.

**Step 2: Test for first order ($k = \frac{2.303}{t}\log\frac{C_0}{C_t}$).**
- At $t = 135\text{ min}$:

$$
k = \frac{2.303}{135}\log\left(\frac{2.08}{1.91}\right) \approx 6.31 \times 10^{-4}\text{ min}^{-1}
$$

- At $t = 342\text{ min}$:

$$
k = \frac{2.303}{342}\log\left(\frac{2.08}{1.67}\right) \approx 6.42 \times 10^{-4}\text{ min}^{-1}
$$

- At $t = 683\text{ min}$:

$$
k = \frac{2.303}{683}\log\left(\frac{2.08}{1.35}\right) \approx 6.33 \times 10^{-4}\text{ min}^{-1}
$$

The values of $k$ cluster consistently around $6.31 \times 10^{-4}\text{ min}^{-1}$, confirming a **first-order reaction** with:

$$
k = 6.31 \times 10^{-4}\text{ min}^{-1}
$$

**Step 3: Calculate the half-life ($t_{1/2}$).**
For a first-order reaction, $t_{1/2} = \frac{0.693}{k}$:

$$
t_{1/2} = \frac{0.693}{6.31 \times 10^{-4}\text{ min}^{-1}} \approx 1.094 \times 10^{3}\text{ min}
$$

### Example 3: Gas Decomposition on a Solid Catalyst

**Idea / Strategy:** For gaseous reactants, pressure $P$ at constant volume and temperature is directly proportional to concentration. Check if equal drops in pressure occur in equal intervals of time (the hallmark of zero-order kinetics).

The pressure of a gas decomposing at the surface of a solid catalyst was measured at different times:

| $t$ ($\text{s}$) | $0$ | $100$ | $200$ | $300$ |
| :--- | :--- | :--- | :--- | :--- |
| Pressure ($\text{Pa}$) | $4 \times 10^3$ | $3.5 \times 10^3$ | $3 \times 10^3$ | $2.5 \times 10^3$ |

Determine the order of reaction and its rate constant.

**Step 1: Test the zero-order integrated rate law in terms of pressure ($k = \frac{P_0 - P_t}{t}$).**
- At $t = 100\text{ s}$:

$$
k = \frac{4000 - 3500}{100} = \frac{500}{100} = 5\text{ Pa s}^{-1}
$$

- At $t = 200\text{ s}$:

$$
k = \frac{4000 - 3000}{200} = \frac{1000}{200} = 5\text{ Pa s}^{-1}
$$

- At $t = 300\text{ s}$:

$$
k = \frac{4000 - 2500}{300} = \frac{1500}{300} = 5\text{ Pa s}^{-1}
$$

**Step 2: Conclude order and rate constant.**
Because $k$ is strictly constant at $5\text{ Pa/s}$ (the pressure drops by a steady $500\text{ Pa}$ every $100\text{ s}$), the reaction is **zero order** with:

$$
k = 5\text{ Pa/s}
$$

---

## Method 3: Method of Half-Lives

![Exponential decay curve illustrating constant half-life intervals](content/jee/physics/nuclear-physics/assets/half-life-intervals.webp)
*Figure: Exponential decay curve showing equal half-life intervals, characteristic of first-order kinetics where half-life is independent of initial concentration.*

### Intuition and Derivation

Every reaction order has a unique relationship between its half-life ($t_{1/2}$) and the initial concentration ($[C_0]$):
- For **zero order**, $t_{1/2} = \frac{[C_0]}{2k}$, so starting with twice as much reactant takes twice as long to reach half.
- For **first order**, $t_{1/2} = \frac{0.693}{k}$, so $t_{1/2}$ is completely independent of $[C_0]$.
- For **second order**, $t_{1/2} = \frac{1}{k[C_0]}$, so starting with twice as much reactant *halves* the half-life.

In general, for any $n$-th order reaction ($n \neq 1$), the integrated rate law gives:

$$
t_{1/2} = \frac{2^{n-1} - 1}{k(n - 1)[C_0]^{n-1}}
$$

Since $k$ and $n$ are constants at a given temperature, the half-life is inversely proportional to $[C_0]^{n-1}$:

$$
t_{1/2} \propto \frac{1}{[C_0]^{n-1}}
$$

If we measure the half-life $(t_{1/2})_1$ at initial concentration $[C_0]_1$ and $(t_{1/2})_2$ at initial concentration $[C_0]_2$, taking their ratio eliminates $k$ and all constants:

$$
\frac{(t_{1/2})_1}{(t_{1/2})_2} = \left(\frac{[C_0]_2}{[C_0]_1}\right)^{n-1}
$$

Notice how the indices flip on the right-hand side: $1$ is in the numerator on the left, while $2$ is in the numerator on the right! Taking the logarithm of both sides lets you solve for $n$ even when $n$ is fractional:

$$
n - 1 = \frac{\log\left(\frac{(t_{1/2})_1}{(t_{1/2})_2}\right)}{\log\left(\frac{[C_0]_2}{[C_0]_1}\right)}
$$

### Example 4: Finding Order from Two Half-Life Measurements

**Idea / Strategy:** Substitute the two pairs of $([C_0], t_{1/2})$ into the half-life ratio formula and match the powers to solve for $n - 1$.

In an experiment, a reaction has a half-life of $40\text{ min}$ when the initial concentration is $0.10\text{ M}$, and a half-life of $10\text{ min}$ when the initial concentration is $0.40\text{ M}$. Find the order of the reaction.

**Step 1: List the given values.**
- $[C_0]_1 = 0.10\text{ M}$, $(t_{1/2})_1 = 40\text{ min}$
- $[C_0]_2 = 0.40\text{ M}$, $(t_{1/2})_2 = 10\text{ min}$

**Step 2: Apply the half-life ratio equation.**

$$
\frac{(t_{1/2})_1}{(t_{1/2})_2} = \left(\frac{[C_0]_2}{[C_0]_1}\right)^{n-1}
$$

$$
\frac{40}{10} = \left(\frac{0.40}{0.10}\right)^{n-1}
$$

$$
4 = (4)^{n-1}
$$

**Step 3: Solve for $n$.**

$$
n - 1 = 1 \implies n = 2
$$

The reaction is **second order**.

---

## Method 4: Ostwald Isolation Method

### Intuition and Formula

What if a reaction involves three or four different reactants, such as:

$$
\text{Rate} = k[A]^a[B]^b[C]^c
$$

Tracking all concentrations simultaneously is messy. **Ostwald's isolation method** solves this by "isolating" one reactant at a time: you take **all reactants in large excess except one**.

When $[B]$ and $[C]$ are present in huge excess compared to $[A]$, their concentrations barely change as $A$ reacts. Therefore, $[B]^b$ and $[C]^c$ behave as constants and merge with $k$ into a single apparent (pseudo) rate constant $k_0$:

$$
\text{Rate} = k[A]^a[B]^b[C]^c = k_0[A]^a
$$

where $k_0 = k[B]^b[C]^c$. Now the reaction behaves as if it depends **only on $A$**, so the order $a$ can be determined easily using the initial rate method, integrated rate law method, or half-life method. You then repeat the experiment isolating $B$ (with $A$ and $C$ in excess) to find $b$, and isolating $C$ (with $A$ and $B$ in excess) to find $c$.

---

## Quick Formula Summary

| Quantity / Method | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Initial rate ratio | $\frac{r_{01}}{r_{02}} = \left(\frac{[C_0]_1}{[C_0]_2}\right)^a$ | $a$ is order w.r.t. the varied reactant |
| Zero-order integrated law | $[C]_t = [C]_0 - kt$ | $k$ in $\text{mol L}^{-1}\text{ time}^{-1}$ (or $\text{Pa s}^{-1}$) |
| First-order integrated law | $k = \frac{2.303}{t}\log\left(\frac{[C]_0}{[C]_t}\right)$ | $k$ in $\text{time}^{-1}$; $t_{1/2} = \frac{0.693}{k}$ |
| Half-life ratio | $\frac{(t_{1/2})_1}{(t_{1/2})_2} = \left(\frac{[C_0]_2}{[C_0]_1}\right)^{n-1}$ | $n$ is overall reaction order |
| Ostwald isolation | $\text{Rate} = k_0[A]^a$ | $k_0 = k[B]^b[C]^c$ when $B, C$ are in large excess |

---

## Common Mistakes and JEE Traps

1. **Flipping the concentration ratio in the half-life formula:**
   - **Wrong:** Writing $\frac{(t_{1/2})_1}{(t_{1/2})_2} = \left(\frac{[C_0]_1}{[C_0]_2}\right)^{n-1}$.
   - **Right:** Because $t_{1/2} \propto \frac{1}{[C_0]^{n-1}}$, the concentration ratio is inverted: $\frac{(t_{1/2})_1}{(t_{1/2})_2} = \left(\frac{[C_0]_2}{[C_0]_1}\right)^{n-1}$.

2. **Assuming stoichiometric coefficients equal reaction order:**
   - **Wrong:** Reading $A + 2B \rightarrow C$ and assuming $\text{Rate} = k[A]^1[B]^2$.
   - **Right:** Reaction orders must be found experimentally. Even if $B$ has a coefficient of $2$, its experimental order can be $0$, $1$, or fractional.

3. **Testing only one time point in the hit-and-trial method:**
   - **Wrong:** Calculating $k$ at a single time $t$ and declaring the order.
   - **Right:** You must compute $k$ at **multiple** time points; only the true order keeps $k$ constant across the entire dataset.

4. **Confusing the pseudo rate constant $k_0$ with the true rate constant $k$ in Ostwald's method:**
   - **Wrong:** Reporting $k_0$ (which depends on the excess reactants) as the true rate constant $k$.
   - **Right:** Remember $k_0 = k[B]^b[C]^c$; its units match the pseudo order $a$, whereas $k$ has units corresponding to the true overall order $a + b + c$.

---

## Quick Check (Try It Yourself)

1. For the reaction $2P + Q \rightarrow R$, doubling $[P]$ while keeping $[Q]$ constant increases the initial rate by a factor of $4$. Doubling $[Q]$ while keeping $[P]$ constant doubles the initial rate. What is the overall order of the reaction?

<details>
<summary>Show Answer & Explanation</summary>

Let $\text{Rate} = k[P]^a[Q]^b$.
- When $[P]$ doubles and $[Q]$ is constant: $\frac{r_{02}}{r_{01}} = 4 = 2^a \implies a = 2$.
- When $[Q]$ doubles and $[P]$ is constant: $\frac{r_{02}}{r_{01}} = 2 = 2^b \implies b = 1$.

Overall order $= a + b = 2 + 1 = 3$.

</details>

2. A reaction has a half-life of $25\text{ min}$ when $[C_0] = 0.2\text{ M}$, and a half-life of $25\text{ min}$ when $[C_0] = 0.8\text{ M}$. What is the order of the reaction?

<details>
<summary>Show Answer & Explanation</summary>

Since $t_{1/2}$ is independent of the initial concentration $[C_0]$:

$$\frac{25}{25} = \left(\frac{0.8}{0.2}\right)^{n-1} \implies 1 = 4^{n-1} \implies n - 1 = 0 \implies n = 1$$

The reaction is **first order**.

</details>

3. In Ostwald's isolation method for $A + B \rightarrow \text{Products}$, if $B$ is taken in large excess ($[B] \gg [A]$), how does the rate law simplify, and which reactant's order can you determine directly from this experiment?

<details>
<summary>Show Answer & Explanation</summary>

Because $B$ is in large excess, $[B]$ remains essentially constant during the reaction. The rate law $\text{Rate} = k[A]^a[B]^b$ simplifies to:

$$\text{Rate} = k_0[A]^a$$

where $k_0 = k[B]^b$. From this experiment, you can directly determine $a$, the order of reaction with respect to $A$.

</details>

