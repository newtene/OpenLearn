---
deckId: "jee-mathematics-functions-composite-functions-uniform-and-piecewise-deck-01"
lessonId: "jee-mathematics-functions-composite-functions-uniform-and-piecewise"
title: "Composite Functions Uniform and Non-Uniform Definitions Deck 1"
subject: "Mathematics"
chapter: "Functions"
description: "Core concepts of composite functions, inner and outer functions, domain determination rules, uniform and piecewise compositions, range analysis, and graph properties."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [composite-functions, definition, mapping]
- **Source:** lesson-1

**Front:**
What is the precise definition of the composite function $(g \circ f)(x)$ given two functions $f: A \to B$ and $g: B \to C$?

**Hint:**
Think of it as two machines in series where the output of the first feeds into the second.

**Solution:**
**Answer:** 
1. Defined by $(g \circ f)(x) = g(f(x))$ for all $x \in A$.
2. Here $f$ is the inner function and $g$ is the outer function, mapping elements directly from $A$ to $C$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [composite-functions, domain, existence]
- **Source:** lesson-1

**Front:**
What two fundamental conditions must be satisfied for the composite function $(g \circ f)(x)$ to be well-defined at a given input $x$?

**Hint:**
Think about the input existing for the first function and its output being accepted by the second function.

**Solution:**
**Answer:** 
1. $x$ must belong to the domain of $f$ so that $f(x)$ exists.
2. $f(x)$ must belong to the domain of $g$ so that $g(f(x))$ can be evaluated.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [composite-functions, range, domain-subset]
- **Source:** lesson-1

**Front:**
Under what exact set-theoretic condition is the composite function $g \circ f$ defined on the entire domain $A$ of $f$?

**Hint:**
Compare the range of the inner function with the domain of the outer function.

**Solution:**
**Answer:** 
1. The composite function $g \circ f$ is defined on the entire domain $A$ if and only if $\text{Range}(f) \subseteq \text{Domain}(g)$.
2. If any output of $f$ falls outside $\text{Domain}(g)$, those inputs must be excluded from $\text{Domain}(g \circ f)$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [composite-functions, domain-formula, set-builder]
- **Source:** lesson-1

**Front:**
State the general set-builder formula for finding the exact domain of a composite function $(g \circ f)(x)$.

**Hint:**
It is the intersection of the domain of $f$ with the set of all $x$ where $f(x)$ is in the domain of $g$.

**Solution:**
**Answer:** 
1. Formula: $\text{Domain}(g \circ f) = \{ x \in \text{Domain}(f) : f(x) \in \text{Domain}(g) \}$.
2. Solve the inequality $f(x) \in \text{Domain}(g)$ and intersect the solution set with $\text{Domain}(f)$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [composite-functions, algebra, substitution]
- **Source:** lesson-1

**Front:**
If $f(x) = x^2 + 1$ and $g(x) = \frac{1}{x - 1}$, what is the algebraic expression and domain for $(g \circ f)(x)$?

**Hint:**
Substitute $f(x)$ into $g(x)$ and set $f(x) \neq 1$.

**Solution:**
**Answer:** 
1. Substitute: $(g \circ f)(x) = g(x^2 + 1) = \frac{1}{(x^2 + 1) - 1} = \frac{1}{x^2}$.
2. Domain condition: $x^2 + 1 \neq 1 \implies x \neq 0$, so $\text{Domain} = \mathbb{R} - \{0\}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [composite-functions, algebra, substitution]
- **Source:** lesson-1

**Front:**
If $f(x) = x^2 + 1$ and $g(x) = \frac{1}{x - 1}$, what is the algebraic expression and domain for $(f \circ g)(x)$?

**Hint:**
Substitute $g(x)$ into $f(x)$ and check where $g(x)$ is defined.

**Solution:**
**Answer:** 
1. Substitute: $(f \circ g)(x) = f\left(\frac{1}{x-1}\right) = \left(\frac{1}{x-1}\right)^2 + 1 = \frac{1}{(x-1)^2} + 1$.
2. Domain condition: $g(x)$ requires $x \neq 1$, so $\text{Domain} = \mathbb{R} - \{1\}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [composite-functions, quadratic, parameter-solving]
- **Source:** lesson-1

**Front:**
For $f(x) = \frac{\alpha x}{x + 1}$, $x \neq -1$, derive the value of constant $\alpha$ for which $f(f(x)) = x$ identically.

**Hint:**
Substitute $f(x)$ into itself and equate coefficients or expressions with $x$.

**Solution:**
**Answer:** 
1. Compute $f(f(x)) = \frac{\alpha\left(\frac{\alpha x}{x+1}\right)}{\frac{\alpha x}{x+1} + 1} = \frac{\alpha^2 x}{(\alpha + 1)x + 1}$.
2. Equating to $x$: $\frac{\alpha^2 x}{(\alpha + 1)x + 1} = x \implies \alpha^2 x = (\alpha + 1)x^2 + x$.
3. For this to hold for all $x$, coefficients of $x^2$ must vanish ($\alpha + 1 = 0 \implies \alpha = -1$) and $\alpha^2 = 1$. Thus $\alpha = -1$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [composite-functions, periodic, trigonometric]
- **Source:** lesson-1

**Front:**
Find all solutions to $(f \circ g \circ g \circ f)(x) = (g \circ g \circ f)(x)$ where $f(x) = x^2$ and $g(x) = \sin x$.

**Hint:**
Write out the nested function expressions and use the property $\sin(\sin x^2) = 0$ or $1$.

**Solution:**
**Answer:** 
1. We have $g(f(x)) = \sin x^2$, $(g \circ g \circ f)(x) = \sin(\sin x^2)$, and $(f \circ g \circ g \circ f)(x) = \sin^2(\sin x^2)$.
2. Equation: $\sin^2(\sin x^2) = \sin(\sin x^2) \implies \sin(\sin x^2)[\sin(\sin x^2) - 1] = 0$.
3. Since $|\sin x^2| \le 1 < \frac{\pi}{2}$, $\sin(\sin x^2) \neq 1$. Thus $\sin(\sin x^2) = 0 \implies \sin x^2 = 0 \implies x^2 = n\pi$ ($n \ge 0$).
4. Solution set: $x = \pm\sqrt{n\pi}$ for $n \in \{0, 1, 2, \dots\}$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [composite-functions, GIF, modulus]
- **Source:** lesson-1

**Front:**
Evaluate $(g \circ f)\left(-\frac{5}{3}\right) - (f \circ g)\left(-\frac{5}{3}\right)$ given $f(x) = [x]$ (greatest integer) and $g(x) = |x|$.

**Hint:**
Evaluate inner functions first: $f(-5/3)$ and $g(-5/3)$.

**Solution:**
**Answer:** 
1. Inner $f$: $f(-5/3) = [-1.66\dots] = -2$, so $(g \circ f)(-5/3) = |-2| = 2$.
2. Inner $g$: $g(-5/3) = |-5/3| = 5/3$, so $(f \circ g)(-5/3) = [5/3] = 1$.
3. Difference: $2 - 1 = 1$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [composite-functions, logarithmic, domain-parameters]
- **Source:** lesson-1

**Front:**
Let $f(x) = \log_2 \log_3 \log_4 \log_5 (\sin x + a^2)$. For what range of $a$ is the domain of $f(x)$ equal to $\mathbb{R}$?

**Hint:**
Work outward through the nested logarithms, requiring each logarithmic argument to be $> 0$ for all real $x$.

**Solution:**
**Answer:** 
1. Require innermost argument $> 0$ and subsequent log arguments $> 1$: $\log_3(\dots) > 0 \implies \log_4(\dots) > 1 \implies \log_5(\dots) > 4 \implies \sin x + a^2 > 5^4 = 625$.
2. Thus $a^2 > 625 - \sin x$ for all $x \in \mathbb{R}$.
3. Since max of $625 - \sin x$ is $626$ (when $\sin x = -1$), we need $a^2 > 626 \implies a \in (-\infty, -\sqrt{626}) \cup (\sqrt{626}, \infty)$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [composite-functions, range, trigonometric-gif]
- **Source:** lesson-1

**Front:**
Find the range of the composite function $(g \circ f)(x) = \sin[x]$, where $f(x) = [x]$ and $g(x) = \sin x$.

**Hint:**
What set of values does $[x]$ take as $x$ ranges over $\mathbb{R}$?

**Solution:**
**Answer:** 
1. Domain is $\mathbb{R}$ since both component functions are defined everywhere.
2. As $x \in \mathbb{R}$, $[x]$ takes all integer values $a \in \mathbb{Z}$.
3. Therefore, Range = $\{ \sin a : a \in \mathbb{Z} \}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [composite-functions, range, gif-trigonometric]
- **Source:** lesson-1

**Front:**
Find the range of the composite function $(f \circ g)(x) = [\sin x]$, where $f(x) = [x]$ and $g(x) = \sin x$.

**Hint:**
Examine the values taken by $\sin x$ on $[-1, 1]$ and take their greatest integer floor.

**Solution:**
**Answer:** 
1. Since $-1 \le \sin x \le 1$ for all real $x$.
2. Splitting intervals: when $-1 \le \sin x < 0$, $[\sin x] = -1$; when $0 \le \sin x < 1$, $[\sin x] = 0$; when $\sin x = 1$, $[\sin x] = 1$.
3. Range = $\{-1, 0, 1\}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [composite-functions, commutativity, property]
- **Source:** lesson-1

**Front:**
Is function composition generally commutative? That is, does $f \circ g = g \circ f$ always hold? Give a brief reason or counterexample.

**Hint:**
Test with simple linear or quadratic functions like $f(x) = 2x$ and $g(x) = x + 1$.

**Solution:**
**Answer:** 
1. **No**, function composition is generally **not commutative**.
2. Counterexample: If $f(x) = 2x$ and $g(x) = x + 1$, then $(f \circ g)(x) = f(x+1) = 2(x+1) = 2x + 2$, whereas $(g \circ f)(x) = g(2x) = 2x + 1$. Clearly $f \circ g \neq g \circ f$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [composite-functions, associativity, property]
- **Source:** lesson-1

**Front:**
Is function composition associative? For functions $f, g, h$, does $(f \circ g) \circ h = f \circ (g \circ h)$ hold?

**Hint:**
Evaluate both sides on an arbitrary element $x$ using the definition of function application.

**Solution:**
**Answer:** 
1. **Yes**, function composition is **associative**.
2. Proof: $((f \circ g) \circ h)(x) = (f \circ g)(h(x)) = f(g(h(x)))$, and $(f \circ (g \circ h))(x) = f((g \circ h)(x)) = f(g(h(x)))$. Both sides evaluate to the identical expression.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [composite-functions, domain-trap, algebraic-simplification]
- **Source:** lesson-1

**Front:**
**Trap:** Why is it incorrect to simplify $(g \circ f)(x) = g(x^2 + 1) = \frac{1}{(x^2+1)-1} = \frac{1}{x^2}$ and conclude the domain is $\mathbb{R} - \{0\}$ *before* checking intermediate conditions?

**Hint:**
Always check the domain restriction imposed by the inner function's range vs outer function's domain.

**Solution:**
**Answer:** 
1. While algebraic cancellation can yield $\frac{1}{x^2}$, one must always determine the domain **prior** to cancellation.
2. Here $f(x) = x^2 + 1$ has domain $\mathbb{R}$ and range $[1, \infty)$, which is entirely contained in $\text{Domain}(g) = \mathbb{R} - \{1\}$, so no hidden restriction was lost. However, cancelling terms prematurely in rational composites can mask restricted domains (e.g. removable discontinuities).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [composite-functions, domain-trap, cancellation]
- **Source:** lesson-1

**Front:**
**Trap:** If $f(x) = \frac{x-1}{x+1}$ and $g(x) = \frac{x+1}{x-1}$, why must you determine the domain of $(f \circ g)(x)$ using the intermediate expression $g(x)$ rather than the simplified final formula?

**Hint:**
What values of $x$ make the inner function $g(x)$ undefined in the first place?

**Solution:**
**Answer:** 
1. The inner function $g(x) = \frac{x+1}{x-1}$ is undefined at $x = 1$.
2. If you simplify $(f \circ g)(x)$ algebraically to $x$ without checking intermediate steps, you might erroneously claim the domain is $\mathbb{R}$, missing the crucial exclusion $x \neq 1$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [composite-functions, mapping-diagram, visual]
- **Source:** lesson-1
- **Asset:** assets/compfun-mapping.webp

**Front:**
Referring to the mapping diagram in the lesson (`assets/compfun-mapping.webp`), how does the intermediate set $Y$ relate to the domain of $g$ and the range of $f$?

**Hint:**
Look at how set $Y$ acts as the codomain for $f$ and the domain subset for $g$.

**Solution:**
**Answer:** 
1. Set $Y$ contains the image set $\text{Range}(f)$.
2. For $g \circ f$ to be valid, $\text{Range}(f)$ must be a subset of $\text{Domain}(g)$, meaning all outputs in $Y$ produced by $f$ must have valid $g$-mappings in set $Z$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [composite-functions, flowchart, pipeline]
- **Source:** lesson-1

**Front:**
Explain the assembly-line flowchart model for composite functions shown in the lesson notes.

**Hint:**
Think of data flowing sequentially through transformation blocks.

**Solution:**
**Answer:** 
1. Input $x$ enters the inner machine $f$, producing intermediate value $f(x)$.
2. That intermediate value becomes the input for the outer machine $g$, outputting $g(f(x))$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [composite-functions, jee-main, range-intersection]
- **Source:** lesson-1

**Front:**
Let $f(x) = \ln|x|$ and $g(x) = \sin x$. If $A = \text{Range}(f(g(x)))$ and $B = \text{Range}(g(f(x)))$, what is $A \cap B$?

**Hint:**
Determine $A = (-\infty, 0]$ and $B = [-1, 1]$, then find their intersection.

**Solution:**
**Answer:** 
1. $A = \text{Range}(\ln|\sin x|) = (-\infty, 0]$.
2. $B = \text{Range}(\sin(\ln|x|)) = [-1, 1]$.
3. Intersection $A \cap B = (-\infty, 0] \cap [-1, 1] = [-1, 0]$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [composite-functions, jee-main, domain-evaluation]
- **Source:** lesson-1

**Front:**
If $f(x) = x^2 + 1$ and $g(x) = \frac{1}{x - 1}$, what is the exact domain of $(g \circ f)(x)$?

**Hint:**
Set $f(x) \neq 1$ where $f(x) = x^2 + 1$.

**Solution:**
**Answer:** 
1. Condition: $f(x) \neq 1 \implies x^2 + 1 \neq 1$.
2. $x^2 \neq 0 \implies x \neq 0$.
3. Domain = $\mathbb{R} - \{0\}$.

