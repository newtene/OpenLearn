---
deckId: "jee-chemistry-hydrocarbons-electrophilic-aromatic-substitution-deck-01"
lessonId: "jee-chemistry-hydrocarbons-electrophilic-aromatic-substitution"
title: "General Mechanism and Electrophilic Aromatic Substitution Reactions - Deck 1"
subject: "Chemistry"
chapter: "Hydrocarbons"
description: "Core definitions, general two-step arenium ion mechanism, thermodynamics, nitration, sulphonation, halogenation, Friedel-Crafts alkylation and acylation, addition reactions, and troubleshooting key traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [eas, benzene, aromaticity]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** Why does benzene prefer to undergo electrophilic substitution reactions rather than simple addition reactions characteristic of alkenes?
**Hint:** Consider the energy consequence of preserving the cyclic system.
**Solution:**
**Answer:** Benzene has an extraordinary resonance stabilization energy (aromatic stability) from its closed loop of six delocalized $\pi$-electrons. Substitution allows the ring to preserve or recover this aromatic sextet, whereas addition permanently destroys it.

## Card 2
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [eas, pi-complex, mechanism]
- **Source:** electrophilic-aromatic-substitution.md
- **Asset:** content/jee/chemistry/aromatic-compounds/assets/arenium-ion-mechanism.webp

**Front:** In the initial $\pi$-complex (charge-transfer complex) formed between benzene and molecular bromine ($\mathrm{Br_2}$), how is the halogen molecule oriented relative to the benzene ring?
**Hint:** Think about perpendicular vs coplanar spatial arrangements.
**Solution:**
**Answer:** In the $\pi$-complex, the bromine molecule is located centrally and **at right angles (perpendicular)** to the plane of the benzene ring, acting as an electron acceptor from benzene's $\pi$-system.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [arenium-ion, hybridization, sigma-complex]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** During the formation of the arenium ion ($\sigma$-complex) in electrophilic aromatic substitution, what is the change in hybridization of the carbon atom that forms a bond with the incoming electrophile?
**Hint:** Count the number of $\sigma$-bonds around that carbon before and after bonding $\mathrm{E^+}$.
**Solution:**
**Answer:** The carbon atom changes its hybridization from **$sp^2$ to $sp^3$**. It now forms four single $\sigma$-bonds (two to adjacent ring carbons, one to $\mathrm{H}$, and one to $\mathrm{E}$), which interrupts the continuous cyclic delocalized $\pi$-system.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [rds, energy-profile, arenium-ion]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** In the potential energy diagram of standard electrophilic aromatic substitution (such as nitration), why is Step 1 (formation of the $\sigma$-complex) the rate-determining step (RDS)?
**Hint:** Compare the relative heights of activation energy barriers $\Delta G_1^\neq$ and $\Delta G_2^\neq$ and ring resonance stabilization.
**Solution:**
**Answer:** 
1. Step 1 is highly **endothermic** ($\Delta G_1^\neq$ is large) because the benzene ring temporarily loses its aromatic resonance stabilization energy when forming the $sp^3$ carbon.
2. Step 2 is very fast and **exothermic** ($\Delta G_2^\neq$ is small) because the ring regains its full aromatic sextet. Thus, $\Delta G_1^\neq \gg \Delta G_2^\neq$, making Step 1 the rate-determining bottleneck.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nitration, mixed-acid, electrophile]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** Write the chemical equation showing how concentrated nitric acid ($\mathrm{HNO_3}$) and concentrated sulphuric acid ($\mathrm{H_2SO_4}$) generate the active electrophile for benzene nitration.
**Hint:** Consider how $\mathrm{HNO_3}$ acts as a base toward $\mathrm{H_2SO_4}$ to release water and an oxonium/nitronium ion.
**Solution:**
**Answer:** 
1. Protonation: $\mathrm{HO-NO_2 + H_2SO_4 \rightleftharpoons H_2\overset{+}{O}-NO_2 + HSO_4^-}$
2. Loss of water: $\mathrm{H_2\overset{+}{O}-NO_2 \rightleftharpoons NO_2^+ + H_2O}$
3. Overall equilibrium: $\mathrm{HNO_3 + 2H_2SO_4 \rightleftharpoons NO_2^+ + H_3O^+ + 2HSO_4^-}$ yielding the active **nitronium ion ($\mathrm{NO_2^+}$)**.

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sulphonation, reversibility, isotope-effect]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** Why is aromatic sulphonation **reversible**, whereas nitration and halogenation are practically irreversible under standard conditions?
**Hint:** Look at the relative activation energy barriers on either side of the $\sigma$-complex intermediate in sulphonation.
**Solution:**
**Answer:** In sulphonation, the activation barriers for going forward or reverting to reactants from the $\sigma$-complex are roughly equal ($\Delta G_1^\neq \approx \Delta G_2^\neq$). This allows the intermediate to readily cross over or revert, making sulphonation reversible.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [isotope-effect, sulphonation, rds]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** Explain why deuterated benzene ($\mathrm{C_6D_6}$) exhibits a **kinetic isotope effect** during sulphonation (reacting slower than $\mathrm{C_6H_6}$), whereas no such isotope effect is observed in nitration.
**Hint:** Consider which step determines the overall rate when $\mathrm{C-D}$ bond cleavage is involved versus when $\sigma$-complex formation is rate-determining.
**Solution:**
**Answer:** 
1. In nitration, Step 1 is RDS, so cleaving $\mathrm{C-H}$ vs $\mathrm{C-D}$ in Step 2 has no effect on rate.
2. In sulphonation, Step 2 (deprotonation) is the RDS because $\Delta G_1^\neq \approx \Delta G_2^\neq$.
3. Replacing $\mathrm{H}$ with $\mathrm{D}$ raises the activation barrier for Step 2 ($\mathrm{C-D}$ bond cleavage is harder than $\mathrm{C-H}$), causing the intermediate to revert to reactants faster, lowering the net reaction rate.

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [halogenation, lewis-acid, electrophile]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** What is the role of anhydrous Lewis acid catalysts such as $\mathrm{AlCl_3}$ or $\mathrm{FeCl_3}$ in the halogenation of benzene?
**Hint:** Think about polarization of the halogen molecule and weakening the covalent halogen-halogen bond.
**Solution:**
**Answer:** The Lewis acid coordinates with the halogen molecule ($\mathrm{X_2}$) to form a polarized complex (e.g., $\mathrm{Cl^{\delta+}-Cl^{\delta-}-AlCl_3}$). This weakens the halogen–halogen bond and serves as the effective electrophile to attack the benzene ring.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [friedel-crafts, alkylation, rearrangement]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** When benzene is treated with $n$-propyl chloride and anhydrous $\mathrm{AlCl_3}$, what is the major organic product formed, and what mechanistic phenomenon accounts for it?
**Hint:** Consider the stability of primary carbocations versus secondary carbocations via a hydride shift.
**Solution:**
**Answer:** 
1. **Major Product:** **Isopropylbenzene** (cumene).
2. **Mechanism:** The developing $1^\circ$ $n$-propyl carbocation species undergoes a rapid $1,2$-hydride shift to form the more stable $2^\circ$ **isopropyl carbocation**, which then attacks the benzene ring.

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [friedel-crafts, aniline, limitations]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** Explain why aniline ($\mathrm{C_6H_5NH_2}$) fails to undergo Friedel-Crafts alkylation or acylation in the presence of $\mathrm{AlCl_3}$.
**Hint:** Consider acid-base interaction between the amino group and the Lewis acid catalyst.
**Solution:**
**Answer:** The basic $-\mathrm{NH_2}$ nitrogen reacts with Lewis acid $\mathrm{AlCl_3}$ to form an anilinium–catalyst complex ($\mathrm{-NH_2^+-\overset{-}{Al}Cl_3}$). This positively charged group is strongly electron-withdrawing and *meta*-directing, deactivating the ring too strongly for Friedel-Crafts reaction.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [friedel-crafts, acylation, acylium-ion]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** What is the active electrophile generated in Friedel-Crafts acylation of benzene using an acyl chloride ($\mathrm{RCOCl}$) and $\mathrm{AlCl_3}$?
**Hint:** Think of a resonance-stabilized triple-bonded cation containing oxygen and carbon.
**Solution:**
**Answer:** The active electrophile is the resonance-stabilized **acylium ion** ($\mathrm{R-C\equiv O^+}$), formed by $\mathrm{AlCl_3}$ abstracting $\mathrm{Cl^-}$ from the acyl chloride.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [polyalkylation, polyacylation, friedel-crafts]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** Contrast Friedel-Crafts alkylation and Friedel-Crafts acylation regarding the problem of multiple substitution (polyalkylation vs. polyacylation).
**Hint:** How does the electronic nature of an alkyl group differ from an acyl group attached to benzene?
**Solution:**
**Answer:** 
1. **Alkylation:** Alkyl groups are electron-releasing and **activate** the ring, causing further substitution (polyalkylation).
2. **Acylation:** Acyl groups are electron-withdrawing and form a complex with $\mathrm{AlCl_3}$ that deactivates the ring, stopping the reaction cleanly at **monoacylation**.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [addition-reactions, ozonolysis, benzene]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** Under vigorous conditions, benzene can undergo addition reactions. What organic product is formed when benzene reacts with three molecules of ozone ($\mathrm{O_3}$) followed by water hydrolysis?
**Hint:** Think of cleavage across the three double bonds yielding a simple two-carbon dialdehyde.
**Solution:**
**Answer:** Benzene forms **benzene triozonide** ($\mathrm{C_6H_6O_9}$), which upon hydrolysis with $\mathrm{H_2O}$ cleaves into **three molecules of glyoxal** ($\mathrm{OHC-CHO}$).

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gammexane, uv-chlorination, benzene]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** What is BHC (Benzene Hexachloride), also known as Gammexane ($\mathrm{C_6H_6Cl_6}$), and how is it synthesized from benzene?
**Hint:** Think of ultraviolet light and addition across all three double bonds.
**Solution:**
**Answer:** BHC (Gammexane) is an addition product ($\mathrm{C_6H_6Cl_6}$) formed by the addition of **three molecules of chlorine ($\mathrm{Cl_2}$)** across the double bonds of benzene in the presence of **ultraviolet (UV) light**.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nitration, reagents, anhydrous]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** Which specialized nitrating reagent is used when strictly anhydrous conditions are required to generate $\mathrm{NO_2^+}$ via spontaneous dissociation in $\mathrm{CCl_4}$?
**Hint:** It is a volatile white solid oxide of nitrogen formed from nitric acid dehydration.
**Solution:**
**Answer:** **Dinitrogen pentoxide ($\mathrm{N_2O_5}$)** in $\mathrm{CCl_4}$ with $\mathrm{P_2O_5}$, which spontaneously dissociates into $\mathrm{NO_2^+}$ and $\mathrm{NO_3^-}$.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [chlorination, free-electrophile, mechanism]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** What is the common misconception regarding the active electrophile in Lewis acid-catalyzed chlorination of benzene using $\mathrm{Cl_2}$ and $\mathrm{AlCl_3}$?
**Hint:** Do free positively charged chlorine ions exist in significant amounts?
**Solution:**
**Answer:** **Misconception:** Assuming free $\mathrm{Cl^+}$ ions are generated. **Correction:** There is no significant evidence for free $\mathrm{Cl^+}$; the polarized $\mathrm{Cl_2-AlCl_3}$ complex ($\mathrm{Cl^{\delta+}-Cl^{\delta-}-AlCl_3}$) itself acts as the electrophile.

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pi-complex, charge-transfer, benzene]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** What term describes the initial weak donor-acceptor adduct formed when an electrophile first approaches the $\pi$-electron cloud of a benzene ring before covalent bond formation?
**Hint:** It involves transfer of electron density without forming a full sigma bond yet.
**Solution:**
**Answer:** A **$\pi$-complex** (or **charge-transfer complex**), where benzene acts as the $\pi$-electron donor and the electrophile acts as the acceptor.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reactivity, halogens, iodination]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** What is the experimental reactivity order of molecular halogens ($\mathrm{Cl_2}$, $\mathrm{Br_2}$, $\mathrm{I_2}$) toward electrophilic aromatic substitution, and what specialized reagent is used for direct iodination?
**Hint:** Iodine is the least reactive, requiring an oxidizing agent or iodine monochloride.
**Solution:**
**Answer:** 
1. **Reactivity Order:** $\mathrm{I_2 < Br_2 < Cl_2}$.
2. **Iodination Reagent:** **Iodine monochloride ($\mathrm{ICl}$)** in the presence of $\mathrm{ZnCl_2}$ (or $\mathrm{I_2}$ with an oxidizing agent like $\mathrm{HNO_3}$ to remove $\mathrm{HI}$).

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [workup, acylation, ketone-complex]
- **Source:** electrophilic-aromatic-substitution.md

**Front:** Why is water added in the final workup step of Friedel-Crafts acylation, and what species are formed?
**Hint:** The ketone product forms a tight Lewis acid-base adduct with $\mathrm{AlCl_3}$ that must be decomposed.
**Solution:**
**Answer:** The ketone product forms a stable complex with $\mathrm{AlCl_3}$ ($\mathrm{C_6H_5COR \cdot AlCl_3}$). Water hydrolyzes this complex to liberate the **free aryl ketone**, **$\mathrm{Al(OH)_3}$**, and **$\mathrm{HCl}$**.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, mechanism, summary]
- **Source:** electrophilic-aromatic-substitution.quiz.json

**Front:** In the two-step arenium ion mechanism of electrophilic aromatic substitution, what is the primary role of the anion ($\mathrm{:A^-}$) in the second, fast step?
**Hint:** Think about what happens to the $sp^3$-hybridized ring carbon to restore aromaticity.
**Solution:**
**Answer:** 
1. The base/anion ($\mathrm{:A^-}$) abstracts the proton ($\mathrm{H^+}$) from the $sp^3$-hybridized carbon atom.
2. The two electrons from the $\mathrm{C-H}$ bond flow back into the ring system, rehybridizing the carbon back to $sp^2$ and fully restoring the aromatic sextet.
