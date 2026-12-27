## Introduction

When you synthesize amines in the laboratory or in industry for instance, by heating an alkyl halide with aqueous ammonia you rarely get just one pure product. Instead, the reaction keeps going, producing a mixture of primary ($1^\circ$), secondary ($2^\circ$), and tertiary ($3^\circ$) amines along with a quaternary ammonium salt ($\text{R}_4\text{N}^+\text{X}^-$). Because these compounds have very different chemical behaviors, being able to **separate** a mixture into pure components and **distinguish** an unknown amine as $1^\circ$, $2^\circ$, or $3^\circ$ is an essential skill in organic chemistry.

Think of this like sorting a mixed basket of coins of different sizes, materials, and magnetic properties. First, you might shake the basket over a screen so the heavy, non-moving stones stay behind while the coins pass through. Next, you can sort the coins either by a physical property (like size or boiling point) or by how each coin reacts with a specific chemical test.

### Prerequisites

Before diving in, make sure you are comfortable with:
- Classifying amines by the number of alkyl groups attached to nitrogen: primary ($\text{R}-\text{NH}_2$), secondary ($\text{R}_2\text{NH}$), and tertiary ($\text{R}_3\text{N}$).
- Recognizing a quaternary ammonium salt ($\text{R}_4\text{N}^+\text{X}^-$) as an ionic compound with four alkyl groups bonded to nitrogen.
- Basic ideas of intermolecular hydrogen bonding and how it affects boiling points.

---

## Step 1: Separating Amines from Quaternary Ammonium Salt

Before we can separate $1^\circ$, $2^\circ$, and $3^\circ$ amines from each other, we must first remove any quaternary ammonium salt ($\text{R}_4\text{N}^+\text{X}^-$) formed during ammonolysis of alkyl halides.

### Why Distillation Works Here

Amines ($1^\circ$, $2^\circ$, and $3^\circ$) are covalent molecules that can be vaporized on heating, whereas a quaternary ammonium salt ($\text{R}_4\text{N}^+\text{X}^-$) is an ionic salt that **does not undergo distillation**. Simply distilling the crude reaction mixture drives off the volatile $1^\circ$, $2^\circ$, and $3^\circ$ amines together as a distillate, leaving the non-distillable $\text{R}_4\text{N}^+\text{X}^-$ behind in the flask.

$$
1^\circ\text{ amine} + 2^\circ\text{ amine} + 3^\circ\text{ amine} + \text{R}_4\text{N}^+\text{X}^- \xrightarrow{\text{Distillation}} \text{Mixture of } (1^\circ, 2^\circ, 3^\circ\text{ amines}) \quad (\text{R}_4\text{N}^+\text{X}^- \text{ remains behind})
$$

Once we have the mixture of $1^\circ$, $2^\circ$, and $3^\circ$ amines, we can separate them using three main methods: **fractional distillation**, the **Hinsberg method**, or the **Hofmann method**.

```mermaid
flowchart TD
    A["Crude mixture: 1°, 2°, 3° amines + R4N+X-"] -->|"Distillation"| B["Residue: Non-distillable R4N+X-"]
    A -->|"Distillation"| C["Distillate: Mixture of 1°, 2°, 3° amines"]
    C --> D["Fractional Distillation (Industrial)"]
    C --> E["Hinsberg Method (C6H5SO2Cl)"]
    C --> F["Hofmann Method (Ethyl oxalate)"]
```

---

## Step 2: Separating the $1^\circ$, $2^\circ$, and $3^\circ$ Amine Mixture

### Industrial Method: Fractional Distillation

In industry, a mixture of $1^\circ$, $2^\circ$, and $3^\circ$ amines is separated by **fractional distillation** because their boiling points are quite different.

![Diagram of fractional distillation apparatus](assets/fractional-distillation-svg.webp)
*Figure: Fractional distillation apparatus used to separate liquids with different boiling points, such as 1°, 2°, and 3° amines.*

Why are their boiling points different? Primary ($1^\circ$) and secondary ($2^\circ$) amines have $\text{N}-\text{H}$ bonds and can form intermolecular hydrogen bonds with one another. Tertiary ($3^\circ$) amines have no hydrogen atom attached to nitrogen, so intermolecular hydrogen bonding is not possible between $3^\circ$ amine molecules. As a result, for comparable molecular weights:

$$
\text{Boiling Point Order: } 1^\circ\text{ amine} > 2^\circ\text{ amine} > 3^\circ\text{ amine}
$$

$$
\text{Volatility Order: } 3^\circ\text{ amine} > 2^\circ\text{ amine} > 1^\circ\text{ amine}
$$

Because $3^\circ$ amines are the most volatile, they distill over at the lowest temperature, followed by $2^\circ$ amines, and finally $1^\circ$ amines.

---

## The Hinsberg Method (Using Benzene Sulphonyl Chloride)

The **Hinsberg method** is a classic laboratory method both for **separating** a mixture of $1^\circ$, $2^\circ$, and $3^\circ$ amines and for **distinguishing** among them. It uses **benzene sulphonyl chloride** ($\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$), known as **Hinsberg's reagent**.

The key intuition is simple: we check two things first, whether the amine has an $\text{N}-\text{H}$ hydrogen available to react with $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$ to form a precipitate, and second, whether the resulting product still has an acidic $\text{N}-\text{H}$ hydrogen that allows it to dissolve in aqueous $\text{KOH}$.

### Primary Amines with Hinsberg's Reagent

A $1^\circ$ amine reacts with benzene sulphonyl chloride to form a precipitate (a sulphonamide derivative) that is **soluble in $\text{KOH}$**.

![Hinsberg reaction of a primary amine with benzene sulphonyl chloride](assets/hinsberg-primary-amine.webp)
*Figure: Reaction of a primary amine with benzene sulphonyl chloride in the Hinsberg test, forming a KOH-soluble product.*

$$
\text{C}_6\text{H}_5\text{SO}_2\text{Cl} + 1^\circ\text{ amine} \longrightarrow \text{Product (ppt.)} \xrightarrow{\text{KOH}} \text{Soluble}
$$

For example, aniline ($\text{C}_6\text{H}_5\text{NH}_2$) reacts with Hinsberg's reagent with elimination of $\text{HCl}$ to form $N$-phenylbenzene sulphonamide:

$$
\text{C}_6\text{H}_5\text{SO}_2\text{Cl} + \text{HNHC}_6\text{H}_5 \xrightarrow{-\text{HCl}} \text{C}_6\text{H}_5\text{SO}_2\text{NHC}_6\text{H}_5
$$

### Secondary Amines with Hinsberg's Reagent

A $2^\circ$ amine reacts with benzene sulphonyl chloride to form a precipitate that is **insoluble in $\text{KOH}$**.

![Hinsberg reaction of a secondary amine with benzene sulphonyl chloride](assets/hinsberg-secondary-amine.webp)
*Figure: Reaction of a secondary amine with benzene sulphonyl chloride in the Hinsberg test, forming a KOH-insoluble product.*

$$
\text{C}_6\text{H}_5\text{SO}_2\text{Cl} + 2^\circ\text{ amine} \longrightarrow \text{Product (ppt.)} \xrightarrow{\text{KOH}} \text{Insoluble}
$$

### Tertiary Amines with Hinsberg's Reagent

A $3^\circ$ amine has no hydrogen atom attached to nitrogen, so it **does not react** with benzene sulphonyl chloride, and **no precipitate is formed**.

$$
\text{C}_6\text{H}_5\text{SO}_2\text{Cl} + 3^\circ\text{ amine} \longrightarrow \text{No reaction (No ppt. formed)}
$$

| Amine Type | Reaction with $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$ | Behavior of Precipitate in $\text{KOH}$ |
| :--- | :--- | :--- |
| $1^\circ$ amine | Forms precipitate | Soluble in $\text{KOH}$ |
| $2^\circ$ amine | Forms precipitate | Insoluble in $\text{KOH}$ |
| $3^\circ$ amine | No reaction (no precipitate) | Not applicable |

---

## The Hofmann Method (Using Ethyl Oxalate)

Another method to separate and distinguish a mixture of $1^\circ$, $2^\circ$, and $3^\circ$ amines is the **Hofmann method**, which uses **ethyl oxalate** (diethyl oxalate).

![Chemical structure of ethyl oxalate](assets/ethyl-oxalate-svg.webp)
*Figure: Structure of ethyl oxalate (diethyl oxalate), the reagent used in the Hofmann method to separate 1°, 2°, and 3° amines.*

Here, the physical state of the reaction product tells the three classes apart:
- A $1^\circ$ amine reacts with ethyl oxalate to give a **solid product**.
- A $2^\circ$ amine reacts with ethyl oxalate to give a **liquid product**.
- A $3^\circ$ amine shows **no reaction** with ethyl oxalate.

$$
1^\circ\text{ amine} + \text{Ethyl oxalate} \longrightarrow \text{Solid product}
$$

$$
2^\circ\text{ amine} + \text{Ethyl oxalate} \longrightarrow \text{Liquid product}
$$

$$
3^\circ\text{ amine} + \text{Ethyl oxalate} \longrightarrow \text{No reaction}
$$

---

## The Nitrous Acid Test ($\text{HNO}_2$)

In addition to the Hinsberg and Hofmann tests, a mixture or unknown sample of $1^\circ$, $2^\circ$, and $3^\circ$ amines can be distinguished using the **nitrous acid test** ($\text{HNO}_2$, generated from $\text{NaNO}_2 + \text{HCl}$). Each class produces a visibly different result.

### Primary Amines with $\text{HNO}_2$

Primary aliphatic amines react with nitrous acid to produce **nitrogen gas**, which is seen as **bubbles** (effervescence), along with an alcohol and water:

$$
\text{R}-\text{NH}_2 + \text{HNO}_2 \longrightarrow \text{R}-\text{OH} + \text{N}_2\uparrow + \text{H}_2\text{O}
$$

For aromatic primary amines such as aniline, reacting an ice-cooled solution of aniline in an inorganic acid ($\text{HCl}$) with sodium nitrite solution at $0\text{--}5^\circ\text{C}$ is called **diazotisation**, forming **benzene diazonium chloride**:

$$
\text{C}_6\text{H}_5\text{NH}_2 + \text{NaNO}_2 + \text{HCl} \xrightarrow{0\text{--}5^\circ\text{C},\ -\text{H}_2\text{O}} \text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^-
$$

### Secondary Amines with $\text{HNO}_2$

Secondary amines react with nitrous acid to form a **dialkylnitroso amine**, which separates as a **yellow oily layer**:

$$
\text{R}_2\text{NH} + \text{HNO}_2 \longrightarrow \text{R}_2\text{N}-\text{NO} + \text{H}_2\text{O}
$$

Note that nitrosoamines are **carcinogens** (cancer-causing agents).

### Tertiary Amines with $\text{HNO}_2$

Tertiary amines react with nitrous acid to form a **trialkyl ammonium nitrite** salt, which is **soluble in water**:

$$
\text{R}_3\text{N} + \text{HNO}_2 \longrightarrow \text{R}_3\text{NH}^+\text{NO}_2^-
$$

| Amine Type | Reaction with $\text{HNO}_2$ | Observable Result |
| :--- | :--- | :--- |
| $1^\circ$ aliphatic amine | Forms $\text{R}-\text{OH} + \text{N}_2 + \text{H}_2\text{O}$ | Evolution of $\text{N}_2$ gas (bubbles) |
| $1^\circ$ aromatic amine (aniline) | Diazotisation at $0\text{--}5^\circ\text{C}$ | Forms benzene diazonium chloride ($\text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^-$) |
| $2^\circ$ amine | Forms $\text{R}_2\text{N}-\text{NO} + \text{H}_2\text{O}$ | Yellow oily layer of dialkylnitroso amine |
| $3^\circ$ amine | Forms $\text{R}_3\text{NH}^+\text{NO}_2^-$ | Water-soluble trialkyl ammonium nitrite |

---

## Worked Examples

### Example 1: Removing Quaternary Ammonium Salt Before Separation

**Idea / Strategy:** Identify which species in an ammonolysis product mixture are volatile covalent molecules and which species is an ionic salt that cannot be distilled.

An alkyl halide $\text{R}-\text{X}$ is heated with aqueous ammonia, yielding a mixture containing $\text{R}-\text{NH}_2$, $\text{R}_2\text{NH}$, $\text{R}_3\text{N}$, and $\text{R}_4\text{N}^+\text{X}^-$. How can $\text{R}_4\text{N}^+\text{X}^-$ be separated from the three amines in a single step?

**Step 1:** Subject the entire mixture to **distillation**.

**Step 2:** The $1^\circ$, $2^\circ$, and $3^\circ$ amines vaporize and are collected together as the distillate.

**Step 3:** The quaternary ammonium salt ($\text{R}_4\text{N}^+\text{X}^-$) does not undergo distillation and remains behind in the distillation flask.

---

### Example 2: Identifying Unknown Amines Using Hinsberg's Reagent

**Idea / Strategy:** Match the two-stage observation (reaction with $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$, followed by solubility in $\text{KOH}$) to the $1^\circ$, $2^\circ$, and $3^\circ$ amine rules.

Three unlabeled bottles $X$, $Y$, and $Z$ each contain one of a $1^\circ$, $2^\circ$, or $3^\circ$ amine. When treated with benzene sulphonyl chloride ($\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$):
- Bottle $X$ forms a precipitate that dissolves in $\text{KOH}$.
- Bottle $Y$ gives no precipitate and shows no reaction.
- Bottle $Z$ forms a precipitate that remains insoluble in $\text{KOH}$.

Identify $X$, $Y$, and $Z$.

**Step 1:** Analyze Bottle $X$. Forming a precipitate with $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$ that is **soluble in $\text{KOH}$** is characteristic of a **$1^\circ$ amine**.

**Step 2:** Analyze Bottle $Y$. Showing **no reaction** (no precipitate) with $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$ is characteristic of a **$3^\circ$ amine**.

**Step 3:** Analyze Bottle $Z$. Forming a precipitate with $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$ that is **insoluble in $\text{KOH}$** is characteristic of a **$2^\circ$ amine**.

Therefore, $X$ is the $1^\circ$ amine, $Y$ is the $3^\circ$ amine, and $Z$ is the $2^\circ$ amine.

---

### Example 3: Cross-Checking with Hofmann and Nitrous Acid Tests

**Idea / Strategy:** Combine the physical-state observation from the Hofmann method with the visual observation from the nitrous acid test to confirm amine identity.

An unknown aliphatic amine gives a **liquid product** with ethyl oxalate and forms a **yellow oily layer** when treated with nitrous acid ($\text{HNO}_2$). Identify the class of the amine and write the reaction with $\text{HNO}_2$.

**Step 1:** Check the Hofmann method result. With ethyl oxalate:
- $1^\circ$ amines give a solid product.
- $2^\circ$ amines give a liquid product.
- $3^\circ$ amines give no reaction.
Thus, the liquid product indicates a **$2^\circ$ amine** ($\text{R}_2\text{NH}$).

**Step 2:** Confirm with the nitrous acid test. A $2^\circ$ amine reacts with $\text{HNO}_2$ to give a yellow oily layer of dialkylnitroso amine:

$$
\text{R}_2\text{NH} + \text{HNO}_2 \longrightarrow \text{R}_2\text{N}-\text{NO} + \text{H}_2\text{O}
$$

Both tests confirm that the unknown compound is a **secondary ($2^\circ$) amine**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Boiling point order (comparable molar mass) | $1^\circ > 2^\circ > 3^\circ$ | Driven by intermolecular H-bonding |
| Volatility order (comparable molar mass) | $3^\circ > 2^\circ > 1^\circ$ | Inverse of boiling point order |
| Hinsberg's reagent | $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$ | Benzene sulphonyl chloride |
| Aniline + Hinsberg's reagent | $\text{C}_6\text{H}_5\text{SO}_2\text{Cl} + \text{C}_6\text{H}_5\text{NH}_2 \rightarrow \text{C}_6\text{H}_5\text{SO}_2\text{NHC}_6\text{H}_5 + \text{HCl}$ | $N$-phenylbenzene sulphonamide |
| $1^\circ$ aliphatic amine + $\text{HNO}_2$ | $\text{R}-\text{NH}_2 + \text{HNO}_2 \rightarrow \text{R}-\text{OH} + \text{N}_2\uparrow + \text{H}_2\text{O}$ | Nitrogen gas bubbles |
| $2^\circ$ amine + $\text{HNO}_2$ | $\text{R}_2\text{NH} + \text{HNO}_2 \rightarrow \text{R}_2\text{N}-\text{NO} + \text{H}_2\text{O}$ | Yellow oily dialkylnitroso amine |
| $3^\circ$ amine + $\text{HNO}_2$ | $\text{R}_3\text{N} + \text{HNO}_2 \rightarrow \text{R}_3\text{NH}^+\text{NO}_2^-$ | Water-soluble salt |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Thinking $3^\circ$ amines form a precipitate with Hinsberg's reagent that is insoluble in $\text{KOH}$.
   **Right:** $3^\circ$ amines **do not react** with $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$ at all, so **no precipitate is formed**. It is the **$2^\circ$ amine** that forms a $\text{KOH}$-insoluble precipitate.

2. **Wrong:** Assuming $\text{R}_4\text{N}^+\text{X}^-$ distills over with the $3^\circ$ amine during distillation.
   **Right:** $\text{R}_4\text{N}^+\text{X}^-$ is a non-distillable quaternary ammonium salt and stays behind in the flask while the $1^\circ$, $2^\circ$, and $3^\circ$ amine mixture distills over.

3. **Wrong:** Reversing the solid vs. liquid products in the Hofmann method.
   **Right:** With ethyl oxalate, **$1^\circ$ amines give a solid product**, **$2^\circ$ amines give a liquid product**, and **$3^\circ$ amines give no reaction**.

4. **Wrong:** Expecting $\text{N}_2$ gas bubbles from all classes of amines with $\text{HNO}_2$.
   **Right:** Only **$1^\circ$ aliphatic amines** evolve $\text{N}_2$ gas bubbles with $\text{HNO}_2$. Secondary amines give a yellow oily nitrosoamine layer, and tertiary amines form a water-soluble trialkyl ammonium nitrite salt.

---

## Quick Check (Try It Yourself)

1. During the industrial separation of a mixture of $1^\circ$, $2^\circ$, and $3^\circ$ amines of comparable molecular weight by fractional distillation, which amine distills over first, and why?

<details>
<summary>Show Answer & Explanation</summary>

The **$3^\circ$ amine** distills over first.

Because $3^\circ$ amines lack an $\text{N}-\text{H}$ hydrogen atom, they cannot form intermolecular hydrogen bonds. Therefore, they have the lowest boiling point and highest volatility ($3^\circ > 2^\circ > 1^\circ$).

</details>

2. How can you distinguish between a $1^\circ$ amine and a $2^\circ$ amine using Hinsberg's reagent ($\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$) followed by $\text{KOH}$?

<details>
<summary>Show Answer & Explanation</summary>

Both $1^\circ$ and $2^\circ$ amines react with $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$ to form a precipitate. When treated with $\text{KOH}$:
- The precipitate from the **$1^\circ$ amine** is **soluble in $\text{KOH}$**.
- The precipitate from the **$2^\circ$ amine** is **insoluble in $\text{KOH}$**.

</details>

3. What are the observable products when $1^\circ$ aliphatic, $2^\circ$, and $3^\circ$ amines react separately with nitrous acid ($\text{HNO}_2$)?

<details>
<summary>Show Answer & Explanation</summary>

- **$1^\circ$ aliphatic amine:** Produces $\text{N}_2$ gas seen as bubbles ($\text{R}-\text{NH}_2 + \text{HNO}_2 \rightarrow \text{R}-\text{OH} + \text{N}_2\uparrow + \text{H}_2\text{O}$).
- **$2^\circ$ amine:** Forms a yellow oily layer of dialkylnitroso amine ($\text{R}_2\text{NH} + \text{HNO}_2 \rightarrow \text{R}_2\text{N}-\text{NO} + \text{H}_2\text{O}$).
- **$3^\circ$ amine:** Forms water-soluble trialkyl ammonium nitrite ($\text{R}_3\text{N} + \text{HNO}_2 \rightarrow \text{R}_3\text{NH}^+\text{NO}_2^-$).

</details>

