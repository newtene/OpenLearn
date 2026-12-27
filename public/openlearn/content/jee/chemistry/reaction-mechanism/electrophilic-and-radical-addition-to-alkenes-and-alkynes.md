## Introduction

Why do plastics, pharmaceuticals, and synthetic solvents start from simple hydrocarbons like ethene and ethyne? The secret lies in the $\pi$-bond. Unlike the tight, buried $\sigma$-bonds that hold a molecule's carbon skeleton together, the electrons in a $\pi$-bond sit in exposed clouds above and below the molecular plane. They are loosely held and ready to react, turning alkenes, alkynes, and alkadienes into electron-rich targets for electron-seeking reagents.

Think of a $\pi$-bond like an unlocked display case in a busy shop: a single $\sigma$-bond is the bolted frame of the building, while the $\pi$-electrons are an accessible outer layer that can easily be traded for two sturdy new $\sigma$-bonds. When an electron-poor visitor (an electrophile) approaches, the $\pi$-electrons reach out, form a new bond, and trigger a two-step addition that converts an unsaturated hydrocarbon into a saturated haloalkane or dihalide.

Before diving in, make sure you are comfortable with:
- Basic hybridization ($sp^3$, $sp^2$, $sp$) and the difference between $\sigma$- and $\pi$-bonds
- Carbocation stability ($3^\circ > 2^\circ > 1^\circ > \text{CH}_3^+$) and inductive ($+I$, $-I$) / mesomeric ($+M$, $-M$) electronic effects
- Basic stereochemical terms: enantiomers, racemic mixtures, and *meso* compounds

---

## General Electrophilic Addition Mechanism

Alkenes, alkynes, and alkadienes are electron-rich species because of their loosely bound $\pi$-electrons. Consequently, they behave as nucleophiles ($\text{Nu}^-$) and show a strong affinity for electrophiles ($\text{E}^+$), initiating **electrophilic addition reactions**.

![General two-step electrophilic addition mechanism to an alkene](assets/electrophilic-addition-mechanism.webp)
*Figure: Two-step electrophilic addition: slow attack of the electrophile to form a carbocation intermediate, followed by fast nucleophilic capture.*

From an energy standpoint, these reactions are favorable because one weak $\pi$-bond (bond energy $\approx 251\text{ kJ mol}^{-1}$) is broken and two strong $\sigma$-bonds ($2 \times 347 = 694\text{ kJ mol}^{-1}$) are formed. The overall reaction releases roughly:

$$
\Delta E_{\text{released}} \approx 694 - 251 = 443\text{ kJ mol}^{-1}
$$

The general reaction converts a double bond into a saturated addition product:

$$
\text{R}-\text{CH}=\text{CH}_2 + \text{E}^+ + \text{Nu}^- \longrightarrow \text{R}-\text{CH}(\text{Nu})-\text{CH}_2(\text{E})
$$

### Two-Step Mechanism and Stereochemical Pathways

Every electrophilic addition proceeds through two distinct steps:

```mermaid
flowchart TD
    A["Alkene (Nucleophile) + Electrophile E+"] -->|"Step 1 (RDS)"| B{"Intermediate Type?"}
    B -->|"Pathway II: Acyclic Carbocation"| C["Planar Carbocation"]
    B -->|"Pathway I: Cyclic Bridged Carbocation"| D["Bridged Halonium / Cyclic Ion"]
    C -->|"Step 2 (Fast): Nu- attacks either face"| E["Addition Product (Stereochemistry NOT important)"]
    D -->|"Step 2 (Fast): Nu- attacks back side"| F["Anti-Addition Product (Stereochemistry IMPORTANT)"]
```

- **Step 1 (Rate-Determining Step, RDS):** The $\pi$-electrons of the alkene attack the electrophile $\text{E}^+$. Depending on the electrophile, this forms either an **acyclic carbocation** (Pathway II) or a **cyclic bridged carbocation** (Pathway I).
- **Step 2 (Fast Step):** The nucleophile $\text{Nu}^-$ attacks the positively charged intermediate to yield the addition product.
- **Stereochemistry considerations:** When the intermediate is an acyclic carbocation (Pathway II), the positively charged carbon is planar, so $\text{Nu}^-$ can attack from either face and stereochemistry is **not** fixed. When the intermediate is a cyclic bridged ion (Pathway I), the bridge blocks one face of the $\text{C}-\text{C}$ bond, forcing $\text{Nu}^-$ to attack from the opposite (back) side resulting in strict **anti addition**.

---

## Reactivity of Alkenes

Because Step 1 (formation of the carbocation intermediate) is the rate-determining step, the reaction speed depends directly on how easily the alkene donates $\pi$-electrons and how stable the resulting carbocation is:

$$
\text{Rate of electrophilic addition} \propto \text{Stability of carbocation intermediate}
$$

Electronic effects at the $\text{C}=\text{C}$ double bond control this stability:
1. **Electron-releasing groups ($+M$, $+I$)** attached to $\text{C}=\text{C}$ push electron density into the $\pi$-bond, increasing the alkene's nucleophilicity and stabilizing the positive charge of the intermediate carbocation.
2. **Electron-withdrawing groups (EWG)** pull electron density away, destabilizing the carbocation and slowing the reaction.

This gives the general reactivity trend:

$$
\text{ERG}-\text{CH}=\text{CH}_2 > \text{CH}_2=\text{CH}_2 > \text{EWG}-\text{CH}=\text{CH}_2
$$

### Reactivity Order Across Substituted Alkenes

As more alkyl groups ($\text{R}$, which are $+I$ and hyperconjugating electron-releasing groups) replace hydrogen atoms on $\text{C}=\text{C}$, the alkene becomes more reactive toward electrophilic addition. Notice also that between geometric isomers, the *cis*-alkene is more reactive than the *trans*-alkene:

| Rank | Alkene Class | Structure | Relative Reactivity |
| :--- | :--- | :--- | :--- |
| 1 | Tetra-substituted | $\text{R}_2\text{C}=\text{CR}_2$ | Highest |
| 2 | Tri-substituted | $\text{R}_2\text{C}=\text{CHR}$ | Very high |
| 3 | *gem*-Disubstituted | $\text{R}_2\text{C}=\text{CH}_2$ | High |
| 4 | *cis*-Disubstituted | *cis*-$\text{RCH}=\text{CHR}$ | Moderate-high |
| 5 | *trans*-Disubstituted | *trans*-$\text{RCH}=\text{CHR}$ | Moderate |
| 6 | Mono-substituted | $\text{RCH}=\text{CH}_2$ | Low |
| 7 | Unsubstituted (ethene) | $\text{CH}_2=\text{CH}_2$ | Lowest |

---

## Markovnikov's Rule of Addition

When an unsymmetrical reagent ($\text{E}^+-\text{Nu}^-$) adds to an unsymmetrical alkene or alkyne, two regioisomers are possible in principle. **Markovnikov's rule** explains which one dominates:

![Diagram comparing carbocation pathways in Markovnikov addition](assets/markovnikov-rule-diagram.webp)
*Figure: Markovnikov regioselectivity: electrophilic attack favors the pathway that forms the more stable carbocation intermediate.*

> In an electrophilic addition reaction to alkenes and alkynes, the electrophile ($\text{E}^+$) attacks in such a way that a **more stable carbocation intermediate** is formed, on which the nucleophile ($\text{Nu}^-$) attacks in the next step.

For example, when $\text{H}^+$ adds to propene ($\text{CH}_3-\text{CH}=\text{CH}_2$), protonation at the terminal $\text{CH}_2$ carbon produces the more stable $2^\circ$ carbocation ($\text{CH}_3-\overset{+}{\text{C}}\text{H}-\text{CH}_3$) rather than the less stable $1^\circ$ carbocation ($\text{CH}_3-\text{CH}_2-\overset{+}{\text{C}}\text{H}_2$). Subsequent attack by $\text{Nu}^-$ places the nucleophile on the more substituted carbon.

---

## Halogenation of Alkenes

Treating an alkene with a halogen ($\text{X}_2 = \text{Cl}_2$ or $\text{Br}_2$, but **not** $\text{F}_2$ or $\text{I}_2$) in an inert solvent such as $\text{CCl}_4$ yields a **vicinal dihalide**:

$$
\text{R}-\text{CH}=\text{CH}_2 + \text{Br}_2 \longrightarrow \text{R}-\text{CH}(\text{Br})-\text{CH}_2\text{Br}
$$

### Stereospecific Anti Addition via Cyclic Halonium Ion

Halogenation follows Pathway I (cyclic bridged intermediate) rather than forming an open carbocation:

![Bromination of an alkene via a cyclic bromonium ion intermediate](assets/alkene-bromine-addition.webp)
*Figure: Addition of bromine to an alkene proceeds through a cyclic bridged bromonium ion, followed by back-side nucleophilic attack to give anti addition.*

- **Step 1:** The $\pi$-bond attacks $\text{X}-\text{X}$, expelling $\text{X}^-$ and forming a three-membered **cyclic bridged halonium ion** ($\text{X}^+$).
- **Step 2:** The halide ion $\text{X}^-$ attacks one of the ring carbons from the **back side** (opposite the bridging halogen), opening the ring.

Key features of halogenation:
- **Anti addition** (the two $\text{X}$ atoms add to opposite faces of the double bond)
- **No rearrangement** (because the positive charge is bridged, not an open carbocation)
- **Markovnikov orientation** (when unsymmetrical, $\text{Nu}^-$ attacks the carbon better able to bear $\delta^+$)

Because the addition is strictly *anti*, halogenation is **stereospecific** the stereochemistry of the starting alkene dictates the stereochemistry of the product:

1. **Cyclopentene $+\text{Br}_2$:** Gives stereospecific **anti addition**, producing *trans*-1,2-dibromocyclopentane.
2. ***cis*-2-Butene $+\text{Br}_2 / \text{CCl}_4$:** Anti addition across the *cis* double bond produces an equal mixture of enantiomers, giving a **racemic mixture $(\pm)$-2,3-dibromobutane**.
3. ***trans*-2-Butene $+\text{Br}_2 / \text{CCl}_4$:** Anti addition across the *trans* double bond places the substituents symmetrically, giving optically inactive ***meso*-2,3-dibromobutane**.

---

## Addition of HOX (Halohydrin Formation)

When an alkene reacts with hypohalous acid ($\text{HOX}$), generated either from $\text{X}_2 + \text{H}_2\text{O} \rightarrow \text{HOX} + \text{HX}$ or using $\text{HOX}, \text{H}^+$, the product is a **halohydrin** (containing both $-\text{OH}$ and $-\text{X}$ on adjacent carbons):

$$
\text{R}-\text{CH}=\text{CH}_2 + \text{HOX} \longrightarrow \text{R}-\text{CH}(\text{OH})-\text{CH}_2\text{X}
$$

- **Electrophile:** $\text{X}^+$ (forming a **cyclic bridged halonium ion** intermediate)
- **Nucleophile:** $\text{H}_2\text{O}$ / $-\text{OH}$
- **Mechanism remarks:** Strictly **anti addition**, **no rearrangement**, **bridged carbocation**, and **Markovnikov's addition** ($-\text{OH}$ attaches to the more substituted carbon, while $-\text{X}$ attaches to the less substituted carbon).

---

## Addition of HX to Alkenes

Alkenes react with hydrogen halides ($\text{HX} = \text{HCl}, \text{HBr}, \text{HI}$) to form alkyl halides:

$$
\text{CH}_3-\text{CH}=\text{CH}_2 + \text{HX} \longrightarrow \text{CH}_3-\overset{+}{\text{C}}\text{H}-\text{CH}_3 + \text{X}^- \longrightarrow \text{CH}_3-\text{CH}(\text{X})-\text{CH}_3
$$

- **Electrophile:** $\text{H}^+$
- **Intermediate:** Open (**acyclic**) carbocation
- **Mechanism remarks:** Follows **Markovnikov's rule**, and because a true carbocation intermediate is formed, **carbocation rearrangement may take place** (such as hydride or methyl shifts) to reach a more stable carbocation before $\text{X}^-$ attacks.

---

## Anti-Markovnikov Free-Radical Addition of HBr (Peroxide Effect)

If $\text{HBr}$ is added to an unsymmetrical alkene in the presence of **peroxides** ($\text{H}_2\text{O}_2$ or benzoyl peroxide), the regioselectivity flips completely to give the **anti-Markovnikov** product:

$$
\text{CH}_3-\text{CH}=\text{CH}_2 + \text{HBr} \xrightarrow{\text{Peroxide}} \text{CH}_3-\dot{\text{C}}\text{H}-\text{CH}_2\text{Br} \xrightarrow{\text{HBr}} \text{CH}_3-\text{CH}_2-\text{CH}_2\text{Br} + \text{Br}^\bullet
$$

Why does this reversal happen? Instead of an ionic electrophilic addition initiated by $\text{H}^+$, the peroxide initiates a **free-radical mechanism**. In the addition step, $\text{Br}^\bullet$ attacks the terminal $\text{CH}_2$ carbon so that the unpaired electron sits on the internal carbon, forming the more stable **$2^\circ$ radical intermediate** ($\text{CH}_3-\dot{\text{C}}\text{H}-\text{CH}_2\text{Br}$). This radical then abstracts $\text{H}^\bullet$ from $\text{HBr}$, regenerating $\text{Br}^\bullet$ to continue the chain.

---

## Electrophilic Addition to Alkynes

Alkynes contain a carbon-carbon triple bond with **two $\pi$-bonds** ($\text{C}\equiv\text{C}$), making them electron-rich just like alkenes. The bond energy of an alkyne triple bond is about **$226\text{ kJ}$ ($54\text{ kcal}$)** higher than that of an alkene double bond. Because $\sigma$-bonds are stronger than $\pi$-bonds, addition across a triple bond is usually exothermic.

With two $\pi$-bonds available, up to **two molecules** of a reagent can add across the triple bond (**double addition**), though controlled conditions (such as $1\text{ eq.}$ of reagent) can stop the reaction after a single addition:

$$
-\text{C}\equiv\text{C}- \xrightarrow{\text{E}^+/\text{Nu}^-} -\text{C}(\text{Nu})=\text{C}(\text{E})- \xrightarrow{\text{E}^+/\text{Nu}^-} -\text{C}(\text{Nu})_2-\text{C}(\text{E})_2-
$$

### Halogenation of Alkynes

Adding $\text{Br}_2$ ($1\text{ eq.}$) to an alkyne gives a ***trans*-dihalide**, and a second equivalent of $\text{Br}_2$ converts it into a **tetrahalide**:

$$
\text{R}-\text{C}\equiv\text{C}-\text{R} \xrightarrow{\text{Br}_2\text{ (1 eq.)}} \text{trans}-\text{R}(\text{Br})\text{C}=\text{C}(\text{Br})\text{R} \xrightarrow{\text{Br}_2\text{ (1 eq.)}} \text{R}-\text{CBr}_2-\text{CBr}_2-\text{R}
$$

The reaction proceeds via **anti addition in both steps**.

### Addition of HX to Alkynes

Adding $\text{HX}$ (such as $\text{HBr}$ in the dark) to a terminal alkyne ($\text{R}-\text{C}\equiv\text{C}-\text{H}$) follows **Markovnikov's addition in both steps**:

- **First addition:** Protonation ($\text{H}^+$) forms a **vinyl carbocation** intermediate ($\text{R}-\overset{+}{\text{C}}=\text{CH}_2$), which reacts with $\text{Br}^-$ to give a **vinyl halide** ($\text{R}-\text{C}(\text{Br})=\text{CH}_2$).
- **Second addition:** Protonation of the vinyl halide can form two possible carbocations: $\text{R}-\overset{+}{\text{C}}(\text{Br})-\text{CH}_3$ (more stable, because the lone pair on $\text{Br}$ stabilizes the positive charge) or $\text{R}-\text{CH}(\text{Br})-\overset{+}{\text{C}}\text{H}_2$ (less stable). Attack by $\text{Br}^-$ yields:
  - **Geminal (*gem*-) dihalide (major):** $\text{R}-\text{CBr}_2-\text{CH}_3$ (e.g., $1,1$-dibromoethane from ethyne, or $2,2$-dibromopropane from propyne)
  - **Vicinal (*vic*-) dihalide (minor):** $\text{R}-\text{CH}(\text{Br})-\text{CH}_2\text{Br}$

Thus, when two moles of $\text{HX}$ are added to a terminal alkyne, the reaction is **regioselective** and the final major product is always the ***gem*-dihalide**.

---

## Worked Examples

### Example 1: Predicting Stereochemistry in Bromination of 2-Butene

**Idea / Strategy:** Bromination ($\text{Br}_2 / \text{CCl}_4$) proceeds through a cyclic bromonium ion with strict **anti addition** and **no rearrangement**. Pair *cis* vs. *trans* alkene geometry with anti addition to determine whether the product is racemic or *meso*.

1. **Case A (*cis*-2-butene $+\text{Br}_2 / \text{CCl}_4$):**
   - Step 1 forms a cyclic bromonium ion on one face of *cis*-2-butene.
   - Step 2 opens the ring via back-side attack of $\text{Br}^-$ at either of the two equivalent ring carbons with equal probability.
   - Attack at one carbon gives $(2R,3R)$-2,3-dibromobutane; attack at the other gives $(2S,3S)$-2,3-dibromobutane.
   - Result: **Racemic $(\pm)$-2,3-dibromobutane** (optically inactive $50:50$ mixture of enantiomers).

2. **Case B (*trans*-2-butene $+\text{Br}_2 / \text{CCl}_4$):**
   - Step 1 forms a cyclic bromonium ion on *trans*-2-butene.
   - Step 2 opens the ring via back-side attack of $\text{Br}^-$. Because the methyl groups started *trans* to one another, anti addition places them into a symmetric configuration with an internal plane of symmetry.
   - Result: ***meso*-2,3-dibromobutane** (optically inactive single stereoisomer).

### Example 2: Comparing HBr Addition With and Without Peroxide

**Idea / Strategy:** Identify the mechanism first. Without peroxide, $\text{HBr}$ undergoes ionic electrophilic addition via the most stable carbocation (Markovnikov). With peroxide, $\text{HBr}$ undergoes free-radical addition via the most stable carbon radical (anti-Markovnikov).

1. **Propene $+\text{HBr}$ (no peroxide):**
   - Electrophile $\text{H}^+$ adds to $\text{CH}_2$ to form the $2^\circ$ carbocation $\text{CH}_3-\overset{+}{\text{C}}\text{H}-\text{CH}_3$.
   - Nucleophile $\text{Br}^-$ attacks C-2 to give **2-bromopropane** (Markovnikov product).

2. **Propene $+\text{HBr}$ ($\text{H}_2\text{O}_2$ or benzoyl peroxide):**
   - Radical $\text{Br}^\bullet$ adds to $\text{CH}_2$ to form the $2^\circ$ radical $\text{CH}_3-\dot{\text{C}}\text{H}-\text{CH}_2\text{Br}$.
   - Hydrogen abstraction from $\text{HBr}$ gives **1-bromopropane** (anti-Markovnikov product).

### Example 3: Double Addition of HBr to Propyne

**Idea / Strategy:** Alkynes have two $\pi$-bonds and add $2\text{ moles}$ of $\text{HX}$ sequentially via Markovnikov's rule in both steps, passing through a vinyl carbocation and then a halogen-stabilized carbocation to give a *gem*-dihalide.

1. **First equivalent of $\text{HBr}$:**
   

$$
\text{CH}_3-\text{C}\equiv\text{CH} + \text{HBr} \longrightarrow \text{CH}_3-\text{C}(\text{Br})=\text{CH}_2
$$

   Protonation at the terminal carbon forms the more stable $2^\circ$ vinyl carbocation $\text{CH}_3-\overset{+}{\text{C}}=\text{CH}_2$, yielding 2-bromopropene.

2. **Second equivalent of $\text{HBr}$:**
   

$$
\text{CH}_3-\text{C}(\text{Br})=\text{CH}_2 + \text{HBr} \longrightarrow \text{CH}_3-\text{CBr}_2-\text{CH}_3
$$

   Protonation again occurs at $\text{CH}_2$ to form the more stable carbocation $\text{CH}_3-\overset{+}{\text{C}}(\text{Br})-\text{CH}_3$, giving **2,2-dibromopropane** (*gem*-dihalide, major) over 1,2-dibromopropane (*vic*-dihalide, minor).

---

## Quick Formula Summary

| Quantity / Reaction | Formula / Scheme | Meaning / Key Conditions |
| :--- | :--- | :--- |
| Electrophilic addition energy | $\Delta E \approx 2(347) - 251 = 443\text{ kJ mol}^{-1}$ | Breaks $1$ weak $\pi$-bond, forms $2$ strong $\sigma$-bonds |
| Alkene reactivity rate | $\text{Rate} \propto \text{Carbocation stability}$ | $+M/+I$ groups increase rate; EWG decreases rate |
| Halogenation of alkenes | $\text{C}=\text{C} + \text{X}_2 \rightarrow -\text{C}(\text{X})-\text{C}(\text{X})-$ | $\text{X}_2 = \text{Cl}_2, \text{Br}_2$ (not $\text{F}_2, \text{I}_2$); cyclic $\text{X}^+$; anti; no rearrangement |
| Halohydrin formation | $\text{C}=\text{C} + \text{HOX} \rightarrow -\text{C}(\text{OH})-\text{C}(\text{X})-$ | $\text{X}_2 + \text{H}_2\text{O}$ or $\text{HOX}/\text{H}^+$; cyclic $\text{X}^+$; anti; Markovnikov |
| $\text{HX}$ addition to alkenes | $\text{C}=\text{C} + \text{HX} \rightarrow -\text{C}(\text{H})-\text{C}(\text{X})-$ | $\text{H}^+$ electrophile; acyclic $\text{C}^+$; Markovnikov; rearrangement possible |
| Peroxide effect ($\text{HBr}$) | $\text{R}-\text{CH}=\text{CH}_2 + \text{HBr} \xrightarrow{\text{Peroxide}} \text{R}-\text{CH}_2-\text{CH}_2\text{Br}$ | $\text{H}_2\text{O}_2$ or benzoyl peroxide; $2^\circ$ radical; anti-Markovnikov |
| Alkyne vs. alkene bond energy | $\Delta BE_{\text{triple}-\text{double}} \approx 226\text{ kJ}$ ($54\text{ kcal}$) | Triple bond is $\sim 226\text{ kJ}$ stronger than double bond |
| $\text{HX}$ addition to terminal alkyne | $\text{R}-\text{C}\equiv\text{CH} + 2\text{HX} \rightarrow \text{R}-\text{CX}_2-\text{CH}_3$ | Via vinyl $\text{C}^+$ then $\text{X}$-stabilized $\text{C}^+$; *gem*-dihalide major |

---

## Common Mistakes and JEE Traps

1. **Assuming carbocation rearrangements occur in $\text{Br}_2$ or $\text{HOX}$ additions:**
   - *Wrong:* Shifting a hydride or methyl group during $\text{Br}_2 / \text{CCl}_4$ or $\text{HOBr}$ addition to a branched alkene.
   - *Right:* Both $\text{X}_2$ and $\text{HOX}$ form a **cyclic bridged halonium ion** ($\text{X}^+$), so **no rearrangement** takes place. Rearrangements only happen in open carbocation additions like $\text{HX}$.

2. **Confusing *cis*/*trans* outcomes in $\text{Br}_2$ addition to 2-butene:**
   - *Wrong:* Thinking *cis*-2-butene gives the *meso* dibromide and *trans*-2-butene gives the racemic mixture.
   - *Right:* Because $\text{Br}_2$ adds **anti**, *cis*-2-butene gives the **racemic $(\pm)$-2,3-dibromobutane**, while *trans*-2-butene gives ***meso*-2,3-dibromobutane**.

3. **Applying the peroxide effect to $\text{HCl}$ or $\text{HI}$:**
   - *Wrong:* Writing an anti-Markovnikov product for $\text{HCl} + \text{H}_2\text{O}_2$.
   - *Right:* Anti-Markovnikov free-radical addition in the presence of peroxides ($\text{H}_2\text{O}_2$ or benzoyl peroxide) applies specifically to **$\text{HBr}$**.

4. **Predicting a vicinal dihalide from excess $\text{HX}$ + terminal alkyne:**
   - *Wrong:* Placing the two halogens on adjacent carbons ($\text{R}-\text{CH}(\text{Br})-\text{CH}_2\text{Br}$) as the major product when $2\text{ eq.}$ of $\text{HBr}$ add to $\text{R}-\text{C}\equiv\text{CH}$.
   - *Right:* Markovnikov's rule governs **both** steps, so the ***gem*-dihalide** ($\text{R}-\text{CBr}_2-\text{CH}_3$) is the major product and the vicinal dihalide is minor.

---

## Quick Check (Try It Yourself)

1. Arrange the following alkenes in decreasing order of reactivity toward electrophilic addition with $\text{HBr}$: ethene ($\text{CH}_2=\text{CH}_2$), 2-methylpropene ($(\text{CH}_3)_2\text{C}=\text{CH}_2$), and *trans*-2-butene ($\text{CH}_3\text{CH}=\text{CHCH}_3$).

<details>
<summary>Show Answer & Explanation</summary>

The decreasing order of reactivity is:

$$(\text{CH}_3)_2\text{C}=\text{CH}_2 > \text{trans}-\text{CH}_3\text{CH}=\text{CHCH}_3 > \text{CH}_2=\text{CH}_2$$

**Explanation:** Reactivity in electrophilic addition is proportional to the stability of the carbocation intermediate. The *gem*-disubstituted alkene $(\text{CH}_3)_2\text{C}=\text{CH}_2$ forms a $3^\circ$ carbocation, *trans*-2-butene forms a $2^\circ$ carbocation, and ethene forms a $1^\circ$ carbocation.

</details>

2. What is the major product when cyclopentene reacts with $\text{Br}_2$ in $\text{CCl}_4$?

<details>
<summary>Show Answer & Explanation</summary>

The major product is ***trans*-1,2-dibromocyclopentane** (as a racemic mixture of $(1R,2R)$ and $(1S,2S)$ enantiomers).

**Explanation:** Bromination of cyclopentene proceeds through a cyclic bromonium ion intermediate with stereospecific **anti addition** and **no rearrangement**, placing the two bromine atoms on opposite faces of the five-membered ring.

</details>

3. Predict the major product when 1-butyne ($\text{CH}_3\text{CH}_2\text{C}\equiv\text{CH}$) reacts with $2\text{ moles}$ of $\text{HBr}$ in the dark.

<details>
<summary>Show Answer & Explanation</summary>

The major product is **2,2-dibromobutane** ($\text{CH}_3\text{CH}_2\text{CBr}_2\text{CH}_3$), a *gem*-dihalide.

**Explanation:** Both additions follow Markovnikov's rule. The first $\text{HBr}$ adds via a vinyl carbocation to form 2-bromo-1-butene, and the second $\text{HBr}$ adds regioselectively to the internal carbon to form the *gem*-dihalide as the major product (with 1,2-dibromobutane as the minor product).

</details>

