---
deckId: "jee-chemistry-ionic-equilibrium-acid-base-indicators-and-titration-curves-deck-01"
lessonId: "jee-chemistry-ionic-equilibrium-acid-base-indicators-and-titration-curves"
title: "Acid-Base Indicators and Titration Curves Deck 1"
subject: "Chemistry"
chapter: "Ionic Equilibrium"
description: "Core concepts of equivalence point versus end point, indicator equilibria for weak organic acids and bases, the 10x concentration ratio criterion, pH transition ranges, and titration curves for strong acid vs strong base and strong acid vs weak base."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equivalence-point, end-point, titration]
- **Source:** lesson-notes-sec-1
- **Asset:** assets/acid-base-indicators.webp

**Front:**
What is the fundamental theoretical difference between the equivalence point and the end point in an acid-base titration?

**Hint:**
Think about stoichiometric reaction completion versus observable physical changes in the flask.

**Solution:**
**Answer:**
1. **Equivalence Point:** The exact theoretical stage where complete stoichiometric reaction occurs between the acid and base (equivalents of acid equal equivalents of base).
2. **End Point:** The observable experimental stage where a sudden change in colour of the solution is seen due to the indicator.
3. In an ideal titration, the indicator is chosen so the end point coincides precisely with the equivalence point.


## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [normality, titration, stoichiometry]
- **Source:** lesson-notes-sec-1

**Front:**
Write the mathematical relation holding between two reacting solutions at the end point of a titration in terms of normality and volume.

**Hint:**
Relates the product of normality and volume for solution 1 and solution 2.

**Solution:**
**Answer:**
1. At the end point (or equivalence point), the equivalents of acid react completely with the equivalents of base.
2. The fundamental relation is given by:
$$N_1 V_1 = N_2 V_2$$
3. Here, $N_1$ and $V_1$ are the normality and volume of the first solution, and $N_2$ and $V_2$ are the normality and volume of the second solution.


## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [indicators, weak-acids, equilibrium]
- **Source:** lesson-notes-sec-2

**Front:**
What is the chemical nature of acid-base indicators, and why do they change colour with changing pH?

**Hint:**
Consider whether they are strong or weak electrolytes and how their ionised and unionised forms differ.

**Solution:**
**Answer:**
1. Acid-base indicators are either **weak organic acids** or **weak organic bases**.
2. Their unionised form and ionised (conjugate) form possess distinct colours.
3. As the solution pH shifts, the equilibrium between the unionised and ionised species shifts, altering the dominant visible colour.


## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [indicators, henderson-hasselbalch, weak-acid]
- **Source:** lesson-notes-sec-2

**Front:**
Derive the pH expression for a weak organic acid indicator $\text{HA}$ ($\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$) in terms of its dissociation constant $K_{\text{In}}$ and the ratio of its ionised to unionised forms.

**Hint:**
Write the equilibrium constant expression for $K_a$ (or $K_{\text{In}}$) and take negative logarithms on both sides.

**Solution:**
**Answer:**
1. Write the indicator dissociation equilibrium:
$$\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$$
2. The dissociation constant is:
$$K_{\text{In}} = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}$$
3. Taking negative logarithms on both sides:
$$-\log K_{\text{In}} = -\log[\text{H}^+] - \log\frac{[\text{A}^-]}{[\text{HA}]}$$
4. Rearranging gives the Henderson-Hasselbalch form for the indicator:
$$\text{pH} = \text{p}K_{\text{In}} + \log\frac{[\text{A}^-]}{[\text{HA}]}$$


## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [indicators, human-eye, concentration-ratio]
- **Source:** lesson-notes-sec-2

**Front:**
What is the 10x concentration ratio criterion used to determine when an indicator solution appears purely in one colour versus the other?

**Hint:**
Consider how the human eye perceives a mixture of two distinct colours when one heavily outweighs the other.

**Solution:**
**Answer:**
1. The human eye cannot detect a trace of a second colour against a dominant one.
2. A mixture appears purely as the basic/ionised colour when the ratio of basic to acidic form is $10$ or greater ($\frac{[\text{A}^-]}{[\text{HA}]} \ge 10$).
3. It appears purely as the acidic/unionised colour when the ratio is $\frac{1}{10}$ or less ($\frac{[\text{A}^-]}{[\text{HA}]} \le \frac{1}{10}$).


## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [indicators, pH-range, pk-in]
- **Source:** lesson-notes-sec-2

**Front:**
Using the 10x concentration ratio criterion, what is the mathematical expression for the pH range of a weak organic acid indicator in terms of $\text{p}K_{\text{In}}$?

**Hint:**
Substitute the boundary ratios $10$ and $\frac{1}{10}$ into the indicator Henderson-Hasselbalch equation.

**Solution:**
**Answer:**
1. Using $\text{pH} = \text{p}K_{\text{In}} + \log\frac{[\text{A}^-]}{[\text{HA}]}$:
2. Lower pH bound (pure acidic colour when ratio is $1/10$):
$$\text{pH}_{\text{min}} = \text{p}K_{\text{In}} + \log\left(\frac{1}{10}\right) = \text{p}K_{\text{In}} - 1$$
3. Upper pH bound (pure basic colour when ratio is $10$):
$$\text{pH}_{\text{max}} = \text{p}K_{\text{In}} + \log(10) = \text{p}K_{\text{In}} + 1$$
4. Thus, the pH transition range is $\text{p}K_{\text{In}} - 1$ to $\text{p}K_{\text{In}} + 1$.


## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [weak-base, indicators, poh]
- **Source:** lesson-notes-sec-2

**Front:**
How do you determine the pOH transition range and corresponding pH range for a weak organic base indicator $\text{BOH}$ ($\text{BOH} \rightleftharpoons \text{B}^+ + \text{OH}^-$)?

**Hint:**
Apply the 10x ratio criterion on the base dissociation constant $K_b$ and convert pOH to pH at $25^\circ\text{C}$.

**Solution:**
**Answer:**
1. For a basic indicator, $\text{pOH} = \text{p}K_b + \log\frac{[\text{B}^+]}{[\text{BOH}]}$.
2. Applying the 10x ratio gives a pOH range of $\text{p}K_b - 1$ to $\text{p}K_b + 1$.
3. Convert to pH using $\text{pH} = 14 - \text{pOH}$, yielding a pH range of $(13 - \text{p}K_b)$ to $(15 - \text{p}K_b)$ (or $14 - (\text{p}K_b \pm 1)$).


## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [methyl-orange, phenolphthalein, indicators]
- **Source:** lesson-notes-sec-3
- **Asset:** assets/acid-base-indicators.webp

**Front:**
What are the pH transition ranges and respective acidic-to-basic colour changes for **methyl orange** and **phenolphthalein**?

**Hint:**
Recall methyl orange is for acidic titrations and phenolphthalein is for basic titrations.

**Solution:**
**Answer:**
1. **Methyl orange:** pH range $3.2 - 4.5$; changes from **pink** (acidic) to **yellow** (basic); $\text{p}K_a \approx 3.7$.
2. **Phenolphthalein:** pH range $8.3 - 10.5$; changes from **colourless** (acidic) to **pink** (basic); $\text{p}K_a \approx 9.6$.


## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [indicators, litmus, phenol-red]
- **Source:** lesson-notes-sec-3

**Front:**
Compare the pH transition ranges of **litmus** and **phenol red**. What are their colour changes?

**Hint:**
Litmus is neutral around 7, whereas phenol red is slightly alkaline.

**Solution:**
**Answer:**
1. **Litmus:** pH range $5.5 - 7.5$; changes from **red** (acidic) to **blue** (basic); $\text{p}K_a \approx 7.0$.
2. **Phenol red:** pH range $6.8 - 8.4$; changes from **yellow** (acidic) to **red** (basic); $\text{p}K_a \approx 7.8$.
3. Phenol red operates in a slightly higher, more alkaline window than litmus.


## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [titration-curves, pH, equivalence-point]
- **Source:** lesson-notes-sec-4

**Front:**
What is a **titration curve**, and what crucial condition must be met by an indicator's pH range relative to the titration curve for it to work reliably?

**Hint:**
Think about the graph axes and the steep vertical region around the equivalence point.

**Solution:**
**Answer:**
1. A **titration curve** is a plot of solution pH against the volume of titrant (acid or base) added.
2. **Indicator requirement:** The **entire pH range of the indicator must lie within the steep vertical jump** of the titration curve around the equivalence point.
3. This ensures a single drop of titrant swings the pH across the indicator's entire transition window, triggering an instantaneous colour change.


## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [strong-acid, strong-base, titration-curves]
- **Source:** lesson-notes-sec-4

**Front:**
Describe the equivalence point pH region and suitable indicators for titrating a **strong acid vs strong base** ($\text{HCl}$ vs $\text{NaOH}$).

**Hint:**
Consider the salt formed ($\text{NaCl}$) and the magnitude of the pH jump.

**Solution:**
**Answer:**
1. Neutralisation produces $\text{NaCl}$, which does not hydrolyse, so the equivalence point is at $\text{pH} = 7$.
2. The pH jumps very sharply from about **$3.5$ to $10$** near the equivalence point.
3. **Suitable indicators:** Because the jump spans $3.5 - 10$, **phenolphthalein**, **methyl orange**, and **bromothymol blue** are all suitable.


## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [strong-acid, weak-base, titration-curves]
- **Source:** lesson-notes-sec-4
- **Asset:** assets/titration-weakbase-strongacid.webp

**Front:**
In the titration of a strong acid ($\text{HCl}$) vs a weak base ($\text{NH}_4\text{OH}$), why is phenolphthalein unsuitable while methyl orange is suitable?

**Hint:**
Analyze the salt hydrolysis product ($\text{NH}_4\text{Cl}$) and the pH range of the steep vertical jump.

**Solution:**
**Answer:**
1. The salt $\text{NH}_4\text{Cl}$ undergoes cationic hydrolysis, making the equivalence-point solution acidic ($\text{pH} < 7$).
2. The steep vertical pH jump is restricted to the acidic region between **$3.5$ and $7.0$**.
3. **Methyl orange** ($3.2 - 4.5$) lies within this jump and is suitable.
4. **Phenolphthalein** ($8.3 - 10.5$) lies entirely outside the vertical jump, making it completely unsuitable.


## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [weak-acid, strong-base, titration-curves]
- **Source:** lesson-notes-sec-4
- **Asset:** assets/titration-weakacid-strongbase.webp

**Front:**
Why is phenolphthalein suitable and methyl orange unsuitable for titrating a weak acid ($\text{CH}_3\text{COOH}$) against a strong base ($\text{NaOH}$)?

**Hint:**
Examine the nature of $\text{CH}_3\text{COONa}$ hydrolysis and the pH jump region.

**Solution:**
**Answer:**
1. The salt $\text{CH}_3\text{COONa}$ undergoes anionic hydrolysis, making the equivalence-point solution basic ($\text{pH} > 7$).
2. The steep vertical pH jump lies in the basic region between **$7.0$ and $10.6$**.
3. **Phenolphthalein** ($8.3 - 10.5$) falls inside this jump and is suitable.
4. **Methyl orange** ($3.2 - 4.5$) falls on the flat buffer region long before the equivalence point, making it unsuitable.


## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [weak-acid, weak-base, titration-curves]
- **Source:** lesson-notes-sec-4

**Front:**
Why is **no indicator suitable** for titrating a weak acid against a weak base ($\text{CH}_3\text{COOH}$ vs $\text{NH}_4\text{OH}$)?

**Hint:**
Think about the shape of the titration curve near the equivalence point when both acid and base are weak.

**Solution:**
**Answer:**
1. When both the acid and base are weak, the titration curve slopes gradually throughout.
2. There is **no sharp or steep vertical increase in pH** at the equivalence point.
3. Without a steep jump spanning at least 2 pH units, no indicator can experience a sharp, distinct colour change at the stoichiometric point.


## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [indicator, pKb, calculation, examples]
- **Source:** lesson-notes-sec-5

**Front:**
Calculate the pH range of a basic indicator whose dissociation constant is $K_b = 2 \times 10^{-7}$ (given $\log 2 = 0.3$).

**Hint:**
Find $\text{p}K_b$, get the pOH range via $\text{p}K_b \pm 1$, then convert to pH.

**Solution:**
**Answer:**
1. Calculate $\text{p}K_b$:
$$\text{p}K_b = -\log(2 \times 10^{-7}) = 7 - \log 2 = 7 - 0.3 = 6.7$$
2. The pOH range is $\text{p}K_b \pm 1 = 5.7 \text{ to } 7.7$.
3. Convert to pH ($\text{pH} = 14 - \text{pOH}$):
- Upper pOH ($7.7$) $\implies \text{pH} = 14 - 7.7 = 6.3$
- Lower pOH ($5.7$) $\implies \text{pH} = 14 - 5.7 = 8.3$
4. **pH Range:** $6.3 - 8.3$.


## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [indicator, Kin, pKin, calculation]
- **Source:** lesson-notes-sec-5

**Front:**
An acidic indicator $\text{HIn}$ has a pH range of $4.0 - 5.2$. Calculate its dissociation constant $K_{\text{In}}$ and the concentration ratio $\frac{[\text{In}^-]}{[\text{HIn}]}$ at the upper pH boundary of $5.2$.

**Hint:**
Find $\text{p}K_{\text{In}}$ from the midpoint of the pH range, then use Henderson-Hasselbalch at pH 5.2.

**Solution:**
**Answer:**
1. Midpoint gives $\text{p}K_{\text{In}} = \frac{4.0 + 5.2}{2} = 4.6$.
2. Dissociation constant:
$$K_{\text{In}} = 10^{-4.6} = 10^{0.4} \times 10^{-5} = 2.5 \times 10^{-5}$$
3. At upper pH ($5.2$):
$$5.2 = 4.6 + \log\frac{[\text{In}^-]}{[\text{HIn}]} \implies \log\frac{[\text{In}^-]}{[\text{HIn}]} = 0.6$$
$$\frac{[\text{In}^-]}{[\text{HIn}]} = 10^{0.6} \approx 4$$


## Card 17
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [indicator, Ka, percentage, calculation]
- **Source:** lesson-notes-sec-5

**Front:**
Bromophenol blue has $K_a = 6.84 \times 10^{-6}$. What percentage of this indicator is in its basic form ($\text{BPh}^-$) at $\text{pH} = 5.84$ (given $[\text{H}^+] = 1.44 \times 10^{-6}\text{ M}$)?

**Hint:**
Set up the indicator dissociation equilibrium expression with fraction $\alpha$ representing the basic form.

**Solution:**
**Answer:**
1. Let $\alpha$ be the fraction in the basic form $\text{BPh}^-$.
2. Using $K_a = \frac{[\text{H}^+]\alpha}{1 - \alpha}$:
$$6.84 \times 10^{-6} = \frac{1.44 \times 10^{-6} \times \alpha}{1 - \alpha}$$
3. Solving for the ratio:
$$\frac{\alpha}{1 - \alpha} = \frac{6.84}{1.44} = 4.75$$
$$\alpha = 4.75(1 - \alpha) \implies 5.75\alpha = 4.75 \implies \alpha = 0.826 \approx 83\%$$


## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, traps, indicators]
- **Source:** lesson-notes-sec-7

**Front:**
**Common Mistake / JEE Trap:** Why is it incorrect to use phenolphthalein as an indicator for the titration of $\text{HCl}$ with $\text{NH}_4\text{OH}$, and which indicator should be used instead?

**Hint:**
Check where the steep vertical pH jump lies for a strong acid vs weak base titration.

**Solution:**
**Answer:**
1. **Wrong Reasoning:** Assuming phenolphthalein works for any strong acid titration.
2. **Reality:** For $\text{HCl}$ vs $\text{NH}_4\text{OH}$, the salt formed ($\text{NH}_4\text{Cl}$) is acidic at equivalence ($\text{pH} < 7$). The steep vertical jump is between **$3.5$ and $7.0$**.
3. **Trap:** Phenolphthalein ($8.3 - 10.5$) lies completely outside this jump.
4. **Correct Choice:** Use **methyl orange** or **methyl red**.


## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, traps, indicators]
- **Source:** lesson-notes-sec-7

**Front:**
**Common Mistake / JEE Trap:** A student states: "Since $\text{NaOH}$ is a strong base, methyl orange is always the correct indicator when titrating any acid against $\text{NaOH}$." Evaluate this statement.

**Hint:**
Consider titrating a weak acid like acetic acid with $\text{NaOH}$.

**Solution:**
**Answer:**
1. **Statement Evaluation:** False.
2. **Reality:** When titrating a weak acid ($\text{CH}_3\text{COOH}$) against a strong base ($\text{NaOH}$), the equivalence point pH is basic ($>7$), and the vertical jump is **$7.0$ to $10.6$**.
3. **Trap:** Methyl orange ($3.2 - 4.5$) falls on the flat buffer region long before equivalence and fails.
4. **Correct Choice:** **Phenolphthalein** ($8.3 - 10.5$) must be used.


## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, conceptual, indicators]
- **Source:** lesson-notes-quiz-ind-4

**Front:**
An acidic indicator $\text{HIn}$ has a pH range of $4.0 - 5.2$. What is its dissociation constant $K_{\text{In}}$? (Adapted from OpenLearn Quiz)

**Hint:**
Find the midpoint of the pH range to get $\text{p}K_{\text{In}}$, then compute $10^{-\text{p}K_{\text{In}}}$.

**Solution:**
**Answer:**
1. The midpoint of the pH range gives $\text{p}K_{\text{In}}$:
$$\text{p}K_{\text{In}} = \frac{4.0 + 5.2}{2} = 4.6$$
2. Calculating the dissociation constant:
$$K_{\text{In}} = 10^{-4.6} = 2.5 \times 10^{-5}$$
3. Therefore, the correct $K_{\text{In}}$ is **$2.5 \times 10^{-5}$**.
