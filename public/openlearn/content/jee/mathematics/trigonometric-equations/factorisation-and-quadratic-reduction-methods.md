# Factorisation and Quadratic Reduction Methods

## Introduction

A trigonometric equation is an equation involving one or more trigonometric ratios of unknown angles, such as $\sin x = \frac{1}{2}$ or $\cos 2x - 4\sin x = 1$. Because trigonometric functions are periodic, a single equation usually has infinitely many solutions, and our goal is to capture all of them in a compact **general solution** (or list the specific **principal solutions** in $[0, 2\pi)$ or **particular solutions** in a given interval).

Real JEE problems rarely hand you a simple equation like $\cos x = \frac{1}{2}$ on a silver platter. Instead, they mix $\sin x$, $\cos x$, $\tan x$, and $\sec x$ in the same equation. **Factorisation** and **quadratic reduction** are the two workhorse algebraic techniques that break a tangled trigonometric equation down into standard linear equations you already know how to solve.

Think of it like unlocking a combination lock:
- **Factorisation** splits a product into separate factors equal to zero ($A \cdot B = 0 \implies A = 0$ or $B = 0$).
- **Quadratic reduction** rewrites different trigonometric ratios in terms of a *single* ratio (like $\cos x$ or $\sin x$) so the equation behaves just like $ax^2 + bx + c = 0$.

### Prerequisites

Before diving in, make sure you are comfortable with the standard general solutions and fundamental identities below:

![Unit circle showing common angles in degrees and radians with corresponding (cos theta, sin theta) coordinates](assets/unit-circle-angles.webp)
*Figure: Reference unit circle showing common angles in radians and degrees along with their exact sine and cosine coordinates, useful for finding principal solutions in [0, 2pi).*

| Standard Equation | General Solution ($n \in I$) | Key Condition / Note |
| :--- | :--- | :--- |
| $\sin \theta = 0$ | $\theta = n\pi$ | $I$ denotes the set of integers |
| $\cos \theta = 0$ | $\theta = (2n + 1)\frac{\pi}{2}$ | Odd multiples of $\frac{\pi}{2}$ |
| $\tan \theta = 0$ | $\theta = n\pi$ | $\cos \theta \neq 0$ |
| $\sin \theta = \sin \alpha$ | $\theta = n\pi + (-1)^n \alpha$ | $\alpha \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| $\cos \theta = \cos \alpha$ | $\theta = 2n\pi \pm \alpha$ | $\alpha \in [0, \pi]$ |
| $\tan \theta = \tan \alpha$ | $\theta = n\pi + \alpha$ | $\alpha \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |
| $\cos \theta = -1$ | $\theta = (2n + 1)\pi$ | Extreme value of $\cos \theta$ |

You will also use the Pythagorean identities $\sin^2 x + \cos^2 x = 1$ and $\sec^2 x - \tan^2 x = 1$, along with the range bounds $-1 \le \sin x \le 1$ and $-1 \le \cos x \le 1$.

```mermaid
flowchart TD
    A["Trigonometric Equation"] --> B{"Can you group terms and factorise?"}
    B -- "Yes" --> C["Factorise as A(x)B(x) = 0"]
    C --> D["Solve A(x) = 0 and B(x) = 0 separately"]
    B -- "No" --> E{"Is it homogeneous in sin x and cos x?"}
    E -- "Yes" --> F["Use sin^2 x + cos^2 x = 1 if RHS is constant, check cos x = 0, then divide by cos^2 x"]
    E -- "No" --> G["Convert to a single trig ratio using identities"]
    G --> H["Solve the resulting quadratic / polynomial"]
    D --> I["Check domain restrictions and range bounds [-1, 1]"]
    F --> I
    H --> I
```

---

## Type 1(a): Solving Trigonometric Equations by Factorisation

### Intuition and Method

Whenever an equation has terms on both sides, your first instinct should be to move everything to one side so the right-hand side is $0$. Often, a trigonometric identity reveals a hidden common factor. Once you write the equation as a product of two factors equal to zero:

$$
A(x) \cdot B(x) = 0 \implies A(x) = 0 \quad \text{or} \quad B(x) = 0
$$

you solve each simpler equation independently and take the **union** of their solution sets.

> **Crucial Warning:** Never cancel a variable factor like $(1 + \cos x)$ from both sides of an equation! Cancelling $(1 + \cos x)$ assumes $1 + \cos x \neq 0$ and silently deletes all solutions where $\cos x = -1$. Always bring everything to one side and **factorise** instead.

### Example 1: Factorising by Exposing a Common $(1 + \cos x)$ Factor

Solve the trigonometric equation:

$$
(2\sin x - \cos x)(1 + \cos x) = \sin^2 x
$$

**Idea / Strategy:** Move $\sin^2 x$ to the left-hand side and rewrite $\sin^2 x = 1 - \cos^2 x = (1 - \cos x)(1 + \cos x)$ so that $(1 + \cos x)$ becomes a common factor.

**Step 1: Rewrite $\sin^2 x$ and move it to the left-hand side.**

$$
(2\sin x - \cos x)(1 + \cos x) - (1 - \cos^2 x) = 0
$$

Since $1 - \cos^2 x = (1 - \cos x)(1 + \cos x)$, we have:

$$
(2\sin x - \cos x)(1 + \cos x) - (1 - \cos x)(1 + \cos x) = 0
$$

**Step 2: Factor out $(1 + \cos x)$.**

$$
(1 + \cos x)(2\sin x - \cos x - (1 - \cos x)) = 0
$$

Simplify the second bracket:

$$
(1 + \cos x)(2\sin x - \cos x - 1 + \cos x) = 0
$$

$$
(1 + \cos x)(2\sin x - 1) = 0
$$

**Step 3: Set each factor to zero and solve.**

- **Case 1:** $1 + \cos x = 0 \implies \cos x = -1$.
  Since $\cos x = -1 = \cos \pi$, the general solution is:

  

$$
x = 2n\pi \pm \pi = (2n + 1)\pi, \quad n \in I
$$

- **Case 2:** $2\sin x - 1 = 0 \implies \sin x = \frac{1}{2}$.
  Since $\sin x = \frac{1}{2} = \sin \frac{\pi}{6}$, the general solution is:

  

$$
x = k\pi + (-1)^k \frac{\pi}{6}, \quad k \in I
$$

**Step 4: Domain check.**
The original equation contains only $\sin x$ and $\cos x$, which are defined for all real $x$. No solutions are extraneous.

**Final Answer:** $x = (2n + 1)\pi$ ($n \in I$) or $x = k\pi + (-1)^k \frac{\pi}{6}$ ($k \in I$).

---

## Type 1(b): Solving Trigonometric Equations by Reducing to a Quadratic Equation

### Intuition and Method

When an equation mixes a linear term in one ratio with a squared term in another for example, $\cos x$ and $\sin^2 x$, or $\tan x$ and $\sec x$ you cannot factorise directly. Instead, use a Pythagorean identity to express the entire equation in terms of **one trigonometric ratio**:
- Replace $\sin^2 x$ with $1 - \cos^2 x$ (if the linear term is $\cos x$).
- Replace $\cos^2 x$ with $1 - \sin^2 x$ (if the linear term is $\sin x$).
- Convert $\tan x$ and $\sec x$ to $\sin x$ and $\cos x$ (or use $\sec^2 x = 1 + \tan^2 x$), being careful to track where $\cos x = 0$.

After substitution, you get a quadratic equation $at^2 + bt + c = 0$. Factorise it to find the roots for $t$, then apply two mandatory filters:
1. **Range filter:** For $\sin x$ or $\cos x$, reject any root outside $[-1, 1]$.
2. **Domain filter:** If the original equation had $\tan x$, $\sec x$, $\cot x$, or $\csc x$, reject any angle that makes a denominator zero.

### Example 2: Reducing $\sin^2 x$ to $\cos x$ and Filtering Out-of-Range Roots

Solve for $x$:

$$
6 - 10\cos x = 3\sin^2 x
$$

**Idea / Strategy:** The linear term is $\cos x$, so replace $\sin^2 x$ with $1 - \cos^2 x$ to obtain a quadratic equation in $\cos x$.

**Step 1: Substitute $\sin^2 x = 1 - \cos^2 x$.**

$$
6 - 10\cos x = 3(1 - \cos^2 x)
$$

$$
6 - 10\cos x = 3 - 3\cos^2 x
$$

**Step 2: Rearrange into standard quadratic form.**

$$
3\cos^2 x - 10\cos x + 3 = 0
$$

**Step 3: Factorise the quadratic.**

$$
(3\cos x - 1)(\cos x - 3) = 0
$$

This gives two possibilities:

$$
\cos x = \frac{1}{3} \quad \text{or} \quad \cos x = 3
$$

**Step 4: Apply the range filter.**
Since $-1 \le \cos x \le 1$ for all real $x$, $\cos x = 3$ is not possible and is rejected.

**Step 5: Solve the valid equation.**

$$
\cos x = \frac{1}{3} = \cos\left(\cos^{-1}\left(\frac{1}{3}\right)\right)
$$

Using $\cos x = \cos \alpha \implies x = 2n\pi \pm \alpha$:

$$
x = 2n\pi \pm \cos^{-1}\left(\frac{1}{3}\right), \quad n \in I
$$

**Final Answer:** $x = 2n\pi \pm \cos^{-1}\left(\frac{1}{3}\right)$, $n \in I$.

---

### Example 3: Finding General and Particular Solutions in $[0, 2\pi]$

Solve $\sin^2 \theta - \cos \theta = \frac{1}{4}$ for $\theta$, and write the values of $\theta$ in the interval $0 \le \theta \le 2\pi$.

**Idea / Strategy:** Convert $\sin^2 \theta$ to $1 - \cos^2 \theta$ to form a quadratic in $\cos \theta$, filter out-of-range roots, find the general solution, and then substitute integer values of $n$ to list all solutions in $[0, 2\pi]$.

**Step 1: Convert $\sin^2 \theta$ to $1 - \cos^2 \theta$.**

$$
1 - \cos^2 \theta - \cos \theta = \frac{1}{4}
$$

$$
\cos^2 \theta + \cos \theta - \frac{3}{4} = 0
$$

Multiply through by $4$ to clear the fraction:

$$
4\cos^2 \theta + 4\cos \theta - 3 = 0
$$

**Step 2: Factorise the quadratic.**

$$
(2\cos \theta - 1)(2\cos \theta + 3) = 0
$$

$$
\cos \theta = \frac{1}{2} \quad \text{or} \quad \cos \theta = -\frac{3}{2}
$$

**Step 3: Apply the range filter.**
Since $-1 \le \cos \theta \le 1$, the root $\cos \theta = -\frac{3}{2}$ is not possible and is rejected.

**Step 4: Find the general solution.**

$$
\cos \theta = \frac{1}{2} = \cos \frac{\pi}{3} \implies \theta = 2n\pi \pm \frac{\pi}{3}, \quad n \in I
$$

**Step 5: Find the particular solutions in $0 \le \theta \le 2\pi$.**
Test integer values of $n$:
- For $n = 0$: $\theta = \frac{\pi}{3}$ (valid, since $0 \le \frac{\pi}{3} \le 2\pi$) and $\theta = -\frac{\pi}{3}$ (rejected, $< 0$).
- For $n = 1$: $\theta = 2\pi - \frac{\pi}{3} = \frac{5\pi}{3}$ (valid, since $0 \le \frac{5\pi}{3} \le 2\pi$) and $\theta = 2\pi + \frac{\pi}{3} = \frac{7\pi}{3}$ (rejected, $> 2\pi$).

**Final Answer:** General solution: $\theta = 2n\pi \pm \frac{\pi}{3}$ ($n \in I$). Values in $[0, 2\pi]$: $\theta = \frac{\pi}{3}, \frac{5\pi}{3}$.

---

### Example 4: Domain Check Trap with $\tan x$ and $\sec x$

Find the number of solutions of $\tan x + \sec x = 2\cos x$ in $[0, 2\pi]$.

![Graph of y = tan(x) showing vertical asymptotes at odd multiples of pi/2](assets/tan-asymptotes.webp)
*Figure: Graph of y = tan(x) illustrating the vertical asymptotes at odd multiples of pi/2, where tan(x) and sec(x) are undefined and candidate roots must be rejected.*

**Idea / Strategy:** Express $\tan x$ and $\sec x$ in terms of $\sin x$ and $\cos x$, reduce to a quadratic in $\sin x$, and carefully check every candidate against the domain condition $\cos x \neq 0$.

**Step 1: Note the domain restriction first.**
Since $\tan x = \frac{\sin x}{\cos x}$ and $\sec x = \frac{1}{\cos x}$, both functions are undefined when $\cos x = 0$. In $[0, 2\pi]$, this excludes $x = \frac{\pi}{2}$ and $x = \frac{3\pi}{2}$.

**Step 2: Rewrite in terms of $\sin x$ and $\cos x$ and clear the denominator.**

$$
\frac{\sin x}{\cos x} + \frac{1}{\cos x} = 2\cos x
$$

Multiplying both sides by $\cos x$ (valid for $\cos x \neq 0$):

$$
\sin x + 1 = 2\cos^2 x
$$

**Step 3: Reduce to a quadratic in $\sin x$.**
Substitute $\cos^2 x = 1 - \sin^2 x$:

$$
\sin x + 1 = 2(1 - \sin^2 x)
$$

$$
2\sin^2 x + \sin x - 1 = 0
$$

**Step 4: Factorise and solve for $\sin x$.**

$$
(2\sin x - 1)(\sin x + 1) = 0
$$

$$
\sin x = \frac{1}{2} \quad \text{or} \quad \sin x = -1
$$

**Step 5: Check candidates in $[0, 2\pi]$ against the domain.**
- For $\sin x = -1$ in $[0, 2\pi]$, we get $x = \frac{3\pi}{2}$. However, at $x = \frac{3\pi}{2}$, $\cos x = 0$, so $\tan x$ and $\sec x$ are **not defined**. Therefore, $x = \frac{3\pi}{2}$ is an extraneous root and must be rejected.
- For $\sin x = \frac{1}{2}$ in $[0, 2\pi]$, we get $x = \frac{\pi}{6}$ and $x = \frac{5\pi}{6}$. At both values, $\cos x \neq 0$, so both are valid solutions.

**Final Answer:** The number of solutions of $\tan x + \sec x = 2\cos x$ in $[0, 2\pi]$ is $2$ (namely $x = \frac{\pi}{6}$ and $x = \frac{5\pi}{6}$).

---

### Example 5: Geometric Progression Leading to a Factorisable Cubic in $\cos \theta$

If $\sin\theta$, $\cos\theta$, and $\frac{1}{6}\tan\theta$ are in G.P., then find the general solution for $\theta$.

**Idea / Strategy:** Use the G.P. condition $b^2 = ac$ to relate the three terms, express everything in terms of $\cos \theta$, and factorise the resulting cubic equation by finding a rational root.

**Step 1: Apply the G.P. condition and note the domain.**
Since $\sin\theta$, $\cos\theta$, and $\frac{1}{6}\tan\theta$ are in G.P., the square of the middle term equals the product of the outer terms:

$$
\cos^2 \theta = \frac{1}{6} \sin\theta \cdot \tan\theta
$$

Note that $\tan\theta$ requires $\cos\theta \neq 0$.

**Step 2: Convert $\tan\theta$ and $\sin^2\theta$ into $\cos\theta$.**

$$
\cos^2 \theta = \frac{1}{6} \sin\theta \cdot \frac{\sin\theta}{\cos\theta} = \frac{\sin^2\theta}{6\cos\theta}
$$

Multiply both sides by $6\cos\theta$:

$$
6\cos^3 \theta = \sin^2 \theta = 1 - \cos^2 \theta
$$

$$
6\cos^3 \theta + \cos^2 \theta - 1 = 0
$$

**Step 3: Factorise the cubic in $\cos\theta$.**
By inspection, $\cos\theta = \frac{1}{2}$ satisfies the equation: $6\left(\frac{1}{8}\right) + \frac{1}{4} - 1 = \frac{3}{4} + \frac{1}{4} - 1 = 0$. So $(2\cos\theta - 1)$ is a factor. Dividing out $(2\cos\theta - 1)$ gives:

$$
(2\cos\theta - 1)(3\cos^2\theta + 2\cos\theta + 1) = 0
$$

**Step 4: Check both factors.**
- For $3\cos^2\theta + 2\cos\theta + 1 = 0$, the discriminant is $\Delta = 2^2 - 4(3)(1) = 4 - 12 = -8 < 0$. Hence this quadratic has no real roots (other values of $\cos\theta$ are imaginary).
- For $2\cos\theta - 1 = 0$, we get:

$$
\cos\theta = \frac{1}{2} = \cos\frac{\pi}{3}
$$

Since $\cos\theta = \frac{1}{2} \neq 0$, $\tan\theta$ is defined. Using $\cos\theta = \cos\alpha \implies \theta = 2n\pi \pm \alpha$:

$$
\theta = 2n\pi \pm \frac{\pi}{3}, \quad n \in I
$$

**Final Answer:** $\theta = 2n\pi \pm \frac{\pi}{3}$, $n \in I$.

---

## Homogeneous Trigonometric Equations in $\sin x$ and $\cos x$

### Intuition and Method

An equation of the form:

$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x = d
$$

has every term on the left of degree $2$ in $\sin x$ and $\cos x$. When $d \neq 0$, the right-hand side breaks that symmetry until you replace $d$ with $d(\sin^2 x + \cos^2 x)$! That turns the entire equation into a **homogeneous equation of degree $2$**:

$$
(a - d)\sin^2 x + b\sin x\cos x + (c - d)\cos^2 x = 0
$$

To solve it safely without losing any roots:
1. **Check $\cos x = 0$ first:** Plug $\cos x = 0$ (where $\sin^2 x = 1$) into the equation. If it holds, $x = (2n+1)\frac{\pi}{2}$ is part of the solution.
2. **Divide by $\cos^2 x$ (when $\cos x \neq 0$):** This converts every term into $\tan x$, yielding a clean quadratic $(a - d)\tan^2 x + b\tan x + (c - d) = 0$.

### Example 6: Solving a Homogeneous Equation Using $\sin^2 x + \cos^2 x = 1$

Solve the equation:

$$
5\sin^2 x - 7\sin x\cos x + 16\cos^2 x = 4
$$

**Idea / Strategy:** Multiply the constant $4$ on the right-hand side by $(\sin^2 x + \cos^2 x) = 1$ to make the equation homogeneous, check $\cos x = 0$, and then divide by $\cos^2 x$ to get a quadratic in $\tan x$.

**Step 1: Homogenise the equation using $\sin^2 x + \cos^2 x = 1$.**

$$
5\sin^2 x - 7\sin x\cos x + 16\cos^2 x = 4(\sin^2 x + \cos^2 x)
$$

$$
5\sin^2 x - 7\sin x\cos x + 16\cos^2 x = 4\sin^2 x + 4\cos^2 x
$$

Bring all terms to the left-hand side:

$$
\sin^2 x - 7\sin x\cos x + 12\cos^2 x = 0
$$

**Step 2: Check whether $\cos x = 0$ is a solution.**
If $\cos x = 0$, then $\sin^2 x = 1$, and the left-hand side becomes $1 - 0 + 0 = 1 \neq 0$. Thus $\cos x \neq 0$, so dividing by $\cos^2 x$ will not lose any roots.

**Step 3: Divide both sides by $\cos^2 x$.**

$$
\frac{\sin^2 x}{\cos^2 x} - 7\frac{\sin x}{\cos x} + 12 = 0
$$

$$
\tan^2 x - 7\tan x + 12 = 0
$$

**Step 4: Factorise and solve for $\tan x$.**

$$
(\tan x - 3)(\tan x - 4) = 0
$$

$$
\tan x = 3 \quad \text{or} \quad \tan x = 4
$$

Write $3 = \tan(\tan^{-1} 3)$ and $4 = \tan(\tan^{-1} 4)$. Using $\tan x = \tan \alpha \implies x = n\pi + \alpha$:

$$
x = n\pi + \tan^{-1} 3 \quad \text{or} \quad x = n\pi + \tan^{-1} 4, \quad n \in I
$$

**Final Answer:** $x = n\pi + \tan^{-1} 3$ or $x = n\pi + \tan^{-1} 4$, $n \in I$.

---

## Quick Formula Summary

| Concept | Formula / Technique | Condition / Domain |
| :--- | :--- | :--- |
| Factorisation principle | $A(x)B(x) = 0 \implies A(x) = 0$ or $B(x) = 0$ | Never cancel a variable factor; check domain |
| Quadratic reduction ($\sin/\cos$) | Use $\sin^2 x = 1 - \cos^2 x$ or $\cos^2 x = 1 - \sin^2 x$ | Reject roots outside $[-1, 1]$ |
| Quadratic reduction ($\tan/\sec$) | Convert to $\sin x, \cos x$ or use $\sec^2 x = 1 + \tan^2 x$ | Reject $x = (2n+1)\frac{\pi}{2}$ where $\cos x = 0$ |
| Homogeneous equation ($d \neq 0$) | Replace $d$ with $d(\sin^2 x + \cos^2 x)$, then divide by $\cos^2 x$ | Check $\cos x = 0$ separately before dividing |
| General solution of $\sin x = \sin\alpha$ | $x = n\pi + (-1)^n \alpha$ | $n \in I$, $\alpha \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| General solution of $\cos x = \cos\alpha$ | $x = 2n\pi \pm \alpha$ | $n \in I$, $\alpha \in [0, \pi]$ |
| General solution of $\tan x = \tan\alpha$ | $x = n\pi + \alpha$ | $n \in I$, $\alpha \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correction (Right) |
| :--- | :--- |
| **Cancelling $(1 + \cos x)$** from $(2\sin x - \cos x)(1 + \cos x) = (1 - \cos x)(1 + \cos x)$ to get $2\sin x - \cos x = 1 - \cos x$. | **Move to one side and factorise:** $(1 + \cos x)(2\sin x - 1) = 0$. Cancelling drops the valid family $\cos x = -1 \implies x = (2n + 1)\pi$. |
| **Keeping extraneous roots when $\tan x$ or $\sec x$ is present**, e.g., counting $x = \frac{3\pi}{2}$ as a solution to $\tan x + \sec x = 2\cos x$. | **Always check the original equation's domain:** $\tan x$ and $\sec x$ are undefined at $\cos x = 0$, so $x = \frac{3\pi}{2}$ must be rejected. |
| **Accepting out-of-range quadratic roots** like $\cos x = 3$ or $\cos\theta = -\frac{3}{2}$, or writing $\cos^{-1}(3)$. | **Enforce $-1 \le \sin x, \cos x \le 1$** before taking inverse trigonometric functions. |
| **Dividing by $\cos^2 x$ blindly** in a homogeneous equation without checking $\cos x = 0$. | **Always test $\cos x = 0$ first** in the un-divided equation; if it satisfies the equation, include $x = (2n + 1)\frac{\pi}{2}$ in your final answer. |

---

## Quick Check (Try It Yourself)

1. Find all solutions of $\sin x \cos x - \sin x = 0$ in the interval $[0, 2\pi)$.

<details>
<summary>Show Answer & Explanation</summary>

Factor out $\sin x$:

$$\sin x(\cos x - 1) = 0$$

- $\sin x = 0 \implies x = 0, \pi$ in $[0, 2\pi)$.
- $\cos x = 1 \implies x = 0$ in $[0, 2\pi)$.

Taking the union, the solutions in $[0, 2\pi)$ are $x = 0, \pi$.

</details>

2. Find the number of solutions of $2\cos^2 x + 3\sin x = 0$ in $[0, 2\pi]$.

<details>
<summary>Show Answer & Explanation</summary>

Substitute $\cos^2 x = 1 - \sin^2 x$:

$$2(1 - \sin^2 x) + 3\sin x = 0 \implies 2\sin^2 x - 3\sin x - 2 = 0$$

Factorise:

$$(2\sin x + 1)(\sin x - 2) = 0$$

Since $-1 \le \sin x \le 1$, $\sin x = 2$ is impossible. Thus $\sin x = -\frac{1}{2}$, which gives $x = \frac{7\pi}{6}$ and $x = \frac{11\pi}{6}$ in $[0, 2\pi]$. Hence, there are $2$ solutions.

</details>

3. Find the general solution of $3\sin^2 x - 4\sin x\cos x + 5\cos^2 x = 2$.

<details>
<summary>Show Answer & Explanation</summary>

Use $\sin^2 x + \cos^2 x = 1$ to homogenise the right-hand side:

$$3\sin^2 x - 4\sin x\cos x + 5\cos^2 x = 2(\sin^2 x + \cos^2 x)$$

$$\sin^2 x - 4\sin x\cos x + 3\cos^2 x = 0$$

Check $\cos x = 0$: then $\sin^2 x = 1$, giving $1 \neq 0$, so $\cos x \neq 0$. Dividing by $\cos^2 x$:

$$\tan^2 x - 4\tan x + 3 = 0 \implies (\tan x - 1)(\tan x - 3) = 0$$

Thus $\tan x = 1$ or $\tan x = 3$, giving the general solution:

$$x = n\pi + \frac{\pi}{4} \quad \text{or} \quad x = n\pi + \tan^{-1} 3, \quad n \in I$$

</details>

