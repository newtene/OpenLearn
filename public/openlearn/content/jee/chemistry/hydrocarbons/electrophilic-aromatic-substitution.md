## Introduction

Why does benzene a ring with three alternating double bonds refuse to undergo the simple addition reactions typical of alkenes, preferring instead to swap one of its hydrogens for an incoming group? The answer lies in its extraordinary **aromatic stability**. Preserving that closed loop of six delocalized $\pi$-electrons is so energetically favorable that benzene goes out of its way to restore the aromatic ring at the end of a reaction. **Electrophilic Aromatic Substitution (EAS)** is the master reaction class that allows chemists to functionalize benzene rings into nitrobenzene, aryl halides, sulphonic acids, alkylbenzenes, and aryl ketones the building blocks of pharmaceuticals, dyes, and polymers.

Think of an aromatic ring like a tightly knit, high-security VIP club of six $\pi$-electrons. An ordinary alkene is like a casual street market where passing reagents can easily break a $\pi$-bond and add across it. In benzene, however, an electron-seeking guest (an **electrophile**, $\mathrm{E^+}$) is first greeted at the door (forming a weak **$\pi$-complex**), briefly disrupts the club to form a temporary bond (the **arenium ion** or **$\sigma$-complex**), and then immediately restores the full six-electron club by ejecting a proton ($\mathrm{H^+}$).

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Hybridization ($sp^2$ vs. $sp^3$) and $\pi$-electron delocalization in benzene.
- Resonance structures and carbocation stability ($3^\circ > 2^\circ > 1^\circ$).
- Lewis acids and bases (electron-pair acceptors and donors).

---

## General Mechanism of Electrophilic Aromatic Substitution

Every standard electrophilic aromatic substitution follows a unified, multi-stage pathway. Before looking at the equations, notice the central trade-off: benzene must temporarily sacrifice its resonance energy to bond with the electrophile, and then rapidly recover that resonance energy by losing a proton.

![General arenium ion mechanism for electrophilic aromatic substitution showing sigma-complex resonance structures and deprotonation](content/jee/chemistry/aromatic-compounds/assets/arenium-ion-mechanism.webp)
*Figure: Two-step arenium ion (sigma-complex) mechanism for electrophilic aromatic substitution, showing resonance delocalization of the positive charge and fast deprotonation to restore aromaticity.*

### Step 0: Formation of the $\pi$-Complex (Charge-Transfer Complex)

Once an electrophile $\mathrm{E^+}$ is generated in the reaction mixture, it first enters into a weak interaction with the $\pi$-electron cloud of the benzene ring. This forms a **$\pi$-complex**, which is a donor–acceptor adduct where benzene acts as the electron donor and the electrophile acts as the acceptor. Such adducts are known as **charge-transfer complexes**. In the $\pi$-complex formed between benzene and molecular bromine ($\mathrm{Br_2}$), the halogen molecule sits centrally and **at right angles (perpendicular) to the plane of the benzene ring**.

### Step 1: Slow Formation of the Arenium Ion ($\sigma$-Complex)

In the first covalent step, the electrophile uses two electrons from benzene's six-electron $\pi$-system to form a $\sigma$-bond to one carbon atom of the ring. Because this carbon now forms four $\sigma$-bonds (to two ring carbons, one $\mathrm{H}$, and one $\mathrm{E}$), it changes hybridization from $sp^2$ to **$sp^3$** and no longer has an available $p$-orbital.

This interrupts the cyclic $\pi$-system, leaving only **five $sp^2$-hybridized carbons** with $p$-orbitals. The resulting cyclohexadienyl cation intermediate is called an **arenium ion** (or **$\sigma$-complex**). It is stabilized by **three contributing resonance structures**, which delocalize the positive charge onto the *ortho* and *para* carbons relative to the $sp^3$ carbon. A calculated electrostatic potential map of the arenium ion formed from bromine and benzene confirms this distribution of positive charge across the ring just as predicted by the three resonance structures.

$$
\mathrm{C_6H_6 + E-A \underset{k_{-1}}{\overset{k_1 \text{ (slow)}}{\rightleftharpoons}} [C_6H_6E]^+ + :A^-}
$$

### Step 2: Fast Deprotonation Regenerating the Aromatic Sextet

In the second step, a base present in the medium (such as $\mathrm{:A^-}$, the anion derived from the electrophile) removes the proton ($\mathrm{H^+}$) from the $sp^3$-hybridized carbon that bears $\mathrm{E}$. The two electrons from that $\mathrm{C-H}$ bond flow back into the ring's $\pi$-system. The $sp^3$ carbon rehybridizes back to **$sp^2$**, regenerating a substituted benzene derivative with six fully delocalized $\pi$-electrons (the **aromatic sextet**).

$$
\mathrm{[C_6H_6E]^+ + :A^- \xrightarrow{k_2 \text{ (fast)}} C_6H_5E + H-A}
$$

```mermaid
flowchart LR
    A["Benzene + E+"] -->|"Weak interaction"| B["pi-Complex (Charge-Transfer Complex)"]
    B -->|"Step 1: Slow (k1, RDS)"| C["Arenium Ion (sigma-Complex, sp3 C)"]
    C -->|"Step 2: Fast (k2, -H+)"| D["Substituted Benzene (Aromatic Sextet Restored)"]
```

### Free Energy Diagram

Experimental evidence confirms that the arenium ion is a **true intermediate** not a transition state meaning it sits in an energy valley between two transition states ($\mathrm{TS_1}$ and $\mathrm{TS_2}$).

- **Step 1 ($\Delta G_1^\neq$):** Highly **endothermic**, because the benzene ring loses its resonance stabilization energy when forming the $sp^3$ carbon. Consequently, $\Delta G_1^\neq$ is large and Step 1 is slow (the **rate-determining step**, RDS).
- **Step 2 ($\Delta G_2^\neq$):** Highly **exothermic**, because the ring regains its full aromatic resonance energy. Thus, $\Delta G_2^\neq$ is very small ($\Delta G_1^\neq \gg \Delta G_2^\neq$) and Step 2 is very fast.

---

## Nitration of Benzene

Nitration replaces a ring hydrogen with a nitro group ($-\mathrm{NO_2}$). Because benzene's $\pi$-cloud is not nucleophilic enough to attack $\mathrm{HNO_3}$ directly, a stronger acid or specialized reagent is needed to generate the active electrophile: the **nitronium ion** ($\mathrm{NO_2^+}$).

![Mechanism of aromatic nitration of benzene with nitric and sulphuric acids via the nitronium ion](assets/aromatic-nitration-mechanism.webp)
*Figure: Nitration of benzene: generation of the nitronium ion (NO2+) from HNO3 and H2SO4, followed by electrophilic attack and deprotonation to form nitrobenzene.*

### Nitrating Agents and Generation of $\mathrm{NO_2^+}$

Intuitively, to turn nitric acid ($\mathrm{HO-NO_2}$) into $\mathrm{NO_2^+}$, we must convert its poor $-\mathrm{OH}$ leaving group into a good leaving group ($\mathrm{H_2O}$) by protonating it with a stronger acid.

1. **Concentrated $\mathrm{HNO_3}$ + Concentrated $\mathrm{H_2SO_4}$ (Standard Mixed Acid):** $\mathrm{HNO_3}$ acts as a **base** toward $\mathrm{H_2SO_4}$:

$$
\mathrm{HO-NO_2 + H_2SO_4 \rightleftharpoons H_2\overset{+}{O}-NO_2 + HSO_4^-}
$$

$$
\mathrm{H_2\overset{+}{O}-NO_2 \rightleftharpoons NO_2^+ + H_2O}
$$

$$
\mathrm{H_2O + H_2SO_4 \rightleftharpoons H_3O^+ + HSO_4^-}
$$

Adding these steps gives the overall equilibrium:

$$
\mathrm{HNO_3 + 2H_2SO_4 \rightleftharpoons NO_2^+ + H_3O^+ + 2HSO_4^-}
$$

2. **Concentrated $\mathrm{HNO_3}$ alone:** One $\mathrm{HNO_3}$ molecule acts as a base and another as an acid, though the equilibrium lies heavily on the reactant side:

$$
\mathrm{2HNO_3 \rightleftharpoons NO_2^+ + NO_3^- + H_2O}
$$

3. **$\mathrm{N_2O_5}$ in $\mathrm{CCl_4}$ with $\mathrm{P_2O_5}$:** Used when strictly **anhydrous conditions** are required; $\mathrm{N_2O_5}$ undergoes spontaneous dissociation:

$$
\mathrm{N_2O_5 \rightleftharpoons NO_2^+ + NO_3^-}
$$

4. **Ethyl nitrate ($\mathrm{C_2H_5ONO_2}$):** Used to carry out nitration in an **alkaline medium**.
5. **$\mathrm{N_2O_4}$ and nitronium salts:** For **polycyclic hydrocarbons**, $\mathrm{N_2O_4}$ and preformed nitronium salts such as $\mathrm{NO_2^+ BF_4^-}$, $\mathrm{NO_2^+ PF_6^-}$, and $\mathrm{NO_2^+ SO_3^-}$ can be used directly.

Once $\mathrm{NO_2^+}$ is formed, it attacks benzene via the standard two-step arenium ion mechanism to yield **nitrobenzene** ($\mathrm{C_6H_5NO_2}$).

---

## Sulphonation of Benzene

Sulphonation introduces a sulphonic acid group ($-\mathrm{SO_3H}$) onto the aromatic ring. Unlike nitration and halogenation, sulphonation stands out for two unique kinetic features: it is **reversible**, and it exhibits a **kinetic isotope effect**.

### Reagents and Electrophile

Sulphonation is carried out using **concentrated $\mathrm{H_2SO_4}$**, **fuming $\mathrm{H_2SO_4}$ (oleum, $\mathrm{H_2S_2O_7}$, containing excess $\mathrm{SO_3}$)**, or **chlorosulphonic acid ($\mathrm{HSO_3Cl}$)**. In all cases, the active electrophile is **sulphur trioxide ($\mathrm{SO_3}$)**, either free or bound to a carrier (such as $\mathrm{SO_3 + H_3O^+}$ in $\mathrm{H_2SO_4}$, or $\mathrm{H_2S_2O_7}$). In concentrated sulphuric acid, $\mathrm{SO_3}$ is generated by self-protonation:

$$
\mathrm{2H_2SO_4 \rightleftharpoons HSO_4^- + H_3O^+ + SO_3}
$$

### Mechanism of Sulphonation

### Step I: Formation of the Zwitterionic $\sigma$-Complex

Neutral $\mathrm{SO_3}$ attacks the benzene ring reversibly (rate constants $k_1$ and $k_{-1}$) to form a $\sigma$-complex intermediate bearing $-\mathrm{H}$ and $-\mathrm{SO_3^-}$ on the $sp^3$ carbon.

$$
\mathrm{C_6H_6 + SO_3 \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} [C_6H_6(SO_3^-)]^+}
$$

### Step II: Deprotonation (Rate-Determining Step)

$\mathrm{HSO_4^-}$ removes the proton slowly, regenerating the aromatic ring as the benzenesulphonate anion ($\mathrm{C_6H_5SO_3^-}$) and $\mathrm{H_2SO_4}$.

$$
\mathrm{[C_6H_6(SO_3^-)]^+ + HSO_4^- \xrightarrow{\text{slow (RDS)}} C_6H_5SO_3^- + H_2SO_4}
$$

### Step III: Protonation of Benzenesulphonate

A fast proton transfer from $\mathrm{H_3O^+}$ yields benzenesulphonic acid ($\mathrm{C_6H_5SO_3H}$). Because aryl sulphonic acids are strong acids, the equilibrium in Step III lies to the left.

$$
\mathrm{C_6H_5SO_3^- + H_3O^+ \rightleftharpoons C_6H_5SO_3H + H_2O}
$$

### Potential Energy Diagram, Reversibility, and Kinetic Isotope Effect

Why is sulphonation reversible and sensitive to deuterium substitution, whereas nitration and halogenation are not?

In the potential energy diagram for sulphonation, the energy barriers on **either side** of the $\sigma$-complex intermediate are roughly of the **same magnitude**. Because $\Delta G_1^\neq \approx \Delta G_2^\neq$, the $\sigma$-complex can either cross over to the product or revert back to reactants accounting for the **reversibility** of sulphonation.

When benzene is replaced by **deuterated benzene ($\mathrm{C_6D_6}$)**:
- The barrier for Step I ($\sigma$-complex formation) remains unchanged.
- The barrier for Step II becomes **higher** (shown as a raised transition state curve) because it now requires cleaving a stronger $\mathrm{C-D}$ bond instead of a $\mathrm{C-H}$ bond.
- Consequently, the $\sigma$-complex reverts to reactants faster than it crosses over to product, causing a net decrease in the overall reaction rate. This **kinetic isotope effect** confirms that **Step II (loss of $\mathrm{H^+}$)** is the rate-determining step (RDS) in sulphonation. In contrast, for other EAS reactions, $\Delta G_1^\neq$ is much higher than $\Delta G_2^\neq$ even for a deuterated substrate, so no isotope effect is observed.

---

## Halogenation of Benzene

Halogenation replaces a ring hydrogen with a halogen atom ($\mathrm{Cl}$, $\mathrm{Br}$, or $\mathrm{I}$). The reaction conditions depend on the reactivity of the aromatic ring and the polarity of the solvent:
- **In polar solvents with very reactive aromatic compounds:** Molecular halogens ($\mathrm{X_2}$) themselves can act as electrophiles.
- **In nonpolar solvents (standard benzene halogenation):** A Lewis acid catalyst such as **$\mathrm{AlCl_3}$** or **$\mathrm{FeX_3}$** ($\mathrm{FeCl_3}$, $\mathrm{FeBr_3}$) is required.

The reactivity order of halogens toward EAS is:

$$
\mathrm{I_2 < Br_2 < Cl_2}
$$

### Mechanism (Chlorination as Representative)

### Step I: Polarization by the Lewis Acid

Chlorine reacts with anhydrous $\mathrm{AlCl_3}$ (or $\mathrm{FeCl_3}$) to form a polarized Lewis acid–base complex, $\mathrm{Cl_2-AlCl_3}$ ($\mathrm{Cl^{\delta+}-Cl^{\delta-}-AlCl_3}$). There is no significant evidence for free $\mathrm{Cl^+}$ ions; instead, the **complex itself** acts as the electrophile. The Lewis acid polarizes the halogen molecule and weakens the $\mathrm{Cl-Cl}$ bond, lowering the activation energy for $\sigma$-complex formation.

$$
\mathrm{Cl-Cl + AlCl_3 \rightleftharpoons \overset{\delta+}{Cl}-\overset{\delta-}{Cl}-AlCl_3}
$$

### Step II: Slow Formation of the Arenium Ion

The polarized complex attacks benzene to form the $\sigma$-complex and $\mathrm{AlCl_4^-}$.

### Step III: Fast Deprotonation

$\mathrm{AlCl_4^-}$ abstracts the proton from the $sp^3$ carbon, yielding chlorobenzene, $\mathrm{HCl}$, and regenerating the $\mathrm{AlCl_3}$ catalyst.

Bromination follows an identical mechanism. Because **iodine ($\mathrm{I_2}$)** is the weakest of the three halogens, even with a Lewis acid it can only halogenate very reactive aromatics. Therefore, **iodine monochloride ($\mathrm{ICl}$, polarized as $\mathrm{I^{\delta+}-Cl^{\delta-}}$)** in the presence of **$\mathrm{ZnCl_2}$** is used in most other iodination cases. **Hypohalous acids ($\mathrm{HO-X}$)** can also effect halogenation, though markedly more slowly than molecular halogens.

---

## Friedel-Crafts Alkylation

Discovered by Charles Friedel and James M. Crafts in 1877, **Friedel-Crafts alkylation** attaches an alkyl group ($\mathrm{R}-$) to a benzene ring. Alkyl halides ($\mathrm{R-X}$) by themselves are not electrophilic enough to react with benzene, so a Lewis acid catalyst (typically anhydrous $\mathrm{AlCl_3}$) is required to generate a carbocation or carbocation-like species.

![Reaction scheme for Friedel-Crafts alkylation of benzene using AlCl3 catalyst](content/jee/chemistry/aromatic-compounds/assets/fc-alkylation-scheme.webp)
*Figure: Friedel-Crafts alkylation of benzene catalyzed by AlCl3.*

$$
\mathrm{C_6H_6 + R-X \xrightarrow{AlCl_3} C_6H_5-R + HX}
$$

### Alternative Alkylating Reagent Pairs

Any reagent pair capable of generating a carbocation (or carbocation-like species) can be used:
- **Alkyl halide + Lewis acid:** $\mathrm{R-X + AlCl_3}$
- **Alkene + Acid:** For example, benzene + propene ($\mathrm{CH_3-CH=CH_2}$) with **$\mathrm{HF}$ at $0^\circ\mathrm{C}$** yields **isopropylbenzene**.
- **Alcohol + Acid:** For example, benzene + an alcohol with **$\mathrm{BF_3}$ at $60^\circ\mathrm{C}$**.

### Mechanism and Carbocation Rearrangement

For $2^\circ$ or $3^\circ$ alkyl halides (such as isopropyl chloride), $\mathrm{AlCl_3}$ abstracts $\mathrm{Cl^-}$ to form a discrete carbocation ($\mathrm{(CH_3)_2CH^+}$), which attacks benzene to form the arenium ion, followed by deprotonation. For **$1^\circ$ alkyl halides**, a free primary carbocation probably does not form; instead, $\mathrm{AlCl_3}$ forms a polarized complex ($\mathrm{R-CH_2^{\delta+}\cdots Cl^{\delta-}-AlCl_3}$) in which the carbon–halogen bond is nearly broken and the carbon carries a substantial positive charge.

Crucially, both free carbocations and these polarized complexes are so carbocation-like that they undergo **carbocation rearrangements** (such as $1,2$-hydride shifts) to form more stable carbocations before attacking the ring:
- **Example:** Treating benzene with **$n$-propyl chloride** and anhydrous $\mathrm{AlCl_3}$ gives **isopropylbenzene** predominantly (via rearrangement of the developing $1^\circ$ propyl species to the more stable $2^\circ$ isopropyl carbocation).
- **Example:** Treating benzene with **$n$-butyl bromide** and $\mathrm{AlCl_3}$ gives *sec*-butylbenzene as the **major** product and $n$-butylbenzene as the **minor** product.

### Limitations of Friedel-Crafts Alkylation

1. **Carbocation Rearrangement:** As seen above, $1^\circ$ alkyl halides often give rearranged alkylbenzenes as the major product.
2. **Deactivated Rings Fail:** Aromatic rings less reactive than halobenzene or bearing powerful electron-withdrawing groups ($-\mathrm{NO_2}$, $-\mathrm{N(CH_3)_3^+}$, $-\mathrm{COOH}$, $-\mathrm{CHO}$, $-\mathrm{CN}$, $-\mathrm{SO_3H}$) do **not** undergo Friedel-Crafts reactions.
3. **Aniline and Substituted Amines Fail:** Rings bearing $-\mathrm{NH_2}$, $-\mathrm{NHR}$, or $-\mathrm{NR_2}$ do not react because the basic nitrogen coordinates with $\mathrm{AlCl_3}$ to form an **anilinium complex** (e.g., $\mathrm{-NH_2^+-AlCl_3^-}$), which is *meta*-directing and even more strongly electron-withdrawing than a halogen.
4. **Aryl and Vinylic Halides Cannot Be Used:** Halobenzenes and vinyl halides do not form carbocations readily, so they give **no reaction** as the halide component.
5. **Polyalkylation:** Alkyl groups are electron-releasing and **activate** the benzene ring toward further substitution. Once one alkyl group is attached, the product reacts even faster than benzene, leading to di- and polyalkylated products.

---

## Friedel-Crafts Acylation

**Friedel-Crafts acylation** introduces an acyl group ($\mathrm{R-C(=O)-}$) onto an aromatic ring by treating the arene with an **acyl halide ($\mathrm{RCOCl}$)** in the presence of anhydrous **$\mathrm{AlCl_3}$**, producing an aryl ketone.

![Mechanism of Friedel-Crafts acylation showing acylium ion formation, arenium ion intermediate, and deprotonation](assets/friedel-crafts-acylation-mechanism.webp)
*Figure: Mechanism of Friedel-Crafts acylation via the resonance-stabilized acylium ion.*

### Mechanism of Friedel-Crafts Acylation

### Step I & II: Formation of the Acylium Ion

$\mathrm{AlCl_3}$ coordinates with the acyl chloride and removes $\mathrm{Cl^-}$ to generate a resonance-stabilized **acylium ion** ($\mathrm{R-C\equiv O^+}$).

$$
\mathrm{R-C(=O)-Cl + AlCl_3 \rightleftharpoons R-C(=O)-\overset{+}{Cl}-\overset{-}{Al}Cl_3 \rightleftharpoons R-C\equiv O^+ + AlCl_4^-}
$$

### Step III & IV: Electrophilic Attack and Deprotonation

The acylium ion attacks benzene to form the arenium ion, which loses a proton to $\mathrm{AlCl_4^-}$ to form the ketone and $\mathrm{HCl}$.

### Step V: Complexation and Hydrolysis Workup

The product ketone (a Lewis base) immediately forms a tight complex with $\mathrm{AlCl_3}$ (a Lewis acid). Treating this complex with water at the end of the reaction liberates the free ketone:

$$
\mathrm{C_6H_5COR \cdot AlCl_3 + 3H_2O \rightarrow C_6H_5COR + Al(OH)_3 + 3HCl}
$$

### Why Polyacylation Does Not Occur

Unlike Friedel-Crafts alkylation, **polyacylation is not a problem** in Friedel-Crafts acylation. The acyl group ($\mathrm{RCO-}$) is itself electron-withdrawing, and when it complexes with $\mathrm{AlCl_3}$ in Step V, it becomes **even more strongly electron-withdrawing**. This strongly deactivates the ring toward further electrophilic attack, making **monoacylation** clean and easy. (Note: Friedel-Crafts acylation still fails on rings with strong electron-withdrawing groups or $-\mathrm{NH_2}/-\mathrm{NHR}/-\mathrm{NR_2}$ groups.)

---

## Addition Reactions of Benzene

Although benzene strongly prefers substitution to preserve its aromatic sextet, under **vigorous conditions** it can undergo addition reactions across its three double bonds confirming its unsaturated nature.

1. **Vigorous Ozonolysis:** Benzene adds **three molecules of ozone ($\mathrm{O_3}$)** to form **benzene triozonide ($\mathrm{C_6H_6O_9}$)**, which upon decomposition with water ($\mathrm{H_2O}$) cleaves into **three molecules of glyoxal ($\mathrm{OHC-CHO}$)**:

$$
\mathrm{C_6H_6 + 3O_3 \rightarrow C_6H_6O_9 \xrightarrow{H_2O} 3\,OHC-CHO}
$$

2. **UV Chlorination:** In the presence of **ultraviolet (UV) light**, benzene adds three molecules of $\mathrm{Cl_2}$ across the ring to form **BHC (Benzene Hexachloride)**, also known as **Gammexane** ($\mathrm{C_6H_6Cl_6}$).

---

## Worked Examples

### Example 1: Predicting the Major Product in Friedel-Crafts Alkylation

**Problem:** Predict the predominant product when benzene reacts with $n$-propyl chloride ($\mathrm{CH_3CH_2CH_2Cl}$) in the presence of anhydrous $\mathrm{AlCl_3}$.

**Idea / Strategy:** Check whether the alkyl halide is primary, secondary, or tertiary. Primary alkyl halides form carbocation-like complexes with $\mathrm{AlCl_3}$ that rearrange via a $1,2$-hydride shift to a more stable carbocation before attacking benzene.

1. **Complexation:** $n$-Propyl chloride coordinates with $\mathrm{AlCl_3}$ to form a polarized complex with partial positive charge on $\mathrm{C1}$: $\mathrm{CH_3-CH_2-CH_2^{\delta+}\cdots Cl^{\delta-}-AlCl_3}$.
2. **Rearrangement:** A $1,2$-hydride shift from $\mathrm{C2}$ to $\mathrm{C1}$ converts the developing $1^\circ$ propyl species into the much more stable $2^\circ$ isopropyl carbocation, $\mathrm{CH_3-\overset{+}{C}H-CH_3}$.
3. **Electrophilic Attack & Deprotonation:** The isopropyl carbocation attacks benzene to form the arenium ion, which loses $\mathrm{H^+}$ to $\mathrm{AlCl_4^-}$, yielding **isopropylbenzene** as the predominant product.

---

### Example 2: Explaining the Kinetic Isotope Effect in Sulphonation

**Problem:** Why does deuterated benzene ($\mathrm{C_6D_6}$) react significantly slower than normal benzene ($\mathrm{C_6H_6}$) during sulphonation, whereas both react at virtually the same rate during nitration?

**Idea / Strategy:** Compare the relative heights of the two activation barriers ($\Delta G_1^\neq$ vs. $\Delta G_2^\neq$) in the potential energy diagrams of nitration and sulphonation.

1. **Nitration:** $\Delta G_1^\neq \gg \Delta G_2^\neq$. Step 1 ($\sigma$-complex formation, which does not break $\mathrm{C-H}$ or $\mathrm{C-D}$) is the rate-determining step. Raising $\Delta G_2^\neq$ slightly by substituting $\mathrm{D}$ for $\mathrm{H}$ leaves Step 1 as the bottleneck, so no kinetic isotope effect is observed.
2. **Sulphonation:** $\Delta G_1^\neq \approx \Delta G_2^\neq$. The $\sigma$-complex can revert to reactants almost as easily as it can proceed to products. Substituting $\mathrm{D}$ for $\mathrm{H}$ raises $\Delta G_2^\neq$ (because the $\mathrm{C-D}$ bond is harder to cleave than $\mathrm{C-H}$), causing the $\sigma$-complex to revert to reactants faster than it crosses over to product. Thus, Step II is the rate-determining step and a **kinetic isotope effect** is observed.

---

### Example 3: Choosing Between Alkylation and Acylation

**Problem:** Explain why Friedel-Crafts reaction of aniline ($\mathrm{C_6H_5NH_2}$) with $\mathrm{CH_3Cl/AlCl_3}$ fails, and why Friedel-Crafts acylation of benzene stops cleanly at monoacylation while alkylation does not.

**Idea / Strategy:** Analyze how $\mathrm{AlCl_3}$ interacts with Lewis-basic functional groups on the ring and how the newly introduced group affects ring reactivity.

1. **Aniline Failure:** The $-\mathrm{NH_2}$ group is a strong Lewis base and reacts directly with the Lewis acid $\mathrm{AlCl_3}$ to form an **anilinium complex** ($\mathrm{C_6H_5-\overset{+}{N}H_2-\overset{-}{Al}Cl_3}$). This positively charged group is strongly electron-withdrawing and *meta*-directing, deactivating the ring so strongly that Friedel-Crafts reaction cannot occur.
2. **Monoacylation vs. Polyalkylation:** In alkylation, the introduced alkyl group ($\mathrm{-R}$) is electron-releasing and **activates** the ring toward further substitution (polyalkylation). In acylation, the acyl group ($\mathrm{-COR}$) is electron-withdrawing and complexation with $\mathrm{AlCl_3}$ makes it even more electron-withdrawing strongly **inhibiting** a second substitution.

---

## Quick Formula Summary

| Reaction / Concept | Key Reagents / Condition | Active Electrophile | Key Mechanistic / Kinetic Feature |
|---|---|---|---|
| **General EAS** | $\mathrm{E-A}$ + Benzene | $\mathrm{E^+}$ | $\Delta G_1^\neq \gg \Delta G_2^\neq$; Step 1 endothermic (RDS), Step 2 exothermic |
| **Nitration** | Conc. $\mathrm{HNO_3 + H_2SO_4}$; $\mathrm{N_2O_5/CCl_4/P_2O_5}$; $\mathrm{C_2H_5ONO_2}$ (alkaline) | $\mathrm{NO_2^+}$ | $\mathrm{HNO_3 + 2H_2SO_4 \rightleftharpoons NO_2^+ + H_3O^+ + 2HSO_4^-}$ |
| **Sulphonation** | Conc. $\mathrm{H_2SO_4}$, oleum ($\mathrm{H_2S_2O_7}$), $\mathrm{HSO_3Cl}$ | $\mathrm{SO_3}$ | Reversible; kinetic isotope effect; Step II is RDS |
| **Halogenation** | $\mathrm{X_2/FeX_3}$ or $\mathrm{AlCl_3}$ (nonpolar); $\mathrm{X_2}$ (polar); $\mathrm{ICl/ZnCl_2}$ | $\mathrm{X_2-AlCl_3}$ complex | Reactivity order: $\mathrm{I_2 < Br_2 < Cl_2}$ |
| **Friedel-Crafts Alkylation** | $\mathrm{R-X/AlCl_3}$; alkene/$\mathrm{HF}$; alcohol/$\mathrm{BF_3}$ | $\mathrm{R^+}$ or $\mathrm{R^{\delta+}\cdots X^{\delta-}-AlCl_3}$ | Rearrangement occurs; polyalkylation occurs |
| **Friedel-Crafts Acylation** | $\mathrm{RCOCl/AlCl_3}$, then $\mathrm{H_2O}$ | $\mathrm{R-C\equiv O^+}$ | No polyacylation (acyl–$\mathrm{AlCl_3}$ complex is EWG) |
| **Benzene Addition** | $3\mathrm{O_3}$ then $\mathrm{H_2O}$; or $3\mathrm{Cl_2}$ / UV | $\mathrm{O_3}$; $\mathrm{Cl_2}$ (UV) | Forms benzene triozonide $\rightarrow$ $3$ glyoxal; or BHC / Gammexane |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming $\mathrm{Cl^+}$ is the free electrophile in $\mathrm{Cl_2/AlCl_3}$ chlorination of benzene.
   **Right:** There is no significant evidence for free $\mathrm{Cl^+}$; the polarized $\mathrm{Cl_2-AlCl_3}$ complex itself attacks the benzene ring.
2. **Wrong:** Expecting $n$-propylbenzene as the major product when benzene reacts with $n$-propyl chloride and $\mathrm{AlCl_3}$.
   **Right:** Carbocation rearrangement ($1,2$-hydride shift) gives **isopropylbenzene** as the predominant product.
3. **Wrong:** Thinking $-\mathrm{NH_2}$ is a strong activating group in Friedel-Crafts reactions, so aniline should react rapidly.
   **Right:** Aniline (and $-\mathrm{NHR}$, $-\mathrm{NR_2}$ compounds) forms an electron-withdrawing anilinium–$\mathrm{AlCl_3}$ complex and **does not undergo** Friedel-Crafts alkylation or acylation.
4. **Wrong:** Assuming Step 1 is always the rate-determining step in every EAS reaction.
   **Right:** In **sulphonation**, $\Delta G_1^\neq \approx \Delta G_2^\neq$, and **Step II** (proton/deuteron loss) is the rate-determining step, giving rise to a kinetic isotope effect.

---

## Quick Check (Try It Yourself)

1. In the $\pi$-complex formed between benzene and molecular bromine ($\mathrm{Br_2}$), how is the $\mathrm{Br_2}$ molecule oriented relative to the benzene ring, and what is the hybridization of the carbon atom that bonds to the electrophile in the arenium ion?

<details>
<summary>Show Answer & Explanation</summary>

In the $\pi$-complex (charge-transfer complex), the $\mathrm{Br_2}$ molecule is located centrally and **perpendicular (at right angles) to the plane of the benzene ring**. In the arenium ion ($\sigma$-complex), the carbon atom that forms a $\sigma$-bond to the electrophile becomes **$sp^3$-hybridized**, leaving five $sp^2$-hybridized carbons in the ring.

</details>

2. What is the active electrophile in nitration with mixed acid ($\mathrm{HNO_3 + H_2SO_4}$), and which reagent is used when nitration must be carried out in an alkaline medium?

<details>
<summary>Show Answer & Explanation</summary>

The active electrophile is the **nitronium ion ($\mathrm{NO_2^+}$)**, generated via $\mathrm{HNO_3 + 2H_2SO_4 \rightleftharpoons NO_2^+ + H_3O^+ + 2HSO_4^-}$. To carry out nitration in an alkaline medium, **ethyl nitrate ($\mathrm{C_2H_5ONO_2}$)** is used.

</details>

3. Name the products formed when benzene undergoes (a) vigorous ozonolysis followed by hydrolysis, and (b) chlorination in the presence of UV light.

<details>
<summary>Show Answer & Explanation</summary>

(a) Vigorous ozonolysis adds three molecules of $\mathrm{O_3}$ to form **benzene triozonide ($\mathrm{C_6H_6O_9}$)**, which decomposes with water to give **three molecules of glyoxal ($\mathrm{OHC-CHO}$)**. (b) Chlorination in UV light gives **BHC (benzene hexachloride) / Gammexane ($\mathrm{C_6H_6Cl_6}$)**.

</details>

