## Introduction

Alkynes hydrocarbons containing at least one carbon–carbon triple bond ($\text{C}\equiv\text{C}$) are among the most versatile building blocks in organic synthesis. While acetylene ($\text{HC}\equiv\text{CH}$) is widely known as the fuel in oxyacetylene welding torches, its real chemical power lies in its two $\pi$ bonds, which allow chemists to transform simple triple-bonded gases into aldehydes, ketones, carboxylic acids, synthetic rubbers like Neoprene, acrylic fibers like Orlon, and aromatic rings like benzene.

Think of an alkyne triple bond like a tightly coiled spring: it packs two $\pi$ bonds into a short, linear $180^\circ$ framework ($1.20\text{ \AA}$ bond length, $192\text{ kcal mol}^{-1}$ bond energy). Because the carbons are $sp$-hybridized, they hold their $\pi$ electrons closer to the nucleus than $sp^2$ alkenes do. That single structural fact flips the reactivity script: alkynes are *less* eager to react with electrophiles than alkenes, yet *far more* willing to accept nucleophiles when assisted by heavy metal ions.

**Prerequisites:** You should be comfortable with $sp$, $sp^2$, and $sp^3$ hybridization, basic electrophilic addition in alkenes (Markovnikov's rule), and keto–enol tautomerism.

---

## Reactivity of the Triple Bond: Electrophilic vs. Nucleophilic Addition

Before diving into individual reactions, we need to understand why alkynes behave differently from alkenes.

### Why Alkynes Are Less Reactive Toward Electrophilic Addition

In an alkyne, the triple-bonded carbons are $sp$-hybridized ($50\%$ $s$-character), compared to $sp^2$-hybridized carbons ($33\%$ $s$-character) in alkenes. Because $s$ electrons lie closer to the nucleus than $p$ electrons, the $sp$ carbon nuclei pull the cylindrical $\pi$-electron cloud more tightly toward themselves. As a result, the $\pi$ electrons are **less easily available** to attack an approaching electrophile ($\text{E}^+$), making alkynes less reactive than alkenes toward standard electrophilic addition.

### Why Alkynes Undergo Heavy-Metal-Catalyzed Nucleophilic Addition

The same high electronegativity of $sp$ carbons combined with the polarizability of two $\pi$ bonds opens a different pathway: **nucleophilic addition**. When heavy metal cations such as $\text{Hg}^{2+}$, $\text{Pb}^{2+}$, or $\text{Ba}^{2+}$ are present, they coordinate with and attract the $\pi$ electrons of the alkyne. This lowers the electron density at the triple-bonded carbons, activating them so that even weak nucleophiles (like water, alcohols, or carboxylic acids) can attack.

```mermaid
flowchart TD
    A["Alkyne (sp carbon, tightly held pi cloud)"] --> B["Electrophilic Addition (slower than alkenes)"]
    A --> C["Coordination with Hg2+, Pb2+, or Ba2+"]
    C --> D["pi-electron density decreases"]
    D --> E["Nucleophilic Addition (H2O, HCN, ROH, CH3COOH)"]
```

---

## Hydration and Hydroboration–Oxidation of Alkynes

Adding the elements of water ($\text{H}$ and $\text{OH}$) across a triple bond initially produces an unstable **enol** ($\text{C}=\text{C}-\text{OH}$), which rapidly tautomerizes into a more stable carbonyl compound (an aldehyde or ketone). Depending on the reagent, you can control both the regioselectivity and whether you stop at a *cis*-alkene.

### Hydration (Kucherov Reaction)

When an alkyne is treated with dilute sulfuric acid in the presence of mercuric sulfate ($1\%\text{ HgSO}_4 + 40\%\text{ H}_2\text{SO}_4$), water adds across the triple bond following Markovnikov's rule (assisted by $\text{Hg}^{2+}$ coordination).

![General hydration reaction of alkynes and acetylene example](content/jee/chemistry/aldehydes-and-ketones/assets/hydration-alkynes.webp)
*Figure: Hydration of alkynes showing enol formation and tautomerization to carbonyl compounds.*

For **acetylene** (ethyne), hydration gives vinyl alcohol, which tautomerizes to **ethanal** (acetaldehyde):

$$
\text{HC}\equiv\text{CH} + \text{H}-\text{OH} \xrightarrow{1\%\text{ HgSO}_4,\ 40\%\text{ H}_2\text{SO}_4} [\text{CH}_2=\text{CH}-\text{OH}] \rightleftharpoons \text{CH}_3-\text{CHO}
$$

For **propyne** and internal alkynes such as **2-butyne**, hydration yields ketones:

$$
\text{CH}_3-\text{C}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{HgSO}_4/\text{H}_2\text{SO}_4} \left[\text{CH}_3-\text{C}(\text{OH})=\text{CH}_2\right] \rightleftharpoons \text{CH}_3-\text{CO}-\text{CH}_3
$$

$$
\text{CH}_3-\text{C}\equiv\text{C}-\text{CH}_3 + \text{H}_2\text{O} \xrightarrow{\text{H}^+/\text{H}_2\text{O},\ \text{Hg}^{2+}} \left[\text{CH}_3-\text{C}(\text{OH})=\text{CH}-\text{CH}_3\right] \rightleftharpoons \text{CH}_3-\text{CO}-\text{CH}_2-\text{CH}_3
$$

Notice that **acetylene is the only alkyne that gives an aldehyde** (ethanal) under Kucherov conditions; all higher terminal and symmetrical internal alkynes give ketones.

### Hydroboration–Oxidation and Protonolysis

Borane ($\text{BH}_3$) is unstable as a monomer, so tetrahydrofuran ($\text{THF}$) is used as a stabilizing solvent. Three equivalents of an alkyne react with $\text{BH}_3/\text{THF}$ via *syn*-addition to form a trialkenyl borane:

![Hydroboration-oxidation of an alkyne showing enol intermediate and carbonyl product](assets/alkyne-hydroboration.webp)
*Figure: Hydroboration-oxidation of an alkyne via an enol intermediate.*

$$
3\,\text{R}-\text{C}\equiv\text{C}-\text{R} + \text{BH}_3 \xrightarrow{\text{THF}} (\text{R}-\text{CH}=\text{C}(\text{R})-)_3\text{B}
$$

From this trialkenyl borane intermediate, two distinct workups lead to completely different products:

1. **Basic Oxidation ($\text{H}_2\text{O}_2/\text{OH}^-$):** Replaces the boron group with $-\text{OH}$ to form an enol, which tautomerizes to a **ketone** (for internal alkynes) or an **aldehyde** (for terminal alkynes, via anti-Markovnikov addition), alongside boric acid $\text{B(OH)}_3$:

$$
(\text{R}-\text{CH}=\text{C}(\text{R})-)_3\text{B} \xrightarrow{\text{H}_2\text{O}_2/\text{OH}^-} 3\,[\text{R}-\text{CH}=\text{C}(\text{OH})-\text{R}] + \text{B(OH)}_3 \rightleftharpoons 3\,\text{R}-\text{CH}_2-\text{CO}-\text{R}
$$

2. **Acidic Protonolysis ($\text{H}^+/\text{H}_2\text{O}$):** Replaces the $\text{C}-\text{B}$ bond with a $\text{C}-\text{H}$ bond with retention of configuration, yielding a ***cis*-alkene**:

$$
(\text{R}-\text{CH}=\text{C}(\text{R})-)_3\text{B} \xrightarrow{\text{H}^+/\text{H}_2\text{O}} 3\ \text{cis-R}-\text{CH}=\text{CH}-\text{R} + \text{B(OH)}_3
$$

---

## Nucleophilic Additions of HCN, Alcohols, Carboxylic Acids, and HOCl

Heavy metal catalysts and Lewis acids allow a variety of nucleophiles to add across the triple bond, often twice if the reagent is in excess.

### Addition of HCN (Synthesis of Acrylonitrile, Orlon, and Buna-N)

In the presence of barium cyanide ($\text{Ba(CN)}_2$), hydrogen cyanide adds to acetylene to give **vinyl cyanide** (acrylonitrile):

$$
\text{HC}\equiv\text{CH} + \text{HCN} \xrightarrow{\text{Ba(CN)}_2} \text{CH}_2=\text{CH}-\text{CN}
$$

Vinyl cyanide is a major industrial monomer used to manufacture **Orlon** (polyacrylonitrile) and **Buna-N** synthetic rubber:

$$
n\,\text{CH}_2=\text{CH}-\text{CN} \xrightarrow{\text{Polymerisation}} (-\text{CH}_2-\text{CH(CN)}-)_n
$$

### Addition of Alcohols (Formation of Acetals and Ketals)

In the presence of boron trifluoride ($\text{BF}_3$) and mercuric oxide ($\text{HgO}$), alkynes react with alcohols ($\text{ROH}$) in two steps to form **acetals** (from acetylene) or **ketals** (from substituted alkynes):

$$
\text{HC}\equiv\text{CH} + \text{CH}_3\text{OH} \xrightarrow{\text{BF}_3,\ \text{HgO}} \text{CH}_2=\text{CH}-\text{OCH}_3 \xrightarrow{\text{CH}_3\text{OH}} \text{CH}_3-\text{CH}(\text{OCH}_3)_2
$$

### Addition of Acetic Acid ($\text{CH}_3\text{COOH}$)

### Example 1: Reaction of Acetylene with Excess $\text{CH}_3\text{COOH}$ in Presence of $\text{Hg}^{2+}$

**Problem:** Excess acetic acid ($\text{CH}_3\text{COOH}$) is reacted with acetylene ($\text{HC}\equiv\text{CH}$) in the presence of $\text{Hg}^{2+}$. Identify the major product.

**Idea / Strategy:** $\text{Hg}^{2+}$ activates the triple bond toward nucleophilic addition of $\text{CH}_3\text{COOH}$. Because acetic acid is in excess, two molecules add sequentially, and Markovnikov regioselectivity places both protons on the same carbon atom.

**Step 1:** One molecule of $\text{CH}_3\text{COOH}$ adds across $\text{HC}\equiv\text{CH}$ to form vinyl acetate:

$$
\text{HC}\equiv\text{CH} + \text{CH}_3\text{COOH} \xrightarrow{\text{Hg}^{2+}} \text{CH}_2=\text{CH}-\text{OOCCH}_3
$$

**Step 2:** A second molecule of $\text{CH}_3\text{COOH}$ adds to the double bond. Because the $-\text{OOCCH}_3$ group stabilizes an adjacent carbocation by resonance ($+\text{M}$ effect), the second proton goes to the $\text{CH}_2$ carbon and the second acetate group attaches to the same carbon:

$$
\text{CH}_2=\text{CH}-\text{OOCCH}_3 + \text{CH}_3\text{COOH} \xrightarrow{\text{Hg}^{2+}} \text{CH}_3-\text{CH}(\text{OOCCH}_3)_2
$$

**Answer:** The product is **ethylidene diacetate**, $\text{CH}_3\text{CH}(\text{OOCCH}_3)_2$.

### Addition of Aqueous Chlorine ($\text{HOCl}$)

### Example 2: Reaction of Propyne with Aqueous Chlorine ($\text{HOCl}$)

**Problem:** Propyne ($\text{CH}_3-\text{C}\equiv\text{CH}$) is treated with aqueous chlorine ($\text{HOCl}$). Determine the structure and IUPAC name of the final product.

**Idea / Strategy:** Aqueous chlorine provides $\text{HOCl}$, which adds $\text{Cl}^+$ (electrophile) and $\text{OH}^-$ (nucleophile) via a cyclic chloronium ion intermediate. Two equivalents add to the triple bond, and the resulting geminal diol loses water to form a ketone.

**Step 1:** Electrophilic attack of $\text{Cl}^+$ on propyne forms a cyclic chloronium ion. $\text{H}_2\text{O}$ ($\text{OH}^-$) attacks the more substituted internal carbon (where partial positive charge is better stabilized by the $+\text{I}$ effect of $-\text{CH}_3$), giving an enol:

$$
\text{CH}_3-\text{C}\equiv\text{CH} + \text{HOCl} \longrightarrow \text{CH}_3-\text{C}(\text{OH})=\text{CHCl}
$$

**Step 2:** A second molecule of $\text{HOCl}$ adds across the remaining double bond. The $+\text{M}$ effect of the $-\text{OH}$ group is stronger than that of $-\text{Cl}$, so the second $-\text{OH}$ attaches to the same internal carbon while $\text{Cl}$ goes to the terminal carbon, forming an unstable geminal diol:

$$
\text{CH}_3-\text{C}(\text{OH})=\text{CHCl} + \text{HOCl} \longrightarrow \text{CH}_3-\text{C}(\text{OH})_2-\text{CHCl}_2
$$

**Step 3:** Geminal diols on the same carbon are unstable and spontaneously lose a molecule of $\text{H}_2\text{O}$:

$$
\text{CH}_3-\text{C}(\text{OH})_2-\text{CHCl}_2 \xrightarrow{-\text{H}_2\text{O}} \text{CH}_3-\text{CO}-\text{CHCl}_2
$$

**Answer:** The final product is **1,1-dichloropropanone** ($\text{CH}_3\text{COCHCl}_2$).

---

## Ozonolysis of Alkynes: Oxidative vs. Reductive Cleavage

Ozonolysis cleaves the carbon–carbon triple bond completely. First, ozone ($\text{O}_3$) adds across the triple bond to form an **ozonide** intermediate. What happens next depends entirely on whether a reducing agent ($\text{Zn}$) is present during hydrolysis.

![Ozonolysis reaction scheme of an alkyne](assets/ozonolysis-alkyne-svg.webp)
*Figure: Cleavage of a carbon-carbon triple bond by ozonolysis.*

1. **Oxidative Ozonolysis ($\text{O}_3$, then $\text{H}_2\text{O}$):** Hydrolysis of the ozonide generates hydrogen peroxide ($\text{H}_2\text{O}_2$) alongside an $\alpha$-dicarbonyl. Because $\text{H}_2\text{O}_2$ is an oxidizing agent, it cleaves the $\text{C}-\text{C}$ bond between the two carbonyl carbons, producing **carboxylic acids**:

$$
\text{R}-\text{C}\equiv\text{C}-\text{R}' \xrightarrow{\text{(i) O}_3,\ \text{(ii) H}_2\text{O}} \left[\text{R}-\text{CO}-\text{CO}-\text{R}' + \text{H}_2\text{O}_2\right] \longrightarrow \text{RCOOH} + \text{R}'\text{COOH}
$$

For example, propyne undergoes oxidative ozonolysis to give acetic acid and formic acid:

$$
\text{CH}_3-\text{C}\equiv\text{CH} \xrightarrow{\text{(i) O}_3,\ \text{(ii) H}_2\text{O}} \text{CH}_3\text{COOH} + \text{HCOOH}
$$

2. **Reductive Ozonolysis ($\text{O}_3$, then $\text{Zn}/\text{H}_2\text{O}$):** Adding zinc dust destroys $\text{H}_2\text{O}_2$ ($\text{H}_2\text{O}_2 + \text{Zn} \rightarrow \text{ZnO} + \text{H}_2\text{O}$), preventing further oxidation and stopping the reaction at the **$\alpha$-dicarbonyl** stage:

$$
\text{CH}_3-\text{C}\equiv\text{CH} \xrightarrow{\text{1. O}_3,\ \text{2. H}_2\text{O}/\text{Zn}} \text{CH}_3-\text{CO}-\text{CHO} + \text{ZnO}
$$

Similarly, acetylene gives glyoxal ($\text{OHC}-\text{CHO}$) under reductive conditions, or formic acid ($2\,\text{HCOOH}$) under oxidative conditions.

---

## Base-Catalyzed Isomerisation of Alkynes

You can interconvert terminal (1-alkyne) and internal (2-alkyne) isomers simply by choosing the right base and heating:

- **1-Alkyne to 2-Alkyne ($\text{alc. KOH},\ \Delta$):** Heating a terminal alkyne with alcoholic $\text{KOH}$ shifts the triple bond inward to the more stable internal alkyne:

$$
\text{CH}_3-\text{CH}_2-\text{C}\equiv\text{CH} \xrightarrow{\text{alc. KOH},\ \Delta} \text{CH}_3-\text{C}\equiv\text{C}-\text{CH}_3
$$

- **2-Alkyne to 1-Alkyne ($\text{NaNH}_2,\ \Delta$):** Heating an internal alkyne with sodamide ($\text{NaNH}_2$) shifts the triple bond to the terminal position (driven by formation of the sodium acetylide salt, which is protonated on workup):

$$
\text{CH}_3-\text{C}\equiv\text{C}-\text{CH}_3 \xrightarrow{\text{NaNH}_2,\ \Delta} \text{CH}_3-\text{CH}_2-\text{C}\equiv\text{CH}
$$

---

## Polymerization of Alkynes: Linear vs. Cyclic

Alkynes undergo two major families of polymerization: **linear polymerization** (forming conjugated dienes and enynes) and **cyclic polymerization** (forming aromatic rings).

### Linear Dimerisation and Trimerisation

When acetylene is passed through an aqueous solution of cuprous chloride ($\text{Cu}_2\text{Cl}_2$) and ammonium chloride ($\text{NH}_4\text{Cl}$), linear coupling occurs:

- **Dimerisation (2 molecules):** Produces **monovinyl acetylene**:

$$
2\,\text{HC}\equiv\text{CH} \xrightarrow{\text{Cu}_2\text{Cl}_2,\ \text{NH}_4\text{Cl}} \text{CH}_2=\text{CH}-\text{C}\equiv\text{CH}
$$

Monovinyl acetylene reacts with $\text{HCl}$ to give **chloroprene** ($2$-chloro-$1,3$-butadiene), which polymerizes into **Neoprene** (a widely used synthetic rubber):

$$
\text{CH}_2=\text{CH}-\text{C}\equiv\text{CH} \xrightarrow{\text{HCl}} \text{CH}_2=\text{CH}-\text{C}(\text{Cl})=\text{CH}_2 \xrightarrow{\text{Polymerisation}} \text{Neoprene}
$$

- **Trimerisation (3 molecules):** Produces **divinyl acetylene**:

$$
3\,\text{HC}\equiv\text{CH} \xrightarrow{\text{Cu}_2\text{Cl}_2,\ \text{NH}_4\text{Cl}} \text{CH}_2=\text{CH}-\text{C}\equiv\text{C}-\text{CH}=\text{CH}_2
$$

### Cyclic Polymerization (Aromatization)

When alkynes are passed through a **red hot iron tube** (or treated with $\text{Ni(CO)}_4 / (\text{C}_6\text{H}_5)_3\text{P}$, which gives benzene in $90\%$ yield), three molecules undergo cyclic trimerisation to form an aromatic benzene ring:

![Synthesis of benzene by cyclic trimerization of three acetylene molecules](assets/acetylene-trimerization-svg.webp)
*Figure: Cyclic trimerization of three acetylene molecules to form benzene.*

- **Acetylene $\rightarrow$ Benzene:**

$$
3\,\text{HC}\equiv\text{CH} \xrightarrow{\text{Red hot iron tube}} \text{C}_6\text{H}_6
$$

$$
3\,\text{HC}\equiv\text{CH} \xrightarrow{\text{Ni(CO)}_4,\ (\text{C}_6\text{H}_5)_3\text{P}} \text{C}_6\text{H}_6\ (90\%\text{ yield})
$$

- **Propyne $\rightarrow$ Mesitylene ($1,3,5$-trimethylbenzene):**

$$
3\,\text{CH}_3-\text{C}\equiv\text{CH} \xrightarrow{\text{Red hot iron tube}} 1,3,5\text{-trimethylbenzene (Mesitylene)}
$$

- **2-Butyne $\rightarrow$ Hexamethylbenzene:**

$$
3\,\text{CH}_3-\text{C}\equiv\text{C}-\text{CH}_3 \xrightarrow{\text{Red hot iron tube}} \text{C}_6(\text{CH}_3)_6\ (\text{Hexamethylbenzene})
$$

(Note: With $\text{Ni(CN)}_2$, four molecules of acetylene cyclotetramerize to $1,3,5,7$-cyclooctatetraene.)

### Example 3: Identifying the Alkyne That Yields Mesitylene

**Problem:** An alkyne $X$ is passed through a red hot iron tube to give mesitylene ($1,3,5$-trimethylbenzene) as the major product. Identify $X$ and explain why the methyl groups end up at positions $1$, $3$, and $5$.

**Idea / Strategy:** Cyclic trimerisation joins three alkyne molecules head-to-tail into a six-membered aromatic ring, so each alkyne molecule contributes two adjacent carbons of the benzene ring.

**Step 1:** Mesitylene has three methyl substituents spaced at carbons $1$, $3$, and $5$ (every alternate carbon). Dividing the six-membered ring into three two-carbon units places one $-\text{CH}_3$ group on each two-carbon unit:

$$
\text{C}_6\text{H}_3(\text{CH}_3)_3 \longrightarrow 3 \times (\text{CH}_3-\text{C}\equiv\text{CH})
$$

**Step 2:** Verify the formula: three molecules of propyne ($\text{C}_3\text{H}_4$) give $\text{C}_9\text{H}_{12}$, which matches mesitylene ($1,3,5$-trimethylbenzene).

**Answer:** The alkyne $X$ is **propyne** ($\text{CH}_3-\text{C}\equiv\text{CH}$).

---

## Quick Formula Summary

| Reaction / Quantity | Reagent / Formula | Product / Meaning |
| --- | --- | --- |
| Kucherov Hydration | $1\%\text{ HgSO}_4 + 40\%\text{ H}_2\text{SO}_4$ | Ethanal (from $\text{C}_2\text{H}_2$); Ketones (from higher alkynes) |
| Hydroboration–Oxidation | $\text{BH}_3/\text{THF}$, then $\text{H}_2\text{O}_2/\text{OH}^-$ | Ketone / Aldehyde (via enol tautomerism) |
| Hydroboration–Protonolysis | $\text{BH}_3/\text{THF}$, then $\text{H}^+/\text{H}_2\text{O}$ | *cis*-Alkene |
| HCN Addition | $\text{HCN},\ \text{Ba(CN)}_2$ | Vinyl cyanide (acrylonitrile) $\rightarrow$ Orlon / Buna-N |
| Alcohol Addition | $\text{ROH},\ \text{BF}_3/\text{HgO}$ | Acetal (from $\text{C}_2\text{H}_2$) or Ketal |
| Aqueous Chlorine | $2\,\text{HOCl}$ on $\text{CH}_3-\text{C}\equiv\text{CH}$ | $1,1$-Dichloropropanone ($\text{CH}_3\text{COCHCl}_2$) |
| Oxidative Ozonolysis | $\text{O}_3$, then $\text{H}_2\text{O}$ ($\text{H}_2\text{O}_2$) | Carboxylic acids ($\text{RCOOH} + \text{R}'\text{COOH}$) |
| Reductive Ozonolysis | $\text{O}_3$, then $\text{Zn}/\text{H}_2\text{O}$ | $\alpha$-Dicarbonyls ($\text{R}-\text{CO}-\text{CO}-\text{R}'$) |
| Base Isomerisation | $\text{alc. KOH},\ \Delta$ vs. $\text{NaNH}_2,\ \Delta$ | $1$-Alkyne $\rightarrow$ $2$-Alkyne ($\text{alc. KOH}$); $2$-Alkyne $\rightarrow$ $1$-Alkyne ($\text{NaNH}_2$) |
| Linear Polymerization | $\text{Cu}_2\text{Cl}_2 / \text{NH}_4\text{Cl}$ | Monovinyl acetylene (dimer); Divinyl acetylene (trimer) |
| Cyclic Polymerization | Red hot $\text{Fe}$ tube or $\text{Ni(CO)}_4/(\text{C}_6\text{H}_5)_3\text{P}$ | Benzene, Mesitylene, or Hexamethylbenzene |

---

## Common Mistakes and JEE Traps

1. **Reactivity toward electrophiles:**
   - **Wrong:** Thinking alkynes are *more* reactive than alkenes toward electrophilic addition because they have two $\pi$ bonds.
   - **Right:** Alkynes are *less* reactive than alkenes toward electrophilic addition because $sp$-hybridized carbons hold the $\pi$ electrons more tightly.

2. **Oxidative vs. Reductive Ozonolysis:**
   - **Wrong:** Writing carboxylic acids when $\text{Zn}/\text{H}_2\text{O}$ is used, or dicarbonyls when $\text{Zn}$ is absent.
   - **Right:** Without $\text{Zn}$, $\text{H}_2\text{O}_2$ oxidizes the dicarbonyl to carboxylic acids. With $\text{Zn}/\text{H}_2\text{O}$, $\text{Zn}$ destroys $\text{H}_2\text{O}_2$, stopping the reaction at the $\alpha$-dicarbonyl.

3. **Isomerisation reagents:**
   - **Wrong:** Mixing up $\text{alc. KOH}$ and $\text{NaNH}_2$ for shifting the triple bond.
   - **Right:** $\text{alc. KOH},\ \Delta$ converts $1$-butyne to $2$-butyne; $\text{NaNH}_2,\ \Delta$ converts $2$-butyne back to $1$-butyne.

4. **Product of $\text{HOCl}$ addition to propyne:**
   - **Wrong:** Forming $2,2$-dichloropropanone or $1,2$-dichloropropene.
   - **Right:** Both $-\text{OH}$ groups attach to C-2 (stabilized by $+\text{M}$ of $-\text{OH}$), and both $-\text{Cl}$ atoms attach to C-1, giving $1,1$-dichloropropanone after losing $\text{H}_2\text{O}$.

---

## Quick Check (Try It Yourself)

**Question 1:** What product is formed when $2$-butyne undergoes hydroboration with $\text{BH}_3/\text{THF}$ followed by treatment with $\text{H}^+/\text{H}_2\text{O}$? How does the product change if $\text{H}_2\text{O}_2/\text{OH}^-$ is used instead?

<details>
<summary>Show Answer & Explanation</summary>

With $\text{BH}_3/\text{THF}$ followed by acidic protonolysis ($\text{H}^+/\text{H}_2\text{O}$), $2$-butyne gives ***cis*-2-butene** (along with $\text{B(OH)}_3$). If $\text{H}_2\text{O}_2/\text{OH}^-$ is used instead, basic oxidation forms an enol that tautomerizes to **2-butanone** ($\text{CH}_3-\text{CO}-\text{CH}_2-\text{CH}_3$).

</details>

**Question 2:** Predict the products when propyne ($\text{CH}_3-\text{C}\equiv\text{CH}$) is treated with: (a) $\text{O}_3$ followed by $\text{H}_2\text{O}$ alone, and (b) $\text{O}_3$ followed by $\text{Zn}/\text{H}_2\text{O}$.

<details>
<summary>Show Answer & Explanation</summary>

(a) With $\text{O}_3$ and $\text{H}_2\text{O}$ alone (oxidative cleavage), $\text{H}_2\text{O}_2$ oxidizes the intermediate to **acetic acid ($\text{CH}_3\text{COOH}$) and formic acid ($\text{HCOOH}$)**.

(b) With $\text{O}_3$ and $\text{Zn}/\text{H}_2\text{O}$ (reductive cleavage), $\text{Zn}$ reduces $\text{H}_2\text{O}_2$ to $\text{H}_2\text{O}$ and $\text{ZnO}$, yielding the $\alpha$-dicarbonyl **$\text{CH}_3-\text{CO}-\text{CHO}$**.

</details>

**Question 3:** Write the reaction sequence to convert acetylene into Neoprene synthetic rubber.

<details>
<summary>Show Answer & Explanation</summary>

First, dimerize acetylene using $\text{Cu}_2\text{Cl}_2$ and $\text{NH}_4\text{Cl}$ to form monovinyl acetylene:

$$2\,\text{HC}\equiv\text{CH} \xrightarrow{\text{Cu}_2\text{Cl}_2,\ \text{NH}_4\text{Cl}} \text{CH}_2=\text{CH}-\text{C}\equiv\text{CH}$$

Next, add $\text{HCl}$ to form chloroprene ($2$-chloro-$1,3$-butadiene), and polymerize chloroprene to obtain Neoprene:

$$
\text{CH}_2=\text{CH}-\text{C}\equiv\text{CH} \xrightarrow{\text{HCl}} \text{CH}_2=\text{CH}-\text{C}(\text{Cl})=\text{CH}_2 \xrightarrow{\text{Polymerisation}} \text{Neoprene}
$$

</details>

