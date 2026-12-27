## Introduction

Every time you see a non-stick pan, a medical anesthetic, or a pharmaceutical intermediate, you are looking at the result of turning simple hydrocarbons and alcohols into **haloalkanes** ($R\text{ }X$, where $X = \text{F}, \text{Cl}, \text{Br}, \text{I}$). Haloalkanes are among the most versatile building blocks in organic chemistry because the carbon–halogen bond is polarized and ready to undergo substitution or elimination to build more complex molecules.

Think of preparing a haloalkane like swapping a lock on a door. Sometimes you install a lock directly onto a blank frame (direct halogenation of alkanes), sometimes you replace an existing handle (converting an alcohol's $-\text{OH}$ group), and sometimes you swap a standard lock for a specialized one like a heavy-duty iodide or fluoride because installing the specialized lock directly is either too slow, reversible, or destructive (halogen exchange reactions).

**Prerequisites:** Before diving in, you should be comfortable with:
- Classifying carbons and alcohols as primary ($1^\circ$), secondary ($2^\circ$), or tertiary ($3^\circ$).
- Basic carbocation stability ($3^\circ > 2^\circ > 1^\circ$) and the idea of carbocation rearrangements (hydride and methyl shifts).
- The difference between unimolecular ($\text{S}_\text{N}1$) and bimolecular ($\text{S}_\text{N}2$) nucleophilic substitution.

---

## Direct Halogenation of Alkanes

Alkanes are relatively unreactive because they contain only strong, non-polar $\text{C C}$ and $\text{C H}$ $\sigma$-bonds. However, in the presence of ultraviolet light ($h\nu$) or heat, alkanes react directly with halogens ($X_2$) in a **free-radical substitution** reaction where a hydrogen atom is replaced by a halogen atom.

![Free-radical chlorination of methane under ultraviolet light](assets/methane-radical-chlorination.webp)
*Figure: Free-radical chlorination of methane initiated by ultraviolet light, illustrating direct halogenation of an alkane.*

$$
R\text{ }H + X_2 \xrightarrow{h\nu} R\text{ }X + HX
$$

### Reactivity of Hydrogens

Not all $\text{C H}$ bonds break at the same rate. When a hydrogen atom is abstracted during halogenation, a carbon radical is formed, and a more stable radical forms faster. Therefore, the reactivity of different types of hydrogen atoms toward replacement follows the order:

$$
\text{Tertiary } (3^\circ) \text{ hydrogen} > \text{Secondary } (2^\circ) \text{ hydrogen} > \text{Primary } (1^\circ) \text{ hydrogen}
$$

### Reactivity of Halogens and the Special Case of Iodination

The rate of halogenation also depends strongly on which halogen ($X_2$) you use. Fluorine reacts violently, while iodine reacts so sluggishly that the reaction actually runs backward:

$$
\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2
$$

Why is iodination problematic? The reaction of an alkane with $\text{I}_2$ is **reversible**:

$$
R\text{ }H + \text{I}_2 \rightleftharpoons R\text{ }\text{I} + \text{HI}
$$

The byproduct $\text{HI}$ is a strong reducing agent that reduces the newly formed alkyl iodide ($R\text{ }\text{I}$) back into the starting alkane ($R\text{ }H$). To drive iodination forward, the reaction must be carried out in the presence of an **oxidising agent** such as iodic acid ($\text{HIO}_3$) or nitric acid ($\text{HNO}_3$), which oxidises $\text{HI}$ back into $\text{I}_2$ and removes it from the equilibrium.

---

## Reaction of Alcohols with Hydrogen Halides

Alcohols ($R\text{ OH}$) are one of the most common starting materials for making haloalkanes. The $-\text{OH}$ group itself is a poor leaving group, so you cannot simply displace it with $X^-$ in neutral solution. Adding a hydrogen halide ($HX$) solves this problem by protonating the oxygen first, turning $-\text{OH}$ into water ($\text{H}_2\text{O}$), which is an excellent neutral leaving group.

### Step-by-Step Mechanism

### Step 1: Protonation of the Alcohol

The oxygen atom of the alcohol uses a lone pair to accept $H^+$ from $HX$, forming an unstable protonated alcohol intermediate:

$$
R\text{ CH}_2\text{ OH} + H\text{ }X \longrightarrow R\text{ CH}_2\text{ }\overset{\oplus}{\text{O}}\text{H}_2 + X^-
$$

### Step 2: Loss of Water to Form a Carbocation

Because $-\overset{\oplus}{\text{O}}\text{H}_2$ is a good leaving group, the $\text{C O}$ bond breaks to release $\text{H}_2\text{O}$, generating a **carbocation intermediate**:

$$
R\text{ CH}_2\text{ }\overset{\oplus}{\text{O}}\text{H}_2 \xrightarrow{-\text{H}_2\text{O}} R\text{ }\overset{\oplus}{\text{C}}\text{H}_2
$$

Because a carbocation intermediate is formed, **rearrangement** (via $H^-$ hydride shift or $\text{CH}_3^-$ methyl shift) can take place if it produces a more stable carbocation.

### Step 3: Nucleophilic Attack by Halide Ion

Finally, the halide ion ($X^-$) attacks the carbocation to yield the alkyl halide product:

$$
R\text{ }\overset{\oplus}{\text{C}}\text{H}_2 + X^- \longrightarrow R\text{ CH}_2\text{ }X
$$

### Role of Anhydrous Zinc Chloride

When using $\text{HCl}$ (especially with less reactive $1^\circ$ alcohols), the reaction does not proceed under normal conditions without a catalyst:

$$
\text{CH}_3\text{ CH}_2\text{ OH} + \text{HCl} \longrightarrow \text{No reaction}
$$

Adding anhydrous $\text{ZnCl}_2$ (or a small amount of $\text{H}_2\text{SO}_4$) makes the reaction work:

$$
\text{CH}_3\text{ CH}_2\text{ OH} + \text{HCl} \xrightarrow{\text{ZnCl}_2} \text{CH}_3\text{ CH}_2\text{ Cl} + \text{H}_2\text{O}
$$

$\text{ZnCl}_2$ plays two crucial roles here:
1. It acts as a **dehydrating agent**, absorbing $\text{H}_2\text{O}$ produced in the reaction so a good yield of alkyl halide is obtained.
2. It generates $H^+$ from $\text{HCl}$ by forming the $\text{ZnCl}_3^-$ complex ion:

$$
\text{HCl} + \text{ZnCl}_2 \longrightarrow \text{ZnCl}_3^- + H^+
$$

### Reactivity Orders for Alcohols and Hydrogen Halides

Because the rate-determining step involves carbocation formation, the reactivity of alcohols is directly proportional to the stability of the intermediate carbocation:

$$
\text{Reactivity of alcohols: } 3^\circ \text{ alcohol} > 2^\circ \text{ alcohol} > 1^\circ \text{ alcohol}
$$

For the hydrogen halide ($HX$), reactivity increases as the $\text{H }X$ bond becomes weaker and the halide ion becomes a better leaving group / stronger acid:

$$
\text{Reactivity of } HX\text{: } \text{HI} > \text{HBr} > \text{HCl}
$$

$\text{HI}$ reacts readily with $1^\circ$, $2^\circ$, and $3^\circ$ alcohols. However, there is a major catch with $\text{HI}$: after forming $R\text{ I}$, excess $\text{HI}$ reduces the alkyl iodide to an **alkane** ($R\text{ H}$) and $\text{I}_2$:

$$
R\text{ OH} + \text{HI} \longrightarrow R\text{ I} \xrightarrow{\text{HI}} R\text{ H} + \text{I}_2
$$

Thus, the final product with excess $\text{HI}$ is an alkane ($R\text{ H}$), not $R\text{ I}$.

### The Lucas Reagent Turbidity Test

A mixture of concentrated $\text{HCl}$ and anhydrous $\text{ZnCl}_2$ is called **Lucas reagent**. Because alcohols are soluble in Lucas reagent while the resulting alkyl chlorides are insoluble, the formation of the alkyl chloride appears as cloudiness (**turbidity**). The time required for turbidity to appear distinguishes $1^\circ$, $2^\circ$, and $3^\circ$ alcohols:

| Alcohol Class | Intermediate Stability | Time to Give Turbidity |
| :--- | :--- | :--- |
| $3^\circ$ alcohol | Most stable ($3^\circ$ carbocation) | $1\text{ min}$ |
| $2^\circ$ alcohol | Moderately stable ($2^\circ$ carbocation) | $5\text{ min}$ |
| $1^\circ$ alcohol | Least stable ($1^\circ$ carbocation) | $30\text{ min}$ |

---

## Action of Phosphorus Halides on Alcohols

If your alcohol has a branched carbon skeleton, reacting it with $HX$ can scramble the structure via carbocation rearrangement. To convert an alcohol into a haloalkane **without any rearrangement**, you can use **phosphorus halides** ($\text{PCl}_5$, $\text{PCl}_3$, $\text{PBr}_3$, or $\text{PI}_3$).

Phosphorus halides are prepared by treating red phosphorus with the corresponding halogen. Because $\text{PBr}_3$ and $\text{PI}_3$ are less stable, they are generated in situ using a mixture of red phosphorus and the halogen: $(\text{P} + \text{Br}_2)$ for bromides or $(\text{P} + \text{I}_2)$ for iodides.

The balanced equations for all four phosphorus halides are:

$$
R\text{ OH} + \text{PCl}_5 \longrightarrow R\text{ Cl} + \text{POCl}_3 + \text{HCl}
$$

$$
3R\text{ OH} + \text{PCl}_3 \longrightarrow 3R\text{ Cl} + \text{H}_3\text{PO}_3
$$

$$
3R\text{ OH} + \text{PBr}_3 \longrightarrow 3R\text{ Br} + \text{H}_3\text{PO}_3
$$

$$
3R\text{ OH} + \text{PI}_3 \longrightarrow 3R\text{ I} + \text{H}_3\text{PO}_3
$$

**Key advantage:** These reactions do **not** involve a carbocation intermediate, so they are completely **free from carbocation rearrangement**.

```mermaid
flowchart TD
    A["Alcohol (R-OH)"] -->|"HX / ZnCl2"| B["Carbocation Intermediate"]
    B -->|"H- or CH3- shift possible"| C["Rearranged or Unrearranged R-X"]
    A -->|"PCl5, PCl3, P+Br2, or P+I2"| D["No Carbocation Intermediate"]
    D --> E["Unrearranged R-X (Clean Substitution)"]
```

---

## Finkelstein Reaction (Synthesis of Alkyl Iodides)

Because reacting alcohols with $\text{HI}$ reduces $R\text{ I}$ to an alkane ($R\text{ H}$), alkyl iodides are best prepared by **halogen exchange** in the **Finkelstein reaction**. In this reaction, an alkyl chloride ($R\text{ Cl}$) or alkyl bromide ($R\text{ Br}$) is treated with sodium iodide ($\text{NaI}$) in **acetone**:

![General scheme of the Finkelstein halogen exchange reaction in acetone](assets/finkelstein-reaction.webp)
*Figure: General Finkelstein reaction scheme showing halogen exchange with NaI in acetone.*

$$
R\text{ Br} + \text{NaI} \xrightarrow{\text{Acetone}} R\text{ I} + \text{NaBr}\downarrow
$$

### Why Acetone Is Essential

Acetone is chosen as the solvent because **$\text{NaI}$ is soluble in acetone**, whereas **$\text{NaBr}$ and $\text{NaCl}$ are insoluble in acetone** and precipitate out of solution. By removing $\text{NaBr}$ or $\text{NaCl}$ as a solid precipitate, Le Chatelier's principle drives the reaction forward and eliminates any possibility of the reverse reaction.

### Stereochemistry and the SN2 Mechanism

The Finkelstein reaction proceeds by a concerted **$\text{S}_\text{N}2$ mechanism**. Because $\text{S}_\text{N}2$ reactions are sensitive to steric hindrance, the reaction is restricted to **$1^\circ$ and $2^\circ$ alkyl halides** ($R\text{ }X$); $3^\circ$ alkyl halides do not work.

![Generic SN2 reaction mechanism showing backside attack, transition state, and inversion of stereochemistry](assets/sn2-inversion-mechanism.webp)
*Figure: Concerted SN2 mechanism with backside attack and inversion of configuration, as seen in Finkelstein and Swarts reactions.*

In addition, because the nucleophile ($\text{I}^-$) attacks from the side opposite the leaving group, $2^\circ$ chiral substrates undergo **inversion of configuration**. For example:
- Benzyl bromide reacts smoothly to give benzyl iodide:

$$
\text{Ph CH}_2\text{ Br} + \text{NaI} \xrightarrow{\text{Acetone}} \text{Ph CH}_2\text{ I} + \text{NaBr}\downarrow
$$

- A chiral deuterated bromide such as $\text{CH}_3\text{ CH(D) Br}$ reacts with $\text{NaI}$ in acetone to give the inverted iodide $\text{CH}_3\text{ CH(D) I}$ along with $\text{NaBr}\downarrow$.

---

## Swarts Reaction (Synthesis of Alkyl Fluorides)

Direct fluorination of alkanes with $\text{F}_2$ is too violent, and $\text{HF}$ does not easily convert alcohols to alkyl fluorides. Therefore, alkyl fluorides ($R\text{ F}$) are best synthesized using the **Swarts reaction**, which is another halogen exchange method.

In the Swarts reaction, an alkyl chloride or alkyl bromide (or even an alkyl iodide) is heated in the presence of a **metallic fluoride** such as $\text{AgF}$, $\text{Hg}_2\text{F}_2$, $\text{CoF}_2$, or $\text{SbF}_3$:

$$
\text{CH}_3\text{ }X + \text{AgF} \xrightarrow{\Delta} \text{CH}_3\text{ F} + \text{Ag}X \quad (X = \text{Cl}, \text{Br}, \text{I})
$$

In a polar aprotic solvent, $\text{F}^-$ acts as a good nucleophile, so the Swarts reaction proceeds via an **$\text{S}_\text{N}2$ mechanism**.

---

## Worked Examples

### Example 1: Direct Halogenation Selectivity and Iodination Conditions

**Idea / Strategy:** Identify the degree ($1^\circ$, $2^\circ$, $3^\circ$) of each hydrogen in the alkane to predict which is replaced fastest, and recall why iodination needs an oxidising agent.

Consider the monohalogenation of 2-methylpropane, $(\text{CH}_3)_3\text{CH}$, with $\text{Cl}_2$ under $h\nu$, and compare it with treating an alkane with $\text{I}_2$ under $h\nu$.

1. In 2-methylpropane, there are nine $1^\circ$ hydrogens (on the three $-\text{CH}_3$ groups) and one $3^\circ$ hydrogen (on the central $-\text{CH}-$ carbon).
2. Because the reactivity order of hydrogens in direct halogenation is $3^\circ > 2^\circ > 1^\circ$, the single $3^\circ$ hydrogen is much more reactive toward radical abstraction than any individual $1^\circ$ hydrogen.
3. If the same alkane is treated with $\text{I}_2$ alone under $h\nu$, the reaction is reversible and stops quickly because the $\text{HI}$ byproduct reduces $R\text{ I}$ back to $R\text{ H}$. Adding an oxidising agent like $\text{HIO}_3$ or $\text{HNO}_3$ oxidises $\text{HI}$ back to $\text{I}_2$, allowing iodination to proceed.

### Example 2: Avoiding Rearrangement When Converting an Alcohol

**Idea / Strategy:** Check whether the alcohol forms a carbocation that can rearrange under $HX$ conditions, and select a phosphorus halide if you need to preserve the carbon skeleton.

Suppose you want to convert 3-methylbutan-2-ol, $(\text{CH}_3)_2\text{CH CH(OH) CH}_3$, into 2-bromo-3-methylbutane without skeletal rearrangement.

1. If you use $\text{HBr}$, protonation of $-\text{OH}$ followed by loss of $\text{H}_2\text{O}$ generates a $2^\circ$ carbocation, $(\text{CH}_3)_2\text{CH }\overset{\oplus}{\text{C}}\text{H CH}_3$.
2. A $1,2$-hydride shift ($H^-$ shift) converts this $2^\circ$ carbocation into a more stable $3^\circ$ carbocation, $(\text{CH}_3)_2\overset{\oplus}{\text{C}}\text{ CH}_2\text{CH}_3$, leading to the rearranged product 2-bromo-2-methylbutane.
3. To prevent this rearrangement, treat the alcohol with $\text{PBr}_3$ (or $\text{P} + \text{Br}_2$):

$$
3(\text{CH}_3)_2\text{CH CH(OH) CH}_3 + \text{PBr}_3 \longrightarrow 3(\text{CH}_3)_2\text{CH CH(Br) CH}_3 + \text{H}_3\text{PO}_3
$$

Because no carbocation intermediate is formed, you obtain pure 2-bromo-3-methylbutane.

### Example 3: Choosing the Right Reagent for Alkyl Iodides and Fluorides

**Idea / Strategy:** Match the target halogen ($\text{I}$ or $\text{F}$) to the appropriate halogen exchange reaction and verify the substrate class ($1^\circ$ or $2^\circ$ for $\text{S}_\text{N}2$).

Predict the products and explain the driving force for each of the following reactions:

1. $\text{Ph CH}_2\text{ Br} + \text{NaI} \xrightarrow{\text{Acetone}}$
   - **Reaction:** Finkelstein reaction ($\text{S}_\text{N}2$ on a $1^\circ$ benzylic bromide).
   - **Product:** $\text{Ph CH}_2\text{ I} + \text{NaBr}\downarrow$.
   - **Driving force:** $\text{NaI}$ dissolves in acetone while $\text{NaBr}$ precipitates out, preventing the reverse reaction.

2. $\text{CH}_3\text{CH}_2\text{ Cl} + \text{AgF} \xrightarrow{\Delta}$
   - **Reaction:** Swarts reaction ($\text{S}_\text{N}2$ on a $1^\circ$ alkyl chloride).
   - **Product:** $\text{CH}_3\text{CH}_2\text{ F} + \text{AgCl}$.
   - **Mechanism:** Heating with $\text{AgF}$ (a metallic fluoride) exchanges $\text{Cl}$ for $\text{F}$ via $\text{S}_\text{N}2$.

---

## Quick Formula Summary

| Quantity / Reaction | Formula / Order | Meaning / Conditions |
| :--- | :--- | :--- |
| Direct halogenation | $R\text{ H} + X_2 \xrightarrow{h\nu} R\text{ }X + HX$ | Radical substitution; $H$ reactivity $3^\circ > 2^\circ > 1^\circ$; $X_2$ reactivity $\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$ |
| Iodination oxidising agents | $\text{HIO}_3$ or $\text{HNO}_3$ | Oxidises $\text{HI}$ back to $\text{I}_2$ to prevent reverse reaction |
| Lucas reagent | $\text{HCl} + \text{ZnCl}_2$ | Turbidity in $1\text{ min}$ ($3^\circ$), $5\text{ min}$ ($2^\circ$), $30\text{ min}$ ($1^\circ$); $\text{HCl} + \text{ZnCl}_2 \rightarrow \text{ZnCl}_3^- + H^+$ |
| Alcohol and $HX$ reactivity | $3^\circ > 2^\circ > 1^\circ$ (alcohol); $\text{HI} > \text{HBr} > \text{HCl}$ ($HX$) | Proceeds via carbocation; $\text{HI}$ reduces $R\text{ I}$ to $R\text{ H} + \text{I}_2$ |
| Phosphorus halides | $R\text{ OH} + \text{PCl}_5 \rightarrow R\text{ Cl} + \text{POCl}_3 + \text{HCl}$; $3R\text{ OH} + \text{P}X_3 \rightarrow 3R\text{ }X + \text{H}_3\text{PO}_3$ | Use $\text{P} + \text{Br}_2$ or $\text{P} + \text{I}_2$ for $\text{Br}/\text{I}$; free from carbocation rearrangement |
| Finkelstein reaction | $R\text{ Cl}/R\text{ Br} + \text{NaI} \xrightarrow{\text{Acetone}} R\text{ I} + \text{NaCl}/\text{NaBr}\downarrow$ | $\text{S}_\text{N}2$ ($1^\circ$ and $2^\circ$ $RX$ only); $\text{NaCl}/\text{NaBr}$ precipitate in acetone |
| Swarts reaction | $\text{CH}_3\text{ }X + \text{AgF} \xrightarrow{\Delta} \text{CH}_3\text{ F} + \text{Ag}X$ | Metallic fluorides ($\text{AgF}, \text{Hg}_2\text{F}_2, \text{CoF}_2, \text{SbF}_3$); $\text{S}_\text{N}2$ |

---

## Common Mistakes and JEE Traps

1. **Expecting $R\text{ I}$ as the final product when heating an alcohol with excess $\text{HI}$**
   - **Wrong:** $R\text{ OH} + \text{HI} \longrightarrow R\text{ I}$ (stopping there).
   - **Right:** $\text{HI}$ is a strong reducing agent and reduces $R\text{ I}$ further to the alkane $R\text{ H} + \text{I}_2$. Use the Finkelstein reaction to prepare alkyl iodides cleanly.

2. **Ignoring carbocation rearrangement in alcohol + $HX$ reactions**
   - **Wrong:** Assuming $R\text{ OH} + \text{HCl}$ always places $-\text{Cl}$ on the exact carbon that held $-\text{OH}$.
   - **Right:** Alcohol + $HX$ forms a carbocation intermediate, so $H^-$ or $\text{CH}_3^-$ shifts can occur. Use $\text{PCl}_5$, $\text{PCl}_3$, $\text{P} + \text{Br}_2$, or $\text{P} + \text{I}_2$ when you must avoid rearrangement.

3. **Using a $3^\circ$ alkyl halide in the Finkelstein reaction**
   - **Wrong:** Applying $\text{NaI}$ in acetone to $( \text{CH}_3 )_3\text{C Br}$ expecting $\text{S}_\text{N}2$ exchange.
   - **Right:** Finkelstein proceeds strictly by $\text{S}_\text{N}2$ and is restricted to $1^\circ$ and $2^\circ$ alkyl halides.

4. **Forgetting why acetone is used in the Finkelstein reaction**
   - **Wrong:** Thinking acetone is just an arbitrary polar solvent.
   - **Right:** Acetone dissolves $\text{NaI}$ but not $\text{NaCl}$ or $\text{NaBr}$, causing $\text{NaCl}/\text{NaBr}$ to precipitate out and prevent the reverse reaction.

---

## Quick Check (Try It Yourself)

### Question 1
An unknown alcohol gives turbidity with Lucas reagent ($\text{HCl} + \text{ZnCl}_2$) in $5\text{ minutes}$ at room temperature. What class of alcohol is it, and why does it react faster than a $1^\circ$ alcohol?

<details>
<summary>Show Answer & Explanation</summary>

It is a **$2^\circ$ (secondary) alcohol**.

- In the Lucas test, $3^\circ$ alcohols give turbidity in $1\text{ min}$, $2^\circ$ alcohols in $5\text{ min}$, and $1^\circ$ alcohols in $30\text{ min}$.
- The reaction rate depends on the stability of the intermediate carbocation ($3^\circ > 2^\circ > 1^\circ$), so a $2^\circ$ alcohol forms a more stable carbocation than a $1^\circ$ alcohol and reacts faster.

</details>

### Question 2
When $(R)$-2-bromobutane (a $2^\circ$ chiral bromide) is treated with $\text{NaI}$ in dry acetone, what happens to the stereochemistry at the chiral center, and why does the reaction go to completion?

<details>
<summary>Show Answer & Explanation</summary>

The reaction is a **Finkelstein reaction**, which proceeds via an **$\text{S}_\text{N}2$ mechanism**.

- Because $\text{I}^-$ attacks from the side opposite the leaving $\text{Br}^-$ group, the chiral center undergoes **inversion of configuration** (giving $(S)$-2-iodobutane).
- The reaction goes to completion because $\text{NaI}$ is soluble in acetone while $\text{NaBr}$ is insoluble and precipitates out, preventing the reverse reaction.

</details>

### Question 3
Why is direct iodination of methane with $\text{I}_2$ under $h\nu$ ineffective without $\text{HIO}_3$ or $\text{HNO}_3$, and why is treating an alcohol with $\text{PI}_3$ (or $\text{P} + \text{I}_2$) preferred over $\text{HI}$ for making alkyl iodides?

<details>
<summary>Show Answer & Explanation</summary>

1. Direct iodination ($R\text{ H} + \text{I}_2 \rightleftharpoons R\text{ I} + \text{HI}$) is **reversible**; $\text{HIO}_3$ or $\text{HNO}_3$ is needed to oxidise the $\text{HI}$ byproduct back into $\text{I}_2$.
2. When converting an alcohol with $\text{HI}$, excess $\text{HI}$ reduces the formed $R\text{ I}$ to an alkane ($R\text{ H} + \text{I}_2$). Using $\text{PI}_3$ ($\text{P} + \text{I}_2$) avoids both this reduction and carbocation rearrangement.

</details>

