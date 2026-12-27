## Introduction

Why can the exact same starting bottle of ethanol produce either a volatile anaesthetic-like ether or a gaseous alkene used to make plastics, depending solely on a $30\text{ K}$ temperature difference? Understanding **dehydration of alcohols** and the **pinacol–pinacolone rearrangement** gives you control over how carbon–oxygen bonds break, how new carbon–oxygen or carbon–carbon double bonds form, and how carbon skeletons reorganize when a carbocation intermediate appears.

Think of an alcohol molecule in hot acid like a crowded train station at rush hour. At a gentler temperature ($413\text{ K}$), a neighbouring ethanol molecule has time to step in and displace water in a smooth one-step handoff, forming an ether. Turn up the heat ($443\text{ K}$), and the molecule becomes too restless to wait for a partner it kicks out water and a proton on its own to form an alkene. Similarly, in a vicinal diol like pinacol, losing water creates an electron-deficient carbocation that triggers a rapid 1,2-shift of a neighbouring group, transforming two alcohol groups into a stable ketone.

### Prerequisites

Before diving in, make sure you are comfortable with:
- Classifying alcohols as primary ($1^\circ$), secondary ($2^\circ$), or tertiary ($3^\circ$) based on the carbon attached to the $-\text{OH}$ group.
- Basic $S_N2$ (bimolecular nucleophilic substitution) and elimination concepts.
- Relative stability of carbocations ($3^\circ > 2^\circ > 1^\circ$).

---

## Dehydration of Alcohols: Alkene vs. Ether Formation

Alcohols undergo dehydration in the presence of protic acids such as $\text{H}_2\text{SO}_4$ or $\text{H}_3\text{PO}_4$, or over catalytic alumina ($\text{Al}_2\text{O}_3$). Whether the major product is an **ether** or an **alkene** depends directly on the **reaction conditions** especially temperature and catalyst.

### Temperature-Controlled Dehydration of Ethanol

When ethanol ($\text{C}_2\text{H}_5\text{OH}$) is treated with concentrated sulphuric acid ($\text{H}_2\text{SO}_4$), two distinct pathways compete:

1. **Intermolecular dehydration at $413\text{ K}$**: Two molecules of ethanol condense with the loss of one water molecule to give **ethoxyethane** (diethyl ether) as the main product.

$$
\text{C}_2\text{H}_5\text{OH} + \text{HOC}_2\text{H}_5 \xrightarrow{\text{Conc. H}_2\text{SO}_4,\; 413\text{ K}} \text{C}_2\text{H}_5\text{OC}_2\text{H}_5 + \text{H}_2\text{O}
$$

2. **Intramolecular dehydration at $443\text{ K}$**: At a higher temperature, a single molecule of ethanol loses water to form **ethene**.

$$
\text{C}_2\text{H}_5\text{OH} \xrightarrow{\text{H}_2\text{SO}_4,\; 443\text{ K}} \text{CH}_2=\text{CH}_2 + \text{H}_2\text{O}
$$

3. **Catalytic dehydration with $\text{Al}_2\text{O}_3$**: Passing ethanol over alumina ($\text{Al}_2\text{O}_3$) at $250\text{–}260^\circ\text{C}$ also produces **diethyl ether**.

$$
2\text{C}_2\text{H}_5\text{OH} \xrightarrow{\text{Al}_2\text{O}_3,\; 260^\circ\text{C}} \text{C}_2\text{H}_5\text{OC}_2\text{H}_5 + \text{H}_2\text{O}
$$

```mermaid
flowchart TD
    A["Ethanol (C2H5OH)"] -->|"Conc. H2SO4, 413 K"| B["Ethoxyethane (C2H5OC2H5) + H2O"]
    A -->|"H2SO4, 443 K"| C["Ethene (CH2=CH2) + H2O"]
    A -->|"Al2O3, 250-260°C"| D["Diethyl ether (C2H5OC2H5) + H2O"]
```

| Reagent | Temperature | Major Product | Reaction Type |
|---|---|---|---|
| Conc. $\text{H}_2\text{SO}_4$ | $413\text{ K}$ | Ethoxyethane ($\text{C}_2\text{H}_5\text{OC}_2\text{H}_5$) | Intermolecular $S_N2$ dehydration |
| $\text{H}_2\text{SO}_4$ | $443\text{ K}$ | Ethene ($\text{CH}_2=\text{CH}_2$) | Intramolecular elimination |
| $\text{Al}_2\text{O}_3$ | $250\text{–}260^\circ\text{C}$ | Diethyl ether ($\text{C}_2\text{H}_5\text{OC}_2\text{H}_5$) | Catalytic dehydration |

---

## $S_N2$ Mechanism of Intermolecular Ether Formation

Why does acid need to be present for two ethanol molecules to form an ether? By itself, $-\text{OH}$ is a poor leaving group. Protonating it converts $-\text{OH}$ into $-\text{OH}_2^+$, which is an excellent leaving group ($\text{H}_2\text{O}$). Once protonated, a second neutral ethanol molecule attacks via a **nucleophilic bimolecular substitution ($S_N2$) pathway**.

### Step (i): Protonation of the Alcohol

An acid proton ($\text{H}^+$) protonates the oxygen atom of one ethanol molecule, forming an ethyloxonium ion:

$$
\text{CH}_3\text{ CH}_2\text{ OH} + \text{H}^+ \longrightarrow \text{CH}_3\text{ CH}_2\text{ O}^+\text{H}_2
$$

### Step (ii): Nucleophilic Attack ($S_N2$)

A second, unprotonated ethanol molecule acts as a nucleophile and attacks the $\alpha$-carbon of the protonated alcohol, displacing water:

$$
\text{CH}_3\text{CH}_2\text{ OH} + \text{CH}_3\text{ CH}_2\text{ O}^+\text{H}_2 \longrightarrow \text{CH}_3\text{CH}_2\text{O}^+(\text{H})\text{CH}_2\text{CH}_3 + \text{H}_2\text{O}
$$

### Step (iii): Deprotonation

The protonated ether loses a proton ($\text{H}^+$) to regenerate the acid catalyst and yield neutral ethoxyethane (diethyl ether):

$$
\text{CH}_3\text{CH}_2\text{O}^+(\text{H})\text{CH}_2\text{CH}_3 \longrightarrow \text{CH}_3\text{CH}_2\text{ O CH}_2\text{CH}_3 + \text{H}^+
$$

### Limitations of Acid-Catalyzed Ether Synthesis

Because Step (ii) is an $S_N2$ reaction, steric hindrance and competing elimination impose strict boundaries on when this method works:

1. **Primary ($1^\circ$), unhindered alkyl groups only, at low temperature**: The method is suitable only for preparing symmetrical ethers with unhindered $1^\circ$ alkyl groups at low temperature ($413\text{ K}$).
2. **Secondary ($2^\circ$) and tertiary ($3^\circ$) alcohols give alkenes**: If the alcohol is $2^\circ$ or $3^\circ$, **elimination competes over substitution**, leading to alkene formation instead of ether formation.
3. **Unsymmetrical alcohols form mixed ethers**: Ethers having two different alkyl groups ($\text{R O R}'$) are never prepared by dehydrating a mixture of two different alcohols ($\text{ROH} + \text{R}'\text{OH}$), because a mixture of three different ethers ($\text{R O R}$, $\text{R}'\text{ O R}'$, and $\text{R O R}'$) is formed.

---

## Pinacol–Pinacolone Rearrangement

When a **vicinal diol** (a compound with two $-\text{OH}$ groups on adjacent carbon atoms) is treated with acid, something remarkable happens: instead of simply forming an alkene or ether, it loses water and rearranges its carbon skeleton to form a **ketone**.

The classic example is the conversion of **pinacol** (a white solid organic compound) to **pinacolone** (a colourless liquid with a peppermint-like or camphor-like odour, IUPAC name **3,3-dimethyl-2-butanone**):

$$
\text{H}_3\text{C C(CH}_3\text{)(OH) C(CH}_3\text{)(OH) CH}_3 \xrightarrow{\text{H}^+} \text{H}_3\text{C C(CH}_3\text{)}_2\text{ C(=O) CH}_3 + \text{H}_2\text{O}
$$

This transformation proceeds through a positively charged **carbocation intermediate**, followed by a **1,2-migration** of a methyl group from one carbon to the adjacent positively charged carbon.

### Four-Step Mechanism of the Pinacol–Pinacolone Rearrangement

![Step-by-step mechanism of the pinacol-pinacolone rearrangement showing protonation, carbocation formation, 1,2-methyl shift, and deprotonation](assets/pinacol-mechanism.webp)
*Figure: Four-step mechanism of the pinacol–pinacolone rearrangement: protonation, dehydration to a tertiary carbocation, 1,2-shift, and deprotonation.*

#### Step 1: Protonation of One Hydroxyl Group

Since the reaction is carried out in an acidic medium, one $-\text{OH}$ group of pinacol is protonated by $\text{H}^+$ to form a good leaving group ($-\text{OH}_2^+$).

$$
\text{H}_3\text{C C(CH}_3\text{)(OH) C(CH}_3\text{)(OH) CH}_3 + \text{H}^+ \longrightarrow \text{H}_3\text{C C(CH}_3\text{)(OH) C(CH}_3\text{)(OH}_2^+\text{) CH}_3
$$

#### Step 2: Loss of Water to Form a Tertiary Carbocation

Water is removed from the protonated diol, leaving behind a **tertiary ($3^\circ$) carbocation**.

$$
\text{H}_3\text{C C(CH}_3\text{)(OH) C(CH}_3\text{)(OH}_2^+\text{) CH}_3 \longrightarrow \text{H}_3\text{C C(CH}_3\text{)(OH) C}^+\text{(CH}_3\text{) CH}_3 + \text{H}_2\text{O}
$$

#### Step 3: 1,2-Methyl Shift (Rearrangement)

A methyl group ($-\text{CH}_3$) from the carbon bearing the remaining $-\text{OH}$ group migrates with its bonding electron pair to the adjacent positively charged carbon. This places the positive charge on the carbon bonded to the $-\text{OH}$ group, which is stabilized by the lone pair on oxygen (forming a protonated carbonyl, $\text{C}=\text{O}^+\text{H}$).

$$
\text{H}_3\text{C C(CH}_3\text{)(OH) C}^+\text{(CH}_3\text{) CH}_3 \longrightarrow \text{H}_3\text{C C(CH}_3\text{)}_2\text{ C(=O}^+\text{H) CH}_3
$$

#### Step 4: Deprotonation to Form Pinacolone

The oxygen atom doubly bonded to carbon is deprotonated ($-\text{H}^+$), regenerating the acid catalyst and yielding **pinacolone** (**3,3-dimethyl-2-butanone**).

$$
\text{H}_3\text{C C(CH}_3\text{)}_2\text{ C(=O}^+\text{H) CH}_3 \longrightarrow \text{H}_3\text{C C(CH}_3\text{)}_2\text{ C(=O) CH}_3 + \text{H}^+
$$

```mermaid
flowchart LR
    S1["Step 1: Protonation of -OH"] --> S2["Step 2: Loss of H2O -> 3° Carbocation"]
    S2 --> S3["Step 3: 1,2-Methyl Shift -> Protonated Ketone"]
    S3 --> S4["Step 4: Deprotonation -> Pinacolone"]
```

---

## Migratory Aptitude Order

When the carbon adjacent to the carbocation carries **two different groups**, which group migrates during Step 3? Groups with higher electron density stabilize the bridged transition state better and therefore migrate faster.

The **migratory aptitude order** is:

$$
p\text{-methoxyphenyl} > p\text{-tolyl} > \text{Ph} > \text{H}^- > 3^\circ\text{ R}^- > 2^\circ\text{ R}^- > 1^\circ\text{ R}^-
$$

Notice two key patterns here:
- **Electron-rich aryl groups** ($p\text{-methoxyphenyl}$, $p\text{-tolyl}$) migrate faster than unsubstituted phenyl ($\text{Ph}$).
- **Phenyl ($\text{Ph}$) and hydride ($\text{H}^-$)** migrate faster than alkyl groups, and among alkyl groups, more substituted ones migrate faster ($3^\circ\text{ R}^- > 2^\circ\text{ R}^- > 1^\circ\text{ R}^-$).

---

## Worked Examples

### Example 1: Predicting Dehydration Products of Ethanol

Predict the major organic product when ethanol is treated with:
1. Concentrated $\text{H}_2\text{SO}_4$ at $413\text{ K}$
2. $\text{H}_2\text{SO}_4$ at $443\text{ K}$
3. $\text{Al}_2\text{O}_3$ at $260^\circ\text{C}$

**Idea / Strategy:**
Check the reagent and temperature. Lower temperature with conc. $\text{H}_2\text{SO}_4$ ($413\text{ K}$) or catalytic $\text{Al}_2\text{O}_3$ ($250\text{–}260^\circ\text{C}$) favours intermolecular $S_N2$ dehydration to diethyl ether, whereas higher temperature with $\text{H}_2\text{SO}_4$ ($443\text{ K}$) favours intramolecular elimination to ethene.

**Solution:**
1. At $413\text{ K}$ with conc. $\text{H}_2\text{SO}_4$, intermolecular substitution dominates to give **ethoxyethane** ($\text{C}_2\text{H}_5\text{OC}_2\text{H}_5$).
2. At $443\text{ K}$ with $\text{H}_2\text{SO}_4$, intramolecular elimination dominates to give **ethene** ($\text{CH}_2=\text{CH}_2$).
3. Over $\text{Al}_2\text{O}_3$ at $260^\circ\text{C}$, catalytic dehydration gives **diethyl ether** ($\text{C}_2\text{H}_5\text{OC}_2\text{H}_5$).

---

### Example 2: Pinacol–Pinacolone Rearrangement with Phenyl and Methyl Substituents

Predict the major product when the symmetrical vicinal diol $\text{Ph C(CH}_3\text{)(OH) C(CH}_3\text{)(Ph) OH}$ is heated with $\text{H}^+$ ($\text{H}^+/\Delta$).

**Idea / Strategy:**
Follow the four-step pinacol–pinacolone mechanism. Because the diol is symmetrical, protonating either $-\text{OH}$ group produces the same $3^\circ$ carbocation. Then compare the migratory aptitude of the two groups on the adjacent carbon ($\text{Ph}$ vs. $\text{CH}_3$) to decide which group undergoes the 1,2-shift.

**Solution:**

1. **Step 1 (Protonation):** One $-\text{OH}$ group is protonated by $\text{H}^+$ to form $-\text{OH}_2^+$.

$$
\text{Ph C(CH}_3\text{)(OH) C(CH}_3\text{)(Ph) OH} + \text{H}^+ \longrightarrow \text{Ph C(CH}_3\text{)(OH) C(CH}_3\text{)(Ph) OH}_2^+
$$

2. **Step 2 (Loss of $\text{H}_2\text{O}$):** Removal of water gives the $3^\circ$ carbocation intermediate:

$$
\text{Ph C(CH}_3\text{)(OH) C(CH}_3\text{)(Ph) OH}_2^+ \xrightarrow{-\text{H}_2\text{O}} \text{Ph C(CH}_3\text{)(OH) C}^+\text{(CH}_3\text{)(Ph)}
$$

3. **Step 3 (1,2-Migration):** The carbon adjacent to the carbocation carries one $\text{Ph}$ group and one $\text{CH}_3$ group. From the migratory aptitude order ($\text{Ph} > 1^\circ\text{ R}^-$), **$\text{Ph}$ migrates** preferentially over $\text{CH}_3$:

$$
\text{Ph C(CH}_3\text{)(OH) C}^+\text{(CH}_3\text{)(Ph)} \longrightarrow \text{CH}_3\text{ C(=O}^+\text{H) C(Ph)}_2\text{(CH}_3\text{)}
$$

4. **Step 4 (Deprotonation):** Loss of $\text{H}^+$ from the protonated carbonyl gives the final ketone:

$$
\text{CH}_3\text{ C(=O}^+\text{H) C(Ph)}_2\text{(CH}_3\text{)} \xrightarrow{-\text{H}^+} \text{CH}_3\text{ C(=O) C(Ph)}_2\text{(CH}_3\text{)}
$$

The major product is **3,3-diphenylbutan-2-one**.

---

## Quick Formula Summary

| Quantity / Concept | Formula / Condition | Meaning / Outcome |
|---|---|---|
| Ethanol to ether ($\text{H}_2\text{SO}_4$) | $2\text{C}_2\text{H}_5\text{OH} \xrightarrow{\text{Conc. H}_2\text{SO}_4,\; 413\text{ K}} \text{C}_2\text{H}_5\text{OC}_2\text{H}_5 + \text{H}_2\text{O}$ | $S_N2$ intermolecular dehydration ($1^\circ$ unhindered alcohol) |
| Ethanol to alkene ($\text{H}_2\text{SO}_4$) | $\text{C}_2\text{H}_5\text{OH} \xrightarrow{\text{H}_2\text{SO}_4,\; 443\text{ K}} \text{CH}_2=\text{CH}_2 + \text{H}_2\text{O}$ | High-temperature elimination to alkene |
| Ethanol to ether ($\text{Al}_2\text{O}_3$) | $2\text{C}_2\text{H}_5\text{OH} \xrightarrow{\text{Al}_2\text{O}_3,\; 250\text{–}260^\circ\text{C}} \text{C}_2\text{H}_5\text{OC}_2\text{H}_5 + \text{H}_2\text{O}$ | Catalytic dehydration to diethyl ether |
| Pinacol–pinacolone reaction | $\text{Pinacol} \xrightarrow{\text{H}^+} \text{3,3-dimethyl-2-butanone} + \text{H}_2\text{O}$ | Acid-catalyzed carbocation + 1,2-migration |
| Migratory aptitude order | $p\text{-methoxyphenyl} > p\text{-tolyl} > \text{Ph} > \text{H}^- > 3^\circ\text{ R}^- > 2^\circ\text{ R}^- > 1^\circ\text{ R}^-$ | Determines which group shifts in Step 3 |

---

## Common Mistakes and JEE Traps

1. **Confusing $413\text{ K}$ and $443\text{ K}$ for ethanol + $\text{H}_2\text{SO}_4$**
   - **Wrong:** Thinking conc. $\text{H}_2\text{SO}_4$ always gives ethene regardless of temperature.
   - **Right:** $413\text{ K}$ gives **ethoxyethane** (ether) via $S_N2$; $443\text{ K}$ gives **ethene** (alkene) via elimination.

2. **Trying to make $2^\circ$, $3^\circ$, or unsymmetrical ethers by acid dehydration**
   - **Wrong:** Heating a $2^\circ$ or $3^\circ$ alcohol with $\text{H}_2\text{SO}_4$ at $413\text{ K}$ to get a branched ether, or heating two different $1^\circ$ alcohols to get a single unsymmetrical ether.
   - **Right:** $2^\circ$ and $3^\circ$ alcohols undergo **elimination to alkenes**, and a mixture of different alcohols gives a **mixture of ethers**.

3. **Migrating the wrong group in Pinacol–Pinacolone Rearrangement**
   - **Wrong:** Shifting $-\text{CH}_3$ instead of $-\text{Ph}$ in $\text{Ph C(CH}_3\text{)(OH) C(CH}_3\text{)(Ph) OH}$ because methyl is smaller.
   - **Right:** Follow the **migratory aptitude order**: $\text{Ph}$ migrates preferentially over $1^\circ\text{ R}^-$ ($-\text{CH}_3$).

---

## Quick Check (Try It Yourself)

**Question 1:** What is the major product when $2$-propanol (a secondary alcohol) is heated with concentrated $\text{H}_2\text{SO}_4$?

<details>
<summary>Show Answer & Explanation</summary>

**Propene** (an alkene). Acid-catalyzed ether formation via $S_N2$ works only for unhindered primary ($1^\circ$) alcohols at low temperature; for secondary ($2^\circ$) and tertiary ($3^\circ$) alcohols, elimination competes over substitution and forms an alkene.

</details>

**Question 2:** Name the IUPAC product formed when pinacol undergoes acid-catalyzed rearrangement.

<details>
<summary>Show Answer & Explanation</summary>

**3,3-dimethyl-2-butanone** (pinacolone). Protonation of one $-\text{OH}$ group, loss of $\text{H}_2\text{O}$ to form a $3^\circ$ carbocation, 1,2-methyl shift, and deprotonation convert pinacol into 3,3-dimethyl-2-butanone.

</details>

**Question 3:** Between $p\text{-tolyl}$ and $3^\circ\text{ R}^-$, which group has the higher migratory aptitude in a pinacol–pinacolone rearrangement?

<details>
<summary>Show Answer & Explanation</summary>

**$p\text{-tolyl}$**. According to the migratory aptitude order:

$$
p\text{-methoxyphenyl} > p\text{-tolyl} > \text{Ph} > \text{H}^- > 3^\circ\text{ R}^- > 2^\circ\text{ R}^- > 1^\circ\text{ R}^-
$$

</details>

