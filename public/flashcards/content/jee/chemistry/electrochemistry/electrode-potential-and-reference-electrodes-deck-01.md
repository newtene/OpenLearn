---
deckId: "jee-chemistry-electrochemistry-electrode-potential-and-reference-electrodes-deck-01"
lessonId: "jee-chemistry-electrochemistry-electrode-potential-and-reference-electrodes"
title: "Electrode Potential, Reference Electrodes, and Cell EMF - Part 1"
subject: "Chemistry"
chapter: "Electrochemistry"
description: "Core concepts of electrode potential, oxidation/reduction half-reactions, Standard Hydrogen Electrode (SHE), and foundational cell EMF calculations."
cardCount: 20
---

# Electrode Potential, Reference Electrodes, and Cell EMF - Part 1

Core concepts of electrode potential, oxidation/reduction half-reactions, Standard Hydrogen Electrode (SHE), and foundational cell EMF calculations.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** electrode-potential, electrical-double-layer, charge-separation
- **Source:** What Is Electrode Potential?

**Front:**
What physical phenomenon at the metal–solution interface creates an electrode potential when a metal strip is dipped into its own salt solution?

**Hint:**
Think about atoms or ions crossing the boundary and setting up opposite charges on the metal surface and in solution.

**Solution:**
**Answer:** An electrical double layer is created by charge separation between the charged metal surface and solvated ions in the immediate solution boundary.

- Either metal atoms lose electrons and enter solution as positive ions, or positive ions gain electrons and deposit on the strip.
- This creates an electrical potential difference across the interface known as the electrode potential.
- Trap: electrode potential is a property of the specific half-cell interface, not an isolated absolute potential of a single metal rod.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** oxidation-potential, reduction-potential, half-reactions
- **Source:** Oxidation Potential and Reduction Potential

**Front:**
Define oxidation potential and reduction potential for a metal-ion couple, and state how their magnitudes are related.

**Hint:**
Relate them to the tendency to lose electrons versus the tendency to gain electrons.

**Solution:**
**Answer:** Oxidation potential is the tendency of an electrode to lose electrons (anode), while reduction potential is its tendency to gain electrons (cathode); for the same couple, they have identical magnitude but opposite signs.

- Oxidation: $M(s) \longrightarrow M^{n+}(aq) + ne^-$
- Reduction: $M^{n+}(aq) + ne^- \longrightarrow M(s)$
- Trap: a high oxidation potential means a strong reducing agent, whereas a high reduction potential means a strong oxidizing agent.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** iupac-convention, reduction-potential, standard-convention
- **Source:** Standard Electrode Potential and the IUPAC Convention

## **Asset:** assets/she-diagram.webp

**Front:**
According to the IUPAC convention, how must an unaccompanied electrode potential value be interpreted, and what are the exact standard conditions?

**Hint:**
Check the default potential convention and the three physical parameters ($1\text{ M}$, $25^\circ\text{C}$, $1\text{ bar}$).

**Solution:**
**Answer:** By IUPAC convention, any given electrode potential value is treated as a reduction potential unless specifically labeled as an oxidation potential; standard conditions are $1\text{ M}$ concentration, $298\text{ K}$, and $1\text{ bar}$ pressure.

- Standard electrode potential is denoted as $E^\circ$.
- $1\text{ M}$ refers to the effective activity of metal ions or hydrogen ions in solution.
- Trap: assuming standard temperature is $0^\circ\text{C}$; standard electrochemical temperature is $298\text{ K}$ ($25^\circ\text{C}$).

## Card 4

- **Type:** definition
- **Difficulty:** medium
- **Tags:** absolute-potential, reference-electrode, measurement-limitation
- **Source:** Why Can't We Measure a Single Electrode's Absolute Potential?

**Front:**
Why is it experimentally impossible to measure the absolute potential of a single isolated half-cell?

**Hint:**
Consider what a voltmeter requires to complete an electrical circuit and measure a voltage difference.

**Solution:**
**Answer:** A voltmeter measures a potential difference between two metallic terminals, and placing a wire lead onto solvated ions in solution inherently introduces a second metal–solution contact.

- Voltage is always a differential quantity between two points.
- Any attempt to touch the solvated ion layer creates a new half-cell interface.
- Trap: chemists overcome this by measuring every half-cell relative to a universally agreed reference electrode (like SHE).

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** she, standard-hydrogen-electrode, reference-potential
- **Source:** Standard Hydrogen Electrode (SHE)

- **Asset:** assets/she-diagram.webp

**Front:**
What is the assigned standard reduction potential ($E^\circ$) of the Standard Hydrogen Electrode (SHE) at all temperatures, and what are its three key components?

**Hint:**
Recall the universal zero reference benchmark and the role of platinum, hydrogen gas, and acid.

**Solution:**
**Answer:** The standard reduction potential of SHE is assigned exactly $0.00\text{ V}$ at all temperatures; its components are platinized platinum, $\text{H}_2$ gas at $1\text{ bar}$, and $1\text{ M }\text{H}^+$ solution.

- Half-reaction: $2\text{H}^+(aq, 1\text{ M}) + 2e^- \longrightarrow \text{H}_2(g, 1\text{ bar})$
- Platinized platinum provides an inert catalytic surface for electron transfer and $\text{H}_2$ adsorption.
- Trap: $E^\circ = 0\text{ V}$ holds strictly under standard conditions ($1\text{ M }\text{H}^+$, $1\text{ bar }\text{H}_2$); non-standard conditions shift it via Nernst equation.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** cell-emf, srp, standard-cell-voltage
- **Source:** Electromotive Force (EMF) or Cell Voltage

**Front:**
Write the standard cell EMF formula ($E^\circ_{\text{cell}}$) in terms of standard reduction potentials (SRP) of cathode and anode.

**Hint:**
Subtract the oxidation side's reduction potential from the reduction side's reduction potential.

**Solution:**
**Answer:** $E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode})$.

- The cathode undergoes reduction (higher SRP), while the anode undergoes oxidation (lower SRP).
- Equivalently, using oxidation potentials: $E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{anode}) - E^\circ_{\text{oxi}}(\text{cathode})$.
- Trap: writing $E^\circ_{\text{cathode}} + E^\circ_{\text{anode}}$ without minding whether both are reduction potentials.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** cell-emf, mixed-potentials, oxidation-reduction
- **Source:** Electromotive Force (EMF) or Cell Voltage

**Front:**
If you are given the standard oxidation potential of the anode ($E^\circ_{\text{oxi, anode}}$) and the standard reduction potential of the cathode ($E^\circ_{\text{red, cathode}}$), how do you calculate $E^\circ_{\text{cell}}$?

**Hint:**
Combine the two tendencies that both favor the forward electrochemical process.

**Solution:**
**Answer:** $E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{anode}) + E^\circ_{\text{red}}(\text{cathode})$.

- Anode SOP and cathode SRP both represent driving forces for the spontaneous galvanic cell reaction.
- Adding them directly avoids sign-conversion mistakes.
- Trap: subtracting them when one is explicitly given as SOP and the other as SRP.

## Card 8

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** she-measurement, zinc-electrode, standard-potential
- **Source:** Measuring $E^\circ(\text{Zn}^{2+}/\text{Zn})$ using SHE

- **Asset:** assets/she-diagram.webp

**Front:**
Show how the standard reduction potential of zinc ($E^\circ_{\text{Zn}^{2+}/\text{Zn}}$) is determined using SHE when connected as the anode at $298\text{ K}$, given a measured cell EMF of $0.76\text{ V}$.

**Hint:**
Set up the cell notation $\text{Zn} \mid \text{Zn}^{2+} \parallel \text{H}^+ \mid \text{H}_2 \mid \text{Pt}$ and use $E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode})$.

**Solution:**
**Answer:** 
- Cell notation: $\text{Zn}(s) \mid \text{Zn}^{2+}(1\text{ M}) \parallel \text{H}^+(1\text{ M}) \mid \text{H}_2(1\text{ bar}) \mid \text{Pt}(s)$
- $E^\circ_{\text{cell}} = E^\circ_{\text{H}^+/\\text{H}_2} - E^\circ_{\text{Zn}^{2+}/\text{Zn}}$
- Since $E^\circ_{\text{H}^+/\\text{H}_2} = 0\text{ V}$ and $E^\circ_{\text{cell}} = 0.76\text{ V}$, we get $0.76 = 0 - E^\circ_{\text{Zn}^{2+}/\text{Zn}}$
- Therefore, $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V}$

- Zinc acts as the anode because its oxidation tendency exceeds that of hydrogen.
- Trap: assuming the negative sign means zinc cannot be an electrode.

## Card 9

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** spontaneity, gibbs-free-energy, cell-emf
- **Source:** Electromotive Force (EMF) or Cell Voltage

**Front:**
Derive the spontaneity criterion for a redox reaction in terms of cell EMF ($E_{\text{cell}}$) starting from the thermodynamic relation $\Delta G = -nFE_{\text{cell}}$.

**Hint:**
Recall that a spontaneous process at constant $T$ and $P$ requires $\Delta G < 0$.

**Solution:**
**Answer:** 
- Thermodynamic relation: $\Delta G^\circ = -nFE^\circ_{\text{cell}}$
- For a spontaneous reaction, $\Delta G^\circ$ must be negative ($\Delta G^\circ < 0$).
- Since $n$ (electrons transferred) and $F$ (Faraday constant) are strictly positive, $-nFE^\circ_{\text{cell}} < 0 \implies E^\circ_{\text{cell}} > 0$.
- Thus, a positive $E^\circ_{\text{cell}}$ guarantees spontaneity.

- If $E^\circ_{\text{cell}} > 0$, $\Delta G^\circ$ is negative (spontaneous forward reaction).
- Trap: confusing $E_{\text{cell}} > 0$ (spontaneous) with equilibrium where $E_{\text{cell}} = 0$ ($\Delta G = 0$).

## Card 10

- **Type:** application
- **Difficulty:** easy
- **Tags:** daniell-cell, zinc-copper, espontaneity
- **Source:** Progressive Worked Examples (Example 1)

**Front:**
Calculate the standard cell EMF ($E^\circ_{\text{cell}}$) for a Daniell cell with $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0.76\text{ V}$ and $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}$, and state if it is spontaneous.

**Hint:**
Identify copper as cathode and zinc as anode, then apply $E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode})$.

**Solution:**
**Answer:** $E^\circ_{\text{cell}} = (+0.34\text{ V}) - (-0.76\text{ V}) = +1.10\text{ V}$; since $E^\circ_{\text{cell}} > 0$, the reaction is spontaneous.

- Copper has the higher SRP, so it is the cathode.
- Zinc has the lower SRP, so it is the anode.
- Trap: mixing up anode and cathode which would yield $-1.10\text{ V}$.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** mixed-potentials, iron-copper, cell-emf
- **Source:** Progressive Worked Examples (Example 2)

**Front:**
Find $E^\circ_{\text{cell}}$ for $\text{Fe}(s) + \text{Cu}^{2+}(aq) \to \text{Fe}^{2+}(aq) + \text{Cu}(s)$ given $E^\circ(\text{Fe}/\text{Fe}^{2+}) = +0.44\text{ V}$ (SOP) and $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}$ (SRP).

**Hint:**
Add the anode oxidation potential directly to the cathode reduction potential: $E^\circ_{\text{cell}} = E^\circ_{\text{oxi}}(\text{anode}) + E^\circ_{\text{red}}(\text{cathode})$.

**Solution:**
**Answer:** $E^\circ_{\text{cell}} = (+0.44\text{ V}) + (+0.34\text{ V}) = +0.78\text{ V}$.

- $\text{Fe}/\text{Fe}^{2+}$ is given as an oxidation potential ($+0.44\text{ V}$).
- $\text{Cu}^{2+}/\text{Cu}$ is given as a reduction potential ($+0.34\text{ V}$).
- Trap: subtracting $0.34 - 0.44$ by mistakenly treating $\text{Fe}$'s SOP as an SRP without flipping its sign.

## Card 12

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** srp-sop, oxidizing-reducing-agents, electrochemical-tendency
- **Source:** Oxidation Potential and Reduction Potential

**Front:**
Compare an element with a very high positive standard reduction potential ($E^\circ_{\text{red}}$) versus one with a very high negative standard reduction potential in terms of their role as oxidizing or reducing agents.

**Hint:**
Think about which species wants to gain electrons (get reduced) and which wants to lose electrons (get oxidized).

**Solution:**
**Answer:** A high positive SRP indicates a strong oxidizing agent (easily reduced), while a high negative SRP (or high positive SOP) indicates a strong reducing agent (easily oxidized).

- Fluorine ($\text{F}_2$) has a high positive SRP (+2.87 V), making it an extremely powerful oxidizing agent.
- Lithium ($\text{Li}$) has a highly negative SRP (-3.05 V), making it a powerful reducing agent.
- Trap: confusing the reducing strength of the metal with the oxidizing strength of its metal ion.

## Card 13

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** she-limitations, reference-electrodes, practical-utility
- **Source:** Reference Electrodes

- **Asset:** assets/she-diagram.webp

**Front:**
Compare the Standard Hydrogen Electrode (SHE) with secondary reference electrodes like the calomel or $\text{Ag}$–$\text{AgCl}$ electrode regarding convenience and laboratory usage.

**Hint:**
Consider the difficulty of storing and bubbling pressurized hydrogen gas versus handling compact salt pastes.

**Solution:**
**Answer:** SHE is the fundamental primary reference standard ($0.00\text{ V}$) but is experimentally cumbersome due to the need for a continuous $1\text{ bar }\text{H}_2$ gas supply and platinized platinum care; secondary electrodes (calomel, $\text{Ag}$–$\text{AgCl}$) are compact, stable, and much more convenient for routine lab use.

- Secondary reference electrodes are calibrated against SHE beforehand.
- Both types provide a fixed, reproducible potential independent of minor current draws.
- Trap: assuming SHE is used routinely in every school chemistry titration lab.

## Card 14

- **Type:** trap
- **Difficulty:** hard
- **Tags:** non-standard-she, pH-dependence, jee-trap
- **Source:** Common Mistakes and JEE Traps (Trap 1)

**Front:**
A student assumes that the reduction potential of a hydrogen electrode in a solution of $\text{pH} = 6$ ($[\text{H}^+] = 10^{-6}\text{ M}$) under $1\text{ bar }\text{H}_2$ is $0.00\text{ V}$. Why is this incorrect?

**Hint:**
Remember that $E^\circ = 0\text{ V}$ only applies under standard conditions ($1\text{ M }\text{H}^+$); use Nernst equation for non-standard concentration.

**Solution:**
**Answer:** $0.00\text{ V}$ is the standard potential ($E^\circ$) valid only at $[\text{H}^+] = 1\text{ M}$; at $\text{pH} = 6$, the actual potential is non-zero ($E = -0.0591 \times 6 = -0.3546\text{ V}$).

- Nernst equation: $E_{\text{H}^+/\\text{H}_2} = 0 - \frac{0.0591}{1}\log\left(\frac{1}{[\text{H}^+]}\right) = -0.0591(\text{pH})$.
- Trap: confusing standard conditions ($E^\circ$) with actual operating conditions ($E$).

## Card 15

- **Type:** trap
- **Difficulty:** hard
- **Tags:** sign-convention, cell-emf-traps, jee-trap
- **Source:** Common Mistakes and JEE Traps (Trap 3)

**Front:**
When a standard zinc half-cell is coupled with SHE as cathode, the voltmeter reads $0.76\text{ V}$. A candidate writes $E^\circ(\text{Zn}^{2+}/\text{Zn}) = +0.76\text{ V}$. Identify the error and correct it.

**Hint:**
Check the cell polarity: zinc is losing electrons (anode), so its reduction potential must reflect its oxidation tendency relative to SHE.

**Solution:**
**Answer:** The candidate confused cell EMF magnitude with the half-cell's reduction potential; since zinc acts as the anode, $0.76\text{ V} = 0 - E^\circ_{\text{red}}$, giving $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0.76\text{ V}$.

- $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} \implies 0.76 = 0 - E^\circ_{\text{Zn}^{2+}/\text{Zn}}$.
- Trap: ignoring whether the test electrode is connected as anode or cathode when interpreting voltmeter readings.

## Card 16

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** she-diagram, platinized-platinum, hydrogen-gas
- **Source:** Standard Hydrogen Electrode (SHE)

- **Asset:** assets/she-diagram.webp

**Front:**
Based on the SHE diagram, what is the precise function of the platinized platinum foil coated with platinum black?

**Hint:**
Think about catalysis, electrical contact, and gas adsorption without participating in the redox reaction itself.

**Solution:**
**Answer:** Platinized platinum provides an inert metallic surface for electrical contact and acts as a catalyst to facilitate the rapid equilibrium adsorption and ionization of hydrogen gas.

- Platinum is chemically inert and does not dissolve into the acid solution.
- Platinum black provides a very high microscopic surface area.
- Trap: believing platinum itself gets oxidized or reduced in the SHE half-cell.

## Card 17

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** iupac-convention, sample-mcq, practice
- **Source:** Quiz Question (Adapted from pot-1)

**Front:**
According to IUPAC standards, if an electrochemical problem states an electrode potential as $E = +0.80\text{ V}$ for $\text{Ag}^+/\text{Ag}$ without specifying the process, how must it be treated?

**Hint:**
Recall the universal IUPAC rule for unspecified electrode potentials.

**Solution:**
**Answer:** As a standard reduction potential for the half-reaction $\text{Ag}^+(aq) + e^- \longrightarrow \text{Ag}(s)$.

- Unspecified potentials are always defaulted to reduction potentials by IUPAC convention.
- The corresponding oxidation potential would be $-0.80\text{ V}$.
- Trap: assuming it depends on whether silver is placed on the left or right of a cell diagram.

## Card 18

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** galvanic-cell, spontaneity, sample-mcq
- **Source:** Quiz Question (Adapted from pot-3 & pot-4)

**Front:**
A galvanic cell is constructed from two half-cells with standard reduction potentials $E^\circ_1 = +0.80\text{ V}$ and $E^\circ_2 = -0.40\text{ V}$. What is the standard cell EMF ($E^\circ_{\text{cell}}$) and which electrode acts as the cathode?

**Hint:**
The electrode with the higher SRP is always the cathode.

**Solution:**
**Answer:** $E^\circ_{\text{cell}} = (+0.80\text{ V}) - (-0.40\text{ V}) = +1.20\text{ V}$, and the electrode with $E^\circ_1 = +0.80\text{ V}$ acts as the cathode.

- Cathode has higher SRP ($+0.80\text{ V}$).
- Anode has lower SRP ($-0.40\text{ V}$).
- Trap: subtracting in the wrong order to get $-1.20\text{ V}$.

## Card 19

- **Type:** definition
- **Difficulty:** easy
- **Tags:** cell-emf, potential-difference, electrochemical-driver
- **Source:** Electromotive Force (EMF) or Cell Voltage

**Front:**
What is electromotive force (EMF) or cell voltage, and what physical role does it play in a galvanic cell?

**Hint:**
Relate voltage to the push or pressure difference driving electrons through an external circuit.

**Solution:**
**Answer:** Cell EMF is the maximum potential difference between two half-cells of a galvanic cell, acting as the electrical driving force that pushes electrons from anode to cathode through an external circuit.

- Measured in volts ($\text{V}$).
- Represents the difference in reduction potentials between cathode and anode under zero-current open-circuit conditions.
- Trap: confusing EMF with electrical current or resistance.

## Card 20

- **Type:** application
- **Difficulty:** medium
- **Tags:** spontaneous-reaction, cell-emf, chemical-feasibility
- **Source:** Electromotive Force (EMF) or Cell Voltage

**Front:**
Can a nickel rod ($\text{Ni}^{2+}/\text{Ni}, E^\circ = -0.25\text{ V}$) reduce copper(II) ions ($\text{Cu}^{2+}/\text{Cu}, E^\circ = +0.34\text{ V}$) in aqueous solution? Explain using $E^\circ_{\text{cell}}$.

**Hint:**
Calculate $E^\circ_{\text{cell}}$ for the proposed reaction $\text{Ni}(s) + \text{Cu}^{2+}(aq) \to \text{Ni}^{2+}(aq) + \text{Cu}(s)$ and check its sign.

**Solution:**
**Answer:** Yes, $E^\circ_{\text{cell}} = (+0.34\text{ V}) - (-0.25\text{ V}) = +0.59\text{ V} > 0$, so the reaction is spontaneous and nickel can reduce $\text{Cu}^{2+}$.

- Nickel acts as the anode (oxidation) and copper as the cathode (reduction).
- Positive $E^\circ_{\text{cell}}$ indicates favorable thermodynamics ($\Delta G^\circ < 0$).
- Trap: assuming any metal can displace any other metal without checking SRP values.
