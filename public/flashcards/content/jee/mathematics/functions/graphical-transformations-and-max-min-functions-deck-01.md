---
deckId: "jee-mathematics-functions-graphical-transformations-and-max-min-functions-deck-01"
lessonId: "jee-mathematics-functions-graphical-transformations-and-max-min-functions"
title: "Graphical Transformations and Max Min Functions - Deck 1"
subject: "Mathematics"
chapter: "Functions"
description: "Covers scaling, origin shifts, vertical and horizontal translations, reflections, and elementary curve transformations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transformations, scaling, basic-concepts]
- **Source:** lesson-1.1

**Front:** What is the fundamental geometric effect of adding a constant $b$ outside a function to form $y = f(x) + b$?
**Hint:** Think about whether the $x$-coordinates or $y$-coordinates are directly affected.
**Solution:**
**Answer:**
1. The $x$-coordinate of every point remains completely unchanged.
2. The $y$-coordinate of every point increases or decreases by $b$.
3. Geometrically, the entire graph moves rigidly upward (if $b > 0$) or downward (if $b < 0$) by $|b|$ units.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transformations, vertical-shift]
- **Source:** lesson-1.1

**Front:** If the point $(3, 5)$ lies on the graph of $y = f(x)$, what are the coordinates of the corresponding point on $y = f(x) - 4$?
**Hint:** Apply the vertical shift rule for subtracting a positive constant.
**Solution:**
**Answer:**
1. The $x$-coordinate stays the same at $3$.
2. The $y$-coordinate changes from $5$ to $5 - 4 = 1$.
3. The new point is $(3, 1)$.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transformations, reflection, x-axis]
- **Source:** lesson-1.2

**Front:** How is the graph of $y = -f(x)$ obtained from the graph of $y = f(x)$?
**Hint:** Consider what happens to positive and negative ordinates when multiplied by $-1$.
**Solution:**
**Answer:**
1. Every $y$-value is negated while $x$-values remain unchanged.
2. Positive $y$-values become negative and negative $y$-values become positive.
3. Geometrically, the graph is reflected across the $x$-axis acting as a mirror.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transformations, reflection, y-axis]
- **Source:** lesson-1.3

**Front:** If a curve $y = f(x)$ passes through the point $(-2, 7)$, which point must lie on the graph of $y = f(-x)$?
**Hint:** Substitute $-x$ for the input and determine the required input to get the same output.
**Solution:**
**Answer:**
1. For $y = f(-x)$ to output $7$, the input argument must equal $-2$.
2. Thus $-x = -2 \implies x = 2$.
3. The corresponding point on $y = f(-x)$ is $(2, 7)$, which is the reflection of $(-2, 7)$ across the $y$-axis.

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [transformations, horizontal-shift]
- **Source:** lesson-1.4

**Front:** Derive the geometric shift rule for $y = f(x + a)$ where $a > 0$, explaining why it shifts left rather than right.
**Hint:** Set the inner argument equal to a fixed reference $x_0$ from the base graph.
**Solution:**
**Answer:**
1. Let $(x_0, y_0)$ be a point on $y = f(x)$, so $f(x_0) = y_0$.
2. To get the same output $y_0$ on $y = f(x + a)$, we require $x + a = x_0$.
3. Solving for $x$ gives $x = x_0 - a$.
4. Since $x$ is $a$ units less than $x_0$ for every point, the entire graph is shifted $a$ units to the **left**.

## Card 6
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [transformations, horizontal-shift, asset-referenced]
- **Asset:** assets/translated-graph.webp
- **Source:** lesson-1.4

**Front:** Based on the translation diagram, what happens to the vertical asymptote of $y = \frac{1}{x}$ when transformed to $y = \frac{1}{x - 3}$?
**Hint:** Find the value of $x$ that makes the denominator zero.
**Solution:**
**Answer:**
1. The base graph $y = \frac{1}{x}$ has a vertical asymptote at $x = 0$.
2. Replacing $x$ with $x - 3$ ($a = -3 < 0$) shifts the graph $3$ units to the right.
3. Consequently, the vertical asymptote shifts from $x = 0$ to $x = 3$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transformations, coordinate-mapping]
- **Source:** lesson-1.4

**Front:** A curve $y = f(x)$ has its vertex at $(2, -3)$. Find the coordinates of the vertex of $y = 3f(x - 1) + 5$.
**Hint:** Apply horizontal shift, vertical scaling, and vertical shift step by step to the vertex coordinates.
**Solution:**
**Answer:**
1. Horizontal shift $x \to x - 1$ moves the $x$-coordinate from $2$ to $2 + 1 = 3$.
2. Vertical scaling $f \to 3f$ multiplies the $y$-coordinate $-3$ by $3$ to get $-9$.
3. Vertical shift $+5$ adds $5$ to $-9$ to get $-9 + 5 = -4$.
4. The new vertex coordinates are $(3, -4)$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transformations, horizontal-scaling]
- **Source:** lesson-1.5

**Front:** Describe the horizontal transformation and scaling factor when converting $y = f(x)$ to $y = f(3x)$.
**Hint:** Solve for $x$ in terms of the base input $x_0$ where $3x = x_0$.
**Solution:**
**Answer:**
1. For any output $f(x_0)$, the new input satisfies $3x = x_0 \implies x = \frac{x_0}{3}$.
2. Every $x$-coordinate is divided by $3$.
3. Geometrically, the graph undergoes a horizontal **compression** (squeeze toward the $y$-axis) by a factor of $3$.

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [transformations, vertical-scaling, absolute-value, asset-referenced]
- **Asset:** assets/geometry-transformations-svg.webp
- **Source:** lesson-1.6

**Front:** Referring to the scaling transformations of $y = |x|$, how does the graph of $y = \frac{1}{2}|x|$ compare to $y = |x|$?
**Hint:** Examine how the ordinates change for the same $x$-values.
**Solution:**
**Answer:**
1. The multiplier is $a = \frac{1}{2}$, which is strictly between $0$ and $1$.
2. Every $y$-coordinate is halved for the same $x$.
3. The V-shape opens wider (stretches vertically less / squashes toward the $x$-axis) with slope $\pm \frac{1}{2}$ instead of $\pm 1$.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometry, identity-simplification, graphical-analysis]
- **Source:** Example 1

**Front:** Determine the exact range and graphical nature of $f(x) = \cos x \cos(x + 2) - \cos^2(x + 1)$.
**Hint:** Use the product-to-sum identity $2\cos A \cos B$ and the half-angle formula for $\cos^2\theta$.
**Solution:**
**Answer:**
1. Rewrite the first term as $\frac{1}{2}[\cos(2x + 2) + \cos 2]$ using $2\cos A\cos B = \cos(A+B)+\cos(A-B)$.
2. Rewrite the second term as $\frac{1}{2}[\cos(2x + 2) + 1]$ using $\cos^2\theta = \frac{1+\cos 2\theta}{2}$.
3. Subtract them to get $f(x) = \frac{1}{2}\cos 2 - \frac{1}{2}$, which is a constant.
4. Since $\cos 2 < 1$, $f(x)$ is a horizontal straight line lying entirely below the $x$-axis.

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [transformations, multi-step-sketching, asymptotes]
- **Source:** Example 2

**Front:** Find the $x$-intercepts of the transformed curve $y = 2 - \frac{4}{|x - 1|}$.
**Hint:** Set $y = 0$ and solve the resulting absolute value equation.
**Solution:**
**Answer:**
1. Set $y = 0$: $2 - \frac{4}{|x - 1|} = 0 \implies \frac{4}{|x - 1|} = 2$.
2. Simplify to get $|x - 1| = 2$.
3. Solve $x - 1 = 2 \implies x = 3$ and $x - 1 = -2 \implies x = -1$.
4. The $x$-intercepts are $(-1, 0)$ and $(3, 0)$.

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, horizontal-shift, traps]
- **Source:** Common Mistakes 1

**Front:** Explain the common mistake regarding the horizontal shift in $y = f(x + 3)$ and state the correct geometric direction.
**Hint:** Do not be misled by the positive sign inside the function argument.
**Solution:**
**Answer:**
**Wrong:** Assuming the graph shifts $3$ units to the right because of the $+$ sign.
**Right:** Setting $x + 3 = x_0 \implies x = x_0 - 3$ shows each point is shifted $3$ units to the **left**.

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, scaling-factor, traps]
- **Source:** Common Mistakes 4

**Front:** Identify the error when sketching $y = f(2x)$ by stretching the graph horizontally by a factor of $2$.
**Hint:** Check the input scaling relationship $2x = x_0$.
**Solution:**
**Answer:**
**Wrong:** Stretching the graph horizontally by a factor of $2$.
**Right:** Since $2x = x_0 \implies x = \frac{x_0}{2}$, the graph is actually **compressed** (squeezed) horizontally by a factor of $2$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [transformations, reflections, comparison]
- **Source:** lesson-1.2 & 1.3

**Front:** Contrast the reflection transformations $y = -f(x)$ and $y = f(-x)$ in terms of mirror axes and coordinate mappings.
**Hint:** One negates the output $y$, the other negates the input $x$.
**Solution:**
**Answer:**
1. $y = -f(x)$ negates the output: $(x, y) \to (x, -y)$, reflecting the graph across the $x$-axis.
2. $y = f(-x)$ negates the input: $(x, y) \to (-x, y)$, reflecting the graph across the $y$-axis.
3. They represent reflections across orthogonal coordinate axes.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [transformations, scaling-vs-shifting, comparison]
- **Source:** lesson-1.5 & 1.6

**Front:** Compare the effects of multiplying inside the function argument ($y = f(a x)$) versus multiplying outside ($y = a f(x)$) for $a > 1$.
**Hint:** Distinguish between input scaling (horizontal) and output scaling (vertical).
**Solution:**
**Answer:**
1. $y = f(ax)$ scales the input, causing a horizontal compression by factor $a$.
2. $y = af(x)$ scales the output, causing a vertical stretch by factor $a$.
3. One alters widths along the $x$-axis while the other alters heights along the $y$-axis.

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transformations, intercepts]
- **Source:** lesson-1.1

**Front:** If $y = f(x)$ has an $x$-intercept at $(x_0, 0)$, what happens to this intercept under the vertical shift $y = f(x) + b$ ($b \ne 0$)?
**Hint:** Evaluate the $y$-value at $x = x_0$ for the shifted function.
**Solution:**
**Answer:**
1. At $x = x_0$, the shifted function evaluates to $f(x_0) + b = 0 + b = b$.
2. Since $b \ne 0$, the $y$-value is no longer zero.
3. The original $x$-intercept moves vertically to $(x_0, b)$ and is no longer an $x$-intercept unless $f(x)$ is further modified.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [transformations, curve-sketching, range]
- **Source:** Example 2

**Front:** What is the horizontal asymptote of the function $y = 2 - \frac{4}{|x - 1|}$ as $x \to \pm\infty$?
**Hint:** Evaluate the limit of the fractional term as $x$ becomes extremely large in magnitude.
**Solution:**
**Answer:**
1. As $x \to \pm\infty$, $|x - 1| \to \infty$.
2. The fraction $\frac{4}{|x - 1|} \to 0$.
3. Therefore, $y \to 2 - 0 = 2$, establishing a horizontal asymptote at $y = 2$.

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [transformations, asymptotes, domain]
- **Source:** Example 2

**Front:** Why does the function $y = 2 - \frac{4}{|x - 1|}$ possess a vertical asymptote at $x = 1$, and what is the limiting behavior of $y$ near this line?
**Hint:** Examine the denominator as $x \to 1$ from either side.
**Solution:**
**Answer:**
1. The denominator contains $|x - 1|$, which becomes zero when $x = 1$, making the expression undefined.
2. As $x \to 1$ from either left or right, $|x - 1| \to 0^+$.
3. Thus $\frac{4}{|x - 1|} \to +\infty$, making $y = 2 - \text{huge positive number} \to -\infty$.

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [transformations, composite-scaling, derivation]
- **Source:** lesson-1.5 & 1.6

**Front:** Prove algebraically that scaling a function horizontally by $1/a$ and vertically by $a$ preserves all points where $f(x_0) = 0$.
**Hint:** Check the value of $a \cdot f(a \cdot x)$ at the original root $x_0$.
**Solution:**
**Answer:**
1. Let $f(x_0) = 0$ be a root of $y = f(x)$.
2. Consider the transformed function $g(x) = a f(ax)$.
3. Evaluate at $x = \frac{x_0}{a}$: $g\left(\frac{x_0}{a}\right) = a f\left(a \cdot \frac{x_0}{a}\right) = a f(x_0) = a(0) = 0$.
4. Thus all original $x$-intercepts remain valid $x$-intercepts under joint uniform scaling.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [transformations, shifts, quiz-derivative]
- **Source:** Question 1 (quiz)

**Front:** How is the graph of $y = f(x + 3) - 2$ systematically obtained from the base graph $y = f(x)$?
**Hint:** Separate the horizontal argument transformation from the vertical constant addition.
**Solution:**
**Answer:**
1. Replacing $x$ with $x + 3$ shifts the graph $3$ units to the left.
2. Subtracting $2$ outside the function shifts the graph $2$ units downward.
3. **Answer:** Shift $3$ units left and $2$ units down.
