---
deckId: "jee-mathematics-binomial-theorem-products-of-binomial-coefficients-deck-01"
lessonId: "jee-mathematics-binomial-theorem-products-of-binomial-coefficients"
title: "Products of Binomial Coefficients Deck 1"
subject: "Mathematics"
chapter: "Binomial Theorem"
description: "Core coefficient comparison methods, Vandermonde's identity, and constant sum product sums."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [binomial-coefficients, polynomial-multiplication, core-concept]
- **Source:** lesson-intro

**Front:** What is the fundamental algebraic mechanism used in JEE Mathematics to evaluate sums involving products of two binomial coefficients?

**Hint:** Think about what happens when you multiply two polynomial expansions together and collect like powers.

**Solution:**
**Answer:** Polynomial multiplication and coefficient comparison.
1. Multiply two binomial expansions (such as $(1+x)^m$ and $(1+x)^n$) so every pair of coefficients is multiplied automatically.
2. Express the product in a simplified combined form (such as $(1+x)^{m+n}$).
3. Equate the coefficient of the required power of $x$ from both sides to evaluate the coefficient product sum.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vandermondes-identity, constant-sum, formula]
- **Source:** case-i-vandermonde

**Front:** State Vandermonde's Identity for the sum of products of binomial coefficients with a constant suffix sum $r$.

**Hint:** It relates $\sum_{k=0}^{r} {m}C_{r-k} \cdot {n}C_k$ to a single binomial coefficient involving $m$ and $n$.

**Solution:**
**Answer:** $\sum_{k=0}^{r} {m}C_{r-k} \cdot {n}C_k = {}^{m+n}C_r$
1. Derived by comparing the coefficient of $x^r$ in the polynomial identity $(1+x)^m (1+x)^n = (1+x)^{m+n}$.
2. Valid for positive integers $m, n$ and $0 \le r \le m + n$.
3. Each term multiplies a coefficient from $(1+x)^m$ with one from $(1+x)^n$ such that lower indices add up to $r$.

---

## Card 3
- **Type:** application
- **Difficulty:** easy
- **Tags:** [combinatorial-intuition, vandermondes-identity, application]
- **Source:** case-i-vandermonde

**Front:** Give the combinatorial interpretation of Vandermonde's Identity $\sum_{k=0}^{r} {m}C_{r-k} \cdot {n}C_k = {}^{m+n}C_r$.

**Hint:** Consider selecting a committee or a set of items from two disjoint groups of sizes $m$ (apples) and $n$ (mangoes).

**Solution:**
**Answer:** Selecting $r$ items from a combined set of $m + n$ items in two different ways.
1. RHS (${}^{m+n}C_r$): Choose $r$ items directly from the entire pool of $m+n$ items in one go.
2. LHS ($\sum {m}C_{r-k} \cdot {n}C_k$): Split the $r$ choices into $r-k$ items from the first group of size $m$ and $k$ items from the second group of size $n$, summing over all possible values of $k$.
3. Both methods count the exact same selection process, hence they are equal.

---

## Card 4
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [suffix-patterns, constant-sum, constant-difference]
- **Source:** core-method-table

**Front:** How do you structurally distinguish between Case (i) (Constant Sum of Suffixes) and Case (ii) (Constant Difference of Suffixes) when evaluating coefficient products?

**Hint:** Look at how the lower indices behave across terms and which polynomial product identity is chosen.

**Solution:**
**Answer:** By the arithmetic relationship between the two lower indices in each product term.
1. Constant Sum: Lower indices add to a fixed value (e.g., $r + (n-r) = n$); evaluated using $(1+x)^m (1+x)^n = (1+x)^{m+n}$.
2. Constant Difference: Lower indices have a constant difference (e.g., $(r+k) - r = k$); evaluated by reversing one factor to $(x+1)^n$ to get $(1+x)^n (x+1)^n = (1+x)^{2n}$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [complementary-suffixes, identity, derivation]
- **Source:** example-1

**Front:** Outline the derivation steps to prove that ${}^nC_0 \cdot {}^nC_n + {}^nC_1 \cdot {}^nC_{n-1} + \dots + {}^nC_n \cdot {}^nC_0 = {}^{2n}C_n$.

**Hint:** Identify the constant sum of suffixes and multiply $(1+x)^n$ by itself.

**Solution:**
**Answer:** Compare the coefficient of $x^n$ in $(1+x)^n \cdot (1+x)^n = (1+x)^{2n}$.
1. Expand both factors as $\sum {}^nC_r x^r$.
2. The term yielding $x^n$ on the LHS pairs $x^r$ from the first factor with $x^{n-r}$ from the second, producing $\sum_{r=0}^n {}^nC_r \cdot {}^nC_{n-r}$.
3. The coefficient of $x^n$ in the RHS $(1+x)^{2n}$ is directly ${}^{2n}C_n$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [complementary-sum, shifted-sum, formula]
- **Source:** example-2

**Front:** What is the closed-form sum for ${}^nC_0 \cdot {}^nC_{n-1} + {}^nC_1 \cdot {}^nC_{n-2} + \dots + {}^nC_{n-1} \cdot {}^nC_0$?

**Hint:** Check the constant sum of suffixes in each term and compare coefficients in $(1+x)^{2n}$.

**Solution:**
**Answer:** ${}^{2n}C_{n-1}$
1. The lower indices in every term sum to $n - 1$ (e.g., $0 + (n-1)$, $1 + (n-2)$, etc.).
2. By comparing the coefficient of $x^{n-1}$ in $(1+x)^n (1+x)^n = (1+x)^{2n}$, we obtain ${}^{2n}C_{n-1}$.
3. Valid for all integers $n \ge 1$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [different-upper-indices, vandermondes-identity, application]
- **Source:** example-4

**Front:** Evaluate $\binom{20}{10}\binom{15}{0} + \binom{20}{9}\binom{15}{1} + \dots + \binom{20}{0}\binom{15}{10}$ using polynomial expansions.

**Hint:** Multiply $(1+x)^{20}$ and $(1+x)^{15}$ and identify the power of $x$ whose coefficient matches this sum.

**Solution:**
**Answer:** ${}^{35}C_{25}$ (or ${}^{35}C_{10}$).
1. Consider the product $(1+x)^{20} \cdot (1+x)^{15} = (1+x)^{35}$.
2. The sum corresponds to the coefficient of $x^{10}$ on the LHS, which equals ${}^{35}C_{10}$ on the RHS.
3. Using symmetry ${}^{35}C_{10} = {}^{35}C_{35-10} = {}^{35}C_{25}$.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reversal-trick, constant-difference, definition]
- **Source:** case-ii-difference

**Front:** Why must you write the second polynomial factor as $(x + 1)^n$ (descending powers) instead of $(1 + x)^n$ when evaluating sums with a **constant difference** of suffixes?

**Hint:** Think about what happens to the exponents of $x$ when multiplying two ascending power series versus an ascending and a descending series.

**Solution:**
**Answer:** To ensure the sum of the exponents of $x$ remains constant across terms.
1. In an ascending series, term powers are $x^r$ and $x^s$. If $s - r = k$ (constant difference), $r + s$ varies.
2. By writing the second factor as $(x+1)^n = \sum {}^nC_s x^{n-s}$, pairing $x^r$ with $x^{n-(r+k)}$ yields exponent $r + (n - r - k) = n - k$.
3. Thus, all terms collapse to the exact same power $x^{n-k}$.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sum-of-squares, binomial-coefficients, formula]
- **Source:** example-5

**Front:** State the exact closed-form formula for the sum of squares of binomial coefficients $\sum_{r=0}^{n} ({}^nC_r)^2$.

**Hint:** This is a special case of constant difference where $k = 0$.

**Solution:**
**Answer:** ${}^{2n}C_n = \frac{(2n)!}{(n!)^2}$
1. Derived by comparing the coefficient of $x^n$ in $(1+x)^n \cdot (x+1)^n = (1+x)^{2n}$.
2. Represents the sum of squared entries in any row of Pascal's triangle.
3. Factorial form is $\frac{(2n)!}{n! \, n!}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [sum-of-squares, derivation, coefficient-comparison]
- **Source:** example-5

**Front:** Outline the coefficient comparison steps to prove that $({}^nC_0)^2 + ({}^nC_1)^2 + \dots + ({}^nC_n)^2 = {}^{2n}C_n$.

**Hint:** Use $(1+x)^n$ in ascending powers and $(x+1)^n$ in descending powers.

**Solution:**
**Answer:** Multiply $(1+x)^n$ and $(x+1)^n$ and equate the coefficient of $x^n$.
1. LHS product: $\left({}^nC_0 + {}^nC_1 x + \dots + {}^nC_n x^n\right) \left({}^nC_0 x^n + {}^nC_1 x^{n-1} + \dots + {}^nC_n\right)$.
2. Multiplying ${}^nC_r x^r$ by ${}^nC_r x^{n-r}$ gives $({}^nC_r)^2 x^n$ for each $r$.
3. RHS is $(1+x)^{2n}$, where the coefficient of $x^n$ is ${}^{2n}C_n$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [consecutive-product, binomial-coefficients, formula]
- **Source:** example-6

**Front:** What is the evaluated sum of products of consecutive binomial coefficients: $\sum_{r=0}^{n-1} {}^nC_r \cdot {}^nC_{r+1}$?

**Hint:** The suffix difference is $k = 1$. Compare coefficients in $(1+x)^n (x+1)^{2n}$.

**Solution:**
**Answer:** ${}^{2n}C_{n-1} = {}^{2n}C_{n+1} = \frac{(2n)!}{(n-1)!(n+1)!}$
1. Derived by comparing the coefficient of $x^{n-1}$ in $(1+x)^n (x+1)^n = (1+x)^{2n}$.
2. Here $r+1 - r = 1$, so $k=1$, yielding ${}^{2n}C_{n-1}$.
3. Valid for all integers $n \ge 1$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [suffix-difference-2, application, coefficient-comparison]
- **Source:** example-7

**Front:** Set up the polynomial product and target coefficient to evaluate $\sum_{r=0}^{n-2} {}^nC_r \cdot {}^nC_{r+2}$ for $n \ge 2$.

**Hint:** Determine the constant difference $k$ and the corresponding power of $x$ in $(1+x)^{2n}$.

**Solution:**
**Answer:** Compare the coefficient of $x^{n-2}$ in $(1+x)^n \cdot (x+1)^n = (1+x)^{2n}$.
1. The difference of lower indices is $(r+2) - r = 2$, so $k = 2$.
2. Pairing $x^r$ from the first factor with $x^{n-(r+2)}$ from the second gives $x^{n-2}$.
3. Equating coefficients yields ${}^{2n}C_{n-2}$.

---

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [general-difference, formula, binomial-coefficients]
- **Source:** example-8

**Front:** Write the general formula for the sum of products of binomial coefficients with any constant suffix difference $k$: $\sum_{r=0}^{n-k} {}^nC_r \cdot {}^nC_{k+r}$.

**Hint:** Express the result as a single binomial coefficient and in factorial form.

**Solution:**
**Answer:** ${}^{2n}C_{n-k} = {}^{2n}C_{n+k} = \frac{(2n)!}{(n-k)!(n+k)!}$
1. Valid for $0 \le k \le n$.
2. Obtained by comparing the coefficient of $x^{n-k}$ in $(1+x)^n (x+1)^n = (1+x)^{2n}$.
3. Encompasses sum of squares ($k=0$) and consecutive products ($k=1$) as special cases.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, traversal-trap, sign-error]
- **Source:** common-mistakes

**Front:** Why is it a critical mistake to evaluate $\sum_{r=0}^{n-1} {}^nC_r \cdot {}^nC_{r+1}$ using the product $(1+x)^n \cdot (1+x)^n$?

**Hint:** What happens to the exponents of $x$ when both factors are in ascending powers?

**Solution:**
**Answer:** The exponents of $x$ do not remain constant across terms.
1. Multiplying $(1+x)^n$ and $(1+x)^n$ pairs $x^r$ with $x^{r+1}$, giving powers $x^{2r+1}$ which vary with $r$.
2. To keep the exponent constant ($x^{n-1}$), the second factor must be written in descending powers as $(x+1)^n$.
3. Failing to reverse the second factor results in invalid coefficient comparisons.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [symmetry-property, trap, binomial-identities]
- **Source:** common-mistakes

**Front:** A student calculates a coefficient sum as ${}^{35}C_{10}$, but the JEE question options only feature ${}^{35}C_{25}$. Why are both answers identical?

**Hint:** Recall the fundamental symmetry property of binomial coefficients ${}^nC_r = {}^nC_{n-r}$.

**Solution:**
**Answer:** Because ${}^{35}C_{10} = {}^{35}C_{35-10} = {}^{35}C_{25}$.
1. The symmetry property states that choosing $r$ items is equivalent to leaving behind $n-r$ items.
2. In JEE objective questions, answers involving large lower indices are frequently converted using ${}^nC_r = {}^nC_{n-r}$.
3. Always check both forms before concluding an answer is missing.

---

## Card 16
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [pascals-triangle, symmetry, diagram-reference]
- **Source:** introduction
- **Asset:** assets/pascals-triangle-coefficients-svg.webp

**Front:** What geometric property of Pascal's triangle (as shown in the lesson diagram) directly justifies the relation ${}^nC_r = {}^nC_{n-r}$ used in coefficient product simplifications?

**Hint:** Look at the symmetry of numbers across any row of Pascal's triangle from the outer edges inward.

**Solution:**
**Answer:** Perfect horizontal line symmetry about the midpoint of each row.
1. The numbers in any row of Pascal's triangle read the same forwards and backwards.
2. The $r$-th element from the left equals the $r$-th element from the right.
3. This visual symmetry underpins the algebraic conversion ${}^nC_r = {}^nC_{n-r}$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [self-test, sum-of-squares, mcq]
- **Source:** quick-check-q1

**Front:** Self-Test: What is the exact value of $\sum_{r=0}^{12} ({}^{12}C_r)^2$?

**Hint:** Apply the sum of squares formula $\sum ({}^nC_r)^2 = {}^{2n}C_n$ with $n = 12$.

**Solution:**
**Answer:** ${}^{24}C_{12} = \frac{24!}{(12!)^2}$
1. Substitute $n = 12$ into the sum of squares identity $\sum_{r=0}^{n} ({}^nC_r)^2 = {}^{2n}C_n$.
2. The resulting single binomial coefficient is ${}^{24}C_{12}$.
3. In factorial form, this evaluates to $\frac{24!}{12! \, 12!}$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [self-test, vandermondes-identity, mcq]
- **Source:** quick-check-q2

**Front:** Self-Test: Evaluate the coefficient product sum $\sum_{k=0}^{7} {}^{10}C_{7-k} \cdot {}^8C_k$.

**Hint:** Check the upper indices $m = 10, n = 8$ and the constant suffix sum $r = 7$.

**Solution:**
**Answer:** ${}^{18}C_7$ (or ${}^{18}C_{11}$)
1. Apply Vandermonde's Identity: $\sum_{k=0}^{r} {m}C_{r-k} \cdot {n}C_k = {}^{m+n}C_r$.
2. Here $m = 10$, $n = 8$, and $r = 7$, yielding ${}^{10+8}C_7 = {}^{18}C_7$.
3. By symmetry, this is also equal to ${}^{18}C_{11}$.

---

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [summary-table, reference, formula]
- **Source:** quick-formula-summary

**Front:** Summarize the standard results for constant sum vs. constant difference coefficient product sums in one comparative rule.

**Hint:** Contrast $(1+x)^m (1+x)^n$ versus $(1+x)^n (x+1)^n$.

**Solution:**
**Answer:** Constant sum uses matching ascending powers; constant difference uses ascending and descending powers.
1. Constant sum $\sum {m}C_{r-k} {n}C_k = {}^{m+n}C_r$ via $(1+x)^m (1+x)^n$.
2. Constant difference $\sum {n}C_r {n}C_{k+r} = {}^{2n}C_{n-k}$ via $(1+x)^n (x+1)^n$.
3. Both rely on polynomial multiplication and coefficient extraction.

---

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [summary, review, key-takeaway]
- **Source:** conclusion

**Front:** What is the single most important habit when tackling any binomial coefficient product sum in JEE problems?

**Hint:** Before expanding or differentiating, always inspect the lower indices of the given product.

**Solution:**
**Answer:** Inspect the suffix pattern (constant sum vs. constant difference vs. weighted index).
1. If lower indices sum to a constant, use $(1+x)^m (1+x)^n$.
2. If lower indices have a constant difference, use $(1+x)^n (x+1)^n$.
3. If multiplied by an index $k$, use polynomial differentiation before multiplying.
