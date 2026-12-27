---
deckId: "jee-mathematics-trigonometric-ratios-identities-multiple-submultiple-angles-deck-01"
lessonId: "jee-mathematics-trigonometric-ratios-identities-multiple-submultiple-angles"
title: "Multiple Angles: Double Angle Formulas & Derivations"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
description: "Covers double-angle formulas for sine, cosine, tangent, and their derivations from compound angle identities."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [multiple-angles, double-angle, fundamentals]
- **Source:** lesson-notes-sec-2-1

**Front:** What is the fundamental compound-angle origin of all double-angle formulas in trigonometry?
**Hint:** Think about setting the two independent angles equal to each other in addition formulas.
**Solution:**
**Answer:** Setting $B = A$ in the compound angle addition formulas $\sin(A+B)$, $\cos(A+B)$, and $\tan(A+B)$ yields the double-angle formulas for $\sin 2A$, $\cos 2A$, and $\tan 2A$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiple-angles, sine, double-angle]
- **Source:** lesson-notes-sec-2-1

**Front:** State the standard double-angle formula for $\sin 2A$ in terms of single-angle sine and cosine.
**Hint:** Express $\sin(A + A)$ using the sine addition expansion.
**Solution:**
**Answer:** $\sin 2A = 2\sin A\cos A$.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiple-angles, cosine, double-angle]
- **Source:** lesson-notes-sec-2-1

**Front:** State the primary double-angle formula for $\cos 2A$ in terms of $\cos A$ and $\sin A$.
**Hint:** Expand $\cos(A + A)$ using the cosine addition theorem.
**Solution:**
**Answer:** $\cos 2A = \cos^2 A - \sin^2 A$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [multiple-angles, cosine, double-angle]
- **Source:** lesson-notes-sec-2-1

**Front:** Express $\cos 2A$ exclusively in terms of $\cos A$ (eliminating $\sin^2 A$).
**Hint:** Substitute $\sin^2 A = 1 - \cos^2 A$ into $\cos^2 A - \sin^2 A$.
**Solution:**
**Answer:** $\cos 2A = 2\cos^2 A - 1$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [multiple-angles, cosine, double-angle]
- **Source:** lesson-notes-sec-2-1

**Front:** Express $\cos 2A$ exclusively in terms of $\sin A$ (eliminating $\cos^2 A$).
**Hint:** Substitute $\cos^2 A = 1 - \sin^2 A$ into $\cos^2 A - \sin^2 A$.
**Solution:**
**Answer:** $\cos 2A = 1 - 2\sin^2 A$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [multiple-angles, tangent, double-angle]
- **Source:** lesson-notes-sec-2-1

**Front:** State the double-angle formula for $\tan 2A$ in terms of $\tan A$.
**Hint:** Set $B = A$ in $\tan(A+B) = \frac{\tan A + \tan B}{1 - \tan A\tan B}$.
**Solution:**
**Answer:** $\tan 2A = \frac{2\tan A}{1 - \tan^2 A}$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [multiple-angles, sine, tangent-form]
- **Source:** lesson-notes-sec-2-1

**Front:** How do you derive the rational tangent form $\sin 2A = \frac{2\tan A}{1 + \tan^2 A}$ from $2\sin A\cos A$?
**Hint:** Divide the numerator and denominator by $\cos^2 A$, noting that $1 = \cos^2 A + \sin^2 A$.
**Solution:**
**Answer:** 
1. Write $\sin 2A = \frac{2\sin A\cos A}{1} = \frac{2\sin A\cos A}{\cos^2 A + \sin^2 A}$.
2. Divide numerator and denominator by $\cos^2 A$ to obtain $\frac{2\tan A}{1 + \tan^2 A}$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [multiple-angles, cosine, tangent-form]
- **Source:** lesson-notes-sec-2-1

**Front:** Derive the rational tangent form $\cos 2A = \frac{1 - \tan^2 A}{1 + \tan^2 A}$ starting from $\cos^2 A - \sin^2 A$.
**Hint:** Divide by $\cos^2 A + \sin^2 A$ and scale by $\frac{1}{\cos^2 A}$.
**Solution:**
**Answer:**
1. Write $\cos 2A = \frac{\cos^2 A - \sin^2 A}{\cos^2 A + \sin^2 A}$.
2. Divide numerator and denominator by $\cos^2 A$ to get $\frac{1 - \tan^2 A}{1 + \tan^2 A}$.

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiple-angles, power-reduction, cosine]
- **Source:** lesson-notes-sec-2-1

**Front:** State the power-reduction (half-angle sum) formula for $1 + \cos 2A$ in terms of $\cos A$.
**Hint:** Rearrange the formula $\cos 2A = 2\cos^2 A - 1$.
**Solution:**
**Answer:** $1 + \cos 2A = 2\cos^2 A$.

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiple-angles, power-reduction, sine]
- **Source:** lesson-notes-sec-2-1

**Front:** State the power-reduction (half-angle difference) formula for $1 - \cos 2A$ in terms of $\sin A$.
**Hint:** Rearrange the formula $\cos 2A = 1 - 2\sin^2 A$.
**Solution:**
**Answer:** $1 - \cos 2A = 2\sin^2 A$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multiple-angles, simplification, substitution]
- **Source:** lesson-notes-sec-2-1-ex1

**Front:** Simplify the expression $\frac{1 - \cos 8A}{1 - \cos 4A} \times \frac{\cos 4A}{\cos 8A}$ using power-reduction identities.
**Hint:** Replace $1 - \cos X$ with $2\sin^2(X/2)$ and pair terms to form $\sin X$.
**Solution:**
**Answer:**
1. Convert terms using $1 - \cos X = 2\sin^2(X/2)$: $\frac{2\sin^2 4A}{2\sin^2 2A} \cdot \frac{\cos 4A}{\cos 8A}$.
2. Group $2\sin 4A \cos 4A = \sin 8A$ to cancel and yield $\frac{\tan 8A}{\tan 2A}$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [multiple-angles, parameterization, range]
- **Source:** lesson-notes-sec-2-1-ex2

**Front:** If $x = \frac{4\lambda}{1 + \lambda^2}$ and $y = \frac{2 - 2\lambda^2}{1 + \lambda^2}$, what trigonometric substitutions convert $x$ and $y$ into double angles?
**Hint:** Substitute $\lambda = \tan\theta$ to match rational tangent forms of sine and cosine.
**Solution:**
**Answer:**
1. Let $\lambda = \tan\theta$.
2. Then $x = 2 \cdot \frac{2\tan\theta}{1+\tan^2\theta} = 2\sin 2\theta$ and $y = 2 \cdot \frac{1-\tan^2\theta}{1+\tan^2\theta} = 2\cos 2\theta$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [multiple-angles, domain, tangent-forms]
- **Source:** lesson-notes-sec-2-1

**Front:** Contrast the domain restrictions of $\tan 2A = \frac{2\tan A}{1 - \tan^2 A}$ versus $\sin 2A = \frac{2\tan A}{1 + \tan^2 A}$.
**Hint:** Check where denominators vanish or where $\tan A$ is undefined.
**Solution:**
**Answer:**
1. Both require $\tan A$ to be defined ($A \neq (2n+1)\frac{\pi}{2}$).
2. $\sin 2A$ form has denominator $1 + \tan^2 A \neq 0$ (always true for real $A$).
3. $\tan 2A$ form requires $1 - \tan^2 A \neq 0$, meaning $A \neq (2n+1)\frac{\pi}{4}$.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [multiple-angles, common-mistakes, square-roots]
- **Source:** lesson-notes-sec-2-1

**Front:** Why is writing $\sqrt{1 + \cos 2A} = \cos A$ universally incomplete in trigonometric reduction?
**Hint:** Consider the sign of $\cos A$ across different quadrants.
**Solution:**
**Answer:** 
1. $\sqrt{1 + \cos 2A} = \sqrt{2\cos^2 A} = \sqrt{2}|\cos A|$.
2. It equals $+\cos A$ only when $\cos A \ge 0$ (Quadrant I and IV); it equals $-\cos A$ when $\cos A < 0$.

## Card 15
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiple-angles, half-angle, sine]
- **Source:** lesson-notes-sec-2-2

**Front:** Express $\sin A$ in terms of half-angle sine and cosine ($\frac{A}{2}$).
**Hint:** Replace $2A$ with $A$ and $A$ with $\frac{A}{2}$ in the $\sin 2A$ formula.
**Solution:**
**Answer:** $\sin A = 2\sin\frac{A}{2}\cos\frac{A}{2}$.

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiple-angles, half-angle, cosine]
- **Source:** lesson-notes-sec-2-2

**Front:** Write the three standard half-angle variants for $\cos A$ in terms of $\frac{A}{2}$.
**Hint:** Use $\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A$ with angle halving.
**Solution:**
**Answer:** $\cos A = \cos^2\frac{A}{2} - \sin^2\frac{A}{2} = 2\cos^2\frac{A}{2} - 1 = 1 - 2\sin^2\frac{A}{2}$.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multiple-angles, evaluation, standard-angles]
- **Source:** lesson-notes-sec-2-2

**Front:** Outline the steps to find $\sin 22.5^\circ$ using the power-reduction / half-angle formula for cosine.
**Hint:** Start with $\cos 45^\circ = 1 - 2\sin^2(22.5^\circ)$ and solve for $\sin 22.5^\circ$.
**Solution:**
**Answer:**
1. Use $1 - \cos 45^\circ = 2\sin^2(22.5^\circ)$.
2. Substitute $\cos 45^\circ = \frac{1}{\sqrt{2}}$: $\sin^2(22.5^\circ) = \frac{1 - \frac{1}{\sqrt{2}}}{2} = \frac{2 - \sqrt{2}}{4}$.
3. Take the positive square root: $\sin 22.5^\circ = \frac{\sqrt{2 - \sqrt{2}}}{2}$.

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [multiple-angles, terminology]
- **Source:** lesson-notes-sec-2-2

**Front:** What distinguishes a "multiple angle" formula from a "submultiple angle" formula?
**Hint:** Compare $2A$ and $3A$ with $A/2$ and $A/3$.
**Solution:**
**Answer:** Multiple angle formulas express trigonometric functions of $nA$ ($n = 2, 3, \dots$) in terms of $A$, whereas submultiple angle formulas express functions of $A$ in terms of $\frac{A}{n}$ ($\frac{A}{2}, \frac{A}{3}$).

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [multiple-angles, forms, sine-cosine]
- **Source:** lesson-notes-sec-2-1

**Front:** When should you use $\cos 2A = 2\cos^2 A - 1$ versus $\cos 2A = 1 - 2\sin^2 A$ in algebraic proofs?
**Hint:** Look at whether the surrounding terms involve $1 + \cos$ or $1 - \cos$.
**Solution:**
**Answer:**
1. Use $2\cos^2 A - 1$ when trying to eliminate a $-1$ paired with $1 + \cos 2A$.
2. Use $1 - 2\sin^2 A$ when trying to simplify expressions containing $1 - \cos 2A$ to isolate $\sin^2 A$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [multiple-angles, evaluation, practice-mcq]
- **Source:** lesson-notes-quiz-ref

**Front:** Evaluate the exact value of $\frac{1 - \cos 2\theta + \sin 2\theta}{1 + \cos 2\theta + \sin 2\theta}$ in terms of $\theta$.
**Hint:** Substitute $1 - \cos 2\theta = 2\sin^2\theta$, $1 + \cos 2\theta = 2\cos^2\theta$, and $\sin 2\theta = 2\sin\theta\cos\theta$, then factor out common terms.
**Solution:**
**Answer:**
1. Substitute: $\frac{2\sin^2\theta + 2\sin\theta\cos\theta}{2\cos^2\theta + 2\sin\theta\cos\theta}$.
2. Factor numerator ($2\sin\theta(\sin\theta + \cos\theta)$) and denominator ($2\cos\theta(\cos\theta + \sin\theta)$).
3. Cancel common factor $(\sin\theta + \cos\theta)$ to get $\frac{\sin\theta}{\cos\theta} = \tan\theta$.
