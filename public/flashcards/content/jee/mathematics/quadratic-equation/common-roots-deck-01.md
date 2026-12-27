---
deckId: "jee-mathematics-quadratic-equation-common-roots-deck-01"
lessonId: "jee-mathematics-quadratic-equation-common-roots"
title: "Conditions for One and Both Common Roots - Deck 1"
subject: "Mathematics"
chapter: "Quadratic Equation"
description: "Master definitions, linear combination principle, cross-multiplication for one common root, condition for both roots common, and hidden complex/irrational conjugate root cases."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [quadratic-equations, common-roots, basics]
- **Source:** lesson-notes

**Front:** What is the fundamental meaning of a common root $\alpha$ between two polynomial equations $f(x) = 0$ and $g(x) = 0$?

**Hint:** Think about what a root represents when substituted into a function.

**Solution:**
**Answer:** A common root $\alpha$ is a value of $x$ that satisfies both equations simultaneously, meaning $f(\alpha) = 0$ and $g(\alpha) = 0$, acting as a shared solution or common factor $(x - \alpha)$.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [quadratic-equations, common-roots, polynomials]
- **Source:** lesson-notes

**Front:** State the linear combination property of common roots for two equations $f(x) = 0$ and $g(x) = 0$ sharing a root $\alpha$.

**Hint:** Consider forming a new equation by taking linear combinations of $f(x)$ and $g(x)$.

**Solution:**
**Answer:** If $\alpha$ is a common root of $f(x) = 0$ and $g(x) = 0$, then $\alpha$ is also a root of any linear combination $h(x) \equiv a f(x) + b g(x) = 0$ for any constants $a$ and $b$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [quadratic-equations, one-common-root, algebraic-condition]
- **Source:** lesson-notes

**Front:** Given two quadratic equations $a_1 x^2 + b_1 x + c_1 = 0$ and $a_2 x^2 + b_2 x + c_2 = 0$ with exactly **one** common root $\alpha$, derive the quadratic formula for $\alpha$ using cross-multiplication.

**Hint:** Write down the equations for $\alpha^2$ and $\alpha$, then apply Cramer's rule / cross-multiplication.

**Solution:**
**Answer:** By cross-multiplying the coefficients of $\alpha^2$, $\alpha$, and $1$:
$$\frac{\alpha^2}{b_1 c_2 - b_2 c_1} = \frac{\alpha}{c_1 a_2 - c_2 a_1} = \frac{1}{a_1 b_2 - a_2 b_1}$$
giving $\alpha = \frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1}$ and $\alpha^2 = \frac{b_1 c_2 - b_2 c_1}{a_1 b_2 - a_2 b_1}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [quadratic-equations, one-common-root, consistency-condition]
- **Source:** lesson-notes

**Front:** Using the expressions for $\alpha$ and $\alpha^2$ from cross-multiplication, write the final consistency condition for two quadratic equations to share **one** common root.

**Hint:** Use the relation $(\alpha)^2 = \alpha^2$.

**Solution:**
**Answer:** Equating $(\alpha)^2 = \alpha^2$ yields the condition:
$$(c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)$$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [quadratic-equations, both-roots-common, proportionality]
- **Source:** lesson-notes

**Front:** What is the necessary and sufficient condition for two quadratic equations $a_1 x^2 + b_1 x + c_1 = 0$ and $a_2 x^2 + b_2 x + c_2 = 0$ to have **both** roots common?

**Hint:** Think about proportionality of coefficients when two equations share all roots.

**Solution:**
**Answer:** Both roots are common if and only if the coefficients are proportional:
$$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$$

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [quadratic-equations, both-roots-common, proof]
- **Source:** lesson-notes

**Front:** Briefly outline the proof of why proportionality of coefficients implies both roots are common.

**Hint:** Use the fact that a quadratic equation with given roots is unique up to a scalar factor.

**Solution:**
**Answer:** Let the shared roots be $\alpha$ and $\beta$. By the factor theorem, both equations can be written as $k_1(x - \alpha)(x - \beta) = 0$ and $k_2(x - \alpha)(x - \beta) = 0$. Expanding and comparing coefficients yields $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2} = \frac{k_1}{k_2}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [quadratic-equations, degree-reduction, cubic-quadratic]
- **Source:** lesson-notes

**Front:** How do you find the condition for a common root between a cubic equation $2ax^3 + bx^2 + cx + d = 0$ and a quadratic equation $2ax^2 + 3bx + 4c = 0$?

**Hint:** Multiply the quadratic by $x$ to form a cubic, then eliminate the highest power term.

**Solution:**
**Answer:** Let $\alpha$ be the common root. Multiply the quadratic by $\alpha$ and subtract the cubic equation from it to eliminate $\alpha^3$, producing a new quadratic in $\alpha$: $2b\alpha^2 + 3c\alpha - d = 0$. Then apply cross-multiplication between the two quadratics.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [quadratic-equations, parameter-solving, factorization]
- **Source:** lesson-notes

**Front:** Find the value(s) of $a$ for which $x^2 - 11x + a = 0$ and $x^2 - 14x + 2a = 0$ have a common factor.

**Hint:** Subtract the two equations to express the common root $\alpha$ in terms of $a$, then substitute back.

**Solution:**
**Answer:** Subtracting yields $3\alpha - a = 0 \implies \alpha = \frac{a}{3}$. Substituting into the first equation gives $\left(\frac{a}{3}\right)^2 - 11\left(\frac{a}{3}\right) + a = 0 \implies a^2 - 24a = 0$, so $a = 0$ or $a = 24$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quadratic-equations, unknown-coefficients, proportionality]
- **Source:** lesson-notes

**Front:** If $px^2 + 5x + 2 = 0$ and $3x^2 + 10x + q = 0$ have both roots in common, find $p$ and $q$.

**Hint:** Equate the ratios of corresponding coefficients.

**Solution:**
**Answer:** Set $\frac{p}{3} = \frac{5}{10} = \frac{2}{q}$. Since $\frac{5}{10} = \frac{1}{2}$, we get $p = 3 \times \frac{1}{2} = \frac{3}{2}$ and $q = \frac{2}{1/2} = 4$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [quadratic-equations, root-relations, algebraic-manipulation]
- **Source:** lesson-notes

**Front:** If $x^2 - ax + b = 0$ and $x^2 - px + q = 0$ share a root $\alpha$, and the second equation has equal roots, evaluate $b + q$ in terms of $a$ and $p$.

**Hint:** Use equal roots to express $p$ and $q$ in terms of $\alpha$, then use sum of roots for the first equation.

**Solution:**
**Answer:** Equal roots in the second equation means its roots are $\alpha, \alpha$, so $p = 2\alpha$ and $q = \alpha^2$. Let the roots of the first equation be $\alpha, \beta$, so $a = \alpha + \beta$ and $b = \alpha\beta$. Then $b + q = \alpha\beta + \alpha^2 = \alpha(\alpha + \beta) = \left(\frac{p}{2}\right)a = \frac{ap}{2}$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [quadratic-equations, one-vs-both-roots, analysis]
- **Source:** lesson-notes

**Front:** Contrast the algebraic condition for **one** common root versus **both** roots common for two quadratics $a_1 x^2 + b_1 x + c_1 = 0$ and $a_2 x^2 + b_2 x + c_2 = 0$.

**Hint:** One common root involves a quadratic resultant condition, whereas both roots involve strict proportionality.

**Solution:**
**Answer:** One common root requires the resultant condition $(c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)$, whereas both roots require all three coefficient ratios to be equal: $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [quadratic-equations, real-vs-complex-coefficients, roots]
- **Source:** lesson-notes

**Front:** Why does sharing a single non-real root between two quadratic equations with *real* coefficients automatically imply that *both* roots are common?

**Hint:** Recall the Complex Conjugate Root Theorem for polynomials with real coefficients.

**Solution:**
**Answer:** For polynomials with real coefficients, non-real complex roots always occur in conjugate pairs. If one non-real root is shared, its complex conjugate must also satisfy both equations, forcing both roots to be common.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [quadratic-equations, common-roots, hidden-traps]
- **Source:** lesson-notes

**Front:** A student assumes that if two quadratics share a root, they can just equate $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ directly. Why is this a dangerous trap?

**Hint:** Check whether the problem specified *one* common root or *both* roots common.

**Solution:**
**Answer:** Equating all coefficient ratios assumes *both* roots are common. If the equations share only *one* root, doing this will lead to an overdetermined system and incorrect parameter values; the general consistency condition must be used instead.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [quadratic-equations, discriminant, coefficient-checking]
- **Source:** lesson-notes

**Front:** If a question states that $ax^2 + bx + c = 0$ and $x^2 + 2x + 9 = 0$ have a common root (where $a, b, c \in \mathbb{R}$), what crucial check should you perform on the second equation before applying general cross-multiplication?

**Hint:** Look at the discriminant of the fully known quadratic.

**Solution:**
**Answer:** Check the discriminant $D = 2^2 - 4(1)(9) = -32 < 0$. Since $D < 0$, its roots are complex conjugates; therefore, both roots must be common, allowing direct coefficient comparison $a : b : c = 1 : 2 : 9$ rather than solving the full resultant.

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [quadratic-equations, geometry, parabolas]
- **Source:** lesson-notes

**Front:** Geometrically, what does it mean for two parabolas $y = a_1 x^2 + b_1 x + c_1$ and $y = a_2 x^2 + b_2 x + c_2$ to have a common root?

**Hint:** Relate roots of a quadratic equation to the graph of $y = ax^2 + bx + c$.

**Solution:**
**Answer:** The roots of a quadratic equation are the $x$-intercepts of its parabola. A common root means the two parabolas intersect the $x$-axis at exactly the same point (they share an $x$-intercept).

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [quadratic-equations, complex-roots, geometry]
- **Source:** lesson-notes

**Front:** How do complex roots manifest graphically on the Cartesian plane, and why does this explain the "both roots common" rule for real-coefficient quadratics?

**Hint:** Real axes only show real intercepts.

**Solution:**
**Answer:** Non-real complex roots do not intersect the real $x$-axis. When real-coefficient quadratics have complex roots, their vertex lies entirely above or below the axis, and sharing one non-real root algebraically forces the entire quadratic curves to coincide (both roots common).

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quadratic-equations, jee-main, practice]
- **Source:** lesson-notes

**Front:** If $a, b, c \in \mathbb{R}$ and the equations $ax^2 + bx + c = 0$ and $x^2 + 2x + 9 = 0$ have a common root, find the ratio $a : b : c$.

**Hint:** Use the fact that $x^2 + 2x + 9 = 0$ has negative discriminant.

**Solution:**
**Answer:** Since $x^2 + 2x + 9 = 0$ has $D = -32 < 0$, its roots are non-real complex conjugates. With real coefficients $a, b, c$, both roots must be common, so $\frac{a}{1} = \frac{b}{2} = \frac{c}{9} \implies a : b : c = 1 : 2 : 9$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quadratic-equations, jee-advanced, practice]
- **Source:** lesson-notes

**Front:** If the equations $2ax^3 + bx^2 + cx + d = 0$ and $2ax^2 + 3bx + 4c = 0$ ($a \neq 0, b^2 \neq ac$) have a common root, what is the resulting consistency condition?

**Hint:** Eliminate the cubic term by multiplying the quadratic by $x$ and subtracting.

**Solution:**
**Answer:** Eliminating the cubic term yields $2b\alpha^2 + 3c\alpha - d = 0$. Cross-multiplying with $2ax^2 + 3bx + 4c = 0$ and eliminating $\alpha$ gives the condition $(4bc + ad)^2 = \frac{9}{2}(bd + 4c^2)(b^2 - ac)$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quadratic-equations, problem-solving, reduction]
- **Source:** lesson-notes

**Front:** What strategy should you use when a problem asks for parameters such that a quadratic equation and a higher-degree polynomial (like a cubic) share a root?

**Hint:** Think about degree reduction using polynomial division or linear combination.

**Solution:**
**Answer:** Multiply the lower-degree equation by $x^k$ and subtract it from the higher-degree equation to eliminate the highest power, creating a reduced-degree equation that shares the same common root $\alpha$.

---

## Card 20
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [quadratic-equations, summary, common-roots]
- **Source:** lesson-notes

**Front:** Summarize the step-by-step algorithmic approach to solving any JEE problem involving one common root between two quadratics $f(x) = 0$ and $g(x) = 0$.

**Hint:** Combine root assumption, linear combination/elimination, and back-substitution or resultants.

**Solution:**
**Answer:** 
1. Let $\alpha$ be the common root.
2. Form equations $f(\alpha) = 0$ and $g(\alpha) = 0$.
3. Eliminate $\alpha^2$ by linear combination / subtraction to find $\alpha$ in terms of parameters.
4. Substitute $\alpha$ back into either original equation to solve for the parameter, or use the determinant/resultant formula directly.
