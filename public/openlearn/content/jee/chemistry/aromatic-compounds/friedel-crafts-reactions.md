## Introduction

Imagine you want to attach a carbon branch either a simple alkyl chain or a carbonyl-containing acyl group directly onto a stable benzene ring. Because benzene's delocalized $\pi$-electron cloud is unusually stable, ordinary alkyl halides or acyl halides are too weak as electrophiles to attack it on their own. In **1877**, **Charles Friedel** and **James M. Crafts** solved this problem by introducing a Lewis acid catalyst ($\text{AlCl}_3$) that supercharges the electrophile, unlocking one of the most versatile carbon–carbon bond-forming strategies in organic synthesis.

Think of the benzene ring as a locked vault and the alkyl halide as a key that is slightly too dull to turn the lock. Adding $\text{AlCl}_3$ acts like a key-cutter: it pulls electron density away from the carbon atom (or removes the halide ion altogether), turning a mild reagent into a potent carbocation or acylium ion that can break into the aromatic $\pi$ system temporarily before aromaticity is restored.

**Prerequisites:** To get the most out of this lesson, you should be comfortable with:
- The general mechanism of **Electrophilic Aromatic Substitution (EAS)** (formation of the resonance-stabilized arenium ion intermediate followed by deprotonation).
- **Carbocation stability** ($3^\circ > 2^\circ > 1^\circ > \text{CH}_3^+$) and **1,2-hydride shifts**.
- **Lewis acids and bases** (electron-pair acceptors vs. electron-pair donors) and **activating/deactivating** substituent effects on a benzene ring.

---

## Friedel-Crafts Alkylation

Friedel-Crafts alkylation replaces a hydrogen atom on an aromatic ring with an alkyl group ($\text{–R}$). Because alkyl halides alone are not electrophilic enough to overcome benzene's aromatic stability, a Lewis acid catalyst such as anhydrous aluminium chloride ($\text{AlCl}_3$) is required to generate a strong electrophile.

![Reaction scheme of Friedel-Crafts alkylation of benzene with an alkyl halide and AlCl3 catalyst](assets/fc-alkylation-scheme.webp)
*Figure: General reaction scheme for the Friedel-Crafts alkylation of benzene using an alkyl halide and aluminium chloride catalyst.*

### General Equation and Role of the Catalyst

In the classic reaction, benzene ($\text{ArH}$) reacts with an alkyl halide ($\text{R–X}$) in the presence of $\text{AlCl}_3$ to yield an alkylbenzene ($\text{Ar–R}$) and $\text{HX}$:

$$
\text{ArH} + \text{R–X} \xrightarrow{\text{AlCl}_3} \text{Ar–R} + \text{HX}
$$

Here, $\text{AlCl}_3$ acts as a **Lewis acid catalyst**: it accepts a lone pair of electrons from the halogen atom of $\text{R–X}$, weakening or breaking the $\text{C–X}$ bond and dramatically increasing the positive charge on the carbon atom.

### Step-by-Step Mechanism

Consider the alkylation of benzene with **isopropyl chloride** in the presence of $\text{AlCl}_3$.

#### Step I: Generation of the Electrophile

$\text{AlCl}_3$ coordinates to the chlorine atom of isopropyl chloride, forming a polarized complex that dissociates into a secondary carbocation and $\text{AlCl}_4^-$:

$$
(\text{CH}_3)_2\text{CH–Cl} + \text{AlCl}_3 \longrightarrow (\text{CH}_3)_2\text{CH–Cl}^+\text{–AlCl}_3^- \longrightarrow (\text{CH}_3)_2\text{CH}^+ + \text{AlCl}_4^-
$$

For **primary alkyl halides** ($\text{R–CH}_2\text{–X}$), a completely free primary carbocation probably does not form. Instead, $\text{AlCl}_3$ forms a tightly polarized Lewis acid–base complex in which the $\text{C–X}$ bond is nearly broken and the carbon atom carries a substantial partial positive charge:

$$
\text{R–CH}_2^{\delta+}\text{---Cl---AlCl}_3^{\delta-}
$$

This complex is so carbocation-like that it still undergoes typical carbocation rearrangements.

#### Step II: Electrophilic Attack on Benzene (Arenium Ion Formation)

The carbocation (or carbocation-like complex) attacks the $\pi$-electron cloud of benzene, forming a resonance-stabilized **arenium ion** ($\sigma$-complex):

$$
\text{C}_6\text{H}_6 + (\text{CH}_3)_2\text{CH}^+ \longrightarrow [\text{C}_6\text{H}_6\text{–CH(CH}_3)_2]^+
$$

This step temporarily disrupts aromaticity and has the higher activation energy ($\Delta G^\ddagger_1 > \Delta G^\ddagger_2$).

#### Step III: Deprotonation to Restore Aromaticity

The $\text{AlCl}_4^-$ ion abstracts a proton from the $sp^3$ carbon of the arenium ion, regenerating the aromatic ring, releasing $\text{HCl}$, and restoring the $\text{AlCl}_3$ catalyst:

$$
[\text{C}_6\text{H}_6\text{–CH(CH}_3)_2]^+ + \text{AlCl}_4^- \longrightarrow \text{C}_6\text{H}_5\text{CH(CH}_3)_2 + \text{HCl} + \text{AlCl}_3
$$

### Alternative Electrophile Sources

Friedel-Crafts alkylation is not restricted to alkyl halides and $\text{AlCl}_3$. Any reagent pair capable of generating a carbocation (or carbocation-like species) can alkylate an aromatic ring.

- **Alkene + Acid:** Protonating an alkene produces a carbocation. For example, treating benzene with **propene** ($\text{CH}_3\text{–CH=CH}_2$) and **$\text{HF}$ at $0^\circ\text{C}$** yields **isopropylbenzene**:

$$
\text{C}_6\text{H}_6 + \text{CH}_3\text{–CH=CH}_2 \xrightarrow{\text{HF},\; 0^\circ\text{C}} \text{C}_6\text{H}_5\text{CH(CH}_3)_2
$$

- **Alcohol + Acid:** Treating an alcohol with a Lewis or Brønsted acid also generates a carbocation. For example, reacting benzene with **isopropyl alcohol** and **$\text{BF}_3$ at $60^\circ\text{C}$** produces **$24\%$ isopropylbenzene** alongside **$14\%$ diisopropylbenzene**:

$$
\text{C}_6\text{H}_6 + (\text{CH}_3)_2\text{CHOH} \xrightarrow{\text{BF}_3,\; 60^\circ\text{C}} \text{C}_6\text{H}_5\text{CH(CH}_3)_2 \; (24\%) + \text{C}_6\text{H}_4[\text{CH(CH}_3)_2]_2 \; (14\%)
$$

---

## Friedel-Crafts Acylation

An **acyl group** is a carbonyl-attached group of the form $\text{RCO–}$, and introducing it onto an aromatic ring is called **acylation**. Treating an aromatic compound with an **acyl halide** ($\text{RCOCl}$) and $\text{AlCl}_3$ converts the ring into an **aryl ketone**. Unlike alkylation, Friedel-Crafts acylation requires **more than one equivalent** of $\text{AlCl}_3$ because the catalyst complexes tightly with the ketone product.

### Five-Step Mechanism

Let us trace the five distinct steps for the acylation of benzene with an acyl chloride ($\text{R–CO–Cl}$) and $\text{AlCl}_3$:

#### Step I: Lewis Acid–Base Complexation

$\text{AlCl}_3$ coordinates to the acyl chloride, forming a polarized complex:

$$
\text{R–C(=O)–Cl} + \text{AlCl}_3 \rightleftharpoons \text{R–C(=O)–Cl}^+\text{–AlCl}_3^-
$$

#### Step II: Formation of the Acylium Ion

The complex dissociates by losing $\text{AlCl}_4^-$ to generate the resonance-stabilized **acylium ion**, in which the triple-bonded canonical form has a complete octet on every atom:

$$
\text{R–C(=O)–Cl}^+\text{–AlCl}_3^- \longrightarrow \left[\text{R–C}^+\text{=O} \longleftrightarrow \text{R–C}\equiv\text{O}^+\right] + \text{AlCl}_4^-
$$

Because the acylium ion is already resonance-stabilized, it **does not undergo skeletal rearrangements** like primary alkyl carbocations do.

#### Step III: Electrophilic Attack on Benzene

The acylium ion ($\text{R–C}\equiv\text{O}^+$) attacks the benzene $\pi$ system to form a resonance-stabilized arenium ion intermediate:

$$
\text{C}_6\text{H}_6 + \text{R–C}\equiv\text{O}^+ \longrightarrow [\text{C}_6\text{H}_6\text{–COR}]^+
$$

#### Step IV: Deprotonation and Ketone–$\text{AlCl}_3$ Complexation

$\text{AlCl}_4^-$ removes the ring proton to restore aromaticity, releasing $\text{HCl}$ and $\text{AlCl}_3$. However, the resulting ketone is a Lewis base (via its carbonyl oxygen lone pairs) and immediately coordinates with $\text{AlCl}_3$ (a Lewis acid) to form a stable **ketone–$\text{AlCl}_3$ complex**:

$$
[\text{C}_6\text{H}_6\text{–COR}]^+ + \text{AlCl}_4^- \longrightarrow \text{C}_6\text{H}_5\text{–C(=O)–R} + \text{HCl} + \text{AlCl}_3 \longrightarrow \text{C}_6\text{H}_5\text{–C(=O}^+\text{–AlCl}_3^-\text{)–R}
$$

#### Step V: Aqueous Hydrolysis to Liberate the Ketone

Once the reaction is complete, treating the ketone–$\text{AlCl}_3$ complex with water hydrolyzes the complex, liberating the free aryl ketone along with aluminium hydroxide and hydrochloric acid:

$$
\text{C}_6\text{H}_5\text{–C(=O}^+\text{–AlCl}_3^-\text{)–R} \xrightarrow{\text{H}_2\text{O}} \text{C}_6\text{H}_5\text{COR} + \text{Al(OH)}_3 + 3\text{HCl}
$$

---

## Limitations of Friedel-Crafts Reactions

Although Friedel-Crafts reactions are powerful, four major restrictions govern when they succeed and what products they form.

### Limitation 1: Carbocation Rearrangements (Alkylation Only)

Whenever the carbocation (or polarized complex) formed from an alkyl halide, alkene, or alcohol can rearrange to a more stable carbocation, it usually does so, and the major product comes from the **more stable carbocation**.

- **With $n$-butyl bromide:** When benzene is treated with $n$-butyl bromide ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{Br}$) and $\text{AlCl}_3$, the developing $1^\circ$ butyl cation undergoes a **1,2-hydride shift** to form the more stable $2^\circ$ sec-butyl cation. Benzene reacts with both species to give **$n$-butylbenzene (minor)** and **sec-butylbenzene (major)**.
- **With $n$-propyl chloride:** The $1^\circ$ propyl carbocation ($\text{CH}_3\text{CH}_2\text{CH}_2^+$) rearranges via a **1,2-hydride shift** to the more stable $2^\circ$ isopropyl carbocation ($\text{CH}_3\text{CH}^+\text{CH}_3$), yielding **isopropylbenzene** as the major product.

### Limitation 2: Failure with Strongly Deactivated Rings and Amino Groups

An aromatic ring **less reactive than a halobenzene** does not undergo Friedel-Crafts alkylation or acylation. Specifically, both reactions fail when the ring bears:

1. **Powerful electron-withdrawing groups** such as $-\text{NO}_2$, $-\text{NR}_3^+$ (for example, $-\text{N(CH}_3)_3^+$), or carbonyl groups ($-\text{C=O}$, $-\text{COOH}$, $-\text{CHO}$, $-\text{COR}$). These groups pull electron density out of the ring and destabilize the arenium ion intermediate.
2. **Amino groups** ($-\text{NH}_2$, $-\text{NHR}$, $-\text{NR}_2$). Even though amino groups are activating in isolation, their basic nitrogen lone pair reacts directly with the Lewis acid $\text{AlCl}_3$ to form an **anilinium-type complex** (such as $\text{Ar–NH}_2^+\text{–AlCl}_3^-$). This complex is strongly electron-withdrawing (more deactivating than a halogen) and **meta-directing**, completely shutting down the Friedel-Crafts reaction.

### Limitation 3: Unreactivity of Aryl and Vinylic Halides

**Aryl halides** (such as chlorobenzene, $\text{C}_6\text{H}_5\text{Cl}$) and **vinylic halides** (such as vinyl chloride, $\text{CH}_2\text{=CHCl}$) cannot be used as the halide component in Friedel-Crafts alkylation because the $sp^2$-hybridized $\text{C–X}$ bond is strong and they **do not form carbocations readily**:

$$
\text{C}_6\text{H}_6 + \text{C}_6\text{H}_5\text{Cl} \xrightarrow{\text{AlCl}_3} \text{No reaction}
$$

$$
\text{C}_6\text{H}_6 + \text{CH}_2\text{=CHCl} \xrightarrow{\text{AlCl}_3} \text{No reaction}
$$

### Limitation 4: Polyalkylation vs. Absence of Polyacylation

- **Polyalkylation in Alkylation:** Alkyl groups are **electron-releasing groups**. Once one alkyl group is attached to the benzene ring, the product alkylbenzene is **more reactive** than benzene itself toward further electrophilic substitution. As a result, di- and polyalkylated products frequently form (as seen in the $14\%$ diisopropylbenzene byproduct with isopropyl alcohol/$\text{BF}_3$).
- **Absence of Polyacylation in Acylation:** By contrast, the acyl group ($\text{RCO–}$) is **electron-withdrawing**. Furthermore, when it complexes with $\text{AlCl}_3$ in Step IV, it becomes even more strongly electron-withdrawing. This strongly deactivates the aromatic ring toward a second EAS attack, inhibiting further substitution and making **monoacylation** clean and easy.

```mermaid
flowchart TD
    A["Start: Aromatic Ring + R-X or RCOCl + AlCl3"] --> B{"Ring has -NO2, -NR3+, -C=O, or -NH2/-NHR/-NR2?"}
    B -- Yes --> C["No Reaction (Ring too deactivated or Lewis acid-base complex formed)"]
    B -- No --> D{"Halide is Aryl or Vinylic?"}
    D -- Yes --> E["No Reaction (Cannot form carbocation readily)"]
    D -- No --> F{"Alkylation or Acylation?"}
    F -- Alkylation --> G["Carbocation / Polarized Complex -> Rearrangement possible + Polyalkylation"]
    F -- Acylation --> H["Acylium Ion (No rearrangement) -> Monoacylated Ketone-AlCl3 complex -> Hydrolysis gives Ketone"]
```

---

## Progressive Worked Examples

### Example 1: Predicting the Major Product with a Primary Alkyl Halide

**Problem:** Predict the major organic product when benzene reacts with $1$-chloropropane ($n$-propyl chloride) in the presence of anhydrous $\text{AlCl}_3$.

**Idea / Strategy:** Check if the ring is activated enough (benzene is), check if the halide is $sp^3$ (yes, $1^\circ$ alkyl halide), and then test whether the developing $1^\circ$ carbocation can rearrange via a hydride shift to a more stable carbocation.

1. **Complexation:** $\text{CH}_3\text{CH}_2\text{CH}_2\text{Cl}$ coordinates with $\text{AlCl}_3$ to form the carbocation-like species $\text{CH}_3\text{CH}_2\text{CH}_2^{\delta+}\text{---Cl---AlCl}_3^{\delta-}$ (or developing $\text{CH}_3\text{CH}_2\text{CH}_2^+$).
2. **Carbocation Rearrangement:** A $1^\circ$ propyl carbocation undergoes a rapid **1,2-hydride shift** to form the more stable $2^\circ$ isopropyl carbocation:

$$
\text{CH}_3\text{–CH}_2\text{–CH}_2^+ \xrightarrow{\text{1,2-H}^- \text{ shift}} \text{CH}_3\text{–CH}^+\text{–CH}_3
$$

3. **EAS Attack & Deprotonation:** Benzene attacks the $2^\circ$ isopropyl carbocation to form the arenium ion, which loses $\text{H}^+$ to $\text{AlCl}_4^-$ to give **isopropylbenzene** (cumene) as the major product.

---

### Example 2: Comparing Alkylation and Acylation to Avoid Rearrangement

**Problem:** Explain why treating benzene with $n$-butyl bromide and $\text{AlCl}_3$ gives **sec-butylbenzene** as the major product, whereas treating benzene with butanoyl chloride ($\text{CH}_3\text{CH}_2\text{CH}_2\text{COCl}$) and $\text{AlCl}_3$ followed by $\text{H}_2\text{O}$ gives a single unrearranged ketone.

**Idea / Strategy:** Compare the stability and structure of the electrophile in each reaction a rearranging $1^\circ$ alkyl species versus a resonance-stabilized acylium ion.

1. **In Friedel-Crafts Alkylation ($n$-butyl bromide + $\text{AlCl}_3$):**
   The developing $1^\circ$ butyl carbocation rearranges via a 1,2-hydride shift to the more stable $2^\circ$ sec-butyl carbocation:

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2^+ \xrightarrow{\text{1,2-H}^- \text{ shift}} \text{CH}_3\text{CH}_2\text{CH}^+\text{CH}_3
$$

   Benzene reacts with both cations, producing $n$-butylbenzene (minor) and **sec-butylbenzene (major)**.

2. **In Friedel-Crafts Acylation (butanoyl chloride + $\text{AlCl}_3$, then $\text{H}_2\text{O}$):**
   $\text{AlCl}_3$ removes $\text{Cl}^-$ to form the **butanoyl acylium ion**:

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{–C}\equiv\text{O}^+
$$

   Because this acylium ion is resonance-stabilized, it **does not rearrange**. EAS attack followed by aqueous hydrolysis of the ketone–$\text{AlCl}_3$ complex cleanly yields **1-phenylbutan-1-one** ($n$-propyl phenyl ketone) with no rearranged isomer and no polyacylation.

---

### Example 3: Screening Substrates for Friedel-Crafts Reactivity

**Problem:** Which of the following reactions will **fail** to give a Friedel-Crafts substitution product?
1. Nitrobenzene + $\text{CH}_3\text{Cl} / \text{AlCl}_3$
2. Aniline ($\text{C}_6\text{H}_5\text{NH}_2$) + $\text{CH}_3\text{COCl} / \text{AlCl}_3$
3. Benzene + chlorobenzene ($\text{C}_6\text{H}_5\text{Cl}$) / $\text{AlCl}_3$
4. Benzene + propene / $\text{HF}$ at $0^\circ\text{C}$

**Idea / Strategy:** Apply Limitations 2 and 3 to check both the aromatic ring's substituents and the halide's hybridization, as well as alternative alkene+acid electrophile sources.

1. **Nitrobenzene + $\text{CH}_3\text{Cl} / \text{AlCl}_3$ $\rightarrow$ Fails:** $-\text{NO}_2$ is a powerful electron-withdrawing group that strongly deactivates the ring below the reactivity of halobenzene.
2. **Aniline + $\text{CH}_3\text{COCl} / \text{AlCl}_3$ $\rightarrow$ Fails:** The $-\text{NH}_2$ group coordinates with $\text{AlCl}_3$ to form the strongly electron-withdrawing, meta-directing anilinium complex ($\text{C}_6\text{H}_5\text{–NH}_2^+\text{–AlCl}_3^-$), preventing Friedel-Crafts acylation.
3. **Benzene + chlorobenzene / $\text{AlCl}_3$ $\rightarrow$ Fails:** Chlorobenzene is an aryl halide and cannot form a phenyl carbocation readily.
4. **Benzene + propene / $\text{HF}$ at $0^\circ\text{C}$ $\rightarrow$ Succeeds:** Propene is protonated by $\text{HF}$ to form the $2^\circ$ isopropyl carbocation, which reacts with benzene to give **isopropylbenzene**.

---

## Quick Formula Summary

| Quantity / Concept | Formula / Equation | Meaning / Key Details |
| :--- | :--- | :--- |
| **Friedel-Crafts Alkylation** | $\text{ArH} + \text{R–X} \xrightarrow{\text{AlCl}_3} \text{Ar–R} + \text{HX}$ | Introduces an alkyl group; $\text{AlCl}_3$ acts as a Lewis acid catalyst |
| **Alkene + Acid Alkylation** | $\text{C}_6\text{H}_6 + \text{CH}_3\text{CH=CH}_2 \xrightarrow{\text{HF},\; 0^\circ\text{C}} \text{C}_6\text{H}_5\text{CH(CH}_3)_2$ | Alternative carbocation source giving isopropylbenzene |
| **Alcohol + Acid Alkylation** | $\text{C}_6\text{H}_6 + (\text{CH}_3)_2\text{CHOH} \xrightarrow{\text{BF}_3,\; 60^\circ\text{C}} \text{Isopropylbenzene}$ | Yields $24\%$ isopropylbenzene and $14\%$ diisopropylbenzene |
| **Acylium Ion Formation** | $\text{RCOCl} + \text{AlCl}_3 \longrightarrow \text{R–C}\equiv\text{O}^+ + \text{AlCl}_4^-$ | Resonance-stabilized electrophile in acylation; does not rearrange |
| **Hydrolysis of Ketone Complex** | $\text{Ar–C(=O}^+\text{–AlCl}_3^-\text{)–R} \xrightarrow{\text{H}_2\text{O}} \text{ArCOR} + \text{Al(OH)}_3 + 3\text{HCl}$ | Step V of acylation; liberates the free ketone from $\text{AlCl}_3$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Understanding (Right) |
| :--- | :--- |
| Assuming $\text{C}_6\text{H}_6 + \text{CH}_3\text{CH}_2\text{CH}_2\text{Cl} \xrightarrow{\text{AlCl}_3}$ gives $n$-propylbenzene as the major product. | The developing $1^\circ$ propyl carbocation rearranges via a 1,2-hydride shift to the $2^\circ$ isopropyl carbocation, giving **isopropylbenzene** as the major product. |
| Thinking aniline ($\text{C}_6\text{H}_5\text{NH}_2$) reacts rapidly with $\text{RCl}/\text{AlCl}_3$ because $-\text{NH}_2$ is an activating group. | $-\text{NH}_2$ reacts with the Lewis acid $\text{AlCl}_3$ to form a strongly electron-withdrawing, meta-directing complex ($\text{–NH}_2^+\text{–AlCl}_3^-$), so **no Friedel-Crafts reaction occurs**. |
| Expecting polyacylation just like polyalkylation. | Alkyl groups **activate** the ring (causing polyalkylation), whereas the acyl group ($\text{RCO–}$) and its $\text{AlCl}_3$ complex strongly **deactivate** the ring, preventing polyacylation. |
| Using chlorobenzene or vinyl chloride as the halide component with benzene and $\text{AlCl}_3$. | Aryl and vinylic halides **do not form carbocations readily**, so they give **no reaction** in Friedel-Crafts alkylation. |

---

## Quick Check (Try It Yourself)

**Question 1:** When benzene is treated with $n$-butyl bromide and $\text{AlCl}_3$, what is the major product and why?

<details>
<summary>Show Answer & Explanation</summary>

The major product is **sec-butylbenzene** (alongside minor $n$-butylbenzene). The developing $1^\circ$ butyl carbocation rearranges via a **1,2-hydride shift** to the more stable $2^\circ$ sec-butyl carbocation:

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2^+ \xrightarrow{\text{1,2-H}^- \text{ shift}} \text{CH}_3\text{CH}_2\text{CH}^+\text{CH}_3
$$

Because the $2^\circ$ carbocation is more stable, it accounts for the major substitution product.

</details>

**Question 2:** Why is water ($\text{H}_2\text{O}$) added at the end of a Friedel-Crafts acylation reaction?

<details>
<summary>Show Answer & Explanation</summary>

In Step IV of Friedel-Crafts acylation, the Lewis acid $\text{AlCl}_3$ coordinates to the carbonyl oxygen of the newly formed ketone (a Lewis base) to form a **ketone–$\text{AlCl}_3$ complex**. Adding water in Step V hydrolyzes this complex, liberating the free **ketone** along with $\text{Al(OH)}_3$ and $3\text{HCl}$.

</details>

**Question 3:** Why does Friedel-Crafts acylation stop cleanly at monoacylation, whereas Friedel-Crafts alkylation often gives polyalkylated products?

<details>
<summary>Show Answer & Explanation</summary>

In alkylation, the introduced alkyl group ($\text{–R}$) is **electron-releasing**, which activates the benzene ring toward further electrophilic substitution (polyalkylation). In acylation, the introduced acyl group ($\text{RCO–}$) is **electron-withdrawing** and becomes even more electron-withdrawing upon complexing with $\text{AlCl}_3$ which strongly deactivates the ring and prevents further substitution.

</details>

