## Introduction

Esters ($\text{RCOOR'}$) are among the most versatile building blocks in organic synthesis. Unlike carboxylic acids, esters have a replaceable alkoxy group ($-\text{OR'}$) and an electrophilic carbonyl carbon, allowing chemists to swap alkoxy groups, build amides, construct carbon–carbon bonds to make tertiary alcohols, reduce them to alcohols, and even couple two ester molecules together into $\alpha$-hydroxy ketones.

**Everyday analogy:** Think of an ester like a modular LEGO brick with a standard connector ($-\text{OR'}$). Depending on which tool or partner you bring in an alcohol, an amine, a Grignard reagent, a hydride reducing agent, or metallic sodium you can snap off the existing connector and build a completely different functional group or carbon skeleton.

**Prerequisites:** Before diving into these reactions, make sure you are comfortable with:
- Nucleophilic acyl substitution (addition of a nucleophile to a carbonyl carbon followed by elimination of a leaving group).
- Basic properties of Grignard reagents ($\text{R''MgX}$) and lithium aluminium hydride ($\text{LiAlH}_4$).
- Resonance and partial positive charge ($\delta^+$) on carbonyl carbons.

---

## 1. Transesterification (Conversion to Other Esters)

**Intuition:** If you heat an ester with a large excess of a different alcohol in the presence of an acid catalyst, the two alkoxy groups can trade places. Because the reaction is an equilibrium between two esters and two alcohols, driving it forward relies on swapping $-\text{OR'}$ for $-\text{OR''}$ under acidic conditions.

![General transesterification reaction scheme showing exchange of alkoxy groups between an ester and an alcohol](assets/transesterification-mechanism.webp)
*Figure: General transesterification scheme showing how an ester exchanges its alkoxy group with an incoming alcohol.*

### General Reaction

An ester $\text{RCOOR'}$ reacts with an alcohol $\text{R''OH}$ in the presence of an acid catalyst ($\text{H}^+$) to form a new ester $\text{RCOOR''}$ and release the original alcohol $\text{R'OH}$:

$$
\text{R–C(=O)–OR'} + \text{R''–OH} \xrightarrow{\text{H}^+} \text{R–C(=O)–OR''} + \text{R'–OH}
$$

Here, the $-\text{OR'}$ group of the starting ester is replaced by the $-\text{OR''}$ group from the incoming alcohol.

---

## 2. Conversion to Amides (Aminolysis)

**Intuition:** Nitrogen is a stronger nucleophile than oxygen, so amines readily attack the carbonyl carbon of an ester. When an amine attacks an ester, the alkoxy group ($-\text{OR'}$) leaves as an alcohol, leaving behind a stable amide bond.

### General Reaction

Reacting an ester $\text{RCOOR'}$ with a secondary amine $\text{HN(R'')}_2$ yields an $N,N$-disubstituted amide and an alcohol:

$$
\text{R–C(=O)–OR'} + \text{HN(R'')}_2 \longrightarrow \text{R–C(=O)–N(R'')}_2 + \text{R'–OH}
$$

---

## 3. Reaction with Grignard Reagent

**Intuition:** A Grignard reagent ($\text{R''MgX}$) acts as a source of a nucleophilic carbanion ($\text{R''}^-$). Why does an ester consume **two** equivalents of $\text{R''MgX}$ instead of stopping at one? Because the first addition-elimination step produces a ketone ($\text{R–C(=O)–R''}$), which is even more reactive toward the Grignard reagent than the starting ester! As a result, a second equivalent of $\text{R''MgX}$ immediately attacks the ketone intermediate, forming a $3^\circ$ (tertiary) alcohol after acidic workup.

### Step-by-Step Pathway

1. **First nucleophilic attack and elimination:** One equivalent of $\text{R''MgX}$ in diethyl ether attacks the ester carbonyl carbon, and $-\text{OR'}$ is displaced as $\text{R'OMgX}$, forming a ketone intermediate.
2. **Second nucleophilic attack:** A second equivalent of $\text{R''MgX}$ attacks the ketone intermediate to give a magnesium alkoxide salt, $\text{R–C(OMgX)(R'')}_2$.
3. **Acidic workup ($\text{H}^+$):** Protonation converts the magnesium alkoxide into the final $3^\circ$ alcohol:

$$
\text{R–C(=O)–OR'} + 2\,\text{R''MgX} \xrightarrow{\text{diethyl ether}} \text{R–C(OMgX)(R'')}_2 \xrightarrow{\text{H}^+} \text{R–C(OH)(R'')}_2 + \text{R'OMgX}
$$

Notice that both $\text{R''}$ groups attached to the central carbon in the $3^\circ$ alcohol come from the Grignard reagent.

---

## 4. Reduction of Esters with $\text{LiAlH}_4$

**Intuition:** Lithium aluminium hydride ($\text{LiAlH}_4$) is a powerful hydride ($\text{H}^-$) donor. It reduces esters all the way to primary alcohols ($\text{RCH}_2\text{OH}$) while releasing the alkoxy portion as a separate alcohol ($\text{R'OH}$). If the molecule also contains another carbonyl group such as a ketone or is a cyclic anhydride, $\text{LiAlH}_4$ reduces all reactive carbonyl groups to alcohols in one pot.

### Reduction of a $\beta$-Keto Ester

When ethyl 3-oxobutanoate ($\text{MeCOCH}_2\text{COOC}_2\text{H}_5$) is treated with $\text{LiAlH}_4$, both the ketone carbonyl and the ester group are reduced, producing a diol and ethanol:

$$
\text{MeCOCH}_2\text{COOC}_2\text{H}_5 \xrightarrow{\text{LiAlH}_4} \text{MeCH(OH)CH}_2\text{CH}_2\text{OH} + \text{C}_2\text{H}_5\text{OH}
$$

### Reduction of Phthalic Anhydride to a Diol

Similarly, cyclic phthalic anhydride undergoes complete reduction with $\text{LiAlH}_4$ to open the ring and convert both acyl carbonyls into $-\text{CH}_2\text{OH}$ groups, giving the ortho-substituted aromatic diol (1,2-bis(hydroxymethyl)benzene):

$$
\text{Phthalic anhydride} \xrightarrow{\text{LiAlH}_4} o\text{-C}_6\text{H}_4(\text{CH}_2\text{OH})_2
$$

---

## 5. Reaction of $\text{NH}_3$ with a $\beta$-Keto Ester

**Intuition:** A $\beta$-keto ester ($\text{R–CO–CH}_2\text{CO}_2\text{C}_2\text{H}_5$) has **two** different carbonyl carbons: a ketone carbonyl and an ester carbonyl. Which one does ammonia ($\text{NH}_3$) attack? In an ester, the $-\text{OC}_2\text{H}_5$ oxygen donates electron density by resonance into the carbonyl group, reducing the partial positive charge on the ester carbonyl carbon. The ketone carbonyl carbon lacks this resonance donation and therefore carries a **higher degree of positive charge**, making it the preferred site for nucleophilic attack by $\text{NH}_3$.

### Overall Reaction

$$
\text{R–CO–CH}_2\text{CO}_2\text{C}_2\text{H}_5 + \text{NH}_3 \longrightarrow \text{R–C(NH}_2\text{)=CH–CO}_2\text{C}_2\text{H}_5 + \text{H}_2\text{O}
$$

### Mechanism (Selective Ketone Attack and Dehydration)

1. **Selective nucleophilic attack:** Ammonia ($\text{NH}_3$) attacks the ketone carbonyl carbon first because it has a higher degree of positive charge than the ester carbonyl carbon, forming the dipolar tetrahedral intermediate $\text{R–C(O}^-\text{)(NH}_3^+\text{)–CH}_2\text{COOC}_2\text{H}_5$.
2. **Proton transfer:** Intramolecular or solvent-assisted proton transfer yields the neutral carbinolamine $\text{R–C(OH)(NH}_2\text{)–CH}_2\text{COOC}_2\text{H}_5$.
3. **Dehydration ($\Delta, -\text{H}_2\text{O}$):** Heating eliminates a molecule of water to form the conjugated enamine-ester $\text{R–C(NH}_2\text{)=CH–CO}_2\text{C}_2\text{H}_5$.

---

## 6. Acyloin Condensation

**Intuition:** Instead of using a polar nucleophile, what happens if you treat an ester with metallic sodium ($\text{Na}$) in an inert, high-boiling solvent like xylene? Sodium donates a single electron to the ester carbonyl, turning it into a radical anion. Two of these radical anions then couple together (dimerize) to form a new carbon–carbon bond, ultimately producing an $\alpha$-hydroxy ketone called an **acyloin**.

![Step-by-step mechanism of the acyloin condensation showing radical-anion dimerization, alkoxide elimination, reduction, and tautomerization](assets/acyloin-condensation-mechanism.webp)
*Figure: Mechanism of the sodium-promoted acyloin condensation from two ester molecules to an alpha-hydroxy ketone.*

### Overall Reaction and Scope

The acyloin condensation is the **intermolecular**, sodium-promoted condensation of two moles of an ester or the **intramolecular** condensation of a diester to form an $\alpha$-hydroxy ketone (acyloin):

$$
2\,\text{R–C(=O)–OR'} \xrightarrow{\text{Na / Xylene}} \text{R–CH(OH)–C(=O)–R}
$$

### Mechanism of the Acyloin Condensation

1. **Electron donation by $\text{Na}$:** Each ester molecule accepts one electron from sodium, generating a radical anion intermediate:

$$
2\,\text{R–C(=O)–OR'} \xrightarrow{2\,\text{Na}} 2\,\text{R–}\dot{\text{C}}\text{(O}^-\text{Na}^+\text{)–OR'}
$$

2. **Radical-anion dimerization:** Two radical anions couple at their carbonyl carbons to form a new $\text{C–C}$ bond:

$$
2\,\text{R–}\dot{\text{C}}\text{(O}^-\text{Na}^+\text{)–OR'} \longrightarrow \text{R–C(O}^-\text{)(OR')–C(O}^-\text{)(OR')–R}
$$

3. **Elimination of $2\,\text{OR'}^-$:** Both alkoxide leaving groups are expelled, forming an $\alpha$-diketone intermediate:

$$
\text{R–C(O}^-\text{)(OR')–C(O}^-\text{)(OR')–R} \xrightarrow{-2\,\text{OR'}^-} \text{R–C(=O)–C(=O)–R}
$$

4. **Reduction by $2\,\text{Na}$:** The $\alpha$-diketone accepts two more electrons from sodium ($2\,\text{Na}$) to produce an enediolate dianion salt:

$$
\text{R–C(=O)–C(=O)–R} \xrightarrow{2\,\text{Na}} \text{Na}^+\text{O}^-\text{–C(R)=C(R)–O}^-\text{Na}^+
$$

5. **Protonation ($2\,\text{H}^+$) and tautomerisation:** Acidic workup protonates the enediolate to an enediol, which rapidly tautomerizes to the $\alpha$-hydroxy ketone (acyloin):

$$
\text{Na}^+\text{O}^-\text{–C(R)=C(R)–O}^-\text{Na}^+ \xrightarrow{2\,\text{H}^+} \text{R–C(OH)=C(OH)–R} \xrightarrow{\text{tautomerisation}} \text{R–C(=O)–CH(OH)–R}
$$

```mermaid
flowchart TD
    A["2 Esters: RCOOR'"] -->|"Na (electron donation)"| B["2 Radical Anions"]
    B -->|"Dimerisation"| C["Tetrahedral Dianion"]
    C -->|"-2 OR'"| D["Alpha-Diketone: R-CO-CO-R"]
    D -->|"2 Na (reduction)"| E["Enediolate Dianion"]
    E -->|"2 H+ then tautomerisation"| F["Acyloin: R-CO-CH(OH)-R"]
```

---

## Progressive Worked Examples

### Example 1: Predicting the Product of Transesterification and Aminolysis

**Problem:** Predict the major organic products when methyl propanoate ($\text{CH}_3\text{CH}_2\text{COOCH}_3$) reacts with:
(a) Ethanol ($\text{C}_2\text{H}_5\text{OH}$) in the presence of $\text{H}^+$.
(b) Dimethylamine ($\text{HN(CH}_3)_2$).

**Idea / Strategy:** Identify the leaving alkoxy group ($-\text{OCH}_3$) on the ester and replace it with the incoming nucleophile ($-\text{OC}_2\text{H}_5$ in part a, or $-\text{N(CH}_3)_2$ in part b), releasing methanol ($\text{CH}_3\text{OH}$) in both cases.

**Step-by-step solution:**
1. For (a), $\text{R} = \text{CH}_3\text{CH}_2-$, $\text{R'} = \text{CH}_3-$, and $\text{R''} = \text{C}_2\text{H}_5-$. Acid-catalyzed transesterification swaps $-\text{OCH}_3$ for $-\text{OC}_2\text{H}_5$:

$$
\text{CH}_3\text{CH}_2\text{COOCH}_3 + \text{C}_2\text{H}_5\text{OH} \xrightarrow{\text{H}^+} \text{CH}_3\text{CH}_2\text{COOC}_2\text{H}_5 + \text{CH}_3\text{OH}
$$

The products are ethyl propanoate and methanol.

2. For (b), dimethylamine ($\text{HN(CH}_3)_2$) converts the ester into an $N,N$-dimethylamide:

$$
\text{CH}_3\text{CH}_2\text{COOCH}_3 + \text{HN(CH}_3)_2 \longrightarrow \text{CH}_3\text{CH}_2\text{CON(CH}_3)_2 + \text{CH}_3\text{OH}
$$

The products are $N,N$-dimethylpropanamide and methanol.

### Example 2: Ester Reaction with Excess Grignard Reagent

**Problem:** What is the organic product when ethyl acetate ($\text{CH}_3\text{COOC}_2\text{H}_5$) is treated with 2 equivalents of phenylmagnesium bromide ($\text{PhMgBr}$) in diethyl ether, followed by acidic workup ($\text{H}^+$)?

**Idea / Strategy:** Use the general ester–Grignard stoichiometry: $\text{R–C(=O)–OR'} + 2\,\text{R''MgX} \to \text{R–C(OH)(R'')}_2 + \text{R'OMgX}$. Both $\text{R''}$ groups attach to the acyl carbon.

**Step-by-step solution:**
1. Identify the groups: $\text{R} = \text{CH}_3-$, $\text{R'} = \text{C}_2\text{H}_5-$, and $\text{R''} = \text{Ph}-$.
2. First equivalent of $\text{PhMgBr}$ displaces $-\text{OC}_2\text{H}_5$ to give acetophenone ($\text{CH}_3\text{COPh}$) and $\text{C}_2\text{H}_5\text{OMgBr}$.
3. Second equivalent of $\text{PhMgBr}$ adds to acetophenone, forming the magnesium alkoxide $\text{CH}_3\text{C(OMgBr)(Ph)}_2$.
4. Acidic workup ($\text{H}^+$) gives the $3^\circ$ alcohol:

$$
\text{CH}_3\text{COOC}_2\text{H}_5 + 2\,\text{PhMgBr} \xrightarrow{\text{diethyl ether}} \xrightarrow{\text{H}^+} \text{CH}_3\text{C(OH)(Ph)}_2 + \text{C}_2\text{H}_5\text{OMgBr}
$$

The major alcohol product is 1,1-diphenylethanol.

### Example 3: Selective Attack on a $\beta$-Keto Ester vs. Complete Reduction

**Problem:** Starting from ethyl 3-oxobutanoate ($\text{CH}_3\text{COCH}_2\text{COOC}_2\text{H}_5$), write the products obtained when it is treated separately with:
(a) $\text{NH}_3$ followed by heating ($\Delta$).
(b) $\text{LiAlH}_4$.

**Idea / Strategy:** Ammonia is a selective, mild nucleophile that attacks only the more electrophilic ketone carbonyl, whereas $\text{LiAlH}_4$ is a strong hydride donor that reduces both the ketone and ester carbonyls.

**Step-by-step solution:**
1. In (a), $\text{NH}_3$ attacks the ketone carbonyl carbon (higher positive charge than the ester carbonyl carbon), followed by dehydration ($-\text{H}_2\text{O}$) on heating:

$$
\text{CH}_3\text{COCH}_2\text{CO}_2\text{C}_2\text{H}_5 + \text{NH}_3 \xrightarrow{\Delta} \text{CH}_3\text{C(NH}_2\text{)=CH–CO}_2\text{C}_2\text{H}_5 + \text{H}_2\text{O}
$$

2. In (b), $\text{LiAlH}_4$ reduces both the ketone group ($-\text{CO}- \to -\text{CH(OH)}-$) and the ester group ($-\text{COOC}_2\text{H}_5 \to -\text{CH}_2\text{OH} + \text{C}_2\text{H}_5\text{OH}$):

$$
\text{CH}_3\text{COCH}_2\text{COOC}_2\text{H}_5 \xrightarrow{\text{LiAlH}_4} \text{CH}_3\text{CH(OH)CH}_2\text{CH}_2\text{OH} + \text{C}_2\text{H}_5\text{OH}
$$

### Example 4: Acyloin Condensation of an Ester

**Problem:** Predict the final product when 2 moles of ethyl propanoate ($\text{CH}_3\text{CH}_2\text{COOC}_2\text{H}_5$) are heated with $\text{Na}$ in xylene, followed by acidic workup ($2\,\text{H}^+$).

**Idea / Strategy:** Apply the acyloin condensation pattern $2\,\text{RCOOR'} \to \text{R–CH(OH)–C(=O)–R}$ by coupling two $\text{RCO}-$ acyl units ($\text{R} = \text{CH}_3\text{CH}_2-$) and eliminating both $-\text{OC}_2\text{H}_5$ groups.

**Step-by-step solution:**
1. Sodium donates electrons to two molecules of $\text{CH}_3\text{CH}_2\text{COOC}_2\text{H}_5$, forming radical anions that dimerize.
2. Elimination of $2\,\text{C}_2\text{H}_5\text{O}^-$ gives the $\alpha$-diketone $\text{CH}_3\text{CH}_2\text{–C(=O)–C(=O)–CH}_2\text{CH}_3$ (hexane-3,4-dione).
3. Further reduction by $2\,\text{Na}$ gives the enediolate dianion.
4. Protonation ($2\,\text{H}^+$) followed by tautomerisation gives the $\alpha$-hydroxy ketone:

$$
2\,\text{CH}_3\text{CH}_2\text{COOC}_2\text{H}_5 \xrightarrow{\text{Na / Xylene}} \xrightarrow{2\,\text{H}^+} \text{CH}_3\text{CH}_2\text{–CH(OH)–C(=O)–CH}_2\text{CH}_3
$$

The product is 4-hydroxyhexan-3-one.

---

## Quick Formula Summary

| Reaction Type | Key Equation / Transformation | Product / Meaning |
| :--- | :--- | :--- |
| Transesterification | $\text{RCOOR'} + \text{R''OH} \xrightarrow{\text{H}^+} \text{RCOOR''} + \text{R'OH}$ | Swaps $-\text{OR'}$ for $-\text{OR''}$ to form a new ester |
| Aminolysis (to Amide) | $\text{RCOOR'} + \text{HN(R'')}_2 \to \text{RCON(R'')}_2 + \text{R'OH}$ | Converts an ester into a substituted amide |
| Grignard Addition | $\text{RCOOR'} + 2\,\text{R''MgX} \xrightarrow{\text{Et}_2\text{O}} \xrightarrow{\text{H}^+} \text{R–C(OH)(R'')}_2 + \text{R'OMgX}$ | Forms a $3^\circ$ alcohol using 2 equiv. of $\text{R''MgX}$ |
| $\text{LiAlH}_4$ Reduction | $\text{MeCOCH}_2\text{COOC}_2\text{H}_5 \xrightarrow{\text{LiAlH}_4} \text{MeCH(OH)CH}_2\text{CH}_2\text{OH} + \text{C}_2\text{H}_5\text{OH}$ | Reduces both ketone and ester groups to alcohols |
| $\beta$-Keto Ester + $\text{NH}_3$ | $\text{R–CO–CH}_2\text{CO}_2\text{C}_2\text{H}_5 + \text{NH}_3 \to \text{R–C(NH}_2\text{)=CH–CO}_2\text{C}_2\text{H}_5 + \text{H}_2\text{O}$ | Selective attack at ketone $\text{C=O}$ due to higher $\delta^+$ |
| Acyloin Condensation | $2\,\text{RCOOR'} \xrightarrow{\text{Na / Xylene}} \xrightarrow{2\,\text{H}^+} \text{R–CH(OH)–C(=O)–R}$ | $\text{Na}$-promoted coupling to an $\alpha$-hydroxy ketone |

---

## Common Mistakes and JEE Traps

1. **Stopping Grignard addition at the ketone stage:**
   - **Wrong:** Writing $\text{RCOOR'} + \text{R''MgX} \to \text{R–C(=O)–R''}$ as the final isolated product.
   - **Right:** With 2 equivalents of $\text{R''MgX}$ in diethyl ether followed by $\text{H}^+$, the ketone intermediate reacts immediately with the second equivalent of $\text{R''MgX}$ to give the $3^\circ$ alcohol $\text{R–C(OH)(R'')}_2$.

2. **Attacking the wrong carbonyl in a $\beta$-keto ester with $\text{NH}_3$:**
   - **Wrong:** Assuming $\text{NH}_3$ attacks the ester carbonyl to form an amide ($\text{R–CO–CH}_2\text{CONH}_2$).
   - **Right:** Ammonia attacks the ketone carbonyl first because the ketone carbonyl carbon carries a higher degree of positive charge than the ester carbonyl carbon, giving the enamine-ester $\text{R–C(NH}_2\text{)=CH–CO}_2\text{C}_2\text{H}_5 + \text{H}_2\text{O}$.

3. **Stopping the acyloin condensation at the $\alpha$-diketone:**
   - **Wrong:** Thinking that elimination of $2\,\text{OR'}^-$ from the dimer ends the reaction at $\text{R–CO–CO–R}$.
   - **Right:** The $\alpha$-diketone is reduced further by $2\,\text{Na}$ to the enediolate dianion, which upon protonation ($2\,\text{H}^+$) and tautomerisation gives the $\alpha$-hydroxy ketone $\text{R–CH(OH)–C(=O)–R}$.

---

## Quick Check (Try It Yourself)

**Question 1:** What are the products when $\text{CH}_3\text{COOC}_2\text{H}_5$ reacts with $\text{CH}_3\text{OH}$ in the presence of $\text{H}^+$?

<details>
<summary>Show Answer & Explanation</summary>

The products are **methyl acetate ($\text{CH}_3\text{COOCH}_3$) and ethanol ($\text{C}_2\text{H}_5\text{OH}$)**.

In acid-catalyzed transesterification, the $-\text{OC}_2\text{H}_5$ group of ethyl acetate is replaced by the $-\text{OCH}_3$ group of methanol:

$$
\text{CH}_3\text{COOC}_2\text{H}_5 + \text{CH}_3\text{OH} \xrightarrow{\text{H}^+} \text{CH}_3\text{COOCH}_3 + \text{C}_2\text{H}_5\text{OH}
$$

</details>

**Question 2:** Why does $\text{NH}_3$ selectively attack the ketone carbonyl rather than the ester carbonyl in $\text{R–CO–CH}_2\text{CO}_2\text{C}_2\text{H}_5$?

<details>
<summary>Show Answer & Explanation</summary>

Ammonia attacks the ketone carbonyl first because **the ketone carbonyl carbon has a higher degree of positive charge** than the ester carbonyl carbon. After addition, heating eliminates $\text{H}_2\text{O}$ to yield $\text{R–C(NH}_2\text{)=CH–CO}_2\text{C}_2\text{H}_5$.

</details>

**Question 3:** Identify the final product when phthalic anhydride is reduced with $\text{LiAlH}_4$.

<details>
<summary>Show Answer & Explanation</summary>

The product is the aromatic diol **1,2-bis(hydroxymethyl)benzene** ($o\text{-C}_6\text{H}_4(\text{CH}_2\text{OH})_2$). Both acyl carbonyl groups of the cyclic phthalic anhydride are reduced by $\text{LiAlH}_4$ to $-\text{CH}_2\text{OH}$ groups.

</details>

