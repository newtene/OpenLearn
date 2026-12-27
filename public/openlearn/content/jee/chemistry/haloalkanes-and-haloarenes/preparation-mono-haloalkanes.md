# Preparation of Mono Haloalkanes and Halogen Exchange

## Introduction

Haloalkanes (alkyl halides, represented as $\text{R}-\text{X}$) are among the most versatile building blocks in organic synthesis. Because a halogen atom is more electronegative than carbon, the $\text{C}-\text{X}$ bond is polarised with a partial positive charge on carbon ($\text{C}^{\delta+}$) and a partial negative charge on the halogen ($\text{X}^{\delta-}$). This polarity turns the carbon atom into an inviting target for nucleophiles, allowing chemists to convert simple hydrocarbons and alcohols into a vast range of useful molecules.

Think of a mono haloalkane like a piece of structural timber with a pre-drilled bolt hole. Raw alkanes are like uncut logs: strong and abundant, but chemically stubborn because their $\text{C}-\text{H}$ and $\text{C}-\text{C}$ bonds are nonpolar. Installing a single halogen atom gives you a handle a leaving group that you can later swap for an alcohol, an amine, an ether, or a new carbon chain.

Before starting this lesson, you should be comfortable with:
- Basic IUPAC naming and classification of carbons and alcohols ($1^\circ$, $2^\circ$, $3^\circ$).
- Carbocation stability order ($3^\circ > 2^\circ > 1^\circ > \text{CH}_3^+$) and simple $1,2$-shifts.
- The basic idea of nucleophiles, electrophiles, and $\text{S}_\text{N}1$ vs $\text{S}_\text{N}2$ substitution.

```mermaid
flowchart TD
    A["Starting Material"] --> B["Alkane (R-H): X2 / hν"]
    A --> C["Alkene (C=C): H-X addition"]
    A --> D["Alcohol (R-OH)"]
    D --> D1["H-X (Lucas reagent for HCl)"]
    D --> D2["Phosphorus halides (PCl5, PCl3, P+Br2, P+I2)"]
    D --> D3["Thionyl chloride (SOCl2, with/without pyridine)"]
    B --> E["Alkyl Halide (R-Cl or R-Br)"]
    C --> E
    D1 --> E
    D2 --> E
    D3 --> E
    E --> F["Halogen Exchange"]
    F --> F1["Finkelstein: NaI / acetone -> R-I"]
    F --> F2["Swarts: AgF / Hg2F2 / CoF2 / SbF3 -> R-F"]
```

---

## 1. Direct Halogenation of Alkanes

When an alkane is treated with a halogen ($\text{X}_2$) in the presence of ultraviolet light ($h\nu$) or heat, a hydrogen atom is replaced by a halogen atom to form an alkyl halide and a hydrogen halide.

$$
\text{R}-\text{H} + \text{X}_2 \xrightarrow{h\nu} \text{R}-\text{X} + \text{HX}
$$

### Reactivity of Hydrogens and Halogens

Not all $\text{C}-\text{H}$ bonds in an alkane break at the same speed. Removing a hydrogen atom leaves behind a carbon radical intermediate, and more substituted carbon radicals are more stable. Therefore, the reactivity order with respect to the type of hydrogen replaced is:

$$
\text{Tertiary } (3^\circ) \text{ hydrogen} > \text{Secondary } (2^\circ) \text{ hydrogen} > \text{Primary } (1^\circ) \text{ hydrogen}
$$

Similarly, the four halogens differ dramatically in how vigorously they react with alkanes:

$$
\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2
$$

Fluorine ($\text{F}_2$) is the most reactive, whereas iodine ($\text{I}_2$) is the least reactive.

### Reversibility of Iodination

Direct iodination of an alkane is so sluggish and thermodynamically unfavourable that the reaction is **reversible**: the byproduct $\text{HI}$ is a strong reducing agent and reduces the newly formed alkyl iodide ($\text{R}-\text{I}$) back to the alkane ($\text{R}-\text{H}$).

$$
\text{R}-\text{H} + \text{I}_2 \rightleftharpoons \text{R}-\text{I} + \text{HI}
$$

To drive the equilibrium forward and obtain $\text{R}-\text{I}$, iodination is carried out in the presence of an **oxidising agent** such as iodic acid ($\text{HIO}_3$) or nitric acid ($\text{HNO}_3$). These oxidising agents convert $\text{HI}$ back into $\text{I}_2$, removing $\text{HI}$ from the equilibrium mixture.

---

## 2. Electrophilic Addition of Hydrogen Halides to Alkenes

Alkenes contain an electron-rich $\pi$ bond that acts as a nucleophile toward hydrogen halides ($\text{HCl}$, $\text{HBr}$, or $\text{HI}$). This provides a clean way to prepare alkyl chlorides, bromides, and iodides.

![Electrophilic addition of HX to an alkene](assets/alkene-hx-addition.webp)
*Figure: Electrophilic addition of a hydrogen halide (HX) across a carbon-carbon double bond to form a haloalkane.*

### Markovnikov's Rule and Carbocation Stability

In an electrophilic addition of $\text{H}-\text{X}$ to an unsymmetrical alkene, the electrophile ($\text{H}^+$) adds first to the double-bond carbon that leads to the **more stable carbocation intermediate**. In the second step, the halide ion ($\text{X}^-$) attacks that carbocation to give the major alkyl halide product.

For example, when propene reacts with $\text{HX}$:

1. **Step 1 (Protonation):** $\text{H}^+$ adds to the terminal $\text{CH}_2$ carbon to form a $2^\circ$ carbocation rather than adding to the middle $\text{CH}$ carbon (which would give a less stable $1^\circ$ carbocation).
2. **Step 2 (Nucleophilic Attack):** $\text{X}^-$ attacks the $2^\circ$ carbocation to yield the $2$-haloalkane as the major product.

$$
\text{CH}_3-\text{CH}=\text{CH}_2 \xrightarrow{\text{H}^+} \text{CH}_3-\overset{+}{\text{C}}\text{H}-\text{CH}_3 \xrightarrow{\text{X}^-} \text{CH}_3-\text{CH}(\text{X})-\text{CH}_3
$$

Note that if $\text{HBr}$ is added to an unsymmetrical alkene in the presence of peroxides ($\text{H}_2\text{O}_2$ or benzoyl peroxide), the reaction switches to a free radical mechanism and gives the anti-Markovnikov product ($\text{CH}_3-\text{CH}_2-\text{CH}_2\text{Br}$).

### Carbocation Rearrangement ($\text{H}^-$ and $\text{CH}_3^-$ Shifts)

Because the reaction proceeds through a discrete carbocation intermediate, **carbocation rearrangement** can take place before the halide ion attacks. Whenever a $1,2$-hydride shift ($\text{H}^-$ shift) or a $1,2$-methyl shift ($\text{CH}_3^-$ shift) converts a less stable carbocation (such as $2^\circ$) into a more stable carbocation (such as $3^\circ$), the rearranged carbocation forms and captures $\text{X}^-$ to give the major product.

---

## 3. Preparation from Alcohols

Alcohols ($\text{R}-\text{OH}$) are widely available and serve as the most common laboratory starting materials for preparing mono haloalkanes. Replacing the $-\text{OH}$ group with $-\text{X}$ can be done using hydrogen halides, phosphorus halides, or thionyl chloride.

### Method A: Reaction with Hydrogen Halides ($\text{H}-\text{X}$)

An alcohol reacts with $\text{HX}$ via protonation of the $-\text{OH}$ group to form an unstable oxonium ion ($\text{R}-\text{CH}_2-\overset{+}{\text{O}}\text{H}_2$), which loses $\text{H}_2\text{O}$ to generate a carbocation intermediate, followed by attack of $\text{X}^-$:

$$
\text{R}-\text{OH} \xrightarrow{\text{H}^+} \text{R}-\overset{+}{\text{O}}\text{H}_2 \xrightarrow{-\text{H}_2\text{O}} \text{R}^+ \xrightarrow{\text{X}^-} \text{R}-\text{X}
$$

Because a carbocation intermediate is formed, **rearrangement ($\text{H}^-$ shifting or $\text{CH}_3^-$ shifting) can take place**.

- **Reactivity order of alcohols:** Since reactivity is proportional to the stability of the intermediate carbocation, the order is:

$$
3^\circ \text{ alcohol} > 2^\circ \text{ alcohol} > 1^\circ \text{ alcohol}
$$

- **Reactivity order of $\text{H}-\text{X}$:**

$$
\text{HI} > \text{HBr} > \text{HCl}
$$

- **Special behaviour of $\text{HI}$:** $\text{HI}$ is so reactive that it reacts readily with $1^\circ$, $2^\circ$, and $3^\circ$ alcohols. However, if $\text{HI}$ is present in excess, it reduces the formed alkyl iodide ($\text{R}-\text{I}$) into an alkane:

$$
\text{R}-\text{OH} + \text{HI} \longrightarrow \text{R}-\text{I} \xrightarrow{\text{HI}} \text{R}-\text{H} + \text{I}_2
$$

Because the final product in excess $\text{HI}$ is the alkane ($\text{R}-\text{H}$) rather than $\text{R}-\text{I}$, alkyl iodides are better prepared by halogen exchange (Finkelstein reaction).

#### Lucas Reagent ($\text{HCl} + \text{ZnCl}_2$) and the Lucas Test

Since $\text{HCl}$ and $1^\circ$ alcohols are less reactive, ethanol does not react with $\text{HCl}$ alone under normal conditions. Adding anhydrous $\text{ZnCl}_2$ (or a small amount of $\text{H}_2\text{SO}_4$) is necessary to drive the reaction:

$$
\text{CH}_3-\text{CH}_2-\text{OH} + \text{HCl} \xrightarrow{\text{ZnCl}_2} \text{CH}_3-\text{CH}_2-\text{Cl} + \text{H}_2\text{O}
$$

Anhydrous $\text{ZnCl}_2$ serves two roles:
1. It acts as a **dehydrating agent**, absorbing $\text{H}_2\text{O}$ formed in the reaction to give a good yield of the alkyl halide.
2. It **generates $\text{H}^+$** from $\text{HCl}$:

$$
\text{HCl} + \text{ZnCl}_2 \longrightarrow \text{ZnCl}_3^- + \text{H}^+
$$

The mixture of concentrated $\text{HCl}$ and anhydrous $\text{ZnCl}_2$ is called **Lucas reagent**. When alcohols react with Lucas reagent, the insoluble alkyl chloride separates out and causes **turbidity** (cloudiness). The time taken for turbidity to appear distinguishes $1^\circ$, $2^\circ$, and $3^\circ$ alcohols:

| Alcohol Class | Intermediate Stability | Time to Give Turbidity |
| :--- | :--- | :--- |
| $3^\circ$ alcohol | Most stable ($3^\circ$ carbocation) | In $1\text{ min}$ |
| $2^\circ$ alcohol | Moderately stable ($2^\circ$ carbocation) | In $5\text{ min}$ |
| $1^\circ$ alcohol | Least stable ($1^\circ$ carbocation) | In $30\text{ min}$ |

### Method B: Action of Phosphorus Halides ($\text{PX}_5$, $\text{PX}_3$)

Alcohols react smoothly with phosphorus pentachloride ($\text{PCl}_5$) or phosphorus trihalides ($\text{PCl}_3$, $\text{PBr}_3$, $\text{PI}_3$) to form haloalkanes:

$$
\text{R}-\text{OH} + \text{PCl}_5 \longrightarrow \text{R}-\text{Cl} + \text{POCl}_3 + \text{HCl}
$$

$$
3\text{R}-\text{OH} + \text{PCl}_3 \longrightarrow 3\text{R}-\text{Cl} + \text{H}_3\text{PO}_3
$$

$$
3\text{R}-\text{OH} + \text{PBr}_3 \longrightarrow 3\text{R}-\text{Br} + \text{H}_3\text{PO}_3
$$

$$
3\text{R}-\text{OH} + \text{PI}_3 \longrightarrow 3\text{R}-\text{I} + \text{H}_3\text{PO}_3
$$

Because $\text{PBr}_3$ and $\text{PI}_3$ are less stable, they are generated **in situ** by treating red phosphorus with the halogen: a $(\text{P} + \text{Br}_2)$ mixture is used for alkyl bromides, and a $(\text{P} + \text{I}_2)$ mixture is used for alkyl iodides.

**Major Synthetic Advantage:** Unlike the reaction with $\text{HX}$, the reaction of alcohols with phosphorus halides **does not involve a carbocation intermediate**, so it is **free from carbocation rearrangement**.

### Method C: Action of Thionyl Chloride ($\text{SOCl}_2$)

Thionyl chloride ($\text{SOCl}_2$) is often the **best reagent** for converting an alcohol into an alkyl chloride because both byproducts $\text{SO}_2$ and $\text{HCl}$ are gases that escape from the reaction mixture, preventing any reverse reaction and leaving behind a pure product.

![Reaction of an alcohol with thionyl chloride](assets/alcohol-socl2-reaction.webp)
*Figure: Conversion of an alcohol to an alkyl chloride using thionyl chloride (SOCl2), releasing gaseous SO2 and HCl.*

- **With Pyridine (and heat):**

$$
\text{R}-\text{OH} + \text{Cl}-\text{S}(=\text{O})-\text{Cl} \xrightarrow{\text{Pyridine, Heat}} \text{R}-\text{Cl} + \text{SO}_2\uparrow + \text{HCl}\uparrow
$$

- **Without Pyridine ($\text{S}_\text{N}\text{i}$ Mechanism):**

$$
\text{R}-\text{OH} + \text{SOCl}_2 \longrightarrow \text{R}-\text{Cl} + \text{SO}_2 + \text{HCl}
$$

In the absence of pyridine, the reaction proceeds by an **$\text{S}_\text{N}\text{i}$ mechanism** (internal nucleophilic substitution, where $\text{i}$ stands for internal). An internal nucleophile from the chlorosulfite intermediate attacks the carbon from the **same side** as the leaving group, resulting in **retention of configuration**.

---

## 4. Halogen Exchange Reactions

Direct methods from alkanes or alcohols struggle to produce pure alkyl iodides (due to reversibility or reduction by $\text{HI}$) and alkyl fluorides (due to the extreme reactivity of $\text{F}_2$). Halogen exchange reactions solve both problems by swapping an existing $\text{Cl}$ or $\text{Br}$ atom for $\text{I}$ or $\text{F}$.

### Finkelstein Reaction (Preparing Alkyl Iodides)

In the Finkelstein reaction, an alkyl chloride ($\text{R}-\text{Cl}$) or alkyl bromide ($\text{R}-\text{Br}$) is treated with sodium iodide ($\text{NaI}$) in dry **acetone**:

![Mechanism of the Finkelstein halogen exchange reaction](assets/finkelstein-sn2-mechanism.webp)
*Figure: SN2 mechanism of the Finkelstein reaction showing iodide displacing a halide in acetone.*

$$
\text{R}-\text{Br} + \text{NaI} \xrightarrow{\text{Acetone}} \text{R}-\text{I} + \text{NaBr}\downarrow
$$

$$
\text{Ph}-\text{CH}_2-\text{Br} + \text{NaI} \xrightarrow{\text{Acetone}} \text{Ph}-\text{CH}_2-\text{I} + \text{NaBr}\downarrow
$$

- **Acetone Solubility Principle:** Acetone is chosen as the solvent because $\text{NaI}$ is **soluble** in acetone, whereas $\text{NaCl}$ and $\text{NaBr}$ are **insoluble** and precipitate out of solution. By Le Chatelier's principle, precipitation of $\text{NaCl}$ or $\text{NaBr}$ eliminates any possibility of the reverse reaction.
- **Mechanism and Substrate Scope:** The Finkelstein reaction proceeds by an **$\text{S}_\text{N}2$ mechanism** (one-step backside attack with inversion of configuration). Because $\text{S}_\text{N}2$ reactions are sensitive to steric hindrance, **only $1^\circ$ and $2^\circ$ $\text{R}-\text{X}$** substrates are used.

### Swarts Reaction (Preparing Alkyl Fluorides)

The synthesis of alkyl fluorides is best accomplished by heating an alkyl chloride or bromide (or iodide) in the presence of a metallic fluoride such as $\text{AgF}$, $\text{Hg}_2\text{F}_2$, $\text{CoF}_2$, or $\text{SbF}_3$:

$$
\text{CH}_3-\text{X} + \text{AgF} \longrightarrow \text{CH}_3-\text{F} + \text{AgX} \qquad (\text{X} = \text{Br}, \text{Cl}, \text{I})
$$

In a polar aprotic solvent, $\text{F}^-$ acts as a good nucleophile, and the reaction proceeds via an **$\text{S}_\text{N}2$ mechanism**.

---

## Progressive Worked Examples

### Example 1: Predicting Products of Alcohol Reactions (Easy)
**Idea / Strategy:** Identify whether the reagent forms a carbocation intermediate ($\text{HX}$) or avoids it ($\text{PX}_3$, $\text{SOCl}_2$).

Write the products when $1$-butanol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH}$) reacts with:
1. $\text{PCl}_5$
2. Red $\text{P} + \text{Br}_2$
3. $\text{SOCl}_2$ in pyridine

**Step 1:** With $\text{PCl}_5$, the $-\text{OH}$ group is replaced by $-\text{Cl}$ without rearrangement, forming $\text{POCl}_3$ and $\text{HCl}$ as byproducts:

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH} + \text{PCl}_5 \longrightarrow \text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{Cl} + \text{POCl}_3 + \text{HCl}
$$

**Step 2:** Red $\text{P} + \text{Br}_2$ generates $\text{PBr}_3$ in situ, converting $3$ moles of alcohol into $3$ moles of $1$-bromobutane and $\text{H}_3\text{PO}_3$:

$$
3\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH} + \text{PBr}_3 \longrightarrow 3\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{Br} + \text{H}_3\text{PO}_3
$$

**Step 3:** With $\text{SOCl}_2$ and pyridine, $1$-chlorobutane forms cleanly as gaseous $\text{SO}_2$ and $\text{HCl}$ escape:

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH} + \text{SOCl}_2 \xrightarrow{\text{Pyridine, Heat}} \text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{Cl} + \text{SO}_2\uparrow + \text{HCl}\uparrow
$$

---

### Example 2: Carbocation Rearrangement in Alkene Hydrohalogenation (Medium)
**Idea / Strategy:** Protonate the alkene to form the more stable initial carbocation, then check whether an adjacent $\text{H}^-$ or $\text{CH}_3^-$ shift can produce an even more stable carbocation before $\text{Cl}^-$ attacks.

Predict the major product when $3$-methylbut-$1$-ene reacts with $\text{HCl}$.

**Step 1:** Protonation of $\text{CH}_3-\text{CH}(\text{CH}_3)-\text{CH}=\text{CH}_2$ at the terminal $\text{CH}_2$ gives a $2^\circ$ carbocation:

$$
\text{CH}_3-\text{CH}(\text{CH}_3)-\overset{+}{\text{C}}\text{H}-\text{CH}_3 \qquad (2^\circ \text{ carbocation})
$$

**Step 2:** The adjacent carbon ($\text{C}3$) carries a hydrogen atom. A $1,2$-hydride ($\text{H}^-$) shift moves $\text{H}^-$ from $\text{C}3$ to $\text{C}2$, forming a much more stable $3^\circ$ carbocation:

$$
\text{CH}_3-\overset{+}{\text{C}}(\text{CH}_3)-\text{CH}_2-\text{CH}_3 \qquad (3^\circ \text{ carbocation})
$$

**Step 3:** $\text{Cl}^-$ attacks the $3^\circ$ carbocation to yield **$2$-chloro-$2$-methylbutane** as the major product:

$$
\text{CH}_3-\text{C}(\text{Cl})(\text{CH}_3)-\text{CH}_2-\text{CH}_3
$$

---

### Example 3: Choosing the Right Reagent to Avoid Rearrangement (Medium-Hard)
**Idea / Strategy:** Compare Lucas reagent ($\text{HCl} + \text{ZnCl}_2$, carbocation pathway) with $\text{PCl}_3$ or $\text{SOCl}_2$ (no carbocation rearrangement).

Starting from $3,3$-dimethylbutan-$2$-ol, $\text{CH}_3-\text{C}(\text{CH}_3)_2-\text{CH}(\text{OH})-\text{CH}_3$, compare the major organic products obtained using:
1. $\text{HCl} + \text{ZnCl}_2$
2. $\text{PCl}_3$

**Step 1 ($\text{HCl} + \text{ZnCl}_2$):** Protonation and loss of $\text{H}_2\text{O}$ give a $2^\circ$ carbocation:

$$
\text{CH}_3-\text{C}(\text{CH}_3)_2-\overset{+}{\text{C}}\text{H}-\text{CH}_3
$$

Because $\text{C}3$ has no hydrogen, a $1,2$-methyl ($\text{CH}_3^-$) shift occurs to form a $3^\circ$ carbocation, which captures $\text{Cl}^-$ to give **$2$-chloro-$2,3$-dimethylbutane**:

$$
\text{CH}_3-\text{C}(\text{Cl})(\text{CH}_3)-\text{CH}(\text{CH}_3)_2
$$

**Step 2 ($\text{PCl}_3$):** No carbocation intermediate is formed, so no $\text{CH}_3^-$ shift occurs. The $-\text{OH}$ group is replaced directly at $\text{C}2$ to give **$2$-chloro-$3,3$-dimethylbutane** along with $\text{H}_3\text{PO}_3$.

---

### Example 4: Stereochemistry and Two-Step Synthesis via Halogen Exchange (Hard)
**Idea / Strategy:** Track configuration at a chiral centre through $\text{SOCl}_2$ without pyridine ($\text{S}_\text{N}\text{i}$, retention) followed by Finkelstein reaction ($\text{S}_\text{N}2$, inversion).

An optically active $2^\circ$ alcohol, $(R)$-octan-$2$-ol, is treated with $\text{SOCl}_2$ (without pyridine) to give compound $\mathbf{A}$. Compound $\mathbf{A}$ is then heated with $\text{NaI}$ in acetone to give compound $\mathbf{B}$. Determine the stereochemical outcome (retention vs inversion) at each step.

**Step 1 (Alcohol $\rightarrow \mathbf{A}$):** Treating $(R)$-octan-$2$-ol with $\text{SOCl}_2$ without pyridine follows the $\text{S}_\text{N}\text{i}$ mechanism. The internal chloride nucleophile attacks from the same side as the leaving group, giving **retention of configuration** in $2$-chlorooctane ($\mathbf{A}$).

**Step 2 ($\mathbf{A} \rightarrow \mathbf{B}$):** Treating $2$-chlorooctane ($\mathbf{A}$, a $2^\circ$ alkyl chloride) with $\text{NaI}$ in acetone triggers the Finkelstein reaction. $\text{NaCl}$ precipitates out of acetone, driving the reaction forward, and $\text{I}^-$ attacks via an $\text{S}_\text{N}2$ mechanism from the opposite side, causing **inversion of configuration** to give $2$-iodooctane ($\mathbf{B}$).

Overall, $\mathbf{B}$ has the **inverted** configuration relative to the starting $(R)$-octan-$2$-ol.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Alkane halogenation | $\text{R}-\text{H} + \text{X}_2 \xrightarrow{h\nu} \text{R}-\text{X} + \text{HX}$ | $\text{H}$ reactivity: $3^\circ > 2^\circ > 1^\circ$; $\text{X}_2$: $\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$ |
| Iodination oxidants | $\text{HIO}_3 \text{ or } \text{HNO}_3$ | Oxidises $\text{HI}$ back to $\text{I}_2$ to prevent reverse reaction |
| Lucas reagent | $\text{HCl} + \text{ZnCl}_2 \rightarrow \text{ZnCl}_3^- + \text{H}^+$ | Turbidity times: $3^\circ$ in $1\text{ min}$, $2^\circ$ in $5\text{ min}$, $1^\circ$ in $30\text{ min}$ |
| Alcohol $+\ \text{PCl}_5$ | $\text{R}-\text{OH} + \text{PCl}_5 \rightarrow \text{R}-\text{Cl} + \text{POCl}_3 + \text{HCl}$ | No carbocation intermediate; no rearrangement |
| Alcohol $+\ \text{PX}_3$ | $3\text{R}-\text{OH} + \text{PX}_3 \rightarrow 3\text{R}-\text{X} + \text{H}_3\text{PO}_3$ | $\text{P}+\text{Br}_2$ or $\text{P}+\text{I}_2$ used in situ; no rearrangement |
| Alcohol $+\ \text{SOCl}_2$ | $\text{R}-\text{OH} + \text{SOCl}_2 \rightarrow \text{R}-\text{Cl} + \text{SO}_2\uparrow + \text{HCl}\uparrow$ | Without pyridine: $\text{S}_\text{N}\text{i}$ retention; gases escape |
| Finkelstein reaction | $\text{R}-\text{Cl/Br} + \text{NaI} \xrightarrow{\text{Acetone}} \text{R}-\text{I} + \text{NaCl/NaBr}\downarrow$ | $\text{S}_\text{N}2$ ($1^\circ, 2^\circ$ $\text{RX}$); $\text{NaCl}/\text{NaBr}$ insoluble in acetone |
| Swarts reaction | $\text{CH}_3-\text{X} + \text{AgF} \rightarrow \text{CH}_3-\text{F} + \text{AgX}$ | $\text{S}_\text{N}2$ in polar aprotic solvent; uses $\text{AgF}, \text{Hg}_2\text{F}_2, \text{CoF}_2, \text{SbF}_3$ |

---

## Common Mistakes and JEE Traps

- **Wrong:** Treating $1$-butanol with excess $\text{HI}$ gives a high yield of $1$-iodobutane.
  **Right:** Excess $\text{HI}$ reduces the formed $\text{R}-\text{I}$ to the alkane ($\text{R}-\text{H} + \text{I}_2$). Use the Finkelstein reaction ($\text{NaI}/\text{acetone}$ on $\text{R}-\text{Cl}$ or $\text{R}-\text{Br}$) to prepare pure alkyl iodides.

- **Wrong:** Using a $3^\circ$ alkyl bromide in the Finkelstein reaction with $\text{NaI}$ in acetone.
  **Right:** The Finkelstein reaction proceeds by an $\text{S}_\text{N}2$ mechanism, so only $1^\circ$ and $2^\circ$ alkyl halides are used.

- **Wrong:** Expecting carbocation rearrangement when an alcohol reacts with $\text{PCl}_3$, $\text{PCl}_5$, or $\text{P} + \text{Br}_2$.
  **Right:** Phosphorus halides do not form a carbocation intermediate, so they give unrearranged products. Only $\text{HX}$ (and Lucas reagent) reactions with alcohols form carbocations that can rearrange via $\text{H}^-$ or $\text{CH}_3^-$ shifts.

- **Wrong:** Assuming $\text{SOCl}_2$ without pyridine gives inversion of configuration.
  **Right:** $\text{SOCl}_2$ without pyridine proceeds via the $\text{S}_\text{N}\text{i}$ (internal nucleophilic substitution) mechanism, which gives **retention** of configuration.

---

## Quick Check (Try It Yourself)

1. Why is an oxidising agent such as $\text{HIO}_3$ or $\text{HNO}_3$ added during the direct iodination of alkanes with $\text{I}_2$?

<details>
<summary>Show Answer & Explanation</summary>

Direct iodination ($\text{R}-\text{H} + \text{I}_2 \rightleftharpoons \text{R}-\text{I} + \text{HI}$) is reversible because $\text{HI}$ reduces $\text{R}-\text{I}$ back to $\text{R}-\text{H}$. Oxidising agents like $\text{HIO}_3$ or $\text{HNO}_3$ oxidise $\text{HI}$ back into $\text{I}_2$, preventing the reverse reaction and driving the equilibrium toward $\text{R}-\text{I}$.

</details>

2. Three unlabelled bottles contain propan-$1$-ol, propan-$2$-ol, and $2$-methylpropan-$2$-ol. If Lucas reagent ($\text{HCl} + \text{ZnCl}_2$) is added to each bottle, in what order of time will turbidity appear?

<details>
<summary>Show Answer & Explanation</summary>

$2$-Methylpropan-$2$-ol ($3^\circ$ alcohol) gives turbidity fastest, in $1\text{ min}$. Propan-$2$-ol ($2^\circ$ alcohol) gives turbidity in $5\text{ min}$. Propan-$1$-ol ($1^\circ$ alcohol) takes the longest, giving turbidity in $30\text{ min}$. This follows the stability of the intermediate carbocation ($3^\circ > 2^\circ > 1^\circ$).

</details>

3. Explain why acetone is specifically used as the solvent in the Finkelstein reaction ($\text{R}-\text{Br} + \text{NaI} \rightarrow \text{R}-\text{I} + \text{NaBr}$).

<details>
<summary>Show Answer & Explanation</summary>

$\text{NaI}$ is soluble in acetone, whereas the byproduct $\text{NaBr}$ (or $\text{NaCl}$) is insoluble in acetone and precipitates out. This precipitation removes $\text{Br}^-$ (or $\text{Cl}^-$) from the solution and eliminates any possibility of the reverse reaction.

</details>

