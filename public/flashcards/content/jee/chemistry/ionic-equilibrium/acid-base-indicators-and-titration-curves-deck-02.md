---
deckId: "jee-chemistry-ionic-equilibrium-acid-base-indicators-and-titration-curves-deck-02"
lessonId: "jee-chemistry-ionic-equilibrium-acid-base-indicators-and-titration-curves"
title: "Acid-Base Indicators and Titration Curves Deck 2"
subject: "Chemistry"
chapter: "Ionic Equilibrium"
description: "Advanced titration curves, step-by-step pH calculations at various stages of titrating polyprotic acids like phosphoric acid (H3PO4) against strong bases, and numerical problem-solving traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [polyprotic-acids, titration-curves, phosphoric-acid]
- **Source:** lesson-notes-sec-6

**Front:**
Why does the titration curve of a triprotic acid like phosphoric acid ($\text{H}_3\text{PO}_4$) against a strong base ($\text{NaOH}$) exhibit **three buffer regions** and **three equivalence points**?

**Hint:**
Consider how many dissociable protons a triprotic acid has and how they dissociate.

**Solution:**
**Answer:**
1. A triprotic acid ($\text{H}_3\text{PO}_4$) loses its three protons one by one in three distinct sequential stages, each characterised by its own dissociation constant ($K_{a1}, K_{a2}, K_{a3}$).
2. Each neutralisation stage forms a distinct buffer region and an equivalence point corresponding to the complete conversion to $\text{H}_2\text{PO}_4^-$, $\text{HPO}_4^{2-}$, and $\text{PO}_4^{3-}$ respectively.


## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [polyprotic-acids, initial-pH, weak-acid]
- **Source:** lesson-notes-sec-6

**Front:**
What formula is used to calculate the initial pH of a weak polyprotic acid solution (such as $0.1\text{ M H}_3\text{PO}_4$ with $\text{p}K_{a1} = 3$) before any titrant is added?

**Hint:**
Treat it as a monoprotic weak acid using only its first dissociation constant $K_{a1}$.

**Solution:**
**Answer:**
1. Before adding any base, only the weak acid $\text{H}_3\text{PO}_4$ is present in concentration $C$.
2. Using the standard weak-acid approximation:
$$\text{pH} = \frac{1}{2}(\text{p}K_{a1} - \log C)$$
3. For $0.1\text{ M H}_3\text{PO}_4$ with $\text{p}K_{a1} = 3$:
$$\text{pH} = \frac{1}{2}(3 - \log 0.1) = \frac{1}{2}(3 + 1) = 2$$


## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [polyprotic-acids, buffer-region, half-equivalence]
- **Source:** lesson-notes-sec-6

**Front:**
What is the pH at the **first half-equivalence point** when titrating $\text{H}_3\text{PO}_4$ with $\text{NaOH}$ (e.g., adding $25\text{ mL}$ of $0.1\text{ M NaOH}$ to $50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$)?

**Hint:**
Analyze the stoichiometry of the reaction producing $\text{H}_3\text{PO}_4$ and $\text{NaH}_2\text{PO}_4$ in equimolar amounts.

**Solution:**
**Answer:**
1. Reaction: $\text{H}_3\text{PO}_4 + \text{NaOH} \longrightarrow \text{NaH}_2\text{PO}_4 + \text{H}_2\text{O}$.
2. Adding $2.5\text{ mmol NaOH}$ to $5\text{ mmol H}_3\text{PO}_4$ leaves $2.5\text{ mmol H}_3\text{PO}_4$ and forms $2.5\text{ mmol NaH}_2\text{PO}_4$.
3. This is an equimolar acidic buffer ($[\text{H}_3\text{PO}_4] = [\text{H}_2\text{PO}_4^-]$).
4. By Henderson-Hasselbalch:
$$\text{pH} = \text{p}K_{a1} + \log\left(\frac{2.5}{2.5}\right) = \text{p}K_{a1} + 0 = \text{p}K_{a1}$$


## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [polyprotic-acids, equivalence-point, amphoteric]
- **Source:** lesson-notes-sec-6

**Front:**
What formula determines the pH at the **first equivalence point** of a diprotic or triprotic acid titration (e.g., when $\text{H}_3\text{PO}_4$ is completely converted to $\text{H}_2\text{PO}_4^-$)?

**Hint:**
Identify the dominant species present at the first equivalence point and recall the formula for amphoteric salts of polyprotic acids.

**Solution:**
**Answer:**
1. At the first equivalence point, all $\text{H}_3\text{PO}_4$ is converted into the amphoteric dihydrogen phosphate ion ($\text{H}_2\text{PO}_4^-$).
2. The pH of an amphoteric species solution depends on the two surrounding $pK_a$ values:
$$\text{pH} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$$
3. Independent of concentration $C$ (provided dissociation is moderate).


## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [polyprotic-acids, calculations, titration-curves]
- **Source:** lesson-notes-sec-6

**Front:**
Calculate the pH after adding $90\text{ mL}$ of $0.1\text{ M NaOH}$ to $50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$ ($\text{p}K_{a1} = 3, \text{p}K_{a2} = 7, \text{p}K_{a3} = 11$).

**Hint:**
Determine moles of acid and base reacted past the first equivalence point ($50\text{ mL}$). The remaining buffer is $\text{H}_2\text{PO}_4^- / \text{HPO}_4^{2-}$.

**Solution:**
**Answer:**
1. Initial acid = $50 \times 0.1 = 5\text{ mmol}$. First equivalence requires $50\text{ mL}$ ($5\text{ mmol NaOH}$).
2. Total $\text{NaOH}$ added = $90\text{ mL}$ ($9\text{ mmol}$).
3. The first $50\text{ mL}$ forms $5\text{ mmol NaH}_2\text{PO}_4$.
4. The remaining $40\text{ mL}$ ($4\text{ mmol NaOH}$) reacts with $4\text{ mmol NaH}_2\text{PO}_4$ to form $4\text{ mmol Na}_2\text{HPO}_4$, leaving $1\text{ mmol NaH}_2\text{PO}_4$.
5. Buffer system: $[\text{H}_2\text{PO}_4^-] = 1\text{ mmol}$, $[\text{HPO}_4^{2-}] = 4\text{ mmol}$.
$$\text{pH} = \text{p}K_{a2} + \log\frac{[\text{HPO}_4^{2-}]}{[\text{H}_2\text{PO}_4^-]} = 7 + \log\left(\frac{4}{1}\right) = 7 + 0.6 = 7.6$$


## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [polyprotic-acids, second-equivalence, amphoteric]
- **Source:** lesson-notes-sec-6

**Front:**
What is the formula for calculating the pH at the **second equivalence point** of a triprotic acid titration (e.g., solution containing $\text{HPO}_4^{2-}$)?

**Hint:**
This equivalence point is midway between the second and third dissociation stages.

**Solution:**
**Answer:**
1. At the second equivalence point, all acid is converted into $\text{HPO}_4^{2-}$, which is an amphoteric species governed by $\text{p}K_{a2}$ and $\text{p}K_{a3}$.
2. The formula is:
$$\text{pH} = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2}$$
3. For example, if $\text{p}K_{a2} = 7$ and $\text{p}K_{a3} = 11$, $\text{pH} = \frac{7 + 11}{2} = 9$.


## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [polyprotic-acids, third-equivalence, salt-hydrolysis]
- **Source:** lesson-notes-sec-6

**Front:**
Explain how to calculate the pH at the **third equivalence point** when titrating $50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$ with $0.1\text{ M NaOH}$ ($150\text{ mL}$ added, $\text{p}K_{a3} = 11$).

**Hint:**
At the 3rd equivalence point, the solute is $\text{Na}_3\text{PO}_4$, which is a salt of a weak acid ($\text{HPO}_4^{2-}$) and strong base ($\text{NaOH}$).

**Solution:**
**Answer:**
1. Total $\text{NaOH}$ added = $150\text{ mL}$ ($15\text{ mmol}$), converting $5\text{ mmol H}_3\text{PO}_4$ into $5\text{ mmol Na}_3\text{PO}_4$.
2. Total volume = $50 + 150 = 200\text{ mL} = 0.2\text{ L}$. Concentration $C = \frac{5}{200} = \frac{1}{40}\text{ M}$.
3. $\text{Na}_3\text{PO}_4$ undergoes salt hydrolysis of $\text{PO}_4^{3-}$ with $\text{p}K_{a3} = 11$:
$$\text{pH} = \frac{1}{2}(\text{p}K_w + \text{p}K_{a3} + \log C) = \frac{1}{2}\left(14 + 11 + \log\frac{1}{40}\right) = 11.7$$


## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [excess-base, strong-base, titration]
- **Source:** lesson-notes-sec-6

**Front:**
How do you calculate the pH when **excess strong base** ($\text{NaOH}$) is added past the final equivalence point of a titration (e.g., $200\text{ mL}$ of $0.1\text{ M NaOH}$ added to $50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$)?

**Hint:**
Neglect salt hydrolysis when strong base is in significant excess; calculate excess $[\text{OH}^-]$.

**Solution:**
**Answer:**
1. Calculate total moles of $\text{NaOH}$ added and subtract the stoichiometric moles required for neutralisation to find excess $\text{NaOH}$.
2. Divide excess moles by the **total volume** of the mixture to find $[\text{OH}^-]$.
3. Calculate $\text{pOH} = -\log[\text{OH}^-]$ and then $\text{pH} = 14 - \text{pOH}$.
4. Salt hydrolysis of the weak acid anion is neglected in the presence of excess strong base.


## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [summary-table, titration-curve, polyprotic]
- **Source:** lesson-notes-sec-6

**Front:**
Summarise the key pH milestones across the titration of $50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$ with $0.1\text{ M NaOH}$ at $0\text{ mL}$, $50\text{ mL}$, $100\text{ mL}$, and $150\text{ mL}$ ($\text{p}K_{a1}=3, \text{p}K_{a2}=7, \text{p}K_{a3}=11$).

**Hint:**
Recall initial weak acid, 1st equivalence, 2nd equivalence, and 3rd equivalence pH formulas.

**Solution:**
**Answer:**
1. **$0\text{ mL}$ (Initial):** Pure $\text{H}_3\text{PO}_4 \implies \text{pH} = \frac{1}{2}(3 - (-1)) = 2.0$.
2. **$50\text{ mL}$ (1st Equivalence):** Amphoteric $\text{H}_2\text{PO}_4^- \implies \text{pH} = \frac{3 + 7}{2} = 5.0$.
3. **$100\text{ mL}$ (2nd Equivalence):** Amphoteric $\text{HPO}_4^{2-} \implies \text{pH} = \frac{7 + 11}{2} = 9.0$.
4. **$150\text{ mL}$ (3rd Equivalence):** Hydrolysis of $\text{PO}_4^{3-} \implies \text{pH} = 11.7$.


## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, summary, indicators]
- **Source:** lesson-notes-sec-8

**Front:**
What is the standard formula relating the normality and volume of two reacting solutions at the equivalence point, and what are its units?

**Hint:**
Classic stoichiometry equation for neutralisation titrations.

**Solution:**
**Answer:**
1. **Formula:** $N_1 V_1 = N_2 V_2$.
2. **Units:** $V_1$ and $V_2$ can be in $\text{mL}$ or $\text{L}$ (provided both use the same unit), and $N_1, N_2$ are in equivalents/litre (normality).


## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, indicators, Henderson-Hasselbalch]
- **Source:** lesson-notes-sec-8

**Front:**
Write the Henderson-Hasselbalch equation for a weak organic acid indicator $\text{HA}$ and state its pH transition range formula.

**Hint:**
pH depends on $\text{p}K_{\text{In}}$ plus log of conjugate base over acid.

**Solution:**
**Answer:**
1. **Indicator Equation:**
$$\text{pH} = \text{p}K_{\text{In}} + \log\frac{[\text{A}^-]}{[\text{HA}]}$$
2. **Transition Range:**
$$\text{pH range} = \text{p}K_{\text{In}} - 1 \text{ to } \text{p}K_{\text{In}} + 1$$


## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [formulas, polyprotic, equivalence-point]
- **Source:** lesson-notes-sec-8

**Front:**
What are the general formulas for calculating the pH at the **first** and **second equivalence points** of a triprotic acid titration?

**Hint:**
Both involve averaging adjacent $\text{p}K_a$ values for amphoteric intermediate anions.

**Solution:**
**Answer:**
1. **First Equivalence Point ($\text{H}_2\text{PO}_4^-$):**
$$\text{pH} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$$
2. **Second Equivalence Point ($\text{HPO}_4^{2-}$):**
$$\text{pH} = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2}$$


## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, traps, polyprotic-acids]
- **Source:** lesson-notes-sec-7

**Front:**
**Common Mistake / JEE Trap:** When calculating the pH at the third equivalence point of $\text{H}_3\text{PO}_4$ titration, why is it incorrect to use the amphoteric average formula $\frac{\text{p}K_{a2} + \text{p}K_{a3}}{2}$?

**Hint:**
Check what species is actually present at the 3rd equivalence point ($150\text{ mL NaOH}$).

**Solution:**
**Answer:**
1. **Wrong Reasoning:** Trying to average $\text{p}K_{a2}$ and $\text{p}K_{a3}$ at the 3rd equivalence point.
2. **Reality:** At the 3rd equivalence point, the species present is $\text{PO}_4^{3-}$, which cannot accept another proton to become a higher acid; it is the conjugate base of $\text{HPO}_4^{2-}$ ($\text{p}K_{a3}$).
3. **Correct Formula:** It is a weak acid-strong base salt undergoing anion hydrolysis: $\text{pH} = \frac{1}{2}(\text{p}K_w + \text{p}K_{a3} + \log C)$.


## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, traps, indicators]
- **Source:** lesson-notes-sec-7

**Front:**
**Common Mistake / JEE Trap:** A student calculates $\text{p}K_b = 4.7$ for a basic indicator and writes down its pH range as $3.7 - 5.7$. Identify the error.

**Hint:**
Remember that basic indicator equations yield the pOH range, not the pH range directly.

**Solution:**
**Answer:**
1. **Error:** Failing to convert pOH to pH.
2. **Reality:** $\text{p}K_b \pm 1$ gives the **pOH range** ($3.7 - 5.7$).
3. **Correction:** Convert to pH using $\text{pH} = 14 - \text{pOH}$:
$$\text{pH range} = (14 - 5.7) \text{ to } (14 - 3.7) = 8.3 \text{ to } 10.3$$


## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [indicators, titration-curves, selection]
- **Source:** lesson-notes-sec-4

**Front:**
How do you select the correct indicator for a specific acid-base titration based on its titration curve?

**Hint:**
Compare the indicator's pH transition window with the steepest portion of the pH curve.

**Solution:**
**Answer:**
1. Inspect the titration curve to find the steep vertical pH jump around the equivalence point.
2. Choose an indicator whose **entire pH transition range ($\text{p}K_{\text{In}} \pm 1$) lies entirely within this vertical jump**.
3. This ensures that the addition of a single drop of titrant across the equivalence point spans the indicator's range and produces an instantaneous colour change.


## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [indicators, equilibrium, pH-shift]
- **Source:** lesson-notes-sec-2

**Front:**
In the equilibrium of an acidic indicator $\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$, what happens to the indicator colour when strong acid is added to the solution?

**Hint:**
Apply Le Chatelier's principle to the presence of extra $\text{H}^+$ ions.

**Solution:**
**Answer:**
1. Adding a strong acid introduces a high concentration of $\text{H}^+$ ions.
2. By Le Chatelier's principle, the equilibrium shifts to the **left** to consume the excess $\text{H}^+$.
3. This increases the concentration of the unionised form ($\text{HA}$), causing the solution to exhibit its **acidic colour ($X$)**.


## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [indicators, equilibrium, pH-shift]
- **Source:** lesson-notes-sec-2

**Front:**
In the equilibrium of an acidic indicator $\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$, what happens to the indicator colour when strong base ($\text{OH}^-$) is added?

**Hint:**
Consider how $\text{OH}^-$ ions react with $\text{H}^+$ ions in the solution.

**Solution:**
**Answer:**
1. Adding $\text{OH}^-$ ions neutralises $\text{H}^+$ ions to form $\text{H}_2\text{O}$, reducing $[\text{H}^+]$.
2. By Le Chatelier's principle, the equilibrium shifts to the **right** to replace the consumed $\text{H}^+$.
3. This increases the concentration of the ionised conjugate base ($\text{A}^-$), causing the solution to exhibit its **basic colour ($Y$)**.


## Card 18
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [polyprotic-acids, buffer-region, calculation]
- **Source:** lesson-notes-sec-6

**Front:**
In the titration of $50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$ with $0.1\text{ M NaOH}$, what is the pH after adding $125\text{ mL}$ of $\text{NaOH}$ ($\text{p}K_{a3} = 11$)?

**Hint:**
Identify which stage of neutralisation corresponds to $125\text{ mL}$ ($75\text{ mL}$ past the 2nd equivalence point).

**Solution:**
**Answer:**
1. The 2nd equivalence point is at $100\text{ mL}$ ($10\text{ mmol NaOH}$).
2. Adding $125\text{ mL}$ ($12.5\text{ mmol}$) means $2.5\text{ mmol}$ of $\text{NaOH}$ reacts past the 2nd equivalence point, converting half of the $5\text{ mmol Na}_2\text{HPO}_4$ into $\text{Na}_3\text{PO}_4$.
3. This forms an equimolar buffer of $\text{HPO}_4^{2-}$ and $\text{PO}_4^{3-}$ ($2.5\text{ mmol}$ each).
4. Using $\text{p}K_{a3}$:
$$\text{pH} = \text{p}K_{a3} + \log\left(\frac{2.5}{2.5}\right) = 11 + 0 = 11$$


## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [titration-curves, buffer-regions]
- **Source:** lesson-notes-sec-6

**Front:**
Where do the flat regions (buffers) occur on the titration curve of a polyprotic acid like phosphoric acid against a strong base?

**Hint:**
Think about half-equivalence points where acid and its conjugate base are equal in concentration.

**Solution:**
**Answer:**
1. The flat regions (buffer zones) occur around each **half-equivalence point** ($25\text{ mL}$, $75\text{ mL}$, and $125\text{ mL}$ for $0.1\text{ M H}_3\text{PO}_4$).
2. At these points, the acid and its respective conjugate base are present in equal concentrations, so $\text{pH} = \text{p}K_{a1}, \text{p}K_{a2}, \text{ and } \text{p}K_{a3}$ respectively.


## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, polyprotic-acids, calculation]
- **Source:** lesson-notes-quiz-ind-6

**Front:**
When $50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$ ($\text{p}K_{a1} = 3, \text{p}K_{a2} = 7, \text{p}K_{a3} = 11$) is titrated with $0.1\text{ M NaOH}$, what is the pH after adding $90\text{ mL}$ of $\text{NaOH}$? (Adapted from OpenLearn Quiz)

**Hint:**
Calculate remaining $\text{H}_2\text{PO}_4^-$ and formed $\text{HPO}_4^{2-}$ after $90\text{ mL}$ of base, then apply Henderson-Hasselbalch with $\text{p}K_{a2}$.

**Solution:**
**Answer:**
1. $50\text{ mL}$ ($5\text{ mmol}$) forms $\text{NaH}_2\text{PO}_4$. The next $40\text{ mL}$ ($4\text{ mmol}$) forms $4\text{ mmol Na}_2\text{HPO}_4$ and leaves $1\text{ mmol NaH}_2\text{PO}_4$.
2. Applying Henderson-Hasselbalch with $\text{p}K_{a2} = 7$:
$$\text{pH} = 7 + \log\left(\frac{4}{1}\right) = 7 + 0.6 = 7.6$$
3. Thus, the pH is **$7.6$**.
