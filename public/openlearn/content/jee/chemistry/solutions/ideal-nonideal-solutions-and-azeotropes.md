# Ideal Solutions, Non-Ideal Solutions, and Azeotropes

## Introduction

When you mix two pure liquids together such as ethanol and water, or benzene and toluene does the resulting mixture always behave like a simple average of its two ingredients? In chemistry and chemical engineering, the answer is often **no**, and understanding why is essential for designing everything from industrial distillation columns to pharmaceutical purification processes.

Think of two crowds of people mingling in a hall. If two groups have very similar personalities and sizes, they mix effortlessly without changing how much space they take up or how much energy is in the room. If they dislike each other, they push apart, take up more room, and try harder to leave the hall. If they strongly attract each other, they huddle closer together, take up less space, and are much less eager to leave. Liquid molecules behave in the exact same way when mixed!

Before diving into this lesson, you should be comfortable with:

- **Mole fraction ($\chi$):** The ratio of moles of one component to the total moles in a mixture.
- **Vapour pressure ($P^0$):** The pressure exerted by the vapour of a pure liquid in equilibrium with its liquid phase at a given temperature.
- **Raoult's Law:** For a volatile component $i$ in a solution, its ideal partial vapour pressure is $P_i = P_i^0 \chi_i$.

---

## Ideal Solutions

### Definition and Molecular Basis

An **ideal solution** is a solution that obeys **Raoult's law** over the entire range of concentration at a given temperature.

![Vapour pressure versus mole fraction diagram for an ideal binary solution obeying Raoult's law](assets/raoults-law-ideal.webp)
*Figure: Ideal binary solution behaviour: partial pressures and total vapour pressure vary linearly with liquid mole fraction.*

Imagine mixing two liquids $A$ and $B$ whose molecules are nearly identical in **shape, size, and intermolecular character**. Because an $A$ molecule cannot tell much difference between sitting next to another $A$ molecule or sitting next to a $B$ molecule, the intermolecular attractive forces remain unchanged:

$$
A\text{ }A \approx A\text{ }B \approx B\text{ }B
$$

As a direct consequence, the **escaping tendency** of both $A$ and $B$ molecules from the liquid surface into the vapour phase is the same in the solution as it is in their pure liquids.

### Thermodynamic Criteria for an Ideal Solution

For any binary mixture of volatile liquids $A$ and $B$ to be ideal, all of the following conditions hold true:

1. **Obeys Raoult's law at every concentration:**

$$
P_A = P_A^0 \chi_A \quad \text{and} \quad P_B = P_B^0 \chi_B
$$

$$
P_{\text{total}} = P_A + P_B = P_A^0 \chi_A + P_B^0 \chi_B
$$

2. **Zero enthalpy of mixing ($\Delta H_{\text{mix}} = 0$):** Neither heat is evolved nor heat is absorbed during dissolution, because breaking $A\text{ }A$ and $B\text{ }B$ interactions requires the same energy as forming $A\text{ }B$ interactions.
3. **Zero volume change on mixing ($\Delta V_{\text{mix}} = 0$):** The total volume of the solution equals the exact sum of the volumes of the pure components mixed.
4. **Equal intermolecular interactions:** $A\text{ }A$, $A\text{ }B$, and $B\text{ }B$ attractive forces are nearly the same.
5. **Identical escaping tendency:** Both $A$ and $B$ have the same escaping tendency in the pure state and in the solution.

### Examples of Ideal Solutions

Very **dilute solutions** behave nearly ideally, as do mixtures of chemically and structurally similar compounds:

- Benzene + Toluene
- $n$-Hexane + $n$-Heptane
- Chlorobenzene + Bromobenzene
- Ethyl bromide ($\text{C}_2\text{H}_5\text{Br}$) + Ethyl iodide ($\text{C}_2\text{H}_5\text{I}$)
- $n$-Butyl chloride + $n$-Butyl bromide
- $\text{CCl}_4 + \text{SiCl}_4$
- $\text{C}_2\text{H}_4\text{Br}_2 + \text{C}_2\text{H}_4\text{Cl}_2$
- $\text{C}_2\text{H}_5\text{Br} + \text{C}_2\text{H}_5\text{Cl}$

---

## Non-Ideal Solutions

Most real liquid pairs do **not** obey Raoult's law across all concentrations. These are called **non-ideal solutions**. Here, components $A$ and $B$ have **different shapes, sizes, and intermolecular characters**, so the new $A\text{ }B$ interactions are either weaker or stronger than the original $A\text{ }A$ and $B\text{ }B$ interactions.

### Non-Ideal Solutions with Positive Deviation

When the new **$A\text{ }B$ attractive forces are weaker** than the $A\text{ }A$ and $B\text{ }B$ attractive forces, molecules are held less tightly in the mixture than in their pure liquids.

- **Vapour pressure:** Both $A$ and $B$ escape more easily into the vapour phase, producing a higher vapour pressure than predicted by Raoult's law:

$$
P_A > P_A^0 \chi_A \quad \text{and} \quad P_B > P_B^0 \chi_B
$$

$$
P_{\text{total}} = P_A + P_B > P_A^0 \chi_A + P_B^0 \chi_B
$$

- **Enthalpy of mixing ($\Delta H_{\text{mix}} > 0$):** Breaking stronger $A\text{ }A$ and $B\text{ }B$ bonds to form weaker $A\text{ }B$ bonds absorbs energy, so dissolution is **endothermic**.
- **Volume change on mixing ($\Delta V_{\text{mix}} > 0$):** Because the molecules attract each other less strongly, they sit slightly farther apart, so the volume **increases** after dissolution.

**Examples of positive deviation:**

- Acetone + Ethanol
- Acetone + $\text{CS}_2$
- Water + Methanol
- Water + Ethanol
- $\text{CCl}_4 + \text{CHCl}_3$
- $\text{CCl}_4$ + Toluene
- Acetone + Benzene
- $\text{CCl}_4 + \text{CH}_3\text{OH}$
- Cyclohexane + Ethanol

### Non-Ideal Solutions with Negative Deviation

When the new **$A\text{ }B$ attractive forces are stronger** than the $A\text{ }A$ and $B\text{ }B$ attractive forces (for instance, due to new hydrogen bonding between unlike molecules), molecules are held more tightly in the mixture.

- **Vapour pressure:** The escaping tendency of both $A$ and $B$ is lowered, producing a lower vapour pressure than predicted by Raoult's law:

$$
P_A < P_A^0 \chi_A \quad \text{and} \quad P_B < P_B^0 \chi_B
$$

$$
P_{\text{total}} = P_A + P_B < P_A^0 \chi_A + P_B^0 \chi_B
$$

- **Enthalpy of mixing ($\Delta H_{\text{mix}} < 0$):** Forming stronger $A\text{ }B$ interactions releases energy, so dissolution is **exothermic**.
- **Volume change on mixing ($\Delta V_{\text{mix}} < 0$):** Stronger attractions pull molecules closer together, so the volume **decreases** during dissolution.

**Examples of negative deviation:**

- Acetone + Aniline
- Acetone + Chloroform
- $\text{CH}_3\text{OH} + \text{CH}_3\text{COOH}$
- $\text{H}_2\text{O} + \text{HNO}_3$
- Water + $\text{HCl}$
- Acetic acid + Pyridine
- $\text{HNO}_3 + \text{CHCl}_3$

---

## Full Comparison: Ideal vs. Non-Ideal Solutions

To see all the thermodynamic and molecular differences side by side, review the comparison table below.

| Property | Ideal Solutions | Non-Ideal: Positive Deviation | Non-Ideal: Negative Deviation |
| :--- | :--- | :--- | :--- |
| **Raoult's Law** | Obeys at every concentration | Does not obey | Does not obey |
| **Partial & Total Pressure** | $P_A = P_A^0 \chi_A$, $P_B = P_B^0 \chi_B$; $P_T = P_A^0 \chi_A + P_B^0 \chi_B$ | $P_A > P_A^0 \chi_A$, $P_B > P_B^0 \chi_B$; $P_T > P_A^0 \chi_A + P_B^0 \chi_B$ | $P_A < P_A^0 \chi_A$, $P_B < P_B^0 \chi_B$; $P_T < P_A^0 \chi_A + P_B^0 \chi_B$ |
| **Enthalpy of Mixing ($\Delta H_{\text{mix}}$)** | $\Delta H_{\text{mix}} = 0$ (no heat absorbed or evolved) | $\Delta H_{\text{mix}} > 0$ (endothermic; heat absorbed) | $\Delta H_{\text{mix}} < 0$ (exothermic; heat evolved) |
| **Volume Change ($\Delta V_{\text{mix}}$)** | $\Delta V_{\text{mix}} = 0$ | $\Delta V_{\text{mix}} > 0$ (volume increases) | $\Delta V_{\text{mix}} < 0$ (volume decreases) |
| **Intermolecular Forces** | $A\text{ }B \approx A\text{ }A, B\text{ }B$ | $A\text{ }B$ weaker than $A\text{ }A$ and $B\text{ }B$ | $A\text{ }B$ stronger than $A\text{ }A$ and $B\text{ }B$ |
| **Molecular Identity** | $A$ and $B$ identical in shape, size, and character | $A$ and $B$ differ in shape, size, and character | $A$ and $B$ differ in shape, size, and character |
| **Escaping Tendency** | Same in pure liquids and in solution | Higher than expected ideally | Lower than expected ideally |
| **Examples** | Dilute solutions; benzene + toluene; $n$-hexane + $n$-heptane; chlorobenzene + bromobenzene; $\text{CCl}_4 + \text{SiCl}_4$ | Acetone + ethanol; acetone + $\text{CS}_2$; water + ethanol; $\text{CCl}_4 + \text{CHCl}_3$; cyclohexane + ethanol | Acetone + aniline; acetone + chloroform; $\text{H}_2\text{O} + \text{HNO}_3$; water + $\text{HCl}$; acetic acid + pyridine |

---

## Vapour Pressure vs. Composition Graphs

Let us plot total vapour pressure ($P_T$) against liquid mole fraction ($\chi_B$, from $0.0$ to $1.0$), assuming component $B$ is more volatile than component $A$ ($P_A^0 < P_B^0$).

![Total vapour pressure diagrams comparing ideal Raoult's law behaviour with positive and negative deviations](assets/raoult-deviations-svg.webp)
*Figure: Comparison of total vapour pressure curves for an ideal solution, a positive-deviation solution, and a negative-deviation solution.*

- For an **ideal solution**, $P_T = P_A^0 + \chi_B (P_B^0 - P_A^0)$, which is a straight line connecting $P_A^0$ and $P_B^0$. The vapour pressure of an ideal solution always lies between $P_A^0$ and $P_B^0$.
- For **non-ideal solutions**, the curve bows upward (positive deviation) or downward (negative deviation). Depending on how strong the deviation is, there are **four distinct cases**:

| Deviation Type | Vapour Pressure Condition (assuming $P_A^0 < P_B^0$) | Curve Shape vs. Pure Limits | Azeotrope Formed? |
| :--- | :--- | :--- | :--- |
| **1. Large positive deviation** | $(V.P.)_{\text{solution}} > P_B^0$ at some composition | Total pressure curve rises above $P_B^0$ to a **maximum** | Yes (Minimum boiling azeotrope) |
| **2. Small positive deviation** | $P_A^0 < (V.P.)_{\text{solution}} < P_B^0$ | Bows above the ideal straight line, stays below $P_B^0$ | No |
| **3. Small negative deviation** | $P_A^0 < (V.P.)_{\text{solution}} < P_B^0$ | Bows below the ideal straight line, stays above $P_A^0$ | No |
| **4. Large negative deviation** | $(V.P.)_{\text{solution}} < P_A^0$ at some composition | Total pressure curve drops below $P_A^0$ to a **minimum** | Yes (Maximum boiling azeotrope) |

---

## Azeotropic Mixtures

Normally, when you boil a binary liquid mixture, the vapour is richer in the more volatile component, which allows you to separate the two liquids by fractional distillation. However, in solutions with **large** positive or negative deviations, there exists a special composition $\chi$ where the vapour pressure curve hits a maximum or minimum.

At this exact composition $\chi$, the **liquid composition and vapour composition become identical**. Because boiling produces vapour with the exact same composition as the remaining liquid, **no further separation by distillation is possible**. Such mixtures are called **azeotropic mixtures** (or **constant boiling solutions**).

Key facts about azeotropes:

- **Absent in ideal and small-deviation solutions:** An azeotrope is **not** formed in an ideal solution or in a solution showing only small deviations from Raoult's law.
- **Partial separation away from $\chi$:** If you start with a composition less than $\chi$, distillation can yield traces of pure $A$ (or the pure component on that side), but never pure $B$. Similarly, at a composition greater than $\chi$, traces of pure $B$ may be obtained, but never pure $A$.

### Minimum Boiling Point Azeotropes (Large Positive Deviation)

Because a large positive deviation produces a **maximum** in the vapour pressure curve at composition $\chi$, the solution reaches atmospheric pressure at a **lower temperature** than either pure component. Therefore, it forms a **minimum boiling point azeotrope**.

![Phase diagram of a minimum boiling point azeotrope showing identical liquid and vapour compositions at the minimum boiling point](assets/positive-azeotrope.webp)
*Figure: Boiling point versus composition diagram for a minimum boiling point azeotrope (large positive deviation).*

| Mixture | % Composition of Azeotrope | Boiling Point (pressure = $1\text{ atm}$) |
| :--- | :--- | :--- |
| Water–Ethanol | $96\%$ Ethanol | $78.15\,^\circ\text{C}$ |
| Pyridine–Water | $57.00\%$ Pyridine | $92.60\,^\circ\text{C}$ |
| Ethanol–Benzene | $32.4\%$ Ethanol | $67.80\,^\circ\text{C}$ |
| Acetic acid–Toluene | $28.0\%$ Acetic acid | $105.40\,^\circ\text{C}$ |

### Maximum Boiling Point Azeotropes (Large Negative Deviation)

Because a large negative deviation produces a **minimum** in the vapour pressure curve at composition $\chi$, the solution must be heated to a **higher temperature** than either pure component to reach atmospheric pressure. Therefore, it forms a **maximum boiling point azeotrope**.

![Phase diagram of a maximum boiling point azeotrope showing identical liquid and vapour compositions at the maximum boiling point](assets/negative-azeotrope.webp)
*Figure: Boiling point versus composition diagram for a maximum boiling point azeotrope (large negative deviation).*

| Mixture | % Composition of Azeotrope | Boiling Point (pressure = $1\text{ atm}$) |
| :--- | :--- | :--- |
| Nitric acid–Water | $68\%$ Nitric acid | $125.5\,^\circ\text{C}$ |
| Acetic acid–Pyridine | $65\%$ Pyridine | $139.0\,^\circ\text{C}$ |
| Chloroform–Acetone | $80\%$ Chloroform | $65.0\,^\circ\text{C}$ |
| Hydrogen chloride–Water | $79.8\%$ Water | $108.6\,^\circ\text{C}$ |

---

## Worked Examples

### Example 1: Vapour Pressure of an Ideal Solution

$1\text{ mol}$ of heptane ($P_{\text{heptane}}^0 = 92\text{ mm of Hg}$) is mixed with $4\text{ mol}$ of octane ($P_{\text{octane}}^0 = 31\text{ mm of Hg}$) to form an ideal solution. Find the vapour pressure of the solution.

**Idea / Strategy:** Calculate the mole fraction of each component in the liquid phase, then apply Raoult's law for an ideal binary solution: $P_S = \chi_A P_A^0 + \chi_B P_B^0$.

1. Find the total number of moles:

$$
n_{\text{total}} = 1 + 4 = 5\text{ mol}
$$

2. Calculate the mole fractions:

$$
\chi_A = \frac{1}{5}, \qquad \chi_B = \frac{4}{5}
$$

3. Apply Raoult's law:

$$
P_S = \chi_A P_A^0 + \chi_B P_B^0 = \frac{1}{5}(92) + \frac{4}{5}(31) = 18.4 + 24.8 = 43.2\text{ mm of Hg}
$$

---

### Example 2: Boiling Composition of an Ideal Binary Mixture

At $88\,^\circ\text{C}$, benzene has a vapour pressure of $900\text{ torr}$ and toluene has a vapour pressure of $360\text{ torr}$. What is the mole fraction of benzene in a mixture with toluene that will boil at $88\,^\circ\text{C}$ at $1\text{ atm}$ pressure, assuming benzene and toluene form an ideal solution?

**Idea / Strategy:** A liquid boils when its total vapour pressure equals the external atmospheric pressure ($1\text{ atm} = 760\text{ torr}$). Set $P_S = 760\text{ torr}$ in Raoult's law and solve for $\chi_{\text{benzene}}$.

1. Let $\chi$ be the mole fraction of benzene ($\text{C}_6\text{H}_6$). Then the mole fraction of toluene is $1 - \chi$.
2. Substitute $P_S = 760\text{ torr}$, $P_{\text{benzene}}^0 = 900\text{ torr}$, and $P_{\text{toluene}}^0 = 360\text{ torr}$:

$$
760 = 900\chi + 360(1 - \chi)
$$

3. Solve for $\chi$:

$$
760 = 360 + 540\chi \implies 540\chi = 400 \implies \chi = \frac{400}{540} \approx 0.74
$$

---

### Example 3: Finding Pure Vapour Pressures from Two Ideal Mixtures

Two liquids $A$ and $B$ form an ideal solution. At $300\text{ K}$, the vapour pressure of a solution containing $1\text{ mol}$ of $A$ and $3\text{ mol}$ of $B$ is $550\text{ mm of Hg}$. At the same temperature, if one more mole of $B$ is added to this solution, the vapour pressure increases by $10\text{ mm of Hg}$. Determine the vapour pressures of pure $A$ ($P_A^0$) and pure $B$ ($P_B^0$).

**Idea / Strategy:** Write Raoult's law for both compositions to get two linear equations in $P_A^0$ and $P_B^0$, then solve them simultaneously.

1. For the first solution ($1\text{ mol } A + 3\text{ mol } B$, total $4\text{ mol}$):

$$
550 = \frac{1}{4}P_A^0 + \frac{3}{4}P_B^0 \implies P_A^0 + 3P_B^0 = 2200 \quad \text{(Equation 1)}
$$

2. For the second solution ($1\text{ mol } A + 4\text{ mol } B$, total $5\text{ mol}$), the new pressure is $550 + 10 = 560\text{ mm of Hg}$:

$$
560 = \frac{1}{5}P_A^0 + \frac{4}{5}P_B^0 \implies P_A^0 + 4P_B^0 = 2800 \quad \text{(Equation 2)}
$$

3. Subtract Equation 1 from Equation 2:

$$
(P_A^0 + 4P_B^0) - (P_A^0 + 3P_B^0) = 2800 - 2200 \implies P_B^0 = 600\text{ mm of Hg}
$$

4. Substitute $P_B^0 = 600\text{ mm of Hg}$ into Equation 1:

$$
P_A^0 + 3(600) = 2200 \implies P_A^0 = 400\text{ mm of Hg}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Partial Vapour Pressure (Ideal)** | $P_A = P_A^0 \chi_A$ | $P_A^0$: pure vapour pressure; $\chi_A$: liquid mole fraction (dimensionless) |
| **Total Vapour Pressure (Ideal)** | $P_S = P_A^0 \chi_A + P_B^0 \chi_B = P_A^0 + \chi_B(P_B^0 - P_A^0)$ | Total pressure above ideal binary solution (atm, torr, or mm Hg) |
| **Total Pressure via Vapour Composition** | $\frac{1}{P_S} = \frac{Y_A}{P_A^0} + \frac{Y_B}{P_B^0}$ | $Y_A, Y_B$: mole fractions of $A$ and $B$ in the vapour phase |
| **Positive Deviation Criteria** | $P_T > P_A^0 \chi_A + P_B^0 \chi_B$, $\Delta H_{\text{mix}} > 0$, $\Delta V_{\text{mix}} > 0$ | Weaker $A\text{ }B$ forces; endothermic; volume expands |
| **Negative Deviation Criteria** | $P_T < P_A^0 \chi_A + P_B^0 \chi_B$, $\Delta H_{\text{mix}} < 0$, $\Delta V_{\text{mix}} < 0$ | Stronger $A\text{ }B$ forces; exothermic; volume contracts |

---

## Common Mistakes and JEE Traps

- **Trap 1: Assuming all non-ideal solutions form azeotropes.**
  - *Wrong:* Any solution that deviates from Raoult's law forms an azeotrope.
  - *Right:* Only solutions with **large** positive or **large** negative deviations form azeotropes. Ideal solutions and solutions with **small** deviations do not form azeotropes.
- **Trap 2: Mixing up positive deviation with maximum boiling azeotropes.**
  - *Wrong:* Positive deviation means higher boiling point, so it gives a maximum boiling azeotrope.
  - *Right:* Positive deviation means **higher vapour pressure**, which means the liquid reaches atmospheric pressure at a **lower** temperature so large positive deviation gives a **minimum** boiling point azeotrope.
- **Trap 3: Confusing $\Delta H_{\text{mix}}$ and $\Delta V_{\text{mix}}$ signs.**
  - *Wrong:* Stronger $A\text{ }B$ bonds require more energy to break, so $\Delta H_{\text{mix}} > 0$.
  - *Right:* Stronger $A\text{ }B$ bonds **release** energy when formed ($\Delta H_{\text{mix}} < 0$, exothermic) and pull molecules closer together ($\Delta V_{\text{mix}} < 0$).

---

## Quick Check (Try It Yourself)

1. A mixture of liquids $A$ and $B$ shows $\Delta H_{\text{mix}} < 0$ and $\Delta V_{\text{mix}} < 0$. What type of deviation from Raoult's law does it show, and how do the $A\text{ }B$ intermolecular forces compare to $A\text{ }A$ and $B\text{ }B$ forces?

<details>
<summary>Show Answer & Explanation</summary>

It shows **negative deviation** from Raoult's law. Because mixing is exothermic ($\Delta H_{\text{mix}} < 0$) and the volume decreases ($\Delta V_{\text{mix}} < 0$), the $A\text{ }B$ attractive forces are **stronger** than the $A\text{ }A$ and $B\text{ }B$ attractive forces.

</details>

2. Why can a $96\%$ ethanol–water mixture not be separated into pure ethanol and pure water by fractional distillation at $1\text{ atm}$?

<details>
<summary>Show Answer & Explanation</summary>

At $96\%$ ethanol and $1\text{ atm}$, the water–ethanol mixture forms a **minimum boiling point azeotrope** (boiling at $78.15\,^\circ\text{C}$). At this composition, the liquid phase and the vapour phase have the **exact same composition**, so distillation cannot enrich the vapour any further.

</details>

3. A binary ideal solution has total vapour pressure $P = 254 - 119\chi_A$ (in torr), where $\chi_A$ is the mole fraction of $A$ in the liquid. Find $P_A^0$ and $P_B^0$.

<details>
<summary>Show Answer & Explanation</summary>

When $\chi_A = 0$ (pure $B$), $P = P_B^0 = 254\text{ torr}$.

When $\chi_A = 1$ (pure $A$), $P = P_A^0 = 254 - 119(1) = 135\text{ torr}$.

</details>

