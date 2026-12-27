## Introduction

Every second, thousands of chemical reactions take place inside your body to keep you alive digesting food, sending nerve signals, and repairing cells. On their own, many of these reactions would be far too slow at body temperature. **Enzymes** are the biological catalysts that speed them up so life can function smoothly.

Think of an enzyme like a specialized **lock-and-key workbench**. A specific raw material (called the **substrate**) fits into a shaped groove on the workbench (called the **active site**), where tools are positioned to transform it quickly. Now imagine a medicine entering the body: if an enzyme is working too fast or causing an unwanted symptom, a **drug** can step in either by blocking that groove directly or by warping the workbench from the side so the raw material can no longer fit.

**Prerequisites:** Before starting this lesson, it helps to know that proteins are large biological macromolecules made of amino acids, that a **catalyst** speeds up a chemical reaction without being consumed, and that **covalent bonds** are strong chemical bonds formed by sharing electrons.

## What Are Enzymes?

**Enzymes** are **proteins** that perform the role of **biological catalysts** in the body. Like any catalyst, an enzyme accelerates chemical reactions occurring inside living organisms without being permanently used up in the process.

Because enzymes control the rate of vital biochemical reactions, they are one of the most important **drug targets** in medicinal chemistry.

## How Enzymes Work: Catalytic Action and Functions

To understand how a drug can block an enzyme, we first need to see what an enzyme actually does during a reaction. An enzyme's catalytic action relies on two distinct functions working together at its **active site** (the specific region where the reacting molecule attaches).

![Diagram showing a substrate binding to the active site of an enzyme to form an enzyme-substrate complex](assets/enzyme-substrate-complex.webp)
*Figure: An enzyme holds the substrate at its active site to form the enzyme-substrate complex before catalysis.*

### Function 1: Holding the Substrate in Position

The first function of an enzyme is to **hold the substrate** for a chemical reaction. The **active sites** of enzymes hold the substrate molecule ($S$) in a suitable position so that it can be attacked by the reagent effectively.

$$
E + S \rightleftharpoons ES
$$

Here, $E$ represents the enzyme, $S$ represents the natural substrate, and $ES$ represents the enzyme-substrate complex where the substrate is properly oriented.

### Function 2: Providing Functional Groups to Attack the Substrate

Holding the substrate in place is only half the job. The second function of an enzyme is to **provide functional groups** that will attack the substrate and carry out the chemical reaction, converting the bound substrate into products ($P$) and releasing the enzyme ($E$).

$$
ES \longrightarrow E + P
$$

### Summary of Enzyme Functions

| Function | Where It Happens | What It Accomplishes |
| --- | --- | --- |
| Holding the substrate | Active site of the enzyme | Positions the substrate ($S$) suitably for effective attack by the reagent |
| Providing functional groups | Active site of the enzyme | Attacks the bound substrate to carry out the chemical reaction |

## Role of Drugs on Enzyme Activity

Drugs are chemical substances used for the treatment or diagnosis of diseases to produce a desirable **therapeutic effect**. When drugs target enzymes, their main role is to **either increase or decrease the rate of enzyme-catalysed reactions**.

In practice, **inhibition of enzymes is a common role of drug action**. A drug that slows down or stops an enzyme's catalytic activity is called an **enzyme inhibitor**. Specifically, an enzyme inhibitor blocks the binding site of the enzyme and eventually prevents the binding of the natural substrate with the enzyme.

```mermaid
flowchart TD
    A["Enzyme (E) + Natural Substrate (S)"] --> B{"Is an Enzyme Inhibitor (I) present?"}
    B -- "No" --> C["Substrate binds at Active Site"]
    C --> D["Functional groups attack S -> Reaction proceeds"]
    B -- "Yes" --> E{"Where does the Inhibitor bind?"}
    E -- "Active Site" --> F["Competitive Inhibition: Drug competes with S and blocks Active Site"]
    E -- "Allosteric Site" --> G["Non-Competitive Inhibition: Active Site changes shape -> S cannot recognise it"]
```

## Mechanisms of Enzyme Inhibition

A drug can inhibit the attachment of a substrate on the active site of an enzyme in **two main ways**:

![Comparison of competitive inhibition at the active site and non-competitive inhibition at the allosteric site](assets/enzyme-inhibition.webp)
*Figure: Competitive inhibitors bind directly to the active site to block the substrate, whereas non-competitive inhibitors bind to the allosteric site and change the active site's shape.*

### (i) Competitive Inhibition

**Competitive inhibitors** are drugs that **compete with the natural substrate** for their attachment on the **active sites** of enzymes.

Because the drug and the natural substrate are vying for the exact same active site, whichever binds there occupies the space. When the drug attaches to the active site, it physically blocks the active site so the natural substrate cannot bind and the reaction is prevented.

$$
E + I \rightleftharpoons EI \quad (\text{blocks } S \text{ from binding to the active site})
$$

### (ii) Non-Competitive Inhibition

**Non-competitive inhibitors** do **not** bind to the enzyme's active site. Instead, they bind to a different site on the enzyme called the **allosteric site**.

When the inhibitor binds at the **allosteric site**, it **changes the shape of the active site** in such a way that the natural substrate can no longer recognise it. Even though the active site is empty, it no longer fits the substrate, so catalysis stops.

#### Permanent Blocking via Covalent Bonds

Sometimes, the bond formed between an enzyme and a non-competitive inhibitor is a **strong covalent bond** that cannot be broken easily. In this case:

1. The enzyme is **blocked permanently**.
2. The body cannot simply release the inhibitor from the enzyme.
3. Instead, the body **degrades the enzyme-inhibitor complex** and **synthesizes a new enzyme** to restore function.

### Comparing Competitive and Non-Competitive Inhibitors

| Feature | Competitive Inhibitor | Non-Competitive Inhibitor |
| --- | --- | --- |
| Binding site on enzyme | Active site | Allosteric site (a site different from the active site) |
| Interaction with substrate | Competes directly with the natural substrate | Does not compete for the active site |
| Effect on active site shape | Does not alter shape; physically blocks the site | Changes the shape of the active site so the substrate cannot recognise it |
| Strong covalent bond outcome | Blocks active site | Blocks enzyme permanently; body degrades the complex and synthesizes new enzyme |

## Worked Examples

### Example 1: Identifying the Two Functions of an Enzyme

**Problem:** An enzyme catalyses the conversion of a substrate $S$ into a product $P$ inside a cell. Explain the two specific roles the enzyme performs at its active site to make this reaction happen.

**Idea / Strategy:** Break down enzyme catalysis into its two core functions: positioning the substrate and chemically attacking it.

**Step 1:** Identify the positioning role. The active site of the enzyme holds the substrate molecule $S$ in a suitable orientation so that it can be attacked effectively by the reagent.

**Step 2:** Identify the chemical reaction role. The enzyme provides functional groups at the active site that directly attack the held substrate and carry out the chemical reaction to form the product $P$.

**Answer:** The enzyme (1) holds the substrate in a suitable position at the active site for effective attack, and (2) provides functional groups that attack the substrate to carry out the chemical reaction.

### Example 2: Distinguishing Competitive vs. Non-Competitive Drug Action

**Problem:** Two experimental drugs, Drug X and Drug Y, both stop an enzyme from converting its natural substrate $S$ into product. Drug X binds directly at the same pocket where $S$ normally attaches. Drug Y binds to a separate pocket on the enzyme, causing the original pocket to twist out of shape. Classify Drug X and Drug Y.

**Idea / Strategy:** Compare the binding location of each drug (active site vs. allosteric site) and how it prevents substrate binding.

**Step 1:** Analyze Drug X. Drug X attaches to the active site the exact same site used by the natural substrate $S$. Because it competes with $S$ for attachment on the active site, Drug X is a **competitive inhibitor**.

**Step 2:** Analyze Drug Y. Drug Y binds to a different site (the **allosteric site**) and changes the shape of the active site so that $S$ can no longer recognise it. Therefore, Drug Y is a **non-competitive inhibitor**.

**Answer:** Drug X is a **competitive inhibitor**, and Drug Y is a **non-competitive inhibitor**.

### Example 3: Fate of an Enzyme Under Permanent Covalent Inhibition

**Problem:** A non-competitive inhibitor binds to the allosteric site of an enzyme through a strong covalent bond that cannot be broken easily. How does the body restore normal enzyme activity?

**Idea / Strategy:** Recall what happens when an enzyme-inhibitor bond is too strong to dissociate reversibly.

**Step 1:** Recognize that a strong covalent bond between the enzyme and the inhibitor cannot be broken easily, so the enzyme is **blocked permanently**.

**Step 2:** Determine the body's biological response. Because the blocked enzyme cannot be freed, the body **degrades the enzyme-inhibitor complex** and **synthesizes a new enzyme** to replace it.

**Answer:** The enzyme is permanently blocked; the body restores activity by degrading the enzyme-inhibitor complex and synthesizing new enzyme molecules.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| --- | --- | --- |
| Enzyme-Substrate Binding | $E + S \rightleftharpoons ES$ | Enzyme holds substrate $S$ at the active site in a suitable position |
| Catalytic Product Formation | $ES \longrightarrow E + P$ | Functional groups attack $S$ to form product $P$ and regenerate enzyme $E$ |
| Competitive Inhibition | $E + I \rightleftharpoons EI$ | Drug $I$ competes with substrate $S$ for the active site |
| Non-Competitive Inhibition | $E_{\text{allosteric}} + I \longrightarrow EI_{\text{deformed}}$ | Inhibitor binds allosteric site, changing active site shape so $S$ cannot recognise it |

## Common Mistakes and JEE Traps

1. **Confusing where competitive and non-competitive inhibitors bind:**
   - **Wrong:** Thinking all enzyme inhibitors bind directly to the active site.
   - **Right:** Only **competitive inhibitors** bind to the **active site**. **Non-competitive inhibitors** bind to a different site called the **allosteric site**.

2. **Thinking non-competitive inhibitors block the active site physically:**
   - **Wrong:** Saying a non-competitive inhibitor sits inside the active site to block the substrate.
   - **Right:** A non-competitive inhibitor binds at the **allosteric site**, which **changes the shape of the active site** so that the substrate cannot recognise it.

3. **Assuming all enzyme inhibition is easily reversible:**
   - **Wrong:** Believing the enzyme always recovers once the drug leaves.
   - **Right:** If the bond between an enzyme and an inhibitor is a **strong covalent bond**, the enzyme is **blocked permanently**; the body must **degrade the enzyme-inhibitor complex** and **synthesize new enzyme**.

## Quick Check (Try It Yourself)

**Question 1:** What is the chemical nature of enzymes, and what role do they play in the body?

<details>
<summary>Show Answer & Explanation</summary>

Enzymes are **proteins** that perform the role of **biological catalysts** in the body. They accelerate biochemical reactions by holding the substrate at the active site and providing functional groups to attack the substrate.

</details>

**Question 2:** A drug prevents a natural substrate from binding by attaching to the enzyme's allosteric site. How does this stop the reaction?

<details>
<summary>Show Answer & Explanation</summary>

This is **non-competitive inhibition**. Binding of the drug at the **allosteric site** changes the **shape of the active site** in such a way that the natural substrate can no longer recognise it, preventing substrate binding and catalysis.

</details>

**Question 3:** What happens when a non-competitive inhibitor forms a strong covalent bond with an enzyme that cannot be broken easily?

<details>
<summary>Show Answer & Explanation</summary>

The enzyme is **blocked permanently**. To restore function, the body **degrades the enzyme-inhibitor complex** and **synthesizes a new enzyme**.

</details>

