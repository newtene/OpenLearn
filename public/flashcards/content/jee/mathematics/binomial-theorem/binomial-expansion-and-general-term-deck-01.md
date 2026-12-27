---
deckId: "jee-mathematics-binomial-theorem-binomial-expansion-and-general-term-deck-01"
lessonId: "jee-mathematics-binomial-theorem-binomial-expansion-and-general-term"
title: "Binomial Expansion and General Term Deck 1"
subject: "Mathematics"
chapter: "Binomial Theorem"
description: "Core definitions, expansion formulas, general term properties, and fundamental computations for binomial theorem."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [binomial-theorem, definitions]
- **Source:** lesson-notes

**Front:** What defines a binomial expression in algebra, and how does it differ from a trinomial or multinomial?
**Hint:** Count the exact number of unlike terms present in the unexpanded algebraic expression.
**Solution:**
**Answer:** A binomial expression consists of exactly two dissimilar terms (e.g., $x + y$ or $3x - 2y$). A trinomial contains three unlike terms, and any expression with more than two unlike terms is broadly classified as a multinomial.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [binomial-theorem, definitions]
- **Source:** lesson-notes

**Front:** What is the Binomial Theorem for a positive integral index $n \in \mathbb{N}$, and what does it expand?
**Hint:** It expresses a positive integer power of a two-term algebraic sum as a finite series of combinatorial coefficients and powers.
**Solution:**
**Answer:** The Binomial Theorem for $n \in \mathbb{N}$ expands any positive integer power of a binomial expression $(x + y)^n$ into a finite series of terms involving binomial coefficients ${}^nC_r x^{n-r}y^r$.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pascal-triangle, definitions]
- **Source:** lesson-notes

**Front:** How are the rows of Pascal's Triangle constructed, and what do its entries represent?
**Hint:** Each row starts and ends with $1$, and interior entries are formed by adding numbers directly above.
**Solution:**
**Answer:** Pascal's Triangle begins with row $n=0$ as $1$. Each subsequent row starts and ends with $1$, and every interior entry is the sum of the two numbers immediately above it in the preceding row. The entries represent the combinatorial binomial coefficients ${}^nC_r$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [binomial-theorem, formula]
- **Source:** lesson-notes

**Front:** State the exact sigma-notation formula for the general expansion of $(x + y)^n$ where $n \in \mathbb{N}$.
**Hint:** Use the summation index $r$ running from $0$ to $n$ with coefficients ${}^nC_r$.
**Solution:**
**Answer:** The general expansion formula is given by:
$$(x + y)^n = \sum_{r=0}^n {}^nC_r x^{n-r} y^r$$

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [general-term, formula]
- **Source:** lesson-notes

**Front:** Write down the formula for the $(r + 1)$-th term ($T_{r+1}$) in the expansion of $(\text{I} + \text{II})^n$.
**Hint:** The index $r$ corresponds to the power of the second term.
**Solution:**
**Answer:** The general term $T_{r+1}$ is given by:
$$T_{r+1} = {}^nC_r (\text{I})^{n-r} (\text{II})^r$$
where $0 \le r \le n$ and $r$ is an integer.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [properties, formula]
- **Source:** lesson-notes

**Front:** How many dissimilar terms are there in the expansion of $(x + y)^n$ when $n \in \mathbb{N}$, and why?
**Hint:** Count the number of possible values for the summation index $r$ from $0$ to $n$.
**Solution:**
**Answer:** There are $n + 1$ terms in the expansion because the summation index $r$ takes all integer values from $0$ to $n$ inclusive, giving $0, 1, 2, \dots, n$ terms.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [properties, formula]
- **Source:** lesson-notes

**Front:** What is the sum of the exponents of the first and second terms in every expansion term of $(x + y)^n$?
**Hint:** Look at $x^{n-r} y^r$ and add their powers together.
**Solution:**
**Answer:** In every term of the expansion of $(x + y)^n$, the sum of the powers of the variables $x$ and $y$ is always constant and equal to the index $n$ (i.e., $(n-r) + r = n$).

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, proof]
- **Source:** lesson-notes

**Front:** Briefly outline the combinatorial logic behind why the coefficient of $x^{n-r}y^r$ in $(x + y)^n$ is ${}^nC_r$.
**Hint:** Think of expanding $(x+y)(x+y)\cdots(x+y)$ as choosing $y$ from $r$ brackets out of $n$.
**Solution:**
**Answer:** 
1. Expanding $(x+y)^n$ involves multiplying $n$ identical linear factors.
2. Each term is formed by choosing either $x$ or $y$ from each factor.
3. To get $y^r$, we must choose $y$ from exactly $r$ out of the $n$ brackets, which can be done in ${}^nC_r$ ways, with $x$ chosen from the remaining $n-r$ brackets.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, properties]
- **Source:** lesson-notes

**Front:** Prove the symmetry property of binomial coefficients ${}^nC_r = {}^nC_{n-r}$ using the factorial formula.
**Hint:** Substitute $r$ into the definition ${}^nC_r = \frac{n!}{r!(n-r)!}$.
**Solution:**
**Answer:**
1. By definition, ${}^nC_r = \frac{n!}{r!(n-r)!}$.
2. Replace $r$ with $n-r$: ${}^nC_{n-r} = \frac{n!}{(n-r)!(n - (n-r))!} = \frac{n!}{(n-r)! r!}$.
3. Since multiplication is commutative in the denominator, $r!(n-r)! = (n-r)!r!$, proving ${}^nC_r = {}^nC_{n-r}$.

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [expansion, application]
- **Source:** lesson-notes

**Front:** Find the total number of terms in the expansion of $(3x - 2y)^{12}$.
**Hint:** Use the property relating the number of terms to the positive integral index $n$.
**Solution:**
**Answer:**
1. Identify the index $n = 12$.
2. The number of terms in $(x+y)^n$ is $n + 1$.
3. Thus, the total number of terms is $12 + 1 = 13$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [expansion, application]
- **Source:** lesson-notes

**Front:** Expand $(x - 3)^5$ completely using the Binomial Theorem.
**Hint:** Set $\text{I} = x$, $\text{II} = -3$, $n = 5$, and use binomial coefficients $1, 5, 10, 10, 5, 1$.
**Solution:**
**Answer:**
1. Substitute into expansion: ${}^5C_0 x^5 + {}^5C_1 x^4(-3) + {}^5C_2 x^3(-3)^2 + {}^5C_3 x^2(-3)^3 + {}^5C_4 x(-3)^4 + {}^5C_5(-3)^5$.
2. Evaluate powers and coefficients: $1(x^5) + 5(x^4)(-3) + 10(x^3)(9) + 10(x^2)(-27) + 5(x)(81) + 1(-243)$.
3. Simplify: $x^5 - 15x^4 + 90x^3 - 270x^2 + 405x - 243$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [coefficient, application]
- **Source:** lesson-notes

**Front:** Find the coefficient of $x^4$ in the expansion of $\left(1 - \frac{3x^2}{2}\right)^4$.
**Hint:** Write down the general term $T_{r+1}$ and equate the exponent of $x$ to $4$.
**Solution:**
**Answer:**
1. General term: $T_{r+1} = {}^4C_r (1)^{4-r} \left(-\frac{3x^2}{2}\right)^r = {}^4C_r (-1)^r \left(\frac{3}{2}\right)^r x^{2r}$.
2. Set $2r = 4 \implies r = 2$.
3. Compute $T_3 = {}^4C_2 \left(-\frac{3x^2}{2}\right)^2 = 6 \cdot \frac{9}{4} x^4 = \frac{27}{2} x^4$. Coefficient is $\frac{27}{2}$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [summation, application]
- **Source:** lesson-notes

**Front:** Evaluate the sum $\sum_{r=0}^{20} {}^{20}C_r (2)^{21-r} (3)^r$.
**Hint:** Factor out $2^1$ so the remaining exponent on $2$ matches the combinatorial index $20-r$.
**Solution:**
**Answer:**
1. Rewrite $2^{21-r} = 2 \cdot 2^{20-r}$.
2. Factor out $2$: $2 \sum_{r=0}^{20} {}^{20}C_r (2)^{20-r} (3)^r$.
3. Recognize the binomial sum as $(2 + 3)^{20} = 5^{20}$.
4. Final value is $2 \cdot 5^{20}$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, binomial-coefficients]
- **Source:** lesson-notes

**Front:** Compare how the powers of the first variable $x$ and second variable $y$ change as you move from left to right in $(x + y)^n$.
**Hint:** Observe the general term $x^{n-r}y^r$ as $r$ increases from $0$ to $n$.
**Solution:**
**Answer:**
1. Moving from left to right, the power of the first variable ($x$) strictly decreases from $n$ down to $0$.
2. Simultaneously, the power of the second variable ($y$) strictly increases from $0$ up to $n$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, coefficients]
- **Source:** lesson-notes

**Front:** Explain the relationship between the coefficients of terms equidistant from the beginning and the end of the expansion $(x + y)^n$.
**Hint:** Use the combinatorial symmetry property ${}^nC_r = {}^nC_{n-r}$.
**Solution:**
**Answer:**
1. The $r$-th term from the beginning has coefficient ${}^nC_{r-1}$.
2. The $r$-th term from the end has coefficient ${}^nC_{n-(r-1)}$.
3. Since ${}^nC_k = {}^nC_{n-k}$, coefficients of terms equidistant from both ends are exactly equal.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, trap]
- **Source:** lesson-notes

**Front:** Why is it a mistake to use $r$ directly in ${}^nC_r$ when looking for the $r$-th term of an expansion?
**Hint:** Remember that the first term $T_1$ corresponds to $r = 0$.
**Solution:**
**Answer:**
1. The formula for the general term gives the $(r + 1)$-th term ($T_{r+1}$), not $T_r$.
2. For example, the 6th term ($T_6$) requires setting $r = 5$, because $T_6 = T_{5+1} = {}^nC_5 (\text{I})^{n-5}(\text{II})^5$. Using $r=6$ yields the 7th term.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, trap]
- **Source:** lesson-notes

**Front:** A student claims that $(1 - 3x + 3x^2 - x^3)^{20}$ has 4 terms raised to power 20, so it has 81 terms. Why is this incorrect?
**Hint:** Look for an algebraic identity that simplifies the 4-term polynomial inside the bracket first.
**Solution:**
**Answer:**
1. The polynomial $1 - 3x + 3x^2 - x^3$ expands to $(1 - x)^3$.
2. Thus the expression is $\left((1-x)^3\right)^{20} = (1 - x)^{60}$.
3. This is a binomial raised to 60, so it has $60 + 1 = 61$ terms, not 81.

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [pascal-triangle, diagram]
- **Source:** lesson-notes

**Front:** What pattern do the exterior and interior numbers follow in Pascal's Triangle?
**Hint:** Check the edges versus the inner entries of any row $n$.
**Solution:**
**Answer:**
1. Every row in Pascal's Triangle always begins and ends with the number $1$ (representing ${}^nC_0 = 1$ and ${}^nC_n = 1$).
2. Every interior number is formed by taking the sum of the two adjacent numbers directly above it in the preceding row.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visualization, diagram]
- **Asset:** assets/binomial-expansion.webp
- **Source:** lesson-notes

**Front:** Referring to the binomial expansion visualization, how do the combinatorial factors scale across successive terms from $r = 0$ to $r = n$?
**Hint:** Inspect the growth and symmetry of ${}^nC_0, {}^nC_1, \dots, {}^nC_n$.
**Solution:**
**Answer:**
1. The combinatorial coefficients ${}^nC_r$ start at $1$, increase monotonically to a peak at the middle term(s), and then decrease symmetrically back to $1$.
2. Asset reference: `assets/binomial-expansion.webp`.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [jee-level, quiz-anchor]
- **Source:** lesson-notes

**Front:** If the 6th, 7th, and 8th terms of $(x + y)^n$ are $112$, $7$, and $\frac{1}{4}$ respectively, what is the value of $n$?
**Hint:** Form ratios $T_6 / T_7$ and $T_7 / T_8$, then divide them to eliminate $x$ and $y$.
**Solution:**
**Answer:**
1. Using consecutive term ratios: $\frac{{}^nC_5}{{}^nC_6}\frac{x}{y} = 16$ and $\frac{{}^nC_6}{{}^nC_7}\frac{x}{y} = 28$.
2. Dividing the two ratios yields $\frac{{}^nC_5 \cdot {}^nC_7}{({}^nC_6)^2} = \frac{16}{28} = \frac{4}{7}$.
3. Simplifying gives $\frac{6(n-6)}{7(n-5)} = \frac{4}{7} \implies n = 8$.
