## Introduction

Why do some organic molecules snap up protons in a fraction of a second while others refuse to react even with strong bases? Understanding **acidic strength**, **basic strength**, and **reaction feasibility** is like knowing the relative heights of waterfalls: water always flows downhill from a higher level to a lower level, and protons always transfer from a **stronger acid** to the conjugate base of a **weaker acid**. Once you can rank acids and bases using electronic effects inductive ($I$), resonance ($M/R$), and hyperconjugation ($H$) you can predict which acid-base reactions will proceed spontaneously, how to separate organic mixtures in the laboratory, and which gas will bubble out of a reaction flask.

Before diving in, make sure you are comfortable with **hybridization** ($sp^3$, $sp^2$, $sp$), **inductive effects** ($+I$ and $-I$), **mesomeric/resonance effects** ($+M$ and $-M$), and **hyperconjugation** ($+H$).

## Acid-Base Concepts: Brønsted-Lowry and Lewis

To compare organic acids and bases, we use two complementary definitions that cover both proton-transfer reactions and electron-pair donations.

### The Brønsted-Lowry Concept

In the Brønsted-Lowry framework, an **acid** is a proton ($H^+$) donor, and a **base** is a proton ($H^+$) acceptor. When an acid donates a proton, the species left behind is its **conjugate base**. When a base accepts a proton, the newly formed species is its **conjugate acid**.

Consider gaseous hydrogen chloride dissolving in water:

$$
H\text{--}Cl + H_2O \rightleftharpoons H_3O^+ + Cl^-
$$

Here, $HCl$ acts as the **acid** (proton donor) and $Cl^-$ is its **conjugate base**. Water ($H_2O$) acts as the **base** (proton acceptor) and $H_3O^+$ is its **conjugate acid**.

**Core principle for ranking:** A stronger acid has a **more stable** (weaker) conjugate base. Conversely, a stronger base has a **more stable** (weaker) conjugate acid. Therefore, to compare acidic strength, we remove $H^+$ from each acid and compare the stability of the resulting anions (conjugate bases).

### The Lewis Concept

The Lewis definition broadens acid-base chemistry beyond protons: a **Lewis acid** is an electron-pair acceptor, and a **Lewis base** is an electron-pair donor.

- **Proton transfer as a Lewis reaction:** In $HCl + NH_3 \rightarrow NH_4^+ + Cl^-$, ammonia ($NH_3$) donates its lone pair (Lewis base) to the $\delta^+$ hydrogen of $HCl$ (Lewis acid).
- **Coordinate adduct formation:** Aluminium chloride ($AlCl_3$) has an incomplete octet on aluminium and acts as a Lewis acid by accepting the lone pair from ammonia ($NH_3$, Lewis base):

$$
Cl_3Al + \text{:NH}_3 \rightarrow Cl_3Al^-\text{--}NH_3^+
$$

## The Master Acid Strength Order

In organic chemistry, knowing the relative positions of common functional groups on the acidity ladder lets you predict reaction feasibility at a glance. Stronger acids have lower $pK_a$ values and higher $K_a$ values.

The important acid strength order is:

$$
R\text{--}SO_3H > \text{Picric acid} > RCOOH > H_2CO_3 > p\text{-nitrophenol} > \text{phenol} > H_2O > R\text{--}OH > R\text{--}C\equiv CH > NH_3 > H_2
$$

**Crucial Exception (Methanol):** While water ($H_2O$) is a stronger acid than general alcohols ($R\text{--}OH$) because alkyl groups exert a $+I$ effect that destabilizes $RO^-$, **the order is reversed for methanol**: $CH_3OH > H_2O$.

### Relative Acidity of Hydrocarbons

Among simple hydrocarbons, acidity depends on the electronegativity of the carbon atom holding the hydrogen. Because $sp$-hybridized carbon has $50\%$ $s$-character, it is the most electronegative and polarizes the $C\text{--}H$ bond to the greatest extent, making the terminal hydrogen most acidic:

$$
HC \equiv CH > H_2C=CH_2 > H_3C\text{--}CH_3
$$

## Acidic Strength of Phenols and Carboxylic Acids

### Why Phenols Are Acidic and How Substituents Affect Them

When phenol ionizes, it forms the phenoxide ion ($C_6H_5O^-$) and $H^+$. Although unionized phenol itself has resonance structures, those structures involve **charge separation** (a positive charge on oxygen and a negative charge on ring carbons). In contrast, the **phenoxide ion** is much more effectively stabilized by resonance without creating charge separation, which drives the ionization equilibrium forward.

![Resonance structures of the phenoxide anion showing negative charge delocalization](assets/phenoxide-resonance.webp)
*Figure: Resonance stabilization of the phenoxide ion disperses the negative charge into the aromatic ring.*

- **Electron-withdrawing groups ($-I$, $-M$):** Groups such as $-NO_2$ disperse the negative charge of the phenoxide ion, stabilizing it and **increasing** acidic strength.
- **Electron-donating groups ($+I$, $+M$):** Groups such as $-NH_2$, $-OCH_3$ ($+M > -I$), and $-CH_3$ ($+I$, $+H$) intensify the negative charge on the phenoxide ion, destabilizing it and **decreasing** acidic strength.

For *para*-substituted phenols, the acid strength order is:

$$
p\text{-nitrophenol} > \text{phenol} > p\text{-cresol } (-CH_3) > p\text{-methoxyphenol } (-OCH_3) > p\text{-aminophenol } (-NH_2)
$$

### Acidic Strength of Cresols (Methylphenols)

Because $-CH_3$ is an electron-releasing ($+I$ and $+H$) group, all three cresols (*ortho*, *meta*, *para*) are **less acidic than phenol**. Comparing the three isomers reveals how position controls electronic effects:

1. **Phenol** has no electron-releasing methyl group, so it is the **most acidic**.
2. ***m*-Cresol** experiences only the $-CH_3$ $+I$ effect (hyperconjugation does not operate at the *meta* position), so the phenoxide ion is destabilized the least among the cresols.
3. ***p*-Cresol** experiences both $+I$ and $+H$ (hyperconjugation) from $-CH_3$, increasing electron density at the oxygen-bearing carbon.
4. ***o*-Cresol** experiences $+H$ just like the *para* isomer, **plus** a much stronger distance-dependent $+I$ effect due to proximity, making it the **least acidic**.

Thus, the overall order for cresols is:

$$
\text{Phenol} > m\text{-cresol} > p\text{-cresol} > o\text{-cresol}
$$

### Acidic Strength of Carboxylic Acids

Carboxylic acids ($RCOOH$) are much stronger acids than phenols because their conjugate base, the carboxylate ion ($RCOO^-$), is stabilized by **two equivalent canonical structures** where the negative charge is delocalized equally over two electronegative oxygen atoms. Unionized $RCOOH$, by contrast, has two non-equivalent resonance structures.

- **Effect of $-I$ groups:** Electron-withdrawing substituents stabilize $RCOO^-$ and increase acidity. Since electronegativity follows $F > Cl > Br > I$, we get:

$$
FCH_2COOH > ClCH_2COOH > BrCH_2COOH > ICH_2COOH
$$

Increasing the number of $-I$ groups further boosts acidity:

$$
Cl_3C\text{--}COOH > Cl_2CH\text{--}COOH > ClCH_2\text{--}COOH > CH_3COOH
$$

- **Effect of $+I$ groups:** Electron-releasing alkyl groups destabilize $RCOO^-$ and decrease acidity:

$$
HCOOH > CH_3COOH > CH_3CH_2COOH
$$

## The Ortho Effect in Benzoic Acids

**Rule:** Almost any *ortho*-substituted benzoic acid is **more acidic than benzoic acid itself**, regardless of whether the ortho substituent $G$ is electron-withdrawing or electron-donating. This phenomenon is called the **ortho effect**.

### Step-by-Step Mechanism of the Ortho Effect

1. **Steric Repulsion:** When a group $G$ sits at the *ortho* position next to $-COOH$, steric repulsion forces the $-COOH$ group to twist **partially out of the plane** of the benzene ring.
2. **Loss of Ring Resonance:** Because the $-COOH$ group is no longer coplanar with the benzene ring, resonance donation from the phenyl ring into the carbonyl ($C=O$) decreases.
3. **Increased $-OH$ Resonance & $-I$ Pull:** To compensate, resonance donation from the $-OH$ oxygen into $C=O$ increases. This places a greater partial positive charge ($\delta^+$) on the $-OH$ oxygen, increasing its $-I$ pull on the $O\text{--}H$ bond and making the proton easier to lose.

### $K_a$ Orders for Substituted Benzoic Acids

Combining the ortho effect with the electronic effects ($I$ and $M$) at the *meta* and *para* positions gives four classic $K_a$ orders:

| Substituent $G$ | Electronic Nature | $K_a$ (Acidic Strength) Order |
| :--- | :--- | :--- |
| $-NO_2$ | $-I, -M$ | $o > p > m > \text{benzoic acid}$ |
| $-Cl, -Br, -F, -I$ | $-I > +M$ | $o > m > p > \text{benzoic acid}$ |
| $-OCH_3$ | $+M > -I$ | $o > m > \text{benzoic acid} > p$ |
| Alkyl ($-R$) | $+I, +H$ | $o > \text{benzoic acid} > m > p$ |

Notice how *para*-methoxybenzoic acid and *para*-alkylbenzoic acid are **weaker** than benzoic acid (due to $+M$ and $+H$ destabilizing the carboxylate), while the *ortho* isomer always jumps to the front!

## Basic Strength of Aliphatic Amines

Amines act as Brønsted-Lowry and Lewis bases using the lone pair on nitrogen. Their basic strength depends heavily on whether they are in the **gas phase** or in **aqueous solution**.

### Gas Phase: $+I$ Effect Alone

In the gas phase, there are no solvent molecules to stabilize the protonated ammonium cation. Only the $+I$ effect of alkyl groups matters: more alkyl groups push more electron density onto nitrogen, making it a stronger base.

- **Methylamines (gas phase):** $(CH_3)_3N > (CH_3)_2NH > CH_3NH_2 > NH_3$
- **Ethylamines (gas phase):** $(C_2H_5)_3N > (C_2H_5)_2NH > C_2H_5NH_2 > NH_3$

### Aqueous Phase: $+I$ Effect vs. Cation Solvation

In water, two opposing factors compete:

1. **$+I$ effect:** Favors $3^\circ > 2^\circ > 1^\circ > NH_3$ (more alkyl groups increase electron density on $N$).
2. **Solvation of the conjugate acid via H-bonding:** When an amine accepts $H^+$, the resulting ammonium ion forms hydrogen bonds with water. Primary ($RNH_3^+$) cations have three $N\text{--}H$ bonds for H-bonding (most solvation), whereas tertiary ($R_3NH^+$) cations have only one $N\text{--}H$ bond (least solvation). Solvation favors $1^\circ > 2^\circ > 3^\circ$.

Because these two effects oppose each other, the **secondary ($2^\circ$) amine wins** in both series, and the overall orders in water are:

- **Methylamines (aqueous):** $Me_2NH > MeNH_2 > Me_3N > NH_3$
- **Ethylamines (aqueous):** $Et_2NH > Et_3N > EtNH_2 > NH_3$

## Basic Strength of Aromatic Amines and Heterocycles

### Aniline vs. Ammonia and Localized vs. Delocalized Lone Pairs

**Aniline ($Ph\text{--}NH_2$) is a weaker base than $NH_3$** because the nitrogen lone pair in aniline is **delocalized** into the benzene ring through resonance, making it less available for protonation.

Comparing nitrogen compounds with different degrees of lone-pair delocalization gives a clear basicity trend:

$$
\text{Benzylamine } (Ph\text{--}CH_2\text{--}NH_2) > \text{Aniline } (Ph\text{--}NH_2) > \text{Benzamide } (Ph\text{--}CONH_2)
$$

- In **benzylamine**, the $-CH_2-$ spacer blocks conjugation, so the lone pair is **localized** on nitrogen (strongest base).
- In **aniline**, the lone pair is delocalized over the less electronegative carbon atoms of the benzene ring (moderately delocalized).
- In **benzamide**, the lone pair is delocalized onto the highly electronegative carbonyl oxygen (highly delocalized, weakest base).

### Pyrrole vs. Pyridine

Both pyrrole and pyridine are aromatic nitrogen heterocycles, yet **pyridine is much more basic than pyrrole**:

![Orbital diagram of pyridine showing the nitrogen lone pair perpendicular to the aromatic pi system](assets/pyridine-orbitals-svg.webp)
*Figure: In pyridine, the nitrogen lone pair lies perpendicular to the pi orbitals and is not involved in aromatic resonance.*

- **Pyrrole:** The nitrogen lone pair is **involved in aromatic resonance** ($6\pi$ electrons). Protonating nitrogen destroys aromaticity, so pyrrole is a very weak base.
- **Pyridine:** The nitrogen lone pair sits in an orbital **perpendicular** to the ring's $\pi$-orbitals, so it is **not involved in resonance** and remains freely available to accept a proton.

### The Ortho Effect in Anilines

**Rule:** An *ortho*-substituted aniline is generally **less basic than aniline itself**, regardless of the electronic nature of the *ortho* substituent $G$.

**Explanation:** In neutral aniline, nitrogen is $sp^2$-hybridized (bond angle $120^\circ$). Upon protonation to the anilinium ion ($-NH_3^+$), nitrogen changes its hybridization to $sp^3$ (bond angle $109^\circ 28'$), which increases steric crowding around nitrogen. When a group $G$ is at the *ortho* position, this steric crowding increases further, destabilizing the protonated product and lowering basicity.

For example, with strongly electron-withdrawing groups such as $G = -NO_2$ or $G = -CCl_3$, the basicity order is:

$$
\text{Aniline} > m\text{-isomer} > p\text{-isomer} > o\text{-isomer}
$$

## Acid-Base Reaction Feasibility

An acid-base reaction is **feasible** (proceeds forward) only if it forms a **weaker acid** and a **weaker base** than the reactants. Equivalently, the reacting acid must be **stronger** (lower $pK_a$) than the conjugate acid formed on the product side.

```mermaid
flowchart TD
    A["Acid 1 + Base 2 -> Base 1 + Acid 2"] --> B{"Compare Acid 1 vs Acid 2"}
    B -->|"Acid 1 stronger (lower pKa)"| C["Reaction is FEASIBLE (moves forward)"]
    B -->|"Acid 2 stronger (lower pKa)"| D["Reaction is NOT FEASIBLE"]
```

---

### Example 1: Conjugate Acid and Conjugate Base Identification

Write the conjugate acid of $H_2O$, $OH^-$, $S^{2-}$, $HPO_4^{2-}$, $NH_2\text{--}NH_2$, and $R\text{--}CO\text{--}CH_2^-$, and the conjugate base of $H_2O$ and $NH_3$.

**Idea / Strategy:** To find a **conjugate acid**, add one $H^+$ (increase charge by $+1$). To find a **conjugate base**, remove one $H^+$ (decrease charge by $1$).

1. **Conjugate acids (add $H^+$):**
   - $H_2O \rightarrow H_3O^+$
   - $OH^- \rightarrow H_2O$
   - $S^{2-} \rightarrow HS^-$
   - $HPO_4^{2-} \rightarrow H_2PO_4^-$
   - $NH_2\text{--}NH_2 \rightarrow NH_2\text{--}NH_3^+$
   - $R\text{--}CO\text{--}CH_2^- \rightarrow R\text{--}CO\text{--}CH_3$

2. **Conjugate bases (remove $H^+$):**
   - $H_2O \rightarrow OH^-$
   - $NH_3 \rightarrow NH_2^-$

---

### Example 2: Comparing Acids Using $pK_a$ Values

A container holds three acids $HA_1$, $HA_2$, and $HA_3$ with $pK_a$ values $x$, $y$, and $z$ respectively, where $y > z > x$. Which of the following reactions are feasible?
(a) $HA_1 + HA_2 \rightarrow H_2A_1^+ + A_2^-$
(b) $HA_1 + HA_3 \rightarrow H_2A_3^+ + A_1^-$
(c) $HA_2 + HA_3 \rightarrow H_2A_2^+ + A_3^-$
(d) $HA_2 + HA_3 \rightarrow H_2A_3^+ + A_2^-$

**Idea / Strategy:** Lower $pK_a$ means a **stronger acid**. The strongest acid donates a proton to a weaker acid (which acts as a base).

1. Given $pK_a$ order $y > z > x$, the acidic strength order is:

$$
HA_1 > HA_3 > HA_2
$$

2. Between $HA_1$ and $HA_3$, $HA_1$ is stronger, so $HA_1$ donates $H^+$ to $HA_3$ to form $H_2A_3^+ + A_1^-$. Thus, **(b) is feasible**.
3. Between $HA_3$ and $HA_2$, $HA_3$ is stronger, so $HA_3$ donates $H^+$ to $HA_2$ to form $H_2A_2^+ + A_3^-$. Thus, **(c) is feasible**.
4. Reactions (a) and (d) attempt to make the weaker acid donate a proton to the stronger acid, which is not feasible.

---

### Example 3: Terminal Alkyne Reactions with Various Bases

Which of the following reactions of a terminal alkyne ($R\text{--}C\equiv CH$) are feasible?
(a) $R\text{--}C\equiv CH + NaOH \rightarrow R\text{--}C\equiv C^-Na^+ + H_2O$
(b) $R\text{--}C\equiv CH + KOH \rightarrow R\text{--}C\equiv C^-K^+ + H_2O$
(c) $R\text{--}C\equiv CH + NaNH_2 \rightarrow R\text{--}C\equiv C^-Na^+ + NH_3$
(d) $R\text{--}C\equiv CH + NaH \rightarrow R\text{--}C\equiv C^-Na^+ + \frac{1}{2}H_2$
(e) $R\text{--}C\equiv CH + NaHCO_3 \rightarrow R\text{--}C\equiv C^-Na^+ + H_2CO_3$

**Idea / Strategy:** Compare $R\text{--}C\equiv CH$ against the conjugate acid formed on the right-hand side ($H_2O$, $NH_3$, $H_2$, or $H_2CO_3$) using the Master Acid Strength Order.

1. From the master order:

$$
H_2CO_3 > H_2O > R\text{--}C\equiv CH > NH_3 > H_2
$$

2. In (a) and (b), $H_2O$ is a stronger acid than $R\text{--}C\equiv CH$, so these reactions are **not feasible**.
3. In (e), $H_2CO_3$ is much stronger than $R\text{--}C\equiv CH$, so this reaction is **not feasible**.
4. In (c) and (d), $R\text{--}C\equiv CH$ is stronger than $NH_3$ and $H_2$, respectively. Therefore, **(c) and (d) are feasible**.

---

### Example 4: Reactions with Aqueous $NaHCO_3$ and $NaH^{14}CO_3$

Predict the products and the isotopically labelled gas evolved when:
1. $R\text{--}COOH$ reacts with aq. $NaHCO_3$.
2. A container holding $R\text{--}COOH$ and $R\text{--}SO_3H$ is treated with $NaH^{14}CO_3$.
3. *p*-Nitrophenol reacts with aq. $NaHCO_3$.

**Idea / Strategy:** Any acid stronger than $H_2CO_3$ reacts with $NaHCO_3$ to form $H_2CO_3$, which decomposes into $H_2O + CO_2 \uparrow$. The carbon in $CO_2$ comes from the bicarbonate ($HCO_3^-$).

1. Since $R\text{--}COOH > H_2CO_3$:

$$
R\text{--}COOH + NaHCO_3 \rightarrow R\text{--}COONa + H_2O + CO_2 \uparrow
$$

2. Both $R\text{--}SO_3H$ and $R\text{--}COOH$ are stronger than $H_2CO_3$, so both liberate $^{14}CO_2$ gas from $NaH^{14}CO_3$:

$$
R\text{--}COOH + NaH^{14}CO_3 \rightarrow R\text{--}COONa + H_2O + \text{}^{14}CO_2 \uparrow
$$

$$
R\text{--}SO_3H + NaH^{14}CO_3 \rightarrow R\text{--}SO_3Na + H_2O + \text{}^{14}CO_2 \uparrow
$$

3. *p*-Nitrophenol is strong enough to react with aq. $NaHCO_3$ as well, giving sodium *p*-nitrophenoxide, $H_2O$, and $CO_2 \uparrow$.

---

### Example 5: Identifying Compounds Reacting with aq. $NaOH$ vs. aq. $NaHCO_3$

Classify which of the following compounds react with (i) aq. $NaOH$ and (ii) aq. $NaHCO_3$ (giving $CO_2$ effervescence):
- Phenol, *p*-nitrophenol, 2,4-dinitrophenol, picric acid (2,4,6-trinitrophenol)
- Carboxylic acids ($R\text{--}COOH$, benzoic acid, $Ph\text{--}CH_2\text{--}COOH$)
- Sulfonic acids ($R\text{--}SO_3H$)
- Mineral acids ($HCl$, $H_2SO_4$) and anilinium chloride ($Ph\text{--}NH_3^+Cl^-$)
- Alcohols ($Ph\text{--}CH_2OH$)

**Idea / Strategy:**
- **aq. $NaOH$** reacts with any acid stronger than $H_2O$ (phenols, nitrophenols, carboxylic acids, sulfonic acids, mineral acids, and ammonium salts).
- **aq. $NaHCO_3$** reacts with acids stronger than $H_2CO_3$ (carboxylic acids, sulfonic acids, mineral acids, anilinium chloride, and nitrophenols such as *p*-nitrophenol, 2,4-dinitrophenol, and picric acid).

1. **Alcohol ($Ph\text{--}CH_2OH$):** Weaker than $H_2O$, so it reacts with **neither** aq. $NaOH$ nor aq. $NaHCO_3$.
2. **Phenol:** Stronger than $H_2O$ (reacts with aq. $NaOH$), but weaker than $H_2CO_3$ (does **not** react with aq. $NaHCO_3$).
3. **All other listed acids** (*p*-nitrophenol, 2,4-dinitrophenol, picric acid, carboxylic acids, sulfonic acids, $HCl$, $H_2SO_4$, and $Ph\text{--}NH_3^+Cl^-$): React with **both** aq. $NaOH$ and aq. $NaHCO_3$.

---

### Example 6: Acid-Base Extraction Separation

How can you separate a mixture of **phenol** ($P$), **benzoic acid** ($Q$), **aniline** ($R$), and **toluene** ($S$) dissolved in diethyl ether ($Et_2O$)?

**Idea / Strategy:** Selectively convert one component at a time into a water-soluble ionic salt using a reagent that leaves the remaining components in the ether layer.

1. **Extract Benzoic Acid ($Q$) with aq. $NaHCO_3$:** Only $Ph\text{--}COOH$ reacts with $NaHCO_3$ to form water-soluble $Ph\text{--}COONa$. Separate the aqueous layer and acidify with $H_2SO_4$ (or $HCl$) to precipitate $Ph\text{--}COOH$.
2. **Extract Phenol ($P$) with aq. $NaOH$:** The remaining ether layer contains $P, R, S$. Adding aq. $NaOH$ converts phenol into water-soluble $Ph\text{--}ONa$. Acidifying the aqueous layer with $H_2SO_4$ regenerates pure phenol.
3. **Extract Aniline ($R$) with aq. $HCl$:** The remaining ether layer contains $R, S$. Adding aq. $HCl$ protonates aniline into water-soluble $Ph\text{--}NH_3^+Cl^-$. Neutralizing this aqueous layer with aq. $NaOH$ regenerates aniline.
4. **Recover Toluene ($S$):** Evaporating $Et_2O$ from the final organic layer leaves pure toluene.

## Quick Formula Summary

| Quantity / Concept | Key Rule / Order | Meaning / Application |
| :--- | :--- | :--- |
| Conjugate Acid-Base Rule | $\text{Acid}_1 + \text{Base}_2 \rightarrow \text{Base}_1 + \text{Acid}_2$ | Feasible if $\text{Acid}_1$ is stronger (lower $pK_a$) than $\text{Acid}_2$ |
| Master Acid Order | $RSO_3H > \text{Picric acid} > RCOOH > H_2CO_3 > \text{Phenol} > H_2O > ROH > RC\equiv CH > NH_3 > H_2$ | Predicts reactions with $NaHCO_3$, $NaOH$, $NaNH_2$, and $NaH$ |
| Cresols Acidity | $\text{Phenol} > m\text{-cresol} > p\text{-cresol} > o\text{-cresol}$ | Driven by $+I$ and $+H$ of $-CH_3$ |
| Ortho Effect (Benzoic Acid) | $o\text{-isomer} > \text{benzoic acid}$ | Steric twist reduces phenyl resonance, increasing acidity |
| Aliphatic Amines (Gas) | $3^\circ > 2^\circ > 1^\circ > NH_3$ | Controlled purely by $+I$ effect |
| Aliphatic Amines (Water) | $Me_2NH > MeNH_2 > Me_3N > NH_3$ | Balance of $+I$ and cation solvation |
| Aliphatic Amines (Water, Et) | $Et_2NH > Et_3N > EtNH_2 > NH_3$ | Stronger $+I$ of ethyl boosts $Et_3N$ above $EtNH_2$ |

## Common Mistakes and JEE Traps

- **Trap 1: Thinking $H_2O > ROH$ applies to all alcohols.**
  - **Wrong:** Assuming $H_2O > CH_3OH$ just like $H_2O > C_2H_5OH$.
  - **Right:** For methanol, the order is reversed: $CH_3OH > H_2O$.

- **Trap 2: Applying the gas-phase amine basicity order in water.**
  - **Wrong:** Writing $Me_3N > Me_2NH > MeNH_2 > NH_3$ in aqueous solution.
  - **Right:** Cation solvation opposes $+I$ in water, giving $Me_2NH > MeNH_2 > Me_3N > NH_3$ and $Et_2NH > Et_3N > EtNH_2 > NH_3$.

- **Trap 3: Assuming $+M$ or $+I$ groups at the ortho position weaken benzoic acid.**
  - **Wrong:** Ranking benzoic acid above *o*-toluic acid or *o*-methoxybenzoic acid.
  - **Right:** Because of the **ortho effect**, *o*-substituted benzoic acids are **more acidic** than benzoic acid ($o > \text{benzoic acid} > m > p$ for alkyl; $o > m > \text{benzoic acid} > p$ for $-OCH_3$).

- **Trap 4: Confusing the ortho effect in benzoic acids with the ortho effect in anilines.**
  - **Wrong:** Thinking the ortho effect increases basicity in anilines.
  - **Right:** In benzoic acids, the ortho effect **increases acidity**; in anilines, steric crowding on $sp^2 \rightarrow sp^3$ protonation **decreases basicity** (making *o*-substituted anilines weaker bases than aniline).

## Quick Check (Try It Yourself)

1. Arrange the following in decreasing order of acidic strength: *o*-chlorobenzoic acid, *m*-chlorobenzoic acid, *p*-chlorobenzoic acid, and benzoic acid.

<details>
<summary>Show Answer & Explanation</summary>

The decreasing order of acidic strength is:
**o-chlorobenzoic acid > m-chlorobenzoic acid > p-chlorobenzoic acid > benzoic acid**.

- *o*-Chlorobenzoic acid is strongest due to the **ortho effect** and maximum $-I$ proximity.
- Chlorine has $-I > +M$. Because the inductive effect decreases with distance, *m*-chlorobenzoic acid is more acidic than *p*-chlorobenzoic acid, and both are more acidic than unsubstituted benzoic acid.

</details>

2. Explain why pyridine is more basic than pyrrole, even though both contain a nitrogen atom in an aromatic ring.

<details>
<summary>Show Answer & Explanation</summary>

In **pyrrole**, the nitrogen lone pair is part of the aromatic $6\pi$-electron system (involved in resonance), so donating it to a proton would destroy aromaticity. In **pyridine**, the nitrogen lone pair occupies an orbital perpendicular to the ring's $\pi$-orbitals, so it is **not** involved in resonance and is readily available for protonation.

</details>

3. Will a terminal alkyne ($R\text{--}C\equiv CH$) react with aq. $NaOH$ or with $NaNH_2$? Justify using the acid strength order.

<details>
<summary>Show Answer & Explanation</summary>

It will **not** react with aq. $NaOH$, but it **will** react with $NaNH_2$:

$$R\text{--}C\equiv CH + NaNH_2 \rightarrow R\text{--}C\equiv C^-Na^+ + NH_3$$

From the master acid strength order, $H_2O > R\text{--}C\equiv CH > NH_3$. Since $R\text{--}C\equiv CH$ is weaker than $H_2O$, it cannot form $H_2O$ from $NaOH$. Since it is stronger than $NH_3$, it readily donates a proton to $NH_2^-$ to form $NH_3$.

</details>

