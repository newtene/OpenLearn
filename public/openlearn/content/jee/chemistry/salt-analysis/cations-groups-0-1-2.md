## Introduction

Imagine you are handed an unmarked white powder in a chemistry laboratory and asked to identify what metal ion is inside it. You cannot tell just by looking many salts look identical to the naked eye. **Step-II wet tests for cations** solve this problem by dissolving the solid into a clear solution and then using a carefully ordered sequence of chemical reagents to separate and confirm individual cations one group at a time.

Think of this systematic separation like sorting coins at a bank using a stack of sieves with progressively smaller holes. The first sieve catches only the largest coins, the second catches the next size, and so on, until every coin is isolated and counted. In wet cation analysis, each **group reagent** acts like a chemical sieve, precipitating a specific set of cations as insoluble chlorides, sulphides, hydroxides, or carbonates while leaving the remaining cations dissolved in solution for the next step.

Before diving into this lesson, you should be familiar with:
- Basic chemical formulas, valencies, and balancing chemical equations.
- The concept of precipitation (forming an insoluble solid when two solutions react).
- Common laboratory acids and bases ($\text{HCl}$, $\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{NaOH}$, and $\text{NH}_4\text{OH}$).

In this lesson, we focus on preparing the **Original Solution (O.S.)**, understanding the master **Group Separation Scheme (Groups Zero to VI)**, and mastering the confirmatory chemistry of **Group Zero ($\text{NH}_4^+$)**, **Group I ($\text{Pb}^{2+}$)**, and **Group II ($\text{Pb}^{2+}$, $\text{Cu}^{2+}$, $\text{As}^{3+}$)**.

---

## Step-II: Wet Tests for Cations and Preparation of Original Solution (O.S.)

In the systematic analysis of an inorganic salt, dry tests (preliminary examination of colour, smell, flame colour, etc.) give useful clues, while **wet tests** carried out in solution provide definitive confirmation. The cations covered in this scheme are $\text{Pb}^{2+}$, $\text{Cu}^{2+}$, $\text{As}^{3+}$, $\text{Al}^{3+}$, $\text{Fe}^{3+}$, $\text{Mn}^{2+}$, $\text{Ni}^{2+}$, $\text{Zn}^{2+}$, $\text{Co}^{2+}$, $\text{Ca}^{2+}$, $\text{Sr}^{2+}$, $\text{Ba}^{2+}$, $\text{Mg}^{2+}$, and $\text{NH}_4^+$ (excluding insoluble salts).

Because wet tests require ions to move freely and react in solution, the very first essential step is to prepare a clear and transparent solution of the salt, called the **Original Solution (O.S.)**. You cannot simply pick any solvent at random; you must test solvents in a strict **sequential order** from mildest to strongest. If the salt does not dissolve in a given solvent even on heating, you discard that attempt and move to the next solvent using fresh salt.

### Sequential Solvents for Preparing the Original Solution

| Step | Solvent | Procedure |
| :--- | :--- | :--- |
| 1 | Distilled water | Take a little salt in a clean boiling tube, add a few $\text{mL}$ of distilled water, and shake. If it does not dissolve, heat until completely dissolved. |
| 2 | Dilute $\text{HCl}$ | If insoluble in water, take fresh salt in a clean boiling tube and add a few $\text{mL}$ of $\text{dil. HCl}$. If insoluble in cold, heat until completely dissolved. |
| 3 | Concentrated $\text{HCl}$ | If insoluble in water and $\text{dil. HCl}$ even on heating, try dissolving in a few $\text{mL}$ of $\text{conc. HCl}$ by heating. |
| 4 | Dilute $\text{HNO}_3$ | If the salt does not dissolve in $\text{conc. HCl}$, dissolve it in dilute nitric acid ($\text{dil. HNO}_3$). |
| 5 | Aqua regia | If it does not dissolve even in nitric acid, try **aqua regia**, a mixture of $\text{conc. HCl}$ and $\text{conc. HNO}_3$ in the volume ratio $3 : 1$. |

**Definition of an Insoluble Salt:** A salt that does not dissolve even in **aqua regia** ($3 : 1$ $\text{conc. HCl} : \text{conc. HNO}_3$) is considered to be an **insoluble salt**.

---

## Group Reagents and the Cation Separation Flow Chart

Once the Original Solution is ready, cations belonging to **Groups I through VI** are precipitated systematically using specific **group reagents**. **Group Zero ($\text{NH}_4^+$)** and **Group VI ($\text{Mg}^{2+}$)** have no group precipitating reagent in this scheme $\text{NH}_4^+$ is tested directly from the solid salt, and $\text{Mg}^{2+}$ is tested directly from the Original Solution if all preceding groups are absent.

The table below summarizes all seven analytical groups, their cations, and their group reagents.

### Table 11: Group Reagents for Precipitating Ions

| Group | Cations | Group Reagent |
| :--- | :--- | :--- |
| Group zero | $\text{NH}_4^+$ | None |
| Group I | $\text{Pb}^{2+}$ | Dilute $\text{HCl}$ |
| Group II | $\text{Pb}^{2+}$, $\text{Cu}^{2+}$, $\text{As}^{3+}$ | $\text{H}_2\text{S}$ gas in presence of $\text{dil. HCl}$ |
| Group III | $\text{Al}^{3+}$, $\text{Fe}^{3+}$ | $\text{NH}_4\text{OH}$ in presence of $\text{NH}_4\text{Cl}$ |
| Group IV | $\text{Co}^{2+}$, $\text{Ni}^{2+}$, $\text{Mn}^{2+}$, $\text{Zn}^{2+}$ | $\text{H}_2\text{S}$ in presence of $\text{NH}_4\text{OH}$ |
| Group V | $\text{Ba}^{2+}$, $\text{Sr}^{2+}$, $\text{Ca}^{2+}$ | $(\text{NH}_4)_2\text{CO}_3$ in presence of $\text{NH}_4\text{OH}$ |
| Group VI | $\text{Mg}^{2+}$ | None |

Notice how the medium changes as you move down the table: Group I and II are precipitated in **acidic** medium ($\text{dil. HCl}$), whereas Groups III, IV, and V are precipitated in **alkaline** medium ($\text{NH}_4\text{OH}$).

### Group Separation Flow Chart

The following flowchart traces the exact decision path from the Original Solution through Groups I to VI:

```mermaid
flowchart TD
    OS["Original Solution (O.S.)"] -->|"Add dil. HCl"| G1Check{"Precipitate formed?"}
    G1Check -->|"Yes"| G1["Group I Precipitate: Pb2+ as chloride"]
    G1Check -->|"No"| G2Step["Pass H2S gas"]
    G2Step --> G2Check{"Precipitate formed?"}
    G2Check -->|"Yes"| G2["Group II Precipitate: Pb2+, Cu2+, As3+ as sulphides"]
    G2Check -->|"No: take O.S."| G3Step["Heat O.S. with conc. HNO3, cool, add solid NH4Cl + excess NH4OH"]
    G3Step --> G3Check{"Precipitate formed?"}
    G3Check -->|"Yes"| G3["Group III Precipitate: Fe3+, Al3+ as hydroxides"]
    G3Check -->|"No"| G4Step["Pass H2S gas"]
    G4Step --> G4Check{"Precipitate formed?"}
    G4Check -->|"Yes"| G4["Group IV Precipitate: Co2+, Ni2+, Mn2+, Zn2+ as sulphides"]
    G4Check -->|"No: take O.S."| G5Step["Add NH4OH and solid (NH4)2CO3"]
    G5Step --> G5Check{"Precipitate formed?"}
    G5Check -->|"Yes"| G5["Group V Precipitate: Ba2+, Sr2+, Ca2+ as carbonates"]
    G5Check -->|"No: take O.S."| G6["Test Group VI: Mg2+"]
```

---

## Group Zero: Analysis of Ammonium Ion ($\text{NH}_4^+$)

Why is $\text{NH}_4^+$ placed in **Group Zero** and tested before adding any group reagents? Because later group reagents (like $\text{NH}_4\text{Cl}$, $\text{NH}_4\text{OH}$, and $(\text{NH}_4)_2\text{CO}_3$) introduce ammonium ions into the solution! Therefore, $\text{NH}_4^+$ must always be tested first using the solid salt itself.

### Procedure and Observations

1. Take $0.1\text{ g}$ of the salt in a test tube, add $1\text{--}2\text{ mL}$ of $\text{NaOH}$ solution, and heat. A characteristic **smell of ammonia** indicates the presence of $\text{NH}_4^+$ ions.
2. Bring a glass rod dipped in hydrochloric acid ($\text{HCl}$) near the mouth of the test tube. **Dense white fumes** are observed.
3. Pass the evolved gas through **Nessler's reagent**. A **brown precipitate** (or brown colouration) is obtained.

### Chemistry of Confirmatory Tests for $\text{NH}_4^+$

When an ammonium salt is heated with sodium hydroxide, ammonia gas ($\text{NH}_3$) is liberated. For example, with ammonium sulphate:

$$
(\text{NH}_4)_2\text{SO}_4 + 2\text{NaOH} \longrightarrow \text{Na}_2\text{SO}_4 + 2\text{NH}_3 + 2\text{H}_2\text{O}
$$

The evolved $\text{NH}_3$ gas reacts with $\text{HCl}$ vapours on the glass rod to form solid ammonium chloride particles, which appear as dense white fumes:

$$
\text{NH}_3 + \text{HCl} \longrightarrow \text{NH}_4\text{Cl}
$$

When $\text{NH}_3$ gas is passed through **Nessler's reagent** (alkaline potassium tetraiodomercurate(II), $\text{K}_2[\text{HgI}_4]$), it forms a brown precipitate of **basic mercury(II) amido-iodide**:

$$
2\text{K}_2[\text{HgI}_4] + \text{NH}_3 + 3\text{KOH} \longrightarrow \text{HgO.Hg(NH}_2\text{)I} + 7\text{KI} + 2\text{H}_2\text{O}
$$

---

## Group I: Analysis of Lead Ion ($\text{Pb}^{2+}$)

Group I contains $\text{Pb}^{2+}$, precipitated as **lead(II) chloride ($\text{PbCl}_2$)** using **dilute $\text{HCl}$**.

How you perform the precipitation depends on how you prepared the Original Solution:
- If the O.S. was prepared in **hot $\text{conc. HCl}$**, take a small amount of O.S. in a test tube, add cold water, and cool under tap water. A **white precipitate** indicates $\text{Pb}^{2+}$ in Group I.
- If the O.S. was prepared in **water**, add $\text{dil. HCl}$. A **white precipitate** indicates $\text{Pb}^{2+}$.

A key property of $\text{PbCl}_2$ is that **it is soluble in hot water**. To confirm $\text{Pb}^{2+}$, dissolve the white $\text{PbCl}_2$ precipitate in hot water and divide the hot solution into three parts, as summarized in Table 12.

### Table 12: Confirmatory Tests for Group I Cation ($\text{Pb}^{2+}$)

| Experiment (on hot $\text{PbCl}_2$ solution) | Observation |
| :--- | :--- |
| 1. Add potassium iodide ($\text{KI}$) solution to the first part. | A **yellow precipitate** is obtained. |
| 2. Add potassium chromate ($\text{K}_2\text{CrO}_4$) solution to the second part. | A **yellow precipitate** is obtained, soluble in $\text{NaOH}$ and insoluble in ammonium acetate solution. |
| 3. Add a few drops of alcohol and dilute $\text{H}_2\text{SO}_4$ to the third part. | A **white precipitate** is obtained, soluble in ammonium acetate solution. |

### Chemistry of Confirmatory Tests for $\text{Pb}^{2+}$ (Group I)

### Test 1: Potassium Iodide ($\text{KI}$) Test

Adding $\text{KI}$ to the hot $\text{PbCl}_2$ solution forms a yellow precipitate of **lead iodide ($\text{PbI}_2$)**:

$$
\text{PbCl}_2 + 2\text{KI} \longrightarrow \text{PbI}_2 + 2\text{KCl}
$$

A striking feature of $\text{PbI}_2$ is that it dissolves in **boiling water** and reappears on cooling as **shining crystals** (often called golden spangles).

### Test 2: Potassium Chromate ($\text{K}_2\text{CrO}_4$) Test

Adding $\text{K}_2\text{CrO}_4$ to the hot $\text{PbCl}_2$ solution gives a yellow precipitate of **lead chromate ($\text{PbCrO}_4$)**:

$$
\text{PbCl}_2 + \text{K}_2\text{CrO}_4 \longrightarrow \text{PbCrO}_4 + 2\text{KCl}
$$

This yellow precipitate dissolves in hot $\text{NaOH}$ solution to form **sodium tetrahydroxoplumbate(II)**:

$$
\text{PbCrO}_4 + 4\text{NaOH} \longrightarrow \text{Na}_2[\text{Pb(OH)}_4] + \text{Na}_2\text{CrO}_4
$$

### Test 3: Dilute Sulphuric Acid and Alcohol Test

Adding a few drops of alcohol followed by $\text{dil. H}_2\text{SO}_4$ produces a white precipitate of **lead sulphate ($\text{PbSO}_4$)**:

$$
\text{PbCl}_2 + \text{H}_2\text{SO}_4 \longrightarrow \text{PbSO}_4 + 2\text{HCl}
$$

Lead sulphate dissolves in ammonium acetate solution (promoted by adding a few drops of acetic acid) due to the formation of **tetraacetatoplumbate(II)** ions.

---

## Group II: Analysis of $\text{Pb}^{2+}$, $\text{Cu}^{2+}$ (Group II-A) and $\text{As}^{3+}$ (Group II-B)

If Group I is absent, add an excess of water to the same test tube, warm the solution, and pass **$\text{H}_2\text{S}$ gas** (generated in a Kipp's apparatus from iron sulphide and sulphuric acid) for $1\text{--}2$ minutes. Shake the test tube. If a precipitate appears, pass more $\text{H}_2\text{S}$ gas to ensure complete precipitation and separate the precipitate.

Wait why does $\text{Pb}^{2+}$ appear in **both** Group I and Group II? Because $\text{PbCl}_2$ is slightly soluble in water, some $\text{Pb}^{2+}$ escapes precipitation in Group I and is precipitated as $\text{PbS}$ in Group II!

### Colour Clues and Separation into Group II-A and Group II-B

- A **black precipitate** indicates $\text{Pb}^{2+}$ or $\text{Cu}^{2+}$.
- A **yellow precipitate** indicates $\text{As}^{3+}$.

To separate Group II into **Group II-A (Copper group: $\text{Pb}^{2+}$, $\text{Cu}^{2+}$)** and **Group II-B (Arsenic group: $\text{As}^{3+}$)**, take the Group II precipitate in a test tube, add an excess of **yellow ammonium sulphide** solution, and shake:
- **Insoluble precipitate:** Group II-A ($\text{Pb}^{2+}$, $\text{Cu}^{2+}$) is present.
- **Soluble precipitate (yellow solution):** Group II-B ($\text{As}^{3+}$) is present.

### Table 13: Confirmatory Tests for Group II-A and Group II-B Cations

| Group II-A ($\text{Pb}^{2+}$, $\text{Cu}^{2+}$)   Black ppt insoluble in yellow $(\text{NH}_4)_2\text{S}$ | Group II-B ($\text{As}^{3+}$)   Yellow ppt soluble in yellow $(\text{NH}_4)_2\text{S}$ |
| :--- | :--- |
| Boil the precipitate with $\text{dil. HNO}_3$, then add a few drops of alcohol and $\text{dil. H}_2\text{SO}_4$. | Acidify the yellow solution with $\text{dil. HCl}$ to obtain a yellow precipitate. Heat this precipitate with $\text{conc. HNO}_3$ and add ammonium molybdate solution. |
| **If white ppt forms:** $\text{Pb}^{2+}$ is confirmed. Dissolve the white ppt in ammonium acetate, acidify with acetic acid, and divide into two parts: (i) add $\text{K}_2\text{CrO}_4$ $\to$ yellow ppt; (ii) add $\text{KI}$ $\to$ yellow ppt. | **Observation:** A **canary yellow precipitate** is formed, confirming $\text{As}^{3+}$. |
| **If no white ppt forms:** Add excess $\text{NH}_4\text{OH}$ solution $\to$ **blue solution**. Acidify with acetic acid and add $\text{K}_4[\text{Fe(CN)}_6]$ $\to$ **chocolate brown precipitate**, confirming $\text{Cu}^{2+}$. | |

### Group II-A: Lead Ion ($\text{Pb}^{2+}$) Chemistry

Lead sulphide ($\text{PbS}$) dissolves on boiling with $\text{dil. HNO}_3$ to form lead nitrate:

$$
3\text{PbS} + 8\text{HNO}_3 \longrightarrow 3\text{Pb(NO}_3)_2 + 2\text{NO} + 4\text{H}_2\text{O} + 3\text{S}
$$

Adding $\text{dil. H}_2\text{SO}_4$ and a few drops of alcohol precipitates white **lead sulphate ($\text{PbSO}_4$)**:

$$
\text{Pb(NO}_3)_2 + \text{H}_2\text{SO}_4 \longrightarrow \text{PbSO}_4 + 2\text{HNO}_3
$$

On boiling with ammonium acetate ($\text{CH}_3\text{COONH}_4$), $\text{PbSO}_4$ dissolves to form **ammonium tetraacetatoplumbate(II)**:

$$
\text{PbSO}_4 + 4\text{CH}_3\text{COONH}_4 \longrightarrow (\text{NH}_4)_2[\text{Pb(CH}_3\text{COO)}_4] + (\text{NH}_4)_2\text{SO}_4
$$

After acidifying this solution with acetic acid:
- Adding $\text{K}_2\text{CrO}_4$ gives a yellow precipitate of $\text{PbCrO}_4$:

$$
\text{Pb}^{2+} + \text{CrO}_4^{2-} \longrightarrow \text{PbCrO}_4
$$

- Adding $\text{KI}$ gives a yellow precipitate of $\text{PbI}_2$:

$$
\text{Pb}^{2+} + 2\text{I}^- \longrightarrow \text{PbI}_2
$$

### Group II-A: Copper Ion ($\text{Cu}^{2+}$) Chemistry

Copper sulphide ($\text{CuS}$) dissolves in $\text{HNO}_3$ to form copper nitrate:

![3D ball-and-stick model of the tetraamminecopper(II) complex ion](assets/tetraamminecopper-ii.webp)
*Figure: Ball-and-stick structure of the tetraamminecopper(II) complex ion responsible for the deep blue solution in excess ammonium hydroxide.*

$$
3\text{CuS} + 8\text{HNO}_3 \longrightarrow 3\text{Cu(NO}_3)_2 + 2\text{NO} + 3\text{S} + 4\text{H}_2\text{O}
$$

On heating the reaction mixture for a long time, the liberated sulphur is oxidised to sulphate, forming copper sulphate and turning the solution blue:

$$
\text{S} + 2\text{HNO}_3 \longrightarrow \text{H}_2\text{SO}_4 + 2\text{NO}
$$

Adding a small amount of $\text{NH}_4\text{OH}$ first precipitates basic copper sulphate ($\text{Cu(OH)}_2\text{.CuSO}_4$), which dissolves in **excess $\text{NH}_4\text{OH}$** to form a **deep blue solution** of **tetraamminecopper(II) sulphate**:

$$
2\text{Cu}^{2+} + \text{SO}_4^{2-} + 2\text{NH}_3 + 2\text{H}_2\text{O} \longrightarrow \text{Cu(OH)}_2\text{.CuSO}_4 + 2\text{NH}_4^+
$$

$$
\text{Cu(OH)}_2\text{.CuSO}_4 + 8\text{NH}_3 \longrightarrow 2[\text{Cu(NH}_3)_4]\text{SO}_4 + 2\text{OH}^-
$$

When this deep blue solution is acidified with acetic acid ($\text{CH}_3\text{COOH}$) and treated with potassium ferrocyanide ($\text{K}_4[\text{Fe(CN)}_6]$), a **chocolate brown precipitate** of **copper hexacyanoferrate(II)** ($\text{Cu}_2[\text{Fe(CN)}_6]$) forms:

$$
[\text{Cu(NH}_3)_4]\text{SO}_4 + 4\text{CH}_3\text{COOH} \longrightarrow \text{CuSO}_4 + 4\text{CH}_3\text{COONH}_4
$$

$$
2\text{CuSO}_4 + \text{K}_4[\text{Fe(CN)}_6] \longrightarrow \text{Cu}_2[\text{Fe(CN)}_6] + 2\text{K}_2\text{SO}_4
$$

### Group II-B: Arsenic Ion ($\text{As}^{3+}$) Chemistry

Yellow arsenic(III) sulphide ($\text{As}_2\text{S}_3$) dissolves in yellow ammonium sulphide to form a yellow solution containing **ammonium thioarsenide**, $(\text{NH}_4)_3\text{AsS}_4$:

$$
\text{As}_2\text{S}_3 + 3(\text{NH}_4)_2\text{S} \longrightarrow 2(\text{NH}_4)_3\text{AsS}_4 + \text{S}
$$

Acidifying this solution with $\text{dil. HCl}$ decomposes the thioarsenide and reprecipitates a yellow solid of **arsenic(V) sulphide ($\text{As}_2\text{S}_5$)**:

$$
2(\text{NH}_4)_3\text{AsS}_4 + 6\text{HCl} \longrightarrow \text{As}_2\text{S}_5 + 3\text{H}_2\text{S} + 6\text{NH}_4\text{Cl}
$$

Heating $\text{As}_2\text{S}_5$ with $\text{conc. HNO}_3$ dissolves it to form **arsenic acid ($\text{H}_3\text{AsO}_4$)**:

$$
3\text{As}_2\text{S}_5 + 10\text{HNO}_3 + 4\text{H}_2\text{O} \longrightarrow 6\text{H}_3\text{AsO}_4 + 10\text{NO} + 15\text{S}
$$

Finally, adding **ammonium molybdate** solution ($(\text{NH}_4)_2\text{MoO}_4$) to arsenic acid and heating yields a **canary yellow precipitate** of **ammonium arsenomolybdate**:

$$
\text{H}_3\text{AsO}_4 + 12(\text{NH}_4)_2\text{MoO}_4 + 21\text{HNO}_3 \longrightarrow (\text{NH}_4)_3[\text{As(Mo}_3\text{O}_{10})_4] + 21\text{NH}_4\text{NO}_3 + 12\text{H}_2\text{O}
$$

---

## Worked Examples

### Example 1: Preparing the Original Solution and Testing Group Zero

A student is given a white water-soluble salt. When $0.1\text{ g}$ of the salt is heated with $2\text{ mL}$ of $\text{NaOH}$ solution, a pungent gas evolves that produces dense white fumes with a glass rod dipped in $\text{HCl}$ and turns Nessler's reagent brown. Identify the cation and explain the reactions.

**Idea / Strategy:**
Since $\text{NaOH}$ + heat releases a pungent gas before any group reagents are added, check Group Zero ($\text{NH}_4^+$) and match both confirmatory observations.

1. Heating with $\text{NaOH}$ liberates ammonia gas ($\text{NH}_3$) from $\text{NH}_4^+$ ions.
2. When $\text{NH}_3$ meets $\text{HCl}$ on the glass rod, solid $\text{NH}_4\text{Cl}$ forms as dense white fumes:

$$
\text{NH}_3 + \text{HCl} \longrightarrow \text{NH}_4\text{Cl}
$$

3. Passing $\text{NH}_3$ through Nessler's reagent ($\text{K}_2[\text{HgI}_4]$ in $\text{KOH}$) precipitates brown basic mercury(II) amido-iodide:

$$
2\text{K}_2[\text{HgI}_4] + \text{NH}_3 + 3\text{KOH} \longrightarrow \text{HgO.Hg(NH}_2\text{)I} + 7\text{KI} + 2\text{H}_2\text{O}
$$

Therefore, the cation is **$\text{NH}_4^+$ (Group Zero)**.

---

### Example 2: Distinguishing $\text{Pb}^{2+}$ from $\text{Cu}^{2+}$ in Group II-A

A black Group II precipitate is insoluble in yellow ammonium sulphide. It is boiled with $\text{dil. HNO}_3$, and then a few drops of alcohol and $\text{dil. H}_2\text{SO}_4$ are added. No white precipitate appears. Next, excess $\text{NH}_4\text{OH}$ is added to give a deep blue solution, which on acidification with acetic acid and addition of $\text{K}_4[\text{Fe(CN)}_6]$ gives a chocolate brown precipitate. Identify the cation and write the key balanced equations.

**Idea / Strategy:**
Insolubility in yellow ammonium sulphide narrows the cation to Group II-A ($\text{Pb}^{2+}$ or $\text{Cu}^{2+}$). Absence of a white $\text{PbSO}_4$ precipitate rules out $\text{Pb}^{2+}$ and points to $\text{Cu}^{2+}$.

1. The black precipitate is $\text{CuS}$, which dissolves in $\text{dil. HNO}_3$:

$$
3\text{CuS} + 8\text{HNO}_3 \longrightarrow 3\text{Cu(NO}_3)_2 + 2\text{NO} + 3\text{S} + 4\text{H}_2\text{O}
$$

2. Excess $\text{NH}_4\text{OH}$ converts the copper(II) salt into the deep blue tetraamminecopper(II) complex, $[\text{Cu(NH}_3)_4]\text{SO}_4$.
3. Acidifying with acetic acid breaks the ammine complex back to $\text{CuSO}_4$, which reacts with $\text{K}_4[\text{Fe(CN)}_6]$ to precipitate chocolate brown copper hexacyanoferrate(II):

$$
[\text{Cu(NH}_3)_4]\text{SO}_4 + 4\text{CH}_3\text{COOH} \longrightarrow \text{CuSO}_4 + 4\text{CH}_3\text{COONH}_4
$$

$$
2\text{CuSO}_4 + \text{K}_4[\text{Fe(CN)}_6] \longrightarrow \text{Cu}_2[\text{Fe(CN)}_6] + 2\text{K}_2\text{SO}_4
$$

Therefore, the cation is **$\text{Cu}^{2+}$ (Group II-A)**.

---

### Example 3: Tracing a Group II-B Yellow Precipitate

An acidic solution containing $\text{dil. HCl}$ gives a yellow precipitate upon passing $\text{H}_2\text{S}$ gas. The precipitate dissolves completely in yellow ammonium sulphide to give a yellow solution. Outline the sequence of reagents and products needed to confirm this cation up to the final canary yellow precipitate.

**Idea / Strategy:**
A yellow Group II sulphide soluble in yellow ammonium sulphide identifies Group II-B ($\text{As}^{3+}$). Follow the four-step oxidation and molybdate sequence from Table 13.

1. Dissolution in yellow ammonium sulphide forms ammonium thioarsenide:

$$
\text{As}_2\text{S}_3 + 3(\text{NH}_4)_2\text{S} \longrightarrow 2(\text{NH}_4)_3\text{AsS}_4 + \text{S}
$$

2. Acidification with $\text{dil. HCl}$ precipitates yellow arsenic(V) sulphide ($\text{As}_2\text{S}_5$):

$$
2(\text{NH}_4)_3\text{AsS}_4 + 6\text{HCl} \longrightarrow \text{As}_2\text{S}_5 + 3\text{H}_2\text{S} + 6\text{NH}_4\text{Cl}
$$

3. Heating $\text{As}_2\text{S}_5$ with $\text{conc. HNO}_3$ oxidises it to arsenic acid ($\text{H}_3\text{AsO}_4$):

$$
3\text{As}_2\text{S}_5 + 10\text{HNO}_3 + 4\text{H}_2\text{O} \longrightarrow 6\text{H}_3\text{AsO}_4 + 10\text{NO} + 15\text{S}
$$

4. Heating with ammonium molybdate produces the canary yellow precipitate of ammonium arsenomolybdate, $(\text{NH}_4)_3[\text{As(Mo}_3\text{O}_{10})_4]$:

$$
\text{H}_3\text{AsO}_4 + 12(\text{NH}_4)_2\text{MoO}_4 + 21\text{HNO}_3 \longrightarrow (\text{NH}_4)_3[\text{As(Mo}_3\text{O}_{10})_4] + 21\text{NH}_4\text{NO}_3 + 12\text{H}_2\text{O}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Aqua regia | $\text{conc. HCl} : \text{conc. HNO}_3 = 3 : 1$ | Strongest solvent for O.S. preparation (ratio by volume) |
| Nessler's product | $\text{HgO.Hg(NH}_2\text{)I}$ | Brown precipitate of basic mercury(II) amido-iodide ($\text{NH}_4^+$ test) |
| Group I precipitate | $\text{PbCl}_2$ | White precipitate soluble in hot water ($\text{Pb}^{2+}$) |
| $\text{Pb}^{2+}$ iodide test | $\text{PbI}_2$ | Yellow precipitate; dissolves in boiling water, shining crystals on cooling |
| $\text{Pb}^{2+}$ chromate test | $\text{PbCrO}_4$ | Yellow precipitate; soluble in hot $\text{NaOH}$ forming $\text{Na}_2[\text{Pb(OH)}_4]$ |
| $\text{Pb}^{2+}$ sulphate complex | $(\text{NH}_4)_2[\text{Pb(CH}_3\text{COO)}_4]$ | Soluble ammonium tetraacetatoplumbate(II) from $\text{PbSO}_4 + \text{CH}_3\text{COONH}_4$ |
| $\text{Cu}^{2+}$ ammine complex | $[\text{Cu(NH}_3)_4]\text{SO}_4$ | Deep blue solution formed in excess $\text{NH}_4\text{OH}$ |
| $\text{Cu}^{2+}$ ferrocyanide ppt | $\text{Cu}_2[\text{Fe(CN)}_6]$ | Chocolate brown precipitate in acetic acid medium |
| $\text{As}^{3+}$ molybdate ppt | $(\text{NH}_4)_3[\text{As(Mo}_3\text{O}_{10})_4]$ | Canary yellow precipitate of ammonium arsenomolybdate |

---

## Common Mistakes and JEE Traps

1. **Testing $\text{NH}_4^+$ after adding group reagents:**
   - **Wrong:** Adding $\text{NH}_4\text{Cl}$ and $\text{NH}_4\text{OH}$ for Group III first, then testing the solution for $\text{NH}_4^+$.
   - **Right:** Always test Group Zero ($\text{NH}_4^+$) directly on the **solid salt** with $\text{NaOH}$ before using any ammonium-containing group reagents.

2. **Assuming $\text{Pb}^{2+}$ only appears in Group I:**
   - **Wrong:** Skipping the $\text{Pb}^{2+}$ test in Group II-A just because Group I was tested earlier.
   - **Right:** $\text{PbCl}_2$ is partially soluble in water, so $\text{Pb}^{2+}$ can also precipitate as black $\text{PbS}$ in Group II-A. Always check for white $\text{PbSO}_4$ before testing for $\text{Cu}^{2+}$.

3. **Skipping acetic acid before adding $\text{K}_4[\text{Fe(CN)}_6]$ in the $\text{Cu}^{2+}$ test:**
   - **Wrong:** Adding $\text{K}_4[\text{Fe(CN)}_6]$ directly to the alkaline deep blue $[\text{Cu(NH}_3)_4]\text{SO}_4$ solution.
   - **Right:** Acidify the blue solution with **acetic acid** first to liberate $\text{CuSO}_4$, which then reacts with $\text{K}_4[\text{Fe(CN)}_6]$ to give the chocolate brown $\text{Cu}_2[\text{Fe(CN)}_6]$ precipitate.

4. **Trying to dissolve $\text{PbCrO}_4$ in ammonium acetate instead of $\text{NaOH}$:**
   - **Wrong:** Confusing the solubility of $\text{PbSO}_4$ and $\text{PbCrO}_4$.
   - **Right:** $\text{PbSO}_4$ is soluble in ammonium acetate, whereas $\text{PbCrO}_4$ is **insoluble** in ammonium acetate and **soluble** in hot $\text{NaOH}$ (forming $\text{Na}_2[\text{Pb(OH)}_4]$).

---

## Quick Check (Try It Yourself)

**Question 1:** A salt fails to dissolve in water, $\text{dil. HCl}$, $\text{conc. HCl}$, and $\text{dil. HNO}_3$, even on heating. What solvent should be tried next, and what is a salt called if it does not dissolve even in that solvent?

<details>
<summary>Show Answer & Explanation</summary>

Try **aqua regia**, which is a mixture of $\text{conc. HCl}$ and $\text{conc. HNO}_3$ in the ratio $3 : 1$. If the salt does not dissolve even in aqua regia, it is classified as an **insoluble salt**.

</details>

**Question 2:** In Group I analysis, a yellow precipitate is obtained on adding $\text{KI}$ to the hot aqueous solution of $\text{PbCl}_2$. What happens when this yellow precipitate is heated in boiling water and then cooled?

<details>
<summary>Show Answer & Explanation</summary>

The yellow precipitate of $\text{PbI}_2$ dissolves in boiling water and reappears on cooling as **shining crystals**.

</details>

**Question 3:** Why does $\text{As}_2\text{S}_3$ dissolve in yellow ammonium sulphide while $\text{CuS}$ and $\text{PbS}$ do not, and what yellow precipitate forms when the resulting solution is acidified with $\text{dil. HCl}$?

<details>
<summary>Show Answer & Explanation</summary>

$\text{As}_2\text{S}_3$ (Group II-B) reacts with yellow ammonium sulphide to form soluble **ammonium thioarsenide**, $(\text{NH}_4)_3\text{AsS}_4$, whereas $\text{CuS}$ and $\text{PbS}$ (Group II-A) are insoluble. Acidifying the $(\text{NH}_4)_3\text{AsS}_4$ solution with $\text{dil. HCl}$ precipitates yellow **arsenic(V) sulphide ($\text{As}_2\text{S}_5$)**:

$$2(\text{NH}_4)_3\text{AsS}_4 + 6\text{HCl} \longrightarrow \text{As}_2\text{S}_5 + 3\text{H}_2\text{S} + 6\text{NH}_4\text{Cl}$$

</details>

