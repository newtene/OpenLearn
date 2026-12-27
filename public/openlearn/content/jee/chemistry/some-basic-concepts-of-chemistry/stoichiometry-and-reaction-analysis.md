## Introduction

Imagine baking a batch of pancakes where the recipe calls for $2$ cups of flour and $1$ egg to make $4$ pancakes. If you have $6$ cups of flour, you immediately know you need $3$ eggs and will end up with $12$ pancakes. Chemistry works on the exact same principle. Whether a chemist is manufacturing medicines in a laboratory, designing a catalytic converter to control air pollution, or analyzing combustion gases, they need a reliable way to predict **how much** reactant is consumed and **how much** product is formed.

That quantitative bookkeeping of chemical reactions is called **stoichiometry**.

### Prerequisites

Before diving into reaction analysis, make sure you are comfortable with three foundational ideas:

- **The mole concept:** $1\text{ mol}$ of any substance contains $N_A = 6.022 \times 10^{23}$ particles.
- **Molar mass ($M$):** The mass of $1\text{ mol}$ of a substance in grams ($\text{g/mol}$), so $n = \frac{\text{Given mass}}{\text{Molar mass}}$.
- **Molar volume at STP:** Under Standard Temperature and Pressure ($273.15\text{ K}$ and $1\text{ bar}$), $1\text{ mol}$ of an ideal gas occupies $22.7\text{ L}$, so $n = \frac{V_{\text{STP}}}{22.7\text{ L}}$.

---

## Balanced Chemical Equations and Stoichiometric Coefficients

**Stoichiometry** is the calculation of the amounts of reactants and products involved in a chemical reaction. Every stoichiometric calculation begins with a **balanced chemical equation**, which contains an equal number of atoms of each element on both the reactant and product sides.

![IUPAC diagram defining stoichiometry and general stoichiometric equation aA + bB to yY + zZ](assets/iupac-stoichiometry.webp)
*Figure: IUPAC illustration of a general stoichiometric equation showing how stoichiometric coefficients relate the moles of reactants and products.*

The numbers written in front of the chemical formulas in a balanced equation are called **stoichiometric coefficients (S.C.)**. They tell us the exact ratio in which moles of reactants react and moles of products form.

### Six Ways to Read a Balanced Equation

Consider the formation of water vapor from hydrogen and oxygen gases:

$$
2\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\text{H}_2\text{O}(g)
$$

Because the coefficients are $2$, $1$, and $2$, we can interpret this single equation in six different ways depending on what we are measuring:

| Interpretation | $\text{H}_2(g)$ | $\text{O}_2(g)$ | $\text{H}_2\text{O}(g)$ |
| :--- | :--- | :--- | :--- |
| 1. Moles | $2\text{ moles}$ | $1\text{ mole}$ | $2\text{ moles}$ |
| 2. Number of molecules (in $N_A$) | $2N_A\text{ molecules}$ | $N_A\text{ molecules}$ | $2N_A\text{ molecules}$ |
| 3. Individual molecules | $2\text{ molecules}$ | $1\text{ molecule}$ | $2\text{ molecules}$ |
| 4. Volume (at constant $P$ and $T$) | $2\text{ volumes}$ | $1\text{ volume}$ | $2\text{ volumes}$ |
| 5. Pressure (at constant $V$ and $T$) | $2\text{ atm}$ | $1\text{ atm}$ | $2\text{ atm}$ |
| 6. Mass | $4\text{ g}$ | $32\text{ g}$ | $36\text{ g}$ |

Notice a crucial detail in row 6: masses do **not** follow the $2 : 1 : 2$ ratio ($4\text{ g} : 32\text{ g} : 36\text{ g}$), because each substance has a different molar mass. However, total mass is conserved ($4\text{ g} + 32\text{ g} = 36\text{ g}$). Stoichiometric coefficients directly govern **moles** (and, for gases under identical conditions, volumes and pressures), not masses.

---

## The Fundamental Mole-to-Coefficient Relation

To connect any reactant to any product or two reactants to each other we divide the number of moles of each species by its own stoichiometric coefficient. Think of this as finding "how many times the recipe is being run."

If a recipe requires $2$ cups of flour and you have $6$ cups, dividing $6 / 2 = 3$ tells you that you are running $3$ batches. Every other ingredient and product scales by that same factor of $3$.

In general, for any reactant $R$ and product $P$ in a balanced chemical reaction:

$$
\frac{n_R}{\text{S.C.}_R} = \frac{n_P}{\text{S.C.}_P}
$$

where $n_R$ is the number of moles of reactant reacted, $\text{S.C.}_R$ is the stoichiometric coefficient of that reactant, $n_P$ is the number of moles of product formed, and $\text{S.C.}_P$ is the stoichiometric coefficient of that product.

### Mole Relations for a General Reaction

Consider a general balanced chemical equation:

$$
aA + bB \rightarrow cC + dD
$$

Applying the mole-to-coefficient relation across every species gives:

$$
\frac{\text{moles of } A \text{ reacting}}{a} = \frac{\text{moles of } B \text{ reacting}}{b} = \frac{\text{moles of } C \text{ produced}}{c} = \frac{\text{moles of } D \text{ produced}}{d}
$$

If $n_A$ moles of $A$ react completely, we can immediately solve for every other species in terms of $n_A$:

- Moles of $B$ consumed:

$$
n_B = n_A \times \frac{b}{a}
$$

- Moles of $C$ produced:

$$
n_C = n_A \times \frac{c}{a}
$$

- Moles of $D$ produced:

$$
n_D = n_A \times \frac{d}{a}
$$

---

## Reaction Analysis Pathway

No matter whether a problem gives you mass or gas volume, the **mole** is always the central bridge between reactants and products:

```mermaid
flowchart LR
    A["Mass of Reactant (m_R)"] -->|"Divide by M_R"| B["Moles of Reactant (n_R)"]
    C["Volume of Gas Reactant (V_R)"] -->|"Divide by 22.7 L at STP or use RT/P"| B
    B -->|"Use n_R / S.C._R = n_P / S.C._P"| D["Moles of Product (n_P)"]
    D -->|"Multiply by M_P"| E["Mass of Product (m_P)"]
    D -->|"Multiply by 22.7 L at STP or RT/P"| F["Volume of Gas Product (V_P)"]
```

Depending on what is given and what is asked, stoichiometric problems fall into three classic categories: **Mass-Mass**, **Mass-Volume**, and **Volume-Volume** analysis.

---

## Mass-Mass Analysis

**Mass-mass analysis** relates the mass of one species (reactant or product) to the mass of another species involved in the chemical reaction.

### The 4-Step General Method

### Step 1: Write the balanced chemical equation
Write down the balanced molecular equation for the chemical change so that the stoichiometric coefficients are known.

### Step 2: Note the theoretical relative masses
Write down the relative masses (molar masses multiplied by coefficients) of the reactants and products below their respective formulas. These represent the theoretical mass ratios.

### Step 3: Convert the given mass to moles
Calculate the number of moles below the formula of the given species using $n = \frac{\text{Mass}}{\text{Molar mass}}$.

### Step 4: Apply mole correlation to find the unknown mass
Use the mole-to-stoichiometric-coefficient relation (through the unitary method or proportionality) to find the moles of the unknown species, then multiply by its molar mass to get the required mass.

### General Calculation Table for $aA + bB \rightarrow cC$

Suppose $W_A\text{ g}$ of reactant $A$ (molar mass $M_A$) reacts completely to form product $C$ (molar mass $M_C$), and we want to find the mass $W_C$ formed:

| Quantity | Reactant $A$ | Product $C$ |
| :--- | :--- | :--- |
| Balanced equation | $aA$ | $cC$ |
| Given / Required mass | $W_A\text{ g}$ | $W_C = \left(\frac{c}{a}\right)\frac{W_A}{M_A} M_C\text{ g}$ |
| Moles | $\frac{W_A}{M_A}\text{ moles}$ | $\left(\frac{c}{a}\right)\frac{W_A}{M_A}\text{ moles}$ |

### Example 1: Mass of $\text{CaO}$ from Heating $\text{CaCO}_3$

**Question:** What mass of $\text{CaO}$ is formed by heating $50\text{ g}$ of $\text{CaCO}_3$ in air? (Molar masses: $\text{CaCO}_3 = 100\text{ g/mol}$, $\text{CaO} = 56\text{ g/mol}$)

**Idea / Strategy:** Write the balanced decomposition equation for calcium carbonate, convert $50\text{ g}$ of $\text{CaCO}_3$ to moles, use the $1:1$ mole ratio to find moles of $\text{CaO}$, and multiply by the molar mass of $\text{CaO}$.

**Step 1:** Write the balanced chemical equation:

$$
\text{CaCO}_3(s) \rightarrow \text{CaO}(s) + \text{CO}_2(g)
$$

**Step 2:** Calculate the moles of $\text{CaCO}_3$ heated:

$$
n_{\text{CaCO}_3} = \frac{50\text{ g}}{100\text{ g/mol}} = \frac{1}{2}\text{ mol}
$$

**Step 3:** Use the stoichiometric ratio ($1\text{ mol CaCO}_3$ gives $1\text{ mol CaO}$):

$$
n_{\text{CaO}} = \frac{1}{2}\text{ mol}
$$

**Step 4:** Convert moles of $\text{CaO}$ to mass:

$$
W_{\text{CaO}} = \frac{1}{2}\text{ mol} \times 56\text{ g/mol} = 28\text{ g}
$$

---

## Mass-Volume Analysis

**Mass-volume analysis** establishes the relationship between the mass of a species (reactant or product) and the volume of a gaseous species (reactant or product) involved in a chemical reaction.

Once you find the moles of the gas using the fundamental mole-to-coefficient relation, you convert moles to volume at STP using the standard molar volume ($22.7\text{ L/mol}$):

$$
V_{\text{STP}} = n_{\text{gas}} \times 22.7\text{ L}
$$

### Example 2: Volume of $\text{CO}_2$ at STP from Heating $\text{CaCO}_3$

**Question:** Find the volume of $\text{CO}_2$ at STP formed by heating $200\text{ g}$ of $\text{CaCO}_3$. (Molar mass of $\text{CaCO}_3 = 100\text{ g/mol}$)

**Idea / Strategy:** Balance the decomposition reaction, convert the mass of $\text{CaCO}_3$ into moles, find the moles of $\text{CO}_2$ using the $1:1$ coefficient ratio, and multiply by $22.7\text{ L}$ (the molar volume of an ideal gas at STP).

**Step 1:** Write the balanced chemical equation:

$$
\text{CaCO}_3(s) \rightarrow \text{CaO}(s) + \text{CO}_2(g)
$$

**Step 2:** Calculate the moles of $\text{CaCO}_3$:

$$
n_{\text{CaCO}_3} = \frac{200\text{ g}}{100\text{ g/mol}} = 2\text{ mol}
$$

**Step 3:** Determine the moles of $\text{CO}_2$ produced:

Since $1\text{ mol}$ of $\text{CaCO}_3$ produces $1\text{ mol}$ of $\text{CO}_2$:

$$
n_{\text{CO}_2} = 2\text{ mol}
$$

**Step 4:** Calculate the volume of $\text{CO}_2$ at STP:

$$
V_{\text{CO}_2} = 2\text{ mol} \times 22.7\text{ L/mol} = 45.4\text{ L}
$$

---

## Volume-Volume Analysis (Gay-Lussac's Law)

**Volume-volume analysis** relates the volume of one gaseous species (reactant or product) directly to the volume of another gaseous species in the same reaction.

![Diagram illustrating Gay-Lussac's law of combining volumes for 3 volumes H2 + 1 volume N2 forming 2 volumes NH3](assets/law-of-combining-volumes.webp)
*Figure: Gay-Lussac's law of combining volumes: at constant temperature and pressure, three volumes of hydrogen react with one volume of nitrogen to yield two volumes of ammonia.*

At constant temperature ($T$) and pressure ($P$), **Gay-Lussac's law of combining volumes** states that gases react with each other and form gaseous products in simple whole-number ratios of their volumes. Because equal volumes of gases under the same $T$ and $P$ contain equal numbers of moles, the volumes of gaseous species are directly proportional to their stoichiometric coefficients.

For a gaseous reaction at constant $P$ and $T$:

$$
aA(g) + bB(g) \rightarrow cC(g)
$$

If $V_A\text{ mL}$ of $A$ reacts with $V_B\text{ mL}$ of $B$ to form $V_C\text{ mL}$ of $C$:

$$
V_A : V_B : V_C = a : b : c
$$

This shortcut saves time: when all reactants and products of interest are gases at the same $P$ and $T$, you do **not** need to convert volumes to moles and back again.

### Example 3: Volume of $\text{H}_2$ from Decomposition of $\text{NH}_3$

**Question:** What volume of $\text{H}_2(g)$ is produced by the complete decomposition of $2.4\text{ L}$ of $\text{NH}_3(g)$ at constant $P$ and $T$?

**Idea / Strategy:** Write the balanced equation for the decomposition of $\text{NH}_3(g)$ and apply Gay-Lussac's law directly so that the gas volumes match the stoichiometric coefficient ratio.

**Step 1:** Write the balanced chemical equation:

$$
\text{NH}_3(g) \rightarrow \frac{1}{2}\text{N}_2(g) + \frac{3}{2}\text{H}_2(g)
$$

**Step 2:** Track initial ($t = 0$) and final ($t = \infty$) volumes:

| Time | $\text{NH}_3(g)$ | $\text{N}_2(g)$ | $\text{H}_2(g)$ |
| :--- | :--- | :--- | :--- |
| $t = 0$ | $2.4\text{ L}$ | $0\text{ L}$ | $0\text{ L}$ |
| $t = \infty$ | $0\text{ L}$ | $v_1$ | $v_2$ |

**Step 3:** Apply Gay-Lussac's law of combining volumes:

$$
2.4 : v_1 : v_2 = 1 : \frac{1}{2} : \frac{3}{2}
$$

**Step 4:** Solve for $v_2$ (the volume of $\text{H}_2$):

$$
\frac{2.4}{v_2} = \frac{1}{3/2} = \frac{2}{3}
$$

$$
v_2 = 2.4 \times \frac{3}{2} = 3.6\text{ L}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Fundamental mole relation | $\frac{n_R}{\text{S.C.}_R} = \frac{n_P}{\text{S.C.}_P}$ | Moles reacted or formed divided by stoichiometric coefficient (dimensionless) |
| Moles from mass | $n = \frac{W}{M}$ | $W$ in grams ($\text{g}$), $M$ in $\text{g/mol}$, $n$ in $\text{mol}$ |
| Mass-mass product yield | $W_C = \left(\frac{c}{a}\right)\frac{W_A}{M_A}M_C$ | Mass of product $C$ ($\text{g}$) from mass $W_A$ ($\text{g}$) of $A$ |
| Volume of gas at STP | $V_{\text{STP}} = n \times 22.7\text{ L}$ | $V_{\text{STP}}$ in litres ($\text{L}$) at $273.15\text{ K}$ and $1\text{ bar}$ |
| Gay-Lussac volume ratio | $V_A : V_B : V_C = a : b : c$ | Gas volumes (same units, e.g., $\text{mL}$ or $\text{L}$) at constant $P$ and $T$ |

---

## Common Mistakes and JEE Traps

1. **Equating mass ratios directly to stoichiometric coefficients**
   - *Wrong:* In $2\text{H}_2 + \text{O}_2 \rightarrow 2\text{H}_2\text{O}$, assuming $2\text{ g}$ of $\text{H}_2$ reacts with $1\text{ g}$ of $\text{O}_2$.
   - *Right:* Stoichiometric coefficients give **mole** ratios ($2\text{ mol H}_2 : 1\text{ mol O}_2$), which correspond to $4\text{ g H}_2 : 32\text{ g O}_2$.

2. **Forgetting to balance the equation before calculating**
   - *Wrong:* Using $\text{NH}_3 \rightarrow \text{N}_2 + \text{H}_2$ and concluding $2.4\text{ L NH}_3$ gives $2.4\text{ L H}_2$.
   - *Right:* Always balance first ($\text{NH}_3 \rightarrow \frac{1}{2}\text{N}_2 + \frac{3}{2}\text{H}_2$), giving $3.6\text{ L H}_2$.

3. **Applying Gay-Lussac's volume ratio to solids or liquids**
   - *Wrong:* Using $V_{\text{CaCO}_3} : V_{\text{CO}_2} = 1 : 1$ in $\text{CaCO}_3(s) \rightarrow \text{CaO}(s) + \text{CO}_2(g)$.
   - *Right:* Gay-Lussac's law of combining volumes applies **only to gases** measured at the same temperature and pressure.

4. **Using $22.7\text{ L}$ at non-STP conditions**
   - *Wrong:* Multiplying moles of gas by $22.7\text{ L}$ when temperature or pressure is not STP ($273.15\text{ K}$, $1\text{ bar}$).
   - *Right:* Use $22.7\text{ L/mol}$ only at STP; otherwise, use the ideal gas relation $V = \frac{nRT}{P}$.

---

## Quick Check (Try It Yourself)

1. In the reaction $aA + bB \rightarrow cC + dD$, if $6\text{ mol}$ of $A$ reacts completely and $a = 2$, $b = 3$, how many moles of $B$ are consumed?

<details>
<summary>Show Answer & Explanation</summary>

Using the mole-to-coefficient relation:

$$
n_B = n_A \times \frac{b}{a} = 6 \times \frac{3}{2} = 9\text{ mol}
$$

So **$9\text{ mol}$** of $B$ is consumed.

</details>

2. What mass of $\text{CaO}$ (molar mass $56\text{ g/mol}$) is produced when $100\text{ g}$ of $\text{CaCO}_3$ (molar mass $100\text{ g/mol}$) decomposes completely on heating?

<details>
<summary>Show Answer & Explanation</summary>

From $\text{CaCO}_3(s) \rightarrow \text{CaO}(s) + \text{CO}_2(g)$:

$$
n_{\text{CaCO}_3} = \frac{100\text{ g}}{100\text{ g/mol}} = 1\text{ mol}
$$

Since the stoichiometric ratio is $1 : 1$, $n_{\text{CaO}} = 1\text{ mol}$. Therefore:

$$
W_{\text{CaO}} = 1\text{ mol} \times 56\text{ g/mol} = 56\text{ g}
$$

</details>

3. What volume of $\text{HCl}(g)$ is produced when $40\text{ mL}$ of $\text{H}_2(g)$ reacts completely with $\text{Cl}_2(g)$ according to $\text{H}_2(g) + \text{Cl}_2(g) \rightarrow 2\text{HCl}(g)$ at constant $P$ and $T$?

<details>
<summary>Show Answer & Explanation</summary>

By Gay-Lussac's law of combining volumes, $V_{\text{H}_2} : V_{\text{Cl}_2} : V_{\text{HCl}} = 1 : 1 : 2$. Thus, $40\text{ mL}$ of $\text{H}_2$ reacts with $40\text{ mL}$ of $\text{Cl}_2$ to produce:

$$
V_{\text{HCl}} = 2 \times 40\text{ mL} = 80\text{ mL}
$$

</details>

