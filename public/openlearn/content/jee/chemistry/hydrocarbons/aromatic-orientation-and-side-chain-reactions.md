## Introduction

When a benzene ring already carries one substituent, a second incoming group does not attach at random. Depending on what is already on the ring, the new group is steered toward specific positions, and the reaction speeds up or slows down dramatically. Even more surprisingly, if the ring carries an alkyl side chain like $-\text{CH}_3$, we can choose whether to react the aromatic ring itself or the side chain simply by changing the reaction conditions.

Think of a monosubstituted benzene ring like a small roundabout with an existing signpost at the north exit. Some signposts wave incoming traffic into the adjacent (*ortho*) and opposite (*para*) exits and open extra lanes to speed things up. Other signposts block those exits and force traffic into the *meta* exits while slowing everything down. Meanwhile, reactions on the side chain act like taking a service road outside the roundabout without disturbing the ring's aromaticity.

Before diving in, you should be comfortable with:
- The structure and aromatic resonance stability of benzene.
- Basic electrophilic aromatic substitution (EAS) of benzene (nitration, halogenation, Friedel–Crafts reactions).
- Electronic effects such as inductive ($-I, +I$) and resonance ($-R, +R$) effects, plus hyperconjugation.

## Orientation and Reactivity in Monosubstituted Benzenes

In unsubstituted benzene, all six ring carbons are equivalent, so electrophilic substitution gives only one monosubstituted product. Once a substituent $S$ is already attached to the ring, the remaining five positions fall into three distinct sets relative to $S$:

![Benzene ring showing ortho, meta, and para positions relative to substituent X](content/jee/chemistry/aromatic-compounds/assets/benzene-omp.webp)
*Figure: Ortho (1,2), meta (1,3), and para (1,4) positions on a monosubstituted benzene ring.*

- **Ortho ($o$, 1,2-disubstituted):** The two positions *next to* $S$.
- **Meta ($m$, 1,3-disubstituted):** The two positions *between* ortho and para (one carbon away from $S$).
- **Para ($p$, 1,4-disubstituted):** The single position *opposite* to $S$.

### The Rate-Determining Step and Arenium Ion Stability

To understand both **how fast** a substituted benzene reacts (**reactivity**) and **where** the electrophile $E^+$ goes (**orientation**), we look at the rate-determining step of electrophilic aromatic substitution.

![Electrophilic aromatic substitution mechanism showing resonance structures of the arenium ion intermediate](content/jee/chemistry/aromatic-compounds/assets/arenium-ion-mechanism.webp)
*Figure: Two-step electrophilic aromatic substitution mechanism proceeding through a resonance-stabilized arenium ion intermediate.*

In the first, slow step, the electrophile $E^+$ forms a $\sigma$-bond to one ring carbon using two $\pi$-electrons from the aromatic ring. That carbon becomes $sp^3$-hybridized and loses its $p$-orbital, interrupting the cyclic $\pi$-system across the remaining five $sp^2$-hybridized carbons. This positively charged, delocalized carbocation intermediate is called the **arenium ion** (or $\sigma$-complex).

Because the benzene ring loses its aromatic resonance energy in forming the arenium ion, this first step is strongly endothermic with a high free energy of activation, $\Delta G^\neq_{(1)}$. The second step loss of $H^+$ from the $sp^3$ carbon restores aromaticity, is highly exothermic, and has a much smaller barrier $\Delta G^\neq_{(2)}$. Therefore, $\Delta G^\neq_{(1)}$ controls the reaction rate.

Since the transition state of the rate-determining step closely resembles the arenium ion, any substituent $S$ that stabilizes the arenium ion lowers $\Delta G^\neq_{(1)}$ and makes the reaction **faster** than benzene. Any substituent $S$ that destabilizes the arenium ion raises $\Delta G^\neq_{(1)}$ and makes the reaction **slower** than benzene.

$$
\text{C}_6\text{H}_5\text{S} + E^+ \xrightarrow{\text{slow (RDS)}} [\text{Arenium ion}]^+ \xrightarrow{\text{fast } (-H^+)} \text{S–C}_6\text{H}_4\text{–E}
$$

```mermaid
flowchart LR
    A["Substituted Benzene (S–C6H5) + E+"] --> B{"Substituent S Effect"}
    B -->|"Electron-releasing (stabilizes arenium ion)"| C["Lower activation barrier: Faster than benzene"]
    B -->|"Electron-withdrawing (destabilizes arenium ion)"| D["Higher activation barrier: Slower than benzene"]
```

## Classification of Substituent Groups

Substituents are classified by two criteria: whether they **activate** (speed up) or **deactivate** (slow down) the ring relative to hydrogen, and whether they direct incoming electrophiles to the **ortho/para** or **meta** positions.

![Resonance stabilization of the arenium ion intermediate by an ortho/para-directing group](content/jee/chemistry/aromatic-compounds/assets/eas-para-directors.webp)
*Figure: Stabilization of the arenium ion intermediate when an electrophile attacks para to an electron-donating substituent.*

Before reading the table, notice a clear pattern:
- **Ortho/para directors** are mostly electron-releasing groups (by $+R$ resonance or $+I$/hyperconjugation), because when $E^+$ attacks ortho or para to $S$, one of the arenium ion resonance structures places the positive charge directly on the carbon bearing $S$, where $S$ can help stabilize it.
- **Halogens** ($-\text{F}, -\text{Cl}, -\text{Br}, -\text{I}$) are a special case: their strong electron-attracting inductive effect ($-I$) withdraws electron density overall and **deactivates** the ring, yet their lone-pair resonance donation ($+R$) is stronger at the time of electrophilic attack at the ortho and para positions, making them **ortho/para directors**.
- **Meta directors** are electron-withdrawing groups that destabilize ortho/para arenium ions more severely than meta arenium ions (because ortho/para attack places a positive charge right next to the electron-withdrawing group), leaving the meta pathway as the least unfavorable route.

| Reactivity Class | Directing Effect | Substituent Groups | Key Electronic Reason |
| :--- | :--- | :--- | :--- |
| **Strongly activating** | Ortho / para | $-\text{NH}_2, -\text{NHR}, -\text{NR}_2, -\text{OH}, -\text{OR}$ | Strong $+R$ lone-pair donation into the ring |
| **Moderately activating** | Ortho / para | $-\text{NHCOR}, -\text{OCOR}$ | Lone pair on N or O donates by $+R$, tempered by adjacent $\text{C}=\text{O}$ |
| **Weakly activating** | Ortho / para | $-\text{R}, -\text{Ar}, -\text{CH}=\text{CR}_2$ | Electron-releasing $+I$ / hyperconjugation (for alkyl groups) or $\pi$-conjugation |
| **Weakly deactivating** | Ortho / para | $-\text{F}, -\text{Cl}, -\text{Br}, -\text{I}$ | $-I$ deactivates overall; $+R$ directs $o/p$ during attack |
| **Moderately deactivating** | Meta | $-\text{CHO}, -\text{COR}, -\text{COOR}, -\text{COOH}, -\text{COCl}$ | Carbonyl carbon withdraws electrons by $-I$ and $-R$ |
| **Strongly deactivating** | Meta | $-\text{CN}, -\text{SO}_3\text{H}, -\text{NO}_2, -\text{NH}_3^+, -\text{NH}_2\text{R}^+, -\text{NHR}_2^+, -\text{NR}_3^+$ | Powerful $-I$ and/or $-R$ withdrawal (full positive charge on N in ammonium ions) |

### Alkylbenzene Reactivity Trend (Hyperconjugation)

Among weakly activating alkyl substituents, the reactivity toward electrophilic substitution decreases as the number of $\alpha$-hydrogens decreases:

$$
\text{C}_6\text{H}_5\text{CH}_3 > \text{C}_6\text{H}_5\text{CH}_2\text{CH}_3 > \text{C}_6\text{H}_5\text{CH(CH}_3)_2 > \text{C}_6\text{H}_5\text{C(CH}_3)_3
$$

The $-\text{CH}_3$, $-\text{CH}_2\text{CH}_3$, $-\text{CH(CH}_3)_2$, and $-\text{C(CH}_3)_3$ groups have $3, 2, 1,$ and $0$ $\alpha$-hydrogens, respectively. More $\alpha$-hydrogens produce stronger hyperconjugation, making the benzene ring more electron-rich and easier for an electrophile to attack.

## Electrophilic Substitution in Pyridine

Heterocyclic aromatic compounds replace one or more ring carbons with a heteroatom such as nitrogen, oxygen, or sulfur. **Pyridine** is a six-membered **benzenoid heteroaromatic** compound in which the nitrogen atom's non-bonding lone pair sits in an $sp^2$ orbital separated from the aromatic $6\pi$-electron system.

![Resonance structures for electrophilic aromatic substitution on pyridine](assets/pyridine-eas.webp)
*Figure: Resonance structures of intermediates in electrophilic aromatic substitution of pyridine.*

Because nitrogen is more electronegative than carbon, it pulls electron density away from the ring carbons. As a result, pyridine is **much less reactive than benzene** toward electrophilic substitution.

Where does electrophilic attack occur when pyridine does react? Let us compare attack at **position 3** (meta to N) versus **position 4** (para to N) by inspecting the resonance structures of their arenium-type intermediates:

- **Attack at position 3 (structures 3a–3d):** The positive charge is delocalized over carbons C2, C4, and C6. In all contributing structures, the nitrogen atom keeps a complete octet (filled valence).
- **Attack at position 4 (structures 4a–4d):** One of the resonance structures (**4b**) places the positive charge directly on the ring nitrogen atom, leaving **nitrogen with an unfilled valence** (an incomplete octet and only two bonds/one lone pair pattern in that contributing form).

Because structure **4b** is highly unfavorable, the intermediate from position-4 attack is much less stable than the intermediate from position-3 attack. Consequently, electrophilic substitution in pyridine occurs selectively at **position 3**.

## Side-Chain Reactions of Alkylbenzenes

Alkylbenzenes such as toluene ($\text{C}_6\text{H}_5\text{CH}_3$) and ethylbenzene ($\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3$) have two reactive regions: the aromatic ring and the alkyl side chain. Under ionic/Lewis-acid conditions, the ring undergoes EAS; under **light ($h\nu$) or heat**, or with **strong oxidizing agents**, the side chain reacts selectively at the **benzylic position** (the carbon directly attached to the benzene ring).

### Benzylic Free-Radical Halogenation

Side-chain halogenation follows a free-radical chain mechanism similar to alkanes. It is commonly carried out using **N-bromosuccinimide (NBS)** in $\text{CCl}_4$ under light ($h\nu$), or with $\text{Br}_2$ or $\text{Cl}_2$ in the presence of light and heat.

For toluene with NBS:

$$
\text{C}_6\text{H}_5\text{CH}_3 + \text{NBS} \xrightarrow{h\nu,\; \text{CCl}_4} \text{C}_6\text{H}_5\text{CH}_2\text{Br} \text{ (Benzyl bromide)}
$$

When ethylbenzene reacts with $\text{Br}_2$ under heat and light, two monobrominated products are conceivable:
- **Pathway I (benzylic attack):** Forms 1-bromo-1-phenylethane ($\text{C}_6\text{H}_5\text{CH(Br)CH}_3$) via a **benzyl free radical**.
- **Pathway II (terminal methyl attack):** Forms 2-bromo-1-phenylethane ($\text{C}_6\text{H}_5\text{CH}_2\text{CH}_2\text{Br}$) via a **primary ($1^\circ$) free radical**.

In practice, **only Product (I)** is obtained. Similarly, ethylbenzene with $\text{Cl}_2$ and light gives 1-chloroethylbenzene as the main product.

Why is benzylic radical formation so strongly favored? Because the odd electron on the benzylic carbon is delocalized into the benzene ring by resonance. From bond dissociation energy data, the **benzyl free radical is stabilized by $19\text{ kcal/mol}$** relative to a primary ($1^\circ$) free radical (its C–H bond dissociation energy is $19\text{ kcal/mol}$ lower).

The overall **stability order of free radicals** is:

$$
\text{Benzyl} > \text{Allyl} > 3^\circ > 2^\circ > 1^\circ > \text{CH}_3 > \text{Vinyl}
$$

With excess $\text{Cl}_2$ under light and heat, toluene undergoes stepwise benzylic chlorination to benzyl chloride ($\text{C}_6\text{H}_5\text{CH}_2\text{Cl}$), benzal chloride ($\text{C}_6\text{H}_5\text{CHCl}_2$), and benzotrichloride ($\text{C}_6\text{H}_5\text{CCl}_3$). Treating each with aqueous $\text{NaOH}$ hydrolyzes the C–Cl bonds:

$$
\text{C}_6\text{H}_5\text{CH}_2\text{Cl} \xrightarrow{\text{aq. NaOH}} \text{C}_6\text{H}_5\text{CH}_2\text{OH} \text{ (Benzyl alcohol)}
$$

$$
\text{C}_6\text{H}_5\text{CHCl}_2 \xrightarrow{\text{aq. NaOH}} \text{C}_6\text{H}_5\text{CHO} \text{ (Benzaldehyde)}
$$

$$
\text{C}_6\text{H}_5\text{CCl}_3 \xrightarrow{\text{aq. NaOH}} \text{C}_6\text{H}_5\text{COOH} \text{ (Benzoic acid)}
$$

### Oxidation of Side Chains

Although the benzene ring itself resists oxidation, an alkyl side chain attached to the ring is oxidized to a carboxylic acid group ($-\text{COOH}$) upon **prolonged heating with $\text{KMnO}_4$**.

$$
\text{C}_6\text{H}_5\text{R} \xrightarrow{\text{KMnO}_4,\; \Delta \text{ (prolonged)}} \text{C}_6\text{H}_5\text{COOH}
$$

This reaction is also a classic diagnostic test for substitution patterns: if an unknown dialkylbenzene gives **phthalic acid** (benzene-1,2-dicarboxylic acid) on heating with $\text{KMnO}_4$, the original compound must be an **ortho-disubstituted** benzene.

**Crucial requirement:** Side-chain oxidation with $\text{KMnO}_4$ requires at least one **benzylic hydrogen**. Therefore, tert-butylbenzene ($\text{C}_6\text{H}_5\text{C(CH}_3)_3$), which has zero benzylic hydrogens, gives **no reaction** with $\text{KMnO}_4$.

## Worked Examples on Preparation and Reactions of Toluene

### Example 1: Preparing Toluene from Aliphatic Hydrocarbons (Aromatization)

**Idea / Strategy:** Unbranched alkanes with 6 to 10 carbons undergo catalytic reforming (dehydrogenation and cyclization) over $\text{Cr}_2\text{O}_3/\text{Al}_2\text{O}_3$ at $500^\circ\text{C}$ to form aromatic hydrocarbons. Count the carbons needed for toluene ($\text{C}_7\text{H}_8$).

**Step 1:** Choose the 7-carbon straight-chain alkane, $n$-heptane ($\text{CH}_3(\text{CH}_2)_5\text{CH}_3$).

**Step 2:** Heat $n$-heptane over $\text{Cr}_2\text{O}_3/\text{Al}_2\text{O}_3$ at $500^\circ\text{C}$ to cyclize and dehydrogenate it into toluene and hydrogen gas:

$$
\text{CH}_3(\text{CH}_2)_5\text{CH}_3 \xrightarrow{\text{Cr}_2\text{O}_3/\text{Al}_2\text{O}_3,\; 500^\circ\text{C}} \text{C}_6\text{H}_5\text{CH}_3 + 4\text{H}_2
$$

*(Note: Toluene can also be prepared from toluic acid, cresol, or toluene sulfonic acid.)*

### Example 2: Converting Toluene Back to Benzene via Oxidation and Decarboxylation

**Idea / Strategy:** Use prolonged $\text{KMnO}_4$ oxidation to convert the methyl side chain into a $-\text{COOH}$ group, then remove the carboxyl group as carbonate using soda lime and heat.

**Step 1:** Heat toluene ($\text{C}_6\text{H}_5\text{CH}_3$) with $\text{KMnO}_4$ to oxidize the side chain to benzoic acid ($A$):

$$
\text{C}_6\text{H}_5\text{CH}_3 \xrightarrow{\text{KMnO}_4,\; \Delta} \text{C}_6\text{H}_5\text{COOH}
$$

**Step 2:** Heat benzoic acid ($A$) with soda lime to carry out decarboxylation, yielding benzene ($B$):

$$
\text{C}_6\text{H}_5\text{COOH} \xrightarrow{\text{Soda lime},\; \Delta} \text{C}_6\text{H}_6
$$

### Example 3: Exhaustive Side-Chain Chlorination of Toluene Followed by Aqueous Base

**Idea / Strategy:** Under light ($h\nu$) and heat, $\text{Cl}_2$ substitutes all three benzylic hydrogens on toluene via free-radical intermediates. Aqueous $\text{NaOH}$ then hydrolyzes the trihalide to a carboxylic acid.

**Step 1:** Stepwise free-radical chlorination of toluene in the presence of light and heat replaces all three benzylic hydrogens:

$$
\text{C}_6\text{H}_5\text{CH}_3 \xrightarrow{\text{Cl}_2,\; h\nu} \text{C}_6\text{H}_5\text{CH}_2\text{Cl} \xrightarrow{\text{Cl}_2,\; h\nu} \text{C}_6\text{H}_5\text{CHCl}_2 \xrightarrow{\text{Cl}_2,\; h\nu} \text{C}_6\text{H}_5\text{CCl}_3
$$

**Step 2:** Treatment of benzotrichloride ($\text{C}_6\text{H}_5\text{CCl}_3$) with aqueous $\text{NaOH}$ replaces the three chlorines with hydroxyl groups, which immediately lose water to form benzoic acid (isolated as benzoate in base, or benzoic acid):

$$
\text{C}_6\text{H}_5\text{CCl}_3 \xrightarrow{\text{aq. NaOH}} \text{C}_6\text{H}_5\text{COOH}
$$

### Example 4: Selective Monobromination of Ethylbenzene

**Idea / Strategy:** Under light and heat, $\text{Br}_2$ abstracts the hydrogen that produces the most stable free radical intermediate.

**Step 1:** Compare the two possible radicals from ethylbenzene ($\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3$):
- Benzylic abstraction gives $\text{C}_6\text{H}_5\dot{\text{C}}\text{HCH}_3$ (a benzyl-type radical, stabilized by $19\text{ kcal/mol}$ over a $1^\circ$ radical).
- Terminal abstraction gives $\text{C}_6\text{H}_5\text{CH}_2\dot{\text{C}}\text{H}_2$ (a primary radical).

**Step 2:** Because the benzyl radical is much more stable, reaction proceeds exclusively through the benzylic pathway to give 1-bromo-1-phenylethane:

$$
\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3 + \text{Br}_2 \xrightarrow{\text{Heat, light}} \text{C}_6\text{H}_5\text{CH(Br)CH}_3 + \text{HBr}
$$

## Quick Formula Summary

| Quantity | Formula / Relation | Meaning / Units |
| :--- | :--- | :--- |
| **EAS Activation Barrier** | $\Delta G^\neq_{(1)} \gg \Delta G^\neq_{(2)}$ | Arenium ion formation is the rate-determining step |
| **Alkylbenzene EAS Reactivity** | $\text{PhCH}_3 > \text{PhEt} > \text{Ph}i\text{-Pr} > \text{Ph}t\text{-Bu}$ | Follows number of $\alpha$-hydrogens ($3 > 2 > 1 > 0$) |
| **Free-Radical Stability** | $\text{Benzyl} > \text{Allyl} > 3^\circ > 2^\circ > 1^\circ > \text{CH}_3 > \text{Vinyl}$ | Determined from bond dissociation energy data |
| **Benzylic Radical Stabilization** | $19\text{ kcal/mol}$ | Stabilization of benzyl radical over a $1^\circ$ radical |
| **Side-Chain Oxidation** | $\text{Ar–R} \xrightarrow{\text{KMnO}_4,\; \Delta} \text{Ar–COOH}$ | Requires at least one benzylic hydrogen |

## Common Mistakes and JEE Traps

- **Trap 1: Thinking halogens are meta directors because they are deactivating.**
  - **Wrong:** $-\text{Cl}$ deactivates the ring, so it must direct to the meta position.
  - **Right:** $-\text{Cl}$ is **weakly deactivating** (due to $-I$) **AND ortho/para directing** (due to $+R$ lone-pair donation at the time of attack).

- **Trap 2: Expecting tert-butylbenzene to oxidize with $\text{KMnO}_4$.**
  - **Wrong:** Every alkylbenzene gives benzoic acid on prolonged heating with $\text{KMnO}_4$.
  - **Right:** $\text{C}_6\text{H}_5\text{C(CH}_3)_3$ has **no benzylic hydrogen**, so it gives **no reaction** with $\text{KMnO}_4$.

- **Trap 3: Confusing ring halogenation ($\text{FeBr}_3$/dark) with side-chain halogenation ($h\nu$/heat).**
  - **Wrong:** Treating ethylbenzene with $\text{Br}_2$ in light and heat gives $o$- and $p$-bromoethylbenzene.
  - **Right:** Light and heat trigger **free-radical side-chain substitution** at the benzylic carbon, giving 1-bromo-1-phenylethane.

- **Trap 4: Assuming Friedel–Crafts alkylation works on aniline ($-\text{NH}_2$).**
  - **Wrong:** $-\text{NH}_2$ is strongly activating, so aniline reacts rapidly in Friedel–Crafts alkylation.
  - **Right:** $-\text{NH}_2$ forms an **anilinium complex** with $\text{AlCl}_3$ that is strongly electron-withdrawing and **meta directing**, so Friedel–Crafts alkylation fails.

## Quick Check (Try It Yourself)

1. Arrange the following in decreasing order of reactivity toward electrophilic aromatic substitution: $\text{C}_6\text{H}_5\text{CH}_3$, $\text{C}_6\text{H}_5\text{C(CH}_3)_3$, $\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3$, $\text{C}_6\text{H}_5\text{CH(CH}_3)_2$.

<details>
<summary>Show Answer & Explanation</summary>

The decreasing order of reactivity is:

$$
\text{C}_6\text{H}_5\text{CH}_3 > \text{C}_6\text{H}_5\text{CH}_2\text{CH}_3 > \text{C}_6\text{H}_5\text{CH(CH}_3)_2 > \text{C}_6\text{H}_5\text{C(CH}_3)_3
$$

The $-\text{CH}_3$, $-\text{CH}_2\text{CH}_3$, $-\text{CH(CH}_3)_2$, and $-\text{C(CH}_3)_3$ groups have $3, 2, 1,$ and $0$ $\alpha$-hydrogens, respectively. More $\alpha$-hydrogens lead to stronger hyperconjugation, making the benzene ring more electron-rich and more reactive toward electrophiles.

</details>

2. Why does electrophilic substitution in pyridine occur at position 3 rather than position 4?

<details>
<summary>Show Answer & Explanation</summary>

Attack at position 4 gives resonance structures **4a–4d**, where structure **4b** leaves the nitrogen atom with an **unfilled valence** (an unfavorable, high-energy situation). Attack at position 3 gives resonance structures **3a–3d**, none of which leave nitrogen with an unfilled valence, making the position-3 intermediate more stable.

</details>

3. What product is obtained when toluene is heated with excess $\text{Cl}_2$ in the presence of light and heat, followed by treatment with aqueous $\text{NaOH}$?

<details>
<summary>Show Answer & Explanation</summary>

**Benzoic acid** ($\text{C}_6\text{H}_5\text{COOH}$) is obtained. Prolonged chlorination of toluene in light and heat replaces all three benzylic hydrogens to form benzotrichloride ($\text{C}_6\text{H}_5\text{CCl}_3$), which hydrolyzes in aqueous $\text{NaOH}$ to benzoic acid.

</details>

