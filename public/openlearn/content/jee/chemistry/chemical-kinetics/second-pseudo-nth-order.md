## Introduction

Up to this point, you have seen reactions whose rates stay constant (zero order) or depend linearly on a single concentration (first order). Yet many real chemical processes from gas-phase dimerizations to acid-catalyzed ester hydrolysis in water depend on collisions between **two** reactant molecules, or even follow a general $n$th-order rate law. Understanding **second order**, **pseudo first order**, and **$n$th order kinetics** lets you predict how fast a reaction slows down as reactants are consumed, how half-life depends on starting concentration, and how chemists simplify multi-reactant systems in the laboratory.

Think of a crowded dance floor where people only pair up to dance. When the floor is packed, pairs form rapidly. Once half the people have paired off, the remaining singles are spread out, so finding a partner takes much longer the rate drops with the *square* of the remaining concentration. Now imagine one type of dancer (say, water molecules in an aqueous solution) outnumbers the other by a huge margin: the minority dancers never run short of partners, so the pairing rate appears to depend only on how many minority dancers remain. That is the essence of a **pseudo first order** reaction.

**Prerequisites:** Before starting this lesson, you should be comfortable with the differential rate law ($\text{Rate} = k[\text{Conc.}]^{\text{order}}$), the definition of half-life ($t_{1/2}$), and basic definite integration of power functions and $1/x$.

---

## Second Order Reactions: Case I (Single Reactant, $A \to B$)

In a single-reactant second-order reaction, the rate of disappearance of $A$ is proportional to the square of its concentration:

$$
A \to B \quad (\text{2nd order})
$$

At $t = 0$, let the initial concentration of $A$ be $C_0 = a$. After time $t$, suppose $x$ moles per litre of $A$ have reacted, leaving $C_t = a - x$. The rate constant $k$ has units of $\text{L mol}^{-1}\text{ s}^{-1}$ (or $(\text{mol L}^{-1})^{-1}\text{ time}^{-1}$).

### Deriving the Integrated Rate Law

Because the reaction is second order in $A$, the differential rate law is:

$$
\text{Rate} = -\frac{d[A]}{dt} = k[A]^2
$$

To relate concentration directly to time, we separate the variables $[A]$ and $t$ and integrate from the initial state ($t = 0$, $[A] = C_0$) to time $t$ ($[A] = C_t$):

$$
\int_{C_0}^{C_t} \frac{d[A]}{[A]^2} = \int_{0}^{t} -k\,dt
$$

Since $\int [A]^{-2}\,d[A] = -\frac{1}{[A]}$, evaluating the limits gives:

$$
\left[-\frac{1}{[A]}\right]_{C_0}^{C_t} = -kt
$$

$$
-\frac{1}{C_t} + \frac{1}{C_0} = -kt
$$

Multiplying both sides by $-1$ yields the standard second-order integrated rate equation:

$$
\frac{1}{C_t} - \frac{1}{C_0} = kt
$$

Solving for $t$ gives two equivalent forms one in terms of $C_t$ and $C_0$, and one in terms of $a$ and $x$:

$$
t = \frac{1}{k}\left(\frac{1}{C_t} - \frac{1}{C_0}\right)
$$

$$
t = \frac{1}{k}\left(\frac{1}{a - x} - \frac{1}{a}\right)
$$

### Half-Life of a Second-Order Reaction

The **half-life** ($t_{1/2}$) is the time required for half of the initial reactant to react, meaning $C_t = \frac{C_0}{2}$ at $t = t_{1/2}$. Substituting this into the integrated rate law:

$$
\frac{1}{C_0 / 2} - \frac{1}{C_0} = k t_{1/2}
$$

$$
\frac{2}{C_0} - \frac{1}{C_0} = k t_{1/2} \implies \frac{1}{C_0} = k t_{1/2}
$$

$$
t_{1/2} = \frac{1}{k C_0}
$$

Notice a key contrast with first-order reactions: for a second-order reaction, $t_{1/2}$ is **inversely proportional** to the initial concentration $C_0$. Lower starting concentrations mean longer half-lives because reactant molecules collide less frequently.

### Graphs for Second-Order Reactions

Rearranging the integrated rate law into slope-intercept form ($y = mx + c$) reveals straight-line plots that let us identify second-order behavior experimentally:

| Plot ($y$ vs $x$) | Governing Equation | Shape | Slope | $y$-Intercept |
| :--- | :--- | :--- | :--- | :--- |
| $\frac{1}{[A]}$ vs $t$ | $\frac{1}{[A]} = kt + \frac{1}{C_0}$ | Straight line (increasing) | $k$ | $\frac{1}{C_0}$ |
| $\text{Rate}$ vs $(\text{Conc.})^2$ | $\text{Rate} = k[A]^2$ | Straight line through origin | $k$ | $0$ |
| $t_{1/2}$ vs $\frac{1}{\text{Conc.}}$ | $t_{1/2} = \frac{1}{k} \left(\frac{1}{C_0}\right)$ | Straight line through origin | $\frac{1}{k}$ | $0$ |

---

## Second Order Reactions: Case II ($A + B \to \text{Products}$, $a \neq b$)

Now consider a second-order reaction between two different reactants $A$ and $B$ that start at **unequal** initial concentrations:

$$
A + B \to \text{Products}
$$

At $t = 0$, $[A] = a$ and $[B] = b$, where $a \neq b$, and product concentration is $0$. At time $t$, $x$ moles per litre of each have reacted, so $[A] = a - x$ and $[B] = b - x$.

### Integrated Rate Equation for Unequal Concentrations

The rate law is first order in $A$ and first order in $B$ (overall order $= 2$):

$$
\frac{dx}{dt} = k(a - x)(b - x)
$$

Separating variables and integrating from $0$ to $x$ and $0$ to $t$:

$$
\int_{0}^{x} \frac{dx}{(a - x)(b - x)} = \int_{0}^{t} k\,dt
$$

Using partial fractions and converting from natural logarithm ($\ln$) to base-10 logarithm ($\log$, using $\ln y = 2.303 \log y$), we obtain:

$$
k = \frac{2.303}{t(a - b)} \log \frac{b(a - x)}{a(b - x)} \quad (a \neq b)
$$

Notice that if $a$ and $b$ are swapped in both $(a - b)$ and the fraction inside the logarithm, the sign flips cancel out, so the formula works whether $a > b$ or $b > a$.

---

## Pseudo First Order Reactions

A second-order (or higher-order) reaction can be converted into an apparent **first-order reaction** if one of the reactants is kept essentially constant throughout the reaction. Such reactions are called **pseudo first order reactions**.

Consider the bimolecular reaction:

$$
A + B \to \text{Products}
$$

At $t = 0$, $[A] = a$ and $[B] = b$. At time $t$, $[A] = a - x$ and $[B] = b - x$. The true rate law is:

$$
\text{Rate} = k[A]^1[B]^1
$$

If $[B]$ remains effectively constant meaning $(b - x) \approx \text{constant}$ then $k[B]^1$ behaves like a new constant $k'$:

$$
\text{Rate} = k'[A]^1 \quad \text{where } k' = k[B]^1
$$

### Three Situations Where $[B]$ Stays Constant

1. **Large excess of $B$:** When the concentration of $B$ is much greater than $A$ ($b \gg a$), the small amount $x$ consumed by $A$ barely changes $b$, so $(b - x) \approx b$.
2. **$B$ acts as a catalyst:** A catalyst is not consumed overall, so its concentration stays constant ($(b - x) \approx \text{constant}$).
3. **$B$ acts as a solvent:** The solvent is present in overwhelming quantity (such as water in the acid-catalyzed hydrolysis of an ester like $\text{CH}_3\text{COOC}_2\text{H}_5$ or the inversion of cane sugar), so its concentration remains practically constant.

### Deriving $k' = kb$ from Case II

We can see this mathematically by starting from the Case II second-order equation for $A + B \to \text{Products}$:

$$
k = \frac{2.303}{t(a - b)} \log \frac{b(a - x)}{a(b - x)}
$$

When $B$ is taken in large excess ($b \gg a$), we can make two approximations: $a - b \approx -b$ and $b - x \approx b$. Substituting these in:

$$
k = \frac{2.303}{-bt} \log \frac{b(a - x)}{ab} = \frac{2.303}{-bt} \log \frac{a - x}{a}
$$

Using $-\log \frac{a - x}{a} = \log \frac{a}{a - x}$:

$$
k = \frac{2.303}{bt} \log \frac{a}{a - x}
$$

Multiplying both sides by $b$ defines the **pseudo first order rate constant** $k'$:

$$
k' = \frac{2.303}{t} \log \frac{a}{a - x} \implies k' = k b
$$

Here:
- $k'$ has the units of a **first-order** rate constant ($\text{time}^{-1}$, e.g., $\text{s}^{-1}$).
- $k$ has the units of a **second-order** rate constant ($\text{L mol}^{-1}\text{ time}^{-1}$).

---

## General $n$th Order Reactions ($n \neq 1$)

Instead of memorizing separate formulas for zero, second, third, and fractional orders, we can derive a single general equation for any $n$th order reaction ($n \neq 1$). Consider:

$$
A \to B \quad (\text{rate constant} = k)
$$

Let $[A] = C_0$ at $t = 0$ and $[A] = C_t$ at time $t$.

### Deriving the General Integrated Rate Law

The differential rate law is:

$$
\text{Rate} = -\frac{d[A]}{dt} = k[A]^n
$$

Separating variables and integrating from $C_0$ to $C_t$ and $0$ to $t$:

$$
\int_{C_0}^{C_t} \frac{d[A]}{[A]^n} = \int_{0}^{t} -k\,dt
$$

Using $\int [A]^{-n}\,d[A] = \frac{[A]^{-n+1}}{-n+1}$ for $n \neq 1$:

$$
\frac{1}{-n + 1}\left[C_t^{-n+1} - C_0^{-n+1}\right] = -kt
$$

Multiplying both sides by $-1$ (which turns $-n + 1$ into $n - 1$) and writing $C^{-n+1}$ as $\frac{1}{C^{n-1}}$:

$$
t = \frac{1}{k(n - 1)}\left[\frac{1}{C_t^{n - 1}} - \frac{1}{C_0^{n - 1}}\right]
$$

Rearranging gives the general $n$th-order integrated rate law (for $n \neq 1$):

$$
\frac{1}{C_t^{n - 1}} = \frac{1}{C_0^{n - 1}} + k(n - 1)t
$$

Notice that setting $n = 2$ immediately recovers $\frac{1}{C_t} = \frac{1}{C_0} + kt$, and setting $n = 0$ recovers $C_t = C_0 - kt$.

### Half-Life of an $n$th Order Reaction

At $t = t_{1/2}$, $C_t = \frac{C_0}{2}$. Substituting this into the expression for $t$:

$$
t_{1/2} = \frac{1}{k(n - 1)}\left[\frac{1}{(C_0 / 2)^{n - 1}} - \frac{1}{C_0^{n - 1}}\right]
$$

$$
t_{1/2} = \frac{1}{k(n - 1)}\left[\frac{2^{n - 1}}{C_0^{n - 1}} - \frac{1}{C_0^{n - 1}}\right]
$$

$$
t_{1/2} = \frac{2^{n - 1} - 1}{k(n - 1)C_0^{n - 1}} \quad (n \neq 1)
$$

This reveals the universal half-life scaling law for any order $n \neq 1$:

$$
t_{1/2} \propto \frac{1}{C_0^{n - 1}} \quad (n \neq 1)
$$

By comparing half-lives at two different initial concentrations $[C_0]_1$ and $[C_0']_2$, you can find the order $n$ using:

$$
\frac{(t_{1/2})_1}{(t_{1/2})_2} = \left(\frac{[C_0']_2}{[C_0]_1}\right)^{n - 1}
$$

---

## Worked Examples

### Example 1: Half-Life of a Second-Order Reaction

A single-reactant second-order reaction $A \to B$ starts with an initial concentration $C_0 = 0.40\text{ mol L}^{-1}$ and has a rate constant $k = 2.5 \times 10^{-2}\text{ L mol}^{-1}\text{ s}^{-1}$. Calculate its half-life $t_{1/2}$.

**Idea / Strategy:** Because this is a Case I second-order reaction, use $t_{1/2} = \frac{1}{k C_0}$ directly and check that the units cancel to seconds.

1. Identify the given values: $C_0 = 0.40\text{ mol L}^{-1}$ and $k = 2.5 \times 10^{-2}\text{ L mol}^{-1}\text{ s}^{-1}$.
2. Substitute into the second-order half-life formula:

$$
t_{1/2} = \frac{1}{k C_0} = \frac{1}{(2.5 \times 10^{-2}\text{ L mol}^{-1}\text{ s}^{-1})(0.40\text{ mol L}^{-1})}
$$

3. Simplify the denominator: $2.5 \times 10^{-2} \times 0.40 = 1.0 \times 10^{-2}\text{ s}^{-1}$.
4. Compute $t_{1/2}$:

$$
t_{1/2} = \frac{1}{1.0 \times 10^{-2}\text{ s}^{-1}} = 100\text{ s}
$$

### Example 2: Equal Initial Concentrations and Fractional Completion

For a second-order reaction in which both reactants have equal initial concentration, the time taken for $60\%$ completion of the reaction is $3000\text{ s}$. What will be the time taken for $20\%$ completion of the reaction?

**Idea / Strategy:** When both reactants start at equal initial concentration $a$, the reaction follows Case I kinetics. Rewrite $t = \frac{1}{k_2}\left(\frac{1}{a - x} - \frac{1}{a}\right)$ as $k_2 = \frac{1}{t} \cdot \frac{x}{a(a - x)}$, solve for $k_2$ by setting $a = 1$, and then solve for $t$ at $20\%$ completion.

1. Start from the Case I integrated rate equation with rate constant $k_2$:

$$
t = \frac{1}{k_2}\left(\frac{1}{a - x} - \frac{1}{a}\right) = \frac{1}{k_2} \cdot \frac{x}{a(a - x)}
$$

$$
k_2 = \frac{1}{t} \cdot \frac{x}{a(a - x)}
$$

2. Let the initial concentration be $a = 1$. For $60\%$ completion, $x = 0.6$ and $t = 3000\text{ s}$:

$$
k_2 = \frac{1}{3000}\left(\frac{0.6}{1 - 0.6}\right) = \frac{1}{3000} \times \frac{0.6}{0.4} = \frac{1}{2000}\text{ (in relative units)}
$$

3. Now find the time $t$ for $20\%$ completion ($x = 0.20$, $a - x = 0.80$):

$$
t = \frac{1}{k_2} \cdot \frac{x}{a(a - x)} = 2000 \times \frac{0.20}{0.80} = 500\text{ s}
$$

### Example 3: Pseudo First Order Rate Constant and $n$th Order Scaling

A reaction $A + B \to \text{Products}$ follows $\text{Rate} = k[A][B]$ with $k = 4.0 \times 10^{-3}\text{ L mol}^{-1}\text{ s}^{-1}$. If $B$ is taken in large excess at $[B] = 2.5\text{ mol L}^{-1}$, find the pseudo first order rate constant $k'$. Separately, for a $3$rd-order reaction ($n = 3$), by what factor does $t_{1/2}$ change if $C_0$ is tripled?

**Idea / Strategy:** For the first part, apply $k' = k b$ since $B$ is in large excess. For the second part, apply the $n$th-order proportionality $t_{1/2} \propto \frac{1}{C_0^{n - 1}}$ with $n = 3$.

1. Calculate $k'$ using $k' = k b$:

$$
k' = (4.0 \times 10^{-3}\text{ L mol}^{-1}\text{ s}^{-1})(2.5\text{ mol L}^{-1}) = 1.0 \times 10^{-2}\text{ s}^{-1}
$$

2. For the $3$rd-order reaction ($n = 3$), the half-life scales as:

$$
t_{1/2} \propto \frac{1}{C_0^{3 - 1}} = \frac{1}{C_0^2}
$$

3. If $C_0$ is tripled ($C_0' = 3C_0$), the new half-life is:

$$
\frac{(t_{1/2})'}{t_{1/2}} = \left(\frac{C_0}{3C_0}\right)^2 = \frac{1}{9}
$$

So the half-life becomes $\frac{1}{9}$ of its original value.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Second-order integrated law (Case I) | $\frac{1}{C_t} - \frac{1}{C_0} = kt$ | $C_0, C_t$ in $\text{mol L}^{-1}$; $k$ in $\text{L mol}^{-1}\text{ s}^{-1}$ |
| Second-order time form (Case I) | $t = \frac{1}{k}\left(\frac{1}{a - x} - \frac{1}{a}\right)$ | $a =$ initial conc., $x =$ reacted conc. |
| Second-order half-life (Case I) | $t_{1/2} = \frac{1}{k C_0}$ | Inversely proportional to $C_0$; units of $\text{s}$ |
| Second-order integrated law (Case II) | $k = \frac{2.303}{t(a - b)} \log \frac{b(a - x)}{a(b - x)}$ | Unequal initial conc. $a \neq b$; $k$ in $\text{L mol}^{-1}\text{ s}^{-1}$ |
| Pseudo first order rate constant | $k' = k b$ | $b = [B] \gg a$; $k'$ in $\text{s}^{-1}$, $k$ in $\text{L mol}^{-1}\text{ s}^{-1}$ |
| $n$th-order integrated law ($n \neq 1$) | $\frac{1}{C_t^{n - 1}} = \frac{1}{C_0^{n - 1}} + k(n - 1)t$ | Valid for all orders except $n = 1$ |
| $n$th-order half-life ($n \neq 1$) | $t_{1/2} = \frac{2^{n - 1} - 1}{k(n - 1)C_0^{n - 1}}$ | Shows $t_{1/2} \propto \frac{1}{C_0^{n - 1}}$ |

---

## Common Mistakes and JEE Traps

1. **Assuming $t_{1/2}$ is constant for second-order reactions:**
   - **Wrong:** Treating every half-life like a first-order reaction where $t_{75\%} = 2 t_{1/2}$.
   - **Right:** For a second-order reaction, $t_{1/2} = \frac{1}{k C_0}$. As the reaction proceeds and concentration drops, each successive half-life gets longer (specifically, $t_{75\%} = 3 t_{1/2}$).

2. **Confusing the units of $k$ and $k'$ in pseudo first order reactions:**
   - **Wrong:** Assigning second-order units ($\text{L mol}^{-1}\text{ s}^{-1}$) to the observed pseudo first order constant $k'$.
   - **Right:** $k'$ absorbs $[B]$, so $k'$ has first-order units ($\text{s}^{-1}$ or $\text{time}^{-1}$), while the true second-order constant $k$ has units of $\text{L mol}^{-1}\text{ time}^{-1}$.

3. **Plugging $n = 1$ into the $n$th-order formula:**
   - **Wrong:** Using $\frac{1}{C_t^{n-1}} = \frac{1}{C_0^{n-1}} + k(n-1)t$ for a first-order reaction, which gives $0/0$ in $t_{1/2}$.
   - **Right:** The $n$th-order power formula strictly requires $n \neq 1$. For $n = 1$, use $kt = \ln(C_0 / C_t)$ and $t_{1/2} = \frac{\ln 2}{k}$.

---

## Quick Check (Try It Yourself)

1. A second-order reaction $A \to B$ has an initial concentration $C_0 = 0.20\text{ mol L}^{-1}$ and rate constant $k = 0.50\text{ L mol}^{-1}\text{ s}^{-1}$. What is its half-life $t_{1/2}$?

<details>
<summary>Show Answer & Explanation</summary>

Using the second-order half-life formula:

$$t_{1/2} = \frac{1}{k C_0} = \frac{1}{(0.50\text{ L mol}^{-1}\text{ s}^{-1})(0.20\text{ mol L}^{-1})} = \frac{1}{0.10\text{ s}^{-1}} = 10\text{ s}$$

</details>

2. In a pseudo first order reaction $A + B \to \text{Products}$ with rate law $\text{Rate} = k[A][B]$, the true rate constant is $k = 2.0 \times 10^{-3}\text{ L mol}^{-1}\text{ s}^{-1}$ and $B$ is present in large excess at $[B] = 5.0\text{ mol L}^{-1}$. Calculate the pseudo first order rate constant $k'$ and state its units.

<details>
<summary>Show Answer & Explanation</summary>

Since $B$ is in large excess, $k' = k b$:

$$k' = (2.0 \times 10^{-3}\text{ L mol}^{-1}\text{ s}^{-1})(5.0\text{ mol L}^{-1}) = 1.0 \times 10^{-2}\text{ s}^{-1}$$

The pseudo first order rate constant $k'$ has first-order units of $\text{s}^{-1}$.

</details>

3. For a $3$rd-order reaction ($n = 3$), how does the half-life $t_{1/2}$ change when the initial concentration $C_0$ is doubled?

<details>
<summary>Show Answer & Explanation</summary>

For an $n$th-order reaction ($n \neq 1$), $t_{1/2} \propto \frac{1}{C_0^{n - 1}}$. For $n = 3$, this gives $t_{1/2} \propto \frac{1}{C_0^2}$. Doubling $C_0$ multiplies the half-life by $\frac{1}{2^2} = \frac{1}{4}$, so $t_{1/2}$ becomes one-fourth of its original value.

</details>

