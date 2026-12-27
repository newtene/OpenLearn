# Thermodynamics of Chemical Equilibrium

## Introduction

Why do some chemical reactions stop partway through while others go almost to completion, and why does heating a reaction vessel sometimes make more product and other times push the reaction backward? The answer lies in **thermodynamics** specifically, the balance between energy (enthalpy) and disorder (entropy) captured by **Gibbs free energy** ($G$).

Think of a ball rolling down into a valley between two hills. No matter which side of the valley you drop the ball from, it rolls downhill until it settles at the lowest point the minimum potential energy. In a chemical reaction at constant temperature and pressure, **Gibbs free energy** plays the exact same role as height in that valley: a reaction spontaneously moves toward the composition where $G$ is at its minimum, and that lowest point is **chemical equilibrium**.

Before diving in, make sure you are comfortable with:
- Writing the reaction quotient $Q$ and equilibrium constant $K_{\text{eq}}$ ($K_c$ or $K_p$) for a reversible reaction.
- Basic thermodynamic quantities: enthalpy change ($\Delta H^\circ$), entropy change ($\Delta S^\circ$), and Gibbs free energy change ($\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$).
- Natural logarithms ($\ln$) and base-10 logarithms ($\log_{10}$).

---

## Gibbs Free Energy and the Reaction Quotient

Consider a general reversible reaction:

$$
a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}
$$

At any moment during the reaction, the system may not be at equilibrium yet. Its current composition is described by the **reaction quotient** $Q$, while the thermodynamic driving force pushing the reaction forward or backward is the **Gibbs free energy change** $\Delta G$.

If the reactants and products were all in their **standard state**, the free energy change would be $\Delta G^\circ$. Because real reaction mixtures are rarely at standard concentrations or pressures, we adjust $\Delta G^\circ$ by a term that depends on $Q$:

$$
\Delta G = \Delta G^\circ + RT \ln Q
$$

Here:
- $\Delta G$ is the Gibbs free energy change of the reaction under the given (non-standard) conditions.
- $\Delta G^\circ$ is the Gibbs free energy change at the **standard state**.
- $R$ is the universal gas constant ($8.314\text{ J mol}^{-1}\text{ K}^{-1}$ or $2\text{ cal mol}^{-1}\text{ K}^{-1}$).
- $T$ is the absolute temperature in Kelvin ($\text{K}$).
- $Q$ is the reaction quotient.

### What Is the Standard State?

To make $\Delta G^\circ$ and thermodynamic equilibrium constants ($K_c^\circ$, $K_p^\circ$) meaningful and dimensionless, chemists define a fixed reference called the **standard state**:

| Quantity | Standard State Definition |
| :--- | :--- |
| Pressure (for gases) | $P = 1\text{ bar}$ |
| Concentration (for solutions) | $1\text{ M}$ |
| Temperature | Any specified temperature; default is $25^\circ\text{C}$ ($298\text{ K}$) |

When $Q$ is expressed relative to these standard states (for instance, dividing a partial pressure in bar by $1\text{ bar}$, or a molarity in $\text{M}$ by $1\text{ M}$), $Q$ and $K_{\text{eq}}^\circ$ become **dimensionless** quantities, which is required before taking a logarithm ($\ln Q$ or $\ln K_{\text{eq}}$).

---

## Reaching Equilibrium: Relating $\Delta G^\circ$ and $K_{\text{eq}}$

At the bottom of our energy valley the **equilibrium state** the reaction has no net tendency to move forward or backward. Thermodynamically, this means the slope of free energy is zero ($\Delta G = 0$), and the reaction quotient has reached the equilibrium constant ($Q = K_{\text{eq}}$).

Let us substitute these two equilibrium conditions step by step into the Gibbs free energy relation.

### Step 1: Apply the Equilibrium Condition

Start with the general relation:

$$
\Delta G = \Delta G^\circ + RT \ln Q
$$

Substitute $\Delta G = 0$ and $Q = K_{\text{eq}}$:

$$
0 = \Delta G^\circ + RT \ln K_{\text{eq}}
$$

### Step 2: Solve for Standard Gibbs Free Energy

Rearranging gives the fundamental bridge between thermodynamics and equilibrium:

$$
\Delta G^\circ = -RT \ln K_{\text{eq}}
$$

### Step 3: Connect to Enthalpy and Entropy

Recall that at constant temperature $T$, standard Gibbs free energy is related to standard enthalpy ($\Delta H^\circ$) and standard entropy ($\Delta S^\circ$) by $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$. Substituting this into the equation above gives:

$$
\Delta H^\circ - T\Delta S^\circ = -RT \ln K_{\text{eq}}
$$

where:
- $\Delta H^\circ$ is the **enthalpy of reaction** under standard conditions.
- $\Delta S^\circ$ is the **entropy of reaction** under standard conditions.

Notice what $\Delta G^\circ = -RT \ln K_{\text{eq}}$ tells us intuitively:
- If $\Delta G^\circ < 0$, then $\ln K_{\text{eq}} > 0$, meaning $K_{\text{eq}} > 1$ (products are favored at equilibrium).
- If $\Delta G^\circ > 0$, then $\ln K_{\text{eq}} < 0$, meaning $K_{\text{eq}} < 1$ (reactants are favored at equilibrium).
- If $\Delta G^\circ = 0$, then $\ln K_{\text{eq}} = 0$, meaning $K_{\text{eq}} = 1$.

---

## Temperature Dependence of $K_{\text{eq}}$: The Van't Hoff Equation

Unlike concentration or pressure changes which only shift $Q$ while leaving $K_{\text{eq}}$ untouched changing the **temperature** actually changes the numerical value of $K_{\text{eq}}$. We can derive the exact mathematical relationship directly from $\Delta H^\circ - T\Delta S^\circ = -RT \ln K_{\text{eq}}$.

### Step 1: Linear Form of the Van't Hoff Equation

Divide both sides of $\Delta H^\circ - T\Delta S^\circ = -RT \ln K_{\text{eq}}$ by $-RT$:

$$
\ln K_{\text{eq}} = \left(\frac{-\Delta H^\circ}{R}\right)\left(\frac{1}{T}\right) + \frac{\Delta S^\circ}{R}
$$

Look at the structure of this equation it matches the straight-line equation $y = mx + c$, where:
- $y = \ln K_{\text{eq}}$
- $x = \frac{1}{T}$
- Slope $m = \frac{-\Delta H^\circ}{R}$
- Intercept $c = \frac{\Delta S^\circ}{R}$

**Important assumption:** Both $\Delta H^\circ$ and $\Delta S^\circ$ are temperature-dependent quantities in general, but over the given temperature range we assume $\Delta H^\circ$ and $\Delta S^\circ$ remain **constant**.

### Step 2: Two-Temperature Integrated Form

Suppose a reaction has equilibrium constant $K_1$ at absolute temperature $T_1$ and $K_2$ at absolute temperature $T_2$. Writing the linear Van't Hoff equation at both temperatures:

$$
\ln K_2 = \left(\frac{-\Delta H^\circ}{R}\right)\left(\frac{1}{T_2}\right) + \frac{\Delta S^\circ}{R}
$$

$$
\ln K_1 = \left(\frac{-\Delta H^\circ}{R}\right)\left(\frac{1}{T_1}\right) + \frac{\Delta S^\circ}{R}
$$

Subtracting the second equation from the first eliminates the $\frac{\Delta S^\circ}{R}$ term:

$$
\ln K_2 - \ln K_1 = \frac{-\Delta H^\circ}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)
$$

Using $\ln K_2 - \ln K_1 = \ln\left(\frac{K_2}{K_1}\right)$ and factoring out the minus sign:

$$
\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$

### Step 3: Base-10 Logarithm Form

Since $\ln x = 2.303 \log_{10} x$, we can rewrite the two-temperature Van't Hoff equation using common logarithms:

$$
\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$

Equivalently, combining the fractions gives $\frac{1}{T_1} - \frac{1}{T_2} = \frac{T_2 - T_1}{T_1 T_2}$.

---

## Predicting How Temperature Shifts Equilibrium

The Van't Hoff equation explains Le Chatelier's principle for temperature changes mathematically. Suppose we raise the temperature ($T_2 > T_1$), so that $\left(\frac{1}{T_1} - \frac{1}{T_2}\right) > 0$.

### Endothermic Reactions ($\Delta H^\circ > 0$)

When $\Delta H^\circ > 0$ and $T_2 > T_1$, the right-hand side of the Van't Hoff equation is positive, so $\ln(K_2/K_1) > 0$ and $K_2 > K_1$.
- **Slope of $\ln K_{\text{eq}}$ vs. $1/T$:** Negative ($-\Delta H^\circ / R < 0$).
- **When $T$ increases:** $K_{\text{eq}}$ increases, and the reaction shifts in the **forward** direction.
- **When $T$ decreases:** $K_{\text{eq}}$ decreases, and the reaction shifts in the **backward** direction.

![Linear Van't Hoff plot of ln K versus 1/T with a negative slope for an endothermic reaction](assets/vant-hoff-endothermic.webp)
*Figure: Van't Hoff plot for an endothermic reaction showing a negative slope (-ΔH°/R) when ln K is plotted against 1/T.*

### Exothermic Reactions ($\Delta H^\circ < 0$)

When $\Delta H^\circ < 0$ and $T_2 > T_1$, the right-hand side of the Van't Hoff equation is negative, so $\ln(K_2/K_1) < 0$ and $K_2 < K_1$.
- **Slope of $\ln K_{\text{eq}}$ vs. $1/T$:** Positive ($-\Delta H^\circ / R > 0$).
- **When $T$ increases:** $K_{\text{eq}}$ decreases, and the reaction shifts in the **backward** direction.
- **When $T$ decreases:** $K_{\text{eq}}$ increases, and the reaction shifts in the **forward** direction.

![Linear Van't Hoff plot of ln K versus 1/T with a positive slope for an exothermic reaction](assets/vant-hoff-exothermic.webp)
*Figure: Van't Hoff plot for an exothermic reaction showing a positive slope (-ΔH°/R > 0) when ln K is plotted against 1/T.*

### Thermoneutral Reactions ($\Delta H^\circ = 0$)

If a reaction takes place with neither heat evolution nor absorption ($\Delta H^\circ = 0$), then $\ln(K_2/K_1) = 0$, so $K_1 = K_2$ at any temperature $K_{\text{eq}}$ is **independent of temperature**.

```mermaid
flowchart TD
    A["Change in Temperature (T increases: T2 > T1)"] --> B{"Sign of ΔH°?"}
    B -->|"ΔH° > 0 (Endothermic)"| C["K2 > K1: Equilibrium shifts FORWARD"]
    B -->|"ΔH° < 0 (Exothermic)"| D["K2 < K1: Equilibrium shifts BACKWARD"]
    B -->|"ΔH° = 0 (Thermoneutral)"| E["K2 = K1: No shift (K independent of T)"]
```

---

## Progressive Worked Examples

### Example 1: Calculating $K_p^\circ$ from $\Delta H^\circ$ and $\Delta S^\circ$

For the reaction $2\text{NOCl}(g) \rightleftharpoons 2\text{NO}(g) + \text{Cl}_2(g)$, $\Delta H^\circ = 18\text{ kcal}$ and $\Delta S^\circ = 30\text{ cal K}^{-1}$ at $300\text{ K}$. Calculate the standard equilibrium constant $K_p^\circ$ at $300\text{ K}$.

**Idea / Strategy:** Use $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ = -RT \ln K_p^\circ$. Convert all energy terms to the same unit ($\text{kcal}$) before substituting $R \approx 2\text{ cal mol}^{-1}\text{ K}^{-1} = 2 \times 10^{-3}\text{ kcal mol}^{-1}\text{ K}^{-1}$.

**Step 1: Convert $\Delta S^\circ$ and $R$ into $\text{kcal}$.**

$$
\Delta S^\circ = \frac{30}{1000}\text{ kcal K}^{-1} = 0.030\text{ kcal K}^{-1}
$$

$$
R = \frac{2}{1000}\text{ kcal mol}^{-1}\text{ K}^{-1} = 0.002\text{ kcal mol}^{-1}\text{ K}^{-1}
$$

**Step 2: Calculate $\Delta G^\circ$ at $T = 300\text{ K}$.**

$$
\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ = 18 - 300 \times \frac{30}{1000} = 18 - 9 = 9\text{ kcal}
$$

**Step 3: Solve for $\ln K_p^\circ$ and $K_p^\circ$.**

$$
\Delta G^\circ = -RT \ln K_p^\circ
$$

$$
9 = -\left(\frac{2}{1000}\right)(300) \ln K_p^\circ
$$

$$
9 = -0.6 \ln K_p^\circ
$$

$$
\ln K_p^\circ = \frac{9}{-0.6} = -15
$$

$$
K_p^\circ = e^{-15}
$$

---

### Example 2: Temperature Dependence of $\text{N}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}(g)$

For the gas-phase reaction $2\text{NO}(g) \rightleftharpoons \text{N}_2(g) + \text{O}_2(g)$, $\Delta H = -43.5\text{ kcal}$. How does the equilibrium constant $K$ for the reverse reaction $\text{N}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}(g)$ change as temperature $T$ decreases?

**Idea / Strategy:** Reversing a chemical equation flips the sign of $\Delta H$. Once we know whether $\text{N}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}(g)$ is endothermic or exothermic, apply the Van't Hoff equation to see how $K$ responds to a decrease in $T$.

**Step 1: Find $\Delta H$ for the target reaction.**

Reversing $2\text{NO}(g) \rightleftharpoons \text{N}_2(g) + \text{O}_2(g)$ ($\Delta H = -43.5\text{ kcal}$) gives:

$$
\text{N}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}(g), \qquad \Delta H = +43.5\text{ kcal}
$$

Since $\Delta H > 0$, this reaction is **endothermic**.

**Step 2: Apply the Van't Hoff equation when $T$ decreases.**

$$
\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$

If temperature decreases ($T_2 < T_1$), then $\frac{1}{T_2} > \frac{1}{T_1}$, so $\left(\frac{1}{T_1} - \frac{1}{T_2}\right) < 0$. Because $\Delta H^\circ > 0$, the right-hand side is negative:

$$
\ln\left(\frac{K_2}{K_1}\right) < 0 \implies K_2 < K_1
$$

Therefore, **$K$ decreases as $T$ decreases** (and $K$ increases as $T$ increases).

---

### Example 3: Finding $\Delta H^\circ$ Using the Two-Temperature Van't Hoff Equation

The equilibrium constant for the reaction $\text{H}_2(g) + \text{S}(s) \rightleftharpoons \text{H}_2\text{S}(g)$ is $18.5$ at $925\text{ K}$ and $9.25$ at $1000\text{ K}$. Calculate the enthalpy of the reaction ($\Delta H^\circ$) in $\text{J mol}^{-1}$. (Use $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ and $\log_{10} 2 = 0.301$.)

**Idea / Strategy:** We are given $K_1, T_1$ and $K_2, T_2$, and asked for $\Delta H^\circ$ in Joules. Use the $\log_{10}$ form of the two-temperature Van't Hoff equation with $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$.

**Step 1: List the given values.**
- $T_1 = 925\text{ K}$, $K_1 = 18.5$
- $T_2 = 1000\text{ K}$, $K_2 = 9.25$

**Step 2: Substitute into the Van't Hoff equation.**

$$
\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)
$$

$$
\log_{10}\left(\frac{9.25}{18.5}\right) = \frac{\Delta H^\circ}{2.303 \times 8.314}\left(\frac{1000 - 925}{925 \times 1000}\right)
$$

**Step 3: Solve for $\Delta H^\circ$.**

Since $\frac{9.25}{18.5} = \frac{1}{2}$, we have $\log_{10}(0.5) = -\log_{10} 2 = -0.301$:

$$
-0.301 = \frac{\Delta H^\circ \times 75}{2.303 \times 8.314 \times 925 \times 1000}
$$

$$
\Delta H^\circ = \frac{-0.301 \times 2.303 \times 8.314 \times 925 \times 1000}{75} \approx -71080.57\text{ J mol}^{-1}
$$

Notice the negative sign: as $T$ increased from $925\text{ K}$ to $1000\text{ K}$, $K$ dropped from $18.5$ to $9.25$, confirming an **exothermic** reaction.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Gibbs free energy relation | $\Delta G = \Delta G^\circ + RT \ln Q$ | $\Delta G, \Delta G^\circ$ in $\text{J mol}^{-1}$ or $\text{cal mol}^{-1}$; $T$ in $\text{K}$; $Q$ dimensionless |
| Standard equilibrium relation | $\Delta G^\circ = -RT \ln K_{\text{eq}}$ | At equilibrium ($\Delta G = 0$, $Q = K_{\text{eq}}$); $K_{\text{eq}}$ dimensionless |
| Enthalpy–entropy form | $\Delta H^\circ - T\Delta S^\circ = -RT \ln K_{\text{eq}}$ | $\Delta H^\circ$ in $\text{J mol}^{-1}$ (or $\text{cal mol}^{-1}$); $\Delta S^\circ$ in $\text{J K}^{-1}\text{ mol}^{-1}$ (or $\text{cal K}^{-1}\text{ mol}^{-1}$) |
| Linear Van't Hoff equation | $\ln K_{\text{eq}} = \left(\frac{-\Delta H^\circ}{R}\right)\left(\frac{1}{T}\right) + \frac{\Delta S^\circ}{R}$ | Straight line of $\ln K_{\text{eq}}$ vs. $1/T$; slope $= -\Delta H^\circ / R$ |
| Integrated Van't Hoff ($\ln$) | $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ | Assumes $\Delta H^\circ$ and $\Delta S^\circ$ are constant over $[T_1, T_2]$ |
| Integrated Van't Hoff ($\log_{10}$) | $\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ | Uses base-10 logarithm; $T_1, T_2$ in $\text{K}$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| **Mismatching units of $\Delta H^\circ$, $\Delta S^\circ$, and $R$:** Plugging $\Delta H^\circ$ in $\text{kcal}$, $\Delta S^\circ$ in $\text{cal K}^{-1}$, and $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ into the same equation. | Keep all energy units consistent: if $\Delta H^\circ$ is in $\text{kcal}$, divide $\Delta S^\circ$ (in $\text{cal K}^{-1}$) by $1000$ and use $R = 2 \times 10^{-3}\text{ kcal mol}^{-1}\text{ K}^{-1}$ (or convert everything to $\text{J}$ with $R = 8.314$). |
| **Using Celsius instead of Kelvin:** Substituting $T = 25^\circ\text{C}$ directly into $RT$ or $(1/T_1 - 1/T_2)$. | Always convert temperature to absolute Kelvin: $T(\text{K}) = t(^\circ\text{C}) + 273$ (e.g., $25^\circ\text{C} = 298\text{ K}$). |
| **Confusing $\Delta G = 0$ with $\Delta G^\circ = 0$:** Thinking that $\Delta G^\circ$ must be zero at equilibrium. | At equilibrium, $\Delta G = 0$ (the reaction stops changing), whereas $\Delta G^\circ = -RT \ln K_{\text{eq}}$ is zero only when $K_{\text{eq}} = 1$. |
| **Flipping the sign in Van't Hoff:** Writing $\ln(K_2/K_1) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$. | Keep the order matched: $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$. Quick sanity check: for $\Delta H^\circ > 0$ and $T_2 > T_1$, $K_2$ must be larger than $K_1$. |

---

## Quick Check (Try It Yourself)

1. At equilibrium, what are the values of $\Delta G$ and $Q$ in the equation $\Delta G = \Delta G^\circ + RT \ln Q$?

<details>
<summary>Show Answer & Explanation</summary>

At equilibrium, $\Delta G = 0$ and $Q = K_{\text{eq}}$. Substituting these into $\Delta G = \Delta G^\circ + RT \ln Q$ gives:

$$0 = \Delta G^\circ + RT \ln K_{\text{eq}} \implies \Delta G^\circ = -RT \ln K_{\text{eq}}$$

</details>

2. A reversible reaction has $\Delta H^\circ = 0$. If the temperature is raised from $300\text{ K}$ to $600\text{ K}$, how does $K_{\text{eq}}$ change?

<details>
<summary>Show Answer & Explanation</summary>

$K_{\text{eq}}$ remains unchanged ($K_1 = K_2$). From the Van't Hoff equation:

$$\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = 0 \implies \frac{K_2}{K_1} = 1 \implies K_2 = K_1$$

When $\Delta H^\circ = 0$, the equilibrium constant is independent of temperature.

</details>

3. For the reaction $\text{A}_2(g) \rightleftharpoons 2\text{A}(g)$, the equilibrium constants are $1 \times 10^{-10}$ at $500\text{ K}$ and $1 \times 10^{-5}$ at $1000\text{ K}$. Is the reaction endothermic or exothermic?

<details>
<summary>Show Answer & Explanation</summary>

The reaction is **endothermic** ($\Delta H^\circ > 0$). When temperature increases from $T_1 = 500\text{ K}$ to $T_2 = 1000\text{ K}$, the equilibrium constant increases from $1 \times 10^{-10}$ to $1 \times 10^{-5}$ ($K_2 > K_1$). By the Van't Hoff equation, since $\ln(K_2/K_1) > 0$ and $\left(\frac{1}{T_1} - \frac{1}{T_2}\right) > 0$, we must have $\Delta H^\circ > 0$.

</details>

