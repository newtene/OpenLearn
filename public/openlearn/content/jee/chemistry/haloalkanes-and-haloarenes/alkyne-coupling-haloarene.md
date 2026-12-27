## Introduction

Alkynes, alkyl halides, and haloarenes sit at the crossroads of organic synthesis. By adding halogens, hypohalous acids, or hydrogen halides across a carbon-carbon triple bond, chemists can convert simple alkynes into versatile dihalides, tetrahalides, and haloketones. At the same time, metal-mediated coupling reactions allow short alkyl chains to be stitched together into larger alkanes, while electron-withdrawing groups unlock nucleophilic substitution on otherwise unreactive aromatic rings.

Think of a triple bond like a double-layered zipper: you can open one $\pi$ bond to attach a pair of atoms, or open both $\pi$ bonds sequentially to load up four new groups. Similarly, metal coupling acts like a molecular welder joining two carbon fragments, and nitro groups on a chlorobenzene ring act like electron-hungry magnets that make it much easier for a nucleophile to push out the chloride ion.

Before starting this lesson, you should be familiar with:
- Basic alkene electrophilic addition and carbocation stability
- Markovnikov's rule and regioselectivity
- Stereochemical terms such as *syn* addition, *anti* addition, and racemic ($d/\ell$) mixtures

---

## Electrophilic Addition Reactions of Alkynes

Like the $\pi$ bond of an alkene, the $\pi$ bonds of an alkyne are electron-rich due to loosely bound $\pi$-electrons. Because of this, alkynes behave as nucleophilic species and readily undergo electrophilic addition reactions initiated by the attack of an electrophile ($E^+$).

The bond energy of an alkyne triple bond is about $226\text{ kJ}$ ($54\text{ kcal}$) higher than that of an alkene double bond. Since $\sigma$ bonds are generally stronger than $\pi$ bonds, converting $\pi$ bonds into $\sigma$ bonds during addition is usually exothermic. Because an alkyne has two $\pi$ bonds, up to two molecules of a reagent can add across the triple bond stopping after a single addition under controlled conditions, or proceeding to double addition:

$$
-\text{C}\equiv\text{C}- \xrightarrow{E-\text{Nu}} -\text{C}(E)=\text{C}(\text{Nu})- \xrightarrow{E-\text{Nu}} -\text{C}(E)_2-\text{C}(\text{Nu})_2-
$$

Across both steps, **Markovnikov's rule** governs regioselectivity: the electrophile attacks so that the more stable carbocation intermediate is formed, which is then attacked by the nucleophile in the next step.

```mermaid
flowchart TD
    A["Alkyne (Two pi bonds)"] --> B["Halogenation: Br2 in CCl4"]
    A --> C["Addition of HOX"]
    A --> D["Addition of HX"]
    B --> B1["1st anti addition: trans-dihalide"]
    B1 --> B2["2nd anti addition: Tetrahalide"]
    C --> C1["Enol intermediate"]
    C1 --> C2["10% alpha-haloketone (minor)"]
    C1 --> C3["2nd HOX -> gem-diol -> 90% alpha,alpha-dihaloketone (major)"]
    D --> D1["1st Markovnikov addition: Vinyl halide"]
    D1 --> D2["2nd Markovnikov addition: gem-dihalide (major) + vic-dihalide (minor)"]
```

### Halogenation of Alkynes ($\text{Br}_2/\text{CCl}_4$ and Stereochemistry)

When an alkyne reacts with bromine in carbon tetrachloride ($\text{Br}_2/\text{CCl}_4$), addition occurs in an **anti** fashion in both steps. The first equivalent of $\text{Br}_2$ adds across the triple bond to give a **trans-dihalide**, and the second equivalent adds across the remaining double bond to give a **tetrahalide**:

![Mechanism for addition of 2 equivalents of Br2 to an alkyne to give a tetrahaloalkane](assets/alkyne-bromination.webp)
*Figure: Stepwise addition of two equivalents of Br2 to an alkyne forming a trans-dihalide intermediate and a tetrahaloalkane product.*

$$
\text{R}-\text{C}\equiv\text{C}-\text{R} \xrightarrow{\text{Br}_2\text{ (1 eq.)}} \text{trans}-\text{R}-\text{C}(\text{Br})=\text{C}(\text{Br})-\text{R} \xrightarrow{\text{Br}_2\text{ (1 eq.)}} \text{R}-\text{CBr}_2-\text{CBr}_2-\text{R}
$$

Because *syn* and *anti* additions control the three-dimensional placement of substituents, combining halogenation with catalytic deuteration ($\text{D}_2$) leads to specific stereochemical outcomes. Both of the following two-step sequences on a symmetrical internal alkyne ($\text{R}-\text{C}\equiv\text{C}-\text{R}$) produce the **same $d/\ell$ (racemic) mixture**:

1. **Anti addition followed by Syn addition:** First, $\text{X}_2\text{ (1 eq.)}$ performs an *anti* addition to give the *trans*-alkene; second, $\text{D}_2$ adds in a *syn* fashion to yield a $d/\ell$ mixture.
2. **Syn addition followed by Anti addition:** First, $\text{D}_2$ with $\text{Pd}/\text{CaCO}_3$ (**Lindlar catalyst**) performs a *syn* addition to give the *cis*-deuterated alkene; second, $\text{Br}_2/\text{CCl}_4$ performs an *anti* addition to yield the same $d/\ell$ mixture.

### Addition of Hypohalous Acid ($\text{HOX}$)

Treating an alkyne with hypohalous acid ($\text{HOX}$, where $\text{X}_2 + \text{H}_2\text{O} \rightarrow \text{HOX} + \text{HX}$) adds $\text{HOX}$ across the triple bond. Up to two molecules of $\text{HOX}$ can add, and the reaction passes through an **enol** intermediate to give two carbonyl products:

$$
\text{Alkynes} + \text{HOX} \longrightarrow \alpha,\alpha\text{-dihaloketone (90\%, major)} + \alpha\text{-haloketone (10\%, minor)}
$$

Let us trace the step-by-step pathway for a terminal alkyne ($\text{R}-\text{C}\equiv\text{C}-\text{H}$):
1. **First equivalent of $\text{HOX}$:** Addition across the triple bond forms an **enol** intermediate, $\text{R}-\text{C}(\text{OH})=\text{C}(\text{X})-\text{H}$.
2. **Minor pathway (10%):** A small fraction of this enol tautomerizes directly to give the **$\alpha$-haloketone**, $\text{R}-\text{CO}-\text{CH}_2\text{X}$ ($10\%$ minor product).
3. **Major pathway (90%):** Most of the enol reacts with a second equivalent of $\text{HOX}$ to form an unstable **gem-diol** ($\text{R}-\text{C}(\text{OH})_2-\text{CHX}_2$), which immediately loses a molecule of water ($-\text{H}_2\text{O}$) to form the **$\alpha,\alpha$-dihaloketone**, $\text{R}-\text{CO}-\text{CHX}_2$ ($90\%$ major product).

### Addition of Hydrogen Halides ($\text{HX}$)

Hydrogen halides ($\text{HX}$, such as $\text{HBr}$ in the dark) add to terminal alkynes regioselectively, following **Markovnikov's addition in both steps**. When two moles of $\text{HX}$ are added, the major final product is a **geminal dihalide (gem-dihalide)**, accompanied by a minor amount of the **vicinal dihalide**.

![Alkyne hydrohalogenation and bis-hydrohalogenation](assets/alkyne-hydrohalogenation.webp)
*Figure: Sequential Markovnikov addition of HX across an alkyne triple bond to form a vinyl halide and then a geminal dihalide.*

$$
\text{R}-\text{C}\equiv\text{C}-\text{H} \xrightarrow{\text{HBr (dark)}} \text{R}-\text{C}(\text{Br})=\text{CH}_2 \xrightarrow{\text{HBr}} \text{R}-\text{C}(\text{Br})_2-\text{CH}_3\text{ (major)} + \text{R}-\text{CH}(\text{Br})-\text{CH}_2\text{Br}\text{ (minor)}
$$

**Step-by-step mechanism:**
1. **First $\text{H}^+$ attack:** The proton adds to the terminal carbon to form the more stable vinyl carbocation intermediate, $[\text{R}-\text{C}^+=\text{CH}_2]$.
2. **First $\text{Br}^-$ attack:** Bromide attacks this carbocation to form the vinyl halide, $\text{R}-\text{C}(\text{Br})=\text{CH}_2$.
3. **Second $\text{H}^+$ attack:** Protonation of the vinyl halide can form either the less stable carbocation $\text{R}-\text{CH}^+-\text{CH}_2\text{Br}$ (leading to the minor **vicinal dihalide**, $\text{R}-\text{CH}(\text{Br})-\text{CH}_2\text{Br}$) or the **more stable** carbocation $\text{R}-\text{C}^+(\text{Br})-\text{CH}_3$ (leading to the major **gem-dihalide**, $\text{R}-\text{C}(\text{Br})_2-\text{CH}_3$).

For example, propyne reacts with two equivalents of $\text{HBr}$ to form $2,2$-dibromopropane as the major gem-dihalide product, while ethyne ($\text{CH}\equiv\text{CH}$) reacts with $\text{HBr}$ via vinyl bromide ($\text{CH}_2=\text{CHBr}$) to form $1,1$-dibromoethane ($\text{CH}_3\text{CHBr}_2$).

---

## Metal Coupling Reactions of Alkyl Halides

Alkyl halides can be coupled together using reactive metals in dry ether to build longer carbon chains.

### Wurtz Reaction and Frankland's Reaction

In the **Wurtz reaction**, an alkyl halide is heated with sodium metal ($\text{Na}$) in dry ether. When a mixture of two different alkyl halides, $\text{R}_1-\text{X}$ and $\text{R}_2-\text{X}$, is used, all possible self-coupled and cross-coupled alkanes are formed together:

$$
\text{R}_1-\text{X} + 2\text{Na} + \text{X}-\text{R}_2 \xrightarrow{\text{Dry Ether, }\Delta} \text{R}_1-\text{R}_2 + \text{R}_1-\text{R}_1 + \text{R}_2-\text{R}_2 + 2\text{NaX}
$$

Because three different alkane products ($\text{R}_1-\text{R}_2$, $\text{R}_1-\text{R}_1$, and $\text{R}_2-\text{R}_2$) are produced simultaneously, using two different alkyl halides gives a mixture of alkanes.

If **zinc ($\text{Zn}$)** is used in place of sodium ($\text{Na}$), the coupling reaction is called **Frankland's reaction**.

---

## Nucleophilic Aromatic Substitution in Haloarenes

Unlike simple alkyl halides, aryl halides such as chlorobenzene are normally resistant to nucleophilic substitution (such as hydrolysis). However, placing **meta-directing, electron-withdrawing groups** most notably nitro ($-\text{NO}_2$) groups onto the benzene ring dramatically increases the ease of nucleophilic aromatic substitution.

![Mechanism of nucleophilic aromatic substitution (SNAr)](content/jee/chemistry/reaction-mechanism/assets/snar-mechanism.webp)
*Figure: Nucleophilic aromatic substitution (SNAr) mechanism facilitated by electron-withdrawing nitro groups on the aromatic ring.*

| Compound | Number of $-\text{NO}_2$ Groups | Ease of Hydrolysis |
| :--- | :---: | :--- |
| Chlorobenzene | $0$ | Lowest |
| $p$-Nitrochlorobenzene | $1$ | Moderate |
| $2,4$-Dinitrochlorobenzene | $2$ | High |
| $2,4,6$-Trinitrochlorobenzene | $3$ | Highest (undergoes hydrolysis most easily) |

---

## Progressive Worked Examples

### Example 1: Regioselective Addition of $\text{HBr}$ to Propyne

Predict the major and minor dihalide products when propyne ($\text{CH}_3-\text{C}\equiv\text{CH}$) is treated with $2$ moles of $\text{HBr}$ in the dark.

**Idea / Strategy:** Apply Markovnikov's rule in both addition steps, tracking the stability of the intermediate carbocations.

1. **First addition ($\text{HBr}$):** $\text{H}^+$ adds to the terminal $\text{CH}$ carbon to form the more stable secondary vinyl carbocation, $[\text{CH}_3-\text{C}^+=\text{CH}_2]$, which reacts with $\text{Br}^-$ to give $2$-bromopropene ($\text{CH}_3-\text{C}(\text{Br})=\text{CH}_2$).
2. **Second addition ($\text{HBr}$):** $\text{H}^+$ adds again to the terminal $=\text{CH}_2$ carbon to form the more stable carbocation $\text{CH}_3-\text{C}^+(\text{Br})-\text{CH}_3$, rather than the less stable $\text{CH}_3-\text{CH}^+-\text{CH}_2\text{Br}$.
3. **Final products:** Attack by $\text{Br}^-$ gives **$2,2$-dibromopropane** ($\text{CH}_3-\text{CBr}_2-\text{CH}_3$) as the **major** gem-dihalide product, and $1,2$-dibromopropane ($\text{CH}_3-\text{CHBr}-\text{CH}_2\text{Br}$) as the **minor** vicinal dihalide product.

### Example 2: Stereochemistry of Alkyne Halogenation vs. Lindlar Reduction

An internal alkyne $\text{R}-\text{C}\equiv\text{C}-\text{R}$ is subjected to two different two-step sequences:
- **Pathway A:** (1) $\text{X}_2$ (1 eq.), then (2) $\text{D}_2$
- **Pathway B:** (1) $\text{D}_2/\text{Pd}/\text{CaCO}_3$ (Lindlar catalyst), then (2) $\text{Br}_2/\text{CCl}_4$

What stereochemical outcome is observed in each pathway?

**Idea / Strategy:** Identify whether each reagent adds *syn* or *anti*, and combine the two steps.

1. **Analyze Pathway A:** $\text{X}_2$ adds *anti* to form a *trans*-dihalide, followed by *syn* addition of $\text{D}_2$. An *anti* step followed by a *syn* step produces a **$d/\ell$ (racemic) mixture**.
2. **Analyze Pathway B:** $\text{D}_2/\text{Pd}/\text{CaCO}_3$ (Lindlar catalyst) adds *syn* to form a *cis*-alkene, followed by *anti* addition of $\text{Br}_2/\text{CCl}_4$. A *syn* step followed by an *anti* step produces the **same $d/\ell$ mixture**.

### Example 3: Cross-Coupling in the Wurtz Reaction

A student heats a mixture of ethyl bromide ($\text{CH}_3\text{CH}_2\text{Br}$) and methyl bromide ($\text{CH}_3\text{Br}$) with sodium metal in dry ether. How many different alkane products are formed, and what happens if $\text{Zn}$ is used instead of $\text{Na}$?

**Idea / Strategy:** Apply the Wurtz reaction formula for two different alkyl halides $\text{R}_1-\text{X}$ and $\text{R}_2-\text{X}$.

1. **Identify $\text{R}_1$ and $\text{R}_2$:** Let $\text{R}_1 = \text{CH}_3\text{CH}_2-$ and $\text{R}_2 = \text{CH}_3-$.
2. **Write all coupling combinations ($\text{R}_1-\text{R}_2$, $\text{R}_1-\text{R}_1$, $\text{R}_2-\text{R}_2$):**
   - Cross-coupling ($\text{R}_1-\text{R}_2$): $\text{CH}_3\text{CH}_2-\text{CH}_3$ (propane)
   - Self-coupling ($\text{R}_1-\text{R}_1$): $\text{CH}_3\text{CH}_2-\text{CH}_2\text{CH}_3$ (butane)
   - Self-coupling ($\text{R}_2-\text{R}_2$): $\text{CH}_3-\text{CH}_3$ (ethane)
3. **Metal substitution:** Three alkanes (ethane, propane, and butane) are formed along with $\text{NaBr}$. If $\text{Zn}$ is used in place of $\text{Na}$, the reaction is called **Frankland's reaction**.

### Example 4: Comparing Ease of Hydrolysis of Nitrochlorobenzenes

Which of the following compounds undergoes hydrolysis most easily:
(A) Chlorobenzene, (B) $p$-nitrochlorobenzene, (C) $2,4$-dinitrochlorobenzene, or (D) $2,4,6$-trinitrochlorobenzene?

**Idea / Strategy:** Count the *meta*-directing, electron-withdrawing nitro ($-\text{NO}_2$) groups on the ring; more $-\text{NO}_2$ groups accelerate nucleophilic aromatic substitution.

1. **Compare substituents:** Compound (A) has $0$ nitro groups, (B) has $1$, (C) has $2$, and (D) has $3$ nitro groups.
2. **Apply the reactivity rule:** Because more *meta*-directing ($-\text{NO}_2$) groups lead to a faster nucleophilic substitution reaction, **$2,4,6$-trinitrochlorobenzene (D)** undergoes hydrolysis most easily.

---

## Quick Formula Summary

| Quantity / Reaction | Formula / Scheme | Meaning / Outcome |
| :--- | :--- | :--- |
| Alkyne triple bond energy difference | $\Delta E \approx 226\text{ kJ}$ ($54\text{ kcal}$) | Extra bond energy of an alkyne triple bond over an alkene double bond |
| Alkyne halogenation | $\text{R}-\text{C}\equiv\text{C}-\text{R} \xrightarrow{\text{Br}_2/\text{CCl}_4} \text{trans-dihalide} \xrightarrow{\text{Br}_2/\text{CCl}_4} \text{tetrahalide}$ | *Anti* addition in both steps |
| Alkyne $+\text{HOX}$ | $\text{Alkyne} + \text{HOX} \rightarrow 90\%\text{ }\alpha,\alpha\text{-dihaloketone} + 10\%\text{ }\alpha\text{-haloketone}$ | Proceeds via an enol intermediate and gem-diol dehydration |
| Alkyne $+\text{HX}$ | $\text{R}-\text{C}\equiv\text{C}-\text{H} + 2\text{HX} \rightarrow \text{R}-\text{CX}_2-\text{CH}_3\text{ (major)}$ | Markovnikov addition in both steps; gem-dihalide major, vic-dihalide minor |
| Wurtz reaction | $\text{R}_1-\text{X} + 2\text{Na} + \text{X}-\text{R}_2 \xrightarrow{\text{Dry Ether, }\Delta} \text{R}_1-\text{R}_2 + \text{R}_1-\text{R}_1 + \text{R}_2-\text{R}_2 + 2\text{NaX}$ | Mixture of alkanes; using $\text{Zn}$ instead of $\text{Na}$ is Frankland's reaction |

---

## Common Mistakes and JEE Traps

1. **Expecting a single product from an unsymmetrical Wurtz reaction:**
   - **Wrong:** Thinking $\text{R}_1-\text{X} + 2\text{Na} + \text{X}-\text{R}_2$ gives only $\text{R}_1-\text{R}_2$.
   - **Right:** It produces a **mixture** of $\text{R}_1-\text{R}_2$, $\text{R}_1-\text{R}_1$, and $\text{R}_2-\text{R}_2$.
2. **Assuming $\text{HOX}$ stops at the $\alpha$-haloketone:**
   - **Wrong:** Writing the $\alpha$-haloketone as the major product when $\text{HOX}$ reacts with an alkyne.
   - **Right:** Two molecules of $\text{HOX}$ add via the enol and gem-diol to give the **$\alpha,\alpha$-dihaloketone (90%)** as the major product and the $\alpha$-haloketone (10%) as the minor product.
3. **Confusing geminal and vicinal dihalides in alkyne $+\text{HX}$ addition:**
   - **Wrong:** Forming a vicinal dihalide as the major product from $\text{R}-\text{C}\equiv\text{CH} + 2\text{HX}$.
   - **Right:** Both steps follow Markovnikov's rule, making the **gem-dihalide** the major product and the vicinal dihalide the minor product.
4. **Misreading the stereochemistry of Lindlar reduction followed by bromination:**
   - **Wrong:** Assuming $\text{D}_2/\text{Pd}/\text{CaCO}_3$ followed by $\text{Br}_2/\text{CCl}_4$ gives a *meso* compound instead of a $d/\ell$ mixture.
   - **Right:** $\text{D}_2/\text{Pd}/\text{CaCO}_3$ (*syn*) followed by $\text{Br}_2/\text{CCl}_4$ (*anti*) yields a **$d/\ell$ mixture**, the same stereochemical outcome as $\text{X}_2$ (*anti*) followed by $\text{D}_2$ (*syn*).

---

## Quick Check (Try It Yourself)

**Question 1:** When $\text{R}-\text{C}\equiv\text{C}-\text{H}$ reacts with $\text{HOX}$, what are the major and minor products, and what is the key intermediate?

<details>
<summary>Show Answer & Explanation</summary>

The **major product (90%)** is the **$\alpha,\alpha$-dihaloketone** ($\text{R}-\text{CO}-\text{CHX}_2$), and the **minor product (10%)** is the **$\alpha$-haloketone** ($\text{R}-\text{CO}-\text{CH}_2\text{X}$). The reaction proceeds through an **enol** intermediate ($\text{R}-\text{C}(\text{OH})=\text{C}(\text{X})-\text{H}$), which either tautomerizes to the minor $\alpha$-haloketone or adds a second equivalent of $\text{HOX}$ to form a gem-diol that loses $\text{H}_2\text{O}$ to give the major $\alpha,\alpha$-dihaloketone.

</details>

**Question 2:** What is the difference in reagents between the Wurtz reaction and Frankland's reaction?

<details>
<summary>Show Answer & Explanation</summary>

The Wurtz reaction uses **sodium ($\text{Na}$)** in dry ether ($\Delta$) to couple alkyl halides, whereas **Frankland's reaction** uses **zinc ($\text{Zn}$)** in place of sodium.

</details>

**Question 3:** Why does $2,4,6$-trinitrochlorobenzene undergo hydrolysis much more easily than chlorobenzene?

<details>
<summary>Show Answer & Explanation</summary>

It contains three *meta*-directing, electron-withdrawing nitro ($-\text{NO}_2$) groups on the aromatic ring. Having more *meta*-directing groups increases the ease of nucleophilic aromatic substitution, making hydrolysis fastest for $2,4,6$-trinitrochlorobenzene.

</details>

