## Introduction

Imagine you dissolve one spoonful of table sugar (sucrose) in a glass of water, and in a second identical glass you dissolve the same number of moles of table salt ($\text{NaCl}$). Even though you added the exact same number of formula units to both glasses, the salt water freezes at a noticeably lower temperature and exerts nearly twice the osmotic pressure! Why does salt pack almost double the punch?

The answer lies in what happens to the particles once they enter the water. Sugar molecules stay intact as single, neutral particles. Table salt, however, splits apart into two separate ions: $\text{Na}^+$ and $\text{Cl}^-$. Think of it like buying a pack of 10 sealed snack bars versus opening each wrapper and dumping out two pieces per bar you suddenly have twice as many individual pieces floating around. Because colligative properties depend purely on the *number* of solute particles rather than their chemical identity, any change in particle count whether splitting apart (dissociation) or clumping together (association) alters the colligative properties and makes the calculated molar mass look "abnormal."

### Prerequisites

Before diving into this lesson, you should be comfortable with:
- Concentration terms such as molarity ($M$), molality ($m$), and mole fraction ($\chi$).
- The four standard colligative properties for non-electrolytes: relative lowering of vapour pressure, elevation in boiling point ($\Delta T_b$), depression in freezing point ($\Delta T_f$), and osmotic pressure ($\pi$).

---

## Why Abnormal Colligative Properties Occur

When we measure a colligative property in the laboratory and use it to calculate the molar mass of a solute, we sometimes get a value that does not match the true (normal) molar mass from its chemical formula. This discrepancy happens because the solute particles do not remain in a 1-to-1 ratio with the formula units we weighed out.

```mermaid
flowchart TD
    A["Solute added to solvent"] --> B{"What happens to particles?"}
    B -->|"No change (Non-electrolyte)"| C["Particles unchanged: i = 1"]
    B -->|"Splits into ions (Dissociation)"| D["More particles: i > 1"]
    B -->|"Clumps together (Association)"| E["Fewer particles: i < 1"]
    C --> F["Observed Molar Mass = Normal"]
    D --> G["Observed Molar Mass < Normal"]
    E --> H["Observed Molar Mass > Normal"]
```

- **Dissociation ($i > 1$):** Electrolytes like $\text{NaCl}$ or $\text{K}_2\text{SO}_4$ break apart into ions in water. More particles are present in solution than initially added, so the observed colligative property is *larger* than expected. Since molar mass is inversely proportional to the colligative property, the observed molar mass is *smaller* than the normal molar mass.
- **Association ($i < 1$):** Certain solutes associate (for example, dimerising or tetramerising) in solution. Because multiple molecules join into a single larger unit, there are *fewer* particles in solution than initially taken. As a result, the observed colligative property is *smaller* than expected, and the observed molar mass is *larger* than the normal molar mass.

---

## The Van't Hoff Factor ($i$)

To bridge the gap between theoretical expectations and experimental reality, Jacobus Henricus van't Hoff introduced a correction multiplier in 1880 called the **Van't Hoff factor ($i$)**. Intuitively, $i$ simply counts how many effective particles exist in solution for every 1 particle you originally dissolved.

$$
i = \frac{\text{Observed colligative property}}{\text{Calculated colligative property}}
$$

Because every colligative property is inversely proportional to the molar mass of the solute, $i$ can also be written in terms of molar masses or particle counts:

$$
i = \frac{\text{Normal molecular mass}}{\text{Observed molecular mass}} = \frac{\text{Total number of particles after dissociation or association}}{\text{Number of particles initially taken}}
$$

From this definition:
- For **dissociation**, total particles increase, so $i > 1$ and $M_{\text{obs}} < M_{\text{normal}}$.
- For **association**, total particles decrease, so $i < 1$ and $M_{\text{obs}} > M_{\text{normal}}$.
- For **non-electrolytes** (such as urea, glucose, or sucrose) that neither dissociate nor associate, $i = 1$ and $M_{\text{obs}} = M_{\text{normal}}$.

### Experimental Values of $i$ at Different Concentrations

In real electrolyte solutions, oppositely charged ions attract each other, slightly restricting their independent movement. As a solution becomes more dilute, ions are farther apart and behave more independently, so the experimental value of $i$ approaches the ideal complete-dissociation limit.

| Salt | $i$ at $0.1\text{ m}$ | $i$ at $0.01\text{ m}$ | $i$ at $0.001\text{ m}$ | $i$ for complete dissociation |
| :--- | :---: | :---: | :---: | :---: |
| $\text{NaCl}$ | $1.87$ | $1.94$ | $1.97$ | $2.00$ |
| $\text{KCl}$ | $1.85$ | $1.94$ | $1.98$ | $2.00$ |
| $\text{MgSO}_4$ | $1.21$ | $1.53$ | $1.82$ | $2.00$ |
| $\text{K}_2\text{SO}_4$ | $2.32$ | $2.70$ | $2.84$ | $3.00$ |

Notice that $\text{MgSO}_4$ has a much lower $i$ at $0.1\text{ m}$ ($1.21$) than $\text{NaCl}$ ($1.87$), even though both ideally split into $2$ ions. This happens because the doubly charged $\text{Mg}^{2+}$ and $\text{SO}_4^{2-}$ ions attract each other much more strongly than singly charged $\text{Na}^+$ and $\text{Cl}^-$ ions.

---

## Calculating $i$ for Dissociation

Suppose $1\text{ mol}$ of a general electrolyte $A_x B_y$ dissociates in solution with a degree of dissociation $\alpha$ (the fraction of total moles that split into ions), producing $x$ moles of $A^{y+}$ and $y$ moles of $B^{x-}$ per mole dissociated:

$$
A_x B_y \longrightarrow x A^{y+} + y B^{x-}
$$

Let us track the moles before and after dissociation:
- **Initial moles:** $1$ mole of $A_x B_y$, $0$ moles of $A^{y+}$, $0$ moles of $B^{x-}$.
- **After dissociation:** $1 - \alpha$ moles of $A_x B_y$ remain undissociated, while $x\alpha$ moles of $A^{y+}$ and $y\alpha$ moles of $B^{x-}$ are formed.

Adding up all solute particles present at equilibrium:

$$
\text{Total particles} = (1 - \alpha) + x\alpha + y\alpha = 1 - \alpha + \alpha(x + y)
$$

Let $n = x + y$ be the total number of ions produced by one formula unit of the electrolyte. Dividing by the $1$ mole initially taken gives the Van't Hoff factor:

$$
i = 1 - \alpha + n\alpha = 1 + \alpha(n - 1)
$$

Rearranging this formula lets us solve for the degree of dissociation $\alpha$ whenever $i$ and $n$ are known:

$$
\alpha = \frac{i - 1}{n - 1}
$$

### Strong Electrolytes and Complex Salts

For **strong electrolytes**, dissociation is essentially complete ($\alpha = 1$ or $100\%$), which simplifies the formula to $i = n$:
- $\text{NaCl} \longrightarrow \text{Na}^+ + \text{Cl}^-$ gives $n = 2$, so $i = 2$.
- $\text{K}_2\text{SO}_4 \longrightarrow 2\text{K}^+ + \text{SO}_4^{2-}$ gives $n = 3$, so $i = 3$.
- For a **coordination complex** like $\text{K}_4[\text{Fe(CN)}_6]$, the complex ion $[\text{Fe(CN)}_6]^{4-}$ stays intact as a single unit in solution:

$$
\text{K}_4[\text{Fe(CN)}_6] \longrightarrow 4\text{K}^+ + [\text{Fe(CN)}_6]^{4-}
$$

Here, $4$ potassium ions plus $1$ complex ferrocyanide ion give $n = 5$ (not $11$).

### Comprehensive Electrolyte Classification Table

| S.No. | Solute type | Examples | Ionisation | Particles from $1\text{ mol}$ ($n$) | Van't Hoff factor ($i$) | Abnormal molecular mass |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 1 | Non-electrolyte | Urea, sucrose, glucose, fructose | – | $1$ | $1$ | $M_{\text{normal}}$ |
| 2 | Binary electrolyte ($AB$ type) | $\text{NaCl}, \text{KCl}, \text{HCl}, \text{CH}_3\text{COOH}, \text{NH}_4\text{OH}, \text{NaOH}$ | $AB \rightleftharpoons A^+ + B^-$ ($1-\alpha, \alpha, \alpha$) | $2$ | $1 + \alpha$ | $\frac{M_{\text{normal}}}{1 + \alpha}$ |
| 3 | Ternary electrolyte ($AB_2$ or $A_2B$ type) | $\text{CaCl}_2, \text{BaCl}_2, \text{H}_2\text{SO}_4, \text{K}_2[\text{PtCl}_6]$ | $AB_2 \rightleftharpoons A^{2+} + 2B^-$ ($1-\alpha, \alpha, 2\alpha$) or $A_2B \rightleftharpoons 2A^+ + B^{2-}$ ($1-\alpha, 2\alpha, \alpha$) | $3$ | $1 + 2\alpha$ | $\frac{M_{\text{normal}}}{1 + 2\alpha}$ |
| 4 | Quaternary electrolyte ($AB_3$ or $A_3B$ type) | $\text{AlCl}_3, \text{K}_3[\text{Fe(CN)}_6]$ | $AB_3 \rightleftharpoons A^{3+} + 3B^-$ ($1-\alpha, \alpha, 3\alpha$) or $A_3B \rightleftharpoons 3A^+ + B^{3-}$ ($1-\alpha, 3\alpha, \alpha$) | $4$ | $1 + 3\alpha$ | $\frac{M_{\text{normal}}}{1 + 3\alpha}$ |
| 5 | General electrolyte ($AB_{n-1}$ type) | One mole of solute giving $n$ ions | $AB_{n-1} \rightleftharpoons A^{(n-1)+} + (n-1)B^-$ ($1-\alpha, \alpha, (n-1)\alpha$) | $n$ | $1 + (n - 1)\alpha$ | $\frac{M_{\text{normal}}}{1 + (n - 1)\alpha}$ |

---

## Calculating $i$ for Association

Now consider the opposite case: $n$ molecules of solute $A$ combine to form a single associated species $(A)_n$ (for example, $n = 2$ for dimerisation, $n = 4$ for tetramerisation):

$$
nA \longrightarrow (A)_n
$$

Let $\alpha$ be the degree of association (the fraction of initial moles that associate) starting from $1\text{ mol}$ of $A$:
- **Initial moles:** $1$ mole of $A$, $0$ moles of $(A)_n$.
- **After association:** $1 - \alpha$ moles of unassociated $A$ remain, and $\frac{\alpha}{n}$ moles of $(A)_n$ are formed (since $n$ moles of $A$ make $1$ mole of $(A)_n$).

The total number of particles after association is $1 - \alpha + \frac{\alpha}{n}$. Dividing by the $1$ mole initially taken gives:

$$
i = 1 - \alpha + \frac{\alpha}{n} = 1 + \alpha\left(\frac{1}{n} - 1\right)
$$

Solving for the degree of association $\alpha$:

$$
\alpha = \frac{1 - i}{1 - \frac{1}{n}}
$$

Notice that because $n \ge 2$, $\frac{1}{n} - 1$ is negative, which guarantees $i < 1$ whenever association occurs ($\alpha > 0$).

---

## Modified Colligative Property Equations

Every standard colligative property equation assumes $i = 1$. Once we account for dissociation or association, we simply multiply the solute concentration term by $i$:

![Chemical potential versus temperature graph illustrating freezing point depression and boiling point elevation when a solute is added to a pure solvent](assets/boiling-point-elevation.webp)
*Figure: Adding a solute lowers the solvent's chemical potential curve, depressing the freezing point and elevating the boiling point effects scaled by the Van't Hoff factor i.*

1. **Relative lowering of vapour pressure:**

$$
\frac{P^\circ - P_s}{P^\circ} = i\chi_A \approx i\frac{n_A}{n_B} \quad (\text{for dilute solutions})
$$

2. **Elevation in boiling point:**

$$
\Delta T_b = i K_b m
$$

3. **Depression in freezing point:**

$$
\Delta T_f = i K_f m
$$

4. **Osmotic pressure:**

$$
\pi = i C R T = i \frac{n}{V} R T
$$

---

## Progressive Worked Examples

### Example 1: Mass of $\text{CaCl}_2$ for a Target Osmotic Pressure

Determine the amount of $\text{CaCl}_2$ ($i = 2.47$) dissolved in $2.5\text{ L}$ of water such that its osmotic pressure is $0.75\text{ atm}$ at $27^\circ\text{C}$.

**Idea / Strategy:** Use the modified osmotic pressure equation $\pi = i C R T$ with $C = \frac{w}{M \times V}$ to solve directly for the mass $w$ of $\text{CaCl}_2$.

**Step 1: List the given quantities and convert temperature to Kelvin.**
- $\pi = 0.75\text{ atm}$
- $i = 2.47$
- $V = 2.5\text{ L}$
- $T = 27^\circ\text{C} + 273 = 300\text{ K}$
- $R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$
- Molar mass of $\text{CaCl}_2$, $M = 40 + 2(35.5) = 111\text{ g mol}^{-1}$

**Step 2: Rearrange the osmotic pressure formula for $w$.**

$$
\pi = i\frac{n}{V}RT = i\frac{w}{MV}RT \implies w = \frac{\pi M V}{i R T}
$$

**Step 3: Substitute values and calculate.**

$$
w = \frac{0.75 \times 111 \times 2.5}{2.47 \times 0.0821 \times 300} = 3.42\text{ g}
$$

Therefore, the required amount of $\text{CaCl}_2$ is $3.42\text{ g}$.

---

### Example 2: Van't Hoff Factor and Dissociation Constant ($K_a$) of $\text{CH}_2\text{FCOOH}$

$19.5\text{ g}$ of $\text{CH}_2\text{FCOOH}$ is dissolved in $500\text{ g}$ of water. The depression in the freezing point of water observed is $1.0^\circ\text{C}$. Calculate the Van't Hoff factor and dissociation constant of fluoroacetic acid ($K_f = 1.86\text{ K kg mol}^{-1}$).

**Idea / Strategy:** First find the observed molar mass $(M_2)_{\text{obs}}$ from $\Delta T_f$, compare it with the normal molar mass $(M_2)_{\text{cal}}$ to get $i$, use $i = 1 + \alpha$ for a weak monoprotic acid to get $\alpha$, and finally compute $K_a = \frac{C\alpha^2}{1 - \alpha}$.

**Step 1: Calculate the observed molar mass $(M_2)_{\text{obs}}$.**
Given $w_1 = 500\text{ g}$, $w_2 = 19.5\text{ g}$, $K_f = 1.86\text{ K kg mol}^{-1}$, and $\Delta T_f = 1\text{ K}$:

$$
(M_2)_{\text{obs}} = \frac{K_f \times w_2 \times 1000}{\Delta T_f \times w_1} = \frac{1.86 \times 19.5 \times 1000}{1 \times 500} = 72.54\text{ g mol}^{-1}
$$

**Step 2: Calculate the normal (theoretical) molar mass and $i$.**

$$
(M_2)_{\text{cal}} = 14 + 19 + 12 + 16 + 16 + 1 = 78\text{ g mol}^{-1}
$$

$$
i = \frac{(M_2)_{\text{cal}}}{(M_2)_{\text{obs}}} = \frac{78}{72.54} = 1.0753
$$

**Step 3: Find the degree of dissociation $\alpha$.**
Fluoroacetic acid dissociates as a binary weak electrolyte:

$$
\text{CH}_2\text{FCOOH} \rightleftharpoons \text{CH}_2\text{FCOO}^- + \text{H}^+
$$

Since $n = 2$, $i = 1 + \alpha$:

$$
\alpha = i - 1 = 1.0753 - 1 = 0.0753
$$

**Step 4: Find the molar concentration $C$ and dissociation constant $K_a$.**
Taking the volume of the dilute aqueous solution as $500\text{ mL}$:

$$
C = \frac{19.5 \times 1000}{78 \times 500} = 0.5\text{ M}
$$

$$
K_a = \frac{[\text{CH}_2\text{FCOO}^-][\text{H}^+]}{[\text{CH}_2\text{FCOOH}]} = \frac{(C\alpha)(C\alpha)}{C(1 - \alpha)} = \frac{C\alpha^2}{1 - \alpha}
$$

$$
K_a = \frac{0.5 \times (0.0753)^2}{1 - 0.0753} = \frac{0.5 \times 0.00567}{0.9247} \approx 0.00307 = 3.07 \times 10^{-3}
$$

---

### Example 3: Molar Mass During 80% Tetramerisation

A certain substance $A$ tetramerises in water to the extent of $80\%$. A solution of $2.5\text{ g}$ of $A$ in $100\text{ g}$ of water lowers the freezing point by $0.3^\circ\text{C}$. Find the molar mass of $A$ ($K_f = 1.86\text{ K kg mol}^{-1}$).

**Idea / Strategy:** For tetramerisation, $n = 4$ and $\alpha = 0.8$. Find $i$ using the association formula, then substitute $i$ into $\Delta T_f = i K_f m$ to solve for the normal molar mass $m_B$.

**Step 1: Calculate the Van't Hoff factor $i$.**

$$
\alpha = \frac{1 - i}{1 - \frac{1}{n}} \implies 0.8 = \frac{1 - i}{1 - \frac{1}{4}} = \frac{1 - i}{0.75}
$$

$$
1 - i = 0.8 \times 0.75 = 0.6 \implies i = 0.4
$$

**Step 2: Use the freezing point depression equation to find $m_B$.**

$$
\Delta T_f = i \times K_f \times \frac{w_B \times 1000}{m_B \times w_A}
$$

$$
0.3 = 0.4 \times 1.86 \times \frac{2.5 \times 1000}{m_B \times 100}
$$

$$
m_B = \frac{0.4 \times 1.86 \times 25}{0.3} = 62\text{ g mol}^{-1}
$$

---

### Example 4: Determining the Formula of a Coordination Complex $\text{K}_x[\text{Fe(CN)}_6]$

The freezing point depression of $0.001\text{ m}$ $\text{K}_x[\text{Fe(CN)}_6]$ is $7.10 \times 10^{-3}\text{ K}$. Determine the value of $x$, given $K_f = 1.86\text{ K kg mol}^{-1}$ for water.

**Idea / Strategy:** Calculate $i$ from $\Delta T_f = i K_f m$. Since the solution is very dilute ($0.001\text{ m}$), treat the strong electrolyte as completely dissociated ($\alpha = 1$), so $i \approx n = x + 1$.

**Step 1: Find the Van't Hoff factor $i$.**

$$
\Delta T_f = i \times K_f \times m
$$

$$
7.10 \times 10^{-3} = i \times 1.86 \times 0.001 \implies i = \frac{7.10}{1.86} = 3.817
$$

**Step 2: Relate $i$ to $x$.**
Each formula unit of $\text{K}_x[\text{Fe(CN)}_6]$ dissociates into $x$ $\text{K}^+$ ions and $1$ $[\text{Fe(CN)}_6]^{x-}$ ion, so $n = x + 1$. Using $\alpha = 1$:

$$
\alpha = \frac{i - 1}{n - 1} \implies 1 = \frac{3.817 - 1}{(x + 1) - 1} \implies x = 2.817 \approx 3
$$

Therefore, the molecular formula of the compound is $\text{K}_3[\text{Fe(CN)}_6]$.

---

### Example 5: Isotonic Electrolyte vs. Non-Electrolyte Solutions (JEE 2004)

A $0.004\text{ M}$ solution of $\text{Na}_2\text{SO}_4$ is isotonic with a $0.010\text{ M}$ solution of glucose at the same temperature. Find the apparent degree of dissociation of $\text{Na}_2\text{SO}_4$.

**Idea / Strategy:** Isotonic solutions have equal osmotic pressure ($\pi_{\text{Na}_2\text{SO}_4} = \pi_{\text{glucose}}$) at the same temperature. Since $R$ and $T$ cancel, $i_{\text{Na}_2\text{SO}_4} C_{\text{Na}_2\text{SO}_4} = i_{\text{glucose}} C_{\text{glucose}}$ (with $i_{\text{glucose}} = 1$).

**Step 1: Equate osmotic pressures to find $i$ for $\text{Na}_2\text{SO}_4$.**

$$
\pi_{\text{Na}_2\text{SO}_4} = \pi_{\text{glucose}}
$$

$$
i \times 0.004 \times R T = 1 \times 0.010 \times R T \implies i = \frac{0.010}{0.004} = 2.5
$$

**Step 2: Calculate the degree of dissociation $\alpha$.**
$\text{Na}_2\text{SO}_4 \longrightarrow 2\text{Na}^+ + \text{SO}_4^{2-}$ gives $n = 3$, so $i = 1 + 2\alpha$:

$$
2.5 = 1 + 2\alpha \implies 2\alpha = 1.5 \implies \alpha = 0.75 \text{ or } 75\%
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Van't Hoff factor | $i = \frac{\text{Observed CP}}{\text{Calculated CP}} = \frac{M_{\text{normal}}}{M_{\text{obs}}}$ | Dimensionless ratio of effective to initial particles |
| Dissociation ($n$ ions) | $i = 1 + \alpha(n - 1)$ | $\alpha =$ degree of dissociation; $n =$ total ions per formula unit |
| Association ($n$-mer) | $i = 1 + \alpha\left(\frac{1}{n} - 1\right)$ | $\alpha =$ degree of association; $n =$ number of molecules combining |
| Relative lowering of VP | $\frac{P^\circ - P_s}{P^\circ} = i\chi_A$ | Dimensionless; $\chi_A =$ mole fraction of solute |
| Boiling point elevation | $\Delta T_b = i K_b m$ | $\Delta T_b$ in $\text{K}$ or $^\circ\text{C}$; $K_b$ in $\text{K kg mol}^{-1}$ |
| Freezing point depression | $\Delta T_f = i K_f m$ | $\Delta T_f$ in $\text{K}$ or $^\circ\text{C}$; $K_f$ in $\text{K kg mol}^{-1}$ |
| Osmotic pressure | $\pi = i C R T$ | $\pi$ in $\text{atm}$; $C$ in $\text{mol L}^{-1}$; $T$ in $\text{K}$ |

---

## Common Mistakes and JEE Traps

1. **Counting individual atoms inside a coordination complex ion**
   - **Wrong:** Treating $\text{K}_4[\text{Fe(CN)}_6]$ as yielding $4 + 1 + 6 = 11$ ions.
   - **Right:** The coordination sphere $[\text{Fe(CN)}_6]^{4-}$ does not break apart in water, so $\text{K}_4[\text{Fe(CN)}_6] \longrightarrow 4\text{K}^+ + [\text{Fe(CN)}_6]^{4-}$ gives $n = 5$.

2. **Using the dissociation formula for an association problem**
   - **Wrong:** Writing $i = 1 + \alpha(n - 1)$ when a solute dimerises or tetramerises.
   - **Right:** Always use $i = 1 + \alpha\left(\frac{1}{n} - 1\right)$ for association so that $i < 1$.

3. **Comparing boiling or freezing points using concentration ($m$ or $M$) alone**
   - **Wrong:** Concluding that $0.015\text{ M}$ glucose has a higher boiling point than $0.01\text{ M}$ $\text{Na}_2\text{SO}_4$ because $0.015 > 0.01$.
   - **Right:** Always compare the effective particle concentration $i \times m$. For $\text{Na}_2\text{SO}_4$, $i \times m = 3 \times 0.01 = 0.03$, which is double that of glucose ($1 \times 0.015 = 0.015$).

4. **Inverting the molar mass ratio in $i$**
   - **Wrong:** Writing $i = \frac{M_{\text{obs}}}{M_{\text{normal}}}$.
   - **Right:** Because colligative properties are inversely proportional to molar mass, $i = \frac{M_{\text{normal}}}{M_{\text{obs}}}$.

---

## Quick Check (Try It Yourself)

1. A solute $X$ dimerises in water to the extent of $60\%$. What is the Van't Hoff factor $i$ of the solution?

<details>
<summary>Show Answer & Explanation</summary>

For dimerisation, $n = 2$ and $\alpha = 0.60$. Using the association formula:

$$
i = 1 + \alpha\left(\frac{1}{n} - 1\right) = 1 + 0.60\left(\frac{1}{2} - 1\right) = 1 - 0.30 = 0.70
$$

</details>

2. Arrange the following aqueous solutions in increasing order of boiling point: $0.01\text{ M}$ $\text{Na}_2\text{SO}_4$, $0.01\text{ M}$ $\text{KNO}_3$, and $0.015\text{ M}$ urea (assume complete dissociation for electrolytes).

<details>
<summary>Show Answer & Explanation</summary>

Boiling point elevation $\Delta T_b = i K_b m$ is proportional to $i \times C$:
- Urea: $i \times C = 1 \times 0.015 = 0.015$
- $\text{KNO}_3$: $i \times C = 2 \times 0.01 = 0.020$
- $\text{Na}_2\text{SO}_4$: $i \times C = 3 \times 0.01 = 0.030$

Increasing order of boiling point: **$0.015\text{ M}$ urea $<$ $0.01\text{ M}$ $\text{KNO}_3$ $<$ $0.01\text{ M}$ $\text{Na}_2\text{SO}_4$**.

</details>

3. A $0.1\text{ m}$ aqueous solution of a ternary electrolyte $AB_2$ has a Van't Hoff factor $i = 2.6$. What is its percentage dissociation?

<details>
<summary>Show Answer & Explanation</summary>

For a ternary electrolyte $AB_2$, $n = 3$, so $i = 1 + 2\alpha$:

$$
2.6 = 1 + 2\alpha \implies 2\alpha = 1.6 \implies \alpha = 0.80 \text{ or } 80\%
$$

</details>

