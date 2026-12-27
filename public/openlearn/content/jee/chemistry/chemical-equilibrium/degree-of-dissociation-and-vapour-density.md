# Degree of Dissociation and Vapour Density

## Introduction

When a gas like dinitrogen tetroxide ($N_2O_4$) is placed in a closed container, it does not simply sit there unchanged some of its molecules split apart into brown nitrogen dioxide ($NO_2$) gas. As $N_2O_4$ breaks down, the total number of gas molecules in the container increases, which changes the total pressure, volume, and average molar mass of the gas mixture. Because we cannot directly count individual molecules with the naked eye, chemists need a reliable way to measure *how much* of the reactant has actually broken apart (or paired up) once equilibrium is reached.

![Graph of concentration versus time showing reactants decreasing and products increasing until reaching constant equilibrium values](assets/chemical-equilibrium-conc.webp)
*Figure: Concentration versus time for a reversible reaction reaching dynamic equilibrium, where concentrations become constant.*

Think of it like a tray of 100 paired shoes in a store. Initially, you have 100 pairs (one kind of unit). If 30 pairs are separated into individual left and right shoes, you now have 70 intact pairs and 60 individual shoes 130 items in total! The total weight of the leather has not changed, so the *average weight per item* drops. By weighing the average item in the room, you can figure out exact fraction of pairs that were separated without counting every shoe.

To follow this lesson comfortably, you should already be familiar with:
- Writing balanced reversible chemical equations and ICE (Initial, Change, Equilibrium) tables.
- The ideal gas law ($PV = nRT$) and Dalton's law of partial pressures.
- The definitions of equilibrium constants $K_c$ and $K_p$.

## What Is Degree of Dissociation?

Before we connect gas measurements to equilibrium, we need a precise way to express the fraction of reactant that has reacted.

The **degree of dissociation ($\alpha$)** is defined as the fraction of one mole of reactant dissociated into products at equilibrium. When expressed as a percentage, it is given by:

$$
\alpha = \frac{x}{a} \times 100
$$

where:
- $\alpha$ = degree of dissociation (in percentage, or as a dimensionless fraction $\frac{x}{a}$ between $0$ and $1$ when used in algebraic formulas)
- $x$ = number of moles of the reactant dissociated
- $a$ = initial number of moles of the reactant taken

Notice the dual convention: in definitions, percentage dissociation is $\frac{x}{a} \times 100$, whereas in equilibrium constant and vapour density formulas, $\alpha$ is used as the **fractional** value $\frac{x}{a}$ (so $50\%$ dissociation means $\alpha = 0.50$).

## Theoretical vs. Observed Molar Mass and Vapour Density

When a pure gas $A$ either splits into smaller molecules (**dissociation**) or combines into larger molecules (**association**), the total mass of the closed system stays constant, but the total number of moles changes. Because molar mass is total mass divided by total moles, the *average* molar mass of the equilibrium mixture differs from the molar mass of pure $A$.

To track this difference, we define four key quantities:

- **Theoretical molar mass ($M_T$):** The molar mass of the pure, undissociated (or unassociated) reactant, calculated directly from its chemical formula.
- **Observed molar mass ($M_O$):** The average (effective) molar mass of the equilibrium gas mixture, equal to $\frac{\text{Total mass of mixture}}{\text{Total moles at equilibrium}}$.
- **Theoretical vapour density ($D_T$):** The vapour density of the pure reactant before any reaction occurs.
- **Observed vapour density ($D_O$):** The vapour density of the equilibrium gas mixture.

Because vapour density of a gas is half of its molar mass (relative to $H_2$), the theoretical and observed quantities are linked by:

$$
D_T = \frac{M_T}{2} \qquad \text{and} \qquad D_O = \frac{M_O}{2}
$$

## Deriving Degree of Dissociation from Molar Mass and Vapour Density

### Case 1: Dissociation Reaction

Consider a general gaseous dissociation reaction where $1$ mole of $A(g)$ breaks into $n$ moles of $B(g)$:

$$
A(g) \rightleftharpoons nB(g)
$$

Suppose we start with $1$ mole of $A(g)$ and $0$ moles of $B(g)$. If a fraction $\alpha$ of $A(g)$ dissociates at equilibrium, then:

| Species | $A(g)$ | $B(g)$ |
| :--- | :---: | :---: |
| Initial moles | $1$ | $0$ |
| Change in moles | $-\alpha$ | $+n\alpha$ |
| Equilibrium moles | $1 - \alpha$ | $n\alpha$ |

The total number of moles at equilibrium is:

$$
n_{\text{total}} = (1 - \alpha) + n\alpha = 1 + (n - 1)\alpha
$$

By conservation of mass, the total mass of the gas mixture remains equal to the initial mass of $1$ mole of $A(g)$:

$$
\text{Total mass} = 1 \times M_T = n_{\text{total}} \times M_O
$$

Substituting $n_{\text{total}} = 1 + (n - 1)\alpha$:

$$
M_T = M_O \left[1 + (n - 1)\alpha\right]
$$

Dividing both sides by $M_O$:

$$
\frac{M_T}{M_O} = 1 + (n - 1)\alpha
$$

$$
\frac{M_T}{M_O} - 1 = (n - 1)\alpha
$$

$$
\frac{M_T - M_O}{M_O} = (n - 1)\alpha
$$

Solving for $\alpha$ gives the formula in terms of molar mass:

$$
\alpha = \frac{M_T - M_O}{M_O(n - 1)}
$$

Since $M_T = 2D_T$ and $M_O = 2D_O$, the factor of $2$ cancels in both numerator and denominator, giving the exact same form in terms of vapour density:

$$
\alpha = \frac{D_T - D_O}{D_O(n - 1)}
$$

In dissociation, $n > 1$, so the total number of moles increases and the observed molar mass (and vapour density) becomes **smaller** than the theoretical value ($M_O < M_T$ and $D_O < D_T$).

### Case 2: Association Reaction

Now consider a general gaseous association (polymerization) reaction where $n$ moles of $A(g)$ combine to form $1$ mole of $A_n(g)$:

$$
nA(g) \rightleftharpoons A_n(g)
$$

Starting with $1$ mole of $A(g)$ and $0$ moles of $A_n(g)$, suppose a fraction $\alpha$ of $A(g)$ associates at equilibrium:

| Species | $A(g)$ | $A_n(g)$ |
| :--- | :---: | :---: |
| Initial moles | $1$ | $0$ |
| Change in moles | $-\alpha$ | $+\frac{\alpha}{n}$ |
| Equilibrium moles | $1 - \alpha$ | $\frac{\alpha}{n}$ |

The total number of moles at equilibrium is:

$$
n_{\text{total}} = (1 - \alpha) + \frac{\alpha}{n} = 1 + \left(\frac{1}{n} - 1\right)\alpha
$$

Applying conservation of mass ($M_T = n_{\text{total}} \times M_O$):

$$
M_T = M_O \left[1 + \left(\frac{1}{n} - 1\right)\alpha\right]
$$

$$
\frac{M_T - M_O}{M_O} = \left(\frac{1}{n} - 1\right)\alpha
$$

Solving for $\alpha$ gives:

$$
\alpha = \frac{M_T - M_O}{M_O\left(\frac{1}{n} - 1\right)}
$$

Notice how cleanly this works: in association, $n$ molecules merge into $1$, so total moles decrease and $M_O > M_T$. Therefore, $M_T - M_O$ is negative, and $\left(\frac{1}{n} - 1\right)$ is also negative (since $n > 1$). The two minus signs cancel, ensuring $\alpha$ is always positive!

## Equilibrium Constant $K_p$ in Terms of $\alpha$ for $N_2O_4(g) \rightleftharpoons 2NO_2(g)$

For the classic dissociation of dinitrogen tetroxide into nitrogen dioxide:

$$
N_2O_4(g) \rightleftharpoons 2NO_2(g)
$$

Let us start with $1$ mole of $N_2O_4(g)$ at total equilibrium pressure $P$:

| Species | $N_2O_4(g)$ | $NO_2(g)$ |
| :--- | :---: | :---: |
| Initial moles | $1$ | $0$ |
| Equilibrium moles | $1 - \alpha$ | $2\alpha$ |

Total moles at equilibrium:

$$
n_{\text{total}} = (1 - \alpha) + 2\alpha = 1 + \alpha
$$

Using Dalton's law, the equilibrium partial pressures are:

$$
P_{N_2O_4} = \left(\frac{1 - \alpha}{1 + \alpha}\right)P \qquad \text{and} \qquad P_{NO_2} = \left(\frac{2\alpha}{1 + \alpha}\right)P
$$

Substituting these into the expression for $K_p$:

$$
K_p = \frac{\left(P_{NO_2}\right)^2}{P_{N_2O_4}} = \frac{\left(\frac{2\alpha}{1 + \alpha} P\right)^2}{\left(\frac{1 - \alpha}{1 + \alpha}\right) P} = \frac{4\alpha^2 P^2}{(1 + \alpha)^2} \times \frac{1 + \alpha}{(1 - \alpha) P}
$$

Simplifying gives the standard formula:

$$
K_p = \frac{4\alpha^2 P}{1 - \alpha^2}
$$

Because $K_p$ depends *only* on temperature, this equation lets us immediately relate changes in total pressure $P$ to changes in the degree of dissociation $\alpha$ at constant temperature.

## Worked Examples

### Example 1: Pressure Ratio for $N_2O_4$ Dissociation

**Problem:** At total pressures $P_1\text{ atm}$ and $P_2\text{ atm}$, $N_2O_4(g)$ is dissociated to an extent of $33.33\%$ and $50.00\%$, respectively (at the same temperature). Find the ratio of pressures $\frac{P_1}{P_2}$.

**Idea / Strategy:** Because the temperature is constant, $K_p$ remains constant for both pressures. Convert the percentage dissociations into exact fractions $\alpha_1$ and $\alpha_2$, and equate $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$ for both states.

**Step 1: Convert percentages to fractional degree of dissociation.**

$$
\alpha_1 = 33.33\% = \frac{1}{3}
$$

$$
\alpha_2 = 50.00\% = \frac{1}{2}
$$

**Step 2: Set up the $K_p$ equality at constant temperature.**

$$
K_p = \frac{4\alpha_1^2 P_1}{1 - \alpha_1^2} = \frac{4\alpha_2^2 P_2}{1 - \alpha_2^2}
$$

**Step 3: Substitute $\alpha_1 = \frac{1}{3}$ and $\alpha_2 = \frac{1}{2}$.**

$$
\frac{4 \times \left(\frac{1}{3}\right)^2 \times P_1}{1 - \left(\frac{1}{3}\right)^2} = \frac{4 \times \left(\frac{1}{2}\right)^2 \times P_2}{1 - \left(\frac{1}{2}\right)^2}
$$

Simplify each side:

$$
\frac{4 \times \frac{1}{9} P_1}{1 - \frac{1}{9}} = \frac{4 \times \frac{1}{4} P_2}{1 - \frac{1}{4}}
$$

$$
\frac{\frac{4}{9} P_1}{\frac{8}{9}} = \frac{P_2}{\frac{3}{4}}
$$

$$
\frac{P_1}{2} = \frac{4 P_2}{3}
$$

**Step 4: Solve for the ratio $\frac{P_1}{P_2}$.**

$$
\frac{P_1}{P_2} = \frac{8}{3}
$$

Thus, the ratio $P_1 : P_2$ is $8 : 3$.

### Example 2: Extent of Decomposition from Volume Change

**Problem:** At $0^\circ\text{C}$ and $1\text{ atm}$ pressure, $1\text{ L}$ of $N_2O_4$ decomposes to $NO_2$ according to $N_2O_4(g) \rightleftharpoons 2NO_2(g)$. To what extent has the decomposition proceeded when the original volume is $25\%$ less than the existing volume?

**Idea / Strategy:** At constant temperature ($0^\circ\text{C}$) and constant pressure ($1\text{ atm}$), the volume of a gas mixture is directly proportional to the total number of moles ($V \propto n$). Relate the initial moles $a$ to the equilibrium moles $(a + x)$ using the $25\%$ volume condition.

**Step 1: Set up the mole table.**

| Species | $N_2O_4(g)$ | $NO_2(g)$ |
| :--- | :---: | :---: |
| Initial moles | $a$ | $0$ |
| Equilibrium moles | $a - x$ | $2x$ |

Total moles at equilibrium:

$$
n_{\text{eq}} = (a - x) + 2x = a + x
$$

**Step 2: Translate the volume condition into moles.**

Since $V \propto n$ at constant $T$ and $P$, "the original volume is $25\%$ less than the existing volume" means:

$$
V_{\text{initial}} = V_{\text{existing}} \times \left(1 - \frac{25}{100}\right) = V_{\text{existing}} \times \frac{75}{100}
$$

Replacing volumes with proportional moles:

$$
a = (a + x) \times \frac{75}{100}
$$

**Step 3: Solve for the extent of decomposition $\alpha = \frac{x}{a}$.**

$$
a = \frac{3}{4}(a + x)
$$

$$
4a = 3a + 3x
$$

$$
a = 3x
$$

$$
\frac{x}{a} = \frac{1}{3} \approx 0.33
$$

The decomposition has proceeded to an extent of $0.33$ (or $33.33\%$).

### Example 3: Percentage Dissociation from $K_p$ and Total Pressure

**Problem:** The value of $K_p$ for the reaction $N_2O_4(g) \rightleftharpoons 2NO_2(g)$ is $640\text{ mm}$ at $775\text{ K}$. Calculate the percentage dissociation of $N_2O_4$ at an equilibrium pressure of $160\text{ mm}$.

**Idea / Strategy:** Substitute $K_p$ and total equilibrium pressure $P$ directly into $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$, solve for the fractional $\alpha$, and multiply by $100$ to express it as a percentage.

**Step 1: Substitute the given values into the $K_p$ formula.**

$$
K_p = \frac{4\alpha^2 P}{1 - \alpha^2}
$$

$$
640 = \frac{4\alpha^2 \times 160}{1 - \alpha^2}
$$

**Step 2: Simplify and solve for $\alpha$.**

$$
640 = \frac{640\alpha^2}{1 - \alpha^2}
$$

Divide both sides by $640$:

$$
1 = \frac{\alpha^2}{1 - \alpha^2}
$$

$$
1 - \alpha^2 = \alpha^2
$$

$$
2\alpha^2 = 1 \implies \alpha^2 = \frac{1}{2} \implies \alpha = \frac{1}{\sqrt{2}}
$$

**Step 3: Convert to percentage dissociation.**

$$
\text{Percentage dissociation} = \frac{1}{\sqrt{2}} \times 100 = \frac{100}{\sqrt{2}}\% \approx 70.71\%
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Degree of dissociation (percentage) | $\alpha = \frac{x}{a} \times 100$ | $x$ = moles dissociated, $a$ = initial moles ($\%$) |
| Vapour density vs. molar mass | $D_T = \frac{M_T}{2}, \quad D_O = \frac{M_O}{2}$ | Theoretical ($T$) and observed ($O$) values (dimensionless / $\text{g mol}^{-1}$) |
| Dissociation $A(g) \rightleftharpoons nB(g)$ | $\alpha = \frac{M_T - M_O}{M_O(n - 1)} = \frac{D_T - D_O}{D_O(n - 1)}$ | Fractional $\alpha$ ($0 < \alpha < 1$), $n > 1$ |
| Association $nA(g) \rightleftharpoons A_n(g)$ | $\alpha = \frac{M_T - M_O}{M_O\left(\frac{1}{n} - 1\right)}$ | Fractional $\alpha$ ($0 < \alpha < 1$), $n > 1$ |
| $K_p$ for $N_2O_4(g) \rightleftharpoons 2NO_2(g)$ | $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$ | $P$ = total equilibrium pressure (same pressure unit as $K_p$) |

## Common Mistakes and JEE Traps

- **Wrong:** Dividing by $M_T$ or $D_T$ in the denominator: $\alpha = \frac{D_T - D_O}{D_T(n - 1)}$.
  **Right:** Always divide by the **observed** value $M_O$ or $D_O$: $\alpha = \frac{D_T - D_O}{D_O(n - 1)}$. Remember that $M_T = M_O[1 + (n - 1)\alpha]$, so $M_O$ multiplies the $(n - 1)\alpha$ term.

- **Wrong:** Plugging percentage values (like $50$) directly into $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$.
  **Right:** Always convert percentage dissociation to a fraction ($\alpha = 0.50 = \frac{1}{2}$) before substituting into $K_p$ or molar mass/vapour density formulas.

- **Wrong:** Misreading "$V_{\text{original}}$ is $25\%$ less than $V_{\text{existing}}$" as $V_{\text{existing}} = 1.25\, V_{\text{original}}$.
  **Right:** "$25\%$ less than existing volume" means the reference base is the *existing* volume: $V_{\text{original}} = 0.75\, V_{\text{existing}}$. Using $1.25$ gives $\alpha = 0.25$ instead of the correct $\alpha = 0.33$.

- **Wrong:** Assuming $K_p$ changes when pressure $P$ or degree of dissociation $\alpha$ changes.
  **Right:** $K_p$ is a function of temperature only. When $P$ increases at constant temperature, $\alpha$ decreases so that $\frac{4\alpha^2 P}{1 - \alpha^2}$ stays constant.

## Quick Check (Try It Yourself)

1. For the dissociation $PCl_5(g) \rightleftharpoons PCl_3(g) + Cl_2(g)$, what is the value of $n$ in the formula $\alpha = \frac{D_T - D_O}{D_O(n - 1)}$, and how does $D_O$ compare to $D_T$?

<details>
<summary>Show Answer & Explanation</summary>

Here, $1$ mole of $PCl_5(g)$ dissociates into $2$ moles of gaseous products ($1$ mole $PCl_3$ + $1$ mole $Cl_2$), so $n = 2$. Substituting $n = 2$ gives:

$$\alpha = \frac{D_T - D_O}{D_O}$$

Because dissociation increases the total number of moles while total mass stays constant, the observed vapour density $D_O$ is **less than** the theoretical vapour density $D_T$ ($D_O < D_T$).

</details>

2. If $N_2O_4(g)$ is $20\%$ dissociated at a certain temperature and total pressure $P$, express $K_p$ in terms of $P$.

<details>
<summary>Show Answer & Explanation</summary>

Convert $20\%$ to a fraction: $\alpha = 0.20 = \frac{1}{5}$. Using $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$:

$$K_p = \frac{4 \times \left(\frac{1}{5}\right)^2 P}{1 - \left(\frac{1}{5}\right)^2} = \frac{\frac{4}{25} P}{\frac{24}{25}} = \frac{4P}{24} = \frac{P}{6}$$

</details>

3. A gas $A(g)$ dimerizes according to $2A(g) \rightleftharpoons A_2(g)$. If the observed molar mass $M_O$ is $1.25\, M_T$, find the degree of association $\alpha$.

<details>
<summary>Show Answer & Explanation</summary>

For dimerization, $n = 2$. Using the association formula $\alpha = \frac{M_T - M_O}{M_O\left(\frac{1}{n} - 1\right)}$:

$$
\alpha = \frac{M_T - 1.25 M_T}{1.25 M_T \left(\frac{1}{2} - 1\right)} = \frac{-0.25 M_T}{1.25 M_T (-0.5)} = \frac{0.25}{0.625} = 0.40
$$

So the degree of association is $0.40$ (or $40\%$).

</details>

