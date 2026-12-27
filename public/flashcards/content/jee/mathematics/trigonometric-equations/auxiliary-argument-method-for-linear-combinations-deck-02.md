---
deckId: "jee-mathematics-trigonometric-equations-auxiliary-argument-method-for-linear-combinations-deck-02"
lessonId: "jee-mathematics-trigonometric-equations-auxiliary-argument-method-for-linear-combinations"
title: "Auxiliary Argument Method for Linear Combinations - Deck 2"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Advanced problem-solving, inverse trigonometric simplifications, domain checks, and interval root counting."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [advanced-equations, domain-checks, extraneous-roots]
- **Source:** lesson-domain-checks

**Front:** Why do trigonometric equations involving $\sec x$, $\tan x$, or $\csc x$ require special domain checks when converted into linear combinations of sine and cosine?

**Hint:** Think about what operation is performed on denominators when clearing fractions.

**Solution:**
**Answer:**
1. Secant, tangent, cosecant, and cotangent have denominators containing $\cos x$ or $\sin x$.
2. Multiplying through by $\cos x$ or converting to $\sin x$ and $\cos x$ can introduce **extraneous roots** where the original denominator equals zero.

---

## Card 2
- **Type:** application
- **Difficulty:** hard
- **Tags:** [domain-restrictions, secant-tangent, exclusions]
- **Source:** lesson-example-4

**Front:** When solving $\sec x + \tan x = \sqrt{3}$ in the interval $[0, 3\pi]$, what specific values of $x$ must be immediately excluded from the candidate root set?

**Hint:** Identify where $\cos x = 0$ over the given interval.

**Solution:**
**Answer:**
1. Both $\sec x = \frac{1}{\cos x}$ and $\tan x = \frac{\sin x}{\cos x}$ are undefined when $\cos x = 0$.
2. In the interval $[0, 3\pi]$, $\cos x = 0$ at $x = \frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}$.
3. These values must be strictly excluded from the solution set.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [reduction, secant-tangent, linear-combination]
- **Source:** lesson-example-4

**Front:** Show how $\sec x + \tan x = \sqrt{3}$ transforms into the linear combination $\sqrt{3}\cos x - \sin x = 1$.

**Hint:** Write $\sec x$ as $\frac{1}{\cos x}$ and $\tan x$ as $\frac{\sin x}{\cos x}$, combine over a common denominator, and cross-multiply.

**Solution:**
**Answer:**
1. Substitute definitions: $\frac{1}{\cos x} + \frac{\sin x}{\cos x} = \sqrt{3} \implies \frac{1 + \sin x}{\cos x} = \sqrt{3}$.
2. Multiply by $\cos x$: $1 + \sin x = \sqrt{3}\cos x$.
3. Rearrange terms: $\sqrt{3}\cos x - \sin x = 1$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [auxiliary-angle, cosine-form, reduction]
- **Source:** lesson-example-4

**Front:** When reducing $\sqrt{3}\cos x - \sin x = 1$ using the auxiliary argument method, what standard angle-subtraction identity is utilized?

**Hint:** The left side has a cosine term followed by a sine term with a minus sign in between.

**Solution:**
**Answer:**
1. Divide both sides by $R = \sqrt{(\sqrt{3})^2 + (-1)^2} = 2$: $\frac{\sqrt{3}}{2}\cos x - \frac{1}{2}\sin x = \frac{1}{2}$.
2. Use $\cos A \cos B - \sin A \sin B = \cos(A + B)$.
3. Set $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ and $\sin\frac{\pi}{6} = \frac{1}{2}$ to obtain $\cos\left(x + \frac{\pi}{6}\right) = \frac{1}{2}$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** [interval-counting, interval-roots, solution-verification]
- **Source:** lesson-example-4

**Front:** In solving $\sec x + \tan x = \sqrt{3}$ for $x \in [0, 3\pi]$, why is the candidate root $x = \frac{3\pi}{2}$ rejected?

**Hint:** Test $x = \frac{3\pi}{2}$ in the auxiliary transformed equation versus the original secant-tangent form.

**Solution:**
**Answer:**
1. The candidate $x = \frac{3\pi}{2}$ arises from the $-$ branch ($x = 2n\pi - \frac{\pi}{2}$ for $n=1$).
2. At $x = \frac{3\pi}{2}$, $\cos\left(\frac{3\pi}{2}\right) = 0$.
3. Because $\sec\left(\frac{3\pi}{2}\right)$ and $\tan\left(\frac{3\pi}{2}\right)$ involve division by $\cos\left(\frac{3\pi}{2}\right)$, they are undefined, making $x = \frac{3\pi}{2}$ an extraneous root.

---

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, arctan-identity, simplification]
- **Source:** lesson-example-3

**Front:** When solving $5\sin\theta + 2\cos\theta = 5$, how is the difference of inverse tangents $\tan^{-1}\left(\frac{5}{2}\right) - \tan^{-1}(1)$ simplified?

**Hint:** Use the standard inverse tangent subtraction formula $\tan^{-1}A - \tan^{-1}B = \tan^{-1}\left(\frac{A - B}{1 + AB}\right)$.

**Solution:**
**Answer:**
1. Let $A = \frac{5}{2}$ and $B = 1$.
2. Apply the identity: $\tan^{-1}\left(\frac{5}{2}\right) - \tan^{-1}(1) = \tan^{-1}\left(\frac{\frac{5}{2} - 1}{1 + \frac{5}{2} \cdot 1}\right)$.
3. Simplify the fraction: $\frac{\frac{3}{2}}{\frac{7}{2}} = \frac{3}{7}$, yielding $\tan^{-1}\left(\frac{3}{7}\right)$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [inverse-trigonometry, general-solution, multi-case]
- **Source:** lesson-example-3

**Front:** Outline the two solution branches obtained when solving $5\sin\theta + 2\cos\theta = 5$ using the auxiliary angle $\phi = \tan^{-1}\left(\frac{5}{2}\right)$.

**Hint:** Transform to $\cos(\theta - \phi) = \sin\phi = \cos\left(\frac{\pi}{2} - \phi\right)$ and apply $\cos\Theta = \cos\alpha$.

**Solution:**
**Answer:**
1. General equation: $\theta - \phi = 2n\pi \pm \left(\frac{\pi}{2} - \phi\right)$.
2. Case 1 ($+$ sign): $\theta = 2n\pi + \frac{\pi}{2} - \phi + \phi = 2n\pi + \frac{\pi}{2}$.
3. Case 2 ($-$ sign): $\theta = 2n\pi - \frac{\pi}{2} + 2\phi = 2n\pi + 2\left(\phi - \frac{\pi}{4}\right) = 2n\pi + 2\tan^{-1}\left(\frac{3}{7}\right)$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometry, subtraction-formula, identity]
- **Source:** lesson-example-3

**Front:** State the standard formula for the difference of two inverse tangents $\tan^{-1}x - \tan^{-1}y$ (for $xy > -1$).

**Hint:** The numerator has $x - y$ and the denominator has $1 + xy$.

**Solution:**
**Answer:**
1. $\tan^{-1}x - \tan^{-1}y = \tan^{-1}\left(\frac{x - y}{1 + xy}\right)$.
2. This identity is extremely useful in JEE trigonometric equations when combining auxiliary angles with standard angles like $\frac{\pi}{4}$ ($\tan^{-1}1$).

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rationalization, half-angle, auxiliary-argument]
- **Source:** lesson-intro

**Front:** Compare the auxiliary argument method with the tangent half-angle substitution ($t = \tan\frac{\theta}{2}$) for solving $a\sin\theta + b\cos\theta = c$.

**Hint:** Think about domain restrictions and computational complexity of rational functions of $t$.

**Solution:**
**Answer:**
1. **Auxiliary Argument Method:** Directly yields general solutions without rationalizing half-angles, but can leave inverse tangent expressions if $\frac{b}{a}$ is not a standard value.
2. **Half-Angle Substitution ($t = \tan\frac{\theta}{2}$):** Converts the equation into a quadratic in $t$, but fails or misses solutions where $\theta = (2n+1)\pi$ because $\tan\frac{\theta}{2}$ is undefined at odd multiples of $\pi$.

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [interval-counting, endpoints, common-mistakes]
- **Source:** lesson-example-4

**Front:** When counting solutions in a closed interval like $[0, 3\pi]$, what error do students frequently make with boundary points $0$ and $3\pi$?

**Hint:** Check whether inequality bounds are strict or inclusive, and whether the function is defined at those endpoints.

**Solution:**
**Answer:**
1. Students either forget to substitute $n = 0, 1, 2$ to check all candidate branches within the exact interval bounds or fail to check if endpoints themselves satisfy the equation.
2. For $\sec x + \tan x = \sqrt{3}$ in $[0, 3\pi]$, both $0$ and $3\pi$ must be tested explicitly if generated by the general formula.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [practice, auxiliary-angle, standard-values]
- **Source:** lesson-example-2

**Front:** Find all values of $x$ in $[0, 2\pi]$ satisfying $\cos x + \sqrt{3}\sin x = \sqrt{3}$.

**Hint:** Recall the general solution $x = n\pi + (-1)^n\frac{\pi}{3} - \frac{\pi}{6}$ and test integer values of $n$.

**Solution:**
**Answer:**
1. General solution: $x = n\pi + (-1)^n\frac{\pi}{3} - \frac{\pi}{6}$.
2. For $n = 0$: $x = \frac{\pi}{3} - \frac{\pi}{6} = \frac{\pi}{6}$.
3. For $n = 1$: $x = \pi - \frac{\pi}{3} - \frac{\pi}{6} = \pi - \frac{\pi}{2} = \frac{\pi}{2}$.
4. Solutions in $[0, 2\pi]$ are $x = \frac{\pi}{6}$ and $x = \frac{\pi}{2}$.

---

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [unit-circle, angles, reference]
- **Source:** lesson-domain-checks

**Asset:** assets/unit-circle-angles.webp

**Front:** How do unit circle angle markers assist in filtering out domain violations when solving trigonometric equations?

**Hint:** Look at how coordinate axes correspond to zeros of sine and cosine.

**Solution:**
**Answer:**
1. The unit circle diagram visually highlights axis intersections where $\cos\theta = 0$ ($x = \frac{\pi}{2}, \frac{3\pi}{2}$, etc.) or $\sin\theta = 0$.
2. This quick visual check prevents accepting candidate roots that lie on vertical asymptotes of secant, cosecant, or tangent terms.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [extraneous-roots, definition, algebra]
- **Source:** lesson-domain-checks

**Front:** Define an **extraneous root** in the context of solving trigonometric equations involving denominators.

**Hint:** Compare the solution set of the transformed algebraic equation with the domain of the original equation.

**Solution:**
**Answer:**
1. An extraneous root is a value that satisfies the manipulated (cleared-denominator) algebraic equation but violates the domain restrictions of the original equation (e.g., making a denominator zero).
2. Such roots must be rigorously discarded.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [general-solution, cosine, identity]
- **Source:** lesson-example-3

**Front:** State the general solution formula for $\Theta$ when $\cos\Theta = \cos\alpha$.

**Hint:** Cosine is an even function, so solutions exist in both positive and negative directions modulo $2\pi$.

**Solution:**
**Answer:**
1. $\Theta = 2n\pi \pm \alpha$, where $n \in I$.
2. This formula is used whenever an auxiliary transformation reduces an equation to the cosine form $\cos(\theta - \psi) = \text{constant}$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [advanced-equations, substitution, auxiliary-argument]
- **Source:** lesson-intro

**Front:** How does the auxiliary argument method apply to an equation of the form $a\sin 2\theta + b\cos 2\theta = c$?

**Hint:** The method is invariant under the angle argument; treat $2\theta$ as a single compound angle $\Theta$.

**Solution:**
**Answer:**
1. Replace $2\theta$ with a dummy variable $\Theta$, solving $a\sin\Theta + b\cos\Theta = c$ first for $\Theta$ using the auxiliary argument $R = \sqrt{a^2+b^2}$.
2. Once general values for $\Theta$ are found, divide by $2$ to obtain the general solution for $\theta$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [solution-counting, interval, domain-filtering]
- **Source:** lesson-example-4

**Front:** Contrast the number of algebraic candidate roots versus valid solutions for $\sec x + \tan x = \sqrt{3}$ in $[0, 3\pi]$.

**Hint:** Check how many roots emerged from the general formula before versus after domain filtering.

**Solution:**
**Answer:**
1. **Algebraic candidates:** The general formula generated $3$ candidates in $[0, 3\pi]$ ($x = \frac{\pi}{6}, \frac{3\pi}{2}, \frac{13\pi}{6}$).
2. **Valid solutions:** After filtering out $x = \frac{3\pi}{2}$ due to $\cos x = 0$, exactly $2$ valid solutions remain ($\frac{\pi}{6}$ and $\frac{13\pi}{6}$).

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, signs, coefficient-signs]
- **Source:** lesson-common-mistakes

**Front:** When $a = -3$ and $b = 4$ in $a\sin\theta + b\cos\theta = c$, what is the correct sign convention when factoring out $R = \sqrt{(-3)^2 + 4^2} = 5$?

**Hint:** Keep the overall coefficient structure intact so that expanding back yields the exact original expression.

**Solution:**
**Answer:**
1. $R = 5$. Factor out $5$ to get $5\left(-\frac{3}{5}\sin\theta + \frac{4}{5}\cos\theta\right) = c$.
2. Set $\cos\phi = -\frac{3}{5}$ and $\sin\phi = \frac{4}{5}$, which places the auxiliary angle $\phi$ in the **second quadrant** ($\tan\phi = -\frac{4}{3}$).

---

## Card 18
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [trigonometric-identities, half-angle, tangent]
- **Source:** lesson-intro

**Front:** What are the rational half-angle substitution formulas for $\sin\theta$ and $\cos\theta$ in terms of $t = \tan\frac{\theta}{2}$?

**Hint:** Express right-triangle ratios using half-angles.

**Solution:**
**Answer:**
1. $\sin\theta = \frac{2t}{1 + t^2}$
2. $\cos\theta = \frac{1 - t^2}{1 + t^2}$
3. These formulas convert $a\sin\theta + b\cos\theta = c$ into a quadratic in $t$, though they miss odd multiples of $\pi$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [optimization, maximum-value, parameters]
- **Source:** lesson-intro

**Front:** For what value of $\theta$ in $[0, 2\pi]$ does $5\sin\theta + 12\cos\theta$ achieve its absolute maximum value?

**Hint:** Find $R = \sqrt{5^2 + 12^2} = 13$ and set $\sin(\theta + \phi) = 1$.

**Solution:**
**Answer:**
1. $R = 13$, so the maximum value is $13$, occurring when $\sin(\theta + \phi) = 1$.
2. This requires $\theta + \phi = \frac{\pi}{2} + 2n\pi$, where $\phi = \tan^{-1}\left(\frac{12}{5}\right)$.
3. Thus, $\theta = \frac{\pi}{2} - \tan^{-1}\left(\frac{12}{5}\right) = \cot^{-1}\left(\frac{12}{5}\right) = \sin^{-1}\left(\frac{5}{13}\right)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-adapt, review, comprehensive]
- **Source:** lesson-quiz-adapt

**Front:** If $5\sin\theta + 2\cos\theta = 5$ yields a second branch solution $\theta = 2n\pi + 2\tan^{-1}\left(\frac{3}{7}\right)$, how is this fraction $\frac{3}{7}$ derived from the arctan subtraction?

**Hint:** Recall the step $\tan^{-1}\left(\frac{5}{2}\right) - \tan^{-1}(1)$.

**Solution:**
**Answer:**
1. The solution comes from $2(\phi - \frac{\pi}{4})$, where $\phi = \tan^{-1}\left(\frac{5}{2}\right)$ and $\frac{\pi}{4} = \tan^{-1}(1)$.
2. Applying $\tan^{-1}x - \tan^{-1}y = \tan^{-1}\left(\frac{x-y}{1+xy}\right)$ with $x = \frac{5}{2}$ and $y = 1$ gives $\frac{\frac{5}{2}-1}{1+\frac{5}{2}} = \frac{3/2}{7/2} = \frac{3}{7}$.
