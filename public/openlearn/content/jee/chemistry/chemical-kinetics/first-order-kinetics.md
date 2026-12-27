## Introduction

Imagine you are tracking the decay of a radioactive sample or watching a medicine break down in the bloodstream. In both cases, the speed at which the substance disappears depends directly on how much of it is still present. When there is a lot of reactant, the reaction moves quickly; as the reactant gets used up, the reaction slows down proportionally.

Think of it like a crowded room emptying through a single exit where people leave at a rate proportional to how many are still inside every fixed interval of time cuts the remaining crowd by the same percentage. That steady percentage-per-unit-time behavior is the hallmark of a **first order reaction**, one of the most common and important kinetic patterns in chemistry and nuclear science.

**Prerequisites:** Before starting, you should be comfortable with basic reaction rates ($-\frac{d[A]}{dt}$), the definition of order of reaction, natural logarithms ($\ln$) and base-$10$ logarithms ($\log$), and basic integral calculus ($\int \frac{dx}{x} = \ln x$).

---

## What Is a First Order Reaction?

A **first order reaction** is a reaction in which the rate of reaction is directly proportional to the concentration of the reactant raised to the first power. If you double the reactant concentration, the rate doubles; if you halve the concentration, the rate drops to half.

For a single-reactant reaction $A \rightarrow B$, the differential rate law is:

$$
-\frac{d[A]}{dt} = k[A]^1 = k[A]
$$

Here, $k$ is the **rate constant**, which has units of $\text{time}^{-1}$ (such as $\text{s}^{-1}$, $\text{min}^{-1}$, or $\text{h}^{-1}$). Notice that the units of $k$ do not contain concentration at all.

### Common Examples of First Order Reactions

Several classic chemical and nuclear processes follow first order kinetics:

- **Decomposition of dinitrogen pentoxide:** $2\text{N}_2\text{O}_5 \rightarrow 4\text{NO}_2 + \text{O}_2$
- **Decomposition of ammonium nitrite:** $\text{NH}_4\text{NO}_2 \rightarrow \text{N}_2 + 2\text{H}_2\text{O}$
- **Acid hydrolysis of ethyl acetate:** $\text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}$
- **All radioactive decay** processes

---

## Deriving the Integrated Rate Law

The differential rate law tells us the instantaneous rate at a given concentration, but in the lab we usually measure how concentration changes over a period of time $t$. Integrating the rate law connects concentration directly to elapsed time.

Consider the first order reaction $A \rightarrow B$ with rate constant $k$ ($\text{s}^{-1}$):

| Time | Concentration of Reactant $[A]$ | Concentration of Product $[B]$ |
| :--- | :--- | :--- |
| $t = 0$ | $C_0$ (or $a$) | $0$ |
| $t = t$ | $C_t$ (or $a - x$) | $B_t$ (or $x$) |

### Step 1: Set Up the Differential Equation

From the definition of a first order reaction:

$$
-\frac{d[A]}{dt} = k[A]
$$

### Step 2: Separate the Variables and Integrate

Rearrange the equation so that $[A]$ terms are on the left and $t$ terms are on the right:

$$
\frac{d[A]}{[A]} = -k\,dt
$$

Integrate $[A]$ from the initial concentration $C_0$ (at $t = 0$) to $C_t$ (at time $t$):

$$
\int_{C_0}^{C_t} \frac{d[A]}{[A]} = \int_{0}^{t} -k\,dt
$$

$$
\ln\left(\frac{C_t}{C_0}\right) = -kt
$$

### Step 3: Solve for $kt$ and $k$

Multiplying both sides by $-1$ flips the ratio inside the logarithm:

$$
kt = \ln\left(\frac{C_0}{C_t}\right) = \ln\left(\frac{a}{a - x}\right)
$$

Dividing by $t$ gives the rate constant in natural log form:

$$
k = \frac{1}{t}\ln\left(\frac{C_0}{C_t}\right)
$$

Converting from natural logarithm ($\ln$) to base-$10$ logarithm ($\log$, using $\ln y = 2.303 \log y$) gives the most widely used working form:

$$
k = \frac{2.303}{t}\log\left(\frac{a}{a - x}\right)
$$

### Step 4: Exponential Forms for Reactant and Product Concentrations

Exponentiating both sides of $\ln(C_t / C_0) = -kt$ gives the concentration of reactant remaining at time $t$:

$$
C_t = C_0 e^{-kt}
$$

In terms of $a$ and $x$, this is written as:

$$
(a - x) = a e^{-kt}
$$

Rearranging for the amount reacted ($x$) or product formed ($B_t$) at time $t$:

$$
x = a\left(1 - e^{-kt}\right)
$$

$$
B_t = C_0\left(1 - e^{-kt}\right)
$$

---

## Half-Life and Infinite Completion Time

The **half-life** ($t_{1/2}$) of a reaction is the time taken for half of the initial reactant to react.

![Exponential decay curve showing equal half-life intervals](content/jee/physics/nuclear-physics/assets/half-life-intervals.webp)
*Figure: Exponential decay over successive half-life intervals, illustrating how the remaining amount halves in each equal time step without reaching zero in finite time.*

At $t = t_{1/2}$, the remaining concentration is $C_t = \frac{C_0}{2}$. Substituting this into $t = \frac{1}{k}\ln\left(\frac{C_0}{C_t}\right)$:

$$
t_{1/2} = \frac{1}{k}\ln\left(\frac{C_0}{C_0 / 2}\right) = \frac{\ln 2}{k} = \frac{0.693}{k}
$$

Notice that $C_0$ cancels out completely. For a first order reaction, **the half-life is independent of the initial concentration**. Whether you start with $100\text{ M}$ or $1\text{ M}$, it takes the exact same time to drop by half.

What about complete reaction ($100\%$ completion)? Since $C_t = C_0 e^{-kt}$, the exponential term $e^{-kt}$ approaches $0$ only as $t \rightarrow \infty$. Therefore, a first order reaction never truly finishes in finite time:

$$
T_{\text{completion}} = \infty
$$

---

## Graphs for First Order Reactions

Visualizing how concentration, rate, and half-life behave makes it easy to identify a first order reaction from experimental plots.

| Plot | Mathematical Relationship | Shape of Graph |
| :--- | :--- | :--- |
| $[A]$ vs $t$ | $C_t = C_0 e^{-kt}$ | Exponential decay starting at $C_0$ at $t = 0$, approaching $0$ asymptotically |
| $[B]$ vs $t$ | $B_t = C_0(1 - e^{-kt})$ | Exponential rise starting at $0$ at $t = 0$, approaching $C_0$ asymptotically |
| $\text{Rate}$ vs $t$ | $\text{Rate} = k[A] = kC_0 e^{-kt}$ | Exponential decay starting at $kC_0$ at $t = 0$, approaching $0$ asymptotically |
| $\text{Rate}$ vs $[A]$ | $\text{Rate} = k[A]$ | Straight line passing through the origin with slope $\tan\theta = k$ |
| $t_{1/2}$ vs $[A]$ | $t_{1/2} = \frac{\ln 2}{k}$ | Horizontal straight line parallel to the $[A]$ axis (constant height $\frac{\ln 2}{k}$) |

---

## Short Conclusions and Completion Ratios

Because $t_{1/2}$ is constant for a first order reaction, every successive half-life cuts the remaining reactant in half again. Suppose you start with $[A]_0 = 100\text{ M}$:

- After $1\,t_{1/2}$: $50\text{ M}$ remains ($50\%$ complete)
- After $2\,t_{1/2}$: $25\text{ M}$ remains ($75\%$ complete)
- After $3\,t_{1/2}$: $12.5\text{ M}$ remains ($87.5\%$ complete)
- After $4\,t_{1/2}$: $6.25\text{ M}$ remains ($93.75\%$ complete)

This gives four super-useful shortcut ratios that save calculation time on exams:

$$
t_{75\%} = 2\,t_{1/2}
$$

$$
t_{87.5\%} = 3\,t_{1/2}
$$

$$
t_{93.75\%} = 4\,t_{1/2}
$$

$$
t_{99.9\%} = 10\,t_{1/2}
$$

---

## Special Cases

### Special Case 1: Rate Constant from Two Non-Initial Concentrations

Sometimes a problem does not give the initial concentration $C_0$ at $t = 0$. Instead, it gives concentrations $C_1$ at time $t = t_1$ and $C_2$ at time $t = t_2$. Because a first order reaction has a constant half-life, you can treat $t_1$ as your new starting point with concentration $C_1$:

$$
k = \frac{1}{t_2 - t_1}\ln\left(\frac{C_1}{C_2}\right)
$$

### Special Case 2: Equal Percentage Decomposed in Equal Time

In a first order reaction, **equal percentages of reactant decompose in equal intervals of time**. If you start with concentration $a$ at $t = 0$, and $x\%$ decomposes in time $t_{x\%}$, then the remaining concentration is $a - \frac{ax}{100}$. Substituting into the integrated rate law cancels $a$ completely:

$$
k = \frac{1}{t_{x\%}}\ln\left(\frac{100}{100 - x}\right)
$$

---

## Worked Examples

### Example 1: Ratio of $75\%$ Completion Time to $50\%$ Completion Time

Calculate $\frac{t_{0.75}}{t_{0.50}}$ for a first order reaction.

**Idea / Strategy:** Write the integrated rate law for $75\%$ completion ($t_{3/4}$, where $\frac{1}{4}C_0$ remains) and for $50\%$ completion ($t_{1/2}$, where $\frac{C_0}{2}$ remains), then equate $k$ to find the ratio.

For $75\%$ completion, $C_t = \frac{1}{4}C_0$:

$$
k = \frac{2.303}{t_{3/4}}\log\left(\frac{C_0}{\frac{1}{4}C_0}\right) = \frac{2.303}{t_{3/4}}\log 4
$$

For $50\%$ completion, $C_t = \frac{C_0}{2}$:

$$
k = \frac{2.303}{t_{1/2}}\log\left(\frac{C_0}{C_0 / 2}\right) = \frac{2.303}{t_{1/2}}\log 2
$$

Since $k$ is the same in both expressions, equate them and cancel $2.303$:

$$
\frac{t_{3/4}}{t_{1/2}} = \frac{\log 4}{\log 2} = \frac{2\log 2}{\log 2} = 2
$$

Therefore, $\frac{t_{0.75}}{t_{0.50}} = 2$.

### Example 2: Finding $99.9\%$ Completion Time from $90\%$ Completion Time

$90\%$ of a first order reaction was completed in $10\text{ hours}$. When will $99.9\%$ of the reaction complete?

**Idea / Strategy:** First use the $90\%$ completion data ($a = 100$, $x = 90$, $t = 10\text{ h}$) to find the rate constant $k$, then substitute $k$ into the integrated rate law for $99.9\%$ completion ($a = 100$, $x = 99.9$).

Using $k = \frac{2.303}{t}\log\left(\frac{a}{a - x}\right)$ for $90\%$ completion:

$$
k = \frac{2.303}{10}\log\left(\frac{100}{100 - 90}\right) = \frac{2.303}{10}\log 10 = 2.303 \times 10^{-1}\text{ hour}^{-1}
$$

Now, for $99.9\%$ completion, $a = 100$ and $x = 99.9$ (so $a - x = 0.1$):

$$
t = \frac{2.303}{k}\log\left(\frac{100}{0.1}\right) = \frac{2.303}{2.303 \times 10^{-1}} \times 3 = 30\text{ hours}
$$

The reaction will be $99.9\%$ complete in $30\text{ hours}$.

### Example 3: Finding Half-Life from $90\%$ Completion Time

A first order reaction is $90\%$ complete after $40\text{ min}$. Calculate the half-life of the reaction.

**Idea / Strategy:** Use $a = 100$, $x = 90$, and $t = 40\text{ min}$ to calculate $k$, then find $t_{1/2} = \frac{0.693}{k}$.

Substitute the $90\%$ completion values into the integrated rate law:

$$
k = \frac{2.303}{40}\log\left(\frac{100}{100 - 90}\right) = \frac{2.303}{40}\log 10 = \frac{2.303}{40} = 5.757 \times 10^{-2}\text{ min}^{-1}
$$

Now calculate the half-life:

$$
t_{1/2} = \frac{0.693}{k} = \frac{0.693}{5.757 \times 10^{-2}} = 12.03\text{ min}
$$

The half-life of the reaction is $12.03\text{ min}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Differential rate law | $-\frac{d[A]}{dt} = k[A]$ | Rate is proportional to $[A]$; $k$ has units $\text{time}^{-1}$ |
| Integrated rate law ($\ln$) | $kt = \ln\left(\frac{C_0}{C_t}\right) = \ln\left(\frac{a}{a - x}\right)$ | Relates initial conc. $C_0$ ($a$) and remaining conc. $C_t$ ($a - x$) |
| Integrated rate law ($\log$) | $k = \frac{2.303}{t}\log\left(\frac{a}{a - x}\right)$ | Base-$10$ log form for numerical problems |
| Exponential reactant form | $C_t = C_0 e^{-kt}$ or $(a - x) = a e^{-kt}$ | Remaining reactant concentration at time $t$ |
| Exponential product form | $B_t = C_0(1 - e^{-kt})$ or $x = a(1 - e^{-kt})$ | Product formed at time $t$ |
| Half-life | $t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k}$ | Independent of initial concentration $C_0$; units of time |
| Completion time | $T_{\text{completion}} = \infty$ | Reaction approaches $0$ reactant asymptotically |
| Two-time formula | $k = \frac{1}{t_2 - t_1}\ln\left(\frac{C_1}{C_2}\right)$ | Used when $C_0$ is not given |
| Percentage formula | $k = \frac{1}{t_{x\%}}\ln\left(\frac{100}{100 - x}\right)$ | Time for $x\%$ decomposition is independent of $a$ |

---

## Common Mistakes and JEE Traps

1. **Using $x$ instead of $(a - x)$ in the denominator:**
   - **Wrong:** Putting the amount reacted ($x$) in the denominator of $\log\left(\frac{a}{a - x}\right)$.
   - **Right:** The denominator is always the **remaining** reactant concentration $(a - x)$, so for $90\%$ completion, $a - x = 100 - 90 = 10$.

2. **Confusing $t_{1/2}$ dependence with zero order:**
   - **Wrong:** Assuming $t_{1/2}$ halves or doubles when initial concentration $C_0$ changes.
   - **Right:** For a first order reaction, $t_{1/2} = \frac{0.693}{k}$ is completely independent of $C_0$.

3. **Thinking the reaction finishes in $2\,t_{1/2}$:**
   - **Wrong:** Multiplying $t_{1/2}$ by $2$ to get $100\%$ completion (which is true only for zero order).
   - **Right:** After $2\,t_{1/2}$, a first order reaction is only $75\%$ complete ($t_{75\%} = 2\,t_{1/2}$), and $100\%$ completion takes infinite time.

---

## Quick Check (Try It Yourself)

1. For a first order reaction, if the initial concentration of the reactant is doubled, what happens to the rate constant $k$ and the half-life $t_{1/2}$?

<details>
<summary>Show Answer & Explanation</summary>

Both the rate constant $k$ and the half-life $t_{1/2}$ remain unchanged. The rate constant $k$ depends on temperature (not concentration), and $t_{1/2} = \frac{0.693}{k}$ is independent of the initial concentration $C_0$.

</details>

2. If $75\%$ of a first order reaction is completed in $30\text{ min}$, how long will it take for $93.75\%$ of the reaction to complete?

<details>
<summary>Show Answer & Explanation</summary>

Using the completion ratios, $t_{75\%} = 2\,t_{1/2} = 30\text{ min}$, which gives $t_{1/2} = 15\text{ min}$. For $93.75\%$ completion, $t_{93.75\%} = 4\,t_{1/2} = 4 \times 15 = 60\text{ min}$.

</details>

3. What is the shape and slope of a graph plotted between $\text{Rate}$ and $[A]$ for a first order reaction?

<details>
<summary>Show Answer & Explanation</summary>

Since $\text{Rate} = k[A]$, the graph of $\text{Rate}$ versus $[A]$ is a straight line passing through the origin with slope equal to the rate constant $k$.

</details>

