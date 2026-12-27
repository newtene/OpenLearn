# Mild Oxidation with PCC and Oppenauer Oxidation

## Introduction

In organic synthesis, controlling how far a reaction goes is just as important as getting the reaction to start. Strong oxidizing agents such as $\text{KMnO}_4$ or Jones reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$) push primary alcohols all the way to carboxylic acids. However, if your goal is to stop halfway at an **aldehyde** or selectively oxidize a **secondary alcohol** to a ketone under mild conditions, you need specialized reagents. That is where **Pyridinium Chlorochromate (PCC)** and **Oppenauer oxidation** come in.

Think of strong oxidizing agents like a freight train with no intermediate stops once a primary alcohol gets on, it rides straight to a carboxylic acid. **PCC** is like a local train that lets you step off right at the **aldehyde** station. Meanwhile, **Oppenauer oxidation** works like a gentle chemical barter system: a secondary alcohol hands off its hydrogen atoms to a sacrificial ketone (acetone) with the help of an aluminium-based catalyst, cleanly yielding the desired ketone.

Before diving in, make sure you are comfortable with classifying alcohols as **primary ($1^\circ$)**, **secondary ($2^\circ$)**, or **tertiary ($3^\circ$)** based on the number of carbon groups attached to the carbon bearing the $-\text{OH}$ group, as well as recognizing **aldehydes** ($-\text{CHO}$), **ketones** ($-\text{CO}-$), and **ethers** ($-\text{O}-$).

---

## Oxidation of Alcohols by PCC

**Pyridinium chlorochromate (PCC)** is a milder oxidizing agent compared to $\text{KMnO}_4$ or Jones reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$). Because of its mild nature, it is an efficient reagent for producing aldehydes and ketones from primary and secondary alcohols without over-oxidizing primary alcohols to carboxylic acids.

### Primary Alcohols with PCC

When a primary ($1^\circ$) alcohol ($\text{RCH}_2\text{OH}$) is treated with PCC, oxidation stops cleanly at the **aldehyde** ($\text{R}-\text{CHO}$) stage:

$$
\text{RCH}_2\text{OH} \xrightarrow{\text{PCC}} \text{R}-\text{CHO}
$$

Unlike $\text{KMnO}_4$, which converts $\text{RCH}_2\text{OH}$ all the way into $\text{RCOOH}$, PCC preserves the aldehyde product.

### Secondary Alcohols with PCC

When a secondary ($2^\circ$) alcohol ($\text{R}_1-\text{CH}(\text{OH})-\text{R}_2$) is treated with PCC, it is oxidized to the corresponding **ketone** ($\text{R}_1-\text{CO}-\text{R}_2$):

![Example of oxidation of a secondary alcohol to a ketone using pyridinium chlorochromate (PCC)](assets/pcc-secondary-alcohol.webp)
*Figure: Oxidation of a secondary alcohol to the corresponding ketone using PCC.*

$$
\text{R}_1-\text{CH}(\text{OH})-\text{R}_2 \xrightarrow{\text{PCC}} \text{R}_1-\text{CO}-\text{R}_2
$$

### Tertiary Alcohols with PCC

When a tertiary ($3^\circ$) alcohol ($\text{R}_1\text{R}_2\text{R}_3\text{C}-\text{OH}$) is treated with PCC, **no reaction** occurs:

$$
\text{R}_1\text{R}_2\text{R}_3\text{C}-\text{OH} \xrightarrow{\text{PCC}} \text{No reaction}
$$

---

## Oppenauer Oxidation

While PCC uses a chromium(VI) reagent, **Oppenauer oxidation** takes a completely different, chromium-free approach. It involves the oxidation of **secondary alcohols** ($\text{R}-\text{CH}(\text{OH})-\text{R}$) using a **ketone** ($\text{CH}_3-\text{CO}-\text{CH}_3$, acetone) and a base specifically **aluminium tert-butoxide** ($\text{Al(OCMe)}_3$) to form the corresponding ketone ($\text{R}-\text{CO}-\text{R}$) along with propan-2-ol ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$).

![General reaction scheme for Oppenauer oxidation of a secondary alcohol with acetone and aluminium alkoxide](assets/oppenauer-reaction-scheme.webp)
*Figure: General reaction scheme for Oppenauer oxidation converting a secondary alcohol to a ketone.*

### How Oppenauer Oxidation Works

In this reaction, the secondary alcohol is oxidized to its corresponding ketone while acetone ($\text{CH}_3-\text{CO}-\text{CH}_3$) acts as the hydrogen acceptor and is reduced to $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$:

![Reaction mechanism layout for Oppenauer oxidation showing coordination to aluminium and hydride transfer](assets/oppenauer-mechanism.webp)
*Figure: Mechanism of Oppenauer oxidation showing the aluminium-coordinated intermediate and hydrogen transfer.*

$$
\text{R}-\text{CH}(\text{OH})-\text{R} \xrightarrow[\text{CH}_3-\text{CO}-\text{CH}_3]{\text{Al(OCMe)}_3} \text{R}-\text{CO}-\text{R} + \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3
$$

Because this method avoids harsh acidic or strong oxidizing conditions, it is especially useful when selectively converting a secondary alcohol into a ketone.

---

## Structural Requirements for Oxidation to Carbonyl Products

Why do $1^\circ$ and $2^\circ$ alcohols oxidize to aldehydes and ketones, while $3^\circ$ alcohols and ethers do not? To form a carbonyl ($\text{C}=\text{O}$) product in this fashion, a substrate must satisfy **two structural requirements**:

1. **The carbon atom bonded to oxygen must also bear a hydrogen atom.** During oxidation to a carbonyl group, a $\text{C}-\text{H}$ bond on the carbon attached to oxygen must be broken to form the $\text{C}=\text{O}$ double bond. Because **tertiary alcohols ($\text{R}_3\text{C}-\text{OH}$)** have three alkyl groups and no hydrogen atom on that carbon, they cannot be oxidized in this fashion.
2. **The oxygen atom must be bonded to a hydrogen atom.** An $-\text{O}-\text{H}$ bond is required so that a **chromate ester intermediate** (or other suitable leaving group) can be formed. Because **ethers ($\text{R}-\text{O}-\text{R}$)** have no hydrogen atom bonded to oxygen, they cannot form this intermediate and therefore cannot be oxidized in this fashion.

```mermaid
flowchart TD
    A["Substrate with C-O bond"] --> B{"Does O bear a H atom? (-OH)"}
    B -- "No (Ether, R-O-R)" --> C["No chromate ester intermediate -> No oxidation"]
    B -- "Yes (Alcohol, -OH)" --> D{"Does the C attached to O bear a H atom?"}
    D -- "No (3 degree alcohol, R3C-OH)" --> E["No C-H bond to break -> No reaction"]
    D -- "Yes (1 or 2 degree alcohol)" --> F["Oxidation to carbonyl product (Aldehyde or Ketone)"]
```

---

## Progressive Worked Examples

### Example 1: Predicting the Product of a Primary Alcohol with PCC

Predict the major product when propan-1-ol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$) is treated with PCC.

**Idea / Strategy:** Identify the class of the alcohol ($1^\circ$, $2^\circ$, or $3^\circ$) and apply the PCC oxidation rule for that class.

1. **Classify the alcohol:** In $\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$, the $-\text{OH}$ group is attached to a $-\text{CH}_2-$ carbon bonded to only one other carbon, making it a **primary ($1^\circ$) alcohol**.
2. **Check structural requirements:** The carbon bonded to oxygen bears two hydrogen atoms, and the oxygen bears one hydrogen atom, so oxidation proceeds.
3. **Apply PCC selectivity:** Since PCC is a milder oxidizing agent, oxidation of a $1^\circ$ alcohol stops at the **aldehyde** stage rather than continuing to a carboxylic acid.

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{OH} \xrightarrow{\text{PCC}} \text{CH}_3\text{CH}_2\text{CHO}
$$

The product is **propanal** ($\text{CH}_3\text{CH}_2\text{CHO}$).

### Example 2: Comparing Strong vs. Mild Oxidants on a Primary Alcohol

Compare the products obtained when ethanol ($\text{CH}_3\text{CH}_2\text{OH}$) is treated separately with (a) $\text{KMnO}_4$ and (b) PCC.

**Idea / Strategy:** Contrast a strong oxidizing agent ($\text{KMnO}_4$) with a milder oxidizing agent (PCC) on the same $1^\circ$ alcohol substrate.

1. **With $\text{KMnO}_4$:** $\text{KMnO}_4$ is a very strong oxidizing agent (independent of medium) and oxidizes primary alcohols all the way to **carboxylic acids**:

$$
\text{CH}_3\text{CH}_2\text{OH} \xrightarrow{\text{KMnO}_4} \text{CH}_3\text{COOH}
$$

2. **With PCC:** PCC is a milder oxidizing agent and stops the oxidation at the **aldehyde**:

$$
\text{CH}_3\text{CH}_2\text{OH} \xrightarrow{\text{PCC}} \text{CH}_3\text{CHO}
$$

Thus, $\text{KMnO}_4$ yields **ethanoic acid** ($\text{CH}_3\text{COOH}$), whereas PCC yields **ethanal** ($\text{CH}_3\text{CHO}$).

### Example 3: Oppenauer Oxidation of a Secondary Alcohol

Predict both organic products formed when propan-2-ol ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$) or another secondary alcohol such as butan-2-ol ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2\text{CH}_3$) is heated with acetone ($\text{CH}_3-\text{CO}-\text{CH}_3$) and $\text{Al(OCMe)}_3$.

**Idea / Strategy:** In Oppenauer oxidation, the secondary alcohol is oxidized to its corresponding ketone while acetone is reduced to propan-2-ol.

1. **Identify the secondary alcohol:** Butan-2-ol ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2\text{CH}_3$) has a $-\text{CH}(\text{OH})-$ group bonded to two alkyl groups ($-\text{CH}_3$ and $-\text{CH}_2\text{CH}_3$).
2. **Oxidize the alcohol to a ketone:** Converting $-\text{CH}(\text{OH})-$ to $-\text{CO}-$ gives **butan-2-one** ($\text{CH}_3-\text{CO}-\text{CH}_2\text{CH}_3$).
3. **Account for the co-product:** Acetone ($\text{CH}_3-\text{CO}-\text{CH}_3$) accepts hydrogen and is reduced to **propan-2-ol** ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$).

$$
\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2\text{CH}_3 \xrightarrow[\text{CH}_3-\text{CO}-\text{CH}_3]{\text{Al(OCMe)}_3} \text{CH}_3-\text{CO}-\text{CH}_2\text{CH}_3 + \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3
$$

### Example 4: Testing Structural Requirements on a Tertiary Alcohol and an Ether

Determine whether (a) 2-methylpropan-2-ol ($(\text{CH}_3)_3\text{C}-\text{OH}$) and (b) diethyl ether ($\text{CH}_3\text{CH}_2-\text{O}-\text{CH}_2\text{CH}_3$) undergo oxidation with PCC.

**Idea / Strategy:** Check both structural requirements for oxidation to a carbonyl product on each molecule.

1. **For 2-methylpropan-2-ol ($(\text{CH}_3)_3\text{C}-\text{OH}$):**
   - Requirement 2 (O bonded to H): Satisfied ($-\text{OH}$ is present).
   - Requirement 1 (C bonded to O also bears H): **Fails** the central carbon is bonded to three $-\text{CH}_3$ groups and zero H atoms.
   - **Result:** No reaction with PCC.

2. **For diethyl ether ($\text{CH}_3\text{CH}_2-\text{O}-\text{CH}_2\text{CH}_3$):**
   - Requirement 1 (C bonded to O also bears H): Satisfied ($-\text{CH}_2-$ carbons bear H atoms).
   - Requirement 2 (O bonded to H): **Fails** oxygen is bonded to two carbons and zero H atoms, so no chromate ester intermediate can form.
   - **Result:** No reaction with PCC.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| $1^\circ$ Alcohol + PCC | $\text{RCH}_2\text{OH} \xrightarrow{\text{PCC}} \text{R}-\text{CHO}$ | Mild oxidation stops at aldehyde |
| $2^\circ$ Alcohol + PCC | $\text{R}_1-\text{CH}(\text{OH})-\text{R}_2 \xrightarrow{\text{PCC}} \text{R}_1-\text{CO}-\text{R}_2$ | Oxidation yields a ketone |
| $3^\circ$ Alcohol + PCC | $\text{R}_3\text{C}-\text{OH} \xrightarrow{\text{PCC}} \text{No reaction}$ | Lacks H on the C bonded to O |
| Oppenauer Oxidation | $\text{R}-\text{CH}(\text{OH})-\text{R} \xrightarrow[\text{CH}_3-\text{CO}-\text{CH}_3]{\text{Al(OCMe)}_3} \text{R}-\text{CO}-\text{R} + \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$ | $2^\circ$ alcohol oxidized to ketone; acetone reduced |
| Requirement 1 | $\text{H}-\text{C}-\text{O}-$ | Carbon bonded to oxygen must bear a hydrogen atom |
| Requirement 2 | $-\text{O}-\text{H}$ | Oxygen must bear a hydrogen atom to form a chromate ester intermediate |

---

## Common Mistakes and JEE Traps

- **Trap 1: Over-oxidizing a $1^\circ$ alcohol with PCC.**
  - **Wrong:** $\text{RCH}_2\text{OH} \xrightarrow{\text{PCC}} \text{RCOOH}$
  - **Right:** $\text{RCH}_2\text{OH} \xrightarrow{\text{PCC}} \text{RCHO}$. PCC is a milder oxidizing agent than $\text{KMnO}_4$ or Jones reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$) and stops at the aldehyde.
- **Trap 2: Assuming any molecule with a $\text{C}-\text{O}$ bond and an $\alpha$-hydrogen can be oxidized by PCC.**
  - **Wrong:** Assuming diethyl ether ($\text{CH}_3\text{CH}_2-\text{O}-\text{CH}_2\text{CH}_3$) oxidizes because its $-\text{CH}_2-$ carbon has hydrogen atoms.
  - **Right:** Ethers ($\text{R}-\text{O}-\text{R}$) cannot be oxidized in this fashion because the oxygen atom has no bonded hydrogen atom to form a chromate ester intermediate.
- **Trap 3: Forgetting the co-product or reagent roles in Oppenauer oxidation.**
  - **Wrong:** Treating $\text{CH}_3-\text{CO}-\text{CH}_3$ as merely an inert solvent.
  - **Right:** Acetone ($\text{CH}_3-\text{CO}-\text{CH}_3$) actively participates as the oxidant/hydrogen acceptor and is converted into $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$ in the presence of $\text{Al(OCMe)}_3$.

---

## Quick Check (Try It Yourself)

1. What is the major organic product when $\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH}$ is treated with PCC?

<details>
<summary>Show Answer & Explanation</summary>

$\text{CH}_3\text{CH}_2\text{CH}_2\text{CHO}$ (butanal).

$\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH}$ is a primary ($1^\circ$) alcohol. Since PCC is a milder oxidizing agent, it oxidizes primary alcohols to aldehydes without further oxidation to carboxylic acids:

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH} \xrightarrow{\text{PCC}} \text{CH}_3\text{CH}_2\text{CH}_2\text{CHO}
$$

</details>

2. Why does $(\text{CH}_3)_3\text{C}-\text{OH}$ fail to react with PCC, whereas $(\text{CH}_3)_2\text{CH}-\text{OH}$ readily forms a ketone?

<details>
<summary>Show Answer & Explanation</summary>

$(\text{CH}_3)_3\text{C}-\text{OH}$ is a tertiary ($3^\circ$) alcohol: the carbon atom bonded to oxygen does not bear any hydrogen atom. Oxidation to a carbonyl product requires that the carbon atom bonded to oxygen also bear a hydrogen atom, as well as the oxygen atom bearing a hydrogen atom. $(\text{CH}_3)_2\text{CH}-\text{OH}$ satisfies both requirements and oxidizes to $\text{CH}_3-\text{CO}-\text{CH}_3$.

</details>

3. Identify the catalyst/base and the reduced co-product in the Oppenauer oxidation of a secondary alcohol $\text{R}-\text{CH}(\text{OH})-\text{R}$ with acetone ($\text{CH}_3-\text{CO}-\text{CH}_3$).

<details>
<summary>Show Answer & Explanation</summary>

The base/reagent used is aluminium tert-butoxide, $\text{Al(OCMe)}_3$, and the reduced co-product formed from acetone is $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$ (propan-2-ol):

$$
\text{R}-\text{CH}(\text{OH})-\text{R} \xrightarrow[\text{CH}_3-\text{CO}-\text{CH}_3]{\text{Al(OCMe)}_3} \text{R}-\text{CO}-\text{R} + \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3
$$

</details>

