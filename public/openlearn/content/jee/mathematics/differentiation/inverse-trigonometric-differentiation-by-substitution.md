# Inverse Trigonometric Differentiation by Substitution

## Introduction

Differentiating an inverse trigonometric function directly using the chain rule often leads to messy fractions, nested square roots, and heavy algebra. For example, differentiating $\sin^{-1}\left(\frac{2x}{1+x^2}\right)$ or $\sin^2\left(\cot^{-1}\sqrt{\frac{1+x}{1-x}}\right)$ straight away requires applying the chain rule inside a quotient rule inside a square root.

Think of **trigonometric substitution** as putting on the right pair of glasses before reading fine print: by choosing a trigonometric expression for $x$ (such as $x = \tan\theta$ or $x = \cos 2\theta$), a complicated algebraic fraction collapses into a standard trigonometric identity like $\sin 2\theta$, $\cos 2\theta$, or $\cot\theta$. Once the inverse function cancels the trigonometric function, you are left with a simple expression whose derivative takes one or two lines.

Before starting, you should be comfortable with:
- Standard derivatives of inverse trigonometric functions ($\sin^{-1} x$, $\cos^{-1} x$, $\tan^{-1} x$, $\cot^{-1} x$, $\sec^{-1} x$, $\text{cosec}^{-1} x$).
- Basic trigonometric identities ($\sin 2\theta$, $\cos 2\theta$, $\sin 3\theta$, and Pythagorean identities).
- Principal value ranges of inverse trigonometric functions.

---

## Direct Differentiation vs. Elementary Substitution

When you see a derivative involving an inverse trigonometric function, you have two main paths:

1. **Direct Differentiation:** Apply the standard derivative formula for the outer inverse trigonometric function together with the chain rule. This works best when the inner expression is simple (such as $\sin^{-1} x$ or $\tan^{-1}(3x)$).
2. **Elementary Substitution:** Replace $x$ with a carefully chosen trigonometric function of $\theta$ so the inner expression simplifies to a single trigonometric ratio. Then use the principal value branch to remove the inverse function before differentiating.

```mermaid
flowchart TD
    A["Inverse Trigonometric Derivative"] --> B{"Is the inner expression simple?"}
    B -- "Yes (e.g., x or ax)" --> C["Direct Differentiation via Chain Rule"]
    B -- "No (radicals or rational powers)" --> D["Choose Standard Substitution"]
    D --> E["Simplify inside using trig identities"]
    E --> F["Check principal value range of theta"]
    F --> G["Write piecewise simplified form and differentiate"]
```

### Why Principal Value Ranges Matter

Even when a trigonometric identity holds for all angles, $\sin^{-1}(\sin u)$ does not always equal $u$, and $\cos^{-1}(\cos u)$ does not always equal $u$. You must always check which interval the angle $u$ lies in so that the simplified expression stays inside the principal value range:
- $\sin^{-1}(\sin u) = u$ only when $u \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
- $\cos^{-1}(\cos u) = u$ only when $u \in [0, \pi]$.
- $\tan^{-1}(\tan u) = u$ only when $u \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

![Plots of arcsin(x), arccos(x), and arctan(x) with y-axis in multiples of pi](assets/inverse-trig-principal-ranges.webp)
*Figure: Principal value ranges of inverse sine, inverse cosine, and inverse tangent functions.*

### Example 1: Differentiating Inverse Cosine of a Rational Expression (Easy)

Find $\frac{dy}{dx}$ if $y = \cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$ for $x \in (0, 1)$.

**Idea / Strategy:** The denominator $1 + x^2$ matches the form $x^2 + a^2$ with $a = 1$, and $\frac{1-\tan^2\theta}{1+\tan^2\theta} = \cos 2\theta$. Substitute $x = \tan\theta$ and verify that $2\theta$ lies in the principal range $[0, \pi]$ of $\cos^{-1}$.

**Step 1: Set the substitution and find the interval for $\theta$.**
Let $x = \tan\theta$, so $\theta = \tan^{-1} x$. Since $x \in (0, 1)$:

$$
0 < \theta < \frac{\pi}{4}
$$

**Step 2: Simplify the expression inside $\cos^{-1}$.**
Substitute $x = \tan\theta$:

$$
y = \cos^{-1}\left(\frac{1 - \tan^2\theta}{1 + \tan^2\theta}\right) = \cos^{-1}(\cos 2\theta)
$$

**Step 3: Check the principal value branch.**
Since $0 < \theta < \frac{\pi}{4}$, multiplying by $2$ gives:

$$
0 < 2\theta < \frac{\pi}{2}
$$

Because $\left(0, \frac{\pi}{2}\right) \subset [0, \pi]$, we can directly write $\cos^{-1}(\cos 2\theta) = 2\theta$:

$$
y = 2\theta = 2\tan^{-1} x
$$

**Step 4: Differentiate with respect to $x$.**

$$
\frac{dy}{dx} = 2 \cdot \frac{1}{1+x^2} = \frac{2}{1+x^2}
$$

---

### Example 2: Piecewise Simplification and Non-Differentiability of Inverse Sine (Medium)

If $f(x) = \sin^{-1}\left(\frac{2x}{1+x^2}\right)$, find:
(i) $f'(2)$
(ii) $f'\left(\frac{1}{2}\right)$
(iii) $f'(1)$

**Idea / Strategy:** Use $x = \tan\theta$ with $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ to turn $\frac{2x}{1+x^2}$ into $\sin 2\theta$. Because $2\theta \in (-\pi, \pi)$ exceeds the principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ of $\sin^{-1}$, split $f(x)$ into three pieces corresponding to $x > 1$, $-1 \le x \le 1$, and $x < -1$.

**Step 1: Substitute $x = \tan\theta$.**
Let $x = \tan\theta$, where $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$ (so $\theta = \tan^{-1} x$). Then:

$$
y = \sin^{-1}\left(\frac{2\tan\theta}{1+\tan^2\theta}\right) = \sin^{-1}(\sin 2\theta)
$$

Here $2\theta \in (-\pi, \pi)$, which spans three distinct branches of $\sin^{-1}(\sin u)$:

| Condition on $x$ | Condition on $\theta$ | Condition on $2\theta$ | Simplified $\sin^{-1}(\sin 2\theta)$ | Simplified $f(x)$ |
| :--- | :--- | :--- | :--- | :--- |
| $x > 1$ | $\frac{\pi}{4} < \theta < \frac{\pi}{2}$ | $\frac{\pi}{2} < 2\theta < \pi$ | $\pi - 2\theta$ | $\pi - 2\tan^{-1} x$ |
| $-1 \le x \le 1$ | $-\frac{\pi}{4} \le \theta \le \frac{\pi}{4}$ | $-\frac{\pi}{2} \le 2\theta \le \frac{\pi}{2}$ | $2\theta$ | $2\tan^{-1} x$ |
| $x < -1$ | $-\frac{\pi}{2} < \theta < -\frac{\pi}{4}$ | $-\pi < 2\theta < -\frac{\pi}{2}$ | $-(\pi + 2\theta)$ | $-(\pi + 2\tan^{-1} x)$ |

**Step 2: Differentiate each open interval.**
Differentiating $f(x)$ on the open intervals $x > 1$, $-1 < x < 1$, and $x < -1$:

$$
f'(x) = \begin{cases} -\dfrac{2}{1+x^2}, & x > 1 \\ \dfrac{2}{1+x^2}, & -1 < x < 1 \\ -\dfrac{2}{1+x^2}, & x < -1 \end{cases}
$$

**Step 3: Evaluate the three requested derivatives.**
- **(i) At $x = 2$:** Since $2 > 1$, use the first branch:

$$
f'(2) = -\frac{2}{1+2^2} = -\frac{2}{5}
$$

- **(ii) At $x = \frac{1}{2}$:** Since $-1 < \frac{1}{2} < 1$, use the middle branch:

$$
f'\left(\frac{1}{2}\right) = \frac{2}{1+\left(\frac{1}{2}\right)^2} = \frac{2}{\frac{5}{4}} = \frac{8}{5}
$$

- **(iii) At $x = 1$:** Compare the right-hand derivative and left-hand derivative at $x = 1$:

$$
f'(1^+) = \lim_{x \to 1^+} \left(-\frac{2}{1+x^2}\right) = -\frac{2}{1+1} = -1
$$

$$
f'(1^-) = \lim_{x \to 1^-} \left(\frac{2}{1+x^2}\right) = \frac{2}{1+1} = +1
$$

Since $f'(1^+) \ne f'(1^-)$, **$f'(1)$ does not exist**.

---

## The 7 Standard Substitutions for Inverse Trigonometric Expressions

Each algebraic pattern below pairs naturally with a trigonometric identity that removes the square root or rational expression:

1. **Terms of the form $x^2 + a^2$ or $\sqrt{x^2 + a^2}$:**
   Put $x = a\tan\theta$ or $x = a\cot\theta$.
   *Why it works:* $a^2\tan^2\theta + a^2 = a^2\sec^2\theta$, and $a^2\cot^2\theta + a^2 = a^2\text{cosec}^2\theta$.

2. **Terms of the form $x^2 - a^2$ or $\sqrt{x^2 - a^2}$:**
   Put $x = a\sec\theta$ or $x = a\text{cosec}\theta$.
   *Why it works:* $a^2\sec^2\theta - a^2 = a^2\tan^2\theta$, and $a^2\text{cosec}^2\theta - a^2 = a^2\cot^2\theta$.

3. **Terms of the form $a^2 - x^2$ or $\sqrt{a^2 - x^2}$:**
   Put $x = a\sin\theta$ or $x = a\cos\theta$.
   *Why it works:* $a^2 - a^2\sin^2\theta = a^2\cos^2\theta$, and $a^2 - a^2\cos^2\theta = a^2\sin^2\theta$.

4. **Both $\sqrt{a+x}$ and $\sqrt{a-x}$ present:**
   Put $x = a\cos 2\theta$.
   *Why it works:* $a + a\cos 2\theta = 2a\cos^2\theta$ and $a - a\cos 2\theta = 2a\sin^2\theta$, so both radicals simplify simultaneously.

5. **Expressions of the form $\sqrt{(x-a)(b-x)}$ or $\sqrt{\frac{x-a}{b-x}}$:**
   Put $x = a\cos^2\theta + b\sin^2\theta$.
   *Why it works:* $x - a = (b-a)\sin^2\theta$ and $b - x = (b-a)\cos^2\theta$, turning the product or ratio into perfect squares.

6. **Expressions of the form $\sqrt{(x-a)(x-b)}$ or $\sqrt{\frac{x-a}{x-b}}$:**
   Put $x = a\sec^2\theta - b\tan^2\theta$.
   *Why it works:* Using $\sec^2\theta - 1 = \tan^2\theta$, we get $x - a = (a-b)\tan^2\theta$ and $x - b = (a-b)\sec^2\theta$.

7. **Expressions of the form $\left(\sqrt{x^2+a^2} \pm x\right)^n$ or $\left(x \pm \sqrt{x^2-a^2}\right)^n$:**
   Put the expression inside the bracket equal to $t$.
   *Why it works:* Rationalizing or differentiating the bracket expression $t$ directly relates $\frac{dt}{dx}$ to $\frac{t}{\sqrt{x^2 \pm a^2}}$, bypassing high-power chain rules.

### Example 3: Simplifying a Nested Radical with $\sqrt{1+x}$ and $\sqrt{1-x}$ (Medium)

Find $\frac{d}{dx}\left\{\sin^2\left(\cot^{-1}\sqrt{\frac{1+x}{1-x}}\right)\right\}$ for $x \in (-1, 1)$.

**Idea / Strategy:** Both $\sqrt{1+x}$ and $\sqrt{1-x}$ appear in the expression (Standard Substitution 4 with $a = 1$). Put $x = \cos 2\theta$ so the radical collapses to $\cot\theta$.

**Step 1: Choose the substitution and domain for $\theta$.**
Let $y = \sin^2\left(\cot^{-1}\sqrt{\frac{1+x}{1-x}}\right)$. Since $x \in (-1, 1)$, put:

$$
x = \cos 2\theta, \quad \theta \in \left(0, \frac{\pi}{2}\right)
$$

**Step 2: Simplify the radical inside $\cot^{-1}$.**
Using $1 + \cos 2\theta = 2\cos^2\theta$ and $1 - \cos 2\theta = 2\sin^2\theta$:

$$
y = \sin^2\left(\cot^{-1}\sqrt{\frac{1+\cos 2\theta}{1-\cos 2\theta}}\right) = \sin^2\left(\cot^{-1}\sqrt{\frac{2\cos^2\theta}{2\sin^2\theta}}\right)
$$

Since $\theta \in \left(0, \frac{\pi}{2}\right)$, both $\cos\theta > 0$ and $\sin\theta > 0$, so $\sqrt{\cot^2\theta} = \cot\theta$:

$$
y = \sin^2\left(\cot^{-1}(\cot\theta)\right)
$$

**Step 3: Cancel $\cot^{-1}(\cot\theta)$ and express $y$ in terms of $x$.**
Because $\theta \in \left(0, \frac{\pi}{2}\right) \subset (0, \pi)$ (the principal range of $\cot^{-1}$), $\cot^{-1}(\cot\theta) = \theta$:

$$
y = \sin^2\theta = \frac{1 - \cos 2\theta}{2} = \frac{1-x}{2} = \frac{1}{2} - \frac{x}{2}
$$

**Step 4: Differentiate with respect to $x$.**

$$
\frac{dy}{dx} = -\frac{1}{2}
$$

---

### Example 4: Triple-Angle Substitution in a Rational Inverse Sine (JEE Level)

Let $y = \sin^{-1}\left(\frac{3x^4+6x^2-1}{(x^2+1)^3}\right)$. Find $\frac{dy}{dx}$ at $x^2 = \tan 22\frac{1}{2}^\circ$ (for $x > 0$).

**Idea / Strategy:** Rewrite the numerator in powers of $(x^2+1)$ so the fraction splits into $\frac{3}{x^2+1} - \frac{4}{(x^2+1)^3}$. This matches the triple-angle identity $3\sin\theta - 4\sin^3\theta = \sin 3\theta$ under the substitution $\frac{1}{x^2+1} = \sin\theta$.

**Step 1: Rewrite the rational expression.**
Notice that $3(x^2+1)^2 - 4 = 3(x^4 + 2x^2 + 1) - 4 = 3x^4 + 6x^2 - 1$. Therefore:

$$
y = \sin^{-1}\left(\frac{3(x^2+1)^2 - 4}{(x^2+1)^3}\right) = \sin^{-1}\left(\frac{3}{x^2+1} - \frac{4}{(x^2+1)^3}\right)
$$

**Step 2: Apply the substitution.**
Since $x^2 \ge 0$, we have $0 < \frac{1}{x^2+1} \le 1$. Let:

$$
\frac{1}{x^2+1} = \sin\theta, \quad \theta \in \left(0, \frac{\pi}{2}\right]
$$

Then:

$$
y = \sin^{-1}(3\sin\theta - 4\sin^3\theta) = \sin^{-1}(\sin 3\theta)
$$

**Step 3: Determine the active branch of $\sin^{-1}(\sin 3\theta)$.**
For $\theta \in \left(0, \frac{\pi}{2}\right]$, $3\theta \in \left(0, \frac{3\pi}{2}\right]$:

$$
y = \begin{cases} 3\theta, & 3\theta \in \left[0, \dfrac{\pi}{2}\right] \implies \theta \in \left[0, \dfrac{\pi}{6}\right] \\ \pi - 3\theta, & 3\theta \in \left[\dfrac{\pi}{2}, \dfrac{3\pi}{2}\right] \implies \theta \in \left[\dfrac{\pi}{6}, \dfrac{\pi}{2}\right] \end{cases}
$$

Now check the point $x^2 = \tan 22\frac{1}{2}^\circ = \sqrt{2} - 1$:

$$
\sin\theta = \frac{1}{x^2 + 1} = \frac{1}{(\sqrt{2}-1) + 1} = \frac{1}{\sqrt{2}} \implies \theta = \frac{\pi}{4}
$$

Since $\frac{\pi}{4} \in \left[\frac{\pi}{6}, \frac{\pi}{2}\right]$, the active branch is:

$$
y = \pi - 3\theta = \pi - 3\sin^{-1}\left(\frac{1}{x^2+1}\right)
$$

**Step 4: Differentiate and evaluate at $x^2 = \sqrt{2} - 1$.**
Using the chain rule:

$$
\frac{dy}{dx} = -3 \cdot \frac{1}{\sqrt{1 - \left(\frac{1}{x^2+1}\right)^2}} \cdot \left(-\frac{2x}{(x^2+1)^2}\right) = \frac{6x}{(x^2+1)\sqrt{(x^2+1)^2 - 1}}
$$

At $x^2 = \sqrt{2} - 1$, we have $x = \sqrt{\sqrt{2}-1}$ and $x^2 + 1 = \sqrt{2}$, so:

$$
\left.\frac{dy}{dx}\right|_{x^2=\sqrt{2}-1} = \frac{6\sqrt{\sqrt{2}-1}}{\sqrt{2}\sqrt{(\sqrt{2})^2 - 1}} = \frac{6\sqrt{\sqrt{2}-1}}{\sqrt{2}} = 3\sqrt{2(\sqrt{2}-1)} = 3\sqrt{2\sqrt{2}-2}
$$

---

## Quick Formula Summary

| Concept / Expression | Standard Substitution or Formula | Condition / Domain |
| :--- | :--- | :--- |
| $x^2 + a^2$ or $\sqrt{x^2 + a^2}$ | $x = a\tan\theta$ or $a\cot\theta$ | $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ for $\tan\theta$ |
| $x^2 - a^2$ or $\sqrt{x^2 - a^2}$ | $x = a\sec\theta$ or $a\text{cosec}\theta$ | $|x| \ge a$ |
| $a^2 - x^2$ or $\sqrt{a^2 - x^2}$ | $x = a\sin\theta$ or $a\cos\theta$ | $|x| \le a$ |
| Both $\sqrt{a+x}$ and $\sqrt{a-x}$ | $x = a\cos 2\theta$ | $|x| \le a$ |
| $\sqrt{(x-a)(b-x)}$ or $\sqrt{\frac{x-a}{b-x}}$ | $x = a\cos^2\theta + b\sin^2\theta$ | $x$ between $a$ and $b$ |
| $\sqrt{(x-a)(x-b)}$ or $\sqrt{\frac{x-a}{x-b}}$ | $x = a\sec^2\theta - b\tan^2\theta$ | $(x-a)(x-b) \ge 0$ |
| $(\sqrt{x^2+a^2} \pm x)^n$ or $(x \pm \sqrt{x^2-a^2})^n$ | Expression inside bracket $= t$ | Domain of radical |

---

## Common Mistakes and JEE Traps

1. **Ignoring the Principal Value Branch:**
   - **Wrong:** Writing $\sin^{-1}(\sin 2\theta) = 2\theta$ for all $x \in \mathbb{R}$, giving $f'(2) = \frac{2}{1+2^2} = \frac{2}{5}$ for $f(x) = \sin^{-1}\left(\frac{2x}{1+x^2}\right)$.
   - **Right:** For $x > 1$, $2\theta \in \left(\frac{\pi}{2}, \pi\right)$, so $\sin^{-1}(\sin 2\theta) = \pi - 2\theta$ and $f'(2) = -\frac{2}{5}$.

2. **Assuming Differentiability at Branch Boundary Points:**
   - **Wrong:** Plugging $x = 1$ into $\frac{2}{1+x^2}$ to claim $f'(1) = 1$ for $f(x) = \sin^{-1}\left(\frac{2x}{1+x^2}\right)$.
   - **Right:** Check one-sided derivatives at $x = 1$: $f'(1^-) = +1$ while $f'(1^+) = -1$, so $f'(1)$ does not exist.

3. **Dropping Absolute Values When Taking Square Roots:**
   - **Wrong:** Writing $\sqrt{\cot^2\theta} = \cot\theta$ without checking the sign of $\cot\theta$.
   - **Right:** State the interval of $\theta$ (e.g., $\theta \in \left(0, \frac{\pi}{2}\right)$) to justify $\cot\theta > 0$ before removing the square root.

---

## Quick Check (Try It Yourself)

### Question 1
Simplify $y = \cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$ for $x \in (-1, 0)$ and find $\frac{dy}{dx}$.

<details>
<summary>Show Answer & Explanation</summary>

Put $x = \tan\theta$. Since $x \in (-1, 0)$, we have $\theta \in \left(-\frac{\pi}{4}, 0\right)$ and $2\theta \in \left(-\frac{\pi}{2}, 0\right)$.

Because $\cos^{-1}(\cos u) = -u$ for $u \in [-\pi, 0]$:

$$
y = \cos^{-1}(\cos 2\theta) = -2\theta = -2\tan^{-1} x
$$

Differentiating with respect to $x$:

$$
\frac{dy}{dx} = -\frac{2}{1+x^2}
$$

</details>

### Question 2
Which standard substitution should you use to simplify $\sqrt{\frac{x-2}{5-x}}$?

<details>
<summary>Show Answer & Explanation</summary>

Use Standard Substitution 5: for $\sqrt{\frac{x-a}{b-x}}$ with $a = 2$ and $b = 5$, put:

$$
x = 2\cos^2\theta + 5\sin^2\theta
$$

Then $x - 2 = 3\sin^2\theta$ and $5 - x = 3\cos^2\theta$, so the radical simplifies to $|\tan\theta|$.

</details>

### Question 3
For $f(x) = \sin^{-1}\left(\frac{2x}{1+x^2}\right)$, evaluate $f'(-2)$.

<details>
<summary>Show Answer & Explanation</summary>

Since $x = -2 < -1$, $f(x)$ lies on the branch $f(x) = -(\pi + 2\tan^{-1} x)$, where:

$$
f'(x) = -\frac{2}{1+x^2}
$$

Substituting $x = -2$:

$$
f'(-2) = -\frac{2}{1+(-2)^2} = -\frac{2}{5}
$$

</details>

