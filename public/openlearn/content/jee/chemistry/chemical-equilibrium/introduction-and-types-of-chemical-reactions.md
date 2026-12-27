## Introduction

Every time you light a cooking stove, watch iron rust in humid air, or open a fizzy bottle of soda, you are witnessing chemical and physical processes governed by how far and in which direction a change can go. In chemistry, some reactions race to completion in one direction, while others stop halfway and settle into a delicate balance where forward and reverse changes happen side by side.

Think of a busy two-way bridge connecting two cities. If cars only ever cross from City A to City B and the return lane is closed, City A eventually empties out. That is like an irreversible reaction. Now imagine both lanes are open, and cars cross from A to B at the exact same rate that other cars return from B to A. The number of cars in each city stays constant even though traffic never stops moving. That balanced two-way flow is the core idea behind **reversible reactions** and **equilibrium**.

**Prerequisites:** You should be comfortable with basic chemical formulas, balancing chemical equations, states of matter such as solid $(s)$, liquid $(l)$, gas $(g)$, and aqueous $(aq)$, and the mole concept (calculating moles from mass and molar mass).

---

## What Is a Chemical Reaction?

A **chemical reaction** is the symbolic representation of any chemical change in terms of reactants and products. Reactants are the starting substances written on the left, and products are the new substances formed, written on the right.

For example, when nitrogen gas reacts with hydrogen gas to form ammonia gas, we represent the chemical change symbolically as:

$$
\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3
$$

Understanding how to classify reactions helps us predict whether a reaction will stay in a single phase, whether it can be reversed, and whether it can ever reach a state of balance.

```mermaid
flowchart TD
    A[Classification of Chemical Reactions] --> B[On the Basis of Physical State]
    A --> C[On the Basis of Direction]
    B --> D[Homogeneous Reactions]
    B --> E[Heterogeneous Reactions]
    C --> F[Reversible Reactions]
    C --> G[Irreversible Reactions]
```

---

## Classification on the Basis of Physical State

Before we write equilibrium expressions later in chemistry, we need to know whether all participating substances share the same physical state (phase) or exist in different phases.

### Homogeneous Reactions

In a **homogeneous reaction**, all reactants and products are in the **same phase** (for example, all gases or all liquids). Because every species is uniformly mixed in a single phase, every molecule can interact freely throughout the container.

$$
\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)
$$

Here, $\text{N}_2$, $\text{H}_2$, and $\text{NH}_3$ are all in the gaseous $(g)$ phase, making this a homogeneous reaction.

### Heterogeneous Reactions

In a **heterogeneous reaction**, the reactants and products are present in **more than one phase**. Typically, solids or liquids coexist with gases or aqueous solutions, and the reaction takes place at the boundary (interface) between phases.

$$
\text{Zn}(s) + \text{CO}_2(g) \rightleftharpoons \text{ZnO}(s) + \text{CO}(g)
$$

Here, $\text{Zn}$ and $\text{ZnO}$ are solids $(s)$ while $\text{CO}_2$ and $\text{CO}$ are gases $(g)$, so more than one phase is present.

---

## Classification on the Basis of Direction

Not all chemical reactions behave the same way once products start forming. Some reactions allow products to turn back into reactants, while others lock in the products permanently under the given conditions.

### Reversible Reactions

A **reversible reaction** is a chemical reaction in which products can be converted back into reactants. It proceeds in **both the forward and backward directions** simultaneously, represented by the double half-arrow ($\rightleftharpoons$).

Key features of reversible reactions:
- **Closed vessel requirement for gases:** If any reactant or product is in the gaseous state, the reaction must be carried out in a **closed vessel** so that gases cannot escape; otherwise, the backward reaction cannot occur.
- **Attainment of equilibrium:** Reversible reactions attain a state of equilibrium where forward and backward rates become equal.
- **Never go to completion:** Reactants are never completely converted into products.
- **Thermal decomposition in a closed vessel:** Generally, thermal decomposition reactions carried out in a closed vessel are reversible in nature.

Common examples of reversible reactions:

$$
\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)
$$

$$
3\text{Fe}(s) + 4\text{H}_2\text{O}(l) \rightleftharpoons \text{Fe}_3\text{O}_4(s) + 4\text{H}_2(g)
$$

$$
\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)
$$

$$
\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g) \quad (\text{in a closed vessel})
$$

### Irreversible Reactions

An **irreversible reaction** is a chemical reaction in which products **cannot** be converted back into reactants. It proceeds in **only one direction (forward)**, represented by a single arrow ($\rightarrow$).

Key features of irreversible reactions:
- **Container flexibility:** Generally carried out in an open container, though they can also occur in a closed container.
- **No equilibrium:** These reactions do **not** attain equilibrium.
- **Complete conversion:** Reactants are completely converted into products (assuming stoichiometric amounts or until the limiting reactant is exhausted).
- **Thermal decomposition in an open vessel:** Generally, thermal decomposition reactions carried out in an open vessel such as the decomposition of $\text{CaCO}_3$ or $\text{PCl}_5$ are irreversible because gaseous products escape into the surroundings.

Common examples of irreversible reactions:

$$
\text{AgNO}_3(aq) + \text{NaCl}(aq) \rightarrow \text{AgCl}(s) + \text{NaNO}_3(aq)
$$

$$
\text{NaCl}(aq) + \text{H}_2\text{SO}_4(aq) \rightarrow \text{NaHSO}_4(aq) + \text{HCl}(aq)
$$

$$
\text{Zn}(s) + \text{H}_2\text{SO}_4(aq) \rightarrow \text{ZnSO}_4(aq) + \text{H}_2(g)\uparrow
$$

$$
2\text{KClO}_3(s) \rightarrow 2\text{KCl}(s) + 3\text{O}_2(g)
$$

$$
\text{CaCO}_3(s) \rightarrow \text{CaO}(s) + \text{CO}_2(g)\uparrow \quad (\text{in an open vessel})
$$

$$
\text{PCl}_5(g) \rightarrow \text{PCl}_3(g) + \text{Cl}_2(g) \quad (\text{in an open vessel})
$$

### Comparison: Reversible vs. Irreversible Reactions

| Property | Reversible Reaction | Irreversible Reaction |
| :--- | :--- | :--- |
| **Direction** | Proceeds in both forward and backward directions ($\rightleftharpoons$) | Proceeds only in the forward direction ($\rightarrow$) |
| **Vessel requirement** | Requires a closed vessel if any reactant or product is gaseous | Generally in an open container, but possible in a closed container too |
| **Equilibrium** | Attains equilibrium | Does not attain equilibrium |
| **Extent of conversion** | Reactants are never completely converted into products | Reactants are completely converted into products |
| **Thermal decomposition** | Reversible when carried out in a closed vessel (e.g., $\text{PCl}_5$) | Irreversible when carried out in an open vessel (e.g., $\text{CaCO}_3$, $\text{PCl}_5$) |

---

## Active Mass

When a chemical reaction takes place, does the *total* amount of a substance in a jar determine how fast it reacts, or is it the *concentration* of molecules packed into a given volume? Intuition tells us it is how crowded the reacting molecules are their concentration. In chemical equilibrium, this effective concentration is called **active mass**.

**Definition:** Active mass is the mass of a substance that affects the rate of a reaction that is, the mass of a substance that takes part actively in a reaction. Active mass depends on the physical state of the substance and is usually represented by enclosing the symbol of the reactant in square brackets, $[ \ ]$.

### Solution State

In a solution, dissolved solute particles move freely throughout the solvent. Therefore, the active mass of a substance in solution is represented by its **molarity ($M$)**, which is the number of moles of solute per litre of solution.

Step-by-step derivation from mass:
1. Number of moles of solute $= \frac{w}{M_w}$, where $w$ is the mass in grams and $M_w$ is the molar mass (molecular weight) in $\text{g mol}^{-1}$.
2. Dividing moles by the volume of solution $V$ in litres gives the molarity:

$$
M = \frac{\text{moles}}{\text{Volume in litres}} = \frac{w}{M_w \times V}
$$

3. If the volume is measured in millilitres, $V(\text{mL})$, then $V = \frac{V(\text{mL})}{1000}$, which gives:

$$
M = \frac{w \times 1000}{M_w \times V(\text{mL})}
$$

### Gaseous State

Just like solutes in a liquid, gas molecules spread uniformly to fill their container. In the gaseous state, the active mass of a substance may be represented either as **molar concentration (molarity)** or as **partial pressure** of the gas.

### Pure Solid and Pure Liquid

Why does adding a bigger chunk of solid calcium carbonate to a closed vessel not change its active mass? Because the molecules inside a pure solid or pure liquid are already packed at a fixed density. Whether you have $10\text{ g}$ or $100\text{ g}$ of pure solid, the number of moles per unit volume remains identical.

Step-by-step derivation:
1. Start with molar concentration: $M = \frac{w}{M_w \times V}$.
2. Recall that density is $d = \frac{w}{V}$. Substituting $\frac{w}{V} = d$ gives:

$$
M = \frac{d}{M_w} = \frac{\text{density of the substance}}{\text{molar mass of the substance}} = \text{constant}
$$

Because both the density $d$ and the molar mass $M_w$ of a pure solid or pure liquid are constant (at a given temperature), the active mass of pure solids, pure liquids, and solvents in large excess is a **constant quantity** there is no change in activity with a change in quantity or volume of the system.

---

## Equilibrium: Physical vs. Chemical

When a reversible process runs long enough in a closed system, it reaches a point where no further macroscopic change is visible.

![Plot of time versus concentration for two species reaching chemical equilibrium](assets/chemical-equilibrium-conc.webp)
*Figure: Concentration versus time for two species in chemical equilibrium, showing concentrations becoming constant once equilibrium is attained.*

**Definition of Equilibrium:** In the state of equilibrium, a system loses its tendency for a change, and all measurable properties associated with the system such as pressure, temperature, colour, density, and composition become **constant** and do not vary without external stimulation.

Based on the nature of the process in which equilibrium is attained, equilibrium is classified into two types:

```mermaid
flowchart TD
    A[Equilibrium] --> B[Physical Equilibrium]
    A --> C[Chemical Equilibrium]
    B --> D[Phase changes and dissolution without chemical change]
    C --> E[Reversible chemical reactions where forward and backward rates are equal]
```

### Physical Equilibrium

If only the **physical state (phase)** of a substance changes in a system and equilibrium is established meaning there is **no chemical change** the equilibrium is called **physical equilibrium**. All physical equilibria are heterogeneous because different phases coexist.

Common types of physical equilibria:
- **Liquid–Vapour equilibrium:** In a closed vessel, vapour above a liquid is in equilibrium with the liquid at a given temperature, e.g., $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$ at the boiling point.
- **Solid–Liquid equilibrium:** Established only at the melting point of the solid, where solid and liquid phases exist simultaneously, e.g., $\text{H}_2\text{O}(s) \rightleftharpoons \text{H}_2\text{O}(l)$ at the melting point.
- **Solid–Vapour equilibrium:** Solids sublime into vapour and vapour condenses back into solid in a closed vessel until vapour intensity becomes constant, e.g., $\text{I}_2(s) \rightleftharpoons \text{I}_2(\text{vapour})$, $\text{Camphor}(s) \rightleftharpoons \text{Camphor}(\text{vapour})$, and $\text{NH}_4\text{Cl}(s) \rightleftharpoons \text{NH}_4\text{Cl}(\text{vapour})$.
- **Solute–Solvent (Saturated solution) equilibrium:** At constant temperature, the rate of dissolution of a solid in a liquid equals the rate of crystallization from the saturated solution, e.g., $\text{NaCl}(s) \rightleftharpoons \text{NaCl}(aq)$ or $\text{NaI}(s) \rightleftharpoons \text{Na}^+(aq) + \text{I}^-(aq)$.
- **Gas–Solvent (Saturated solution) equilibrium:** In a closed container at a definite temperature, the rate of gas molecules entering the solvent equals the rate of gas molecules escaping from the solvent, e.g., dissolved $\text{CO}_2$ in cold drinks or dissolved $\text{O}_2$ in water.

### Chemical Equilibrium

Equilibrium attained in a **reversible chemical reaction** is called **chemical equilibrium**. When the rate of the forward reaction ($r_f$, reactants forming products) becomes equal to the rate of the backward (reverse) reaction ($r_b$, products reforming reactants), the concentrations of reactants and products become constant.

![Plot of species concentrations over time illustrating dynamic equilibrium](assets/dynamic-equilibrium.webp)
*Figure: Dynamic equilibrium where forward and backward reactions proceed at equal rates so concentrations remain constant over time.*

For example:

$$
\text{H}_2(g) + \text{Cl}_2(g) \rightleftharpoons 2\text{HCl}(g)
$$

Key characteristics of chemical equilibrium:
- **Reversible and closed:** Attained only in reversible chemical reactions carried out in a closed system.
- **Dynamic in nature:** At the microscopic level, the reaction has **not** stopped. Both opposing reactions continue at equal rates ($r_f = r_b$), so there is no net change.
- **Constant macroscopic properties:** Temperature, concentration, colour, and density remain constant over time.
- **Approachable from either side:** Whether you start with pure reactants ($\text{H}_2 + \text{I}_2$) or pure product ($2\text{HI}$), the same equilibrium state can be reached.
- **Catalyst effect:** A catalyst does not alter the equilibrium state; it only helps the system attain equilibrium more rapidly.

---

## Worked Examples

### Example 1: Classifying Reactions by Physical State and Direction

Classify each of the following reactions as (i) homogeneous or heterogeneous, and (ii) reversible or irreversible:
1. $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$
2. $\text{CaCO}_3(s) \rightarrow \text{CaO}(s) + \text{CO}_2(g)\uparrow$ (in an open vessel)
3. $\text{Zn}(s) + \text{CO}_2(g) \rightleftharpoons \text{ZnO}(s) + \text{CO}(g)$

**Idea / Strategy:** Check the physical state labels $(s)$, $(l)$, $(g)$, $(aq)$ of every species to distinguish homogeneous (one phase) from heterogeneous (multiple phases). Then look at the arrow and container condition (open vs. closed) to determine direction.

**Step-by-step solution:**
1. **Reaction 1:** All species ($\text{N}_2$, $\text{H}_2$, $\text{NH}_3$) are gases $(g)$, so it is **homogeneous**. The double arrow ($\rightleftharpoons$) indicates it proceeds in both directions (in a closed vessel), so it is **reversible**.
2. **Reaction 2:** $\text{CaCO}_3$ and $\text{CaO}$ are solids $(s)$ while $\text{CO}_2$ is a gas $(g)$, so more than one phase is present it is **heterogeneous**. Because it is carried out in an open vessel, $\text{CO}_2$ escapes and cannot convert back to $\text{CaCO}_3$, making it **irreversible**.
3. **Reaction 3:** Solids ($\text{Zn}$, $\text{ZnO}$) and gases ($\text{CO}_2$, $\text{CO}$) coexist, so it is **heterogeneous**. The double arrow ($\rightleftharpoons$) shows it proceeds in both directions, so it is **reversible**.

---

### Example 2: Calculating Active Mass in the Solution State

Calculate the active mass of $\text{NaOH}$ (molar mass $M_w = 40\text{ g mol}^{-1}$) when $8\text{ g}$ of $\text{NaOH}$ is dissolved in water to make $500\text{ mL}$ of solution.

**Idea / Strategy:** For a substance in the solution state, active mass is equal to its molarity ($M$). Since the volume is given in millilitres, use the formula $M = \frac{w \times 1000}{M_w \times V(\text{mL})}$.

**Step-by-step solution:**
1. Identify the given values:
   - Mass of solute, $w = 8\text{ g}$
   - Molar mass of $\text{NaOH}$, $M_w = 40\text{ g mol}^{-1}$
   - Volume of solution, $V(\text{mL}) = 500\text{ mL}$
2. Substitute into the active mass formula for solutions:

$$
[\text{NaOH}] = M = \frac{w \times 1000}{M_w \times V(\text{mL})} = \frac{8 \times 1000}{40 \times 500}
$$

3. Simplify the expression:

$$
[\text{NaOH}] = \frac{8000}{20000} = 0.4\text{ mol L}^{-1} = 0.4\text{ M}
$$

Thus, the active mass of $\text{NaOH}$ in the solution is $0.4\text{ M}$.

---

### Example 3: Active Mass of Pure Solids vs. Gases and Equilibrium Type

Consider the thermal decomposition of solid calcium carbonate in a **closed** vessel:

$$
\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)
$$

(a) Is this a physical equilibrium or a chemical equilibrium?
(b) If you double the mass of solid $\text{CaCO}_3(s)$ in the closed vessel at constant temperature, what happens to the active mass of $\text{CaCO}_3(s)$?

**Idea / Strategy:** Check whether chemical bonds are broken/formed to distinguish physical vs. chemical equilibrium. For the active mass of a pure solid, use $M = \frac{d}{M_w}$.

**Step-by-step solution:**
1. **(a) Type of equilibrium:** New chemical substances ($\text{CaO}$ and $\text{CO}_2$) are formed from $\text{CaCO}_3$, so a chemical change occurs in a reversible system inside a closed vessel. Therefore, this is a **chemical equilibrium** (specifically, a heterogeneous chemical equilibrium).
2. **(b) Active mass of $\text{CaCO}_3(s)$:** For a pure solid, the active mass is given by:

$$
M = \frac{d}{M_w}
$$

where $d$ is the density of solid $\text{CaCO}_3$ and $M_w$ is its molar mass. Doubling the mass of $\text{CaCO}_3(s)$ doubles its volume in the same ratio, leaving its density $d$ unchanged. Since $d$ and $M_w$ are both constant at a given temperature, the active mass of $\text{CaCO}_3(s)$ **remains constant**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Active mass (Solution, $V$ in L)** | $M = \frac{w}{M_w \times V}$ | Molarity ($\text{mol L}^{-1}$ or $\text{M}$); $w$ in $\text{g}$, $M_w$ in $\text{g mol}^{-1}$, $V$ in $\text{L}$ |
| **Active mass (Solution, $V$ in mL)** | $M = \frac{w \times 1000}{M_w \times V(\text{mL})}$ | Molarity ($\text{mol L}^{-1}$ or $\text{M}$); $V(\text{mL})$ in $\text{mL}$ |
| **Active mass (Gaseous state)** | $M$ or $P_i$ | Molar concentration ($\text{mol L}^{-1}$) or partial pressure ($\text{atm}$, $\text{bar}$, $\text{Pa}$) |
| **Active mass (Pure solid / liquid)** | $M = \frac{d}{M_w} = \text{constant}$ | Ratio of density $d$ to molar mass $M_w$; constant at fixed temperature |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Concept (Right) |
| :--- | :--- |
| **Assuming thermal decomposition of $\text{PCl}_5$ or $\text{CaCO}_3$ is always reversible.** | **Check the vessel:** In a **closed vessel**, gaseous products stay inside and can recombine, making it **reversible**. In an **open vessel**, gases escape, making the reaction **irreversible**. |
| **Thinking equilibrium means the reaction has stopped.** | **Equilibrium is dynamic:** Both forward and backward reactions continue at equal rates ($r_f = r_b$), so there is no *net* macroscopic change. |
| **Changing the active mass of a pure solid or liquid when its mass increases.** | **Pure solids and pure liquids have constant active mass** ($d / M_w = \text{constant}$). Adding more solid $\text{CaCO}_3$ does not change its active mass. |
| **Confusing physical equilibrium with chemical equilibrium for $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$.** | **No new chemical substance forms** during phase changes like evaporation or melting; therefore, $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$ is a **physical equilibrium**, not a chemical equilibrium. |

---

## Quick Check (Try It Yourself)

1. Identify which of the following reactions is **heterogeneous and reversible**:
   (A) $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$
   (B) $3\text{Fe}(s) + 4\text{H}_2\text{O}(l) \rightleftharpoons \text{Fe}_3\text{O}_4(s) + 4\text{H}_2(g)$
   (C) $\text{AgNO}_3(aq) + \text{NaCl}(aq) \rightarrow \text{AgCl}(s) + \text{NaNO}_3(aq)$
   (D) $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$

<details>
<summary>Show Answer & Explanation</summary>

**Correct Answer:** **(B)**

In $3\text{Fe}(s) + 4\text{H}_2\text{O}(l) \rightleftharpoons \text{Fe}_3\text{O}_4(s) + 4\text{H}_2(g)$, reactants and products exist in multiple phases solid $(s)$, liquid $(l)$, and gas $(g)$ making it **heterogeneous**, and the $\rightleftharpoons$ arrow shows it is **reversible**. Options (A) and (D) are homogeneous reversible reactions (all gases), while (C) is an irreversible precipitation reaction.

</details>

2. Calculate the active mass of glucose ($\text{C}_6\text{H}_{12}\text{O}_6$, $M_w = 180\text{ g mol}^{-1}$) in an aqueous solution containing $18\text{ g}$ of glucose in $250\text{ mL}$ of solution.

<details>
<summary>Show Answer & Explanation</summary>

Using the active mass formula for a solution with volume in $\text{mL}$:

$$
M = \frac{w \times 1000}{M_w \times V(\text{mL})} = \frac{18 \times 1000}{180 \times 250} = \frac{18000}{45000} = 0.4\text{ mol L}^{-1}
$$

The active mass of glucose is $0.4\text{ M}$.

</details>

3. Which of the following is an example of **physical equilibrium**?
   (A) $2\text{HI}(g) \rightleftharpoons \text{H}_2(g) + \text{I}_2(g)$
   (B) $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$
   (C) $\text{I}_2(s) \rightleftharpoons \text{I}_2(\text{vapour})$
   (D) $\text{Zn}(s) + \text{CO}_2(g) \rightleftharpoons \text{ZnO}(s) + \text{CO}(g)$

<details>
<summary>Show Answer & Explanation</summary>

**Correct Answer:** **(C)**

In $\text{I}_2(s) \rightleftharpoons \text{I}_2(\text{vapour})$, only the physical state changes (sublimation and condensation) with no chemical change, so it is a **physical equilibrium**. Options (A), (B), and (D) involve chemical changes and are examples of chemical equilibria.

</details>

