## Introduction

Why does hydrogen gas mixed with oxygen gas sit unchanged for years at room temperature, yet explode in an instant when a spark or a tiny piece of platinum is introduced? Many thermodynamically favorable reactions are extraordinarily slow on their own because reactant molecules must overcome a steep energy barrier before they can form products.

Think of a chemical reaction like hiking from one valley to another across a mountain range. The height of the mountain pass represents the activation energy barrier. A catalyst does not move the starting valley or the destination valley it simply opens a lower mountain pass (or a tunnel) between them, allowing far more travelers to cross per second.

Before diving into this lesson, you should be comfortable with:
- Basic **collision theory** (effective collisions and threshold energy)
- **Activation energy** ($E_a$) as the minimum excess energy reactant molecules need to react
- The **Arrhenius equation** relating the rate constant $k$ to temperature $T$: $k = A e^{-E_a / RT}$

---

## What Is a Catalyst and Catalysis?

A **catalyst** is a substance that increases the rate of a chemical reaction without itself being consumed at the end of the reaction. The phenomenon of accelerating a reaction using a catalyst is called **catalysis**.

Because a catalyst is regenerated at the end of the reaction cycle, it can be recovered in the same chemical composition and mass once the reaction finishes.

### Example: Thermal Decomposition of Potassium Chlorate

A classic laboratory example is the thermal decomposition of potassium chlorate ($\text{KClO}_3$). On its own, $\text{KClO}_3$ decomposes slowly even when heated. Adding manganese dioxide ($\text{MnO}_2$) dramatically accelerates the release of oxygen gas:

$$
2\text{KClO}_3 + [\text{MnO}_2] \longrightarrow 2\text{KCl} + 3\text{O}_2 + [\text{MnO}_2]
$$

Here, $\text{MnO}_2$ acts as a catalyst and can be recovered with the exact same composition and mass at the end of the reaction.

---

## Inhibitors vs. Autocatalysts

Not every substance added to a reaction speeds it up, and not every catalyst is added from the outside.

### Inhibitor (Negative Catalyst)

When an added substance **reduces** the rate of a reaction, the word "catalyst" should not be used the substance is called an **inhibitor** (or negative catalyst). An inhibitor increases the activation energy barrier, which decreases the fraction of molecules with enough energy to react and therefore slows down the reaction.

### Autocatalyst and Autocatalysis

Catalysts are usually foreign substances added to the reaction mixture. However, sometimes **one of the products formed during the reaction acts as a catalyst** for the same reaction. Such a product is called an **autocatalyst**, and the phenomenon is called **autocatalysis**.

A well-known example occurs in the **permanganate titration of oxalic acid** in acidic medium:

$$
2\text{KMnO}_4 + 3\text{H}_2\text{SO}_4 + 5\text{H}_2\text{C}_2\text{O}_4 \longrightarrow \text{K}_2\text{SO}_4 + 8\text{H}_2\text{O} + 10\text{CO}_2 + \text{MnSO}_4
$$

Initially, the purple color of the permanganate ($\text{KMnO}_4$) solution discharges very slowly. As the reaction proceeds, $\text{MnSO}_4$ is formed as a product. Because $\text{MnSO}_4$ acts as a catalyst for this reaction, the color discharge becomes much faster once some $\text{MnSO}_4$ has accumulated. Thus, $\text{MnSO}_4$ is an autocatalyst.

To keep these three roles clear, compare how each species affects the reaction:

| Term | Origin | Effect on Activation Energy | Effect on Reaction Rate |
| :--- | :--- | :--- | :--- |
| Positive Catalyst | Foreign substance added | Lowers $E_a$ | Increases rate |
| Inhibitor | Foreign substance added | Increases $E_a$ | Decreases rate |
| Autocatalyst | Formed as a product | Lowers $E_a$ | Increases rate after initial lag |

---

## General Characteristics of a Catalyst

Understanding what a catalyst *can* and *cannot* do is essential for avoiding common conceptual traps:

1. **Does not initiate a reaction normally:** A catalyst simply accelerates a reaction that is already thermodynamically possible; it does not normally start a reaction that cannot occur on its own.
2. **A small amount suffices:** Because the catalyst is not consumed, even a very small quantity of catalyst can catalyze a large amount of reactants.
3. **Does not alter the equilibrium position or $K_{\text{eq}}$:** A catalyst speeds up both the forward and reverse reactions equally, so it **does not change the magnitude of the equilibrium constant ($K_{\text{eq}}$)** or the final composition at equilibrium. It only **reduces the time needed to attain equilibrium**.

For example, suppose a reversible reaction without a catalyst reaches $75\%$ completion at equilibrium in $20\text{ minutes}$. If you add a catalyst under the same conditions, the reaction will still reach exactly $75\%$ completion at equilibrium, but the time required to get there will be **less than $20\text{ minutes}$**.

---

## Potential Energy Diagrams: Catalyzed vs. Uncatalyzed Pathways

To see *why* a catalyst speeds up a reaction without changing its thermodynamics, look at the potential energy profile along the reaction coordinate.

![Generic potential energy diagram showing the effect of a catalyst on an exothermic reaction](assets/catalysis-potential-energy-scheme.webp)
*Figure: Potential energy profile illustrating how a catalyst provides a lower-energy pathway without changing the overall enthalpy change.*

![Potential energy diagram comparing catalyzed and uncatalyzed reaction pathways showing lowered activation energy with a catalyst](assets/catalyzed-vs-uncatalyzed-activation-energy.webp)
*Figure: Comparison of uncatalyzed and catalyzed reaction pathways: the catalyst lowers the activation energy barrier while keeping reactant and product energy levels unchanged.*

In any reaction, reactant molecules (with average energy $H_R$) must absorb at least the **activation energy** to reach the transition state (activated complex) before falling down to the product energy level ($H_P$). Recall that:

$$
E_a = \text{Threshold energy} - \text{Actual average energy of reactants}
$$

A catalyst provides an **alternative reaction pathway with a lower energy barrier**:
- $E_a$ = Activation energy in the **absence** of a catalyst
- $E'_a$ = Overall activation energy in the **presence** of a catalyst
- $E_a - E'_a$ = **Lowering of activation energy** by the catalyst

Notice that the initial energy of the reactants ($H_R$) and the final energy of the products ($H_P$) remain completely unchanged. Because the enthalpy change is $\Delta H = H_P - H_R = E_{a,\text{forward}} - E_{a,\text{backward}}$, $\Delta H$ is identical for both the catalyzed and uncatalyzed pathways.

```mermaid
flowchart LR
    A["Reactants (Energy H_R)"] -->|"Uncatalyzed Path: High Barrier E_a"| B["Products (Energy H_P)"]
    A -->|"Catalyzed Path: Lower Barrier E'_a"| B
    B --> C["Lowering = E_a - E'_a"]
    B --> D["Delta H and K_eq Unchanged"]
```

---

## Rate Constant Comparison: Catalyzed vs. Uncatalyzed

Knowing that a catalyst lowers the activation energy from $E_a$ to $E'_a$ allows us to quantify *how many times faster* the reaction becomes at a given temperature $T$.

### Derivation of the Rate Constant Ratio

From the Arrhenius equation, assuming the pre-exponential factor $A$ remains the same, let $k$ be the rate constant without a catalyst and $k_{\text{cat}}$ be the rate constant with a catalyst at temperature $T$:

$$
k = A e^{-E_a / RT}
$$

$$
k_{\text{cat}} = A e^{-E'_a / RT}
$$

Dividing $k_{\text{cat}}$ by $k$ eliminates $A$:

$$
\frac{k_{\text{cat}}}{k} = \frac{A e^{-E'_a / RT}}{A e^{-E_a / RT}} = e^{(E_a - E'_a)/RT}
$$

Since $E_a - E'_a > 0$, the exponent is positive, which guarantees $k_{\text{cat}} > k$. The ratio $\frac{k_{\text{cat}}}{k}$ tells you the exact factor by which the reaction rate increases when the catalyst is added at temperature $T$.

### Equivalent Temperature for Equal Rates

Suppose a catalyzed reaction runs at temperature $T_1$ with activation energy $E'_a$. Can we achieve the **exact same rate constant** *without* a catalyst by raising the temperature to a higher value $T_2$?

Yes. Setting the two rate constants equal:

$$
k_{\text{cat}}(T_1) = k(T_2)
$$

$$
A e^{-E'_a / R T_1} = A e^{-E_a / R T_2}
$$

Canceling $A$ and equating the exponents gives:

$$
\frac{E'_a}{T_1} = \frac{E_a}{T_2}
$$

This simple proportion lets you find the higher temperature $T_2$ needed in the absence of a catalyst to match the catalyzed rate at $T_1$.

---

## Worked Examples

### Example 1: Finding the Rate Constant Ratio at a Given Temperature

At $300\text{ K}$, a catalyst lowers the activation energy of a reaction by $4988.4\text{ J mol}^{-1}$. By what factor does the rate constant increase? (Use $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$.)

**Idea / Strategy:** Use the rate constant ratio formula $\frac{k_{\text{cat}}}{k} = e^{(E_a - E'_a)/RT}$ directly, making sure the energy lowering and $RT$ are in matching units ($\text{J mol}^{-1}$).

**Step 1:** Identify the given values.
- Lowering of activation energy: $E_a - E'_a = 4988.4\text{ J mol}^{-1}$
- Temperature: $T = 300\text{ K}$
- Gas constant: $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$

**Step 2:** Compute $RT$.

$$
RT = 8.314 \times 300 = 2494.2\text{ J mol}^{-1}
$$

**Step 3:** Substitute into the rate constant ratio equation.

$$
\frac{k_{\text{cat}}}{k} = e^{(E_a - E'_a)/RT} = e^{4988.4 / 2494.2} = e^2 \approx 7.39
$$

The rate constant increases by a factor of $e^2$ (approximately $7.39$ times).

---

### Example 2: Equivalent Temperature Without a Catalyst

A catalyzed reaction has an activation energy of $E'_a = 40\text{ kJ mol}^{-1}$ and is carried out at $300\text{ K}$. If the uncatalyzed reaction has an activation energy of $E_a = 60\text{ kJ mol}^{-1}$, at what temperature will the uncatalyzed reaction have the same rate constant?

**Idea / Strategy:** Use the equivalent temperature relation $\frac{E'_a}{T_1} = \frac{E_a}{T_2}$ since $A$ is assumed constant.

**Step 1:** List the known quantities.
- $E'_a = 40\text{ kJ mol}^{-1}$
- $T_1 = 300\text{ K}$
- $E_a = 60\text{ kJ mol}^{-1}$

**Step 2:** Solve for $T_2$.

$$
\frac{40}{300} = \frac{60}{T_2}
$$

$$
T_2 = \frac{60 \times 300}{40} = 450\text{ K}
$$

The uncatalyzed reaction must be heated to $450\text{ K}$ ($177^\circ\text{C}$) to match the rate constant of the catalyzed reaction at $300\text{ K}$.

---

### Example 3: Equilibrium Extent and Reaction Speed

A reversible reaction reaches $75\%$ completion at equilibrium in $20\text{ minutes}$ at $300\text{ K}$ without a catalyst. When a catalyst is added at $300\text{ K}$, it lowers the activation energy by $5.744\text{ kJ mol}^{-1}$. What will be the new percentage completion at equilibrium, and approximately how long will it take to reach equilibrium? (Take $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ and $e^{2.303} = 10$.)

**Idea / Strategy:** A catalyst never alters the equilibrium position, so the percentage completion stays at $75\%$. To find the new time, compute the rate enhancement factor $\frac{k_{\text{cat}}}{k}$ and divide the original time by this factor.

**Step 1:** Determine the equilibrium extent.
Because a catalyst does not alter $K_{\text{eq}}$ or the position of equilibrium, the reaction will still reach $75\%$ completion at equilibrium.

**Step 2:** Calculate the rate enhancement factor.
Convert $E_a - E'_a = 5.744\text{ kJ mol}^{-1} = 5744\text{ J mol}^{-1}$.

$$
\frac{E_a - E'_a}{RT} = \frac{5744}{8.314 \times 300} = \frac{5744}{2494.2} \approx 2.303
$$

$$
\frac{k_{\text{cat}}}{k} = e^{2.303} = 10
$$

**Step 3:** Find the new time to reach equilibrium.
Since the reaction proceeds $10$ times faster, the time needed to reach equilibrium decreases by a factor of $10$:

$$
t_{\text{cat}} = \frac{20\text{ min}}{10} = 2\text{ minutes}
$$

With the catalyst, the reaction still reaches $75\%$ completion, but in about $2\text{ minutes}$ instead of $20\text{ minutes}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Activation Energy Lowering | $\Delta E_a = E_a - E'_a$ | Reduction in barrier height ($\text{J mol}^{-1}$ or $\text{kJ mol}^{-1}$) |
| Rate Constant Ratio (with vs. without catalyst) | $\frac{k_{\text{cat}}}{k} = e^{(E_a - E'_a)/RT}$ | Factor by which rate constant increases at temperature $T$ (dimensionless) |
| Equivalent Temperature for Equal Rates | $\frac{E'_a}{T_1} = \frac{E_a}{T_2}$ | $T_1$ = catalyzed temp ($\text{K}$), $T_2$ = uncatalyzed temp ($\text{K}$) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Calling a substance that slows down a reaction a "catalyst."
   **Right:** A substance that reduces the rate of a reaction by increasing the activation energy is called an **inhibitor** (or negative catalyst), not a catalyst.

2. **Wrong:** Thinking a catalyst increases the yield of products or increases $K_{\text{eq}}$.
   **Right:** A catalyst does not alter the position of equilibrium, $\Delta H$, or $K_{\text{eq}}$. It only reduces the time required to reach equilibrium.

3. **Wrong:** Using Celsius ($^\circ\text{C}$) in $\frac{k_{\text{cat}}}{k} = e^{(E_a - E'_a)/RT}$ or $\frac{E'_a}{T_1} = \frac{E_a}{T_2}$.
   **Right:** Temperature $T$ must always be in **Kelvin ($\text{K}$)**, and $E_a - E'_a$ must be in $\text{J mol}^{-1}$ if $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$.

---

## Quick Check (Try It Yourself)

1. In the titration of oxalic acid with $\text{KMnO}_4$ in acidic medium, why is the discharge of the purple permanganate color slow at first and faster later on?

<details>
<summary>Show Answer & Explanation</summary>

During the reaction, $\text{MnSO}_4$ is formed as a product:

$$
2\text{KMnO}_4 + 3\text{H}_2\text{SO}_4 + 5\text{H}_2\text{C}_2\text{O}_4 \longrightarrow \text{K}_2\text{SO}_4 + 8\text{H}_2\text{O} + 10\text{CO}_2 + \text{MnSO}_4
$$

$\text{MnSO}_4$ acts as an **autocatalyst** for this reaction. Initially no $\text{MnSO}_4$ is present, so the reaction is slow; as $\text{MnSO}_4$ accumulates, it catalyzes the reaction and speeds up the color discharge.

</details>

2. A reversible reaction reaches $60\%$ completion at equilibrium in $30\text{ minutes}$ without a catalyst. If a suitable catalyst is added at the same temperature, what happens to the equilibrium percentage completion and the time to reach equilibrium?

<details>
<summary>Show Answer & Explanation</summary>

The equilibrium percentage completion remains **$60\%$** because a catalyst does not alter the equilibrium position or $K_{\text{eq}}$. However, the time required to reach equilibrium will be **less than $30\text{ minutes}$**.

</details>

3. A catalyzed reaction has $E'_a = 50\text{ kJ mol}^{-1}$ at $400\text{ K}$. If the uncatalyzed reaction has $E_a = 75\text{ kJ mol}^{-1}$, at what temperature $T_2$ will the uncatalyzed reaction have the same rate constant?

<details>
<summary>Show Answer & Explanation</summary>

Using the equivalent temperature relation:

$$
\frac{E'_a}{T_1} = \frac{E_a}{T_2}
$$

$$
\frac{50}{400} = \frac{75}{T_2} \implies T_2 = \frac{75 \times 400}{50} = 600\text{ K}
$$

</details>

