## Introduction

Imagine you are rearranging furniture in a room, and instead of buying new pieces, you swap where two items sit to transform the entire layout. In organic chemistry, molecular rearrangements work in a similar way: atoms or entire groups migrate from one atom to an adjacent atom within the same molecule, turning one functional group into a completely different one.

The **Schmidt**, **Lossen**, and **Beckmann** rearrangements are three classic nitrogen-involving rearrangements connected to carboxylic acids and their derivatives. Why do they matter? They allow chemists to convert readily available carboxylic acids, hydroxamic acids, and ketones (via oximes) into **primary ($1^\circ$) amines** and **substituted amides** building blocks that are essential across pharmaceuticals, polymers, and organic synthesis.

Before diving in, make sure you are comfortable with:
- Functional groups: carboxylic acids ($-\text{COOH}$), amides ($-\text{CONH}_2$), and ketones/aldehydes ($\text{C}=\text{O}$).
- Basic acid–base concepts (protonation by $\text{H}^+$ and deprotonation by $\text{OH}^-$).
- The idea of a leaving group (such as $\text{N}_2$ gas or $\text{H}_2\text{O}$) departing to create an electron-deficient intermediate.

### How the Three Rearrangements Connect

At first glance, these three reactions start with different molecules and use different reagents. However, they share a unifying theme: a group ($\text{R}$ or $\text{R}'$) migrates from carbon to nitrogen as a good leaving group departs.

```mermaid
flowchart TD
    A["Carboxylic Acid + N3H (H+)"] -->|Schmidt Reaction| B["Acyl Azide (RCON3)"]
    B -->|Heat, -N2| C["Acyl Nitrene (RCON:)"]
    D["Hydroxamic Acid + OH-"] -->|Lossen Reaction, RDS| C
    C -->|Wolff Rearrangement| E["Alkyl Isocyanate (R-N=C=O)"]
    E -->|Hydrolysis| F["1-Degree Amine (RNH2) + CO2"]

    G["Ketone/Aldehyde + NH2OH"] -->|-H2O| H["Oxime (RR'C=NOH)"]
    H -->|Beckmann Rearrangement, H+ or Lewis Acid| I["Nitrilium Ion (R-C+=N-R')"]
    I -->|Hydration & Tautomerization| J["Substituted Amide (R-CO-NH-R')"]
    J -->|Hydrolysis| K["Carboxylic Acid (RCOOH) + 1-Degree Amine (R'NH2)"]
```

Notice the key split:
- **Schmidt** and **Lossen** both pass through an **acyl nitrene** and an **alkyl isocyanate**, ending at a **$1^\circ$ amine** with one fewer carbon (because one carbon leaves as $\text{CO}_2$).
- **Beckmann** starts from an **oxime**, passes through a **nitrilium ion**, and stops at a **substituted amide** (which can be further hydrolyzed to a carboxylic acid and a $1^\circ$ amine).

---

## The Schmidt Reaction

Intuitively, the Schmidt reaction takes a carboxylic acid and "clips off" the carboxyl carbon as $\text{CO}_2$, leaving the $\text{R}$ group attached directly to nitrogen as a $1^\circ$ amine. It accomplishes this in acidic medium using hydrazoic acid ($\text{N}_3\text{H}$).

![Mechanism of the Schmidt reaction showing acyl azide formation, loss of N2, Wolff rearrangement to isocyanate, and hydrolysis to primary amine.](assets/schmidt-reaction-mechanism.webp)
*Figure: Step-by-step mechanism of the Schmidt reaction converting a carboxylic acid into a primary amine via an acyl azide and isocyanate.*

### Step-by-Step Mechanism of the Schmidt Reaction

### Step 1: Formation of the Acyl Azide
A carboxylic acid reacts with hydrazoic acid ($\text{N}_3\text{H}$) in an acidic medium ($\text{H}^+$), losing a molecule of water ($-\text{H}_2\text{O}$) to form an **acyl azide**:

$$
\text{R}-\text{C}(=\text{O})-\text{OH} + \text{N}_3\text{H} \xrightarrow{\text{H}^+, -\text{H}_2\text{O}} \text{R}-\text{C}(=\text{O})-\text{N}_3
$$

### Step 2: Loss of Nitrogen Gas to Form an Acyl Nitrene
Upon heating ($\Delta$), the acyl azide expels stable nitrogen gas ($-\text{N}_2$). Losing $\text{N}_2$ is strongly favorable and leaves behind an electron-deficient **acyl nitrene**:

$$
\text{R}-\text{C}(=\text{O})-\text{N}_3 \xrightarrow{\Delta, -\text{N}_2} \text{R}-\text{C}(=\text{O})-\text{N}
$$

### Step 3: Wolff Rearrangement to an Alkyl Isocyanate
The acyl nitrene undergoes a **Wolff rearrangement**, in which the $\text{R}$ group migrates from the carbonyl carbon to the electron-deficient nitrogen atom, forming an **alkyl isocyanate**:

$$
\text{R}-\text{C}(=\text{O})-\text{N} \xrightarrow{\text{Wolff rearrangement}} \text{R}-\text{N}=\text{C}=\text{O}
$$

### Step 4: Acidic Hydrolysis to a $1^\circ$ Amine
Finally, hydrolysis of the alkyl isocyanate in acidic aqueous medium ($\text{H}_3\text{O}^+$) produces a **primary ($1^\circ$) amine** and carbon dioxide ($\text{CO}_2$):

$$
\text{R}-\text{N}=\text{C}=\text{O} \xrightarrow{\text{H}_3\text{O}^+} \text{R}-\text{NH}_2 + \text{CO}_2
$$

---

## The Lossen Reaction

The Lossen reaction is the basic-medium cousin of the Schmidt reaction. Instead of starting with a carboxylic acid and hydrazoic acid in acid, it starts with a **hydroxamic acid** ($\text{R}-\text{CO}-\text{NH}-\text{OH}$) in a **basic medium** ($\text{OH}^-$), yet it converges on the exact same acyl nitrene and alkyl isocyanate intermediates!

![General scheme and mechanism of the Lossen rearrangement from hydroxamic acid to isocyanate and primary amine.](assets/lossen-rearrangement.webp)
*Figure: General scheme and mechanism of the Lossen rearrangement in basic medium.*

### Step-by-Step Mechanism of the Lossen Reaction

### Step 1: Deprotonation in Basic Medium
Hydroxide ion ($\text{OH}^-$) attacks and deprotonates the hydroxamic acid ($\text{R}-\text{C}(=\text{O})-\text{NH}-\text{OH}$), generating its conjugate base (which has resonance/tautomeric forms $\text{R}-\text{C}(=\text{O})-\text{N}^--\text{OH} \leftrightarrow \text{R}-\text{C}(\text{O}^-)=\text{N}-\text{OH}$):

$$
\text{R}-\text{C}(=\text{O})-\text{NH}-\text{OH} + \text{OH}^- \longrightarrow \text{R}-\text{C}(\text{O}^-)=\text{N}-\text{OH} + \text{H}_2\text{O}
$$

### Step 2: Rate-Determining Step (RDS)   Acyl Nitrene Formation
The $-\text{OH}$ group is removed as $\text{OH}^-$ in the **rate-determining step (RDS)**, yielding the **acyl nitrene** ($\text{R}-\text{C}(=\text{O})-\ddot{\text{N}}:$):

$$
\text{R}-\text{C}(\text{O}^-)=\text{N}-\text{OH} \xrightarrow{\text{RDS}, -\text{OH}^-} \text{R}-\text{C}(=\text{O})-\ddot{\text{N}}:
$$

### Step 3: Rearrangement to Alkyl Isocyanate
Just like in the Schmidt reaction, the acyl nitrene rearranges by migration of the $\text{R}$ group from carbon to nitrogen to form an **alkyl isocyanate**:

$$
\text{R}-\text{C}(=\text{O})-\ddot{\text{N}}: \longrightarrow \text{R}-\text{N}=\text{C}=\text{O}
$$

### Step 4: Hydrolysis to a $1^\circ$ Amine
Hydrolysis with water ($\text{H}_2\text{O}$) converts the alkyl isocyanate into a **primary ($1^\circ$) amine** and $\text{CO}_2$:

$$
\text{R}-\text{N}=\text{C}=\text{O} \xrightarrow{\text{H}_2\text{O}} \text{R}-\text{NH}_2 + \text{CO}_2
$$

---

## The Beckmann Rearrangement

Unlike the Schmidt and Lossen reactions, the Beckmann rearrangement does not start from a carboxylic acid or hydroxamic acid, and it does not form a nitrene or an isocyanate. Instead, it converts an **oxime** into a **substituted amide**, which can then be hydrolyzed into a carboxylic acid and a $1^\circ$ amine.

![Mechanism of the Beckmann rearrangement showing protonation of oxime OH, anti-migration to nitrilium ion, hydration, and tautomerization to a substituted amide.](assets/beckmann-rearrangement-mechanism.webp)
*Figure: Mechanism of the acid-catalyzed Beckmann rearrangement of an oxime into a substituted amide.*

### Forming the Oxime and Promoting the Rearrangement
First, a ketone or aldehyde ($\text{R}(\text{R}')\text{C}=\text{O}$) reacts with hydroxylamine ($\text{H}_2\text{N}-\text{OH}$) with loss of water ($-\text{H}_2\text{O}$) to form an **oxime** ($\text{R}(\text{R}')\text{C}=\text{N}-\text{OH}$):

$$
\text{R}(\text{R}')\text{C}=\text{O} + \text{H}_2\text{N}-\text{OH} \xrightarrow{-\text{H}_2\text{O}} \text{R}(\text{R}')\text{C}=\text{N}-\text{OH}
$$

The Beckmann rearrangement of this oxime into a substituted amide ($\text{R}-\text{C}(=\text{O})-\text{NH}-\text{R}'$) is promoted by:
- **Brønsted acid catalysts**: $\text{H}_2\text{SO}_4$, $\text{HCl}$
- **Lewis acid / activating reagents**: $\text{PCl}_5$, $\text{POCl}_3$, $\text{PhSO}_2\text{Cl}$

### Step-by-Step Mechanism of the Beckmann Rearrangement

The defining stereochemical rule of the Beckmann rearrangement is **anti-elimination / anti-migration**: the alkyl or aryl group ($\text{R}'$) that is **anti** (opposite) to the $-\text{OH}$ group migrates from the carbon atom to the nitrogen atom.

### Step 1: Protonation of the Oxime $-\text{OH}$ Group
Under acid catalysis ($\text{H}^+$), the hydroxyl oxygen of the oxime is protonated, converting the poor leaving group $-\text{OH}$ into a good leaving group ($-\text{OH}_2^+$):

$$
\text{R}(\text{R}')\text{C}=\text{N}-\text{OH} + \text{H}^+ \longrightarrow \text{R}(\text{R}')\text{C}=\text{N}-\text{OH}_2^+
$$

### Step 2: Anti-Elimination and Migration to a Nitrilium Ion
Water ($-\text{H}_2\text{O}$) departs as a leaving group while the group ($\text{R}'$) **anti** to the $-\text{OH}$ group simultaneously migrates from carbon to nitrogen, forming a **nitrilium ion**:

$$
\text{R}(\text{R}')\text{C}=\text{N}-\text{OH}_2^+ \xrightarrow{-\text{H}_2\text{O}} \text{R}-\text{C}^+=\text{N}-\text{R}'
$$

### Step 3: Hydration of the Nitrilium Ion
Water ($\text{H}_2\text{O}$) attacks the electron-deficient carbon of the nitrilium ion, forming a protonated intermediate ($\text{R}-\text{C}(\text{OH}_2^+)=\text{N}-\text{R}'$), which loses $\text{H}^+$ to give an imidic acid ($\text{R}-\text{C}(\text{OH})=\text{N}-\text{R}'$):

$$
\text{R}-\text{C}^+=\text{N}-\text{R}' + \text{H}_2\text{O} \longrightarrow \text{R}-\text{C}(\text{OH}_2^+)=\text{N}-\text{R}' \xrightarrow{-\text{H}^+} \text{R}-\text{C}(\text{OH})=\text{N}-\text{R}'
$$

### Step 4: Tautomerization to the Substituted Amide
The imidic acid tautomerizes (via proton shift) to the much more stable **substituted amide**:

$$
\text{R}-\text{C}(\text{OH})=\text{N}-\text{R}' \xrightarrow{\text{tautomerization}} \text{R}-\text{C}(=\text{O})-\text{NH}-\text{R}'
$$

### Step 5: Hydrolysis of the Substituted Amide (Optional Follow-Up)
If the substituted amide is subsequently hydrolyzed with water ($\text{H}_2\text{O}$), it cleaves into a **carboxylic acid** and a **$1^\circ$ amine**:

$$
\text{R}-\text{C}(=\text{O})-\text{NH}-\text{R}' \xrightarrow{\text{H}_2\text{O (hydrolysis)}} \text{R}-\text{COOH} + \text{R}'-\text{NH}_2
$$

---

## Worked Examples

### Example 1: Predicting the Product of a Schmidt Reaction
**Problem:** Propanoic acid ($\text{CH}_3\text{CH}_2\text{COOH}$) is treated with hydrazoic acid ($\text{N}_3\text{H}$) in acidic medium ($\text{H}^+$), heated, and then hydrolyzed with $\text{H}_3\text{O}^+$. Identify each intermediate and the final organic product.

**Idea / Strategy:** Match $\text{R} = \text{CH}_3\text{CH}_2-$ and trace the four-step Schmidt sequence: carboxylic acid $\to$ acyl azide $\to$ acyl nitrene $\to$ alkyl isocyanate $\to$ $1^\circ$ amine + $\text{CO}_2$.

**Step 1 (Acyl azide formation):** Propanoic acid reacts with $\text{N}_3\text{H}/\text{H}^+$ ($-\text{H}_2\text{O}$) to form propanoyl azide:

$$
\text{CH}_3\text{CH}_2\text{COOH} + \text{N}_3\text{H} \xrightarrow{\text{H}^+, -\text{H}_2\text{O}} \text{CH}_3\text{CH}_2\text{CON}_3
$$

**Step 2 (Nitrene formation):** Heating expels $\text{N}_2$ gas to give the acyl nitrene:

$$
\text{CH}_3\text{CH}_2\text{CON}_3 \xrightarrow{\Delta, -\text{N}_2} \text{CH}_3\text{CH}_2\text{CON}
$$

**Step 3 (Wolff rearrangement):** The ethyl group ($\text{CH}_3\text{CH}_2-$) migrates from carbon to nitrogen to form ethyl isocyanate:

$$
\text{CH}_3\text{CH}_2\text{CON} \longrightarrow \text{CH}_3\text{CH}_2-\text{N}=\text{C}=\text{O}
$$

**Step 4 (Hydrolysis):** Acidic hydrolysis ($\text{H}_3\text{O}^+$) yields ethylamine ($1^\circ$ amine) and carbon dioxide:

$$
\text{CH}_3\text{CH}_2-\text{N}=\text{C}=\text{O} \xrightarrow{\text{H}_3\text{O}^+} \text{CH}_3\text{CH}_2\text{NH}_2 + \text{CO}_2
$$

---

### Example 2: Tracing a Lossen Reaction in Basic Medium
**Problem:** Benzohydroxamic acid ($\text{C}_6\text{H}_5-\text{C}(=\text{O})-\text{NH}-\text{OH}$) is treated with aqueous base ($\text{OH}^-$) followed by hydrolysis ($\text{H}_2\text{O}$). Identify the rate-determining step intermediate and the final amine product.

**Idea / Strategy:** Identify $\text{R} = \text{C}_6\text{H}_5-$ in the Lossen reaction. Base deprotonates the hydroxamic acid, $\text{OH}^-$ is expelled in the RDS to give the acyl nitrene, which rearranges to phenyl isocyanate and hydrolyzes to aniline.

**Step 1 (Deprotonation):** $\text{OH}^-$ removes the acidic proton from benzohydroxamic acid:

$$
\text{C}_6\text{H}_5-\text{C}(=\text{O})-\text{NH}-\text{OH} + \text{OH}^- \longrightarrow \text{C}_6\text{H}_5-\text{C}(\text{O}^-)=\text{N}-\text{OH} + \text{H}_2\text{O}
$$

**Step 2 (RDS   Acyl nitrene formation):** Loss of $\text{OH}^-$ in the rate-determining step generates benzoyl nitrene:

$$
\text{C}_6\text{H}_5-\text{C}(\text{O}^-)=\text{N}-\text{OH} \xrightarrow{\text{RDS}, -\text{OH}^-} \text{C}_6\text{H}_5-\text{C}(=\text{O})-\ddot{\text{N}}:
$$

**Step 3 (Rearrangement & Hydrolysis):** The phenyl group migrates to nitrogen to form phenyl isocyanate ($\text{C}_6\text{H}_5-\text{N}=\text{C}=\text{O}$), which hydrolyzes to aniline and $\text{CO}_2$:

$$
\text{C}_6\text{H}_5-\text{C}(=\text{O})-\ddot{\text{N}}: \longrightarrow \text{C}_6\text{H}_5-\text{N}=\text{C}=\text{O} \xrightarrow{\text{H}_2\text{O}} \text{C}_6\text{H}_5\text{NH}_2 + \text{CO}_2
$$

---

### Example 3: Applying Anti-Migration in the Beckmann Rearrangement
**Problem:** Consider the oxime $(\text{CH}_3)(\text{C}_6\text{H}_5)\text{C}=\text{N}-\text{OH}$ where the phenyl group ($\text{C}_6\text{H}_5-$) is **anti** to the $-\text{OH}$ group and the methyl group ($\text{CH}_3-$) is **syn** to the $-\text{OH}$ group. Predict the substituted amide formed with $\text{H}_2\text{SO}_4$, and the products if that amide is subsequently hydrolyzed.

**Idea / Strategy:** In the Beckmann rearrangement, ONLY the group **anti** to the $-\text{OH}$ group migrates from C to N. Since $\text{C}_6\text{H}_5-$ is anti to $-\text{OH}$, $\text{R}' = \text{C}_6\text{H}_5-$ migrates to nitrogen while $\text{R} = \text{CH}_3-$ remains attached to the carbonyl carbon.

**Step 1 (Protonation):** $\text{H}_2\text{SO}_4$ protonates the oxime $-\text{OH}$ to $-\text{OH}_2^+$.

**Step 2 (Anti-migration to nitrilium ion):** $-\text{H}_2\text{O}$ leaves as the anti $\text{C}_6\text{H}_5-$ group migrates from C to N:

$$
(\text{CH}_3)(\text{C}_6\text{H}_5)\text{C}=\text{N}-\text{OH}_2^+ \xrightarrow{-\text{H}_2\text{O}} \text{CH}_3-\text{C}^+=\text{N}-\text{C}_6\text{H}_5
$$

**Step 3 (Hydration & Tautomerization):** $\text{H}_2\text{O}$ attacks the nitrilium carbon and tautomerization gives $N$-phenylacetamide:

$$
\text{CH}_3-\text{C}^+=\text{N}-\text{C}_6\text{H}_5 \xrightarrow{\text{H}_2\text{O}, -\text{H}^+} \text{CH}_3-\text{C}(\text{OH})=\text{N}-\text{C}_6\text{H}_5 \xrightarrow{\text{tautomerization}} \text{CH}_3-\text{C}(=\text{O})-\text{NH}-\text{C}_6\text{H}_5
$$

**Step 4 (Hydrolysis of the amide):** Hydrolysis of $\text{CH}_3-\text{C}(=\text{O})-\text{NH}-\text{C}_6\text{H}_5$ yields acetic acid and aniline:

$$
\text{CH}_3-\text{C}(=\text{O})-\text{NH}-\text{C}_6\text{H}_5 \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{COOH} + \text{C}_6\text{H}_5\text{NH}_2
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Schmidt Reaction (Overall) | $\text{RCOOH} + \text{N}_3\text{H} \xrightarrow{\text{H}^+, \Delta} \text{RNH}_2 + \text{CO}_2 + \text{N}_2$ | Carboxylic acid to $1^\circ$ amine via acyl azide, acyl nitrene, and $\text{R}-\text{N}=\text{C}=\text{O}$ |
| Lossen Reaction (Overall) | $\text{RCONHOH} \xrightarrow{\text{OH}^-, \text{H}_2\text{O}} \text{RNH}_2 + \text{CO}_2$ | Hydroxamic acid to $1^\circ$ amine via acyl nitrene (RDS) and $\text{R}-\text{N}=\text{C}=\text{O}$ |
| Oxime Formation | $\text{R}(\text{R}')\text{C}=\text{O} + \text{NH}_2\text{OH} \xrightarrow{-\text{H}_2\text{O}} \text{R}(\text{R}')\text{C}=\text{NOH}$ | Ketone/aldehyde condensed with hydroxylamine |
| Beckmann Rearrangement | $\text{R}(\text{R}')\text{C}=\text{NOH} \xrightarrow{\text{H}^+ \text{ or Lewis acid}} \text{R}-\text{CONH}-\text{R}'$ | $\text{R}'$ anti to $-\text{OH}$ migrates C to N via nitrilium ion |
| Amide Hydrolysis (Post-Beckmann) | $\text{R}-\text{CONH}-\text{R}' \xrightarrow{\text{H}_2\text{O}} \text{RCOOH} + \text{R}'\text{NH}_2$ | Substituted amide cleaved to carboxylic acid and $1^\circ$ amine |

---

## Common Mistakes and JEE Traps

- **Trap 1: Migrating the wrong group in a Beckmann rearrangement.**
  - *Wrong:* Assuming the larger or more electron-rich group always migrates regardless of geometry.
  - *Right:* In the Beckmann rearrangement, it is an **anti-elimination**: the group **anti** to the $-\text{OH}$ group migrates from C to N. Always check which group is anti to $-\text{OH}$ first!

- **Trap 2: Confusing the carbon count in Schmidt/Lossen vs. Beckmann.**
  - *Wrong:* Thinking the $1^\circ$ amine in Schmidt or Lossen has the same number of carbons as the starting carboxylic acid or hydroxamic acid.
  - *Right:* In both Schmidt and Lossen reactions, the carbonyl carbon is lost as $\text{CO}_2$ during hydrolysis of the alkyl isocyanate ($\text{R}-\text{N}=\text{C}=\text{O}$), so $\text{RNH}_2$ has **one fewer carbon** than $\text{RCOOH}$ or $\text{RCONHOH}$.

- **Trap 3: Mixing up the reaction medium and RDS of Schmidt vs. Lossen.**
  - *Wrong:* Writing $\text{OH}^-$ for the Schmidt reaction or $\text{N}_3\text{H}/\text{H}^+$ for the Lossen reaction.
  - *Right:* Schmidt uses **hydrazoic acid ($\text{N}_3\text{H}$) in acidic medium ($\text{H}^+$)**, whereas Lossen uses a **hydroxamic acid in basic medium ($\text{OH}^-$)** with acyl nitrene formation as the **rate-determining step (RDS)**.

---

## Quick Check (Try It Yourself)

**Question 1:** In the Schmidt reaction, what intermediate is formed immediately after the acyl azide ($\text{RCON}_3$) loses $\text{N}_2$ gas upon heating, and what named rearrangement does it undergo next?

<details>
<summary>Show Answer & Explanation</summary>

When $\text{RCON}_3$ is heated and loses stable $\text{N}_2$ gas, it forms an **acyl nitrene** ($\text{R}-\text{C}(=\text{O})-\text{N}$). The acyl nitrene then undergoes a **Wolff rearrangement** to form an alkyl isocyanate ($\text{R}-\text{N}=\text{C}=\text{O}$).

</details>

**Question 2:** In the Lossen reaction of a hydroxamic acid ($\text{R}-\text{CO}-\text{NH}-\text{OH}$) in basic medium ($\text{OH}^-$), which step is the rate-determining step (RDS)?

<details>
<summary>Show Answer & Explanation</summary>

The **rate-determining step (RDS)** is the removal of $\text{OH}^-$ from the deprotonated hydroxamic acid to form the **acyl nitrene** ($\text{R}-\text{C}(=\text{O})-\ddot{\text{N}}:$).

</details>

**Question 3:** List three acid or Lewis acid catalysts/reagents that promote the Beckmann rearrangement, and state what happens to the nitrilium ion ($\text{R}-\text{C}^+=\text{N}-\text{R}'$) after it forms.

<details>
<summary>Show Answer & Explanation</summary>

The Beckmann rearrangement is promoted by acids or Lewis acids such as $\text{H}_2\text{SO}_4$, $\text{HCl}$, $\text{PCl}_5$, $\text{POCl}_3$, or $\text{PhSO}_2\text{Cl}$ (any three of these). After the nitrilium ion ($\text{R}-\text{C}^+=\text{N}-\text{R}'$) forms, it undergoes **hydration** ($\text{H}_2\text{O}$ attack followed by $-\text{H}^+$) to give $\text{R}-\text{C}(\text{OH})=\text{N}-\text{R}'$, which then **tautomerizes** to the substituted amide ($\text{R}-\text{C}(=\text{O})-\text{NH}-\text{R}'$).

</details>

