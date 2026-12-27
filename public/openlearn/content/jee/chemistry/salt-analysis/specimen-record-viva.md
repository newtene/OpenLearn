## Introduction

Imagine walking into a chemistry laboratory and being handed a vial of an unknown white crystalline powder. You are not allowed to taste it, and you cannot see the individual ions with the naked eye yet within thirty minutes, you can identify both the positive ion (cation) and the negative ion (anion) with certainty. That systematic detective work is **salt analysis** (qualitative inorganic analysis).

Think of salt analysis like a medical triage or aairport security screening. Instead of running every possible test on every ion in random order, you use a **step-by-step elimination protocol**: first observing physical clues (colour, smell, dry heating), then testing gases evolved with dilute and concentrated acids, and finally separating cations into analytical groups using controlled precipitation.

Before diving into the specimen record and viva voce reasoning, make sure you are comfortable with:
- Basic acid–base and redox reactions
- Solubility product ($K_{sp}$) and ionic product ($Q_{ip}$): precipitation occurs only when $Q_{ip} > K_{sp}$
- Le Chatelier's principle and weak electrolyte equilibria ($\text{H}_2\text{S}$, $\text{NH}_4\text{OH}$)

---

## Complete 17-Step Specimen Record of Salt Analysis

In a practical examination, you record every experiment, observation, and inference in a structured laboratory table. Below is the complete 17-step **Specimen Record** for an unknown salt, showing how preliminary dry tests, anion wet tests, and systematic cation group analysis narrow down the possibilities until **$\text{SO}_4^{2-}$** (sulphate) and **$\text{Mg}^{2+}$** (magnesium) are confirmed.

Before reading the table, notice the logical flow: Steps 1–5 are **dry tests** on the solid salt; Steps 6–9 identify the **anion**; Step 10 checks **Group Zero** ($\text{NH}_4^+$); Step 11 prepares the **Original Solution (O.S.)**; and Steps 12–17 test **Groups I through VI** sequentially.

| S. N. | Experiment | Observation | Inference |
| :--- | :--- | :--- | :--- |
| **1.** | Noted the colour of the given salt. | White | $\text{Cu}^{2+}, \text{Fe}^{2+}, \text{Ni}^{2+}, \text{Co}^{2+}, \text{Mn}^{2+}$ are absent. |
| **2.** | Noted the smell of the salt. | No specific smell. | $\text{S}^{2-}, \text{SO}_3^{2-}, \text{CH}_3\text{COO}^-$ may be absent. |
| **3.** | Heated $0.5\text{ g}$ of the salt in a dry test tube and noted the colour of the gas evolved and change in the colour of the residue on heating and cooling. | (i) No gas was evolved. (ii) No particular change in colour of the residue is observed when heated and when cooled. | (i) $\text{CO}_3^{2-}$ may be present; $\text{NO}_3^-, \text{NO}_2^-, \text{Br}^-$ may be absent. (ii) $\text{Zn}^{2+}$ may be absent. |
| **4.** | Prepared a paste of the salt with conc. $\text{HCl}$ and performed the flame test. | No distinct colour of the flame seen. | $\text{Ca}^{2+}, \text{Sr}^{2+}, \text{Ba}^{2+}, \text{Cu}^{2+}$ may be absent. |
| **5.** | Borax bead test was not performed as the salt was white in colour. | - | - |
| **6.** | Treated $0.1\text{ g}$ of salt with $1\text{ mL}$ dil. $\text{H}_2\text{SO}_4$ and warmed. | No effervescence and evolution of vapours. | $\text{CO}_3^{2-}, \text{SO}_3^{2-}, \text{S}^{2-}, \text{NO}_2^-, \text{CH}_3\text{COO}^-$ absent. |
| **7.** | Heated $0.1\text{ g}$ of salt with $1\text{ mL}$ conc. $\text{H}_2\text{SO}_4$. | No gas evolved. | $\text{Cl}^-, \text{Br}^-, \text{I}^-, \text{NO}_3^-, \text{C}_2\text{O}_4^{2-}$ are absent. |
| **8.** | Acidified $1\text{ mL}$ of aqueous salt solution with conc. $\text{HNO}_3$. Warmed the contents and then added 4–5 drops of ammonium molybdate solution. | No yellow precipitate. | $\text{PO}_4^{3-}$ absent. |
| **9.** | Acidified water extract of the salt with dil. $\text{HCl}$ and then added $2\text{ mL}$ of $\text{BaCl}_2$ solution. | A white ppt. is obtained which is insoluble in conc. $\text{HNO}_3$ and conc. $\text{HCl}$. | $\text{SO}_4^{2-}$ present. |
| **10.** | Heated $0.1\text{ g}$ of salt with $2\text{ mL}$ $\text{NaOH}$ solution. | Ammonia gas is not evolved. | $\text{NH}_4^+$ absent. |
| **11.** | Attempted to prepare original solution of the salt by dissolving $1\text{ g}$ of it in $20\text{ mL}$ water. | Clear solution formed. | Water soluble salt is present. |
| **12.** | To a small part of the above salt solution added $2\text{ mL}$ of dil. $\text{HCl}$. | No white precipitate formed. | Group–I absent. |
| **13.** | Passed $\text{H}_2\text{S}$ gas through one portion of the solution of step 12. | No precipitate formed. | Group–II absent. |
| **14.** | Since salt is white, heating with conc. $\text{HNO}_3$ is not required. Added about $0.2\text{ g}$ of solid ammonium chloride and then added excess of ammonium hydroxide to the solution of step 12. | No precipitate formed. | Group–III absent. |
| **15.** | Passed $\text{H}_2\text{S}$ gas through the above solution. | No precipitate formed. | Group–IV absent. |
| **16.** | Added excess of ammonium hydroxide solution to the original solution and then added $0.5\text{ g}$ of ammonium carbonate. | No precipitate formed. | Group–V absent. |
| **17.** | To the original solution of salt added ammonium hydroxide solution, followed by disodium hydrogen phosphate solution. Heated and scratched the sides of the test tube. | White precipitate. | $\text{Mg}^{2+}$ confirmed. |

**Result:** The given salt contains **Anion:** $\text{SO}_4^{2-}$ and **Cation:** $\text{Mg}^{2+}$ (i.e., $\text{MgSO}_4$).

---

## Systematic Cation Separation Flowchart

To understand why the specimen record follows Steps 10–17 in that exact sequence, visualize the cation separation tree. Each group reagent selectively precipitates a specific set of cations while leaving the remaining ions in solution.

```mermaid
flowchart TD
    OS["Original Solution (O.S.)"] --> G0["Test for Group Zero: NH4+ (NaOH + heat / Nessler's reagent)"]
    OS --> G1["Add dil. HCl"]
    G1 -->|"White ppt"| P1["Group I: Pb2+ as PbCl2"]
    G1 -->|"No ppt"| G2["Pass H2S gas (in dil. HCl)"]
    G2 -->|"Ppt formed"| P2["Group II: Pb2+, Cu2+, As3+ as sulphides"]
    G2 -->|"No ppt (take fresh O.S., heat with conc. HNO3)"| G3["Add solid NH4Cl + excess NH4OH"]
    G3 -->|"Ppt formed"| P3["Group III: Fe3+, Al3+ as hydroxides"]
    G3 -->|"No ppt"| G4["Pass H2S gas (in NH4OH)"]
    G4 -->|"Ppt formed"| P4["Group IV: Co2+, Ni2+, Mn2+, Zn2+ as sulphides"]
    G4 -->|"No ppt (take fresh O.S., concentrate)"| G5["Add NH4Cl + NH4OH + solid (NH4)2CO3"]
    G5 -->|"White ppt"| P5["Group V: Ba2+, Sr2+, Ca2+ as carbonates"]
    G5 -->|"No ppt"| G6["Group VI: Test for Mg2+ with Na2HPO4"]
```

---

## Viva Voce Concepts: Anion Analysis Principles

In a viva voce exam, teachers rarely ask you to recite steps they ask **why** a reagent is chosen, **what** a colour change means, and **how** interfering ions are distinguished.

### Distinguishing $\text{CO}_2$ and $\text{SO}_2$ Gases

Both $\text{CO}_2$ (from $\text{CO}_3^{2-}$) and $\text{SO}_2$ (from $\text{SO}_3^{2-}$) turn lime water milky due to the formation of insoluble $\text{CaCO}_3$ and $\text{CaSO}_3$, respectively. To distinguish them, use both physical and redox properties:
- **Odour:** $\text{CO}_2$ is **odourless**, whereas $\text{SO}_2$ has a **pungent smell** like burning sulphur.
- **Reducing action:** $\text{SO}_2$ is a reducing agent, whereas $\text{CO}_2$ is already in its highest oxidation state ($+4$) and cannot be oxidised further. Passing $\text{SO}_2$ through acidified potassium dichromate ($\text{K}_2\text{Cr}_2\text{O}_7$) turns the orange solution **green**, and passing it through acidified $\text{KMnO}_4$ **discharges** the purple colour:

$$
\text{SO}_2 + \text{H}_2\text{O} + [\text{O}] \rightarrow \text{H}_2\text{SO}_4
$$

$\text{CO}_2$ produces no colour change with either reagent.

### Composition of the Nitrate Brown Ring

In the confirmatory ring test for $\text{NO}_3^-$, conc. $\text{H}_2\text{SO}_4$ is mixed with the aqueous salt solution, cooled under the tap, and freshly prepared $\text{FeSO}_4$ solution is added along the sides of the test tube. Conc. $\text{H}_2\text{SO}_4$ generates $\text{HNO}_3$, which oxidises $\text{Fe}^{2+}$ to $\text{Fe}^{3+}$ while being reduced to nitric oxide ($\text{NO}$):

$$
\text{NaNO}_3 + \text{H}_2\text{SO}_4 \rightarrow \text{NaHSO}_4 + \text{HNO}_3
$$

$$
6\text{FeSO}_4 + 3\text{H}_2\text{SO}_4 + 2\text{HNO}_3 \rightarrow 3\text{Fe}_2(\text{SO}_4)_3 + 4\text{H}_2\text{O} + 2\text{NO}
$$

The $\text{NO}$ gas then coordinates with unreacted $\text{FeSO}_4$ at the junction of the two layers to form the dark brown ring of **nitroso ferrous sulphate**, written as $[\text{Fe}(\text{NO})]\text{SO}_4$ (more accurately $[\text{Fe}(\text{H}_2\text{O})_5(\text{NO})]\text{SO}_4$):

$$
\text{FeSO}_4 + \text{NO} \rightarrow [\text{Fe}(\text{NO})]\text{SO}_4
$$

### Sodium Nitroprusside Test for Sulphide ($\text{S}^{2-}$)

The sodium nitroprusside test confirms the **sulphide ion** ($\text{S}^{2-}$). When the water extract is made alkaline with $\text{NH}_4\text{OH}$ (or sodium carbonate extract is used) and a drop of sodium nitroprusside solution, $\text{Na}_2[\text{Fe}(\text{CN})_5\text{NO}]$, is added, a **purple or violet colouration** appears due to the formation of the complex ion $[\text{Fe}(\text{CN})_5\text{NOS}]^{4-}$:

$$
[\text{Fe}(\text{CN})_5\text{NO}]^{2-} + \text{S}^{2-} \rightarrow [\text{Fe}(\text{CN})_5\text{NOS}]^{4-}
$$

### Chromyl Chloride Test and Acidic Nature of $\text{CrO}_2\text{Cl}_2$

When a solid chloride salt is heated with solid $\text{K}_2\text{Cr}_2\text{O}_7$ and conc. $\text{H}_2\text{SO}_4$, reddish-brown vapours of **chromyl chloride** ($\text{CrO}_2\text{Cl}_2$) are evolved:

![2D chemical structure of chromyl chloride (CrO2Cl2)](assets/chromyl-chloride-2d.webp)
*Figure: 2D structural formula of chromyl chloride (CrO2Cl2), showing hexavalent chromium bonded to two oxygens and two chlorines.*

$$
4\text{NaCl} + \text{K}_2\text{Cr}_2\text{O}_7 + 6\text{H}_2\text{SO}_4 \rightarrow 2\text{KHSO}_4 + 2\text{CrO}_2\text{Cl}_2 + 4\text{NaHSO}_4 + 3\text{H}_2\text{O}
$$

Passing these vapours into $\text{NaOH}$ solution produces a yellow solution of sodium chromate ($\text{Na}_2\text{CrO}_4$), which gives a yellow precipitate of $\text{PbCrO}_4$ with acetic acid and lead acetate, or a blue organic layer of $\text{CrO}_5$ with dil. $\text{H}_2\text{SO}_4$, amyl alcohol, and $10\%\ \text{H}_2\text{O}_2$.

**Why is $\text{CrO}_2\text{Cl}_2$ acidic in nature?**
Because chromium is in its high $+6$ oxidation state, $\text{CrO}_2\text{Cl}_2$ behaves as an acid chloride. It reacts directly with a base ($\text{NaOH}$) to form a salt ($\text{Na}_2\text{CrO}_4$) and water:

$$
\text{CrO}_2\text{Cl}_2 + 4\text{NaOH} \rightarrow \text{Na}_2\text{CrO}_4 + 2\text{NaCl} + 2\text{H}_2\text{O}
$$

### Why $\text{Br}^-$ and $\text{I}^-$ Do Not Give the Chromyl Chloride Test

Bromides ($\text{Br}^-$) and iodides ($\text{I}^-$) are stronger reducing agents than chloride ($\text{Cl}^-$). When heated with $\text{K}_2\text{Cr}_2\text{O}_7$ and conc. $\text{H}_2\text{SO}_4$, $\text{HBr}$ and $\text{HI}$ are oxidised directly to **$\text{Br}_2$** (reddish-brown vapours) and **$\text{I}_2$** (violet vapours), rather than forming volatile chromyl bromide or chromyl iodide. Therefore, passing the evolved vapours into $\text{NaOH}$ does not yield a yellow chromate solution.

### Layer Test for $\text{Br}^-$ and $\text{I}^-$

To distinguish $\text{Br}^-$ and $\text{I}^-$ cleanly, add $1\text{ mL}$ of an immiscible organic solvent ($\text{CCl}_4$, $\text{CHCl}_3$, or $\text{CS}_2$) to the neutralised salt solution, followed by freshly prepared chlorine water dropwise with vigorous shaking. Chlorine is a stronger oxidising agent and displaces $\text{Br}_2$ or $\text{I}_2$, which dissolves preferentially in the organic layer:
- **Bromide ($\text{Br}^-$):** $2\text{NaBr} + \text{Cl}_2 \rightarrow 2\text{NaCl} + \text{Br}_2$ gives an **orange-brown** organic layer.
- **Iodide ($\text{I}^-$):** $2\text{NaI} + \text{Cl}_2 \rightarrow 2\text{NaCl} + \text{I}_2$ gives a **violet** organic layer.

### Dark Bottle Storage of $\text{AgNO}_3$ and the Starch–Iodine Blue Colour

- **Why is $\text{AgNO}_3$ stored in dark-coloured bottles?** Silver nitrate is photosensitive and decomposes slowly in the presence of sunlight into metallic silver (which blackens the solution), nitrogen dioxide, and oxygen:

$$
2\text{AgNO}_3 \xrightarrow{\text{light}} 2\text{Ag} + 2\text{NO}_2 + \text{O}_2
$$

Dark amber bottles block light and prevent photodecomposition.
- **Why does iodine give a blue colour with starch?** Amylose (the linear component of starch) forms a helical coil. Molecular iodine ($\text{I}_2$, forming polyiodide chains) slips inside this helix to form a charge-transfer inclusion complex that absorbs light and appears deep blue.

---

## Viva Voce Concepts: Cation Group Analysis & Common Ion Effect

The entire wet-test scheme for cations is built on two pillars: **solubility product ($K_{sp}$)** and the **common ion effect**.

### The Common Ion Effect

The **common ion effect** is the suppression of the degree of dissociation of a weak electrolyte when a strong electrolyte containing a common ion is added to it. By controlling the concentration of the precipitating anion ($\text{S}^{2-}$, $\text{OH}^-$, or $\text{CO}_3^{2-}$), we ensure that only the targeted group's cations exceed their $K_{sp}$.

### Zero Group ($\text{NH}_4^+$) and Nessler's Reagent

- **Non-metallic cation:** The **ammonium ion ($\text{NH}_4^+$)** is the only common cation in salt analysis that is not derived from a metal.
- **Nessler's reagent:** It is an alkaline solution of potassium tetraiodomercurate(II), $\text{K}_2[\text{HgI}_4]$ in $\text{KOH}$. When $\text{NH}_3$ gas (liberated by heating an ammonium salt with $\text{NaOH}$) is passed through Nessler's reagent, a brown precipitate or colouration of **basic mercury(II) amido-iodide** is formed:

$$
2\text{K}_2[\text{HgI}_4] + \text{NH}_3 + 3\text{KOH} \rightarrow \text{HgO}\cdot\text{Hg}(\text{NH}_2)\text{I} + 7\text{KI} + 2\text{H}_2\text{O}
$$

### Preparation of Original Solution (O.S.) and Aqua Regia

- **Why is O.S. not prepared in conc. $\text{HNO}_3$ or conc. $\text{H}_2\text{SO}_4$?**
  - **Conc. $\text{H}_2\text{SO}_4$** introduces $\text{SO}_4^{2-}$ ions, which prematurely precipitate $\text{Pb}^{2+}$, $\text{Ba}^{2+}$, $\text{Sr}^{2+}$, and $\text{Ca}^{2+}$ as insoluble sulphates.
  - **Conc. $\text{HNO}_3$** is a strong oxidising agent; in Group II, it oxidises $\text{H}_2\text{S}$ to colloidal sulphur, interfering with sulphide precipitation and masking precipitates.
- **What is aqua regia?** A freshly prepared mixture of **conc. $\text{HCl}$ and conc. $\text{HNO}_3$ in a $3:1$ ratio by volume**. It is used as a last-resort solvent for O.S. preparation and to dissolve Group IV black sulphides ($\text{NiS}$, $\text{CoS}$), e.g.:

$$
3\text{NiS} + 2\text{HNO}_3 + 6\text{HCl} \rightarrow 3\text{NiCl}_2 + 2\text{NO} + 3\text{S} + 4\text{H}_2\text{O}
$$

### Group I and Group II: Acidic Medium Control

- **Why use dil. $\text{HCl}$ instead of conc. $\text{HCl}$ in Group I?**
  In excess conc. $\text{HCl}$, precipitated $\text{PbCl}_2$ dissolves by forming a soluble tetrachloroplumbate(II) complex:

$$
\text{PbCl}_2 + 2\text{Cl}^- \rightarrow [\text{PbCl}_4]^{2-}
$$

  Additionally, high $\text{H}^+$ from conc. $\text{HCl}$ would over-suppress $\text{S}^{2-}$ in Group II, preventing Group II sulphides from precipitating.
- **Preventing Group IV precipitation in Group II (and why $\text{ZnS}$ does not precipitate in Group II):**
  Group II sulphides ($\text{PbS}, \text{CuS}, \text{As}_2\text{S}_3$) have very **low $K_{sp}$** values, whereas Group IV sulphides ($\text{ZnS}, \text{MnS}, \text{CoS}, \text{NiS}$) have much **higher $K_{sp}$** values. Passing $\text{H}_2\text{S}$ in the presence of **dil. $\text{HCl}$** introduces a high concentration of common $\text{H}^+$ ions, which shifts the $\text{H}_2\text{S}$ equilibrium backward:

$$
\text{H}_2\text{S} \rightleftharpoons 2\text{H}^+ + \text{S}^{2-}
$$

  As a result, $[\text{S}^{2-}]$ remains extremely small large enough for Group II ions to exceed $K_{sp}$, but too small for Group IV ions (such as $\text{Zn}^{2+}$) to precipitate as $\text{ZnS}$.

### Group III: Boiling Off $\text{H}_2\text{S}$, Conc. $\text{HNO}_3$, and $\text{NH}_4\text{Cl}$

- **Why boil off $\text{H}_2\text{S}$ before Group III?**
  1. If $\text{H}_2\text{S}$ remains when $\text{NH}_4\text{OH}$ is added in Group III, the alkaline medium increases $[\text{S}^{2-}]$ and causes Group IV sulphides ($\text{ZnS}, \text{MnS}, \text{CoS}, \text{NiS}$) to precipitate prematurely in Group III.
  2. Residual $\text{H}_2\text{S}$ can reduce $\text{Fe}^{3+}$ back to $\text{Fe}^{2+}$.
- **Why heat with conc. $\text{HNO}_3$ before Group III?**
  It oxidises $\text{Fe}^{2+}$ to $\text{Fe}^{3+}$:

$$
2\text{FeCl}_2 + 2\text{HCl} + [\text{O}] \rightarrow 2\text{FeCl}_3 + \text{H}_2\text{O}
$$

  $\text{Fe}(\text{OH})_3$ has a much lower $K_{sp}$ than $\text{Fe}(\text{OH})_2$, so iron precipitates completely as brown $\text{Fe}(\text{OH})_3$ in the $\text{NH}_4\text{Cl} + \text{NH}_4\text{OH}$ buffer.
- **Why can $(\text{NH}_4)_2\text{SO}_4$ not replace $\text{NH}_4\text{Cl}$ in Group III?**
  Although $(\text{NH}_4)_2\text{SO}_4$ also supplies $\text{NH}_4^+$ ions for the common ion effect, its $\text{SO}_4^{2-}$ ions would prematurely precipitate Group V cations ($\text{Ba}^{2+}, \text{Sr}^{2+}, \text{Ca}^{2+}$) as insoluble sulphates ($\text{BaSO}_4, \text{SrSO}_4, \text{CaSO}_4$) in Group III.

### Group V and Group VI: Carbonates, Order of Testing, and False Positives

- **Why add $\text{NH}_4\text{OH}$ before $(\text{NH}_4)_2\text{CO}_3$ in Group V?**
  Solid $(\text{NH}_4)_2\text{CO}_3$ partially hydrolyses to ammonium bicarbonate ($\text{NH}_4\text{HCO}_3$), and bicarbonates of Group V are soluble. Adding $\text{NH}_4\text{OH}$ neutralises $\text{HCO}_3^-$ back into $\text{CO}_3^{2-}$ so Group V carbonates precipitate completely.
- **Why concentrate the solution before Group V?**
  By the time you reach Group V, the filtrate has been diluted by previous reagents and washings. Since $\text{BaCO}_3, \text{SrCO}_3,$ and $\text{CaCO}_3$ have slight solubility, concentrating the solution ensures their ionic product exceeds $K_{sp}$.
- **Why test Group V in the order $\text{Ba}^{2+} \rightarrow \text{Sr}^{2+} \rightarrow \text{Ca}^{2+}$?**
  - Potassium chromate ($\text{K}_2\text{CrO}_4$) in acetic acid precipitates **only $\text{Ba}^{2+}$** as yellow $\text{BaCrO}_4$.
  - Ammonium sulphate ($(\text{NH}_4)_2\text{SO}_4$) precipitates **both $\text{Ba}^{2+}$ and $\text{Sr}^{2+}$** as white sulphates.
  - Ammonium oxalate ($(\text{NH}_4)_2\text{C}_2\text{O}_4$) precipitates **all three** ($\text{Ba}^{2+}, \text{Sr}^{2+}, \text{Ca}^{2+}$) as white oxalates.
  Therefore, each ion must be confirmed and ruled out in strict order ($\text{Ba}^{2+}$ first, then $\text{Sr}^{2+}$, then $\text{Ca}^{2+}$) to avoid false positives.
- **Why might a white precipitate appear in Group VI even if $\text{Mg}^{2+}$ is absent?**
  If Group V cations ($\text{Ba}^{2+}, \text{Sr}^{2+}, \text{Ca}^{2+}$) were not completely precipitated in Group V, they remain in solution and react with $\text{Na}_2\text{HPO}_4$ in Group VI to form white precipitates of their insoluble phosphates.

---

## Progressive Worked Examples

### Example 1: Interpreting Preliminary and Anion Tests in a Specimen Record

**Idea / Strategy:** Eliminate anions systematically from dry tests to wet tests, then verify the positive confirmatory test.

A white, odourless water-soluble salt evolves no gas with dil. $\text{H}_2\text{SO}_4$ or conc. $\text{H}_2\text{SO}_4$, and gives no yellow precipitate with conc. $\text{HNO}_3$ and ammonium molybdate. When its acidified water extract is treated with $\text{BaCl}_2$ solution, a white precipitate forms that does not dissolve in conc. $\text{HCl}$ or conc. $\text{HNO}_3$. Identify the anion and explain why $\text{SO}_3^{2-}$ is ruled out.

**Step 1:** No effervescence with dil. $\text{H}_2\text{SO}_4$ rules out $\text{CO}_3^{2-}, \text{S}^{2-}, \text{SO}_3^{2-}, \text{NO}_2^-, \text{CH}_3\text{COO}^-$.
**Step 2:** No gas with conc. $\text{H}_2\text{SO}_4$ rules out $\text{Cl}^-, \text{Br}^-, \text{I}^-, \text{NO}_3^-, \text{C}_2\text{O}_4^{2-}$.
**Step 3:** No canary yellow precipitate with ammonium molybdate rules out $\text{PO}_4^{3-}$.
**Step 4:** With $\text{BaCl}_2$, both $\text{SO}_3^{2-}$ and $\text{SO}_4^{2-}$ give white precipitates ($\text{BaSO}_3$ and $\text{BaSO}_4$), but $\text{BaSO}_3$ dissolves in dil. $\text{HCl}$ evolving $\text{SO}_2$, whereas $\text{BaSO}_4$ is **insoluble** in conc. $\text{HCl}$ and conc. $\text{HNO}_3$. Thus, the anion is **$\text{SO}_4^{2-}$**.

### Example 2: Common Ion Effect in Group II vs Group IV

**Idea / Strategy:** Compare how $[\text{S}^{2-}]$ changes in acidic ($\text{HCl}$) versus basic ($\text{NH}_4\text{OH}$) media.

A student passes $\text{H}_2\text{S}$ gas through an original solution containing $\text{Cu}^{2+}$ and $\text{Zn}^{2+}$ in the presence of dil. $\text{HCl}$. Which sulphide precipitates, and why does the other remain in solution?

**Step 1:** Write the dissociation equilibrium of $\text{H}_2\text{S}$:

$$
\text{H}_2\text{S} \rightleftharpoons 2\text{H}^+ + \text{S}^{2-}
$$

**Step 2:** Dilute $\text{HCl}$ supplies a high concentration of $\text{H}^+$ ions, shifting the equilibrium to the left (common ion effect) and keeping $[\text{S}^{2-}]$ very low.
**Step 3:** Since $K_{sp}(\text{CuS}) \ll K_{sp}(\text{ZnS})$, the ionic product $[\text{Cu}^{2+}][\text{S}^{2-}]$ exceeds $K_{sp}(\text{CuS})$, precipitating black $\text{CuS}$, while $[\text{Zn}^{2+}][\text{S}^{2-}] < K_{sp}(\text{ZnS})$, so $\text{ZnS}$ does not precipitate in Group II.

### Example 3: Group V Reagent Order Trap

**Idea / Strategy:** Check reagent selectivity across $\text{Ba}^{2+}, \text{Sr}^{2+},$ and $\text{Ca}^{2+}$.

A student dissolves the white Group V carbonate precipitate in dilute acetic acid and immediately adds ammonium oxalate solution to the first portion, obtaining a white precipitate. Can they conclude $\text{Ca}^{2+}$ is present?

**Step 1:** Recall that $(\text{NH}_4)_2\text{C}_2\text{O}_4$ precipitates $\text{Ba}^{2+}, \text{Sr}^{2+},$ and $\text{Ca}^{2+}$ as white oxalates.
**Step 2:** Because $\text{Ba}^{2+}$ and $\text{Sr}^{2+}$ were not tested and ruled out first (using $\text{K}_2\text{CrO}_4$ for $\text{Ba}^{2+}$ and $(\text{NH}_4)_2\text{SO}_4$ for $\text{Sr}^{2+}$), the white precipitate could be $\text{BaC}_2\text{O}_4$ or $\text{SrC}_2\text{O}_4$.
**Step 3:** Conclusion: **No** Group V ions must always be tested in the order $\text{Ba}^{2+} \rightarrow \text{Sr}^{2+} \rightarrow \text{Ca}^{2+}$.

---

## Quick Formula Summary

| Quantity / Test | Formula / Composition | Meaning / Key Observation |
| :--- | :--- | :--- |
| Brown ring complex | $[\text{Fe}(\text{H}_2\text{O})_5(\text{NO})]\text{SO}_4$ | Dark brown ring confirming $\text{NO}_3^-$ |
| Nitroprusside complex | $[\text{Fe}(\text{CN})_5\text{NOS}]^{4-}$ | Purple/violet colour confirming $\text{S}^{2-}$ |
| Chromyl chloride | $\text{CrO}_2\text{Cl}_2$ | Red-brown acidic vapours confirming $\text{Cl}^-$ |
| Nessler's reagent product | $\text{HgO}\cdot\text{Hg}(\text{NH}_2)\text{I}$ | Brown ppt with $\text{NH}_3$ / $\text{NH}_4^+$ |
| Aqua regia | $3\text{HCl} + 1\text{HNO}_3$ (conc.) | Dissolves $\text{NiS}$, $\text{CoS}$, and insoluble salts |
| $\text{Mg}^{2+}$ confirmatory ppt | $\text{Mg}(\text{NH}_4)\text{PO}_4$ | White crystalline ppt in Group VI |

---

## Common Mistakes and JEE Traps

1. **Using conc. $\text{HCl}$ in Group I:**
   - **Wrong:** Adding conc. $\text{HCl}$ to precipitate $\text{PbCl}_2$ faster.
   - **Right:** Always use **dil. $\text{HCl}$**; conc. $\text{HCl}$ dissolves $\text{PbCl}_2$ as soluble $[\text{PbCl}_4]^{2-}$.
2. **Replacing $\text{NH}_4\text{Cl}$ with $(\text{NH}_4)_2\text{SO}_4$ in Group III:**
   - **Wrong:** Assuming any ammonium salt works for the common ion effect.
   - **Right:** $\text{SO}_4^{2-}$ precipitates Group V cations ($\text{Ba}^{2+}, \text{Sr}^{2+}, \text{Ca}^{2+}$) prematurely in Group III.
3. **Skipping conc. $\text{HNO}_3$ heating before Group III:**
   - **Wrong:** Adding $\text{NH}_4\text{Cl} + \text{NH}_4\text{OH}$ directly to a Group II filtrate containing $\text{Fe}^{2+}$.
   - **Right:** Boil off $\text{H}_2\text{S}$ and heat with conc. $\text{HNO}_3$ to oxidise $\text{Fe}^{2+} \rightarrow \text{Fe}^{3+}$ so $\text{Fe}(\text{OH})_3$ precipitates completely.
4. **Expecting chromyl chloride vapours from $\text{Br}^-$ or $\text{I}^-$:**
   - **Wrong:** Treating any coloured vapour with $\text{K}_2\text{Cr}_2\text{O}_7 + \text{H}_2\text{SO}_4$ as a positive chromyl test.
   - **Right:** $\text{Br}^-$ and $\text{I}^-$ are oxidised to $\text{Br}_2$ and $\text{I}_2$ and do not form $\text{CrO}_2\text{X}_2$.

---

## Quick Check (Try It Yourself)

1. Why is it essential to boil off $\text{H}_2\text{S}$ gas completely before proceeding from Group II to Group III?

<details>
<summary>Show Answer & Explanation</summary>

If $\text{H}_2\text{S}$ is not boiled off, adding $\text{NH}_4\text{OH}$ in Group III creates an alkaline medium that increases $[\text{S}^{2-}]$, causing Group IV cations ($\text{Co}^{2+}, \text{Ni}^{2+}, \text{Mn}^{2+}, \text{Zn}^{2+}$) to precipitate prematurely in Group III. Residual $\text{H}_2\text{S}$ can also reduce $\text{Fe}^{3+}$ to $\text{Fe}^{2+}$.

</details>

2. Write the chemical formula of the brown ring formed in the confirmatory test for $\text{NO}_3^-$, and state why the test tube must be cooled before adding $\text{FeSO}_4$.

<details>
<summary>Show Answer & Explanation</summary>

The brown ring is nitroso ferrous sulphate, $[\text{Fe}(\text{H}_2\text{O})_5(\text{NO})]\text{SO}_4$ (written as $[\text{Fe}(\text{NO})]\text{SO}_4$). The solution must be cooled under the tap because mixing conc. $\text{H}_2\text{SO}_4$ with water is exothermic, and heat decomposes the unstable brown ring complex.

</details>

3. In Step 17 of the Specimen Record, what white crystalline precipitate confirms the presence of $\text{Mg}^{2+}$?

<details>
<summary>Show Answer & Explanation</summary>

Magnesium ammonium phosphate, $\text{Mg}(\text{NH}_4)\text{PO}_4$, formed by reacting $\text{Mg}^{2+}$ with $\text{Na}_2\text{HPO}_4$ in the presence of $\text{NH}_4\text{OH}$:

$$
\text{Mg}^{2+} + \text{Na}_2\text{HPO}_4 + \text{NH}_4\text{OH} \rightarrow \text{Mg}(\text{NH}_4)\text{PO}_4 + 2\text{Na}^+ + \text{H}_2\text{O}
$$

</details>

