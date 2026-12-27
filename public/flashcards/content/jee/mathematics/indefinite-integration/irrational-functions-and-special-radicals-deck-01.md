---
deckId: "jee-mathematics-indefinite-integration-irrational-functions-and-special-radicals-deck-01"
lessonId: "jee-mathematics-indefinite-integration-irrational-functions-and-special-radicals"
title: "Irrational Functions and Special Radical Integrals"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Covers algebraic substitutions for linear and quadratic radicals, standard radical integrals, trigonometric substitutions, and binomial radical forms."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [irrational-functions, core-concept]
- **Source:** [Introduction](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L3-L12)
- **Front:** What is the primary objective when evaluating an indefinite integral containing irrational terms (radicals) such as $\int \frac{dx}{(x-1)\sqrt{x^2+x+1}}$?
- **Hint:** Think about how radicals prevent standard integration techniques like partial fractions.
- **Solution:** **Answer:** Algebraic and trigonometric unlocking. The goal is to apply a substitution (such as $px+q = t^2$ or $ax+b = 1/t$) or trigonometric mapping that rationalizes the integrand or reduces it to a standard integrable form.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [type-1, algebraic-substitution]
- **Source:** [Type 1: Linear Radical in the Denominator](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L25-L38)
- **Front:** For integrals of the form $\int \frac{dx}{(ax+b)\sqrt{px+q}}$, what standard substitution is used to eliminate the square root?
- **Hint:** Set the expression inside the radical equal to $t^2$.
- **Solution:** **Answer:** Put $px + q = t^2$. This yields $x = \frac{t^2 - q}{p}$ and $dx = \frac{2t}{p}\,dt$, transforming the radical into a linear factor $t$ that cancels or integrates cleanly.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [standard-integrals, square-roots]
- **Source:** [Integrals of Some More Types](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L182-L191)
- **Front:** State the standard integration formula for $\int \sqrt{x^2 - a^2}\,dx$ where $x > a > 0$.
- **Hint:** It starts with $\frac{x}{2}\sqrt{x^2 - a^2}$ and involves a natural logarithm.
- **Solution:** **Answer:** $\frac{x}{2}\sqrt{x^2 - a^2} - \frac{a^2}{2}\ln\left|x + \sqrt{x^2 - a^2}\right| + C$. Note the negative sign before the logarithmic term.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [standard-integrals, square-roots]
- **Source:** [Integrals of Some More Types](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L182-L191)
- **Front:** State the standard integration formula for $\int \sqrt{x^2 + a^2}\,dx$.
- **Hint:** Similar to the $x^2 - a^2$ formula, but check the sign of the logarithmic term.
- **Solution:** **Answer:** $\frac{x}{2}\sqrt{x^2 + a^2} + \frac{a^2}{2}\ln\left|x + \sqrt{x^2 + a^2}\right| + C$. Note the positive sign before the logarithmic term.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [standard-integrals, square-roots]
- **Source:** [Integrals of Some More Types](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L182-L191)
- **Front:** State the standard integration formula for $\int \sqrt{a^2 - x^2}\,dx$ where $|x| \le a$.
- **Hint:** This formula involves an inverse trigonometric function rather than a logarithm.
- **Solution:** **Answer:** $\frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right) + C$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [integration-by-parts, standard-integrals]
- **Source:** [Method 1: Derivation via Integration by Parts](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L193-L215)
- **Front:** When deriving $\int \sqrt{x^2 - a^2}\,dx$ using integration by parts, what function is chosen as the second function ($v = 1$)?
- **Hint:** Treat the integral as $\int \sqrt{x^2 - a^2} \cdot 1\,dx$.
- **Solution:** **Answer:** 1 is chosen as the second function. Integrating by parts gives $x\sqrt{x^2 - a^2} - \int \frac{x^2}{\sqrt{x^2 - a^2}}\,dx$, after which rewriting $x^2 = (x^2 - a^2) + a^2$ allows splitting into $I$ and a standard reciprocal radical integral.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [type-2, reciprocal-substitution]
- **Source:** [Type 2: Linear Factor Outside a Quadratic Radical](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L112-L121)
- **Front:** For an integral of the form $\int \frac{dx}{(ax+b)\sqrt{px^2+qx+r}}$, what substitution is recommended when the quadratic is trapped inside the radical and the linear factor is outside?
- **Hint:** Invert the linear factor outside.
- **Solution:** **Answer:** Put $ax + b = \frac{1}{t}$. This choice causes $dx = -\frac{1}{at^2}\,dt$ to cancel neatly with the factors generated from the outside linear term and the radical.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [type-3, pure-quadratic]
- **Source:** [Type 3: Pure Quadratic Factor Outside a Pure Quadratic Radical](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L143-L151)
- **Front:** When evaluating $\int \frac{dx}{(ax^2+b)\sqrt{px^2+q}}$ where both terms are pure quadratics without linear $x$ components, what substitution reduces the problem to Type 1?
- **Hint:** Reciprocal substitution on $x$.
- **Solution:** **Answer:** Put $x = \frac{1}{t}$, which introduces a $t\,dt$ in the numerator. Then substituting $t^2 = u$ reduces the integral to a linear radical form.

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [trig-substitutions, geometry]
- **Source:** [Method 2: Alternative Trigonometric Substitutions](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L217-L235)
- **Front:** Match each radical expression to its corresponding standard trigonometric substitution: (i) $\sqrt{x^2 - a^2}$, (ii) $\sqrt{x^2 + a^2}$, (iii) $\sqrt{a^2 - x^2}$.
- **Hint:** Think of secant, tangent, and sine substitutions based on Pythagorean identities.
- **Solution:** **Answer:** (i) $\sqrt{x^2 - a^2} \implies x = a\sec\theta$; (ii) $\sqrt{x^2 + a^2} \implies x = a\tan\theta$; (iii) $\sqrt{a^2 - x^2} \implies x = a\sin\theta$.

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, signs]
- **Source:** [Common Mistakes and JEE Traps](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L358-L373)
- **Front:** What is the most common sign error when writing down the standard result for $\int \sqrt{x^2 - a^2}\,dx$?
- **Hint:** Check whether the logarithmic term is added or subtracted.
- **Solution:** **Answer:** Writing a plus sign instead of a minus sign before $\frac{a^2}{2}\ln\left|x + \sqrt{x^2 - a^2}\right|$. The correct formula uses $-\frac{a^2}{2}\ln|\dots|$, whereas $\int \sqrt{x^2 + a^2}\,dx$ uses $+\frac{a^2}{2}\ln|\dots|$.

## Card 11
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [binomial-radicals, substitution]
- **Source:** [Manipulating Integrands: The 1 + 1/xn = tn Substitution](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L309-L321)
- **Front:** For integrals of the form $\int \frac{dx}{x^n(1+x^n)^{1/n}}$, what algebraic manipulation and substitution should be performed?
- **Hint:** Factor $x^n$ out of the binomial term inside the fractional power.
- **Solution:** **Answer:** Factor $x^n$ out of $(1+x^n)^{1/n}$ to rewrite the denominator as $x^{n+1}\left(1 + \frac{1}{x^n}\right)^{1/n}$, then substitute $1 + \frac{1}{x^n} = t^n$.

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [worked-examples, type-1]
- **Source:** [Example 1: Evaluating int (x+2)/((x^2+3x+3)sqrt(x+1)) dx](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L40-L75)
- **Front:** In evaluating $\int \frac{x+2}{(x^2+3x+3)\sqrt{x+1}}\,dx$ by setting $x+1 = t^2$, what algebraic identity in terms of $t - \frac{1}{t}$ is used to solve the rational integral $2\int \frac{t^2+1}{t^4+t^2+1}\,dt$?
- **Hint:** Divide numerator and denominator by $t^2$, then complete the square in the denominator.
- **Solution:** **Answer:** Numerator and denominator are divided by $t^2$ to get $\frac{1 + 1/t^2}{t^2 + 1 + 1/t^2}$, where the denominator is rewritten as $\left(t - \frac{1}{t}\right)^2 + 3$, allowing the substitution $u = t - \frac{1}{t}$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-examples, type-2]
- **Source:** [Example 2: Evaluating int dx/((x-1)sqrt(x^2+x+1))](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L123-L141)
- **Front:** When evaluating $\int \frac{dx}{(x-1)\sqrt{x^2+x+1}}$ for $x > 1$ using $x - 1 = \frac{1}{t}$, what does the radical expression $\sqrt{x^2+x+1}$ simplify to in terms of $t$?
- **Hint:** Substitute $x = 1 + \frac{1}{t}$ and simplify under a common denominator.
- **Solution:** **Answer:** $\frac{\sqrt{3t^2 + 3t + 1}}{t}$. For $t > 0$, $\sqrt{t^2} = t$, which cancels with the $t$ from the reciprocal linear substitution to give $-\int \frac{dt}{\sqrt{3t^2 + 3t + 1}}$.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [completing-the-square, coefficients]
- **Source:** [Common Mistakes and JEE Traps](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L375-L382)
- **Front:** When completing the square for $\int \sqrt{3 - 2x - x^2}\,dx$ as $\int \sqrt{4 - (x+1)^2}\,dx$, what error do students frequently make regarding the outside coefficients in the final formula?
- **Hint:** Check the coefficient multiplying the inverse sine term.
- **Solution:** **Answer:** Forgetting to divide the constant $a^2 = 4$ by 2 in the second term. The formula $\int \sqrt{a^2 - y^2}\,dy$ yields $\frac{1}{2}y\sqrt{a^2-y^2} + \frac{a^2}{2}\sin^{-1}(y/a)$, so with $a=2$, the second term coefficient is $\frac{4}{2} = 2$, not 4.

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [trigonometric-substitution, geometry]
- **Source:** [Method 2: Alternative Trigonometric Substitutions](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L217-L235)
- **Asset:** assets/trig-sub-tangent.webp
- **Front:** In the geometric right triangle for the substitution $x = a\tan\theta$ corresponding to $\sqrt{x^2 + a^2}$, what do the legs and the hypotenuse represent?
- **Hint:** Consider $\tan\theta = \frac{\text{opposite}}{\text{adjacent}}$.
- **Solution:** **Answer:** The legs of the right triangle have lengths $a$ (adjacent) and $x$ (opposite), and the hypotenuse has length $\sqrt{x^2 + a^2}$, matching the radical expression in the integrand.

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [trigonometric-substitution, geometry]
- **Source:** [Method 2: Alternative Trigonometric Substitutions](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L217-L235)
- **Asset:** assets/trig-sub-secant.webp
- **Front:** For the substitution $x = a\sec\theta$ used with $\sqrt{x^2 - a^2}$, what are the lengths of the adjacent side and the hypotenuse in the reference right triangle?
- **Hint:** $\sec\theta = \frac{\text{hypotenuse}}{\text{adjacent}} = \frac{x}{a}$.
- **Solution:** **Answer:** The adjacent side has length $a$, the hypotenuse has length $x$, and the opposite side has length $\sqrt{x^2 - a^2}$.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [trigonometric-substitution, geometry]
- **Source:** [Method 2: Alternative Trigonometric Substitutions](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L217-L235)
- **Asset:** assets/trig-sub-sin.webp
- **Front:** In the right-triangle construction for $x = a\sin\theta$ (used for $\sqrt{a^2 - x^2}$), what are the lengths of the opposite side and the adjacent side?
- **Hint:** $\sin\theta = \frac{x}{a}$.
- **Solution:** **Answer:** The opposite side has length $x$, the hypotenuse has length $a$, and the adjacent side represents the radical $\sqrt{a^2 - x^2}$.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-examples, completing-the-square]
- **Source:** [Example 4: Evaluating int sqrt(x^2+2x+5) dx](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L237-L259)
- **Front:** Evaluate $\int \sqrt{x^2 + 2x + 5}\,dx$ after completing the square.
- **Hint:** Complete the square to $(x+1)^2 + 2^2$ and apply the standard formula for $\sqrt{y^2 + a^2}$.
- **Solution:** **Answer:** $\frac{1}{2}(x+1)\sqrt{x^2+2x+5} + 2\ln\left|x+1+\sqrt{x^2+2x+5}\right| + C$.

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-examples, completing-the-square]
- **Source:** [Example 5: Evaluating int sqrt(3-2x-x^2) dx](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.md#L261-L283)
- **Front:** Evaluate $\int \sqrt{3 - 2x - x^2}\,dx$ after completing the square.
- **Hint:** Rewrite as $\sqrt{4 - (x+1)^2}$ and apply the standard formula for $\sqrt{a^2 - y^2}$.
- **Solution:** **Answer:** $\frac{1}{2}(x+1)\sqrt{3-2x-x^2} + 2\sin^{-1}\left(\frac{x+1}{2}\right) + C$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-quiz, rationalization]
- **Source:** [Quick Check & Quiz](file:///home/jee/Downloads/halfindex/halfindexfrontend/NewtLearn/public/openlearn/content/jee/mathematics/indefinite-integration/irrational-functions-and-special-radicals.quiz.json#L77-L105)
- **Front:** Which substitution is appropriate for evaluating $\int \frac{dx}{(x^2 + 3x + 5)\sqrt{2x + 1}}$?
- **Hint:** This is a Type 1 integral with a linear radical in the denominator.
- **Solution:** **Answer:** Put $2x + 1 = t^2$. This substitution removes the square root entirely, converting the integrand into a rational function of $t$.
