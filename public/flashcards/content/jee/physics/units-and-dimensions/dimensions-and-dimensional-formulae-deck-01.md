---
deckId: "jee-physics-units-and-dimensions-dimensions-and-dimensional-formulae-deck-01"
lessonId: "jee-physics-units-and-dimensions-dimensions-and-dimensional-formulae"
title: "Dimensions and Dimensional Formulae Deck 1"
subject: "Physics"
chapter: "Units and Dimensions"
description: "Comprehensive flashcards covering base quantities, dimensional formula notation, mechanics, and fluid dynamics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [base-quantities, dimensions, fundamentals]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** What are the physical dimensions of a derived quantity, and how do they differ from its units?

**Hint:** Think about exponents and whether the expression depends on choosing SI, CGS, or FPS units.

**Solution:**
**Answer:**
1. Dimensions are the powers to which fundamental (base) quantities ($M, L, T$, etc.) must be raised to represent a physical quantity.
2. Unlike units (which change depending on the system like metres or feet), dimensions are independent of the specific unit system used.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dimensional-formula, notation, brackets]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Why are square brackets `[...]` used when writing a dimensional formula, such as $[\text{Force}] = [M L T^{-2}]$?

**Hint:** Consider whether the equation relates pure magnitudes or the underlying nature of the physical quantity.

**Solution:**
**Answer:**
1. Square brackets indicate that the equation expresses the relation among the *dimensions* of the physical quantity rather than its numerical magnitude or units.
2. They enclose the base dimension symbols and their respective exponents.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [equivalent-verbal-statement, dimensional-formula]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** How do you state the dimensional formula $[M^1 L^2 T^{-2}]$ in an equivalent verbal statement?

**Hint:** Read off the exponents associated with each fundamental base quantity ($M, L, T$).

**Solution:**
**Answer:**
1. Identify the exponent of mass ($M$), which is $1$.
2. Identify the exponent of length ($L$), which is $2$.
3. Identify the exponent of time ($T$), which is $-2$.
4. Statement: The dimensions are $1$ in mass, $2$ in length, and $-2$ in time.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [force, mechanics, dimensional-formula]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Derive the dimensional formula of Force from Newton's second law ($\text{Force} = \text{Mass} \times \text{Acceleration}$).

**Hint:** Break down acceleration into velocity over time, and velocity into length over time.

**Solution:**
**Answer:**
1. Write force as $\text{Mass} \times \text{Acceleration}$.
2. Substitute $\text{Acceleration} = \frac{\text{Velocity}}{\text{Time}} = \frac{\text{Length}}{(\text{Time})^2}$.
3. Replace base quantities with symbols: $[\text{Mass}] = M$, $[\text{Length}] = L$, $[\text{Time}] = T$.
4. Combine into $[\text{Force}] = [M L T^{-2}]$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [power, work, dimensional-formula]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** What is the dimensional formula of Power, given that $P = \frac{\text{Work}}{\text{Time}}$?

**Hint:** Start with the dimensional formula of work/energy ($[M L^2 T^{-2}]$) and divide by time.

**Solution:**
**Answer:**
1. Recall or derive work/energy as Force $\times$ Displacement $= [M L T^{-2}][L] = [M L^2 T^{-2}]$.
2. Express power as $[P] = \frac{[\text{Work}]}{[\text{Time}]}$.
3. Substitute dimensions: $\frac{[M L^2 T^{-2}]}{[T^1]}$.
4. Simplify exponents to obtain $[M L^2 T^{-3}]$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [torque, moment-of-force, dimensional-formula]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** What is the dimensional formula of Torque ($\tau = \text{Force} \times \text{Perpendicular Distance}$), and how does it compare to Work?

**Hint:** Multiply the dimensional formula of force by length.

**Solution:**
**Answer:**
1. Substitute force dimension: $[\text{Force}] = [M L T^{-2}]$.
2. Substitute distance dimension: $[\text{Distance}] = [L]$.
3. Multiply to get $[\tau] = [M L T^{-2}][L] = [M L^2 T^{-2}]$.
4. Notice that torque and work share the exact same dimensional formula despite being physically distinct.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [angular-momentum, rotation, dimensional-formula]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Find the dimensional formula of Angular Momentum ($L = \text{Mass} \times \text{Velocity} \times \text{Radius}$).

**Hint:** Substitute dimensions for mass ($M$), velocity ($L T^{-1}$), and radius ($L$).

**Solution:**
**Answer:**
1. Write out the dimensions of each term: $[M] = M$, $[V] = [L T^{-1}]$, $[r] = [L]$.
2. Multiply them together: $[L] = [M][L T^{-1}][L]$.
3. Combine length powers: $[L^1][L^1] = L^2$.
4. Final dimensional formula: $[M L^2 T^{-1}]$.

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [viscosity, stokes-law, fluid-mechanics]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Using Stokes' law ($F_v = 6\pi \eta r v$), derive the dimensional formula for the coefficient of viscosity $\eta$.

**Hint:** Isolate $\eta$ and remember that dimensionless constants like $6\pi$ have no dimensions.

**Solution:**
**Answer:**
1. Rearrange Stokes' law for viscosity: $\eta = \frac{F_v}{6\pi r v}$.
2. Drop dimensionless $6\pi$ and substitute dimensions: $[\eta] = \frac{[F_v]}{[r][v]}$.
3. Substitute $[\text{Force}] = [M L T^{-2}]$, $[r] = [L]$, and $[v] = [L T^{-1}]$.
4. Simplify: $\frac{[M L T^{-2}]}{[L][L T^{-1}]} = \frac{[M L T^{-2}]}{[L^2 T^{-1}]} = [M L^{-1} T^{-1}]$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [pressure, stress, youngs-modulus]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Derive the dimensional formula for Pressure ($P = \frac{\text{Force}}{\text{Area}}$) and state its SI unit in base terms.

**Hint:** Divide force $[M L T^{-2}]$ by area $[L^2]$.

**Solution:**
**Answer:**
1. Write pressure as $\frac{\text{Force}}{\text{Area}}$.
2. Substitute dimensions: $\frac{[M L T^{-2}]}{[L^2]}$.
3. Cancel one $L$ term in numerator and denominator: $[M L^{-1} T^{-2}]$.
4. Express in SI base units: $\text{kg m}^{-1}\text{ s}^{-2}$ (or Pascal).

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [gravitational-constant, newton-law, universal-constant]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Derive the dimensional formula and SI unit of the Universal Gravitational Constant $G$ from Newton's law of gravitation ($F = \frac{G m_1 m_2}{r^2}$).

**Hint:** Isolate $G$ as $G = \frac{F r^2}{m_1 m_2}$ before substituting dimensions.

**Solution:**
**Answer:**
1. Rearrange the formula: $G = \frac{F r^2}{m_1 m_2}$.
2. Substitute dimensions: $[G] = \frac{[M L T^{-2}][L^2]}{[M][M]} = \frac{[M L^3 T^{-2}]}{[M^2]}$.
3. Simplify mass powers: $[M^{1-2} L^3 T^{-2}] = [M^{-1} L^3 T^{-2}]$.
4. SI base unit: $\text{kg}^{-1}\text{ m}^3\text{ s}^{-2}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [non-standard-system, alternative-units, dimensional-analysis]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** If velocity ($V$), time ($T$), and force ($F$) are chosen as the three fundamental base quantities instead of $M, L, T$, what is the dimensional formula of Mass?

**Hint:** Express force in terms of mass, acceleration ($V/T$), and time, then isolate mass.

**Solution:**
**Answer:**
1. Dimensionally, Force $F = \text{Mass} \times \text{Acceleration} = \text{Mass} \times \frac{\text{Velocity}}{\text{Time}}$.
2. Substitute $F, V, T$: $F = M \times \frac{V}{T}$.
3. Isolate mass $M$: $M = \frac{F \times T}{V} = F T V^{-1}$.
4. Dimensional formula of mass in this system: $[F T V^{-1}]$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [dimensional-homogeneity, checking-equations]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** How is the Principle of Dimensional Homogeneity used to verify whether a physical equation is correct?

**Hint:** Think about whether you can add quantities with different dimensions.

**Solution:**
**Answer:**
1. The principle states that dimensions of all terms on both sides of an algebraically valid physical equation must be identical.
2. Only quantities with the same dimensional formula can be added or subtracted.
3. If the left-hand side (LHS) dimensions equal the right-hand side (RHS) dimensions, the equation is dimensionally correct.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [deriving-formulae, centripetal-force, dimensional-analysis]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Using dimensional analysis, set up the proportionality expression for centripetal force $F$ depending on mass $m$, velocity $v$, and radius $r$.

**Hint:** Assume $F = k m^x v^y r^z$ and equate dimensions on both sides.

**Solution:**
**Answer:**
1. Assume $F = k m^x v^y r^z$, where $k$ is dimensionless.
2. Substitute dimensions: $[M L T^{-2}] = [M]^x [L T^{-1}]^y [L]^z = M^x L^{y+z} T^{-y}$.
3. Equate exponents of $M, L, T$: $x = 1$, $y+z = 1$, $-y = -2$.
4. Solving yields $y=2, z=-1$, leading to $F = k \frac{m v^2}{r}$.

---

## Card 14
- **Type:** application
- **Difficulty:** easy
- **Tags:** [dimensionless-quantities, units, strain, angle]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Give an example of a physical quantity that has a distinct unit (like radian) but is completely dimensionless.

**Hint:** Think about ratios of two lengths (arc length divided by radius).

**Solution:**
**Answer:**
1. Plane angle ($\theta = \frac{\text{Arc}}{\text{Radius}}$) has the unit **radian** ($\text{rad}$).
2. Its dimensional formula is $\frac{[L]}{[L]} = [M^0 L^0 T^0]$, making it dimensionless.
3. Solid angle (steradian) is another dimensionless quantity with a unit.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [same-dimensions, work-torque, energy]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Do two physical quantities sharing the *same* dimensional formula necessarily represent the same physical phenomenon or have the same SI unit name? Give an example.

**Hint:** Compare Work/Energy (Joules) and Torque (Newton-metre).

**Solution:**
**Answer:**
1. No, sharing a dimensional formula ($[M L^2 T^{-2}]$) does not mean they are identical physical concepts.
2. Work is scalar (dot product of force and displacement), measured in Joules ($\text{J}$).
3. Torque is vector (cross product of position and force), measured in Newton-metres ($\text{N}\cdot\text{m}$).

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [dimensional-analysis-limits, dimensionless-constants]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** What are two fundamental limitations of dimensional analysis when deriving physical equations?

**Hint:** Think about dimensionless constants ($k = 2\pi$ or $1/2$) and trigonometric/exponential functions.

**Solution:**
**Answer:**
1. **Dimensionless constants:** Dimensional analysis cannot determine the value of dimensionless proportionality constants (e.g., $k = 1, 2\pi, \frac{1}{2}$).
2. **Complex functions:** It fails for equations containing trigonometric, logarithmic, or exponential functions (e.g., $v = u + at$ or $N = N_0 e^{-\lambda t}$).

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, addition-subtraction, dimensions]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** **JEE Trap:** A student writes the expression $v = u + at^2$ and claims it is dimensionally correct because acceleration times time squared has units of length. Is this reasoning valid?

**Hint:** Check the dimensions of *every single term* in the equation individually.

**Solution:**
**Answer:**
1. **Wrong reasoning:** Only checking whether the final term has correct dimensions is insufficient.
2. **Right approach:** Every individual term in an equation must have identical dimensions. Here, $[u] = [L T^{-1}]$, but $[at^2] = [L T^{-2}][T^2] = [L]$.
3. Since velocity ($[L T^{-1}]$) and distance ($[L]$) cannot be added, the equation is dimensionally invalid.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trigonometric-arguments, dimensionless, errors]
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** **JEE Trap:** Can the argument of a trigonometric function (such as $\sin(\theta)$ or $\cos(\omega t)$) have dimensions of angle or time? Explain.

**Hint:** Consider the Taylor series expansion of $\sin x = x - \frac{x^3}{3!} + \dots$.

**Solution:**
**Answer:**
1. **Wrong reasoning:** Assuming angles have dimensions because they have units like radians.
2. **Right approach:** Arguments of trigonometric, logarithmic, and exponential functions **must always be strictly dimensionless** ($[M^0 L^0 T^0]$).
3. In $\cos(\omega t)$, product $\omega t$ must be dimensionless, meaning $[\omega] = [T^{-1}]$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [si-base-units, fundamentals, diagram]
- **Asset:** assets/si-base-units-svg.webp
- **Source:** dimensions-and-dimensional-formulae.md

**Front:** Based on the SI base units diagram, how many fundamental base quantities form the foundation of the SI system, and what is the symbol for electric current?

**Hint:** Count the fundamental quantities and check the table of symbols.

**Solution:**
**Answer:**
1. There are **7** fundamental SI base units.
2. Electric current is represented by the dimension symbol **$I$** (or **$A$** for Ampere).
3. The diagram illustrates how all derived units are built from these fundamental pillars.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, gravitational-constant, dimensional-formula]
- **Source:** dimensions-and-dimensional-formulae.quiz.json

**Front:** From the relation $g = \frac{GM}{r^2}$, determine the dimensional formula and SI base unit of the universal gravitational constant $G$.

**Hint:** Rearrange to $G = \frac{g r^2}{M}$ where $g$ is acceleration due to gravity.

**Solution:**
**Answer:**
1. Rearrange $g = \frac{GM}{r^2}$ to solve for $G$: $G = \frac{g r^2}{M}$.
2. Substitute dimensions: $[G] = \frac{[L T^{-2}][L^2]}{[M]} = \frac{[L^3 T^{-2}]}{[M]} = [M^{-1} L^3 T^{-2}]$.
3. Substitute SI units: $\frac{(\text{m s}^{-2})(\text{m}^2)}{\text{kg}} = \text{kg}^{-1}\text{ m}^3\text{ s}^{-2}$.
4. **Answer:** $[M^{-1} L^3 T^{-2}]$ and $\text{kg}^{-1}\text{ m}^3\text{ s}^{-2}$.
