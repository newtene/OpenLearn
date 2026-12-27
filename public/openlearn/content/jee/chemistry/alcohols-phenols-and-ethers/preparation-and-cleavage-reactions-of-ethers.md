## Introduction

Ethers are organic compounds with an oxygen atom bonded to two carbon groups ($R-O-R'$). Because the carbon–oxygen bonds in ethers are relatively strong and lack an acidic $O-H$ proton, ethers are generally stable and widely used as solvents in organic chemistry. However, knowing how to **build** an ether from simpler starting materials and how to **break** (cleave) it under strongly acidic conditions is essential for controlling organic syntheses.

Think of an ether like a bridge connecting two carbon islands ($R$ and $R'$) through an oxygen atom. To build the bridge cleanly, you need one island to carry a good leaving group (like a halide) and the other to act as an attacking oxygen nucleophile unless the traffic is too crowded, in which case construction fails! Conversely, to tear the bridge down, you need a strong acid (like concentrated $HI$ or $HBr$) to weaken the bridge by protonating the oxygen, followed by a nucleophile attacking one of the two islands.

Before starting this lesson, you should be comfortable with:
- Basic nucleophilic substitution mechanisms ($\mathrm{S_N1}$ and $\mathrm{S_N2}$) and elimination reactions.
- Carbocation stability ($3^\circ > 2^\circ > 1^\circ$ and resonance-stabilized benzyl carbocations).
- Hybridization ($sp^3$ vs. $sp^2$ carbon) and resonance.

---

## Preparation of Open-Chain Ethers by Williamson Synthesis

The most versatile laboratory method for preparing both symmetrical and unsymmetrical open-chain ethers is the **Williamson ether synthesis**.

### Mechanism and Scope of Williamson Synthesis

In this reaction, an alkyl halide ($R-X$) reacts with a sodium alkoxide ($NaOR'$) to form an ether ($R-O-R'$) and a sodium halide salt ($NaX$).

![General SN2 reaction mechanism of the Williamson ether synthesis showing alkoxide attack on an alkyl halide](assets/williamson-ether-synthesis-mechanism-svg.webp)
*Figure: General SN2 mechanism of the Williamson ether synthesis.*

$$
R-X + Na-O-R' \rightarrow R-O-R' + NaX
$$

Intuitively, the alkoxide ion ($R'O^-$) is a strong nucleophile that attacks the carbon attached to the halogen from the back side, pushing out the halide ion ($X^-$) in a single concerted **$\mathrm{S_N2}$** step. For example, reacting methyl iodide ($CH_3-I$) with sodium ethoxide ($C_2H_5O^-Na^+$) produces ethyl methyl ether:

1. Sodium ethoxide dissociates into the ethoxide nucleophile and sodium ion:

$$
C_2H_5ONa \rightarrow C_2H_5O^- + Na^+
$$

2. The ethoxide ion attacks the unhindered methyl carbon of $CH_3-I$ via an $\mathrm{S_N2}$ transition state, displacing $I^-$:

$$
C_2H_5O^- + CH_3-I \xrightarrow{\text{slow}} [C_2H_5O \cdots CH_3 \cdots I]^- \xrightarrow{\text{fast}} C_2H_5-O-CH_3 + I^-
$$

3. The spectator ions pair up as $Na^+ + I^- \rightarrow NaI$.

### Why Tertiary Alkyl Halides Fail (Elimination vs. Substitution)

Because the Williamson synthesis proceeds by an **$\mathrm{S_N2}$ mechanism**, it is extremely sensitive to steric hindrance on the alkyl halide. 

![Failed Williamson ether synthesis with a tertiary alkyl halide undergoing elimination to form an alkene](assets/nonworking-williamson-elimination-svg.webp)
*Figure: When a tertiary alkyl halide is used in Williamson synthesis, elimination occurs instead of ether formation.*

- **What fails ($3^\circ$ halide + alkoxide):** If you try to react a tertiary alkyl halide such as *tert*-butyl chloride with sodium methoxide, the bulky tertiary carbon blocks backside $\mathrm{S_N2}$ attack. Instead of substitution, the strongly basic alkoxide removes a $\beta$-hydrogen, causing **elimination** to form an alkene rather than an ether.

$$
(CH_3)_3C-Cl + CH_3ONa \rightarrow (CH_3)_2C=CH_2 + CH_3OH + NaCl
$$

- **What works ($1^\circ$ halide + $3^\circ$ alkoxide):** To prepare an ether containing a tertiary alkyl group, you must reverse the roles! Use a **tertiary alkoxide** as the nucleophile and a **primary ($1^\circ$) alkyl halide** as the substrate. For example, reacting sodium *tert*-butoxide with ethyl chloride gives *tert*-butyl ethyl ether cleanly:

$$
(CH_3)_3C-ONa + CH_3-CH_2-Cl \rightarrow (CH_3)_3C-O-CH_2-CH_3 + NaCl
$$

### Unreactivity of Vinyl Halides

If the halogen is attached directly to an $sp^2$-hybridized carbon, as in **vinyl chloride** ($CH_2=CH-Cl$), no reaction occurs with an alkoxide:

$$
CH_2=CH-Cl + CH_3CH_2-ONa \rightarrow \text{No reaction}
$$

Vinyl halides do not undergo $\mathrm{S_N2}$ substitution, so they cannot be used as the halide partner in Williamson synthesis.

---

## Preparation of Ethers by Dehydration of Alcohols

Alcohols undergo dehydration in the presence of protic acids such as $H_2SO_4$ or $H_3PO_4$. Depending on the temperature and catalyst, the same alcohol can yield either an **alkene** or an **ether**.

### Acid-Catalyzed Dehydration Conditions

For ethanol ($C_2H_5OH$):
- With **conc. $H_2SO_4$ at $413\text{ K}$**, intermolecular dehydration dominates and **ethoxyethane** (diethyl ether) is the main product:

$$
C_2H_5OH + HO-C_2H_5 \xrightarrow{\text{Conc. } H_2SO_4, \; 413\text{ K}} C_2H_5-O-C_2H_5 + H_2O
$$

- With **$H_2SO_4$ at $443\text{ K}$** (higher temperature), intramolecular dehydration dominates and **ethene** is formed instead:

$$
C_2H_5OH \xrightarrow{H_2SO_4, \; 443\text{ K}} CH_2=CH_2 + H_2O
$$

- Catalytic dehydration of ethanol over **alumina ($Al_2O_3$) at $250\text{--}260^\circ\text{C}$** ($260^\circ\text{C}$) also produces diethyl ether:

$$
2C_2H_5OH \xrightarrow{Al_2O_3, \; 260^\circ\text{C}} C_2H_5-O-C_2H_5 + H_2O
$$

### Step-by-Step SN2 Mechanism

The formation of an ether by acid-catalyzed dehydration of a primary alcohol is a nucleophilic bimolecular substitution ($\mathrm{S_N2}$) reaction in which a neutral alcohol molecule attacks a protonated alcohol:

1. **Step i (Protonation):** The alcohol oxygen is protonated by $H^+$ to convert the poor $-OH$ leaving group into a good $-OH_2^+$ leaving group:

$$
CH_3-CH_2-O-H + H^+ \rightarrow CH_3-CH_2-\overset{+}{O}H_2
$$

2. **Step ii ($\mathrm{S_N2}$ Attack):** A second neutral ethanol molecule attacks the carbon of the protonated alcohol, displacing water:

$$
CH_3CH_2-OH + CH_3-CH_2-\overset{+}{O}H_2 \rightarrow CH_3CH_2-\overset{+}{O}(H)-CH_2CH_3 + H_2O
$$

3. **Step iii (Deprotonation):** Loss of $H^+$ regenerates the acid catalyst and yields diethyl ether:

$$
CH_3CH_2-\overset{+}{O}(H)-CH_2CH_3 \rightarrow CH_3CH_2-O-CH_2CH_3 + H^+
$$

### Limitations of Alcohol Dehydration

- **Only $1^\circ$, unhindered alcohols work well:** The temperature must be kept low. If the alcohol is **secondary ($2^\circ$) or tertiary ($3^\circ$)**, elimination competes over substitution and an **alkene** is formed instead.
- **Not suitable for unsymmetrical ethers:** Ethers having two different alkyl groups ($R-O-R'$) are never prepared by dehydrating a mixture of two alcohols ($R-OH + R'-OH$), because it produces an unwanted mixture of three different ethers ($R-O-R$, $R'-O-R'$, and $R-O-R'$).

---

## Cleavage of Ethers with Concentrated HI or HBr

Ethers are generally unreactive, so cleaving the $C-O$ bond requires drastic conditions using **concentrated $HI$ or $HBr$**, because these reagents are sufficiently acidic to protonate the ether oxygen and provide a strong halide nucleophile ($I^-$ or $Br^-$).

```mermaid
flowchart TD
    A["Ether R-O-R' + conc. HI or HBr"] --> B{"Check the groups R and R'"}
    B -->|"Both R and R' are 1 degree"| C["SN2 Pathway: I- attacks less substituted C"]
    C --> D["Smaller alkyl halide + Larger alcohol"]
    B -->|"Either group is 3 degree or Benzyl"| E["SN1 Pathway: Forms stable 3 degree or PhCH2+ carbocation"]
    E --> F["3 degree or Benzyl halide + Smaller alcohol"]
    B -->|"Aryl alkyl ether (e.g. Anisole Ph-O-Me)"| G["I- attacks alkyl group; Ph-O bond has partial double bond character"]
    G --> H["Alkyl iodide + Phenol (PhOH)"]
```

### Case 1: Both Alkyl Groups Are Primary (SN2 Pathway)

When both alkyl groups attached to oxygen are $1^\circ$ (for example, ethyl methyl ether, $Et-O-Me$), cleavage proceeds by an **$\mathrm{S_N2}$ mechanism**, and the **halide formed comes from the smaller (less substituted) alkyl group**.

1. **Step 1 (Protonation):** $HI$ protonates the ether oxygen to form an oxonium ion:

$$
Et-O-Me + H-I \rightarrow Et-\overset{+}{O}(H)-Me + I^-
$$

2. **Step 2 ($\mathrm{S_N2}$ Attack):** The strong nucleophile $I^-$ attacks the **less substituted** carbon atom (the methyl carbon) of the oxonium ion:

$$
I^- + Me-\overset{+}{O}(H)-Et \xrightarrow{\mathrm{S_N2}} Me-I + Et-OH
$$

3. **Step 3 (Excess $HI$ at high temperature):** If $HI$ is present in excess and the temperature is high, the alcohol product ($EtOH$) is protonated and converted into the second alkyl iodide:

$$
Et-OH + H-I \xrightarrow{\text{excess } HI, \; \text{high temp}} Et-\overset{+}{O}H_2 + I^- \rightarrow CH_3-CH_2-I + H_2O
$$

### Case 2: Tertiary Alkyl and Benzyl Ethers (SN1 Pathway)

When an ether contains a group capable of forming a **stable carbocation** such as a **tertiary ($3^\circ$) alkyl** group or a **benzyl ($PhCH_2-$)** group cleavage with aqueous/concentrated $HI$ shifts to an **$\mathrm{S_N1}$ mechanism**:

![Acidic cleavage of ethers with tertiary, benzylic, or allylic substituents via an SN1 mechanism](assets/ether-cleavage-sn1-svg.webp)
*Figure: Acidic cleavage of ethers with tertiary, benzylic, or allylic groups proceeds via an SN1 pathway.*

- **tert-Butyl methyl ether with conc./aqueous $HI$:**
  1. Protonation of the oxygen forms $(CH_3)_3C-\overset{+}{O}(H)-CH_3$.
  2. In the slow step, departure of the neutral leaving group ($MeOH$) produces the stable $3^\circ$ *tert*-butyl carbocation $(CH_3)_3C^+$.
  3. Fast attack by $I^-$ gives **tert-butyl iodide** and **methanol**:

$$
(CH_3)_3C-O-CH_3 + HI \text{ (conc./aq.)} \xrightarrow{\mathrm{S_N1}} (CH_3)_3C-I + CH_3OH
$$

  *(Important distinction: If the reaction is carried out using **anhydrous $HI$ in ether**, cleavage of tert-butyl methyl ether instead follows an **$\mathrm{S_N2}$** pathway, where $I^-$ attacks the methyl group to give $(CH_3)_3C-OH + CH_3I$.)*

- **Benzyl methyl ether ($PhCH_2-O-Me$) with $HI$:**
  Protonation gives the benzyl methyl oxonium ion. In step 2, departure of $Me-OH$ produces the resonance-stabilized benzyl carbocation ($Ph\overset{+}{C}H_2$), so the reaction follows an **$\mathrm{S_N1}$** mechanism to yield **benzyl iodide** and **methanol**:

$$
PhCH_2-O-Me + HI \xrightarrow{\mathrm{S_N1}} PhCH_2-I + MeOH
$$

  With **excess $HI$ at high temperature**, the methanol is also converted into methyl iodide:

$$
PhCH_2-O-Me + \text{excess } HI \xrightarrow{\text{high temp}} PhCH_2-I + MeI + H_2O
$$

### Case 3: Aryl Alkyl Ethers (Anisole and Activated Rings)

When an aryl alkyl ether such as **anisole** ($Ph-O-Me$) is treated with $HI$, protonation forms the methyl phenyloxonium ion ($Ph-\overset{+}{O}(H)-Me$).

- The **$Me-O$ bond is weaker** than the **$Ph-O$ bond** because the carbon of the phenyl ring is **$sp^2$-hybridized** and the $Ph-O$ bond has **partial double bond character** due to resonance.
- Therefore, $I^-$ attacks the methyl carbon and breaks the $Me-O$ bond, yielding **methyl iodide** and **phenol**:

$$
Ph-O-Me + HI \rightarrow MeI + PhOH
$$

- **Why phenol does not react further:** Phenol ($PhOH$) does not react further with $HI$ to form iodobenzene ($PhI$) because the $sp^2$-hybridized carbon of phenol does not undergo aromatic nucleophilic substitution ($\mathrm{ArS_N}$) **unless** the ring is activated by a strong electron-withdrawing group (EWG) such as $-NO_2$. When an EWG like $-NO_2$ is present on the ring, excess $HI$ can convert it to the aryl iodide and water:

$$
O_2N-C_6H_4-O-Me + \text{excess } HI \rightarrow O_2N-C_6H_4-I + H_2O
$$

---

## Acidic Hydrolysis of Ethers

Ethers can also undergo $C-O$ bond cleavage with **$H^+/H_2O$** (dilute $H_2SO_4$ or $H_3O^+$) to yield two alcohol molecules:

$$
R-O-R' \xrightarrow{H^+/H_2O} R-OH + R'-OH
$$

Just like cleavage with $HI$, the mechanism depends on the structure of $R$ and $R'$:
- **When both $R$ and $R'$ are $1^\circ$:** Cleavage follows the **$\mathrm{S_N2}$** pathway. For example, dimethyl ether is protonated and attacked by water to give two molecules of methanol:

$$
CH_3-O-CH_3 \xrightarrow{H^+/H_2O, \; \mathrm{S_N2}} 2CH_3OH
$$

- **When either $R$ or $R'$ is $2^\circ$ or $3^\circ$** (such as $3^\circ/1^\circ$, $2^\circ/1^\circ$, $3^\circ/2^\circ$, $2^\circ/2^\circ$, or $3^\circ/3^\circ$): Cleavage follows the **$\mathrm{S_N1}$** pathway, where water attacks the more stable carbocation. For example, in the acidic hydrolysis of $^{18}O$-labeled *tert*-butyl methyl ether $(CH_3)_3C-^{18}O-CH_3$, the $C-^{18}O$ bond breaks at the tertiary carbon to form $(CH_3)_3C^+$, which is trapped by $H_2O$ to give $(CH_3)_3C-OH$ and $^{18}O$-labeled methanol $CH_3-^{18}OH$.

---

## Progressive Worked Examples

### Example 1: Designing a Williamson Synthesis
**Problem:** How would you prepare *tert*-butyl ethyl ether, $(CH_3)_3C-O-CH_2CH_3$, using the Williamson ether synthesis? Explain why the alternative pair of reactants fails.

**Idea / Strategy:** Identify the two carbon groups attached to oxygen ($3^\circ$ *tert*-butyl and $1^\circ$ ethyl). Since Williamson synthesis is an $\mathrm{S_N2}$ reaction, the **less hindered ($1^\circ$) group** must be the alkyl halide, and the **bulky ($3^\circ$) group** must be the alkoxide.

**Step 1:** Pair sodium *tert*-butoxide ($3^\circ$ alkoxide) with ethyl chloride ($1^\circ$ halide):

$$
(CH_3)_3C-ONa + CH_3-CH_2-Cl \xrightarrow{\mathrm{S_N2}} (CH_3)_3C-O-CH_2CH_3 + NaCl
$$

**Step 2:** Check why the reverse combination *tert*-butyl chloride ($3^\circ$ halide) + sodium ethoxide ($C_2H_5ONa$) fails. A $3^\circ$ halide is too sterically hindered for backside $\mathrm{S_N2}$ attack, so sodium ethoxide acts as a base instead and causes elimination to give 2-methylpropene (an alkene).

---

### Example 2: Choosing Conditions for Alcohol Dehydration
**Problem:** Predict the major product when ethanol is heated with:
(a) conc. $H_2SO_4$ at $413\text{ K}$
(b) $H_2SO_4$ at $443\text{ K}$
(c) $Al_2O_3$ at $260^\circ\text{C}$

**Idea / Strategy:** Dehydration of primary alcohols gives an ether at lower temperature ($413\text{ K}$) or over $Al_2O_3$ at $260^\circ\text{C}$, whereas higher temperature ($443\text{ K}$) with $H_2SO_4$ favors alkene formation.

**Step 1 (Part a):** At $413\text{ K}$ with conc. $H_2SO_4$, two molecules of ethanol undergo $\mathrm{S_N2}$ intermolecular dehydration to give ethoxyethane (diethyl ether):

$$
2C_2H_5OH \xrightarrow{\text{Conc. } H_2SO_4, \; 413\text{ K}} C_2H_5-O-C_2H_5 + H_2O
$$

**Step 2 (Part b):** At $443\text{ K}$ with $H_2SO_4$, intramolecular dehydration dominates to give ethene:

$$
C_2H_5OH \xrightarrow{H_2SO_4, \; 443\text{ K}} CH_2=CH_2 + H_2O
$$

**Step 3 (Part c):** Catalytic dehydration with $Al_2O_3$ at $260^\circ\text{C}$ gives diethyl ether:

$$
2C_2H_5OH \xrightarrow{Al_2O_3, \; 260^\circ\text{C}} C_2H_5-O-C_2H_5 + H_2O
$$

---

### Example 3: Cleavage of an Unsymmetrical Primary Ether with HI
**Problem:** Predict the products when ethyl methyl ether ($CH_3-O-CH_2CH_3$) reacts with:
(a) one equivalent of conc. $HI$
(b) excess conc. $HI$ at high temperature

**Idea / Strategy:** Both alkyl groups ($Me$ and $Et$) are $1^\circ$, so cleavage follows an $\mathrm{S_N2}$ mechanism. With 1 equivalent of $HI$, $I^-$ attacks the smaller, less substituted carbon. With excess $HI$ at high temperature, the alcohol formed also converts to an alkyl iodide.

**Step 1:** Protonate the ether oxygen to form $CH_3-\overset{+}{O}(H)-CH_2CH_3$.

**Step 2 (Part a):** $I^-$ attacks the less hindered methyl carbon ($\mathrm{S_N2}$), giving methyl iodide and ethanol:

$$
CH_3-O-CH_2CH_3 + HI \rightarrow CH_3I + CH_3CH_2OH
$$

**Step 3 (Part b):** In excess $HI$ at high temperature, ethanol reacts further with $HI$ to form ethyl iodide and water:

$$
CH_3CH_2OH + HI \rightarrow CH_3CH_2I + H_2O
$$

Thus, the final products with excess $HI$ at high temperature are $CH_3I + CH_3CH_2I + H_2O$.

---

### Example 4: Cleavage of Benzyl Methyl Ether and Anisole
**Problem:** Compare the products when (a) benzyl methyl ether ($PhCH_2-O-Me$) and (b) anisole ($Ph-O-Me$) are treated with one equivalent of conc. $HI$.

**Idea / Strategy:** Check whether a resonance-stabilized carbocation can form ($\mathrm{S_N1}$), or whether one bond has partial double bond character at an $sp^2$ carbon.

**Step 1 (Part a   Benzyl methyl ether):** Protonation gives $PhCH_2-\overset{+}{O}(H)-Me$. Departure of $MeOH$ forms the resonance-stabilized benzyl carbocation ($Ph\overset{+}{C}H_2$), so the reaction proceeds via $\mathrm{S_N1}$ to give **benzyl iodide** and **methanol**:

$$
PhCH_2-O-Me + HI \rightarrow PhCH_2I + MeOH
$$

**Step 2 (Part b   Anisole):** Protonation gives $Ph-\overset{+}{O}(H)-Me$. Here the $Ph-O$ bond is much stronger than the $Me-O$ bond because the phenyl carbon is $sp^2$-hybridized and has partial double bond character due to resonance. Thus $I^-$ attacks the methyl group, giving **methyl iodide** and **phenol**:

$$
Ph-O-Me + HI \rightarrow MeI + PhOH
$$

---

## Quick Formula Summary

| Reaction / Quantity | Formula / Equation | Meaning / Conditions |
|---|---|---|
| Williamson Synthesis | $R-X + NaOR' \rightarrow R-O-R' + NaX$ | $\mathrm{S_N2}$ reaction; $R-X$ must be $1^\circ$ (not $3^\circ$ or vinyl) |
| Alcohol Dehydration (Ether) | $2C_2H_5OH \rightarrow C_2H_5OC_2H_5 + H_2O$ | Conc. $H_2SO_4$ at $413\text{ K}$ or $Al_2O_3$ at $260^\circ\text{C}$; $1^\circ$ alcohols only |
| Alcohol Dehydration (Alkene) | $C_2H_5OH \rightarrow CH_2=CH_2 + H_2O$ | $H_2SO_4$ at $443\text{ K}$ (or $2^\circ/3^\circ$ alcohols) |
| $1^\circ$ Ether Cleavage ($HI$) | $Me-O-Et + HI \rightarrow MeI + EtOH$ | $\mathrm{S_N2}$; halide forms with smaller alkyl group |
| $3^\circ$ / Benzyl Ether Cleavage ($HI$) | $R_{3^\circ/\text{benzyl}}-O-Me + HI \rightarrow R-I + MeOH$ | $\mathrm{S_N1}$ via stable $3^\circ$ or $PhCH_2^+$ carbocation (conc./aq. $HI$) |
| Aryl Alkyl Ether Cleavage ($HI$) | $Ph-O-Me + HI \rightarrow MeI + PhOH$ | $Me-O$ bond breaks; $Ph-O$ has partial double bond character |
| Acidic Hydrolysis | $R-O-R' + H_2O \xrightarrow{H^+} R-OH + R'-OH$ | $\mathrm{S_N2}$ if both $1^\circ$; $\mathrm{S_N1}$ if either is $2^\circ$ or $3^\circ$ |

---

## Common Mistakes and JEE Traps

- **Wrong:** Reacting $(CH_3)_3C-Br$ with $CH_3ONa$ to make *tert*-butyl methyl ether.
  **Right:** A $3^\circ$ alkyl halide undergoes elimination with alkoxide to form an alkene. Always use the **$3^\circ$ alkoxide** ($(CH_3)_3C-ONa$) and **$1^\circ$ alkyl halide** ($CH_3-Br$).

- **Wrong:** Predicting $Ph-I + CH_3OH$ from anisole ($Ph-O-CH_3$) + $HI$.
  **Right:** The $Ph-O$ bond is $sp^2$ C–O with partial double bond character from resonance, so it does not break. Cleavage gives **$CH_3I + PhOH$**, and phenol does not react further with $HI$ unless activated by an EWG like $-NO_2$.

- **Wrong:** Assuming *tert*-butyl methyl ether always gives $(CH_3)_3C-I + CH_3OH$ under all $HI$ conditions.
  **Right:** With **conc./aqueous $HI$**, it follows $\mathrm{S_N1}$ to give $(CH_3)_3C-I + CH_3OH$. With **anhydrous $HI$ in ether**, it follows $\mathrm{S_N2}$ to give $(CH_3)_3C-OH + CH_3I$.

- **Wrong:** Using acid-catalyzed dehydration of alcohols to prepare unsymmetrical ethers like $CH_3-O-C_2H_5$.
  **Right:** Dehydrating a mixture of two different alcohols produces a mixture of three ethers. Use Williamson synthesis instead.

---

## Quick Check (Try It Yourself)

1. Predict the product (or state "No reaction") when vinyl chloride ($CH_2=CH-Cl$) is treated with sodium ethoxide ($CH_3CH_2ONa$).

<details>
<summary>Show Answer & Explanation</summary>

**No reaction.** Vinyl halides have the halogen attached to an $sp^2$-hybridized carbon and do not undergo $\mathrm{S_N2}$ nucleophilic substitution with alkoxides.

</details>

2. What are the products when benzyl methyl ether ($PhCH_2-O-CH_3$) is heated with **excess** conc. $HI$ at high temperature?

<details>
<summary>Show Answer & Explanation</summary>

**$PhCH_2I + CH_3I + H_2O$.** Initially, cleavage proceeds via an $\mathrm{S_N1}$ mechanism (forming the stable $Ph\overset{+}{C}H_2$ carbocation) to give $PhCH_2I + CH_3OH$. In excess $HI$ at high temperature, $CH_3OH$ reacts further with $HI$ to form $CH_3I + H_2O$.

</details>

3. What is the major organic product when dimethyl ether ($CH_3-O-CH_3$) undergoes acidic hydrolysis with $H^+/H_2O$? Which mechanism does it follow?

<details>
<summary>Show Answer & Explanation</summary>

**$2CH_3OH$ (two molecules of methanol), via an $\mathrm{S_N2}$ mechanism.** Both alkyl groups are $1^\circ$ (methyl), so water attacks the protonated dimethyl ether in an $\mathrm{S_N2}$ step.

</details>

