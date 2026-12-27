---
deckId: "jee-mathematics-continuity-intermediate-value-theorem-deck-01"
lessonId: "jee-mathematics-continuity-intermediate-value-theorem"
title: "The Intermediate Value Theorem Deck 1"
subject: "Mathematics"
chapter: "Continuity"
description: "Core definitions, geometric intuition, statement, and fundamental properties of the Intermediate Value Theorem."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [continuity, ivt, definitions]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** What is the fundamental geometric intuition underlying the Intermediate Value Theorem (IVT)?

**Hint:** Think about drawing a continuous curve from one height to another without lifting your pen.

**Solution:**
**Answer:** A continuous curve connecting two heights $f(a)$ and $f(b)$ must cross every intermediate horizontal line between them at least once without any breaks or jumps.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [continuity, ivt, definitions]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** State the formal hypothesis required for the Intermediate Value Theorem regarding the domain and function behavior.

**Hint:** What domain type and function property must be satisfied before applying IVT?

**Solution:**
**Answer:** The function $f(x)$ must be continuous on a closed interval $[a, b]$, and $y_0$ must be any real number strictly between $f(a)$ and $f(b)$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [continuity, ivt, definitions]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** What conclusion does the Intermediate Value Theorem guarantee once its hypotheses are satisfied for $y_0 \in (f(a), f(b))$?

**Hint:** Look for the existence statement regarding points in the open interval $(a, b)$.

**Solution:**
**Answer:** There exists at least one number $c \in (a, b)$ such that $f(c) = y_0$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [continuity, ivt, formulas]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** Write the mathematical condition for Property (i) of IVT guaranteeing the existence of at least one root of $f(x) = 0$ in $(a, b)$.

**Hint:** Express the requirement that $f(a)$ and $f(b)$ have opposite signs using an inequality.

**Solution:**
**Answer:** $f(a)f(b) < 0$, which ensures $0$ lies strictly between $f(a)$ and $f(b)$ for a continuous function on $[a, b]$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [continuity, ivt, formulas]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** How is Property (ii) of IVT generalized when looking for an intermediate value $K$ instead of $0$?

**Hint:** State the inequality relation between $K$, $f(a)$, and $f(b)$.

**Solution:**
**Answer:** If $f(a) < K < f(b)$ (or $f(b) < K < f(a)$) and $f$ is continuous on $[a, b]$, then $\exists\, c \in (a, b)$ such that $f(c) = K$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [continuity, ivt, formulas]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** What auxiliary function is used to prove that a continuous function $f(x)$ has a fixed point $f(x) = x$ on $[a, b]$?

**Hint:** Rearrange the equation $f(x) = x$ to equal zero.

**Solution:**
**Answer:** Define $g(x) = f(x) - x$, and apply IVT to $g(x)$ by checking whether $g(a)g(b) \le 0$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [continuity, ivt, derivations]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** Outline the proof setup for showing that a continuous function $f: [1] \to [1]$ has at least one fixed point $f(x) = x$.

**Hint:** Evaluate $g(0)$ and $g(1)$ where $g(x) = f(x) - x$ and $0 \le f(x) \le 1$.

**Solution:**
**Answer:** 
1. $g(0) = f(0) - 0 = f(0) \ge 0$ since $f(0) \in [1]$.
2. $g(1) = f(1) - 1 \le 0$ since $f(1) \in [1]$.
3. By IVT, since $g$ is continuous and $g(0)g(1) \le 0$, $\exists\, c \in [1]$ with $g(c) = 0 \implies f(c) = c$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [continuity, ivt, derivations]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** Why does the Intermediate Value Theorem only guarantee an **odd** number of roots when $f(a)f(b) < 0$, rather than uniqueness?

**Hint:** Consider how crossing the $x$-axis affects the sign of $f(x)$ each time.

**Solution:**
**Answer:** 
1. Each crossing of $y = 0$ changes the sign of $f(x)$.
2. To start at $f(a)$ and end at $f(b)$ with opposite signs, the curve must cross the axis an odd number of times ($1, 3, 5, \dots$).
3. IVT detects sign changes but cannot rule out multiple oscillations.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [continuity, ivt, applications]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** A continuous function $f(x)$ on $[2, 5]$ has $f(2) = -3$ and $f(5) = 7$. What does IVT guarantee about the equation $f(x) = 4$?

**Hint:** Check whether $4$ lies strictly between $f(2)$ and $f(5)$.

**Solution:**
**Answer:** Since $-3 < 4 < 7$ and $f$ is continuous on $[2, 5]$, IVT guarantees at least one root $c \in (2, 5)$ such that $f(c) = 4$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [continuity, ivt, applications]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** Show how IVT is applied to prove that $f(x) = (x - a)^2(x - b)^2 + x$ takes the value $\frac{a + b}{2}$ for some $x_0 \in (a, b)$ ($a < b$).

**Hint:** Evaluate $f(a)$ and $f(b)$ directly.

**Solution:**
**Answer:** 
1. $f(a) = (0)(a - b)^2 + a = a$.
2. $f(b) = (b - a)^2(0) + b = b$.
3. Since $a < \frac{a + b}{2} < b$, IVT guarantees some $x_0 \in (a, b)$ where $f(x_0) = \frac{a + b}{2}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [continuity, ivt, applications]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** When testing root existence for a polynomial equation $P(x) = 0$ on an interval $[a, b]$, why are polynomials always valid candidates for IVT?

**Hint:** Recall the continuity property of polynomials.

**Solution:**
**Answer:** Polynomial functions are continuous everywhere on $\mathbb{R}$, satisfying the primary continuity requirement for IVT on any closed interval $[a, b]$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [continuity, ivt, applications]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** How do you determine whether an equation like $x^3 - 3x - 1 = 0$ has a root in $[1, 2]$ using IVT?

**Hint:** Evaluate the polynomial at $x = 1$ and $x = 2$.

**Solution:**
**Answer:** 
1. Let $f(x) = x^3 - 3x - 1$ (continuous polynomial).
2. $f(1) = 1 - 3 - 1 = -3 < 0$.
3. $f(2) = 8 - 6 - 1 = 1 > 0$.
4. Since $f(1)f(2) < 0$, IVT guarantees at least one root in $(1, 2)$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [continuity, ivt, comparisons]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** Compare the role of **continuity** versus **differentiability** in the Intermediate Value Theorem.

**Hint:** Does IVT require the derivative to exist? Think Rolle's Theorem vs IVT.

**Solution:**
**Answer:** IVT requires only **continuity** on $[a, b]$; it does not require differentiability. (Differentiability is required for Mean Value Theorem or Rolle's Theorem, but not IVT).

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [continuity, ivt, comparisons]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** Contrast what $f(a)f(b) < 0$ guarantees versus what $f(a)f(b) > 0$ implies when applying IVT.

**Hint:** One gives a definitive existence result; what does the other say?

**Solution:**
**Answer:** 
- $f(a)f(b) < 0$ definitely guarantees at least one root in $(a, b)$.
- $f(a)f(b) > 0$ is **inconclusive** by IVT alone (there may still be an even number of roots or no roots).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [continuity, ivt, traps]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** **Trap:** A student concludes that $f(x) = \frac{1}{x}$ has a root in $[-1, 1]$ because $f(-1) = -1$ and $f(1) = 1$ have opposite signs. Why is this invalid?

**Hint:** Check the continuity of $\frac{1}{x}$ across $[-1, 1]$.

**Solution:**
**Answer:** $\frac{1}{x}$ is discontinuous at $x = 0$ inside $[-1, 1]$. IVT cannot be applied across a discontinuity, and indeed $\frac{1}{x} = 0$ has no solution.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [continuity, ivt, traps]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** **Trap:** Given $f(0) = -2$ and $f(5) = 4$ with $f$ continuous on $[0, 5]$, a student claims there is a **unique** root of $f(x) = 0$ in $(0, 5)$. Explain the logical flaw.

**Hint:** What does IVT guarantee about the exact count of roots?

**Solution:**
**Answer:** IVT guarantees **at least one** root (an odd number of roots), but uniqueness requires additional conditions such as strict monotonicity ($f'(x) > 0$ everywhere).

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [continuity, ivt, diagrams]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** Describe the geometric significance of the asset `assets/ivt-statement.webp` in illustrating the Intermediate Value Theorem.

**Hint:** What does the curve show between points $(a, f(a))$ and $(b, f(b))$?

**Solution:**
**Answer:** It visualizes a continuous curve rising from $f(a)$ to $f(b)$ and demonstrates that any intermediate level $y_0$ is intersected by the curve at some $x = c \in (a, b)$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [continuity, ivt, diagrams]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.md

**Front:** What does the flowchart diagram in the IVT lesson outline for root-finding problems?

**Hint:** Trace the steps from defining $h(x) = f(x) - g(x)$ to checking endpoint signs.

**Solution:**
**Answer:** It outlines the systematic process: defining $h(x) = f(x) - g(x)$, checking continuity on $[a, b]$, evaluating endpoint signs, and concluding root existence when $h(a)h(b) < 0$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [continuity, ivt, quiz-adapted]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.quiz.json

**Front:** Which of the following is an absolute prerequisite before applying the Intermediate Value Theorem to $f(x)$ on $[a, b]$?

**Hint:** Look for the core hypothesis required for unbroken curves.

**Solution:**
**Answer:** **Answer:** $f(x)$ must be continuous on the closed interval $[a, b]$. Differentiability or strict monotonicity are not required.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [continuity, ivt, quiz-adapted]
- **Source:** public/openlearn/content/jee/mathematics/continuity/intermediate-value-theorem.quiz.json

**Front:** If $f(x)$ is continuous on $[1, 4]$ with $f(1) = -2$ and $f(4) = 6$, for which value of $K$ is $f(x) = K$ NOT guaranteed a root in $(1, 4)$ by IVT?

**Hint:** Check which value lies outside the open interval $(-2, 6)$.

**Solution:**
**Answer:** **Answer:** $K = 7$, because $7$ lies outside the range $(f(1), f(4)) = (-2, 6)$, so IVT makes no guarantee.
