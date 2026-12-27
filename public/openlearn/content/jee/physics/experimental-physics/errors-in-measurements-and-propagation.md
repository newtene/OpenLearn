## Introduction

Every real-world measurement has a built-in limit to how exact it can be. Whether you are timing a falling ball with a stopwatch, reading the length of a wire with a meter stick, or measuring the focal length of a lens on an optical bench, your instrument and your surroundings introduce small uncertainties. In physics, understanding these **errors in measurements** and knowing how they combine when you plug numbers into a formula a process called **error propagation** tells you how much you can trust your final calculated result.

Think of it like baking with measuring cups. If your flour cup is slightly off by a few grams and your sugar spoon is slightly off too, those small uncertainties do not magically cancel out when you mix the batter; they carry forward into the final weight and taste of the cake.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic algebra, fractions and percentages, powers and exponents, and basic derivatives (specifically $\frac{d}{dx}(x^{-1}) = -x^{-2}$ for the dependent-variables case).

---

## Types of Errors: Random vs. Systematic

Whenever an experiment is performed, two kinds of errors can appear in a measured quantity: **random errors** and **systematic errors**.

### Random Errors vs. Systematic Errors

**Random errors** appear unpredictably due to the operator, fluctuations in external conditions, and the natural variability of measuring instruments. They have **no fixed sign or size** one reading might be slightly too high, and the next slightly too low. Because they fluctuate both above and below the true value, their effect can be somewhat reduced by taking multiple measurements and computing their **average**.

![Distribution curve showing a constant systematic offset from the true value and random scatter around the mean.](assets/random-vs-systematic-errors.webp)
*Figure: Comparison of systematic error (constant shift from the true value) and random error (spread of measurements around the mean).*

**Systematic errors** occur due to a flaw in the experimental procedure or miscalibration of the measuring instrument. Unlike random errors, systematic errors have the **same size and sign** for all measurements made with that setup. Because they are consistent and repeatable, systematic errors can be determined and **removed before beginning calculations**. Common examples include **bench error** (index error on an optical bench) and **zero error** (such as on a Vernier caliper or screw gauge).

```mermaid
flowchart TD
    A[Measurement Errors] --> B[Random Errors]
    A --> C[Systematic Errors]
    B --> B1[Caused by operator or external fluctuations]
    B --> B2[No fixed sign or size]
    B --> B3[Reduced by averaging repeated readings]
    C --> C1[Caused by procedure or miscalibration]
    C --> C2[Fixed sign and size]
    C --> C3[Examples: bench error, zero error]
    C --> C4[Determined and removed before calculations]
```

### Precision vs. Accuracy

In everyday speech, "precise" and "accurate" sound interchangeable, but in experimental physics they measure two distinct qualities:

![Target diagrams illustrating high and low accuracy versus high and low precision.](assets/accuracy-and-precision.webp)
*Figure: Target analogy contrasting precision (tight clustering, small random error) with accuracy (closeness to the true center, small random and systematic error).*

- **Precision** refers to how small the **random error** is. A measurement with relatively small random error has **high precision** repeated readings cluster tightly together, even if they are all shifted away from the true value by a systematic offset.
- **Accuracy** refers to how close the measurement is to the true value, which requires **both small random error and small systematic error**.

| Property | Random Error | Systematic Error | Quality |
| :--- | :--- | :--- | :--- |
| Tightly grouped, shifted from true value | Small | Large | High precision, low accuracy |
| Widely scattered, centered near true value | Large | Small | Low precision, high accuracy |
| Tightly grouped, centered on true value | Small | Small | High precision, high accuracy |
| Widely scattered, shifted from true value | Large | Large | Low precision, low accuracy |

---

## Expressing Errors: Limits, Absolute, Least Count, and Relative Error

Once systematic errors (like zero error or bench error) are removed, the remaining random uncertainty must be reported clearly alongside the measured value.

### Error Limits and Range of Error

Random errors have an unknown sign, so they are expressed using **error limits** in the form:

$$
Q \pm \Delta Q
$$

Here, $Q$ is the measured quantity and $\Delta Q$ is the magnitude of its limit of error. This notation expresses the experimenter's judgment that the true value of $Q$ lies somewhere between $Q - \Delta Q$ and $Q + \Delta Q$. The entire interval from $Q - \Delta Q$ to $Q + \Delta Q$ within which the measurement lies is called the **range of error**.

### Absolute Error and Least Count Error

An **absolute error** gives the size of the error in a quantity using the **same units** as the quantity itself (for example, $\pm 0.005\text{ m}$ or $\pm 0.2\text{ s}$).

When using an instrument with a known **least count** (the smallest division the instrument can reliably resolve), the **least count error** is taken to be equal to the least count unless stated otherwise.

### Relative (or Fractional) Error

To compare how significant an error is relative to the size of what you are measuring, we use the **relative error** (also called **fractional error**). It is the ratio of the absolute error to the size of the measurement itself, and it is dimensionless:

$$
\text{Relative error} = \frac{\text{Absolute error in a measurement}}{\text{Size of the measurement}} = \frac{\Delta Q}{Q}
$$

For example, an error of $1\text{ mm}$ in measuring a $10\text{ m}$ room is tiny (relative error $0.0001$), whereas an error of $1\text{ mm}$ in measuring a $2\text{ mm}$ wire is huge (relative error $0.5$).

---

## Worst-Case Combination and Error Propagation Rules

Because we are concerned with the **limits of error**, and random errors have an unknown sign, we must assume a **worst-case combination** when combining measured quantities. Errors never cancel out in worst-case error analysis they always add up to give the maximum possible uncertainty.

In the rules below, capital letters ($A, B, Q, R, X, Y$) represent the measured or calculated quantities, and lowercase letters ($a, b, q, r, x, y$) represent their corresponding absolute random errors (so $A \pm a$, $B \pm b$, and so on).

### Addition and Subtraction Rule

Suppose you add or subtract two measured quantities, $R = A + B$ or $R = A - B$.

![Diagram showing how measurement uncertainties add when two quantities are combined.](assets/uncertainty-sum.webp)
*Figure: Visualizing how worst-case absolute uncertainties combine when adding or subtracting two measured quantities.*

For addition, the worst case happens when both errors push in the same direction ($+a$ and $+b$, or $-a$ and $-b$), giving a maximum error of $a + b$.

For subtraction, $R = A - B$, the worst-case deviation happens when the errors push in opposite directions: $+a$ and $-b$ (making $A - B$ larger by $a + b$), or $-a$ and $+b$ (making $A - B$ smaller by $a + b$). In either case, the maximum error is still $a + b$.

Therefore, **for both addition and subtraction, the absolute random errors add**:

$$
R = A + B \implies r = a + b
$$

$$
R = A - B \implies r = a + b
$$

A classic lab example is finding the object distance $u$ on an optical bench by subtracting the positions of the object needle and the lens. If each position reading has an error of $0.5\text{ mm}$ (for instance, on an optical bench with a $1\text{ mm}$ least count where half a division is estimated), then subtracting the two positions gives a combined error of $0.5\text{ mm} + 0.5\text{ mm} = 1\text{ mm}$ in $u$.

### Product and Quotient Rule

When quantities are multiplied or divided, absolute errors do not add directly because the quantities may even have different units. Instead, **the relative random errors add**:

![Geometric rectangle diagram showing maximum uncertainty when multiplying two measurements.](assets/uncertainty-product.webp)
*Figure: Geometric view of how relative uncertainties add when multiplying two measured quantities.*

$$
R = AB \implies \frac{r}{R} = \frac{a}{A} + \frac{b}{B}
$$

$$
R = \frac{A}{B} \implies \frac{r}{R} = \frac{a}{A} + \frac{b}{B}
$$

### Power Rule

When a quantity $Q$ is raised to a power $P$ (so $R = Q^P$), the relative error in the result is $P$ times the relative error in $Q$. This rule also holds for negative powers (using the magnitude of $P$ so errors add positively):

$$
R = Q^P \implies \frac{r}{R} = P \times \frac{q}{Q}
$$

### Dependent Variables Exception

The simple quotient rule **cannot** be applied if the numerator and denominator depend on the same variables. Consider the common parallel-combination formula:

$$
R = \frac{XY}{X + Y}
$$

Here, $X$ and $Y$ appear in both the numerator ($XY$) and the denominator ($X + Y$), so their errors are coupled an increase in $X$ increases both the numerator and the denominator at the same time. Applying the quotient rule blindly would double-count the uncertainty.

Instead, rewrite the equation by taking the reciprocal so that each variable appears only once:

$$
\frac{1}{R} = \frac{1}{X} + \frac{1}{Y}
$$

Differentiating both sides gives:

$$
-\frac{dR}{R^2} = -\frac{dX}{X^2} - \frac{dY}{Y^2}
$$

Taking the worst-case positive magnitudes for the random errors $r$, $x$, and $y$, we obtain:

$$
\frac{r}{R^2} = \frac{x}{X^2} + \frac{y}{Y^2}
$$

---

## Progressive Worked Examples

### Example 1: Finding Acceleration and Its Estimated Error

A student finds the constant acceleration $A$ of a slowly moving object using a stopwatch and a meter stick. The kinematic equation used is $S = \frac{1}{2} A T^2$, where the measured distance and time are:

- $S = 2 \pm 0.005\text{ m}$
- $T = 4.2 \pm 0.2\text{ s}$

Find the acceleration $A$ and its estimated error.

**Idea / Strategy:** First solve the equation for the unknown quantity $A$ in terms of the measured quantities $S$ and $T$. Then apply the product/quotient and power rules to write the relative error equation, substitute the given values, and solve for the absolute error $a$.

**Step 1: Solve for $A$ and compute its value.**

Rearranging $S = \frac{1}{2} A T^2$ gives:

$$
A = \frac{2S}{T^2}
$$

Substituting $S = 2\text{ m}$ and $T = 4.2\text{ s}$:

$$
A = \frac{2 \times 2}{(4.2)^2} = \frac{4}{17.64} \approx 0.2268\text{ m/s}^2
$$

**Step 2: Write the random error equation.**

In $A = 2 S T^{-2}$, the factor $2$ is an exact constant with zero error. Applying the product/quotient and power rules to $S$ (power $1$) and $T$ (power $2$):

$$
\frac{a}{A} = \frac{s}{S} + \frac{2t}{T}
$$

**Step 3: Compute the relative error and the absolute error $a$.**

Substituting $s = 0.005\text{ m}$, $S = 2\text{ m}$, $t = 0.2\text{ s}$, and $T = 4.2\text{ s}$:

$$
\frac{a}{A} = \frac{0.005}{2} + \frac{2 \times 0.2}{4.2} = 0.0025 + 0.09524 = 0.09774
$$

Multiplying by $A \approx 0.2268\text{ m/s}^2$:

$$
a = 0.2268 \times 0.09774 \approx 0.022\text{ m/s}^2
$$

Rounding to match the precision of the uncertainty, we report:

$$
A = 0.23 \pm 0.02\text{ m/s}^2
$$

### Example 2: Combining Dependent Variables

Suppose a quantity $R$ is given by $R = \frac{XY}{X + Y}$, with measured values $X = 10 \pm 0.1\text{ }\Omega$ and $Y = 10 \pm 0.1\text{ }\Omega$. Find $R$ and its absolute error $r$.

**Idea / Strategy:** Because $X$ and $Y$ appear in both the numerator and denominator, do not use the quotient rule. Rewrite the formula in reciprocal form, compute $R$, and use $\frac{r}{R^2} = \frac{x}{X^2} + \frac{y}{Y^2}$.

**Step 1: Compute $R$.**

$$
R = \frac{10 \times 10}{10 + 10} = \frac{100}{20} = 5\text{ }\Omega
$$

**Step 2: Apply the dependent-variables error formula.**

$$
\frac{r}{R^2} = \frac{x}{X^2} + \frac{y}{Y^2}
$$

Substituting $R = 5\text{ }\Omega$, $X = 10\text{ }\Omega$, $Y = 10\text{ }\Omega$, $x = 0.1\text{ }\Omega$, and $y = 0.1\text{ }\Omega$:

$$
\frac{r}{5^2} = \frac{0.1}{10^2} + \frac{0.1}{10^2} = 0.001 + 0.001 = 0.002
$$

$$
r = 25 \times 0.002 = 0.05\text{ }\Omega
$$

Thus, $R = 5.00 \pm 0.05\text{ }\Omega$.

---

## Quick Formula Summary

| Quantity / Rule | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Error limits | $Q \pm \Delta Q$ | Measured value $Q$ with error limit $\Delta Q$; true value lies in $[Q - \Delta Q, Q + \Delta Q]$ |
| Least count error | $\Delta Q = \text{Least Count}$ | Default absolute error when instrument least count is known; same units as $Q$ |
| Relative (fractional) error | $\frac{\Delta Q}{Q}$ | Ratio of absolute error to size of measurement; dimensionless |
| Addition / Subtraction | $r = a + b$ | Absolute errors add for both $R = A + B$ and $R = A - B$; same units as $R$ |
| Product / Quotient | $\frac{r}{R} = \frac{a}{A} + \frac{b}{B}$ | Relative errors add for both $R = AB$ and $R = A/B$; dimensionless |
| Power rule | $\frac{r}{R} = P \frac{q}{Q}$ | For $R = Q^P$ (also valid for negative powers using magnitude of $P$); dimensionless |
| Dependent variables | $\frac{r}{R^2} = \frac{x}{X^2} + \frac{y}{Y^2}$ | Used when $R = \frac{XY}{X + Y}$ (rewritten as $\frac{1}{R} = \frac{1}{X} + \frac{1}{Y}$) |

---

## Common Mistakes and JEE Traps

1. **Subtracting errors when subtracting quantities:**
   - *Wrong:* For $R = A - B$, writing $r = a - b$.
   - *Right:* Always add absolute errors ($r = a + b$), because worst-case errors in $A$ and $B$ can have opposite signs and reinforce each other.

2. **Forgetting to remove systematic errors before error propagation:**
   - *Wrong:* Treating zero error or bench error as part of random uncertainty $\pm \Delta Q$.
   - *Right:* Systematic errors have a known sign and size; determine and remove them from the readings before beginning calculations.

3. **Using the quotient rule on $R = \frac{XY}{X + Y}$:**
   - *Wrong:* Writing $\frac{r}{R} = \frac{x}{X} + \frac{y}{Y} + \frac{x + y}{X + Y}$.
   - *Right:* Because the numerator and denominator are dependent on $X$ and $Y$, rewrite as $\frac{1}{R} = \frac{1}{X} + \frac{1}{Y}$ and use $\frac{r}{R^2} = \frac{x}{X^2} + \frac{y}{Y^2}$.

4. **Dropping the exponent multiplier in the power rule:**
   - *Wrong:* Writing $\frac{a}{A} = \frac{t}{T} + \frac{s}{S}$ for $A = \frac{2S}{T^2}$.
   - *Right:* $T$ is squared, so its relative error is multiplied by $2$: $\frac{a}{A} = \frac{2t}{T} + \frac{s}{S}$.

---

## Quick Check (Try It Yourself)

**Question 1:** A student measures the length of a rod five times and gets $10.2\text{ cm}$, $10.2\text{ cm}$, $10.2\text{ cm}$, $10.3\text{ cm}$, and $10.2\text{ cm}$. Later, she discovers the ruler's zero mark was worn away by $0.5\text{ cm}$, so every reading is $0.5\text{ cm}$ higher than the true length. Is this measurement high or low in **precision** and **accuracy**?

<details>
<summary>Show Answer & Explanation</summary>

The measurement has **high precision** and **low accuracy**.

The five readings are tightly clustered around $10.2\text{ cm}$, which means the random error is very small (high precision). However, the worn zero mark introduces a fixed systematic error of $+0.5\text{ cm}$ that shifts all readings away from the true value, resulting in low accuracy until the systematic error is removed.

</details>

**Question 2:** In an optical bench experiment, the position of the object needle is $12.0 \pm 0.05\text{ cm}$ and the position of the lens is $42.0 \pm 0.05\text{ cm}$. What is the object distance $u$ with its worst-case error?

<details>
<summary>Show Answer & Explanation</summary>

The object distance is $u = 42.0 - 12.0 = 30.0\text{ cm}$.

Using the subtraction rule, absolute errors add:

$$
\Delta u = 0.05\text{ cm} + 0.05\text{ cm} = 0.10\text{ cm}
$$

Therefore, $u = 30.0 \pm 0.10\text{ cm}$.

</details>

**Question 3:** A physical quantity $Z$ is given by $Z = \frac{A^3}{B^2}$. If the relative error in $A$ is $0.01$ and the relative error in $B$ is $0.02$, what is the relative error in $Z$?

<details>
<summary>Show Answer & Explanation</summary>

Using the quotient rule and power rule (which also holds for negative powers):

$$
\frac{\Delta Z}{Z} = 3\frac{\Delta A}{A} + 2\frac{\Delta B}{B}
$$

Substituting $\frac{\Delta A}{A} = 0.01$ and $\frac{\Delta B}{B} = 0.02$:

$$
\frac{\Delta Z}{Z} = 3(0.01) + 2(0.02) = 0.03 + 0.04 = 0.07
$$

</details>

