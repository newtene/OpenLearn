---
deckId: "jee-mathematics-sequences-and-series-harmonic-progression-deck-01"
lessonId: "jee-mathematics-sequences-and-series-harmonic-progression"
title: "Harmonic Progression: Definitions, General Term and Three-Term Conditions"
subject: "Mathematics"
chapter: "Sequences and Series"
description: "Core flashcards covering the definition of Harmonic Progression, relation to Arithmetic Progression, n-th term formulas, and three-term mean and ratio conditions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["harmonic-progression", "definition", "reciprocals"]
- **Source:** "Definition and General Form of a Harmonic Progression"

**Front:**
What is the fundamental defining condition that makes a sequence of non-zero numbers $a_1, a_2, a_3, \dots, a_n$ a Harmonic Progression (H.P.)?

**Hint:**
Think about the operation you perform on the terms of an H.P. to transform them into a familiar sequence (A.P. or G.P.).

**Solution:**
**Answer:** The sequence of their reciprocals $\frac{1}{a_1}, \frac{1}{a_2}, \frac{1}{a_3}, \dots, \frac{1}{a_n}$ must form an Arithmetic Progression (A.P.).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["harmonic-progression", "restrictions", "domain"]
- **Source:** "Two Crucial Restrictions of an H.P."

**Front:**
Why is $0$ strictly forbidden as a term in any Harmonic Progression?

**Hint:**
Consider what happens when you take the reciprocal of zero while converting the H.P. to its corresponding A.P.

**Solution:**
**Answer:** If any term $a_k = 0$, its reciprocal $\frac{1}{a_k} = \frac{1}{0}$ becomes undefined, making it impossible to form the corresponding Arithmetic Progression of reciprocals.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "sum-formula", "trap"]
- **Source:** "Two Crucial Restrictions of an H.P."

**Front:**
Is there a general closed-form algebraic formula for the sum of $n$ terms ($S_n$) of an arbitrary Harmonic Progression? Explain.

**Hint:**
Compare H.P. with A.P. and G.P. regarding summation formulas.

**Solution:**
**Answer:** No, there is no general closed-form formula for the sum of $n$ terms of an H.P. Unlike A.P. and G.P., the sum of reciprocals does not simplify into a neat algebraic product or linear sum.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** ["harmonic-progression", "nth-term", "formula"]
- **Source:** "Deriving the General Form and $n$-th Term"

**Front:**
If the reciprocal A.P. has first term $a$ and common difference $d$, what is the formula for the $n$-th term ($T_n$) of the H.P.?

**Hint:**
Write down the $n$-th term of the A.P. first, then take its reciprocal.

**Solution:**
**Answer:** 
$$T_n = \frac{1}{a + (n - 1)d}$$
where $a$ and $d$ are the parameters of the reciprocal A.P.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "three-term-condition", "mean"]
- **Source:** "Form 1: Expressing the Middle Term $b$"

**Front:**
State the three-term condition for three non-zero numbers $a, b, c$ to be in Harmonic Progression, expressing $b$ in terms of $a$ and $c$.

**Hint:**
Set the common difference of the reciprocal A.P. equal ($\frac{1}{b} - \frac{1}{a} = \frac{1}{c} - \frac{1}{b}$) and solve for $b$.

**Solution:**
**Answer:** 
$$b = \frac{2ac}{a + c}$$
provided $a + c \neq 0$ and $a, c \neq 0$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "three-term-condition", "ratio"]
- **Source:** "Form 2: Ratio Form"

**Front:**
Starting from $\frac{1}{b} - \frac{1}{a} = \frac{1}{c} - \frac{1}{b}$, derive the pure ratio form condition $\frac{a}{c} = ?$ for three numbers $a, b, c$ in H.P.

**Hint:**
Combine fractions over common denominators and use the fact that $b \neq 0$.

**Solution:**
**Answer:** 
$$\frac{a}{c} = \frac{a - b}{b - c}$$
derived by simplifying $\frac{a - b}{ab} = \frac{b - c}{bc}$ and multiplying by $b$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "derivation", "general-term"]
- **Source:** "Example 1: Finding the General Term of a Harmonic Progression"

**Front:**
Outline the 3-step strategy to find the $12$-th term of the H.P. $1, \frac{1}{4}, \frac{1}{7}, \dots$ without guessing.

**Hint:**
Invert, apply A.P. formula, and invert back.

**Solution:**
**Answer:** 
1. Convert H.P. to its reciprocal A.P. ($1, 4, 7, \dots$).
2. Identify $a = 1, d = 3$ and compute $T'_{12} = 1 + 11(3) = 34$.
3. Invert back to get $T_{12} = \frac{1}{34}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** ["harmonic-progression", "symmetric-terms", "derivation"]
- **Source:** "Example 2: Finding Three Numbers in H.P. Given Their Sum and Reciprocal Sum"

**Front:**
When solving problems involving **three numbers in H.P.** whose sum and reciprocal sum are given, why do we choose the reciprocal A.P. terms as $a - d, a, a + d$?

**Hint:**
Look at what happens when you sum the reciprocals $\frac{1}{a-d}, \frac{1}{a}, \frac{1}{a+d}$.

**Solution:**
**Answer:** We choose symmetric terms $a - d, a, a + d$ for the reciprocals because adding them together instantly cancels the common difference $d$ ($3a = \text{sum}$), allowing us to solve for $a$ immediately.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** ["harmonic-progression", "calculation", "mean"]
- **Source:** "Example 3: Finding an Unknown Term Using the Three-Term Condition"

**Front:**
If $12, x, 4$ are in Harmonic Progression, calculate the value of $x$.

**Hint:**
Use the harmonic mean formula $x = \frac{2ac}{a + c}$.

**Solution:**
**Answer:** 
$$x = \frac{2(12)(4)}{12 + 4} = \frac{96}{16} = 6$$

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "problem-solving", "nth-term"]
- **Source:** "Quick Check Question 1"

**Front:**
Find the $8$-th term of the Harmonic Progression $\frac{1}{2}, \frac{1}{5}, \frac{1}{8}, \frac{1}{11}, \dots$

**Hint:**
Reciprocate to get the A.P., find its $8$-th term, and invert.

**Solution:**
**Answer:** 
**Answer:** $\frac{1}{23}$. 
Steps: Reciprocal A.P. is $2, 5, 8, \dots$ ($a=2, d=3$). $T'_8 = 2 + 7(3) = 23$. Inverting gives $\frac{1}{23}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "calculation", "mean"]
- **Source:** "Quick Check Question 2"

**Front:**
If $\frac{1}{4}, x, \frac{1}{10}$ are in Harmonic Progression, find the value of $x$.

**Hint:**
Apply the formula $x = \frac{2ac}{a + c}$ with $a = \frac{1}{4}, c = \frac{1}{10}$.

**Solution:**
**Answer:** 
**Answer:** $\frac{1}{7}$. 
Steps: $x = \frac{2(\frac{1}{4})(\frac{1}{10})}{\frac{1}{4} + \frac{1}{10}} = \frac{\frac{1}{20}}{\frac{7}{20}} = \frac{1}{7}$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["harmonic-progression", "properties", "advanced"]
- **Source:** "Example 4: Proving Three Quantities Are in H.P."

**Front:**
If $\frac{a - x}{px} = \frac{a - y}{qy} = \frac{a - z}{rz}$ and $p, q, r$ are in A.P., how do you algebraically expose $\frac{1}{x}, \frac{1}{y}, \frac{1}{z}$?

**Hint:**
Divide each numerator term by the denominator variable $x, y, z$.

**Solution:**
**Answer:** 
**Answer:** Rewrite each fraction as $\frac{\frac{a}{x} - 1}{p} = \frac{\frac{a}{y} - 1}{q} = \frac{\frac{a}{z} - 1}{r}$. Then apply the law of proportion using $p - q = q - r$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "arithmetic-progression", "comparison"]
- **Source:** "Introduction & Definition"

**Front:**
Compare the structural relationship between terms in an Arithmetic Progression (A.P.) and a Harmonic Progression (H.P.).

**Hint:**
Consider differences versus reciprocals.

**Solution:**
**Answer:** 
**Answer:** In an A.P., consecutive terms have a constant difference ($T_{k+1} - T_k = d$). In an H.P., consecutive terms do not have a constant difference; instead, their reciprocals have a constant difference ($\frac{1}{T_{k+1}} - \frac{1}{T_k} = d$).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "mean-comparison", "am-gm-hm"]
- **Source:** "Introduction"

**Front:**
How does the average speed in a round trip with equal distance at speeds $v_1$ and $v_2$ relate to A.P. and H.P.?

**Hint:**
Think about whether arithmetic mean or harmonic mean governs travel time over fixed distances.

**Solution:**
**Answer:** 
**Answer:** The average speed is the Harmonic Mean ($H = \frac{2v_1 v_2}{v_1 + v_2}$), not the arithmetic mean $\frac{v_1 + v_2}{2}$, because travel time is proportional to distance divided by speed (reciprocals).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "trap", "sum-formula"]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
**JEE Trap:** A student tries to find the sum of the first $n$ terms of an H.P. by taking the reciprocal of the sum of the reciprocal A.P. ($S_n = \frac{1}{S'_n}$). Why is this completely incorrect?

**Hint:**
Check if $\frac{1}{x + y}$ equals $\frac{1}{x} + \frac{1}{y}$.

**Solution:**
**Answer:** 
**Answer:** The reciprocal of a sum is never equal to the sum of reciprocals ($\frac{1}{x + y} \neq \frac{1}{x} + \frac{1}{y}$). There is no closed-form summation formula for H.P.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** ["harmonic-progression", "trap", "domain-check"]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
**JEE Trap:** When solving a quadratic equation for the common difference $d$ of a reciprocal A.P., a student accepts all values of $d$. What vital check must be performed on every candidate $d$?

**Hint:**
Recall the two crucial restrictions of an H.P.

**Solution:**
**Answer:** 
**Answer:** You must verify that for all term indices $n$, the denominator $a + (n - 1)d \neq 0$. Any value of $d$ that makes any term of the H.P. zero (or undefined) must be rejected.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "diagram", "geometric-interpretation"]
- **Source:** "Three-Term Condition for H.P. (Figure)"

**Front:**
What does the geometric nomogram or graphical construction involving parallel lines and intersecting scales illustrate about Harmonic Progression?

**Hint:**
Look at what geometric mean or harmonic mean construction it represents.

**Solution:**
**Answer:** 
**Answer:** It visually constructs the harmonic mean of two numbers using intersecting lines and proportional scaling, demonstrating the reciprocal geometric relationship between lengths.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** ["harmonic-progression", "flowchart", "problem-solving-steps"]
- **Source:** "Two Crucial Restrictions of an H.P. (Flowchart)"

**Front:**
According to the algorithmic flowchart for solving H.P. problems, what is the very first operational step after receiving an H.P. problem?

**Hint:**
Check terms before doing algebra.

**Solution:**
**Answer:** 
**Answer:** Verify that no term in the given sequence is zero, then take the reciprocals of all terms to convert the problem into an A.P. framework.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** ["harmonic-progression", "quiz-adaptation", "nth-term"]
- **Source:** "Quiz Question hpg-1 (Adapted)"

**Front:**
If the first two terms of a Harmonic Progression are $\frac{1}{5}$ and $\frac{1}{9}$, what is its $6$-th term?

**Hint:**
Find $a$ and $d$ of the reciprocal A.P. ($5, 9, \dots$), find $T'_6$, and invert.

**Solution:**
**Answer:** 
**Answer:** $\frac{1}{25}$. 
Steps: Reciprocal A.P. has $a = 5, d = 4$. $T'_6 = 5 + 5(4) = 25$. Inverting gives $\frac{1}{25}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** ["harmonic-progression", "quiz-adaptation", "properties"]
- **Source:** "Quiz Question hpg-6 (Adapted)"

**Front:**
If $a, b, c$ are distinct non-zero numbers in H.P., what is the exact numerical value of the expression $\frac{b + a}{b - a} + \frac{b + c}{b - c}$?

**Hint:**
Substitute $b = \frac{2ac}{a + c}$ into both terms or simplify using H.P. properties.

**Solution:**
**Answer:** 
**Answer:** $2$. 
Steps: Substituting $b = \frac{2ac}{a + c}$ transforms the expression into $\frac{3c + a}{c - a} - \frac{3a + c}{c - a} = \frac{2(c - a)}{c - a} = 2$.
