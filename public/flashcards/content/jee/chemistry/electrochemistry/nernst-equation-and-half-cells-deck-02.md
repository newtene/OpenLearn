---
deckId: "jee-chemistry-electrochemistry-nernst-equation-and-half-cells-deck-02"
lessonId: "jee-chemistry-electrochemistry-nernst-equation-and-half-cells"
title: "Advanced Nernst Equation Applications and Problem Solving"
subject: "Chemistry"
chapter: "Electrochemistry"
description: "Advanced applications, pH determination, calomel reference electrodes, pacemakers, simultaneous deposition, and numerical problem-solving."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrochemistry, concentration-cells, definition]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** What is a concentration cell, and how does the Nernst equation explain its operation when two identical electrodes are dipped into solutions of differing concentrations?
**Hint:** Look at what happens to $E^\circ_{\text{cell}}$ when both half-cells are chemically identical.
**Solution:**
**Answer:**
1. A concentration cell consists of two identical half-cells where the electrodes and ions are the same, but their concentrations differ.
2. Since both compartments use the same electrode couple, $E^\circ_{\text{cell}} = 0\text{ V}$.
3. The cell operates solely due to the concentration gradient, with $E_{\text{cell}} = -\frac{0.059}{n} \log Q$, driving spontaneity toward equalizing concentrations.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrochemistry, reference-electrodes, definition]
- **Source:** lesson:nernst-equation-and-half-cells
- **Asset:** assets/calomel-electrode.webp

**Front:** What is the primary role of a secondary reference electrode like the calomel electrode in electrochemical measurements?
**Hint:** Consider the stability and reproducibility of its potential compared to setting up a fresh SHE.
**Solution:**
**Answer:**
1. Setting up a Standard Hydrogen Electrode (SHE) requires bubbling hydrogen gas at a constant pressure over platinum, which is experimentally cumbersome and hazardous.
2. A secondary reference electrode like the calomel electrode provides a stable, highly reproducible, known potential ($0.28\text{ V}$ for normal calomel) that is easy to set up.
3. It serves as a reliable reference half-cell against which unknown working electrode potentials or pH cells are measured.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrochemistry, nernst-equation, cell-emf]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Write the complete Nernst equation at $298\text{ K}$ for a galvanic cell operating on the general reaction $a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$ with $n$ electrons transferred.
**Hint:** Formulate the reaction quotient $Q$ using product and reactant activities raised to their stoichiometric coefficients.
**Solution:**
**Answer:**
1. The standard cell EMF is $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$.
2. The reaction quotient is $Q = \frac{[\text{C}]^c [\text{D}]^d}{[\text{A}]^a [\text{B}]^b}$.
3. The Nernst equation is $E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.059}{n} \log \frac{[\text{C}]^c [\text{D}]^d}{[\text{A}]^a [\text{B}]^b}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [electrochemistry, equilibrium, relation]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** How does the Nernst equation transform when an electrochemical cell reaches chemical equilibrium ($E_{\text{cell}} = 0\text{ V}$)?
**Hint:** Relate the reaction quotient $Q$ at equilibrium to the equilibrium constant $K_{\text{eq}}$.
**Solution:**
**Answer:**
1. At equilibrium, the net cell potential becomes zero ($E_{\text{cell}} = 0\text{ V}$) and $Q = K_{\text{eq}}$.
2. Substituting into the Nernst equation gives $0 = E^\circ_{\text{cell}} - \frac{0.059}{n} \log K_{\text{eq}}$.
3. Rearranging yields the standard relation $E^\circ_{\text{cell}} = \frac{0.059}{n} \log K_{\text{eq}}$ at $298\text{ K}$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrochemistry, derivation, ph-cell]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** In a cell pairing a zinc anode with a hydrogen gas cathode ($\text{Zn} + 2\text{H}^+ \rightarrow \text{Zn}^{2+} + \text{H}_2$), derive the expression linking $E_{\text{cell}}$ to $[\text{Zn}^{2+}]$, $P_{\text{H}_2}$, and $[\text{H}^+]$ at $298\text{ K}$.
**Hint:** Identify $n = 2$ and construct the reaction quotient $Q$ for the balanced equation.
**Solution:**
**Answer:**
1. The balanced reaction has $n = 2$ moles of electrons transferred.
2. Excluding pure solids ($\text{Zn}(\text{s})$), the reaction quotient is $Q = \frac{[\text{Zn}^{2+}] P_{\text{H}_2}}{[\text{H}^+]^2}$.
3. Substituting into the Nernst equation gives $E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.059}{2} \log \frac{[\text{Zn}^{2+}] P_{\text{H}_2}}{[\text{H}^+]^2}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrochemistry, derivation, simultaneous-ratio]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Derive the condition for simultaneous deposition of two univalent cations $\text{A}^+$ and $\text{B}^+$ in terms of their standard reduction potentials and equilibrium concentrations.
**Hint:** Set their individual Nernst reduction potentials equal to each other ($E_{\text{A}^+/\text{A}} = E_{\text{B}^+/\text{B}}$).
**Solution:**
**Answer:**
1. Write the Nernst equations for both: $E_{\text{A}} = E^\circ_{\text{A}} - \frac{RT}{F} \ln \frac{1}{[\text{A}^+]}$ and $E_{\text{B}} = E^\circ_{\text{B}} - \frac{RT}{F} \ln \frac{1}{[\text{B}^+]}$.
2. Equate $E_{\text{A}} = E_{\text{B}}$ for simultaneous deposition.
3. Rearranging terms gives $\log \frac{[\text{B}^+]}{[\text{A}^+]} = \frac{F (E^\circ_{\text{B}} - E^\circ_{\text{A}})}{2.303 RT}$, establishing a constant concentration ratio.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrochemistry, worked-example, cell-emf]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Given that the measured EMF for $\text{Zn}(\text{s}) + \text{Cu}^{2+}(1.0\text{ M}) \longrightarrow \text{Cu}(\text{s}) + \text{Zn}^{2+}(0.1\text{ M})$ is $1.3\text{ V}$ at $25^\circ\text{C}$, what is the strategy to find $E^\circ_{\text{cell}}$?
**Hint:** Determine $n$ and $Q$ from the balanced equation, then apply the Nernst equation with $\log(0.1) = -1$.
**Solution:**
**Answer:**
1. Identify $n = 2$ from zinc oxidation and copper reduction, with $Q = \frac{[\text{Zn}^{2+}]}{[\text{Cu}^{2+}]} = \frac{0.1}{1.0} = 0.1$.
2. Substitute into $1.3 = E^\circ_{\text{cell}} - \frac{0.059}{2} \log(0.1)$.
3. Since $\log(0.1) = -1$, solve for $E^\circ_{\text{cell}} = 1.3 - 0.0295 = 1.27\text{ V}$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrochemistry, application, ph-calculation]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** A cell reaction $\text{Zn}(\text{s}) + 2\text{H}^+(\text{aq}) \longrightarrow \text{Zn}^{2+}(0.1\text{ M}) + \text{H}_2(\text{g}, 1\text{ atm})$ has $E_{\text{cell}} = 0.28\text{ V}$ and $E^\circ_{\text{cell}} = 0.76\text{ V}$ at $25^\circ\text{C}$. Outline the steps to determine the solution pH.
**Hint:** Use the logarithmic property $\log \frac{0.1}{[\text{H}^+]^2} = \log(0.1) - 2\log[\text{H}^+]$.
**Solution:**
**Answer:**
1. Substitute values into the Nernst equation: $0.28 = 0.76 - \frac{0.0591}{2} \log \frac{0.1}{[\text{H}^+]^2}$.
2. Simplify the logarithmic term to $-1 + 2\,\text{pH}$ using $-\log[\text{H}^+] = \text{pH}$.
3. Solve the linear equation $2\,\text{pH} - 1 = \frac{0.48 \times 2}{0.0591} \approx 16.244$, yielding $\text{pH} = 8.62$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrochemistry, application, oxidation-data]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** How do you determine the number of electrons transferred ($n$) when given two oxidation potential measurements of a redox couple $\text{A}^{x+}, \text{A}^{(x+n)+} \mid \text{Pt}$ at different percentage compositions?
**Hint:** Set up two Nernst equations and subtract them to eliminate $E^\circ$.
**Solution:**
**Answer:**
1. Write the oxidation Nernst equation: $E = E^\circ - \frac{0.06}{n} \log \left(\frac{\text{oxidized}}{\text{reduced}}\right)$.
2. Set up equations (i) and (ii) for the two percentage compositions.
3. Subtract equation (i) from (ii) to eliminate $E^\circ$, yielding $\Delta E = \frac{0.06}{n} \Delta \log(\text{ratio})$, and solve for $n$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrochemistry, application, pacemaker]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** In analyzing a pacemaker galvanic cell $\text{Zn} \mid \text{Zn}^{2+} \parallel \text{Sn}^{2+} \mid \text{Sn}$ with equal compartment volumes, how are reactant and product concentrations expressed as the cell discharges by $x\text{ M}$?
**Hint:** Consider stoichiometry and mass balance in equal volumes.
**Solution:**
**Answer:**
1. The balanced reaction is $\text{Zn}(\text{s}) + \text{Sn}^{2+}(\text{aq}) \rightarrow \text{Sn}(\text{s}) + \text{Zn}^{2+}(\text{aq})$ with $n = 2$.
2. As $x\text{ M}$ of $\text{Sn}^{2+}$ is reduced, an equal moles of $\text{Zn}^{2+}$ is produced because volumes are equal.
3. Thus, at discharge state, $[\text{Sn}^{2+}] = \text{initial} - x$ and $[\text{Zn}^{2+}] = \text{initial} + x$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electrochemistry, comparison, hydrogen-vs-calomel]
- **Source:** lesson:nernst-equation-and-half-cells
- **Asset:** assets/calomel-electrode.webp

**Front:** Compare the Standard Hydrogen Electrode (SHE) and the Calomel Reference Electrode regarding practical utility in analytical laboratories.
**Hint:** Think about gas handling, setup fragility, and toxicity vs convenience.
**Solution:**
**Answer:**
1. SHE requires continuous high-purity hydrogen gas supply at $1\text{ bar}$ and careful platinum catalyst maintenance, making it difficult to set up routinely.
2. The Calomel electrode is a self-contained, robust secondary reference containing liquid mercury and KCl solution, making it extremely convenient for everyday pH and potential measurements.
3. However, calomel electrodes contain toxic mercury and have a small temperature coefficient of potential.

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [electrochemistry, comparison, concentration-vs-galvanic]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** What is the principal operational difference between a standard Galvanic cell (like Daniell cell) and a concentration cell?
**Hint:** Compare the source of the chemical free energy change driving the cell.
**Solution:**
**Answer:**
1. A standard Galvanic cell derives its EMF from a chemical reaction between two different redox couples with a non-zero standard potential ($E^\circ_{\text{cell}} \neq 0$).
2. A concentration cell derives its EMF entirely from a physical concentration or pressure gradient between identical chemical species, with $E^\circ_{\text{cell}} = 0\text{ V}$.
3. Concentration cells spontaneously operate to equalize concentrations, whereas Galvanic cells operate to reach chemical equilibrium.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrochemistry, trap, stoichiometry-coefficient]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Why is it a critical error to ignore stoichiometric coefficients when constructing the reaction quotient $Q$ for a complex half-reaction like $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6\text{e}^- \rightarrow 2\text{Cr}^{3+}$?
**Hint:** Look at the exponential powers required by the law of mass action.
**Solution:**
**Answer:**
1. The law of mass action dictates that stoichiometric coefficients become exponents in the reaction quotient expression.
2. Omitting coefficients like $14$ for $[\text{H}^+]^{-14}$ or $2$ for $[\text{Cr}^{3+}]^2$ yields an incorrect $Q$ value.
3. This severely skews the calculated Nernst potential $E$, resulting in wrong pH or concentration determinations.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [electrochemistry, trap, sign-convention]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** What is a common sign error students make when applying the Nernst equation to reduction vs oxidation half-cell setups?
**Hint:** Check whether the logarithmic term is added or subtracted when switching between reduction and oxidation forms.
**Solution:**
**Answer:**
1. Students often mix up reduction and oxidation Nernst formulas.
2. For a reduction half-reaction ($E_{\text{red}}$), the equation is $E_{\text{red}} = E^\circ_{\text{red}} - \frac{0.059}{n} \log \frac{[\text{reduced}]}{[\text{oxidized}]}$.
3. Flipping the fraction without changing the subtraction sign or using oxidation potential correctly leads to inverted potentials.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [electrochemistry, diagram, calomel-ph]
- **Source:** lesson:nernst-equation-and-half-cells
- **Asset:** assets/calomel-electrode.webp

**Front:** In a cell combining a hydrogen electrode of unknown pH with a calomel reference cathode ($E_{\text{cathode}} = 0.28\text{ V}$), why does the cell EMF equation use $E_{\text{cell}} = E_{\text{cathode}} - E_{\text{anode}}$?
**Hint:** Recall standard electrochemical cell potential sign conventions.
**Solution:**
**Answer:**
1. Cell EMF is defined as the reduction potential of the cathode minus the reduction potential of the anode ($E_{\text{cell}} = E_{\text{red, cathode}} - E_{\text{red, anode}}$).
2. The calomel electrode acts as the reduction cathode ($0.28\text{ V}$).
3. The hydrogen electrode acts as the oxidation anode, so its reduction potential is subtracted, properly accounting for the negative sign of the anode potential.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [electrochemistry, diagram, galvanic-cell]
- **Source:** lesson:nernst-equation-and-half-cells
- **Asset:** assets/galvanic-cell.webp

**Front:** How do changes in ion concentration depicted in a Daniell cell affect the progression of the cell voltage over time toward $0\text{ V}$?
**Hint:** Consider how reactant and product concentrations shift as current is drawn.
**Solution:**
**Answer:**
1. As the cell discharges, reactant cations ($\text{Cu}^{2+}$) are consumed and product cations ($\text{Zn}^{2+}$) accumulate.
2. By the Nernst equation, this decreases the logarithmic reaction quotient term until $E_{\text{cell}}$ drops progressively.
3. When the cell reaches equilibrium ($Q = K_{\text{eq}}$), the cell EMF drops to $0\text{ V}$ and the battery is fully discharged.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrochemistry, application, simultaneous-deposition]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** In the simultaneous deposition of metals $\text{A}^+$ and $\text{B}^+$ ($E^\circ_{\text{A}} = -0.5\text{ V}$, $E^\circ_{\text{B}} = -0.56\text{ V}$), why does the more noble metal ($\text{A}^+$) have a lower initial concentration when deposition begins?
**Hint:** Compare their standard reduction potentials and the derived ratio $\frac{[\text{B}^+]}{[\text{A}^+]}$.
**Solution:**
**Answer:**
1. The more noble metal ($\text{A}^+$) has a higher (less negative) standard reduction potential ($ -0.5\text{ V}$ vs $-0.56\text{ V}$).
2. Equating their Nernst potentials requires $\log \frac{[\text{B}^+]}{[\text{A}^+]} = \frac{1( -0.50 - (-0.56) )}{0.06} = 1$, giving $\frac{[\text{B}^+]}{[\text{A}^+]} = 10$.
3. Thus, for simultaneous deposition to occur, $[\text{A}^+]$ must be $10$ times lower than $[\text{B}^+]$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrochemistry, definitions, faraday]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** What physical quantity does the Faraday constant $F = 96500\text{ C mol}^{-1}$ represent in electrochemical thermodynamics?
**Hint:** Relate it to the charge carried by fundamental subatomic particles.
**Solution:**
**Answer:**
1. The Faraday constant represents the total electrical charge carried by exactly one mole of elementary electrons ($e^-$).
2. It is calculated as $F = N_A \times e$, where $N_A$ is the Avogadro constant and $e$ is the elementary charge.
3. It serves as the conversion factor between chemical moles of electrons and electrical coulombs in $\Delta G = -nFE$.

---

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrochemistry, summary, formulas]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Summarize the exact mathematical formula used to compute the reduction potential of a redox electrode containing $\text{Fe}^{3+}$ and $\text{Fe}^{2+}$ at $298\text{ K}$.
**Hint:** Check the numerator and denominator of the logarithmic ratio inside $Q$.
**Solution:**
**Answer:**
1. The reduction half-reaction is $\text{Fe}^{3+}(\text{aq}) + \text{e}^- \rightarrow \text{Fe}^{2+}(\text{aq})$.
2. The number of electrons transferred is $n = 1$.
3. The Nernst equation is $E = E^\circ - 0.0591 \log \frac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}]}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [electrochemistry, quiz, advanced-problem]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** If a galvanic cell has $n = 2$ and its reaction quotient $Q$ increases by a factor of $100$ at $298\text{ K}$, by how many volts does the cell EMF $E_{\text{cell}}$ change?
**Hint:** Evaluate $-\frac{0.059}{2} \log(100)$ using $\log(100) = 2$.
**Solution:**
**Answer:**
1. The change in cell potential is given by $\Delta E = -\frac{0.059}{n} \log(Q_2 / Q_1)$.
2. Substituting $n = 2$ and $\log(100) = 2$ gives $\Delta E = -\frac{0.059}{2} \times 2 = -0.059\text{ V}$.
3. Thus, increasing $Q$ by a factor of $100$ decreases the cell EMF by $0.059\text{ V}$ (or $0.0591\text{ V}$).
