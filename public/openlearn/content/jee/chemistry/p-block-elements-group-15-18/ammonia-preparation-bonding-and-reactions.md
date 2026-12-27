## Introduction

Have you ever noticed the sharp, unmistakable smell near a neglected stable or compost pile? That pungent odour comes from **ammonia** ($\text{NH}_3$), one of the most important nitrogen compounds on Earth. Beyond its role in natural decay, ammonia is the backbone of modern agriculture (through nitrogenous fertilisers) and a key building block for industrial chemicals like nitric acid.

Think of ammonia like a **generous friend carrying a spare pair of snacks** (a lone pair of electrons on the nitrogen atom). Because nitrogen has an unshared pair of electrons ready to donate, ammonia acts as a base, forms hydrogen bonds that raise its boiling point, and snaps onto metal ions to produce vivid colour changes used in qualitative chemical tests.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic chemical equations, Le Chatelier's principle for chemical equilibrium, and the idea of covalent bonding and lone pairs.

---

## Occurrence and Small-Scale Preparation

### Natural Occurrence

In nature, ammonia is present in small quantities in air and soil. It forms when nitrogenous organic matter such as **urea** ($\text{NH}_2\text{CONH}_2$) decays in the presence of moisture. First, urea reacts with water to form ammonium carbonate, which then decomposes reversibly into ammonia, water, and carbon dioxide:

$$
\text{NH}_2\text{CONH}_2 + 2\text{H}_2\text{O} \rightarrow (\text{NH}_4)_2\text{CO}_3 \rightleftharpoons 2\text{NH}_3 + \text{H}_2\text{O} + \text{CO}_2
$$

### Small-Scale (Laboratory) Preparation

When we need a small amount of ammonia in the laboratory, we displace it from an ammonium salt using a strong base (an alkali) such as **caustic soda** ($\text{NaOH}$) or **calcium hydroxide** ($\text{Ca(OH)}_2$). Because ammonia is a weaker base than $\text{OH}^-$, the hydroxide ion pulls a proton ($\text{H}^+$) off the ammonium ion ($\text{NH}_4^+$), releasing ammonia gas and water.

With calcium hydroxide and ammonium chloride:

$$
2\text{NH}_4\text{Cl} + \text{Ca(OH)}_2 \rightarrow 2\text{NH}_3 + 2\text{H}_2\text{O} + \text{CaCl}_2
$$

With sodium hydroxide and ammonium sulphate:

$$
(\text{NH}_4)_2\text{SO}_4 + 2\text{NaOH} \rightarrow 2\text{NH}_3 + 2\text{H}_2\text{O} + \text{Na}_2\text{SO}_4
$$

---

## Large-Scale Manufacture: The Haber Process

![Process flow diagram of the Haber-Bosch process for manufacturing ammonia](assets/haber-process.webp)
*Figure: Industrial flow diagram of the Haber process showing compression, catalytic conversion, ammonia condensation, and recycling of unreacted nitrogen and hydrogen.*

### Reaction and Thermodynamics

Industrially, ammonia is manufactured on a massive scale by combining dinitrogen ($\text{N}_2$) and dihydrogen ($\text{H}_2$) directly in the **Haber process**:

$$
\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g) \quad ; \quad \Delta_f H^\circ = -46.1\text{ kJ mol}^{-1}
$$

Notice two crucial features of this equilibrium:

- **Fewer gas molecules on the product side:** $4\text{ moles}$ of gaseous reactants ($1\text{ mol } \text{N}_2 + 3\text{ mol } \text{H}_2$) form $2\text{ moles}$ of gaseous product ($\text{NH}_3$).
- **Exothermic forward reaction:** $\Delta_f H^\circ = -46.1\text{ kJ mol}^{-1}$ is negative, meaning heat is released when ammonia forms.

### Optimising Conditions via Le Chatelier's Principle

According to **Le Chatelier's principle**, a system at equilibrium shifts to oppose any change we impose:

- **Pressure:** Increasing pressure favours the side with fewer moles of gas. Therefore, **high pressure** shifts the equilibrium toward $\text{NH}_3$.
- **Temperature:** Because the forward reaction is exothermic, **low temperature** favours ammonia formation. However, at very low temperatures, the reaction rate becomes too slow to be practical especially because $\text{N}_2$ is inert at room temperature due to its strong $\text{N}\equiv\text{N}$ triple bond.

To balance yield and reaction speed, industry uses the following **optimum conditions**:

| Parameter | Optimum Condition | Role |
| :--- | :--- | :--- |
| Pressure | $200 \times 10^5\text{ Pa}$ (about $200\text{ atm}$ or $20\text{ MPa}$) | Shifts equilibrium toward $\text{NH}_3$ (fewer gas moles) |
| Temperature | $\sim 700\text{ K}$ | Compromise between reasonable yield and fast reaction rate |
| Catalyst | Iron oxide with small amounts of $\text{K}_2\text{O}$ and $\text{Al}_2\text{O}_3$ | Increases the rate of attainment of equilibrium |
| Earlier catalyst system | Iron ($\text{Fe}$) with Molybdenum ($\text{Mo}$) | $\text{Fe}$ acted as catalyst and $\text{Mo}$ as promoter |

### Manufacture Flow Chart

In the industrial plant, a mixture of $\text{N}_2$ and $\text{H}_2$ is compressed to $20\text{ MPa}$ ($200\text{ atm}$), passed over the iron oxide catalyst ($\text{FeO}_x + \text{Al}_2\text{O}_3 + \text{K}_2\text{O}$) at $700\text{ K}$, and then cooled so that ammonia condenses as liquid $\text{NH}_3$. Unreacted $\text{N}_2$ and $\text{H}_2$ gases are pumped back and recycled so nothing is wasted.

```mermaid
flowchart LR
    A["N2 + H2 Feed"] --> B["Compressor (20 MPa)"]
    B --> C["Catalyst Chamber at 700 K (Iron oxide + Al2O3 + K2O)"]
    C --> D["Cooling / Condensation"]
    D --> E["Liquid NH3 Collected"]
    D --> F["Unreacted N2 + H2"]
    F --> G["Recirculation Pump"]
    G --> C
```

---

## Other Preparations of Ammonia

Besides ammonium-salt decomposition and the Haber process, two other laboratory reactions produce ammonia gas.

### Reduction of Nitrates or Nitrites

When nitrate ($\text{NO}_3^-$) or nitrite ($\text{NO}_2^-$) ions are heated with an active metal such as **zinc** ($\text{Zn}$) or **aluminium** ($\text{Al}$) in **sodium hydroxide** ($\text{NaOH}$), they are reduced to ammonia gas while the metal dissolves as a hydroxo complex ion:

$$
\text{NO}_3^- / \text{NO}_2^- + \text{Zn or Al} + \text{NaOH} \rightarrow \text{NH}_3 + [\text{Zn(OH)}_4]^{2-} \text{ or } [\text{Al(OH)}_4]^-
$$

### Hydrolysis of Metal Nitrides

Ionic metal nitrides contain the nitride ion ($\text{N}^{3-}$), which is a very strong base. On treatment with water (hydrolysis), $\text{N}^{3-}$ abstracts protons from water to evolve ammonia gas and leave hydroxide ions:

$$
\text{N}^{3-} + 3\text{H}_2\text{O} \rightarrow \text{NH}_3\uparrow + 3\text{OH}^-
$$

---

## Physical Properties and Hydrogen Bonding

Ammonia's physical behaviour is strongly shaped by its polarity and its ability to form **intermolecular hydrogen bonds** (just like water):

| Property | Value / Observation | Underlying Reason |
| :--- | :--- | :--- |
| Appearance and odour | Colourless gas with a pungent odour | Characteristic volatile molecular hydride |
| Freezing point (f.p.) | $198.4\text{ K}$ | Higher than expected for its molecular mass due to hydrogen bonding |
| Boiling point (b.p.) | $239.7\text{ K}$ | Associated through intermolecular hydrogen bonds in solid and liquid states |
| Solubility in water | Highly soluble in water | Forms hydrogen bonds with water and reacts partially to give $\text{NH}_4^+$ and $\text{OH}^-$ |

Think of hydrogen bonding like **weak magnetic Velcro** between $\text{NH}_3$ molecules in the liquid and solid states: extra thermal energy is required to pull the molecules apart, raising both the melting and boiling points above what a non-hydrogen-bonded molecule of similar mass would have.

---

## Chemical Properties and Reactions

### Weak Basicity in Water and Salt Formation

When ammonia dissolves in water, a small fraction of $\text{NH}_3$ molecules accept a proton from $\text{H}_2\text{O}$, generating hydroxide ions ($\text{OH}^-$) and making the aqueous solution **weakly basic**:

$$
\text{NH}_3(g) + \text{H}_2\text{O}(l) \rightleftharpoons \text{NH}_4^+(aq) + \text{OH}^-(aq)
$$

Because it is basic, ammonia reacts with acids to form **ammonium salts**, such as $\text{NH}_4\text{Cl}$ and $(\text{NH}_4)_2\text{SO}_4$. For example, with hydrogen chloride gas, it produces white fumes of ammonium chloride:

$$
\text{NH}_3 + \text{HCl} \rightarrow \text{NH}_4\text{Cl}
$$

### Precipitation of Metal Hydroxides

Because aqueous ammonia ($\text{NH}_4\text{OH}$) supplies $\text{OH}^-$ ions, it acts as a weak base to precipitate the **hydroxides** (or **hydrated oxides** in the case of some metals) of many metals from their aqueous salt solutions.

With zinc sulphate, a **white precipitate** of zinc hydroxide forms:

$$
\text{ZnSO}_4(aq) + 2\text{NH}_4\text{OH}(aq) \rightarrow \text{Zn(OH)}_2(s) + (\text{NH}_4)_2\text{SO}_4(aq)
$$

With iron(III) chloride, a **brown precipitate** of hydrated iron(III) oxide forms:

$$
2\text{FeCl}_3(aq) + 6\text{NH}_4\text{OH}(aq) \rightarrow \text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}(s) + 6\text{NH}_4\text{Cl}(aq)
$$

### Lewis Base Behaviour: Complex Formation and Ion Detection

The nitrogen atom in $\text{NH}_3$ carries a **lone pair of electrons**, making ammonia a **Lewis base** (an electron-pair donor). It donates this lone pair to transition metal ions to form coordinate linkages (complex ions). These complexation reactions produce dramatic colour or solubility changes that are used to detect metal ions such as $\text{Cu}^{2+}$ and $\text{Ag}^+$.

**Detection of $\text{Cu}^{2+}$:** Adding aqueous ammonia to a blue solution of $\text{Cu}^{2+}$ ions forms the tetraamminecopper(II) complex, turning the solution **deep blue**:

$$
\text{Cu}^{2+}(aq) + 4\text{NH}_3(aq) \rightleftharpoons [\text{Cu(NH}_3)_4]^{2+}(aq)
$$

**Detection of $\text{Ag}^+$:** Silver ions first react with chloride ions to form a **white precipitate** of silver chloride ($\text{AgCl}$), which then dissolves in aqueous ammonia to give a **colourless** diamminesilver(I) chloride complex:

$$
\text{Ag}^+(aq) + \text{Cl}^-(aq) \rightarrow \text{AgCl}(s)
$$

$$
\text{AgCl}(s) + 2\text{NH}_3(aq) \rightarrow [\text{Ag(NH}_3)_2]\text{Cl}(aq)
$$

---

## Structure and Bonding of Ammonia

The ammonia molecule ($\text{NH}_3$) has a **trigonal pyramidal** shape with the nitrogen atom sitting at the apex and three hydrogen atoms forming the triangular base.

To see why it is a pyramid rather than flat (trigonal planar), count the electron pairs around the central nitrogen atom:

- **3 bond pairs** (one $\text{N}-\text{H}$ single covalent bond to each of the three hydrogen atoms)
- **1 lone pair** of electrons on the nitrogen atom

Because the lone pair and the three bond pairs repel each other in three dimensions, the molecule adopts a trigonal pyramidal geometry with the lone pair pointing away from the three $\text{N}-\text{H}$ bonds. That exposed lone pair at the apex is also what makes $\text{NH}_3$ an effective Lewis base.

---

## Uses of Ammonia

Ammonia's reactivity and high nitrogen content make it indispensable in three major areas:

1. **Nitrogenous fertilisers:** Used to produce ammonium nitrate, urea, ammonium phosphate, and ammonium sulphate.
2. **Inorganic nitrogen compounds:** Serves as the starting material in the manufacture of important nitrogen compounds, most notably **nitric acid** ($\text{HNO}_3$).
3. **Refrigeration:** Liquid ammonia is used as a **refrigerant**.

---

## Progressive Worked Examples

### Example 1: Choosing Conditions for the Haber Process

**Idea / Strategy:** Apply Le Chatelier's principle to $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ ($\Delta_f H^\circ = -46.1\text{ kJ mol}^{-1}$) and balance equilibrium yield against reaction rate.

**Step 1 (Effect of pressure):** Count gaseous moles on both sides. Reactants have $1 + 3 = 4\text{ moles}$, while products have $2\text{ moles}$. Raising the pressure shifts equilibrium toward fewer moles of gas (right), increasing $\text{NH}_3$ yield. Industry uses $200 \times 10^5\text{ Pa}$ ($200\text{ atm}$).

**Step 2 (Effect of temperature):** Since $\Delta_f H^\circ = -46.1\text{ kJ mol}^{-1} < 0$, the forward reaction is exothermic. Lowering temperature favours $\text{NH}_3$ at equilibrium, but makes the reaction too slow. Therefore, an optimum compromise temperature of $\sim 700\text{ K}$ is used.

**Step 3 (Role of catalyst):** An iron oxide catalyst with small amounts of $\text{K}_2\text{O}$ and $\text{Al}_2\text{O}_3$ speeds up both forward and reverse rates so equilibrium is reached quickly.

### Example 2: Identifying an Unknown Metal Ion Using Aqueous Ammonia

**Idea / Strategy:** Track colour and solubility changes when aqueous $\text{NH}_3$ is added to metal salt solutions check for hydroxide/hydrated-oxide precipitation versus Lewis-base complex formation.

**Problem:** A student adds aqueous $\text{NH}_3$ to three separate test tubes containing (a) $\text{ZnSO}_4(aq)$, (b) $\text{FeCl}_3(aq)$, and (c) $\text{Cu}^{2+}(aq)$. Predict the observation and write the balanced equation for each.

**Step 1 (Test tube a   $\text{ZnSO}_4$):** Aqueous ammonia supplies $\text{OH}^-$, precipitating white zinc hydroxide:

$$
\text{ZnSO}_4(aq) + 2\text{NH}_4\text{OH}(aq) \rightarrow \text{Zn(OH)}_2(s) + (\text{NH}_4)_2\text{SO}_4(aq)
$$

**Step 2 (Test tube b   $\text{FeCl}_3$):** Aqueous ammonia precipitates brown hydrated iron(III) oxide:

$$
2\text{FeCl}_3(aq) + 6\text{NH}_4\text{OH}(aq) \rightarrow \text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}(s) + 6\text{NH}_4\text{Cl}(aq)
$$

**Step 3 (Test tube c   $\text{Cu}^{2+}$):** Ammonia acts as a Lewis base and donates its lone pair to $\text{Cu}^{2+}$, changing the blue solution to **deep blue**:

$$
\text{Cu}^{2+}(aq) + 4\text{NH}_3(aq) \rightleftharpoons [\text{Cu(NH}_3)_4]^{2+}(aq)
$$

### Example 3: Distinguishing Preparation Pathways of Ammonia

**Idea / Strategy:** Match the starting material (ammonium salt, nitrate/nitrite, or metal nitride) to its specific reagent and side product.

**Problem:** Write balanced chemical equations to prepare $\text{NH}_3$ from (a) ammonium chloride using slaked lime, and (b) a metal nitride ion ($\text{N}^{3-}$) using water.

**Step 1 (Ammonium salt + base):** Calcium hydroxide ($\text{Ca(OH)}_2$) reacts with $2\text{ mol}$ of $\text{NH}_4\text{Cl}$ to release $2\text{ mol}$ of $\text{NH}_3$:

$$
2\text{NH}_4\text{Cl} + \text{Ca(OH)}_2 \rightarrow 2\text{NH}_3 + 2\text{H}_2\text{O} + \text{CaCl}_2
$$

**Step 2 (Metal nitride hydrolysis):** Each $\text{N}^{3-}$ ion accepts $3$ protons from $3\text{H}_2\text{O}$ molecules, forming $\text{NH}_3$ gas and $3\text{OH}^-$ ions:

$$
\text{N}^{3-} + 3\text{H}_2\text{O} \rightarrow \text{NH}_3\uparrow + 3\text{OH}^-
$$

---

## Quick Formula Summary

| Quantity / Process | Formula / Value | Meaning / Units |
| :--- | :--- | :--- |
| Standard enthalpy of formation (Haber process) | $\Delta_f H^\circ = -46.1\text{ kJ mol}^{-1}$ | Exothermic formation of $\text{NH}_3$ from $\text{N}_2$ and $\text{H}_2$ ($\text{kJ mol}^{-1}$) |
| Haber optimum pressure | $200 \times 10^5\text{ Pa}$ ($200\text{ atm}$ / $20\text{ MPa}$) | High pressure favouring fewer gas moles |
| Haber optimum temperature | $\sim 700\text{ K}$ | Compromise temperature for rate and yield |
| Freezing point of $\text{NH}_3$ | $198.4\text{ K}$ | Solid-liquid transition temperature ($\text{K}$) |
| Boiling point of $\text{NH}_3$ | $239.7\text{ K}$ | Liquid-gas transition temperature ($\text{K}$) |
| Aqueous basicity equilibrium | $\text{NH}_3(g) + \text{H}_2\text{O}(l) \rightleftharpoons \text{NH}_4^+(aq) + \text{OH}^-(aq)$ | Weak base behaviour forming $\text{OH}^-$ |
| Copper(II) detection complex | $[\text{Cu(NH}_3)_4]^{2+}(aq)$ | Deep blue complex ion from $\text{Cu}^{2+} + 4\text{NH}_3$ |
| Silver(I) detection complex | $[\text{Ag(NH}_3)_2]\text{Cl}(aq)$ | Colourless soluble complex formed when $\text{AgCl}(s)$ dissolves in $\text{NH}_3$ |

---

## Common Mistakes and JEE Traps

1. **Wrong catalyst vs promoter in the Haber process**
   - **Trap:** Writing that $\text{Fe}$ with $\text{Mo}$ is the modern industrial catalyst, or confusing $\text{K}_2\text{O}/\text{Al}_2\text{O}_3$ with $\text{Mo}$.
   - **Correct:** Modern Haber plants use **iron oxide with small amounts of $\text{K}_2\text{O}$ and $\text{Al}_2\text{O}_3$**. Earlier, iron ($\text{Fe}$) was used as a catalyst with molybdenum ($\text{Mo}$) as a promoter.

2. **Thinking a catalyst increases the equilibrium yield of $\text{NH}_3$**
   - **Trap:** Claiming the iron oxide catalyst shifts the Haber equilibrium to the right.
   - **Correct:** A catalyst only increases the **rate of attainment of equilibrium**; it does not change the equilibrium position. Yield is improved by high pressure ($200 \times 10^5\text{ Pa}$) and recycling unreacted $\text{N}_2 + \text{H}_2$.

3. **Confusing the precipitates of $\text{ZnSO}_4$ and $\text{FeCl}_3$ with $\text{NH}_4\text{OH}$**
   - **Trap:** Assuming all metals form simple hydroxides of the same colour, or missing that $\text{FeCl}_3$ gives a hydrated oxide.
   - **Correct:** $\text{ZnSO}_4$ gives a **white precipitate** of $\text{Zn(OH)}_2$, whereas $\text{FeCl}_3$ gives a **brown precipitate** of hydrated iron(III) oxide, $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$.

4. **Confusing $\text{NH}_3$ shape with trigonal planar**
   - **Trap:** Calling $\text{NH}_3$ trigonal planar because it has three $\text{N}-\text{H}$ bonds.
   - **Correct:** Nitrogen has **3 bond pairs and 1 lone pair**, so $\text{NH}_3$ is **trigonal pyramidal** with nitrogen at the apex.

---

## Quick Check (Try It Yourself)

1. Why does ammonia have a higher freezing point ($198.4\text{ K}$) and boiling point ($239.7\text{ K}$) than expected from its molecular mass?

<details>
<summary>Show Answer & Explanation</summary>

In the solid and liquid states, ammonia molecules are associated through **intermolecular hydrogen bonds** (similar to water). Extra energy is required to overcome these hydrogen bonds during melting and boiling, which raises both temperatures.

</details>

2. What happens when aqueous ammonia is added to a white precipitate of $\text{AgCl}(s)$? Write the balanced chemical equation.

<details>
<summary>Show Answer & Explanation</summary>

The white precipitate of $\text{AgCl}(s)$ dissolves to form a **colourless** solution containing the diamminesilver(I) chloride complex, because $\text{NH}_3$ acts as a Lewis base and donates its lone pair to $\text{Ag}^+$:

$$
\text{AgCl}(s) + 2\text{NH}_3(aq) \rightarrow [\text{Ag(NH}_3)_2]\text{Cl}(aq)
$$

</details>

3. Write the balanced chemical equation for the small-scale preparation of ammonia by heating ammonium sulphate with caustic soda ($\text{NaOH}$).

<details>
<summary>Show Answer & Explanation</summary>

$$
(\text{NH}_4)_2\text{SO}_4 + 2\text{NaOH} \rightarrow 2\text{NH}_3 + 2\text{H}_2\text{O} + \text{Na}_2\text{SO}_4
$$

</details>

