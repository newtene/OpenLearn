## Introduction

Imagine two locked safes sitting side by side: one is welded shut with thick steel bolts (like an alkane), and the other has an exposed, spring-loaded latch on the outside (like an alkene). Alkenes are unsaturated hydrocarbons containing at least one carbon-carbon double bond ($C=C$, with general formula $C_nH_{2n}$ for one double bond), and that exposed latch the $\pi$ bond makes them the gateway to synthesizing alcohols, alkyl halides, amines, and polymers in organic chemistry.

Understanding how alkenes react with electrophiles (electron-loving species) is essential because it teaches you not only *what* products form, but *why* one carbon gets attacked over another (regioselectivity) and *when* rearrangements can or cannot happen. Before diving in, you should be comfortable with $sp^2$ hybridization, basic inductive ($+I$, $-I$) and hyperconjugation effects, and the stability order of carbocations ($3^\circ > 2^\circ > 1^\circ > \text{CH}_3^+$) and free radicals ($3^\circ > 2^\circ > 1^\circ > \text{CH}_3^\bullet$).

## Why Alkenes Are More Reactive Than Alkanes

Alkanes are quite inert under ordinary conditions because all their $C-C$ and $C-H$ bonds are strong $\sigma$ bonds. Moreover, the $C-C$ bond is completely non-polar and the $C-H$ bond is only weakly polar, so polar reagents such as electrophiles or nucleophiles cannot easily attack them at room temperature.

Alkenes, by contrast, have $sp^2$-hybridized carbons joined by a double bond ($C=C$ bond length $1.34\text{ \AA}$ in ethene, total bond energy $146\text{ kcal mol}^{-1}$). Two structural features make alkenes far more reactive than alkanes:

1. **Exposed $\pi$ electrons:** The $\pi$ electron cloud lies above and below the plane of the $\sigma$-bonded skeleton, much farther from the carbon nuclei, so the electrons are less firmly bound and readily available to electrophiles.
2. **Weaker $\pi$ bond:** A $\pi$ bond is weaker than a $\sigma$ bond and is therefore more easily broken during chemical reactions.

## Reactivity Order of Alkenes and Stability Factors

Before looking at specific reagents, we need to know which alkenes react fastest. A less stable alkene sits higher in potential energy, so it releases more heat when hydrogenated and reacts more readily.

The reactivity order of alkenes is:

$$
\text{CH}_2\text{=CH}_2 > \text{R-CH=CH}_2 > \text{R}_2\text{C=CH}_2 \approx \text{R-CH=CH-R} > \text{R}_2\text{C=CH-R} > \text{R}_2\text{C=CR}_2
$$

For geometric isomers of disubstituted alkenes, the reactivity order is $\text{cis} > \text{trans}$ (meaning $\text{trans} < \text{cis}$ in reactivity, because the $\text{trans}$ isomer is more stable while the $\text{cis}$ isomer experiences greater van der Waals repulsion).

This reactivity order is explained by three interconnected factors:

- **Heat of hydrogenation:** Hydrogenation ($\text{R-CH=CH}_2 + \text{H}_2 \xrightarrow{\text{Ni, Pt, or Pd}} \text{R-CH}_2\text{-CH}_3$) is exothermic ($\Delta H < 0$). A larger magnitude of heat of hydrogenation means the starting alkene is less stable and therefore **more reactive**.
- **Hyperconjugation:** Each alkyl group attached to the $C=C$ double bond provides $\alpha$-hydrogens for hyperconjugative stabilization. More alkyl substituents mean greater alkene stability and lower reactivity.
- **Steric hindrance:** Bulky alkyl groups around the double bond both crowd incoming reagents and, in $\text{cis}$ isomers, create van der Waals repulsion that raises energy and increases reactivity relative to $\text{trans}$ isomers.
- **Heat of combustion:** Isomeric alkenes that yield the exact same combustion products can be directly compared by the heat released upon complete combustion; a higher heat of combustion indicates a less stable, more reactive alkene.

### Comparison of All Four Butenes

All four isomeric butenes ($\text{C}_4\text{H}_8$) produce the exact same products on complete combustion: $4\text{CO}_2 + 4\text{H}_2\text{O}$. Therefore, their heats of combustion and heats of hydrogenation can be compared directly.

| Alkene | Heat of Combustion ($\text{kJ/mol}$) | Heat of Hydrogenation ($\text{kcal/mol}$) | Relative Stability |
| :--- | :--- | :--- | :--- |
| 1-Butene | 2719 | 30.3 | Least stable (most reactive) |
| cis-2-Butene | 2712 | 28.6 | More stable than 1-butene |
| trans-2-Butene | 2707 | 27.6 | More stable than cis-2-butene |
| Isobutene | 2703 | 27.2 | Most stable (least reactive) |

Notice that both the heat of combustion and the heat of hydrogenation decrease smoothly from 1-butene to isobutene. This confirms that stability increases in the order $\text{1-butene} < \text{cis-2-butene} < \text{trans-2-butene} < \text{isobutene}$, while reactivity decreases in the reverse order.

## Addition of HX and Markovnikov's Rule

Hydrogen halides ($\text{HX}$) add across the double bond of alkenes via **electrophilic addition**. The reactivity order of hydrogen halides is:

$$
\text{HI} > \text{HBr} > \text{HCl} > \text{HF}
$$

When an unsymmetrical alkene reacts with $\text{HX}$, two different regioisomers are possible in principle, so we need a rule to predict the major product.

- **Markovnikov's First Rule:** When a molecule of $\text{HX}$ adds to an unsymmetrical unsaturated hydrocarbon, the halogen atom attaches to the unsaturated carbon atom bearing the **lesser number of hydrogen atoms**:

$$
\text{CH}_3\text{-CH=CH}_2 + \text{HX} \longrightarrow \text{CH}_3\text{-CH(X)-CH}_3
$$

- **Mechanistic Principle:** Electrophilic addition to unsymmetrical alkenes always proceeds through the formation of the **more stable carbocation intermediate**.

### Mechanism: Addition of HCl to Propene

Consider the addition of $\text{HCl}$ ($\text{H}^{\delta+}-\text{Cl}^{\delta-}$) to propene:

1. **Step 1 (Slow, rate-determining):** The exposed $\pi$ electrons of propene attack the electrophilic proton ($\text{H}^{\delta+}$). Protonation at the terminal carbon ($\text{CH}_2$) yields a **secondary ($2^\circ$) carbocation**, whereas protonation at the middle carbon ($\text{CH}$) would yield a much less stable primary ($1^\circ$) carbocation ($\text{CH}_3\text{-CH}_2\text{-}\overset{+}{\text{C}}\text{H}_2$). Thus, the $2^\circ$ carbocation forms predominantly:

$$
\text{CH}_3\text{-CH=CH}_2 + \text{H}^{\delta+}\text{-Cl}^{\delta-} \xrightarrow{\text{Slow}} \text{CH}_3\text{-}\overset{+}{\text{C}}\text{H-CH}_3 + \text{Cl}^-
$$

2. **Step 2 (Fast):** The nucleophilic chloride ion ($\text{Cl}^-$) rapidly attacks the secondary carbocation to give 2-chloropropane as the major product:

$$
\text{Cl}^- + \text{CH}_3\text{-}\overset{+}{\text{C}}\text{H-CH}_3 \xrightarrow{\text{Fast}} \text{CH}_3\text{-CH(Cl)-CH}_3
$$

### Markovnikov's Second Rule (Vinyl Halides)

In the addition of $\text{HX}$ to vinyl halides ($\text{CH}_2\text{=CH-Cl}$) and analogous compounds, the halogen attaches to the carbon atom on which a halogen atom is **already present**, yielding ethylidene chloride ($\text{CH}_3\text{-CHCl}_2$). This happens because two opposing effects operate in vinyl chloride: the electron-attracting inductive ($-I$) effect of chlorine and the electron-pair-releasing resonance ($+R$) effect of chlorine. At the time of electrophilic attack, the $+R$ effect dominates over the $-I$ effect, stabilizing the positive charge on the chlorine-bearing carbon.

## Anti-Markovnikov Addition (Peroxide Effect or Kharasch Effect)

Normally, adding $\text{HBr}$ to propene gives isopropyl bromide ($\text{CH}_3\text{-CH(Br)-CH}_3$) via the ionic Markovnikov mechanism. However, in the presence of oxygen or organic peroxides ($\text{R-O-O-R}$), the addition of **$\text{HBr}$** to an unsymmetrical alkene gives the opposite regioisomer *n*-propyl bromide ($\text{CH}_3\text{-CH}_2\text{-CH}_2\text{-Br}$). This reversal is called the **Peroxide effect** or **Kharasch effect**.

![Reaction scheme comparing Markovnikov and anti-Markovnikov addition products](assets/markovnikov-vs-anti.webp)
*Figure: Comparison of Markovnikov and anti-Markovnikov regioselectivity across an unsymmetrical alkene double bond.*

The reason for this reversal is a complete change in mechanism: instead of an ionic pathway, peroxide-catalyzed $\text{HBr}$ addition proceeds via a **free radical chain mechanism**.

### Free Radical Chain Mechanism (Propene + HBr with Peroxide)

1. **Chain Initiation:** The weak $\text{O-O}$ peroxide bond cleaves homolytically to form alkoxy radicals ($\text{RO}^{\bullet}$), which then abstract a hydrogen atom from $\text{HBr}$ to generate a bromine free radical ($\text{Br}^{\bullet}$):

$$
\text{R-O-O-R} \longrightarrow 2\text{RO}^{\bullet}
$$

$$
\text{HBr} + \text{RO}^{\bullet} \longrightarrow \text{ROH} + \text{Br}^{\bullet}
$$

2. **Chain Propagation:** The bromine radical ($\text{Br}^{\bullet}$) adds to the less substituted carbon of propene so that the unpaired electron sits on the middle carbon, forming the **more stable $2^\circ$ free radical** (rather than the less stable $1^\circ$ free radical $\text{CH}_3\text{-CH(Br)-}\dot{\text{C}}\text{H}_2$). That $2^\circ$ radical then abstracts $\text{H}^{\bullet}$ from another $\text{HBr}$ molecule to give *n*-propyl bromide and regenerate $\text{Br}^{\bullet}$:

$$
\text{CH}_3\text{-CH=CH}_2 + \text{Br}^{\bullet} \longrightarrow \text{CH}_3\text{-}\dot{\text{C}}\text{H-CH}_2\text{Br} \quad (2^\circ\text{ free radical, more stable})
$$

$$
\text{CH}_3\text{-}\dot{\text{C}}\text{H-CH}_2\text{Br} + \text{HBr} \longrightarrow \text{CH}_3\text{-CH}_2\text{-CH}_2\text{-Br} + \text{Br}^{\bullet}
$$

3. **Chain Termination:** Radicals combine with one another to end the chain:

$$
\text{R}^{\bullet} + \text{R}^{\bullet} \longrightarrow \text{R-R}, \qquad \text{R}^{\bullet} + \text{Br}^{\bullet} \longrightarrow \text{R-Br}, \qquad \text{Br}^{\bullet} + \text{Br}^{\bullet} \longrightarrow \text{Br-Br}
$$

### Why HCl and HI Do Not Show the Peroxide Effect

The peroxide effect works **only with $\text{HBr}$**, never with $\text{HCl}$ or $\text{HI}$:

- **Why $\text{HCl}$ fails:** The $\text{H-Cl}$ bond is much stronger than the $\text{H-Br}$ bond, so alkoxy radicals ($\text{RO}^{\bullet}$) cannot easily break $\text{H-Cl}$ to sustain the radical chain.
- **Why $\text{HI}$ fails:** The $\text{H-I}$ bond is weaker than $\text{H-Br}$ and *is* broken by alkoxy radicals ($\text{RO}^{\bullet}$), **but** the addition of an iodine atom ($\text{I}^{\bullet}$) to an alkene is **endothermic** compared to $\text{Br}^{\bullet}$. Consequently, the iodine atoms combine with each other to form $\text{I}_2$ rather than adding to the double bond.

```mermaid
flowchart TD
    A["Propene + HBr"] --> B{"Peroxide (R-O-O-R) present?"}
    B -- "No (Ionic mechanism)" --> C["H+ adds first -> 2° carbocation"]
    C --> D["2-Bromopropane (Markovnikov)"]
    B -- "Yes (Free radical mechanism)" --> E["Br• adds first -> 2° carbon radical"]
    E --> F["1-Bromopropane (Anti-Markovnikov)"]
```

## Addition of Hypohalous Acids (HOX or X2 / H2O)

Hypohalous acids ($\text{HOX}$, or $\text{X}_2/\text{H}_2\text{O}$) are polar reagents of the form $\text{X}^{\delta+}-\text{OH}^{\delta-}$ and undergo **electrophilic addition** to alkenes following **Markovnikov's rule**.

The halogen ($\text{X}_2$ or $\text{X}^{\delta+}$) acts as the electrophile first, forming a cyclic halonium ion intermediate (such as a cyclic bromonium ion with $\text{Br}_2/\text{H}_2\text{O}$). Water then acts as a nucleophile, attacking the cyclic intermediate, and subsequent deprotonation ($-\text{H}^+$) yields a halohydrin (for example, $\text{CH}_2\text{=CH}_2 + \text{Br}_2 + \text{H}_2\text{O} \longrightarrow \text{HO-CH}_2\text{-CH}_2\text{-Br}$). For an unsymmetrical alkene, the $-\text{OH}$ group attaches to the more substituted carbon (fewer hydrogens) and the halogen attaches to the less substituted carbon.

## Hydroboration-Oxidation

Diborane ($\text{B}_2\text{H}_6$) reacts readily with alkenes to give **trialkylboranes**. Because monomeric $\text{BH}_3$ is not stable on its own, **tetrahydrofuran (THF)** is used as a solvent; dialkylboranes ($\text{BHR}_2$) can also be used.

![Hydroboration-oxidation mechanism of an alkene](content/jee/chemistry/alcohols-phenols-and-ethers/assets/hydroboration-oxidation.webp)
*Figure: Hydroboration of an alkene followed by oxidation to yield the primary alcohol.*

In the addition of $\text{B-H}$ across the double bond, $\text{B}_2\text{H}_6$ (or $\text{BH}_3/\text{THF}$) adds in three successive steps:

$$
\text{R-CH=CH}_2 + \text{B}_2\text{H}_6 \longrightarrow (\text{R-CH}_2\text{-CH}_2)\text{BH}_2 \xrightarrow{\text{R-CH=CH}_2} (\text{R-CH}_2\text{-CH}_2)_2\text{BH} \xrightarrow{\text{R-CH=CH}_2} (\text{R-CH}_2\text{-CH}_2)_3\text{B}
$$

For propene:

$$
3\text{CH}_3\text{-CH=CH}_2 + \text{BH}_3 \xrightarrow{\text{THF}} (\text{CH}_3\text{-CH}_2\text{-CH}_2)_3\text{B} \quad (\text{Tripropylborane})
$$

Or using $\text{BHR}_2$:

$$
\text{CH}_3\text{-CH=CH}_2 + \text{BHR}_2 \longrightarrow \text{CH}_3\text{-CH}_2\text{-CH}_2\text{-BR}_2
$$

In this hydroboration step, the $\text{B-H}$ bond adds according to Markovnikov's rule with $\text{B}^{\delta+}-\text{H}^{\delta-}$ polarity (so $\text{H}^{\delta-}$ goes to the more substituted carbon and boron goes to the less substituted carbon). Tripropylborane can then be converted into three different classes of products depending on the workup reagent:

1. **Protonolysis to an alkane ($\text{H}_2\text{O}/\text{H}^+$):**

$$
(\text{CH}_3\text{-CH}_2\text{-CH}_2)_3\text{B} \xrightarrow{\text{H}_2\text{O}/\text{H}^+} 3\text{CH}_3\text{-CH}_2\text{-CH}_3\text{ (Propane)} + \text{H}_3\text{BO}_3
$$

2. **Oxidation to a $1^\circ$ alcohol ($\text{H}_2\text{O}_2/\text{OH}^-$):**

$$
(\text{CH}_3\text{-CH}_2\text{-CH}_2)_3\text{B} \xrightarrow{\text{H}_2\text{O}_2/\text{OH}^-} 3\text{CH}_3\text{-CH}_2\text{-CH}_2\text{-OH}\text{ (Propan-1-ol, }1^\circ\text{ alcohol)}
$$

3. **Amination to a $1^\circ$ amine ($\text{Cl-NH}_2/\text{NaOH}$):**

$$
(\text{CH}_3\text{-CH}_2\text{-CH}_2)_3\text{B} \xrightarrow{\text{Cl-NH}_2/\text{NaOH}} 3\text{CH}_3\text{-CH}_2\text{-CH}_2\text{-NH}_2\text{ (Propanamine, }1^\circ\text{ amine)} + \text{NaCl} + \text{H}_3\text{BO}_3
$$

## Oxymercuration-Demercuration

When an alkene is treated with **mercuric acetate**, $(\text{AcO})_2\text{Hg}$ or $(\text{CH}_3\text{COO})_2\text{Hg}$, in **tetrahydrofuran (THF) / $\text{H}_2\text{O}$**, followed by reduction with **sodium borohydride ($\text{NaBH}_4$) in aqueous $\text{NaOH}$**, it forms an alcohol following **Markovnikov's rule**.

![Arrow-pushing mechanism of the oxymercuration reaction via a cyclic mercurinium ion](assets/oxymercuration-mechanism.webp)
*Figure: Oxymercuration mechanism showing the cyclic mercurinium cation intermediate that prevents carbocation rearrangement.*

$$
\text{CH}_3\text{-CH=CH}_2 \xrightarrow[\text{2. NaBH}_4/\text{NaOH}]{\text{1. (AcO)}_2\text{Hg}/\text{H}_2\text{O}} \text{CH}_3\text{-CH(OH)-CH}_3
$$

### Mechanism of Oxymercuration-Demercuration

1. **Electrophile generation:** Mercuric acetate dissociates to form the electrophilic species $\text{CH}_3\text{COOHg}^+$:

$$
(\text{CH}_3\text{COO})_2\text{Hg} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{CH}_3\text{COOHg}^+
$$

2. **Cyclic cation formation:** $\text{CH}_3\text{COOHg}^+$ adds to the double bond of propene to form a **cyclic mercurinium cation** intermediate. Because the intermediate is a cyclic cation rather than an open carbocation, **no carbocation rearrangement** takes place.
3. **Nucleophilic attack (Oxymercuration):** $\text{H}_2\text{O}$ attacks the more substituted carbon of the cyclic cation, and loss of $\text{H}_3\text{O}^+$ gives $\text{CH}_3\text{-CH(OH)-CH}_2\text{-HgOOCCH}_3$.
4. **Reduction (Demercuration):** Treatment with $\text{NaBH}_4/\text{NaOH}$ replaces the $-\text{HgOOCCH}_3$ group with $-\text{H}$, yielding **propan-2-ol** ($\text{CH}_3\text{-CH(OH)-CH}_3$).

## Worked Examples

### Example 1: Comparing Alkene Stability and Reactivity from Butene Data

**Idea / Strategy:** Use the relationship between heat of hydrogenation, heat of combustion, and alkene stability: lower heat of hydrogenation and lower heat of combustion correspond to greater thermodynamic stability and lower reactivity.

1. List the four butenes with their heats of hydrogenation: 1-butene ($30.3\text{ kcal/mol}$), cis-2-butene ($28.6\text{ kcal/mol}$), trans-2-butene ($27.6\text{ kcal/mol}$), and isobutene ($27.2\text{ kcal/mol}$).
2. Compare cis-2-butene ($28.6\text{ kcal/mol}$) and trans-2-butene ($27.6\text{ kcal/mol}$): trans-2-butene has the lower heat of hydrogenation because cis-2-butene suffers from van der Waals repulsion between the two methyl groups on the same side.
3. Compare 1-butene ($30.3\text{ kcal/mol}$) and isobutene ($27.2\text{ kcal/mol}$): isobutene is more substituted and stabilized by hyperconjugation, giving it the lowest heat of hydrogenation and lowest heat of combustion ($2703\text{ kJ/mol}$).
4. Therefore, **stability order** is $\text{isobutene} > \text{trans-2-butene} > \text{cis-2-butene} > \text{1-butene}$, and **reactivity order** is $\text{1-butene} > \text{cis-2-butene} > \text{trans-2-butene} > \text{isobutene}$.

### Example 2: Predicting Regioisomers of Propene with HBr Under Different Conditions

**Idea / Strategy:** Check whether peroxide ($\text{R-O-O-R}$) is present. Without peroxide, use the ionic carbocation mechanism (Markovnikov); with peroxide, use the free radical chain mechanism (Anti-Markovnikov).

1. **Case A ($\text{CH}_3\text{-CH=CH}_2 + \text{HBr}$, no peroxide):** Protonation gives the more stable $2^\circ$ carbocation $\text{CH}_3\text{-}\overset{+}{\text{C}}\text{H-CH}_3$, which reacts with $\text{Br}^-$ to give **2-bromopropane (isopropyl bromide)**.
2. **Case B ($\text{CH}_3\text{-CH=CH}_2 + \text{HBr} + \text{R-O-O-R}$):** Peroxide generates $\text{Br}^{\bullet}$, which adds to the terminal carbon to form the more stable $2^\circ$ radical $\text{CH}_3\text{-}\dot{\text{C}}\text{H-CH}_2\text{Br}$. Hydrogen abstraction from $\text{HBr}$ yields **1-bromopropane (*n*-propyl bromide)**.

### Example 3: Choosing Between Hydration Methods for Propene

**Idea / Strategy:** Compare the regioselectivity and intermediates of hydroboration-oxidation versus oxymercuration-demercuration on propene ($\text{CH}_3\text{-CH=CH}_2$).

1. **Hydroboration-oxidation ($\text{1. BH}_3/\text{THF},\ \text{2. H}_2\text{O}_2/\text{OH}^-$):** Forms tripropylborane $(\text{CH}_3\text{-CH}_2\text{-CH}_2)_3\text{B}$, which upon oxidation with $\text{H}_2\text{O}_2/\text{OH}^-$ gives the $1^\circ$ alcohol **propan-1-ol** ($\text{CH}_3\text{-CH}_2\text{-CH}_2\text{-OH}$).
2. **Oxymercuration-demercuration ($\text{1. (AcO)}_2\text{Hg}/\text{THF-H}_2\text{O},\ \text{2. NaBH}_4/\text{NaOH}$):** Proceeds via a cyclic mercurinium cation without rearrangement and gives the Markovnikov $2^\circ$ alcohol **propan-2-ol** ($\text{CH}_3\text{-CH(OH)-CH}_3$).

## Quick Formula Summary

| Quantity / Reaction | Formula / Order | Meaning / Key Condition |
| :--- | :--- | :--- |
| Alkene general formula | $\text{C}_n\text{H}_{2n}$ | One $C=C$ double bond ($sp^2$ carbons, $1.34\text{ \AA}$) |
| Alkene reactivity order | $\text{CH}_2\text{=CH}_2 > \text{RCH=CH}_2 > \text{R}_2\text{C=CH}_2 \approx \text{RCH=CHR} > \text{R}_2\text{C=CHR} > \text{R}_2\text{C=CR}_2$ | Less substituted and $\text{cis} > \text{trans}$ are more reactive |
| $\text{HX}$ reactivity order | $\text{HI} > \text{HBr} > \text{HCl} > \text{HF}$ | Rate of electrophilic addition to alkenes |
| Hydroboration-oxidation | $\text{Alkene} \xrightarrow[\text{2. H}_2\text{O}_2/\text{OH}^-]{\text{1. BH}_3/\text{THF}} 1^\circ\text{ alcohol}$ | Via trialkylborane; also $\text{H}_2\text{O}/\text{H}^+ \rightarrow$ alkane, $\text{Cl-NH}_2/\text{NaOH} \rightarrow 1^\circ$ amine |
| Oxymercuration-demercuration | $\text{Alkene} \xrightarrow[\text{2. NaBH}_4/\text{NaOH}]{\text{1. (AcO)}_2\text{Hg}/\text{H}_2\text{O}} \text{Markovnikov alcohol}$ | Cyclic cation intermediate; no rearrangement |

## Common Mistakes and JEE Traps

1. **Applying the peroxide effect to HCl or HI:**
   - **Wrong:** Predicting 1-chloropropane or 1-iodopropane from propene + $\text{HCl}$ or $\text{HI}$ in the presence of $\text{R-O-O-R}$.
   - **Right:** Only **$\text{HBr}$** shows the peroxide (Kharasch) effect. $\text{HCl}$ has too strong an $\text{H-Cl}$ bond, and $\text{I}^{\bullet}$ addition to alkenes is endothermic, so $\text{HCl}$ and $\text{HI}$ still give Markovnikov products.

2. **Confusing the intermediate in oxymercuration-demercuration with acid-catalyzed hydration:**
   - **Wrong:** Assuming carbocation rearrangement occurs during oxymercuration-demercuration.
   - **Right:** Acid-catalyzed hydration ($\text{H}_2\text{O}/\text{H}^+$) forms an open carbocation and undergoes rearrangement, whereas oxymercuration-demercuration forms a **cyclic cation**, so **no rearrangement** occurs.

3. **Reversing stability and heat of hydrogenation:**
   - **Wrong:** Thinking that a higher heat of hydrogenation means a more stable alkene.
   - **Right:** A higher (more negative) heat of hydrogenation means the alkene is **less stable** and **more reactive** (for example, 1-butene at $30.3\text{ kcal/mol}$ is less stable than trans-2-butene at $27.6\text{ kcal/mol}$).

4. **Mispredicting vinyl chloride ($\text{CH}_2\text{=CH-Cl}$) addition with HCl:**
   - **Wrong:** Placing the incoming $\text{Cl}$ on the $\text{CH}_2$ carbon because of the $-I$ effect of $\text{Cl}$.
   - **Right:** By Markovnikov's second rule, $+R$ dominates over $-I$ during electrophilic attack, so the incoming $\text{Cl}$ attaches to the carbon already bearing $\text{Cl}$, giving ethylidene chloride ($\text{CH}_3\text{-CHCl}_2$).

## Quick Check (Try It Yourself)

1. Arrange the four butenes (1-butene, cis-2-butene, trans-2-butene, isobutene) in **increasing order of stability**, and state how their heats of combustion compare.

<details>
<summary>Show Answer & Explanation</summary>

Increasing order of stability: $\text{1-butene} < \text{cis-2-butene} < \text{trans-2-butene} < \text{isobutene}$. Their heats of combustion decrease in the exact opposite order: $2719\text{ kJ/mol}$ (1-butene) $> 2712\text{ kJ/mol}$ (cis-2-butene) $> 2707\text{ kJ/mol}$ (trans-2-butene) $> 2703\text{ kJ/mol}$ (isobutene), because more stable alkenes release less heat when burned to $4\text{CO}_2 + 4\text{H}_2\text{O}$.

</details>

2. What is the major product when propene ($\text{CH}_3\text{-CH=CH}_2$) reacts with $\text{HCl}$ in the presence of organic peroxide ($\text{R-O-O-R}$), and why?

<details>
<summary>Show Answer & Explanation</summary>

The major product is **2-chloropropane** ($\text{CH}_3\text{-CH(Cl)-CH}_3$, the Markovnikov product). $\text{HCl}$ does not show the peroxide effect because the $\text{H-Cl}$ bond is stronger than $\text{H-Br}$, so it reacts by the normal ionic electrophilic addition mechanism via the more stable $2^\circ$ carbocation.

</details>

3. Starting from tripropylborane, $(\text{CH}_3\text{-CH}_2\text{-CH}_2)_3\text{B}$, what reagents convert it into (a) propane, (b) propan-1-ol, and (c) propanamine?

<details>
<summary>Show Answer & Explanation</summary>

(a) $\text{H}_2\text{O}/\text{H}^+$ gives propane ($\text{CH}_3\text{-CH}_2\text{-CH}_3$); (b) $\text{H}_2\text{O}_2/\text{OH}^-$ gives propan-1-ol ($\text{CH}_3\text{-CH}_2\text{-CH}_2\text{-OH}$); (c) $\text{Cl-NH}_2/\text{NaOH}$ gives propanamine ($\text{CH}_3\text{-CH}_2\text{-CH}_2\text{-NH}_2$).

</details>

