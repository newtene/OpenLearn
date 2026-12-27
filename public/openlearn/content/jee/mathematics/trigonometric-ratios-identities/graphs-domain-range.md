# Graphs, Domains, Ranges, and Periodicity of Trigonometric Functions

## Introduction

Trigonometric functions are not just static ratios of sides in a right-angled triangle; they are **circular functions** defined for any real number $\theta$ using a point $P(x, y)$ on a circle of radius $r$, where $\sin\theta = \frac{y}{r}$ and $\cos\theta = \frac{x}{r}$. As the angle $\theta$ increases or decreases without bound, the point $P(x, y)$ revolves around the circle repeatedly, causing all six trigonometric ratios to repeat their values in regular cycles.

Understanding the **graphs, domains, ranges, and periodicity** of these six functions is essential for JEE Mathematics because it allows you to:
- Instantly determine whether a trigonometric equation has solutions (by checking if a target value lies inside the function's range).
- Count the exact number of solutions in a given interval without missing roots or including extraneous ones.
- Spot hidden domain restrictions (points where $\tan x$, $\cot x$, $\sec x$, or $\operatorname{cosec} x$ are not defined) that frequently appear in JEE traps.

**Prerequisites:** Radian measure ($\pi\text{ radians} = 180^\circ$), basic reciprocal identities ($\operatorname{cosec}\theta = \frac{1}{\sin\theta}$, $\sec\theta = \frac{1}{\cos\theta}$, $\cot\theta = \frac{1}{\tan\theta}$), and the signs of trigonometric ratios across the four quadrants.

---

## Circular Definitions and Periodicity

On a circle of radius $r$ centered at the origin, adding or subtracting a full revolution of $2\pi$ radians ($360^\circ$) brings the terminal ray back to the exact same position $P(x, y)$. Consequently, for any integer $n \in \mathbb{I}$:

$$
\sin(2n\pi + \theta) = \sin\theta, \qquad \cos(2n\pi + \theta) = \cos\theta
$$

Because $\operatorname{cosec}\theta = \frac{1}{\sin\theta}$ and $\sec\theta = \frac{1}{\cos\theta}$, they also repeat every $2\pi$. In contrast, $\tan\theta$ and $\cot\theta$ repeat after half a revolution, i.e., every $\pi$ radians ($180^\circ$):

$$
\tan(n\pi + \theta) = \tan\theta, \qquad \cot(n\pi + \theta) = \cot\theta, \quad n \in \mathbb{I}
$$

This smallest positive interval after which a function repeats its values is called its **fundamental period** ($2\pi$ for $\sin x, \cos x, \sec x, \operatorname{cosec} x$; $\pi$ for $\tan x, \cot x$).

### Example 1: Evaluating Sine and Cosine for Large Angles (Easy)

Find the values of (a) $\sin\left(\frac{31\pi}{3}\right)$ and (b) $\cos(-1710^\circ)$.

**Idea / Strategy:** Use the $2\pi$ ($360^\circ$) periodicity of $\sin x$ and $\cos x$ to strip away full revolutions until the remaining angle lies in $[0, 2\pi)$ or $[0^\circ, 360^\circ)$.

**Step-by-step Solution:**

**(a)** Since $\sin x$ repeats after an interval of $2\pi$, split $\frac{31\pi}{3}$ into an even multiple of $\pi$ plus a remainder:

$$
\sin\left(\frac{31\pi}{3}\right) = \sin\left(10\pi + \frac{\pi}{3}\right)
$$

Because $10\pi = 5 \times 2\pi$ represents $5$ full revolutions:

$$
\sin\left(10\pi + \frac{\pi}{3}\right) = \sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}
$$

**(b)** Since $\cos x$ repeats after an interval of $360^\circ$, add a suitable multiple of $360^\circ$ to $-1710^\circ$:

$$
\cos(-1710^\circ) = \cos(-1710^\circ + 5 \times 360^\circ) = \cos(-1710^\circ + 1800^\circ) = \cos 90^\circ = 0
$$

---

### Example 2: Evaluating All Six Ratios via Periodicity (Medium)

Find the values of: (a) $\sin 765^\circ$, (b) $\operatorname{cosec}(-1410^\circ)$, (c) $\tan\left(\frac{19\pi}{3}\right)$, (d) $\sin\left(-\frac{11\pi}{3}\right)$, and (e) $\cot\left(-\frac{15\pi}{4}\right)$.

**Idea / Strategy:** Add or subtract multiples of $2\pi$ ($360^\circ$) for $\sin x$ and $\operatorname{cosec} x$, and multiples of $\pi$ ($180^\circ$) for $\tan x$ and $\cot x$.

**Step-by-step Solution:**

**(a)** Period of $\sin x$ is $360^\circ$:

$$
\sin 765^\circ = \sin(2 \times 360^\circ + 45^\circ) = \sin 45^\circ = \frac{1}{\sqrt{2}}
$$

**(b)** Period of $\operatorname{cosec} x$ is $360^\circ$:

$$
\operatorname{cosec}(-1410^\circ) = \operatorname{cosec}(-1410^\circ + 4 \times 360^\circ) = \operatorname{cosec}(-1410^\circ + 1440^\circ) = \operatorname{cosec} 30^\circ = 2
$$

**(c)** Period of $\tan x$ is $\pi$:

$$
\tan\left(\frac{19\pi}{3}\right) = \tan\left(6\pi + \frac{\pi}{3}\right) = \tan\left(\frac{\pi}{3}\right) = \tan 60^\circ = \sqrt{3}
$$

**(d)** Period of $\sin x$ is $2\pi$:

$$
\sin\left(-\frac{11\pi}{3}\right) = \sin\left(-\frac{11\pi}{3} + 2 \times 2\pi\right) = \sin\left(-\frac{11\pi}{3} + 4\pi\right) = \sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}
$$

**(e)** Period of $\cot x$ is $\pi$:

$$
\cot\left(-\frac{15\pi}{4}\right) = \cot\left(-\frac{15\pi}{4} + 4\pi\right) = \cot\left(\frac{\pi}{4}\right) = 1
$$

---

## Graphs of the Six Trigonometric Functions

### 1. Sine ($y = \sin x$) and Cosine ($y = \cos x$)

**Intuition:** As $\theta$ moves from $0$ to $\frac{\pi}{2}$ on the circle of radius $r$, $y$ increases from $0$ to $r$ ($\sin\theta$ rises from $0$ to $1$) while $x$ decreases from $r$ to $0$ ($\cos\theta$ falls from $1$ to $0$). Continuing around the circle produces smooth, continuous waves bounded between $y = -1$ and $y = 1$.

![Graphs of y = sin(x) and y = cos(x) showing periodicity and bounds between -1 and 1](assets/sine-cosine-plot.webp)
*Figure: Graphs of y = sin(x) and y = cos(x), both periodic with period 2pi and range [-1, 1].*

- **For $y = \sin x$:**
  - **Domain:** $x \in \mathbb{R}$ (no vertical asymptotes).
  - **Range:** $y \in [-1, 1]$.
  - **Period:** $2\pi$.
  - **Zeros ($x$-intercepts):** $x = n\pi$ ($n \in \mathbb{I}$), i.e., $\dots, -2\pi, -\pi, 0, \pi, 2\pi, \dots$
  - **Extrema:** Maxima of $1$ at $\left(\frac{\pi}{2}, 1\right), \left(-\frac{3\pi}{2}, 1\right), \dots$ i.e., $x = 2n\pi + \frac{\pi}{2}$; Minima of $-1$ at $\left(-\frac{\pi}{2}, -1\right), \left(\frac{3\pi}{2}, -1\right), \dots$ i.e., $x = 2n\pi - \frac{\pi}{2}$ (or $2n\pi + \frac{3\pi}{2}$).

- **For $y = \cos x$:**
  - **Domain:** $x \in \mathbb{R}$ (no vertical asymptotes).
  - **Range:** $y \in [-1, 1]$.
  - **Period:** $2\pi$.
  - **Zeros ($x$-intercepts):** Odd multiples of $\frac{\pi}{2}$, i.e., $x = (2n - 1)\frac{\pi}{2}$ ($n \in \mathbb{I}$): $\dots, -\frac{3\pi}{2}, -\frac{\pi}{2}, \frac{\pi}{2}, \frac{3\pi}{2}, \dots$
  - **Extrema:** Maxima of $1$ at $(-2\pi, 1), (0, 1), (2\pi, 1), \dots$ i.e., $x = 2m\pi$; Minima of $-1$ at $(-\pi, -1), (\pi, -1), \dots$ i.e., $x = (2m - 1)\pi$.

### Example 3: Counting Solutions in a Bounded Sine Equation (Easy)

Find the number of solutions of the equation $(2\sin\theta - 1)(\sin\theta - 2) = 0$ in $(0, \pi)$.

**Idea / Strategy:** Factor the equation and check each branch against the range $[-1, 1]$ of $\sin\theta$.

**Step-by-step Solution:**

Setting each factor to zero gives:

$$
\sin\theta = \frac{1}{2} \quad \text{or} \quad \sin\theta = 2
$$

Since $-1 \le \sin\theta \le 1$ for all real $\theta$, the equation $\sin\theta = 2$ has **no solution**.

For $\sin\theta = \frac{1}{2}$ in $(0, \pi)$, the sine graph is positive in the first and second quadrants:

$$
\theta = 30^\circ \quad \text{or} \quad \theta = 180^\circ - 30^\circ = 150^\circ
$$

Hence, there are **$2$ solutions** in $(0, \pi)$.

---

### Example 4: Comparing $\sin x$ and $\cos x$ at Radian Values (Medium)

Determine whether each statement is True or False:
(a) $\cos 1 - \sin 1 > 0$
(b) $\frac{\sin 4}{\sin 6}$ is negative.

**Idea / Strategy:** Convert radian measures using $1^c \approx 57.2^\circ$ (since $1^c = \frac{180^\circ}{\pi} \approx 57.2^\circ$) and use the graphs/quadrant signs of $\sin x$ and $\cos x$.

**Step-by-step Solution:**

**(a)** Here $1$ means $1$ radian $\approx 57.2^\circ$, which lies in $(45^\circ, 90^\circ)$. In the interval $(45^\circ, 90^\circ)$, the graph of $\sin\theta$ rises above $\cos\theta$, so $\sin\theta > \cos\theta$. Thus $\sin 1 > \cos 1$, which means $\cos 1 - \sin 1 < 0$. Therefore, the statement is **False**.

**(b)** Approximate $4$ radians and $6$ radians in degrees:

$$
4^c \approx 4 \times 57^\circ = 228^\circ \quad (\text{3rd quadrant}), \qquad 6^c \approx 6 \times 57^\circ = 342^\circ \quad (\text{4th quadrant})
$$

Using allied angle reductions:

$$
\sin 228^\circ = \sin(180^\circ + 48^\circ) = -\sin 48^\circ < 0
$$

$$
\sin 342^\circ = \sin(360^\circ - 18^\circ) = -\sin 18^\circ < 0
$$

Since both numerator and denominator are negative, $\frac{\sin 4}{\sin 6} > 0$ (positive). Therefore, the statement is **False**.

---

### 2. Tangent ($y = \tan x$) and Cotangent ($y = \cot x$)

**Intuition:** Since $\tan x = \frac{\sin x}{\cos x}$ and $\cot x = \frac{\cos x}{\sin x}$, each function blows up to $\pm\infty$ wherever its denominator is zero, creating **vertical asymptotes**. Between consecutive asymptotes, $\tan x$ is strictly increasing from $-\infty$ to $+\infty$, whereas $\cot x$ is strictly decreasing from $+\infty$ to $-\infty$.

![Graph of y = cot(x) with vertical asymptotes at integral multiples of pi](assets/cotangent-graph.webp)
*Figure: Graph of y = cot(x), periodic with period pi and vertical asymptotes at integral multiples of pi.*

![Graph of y = tan(x) with vertical asymptotes at odd multiples of pi/2](assets/tangent-graph.webp)
*Figure: Graph of y = tan(x), periodic with period pi and vertical asymptotes at odd multiples of pi/2.*

- **For $y = \tan x$:**
  - **Domain:** $\mathbb{R} - \left\{(2n + 1)\frac{\pi}{2} : n \in \mathbb{I}\right\}$ (undefined where $\cos x = 0$).
  - **Vertical Asymptotes:** $x = (2n + 1)\frac{\pi}{2}$, i.e., $\dots, -\frac{3\pi}{2}, -\frac{\pi}{2}, \frac{\pi}{2}, \frac{3\pi}{2}, \dots$
  - **Range:** $\mathbb{R} = (-\infty, \infty)$ (no global maxima or minima).
  - **Period:** $\pi$.
  - **Zeros ($x$-intercepts):** $x = n\pi$ ($n \in \mathbb{I}$).

- **For $y = \cot x$:**
  - **Domain:** $\mathbb{R} - \{n\pi : n \in \mathbb{I}\}$ (undefined where $\sin x = 0$).
  - **Vertical Asymptotes:** $x = n\pi$, i.e., $\dots, -\pi, 0, \pi, 2\pi, \dots$
  - **Range:** $\mathbb{R} = (-\infty, \infty)$ (no global maxima or minima).
  - **Period:** $\pi$.
  - **Zeros ($x$-intercepts):** $x = (2n - 1)\frac{\pi}{2}$ ($n \in \mathbb{I}$), i.e., $\dots, -\frac{\pi}{2}, \frac{\pi}{2}, \frac{3\pi}{2}, \dots$

### Example 5: Counting Solutions of $\cot\theta = 1$ in $(-2\pi, 2\pi)$ (Medium)

Find the number of solutions of $\cot\theta = 1$ in $(-2\pi, 2\pi)$.

**Idea / Strategy:** Find all solutions in one positive period $(0, \pi)$ or in $(0, 2\pi)$, then shift by the fundamental period $\pi$ to cover the entire interval $(-2\pi, 2\pi)$.

**Step-by-step Solution:**

In $(0, 2\pi)$, $\cot\theta = 1$ occurs in the first and third quadrants:

$$
\theta = \frac{\pi}{4} = 45^\circ \quad \text{and} \quad \theta = \pi + \frac{\pi}{4} = \frac{5\pi}{4} = 225^\circ
$$

Since $\cot\theta$ has period $\pi$, we subtract $\pi$ and $2\pi$ from $\frac{\pi}{4}$ to find all solutions in $(-2\pi, 0)$:

$$
\theta = \frac{\pi}{4} - \pi = -\frac{3\pi}{4}, \qquad \theta = \frac{\pi}{4} - 2\pi = -\frac{7\pi}{4}
$$

All four values $-\frac{7\pi}{4}, -\frac{3\pi}{4}, \frac{\pi}{4}, \frac{5\pi}{4}$ lie strictly inside $(-2\pi, 2\pi)$ and avoid the asymptotes $x = n\pi$. Thus, there are **$4$ solutions**.

---

### 3. Secant ($y = \sec x$) and Cosecant ($y = \operatorname{cosec} x$)

**Intuition:** Because $\sec x = \frac{1}{\cos x}$ and $\operatorname{cosec} x = \frac{1}{\sin x}$, wherever $|\cos x| \le 1$ or $|\sin x| \le 1$, their reciprocals must have magnitude $\ge 1$. That is why the strip $-1 < y < 1$ is completely empty on both graphs! Each U-shaped or inverted-U-shaped branch touches $y = 1$ or $y = -1$ at the extrema of $\cos x$ or $\sin x$, and approaches vertical asymptotes where $\cos x = 0$ or $\sin x = 0$.

![Graph of y = cosec(x) showing branches outside (-1, 1) and vertical asymptotes at integral multiples of pi](assets/cosecant-graph.webp)
*Figure: Graph of y = cosec(x), periodic with period 2pi and range (-infinity, -1] U [1, infinity).*

- **For $y = \sec x$:**
  - **Domain:** $\mathbb{R} - \left\{(2n + 1)\frac{\pi}{2} : n \in \mathbb{I}\right\}$.
  - **Vertical Asymptotes:** $x = (2n + 1)\frac{\pi}{2}$ ($n \in \mathbb{I}$), i.e., $-\frac{\pi}{2}, \frac{\pi}{2}, \frac{3\pi}{2}, \dots$
  - **Range:** $(-\infty, -1] \cup [1, \infty)$.
  - **Period:** $2\pi$.
  - **Local Extrema:** Local minima of $1$ at $x = 2m\pi$ (e.g., $(0, 1)$); local maxima of $-1$ at $x = (2m - 1)\pi$ (e.g., $(\pi, -1)$). No global maxima or minima.

- **For $y = \operatorname{cosec} x$:**
  - **Domain:** $\mathbb{R} - \{n\pi : n \in \mathbb{I}\}$.
  - **Vertical Asymptotes:** $x = n\pi$ ($n \in \mathbb{I}$), i.e., $-\pi, 0, \pi, 2\pi, \dots$
  - **Range:** $(-\infty, -1] \cup [1, \infty)$.
  - **Period:** $2\pi$.
  - **Local Extrema:** Local minima of $1$ at $x = 2n\pi + \frac{\pi}{2}$ (e.g., $(\frac{\pi}{2}, 1)$); local maxima of $-1$ at $x = 2n\pi - \frac{\pi}{2}$ (e.g., $(-\frac{\pi}{2}, -1), (\frac{3\pi}{2}, -1)$). No global maxima or minima.

### Example 6: Finding Values for $\operatorname{cosec}\theta = -2$ in $(0, 2\pi)$ (Easy)

If $\operatorname{cosec}\theta = -2$, find the two possible values of $\theta$ in $(0, 2\pi)$.

**Idea / Strategy:** Convert $\operatorname{cosec}\theta$ to $\sin\theta$ using the reciprocal identity, then identify the two quadrants where sine is negative.

**Step-by-step Solution:**

Given $\operatorname{cosec}\theta = -2$ (i.e., $\operatorname{cosec}\theta + 2 = 0$):

$$
\sin\theta = -\frac{1}{2}
$$

Since $\sin\frac{\pi}{6} = \frac{1}{2}$ and sine is negative in the third and fourth quadrants:

$$
\theta = \pi + \frac{\pi}{6} = \frac{7\pi}{6} = 210^\circ \quad \text{and} \quad \theta = 2\pi - \frac{\pi}{6} = \frac{11\pi}{6} = 330^\circ
$$

Both angles avoid $n\pi$, so the two values are $210^\circ$ ($\frac{7\pi}{6}$) and $330^\circ$ ($\frac{11\pi}{6}$).

---

### Example 7: Counting Solutions of $\sec\theta = 2$ in $(-2\pi, 2\pi)$ (Medium)

Find the number of solutions of $\sec\theta = 2$ in $(-2\pi, 2\pi)$.

**Idea / Strategy:** Rewrite $\sec\theta = 2$ in terms of $\cos\theta$, find the solutions in $(0, 2\pi)$, and use the $2\pi$ periodicity of $\sec\theta$ to find the solutions in $(-2\pi, 0)$.

**Step-by-step Solution:**

Given $\sec\theta = 2$:

$$
\cos\theta = \frac{1}{2}
$$

In $(0, 2\pi)$, cosine is positive in the first and fourth quadrants:

$$
\theta = \frac{\pi}{3} = 60^\circ \quad \text{and} \quad \theta = 2\pi - \frac{\pi}{3} = \frac{5\pi}{3} = 300^\circ
$$

Since $\sec\theta$ has period $2\pi$, we subtract $2\pi$ from each solution in $(0, 2\pi)$ to obtain the solutions in $(-2\pi, 0)$:

$$
\theta = \frac{\pi}{3} - 2\pi = -\frac{5\pi}{3} \quad \text{and} \quad \theta = \frac{5\pi}{3} - 2\pi = -\frac{\pi}{3}
$$

All four angles $-\frac{5\pi}{3}, -\frac{\pi}{3}, \frac{\pi}{3}, \frac{5\pi}{3}$ lie in $(-2\pi, 2\pi)$ and are not odd multiples of $\frac{\pi}{2}$. Hence, there are **$4$ solutions**.

---

## Summary Table of Domain, Range, and Period

| T-Ratio | Domain | Range | Period |
| :--- | :--- | :--- | :--- |
| $\sin x$ | $\mathbb{R}$ | $[-1, 1]$ | $2\pi$ |
| $\cos x$ | $\mathbb{R}$ | $[-1, 1]$ | $2\pi$ |
| $\tan x$ | $\mathbb{R} - \left\{(2n + 1)\frac{\pi}{2} : n \in \mathbb{I}\right\}$ | $\mathbb{R}$ | $\pi$ |
| $\cot x$ | $\mathbb{R} - \{n\pi : n \in \mathbb{I}\}$ | $\mathbb{R}$ | $\pi$ |
| $\sec x$ | $\mathbb{R} - \left\{(2n + 1)\frac{\pi}{2} : n \in \mathbb{I}\right\}$ | $(-\infty, -1] \cup [1, \infty)$ | $2\pi$ |
| $\operatorname{cosec} x$ | $\mathbb{R} - \{n\pi : n \in \mathbb{I}\}$ | $(-\infty, -1] \cup [1, \infty)$ | $2\pi$ |

---

## Key Properties at Multiples of $\pi$ and $\frac{\pi}{2}$

From the graphs and circular definitions, we obtain the following exact values for all integers $n, m \in \mathbb{I}$:

1. **Boundedness:** $-1 \le \sin\theta \le 1$ and $-1 \le \cos\theta \le 1$. (Also $0 \le \sin^2 x, \cos^2 x \le 1$; $\sec^2 x, \operatorname{cosec}^2 x \ge 1$; $0 \le \tan^2 x, \cot^2 x < \infty$.)
2. **Sine and Tangent at integral multiples of $\pi$:**
   

$$
\sin(n\pi) = 0, \qquad \tan(n\pi) = 0 \quad (n \in \mathbb{I})
$$

3. **Cosine and Cotangent at odd integral multiples of $\frac{\pi}{2}$:**
   

$$
\cos\left((2n - 1)\frac{\pi}{2}\right) = 0, \qquad \cot\left((2n - 1)\frac{\pi}{2}\right) = 0 \quad (n \in \mathbb{I})
$$

4. **Cosine (and Secant) at even and odd integral multiples of $\pi$:**
   

$$
\cos(2m\pi) = 1, \qquad \cos((2m - 1)\pi) = -1 \quad (m \in \mathbb{I})
$$

   (The same holds for $\sec(2m\pi) = 1$ and $\sec((2m-1)\pi) = -1$.)
5. **Undefined (ND) points for Tangent and Cotangent:**
   

$$
\tan\left((2n + 1)\frac{\pi}{2}\right) = \text{ND}, \qquad \cot(n\pi) = \text{ND} \quad (n \in \mathbb{I})
$$

### Example 8: Using Properties at Multiples of $\pi$ (Easy)

Evaluate (a) $\log(\cos(12346\pi))$ and (b) determine whether $\tan(11\pi) = 0$ is True or False.

**Idea / Strategy:** Identify whether the multiple of $\pi$ is even or odd, then apply $\cos(2m\pi) = 1$ and $\tan(n\pi) = 0$.

**Step-by-step Solution:**

**(a)** Since $12346$ is an even integer, $12346\pi = 2m\pi$ with $m = 6173$. Using $\cos(2m\pi) = 1$:

$$
\log(\cos(12346\pi)) = \log(1) = 0
$$

**(b)** Since $11 \in \mathbb{I}$, using $\tan(n\pi) = 0$:

$$
\tan(11\pi) = \tan(10\pi + \pi) = \tan\pi = 0
$$

So the statement is **True**.

---

### Example 9: Range of $y = \cos^4 x - \sin^4 x$ and $y = \tan^2\left(x - \frac{\pi}{4}\right)$ (Medium)

Find the range of:
(a) $y = \cos^4 x - \sin^4 x$
(b) $y = \tan^2\left(x - \frac{\pi}{4}\right)$

**Idea / Strategy:** Simplify algebraic powers using standard identities before applying boundedness properties.

**Step-by-step Solution:**

**(a)** Factor as a difference of squares:

$$
y = (\cos^2 x - \sin^2 x)(\cos^2 x + \sin^2 x)
$$

Since $\cos^2 x + \sin^2 x = 1$ and $\cos^2 x - \sin^2 x = \cos 2x$:

$$
y = \cos 2x
$$

As $x \in \mathbb{R}$, $2x$ spans all of $\mathbb{R}$, so $\cos 2x \in [-1, 1]$. Thus, the range is **$[-1, 1]$**.

**(b)** Since $\tan\left(x - \frac{\pi}{4}\right)$ takes all real values in $(-\infty, \infty)$ on its domain $x - \frac{\pi}{4} \neq (2n+1)\frac{\pi}{2}$, its square is always non-negative with minimum $0$ (attained when $x = \frac{\pi}{4}$) and no upper bound:

$$
y \in [0, \infty)
$$

---

### Example 10: Domain Restriction Trap in Finding Range (JEE Level)

Find the range of $y = 4\tan x \cos x$.

**Idea / Strategy:** Simplify $\tan x \cos x$ to $\sin x$, **but** keep track of the original domain restriction where $\tan x$ is defined ($\cos x \neq 0$).

**Step-by-step Solution:**

Write $\tan x = \frac{\sin x}{\cos x}$, which requires $\cos x \neq 0$:

$$
y = 4 \cdot \frac{\sin x}{\cos x} \cdot \cos x = 4\sin x, \quad \forall \cos x \neq 0
$$

The condition $\cos x \neq 0$ excludes $x = \pm\frac{\pi}{2}, \pm\frac{3\pi}{2}, \dots$, i.e., $x \neq (2n+1)\frac{\pi}{2}$ ($n \in \mathbb{I}$).

At these excluded points, $\sin x$ would have attained its extreme values $+1$ and $-1$. Because those $x$-values are NOT in the domain of $y = 4\tan x \cos x$, $y$ can never equal $4(1) = 4$ or $4(-1) = -4$.

Therefore, the range is the **open** interval **$(-4, 4)$** (and NOT $[-4, 4]$).

---

## Quick Formula Summary

| Concept | Formula / Result | Condition / Domain |
| :--- | :--- | :--- |
| Boundedness of $\sin, \cos$ | $-1 \le \sin\theta \le 1$, $-1 \le \cos\theta \le 1$ | $\theta \in \mathbb{R}$ |
| Boundedness of $\sec, \operatorname{cosec}$ | $\sec\theta, \operatorname{cosec}\theta \in (-\infty, -1] \cup [1, \infty)$ | $\theta$ in respective domains |
| Zeros of $\sin, \tan$ | $\sin(n\pi) = 0$, $\tan(n\pi) = 0$ | $n \in \mathbb{I}$ |
| Zeros of $\cos, \cot$ | $\cos\left((2n - 1)\frac{\pi}{2}\right) = 0$, $\cot\left((2n - 1)\frac{\pi}{2}\right) = 0$ | $n \in \mathbb{I}$ |
| Extrema of $\cos$ (and $\sec$) | $\cos(2m\pi) = 1$, $\cos((2m - 1)\pi) = -1$ | $m \in \mathbb{I}$ |
| Undefined (ND) points | $\tan\left((2n + 1)\frac{\pi}{2}\right) = \text{ND}$, $\cot(n\pi) = \text{ND}$ | $n \in \mathbb{I}$ |
| Fundamental Periods | $2\pi$ for $\sin, \cos, \sec, \operatorname{cosec}$; $\pi$ for $\tan, \cot$ | Over their domains |

---

## Common Mistakes and JEE Traps

1. **Forgetting original domain restrictions after algebraic cancellation:**
   - **Wrong:** Simplifying $y = 4\tan x \cos x = 4\sin x$ and concluding the range is $[-4, 4]$.
   - **Right:** $\tan x$ is undefined when $\cos x = 0$ ($x = (2n+1)\frac{\pi}{2}$), which are the exact points where $\sin x = \pm 1$. Thus the range is $(-4, 4)$.

2. **Using $2\pi$ instead of $\pi$ as the period of $\tan x$ and $\cot x$:**
   - **Wrong:** Counting only $2$ solutions for $\cot\theta = 1$ in $(-2\pi, 2\pi)$ by assuming period $2\pi$.
   - **Right:** $\cot x$ has period $\pi$, so it repeats $4$ times in $(-2\pi, 2\pi)$, giving $4$ solutions.

3. **Confusing degree and radian values when comparing $\sin x$ and $\cos x$:**
   - **Wrong:** Assuming $\cos 1 > \sin 1$ by thinking of $1^\circ$.
   - **Right:** $1$ without a degree symbol means $1\text{ radian} \approx 57.2^\circ > 45^\circ$, where $\sin 1 > \cos 1$.

---

## Quick Check (Try It Yourself)

1. For what values of $x$ is $y = \operatorname{cosec} x$ not defined, and what is its range?

<details>
<summary>Show Answer & Explanation</summary>

Since $\operatorname{cosec} x = \frac{1}{\sin x}$, it is not defined where $\sin x = 0$, i.e., at $x = n\pi$ ($n \in \mathbb{I}$).

Its domain is $\mathbb{R} - \{n\pi : n \in \mathbb{I}\}$, and its range is $(-\infty, -1] \cup [1, \infty)$.

</details>

2. Evaluate $\cos(2025\pi) + \sin(2026\pi) + \cot\left(\frac{5\pi}{2}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

- $2025$ is an odd integer, so $\cos(2025\pi) = \cos((2m-1)\pi) = -1$.
- $2026 \in \mathbb{I}$, so $\sin(2026\pi) = \sin(n\pi) = 0$.
- $\frac{5\pi}{2}$ is an odd integral multiple of $\frac{\pi}{2}$, so $\cot\left(\frac{5\pi}{2}\right) = 0$.

Therefore, the sum is $-1 + 0 + 0 = -1$.

</details>

3. Find the range of $y = 3\sec^2 x$.

<details>
<summary>Show Answer & Explanation</summary>

For all $x$ in the domain of $\sec x$, $|\sec x| \ge 1$, so $\sec^2 x \ge 1$.

Multiplying by $3$ gives $3\sec^2 x \ge 3$, with no upper bound. Thus, the range is $[3, \infty)$.

</details>

