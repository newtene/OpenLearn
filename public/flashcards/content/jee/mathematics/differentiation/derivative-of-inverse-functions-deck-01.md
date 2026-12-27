---
deckId: "jee-mathematics-differentiation-derivative-of-inverse-functions-deck-01"
lessonId: "jee-mathematics-differentiation-derivative-of-inverse-functions"
title: "Derivative of Inverse Functions Deck 01"
subject: "Mathematics"
chapter: "Differentiation"
description: "Core concepts, theorems, proofs, slope relationships, and advanced evaluations for derivatives of inverse functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-functions, definition, basic-calculus]
- **Source:** lesson-intro
- **Front:** What is the fundamental relationship between a function $f$ and its inverse $g = f^{-1}$ regarding their mappings and coordinate points $(x, y)$?
- **Hint:** Think about what happens when an input is passed through $f$ and then $g$, or how their graphs relate.
- **Solution:** **Answer:** 
1. If $f$ maps $x \mapsto y$ (so $y = f(x)$), then $g$ maps $y \mapsto x$ (so $x = g(y)$).
2. The ordered pairs $(x, y)$ on the graph of $f$ become $(y, x)$ on the graph of $g$.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-functions, geometry, reflection]
- **Source:** lesson-intro
- **Front:** Geometrically, how is the graph of an inverse function $g(x) = f^{-1}(x)$ related to the graph of $f(x)$ in the Cartesian plane?
- **Hint:** Consider the line passing through the origin with a slope of $1$.
- **Solution:** **Answer:** 
1. The graph of $g(x) = f^{-1}(x)$ is the exact reflection of the graph of $f(x)$ across the line $y = x$.
2. This reflection swaps the $x$ and $y$ coordinates of every point on the curve.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [inverse-functions, prerequisites, invertibility]
- **Source:** lesson-intro
- **Front:** What mathematical property must a function $f(x)$ possess on its domain to guarantee the existence of a well-defined inverse function $f^{-1}(x)$?
- **Hint:** Consider whether two different inputs can produce the same output value.
- **Solution:** **Answer:** 
1. The function must be one-to-one (injective) on its domain, meaning $f(x_1) = f(x_2) \implies x_1 = x_2$.
2. Equivalently, it must be strictly monotonic (either strictly increasing or strictly decreasing) throughout its domain.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-functions, formula, derivative-theorem]
- **Source:** inverse-derivative-theorem
- **Front:** State the fundamental derivative theorem for an inverse function $g(y)$ when $y = f(x)$, assuming $f'(x) \neq 0$.
- **Hint:** Express $g'(y)$ in terms of the derivative of the original function $f$.
- **Solution:** **Answer:** 
1. $g'(y) = \frac{1}{f'(x)}$ where $y = f(x)$.
2. In Leibniz notation, $\frac{dx}{dy} = \frac{1}{\frac{dy}{dx}}$, provided $\frac{dy}{dx} \neq 0$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-functions, formula, chain-rule]
- **Source:** inverse-derivative-theorem
- **Front:** Write the working formula for the derivative of an inverse function evaluated at a specific point $x$ in the domain of $f$, namely $g'(f(x))$.
- **Hint:** Combine the chain rule with the inverse identity $g(f(x)) = x$.
- **Solution:** **Answer:** 
1. $g'(f(x)) = \frac{1}{f'(x)}$
2. This formula allows you to find the slope of the inverse function at $y = f(x)$ using only the derivative of $f$ evaluated at $x$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [inverse-functions, proof, chain-rule]
- **Source:** inverse-derivative-theorem
- **Front:** Outline the step-by-step proof of the inverse derivative formula $g'(f(x)) = \frac{1}{f'(x)}$ using the chain rule.
- **Hint:** Start with the identity $f(g(x)) = x$ or $g(f(x)) = x$ and differentiate with respect to $x$.
- **Solution:** **Answer:** 
1. Write the inverse identity: $f(g(x)) = x$.
2. Differentiate both sides with respect to $x$ using the Chain Rule: $f'(g(x)) \cdot g'(x) = 1$.
3. Divide by $f'(g(x))$ (assuming $f'(g(x)) \neq 0$): $g'(x) = \frac{1}{f'(g(x))}$. Replacing $x$ with $f(x)$ yields $g'(f(x)) = \frac{1}{f'(x)}$.

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [inverse-functions, evaluation, polynomials]
- **Source:** evaluating-inverse-without-formula
- **Front:** How do you evaluate $g(y_0) = f^{-1}(y_0)$ for a complex function without explicitly finding the inverse formula?
- **Hint:** Use the fundamental definition linking inverse functions to the original function.
- **Solution:** **Answer:** 
1. Let $g(y_0) = k$, which is equivalent to solving $f(k) = y_0$.
2. Solve for $k$ by inspection, factoring, or monotonicity, ensuring the solution is unique.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-functions, polynomials, problem-solving]
- **Source:** example-1
- **Front:** Let $f(x) = x^3 + 3x$ and $g = f^{-1}$. Find the value of $g(4)$.
- **Hint:** Set $g(4) = k \implies f(k) = 4$ and test small integer values for $k$.
- **Solution:** **Answer:** 
1. Set $k^3 + 3k = 4 \implies k^3 + 3k - 4 = 0$.
2. By inspection, $k = 1$ satisfies the equation ($1 + 3 - 4 = 0$).
3. Since $f'(x) = 3x^2 + 3 > 0$, $f$ is strictly increasing, making $k = 1$ unique, so $g(4) = 1$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-functions, exponential, problem-solving]
- **Source:** example-2
- **Front:** Let $f(x) = x + e^x$ and $g = f^{-1}$. Find the value of $f^{-1}(1)$.
- **Hint:** Set $f^{-1}(1) = k \implies k + e^k = 1$ and test simple values like $0$ or $1$.
- **Solution:** **Answer:** 
1. Set $k + e^k = 1$.
2. Testing $k = 0$ gives $0 + e^0 = 0 + 1 = 1$.
3. Since $f'(x) = 1 + e^x > 0$, $f$ is strictly increasing, so $k = 0$ is unique and $f^{-1}(1) = 0$.

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-functions, slopes, geometry]
- **Source:** lesson-intro
- **Front:** If the tangent line to $y = f(x)$ at point $(x_0, y_0)$ has a slope of $m = 3$, what is the slope of the tangent line to the inverse curve $x = g(y)$ at $(y_0, x_0)$?
- **Hint:** Recall the reciprocal relationship between $\frac{dy}{dx}$ and $\frac{dx}{dy}$.
- **Solution:** **Answer:** 
1. The slope of the inverse curve is $\frac{dx}{dy} = \frac{1}{\frac{dy}{dx}}$.
2. Since $\frac{dy}{dx} = 3$, the slope at the reflected point is $\frac{1}{3}$.

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [inverse-functions, common-mistakes, derivatives]
- **Source:** common-mistakes
- **Front:** Why is evaluating $g'(y_0)$ by computing $\frac{1}{f'(y_0)}$ a common mistake in inverse function problems?
- **Hint:** Pay close attention to whether the input to $f'$ should be $y_0$ or the pre-image $x_0$ where $f(x_0) = y_0$.
- **Solution:** **Answer:** 
1. The formula requires evaluating $f'$ at the input $x_0$ such that $f(x_0) = y_0$, not at $y_0$ itself.
2. Substituting $y_0$ directly into $f'$ calculates the slope at the wrong point on the curve.

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [inverse-functions, differentiability, vertical-tangents]
- **Source:** common-mistakes
- **Front:** What happens to the derivative of an inverse function $g'(y_0)$ if the derivative of the original function $f'(x_0)$ is zero at the corresponding point?
- **Hint:** Consider what division by zero implies for the slope of the tangent line.
- **Solution:** **Answer:** 
1. Since $g'(y_0) = \frac{1}{f'(x_0)}$, having $f'(x_0) = 0$ results in a vertical tangent on the inverse graph.
2. Therefore, the derivative $g'(y_0)$ does not exist (is undefined/infinite).

## Card 13
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [inverse-functions, geometry, visualization]
- **Source:** lesson-intro
- **Asset:** content/jee/mathematics/functions/assets/inverse-reflection.webp
- **Front:** Referring to the geometric reflection across $y = x$, how do the domain and range of $f(x)$ relate to the domain and range of $f^{-1}(x)$?
- **Hint:** Think about what swapping coordinates $(x, y)$ to $(y, x)$ does to sets of numbers.
- **Solution:** **Answer:** 
1. The domain of $f$ becomes the range of $f^{-1}$.
2. The range of $f$ becomes the domain of $f^{-1}$.

## Card 14
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [inverse-functions, jee-main, practice]
- **Source:** quiz-adaptation
- **Front:** Let $f(x) = x^3 + x + e^x$ for $x \in \mathbb{R}$ and let $g = f^{-1}$. What is the value of $g'(1)$?
- **Hint:** Solve $f(x) = 1$ to find $x_0$, then compute $\frac{1}{f'(x_0)}$.
- **Solution:** **Answer:** 
1. Testing $x = 0$ in $f(x) = x^3 + x + e^x$ gives $0 + 0 + 1 = 1$, which is unique since $f'(x) = 3x^2 + 1 + e^x > 0$.
2. Compute $f'(0) = 3(0)^2 + 1 + e^0 = 2$.
3. Thus $g'(1) = \frac{1}{f'(0)} = \frac{1}{2}$.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-functions, polynomials, jee-advanced]
- **Source:** example-3
- **Front:** Let $f(x) = x^3 + x^5$ and let $g$ be the inverse of $f$. Find the value of $g'(2)$.
- **Hint:** Find $x$ such that $x^3 + x^5 = 2$, then evaluate $\frac{1}{3x^2 + 5x^4}$.
- **Solution:** **Answer:** 
1. By inspection, $x = 1$ satisfies $1^3 + 1^5 = 2$ (unique by monotonicity).
2. Compute $f'(x) = 3x^2 + 5x^4$, so $f'(1) = 3(1) + 5(1) = 8$.
3. Therefore, $g'(2) = \frac{1}{f'(1)} = \frac{1}{8}$.

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-functions, exponentials, jee-main]
- **Source:** example-4
- **Front:** Let $f(x) = e^{x^3 + x^2 + x}$ and let $g = f^{-1}$. Find the value of $g'(e^3)$.
- **Hint:** Set $e^{x^3 + x^2 + x} = e^3$ to solve for $x$, then apply the inverse derivative rule.
- **Solution:** **Answer:** 
1. Solving $x^3 + x^2 + x = 3$ yields $x = 1$ (unique since $x^2 + 2x + 3 > 0$).
2. Compute $f'(x) = e^{x^3 + x^2 + x}(3x^2 + 2x + 1)$, giving $f'(1) = e^3(3 + 2 + 1) = 6e^3$.
3. Thus $g'(e^3) = \frac{1}{f'(1)} = \frac{1}{6e^3}$.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-functions, trigonometry, jee-advanced]
- **Source:** example-5
- **Front:** Let $f(x) = x \sin x$ for $x \in \left(0, \frac{\pi}{2}\right)$ and let $g = f^{-1}$. Find $g'\left(\frac{\pi}{12}\right)$.
- **Hint:** Find $x \in \left(0, \frac{\pi}{2}\right)$ such that $x \sin x = \frac{\pi}{12}$ and use $g'(y) = \frac{1}{\cos x - x \sin x}$ (or product rule on $x \cos x + \sin x$).
- **Solution:** **Answer:** 
1. Testing $x = \frac{\pi}{6}$ gives $\frac{\pi}{6} \sin\left(\frac{\pi}{6}\right) = \frac{\pi}{12}$.
2. Compute $f'(x) = x \cos x + \sin x$, so $f'\left(\frac{\pi}{6}\right) = \frac{\pi}{6}\left(\frac{\sqrt{3}}{2}\right) + \frac{1}{2} = \frac{\sqrt{3}\pi + 6}{12}$.
3. Therefore, $g'\left(\frac{\pi}{12}\right) = \frac{1}{f'(\pi/6)} = \frac{12}{\sqrt{3}\pi + 6}$.

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [inverse-functions, symmetry, calculus]
- **Source:** lesson-intro
- **Front:** If $f(x)$ is symmetric about the line $y = x$ (i.e., $f(x) = f^{-1}(x)$), what is the relationship between $f'(x)$ and the derivative of its inverse?
- **Hint:** Substitute $f^{-1} = f$ into the inverse derivative theorem.
- **Solution:** **Answer:** 
1. Since $f = f^{-1}$, we have $g'(x) = f'(x)$ under appropriate composition rules.
2. More generally, $f'(x) \cdot f'(f(x)) = 1$ or similar functional equations when self-inverting.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [inverse-functions, domain-restrictions, injectivity]
- **Source:** common-mistakes
- **Front:** Why must a function like $f(x) = \sin x$ have its domain restricted (e.g., to $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$) before defining an inverse function?
- **Hint:** Consider horizontal line tests and whether trigonometric functions repeat their outputs.
- **Solution:** **Answer:** 
1. $\sin x$ is periodic and fails the horizontal line test across $\mathbb{R}$ (not one-to-one).
2. Restricting the domain ensures injectivity (each output corresponds to exactly one unique input), making the inverse well-defined.

## Card 20
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-functions, second-derivative, advanced]
- **Source:** inverse-derivative-theorem
- **Front:** Express the second derivative of an inverse function $g''(y)$ in terms of the first and second derivatives of $f(x)$.
- **Hint:** Differentiate $g'(y) = \frac{1}{f'(x)}$ with respect to $y$ using the chain rule $\frac{d}{dy} = \frac{1}{f'(x)} \frac{d}{dx}$.
- **Solution:** **Answer:** 
1. Start with $g'(y) = [f'(x)]^{-1}$.
2. Differentiate with respect to $y$: $\frac{d}{dy}[g'(y)] = \frac{d}{dx}[f'(x)^{-1}] \cdot \frac{dx}{dy} = -[f'(x)]^{-2} f''(x) \cdot \frac{1}{f'(x)}$.
3. Thus, $g''(y) = -\frac{f''(x)}{[f'(x)]^3}$.
