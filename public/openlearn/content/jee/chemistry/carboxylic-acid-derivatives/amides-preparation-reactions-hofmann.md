## Introduction

When you take a pain reliever like paracetamol, wear nylon clothing, or digest proteins in your food, you are encountering **amides**. In organic chemistry, amides are the most stable and least reactive members of the carboxylic acid derivative family, which makes them ideal building blocks for durable biological structures (like peptide bonds in proteins) and synthetic polymers. At the same time, chemists have developed clever ways to prepare them from more reactive acid derivatives and transform them into nitriles, carboxylic acids, or amines with one fewer carbon atom.

Think of the carboxylic acid derivative family like a staircase of reactivity: acyl chlorides sit at the very top with high potential energy, followed by anhydrides, then esters, and finally amides resting comfortably at the bottom. Going down the staircase (for example, turning an acyl chloride into an amide) happens rapidly and spontaneously, whereas climbing back up or breaking an amide apart requires strong acid, powerful dehydrating agents, or a specialized rearrangement like the **Hofmann bromamide degradation**.

Before diving in, you should be comfortable with basic functional groups (carboxylic acids, amines, alcohols, and nitriles), acid–base proton transfer, and the general idea of nucleophilic acyl substitution.

---

## Structure and Bonding of Amides

An **amide** (specifically a primary or unsubstituted amide) has the general formula $\text{RCONH}_2$, where an acyl group ($\text{R}-\text{C}(=\text{O})-$) is bonded to an amino group ($-\text{NH}_2$):

![Resonance structures of a carboxamide showing delocalization of the nitrogen lone pair into the carbonyl group](assets/amide-resonance.webp)
*Figure: Resonance stabilization in amides gives the C-N bond partial double-bond character and lowers carbonyl reactivity.*

$$
\text{R}-\overset{\text{O}}{\overset{\parallel}{\text{C}}}-\text{NH}_2
$$

Why are amides so much less reactive toward nucleophiles than acyl chlorides ($\text{RCOCl}$), acid anhydrides ($(\text{RCO})_2\text{O}$), or esters ($\text{RCOOR}'$)? Two electronic factors work together:

1. **Strong Resonance Stabilization:** The lone pair of electrons on the nitrogen atom delocalizes into the adjacent carbonyl ($\text{C}=\text{O}$) group:

$$
\text{R}-\overset{\text{O}}{\overset{\parallel}{\text{C}}}-\ddot{\text{N}}\text{H}_2 \longleftrightarrow \text{R}-\overset{\text{O}^-}{\overset{|}{\text{C}}}=\overset{+}{\text{N}}\text{H}_2
$$

Because nitrogen is less electronegative than oxygen or chlorine, it donates its lone pair very effectively. This gives the $\text{C}-\text{N}$ bond significant partial double-bond character, lowers the electrophilicity of the carbonyl carbon, and stabilizes the molecule.

2. **Poor Leaving Group Ability:** In nucleophilic acyl substitution, a weaker base is a better leaving group. The basicity of the leaving groups follows the order:

$$
\text{H}_2\text{N}^- > \text{RO}^- > \text{RCOO}^- > \text{Cl}^-
$$

Since $\text{H}_2\text{N}^-$ is the strongest base among these four, it is the poorest leaving group. Consequently, the reactivity order of carboxylic acid derivatives toward nucleophilic acyl substitution is:

$$
\text{CH}_3\text{COCl} > (\text{CH}_3\text{CO})_2\text{O} > \text{CH}_3\text{COOC}_2\text{H}_5 > \text{CH}_3\text{CONH}_2
$$

---

## Methods of Preparation of Amides

Because amides sit at the bottom of the reactivity staircase, they can be synthesized easily from more reactive carboxylic acid derivatives (acyl chlorides, anhydrides, and esters) as well as by dehydrating ammonium salts of carboxylic acids.

### 1. From Acyl Chlorides

Acyl chlorides ($\text{RCOCl}$) are the most reactive carboxylic acid derivatives. Ammonia ($\text{NH}_3$), primary amines ($\text{R}'\text{NH}_2$), and secondary amines ($\text{R}'\text{R}''\text{NH}$) all react rapidly with acyl chlorides to form unsubstituted, $N$-substituted, and $N,N$-disubstituted amides, respectively.

Notice that one equivalent of $\text{HCl}$ is generated as a by-product. Because $\text{HCl}$ is a strong acid, it would immediately protonate any unreacted amine or ammonia to form an unreactive ammonium salt ($\text{NH}_4^+\text{Cl}^-$ or $\text{R}'\text{NH}_3^+\text{Cl}^-$). To prevent this, **an excess of ammonia or amine** (at least $2$ equivalents) is used to neutralize the $\text{HCl}$ formed:

$$
\text{R}-\text{COCl} + 2\text{NH}_3 \longrightarrow \text{R}-\text{CONH}_2 + \text{NH}_4^+\text{Cl}^-
$$

$$
\text{R}-\text{COCl} + 2\text{R}'\text{NH}_2 \longrightarrow \text{R}-\text{CONHR}' + \text{R}'\text{NH}_3^+\text{Cl}^-
$$

$$
\text{R}-\text{COCl} + 2\text{R}'\text{R}''\text{NH} \longrightarrow \text{R}-\text{CON(R}')\text{R}'' + \text{R}'\text{R}''\text{NH}_2^+\text{Cl}^-
$$

### 2. From Acid Anhydrides

Acid anhydrides are good acylating agents, though their reactions are less vigorous than those of acyl chlorides. When treated with ammonia or primary amines, one acyl group forms the amide while the other leaves as a carboxylic acid, which is neutralized by a second equivalent of the base to form an ammonium carboxylate salt:

$$
(\text{R}-\text{CO})_2\text{O} + 2\text{NH}_3 \longrightarrow \text{R}-\text{CONH}_2 + \text{R}-\text{COO}^-\text{NH}_4^+
$$

$$
(\text{R}-\text{CO})_2\text{O} + 2\text{R}'-\text{NH}_2 \longrightarrow \text{R}-\text{CONHR}' + \text{R}-\text{COO}^-\text{NH}_3^+\text{R}'
$$

Cyclic anhydrides behave analogously. For example, phthalic anhydride reacts with $2\text{NH}_3$ in water to form ammonium phthalamate, which upon strong heating ($\Delta$) cyclizes into **phthalimide** (a cyclic imide).

### 3. From Esters

Esters ($\text{RCOOR}'$) react with ammonia or amines (a process called ammonolysis or aminolysis) to yield amides and an alcohol ($\text{R}'\text{OH}$) as the by-product:

$$
\text{R}-\text{COOR}' + \text{NH}_3 \longrightarrow \text{R}-\text{CONH}_2 + \text{R}'-\text{OH}
$$

$$
\text{R}-\text{COOR}' + \text{HNR}''_2 \longrightarrow \text{R}-\text{CONR}''_2 + \text{R}'-\text{OH}
$$

Because the leaving group ($\text{R}'\text{O}^-$) is a stronger base than $\text{Cl}^-$ or $\text{RCOO}^-$, esters react more slowly than acyl chlorides or anhydrides.

### 4. By Heating Ammonium Salts

Carboxylic acids react with ammonia at room temperature to form ammonium carboxylate salts. When an ammonium salt such as ammonium acetate ($\text{CH}_3\text{COONH}_4$) is heated strongly ($\Delta$), it loses a molecule of water ($-\text{H}_2\text{O}$) to form the corresponding amide:

$$
\text{CH}_3\text{COONH}_4 \xrightarrow{\Delta} \text{CH}_3\text{CONH}_2 + \text{H}_2\text{O}
$$

---

## Chemical Properties of Amides

### 1. Acidic Hydrolysis

Even though amides are stable in neutral water, heating them with aqueous acid ($\text{H}_2\text{O}/\text{H}^+$) breaks the $\text{C}-\text{N}$ bond. Protonation of the amide makes the carbonyl carbon more electrophilic, allowing water to attack and converting the amide back into a carboxylic acid and an ammonium ion:

$$
\text{R}-\text{CONH}_2 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{R}-\text{COOH} + \text{NH}_4^+
$$

### 2. Dehydration to Alkyl Cyanides (Nitriles)

When primary amides ($\text{RCONH}_2$) are treated with strong dehydrating or halogenating reagents such as $\text{PCl}_5$, $\text{PCl}_3$, $\text{SOCl}_2$ (thionyl chloride), or $\text{P}_2\text{O}_5$ (phosphorus pentoxide), they undergo dehydration losing the elements of $\text{H}_2\text{O}$ to form **alkyl cyanides (nitriles, $\text{RCN}$)**:

$$
\text{R}-\text{CONH}_2 \xrightarrow{\text{P}_2\text{O}_5,\ \Delta} \text{R}-\text{CN} + \text{H}_2\text{O}
$$

$$
\text{R}-\text{CONH}_2 \xrightarrow{\text{PCl}_5} \text{R}-\text{CN} + 2\text{HCl} + \text{POCl}_3
$$

Notice that in this reaction, the carbon chain length does not change: the carbonyl carbon of the amide becomes the nitrile carbon ($-\text{C}\equiv\text{N}$).

---

## Hofmann Bromamide Degradation

When a primary amide ($\text{RCONH}_2$) is treated with bromine ($\text{Br}_2$, or $\text{Cl}_2$) in aqueous alkali ($\text{NaOH}$ or $\text{OH}^-$), it is converted into a **primary amine ($\text{RNH}_2$) containing one carbon atom less** than the parent amide, along with carbon dioxide (trapped as carbonate in basic medium):

![Step-by-step mechanism of the Hofmann bromamide degradation from primary amide to primary amine via isocyanate](content/jee/chemistry/amines/assets/hofmann-bromamide-mechanism.webp)
*Figure: Mechanism of the Hofmann bromamide degradation showing bromination, rearrangement to an isocyanate, and hydrolysis to a primary amine.*

$$
\text{R}-\text{CONH}_2 + \text{Br}_2 + 4\text{OH}^- \longrightarrow \text{R}-\text{NH}_2 + \text{CO}_3^{2-} + 2\text{Br}^- + 2\text{H}_2\text{O}
$$

In short, the carbonyl carbon ($\text{C}=\text{O}$) is removed as $\text{CO}_2$, earning the reaction the name **degradation** (stepping down the carbon chain by one carbon):

$$
\text{R}-\text{CONH}_2 \xrightarrow{\text{Br}_2 / \text{OH}^-} \text{R}-\text{NH}_2 + \text{CO}_2
$$

### Step-by-Step Mechanism

```mermaid
flowchart LR
    A["Amide: R-CONH2"] -->|"+ OH- (-H2O)"| B["Amide ion: R-CONH-"]
    B -->|"+ Br2 (-Br-)"| C["N-Bromoamide: R-CONHBr"]
    C -->|"+ OH- (-H2O)"| D["Anion: R-CON-Br"]
    D -->|"- Br-"| E["Acyl nitrene: R-CO-N"]
    E -->|"Wolff-type rearrangement"| F["Alkyl isocyanate: R-N=C=O"]
    F -->|"+ H2O (hydrolysis)"| G["1° Amine + CO2: R-NH2 + CO2"]
    F -->|"+ R'OH (alcoholysis)"| H["Carbamate: R-NH-CO-OR'"]
```

Let us trace each step carefully:

1. **Deprotonation of the Amide:** The hydroxide ion ($\text{OH}^-$) abstracts an acidic $\text{N}-\text{H}$ proton from the amide, eliminating water to form the **amide ion** ($\text{R}-\text{CONH}^-$).

2. **Attack on $\text{Br}_2$:** The nucleophilic amide ion attacks a polarized $\text{Br}_2$ molecule ($\text{Br}^{\delta+}-\text{Br}^{\delta-}$), displacing $\text{Br}^-$ to form an **$N$-bromoamide** ($\text{R}-\text{CONHBr}$).

3. **Second Deprotonation:** A second $\text{OH}^-$ ion removes the remaining $\text{N}-\text{H}$ proton from the $N$-bromoamide (which is even more acidic now due to the electronegative bromine atom), giving the conjugate base ($\text{R}-\text{CON}^-\text{Br}$).

4. **Elimination of $\text{Br}^-$ to Acyl Nitrene:** Loss of the bromide ion ($\text{Br}^-$) generates an electron-deficient, neutral **acyl nitrene** intermediate ($\text{R}-\text{C}(=\text{O})-\ddot{\text{N}}:$), where nitrogen has only six valence electrons.

5. **Wolff-Type Rearrangement to Alkyl Isocyanate:** To complete nitrogen's octet, the $\text{R}$ group migrates from the carbonyl carbon to the nitrogen atom in a Wolff-type $1,2$-shift, forming an **alkyl isocyanate** ($\text{R}-\text{N}=\text{C}=\text{O}$).

6. **Hydrolysis or Alcoholysis of the Isocyanate:**
   - **Hydrolysis (with $\text{H}_2\text{O}$):** Water attacks the isocyanate carbon to form an unstable carbamic acid, which spontaneously loses $\text{CO}_2$ to yield the **primary amine** ($\text{R}-\text{NH}_2 + \text{CO}_2$).
   - **Alcoholysis (with $\text{R}'\text{OH}$):** If the reaction is carried out in an alcohol solvent ($\text{R}'\text{OH}$) instead of water, the alcohol attacks the isocyanate to produce a stable **carbamate** (urethane), $\text{R}-\text{NH}-\text{CO}-\text{OR}'$.

---

## Progressive Worked Examples

### Example 1: Preparing an Amide from an Acyl Chloride

**Idea / Strategy:** Identify the amine nucleophile and acyl chloride electrophile, substitute $-\text{Cl}$ with the amino group, and ensure an excess of amine is used to neutralize $\text{HCl}$.

**Problem:** What product is formed when propanoyl chloride ($\text{CH}_3\text{CH}_2\text{COCl}$) reacts with excess methylamine ($\text{CH}_3\text{NH}_2$)? Why is excess methylamine required?

**Solution:**
1. Methylamine acts as a nucleophile and attacks the carbonyl carbon of propanoyl chloride, displacing $\text{Cl}^-$.
2. A proton is lost from nitrogen to give the $N$-substituted amide, **$N$-methylpropanamide**:

$$
\text{CH}_3\text{CH}_2\text{COCl} + 2\text{CH}_3\text{NH}_2 \longrightarrow \text{CH}_3\text{CH}_2\text{CONHCH}_3 + \text{CH}_3\text{NH}_3^+\text{Cl}^-
$$

3. Excess methylamine (at least $2$ equivalents) is required to neutralize the $\text{HCl}$ by-product; otherwise, $\text{HCl}$ would protonate methylamine into $\text{CH}_3\text{NH}_3^+\text{Cl}^-$, stopping the reaction.

---

### Example 2: Comparing Dehydration vs. Hofmann Degradation

**Idea / Strategy:** Track the carbon count carefully. Dehydration preserves the carbon skeleton (forming a nitrile), whereas Hofmann bromamide degradation removes the carbonyl carbon (forming a $1^\circ$ amine with one fewer carbon).

**Problem:** Starting from benzamide ($\text{C}_6\text{H}_5\text{CONH}_2$), predict the major organic products when it is treated separately with:
(a) $\text{P}_2\text{O}_5$ and heat ($\Delta$)
(b) $\text{Br}_2$ in aqueous $\text{NaOH}$

**Solution:**
(a) $\text{P}_2\text{O}_5$ with heat dehydrates the primary amide to a nitrile without changing the number of carbons:

$$
\text{C}_6\text{H}_5\text{CONH}_2 \xrightarrow{\text{P}_2\text{O}_5,\ \Delta} \text{C}_6\text{H}_5\text{CN} + \text{H}_2\text{O}
$$

The product is **benzonitrile** ($\text{C}_6\text{H}_5\text{CN}$, $7$ carbons).

(b) $\text{Br}_2/\text{NaOH}$ triggers the Hofmann bromamide degradation, removing the $\text{C}=\text{O}$ carbon as $\text{CO}_2$ (carbonate in alkali) and forming a $1^\circ$ amine:

$$
\text{C}_6\text{H}_5\text{CONH}_2 \xrightarrow{\text{Br}_2 / \text{NaOH}} \text{C}_6\text{H}_5\text{NH}_2 + \text{CO}_2
$$

The product is **aniline** ($\text{C}_6\text{H}_5\text{NH}_2$, $6$ carbons).

---

### Example 3: Trapping the Isocyanate Intermediate in Hofmann Degradation

**Idea / Strategy:** In the Hofmann bromamide mechanism, the alkyl isocyanate ($\text{R}-\text{N}=\text{C}=\text{O}$) is an electrophilic intermediate. In water it gives a $1^\circ$ amine, but in an alcohol ($\text{R}'\text{OH}$) it undergoes alcoholysis to form a carbamate.

**Problem:** Acetamide ($\text{CH}_3\text{CONH}_2$) is treated with $\text{Br}_2$ and $\text{NaOCH}_3$ in methanol ($\text{CH}_3\text{OH}$). Identify the intermediate formed after the Wolff-type rearrangement and the final organic product.

**Solution:**
1. Deprotonation by $\text{CH}_3\text{O}^-$ and bromination by $\text{Br}_2$ give $N$-bromoacetamide ($\text{CH}_3\text{CONHBr}$).
2. A second deprotonation and loss of $\text{Br}^-$ yield acetyl nitrene ($\text{CH}_3-\text{CO}-\ddot{\text{N}}:$).
3. Wolff-type rearrangement (migration of $-\text{CH}_3$ from carbon to nitrogen) produces **methyl isocyanate**:

$$
\text{CH}_3-\text{N}=\text{C}=\text{O}
$$

4. Since the solvent is methanol ($\text{CH}_3\text{OH}$) rather than water, alcoholysis occurs instead of hydrolysis, yielding **methyl $N$-methylcarbamate**:

$$
\text{CH}_3-\text{N}=\text{C}=\text{O} + \text{CH}_3\text{OH} \longrightarrow \text{CH}_3-\text{NH}-\overset{\text{O}}{\overset{\parallel}{\text{C}}}-\text{OCH}_3
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Amide Reactivity Order | $\text{RCOCl} > (\text{RCO})_2\text{O} > \text{RCOOR}' > \text{RCONH}_2$ | Nucleophilic acyl substitution rate; governed by leaving group basicity and resonance |
| Leaving Group Basicity | $\text{H}_2\text{N}^- > \text{RO}^- > \text{RCOO}^- > \text{Cl}^-$ | Stronger base = poorer leaving group |
| From Acyl Chloride | $\text{RCOCl} + 2\text{NH}_3 \rightarrow \text{RCONH}_2 + \text{NH}_4\text{Cl}$ | Excess $\text{NH}_3$/amine neutralizes $\text{HCl}$ |
| From Acid Anhydride | $(\text{RCO})_2\text{O} + 2\text{NH}_3 \rightarrow \text{RCONH}_2 + \text{RCOONH}_4$ | Gives $1$ equiv amide + $1$ equiv ammonium salt |
| From Ester | $\text{RCOOR}' + \text{NH}_3 \rightarrow \text{RCONH}_2 + \text{R}'\text{OH}$ | Ammonolysis of ester; alcohol by-product |
| From Ammonium Salt | $\text{CH}_3\text{COONH}_4 \xrightarrow{\Delta} \text{CH}_3\text{CONH}_2 + \text{H}_2\text{O}$ | Thermal dehydration of ammonium carboxylate |
| Acidic Hydrolysis | $\text{RCONH}_2 + \text{H}_2\text{O}/\text{H}^+ \rightarrow \text{RCOOH} + \text{NH}_4^+$ | Cleaves amide to carboxylic acid + ammonium ion |
| Dehydration to Nitrile | $\text{RCONH}_2 \xrightarrow{\text{PCl}_5, \text{PCl}_3, \text{SOCl}_2, \text{ or } \text{P}_2\text{O}_5} \text{RCN}$ | Loss of $\text{H}_2\text{O}$ elements; same carbon count |
| Hofmann Degradation | $\text{RCONH}_2 \xrightarrow{\text{Br}_2 / \text{OH}^-} \text{R}-\text{N}=\text{C}=\text{O} \xrightarrow{\text{H}_2\text{O}} \text{RNH}_2 + \text{CO}_2$ | $1^\circ$ amine with $1$ fewer carbon; $\text{R}'\text{OH}$ gives carbamate |

---

## Common Mistakes and JEE Traps

1. **Forgetting the Excess Amine/Ammonia in Acyl Chloride and Anhydride Reactions:**
   - **Wrong:** Writing $\text{RCOCl} + \text{NH}_3 \rightarrow \text{RCONH}_2 + \text{HCl}$ and assuming $1\text{ mol}$ of $\text{NH}_3$ is enough for $1\text{ mol}$ of $\text{RCOCl}$.
   - **Right:** Free $\text{HCl}$ protonates $\text{NH}_3$ to unreactive $\text{NH}_4^+\text{Cl}^-$, so **$2\text{ mol}$ of $\text{NH}_3$ (or amine)** are required per mole of $\text{RCOCl}$ or $(\text{RCO})_2\text{O}$.

2. **Confusing Carbon Counts in Dehydration vs. Hofmann Degradation:**
   - **Wrong:** Thinking $\text{CH}_3\text{CONH}_2 \xrightarrow{\text{P}_2\text{O}_5} \text{CH}_3\text{NH}_2$ or thinking Hofmann degradation keeps the carbonyl carbon.
   - **Right:** Dehydration ($\text{P}_2\text{O}_5$, $\text{PCl}_5$, $\text{PCl}_3$, $\text{SOCl}_2$) keeps the carbonyl carbon and forms a nitrile ($\text{CH}_3\text{CONH}_2 \rightarrow \text{CH}_3\text{CN}$, $2$ carbons). Hofmann degradation ($\text{Br}_2/\text{OH}^-$) loses the carbonyl carbon as $\text{CO}_2$ and forms a $1^\circ$ amine with one fewer carbon ($\text{CH}_3\text{CONH}_2 \rightarrow \text{CH}_3\text{NH}_2$, $1$ carbon).

3. **Missing the Isocyanate Intermediate When Alcohol Is Present:**
   - **Wrong:** Assuming Hofmann bromamide reaction always stops at $\text{RNH}_2$ even in pure alcohol solvent.
   - **Right:** The Wolff-type rearrangement produces an **alkyl isocyanate** ($\text{R}-\text{N}=\text{C}=\text{O}$). With $\text{H}_2\text{O}$, it hydrolyzes to $\text{RNH}_2 + \text{CO}_2$; with $\text{R}'\text{OH}$, it undergoes alcoholysis to form a **carbamate** ($\text{R}-\text{NH}-\text{CO}-\text{OR}'$).

---

## Quick Check (Try It Yourself)

**Question 1:** Arrange the following acid derivatives in decreasing order of reactivity toward nucleophilic acyl substitution:
$\text{CH}_3\text{CONH}_2$, $\text{CH}_3\text{COCl}$, $\text{CH}_3\text{COOC}_2\text{H}_5$, $(\text{CH}_3\text{CO})_2\text{O}$.

<details>
<summary>Show Answer & Explanation</summary>

$$
\text{CH}_3\text{COCl} > (\text{CH}_3\text{CO})_2\text{O} > \text{CH}_3\text{COOC}_2\text{H}_5 > \text{CH}_3\text{CONH}_2
$$

Reactivity increases as the leaving group becomes a weaker base ($\text{Cl}^- < \text{CH}_3\text{COO}^- < \text{C}_2\text{H}_5\text{O}^- < \text{H}_2\text{N}^-$) and as resonance stabilization of the carbonyl group decreases. Amides are the most resonance-stabilized and have the poorest leaving group ($\text{H}_2\text{N}^-$), making them the least reactive.

</details>

**Question 2:** What are the organic products formed when propanamide ($\text{CH}_3\text{CH}_2\text{CONH}_2$) is treated with:
(a) $\text{SOCl}_2$
(b) $\text{H}_2\text{O}/\text{H}^+$ (with heating)

<details>
<summary>Show Answer & Explanation</summary>

(a) Treatment with $\text{SOCl}_2$ causes dehydration to form **propanenitrile** ($\text{CH}_3\text{CH}_2\text{CN}$).

(b) Acidic hydrolysis cleaves the amide bond to give **propanoic acid** ($\text{CH}_3\text{CH}_2\text{COOH}$) and ammonium ion ($\text{NH}_4^+$).

</details>

**Question 3:** In the Hofmann bromamide degradation of $\text{RCONH}_2$ with $\text{Br}_2/\text{OH}^-$, name the electron-deficient intermediate formed right after $\text{Br}^-$ elimination and the intermediate formed immediately after the Wolff-type rearrangement.

<details>
<summary>Show Answer & Explanation</summary>

Right after $\text{Br}^-$ elimination from $\text{RCON}^-\text{Br}$, an **acyl nitrene** ($\text{R}-\text{C}(=\text{O})-\ddot{\text{N}}:$) is formed. It then undergoes a Wolff-type rearrangement to form an **alkyl isocyanate** ($\text{R}-\text{N}=\text{C}=\text{O}$).

</details>

