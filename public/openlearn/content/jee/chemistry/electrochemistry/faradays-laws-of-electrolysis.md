## Introduction

Every time you charge a smartphone, plate a piece of jewelry with silver, or extract pure aluminum from its ore, you are using electrical energy to drive a non-spontaneous chemical reaction. This process decomposing an electrolyte by passing an electric current through it is called **electrolysis**.

Think of an electrolytic cell like an assembly line where **electrons are the currency**. Every electron delivered by the external power supply can neutralize a fixed unit of ionic charge at an electrode. If you double the number of electrons you send through the wire, you double the amount of substance formed just as doubling your budget at a vending machine buys twice as many items. **Faraday's laws of electrolysis** turn this simple counting idea into exact quantitative equations that let us predict the mass of metal deposited, the volume of gas evolved, or the change in oxidation state of an ion.

**Prerequisites:** Before diving in, you should be comfortable with:
- Mole concept and molar mass
- Equivalent mass ($E = \frac{\text{Molar mass}}{n\text{-factor}}$)
- Basic oxidation and reduction half-reactions (anode = oxidation, cathode = reduction)
- The ideal gas law ($PV = nRT$) and molar volume at $1\text{ atm}, 273\text{ K}$ ($22.4\text{ L mol}^{-1}$)

---

## Understanding Charge, Moles of Electrons, and the Faraday

Before writing Faraday's laws, we need a bridge between **electrical quantities** (current and time) and **chemical quantities** (moles and grams).

When a steady electric current $i$ (in amperes, $\text{A}$) flows for a time $t$ (in seconds, $\text{s}$), the total electric charge $Q$ (in coulombs, $\text{C}$) passed through the cell is:

$$
Q = i \times t
$$

In chemistry, we count particles in moles. Since each electron carries a tiny fundamental charge $e$, the total charge carried by **1 mole of electrons** is a fundamental constant called **1 Faraday ($1\text{ F}$)**:

$$
1\text{ F} = e \times N_A \cong 96500\text{ C mol}^{-1}
$$

Because 1 mole of electrons neutralizes 1 mole of single-charged ions (such as $\text{Ag}^+$ or $\text{Na}^+$), **1 Faraday ($96500\text{ C}$) is the quantity of charge required to deposit or liberate 1 gram-equivalent of any substance**.

### Accounting for Current Efficiency ($\eta$)

In real electrolytic cells, side reactions sometimes consume part of the electrical energy. The fraction of the total current that actually drives the desired electrode reaction is called the **current efficiency ($\eta$)**:

- $\eta$ is expressed as a fraction (e.g., $50\%$ efficiency means $\eta = 0.50$).
- If current efficiency is not mentioned in a problem, it is assumed by default to be $\eta = 1$ ($100\%$).

With current efficiency included, the **moles of electrons ($n_e$)** effectively used which is equal to the **number of gram-equivalents** of the species discharged is:

$$
n_e = \text{Number of equivalents discharged} = \frac{\eta \times i \times t}{F}
$$

---

## Faraday's First Law of Electrolysis

Michael Faraday deduced from his experiments that the mass of a substance altered at an electrode depends directly on how much electric charge passes through the electrolyte.

**Statement:** The amount of a substance deposited or discharged at an electrode is directly proportional to the quantity of charge passing through the electrolytic solution.

$$
W \propto Q \propto i \times t
$$

Introducing a proportionality constant $Z$, called the **electrochemical equivalent** of the species:

$$
W = Z \times i \times t
$$

### Deriving the Full Mass Equation

What does $Z$ actually mean? If $Q = 1\text{ C}$, then $W = Z$. Thus, the **electrochemical equivalent ($Z$)** is defined as the **mass (in grams) of a substance liberated by the passage of $1\text{ coulomb}$ of electricity**.

Since $1\text{ F}$ ($96500\text{ C}$) deposits $1\text{ gram-equivalent}$ (mass $= E\text{ g}$), $1\text{ C}$ deposits $\frac{E}{96500}\text{ g}$:

$$
Z = \frac{E}{96500}\text{ g C}^{-1}
$$

Substituting $Z$ into $W = Z \times i \times t$, and including the current efficiency $\eta$ (with $F \cong 96500\text{ C mol}^{-1}$), we obtain the complete working form of Faraday's first law:

$$
W = \frac{\eta \times E \times i \times t}{F} = \frac{\eta \times E \times i \times t}{96500}
$$

where:
- $W$ = mass of substance deposited or liberated (in $\text{g}$)
- $E$ = equivalent mass of the discharged species (in $\text{g eq}^{-1}$)
- $i$ = current (in $\text{A}$)
- $t$ = time (in $\text{s}$)
- $\eta$ = current efficiency as a fraction (default $1$)
- $F$ = Faraday constant ($96500\text{ C mol}^{-1}$)

---

## Faraday's Second Law of Electrolysis

Now imagine connecting two or more electrolytic cells **in series** like cars on a single train track so the exact same electric current flows through every cell for the exact same duration. Because the same quantity of charge $Q$ passes through each cell, the same number of equivalents must be discharged in every cell.

**Statement:** When the same quantity of electricity is passed through different electrolytic solutions connected in series, the amounts of different substances deposited or liberated at the electrodes are directly proportional to their equivalent masses ($E$).

$$
W \propto E
$$

For two substances $1$ and $2$ deposited in cells connected in series:

$$
\frac{W_1}{W_2} = \frac{E_1}{E_2}
$$

Equivalently, $\frac{W_1}{E_1} = \frac{W_2}{E_2}$, meaning **the number of gram-equivalents deposited is identical in all cells connected in series**.

---

## Applications of Electrolysis

Electrolysis is widely used in industry to coat, purify, and extract metals:

1. **Electroplating:** A thin layer of a desired metal is coated onto an object. The metal used for plating is made the **anode**, and the object to be plated is made the **cathode**.
2. **Electrorefining:** Impure metal is purified by making the impure metal the **anode**, a strip of pure metal the **cathode**, and an aqueous salt solution of that metal the **electrolyte**. Metal dissolves from the impure anode and deposits onto the pure cathode.
3. **Electro-metallurgy (Electrolytic Reduction):** Reactive metals are extracted from their ores or salts by electrolysis for example, electrolyzing $\text{NaCl}$ (from seawater) using a mercury ($\text{Hg}$) cathode produces $\text{Cl}_2$ gas at the anode and sodium amalgam ($\text{Na–Hg}$) at the cathode.

---

## Problem-Solving Decision Flowchart

Use this step-by-step workflow to choose the right formula for any electrolysis problem:

```mermaid
flowchart TD
    A["Read the problem"] --> B{"One cell or multiple<br/>cells in series?"}
    B -- "Multiple cells in series" --> C["Use Second Law:<br/>W1 / W2 = E1 / E2"]
    B -- "Single cell" --> D["Find total charge:<br/>Q = i x t (in C)"]
    D --> E["Apply current efficiency:<br/>n_e = (eta x i x t) / 96500"]
    E --> F{"What is asked?"}
    F -- "Mass deposited (W)" --> G["W = n_e x E"]
    F -- "Oxidation state change" --> H["n_e = moles of reactant x n-factor"]
    F -- "Gas volume (V)" --> I["Find moles of gas: n_gas = n_e / n-factor<br/>Use 22.4 L/mol (1 atm, 273 K) or PV = nRT"]
```

---

## Progressive Worked Examples

### Example 1: Charge on 1 Mole of $\text{Cu}^{2+}$ Ions

**Question:** How much charge is present on $1\text{ mole}$ of $\text{Cu}^{2+}$ ions in faradays? ($1\text{ Faraday} = 96500\text{ C}$)

**Idea / Strategy:** A single $\text{Cu}^{2+}$ ion carries a $+2$ charge, so $1\text{ mole}$ of $\text{Cu}^{2+}$ ions carries $2\text{ moles}$ of elementary positive charge. Since $1\text{ mole}$ of elementary charge ($1\text{ mol } e^-$ or $1\text{ mol}$ proton) equals $1\text{ F}$, multiply by $2$.

**Solution:**
1. Charge on $1\text{ mole}$ of protons (or $1\text{ mole}$ of $e^-$) $= 1\text{ F}$.
2. Each $\text{Cu}^{2+}$ ion carries $+2$ units of elementary charge.
3. Therefore, charge on $1\text{ mole}$ of $\text{Cu}^{2+}$ ions:

$$
\text{Charge} = 2 \times 1\text{ F} = 2\text{ F}
$$

---

### Example 2: Finding an Unknown Oxidation State Change

**Question:** For an element $X$, the process of oxidation is: $\text{X}_2\text{O}_4^{2-} \rightarrow \text{product}$. If a current of $965\text{ A}$ is passed for $100\text{ s}$ for $0.1\text{ mol}$ of $\text{X}_2\text{O}_4^{2-}$, find the oxidation state of $X$ in the new compound.

**Idea / Strategy:** Equate the gram-equivalents of $\text{X}_2\text{O}_4^{2-}$ oxidized (moles $\times$ $n$-factor) to the number of faradays of charge passed ($\frac{i \times t}{96500}$).

**Solution:**
1. Find the initial oxidation state of $X$ in $\text{X}_2\text{O}_4^{2-}$:
   Let the oxidation state of $X$ be $x$. Since oxygen is $-2$:

$$
2x + 4(-2) = -2 \implies 2x = +6 \implies x = +3
$$

2. Let the new oxidation state of $X$ be $+n$:

$$
\text{X}_2^{3+}\text{O}_4^{2-} \rightarrow 2\text{X}^{n+}
$$

   Since the process is oxidation, $n > 3$. Because there are $2$ atoms of $X$ per formula unit of $\text{X}_2\text{O}_4^{2-}$, the $n$-factor is:

$$
n\text{-factor} = 2(n - 3)
$$

3. Equate equivalents of $\text{X}_2\text{O}_4^{2-}$ to moles of electrons passed:

$$
\text{Moles} \times n\text{-factor} = \frac{i \times t}{96500}
$$

$$
0.1 \times 2(n - 3) = \frac{965 \times 100}{96500}
$$

$$
0.2(n - 3) = 1 \implies 2(n - 3) = 10 \implies n - 3 = 5 \implies n = +8
$$

The oxidation state of $X$ in the new compound is $+8$.

---

### Example 3: Volume of $\text{Cl}_2$ Gas from Molten $\text{NaCl}$

**Question:** How many litres of chlorine at $1\text{ atm}$ and $273\text{ K}$ will be deposited by a $100\text{ A}$ current flowing for $5\text{ hours}$ through molten $\text{NaCl}$?

**Idea / Strategy:** Calculate total charge $Q = i \times t$, find the mass of $\text{Cl}_2$ liberated using $W = \frac{E \times Q}{96500}$, and convert that mass to volume using the molar volume $22.4\text{ L}$ per $71\text{ g}$ of $\text{Cl}_2$ at $1\text{ atm}$ and $273\text{ K}$.

**Solution:**
1. Convert time to seconds and find total charge $Q$:

$$
Q = i \times t = 100\text{ A} \times (5 \times 60 \times 60\text{ s}) = 18 \times 10^5\text{ C}
$$

2. Find the equivalent mass of $\text{Cl}_2$ (from $2\text{Cl}^- \rightarrow \text{Cl}_2 + 2e^-$, $n\text{-factor} = 2$):

$$
E_{\text{Cl}_2} = \frac{71}{2} = 35.5\text{ g eq}^{-1}
$$

3. Calculate the mass $W$ of $\text{Cl}_2$ liberated:

$$
W = Z \times Q = \frac{E_{\text{Cl}_2}}{96500} \times 18 \times 10^5 = \frac{35.5}{96500} \times 18 \times 10^5 = 662.2\text{ g}
$$

4. Convert mass to volume at $1\text{ atm}$ and $273\text{ K}$ (where $71\text{ g}$ of $\text{Cl}_2$ occupies $22.4\text{ L}$):

$$
V_{\text{Cl}_2} = \frac{22.4}{71} \times 662.2 = 208.9\text{ L}
$$

---

### Example 4: Electrolysis of Water with $50\%$ Current Efficiency

**Question:** How much charge (in $\text{F}$) must flow through a solution during electrolysis of aqueous $\text{Na}_2\text{SO}_4$ at $0^\circ\text{C}$ and $1\text{ atm}$ to produce $33.6\text{ L}$ of product gases at $50\%$ current efficiency?

**Idea / Strategy:** In aqueous $\text{Na}_2\text{SO}_4$, water is electrolyzed to give $\text{H}_2$ and $\text{O}_2$ in a $2:1$ molar (and volume) ratio. Find the moles of $\text{H}_2$ and $\text{O}_2$ from the total gas volume, determine the effective faradays needed, and divide by $\eta = 0.50$.

**Solution:**
1. Write the stoichiometry of water electrolysis per $2\text{ F}$ of effective charge:

$$
\text{H}_2\text{O} \xrightarrow{2\text{ F}} \text{H}_2(g) + \frac{1}{2}\text{O}_2(g)
$$

2. Let the volume of $\text{H}_2$ produced be $V$; then the volume of $\text{O}_2$ produced is $\frac{V}{2}$. Given the total volume is $33.6\text{ L}$:

$$
V + \frac{V}{2} = \frac{3}{2}V = 33.6\text{ L} \implies V = 22.4\text{ L}
$$

3. At $0^\circ\text{C}$ and $1\text{ atm}$, $22.4\text{ L}$ of $\text{H}_2$ corresponds to $1\text{ mol}$ of $\text{H}_2$ (along with $0.5\text{ mol}$ of $\text{O}_2$), which requires $2\text{ F}$ of effective charge.
4. Account for $50\%$ current efficiency ($\eta = \frac{50}{100} = 0.50$):

$$
Q \times \frac{50}{100} = 2\text{ F} \implies Q = 4\text{ F}
$$

---

### Example 5: Electrolysis of Aqueous Copper(II) Sulfate Using Copper Electrodes

**Question:** A solution of copper(II) sulfate is electrolyzed between copper electrodes by a current of $10.0\text{ A}$ passing for $1\text{ hour}$. What changes occur at the electrodes and in the solution?

![Diagram showing copper electroplating in a copper sulfate bath with copper ions migrating from anode to cathode](assets/copper-electroplating-principle.webp)
*Figure: Electrolysis of aqueous copper(II) sulfate with copper electrodes: copper oxidizes into Cu2+ ions at the anode and deposits onto the cathode, keeping the solution concentration constant.*

**Idea / Strategy:** Since reactive copper electrodes are used, copper oxidizes at the anode ($\text{Cu} \rightarrow \text{Cu}^{2+} + 2e^-$) and reduces at the cathode ($\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$). Compute the mass transferred using Faraday's first law.

**Solution:**
1. Calculate the total charge passed in $1\text{ hour}$ ($3600\text{ s}$):

$$
Q = i \times t = 10.0\text{ A} \times (60 \times 60\text{ s}) = 36000\text{ C}
$$

2. At the cathode, the reaction is:

$$
\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}
$$

   Here, $2 \times 96500\text{ C}$ of charge deposits $1\text{ mol}$ ($63.5\text{ g}$) of copper.
3. Calculate the mass of copper deposited at the cathode:

$$
W_{\text{Cu}} = \frac{63.5\text{ g}}{2 \times 96500\text{ C}} \times 36000\text{ C} = 11.84\text{ g}
$$

4. **Changes observed:** $11.84\text{ g}$ of copper dissolves from the anode, and the same mass ($11.84\text{ g}$) of copper deposits onto the cathode. Because the rate of $\text{Cu}^{2+}$ formation at the anode equals the rate of $\text{Cu}^{2+}$ deposition at the cathode, **the concentration (and density) of the $\text{CuSO}_4$ solution remains unchanged**.

---

### Example 6: $\text{O}_2$ Gas Collected Over Water Using $PV = nRT$

**Question:** An aqueous solution of $\text{Na}_2\text{SO}_4$ was electrolyzed for $10\text{ min}$. $82\text{ mL}$ of a gas was produced at the anode and collected over water at $27^\circ\text{C}$ at a total pressure of $580\text{ torr}$. Determine the current used in amperes. (Given: Vapour pressure of $\text{H}_2\text{O}$ at $27^\circ\text{C} = 10\text{ torr}$, $R = 0.0821\text{ atm L mol}^{-1}\text{ K}^{-1}$)

**Idea / Strategy:** Subtract the vapour pressure of water from the total pressure to get the partial pressure of dry $\text{O}_2$, find $n_{\text{O}_2}$ using $PV = nRT$, and relate $n_{\text{O}_2}$ to the charge passed via the anode half-reaction.

**Solution:**
1. Identify the anode reaction for aqueous $\text{Na}_2\text{SO}_4$:

$$
2\text{H}_2\text{O} \rightarrow \text{O}_2 + 4\text{H}^+ + 4e^- \quad (n\text{-factor} = 4)
$$

2. Find the partial pressure of dry $\text{O}_2$ and convert to atmospheres:

$$
P_{\text{O}_2} = P_{\text{total}} - P_{\text{H}_2\text{O}} = 580 - 10 = 570\text{ torr} = \frac{570}{760}\text{ atm}
$$

3. Convert volume and temperature ($V = 82\text{ mL} = \frac{82}{1000}\text{ L}$, $T = 27 + 273 = 300\text{ K}$) and apply $PV = nRT$:

$$
\frac{570}{760} \times \frac{82}{1000} = n_{\text{O}_2} \times 0.0821 \times 300 \implies n_{\text{O}_2} = \frac{1}{400}\text{ mol}
$$

4. Apply Faraday's first law ($\frac{W}{E} = n_{\text{O}_2} \times n\text{-factor} = \frac{i \times t}{96500}$, with $t = 10 \times 60 = 600\text{ s}$):

$$
\frac{1}{400} \times 4 = \frac{i \times 10 \times 60}{96500} \implies \frac{1}{100} = \frac{600i}{96500} \implies i = 1.6\text{ A}
$$

---

### Example 7: Silver Nitrate and Cupric Salt Solutions Connected in Series

**Question:** The same current is passed through solutions of silver nitrate ($\text{AgNO}_3$) and a cupric salt ($\text{Cu}^{2+}$) connected in series. If the weight of silver deposited is $1.08\text{ g}$, calculate the weight of copper deposited.

**Idea / Strategy:** Because the two cells are connected in series, they carry the exact same charge. Apply Faraday's second law directly using the equivalent masses of $\text{Ag}$ ($108$) and $\text{Cu}$ in a cupric salt ($\frac{63.5}{2} = 31.75$).

**Solution:**
1. Identify the equivalent masses:
   - For $\text{Ag}^+ + e^- \rightarrow \text{Ag}$: $E_1 = \frac{108}{1} = 108\text{ g eq}^{-1}$
   - For $\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$: $E_2 = \frac{63.5}{2} = 31.75\text{ g eq}^{-1}$
2. Apply Faraday's second law:

$$
\frac{W_1}{W_2} = \frac{E_1}{E_2}
$$

$$
\frac{1.08}{W_2} = \frac{108}{31.75} \implies W_2 = \frac{1.08 \times 31.75}{108} = 0.3175\text{ g}
$$

The weight of copper deposited is $0.3175\text{ g}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Electric Charge | $Q = i \times t$ | Total charge in coulombs ($\text{C}$); $i$ in $\text{A}$, $t$ in $\text{s}$ |
| Faraday Constant | $1\text{ F} = e \times N_A \cong 96500\text{ C mol}^{-1}$ | Charge of $1\text{ mol}$ of $e^-$; deposits $1\text{ g-eq}$ |
| Moles of Electrons / Equivalents | $n_e = \frac{\eta \times i \times t}{F}$ | Effective equivalents discharged ($\text{eq}$ or $\text{mol } e^-$) |
| Electrochemical Equivalent | $Z = \frac{E}{96500}$ | Mass deposited per $1\text{ C}$ of charge ($\text{g C}^{-1}$) |
| Faraday's First Law | $W = Z \times i \times t = \frac{\eta \times E \times i \times t}{F}$ | Mass deposited in grams ($\text{g}$); default $\eta = 1$ |
| Faraday's Second Law | $\frac{W_1}{W_2} = \frac{E_1}{E_2}$ | Ratio of masses deposited in series cells |

---

## Common Mistakes and JEE Traps

1. **Forgetting to subtract water vapour pressure when gas is collected over water:**
   - **Wrong:** Plugging the total barometric pressure ($580\text{ torr}$) directly into $PV = nRT$ to find $n_{\text{O}_2}$.
   - **Right:** Subtract the aqueous tension (vapour pressure of $\text{H}_2\text{O}$) first: $P_{\text{dry gas}} = P_{\text{total}} - P_{\text{H}_2\text{O}}$.

2. **Using molar mass instead of equivalent mass ($E$) in $W = \frac{E \times i \times t}{96500}$:**
   - **Wrong:** Using $M = 71$ for $\text{Cl}_2$ or $M = 63.5$ for $\text{Cu}^{2+}$ without dividing by the $n$-factor.
   - **Right:** Always divide molar mass by the number of electrons transferred per mole of species ($E_{\text{Cl}_2} = \frac{71}{2} = 35.5$; $E_{\text{Cu}^{2+}} = \frac{63.5}{2} = 31.75$).

3. **Multiplying by $\eta$ in the wrong direction when finding required charge:**
   - **Wrong:** Computing $Q_{\text{effective}} = 2\text{ F}$ and then multiplying by $0.50$ to get $1\text{ F}$.
   - **Right:** Current efficiency $\eta$ reduces the *useful* charge: $Q_{\text{total}} \times \eta = Q_{\text{effective}}$, so $Q_{\text{total}} = \frac{Q_{\text{effective}}}{\eta}$.

4. **Confusing time units (hours/minutes vs. seconds):**
   - **Wrong:** Substituting $t$ in minutes or hours into $Q = i \times t$.
   - **Right:** Always convert time to **seconds** ($1\text{ min} = 60\text{ s}$, $1\text{ h} = 3600\text{ s}$) so that $\text{A} \times \text{s} = \text{C}$.

---

## Quick Check (Try It Yourself)

1. A current of $9.65\text{ A}$ is passed through an aqueous $\text{AgNO}_3$ solution for $1000\text{ s}$ at $100\%$ current efficiency. What mass of silver ($\text{Ag}$, atomic mass $= 108\text{ g mol}^{-1}$) is deposited at the cathode?

<details>
<summary>Show Answer & Explanation</summary>

For $\text{Ag}^+ + e^- \rightarrow \text{Ag}$, the $n$-factor is $1$, so $E_{\text{Ag}} = 108\text{ g eq}^{-1}$. With $\eta = 1$:

$$W = \frac{E \times i \times t}{96500} = \frac{108 \times 9.65 \times 1000}{96500} = 10.8\text{ g}$$

</details>

2. Two electrolytic cells containing $\text{AgNO}_3$ and $\text{CuSO}_4$ are connected in series. If $0.5\text{ mol}$ of $\text{Ag}$ is deposited in the first cell, how many moles of $\text{Cu}$ are deposited in the second cell?

<details>
<summary>Show Answer & Explanation</summary>

In series cells, the same number of equivalents is deposited in both cells:

$$\text{Equivalents of Ag} = 0.5 \times 1 = 0.5\text{ eq}$$

For $\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$, the $n$-factor is $2$, so:

$$n_{\text{Cu}} \times 2 = 0.5 \implies n_{\text{Cu}} = 0.25\text{ mol}$$

</details>

3. What is the electrochemical equivalent ($Z$) of $\text{O}_2$ gas (molar mass $= 32\text{ g mol}^{-1}$) liberated at the anode during water electrolysis ($2\text{H}_2\text{O} \rightarrow \text{O}_2 + 4\text{H}^+ + 4e^-$)?

<details>
<summary>Show Answer & Explanation</summary>

The $n$-factor for $\text{O}_2$ is $4$, so its equivalent mass is $E_{\text{O}_2} = \frac{32}{4} = 8\text{ g eq}^{-1}$. Therefore:

$$Z = \frac{E}{96500} = \frac{8}{96500}\text{ g C}^{-1} \approx 8.29 \times 10^{-5}\text{ g C}^{-1}$$

</details>

