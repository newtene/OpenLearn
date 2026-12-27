# Colligative Properties and Relative Lowering of Vapour Pressure

## Introduction

Have you ever wondered why adding a pinch of salt to a pot of water changes how it behaves when heated, or why sugar syrup evaporates more slowly than pure water? At the molecular level, dissolving a non-volatile substance (one that does not evaporate on its own, like sugar or salt) into a liquid changes the physical properties of that liquid in predictable ways.

What makes this especially remarkable is that, for dilute solutions, nature does not care *what* the solute is whether it is glucose, urea, or sucrose it only cares *how many* solute particles are present relative to the total number of particles in the solution. These particle-counting properties are called **colligative properties**.

Before diving in, you should be comfortable with two prerequisite ideas:
- **Mole ($n$):** $n = \frac{w}{m}$, where $w$ is the mass of a substance and $m$ is its molar mass.
- **Mole fraction ($\chi$):** For a two-component solution of solute $A$ and solvent $B$, $\chi_A = \frac{n_A}{n_A + n_B}$ and $\chi_B = \frac{n_B}{n_A + n_B}$, with $\chi_A + \chi_B = 1$.

---

## What Are Colligative Properties?

When you dissolve a solute in a solvent, some physical properties of the resulting solution depend on the chemical identity of the solute (like colour or taste), while others depend purely on the **count** of solute particles.

**Definition:** Properties of a solution that depend on the **number of solute particles**, irrespective of their nature, relative to the **total number of particles** present in the solution are called **colligative properties**.

There are **four** colligative properties of a solution:
1. **Relative lowering of vapour pressure**
2. **Elevation in boiling point**
3. **Depression in freezing point**
4. **Osmotic pressure**

```mermaid
flowchart TD
    A["Colligative Properties<br>(Depend on number of solute particles<br>relative to total particles)"] --> B["1. Relative Lowering of Vapour Pressure"]
    A --> C["2. Elevation in Boiling Point"]
    A --> D["3. Depression in Freezing Point"]
    A --> E["4. Osmotic Pressure"]
```

In this lesson, we focus on the first and most foundational of these four properties: **relative lowering of vapour pressure**.

---

## Mechanism of Vapour Pressure Lowering

### Evaporation, Condensation, and Vapour Pressure

Imagine a pure volatile liquid (such as water or benzene) placed in a closed container at constant temperature. Two opposing processes occur simultaneously:
- **Evaporation:** Molecules at the surface break away into the gas phase at a constant rate.
- **Condensation:** Gas-phase molecules bounce around, hit the liquid surface, and get trapped back into the liquid.

Initially, evaporation dominates, so more molecules enter the vapour phase. As the vapour becomes more crowded, the rate of condensation increases until it exactly balances the rate of evaporation. At this **dynamic equilibrium**, the pressure exerted by the vapour molecules above the liquid is called the **vapour pressure of the pure solvent** ($P^0$).

### What Changes When a Non-Volatile Solute Is Added?

Now suppose we dissolve a **non-volatile solid solute** $A$ (such as sucrose or urea) into the pure volatile solvent $B$. Because the solute is non-volatile, it contributes zero vapour of its own ($P_A^0 = 0$). However, its presence in the solution reduces the **escaping tendency of the solvent molecules**.

With fewer solvent molecules able to escape into the vapour phase, the equilibrium vapour pressure of the solution ($P_S$) is **always lower** than the vapour pressure of the pure solvent ($P^0$) at the same temperature:

$$
P_S < P^0
$$

The difference between the pure solvent's vapour pressure and the solution's vapour pressure is called the **lowering of vapour pressure** ($\Delta P$):

$$
\Delta P = P^0 - P_S
$$

---

## Relative Lowering of Vapour Pressure (RLVP)

Why is the *relative* lowering of vapour pressure ($\frac{P^0 - P_S}{P^0}$) a colligative property, whereas the absolute lowering ($P^0 - P_S$) depends on $P^0$ (which varies with the solvent and temperature)? Let us derive the exact relationship step by step from Raoult's law.

### Step-by-Step Derivation from Raoult's Law

Let $A$ be the non-volatile solid solute ($n_A$ moles, molar mass $m_A$, mass $w_A$) and $B$ be the volatile liquid solvent ($n_B$ moles, molar mass $m_B$, mass $w_B$).

According to Raoult's law, the total vapour pressure of the solution $P_S$ is the sum of the partial vapour pressures of its components:

$$
P_S = \chi_A P_A^0 + \chi_B P_B^0
$$

Since solute $A$ is non-volatile, its pure vapour pressure is zero ($P_A^0 = 0$). Letting $P_B^0 = P^0$ represent the vapour pressure of the pure solvent, the equation simplifies to:

$$
P_S = \chi_B P^0 = \left(\frac{n_B}{n_A + n_B}\right) P^0
$$

This shows that the vapour pressure of the solution is directly proportional to the mole fraction of the solvent:

$$
P_S \propto \frac{n_B}{n_A + n_B}
$$

To express this in terms of the solute's mole fraction $\chi_A$, substitute $\chi_B = 1 - \chi_A$:

$$
P_S = (1 - \chi_A) P^0 = P^0 - \chi_A P^0
$$

Rearranging to isolate $\chi_A$ gives the **Relative Lowering of Vapour Pressure (RLVP)** equation:

$$
\frac{P^0 - P_S}{P^0} = \frac{\Delta P}{P^0} = \chi_A = \frac{n_A}{n_A + n_B}
$$

Notice that $\frac{P^0 - P_S}{P^0}$ equals $\frac{n_A}{n_A + n_B}$, which depends strictly on the number of solute particles relative to the total number of particles in solution confirming that **RLVP is a colligative property**.

### Exact Rearrangement vs. Dilute Solution Approximation

Sometimes we want a direct ratio of $n_A$ to $n_B$ (for example, to find the molar mass of an unknown solute). We can rearrange the exact RLVP equation without making any approximation:

$$
\frac{P^0}{P^0 - P_S} = \frac{n_A + n_B}{n_A} = 1 + \frac{n_B}{n_A}
$$

Subtracting $1$ from both sides:

$$
\frac{P^0}{P^0 - P_S} - 1 = \frac{n_B}{n_A} \implies \frac{P_S}{P^0 - P_S} = \frac{n_B}{n_A}
$$

Taking the reciprocal gives the **exact** mass-based relation:

$$
\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B} = \frac{w_A m_B}{m_A w_B}
$$

Notice the denominator on the left is $P_S$, not $P^0$.

For a **very dilute solution**, the number of solute moles is negligible compared to the solvent moles ($n_A \ll n_B$), so $n_A + n_B \approx n_B$ (and $P_S \approx P^0$). Under this **dilute solution approximation**, the RLVP equation becomes:

$$
\frac{P^0 - P_S}{P^0} = \frac{n_A}{n_B} = \frac{w_A}{m_A} \times \frac{m_B}{w_B} = \frac{w_A m_B}{m_A w_B}
$$

---

## Progressive Worked Examples

### Example 1: Vapour Pressure Lowering of an Aqueous Sucrose Solution

Calculate the vapour pressure lowering caused by addition of $50\text{ g}$ of sucrose ($\text{molecular mass} = 342$) to $500\text{ g}$ of water if the vapour pressure of pure water at $25^\circ\text{C}$ is $23.8\text{ mm Hg}$.

**Idea / Strategy:** Use the exact RLVP equation $\Delta P = \frac{n_A}{n_A + n_B} P^0$ by first finding the moles of sucrose ($n_A$) and water ($n_B$).

**Step 1: Calculate the number of moles of solute (sucrose, $n_A$) and solvent (water, $n_B$).**
- Molar mass of sucrose, $m_A = 342\text{ g/mol}$
- Molar mass of water, $m_B = 18\text{ g/mol}$

$$
n_A = \frac{50}{342} \approx 0.146\text{ mol}
$$

$$
n_B = \frac{500}{18} \approx 27.78\text{ mol}
$$

**Step 2: Apply Raoult's law for RLVP.**
We are given $P^0 = 23.8\text{ mm Hg}$. Using $\frac{P^0 - P_S}{P^0} = \frac{n_A}{n_A + n_B}$:

$$
\Delta P = \frac{n_A}{n_A + n_B} \times P^0 = \frac{0.146}{0.146 + 27.78} \times 23.8
$$

$$
\Delta P = \frac{0.146}{27.926} \times 23.8 \approx 0.124\text{ mm Hg}
$$

**Answer:** The vapour pressure lowering is $0.124\text{ mm Hg}$.

### Example 2: Finding Molar Mass Using the Exact RLVP Form

The vapour pressure of pure benzene ($\text{C}_6\text{H}_6$, molar mass $= 78\text{ g/mol}$) at $90^\circ\text{C}$ is $1020\text{ torr}$. A solution of $5\text{ g}$ of a non-volatile solute in $58.5\text{ g}$ of benzene has a vapour pressure of $990\text{ torr}$. What is the molecular weight of the solute?

**Idea / Strategy:** Because the exact vapour pressures $P^0$ and $P_S$ are given, use the exact relation $\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B}$ to avoid approximation error.

**Step 1: Calculate the moles of solvent (benzene, $n_B$).**

$$
n_B = \frac{w_B}{m_B} = \frac{58.5}{78} = 0.75\text{ mol}
$$

**Step 2: Substitute into the exact RLVP ratio.**
Here $P^0 = 1020\text{ torr}$ and $P_S = 990\text{ torr}$, so $P^0 - P_S = 30\text{ torr}$.

$$
\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B} \implies \frac{30}{990} = \frac{n_A}{0.75}
$$

$$
\frac{1}{33} = \frac{n_A}{0.75} \implies n_A = \frac{0.75}{33} = \frac{1}{44}\text{ mol}
$$

**Step 3: Solve for the solute's molar mass ($m_A$).**

$$
m_A = \frac{w_A}{n_A} = \frac{5}{1/44} = 220\text{ g/mol}
$$

**Answer:** The molecular weight of the solute is $220\text{ g/mol}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Vapour pressure of solution | $P_S = \chi_B P^0 = \frac{n_B}{n_A + n_B} P^0$ | $P^0$: pure solvent VP; $\chi_B$: solvent mole fraction |
| Lowering of vapour pressure | $\Delta P = P^0 - P_S$ | Pressure units (e.g., $\text{mm Hg}$, $\text{torr}$, $\text{atm}$) |
| Relative lowering of vapour pressure (exact) | $\frac{P^0 - P_S}{P^0} = \chi_A = \frac{n_A}{n_A + n_B}$ | Dimensionless; equals solute mole fraction $\chi_A$ |
| Exact mole-ratio form | $\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B} = \frac{w_A m_B}{m_A w_B}$ | Dimensionless; exact for all ideal solutions |
| Dilute solution approximation | $\frac{P^0 - P_S}{P^0} \approx \frac{n_A}{n_B} = \frac{w_A m_B}{m_A w_B}$ | Valid only when $n_A \ll n_B$ |

---

## Common Mistakes and JEE Traps

| Wrong Assumption / Trap | Correct Approach |
| :--- | :--- |
| **Confusing $\Delta P$ with RLVP:** Thinking $P^0 - P_S$ itself is the colligative property. | $P^0 - P_S$ depends on $P^0$ (which changes with solvent and temperature). Only the **relative** lowering $\frac{P^0 - P_S}{P^0} = \chi_A$ is a colligative property. |
| **Using $P^0$ instead of $P_S$ in the exact $\frac{n_A}{n_B}$ formula:** Writing $\frac{P^0 - P_S}{P^0} = \frac{n_A}{n_B}$ for non-dilute solutions. | The exact relation is $\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B}$. Using $P^0$ in the denominator is only an approximation when $n_A \ll n_B$. |
| **Swapping $\chi_A$ and $\chi_B$:** Setting $P_S = \chi_A P^0$ or $\text{RLVP} = \chi_B$. | Since solute $A$ is non-volatile, the solution's vapour comes only from solvent $B$, so $P_S = \chi_B P^0$ and $\frac{P^0 - P_S}{P^0} = \chi_A$. |

---

## Quick Check (Try It Yourself)

1. A student dissolves $0.1\text{ mol}$ of glucose in $9.9\text{ mol}$ of water at a temperature where pure water has a vapour pressure of $25\text{ mm Hg}$. What is the relative lowering of vapour pressure?

<details>
<summary>Show Answer & Explanation</summary>

Using the exact RLVP equation:

$$
\text{RLVP} = \frac{P^0 - P_S}{P^0} = \chi_A = \frac{n_A}{n_A + n_B}
$$

Substituting $n_A = 0.1\text{ mol}$ and $n_B = 9.9\text{ mol}$:

$$
\text{RLVP} = \frac{0.1}{0.1 + 9.9} = \frac{0.1}{10.0} = 0.01
$$

Notice that RLVP is dimensionless and does not even require $P^0$ to calculate once $n_A$ and $n_B$ are known.

</details>

2. If the vapour pressure of a solution containing a non-volatile solute is $0.90 P^0$, what is the exact ratio $\frac{n_A}{n_B}$ of moles of solute to moles of solvent?

<details>
<summary>Show Answer & Explanation</summary>

Using the exact mole-ratio form $\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B}$ with $P_S = 0.90 P^0$:

$$
\frac{n_A}{n_B} = \frac{P^0 - 0.90 P^0}{0.90 P^0} = \frac{0.10}{0.90} = \frac{1}{9} \approx 0.111
$$

</details>

3. Why does adding a non-volatile solute to a pure solvent lower its vapour pressure?

<details>
<summary>Show Answer & Explanation</summary>

When a non-volatile solute is dissolved in a pure solvent, the escaping tendency of the solvent molecules decreases while the solute itself contributes no vapour ($P_A^0 = 0$). As a result, fewer solvent molecules enter the vapour phase at equilibrium, so $P_S < P^0$.

</details>

