# Auxiliary Argument Method for Linear Combinations

## Introduction

In JEE Mathematics, you frequently encounter equations that mix $\sin\theta$ and $\cos\theta$ in a linear combination:

$$
a\sin\theta + b\cos\theta = c
$$

At first glance, this looks tricky because two different trigonometric functions appear with the same angle $\theta$. If you try squaring both sides or converting $\cos\theta$ to $\pm\sqrt{1 - \sin^2\theta}$, you introduce extraneous roots and messy sign cases.

The **Auxiliary Argument Method** solves this cleanly in one stroke. Think of the coefficients $(a, b)$ as the legs of a right-angled triangle with hypotenuse $R = \sqrt{a^2 + b^2}$. Dividing the equation by $R$ scales the coefficients so they become the cosine and sine of a helper angle $\phi$ (the **auxiliary argument**). By the angle-addition identity, the entire left-hand side collapses into a single sine or cosine function!

**Prerequisites:**
- Compound angle identities: $\sin(A + B) = \sin A \cos B + \cos A \sin B$ and $\cos(A - B) = \cos A \cos B + \sin A \sin B$
- General solutions of $\sin\theta = \sin\alpha$ and $\cos\theta = \cos\alpha$
- Domain restrictions of $\tan x$ and $\sec x$ ($\cos x \neq 0$)

---

## The Solvability Condition and Normalization

Before solving $a\sin\theta + b\cos\theta = c$, we must check whether a real solution even exists.

![Unit circle showing an angle and the corresponding point (cos t, sin t) on the circumference](assets/unit-circle.webp)
*Figure: Any normalized pair (a/R, b/R) with squares summing to 1 corresponds to a point (cos phi, sin phi) on the unit circle.*

Consider the equation:

$$
a\sin\theta + b\cos\theta = c
$$

Assuming $a$ and $b$ are not both zero, divide both sides by $\sqrt{a^2 + b^2}$:

$$
\frac{a}{\sqrt{a^2 + b^2}}\sin\theta + \frac{b}{\sqrt{a^2 + b^2}}\cos\theta = \frac{c}{\sqrt{a^2 + b^2}}
$$

Notice that the two coefficients $\frac{a}{\sqrt{a^2 + b^2}}$ and $\frac{b}{\sqrt{a^2 + b^2}}$ satisfy:

$$
\left(\frac{a}{\sqrt{a^2 + b^2}}\right)^2 + \left(\frac{b}{\sqrt{a^2 + b^2}}\right)^2 = \frac{a^2 + b^2}{a^2 + b^2} = 1
$$

Because their squares sum to $1$, the point $\left(\frac{a}{\sqrt{a^2 + b^2}}, \frac{b}{\sqrt{a^2 + b^2}}\right)$ lies on the **unit circle**. Therefore, there exists an angle $\phi$ such that:

$$
\cos\phi = \frac{a}{\sqrt{a^2 + b^2}}, \quad \sin\phi = \frac{b}{\sqrt{a^2 + b^2}}
$$

Substituting these into the normalized equation gives:

$$
\sin\theta\cos\phi + \cos\theta\sin\phi = \frac{c}{\sqrt{a^2 + b^2}}
$$

$$
\sin(\theta + \phi) = \frac{c}{\sqrt{a^2 + b^2}}
$$

Since $-1 \le \sin(\theta + \phi) \le 1$ for all real angles, the right-hand side must lie in $[-1, 1]$:

$$
\left|\frac{c}{\sqrt{a^2 + b^2}}\right| \le 1 \implies |c| \le \sqrt{a^2 + b^2}
$$

If $|c| > \sqrt{a^2 + b^2}$, the equation has **no real solution**.

### Example 1: Checking Solvability Before Solving

**Idea / Strategy:** Compute $\sqrt{a^2 + b^2}$ first and compare it with $|c|$ to decide if solutions exist, before doing any trigonometric algebra.

Determine whether the following equations have real solutions:
1. $3\sin\theta + 4\cos\theta = 6$
2. $5\sin\theta + 2\cos\theta = 5$

**Step 1:** For $3\sin\theta + 4\cos\theta = 6$, we have $a = 3$, $b = 4$, and $c = 6$.

$$
\sqrt{a^2 + b^2} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = 5
$$

Since $|c| = 6 > 5$, the condition $|c| \le \sqrt{a^2 + b^2}$ fails. Hence, $3\sin\theta + 4\cos\theta = 6$ has **no real solution**.

**Step 2:** For $5\sin\theta + 2\cos\theta = 5$, we have $a = 5$, $b = 2$, and $c = 5$.

$$
\sqrt{a^2 + b^2} = \sqrt{5^2 + 2^2} = \sqrt{25 + 4} = \sqrt{29}
$$

Since $5 = \sqrt{25} < \sqrt{29}$, the condition $|c| \le \sqrt{a^2 + b^2}$ holds. Hence, $5\sin\theta + 2\cos\theta = 5$ **has real solutions**.

---

## Introducing the Auxiliary Argument

Once we confirm $|c| \le \sqrt{a^2 + b^2}$, we introduce the **auxiliary argument** $\phi$ to reduce $a\sin\theta + b\cos\theta = c$ into a standard single-function equation.

### Step-by-Step Method (Sine Form)

1. Identify $a$, $b$, and $c$ in $a\sin\theta + b\cos\theta = c$.
2. Divide both sides by $\sqrt{a^2 + b^2}$:

$$
\frac{a}{\sqrt{a^2 + b^2}}\sin\theta + \frac{b}{\sqrt{a^2 + b^2}}\cos\theta = \frac{c}{\sqrt{a^2 + b^2}}
$$

3. Set $\cos\phi = \frac{a}{\sqrt{a^2 + b^2}}$ and $\sin\phi = \frac{b}{\sqrt{a^2 + b^2}}$, so $\tan\phi = \frac{b}{a}$ and $\phi = \tan^{-1}\left(\frac{b}{a}\right)$ (adjusting the quadrant if $a < 0$).
4. Apply $\sin\theta\cos\phi + \cos\theta\sin\phi = \sin(\theta + \phi)$:

$$
\sin(\theta + \phi) = \frac{c}{\sqrt{a^2 + b^2}}
$$

5. Let $\alpha$ be the principal angle such that $\sin\alpha = \frac{c}{\sqrt{a^2 + b^2}}$. Write the general solution:

$$
\theta + \phi = n\pi + (-1)^n\alpha, \quad n \in I
$$

$$
\theta = n\pi + (-1)^n\alpha - \phi, \quad n \in I
$$

**Alternative Cosine Form:** Sometimes it is even faster to set $\sin\phi = \frac{a}{\sqrt{a^2+b^2}}$ and $\cos\phi = \frac{b}{\sqrt{a^2+b^2}}$ (when $b > 0$), which uses $\sin\theta\sin\phi + \cos\theta\cos\phi = \cos(\theta - \phi)$ and yields $\cos(\theta - \phi) = \frac{c}{\sqrt{a^2+b^2}}$. Both forms give the exact same solution set.

```mermaid
flowchart TD
    A["Equation: a sin theta + b cos theta = c"] --> B{"Is |c| <= sqrt(a^2 + b^2)?"}
    B -- No --> C["No real solution"]
    B -- Yes --> D["Divide by sqrt(a^2 + b^2)"]
    D --> E["Introduce auxiliary argument phi = tan^-1(b/a)"]
    E --> F["Reduce to sin(theta + phi) = c / sqrt(a^2 + b^2)"]
    F --> G["Solve using general solution formula and check domain"]
```

### Example 2: Standard Auxiliary Argument (Easy)

**Idea / Strategy:** Rewrite $\cos x + \sqrt{3}\sin x = \sqrt{3}$ in standard $a\sin x + b\cos x = c$ form, divide by $\sqrt{a^2 + b^2} = 2$, and recognize the special angles $\frac{\pi}{6}$ and $\frac{\pi}{3}$.

Solve: $\cos x + \sqrt{3}\sin x = \sqrt{3}$.

**Step 1:** Identify $a = \sqrt{3}$, $b = 1$, and $c = \sqrt{3}$. Compute the normalizing factor:

$$
\sqrt{a^2 + b^2} = \sqrt{(\sqrt{3})^2 + 1^2} = \sqrt{3 + 1} = 2
$$

Since $|\sqrt{3}| \le 2$, real solutions exist.

**Step 2:** Divide both sides by $2$:

$$
\frac{\sqrt{3}}{2}\sin x + \frac{1}{2}\cos x = \frac{\sqrt{3}}{2}
$$

**Step 3:** Introduce the auxiliary argument $\phi$ with $\cos\phi = \frac{\sqrt{3}}{2}$ and $\sin\phi = \frac{1}{2}$, which gives $\phi = \frac{\pi}{6}$:

$$
\sin x\cos\frac{\pi}{6} + \cos x\sin\frac{\pi}{6} = \frac{\sqrt{3}}{2}
$$

$$
\sin\left(x + \frac{\pi}{6}\right) = \sin\frac{\pi}{3}
$$

**Step 4:** Apply the general solution for $\sin\Theta = \sin\alpha$:

$$
x + \frac{\pi}{6} = n\pi + (-1)^n\frac{\pi}{3}, \quad n \in I
$$

$$
x = n\pi + (-1)^n\frac{\pi}{3} - \frac{\pi}{6}, \quad n \in I
$$

*(Check: For $n = 0$, $x = \frac{\pi}{6}$ gives $\cos\frac{\pi}{6} + \sqrt{3}\sin\frac{\pi}{6} = \frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} = \sqrt{3}$. For $n = 1$, $x = \frac{\pi}{2}$ gives $0 + \sqrt{3}(1) = \sqrt{3}$.)*

### Example 3: Non-Standard Auxiliary Angle (JEE Medium)

**Idea / Strategy:** When $\frac{b}{a}$ is not a standard tangent value, keep the auxiliary argument as $\phi = \tan^{-1}(b/a)$, solve the general equation in terms of $\phi$, and simplify $\phi - \frac{\pi}{4}$ using the $\tan^{-1} x - \tan^{-1} y$ identity.

Solve: $5\sin\theta + 2\cos\theta = 5$.

**Step 1:** Here $a = 5$, $b = 2$, $c = 5$, and $\sqrt{5^2 + 2^2} = \sqrt{29}$. Divide both sides by $\sqrt{29}$:

$$
\frac{5}{\sqrt{29}}\sin\theta + \frac{2}{\sqrt{29}}\cos\theta = \frac{5}{\sqrt{29}}
$$

**Step 2:** Introduce $\phi$ such that $\sin\phi = \frac{5}{\sqrt{29}}$ and $\cos\phi = \frac{2}{\sqrt{29}}$, so $\phi = \tan^{-1}\left(\frac{5}{2}\right)$. The equation becomes:

$$
\sin\theta\sin\phi + \cos\theta\cos\phi = \frac{5}{\sqrt{29}}
$$

$$
\cos(\theta - \phi) = \sin\phi = \cos\left(\frac{\pi}{2} - \phi\right)
$$

**Step 3:** Use the general solution $\cos\Theta = \cos\alpha \implies \Theta = 2n\pi \pm \alpha$ ($n \in I$):

$$
\theta - \phi = 2n\pi \pm \left(\frac{\pi}{2} - \phi\right)
$$

- **Case 1 (taking $+$ sign):**

$$
\theta = 2n\pi + \frac{\pi}{2} - \phi + \phi = 2n\pi + \frac{\pi}{2}, \quad n \in I
$$

- **Case 2 (taking $-$ sign):**

$$
\theta = 2n\pi - \frac{\pi}{2} + 2\phi = 2n\pi + 2\left(\phi - \frac{\pi}{4}\right)
$$

Substitute $\phi = \tan^{-1}\left(\frac{5}{2}\right)$ and $\frac{\pi}{4} = \tan^{-1}(1)$:

$$
\theta = 2n\pi + 2\left(\tan^{-1}\frac{5}{2} - \tan^{-1}1\right) = 2n\pi + 2\tan^{-1}\left(\frac{\frac{5}{2} - 1}{1 + \frac{5}{2}}\right) = 2n\pi + 2\tan^{-1}\left(\frac{3}{7}\right)
$$

**Final Answer:**

$$
\theta = 2n\pi + \frac{\pi}{2} \quad \text{or} \quad \theta = 2n\pi + 2\alpha, \quad n \in I, \text{ where } \alpha = \tan^{-1}\left(\frac{3}{7}\right)
$$

---

## Domain Checks and Counting Solutions on an Interval

When an equation originally contains $\sec x$, $\tan x$, $\csc x$, or $\cot x$, converting it into $\sin x$ and $\cos x$ clears denominators. That step can create **extraneous solutions** where a denominator equals zero!

![Unit circle labeled with standard angles in degrees and radians and their (cos theta, sin theta) coordinates](assets/unit-circle-angles.webp)
*Figure: Standard unit-circle angles and coordinates help locate candidate solutions and identify where cos x = 0 must be excluded.*

Always follow this two-part check when counting distinct solutions in a given interval such as $[0, 3\pi]$:
1. List all points in the interval where the original functions are **undefined** (for $\sec x$ and $\tan x$, exclude $\cos x = 0$, i.e., $x = \frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}$ in $[0, 3\pi]$).
2. Generate every candidate root from the general solution that falls inside the interval, and **discard** any candidate that hits a forbidden point.

### Example 4: Counting Distinct Solutions with Domain Exclusion (JEE Level)

**Idea / Strategy:** Convert $\sec x + \tan x = \sqrt{3}$ to $\sin x$ and $\cos x$ while recording $\cos x \neq 0$, reduce via the auxiliary argument method, list all candidates in $[0, 3\pi]$ using the unit circle, and reject any root where $\sec x$ and $\tan x$ are undefined.

Find the number of distinct solutions of $\sec x + \tan x = \sqrt{3}$, where $0 \le x \le 3\pi$.

**Step 1 (Domain Restriction):** Since $\sec x = \frac{1}{\cos x}$ and $\tan x = \frac{\sin x}{\cos x}$, both functions are undefined when $\cos x = 0$. In $[0, 3\pi]$, we must exclude:

$$
x \neq \frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}
$$

**Step 2 (Convert to Linear Combination):** Multiply both sides by $\cos x$ (valid for $\cos x \neq 0$):

$$
\frac{1}{\cos x} + \frac{\sin x}{\cos x} = \sqrt{3} \implies 1 + \sin x = \sqrt{3}\cos x
$$

$$
\sqrt{3}\cos x - \sin x = 1
$$

**Step 3 (Normalize and Introduce Auxiliary Argument):** Here $a = \sqrt{3}$, $b = -1$, so $\sqrt{a^2 + b^2} = \sqrt{3 + 1} = 2$. Divide by $2$:

$$
\frac{\sqrt{3}}{2}\cos x - \frac{1}{2}\sin x = \frac{1}{2}
$$

Using $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ and $\sin\frac{\pi}{6} = \frac{1}{2}$, apply $\cos A\cos B - \sin A\sin B = \cos(A + B)$:

$$
\cos\left(x + \frac{\pi}{6}\right) = \frac{1}{2} = \cos\frac{\pi}{3}
$$

**Step 4 (Find Candidates in $[0, 3\pi]$):**

$$
x + \frac{\pi}{6} = 2n\pi \pm \frac{\pi}{3}, \quad n \in I
$$

| Branch | General Formula | Candidates in $[0, 3\pi]$ | Domain Check ($\cos x \neq 0$) | Status |
|---|---|---|---|---|
| $+$ branch | $x = 2n\pi + \frac{\pi}{6}$ | $x = \frac{\pi}{6}$ ($n=0$), $x = \frac{13\pi}{6}$ ($n=1$) | $\cos\frac{\pi}{6} \neq 0$, $\cos\frac{13\pi}{6} \neq 0$ | **Valid** |
| $-$ branch | $x = 2n\pi - \frac{\pi}{2}$ | $x = \frac{3\pi}{2}$ ($n=1$) | $\cos\frac{3\pi}{2} = 0$ ($\sec x, \tan x$ undefined) | **Rejected** |

*(For $n = 2$ in the $+$ branch, $x = \frac{25\pi}{6} > 3\pi$. For $n = 0$ in the $-$ branch, $x = -\frac{\pi}{2} < 0$; for $n = 2$, $x = \frac{7\pi}{2} > 3\pi$.)*

**Step 5 (Conclusion):** Only $x = \frac{\pi}{6}$ and $x = \frac{13\pi}{6}$ satisfy the original equation in $[0, 3\pi]$. Therefore, the number of distinct solutions is **$2$**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Normalizing Factor | $R = \sqrt{a^2 + b^2}$ | $a, b$ not both zero |
| Solvability Condition | $\lvert c \rvert \le \sqrt{a^2 + b^2}$ | Required for any real solution to $a\sin\theta + b\cos\theta = c$ |
| Auxiliary Argument (Sine) | $\sin(\theta + \phi) = \frac{c}{\sqrt{a^2 + b^2}}$, where $\cos\phi = \frac{a}{R}$, $\sin\phi = \frac{b}{R}$ | $\phi = \tan^{-1}\left(\frac{b}{a}\right)$ (for $a > 0$) |
| General Solution (Sine) | $\theta = n\pi + (-1)^n\alpha - \phi$, where $\sin\alpha = \frac{c}{R}$ | $n \in I$, $\lvert c \rvert \le R$ |
| General Solution (Cosine) | $\cos(\theta - \psi) = \frac{c}{R} \implies \theta = 2n\pi \pm \beta + \psi$ | $\sin\psi = \frac{a}{R}$, $\cos\psi = \frac{b}{R}$, $\cos\beta = \frac{c}{R}$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to exclude denominator-zero roots after clearing $\cos x$ or $\sin x$:**
   - **Wrong:** Treating $x = \frac{3\pi}{2}$ as a valid solution of $\sec x + \tan x = \sqrt{3}$ because it satisfies $\sqrt{3}\cos x - \sin x = 1$.
   - **Right:** Always check the original equation's domain ($\cos x \neq 0$ for $\sec x, \tan x$) and reject $x = \frac{3\pi}{2}$.
2. **Skipping the solvability check $|c| \le \sqrt{a^2 + b^2}$:**
   - **Wrong:** Trying to force a solution for $3\sin\theta + 4\cos\theta = 6$ by squaring or substituting $\tan(\theta/2)$.
   - **Right:** Check $\sqrt{3^2 + 4^2} = 5 < 6$ first and conclude immediately that no real solution exists.
3. **Mixing up $\cos\phi$ and $\sin\phi$ when forming $\sin(\theta + \phi)$:**
   - **Wrong:** Setting $\sin\phi = \frac{a}{\sqrt{a^2+b^2}}$ and $\cos\phi = \frac{b}{\sqrt{a^2+b^2}}$ and then writing $\sin(\theta + \phi)$.
   - **Right:** To get $\sin(\theta + \phi) = \sin\theta\cos\phi + \cos\theta\sin\phi$, the coefficient of $\sin\theta$ must be $\cos\phi$ and the coefficient of $\cos\theta$ must be $\sin\phi$.

---

## Quick Check (Try It Yourself)

**Question 1:** Does the equation $6\sin\theta - 8\cos\theta = 11$ have any real solutions?

<details>
<summary>Show Answer & Explanation</summary>

**No real solutions.**

Here $a = 6$, $b = -8$, and $c = 11$. Computing the normalizing factor:

$$\sqrt{a^2 + b^2} = \sqrt{6^2 + (-8)^2} = \sqrt{36 + 64} = 10$$

Since $|c| = 11 > 10$, the solvability condition $|c| \le \sqrt{a^2 + b^2}$ is violated.

</details>

**Question 2:** Find the general solution of $\sin x + \cos x = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 1$, $b = 1$, $c = 1$, so $\sqrt{a^2 + b^2} = \sqrt{2}$. Dividing by $\sqrt{2}$:

$$\frac{1}{\sqrt{2}}\sin x + \frac{1}{\sqrt{2}}\cos x = \frac{1}{\sqrt{2}}$$

$$\sin\left(x + \frac{\pi}{4}\right) = \sin\frac{\pi}{4}$$

Using $\sin\Theta = \sin\alpha \implies \Theta = n\pi + (-1)^n\alpha$:

$$x + \frac{\pi}{4} = n\pi + (-1)^n\frac{\pi}{4} \implies x = n\pi + (-1)^n\frac{\pi}{4} - \frac{\pi}{4}, \quad n \in I$$

(Equivalently, $x = 2k\pi$ or $x = 2k\pi + \frac{\pi}{2}$ for $k \in I$.)

</details>

**Question 3:** In solving $\sec x + \tan x = \sqrt{3}$ on $[0, 3\pi]$, why is $x = \frac{3\pi}{2}$ rejected even though it satisfies $\cos\left(x + \frac{\pi}{6}\right) = \frac{1}{2}$?

<details>
<summary>Show Answer & Explanation</summary>

At $x = \frac{3\pi}{2}$, we have $\cos\left(\frac{3\pi}{2}\right) = 0$. Both $\sec x = \frac{1}{\cos x}$ and $\tan x = \frac{\sin x}{\cos x}$ have $\cos x$ in the denominator, so they are **undefined** at $x = \frac{3\pi}{2}$. Multiplying the original equation by $\cos x$ introduced this extraneous root.

</details>

