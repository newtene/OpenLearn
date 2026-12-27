---
deckId: "jee-chemistry-electrochemistry-kohlrausch-law-and-conductometric-titrations-deck-02"
lessonId: "jee-chemistry-electrochemistry-kohlrausch-law-and-conductometric-titrations"
title: "Conductometric Titrations and Worked Problems"
subject: "Chemistry"
chapter: "Electrochemistry"
description: "Conductometric titration curves, titrant selection rules, conductance-based worked problems, and common JEE traps."
cardCount: 20
---

# Conductometric Titrations and Worked Problems

Conductometric titration curves, titrant selection rules, conductance-based worked problems, and common JEE traps.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** conductometric-titration, principle, equivalence-point
- **Source:** Conductometric Titrations

**Front:**
What is the principle of a conductometric titration?

**Hint:**
Think about how replacing one ion in solution by another with a different ionic conductivity affects total conductance.

**Solution:**
**Answer:** The equivalence point is located from the change in electrical conductance as titrant is added, because a reacting ion is replaced by another ion of different ionic conductivity.

- Conductance varies linearly before and after the equivalence point.
- Plotting conductance versus volume of titrant gives two intersecting lines; the intersection marks the equivalence point.
- No indicator is required; the endpoint is graphical.

## Card 2

- **Type:** definition
- **Difficulty:** medium
- **Tags:** acute-angle, titrant-selection, accuracy
- **Source:** Rules for a Sharp (Acute) Curve Angle

**Front:**
Why should the angle between the two branches of a conductometric titration curve be as acute as possible, and which titrant ions are generally preferred?

**Hint:**
Think about how a slight reading error shifts the intersection when the lines meet at a shallow or steep angle.

**Solution:**
**Answer:** A small (acute) angle minimizes graphical error in locating the intersection; use low-conductivity replacing ions and high-conductivity counter-ions with strong electrolytes.

- Titrate cations with lithium salts (e.g., $\text{LiCl}$ rather than $\text{HCl}$ for a silver salt) because $\text{Li}^+$ has low conductivity.
- Titrate anions with acetates because $\text{CH}_3\text{COO}^-$ has low conductivity.
- Both analyte and titrant should be strong electrolytes; a slightly ionized salt blurs the break.

## Card 3

- **Type:** definition
- **Difficulty:** easy
- **Tags:** advantages, turbid-solutions, phenol
- **Source:** Key Advantages

**Front:**
List the main situations where conductometric titrations are especially advantageous.

**Hint:**
Consider cases where visual indicators or potentiometric endpoints fail.

**Solution:**
**Answer:** Very dilute solutions, coloured or turbid solutions, and relatively incomplete reactions such as neutralization of phenol ($K_a \approx 10^{-10}$).

- Works even when colour indicators or potentiometric methods fail.
- Colour/turbidity does not interfere because conductance is measured electrically.
- Phenol neutralization is too incomplete for a usable visual or potentiometric endpoint.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** molar-conductance, units, cgs-si
- **Source:** Quick Formula Summary

**Front:**
Write the relation between specific conductance $\kappa$ and molar conductance $\Lambda_m$ in CGS units, and in SI units.

**Hint:**
Pay attention to the volume unit (mL versus $\text{m}^3$) and the factor of 1000 in the denominator.

**Solution:**
**Answer:** CGS: $\Lambda_m = \dfrac{\kappa \times 1000}{M}$; SI: $\Lambda_m = \dfrac{\kappa}{1000 \times M}$.

- CGS: $\kappa$ in $\text{S cm}^{-1}$, $\Lambda_m$ in $\text{S cm}^2\text{ mol}^{-1}$, $M$ in $\text{mol L}^{-1}$.
- SI: $\kappa$ in $\text{S m}^{-1}$, $\Lambda_m$ in $\text{S m}^2\text{ mol}^{-1}$, $M$ in $\text{mol m}^{-3}$ if using the raw relation.
- Trap: using the CGS expression with $\kappa$ in $\text{S m}^{-1}$ without unit conversion.

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** percentage-dissociation, weak-electrolyte, formula
- **Source:** Worked Examples

**Front:**
Write the expression for percentage dissociation of a weak acid from its molar conductance.

**Hint:**
Start from the ratio of conductance at the given concentration to the limiting conductance.

**Solution:**
**Answer:** $\%\text{ dissociation} = \dfrac{\Lambda_m^c}{\Lambda_m^{\circ}} \times 100$.

- Compute $\Lambda_m^{\circ}$ using Kohlrausch's law from ionic limiting molar conductances.
- $\Lambda_m^c$ comes from $\kappa$ and concentration $M$.
- For weak monoprotic acids, the same ratio gives $\alpha$.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** ostwald-dilution-law, ka, weak-acid
- **Source:** Quick Formula Summary

**Front:**
Write Ostwald's dilution law expression for the acid dissociation constant $K_a$ of a weak acid in terms of $\alpha$ and $C$.

**Hint:**
Use the equilibrium for a weak monoprotic acid with fraction ionized $\alpha$ and the conductance ratio for $\alpha$.

**Solution:**
**Answer:** $K_a = \dfrac{C\alpha^2}{1-\alpha}$, with $\alpha = \dfrac{\Lambda_m^c}{\Lambda_m^{\infty}}$.

- For $\alpha \ll 1$, this simplifies to $K_a \approx C\alpha^2$.
- Units of $K_a$: $\text{mol L}^{-1}$ when $C$ is in $\text{M}$.
- $\text{p}K_a = -\log K_a$.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** equivalence-point, titration, stoichiometry
- **Source:** Worked Examples

**Front:**
What mole relation holds at the equivalence point when a base is titrated against an acid with a different $n$-factor?

**Hint:**
Match equivalents (moles times $n$-factor), not just raw moles, and recall the sulfuric acid case.

**Solution:**
**Answer:** $M_{\text{base}}V_{\text{base}} = n_{\text{acid}} M_{\text{acid}} V_{\text{acid}}$ (equivalents of base = equivalents of acid).

- Example: for $\text{H}_2\text{SO}_4$, $n=2$, so $M_{\text{KOH}}V_{\text{KOH}} = 2 M_{\text{H}_2\text{SO}_4}V_{\text{H}_2\text{SO}_4}$.
- Volumes may be in mL as long as both sides use the same unit.
- Trap: ignoring the $n$-factor of $\text{H}_2\text{SO}_4$ halves the calculated base molarity.

## Card 8

- **Type:** formula
- **Difficulty:** easy
- **Tags:** ksp, solubility, sparingly-soluble-salt
- **Source:** Quick Formula Summary

**Front:**
For a sparingly soluble $1:1$ salt such as $\text{AgCl}$, how is $K_{\text{sp}}$ related to its molar solubility $s$?

**Hint:**
Write the dissolution equilibrium and use the fact that each formula unit gives one cation and one anion.

**Solution:**
**Answer:** $K_{\text{sp}} = s^2$ for a $1:1$ salt such as $\text{AgCl}$.

- $s$ is the molar solubility in $\text{mol L}^{-1}$.
- Obtain $s$ from conductance: $s = \dfrac{\kappa \times 1000}{\Lambda_m^{\circ}}$.
- Correct $\kappa$ by subtracting water's conductance when it is appreciable.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** weak-acid, titration-curve, common-ion-effect
- **Source:** Curve 2: Weak Acid vs. Strong Base (e.g., $\text{CH}_3\text{COOH}$ with $\text{NaOH}$)

**Front:**
Why does the conductometric titration curve of a weak acid with a strong base show a slight initial dip before rising toward the equivalence point?

**Hint:**
Consider the effect of adding a little strong base to an equilibrium mixture of a weak acid and its ions.

**Solution:**
**Answer:** Added $\text{NaOH}$ replaces high-mobility $\text{H}^+$ with slower $\text{Na}^+$, while the newly formed $\text{CH}_3\text{COO}^-$ suppresses acetic acid dissociation via the common-ion effect.

- Initially conductance is low because acetic acid is only feebly ionized.
- A small dip occurs first; then neutralization converts undissociated acid into the strong electrolyte $\text{CH}_3\text{COONa}$.
- Conductance rises steadily to the equivalence point; beyond it, excess $\text{OH}^-$ makes the rise much steeper.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** strong-acid, weak-base, titration-curve, common-ion-effect
- **Source:** Curve 3: Strong Acid vs. Weak Base (e.g., $\text{H}_2\text{SO}_4$ with dilute $\text{NH}_3$)

**Front:**
Why does the conductometric titration curve of $\text{H}_2\text{SO}_4$ with dilute $\text{NH}_3$ become almost horizontal after the equivalence point?

**Hint:**
Recall the ionization of aqueous ammonia and the salt produced at equivalence.

**Solution:**
**Answer:** Excess $\text{NH}_3$ is a weak base whose ionization is further suppressed by the common ion $\text{NH}_4^+$ from $(\text{NH}_4)_2\text{SO}_4$, so adding more $\text{NH}_3$ contributes very little to conductance.

- Before equivalence, high-conductivity $\text{H}^+$ is replaced by $\text{NH}_4^+$, so conductance decreases linearly.
- At equivalence the solution contains $(\text{NH}_4)_2\text{SO}_4$.
- After equivalence the curve is nearly flat rather than rising sharply as it would with excess strong base.

## Card 11

- **Type:** application
- **Difficulty:** easy
- **Tags:** dissociation, weak-acid, worked-example
- **Source:** Example 1: Percentage Dissociation of Weak Acid $\text{HA}$

**Front:**
The molar conductance of a $1\text{ M}$ weak acid $\text{HA}$ solution is $20\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$. Given $\Lambda_m^{\circ}(\text{H}^+)=350$ and $\Lambda_m^{\circ}(\text{A}^-)=50\text{ S cm}^2\text{ mol}^{-1}$, find the percentage dissociation of $\text{HA}$.

**Hint:**
Use Kohlrausch's law for the limiting value, then compare the actual molar conductance with it.

**Solution:**
**Answer:** Percentage dissociation $= 5\%$.

- $\Lambda_m^{\circ}(\text{HA}) = 350 + 50 = 400\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$.
- $\%\text{ dissociation} = \dfrac{\Lambda_m^c}{\Lambda_m^{\circ}} \times 100 = \dfrac{20}{400} \times 100$.
- Final: $5\%$.
- Trap: using the sum $350+50$ without units consistency; both ionic values must be on the same molar-conductance basis.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** pka, weak-acid, unit-conversion
- **Source:** Example 2: Finding $K_a$ and $\text{p}K_a$ of a Weak Monoprotic Acid $\text{HX}$

**Front:**
The conductivity of a $0.1\text{ M}$ aqueous solution of weak monoprotic acid $\text{HX}$ is $5 \times 10^{-4}\text{ S m}^{-1}$. Given $\Lambda_m^{\infty}(\text{H}^+)=0.04$ and $\Lambda_m^{\infty}(\text{X}^-)=0.01\text{ S m}^2\text{ mol}^{-1}$, find $\text{p}K_a$ of $\text{HX}$.

**Hint:**
Convert everything to a consistent unit system before finding $\alpha$, then apply the weak-acid approximation.

**Solution:**
**Answer:** $\text{p}K_a = 9$.

- $\kappa = 5 \times 10^{-4}\text{ S m}^{-1} = 5 \times 10^{-6}\text{ S cm}^{-1}$; $\Lambda_m^c = \dfrac{5 \times 10^{-6} \times 1000}{0.1} = 0.05\text{ S cm}^2\text{ mol}^{-1}$.
- $\Lambda_m^{\infty} = 0.04 + 0.01 = 0.05\text{ S m}^2\text{ mol}^{-1} = 500\text{ S cm}^2\text{ mol}^{-1}$.
- $\alpha = 0.05/500 = 10^{-4}$; $K_a = C\alpha^2 = 0.1 \times 10^{-8} = 10^{-9}$.
- $\text{p}K_a = -\log(10^{-9}) = 9$.
- Trap: mixing $\text{S m}^{-1}$ and $\text{S cm}^{-1}$ values without converting.

## Card 13

- **Type:** application
- **Difficulty:** medium
- **Tags:** al2so43, equivalent-conductance, quick-check
- **Source:** Quick Check (Try It Yourself)

**Front:**
At infinite dilution, $\lambda_m^{\infty}(\text{Al}^{3+}) = 189$ and $\lambda_m^{\infty}(\text{SO}_4^{2-}) = 160\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$. Calculate $\Lambda_{\text{eq}}^{\infty}$ and $\Lambda_m^{\infty}$ of $\text{Al}_2(\text{SO}_4)_3$.

**Hint:**
Convert each ionic molar conductance to its equivalent contribution first, then account for the total charge per formula unit.

**Solution:**
**Answer:** $\Lambda_{\text{eq}}^{\infty} = 143\text{ }\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$ and $\Lambda_m^{\infty} = 858\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$.

- $\Lambda_{\text{eq}}^{\infty} = \dfrac{189}{3} + \dfrac{160}{2} = 63 + 80 = 143\text{ }\Omega^{-1}\text{ cm}^2\text{ eq}^{-1}$.
- Total charge per formula unit $= 2 \times 3 = 6$.
- $\Lambda_m^{\infty} = 143 \times 6 = 858\text{ }\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$.
- Trap: forgetting the charge conversion and adding $189 + 160$ directly.

## Card 14

- **Type:** application
- **Difficulty:** medium
- **Tags:** titration, equivalence-point, koh, h2so4
- **Source:** Quick Check (Try It Yourself)

**Front:**
$20\text{ mL}$ of $\text{KOH}$ solution is titrated conductometrically with $0.2\text{ M}$ $\text{H}_2\text{SO}_4$; the minimum conductance occurs at $15\text{ mL}$ of acid added. Find the molarity of the $\text{KOH}$ solution.

**Hint:**
At the equivalence point, match equivalents of base and acid while accounting for the diprotic nature of sulfuric acid.

**Solution:**
**Answer:** $M_{\text{KOH}} = 0.30\text{ M}$.

- Equate equivalents: $M_{\text{KOH}} \times 20 = n_{\text{H}_2\text{SO}_4} \times 0.2 \times 15$.
- For $\text{H}_2\text{SO}_4$, $n=2$, so RHS $= 2 \times 0.2 \times 15 = 6$.
- $M_{\text{KOH}} = 6/20 = 0.30\text{ M}$.
- Trap: using $n=1$ for $\text{H}_2\text{SO}_4$ gives an incorrect $0.15\text{ M}$.

## Card 15

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** titration-curves, post-equivalence, comparison
- **Source:** Typical Conductometric Titration Curves

**Front:**
Compare the post-equivalence behaviour of the four acid–base conductometric titration curves: strong acid–strong base, strong acid–weak base, weak acid–strong base, and weak acid–weak base.

**Hint:**
Focus on how ionized the excess titrant is and whether the titrant is a strong or weak electrolyte.

**Solution:**
**Answer:** Strong acid–strong base rises sharply (excess $\text{OH}^-$); strong acid–weak base becomes almost horizontal (weak $\text{NH}_3$ suppressed by $\text{NH}_4^+$); weak acid–strong base rises even more steeply (excess $\text{OH}^-$); weak acid–weak base stays virtually flat (excess weak base feebly ionized).

- Strong acid–strong base: V-shaped curve with minimum at equivalence.
- Strong acid–weak base: linear decrease before equivalence, flat after.
- Weak acid–strong base: dip then rise to equivalence, then much steeper rise.
- Weak acid–weak base: rise up to equivalence, then flat.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** precipitation-titration, agno3, nacl, curve-shape
- **Source:** Curve 5: Precipitation and Complex Formation Titration ($\text{AgNO}_3(\text{aq})$ vs. $\text{NaCl}$)

**Front:**
In the conductometric titration of $\text{AgNO}_3(\text{aq})$ with $\text{NaCl}$, why is the conductance nearly flat before the equivalence point but rises steadily after it?

**Hint:**
Compare the conductivities of the cation being removed and the cation replacing it, and note that the precipitate does not conduct.

**Solution:**
**Answer:** Before equivalence, $\text{Ag}^+$ ($\lambda_m^{\infty}=62.1$) is replaced by $\text{Na}^+$ ($\lambda_m^{\infty}=50.1$) of similar conductivity while $\text{AgCl}$ precipitates; after equivalence, excess $\text{Na}^+$ and $\text{Cl}^-$ increase the ion count and conductance rises.

- $\Lambda^{\infty}$ values in $\Omega^{-1}\text{ cm}^2\text{ mol}^{-1}$: $\text{Ag}^+ = 62.1$, $\text{Na}^+ = 50.1$.
- $\text{AgCl}$ precipitate contributes negligibly to conductance.
- After equivalence, added $\text{NaCl}$ simply adds mobile ions, giving a linear rise.

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** trap, solubility, water-conductivity
- **Source:** Common Mistakes and JEE Traps

**Front:**
When the conductivity of pure water is given alongside that of a saturated sparingly soluble salt solution, what common mistake must be avoided in finding solubility?

**Hint:**
Ask whether the measured solution conductance belongs entirely to the dissolved salt.

**Solution:**
**Answer:** Do not plug $\kappa_{\text{solution}}$ directly into $s=\kappa \times 1000/\Lambda_m^{\circ}$; use $\kappa_{\text{salt}} = \kappa_{\text{solution}} - \kappa_{\text{H}_2\text{O}}$.

- Water contributes appreciably because the salt's solubility is tiny.
- Subtract water's conductance first, then apply the solubility formula.
- Trap: ignoring the background conductance overestimates the solubility.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** trap, unit-conversion, si-cgs
- **Source:** Common Mistakes and JEE Traps

**Front:**
What unit conversion must be checked before using $\Lambda_m = \dfrac{\kappa \times 1000}{M}$ with SI data?

**Hint:**
Compare the size of a metre-based conductance unit with the centimetre-based one.

**Solution:**
**Answer:** Convert $\kappa$ from $\text{S m}^{-1}$ to $\text{S cm}^{-1}$ first: $1\text{ S cm}^{-1} = 100\text{ S m}^{-1}$ (so divide $\text{S m}^{-1}$ by 100), and $1\text{ S m}^2\text{ mol}^{-1} = 10^4\text{ S cm}^2\text{ mol}^{-1}$; alternatively use $\Lambda_m = \kappa/(1000 \times M)$ in consistent SI units.

- The factor $1000$ in $\kappa \times 1000/M$ is tied to CGS volume units.
- Using SI $\kappa$ directly in the CGS formula gives answers off by a factor of $10^2$ or more.
- Trap: mixing $\text{S m}^{-1}$ with $\text{S cm}^2\text{ mol}^{-1}$ in the same calculation.

## Card 19

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** diagram, titration-curve, hcl-naoh
- **Source:** Curve 1: Strong Acid vs. Strong Base (e.g., $\text{HCl}$ with $\text{NaOH}$)
- **Asset:** assets/conductometry-hcl-naoh-svg.webp

**Front:**
Using the conductance curve for titrating $\text{HCl}$ with $\text{NaOH}$, identify the conductance trend before the equivalence point and after it, and state which ions cause each trend.

**Hint:**
Focus on the ion with exceptionally high limiting conductance initially and the ion supplied in excess later.

**Solution:**
**Answer:** Conductance falls linearly to a minimum at equivalence because fast $\text{H}^+$ ($\lambda_m^{\infty}=350.0$) is replaced by slower $\text{Na}^+$ ($50.1$); beyond equivalence it rises sharply because excess $\text{OH}^-$ ($199.2$) is added, giving a V-shaped curve.

- Before equivalence: $\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}$; solution contains $\text{NaCl}$ at the minimum.
- After equivalence: excess $\text{Na}^+$ and $\text{OH}^-$ increase conductance steeply.
- Trap: calling the minimum the point of zero conductance; conductance is low but not zero at equivalence.

## Card 20

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz, weak-acid, ka, n-butyric-acid
- **Source:** Quick Formula Summary

**Front:**
The specific conductance of a $10^{-4}\text{ M}$ aqueous solution of $n$-butyric acid is $1.9 \times 10^{-3}\text{ S m}^{-1}$. If its limiting molar conductance is $380 \times 10^{-4}\text{ S m}^2\text{ mol}^{-1}$, find its dissociation constant $K_a$.

**Hint:**
Use the SI molar-conductance relation to get $\Lambda_m^c$, then find $\alpha$ and apply Ostwald's dilution law.

**Solution:**
**Answer:** $K_a = 5.0 \times 10^{-5}\text{ M}$.

- In SI: $\Lambda_m^c = \dfrac{\kappa}{1000 \times C} = \dfrac{1.9 \times 10^{-3}}{1000 \times 10^{-4}} = 1.9 \times 10^{-2}\text{ S m}^2\text{ mol}^{-1}$.
- $\alpha = \dfrac{1.9 \times 10^{-2}}{380 \times 10^{-4}} = 0.5$.
- $K_a = \dfrac{C\alpha^2}{1-\alpha} = \dfrac{10^{-4} \times (0.5)^2}{1-0.5} = 5 \times 10^{-5}\text{ M}$.
- Trap: using $K_a \approx C\alpha^2$ when $\alpha = 0.5$ is not small; the denominator $(1-\alpha)$ must be retained.
