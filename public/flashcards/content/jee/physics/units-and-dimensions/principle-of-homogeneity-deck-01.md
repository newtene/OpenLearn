---
deckId: "jee-physics-units-and-dimensions-principle-of-homogeneity-deck-01"
lessonId: "jee-physics-units-and-dimensions-principle-of-homogeneity"
title: "Principle of Homogeneity and Dimensionless Functions Deck 1"
subject: "Physics"
chapter: "Units and Dimensions"
description: "Comprehensive flashcard deck covering the principle of homogeneity, dimensions of additive terms, and dimensionless arguments in trigonometric, exponential, and logarithmic functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [homogeneity, dimensions, fundamentals]
- **Source:** principle-of-homogeneity.md

**Front:**
What does the Principle of Homogeneity state regarding the addition and subtraction of physical quantities?

**Hint:**
Think about whether you can add apples to oranges or meters to seconds.

**Solution:**
**Answer:** Two physical quantities having the exact same dimensions can be added or subtracted, whereas quantities with different dimensions can never be added or subtracted.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [homogeneity, angles, radians]
- **Source:** principle-of-homogeneity.md

**Front:**
What is the dimensional formula of a plane angle $\theta$ defined as arc length $s$ divided by radius $r$?

**Hint:**
Consider the dimensions of arc length and radius.

**Solution:**
**Answer:** $[\theta] = \left[\frac{s}{r}\right] = \frac{L}{L} = [M^0 L^0 T^0]$, making angles entirely dimensionless.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [homogeneity, exponents, dimensional-analysis]
- **Source:** principle-of-homogeneity.md

## Asset:** assets/exponential-decay.webp

**Front:**
In the exponential expression $e^{-\alpha t^2}$, where $t$ is time, derive the dimensional formula of the constant $\alpha$.

**Hint:**
What must be the dimension of the exponent in any physical exponential function?

**Solution:**
**Answer:** 
1. The exponent $-\alpha t^2$ must be dimensionless: $[\alpha t^2] = [M^0 L^0 T^0] = 1$.
2. Substitute the dimension of time: $[\alpha][T^2] = 1$.
3. Solve for $[\alpha]$: $[\alpha] = [T^{-2}] = [M^0 L^0 T^{-2}]$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [homogeneity, trigonometry, arguments]
- **Source:** principle-of-homogeneity.md

**Front:**
In the trigonometric expression $\sin(\alpha x)$, where $x$ is distance, determine the dimensional formula of $\alpha$.

**Hint:**
Trigonometric functions take dimensionless arguments.

**Solution:**
**Answer:** 
1. Set the argument $\alpha x$ to be dimensionless: $[\alpha x] = [M^0 L^0 T^0] = 1$.
2. Substitute $[x] = [L]$: $[\alpha][L] = 1$.
3. Solve for $[\alpha]$: $[\alpha] = [L^{-1}]$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [homogeneity, operations, rule-comparison]
- **Source:** principle-of-homogeneity.md

**Front:**
Compare the dimensional requirements for (a) addition/subtraction versus (b) multiplication/division of physical quantities.

**Hint:**
Think about whether multiplying speed by time requires them to have the same dimensions.

**Solution:**
**Answer:** 
1. Addition/Subtraction: Quantities must have the exact same dimensions (e.g., $L + \alpha$ requires $[\alpha] = [L]$).
2. Multiplication/Division: No dimensional restrictions; quantities of different types can be multiplied or divided (e.g., Force $\times$ Velocity).

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [homogeneity, common-mistakes, dimensions]
- **Source:** principle-of-homogeneity.md

**Front:**
A student claims that if force $F$ has dimension $[M^1 L^1 T^{-2}]$ and constant $\beta$ has the same dimension, then the difference $(F - \beta)$ has dimension zero ($0$). Why is this wrong?

**Hint:**
What kind of physical quantity results when you subtract one force from another?

**Solution:**
**Answer:** 
1. Subtracting one force from another yields a resultant force, not a dimensionless zero.
2. The correct dimension is $[F - \beta] = [F] = [M^1 L^1 T^{-2}]$.

---

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [homogeneity, geometry, arc-length]
- **Source:** principle-of-homogeneity.md

**Asset:** assets/angle-arc-length-svg.webp

**Front:**
Using the geometric definition of an angle $\theta = s/r$ illustrated by an arc of length $s$ and radius $r$, explain why $\sin\theta$ is dimensionless.

**Hint:**
What are the units and dimensions of both numerator and denominator in the ratio $s/r$?

**Solution:**
**Answer:** 
1. Arc length $s$ and radius $r$ both have dimension $L$.
2. Their ratio yields $\frac{L}{L} = 1$, making the angle $\theta$ dimensionless.
3. Since $\sin\theta$ is a function of a dimensionless angle, $[\sin\theta] = [M^0 L^0 T^0]$.

---

## Card 8
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [homogeneity, practice, conceptual]
- **Source:** principle-of-homogeneity.quiz.json

**Front:**
If $E = E_0 e^{-\gamma x}$, where $E$ is energy and $x$ is distance, what is the dimensional formula of $\gamma$?

**Hint:**
Examine the exponent of the exponential term.

**Solution:**
**Answer:** 
1. The exponent $-\gamma x$ must be dimensionless: $[\gamma x] = [M^0 L^0 T^0]$.
2. Substitute $[x] = [L]$: $[\gamma][L] = 1$.
3. Solve for $[\gamma]$: $[\gamma] = [L^{-1}]$.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [homogeneity, logarithms, dimensionless-functions]
- **Source:** principle-of-homogeneity.md

**Front:**
What are the dimensional properties of the argument $a$ inside a logarithmic function $\log(a)$ and the value of the logarithm itself?

**Hint:**
Can you take the logarithm of a physical quantity with units like kilograms or meters?

**Solution:**
**Answer:** 
1. The argument $a$ inside any logarithm must be a pure, dimensionless number ($[a] = 1$).
2. The evaluated logarithm $[\log a]$ is also completely dimensionless ($[M^0 L^0 T^0]$).

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [homogeneity, pressure, van-der-waals]
- **Source:** principle-of-homogeneity.md

**Front:**
In the Van der Waals term $P + \frac{a}{V^2}$ (where $P$ is pressure and $V$ is volume), what is the dimensional formula of $a$?

**Hint:**
Apply the principle of homogeneity between $P$ and $\frac{a}{V^2}$.

**Solution:**
**Answer:** 
1. Pressure dimension $[P] = [M^1 L^{-1} T^{-2}]$ and volume dimension $[V] = [L^3]$.
2. Equate dimensions: $\frac{[a]}{[V^2]} = [P] \implies [a] = [P][L^6]$.
3. Calculate: $[a] = [M^1 L^{-1} T^{-2}][L^6] = [M^1 L^5 T^{-2}]$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [homogeneity, multi-step, complex-equations]
- **Source:** principle-of-homogeneity.md

**Front:**
In the equation $\frac{\alpha}{t^2} = Fv + \frac{\beta}{x^2}$ (where $t$ is time, $F$ is force, $v$ is velocity, and $x$ is distance), derive the dimension of $\beta$.

**Hint:**
First find the dimension of the product $Fv$, then equate it to $\frac{\beta}{x^2}$.

**Solution:**
**Answer:** 
1. Dimension of $Fv$: $[M^1 L^1 T^{-2}][L^1 T^{-1}] = [M^1 L^2 T^{-3}]$.
2. By homogeneity, $\frac{[\beta]}{[x^2]} = [M^1 L^2 T^{-3}]$.
3. Substitute $[x^2] = [L^2]$ to get $[\beta] = [M^1 L^2 T^{-3}][L^2] = [M^1 L^4 T^{-3}]$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [homogeneity, trigonometry, wave-equation]
- **Source:** principle-of-homogeneity.md

**Front:**
In the wave equation term $\sin\left(\frac{kx}{t}\right)$, where $x$ is distance and $t$ is time, find the dimensional formula of $k$.

**Hint:**
Set the entire fraction inside the sine function equal to $1$.

**Solution:**
**Answer:** 
1. Set argument to dimensionless: $\left[\frac{kx}{t}\right] = 1$.
2. Substitute $[x] = [L]$ and $[t] = [T]$: $\frac{[k][L]}{[T]} = 1$.
3. Solve for $[k]$: $[k] = [T L^{-1}]$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [homogeneity, constants, dimensionless-numbers]
- **Source:** principle-of-homogeneity.md

**Front:**
Compare the dimensional status of physical constants like Planck's constant $h$ versus mathematical constants like $2\pi$ or $e$ in dimensional analysis.

**Hint:**
Do pure numbers carry physical units?

**Solution:**
**Answer:** 
1. Mathematical constants ($2\pi, e, \text{logically pure numbers}$) are completely dimensionless ($[M^0 L^0 T^0] = 1$).
2. Physical constants ($h, G, c$) have distinct non-zero dimensional formulae (e.g., $[h] = [M^1 L^2 T^{-1}]$).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [homogeneity, logs, common-mistakes]
- **Source:** principle-of-homogeneity.md

**Front:**
A student simplifies $\log_e\left(\frac{2\pi\beta}{v^2}\right)$ by assigning dimensions to $2\pi$. What is the correct way to handle $2\pi$ when finding $[\beta]$?

**Hint:**
Are numerical factors part of the dimensional formula?

**Solution:**
**Answer:** 
1. Numerical factors like $2\pi$ are pure numbers with dimension 1.
2. They do not affect the dimensional equation; therefore, $\frac{[\beta]}{[v^2]} = 1$, giving $[\beta] = [v^2]$.

---

## Card 15
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [homogeneity, exam-questions, dimensions]
- **Source:** principle-of-homogeneity.quiz.json

**Front:**
Given $\alpha = \frac{Fv^2}{\beta^2}\log_e\left(\frac{2\pi\beta}{v^2}\right)$ where $F$ is force and $v$ is velocity, what is the dimensional formula of $\alpha$?

**Hint:**
Determine $[\beta]$ first from the log argument, then substitute into the expression for $\alpha$.

**Solution:**
**Answer:** 
1. From log argument, $[\beta] = [v^2] = [L^2 T^{-2}]$.
2. Since $\log_e(\dots)$ is dimensionless, $[\alpha] = \frac{[F][v^2]}{[\beta^2]}$.
3. Calculate: $\frac{[M^1 L^1 T^{-2}][L^2 T^{-2}]}{([L^2 T^{-2}])^2} = \frac{[M^1 L^3 T^{-4}]}{[L^4 T^{-4}]} = [M^1 L^{-1} T^0]$.

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [homogeneity, terminology, physical-equations]
- **Source:** principle-of-homogeneity.md

**Front:**
Why is the Principle of Homogeneity considered a "common-sense rule" in physics?

**Hint:**
What happens if you try to add a velocity to a time interval?

**Solution:**
**Answer:** 
1. It reflects the physical reality that you can only combine quantities representing the same physical attribute (e.g., adding length to length).
2. Adding unlike quantities (like speed and mass) is physically meaningless.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [homogeneity, trigonometric-functions, values]
- **Source:** principle-of-homogeneity.md

**Front:**
If an equation contains $\cos(\omega t)$, what are the dimensions of (a) the argument $\omega t$ and (b) the trigonometric factor $\cos(\omega t)$ itself?

**Hint:**
Remember that angles and ratios of sides are dimensionless.

**Solution:**
**Answer:** 
1. Argument dimension: $[\omega t] = [M^0 L^0 T^0] = 1$.
2. Entire trigonometric factor dimension: $[\cos(\omega t)] = [M^0 L^0 T^0] = 1$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [homogeneity, complex-derivation, step-by-step]
- **Source:** principle-of-homogeneity.md

**Front:**
In the equation $\alpha = \frac{F}{v^2}\sin(\beta t)$ where $F$ is force, $v$ is velocity, and $t$ is time, derive the dimensional formula of $\alpha$.

**Hint:**
What is the dimension of the term $\sin(\beta t)$?

**Solution:**
**Answer:** 
1. The sine function $\sin(\beta t)$ is dimensionless ($[M^0 L^0 T^0]$).
2. Therefore, $[\alpha] = \frac{[F]}{[v^2]}$.
3. Substitute $[F] = [M^1 L^1 T^{-2}]$ and $[v] = [L^1 T^{-1}]$: $[\alpha] = \frac{[M^1 L^1 T^{-2}]}{[L^2 T^{-2}]} = [M^1 L^{-1} T^0]$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [homogeneity, workflow, flowchart]
- **Source:** principle-of-homogeneity.md

**Front:**
According to the homogeneity flowchart for inspecting physical expressions, what immediate step should you take if an expression contains trigonometric, exponential, or logarithmic functions?

**Hint:**
Look at how arguments of these special functions are treated.

**Solution:**
**Answer:** 
1. Set the argument or exponent inside the trig, exponential, or log function equal to dimensionless unity ($[M^0 L^0 T^0]$).
2. Treat the entire trig/exp/log factor as dimensionless when evaluating surrounding terms.

---

## Card 20
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [homogeneity, pitfalls, units]
- **Source:** principle-of-homogeneity.md

**Front:**
A student writes an equation where a distance $L$ is added to an exponent $e^x$. Explain why this violates physical laws and dimensional homogeneity.

**Hint:**
Can dimensions be mixed across exponential bases and additions?

**Solution:**
**Answer:** 
1. Addition requires both terms to have identical dimensions (length + length).
2. An exponential term $e^x$ is dimensionless, whereas $L$ has dimension $[L]$, making their direct addition dimensionally illegal.
