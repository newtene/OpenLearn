## Introduction

Haloalkanes are the Swiss Army knives of organic synthesis. By choosing the right reagent and reaction conditions, you can steer the exact same haloalkane toward completely different products: stripping away atoms to build double or triple bonds, swapping the halogen for a hydroxyl group to make alcohols or carbonyls, or stitching two carbon chains together into a longer alkane.

Think of a haloalkane like a LEGO brick with a removable clip (the halogen atom, $\text{X}$). Depending on the tool you use, you can either snap the clip off along with a neighboring hydrogen to lock two bricks into a rigid double bond (elimination), trade the clip for an $-\text{OH}$ piece (hydrolysis), or use a metal bridge to weld two separate bricks together (coupling).

**Prerequisites:** Before diving in, you should be comfortable with:
- Classifying haloalkanes as **monohalides** ($\text{R}-\text{X}$), **vicinal dihalides** (two halogens on adjacent carbons, $-\text{CHX}-\text{CHX}-$), and **geminal dihalides** (two halogens on the same carbon, $-\text{CHX}_2$).
- Recognizing the polarity of the $\text{C}-\text{X}$ bond ($\text{C}^{\delta+}-\text{X}^{\delta-}$) and the inductive effect ($-\text{I}$ effect) of halogens.

---

## Dehydrohalogenation: Elimination with Alcoholic $\text{KOH}$ and $\text{NaNH}_2$

When a haloalkane is treated with a strong base in a non-aqueous (alcoholic) medium, it loses a hydrogen atom ($\text{H}$) and a halogen atom ($\text{X}$) from adjacent carbons. Because both hydrogen and halogen are removed, this process is called **dehydrohalogenation** ($\beta$-elimination).

### Monohalides to Alkenes

Treating an alkyl monohalide with **alcoholic potassium hydroxide**, $\text{KOH(alc.)}$, removes one molecule of $\text{HX}$ and forms a carbon–carbon double bond (an alkene).

![E2 elimination reaction mechanism showing concerted dehydrohalogenation of an alkyl halide to an alkene](assets/e2-elimination-reaction.webp)
*Figure: Concerted E2 dehydrohalogenation of an alkyl bromide with a base to form an alkene via a single transition state.*

$$
\text{R}-\text{CH}_2-\text{CH}_2\text{X} + \text{KOH(alc.)} \xrightarrow{\Delta} \text{R}-\text{CH}=\text{CH}_2 + \text{KX} + \text{H}_2\text{O}
$$

Here, the hydroxide ion dissolved in alcohol acts as a strong base rather than a nucleophile, abstracting a proton from the $\beta$-carbon while the halogen leaves from the $\alpha$-carbon.

### Dihalides to Alkynes

Both **vicinal dihalides** and **geminal dihalides** contain two halogen atoms, so they can undergo **two** successive dehydrohalogenation steps to form a carbon–carbon triple bond (an alkyne).

First, $\text{KOH(alc.)}$ removes one equivalent of $\text{HX}$ to give a vinyl halide ($\text{CH}_2=\text{CHX}$). Because a halogen attached directly to an $sp^2$ carbon is harder to remove, a stronger base **sodamide** ($\text{NaNH}_2$) is used in the second step to eliminate the second $\text{HX}$ molecule.

For a **vicinal dihalide** such as 1,2-dihaloethane:

$$
\text{CH}_2\text{X}-\text{CH}_2\text{X} \xrightarrow{\text{(i) alc. KOH}} \text{CH}_2=\text{CHX} \xrightarrow{\text{(ii) NaNH}_2} \text{CH}\equiv\text{CH}
$$

For a **geminal dihalide** such as 1,1-dihaloethane:

$$
\text{CH}_3-\text{CHX}_2 \xrightarrow{\text{(i) alc. KOH}} \text{CH}_2=\text{CHX} \xrightarrow{\text{(ii) NaNH}_2} \text{CH}\equiv\text{CH}
$$

```mermaid
flowchart LR
    A["Vicinal or Geminal Dihalide"] -->|"1. alc. KOH (-HX)"| B["Vinyl Halide (CH2=CHX)"]
    B -->|"2. NaNH2 (-HX)"| C["Alkyne (CH≡CH)"]
```

---

## Hydrolysis with Aqueous $\text{KOH}$: Distinguishing Geminal and Vicinal Dihalides

Switch the solvent from alcohol to water using **aqueous potassium hydroxide**, $\text{KOH(aq.)}$ and the reaction changes completely from elimination to **nucleophilic substitution (hydrolysis)**. Remarkably, this reaction serves as a classic **chemical distinction test** between geminal and vicinal dihalides because they yield entirely different functional groups.

### Vicinal Dihalides Yield Glycols

In a vicinal dihalide, the two halogen atoms sit on adjacent carbons. Aqueous $\text{KOH}$ replaces each halogen with an $-\text{OH}$ group, producing a stable **glycol** (a 1,2-diol).

For **1,2-dichloroethane**:

$$
\text{CH}_2\text{Cl}-\text{CH}_2\text{Cl} + 2\text{KOH(aq.)} \longrightarrow \text{CH}_2\text{OH}-\text{CH}_2\text{OH} + 2\text{KCl}
$$

The product is **1,2-ethanediol** (ethylene glycol).

For **1,2-dihalopropane**:

$$
\text{CH}_3-\text{CHX}-\text{CH}_2\text{X} + 2\text{KOH(aq.)} \longrightarrow \text{CH}_3-\text{CH(OH)}-\text{CH}_2\text{OH} + 2\text{KX}
$$

The product is **propane-1,2-diol**.

### Geminal Dihalides Yield Aldehydes or Ketones

In a geminal dihalide, both halogens sit on the **same** carbon. Replacing both halogens with $-\text{OH}$ groups creates an unstable geminal diol, which immediately loses a molecule of water ($\text{H}_2\text{O}$) to form a carbonyl compound.

- If the two halogens are on a **terminal carbon** ($-\text{CHX}_2$), hydrolysis gives an **aldehyde**:

$$
\text{R}-\text{CHX}_2 \xrightarrow{\text{KOH(aq.)}} \text{R}-\text{CHO}
$$

- If the two halogens are on an **internal carbon** ($-\text{CX}_2-$), hydrolysis gives a **ketone** (for example, 2,2-dihalopropane yields acetone):

$$
\text{CH}_3-\text{CX}_2-\text{CH}_3 \xrightarrow{\text{KOH(aq.)}} \text{CH}_3-\text{CO}-\text{CH}_3
$$

| Dihalide Type | Structure | Product with $\text{KOH(aq.)}$ | Example |
| :--- | :--- | :--- | :--- |
| Vicinal dihalide | $-\text{CHX}-\text{CHX}-$ | Glycol (1,2-diol) | 1,2-Dichloroethane $\rightarrow$ 1,2-ethanediol |
| Terminal gem-dihalide | $-\text{CHX}_2$ | Aldehyde ($-\text{CHO}$) | $\text{R}-\text{CHX}_2 \rightarrow \text{R}-\text{CHO}$ |
| Internal gem-dihalide | $-\text{CX}_2-$ | Ketone ($-\text{CO}-$) | $\text{CH}_3\text{CX}_2\text{CH}_3 \rightarrow \text{CH}_3\text{COCH}_3$ |

### Why Geminal Dihalides Are Less Reactive

Although both geminal and vicinal dihalides undergo hydrolysis, **geminal dihalides are less reactive than vicinal dihalides or monohalides**. 

Why? When two halogen atoms are attached to the **same** carbon atom, one halogen atom exerts a strong electron-withdrawing inductive effect (**$-\text{I}$ effect**). This strong $-\text{I}$ pull makes the other halogen atom much harder to displace during substitution.

$$
\text{Reactivity toward nucleophilic substitution: Monohalides / Vicinal dihalides} > \text{Geminal dihalides}
$$

---

## Metal Coupling: Wurtz and Frankland Reactions

Instead of replacing a halogen with $-\text{OH}$ or removing $\text{HX}$, you can use reactive metals to strip away the halogen and **join two alkyl groups together**, forming a new carbon–carbon bond.

### The Wurtz Reaction

When alkyl halides are heated with **sodium metal ($\text{Na}$)** in **dry ether**, two alkyl groups couple to form a higher alkane, alongside sodium halide ($\text{NaX}$).

![Wurtz reaction coupling two methyl halides with sodium to form ethane](content/jee/chemistry/hydrocarbons/assets/wurtz-ethane.webp)
*Figure: Wurtz coupling of two alkyl halide molecules using sodium metal to form a higher alkane and sodium halide.*

If you couple two **different** alkyl halides, $\text{R}_1-\text{X}$ and $\text{R}_2-\text{X}$, sodium can pair $\text{R}_1$ with $\text{R}_2$, $\text{R}_1$ with $\text{R}_1$, and $\text{R}_2$ with $\text{R}_2$. As a result, you obtain a **mixture of three alkanes**:

$$
\text{R}_1-\text{X} + 2\text{Na} + \text{X}-\text{R}_2 \xrightarrow{\text{Ether, }\Delta} \text{R}_1-\text{R}_2 + \text{R}_1-\text{R}_1 + \text{R}_2-\text{R}_2 + 2\text{NaX}
$$

Because separating three alkanes with similar boiling points is difficult, the Wurtz reaction is cleanest when synthesizing **symmetrical alkanes** from a single alkyl halide ($\text{R}_1 = \text{R}_2$).

### Frankland's Reaction

If **zinc ($\text{Zn}$)** is used in place of sodium ($\text{Na}$) under similar coupling conditions, the reaction is called **Frankland's reaction**.

$$
2\text{R}-\text{X} + \text{Zn} \xrightarrow{\text{Ether, }\Delta} \text{R}-\text{R} + \text{ZnX}_2
$$

---

## Nucleophilic Aromatic Substitution in Chlorobenzene Derivatives

Normally, aryl halides like chlorobenzene are very reluctant to undergo hydrolysis (nucleophilic substitution) under mild conditions. However, placing electron-withdrawing, meta-directing groups such as nitro groups ($-\text{NO}_2$) on the benzene ring activates the ring toward nucleophilic attack. The **more** meta-directing $-\text{NO}_2$ groups present on the ring, the **easier** nucleophilic aromatic substitution (hydrolysis) becomes.

![Nucleophilic aromatic substitution mechanism showing addition-elimination on a halogen-substituted benzene ring](assets/snar-mechanism.webp)
*Figure: Nucleophilic aromatic substitution (SNAr) pathway on an activated aryl halide ring.*

---

## Worked Examples

### Example 1: Hydrolysis of Chlorobenzene Derivatives

Which of the following chlorobenzene derivatives undergoes hydrolysis most easily?

- (A) Chlorobenzene (no $-\text{NO}_2$ groups)
- (B) $p$-Nitrochlorobenzene (one $-\text{NO}_2$ group)
- (C) 2,4-Dinitrochlorobenzene (two $-\text{NO}_2$ groups)
- (D) 2,4,6-Trinitrochlorobenzene (three $-\text{NO}_2$ groups)

**Idea / Strategy:** Check the number of meta-directing, electron-withdrawing $-\text{NO}_2$ groups attached to the benzene ring. More $-\text{NO}_2$ groups increase the rate of nucleophilic aromatic substitution.

**Step 1:** Count the $-\text{NO}_2$ groups in each compound:
- (A) has $0$ $-\text{NO}_2$ groups.
- (B) has $1$ $-\text{NO}_2$ group.
- (C) has $2$ $-\text{NO}_2$ groups.
- (D) has $3$ $-\text{NO}_2$ groups.

**Step 2:** Since having more meta-directing $-\text{NO}_2$ groups facilitates nucleophilic substitution, compound **(D)** reacts the fastest.

**Answer:** **(D)**

---

### Example 2: Distinguishing 1,2-Dichloropropane and 1,1-Dichloropropane

How can you distinguish between **1,2-dichloropropane** and **1,1-dichloropropane** using aqueous $\text{KOH}$?

**Idea / Strategy:** Identify which isomer is vicinal and which is geminal, then write the hydrolysis product for each with $\text{KOH(aq.)}$.

**Step 1:** Classify the two isomers:
- $\text{CH}_3-\text{CHCl}-\text{CH}_2\text{Cl}$ (1,2-dichloropropane) has halogens on adjacent carbons $\rightarrow$ **vicinal dihalide**.
- $\text{CH}_3-\text{CH}_2-\text{CHCl}_2$ (1,1-dichloropropane) has both halogens on the same terminal carbon $\rightarrow$ **terminal geminal dihalide**.

**Step 2:** Predict the products with $\text{KOH(aq.)}$:
- 1,2-Dichloropropane yields a glycol (**propane-1,2-diol**):

$$
\text{CH}_3-\text{CHCl}-\text{CH}_2\text{Cl} + 2\text{KOH(aq.)} \longrightarrow \text{CH}_3-\text{CH(OH)}-\text{CH}_2\text{OH} + 2\text{KCl}
$$

- 1,1-Dichloropropane yields an **aldehyde** (propanal):

$$
\text{CH}_3-\text{CH}_2-\text{CHCl}_2 + 2\text{KOH(aq.)} \longrightarrow \text{CH}_3-\text{CH}_2-\text{CHO} + 2\text{KCl} + \text{H}_2\text{O}
$$

**Answer:** Aqueous $\text{KOH}$ converts 1,2-dichloropropane into **propane-1,2-diol** (a glycol) and 1,1-dichloropropane into **propanal** (an aldehyde).

---

### Example 3: Cross-Coupling in the Wurtz Reaction

Predict all organic products formed when a mixture of **methyl bromide ($\text{CH}_3\text{Br}$)** and **ethyl bromide ($\text{C}_2\text{H}_5\text{Br}$)** is heated with $\text{Na}$ in dry ether.

**Idea / Strategy:** Apply the Wurtz coupling equation $\text{R}_1-\text{X} + 2\text{Na} + \text{X}-\text{R}_2 \rightarrow \text{R}_1-\text{R}_2 + \text{R}_1-\text{R}_1 + \text{R}_2-\text{R}_2 + 2\text{NaX}$ with $\text{R}_1 = \text{CH}_3-$ and $\text{R}_2 = \text{C}_2\text{H}_5-$.

**Step 1:** Identify the cross-coupled alkane ($\text{R}_1-\text{R}_2$):

$$
\text{CH}_3-\text{C}_2\text{H}_5 \quad (\text{propane})
$$

**Step 2:** Identify the two self-coupled alkanes ($\text{R}_1-\text{R}_1$ and $\text{R}_2-\text{R}_2$):

$$
\text{CH}_3-\text{CH}_3 \quad (\text{ethane}) \quad \text{and} \quad \text{C}_2\text{H}_5-\text{C}_2\text{H}_5 \quad (\text{butane})
$$

**Answer:** A mixture of **ethane**, **propane**, and **butane** is formed (alongside $\text{NaBr}$).

---

### Example 4: Two-Step Dehydrohalogenation of a Vicinal Dihalide

Show how **1,2-dichloroethane** ($\text{CH}_2\text{Cl}-\text{CH}_2\text{Cl}$) is converted into **ethyne** ($\text{CH}\equiv\text{CH}$).

**Idea / Strategy:** Removing two molecules of $\text{HCl}$ requires $\text{KOH(alc.)}$ for the first elimination and the stronger base $\text{NaNH}_2$ for the second elimination.

**Step 1:** First elimination with $\text{KOH(alc.)}$ gives vinyl chloride:

$$
\text{CH}_2\text{Cl}-\text{CH}_2\text{Cl} \xrightarrow{\text{alc. KOH}} \text{CH}_2=\text{CHCl} + \text{HCl}
$$

**Step 2:** Second elimination with $\text{NaNH}_2$ removes the remaining $\text{HCl}$ to give ethyne:

$$
\text{CH}_2=\text{CHCl} \xrightarrow{\text{NaNH}_2} \text{CH}\equiv\text{CH} + \text{NH}_3 + \text{NaCl}
$$

**Answer:** Treating 1,2-dichloroethane sequentially with **(i) $\text{alc. KOH}$** and **(ii) $\text{NaNH}_2$** yields **ethyne**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Dehydrohalogenation (monohalide) | $\text{RCH}_2\text{CH}_2\text{X} + \text{KOH(alc.)} \rightarrow \text{RCH}=\text{CH}_2 + \text{KX} + \text{H}_2\text{O}$ | Elimination of $1\text{ HX}$ to form an alkene |
| Dehydrohalogenation (dihalide) | $\text{CH}_2\text{XCH}_2\text{X} \text{ or } \text{CH}_3\text{CHX}_2 \xrightarrow{\text{(i) alc. KOH, (ii) NaNH}_2} \text{CH}\equiv\text{CH}$ | Elimination of $2\text{ HX}$ to form an alkyne |
| Vicinal dihalide hydrolysis | $\text{R}-\text{CHX}-\text{CH}_2\text{X} + 2\text{KOH(aq.)} \rightarrow \text{R}-\text{CH(OH)}-\text{CH}_2\text{OH} + 2\text{KX}$ | Forms a stable glycol (1,2-diol) |
| Geminal dihalide hydrolysis | $\text{R}-\text{CHX}_2 \xrightarrow{\text{KOH(aq.)}} \text{R}-\text{CHO}$; $\text{R}_2\text{CX}_2 \xrightarrow{\text{KOH(aq.)}} \text{R}_2\text{CO}$ | Forms an aldehyde or ketone |
| Wurtz reaction | $\text{R}_1\text{X} + 2\text{Na} + \text{XR}_2 \xrightarrow{\text{Ether, }\Delta} \text{R}_1\text{R}_2 + \text{R}_1\text{R}_1 + \text{R}_2\text{R}_2 + 2\text{NaX}$ | Metal coupling of alkyl halides using $\text{Na}$ |
| Frankland's reaction | $2\text{R}-\text{X} + \text{Zn} \xrightarrow{\text{Ether, }\Delta} \text{R}-\text{R} + \text{ZnX}_2$ | Metal coupling using $\text{Zn}$ instead of $\text{Na}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing alcoholic $\text{KOH}$ with aqueous $\text{KOH}$**
   - *Wrong:* Assuming $\text{KOH(aq.)}$ gives an alkene by elimination.
   - *Right:* **$\text{KOH(alc.)}$** promotes **dehydrohalogenation (elimination)** to alkenes/alkynes, whereas **$\text{KOH(aq.)}$** promotes **hydrolysis (substitution)** to alcohols/glycols/carbonyls.

2. **Thinking gem-dihalides are more reactive than monohalides**
   - *Wrong:* Assuming two halogens on the same carbon double the reactivity.
   - *Right:* **Gem-dihalides are less reactive** than vicinal dihalides or monohalides because the strong $-\text{I}$ effect of one halogen makes the second halogen harder to replace.

3. **Predicting only one alkane in an unsymmetrical Wurtz reaction**
   - *Wrong:* Writing $\text{R}_1-\text{X} + \text{R}_2-\text{X} \xrightarrow{\text{Na, ether}} \text{R}_1-\text{R}_2$ only.
   - *Right:* Cross-coupling always produces a **mixture of three alkanes**: $\text{R}_1-\text{R}_2$, $\text{R}_1-\text{R}_1$, and $\text{R}_2-\text{R}_2$.

---

## Quick Check (Try It Yourself)

1. What is the organic product when **1,2-dichloroethane** is boiled with **aqueous $\text{KOH}$**?

<details>
<summary>Show Answer & Explanation</summary>

1,2-Dichloroethane is a vicinal dihalide, so hydrolysis with $\text{KOH(aq.)}$ replaces both chlorine atoms with $-\text{OH}$ groups to form **1,2-ethanediol** (glycol):

$$
\text{CH}_2\text{Cl}-\text{CH}_2\text{Cl} + 2\text{KOH(aq.)} \longrightarrow \text{CH}_2\text{OH}-\text{CH}_2\text{OH} + 2\text{KCl}
$$

</details>

2. Why are **geminal dihalides** less reactive toward nucleophilic substitution than vicinal dihalides or monohalides?

<details>
<summary>Show Answer & Explanation</summary>

In a geminal dihalide, both halogen atoms are attached to the same carbon atom. Due to the strong electron-withdrawing **$-\text{I}$ effect** of one halogen atom, the other halogen atom cannot be replaced easily.

</details>

3. How does **Frankland's reaction** differ from the **Wurtz reaction**?

<details>
<summary>Show Answer & Explanation</summary>

In the Wurtz reaction, alkyl halides are coupled using **sodium ($\text{Na}$)** in dry ether, whereas in **Frankland's reaction**, **zinc ($\text{Zn}$)** is used in place of sodium.

</details>

