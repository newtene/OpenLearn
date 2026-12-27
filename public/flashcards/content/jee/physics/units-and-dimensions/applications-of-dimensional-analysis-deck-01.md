---
deckId: "jee-physics-units-and-dimensions-applications-of-dimensional-analysis-deck-01"
lessonId: "jee-physics-units-and-dimensions-applications-of-dimensional-analysis"
title: "Applications of Dimensional Analysis Deck 1"
subject: "Physics"
chapter: "Units and Dimensions"
description: "Comprehensive flashcard deck covering applications of dimensional analysis including finding unknown constants, checking equation correctness, and deriving physical relations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [homogeneity, dimensions, applications]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
What is the core physical principle underlying all three primary applications of dimensional analysis?

**Hint:**
Think about what allows us to equate dimensions across addition, subtraction, and power-law formulas.

**Solution:**
**Answer:** The Principle of Homogeneity, which dictates that only physical quantities of identical dimensions can be added, subtracted, or equated in valid equations.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [van-der-waals, constants, pressure]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
In the Van der Waals equation $\left(P + \frac{a}{V^2}\right)(V - b) = RT$, what is the direct dimensional relation used to determine the constant $b$?

**Hint:**
Look at the term subtracted from volume $V$.

**Solution:**
**Answer:** Since $b$ is subtracted from volume $V$, $[b] = [V] = [L^3]$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [van-der-waals, constants, dimensions]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
What is the derived dimensional formula for the Van der Waals constant $a$ from the equation $\left(P + \frac{a}{V^2}\right)(V - b) = RT$?

**Hint:**
Equate the dimensions of $\frac{a}{V^2}$ to pressure $P$.

**Solution:**
**Answer:** 1. Write $\left[\frac{a}{V^2}\right] = [P] = [ML^{-1}T^{-2}]$.
2. Substitute $[V^2] = [L^6]$.
3. Solve for $[a] = [ML^{-1}T^{-2}][L^6] = [ML^5T^{-2}]$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [homogeneity, equation-checking, force]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
How do you check whether a candidate physics equation is dimensionally correct?

**Hint:**
Compare the left-hand side and right-hand side.

**Solution:**
**Answer:** 1. Find the dimensional formula of the Left-Hand Side (LHS).
2. Find the dimensional formula of every separate term on the Right-Hand Side (RHS).
3. Verify whether $[\text{LHS}] = [\text{RHS}]$ for every term.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [centripetal-force, checking-equations, mechanics]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
Between $F = \frac{mv^2}{r^2}$ and $F = \frac{mv^2}{r}$, which centripetal force formula passes the dimensional check?

**Hint:**
Compute RHS dimensions for both and compare with $[MLT^{-2}]$.

**Solution:**
**Answer:** 1. For $F = \frac{mv^2}{r^2}$, RHS is $\frac{[M][LT^{-1}]^2}{[L^2]} = [ML^0T^{-2}] \neq [F]$.
2. For $F = \frac{mv^2}{r}$, RHS is $\frac{[M][LT^{-1}]^2}{[L]} = [MLT^{-2}] = [F]$.
3. Therefore, $F = \frac{mv^2}{r}$ is dimensionally correct.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limitations, dimensional-analysis, physical-correctness]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
What is the fundamental limitation of dimensional analysis when verifying an equation like $s = ut + \frac{1}{2}at^2$?

**Hint:**
Consider dimensionless numerical factors such as $\frac{1}{2}$ or $5$.

**Solution:**
**Answer:** 1. Every physically correct equation must be dimensionally correct.
2. However, a dimensionally correct equation may or may not be physically correct.
3. Dimensional analysis cannot detect missing or incorrect dimensionless numerical constants (e.g., $s = ut + 5at^2$ is dimensionally correct but physically wrong).

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, homogeneity, constants]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
Why is it a mistake to treat pure numbers like $3$, $\pi$, or $6\pi$ as having dimensions when performing dimensional analysis?

**Hint:**
What are the dimensions of dimensionless ratios and pure numbers?

**Solution:**
**Answer:** 1. Pure numbers and mathematical constants have no physical units.
2. Their dimensional formula is $[M^0L^0T^0]$ (or $1$).
3. Treating them as having dimensions corrupts exponent matching and leads to incorrect derived formulas.

---

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [satellites, orbital-period, derivation]
- **Source:** applications-of-dimensional-analysis.md
- **Asset:** assets/satellite-orbit.webp

**Front:**
In deriving the orbital period $T$ of a satellite depending on $G$, $M$, and $R$, what is the initial power-law setup?

**Hint:**
Express $T$ as a product of powers of $G$, $M$, and $R$ with a dimensionless constant $K$.

**Solution:**
**Answer:** 1. Set $T = K G^a M^b R^c$, where $K$ is dimensionless.
2. Substitute dimensions: $[T] = [M^{-1}L^3T^{-2}]^a [M]^b [L]^c$.
3. Equate powers of $M$, $L$, and $T$ on both sides.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [satellites, orbital-period, dimensional-derivation]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
Solve for the exponents $(a, b, c)$ in the satellite orbital period relation $T = K G^a M^b R^c$.

**Hint:**
Equate exponents of $T$, $M$, and $L$ from $[M^0L^0T^1] = [M^{b-a} L^{c+3a} T^{-2a}]$.

**Solution:**
**Answer:** 1. For $T$: $-2a = 1 \implies a = -1/2$.
2. For $M$: $b - a = 0 \implies b = a = -1/2$.
3. For $L$: $c + 3a = 0 \implies c = -3(-1/2) = 3/2$, yielding $T = K\sqrt{\frac{R^3}{GM}}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [stokes-law, viscous-force, fluids]
- **Source:** applications-of-dimensional-analysis.md
- **Asset:** assets/stokes-sphere.webp

**Front:**
When deriving Stokes' law for the viscous drag force $F$ on a sphere, what quantities is $F$ assumed to depend on?

**Hint:**
Think of fluid viscosity, sphere size, and sphere speed.

**Solution:**
**Answer:** 1. Coefficient of viscosity of the fluid ($\eta$).
2. Radius of the sphere ($r$).
3. Velocity of the sphere ($v$).
4. Formulated as $F = k \eta^x r^y v^z$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [stokes-law, viscous-force, exponents]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
Derive the values of $x$, $y$, and $z$ in Stokes' law relation $F = k \eta^x r^y v^z$ where $[\eta] = [ML^{-1}T^{-1}]$.

**Hint:**
Substitute dimensions $[MLT^{-2}] = [ML^{-1}T^{-1}]^x [L]^y [LT^{-1}]^z$ and equate coefficients.

**Solution:**
**Answer:** 1. For $M$: $x = 1$.
2. For $T$: $-x - z = -2 \implies -1 - z = -2 \implies z = 1$.
3. For $L$: $-x + y + z = 1 \implies -1 + y + 1 = 1 \implies y = 1$, giving $F = k\eta vr$.

---

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [out-of-syllabus, competitive-exams, jee]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
How should you approach unfamiliar physical formulas or complex constants encountered in competitive JEE questions?

**Hint:**
Look at the structural units and apply dimensional consistency checks.

**Solution:**
**Answer:** 1. Recognize that unfamiliar equations in exam settings are almost always designed for dimensional analysis.
2. Check dimensions of LHS and RHS or use power-law balancing to deduce missing exponents or constants.

---

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [new-systems, fundamental-units, mass]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
If velocity ($V$), force ($F$), and time ($T$) are chosen as fundamental quantities, what is the dimensional formula for mass ($M$)?

**Hint:**
Set $[M] = [V]^a [F]^b [T]^c$ and substitute $[V] = [LT^{-1}]$ and $[F] = [MLT^{-2}]$.

**Solution:**
**Answer:** 1. Set $[M^1L^0T^0] = [LT^{-1}]^a [MLT^{-2}]^b [T]^c = [M^b L^{a+b} T^{-a-2b+c}]$.
2. Equate exponents: $b = 1$, $a + b = 0 \implies a = -1$, and $-a - 2b + c = 0 \implies c = 1$.
3. Thus, $[M] = [V^{-1}F^1T^1]$.

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [new-systems, fundamental-units, energy]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
If velocity ($V$), force ($F$), and time ($T$) are fundamental quantities, what is the dimensional formula for energy ($E$)?

**Hint:**
Set $[E] = [M^1L^2T^{-2}]$ and express it in terms of $[V]$, $[F]$, and $[T]$.

**Solution:**
**Answer:** 1. Set $[M^1L^2T^{-2}] = [LT^{-1}]^a [MLT^{-2}]^b [T]^c$.
2. Equate powers: $b = 1$, $a + b = 2 \implies a = 1$, and $-a - 2b + c = -2 \implies c = 1$.
3. Therefore, $[E] = [V^1F^1T^1]$.

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [new-systems, momentum, energy]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
In a system where force ($F$), momentum ($p$), and length ($L$) are fundamental, find the exponents $(a, b, c)$ for energy $E = k F^a p^b L^c$.

**Hint:**
Substitute $[E] = [ML^2T^{-2}]$, $[F] = [MLT^{-2}]$, and $[p] = [MLT^{-1}]$.

**Solution:**
**Answer:** 1. Write $[M^1L^2T^{-2}] = [MLT^{-2}]^a [MLT^{-1}]^b [L]^c = [M^{a+b} L^{a+b+c} T^{-2a-b}]$.
2. Equate exponents: $a + b = 1$, $a + b + c = 2$, and $2a + b = 2$.
3. Solving gives $a = 1$, $b = 0$, $c = 1$, so $[E] = [F^1p^0L^1]$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limitations, sums, products]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
Why can dimensional analysis derive power-law relations like $T = K\sqrt{\frac{R^3}{GM}}$ but cannot derive equations containing sums like $s = ut + \frac{1}{2}at^2$?

**Hint:**
Consider how dimensions combine under addition versus multiplication.

**Solution:**
**Answer:** 1. Dimensional analysis relies on multiplying powers of fundamental dimensions.
2. In sums ($A + B$), every term must share identical dimensions, which provides no algebraic constraint to determine individual distinct terms or numerical coefficients like $\frac{1}{2}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, homogeneity, addition]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
In the expression $\left(P + \frac{a}{V^2}\right)$, a student tries to find the dimensions of $a$ by equating $[a] = [P]$. Why is this incorrect?

**Hint:**
Look at what is actually being added to pressure $P$.

**Solution:**
**Answer:** 1. Pressure $P$ is added to the entire term $\frac{a}{V^2}$, not directly to $a$ alone.
2. Homogeneity requires $\left[\frac{a}{V^2}\right] = [P]$, which means $[a] = [P][V^2] = [ML^5T^{-2}]$. Equating $[a] = [P]$ directly is dimensionally invalid.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, dimensional-checking, limitations]
- **Source:** applications-of-dimensional-analysis.md

**Front:**
A student claims that since $v^2 = u^2 + 2as$ is dimensionally correct, it is guaranteed to be the exact correct kinematic formula. Is this claim valid?

**Hint:**
Check if another formula with a different number (like $3as$) would also pass the check.

**Solution:**
**Answer:** 1. The claim is invalid.
2. While dimensionally correct, dimensional checks cannot verify numerical constants. Formula $v^2 = u^2 + 3as$ is also dimensionally correct but physically wrong.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [stokes-law, fluid-dynamics, drag-force]
- **Source:** applications-of-dimensional-analysis.md
- **Asset:** assets/stokes-sphere.webp

**Front:**
In the context of Stokes' law illustrated by fluid streamlines around a sphere, what role does the fluid coefficient of viscosity ($\eta$) play in dimensional derivation?

**Hint:**
Consider $\eta$'s dimensional formula $[ML^{-1}T^{-1}]$ and how it balances mass and length.

**Solution:**
**Answer:** 1. Fluid viscosity $\eta$ introduces mass into the drag force equation.
2. Its dimensions $[ML^{-1}T^{-1}]$ allow the product $\eta^x r^y v^z$ to match the mass dimension $[M^1]$ of force $F$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, dimensions, gas-constants]
- **Source:** applications-of-dimensional-analysis.quiz.json

**Front:**
If force ($F$), momentum ($p$), and length ($L$) are taken as fundamental quantities, what is the dimensional formula for energy ($E$), based on standard derived relations?

**Hint:**
Set $E = k F^a p^b L^c$ and solve $[M^1L^2T^{-2}] = [MLT^{-2}]^a [MLT^{-1}]^b [L]^c$.

**Solution:**
**Answer:** 1. Equate exponents for $M$, $L$, and $T$: $a + b = 1$, $a + b + c = 2$, and $2a + b = 2$.
2. Solving yields $a = 1$, $b = 0$, $c = 1$.
3. Thus, $[E] = [F^1 p^0 L^1]$.

