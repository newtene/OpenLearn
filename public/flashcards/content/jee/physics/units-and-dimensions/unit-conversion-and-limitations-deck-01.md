---
deckId: "jee-physics-units-and-dimensions-unit-conversion-and-limitations-deck-01"
lessonId: "jee-physics-units-and-dimensions-unit-conversion-and-limitations"
title: "Unit Conversion and Limitations of Dimensional Analysis Deck 1"
subject: "Physics"
chapter: "Units and Dimensions"
description: "Master unit conversion principles, base scaling ratios, Newton-to-dyne, Joule-to-Erg, universal gravitational constant transformations, and the fundamental limitations of dimensional analysis."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [units, magnitude, core-concept]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
What is the fundamental mathematical relationship between the numerical value ($n$) and the unit ($u$) when measuring a physical quantity $Q$?

**Hint:** 
Think about what happens to the number when you change from meters to centimeters for the same length.

**Solution:**
**Answer:**
1. The magnitude of a physical quantity is expressed as $Q = n u$.
2. Since the physical quantity itself remains constant across different unit systems, we have $n u = \text{constant}$.
3. This implies that the numerical value is inversely proportional to the unit ($n \propto \frac{1}{u}$); when the unit gets smaller, the numerical value gets larger.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [unit-conversion, formula, dimensional-analysis]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
Write the general formula for converting the numerical value $n_1$ of a physical quantity in System 1 (with fundamental units $M_1, L_1, T_1$) to its numerical value $n_2$ in System 2 (with units $M_2, L_2, T_2$), given its dimensional formula $[M^a L^b T^c]$.

**Hint:** 
Equate the magnitude in both systems ($n_1 u_1 = n_2 u_2$) and solve for $n_2$.

**Solution:**
**Answer:**
1. Equate the magnitude in both systems: $n_1 [M_1^a L_1^b T_1^c] = n_2 [M_2^a L_2^b T_2^c]$.
2. Isolate $n_2$ by dividing both sides by the second system's dimensional unit.
3. The resulting formula is:
   $$n_2 = n_1 \left(\frac{M_1}{M_2}\right)^a \left(\frac{L_1}{L_2}\right)^b \left(\frac{T_1}{T_2}\right)^c$$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [force, cgs, si, derivation]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
Derive the conversion factor between $1\text{ Newton}$ (SI) and dynes (CGS) using dimensional analysis.

**Hint:** 
Write force in terms of its dimensional formula $[MLT^{-2}]$ and substitute $\text{kg} = 10^3\text{ g}$ and $\text{m} = 10^2\text{ cm}$.

**Solution:**
**Answer:**
1. The dimensional formula of force is $[F] = [M^1 L^1 T^{-2}]$.
2. Set up the conversion equation:
   $$n_2 = 1 \left(\frac{1\text{ kg}}{1\text{ g}}\right)^1 \left(\frac{1\text{ m}}{1\text{ cm}}\right)^1 \left(\frac{1\text{ s}}{1\text{ s}}\right)^{-2}$$
3. Substitute base unit ratios ($1\text{ kg} = 10^3\text{ g}$ and $1\text{ m} = 10^2\text{ cm}$):
   $$n_2 = 1 \times (10^3)^1 \times (10^2)^1 \times 1 = 10^5$$
4. Thus, $1\text{ N} = 10^5\text{ dyne}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [energy, joule, erg, cgs]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
Calculate the value of $1\text{ Joule}$ in Ergs by applying the unit conversion formula for energy/work.

**Hint:** 
Energy has dimensional formula $[ML^2T^{-2}]$. Pay close attention to the length exponent!

**Solution:**
**Answer:**
1. Dimensional formula of energy is $[E] = [M^1 L^2 T^{-2}]$.
2. Apply the conversion formula with $n_1 = 1$:
   $$n_2 = 1 \left(\frac{1\text{ kg}}{1\text{ g}}\right)^1 \left(\frac{1\text{ m}}{1\text{ cm}}\right)^2 \left(\frac{1\text{ s}}{1\text{ s}}\right)^{-2}$$
3. Substitute $1\text{ kg} = 10^3\text{ g}$ and $1\text{ m} = 100\text{ cm}$:
   $$n_2 = 1 \times (10^3)^1 \times (10^2)^2 \times 1 = 10^3 \times 10^4 = 10^7$$
5. Therefore, $1\text{ Joule} = 10^7\text{ Erg}$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** [gravitational-constant, g, cgs, si]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
The universal gravitational constant in SI units is $G = 6.67 \times 10^{-11}\text{ m}^3 / (\text{kg s}^2)$. What is its numerical value in CGS units?

**Hint:** 
Determine the dimensional formula of $G$ as $[M^{-1} L^3 T^{-2}]$ and substitute $\text{m} = 100\text{ cm}$ and $\text{kg} = 1000\text{ g}$.

**Solution:**
**Answer:**
1. Dimensional formula of $G$ is $[M^{-1} L^3 T^{-2}]$.
2. Substitute base unit conversions into $G = 6.67 \times 10^{-11} \frac{\text{m}^3}{\text{kg s}^2}$:
   $$G = 6.67 \times 10^{-11} \times \frac{(100\text{ cm})^3}{1000\text{ g} \times (1\text{ s})^2}$$
3. Simplify powers of $10$: $(100)^3 = 10^6$ and $1000 = 10^3$, giving $\frac{10^6}{10^3} = 10^3$.
4. Combining yields $6.67 \times 10^{-11} \times 10^3 = 6.67 \times 10^{-8}\text{ cm}^3 / (\text{g s}^2)$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [units, magnitude, comparison]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
If a physical quantity is measured as $n_1$ in unit $u_1$ and $n_2$ in unit $u_2$, and you know that $u_2 = \frac{1}{10} u_1$, how do $n_1$ and $n_2$ compare?

**Hint:** 
Use the invariant product rule $n_1 u_1 = n_2 u_2$.

**Solution:**
**Answer:**
1. By invariance of physical magnitude: $n_1 u_1 = n_2 u_2$.
2. Substitute $u_2 = \frac{1}{10} u_1$:
   $$n_1 u_1 = n_2 \left(\frac{1}{10} u_1\right)$$
3. Cancel $u_1$ from both sides:
   $$n_2 = 10 n_1$$
4. The numerical value becomes $10$ times larger when the unit is made $10$ times smaller.

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, exponents, unit-conversion]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
Identify the error in this student calculation: converting $1\text{ m}^2$ to $\text{cm}^2$ by writing $1\text{ m}^2 = 100\text{ cm}^2$, and hence concluding that $1\text{ Joule} = 10^3 \times 10^2 = 10^5\text{ Erg}$.

**Hint:** 
Check whether the length conversion factor was squared in accordance with the dimensional formula of energy.

**Solution:**
**Answer:**
1. The student forgot to square the length conversion factor.
2. Since energy has dimensional formula $[ML^2T^{-2}]$, the meter-to-centimeter conversion factor must be squared: $(1\text{ m})^2 = (100\text{ cm})^2 = 10^4\text{ cm}^2$.
3. The correct conversion is $10^3 \times 10^4 = 10^7\text{ Erg}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [density, dimensional-formula, si-cgs]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
What is the conversion factor for density when converting from $\text{g}/\text{cm}^3$ (CGS) to $\text{kg}/\text{m}^3$ (SI)?

**Hint:** 
Write the dimensional formula of density as $[M^1 L^{-3}]$ and apply base unit ratios.

**Solution:**
**Answer:**
1. Dimensional formula of density is $[M^1 L^{-3}]$.
2. Set up the conversion from CGS to SI:
   $$n_{\text{SI}} = 1 \left(\frac{1\text{ g}}{1\text{ kg}}\right)^1 \left(\frac{1\text{ cm}}{1\text{ m}}\right)^{-3}$$
3. Substitute $1\text{ g} = 10^{-3}\text{ kg}$ and $1\text{ cm} = 10^{-2}\text{ m}$:
   $$n_{\text{SI}} = 10^{-3} \times (10^{-2})^{-3} = 10^{-3} \times 10^6 = 10^3$$
4. Thus, $1\text{ g}/\text{cm}^3 = 1000\text{ kg}/\text{m}^3$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [hypothetical-system, force, unit-conversion]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
In a custom system, fundamental units are $10\text{ cm}$, $10\text{ g}$, and $0.1\text{ s}$. Derive the value of $1$ unit of force in this custom system ($1\text{ }x$) in terms of Newtons.

**Hint:** 
Express $1\text{ dyne}$ and $1\text{ }x$ using $[MLT^{-2}]$, find their ratio, convert dynes to Newtons ($1\text{ N} = 10^5\text{ dynes}$).

**Solution:**
**Answer:**
1. $1\text{ dyne} = (1\text{ g})(1\text{ cm})(1\text{ s})^{-2}$ and $1\text{ }x = (10\text{ g})(10\text{ cm})(0.1\text{ s})^{-2}$.
2. Ratio $\frac{1\text{ dyne}}{1\text{ }x} = \left(\frac{1}{10}\right) \left(\frac{1}{10}\right) \left(\frac{1}{0.1}\right)^{-2} = \frac{1}{100} \times \left(\frac{1}{10}\right)^2 = \frac{1}{10,000}$.
3. Hence $1\text{ }x = 10^4\text{ dyne} = 10^4 \times 10^{-5}\text{ N} = 0.1\text{ N}$.
4. The unit of force is $\frac{1}{10}\text{ N}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [scaling, energy, force, length]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
If the units of length and force are each increased by a factor of $4$, by what factor does the unit of energy change?

**Hint:** 
Express energy in terms of force and length: $[E] = [F][L]$.

**Solution:**
**Answer:**
1. Express energy dimensionally using force and length: $[E] = [M L^2 T^{-2}] = [M L T^{-2}][L] = [F][L]$.
2. Scale both force and length by $4$:
   $$E' = (4[F])(4[L]) = 16 [F][L]$$
3. The unit of energy increases by a factor of $16$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [limitations, dimensional-analysis, dimensionless-constants]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
Why is dimensional analysis unable to determine the exact numerical factor (such as $2\pi$ in the pendulum formula $T = 2\pi\sqrt{\ell/g}$)?

**Hint:** 
What are the dimensions of pure numbers and dimensionless constants?

**Solution:**
**Answer:**
1. Pure numbers and dimensionless constants have dimensions $[M^0 L^0 T^0]$.
2. Dimensional analysis equates powers of fundamental dimensions ($M, L, T$).
3. Because dimensionless constants carry no physical dimensions, they are completely invisible to dimensional equations, making it impossible to determine their numerical value.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limitations, sums-differences, equations]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
Explain why dimensional analysis cannot be used to derive the kinematic equation $S = ut + \frac{1}{2}at^2$.

**Hint:** 
Look at how terms are combined in the equation versus how dimensional analysis handles mathematical operations.

**Solution:**
**Answer:**
1. Dimensional analysis only works for multiplicative and power relations of the form $f = x^a y^b z^c$.
2. It completely fails when a physical quantity is expressed as a **sum or difference** of separate terms (like $ut + \frac{1}{2}at^2$).
3. Each term in a physical equation must be dimensionally consistent, but dimensional analysis cannot deduce how independent additive terms combine or find their coefficients.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [limitations, trigonometry, exponentials, logarithms]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
Can dimensional analysis derive an expression containing trigonometric functions (like $\sin\theta$), logarithmic functions, or exponential functions? Why or why not?

**Hint:** 
Consider the dimensional nature of the arguments inside trigonometric, log, or exponential functions.

**Solution:**
**Answer:**
1. No, it cannot.
2. Trigonometric angles, logarithmic arguments, and exponential powers must always be strictly dimensionless.
3. Because dimensional analysis is blind to dimensionless quantities, it cannot detect or generate $\sin$, $\cos$, $\log$, or exponential dependencies in any derived formula.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [limitations, mechanics, variables-limit]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
What is the maximum number of independent physical parameters that a mechanical quantity can depend on for dimensional analysis to successfully derive its formula? Explain why.

**Hint:** 
How many fundamental mechanical dimensions exist in mechanics, and how many algebraic equations do they yield?

**Solution:**
**Answer:**
1. At most **three** independent parameters.
2. In mechanics, all quantities are expressed in terms of three fundamental dimensions: mass ($M$), length ($L$), and time ($T$).
3. This provides exactly three independent algebraic equations for the unknown exponents, which can uniquely solve for at most three unknowns.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, dimensional-correctness, physics-completeness]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
True or False: If an equation is dimensionally correct, it is guaranteed to be physically correct and complete. Justify your answer.

**Hint:** 
Think about missing constants or extra additive terms that share the same dimensions.

**Solution:**
**Answer:**
1. **False.**
2. A dimensionally correct equation can still be physically incorrect or incomplete.
3. For example, $s = ut + \frac{1}{3}at^2$ is dimensionally valid but physically wrong. Furthermore, dimensional analysis misses dimensionless constants (like $2\pi$) and additive terms.

---

## Card 16
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [pendulum, diagram, asset, limitations]
- **Source:** unit-conversion-and-limitations.md
- **Asset:** content/jee/physics/thermal-properties-of-matter/assets/simple-pendulum.webp

**Front:** 
Refer to the simple gravity pendulum diagram. Why does dimensional analysis applied to the pendulum yield $T = k\sqrt{\frac{\ell}{g}}$ rather than the exact $2\pi\sqrt{\frac{\ell}{g}}$?

**Hint:** 
What does $k$ represent in terms of dimensional analysis?

**Solution:**
**Answer:**
1. Dimensional analysis assumes $T = k \ell^a g^b m^c$.
2. Matching dimensions yields $a = 1/2$, $b = -1/2$, and $c = 0$.
3. The dimensionless proportionality constant $k$ cannot be determined by dimensional methods and requires experimental or theoretical derivation to find $k = 2\pi$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, conversion, cgs-si]
- **Source:** unit-conversion-and-limitations.quiz.json

**Front:** 
A physical quantity has dimensions $[M^1 L^2 T^{-2}]$. If its numerical value in SI units is $1$, what is its numerical value when expressed in CGS units?

**Hint:** 
Use the energy/work conversion factor ($1\text{ J} = 10^7\text{ Erg}$).

**Solution:**
**Answer:**
1. Identify the quantity as having dimensions of energy/work $[M^1 L^2 T^{-2}]$.
2. Apply the conversion formula:
   $$n_2 = 1 \left(\frac{1\text{ kg}}{1\text{ g}}\right)^1 \left(\frac{1\text{ m}}{1\text{ cm}}\right)^2 \left(\frac{1\text{ s}}{1\text{ s}}\right)^{-2}$$
3. Compute $10^3 \times (10^2)^2 = 10^3 \times 10^4 = 10^7$.
4. The numerical value in CGS is $10^7$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnitude, invariant, unit-system]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
Does the physical magnitude of a quantity change when you switch from the SI system to the CGS system? Explain.

**Hint:** 
Think about buying $1\text{ kg}$ versus $1000\text{ g}$ of rice.

**Solution:**
**Answer:**
1. **No**, the physical magnitude does not change at all.
2. The quantity itself is an objective physical reality; changing the unit system only changes the chosen measuring scale ($u$) and its corresponding numerical multiplier ($n$).
3. The product $n u$ remains strictly invariant.

---

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hypothetical-system, scaling, base-units]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
In a system where length is measured in units of $L_0$, mass in $M_0$, and time in $T_0$, what is the dimensional formula and scaling factor for pressure?

**Hint:** 
Pressure is Force per unit area ($P = F/A$). Find its dimensional formula first.

**Solution:**
**Answer:**
1. Pressure $P = \frac{\text{Force}}{\text{Area}} = \frac{[MLT^{-2}]}{[L^2]} = [M^1 L^{-1} T^{-2}]$.
2. The scaling factor for pressure in the new system is given by:
   $$\left(\frac{M_1}{M_0}\right)^1 \left(\frac{L_1}{L_0}\right)^{-1} \left(\frac{T_1}{T_0}\right)^{-2}$$
3. This allows direct conversion of any pressure value into the new custom system.

---

## Card 20
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [limitations, applicability, summary]
- **Source:** unit-conversion-and-limitations.md

**Front:** 
Compare the strengths and primary limitations of dimensional analysis in physics problem-solving.

**Hint:** 
What can it check/derive easily, and what types of expressions or constants is it completely blind to?

**Solution:**
**Answer:**
1. **Strengths:** Excellent for checking dimensional consistency of equations, converting units between systems, and deriving power-law relationships between up to 3 variables in mechanics.
2. **Limitations:** Completely blind to dimensionless constants (like $2\pi$), unable to handle sums/differences of terms (like $ut + \frac{1}{2}at^2$), and fails for trigonometric, logarithmic, or exponential functions.
