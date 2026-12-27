---
deckId: "jee-mathematics-sequences-and-series-means-and-am-gm-hm-inequality-deck-01"
lessonId: "jee-mathematics-sequences-and-series-means-and-am-gm-hm-inequality"
title: "Means and the AM GM HM Inequality - Deck 1"
subject: "Mathematics"
chapter: "Sequences and Series"
description: "Master arithmetic, geometric, and harmonic means, insertion formulas, and the classical AM-GM-HM inequality for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** arithmetic-mean, sequences
- **Source:** Arithmetic Mean (A.M.) and Insertion of $n$ A.M.s

**Front:** What is the Arithmetic Mean (A.M.) of three numbers $a, b,$ and $c$ that form an arithmetic progression (A.P.)?
**Hint:** Think about the equal spacing of consecutive terms in an A.P. and the property of the middle term.
**Solution:** **Answer:** The middle term $b$ is the A.M., given by $b = \frac{a + c}{2}$. In an A.P., consecutive terms have equal differences ($b - a = c - b$), which directly yields this formula.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** geometric-mean, sequences
- **Source:** Geometric Mean (G.M.) and Insertion of $n$ G.M.s

**Front:** What is the Geometric Mean (G.M.) of three positive numbers $a, b,$ and $c$ that form a geometric progression (G.P.)?
**Hint:** Consider the constant ratio property of consecutive terms in a G.P.
**Solution:** **Answer:** The middle term $b$ is the G.M., given for positive numbers by $b = \sqrt{ac}$. The common ratio property $\frac{b}{a} = \frac{c}{b}$ gives $b^2 = ac$.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** harmonic-mean, sequences
- **Source:** Harmonic Mean (H.M.) and Insertion of $n$ H.M.s

**Front:** What is the Harmonic Mean (H.M.) of three non-zero numbers $a, b,$ and $c$ that form a harmonic progression (H.P.)?
**Hint:** Recall how terms of an H.P. relate to an arithmetic progression when inverted.
**Solution:** **Answer:** The middle term $b$ is the H.M., given by $b = \frac{2ac}{a + c}$. Since reciprocals $\frac{1}{a}, \frac{1}{b}, \frac{1}{c}$ form an A.P., $\frac{2}{b} = \frac{1}{a} + \frac{1}{c}$, which simplifies to this expression.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** arithmetic-mean, insertion
- **Source:** Arithmetic Mean (A.M.) and Insertion of $n$ A.M.s

**Front:** What is the formula for the common difference $d$ when inserting $n$ arithmetic means between two numbers $a$ and $b$?
**Hint:** Count the total number of terms in the resulting sequence including endpoints $a$ and $b$.
**Solution:** **Answer:** $d = \frac{b - a}{n + 1}$. The total number of terms is $n + 2$, making $b$ the $(n+2)$-th term so that $b = a + (n+1)d$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** arithmetic-mean, insertion
- **Source:** Arithmetic Mean (A.M.) and Insertion of $n$ A.M.s

**Front:** What is the formula for the $r$-th inserted arithmetic mean $A_r$ between $a$ and $b$ ($1 \le r \le n$)?
**Hint:** Express $A_r$ as a term in the A.P. whose first term is $a$ and common difference is $d = \frac{b-a}{n+1}$.
**Solution:** **Answer:** $A_r = a + \frac{r(b - a)}{n + 1}$. Since $A_r$ is the $(r+1)$-th term of the overall sequence, adding $r$ times the common difference $d$ gives the result.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** geometric-mean, insertion
- **Source:** Geometric Mean (G.M.) and Insertion of $n$ G.M.s

**Front:** What is the formula for the common ratio $r$ when inserting $n$ geometric means between positive numbers $a$ and $b$?
**Hint:** The full sequence has $n+2$ terms with $b$ as the $(n+2)$-th term.
**Solution:** **Answer:** $r = \left(\frac{b}{a}\right)^{\frac{1}{n + 1}}$. Since $b = a r^{n+1}$, solving for $r$ gives this root expression.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** geometric-mean, insertion
- **Source:** Geometric Mean (G.M.) and Insertion of $n$ G.M.s

**Front:** What is the formula for the $k$-th inserted geometric mean $G_k$ between positive numbers $a$ and $b$ ($1 \le k \le n$)?
**Hint:** Use the first term $a$ and common ratio power $r^k$.
**Solution:** **Answer:** $G_k = a\left(\frac{b}{a}\right)^{\frac{k}{n + 1}}$. Substituting the common ratio $r = (b/a)^{\frac{1}{n+1}}$ into $a r^k$ yields this formula.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** am-gm-hm, properties
- **Source:** Relationship Between AM, GM, and HM (Two Positive Numbers)

**Front:** What fundamental algebraic relationship connects the Arithmetic Mean ($A$), Geometric Mean ($G$), and Harmonic Mean ($H$) of two positive numbers $a$ and $b$?
**Hint:** Multiply the expressions for $A = \frac{a+b}{2}$ and $H = \frac{2ab}{a+b}$.
**Solution:** **Answer:** $G^2 = AH$. Multiplying $A$ and $H$ algebraically cancels $(a+b)$ and leaves $ab$, which equals $G^2$, proving $A, G, H$ form a G.P.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** arithmetic-mean, sum-property
- **Source:** Arithmetic Mean (A.M.) and Insertion of $n$ A.M.s

**Front:** How do you prove that the sum of $n$ arithmetic means inserted between $a$ and $b$ equals $nA$?
**Hint:** Treat the inserted means as an A.P. and use the standard sum formula $\frac{n}{2}(\text{first} + \text{last})$.
**Solution:** **Answer:** 
1. The inserted means $A_1, \dots, A_n$ form an A.P. with first term $A_1 = a + d$ and last term $A_n = b - d$.
2. Their sum is $\frac{n}{2}(A_1 + A_n) = \frac{n}{2}((a+d) + (b-d)) = \frac{n}{2}(a+b)$.
3. Since $A = \frac{a+b}{2}$, the sum simplifies to $nA$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** geometric-mean, product-property
- **Source:** Geometric Mean (G.M.) and Insertion of $n$ G.M.s

**Front:** How do you derive the product formula $\prod_{r=1}^n G_r = G^n$ for $n$ geometric means inserted between positive numbers $a$ and $b$?
**Hint:** Write each $G_k$ as $a r^k$, multiply them, and sum the exponents of $r$.
**Solution:** **Answer:**
1. The product is $\prod_{k=1}^n (ar^k) = a^n r^{1 + 2 + \dots + n} = a^n r^{\frac{n(n+1)}{2}}$.
2. Substitute $r^{n+1} = \frac{b}{a}$, giving $a^n \left(\frac{b}{a}\right)^{\frac{n}{2}}$.
3. Simplify to $(ab)^{\frac{n}{2}} = (\sqrt{ab})^n = G^n$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** arithmetic-mean, problem-solving
- **Source:** Example 1: Inserting A.M.s and Verifying Their Sum

**Front:** If $4$ arithmetic means are inserted between $3$ and $23$, what is the common difference $d$ and what is the sum of these $4$ means?
**Hint:** Use $d = \frac{b-a}{n+1}$ and the sum property $nA$.
**Solution:** **Answer:** 
1. Here $a = 3, b = 23, n = 4$. The common difference is $d = \frac{23 - 3}{4 + 1} = 4$.
2. The single A.M. is $A = \frac{3 + 23}{2} = 13$.
3. The sum of the 4 means is $nA = 4 \times 13 = 52$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** am-gm, quadratic-equations
- **Source:** Example 4: Reconstructing Two Numbers from Their A.M. and G.M.

**Front:** If the arithmetic mean of two numbers is $15$ and their geometric mean is $9$, how do you find the numbers?
**Hint:** Set up equations for $a+b$ and $ab$, then form a quadratic equation $t^2 - (a+b)t + ab = 0$.
**Solution:** **Answer:**
1. $A = \frac{a+b}{2} = 15 \implies a+b = 30$, and $G = \sqrt{ab} = 9 \implies ab = 81$.
2. Form the quadratic equation $t^2 - 30t + 81 = 0$.
3. Factorize as $(t-3)(t-27) = 0$, giving the numbers $3$ and $27$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** am-gm, inequalities, min-max
- **Source:** Example 7: Minimum Value Using Two-Term $AM \ge GM$

**Front:** What is the minimum value of $4x + \frac{9}{x}$ for $x > 0$, and at what value of $x$ does it occur?
**Hint:** Apply $AM \ge GM$ to the two positive terms $4x$ and $\frac{9}{x}$.
**Solution:** **Answer:**
1. Since $x > 0$, both terms are positive. By $AM \ge GM$: $\frac{4x + 9/x}{2} \ge \sqrt{4x \cdot \frac{9}{x}} = 6$.
2. Thus $4x + \frac{9}{x} \ge 12$.
3. Equality occurs when $4x = \frac{9}{x} \implies x^2 = \frac{9}{4} \implies x = \frac{3}{2}$. Minimum value is $12$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** am-gm, cubic-equations, jee-advanced
- **Source:** Example 8: Cubic Equation with Three Real Roots

**Front:** For the cubic equation $2x^3 + ax^2 + bx + 4 = 0$ with $a, b > 0$ having 3 real roots, how does $AM \ge GM$ prove $a + b \ge 6(2^{1/3} + 4^{1/3})$?
**Hint:** Let roots be negative, define positive numbers $\alpha_i = -\alpha_i$, use Vieta's relations, and apply $AM \ge GM$ to roots and pairwise products.
**Solution:** **Answer:**
1. Roots are negative; let $\alpha_1, \alpha_2, \alpha_3 > 0$. Vieta gives $\sum \alpha_i = a/2$, $\sum \alpha_i\alpha_j = b/2$, and $\prod \alpha_i = 2$.
2. Applying $AM \ge GM$ to $\alpha_1, \alpha_2, \alpha_3$ yields $\frac{a/2}{3} \ge 2^{1/3} \implies a \ge 6 \cdot 2^{1/3}$.
3. Applying $AM \ge GM$ to pairwise products gives $b \ge 6 \cdot 4^{1/3}$, and adding them yields the result.

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** am-gm-hm, inequality-hierarchy
- **Source:** Relationship Between AM, GM, and HM (Two Positive Numbers)

**Front:** What is the standard hierarchy of the Pythagorean means ($A, G, H$) for positive real numbers, and when does equality hold?
**Hint:** Recall the order from largest to smallest and the condition for identical numbers.
**Solution:** **Answer:**
1. $A \ge G \ge H$ for any positive real numbers.
2. Equality $A = G = H$ holds if and only if all the numbers are equal ($a_1 = a_2 = \dots = a_n$).

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** progressions, means
- **Source:** Introduction & Harmonic Mean

**Front:** How do Arithmetic, Geometric, and Harmonic Means relate to their respective progressions (A.P., G.P., H.P.)?
**Hint:** Think about how the middle term behaves in each progression type.
**Solution:** **Answer:**
1. In an A.P., the middle term is the Arithmetic Mean ($2b = a+c$).
2. In a G.P., the middle term is the Geometric Mean ($b^2 = ac$).
3. In an H.P., the middle term is the Harmonic Mean ($\frac{2}{b} = \frac{1}{a} + \frac{1}{c}$).

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, insertion
- **Source:** Common Mistakes and JEE Traps (Trap 1)

**Front:** What is the common error when computing the common difference $d$ for inserting $n$ arithmetic means between $a$ and $b$?
**Hint:** Check how many intervals or total terms exist between $a$ and $b$.
**Solution:** **Answer:**
1. **Wrong:** Using $d = \frac{b - a}{n}$.
2. **Right:** With $a$ and $b$ included, there are $n+2$ terms, creating $n+1$ equal intervals. Thus $d = \frac{b - a}{n + 1}$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, am-gm
- **Source:** Common Mistakes and JEE Traps (Trap 2)

**Front:** Why is applying $AM \ge GM$ directly to expressions like $x + \frac{1}{x} \ge 2$ dangerous if $x$ is allowed to be negative?
**Hint:** Remember the strict positivity prerequisite for $AM \ge GM$.
**Solution:** **Answer:**
1. **Wrong:** Assuming $x + \frac{1}{x} \ge 2$ for all non-zero real $x$.
2. **Right:** $AM \ge GM$ requires strictly positive numbers ($a_i > 0$). For $x = -1$, $x + \frac{1}{x} = -2$, failing the inequality because the terms are negative.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** geometric-proof, semicircle, am-gm
- **Source:** Relationship Between AM, GM, and HM (Two Positive Numbers)
- **Asset:** assets/am-gm-semicircle.webp

**Front:** In the geometric proof of the AM-GM inequality using a semicircle of diameter $a + b$, what do the radius and the perpendicular chord segment represent?
**Hint:** Think of the diameter divided into segments of lengths $a$ and $b$.
**Solution:** **Answer:**
1. The radius of the semicircle represents the Arithmetic Mean $\frac{a+b}{2}$.
2. The perpendicular altitude dropped from the chord junction to the semicircle circumference represents the Geometric Mean $\sqrt{ab}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** geometric-mean, product-property, practice
- **Source:** Quiz Question (adapted from mns-2)

**Front:** If $4$ geometric means are inserted between $3$ and $96$, what is the product of these four inserted means?
**Hint:** Use the product formula for $n$ inserted G.M.s: $G^n = (ab)^{n/2}$.
**Solution:** **Answer:**
1. Here $n = 4$, $a = 3$, and $b = 96$.
2. The product of $n$ inserted G.M.s is given by $(ab)^{n/2} = (3 \times 96)^{4/2} = 288^2$.
3. Thus the product equals $288^2$.
