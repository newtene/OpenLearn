## Introduction

Up to this point in kinematics, most motion problems assume **constant acceleration**, where familiar equations like $v = u + at$ and $s = ut + \frac{1}{2}at^2$ work right out of the box. In the real world, however, acceleration rarely stays constant. A car pressing harder on the gas pedal, a rocket burning fuel and becoming lighter, or a skydiver experiencing increasing air resistance all undergo **non-uniform acceleration** acceleration that changes with time, velocity, or position.

Think of driving in city traffic while glancing at your speedometer every few seconds. If your speed changes smoothly but unpredictably, you cannot simply multiply one constant speed by the total time to find how far you traveled. Instead, you would have to add up tiny bursts of distance covered over tiny slices of time. **Integral calculus** is the mathematical tool that performs this continuous summation automatically and exactly.

Before starting this lesson, you should be comfortable with:
- Basic differentiation: velocity as $v = \frac{dx}{dt}$ and acceleration as $a = \frac{dv}{dt} = \frac{d^2x}{dt^2}$.
- Basic antiderivatives of powers, trigonometric functions, and $\frac{1}{x}$.
- The three standard equations of uniformly accelerated motion.

---

## Integration as Continuous Summation

When we add up discrete values, we use the summation symbol $\Sigma$. When a quantity varies continuously such as velocity $v(t)$ over time $t$ we replace $\Sigma$ with the integral sign $\int$, which represents continuous summation.

In differential calculus, we start with a function $f(x)$ and find its derivative $f'(x)$. In **integral calculus**, we reverse the process: given the derivative $f'(x)$, we recover the original function $f(x)$ up to an arbitrary constant $c$:

$$
\int f'(x)\,dx = f(x) + c
$$

If $I = \int f(x)\,dx$, then differentiating both sides confirms that $\frac{dI}{dx} = f(x)$.

### Definite Integrals for Displacement and Velocity Change

An indefinite integral gives a family of functions separated by $+c$. In physics, we usually want the **net change** between an initial state and a final state. Using **definite integrals** with lower and upper limits removes the arbitrary constant and gives exact physical changes:

![Velocity versus time graph illustrating how slope gives acceleration and area under the curve gives displacement](assets/velocity-time-graph-area.webp)
*Figure: On a velocity-time graph, the slope of the curve gives acceleration while the area under the curve represents displacement.*

![Graph of a function showing a definite integral as signed area under the curve between limits a and b](assets/definite-integral-signed-area.webp)
*Figure: A definite integral computes the continuous summation (signed area) under a curve between two limits, where regions above the horizontal axis are positive and regions below are negative.*

1. **Displacement from Velocity:** If a particle moves along the $x$-axis with velocity $v(t)$, its displacement $\Delta x$ between time $t_i$ and time $t_f$ is the definite integral of $v(t)$:

$$
\Delta x = x_f - x_i = \int_{t_i}^{t_f} v(t)\,dt
$$

2. **Change in Velocity from Acceleration:** Similarly, if a particle has acceleration $a(t)$, the change in velocity $\Delta v$ between $t_i$ and $t_f$ is the definite integral of $a(t)$:

$$
\Delta v = v_f - v_i = \int_{t_i}^{t_f} a(t)\,dt
$$

Geometrically, $\int_{t_i}^{t_f} v(t)\,dt$ corresponds to the signed area under the $v$-$t$ curve (taking areas below the $t$-axis as negative), and $\int_{t_i}^{t_f} a(t)\,dt$ corresponds to the area under the $a$-$t$ curve.

### Essential Integration Formulas

Before solving kinematics problems, keep these core integration rules handy ($k$ and $c$ are constants):

| Function | Integral | Condition / Note |
| :--- | :--- | :--- |
| Constant $k$ | $\int k\,dx = kx + c$ | $k$ is any constant |
| Power $x^n$ | $\int x^n\,dx = \frac{x^{n+1}}{n+1} + c$ | Valid for $n \neq -1$ |
| Reciprocal $\frac{1}{x}$ | $\int \frac{1}{x}\,dx = \log_e x + c$ | Used when $n = -1$ |
| Sine $\sin x$ | $\int \sin x\,dx = -\cos x + c$ | Since $\frac{d}{dx}(\cos x) = -\sin x$ |
| Cosine $\cos x$ | $\int \cos x\,dx = \sin x + c$ | Since $\frac{d}{dx}(\sin x) = \cos x$ |
| Exponential $e^x$ | $\int e^x\,dx = e^x + c$ | Since $\frac{d}{dx}(e^x) = e^x$ |
| Linear Argument $f'(ax+b)$ | $\int f'(ax+b)\,dx = \frac{f(ax+b)}{a} + c$ | Chain rule in reverse |

---

## Solving Non-Uniform Acceleration Problems

In non-uniform acceleration problems, acceleration $a$ may be given as a function of time $t$, velocity $v$, or position $x$. Choosing the right calculus setup depends on **which variable $a$ depends on**.

```mermaid
flowchart TD
    A[Given acceleration a] --> B{What does a depend on?}
    B -->|Time t: a = a_t| C["Use a = dv/dt: integrate dv = a(t) dt"]
    B -->|Velocity v: a = a_v| D["Separate variables: integrate dv/a(v) = dt"]
    B -->|Position x: a = a_x| E["Use chain rule a = v dv/dx: integrate v dv = a(x) dx"]
    C --> F["Get v(t), then integrate dx = v(t) dt"]
    D --> F
    E --> G["Get v(x), then integrate dx/v(x) = dt if x(t) is needed"]
```

### Case 1: Acceleration Depending on Time $t$ or Velocity $v$

By definition, instantaneous acceleration is the time rate of change of velocity:

$$
a = \frac{dv}{dt}
$$

**Subcase 1A   Acceleration as a function of time, $a(t)$:**
Multiply both sides by $dt$ and integrate from initial conditions $(t = 0, v = v_0)$ to $(t, v)$:

$$
\int_{v_0}^{v} dv = \int_{0}^{t} a(t)\,dt
$$

This yields velocity as a function of time, $v(t)$.

**Subcase 1B   Acceleration as a function of velocity, $a(v)$:**
If $a$ is written in terms of $v$, we cannot integrate $a(v)\,dt$ directly because $v$ is not the integration variable $t$. Instead, we **separate variables** by dividing both sides by $a(v)$:

$$
\int_{v_0}^{v} \frac{dv}{a(v)} = \int_{0}^{t} dt
$$

Evaluating both sides gives a relation between $v$ and $t$, which can be solved for $v(t)$.

**Finding Position $x(t)$ in Both Subcases:**
Once you have $v(t)$, use $v = \frac{dx}{dt}$ and integrate again from $(t = 0, x = x_0)$ to $(t, x)$:

$$
\int_{x_0}^{x} dx = \int_{0}^{t} v(t)\,dt
$$

### Case 2: Acceleration Depending on Position $x$

What if acceleration is given as a function of position, $a(x)$, with no time $t$ in sight? We use the **chain rule** to eliminate $dt$ and introduce $dx$:

$$
a = \frac{dv}{dt} = \frac{dv}{dx}\frac{dx}{dt}
$$

Since $\frac{dx}{dt} = v$, this becomes one of the most useful relations in kinematics:

$$
a = v\frac{dv}{dx}
$$

Multiplying both sides by $dx$ separates the velocity and position variables cleanly:

$$
\int_{v_0}^{v} v\,dv = \int_{x_0}^{x} a(x)\,dx
$$

Integrating this gives a direct relation between velocity $v$ and position $x$, i.e., $v(x)$. If you also need to relate position $x$ and time $t$, substitute $v(x) = \frac{dx}{dt}$ and separate variables once more:

$$
\int_{x_0}^{x} \frac{dx}{v(x)} = \int_{0}^{t} dt
$$

---

## Calculus Derivation of $v^2 = u^2 + 2as$

Let us see how the chain-rule relation $a = v\frac{dv}{dx}$ effortlessly produces the third equation of motion when acceleration $a$ is constant.

Start with the chain-rule form of acceleration:

$$
a = v\frac{dv}{dx}
$$

Separate the variables $x$ and $v$:

$$
a\,dx = v\,dv
$$

Integrate from initial position $x_i$ (where velocity is $u$) to final position $x_f$ (where velocity is $v$):

$$
\int_{x_i}^{x_f} a\,dx = \int_{u}^{v} v\,dv
$$

Because acceleration $a$ is **constant**, it pulls right out of the integral on the left-hand side:

$$
a \int_{x_i}^{x_f} dx = \int_{u}^{v} v\,dv
$$

Evaluate both definite integrals:

$$
a\left[x\right]_{x_i}^{x_f} = \left[\frac{v^2}{2}\right]_{u}^{v}
$$

Substitute the upper and lower limits:

$$
a(x_f - x_i) = \frac{v^2}{2} - \frac{u^2}{2}
$$

Using $s = x_f - x_i$ for displacement and multiplying both sides by $2$:

$$
2as = v^2 - u^2
$$

Rearranging gives the classic kinematic equation:

$$
v^2 = u^2 + 2as
$$

---

## Parabolic Position-Time Graphs and the Vertex Formula

When acceleration is constant and non-zero ($a \neq 0$), integrating $v = u + at$ gives $x(t) = x_i + ut + \frac{1}{2}at^2$, which is a **quadratic polynomial** in $t$. Therefore, the $x$-$t$ graph for uniformly accelerated motion is always a **parabola**.

![Side-by-side comparison of an upward-opening parabola for a > 0 and a downward-opening parabola for a < 0](assets/parabola-upward-downward.webp)
*Figure: Quadratic curves open upward when a > 0 (minimum at the vertex) and open downward when a < 0 (maximum at the vertex).*

Consider the general quadratic equation:

$$
y = ax^2 + bx + c
$$

Its shape and turning point (vertex) depend on the sign of the leading coefficient $a$ and the discriminant $D = b^2 - 4ac$:

- **When $a > 0$:** The parabola **opens upward** (shaped like $x^2 = ky$ with $k > 0$). A **minimum** value of $y$ exists at the vertex.
- **When $a < 0$:** The parabola **opens downward** (shaped like $x^2 = -ky$ with $k > 0$). A **maximum** value of $y$ exists at the vertex.

In both cases, the **coordinates of the vertex** are:

$$
\text{Vertex} = \left(-\frac{b}{2a},\ -\frac{D}{4a}\right), \quad \text{where } D = b^2 - 4ac
$$

Thus, $y_{\min}$ (for $a > 0$) or $y_{\max}$ (for $a < 0$) equals $-\frac{D}{4a}$, occurring at $x = -\frac{b}{2a}$. On an $x$-$t$ graph, the vertex corresponds to the **turning point** where the slope $\frac{dx}{dt}$ (instantaneous velocity) momentarily becomes zero!

---

## Progressive Worked Examples

### Example 1: Finding Position from Velocity as a Function of Time

Given $v = 3t^2$, find the position $x$ at $t = 3\text{ s}$ if $x = 2\text{ m}$ at $t = 0\text{ s}$.

**Idea / Strategy:** Since velocity $v = \frac{dx}{dt}$ is given directly in terms of $t$, separate variables to get $dx = v\,dt$ and apply definite integration using the initial condition $(t = 0, x = 2)$ as the lower limits and $(t = 3, x = x_f)$ as the upper limits.

Write the definition of instantaneous velocity:

$$
v = \frac{dx}{dt} \implies dx = v\,dt
$$

Substitute $v = 3t^2$:

$$
dx = 3t^2\,dt
$$

Set up the definite integrals with matching limits ($x = 2$ when $t = 0$, and $x = x_f$ when $t = 3$):

$$
\int_{x=2}^{x=x_f} dx = \int_{t=0}^{t=3} 3t^2\,dt
$$

Evaluate both integrals:

$$
\left[x\right]_{2}^{x_f} = \left[\frac{3t^3}{3}\right]_{0}^{3} = \left[t^3\right]_{0}^{3}
$$

Substitute the limits and solve for $x_f$:

$$
x_f - 2 = 3^3 - 0^3 = 27
$$

$$
x_f = 27 + 2 = 29\text{ m}
$$

---

### Example 2: Finding Velocity from Time-Dependent Acceleration

Given $a = 3t^2 + 2t$, with velocity $v = 3\text{ m/s}$ at $t = 1\text{ s}$, find the velocity at $t = 2\text{ s}$.

**Idea / Strategy:** Acceleration is given as a function of time $t$. Use $a = \frac{dv}{dt}$ to write $dv = a(t)\,dt$, and integrate between the known state $(t = 1, v = 3)$ and the target state $(t = 2, v = v_f)$.

Start from the definition of acceleration:

$$
a = \frac{dv}{dt} \implies dv = a\,dt
$$

Substitute $a = 3t^2 + 2t$:

$$
dv = (3t^2 + 2t)\,dt
$$

Integrate with lower limits $(t = 1\text{ s}, v = 3\text{ m/s})$ and upper limits $(t = 2\text{ s}, v = v_f)$:

$$
\int_{v=3}^{v=v_f} dv = \int_{t=1}^{t=2} (3t^2 + 2t)\,dt
$$

Evaluate the antiderivatives:

$$
\left[v\right]_{3}^{v_f} = \left[\frac{3t^3}{3} + \frac{2t^2}{2}\right]_{1}^{2} = \left[t^3 + t^2\right]_{1}^{2}
$$

Substitute the upper and lower limits carefully:

$$
v_f - 3 = (2^3 + 2^2) - (1^3 + 1^2)
$$

$$
v_f - 3 = (8 + 4) - (1 + 1) = 12 - 2 = 10
$$

Solve for $v_f$:

$$
v_f = 10 + 3 = 13\text{ m/s}
$$

---

### Example 3: Finding Position as a Function of Time with Trigonometric Velocity

For a particle moving along the $x$-axis, velocity is given as a function of time by $v = 2t^2 + \sin t$. At $t = 0$, the particle is at the origin ($x = 0$). Find the position $x(t)$ as a function of time.

**Idea / Strategy:** Write $v = \frac{dx}{dt}$, separate variables, and integrate from $(0, 0)$ to $(t, x)$. Pay close attention to the lower limit of $-\cos t$ at $t = 0$, because $\cos 0 = 1 \neq 0$.

Substitute $v = \frac{dx}{dt}$:

$$
\frac{dx}{dt} = 2t^2 + \sin t \implies dx = (2t^2 + \sin t)\,dt
$$

Set up the definite integrals from $(t = 0, x = 0)$ to general $(t, x)$:

$$
\int_{0}^{x} dx = \int_{0}^{t} (2t^2 + \sin t)\,dt
$$

Integrate term by term using $\int t^2\,dt = \frac{t^3}{3}$ and $\int \sin t\,dt = -\cos t$:

$$
\left[x\right]_{0}^{x} = \left[\frac{2}{3}t^3 - \cos t\right]_{0}^{t}
$$

Apply the upper and lower limits:

$$
x - 0 = \left(\frac{2}{3}t^3 - \cos t\right) - \left(\frac{2}{3}(0)^3 - \cos 0\right)
$$

Since $\cos 0 = 1$:

$$
x(t) = \frac{2}{3}t^3 - \cos t - (-1) = \frac{2}{3}t^3 - \cos t + 1
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Indefinite Integral | $\int f'(x)\,dx = f(x) + c$ | Recovers function up to arbitrary constant $c$ |
| Displacement | $\Delta x = \int_{t_i}^{t_f} v(t)\,dt$ | Net change in position ($\text{m}$) |
| Velocity Change | $\Delta v = v_f - v_i = \int_{t_i}^{t_f} a(t)\,dt$ | Net change in velocity ($\text{m/s}$) |
| Time-Dependent $a(t)$ | $\int_{v_0}^{v} dv = \int_{0}^{t} a(t)\,dt$ | Finds $v(t)$ from acceleration ($\text{m/s}$) |
| Velocity-Dependent $a(v)$ | $\int_{v_0}^{v} \frac{dv}{a(v)} = \int_{0}^{t} dt$ | Separates variables to relate $v$ and $t$ ($\text{s}$) |
| Position-Dependent $a(x)$ | $a = v\frac{dv}{dx} \implies \int_{v_0}^{v} v\,dv = \int_{x_0}^{x} a(x)\,dx$ | Relates velocity $v$ and position $x$ ($\text{m}^2/\text{s}^2$) |
| Time from $v(x)$ | $\int_{x_0}^{x} \frac{dx}{v(x)} = \int_{0}^{t} dt$ | Relates position $x$ and time $t$ ($\text{s}$) |
| Parabola Vertex | $\left(-\frac{b}{2a},\ -\frac{D}{4a}\right),\ D = b^2 - 4ac$ | Turning point (min if $a > 0$, max if $a < 0$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the Lower Limit for $\cos 0$ or $e^0$:**
   - **Wrong:** Assuming the lower limit $t = 0$ always contributes $0$, e.g., writing $\int_0^t \sin t\,dt = -\cos t$.
   - **Right:** Evaluate at both limits: $[-\cos t]_0^t = -\cos t - (-\cos 0) = 1 - \cos t$.

2. **Treating $a(x)$ or $a(v)$ as $a(t)$:**
   - **Wrong:** Writing $v = \int a(x)\,dt$ and treating $x$ as a constant during time integration.
   - **Right:** Match the differential to the variable: use $a = v\frac{dv}{dx}$ when $a$ is given in terms of $x$, and $\frac{dv}{a(v)} = dt$ when $a$ is given in terms of $v$.

3. **Using Constant-Acceleration Equations for Non-Uniform Acceleration:**
   - **Wrong:** Applying $v = u + at$ or $s = ut + \frac{1}{2}at^2$ when $a = 3t^2 + 2t$.
   - **Right:** Those three equations hold **only** when $a$ is constant. For variable $a$, always integrate from the definitions $a = \frac{dv}{dt}$ or $a = v\frac{dv}{dx}$.

4. **Confusing Total Displacement with Total Distance:**
   - **Wrong:** Reporting $\int_{t_i}^{t_f} v(t)\,dt$ as the distance traveled when $v(t)$ changes sign.
   - **Right:** $\int_{t_i}^{t_f} v(t)\,dt$ gives **displacement** (signed area). To find distance, locate turning points where $v = 0$ and sum the magnitudes of displacement in each interval.

---

## Quick Check (Try It Yourself)

1. An object starts from rest at $t = 0$ and accelerates at a rate given by $a(t) = 6t\text{ m/s}^2$. Find (a) its velocity $v(t)$ and (b) its displacement $\Delta x$ at any time $t$.

<details>
<summary>Show Answer & Explanation</summary>

Since acceleration is given as a function of time with $t_0 = 0$ and $v(0) = 0$:

$$
\int_{0}^{v(t)} dv = \int_{0}^{t} 6t\,dt
$$

$$
v(t) = 6\left[\frac{t^2}{2}\right]_{0}^{t} = 3t^2\text{ m/s}
$$

Next, integrate $v(t)$ from $0$ to $t$ to find displacement:

$$
\Delta x = \int_{0}^{t} 3t^2\,dt = 3\left[\frac{t^3}{3}\right]_{0}^{t} = t^3\text{ m}
$$

</details>

2. A particle moves along the $x$-axis with acceleration $a(x) = 4x\text{ m/s}^2$. If its velocity at $x = 1\text{ m}$ is $v = 2\text{ m/s}$, find its speed at $x = 3\text{ m}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $a$ depends on position $x$, use $a = v\frac{dv}{dx}$:

$$
\int_{2}^{v} v\,dv = \int_{1}^{3} 4x\,dx
$$

$$
\left[\frac{v^2}{2}\right]_{2}^{v} = \left[2x^2\right]_{1}^{3}
$$

$$
\frac{v^2 - 4}{2} = 2(9) - 2(1) = 18 - 2 = 16
$$

$$
v^2 - 4 = 32 \implies v^2 = 36 \implies v = 6\text{ m/s}
$$

</details>

3. A particle's position (in meters) is given by $x(t) = 2t^2 - 8t + 10$. Does its $x$-$t$ graph open upward or downward, and what are the coordinates of its vertex?

<details>
<summary>Show Answer & Explanation</summary>

Comparing $x(t) = 2t^2 - 8t + 10$ with $at^2 + bt + c$, we have $a = 2$, $b = -8$, and $c = 10$.

Since $a = 2 > 0$, the parabola **opens upward** and has a minimum at its vertex.

Compute the discriminant:

$$
D = b^2 - 4ac = (-8)^2 - 4(2)(10) = 64 - 80 = -16
$$

The vertex coordinates $(t_{\text{vertex}}, x_{\min})$ are:

$$
t_{\text{vertex}} = -\frac{b}{2a} = -\frac{-8}{2(2)} = 2\text{ s}, \quad x_{\min} = -\frac{D}{4a} = -\frac{-16}{4(2)} = 2\text{ m}
$$

So the vertex is at $(2\text{ s},\ 2\text{ m})$.

</details>

