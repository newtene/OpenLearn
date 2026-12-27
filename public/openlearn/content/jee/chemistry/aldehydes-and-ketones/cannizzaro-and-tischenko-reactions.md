# Cannizzaro, Crossed Cannizzaro, and Tischenko Reactions

## Introduction

When aldehydes are treated with a base, most of them undergo the aldol reaction because they possess acidic $\alpha$-hydrogens (hydrogens attached to the carbon adjacent to the carbonyl group). However, what happens when an aldehyde has **no $\alpha$-hydrogen atoms** such as formaldehyde ($\text{HCHO}$) or benzaldehyde ($\text{C}_6\text{H}_5\text{CHO}$) and is placed in concentrated alkali? Without an $\alpha$-hydrogen to remove, the aldehyde cannot form an enolate. Instead, it undergoes a fascinating **disproportionation** (self-oxidation and reduction) called the **Cannizzaro reaction**, where one molecule is oxidized to a carboxylic acid salt and another is reduced to an alcohol.

Think of the Cannizzaro reaction like a chemical trade between two identical twins who only have one spare coin (a hydride ion, $\text{H}^-$) between them: one twin gives up the hydride and becomes oxidized (richer in oxygen bonds, forming a carboxylate), while the other twin accepts the hydride and becomes reduced (forming an alcohol). Even more remarkably, if you switch the reagent from concentrated alkali to **aluminium ethoxide** ($\text{Al(OEt)}_3$) in the **Tischenko reaction**, **any** aldehyde whether it has $\alpha$-hydrogens or not undergoes this same redox pairing, and the resulting alcohol and acid immediately combine to form an **ester**.

Before diving in, make sure you are comfortable with:
- Recognizing carbonyl groups ($-\text{CHO}$ for aldehydes and $>\text{C}=\text{O}$ for ketones) and identifying $\alpha$-carbon and $\alpha$-hydrogen atoms.
- Basic nucleophilic addition at the polar carbonyl carbon ($\text{C}^{\delta+}=\text{O}^{\delta-}$).
- Oxidation and reduction in organic chemistry (gaining $\text{C}-\text{O}$ bonds vs. gaining $\text{C}-\text{H}$ bonds).

---

## The Cannizzaro Reaction: Self-Oxidation and Reduction

Aldehydes that **do not have an $\alpha$-hydrogen atom** undergo self-oxidation and reduction (disproportionation) when treated with a **concentrated alkali** (such as concentrated $\text{KOH}$ or $\text{NaOH}$). One molecule of the aldehyde is reduced to the corresponding **alcohol**, while a second molecule is oxidized to the **carboxylic acid salt**.

For example, when formaldehyde ($\text{HCHO}$, which has no $\alpha$-carbon and therefore no $\alpha$-hydrogen) is heated with concentrated $\text{KOH}$, it disproportionates into **methanol** and **potassium formate**:

$$
2\,\text{HCHO} + \text{Conc. KOH} \rightarrow \text{CH}_3\text{OH} + \text{HCOOK}
$$

### Step-by-Step Mechanism of the Cannizzaro Reaction

To understand why one molecule is oxidized and the other is reduced and how to predict the products when two *different* aldehydes are mixed we need to trace the electron and hydride movement step by step.

![Step-by-step mechanism of the Cannizzaro reaction showing hydroxide attack, hydride ion transfer, and proton transfer](assets/cannizzaro-mechanism-svg.webp)
*Figure: Mechanism of the Cannizzaro reaction: nucleophilic attack by hydroxide, rate-determining hydride transfer to a second aldehyde, and rapid proton exchange.*

### Step 1: Nucleophilic Attack by Hydroxide ($\text{OH}^-$)

In the first step, a hydroxide ion ($\text{OH}^-$) from the concentrated alkali attacks the electrophilic carbonyl carbon of the first formaldehyde molecule (let us call it molecule **A**). This breaks the $\text{C}=\text{O}$ $\pi$-bond and forms a tetrahedral oxyanion intermediate **(I)**:

$$
\text{H}-\text{CH}=\text{O} + \text{OH}^- \rightarrow \text{H}-\text{CH}(\text{O}^-)(\text{OH})
$$

### Step 2: Hydride Ion ($\text{H}^-$) Transfer (Rate-Determining Step)

Intermediate **(I)** now has a negatively charged oxygen that wants to push electrons back down to re-form a strong $\text{C}=\text{O}$ double bond. To do so, it expels a **hydride ion** ($\text{H}^-$) directly to the carbonyl carbon of a second formaldehyde molecule (molecule **B**). This **hydride ion transfer** from **(I)** to **(B)** is the **rate-determining step (rds)** of the reaction:

$$
\text{H}-\text{CH}(\text{O}^-)(\text{OH}) + \text{H}-\text{CH}=\text{O} \xrightarrow{\text{rds}} \text{HCOOH} + \text{CH}_3\text{O}^-
$$

Notice what just happened: molecule **A** (which was attacked by $\text{OH}^-$) became formic acid ($\text{HCOOH}$), while molecule **B** (which received the hydride ion) became the methoxide ion ($\text{CH}_3\text{O}^-$).

### Step 3: Rapid Acid-Base Proton Transfer

Finally, a fast acid-base proton transfer occurs between the carboxylic acid ($\text{HCOOH}$) and the strongly basic alkoxide ($\text{CH}_3\text{O}^-$), driving the reaction to completion:

$$
\text{HCOOH} + \text{CH}_3\text{O}^- \rightarrow \text{HCOO}^- + \text{CH}_3\text{OH}
$$

### Key Mechanistic Takeaway

From this mechanism, a simple rule emerges: **the carboxylic acid salt always corresponds to the carbonyl compound over which $\text{OH}^-$ can attack easily as a nucleophile.**

---

## Crossed Cannizzaro Reaction: Steric Hindrance Decides

What happens if we take a mixture of **two different aldehydes**, neither of which has an $\alpha$-hydrogen atom, and treat them with concentrated alkali? This is called a **Crossed Cannizzaro reaction**.

Intuitively, both aldehydes compete to be attacked by $\text{OH}^-$ in Step 1. Which one wins? Because $\text{OH}^-$ must approach the carbonyl carbon to form the tetrahedral intermediate **(I)**, **$\text{OH}^-$ preferentially attacks the aldehyde with less steric hindrance** (and greater electrophilicity). As a result:
- The **less sterically hindered aldehyde** is **oxidized** to the **carboxylic acid salt**.
- The **more sterically hindered aldehyde** receives the hydride ion and is **reduced** to the **alcohol**.

Let us look at two classic examples:

1. **Formaldehyde ($\text{HCHO}$) + Benzaldehyde ($\text{C}_6\text{H}_5\text{CHO}$):**
   Formaldehyde ($\text{HCHO}$) has only two tiny hydrogen atoms attached to its carbonyl carbon, whereas benzaldehyde has a bulky phenyl ring ($\text{C}_6\text{H}_5-$). Therefore, $\text{OH}^-$ approaches $\text{HCHO}$ without steric hindrance, oxidizing $\text{HCHO}$ to the **formate ion** ($\text{HCOO}^-$) and reducing benzaldehyde to **benzyl alcohol** ($\text{C}_6\text{H}_5\text{CH}_2\text{OH}$):

$$
\text{HCHO} + \text{C}_6\text{H}_5\text{CHO} \xrightarrow{\text{OH}^-} \text{HCOO}^- + \text{C}_6\text{H}_5\text{CH}_2\text{OH}
$$

2. **Trihydroxymethylacetaldehyde ($(\text{CH}_2\text{OH})_3\text{C}-\text{CHO}$) + Formaldehyde ($\text{HCHO}$):**
   When acetaldehyde ($\text{CH}_3\text{CHO}$) is treated with excess formaldehyde and $\text{OH}^-$, its three $\alpha$-hydrogens are replaced one by one by hydroxymethyl ($-\text{CH}_2\text{OH}$) groups (because of the small size of formaldehyde) to give **trihydroxymethylacetaldehyde**, $(\text{CH}_2\text{OH})_3\text{C}-\text{CHO}$. Since this intermediate now has **no $\alpha$-hydrogen**, it undergoes a crossed Cannizzaro reaction with $\text{HCHO}$. Again, $\text{OH}^-$ attacks the much less hindered $\text{HCHO}$, yielding **tetrahydroxymethyl methane** ($(\text{CH}_2\text{OH})_4\text{C}$) and **formate ion** ($\text{HCOO}^-$):

$$
(\text{CH}_2\text{OH})_3\text{C}-\text{CHO} + \text{HCHO} \xrightarrow{\text{OH}^-} (\text{CH}_2\text{OH})_4\text{C} + \text{HCOO}^-
$$

---

## Intramolecular Cannizzaro Reaction

When **two carbonyl groups without $\alpha$-hydrogen atoms** are present **within the same molecule**, the Cannizzaro reaction happens internally one carbonyl group is oxidized to a carboxylate ($-\text{COO}^-$) and the other is reduced to an alcohol ($-\text{CH}_2\text{OH}$ or $-\text{CH}(\text{OH})-$) in the very same molecule!

The simplest example is **glyoxal** ($\text{OHC}-\text{CHO}$), which reacts with $\text{OH}^-$ to form the **glycolate ion**:

$$
\text{OHC}-\text{CHO} \xrightarrow{\text{OH}^-} \text{HOCH}_2-\text{COO}^-
$$

### Hydride Shift Mechanism in Intramolecular Cannizzaro

The mechanism follows the exact same three-step logic, except the hydride transfer occurs **inside the same molecule**:

1. **Nucleophilic attack:** $\text{OH}^-$ attacks one of the aldehyde carbonyl carbons ($\text{H}-\text{C}=\text{O}$) to form the tetrahedral intermediate $\text{H}-\text{C}(\text{O}^-)(\text{OH})-\text{CHO}$.
2. **Intramolecular hydride ($\text{H}^-$) shift:** As the $\text{O}^-$ reforms the $\text{C}=\text{O}$ double bond, a hydride ion ($\text{H}^-$) shifts directly to the adjacent carbonyl carbon ($\text{H}-\text{C}=\text{O}$), forming $\text{HOOC}-\text{CH}_2\text{O}^-$.
3. **Proton transfer:** Rapid intramolecular/intermolecular proton transfer yields the **glycolate ion** ($\text{HOCH}_2-\text{COO}^-$).

---

## The Tischenko Reaction: Turning Any Aldehyde into an Ester

The **Tischenko reaction** is a clever modification of the Cannizzaro reaction that removes the "no $\alpha$-hydrogen" restriction and changes the final product from a salt-plus-alcohol mixture into a single **ester**.

![Overall Tischenko reaction converting two aldehyde molecules into an ester using aluminium alkoxide](assets/tishchenko-reaction-svg.webp)
*Figure: The Tischenko reaction converts aldehydes into esters via a Cannizzaro-like disproportionation catalyzed by aluminium ethoxide.*

When **any aldehyde** **with or without $\alpha$-hydrogen atoms** is treated with **aluminium ethoxide**, $\text{Al(OEt)}_3$, it undergoes a Cannizzaro-type disproportionation. Under these conditions, the alcohol and the carboxylic acid produced as a result of the Cannizzaro disproportionation **combine together to form an ester**:

$$
2\,\text{R}-\text{CHO} \xrightarrow{\text{Al(OEt)}_3} \text{R}-\text{COOCH}_2\text{R}
$$

### How the Tischenko Reaction Works

Think of $\text{Al(OEt)}_3$ as a mild Lewis-acidic catalyst rather than a harsh aqueous base like concentrated $\text{KOH}$:
- Because it does not strongly deprotonate $\alpha$-hydrogens, aldehydes *with* $\alpha$-hydrogens (like acetaldehyde, $\text{CH}_3\text{CHO}$) do not get sidetracked into aldol condensation.
- Two aldehyde molecules coordinate and undergo hydride transfer (the same redox disproportionation as Cannizzaro), generating one molecule's worth of carboxylic acid ($\text{RCOOH}$) and one molecule's worth of alcohol ($\text{RCH}_2\text{OH}$) in situ, which combine to give the ester ($\text{RCOOCH}_2\text{R}$).

![Mechanism of the Tischenko reaction showing coordination to aluminium alkoxide and hydride transfer to yield an ester](assets/tishchenko-mechanism-svg.webp)
*Figure: Mechanism of the Tischenko reaction illustrating hydride transfer and ester formation.*

### Choosing the Right Reaction Pathway

Use this decision flowchart to quickly identify which reaction an aldehyde will undergo:

```mermaid
flowchart TD
    A["Aldehyde + Reagent"] --> B{"What is the reagent?"}
    B -->|"Al(OEt)3"| C["Tischenko Reaction: Any aldehyde (with or without alpha-H) -> Ester (RCOOCH2R)"]
    B -->|"Conc. KOH / NaOH"| D{"Does the aldehyde have alpha-H?"}
    D -->|"Yes"| E["Aldol Condensation (not Cannizzaro)"]
    D -->|"No"| F{"How many carbonyls / aldehydes?"}
    F -->|"1 aldehyde type"| G["Simple Cannizzaro -> Alcohol + Carboxylate salt"]
    F -->|"2 different aldehydes"| H["Crossed Cannizzaro -> Less hindered becomes salt; more hindered becomes alcohol"]
    F -->|"2 carbonyls in same molecule"| I["Intramolecular Cannizzaro -> Hydroxy-carboxylate ion"]
```

---

## Progressive Worked Examples

### Example 1: Simple Cannizzaro Reaction of Formaldehyde

Predict the products when formaldehyde ($\text{HCHO}$) is treated with concentrated $\text{KOH}$ and identify the rate-determining step.

**Idea / Strategy:** Check whether $\text{HCHO}$ has any $\alpha$-hydrogen atoms. Since it has none, apply the three-step Cannizzaro disproportionation mechanism in concentrated alkali.

1. **Check for $\alpha$-hydrogens:** Formaldehyde ($\text{H}-\text{CH}=\text{O}$) has no $\alpha$-carbon, so it has zero $\alpha$-hydrogens. It undergoes the Cannizzaro reaction.
2. **Nucleophilic attack:** $\text{OH}^-$ attacks one $\text{HCHO}$ molecule to give $\text{H}-\text{CH}(\text{O}^-)(\text{OH})$.
3. **Rate-determining step (hydride transfer):** The intermediate transfers a hydride ion ($\text{H}^-$) to a second $\text{HCHO}$ molecule, forming $\text{HCOOH}$ and $\text{CH}_3\text{O}^-$.
4. **Proton transfer:** $\text{HCOOH}$ transfers a proton to $\text{CH}_3\text{O}^-$, giving the final products: **methanol** ($\text{CH}_3\text{OH}$) and **potassium formate** ($\text{HCOOK}$).

$$
2\,\text{HCHO} + \text{Conc. KOH} \rightarrow \text{CH}_3\text{OH} + \text{HCOOK}
$$

### Example 2: Crossed Cannizzaro Reactions

Predict the major organic products for the following two reactions in concentrated $\text{OH}^-$:
(a) $\text{HCHO} + \text{C}_6\text{H}_5\text{CHO}$
(b) $(\text{CH}_2\text{OH})_3\text{C}-\text{CHO} + \text{HCHO}$

**Idea / Strategy:** Neither aldehyde in either pair has an $\alpha$-hydrogen. Identify which aldehyde is **less sterically hindered** $\text{OH}^-$ will attack that aldehyde, oxidizing it to the carboxylate salt, while the other aldehyde is reduced to an alcohol.

**Part (a):**
1. Compare steric hindrance: $\text{HCHO}$ (two $\text{H}$ atoms on the carbonyl) is far less sterically hindered than $\text{C}_6\text{H}_5\text{CHO}$ (a bulky phenyl group).
2. $\text{OH}^-$ attacks $\text{HCHO}$, so $\text{HCHO}$ is oxidized to the **formate ion** ($\text{HCOO}^-$).
3. Hydride transfer reduces $\text{C}_6\text{H}_5\text{CHO}$ to **benzyl alcohol** ($\text{C}_6\text{H}_5\text{CH}_2\text{OH}$).

$$
\text{HCHO} + \text{C}_6\text{H}_5\text{CHO} \xrightarrow{\text{OH}^-} \text{HCOO}^- + \text{C}_6\text{H}_5\text{CH}_2\text{OH}
$$

**Part (b):**
1. Compare steric hindrance: $\text{HCHO}$ is much less sterically hindered than $(\text{CH}_2\text{OH})_3\text{C}-\text{CHO}$ (which has a bulky quaternary carbon bearing three $-\text{CH}_2\text{OH}$ groups).
2. $\text{OH}^-$ attacks $\text{HCHO}$, oxidizing it to the **formate ion** ($\text{HCOO}^-$).
3. Hydride transfer reduces $(\text{CH}_2\text{OH})_3\text{C}-\text{CHO}$ to **tetrahydroxymethyl methane**, $(\text{CH}_2\text{OH})_4\text{C}$.

$$
(\text{CH}_2\text{OH})_3\text{C}-\text{CHO} + \text{HCHO} \xrightarrow{\text{OH}^-} (\text{CH}_2\text{OH})_4\text{C} + \text{HCOO}^-
$$

### Example 3: Intramolecular Cannizzaro Reaction of Phenylglyoxal

Predict the product when phenylglyoxal ($\text{C}_6\text{H}_5-\text{CO}-\text{CHO}$) is treated with $\text{OH}^-$, and show the hydride shift mechanism.

**Idea / Strategy:** Phenylglyoxal has two carbonyl groups within the same molecule and no $\alpha$-hydrogen atoms. Identify which carbonyl carbon is more reactive and less sterically hindered toward $\text{OH}^-$ attack, then perform an intramolecular hydride ($\text{H}^-$) shift to the adjacent carbonyl.

1. **Choose the site of $\text{OH}^-$ attack:** Between the ketone carbonyl ($\text{C}_6\text{H}_5-\text{C}=\text{O}$) and the aldehyde carbonyl ($-\text{CH}=\text{O}$), the aldehyde carbon is less sterically hindered and more electrophilic. Therefore, $\text{OH}^-$ attacks the $-\text{CHO}$ carbon:

$$
\text{C}_6\text{H}_5-\text{C}(=\text{O})-\text{CHO} + \text{OH}^- \rightarrow \text{C}_6\text{H}_5-\text{C}(=\text{O})-\text{CH}(\text{O}^-)(\text{OH})
$$

2. **Intramolecular hydride shift:** As the $\text{O}^-$ reforms a $\text{C}=\text{O}$ bond, the hydride ion ($\text{H}^-$) shifts intramolecularly onto the adjacent ketone carbonyl carbon:

$$
\text{C}_6\text{H}_5-\text{C}(=\text{O})-\text{CH}(\text{O}^-)(\text{OH}) \xrightarrow{\text{H}^- \text{ shift}} \text{C}_6\text{H}_5-\text{CH}(\text{O}^-)-\text{COOH}
$$

3. **Proton transfer:** Rapid proton transfer from the carboxylic acid group ($-\text{COOH}$) to the alkoxide oxygen ($-\text{O}^-$) gives the **mandelate ion** (mandelic acid ion):

$$
\text{C}_6\text{H}_5-\text{CH}(\text{O}^-)-\text{COOH} \rightarrow \text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{COO}^-
$$

### Example 4: Tischenko Reaction of an Aldehyde

What happens when an aldehyde $\text{R}-\text{CHO}$ (for instance, $\text{CH}_3\text{CHO}$, which *does* have $\alpha$-hydrogens, or $\text{C}_6\text{H}_5\text{CHO}$, which *does not*) is treated with aluminium ethoxide, $\text{Al(OEt)}_3$?

**Idea / Strategy:** Recognize $\text{Al(OEt)}_3$ as the specific reagent for the **Tischenko reaction**. Unlike concentrated $\text{KOH}$, $\text{Al(OEt)}_3$ works for *all* aldehydes (with or without $\alpha$-H) and combines the Cannizzaro alcohol and acid into an ester.

1. **Check substrate eligibility:** The Tischenko reaction applies to **all aldehydes**, both with and without $\alpha$-hydrogen atoms.
2. **Disproportionation:** One molecule of $\text{R}-\text{CHO}$ is oxidized to the carboxylic acid ($\text{R}-\text{COOH}$) and a second molecule is reduced to the alcohol ($\text{R}-\text{CH}_2\text{OH}$).
3. **Esterification:** Under $\text{Al(OEt)}_3$ catalysis, the acid and alcohol combine to form the **ester**:

$$
2\,\text{R}-\text{CHO} \xrightarrow{\text{Al(OEt)}_3} \text{R}-\text{COOCH}_2\text{R}
$$

For acetaldehyde ($\text{R} = \text{CH}_3$), the product is ethyl acetate ($\text{CH}_3\text{COOCH}_2\text{CH}_3$).

---

## Quick Formula Summary

| Quantity / Reaction | Formula / Scheme | Meaning / Condition |
| :--- | :--- | :--- |
| **Cannizzaro Reaction** | $2\,\text{RCHO} + \text{Conc. OH}^- \rightarrow \text{RCH}_2\text{OH} + \text{RCOO}^-$ | Aldehydes **without $\alpha$-H**; disproportionation |
| **Rate-Determining Step** | $\text{RCH}(\text{O}^-)(\text{OH}) + \text{RCHO} \rightarrow \text{RCOOH} + \text{RCH}_2\text{O}^-$ | Intermolecular **hydride ($\text{H}^-$) transfer** |
| **Crossed Cannizzaro** | $\text{HCHO} + \text{ArCHO} \xrightarrow{\text{OH}^-} \text{HCOO}^- + \text{ArCH}_2\text{OH}$ | Less hindered aldehyde ($\text{HCHO}$) $\rightarrow$ acid salt |
| **Intramolecular Cannizzaro** | $\text{OHC}-\text{CHO} \xrightarrow{\text{OH}^-} \text{HOCH}_2-\text{COO}^-$ | Dicarbonyls **without $\alpha$-H**; internal $\text{H}^-$ shift |
| **Tischenko Reaction** | $2\,\text{RCHO} \xrightarrow{\text{Al(OEt)}_3} \text{RCOOCH}_2\text{R}$ | **All aldehydes** (with/without $\alpha$-H) $\rightarrow$ **ester** |

---

## Common Mistakes and JEE Traps

| Trap / Wrong Assumption | Why It Is Wrong | Correct Approach |
| :--- | :--- | :--- |
| **Wrong:** Assuming $\text{C}_6\text{H}_5\text{CHO}$ becomes benzoate ($\text{C}_6\text{H}_5\text{COO}^-$) when mixed with $\text{HCHO}$ and $\text{OH}^-$. | $\text{OH}^-$ cannot attack the bulky benzaldehyde as easily as it attacks formaldehyde. | **Right:** $\text{OH}^-$ attacks the **less sterically hindered** $\text{HCHO}$, so $\text{HCHO}$ is oxidized to $\text{HCOO}^-$ and $\text{C}_6\text{H}_5\text{CHO}$ is reduced to $\text{C}_6\text{H}_5\text{CH}_2\text{OH}$. |
| **Wrong:** Thinking the Tischenko reaction only works for aldehydes without $\alpha$-hydrogens. | Confusing Tischenko ($\text{Al(OEt)}_3$) with standard Cannizzaro ($\text{Conc. OH}^-$). | **Right:** **All aldehydes** (with or without $\alpha$-H) undergo the Tischenko reaction with $\text{Al(OEt)}_3$ to yield an **ester**. |
| **Wrong:** Thinking $\text{OH}^-$ attack is the rate-determining step of the Cannizzaro reaction. | $\text{OH}^-$ addition to a carbonyl is fast and reversible. | **Right:** The **hydride ion ($\text{H}^-$) transfer** from the tetrahedral intermediate to the second aldehyde is the **rate-determining step (rds)**. |
| **Wrong:** Writing $\text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CHO}$ or oxidizing the ketone carbon in $\text{C}_6\text{H}_5\text{COCHO}$ with $\text{OH}^-$. | In phenylglyoxal, $\text{OH}^-$ attacks the more reactive, less hindered $-\text{CHO}$ group, not the ketone carbon. | **Right:** $\text{OH}^-$ attacks $-\text{CHO}$, followed by intramolecular $\text{H}^-$ shift to the ketone carbon, giving the **mandelate ion** ($\text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{COO}^-$). |

---

## Quick Check (Try It Yourself)

1. In the Cannizzaro reaction of formaldehyde with concentrated $\text{KOH}$, which step is the rate-determining step (rds)?

<details>
<summary>Show Answer & Explanation</summary>

The **hydride ion ($\text{H}^-$) transfer** from the tetrahedral oxyanion intermediate $\text{H}-\text{CH}(\text{O}^-)(\text{OH})$ to the second formaldehyde molecule is the rate-determining step:

$$\text{H}-\text{CH}(\text{O}^-)(\text{OH}) + \text{H}-\text{CH}=\text{O} \xrightarrow{\text{rds}} \text{HCOOH} + \text{CH}_3\text{O}^-$$

</details>

2. Predict the products when $(\text{CH}_2\text{OH})_3\text{C}-\text{CHO}$ is treated with $\text{HCHO}$ in the presence of $\text{OH}^-$.

<details>
<summary>Show Answer & Explanation</summary>

The products are **tetrahydroxymethyl methane**, $(\text{CH}_2\text{OH})_4\text{C}$, and the **formate ion**, $\text{HCOO}^-$. Because $\text{HCHO}$ is much less sterically hindered than $(\text{CH}_2\text{OH})_3\text{C}-\text{CHO}$, $\text{OH}^-$ attacks $\text{HCHO}$ to oxidize it to $\text{HCOO}^-$, while $(\text{CH}_2\text{OH})_3\text{C}-\text{CHO}$ is reduced to $(\text{CH}_2\text{OH})_4\text{C}$.

</details>

3. What reagent converts any aldehyde (with or without $\alpha$-hydrogen) into an ester via a Cannizzaro-type disproportionation?

<details>
<summary>Show Answer & Explanation</summary>

**Aluminium ethoxide**, $\text{Al(OEt)}_3$, in the **Tischenko reaction**. Under these conditions, the alcohol and carboxylic acid produced from disproportionation combine to form an ester:

$$
2\,\text{RCHO} \xrightarrow{\text{Al(OEt)}_3} \text{RCOOCH}_2\text{R}
$$

</details>

