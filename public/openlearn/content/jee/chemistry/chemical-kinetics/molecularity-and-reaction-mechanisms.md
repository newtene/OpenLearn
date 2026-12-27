## Introduction

When you look at a balanced chemical equation, it tells you what goes in and what comes out, much like a recipe's ingredient list and final dish. However, it does not tell you *how* the molecules actually collide and rearrange along the way. Understanding **molecularity** and **reaction mechanisms** matters because it reveals the hidden step-by-step pathway of a chemical reaction, explains why experimental rate laws often do not match overall stoichiometry, and lets chemists predict how changing concentrations will speed up or slow down a process.

Think of a multi-step factory assembly line. Even if the packaging station can box 100 items per minute, the entire factory can only ship as fast as its slowest workstation say, a painting step that handles only 10 items per minute. In chemistry, a reaction that happens in one direct collision is like a single-step handoff, whereas a multi-step reaction is governed by its slowest "bottleneck" step.

Before diving in, you should be comfortable with balanced chemical equations, stoichiometric coefficients, the concept of **rate law** ($\text{Rate} = k[\text{A}]^x[\text{B}]^y$), **order of reaction** ($x + y$), and writing an **equilibrium constant** ($K_{\text{eq}}$) for a reversible reaction.

## Elementary Reactions

Some chemical reactions happen in a single, direct molecular event with no detour through temporary species. These are called **elementary reactions**. Because they complete in a single step, they involve **no intermediate products**.

Since an elementary reaction occurs in one step exactly as written, the exponents in its experimental rate law match the stoichiometric coefficients of the reactants. Before writing the general formula, remember that each molecule colliding in that single step directly contributes to the collision probability.

For a general elementary reaction:

$$
a\text{A} + b\text{B} \rightarrow \text{Products}
$$

the rate law is:

$$
\text{Rate} = k[\text{A}]^a[\text{B}]^b
$$

and the overall **order of reaction** is:

$$
\text{Order} = a + b
$$

An important consequence follows from this direct link to stoichiometry: the order of an elementary reaction **can never be zero, negative, or fractional**, because stoichiometric coefficients in an elementary step are always positive whole numbers.

### Example 1: Rate Law of an Elementary Reaction

**Idea / Strategy:** Because the reaction is explicitly stated to be elementary, it occurs in a single step. We can read the exponents of the rate law directly from the stoichiometric coefficients of the reactants.

Consider the elementary reaction:

$$
2\text{A} + \text{B} \rightarrow \text{C}
$$

1. Identify the stoichiometric coefficients of the reactants: the coefficient of $\text{A}$ is $2$, and the coefficient of $\text{B}$ is $1$.
2. Write the rate law using these coefficients as exponents:

$$
\text{Rate} = k[\text{A}]^2[\text{B}]^1
$$

3. Determine the individual and overall orders:
   - Order with respect to $\text{A}$ is $x = 2$.
   - Order with respect to $\text{B}$ is $y = 1$.
   - Overall order of reaction $= 2 + 1 = 3$.

## Complex Reactions and the Rate-Determining Step

Most chemical reactions do not happen in a single collision. Instead, they proceed through a sequence of two or more elementary steps, forming and consuming short-lived species called **intermediates**. Reactions that complete in multiple steps are called **complex reactions**, and the sequence of elementary steps proposed to explain them is called a **reaction mechanism**.

```mermaid
flowchart LR
    R["Reactants"] -->|"Step 1 (Fast or Slow)"| I["Intermediate(s)"]
    I -->|"Step 2 (Slow or Fast)"| P["Products"]
```

In any multi-step sequence, one step is typically much slower than the others. Just like the slowest station on an assembly line, this slowest elementary step controls the overall rate of the reaction and is called the **rate-determining step (R.D.S.)**.

When deriving the overall rate law from a mechanism, two rules apply:

1. The overall rate law is written from the **rate-determining step (slowest step)**, using the concentrations of the reactants taking part in that slow step.
2. The final rate law expression **must be free from intermediates**. Only reactants (and, in certain complex reactions, products) that appear in the overall chemical equation should remain in the final rate law.

### Eliminating Intermediates Using Equilibrium

What happens if an intermediate appears as a reactant in the slow step? Because intermediates are unstable and hard to measure directly, we cannot leave them in the final rate law. Instead, if the R.D.S. contains an intermediate, we solve for the intermediate's concentration using the equilibrium constant ($K_{\text{eq}}$) of the preceding fast step, which is assumed to be **reversible**.

Note also that in certain complex reactions, a **product** appears in the reversible step and therefore enters the order calculation as well.

### Example 2: Rate Law from a Multi-Step Mechanism Without Intermediates in the RDS

**Idea / Strategy:** Identify the slowest step (the R.D.S.) in the proposed mechanism. Check whether all species in the R.D.S. are overall reactants. If no intermediates appear in the R.D.S., the rate law of the R.D.S. is the overall rate law.

Find the rate law and order of the reaction:

$$
2\text{NO}_2 + \text{F}_2 \rightarrow 2\text{NO}_2\text{F}
$$

given the proposed mechanism:

$$
\text{Step 1: } \text{NO}_2 + \text{F}_2 \xrightarrow{k_1} \text{NO}_2\text{F} + \text{F} \quad (\text{slow step})
$$

$$
\text{Step 2: } \text{NO}_2 + \text{F} \xrightarrow{k_2} \text{NO}_2\text{F} \quad (\text{fast step})
$$

1. Identify the rate-determining step: Step 1 is the slow step.
2. Write the rate law for this elementary slow step using its reactant coefficients:

$$
\text{Rate} = k_1[\text{NO}_2][\text{F}_2]
$$

3. Check for intermediates: $\text{F}$ is an intermediate (formed in Step 1, consumed in Step 2), and it does *not* appear on the reactant side of Step 1. Both $\text{NO}_2$ and $\text{F}_2$ are overall reactants.
4. Calculate the overall order of reaction:

$$
\text{Order} = 1 + 1 = 2
$$

### Example 3: Eliminating an Intermediate Using Fast Reversible Equilibrium

**Idea / Strategy:** Write the rate law from the slow step (R.D.S.). Spot any intermediate in that expression, then use the forward and backward rate expressions of the fast reversible step ($k_1[\text{reactants}] = k_2[\text{products}]$) to express the intermediate's concentration in terms of overall reactants.

Find the rate law and order for the reaction:

$$
\text{P}_2 + \text{Q}_2 \rightarrow 2\text{PQ}
$$

given the proposed mechanism:

$$
\text{Step 1: } \text{P}_2 \underset{k_2}{\overset{k_1}{\rightleftharpoons}} \text{P} + \text{P} \quad (\text{fast})
$$

$$
\text{Step 2: } \text{P} + \text{Q}_2 \xrightarrow{k_3} \text{PQ} + \text{Q} \quad (\text{slow})
$$

$$
\text{Step 3: } \text{P} + \text{Q} \xrightarrow{k_4} \text{PQ} \quad (\text{fast})
$$

1. Write the rate law from the slow step (Step 2):

$$
r = k_3[\text{P}][\text{Q}_2]
$$

2. Notice that $\text{P}$ is an intermediate (it does not appear in the overall equation $\text{P}_2 + \text{Q}_2 \rightarrow 2\text{PQ}$), so we must eliminate $[\text{P}]$.
3. Apply the equilibrium condition to the fast reversible Step 1 (rate of forward step equals rate of backward step):

$$
k_1[\text{P}_2] = k_2[\text{P}]^2
$$

4. Solve for $[\text{P}]$:

$$
[\text{P}]^2 = \frac{k_1}{k_2}[\text{P}_2] \implies [\text{P}] = \left(\frac{k_1}{k_2}\right)^{1/2}[\text{P}_2]^{1/2}
$$

5. Substitute $[\text{P}]$ back into the rate law from Step 2:

$$
r = k_3\left(\frac{k_1}{k_2}\right)^{1/2}[\text{P}_2]^{1/2}[\text{Q}_2]
$$

6. Determine the overall order of reaction by summing the exponents:

$$
\text{Order} = \frac{1}{2} + 1 = \frac{3}{2}
$$

## Molecularity of a Reaction

While **order** describes how the rate depends on concentrations experimentally, **molecularity** describes the microscopic collision event itself. The **molecularity** of an elementary reaction is defined as the **number of molecules that react in an elementary step**.

Key rules to remember about molecularity:

- Molecularity is defined **only for elementary reactions** and **not for complex reactions**. (A complex reaction has multiple steps, each with its own molecularity, so there is no single molecularity for the overall multi-step equation.)
- Molecularity is **always a whole number** ($1, 2, 3, \dots$). It cannot be zero or fractional.
- Elementary reactions with molecularity greater than $3$ are **rare** (no elementary reactions involving more than three molecules are commonly known), because the probability of more than three molecules colliding simultaneously in the proper orientation is very low.

### Common Examples by Molecularity

The table below summarizes the three standard types of elementary reactions based on their molecularity:

| Molecularity | Type of Reaction | Example |
| :--- | :--- | :--- |
| $1$ | Unimolecular | $\text{NH}_4\text{NO}_2 \xrightarrow{\Delta} \text{N}_2 + 2\text{H}_2\text{O}$ |
| $2$ | Bimolecular | $2\text{HI} \xrightarrow{\Delta} \text{H}_2 + \text{I}_2$ |
| $3$ | Trimolecular | $2\text{NO} + \text{O}_2 \xrightarrow{\Delta} 2\text{NO}_2$ |

## Comparing Molecularity and Order of Reaction

Beginners often confuse molecularity and order because they happen to be equal for elementary reactions. The 6-point comparison table below highlights exactly how they differ:

| S. No. | Molecularity of Reaction | Order of Reaction |
| :--- | :--- | :--- |
| 1 | Defined as the number of molecules of reactant taking part in an elementary chemical reaction (e.g., $\text{NH}_4\text{NO}_2 \rightarrow \text{N}_2 + 2\text{H}_2\text{O}$, molecularity $= 1$). | Defined as the sum of powers of concentration terms that appear in the rate law (e.g., $\text{NH}_4\text{NO}_2 \rightarrow \text{N}_2 + 2\text{H}_2\text{O}$, $\text{Rate} = k[\text{NH}_4\text{NO}_2]$, order $= 1$). |
| 2 | Always a whole number; cannot be zero or fractional. | May be zero, fractional, integer, or negative (with respect to a reactant). |
| 3 | Derived from the stoichiometric coefficients of an elementary reaction. | Derived from the experimental rate expression. |
| 4 | It is a theoretical value. | It is an experimental value. |
| 5 | Reactions with molecularity $> 3$ are rare. | Reactions with order $> 4$ are rare. |
| 6 | Independent of pressure and temperature. | May depend on pressure and temperature. |

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Elementary rate law ($a\text{A} + b\text{B} \rightarrow \text{Products}$) | $\text{Rate} = k[\text{A}]^a[\text{B}]^b$ | Exponents equal stoichiometric coefficients $a$ and $b$; units of rate: $\text{M time}^{-1}$ |
| Elementary reaction order | $\text{Order} = a + b$ | Sum of reactant coefficients; dimensionless positive integer |
| Overall rate law (complex reaction) | $\text{Rate} = k_{\text{slow}}[\text{reactants of R.D.S.}]$ | Controlled by the slowest step; must exclude intermediates |
| Equilibrium substitution for intermediate $\text{I}$ | $k_f[\text{Reactant}] = k_b[\text{I}]^m$ | Eliminates intermediate $\text{I}$ using fast reversible step |

## Common Mistakes and JEE Traps

1. **Reading the rate law from the overall balanced equation of a complex reaction.**
   - *Wrong:* Assuming $2\text{NO}_2 + \text{F}_2 \rightarrow 2\text{NO}_2\text{F}$ has $\text{Rate} = k[\text{NO}_2]^2[\text{F}_2]$ and order $3$.
   - *Right:* Stoichiometric coefficients give the rate law **only for elementary reactions**. For complex reactions, derive the rate law from the slowest step (R.D.S.), which gives $\text{Rate} = k_1[\text{NO}_2][\text{F}_2]$ and order $2$.

2. **Leaving an intermediate inside the final rate law.**
   - *Wrong:* Stopping at $r = k_3[\text{P}][\text{Q}_2]$ when $\text{P}$ is an intermediate.
   - *Right:* Eliminate $[\text{P}]$ using $k_1[\text{P}_2] = k_2[\text{P}]^2$ from the fast reversible step before calculating the reaction order.

3. **Assigning molecularity to a complex (multi-step) reaction.**
   - *Wrong:* Saying a 3-step reaction has an overall molecularity equal to the sum of all reactants in the net equation.
   - *Right:* Molecularity is defined **only for individual elementary steps**, never for an overall complex reaction.

4. **Thinking order and molecularity can both be zero or fractional.**
   - *Wrong:* Saying molecularity can be $0$ or $3/2$.
   - *Right:* **Order** can be zero, fractional, or negative, but **molecularity** is always a positive whole number ($1, 2, 3$).

## Quick Check (Try It Yourself)

1. An elementary reaction is given by $2\text{X} + \text{Y} \rightarrow \text{Z}$. Write its rate law, overall order, and molecularity.

<details>
<summary>Show Answer & Explanation</summary>

Because the reaction is **elementary**, it occurs in a single step with no intermediates:

- **Rate law:** $\text{Rate} = k[\text{X}]^2[\text{Y}]^1$
- **Overall order:** $2 + 1 = 3$
- **Molecularity:** $2 + 1 = 3$ (trimolecular)

</details>

2. Can a reaction have a fractional molecularity of $3/2$? Explain why or why not.

<details>
<summary>Show Answer & Explanation</summary>

No. **Molecularity** is the number of molecules colliding and reacting in an elementary step, so it must always be a whole number ($1, 2, 3, \dots$). A value like $3/2$ can be the **order** of a complex reaction, but never its molecularity.

</details>

3. A complex reaction $\text{A}_2 + 2\text{B} \rightarrow 2\text{AB}$ proceeds via a fast reversible step $\text{A}_2 \underset{k_2}{\overset{k_1}{\rightleftharpoons}} 2\text{A}$ followed by a slow step $\text{A} + \text{B} \xrightarrow{k_3} \text{AB}$. Derive the rate law and find the overall order of the reaction.

<details>
<summary>Show Answer & Explanation</summary>

1. From the slow step (R.D.S.):

$$
\text{Rate} = k_3[\text{A}][\text{B}]
$$

2. Since $\text{A}$ is an intermediate, eliminate $[\text{A}]$ using the fast reversible equilibrium:

$$
k_1[\text{A}_2] = k_2[\text{A}]^2 \implies [\text{A}] = \left(\frac{k_1}{k_2}\right)^{1/2}[\text{A}_2]^{1/2}
$$

3. Substitute $[\text{A}]$ into the rate expression:

$$
\text{Rate} = k_3\left(\frac{k_1}{k_2}\right)^{1/2}[\text{A}_2]^{1/2}[\text{B}]
$$

4. **Overall order:** $\frac{1}{2} + 1 = \frac{3}{2}$.

</details>

