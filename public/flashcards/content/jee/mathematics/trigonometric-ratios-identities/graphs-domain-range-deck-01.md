---
deckId: "jee-mathematics-trigonometric-ratios-identities-graphs-domain-range-deck-01"
lessonId: "jee-mathematics-trigonometric-ratios-identities-graphs-domain-range"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
title: "Graphs, Domains, Ranges, and Periodicity of Trigonometric Functions - Deck 1"
description: "Comprehensive flashcards covering circular definitions, fundamental periods, domains, ranges, and periodicity properties of the six trigonometric functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-functions, circular-definition, domain, range]
- **Source:** lesson-introduction

**Front:**
What is the fundamental circular definition of $\sin\theta$ and $\cos\theta$ for a point $P(x, y)$ on a circle of radius $r$?

**Hint:**
Think about the coordinates of point $P$ relative to the radius vector of length $r$.

**Solution:**
**Answer:** $\sin\theta = \frac{y}{r}$ and $\cos\theta = \frac{x}{r}$, where $r = \sqrt{x^2 + y^2}$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [periodicity, sine, cosine, fundamental-period]
- **Source:** lesson-circular-definitions-and-periodicity

**Front:**
What is the fundamental period of $\sin x$ and $\cos x$, and what geometric property of circle revolution explains this?

**Hint:**
How many radians correspond to one complete revolution around the origin?

**Solution:**
**Answer:** The fundamental period is $2\pi$ ($360^\circ$). Adding $2\pi$ brings the terminal ray of point $P(x, y)$ back to the exact same position, so $\sin(2\pi + \theta) = \sin\theta$ and $\cos(2\pi + \theta) = \cos\theta$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [periodicity, tangent, cotangent]
- **Source:** lesson-circular-definitions-and-periodicity

**Front:**
What are the fundamental periods of $\tan x$ and $\cot x$, and how do they differ from sine and cosine?

**Hint:**
Recall how $\tan x = \frac{\sin x}{\cos x}$ behaves after half a revolution ($\pi$ radians).

**Solution:**
**Answer:** The fundamental period of $\tan x$ and $\cot x$ is $\pi$ ($180^\circ$). Unlike sine and cosine which repeat every $2\pi$, tangent and cotangent repeat every $\pi$ because $\tan(x + \pi) = \frac{-\sin x}{-\cos x} = \tan x$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [domain, range, sine, cosine]
- **Source:** lesson-graphs-sine-cosine

**Front:**
State the domain and range of the standard sine function $y = \sin x$ and cosine function $y = \cos x$.

**Hint:**
Can sine or cosine take any real number value for input, and what are their maximum and minimum bounds?

**Solution:**
**Answer:** 
1. Domain: $x \in \mathbb{R}$ for both functions.
2. Range: $y \in [-1, 1]$ for both functions.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [periodicity, large-angles, sine]
- **Source:** example-1-sine-large-angle

**Front:**
Evaluate $\sin\left(\frac{31\pi}{3}\right)$ step-by-step using periodicity.

**Hint:**
Express $\frac{31\pi}{3}$ as an even multiple of $\pi$ plus a remainder in $[0, 2\pi)$.

**Solution:**
**Answer:** 
1. Write $\frac{31\pi}{3} = 10\pi + \frac{\pi}{3} = 5(2\pi) + \frac{\pi}{3}$.
2. Drop the $5$ full revolutions ($10\pi$).
3. $\sin\left(\frac{31\pi}{3}\right) = \sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [periodicity, cotangent, large-angles]
- **Source:** example-2-cotangent-negative-angle

**Front:**
Evaluate $\cot\left(-\frac{15\pi}{4}\right)$ using the periodicity of cotangent.

**Hint:**
Use the $\pi$-periodicity of $\cot x$ by adding a suitable multiple of $\pi$ ($4\pi$) to bring the argument into $[0, \pi)$.

**Solution:**
**Answer:** 
1. Since the period of $\cot x$ is $\pi$, add $4\pi$ to the argument: $-\frac{15\pi}{4} + 4\pi = \frac{\pi}{4}$.
2. $\cot\left(-\frac{15\pi}{4}\right) = \cot\left(\frac{\pi}{4}\right) = 1$.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [tangent, cotangent, domain, vertical-asymptotes]
- **Source:** lesson-graphs-tangent-cotangent

**Front:**
What are the domains and vertical asymptote equations for $y = \tan x$ and $y = \cot x$?

**Hint:**
Look at the denominators in $\tan x = \frac{\sin x}{\cos x}$ and $\cot x = \frac{\cos x}{\sin x}$.

**Solution:**
**Answer:** 
1. For $y = \tan x$: Domain is $\mathbb{R} - \{(2n+1)\frac{\pi}{2} : n \in \mathbb{I}\}$; vertical asymptotes at $x = (2n+1)\frac{\pi}{2}$.
2. For $y = \cot x$: Domain is $\mathbb{R} - \{n\pi : n \in \mathbb{I}\}$; vertical asymptotes at $x = n\pi$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [range, tangent, cotangent, sine, cosine]
- **Source:** lesson-graphs-tangent-cotangent

**Front:**
How do the ranges of $\tan x$ and $\cot x$ differ fundamentally from the ranges of $\sin x$ and $\cos x$?

**Hint:**
Do tangent and cotangent have upper and lower bounds like $[-1, 1]$?

**Solution:**
**Answer:** While $\sin x$ and $\cos x$ are strictly bounded in $[-1, 1]$, both $\tan x$ and $\cot x$ have an unrestricted range of $\mathbb{R} = (-\infty, \infty)$ because they approach $\pm\infty$ near their vertical asymptotes.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [secant, cosecant, domain, range]
- **Source:** lesson-graphs-secant-cosecant

**Front:**
State the domain and range of $y = \sec x$ and $y = \operatorname{cosec} x$.

**Hint:**
Recall that $\sec x = \frac{1}{\cos x}$ and $\operatorname{cosec} x = \frac{1}{\sin x}$, and consider what values their magnitudes cannot take.

**Solution:**
**Answer:** 
1. For $y = \sec x$: Domain is $\mathbb{R} - \{(2n+1)\frac{\pi}{2} : n \in \mathbb{I}\}$; Range is $(-\infty, -1] \cup [1, \infty)$.
2. For $y = \operatorname{cosec} x$: Domain is $\mathbb{R} - \{n\pi : n \in \mathbb{I}\}$; Range is $(-\infty, -1] \cup [1, \infty)$.

---

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, secant, cosecant, open-interval]
- **Source:** lesson-graphs-secant-cosecant

**Front:**
Why is the open interval $(-1, 1)$ completely empty on the graphs of $y = \sec x$ and $y = \operatorname{cosec} x$?

**Hint:**
Since $|\cos x| \le 1$, what does its reciprocal $\frac{1}{|\cos x|}$ evaluate to?

**Solution:**
**Answer:** Because $|\cos x| \le 1$ and $|\sin x| \le 1$ for all real $x$, taking their reciprocals ($\sec x$ and $\operatorname{cosec} x$) forces the magnitude to be greater than or equal to $1$ ($|\sec x| \ge 1$), leaving the strip $(-1, 1)$ completely empty.

---

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [equations, solutions, sine]
- **Source:** example-3-sine-bounded-equation

**Front:**
Find the number of solutions of $(2\sin\theta - 1)(\sin\theta - 2) = 0$ in the interval $(0, \pi)$.

**Hint:**
Set each factor to zero and test against the allowable range of sine.

**Solution:**
**Answer:** 
1. Factor equation: $\sin\theta = \frac{1}{2}$ or $\sin\theta = 2$.
2. $\sin\theta = 2$ has no real solution since $|\sin\theta| \le 1$.
3. For $\sin\theta = \frac{1}{2}$ in $(0, \pi)$, $\theta = 30^\circ$ and $\theta = 150^\circ$.
4. Total number of solutions is $2$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [radians, comparison, sine, cosine]
- **Source:** example-4-radian-comparison

**Front:**
Explain why $\cos 1 - \sin 1 < 0$ (where $1$ denotes $1$ radian).

**Hint:**
Convert $1$ radian to degrees ($\approx 57.2^\circ$) and inspect the relative positions of sine and cosine in $(45^\circ, 90^\circ)$.

**Solution:**
**Answer:** 
1. $1^c \approx 57.2^\circ$, which lies in the interval $\left(\frac{\pi}{4}, \frac{\pi}{2}\right)$.
2. In $\left(45^\circ, 90^\circ\right)$, the sine curve rises above the cosine curve, so $\sin 1 > \cos 1$.
3. Therefore, $\cos 1 - \sin 1 < 0$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [domain-restriction, range, jee-trap]
- **Source:** example-10-domain-restriction-trap

**Front:**
What is the crucial error when simplifying $y = 4\tan x \cos x$ to $y = 4\sin x$ to find its range as $[-4, 4]$?

**Hint:**
Check the original expression's domain before algebraic cancellation.

**Solution:**
**Answer:** 
1. $\tan x = \frac{\sin x}{\cos x}$ requires $\cos x \neq 0$, excluding $x = (2n+1)\frac{\pi}{2}$.
2. At these excluded points, $\sin x = \pm 1$, meaning $y = 4\sin x$ would reach $\pm 4$.
3. Because those points are excluded from the domain, $y$ can never equal $\pm 4$, making the correct range $(-4, 4)$.

---

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [zeros, sine, tangent]
- **Source:** key-properties-multiples-pi

**Front:**
What are the zeros ($x$-intercepts) of $y = \sin x$ and $y = \tan x$ for integer multiples of $\pi$?

**Hint:**
Where do sine and tangent cross the $x$-axis in their fundamental periods?

**Solution:**
**Answer:** 
1. $\sin(n\pi) = 0$ for all $n \in \mathbb{I}$.
2. $\tan(n\pi) = 0$ for all $n \in \mathbb{I}$.

---

## Card 15
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [zeros, cosine, cotangent]
- **Source:** key-properties-multiples-pi

**Front:**
At what angles do $y = \cos x$ and $y = \cot x$ equal zero ($x$-intercepts)?

**Hint:**
Look at odd multiples of $\frac{\pi}{2}$.

**Solution:**
**Answer:** 
1. $\cos\left((2n-1)\frac{\pi}{2}\right) = 0$ for all $n \in \mathbb{I}$.
2. $\cot\left((2n-1)\frac{\pi}{2}\right) = 0$ for all $n \in \mathbb{I}$.

---

## Card 16
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [range, trigonometric-simplification]
- **Source:** example-9-range-cos4-sin4

**Front:**
Find the range of $y = \cos^4 x - \sin^4 x$ for $x \in \mathbb{R}$.

**Hint:**
Factor the expression as a difference of squares and use the double-angle identity for cosine.

**Solution:**
**Answer:** 
1. Factor: $(\cos^2 x - \sin^2 x)(\cos^2 x + \sin^2 x)$.
2. Since $\cos^2 x + \sin^2 x = 1$ and $\cos^2 x - \sin^2 x = \cos 2x$, we get $y = \cos 2x$.
3. As $2x$ spans $\mathbb{R}$, the range of $\cos 2x$ is $[-1, 1]$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cotangent, equation-solving, periodicity]
- **Source:** example-5-cotangent-interval

**Front:**
How many solutions does $\cot\theta = 1$ have in the interval $(-2\pi, 2\pi)$?

**Hint:**
Find solutions in $(0, 2\pi)$ first, then shift backward by the period $\pi$ to cover $(-2\pi, 0)$.

**Solution:**
**Answer:** 
1. In $(0, 2\pi)$, $\cot\theta = 1$ at $\theta = \frac{\pi}{4}$ and $\frac{5\pi}{4}$.
2. Using $\pi$-periodicity, subtract $\pi$ and $2\pi$ to get $\theta = -\frac{3\pi}{4}$ and $-\frac{7\pi}{4}$.
3. All $4$ values lie strictly in $(-2\pi, 2\pi)$, so there are $4$ solutions.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [periodicity, tangent, cotangent, common-mistake]
- **Source:** common-mistakes-jee-traps

**Front:**
What is the most common student error when counting solutions for $\tan x$ or $\cot x$ equations over intervals like $(-2\pi, 2\pi)$?

**Hint:**
What period do students mistakenly apply to tangent and cotangent?

**Solution:**
**Answer:** Students often mistakenly treat the period of $\tan x$ and $\cot x$ as $2\pi$ instead of $\pi$, missing half of the valid roots that occur in each $2\pi$ interval.

---

## Card 19
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cosine, even-multiples, odd-multiples]
- **Source:** key-properties-multiples-pi

**Front:**
What are the exact values of $\cos(2m\pi)$ and $\cos((2m-1)\pi)$ for any integer $m \in \mathbb{I}$?

**Hint:**
Think of even vs. odd multiples of $180^\circ$ on the unit circle.

**Solution:**
**Answer:** 
1. $\cos(2m\pi) = 1$ for even multiples of $\pi$.
2. $\cos((2m-1)\pi) = -1$ for odd multiples of $\pi$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, domain, cosecant]
- **Source:** openlearn-quick-check-1

**Front:**
What is the domain and range of $y = \operatorname{cosec} x$ based on its reciprocal definition?

**Hint:**
Examine where $\sin x = 0$ and what values $1 / \sin x$ cannot assume.

**Solution:**
**Answer:** 
1. Domain: $\mathbb{R} - \{n\pi : n \in \mathbb{I}\}$ (where $\sin x \neq 0$).
2. Range: $(-\infty, -1] \cup [1, \infty)$ (since $|\sin x| \le 1$).
