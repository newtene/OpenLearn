---
deckId: "jee-chemistry-electrochemistry-nernst-equation-and-half-cells-deck-01"
lessonId: "jee-chemistry-electrochemistry-nernst-equation-and-half-cells"
title: "Types of Half-Cells and Nernst Equation Fundamentals"
subject: "Chemistry"
chapter: "Electrochemistry"
description: "Core definitions, half-cell categories, thermodynamic derivation of the Nernst equation, and reaction quotient rules."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrochemistry, half-cells, basics]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** What limitation of standard electrode potentials ($E^\circ$) necessitates the use of the Nernst equation in real-world electrochemistry?
**Hint:** Think about the strict reference conditions required for measuring $E^\circ$ values.
**Solution:**
**Answer:**
1. Standard potentials $E^\circ$ apply only under strict standard laboratory conditions ($1\text{ M}$ ion concentration, $1\text{ bar}$ gas pressure, $298\text{ K}$).
2. In actual operating cells, concentrations and pressures deviate from unity as reactants are consumed and products form.
3. The Nernst equation tracks how electrode potentials and cell EMF change continuously with concentration, pressure, and temperature.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [electrochemistry, half-cells, metal-metal-ion]
- **Source:** lesson:nernst-equation-and-half-cells
- **Asset:** assets/galvanic-cell.webp

**Front:** What structural components make up a simple metal–metal ion half-cell, and how does the potential difference arise?
**Hint:** Consider what is immersed in what and the interface phenomenon.
**Solution:**
**Answer:**
1. A solid metal strip $\text{M}(\text{s})$ is dipped directly into an aqueous solution containing its own metal cations $\text{M}^{n+}(\text{aq})$.
2. An electrical double layer forms spontaneously at the metal–solution interface.
3. This charge separation establishes an equilibrium electrode potential.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrochemistry, half-cells, gas-electrode]
- **Source:** lesson:nernst-equation-and-half-cells
- **Asset:** assets/she-electrode.webp

**Front:** Why must an inert conductor like platinum ($\text{Pt}$) be used in a gas–gas ion electrode such as the Standard Hydrogen Electrode (SHE)?
**Hint:** Gases cannot perform a key physical function required of an electrical contact.
**Solution:**
**Answer:**
1. Gases lack electrical conductivity and cannot act as solid wires to transfer electrons into or out of the half-cell.
2. An inert platinum wire provides a catalytic surface for gas adsorption and conducts electrons without participating chemically in the redox reaction.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrochemistry, half-cells, redox-electrode]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** What distinguishes an oxidation–reduction (redox) electrode from a metal–metal ion electrode in terms of physical phases?
**Hint:** Look at how many metal phases are present in the half-cell mixture.
**Solution:**
**Answer:**
1. In a metal–metal ion electrode, the metal strip is a distinct solid reactant participating in the reaction ($\text{M}(\text{s}) \rightleftharpoons \text{M}^{n+} + n\text{e}^-$).
2. In a redox electrode, all chemical species (such as $\text{Fe}^{2+}$ and $\text{Fe}^{3+}$) are dissolved together in the same aqueous solution.
3. An inert platinum wire is used solely to transfer electrons without being consumed or deposited.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [electrochemistry, nernst-equation, half-cell]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Write the general Nernst reduction potential equation for a metal–metal ion half-cell $\text{M}^{n+}(\text{aq}) + n\text{e}^- \longrightarrow \text{M}(\text{s})$ at $298\text{ K}$.
**Hint:** Pure solids have unit activity and do not appear in the reaction quotient denominator in the usual way.
**Solution:**
**Answer:**
1. The reduction half-reaction is $\text{M}^{n+}(\text{aq}) + n\text{e}^- \rightarrow \text{M}(\text{s})$.
2. The reaction quotient is $Q = \frac{1}{[\text{M}^{n+}]}$ because pure solid activity is $1$.
3. At $298\text{ K}$, $E_{\text{M}^{n+}/\text{M}} = E^\circ_{\text{M}^{n+}/\text{M}} - \frac{0.059}{n} \log \frac{1}{[\text{M}^{n+}]}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrochemistry, nernst-equation, she]
- **Source:** lesson:nernst-equation-and-half-cells
- **Asset:** assets/she-electrode.webp

**Front:** How does the Nernst equation for a hydrogen gas electrode simplify under standard pressure ($P_{\text{H}_2} = 1\text{ bar}$) at $298\text{ K}$?
**Hint:** Express the result directly in terms of the logarithmic definition of pH.
**Solution:**
**Answer:**
1. The general expression is $E = E^\circ - 0.0591 \log \frac{P_{\text{H}_2}^{1/2}}{[\text{H}^+]}$.
2. Given $E^\circ = 0\text{ V}$ and $P_{\text{H}_2} = 1\text{ bar}$, the pressure term becomes $1$.
3. Since $-\log[\text{H}^+] = \text{pH}$, the potential simplifies to $E = -0.0591\,\text{pH}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrochemistry, nernst-equation, redox-couple]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Write the Nernst equation at $298\text{ K}$ for an oxidation–reduction electrode involving $\text{Fe}^{3+}(\text{aq}) + \text{e}^- \longrightarrow \text{Fe}^{2+}(\text{aq})$.
**Hint:** Both ionic species are in the aqueous phase and must be included in the reaction quotient $Q$.
**Solution:**
**Answer:**
1. The number of electrons transferred is $n = 1$.
2. The reaction quotient is $Q = \frac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}]}$ (reduced form over oxidized form).
3. Applying the Nernst equation gives $E = E^\circ - 0.0591 \log \frac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}]}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrochemistry, thermodynamics, free-energy]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Starting from the thermodynamic relation $\Delta G = \Delta G^\circ + RT \ln Q$ and electrical work $\Delta G = -nFE$, derive the general Nernst equation for $E_{\text{cell}}$.
**Hint:** Substitute the free energy expressions into the van't Hoff isotherm equation and divide by $-nF$.
**Solution:**
**Answer:**
1. Substitute $\Delta G = -nFE_{\text{cell}}$ and $\Delta G^\circ = -nFE^\circ_{\text{cell}}$ into $\Delta G = \Delta G^\circ + RT \ln Q$.
2. This yields $-nFE_{\text{cell}} = -nFE^\circ_{\text{cell}} + RT \ln Q$.
3. Divide every term by $-nF$ to obtain $E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{RT}{nF} \ln Q$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [electrochemistry, nernst-equation, constant-evaluation]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Show how the pre-factor $\frac{RT}{nF}$ transforms into $\frac{0.059}{n}$ at $298\text{ K}$ ($25^\circ\text{C}$).
**Hint:** Use base-10 conversion ($\ln x = 2.303 \log x$), $R = 8.314$, $T = 298$, and $F = 96500$.
**Solution:**
**Answer:**
1. Convert natural logarithm to base-10: $\ln Q = 2.303 \log Q$.
2. Multiply physical constants: $\frac{2.303 \times 8.314\text{ J mol}^{-1}\text{ K}^{-1} \times 298\text{ K}}{96500\text{ C mol}^{-1}}$.
3. The numerator evaluates to $5705.8$, which divided by $96500$ yields approximately $0.059\text{ V}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrochemistry, nernst-equation, le-chatelier]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Using Le Chatelier's principle and the Nernst equation, explain why increasing the concentration of reactant metal cations $[\text{M}^{n+}]$ increases the reduction potential $E_{\text{M}^{n+}/\text{M}}$.
**Hint:** Examine the logarithmic term $\log \frac{1}{[\text{M}^{n+}]}$.
**Solution:**
**Answer:**
1. Increasing $[\text{M}^{n+}]$ pushes the reduction equilibrium forward according to Le Chatelier's principle, increasing the tendency to gain electrons.
2. Mathematically, $E = E^\circ - \frac{0.059}{n} \log \frac{1}{[\text{M}^{n+]}}$ .
3. When $[\text{M}^{n+}]$ increases, $\frac{1}{[\text{M}^{n+}]}$ decreases, making $\log \frac{1}{[\text{M}^{n+}]}$ more negative and thus raising $E$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [electrochemistry, concentration, ph]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** How does increasing the pH of the acidic solution surrounding a hydrogen gas electrode affect its reduction potential?
**Hint:** Recall that higher pH means lower $[\text{H}^+]$ concentration.
**Solution:**
**Answer:**
1. The potential of a hydrogen electrode is given by $E = -0.0591\,\text{pH}$.
2. Increasing the pH means the hydrogen ion concentration $[\text{H}^+]$ decreases.
3. A lower $[\text{H}^+]$ concentration makes the reduction potential more negative (less oxidizing).

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electrochemistry, thermodynamics, properties]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Why is electrode potential ($E^\circ$) an intensive property while Gibbs free energy ($\Delta G^\circ$) is an extensive property?
**Hint:** Consider how each quantity behaves when a chemical half-reaction equation is multiplied by a scaling factor $2$.
**Solution:**
**Answer:**
1. Electrode potential $E^\circ$ measures electrical work per unit charge (intensive voltage); doubling the reaction scales both free energy change and total charge transferred proportionally, leaving potential unchanged.
2. Gibbs free energy $\Delta G^\circ = -nFE^\circ$ depends directly on the total moles of reactants consumed and electrons transferred (extensive).
3. Therefore, $E^\circ$ values are non-additive when combining half-reactions, whereas $\Delta G^\circ$ values are strictly additive.

---

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [electrochemistry, half-cell potentials, additivity]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Explain the correct formula for combining two standard reduction potentials $E^\circ_1$ and $E^\circ_2$ (with electron stoichiometry $n_1$ and $n_2$) to find the standard potential $E^\circ_3$ of a third combined half-reaction.
**Hint:** Use the additivity of $\Delta G^\circ$ rather than adding $E^\circ$ directly.
**Solution:**
**Answer:**
1. Since $\Delta G^\circ$ is additive, $\Delta G^\circ_3 = \Delta G^\circ_1 \pm \Delta G^\circ_2$.
2. Substituting $-nFE^\circ$ gives $-n_3 F E^\circ_3 = -n_1 F E^\circ_1 \pm (-n_2 F E^\circ_2)$.
3. Cancelling $-F$ yields the formula $E^\circ_3 = \frac{n_1 E^\circ_1 \pm n_2 E^\circ_2}{n_3}$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrochemistry, common-mistakes, mnp-trap]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** A student calculates $E^\circ_{\text{MnO}_4^-|\text{MnO}_2}$ by directly subtracting $E^\circ_{\text{MnO}_2|\text{Mn}^{2+}}$ from $E^\circ_{\text{MnO}_4^-|\text{Mn}^{2+}}$. Why is this calculation incorrect?
**Hint:** Review whether electrode potentials are intensive or extensive properties.
**Solution:**
**Answer:**
1. $E^\circ$ is an intensive property and is strictly non-additive when $n$ differs between half-reactions.
2. Directly subtracting $E^\circ$ values ignores the different numbers of electrons ($n_1 = 5$ vs $n_2 = 2$) transferred in each half-reaction.
3. The correct approach requires combining their extensive free energy changes: $\Delta G^\circ_3 = \Delta G^\circ_1 - \Delta G^\circ_2$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [electrochemistry, reaction-quotient, solids]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** Why must pure solids like $\text{Zn}(\text{s})$ and $\text{Cu}(\text{s})$ be excluded from the reaction quotient $Q$ in the Nernst equation?
**Hint:** What is the thermodynamic activity of a pure condensed phase at standard state?
**Solution:**
**Answer:**
1. The thermodynamic activity of a pure solid or pure liquid is taken as constant unity ($1$) under normal conditions.
2. Including them in $Q$ would be redundant since their effective concentration does not change as the phase is consumed or produced.
3. Only aqueous ion concentrations and gas partial pressures appear in $Q$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrochemistry, rules, stoichiometry]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** What is the golden rule regarding balancing coefficients before writing the reaction quotient $Q$ and electron count $n$ for the Nernst equation?
**Hint:** Think about what happens if stoichiometric coefficients are mismatched with powers in $Q$.
**Solution:**
**Answer:**
1. Always write and balance the overall redox or half-reaction completely before constructing $Q$ or identifying $n$.
2. Every reactant and product concentration in $Q$ must be raised to the exact power of its stoichiometric coefficient in the balanced equation.
3. Scaling the balanced equation changes both $n$ and the powers in $Q$, keeping the net potential $E$ invariant.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [electrochemistry, diagram, galvanic-cell]
- **Source:** lesson:nernst-equation-and-half-cells
- **Asset:** assets/galvanic-cell.webp

**Front:** In a standard Daniell cell linking zinc and copper metal–metal ion half-cells, what purpose does the salt bridge serve according to the Nernst framework?
**Hint:** Consider charge accumulation in the half-cell compartments during operation.
**Solution:**
**Answer:**
1. As the cell discharges, $\text{Zn}^{2+}$ accumulates at the anode and $\text{Cu}^{2+}$ is depleted at the cathode.
2. This charge imbalance would rapidly polarize the cell and stop current flow.
3. The salt bridge provides inert counter-ions ($\text{K}^+, \text{Cl}^-$) to maintain electrical neutrality in both compartments, allowing the Nernst potential to be sustained.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [electrochemistry, reference-electrode, calomel]
- **Source:** lesson:nernst-equation-and-half-cells
- **Asset:** assets/calomel-electrode.webp

**Front:** Identify the physical phases present inside a calomel reference electrode as depicted in electrochemical setups.
**Hint:** Look at the components mentioned in its structural representation $\text{Cl}^- \mid \text{Hg}_2\text{Cl}_2(\text{s}) \mid \text{Hg}(\text{l}) \mid \text{Pt}$.
**Solution:**
**Answer:**
1. Elemental liquid mercury ($\text{Hg}(\text{l})$) in contact with solid mercurous chloride calomel paste ($\text{Hg}_2\text{Cl}_2(\text{s})$).
2. An aqueous solution of potassium chloride ($\text{KCl}$) providing chloride ions ($\text{Cl}^-$).
3. A platinum wire or contact for electrical connection.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrochemistry, simultaneous-deposition, principle]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** What electrochemical condition must be satisfied for two different metal cations ($\text{A}^+$ and $\text{B}^+$) to undergo simultaneous deposition from solution?
**Hint:** Compare their individual reduction potentials given by the Nernst equation.
**Solution:**
**Answer:**
1. Simultaneous deposition occurs when the actual reduction potentials of both cationic species become equal ($E_{\text{A}^+/\text{A}} = E_{\text{B}^+/\text{B}}$).
2. Equating their Nernst expressions establishes a fixed concentration ratio $\frac{[\text{B}^+]}{[\text{A}^+]}$ governed by the difference in their standard potentials $E^\circ$.
3. As electrolysis proceeds, the concentration of the more noble metal drops until this ratio is reached, after which both deposit together.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [electrochemistry, quiz, nernst-equation]
- **Source:** lesson:nernst-equation-and-half-cells

**Front:** For the generic reduction half-reaction $\text{M}^{n+}(\text{aq}) + n\text{e}^- \longrightarrow \text{M}(\text{s})$, if $[\text{M}^{n+}]$ is diluted to $10^{-4}\text{ M}$, how does the reduction potential change at $298\text{ K}$ relative to its standard potential $E^\circ$?
**Hint:** Evaluate $\log(1 / 10^{-4}) = \log(10^4) = 4$ in the Nernst expression.
**Solution:**
**Answer:**
1. The Nernst equation is $E = E^\circ - \frac{0.059}{n} \log \frac{1}{[\text{M}^{n+}]}$.
2. Substituting $[\text{M}^{n+}] = 10^{-4}\text{ M}$ gives $\log \frac{1}{10^{-4}} = \log(10^4) = +4$.
3. Thus, $E = E^\circ - \frac{0.059}{n}(4) = E^\circ - \frac{0.236}{n}$, meaning the reduction potential decreases by $\frac{0.236}{n}\text{ V}$ compared to $E^\circ$.
