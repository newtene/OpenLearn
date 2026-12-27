## Introduction

Why does boron trifluoride ($BF_3$) stay as a single, discrete molecule while aluminium trichloride ($AlCl_3$) pairs up into $Al_2Cl_6$, and why does lead prefer a $+2$ charge even though carbon in the very same group almost always forms $+4$ compounds? Understanding these apparent contradictions is the key to mastering Group 13 and Group 14 chemistry.

Think of an electron-deficient atom like a small shopkeeper who is short on cash. There are two ways to cover the deficit: either a neighbouring supplier with extra cash shares some credit back across the counter (**back bonding**), or two shopkeepers pool their resources to share a single storeroom (**dimerisation**). Meanwhile, heavier atoms at the bottom of the periodic table have an inner "vault" of $d$ and $f$ electrons that shield the nucleus poorly, locking their outermost $s$ electrons away from bonding (**inert pair effect**).

Before diving in, you should be comfortable with basic valence-shell electron configurations ($ns^2np^1$ for Group 13 and $ns^2np^2$ for Group 14), Lewis acid-base definitions, and $sp^2$/$sp^3$ hybridisation.

---

## Back Bonding

Back bonding is a special type of $\pi$-coordinate bonding in which one atom in a molecule donates a lone pair of electrons into a vacant orbital of an adjacent atom, and that lone pair becomes delocalised over the whole molecule.

### Essential Conditions for Back Bonding

For back bonding to occur between two bonded atoms in a molecule, three conditions must be met simultaneously:

1. **Lone pair donor:** One atom must possess at least one lone pair of electrons to donate.
2. **Vacant orbital acceptor:** The other atom must have a vacant orbital of compatible symmetry to accept the lone pair.
3. **2nd-period requirement:** At least one of the two atoms (either the donor or the acceptor) must belong to the 2nd period, because effective sideways $\pi$-overlap requires compact orbitals.

### Effects of Back Bonding on Molecular Properties

When back bonding operates, it can alter several fundamental properties of the molecule (note that in some cases a given property may change, while in others it may remain unchanged):

| Property | Effect of Back Bonding |
| :--- | :--- |
| **Bond length** | Decreases due to partial double-bond character |
| **Central atom hybridisation** | May change (for example, $sp^3 \to sp^2$) |
| **Bond angle** | May remain the same or increase |
| **Acidic / basic nature** | Lewis acidity of the acceptor decreases; basicity of the donor decreases |
| **Regular geometry** | May change if hybridisation changes |

```mermaid
flowchart TD
    A["Adjacent Donor (lone pair) + Acceptor (vacant orbital)"] --> B{"At least one atom from 2nd period?"}
    B -- "Yes" --> C["Sideways pi-coordinate back bonding occurs"]
    B -- "No" --> D["Negligible back bonding"]
    C --> E["Bond order increases, bond length decreases"]
    C --> F["Electron deficiency reduced (lower Lewis acidity)"]
    C --> G["Donor lone pair delocalised (lower basicity, possible sp3 to sp2 shift)"]
```

### p-pi to p-pi Back Bonding and Boron Trihalides

When both the filled donor orbital and the vacant acceptor orbital are $p$ orbitals, the interaction is called $p\pi\text{--}p\pi$ back bonding. Because orbital size increases down a group, the sideways overlap becomes weaker as the principal quantum number increases. Thus, the strength of $p\pi\text{--}p\pi$ back bonding follows the order:

![Resonance structures of boron trifluoride showing partial double-bond character across the three B-F bonds](assets/bf3-resonance.webp)
*Figure: Resonance structures of BF3 resulting from back bonding, giving each B-F bond a bond order of 1.33.*

$$
2p\text{--}2p > 2p\text{--}3p > 2p\text{--}4p > 2p\text{--}5p
$$

In $BF_3$, boron has an empty $2p$ orbital (acceptor) and each fluorine has filled $2p$ orbitals (donor). Fluorine donates a lone pair into boron's vacant $2p$ orbital, creating three equivalent resonance structures with partial double-bond character. The bond order of each $B\text{--}F$ bond becomes:

$$
\text{Bond Order} = \frac{1 + 1 + 2}{3} = 1.33
$$

Because back bonding compensates for boron's electron deficiency, $BF_3$ does not form a dimer.

In the boron trihalide series ($BF_3, BCl_3, BBr_3, BI_3$), one might naively expect $BF_3$ to be the strongest Lewis acid because fluorine is the most electronegative halogen. However, $2p\text{--}2p$ back bonding in $BF_3$ is much stronger than $2p\text{--}3p$ in $BCl_3$, $2p\text{--}4p$ in $BBr_3$, and $2p\text{--}5p$ in $BI_3$. Stronger back bonding fills boron's vacant $2p$ orbital more effectively, reducing its appetite for external lone pairs. Therefore, the Lewis acidic strength order is:

$$
BF_3 < BCl_3 < BBr_3 < BI_3
$$

### Example 1: Comparing B-F Bond Length in BF3 and BF4-

**Idea / Strategy:** Check whether back bonding is present in each species, determine the hybridisation state and percent $s$-character of boron, and compare the resulting bond orders to rank the bond lengths.

1. **Analyse $BF_3$:** Boron has 3 bond pairs and 0 lone pairs, so its hybridisation is $sp^2$ ($33.33\%$ $s$-character). It has a vacant $2p$ orbital, allowing $2p\pi\text{--}2p\pi$ back bonding from fluorine. This gives a $B\text{--}F$ bond order of $1.33$.
2. **Analyse $BF_4^-$:** Boron forms 4 $\sigma$-bonds with no lone pairs, so its hybridisation is $sp^3$ ($25\%$ $s$-character). All valence orbitals on boron are occupied, so there is no vacant orbital for back bonding. The $B\text{--}F$ bond order is $1.0$.
3. **Compare bond order and bond length:** Higher bond order and higher $s$-character both pull the atoms closer together.

$$
\text{Bond Order: } BF_3 > BF_4^- \implies \text{Bond Length: } BF_3 < BF_4^-
$$

### p-pi to d-pi Back Bonding

Back bonding can also occur when a 2nd-period atom donates a $2p$ lone pair into a vacant $3d$ orbital of a 3rd-period atom ($2p\pi\text{--}3d\pi$ back bonding). This dramatically changes the shape and basicity of nitrogen compounds.

### Example 2: Comparing Basicity of N(CH3)3 and N(SiH3)3

**Idea / Strategy:** Compare the availability of the nitrogen lone pair by checking whether the attached group ($-CH_3$ or $-SiH_3$) has a vacant orbital capable of accepting electron density from nitrogen.

1. **Examine $N(CH_3)_3$:** Carbon belongs to the 2nd period and already has 4 bonds, so it has no vacant orbital. No $p\pi\text{--}p\pi$ back bonding occurs. Nitrogen remains $sp^3$ hybridised with a **pyramidal** shape, and its lone pair stays localised on nitrogen, readily available for donation.
2. **Examine $N(SiH_3)_3$:** Silicon belongs to the 3rd period and possesses vacant $3d$ orbitals. Nitrogen donates its $2p$ lone pair into the vacant $3d$ orbitals of silicon via $2p\pi\text{--}3d\pi$ back bonding. As a result, nitrogen adopts $sp^2$ hybridisation with a **trigonal planar** geometry, and its lone pair is delocalised and unavailable for donation.
3. **Conclusion:** Because a Lewis base must donate a lone pair, $N(CH_3)_3$ is significantly more basic than $N(SiH_3)_3$.

| Feature | $N(CH_3)_3$ | $N(SiH_3)_3$ |
| :--- | :--- | :--- |
| **Vacant orbital on attached atom** | Absent in C | Present ($3d$) in Si |
| **Back bonding** | None | $p\pi\text{--}d\pi$ ($2p\pi\text{--}3d\pi$) |
| **Nitrogen hybridisation** | $sp^3$ | $sp^2$ |
| **Molecular shape** | Pyramidal | Trigonal planar |
| **Relative basicity** | More basic (lone pair available) | Less basic (lone pair delocalised) |

---

## Inert Pair Effect

In $p$-block elements, the stability of the lower oxidation state (two units less than the group oxidation state) increases as we descend a group. This phenomenon is called the **inert pair effect**.

Why does it happen? As we move down Group 13 and Group 14, inner $d$ and $f$ subshells are filled before the valence $ns$ and $np$ orbitals. Because inner $d$ and $f$ electrons provide a **poor shielding effect**, the increased effective nuclear charge ($Z_{\text{eff}}$) pulls the valence $ns^2$ electrons tightly toward the nucleus. This restricts the $ns^2$ electrons from participating in bond formation, leaving only the $np$ electrons available for bonding.

### Oxidation States and Stability in Group 13 and Group 14

The table below lists the common oxidation states observed across Group 13 ($ns^2np^1$) and Group 14 ($ns^2np^2$):

| Group 13 Element | Oxidation States | Group 14 Element | Oxidation States |
| :--- | :--- | :--- | :--- |
| $B$ | $+3$ | $C$ | $+4$ |
| $Al$ | $+3$ | $Si$ | $+4$ |
| $Ga$ | $+3, +1$ | $Ge$ | $+4, +2$ |
| $In$ | $+3, +1$ | $Sn$ | $+4, +2$ |
| $Tl$ | $+3, +1$ | $Pb$ | $+4, +2$ |

Due to the inert pair effect, the lower oxidation state becomes progressively more stable down each group:

$$
\text{Group 13 (+1 stability): } Tl^+ > In^+ > Ga^+
$$

$$
\text{Group 14 (+2 stability): } Pb^{2+} > Sn^{2+} > Ge^{2+}
$$

For thallium ($Tl$), the $+1$ state is predominant while the $+3$ state is highly oxidising. Similarly, for lead ($Pb$), the $+2$ state is stable while the $+4$ state acts as a strong oxidising agent.

### Example 3: Why PbCl4 Is Stable at Room Temperature Whereas PbI4 Does Not Exist

**Idea / Strategy:** Compare the oxidising power of $Pb(IV)$ driven by the inert pair effect against the reducing ability of the halide ions ($Cl^-$ vs $I^-$).

1. **Tendency of $Pb(IV)$ to reduce:** Due to the inert pair effect, $Pb(+4)$ is much less stable than $Pb(+2)$, making $Pb(IV)$ a very strong oxidant that readily accepts two electrons:

$$
Pb(IV) + 2e^- \longrightarrow Pb(II)
$$

2. **Reducing ability of halide ions:** Down Group 17, halide ions become larger and lose electrons more easily, so their reducing ability follows the order:

$$
I^- > Br^- > Cl^-
$$

3. **Combine both effects:** Chloride ($Cl^-$) is a weak reducing agent and cannot reduce $Pb^{4+}$ to $Pb^{2+}$ at room temperature, so $PbCl_4$ is stable. In contrast, iodide ($I^-$) is a strong reducing agent that immediately reduces $Pb^{4+}$ to $Pb^{2+}$ (while $I^-$ is oxidised to $I_2$), preventing $PbI_4$ from existing.

---

## Dimerisation and Polymerisation

Electron-deficient molecules that cannot satisfy their octet through intramolecular back bonding often achieve stability by pairing up (**dimerisation**) or linking into long chains (**polymerisation**). This occurs through two distinct bridging mechanisms:

1. **By banana bond ($3C\text{--}2e^-$ bond / electron-deficient bond):** Examples include $B_2H_6$, $(BeH_2)_2$, and $(BeH_2)_n$.
2. **By coordinate bond ($3C\text{--}4e^-$ bond):** Examples include $Al_2Cl_6$, $(BeCl_2)_2$, and $(BeCl_2)_n$.

### 3C-2e- (Banana Bond) Dimerisation and Polymerisation

In **diborane ($B_2H_6$)**, each boron atom uses $sp^3$ hybrid orbitals. Of the four $sp^3$ orbitals on each boron, three contain one electron and one is empty.

![2D structural diagram of diborane B2H6 showing terminal and bridging B-H bond lengths and angles](assets/diborane-dimensions.webp)
*Figure: Structure of diborane (B2H6) showing shorter, wider-angled terminal B-H bonds and longer, narrower-angled bridging B-H-B bonds.*

- **Terminal bonds:** Four regular $2C\text{--}2e^-$ $B\text{--}H_t$ bonds lie in a single plane along with the two boron atoms.
- **Bridge bonds:** Two $3C\text{--}2e^-$ $B\text{--}H_b\text{--}B$ banana bonds are formed by the overlap of one $sp^3$ orbital from each boron with the $1s$ orbital of a bridging hydrogen. These two bridging hydrogens lie in a plane **perpendicular** to the plane of the four terminal hydrogens.

Because each bridge bond shares only 2 electrons across 3 centres, $B_2H_6$ remains an electron-deficient molecule and acts as a Lewis acid. Comparing the geometry of the bridging bonds (angle $\alpha$, length $x$) and terminal bonds (angle $\beta$, length $y$) gives:

$$
\text{Bond Angle: } \alpha (97^\circ) < \beta (120^\circ)
$$

$$
\text{Bond Length: } x (134\text{ pm}) > y (119\text{ pm})
$$

When diborane undergoes substitution, **only the 4 terminal hydrogens** are substituted:

$$
B_2H_6 + 4CH_3Cl \longrightarrow B_2H_2(CH_3)_4 + 4HCl
$$

Diborane also undergoes cleavage reactions with Lewis bases ($L$) to form adducts, and with ammonia to yield an ionic species that converts to borazine on heating:

$$
B_2H_6 + 2NMe_3 \longrightarrow 2BH_3(NMe_3)
$$

$$
3B_2H_6 + 6NH_3 \longrightarrow 3[BH_2(NH_3)_2]^+[BH_4]^- \xrightarrow{T > 200^\circ\text{C}} 2B_3N_3H_6 + 12H_2
$$

Beryllium hydride ($BeH_2$) also uses $3C\text{--}2e^-$ banana bonds, but its structure depends on its physical state:
- **$(BeH_2)_2$ (vapour state dimer):** $Be$ is $sp^2$ hybridised, the molecule is **planar**, and it remains electron-deficient.
- **$(BeH_2)_n$ (solid state polymer):** $Be$ is $sp^3$ hybridised, the chain is **non-planar**, and it remains electron-deficient.

### 3C-4e- (Coordinate Bond) Dimerisation and Polymerisation

When the bridging atom has lone pairs (such as $Cl$), it can donate a lone pair to the vacant orbital of the neighbouring metal atom, forming a $3C\text{--}4e^-$ coordinate bridge.

- **$Al_2Cl_6$ (dimer of $AlCl_3$ in liquid or solid state):** Each $Al$ is $sp^3$ hybridised, making the dimer **non-planar** with a **complete octet** around each $Al$ atom. Just as in diborane, the bridging $Cl\text{--}Al\text{--}Cl$ angle is smaller than the terminal angle, and the bridging $Al\text{--}Cl$ bond is longer than the terminal bond:

$$
\text{Bond Angle: } \alpha (79^\circ) < \beta (118^\circ), \quad \angle Al\text{--}Cl\text{--}Al = 101^\circ
$$

$$
\text{Bond Length: } x (221\text{ pm}) > y (206\text{ pm})
$$

- **$(BeCl_2)_2$ (vapour state dimer):** $Be$ is $sp^2$ hybridised, **planar**, and still **electron-deficient**.
- **$(BeCl_2)_n$ (solid state polymer):** $Be$ is $sp^3$ hybridised, **non-planar**, and achieves a **complete octet**.

### Comparison of Dimer and Polymer Structures

| Species | State / Form | Bridge Type | Hybridisation | Planarity | Octet Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $B_2H_6$ | Dimer | $3C\text{--}2e^-$ | $sp^3$ | Non-planar (perpendicular $H_b$) | Electron-deficient |
| $(BeH_2)_2$ | Vapour dimer | $3C\text{--}2e^-$ | $sp^2$ | Planar | Electron-deficient |
| $(BeH_2)_n$ | Solid polymer | $3C\text{--}2e^-$ | $sp^3$ | Non-planar | Electron-deficient |
| $Al_2Cl_6$ | Liquid/solid dimer | $3C\text{--}4e^-$ | $sp^3$ | Non-planar | Octet complete |
| $(BeCl_2)_2$ | Vapour dimer | $3C\text{--}4e^-$ | $sp^2$ | Planar | Electron-deficient |
| $(BeCl_2)_n$ | Solid polymer | $3C\text{--}4e^-$ | $sp^3$ | Non-planar | Octet complete |

### Why Certain Molecules Do Not Dimerise (or Dimerise Differently)

Not every electron-deficient halide forms a halogen-bridged dimer:
1. **$BCl_3, BBr_3, BI_3$:** Do not form dimers because of the small size of boron combined with the large size of the halogen atoms, which creates severe steric repulsion.
2. **$BF_3$:** Cannot form a dimer because intramolecular $2p\pi\text{--}2p\pi$ back bonding already compensates for boron's electron deficiency.
3. **$AlF_3$:** Cannot form a covalent dimer because of its ionic nature.
4. **$RCOOH$ (carboxylic acids):** Form dimers not by $3C\text{--}2e^-$ or coordinate bonds, but by intermolecular hydrogen bonding.

---

## Quick Formula Summary

| Quantity / Trend | Order / Value | Meaning / Context |
| :--- | :--- | :--- |
| $p\pi\text{--}p\pi$ back bonding strength | $2p\text{--}2p > 2p\text{--}3p > 2p\text{--}4p > 2p\text{--}5p$ | Stronger overlap between smaller orbitals |
| $BF_3$ bond order | $\text{B.O.} = 1.33$ | Partial double-bond character from back bonding |
| Boron trihalide Lewis acidity | $BF_3 < BCl_3 < BBr_3 < BI_3$ | Weakest back bonding gives strongest Lewis acid |
| Group 13 (+1) stability | $Tl^+ > In^+ > Ga^+$ | Inert pair effect increases down the group |
| Group 14 (+2) stability | $Pb^{2+} > Sn^{2+} > Ge^{2+}$ | Inert pair effect increases down the group |
| Halide reducing ability | $I^- > Br^- > Cl^-$ | Explains why $PbI_4$ does not exist |
| $B_2H_6$ bond angles & lengths | $\alpha (97^\circ) < \beta (120^\circ)$; $x (134\text{ pm}) > y (119\text{ pm})$ | Bridging ($x, \alpha$) vs terminal ($y, \beta$) |
| $Al_2Cl_6$ bond angles & lengths | $\alpha (79^\circ) < \beta (118^\circ)$; $x (221\text{ pm}) > y (206\text{ pm})$ | Bridging ($x, \alpha$) vs terminal ($y, \beta$) |

---

## Common Mistakes and JEE Traps

1. **Trap: Ranking $BF_3$ as the strongest Lewis acid based on electronegativity.**
   - **Wrong:** Thinking $F$ is most electronegative, so $BF_3$ pulls electrons hardest and is the strongest Lewis acid.
   - **Right:** Strong $2p\pi\text{--}2p\pi$ back bonding in $BF_3$ fills boron's vacant $2p$ orbital, making $BF_3$ the *weakest* Lewis acid among boron trihalides ($BF_3 < BCl_3 < BBr_3 < BI_3$).

2. **Trap: Assuming $N(SiH_3)_3$ has the same pyramidal geometry as $N(CH_3)_3$.**
   - **Wrong:** Counting 3 bond pairs + 1 lone pair on nitrogen in $N(SiH_3)_3$ and calling it $sp^3$ pyramidal.
   - **Right:** The lone pair on nitrogen delocalises into silicon's vacant $3d$ orbital via $2p\pi\text{--}3d\pi$ back bonding, changing nitrogen to $sp^2$ **trigonal planar** and sharply lowering its basicity.

3. **Trap: Substituting bridging hydrogens in $B_2H_6$.**
   - **Wrong:** Assuming all 6 hydrogens in $B_2H_6$ can be substituted by $-CH_3$ groups.
   - **Right:** Only the 4 terminal $2C\text{--}2e^-$ hydrogens undergo substitution ($B_2H_6 + 4CH_3Cl \to B_2H_2(CH_3)_4 + 4HCl$); the 2 bridging $3C\text{--}2e^-$ hydrogens remain intact.

4. **Trap: Confusing $(BeCl_2)_2$ with $(BeCl_2)_n$ or $Al_2Cl_6$.**
   - **Wrong:** Thinking $(BeCl_2)_2$ in the vapour state has a complete octet and is $sp^3$ non-planar.
   - **Right:** Vapour-phase $(BeCl_2)_2$ is $sp^2$, planar, and still electron-deficient; only solid-state $(BeCl_2)_n$ and $Al_2Cl_6$ are $sp^3$, non-planar, and octet-complete.

---

## Quick Check (Try It Yourself)

1. Why is the $B\text{--}F$ bond length shorter in $BF_3$ than in $BF_4^-$?

<details>
<summary>Show Answer & Explanation</summary>

In $BF_3$, $2p\pi\text{--}2p\pi$ back bonding gives a partial double bond ($\text{B.O.} = 1.33$) and boron is $sp^2$ hybridised ($33.33\%$ $s$-character). In $BF_4^-$, boron has no vacant orbital for back bonding ($\text{B.O.} = 1.0$) and is $sp^3$ hybridised ($25\%$ $s$-character). Higher bond order and higher $s$-character both shorten the $B\text{--}F$ bond in $BF_3$.

</details>

2. Arrange $Ge^{2+}, Sn^{2+}, Pb^{2+}$ in increasing order of stability and explain the trend.

<details>
<summary>Show Answer & Explanation</summary>

The increasing order of stability is:

$$Ge^{2+} < Sn^{2+} < Pb^{2+}$$

Down Group 14, inner $d$ and $f$ orbitals shield the nucleus poorly, so the increased effective nuclear charge holds the valence $ns^2$ electrons tightly (inert pair effect). Only the $np^2$ electrons participate in bonding, making the $+2$ oxidation state progressively more stable down the group.

</details>

3. In $B_2H_6$, how many $2C\text{--}2e^-$ bonds and $3C\text{--}2e^-$ bonds are present, and how many hydrogens lie in the same plane as the two boron atoms?

<details>
<summary>Show Answer & Explanation</summary>

$B_2H_6$ contains **4** $2C\text{--}2e^-$ terminal $B\text{--}H$ bonds and **2** $3C\text{--}2e^-$ bridging $B\text{--}H\text{--}B$ banana bonds. All **4 terminal hydrogen atoms** lie in the same plane as the two boron atoms, while the 2 bridging hydrogen atoms lie above and below this plane in a perpendicular plane.

</details>

