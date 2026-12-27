# Perkin, Knoevenagel, Reformatsky, Michael, and Cross Claisen Reactions

## Introduction

Carbonyl compounds aldehydes, ketones, and esters are the master building blocks of organic synthesis because their polar $\text{C}=\text{O}$ bond makes the carbonyl carbon electrophilic while also allowing nearby $\alpha$-hydrogens to be removed by a base to form nucleophilic carbanions. When a carbon nucleophile attacks an electrophilic carbon, a new $\text{C}-\text{C}$ bond is formed, letting chemists stitch small molecules into complex, high-value carbon skeletons such as fragrances, pharmaceuticals, and $\alpha,\beta$-unsaturated carboxylic acids.

Think of these five named reactions as a set of specialized **molecular Lego connectors**. In each reaction, one partner acts as a **nucleophile donor** (supplying an $\alpha$-carbanion or organometallic carbon) and the other acts as an **electrophile acceptor** (a carbonyl carbon or a conjugated $\beta$-carbon). What changes from one reaction to the next is the type of donor, the strength of the base or metal activator, and whether the final product stops at a $\beta$-hydroxy compound or eliminates water to form a conjugated double bond.

Before diving in, make sure you are comfortable with:
- **Nucleophilic Addition Reactions (NAR)** of carbonyl compounds, where a nucleophile ($\text{Nu}^-$) attacks the electron-deficient carbonyl carbon of $\text{C}=\text{O}$.
- **$\alpha$-Hydrogens and carbanion stability**, especially how electron-withdrawing carbonyl or ester groups make adjacent $\text{C}-\text{H}$ bonds acidic.
- **Dehydration and decarboxylation** upon heating ($\Delta$), which convert $\beta$-hydroxy acids and $\beta$-dicarboxylic acids into $\alpha,\beta$-unsaturated acids.

---

## Perkin Reaction

Suppose you want to build an $\alpha,\beta$-unsaturated aromatic acid such as **cinnamic acid**, a key compound in cinnamon flavorings and fragrances starting from a simple aromatic aldehyde like benzaldehyde. Since benzaldehyde has no $\alpha$-hydrogen, it cannot act as a carbanion donor itself; instead, it serves purely as the electrophilic acceptor, while an **acid anhydride** supplies the nucleophilic $\alpha$-carbon.

![Reaction mechanism of the Perkin condensation between benzaldehyde and acetic anhydride](assets/perkin-reaction.webp)
*Figure: Mechanism of the Perkin reaction showing carbanion formation from acetic anhydride, nucleophilic addition to benzaldehyde, hydrolysis, and dehydration to cinnamic acid.*

In the **Perkin reaction**, an aromatic aldehyde (such as benzaldehyde, $\text{C}_6\text{H}_5\text{CHO}$) is heated with an **acid anhydride** in the presence of the **sodium salt of the corresponding carboxylic acid** (the acid from which the anhydride is derived) to give an $\alpha,\beta$-unsaturated acid.

$$
\text{C}_6\text{H}_5\text{CH}=\text{O} + (\text{CH}_3\text{CO})_2\text{O} \xrightarrow{\text{CH}_3\text{COONa}} \text{C}_6\text{H}_5\text{CH}=\text{CH}-\text{COOH}
$$

Here, **acetic anhydride**, $(\text{CH}_3\text{CO})_2\text{O}$, provides the two-carbon nucleophilic unit, and **sodium acetate**, $\text{CH}_3\text{COONa}$, acts as the base. Notice that the sodium salt must match the anhydride so that no competing carboxylate scrambles the anhydride.

### Step 1: Carbanion Formation from the Anhydride

The acetate ion (represented as base $B^-$) abstracts an acidic $\alpha$-proton from acetic anhydride to generate the resonance-stabilized anhydride carbanion.

$$
\text{CH}_3\text{COOCOCH}_3 + B^- \longrightarrow {}^-\text{CH}_2\text{COOCOCH}_3 + BH
$$

### Step 2: Nucleophilic Attack on Benzaldehyde

The carbanion ${}^-\text{CH}_2\text{COOCOCH}_3$ attacks the electrophilic carbonyl carbon of benzaldehyde to form an alkoxide intermediate, which is then protonated by $BH$.

$$
\text{C}_6\text{H}_5-\text{CH}=\text{O} + {}^-\text{CH}_2\text{COOCOCH}_3 \longrightarrow \text{C}_6\text{H}_5-\text{CH}(\text{O}^-)-\text{CH}_2\text{COOCOCH}_3 \xrightarrow{BH} \text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}_2\text{COOCOCH}_3
$$

### Step 3: Hydrolysis and Dehydration to the $\alpha,\beta$-Unsaturated Acid

Upon treatment with $\text{H}_2\text{O}/\text{H}^+$ and heating ($\Delta$), the anhydride linkage hydrolyzes (releasing $\text{CH}_3\text{COOH}$) to give a $\beta$-hydroxy acid, which immediately undergoes dehydration ($-\text{H}_2\text{O}$) to form the conjugated $\alpha,\beta$-unsaturated acid (**cinnamic acid**).

$$
\text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}_2\text{COOCOCH}_3 \xrightarrow[\Delta,\ -\text{CH}_3\text{COOH}]{\text{H}_2\text{O}/\text{H}^+} \text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}_2-\text{COOH} \xrightarrow{-\text{H}_2\text{O}} \text{C}_6\text{H}_5-\text{CH}=\text{CH}-\text{COOH}
$$

### Retro-Analysis Rule for the Perkin Reaction

If you are given the structure of an $\alpha,\beta$-unsaturated acid and asked which acid anhydride was used to make it via a Perkin reaction, you can work backward in two quick steps:
1. Locate the $\alpha$-carbon (next to $-\text{COOH}$) and the $\beta$-carbon (one carbon further).
2. Place **$\text{H}$** at the $\alpha$-carbon and **$-\text{OH}$** at the $\beta$-carbon, then break the $\alpha,\beta$ carbon–carbon bond.
3. The fragment containing $-\text{COOH}$ reveals the exact carboxylic acid whose **anhydride** was used in the reaction.

---

## Knoevenagel Reaction

What if you want to prepare an $\alpha,\beta$-unsaturated acid under milder basic conditions using an **active methylene compound** instead of an acid anhydride? Because a $\text{CH}_2$ group flanked by two ester groups is much more acidic than a simple anhydride, even a weak base like **pyridine** can deprotonate it cleanly.

![General scheme and mechanism of the Knoevenagel condensation](assets/knoevenagel-reaction.webp)
*Figure: General Knoevenagel condensation scheme showing base-catalyzed addition of an active methylene compound to a carbonyl group followed by elimination.*

The **Knoevenagel reaction** prepares an $\alpha,\beta$-unsaturated acid by reacting a carbonyl compound (such as benzaldehyde) with **malonic ester**, $\text{CH}_2(\text{COOC}_2\text{H}_5)_2$, in the presence of **pyridine** base, followed by hydrolysis and heating.

$$
\text{C}_6\text{H}_5\text{CH}=\text{O} + \text{CH}_2(\text{COOC}_2\text{H}_5)_2 \xrightarrow{\text{Pyridine}} \xrightarrow{\text{H}_2\text{O}/\text{H}^+,\ \Delta} \text{C}_6\text{H}_5\text{CH}=\text{CH}-\text{COOH}
$$

### Step 1: Generation of the Malonic Ester Carbanion

Pyridine (acting as base $B$) abstracts a proton from the active methylene group of malonic ester to form the nucleophilic carbanion ${}^-\text{CH}(\text{COOC}_2\text{H}_5)_2$.

$$
\text{CH}_2(\text{COOC}_2\text{H}_5)_2 + B \longrightarrow {}^-\text{CH}(\text{COOC}_2\text{H}_5)_2 + BH^+
$$

### Step 2: Nucleophilic Addition and Protonation

The carbanion attacks the carbonyl carbon of benzaldehyde to form an alkoxide, which takes a proton from $BH^+$ to give a $\beta$-hydroxy diester.

$$
\text{C}_6\text{H}_5-\text{CH}=\text{O} + {}^-\text{CH}(\text{COOC}_2\text{H}_5)_2 \longrightarrow \text{C}_6\text{H}_5-\text{CH}(\text{O}^-)-\text{CH}(\text{COOC}_2\text{H}_5)_2 \xrightarrow{BH^+} \text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}(\text{COOC}_2\text{H}_5)_2
$$

### Step 3: Hydrolysis, Decarboxylation, and Dehydration

Acidic hydrolysis ($\text{H}_2\text{O}/\text{H}^+$) converts both ester groups into carboxylic acid groups, giving a geminal dicarboxylic acid. Heating ($\Delta$) then drives **decarboxylation** ($-\text{CO}_2$) to produce a $\beta$-hydroxy acid, and continued heating drives **dehydration** ($-\text{H}_2\text{O}$) to yield **cinnamic acid**.

$$
\text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}(\text{COOC}_2\text{H}_5)_2 \xrightarrow{\text{H}_2\text{O}/\text{H}^+} \text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}(\text{COOH})_2 \xrightarrow[\Delta]{-\text{CO}_2} \text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}_2-\text{COOH} \xrightarrow[\Delta]{-\text{H}_2\text{O}} \text{C}_6\text{H}_5-\text{CH}=\text{CH}-\text{COOH}
$$

---

## Reformatsky Reaction

Strong bases and Grignard reagents often react with ester groups themselves, causing unwanted side reactions. The **Reformatsky reaction** solves this problem by using **zinc ($\text{Zn}$)** to convert an $\alpha$-halogenated ester into a milder organozinc intermediate that selectively attacks aldehydes or ketones without destroying the ester functionality.

![Mechanism of the Reformatsky reaction forming a beta-hydroxy ester via an organozinc intermediate](assets/reformatsky-reaction.webp)
*Figure: Reformatsky reaction mechanism showing zinc insertion into an alpha-halo ester, carbonyl addition, and hydrolysis to a beta-hydroxy ester.*

When a carbonyl compound and an $\alpha$-halogenated ester (such as $\text{Br}-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5$) are heated with zinc ($\text{Zn}/\Delta$) and subsequently treated with water ($\text{H}_2\text{O}$), the product is a **$\beta$-hydroxy ester**.

$$
\text{C}=\text{O} + \text{Br}-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5 \xrightarrow[\text{(ii) }\text{H}_2\text{O}]{\text{(i) }\text{Zn}/\Delta} \text{C}(\text{OH})-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5
$$

### Step 1: Formation of the Organozinc Intermediate

Heating the $\alpha$-bromo ester with zinc metal inserts zinc into the $\text{C}-\text{Br}$ bond, creating a polarized organozinc species $\text{Br}-\text{Zn}^+ - {}^-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5$ (often written $\text{Br}-\text{Zn}-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5$).

$$
\text{Br}-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5 \xrightarrow{\text{Zn}/\Delta} \text{Br}-\text{Zn}-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5
$$

### Step 2: Addition to the Carbonyl Group and Hydrolysis

The nucleophilic $\alpha$-carbon adds to the carbonyl carbon to form a zinc alkoxide intermediate, which is hydrolyzed by $\text{H}_2\text{O}$ to liberate the **$\beta$-hydroxy ester**.

$$
\text{C}=\text{O} + \text{Br}-\text{Zn}-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5 \longrightarrow \text{C}(\text{OZnBr})-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5 \xrightarrow{\text{H}_2\text{O}} \text{C}(\text{OH})-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5
$$

---

## Michael Addition

In all three reactions above, the nucleophile attacks a $\text{C}=\text{O}$ carbon directly (1,2-addition). However, when a $\text{C}=\text{C}$ double bond is conjugated with a carbonyl or nitrile group ($\alpha,\beta$-unsaturated compound), a soft carbanion from an active methylene group prefers to attack the **$\beta$-carbon** instead of the carbonyl carbon. This conjugate addition is called the **Michael reaction**.

![General scheme of the Michael addition between an active methylene donor and an alpha,beta-unsaturated acceptor](assets/michael-addition.webp)
*Figure: General Michael addition showing conjugate beta-attack of an active methylene addendum onto an alpha,beta-unsaturated acceptor.*

The **Michael reaction** is the addition of an **active methylene group (addendum)** to an **$\alpha,\beta$-unsaturated carbonyl or nitrile compound (acceptor)** in the presence of a base or acid catalyst.

$$
\text{C}_6\text{H}_5\text{CH}=\text{CHCOOC}_2\text{H}_5 + \text{CH}_2(\text{COOC}_2\text{H}_5)_2 \xrightarrow{\text{C}_2\text{H}_5\text{O}^-\text{Na}^+} \text{C}_6\text{H}_5\text{CH}\big(\text{CH}(\text{COOC}_2\text{H}_5)_2\big)-\text{CH}_2\text{COOC}_2\text{H}_5
$$

### Components of the Michael Reaction

| Component | Definition | Examples from Source |
| :--- | :--- | :--- |
| **Acceptor** | $\alpha,\beta$-unsaturated compound with a carbonyl or nitrile group in conjugation with a double bond (or an activated triple bond) | Ketones, esters, nitriles ($\text{CH}_2=\text{CH}-\text{CN}$), aldehydes ($\text{CH}_2=\text{CH}-\text{CHO}$), activated alkynes ($\text{CH}_3-\text{C}\equiv\text{C}-\text{COOEt}$) |
| **Addendum** | Compound with an active methylene group that can ionize to a proton and a carbanion | Malonic acid, malonic ester, benzyl cyanide, cyclopentadiene |
| **Catalyst** | Basic, mild amine, or Lewis/Brønsted acid catalyst | Strong bases: alcoholic/aq. $\text{KOH}$, $\text{C}_2\text{H}_5\text{ONa}$; Mild bases: sec. amine, piperidine, pyridine, tert. amine; Acid catalysts: $\text{AlCl}_3$, $\text{BF}_3$, $\text{H}_2\text{SO}_4$ |

Notice the important practical distinction among catalysts: strong basic catalysts such as alcoholic or aqueous $\text{KOH}$ and $\text{C}_2\text{H}_5\text{ONa}$ can cause **subsequent cyclization** of the product. When cyclization is to be avoided, **mild catalysts** such as secondary amines, piperidine, pyridine, or tertiary amines are used. Acid catalysts ($\text{AlCl}_3$, $\text{BF}_3$, $\text{H}_2\text{SO}_4$) can also bring about the Michael reaction.

### Thermodynamic Advantage of $\beta$-Attack

Why does the nucleophile attack the $\beta$-carbon rather than the carbonyl carbon directly? A $\text{C}=\text{O}$ double bond ($178\text{ kcal}$) is significantly stronger than a $\text{C}=\text{C}$ double bond ($146\text{ kcal}$). **Michael addition preserves the strong $-\text{CO}-$ ($\text{C}=\text{O}$) group**, giving it a clear **thermodynamic advantage** over direct 1,2-addition to the carbonyl carbon.

### Activated Triple Bonds as Acceptors

An **activated triple bond** (a $\text{C}\equiv\text{C}$ bond conjugated with an ester group) can also serve as a Michael acceptor, yielding a conjugated alkene adduct:

$$
\text{CH}_2(\text{COOEt})_2 + \text{CH}_3-\text{C}\equiv\text{C}-\text{COOEt} \xrightarrow{\text{EtO}^- / \text{EtOH}} \text{H}_3\text{C}-\text{C}\big(\text{CH}(\text{COOEt})_2\big)=\text{CH}-\text{COOEt}
$$

---

## Cross Claisen Condensation

Just as aldehydes undergo self- and cross-aldol condensations, esters bearing $\alpha$-hydrogens can condense with themselves (**Self Claisen**) or with a different ester (**Cross Claisen**) in the presence of base to form **$\beta$-keto esters**.

However, if you mix **two different esters that both have $\alpha$-hydrogens** say, ethyl acetate (I) and ethyl propanoate (II) each ester can act both as a carbanion source and as an electrophilic acceptor. This generates **four different $\beta$-keto ester products (A)–(D)** simultaneously.

| S.No. | Carbanion source | Acceptor | Product ($\beta$-keto ester) | Type |
| :--- | :--- | :--- | :--- | :--- |
| 1 | ${}^-\text{CH}_2\text{COOEt}$ (I) | $\text{CH}_3-\text{C}(=\text{O})-\text{OEt}$ (I) | $\text{CH}_3-\text{C}(=\text{O})-\text{CH}_2-\text{COOEt}$ (A) | Self Claisen |
| 2 | $\text{CH}_3-{}^-\text{CH}-\text{COOEt}$ (II) | $\text{CH}_3\text{CH}_2-\text{C}(=\text{O})-\text{OEt}$ (II) | $\text{CH}_3\text{CH}_2-\text{C}(=\text{O})-\text{CH}(\text{CH}_3)-\text{COOEt}$ (B) | Self Claisen |
| 3 | ${}^-\text{CH}_2\text{COOEt}$ (I) | $\text{CH}_3\text{CH}_2-\text{C}(=\text{O})-\text{OEt}$ (II) | $\text{CH}_3\text{CH}_2-\text{C}(=\text{O})-\text{CH}_2\text{COOEt}$ (C) | Cross Claisen |
| 4 | $\text{CH}_3-{}^-\text{CH}-\text{COOEt}$ (II) | $\text{CH}_3-\text{C}(=\text{O})-\text{OEt}$ (I) | $\text{CH}_3-\text{C}(=\text{O})-\text{CH}(\text{CH}_3)-\text{COOEt}$ (D) | Cross Claisen |

**Note on Low Synthetic Yield:** Mixing two esters that both possess $\alpha$-hydrogens is **not an acceptable synthesis** for any individual product (A) to (D), because the yields are poor when so many products form together. In contrast, a **mixed Claisen condensation** gives reasonable yields when one ester **lacks an $\alpha$-H atom** (acting purely as the acceptor, such as ethyl benzoate $\text{Ph}-\text{C}(=\text{O})-\text{OEt}$) and the ester with $\alpha$-H (such as ethyl acetate) is added slowly in ethanolic $\text{NaOEt}$ to discourage self-condensation.

---

## Reaction Selection Flowchart

```mermaid
flowchart TD
    A[Carbonyl or Ester Substrate] --> B{What is the Nucleophile Partner?}
    B -->|Acid Anhydride + Na Salt of Acid| C[Perkin Reaction -> alpha,beta-Unsaturated Acid]
    B -->|Malonic Ester + Pyridine| D[Knoevenagel Reaction -> alpha,beta-Unsaturated Acid]
    B -->|alpha-Halogenated Ester + Zn / H2O| E[Reformatsky Reaction -> beta-Hydroxy Ester]
    B -->|Active Methylene + alpha,beta-Unsaturated Acceptor| F[Michael Addition -> 1,4-Conjugate Adduct]
    B -->|Two Esters + NaOEt| G[Claisen / Cross Claisen -> beta-Keto Ester Mixture]
```

---

## Worked Examples

### Example 1: Predicting the Anhydride in a Perkin Reaction (Retro-Analysis)

Suppose a Perkin reaction between benzaldehyde ($\text{C}_6\text{H}_5\text{CHO}$) and an unknown acid anhydride produces $\alpha$-methylcinnamic acid, $\text{C}_6\text{H}_5-\text{CH}=\text{C}(\text{CH}_3)-\text{COOH}$. Identify the acid anhydride and sodium salt used.

**Idea / Strategy:** Apply the Perkin retro-analysis rule by placing $\text{H}$ at the $\alpha$-carbon and $-\text{OH}$ at the $\beta$-carbon of the $\alpha,\beta$-unsaturated acid, then cleave the $\alpha,\beta$ bond to reveal the parent carboxylic acid of the anhydride.

1. Identify the $\alpha$- and $\beta$-carbons in the product $\text{C}_6\text{H}_5-\overset{\beta}{\text{C}}\text{H}=\overset{\alpha}{\text{C}}(\text{CH}_3)-\text{COOH}$.
2. Add $-\text{OH}$ to the $\beta$-carbon and $\text{H}$ to the $\alpha$-carbon to reconstruct the $\beta$-hydroxy acid intermediate: $\text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}(\text{CH}_3)-\text{COOH}$.
3. Cleave the $\alpha,\beta$ $\text{C}-\text{C}$ bond. The $\beta$-fragment corresponds to benzaldehyde ($\text{C}_6\text{H}_5\text{CHO}$), and the $\alpha$-fragment is propanoic acid ($\text{CH}_3\text{CH}_2\text{COOH}$).
4. Therefore, the reagent is **propanoic anhydride**, $(\text{CH}_3\text{CH}_2\text{CO})_2\text{O}$, used with **sodium propanoate**, $\text{CH}_3\text{CH}_2\text{COONa}$.

### Example 2: Tracing a Knoevenagel Synthesis from Benzaldehyde

Show all intermediates when benzaldehyde reacts with malonic ester in pyridine, followed by acidic hydrolysis and heating.

**Idea / Strategy:** Deprotonate the active methylene group of malonic ester with pyridine, add to benzaldehyde, hydrolyze both ester groups, and then apply decarboxylation ($-\text{CO}_2$) followed by dehydration ($-\text{H}_2\text{O}$).

1. Pyridine abstracts a proton from $\text{CH}_2(\text{COOC}_2\text{H}_5)_2$ to give ${}^-\text{CH}(\text{COOC}_2\text{H}_5)_2$.
2. Nucleophilic addition to $\text{C}_6\text{H}_5\text{CH}=\text{O}$ and protonation give $\text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}(\text{COOC}_2\text{H}_5)_2$.
3. Hydrolysis ($\text{H}_2\text{O}/\text{H}^+$) converts the diester into $\text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}(\text{COOH})_2$.
4. Heating ($\Delta$) removes one $\text{CO}_2$ molecule (decarboxylation) to form $\text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}_2-\text{COOH}$, and further heating removes $\text{H}_2\text{O}$ (dehydration) to yield **cinnamic acid**, $\text{C}_6\text{H}_5-\text{CH}=\text{CH}-\text{COOH}$.

### Example 3: Reformatsky Product from a Ketone

Predict the product when acetone, $(\text{CH}_3)_2\text{C}=\text{O}$, reacts with ethyl $\alpha$-bromopropanoate, $\text{Br}-\text{CH}(\text{CH}_3)-\text{COOC}_2\text{H}_5$, in the presence of $\text{Zn}/\Delta$ followed by $\text{H}_2\text{O}$.

**Idea / Strategy:** Form the organozinc reagent at the $\alpha$-carbon bearing $\text{Br}$, add it to the carbonyl carbon of acetone, and hydrolyze with water to obtain a $\beta$-hydroxy ester.

1. Heating with zinc forms $\text{Br}-\text{Zn}-\text{CH}(\text{CH}_3)-\text{COOC}_2\text{H}_5$.
2. The $\alpha$-carbon attacks the carbonyl carbon of $(\text{CH}_3)_2\text{C}=\text{O}$ to give $(\text{CH}_3)_2\text{C}(\text{OZnBr})-\text{CH}(\text{CH}_3)-\text{COOC}_2\text{H}_5$.
3. Hydrolysis with $\text{H}_2\text{O}$ replaces $-\text{OZnBr}$ with $-\text{OH}$, yielding the $\beta$-hydroxy ester $(\text{CH}_3)_2\text{C}(\text{OH})-\text{CH}(\text{CH}_3)-\text{COOC}_2\text{H}_5$.

### Example 4: Choosing a Michael Catalyst and Predicting the Product

Malonic ester, $\text{CH}_2(\text{COOEt})_2$, is reacted with $\text{CH}_3-\text{C}\equiv\text{C}-\text{COOEt}$ in the presence of $\text{EtO}^-/\text{EtOH}$. Identify the acceptor, the addendum, and the product, and state how to avoid cyclization in Michael additions.

**Idea / Strategy:** Recognize the activated triple bond as the Michael acceptor, form the carbanion at the active methylene group, add it to the $\beta$-carbon of the triple bond, and protonate from ethanol.

1. **Acceptor:** $\text{CH}_3-\text{C}\equiv\text{C}-\text{COOEt}$ (activated triple bond conjugated with $-\text{COOEt}$).
2. **Addendum:** $\text{CH}_2(\text{COOEt})_2$ (active methylene compound).
3. The carbanion ${}^-\text{CH}(\text{COOEt})_2$ attacks the $\beta$-carbon of the triple bond, and protonation by $\text{EtOH}$ gives $\text{H}_3\text{C}-\text{C}\big(\text{CH}(\text{COOEt})_2\big)=\text{CH}-\text{COOEt}$.
4. **Avoiding cyclization:** Strong bases like $\text{KOH}$ or $\text{C}_2\text{H}_5\text{ONa}$ promote cyclization; to avoid subsequent cyclization, use mild catalysts such as secondary amines, piperidine, pyridine, or tertiary amines.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| **Perkin Reaction** | $\text{ArCHO} + (\text{RCH}_2\text{CO})_2\text{O} \xrightarrow{\text{RCH}_2\text{COONa}} \text{ArCH}=\text{C}(\text{R})\text{COOH}$ | Aromatic aldehyde + anhydride $\rightarrow$ $\alpha,\beta$-unsaturated acid |
| **Knoevenagel Reaction** | $\text{C}=\text{O} + \text{CH}_2(\text{COOC}_2\text{H}_5)_2 \xrightarrow{\text{Pyridine, }\Delta} \text{C}=\text{CH}-\text{COOH}$ | Carbonyl + malonic ester $\rightarrow$ $\alpha,\beta$-unsaturated acid (via $-\text{CO}_2$, $-\text{H}_2\text{O}$) |
| **Reformatsky Reaction** | $\text{C}=\text{O} + \text{Br}-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5 \xrightarrow{\text{(i) Zn/}\Delta,\ \text{(ii) H}_2\text{O}} \text{C}(\text{OH})-\text{CH}(\text{R})-\text{COOC}_2\text{H}_5$ | Carbonyl + $\alpha$-bromo ester $\rightarrow$ $\beta$-hydroxy ester |
| **Michael Addition** | $\text{C}=\text{C}-\text{C}(=\text{O}) + \text{CH}_2(\text{EWG})_2 \xrightarrow{\text{Base or Acid}} \text{CH}(\text{CH}(\text{EWG})_2)-\text{CH}-\text{C}(=\text{O})$ | Conjugate $\beta$-attack preserving strong $\text{C}=\text{O}$ ($178\text{ kcal}$ vs $\text{C}=\text{C}$ $146\text{ kcal}$) |
| **Cross Claisen Condensation** | $\text{R}^1\text{COOEt} + \text{R}^2\text{COOEt} \xrightarrow{\text{NaOEt}} \text{Products (A)–(D)}$ | Yields 4 $\beta$-keto esters if both esters have $\alpha$-H (poor yield) |

---

## Common Mistakes and JEE Traps

1. **Wrong vs. Right in Perkin Retro-Analysis:**
   - **Wrong:** Breaking the $\text{C}=\text{C}$ double bond of cinnamic acid directly to guess the anhydride without placing $\text{H}$ and $-\text{OH}$.
   - **Right:** Place $\text{H}$ at the $\alpha$-carbon and $-\text{OH}$ at the $\beta$-carbon, then cleave the $\alpha,\beta$ bond to identify the exact carboxylic acid whose anhydride was used.

2. **Wrong vs. Right in Michael Catalyst Selection:**
   - **Wrong:** Assuming $\text{C}_2\text{H}_5\text{ONa}$ or $\text{KOH}$ always stops cleanly at the open-chain Michael adduct, or that only bases catalyze Michael additions.
   - **Right:** Strong bases ($\text{KOH}$, $\text{C}_2\text{H}_5\text{ONa}$) can trigger cyclization of the product; use mild amine catalysts (piperidine, pyridine, secondary/tertiary amines) to avoid cyclization, and remember that acid catalysts ($\text{AlCl}_3$, $\text{BF}_3$, $\text{H}_2\text{SO}_4$) also work.

3. **Wrong vs. Right in Cross Claisen Synthesis:**
   - **Wrong:** Expecting a high yield of a single $\beta$-keto ester when condensing ethyl acetate and ethyl propanoate together.
   - **Right:** Both esters have $\alpha$-hydrogens, producing four $\beta$-keto esters (A)–(D) in poor synthetic yield. Use one ester lacking $\alpha$-H (like ethyl benzoate) as the acceptor for a clean mixed Claisen synthesis.

---

## Quick Check (Try It Yourself)

1. In the Perkin reaction of benzaldehyde with $(\text{CH}_3\text{CO})_2\text{O}/\text{CH}_3\text{COONa}$, what is the role of $\text{CH}_3\text{COONa}$ and what $\beta$-hydroxy intermediate forms before dehydration?

<details>
<summary>Show Answer & Explanation</summary>

Sodium acetate ($\text{CH}_3\text{COONa}$) acts as the **base** that abstracts an $\alpha$-proton from acetic anhydride to generate the carbanion ${}^-\text{CH}_2\text{COOCOCH}_3$. After nucleophilic attack on benzaldehyde and hydrolysis ($\text{H}_2\text{O}/\text{H}^+$), the $\beta$-hydroxy acid $\text{C}_6\text{H}_5-\text{CH}(\text{OH})-\text{CH}_2-\text{COOH}$ forms, which then loses $\text{H}_2\text{O}$ on heating to give cinnamic acid.

</details>

2. Why does a Michael nucleophile preferentially attack the $\beta$-carbon of an $\alpha,\beta$-unsaturated carbonyl compound rather than the carbonyl carbon?

<details>
<summary>Show Answer & Explanation</summary>

Attacking the $\beta$-carbon preserves the strong $\text{C}=\text{O}$ double bond (bond energy $178\text{ kcal}$ vs. $146\text{ kcal}$ for $\text{C}=\text{C}$), giving Michael addition a **thermodynamic advantage** over direct 1,2-addition to the carbonyl group.

</details>

3. Which two esters combine in Cross Claisen Row 3 to produce $\text{CH}_3\text{CH}_2-\text{C}(=\text{O})-\text{CH}_2\text{COOEt}$ (Product C), and why is this reaction mixture not a good synthetic method?

<details>
<summary>Show Answer & Explanation</summary>

Product C is formed when the carbanion from ethyl acetate, ${}^-\text{CH}_2\text{COOEt}$ (I), attacks ethyl propanoate, $\text{CH}_3\text{CH}_2-\text{C}(=\text{O})-\text{OEt}$ (II), as the acceptor. Because both esters have $\alpha$-hydrogens, four different $\beta$-keto esters (A)–(D) form simultaneously, resulting in poor synthetic yields.

</details>

