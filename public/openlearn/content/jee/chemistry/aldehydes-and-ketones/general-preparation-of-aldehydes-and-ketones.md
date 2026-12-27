## Introduction

Aldehydes and ketones sit at the heart of organic synthesis and everyday chemistry. From the pungent preservative formalin (a $40\%$ aqueous solution of formaldehyde) and industrial solvents like acetone and ethyl methyl ketone, to familiar fragrances and flavours such as benzaldehyde, vanillin, and camphor, carbonyl compounds appear across laboratories, manufacturing, and daily life. Because the carbonyl group ($\text{C}=\text{O}$) is strongly polarised, it serves as a versatile launchpad for building more complex molecules.

Think of preparing aldehydes and ketones like tailoring a key from different raw blanks: sometimes you split a longer carbon chain cleanly at a double bond (like cutting a ribbon in two with molecular scissors), sometimes you add water across a triple bond and let the atoms rearrange into a more stable carbonyl form, and other times you gently remove hydrogen from an alcohol without pushing the oxidation too far.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Identifying primary ($1^\circ$), secondary ($2^\circ$), and tertiary ($3^\circ$) alcohols.
- Recognising alkenes ($\text{C}=\text{C}$), alkynes ($\text{C}\equiv\text{C}$), and carbonyl functional groups ($\text{-CHO}$ for aldehydes and $\text{-CO-}$ for ketones).
- Basic reaction concepts such as hydration, oxidation, and keto–enol tautomerism.

---

## Ozonolysis of Alkenes

![Reaction scheme showing ozonolysis of an alkene to carbonyl compounds](assets/ozonolysis-alkenes-svg.webp)
*Figure: General ozonolysis of an alkene with ozone followed by reductive cleavage to yield aldehydes or ketones.*

### Why Ozonolysis Works and What It Tells Us

Ozonolysis is both a preparative method for aldehydes and ketones and a diagnostic tool used to **locate the exact position of a carbon–carbon double bond** ($\text{C}=\text{C}$) in an unknown alkene.

When ozone ($\text{O}_3$) reacts with an alkene, it inserts across the $\text{C}=\text{C}$ bond to form a cyclic intermediate called an **ozonide**. Treating this ozonide with zinc and water ($\text{Zn}/\text{H}_2\text{O}$) cleaves it cleanly, replacing the $\text{C}=\text{C}$ double bond with two $\text{C}=\text{O}$ double bonds. A helpful mental shortcut is to imagine slicing the $\text{C}=\text{C}$ bond down the middle and capping each half with an oxygen atom.

- **Unbranched alkene carbons** (where the double-bonded carbon is attached to at least one hydrogen, e.g., $-\text{CH}=$) yield **aldehydes**.
- **Branched alkene carbons** (where the double-bonded carbon is attached to two alkyl groups, e.g., $-\text{C}(\text{R})=$) yield **ketones**.

### Step-by-Step General Equations

For a terminal unbranched alkene ($\text{R}-\text{CH}=\text{CH}_2$):

$$
\text{R}-\text{CH}=\text{CH}_2 + \text{O}_3 \longrightarrow \text{Ozonide} \xrightarrow{\text{Zn}/\text{H}_2\text{O}} \text{R}-\text{CHO} + \text{HCHO}
$$

For a terminal branched alkene ($\text{R}_2\text{C}=\text{CH}_2$):

$$
\text{R}_2\text{C}=\text{CH}_2 + \text{O}_3 \longrightarrow \text{Ozonide} \xrightarrow{\text{Zn}/\text{H}_2\text{O}} \text{R}_2\text{C}=\text{O} + \text{HCHO}
$$

---

## Kucherov Reaction (Hydration of Alkynes)

![Hydration of alkynes showing enol intermediate and tautomerisation to carbonyl compounds](assets/hydration-alkynes.webp)
*Figure: Kucherov hydration of alkynes via an enol intermediate followed by tautomerisation to an aldehyde or ketone.*

### Intuition: Adding Water Across a Triple Bond

An alkyne ($\text{C}\equiv\text{C}$) has two $\pi$ bonds, making it electron-rich, yet less reactive toward simple acid-catalysed hydration than alkenes. By using **dilute $\text{H}_2\text{SO}_4$** together with **$1\%\ \text{HgSO}_4$** at **$60\text{--}80^\circ\text{C}$**, water adds across the triple bond in a process known as the **Kucherov reaction**.

The immediate product of adding $\text{H}-\text{OH}$ to a triple bond is an **enol** (a molecule with an $-\text{OH}$ group attached directly to a $\text{C}=\text{C}$ double bond). Enols are generally unstable and rapidly rearrange by **tautomerisation** (a proton shift accompanied by $\pi$-bond migration) into the much more stable carbonyl compound.

### Acetylene vs. Higher Alkynes

1. **Ethyne (acetylene)** is the only alkyne that yields an **aldehyde** (acetaldehyde):

$$
\text{CH}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{dil. }\text{H}_2\text{SO}_4,\ 1\%\ \text{HgSO}_4,\ 60\text{--}80^\circ\text{C}} [\text{H}_2\text{C}=\text{CH}-\text{OH}] \xrightarrow{\text{Tautomerisation}} \text{CH}_3-\text{CHO}
$$

2. **All other alkynes** (such as propyne) add water according to Markovnikov's rule (the $-\text{OH}$ attaches to the more substituted carbon), so tautomerisation yields a **ketone**:

$$
\text{CH}_3-\text{C}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{dil. }\text{H}_2\text{SO}_4,\ 1\%\ \text{HgSO}_4,\ 60\text{--}80^\circ\text{C}} \text{CH}_3-\text{C}(\text{OH})=\text{CH}_2 \xrightarrow{\text{Tautomerisation}} \text{CH}_3-\text{CO}-\text{CH}_3
$$

---

## Oxidative Cleavage of 1,2-Diols with Periodic Acid

![Oxidative cleavage of a 1,2-diol using periodic acid (HIO4)](content/jee/chemistry/oxidation/assets/malaprade-reaction.webp)
*Figure: Periodic acid (Malaprade) oxidative cleavage of a vicinal 1,2-diol into carbonyl compounds.*

### Intuition: Breaking the Bond Between Adjacent Hydroxyl Groups

When two $-\text{OH}$ groups sit on adjacent carbons (a **1,2-diol** or **vicinal diol**), **periodic acid ($\text{HIO}_4$)** acts like a selective chemical scalpel. It cleaves the $\text{C}-\text{C}$ bond directly between the two $-\text{OH}$-bearing carbons and oxidises each carbon to a carbonyl group ($\text{C}=\text{O}$), while $\text{HIO}_4$ itself is reduced to iodic acid ($\text{HIO}_3$) and water ($\text{H}_2\text{O}$).

Just as with ozonolysis, the substitution pattern on each carbon decides the product:
- A $-\text{CH}(\text{OH})-$ carbon becomes an **aldehyde** ($-\text{CHO}$).
- A $-\text{C}(\text{R})(\text{OH})-$ carbon becomes a **ketone** ($-\text{CO}-\text{R}$).

### Reaction Equations

For a vicinal diol with secondary alcohol carbons:

$$
\text{R}-\text{CH}(\text{OH})-\text{CH}(\text{OH})-\text{R}' + \text{HIO}_4 \longrightarrow \text{RCHO} + \text{R}'\text{CHO} + \text{HIO}_3 + \text{H}_2\text{O}
$$

For a vicinal diol with fully substituted (tertiary) alcohol carbons:

$$
\text{R}_2\text{C}(\text{OH})-\text{C}(\text{OH})\text{R}\text{R}' + \text{HIO}_4 \longrightarrow \text{R}_2\text{C}=\text{O} + \text{R}-\text{CO}-\text{R}' + \text{HIO}_3 + \text{H}_2\text{O}
$$

---

## Oxidation of Alcohols

![Oxidation of primary and secondary alcohols to aldehydes and ketones](assets/alcohol-oxidation-svg.webp)
*Figure: Conversion of primary alcohols to aldehydes and secondary alcohols to ketones.*

### Choosing the Right Oxidising Agent

Oxidising an alcohol removes two hydrogen atoms (one from $-\text{OH}$ and one from the $\alpha$-carbon) to form a $\text{C}=\text{O}$ double bond. However, **primary ($1^\circ$) alcohols** require special care: strong aqueous oxidising agents can over-oxidise the newly formed aldehyde all the way to a carboxylic acid.

To stop cleanly at the aldehyde stage, we use **PCC (pyridinium chlorochromate)**, a mild and selective reagent:

$$
\text{R}-\text{CH}_2\text{OH} \xrightarrow{\text{PCC}} \text{R}-\text{CHO}
$$

For **secondary ($2^\circ$) alcohols**, over-oxidation to a carboxylic acid is not an issue under standard conditions because the carbonyl carbon has no $\text{C}-\text{H}$ bond left to oxidise. Stronger chromium(VI) reagents such as **$\text{CrO}_3$** or **$\text{K}_2\text{Cr}_2\text{O}_7$** cleanly give **ketones**:

$$
\text{R}_2\text{CH}-\text{OH} \xrightarrow{\text{CrO}_3\text{ or }\text{K}_2\text{Cr}_2\text{O}_7} \text{R}_2\text{C}=\text{O}
$$

---

## Catalytic Dehydrogenation of Alcohols

### Intuition: Stripping $\text{H}_2$ Over Heated Copper or Silver

Instead of using an oxidising reagent in solution, we can pass **alcohol vapours** over a heated heavy-metal catalyst **copper ($\text{Cu}$) or silver ($\text{Ag}$) at $300^\circ\text{C}$**. For $1^\circ$ and $2^\circ$ alcohols, this removes a molecule of hydrogen gas ($\text{H}_2$), a process called **dehydrogenation**.

What happens to a **$3^\circ$ alcohol**? Because its $\alpha$-carbon has **no hydrogen atom**, dehydrogenation cannot occur. Instead, at $300^\circ\text{C}$ over heated $\text{Cu}$, a $3^\circ$ alcohol undergoes **dehydration** (loss of $\text{H}_2\text{O}$) to form an **alkene**.

| Alcohol Class | Reagent & Conditions | Process | Major Product |
| :--- | :--- | :--- | :--- |
| $1^\circ$ alcohol ($\text{RCH}_2\text{OH}$) | $\text{Cu}$ or $\text{Ag}$, $300^\circ\text{C}$ ($-\text{H}_2$) | Dehydrogenation | Aldehyde ($\text{R}-\text{CH}=\text{O}$) + $\text{H}_2$ |
| $2^\circ$ alcohol ($\text{R}_2\text{CHOH}$) | $\text{Cu}$ or $\text{Ag}$, $300^\circ\text{C}$ ($-\text{H}_2$) | Dehydrogenation | Ketone ($\text{R}_2\text{C}=\text{O}$) + $\text{H}_2$ |
| $3^\circ$ alcohol ($\text{R}_3\text{COH}$) | $\text{Cu}$ or $\text{Ag}$, $300^\circ\text{C}$ ($-\text{H}_2\text{O}$) | Dehydration | Alkene |

```mermaid
flowchart TD
    A["Alcohol Vapour + Heated Cu or Ag at 300 C"] --> B{"Alcohol Class?"}
    B -->|"1 degree alcohol"| C["Dehydrogenation (-H2) -> Aldehyde"]
    B -->|"2 degree alcohol"| D["Dehydrogenation (-H2) -> Ketone"]
    B -->|"3 degree alcohol"| E["Dehydration (-H2O) -> Alkene"]
```

---

## Worked Examples

### Example 1: Predicting Products of Reductive Ozonolysis

An alkene with formula $\text{CH}_3-\text{C}(\text{CH}_3)=\text{CH}-\text{CH}_3$ undergoes ozonolysis with $\text{O}_3$ followed by $\text{Zn}/\text{H}_2\text{O}$. Identify the two carbonyl products.

**Idea / Strategy:** Cleave the $\text{C}=\text{C}$ double bond and attach an oxygen atom ($=\text{O}$) to each of the two doubly bonded carbons. Then classify each fragment based on whether it is branched or unbranched.

**Step 1:** Locate the $\text{C}=\text{C}$ bond in 2-methylbut-2-ene:

$$
\text{CH}_3-\text{C}(\text{CH}_3)=\text{CH}-\text{CH}_3
$$

**Step 2:** Split the molecule at the double bond into two fragments:
- Left carbon (branched): $\text{CH}_3-\text{C}(\text{CH}_3)=$
- Right carbon (unbranched): $=\text{CH}-\text{CH}_3$

**Step 3:** Cap each fragment with $=\text{O}$ after $\text{O}_3$ and $\text{Zn}/\text{H}_2\text{O}$ workup:
- Left fragment becomes a **ketone**: $\text{CH}_3-\text{CO}-\text{CH}_3$ (propanone / acetone).
- Right fragment becomes an **aldehyde**: $\text{CH}_3-\text{CHO}$ (ethanal / acetaldehyde).

---

### Example 2: Choosing Between Acetylene and Propyne in the Kucherov Reaction

You want to prepare propanone ($\text{CH}_3\text{COCH}_3$) in one step using dil. $\text{H}_2\text{SO}_4$ and $1\%\ \text{HgSO}_4$ at $60\text{--}80^\circ\text{C}$. Which alkyne should you start with, and what intermediate forms before the final product?

**Idea / Strategy:** In the Kucherov reaction, ethyne gives acetaldehyde, whereas terminal alkynes with three or more carbons add water to the internal carbon and tautomerise to ketones.

**Step 1:** Select **propyne** ($\text{CH}_3-\text{C}\equiv\text{CH}$) as the starting alkyne.

**Step 2:** Hydrate the triple bond with dil. $\text{H}_2\text{SO}_4$ and $1\%\ \text{HgSO}_4$ at $60\text{--}80^\circ\text{C}$ to form the enol intermediate:

$$
\text{CH}_3-\text{C}\equiv\text{CH} + \text{H}_2\text{O} \longrightarrow \text{CH}_3-\text{C}(\text{OH})=\text{CH}_2
$$

**Step 3:** The enol undergoes rapid tautomerisation to yield propanone:

$$
\text{CH}_3-\text{C}(\text{OH})=\text{CH}_2 \xrightarrow{\text{Tautomerisation}} \text{CH}_3-\text{CO}-\text{CH}_3
$$

---

### Example 3: Oxidative Cleavage of a Mixed 1,2-Diol with Periodic Acid

Predict the complete products when $\text{CH}_3-\text{CH}(\text{OH})-\text{C}(\text{OH})(\text{CH}_3)_2$ reacts with $1\text{ mol}$ of $\text{HIO}_4$.

**Idea / Strategy:** Break the $\text{C}-\text{C}$ bond between the two $-\text{OH}$-bearing carbons, convert each $-\text{C}(\text{OH})-$ unit into a $\text{C}=\text{O}$ group, and include the inorganic byproducts $\text{HIO}_3$ and $\text{H}_2\text{O}$.

**Step 1:** Identify the two adjacent $-\text{OH}$-bearing carbons:
- Left carbon: $\text{CH}_3-\text{CH}(\text{OH})-$ (secondary carbon with one $\text{H}$)
- Right carbon: $-\text{C}(\text{OH})(\text{CH}_3)_2$ (tertiary carbon with no $\text{H}$)

**Step 2:** Cleave the $\text{C}-\text{C}$ bond between them:
- Left carbon oxidises to an aldehyde: $\text{CH}_3\text{CHO}$ (ethanal).
- Right carbon oxidises to a ketone: $(\text{CH}_3)_2\text{C}=\text{O}$ (propanone).

**Step 3:** Write the balanced equation with periodic acid byproducts:

$$
\text{CH}_3-\text{CH}(\text{OH})-\text{C}(\text{OH})(\text{CH}_3)_2 + \text{HIO}_4 \longrightarrow \text{CH}_3\text{CHO} + \text{CH}_3\text{COCH}_3 + \text{HIO}_3 + \text{H}_2\text{O}
$$

---

### Example 4: Selective Conversion of Alcohols Using PCC vs. Heated Copper

Predict the organic products when (a) propan-1-ol is treated with PCC, and (b) 2-methylpropan-2-ol ($3^\circ$ alcohol) is passed over heated $\text{Cu}$ at $300^\circ\text{C}$.

**Idea / Strategy:** Match the alcohol class to the reagent: PCC stops $1^\circ$ alcohols at aldehydes, whereas heated $\text{Cu}$ at $300^\circ\text{C}$ dehydrates $3^\circ$ alcohols to alkenes instead of dehydrogenating them.

**Step 1 (Part a):** Propan-1-ol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$) is a $1^\circ$ alcohol. PCC oxidises it selectively to propanal:

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{OH} \xrightarrow{\text{PCC}} \text{CH}_3\text{CH}_2\text{CHO}
$$

**Step 2 (Part b):** 2-Methylpropan-2-ol ($(\text{CH}_3)_3\text{COH}$) is a $3^\circ$ alcohol with no $\alpha$-hydrogen. Passing its vapours over heated $\text{Cu}$ at $300^\circ\text{C}$ causes dehydration ($-\text{H}_2\text{O}$) rather than dehydrogenation, giving 2-methylpropene:

$$
(\text{CH}_3)_3\text{COH} \xrightarrow{\text{Cu},\ 300^\circ\text{C}} (\text{CH}_3)_2\text{C}=\text{CH}_2 + \text{H}_2\text{O}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Reductive ozonolysis | $\text{R}-\text{CH}=\text{CH}_2 + \text{O}_3 \xrightarrow{\text{Zn}/\text{H}_2\text{O}} \text{RCHO} + \text{HCHO}$ | Cleaves $\text{C}=\text{C}$; locates double bond; branched $\text{C}$ gives ketone |
| Kucherov reaction | $\text{RC}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{dil. }\text{H}_2\text{SO}_4,\ 1\%\ \text{HgSO}_4,\ 60\text{--}80^\circ\text{C}} \text{RCOCH}_3$ | Hydration + enol tautomerisation ($\text{HC}\equiv\text{CH}$ gives $\text{CH}_3\text{CHO}$) |
| Periodic acid cleavage | $\text{RCH}(\text{OH})\text{CH}(\text{OH})\text{R}' + \text{HIO}_4 \longrightarrow \text{RCHO} + \text{R}'\text{CHO} + \text{HIO}_3 + \text{H}_2\text{O}$ | Oxidative cleavage of 1,2-diols ($1\text{ mol }\text{HIO}_4$ per diol bond) |
| $1^\circ$ alcohol oxidation | $\text{RCH}_2\text{OH} \xrightarrow{\text{PCC}} \text{RCHO}$ | Mild oxidation stopping at aldehyde |
| $2^\circ$ alcohol oxidation | $\text{R}_2\text{CHOH} \xrightarrow{\text{CrO}_3\text{ or }\text{K}_2\text{Cr}_2\text{O}_7} \text{R}_2\text{C}=\text{O}$ | Oxidation of secondary alcohol to ketone |
| Catalytic dehydrogenation | $\text{RCH}_2\text{OH} \xrightarrow{\text{Cu}/\text{Ag},\ 300^\circ\text{C}} \text{RCHO} + \text{H}_2$ | $1^\circ \to$ aldehyde, $2^\circ \to$ ketone, $3^\circ \to$ alkene (dehydration) |

---

## Common Mistakes and JEE Traps

1. **Expecting an aldehyde from a $3^\circ$ alcohol over heated $\text{Cu}$ at $300^\circ\text{C}$:**
   - **Wrong:** Assuming all alcohols lose $\text{H}_2$ over $\text{Cu}$ at $300^\circ\text{C}$ to give carbonyl compounds.
   - **Right:** Only $1^\circ$ and $2^\circ$ alcohols undergo dehydrogenation (giving aldehydes and ketones); $3^\circ$ alcohols lack an $\alpha$-hydrogen and undergo **dehydration** to give an **alkene**.

2. **Thinking all alkynes give aldehydes in the Kucherov reaction:**
   - **Wrong:** Writing $\text{CH}_3\text{CH}_2\text{CHO}$ as the product of hydrating propyne ($\text{CH}_3\text{C}\equiv\text{CH}$).
   - **Right:** Only **ethyne ($\text{CH}\equiv\text{CH}$)** gives an aldehyde (acetaldehyde); all other alkynes give **ketones** (propyne gives acetone).

3. **Confusing branched vs. unbranched alkene products in ozonolysis:**
   - **Wrong:** Assuming every alkene ozonolysis gives only aldehydes.
   - **Right:** Unbranched doubly bonded carbons ($\text{-CH}=$) yield **aldehydes**, whereas branched doubly bonded carbons ($\text{-C(R)}=$) yield **ketones**.

---

## Quick Check (Try It Yourself)

**Question 1:** Which alkene on reductive ozonolysis ($\text{O}_3$, followed by $\text{Zn}/\text{H}_2\text{O}$) gives two moles of propanone ($\text{CH}_3\text{COCH}_3$) as the only organic product?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** 2,3-Dimethylbut-2-ene, $(\text{CH}_3)_2\text{C}=\text{C}(\text{CH}_3)_2$.

Working backward from two molecules of $\text{CH}_3\text{COCH}_3$, remove the two $=\text{O}$ atoms and join the two carbonyl carbons with a $\text{C}=\text{C}$ double bond:

$$
(\text{CH}_3)_2\text{C}=\text{C}(\text{CH}_3)_2 \xrightarrow[\text{2. }\text{Zn}/\text{H}_2\text{O}]{\text{1. }\text{O}_3} 2\ \text{CH}_3\text{COCH}_3
$$

</details>

**Question 2:** What are the organic and inorganic products when butane-2,3-diol ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}(\text{OH})-\text{CH}_3$) reacts with periodic acid ($\text{HIO}_4$)?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Two moles of ethanal ($\text{CH}_3\text{CHO}$) along with $\text{HIO}_3$ and $\text{H}_2\text{O}$.

$\text{HIO}_4$ cleaves the $\text{C}2-\text{C}3$ bond of the 1,2-diol, oxidising each $-\text{CH}(\text{OH})-$ group to an aldehyde:

$$
\text{CH}_3-\text{CH}(\text{OH})-\text{CH}(\text{OH})-\text{CH}_3 + \text{HIO}_4 \longrightarrow 2\ \text{CH}_3\text{CHO} + \text{HIO}_3 + \text{H}_2\text{O}
$$

</details>

**Question 3:** Compare the products obtained when propan-2-ol is (a) oxidised with $\text{CrO}_3$, and (b) passed as vapour over heated $\text{Cu}$ at $300^\circ\text{C}$.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Both methods produce **propanone (acetone)**, $\text{CH}_3\text{COCH}_3$.

Propan-2-ol ($\text{CH}_3\text{CH}(\text{OH})\text{CH}_3$) is a $2^\circ$ alcohol. Oxidation with $\text{CrO}_3$ gives propanone, and catalytic dehydrogenation over heated $\text{Cu}$ at $300^\circ\text{C}$ removes $\text{H}_2$ to also yield propanone:

$$
\text{CH}_3\text{CH}(\text{OH})\text{CH}_3 \xrightarrow{\text{Cu},\ 300^\circ\text{C}} \text{CH}_3\text{COCH}_3 + \text{H}_2
$$

</details>

