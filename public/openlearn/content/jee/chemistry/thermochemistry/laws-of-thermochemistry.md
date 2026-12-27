# Laws of Thermochemistry: Lavoisier–Laplace and Hess's Law

## Introduction

Have you ever wondered how chemists know the exact heat released when diamond turns into graphite, or when a fuel forms inside a reaction chamber that is too slow, too explosive, or too messy to measure directly in a calorimeter? We cannot always put a reaction inside a laboratory calorimeter and read a thermometer. Instead, thermochemistry gives us two powerful rules the **Lavoisier–Laplace law** and **Hess's law of constant heat summation** that let us calculate unknown enthalpy changes by treating chemical equations like ordinary algebraic equations.

Think of climbing a mountain from a base camp to a summit. Whether you hike straight up a steep trail or take a winding path that stops at an intermediate ridge, your net change in altitude is identical because altitude depends only on your starting and ending positions. And if you hike back down from the summit to the base camp, your altitude change has the exact same magnitude with the opposite sign. Enthalpy ($H$) behaves in the exact same way.

### Prerequisites You Need First

Before applying these two laws, make sure you are comfortable with three foundational ideas from thermodynamics and thermochemistry:

- **Enthalpy as a State Function:** Enthalpy ($H = U + PV$) depends only on the current state of the system (temperature, pressure, physical state), not on how the system got there. At constant pressure, the heat exchanged equals the enthalpy change ($q_p = \Delta H$); at constant volume, the heat exchanged equals the internal energy change ($q_V = \Delta U$ or $\Delta E$).
- **Relating $\Delta H$ and $\Delta U$ (or $\Delta E$) for Gases:** For a chemical reaction at constant temperature $T$ involving gases, the two heat quantities are related by:

$$
\Delta H = \Delta U + (\Delta n_g)RT
$$

where $\Delta n_g$ is the moles of gaseous products minus the moles of gaseous reactants, and $R = 8.314 \times 10^{-3}\text{ kJ mol}^{-1}\text{ K}^{-1}$.
- **Thermochemical Equations:** A balanced chemical equation that explicitly states the physical state (solid, liquid, gas, aqueous) and allotropic form of every reactant and product, along with $\Delta H$. The stoichiometric coefficients always represent the **number of moles** (never molecules) of reactants and products. A negative $\Delta H$ indicates an **exothermic** reaction (heat evolved), while a positive $\Delta H$ indicates an **endothermic** reaction (heat absorbed).

---

## Lavoisier and Laplace Law

Imagine stretching a spring and noting how much energy you put into it. When the spring snaps back to its original length, it releases that same amount of energy. Chemical reactions obey the same symmetry: if breaking a bond absorbs heat, forming that exact same bond under the same conditions must release the exact same amount of heat.

### Statement and Mathematical Meaning

**Lavoisier and Laplace Law:** *The heat absorbed or evolved in a process is equal to the heat evolved or absorbed when the process is reversed.*

Consider the dissociation of one mole of dihydrogen gas into gaseous hydrogen atoms. Breaking the $\text{H–H}$ covalent bond absorbs $104\text{ kcal}$ of heat:

$$
\text{H}_2\text{(g)} \longrightarrow 2\text{H(g)}; \quad \Delta H = +104\text{ kcal}
$$

When two moles of gaseous hydrogen atoms recombine to form one mole of $\text{H}_2\text{(g)}$, the exact same amount of heat is evolved, so the sign of $\Delta H$ flips:

$$
2\text{H(g)} \longrightarrow \text{H}_2\text{(g)}; \quad \Delta H = -104\text{ kcal}
$$

**Key takeaway:** It follows directly from the Lavoisier–Laplace law that **any thermochemical equation may be reversed**, provided you reverse the sign of $\Delta H$ (from $+$ to $-$, or $-$ to $+$) while keeping its magnitude unchanged.

---

## Hess's Law of Constant Heat Summation

Now suppose you want to know the enthalpy change for a reaction that is difficult to carry out cleanly in one step. Because enthalpy is a state function, the total enthalpy change depends only on the initial reactants and final products not on the intermediate steps in between.

![Graphical representation of Hess's law comparing single-step and multi-step enthalpy pathways](assets/hess-law-energy-levels.webp)
*Figure: Graphical representation of Hess's law showing how individual step enthalpy changes sum to the overall enthalpy change.*

![Hess cycle diagram showing direct and indirect reaction pathways with equal total enthalpy change](assets/hess-cycle-diagram.webp)
*Figure: A general Hess cycle illustrating that the enthalpy change from reactants to products is the same via a direct route or an indirect route through intermediates.*

### Statement and Origin

**Hess's Law of Constant Heat Summation:** *The heat change of a process is the same whether the process takes place in one step or in several steps.*

This law has been experimentally verified and is a direct consequence of the **law of conservation of energy**. Because the total heat change is path-independent, **thermochemical equations may be treated like algebraic equations**: you can add them, subtract them, reverse them (using the Lavoisier–Laplace law), or multiply and divide them by numerical constants to cancel out unwanted intermediates and isolate the target reaction.

### Direct vs. Two-Step Path: Carbon to Carbon Dioxide

To see Hess's law in action, look at the combustion of solid carbon to carbon dioxide gas. Carbon can be converted to $\text{CO}_2\text{(g)}$ in a single direct step, or in two steps via carbon monoxide, $\text{CO(g)}$:

```mermaid
flowchart LR
    A["C(s) + O2(g)"] -->|"Direct path: ΔH = -94 kcal"| C["CO2(g)"]
    A -->|"Step 1 (+ 1/2 O2): ΔH1 = -26.4 kcal"| B["CO(g) + 1/2 O2(g)"]
    B -->|"Step 2 (+ 1/2 O2): ΔH2 = -67.6 kcal"| C
```

Let us write out the thermochemical equations for both paths:

### Single-Step Path

$$
\text{C(s)} + \text{O}_2\text{(g)} \longrightarrow \text{CO}_2\text{(g)}; \quad \Delta H = -94\text{ kcal}
$$

### Two-Step Path

$$
\text{C(s)} + \frac{1}{2}\text{O}_2\text{(g)} \longrightarrow \text{CO(g)}; \quad \Delta H_1 = -26.4\text{ kcal}
$$

$$
\text{CO(g)} + \frac{1}{2}\text{O}_2\text{(g)} \longrightarrow \text{CO}_2\text{(g)}; \quad \Delta H_2 = -67.6\text{ kcal}
$$

Adding the two-step equations algebraically cancels $\text{CO(g)}$ on opposite sides and combines the $\frac{1}{2}\text{O}_2\text{(g)}$ terms into $1\text{ O}_2\text{(g)}$:

$$
\Delta H = \Delta H_1 + \Delta H_2 = -26.4 + (-67.6) = -94\text{ kcal}
$$

Both the one-step path and the two-step path give the exact same enthalpy change of $-94\text{ kcal}$.

| Path | Reaction Step(s) | Enthalpy Change |
| :--- | :--- | :--- |
| Direct (1 step) | $\text{C(s)} + \text{O}_2\text{(g)} \longrightarrow \text{CO}_2\text{(g)}$ | $\Delta H = -94\text{ kcal}$ |
| Indirect (Step 1) | $\text{C(s)} + \frac{1}{2}\text{O}_2\text{(g)} \longrightarrow \text{CO(g)}$ | $\Delta H_1 = -26.4\text{ kcal}$ |
| Indirect (Step 2) | $\text{CO(g)} + \frac{1}{2}\text{O}_2\text{(g)} \longrightarrow \text{CO}_2\text{(g)}$ | $\Delta H_2 = -67.6\text{ kcal}$ |
| Sum of Steps 1 and 2 | $\text{C(s)} + \text{O}_2\text{(g)} \longrightarrow \text{CO}_2\text{(g)}$ | $\Delta H_1 + \Delta H_2 = -94\text{ kcal}$ |

---

## Progressive Worked Examples

### Example 1: Hydrogenation of Acetylene to Ethylene at Constant Volume

**Problem:** Calculate the heat of reaction for the hydrogenation of acetylene to ethylene at constant volume at $25^\circ\text{C}$ from the following data:
1. Enthalpy of formation of water $= -285.8\text{ kJ mol}^{-1}$
2. Enthalpy of combustion of acetylene $= -1299.6\text{ kJ mol}^{-1}$
3. Enthalpy of combustion of ethylene $= -1410.8\text{ kJ mol}^{-1}$

**Idea / Strategy:** First write out the balanced thermochemical equations for all three given processes and for the target hydrogenation reaction $\text{C}_2\text{H}_2\text{(g)} + \text{H}_2\text{(g)} \longrightarrow \text{C}_2\text{H}_4\text{(g)}$. Use Hess's law to combine the given equations algebraically to find $\Delta H$, and then convert $\Delta H$ (constant pressure) to $\Delta E$ (constant volume) using $\Delta H = \Delta E + (\Delta n_g)RT$.

**Step 1: Write the given thermochemical equations.**

Equation (i):

$$
\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \longrightarrow \text{H}_2\text{O(l)}; \quad \Delta H_1 = -285.8\text{ kJ mol}^{-1}
$$

Equation (ii):

$$
\text{C}_2\text{H}_2\text{(g)} + \frac{5}{2}\text{O}_2\text{(g)} \longrightarrow 2\text{CO}_2\text{(g)} + \text{H}_2\text{O(l)}; \quad \Delta H_2 = -1299.6\text{ kJ mol}^{-1}
$$

Equation (iii):

$$
\text{C}_2\text{H}_4\text{(g)} + 3\text{O}_2\text{(g)} \longrightarrow 2\text{CO}_2\text{(g)} + 2\text{H}_2\text{O(l)}; \quad \Delta H_3 = -1410.8\text{ kJ mol}^{-1}
$$

**Step 2: Combine equations to obtain the target reaction.**

We want $\text{C}_2\text{H}_2\text{(g)}$ and $\text{H}_2\text{(g)}$ on the reactant side and $\text{C}_2\text{H}_4\text{(g)}$ on the product side. Therefore, take $\text{Equation (ii)} + \text{Equation (i)} - \text{Equation (iii)}$:

$$
\text{C}_2\text{H}_2\text{(g)} + \text{H}_2\text{(g)} \longrightarrow \text{C}_2\text{H}_4\text{(g)}
$$

Applying the same algebraic combination to the enthalpies:

$$
\Delta H = \Delta H_2 + \Delta H_1 - \Delta H_3 = -1299.6 + (-285.8) - (-1410.8)
$$

$$
\Delta H = -1585.4 + 1410.8 = -174.6\text{ kJ mol}^{-1}
$$

**Step 3: Convert $\Delta H$ to heat at constant volume ($\Delta E$).**

For the target reaction $\text{C}_2\text{H}_2\text{(g)} + \text{H}_2\text{(g)} \longrightarrow \text{C}_2\text{H}_4\text{(g)}$, all species are gases, so:

$$
\Delta n_g = 1 - (1 + 1) = -1
$$

At $T = 25^\circ\text{C} = 298\text{ K}$ and $R = 8.314 \times 10^{-3}\text{ kJ mol}^{-1}\text{ K}^{-1}$:

$$
\Delta E = \Delta H - (\Delta n_g)RT = -174.6 - (-1)(8.314 \times 10^{-3})(298)
$$

$$
\Delta E = -174.6 + 2.48 = -172.12\text{ kJ mol}^{-1}
$$

---

### Example 2: Combining Iron, Iron Oxide, and Water Equations

**Problem:** Calculate $\Delta H^\circ$ for the reaction:

$$
\text{FeO(s)} + 2\text{H}^+\text{(aq)} \longrightarrow \text{H}_2\text{O(l)} + \text{Fe}^{2+}\text{(aq)}
$$

Given that:
1. $2\text{Fe(s)} + \frac{3}{2}\text{O}_2\text{(g)} \longrightarrow \text{Fe}_2\text{O}_3\text{(s)}; \quad \Delta H^\circ_1 = -822.2\text{ kJ mol}^{-1}$
2. $2\text{FeO(s)} + \frac{1}{2}\text{O}_2\text{(g)} \longrightarrow \text{Fe}_2\text{O}_3\text{(s)}; \quad \Delta H^\circ_2 = -284.2\text{ kJ mol}^{-1}$
3. $\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \longrightarrow \text{H}_2\text{O(l)}; \quad \Delta H^\circ_3 = -286.0\text{ kJ mol}^{-1}$
4. $\text{Fe(s)} + 2\text{H}^+\text{(aq)} \longrightarrow \text{Fe}^{2+}\text{(aq)} + \text{H}_2\text{(g)}; \quad \Delta H^\circ_4 = -284.1\text{ kJ mol}^{-1}$

**Idea / Strategy:** Match each unique species in the target equation to the given equations $\text{H}_2\text{O(l)}$ appears only in (3), $2\text{H}^+\text{(aq)}$ and $\text{Fe}^{2+}\text{(aq)}$ appear only in (4), and $\text{FeO(s)}$ appears only in (2). Scale and reverse equations (1) and (2) by $\frac{1}{2}$ so that $\text{Fe(s)}$, $\text{O}_2\text{(g)}$, $\text{Fe}_2\text{O}_3\text{(s)}$, and $\text{H}_2\text{(g)}$ all cancel cleanly.

**Step 1: Determine the required linear combination.**

- Keep **Eq. (3)** as written to get $1\text{ mol}$ of $\text{H}_2\text{O(l)}$ on the product side.
- Keep **Eq. (4)** as written to get $2\text{H}^+\text{(aq)}$ on the reactant side and $\text{Fe}^{2+}\text{(aq)}$ on the product side (note that $\text{H}_2\text{(g)}$ cancels with Eq. (3)).
- Add **$\frac{1}{2} \times$ Eq. (2)** to place $1\text{ mol}$ of $\text{FeO(s)}$ on the reactant side.
- Subtract **$\frac{1}{2} \times$ Eq. (1)** to cancel $\text{Fe(s)}$ from Eq. (4) and $\frac{1}{2}\text{Fe}_2\text{O}_3\text{(s)}$ from $\frac{1}{2}\text{Eq. (2)}$.

**Step 2: Verify the cancellation.**

$$
\text{Eq. (3)} + \text{Eq. (4)} - \frac{1}{2}\text{Eq. (1)} + \frac{1}{2}\text{Eq. (2)}
$$

On the $\text{O}_2\text{(g)}$ balance: $\frac{1}{2} + \frac{1}{4} - \frac{3}{4} = 0$. All intermediates ($\text{H}_2$, $\text{Fe}$, $\text{Fe}_2\text{O}_3$, and $\text{O}_2$) cancel out, leaving:

$$
\text{FeO(s)} + 2\text{H}^+\text{(aq)} \longrightarrow \text{H}_2\text{O(l)} + \text{Fe}^{2+}\text{(aq)}
$$

**Step 3: Compute $\Delta H^\circ_{\text{required}}$.**

$$
\Delta H^\circ_{\text{required}} = (-286.0) + (-284.1) - \frac{1}{2}(-822.2) + \frac{1}{2}(-284.2)
$$

$$
\Delta H^\circ_{\text{required}} = -286.0 - 284.1 + 411.1 - 142.1 = -301.1\text{ kJ mol}^{-1}
$$

---

### Example 3: Determining $\Delta_f H^\circ(\text{B}_2\text{H}_6)$ at $298\text{ K}$ from Combustion Data

**Problem:** From the following data, determine $\Delta_f H^\circ(\text{B}_2\text{H}_6)$ at $298\text{ K}$:
1. $\text{B}_2\text{H}_6\text{(g)} + 3\text{O}_2\text{(g)} \longrightarrow \text{B}_2\text{O}_3\text{(s)} + 3\text{H}_2\text{O(g)}; \quad \Delta H^\circ_1 = -1941\text{ kJ mol}^{-1}$
2. $2\text{B(s)} + \frac{3}{2}\text{O}_2\text{(g)} \longrightarrow \text{B}_2\text{O}_3\text{(s)}; \quad \Delta H^\circ_2 = -2368\text{ kJ mol}^{-1}$
3. $\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \longrightarrow \text{H}_2\text{O(g)}; \quad \Delta H^\circ_3 = -241.8\text{ kJ mol}^{-1}$

**Idea / Strategy:** Notice that equations (2) and (3) directly give the standard enthalpies of formation of $\text{B}_2\text{O}_3\text{(s)}$ and $\text{H}_2\text{O(g)}$ from their elements in their reference states, while $\Delta_f H^\circ(\text{O}_2, \text{g}) = 0$. You can either combine the equations algebraically ($\text{Eq. (2)} + 3 \times \text{Eq. (3)} - \text{Eq. (1)}$) or apply the Hess's-law relation $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$ to equation (1).

**Step 1: Set up the enthalpy relation for Equation (1).**

Using $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$ for $\text{B}_2\text{H}_6\text{(g)} + 3\text{O}_2\text{(g)} \longrightarrow \text{B}_2\text{O}_3\text{(s)} + 3\text{H}_2\text{O(g)}$:

$$
-1941 = \left[\Delta_f H^\circ(\text{B}_2\text{O}_3, \text{s}) + 3\,\Delta_f H^\circ(\text{H}_2\text{O}, \text{g})\right] - \left[\Delta_f H^\circ(\text{B}_2\text{H}_6, \text{g}) + 3\,\Delta_f H^\circ(\text{O}_2, \text{g})\right]
$$

**Step 2: Substitute the known values (with $\Delta_f H^\circ(\text{O}_2, \text{g}) = 0$).**

$$
-1941 = \left[(-2368) + 3(-241.8)\right] - \left[\Delta_f H^\circ(\text{B}_2\text{H}_6, \text{g}) + 3 \times 0\right]
$$

$$
-1941 = (-2368 - 725.4) - \Delta_f H^\circ(\text{B}_2\text{H}_6, \text{g})
$$

$$
-1941 = -3093.4 - \Delta_f H^\circ(\text{B}_2\text{H}_6, \text{g})
$$

**Step 3: Solve for $\Delta_f H^\circ(\text{B}_2\text{H}_6, \text{g})$.**

$$
\Delta_f H^\circ(\text{B}_2\text{H}_6, \text{g}) = -3093.4 + 1941 = -1152.4\text{ kJ mol}^{-1}
$$

*(Check via direct Hess's law combination: $\text{Eq. (2)} + 3 \times \text{Eq. (3)} - \text{Eq. (1)}$ gives $2\text{B(s)} + 3\text{H}_2\text{(g)} \longrightarrow \text{B}_2\text{H}_6\text{(g)}$ with $\Delta H^\circ = -2368 + 3(-241.8) - (-1941) = -1152.4\text{ kJ mol}^{-1}$.)*

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Reversed equation (Lavoisier–Laplace) | $\Delta H_{\text{reverse}} = -\Delta H_{\text{forward}}$ | Reversing a reaction flips the sign of $\Delta H$ ($\text{kJ}$ or $\text{kcal}$) |
| Hess's law (multi-step sum) | $\Delta H_{\text{overall}} = \Delta H_1 + \Delta H_2 + \dots$ | Net enthalpy change is independent of path ($\text{kJ mol}^{-1}$ or $\text{kcal}$) |
| Scaled equation | $\Delta H_{\text{scaled}} = c\,\Delta H$ | Multiplying a balanced equation by $c$ scales $\Delta H$ by $c$ |
| Enthalpy vs. internal energy | $\Delta H = \Delta U + (\Delta n_g)RT$ | Relates $q_p = \Delta H$ and $q_V = \Delta U$ for gases ($\text{kJ mol}^{-1}$; $R = 8.314 \times 10^{-3}\text{ kJ mol}^{-1}\text{ K}^{-1}$) |
| Reaction enthalpy from formation | $\Delta_r H^\circ = \sum \Delta_f H^\circ_{\text{products}} - \sum \Delta_f H^\circ_{\text{reactants}}$ | Standard enthalpy of reaction from $\Delta_f H^\circ$ values ($\Delta_f H^\circ = 0$ for elements in reference state) |

---

## Common Mistakes and JEE Traps

- **Trap 1: Forgetting to scale $\Delta H$ when multiplying or dividing an equation.**
  - *Wrong:* Doubling a reaction $\text{A} \to \text{B}$ and leaving $\Delta H$ unchanged.
  - *Right:* If you multiply a thermochemical equation by $\frac{1}{2}$ (as in Example 2) or by $3$ (as in Example 3), you must multiply its $\Delta H$ by the exact same factor.

- **Trap 2: Ignoring physical states when cancelling species.**
  - *Wrong:* Cancelling $\text{H}_2\text{O(l)}$ in one equation against $\text{H}_2\text{O(g)}$ in another.
  - *Right:* Enthalpy depends strongly on physical state (for water, $\text{H}_2\text{O(l)}$ vs. $\text{H}_2\text{O(g)}$ differ by the enthalpy of vaporisation). Only identical species in the **same physical state and allotropic form** can cancel.

- **Trap 3: Reporting $\Delta H$ when the question asks for heat at constant volume ($\Delta U$ or $\Delta E$).**
  - *Wrong:* Stopping at $\Delta H = -174.6\text{ kJ mol}^{-1}$ in Example 1.
  - *Right:* "Heat of reaction at constant volume" means $q_V = \Delta E$ (or $\Delta U$). Always check $\Delta n_g$ and apply $\Delta E = \Delta H - (\Delta n_g)RT$.

- **Trap 4: Using the wrong sign for $\Delta n_g$ or mismatched units for $R$.**
  - *Wrong:* Substituting $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ directly into an equation where $\Delta H$ is in $\text{kJ mol}^{-1}$.
  - *Right:* Convert $R$ to $8.314 \times 10^{-3}\text{ kJ mol}^{-1}\text{ K}^{-1}$ so both $\Delta H$ and $(\Delta n_g)RT$ are in $\text{kJ mol}^{-1}$.

---

## Quick Check (Try It Yourself)

1. Given $\text{H}_2\text{(g)} \longrightarrow 2\text{H(g)}$ with $\Delta H = +104\text{ kcal}$, what is $\Delta H$ for $4\text{H(g)} \longrightarrow 2\text{H}_2\text{(g)}$?

<details>
<summary>Show Answer & Explanation</summary>

By the Lavoisier–Laplace law, reversing $\text{H}_2\text{(g)} \longrightarrow 2\text{H(g)}$ gives $2\text{H(g)} \longrightarrow \text{H}_2\text{(g)}$ with $\Delta H = -104\text{ kcal}$. Multiplying the reversed equation by $2$ gives:

$$4\text{H(g)} \longrightarrow 2\text{H}_2\text{(g)}; \quad \Delta H = 2 \times (-104\text{ kcal}) = -208\text{ kcal}$$

</details>

2. Carbon burns to $\text{CO(g)}$ with $\Delta H_1 = -26.4\text{ kcal}$ and $\text{CO(g)}$ burns to $\text{CO}_2\text{(g)}$ with $\Delta H_2 = -67.6\text{ kcal}$. If $2\text{ mol}$ of $\text{C(s)}$ is burned completely to $\text{CO}_2\text{(g)}$, what is the total enthalpy change?

<details>
<summary>Show Answer & Explanation</summary>

By Hess's law, for $1\text{ mol}$ of $\text{C(s)}$ forming $\text{CO}_2\text{(g)}$:

$$\Delta H = \Delta H_1 + \Delta H_2 = -26.4 + (-67.6) = -94\text{ kcal mol}^{-1}$$

For $2\text{ mol}$ of $\text{C(s)}$, multiply by $2$:

$$\Delta H_{\text{total}} = 2 \times (-94\text{ kcal}) = -188\text{ kcal}$$

</details>

3. For a reaction at $298\text{ K}$ where $\Delta H = -100.0\text{ kJ mol}^{-1}$ and $\Delta n_g = +2$, is $\Delta E$ greater than or less than $\Delta H$? Calculate $\Delta E$ using $R = 8.314 \times 10^{-3}\text{ kJ mol}^{-1}\text{ K}^{-1}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\Delta n_g = +2 > 0$, $(\Delta n_g)RT$ is positive, so $\Delta E = \Delta H - (\Delta n_g)RT$ is more negative (less) than $\Delta H$:

$$\Delta E = -100.0 - (2)(8.314 \times 10^{-3})(298) = -100.0 - 4.955 = -104.96\text{ kJ mol}^{-1}$$

</details>

