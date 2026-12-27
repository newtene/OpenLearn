---
deckId: "jee-chemistry-ionic-equilibrium-ph-weak-acids-bases-polyprotic-isohydric-deck-02"
lessonId: "jee-chemistry-ionic-equilibrium-ph-weak-acids-bases-polyprotic-isohydric"
title: "pH of Weak Acids, Weak Bases, Mixtures, Polyprotic Acids, and Isohydric Solutions Deck 2"
subject: "Chemistry"
chapter: "Ionic Equilibrium"
description: "Covers weak acid plus strong acid mixtures, mixtures of two weak acids, polyprotic acids, and isohydric solutions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [mixtures, strong-acid, weak-acid, common-ion]
- **Source:** weak-acid-strong-acid-mixture

**Front:** What physical phenomenon occurs when a strong acid and a weak acid are mixed together in the same aqueous solution?
**Hint:** Consider Le Chatelier's principle and how excess $\text{H}^+$ ions affect equilibrium.
**Solution:**
**Answer:**
1. The strong acid dissociates completely, flooding the solution with $\text{H}^+$ ions.
2. This excess $\text{H}^+$ acts as a common ion.
3. By Le Chatelier's principle, the weak acid's dissociation equilibrium is shifted backward, strongly suppressing its ionization ($\alpha \ll 1$).

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mixtures, strong-acid, weak-acid, hydrogen-ion]
- **Source:** weak-acid-strong-acid-mixture

**Front:** In a mixture of a strong acid ($C_1$) and a monoprotic weak acid ($C_2$), what is the primary source determining $[\text{H}^+]$ and how is the weak acid's contribution expressed?
**Hint:** Express $[\text{H}^+]$ as the sum of strong acid contribution and suppressed weak acid contribution.
**Solution:**
**Answer:**
1. $[\text{H}^+] = C_1 + C_2\alpha$.
2. Because the strong acid concentration $C_1$ dominates, $[\text{H}^+] \approx C_1$ in most standard cases.
3. The weak acid's suppressed dissociation contributes $C_2\alpha \approx C_2 \frac{K_a}{C_1}$.

## Card 3
- **Type:** application
- **Difficulty:** hard
- **Tags:** [h2s-mixtures, precipitation, sulfides, multi-step]
- **Source:** example-7

**Front:** In a mixture of $0.1\text{ M HCl}$ and $0.1\text{ M H}_2\text{S}$, why is the concentration of sulfide ions $[\text{S}^{2-}]$ extremely small ($10^{-20}\text{ M}$)?
**Hint:** Examine the product of the two successive dissociation constants $K_{a1}$ and $K_{a2}$ divided by $[\text{H}^+]^2$.
**Solution:**
**Answer:**
1. Combining both steps of $\text{H}_2\text{S}$ dissociation gives $K_{a1}K_{a2} = \frac{[\text{H}^+]^2[\text{S}^{2-}]}{[\text{H}_2\text{S}]}$.
2. Rearranging for $[\text{S}^{2-}]$ yields $[\text{S}^{2-}] = \frac{K_{a1}K_{a2}[\text{H}_2\text{S}]}{[\text{H}^+]^2}$.
3. High $[\text{H}^+] = 0.1\text{ M}$ from $\text{HCl}$ in the denominator squared ($10^{-2}$) heavily depresses $[\text{S}^{2-}]$.

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [two-weak-acids, mixtures, mutual-suppression]
- **Source:** mixture-two-weak-acids

**Front:** What happens when two different weak monoprotic acids ($\text{HA}_1$ and $\text{HA}_2$) are mixed in the same beaker?
**Hint:** Do they dissociate independently, or do they affect each other's ionization?
**Solution:**
**Answer:**
1. Both weak acids partially dissociate and contribute $\text{H}^+$ ions to a single shared pool.
2. Each acid's hydronium ions suppress the dissociation of the other via mutual common ion effect.
3. Both equilibria must be satisfied simultaneously using the shared $[\text{H}^+]$.

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [two-weak-acids, derivation, hydrogen-ion-formula]
- **Source:** mixture-two-weak-acids

**Front:** Derive the formula $[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}$ for a mixture of two weak acids of concentrations $C_1, C_2$ and dissociation constants $K_{a1}, K_{a2}$.
**Hint:** Write approximate expressions for each acid's dissociated anion concentration and substitute into the sum of $K_a$ equations.
**Solution:**
**Answer:**
1. Assuming small degrees of dissociation, $[\text{H}^+] = C_1\alpha_1 + C_2\alpha_2$.
2. Since $\alpha_1 = \frac{K_{a1}}{[\text{H}^+]}$ and $\alpha_2 = \frac{K_{a2}}{[\text{H}^+]}$, substitute into $[\text{H}^+]$: $[\text{H}^+] = \frac{K_{a1}C_1 + K_{a2}C_2}{[\text{H}^+]}$.
3. Cross-multiply to obtain $[\text{H}^+]^2 = K_{a1}C_1 + K_{a2}C_2 \implies [\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}$.

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [two-weak-acids, degree-of-dissociation, ratio]
- **Source:** mixture-two-weak-acids

**Front:** What is the relationship between the ratio of degrees of dissociation ($\alpha_1 / \alpha_2$) and the dissociation constants ($K_{a1} / K_{a2}$) in a mixture of two weak acids?
**Hint:** Express $\alpha_1$ and $\alpha_2$ in terms of $K_a$ and the shared $[\text{H}^+]$.
**Solution:**
**Answer:**
1. $\alpha_1 = \frac{K_{a1}}{[\text{H}^+]}$ and $\alpha_2 = \frac{K_{a2}}{[\text{H}^+]}$.
2. Taking their ratio eliminates the common $[\text{H}^+]$ term.
3. $\frac{\alpha_1}{\alpha_2} = \frac{K_{a1}}{K_{a2}}$, meaning degrees of dissociation are directly proportional to acid strengths.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical-problem, mixture-weak-acids, pH-calculation]
- **Source:** example-8

**Front:** Calculate the $\text{pH}$ of a mixture containing $\text{HOCl}$ ($K_{a1} = 2 \times 10^{-4}, C_1 = 0.01\text{ M}$) and $\text{CH}_3\text{COOH}$ ($K_{a2} = 2 \times 10^{-5}, C_2 = 0.1\text{ M}$).
**Hint:** Apply the formula $[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}$ and take $-\log$.
**Solution:**
**Answer:**
1. $[\text{H}^+] = \sqrt{(2 \times 10^{-4} \times 0.01) + (2 \times 10^{-5} \times 0.1)} = \sqrt{2 \times 10^{-6} + 2 \times 10^{-6}} = \sqrt{4 \times 10^{-6}} = 2 \times 10^{-3}\text{ M}$.
2. $\text{pH} = -\log(2 \times 10^{-3}) = 3 - \log 2 = 3 - 0.3010 = 2.69$.

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [polyprotic-acids, diprotic, dissociation-steps]
- **Source:** polyprotic-acids

**Front:** Why is the second dissociation constant ($K_{a2}$) of a diprotic acid $\text{H}_2\text{A}$ almost always significantly smaller than its first dissociation constant ($K_{a1}$)?
**Hint:** Consider electrostatic forces when removing a positive proton from a negatively charged ion.
**Solution:**
**Answer:**
1. The first dissociation removes $\text{H}^+$ from a neutral $\text{H}_2\text{A}$ molecule.
2. The second dissociation removes $\text{H}^+$ from a negatively charged $\text{HA}^-$ ion.
3. Electrostatic attraction holds the proton more tightly to the negative anion, making $K_{a2} \ll K_{a1}$.

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [polyprotic-acids, hydronium-concentration, diprotic]
- **Source:** polyprotic-acids

**Front:** Write the exact expression for the total hydronium ion concentration $[\text{H}_3\text{O}^+]_T$ produced by a diprotic weak acid $\text{H}_2\text{A}$ of concentration $c$ with ionization fractions $\alpha_1$ and $\alpha_2$.
**Hint:** Sum the contributions from step 1 and step 2.
**Solution:**
**Answer:**
1. Step I produces $c\alpha_1$ moles of $\text{H}_3\text{O}^+$ per liter.
2. Step II ionizes a fraction $\alpha_2$ of the intermediate $\text{HA}^-$, adding $c\alpha_1\alpha_2$ of $\text{H}_3\text{O}^+$.
3. Total $[\text{H}_3\text{O}^+]_T = c\alpha_1 + c\alpha_1\alpha_2 = c\alpha_1(1 + \alpha_2)$.

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [polyprotic-acids, approximation, first-step]
- **Source:** polyprotic-acids

**Front:** Under what standard condition can the calculation of pH for a diprotic weak acid be simplified to considering only the first dissociation step ($K_{a1}$)?
**Hint:** Relate $K_{a2}$ to $K_{a1}$ and $\alpha_2$ to $1$.
**Solution:**
**Answer:**
1. When $K_{a2} \ll K_{a1}$ (which holds for almost all common weak polyprotic acids).
2. The second step contributes a negligible amount of $\text{H}^+$ ($1 - \alpha_2 \approx 1$).
3. The formula reduces to the monoprotic approximation: $[\text{H}^+] \approx \sqrt{K_{a1} c}$.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isohydric-solutions, definition, common-ion]
- **Source:** isohydric-solutions

**Front:** What defines **isohydric solutions** when two electrolyte solutions are mixed together?
**Hint:** What specific ion concentration must be identical, and what happens to dissociation upon mixing?
**Solution:**
**Answer:**
1. Isohydric solutions are solutions that already contain the exact same concentration of a common ion (typically $[\text{H}^+]$ for acids).
2. When mixed, because their common ion concentrations are equal, no net shift in equilibrium occurs.
3. Therefore, the degree of dissociation $\alpha$ of each electrolyte remains completely unchanged.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [isohydric-solutions, weak-acids, condition]
- **Source:** isohydric-solutions

**Front:** State the mathematical condition for two weak monoprotic acids ($\text{HA}_1$ and $\text{HA}_2$) of concentrations $C_1, C_2$ and constants $K_{a1}, K_{a2}$ to be isohydric.
**Hint:** Equate their approximate hydrogen ion concentrations $[\text{H}^+]_1 = [\text{H}^+]_2$.
**Solution:**
**Answer:**
1. $[\text{H}^+]_1 = \sqrt{K_{a1}C_1}$ and $[\text{H}^+]_2 = \sqrt{K_{a2}C_2}$.
2. Equating them gives $K_{a1}C_1 = K_{a2}C_2$.
3. Alternatively expressed as a ratio: $\frac{K_{a1}}{K_{a2}} = \frac{C_2}{C_1}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [isohydric-solutions, numerical-problem, weak-acids]
- **Source:** quick-check-2

**Front:** Two weak acids $\text{HA}_1$ ($K_{a1} = 4 \times 10^{-5}$) and $\text{HA}_2$ ($K_{a2} = 1 \times 10^{-5}$) form isohydric solutions. If $C_1 = 0.05\text{ M}$, what is $C_2$?
**Hint:** Use the isohydric condition $K_{a1}C_1 = K_{a2}C_2$ and solve for $C_2$.
**Solution:**
**Answer:**
1. Isohydric condition: $K_{a1}C_1 = K_{a2}C_2$.
2. $C_2 = \frac{K_{a1}C_1}{K_{a2}} = \frac{(4 \times 10^{-5})(0.05)}{1 \times 10^{-5}}$.
3. $C_2 = 4 \times 0.05 = 0.20\text{ M}$.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, mixtures, weak-acids, misconceptions]
- **Source:** common-mistakes

**Front:** Why is it incorrect to calculate the hydronium ion concentration of a mixture of two weak acids by simply adding their independent $[\text{H}^+]$ values ($\sqrt{K_{a1}C_1} + \sqrt{K_{a2}C_2}$)?
**Hint:** Think about how each acid influences the other's ionization state.
**Solution:**
**Answer:**
1. Simple addition ignores the mutual common ion suppression each acid exerts on the other.
2. The dissociation of each weak acid is suppressed by the presence of $\text{H}^+$ from the other acid.
3. The correct combined expression requires summing inside the square root: $[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}$.

## Card 15
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-adapted, mixtures, hydrogen-ion-concentration]
- **Source:** quiz-pwp-4

**Front:** (Quiz-Style) A solution contains two weak acids: $0.01\text{ M HA}_1$ ($K_{a1} = 2 \times 10^{-4}$) and $0.1\text{ M HA}_2$ ($K_{a2} = 2 \times 10^{-5}$). What is the resulting $[\text{H}^+]$?
**Hint:** Substitute the given values into $[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}$.
**Solution:**
**Answer:**
1. $[\text{H}^+] = \sqrt{(2 \times 10^{-4} \times 0.01) + (2 \times 10^{-5} \times 0.1)}$.
2. $[\text{H}^+] = \sqrt{2 \times 10^{-6} + 2 \times 10^{-6}} = \sqrt{4 \times 10^{-6}}$.
3. $[\text{H}^+] = 2 \times 10^{-3}\text{ M}$.

## Card 16
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-adapted, polyprotic, sulfide-ion]
- **Source:** quiz-pwp-5

**Front:** (Quiz-Style) In a solution that is $0.1\text{ M HCl}$ and $0.1\text{ M H}_2\text{S}$ ($K_{a1} = 10^{-7}, K_{a2} = 10^{-14}$), what is the calculated concentration of $[\text{S}^{2-}]$?
**Hint:** Use $[\text{S}^{2-}] = \frac{K_{a1}K_{a2}[\text{H}_2\text{S}]}{[\text{H}^+]^2}$ with $[\text{H}^+] = 0.1\text{ M}$.
**Solution:**
**Answer:**
1. Strong acid $\text{HCl}$ fixes $[\text{H}^+] = 0.1\text{ M} = 10^{-1}\text{ M}$.
2. First step gives $\alpha_1 = 10^{-6}$; second step gives $\alpha_2 = 10^{-13}$.
3. $[\text{S}^{2-}] = C\alpha_1\alpha_2 = 0.1 \times 10^{-6} \times 10^{-13} = 10^{-20}\text{ M}$.

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [diprotic-acid, speciation, conjugate-base]
- **Source:** polyprotic-acids

**Front:** What are the intermediate species and fully ionized anion formed during the successive dissociation steps of a diprotic acid $\text{H}_2\text{A}$?
**Hint:** Track the sequential loss of protons one by one.
**Solution:**
**Answer:**
1. First dissociation: $\text{H}_2\text{A} \rightleftharpoons \text{H}^+ + \text{HA}^-$ (produces hydrogen ion and hydrogen-anion $\text{HA}^-$).
2. Second dissociation: $\text{HA}^- \rightleftharpoons \text{H}^+ + \text{A}^{2-}$ (produces hydrogen ion and fully ionized divalent anion $\text{A}^{2-}$).

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, diprotic-acids, strong-acid-mixture]
- **Source:** common-mistakes

**Front:** Why is it invalid to apply the standard pure diprotic acid formula $\alpha_1 = \sqrt{K_{a1}/c}$ to $\text{H}_2\text{S}$ when dissolved in a strong acid like $0.1\text{ M HCl}$?
**Hint:** Consider what sets $[\text{H}^+]$ in the presence of a strong acid.
**Solution:**
**Answer:**
1. In pure water, $\text{H}_2\text{S}$ is the primary source of $\text{H}^+$.
2. In the presence of $0.1\text{ M HCl}$, $[\text{H}^+]_T$ is dominated entirely by $\text{HCl}$ ($0.1\text{ M}$).
3. The high external $[\text{H}^+]$ suppresses both dissociation steps of $\text{H}_2\text{S}$, invalidating pure-solution formulas.

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [polyprotic-acids, quick-check, diprotic-pH]
- **Source:** quick-check-3

**Front:** For a $0.1\text{ M}$ solution of a diprotic weak acid $\text{H}_2\text{A}$ with $K_{a1} = 10^{-5}$ and $K_{a2} = 10^{-11}$, what is the approximate pH?
**Hint:** Use the first-step approximation $[\text{H}^+] \approx \sqrt{K_{a1} c}$.
**Solution:**
**Answer:**
1. Since $K_{a2} \ll K_{a1}$, calculate $[\text{H}^+]$ from step 1 alone.
2. $[\text{H}^+] \approx \sqrt{10^{-5} \times 0.1} = \sqrt{10^{-6}} = 10^{-3}\text{ M}$.
3. $\text{pH} = -\log(10^{-3}) = 3$.

## Card 20
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [summary-table, mixtures, polyprotic]
- **Source:** formula-summary

**Front:** List the key master formulas for hydronium ion concentration in: (a) weak acid + strong acid, (b) mixture of two weak acids, and (c) diprotic weak acid (first-step approximation).
**Hint:** Recall the square root and sum forms for each scenario.
**Solution:**
**Answer:**
1. Weak + Strong Acid: $[\text{H}^+] \approx C_1$ (strong acid dominates).
2. Two Weak Acids: $[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}$.
3. Diprotic Acid ($K_{a2} \ll K_{a1}$): $[\text{H}^+] \approx \sqrt{K_{a1} c}$.
