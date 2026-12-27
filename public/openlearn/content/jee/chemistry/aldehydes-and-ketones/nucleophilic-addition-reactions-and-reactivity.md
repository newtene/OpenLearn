## Introduction

Every time you smell vanilla extract, use acetone as a solvent, or encounter the preservative formalin, you are interacting with **carbonyl compounds** organic molecules built around a carbon-oxygen double bond ($\text{C=O}$). Understanding how this single functional group reacts is the key to unlocking a vast portion of organic chemistry.

Think of the $\text{C=O}$ bond like a tug-of-war between two unequal partners. Oxygen is far more electronegative than carbon, so it pulls the shared $\pi$ electrons strongly toward itself. This leaves the carbonyl carbon electron-deficient (carrying a partial positive charge, $\delta^+$) and the oxygen electron-rich (carrying a partial negative charge, $\delta^-$). Because the carbon atom is exposed and positively polarized, it acts like an open target for electron-rich species called **nucleophiles** ($\text{Nu}^-$).

Before diving in, make sure you are comfortable with:
- **$sp^2$ hybridization** and planar trigonal geometry (bond angles of approximately $120^\circ$ around the carbonyl carbon)
- **Inductive effects** ($+I$ electron-donating groups and $-I$ electron-withdrawing groups)
- **Steric hindrance** (how bulky groups block incoming reagents)

---

## Polarity and Bond Energies of the Carbonyl Group

Because oxygen is much more electronegative than carbon, the mobile $\pi$ electrons in the $\text{C=O}$ bond are pulled strongly toward oxygen. We can represent this polarization as a resonance contribution:

$$
\text{C=O} \longrightarrow \overset{\oplus}{\text{C}}-\overset{\ominus}{\text{O}}
$$

When a reaction occurs, an electron-rich **nucleophile** ($\text{Nu}^-$) attacks the electron-deficient carbon atom, while an electron-deficient **electrophile** ($\text{E}^+$) attaches to the negatively charged oxygen atom. This two-part addition across the $\text{C=O}$ double bond is called a **Nucleophilic Addition Reaction (NAR)**.

To appreciate why carbonyls behave differently from alkenes ($\text{C=C}$), compare their bond energies. Notice that the $\text{C=O}$ double bond in carbonyl compounds is significantly stronger than the $\text{C=C}$ double bond in alkenes, even though their single-bond energies ($\text{C}-\text{O}$ vs. $\text{C}-\text{C}$) are very close.

| Bond Type | Carbonyl / C-O Bond Energy | Alkene / C-C Bond Energy | Key Takeaway |
| :--- | :--- | :--- | :--- |
| Single bond ($\sigma$) | $\text{C}-\text{O}$: $84.0\text{ kcal}$ | $\text{C}-\text{C}$: $83.1\text{ kcal}$ | Nearly equal single-bond strengths |
| Double bond ($\sigma + \pi$) | $\text{C=O}$: $178\text{ kcal}$ | $\text{C=C}$: $146\text{ kcal}$ | $\text{C=O}$ is much stronger than $\text{C=C}$ |

---

## Mechanism of Nucleophilic Addition Reaction (NAR)

Nucleophilic addition can proceed under either **basic** or **acidic** conditions. The catalyst changes *which* atom gets attacked first, though the final addition product is the same.

![Mechanism of nucleophilic addition to a carbonyl group forming a tetrahedral alkoxide intermediate](assets/nucleophilic-addition-carbonyl.webp)
*Figure: Nucleophilic attack on the planar carbonyl carbon pushes pi electrons onto oxygen to form a tetrahedral alkoxide intermediate.*

### Base-Catalysed NAR Mechanism

In a basic medium, a strong nucleophile ($\text{Nu}^-$) is already available. It directly attacks the $\delta^+$ carbonyl carbon in the first step, pushing the $\pi$ electrons onto oxygen to form a tetrahedral **alkoxide anion** intermediate. In the second step, this anion abstracts a proton from $\text{H}-\text{Nu}$ (or the solvent) to give the neutral addition product and regenerate $\text{Nu}^-$.

$$
\text{R}-\text{CH=O} + \text{Nu}^\ominus \longrightarrow \text{R}-\text{CH}(\text{O}^\ominus)-\text{Nu}
$$

$$
\text{R}-\text{CH}(\text{O}^\ominus)-\text{Nu} + \text{H}-\text{Nu} \longrightarrow \text{R}-\text{CH}(\text{OH})-\text{Nu} + \text{Nu}^\ominus
$$

### Acid-Catalysed NAR Mechanism

In an acidic medium, the nucleophile is often neutral and weaker, so the carbonyl group needs to be activated first. A proton ($\text{H}^+$) from the acid protonates the carbonyl oxygen, creating a positively charged oxonium intermediate that makes the carbonyl carbon far more electrophilic. The nucleophile ($\text{Nu}^-$) then attacks the carbon atom to yield the final addition product.

$$
\text{R}-\text{CH=O} + \text{H}^\oplus \rightleftharpoons \text{R}-\text{CH=}\overset{\oplus}{\text{O}}\text{H}
$$

$$
\text{R}-\text{CH=}\overset{\oplus}{\text{O}}\text{H} + \text{Nu}^\ominus \longrightarrow \text{R}-\text{CH}(\text{OH})-\text{Nu}
$$

### Example 1: Why Carbonyls Undergo Nucleophilic Addition Rather Than Electrophilic Addition

**Idea / Strategy:** Compare the stability (specifically, the octet completeness) of the two possible intermediates formed when an electrophile ($\text{E}^+$) attacks first versus when a nucleophile ($\text{Nu}^-$) attacks first.

1. **Pathway A   Electrophilic attack first ($\text{E}^+$ attacks oxygen):**
   If an electrophile $\text{E}^+$ attacks the negatively polarized oxygen atom first, the $\pi$ bond breaks toward oxygen and leaves a positive charge on carbon:

   

$$
\text{C=O} \xrightarrow{\text{E}^\oplus} \overset{\oplus}{\text{C}}-\text{O}-\text{E}
$$

   The resulting **carbocation intermediate** has only $6$ valence electrons around carbon (an **incomplete octet**), making it highly unstable. Therefore, this pathway does not proceed as a simple electrophilic addition.

2. **Pathway B   Nucleophilic attack first ($\text{Nu}^-$ attacks carbon):**
   If a nucleophile $\text{Nu}^-$ attacks the positively polarized carbon atom first, the $\pi$ electrons move completely onto oxygen:

   

$$
\text{C=O} \xrightarrow{\text{Nu}^\ominus} \text{Nu}-\text{C}-\overset{\ominus}{\text{O}} \xrightarrow{\text{E}^\oplus} \text{Nu}-\text{C}-\text{O}-\text{E}
$$

   In this **anion intermediate**, both carbon and oxygen have a **complete octet** ($8$ valence electrons), making the intermediate far more stable. Subsequent capture of $\text{E}^+$ completes the reaction.

**Conclusion:** Carbonyl compounds undergo Nucleophilic Addition Reactions (NAR) because nucleophilic attack at carbon produces a stable, complete-octet anion intermediate, whereas electrophilic attack at oxygen would create an unstable, incomplete-octet carbocation.

---

## Reactivity Trends in Aldehydes and Ketones

Not all aldehydes and ketones react at the same speed. Two main factors govern how fast a nucleophile can attack the carbonyl carbon: **electronic effects** (how positive the carbonyl carbon is) and **steric effects** (how crowded the carbonyl carbon is).

1. **Electronic Factor (Magnitude of Positive Charge):**
   Any group that withdraws electrons ($-I$ group) increases the partial positive charge ($\delta^+$) on the carbonyl carbon, making it more attractive to an incoming nucleophile. Conversely, any electron-donating alkyl group ($+I$ group) reduces the positive charge on the carbonyl carbon and lowers reactivity.

   

$$
\text{Reactivity of carbonyl group} \propto \text{Magnitude of positive charge} \propto -I\text{ group} \propto \frac{1}{+I\text{ group}}
$$

2. **Steric Factor (Steric Hindrance):**
   As the carbonyl carbon changes from $sp^2$ (trigonal planar, $120^\circ$) to $sp^3$ (tetrahedral, $109.5^\circ$) during nucleophilic attack, bulky groups attached to the carbonyl carbon crowd the transition state and block the nucleophile's approach.

   

$$
\text{Reactivity of carbonyl group} \propto \frac{1}{\text{Steric hindrance on carbonyl group}}
$$

### Example 2: Ranking Aldehydes and Ketones by Reactivity Towards NAR

**Idea / Strategy:** Check the number of $+I$ alkyl groups (and their steric bulk) versus $-I$ electron-withdrawing groups attached to the carbonyl carbon. More $-I$ groups and less steric crowding mean higher reactivity.

Arrange each set in **decreasing order** of reactivity towards NAR:

**(A)** $\text{(I) HCHO}$, $\text{(II) CH}_3\text{CHO}$, $\text{(III) CH}_3\text{COCH}_3$
- $\text{HCHO}$ has two $\text{H}$ atoms (no $+I$ effect, minimal steric hindrance).
- $\text{CH}_3\text{CHO}$ has one $+I$ methyl group.
- $\text{CH}_3\text{COCH}_3$ has two $+I$ methyl groups and greater steric hindrance.
- **Order:** $\text{I} > \text{II} > \text{III}$

**(B)** $\text{(I) ClCH}_2\text{CHO}$, $\text{(II) NO}_2\text{CH}_2\text{CHO}$, $\text{(III) CH}_3\text{CHO}$, $\text{(IV) CH}_3\text{CH}_2\text{CHO}$
- Both $-\text{NO}_2$ and $-\text{Cl}$ are $-I$ groups that increase $\delta^+$ on the carbonyl carbon, with $-\text{NO}_2$ exerting a stronger $-I$ effect than $-\text{Cl}$.
- $-\text{CH}_2\text{CH}_3$ has a stronger $+I$ effect (and more bulk) than $-\text{CH}_3$.
- **Order:** $\text{II} > \text{I} > \text{III} > \text{IV}$

**(C)** $\text{(I) CH}_3\text{CHO}$, $\text{(II) ClCH}_2\text{CHO}$, $\text{(III) Cl}_2\text{CHCHO}$, $\text{(IV) Cl}_3\text{CCHO}$
- Increasing the number of $-I$ chlorine atoms progressively increases the $\delta^+$ charge at the carbonyl carbon: three $\text{Cl}$ atoms ($\text{Cl}_3\text{CCHO}$) $>$ two $\text{Cl}$ atoms $>$ one $\text{Cl}$ atom $>$ zero $\text{Cl}$ atoms.
- **Order:** $\text{IV} > \text{III} > \text{II} > \text{I}$

**(D)** $\text{(I) CH}_3\text{COCH}_3$, $\text{(II) CH}_3\text{CH}_2\text{COCH}_3$, $\text{(III) (CH}_3)_2\text{CHCOCH}_3$, $\text{(IV) CCl}_3\text{COCH}_3$
- $\text{CCl}_3\text{COCH}_3$ has three strong $-I$ chlorine atoms, making it the most reactive.
- Among the three alkyl methyl ketones, reactivity decreases as the alkyl group becomes bulkier and more electron-donating: $-\text{CH}_3 > -\text{CH}_2\text{CH}_3 > -\text{CH(CH}_3)_2$.
- **Order:** $\text{IV} > \text{I} > \text{II} > \text{III}$

---

## Key Nucleophilic Addition Reactions

Now let us explore the major nucleophilic addition reactions of aldehydes and ketones.

### 1. Addition of HCN (Cyanohydrin Formation)

Hydrogen cyanide ($\text{HCN}$), typically used with a trace of base such as $\text{NaCN}$ to generate $\text{CN}^-$ ions, adds across the $\text{C=O}$ bond to form a **cyanohydrin** ($\alpha$-hydroxynitrile). Because the carbonyl carbon is planar ($sp^2$), the nucleophile ($\text{CN}^-$) can attack equally from either face; whenever a chiral center is created, the product is obtained as an optically inactive **racemic mixture**, denoted $(\pm)$.

![General reaction for cyanohydrin formation from an aldehyde or ketone with HCN](assets/cyanohydrin-formation.webp)
*Figure: Addition of HCN across a carbonyl group produces a cyanohydrin (alpha-hydroxynitrile).*

```mermaid
flowchart LR
    A["Carbonyl Compound<br/>C=O"] -->|"HCN / NaCN"| B["Cyanohydrin<br/>-C(OH)(CN)-"]
    B -->|"H2O (Partial hydrolysis)"| C["alpha-Hydroxy amide<br/>-C(OH)(CONH2)-"]
    B -->|"H3O+ (Complete hydrolysis)"| D["alpha-Hydroxy acid<br/>-C(OH)(COOH)-"]
    B -->|"Ni / H2 (Reduction)"| E["beta-Amino alcohol<br/>-C(OH)(CH2NH2)-"]
```

Once formed, the $-\text{CN}$ group of a cyanohydrin is a versatile synthetic handle that undergoes three important conversions:
- **Partial hydrolysis** ($\text{H}_2\text{O}$): converts $-\text{CN}$ to an amide ($-\text{CONH}_2$), giving an **$\alpha$-hydroxy amide**.
- **Complete hydrolysis** ($\text{H}_3\text{O}^+$): converts $-\text{CN}$ to a carboxylic acid ($-\text{COOH}$), giving an **$\alpha$-hydroxy acid**.
- **Reduction** ($\text{Ni}/\text{H}_2$): reduces $-\text{CN}$ to $-\text{CH}_2\text{NH}_2$, giving a **$\beta$-amino alcohol**.

### Example 3: Cyanohydrin Formation and Downstream Conversions

**Idea / Strategy:** Identify whether the starting carbonyl is unsymmetrical (forming a chiral center and thus a racemic $(\pm)$ mixture) and then transform the $-\text{CN}$ group according to the reagent.

1. **Acetaldehyde ($\text{CH}_3\text{CHO}$) with $\text{HCN}$:**
   Acetaldehyde reacts with $\text{HCN}$ to give **acetaldehyde cyanohydrin** as a racemic $(\pm)$ mixture:

   

$$
\text{CH}_3\text{CHO} + \text{HCN} \longrightarrow (\pm)\text{CH}_3\text{CH(OH)CN}
$$

   - **Partial hydrolysis ($\text{H}_2\text{O}$):** yields $(\pm)$ **lactamide** (2-hydroxypropanamide), $\text{CH}_3\text{CH(OH)CONH}_2$.
   - **Complete hydrolysis ($\text{H}_3\text{O}^+$):** yields $(\pm)$ **lactic acid** (2-hydroxypropanoic acid), $\text{CH}_3\text{CH(OH)COOH}$.
   - **Reduction ($\text{Ni}/\text{H}_2$):** yields $(\pm)$ **1-amino-2-propanol**, $\text{CH}_3\text{CH(OH)CH}_2\text{NH}_2$.

2. **Symmetrical Ketones (e.g., Acetone) and Aromatic Carbonyls:**
   - **Acetone** ($\text{CH}_3\text{COCH}_3$) + $\text{HCN}/\text{NaCN}$ $\longrightarrow$ $(\text{CH}_3)_2\text{C(OH)CN}$ (no chiral center, since two methyl groups are identical).
   - **Benzaldehyde** ($\text{PhCHO}$) + $\text{HCN}$ $\longrightarrow$ $(\pm)\text{PhCH(OH)CN}$ (racemic mixture, as the carbon carries four different groups: $\text{Ph}$, $\text{H}$, $\text{OH}$, and $\text{CN}$).
   - **Acetophenone** ($\text{PhCOCH}_3$) + $\text{HCN}/\text{NaCN}$ $\longrightarrow$ $(\pm)\text{PhC(CH}_3\text{)(OH)CN}$ (racemic mixture).

---

### 2. Addition of Sodium Bisulphite ($\text{NaHSO}_3$)

Aldehydes and ketones react with sodium bisulphite ($\text{NaHSO}_3$) to form a **water-soluble, crystalline white precipitate** called a **bisulphite adduct**.

$$
\text{C=O} + \text{NaHSO}_3 \rightleftharpoons \text{C(OH)(SO}_3\text{Na)}
$$

**Mechanism:**
1. $\text{NaHSO}_3$ dissociates into $\text{Na}^\oplus$ and $\text{HSO}_3^\ominus$.
2. In the slow step, the bisulphite ion ($\text{HSO}_3^\ominus$) attacks the carbonyl carbon to form an alkoxide intermediate with a $-\text{SO}_3\text{H}$ group.
3. A rapid **proton transfer** from $-\text{SO}_3\text{H}$ to the alkoxide oxygen ($\text{O}^\ominus$) yields the stable, crystalline white bisulphite adduct $-\text{C(OH)(SO}_3\text{Na)}$.

**Why this reaction matters in Practical Organic Chemistry (POC):**
This reaction is used to **separate and purify carbonyl compounds from non-carbonyl compounds**. The carbonyl compound forms the crystalline white bisulphite adduct, which can be filtered out from non-carbonyl impurities. Treating the adduct with dilute acid ($\text{H}_3\text{O}^+$) regenerates the original carbonyl compound cleanly:

$$
\text{C(OH)(SO}_3\text{Na)} \xrightarrow{\text{H}_3\text{O}^\oplus} \text{C=O (regained)}
$$

---

### 3. Addition of Alcohols (Hemiacetals, Acetals, Hemiketals, and Ketals)

Aldehydes and ketones react with alcohols ($\text{ROH}$) in the presence of dry $\text{HCl(g)}$ (or $\text{CH}_3\text{OH}/\text{H}^+$) in a two-stage reversible process:

- **Aldehydes** add one equivalent of $\text{ROH}$ to form a **hemiacetal**, and a second equivalent of $\text{ROH}$ (with loss of $\text{H}_2\text{O}$) to form a gem-dialkoxy compound called an **acetal**:

$$
\text{R}-\text{CHO} + \text{ROH} \xrightarrow{\text{HCl(g)}} \text{R}-\text{CH(OH)(OR)} \xrightarrow{\text{ROH},\text{ HCl(g)}} \text{R}-\text{CH(OR)}_2 + \text{H}_2\text{O}
$$

- **Ketones** follow the same pattern with two equivalents of $\text{ROH}$ to form a **hemiketal** and then a **ketal**:

$$
\text{R}_2\text{C=O} + 2\text{ROH} \xrightarrow{\text{HCl(g)}} \text{R}_2\text{C(OR)}_2 + \text{H}_2\text{O}
$$

**Full Acid-Catalysed Mechanism (illustrated with $\text{CH}_3\text{OH}/\text{H}^+$ on an aldehyde $\text{RCHO}$):**

1. **Protonation of carbonyl oxygen:** $\text{H}^+$ protonates the carbonyl oxygen to give $\text{R}-\text{CH=}\overset{\oplus}{\text{O}}\text{H}$.
2. **First nucleophilic attack:** $\text{CH}_3\text{OH}$ attacks the activated carbonyl carbon to form $\text{R}-\text{CH(OH)}(\overset{\oplus}{\text{O}}\text{HCH}_3)$.
3. **Deprotonation to hemiacetal:** Loss of $\text{H}^+$ yields the neutral **hemiacetal**, $\text{R}-\text{CH(OH)(OCH}_3)$.
4. **Protonation of $-\text{OH}$ and loss of water:** In acid, the $-\text{OH}$ group of the hemiacetal is protonated to $-\overset{\oplus}{\text{O}}\text{H}_2$ and leaves as $\text{H}_2\text{O}$, forming a resonance-stabilized oxocarbenium ion.
5. **Second nucleophilic attack & deprotonation:** A second molecule of $\text{CH}_3\text{OH}$ attacks the carbon, and subsequent loss of $\text{H}^+$ gives the final **acetal**, $\text{R}-\text{CH(OCH}_3)_2$.

---

### 4. Reversible Hydration with Water ($\text{H}_2\text{O}$)

Water adds reversibly to the $\text{C=O}$ bond in a neutral or weakly acidic medium to form a gem-diol (a **hydrate**):

$$
\text{C=O} + \text{H}_2\text{O} \underset{-\text{H}_2\text{O}}{\overset{\text{Weak acid / neutral}}{\rightleftharpoons}} \text{C(OH)}_2
$$

Because two $-\text{OH}$ groups on the same carbon atom are generally unstable, the equilibrium normally lies toward the carbonyl compound unless strong electron-withdrawing groups or intramolecular hydrogen bonding stabilize the hydrate.

### Example 4: Hydrate Stability and Chloral Hydrate

**Idea / Strategy:** More reactive carbonyls (less steric hindrance, fewer $+I$ groups, or strong $-I$ groups) shift the hydration equilibrium toward the hydrate. Additionally, intramolecular hydrogen bonding can lock a hydrate into a stable, non-reversible form.

1. **Comparing Hydrate Stability ($\text{HCHO}$, $\text{CH}_3\text{CHO}$, $\text{CH}_3\text{COCH}_3$, $\text{CH}_3\text{COC}_2\text{H}_5$):**
   Among these four compounds, **$\text{HCHO}$ (formaldehyde)** forms the most stable hydrate with $\text{H}_2\text{O}$ because it has no $+I$ alkyl groups and the least steric hindrance, making it the most reactive toward nucleophilic addition of water.

2. **Why Chloral Does Not Give a Reversible Reaction with Water:**
   **Chloral** ($\text{Cl}_3\text{C}-\text{CHO}$) reacts with $\text{H}_2\text{O}$ to form **chloral hydrate** ($\text{Cl}_3\text{C}-\text{CH(OH)}_2$). Unlike ordinary hydrates, chloral hydrate does not readily revert to the aldehyde because it is **stabilized by intramolecular hydrogen bonding** between the $-\text{OH}$ protons and the electronegative $-\text{Cl}$ atoms (along with the strong $-I$ effect of the three chlorine atoms).

---

## Quick Formula Summary

| Quantity / Concept | Formula / Relationship | Meaning / Units |
| :--- | :--- | :--- |
| Carbonyl single bond energy | $\text{C}-\text{O} = 84.0\text{ kcal}$ | Stronger than $\text{C}-\text{C}$ ($83.1\text{ kcal}$) |
| Carbonyl double bond energy | $\text{C=O} = 178\text{ kcal}$ | Stronger than $\text{C=C}$ ($146\text{ kcal}$) |
| Electronic reactivity trend | $\text{Reactivity} \propto \text{Positive charge at C} \propto -I \propto \frac{1}{+I}$ | $-I$ groups accelerate NAR; $+I$ groups slow NAR |
| Steric reactivity trend | $\text{Reactivity} \propto \frac{1}{\text{Steric hindrance}}$ | Bulky groups around $\text{C=O}$ hinder $\text{Nu}^-$ attack |
| Cyanohydrin hydrolysis | $-\text{CN} \xrightarrow{\text{H}_2\text{O}} -\text{CONH}_2$; $-\text{CN} \xrightarrow{\text{H}_3\text{O}^+} -\text{COOH}$ | Partial gives $\alpha$-hydroxy amide; complete gives $\alpha$-hydroxy acid |

---

## Common Mistakes and JEE Traps

1. **Thinking carbonyls undergo electrophilic addition like alkenes:**
   - **Wrong:** "$\text{E}^+$ attacks the $\text{C=O}$ oxygen first to start electrophilic addition."
   - **Right:** Attack of $\text{E}^+$ at oxygen produces an unstable carbocation with an incomplete octet; instead, $\text{Nu}^-$ attacks carbon first to form a stable, complete-octet anion intermediate (NAR).

2. **Forgetting racemic $(\pm)$ mixtures in cyanohydrin formation:**
   - **Wrong:** Writing a single stereoisomer when $\text{HCN}$ adds to an unsymmetrical aldehyde or ketone like $\text{CH}_3\text{CHO}$ or $\text{PhCOCH}_3$.
   - **Right:** Planar $sp^2$ carbonyls are attacked equally from both faces, producing an optically inactive $(\pm)$ racemic mixture whenever a chiral carbon is formed.

3. **Confusing partial vs. complete hydrolysis of cyanohydrins:**
   - **Wrong:** Assuming $\text{H}_2\text{O}$ and $\text{H}_3\text{O}^+$ give the same product from a cyanohydrin.
   - **Right:** Partial hydrolysis ($\text{H}_2\text{O}$) stops at the $\alpha$-hydroxy amide (e.g., lactamide), whereas complete hydrolysis ($\text{H}_3\text{O}^+$) gives the $\alpha$-hydroxy acid (e.g., lactic acid).

4. **Assuming all hydrates are unstable and reversible:**
   - **Wrong:** Treating every gem-diol as unstable and reversible.
   - **Right:** Chloral hydrate ($\text{Cl}_3\text{C}-\text{CH(OH)}_2$) is exceptionally stable due to intramolecular hydrogen bonding and does not undergo the typical reversible dehydration.

---

## Quick Check (Try It Yourself)

**Question 1:** Arrange the following in decreasing order of reactivity towards nucleophilic addition: $\text{CH}_3\text{CHO}$, $\text{Cl}_3\text{CCHO}$, $\text{ClCH}_2\text{CHO}$, $\text{Cl}_2\text{CHCHO}$.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $\text{Cl}_3\text{CCHO} > \text{Cl}_2\text{CHCHO} > \text{ClCH}_2\text{CHO} > \text{CH}_3\text{CHO}$

**Explanation:** Reactivity toward NAR increases with the $-I$ effect at the carbonyl carbon because electron-withdrawing groups increase the magnitude of the partial positive charge ($\delta^+$). As the number of $-\text{Cl}$ atoms increases from $0$ to $3$, the $-I$ effect and therefore the reactivity increases steadily.

</details>

**Question 2:** What are the products when acetaldehyde cyanohydrin undergoes (a) partial hydrolysis with $\text{H}_2\text{O}$, (b) complete hydrolysis with $\text{H}_3\text{O}^+$, and (c) reduction with $\text{Ni}/\text{H}_2$?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:**
- **(a) Partial hydrolysis ($\text{H}_2\text{O}$):** $(\pm)$ Lactamide (2-hydroxypropanamide), $\text{CH}_3\text{CH(OH)CONH}_2$.
- **(b) Complete hydrolysis ($\text{H}_3\text{O}^+$):** $(\pm)$ Lactic acid (2-hydroxypropanoic acid), $\text{CH}_3\text{CH(OH)COOH}$.
- **(c) Reduction ($\text{Ni}/\text{H}_2$):** $(\pm)$ 1-Amino-2-propanol, $\text{CH}_3\text{CH(OH)CH}_2\text{NH}_2$.

**Explanation:** The $-\text{CN}$ group of the cyanohydrin is converted into $-\text{CONH}_2$ on partial hydrolysis, $-\text{COOH}$ on complete hydrolysis, and $-\text{CH}_2\text{NH}_2$ on catalytic reduction, while retaining the chiral center as a $(\pm)$ racemic mixture.

</details>

**Question 3:** How can you separate an aldehyde from a mixture containing non-carbonyl organic impurities, and how do you recover the pure aldehyde afterward?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Treat the mixture with $\text{NaHSO}_3$ to precipitate the aldehyde as a water-soluble, crystalline white bisulphite adduct, filter off the non-carbonyl impurities, and then treat the adduct with $\text{H}_3\text{O}^+$ to regenerate the original aldehyde.

**Explanation:** Only carbonyl compounds react with $\text{NaHSO}_3$ via nucleophilic addition of $\text{HSO}_3^\ominus$ followed by proton transfer to form $-\text{C(OH)(SO}_3\text{Na)}$, making this a classic separation method in Practical Organic Chemistry (POC).

</details>

