# Graphical Transformations and Max Min Functions

## Introduction

**Why this matters:** In JEE Mathematics, sketching a curve quickly without plotting dozens of points is a superpower. Whether you are finding the number of solutions to an equation, determining the range of a function, calculating areas under curves, or checking continuity and differentiability, graphical transformations let you turn unfamiliar, complicated expressions into simple, familiar base graphs in seconds.

**The core intuition:** Think of a known base graph $y = f(x)$ (such as $y = x^2$, $y = e^x$, $y = \ln x$, or $y = \sin x$) as a flexible wire bent into a fixed shape on a coordinate grid. Graphical transformations are just physical moves you apply to that wire: sliding it up, down, left, or right; flipping it like a mirror image across an axis; stretching or squeezing it; or folding parts of it using absolute values. Once you master these elementary moves, you can chain them together to draw almost any JEE-level function.

**Prerequisites:** Before starting, you should be comfortable with the graphs of basic elementary functions ($y = |x|$, $y = x^n$, $y = \frac{1}{x}$, $y = e^x$, $y = \ln x$, $y = \sin x$, $y = \cos x$), the definition of domain and range, and the piecewise definition of the modulus function $|u| = u$ for $u \ge 0$ and $|u| = -u$ for $u < 0$.

---

## 1. Scaling and Origin Shifting

Every transformation in this section takes a known graph $y = f(x)$ and alters either its **position** (shifting/translating), its **orientation** (reflecting), or its **proportions** (stretching/compressing).

### 1.1 Vertical Shift: $y = f(x) + b$

**Intuition:** Adding a constant $b$ outside the function directly changes the $y$-coordinate (output) of every point on the graph while leaving the $x$-coordinate (input) untouched.

**Formula and Derivation:**
Let $x_0$ be any point in the domain of $f(x)$, so the point $(x_0, f(x_0))$ lies on $y = f(x)$. The corresponding point on $y = f(x) + b$ at the same $x_0$ has $y$-coordinate $f(x_0) + b$:

- If $b > 0$, then $f(x_0) + b > f(x_0)$, so every point moves **upward** (in the positive $y$-axis direction) by $|b|$ units.
- If $b < 0$, then $f(x_0) + b < f(x_0)$, so every point moves **downward** (in the negative $y$-axis direction) by $|b|$ units.

The domain of $f(x) + b$ remains identical to the domain of $f(x)$.

### 1.2 Reflection in the $x$-axis: $y = -f(x)$

**Intuition:** Negating the output flips every positive $y$-value to negative and every negative $y$-value to positive, turning the $x$-axis into a flat mirror.

**Formula and Derivation:**
For each $(x_0, y_0)$ on $y = f(x)$, the transformed curve $y = -f(x)$ contains $(x_0, -y_0)$. Geometrically, $(x_0, -y_0)$ is the mirror image of $(x_0, y_0)$ across the line $y = 0$ (the $x$-axis). Any $x$-intercepts ($y_0 = 0$) stay fixed.

### 1.3 Reflection in the $y$-axis: $y = f(-x)$

**Intuition:** Negating the input $x$ swaps the left half of the graph with the right half, turning the $y$-axis into a mirror.

**Formula and Derivation:**
For a point $(x_0, y_0)$ on $y = f(x)$ (meaning $y_0 = f(x_0)$), the transformed function $y = f(-x)$ produces the same output $y_0$ when the input is $-x_0$, because $f(-(-x_0)) = f(x_0) = y_0$. Thus $(x_0, y_0)$ maps to $(-x_0, y_0)$, which is the reflection of the curve $y = f(x)$ in the $y$-axis as a plane mirror.

### 1.4 Horizontal Shift: $y = f(x + a)$

**Intuition:** Changing $x$ to $x + a$ inside the function shifts the graph horizontally but in the **opposite** direction of the sign of $a$.

![Translated graph of a function showing horizontal and vertical shifts](assets/translated-graph.webp)
*Figure: Horizontal and vertical translation of a base function graph by adding constants inside and outside the function.*

**Formula and Derivation:**
Suppose $(x_0, y_0)$ lies on $y = f(x)$, so $f(x_0) = y_0$. To get the same output $y_0$ from $y = f(x + a)$, we need the inside argument to equal $x_0$:

$$
x + a = x_0 \implies x = x_0 - a
$$

- If $a > 0$, then $x = x_0 - a < x_0$, so the graph of $f(x)$ shifts **left** by $a$ units.
- If $a < 0$ (for example $f(x - |a|)$), then $x = x_0 + |a| > x_0$, so the graph of $f(x)$ shifts **right** by $|a|$ units.

### 1.5 Horizontal Stretch and Compression: $y = f(ax)$

**Intuition:** Multiplying the input $x$ by a positive constant $a$ speeds up or slows down how fast the function moves along the $x$-axis.

**Formula and Derivation:**
Let $x_0$ be in the domain of $f(x)$. To achieve the same output $f(x_0)$ on the graph of $y = f(ax)$ (with $a > 0$), we require:

$$
ax = x_0 \implies x = \frac{x_0}{a}
$$

- If $0 < a < 1$, then $\frac{x_0}{a} > x_0$ (in magnitude), so the graph **stretches** horizontally along the $x$-axis by a factor of $\frac{1}{a}$.
- If $a > 1$, then $\frac{x_0}{a} < x_0$ (in magnitude), so the graph **compresses** horizontally along the $x$-axis by a factor of $a$.

### 1.6 Vertical Scaling: $y = af(x)$

**Intuition:** Multiplying the entire function by $a > 0$ scales every height (ordinate) by $a$, stretching the graph vertically if $a > 1$ and squashing it toward the $x$-axis if $0 < a < 1$.

![Four transformations of the absolute value function showing shifting and scaling](assets/geometry-transformations-svg.webp)
*Figure: Comparison of shifting and vertical scaling transformations applied to the base graph y = |x|.*

**Formula and Derivation:**
For any point $(x_0, f(x_0))$ on $y = f(x)$, the corresponding point on $y = af(x)$ with the same $x$-coordinate $x_0$ has $y$-coordinate $af(x_0)$. Thus, corresponding points with the same $x$-coordinate have their ordinates in the ratio $1 : a$, while all $x$-intercepts ($f(x_0) = 0$) remain unchanged.

---

### Example 1: Sketching a Trigonometric Expression via Simplification
Draw the graph of $f(x) = \cos x \cos(x + 2) - \cos^2(x + 1)$.

**Idea / Strategy:** Before attempting any graphical transformation on a complicated trigonometric expression, simplify it algebraically using product-to-sum and double-angle identities. You may find it reduces to a much simpler curve or even a constant!

**Step 1: Apply product-to-sum to the first term.**
Recall that $2\cos A \cos B = \cos(A + B) + \cos(A - B)$. With $A = x + 2$ and $B = x$:

$$
\cos x \cos(x + 2) = \frac{1}{2}[\cos(2x + 2) + \cos 2]
$$

**Step 2: Apply the half-angle identity to the second term.**
Recall that $\cos^2 \theta = \frac{1 + \cos(2\theta)}{2}$. With $\theta = x + 1$:

$$
\cos^2(x + 1) = \frac{1}{2}[\cos(2x + 2) + 1]
$$

**Step 3: Subtract the two expressions.**

$$
f(x) = \frac{1}{2}[\cos(2x + 2) + \cos 2] - \frac{1}{2}[\cos(2x + 2) + 1]
$$

$$
f(x) = \frac{1}{2}\cos 2 - \frac{1}{2}
$$

**Step 4: Determine the sign and sketch the graph.**
Here $2$ is in radians, and since $\cos 2 < 1$ (in fact, $2 \text{ rad} \approx 114.6^\circ$ lies in the second quadrant, so $\cos 2 < 0$), we have:

$$
f(x) = \frac{1}{2}(\cos 2 - 1) < 0
$$

Since $f(x)$ is independent of $x$, its graph is simply a **horizontal straight line** $y = \frac{1}{2}\cos 2 - \frac{1}{2}$ lying entirely **below the $x$-axis** for all $x \in \mathbb{R}$.

---

### Example 2: Chaining Shifts, Reflections, and Scaling
Sketch the graph of $y = 2 - \frac{4}{|x - 1|}$ step by step starting from $y = \frac{1}{x}$.

**Idea / Strategy:** Break the formula down from the inside out: start with $y = \frac{1}{x}$, shift horizontally to get $x - 1$, apply modulus to the input, scale and reflect vertically, and finally shift vertically.

**Step 1: Domain check.**
The denominator $|x - 1|$ cannot be zero, so $x \ne 1$. Domain is $\mathbb{R} - \{1\}$, with a vertical asymptote at $x = 1$.

**Step 2: Horizontal shift ($x \to x - 1$).**
Start with $y = \frac{1}{x}$ and shift it $1$ unit to the **right** to obtain $y = \frac{1}{x - 1}$.
- Vertical asymptote moves from $x = 0$ to $x = 1$.
- For $x > 1$, $y > 0$; for $x < 1$, $y < 0$, with $y$-intercept at $(0, -1)$.

**Step 3: Apply modulus to $x - 1$ to get $y = \frac{1}{|x - 1|}$.**
For $x > 1$, $|x - 1| = x - 1$, so the right branch stays unchanged. For $x < 1$, $|x - 1| = -(x - 1) > 0$, which flips the negative left branch across the $x$-axis (equivalently, reflecting the $x > 1$ branch across the line $x = 1$). Both branches now lie above the $x$-axis.

**Step 4: Vertical reflection and scaling ($y \to -4y$).**
Multiply by $-4$ to get $y = -\frac{4}{|x - 1|}$. This reflects both branches across the $x$-axis (so both lie below the $x$-axis) and stretches their ordinates by a factor of $4$. At $x = 0$, $y = -\frac{4}{|-1|} = -4$, giving $(0, -4)$.

**Step 5: Vertical shift ($+2$).**
Shift the entire graph **upward** by $2$ units to obtain $y = 2 - \frac{4}{|x - 1|}$:
- Horizontal asymptote shifts from $y = 0$ to $y = 2$.
- $y$-intercept shifts from $(0, -4)$ to $(0, -2)$.
- Find $x$-intercepts by setting $y = 0$:

$$
2 - \frac{4}{|x - 1|} = 0 \implies |x - 1| = 2 \implies x - 1 = \pm 2 \implies x = 3 \text{ or } x = -1
$$

Thus the curve crosses the $x$-axis at $(-1, 0)$ and $(3, 0)$, approaches $y = 2$ from below as $x \to \pm\infty$, and shoots down to $-\infty$ as $x \to 1$.

---

## 2. Transformations Due to Modulus

Modulus transformations introduce sharp corners (kinks), symmetry, or multi-valued branches by folding or restricting parts of a graph.

![Graphs of y = f(x), y = |f(x)|, and y = f(|x|) for a cubic function](assets/abs-value-composition.webp)
*Figure: Comparison of y = f(x), y = |f(x)| (reflecting negative y-values across the x-axis), and y = f(|x|) (reflecting x >= 0 across the y-axis).*

### 2.1 Graph of $y = |f(x)|$ from $y = f(x)$

**Intuition:** Taking the absolute value of the entire output forces every $y$-value to be non-negative. Anything already above the $x$-axis stays put; anything below the $x$-axis is flipped upward across the $x$-axis.

**Formula and Derivation:**
By definition of modulus:

$$
|f(x)| = \begin{cases} f(x), & \text{if } f(x) \ge 0 \\ -f(x), & \text{if } f(x) < 0 \end{cases}
$$

Therefore:
1. Keep the portion of $y = f(x)$ where $f(x) \ge 0$ (on or above the $x$-axis) unchanged.
2. Reflect the portion where $f(x) < 0$ (below the $x$-axis) in the $x$-axis (and erase the original negative portion).

### 2.2 Graph of $y = f(|x|)$ from $y = f(x)$

**Intuition:** Replacing $x$ with $|x|$ makes the function ignore the sign of $x$. Negative $x$-inputs copy whatever positive $x$-inputs do, creating mirror symmetry about the $y$-axis.

**Formula and Derivation:**
By definition of $|x|$:

$$
f(|x|) = \begin{cases} f(x), & \text{if } x \ge 0 \\ f(-x), & \text{if } x < 0 \end{cases}
$$

Since $f(|-x|) = f(|x|)$, $y = f(|x|)$ is always an **even function**, symmetric about the $y$-axis. Therefore:
1. Erase the entire portion of $y = f(x)$ to the left of the $y$-axis ($x < 0$).
2. Keep the portion for $x \ge 0$ (in the first and fourth quadrants) and reflect it across the $y$-axis to fill $x < 0$.

### 2.3 Graph of $|y| = f(x)$ from $y = f(x)$

**Intuition:** Since $|y|$ can never be negative, no points can exist wherever $f(x) < 0$. Wherever $f(x) \ge 0$, every $x$ produces two $y$-values: $+f(x)$ and $-f(x)$. (Note: this represents a relation/curve, not a single-valued function.)

**Formula and Derivation:**
Clearly $|y| \ge 0$:
- If $f(x) < 0$, the equation $|y| = f(x)$ has no real solution, so the graph **does not exist** in that region.
- If $f(x) \ge 0$, then $|y| = f(x) \implies y = \pm f(x)$.

Therefore:
1. Erase the portion of $y = f(x)$ below the $x$-axis ($f(x) < 0$).
2. Keep the portion where $f(x) \ge 0$ and reflect it across the $x$-axis (keeping both the original non-negative branch and its mirror image below the $x$-axis).

---

### Example 3: Nested Modulus with Shifting   $y = |2 - |x - 1||$
Draw the graph of $y = |2 - |x - 1||$.

**Idea / Strategy:** Build from the innermost expression outward: start with $y = |x - 1|$, reflect in the $x$-axis, shift up by $2$, and finally apply the outer modulus $| \cdot |$.

**Step 1: Sketch $y = |x - 1|$.**
Shift $y = |x|$ right by $1$ unit. This is a V-shaped graph with vertex at $(1, 0)$ and $y$-intercept at $(0, 1)$.

**Step 2: Reflect in the $x$-axis to get $y = -|x - 1|$.**
Flip the V-shape upside down across the $x$-axis. Vertex remains at $(1, 0)$, and the $y$-intercept moves to $(0, -1)$.

**Step 3: Shift upward by $2$ units to get $y = 2 - |x - 1|$.**
Move every point up by $2$ units:
- Vertex moves from $(1, 0)$ to $(1, 2)$.
- $y$-intercept moves to $(0, 1)$.
- Set $y = 0$ to find $x$-intercepts: $2 - |x - 1| = 0 \implies |x - 1| = 2 \implies x = -1$ or $x = 3$.
So the graph crosses the $x$-axis at $(-1, 0)$ and $(3, 0)$, and goes below the $x$-axis for $x < -1$ and $x > 3$.

**Step 4: Apply the outer modulus $y = |2 - |x - 1||$.**
Reflect the portions below the $x$-axis ($x < -1$ and $x > 3$) across the $x$-axis. This creates a W-shaped graph with sharp corners at $(-1, 0)$, $(1, 2)$, and $(3, 0)$, and $y$-intercept $(0, 1)$.

---

### Example 4: Combining $f(|x|)$ and $|f(x)|$   $y = |e^{|x|} - 2|$
Draw the graph of $y = |e^{|x|} - 2|$.

**Idea / Strategy:** Apply $x \to |x|$ to the exponential function $y = e^x$ first, then shift down by $2$, and finally apply the outer modulus.

**Step 1: Start with $y = e^x$.**
This is a strictly increasing curve passing through $(0, 1)$, approaching $0$ as $x \to -\infty$ and $+\infty$ as $x \to +\infty$.

**Step 2: Apply $x \to |x|$ to get $y = e^{|x|}$.**
Keep the graph for $x \ge 0$ (starting at $(0, 1)$ and rising to $+\infty$) and reflect it across the $y$-axis. The graph is now symmetric about the $y$-axis with a sharp corner (minimum) at $(0, 1)$.

**Step 3: Shift downward by $2$ units to get $y = e^{|x|} - 2$.**
- Minimum moves from $(0, 1)$ to $(0, -1)$.
- Find $x$-intercepts by setting $e^{|x|} - 2 = 0 \implies |x| = \ln 2 \implies x = \pm \ln 2$.
So the curve is below the $x$-axis for $-\ln 2 < x < \ln 2$.

**Step 4: Apply the outer modulus $y = |e^{|x|} - 2|$.**
Reflect the portion below the $x$-axis ($-\ln 2 < x < \ln 2$) across the $x$-axis. The minimum at $(0, -1)$ reflects up to $(0, 1)$, creating a local peak at $(0, 1)$ flanked by two sharp $x$-intercepts at $(-\ln 2, 0)$ and $(\ln 2, 0)$, before rising exponentially as $x \to \pm\infty$.

---

### Example 5: Graph of $|y| + x + 1 = 0$
Identify the graph of $|y| + x + 1 = 0$.

**Idea / Strategy:** Isolate $|y|$ on one side so the equation takes the standard form $|y| = f(x)$, then apply the $|y| = f(x)$ rule.

**Step 1: Rewrite in standard form.**

$$
|y| = -x - 1
$$

Here $f(x) = -x - 1$, which is a straight line with slope $-1$, $x$-intercept $(-1, 0)$, and $y$-intercept $(0, -1)$.

**Step 2: Check where $f(x) \ge 0$.**
Since $|y| \ge 0$, we require:

$$
-x - 1 \ge 0 \implies x \le -1
$$

For $x > -1$, $f(x) < 0$, so **no part of the graph exists to the right of $x = -1$**.

**Step 3: Reflect the valid portion across the $x$-axis.**
Keep the portion of the line $y = -x - 1$ for $x \le -1$ (which lies in the second quadrant, starting at $(-1, 0)$ and going up-left) and reflect it across the $x$-axis (giving $y = x + 1$ for $x \le -1$ in the third quadrant). The resulting graph consists of two rays starting at $(-1, 0)$ and opening leftward.

---

### Example 6: Graph of $|y| = \ln x$
Determine the graph of $|y| = \ln x$.

**Idea / Strategy:** Use the $|y| = f(x)$ rule with $f(x) = \ln x$: discard where $\ln x < 0$, keep where $\ln x \ge 0$, and reflect across the $x$-axis.

**Step 1: Domain and non-negativity of $f(x) = \ln x$.**
For $\ln x$ to be defined, $x > 0$. Moreover, $|y| \ge 0$ requires:

$$
\ln x \ge 0 \implies x \ge 1
$$

For $0 < x < 1$, $\ln x < 0$, so no graph exists in $(0, 1)$.

**Step 2: Sketch $y = \pm \ln x$ for $x \ge 1$.**
Start with the portion of $y = \ln x$ for $x \ge 1$ (starting at $(1, 0)$ and rising slowly in the first quadrant) and reflect it across the $x$-axis to get $y = -\ln x$ (starting at $(1, 0)$ and falling in the fourth quadrant). The graph is a sideways-opening curve with vertex at $(1, 0)$ and no points for $x < 1$.

---

### Example 7: Identifying $y = f(|x|)$ from a Given Graph
The graph of $y = f(x)$ consists of three line segments/rays passing through $(-1, 0)$, $(2, 2)$, and $(4, 0)$ (rising from $(-\infty, \text{below})$ through $(-1, 0)$ up to a peak at $(2, 2)$, then falling through $(4, 0)$). Which transformation gives the graph of $y = f(|x|)$?

**Idea / Strategy:** Apply the $y = f(|x|)$ rule directly: discard everything for $x < 0$, keep $x \ge 0$, and reflect $x \ge 0$ across the $y$-axis.

**Step 1: Isolate the $x \ge 0$ portion of $y = f(x)$.**
For $x \ge 0$, the graph of $y = f(x)$ starts at its $y$-intercept (on the positive $y$-axis), rises to the peak at $(2, 2)$, and then falls through $(4, 0)$. The point $(-1, 0)$ lies in $x < 0$, so it is **discarded**.

**Step 2: Reflect across the $y$-axis.**
Reflecting the $x \ge 0$ portion across the $y$-axis maps:
- $(2, 2) \to (-2, 2)$
- $(4, 0) \to (-4, 0)$

Thus the graph of $y = f(|x|)$ is symmetric about the $y$-axis, has two peaks at $(-2, 2)$ and $(2, 2)$, and crosses the $x$-axis at $(-4, 0)$ and $(4, 0)$.

---

### Example 8: Ordering Multiple Modulus Graphs (JEE Level)
Identify the key features and distinguish the graphs of the three functions:
1. $f_1(x) = -|x + 2|$
2. $f_2(x) = ||x - 1| - 2|$
3. $f_3(x) = |x + 2| + |x - 3|$

**Idea / Strategy:** Analyze each function by locating its critical points (where expressions inside $|\cdot|$ become zero) and checking its behavior as $x \to \pm\infty$.

**Step 1: Analyze $f_1(x) = -|x + 2|$.**
Start with $y = |x|$, shift left by $2$ units to get $|x + 2|$, and reflect across the $x$-axis.
- Vertex (maximum): $(-2, 0)$.
- $y$-intercept: $f_1(0) = -|2| = -2$, so $(0, -2)$.
- Opens downward for all $x \in \mathbb{R}$.

**Step 2: Analyze $f_2(x) = ||x - 1| - 2|$.**
Start with $|x - 1|$ (vertex $(1, 0)$), shift down by $2$ to get $|x - 1| - 2$ (vertex $(1, -2)$, $x$-intercepts at $x = -1$ and $x = 3$), and apply outer modulus.
- Reflects the negative part ($-1 < x < 3$) above the $x$-axis.
- Sharp corners at $(-1, 0)$, $(1, 2)$ (local peak), and $(3, 0)$.
- $y$-intercept: $f_2(0) = ||-1| - 2| = 1$, so $(0, 1)$.

**Step 3: Analyze $f_3(x) = |x + 2| + |x - 3|$.**
The critical points are $x = -2$ and $x = 3$. Break the domain into three intervals:

| Interval | Sign of $x + 2$ | Sign of $x - 3$ | $f_3(x) = \|x + 2\| + \|x - 3\|$ |
| :--- | :--- | :--- | :--- |
| $x < -2$ | Negative | Negative | $-(x + 2) - (x - 3) = -2x + 1$ |
| $-2 \le x < 3$ | Non-negative | Negative | $(x + 2) - (x - 3) = 5$ |
| $x \ge 3$ | Non-negative | Non-negative | $(x + 2) + (x - 3) = 2x - 1$ |

- The graph is flat (horizontal line $y = 5$) on $[-2, 3]$, passing through $(0, 5)$.
- It rises linearly with slope $-2$ for $x < -2$ and slope $+2$ for $x \ge 3$ (a flat-bottomed "bucket" shape).

---

## 3. Max Function and Min Function

When you are given two or more functions on the same axes, the $\max$ and $\min$ operators select the **upper envelope** or **lower envelope** at every $x$.

### 3.1 Definition of $\max\{f(x), g(x)\}$ and $\min\{f(x), g(x)\}$

**Intuition:** Imagine plotting $y = f(x)$ and $y = g(x)$ on the same coordinate plane.
- $\max\{f(x), g(x)\}$ traces whichever curve is **higher** at each $x$.
- $\min\{f(x), g(x)\}$ traces whichever curve is **lower** at each $x$.

**Formula:**
1. If $h(x) = \max\{f(x), g(x)\}$, then:

$$h(x) = \begin{cases} f(x), & \text{if } f(x) \ge g(x) \\ g(x), & \text{if } g(x) > f(x) \end{cases}$$

2. If $h(x) = \min\{f(x), g(x)\}$, then:

$$h(x) = \begin{cases} f(x), & \text{if } f(x) \le g(x) \\ g(x), & \text{if } g(x) < f(x) \end{cases}$$

To sketch either function:
1. Plot all constituent curves on the same axes.
2. Find their points of intersection (where $f(x) = g(x)$).
3. In each interval between intersection points, trace the topmost curve for $\max$ (or bottommost curve for $\min$).

---

### Example 9: Finding $\max$ of Three Linear/Constant Functions
Find the piecewise expression and sketch the graph of $f(x) = \max\{1 + x, 1 - x, 2\}$.

**Idea / Strategy:** Plot the three lines $y = 1 + x$, $y = 1 - x$, and $y = 2$ on the same axes, find where they intersect, and trace the highest line in every interval.

**Step 1: Find all pairwise intersection points.**
- Intersection of $y = 1 + x$ and $y = 1 - x$:

$$1 + x = 1 - x \implies 2x = 0 \implies x = 0, \quad y = 1$$

- Intersection of $y = 1 - x$ and $y = 2$:

$$1 - x = 2 \implies x = -1, \quad y = 2$$

- Intersection of $y = 1 + x$ and $y = 2$:

$$1 + x = 2 \implies x = 1, \quad y = 2$$

**Step 2: Compare the three functions in each interval.**

| Interval | $1 + x$ | $1 - x$ | $2$ | $\max\{1 + x, 1 - x, 2\}$ |
| :--- | :--- | :--- | :--- | :--- |
| $x < -1$ | $< 0$ | $> 2$ | $2$ | $1 - x$ |
| $-1 \le x \le 1$ | $\in [1]$ | $\in [1]$ | $2$ | $2$ |
| $x > 1$ | $> 2$ | $< 0$ | $2$ | $1 + x$ |

**Step 3: Write the final piecewise definition.**

$$f(x) = \begin{cases} 1 - x, & x < -1 \\ 2, & -1 \le x \le 1 \\ 1 + x, & x > 1 \end{cases}$$

Notice how the graph is a flat horizontal segment $y = 2$ from $x = -1$ to $x = 1$, flanked by the ray $y = 1 - x$ going up-left for $x < -1$ and the ray $y = 1 + x$ going up-right for $x > 1$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Rule |
| :--- | :--- | :--- |
| Vertical Shift | $y = f(x) + b$ | Shift up by $b$ if $b > 0$; down by $\|b\|$ if $b < 0$ |
| Reflection in $x$-axis | $y = -f(x)$ | Mirror image of $y = f(x)$ in $x$-axis |
| Reflection in $y$-axis | $y = f(-x)$ | Mirror image of $y = f(x)$ in $y$-axis |
| Horizontal Shift | $y = f(x + a)$ | Shift left by $a$ if $a > 0$; right by $\|a\|$ if $a < 0$ |
| Horizontal Scaling | $y = f(ax)$ ($a > 0$) | Compress by $a$ if $a > 1$; stretch by $1/a$ if $0 < a < 1$ |
| Vertical Scaling | $y = af(x)$ ($a > 0$) | Ordinates scale in ratio $1 : a$ for same $x$ |
| Outer Modulus | $y = \|f(x)\|$ | Keep $f(x) \ge 0$; reflect $f(x) < 0$ across $x$-axis |
| Inner Modulus | $y = f(\|x\|)$ | Discard $x < 0$; reflect $x \ge 0$ across $y$-axis |
| Output Modulus | $\|y\| = f(x)$ | Exists only where $f(x) \ge 0$; plot $y = \pm f(x)$ there |
| Max / Min Function | $\max\{f, g\}$ / $\min\{f, g\}$ | Upper / lower envelope at every $x$ |

---

## Common Mistakes and JEE Traps

1. **Reversing the direction of horizontal shift:**
   - **Wrong:** Thinking $y = f(x + 2)$ shifts the graph $2$ units to the **right** because of the $+$ sign.
   - **Right:** Set $x + 2 = x_0 \implies x = x_0 - 2$, so $y = f(x + 2)$ shifts $2$ units to the **left**.

2. **Confusing $y = |f(x)|$ with $y = f(|x|)$:**
   - **Wrong:** Reflecting the left side across the $y$-axis when asked for $y = |f(x)|$.
   - **Right:** $y = |f(x)|$ keeps $y \ge 0$ and reflects negative $y$-portions across the **$x$-axis**; $y = f(|x|)$ discards $x < 0$ and reflects $x \ge 0$ across the **$y$-axis**.

3. **Forgetting the existence condition for $|y| = f(x)$:**
   - **Wrong:** Reflecting the entire graph of $y = f(x)$ across the $x$-axis to draw $|y| = f(x)$.
   - **Right:** Since $|y| \ge 0$, the graph of $|y| = f(x)$ **does not exist** wherever $f(x) < 0$. Only keep and reflect the region where $f(x) \ge 0$.

4. **Horizontal scaling factor inversion:**
   - **Wrong:** Stretching the graph horizontally when drawing $y = f(2x)$.
   - **Right:** $2x = x_0 \implies x = \frac{x_0}{2}$, so $y = f(2x)$ **compresses** the graph horizontally by a factor of $2$.

---

## Quick Check (Try It Yourself)

### Question 1
If the graph of $y = f(x)$ has a local maximum at $(3, 4)$, where is the local maximum of $y = f(x + 2) - 1$?

<details>
<summary>Show Answer & Explanation</summary>

The point $(3, 4)$ shifts $2$ units to the left (because of $x + 2$) and $1$ unit down (because of $-1$):

$$(3 - 2, \, 4 - 1) = (1, 3)$$

So the local maximum of $y = f(x + 2) - 1$ is at $(1, 3)$.

</details>

### Question 2
For what values of $x$ does the graph of $|y| = x^2 - 4$ exist?

<details>
<summary>Show Answer & Explanation</summary>

Since $|y| \ge 0$, the graph exists only where $f(x) = x^2 - 4 \ge 0$:

$$x^2 - 4 \ge 0 \implies (x - 2)(x + 2) \ge 0 \implies x \in (-\infty, -2] \cup [2, \infty)$$

For $x \in (-2, 2)$, $x^2 - 4 < 0$, so no points exist in that interval.

</details>

### Question 3
Find the piecewise expression for $h(x) = \min\{x, x^2\}$ for $x \in \mathbb{R}$.

<details>
<summary>Show Answer & Explanation</summary>

First find the intersection points by setting $x = x^2$:

$$x^2 - x = 0 \implies x(x - 1) = 0 \implies x = 0 \text{ or } x = 1$$

Now compare $x$ and $x^2$ in each interval:
- For $x < 0$: $x < 0 < x^2$, so $\min\{x, x^2\} = x$.
- For $0 \le x \le 1$: $x^2 \le x$, so $\min\{x, x^2\} = x^2$.
- For $x > 1$: $x < x^2$, so $\min\{x, x^2\} = x$.

Thus:

$$h(x) = \begin{cases} x^2, & 0 \le x \le 1 \\ x, & x < 0 \text{ or } x > 1 \end{cases}$$

</details>

