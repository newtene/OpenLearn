## Introduction

Alkynes are hydrocarbons built around a carbon-carbon triple bond, and they sit at the heart of both industrial chemistry and organic synthesis. While they are less common in nature than alkenes, some plants produce alkynes as chemical defenses against disease and predators. Commercially, the simplest alkyne acetylene ($\text{C}_2\text{H}_2$) serves as a major industrial feedstock and as the high-temperature fuel for oxyacetylene welding torches.

Think of the carbon-carbon bonds in alkanes, alkenes, and alkynes like three ways of fastening two wooden beams together: a single bolt allows free rotation (alkane), two parallel bolts lock the beams into a flat plane (alkene), and three bolts arranged both vertically and horizontally pull the beams even closer together into a rigid, straight line (alkyne). That extra tightness changes everything: the bond gets shorter and stronger, the geometry becomes strictly linear, and the terminal hydrogens become surprisingly acidic.

**Prerequisites:** Before starting this lesson, you should be familiar with $sp^3$ and $sp^2$ hybridization in alkanes and alkenes, $\sigma$ and $\pi$ covalent bonds, basic elimination reactions (dehydrohalogenation), and the concept of degrees of unsaturation (DU).

---

## Structure and Bonding in Alkynes

Every triple bond removes four hydrogen atoms compared to the corresponding alkane, contributing **two degrees of unsaturation (DU)**. Because all alkynes can be viewed as derivatives of acetylene ($\text{HC}\equiv\text{CH}$), they are also called **acetylenes**.

![Molecular orbital diagram of acetylene showing sigma and orthogonal pi bonds](assets/molecular-orbital-acetylene.webp)
*Figure: Orbital overlap in acetylene showing the linear sp sigma framework and the two perpendicular pi bonds.*

![2D structural formula of acetylene showing linear geometry and bond lengths](assets/acetylene-dimensions-2d.webp)
*Figure: Linear structural formula of acetylene (ethyne) illustrating the C-C triple bond and C-H bond dimensions.*

Before looking at the numbers, visualize how a triple-bonded carbon atom uses its valence orbitals. Each carbon mixes one $s$ orbital and one $p$ orbital to form two $sp$ hybrid orbitals pointing in opposite directions ($180^\circ$ apart). This leaves two unhybridized $p$ orbitals on each carbon, oriented at right angles ($90^\circ$) to the $sp$ axis and to each other.

- **$\sigma$-Bond framework:** End-to-end overlap of one $sp$ orbital from each carbon forms the $\text{C}-\text{C}$ $\sigma$ bond, while the remaining $sp$ orbitals overlap with hydrogen $1s$ (or alkyl) orbitals. Because the two $sp$ orbitals on each carbon point $180^\circ$ apart, the entire $\sigma$ framework is **linear ($180^\circ$)**.
- **Orthogonal $\pi$ bonds and cylindrical $\pi$ cloud:** The two unhybridized $p$ orbitals on each carbon overlap sideways at $90^\circ$ to each other. One $\pi$ bond places electron density above and below the $\text{C}-\text{C}$ $\sigma$ bond, and the other places electron density in front of and behind it. Together, these two orthogonal $\pi$ bonds merge into a **cylindrical $\pi$ electron cloud** wrapped symmetrically around the $\sigma$-bonded axis.
- **Absence of stereoisomerism:** Because the $\text{C}\equiv\text{C}$ unit is strictly linear ($180^\circ$), there are no distinct spatial arrangements around the triple bond so **no stereoisomerism** (such as cis-trans isomerism) arises at an acetylenic bond.

| Structural Parameter | Value in Alkynes | Physical Meaning |
| :--- | :--- | :--- |
| General formula (one triple bond) | $\text{C}_n\text{H}_{2n-2}$ | Two degrees of unsaturation ($4$ fewer $\text{H}$ than alkane) |
| Hybridization of $\equiv\text{C}-$ | $sp$ | $50\%$ $s$-character, $50\%$ $p$-character |
| Bond angle ($\text{H}-\text{C}\equiv\text{C}$) | $180^\circ$ | Linear geometry; prevents stereoisomerism |
| $\text{C}\equiv\text{C}$ bond length | $1.20\text{ \AA}$ | Shorter than $\text{C}=\text{C}$ and $\text{C}-\text{C}$ due to triple overlap |
| $\text{C}-\text{H}$ bond length | $1.06\text{ \AA}$ | Short $\text{C}-\text{H}$ bond due to high $s$-character |
| $\text{C}\equiv\text{C}$ bond energy | $192\text{ kcal mol}^{-1}$ | High energy required to break all three bonds |

---

## General Methods of Preparation

To build a carbon-carbon triple bond, we either strip away atoms from a saturated/unsaturated precursor (elimination or dehalogenation), couple two carbon fragments (Kolbe's electrolysis or haloform reaction), or extend an existing terminal alkyne.

```mermaid
flowchart TD
    A["Alkyne Synthesis Strategies"] --> B["Elimination of HX (Gem/Vic Dihalides)"]
    A --> C["Dehalogenation (1,1,2,2-Tetrahaloalkane + Zn)"]
    A --> D["Kolbe's Electrolysis (Fumarate / Maleate)"]
    A --> E["Haloform + Ag Powder (CHI3 or CHCl3)"]
    A --> F["Partial Oxidation of CH4 (1500 °C)"]
    A --> G["Chain Extension (Grignard + R-X)"]
```

### Dehydrohalogenation of Geminal and Vicinal Dihalides

Dihalides come in two forms: **geminal (gem) dihalides**, where both halogen atoms sit on the *same* carbon atom, and **vicinal (vic) dihalides**, where the two halogens sit on *adjacent* carbon atoms. Removing two molecules of $\text{HX}$ converts either type into an alkyne using dehydrohalogenating bases such as alcoholic $\text{KOH}$, $\text{ROH} + \text{RONa}$, or sodamide ($\text{NaNH}_2$).

Why do we need two different bases in practice? In the first step, alc. $\text{KOH}$ easily removes one $\text{HX}$ molecule to form a **vinyl halide** ($\text{R}-\text{CH}=\text{CHX}$). However, the lone pair on the halogen delocalizes into the adjacent double bond by resonance, giving the $\text{C}-\text{X}$ bond partial double-bond character and making the vinyl halide unusually stable. Alc. $\text{KOH}$ ($\text{RO}^-$) is not strong enough to force the second elimination, so a much stronger base **$\text{NaNH}_2$** ($\text{NH}_2^-$ is a stronger base than $\text{RO}^-$) is used. Throughout alkyne formation, **trans elimination** takes place.

### Step 1: Geminal Dihalide to Alkyne

$$
\text{R}-\text{CH}_2-\text{CHX}_2 \xrightarrow[\text{-HX}]{\text{alc. KOH}} \text{R}-\text{CH}=\text{CHX} \xrightarrow{\text{NaNH}_2} \text{R}-\text{C}\equiv\text{CH} + \text{NaX} + \text{NH}_3
$$

### Step 2: Vicinal Dihalide to Alkyne

$$
\text{R}-\text{CHX}-\text{CH}_2\text{X} \xrightarrow[\text{-HX}]{\text{alc. KOH}} \text{R}-\text{CH}=\text{CHX} \xrightarrow{\text{NaNH}_2} \text{R}-\text{C}\equiv\text{CH} + \text{NaX} + \text{NH}_3
$$

Two important regioselectivity rules govern these eliminations:
- **Competing alkadienes from vicinal dihalides:** Elimination of vicinal dihalides can also produce $1,2$- and $1,3$-alkadienes as minor products, though the **alkyne is the major product**. For example, $1,2$-dihalopropane with $\text{NaNH}_2$ gives propadiene ($\text{CH}_2=\text{C}=\text{CH}_2$) as a minor product and propyne ($\text{CH}_3-\text{C}\equiv\text{CH}$) as the major product.
- **1-Alkyne vs. 2-Alkyne from non-terminal gem dihalides:** A non-terminal gem dihalide (such as $2,2$-dihalobutane) gives a **$2$-alkyne** ($\text{CH}_3-\text{C}\equiv\text{C}-\text{CH}_3$) as the major product with **alc. $\text{KOH}$**, whereas it gives a **$1$-alkyne** ($\text{CH}_3-\text{CH}_2-\text{C}\equiv\text{CH}$) as the major product with **$\text{NaNH}_2$**. (Consistent with this, heating a $1$-alkyne with alc. $\text{KOH}$ isomerizes it to a $2$-alkyne, while heating a $2$-alkyne with $\text{NaNH}_2$ isomerizes it to a $1$-alkyne.)

### Dehalogenation of 1,1,2,2-Tetrahaloalkanes

When four halogen atoms are packed onto two adjacent carbons ($1,1,2,2$-tetrahaloalkane), heating with **zinc ($\text{Zn}$) dust** strips away all four halogens as $\text{ZnX}_2$, forming the triple bond directly.

$$
\text{R}-\text{CX}_2-\text{CHX}_2 + 2\text{Zn (dust)} \xrightarrow{\Delta} \text{R}-\text{C}\equiv\text{CH} + 2\text{ZnX}_2
$$

### Kolbe's Electrolysis of Fumarate or Maleate

Electrolysis of an aqueous solution of sodium or potassium **fumarate** (trans) or **maleate** (cis) produces **acetylene** at the anode.

### Step 1: Ionization in Aqueous Solution

$$
\text{CH}(\text{COOK})=\text{CH}(\text{COOK}) \longrightarrow \text{CH}(\text{COO}^-)=\text{CH}(\text{COO}^-) + 2\text{K}^+
$$

### Step 2: Anode Mechanism (Oxidation)

At the anode, the dicarboxylate ion loses two electrons to form an oxygen diradical, which immediately eliminates two molecules of $\text{CO}_2$ gas to leave behind acetylene:

$$
\text{CH}(\text{COO}^-)=\text{CH}(\text{COO}^-) \xrightarrow{-2e^-} \text{CH}(\text{COO}^{\bullet})=\text{CH}(\text{COO}^{\bullet}) \xrightarrow{-2\text{CO}_2} \text{HC}\equiv\text{CH}
$$

### Step 3: Cathode Mechanism (Reduction)

At the cathode, potassium ions are reduced and react with water to generate $\text{KOH}$ and $\text{H}_2$ gas:

$$
2\text{K}^+ + 2e^- \longrightarrow 2\text{K}
$$

$$
2\text{K} + 2\text{H}_2\text{O} \longrightarrow 2\text{KOH} + \text{H}_2\uparrow
$$

### From Haloforms (Iodoform or Chloroform)

Pure acetylene is obtained when **iodoform ($\text{CHI}_3$)** or **chloroform ($\text{CHCl}_3$)** is heated with **silver ($\text{Ag}$) powder**, which abstracts the halogen atoms as silver halide:

$$
\text{CHI}_3 + 6\text{Ag} + \text{I}_3\text{CH} \longrightarrow \text{HC}\equiv\text{CH} + 6\text{AgI}
$$

### Partial Oxidation of Methane

A modern industrial method for manufacturing acetylene is the controlled partial oxidation of methane at a very high temperature ($1500^\circ\text{C}$):

$$
4\text{CH}_4 + 3\text{O}_2 \xrightarrow{1500^\circ\text{C}} 2\text{HC}\equiv\text{CH} + 6\text{H}_2\text{O}
$$

### Preparation of Higher Alkynes via Grignard Reagent

To convert a lower terminal alkyne into a higher alkyne, we first replace its acidic hydrogen with $-\text{MgBr}$ using methylmagnesium bromide ($\text{CH}_3\text{MgBr}$), and then couple the resulting alkynyl Grignard reagent with an alkyl halide ($\text{R}-\text{X}$):

$$
\text{HC}\equiv\text{CH} + \text{CH}_3\text{MgBr} \longrightarrow \text{HC}\equiv\text{C}-\text{MgBr} + \text{CH}_4 \xrightarrow{\text{R}-\text{X}} \text{R}-\text{C}\equiv\text{CH} + \text{MgXBr}
$$

---

### Example 1: pH Change During Kolbe's Electrolysis

**Idea / Strategy:** Identify every species produced at both electrodes during Kolbe's electrolysis of an aqueous sodium or potassium maleate/fumarate solution, and check whether acidic or basic species accumulate in the bulk solution.

In Kolbe's electrolysis of sodium or potassium fumarate (or maleate), acetylene and $\text{CO}_2$ gas escape at the anode, while at the cathode $\text{Na}^+$ (or $\text{K}^+$) is reduced and reacts with water to produce $\text{NaOH}$ (or $\text{KOH}$) and $\text{H}_2$ gas:

$$
2\text{Na}^+ + 2e^- + 2\text{H}_2\text{O} \longrightarrow 2\text{NaOH} + \text{H}_2\uparrow
$$

Because the concentration of $\text{NaOH}$ (or $\text{KOH}$) in the solution increases continuously with time, the **pH of the solution increases with time**.

---

### Example 2: Choosing the Right Base for Geminal Dihalide Elimination

**Idea / Strategy:** Track the intermediate vinyl halide and compare the base strength of $\text{alc. KOH}$ versus $\text{NaNH}_2$ to predict both whether elimination completes and which regioisomer forms.

Suppose you treat $2,2$-dichlorobutane ($\text{CH}_3-\text{CCl}_2-\text{CH}_2-\text{CH}_3$) separately with (a) excess $\text{alc. KOH}$ and (b) excess $\text{NaNH}_2$.

- **With $\text{alc. KOH}$:** Elimination favors the more substituted internal triple bond, giving **$2$-butyne** ($\text{CH}_3-\text{C}\equiv\text{C}-\text{CH}_3$) as the major product.
- **With $\text{NaNH}_2$:** The stronger base $\text{NH}_2^-$ drives formation of the terminal alkyne, giving **$1$-butyne** ($\text{CH}_3-\text{CH}_2-\text{C}\equiv\text{CH}$) as the major product.

---

## Physical Properties of Alkynes

Because alkynes contain only carbon and hydrogen, their physical properties closely mirror those of alkanes and alkenes, with a slight boost in polarity from the $sp$-hybridized carbons.

- **Polarity and solubility:** Alkynes are relatively non-polar compared to polar molecules like alkyl halides and alcohols, and are nearly insoluble in water. However, they are **more polar than alkenes and alkanes**. They dissolve readily in most organic solvents, including acetone, ether, ethylene chloride, chloroform, and alcohols.
- **Physical state:** The lowest members **acetylene ($\text{C}_2$), propyne ($\text{C}_3$), and the butynes ($\text{C}_4$)** are **gases** at room temperature, just like the corresponding alkanes and alkenes.
- **Boiling points:** The boiling points of alkynes are nearly the same as those of alkanes and alkenes containing the same number of carbon atoms.

---

## Acidity of Terminal Alkynes

A hydrogen atom attached directly to a triple-bonded carbon ($\equiv\text{C}-\text{H}$, called an **acetylenic hydrogen**) can be removed by a strong base. Consequently, acetylene and $1$-alkynes behave as **weak acids**.

Why is an acetylenic hydrogen acidic when hydrogens on alkanes and alkenes are not? The answer lies in **$s$-character**:

| Carbon Hybridization | Bond Type | Percentage $s$-Character | Acidity of $\text{C}-\text{H}$ |
| :--- | :--- | :--- | :--- |
| $sp$ (alkyne) | $\equiv\text{C}-\text{H}$ | $50\%$ | Acidic (proton removed by strong base) |
| $sp^2$ (alkene) | $=\text{C}-\text{H}$ | $33\%$ | Essentially non-acidic |
| $sp^3$ (alkane) | $-\text{C}-\text{H}$ | $25\%$ | Non-acidic |

Because $s$ electrons lie closer to the positively charged nucleus than $p$ electrons, a hybrid orbital with higher $s$-character holds its bonding electrons much closer to the carbon nucleus. With **$50\%$ $s$-character** in the $\equiv\text{C}-\text{H}$ bond, the shared electron pair is pulled strongly toward carbon, weakening the hold on the proton and allowing the hydrogen to be removed easily as $\text{H}^+$.

- **Acetylene as a dibasic acid vs. propyne as a monobasic acid:** Acetylene ($\text{H}-\text{C}\equiv\text{C}-\text{H}$) has **two** acetylenic hydrogens, so it can donate two $\text{H}^+$ ions and acts as a **dibasic acid**. Propyne ($\text{CH}_3-\text{C}\equiv\text{C}-\text{H}$) has only **one** acetylenic hydrogen, so it can donate only one $\text{H}^+$ ion and acts as a **monobasic acid**.

---

## Metallic Acetylides and Chemical Tests

Because only **$1$-alkynes (terminal alkynes)** possess an acetylenic hydrogen, only they undergo substitution to form metallic derivatives (acetylides). Internal alkynes ($2$-alkynes) and alkenes lack this acidic hydrogen and do not react.

### Sodium Acetylides and Purification

Acetylene and $1$-alkynes react with sodamide ($\text{NaNH}_2$) or with $\text{Na}$ in ether (liberating $\text{H}_2$ gas) to form sodium acetylides. Because acetylene is dibasic, it reacts stepwise to form monosodium acetylide and then disodium acetylide:

$$
\text{H}-\text{C}\equiv\text{C}-\text{H} \xrightarrow{\text{NaNH}_2} \text{NaC}\equiv\text{C}-\text{H} \xrightarrow{\text{NaNH}_2} \text{NaC}\equiv\text{CNa}
$$

Dry alkynides are generally unstable and explosive, but they are easily converted back into the original pure alkynes when heated with dilute acids such as **dilute $\text{HNO}_3$**:

$$
\text{NaC}\equiv\text{CNa} + 2\text{HNO}_3 \longrightarrow \text{HC}\equiv\text{CH} + 2\text{NaNO}_3
$$

This reversible formation and regeneration is used for the **purification, separation, and identification of $1$-alkynes**.

### Copper and Silver Acetylides

Passing a $1$-alkyne through ammoniacal solutions of cuprous chloride or silver nitrate (Tollen's reagent) produces brightly colored insoluble precipitates:

- **Copper acetylide (Red precipitate):**

$$
\text{R}-\text{C}\equiv\text{C}-\text{H} + \text{Cu}_2\text{Cl}_2 + \text{NH}_4\text{OH} \longrightarrow \text{R}-\text{C}\equiv\text{CCu}\downarrow\text{ (Red ppt.)} + \text{NH}_4\text{Cl} + \text{H}_2\text{O}
$$

- **Silver acetylide (White precipitate):**

$$
\text{R}-\text{C}\equiv\text{C}-\text{H} + \text{AgNO}_3 + \text{NH}_4\text{OH} \longrightarrow \text{R}-\text{C}\equiv\text{CAg}\downarrow\text{ (White ppt.)} + \text{NH}_4\text{NO}_3 + \text{H}_2\text{O}
$$

### Summary of Chemical Tests: Alkenes vs. 1-Alkynes vs. 2-Alkynes

The table below summarizes how to distinguish alkenes, terminal alkynes ($1$-alkynes), and internal alkynes ($2$-alkynes) in the laboratory:

| Chemical Test / Reagent | Alkene ($\text{R}-\text{CH}=\text{CH}_2$) | $1$-Alkyne ($\text{R}-\text{C}\equiv\text{CH}$) | $2$-Alkyne ($\text{R}-\text{C}\equiv\text{C}-\text{R}'$) |
| :--- | :--- | :--- | :--- |
| Baeyer's reagent (alk. dil. cold $\text{KMnO}_4$) | Pink colour disappears | Pink colour disappears | Pink colour disappears |
| $\text{Br}_2/\text{CCl}_4$ or $\text{Br}_2/\text{H}_2\text{O}$ | Red colour decolourises | Red colour decolourises | Red colour decolourises |
| Ammoniacal $\text{Cu}_2\text{Cl}_2$ ($\text{Cu}_2\text{Cl}_2 + \text{NH}_4\text{OH}$) | No reaction | **Red ppt.** ($\text{R}-\text{C}\equiv\text{CCu}$) | No reaction |
| Tollen's reagent ($\text{AgNO}_3 + \text{NH}_4\text{OH}$) | No reaction | **White ppt.** ($\text{R}-\text{C}\equiv\text{CAg}$) | No reaction |
| $\text{NaNH}_2$ (or $\text{Na}$ in ether) | No reaction | Forms acetylide ($\text{H}_2\uparrow$ with $\text{Na}$); regenerates with dil. $\text{HNO}_3$ | No reaction |

---

### Example 3: Separating a Mixture of 2-Butyne and 1-Butyne

**Idea / Strategy:** Exploit the acidic acetylenic hydrogen of $1$-butyne to convert it selectively into a non-volatile metallic acetylide, separate the unreacted $2$-butyne, and then regenerate pure $1$-butyne with dilute acid.

1. Pass the mixture of $1$-butyne ($\text{CH}_3\text{CH}_2\text{C}\equiv\text{CH}$) and $2$-butyne ($\text{CH}_3\text{C}\equiv\text{CCH}_3$) over **$\text{NaNH}_2$** (or ammoniacal $\text{AgNO}_3$ / $\text{Cu}_2\text{Cl}_2$).
2. Only **$1$-butyne** reacts to form the sodium acetylide ($\text{CH}_3\text{CH}_2\text{C}\equiv\text{CNa}$), while **$2$-butyne** remains unreacted and is separated.
3. Treat the separated acetylide with **dilute $\text{HNO}_3$** to regenerate pure $1$-butyne:

$$
\text{CH}_3\text{CH}_2\text{C}\equiv\text{CNa} + \text{HNO}_3 \longrightarrow \text{CH}_3\text{CH}_2\text{C}\equiv\text{CH} + \text{NaNO}_3
$$

---

## Quick Formula Summary

| Quantity | Formula / Value | Meaning / Units |
| :--- | :--- | :--- |
| General formula of alkynes | $\text{C}_n\text{H}_{2n-2}$ | One $\text{C}\equiv\text{C}$ bond ($\text{DU} = 2$) |
| $\text{C}\equiv\text{C}$ bond length | $1.20\text{ \AA}$ | Triple-bond distance between $sp$ carbons |
| $\text{C}-\text{H}$ bond length | $1.06\text{ \AA}$ | Terminal $sp$-carbon to hydrogen distance |
| $\text{C}\equiv\text{C}$ bond energy | $192\text{ kcal mol}^{-1}$ | Energy of carbon-carbon triple bond |
| $\text{C}-\text{H}$ $s$-character ($sp$ vs. $sp^2$ vs. $sp^3$) | $50\%$ vs. $33\%$ vs. $25\%$ | Explains acidity of $\equiv\text{C}-\text{H}$ |
| Partial oxidation of methane | $4\text{CH}_4 + 3\text{O}_2 \xrightarrow{1500^\circ\text{C}} 2\text{C}_2\text{H}_2 + 6\text{H}_2\text{O}$ | Industrial acetylene synthesis |

---

## Common Mistakes and JEE Traps

- **Trap 1: Using alc. $\text{KOH}$ alone for both steps of dihalide dehydrohalogenation.**
  - *Wrong:* Assuming alc. $\text{KOH}$ smoothly converts $\text{R}-\text{CHX}-\text{CH}_2\text{X}$ all the way to a terminal alkyne in one easy step.
  - *Right:* Resonance stabilization of the intermediate vinyl halide gives partial double-bond character to $\text{C}-\text{X}$, so a stronger base (**$\text{NaNH}_2$**) is needed for the second elimination (and non-terminal gem dihalides give $2$-alkynes with alc. $\text{KOH}$ vs. $1$-alkynes with $\text{NaNH}_2$).
- **Trap 2: Confusing $2$-alkynes with $1$-alkynes in Tollen's or $\text{Cu}_2\text{Cl}_2$ tests.**
  - *Wrong:* Thinking all alkynes give a white precipitate with Tollen's reagent and a red precipitate with ammoniacal $\text{Cu}_2\text{Cl}_2$.
  - *Right:* Only **$1$-alkynes** (with an acidic $\equiv\text{C}-\text{H}$ proton) form silver and copper acetylides; **$2$-alkynes** give no precipitate, though they still decolourise $\text{Br}_2/\text{H}_2\text{O}$ and Baeyer's reagent.
- **Trap 3: Calling propyne a dibasic acid or checking for cis-trans isomers in $2$-butyne.**
  - *Wrong:* Treating propyne as dibasic like acetylene, or drawing cis/trans isomers for $\text{CH}_3-\text{C}\equiv\text{C}-\text{CH}_3$.
  - *Right:* Acetylene is **dibasic** (two $\equiv\text{C}-\text{H}$), whereas propyne is **monobasic** (one $\equiv\text{C}-\text{H}$); and because the $\text{C}\equiv\text{C}$ bond is **linear ($180^\circ$)**, alkynes show **no stereoisomerism**.

---

## Quick Check (Try It Yourself)

**Question 1:** Explain why $2$-butyne does not show geometrical (cis-trans) isomerism, and state its $\text{C}\equiv\text{C}$ bond length and $\text{C}-\text{C}\equiv\text{C}$ bond angle.

<details>
<summary>Show Answer & Explanation</summary>

Because the triple-bonded carbons in $2$-butyne are $sp$-hybridized, the $\text{C}-\text{C}\equiv\text{C}-\text{C}$ framework is strictly **linear ($180^\circ$)**. Due to this linearity, no distinct spatial arrangements (such as cis or trans) can exist around the triple bond. The $\text{C}\equiv\text{C}$ bond length in alkynes is $1.20\text{ \AA}$.

</details>

**Question 2:** How can you distinguish chemically between $1$-butyne and $2$-butyne using a single reagent? State the expected observations.

<details>
<summary>Show Answer & Explanation</summary>

Use either **Tollen's reagent** ($\text{AgNO}_3 + \text{NH}_4\text{OH}$) or **ammoniacal cuprous chloride** ($\text{Cu}_2\text{Cl}_2 + \text{NH}_4\text{OH}$):
- **$1$-Butyne** (a terminal alkyne with an acidic acetylenic hydrogen) gives a **white precipitate** with Tollen's reagent and a **red precipitate** with ammoniacal $\text{Cu}_2\text{Cl}_2$.
- **$2$-Butyne** (an internal alkyne with no acetylenic hydrogen) gives **no reaction / no precipitate** with either reagent.

</details>

**Question 3:** Write the balanced reaction for preparing acetylene from iodoform ($\text{CHI}_3$) and silver powder, and explain what happens to the pH of the solution when acetylene is prepared by Kolbe's electrolysis of potassium maleate.

<details>
<summary>Show Answer & Explanation</summary>

Heating iodoform with silver powder gives pure acetylene:

$$\text{CHI}_3 + 6\text{Ag} + \text{I}_3\text{CH} \longrightarrow \text{HC}\equiv\text{CH} + 6\text{AgI}$$

During Kolbe's electrolysis of aqueous potassium maleate, $\text{K}^+$ ions are reduced at the cathode and react with water to form $\text{KOH}$ and $\text{H}_2$ gas. Because the concentration of $\text{KOH}$ increases with time, the **pH of the solution increases**.

</details>

