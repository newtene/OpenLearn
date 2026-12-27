## Introduction

Imagine you are holding one end of a long stretched rope and give it a quick flick upward. A bump travels down the rope from your hand toward the far end. Notice something remarkable: the rope itself does not travel across the room each tiny piece of rope only moves up and down around its resting position, while the *disturbance* glides forward at a steady speed.

Why does this matter? Every wave in nature from a guitar string vibrating, to sound waves carrying music through air, to light waves travelling across space follows the exact same mathematical rulebook. Instead of tracking millions of individual particles one by one, physicists capture the entire motion in a single equation called the **1D differential wave equation**. Once you know how to read its general solution, you can immediately tell whether a mathematical expression represents a real physical wave, how fast it moves, and which direction it is heading.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic functions of two variables, elementary differentiation, and the basic wave quantities (displacement, speed, and direction along an $x$-axis).

---

## What Is Oscillating? The Physical Quantity $y(x, t)$

When a wave travels through a medium (or space), some physical quantity $y$ is made to oscillate at one place, and those oscillations propagate to other places. Importantly, the oscillations of $y$ may or may not be simple harmonic in nature any disturbance shape (a sharp pulse, a square bump, or a smooth sine wave) can travel as a wave.

![Diagram showing perpendicular oscillations of electric and magnetic fields in an electromagnetic wave](content/jee/chemistry/structure-of-atom/assets/em-wave-fields.webp)
*Figure: In an electromagnetic wave, the oscillating physical quantities y(x, t) are the electric field (E) and magnetic field (B) oscillating perpendicular to the direction of propagation.*

Depending on the type of wave, the oscillating quantity $y$ represents different physical things:

| Wave Type | Physical Quantity Represented by $y(x, t)$ |
| :--- | :--- |
| Transverse wave in a rope | Displacement of particles perpendicular to the rope from their mean position |
| Longitudinal sound wave in a gas | Displacement of particles along the wave direction, OR pressure difference ($dP$), OR density difference ($d\rho$) |
| Electromagnetic wave (e.g., light) | Electric field ($E$) and magnetic field ($B$) |

If we consider a one-dimensional wave travelling along the $x$-axis, we want to know the value of $y$ at any general position $x$ at any time $t$. Therefore, $y$ is a function of both position and time:

$$
y = y(x, t)
$$

---

## The 1D Differential Wave Equation

Not every mathematical function $y(x, t)$ describes a physical wave. For a disturbance to propagate without changing its fundamental wave nature, the rate at which $y$ accelerates in time at a point must be directly proportional to the curvature (bending) of the wave shape in space at that same point.

Mathematically, only those functions of $x$ and $t$ represent a wave motion which satisfy the **1D differential wave equation**:

$$
\frac{\partial^2 y}{\partial t^2} = k \frac{\partial^2 y}{\partial x^2}
$$

Here, $\partial$ denotes a **partial derivative** (meaning when we differentiate with respect to $t$, we treat $x$ as a constant, and when we differentiate with respect to $x$, we treat $t$ as a constant). The constant $k$ turns out to be equal to the square of the wave speed $v$:

$$
k = v^2
$$

Substituting $k = v^2$ gives the standard form of the 1D differential wave equation:

$$
\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}
$$

---

## The General Solution and Conditions for a Valid Wave

Solving the differential wave equation shows that any disturbance keeping its shape while moving at constant speed $v$ depends on $x$ and $t$ only through a combined linear argument $(ax \pm bt)$.

![A localized wavepacket travelling along the x-axis](assets/traveling-wave-pulse.webp)
*Figure: A localized wave pulse travelling along the x-axis remains finite everywhere and preserves its shape as a function of (ax - bt) or (ax + bt).*

The **general solution** of the 1D differential wave equation is:

$$
y(x, t) = f(ax \pm bt)
$$

where $f$ is any twice-differentiable function and $a, b$ are positive constants.

However, writing a function in the form $f(ax \pm bt)$ is **not enough** on its own! Because $y(x, t)$ represents a real physical quantity (like rope displacement or pressure difference), it cannot blow up to infinity anywhere in space or at any moment in time.

For $y(x, t)$ to represent a valid physical wave, it must satisfy **two requirements**:

1. It satisfies the differential wave equation (equivalently, it can be written in the form $f(ax \pm bt)$ for a travelling wave).
2. **$y(x, t)$ must be finite everywhere and at all times** (for all real values of $x$ from $-\infty$ to $+\infty$ and all $t$).

```mermaid
flowchart TD
    A["Given function y(x, t)"] --> B{"Can it be written as f(ax + bt) or f(ax - bt)?"}
    B -- No --> C["Not a travelling wave"]
    B -- Yes --> D{"Is y(x, t) finite for all x and all t?"}
    D -- No --> E["Invalid: blows up or becomes undefined"]
    D -- Yes --> F["Valid travelling wave!"]
```

---

## Wave Speed and Sign Convention

Once you confirm that $y(x, t) = f(ax \pm bt)$ is a valid wave, you can read off both its **speed** and its **direction of travel** directly from the constants $a$ and $b$.

### Finding the Wave Speed

Why does a point of constant disturbance (like the crest of a pulse) move? Because for that point to keep the same value of $y$, the argument inside $f$ must stay constant:

$$
ax \pm bt = \text{constant}
$$

Differentiating both sides with respect to time $t$:

$$
a \frac{dx}{dt} \pm b = 0 \implies \frac{dx}{dt} = \mp \frac{b}{a}
$$

The magnitude of this velocity is the **wave speed** $v$:

$$
v = \frac{\text{coefficient of } t}{\text{coefficient of } x} = \frac{b}{a}
$$

### Sign Convention: Which Way Is the Wave Moving?

Look closely at the sign of $\frac{dx}{dt}$ we just derived:

- **Plus ($+$) sign:** $y(x, t) = f(ax + bt)$ gives $\frac{dx}{dt} = -\frac{b}{a} < 0$. As time $t$ increases, $x$ must decrease to keep $ax + bt$ constant. Therefore, the wave is travelling along the **negative $x$-direction**.
- **Minus ($-$) sign:** $y(x, t) = f(ax - bt)$ gives $\frac{dx}{dt} = +\frac{b}{a} > 0$. As time $t$ increases, $x$ must increase to keep $ax - bt$ constant. Therefore, the wave is travelling along the **positive $x$-direction**.

*(Note: This also works if $x$ and $t$ are swapped inside the function, such as $f(bt - ax)$: if the $x$-term and $t$-term have **opposite signs**, the wave moves in the $+x$-direction; if they have the **same sign**, the wave moves in the $-x$-direction.)*

---

## Progressive Worked Examples

### Example 1: Speed, Direction, and Peak of a Pulse

A transverse pulse on a stretched string is described by:

$$
y(x, t) = \frac{2}{(3x - 6t)^2 + 1}
$$

where $x$ and $y$ are in metres and $t$ is in seconds. Check if it is a valid wave, and find its wave speed, direction of propagation, and maximum displacement.

**Idea / Strategy:** Match the expression to $f(ax \pm bt)$, verify that the denominator can never be zero (so $y$ stays finite), and extract $a$ and $b$ to find $v = b/a$ and the direction.

**Step 1: Check form and finiteness.**
Here $y(x, t) = f(3x - 6t)$ with $f(u) = \frac{2}{u^2 + 1}$. Since $(3x - 6t)^2 \ge 0$ for all real $x$ and $t$, the denominator $(3x - 6t)^2 + 1 \ge 1$ everywhere. Thus $0 < y(x, t) \le 2\text{ m}$ at all places and all times, so it is finite and represents a valid wave.

**Step 2: Find wave speed and direction.**
Comparing $3x - 6t$ with $ax - bt$, we have $a = 3\text{ m}^{-1}$ and $b = 6\text{ s}^{-1}$.

$$
v = \frac{\text{coefficient of } t}{\text{coefficient of } x} = \frac{b}{a} = \frac{6}{3} = 2\text{ m/s}
$$

Because the sign between $3x$ and $6t$ is minus ($-$), the wave is travelling along the **positive $x$-direction**.

**Step 3: Find maximum displacement.**
$y$ is maximum when the denominator is minimum, which occurs when $3x - 6t = 0$:

$$
y_{\max} = \frac{2}{0 + 1} = 2\text{ m}
$$

---

### Example 2: Identifying Valid Wave Functions

Which of the following functions represent a wave?

- (a) $(x - vt)^2$
- (b) $\ln(x + vt)$
- (c) $e^{-(x - vt)^2}$
- (d) $\frac{1}{x + vt}$

**Idea / Strategy:** Every option is already written in the form $f(ax \pm bt)$ with $a = 1$ and $b = v$. Therefore, the deciding test is whether $y(x, t)$ remains **finite everywhere at all times** (for all $x \in (-\infty, +\infty)$ and all $t$).

**Step 1: Test option (a), $y = (x - vt)^2$.**
As $x \to \pm \infty$ (or $t \to \infty$), $(x - vt)^2 \to \infty$. Because it becomes infinitely large, it is **not** finite everywhere.

**Step 2: Test option (b), $y = \ln(x + vt)$.**
First, the logarithm is undefined whenever $x + vt \le 0$. Second, as $x + vt \to 0^+$, $\ln(x + vt) \to -\infty$, and as $x + vt \to +\infty$, $\ln(x + vt) \to +\infty$. Thus it is **not** finite everywhere.

**Step 3: Test option (c), $y = e^{-(x - vt)^2}$.**
Since $(x - vt)^2 \ge 0$ for all real $x$ and $t$, the exponent $-(x - vt)^2 \le 0$. Therefore, $0 < e^{-(x - vt)^2} \le 1$ everywhere and at all times. It is **always finite**, so it **represents a valid wave**.

**Step 4: Test option (d), $y = \frac{1}{x + vt}$.**
Whenever $x = -vt$, the denominator becomes zero and $y \to \infty$. Thus it is **not** finite everywhere.

**Conclusion:** Although all four functions are written in the form $f(ax \pm bt)$, **only (c)** $e^{-(x - vt)^2}$ is finite everywhere at all times. Hence only **(c)** represents a wave.

---

### Example 3: Symmetric Moving Pulse (JEE 1999)

The equation $y(x, t) = \frac{0.8}{(4x + 5t)^2 + 5}$ represents a moving pulse, where $x$ and $y$ are in metres and $t$ is in seconds. Choose the correct alternative(s):

- (a) pulse is moving in positive $x$-direction
- (b) in $2\text{ s}$ it will travel a distance of $2.5\text{ m}$
- (c) its maximum displacement is $0.16\text{ m}$
- (d) it is a symmetric pulse

**Idea / Strategy:** Evaluate the pulse shape at $t = 0$ to find $y_{\max}$ and test symmetry about the peak. Then locate the same peak at $t = 1\text{ s}$ (and verify with $v = b/a$) to find the speed, direction, and distance travelled in $2\text{ s}$.

**Step 1: Find the pulse shape and maximum displacement at $t = 0$.**
Substitute $t = 0$ into the wave equation:

$$
y(x, 0) = \frac{0.8}{16x^2 + 5}
$$

Since $16x^2 \ge 0$, the denominator is smallest at $x = 0$:

$$
y(0, 0) = \frac{0.8}{5} = 0.16\text{ m}
$$

Thus, the maximum displacement is $y_{\max} = 0.16\text{ m}$. Option **(c)** is **correct**.

**Step 2: Check whether the pulse is symmetric.**
Symmetry is checked about the position of $y_{\max}$ (which is $x = 0$ at $t = 0$). Replacing $x$ by $-x$ at $t = 0$:

$$
y(-x, 0) = \frac{0.8}{16(-x)^2 + 5} = \frac{0.8}{16x^2 + 5} = y(x, 0)
$$

Since $y(x, 0) = y(-x, 0)$, the pulse has the exact same height on both sides of its peak. Therefore, it is a symmetric pulse, and option **(d)** is **correct**.

**Step 3: Compare the pulse shape at $t = 0$ and $t = 1\text{ s}$ to find speed and direction.**
At $t = 1\text{ s}$, the equation becomes:

$$
y(x, 1) = \frac{0.8}{(4x + 5)^2 + 5}
$$

The peak ($y_{\max} = 0.16\text{ m}$) now occurs where $4x + 5 = 0$, which is at $x = -1.25\text{ m}$. Notice how the entire symmetric bell-shaped pulse shifts left by $1.25\text{ m}$ in $1\text{ s}$ without changing shape:

| Position relative to peak | $x$ at $t = 0\text{ s}$ | $y(x, 0)$ (m) | $x$ at $t = 1\text{ s}$ | $y(x, 1)$ (m) |
| :--- | :---: | :---: | :---: | :---: |
| $-1.0\text{ m}$ from peak | $-1.00\text{ m}$ | $0.038$ | $-2.25\text{ m}$ | $0.038$ |
| $-0.5\text{ m}$ from peak | $-0.50\text{ m}$ | $0.089$ | $-1.75\text{ m}$ | $0.089$ |
| Peak ($y_{\max}$) | $0.00\text{ m}$ | $0.160$ | $-1.25\text{ m}$ | $0.160$ |
| $+0.5\text{ m}$ from peak | $+0.50\text{ m}$ | $0.089$ | $-0.75\text{ m}$ | $0.089$ |
| $+1.0\text{ m}$ from peak | $+1.00\text{ m}$ | $0.038$ | $-0.25\text{ m}$ | $0.038$ |

Because the peak moved from $x = 0$ to $x = -1.25\text{ m}$ in $1\text{ s}$, the pulse is moving in the **negative $x$-direction** (so option (a) is **incorrect**) with a speed of $v = 1.25\text{ m/s}$.

**Alternate method:** Comparing $y(x, t) = \frac{0.8}{(4x + 5t)^2 + 5}$ with $y = f(ax + bt)$, we have $a = 4$ and $b = 5$. The plus sign indicates the negative $x$-direction, and the speed is:

$$
v = \frac{b}{a} = \frac{5}{4} = 1.25\text{ m/s}
$$

**Step 4: Find distance travelled in $2\text{ s}$.**

$$
\text{Distance} = v \times t = 1.25\text{ m/s} \times 2\text{ s} = 2.5\text{ m}
$$

Option **(b)** is **correct**.

**Final Answer:** **(b), (c), and (d)** are correct.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| 1D differential wave equation | $\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}$ | Relates time acceleration to spatial curvature of $y(x, t)$; $v$ in $\text{m/s}$ |
| General wave function | $y(x, t) = f(ax \pm bt)$ | General solution; must be finite for all $x$ and $t$ |
| Wave speed | $v = \frac{b}{a} = \frac{\text{coefficient of } t}{\text{coefficient of } x}$ | Speed of pulse/wave propagation ($\text{m/s}$) |
| Direction of propagation | $f(ax + bt) \to -x$; $f(ax - bt) \to +x$ | $+$ sign means negative $x$-direction; $-$ sign means positive $x$-direction |

---

## Common Mistakes and JEE Traps

1. **Reversing the sign convention:**
   - **Wrong:** Seeing $y = f(4x + 5t)$ and thinking the "$+$" sign means the positive $x$-direction.
   - **Right:** Set $4x + 5t = \text{constant} \implies x = -\frac{5}{4}t + \text{constant}$. As $t$ grows, $x$ becomes more negative, so "$+$" means the **negative $x$-direction** and "$-$" means the **positive $x$-direction**.

2. **Forgetting the finiteness condition:**
   - **Wrong:** Assuming any function of $(x - vt)$ or $(x + vt)$, like $(x - vt)^2$ or $\frac{1}{x + vt}$, is a valid wave.
   - **Right:** A real physical disturbance must stay **finite everywhere at all times**. Always check for division by zero, negative/zero logarithms, or unbounded growth as $x, t \to \pm \infty$.

3. **Inverting the ratio for wave speed:**
   - **Wrong:** Calculating $v = \frac{a}{b} = \frac{\text{coeff of } x}{\text{coeff of } t}$.
   - **Right:** Check units! Since $ax$ and $bt$ are added together, $a$ has units of $\text{m}^{-1}$ and $b$ has units of $\text{s}^{-1}$, so $v = \frac{b}{a} = \frac{\text{coeff of } t}{\text{coeff of } x}$ has units of $\text{m/s}$.

---

## Quick Check (Try It Yourself)

1. A wave is described by $y(x, t) = 5 e^{-(2x + 8t)^2}$, where $x$ and $y$ are in metres and $t$ is in seconds. Find the wave speed and direction of propagation.

<details>
<summary>Show Answer & Explanation</summary>

The function is of the form $f(ax + bt)$ with $a = 2\text{ m}^{-1}$ and $b = 8\text{ s}^{-1}$, and it is finite everywhere ($0 < y \le 5\text{ m}$).

$$v = \frac{b}{a} = \frac{8}{2} = 4\text{ m/s}$$

Because the sign between $2x$ and $8t$ is **$+$**, the wave travels in the **negative $x$-direction**.

</details>

2. Does the function $y(x, t) = \frac{1}{(2x - 3t)^2}$ represent a valid travelling wave? Explain why or why not.

<details>
<summary>Show Answer & Explanation</summary>

**No.** Although it is written in the form $f(ax - bt)$, it fails the finiteness requirement: whenever $2x - 3t = 0$ (i.e., at $x = 1.5t$), the denominator becomes zero and $y(x, t) \to \infty$. A valid wave must remain finite everywhere at all times.

</details>

3. A wave satisfies $\frac{\partial^2 y}{\partial t^2} = 16 \frac{\partial^2 y}{\partial x^2}$ (in SI units) and travels along the positive $x$-direction. What is its wave speed, and which sign appears between $x$ and $t$ in $f(ax \pm bt)$?

<details>
<summary>Show Answer & Explanation</summary>

Comparing with the 1D differential wave equation $\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}$:

$$
v^2 = 16 \implies v = 4\text{ m/s}
$$

Since the wave travels in the **positive $x$-direction**, the sign between $ax$ and $bt$ is **minus ($-$)**, giving $y(x, t) = f(ax - bt)$.

</details>

