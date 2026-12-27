---
deckId: "jee-mathematics-functions-polynomial-algebraic-trigonometric-exponential-log-functions-deck-02"
lessonId: "jee-mathematics-functions-polynomial-algebraic-trigonometric-exponential-log-functions"
title: "Trigonometric Exponential and Logarithmic Functions"
subject: "Mathematics"
chapter: "Functions"
description: "Covers trigonometric domains, ranges, periods, exponential and logarithmic properties, mirror symmetry, and domain intersection techniques."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-functions, periodicity, definition]
- **Source:** lesson notes

**Front:** What defines a trigonometric function, and what key property distinguishes trigonometric functions from algebraic polynomials?

**Hint:** Think about repeating function values over fixed horizontal intervals.

**Solution:**
**Answer:** Trigonometric functions are transcendental functions that relate angle ratios to side lengths in triangles (extended to real numbers via unit circle coordinates). Unlike polynomials, they are periodic, repeating their values at regular intervals (e.g., period $2\pi$ for sine/cosine).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-functions, domain, range, table]
- **Source:** lesson notes

**Front:** What are the domain, range, and fundamental period of the standard sine function $f(x) = \sin x$?

**Hint:** Think of the unit circle projection onto the $y$-axis.

**Solution:**
**Answer:** For $f(x) = \sin x$: Domain is $\mathbb{R}$, Range is $[-1, 1]$, and Fundamental Period is $2\pi$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-functions, domain, asymptotes]
- **Source:** lesson notes

**Front:** What is the domain and range of the tangent function $f(x) = \tan x$? Where do its vertical asymptotes occur?

**Hint:** Recall that $\tan x = \frac{\sin x}{\cos x}$ and look for where $\cos x = 0$.

**Solution:**
**Answer:** 
- Domain: $\mathbb{R} - \left\{x \mid x = (2n + 1)\frac{\pi}{2}, n \in \mathbb{Z}\right\}$.
- Range: $\mathbb{R}$ (all real numbers).
- Vertical asymptotes occur at odd multiples of $\frac{\pi}{2}$ where $\cos x = 0$.

---

## Card 4
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [trigonometric-functions, sine-cosine, graph]
- **Source:** asset:assets/sine-cosine-period.webp
- **Source:** lesson notes

**Front:** Describe the graphical behavior of $y = \sin x$ and $y = \cos x$ over one full period from $0$ to $2\pi$.

**Asset:** assets/sine-cosine-period.webp

**Hint:** Consider their wave peaks, troughs, and starting values at $x = 0$.

**Solution:**
**Answer:** Both are wave curves bounded between $-1$ and $1$ with period $2\pi$. $\sin x$ starts at $0$ and rises, while $\cos x$ starts at $1$ and decreases. Both complete a full oscillation cycle by $x = 2\pi$.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [trigonometric-functions, range, linear-transformation]
- **Source:** lesson notes

**Front:** Find the range of the shifted cosine function $f(x) = 3 - \cos x$ for $x \in \mathbb{R}$.

**Hint:** Start with the standard bounds $-1 \le \cos x \le 1$ and negate and add $3$.

**Solution:**
**Answer:** 
1. Since $-1 \le \cos x \le 1$, multiplying by $-1$ gives $-1 \le -\cos x \le 1$.
2. Adding $3$ gives $2 \le 3 - \cos x \le 4$.
3. Range is $[2, 4]$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-functions, range, rational-trig]
- **Source:** lesson notes

**Front:** Find the range of the trigonometric fraction $f(x) = \frac{1}{8 - 3\sin x}$.

**Hint:** Bound the denominator $8 - 3\sin x$ and take reciprocals since it is strictly positive.

**Solution:**
**Answer:** 
1. Since $-1 \le \sin x \le 1$, $-3 \le -3\sin x \le 3$.
2. Adding $8$ gives $5 \le 8 - 3\sin x \le 11$.
3. Taking reciprocals (reversing inequalities since all terms are positive): $\frac{1}{11} \le f(x) \le \frac{1}{5}$. Range is $\left[\frac{1}{11}, \frac{1}{5}\right]$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [trigonometric-functions, absolute-value, piecewise-range]
- **Source:** lesson notes

**Front:** Outline how to determine the range of $f(x) = \big|\sin x |\cos x| + \cos x |\sin x|\big|$ across $[0, 2\pi]$.

**Hint:** Split the interval into four quadrants to remove the inner absolute values and use $\sin 2x = 2\sin x \cos x$.

**Solution:**
**Answer:** 
1. Quadrant I ($\sin, \cos > 0$): expression is $\sin 2x \in [0, 1]$.
2. Quadrant II ($\sin > 0, \cos < 0$): expression simplifies to $0$.
3. Quadrant III ($\sin, \cos < 0$): expression is $-\sin 2x \in [0, 1]$.
4. Quadrant IV ($\sin < 0, \cos > 0$): expression simplifies to $0$.
5. Union of ranges gives $[0, 1]$.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [exponential-logarithmic, exponential, definition]
- **Source:** lesson notes

**Front:** What are the domain, range, and base constraints for the standard exponential function $f(x) = a^x$?

**Hint:** Recall restrictions on base $a$ and whether $a^x$ can ever be zero or negative.

**Solution:**
**Answer:** For $f(x) = a^x$: Base must satisfy $a > 0$ and $a \neq 1$. Domain is $\mathbb{R}$, and Range is $(0, \infty)$ (strictly positive real numbers).

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [exponential-logarithmic, logarithmic, domain-range]
- **Source:** lesson notes

**Front:** What are the domain and range of the logarithmic function $g(x) = \log_a x$ where $a > 0, a \neq 1$?

**Hint:** Logarithms are the inverses of exponential functions; swap domain and range.

**Solution:**
**Answer:** For $g(x) = \log_a x$: Domain is $(0, \infty)$ (strictly positive reals), and Range is $\mathbb{R}$ (all real numbers).

---

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [exponential-logarithmic, symmetry, graph]
- **Source:** asset:assets/exp-log-symmetry.webp
- **Source:** lesson notes

**Front:** What geometric symmetry relates the graphs of an exponential function $a^x$ and its inverse logarithmic function $\log_a x$?

**Asset:** assets/exp-log-symmetry.webp

**Hint:** Consider the reflection line $y = x$ for inverse functions.

**Solution:**
**Answer:** The graphs of $y = a^x$ and $y = \log_a x$ are mirror images of each other about the line $y = x$, reflecting their inverse function relationship.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [exponential-logarithmic, domain, implicit-exp]
- **Source:** lesson notes

**Front:** Find the domain of definition of the function $y(x)$ defined implicitly by the equation $2^x + 2^y = 2$.

**Hint:** Isolate $2^y$ and use the fact that exponential expressions are strictly positive.

**Solution:**
**Answer:** 
1. Rearrange: $2^y = 2 - 2^x$.
2. Since $2^y > 0$, we require $2 - 2^x > 0 \implies 2^x < 2^1$.
3. Since base $2 > 1$, $x < 1$. Domain is $(-\infty, 1)$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [exponential-logarithmic, base-behavior, increasing-decreasing]
- **Source:** lesson notes

**Front:** Compare the monotonicity of $a^x$ and $\log_a x$ under Case 1 ($a > 1$) and Case 2 ($0 < a < 1$).

**Hint:** Think about whether the curves rise or fall from left to right.

**Solution:**
**Answer:** When $a > 1$, both $a^x$ and $\log_a x$ are strictly increasing functions. When $0 < a < 1$, both functions are strictly decreasing from left to right.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [exponential-logarithmic, special-functions, reciprocal-exponent]
- **Source:** lesson notes

**Front:** What are the domain and range of the special exponential function $f(x) = 3^{1/x}$?

**Hint:** Examine where $1/x$ is defined and what values $3^{1/x}$ can take.

**Solution:**
**Answer:** Domain is $\mathbb{R} - \{0\}$ (since $1/x$ is undefined at $0$). Range is $\mathbb{R}^+ - \{1\}$ (all positive reals except $3^0 = 1$).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [exponential-logarithmic, identical-functions, log-properties]
- **Source:** lesson notes

**Front:** Why are $f(x) = \log(x - 1) - \log(x - 2)$ and $g(x) = \log\left(\frac{x - 1}{x - 2}\right)$ identical only on $(2, \infty)$ rather than $(-\infty, 1) \cup (2, \infty)$?

**Hint:** Check the individual log argument domains required for $f(x)$ before combining terms.

**Solution:**
**Answer:** For $f(x)$ to be defined, both $x - 1 > 0$ and $x - 2 > 0$ must hold simultaneously, restricting $f(x)$ to $x > 2$. Although $g(x)$ is algebraically equal to $f(x)$ on its wider domain, identity requires identical domains, making $(2, \infty)$ the exact match.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [exponential-logarithmic, domain, sign-chart]
- **Source:** lesson notes

**Front:** Find the domain of definition of $f(x) = \frac{3}{4 - x^2} + \log_{10}(x^3 - x)$.

**Hint:** Intersect $4 - x^2 \neq 0$ with $x(x-1)(x+1) > 0$.

**Solution:**
**Answer:** 
1. Denominator $4 - x^2 \neq 0 \implies x \neq \pm 2$.
2. Log argument $x(x-1)(x+1) > 0 \implies x \in (-1, 0) \cup (1, \infty)$.
3. Removing $x = 2$ from interval gives $(-1, 0) \cup (1, 2) \cup (2, \infty)$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [exponential-logarithmic, base-variable, logarithmic-form]
- **Source:** lesson notes

**Front:** What are the domain and range of the function $f(x) = \log_x a$ (where $a > 0, a \neq 1$) when the base is variable?

**Hint:** Recall base constraints for logarithms: base must be positive and not equal to $1$.

**Solution:**
**Answer:** Domain is $\mathbb{R}^+ - \{1\}$ (since base $x > 0$ and $x \neq 1$). Range is $\mathbb{R} - \{0\}$ (since $\log_a x$ takes all non-zero real values).

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [exponential-logarithmic, algebraic-transcendental, classification]
- **Source:** lesson notes

**Front:** Why are trigonometric, exponential, and logarithmic functions classified as transcendental rather than algebraic?

**Hint:** Can they be expressed as roots of a finite polynomial equation with polynomial coefficients?

**Solution:**
**Answer:** Transcendental functions cannot be expressed as finite algebraic combinations or roots of polynomial equations. They transcend algebra, requiring infinite series or calculus limits to define rigorously.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [trigonometric-functions, squared-trig, range]
- **Source:** lesson notes

**Front:** Compare the ranges of $\sin x$, $\sin^2 x$, and $|\sin x|$.

**Hint:** Squaring or taking absolute value eliminates negative numbers.

**Solution:**
**Answer:** 
- Range of $\sin x$ is $[-1, 1]$.
- Range of $|\sin x|$ is $[0, 1]$.
- Range of $\sin^2 x$ is also $[0, 1]$ since squaring maps $[-1, 1]$ to $[0, 1]$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [exponential-logarithmic, domain, radical-log]
- **Source:** lesson notes

**Front:** What common error do students make when finding the domain of $f(x) = \log(\ln x)$?

**Hint:** Remember that the inner expression must be positive, and the log of that inner expression must also have a positive argument.

**Solution:**
**Answer:** Students often check only $\ln x > 0 \implies x > 1$. The trap is forgetting that for $\ln x$ itself to be defined, we also require the inner argument $x > 0$. Intersecting $x > 0$ and $x > 1$ correctly yields $(1, \infty)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [exponential-logarithmic, domain, quiz-derivative]
- **Source:** lesson notes

**Front:** [Quiz Check] What are the exact domain and range of the function $f(x) = 3^{1/x}$?
A) Domain: $\mathbb{R}$, Range: $\mathbb{R}^+$
B) Domain: $\mathbb{R} - \{0\}$, Range: $\mathbb{R}^+$
C) Domain: $\mathbb{R} - \{0\}$, Range: $\mathbb{R}^+ - \{1\}$
D) Domain: $\mathbb{R}^+ - \{1\}$, Range: $\mathbb{R} - \{0\}$

**Hint:** Check where $1/x$ is undefined and what values $3^{1/x}$ cannot take.

**Solution:**
**Answer:** C. Domain is $\mathbb{R} - \{0\}$ because $1/x$ is undefined at $0$, and Range is $\mathbb{R}^+ - \{1\}$ because $3^{1/x}$ can never equal $3^0 = 1$.
