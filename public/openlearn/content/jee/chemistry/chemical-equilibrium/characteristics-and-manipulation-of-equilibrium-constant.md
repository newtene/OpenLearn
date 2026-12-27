# Characteristics and Manipulation of Equilibrium Constant

## Introduction

Imagine a busy two-way bridge connecting two cities. At rush hour, cars cross in both directions, and once the traffic settles into a steady flow, the number of cars entering each city per minute equals the number leaving it. Even though cars never stop moving, the total number of cars on each side stays constant. Chemical equilibrium works the same way: forward and reverse reactions continue at equal rates, keeping concentrations steady.

Why does the equilibrium constant $K_{\text{eq}}$ matter so much in chemistry and engineering? Because $K_{\text{eq}}$ is a single number that tells you how far a reaction proceeds before reaching balance. Whether you are optimizing industrial ammonia synthesis or predicting how pollutants partition in the atmosphere, knowing what $K_{\text{eq}}$ depends on and how to recalculate it when you flip, scale, or combine chemical equations saves you from re-measuring experiments every time you rewrite a reaction.

**Prerequisites:** Before starting this lesson, you should be comfortable writing balanced chemical equations, writing basic $K_c$ and $K_p$ expressions from the Law of Chemical Equilibrium, and using basic logarithms and exponents.

---

## Characteristics of the Equilibrium Constant

Before manipulating $K_{\text{eq}}$, we need to understand what it actually represents and what leaves it unchanged.

### Characteristic 1: Applicable Only at Equilibrium

The expression for the equilibrium constant $K$ applies **only** after the concentrations (or partial pressures) of all reactants and products have reached their equilibrium values and no longer change with time. Before equilibrium is reached, the ratio of product concentrations to reactant concentrations is called the reaction quotient $Q$, which changes over time until $Q = K$.

![Plot of concentration versus time showing reactants and products leveling off at chemical equilibrium.](assets/chemical-equilibrium-conc.webp)
*Figure: Concentrations of reactants and products change until equilibrium is reached, after which they remain constant.*

### Characteristic 2: Independent of Initial Concentrations

Whether you start a reversible reaction with pure reactants, pure products, or a mixture of both, the system will eventually settle at the same ratio of products to reactants at a given temperature. Therefore, the value of $K_{\text{eq}}$ is completely **independent of the initial concentrations** of the reactants and products.

### Characteristic 3: Unique Value for a Balanced Equation at a Given Temperature

For a specific reaction written with a specific balanced chemical equation, $K_{\text{eq}}$ has one **unique value** at a fixed temperature. As we will see shortly, if you change how the balanced equation is written (for example, by doubling all coefficients), the numerical value of $K_{\text{eq}}$ changes accordingly, even though it describes the same physical mixture.

### Characteristic 4: Unaffected by a Catalyst

A catalyst speeds up a chemical reaction by providing an alternative pathway with a lower activation energy. Crucially, it lowers the activation energy barrier for both the forward and backward reactions by the same amount, so the **relative increase** in the forward rate constant $k_f$ and backward rate constant $k_b$ is identical (say, by a factor $x$).

![Potential energy diagram comparing catalysed and uncatalysed reaction pathways.](content/jee/chemistry/chemical-kinetics/assets/catalysis-potential-energy-scheme.webp)
*Figure: A catalyst lowers the activation energy barrier equally for forward and reverse steps while leaving the overall enthalpy change unchanged.*

For an uncatalysed reaction:

$$
K_{\text{eq(uncatalysed)}} = \frac{k_f}{k_b}
$$

When a catalyst is added, both rate constants increase by the same factor $x$:

$$
K_{\text{eq(catalysed)}} = \frac{k_f \times x}{k_b \times x} = \frac{k_f}{k_b} = K_{\text{eq(uncatalysed)}}
$$

Thus, a catalyst **does not alter** the value of the equilibrium constant or the equilibrium composition. Its only effect is to help the system reach equilibrium **earlier**.

On a **Rate vs. Time** graph, this appears as two distinct pairs of curves:

| Feature | Uncatalysed Reaction | Catalysed Reaction |
| :--- | :--- | :--- |
| Forward and backward rates at equilibrium | Lower plateau ($r_f = r_b$) | Higher plateau ($r'_f = r'_b$) |
| Time required to reach equilibrium | Later time ($t^0_{\text{eq}}$) | Earlier time ($t'_{\text{eq}} < t^0_{\text{eq}}$) |
| Equilibrium constant ($K_{\text{eq}}$) | $k_f / k_b$ | $(k_f \times x) / (k_b \times x) = k_f / k_b$ (Unchanged) |

---

## Factors Affecting the Equilibrium Constant

Once you know $K_{\text{eq}}$ for one form of a reaction at a given temperature, you can calculate $K_{\text{eq}}$ for reversed, scaled, or combined forms of that reaction without running a single new experiment.

### (a) Mode of Representation (Reversing a Reaction)

Think of reversing a chemical equation like flipping a fraction upside down: what used to be the products (numerator) become the reactants (denominator), and vice versa.

Consider the forward reaction with equilibrium constant $K_c$:

$$
\text{A} + \text{B} \rightleftharpoons \text{C} + \text{D} \qquad K_c = \frac{[\text{C}][\text{D}]}{[\text{A}][\text{B}]}
$$

If we reverse the reaction:

$$
\text{C} + \text{D} \rightleftharpoons \text{A} + \text{B} \qquad K'_c = \frac{[\text{A}][\text{B}]}{[\text{C}][\text{D}]}
$$

Multiplying or comparing the two expressions gives the exact relationship:

$$
K'_c = \frac{1}{K_c}
$$

**Rule:** If a reaction is reversed, the new equilibrium constant is the **reciprocal** of the original equilibrium constant.

### (b) Stoichiometry of the Reaction (Multiplying by a Factor $n$)

Because stoichiometric coefficients become **exponents** in the equilibrium constant expression, multiplying an entire balanced equation by a common factor $n$ multiplies every exponent by $n$ which is mathematically identical to raising the entire equilibrium constant to the power $n$.

**Case 1: Halving or scaling by a fractional factor ($n = \frac{1}{2}$)**

Consider the decomposition of nitrogen dioxide:

$$
2\text{NO}_2(g) \rightleftharpoons \text{N}_2(g) + 2\text{O}_2(g) \qquad K_c = \frac{[\text{N}_2][\text{O}_2]^2}{[\text{NO}_2]^2}
$$

If we multiply the entire equation by $n = \frac{1}{2}$:

$$
\text{NO}_2(g) \rightleftharpoons \frac{1}{2}\text{N}_2(g) + \text{O}_2(g) \qquad K'_c = \frac{[\text{N}_2]^{1/2}[\text{O}_2]}{[\text{NO}_2]}
$$

Notice that $K'_c$ is the square root of $K_c$:

$$
K'_c = \sqrt{K_c} = K_c^{1/2}
$$

**Case 2: Doubling or scaling by an integer factor ($n = 2$ or general $n$)**

Consider the formation of hydrogen iodide:

$$
\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g) \qquad K_p = \frac{P_{\text{HI}}^2}{P_{\text{H}_2} P_{\text{I}_2}}
$$

If we multiply the equation by $2$:

$$
2\text{H}_2(g) + 2\text{I}_2(g) \rightleftharpoons 4\text{HI}(g) \qquad K'_p = \frac{P_{\text{HI}}^4}{P_{\text{H}_2}^2 P_{\text{I}_2}^2} = \left(\frac{P_{\text{HI}}^2}{P_{\text{H}_2} P_{\text{I}_2}}\right)^2 = K_p^2
$$

In general, for $n\text{H}_2(g) + n\text{I}_2(g) \rightleftharpoons 2n\text{HI}(g)$:

$$
K'_{\text{eq}} = K_{\text{eq}}^n
$$

**Rule:** When the coefficients of a balanced equation are multiplied by a common factor $n$, the equilibrium constant is raised to the power $n$.

### (c) Adding and Subtracting Reactions

When two reactions occur sequentially or share intermediate species, we can add or subtract their chemical equations just like algebraic equations.

**Adding Two Reactions:**

Consider these two steps:

$$
\text{Step 1:} \quad \text{N}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}(g) \qquad K_1 = \frac{[\text{NO}]^2}{[\text{N}_2][\text{O}_2]}
$$

$$
\text{Step 2:} \quad 2\text{NO}(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}_2(g) \qquad K_2 = \frac{[\text{NO}_2]^2}{[\text{NO}]^2[\text{O}_2]}
$$

Adding Step 1 and Step 2 cancels $2\text{NO}(g)$ on both sides, yielding the net reaction:

$$
\text{N}_2(g) + 2\text{O}_2(g) \rightleftharpoons 2\text{NO}_2(g) \qquad K = \frac{[\text{NO}_2]^2}{[\text{N}_2][\text{O}_2]^2}
$$

Now multiply $K_1$ and $K_2$:

$$
K_1 \times K_2 = \frac{[\text{NO}]^2}{[\text{N}_2][\text{O}_2]} \times \frac{[\text{NO}_2]^2}{[\text{NO}]^2[\text{O}_2]} = \frac{[\text{NO}_2]^2}{[\text{N}_2][\text{O}_2]^2} = K
$$

**Rule for Addition:** If two reactions are **added**, their equilibrium constants are **multiplied** ($K = K_1 \times K_2$).

**Subtracting Two Reactions:**

Subtracting Reaction 2 from Reaction 1 is equivalent to reversing Reaction 2 and adding it to Reaction 1. Consider:

$$
\text{Equation (i):} \quad \text{A}(g) \rightleftharpoons \text{B}(g) \qquad K_1 = \frac{[\text{B}]}{[\text{A}]}
$$

$$
\text{Equation (ii):} \quad \text{C}(g) \rightleftharpoons \text{D}(g) \qquad K_2 = \frac{[\text{D}]}{[\text{C}]}
$$

Subtracting Equation (ii) from Equation (i) gives:

$$
\text{A}(g) - \text{C}(g) \rightleftharpoons \text{B}(g) - \text{D}(g) \implies \text{A}(g) + \text{D}(g) \rightleftharpoons \text{B}(g) + \text{C}(g)
$$

Its equilibrium constant is:

$$
K = \frac{[\text{B}][\text{C}]}{[\text{A}][\text{D}]} = \frac{[\text{B}]/[\text{A}]}{[\text{D}]/[\text{C}]} = \frac{K_1}{K_2}
$$

**Rule for Subtraction:** If one reaction is **subtracted** from another, their equilibrium constants are **divided** ($K = K_1 / K_2$).

Here is a quick decision flow for manipulating $K_{\text{eq}}$:

```mermaid
flowchart TD
    A["Given balanced reaction with K"] --> B{"What change is made?"}
    B -->|"Reverse equation"| C["K_new = 1 / K"]
    B -->|"Multiply equation by n"| D["K_new = K^n"]
    B -->|"Add Eq 1 and Eq 2"| E["K_new = K1 * K2"]
    B -->|"Subtract Eq 2 from Eq 1"| F["K_new = K1 / K2"]
```

### (d) Temperature Dependence and the Van't Hoff Equation

The equilibrium constant of a given balanced reaction depends **only on temperature**. It is completely independent of the initial amounts of components, concentration, pressure, or volume.

![Linear Van't Hoff plot of ln K versus 1/T.](assets/vant-hoff-plot.webp)
*Figure: A Van't Hoff plot of ln K versus 1/T illustrates how the equilibrium constant varies with absolute temperature.*

Why does temperature change $K_{\text{eq}}$? We can see this from both kinetics and thermodynamics.

**1. Kinetic Derivation (Arrhenius + Rate Constants):**

Since $K_{\text{eq}} = \frac{k_f}{k_b}$ and each rate constant follows the Arrhenius equation $k = A e^{-E_a / RT}$:

$$
K_{\text{eq}} = \frac{k_f}{k_b} = \frac{A_f e^{-E_{a_f}/RT}}{A_b e^{-E_{a_b}/RT}} = \frac{A_f}{A_b} e^{-(E_{a_f} - E_{a_b})/RT}
$$

Since the enthalpy change of the reaction is $\Delta H = E_{a_f} - E_{a_b}$ and $A = A_f / A_b$ is a constant:

$$
K_{\text{eq}} = A e^{-\Delta H / RT}
$$

When temperature increases, both $k_f$ and $k_b$ increase, but the step with the **higher activation energy** is more sensitive to temperature and speeds up more.

**2. Thermodynamic Derivation (Van't Hoff Equation):**

At equilibrium, $\Delta G = 0$ and $Q = K_{\text{eq}}$, so $\Delta G^\circ = -RT \ln K_{\text{eq}}$. Substituting $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$:

$$
\Delta H^\circ - T\Delta S^\circ = -RT \ln K_{\text{eq}}
$$

Dividing by $-RT$:

$$
\ln K_{\text{eq}} = -\frac{\Delta H^\circ}{R}\left(\frac{1}{T}\right) + \frac{\Delta S^\circ}{R}
$$

Assuming $\Delta H^\circ$ and $\Delta S^\circ$ remain constant over the given temperature range, we write this equation at two absolute temperatures $T_1$ (with $K_1$) and $T_2$ (with $K_2$):

$$
\ln K_2 = -\frac{\Delta H^\circ}{R}\left(\frac{1}{T_2}\right) + \frac{\Delta S^\circ}{R}
$$

$$
\ln K_1 = -\frac{\Delta H^\circ}{R}\left(\frac{1}{T_1}\right) + \frac{\Delta S^\circ}{R}
$$

Subtracting the two equations gives the **Van't Hoff relation**:

$$
\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{\Delta H^\circ}{R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)
$$

In base-10 logarithm form ($\ln x = 2.303 \log_{10} x$):

$$
\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)
$$

**Summary of Temperature Effects (when $T_2 > T_1$):**

| Reaction Type | Sign of $\Delta H^\circ$ | Effect of Increasing $T$ ($T_2 > T_1$) | Effect of Decreasing $T$ |
| :--- | :--- | :--- | :--- |
| Endothermic | $\Delta H^\circ > 0$ | $K_2 > K_1$ ($K_{\text{eq}}$ increases; forward shift) | $K_{\text{eq}}$ decreases; backward shift |
| Exothermic | $\Delta H^\circ < 0$ | $K_2 < K_1$ ($K_{\text{eq}}$ decreases; backward shift) | $K_{\text{eq}}$ increases; forward shift |
| Thermoneutral | $\Delta H^\circ = 0$ | $K_2 = K_1$ ($K_{\text{eq}}$ is independent of $T$) | $K_{\text{eq}}$ unchanged |

---

## Worked Examples

### Example 1: Reversing and Scaling a Balanced Equation

For the equilibrium $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$ at $783\text{ K}$, $K_c = 46$. Find the equilibrium constant $K'_c$ for the reaction:

$$
\text{HI}(g) \rightleftharpoons \frac{1}{2}\text{H}_2(g) + \frac{1}{2}\text{I}_2(g)
$$

**Idea / Strategy:** Identify the two transformations needed to go from the given equation to the target equation first reverse the equation, then multiply by $\frac{1}{2}$ and apply the corresponding rules to $K_c$ one step at a time.

**Step 1:** Reverse the original equation:

$$
2\text{HI}(g) \rightleftharpoons \text{H}_2(g) + \text{I}_2(g)
$$

Reversing inverts the equilibrium constant:

$$
K_{\text{rev}} = \frac{1}{K_c} = \frac{1}{46}
$$

**Step 2:** Multiply the reversed equation by $n = \frac{1}{2}$:

$$
\text{HI}(g) \rightleftharpoons \frac{1}{2}\text{H}_2(g) + \frac{1}{2}\text{I}_2(g)
$$

Multiplying by $\frac{1}{2}$ raises the constant to the power $\frac{1}{2}$:

$$
K'_c = \left(K_{\text{rev}}\right)^{1/2} = \sqrt{\frac{1}{46}} \approx 0.147
$$

---

### Example 2: Subtracting Two Reactions

Given the following two equilibria at the same temperature:

$$
\text{Reaction 1:} \quad \text{A}(g) \rightleftharpoons \text{B}(g) \qquad K_1 = 12
$$

$$
\text{Reaction 2:} \quad \text{C}(g) \rightleftharpoons \text{D}(g) \qquad K_2 = 3
$$

Calculate the equilibrium constant $K$ for $\text{A}(g) + \text{D}(g) \rightleftharpoons \text{B}(g) + \text{C}(g)$.

**Idea / Strategy:** Express the target reaction as Reaction 1 minus Reaction 2, then divide their equilibrium constants.

**Step 1:** Subtract Reaction 2 from Reaction 1:

$$
(\text{A}(g) - \text{C}(g)) \rightleftharpoons (\text{B}(g) - \text{D}(g)) \implies \text{A}(g) + \text{D}(g) \rightleftharpoons \text{B}(g) + \text{C}(g)
$$

**Step 2:** Divide $K_1$ by $K_2$:

$$
K = \frac{K_1}{K_2} = \frac{12}{3} = 4
$$

---

### Example 3: Combining Multiple Reactions and Determining Thermal Nature

From the following equilibrium data:

1. $\text{H}_2(g) + \text{CO}_2(g) \rightleftharpoons \text{H}_2\text{O}(g) + \text{CO}(g)$, with $K_1 = 4.4$ at $2000\text{ K}$
2. $2\text{H}_2\text{O}(g) \rightleftharpoons 2\text{H}_2(g) + \text{O}_2(g)$, with $K_2 = 5.31 \times 10^{-10}$ at $2000\text{ K}$
3. $2\text{CO}(g) + \text{O}_2(g) \rightleftharpoons 2\text{CO}_2(g)$, with $K = 2.24 \times 10^{22}$ at $1000\text{ K}$

Find the equilibrium constant for reaction (3) at $2000\text{ K}$, and state whether reaction (3) is exothermic or endothermic.

**Idea / Strategy:** Combine reactions (1) and (2) by scaling, adding, and reversing to construct reaction (3) at $2000\text{ K}$, then compare $K_{2000}$ with $K_{1000}$ to determine the sign of $\Delta H$.

**Step 1:** Multiply reaction (1) by $2$:

$$
2\text{H}_2(g) + 2\text{CO}_2(g) \rightleftharpoons 2\text{H}_2\text{O}(g) + 2\text{CO}(g) \qquad K'_1 = K_1^2 = (4.4)^2
$$

**Step 2:** Add this scaled reaction to reaction (2). Both $2\text{H}_2(g)$ and $2\text{H}_2\text{O}(g)$ cancel out:

$$
2\text{CO}_2(g) \rightleftharpoons 2\text{CO}(g) + \text{O}_2(g) \qquad K_{\text{sum}} = K_1^2 \times K_2
$$

**Step 3:** Reverse the summed reaction to obtain reaction (3):

$$
2\text{CO}(g) + \text{O}_2(g) \rightleftharpoons 2\text{CO}_2(g)
$$

$$
K_{2000\text{ K}} = \frac{1}{K_1^2 \times K_2} = \frac{1}{(4.4)^2 \times 5.31 \times 10^{-10}} = 9.7 \times 10^7
$$

**Step 4:** Compare $K$ at $1000\text{ K}$ and $2000\text{ K}$. As temperature increases from $1000\text{ K}$ to $2000\text{ K}$, $K$ decreases from $2.24 \times 10^{22}$ to $9.7 \times 10^7$. Since $T \uparrow$ causes $K \downarrow$, reaction (3) is **exothermic**.

---

### Example 4: Calculating $\Delta H$ Using the Van't Hoff Equation

The equilibrium constant for the reaction $\text{H}_2(g) + \text{S}(s) \rightleftharpoons \text{H}_2\text{S}(g)$ is $18.5$ at $925\text{ K}$ and $9.25$ at $1000\text{ K}$. Calculate the enthalpy of the reaction ($\Delta H$), given $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$.

**Idea / Strategy:** Substitute $T_1, K_1, T_2, K_2$ directly into the base-10 Van't Hoff equation and solve for $\Delta H$.

**Step 1:** List the given values:
$T_1 = 925\text{ K}$, $K_1 = 18.5$, $T_2 = 1000\text{ K}$, $K_2 = 9.25$.

**Step 2:** Apply the Van't Hoff equation:

$$
\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)
$$

**Step 3:** Substitute the values:

$$
\log_{10}\left(\frac{9.25}{18.5}\right) = \frac{\Delta H}{2.303 \times 8.314}\left(\frac{1000 - 925}{925 \times 1000}\right)
$$

$$
\log_{10}(0.5) = \frac{\Delta H \times 75}{2.303 \times 8.314 \times 925 \times 1000}
$$

$$
-0.301 = \frac{\Delta H \times 75}{1.771 \times 10^7}
$$

**Step 4:** Solve for $\Delta H$:

$$
\Delta H = \frac{-0.301 \times 2.303 \times 8.314 \times 925 \times 1000}{75} \approx -71080.57\text{ J mol}^{-1}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Equilibrium constant (kinetic) | $K_{\text{eq}} = \frac{k_f}{k_b}$ | Ratio of forward to backward rate constants |
| Catalyst effect | $K_{\text{eq(cat)}} = \frac{k_f \times x}{k_b \times x} = K_{\text{eq(uncat)}}$ | Catalyst does not change $K_{\text{eq}}$ |
| Reversed reaction | $K' = \frac{1}{K}$ | Reversing equation inverts $K$ |
| Scaled reaction (factor $n$) | $K' = K^n$ | Multiplying equation by $n$ raises $K$ to power $n$ |
| Added reactions | $K = K_1 \times K_2$ | Adding two equations multiplies their $K$ values |
| Subtracted reactions | $K = \frac{K_1}{K_2}$ | Subtracting Eq 2 from Eq 1 divides their $K$ values |
| Van't Hoff (exponential) | $K_{\text{eq}} = A e^{-\Delta H / RT}$ | $A = A_f / A_b$; $\Delta H = E_{a_f} - E_{a_b}$ |
| Van't Hoff (two-temperature) | $\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ | $T$ in $\text{K}$; $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ |

---

## Common Mistakes and JEE Traps

1. **Multiplying $K$ by $n$ instead of raising $K$ to the power $n$**
   - **Wrong:** If $A \rightleftharpoons B$ has $K = 4$, then $2A \rightleftharpoons 2B$ has $K' = 2 \times 4 = 8$.
   - **Right:** Coefficients become exponents, so $K' = 4^2 = 16$.

2. **Thinking a catalyst increases $K_{\text{eq}}$**
   - **Wrong:** Adding a catalyst increases the forward rate, so $K_{\text{eq}}$ increases and more product is formed.
   - **Right:** A catalyst increases both $k_f$ and $k_b$ by the same factor $x$, so $K_{\text{eq}}$ stays identical; only the time to reach equilibrium decreases ($t'_{\text{eq}} < t^0_{\text{eq}}$).

3. **Adding $K$ values when adding chemical equations**
   - **Wrong:** When adding two reactions with $K_1$ and $K_2$, $K_{\text{net}} = K_1 + K_2$.
   - **Right:** Because $K$ expressions are products and quotients of concentrations, adding equations **multiplies** their constants ($K_{\text{net}} = K_1 \times K_2$), and subtracting equations **divides** them ($K_{\text{net}} = K_1 / K_2$).

4. **Assuming pressure or initial concentration changes $K_{\text{eq}}$**
   - **Wrong:** Increasing total pressure or adding more reactant changes the value of $K_p$ or $K_c$.
   - **Right:** Changing pressure, volume, or concentration shifts the equilibrium position (changing $Q$), but $K_{\text{eq}}$ depends **only on temperature**.

---

## Quick Check (Try It Yourself)

**Question 1:** For the reaction $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$, the equilibrium constant is $K$. What is the equilibrium constant for $\text{NH}_3(g) \rightleftharpoons \frac{1}{2}\text{N}_2(g) + \frac{3}{2}\text{H}_2(g)$ in terms of $K$?

<details>
<summary>Show Answer & Explanation</summary>

The target equation is obtained by reversing the original equation and multiplying by $\frac{1}{2}$.

1. Reversing gives $2\text{NH}_3(g) \rightleftharpoons \text{N}_2(g) + 3\text{H}_2(g)$ with $K_{\text{rev}} = \frac{1}{K}$.
2. Multiplying by $\frac{1}{2}$ raises this to the power $\frac{1}{2}$:

$$K' = \left(\frac{1}{K}\right)^{1/2} = \frac{1}{\sqrt{K}}$$

</details>

**Question 2:** A reaction $A_2(g) \rightleftharpoons 2A(g)$ has $K_{\text{eq}} = 1 \times 10^{-10}$ at $500\text{ K}$ and $K_{\text{eq}} = 1 \times 10^{-5}$ at $1000\text{ K}$. Is the reaction exothermic or endothermic?

<details>
<summary>Show Answer & Explanation</summary>

As temperature increases from $500\text{ K}$ to $1000\text{ K}$, $K_{\text{eq}}$ increases from $10^{-10}$ to $10^{-5}$. According to the Van't Hoff relation, an increase in $K_{\text{eq}}$ with increasing temperature means $\Delta H^\circ > 0$, so the reaction is **endothermic**.

</details>

**Question 3:** If a reversible reaction has $\Delta H^\circ = 0$ (neither heat evolution nor absorption), how do its equilibrium constants $K_1$ at $T_1$ and $K_2$ at $T_2$ ($T_1 < T_2$) compare?

<details>
<summary>Show Answer & Explanation</summary>

From the Van't Hoff relation:

$$\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = 0 \implies \frac{K_2}{K_1} = 1$$

Therefore, $K_1 = K_2$ at any temperature; $K_{\text{eq}}$ is independent of temperature when $\Delta H^\circ = 0$.

</details>

