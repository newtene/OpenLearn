## Introduction

Amines are among the most important nitrogen-containing organic compounds in chemistry and biology. Understanding how they are built, how they are classified, and how their three-dimensional shape behaves is the foundation for predicting their physical properties, basicity, and chemical reactivity.

Think of ammonia ($\text{NH}_3$) as a three-legged stool with a nitrogen atom at the seat and three hydrogen atoms as the legs. If you swap out one, two, or all three of those hydrogen "legs" for carbon-containing alkyl groups ($-\text{R}$), you create a family of molecules called **amines**. Just as swapping different legs changes how a stool looks and behaves, changing how many alkyl groups are attached to nitrogen changes an amine's class and chemical behavior.

Before starting this lesson, you should be comfortable with:
- Basic covalent bonding and the valency of carbon ($4$), nitrogen ($3$), and hydrogen ($1$).
- The concept of alkyl groups ($-\text{R}$) derived from alkanes.
- Basic ideas of chirality (nonsuperimposable mirror images, or enantiomers).

## What Are Amines?

**Amines** are organic derivatives of ammonia ($\text{NH}_3$) in which one or more hydrogen atoms are replaced by alkyl group(s).

Starting from ammonia ($\text{NH}_3$), the nitrogen atom forms three single covalent bonds and retains one lone pair of electrons. When we replace hydrogen atoms one by one with an alkyl group ($\text{R}$), we move step-by-step through the amine family:

$$
\text{NH}_3 \xrightarrow[-\text{H}]{+\text{R}} \text{RNH}_2 \xrightarrow[-\text{H}]{+\text{R}} \text{R}_2\text{NH} \xrightarrow[-\text{H}]{+\text{R}} \text{R}_3\text{N}
$$

## Classification of Amines

Amines are classified as **primary ($1^\circ$)**, **secondary ($2^\circ$)**, or **tertiary ($3^\circ$)** depending on the **number of alkyl groups directly attached to the nitrogen atom**.

![General structural formulae comparing primary, secondary, and tertiary amines](assets/amine-classification.webp)
*Figure: Comparison of primary (RNH2), secondary (R2NH), and tertiary (R3N) amine structures based on the number of alkyl groups attached to nitrogen.*

```mermaid
flowchart TD
    A["Ammonia: NH3"] -->|Replace 1 H with R| B["Primary (1°) Amine: RNH2"]
    B -->|Replace 1 H with R| C["Secondary (2°) Amine: R2NH"]
    C -->|Replace 1 H with R| D["Tertiary (3°) Amine: R3N"]
```

Notice how the classification depends **only** on the nitrogen atom's direct attachments, not on how branched the alkyl groups themselves are. Let us compare all three classes side by side:

| Class of Amine | Degree | Number of Alkyl Groups on N | Number of H Atoms on N | General Structure |
| :--- | :--- | :--- | :--- | :--- |
| Primary amine | $1^\circ$ | $1$ | $2$ | $\text{RNH}_2$ |
| Secondary amine | $2^\circ$ | $2$ | $1$ | $\text{R}_2\text{NH}$ |
| Tertiary amine | $3^\circ$ | $3$ | $0$ | $\text{R}_3\text{N}$ |

Note: If a fourth alkyl group is attached to nitrogen using its lone pair, the species becomes a positively charged **quaternary ammonium salt** ($\text{R}_4\text{N}^+\text{X}^-$), which is an ionic salt rather than a neutral amine.

## Deriving the General Formula of Saturated Aliphatic Amines

Before writing down the general formula, let us see *why* all saturated acyclic (non-ring) primary, secondary, and tertiary amines share the exact same molecular formula pattern.

Every time you replace a hydrogen atom ($-\text{H}$) on ammonia with a saturated alkyl group ($-\text{C}_m\text{H}_{2m+1}$), you remove $1$ hydrogen atom and add $m$ carbon atoms along with $2m+1$ hydrogen atoms. The net change is adding $\text{C}_m\text{H}_{2m}$ (i.e., $m$ $\text{CH}_2$ units) to $\text{NH}_3$!

### Step-by-Step Derivation

1. Start with ammonia: $\text{NH}_3$ ($0$ carbons, $3$ hydrogens, $1$ nitrogen).
2. Suppose we replace one, two, or three hydrogens with saturated alkyl groups containing a total of $n$ carbon atoms.
3. For a primary amine ($\text{RNH}_2$) with $\text{R} = \text{C}_n\text{H}_{2n+1}$:

$$
\text{Total H atoms} = (2n + 1) + 2 = 2n + 3
$$

4. For a secondary amine ($\text{R}_1\text{R}_2\text{NH}$) where the two alkyl groups have $a$ and $b$ carbons ($a + b = n$):

$$
\text{Total H atoms} = (2a + 1) + (2b + 1) + 1 = 2(a + b) + 3 = 2n + 3
$$

5. For a tertiary amine ($\text{R}_1\text{R}_2\text{R}_3\text{N}$) where the three alkyl groups have $a$, $b$, and $c$ carbons ($a + b + c = n$):

$$
\text{Total H atoms} = (2a + 1) + (2b + 1) + (2c + 1) = 2(a + b + c) + 3 = 2n + 3
$$

In every case, the general formula for saturated aliphatic amines is:

$$
\text{C}_n\text{H}_{2n+3}\text{N}
$$

## Stereochemistry of Amines and Pyramidal Inversion

A nitrogen atom in an amine is bonded to three groups (alkyl groups or hydrogens) and has one lone pair of electrons. When a nitrogen atom is attached to **three different groups** (for example, $\text{R}_1\text{R}_2\text{R}_3\text{N}$ or $\text{R}_1\text{R}_2\text{NH}$ where the groups and the lone pair are all distinct), that nitrogen atom is a **chiral nitrogen atom**.

![Diagram showing rapid pyramidal inversion of a chiral amine between two enantiomeric forms](assets/amine-pyramidal-inversion.webp)
*Figure: Rapid pyramidal inversion interconverts one enantiomeric form of a chiral amine into its mirror image, preventing resolution.*

At first glance, you might expect such a chiral amine to exist as two separable, mirror-image enantiomers (a $d$-form and an $l$-form), just like a chiral carbon atom with four different groups.

However, **amines with a chiral nitrogen atom cannot be resolved into enantiomeric forms**.

Why? Because of **rapid pyramidal inversion** (often pictured like an umbrella flipping inside out in a strong wind). The nitrogen atom rapidly flips from one pyramidal arrangement to its mirror-image pyramidal arrangement, passing through a flat state in between. Because one enantiomeric form rapidly interconverts into the other at room temperature, any sample exists as an inseparable $50:50$ mixture of both forms and cannot be resolved into optically active enantiomers.

## Worked Examples

### Example 1: Classifying Amines by Degree

**Idea / Strategy:** Count the number of alkyl (or carbon) groups directly bonded to the nitrogen atom. Ignore branching within the carbon chain itself.

Classify each of the following amines as primary ($1^\circ$), secondary ($2^\circ$), or tertiary ($3^\circ$):
1. $\text{CH}_3\text{CH}_2\text{NH}_2$
2. $(\text{CH}_3)_2\text{NH}$
3. $(\text{CH}_3)_3\text{CNH}_2$
4. $\text{CH}_3\text{N}(\text{C}_2\text{H}_5)_2$

**Solution:**
1. In $\text{CH}_3\text{CH}_2\text{NH}_2$, the nitrogen atom is bonded to $1$ ethyl group ($-\text{CH}_2\text{CH}_3$) and $2$ hydrogen atoms. Therefore, it is a **primary ($1^\circ$) amine**.
2. In $(\text{CH}_3)_2\text{NH}$, the nitrogen atom is bonded to $2$ methyl groups ($-\text{CH}_3$) and $1$ hydrogen atom. Therefore, it is a **secondary ($2^\circ$) amine**.
3. In $(\text{CH}_3)_3\text{CNH}_2$, the nitrogen atom is bonded to **only $1$** alkyl group (the *tert*-butyl group, $-\text{C}(\text{CH}_3)_3$) and $2$ hydrogen atoms. Even though the carbon attached to nitrogen is tertiary, the amine itself is a **primary ($1^\circ$) amine**.
4. In $\text{CH}_3\text{N}(\text{C}_2\text{H}_5)_2$, the nitrogen atom is bonded to $3$ alkyl groups ($1$ methyl and $2$ ethyl groups) and $0$ hydrogen atoms. Therefore, it is a **tertiary ($3^\circ$) amine**.

### Example 2: Using the General Formula $\text{C}_n\text{H}_{2n+3}\text{N}$

**Idea / Strategy:** Substitute the carbon count $n$ into $\text{C}_n\text{H}_{2n+3}\text{N}$ to find the molecular formula, then distribute the $n$ carbons among $1$, $2$, or $3$ alkyl groups on nitrogen to write isomers of each class.

Determine the molecular formula of a saturated aliphatic amine with $n = 3$ carbon atoms, and write one structural example each for a $1^\circ$, $2^\circ$, and $3^\circ$ amine with this formula.

**Solution:**
1. Substitute $n = 3$ into the general formula $\text{C}_n\text{H}_{2n+3}\text{N}$:

$$
\text{Number of H atoms} = 2(3) + 3 = 9
$$

So the molecular formula is $\text{C}_3\text{H}_9\text{N}$.

2. Construct one example of each class using $3$ carbons total:
   - **Primary ($1^\circ$) amine:** All $3$ carbons are in one alkyl group attached to $-\text{NH}_2$: $\text{CH}_3\text{CH}_2\text{CH}_2\text{NH}_2$.
   - **Secondary ($2^\circ$) amine:** Split $3$ carbons into two alkyl groups ($1 + 2$) attached to $-\text{NH}-$: $\text{CH}_3\text{NH}\text{CH}_2\text{CH}_3$.
   - **Tertiary ($3^\circ$) amine:** Split $3$ carbons into three alkyl groups ($1 + 1 + 1$) attached to $-\text{N}-$: $(\text{CH}_3)_3\text{N}$.

### Example 3: Chiral Nitrogen and Optical Resolution

**Idea / Strategy:** Check whether the nitrogen atom has three different groups attached (plus its lone pair) to decide if nitrogen is chiral, and apply the principle of rapid pyramidal inversion to determine whether the enantiomers can be resolved.

Consider ethylmethylpropylamine, $\text{CH}_3\text{N}(\text{C}_2\text{H}_5)(\text{C}_3\text{H}_7)$.
1. Classify this amine as $1^\circ$, $2^\circ$, or $3^\circ$.
2. Does it contain a chiral nitrogen atom?
3. Can a sample of this amine be resolved into optically active $d$- and $l$-enantiomeric forms? Explain why or why not.

**Solution:**
1. The nitrogen atom is bonded to three alkyl groups ($-\text{CH}_3$, $-\text{C}_2\text{H}_5$, and $-\text{C}_3\text{H}_7$) and zero hydrogens, so it is a **tertiary ($3^\circ$) amine**.
2. **Yes**, the nitrogen atom is attached to three different alkyl groups ($-\text{CH}_3$, $-\text{C}_2\text{H}_5$, $-\text{C}_3\text{H}_7$) and carries a lone pair of electrons, making it a **chiral nitrogen atom**.
3. **No**, it cannot be resolved into enantiomeric forms. Even though the nitrogen center is chiral, one enantiomeric form rapidly converts into the other via **rapid pyramidal inversion** (nitrogen inversion), preventing separation of the two mirror-image forms.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Primary amine | $\text{RNH}_2$ | $1$ alkyl group and $2$ H atoms on nitrogen (dimensionless) |
| Secondary amine | $\text{R}_2\text{NH}$ | $2$ alkyl groups and $1$ H atom on nitrogen (dimensionless) |
| Tertiary amine | $\text{R}_3\text{N}$ | $3$ alkyl groups and $0$ H atoms on nitrogen (dimensionless) |
| General formula (saturated acyclic amine) | $\text{C}_n\text{H}_{2n+3}\text{N}$ | Molecular formula for $1^\circ$, $2^\circ$, and $3^\circ$ saturated amines ($n \ge 1$) |

## Common Mistakes and JEE Traps

1. **Confusing carbon degree with amine degree:**
   - **Wrong:** Calling $(\text{CH}_3)_3\text{CNH}_2$ a tertiary ($3^\circ$) amine because the carbon attached to nitrogen is bonded to three other carbons.
   - **Right:** Always count how many carbon/alkyl groups are attached **to the nitrogen atom**. In $(\text{CH}_3)_3\text{CNH}_2$, nitrogen has only $1$ alkyl group and $2$ hydrogens, so it is a **primary ($1^\circ$) amine**.

2. **Assuming every chiral nitrogen amine is optically active / resolvable:**
   - **Wrong:** Concluding that an amine like $\text{CH}_3\text{N}(\text{C}_2\text{H}_5)(\text{C}_3\text{H}_7)$ can be separated into $d$- and $l$-enantiomers just because its nitrogen atom has three different alkyl groups and a lone pair.
   - **Right:** Amines with a chiral nitrogen atom **cannot be resolved** into enantiomeric forms because rapid pyramidal inversion interconverts one enantiomeric form into the other.

3. **Miscounting hydrogens in the general formula:**
   - **Wrong:** Writing $\text{C}_n\text{H}_{2n+1}\text{N}$ by forgetting the extra two hydrogens on nitrogen.
   - **Right:** Saturated aliphatic amines have the general formula $\text{C}_n\text{H}_{2n+3}\text{N}$ (which applies equally to $1^\circ$, $2^\circ$, and $3^\circ$ saturated acyclic amines).

## Quick Check (Try It Yourself)

1. Classify $(\text{CH}_3)_2\text{CHNHCH}_3$ as a primary ($1^\circ$), secondary ($2^\circ$), or tertiary ($3^\circ$) amine.

<details>
<summary>Show Answer & Explanation</summary>

The compound $(\text{CH}_3)_2\text{CHNHCH}_3$ is a **secondary ($2^\circ$) amine**.

The nitrogen atom is directly bonded to **two** alkyl groups an isopropyl group, $-\text{CH}(\text{CH}_3)_2$, and a methyl group, $-\text{CH}_3$ along with one hydrogen atom ($\text{R}_2\text{NH}$).

</details>

2. A saturated acyclic tertiary amine has $4$ carbon atoms ($n = 4$). What is its molecular formula?

<details>
<summary>Show Answer & Explanation</summary>

The molecular formula is $\text{C}_4\text{H}_{11}\text{N}$.

Using the general formula for saturated aliphatic amines:

$$
\text{C}_n\text{H}_{2n+3}\text{N}
$$

For $n = 4$:

$$
\text{H count} = 2(4) + 3 = 11
$$

</details>

3. Can the chiral amine $\text{CH}_3\text{NHC}_2\text{H}_5$ (or an unsymmetrical tertiary amine $\text{R}_1\text{R}_2\text{R}_3\text{N}$) be resolved into separate $d$- and $l$-enantiomers at room temperature? State the reason.

<details>
<summary>Show Answer & Explanation</summary>

**No**, it cannot be resolved into enantiomeric forms.

Although an amine with three different groups (plus the lone pair) on nitrogen has a chiral nitrogen atom, **rapid inversion** of one enantiomeric form into the other (pyramidal inversion) prevents the two enantiomers from being isolated separately.

</details>

