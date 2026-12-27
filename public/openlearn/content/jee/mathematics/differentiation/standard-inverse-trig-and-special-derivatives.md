# Standard, Inverse Trigonometric, and Special Function Derivatives

## Introduction

Every complicated function you encounter in calculus whether a messy trigonometric ratio, a logarithmic expression, or a piecewise-defined function with sharp corners is built from a small set of fundamental building blocks. Mastering the derivatives of **standard functions**, **inverse trigonometric functions**, and **special functions** gives you the instant recall needed to differentiate complex expressions quickly and accurately on the JEE.

Think of these standard derivatives like multiplication tables: once you know them cold and understand *where they fail* (domain boundaries, sharp corners, and jump discontinuities), you can focus all your energy on algebraic simplification and strategy rather than getting stuck on basic steps.

**Prerequisites:**
- Limit definition of the derivative (first principle):

$$
f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
$$

- Basic trigonometric identities (such as $\sin 2x = 2\sin x \cos x$, $1 + \cos 2x = 2\cos^2 x$, and $\sin 3x = 3\sin x - 4\sin^3 x$)
- Basic inverse trigonometric identities (such as $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$)
- Laws of exponents and logarithms

---

## Derivatives of Standard Functions

### Meaning and First-Principle Derivations

For a function $y = f(x)$, the derivative $\frac{dy}{dx}$ (also written as $Dy$, $f'(x)$, $y_1$, or $y'$) represents two things:
- **Physical meaning:** The instantaneous rate of change of $y$ with respect to $x$.
- **Geometrical meaning:** The slope of the tangent to the curve $y = f(x)$ at any point.

Finding a derivative directly from the limit definition is called **differentiation by first principle** (or the delta method / *ab-initio* method). Let us derive three core standard formulas using this definition.

#### 1. Power Function: $f(x) = x^n$

Using the first principle with $f(x) = x^n$ ($n \ne 1$, and $x \ne 0$ when $n < 1$):

$$
f'(x) = \lim_{h \to 0} \frac{(x + h)^n - x^n}{h} = \lim_{h \to 0} \frac{x^n \left[\left(1 + \frac{h}{x}\right)^n - 1\right]}{h}
$$

Expanding $\left(1 + \frac{h}{x}\right)^n$ using the binomial expansion:

$$
f'(x) = \lim_{h \to 0} \frac{x^n \left[1 + n\frac{h}{x} + \frac{n(n-1)}{2!}\frac{h^2}{x^2} + \dots - 1\right]}{h}
$$

$$
f'(x) = \lim_{h \to 0} x^n \left[\frac{n}{x} + h(\text{higher-order terms})\right] = n x^{n-1}
$$

#### 2. Exponential Function: $f(x) = a^x$ ($a > 0, a \ne 1$)

$$
f'(x) = \lim_{h \to 0} \frac{a^{x+h} - a^x}{h} = \lim_{h \to 0} a^x \left(\frac{a^h - 1}{h}\right) = a^x \ln a
$$

When $a = e$, $\ln e = 1$, which gives $\frac{d}{dx}(e^x) = e^x$.

#### 3. Sine Function: $f(x) = \sin x$

$$
f'(x) = \lim_{h \to 0} \frac{\sin(x + h) - \sin x}{h} = \lim_{h \to 0} \frac{2\cos\left(x + \frac{h}{2}\right)\sin\left(\frac{h}{2}\right)}{h}
$$

Rearranging the denominator to match $\sin\left(\frac{h}{2}\right)$:

$$
f'(x) = \lim_{h \to 0} \cos\left(x + \frac{h}{2}\right) \cdot \frac{\sin\left(\frac{h}{2}\right)}{\frac{h}{2}} = \cos x \cdot 1 = \cos x
$$

### Standard Derivative Table

| Function $f(x)$ | Derivative $f'(x)$ | Function $f(x)$ | Derivative $f'(x)$ |
| :--- | :--- | :--- | :--- |
| $x^n$ | $n x^{n-1}$ | $\sin x$ | $\cos x$ |
| $e^x$ | $e^x$ | $\cos x$ | $-\sin x$ |
| $a^x$ ($a > 0$) | $a^x \ln a$ | $\tan x$ | $\sec^2 x$ |
| $\ln x$ / $\log_e x$ | $\frac{1}{x}$ ($x > 0$) | $\sec x$ | $\sec x \tan x$ |
| $\log_a x$ ($a > 0, a \ne 1$) | $\frac{1}{x}\log_a e$ ($x > 0$) | $\operatorname{cosec} x$ | $-\operatorname{cosec} x \cot x$ |
| Constant $c$ | $0$ | $\cot x$ | $-\operatorname{cosec}^2 x$ |

**Memory Tip:** The derivative of every **"co-" trigonometric function** ($\cos x$, $\operatorname{cosec} x$, $\cot x$) carries a **negative sign**.

---

### Example 1: Constants vs. Power Functions   $D(e^\pi)$ and $D(x^e)$ (Easy)

**Idea / Strategy:** Identify whether the base and exponent are constants or variables before applying the constant rule or power rule. Never confuse $e^\pi$ (a fixed number) with $e^x$ (a variable exponential).

1. For $y = e^\pi$: both $e$ and $\pi$ are constants, so $e^\pi$ is a constant.

$$
D(e^\pi) = 0
$$

2. For $y = x^e$: $x$ is the variable base and $e$ is a constant exponent, so apply the power rule $D(x^n) = n x^{n-1}$ with $n = e$.

$$
D(x^e) = e x^{e-1}
$$

---

### Example 2: Reciprocal Trigonometric Function   $D\left(\frac{1}{\sin x}\right)$ and $D(x)$ (Easy)

**Idea / Strategy:** Rewrite reciprocal trigonometric functions in standard form before differentiating.

1. For $D\left(\frac{1}{\sin x}\right)$ (defined where $\sin x \ne 0$):

$$
D\left(\frac{1}{\sin x}\right) = D(\operatorname{cosec} x) = -\operatorname{cosec} x \cot x
$$

2. For $D(x)$, apply the power rule with $n = 1$:

$$
D(x) = 1 \cdot x^{1-1} = 1
$$

---

### Example 3: Linear Combination of Standard Functions (Easy)

Find $\frac{dy}{dx}$ for $y = e^x + 3\ln x - 4\sin x$ ($x > 0$).

**Idea / Strategy:** Use the sum/difference rule $D(f(x) \pm g(x)) = f'(x) \pm g'(x)$ and the constant multiple rule $D(k f(x)) = k f'(x)$ to differentiate term by term.

$$
\frac{dy}{dx} = \frac{d}{dx}(e^x) + 3\frac{d}{dx}(\ln x) - 4\frac{d}{dx}(\sin x)
$$

$$
\frac{dy}{dx} = e^x + \frac{3}{x} - 4\cos x
$$

---

### Example 4: Algebraic Simplification Before Differentiating (Medium)

Find $\frac{dy}{dx}$ if $y = \left(\frac{x^a}{x^b}\right)^{a+b} \left(\frac{x^b}{x^c}\right)^{b+c} \left(\frac{x^c}{x^a}\right)^{c+a}$ ($x > 0$).

**Idea / Strategy:** Always simplify algebraic exponents before differentiating. Using product or chain rules directly here would create unnecessary work.

Using $\frac{x^m}{x^n} = x^{m-n}$ and $(x^m)^n = x^{mn}$:

$$
y = (x^{a-b})^{a+b} (x^{b-c})^{b+c} (x^{c-a})^{c+a}
$$

$$
y = x^{a^2 - b^2} \cdot x^{b^2 - c^2} \cdot x^{c^2 - a^2}
$$

Adding the exponents:

$$
y = x^{(a^2 - b^2) + (b^2 - c^2) + (c^2 - a^2)} = x^0 = 1
$$

Since $y = 1$ is a constant for $x > 0$:

$$
\frac{dy}{dx} = 0
$$

---

## Derivatives of Inverse Trigonometric Functions

![Graphs of all six inverse trigonometric functions with principal ranges on the y-axis](assets/inverse-trig-graphs.webp)
*Figure: Graphs of the six inverse trigonometric functions showing their domains and principal value ranges.*

### Intuition, Derivation, and Domain Conditions

To differentiate an inverse trigonometric function such as $y = \sin^{-1} x$, we rewrite it as $\sin y = x$ and differentiate both sides with respect to $x$:

$$
\cos y \frac{dy}{dx} = 1 \implies \frac{dy}{dx} = \frac{1}{\cos y}
$$

Because the principal range of $\sin^{-1} x$ is $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\cos y \ge 0$ throughout this range. Using $\cos y = +\sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$ (and excluding $x = \pm 1$ where $\cos y = 0$), we obtain:

$$
\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}, \quad -1 < x < 1
$$

Similarly, for $y = \sec^{-1} x$, $\sec y = x$ gives $\sec y \tan y \frac{dy}{dx} = 1$. Since $y \in [0, \pi] \setminus \left\{\frac{\pi}{2}\right\}$:
- When $x > 1$, $y \in \left(0, \frac{\pi}{2}\right)$, so $\tan y = +\sqrt{x^2 - 1}$ and $x > 0$.
- When $x < -1$, $y \in \left(\frac{\pi}{2}, \pi\right)$, so $\tan y = -\sqrt{x^2 - 1}$ and $x < 0$.

In both cases, the product $\sec y \tan y = x \tan y$ equals $|x|\sqrt{x^2 - 1} > 0$, which is why $|x|$ is essential in the denominator!

### Inverse Trigonometric Derivative Table

| Function $f(x)$ | Derivative $f'(x)$ | Domain of Differentiability |
| :--- | :--- | :--- |
| $\sin^{-1} x$ | $\frac{1}{\sqrt{1 - x^2}}$ | $-1 < x < 1$ |
| $\cos^{-1} x$ | $-\frac{1}{\sqrt{1 - x^2}}$ | $-1 < x < 1$ |
| $\tan^{-1} x$ | $\frac{1}{1 + x^2}$ | $x \in \mathbb{R}$ |
| $\cot^{-1} x$ | $-\frac{1}{1 + x^2}$ | $x \in \mathbb{R}$ |
| $\sec^{-1} x$ | $\frac{1}{|x|\sqrt{x^2 - 1}}$ | $|x| > 1$ |
| $\operatorname{cosec}^{-1} x$ | $-\frac{1}{|x|\sqrt{x^2 - 1}}$ | $|x| > 1$ |

Notice that once again, all **"co-" inverse functions** ($\cos^{-1} x$, $\cot^{-1} x$, $\operatorname{cosec}^{-1} x$) carry a **negative sign**, and each co-pair sums to a constant (for example, $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$), so their derivatives are negatives of each other.

---

### Example 5: Simplifying Inverse Trig Sums   Quotient of Inverse Functions (Easy)

Find $\frac{dy}{dx}$ if $y = \frac{\sin^{-1} x - \cos^{-1} x}{\tan^{-1} x + \cot^{-1} x}$ for $-1 < x < 1$.

**Idea / Strategy:** Use the identity $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ to turn the denominator into a constant before differentiating, avoiding the quotient rule.

$$
y = \frac{\sin^{-1} x - \cos^{-1} x}{\frac{\pi}{2}} = \frac{2}{\pi}(\sin^{-1} x - \cos^{-1} x)
$$

Differentiating term by term for $-1 < x < 1$:

$$
\frac{dy}{dx} = \frac{2}{\pi}\left[\frac{1}{\sqrt{1 - x^2}} - \left(-\frac{1}{\sqrt{1 - x^2}}\right)\right] = \frac{4}{\pi\sqrt{1 - x^2}}
$$

---

### Example 6: Combining Trig and Inverse Trig Simplification (Medium)

Evaluate:
1. $D\left(\frac{\sin 2x}{1 + \cos 2x}\right)$
2. $D\left(\tan(\tan^{-1} x)\right)$
3. $D\left(\frac{\sin 2x}{1 + \cos 2x}\tan(\tan^{-1} x)\right)$

**Idea / Strategy:** Simplify the half-angle trigonometric ratio using $\sin 2x = 2\sin x \cos x$ and $1 + \cos 2x = 2\cos^2 x$, and simplify $\tan(\tan^{-1} x) = x$ (for $x \in \mathbb{R}$).

1. For $\frac{\sin 2x}{1 + \cos 2x}$ ($\cos x \ne 0$):

$$
\frac{\sin 2x}{1 + \cos 2x} = \frac{2\sin x \cos x}{1 + (2\cos^2 x - 1)} = \frac{2\sin x \cos x}{2\cos^2 x} = \tan x
$$

Therefore:

$$
D\left(\frac{\sin 2x}{1 + \cos 2x}\right) = D(\tan x) = \sec^2 x
$$

2. For $\tan(\tan^{-1} x)$: since $\tan(\tan^{-1} x) = x$ for all $x \in \mathbb{R}$:

$$
D(\tan(\tan^{-1} x)) = D(x) = 1
$$

3. For the product $\frac{\sin 2x}{1 + \cos 2x}\tan(\tan^{-1} x)$ ($\cos x \ne 0$):

$$
y = (\tan x) \cdot x = x\tan x
$$

Applying the product rule $D(u \cdot v) = u v' + v u'$:

$$
D(x\tan x) = x \cdot \sec^2 x + \tan x \cdot 1 = x\sec^2 x + \tan x
$$

---

### Example 7: Mixed Standard, Trig, and Inverse Trig Expression (Medium)

If $y = e^x + 3\ln x - 4\tan^{-1} x + \sin 3x + 4\sin^3 x$ ($x > 0$), find $\frac{dy}{dx}$.

**Idea / Strategy:** Spot the triple-angle identity $\sin 3x = 3\sin x - 4\sin^3 x$ so the $\sin^3 x$ terms cancel cleanly before differentiation.

$$
y = e^x + 3\ln x - 4\tan^{-1} x + (3\sin x - 4\sin^3 x) + 4\sin^3 x
$$

$$
y = e^x + 3\ln x - 4\tan^{-1} x + 3\sin x
$$

Differentiating term by term:

$$
\frac{dy}{dx} = e^x + \frac{3}{x} - \frac{4}{1 + x^2} + 3\cos x
$$

---

### Example 8: Piecewise Behaviour of Inverse Trig Compositions (JEE Level)

If $f(x) = \sin^{-1}\left(\frac{2x}{1 + x^2}\right)$, find:
1. $f'(2)$
2. $f'\left(\frac{1}{2}\right)$
3. $f'(1)$

**Idea / Strategy:** Substitute $x = \tan \theta$ where $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, then carefully split $\sin^{-1}(\sin 2\theta)$ according to the principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ of $\sin^{-1}$. Never assume $\sin^{-1}(\sin 2\theta) = 2\theta$ for all $x$.

Let $x = \tan \theta$ with $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, so $2\theta \in (-\pi, \pi)$ and $y = \sin^{-1}(\sin 2\theta)$.

Splitting $2\theta$ into intervals:

$$
y = \begin{cases} \pi - 2\theta, & \frac{\pi}{2} < 2\theta < \pi \quad (x > 1) \\ 2\theta, & -\frac{\pi}{2} \le 2\theta \le \frac{\pi}{2} \quad (-1 \le x \le 1) \\ -(\pi + 2\theta), & -\pi < 2\theta < -\frac{\pi}{2} \quad (x < -1) \end{cases}
$$

Substituting $\theta = \tan^{-1} x$:

$$
f(x) = \begin{cases} \pi - 2\tan^{-1} x, & x > 1 \\ 2\tan^{-1} x, & -1 \le x \le 1 \\ -(\pi + 2\tan^{-1} x), & x < -1 \end{cases}
$$

Differentiating on each open interval:

$$
f'(x) = \begin{cases} -\frac{2}{1 + x^2}, & x > 1 \\ \frac{2}{1 + x^2}, & -1 < x < 1 \\ -\frac{2}{1 + x^2}, & x < -1 \end{cases}
$$

Now evaluate at each point:
1. Since $2 > 1$:

$$
f'(2) = -\frac{2}{1 + 2^2} = -\frac{2}{5}
$$

2. Since $-1 < \frac{1}{2} < 1$:

$$
f'\left(\frac{1}{2}\right) = \frac{2}{1 + \left(\frac{1}{2}\right)^2} = \frac{2}{\frac{5}{4}} = \frac{8}{5}
$$

3. At $x = 1$, check the right-hand derivative (RHD) and left-hand derivative (LHD):

$$
f'(1^+) = -\frac{2}{1 + 1^2} = -1, \qquad f'(1^-) = \frac{2}{1 + 1^2} = +1
$$

Since $f'(1^+) \ne f'(1^-)$, $f'(1)$ **does not exist** (non-differentiable at $x = 1$).

---

## Derivatives and Graphs of Special Functions

Special functions such as $|x|$, $[x]$, $\{x\}$, and $\operatorname{sgn}(x)$ behave like simple lines on open intervals, so their derivatives are easy *away* from their transition points. However, at sharp corners or jump discontinuities, the left-hand derivative and right-hand derivative fail to match making them **non-differentiable** at those exact points.

### 1. Modulus Function

The modulus function is defined piecewise as:

$$
f(x) = |x| = \begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}
$$

Its graph is a V-shape with a sharp corner at $(0, 0)$: the ray $y = x$ for $x \ge 0$ and the ray $y = -x$ for $x < 0$.

- For $x > 0$, the slope is $1$.
- For $x < 0$, the slope is $-1$.
- At $x = 0$, the LHD is $-1$ and the RHD is $+1$, so $|x|$ is **non-differentiable at $x = 0$**.

$$
\frac{d}{dx}(|x|) = \begin{cases} 1, & x > 0 \\ -1, & x < 0 \end{cases}
$$

### 2. Greatest Integer Function

The greatest integer function $f(x) = [x]$ returns the largest integer less than or equal to $x$. Its graph consists of horizontal step segments of length $1$: on each interval $[n, n+1)$ ($n \in \mathbb{I}$), $[x] = n$, with a solid dot at $(n, n)$ and an open circle at $(n+1, n)$.

![Step graph of the greatest integer function (x) with jump discontinuities at integers](content/jee/mathematics/definite-integration/assets/floor-function.webp)
*Figure: Step graph of $f(x) = [x]$ showing zero slope between integers and jump discontinuities at every integer $x \in \mathbb{I}$.*

- Whenever $x$ is **not an integer** ($x \notin \mathbb{I}$), $[x]$ is locally constant, so its derivative is $0$.
- Whenever $x$ **is an integer** ($x \in \mathbb{I}$), the graph has a jump discontinuity, so $[x]$ is **non-differentiable at all $x \in \mathbb{I}$**.

$$
\frac{d}{dx}([x]) = 0, \quad x \notin \mathbb{I} \quad (\text{non-differentiable at } x \in \mathbb{I})
$$

### 3. Fractional Part Function

The fractional part function is defined as $\{x\} = x - [x]$, taking values in $[0, 1)$. On each interval $[n, n+1)$ ($n \in \mathbb{I}$), $\{x\} = x - n$, forming a repeating sawtooth pattern of line segments of slope $1$ from $(n, 0)$ (solid dot) to $(n+1, 1)$ (open circle).

![Sawtooth graph of the fractional part function](content/jee/mathematics/functions/assets/fractional-part-graph.webp)
*Figure: The fractional part function repeats as a unit-slope sawtooth with jump discontinuities at every integer.*

- For $x \notin \mathbb{I}$, $\{x\} = x - n$ has constant slope $1$.
- For $x \in \mathbb{I}$, the graph jumps from $1^-$ down to $0$, so $\{x\}$ is **non-differentiable at all $x \in \mathbb{I}$**.

$$
\frac{d}{dx}(\{x\}) = 1, \quad x \notin \mathbb{I} \quad (\text{non-differentiable at } x \in \mathbb{I})
$$

### 4. Signum Function

The signum function extracts the sign of $x$:

![Graph of the signum function sgn(x) with horizontal rays at y = 1 and y = -1 and a point at the origin](assets/signum-function.webp)
*Figure: Graph of $f(x) = \operatorname{sgn}(x)$ showing zero derivative for $x \ne 0$ and a jump discontinuity at $x = 0$.*

$$
\operatorname{sgn}(x) = \begin{cases} 1, & x > 0 \\ 0, & x = 0 \\ -1, & x < 0 \end{cases}
$$

Its graph consists of a horizontal ray $y = 1$ for $x > 0$ (open circle at $(0, 1)$), an isolated dot at $(0, 0)$, and a horizontal ray $y = -1$ for $x < 0$ (open circle at $(0, -1)$).

- For $x \ne 0$, $\operatorname{sgn}(x)$ is constant ($1$ or $-1$), so its derivative is $0$.
- At $x = 0$, the graph has a jump discontinuity, so $\operatorname{sgn}(x)$ is **non-differentiable at $x = 0$**.

$$
\frac{d}{dx}(\operatorname{sgn} x) = 0, \quad x \ne 0 \quad (\text{non-differentiable at } x = 0)
$$

### Summary of Special Function Derivatives

| Function | Piecewise / Interval Form | Derivative | Non-Differentiable Points |
| :--- | :--- | :--- | :--- |
| $|x|$ | $x$ ($x \ge 0$), $-x$ ($x < 0$) | $1$ ($x > 0$), $-1$ ($x < 0$) | $x = 0$ (sharp corner) |
| $[x]$ | $n$ on $[n, n+1)$ | $0$ ($x \notin \mathbb{I}$) | $x \in \mathbb{I}$ (jump discontinuity) |
| $\{x\}$ | $x - n$ on $[n, n+1)$ | $1$ ($x \notin \mathbb{I}$) | $x \in \mathbb{I}$ (jump discontinuity) |
| $\operatorname{sgn}(x)$ | $1$ ($x > 0$), $0$ ($x = 0$), $-1$ ($x < 0$) | $0$ ($x \ne 0$) | $x = 0$ (jump discontinuity) |

---

### Example 9: Derivative of $\ln |x|$ (Easy)

If $y = \ln |x|$ ($x \ne 0$), find (i) $\frac{dy}{dx}$ and (ii) $\frac{d^2y}{dx^2}$.

**Idea / Strategy:** Split $|x|$ into two branches ($x > 0$ and $x < 0$), differentiate each branch, and check if both branches produce the same formula.

1. Case $x > 0$: $|x| = x$, so $y = \ln x$.

$$
\frac{dy}{dx} = \frac{1}{x}
$$

2. Case $x < 0$: $|x| = -x$, so $y = \ln(-x)$. By the chain rule:

$$
\frac{dy}{dx} = \frac{1}{-x} \cdot (-1) = \frac{1}{x}
$$

Thus, for all $x \ne 0$:

$$
\frac{dy}{dx} = \frac{1}{x}
$$

Differentiating once more for $x \ne 0$:

$$
\frac{d^2y}{dx^2} = -\frac{1}{x^2}
$$

---

### Example 10: Differentiating Expressions with $[x]$, $\{x\}$, and $\operatorname{sgn}(x)$ (Medium)

Find $\frac{dy}{dx}$ at $x = 2.5$ and state the points of non-differentiability for:

$$
y = [x] + \{x\}^2 + \operatorname{sgn}(x)
$$

**Idea / Strategy:** Evaluate the derivative away from integers and $x = 0$ using the special function derivative rules, and identify all points where any component is non-differentiable.

For $x \notin \mathbb{I}$ (which also ensures $x \ne 0$):
- $\frac{d}{dx}([x]) = 0$
- $\frac{d}{dx}(\{x\}^2) = 2\{x\} \cdot \frac{d}{dx}(\{x\}) = 2\{x\} \cdot 1 = 2\{x\}$
- $\frac{d}{dx}(\operatorname{sgn} x) = 0$

Therefore, for $x \notin \mathbb{I}$:

$$
\frac{dy}{dx} = 0 + 2\{x\} + 0 = 2\{x\}
$$

At $x = 2.5$, $\{2.5\} = 2.5 - 2 = 0.5$, so:

$$
\left.\frac{dy}{dx}\right|_{x = 2.5} = 2(0.5) = 1
$$

**Non-differentiable points:** $[x]$ and $\{x\}$ are non-differentiable at all $x \in \mathbb{I}$, and $\operatorname{sgn}(x)$ is non-differentiable at $x = 0$ (which is already in $\mathbb{I}$). Note that $[x] + \{x\}^2 + \operatorname{sgn}(x)$ has jump discontinuities at every integer $x \in \mathbb{I}$, so it is non-differentiable at all $x \in \mathbb{I}$.

---

### Example 11: Checking Differentiability When $f'(x)$ Appears Undefined (JEE Level)

Examine the differentiability of $f(x) = x^{1/3}\sin x$ at $x = 0$.

**Idea / Strategy:** If a formal derivative formula $f'(x)$ appears undefined at $x = c$, it is **wrong** to immediately conclude $f(x)$ is non-differentiable at $x = c$. Always verify using the LHD and RHD from first principles.

Using the product rule for $x \ne 0$:

$$
f'(x) = x^{1/3}\cos x + \frac{1}{3}x^{-2/3}\sin x = x^{1/3}\cos x + \frac{\sin x}{3x^{2/3}}
$$

At $x = 0$, the term $\frac{\sin x}{3x^{2/3}}$ looks like $\frac{0}{0}$. Checking RHD and LHD at $x = 0$ (with $f(0) = 0$):

$$
f'(0^+) = \lim_{h \to 0^+} \frac{h^{1/3}\sin h - 0}{h} = \lim_{h \to 0^+} h^{1/3} \cdot \frac{\sin h}{h} = 0 \cdot 1 = 0
$$

$$
f'(0^-) = \lim_{h \to 0^+} \frac{(-h)^{1/3}\sin(-h) - 0}{-h} = \lim_{h \to 0^+} (-h)^{1/3} \cdot \frac{\sin h}{h} = 0 \cdot 1 = 0
$$

Since $f'(0^+) = f'(0^-) = 0$, $f(x)$ **is differentiable at $x = 0$**, and $f'(0) = 0$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Constant | $\frac{d}{dx}(c) = 0$ | $c \in \mathbb{R}$ |
| Power | $\frac{d}{dx}(x^n) = n x^{n-1}$ | $x \ne 0$ if $n < 1$ |
| Exponential | $\frac{d}{dx}(e^x) = e^x$, $\frac{d}{dx}(a^x) = a^x \ln a$ | $a > 0$ |
| Logarithmic | $\frac{d}{dx}(\ln x) = \frac{1}{x}$, $\frac{d}{dx}(\log_a x) = \frac{1}{x}\log_a e$ | $x > 0$; $a > 0, a \ne 1$ |
| Trig ($\sin, \cos, \tan$) | $\cos x$, $-\sin x$, $\sec^2 x$ | $\cos x \ne 0$ for $\tan x$ |
| Trig ($\sec, \operatorname{cosec}, \cot$) | $\sec x \tan x$, $-\operatorname{cosec} x \cot x$, $-\operatorname{cosec}^2 x$ | Denominators $\ne 0$ |
| Inverse Sine / Cosine | $\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1-x^2}}$, $\frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1-x^2}}$ | $-1 < x < 1$ |
| Inverse Tangent / Cotangent | $\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1+x^2}$, $\frac{d}{dx}(\cot^{-1} x) = -\frac{1}{1+x^2}$ | $x \in \mathbb{R}$ |
| Inverse Secant / Cosecant | $\frac{d}{dx}(\sec^{-1} x) = \frac{1}{|x|\sqrt{x^2-1}}$, $\frac{d}{dx}(\operatorname{cosec}^{-1} x) = -\frac{1}{|x|\sqrt{x^2-1}}$ | $|x| > 1$ |
| Modulus | $\frac{d}{dx}(|x|) = 1$ ($x > 0$), $-1$ ($x < 0$) | Non-diff. at $x = 0$ |
| Greatest Integer | $\frac{d}{dx}([x]) = 0$ | $x \notin \mathbb{I}$; non-diff. at $x \in \mathbb{I}$ |
| Fractional Part | $\frac{d}{dx}(\{x\}) = 1$ | $x \notin \mathbb{I}$; non-diff. at $x \in \mathbb{I}$ |
| Signum | $\frac{d}{dx}(\operatorname{sgn} x) = 0$ | $x \ne 0$; non-diff. at $x = 0$ |

---

## Common Mistakes and JEE Traps

1. **Treating $e^\pi$ or $\pi^e$ as variable exponentials:**
   - **Wrong:** $D(e^\pi) = \pi e^{\pi - 1}$ or $D(e^\pi) = e^\pi$.
   - **Right:** Both $e$ and $\pi$ are constants, so $D(e^\pi) = 0$.

2. **Forgetting $|x|$ in the derivative of $\sec^{-1} x$ and $\operatorname{cosec}^{-1} x$:**
   - **Wrong:** $\frac{d}{dx}(\sec^{-1} x) = \frac{1}{x\sqrt{x^2 - 1}}$.
   - **Right:** $\frac{d}{dx}(\sec^{-1} x) = \frac{1}{|x|\sqrt{x^2 - 1}}$ for $|x| > 1$. Because $\sec^{-1} x$ is strictly increasing on both $(-\infty, -1)$ and $(1, \infty)$, its derivative must always be positive!

3. **Assuming $\frac{d}{dx}([x]) = 0$ for all real $x$:**
   - **Wrong:** Writing $\frac{d}{dx}([x]) = 0$ at $x = 2$.
   - **Right:** $\frac{d}{dx}([x]) = 0$ only for $x \notin \mathbb{I}$. At every integer $x \in \mathbb{I}$, $[x]$ has a jump discontinuity and is non-differentiable.

4. **Using $\frac{d}{dx}(\sin^{-1} x)$ at endpoints $x = \pm 1$ or assuming $f'(c)$ undefined implies non-differentiability:**
   - **Wrong:** Saying $\sin^{-1} x$ is differentiable on $[-1, 1]$ or concluding $x^{1/3}\sin x$ is non-differentiable at $x = 0$ because the product-rule formula has $x^{2/3}$ in the denominator.
   - **Right:** $\frac{d}{dx}(\sin^{-1} x)$ requires $-1 < x < 1$ (strict inequality). And whenever a derivative formula looks undefined at a point, always check LHD and RHD from first principles.

---

## Quick Check (Try It Yourself)

### Question 1
Find $\frac{d}{dx}\left(\pi^x + x^\pi + \pi^\pi\right)$ for $x > 0$.

<details>
<summary>Show Answer & Explanation</summary>

Differentiate each term using the exponential rule, power rule, and constant rule:

$$\frac{d}{dx}(\pi^x) = \pi^x \ln \pi$$

$$\frac{d}{dx}(x^\pi) = \pi x^{\pi - 1}$$

$$\frac{d}{dx}(\pi^\pi) = 0$$

Adding them together:

$$\frac{d}{dx}\left(\pi^x + x^\pi + \pi^\pi\right) = \pi^x \ln \pi + \pi x^{\pi - 1}$$

</details>

### Question 2
Evaluate $\frac{d}{dx}\left(\sec^{-1} x + \operatorname{cosec}^{-1} x\right)$ at $x = -2$.

<details>
<summary>Show Answer & Explanation</summary>

For $|x| > 1$ (including $x = -2$), $\sec^{-1} x + \operatorname{cosec}^{-1} x = \frac{\pi}{2}$ (a constant), or directly from the derivative table:

$$\frac{d}{dx}(\sec^{-1} x) + \frac{d}{dx}(\operatorname{cosec}^{-1} x) = \frac{1}{|x|\sqrt{x^2 - 1}} - \frac{1}{|x|\sqrt{x^2 - 1}} = 0$$

At $x = -2$, the derivative is $0$.

</details>

### Question 3
Find $\frac{d}{dx}\left(|x| + [x] + \{x\}\right)$ at (a) $x = -1.7$ and (b) $x = 3$.

<details>
<summary>Show Answer & Explanation</summary>

First notice that $[x] + \{x\} = x$ for all $x \in \mathbb{R}$, so the expression simplifies to:

$$f(x) = |x| + x = \begin{cases} 2x, & x \ge 0 \\ 0, & x < 0 \end{cases}$$

(a) At $x = -1.7 < 0$, $f(x) = 0$, so $f'(-1.7) = 0$. (Alternatively, using individual derivatives for $x = -1.7 \notin \mathbb{I}$: $-1 + 0 + 1 = 0$.)

(b) At $x = 3 > 0$, even though $[x]$ and $\{x\}$ individually jump at $x = 3$, their sum $[x] + \{x\} = x$ is smooth everywhere, and $|x| = x$ is smooth for $x > 0$. Thus $f(x) = 2x$ around $x = 3$, giving $f'(3) = 2$.

</details>

