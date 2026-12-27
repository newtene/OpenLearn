## Introduction

Imagine snapping two Lego bricks together and popping off one tiny cap to lock them into place. That is the core idea behind how aldehydes and ketones react with ammonia ($\text{NH}_3$) and its nitrogen-containing derivatives ($\text{H}_2\text{N}-\text{Z}$). Instead of breaking the molecule apart, the nitrogen atom forms a strong bond to the carbonyl carbon, and a small molecule of water ($\text{H}_2\text{O}$) leaves to seal a new carbon-nitrogen double bond ($\text{C}=\text{N}$).

Why does this matter? First, these addition-elimination (condensation) reactions turn liquid or volatile aldehydes and ketones into crisp, crystalline solids with sharp, characteristic colors most famously the bright **yellow precipitate** produced by **2,4-dinitrophenylhydrazine** (Brady's or Borsch's reagent), which chemists use as a classic laboratory test to detect carbonyl groups. Second, reacting carbonyl compounds with primary and secondary amines builds **imines** and **enamines**, which are foundational building blocks in organic synthesis.

Before diving in, make sure you are comfortable with two prerequisites:
- **Carbonyl polarity and hybridization:** In a carbonyl group ($\text{C}=\text{O}$), the carbon is $sp^2$ hybridized with bond angles near $120^\circ$. Because oxygen is strongly electronegative, it pulls the $\pi$ electrons toward itself ($\text{C}^{\delta+}=\text{O}^{\delta-}$), leaving the carbon electron-deficient and ready for attack by a nucleophile.
- **Amine classification:** Knowing the difference between ammonia ($\text{NH}_3$), a primary ($1^\circ$) amine ($\text{R}-\text{NH}_2$), and a secondary ($2^\circ$) amine ($\text{R}_2\text{NH}$).

## Why Carbonyls Condense with Nitrogen Nucleophiles

In a typical Nucleophilic Addition Reaction (NAR), a nucleophile attacks the electron-deficient carbonyl carbon ($\text{C}^{\delta+}$) while an electrophile (such as $\text{H}^+$) binds to the negatively charged oxygen. When the nucleophile is ammonia or an ammonia derivative ($\text{H}_2\text{N}-\text{Z}$), the reaction does not stop at simple addition. Instead, it undergoes **addition followed by elimination of water**, which is why it is called a **condensation reaction** or **addition-elimination reaction**.

These reactions proceed best in a **weakly acidic medium**. Why? Think of it as a balancing act: a small amount of acid ($\text{H}^+$) protonates the carbonyl oxygen, making the carbonyl carbon even more electrophilic, and later protonates the $-\text{OH}$ group so it can leave as a neutral water molecule ($\text{H}_2\text{O}$).

```mermaid
flowchart LR
    A["Carbonyl (C=O) + H2N-Z"] --> B["Weakly Acidic Medium (H+)"]
    B --> C["Nucleophilic Addition to Carbon"]
    C --> D["Tetrahedral Intermediate (C(OH)(NHZ))"]
    D --> E["Elimination of H2O"]
    E --> F["Condensation Product (C=N-Z)"]
```

### Step-by-Step Mechanism of $\text{H}_2\text{N}-\text{Z}$ Condensation

Let us trace every electron-pushing step of the acid-catalyzed addition-elimination pathway between a carbonyl compound ($\text{C}=\text{O}$) and an ammonia derivative ($\text{H}_2\text{N}-\text{Z}$).

### Step 1: Protonation of the Carbonyl Oxygen

The lone pair on the carbonyl oxygen picks up a proton ($\text{H}^+$) from the weakly acidic medium, activating the carbonyl carbon toward nucleophilic attack.

$$
\text{C}=\text{O} + \text{H}^+ \rightleftharpoons \text{C}=\text{OH}^+
$$

### Step 2: Nucleophilic Attack by $\text{H}_2\text{N}-\text{Z}$

The nitrogen lone pair on $\text{H}_2\text{N}-\text{Z}$ attacks the electrophilic carbonyl carbon, pushing the $\pi$ electrons onto oxygen to form a protonated tetrahedral intermediate.

$$
\text{C}=\text{OH}^+ + \text{H}_2\text{N}-\text{Z} \rightleftharpoons \text{C}(\text{OH})(\text{NH}_2^+\text{Z})
$$

### Step 3: Proton Transfer (Preparing the Leaving Group)

A proton is transferred from the positively charged nitrogen ($-\text{NH}_2^+\text{Z}$) to the hydroxyl oxygen ($-\text{OH}$), converting $-\text{OH}$ into a good leaving group ($-\text{OH}_2^+$).

$$
\text{C}(\text{OH})(\text{NH}_2^+\text{Z}) \rightleftharpoons \text{C}(\text{OH}_2^+)(\text{NHZ})
$$

### Step 4: Elimination of Water ($\text{H}_2\text{O}$)

The nitrogen lone pair pushes down to form a $\text{C}=\text{N}$ double bond, kicking out a neutral water molecule ($-\text{H}_2\text{O}$).

$$
\text{C}(\text{OH}_2^+)(\text{NHZ}) \longrightarrow \text{C}=\text{NH}^+\text{Z} + \text{H}_2\text{O}
$$

### Step 5: Deprotonation to the Final Product

Finally, losing $\text{H}^+$ regenerates the acid catalyst and yields the neutral condensation product ($\text{C}=\text{N}-\text{Z}$).

$$
\text{C}=\text{NH}^+\text{Z} \longrightarrow \text{C}=\text{N}-\text{Z} + \text{H}^+
$$

## Reactions with Ammonia, Primary Amines, and Secondary Amines

Not all nitrogen nucleophiles have two hydrogens to lose as water. Depending on whether you use ammonia ($\text{NH}_3$), a $1^\circ$ amine, or a $2^\circ$ amine, the final carbon-nitrogen bond looks different.

### Reaction with Ammonia and Primary Amines

When a carbonyl compound reacts with **ammonia ($\text{NH}_3$)**, it loses $\text{H}_2\text{O}$ to form an **imine** ($\text{C}=\text{NH}$).

![Condensation of a carbonyl compound with a primary amine to form an imine and water](assets/imine-formation.webp)
*Figure: Reaction of an aldehyde or ketone with a primary amine yielding an N-alkylimine and water.*

$$
\text{R}_2\text{C}=\text{O} + \text{NH}_3 \longrightarrow \text{R}_2\text{C}=\text{NH} + \text{H}_2\text{O}
$$

When a carbonyl compound reacts with a **primary ($1^\circ$) amine ($\text{R}'-\text{NH}_2$)**, the nitrogen still carries two hydrogens, so it condenses with the carbonyl oxygen to form water and produces an **$N$-alkylimine** ($\text{C}=\text{N}-\text{R}'$).

$$
\text{R}_2\text{C}=\text{O} + \text{H}_2\text{N}-\text{R}' \longrightarrow \text{R}_2\text{C}=\text{N}-\text{R}' + \text{H}_2\text{O}
$$

### Reaction with Secondary Amines

A **secondary ($2^\circ$) amine ($\text{R}'_2\text{NH}$)** has only **one** hydrogen atom attached to nitrogen. After nucleophilic addition and elimination of water, the nitrogen cannot form a neutral $\text{C}=\text{N}$ double bond because it already has two alkyl groups attached. Instead, a proton is removed from the adjacent $\alpha$-carbon to form a carbon-carbon double bond ($\text{C}=\text{C}$) next to the nitrogen atom, giving an **enamine** ("ene" + "amine").

$$
\text{R}-\text{CH}_2-\text{C}(=\text{O})-\text{R}'' + \text{HNR}'_2 \longrightarrow \text{R}-\text{CH}=\text{C}(\text{NR}'_2)-\text{R}'' + \text{H}_2\text{O}
$$

## Reactions with $\text{H}_2\text{N}-\text{Z}$ Derivatives

When one hydrogen of ammonia ($\text{NH}_3$) is replaced by a group $\text{Z}$ ($\text{NH}_3 \xrightarrow{-\text{H}, +\text{Z}} \text{H}_2\text{N}-\text{Z}$), the resulting ammonia derivative undergoes clean condensation with aldehydes and ketones in weakly acidic medium:

$$
\text{C}=\text{O} + \text{H}_2\text{N}-\text{Z} \longrightarrow \text{C}=\text{N}-\text{Z} + \text{H}_2\text{O}
$$

Intuitively, you can predict the product of any $\text{H}_2\text{N}-\text{Z}$ reaction by visually stripping away the $\text{O}$ from $\text{C}=\text{O}$ and the $\text{H}_2$ from $\text{H}_2\text{N}-\text{Z}$ to release $\text{H}_2\text{O}$, then joining the carbon and nitrogen with a double bond.

| Group $\text{Z}$ | Reagent Formula ($\text{H}_2\text{N}-\text{Z}$) | Reagent Name | Product Structure ($\text{C}=\text{N}-\text{Z}$) | Product Name / Observation |
| :--- | :--- | :--- | :--- | :--- |
| $-\text{OH}$ | $\text{NH}_2\text{OH}$ | Hydroxylamine | $\text{C}=\text{N}-\text{OH}$ | Aldoxime (from aldehyde) / Ketoxime (from ketone) |
| $-\text{NH}_2$ | $\text{NH}_2\text{NH}_2$ | Hydrazine | $\text{C}=\text{N}-\text{NH}_2$ | Hydrazone |
| $-\text{NHC}_6\text{H}_5$ | $\text{C}_6\text{H}_5\text{NHNH}_2$ | Phenylhydrazine | $\text{C}=\text{N}-\text{NHC}_6\text{H}_5$ | Phenylhydrazone |
| $-\text{NH}-\text{C}_6\text{H}_3(\text{NO}_2)_2$ | $\text{H}_2\text{N}-\text{NH}-\text{C}_6\text{H}_3(\text{NO}_2)_2$ | 2,4-Dinitrophenylhydrazine (2,4-DNP) | $\text{C}=\text{N}-\text{NH}-\text{C}_6\text{H}_3(\text{NO}_2)_2$ | 2,4-Dinitrophenylhydrazone (Yellow precipitate) |
| $-\text{NHCONH}_2$ | $\text{NH}_2\text{NHCONH}_2$ | Semicarbazide | $\text{C}=\text{N}-\text{NHCONH}_2$ | Semicarbazone |

### Hydroxylamine, Hydrazine, and Phenylhydrazine

- **Hydroxylamine ($\text{NH}_2\text{OH}$):** Reacts with an aldehyde ($\text{R}-\text{CHO}$) to give an **aldoxime** ($\text{R}-\text{CH}=\text{NOH}$) and with a ketone to give a **ketoxime**, eliminating $\text{H}_2\text{O}$.
- **Hydrazine ($\text{NH}_2\text{NH}_2$):** Condenses with aldehydes or ketones to form a **hydrazone** ($\text{C}=\text{NNH}_2$). Hydrazone formation is also the first step in the Wolff-Kishner reduction, where heating the hydrazone in basic solution removes oxygen as water and converts the carbonyl group into a methylene group ($-\text{CH}_2-$).
- **Phenylhydrazine ($\text{C}_6\text{H}_5\text{NHNH}_2$):** Condenses with carbonyl compounds to yield a **phenylhydrazone** ($\text{C}=\text{NNHC}_6\text{H}_5$).

### Brady's Test: 2,4-Dinitrophenylhydrazine (2,4-DNP)

**2,4-Dinitrophenylhydrazine (2,4-DNP)** also known as **Brady's reagent** or **Borsch's reagent** has two nitro ($-\text{NO}_2$) groups at positions 2 and 4 of the benzene ring. When treated with an aldehyde or ketone in weakly acidic medium, it eliminates water and forms a **2,4-dinitrophenylhydrazone**, which separates out as a **yellow precipitate**. This makes 2,4-DNP a classic qualitative test for carbonyl compounds.

![Mechanism of Brady's test with 2,4-dinitrophenylhydrazine forming a 2,4-dinitrophenylhydrazone](assets/dnph-mechanism-svg.webp)
*Figure: Addition-elimination mechanism of 2,4-dinitrophenylhydrazine (Brady's reagent) with a carbonyl compound.*

### Semicarbazide and Semicarbazone Formation

**Semicarbazide ($\text{NH}_2\text{NHCONH}_2$)** condenses with aldehydes and ketones to form a **semicarbazone** ($\text{C}=\text{NNHCONH}_2$). Notice that semicarbazide has two $-\text{NH}_2$ groups: one attached directly to the $-\text{NH}-$ group (the hydrazine-like end) and one attached to the carbonyl $-\text{C}=\text{O}$ group (the amide end). The lone pair on the amide $-\text{NH}_2$ is delocalized into the adjacent $\text{C}=\text{O}$ by resonance, so it is **not** available for nucleophilic attack; only the free $-\text{NH}_2$ attached to $-\text{NH}-$ reacts with the aldehyde or ketone.

## Progressive Worked Examples

### Example 1: Predicting the Product with Hydroxylamine and Phenylhydrazine

**Idea / Strategy:** Identify the carbonyl group ($\text{C}=\text{O}$) and the $-\text{NH}_2$ group of the ammonia derivative ($\text{H}_2\text{N}-\text{Z}$), remove $\text{H}_2\text{O}$, and join the carbon and nitrogen with a double bond.

Write the balanced reactions of propanone ($\text{CH}_3\text{COCH}_3$) with:
1. Hydroxylamine ($\text{NH}_2\text{OH}$)
2. Phenylhydrazine ($\text{C}_6\text{H}_5\text{NHNH}_2$)

**Solution:**

1. For hydroxylamine, $\text{Z} = -\text{OH}$. Removing $\text{O}$ from propanone and $\text{H}_2$ from $\text{NH}_2\text{OH}$ gives water and **propanone oxime** (a ketoxime):

$$
(\text{CH}_3)_2\text{C}=\text{O} + \text{H}_2\text{N}-\text{OH} \longrightarrow (\text{CH}_3)_2\text{C}=\text{N}-\text{OH} + \text{H}_2\text{O}
$$

2. For phenylhydrazine, $\text{Z} = -\text{NHC}_6\text{H}_5$. Removing $\text{H}_2\text{O}$ yields **propanone phenylhydrazone**:

$$
(\text{CH}_3)_2\text{C}=\text{O} + \text{H}_2\text{N}-\text{NHC}_6\text{H}_5 \longrightarrow (\text{CH}_3)_2\text{C}=\text{N}-\text{NHC}_6\text{H}_5 + \text{H}_2\text{O}
$$

### Example 2: Distinguishing $1^\circ$ and $2^\circ$ Amine Products

**Idea / Strategy:** Check how many hydrogens are on the amine nitrogen. A $1^\circ$ amine ($\text{R}-\text{NH}_2$) has two hydrogens and forms an $N$-alkylimine; a $2^\circ$ amine ($\text{R}_2\text{NH}$) has only one hydrogen and must lose an $\alpha$-hydrogen from the carbonyl compound to form an enamine.

Predict the organic product when acetaldehyde ($\text{CH}_3\text{CHO}$) reacts in weakly acidic medium with:
1. Methylamine ($\text{CH}_3\text{NH}_2$)
2. Dimethylamine ($(\text{CH}_3)_2\text{NH}$)

**Solution:**

1. Methylamine is a $1^\circ$ amine. It condenses with acetaldehyde by losing $\text{H}_2\text{O}$ across $\text{C}=\text{O}$ and $-\text{NH}_2$ to give an **$N$-alkylimine** ($N$-methylethanimine):

$$
\text{CH}_3-\text{CH}=\text{O} + \text{H}_2\text{N}-\text{CH}_3 \longrightarrow \text{CH}_3-\text{CH}=\text{N}-\text{CH}_3 + \text{H}_2\text{O}
$$

2. Dimethylamine is a $2^\circ$ amine with only one $\text{N}-\text{H}$ bond. After addition and loss of $\text{OH}^-$ (as $\text{H}_2\text{O}$), an $\alpha$-proton from the $-\text{CH}_3$ group of acetaldehyde is eliminated to form a $\text{C}=\text{C}$ double bond, yielding an **enamine**:

$$
\text{CH}_3-\text{CH}=\text{O} + \text{HN}(\text{CH}_3)_2 \longrightarrow \text{CH}_2=\text{CH}-\text{N}(\text{CH}_3)_2 + \text{H}_2\text{O}
$$

### Example 3: Reactivity Order and Brady's Test

**Idea / Strategy:** Condensation with $\text{H}_2\text{N}-\text{Z}$ is a Nucleophilic Addition Reaction (NAR) followed by elimination. Reactivity toward NAR increases when the carbonyl carbon is less sterically hindered and more electron-deficient (attached to $-I$ groups rather than $+I$ alkyl groups).

Arrange $\text{HCHO}$, $\text{CH}_3\text{CHO}$, and $\text{CH}_3\text{COCH}_3$ in decreasing order of reactivity toward 2,4-DNP, and state the visual observation when each reacts with Brady's reagent.

**Solution:**

1. **Reactivity comparison:**
   - $\text{HCHO}$ has two small $\text{H}$ atoms, minimal steric hindrance, and no electron-donating $+I$ alkyl groups.
   - $\text{CH}_3\text{CHO}$ has one $+I$ methyl group, which slightly reduces the $\delta+$ charge on the carbonyl carbon and adds mild steric hindrance.
   - $\text{CH}_3\text{COCH}_3$ has two $+I$ methyl groups, making its carbonyl carbon the least electrophilic and most sterically hindered of the three.

$$
\text{HCHO} > \text{CH}_3\text{CHO} > \text{CH}_3\text{COCH}_3
$$

2. **Visual observation:** All three carbonyl compounds react with 2,4-DNP (Brady's reagent) in weakly acidic medium to form their respective 2,4-dinitrophenylhydrazones, appearing as a **yellow precipitate**.

## Quick Formula Summary

| Quantity / Reaction | Formula | Meaning / Context |
| :--- | :--- | :--- |
| General $\text{H}_2\text{N}-\text{Z}$ condensation | $\text{C}=\text{O} + \text{H}_2\text{N}-\text{Z} \longrightarrow \text{C}=\text{N}-\text{Z} + \text{H}_2\text{O}$ | Addition-elimination in weakly acidic medium |
| Ammonia ($\text{NH}_3$) reaction | $\text{C}=\text{O} + \text{NH}_3 \longrightarrow \text{C}=\text{NH} + \text{H}_2\text{O}$ | Forms an **imine** |
| $1^\circ$ amine ($\text{R}'\text{NH}_2$) reaction | $\text{C}=\text{O} + \text{R}'\text{NH}_2 \longrightarrow \text{C}=\text{N}-\text{R}' + \text{H}_2\text{O}$ | Forms an **$N$-alkylimine** |
| $2^\circ$ amine ($\text{R}'_2\text{NH}$) reaction | $-\text{CH}_2-\text{C}(=\text{O})- + \text{R}'_2\text{NH} \longrightarrow -\text{CH}=\text{C}(\text{NR}'_2)- + \text{H}_2\text{O}$ | Forms an **enamine** |
| Hydroxylamine ($\text{NH}_2\text{OH}$) | $\text{R}-\text{CH}=\text{O} + \text{NH}_2\text{OH} \longrightarrow \text{R}-\text{CH}=\text{NOH} + \text{H}_2\text{O}$ | Forms **aldoxime** / **ketoxime** |
| Hydrazine ($\text{NH}_2\text{NH}_2$) | $\text{R}-\text{CH}=\text{O} + \text{NH}_2\text{NH}_2 \longrightarrow \text{R}-\text{CH}=\text{NNH}_2 + \text{H}_2\text{O}$ | Forms **hydrazone** |
| Phenylhydrazine ($\text{C}_6\text{H}_5\text{NHNH}_2$) | $\text{R}-\text{CH}=\text{O} + \text{C}_6\text{H}_5\text{NHNH}_2 \longrightarrow \text{R}-\text{CH}=\text{NNHC}_6\text{H}_5 + \text{H}_2\text{O}$ | Forms **phenylhydrazone** |
| 2,4-DNP (Brady's / Borsch's reagent) | $\text{C}=\text{O} + 2,4\text{-DNP} \longrightarrow 2,4\text{-Dinitrophenylhydrazone} + \text{H}_2\text{O}$ | Gives **yellow precipitate** |
| Semicarbazide ($\text{NH}_2\text{NHCONH}_2$) | $\text{R}-\text{CH}=\text{O} + \text{NH}_2\text{NHCONH}_2 \longrightarrow \text{R}-\text{CH}=\text{NNHCONH}_2 + \text{H}_2\text{O}$ | Forms **semicarbazone** |

## Common Mistakes and JEE Traps

1. **Trap 1: Confusing $1^\circ$ and $2^\circ$ amine products**
   - *Wrong:* Assuming all amines react with aldehydes and ketones to give imines ($\text{C}=\text{N}-\text{R}$).
   - *Right:* Only $\text{NH}_3$ (giving an imine) and $1^\circ$ amines (giving an $N$-alkylimine) form $\text{C}=\text{N}$ products. Secondary ($2^\circ$) amines lack a second $\text{N}-\text{H}$ hydrogen and instead form **enamines** ($\text{C}=\text{C}-\text{NR}_2$).

2. **Trap 2: Attacking with the wrong $-\text{NH}_2$ in semicarbazide**
   - *Wrong:* Connecting the carbonyl carbon to the $-\text{NH}_2$ next to the $\text{C}=\text{O}$ group of semicarbazide ($\text{NH}_2\text{NHCONH}_2$).
   - *Right:* The amide $-\text{NH}_2$ (next to $\text{C}=\text{O}$) is tied up in resonance, so it is non-nucleophilic. Always condense through the free $-\text{NH}_2$ attached to $-\text{NH}-$ to form $\text{C}=\text{NNHCONH}_2$.

3. **Trap 3: Mixing up Brady's reagent with Schiff's or Tollens' reagent**
   - *Wrong:* Thinking 2,4-DNP (Brady's reagent) distinguishes aldehydes from ketones.
   - *Right:* Both aldehydes and ketones react with 2,4-DNP (Brady's / Borsch's reagent) to give a **yellow precipitate** of 2,4-dinitrophenylhydrazone. It tests for the **carbonyl group** in general, not specifically for aldehydes.

## Quick Check (Try It Yourself)

1. Identify the product class formed when benzaldehyde ($\text{C}_6\text{H}_5\text{CHO}$) is treated with hydroxylamine ($\text{NH}_2\text{OH}$) in weakly acidic medium, and write its structural formula.

<details>
<summary>Show Answer & Explanation</summary>

Benzaldehyde reacts with hydroxylamine ($\text{NH}_2\text{OH}$) by eliminating $\text{H}_2\text{O}$ to form an **aldoxime** (specifically benzaldoxime).

$$
\text{C}_6\text{H}_5\text{CH}=\text{O} + \text{H}_2\text{N}-\text{OH} \longrightarrow \text{C}_6\text{H}_5\text{CH}=\text{N}-\text{OH} + \text{H}_2\text{O}
$$

</details>

2. Cyclohexanone reacts with a secondary ($2^\circ$) amine such as $\text{HN}(\text{CH}_3)_2$ in weakly acidic medium. What functional group is formed in the final product, and why is an imine not formed?

<details>
<summary>Show Answer & Explanation</summary>

An **enamine** is formed. A secondary amine ($\text{R}_2\text{NH}$) has only one hydrogen on nitrogen, so after nucleophilic addition and elimination of water, it cannot lose a second proton from nitrogen to form a neutral $\text{C}=\text{N}$ bond. Instead, a proton is lost from the adjacent $\alpha$-carbon to form a $\text{C}=\text{C}-\text{N}(\text{CH}_3)_2$ linkage.

</details>

3. Which reagent among $\text{NH}_2\text{OH}$, $\text{NH}_2\text{NH}_2$, $\text{C}_6\text{H}_5\text{NHNH}_2$, and $2,4\text{-DNP}$ is known as Brady's (or Borsch's) reagent, and what is the visible sign of a positive test with acetone?

<details>
<summary>Show Answer & Explanation</summary>

**2,4-Dinitrophenylhydrazine (2,4-DNP)** is known as Brady's reagent (or Borsch's reagent). With acetone, it undergoes condensation eliminating $\text{H}_2\text{O}$ to form a **yellow precipitate** of acetone 2,4-dinitrophenylhydrazone.

</details>

