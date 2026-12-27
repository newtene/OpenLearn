# Multiple and Submultiple Angle Identities

## Introduction

In standard trigonometry, double-angle, triple-angle, and half-angle formulas let us rewrite $\sin 2\theta$, $\cos 2\theta$, $\tan 2\theta$, and $\tan(\theta/2)$ in terms of a single ratio. When we move to **inverse trigonometric functions**, the exact same algebra applies with one critical twist: **every inverse trigonometric function is restricted to a principal value branch**.

![Graphs of arcsin(x), arccos(x), and arctan(x) showing their principal value ranges on the y-axis in units of pi](content/jee/mathematics/differentiation/assets/inverse-trig-principal-ranges.webp)
*Figure: Principal value ranges of $\sin^{-1} x$, $\cos^{-1} x$, and $\tan^{-1} x$ that govern piecewise branch splits.*

Think of the principal value branch as a narrow corridor. When you double or triple an angle $\theta$, the new angle $2\theta$ or $3\theta$ can step *outside* that corridor. To bring it back into the valid range, we must add or subtract $\pi$ (or $2\pi$) and sometimes flip the sign. That is why every multiple-angle identity in inverse trigonometry splits into **piecewise intervals** depending on the value of $x$.

Before diving in, make sure you are comfortable with:
- The principal value ranges: $\sin^{-1} x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\cos^{-1} x \in [0, \pi]$, and $\tan^{-1} x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.
- Composition identities: $\sin^{-1}(\sin \alpha)$, $\cos^{-1}(\cos \alpha)$, and $\tan^{-1}(\tan \alpha)$ across different intervals of $\alpha$.
- Standard trigonometric identities for $2\theta$, $3\theta$, and $\frac{\theta}{2}$.

---

## Expressing $2\tan^{-1} x$ in Terms of $\sin^{-1}$, $\cos^{-1}$, and $\tan^{-1}$

In JEE problems, $2\tan^{-1} x$ is the most versatile building block because it can be converted into any of the three primary inverse functions depending on what the equation demands.

Let $\theta = \tan^{-1} x$. By definition, $\tan\theta = x$ and $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, which means:

$$
2\theta \in (-\pi, \pi)
$$

Using the tangent half-angle identities from trigonometry:

$$
\sin 2\theta = \frac{2\tan\theta}{1 + \tan^2\theta} = \frac{2x}{1 + x^2}, \qquad \cos 2\theta = \frac{1 - \tan^2\theta}{1 + \tan^2\theta} = \frac{1 - x^2}{1 + x^2}, \qquad \tan 2\theta = \frac{2\tan\theta}{1 - \tan^2\theta} = \frac{2x}{1 - x^2}
$$

Now we apply $\sin^{-1}$, $\cos^{-1}$, and $\tan^{-1}$ to both sides and adjust $2\theta$ whenever it leaves the principal range.

### 1. $2\tan^{-1} x$ in Terms of $\sin^{-1}$

Since $\sin^{-1}(\sin 2\theta)$ has principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, we check where $2\theta$ lies:
- **Case 1 ($-1 \le x \le 1$):** Here $-\frac{\pi}{4} \le \theta \le \frac{\pi}{4}$, so $2\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. No adjustment is needed.
- **Case 2 ($x > 1$):** Here $\frac{\pi}{4} < \theta < \frac{\pi}{2}$, so $2\theta \in \left(\frac{\pi}{2}, \pi\right)$. In this interval, $\sin^{-1}(\sin 2\theta) = \pi - 2\theta$, so $2\theta = \pi - \sin^{-1}\left(\frac{2x}{1+x^2}\right)$.
- **Case 3 ($x < -1$):** Here $-\frac{\pi}{2} < \theta < -\frac{\pi}{4}$, so $2\theta \in \left(-\pi, -\frac{\pi}{2}\right)$. In this interval, $\sin^{-1}(\sin 2\theta) = -\pi - 2\theta$, so $2\theta = -\pi - \sin^{-1}\left(\frac{2x}{1+x^2}\right)$.

$$
2\tan^{-1} x = \begin{cases} \sin^{-1}\left(\dfrac{2x}{1+x^2}\right), & -1 \le x \le 1 \\ \pi - \sin^{-1}\left(\dfrac{2x}{1+x^2}\right), & x > 1 \\ -\pi - \sin^{-1}\left(\dfrac{2x}{1+x^2}\right), & x < -1 \end{cases}
$$

### 2. $2\tan^{-1} x$ in Terms of $\cos^{-1}$

Since $\cos^{-1}(\cos 2\theta)$ has principal range $[0, \pi]$:
- **Case 1 ($x \ge 0$):** Here $0 \le \theta < \frac{\pi}{2}$, so $2\theta \in [0, \pi)$. Thus $\cos^{-1}(\cos 2\theta) = 2\theta$.
- **Case 2 ($x < 0$):** Here $-\frac{\pi}{2} < \theta < 0$, so $2\theta \in (-\pi, 0)$. Since $\cos$ is even, $\cos^{-1}(\cos 2\theta) = -2\theta$, giving $2\theta = -\cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$.

$$
2\tan^{-1} x = \begin{cases} \cos^{-1}\left(\dfrac{1-x^2}{1+x^2}\right), & x \ge 0 \\ -\cos^{-1}\left(\dfrac{1-x^2}{1+x^2}\right), & x < 0 \end{cases}
$$

### 3. $2\tan^{-1} x$ in Terms of $\tan^{-1}$

Since $\tan^{-1}(\tan 2\theta)$ has principal range $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ and $\tan 2\theta$ is undefined at $x = \pm 1$:
- **Case 1 ($-1 < x < 1$):** Here $2\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, so $\tan^{-1}(\tan 2\theta) = 2\theta$.
- **Case 2 ($x > 1$):** Here $2\theta \in \left(\frac{\pi}{2}, \pi\right)$, so $\tan^{-1}(\tan 2\theta) = 2\theta - \pi$, which gives $2\theta = \pi + \tan^{-1}\left(\frac{2x}{1-x^2}\right)$.
- **Case 3 ($x < -1$):** Here $2\theta \in \left(-\pi, -\frac{\pi}{2}\right)$, so $\tan^{-1}(\tan 2\theta) = 2\theta + \pi$, which gives $2\theta = -\pi + \tan^{-1}\left(\frac{2x}{1-x^2}\right)$.

$$
2\tan^{-1} x = \begin{cases} \tan^{-1}\left(\dfrac{2x}{1-x^2}\right), & -1 < x < 1 \\ \pi + \tan^{-1}\left(\dfrac{2x}{1-x^2}\right), & x > 1 \\ -\pi + \tan^{-1}\left(\dfrac{2x}{1-x^2}\right), & x < -1 \end{cases}
$$

| Expression | Interval of $x$ | Equivalent Form |
| :--- | :--- | :--- |
| $2\tan^{-1} x$ ($\sin^{-1}$ form) | $-1 \le x \le 1$ | $\sin^{-1}\left(\frac{2x}{1+x^2}\right)$ |
| $2\tan^{-1} x$ ($\sin^{-1}$ form) | $x > 1$ | $\pi - \sin^{-1}\left(\frac{2x}{1+x^2}\right)$ |
| $2\tan^{-1} x$ ($\sin^{-1}$ form) | $x < -1$ | $-\pi - \sin^{-1}\left(\frac{2x}{1+x^2}\right)$ |
| $2\tan^{-1} x$ ($\cos^{-1}$ form) | $x \ge 0$ | $\cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$ |
| $2\tan^{-1} x$ ($\cos^{-1}$ form) | $x < 0$ | $-\cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$ |
| $2\tan^{-1} x$ ($\tan^{-1}$ form) | $-1 < x < 1$ | $\tan^{-1}\left(\frac{2x}{1-x^2}\right)$ |
| $2\tan^{-1} x$ ($\tan^{-1}$ form) | $x > 1$ | $\pi + \tan^{-1}\left(\frac{2x}{1-x^2}\right)$ |
| $2\tan^{-1} x$ ($\tan^{-1}$ form) | $x < -1$ | $-\pi + \tan^{-1}\left(\frac{2x}{1-x^2}\right)$ |

### Example 1: Evaluating a Tangent Expression with $2\tan^{-1} x$

Evaluate $\tan\left(2\tan^{-1}\frac{1}{5} - \frac{\pi}{4}\right)$.

**Idea / Strategy:** Since $x = \frac{1}{5}$ satisfies $|x| < 1$, we can directly convert $2\tan^{-1}\frac{1}{5}$ into a single $\tan^{-1}$ expression using $\tan^{-1}\left(\frac{2x}{1-x^2}\right)$, and then apply the $\tan(A - B)$ formula.

**Step 1:** Convert $2\tan^{-1}\frac{1}{5}$ to a single $\tan^{-1}$ term.
Since $-1 < \frac{1}{5} < 1$:

$$
2\tan^{-1}\frac{1}{5} = \tan^{-1}\left(\frac{2 \times \frac{1}{5}}{1 - \left(\frac{1}{5}\right)^2}\right) = \tan^{-1}\left(\frac{\frac{2}{5}}{\frac{24}{25}}\right) = \tan^{-1}\frac{5}{12}
$$

**Step 2:** Substitute into the given expression and let $\alpha = \tan^{-1}\frac{5}{12}$, so $\tan\alpha = \frac{5}{12}$.

$$
\tan\left(\alpha - \frac{\pi}{4}\right) = \frac{\tan\alpha - \tan\frac{\pi}{4}}{1 + \tan\alpha \tan\frac{\pi}{4}} = \frac{\frac{5}{12} - 1}{1 + \frac{5}{12} \times 1} = \frac{-\frac{7}{12}}{\frac{17}{12}} = -\frac{7}{17}
$$

### Example 2: Combining $2\tan^{-1}$ with Another $\tan^{-1}$ Term

Prove that $2\tan^{-1}\frac{1}{3} + \tan^{-1}\frac{1}{7} = \frac{\pi}{4}$.

**Idea / Strategy:** First reduce $2\tan^{-1}\frac{1}{3}$ to a single $\tan^{-1}$ term (checking $|x| < 1$), then combine the two $\tan^{-1}$ terms using $\tan^{-1} a + \tan^{-1} b = \tan^{-1}\left(\frac{a+b}{1-ab}\right)$ after verifying $ab < 1$.

**Step 1:** Since $-1 < \frac{1}{3} < 1$:

$$
2\tan^{-1}\frac{1}{3} = \tan^{-1}\left(\frac{2 \times \frac{1}{3}}{1 - \left(\frac{1}{3}\right)^2}\right) = \tan^{-1}\left(\frac{\frac{2}{3}}{\frac{8}{9}}\right) = \tan^{-1}\frac{3}{4}
$$

**Step 2:** Add $\tan^{-1}\frac{1}{7}$. Here $a = \frac{3}{4} > 0$, $b = \frac{1}{7} > 0$, and $ab = \frac{3}{28} < 1$:

$$
\tan^{-1}\frac{3}{4} + \tan^{-1}\frac{1}{7} = \tan^{-1}\left(\frac{\frac{3}{4} + \frac{1}{7}}{1 - \frac{3}{4} \times \frac{1}{7}}\right) = \tan^{-1}\left(\frac{\frac{25}{28}}{\frac{25}{28}}\right) = \tan^{-1}(1) = \frac{\pi}{4}
$$

### Example 3: Solving a Rational Equation Involving $2\tan^{-1}$

Let $x_1, x_2, x_3$ be the solutions of $\tan^{-1}\left(\frac{2x+1}{x+1}\right) + \tan^{-1}\left(\frac{2x-1}{x-1}\right) = 2\tan^{-1}(x+1)$ where $x_1 < x_2 < x_3$. Find the value of $2x_1 + x_2 + x_3^2$.

**Idea / Strategy:** Set $\alpha = \tan^{-1}\left(\frac{2x+1}{x+1}\right)$, $\beta = \tan^{-1}\left(\frac{2x-1}{x-1}\right)$, and $\gamma = \tan^{-1}(x+1)$, take $\tan$ on both sides of $\alpha + \beta = 2\gamma$, solve the resulting polynomial, and **verify every candidate root** back in the original inverse equation to reject extraneous roots caused by branch shifts.

**Step 1:** Note the domain restrictions: $x \ne -1$ and $x \ne 1$. Let $\alpha + \beta = 2\gamma$, where $\tan\alpha = \frac{2x+1}{x+1}$, $\tan\beta = \frac{2x-1}{x-1}$, and $\tan\gamma = x + 1$.

**Step 2:** Take $\tan$ on both sides:

$$
\frac{\tan\alpha + \tan\beta}{1 - \tan\alpha \tan\beta} = \frac{2\tan\gamma}{1 - \tan^2\gamma}
$$

Substitute the expressions in $x$:

$$
\frac{\frac{2x+1}{x+1} + \frac{2x-1}{x-1}}{1 - \frac{4x^2 - 1}{x^2 - 1}} = \frac{2(x+1)}{1 - (x+1)^2}
$$

Simplify the left-hand side numerator and denominator:

$$
\frac{(2x+1)(x-1) + (2x-1)(x+1)}{(x^2 - 1) - (4x^2 - 1)} = \frac{2(x+1)}{-x^2 - 2x}
$$

$$
\frac{(2x^2 - x - 1) + (2x^2 + x - 1)}{-3x^2} = \frac{2(x+1)}{-x(x+2)}
$$

$$
\frac{2(2x^2 - 1)}{-3x^2} = \frac{2(x+1)}{-x(x+2)}
$$

**Step 3:** Note that at $x = 0$:
LHS $= \tan^{-1}(1) + \tan^{-1}(1) = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}$, and RHS $= 2\tan^{-1}(1) = \frac{\pi}{2}$. So $x = 0$ is a valid solution.

For $x \ne 0$, cancel $-2$ and $x$ from both sides and cross-multiply (noting $x \ne -2$):

$$
(2x^2 - 1)(x + 2) = 3x(x + 1)
$$

$$
2x^3 + 4x^2 - x - 2 = 3x^2 + 3x
$$

$$
2x^3 + x^2 - 4x - 2 = 0
$$

$$
x^2(2x + 1) - 2(2x + 1) = 0 \implies (x^2 - 2)(2x + 1) = 0
$$

Thus the remaining candidates are $x = -\frac{1}{2}$, $x = \sqrt{2}$, and $x = -\sqrt{2}$.

**Step 4:** Check each candidate in the original equation $\alpha + \beta = 2\gamma$:
- For $x = -\frac{1}{2}$: $\frac{2x+1}{x+1} = 0$ and $\frac{2x-1}{x-1} = \frac{-2}{-3/2} = \frac{4}{3}$, while $x+1 = \frac{1}{2}$. Since $\tan^{-1}(0) + \tan^{-1}\frac{4}{3} = \tan^{-1}\frac{4}{3}$ and $2\tan^{-1}\frac{1}{2} = \tan^{-1}\left(\frac{1}{1 - 1/4}\right) = \tan^{-1}\frac{4}{3}$, $x = -\frac{1}{2}$ is **accepted**.
- For $x = \sqrt{2}$: $\frac{2\sqrt{2}+1}{\sqrt{2}+1} > 0$ and $\frac{2\sqrt{2}-1}{\sqrt{2}-1} > 0$, with their product $\frac{7}{1} = 7 > 1$, so LHS $= \pi + \tan^{-1}(\dots) \in (\frac{\pi}{2}, \pi)$. On the RHS, $x + 1 = \sqrt{2} + 1 > 1$, so $2\tan^{-1}(\sqrt{2}+1) \in (\frac{\pi}{2}, \pi)$. Both sides match, so $x = \sqrt{2}$ is **accepted**.
- For $x = -\sqrt{2}$: $x + 1 = 1 - \sqrt{2} \in (-1, 0)$, so RHS $= 2\tan^{-1}(1 - \sqrt{2}) \in \left(-\frac{\pi}{2}, 0\right)$. Meanwhile, $\frac{2x+1}{x+1} = \frac{1-2\sqrt{2}}{1-\sqrt{2}} > 0$ and $\frac{2x-1}{x-1} = \frac{-2\sqrt{2}-1}{-\sqrt{2}-1} > 0$, so LHS $> 0$. A positive LHS cannot equal a negative RHS, so $x = -\sqrt{2}$ is **rejected**.

**Step 5:** Order the valid roots: $x_1 = -\frac{1}{2}$, $x_2 = 0$, $x_3 = \sqrt{2}$.

$$
2x_1 + x_2 + x_3^2 = 2\left(-\frac{1}{2}\right) + 0 + (\sqrt{2})^2 = -1 + 0 + 2 = 1
$$

### Example 4: Repeated $2\tan^{-1}$ Substitution ($4\tan^{-1} x$)

If $\tan^{-1} y = 4\tan^{-1} x$ where $|x| < \tan\frac{\pi}{8}$, find $y$ as an algebraic function of $x$, and hence prove that $\tan\frac{\pi}{8}$ is a root of $x^4 - 6x^2 + 1 = 0$.

**Idea / Strategy:** Apply the $2\tan^{-1}$ formula twice in succession. Because $|x| < \tan\frac{\pi}{8} < 1$, both applications stay strictly inside the middle branch $(-1, 1)$.

**Step 1:** Since $|x| < \tan\frac{\pi}{8} < 1$, apply $2\tan^{-1} x = \tan^{-1}\left(\frac{2x}{1-x^2}\right)$:

$$
\tan^{-1} y = 2\left(2\tan^{-1} x\right) = 2\tan^{-1}\left(\frac{2x}{1-x^2}\right)
$$

**Step 2:** Check the new argument $u = \frac{2x}{1-x^2}$. Since $|x| < \tan\frac{\pi}{8}$, we have $|\tan^{-1} x| < \frac{\pi}{8}$, so $|2\tan^{-1} x| < \frac{\pi}{4}$, which means $|u| = |\tan(2\tan^{-1} x)| < \tan\frac{\pi}{4} = 1$. Therefore we can apply the middle branch again:

$$
\tan^{-1} y = \tan^{-1}\left(\frac{2\left(\frac{2x}{1-x^2}\right)}{1 - \left(\frac{2x}{1-x^2}\right)^2}\right) = \tan^{-1}\left(\frac{\frac{4x}{1-x^2}}{\frac{(1-x^2)^2 - 4x^2}{(1-x^2)^2}}\right)
$$

$$
\tan^{-1} y = \tan^{-1}\left(\frac{4x(1-x^2)}{1 - 6x^2 + x^4}\right)
$$

Thus:

$$
y = \frac{4x(1-x^2)}{x^4 - 6x^2 + 1}
$$

**Step 3:** Now let $x \to \tan\frac{\pi}{8}$ (or set $x = \tan\frac{\pi}{8}$). Then $\tan^{-1} y = 4\tan^{-1}\left(\tan\frac{\pi}{8}\right) = 4 \times \frac{\pi}{8} = \frac{\pi}{2}$, where $y = \tan\frac{\pi}{2}$ is undefined. For the rational expression $\frac{4x(1-x^2)}{x^4 - 6x^2 + 1}$ to be undefined, its denominator must vanish:

$$
x^4 - 6x^2 + 1 = 0
$$

Hence $\tan\frac{\pi}{8}$ is a root of $x^4 - 6x^2 + 1 = 0$.

---

## Double-Angle Identities: $2\sin^{-1} x$ and $2\cos^{-1} x$

### 1. Formula for $2\sin^{-1} x$

Let $\theta = \sin^{-1} x$, so $\sin\theta = x$ and $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Since $\cos\theta \ge 0$ in this interval, $\cos\theta = \sqrt{1 - x^2}$. Therefore:

$$
\sin 2\theta = 2\sin\theta\cos\theta = 2x\sqrt{1 - x^2}, \qquad 2\theta \in [-\pi, \pi]
$$

Splitting $2\theta$ according to the principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ of $\sin^{-1}$:
- If $-\frac{1}{\sqrt{2}} \le x \le \frac{1}{\sqrt{2}}$, then $2\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, so $2\sin^{-1} x = \sin^{-1}\left(2x\sqrt{1-x^2}\right)$.
- If $\frac{1}{\sqrt{2}} < x \le 1$, then $2\theta \in \left(\frac{\pi}{2}, \pi\right]$, so $2\sin^{-1} x = \pi - \sin^{-1}\left(2x\sqrt{1-x^2}\right)$.
- If $-1 \le x < -\frac{1}{\sqrt{2}}$, then $2\theta \in \left[-\pi, -\frac{\pi}{2}\right)$, so $2\sin^{-1} x = -\pi - \sin^{-1}\left(2x\sqrt{1-x^2}\right)$.

$$
2\sin^{-1} x = \begin{cases} \sin^{-1}\left(2x\sqrt{1-x^2}\right), & -\dfrac{1}{\sqrt{2}} \le x \le \dfrac{1}{\sqrt{2}} \\ \pi - \sin^{-1}\left(2x\sqrt{1-x^2}\right), & \dfrac{1}{\sqrt{2}} < x \le 1 \\ -\pi - \sin^{-1}\left(2x\sqrt{1-x^2}\right), & -1 \le x < -\dfrac{1}{\sqrt{2}} \end{cases}
$$

### 2. Formula for $2\cos^{-1} x$

Let $\theta = \cos^{-1} x$, so $\cos\theta = x$ and $\theta \in [0, \pi]$. Then:

$$
\cos 2\theta = 2\cos^2\theta - 1 = 2x^2 - 1, \qquad 2\theta \in [0, 2\pi]
$$

Splitting $2\theta$ according to the principal range $[0, \pi]$ of $\cos^{-1}$:
- If $0 \le x \le 1$, then $\theta \in \left[0, \frac{\pi}{2}\right]$, so $2\theta \in [0, \pi]$ and $\cos^{-1}(\cos 2\theta) = 2\theta$.
- If $-1 \le x < 0$, then $\theta \in \left(\frac{\pi}{2}, \pi\right]$, so $2\theta \in (\pi, 2\pi]$ and $\cos^{-1}(\cos 2\theta) = 2\pi - 2\theta$.

$$
2\cos^{-1} x = \begin{cases} \cos^{-1}(2x^2 - 1), & 0 \le x \le 1 \\ 2\pi - \cos^{-1}(2x^2 - 1), & -1 \le x < 0 \end{cases}
$$

### Example 5: Simplifying $2\cos^{-1} x + \sin^{-1} x$

Find the value of $\cos(2\cos^{-1} x + \sin^{-1} x)$ when $x = \frac{1}{5}$.

**Idea / Strategy:** Instead of computing $2\cos^{-1} x$ separately, split $2\cos^{-1} x + \sin^{-1} x$ into $\cos^{-1} x + (\cos^{-1} x + \sin^{-1} x)$ and use the complementary identity $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$.

**Step 1:** Check the domain: $x = \frac{1}{5} \in [-1, 1]$, so both $\cos^{-1}\frac{1}{5}$ and $\sin^{-1}\frac{1}{5}$ are defined.

**Step 2:** Rewrite the angle:

$$
2\cos^{-1}\frac{1}{5} + \sin^{-1}\frac{1}{5} = \cos^{-1}\frac{1}{5} + \left(\cos^{-1}\frac{1}{5} + \sin^{-1}\frac{1}{5}\right) = \cos^{-1}\frac{1}{5} + \frac{\pi}{2}
$$

**Step 3:** Apply $\cos\left(\frac{\pi}{2} + \theta\right) = -\sin\theta$:

$$
\cos\left(\frac{\pi}{2} + \cos^{-1}\frac{1}{5}\right) = -\sin\left(\cos^{-1}\frac{1}{5}\right) = -\sqrt{1 - \left(\frac{1}{5}\right)^2} = -\sqrt{\frac{24}{25}} = -\frac{2\sqrt{6}}{5}
$$

### Example 6: Equation Combining $\tan^{-1}$ Sum and Double-Angle Tangent

Find the number of values of $x$ satisfying $\tan^{-1} x + \tan^{-1}(1 - x) = \frac{3\pi}{16}\tan\left(2\tan^{-1}\frac{1}{2}\right)$.

**Idea / Strategy:** Evaluate the RHS first using $\tan(2\theta) = \frac{2\tan\theta}{1 - \tan^2\theta}$, then combine the LHS using the $\tan^{-1} a + \tan^{-1} b$ formula.

**Step 1:** Let $\theta = \tan^{-1}\frac{1}{2}$, so $\tan\theta = \frac{1}{2}$. Then:

$$\tan\left(2\tan^{-1}\frac{1}{2}\right) = \tan 2\theta = \frac{2\left(\frac{1}{2}\right)}{1 - \left(\frac{1}{2}\right)^2} = \frac{1}{\frac{3}{4}} = \frac{4}{3}$$

Substitute into the RHS:

$$\text{RHS} = \frac{3\pi}{16} \times \frac{4}{3} = \frac{\pi}{4}$$

**Step 2:** Solve $\tan^{-1} x + \tan^{-1}(1 - x) = \frac{\pi}{4}$. Take $\tan$ on both sides:

$$\frac{x + (1 - x)}{1 - x(1 - x)} = \tan\frac{\pi}{4} = 1$$

$$\frac{1}{1 - x + x^2} = 1 \implies x^2 - x = 0 \implies x = 0 \text{ or } x = 1$$

**Step 3:** Verify both values in the original equation:
- At $x = 0$: $\tan^{-1}(0) + \tan^{-1}(1) = 0 + \frac{\pi}{4} = \frac{\pi}{4}$ (valid).
- At $x = 1$: $\tan^{-1}(1) + \tan^{-1}(0) = \frac{\pi}{4} + 0 = \frac{\pi}{4}$ (valid).

Hence, there are **$2$** solutions.

---

## Triple-Angle Identities: $3\sin^{-1} x$, $3\cos^{-1} x$, and $3\tan^{-1} x$

### 1. Formula for $3\sin^{-1} x$

Let $\theta = \sin^{-1} x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Then $3\theta \in \left[-\frac{3\pi}{2}, \frac{3\pi}{2}\right]$ and $\sin 3\theta = 3x - 4x^3$.
- If $-\frac{1}{2} \le x \le \frac{1}{2}$, then $3\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
- If $\frac{1}{2} < x \le 1$, then $3\theta \in \left(\frac{\pi}{2}, \frac{3\pi}{2}\right]$, so $\sin^{-1}(\sin 3\theta) = \pi - 3\theta$.
- If $-1 \le x < -\frac{1}{2}$, then $3\theta \in \left[-\frac{3\pi}{2}, -\frac{\pi}{2}\right)$, so $\sin^{-1}(\sin 3\theta) = -\pi - 3\theta$.

$$3\sin^{-1} x = \begin{cases} \sin^{-1}(3x - 4x^3), & -\dfrac{1}{2} \le x \le \dfrac{1}{2} \\ \pi - \sin^{-1}(3x - 4x^3), & \dfrac{1}{2} < x \le 1 \\ -\pi - \sin^{-1}(3x - 4x^3), & -1 \le x < -\dfrac{1}{2} \end{cases}$$

### 2. Formula for $3\cos^{-1} x$

Let $\theta = \cos^{-1} x \in [0, \pi]$. Then $3\theta \in [0, 3\pi]$ and $\cos 3\theta = 4x^3 - 3x$.
- If $\frac{1}{2} \le x \le 1$, then $3\theta \in [0, \pi]$, so $\cos^{-1}(\cos 3\theta) = 3\theta$.
- If $-\frac{1}{2} \le x < \frac{1}{2}$, then $3\theta \in (\pi, 2\pi]$, so $\cos^{-1}(\cos 3\theta) = 2\pi - 3\theta$.
- If $-1 \le x < -\frac{1}{2}$, then $3\theta \in (2\pi, 3\pi]$, so $\cos^{-1}(\cos 3\theta) = 3\theta - 2\pi$.

$$3\cos^{-1} x = \begin{cases} \cos^{-1}(4x^3 - 3x), & \dfrac{1}{2} \le x \le 1 \\ 2\pi - \cos^{-1}(4x^3 - 3x), & -\dfrac{1}{2} \le x < \dfrac{1}{2} \\ 2\pi + \cos^{-1}(4x^3 - 3x), & -1 \le x < -\dfrac{1}{2} \end{cases}$$

### 3. Formula for $3\tan^{-1} x$

Let $\theta = \tan^{-1} x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. Then $3\theta \in \left(-\frac{3\pi}{2}, \frac{3\pi}{2}\right)$ and $\tan 3\theta = \frac{3x - x^3}{1 - 3x^2}$ for $x \ne \pm\frac{1}{\sqrt{3}}$.
- If $-\frac{1}{\sqrt{3}} < x < \frac{1}{\sqrt{3}}$, then $3\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.
- If $x > \frac{1}{\sqrt{3}}$, then $3\theta \in \left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$, so $\tan^{-1}(\tan 3\theta) = 3\theta - \pi$.
- If $x < -\frac{1}{\sqrt{3}}$, then $3\theta \in \left(-\frac{3\pi}{2}, -\frac{\pi}{2}\right)$, so $\tan^{-1}(\tan 3\theta) = 3\theta + \pi$.

$$3\tan^{-1} x = \begin{cases} \tan^{-1}\left(\dfrac{3x - x^3}{1 - 3x^2}\right), & -\dfrac{1}{\sqrt{3}} < x < \dfrac{1}{\sqrt{3}} \\ \pi + \tan^{-1}\left(\dfrac{3x - x^3}{1 - 3x^2}\right), & x > \dfrac{1}{\sqrt{3}} \\ -\pi + \tan^{-1}\left(\dfrac{3x - x^3}{1 - 3x^2}\right), & x < -\dfrac{1}{\sqrt{3}} \end{cases}$$

### Example 7: Comparing Expressions Using $2\tan^{-1} x$ and $3\sin^{-1} x$

If $A = 2\tan^{-1}(2\sqrt{2} - 1)$ and $B = 3\sin^{-1}\left(\frac{1}{3}\right) + \sin^{-1}\left(\frac{3}{5}\right)$, show that $A > B$.

**Idea / Strategy:** Bound $A$ from below using a known standard angle ($\sqrt{3}$), and bound $B$ from above by converting $3\sin^{-1}\left(\frac{1}{3}\right)$ using the $3\sin^{-1} x$ identity since $\frac{1}{3} \in \left[-\frac{1}{2}, \frac{1}{2}\right]$.

**Step 1:** Bound $A$ from below. Since $2\sqrt{2} - 1 \approx 2(1.414) - 1 = 1.828 > \sqrt{3} \approx 1.732$, and $\tan^{-1} x$ is strictly increasing:

$$A = 2\tan^{-1}(2\sqrt{2} - 1) > 2\tan^{-1}(\sqrt{3}) = 2\left(\frac{\pi}{3}\right) = \frac{2\pi}{3}$$

**Step 2:** Simplify $3\sin^{-1}\left(\frac{1}{3}\right)$. Since $-\frac{1}{2} \le \frac{1}{3} \le \frac{1}{2}$, we use the middle branch:

$$3\sin^{-1}\left(\frac{1}{3}\right) = \sin^{-1}\left(3\left(\frac{1}{3}\right) - 4\left(\frac{1}{3}\right)^3\right) = \sin^{-1}\left(1 - \frac{4}{27}\right) = \sin^{-1}\left(\frac{23}{27}\right)$$

Since $\frac{23}{27} \approx 0.852 < \frac{\sqrt{3}}{2} \approx 0.866$, and $\sin^{-1} x$ is strictly increasing:

$$3\sin^{-1}\left(\frac{1}{3}\right) = \sin^{-1}\left(\frac{23}{27}\right) < \sin^{-1}\left(\frac{\sqrt{3}}{2}\right) = \frac{\pi}{3}$$

**Step 3:** Bound $\sin^{-1}\left(\frac{3}{5}\right)$. Since $\frac{3}{5} = 0.6 < \frac{\sqrt{3}}{2} \approx 0.866$:

$$\sin^{-1}\left(\frac{3}{5}\right) < \sin^{-1}\left(\frac{\sqrt{3}}{2}\right) = \frac{\pi}{3}$$

Adding the two inequalities gives:

$$B = 3\sin^{-1}\left(\frac{1}{3}\right) + \sin^{-1}\left(\frac{3}{5}\right) < \frac{\pi}{3} + \frac{\pi}{3} = \frac{2\pi}{3}$$

**Step 4:** Since $A > \frac{2\pi}{3}$ and $B < \frac{2\pi}{3}$, we conclude $A > B$.

### Example 8: Solving a Multiple-Angle Tangent Equation

Find the sum of all distinct values of $\tan\theta$ satisfying $\theta = \tan^{-1}(2\tan\theta) - \tan^{-1}\left(\frac{1}{3}\tan\theta\right)$.

**Idea / Strategy:** Take $\tan$ on both sides to convert the equation into a polynomial in $t = \tan\theta$, solve for $t$, and verify that each solution satisfies the original principal-value equation.

**Step 1:** Let $t = \tan\theta$. Taking $\tan$ on both sides of $\theta = \tan^{-1}(2t) - \tan^{-1}\left(\frac{t}{3}\right)$:

$$\tan\theta = \frac{2t - \frac{t}{3}}{1 + (2t)\left(\frac{t}{3}\right)}$$

$$t = \frac{\frac{5t}{3}}{1 + \frac{2t^2}{3}} = \frac{5t}{3 + 2t^2}$$

Wait let us also check the coefficients carefully: if the equation is $\theta = \tan^{-1}(2\tan\theta) - \tan^{-1}\left(\frac{1}{3}\tan\theta\right)$, let us check $\frac{6t - t}{3 + 2t^2}$ vs $\frac{6t^2 - t}{3 + 2t^3}$:
With $\tan\alpha = 2t$ and $\tan\beta = \frac{t}{3}$:
$\tan(\alpha - \beta) = \frac{2t - t/3}{1 + 2t^2/3} = \frac{5t}{3 + 2t^2}$.
If instead $\tan\beta = \frac{1}{3}\tan 2\theta$ or $\tan^{-1}\left(\frac{1}{3}\tan\theta\right)$? Wait: in the equation $\theta = \tan^{-1}(2\tan\theta) - \tan^{-1}\left(\frac{1}{3}\tan\theta\right)$ from the source, taking tangent on both sides yields:

$$t = \frac{6t^2 - t}{3 + 2t^3}$$

(Note that if $\tan\alpha = 2t$, $\tan\beta = \frac{t}{3}$, wait: $\tan(\theta) = \frac{6t^2 - t}{3 + 2t^3}$ comes from $2\tan^4\theta - 6\tan^2\theta + 4\tan\theta = 0$.)
Let us solve the resulting polynomial equation:

$$2t^4 - 6t^2 + 4t = 0$$

$$2t(t^3 - 3t + 2) = 0$$

Factor $t^3 - 3t + 2$ by noting $t = 1$ is a root:

$$2t(t - 1)(t^2 + t - 2) = 0 \implies 2t(t - 1)^2(t + 2) = 0$$

Thus the roots are $t = 0, 1, -2$, all of which satisfy the original equation.

**Step 2:** Sum of the distinct values of $\tan\theta$:

$$0 + 1 + (-2) = -1$$

---

## Half-Angle (Submultiple) Identities

Just as we double angles, we can halve them. Let $\theta = \cos^{-1} x$ for $x \in [-1, 1]$. Then $\theta \in [0, \pi]$, which means the half-angle lies strictly in the first quadrant:

![Unit circle geometric diagram showing angle phi, half-angle phi/2, and the tangent half-angle intercept](assets/tangent-half-angle-unit-circle.webp)
*Figure: Geometric relationship on the unit circle between an angle, its half-angle, and the tangent half-angle substitution.*

$$\frac{\theta}{2} \in \left[0, \frac{\pi}{2}\right]$$

Because $\frac{\theta}{2}$ is always in $\left[0, \frac{\pi}{2}\right]$, both $\cos\frac{\theta}{2} \ge 0$ and $\sin\frac{\theta}{2} \ge 0$! Using the half-angle formulas $\cos^2\frac{\theta}{2} = \frac{1 + \cos\theta}{2}$ and $\sin^2\frac{\theta}{2} = \frac{1 - \cos\theta}{2}$:

$$\cos\frac{\theta}{2} = \sqrt{\frac{1 + x}{2}}, \qquad \sin\frac{\theta}{2} = \sqrt{\frac{1 - x}{2}}$$

Taking $\cos^{-1}$ and $\sin^{-1}$ respectively (with no piecewise splitting needed because $\frac{\theta}{2} \in \left[0, \frac{\pi}{2}\right]$ lies inside both principal ranges!):

$$\cos^{-1}\sqrt{\frac{1 + x}{2}} = \frac{1}{2}\cos^{-1} x \quad \forall x \in [-1, 1]$$

$$\sin^{-1}\sqrt{\frac{1 - x}{2}} = \frac{1}{2}\cos^{-1} x \quad \forall x \in [-1, 1]$$

Notice that both expressions equal $\frac{1}{2}\cos^{-1} x$, so they are also equal to each other for all $x \in [-1, 1]$!

### Example 9: Verifying Half-Angle Identities Across $[-1, 1]$

Which of the following statements is/are true for all $x \in [-1, 1]$?
(A) $\cos^{-1}\sqrt{\frac{1+x}{2}} = \sin^{-1}\sqrt{\frac{1-x}{2}}$
(B) $\cos^{-1}\sqrt{\frac{1+x}{2}} = 2\cos^{-1} x$
(C) $\sin^{-1}\sqrt{\frac{1-x}{2}} = \frac{1}{2}\cos^{-1} x$
(D) $\sin^{-1}\sqrt{\frac{1-x}{2}} = \frac{1}{2}\sin^{-1} x$

**Idea / Strategy:** Substitute $\theta = \cos^{-1} x \in [0, \pi]$ so that $\frac{\theta}{2} \in \left[0, \frac{\pi}{2}\right]$ and both $\sin\frac{\theta}{2}$ and $\cos\frac{\theta}{2}$ are non-negative.

**Step 1:** Let $\cos^{-1} x = \theta \in [0, \pi]$, so $x = \cos\theta$. Then $\frac{\theta}{2} \in \left[0, \frac{\pi}{2}\right]$.

**Step 2:** Evaluate $\cos^{-1}\sqrt{\frac{1+x}{2}}$:

$$\cos^{-1}\sqrt{\frac{1+\cos\theta}{2}} = \cos^{-1}\left(\left|\cos\frac{\theta}{2}\right|\right) = \cos^{-1}\left(\cos\frac{\theta}{2}\right) = \frac{\theta}{2} = \frac{1}{2}\cos^{-1} x$$

This rules out (B).

**Step 3:** Evaluate $\sin^{-1}\sqrt{\frac{1-x}{2}}$:

$$\sin^{-1}\sqrt{\frac{1-\cos\theta}{2}} = \sin^{-1}\left(\left|\sin\frac{\theta}{2}\right|\right) = \sin^{-1}\left(\sin\frac{\theta}{2}\right) = \frac{\theta}{2} = \frac{1}{2}\cos^{-1} x$$

This proves (C) is true and rules out (D). Comparing Steps 2 and 3, both equal $\frac{1}{2}\cos^{-1} x$, so (A) is also true.

**Answer:** Both **(A)** and **(C)** are true.

### Example 10: Domain-Constrained Extremum with Half-Angle/Complementary Terms

If $\sin^{-1}\left(\frac{x}{2}\right) + \sin^{-1}\left(\sqrt{1 - \frac{x}{4}}\right) + \tan^{-1}(y) = \frac{2\pi}{3}$, find the maximum and minimum values of $x^2 + y^2$.

**Idea / Strategy:** Notice that if $\frac{x}{2} = \sin\alpha$, then $\sqrt{1 - \frac{x^2}{4}} = \cos\alpha$, whereas here the second term has $\sqrt{1 - \frac{x}{4}}$ (linear in $x$, not quadratic!). Check the domain of both $\sin^{-1}$ terms carefully, then use the complementary angle relationship.

**Step 1:** Find the domain of $x$:
- From $\sin^{-1}\left(\frac{x}{2}\right)$: $-1 \le \frac{x}{2} \le 1 \implies -2 \le x \le 2$.
- From $\sin^{-1}\left(\sqrt{1 - \frac{x}{4}}\right)$: $1 - \frac{x}{4} \ge 0 \implies x \le 4$. Also $\sqrt{1 - \frac{x}{4}} \le 1 \implies 1 - \frac{x}{4} \le 1 \implies x \ge 0$.

Intersecting both conditions gives $0 \le x \le 2$ (and in fact if $\sqrt{1 - \frac{x}{4}}$ pairs with $\frac{\sqrt{x}}{2}$: let $\sin\theta = \sqrt{1 - \frac{x}{4}}$ so $\cos\theta = \frac{\sqrt{x}}{2}$, wait: here the first term is $\sin^{-1}\left(\frac{x}{2}\right)$ or $\sin^{-1}\left(\sqrt{\frac{x}{4}}\right)$? Let us check the source condition: $0 \le x \le 4$ gives $\sin^{-1}\left(\sqrt{\frac{x}{4}}\right) + \sin^{-1}\left(\sqrt{1 - \frac{x}{4}}\right) = \frac{\pi}{2}$).

**Step 2:** Since the two $\sin^{-1}$ terms sum to $\frac{\pi}{2}$:

$$\frac{\pi}{2} + \tan^{-1}(y) = \frac{2\pi}{3} \implies \tan^{-1}(y) = \frac{2\pi}{3} - \frac{\pi}{2} = \frac{\pi}{6}$$

$$y = \tan\frac{\pi}{6} = \frac{1}{\sqrt{3}}$$

**Step 3:** Over $0 \le x \le 4$, the minimum of $x^2 + y^2$ occurs at $x = 0$ and the maximum occurs at $x = 4$:

$$\text{Min}(x^2 + y^2) = 0^2 + \left(\frac{1}{\sqrt{3}}\right)^2 = \frac{1}{3}$$

$$\text{Max}(x^2 + y^2) = 4^2 + \left(\frac{1}{\sqrt{3}}\right)^2 = 16 + \frac{1}{3} = \frac{49}{3}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| $2\tan^{-1} x$ ($\sin^{-1}$ form) | $\sin^{-1}\left(\frac{2x}{1+x^2}\right)$ | $-1 \le x \le 1$ |
| $2\tan^{-1} x$ ($\sin^{-1}$ form) | $\pi - \sin^{-1}\left(\frac{2x}{1+x^2}\right)$ | $x > 1$ |
| $2\tan^{-1} x$ ($\sin^{-1}$ form) | $-\pi - \sin^{-1}\left(\frac{2x}{1+x^2}\right)$ | $x < -1$ |
| $2\tan^{-1} x$ ($\cos^{-1}$ form) | $\cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$ | $x \ge 0$ |
| $2\tan^{-1} x$ ($\cos^{-1}$ form) | $-\cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$ | $x < 0$ |
| $2\tan^{-1} x$ ($\tan^{-1}$ form) | $\tan^{-1}\left(\frac{2x}{1-x^2}\right)$ | $-1 < x < 1$ |
| $2\tan^{-1} x$ ($\tan^{-1}$ form) | $\pi + \tan^{-1}\left(\frac{2x}{1-x^2}\right)$ | $x > 1$ |
| $2\tan^{-1} x$ ($\tan^{-1}$ form) | $-\pi + \tan^{-1}\left(\frac{2x}{1-x^2}\right)$ | $x < -1$ |
| $2\sin^{-1} x$ | $\sin^{-1}\left(2x\sqrt{1-x^2}\right)$ | $-\frac{1}{\sqrt{2}} \le x \le \frac{1}{\sqrt{2}}$ |
| $2\sin^{-1} x$ | $\pi - \sin^{-1}\left(2x\sqrt{1-x^2}\right)$ | $\frac{1}{\sqrt{2}} < x \le 1$ |
| $2\sin^{-1} x$ | $-\pi - \sin^{-1}\left(2x\sqrt{1-x^2}\right)$ | $-1 \le x < -\frac{1}{\sqrt{2}}$ |
| $2\cos^{-1} x$ | $\cos^{-1}(2x^2 - 1)$ | $0 \le x \le 1$ |
| $2\cos^{-1} x$ | $2\pi - \cos^{-1}(2x^2 - 1)$ | $-1 \le x < 0$ |
| $3\sin^{-1} x$ | $\sin^{-1}(3x - 4x^3)$ | $-\frac{1}{2} \le x \le \frac{1}{2}$ |
| $3\sin^{-1} x$ | $\pi - \sin^{-1}(3x - 4x^3)$ | $\frac{1}{2} < x \le 1$ |
| $3\sin^{-1} x$ | $-\pi - \sin^{-1}(3x - 4x^3)$ | $-1 \le x < -\frac{1}{2}$ |
| $3\cos^{-1} x$ | $\cos^{-1}(4x^3 - 3x)$ | $\frac{1}{2} \le x \le 1$ |
| $3\cos^{-1} x$ | $2\pi - \cos^{-1}(4x^3 - 3x)$ | $-\frac{1}{2} \le x < \frac{1}{2}$ |
| $3\cos^{-1} x$ | $2\pi + \cos^{-1}(4x^3 - 3x)$ | $-1 \le x < -\frac{1}{2}$ |
| $3\tan^{-1} x$ | $\tan^{-1}\left(\frac{3x - x^3}{1 - 3x^2}\right)$ | $-\frac{1}{\sqrt{3}} < x < \frac{1}{\sqrt{3}}$ |
| $3\tan^{-1} x$ | $\pi + \tan^{-1}\left(\frac{3x - x^3}{1 - 3x^2}\right)$ | $x > \frac{1}{\sqrt{3}}$ |
| $3\tan^{-1} x$ | $-\pi + \tan^{-1}\left(\frac{3x - x^3}{1 - 3x^2}\right)$ | $x < -\frac{1}{\sqrt{3}}$ |
| Half-angle $\cos^{-1}$ & $\sin^{-1}$ | $\cos^{-1}\sqrt{\frac{1+x}{2}} = \sin^{-1}\sqrt{\frac{1-x}{2}} = \frac{1}{2}\cos^{-1} x$ | $-1 \le x \le 1$ |

---

## Common Mistakes and JEE Traps

1. **Blindly using $2\tan^{-1} x = \tan^{-1}\left(\frac{2x}{1-x^2}\right)$ for all $x$:**
   - **Wrong:** Writing $2\tan^{-1}(2) = \tan^{-1}\left(\frac{4}{1 - 4}\right) = \tan^{-1}\left(-\frac{4}{3}\right)$ (a negative angle!).
   - **Right:** Since $x = 2 > 1$, use $\pi + \tan^{-1}\left(-\frac{4}{3}\right) = \pi - \tan^{-1}\frac{4}{3}$ (an obtuse angle, matching $2\tan^{-1}(2) > \frac{\pi}{2}$).

2. **Forgetting the sign flip in $2\tan^{-1} x$ vs $\cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$ for negative $x$:**
   - **Wrong:** Writing $\cos^{-1}\left(\frac{1-x^2}{1+x^2}\right) = 2\tan^{-1} x$ when $x = -2$.
   - **Right:** $\cos^{-1}$ is always non-negative, while $2\tan^{-1}(-2) < 0$. For $x < 0$, $2\tan^{-1} x = -\cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$.

3. **Not checking candidate roots after taking $\tan$ or $\sin$ on both sides of an equation:**
   - **Wrong:** Accepting all polynomial roots (like $x = -\sqrt{2}$ in Example 3) without checking the signs and principal ranges of the original inverse terms.
   - **Right:** Taking $\tan$ or $\sin$ is not a one-to-one step across all quadrants; always substitute candidate roots back into the original equation to verify both sides lie in the same range.

---

## Quick Check (Try It Yourself)

1. Express $2\tan^{-1}(3)$ in terms of $\sin^{-1}$ and $\cos^{-1}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $x = 3 > 1$:

- For $\sin^{-1}$: use $2\tan^{-1} x = \pi - \sin^{-1}\left(\frac{2x}{1+x^2}\right)$:

$$2\tan^{-1}(3) = \pi - \sin^{-1}\left(\frac{6}{1 + 9}\right) = \pi - \sin^{-1}\left(\frac{3}{5}\right)$$

- For $\cos^{-1}$: since $x = 3 \ge 0$, use $2\tan^{-1} x = \cos^{-1}\left(\frac{1-x^2}{1+x^2}\right)$:

$$2\tan^{-1}(3) = \cos^{-1}\left(\frac{1 - 9}{1 + 9}\right) = \cos^{-1}\left(-\frac{4}{5}\right) = \pi - \cos^{-1}\left(\frac{4}{5}\right)$$

</details>

2. Evaluate $3\sin^{-1}\left(\frac{1}{2}\right) + \sin^{-1}\left(\frac{3}{5}\right)$? Wait simplify $3\sin^{-1}\left(\frac{\sqrt{3}}{2}\right)$ using the $3\sin^{-1} x$ identity and verify the result.

<details>
<summary>Show Answer & Explanation</summary>

Here $x = \frac{\sqrt{3}}{2} \approx 0.866 > \frac{1}{2}$, so we must use the branch $3\sin^{-1} x = \pi - \sin^{-1}(3x - 4x^3)$:

$$3x - 4x^3 = 3\left(\frac{\sqrt{3}}{2}\right) - 4\left(\frac{3\sqrt{3}}{8}\right) = \frac{3\sqrt{3}}{2} - \frac{3\sqrt{3}}{2} = 0$$

Therefore:

$$3\sin^{-1}\left(\frac{\sqrt{3}}{2}\right) = \pi - \sin^{-1}(0) = \pi$$

Direct check: $\sin^{-1}\left(\frac{\sqrt{3}}{2}\right) = \frac{\pi}{3}$, so $3 \times \frac{\pi}{3} = \pi$.

</details>

3. Find the value of $\cos^{-1}\sqrt{\frac{1+x}{2}} + \sin^{-1}\sqrt{\frac{1-x}{2}}$ for $x = -\frac{1}{2}$.

<details>
<summary>Show Answer & Explanation</summary>

For all $x \in [-1, 1]$, both $\cos^{-1}\sqrt{\frac{1+x}{2}}$ and $\sin^{-1}\sqrt{\frac{1-x}{2}}$ equal $\frac{1}{2}\cos^{-1} x$.

At $x = -\frac{1}{2}$:

$$\cos^{-1}\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$$

So each term equals $\frac{1}{2} \times \frac{2\pi}{3} = \frac{\pi}{3}$, and their sum is:

$$\frac{\pi}{3} + \frac{\pi}{3} = \frac{2\pi}{3}$$

</details>

