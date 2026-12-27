## Introduction

Every organic chemical reaction is a story of electrons on the move. Before new bonds can form, existing covalent bonds must break, and the way those bonds break and how electrons shift across a molecule determines which reactive intermediates appear and which products ultimately form. Understanding bond fission, reaction intermediates, and electronic displacement effects gives you the foundational toolkit for predicting reactivity and stability across all of organic chemistry.

Think of a covalent bond like a shared rope in a tug-of-war between two atoms. If both atoms pull with equal strength under the right conditions, the rope snaps cleanly down the middle and each side keeps its half. If one atom pulls much harder in a supportive environment, it walks away with the entire rope, leaving the other empty-handed.

**Prerequisites:** Basic familiarity with covalent bonding, electronegativity, valence electrons, Lewis structures, and atomic orbital hybridization ($sp^2$ and $sp^3$).

---

## Classification of Electronic Displacement Effects (EDE)

When electrons shift within a molecule, the resulting redistribution of electron density is called an **Electronic Displacement Effect (EDE)**. These effects fall into two broad categories depending on whether they exist permanently in the molecule's ground state or appear only when an attacking reagent approaches.

```mermaid
flowchart TD
    EDE["Electronic Displacement Effects (EDE)"] --> Perm["Permanent Polarization Effects"]
    EDE --> Temp["Temporary Polarization Effects<br/>(Operate only under reagent influence)"]
    Perm --> I["Inductive Effect (I-effect)<br/>Displacement of sigma electrons"]
    Perm --> R["Resonance / Mesomeric Effect (R/M-effect)<br/>Displacement of pi / p electrons"]
    Perm --> H["Hyperconjugation Effect (H-effect)<br/>Displacement of sigma electrons into p-orbital"]
    Perm --> F["Field Effect (F-effect)"]
    Temp --> E["Electromeric Effect (E-effect)<br/>Complete shift of pi electrons"]
    Temp --> In["Inductomeric Effect (In-effect)<br/>Complete shift of sigma electrons"]
```

### Permanent Polarization Effects

Permanent effects are built into the structure of the molecule and operate continuously, even in the absence of any external reagent:

1. **Inductive Effect ($I$-effect):** Partial displacement of $\sigma$ electrons along a carbon chain due to an electronegativity difference. It is a permanent, weak, distance-dependent effect (using the $\text{C}-\text{H}$ bond as the reference) that is practically observed only up to the $\text{C}_3$ atom, with roughly $10\%$ of the effect transferred to each successive atom.
2. **Resonance / Mesomeric Effect ($R/M$-effect):** Delocalization (displacement) of $\pi$ or $p$-orbital electrons across a conjugated, planar system.
3. **Hyperconjugation Effect ($H$-effect):** Delocalization of $\sigma$ electrons (such as from an $\alpha$-$\text{C}-\text{H}$ bond) into an adjacent $p$-orbital, also known as $\sigma$-$\pi$ conjugation or no-bond resonance.
4. **Field Effect ($F$-effect):** A permanent through-space electrostatic polarization effect.

### Temporary Polarization Effects

Temporary effects operate **only under the influence of an attacking reagent** and vanish as soon as the reagent is removed:

1. **Electromeric Effect ($E$-effect):** Complete transfer of a shared $\pi$-electron pair to one of the doubly or triply bonded atoms under the influence of a reagent (for example, $\text{CH}_2=\text{CH}_2$ reacting with $\text{H}^+$ to form $\text{CH}_2^+-\text{CH}_3$).
2. **Inductomeric Effect ($\text{In}$-effect):** Complete shift of $\sigma$ electrons under the influence of an approaching reagent (such as polarization of a $\text{C}-\text{C}$ $\sigma$ bond in the presence of a polarizing reagent).

---

## Bond Fission

No organic reaction can occur without breaking and forming covalent bonds. Any covalent bond $\text{A}-\text{B}$ can cleave in two distinct ways depending on the reaction medium and conditions.

### Homolytic Bond Breaking

When the two shared bonding electrons are **equally distributed** between the two bonded atoms, each atom retains one unpaired electron, producing electrically neutral intermediates called **free radicals**:

![Diagram showing homolytic bond cleavage of a Cl2 molecule into two chlorine free radicals](assets/homolytic-cleavage-cl2.webp)
*Figure: Homolytic bond cleavage of Cl2 distributes one bonding electron to each chlorine atom, forming two neutral chlorine free radicals.*

$$
\text{A}-\text{B} \longrightarrow \text{A}^\bullet + \text{B}^\bullet \quad (\text{Free radicals})
$$

- **Favorable Conditions:** Homolytic cleavage takes place in the **gas phase** or in a **non-polar solvent** (often initiated by heat $\Delta$ or light $h\nu$).
- **Bond Energy:** Bond energy is defined as the minimum energy required to break a bond via homolytic cleavage.

Because a more stable free radical is easier to form, less energy is needed to break the bond that produces it. Therefore, bond energy is inversely proportional to the stability of the free radical obtained:

$$
\text{Bond Energy} \propto \frac{1}{\text{Stability of free radical obtained}}
$$

### Heterolytic Bond Breaking

When the shared electron pair is **unequally transferred** to one of the two bonded atoms, **charged intermediates** (a cation and an anion) are formed:

![Diagram showing heterolytic bond cleavage where both bonding electrons move to one atom](assets/heterolytic-cleavage.webp)
*Figure: Heterolytic bond cleavage transfers the entire bonding electron pair to one atom, generating a positively charged cation and a negatively charged anion.*

$$
\text{A}-\text{B} \longrightarrow \text{A}^+ + \text{B}^-
$$

- **Favorable Conditions:** Heterolytic cleavage takes place in a **polar solvent** (such as $\text{H}_2\text{O}$), which stabilizes the resulting positive and negative ions.

---

## Worked Examples on Bond Cleavage

### Example 1: Predicting Homolytic vs. Heterolytic Cleavage in Simple Bonds

**Idea / Strategy:** Check both the bond type and the reaction medium. Polar solvents like $\text{H}_2\text{O}$ favor heterolytic cleavage into ions, whereas gas-phase heating ($\Delta$) or light ($h\nu$) without a polar ionic pathway favors homolytic cleavage into radicals.

1. **(i) $\text{Cl}_2$ heated in $\text{H}_2\text{O}$:**
   Because water is a polar solvent, $\text{Cl}_2$ undergoes heterolytic cleavage to form charged ions:

   

$$
\text{Cl}-\text{Cl} \xrightarrow{\Delta,\ \text{H}_2\text{O}} \text{Cl}^+ + \text{Cl}^-
$$

2. **(ii) $\text{O}-\text{O}$ bond on heating ($\Delta$):**
   Without a polar solvent, thermal cleavage distributes the bonding electrons equally, giving neutral oxygen free radicals:

   

$$
\text{O}-\text{O} \xrightarrow{\Delta} \text{O}^\bullet + \text{O}^\bullet
$$

3. **(iii) $\text{I}-\text{D}$ in $\text{H}_2\text{O}$:**
   In the polar solvent $\text{H}_2\text{O}$, heterolytic cleavage occurs. Because iodine ($\text{I}$) is more electronegative than deuterium ($\text{D}$), iodine takes both bonding electrons:

   

$$
\text{I}-\text{D} \xrightarrow{\text{H}_2\text{O}} \text{D}^+ + \text{I}^-
$$

4. **(iv) $\text{Br}_2$ in the presence of light ($h\nu$):**
   Irradiation with light ($h\nu$) triggers homolytic bond breaking into neutral bromine free radicals:

   

$$
\text{Br}-\text{Br} \xrightarrow{h\nu} \text{Br}^\bullet + \text{Br}^\bullet
$$

### Example 2: Competing Conditions in $\text{Cl}_2$ and $\text{HCl}$ Cleavage

**Idea / Strategy:** Pay close attention to whether light ($h\nu$), an aqueous medium, or prolonged gas-phase heating is specified, as the same bond can break differently under different conditions.

1. **(v) $\text{Cl}_2$ with $h\nu$ in $\text{H}_2\text{O}$:**
   In the presence of light ($h\nu$), homolytic cleavage dominates to generate chlorine free radicals:

   

$$
\text{Cl}_2 \xrightarrow{h\nu,\ \text{H}_2\text{O}} \text{Cl}^\bullet + \text{Cl}^\bullet
$$

2. **(vi) $\text{H}-\text{Cl}$ in $\text{H}_2\text{O}$:**
   In aqueous solution, the polar $\text{H}-\text{Cl}$ bond undergoes heterolytic cleavage into hydrated ions:

   

$$
\text{H}-\text{Cl} \xrightarrow{\text{H}_2\text{O}} \text{H}^+_{(\text{aq})} + \text{Cl}^-_{(\text{aq})}
$$

3. **(ix) $\text{H}-\text{Cl}_{(\text{g})}$ on heating ($\Delta$) and prolonged heating:**
   In the gas phase, heating first causes homolytic cleavage into radicals; however, on prolonged heating, ions are formed:

   

$$
\text{H}-\text{Cl}_{(\text{g})} \xrightarrow{\Delta} \text{H}^\bullet_{(\text{g})} + \text{Cl}^\bullet_{(\text{g})} \xrightarrow{\text{prolonged heating}} \text{H}^+ + \text{Cl}^-
$$

### Example 3: Reactivity of $\text{NH}_3$ vs. $\text{CH}_4$ with $\text{H}^+_{(\text{aq})}$

**Idea / Strategy:** An electron-deficient proton $\text{H}^+_{(\text{aq})}$ requires an electron pair (such as a lone pair) to form a new bond.

1. **(vii) $\text{NH}_3 + \text{H}^+_{(\text{aq})}$:**
   Ammonia has a lone pair on nitrogen and acts as a base, accepting $\text{H}^+$ to form the ammonium ion:

   

$$
\text{NH}_3 + \text{H}^+_{(\text{aq})} \longrightarrow {\text{NH}_4}^+_{(\text{aq})}
$$

2. **(viii) $\text{CH}_4 + \text{H}^+_{(\text{aq})}$:**
   Methane has neither a lone pair nor a $\pi$ bond to donate to $\text{H}^+_{(\text{aq})}$, so **no reaction** occurs.

---

## Comparison of Reaction Intermediates

**Reaction intermediates** are short-lived, highly unstable species formed between reactants and products during a chemical reaction. When a carbon-containing bond breaks, three primary carbon intermediates can arise: a **carbocation** ($^+\text{CH}_3$), a **carbanion** ($^-\text{CH}_3$), and a **carbon free radical** ($^\bullet\text{CH}_3$).

Before comparing their numbers, think about what each intermediate is missing or carrying:
- $^+\text{CH}_3$ has lost an electron pair's share, leaving an empty $p$ orbital ($6e^-$) and a planar $sp^2$ geometry ($120^\circ$).
- $^-\text{CH}_3$ keeps the extra electron pair as a lone pair ($8e^-$), giving it a pyramidal $sp^3$ geometry ($107^\circ$) like $\text{NH}_3$.
- $^\bullet\text{CH}_3$ retains one unpaired electron ($7e^-$), remaining $sp^2$ hybridized with a bond angle of $108^\circ$.

| Property | Carbocation ($^+\text{CH}_3$) | Carbanion ($^-\text{CH}_3$) | Carbon Free Radical ($^\bullet\text{CH}_3$) |
| :--- | :--- | :--- | :--- |
| Stability | Highly unstable | Highly unstable | Highly unstable |
| Octet Status | Incomplete octet ($6e^-$) | Complete octet ($8e^-$) | Incomplete octet ($7e^-$) |
| Lewis Nature | Lewis acid | Lewis base | Neither |
| Bond Pairs | $3$ | $3$ | $3$ |
| Unpaired Electrons ($n$) | $0$ | $0$ | $1$ |
| Lone Pairs | $0$ | $1$ | $0$ |
| Magnetic Moment ($\mu = \sqrt{n(n+2)}$) | $0$ | $0$ | $\sqrt{3}$ |
| Spin Multiplicity ($2\|s\| + 1$) | $1$ | $1$ | $2$ |
| Hybridization | $sp^2$ | $sp^3$ | $sp^2$ |
| Bond Angle | $120^\circ$ | $107^\circ$ | $108^\circ$ |

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Bond Energy Trend | $\text{Bond Energy} \propto \frac{1}{\text{Stability of free radical obtained}}$ | Stronger stability of the resulting radical means lower homolytic bond energy |
| Magnetic Moment | $\mu = \sqrt{n(n+2)}$ | $n$ = number of unpaired electrons; $\mu$ in Bohr Magnetons ($\text{BM}$) |
| Spin Multiplicity | $\text{Spin Multiplicity} = 2\|s\| + 1$ | $s$ = total electron spin ($\|s\| = 0$ for $n=0$; $\|s\| = \frac{1}{2}$ for $n=1$) |

---

## Common Mistakes and JEE Traps

1. **Confusing temporary and permanent EDEs:**
   - **Wrong:** Treating the Electromeric ($E$) effect or Inductomeric ($\text{In}$) effect as permanent properties of an isolated molecule.
   - **Right:** Only $I$, $R/M$, $H$, and $F$ effects are permanent. Both $E$ and $\text{In}$ effects are **temporary** and operate **only in the presence of an attacking reagent**, vanishing once the reagent is removed.

2. **Misidentifying the octet and Lewis nature of a carbon free radical:**
   - **Wrong:** Assuming $^\bullet\text{CH}_3$ has $8$ valence electrons or acts as a Lewis acid like $^+\text{CH}_3$.
   - **Right:** $^\bullet\text{CH}_3$ has an **incomplete octet ($7e^-$)**, $1$ unpaired electron, $0$ lone pairs, and is classified as **neither** a Lewis acid nor a Lewis base.

3. **Mixing up hybridization and bond angles of intermediates:**
   - **Wrong:** Assigning $sp^3$ hybridization to $^\bullet\text{CH}_3$ or assuming $^-\text{CH}_3$ has a $109.5^\circ$ angle.
   - **Right:** $^+\text{CH}_3$ is $sp^2$ ($120^\circ$), $^-\text{CH}_3$ is $sp^3$ ($107^\circ$), and $^\bullet\text{CH}_3$ is $sp^2$ ($108^\circ$).

4. **Forgetting solvent vs. light/heat conditions in bond fission:**
   - **Wrong:** Assuming $\text{Cl}_2$ in $\text{H}_2\text{O}$ always cleaves heterolytically even under $h\nu$.
   - **Right:** $\text{Cl}_2$ with $\Delta$ in $\text{H}_2\text{O}$ gives $\text{Cl}^+ + \text{Cl}^-$, whereas $\text{Cl}_2$ with $h\nu$ in $\text{H}_2\text{O}$ gives $\text{Cl}^\bullet + \text{Cl}^\bullet$.

---

## Quick Check (Try It Yourself)

1. Classify each of the following as a **permanent** or **temporary** electronic displacement effect: (a) Hyperconjugation ($H$-effect), (b) Electromeric ($E$-effect), (c) Inductomeric ($\text{In}$-effect), and (d) Field ($F$-effect).

<details>
<summary>Show Answer & Explanation</summary>

- (a) Hyperconjugation ($H$-effect): **Permanent** polarization effect.
- (b) Electromeric ($E$-effect): **Temporary** polarization effect (operates only under reagent influence).
- (c) Inductomeric ($\text{In}$-effect): **Temporary** polarization effect (operates only under reagent influence).
- (d) Field ($F$-effect): **Permanent** polarization effect.

</details>

2. Predict the products and type of bond cleavage when (a) $\text{O}-\text{O}$ is heated ($\Delta$) and (b) $\text{I}-\text{D}$ is placed in $\text{H}_2\text{O}$.

<details>
<summary>Show Answer & Explanation</summary>

- (a) $\text{O}-\text{O} \xrightarrow{\Delta} \text{O}^\bullet + \text{O}^\bullet$ (**homolytic** cleavage forming neutral free radicals).
- (b) $\text{I}-\text{D} \xrightarrow{\text{H}_2\text{O}} \text{D}^+ + \text{I}^-$ (**heterolytic** cleavage in a polar solvent, with the bonding electron pair transferring to the more electronegative iodine atom).

</details>

3. Compare the magnetic moment ($\mu = \sqrt{n(n+2)}$) and spin multiplicity ($2|s|+1$) of $^+\text{CH}_3$, $^-\text{CH}_3$, and $^\bullet\text{CH}_3$.

<details>
<summary>Show Answer & Explanation</summary>

- $^+\text{CH}_3$: $n = 0$ unpaired electrons, so $\mu = 0$ and spin multiplicity $= 2(0) + 1 = 1$.
- $^-\text{CH}_3$: $n = 0$ unpaired electrons, so $\mu = 0$ and spin multiplicity $= 2(0) + 1 = 1$.
- $^\bullet\text{CH}_3$: $n = 1$ unpaired electron, so:

$$
\mu = \sqrt{1(1+2)} = \sqrt{3}
$$

and spin multiplicity $= 2\left(\frac{1}{2}\right) + 1 = 2$.

</details>

