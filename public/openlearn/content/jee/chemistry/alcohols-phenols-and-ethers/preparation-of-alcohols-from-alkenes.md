## Introduction

Alkenes are among the most abundant and inexpensive building blocks in organic chemistry, often obtained directly from petroleum cracking. Turning a simple carbon–carbon double bond ($\text{C}=\text{C}$) into an alcohol ($\text{C}-\text{OH}$) is one of the most useful transformations in synthesis because alcohols serve as solvents, fuels, and versatile intermediates for making aldehydes, ketones, carboxylic acids, and ethers.

Think of a double bond like a busy two-lane bridge with extra traffic capacity (the $\pi$ electrons). When we add water ($\text{H}-\text{OH}$) across that bridge, one carbon gets the $-\text{H}$ and the other gets the $-\text{OH}$. The fascinating question and the core of this lesson is: **which carbon gets the $-\text{OH}$ group, and can the carbon skeleton shift along the way?** Depending on the reagents we choose, we can steer the $-\text{OH}$ to the more substituted carbon (with or without rearrangement) or to the less substituted carbon.

**Prerequisites:** Before starting, make sure you are comfortable with:
- Basic alkene nomenclature and identifying primary ($1^\circ$), secondary ($2^\circ$), and tertiary ($3^\circ$) carbons.
- Carbocation stability ($3^\circ > 2^\circ > 1^\circ$) and simple $1,2$-hydride or $1,2$-alkyl shifts.
- Markovnikov's rule (in polar addition of $\text{H}-\text{X}$ to an unsymmetrical alkene, $\text{H}$ attaches to the carbon with more hydrogens, and the nucleophile attaches to the more substituted carbon).

---

## Choosing the Right Hydration Method

Before diving into each mechanism, it helps to see how the three alkene-to-alcohol methods relate to one another. Each method adds $\text{H}$ and $\text{OH}$ across a double bond, but they differ in **regioselectivity** and **whether carbocation rearrangement occurs**.

```mermaid
flowchart TD
    A["Alkene (C=C)"] --> B{"Which regioselectivity?"}
    B -->|"Markovnikov (-OH on more substituted C)"| C{"Can carbocation rearrange?"}
    B -->|"Anti-Markovnikov (-OH on less substituted C)"| D["Hydroboration-Oxidation: (i) B2H6/THF, (ii) H2O2/OH-"]
    C -->|"Rearrangement acceptable / symmetrical alkene"| E["Acid-Catalyzed Hydration: H2O / H+"]
    C -->|"No rearrangement desired"| F["Oxymercuration-Demercuration: (i) Hg(OAc)2, H2O, (ii) NaBH4/OH-"]
```

---

## Method 1: Acid-Catalyzed Hydration of Alkenes

Alkenes add water in the presence of an acid catalyst ($\text{H}^+$ or $\text{HA}$) to yield an alcohol. This is a **reversible electrophilic addition reaction** that follows **Markovnikov regioselectivity**.

Because the reaction is reversible, an excess of water drives the equilibrium toward the alcohol, whereas concentrated acid and heat can drive the reverse reaction (dehydration of the alcohol back to the alkene).

$$
\text{R}-\text{CH}=\text{CH}_2 + \text{H}_2\text{O} \stackrel{\text{H}^+}{\rightleftharpoons} \text{R}-\text{CH}(\text{OH})-\text{CH}_3
$$

For example, hydrating ethene produces ethanol:

$$
\text{H}_2\text{C}=\text{CH}_2 + \text{H}_2\text{O} \stackrel{\text{H}^+}{\rightleftharpoons} \text{CH}_3-\text{CH}_2-\text{OH}
$$

### Mechanism of Acid-Catalyzed Hydration

The $\pi$ electrons of the alkene act as a nucleophile and attack a proton from the acid catalyst ($\text{HA}$). This generates a **carbocation intermediate**, which is the key to understanding both the regioselectivity and the main limitation of this method.

![Mechanism for acid-catalyzed hydration of an alkene showing protonation, water attack, and deprotonation](assets/acid-catalyzed-hydration.webp)
*Figure: Stepwise mechanism of acid-catalyzed hydration of an alkene via a carbocation intermediate.*

### Step 1: Protonation to Form a Carbocation

The alkene accepts $\text{H}^+$ from the acid $\text{HA}$ (leaving conjugate base $\text{A}^-$). Protonation occurs at the less substituted alkene carbon so that the positive charge rests on the more substituted carbon, forming the more stable carbocation.

$$
\text{R}-\text{CH}=\text{CH}_2 + \text{HA} \rightleftharpoons \text{R}-\stackrel{+}{\text{C}}\text{H}-\text{CH}_3 + \text{A}^-
$$

### Step 2: Nucleophilic Attack by Water

A water molecule uses a lone pair on oxygen to attack the electrophilic carbocation, forming a protonated alcohol (oxonium ion).

$$
\text{R}-\stackrel{+}{\text{C}}\text{H}-\text{CH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{R}-\text{CH}(\stackrel{+}{\text{O}}\text{H}_2)-\text{CH}_3
$$

### Step 3: Deprotonation

The conjugate base $\text{A}^-$ (or another water molecule) removes a proton from the oxonium ion, regenerating the acid catalyst $\text{HA}$ and yielding the neutral alcohol.

$$
\text{R}-\text{CH}(\stackrel{+}{\text{O}}\text{H}_2)-\text{CH}_3 + \text{A}^- \rightleftharpoons \text{R}-\text{CH}(\text{OH})-\text{CH}_3 + \text{HA}
$$

### Carbocation Rearrangement and Synthetic Limitation

Acid-catalyzed hydration has **limited synthetic utility** because a free carbocation is formed as an intermediate. If a less stable carbocation (such as $2^\circ$) can rearrange via a $1,2$-hydride or $1,2$-alkyl shift into a more stable carbocation (such as $3^\circ$), **rearrangement takes place**, resulting in a **mixture of isomeric alcohols**.

For instance, when **3-methylbut-1-ene** undergoes acid-catalyzed hydration, initial protonation gives a $2^\circ$ carbocation. A rapid $1,2$-hydride shift converts it into a more stable $3^\circ$ carbocation, which water attacks to give **2-methylbutan-2-ol** as the major rearranged product alongside the unrearranged alcohol:

$$
\text{CH}_3-\text{CH}(\text{CH}_3)-\text{CH}=\text{CH}_2 \xrightarrow{\text{H}^+} \text{CH}_3-\text{CH}(\text{CH}_3)-\stackrel{+}{\text{C}}\text{H}-\text{CH}_3 \xrightarrow{1,2\text{-H shift}} \text{CH}_3-\stackrel{+}{\text{C}}(\text{CH}_3)-\text{CH}_2-\text{CH}_3 \xrightarrow{\text{H}_2\text{O}, -\text{H}^+} \text{CH}_3-\text{C}(\text{OH})(\text{CH}_3)-\text{CH}_2-\text{CH}_3
$$

---

## Method 2: Oxymercuration–Demercuration of Alkenes

How do we get the Markovnikov alcohol **without** any carbocation rearrangement? We use **oxymercuration–demercuration**. Instead of forming a free carbocation, the alkene forms a bridged **cyclic mercurinium ion** with mercuric acetate, $\text{Hg(OAc)}_2$. Because the positive charge is shared in a three-membered ring, no free carbonium ion forms and **no rearrangement takes place**.

The overall two-step transformation converts propene cleanly into propan-2-ol:

$$
\text{CH}_3-\text{CH}=\text{CH}_2 \xrightarrow{\text{(i) Hg(OAc)}_2, \text{H}_2\text{O}} \xrightarrow{\text{(ii) NaBH}_4, \text{OH}^-} \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3
$$

### Mechanism of Oxymercuration–Demercuration

The process occurs in two distinct laboratory stages: **mercuration** using $\text{Hg(OAc)}_2$ and $\text{H}_2\text{O}$, followed by **demercuration** using $\text{NaBH}_4 / \text{OH}^-$.

![Mechanism of oxymercuration-demercuration showing cyclic mercurinium ion formation, water attack, and NaBH4 reduction](assets/oxymercuration-demercuration.webp)
*Figure: Oxymercuration-demercuration mechanism proceeding through a cyclic mercurinium ion without rearrangement.*

### Step 1: Mercuration (Cyclic Mercurinium Ion Formation)

The alkene reacts with mercuric acetate, $\text{Hg(OAc)}_2$ (where $\text{OAc} = -\text{O}-\text{CO}-\text{CH}_3$). One acetate ion ($\text{CH}_3\text{COO}^-$) departs, and mercury forms a bridged three-membered **cyclic mercurinium ion** across the double bond.

$$
\text{R}-\text{CH}=\text{CH}_2 + \text{Hg(OAc)}_2 \longrightarrow \text{Cyclic Mercurinium Ion} + \text{CH}_3\text{COO}^-
$$

### Step 2: Nucleophilic Ring Opening by Water

Water attacks the **more substituted carbon** of the cyclic mercurinium ion (the carbon that can better stabilize partial positive charge in the transition state). Deprotonation ($-\text{H}^+$) by the acetate ion yields a $\beta$-hydroxyorganomercury intermediate and acetic acid ($\text{CH}_3\text{COOH}$).

$$
\text{Cyclic Mercurinium Ion} + \text{H}_2\text{O} \xrightarrow{-\text{H}^+} \text{R}-\text{CH}(\text{OH})-\text{CH}_2-\text{HgOAc} + \text{CH}_3\text{COOH}
$$

### Step 3: Demercuration with Sodium Borohydride

In the second stage, $\text{NaBH}_4 / \text{OH}^-$ reduces the $\text{C}-\text{Hg}$ bond, replacing $-\text{HgOAc}$ with $-\text{H}$ and liberating elemental mercury ($\text{Hg}$) and acetate.

$$
\text{R}-\text{CH}(\text{OH})-\text{CH}_2-\text{HgOAc} \xrightarrow{\text{NaBH}_4 / \text{OH}^-} \text{R}-\text{CH}(\text{OH})-\text{CH}_3 + \text{Hg} + \text{CH}_3\text{COO}^-
$$

### Substituent Cases for $1^\circ$, $2^\circ$, and $3^\circ$ Alcohols

Consider a terminal alkene of the form $(a)(b)\text{C}=\text{CH}_2$, where $a$ and $b$ are the two substituents on the more substituted carbon (which receives the $-\text{OH}$ group). Depending on $a$ and $b$, oxymercuration–demercuration yields different classes of alcohols:

| Substituent $a$ | Substituent $b$ | Alkene Example | Alcohol Class |
| :--- | :--- | :--- | :--- |
| $\text{H}$ | $\text{H}$ | Ethene ($\text{CH}_2=\text{CH}_2$) | $1^\circ$ alcohol |
| $\text{R}$ | $\text{H}$ | Propene ($\text{CH}_3-\text{CH}=\text{CH}_2$) | $2^\circ$ alcohol |
| $\text{R}$ | $\text{R}$ | $2$-Methylpropene ($(\text{CH}_3)_2\text{C}=\text{CH}_2$) | $3^\circ$ alcohol |

---

## Method 3: Hydroboration–Oxidation of Alkenes

What if you want the $-\text{OH}$ group on the **less substituted** carbon instead? For example, how do you turn propene into propan-1-ol rather than propan-2-ol? You use **hydroboration–oxidation**, which achieves **Anti-Markovnikov** addition of water without any carbocation rearrangement.

$$
\text{CH}_3-\text{CH}=\text{CH}_2 \xrightarrow{\text{(i) B}_2\text{H}_6 / \text{THF}} \xrightarrow{\text{(ii) H}_2\text{O}_2 / \text{OH}^-} \text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}
$$

### Mechanism of Hydroboration–Oxidation

This reaction also runs in two stages: first **cis cyclic addition** of borane across the double bond to form a **trialkyl borane**, followed by **oxidation** with hydrogen peroxide in base ($\text{H}_2\text{O}_2 / \text{OH}^-$).

![Mechanism of hydroboration-oxidation showing syn addition of BH3 and oxidation with H2O2/OH-](assets/hydroboration-oxidation.webp)
*Figure: Hydroboration-oxidation mechanism showing cis cyclic addition of borane followed by peroxide oxidation to the Anti-Markovnikov alcohol.*

### Step 1: Generation of Borane ($\text{BH}_3$)

Diborane ($\text{B}_2\text{H}_6$) in tetrahydrofuran ($\text{THF}$) dissociates into monomeric borane ($\text{BH}_3$):

$$
\text{B}_2\text{H}_6 \longrightarrow \text{BH}_3 + \text{BH}_3
$$

### Step 2: Cis Cyclic Addition to Form Trialkyl Borane

In a single concerted **cis cyclic addition**, the $\text{B}-\text{H}$ bond adds across the $\text{C}=\text{C}$ double bond. Boron attaches to the **less substituted** (less sterically hindered) carbon, while hydrogen attaches to the **more substituted** carbon, both on the same face (cis/syn addition). Because $\text{BH}_3$ has three $\text{B}-\text{H}$ bonds, it reacts with three molecules of alkene in total to form a **trialkyl borane**:

$$
3\,\text{R}-\text{CH}=\text{CH}_2 + \text{BH}_3 \xrightarrow{\text{THF}} (\text{R}-\text{CH}_2-\text{CH}_2)_3\text{B}
$$

### Step 3: Oxidation with $\text{H}_2\text{O}_2 / \text{OH}^-$

Hydrogen peroxide in aqueous base oxidizes the trialkyl borane, replacing each $\text{C}-\text{B}$ bond with a $\text{C}-\text{OH}$ bond (with retention of configuration) and producing **boric acid ($\text{H}_3\text{BO}_3$)** as the inorganic byproduct:

$$
(\text{R}-\text{CH}_2-\text{CH}_2)_3\text{B} \xrightarrow{\text{H}_2\text{O}_2 / \text{OH}^-} 3\,\text{R}-\text{CH}_2-\text{CH}_2-\text{OH} + \text{H}_3\text{BO}_3
$$

---

## Worked Examples

### Example 1: Predicting the Major Product of Ethene Hydration

**Idea / Strategy:** Ethene is a symmetrical alkene, so both carbons are identical and no rearrangement is possible. Acid-catalyzed hydration directly gives ethanol.

1. Write the starting alkene and reagents: $\text{H}_2\text{C}=\text{CH}_2$ with $\text{H}_2\text{O}$ and catalytic $\text{H}^+$.
2. Protonation of either carbon produces the ethyl carbocation, $\text{CH}_3-\stackrel{+}{\text{C}}\text{H}_2$.
3. Water attacks the carbocation to give $\text{CH}_3-\text{CH}_2-\stackrel{+}{\text{O}}\text{H}_2$, and deprotonation yields ethanol.

$$
\text{H}_2\text{C}=\text{CH}_2 + \text{H}_2\text{O} \stackrel{\text{H}^+}{\rightleftharpoons} \text{CH}_3-\text{CH}_2-\text{OH}
$$

---

### Example 2: Acid-Catalyzed Hydration vs. Oxymercuration–Demercuration of 3-Methylbut-1-ene

**Idea / Strategy:** Compare what happens to **3-methylbut-1-ene** ($\text{CH}_3-\text{CH}(\text{CH}_3)-\text{CH}=\text{CH}_2$) under acid-catalyzed hydration versus oxymercuration–demercuration. Look for whether a $2^\circ$ carbocation can rearrange to a $3^\circ$ carbocation.

1. **Acid-catalyzed hydration ($\text{H}_2\text{O}/\text{H}^+$):**
   - Protonation at $\text{C}1$ gives the $2^\circ$ carbocation $\text{CH}_3-\text{CH}(\text{CH}_3)-\stackrel{+}{\text{C}}\text{H}-\text{CH}_3$.
   - A $1,2$-hydride shift from $\text{C}3$ to $\text{C}2$ forms the much more stable $3^\circ$ carbocation $\text{CH}_3-\stackrel{+}{\text{C}}(\text{CH}_3)-\text{CH}_2-\text{CH}_3$.
   - Water attacks and deprotonates to give **2-methylbutan-2-ol** as the major rearranged product (mixed with unrearranged 3-methylbutan-2-ol).
2. **Oxymercuration–demercuration ($\text{(i) Hg(OAc)}_2, \text{H}_2\text{O}; \text{ (ii) NaBH}_4, \text{OH}^-$):**
   - The cyclic mercurinium ion forms across $\text{C}1=\text{C}2$ with **no free carbocation** and **no rearrangement**.
   - Water attacks $\text{C}2$ (the more substituted alkene carbon), and $\text{NaBH}_4/\text{OH}^-$ removes mercury to give **3-methylbutan-2-ol** cleanly.

---

### Example 3: Synthesizing Propan-1-ol vs. Propan-2-ol from Propene

**Idea / Strategy:** Both syntheses start from propene ($\text{CH}_3-\text{CH}=\text{CH}_2$). Choose the reagent set based on whether $-\text{OH}$ must land on $\text{C}2$ (Markovnikov) or $\text{C}1$ (Anti-Markovnikov).

1. **Target: Propan-2-ol (Markovnikov product):**
   - Use oxymercuration–demercuration: (i) $\text{Hg(OAc)}_2, \text{H}_2\text{O}$, (ii) $\text{NaBH}_4, \text{OH}^-$.
   - $-\text{OH}$ attaches to $\text{C}2$ and $-\text{H}$ attaches to $\text{C}1$, giving $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$.
2. **Target: Propan-1-ol (Anti-Markovnikov product):**
   - Use hydroboration–oxidation: (i) $\text{B}_2\text{H}_6 / \text{THF}$, (ii) $\text{H}_2\text{O}_2 / \text{OH}^-$.
   - Boron attaches to $\text{C}1$ via cis cyclic addition to form tripropyl borane, $(\text{CH}_3\text{CH}_2\text{CH}_2)_3\text{B}$.
   - Oxidation with $\text{H}_2\text{O}_2 / \text{OH}^-$ yields $3$ moles of $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$ plus $\text{H}_3\text{BO}_3$.

---

## Quick Formula Summary

| Method / Quantity | Reaction / Formula | Meaning / Conditions |
| :--- | :--- | :--- |
| Acid-catalyzed hydration | $\text{Alkene} + \text{H}_2\text{O} \stackrel{\text{H}^+}{\rightleftharpoons} \text{Alcohol}$ | Reversible electrophilic addition; Markovnikov; carbocation intermediate (rearrangement possible) |
| Oxymercuration–demercuration | $\text{Alkene} \xrightarrow{\text{(i) Hg(OAc)}_2, \text{H}_2\text{O}} \xrightarrow{\text{(ii) NaBH}_4, \text{OH}^-} \text{Alcohol}$ | Markovnikov addition via cyclic mercurinium ion; no carbocation, no rearrangement |
| Hydroboration–oxidation | $3\,\text{Alkene} \xrightarrow{\text{(i) B}_2\text{H}_6/\text{THF}} \text{R}_3\text{B} \xrightarrow{\text{(ii) H}_2\text{O}_2/\text{OH}^-} 3\,\text{ROH} + \text{H}_3\text{BO}_3$ | Anti-Markovnikov addition via cis cyclic addition; no rearrangement |
| Borane dissociation | $\text{B}_2\text{H}_6 \longrightarrow 2\,\text{BH}_3$ | Active electrophile in THF for hydroboration |

---

## Common Mistakes and JEE Traps

1. **Wrong vs. Right   Assuming All Markovnikov Hydrations Rearrange:**
   - **Wrong:** Predicting 2-methylbutan-2-ol from 3-methylbut-1-ene when the reagent is $\text{Hg(OAc)}_2, \text{H}_2\text{O}$ followed by $\text{NaBH}_4/\text{OH}^-$.
   - **Right:** Oxymercuration–demercuration proceeds through a cyclic mercurinium ion with **no carbocation intermediate**, so no $1,2$-shift occurs; the product is unrearranged 3-methylbutan-2-ol.

2. **Wrong vs. Right   Mixing Up Regioselectivity of Hydroboration–Oxidation:**
   - **Wrong:** Placing $-\text{OH}$ on the more substituted carbon when using $\text{B}_2\text{H}_6/\text{THF}$ and $\text{H}_2\text{O}_2/\text{OH}^-$.
   - **Right:** Hydroboration–oxidation follows the **Anti-Markovnikov** rule, placing $-\text{OH}$ on the less substituted alkene carbon (e.g., propene gives propan-1-ol).

3. **Wrong vs. Right   Forgetting the Byproduct or Stoichiometry of Hydroboration–Oxidation:**
   - **Wrong:** Ignoring $\text{H}_3\text{BO}_3$ or assuming $1$ mole of $\text{BH}_3$ only reacts with $1$ mole of alkene.
   - **Right:** Each $\text{BH}_3$ reacts with $3$ moles of alkene to form a trialkyl borane ($\text{R}_3\text{B}$), which oxidizes with $\text{H}_2\text{O}_2/\text{OH}^-$ to $3$ moles of alcohol and $1$ mole of $\text{H}_3\text{BO}_3$.

---

## Quick Check (Try It Yourself)

1. What is the major alcohol formed when **3-methylbut-1-ene** is treated with (a) dilute $\text{H}_2\text{SO}_4 / \text{H}_2\text{O}$, and (b) (i) $\text{Hg(OAc)}_2, \text{H}_2\text{O}$ followed by (ii) $\text{NaBH}_4, \text{OH}^-$?

<details>
<summary>Show Answer & Explanation</summary>

- **(a) With dilute $\text{H}_2\text{SO}_4 / \text{H}_2\text{O}$:** **2-methylbutan-2-ol** is the major product. Protonation gives a $2^\circ$ carbocation, which undergoes a $1,2$-hydride shift to a more stable $3^\circ$ carbocation before water attacks.
- **(b) With oxymercuration–demercuration:** **3-methylbutan-2-ol** is formed cleanly because the reaction proceeds via a cyclic mercurinium ion with no carbocation rearrangement.

</details>

2. Identify the inorganic byproduct formed during the oxidation step of hydroboration–oxidation with $\text{H}_2\text{O}_2 / \text{OH}^-$.

<details>
<summary>Show Answer & Explanation</summary>

The inorganic byproduct is **boric acid, $\text{H}_3\text{BO}_3$**, formed alongside $3$ moles of alcohol when the trialkyl borane is oxidized by $\text{H}_2\text{O}_2 / \text{OH}^-$.

</details>

3. Which alkene substituent pattern $(a)(b)\text{C}=\text{CH}_2$ yields a **$3^\circ$ alcohol** upon oxymercuration–demercuration?

<details>
<summary>Show Answer & Explanation</summary>

When **$a = \text{R}$ and $b = \text{R}$** (both substituents on the more substituted alkene carbon are alkyl groups), $-\text{OH}$ adds to that carbon and $-\text{H}$ adds to $\text{CH}_2$, yielding a **$3^\circ$ alcohol**.

</details>

