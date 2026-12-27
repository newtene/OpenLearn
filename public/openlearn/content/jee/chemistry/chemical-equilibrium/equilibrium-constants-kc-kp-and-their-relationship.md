## Introduction

Imagine a busy highway toll plaza where cars enter a bridge at the exact same rate that cars exit on the other side. Even though individual cars are constantly moving, the total number of cars on the bridge at any moment stays steady. A reversible chemical reaction behaves in the exact same way once it reaches **chemical equilibrium**: forward and backward reactions continue at equal rates, so macroscopic properties like pressure, temperature, and composition stop changing.

To compare reactions or predict how much product we get at equilibrium, we need a single number that captures the balance between products and reactants. That number is the **equilibrium constant**, expressed either in terms of molar concentrations ($K_C$) or partial pressures ($K_P$). Understanding how to write $K_C$ and $K_P$, track their units, and convert between them using $K_P = K_C(RT)^{\Delta n_g}$ is essential for solving gas-phase and heterogeneous equilibrium problems.

**Prerequisites:** You should be comfortable with balancing chemical equations, molar concentration ($\text{mol/L}$ or $\text{M}$), partial pressure and mole fraction ($P_i = X_i P_T$), and the ideal gas law ($PV = nRT$).

---

## The Equilibrium Law (Law of Chemical Equilibrium)

When a reversible reaction reaches equilibrium at a fixed temperature, the concentrations of reactants and products settle into a fixed ratio regardless of how much reactant or product you started with.

![Plot of concentration versus time showing reactant and product concentrations leveling off at chemical equilibrium](assets/chemical-equilibrium-conc.webp)
*Figure: Concentration versus time for a reversible reaction reaching chemical equilibrium, where concentrations become constant.*

At a given temperature, the product of the molar concentrations of the products, each raised to its stoichiometric coefficient in the balanced chemical equation, divided by the product of the molar concentrations of the reactants, each raised to its stoichiometric coefficient, has a constant value. This principle is the **Equilibrium Law** (or **Law of Chemical Equilibrium**), and the constant is called the **equilibrium constant** ($K_{\text{eq}}$).

Consider a general reversible gas-phase reaction:

$$
m_1 A + m_2 B \rightleftharpoons n_1 C + n_2 D
$$

Depending on whether we measure amounts using molar concentrations or partial pressures, we define two forms of the equilibrium constant.

### Concentration Equilibrium Constant ($K_C$)

$K_C$ is defined for reactions in both the **gas phase** and the **solution phase**, using equilibrium molar concentrations ($\text{mol/L}$ or $\text{M}$):

$$
K_C = \frac{[C]^{n_1}[D]^{n_2}}{[A]^{m_1}[B]^{m_2}}
$$

Here, $[A], [B], [C], [D]$ denote the molar concentrations of $A, B, C, D$ at equilibrium.

### Pressure Equilibrium Constant ($K_P$)

$K_P$ is defined specifically for reactions in the **gas phase**, using equilibrium partial pressures:

$$
K_P = \frac{(P_C)^{n_1}(P_D)^{n_2}}{(P_A)^{m_1}(P_B)^{m_2}}
$$

Here, $P_A, P_B, P_C, P_D$ denote the partial pressures of $A, B, C, D$ at equilibrium.

---

## Units of $K_C$ and $K_P$

Because $K_C$ and $K_P$ are ratios of concentrations or pressures raised to stoichiometric powers, their units depend on the difference between the total powers in the numerator and the denominator.

Let us define the change in gaseous stoichiometric coefficients, $\Delta n_g$:

$$
\Delta n_g = (\text{sum of stoichiometric coefficients of gaseous products}) - (\text{sum of stoichiometric coefficients of gaseous reactants})
$$

For a general gaseous reaction $aA(g) \rightleftharpoons bB(g)$:

- When molar concentrations are substituted in $\text{mol/L}$ (or $\text{M}$):

$$
\text{Unit of } K_C = \left(\frac{\text{mol}}{\text{L}}\right)^{\Delta n_g} = \text{M}^{\Delta n_g}
$$

- When partial pressures are substituted in $\text{atm}$, $\text{bar}$, $\text{kPa}$, or $\text{Pa}$:

$$
\text{Unit of } K_P = (\text{atm})^{\Delta n_g} \text{ or } (\text{bar})^{\Delta n_g} \text{ or } (\text{Pa})^{\Delta n_g}
$$

If $\Delta n_g = 0$, the exponents in the numerator and denominator cancel out, so $K_C$ and $K_P$ have **no unit**.

### Expressions and Units for Standard Reactions

Note that pure solids (and pure liquids) are omitted from $K_C$ and $K_P$ expressions because their concentrations remain constant.

| Reaction | $\Delta n_g$ | $K_C$ Expression & Unit | $K_P$ Expression & Unit |
| :--- | :--- | :--- | :--- |
| $H_2(g) + I_2(g) \rightleftharpoons 2HI(g)$ | $2 - (1 + 1) = 0$ | $K_C = \frac{[HI]^2}{[H_2][I_2]}$, no unit ($\text{M}^0$) | $K_P = \frac{P_{HI}^2}{P_{H_2} P_{I_2}}$, no unit ($\text{atm}^0$) |
| $N_2O_4(g) \rightleftharpoons 2NO_2(g)$ | $2 - 1 = 1$ | $K_C = \frac{[NO_2]^2}{[N_2O_4]}$, $\text{mol/L}$ | $K_P = \frac{P_{NO_2}^2}{P_{N_2O_4}}$, $\text{atm}$ |
| $CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)$ | $1 - 0 = 1$ | $K_C = [CO_2]$, $\text{mol/L}$ | $K_P = P_{CO_2}$, $\text{atm}$ |

---

## Standard State (Thermodynamic) Equilibrium Constants: $K_C^\circ$ and $K_P^\circ$

In thermodynamics, we often want equilibrium constants to be completely dimensionless numbers (for example, when taking $\ln K$ in $\Delta G^\circ = -RT \ln K$). To achieve this, every concentration or partial pressure is divided by its **standard state** value:

- **Standard state for a pure gas:** $1\text{ bar}$. Thus, a pressure of $4\text{ bar}$ becomes $\frac{4\text{ bar}}{1\text{ bar}} = 4$ (dimensionless).
- **Standard state for a solution:** $1\text{ M}$. Thus, a concentration of $3\text{ M}$ becomes $\frac{3\text{ M}}{1\text{ M}} = 3$ (dimensionless).

When expressed relative to these standard states, the constants are called **standard state equilibrium constants** or **thermodynamic equilibrium constants**, denoted $K_C^\circ$ and $K_P^\circ$. Both $K_C^\circ$ and $K_P^\circ$ are **dimensionless**, but they have different numerical values because they use different standard states ($1\text{ M}$ vs. $1\text{ bar}$).

For example, consider the heterogeneous equilibrium $A(s) \rightleftharpoons B(s) + C(g)$:

- $K_C = [C]$ (with units $\text{mol/L}$), whereas $K_C^\circ = \frac{[C]}{1\text{ M}}$ (dimensionless).
- $K_P = P_C$ (with units $\text{bar}^1$), whereas $K_P^\circ = \frac{P_C}{1\text{ bar}}$ (dimensionless).

---

## Derivation of the Relationship Between $K_P$ and $K_C$

Since both $K_P$ and $K_C$ describe the same equilibrium state of a gas-phase reaction, we can convert directly between them using the ideal gas law.

### Step 1: Write $K_C$ and $K_P$ for a general gas-phase reaction

Consider the reversible reaction:

$$
aA(g) + bB(g) \rightleftharpoons cC(g) + dD(g)
$$

The concentration equilibrium constant is:

$$
K_C = \frac{[C]^c [D]^d}{[A]^a [B]^b}
$$

The pressure equilibrium constant is:

$$
K_P = \frac{P_C^c P_D^d}{P_A^a P_B^b}
$$

### Step 2: Express partial pressure in terms of molar concentration

Assuming all gaseous components behave ideally, the ideal gas equation for species $i$ is $P_i V = n_i R T$. Dividing both sides by volume $V$ gives:

$$
P_i = \left(\frac{n_i}{V}\right) RT = C_i RT = [i]RT
$$

Therefore, for each gas in the mixture:

$$
P_A = [A]RT, \quad P_B = [B]RT, \quad P_C = [C]RT, \quad P_D = [D]RT
$$

### Step 3: Substitute into $K_P$ and simplify

Substituting these partial pressures into the $K_P$ expression:

$$
K_P = \frac{([C]RT)^c ([D]RT)^d}{([A]RT)^a ([B]RT)^b}
$$

Separating the concentration terms from the $(RT)$ terms:

$$
K_P = \frac{[C]^c [D]^d}{[A]^a [B]^b} \times (RT)^{(c + d) - (a + b)}
$$

Recognizing the first fraction as $K_C$ and defining $\Delta n_g = (c + d) - (a + b)$:

$$
K_P = K_C (RT)^{\Delta n_g}
$$

### Comparing $K_P$ and $K_C$ Across Cases

When using $K_P$ in $\text{atm}$ and $K_C$ in $\text{M}$ ($\text{mol/L}$), use $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$. Notice that $RT = 1$ when $T = \frac{1}{R} = \frac{1}{0.0821} \approx 12.2\text{ K}$.

| Condition on $\Delta n_g$ | Effect of $RT$ | Comparison | Example |
| :--- | :--- | :--- | :--- |
| $\Delta n_g = 0$ | $(RT)^0 = 1$ | $K_P = K_C$ (always) | $N_2(g) + O_2(g) \rightleftharpoons 2NO(g)$ |
| $\Delta n_g > 0$ | $RT > 1$ ($T > 12.2\text{ K}$) | $K_P > K_C$ | $PCl_5(g) \rightleftharpoons PCl_3(g) + Cl_2(g)$ ($\Delta n_g = 1$) |
| $\Delta n_g > 0$ | $RT < 1$ ($T < 12.2\text{ K}$) | $K_P < K_C$ | $PCl_5(g) \rightleftharpoons PCl_3(g) + Cl_2(g)$ ($\Delta n_g = 1$) |
| $\Delta n_g < 0$ | $RT > 1$ ($T > 12.2\text{ K}$) | $K_P < K_C$ | $N_2(g) + 3H_2(g) \rightleftharpoons 2NH_3(g)$ ($\Delta n_g = -2$) |
| $\Delta n_g < 0$ | $RT < 1$ ($T < 12.2\text{ K}$) | $K_P > K_C$ | $N_2(g) + 3H_2(g) \rightleftharpoons 2NH_3(g)$ ($\Delta n_g = -2$) |
| Any $\Delta n_g$ | $RT = 1$ ($T = \frac{1}{R} \approx 12.2\text{ K}$) | $K_P = K_C$ | Any gaseous equilibrium |

---

## Progressive Worked Examples

### Example 1: Finding $K_P$ and $K_C$ from Mole Fractions and Total Pressure

For the equilibrium $C(s) + O_2(g) \rightleftharpoons CO_2(g)$, the equilibrium mixture contains $5\text{ mol}$ of $O_2$ and $10\text{ mol}$ of $CO_2$. Find $K_P$ and $K_C$.

**Idea / Strategy:** Omit the solid $C(s)$ from the equilibrium expressions. Express each gas's partial pressure as $P_i = X_i P_T$ using the total gaseous moles $n_T = 5 + 10 = 15$, then use $K_P = K_C (RT)^{\Delta n_g}$ to find $K_C$.

Total gaseous moles at equilibrium:

$$
n_T = n_{O_2} + n_{CO_2} = 5 + 10 = 15\text{ mol}
$$

Partial pressures in terms of total pressure $P_T$:

$$
P_{CO_2} = X_{CO_2} P_T = \frac{10}{15} P_T, \qquad P_{O_2} = X_{O_2} P_T = \frac{5}{15} P_T
$$

Substitute into the $K_P$ expression (omitting solid carbon):

$$
K_P = \frac{P_{CO_2}}{P_{O_2}} = \frac{\frac{10}{15} P_T}{\frac{5}{15} P_T} = 2
$$

Now find $\Delta n_g = 1 - 1 = 0$. Using $K_P = K_C (RT)^{\Delta n_g}$:

$$
K_C = \frac{K_P}{(RT)^0} = 2
$$

---

### Example 2: Calculating $K_C$ from $K_P$

Find the value of $K_C$ for each of the following equilibria from the given $K_P$ value:

- (a) $2NOCl(g) \rightleftharpoons 2NO(g) + Cl_2(g)$; $K_P = 1.8 \times 10^{-2}\text{ atm}$ at $600\text{ K}$
- (b) $CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)$; $K_P = 167\text{ atm}$ at $1173\text{ K}$

**Idea / Strategy:** Determine $\Delta n_g$ using only gaseous species, then rearrange $K_P = K_C(RT)^{\Delta n_g}$ to solve for $K_C$ using $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$.

For **(a)** $2NOCl(g) \rightleftharpoons 2NO(g) + Cl_2(g)$:

$$
\Delta n_g = (2 + 1) - 2 = 1
$$

$$
K_P = K_C (RT)^1 \implies K_C = \frac{K_P}{RT} = \frac{1.8 \times 10^{-2}}{0.0821 \times 600} = 3.65 \times 10^{-4}\text{ M}
$$

For **(b)** $CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)$ (solids are excluded from $\Delta n_g$):

$$
\Delta n_g = 1 - 0 = 1
$$

$$
K_P = K_C (RT)^1 \implies K_C = \frac{K_P}{RT} = \frac{167}{0.0821 \times 1173} = 1.734\text{ M}
$$

---

### Example 3: Calculating $K_P$ for Ammonia Synthesis

A mixture of $N_2$ and $H_2$ in a $1:3$ molar ratio is allowed to reach equilibrium at a total pressure of $30\text{ atm}$:

$$
N_2(g) + 3H_2(g) \rightleftharpoons 2NH_3(g)
$$

If the equilibrium mixture contains $20\%$ $NH_3$ by mole, calculate $K_P$.

**Idea / Strategy:** Set up an initial-and-equilibrium mole table starting with $a$ moles of $N_2$ and $3a$ moles of $H_2$. Use the mole fraction of $NH_3$ ($0.20$) to find $x$ in terms of $a$, compute each partial pressure via $P_i = X_i P_T$, and substitute into $K_P$.

Let initial moles of $N_2$ be $a$ and $H_2$ be $3a$. If $x$ moles of $N_2$ react:

| Species | $N_2(g)$ | $H_2(g)$ | $NH_3(g)$ |
| :--- | :--- | :--- | :--- |
| Initial moles | $a$ | $3a$ | $0$ |
| Equilibrium moles | $a - x$ | $3(a - x)$ | $2x$ |

Total moles at equilibrium:

$$
n_T = (a - x) + 3(a - x) + 2x = 4a - 2x
$$

Given that the mole fraction of $NH_3$ is $X_{NH_3} = 0.20$:

$$
\frac{2x}{4a - 2x} = 0.20 \implies 2x = 0.8a - 0.4x \implies 2.4x = 0.8a \implies x = \frac{a}{3}
$$

Now find the equilibrium mole fractions and partial pressures at $P_T = 30\text{ atm}$:

$$
P_{NH_3} = X_{NH_3} P_T = 0.20 \times 30 = 6\text{ atm}
$$

$$
P_{N_2} = \frac{a - x}{4a - 2x} \times 30 = \frac{2a/3}{10a/3} \times 30 = 0.20 \times 30 = 6\text{ atm}
$$

$$
P_{H_2} = \frac{3(a - x)}{4a - 2x} \times 30 = 0.60 \times 30 = 18\text{ atm}
$$

Substitute into the $K_P$ expression:

$$
K_P = \frac{P_{NH_3}^2}{P_{N_2} \cdot P_{H_2}^3} = \frac{6^2}{6 \times 18^3} = \frac{6}{5832} \approx 1.03 \times 10^{-3}\text{ atm}^{-2}
$$

---

### Example 4: Comparing $K_P$ and $K_C$ for $PCl_5$ Dissociation

For the reaction $PCl_5(g) \rightleftharpoons PCl_3(g) + Cl_2(g)$, which relation holds: (A) $K_P = K_C$, (B) $K_P > K_C$, (C) $K_P < K_C$, or (D) any of these, depending on temperature?

**Idea / Strategy:** Calculate $\Delta n_g$ and check how the value of $RT$ relative to $1$ depends on temperature $T$, keeping in mind the crossover temperature $T = 1/R \approx 12.2\text{ K}$.

Here, $\Delta n_g = (1 + 1) - 1 = 1$, so:

$$
K_P = K_C (RT)^1
$$

The comparison between $K_P$ and $K_C$ depends on whether $RT$ is greater than, equal to, or less than $1$:

- At $T = \frac{1}{R} = \frac{1}{0.0821} \approx 12.2\text{ K}$, $RT = 1$, so $K_P = K_C$.
- For $T > 12.2\text{ K}$ (including room temperature), $RT > 1$, so $K_P > K_C$.
- For $T < 12.2\text{ K}$, $RT < 1$, so $K_P < K_C$.

Therefore, **(D) any of these, depending on temperature** is correct. (If option D were absent, option B would be chosen because $12.2\text{ K}$ is far below room temperature.)

---

### Example 5: Identifying Reactions Where $K_P > K_C$ at $298\text{ K}$

For which of the following reactions is $K_P > K_C$ at $25^\circ\text{C}$ ($298\text{ K}$)?

- (a) $H_2(g) + I_2(g) \rightleftharpoons 2HI(g)$
- (b) $H_2(g) + I_2(s) \rightleftharpoons 2HI(g)$
- (c) $N_2(g) + 3H_2(g) \rightleftharpoons 2NH_3(g)$
- (d) $N_2O_4(g) \rightleftharpoons 2NO_2(g)$
- (e) $CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)$

**Idea / Strategy:** At $298\text{ K}$, $RT = 0.0821 \times 298 \approx 24.47 > 1$. Therefore, $K_P > K_C$ whenever $\Delta n_g > 0$. Count only gaseous moles on each side.

- (a) $\Delta n_g = 2 - (1 + 1) = 0 \implies K_P = K_C$
- (b) $\Delta n_g = 2 - 1 = +1 > 0 \implies K_P > K_C$ (solid $I_2$ is excluded)
- (c) $\Delta n_g = 2 - (1 + 3) = -2 < 0 \implies K_P < K_C$
- (d) $\Delta n_g = 2 - 1 = +1 > 0 \implies K_P > K_C$
- (e) $\Delta n_g = 1 - 0 = +1 > 0 \implies K_P > K_C$ (solids $CaCO_3$ and $CaO$ are excluded)

Thus, $K_P > K_C$ for **(b), (d), and (e)**.

---

### Example 6: Finding $K_C$ When $\Delta n_g$ Is Given Implicitly by Units

For a gaseous reaction, $K_P = 0.4\text{ atm}^3$ at $27^\circ\text{C}$. Calculate $K_C$.

**Idea / Strategy:** Read $\Delta n_g$ directly from the exponent of $\text{atm}$ in the unit of $K_P$, convert $27^\circ\text{C}$ to Kelvin ($300\text{ K}$), and solve $K_P = K_C(RT)^{\Delta n_g}$.

From the unit $\text{atm}^3$, we have $\Delta n_g = 3$. The temperature is $T = 27 + 273 = 300\text{ K}$.

$$
K_P = K_C (RT)^3
$$

$$
0.4 = K_C (0.0821 \times 300)^3 = K_C (24.63)^3
$$

$$
K_C = \frac{0.4}{14941.4} \approx 2.68 \times 10^{-5}\text{ M}^3
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Concentration Equilibrium Constant | $K_C = \frac{[C]^{n_1}[D]^{n_2}}{[A]^{m_1}[B]^{m_2}}$ | Gas and solution phases; units $(\text{mol/L})^{\Delta n_g}$ or $\text{M}^{\Delta n_g}$ |
| Pressure Equilibrium Constant | $K_P = \frac{P_C^{n_1} P_D^{n_2}}{P_A^{m_1} P_B^{m_2}}$ | Gas phase only; units $(\text{atm})^{\Delta n_g}$, $(\text{bar})^{\Delta n_g}$, or $(\text{Pa})^{\Delta n_g}$ |
| Change in Gaseous Moles | $\Delta n_g = \sum n_{\text{gaseous products}} - \sum n_{\text{gaseous reactants}}$ | Pure solids and liquids are excluded; unitless |
| Standard State Constants | $K_C^\circ$ (ref. $1\text{ M}$), $K_P^\circ$ (ref. $1\text{ bar}$) | Dimensionless thermodynamic equilibrium constants |
| $K_P$–$K_C$ Relationship | $K_P = K_C (RT)^{\Delta n_g}$ | $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$ when $P$ is in $\text{atm}$ and $C$ in $\text{M}$ |

---

## Common Mistakes and JEE Traps

1. **Counting solids or liquids in $\Delta n_g$:**
   - *Wrong:* For $H_2(g) + I_2(s) \rightleftharpoons 2HI(g)$, taking $\Delta n_g = 2 - (1 + 1) = 0$.
   - *Right:* Only gaseous species count, so $\Delta n_g = 2 - 1 = 1$.

2. **Assuming $K_P > K_C$ whenever $\Delta n_g > 0$ at all temperatures:**
   - *Wrong:* Claiming $K_P$ is always greater than $K_C$ for $PCl_5(g) \rightleftharpoons PCl_3(g) + Cl_2(g)$.
   - *Right:* $K_P > K_C$ only when $RT > 1$ (i.e., $T > 1/R \approx 12.2\text{ K}$); at $T < 12.2\text{ K}$, $K_P < K_C$.

3. **Assuming $K_C^\circ$ and $K_P^\circ$ have the same numerical value:**
   - *Wrong:* Treating $K_C^\circ = K_P^\circ$ because both are dimensionless.
   - *Right:* Both are dimensionless, but their numerical values differ because they use different standard states ($1\text{ M}$ vs. $1\text{ bar}$).

4. **Using Celsius instead of Kelvin in $K_P = K_C(RT)^{\Delta n_g}$:**
   - *Wrong:* Substituting $T = 27$ for $27^\circ\text{C}$.
   - *Right:* Always convert to absolute temperature in Kelvin ($T = 27 + 273 = 300\text{ K}$).

---

## Quick Check (Try It Yourself)

1. Write the expressions and units for $K_C$ and $K_P$ for the reaction $N_2O_4(g) \rightleftharpoons 2NO_2(g)$.

<details>
<summary>Show Answer & Explanation</summary>

Here, all species are gases and $\Delta n_g = 2 - 1 = 1$.

$$
K_C = \frac{[NO_2]^2}{[N_2O_4]} \quad \text{(unit: mol/L or M)}
$$

$$
K_P = \frac{P_{NO_2}^2}{P_{N_2O_4}} \quad \text{(unit: atm, bar, or Pa)}
$$

</details>

2. At what temperature (in Kelvin) is $K_P = K_C$ for a reaction with $\Delta n_g \neq 0$ (when $K_P$ is in $\text{atm}$ and $K_C$ is in $\text{M}$)?

<details>
<summary>Show Answer & Explanation</summary>

From $K_P = K_C(RT)^{\Delta n_g}$, when $\Delta n_g \neq 0$, we get $K_P = K_C$ only if $RT = 1$:

$$
T = \frac{1}{R} = \frac{1}{0.0821} \approx 12.2\text{ K}
$$

</details>

3. For the equilibrium $2NOCl(g) \rightleftharpoons 2NO(g) + Cl_2(g)$ at $600\text{ K}$, $K_P = 1.8 \times 10^{-2}\text{ atm}$. What is $K_C$?

<details>
<summary>Show Answer & Explanation</summary>

Here, $\Delta n_g = (2 + 1) - 2 = 1$. Using $K_P = K_C(RT)^1$ with $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$:

$$
K_C = \frac{K_P}{RT} = \frac{1.8 \times 10^{-2}}{0.0821 \times 600} = 3.65 \times 10^{-4}\text{ M}
$$

</details>

