---
deckId: "jee-chemistry-electrochemistry-electrode-potential-and-reference-electrodes-deck-02"
lessonId: "jee-chemistry-electrochemistry-electrode-potential-and-reference-electrodes"
title: "Electrode Potential, Reference Electrodes, and Cell EMF - Part 2"
subject: "Chemistry"
chapter: "Electrochemistry"
description: "Secondary reference electrodes (Silver–Silver Chloride and Calomel), concentration dependencies, detailed derivations, and common JEE traps."
cardCount: 20
---

# Electrode Potential, Reference Electrodes, and Cell EMF - Part 2

Secondary reference electrodes (Silver–Silver Chloride and Calomel), concentration dependencies, detailed derivations, and common JEE traps.

## Card 1

- **Type:** definition
- **Difficulty:** medium
- **Tags:** silver-silver-chloride, reference-electrode, metal-insoluble-salt
- **Source:** Silver–Silver Chloride ($\text{Ag}$–$\text{AgCl}$) Electrode

**Front:**
Describe the construction and half-cell representation of the Silver–Silver Chloride ($\text{Ag}$–$\text{AgCl}$) secondary reference electrode.

**Hint:**
Think of a silver wire coated with an insoluble salt immersed in a chloride-ion solution.

**Solution:**
**Answer:** It consists of a silver wire ($\text{Ag}$) coated with silver chloride ($\text{AgCl}$) immersed in a chloride-containing solution ($\text{KCl}$); represented as $\text{Ag}(s) \mid \text{AgCl}(s) \mid \text{Cl}^-(aq)$ (anode) or $\text{Cl}^-(aq) \mid \text{AgCl}(s) \mid \text{Ag}(s)$ (cathode).

- Belongs to the metal–insoluble salt–salt anion class of reference electrodes.
- Widely used as a convenient compact alternative to the bulky Standard Hydrogen Electrode.
- Trap: assuming the electrode potential is independent of chloride ion concentration.

## Card 2

- **Type:** formula
- **Difficulty:** medium
- **Tags:** ag-agcl-reaction, two-step-mechanism, oxidation-reduction
- **Source:** Silver–Silver Chloride ($\text{Ag}$–$\text{AgCl}$) Electrode

**Front:**
Write the two sequential steps and the overall anode reaction for the $\text{Ag}$–$\text{AgCl}$ reference electrode.

**Hint:**
First silver oxidizes to $\text{Ag}^+$, then $\text{Ag}^+$ precipitates with $\text{Cl}^-$ as $\text{AgCl}$.

**Solution:**
**Answer:** 
- Step 1: $\text{Ag}(s) \longrightarrow \text{Ag}^+(aq) + e^-$
- Step 2: $\text{Ag}^+(aq) + \text{Cl}^-(aq) \longrightarrow \text{AgCl}(s)$
- Overall Anode: $\text{Ag}(s) + \text{Cl}^-(aq) \longrightarrow \text{AgCl}(s) + e^-$

- The reverse process occurs when functioning as a cathode.
- Precipitation of $\text{AgCl}$ drives the oxidation of silver metal.
- Trap: forgetting that chloride ions are consumed during oxidation at the $\text{Ag}$–$\text{AgCl}$ anode.

## Card 3

- **Type:** formula
- **Difficulty:** medium
- **Tags:** calomel-electrode, mercury-calomel, reference-potential
- **Source:** Calomel Electrode

- **Asset:** assets/calomel-electrode.webp

**Front:**
State the standard reduction potential ($E^\circ$) of the calomel electrode at $298\text{ K}$ and write its standard cathode representation.

**Hint:**
Recall its standard value ($+0.27\text{ V}$) and the order of phases: $\text{Cl}^-$, $\text{Hg}_2\text{Cl}_2$, $\text{Hg}$, $\text{Pt}$.

**Solution:**
**Answer:** The standard reduction potential of the calomel electrode is $+0.27\text{ V}$ at $298\text{ K}$; as a cathode, it is represented as $\text{Cl}^-(c\text{ M}) \mid \text{Hg}_2\text{Cl}_2(s) \mid \text{Hg}(l) \mid \text{Pt}(s)$.

- Calomel is mercurous chloride ($\text{Hg}_2\text{Cl}_2$).
- Platinum wire provides electrical contact with liquid mercury.
- Trap: mixing up mercuric chloride ($\text{HgCl}_2$) with mercurous chloride ($\text{Hg}_2\text{Cl}_2$).

## Card 4

- **Type:** formula
- **Difficulty:** hard
- **Tags:** calomel-reduction, two-step-mechanism, mercury
- **Source:** Calomel Electrode

- **Asset:** assets/calomel-electrode.webp

**Front:**
Write the two-step reduction mechanism and the overall cathode half-reaction for the calomel reference electrode.

**Hint:**
$\text{Hg}_2\text{Cl}_2$ first dissociates into $\text{Hg}_2^{2+}$ and $2\text{Cl}^-$, followed by reduction of $\text{Hg}_2^{2+}$ to liquid mercury.

**Solution:**
**Answer:** 
- Step 1: $\text{Hg}_2\text{Cl}_2(s) \longrightarrow \text{Hg}_2^{2+}(aq) + 2\text{Cl}^-(aq)$
- Step 2: $\text{Hg}_2^{2+}(aq) + 2e^- \longrightarrow 2\text{Hg}(l)$
- Overall Cathode: $\text{Hg}_2\text{Cl}_2(s) + 2e^- \longrightarrow 2\text{Hg}(l) + 2\text{Cl}^-(aq)$

- Standard reduction potential $E^\circ = +0.27\text{ V}$.
- Chloride ions are released into the solution during reduction.
- Trap: writing $\text{Hg}^{2+}$ instead of the diatomic mercurous ion $\text{Hg}_2^{2+}$.

## Card 5

- **Type:** formula
- **Difficulty:** hard
- **Tags:** nernst-equation, calomel-potential, chloride-dependence
- **Source:** Calomel Electrode

- **Asset:** assets/calomel-electrode.webp

**Front:**
Write the Nernst equation expression for the potential of a calomel electrode at $298\text{ K}$ as a function of chloride ion concentration $[\text{Cl}^-]$.

**Hint:**
Use $n = 2$ electrons and include $[\text{Cl}^-]^2$ from the reduction half-reaction products.

**Solution:**
**Answer:** 
$$
E_{\text{cal}} = E^\circ_{\text{cal}} - \frac{0.059}{2}\log[\text{Cl}^-]^2 = E^\circ_{\text{cal}} - 0.059\log[\text{Cl}^-]
$$

- Since $[\text{Cl}^-]$ is buffered by the $\text{KCl}$ solution (e.g., $0.1\text{ M}$, $1\text{ M}$, or saturated), the potential remains stable.
- Lowering $[\text{Cl}^-]$ shifts the potential to a more positive value.
- Trap: forgetting the square power on $[\text{Cl}^-]^2$ or failing to cancel it with $n = 2$.

## Card 6

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** ag-agcl-derivation, nernst-equation, chloride-activity
- **Source:** Progressive Worked Examples (Example 3)

**Front:**
Derive the reduction potential of an $\text{Ag}$–$\text{AgCl}$ electrode at $298\text{ K}$ when immersed in $0.1\text{ M }\text{KCl}$ solution, given $E^\circ_{\text{Cl}^-/\text{AgCl}/\text{Ag}} = +0.22\text{ V}$.

**Hint:**
Apply the Nernst equation to $\text{AgCl}(s) + e^- \to \text{Ag}(s) + \text{Cl}^-(aq)$ with $n = 1$ and $[\text{Cl}^-] = 10^{-1}\text{ M}$.

**Solution:**
**Answer:** 
- Reduction half-reaction: $\text{AgCl}(s) + e^- \longrightarrow \text{Ag}(s) + \text{Cl}^-(aq)$ ($n = 1$)
- Nernst equation: $E = E^\circ - \frac{0.0591}{1}\log[\text{Cl}^-]$
- Substitute $E^\circ = 0.22\text{ V}$ and $[\text{Cl}^-] = 10^{-1}\text{ M}$:
  $E = 0.22 - 0.0591\log(10^{-1}) = 0.22 - 0.0591(-1) = +0.2791\text{ V}$

- The potential becomes more positive at lower chloride concentrations.
- Trap: treating $\text{Cl}^-$ as a reactant rather than a product in the reduction Nernst log term.

## Card 7

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** concentration-dependence, electrode-potential, equilibrium-shift
- **Source:** Factors Affecting Electrode Potential

**Front:**
Explain mathematically using Le Chatelier's principle and Nernst equation why decreasing the metal ion concentration $[M^{n+}]$ makes the reduction potential of a half-reaction more negative.

**Hint:**
Consider the reduction half-reaction $M^{n+}(aq) + ne^- \to M(s)$ and what happens when product/reactant concentrations change.

**Solution:**
**Answer:** 
- Nernst equation: $E = E^\circ - \frac{0.0591}{n}\log\left(\frac{1}{[M^{n+}]}\right) = E^\circ + \frac{0.0591}{n}\log[M^{n+}]$
- When $[M^{n+}]$ decreases, $\log[M^{n+}]$ becomes more negative.
- Consequently, $E$ decreases (becomes more negative) because reactant scarcity disfavors reduction.

- By Le Chatelier's principle, lower $[M^{n+}]$ shifts the equilibrium $M^{n+} + ne^- \rightleftharpoons M$ backward, reducing the tendency to gain electrons.
- Trap: confusing oxidation and reduction potential dependencies on ion concentration.

## Card 8

- **Type:** application
- **Difficulty:** medium
- **Tags:** reference-electrodes, lab-measurement, calibration
- **Source:** Reference Electrodes

- **Asset:** assets/calomel-electrode.webp

**Front:**
Why is potassium chloride ($\text{KCl}$) exclusively chosen as the internal electrolyte solution in calomel and $\text{Ag}$–$\text{AgCl}$ reference electrodes?

**Hint:**
Think about ionic mobilities of potassium and chloride ions in solution.

**Solution:**
**Answer:** $\text{K}^+$ and $\text{Cl}^-$ have almost identical ionic mobilities (and transport numbers $\approx 0.5$), which minimizes liquid junction potential when connected via a salt bridge.

- Equal mobilities prevent local charge buildup at the salt bridge boundary.
- $\text{KCl}$ is also highly soluble and non-reactive with mercury or silver salts.
- Trap: assuming any salt like $\text{NaCl}$ or $\text{KNO}_3$ works identically without considering junction potentials.

## Card 9

- **Type:** application
- **Difficulty:** medium
- **Tags:** concentration-cell, electrode-potential, pH-measurement
- **Source:** Standard Hydrogen Electrode (SHE)

- **Asset:** assets/she-diagram.webp

**Front:**
How can a hydrogen electrode be utilized experimentally to determine the $\text{pH}$ of an unknown acidic aqueous solution?

**Hint:**
Couple the hydrogen electrode in the unknown acid with a standard reference electrode and measure cell EMF.

**Solution:**
**Answer:** By immersing a platinum hydrogen electrode ($1\text{ bar }\text{H}_2$) in the unknown solution and pairing it with a reference electrode, measuring $E_{\text{cell}}$ allows calculation of $[\text{H}^+]$ and thus $\text{pH}$ via the Nernst equation.

- $E_{\text{H}^+/\\text{H}_2} = -0.0591 \times \text{pH}$ at $298\text{ K}$.
- This forms the foundational principle of the glass $\text{pH}$ electrode.
- Trap: assuming pH measurement requires complex spectroscopic titration instead of electromotive potential.

## Card 10

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** calomel-vs-agcl, reference-electrodes, comparison
- **Source:** Reference Electrodes

**Front:**
Compare the calomel electrode and the $\text{Ag}$–$\text{AgCl}$ electrode in terms of their temperature stability and construction materials.

**Hint:**
Consider liquid mercury toxicity vs solid silver wire robustness.

**Solution:**
**Answer:** The calomel electrode uses liquid mercury and mercurous chloride paste (toxic and sensitive to high temperatures $>50^\circ\text{C}$), whereas the $\text{Ag}$–$\text{AgCl}$ electrode uses solid silver wire and is mechanically robust and stable up to higher temperatures.

- Both serve as secondary reference electrodes with fixed potentials at given $[\text{Cl}^-]$.
- $\text{Ag}$–$\text{AgCl}$ is preferred in biological and high-temperature industrial sensors.
- Trap: assuming calomel electrodes can be safely autoclaved or used indefinitely at boiling temperatures.

## Card 11

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** sop-vs-srp, sign-convention, electrochemical-series
- **Source:** Standard Electrode Potential and the IUPAC Convention

**Front:**
Compare standard oxidation potential (SOP) and standard reduction potential (SRP) for a given redox couple regarding sign and magnitude.

**Hint:**
Think about the reverse of a chemical equation and how equilibrium potential responds.

**Solution:**
**Answer:** SOP and SRP have exactly the same numerical magnitude but opposite signs ($E^\circ_{\text{oxi}} = -E^\circ_{\text{red}}$).

- If $\text{Zn}^{2+} + 2e^- \to \text{Zn}$ has SRP $= -0.76\text{ V}$, then $\text{Zn} \to \text{Zn}^{2+} + 2e^-$ has SOP $= +0.76\text{ V}$.
- IUPAC convention requires reporting SRP by default.
- Trap: changing both the sign and the magnitude when converting between SOP and SRP.

## Card 12

- **Type:** trap
- **Difficulty:** hard
- **Tags:** calomel-nernst-trap, chloride-square, jee-trap
- **Source:** Common Mistakes and JEE Traps (Trap 4)

**Front:**
When writing the Nernst equation for a calomel electrode, a student uses $\frac{0.059}{2}\log[\text{Cl}^-]$ instead of $\frac{0.059}{2}\log[\text{Cl}^-]^2$. Explain why this is a trap.

**Hint:**
Examine the stoichiometry of chloride ions produced in the calomel reduction half-reaction: $\text{Hg}_2\text{Cl}_2 + 2e^- \to 2\text{Hg} + 2\text{Cl}^-$ ($n=2$, stoichiometric coefficient 2).

**Solution:**
**Answer:** The reduction produces two $\text{Cl}^-$ ions per formula unit ($2\text{Cl}^-$), so the product term in the Nernst reaction quotient is $[\text{Cl}^-]^2$, which simplifies to $0.059\log[\text{Cl}^-]$ after pulling the exponent 2 out front.

- Stoichiometric coefficients become exponents in the equilibrium reaction quotient $Q$.
- Failing to account for the coefficient 2 leads to a factor-of-2 calculation error.
- Trap: ignoring stoichiometric coefficients when constructing the Nernst log term.

## Card 13

- **Type:** trap
- **Difficulty:** hard
- **Tags:** mixed-potential-addition, sign-trap, jee-trap
- **Source:** Common Mistakes and JEE Traps (Trap 2)

**Front:**
Why is it a severe error to compute cell EMF by directly subtracting an oxidation potential from a reduction potential (i.e., $E_{\text{red, cathode}} - E_{\text{oxi, anode}}$)?

**Hint:**
Remember the definitions: oxidation potential is already the negative of reduction potential. Subtracting it again double-inverts the sign.

**Solution:**
**Answer:** Because oxidation potential is already defined as $-E_{\text{red}}$, subtracting it corresponds to $E_{\text{red}}(\text{cathode}) - (-E_{\text{red}}(\text{anode}))$, which equals $E_{\text{red}}(\text{cathode}) + E_{\text{red}}(\text{anode})$, yielding an incorrect sum instead of a difference.

- Correct formulas: either subtract two SRPs ($E_{\text{red, cathode}} - E_{\text{red, anode}}$) or add SOP and SRP ($E_{\text{oxi, anode}} + E_{\text{red, cathode}}$).
- Trap: mixing formula conventions and ending up with wrong cell voltages.

## Card 14

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** calomel-diagram, components, mercury-paste
- **Source:** Calomel Electrode

- **Asset:** assets/calomel-electrode.webp

**Front:**
Referring to the calomel electrode diagram, identify the purpose of the $\text{Hg}(l)$ and $\text{Hg}_2\text{Cl}_2(s)$ paste layer directly above the mercury pool.

**Hint:**
Consider establishing the heterogeneous equilibrium between mercury metal, mercurous ions, and chloride ions.

**Solution:**
**Answer:** The $\text{Hg}_2\text{Cl}_2$ paste in contact with liquid mercury establishes the fixed solubility equilibrium that buffers the concentration of $\text{Hg}_2^{2+}$ ions at the electrode interface.

- Ensures that potential is governed solely by $[\text{Cl}^-]$ of the surrounding $\text{KCl}$ solution.
- Platinum wire simply serves as an inert electron conductor to the external circuit.
- Trap: assuming the mercury itself is consumed or acts as the primary reactant during steady reference operation.

## Card 15

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** calomel-calculation, sample-mcq, practice
- **Source:** Quiz Question (Adapted from pot-5)

**Front:**
At $298\text{ K}$, a calomel electrode with $E^\circ = +0.27\text{ V}$ is prepared using $0.1\text{ M }\text{KCl}$ solution. Calculate its reduction potential using $0.059$ for $2.303RT/F$.

**Hint:**
Use $E = E^\circ - 0.059\log[\text{Cl}^-]$ with $[\text{Cl}^-] = 0.1\text{ M} = 10^{-1}\text{ M}$.

**Solution:**
**Answer:** 
- $E = 0.27 - \frac{0.059}{2}\log(0.1)^2 = 0.27 - \frac{0.059}{2}(-2) = 0.27 + 0.059 = +0.329\text{ V}$.

- Chloride concentration is $0.1\text{ M} = 10^{-1}$.
- Log term: $\log(10^{-2}) = -2$, multiplied by $-\frac{0.059}{2}$ gives $+0.059\text{ V}$.
- Trap: calculating $+0.211\text{ V}$ by subtracting instead of adding the log correction.

## Card 16

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** non-standard-hydrogen, sample-mcq, practice
- **Source:** Quiz Question (Adapted from pot-6)

**Front:**
For a non-standard hydrogen electrode where $[\text{H}^+] = 10^{-3}\text{ M}$ and $P_{\text{H}_2} = 1\text{ bar}$ at $298\text{ K}$, what is its reduction potential?

**Hint:**
Apply Nernst equation: $E_{\text{red}} = E^\circ_{\text{red}} - \frac{0.0591}{1}\log\left(\frac{P_{\text{H}_2}^{1/2}}{[\text{H}^+]}\right)$.

**Solution:**
**Answer:** 
- $E = 0 - 0.0591\log\left(\frac{1}{10^{-3}}\right) = -0.0591 \times 3 = -0.1773\text{ V}$.

- Non-standard acid concentration shifts the reduction potential away from $0\text{ V}$.
- $\text{pH} = 3$, so $E = -0.0591 \times 3 = -0.177\text{ V}$.
- Trap: blindly assuming $E = 0\text{ V}$ for any hydrogen electrode.

## Card 17

- **Type:** definition
- **Difficulty:** easy
- **Tags:** secondary-reference, practical-electrodes, definition
- **Source:** Reference Electrodes

**Front:**
What defines a secondary reference electrode, and why are they preferred over primary reference electrodes in industrial and research laboratories?

**Hint:**
Think about calibration against SHE and day-to-day experimental convenience.

**Solution:**
**Answer:** A secondary reference electrode is a half-cell whose potential has been accurately determined against the Primary Standard Hydrogen Electrode and is used for routine lab measurements due to its ease of handling and stability.

- Examples include Calomel and $\text{Ag}$–$\text{AgCl}$ electrodes.
- Eliminates the hassle of handling explosive hydrogen gas cylinders.
- Trap: assuming secondary reference electrodes have a universally fixed potential of exactly $0.00\text{ V}$.

## Card 18

- **Type:** application
- **Difficulty:** medium
- **Tags:** thermodynamic-feasibility, cell-emf, chemical-stability
- **Source:** Progressive Worked Examples (Example 1)

**Front:**
Explain why zinc metal can displace copper from an aqueous solution of copper sulfate, but copper metal cannot displace zinc from zinc sulfate solution.

**Hint:**
Compare the SRP values of $\text{Zn}^{2+}/\text{Zn}$ ($-0.76\text{ V}$) and $\text{Cu}^{2+}/\text{Cu}$ ($+0.34\text{ V}$) to determine spontaneous direction.

**Solution:**
**Answer:** The spontaneous cell reaction has $E^\circ_{\text{cell}} = +1.10\text{ V}$ (oxidation of $\text{Zn}$ by $\text{Cu}^{2+}$); the reverse reaction has $E^\circ_{\text{cell}} = -1.10\text{ V}$, which is non-spontaneous.

- Metals with lower (more negative) SRP can reduce ions of metals with higher SRP.
- Copper has a higher SRP than zinc, so $\text{Cu}$ cannot reduce $\text{Zn}^{2+}$.
- Trap: assuming any metal can displace any other metal from salt solutions.

## Card 19

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** liquid-junction-potential, salt-bridge, ionic-mobility
- **Source:** Reference Electrodes

**Front:**
What is a liquid junction potential, and how does the saturated $\text{KCl}$ salt bridge in reference electrodes minimize it?

**Hint:**
Consider microscopic diffusion rates of cations and anions across the liquid interface.

**Solution:**
**Answer:** A liquid junction potential arises from unequal diffusion rates of positive and ions across a solution boundary; $\text{KCl}$ minimizes it because $\text{K}^+$ and $\text{Cl}^-$ have nearly identical transport numbers ($\approx 0.5$), balancing diffusion charge.

- Prevents junction potentials from distorting precise voltmeter readings.
- Essential for accurate reference electrode performance.
- Trap: assuming salt bridges only serve to complete the electrical circuit without affecting potential accuracy.

## Card 20

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** summary-concept, electrode-potential, review
- **Source:** Electromotive Force (EMF) or Cell Voltage

**Front:**
Summarize the condition under which a galvanic cell reaction reaches chemical equilibrium in terms of its cell EMF ($E_{\text{cell}}$) and Gibbs free energy ($\Delta G$).

**Hint:**
What happens to cell voltage when a battery is fully discharged and dead?

**Solution:**
**Answer:** A galvanic cell reaches chemical equilibrium when $E_{\text{cell}} = 0\text{ V}$ and $\Delta G = 0$, meaning no net current flows and reactant/product concentrations satisfy the equilibrium constant.

- When a battery dies, $E_{\text{cell}} = 0$ (it has reached equilibrium).
- $\Delta G = -nFE_{\text{cell}} = 0$ at equilibrium.
- Trap: assuming a dead battery has a negative voltage rather than zero voltage.
