# Crystal Defects and Non Stoichiometric Solids

## Introduction

Imagine a freshly tiled floor that looks flawless from across the room. Up close, you might spot a missing tile here, an extra sliver wedged into a gap there, or a tile that has slipped slightly out of alignment. Real crystals behave the exact same way.

Although crystalline solids have both short-range and long-range order in the arrangement of their constituent particles, **no real crystal is completely perfect**. Usually, a solid is an aggregate of a large number of small crystals that contain imperfections, especially when crystallisation happens at a fast or moderate rate. Even single crystals grown at an extremely slow rate are not completely free of defects.

Why does this matter? These tiny atomic-scale irregularities called **crystal defects** control many of the most useful properties of solids:
* **Density** (whether a crystal is lighter or heavier than its ideal lattice predicts)
* **Colour** (why colourless salts like $\text{NaCl}$ or $\text{LiCl}$ turn yellow or pink)
* **Electrical conductivity and semiconductor behaviour** (turning insulators into $n$-type or $p$-type conductors)
* **Dielectric constant** (how a crystal responds to an electric field)

### Prerequisites
To get the most out of this lesson, you should be comfortable with:
* Basic unit cells (simple cubic and face-centred cubic / FCC) and the number of particles per unit cell ($Z$).
* The ideal crystal density formula: $d = \frac{Z \times M}{N_A \times a^3}$.
* The difference between ionic solids (made of cations and anions) and non-ionic solids (made of neutral atoms or molecules).

---

## Point Defects vs Line Defects

Crystal defects are irregularities or deviations from the ideal arrangement of constituent particles. Broadly, they are divided into two categories:
* **Point defects:** Irregularities or deviations from the ideal arrangement around a single point or an atom in a crystalline substance.
* **Line defects:** Irregularities or deviations from the ideal arrangement across entire rows of lattice points.

In this lesson, we focus on **point defects**, which are classified into three main families:

```mermaid
flowchart TD
    A[Point Defects] --> B[Stoichiometric Defects]
    A --> C[Non-Stoichiometric Defects]
    A --> D[Impurity Defects]
    B --> B1[Non-Ionic: Vacancy & Interstitial]
    B --> B2[Ionic: Schottky & Frenkel]
    C --> C1[Metal Excess Defect]
    C --> C2[Metal Deficiency Defect]
```

---

## Non-Ionic Stoichiometric Point Defects

**Stoichiometric defects** are point defects that **do not disturb the stoichiometry** (the chemical formula ratio) of the solid. They are also called **intrinsic** or **thermodynamic defects**.

In **non-ionic solids** (where particles are neutral atoms or molecules and there is no charge balance to worry about), these appear in two simple forms:

### 1. Vacancy Defect
**Intuition:** Think of a packed movie theatre where a few people get up and leave. The seating grid stays the same size, but there are now empty seats, so the total mass inside the room drops.

When some lattice sites are vacant, the crystal has a **vacancy defect**.
* **Effect on density:** Since mass decreases while volume stays essentially the same, a vacancy defect **decreases the density** of the substance.
* **How it forms:** This defect can also develop when a substance is **heated**, as thermal energy knocks particles out of their normal lattice sites.

### 2. Interstitial Defect
**Intuition:** Now imagine extra guests squeezing into the aisles between the occupied seats. The room's dimensions have not changed, but more people are packed into the same space.

When some constituent particles (atoms or molecules) occupy an **interstitial site** (the empty spaces between regular lattice points), the crystal has an **interstitial defect**.
* **Effect on density:** Since extra particles add mass without expanding the crystal lattice, an interstitial defect **increases the density** of the substance.

| Feature | Vacancy Defect | Interstitial Defect |
| :--- | :--- | :--- |
| **Type of solid** | Non-ionic solids | Non-ionic solids |
| **What happens** | Some lattice sites are empty | Extra particles occupy interstitial sites |
| **Effect on density** | **Decreases** density | **Increases** density |
| **Effect of heating** | Can be created by heating |   |

---

## Stoichiometric Defects in Ionic Solids

Ionic solids cannot simply lose a random cation or shove an extra anion into a gap, because **an ionic crystal must always maintain electrical neutrality**. Instead of simple vacancy or interstitial defects, ionic solids show **Schottky** and **Frenkel** defects.

### 1. Schottky Defect
**Intuition:** If an ionic crystal loses a positive ion, it must also lose an equal amount of negative charge so the crystal does not build up a net electric charge. It is like removing one boy and one girl from a dance floor so the pairs remain balanced.

A **Schottky defect** is essentially a vacancy defect in ionic solids where **equal numbers of cations and anions are missing** (in their stoichiometric ratio) to maintain electrical neutrality.

![Schottky defect showing paired cation and anion vacancies](assets/schottky-defect.webp)

* **Effect on density:** Because ions are missing from the lattice, the mass of the crystal drops while its volume remains unchanged. Therefore, a large number of Schottky defects **significantly decreases the density** of the solid.
* **How common is it?** At room temperature in $\text{NaCl}$, there are approximately $10^6$ Schottky pairs per $\text{cm}^3$. Since $1\text{ cm}^3$ of $\text{NaCl}$ contains about $10^{22}$ ions, the fraction of Schottky defects is:
  
$$
\text{Ions per Schottky pair} = \frac{10^{22}\text{ ions}}{10^6\text{ pairs}} = 10^{16}\text{ ions per pair}
$$

  That means there is **one Schottky defect per $10^{16}$ ions**.
* **Which compounds show it?** Ionic substances in which the **cation and anion are of almost similar sizes**.
  * **Examples:** $\text{NaCl}$, $\text{KCl}$, $\text{CsCl}$, and $\text{AgBr}$.

#### Deriving the Density of a Crystal with Schottky Defects
Normally, the density of a unit cell is:

$$
d = \frac{Z \times M}{N_A \times a^3}
$$

where $Z$ is the number of formula units per unit cell, $M$ is the molar mass, $N_A$ is Avogadro's number, and $a$ is the edge length.

If a crystal has a fraction $f$ of Schottky defects (meaning a fraction $f$ of cation–anion pairs are missing), only $(1 - f)$ of the formula units remain in the unit cell. Therefore, the **effective number of formula units** becomes:

$$
Z_{\text{eff}} = Z \times (1 - f)
$$

Substituting $Z_{\text{eff}}$ into the density equation gives:

$$
d = \frac{Z(1 - f) \times M}{N_A \times a^3}
$$

---

### 2. Frenkel Defect
**Intuition:** Imagine a small child slipping out of their assigned seat and squeezing into the narrow gap between two rows. Nobody left the room the total headcount is identical but there is now an empty seat at the original spot and a crowded gap nearby.

In a **Frenkel defect**, the **smaller ion (usually the cation)** leaves its normal lattice site and moves into an **interstitial site**.
* It creates a **vacancy defect** at its original site and an **interstitial defect** at its new location.
* Because an ion simply moves from one place to another inside the same crystal, it is also called a **dislocation defect**.

![Frenkel defect in AgCl showing displaced interstitial cation](assets/frenkel-defect.webp)

* **Effect on density:** **Density remains unchanged**, because no ions leave or enter the crystal.
* **Effect on electrical and dielectric properties:**
  * Moving ions create mobile vacancies/defects that make solid crystals **better electrical conductors**.
  * Having ions displaced into interstitial sites **increases the dielectric constant** of the crystal.
* **Which compounds show it?** Ionic substances with a **large difference in the sizes of the cation and anion** (so the small cation can fit into an interstitial void).
  * **Examples:** $\text{ZnS}$, $\text{AgCl}$, $\text{AgBr}$, and $\text{AgI}$ (due to the small size of $\text{Zn}^{2+}$ and $\text{Ag}^+$ ions).

> **Important Exception   $\text{AgBr}$:** Silver bromide ($\text{AgBr}$) shows **both** Schottky and Frenkel defects because its cation-to-anion radius ratio is intermediate neither too large nor too small.

### Schottky vs Frenkel Defect at a Glance

| Property | Schottky Defect | Frenkel Defect |
| :--- | :--- | :--- |
| **Nature of defect** | Paired cation and anion vacancies | Smaller ion (usually cation) dislocated to an interstitial site |
| **Other name** | Ionic vacancy defect | **Dislocation defect** |
| **Ion size requirement** | Cation and anion have **almost similar sizes** | **Large difference** in size between cation and anion |
| **Effect on density** | **Decreases** density | **No change** in density |
| **Effect on dielectric constant** | Remains nearly unchanged | **Increases** dielectric constant |
| **Examples** | $\text{NaCl}$, $\text{KCl}$, $\text{CsCl}$, $\text{AgBr}$ | $\text{ZnS}$, $\text{AgCl}$, $\text{AgBr}$, $\text{AgI}$ |

*(Note: Ionic solids can also show **Impurity Defects** when foreign ions replace host ions for example, crystallising molten $\text{NaCl}$ with a little $\text{SrCl}_2$, where each $\text{Sr}^{2+}$ replaces two $\text{Na}^+$ ions, leaving one cationic vacancy. A similar solid solution forms between $\text{CdCl}_2$ and $\text{AgCl}$.)*

---

## Non-Stoichiometric Defects

Many inorganic solids do not have their elements in exact whole-number stoichiometric ratios because of defects in their crystal structures. These are called **non-stoichiometric defects**, and they come in two types: **metal excess** and **metal deficiency**.

### 1. Metal Excess Defect

#### (a) Metal Excess Defect due to Anionic Vacancies ($F$-Centres)
**Intuition:** Imagine heating table salt ($\text{NaCl}$) in a cloud of sodium vapour. Sodium atoms land on the crystal surface, tempting chloride ions ($\text{Cl}^-$) to migrate out to meet them. To keep the crystal electrically neutral, the electrons left behind by the sodium atoms sneak into the empty $\text{Cl}^-$ spots inside the crystal.

When alkali halides like $\text{NaCl}$, $\text{LiCl}$, or $\text{KCl}$ are heated in an atmosphere of their own metal vapour:
1. Metal atoms (e.g., $\text{Na}$) deposit on the surface of the crystal.
2. $\text{Cl}^-$ ions diffuse to the surface and combine with $\text{Na}$ atoms to form $\text{NaCl}$, while $\text{Na}$ loses an electron to become $\text{Na}^+$:
   
$$
\text{Na} + \text{Cl}^- \longrightarrow \text{Na}^+ + \text{Cl}^- + e^-
$$

3. The released electrons diffuse into the crystal and occupy the empty **anionic sites**. The formula shifts slightly to $\text{Na}_{1+x}\text{Cl}$.

The **anionic sites occupied by unpaired electrons** are called **$F$-centres** (from the German word *Farbzentrum*, meaning **colour centre**).

**Why do $F$-centres create colour and change properties?**
* **Colour:** When visible light falls on the crystal, the trapped electrons absorb energy and get excited, imparting characteristic colours:
  * Excess $\text{Na}$ in $\text{NaCl}$ $\rightarrow$ **Yellow**
  * Excess $\text{Li}$ in $\text{LiCl}$ $\rightarrow$ **Pink**
  * Excess $\text{K}$ in $\text{KCl}$ $\rightarrow$ **Violet (or lilac)**
* **Conductivity:** The free/trapped electrons increase electrical and thermal conductance, turning the crystal into an **$n$-type semiconductor**.
* **Magnetism:** Because the trapped electrons are unpaired, **paramagnetism increases**.

#### (b) Metal Excess Defect due to Extra Cations at Interstitial Sites
Zinc oxide ($\text{ZnO}$) is **white** at room temperature. On heating, it loses oxygen and **turns yellow**:

$$
\text{ZnO} \xrightarrow{\text{heating}} \text{Zn}^{2+} + \frac{1}{2}\text{O}_2\uparrow + 2e^-
$$

The $\text{O}^{2-}$ ions are oxidised to $\text{O}_2$ gas, which escapes. The excess $\text{Zn}^{2+}$ ions move into **interstitial sites**, and the liberated electrons move into **neighbouring interstitial sites** (creating $F$-centres), giving the non-stoichiometric formula $\text{Zn}_{1+x}\text{O}$.

---

### 2. Metal Deficiency Defect
**Intuition:** Some transition metals can easily switch between two positive oxidation states (like $+2$ and $+3$). If a few $+2$ ions go missing from the crystal, the remaining ions can "step up" to $+3$ to keep the total positive charge equal to the negative charge.

Many transition-metal solids are difficult to prepare in exact stoichiometric composition and contain **less metal** than the ideal formula. A classic example is iron(II) oxide, $\text{FeO}$, which is mostly found with compositions ranging from $\text{Fe}_{0.93}\text{O}$ to $\text{Fe}_{0.96}\text{O}$ (often written as $\text{Fe}_{0.95}\text{O}$ or $\text{Fe}_{0.9}\text{O}$).

**How it works step by step (Charge Balance):**
1. Normal $\text{FeO}$ is oxidised by atmospheric $\text{O}_2$:
   
$$
\frac{1}{2}\text{O}_2 + 2e^- \longrightarrow \text{O}^{2-}
$$

2. To supply these electrons, some $\text{Fe}^{2+}$ ions are oxidised to $\text{Fe}^{3+}$:
   
$$
2\text{Fe}^{2+} \longrightarrow 2\text{Fe}^{3+} + 2e^-
$$

3. Overall, for every $\text{O}_2$ molecule absorbed, **$4\text{ Fe}^{2+}$ ions are oxidised to $\text{Fe}^{3+}$**, and the formula becomes $\text{FeO}_{1+x}$ or $\text{Fe}_{\frac{1}{1+x}}\text{O}$.
4. Because some $\text{Fe}^{2+}$ cations are missing and replaced by fewer $\text{Fe}^{3+}$ ions (two $\text{Fe}^{3+}$ ions carry the same $+6$ charge as three $\text{Fe}^{2+}$ ions), cationic vacancies are created.
5. **Conduction:** Electrons can hop from $\text{Fe}^{2+}$ to $\text{Fe}^{3+}$ sites, making the positive charge appear to move through the crystal. This increases electrical conductance and makes the solid a **$p$-type semiconductor**.

---

## Worked Examples

### Example 1: Effect of Heating a Solid (Easy)
**Question:** What type of defect can arise when a solid is heated? Which physical property is affected by it and in what way?

**Idea / Strategy:** Think about what happens to particles in a lattice when thermal energy is supplied some gain enough energy to leave their lattice sites.

**Solution:**
1. When a solid is heated, some constituent particles leave their regular lattice sites, creating **vacancy defects**.
2. Because particles are missing from the same crystal volume, the mass decreases while the volume remains essentially the same.
3. **Result:** The **density** of the substance **decreases**.

---

### Example 2: Identifying Stoichiometric Defects in $\text{ZnS}$ and $\text{AgBr}$ (Easy)
**Question:** What type of stoichiometric defect is shown by (i) $\text{ZnS}$ and (ii) $\text{AgBr}$?

**Idea / Strategy:** Compare the relative sizes of the cation and anion in each ionic solid. A large size difference favours Frenkel defects; similar sizes favour Schottky defects.

**Solution:**
1. **$\text{ZnS}$:** The $\text{Zn}^{2+}$ cation is much smaller than the $\text{S}^{2-}$ anion. Because of this large size difference, $\text{Zn}^{2+}$ can easily slip into an interstitial site. Thus, $\text{ZnS}$ shows a **Frenkel defect**.
2. **$\text{AgBr}$:** $\text{AgBr}$ is a special exception whose radius ratio is neither too large nor too small. Therefore, $\text{AgBr}$ shows **both Frenkel and Schottky defects**.

---

### Example 3: Colour from Anionic Vacancies in $\text{LiCl}$ (Medium)
**Question:** Ionic solids that have anionic vacancies due to metal excess defect develop colour. Explain this with the help of a suitable example such as $\text{LiCl}$.

**Idea / Strategy:** Connect anionic vacancies $\rightarrow$ trapped electrons ($F$-centres) $\rightarrow$ absorption of visible light.

**Solution:**
1. When $\text{LiCl}$ crystals are heated in an atmosphere of lithium vapour, $\text{Li}$ atoms deposit on the surface and $\text{Cl}^-$ ions diffuse out to combine with them, releasing electrons.
2. These liberated electrons diffuse into the crystal and get trapped at the empty anionic sites, forming **$F$-centres** (colour centres).
3. When visible light falls on the crystal, these unpaired electrons absorb energy from the light and get **excited** to higher energy levels.
4. This excitation imparts a **pink colour** to $\text{LiCl}$ crystals (just as excess $\text{Na}$ makes $\text{NaCl}$ yellow and excess $\text{K}$ makes $\text{KCl}$ violet/lilac).

---

### Example 4: Explaining the Defect in $\text{Fe}_{0.9}\text{O}$ (Medium)
**Question:** Explain the kind of defect present in solid $\text{Fe}_{0.9}\text{O}$ and how it affects electrical conductivity.

**Idea / Strategy:** Notice that the metal-to-oxygen ratio is less than $1:1$ ($0.9 < 1$). This points directly to a metal deficiency defect maintained by mixed oxidation states ($\text{Fe}^{2+}$ and $\text{Fe}^{3+}$).

**Solution:**
1. $\text{Fe}_{0.9}\text{O}$ exhibits a **metal deficiency defect**.
2. Normal $\text{FeO}$ is oxidised by $\text{O}_2$, where $\text{O}_2$ gains electrons to form $\text{O}^{2-}$:
   
$$
\frac{1}{2}\text{O}_2 + 2e^- \longrightarrow \text{O}^{2-}
$$

3. To supply these electrons, some $\text{Fe}^{2+}$ ions get oxidised to $\text{Fe}^{3+}$:
   
$$
2\text{Fe}^{2+} \longrightarrow 2\text{Fe}^{3+} + 2e^-
$$

4. For every $\text{O}_2$ molecule, $4\text{ Fe}^{2+}$ ions are oxidised to $\text{Fe}^{3+}$. The formula becomes $\text{FeO}_{1+x}$, or equivalently $\text{Fe}_{\frac{1}{1+x}}\text{O}$, where some $\text{Fe}^{2+}$ sites are vacant to maintain electrical neutrality.
5. **Effect on conductivity:** Because of the presence of $\text{Fe}^{3+}$ alongside $\text{Fe}^{2+}$, electrical conductance **increases**, and the crystal behaves as a **$p$-type semiconductor**.

---

### Example 5: Density of an $\text{NaCl}$-Type Solid with $20\%$ Schottky Defect (JEE Level)
**Question:** Calculate the density of an $\text{NaCl}$-type ionic solid $\text{AB}$ ($M_w = 60\text{ g/mol}$) in $\text{g/cm}^3$ if the shortest distance between two nearest neighbours is $100\text{ pm}$ and the solid has $20\%$ Schottky defect. (Take $N_A = 6 \times 10^{23}\text{ mol}^{-1}$.)

**Idea / Strategy:** In an $\text{NaCl}$-type crystal, $Z = 4$ and the nearest-neighbour distance is $a/2$. A $20\%$ Schottky defect reduces the effective number of formula units $Z_{\text{eff}}$ to $80\%$ of $4$.

**Solution:**
1. **Find the effective number of formula units ($Z_{\text{eff}}$):**
   An ideal $\text{NaCl}$-type unit cell has $Z = 4$. With $20\%$ Schottky defect, $20\%$ of the pairs are missing, so $80\%$ remain:
   
$$
Z_{\text{eff}} = 4 \times (1 - 0.20) = 4 \times 0.8 = 3.2
$$

2. **Find the edge length ($a$):**
   In an $\text{NaCl}$ lattice, the shortest distance between two nearest neighbours ($\text{A}^+$ and $\text{B}^-$) is $\frac{a}{2}$:
   
$$
\frac{a}{2} = 100\text{ pm} \implies a = 200\text{ pm} = 200 \times 10^{-10}\text{ cm} = 2 \times 10^{-8}\text{ cm}
$$

3. **Calculate the unit cell volume ($a^3$):**
   
$$
a^3 = (2 \times 10^{-8}\text{ cm})^3 = 8 \times 10^{-24}\text{ cm}^3
$$

4. **Compute the density ($d$):**
   
$$
d = \frac{Z_{\text{eff}} \times M_w}{N_A \times a^3} = \frac{3.2 \times 60}{6 \times 10^{23} \times 8 \times 10^{-24}}
$$

   
$$
d = \frac{3.2 \times 60 \times 10}{6 \times 8} = \frac{1920}{48} = 40\text{ g/cm}^3
$$

---

## Common Mistakes and JEE Traps

| Trap / Misconception | What Students Often Write (Wrong) | Correct Concept (Right) |
| :--- | :--- | :--- |
| **Density in Frenkel defect** | "Frenkel defect creates a vacancy, so density decreases." | **Density stays unchanged** because the displaced ion remains inside the crystal at an interstitial site. |
| **Forgetting $Z_{\text{eff}}$ in Schottky density problems** | Using $Z = 4$ directly for $\text{NaCl}$-type solids even when a $\%$ Schottky defect is given. | Reduce $Z$ proportionally: $Z_{\text{eff}} = Z \times (1 - \text{defect fraction})$. |
| **$n$-type vs $p$-type in non-stoichiometric solids** | Mixing up which defect gives $n$-type and which gives $p$-type conduction. | **Metal excess** (excess electrons / $F$-centres) $\rightarrow$ **$n$-type**; **Metal deficiency** (e.g., $\text{Fe}_{0.9}\text{O}$) $\rightarrow$ **$p$-type**. |
| **Nearest-neighbour distance in $\text{NaCl}$** | Taking $a = 100\text{ pm}$ when given "shortest distance between two nearest neighbours $= 100\text{ pm}$." | In $\text{NaCl}$ (FCC + octahedral void), nearest-neighbour distance is $a/2$, so $a = 2 \times 100 = 200\text{ pm}$. |

---

## Quick Check (Try It Yourself)

1. **A crystal of $\text{KCl}$ is heated in potassium vapour and turns violet (lilac). What kind of defect is formed, and what are the trapped electrons called?**

<details>
<summary>Show Answer & Explanation</summary>

It forms a **metal excess defect due to anionic vacancies**. The unpaired electrons trapped in the empty anionic ($\text{Cl}^-$) sites are called **$F$-centres** (colour centres), which absorb visible light and impart the violet/lilac colour.

</details>

2. **Why does $\text{AgCl}$ show a Frenkel defect while $\text{NaCl}$ shows a Schottky defect?**

<details>
<summary>Show Answer & Explanation</summary>

In $\text{AgCl}$, there is a **large size difference** between the small $\text{Ag}^+$ cation and the larger $\text{Cl}^-$ anion, allowing $\text{Ag}^+$ to slip into an interstitial site (Frenkel defect). In $\text{NaCl}$, the cation and anion have **almost similar sizes**, so it shows a Schottky defect.

</details>

3. **An $\text{NaCl}$-type solid $\text{XY}$ ($M_w = 80\text{ g/mol}$) has an edge length $a = 200\text{ pm}$ and $25\%$ Schottky defect. What is its density? (Take $N_A = 6 \times 10^{23}\text{ mol}^{-1}$.)**

<details>
<summary>Show Answer & Explanation</summary>

With $25\%$ Schottky defect, $Z_{\text{eff}} = 4 \times (1 - 0.25) = 3$. Using $a = 2 \times 10^{-8}\text{ cm}$ ($a^3 = 8 \times 10^{-24}\text{ cm}^3$):
   
$$
d = \frac{3 \times 80}{6 \times 10^{23} \times 8 \times 10^{-24}} = \frac{240}{4.8} = 50\text{ g/cm}^3
$$

</details>

