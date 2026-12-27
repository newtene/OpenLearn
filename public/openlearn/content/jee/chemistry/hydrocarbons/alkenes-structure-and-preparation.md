## Introduction

Look around your room: the plastic bottle on your desk, the insulation around your phone charger, and even the ripening agents in fruits all trace back to a single family of molecules **alkenes**. Among them, ethylene (ethene) is the largest-volume industrial organic compound, polymerized to make polyethylene and a wide variety of everyday consumer and industrial chemicals.

Imagine two people shaking hands versus holding *both* hands. A single handshake lets each person twist and turn freely, but clasping both hands locks them face-to-face you cannot twist without breaking a grip. In organic chemistry, a carbon-carbon single bond ($\sigma$ bond) rotates freely, whereas a carbon-carbon double bond ($C=C$) locks the two carbons and their attached atoms into a flat plane. That extra bond the $\pi$ bond is both the source of this rigidity and the reason alkenes are far more chemically reactive than alkanes.

Before diving in, make sure you are comfortable with basic carbon valency (carbon forms four bonds), $sp^3$ vs $sp^2$ hybridization, and the idea of carbocations and leaving groups.

---

## Structure and Bonding in Alkenes

Alkenes are unsaturated hydrocarbons containing at least one carbon-carbon double bond ($C=C$). They are historically called **olefins** (from *olefiant gas*, meaning "oil-forming gas") because ethene, the simplest member of the series, reacts with halogens to form an oily liquid substance.

To understand why alkenes behave the way they do, think of the double bond as two different kinds of glue: a strong, head-on $\sigma$ bond that holds the carbon skeleton together, and a softer, side-to-side $\pi$ bond whose electrons sit exposed above and below the molecular plane. Because those $\pi$ electrons are held further from the carbon nuclei, they are easier for incoming reagents to attack.

| Property (Ethene / General Alkene) | Value / Description |
| :--- | :--- |
| General Formula (one double bond) | $C_nH_{2n}$ |
| Hybridization of $C=C$ carbons | $sp^2$ |
| $C=C$ Bond Length (in ethene) | $1.34\text{ \AA}$ |
| $C=C$ Bond Energy (in ethene) | $146\text{ kcal/mol}$ |
| Location of $\pi$-electron cloud | Above and below the plane of the $\sigma$-bonded skeleton |

### Conjugated, Cumulated, and Isolated Polyenes

When a hydrocarbon contains more than one double bond (a polyene or diene), the spacing between the double bonds dramatically changes its stability.

*   **Conjugated Dienes:** Two double bonds are in alternate positions, separated by exactly one single bond (e.g., $\text{buta-1,3-diene}$, $CH_2=CH-CH=CH_2$, and $\text{2-methylpenta-1,3-diene}$). Because the $p$ orbitals overlap across the entire chain, the $\pi$-electrons delocalize through resonance. For example, $\text{penta-1,3-diene}$ has three resonance contributing structures, which lowers its energy and increases stability.
*   **Cumulated Dienes:** Two double bonds sit on adjacent carbons sharing a central carbon atom (e.g., $\text{propa-1,2-diene}$, $CH_2=C=CH_2$, and $\text{buta-1,2-diene}$, $CH_2=C=CH-CH_3$).
*   **Isolated (Non-Conjugated) Dienes:** Two double bonds are separated by more than one single bond, meaning at least one $sp^3$ carbon sits between them (e.g., $\text{penta-1,4-diene}$, $CH_2=CH-CH_2-CH=CH_2$, and $\text{3-methylpenta-1,4-diene}$). In $\text{penta-1,4-diene}$, carbon $C_3$ breaks the $\pi$-conjugation, leaving only two contributing structures and making isolated dienes less stable than conjugated dienes.

---

## Preparation from Alkynes via Partial Hydrogenation

If you hydrogenate an alkyne ($R-C\equiv C-R'$) using standard metal catalysts such as $Pt$, $Pd$, or $Ni$ at $300^\circ\text{C}$, the reaction blows right past the alkene stage and gives a fully saturated alkane ($R-CH_2-CH_2-R'$). To stop cleanly at an alkene and control whether you get a *cis* or *trans* isomer you must choose the right stereospecific method.

![Comparison of alkyne reduction using Lindlar's catalyst versus sodium in liquid ammonia](assets/lindlar-vs-birch.webp)
*Figure: Stereospecific partial reduction of an internal alkyne: Lindlar's catalyst gives the cis-alkene, while Na in liquid NH₃ gives the trans-alkene.*

```mermaid
flowchart TD
    A["Internal Alkyne (R-C≡C-R')"] -->|"H₂, Lindlar's catalyst (Pd/CaCO₃ + quinoline) or Ni₂B (P-2)"| B["cis-Alkene (syn addition)"]
    A -->|"Na or Li in liquid NH₃ (Birch reduction)"| C["trans-Alkene (anti addition)"]
    A -->|"H₂ / Pt, Pd, or Ni (300 °C)"| D["Alkane (complete reduction)"]
```

### Lindlar's Catalyst and P-2 Catalyst (*cis*-Alkenes via *syn* Addition)

To stop at the *cis*-alkene, we deliberately "poison" (deactivate) the catalyst so it is strong enough to reduce the reactive triple bond, but too weak to reduce the resulting double bond.

*   **Lindlar's Catalyst:** Metallic palladium deposited on calcium carbonate ($Pd/CaCO_3$), conditioned with lead acetate and **quinoline**. Quinoline acts as a catalyst poison by occupying active sites on the metal surface, preventing further reduction to alkanes.
*   **P-2 Catalyst:** Nickel boride ($Ni_2B$), which achieves the same selective reduction.

**Mechanism (*syn* addition):** Both the alkyne and $H_2$ molecules undergo chemisorption onto the metal catalyst surface. Because the reactants lie close together on the same face of the metal, both hydrogen atoms attach to the same side of the $\pi$ bond (*syn* addition). The resulting *cis*-alkene then desorbs from the surface.

### Example 1: Partial Hydrogenation of 3-Hexyne with Lindlar's Catalyst

**Idea / Strategy:** Identify the internal alkyne and apply *syn* addition of $H_2$ across the triple bond using Lindlar's catalyst or $Ni_2B$ (P-2) so both ethyl groups end up on the same side.

$$
\text{CH}_3\text{CH}_2\text{ C}\equiv\text{C CH}_2\text{CH}_3 + \text{H}_2 \xrightarrow{\text{Pd/CaCO}_3\text{ (or Ni}_2\text{B, P-2)}} \text{(Z)-3-hexene (cis-3-hexene, 97\%)}
$$

Step 1: The triple bond of 3-hexyne and $H_2$ adsorb onto the poisoned $Pd/CaCO_3$ surface.

Step 2: Two hydrogen atoms add to the same face of the alkyne (*syn* addition), placing both $-CH_2CH_3$ groups on one side of the new double bond and both $-H$ atoms on the other, giving $(Z)$-3-hexene in $97\%$ yield.

### Birch Reduction (*trans*-Alkenes via *anti* Addition)

To obtain a *trans*-alkene ($\sim 100\%$ selectivity), we use an alkali metal ($Na$, $Li$, or $K$) dissolved in liquid ammonia ($\text{liq. } NH_3$). Here, there is no metal surface; instead, the metal dissolves to release **solvated electrons**:

$$
\text{Na (or Li, K)} + \text{liq. NH}_3 \longrightarrow \text{Na}^+ + e^- \text{ (solvated electron)}
$$

**Mechanism (Solvated Electron Radical-Anion Pathway):**

Step 1: A solvated electron adds to the alkyne ($R-C\equiv C-R$), breaking one $\pi$ bond to form a radical anion in which the two bulky $R$ groups orient *trans* to minimize repulsion.

Step 2: The carbanion site abstracts a proton ($H^+$) from a solvent ammonia molecule ($H-NH_2$), forming a *trans*-vinylic radical and $NH_2^-$.

Step 3: A second solvated electron transfers to the vinylic radical, converting it into a *trans*-vinylic carbanion.

Step 4: Protonation of this carbanion by a second $H_2N-H$ molecule yields the *trans*-alkene ($\sim 100\%$) along with $NaNH_2$.

**Crucial Limitation:** Birch reduction **does not work** on terminal alkynes ($R-C\equiv CH$). Terminal alkynes have an acidic $sp$-hybridized $C-H$ proton, so they react with $Na/NH_3$ to form a sodium acetylide salt instead:

$$
\text{CH}_3\text{ C}\equiv\text{CH} + \text{Na/NH}_3 \longrightarrow \text{CH}_3\text{ C}\equiv\text{C}^-\text{Na}^+ + [\text{H}]^+
$$

### Example 2: Birch Reduction of 3-Hexyne

**Idea / Strategy:** Because 3-hexyne is an internal alkyne, $Na/\text{liq. } NH_3$ performs a stereospecific *anti* addition of hydrogen via the radical-anion mechanism.

$$
\text{CH}_3\text{CH}_2\text{ C}\equiv\text{C CH}_2\text{CH}_3 \xrightarrow{\text{Na / NH}_3\text{ (l)}} \text{trans-3-hexene}
$$

---

## Dehydration of Alcohols

Alcohols ($R-OH$) can be converted into alkenes by heating ($\Delta$) with sulfuric acid ($H_2SO_4$), which removes a molecule of water ($H_2O$).

**Acid Concentration Note:** While $1^\circ$ alcohols require concentrated $H_2SO_4$, the dehydration of **$2^\circ$ and $3^\circ$ alcohols is best carried out using dilute $H_2SO_4$**. Alkenes formed from $2^\circ$ and $3^\circ$ alcohols have a strong tendency to polymerize under the influence of concentrated acid.

### Carbocation Mechanism and 1,2-Hydride Shift Rearrangement

Acid-catalyzed dehydration proceeds through a **carbocation (carbonium ion)** intermediate, which always seeks the most stable arrangement possible before losing a proton:

1.  **Protonation:** The alcohol's $-OH$ group accepts $H^+$ from the acid to form a good leaving group ($-OH_2^+$).
2.  **Loss of Water:** $H_2O$ leaves, generating a carbocation.
3.  **Rearrangement (1,2-Hydride Shift):** If a less stable $1^\circ$ carbocation is formed next to a $CH_2$ or $CH$ group, a hydrogen atom with its bonding pair of electrons ($H^-$) shifts to the adjacent positively charged carbon, creating a more stable $2^\circ$ (or $3^\circ$) carbocation.
4.  **Deprotonation:** A proton is eliminated from an adjacent carbon to form the $C=C$ double bond.

### Saytzeff's Rule and Regioselectivity

When an elimination reaction can produce two different alkenes, **Saytzeff's Rule** states that the alkene with the **maximum number of alkyl groups attached to the double-bonded carbons** (the more substituted alkene) will be formed in higher yield as the major product.

![Elimination reaction illustrating Saytzeff's rule favoring the more substituted alkene](assets/saytzeff-rule-svg.webp)
*Figure: Saytzeff's rule: elimination favors the alkene with the greater number of alkyl substituents on the double-bonded carbons.*

### Example 3: Acid-Catalyzed Dehydration of 2-Butanol and 1-Butanol

**Idea / Strategy:** Both 2-butanol and 1-butanol yield the same $2^\circ$ carbocation intermediate 2-butanol directly, and 1-butanol via a 1,2-hydride shift so both give 2-butene as the major Saytzeff product.

**Case A: 2-Butanol**

$$
\text{CH}_3\text{CH}_2\text{CH(OH)CH}_3 \xrightarrow{\text{H}_2\text{SO}_4, \Delta} \text{CH}_3\text{CH=CHCH}_3 \text{ (2-butene, 80\% major)} + \text{CH}_3\text{CH}_2\text{CH=CH}_2 \text{ (1-butene, 20\% minor)}
$$

**Case B: 1-Butanol (Step-by-Step)**

Step 1: Protonation of 1-butanol gives $\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{ OH}_2^+$.

Step 2: Loss of $H_2O$ forms the unstable $1^\circ$ carbocation $\text{CH}_3\text{CH}_2\text{CH}_2\text{ CH}_2^+$.

Step 3: A **1,2-hydride ion shift** from $C_2$ to $C_1$ rearranges the $1^\circ$ carbocation into the more stable $2^\circ$ carbocation $\text{CH}_3\text{CH}_2\text{ }\overset{+}{\text{C}}\text{H CH}_3$.

Step 4: Elimination of $H^+$ yields **2-butene ($80\%$, major)** by Saytzeff's rule and **1-butene ($20\%$, minor)**.

---

## Dehydrohalogenation of Alkyl Halides

Treating an alkyl halide ($R-CH_2-CH_2-X$) with a strong base such as **alcoholic $KOH$** ($\text{KOH(alc.)}, \Delta$) or **$NaNH_2$** removes $HX$ to form an alkene:

$$
\text{R CH}_2\text{ CH}_2\text{ X} \xrightarrow{\text{KOH(alc.)}, \Delta, -\text{HX}} \text{R CH=CH}_2
$$

### The E2 Synchronous Mechanism and Rate Law

Unlike alcohol dehydration, dehydrohalogenation with alcoholic $KOH$ or $NaNH_2$ is a **single-step, synchronous process** known as the **E2 mechanism** (bimolecular elimination). Removal of the $\beta$-proton by the base, formation of the $\pi$ bond between $C_\alpha$ and $C_\beta$, and departure of the leaving group $X^-$ all happen simultaneously without forming a carbocation intermediate.

![Synchronous E2 elimination mechanism showing simultaneous proton abstraction and leaving group departure](assets/e2-mechanism-svg.webp)
*Figure: The single-step synchronous E2 mechanism: base abstracts a β-proton as the π bond forms and the leaving group departs.*

Because both the substrate and the base participate in this single rate-determining step, the reaction follows second-order kinetics:

$$
\text{Rate} \propto [\text{Alkyl halide}][\text{Base}]
$$

For example, when 1-bromopropane reacts with ethoxide ion ($C_2H_5O^-$):

$$
\text{Rate} \propto [\text{CH}_3\text{CH}_2\text{CH}_2\text{Br}][\text{C}_2\text{H}_5\text{O}^-]
$$

### Reactivity Order and Saytzeff's Rule

*   **Alkyl group reactivity:** $3^\circ > 2^\circ > 1^\circ$ (more substituted alkenes form faster because the transition state is more stable).
*   **Leaving group (halogen) reactivity:** $I > Br > Cl > F$ (larger, weaker $C-X$ bonds break more easily).
*   **Regioselectivity:** Governed by **Saytzeff's Rule** the more substituted alkene is the major product.

### Example 4: Dehydrohalogenation of 1-Bromobutane and 2-Bromobutane

**Idea / Strategy:** Because E2 is synchronous and does not form a free carbocation, there is no carbocation rearrangement! Identify the $\beta$-hydrogens adjacent to the $C-Br$ carbon and apply Saytzeff's rule where multiple products are possible.

**Case A: 1-Bromobutane**

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{Br} \xrightarrow{\text{KOH(alc.)}} \text{CH}_3\text{CH}_2\text{CH=CH}_2 \text{ (1-butene)}
$$

Only $C_2$ has $\beta$-hydrogens, and no carbocation rearrangement occurs, so 1-butene is formed cleanly.

**Case B: 2-Bromobutane**

$$
\text{CH}_3\text{CH}_2\text{CH(Br)CH}_3 \xrightarrow{\text{KOH(alc.)}} \text{CH}_3\text{CH=CHCH}_3 \text{ (2-butene, major)} + \text{CH}_3\text{CH}_2\text{CH=CH}_2 \text{ (1-butene, minor)}
$$

Two $\beta$-carbons ($C_1$ and $C_3$) have hydrogens. Removing $H$ from $C_3$ gives 2-butene (two alkyl groups on the double bond), which is the major product by Saytzeff's rule.

---

## Dehalogenation of Geminal vs. Vicinal Dihalides

Dihalides are classified into two types based on where the two halogen atoms sit:
*   **Geminal (gem) dihalides:** Both halogens are attached to the **same** carbon atom.
*   **Vicinal dihalides:** The two halogens are attached to **adjacent** carbon atoms.

### Dehalogenation of Vicinal Dihalides

Removing both halogens ($X_2$) from a vicinal dihalide forms a $C=C$ double bond. This is achieved using either **$NaI$ in acetone** or **$Zn$ dust in acetic acid ($CH_3COOH$) or ethanol ($C_2H_5OH$)**. Both reagents proceed via an **E2 mechanism** and are **stereospecific *anti*-eliminations** (the two halogens must leave from opposite sides of the $C-C$ bond).

*   **With $Zn$ dust:** Zinc donates two electrons to one halogen, triggering $\pi$-bond formation and expelling the second halide to give $ZnBr_2$ as a byproduct.
*   **With $NaI$ in acetone:** $I^-$ attacks one halogen ($X$) to form $I-X$, while the $C-X$ bonding electrons shift to form the $C=C$ $\pi$ bond and expel the second $X^-$ ion.

### Dehalogenation of Geminal Dihalides

When a **geminal dihalide** is treated with $Zn$ dust, two molecules couple together to yield a **higher alkene** (with double the carbon count):

$$
\text{CH}_3\text{CHX}_2 + 2\text{Zn} + \text{X}_2\text{CHCH}_3 \longrightarrow \text{CH}_3\text{ CH=CH CH}_3 + 2\text{ZnX}_2
$$

### Example 5: Dehalogenation of 1,2-Dibromopropane and 2,3-Dibromobutane

**Idea / Strategy:** Check whether the halogens are on adjacent carbons (vicinal $\rightarrow$ same carbon skeleton alkene) or the same carbon (geminal $\rightarrow$ coupled higher alkene).

Step 1 (Vicinal with $Zn$ dust):

$$
\text{CH}_3\text{ CHBr CH}_2\text{Br} \xrightarrow{\text{Zn dust, CH}_3\text{COOH or C}_2\text{H}_5\text{OH}} \text{CH}_3\text{ CH=CH}_2 + \text{ZnBr}_2
$$

Step 2 (Vicinal with $NaI$ in acetone):

$$
\text{CH}_3\text{ CHBr CHBr CH}_3 \xrightarrow{\text{NaI / acetone}} \text{CH}_3\text{ CH=CH CH}_3
$$

Both reactions eliminate the two adjacent bromine atoms cleanly via *anti*-elimination to yield propene and 2-butene, respectively.

---

## Quick Formula Summary

| Quantity / Concept | Formula / Value | Meaning / Units |
| :--- | :--- | :--- |
| General formula of alkenes | $C_nH_{2n}$ | Hydrocarbon with one $C=C$ double bond |
| Ethene $C=C$ bond length | $1.34\text{ \AA}$ | Shorter than $C-C$ single bond due to $sp^2$ hybridization |
| Ethene $C=C$ bond energy | $146\text{ kcal/mol}$ | Energy required to break the $C=C$ double bond |
| E2 rate law | $\text{Rate} \propto [\text{R X}][\text{Base}]$ | Second-order kinetics for synchronous elimination |
| Alkyl halide E2 reactivity (alkyl) | $3^\circ > 2^\circ > 1^\circ$ | Faster elimination for more substituted halides |
| Alkyl halide E2 reactivity (halogen) | $I > Br > Cl > F$ | Better leaving group increases E2 rate |

---

## Common Mistakes and JEE Traps

1.  **Using Birch Reduction on Terminal Alkynes:**
    *   *Wrong:* Assuming $CH_3-C\equiv CH + Na/\text{liq. } NH_3$ gives propene.
    *   *Right:* Terminal alkynes have an acidic $H$ and react with $Na$ to form a sodium acetylide salt ($CH_3-C\equiv C^-Na^+$) instead of undergoing reduction.
2.  **Confusing 1-Butanol Dehydration with 1-Bromobutane Dehydrohalogenation:**
    *   *Wrong:* Thinking 1-butanol gives 1-butene as the major product, or 1-bromobutane gives 2-butene.
    *   *Right:* Dehydration of **1-butanol** forms a $1^\circ$ carbocation that undergoes a **1,2-hydride shift** to give **2-butene ($80\%$, major)**. Dehydrohalogenation of **1-bromobutane** with alcoholic $KOH$ proceeds via a synchronous **E2** mechanism (no carbocation), giving **1-butene**.
3.  **Using Concentrated $H_2SO_4$ for $2^\circ$ and $3^\circ$ Alcohols:**
    *   *Wrong:* Using concentrated $H_2SO_4$ for $2^\circ$ or $3^\circ$ alcohol dehydration.
    *   *Right:* Use **dilute $H_2SO_4$** for $2^\circ$ and $3^\circ$ alcohols because concentrated acid causes the resulting alkenes to polymerize.
4.  **Mixing Up Geminal vs. Vicinal Dihalide Products with $Zn$:**
    *   *Wrong:* Assuming a geminal dihalide gives an alkene with the same number of carbons.
    *   *Right:* Vicinal dihalides undergo intramolecular *anti*-elimination to keep the same carbon count, whereas geminal dihalides couple with $Zn$ to form a **higher alkene**.

---

## Quick Check (Try It Yourself)

1.  Which reagent converts 3-hexyne into $(Z)$-3-hexene ($97\%$ yield), and why does the reaction stop at the alkene stage?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $H_2$ with **Lindlar's catalyst** ($Pd/CaCO_3$ conditioned with lead acetate and quinoline) or **P-2 catalyst** ($Ni_2B$).

**Explanation:** Quinoline acts as a catalyst poison by occupying active sites on the palladium surface, deactivating it enough to stop the *syn* addition of $H_2$ at the *cis*-alkene ($(Z)$-3-hexene) stage without further reduction to hexane.

</details>

2.  Why does acid-catalyzed dehydration of 1-butanol ($CH_3CH_2CH_2CH_2OH$) yield 2-butene ($80\%$) as the major product instead of 1-butene?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Because the initially formed $1^\circ$ carbocation rearranges via a **1,2-hydride shift** into a more stable $2^\circ$ carbocation.

**Explanation:** Protonation and loss of $H_2O$ from 1-butanol produces $\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2^+$. A 1,2-hydride shift converts it into $\text{CH}_3\text{CH}_2\overset{+}{\text{C}}\text{HCH}_3$, which then loses $H^+$ according to **Saytzeff's rule** to give 2-butene ($80\%$) as the major product and 1-butene ($20\%$) as the minor product.

</details>

3.  Arrange the following alkyl halides in decreasing order of reactivity toward alcoholic $KOH$ (E2 elimination): 2-chlorobutane, 2-iodobutane, 2-bromobutane, 2-fluorobutane.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $\text{2-iodobutane} > \text{2-bromobutane} > \text{2-chlorobutane} > \text{2-fluorobutane}$.

**Explanation:** For a given alkyl group, the ease of dehydrohalogenation via the E2 mechanism follows the leaving-group order $I > Br > Cl > F$.

</details>

