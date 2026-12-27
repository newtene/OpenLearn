## Introduction

Boron sits at the top of Group 13 as a small, electron-deficient non-metal that refuses to form simple $+3$ cations and instead builds covalent networks, clusters, and unusual multi-centre bonds. Its three flagship compounds   **borax**, **orthoboric acid**, and **diborane**   appear everywhere from glassmaking and laundry brighteners to qualitative metal-ion testing and high-energy hydride chemistry.

Think of a boron atom in its trivalent state like a three-legged stool with an empty fourth socket: it has only six valence electrons around it, so it constantly looks for ways to share or accept electron pairs to complete its octet. That single electronic habit explains why borax forms a four-boron cage, why boric acid acts as a Lewis acid by grabbing $\text{OH}^-$ from water, and why diborane bridges two boron atoms with "banana" bonds.

**Prerequisites:** Basic familiarity with Lewis acids and bases, $sp^2$ and $sp^3$ hybridisation, hydrogen bonding, and Le-Chatelier principle.

---

## Borax ($\text{Na}_2\text{B}_4\text{O}_7\cdot 10\text{H}_2\text{O}$)

### Preparation of Borax from Colemanite

Borax is obtained industrially from the mineral **colemanite** ($2\text{CaO}\cdot 3\text{B}_2\text{O}_3$) by boiling it with aqueous sodium carbonate ($\text{Na}_2\text{CO}_3$). Calcium precipitates out as insoluble $\text{CaCO}_3$, leaving borax and sodium metaborate ($\text{NaBO}_2$) in solution:

$$
2\text{CaO}\cdot 3\text{B}_2\text{O}_3 + 2\text{Na}_2\text{CO}_3 \rightarrow 2\text{CaCO}_3\downarrow + \text{Na}_2\text{B}_4\text{O}_7 + 2\text{NaBO}_2
$$

The mixture is filtered to remove the $\text{CaCO}_3$ residue. The filtrate containing $\text{Na}_2\text{B}_4\text{O}_7$ and $\text{NaBO}_2$ is concentrated and cooled to crystallise out $\text{Na}_2\text{B}_4\text{O}_7\cdot 10\text{H}_2\text{O}$, which is separated by filtration. To recover the remaining boron from the mother liquor containing $\text{NaBO}_2$, $\text{CO}_2$ gas is passed through the solution, converting $\text{NaBO}_2$ into more borax, which crystallises out again:

$$
4\text{NaBO}_2 + \text{CO}_2 \rightarrow \text{Na}_2\text{B}_4\text{O}_7 + \text{Na}_2\text{CO}_3
$$

```mermaid
flowchart TD
    A["Colemanite: 2CaO·3B2O3 + 2Na2CO3"] --> B["Filter out CaCO3 residue"]
    B --> C["Filtrate: Na2B4O7 + NaBO2"]
    C --> D["Concentrate and crystallise"]
    D --> E["Filter crystals of Na2B4O7·10H2O"]
    D --> F["Remaining NaBO2 solution"]
    F --> G["Pass CO2 gas: 4NaBO2 + CO2 -> Na2B4O7 + Na2CO3"]
    G --> H["Crystallise out more Na2B4O7·10H2O"]
```

### Structure and Aqueous Behaviour of Borax

Although commonly written as $\text{Na}_2\text{B}_4\text{O}_7\cdot 10\text{H}_2\text{O}$, borax is a white crystalline solid that actually contains the tetranuclear anion $[\text{B}_4\text{O}_5(\text{OH})_4]^{2-}$. Because two of the water molecules are chemically bound as four $-\text{OH}$ groups inside this anion, the correct structural formula of borax is:

$$
\text{Na}_2[\text{B}_4\text{O}_5(\text{OH})_4]\cdot 8\text{H}_2\text{O}
$$

When borax dissolves in water, it hydrolyses to produce a strong base ($\text{NaOH}$) and a weak acid ($\text{H}_3\text{BO}_3$), making the resulting aqueous solution **alkaline**:

$$
\text{Na}_2\text{B}_4\text{O}_7 + 7\text{H}_2\text{O} \rightarrow 2\text{NaOH} + 4\text{H}_3\text{BO}_3
$$

### Heating and the Borax Bead Test

On heating, borax first loses its water molecules of crystallisation and swells up into a fluffy anhydrous mass. On further heating, it melts into a transparent liquid that solidifies into a glass-like material called a **borax bead**, consisting of sodium metaborate ($\text{NaBO}_2$) and boric anhydride ($\text{B}_2\text{O}_3$):

$$
\text{Na}_2\text{B}_4\text{O}_7\cdot 10\text{H}_2\text{O} \xrightarrow{\Delta} \text{Na}_2\text{B}_4\text{O}_7 \xrightarrow{\Delta} 2\text{NaBO}_2 + \text{B}_2\text{O}_3
$$

The metaborates of many transition metals have characteristic colours, which makes the **borax bead test** useful for identifying transition metal ions in the laboratory. For example, when borax is heated in a Bunsen burner flame with cobalt(II) oxide ($\text{CoO}$) on a loop of platinum wire, $\text{B}_2\text{O}_3$ reacts with $\text{CoO}$ to form a **blue-coloured** $\text{Co}(\text{BO}_2)_2$ bead.

---

## Orthoboric Acid ($\text{H}_3\text{BO}_3$ or $\text{B}(\text{OH})_3$)

### Preparation and Physical Properties

Orthoboric acid is prepared in the laboratory by acidifying a concentrated aqueous solution of borax with hydrochloric acid:

$$
\text{Na}_2\text{B}_4\text{O}_7 + 2\text{HCl} + 5\text{H}_2\text{O} \rightarrow 2\text{NaCl} + 4\text{B}(\text{OH})_3
$$

It is also formed by the **hydrolysis** (reaction with water or dilute acid) of most covalent boron compounds, such as boron halides and hydrides.

Physically, orthoboric acid is a **white crystalline solid** with a characteristic **soapy touch**. It is **sparingly soluble in cold water**, but **highly soluble in hot water**.

### Weak Monobasic Lewis Acid Character

Unlike typical proton-donating Brønsted acids, $\text{B}(\text{OH})_3$ does **not** donate an $\text{H}^+$ ion directly. Instead, because boron has an incomplete octet, it acts as a **weak monobasic Lewis acid** by accepting an $\text{OH}^-$ ion from water and releasing $\text{H}_3\text{O}^+$:

$$
\text{B}(\text{OH})_3 + 2\text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + [\text{B}(\text{OH})_4]^-
$$

### Titration with $\text{NaOH}$ Using cis-Diols

Because $\text{B}(\text{OH})_3$ only partially reacts with water to form $\text{H}_3\text{O}^+$ and $[\text{B}(\text{OH})_4]^-$, it is too weak an acid to be titrated satisfactorily against $\text{NaOH}$ directly no sharp end point is obtained.

However, if certain polyhydroxy compounds containing **cis-diol** groups such as **glycerol**, **mannitol**, or **sugar** are added to the titration mixture, $\text{B}(\text{OH})_3$ behaves as a **strong monobasic acid** and can be titrated sharply against $\text{NaOH}$ using **phenolphthalein** as the indicator:

$$
\text{B}(\text{OH})_3 + \text{NaOH} \rightleftharpoons \text{Na}[\text{B}(\text{OH})_4]
$$

Why does a cis-diol work? By **Le-Chatelier principle**, the cis-diol reacts with the $[\text{B}(\text{OH})_4]^-$ ion formed on the right-hand side to produce a **very stable cyclic complex** (releasing $2\text{H}_2\text{O}$). Removing $[\text{B}(\text{OH})_4]^-$ from the solution shifts the equilibrium continuously in the forward direction, driving the acid-base reaction to completion.

### Thermal Decomposition of Orthoboric Acid

Heating orthoboric acid causes stepwise dehydration. Above $370\text{ K}$ ($100^\circ\text{C}$), it loses water to form **metaboric acid** ($\text{HBO}_2$). At $140^\circ\text{C}$, it converts into **tetraboric acid** ($\text{H}_2\text{B}_4\text{O}_7$), and on strong heating (red hot), it yields **boric oxide** ($\text{B}_2\text{O}_3$) as a glassy mass:

$$
\text{H}_3\text{BO}_3 \xrightarrow{100^\circ\text{C}} \text{HBO}_2 \xrightarrow{140^\circ\text{C}} \text{H}_2\text{B}_4\text{O}_7 \xrightarrow{\text{red hot}} \text{B}_2\text{O}_3
$$

### Layered Structure and Uses of Orthoboric Acid

In the solid state, orthoboric acid has a **2D layered structure** in which planar trigonal $\text{BO}_3$ units are linked together by **hydrogen bonds**. Because adjacent layers are held together only by weak van der Waals forces, they slide easily over one another explaining its soapy feel.

**Uses of orthoboric acid:**

- Manufacturing of **optical glasses**.
- Combined with **borax**, it is used in the preparation of a **buffer solution**.

### Sodium Peroxyborate

When orthoboric acid reacts with hydrogen peroxide ($\text{H}_2\text{O}_2$) followed by $\text{NaOH}$, it forms **sodium peroxyborate**, which is used in washing powders as a **brightener**:

$$
\text{H}_3\text{BO}_3 + \text{H}_2\text{O}_2 \rightarrow (\text{H}_2\text{O}) + (\text{HO})_2\text{B}-\text{O}-\text{O}-\text{H} \xrightarrow{\text{NaOH}} \text{Na}_2[(\text{HO})_2\text{B}(\text{O}-\text{O})_2\text{B}(\text{OH})_2]\cdot 6\text{H}_2\text{O}
$$

---

## Diborane ($\text{B}_2\text{H}_6$)

Diborane is the simplest boron hydride known. Because each boron atom has only 3 valence electrons and each hydrogen has 1, $\text{B}_2\text{H}_6$ has only $2(3) + 6(1) = 12$ valence electrons too few for seven standard $2$-centre-$2$-electron ($2c\text{-}2e$) covalent bonds (which would require $14$ electrons).

### Structure and Bonding in Diborane

Diborane solves this electron deficiency with a clever hybrid bonding geometry:

![2D structure of diborane B2H6 showing terminal and bridging B-H bond lengths and angles](assets/diborane-dimensions.webp)
*Figure: Geometry of diborane (B2H6) showing the shorter terminal 2c-2e B-H bonds and longer bridging 3c-2e B-H-B bonds.*

- **In-plane terminal bonds:** The two boron atoms and the **four terminal hydrogen atoms** ($\text{H}_t$) lie in **one plane**. Each terminal $\text{B}-\text{H}_t$ bond is a regular **two-centre, two-electron ($2c\text{-}2e$) bond** with a bond length of **$119\text{ pm}$** and an $\text{H}_t-\text{B}-\text{H}_t$ bond angle of **$120^\circ$**.
- **Out-of-plane bridging ("banana") bonds:** Above and below this plane (in a perpendicular plane) sit **two bridging hydrogen atoms** ($\text{H}_b$). Each $\text{B}-\text{H}_b-\text{B}$ bridge is a **three-centre, two-electron ($3c\text{-}2e$) bond**, often called a **banana bond**, with a longer $\text{B}-\text{H}_b$ bond length of **$134\text{ pm}$** and a smaller $\text{H}_b-\text{B}-\text{H}_b$ angle of **$97^\circ$**.
- **Hybridisation:** Each boron atom uses **$sp^3$ hybrid orbitals** for bonding. Out of the four $sp^3$ hybrid orbitals on each boron atom, three contain one electron each and **one is an empty orbital** (without an electron).

| Structural Parameter | Terminal $\text{B}-\text{H}_t$ | Bridging $\text{B}-\text{H}_b-\text{B}$ |
|---|---|---|
| Number of bonds | $4$ | $2$ |
| Bond type | $2c\text{-}2e$ (normal covalent) | $3c\text{-}2e$ (banana bond) |
| Bond length | $119\text{ pm}$ | $134\text{ pm}$ |
| Bond angle | $120^\circ$ ($\text{H}_t-\text{B}-\text{H}_t$) | $97^\circ$ ($\text{H}_b-\text{B}-\text{H}_b$) |
| Plane | Same plane as both $\text{B}$ atoms | Perpendicular plane (above and below) |

Notice two key consequences of this structure: the bridging bond length is greater than the terminal bond length ($134\text{ pm} > 119\text{ pm}$), and the bridging bond angle is smaller than the terminal bond angle ($97^\circ < 120^\circ$). Furthermore, in substitution reactions, **only the four terminal hydrogens** are substituted:

$$
\text{B}_2\text{H}_6 + 4\text{CH}_3\text{Cl} \rightarrow \text{B}_2\text{H}_2(\text{CH}_3)_4 + 4\text{HCl}
$$

### Preparation Methods of Diborane

1. **From $\text{BF}_3$ and $\text{LiAlH}_4$ (in diethyl ether):**

$$
3\text{LiAlH}_4 + 4\text{BF}_3 \rightarrow 3\text{LiF} + 3\text{AlF}_3 + 2\text{B}_2\text{H}_6
$$

2. **Laboratory method (oxidation of sodium borohydride with iodine):**

$$
2\text{NaBH}_4 + \text{I}_2 \rightarrow \text{B}_2\text{H}_6 + 2\text{NaI} + \text{H}_2
$$

3. **Industrial scale (reaction of $\text{BF}_3$ with sodium hydride at $450\text{ K}$):**

$$
2\text{BF}_3 + 6\text{NaH} \xrightarrow{450\text{ K}} \text{B}_2\text{H}_6 + 6\text{NaF}
$$

4. **Other preparation routes:**

$$
\text{Mg}_3\text{B}_2 + \text{HCl} \rightarrow \text{B}_2\text{H}_6 + \text{B}_4\text{H}_{10} + \text{B}_5\text{H}_9\text{ (etc.)}
$$

$$
\text{B}_4\text{H}_{10} \xrightarrow{\Delta,\ 100^\circ\text{C}} \text{B}_2\text{H}_6 + \text{H}_2 + \text{higher borane}
$$

$$
\text{BCl}_3\ (\text{or }\text{BBr}_3) + 6\text{H}_2 \xrightarrow{\text{electric discharge at low pressure}} \text{B}_2\text{H}_6 + 6\text{HCl}
$$

### Physical Properties and Reactions of Diborane

Diborane is a **colourless, highly toxic gas** with a boiling point of **$180\text{ K}$**. It **catches fire spontaneously** upon exposure to air.

- **Combustion:** Burns in oxygen releasing an enormous amount of energy:

$$
\text{B}_2\text{H}_6 + 3\text{O}_2 \rightarrow \text{B}_2\text{O}_3 + 3\text{H}_2\text{O} \quad (\Delta_c H^\circ = -1976\text{ kJ mol}^{-1})
$$

- **Hydrolysis:** Readily hydrolysed even by cold water to give orthoboric acid and hydrogen gas:

$$
\text{B}_2\text{H}_6(g) + 6\text{H}_2\text{O}(l) \rightarrow 2\text{B}(\text{OH})_3(aq) + 6\text{H}_2(g)
$$

- **Reaction with dry $\text{HCl}$:**

$$
\text{B}_2\text{H}_6 + \text{HCl (dry)} \xrightarrow{\text{anh. }\text{AlCl}_3} \text{B}_2\text{H}_5\text{Cl} + \text{H}_2
$$

- **Reaction with methanol ($\text{MeOH}$):**

$$
\text{B}_2\text{H}_6 + 6\text{MeOH} \rightarrow 2\text{B}(\text{OMe})_3 + 6\text{H}_2
$$

- **Cleavage with Lewis bases ($L$):** Because $\text{B}_2\text{H}_6$ is electron-deficient (a Lewis acid), it undergoes symmetrical cleavage with Lewis bases such as $\text{NMe}_3$ and $\text{CO}$ to form borane adducts ($\text{BH}_3\cdot L$):

$$
\text{B}_2\text{H}_6 + 2\text{NMe}_3 \rightarrow 2\text{BH}_3\cdot\text{NMe}_3
$$

$$
\text{B}_2\text{H}_6 + 2\text{CO} \rightarrow 2\text{BH}_3\cdot\text{CO}
$$

### Reaction with Ammonia and Formation of Borazine

With ammonia ($\text{NH}_3$), diborane undergoes unsymmetrical cleavage to initially form an ionic adduct $\text{B}_2\text{H}_6\cdot 2\text{NH}_3$, formulated as $[\text{BH}_2(\text{NH}_3)_2]^+[\text{BH}_4]^-$. On further heating above $200^\circ\text{C}$, it yields **borazine** ($\text{B}_3\text{N}_3\text{H}_6$), famously known as **"inorganic benzene"** because of its six-membered ring structure with alternating $\text{BH}$ and $\text{NH}$ groups:

![2D structure of borazine B3N3H6 showing alternating BH and NH groups in a six-membered ring](assets/borazine-structure-svg.webp)
*Figure: Borazine (B3N3H6), known as inorganic benzene, formed by alternating BH and NH units in a planar ring.*

$$
3\text{B}_2\text{H}_6 + 6\text{NH}_3 \rightarrow 3[\text{BH}_2(\text{NH}_3)_2]^+[\text{BH}_4]^- \xrightarrow{T > 200^\circ\text{C}} 2\text{B}_3\text{N}_3\text{H}_6 + 12\text{H}_2
$$

Heating borazine further above $200^\circ\text{C}$ polymerises it to $(\text{BN})_x$:

$$
\text{B}_3\text{N}_3\text{H}_6 \xrightarrow{T > 200^\circ\text{C}} (\text{BN})_x
$$

---

## Progressive Worked Examples

### Example 1: Counting Water Molecules and Ion Types in Borax

**Idea / Strategy:** Separate the crystalline water of hydration from the hydroxyl ($-\text{OH}$) groups bound inside the tetranuclear borate anion.

Given the empirical formula $\text{Na}_2\text{B}_4\text{O}_7\cdot 10\text{H}_2\text{O}$, determine:
1. The actual structural formula of borax.
2. The number of water molecules of crystallisation per formula unit.
3. The nature of its aqueous solution.

**Step 1:** Rewrite $\text{Na}_2\text{B}_4\text{O}_7\cdot 10\text{H}_2\text{O}$ using the tetranuclear anion $[\text{B}_4\text{O}_5(\text{OH})_4]^{2-}$. Notice that $[\text{B}_4\text{O}_5(\text{OH})_4]^{2-}$ accounts for $4\text{ B}$, $9\text{ O}$, and $4\text{ H}$ (equivalent to $\text{B}_4\text{O}_7^{2-} + 2\text{H}_2\text{O}$).

**Step 2:** Subtracting those $2\text{H}_2\text{O}$ from $10\text{H}_2\text{O}$ leaves **$8$ water molecules of crystallisation**:

$$
\text{Na}_2[\text{B}_4\text{O}_5(\text{OH})_4]\cdot 8\text{H}_2\text{O}
$$

**Step 3:** In water, borax hydrolyses as $\text{Na}_2\text{B}_4\text{O}_7 + 7\text{H}_2\text{O} \rightarrow 2\text{NaOH} + 4\text{H}_3\text{BO}_3$. Since $\text{NaOH}$ is a strong base and $\text{H}_3\text{BO}_3$ is a weak acid, the aqueous solution is **alkaline**.

---

### Example 2: Explaining the Effect of Mannitol on Boric Acid Titration

**Idea / Strategy:** Combine the Lewis-acid equilibrium of $\text{B}(\text{OH})_3$ with Le-Chatelier principle when a cis-diol is introduced.

Explain why orthoboric acid cannot be titrated directly with $\text{NaOH}$ using phenolphthalein, and why adding mannitol solves the problem.

**Step 1:** Write the aqueous equilibrium of orthoboric acid:

$$
\text{B}(\text{OH})_3 + 2\text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + [\text{B}(\text{OH})_4]^-
$$

Because this reaction occurs only partially, $\text{B}(\text{OH})_3$ acts as a very weak monobasic acid, so titration with $\text{NaOH}$ does not give a sharp end point.

**Step 2:** Mannitol contains **cis-diol** groups. When added, it reacts with $[\text{B}(\text{OH})_4]^-$ to form a **very stable cyclic complex** (eliminating $2\text{H}_2\text{O}$).

**Step 3:** By **Le-Chatelier principle**, removing $[\text{B}(\text{OH})_4]^-$ shifts the equilibrium continuously to the right. As a result, $\text{B}(\text{OH})_3$ behaves as a **strong monobasic acid** and gives a sharp end point with $\text{NaOH}$ using phenolphthalein.

---

### Example 3: Analysing Bonds and Substitution in Diborane

**Idea / Strategy:** Distinguish the four $2c\text{-}2e$ terminal $\text{B}-\text{H}$ bonds from the two $3c\text{-}2e$ bridging $\text{B}-\text{H}-\text{B}$ bonds.

In $\text{B}_2\text{H}_6$, identify:
1. Total number of $2c\text{-}2e$ and $3c\text{-}2e$ bonds.
2. Maximum number of $\text{H}$ atoms that lie in a single plane.
3. The product formed when $\text{B}_2\text{H}_6$ reacts with excess $\text{CH}_3\text{Cl}$.

**Step 1:** Diborane has **$4$ terminal $2c\text{-}2e$ $\text{B}-\text{H}$ bonds** and **$2$ bridging $3c\text{-}2e$ $\text{B}-\text{H}-\text{B}$ banana bonds**.

**Step 2:** Both boron atoms and all four terminal hydrogen atoms lie in one plane, while the two bridging hydrogens lie in a perpendicular plane (above and below). Thus, at most **$4$ hydrogen atoms** (along with $2$ boron atoms, making $6$ atoms total) lie in the same plane.

**Step 3:** Only the $4$ terminal hydrogens undergo substitution, while the $2$ bridging hydrogens remain intact:

$$
\text{B}_2\text{H}_6 + 4\text{CH}_3\text{Cl} \rightarrow \text{B}_2\text{H}_2(\text{CH}_3)_4 + 4\text{HCl}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
|---|---|---|
| Borax structural formula | $\text{Na}_2[\text{B}_4\text{O}_5(\text{OH})_4]\cdot 8\text{H}_2\text{O}$ | Tetranuclear borate anion with $8$ lattice $\text{H}_2\text{O}$ |
| Borax bead composition | $2\text{NaBO}_2 + \text{B}_2\text{O}_3$ | Transparent glassy mixture formed on strong heating |
| Boric acid Lewis acidity | $\text{B}(\text{OH})_3 + 2\text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + [\text{B}(\text{OH})_4]^-$ | Accepts $\text{OH}^-$ rather than donating $\text{H}^+$ |
| Boric acid dehydration | $\text{H}_3\text{BO}_3 \rightarrow \text{HBO}_2 \rightarrow \text{H}_2\text{B}_4\text{O}_7 \rightarrow \text{B}_2\text{O}_3$ | Stepwise heating at $100^\circ\text{C}$, $140^\circ\text{C}$, red hot |
| Diborane terminal bond | $2c\text{-}2e$, $119\text{ pm}$, $120^\circ$ | $4$ bonds in the molecular plane ($\text{pm}$, degrees) |
| Diborane bridging bond | $3c\text{-}2e$, $134\text{ pm}$, $97^\circ$ | $2$ banana bonds perpendicular to plane ($\text{pm}$, degrees) |
| Diborane combustion enthalpy | $\Delta_c H^\circ = -1976\text{ kJ mol}^{-1}$ | Highly exothermic oxidation to $\text{B}_2\text{O}_3$ and $\text{H}_2\text{O}$ |
| Borazine ("inorganic benzene") | $\text{B}_3\text{N}_3\text{H}_6$ | Cyclic ring of alternating $\text{BH}$ and $\text{NH}$ units |

---

## Common Mistakes and JEE Traps

1. **Treating $\text{H}_3\text{BO}_3$ as a tribasic Brønsted acid:**
   - **Wrong:** Assuming $\text{H}_3\text{BO}_3$ donates $3\text{ H}^+$ ions in water.
   - **Right:** $\text{H}_3\text{BO}_3$ is a **weak monobasic Lewis acid** that accepts one $\text{OH}^-$ ion from water to form $[\text{B}(\text{OH})_4]^- + \text{H}_3\text{O}^+$.

2. **Confusing the number of lattice water molecules in borax:**
   - **Wrong:** Saying $\text{Na}_2\text{B}_4\text{O}_7\cdot 10\text{H}_2\text{O}$ has $10$ free water molecules of crystallisation.
   - **Right:** Its true formula is $\text{Na}_2[\text{B}_4\text{O}_5(\text{OH})_4]\cdot 8\text{H}_2\text{O}$, so it has **$8$** water molecules of crystallisation and $4$ $-\text{OH}$ groups inside the $[\text{B}_4\text{O}_5(\text{OH})_4]^{2-}$ anion.

3. **Thinking any diol works for boric acid titration:**
   - **Wrong:** Using a trans-diol to sharpen the $\text{H}_3\text{BO}_3$–$\text{NaOH}$ titration end point.
   - **Right:** Only a **cis-diol** (like glycerol, mannitol, or sugar) can chelate $[\text{B}(\text{OH})_4]^-$ into a stable cyclic complex and shift the equilibrium forward.

4. **Swapping terminal and bridging bond parameters in $\text{B}_2\text{H}_6$:**
   - **Wrong:** Assuming all $\text{B}-\text{H}$ bonds in $\text{B}_2\text{H}_6$ are equal or that all $6$ hydrogens can be substituted by $\text{CH}_3\text{Cl}$.
   - **Right:** Bridging $\text{B}-\text{H}_b$ bonds are longer ($134\text{ pm}$ vs $119\text{ pm}$) and have a smaller angle ($97^\circ$ vs $120^\circ$) than terminal $\text{B}-\text{H}_t$ bonds, and only the **$4$ terminal hydrogens** undergo substitution.

---

## Quick Check (Try It Yourself)

**Question 1:** What is the colour of the bead formed when borax is heated with $\text{CoO}$ on a platinum wire loop in a Bunsen burner flame, and what compound causes this colour?

<details>
<summary>Show Answer & Explanation</summary>

A **blue-coloured** bead is formed due to cobalt(II) metaborate, $\text{Co}(\text{BO}_2)_2$. On heating, borax decomposes to $2\text{NaBO}_2 + \text{B}_2\text{O}_3$, and $\text{B}_2\text{O}_3$ reacts with $\text{CoO}$ to form $\text{Co}(\text{BO}_2)_2$.

</details>

**Question 2:** Write the balanced chemical equation for the laboratory preparation of diborane from sodium borohydride ($\text{NaBH}_4$) and iodine ($\text{I}_2$).

<details>
<summary>Show Answer & Explanation</summary>

Oxidation of $\text{NaBH}_4$ with $\text{I}_2$ produces diborane, sodium iodide, and hydrogen gas:

$$2\text{NaBH}_4 + \text{I}_2 \rightarrow \text{B}_2\text{H}_6 + 2\text{NaI} + \text{H}_2$$

</details>

**Question 3:** What intermediate and final cyclic product are formed when diborane reacts with ammonia ($\text{NH}_3$) followed by heating above $200^\circ\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

Diborane initially forms the ionic adduct $[\text{BH}_2(\text{NH}_3)_2]^+[\text{BH}_4]^-$, which on heating above $200^\circ\text{C}$ yields **borazine** ($\text{B}_3\text{N}_3\text{H}_6$, known as "inorganic benzene") along with $\text{H}_2$ gas:

$$3\text{B}_2\text{H}_6 + 6\text{NH}_3 \rightarrow 3[\text{BH}_2(\text{NH}_3)_2]^+[\text{BH}_4]^- \xrightarrow{T > 200^\circ\text{C}} 2\text{B}_3\text{N}_3\text{H}_6 + 12\text{H}_2$$

</details>

