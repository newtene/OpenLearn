## Introduction

Why do chemists care about breaking, oxygenating, and stitching together carbon-carbon double bonds? In industrial and synthetic organic chemistry, **alkenes** (also called olefins, from "oil-forming gas") are among the most versatile starting materials. Ethylene ($\text{C}_2\text{H}_4$) alone is the largest-volume industrial organic compound, used to manufacture polyethylene and a wide variety of consumer and industrial chemicals.

Think of a carbon-carbon double bond ($\text{C}=\text{C}$) as a **velcro strip** holding two halves of a molecule together, with an exposed, electron-rich $\pi$-electron cloud above and below the molecular plane. Depending on the tool you bring in, you can:
1. **Snip the velcro cleanly in half** (ozonolysis) to see what each half looks like and pinpoint where the double bond was located.
2. **Attach two oxygen-containing grips** across the bond (hydroxylation or epoxidation) to turn a simple hydrocarbon into a diol or a strained three-membered ring.
3. **Modify the neighbour next door** (allylic substitution) while leaving the double bond completely intact.
4. **Link thousands of alkenes head-to-tail** (addition polymerization) into a giant macromolecular chain.

### Prerequisites

Before diving in, make sure you are comfortable with:
- Basic alkene nomenclature (IUPAC numbering of double bonds, *cis* and *trans* geometric isomers).
- The concept of **stereoisomers** (*meso* compounds vs. racemic mixtures of enantiomers).
- The difference between **addition** reactions (adding atoms across $\text{C}=\text{C}$) and **substitution** reactions (replacing an $\text{H}$ atom with another group).

---

## Ozonolysis of Alkenes

![Reaction scheme showing ozonolysis of an alkene with ozone followed by reductive workup to form carbonyl compounds](content/jee/chemistry/aldehydes-and-ketones/assets/ozonolysis-alkenes-svg.webp)
*Figure: Ozonolysis cleaves a carbon-carbon double bond using ozone (O3) to yield carbonyl products.*

### Intuition: Cutting a Molecule to Map Its Structure

Suppose you are handed an unknown alkene with formula $\text{C}_4\text{H}_8$, and you need to know whether the double bond is at the end of the chain (but-1-ene) or in the middle (but-2-ene). Simply knowing a double bond exists is not enough you need to know **where** it sits. **Ozonolysis** solves this by acting like a pair of molecular scissors that cuts exclusively at the $\text{C}=\text{C}$ double bond and caps each cut carbon with an oxygen atom ($\text{C}=\text{O}$).

### Ozonolysis of Alkenes

Ozonolysis is a two-step process:
1. **Formation of the ozonide:** When ozone ($\text{O}_3$) is passed through an alkene in an inert solvent, it adds across the double bond to form a cyclic intermediate called an **ozonide**. Because ozonides are explosive compounds, they are never isolated.
2. **Reductive hydrolysis:** Warming the ozonide with zinc ($\text{Zn}$) and water ($\text{H}_2\text{O}$) cleaves it at the site of the original double bond, producing **carbonyl compounds** (aldehydes or ketones) depending on the substituents attached to the alkene carbons.

$$
\text{R}_2\text{C}=\text{CR}'_2 \xrightarrow{\text{1. } \text{O}_3 \text{ (inert solvent)}} \text{Ozonide} \xrightarrow{\text{2. } \text{Zn} / \text{H}_2\text{O}, \Delta} \text{R}_2\text{C}=\text{O} + \text{O}=\text{CR}'_2
$$

To **locate the position of the double bond** in an unknown alkene from its ozonolysis products, simply reverse the scissors: place the two carbonyl carbons ($\text{C}=\text{O}$) facing each other, remove the two oxygen atoms, and join those two carbons with a $\text{C}=\text{C}$ double bond.

### Examples of Reductive Ozonolysis ($\text{O}_3$ followed by $\text{Zn}/\text{H}_2\text{O}$)

1. **But-2-ene** (symmetrical internal alkene) cleaves at $\text{C}2=\text{C}3$ to yield two molecules of **ethanal**:

$$
\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3 \xrightarrow{\text{Ozonolysis } (\text{O}_3, \text{ Zn}/\text{H}_2\text{O})} 2\,\text{CH}_3-\text{CH}=\text{O}
$$

2. **But-1-ene** (terminal alkene) cleaves at $\text{C}1=\text{C}2$ to yield **methanal** and **propanal**:

$$
\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3 \xrightarrow{\text{Ozonolysis } (\text{O}_3, \text{ Zn}/\text{H}_2\text{O})} \text{H}-\text{CH}=\text{O} + \text{O}=\text{CH}-\text{CH}_2-\text{CH}_3
$$

3. **2,3-Dimethylbut-2-ene** (tetrasubstituted alkene) has no hydrogens on the double-bonded carbons, so cleavage yields two molecules of **propanone** (a ketone):

$$
(\text{CH}_3)_2\text{C}=\text{C}(\text{CH}_3)_2 \xrightarrow{\text{Ozonolysis } (\text{O}_3, \text{ Zn}/\text{H}_2\text{O})} 2\,\text{CH}_3-\text{CO}-\text{CH}_3
$$

### Reduction of Ozonide with $\text{LiAlH}_4$ or $\text{NaBH}_4$

If instead of $\text{Zn}/\text{H}_2\text{O}$, the ozonide intermediate is treated with a strong hydride reducing agent such as **$\text{LiAlH}_4$** or **$\text{NaBH}_4$**, the cleavage goes one step further and reduces the fragments all the way to **alcohols**:

$$
\text{R}'-\text{CH}=\text{CH}-\text{R}'' \xrightarrow{\text{O}_3} \text{Ozonide} \xrightarrow{\text{LiAlH}_4 \text{ or } \text{NaBH}_4} \text{R}'\text{CH}_2\text{OH} + \text{R}''\text{CH}_2\text{OH}
$$

### Distinction from Bromine Water and Baeyer's Reagent Unsaturation Tests

Students often confuse laboratory tests for unsaturation with ozonolysis. While all three react with alkenes, they answer different questions:

| Test / Method | Reagent & Conditions | Observation / Products | What It Tells You |
| :--- | :--- | :--- | :--- |
| **Bromine water test** | $\text{Br}_2/\text{H}_2\text{O}$ (or $5\%\text{ Br}_2$ in $\text{CCl}_4$) | Red/brown colour of bromine decolourises; colourless dibromo compound forms | Detects the **presence** of unsaturation ($\text{C}=\text{C}$ or $\text{C}\equiv\text{C}$) |
| **Baeyer's reagent test** | Dilute alkaline $1\%$ cold $\text{KMnO}_4$ | Pink colour of $\text{KMnO}_4$ disappears; brown ppt. of $\text{MnO}_2$ and glycol form | Detects the **presence** of unsaturation ($\text{C}=\text{C}$ or $\text{C}\equiv\text{C}$) |
| **Ozonolysis** | $\text{O}_3$ in inert solvent, then $\text{Zn}/\text{H}_2\text{O}$ | Cleaves $\text{C}=\text{C}$ into aldehydes and/or ketones | **Locates the exact position** of the double bond |

---

## Hydroxylation of Alkenes

### Intuition: Adding Two $\text{OH}$ Groups Across the Double Bond

Instead of breaking the carbon-carbon skeleton apart, what if we only break the $\pi$ bond and attach one $-\text{OH}$ group to each carbon? Oxidation of a carbon-carbon double bond to a vicinal diol ($-\text{C}(\text{OH})-\text{C}(\text{OH})-$), commonly called a **glycol**, is known as **hydroxylation**.

### Reagents for Syn-Hydroxylation

In **syn addition**, both $-\text{OH}$ groups attach to the **same face** (same side) of the planar double bond. Three reagents perform *syn* hydroxylation on alkenes:

1. **Baeyer's reagent (dilute alkaline $1\%$ cold $\text{KMnO}_4$):** Alkenes decolourise the pink colour of cold alkaline $\text{KMnO}_4$, forming a brown precipitate of $\text{MnO}_2$ and a *cis*-glycol (*syn* addition):

$$
\text{R}-\text{CH}=\text{CH}-\text{R}' + \text{H}_2\text{O} + [\text{O}] \xrightarrow{\text{alk. } 1\% \text{ cold } \text{KMnO}_4} \text{R}-\text{CH}(\text{OH})-\text{CH}(\text{OH})-\text{R}' \quad (\text{syn addition})
$$

2. **Osmium tetroxide ($\text{OsO}_4 / \text{H}_2\text{O}$):** $\text{OsO}_4$ adds across the double bond to form a cyclic osmate ester intermediate, which upon hydrolysis with $\text{H}_2\text{O}$ releases the *cis*-diol (*syn* addition) along with $\text{H}_2\text{OsO}_4$:

$$
\text{R}-\text{CH}=\text{CH}-\text{R} \xrightarrow{\text{OsO}_4} \text{Cyclic osmate ester} \xrightarrow{\text{H}_2\text{O}} \text{R}-\text{CH}(\text{OH})-\text{CH}(\text{OH})-\text{R} + \text{H}_2\text{OsO}_4 \quad (\text{syn addition})
$$

3. **Hydrogen peroxide ($\text{H}_2\text{O}_2$):** Also brings about *syn* addition of $-\text{OH}$ groups across an alkene double bond.

*(Note: By contrast, reagents such as peracids followed by $\text{H}_2\text{O}$ ($\text{RCOOOH}/\text{H}_2\text{O}$), $\text{X}_2$, $\text{HOX}$, and $\text{Ag}_2\text{O}/\text{H}_2\text{O}$ give **anti addition** on alkenes, forming a trans-glycol in the case of $\text{HCOOOH}/\text{H}_2\text{O}$.)*

### Stereochemical Outcomes of Syn and Anti Addition

Because a *cis*-alkene and a *trans*-alkene have different 3D arrangements of groups before the reaction, the stereochemistry of the resulting diol (whether it is an optically inactive **meso compound** or an optically active **racemic mixture** of $(d+l)$ enantiomers) depends on both the starting alkene geometry and the mode of addition.

```mermaid
flowchart TD
    A["Symmetrical Alkene (e.g., But-2-ene)"] --> B["cis-Alkene"]
    A --> C["trans-Alkene"]
    B --> D["+ Syn addition (Baeyer's, OsO4/H2O, H2O2)"]
    B --> E["+ Anti addition (RCOOOH/H2O, X2, HOX)"]
    C --> F["+ Syn addition (Baeyer's, OsO4/H2O, H2O2)"]
    C --> G["+ Anti addition (RCOOOH/H2O, X2, HOX)"]
    D --> H["Meso compound"]
    E --> I["Racemic mixture"]
    F --> J["Racemic mixture"]
    G --> K["Meso compound"]
```

The complete stereochemical outcomes are summarized below:

| Starting Alkene Geometry | Mode of Addition | Typical Reagents | Stereochemical Outcome |
| :--- | :--- | :--- | :--- |
| **cis-Alkene** | **Syn addition** | Baeyer's reagent, $\text{OsO}_4/\text{H}_2\text{O}$, $\text{H}_2\text{O}_2$ | **Meso compound** |
| **trans-Alkene** | **Syn addition** | Baeyer's reagent, $\text{OsO}_4/\text{H}_2\text{O}$, $\text{H}_2\text{O}_2$ | **Racemic mixture** |
| **cis-Alkene** | **Anti addition** | $\text{RCOOOH}/\text{H}_2\text{O}$, $\text{X}_2$, $\text{HOX}$, $\text{Ag}_2\text{O}/\text{H}_2\text{O}$ | **Racemic mixture** |
| **trans-Alkene** | **Anti addition** | $\text{RCOOOH}/\text{H}_2\text{O}$, $\text{X}_2$, $\text{HOX}$, $\text{Ag}_2\text{O}/\text{H}_2\text{O}$ | **Meso compound** |

*(A helpful memory aid: **CS-M**   **C**is + **S**yn gives **M**eso; **TA-M**   **T**rans + **A**nti gives **M**eso. The other two combinations give a racemic mixture.)*

---

## Epoxidation of Alkenes

### Intuition: Forming a Three-Membered Oxygen Ring

Instead of attaching two separate $-\text{OH}$ groups, a single oxygen atom can bridge across both carbons of the double bond to form a strained three-membered cyclic ether called an **epoxide**.

### Epoxidation of Alkenes

There are three key methods for epoxidation:

1. **Catalytic oxidation of ethene with $\text{O}_2$ over $\text{Ag}$:** Ethene reacts with oxygen in the presence of a silver ($\text{Ag}$) catalyst at $250^\circ\text{--}400^\circ\text{C}$ ($\Delta$) to form ethylene oxide (an epoxide). Subsequent hydrolysis with $\text{H}_2\text{O}$ opens the strained ring via **anti addition** to give ethane-1,2-diol:

$$
\text{CH}_2=\text{CH}_2 + \frac{1}{2}\text{O}_2 \xrightarrow{\text{Ag}, \Delta\ (250^\circ\text{--}400^\circ\text{C})} \text{CH}_2\text{---}\text{CH}_2\text{ (epoxide)} \xrightarrow{\text{H}_2\text{O (anti addition)}} \text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}
$$

2. **Perbenzoic acid ($\text{C}_6\text{H}_5\text{COOOH}$):** When an alkene is treated with perbenzoic acid, oxygen is transferred directly to the double bond to form an epoxide and benzoic acid ($\text{C}_6\text{H}_5\text{COOH}$):

$$
\text{R}-\text{CH}=\text{CH}_2 + \text{C}_6\text{H}_5\text{COOOH} \longrightarrow \text{Epoxide of } \text{R}-\text{CH}=\text{CH}_2 + \text{C}_6\text{H}_5\text{COOH}
$$

3. **Emmons reagent   Peroxytrifluoroacetic acid ($\text{CF}_3\text{COOOH}$):** Emmons found that peroxytrifluoroacetic acid is a very effective reagent for both **epoxidation** and **hydroxylation** of alkenes.

---

## Allylic Substitution

### Intuition: Reacting Next Door to the Double Bond

Normally, alkenes undergo addition across the $\text{C}=\text{C}$ double bond. However, at very high temperatures or when using a reagent that supplies only a very low, controlled concentration of halogen radicals, the $\pi$ bond is left untouched! Instead, a hydrogen atom on the **$sp^3$ carbon directly adjacent to the double bond** (the **allylic** carbon) is replaced by a halogen.

### High-Temperature Chlorination of Propene

When propene is treated with chlorine ($\text{Cl}_2$) at **$500^\circ\text{C}$**, substitution occurs at the allylic $-\text{CH}_3$ group rather than addition across the double bond, forming **allyl chloride** ($3$-chloro-$1$-propene):

$$
\text{CH}_3-\text{CH}=\text{CH}_2 + \text{Cl}_2 \xrightarrow{500^\circ\text{C}} \text{ClCH}_2-\text{CH}=\text{CH}_2 + \text{HCl}
$$

### Allylic Bromination with NBS

**N-Bromosuccinimide (NBS)** is an important reagent specifically used for **allylic bromination** and **benzylic substitution**.

![Reaction scheme for allylic bromination of an alkene using N-bromosuccinimide (NBS)](assets/nbs-allylic-bromination-svg.webp)
*Figure: Allylic bromination using N-bromosuccinimide (NBS) substitutes a bromine atom at the allylic carbon next to the double bond.*

- **Propene with NBS:** Replaces an allylic hydrogen with bromine to give **allyl bromide** ($\text{Br}-\text{CH}_2-\text{CH}=\text{CH}_2$) and succinimide:

$$
\text{CH}_3-\text{CH}=\text{CH}_2 + \text{NBS} \longrightarrow \text{Br}-\text{CH}_2-\text{CH}=\text{CH}_2 + \text{Succinimide}
$$

- **Benzylic bromination (Toluene with NBS):** Replaces a benzylic hydrogen on toluene to give benzyl bromide:

$$
\text{C}_6\text{H}_5-\text{CH}_3 + \text{NBS} \longrightarrow \text{C}_6\text{H}_5-\text{CH}_2\text{Br} + \text{Succinimide}
$$

- **The Ethene Exception:** **Substitution reaction is not given by ethene** ($\text{CH}_2=\text{CH}_2$), because ethene has no allylic carbon (and thus no allylic hydrogen).

- **Cyclohexene and Methylcyclohexene Examples:**
  1. **Cyclohexene** reacts with NBS via an allylic free-radical intermediate to give **$3$-bromocyclohexene** (bromination occurs at the $\text{CH}_2$ carbon adjacent to the $\text{C}=\text{C}$ bond).
  2. **Substituted cyclohexene (methylcyclohexene):** When an alkene has more than one type of allylic position, NBS selectively abstracts the hydrogen that forms the **more stable allylic radical**. In methylcyclohexene where a tertiary ($3^\circ$) allylic carbon is present, radical formation occurs at that $3^\circ$ allylic position because the **$3^\circ$ allylic radical is more stable**, leading to bromination at that tertiary allylic carbon.

---

## Addition Polymerization and Common Polymers

![Addition polymerization of vinyl chloride monomers into a polyvinyl chloride (PVC) polymer chain](content/jee/chemistry/polymers/assets/pvc-polymerization.webp)
*Figure: Addition polymerization links vinyl chloride monomers into repeating structural units to form polyvinyl chloride (PVC).*

### Intuition: Linking Beads into a Long Chain

Imagine snapping thousands of identical paperclips together into one continuous chain. In **addition polymerization**, two or more (typically thousands of) molecules of the same unsaturated compound unite with each other to form a long-chain molecule with the **same empirical formula** as the starting unit.

- **Monomer:** The starting simple molecule (e.g., vinyl chloride, tetrafluoroethylene).
- **Polymer:** The resulting long-chain macromolecule made of **repeating structural units**.
- **Molecular weight:** The molecular weight of the polymer is a **simple multiple** of the monomer's molecular weight.

### Mechanisms of Addition Polymerization

Addition polymerization can proceed by two main pathways:
1. **Free-radical mechanism:** Initiated by the presence of **oxygen** (or radical initiators).
2. **Ionic mechanism:** Carried out using **Ziegler-Natta catalysts** ($\text{R}_3\text{Al} + \text{TiCl}_4$).

### Important Addition Polymers from Alkenes

| Name of Polymer | Structure of Monomer | Repeating Structural Unit of Polymer | Properties | Uses |
| :--- | :--- | :--- | :--- | :--- |
| **Polyvinyl Chloride (PVC)** | $\text{CH}_2=\text{CH}-\text{Cl}$ | $-[\text{H}_2\text{C}-\text{CH}(\text{Cl})]_n-$ | Pliable (easily moulded) | Handbags, raincoats, vinyl flooring, good electrical insulator for wires |
| **Polytetrafluoroethylene / Teflon (PTFE)** | $\text{F}_2\text{C}=\text{CF}_2$ | $-[\text{F}_2\text{C}-\text{CF}_2]_n-$ | Flexible; inert to solvents, boiling acids, even aqua regia; stable up to $598\text{ K}$ | Non-stick utensil coating |
| **Natural rubber** | $\text{CH}_2=\text{C}(\text{CH}_3)-\text{CH}=\text{CH}_2$ (Isoprene) | $-[\text{CH}_2-\text{C}(\text{CH}_3)=\text{CH}-\text{CH}_2]_n-$ | Waxy and non-elastic | Raw material for vulcanised rubber (strong and elastic; used in tyres, hoses, pipes) |
| **Orlon** | $\text{CH}_2=\text{CH}-\text{CN}$ (Acrylonitrile) | $-[\text{H}_2\text{C}-\text{CH}(\text{CN})]_n-$ | Fibrous | Making fabrics |
| **Poly methyl methacrylate (PMMA)** | $\text{CH}_2=\text{C}(\text{CH}_3)-\text{COOCH}_3$ (Methyl methacrylate) | $-[\text{CH}_2-\text{C}(\text{CH}_3)(\text{COOCH}_3)]_n-$ |   |   |

---

## Worked Examples

### Example 1: Locating a Double Bond via Ozonolysis
An alkene $\text{X}$ decolourises bromine water. On ozonolysis ($\text{O}_3$, followed by $\text{Zn}/\text{H}_2\text{O}$), $\text{X}$ gives equimolar amounts of **methanal** ($\text{HCHO}$) and **propanal** ($\text{CH}_3\text{CH}_2\text{CHO}$). Identify $\text{X}$.

**Idea / Strategy:**
Since ozonolysis cleaves the $\text{C}=\text{C}$ bond and places $=\text{O}$ on each cleaved carbon, we reverse the process by removing the two carbonyl oxygen atoms and joining the carbonyl carbons with a double bond.

1. Write the two carbonyl products with their $\text{C}=\text{O}$ groups facing each other:
   

$$
\text{H}_2\text{C}=\text{O} \quad \text{and} \quad \text{O}=\text{CH}-\text{CH}_2-\text{CH}_3
$$

2. Remove the two oxygen atoms and connect the carbonyl carbons with a $\text{C}=\text{C}$ double bond:
   

$$
\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3
$$

3. Name the resulting alkene: **But-1-ene**.

### Example 2: Reductive Ozonolysis vs. Hydride Reduction of an Ozonide
What products are obtained when **2,3-dimethylbut-2-ene** reacts with $\text{O}_3$ followed by (a) $\text{Zn}/\text{H}_2\text{O}$, and when **but-2-ene** ozonide is treated with (b) $\text{LiAlH}_4$?

**Idea / Strategy:**
$\text{Zn}/\text{H}_2\text{O}$ performs reductive hydrolysis of the ozonide to carbonyl compounds (aldehydes/ketones), whereas $\text{LiAlH}_4$ reduces the ozonide all the way to alcohols.

1. For **(a) 2,3-dimethylbut-2-ene with $\text{O}_3$ then $\text{Zn}/\text{H}_2\text{O}$**:
   Cleave the $\text{C}2=\text{C}3$ bond of $(\text{CH}_3)_2\text{C}=\text{C}(\text{CH}_3)_2$ and attach $=\text{O}$ to each carbon:
   

$$
(\text{CH}_3)_2\text{C}=\text{C}(\text{CH}_3)_2 \xrightarrow{\text{1. } \text{O}_3,\ \text{2. } \text{Zn}/\text{H}_2\text{O}} 2\,\text{CH}_3-\text{CO}-\text{CH}_3 \quad (\text{Propanone})
$$

2. For **(b) but-2-ene ozonide with $\text{LiAlH}_4$**:
   Cleavage and hydride reduction convert each half ($\text{CH}_3-\text{CH}=$) into a primary alcohol ($\text{CH}_3-\text{CH}_2\text{OH}$):
   

$$
\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3 \xrightarrow{\text{1. } \text{O}_3,\ \text{2. } \text{LiAlH}_4} 2\,\text{CH}_3\text{CH}_2\text{OH} \quad (\text{Ethanol})
$$

### Example 3: Predicting Stereochemical Outcomes of Hydroxylation
Predict whether the product is a **meso compound** or a **racemic mixture** when:
(a) *cis*-but-2-ene is treated with cold alkaline $1\%\text{ KMnO}_4$ (Baeyer's reagent).
(b) *trans*-but-2-ene is treated with $\text{OsO}_4/\text{H}_2\text{O}$.
(c) *trans*-but-2-ene is treated with perbenzoic acid ($\text{C}_6\text{H}_5\text{COOOH}$) followed by $\text{H}_2\text{O}$.

**Idea / Strategy:**
Identify both the starting alkene geometry (*cis* or *trans*) and whether the reagent performs *syn* or *anti* addition, then apply the stereochemical rules.

1. **(a) *cis*-but-2-ene + Baeyer's reagent:** Baeyer's reagent gives *syn* addition. *cis*-alkene + *syn* addition $\rightarrow$ **Meso compound** (*meso*-butane-2,3-diol).
2. **(b) *trans*-but-2-ene + $\text{OsO}_4/\text{H}_2\text{O}$:** $\text{OsO}_4/\text{H}_2\text{O}$ gives *syn* addition. *trans*-alkene + *syn* addition $\rightarrow$ **Racemic mixture**.
3. **(c) *trans*-but-2-ene + $\text{C}_6\text{H}_5\text{COOOH}/\text{H}_2\text{O}$:** Epoxidation followed by $\text{H}_2\text{O}$ ring-opening is an *anti* addition. *trans*-alkene + *anti* addition $\rightarrow$ **Meso compound**.

### Example 4: Allylic Bromination Selectivity with NBS
Predict the major product when (a) propene, (b) ethene, and (c) methylcyclohexene (with a $3^\circ$ allylic $\text{C}-\text{H}$ bond) are treated with NBS.

**Idea / Strategy:**
NBS selectively substitutes an allylic hydrogen via the most stable allylic free radical intermediate.

1. **(a) Propene + NBS:** Abstracts an H atom from the $-\text{CH}_3$ (allylic) carbon to form allyl bromide:
   

$$
\text{CH}_3-\text{CH}=\text{CH}_2 + \text{NBS} \longrightarrow \text{Br}-\text{CH}_2-\text{CH}=\text{CH}_2 + \text{Succinimide}
$$

2. **(b) Ethene + NBS:** **No substitution reaction** occurs because ethene has no allylic hydrogen.
3. **(c) Methylcyclohexene + NBS:** Among the available allylic positions, hydrogen abstraction at the tertiary ($3^\circ$) allylic carbon produces a **$3^\circ$ allylic radical**, which is more stable than a $2^\circ$ allylic radical. Therefore, bromination occurs selectively at the $3^\circ$ allylic position.

---

## Quick Formula Summary

| Quantity / Reaction | Formula / Equation | Meaning / Units & Conditions |
| :--- | :--- | :--- |
| **Reductive Ozonolysis** | $\text{R}_2\text{C}=\text{CR}'_2 \xrightarrow{\text{O}_3,\ \text{Zn}/\text{H}_2\text{O}} \text{R}_2\text{C}=\text{O} + \text{O}=\text{CR}'_2$ | Locates $\text{C}=\text{C}$ position; gives aldehydes/ketones |
| **Ozonide Reduction** | $\text{R}'\text{CH}=\text{CH}\text{R}'' \xrightarrow{\text{O}_3,\ \text{LiAlH}_4/\text{NaBH}_4} \text{R}'\text{CH}_2\text{OH} + \text{R}''\text{CH}_2\text{OH}$ | Reduces ozonide directly to alcohols |
| **Syn Hydroxylation** | $\text{C}=\text{C} \xrightarrow{\text{Baeyer's},\ \text{OsO}_4/\text{H}_2\text{O},\ \text{or } \text{H}_2\text{O}_2} \text{cis-Glycol}$ | $1\%$ cold alk. $\text{KMnO}_4$ decolourises pink to brown $\text{MnO}_2$ |
| **Epoxidation (Ag)** | $\text{CH}_2=\text{CH}_2 + \frac{1}{2}\text{O}_2 \xrightarrow{\text{Ag},\ 250^\circ\text{--}400^\circ\text{C}} \text{Epoxide}$ | Followed by $\text{H}_2\text{O}$ (*anti* addition) gives glycol |
| **Peracid Epoxidation** | $\text{RCH}=\text{CH}_2 + \text{C}_6\text{H}_5\text{COOOH} \rightarrow \text{Epoxide} + \text{C}_6\text{H}_5\text{COOH}$ | Emmons reagent ($\text{CF}_3\text{COOOH}$) also epoxidizes/hydroxylates |
| **Allylic Chlorination** | $\text{CH}_3\text{CH}=\text{CH}_2 + \text{Cl}_2 \xrightarrow{500^\circ\text{C}} \text{ClCH}_2\text{CH}=\text{CH}_2 + \text{HCl}$ | High-temperature substitution at allylic carbon |
| **NBS Bromination** | $\text{R}-\text{CH}_2-\text{CH}=\text{CH}_2 \xrightarrow{\text{NBS}} \text{R}-\text{CH}(\text{Br})-\text{CH}=\text{CH}_2$ | Allylic and benzylic bromination; no reaction with ethene |
| **Addition Polymerization** | $n\,\text{Monomer} \xrightarrow{\text{O}_2\text{ or Ziegler-Natta}} -[\text{Repeating Unit}]_n-$ | Polymer MW = simple multiple of monomer MW |

---

## Common Mistakes and JEE Traps

- **Trap 1   Confusing unsaturation tests with double-bond location:**
  - *Wrong:* Using bromine water or Baeyer's reagent to determine where the double bond is located in an alkene.
  - *Right:* Bromine water and Baeyer's reagent only detect the **presence** of unsaturation. **Ozonolysis** is used to **locate the position** of the double bond.

- **Trap 2   Assuming $\text{O}_3$ + $\text{LiAlH}_4$ stops at aldehydes/ketones:**
  - *Wrong:* Writing aldehydes or ketones as the final product when an ozonide is treated with $\text{LiAlH}_4$ or $\text{NaBH}_4$.
  - *Right:* $\text{Zn}/\text{H}_2\text{O}$ gives aldehydes/ketones, whereas $\text{LiAlH}_4$ or $\text{NaBH}_4$ reduces the ozonide to **alcohols**.

- **Trap 3   Mixing up *syn* vs. *anti* stereochemistry on *cis*/*trans* alkenes:**
  - *Wrong:* Thinking *syn* addition always gives a *meso* compound regardless of the starting alkene.
  - *Right:* *cis* + *syn* $\rightarrow$ *meso*, **but** *trans* + *syn* $\rightarrow$ **racemic mixture**. Similarly, *trans* + *anti* $\rightarrow$ *meso*, whereas *cis* + *anti* $\rightarrow$ racemic mixture.

- **Trap 4   Forgetting the ethene exception in allylic substitution:**
  - *Wrong:* Writing vinyl bromide or vinyl chloride when ethene is treated with NBS or $\text{Cl}_2$ at $500^\circ\text{C}$.
  - *Right:* **Ethene does not give allylic substitution** because it has no allylic carbon or allylic hydrogen.

---

## Quick Check (Try It Yourself)

1. What are the reductive ozonolysis ($\text{O}_3$, then $\text{Zn}/\text{H}_2\text{O}$) products of (a) but-1-ene and (b) 2,3-dimethylbut-2-ene?

<details>
<summary>Show Answer & Explanation</summary>

(a) **But-1-ene** ($\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$) cleaves at $\text{C}1=\text{C}2$ to give **methanal** ($\text{HCHO}$) and **propanal** ($\text{CH}_3\text{CH}_2\text{CHO}$).

(b) **2,3-Dimethylbut-2-ene** ($(\text{CH}_3)_2\text{C}=\text{C}(\text{CH}_3)_2$) cleaves at $\text{C}2=\text{C}3$ to give two molecules of **propanone** ($\text{CH}_3\text{COCH}_3$).

</details>

2. *cis*-But-2-ene is treated with $\text{OsO}_4/\text{H}_2\text{O}$. Is the product a *meso* compound or a racemic mixture? Explain.

<details>
<summary>Show Answer & Explanation</summary>

The product is a **meso compound**. $\text{OsO}_4/\text{H}_2\text{O}$ performs **syn addition** across the double bond, and *cis*-alkene + *syn* addition always yields a *meso* compound.

</details>

3. Name the monomer and repeating structural unit for (a) Teflon (PTFE) and (b) Orlon, and state what initiates free-radical addition polymerization.

<details>
<summary>Show Answer & Explanation</summary>

(a) **Teflon (PTFE):** Monomer is tetrafluoroethylene ($\text{F}_2\text{C}=\text{CF}_2$); repeating structural unit is $-[\text{F}_2\text{C}-\text{CF}_2]_n-$.

(b) **Orlon:** Monomer is acrylonitrile ($\text{CH}_2=\text{CH}-\text{CN}$); repeating structural unit is $-[\text{H}_2\text{C}-\text{CH}(\text{CN})]_n-$.

Free-radical addition polymerization is initiated by the presence of **oxygen** ($\text{O}_2$).

</details>

