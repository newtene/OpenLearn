## Introduction

Imagine placing a marble inside a smooth bowl, balancing it precariously on top of an inverted bowl, and resting it on a flat tabletop. In all three places, the marble can sit still if placed carefully, yet a tiny nudge produces three completely different outcomes: it rolls back to the bottom, tumbles away never to return, or simply stays wherever you put it. In mechanics, **potential energy curves** let us predict all of this behavior where an object can rest, which direction it will move if released, how fast it can go, and whether its balance is stable without solving complicated equations of motion from scratch.

Before diving in, make sure you are comfortable with **conservative forces** (forces whose work depends only on initial and final positions, such as gravity and spring forces), **potential energy ($U$)** as energy of position or configuration, **conservation of mechanical energy ($U + \text{KE} = \text{constant}$)** when only conservative forces act, and basic **first and second derivatives** from calculus.

---

## Conservative Force and Potential Energy Curves

When a particle moves along a single dimension (say along the $x$-axis or along a radial coordinate $r$) under a conservative force, the change in potential energy between two points is the negative of the work done by the conservative force:

$$
\Delta U = -\int_{x_A}^{x_B} F_x \, dx
$$

To see what the force is at a single point rather than over a whole interval, we take the differential form of this relation. Think of potential energy $U(x)$ as the height of a smooth hill: the steeper the hill slopes upward in the $+x$ direction, the stronger the force pushing the particle back in the $-x$ direction.

### Force as the Negative Slope of $U$

Mathematically, the conservative force $F$ at any position is the **negative of the slope** of the potential energy curve at that position:

$$
F_x = -\frac{dU}{dx} \quad \text{or in radial coordinates,} \quad F = -\frac{dU}{dr}
$$

This single minus sign tells us the direction of the force directly from a graph of $U$ versus $x$:

- **Negative slope ($\frac{dU}{dx} < 0$):** As $x$ increases, $U$ decreases (downhill to the right). Since $F_x = -\frac{dU}{dx}$, the force $F_x$ is **positive**, pushing the particle toward $+x$.
- **Positive slope ($\frac{dU}{dx} > 0$):** As $x$ increases, $U$ increases (uphill to the right). The force $F_x$ is **negative**, pushing the particle toward $-x$.
- **Zero slope ($\frac{dU}{dx} = 0$):** The curve is momentarily flat, so the force $F_x$ is **zero**.

Notice the physical pattern: conservative forces always push a particle toward **lower potential energy**.

---

## Equilibrium Condition and Classification

A particle acted upon only by a conservative force is in **equilibrium** wherever the net force on it vanishes. Using $F = -\frac{dU}{dx}$, the condition for equilibrium is:

$$
F = -\frac{dU}{dx} = 0 \implies \frac{dU}{dx} = 0
$$

This happens at any point where the potential energy curve has a local **minimum**, a local **maximum**, or lies in a region where $U$ is **constant**. Depending on how the force behaves when the particle is slightly nudged away from that equilibrium position, we classify equilibrium into three distinct types.

```mermaid
flowchart TD
    A["Equilibrium: F = -dU/dx = 0"] --> B{"Nudge particle slightly"}
    B -->|"Force pulls it back"| C["Stable Equilibrium: U minimum, d²U/dx² > 0"]
    B -->|"Force pushes it away"| D["Unstable Equilibrium: U maximum, d²U/dx² < 0"]
    B -->|"Force stays zero"| E["Neutral Equilibrium: U constant, d²U/dx² = 0"]
```

## Types of Equilibrium

![Diagram showing stable, neutral, and unstable equilibrium for a ball on curved and flat surfaces](assets/types-of-equilibrium.webp)
*Figure: Mechanical analogy for the three types of equilibrium: (a) stable equilibrium in a valley, (b) neutral equilibrium on a flat surface, and (c) unstable equilibrium on a peak.*

### Stable Equilibrium

When a particle is slightly displaced from its equilibrium position and the conservative force tends to bring it **back toward equilibrium**, the equilibrium is **stable**.

On a potential energy curve, stable equilibrium occurs at a **local minimum** ($U = U_{\min}$). This dip in the curve is called a **potential well**. If a particle resting at the bottom of a potential well is disturbed slightly, it experiences a restoring force toward the minimum and **oscillates** about the equilibrium position.

Why does $\frac{d^2U}{dx^2} > 0$ hold here? Just to the left of the minimum, the slope $\frac{dU}{dx}$ is negative, so $F$ is positive (pushing right). Just to the right of the minimum, $\frac{dU}{dx}$ is positive, so $F$ is negative (pushing left). Thus, as $x$ increases across the equilibrium point, $F$ goes from positive to zero to negative, meaning $\frac{dF}{dx} < 0$. Since $F = -\frac{dU}{dx}$, we have:

$$
\frac{d^2U}{dx^2} = -\frac{dF}{dx} > 0
$$

### Unstable Equilibrium

When a particle is slightly displaced from its equilibrium position and the force tends to push it **away from equilibrium**, the equilibrium is **unstable**.

On a potential energy curve, unstable equilibrium occurs at a **local maximum** ($U = U_{\max}$), like a ball balanced on top of a hill. Just to the left of the maximum, $\frac{dU}{dx} > 0$ so $F < 0$ (pushes further left); just to the right, $\frac{dU}{dx} < 0$ so $F > 0$ (pushes further right). Thus $F$ increases from negative to positive across the point ($\frac{dF}{dx} > 0$), giving:

$$
\frac{d^2U}{dx^2} = -\frac{dF}{dx} < 0
$$

### Neutral Equilibrium

When a particle is slightly displaced from its equilibrium position and **no force acts on it**, the equilibrium is **neutral**.

Neutral equilibrium is associated with a **region of space** where the potential energy function is **constant** ($U = \text{constant}$). Because $U$ does not change with position, both its slope and its curvature are zero everywhere in that region:

$$
F = -\frac{dU}{dx} = 0, \qquad \frac{dF}{dx} = 0, \qquad \frac{d^2U}{dx^2} = 0
$$

### Summary of Equilibrium Conditions

| Property | Stable Equilibrium | Unstable Equilibrium | Neutral Equilibrium |
| --- | --- | --- | --- |
| Nature of $U(x)$ | Local minimum ($U_{\min}$) | Local maximum ($U_{\max}$) | Constant ($U = \text{constant}$) |
| Force $F = -\frac{dU}{dx}$ | $0$ | $0$ | $0$ |
| Slope of $F$-$x$ curve ($\frac{dF}{dx}$) | Negative ($< 0$) | Positive ($> 0$) | Zero ($0$) |
| Curvature $\frac{d^2U}{dx^2} = -\frac{dF}{dx}$ | Positive ($> 0$) | Negative ($< 0$) | Zero ($0$) |
| Response to small displacement | Returns and oscillates | Moves away from equilibrium | Stays at new position |

---

## Comparative $U$-$r$ and $F$-$r$ Graphs

To see how a potential energy curve $U(r)$ and its corresponding force curve $F(r)$ line up point by point, consider a one-dimensional potential energy function $U(r)$ with three key locations: $r = r_1$, $r = r_2$, and the region $r \ge r_3$.

![Potential energy curve showing two local minima as stable equilibrium points and a local maximum between them as an unstable equilibrium point](assets/potential-energy-minima-maxima.webp)
*Figure: A potential energy curve illustrating local minima (stable equilibrium, potential wells) separated by a local maximum (unstable equilibrium).*

At each of these positions, the slope of $U(r)$ is zero, so $F(r) = -\frac{dU}{dr}$ touches or crosses the $r$-axis ($F = 0$):

1. **At $r = r_1$ (Stable Equilibrium):** The $U$-$r$ curve has a **minimum** (a potential well). On the $F$-$r$ graph directly below it, the force curve crosses $F = 0$ with a **negative slope** ($\frac{dF}{dr} < 0$). For $r < r_1$, $U$ slopes downward so $F > 0$ (pushing toward $r_1$); for $r > r_1$, $U$ slopes upward so $F < 0$ (pulling back toward $r_1$).
2. **At $r = r_2$ (Unstable Equilibrium):** The $U$-$r$ curve reaches a **maximum**. Directly below it on the $F$-$r$ graph, the force curve crosses $F = 0$ with a **positive slope** ($\frac{dF}{dr} > 0$). For $r < r_2$, $F < 0$ (pushing away to the left); for $r > r_2$, $F > 0$ (pushing away to the right).
3. **For $r \ge r_3$ (Neutral Equilibrium):** The $U$-$r$ curve becomes **flat** ($U = \text{constant}$). Consequently, on the $F$-$r$ graph, $F(r) = 0$ everywhere for $r \ge r_3$, and $\frac{dF}{dr} = 0$.

---

## Worked Examples

### Example 1: Finding Equilibrium Points and Stability from a Polynomial $U(x)$

A particle moves along the $x$-axis under a conservative force with potential energy:

$$
U(x) = \frac{x^3}{3} - \frac{5x^2}{2} + 6x + 8
$$

Find the equilibrium positions and determine the nature of equilibrium at each position.

**Idea / Strategy:** Equilibrium occurs where $F = -\frac{dU}{dx} = 0$. Once we find the roots of $\frac{dU}{dx} = 0$, we evaluate the second derivative $\frac{d^2U}{dx^2}$ at each root to test whether it is a minimum (stable) or maximum (unstable).

**Step 1: Compute $\frac{dU}{dx}$ and set it to zero.**

$$
\frac{dU}{dx} = x^2 - 5x + 6 = 0
$$

Factoring the quadratic:

$$
(x - 2)(x - 3) = 0 \implies x = 2 \quad \text{or} \quad x = 3
$$

So the equilibrium positions are $x = 2$ and $x = 3$.

**Step 2: Compute the second derivative $\frac{d^2U}{dx^2}$.**

$$
\frac{d^2U}{dx^2} = \frac{d}{dx}(x^2 - 5x + 6) = 2x - 5
$$

**Step 3: Evaluate $\frac{d^2U}{dx^2}$ at each equilibrium position.**

- **At $x = 2$:**

$$
\left.\frac{d^2U}{dx^2}\right|_{x=2} = 2(2) - 5 = -1 < 0
$$

Since the second derivative is negative, $U$ is a local maximum, so $x = 2$ is a point of **unstable equilibrium**.

- **At $x = 3$:**

$$
\left.\frac{d^2U}{dx^2}\right|_{x=3} = 2(3) - 5 = +1 > 0
$$

Since the second derivative is positive, $U$ is a local minimum, so $x = 3$ is a point of **stable equilibrium**.

---

### Example 2: Graphical $U$-$x$ Analysis and Maximum Kinetic Energy

Consider a potential energy curve $U(x)$ (in joules) for a particle moving along the $x$-axis where:
- Around $x = 0$, the curve is sloping upward ($\frac{dU}{dx} > 0$).
- At $x = 2$, $U(x)$ reaches a local maximum of $U = +15\text{ J}$.
- At $x = 6$, $U(x)$ reaches a local minimum of $U = -10\text{ J}$ (and remains above $-10\text{ J}$ up to $x = 8$).

Answer the following:
1. If the particle is released from rest at $x = 0$, in which direction will it move?
2. If the particle is released from rest just to the right of $x = 2$ (at $x = 2^+$), find its maximum kinetic energy between $x = 2$ and $x = 8$.

**Idea / Strategy:** For part (1), use $F = -\frac{dU}{dx}$ to determine the sign of the force at $x = 0$. For part (2), since only a conservative force acts, total mechanical energy $U + \text{KE}$ is constant, so $\text{KE}$ is maximized where $U$ is minimized.

**Part 1: Direction of motion when released at $x = 0$.**

At $x = 0$, the $U$-$x$ curve slopes upward, meaning $\frac{dU}{dx}$ is positive ($+\text{ve}$). Using the force-slope relation:

$$
\frac{dU}{dx} = -F \implies +\text{ve} = -F \implies F = -\text{ve}
$$

Because the force is negative, a particle released from rest at $x = 0$ will accelerate and move along the **negative $x$-axis**.

**Part 2: Maximum kinetic energy when released at $x = 2^+$.**

At $x = 2^+$, the particle is released from rest ($\text{KE} = 0$) with potential energy $U = +15\text{ J}$. By conservation of mechanical energy:

$$
U + \text{KE} = \text{constant}
$$

$$
15 + 0 = U(x) + \text{KE}(x)
$$

Between $x = 2$ and $x = 8$, the potential energy reaches its minimum value of $U = -10\text{ J}$ at $x = 6$. Therefore, the maximum kinetic energy occurs at $x = 6$:

$$
15 + 0 = -10 + \text{KE}_{x=6}
$$

$$
\text{KE}_{\max} = \text{KE}_{x=6} = 15 + 10 = 25\text{ J}
$$

---

### Example 3: Lennard-Jones Potential and Molecular Equilibrium

The force between the two atoms of a diatomic molecule originates from interactions between their electrons and nuclei. This conservative interaction is well approximated by the **Lennard-Jones potential**:

![Graph of the 12-6 Lennard-Jones potential energy versus interatomic separation](assets/lennard-jones-potential.webp)
*Figure: The 12-6 Lennard-Jones potential curve showing short-range repulsion, long-range attraction, and the potential energy minimum at equilibrium separation.*

$$
U(r) = U_0 \left[\left(\frac{a}{r}\right)^{12} - \left(\frac{a}{r}\right)^6\right]
$$

where $r$ is the separation between the two atoms, and $U_0$ and $a$ are positive constants. Derive the expression for the associated force $F(r)$ and find the equilibrium separation $r_0$ between the atoms.

**Idea / Strategy:** Rewrite $U(r)$ using negative powers of $r$, differentiate with respect to $r$ to find $F = -\frac{dU}{dr}$, and then set $F = 0$ to solve for the equilibrium separation $r_0$.

**Step 1: Rewrite $U(r)$ and differentiate with respect to $r$.**

$$
U(r) = U_0 \left(a^{12} r^{-12} - a^6 r^{-6}\right)
$$

Differentiating term by term:

$$
\frac{dU}{dr} = U_0 \left(-12 a^{12} r^{-13} + 6 a^6 r^{-7}\right)
$$

Factor out $\frac{6U_0}{a}$:

$$
\frac{dU}{dr} = \frac{6U_0}{a} \left[-2\left(\frac{a}{r}\right)^{13} + \left(\frac{a}{r}\right)^7\right]
$$

**Step 2: Find the associated force $F = -\frac{dU}{dr}$.**

$$
F(r) = -\frac{dU}{dr} = \frac{6U_0}{a} \left[2\left(\frac{a}{r}\right)^{13} - \left(\frac{a}{r}\right)^7\right]
$$

**Step 3: Find the equilibrium separation $r_0$.**

At equilibrium, the force must be zero ($F = 0$):

$$
\frac{6U_0}{a} \left[2\left(\frac{a}{r_0}\right)^{13} - \left(\frac{a}{r_0}\right)^7\right] = 0
$$

Since $U_0 > 0$, $a > 0$, and $r_0 > 0$, we can divide by $\frac{6U_0}{a}\left(\frac{a}{r_0}\right)^7$:

$$
2\left(\frac{a}{r_0}\right)^6 - 1 = 0 \implies \left(\frac{r_0}{a}\right)^6 = 2
$$

Taking the sixth root of both sides gives the equilibrium separation:

$$
r_0 = 2^{1/6} a
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| Conservative force (1D) | $F_x = -\frac{dU}{dx}$ | Negative slope of $U$-$x$ curve ($\text{N}$) |
| Conservative force (radial) | $F = -\frac{dU}{dr}$ | Negative slope of $U$-$r$ curve ($\text{N}$) |
| Equilibrium condition | $F = -\frac{dU}{dx} = 0$ | Net conservative force is zero |
| Stable equilibrium | $\frac{dU}{dx} = 0, \quad \frac{d^2U}{dx^2} > 0, \quad \frac{dF}{dx} < 0$ | $U$ is a local minimum; potential well |
| Unstable equilibrium | $\frac{dU}{dx} = 0, \quad \frac{d^2U}{dx^2} < 0, \quad \frac{dF}{dx} > 0$ | $U$ is a local maximum |
| Neutral equilibrium | $\frac{dU}{dx} = 0, \quad \frac{d^2U}{dx^2} = 0, \quad \frac{dF}{dx} = 0$ | $U$ is constant over a region |
| Mechanical energy conservation | $U + \text{KE} = \text{constant}$ | Valid when only conservative forces do work ($\text{J}$) |
| Lennard-Jones force | $F = \frac{6U_0}{a}\left[2\left(\frac{a}{r}\right)^{13} - \left(\frac{a}{r}\right)^7\right]$ | Interatomic force; $F = 0$ at $r_0 = 2^{1/6}a$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the minus sign in $F = -\frac{dU}{dx}$**
   - **Wrong:** Thinking a positive slope ($\frac{dU}{dx} > 0$) means a positive force pushing toward $+x$.
   - **Right:** Force is the *negative* slope. A positive slope means $F < 0$, so the particle is pushed toward $-x$ (downhill).

2. **Confusing the second-derivative test for $U$ with that for $F$**
   - **Wrong:** Concluding that $\frac{dF}{dx} > 0$ means stable equilibrium because "positive second derivative means stable."
   - **Right:** $\frac{d^2U}{dx^2} > 0$ means stable equilibrium, which corresponds to $\frac{dF}{dx} = -\frac{d^2U}{dx^2} < 0$ (a *negative* slope on the $F$-$x$ graph).

3. **Assuming $U = 0$ is required for equilibrium**
   - **Wrong:** Checking where $U(x) = 0$ to find equilibrium positions.
   - **Right:** Potential energy depends on the chosen reference level and can be positive, negative, or zero at equilibrium. Equilibrium depends only on where the *slope* $\frac{dU}{dx}$ is zero.

---

## Quick Check (Try It Yourself)

1. A particle moves along the $x$-axis with potential energy $U(x) = x^2 - 4x + 10$ (in SI units). Find its equilibrium position and state whether the equilibrium is stable or unstable.

<details>
<summary>Show Answer & Explanation</summary>

Set the first derivative to zero:

$$\frac{dU}{dx} = 2x - 4 = 0 \implies x = 2$$

Check the second derivative:

$$\frac{d^2U}{dx^2} = 2 > 0$$

Because $\frac{d^2U}{dx^2} > 0$, $x = 2$ is a point of **stable equilibrium**.

</details>

2. On an $F$-$x$ graph, the force curve crosses the $x$-axis at $x = x_0$ with a positive slope ($\frac{dF}{dx} > 0$). What type of equilibrium exists at $x = x_0$?

<details>
<summary>Show Answer & Explanation</summary>

At $x = x_0$, $F = 0$, so the particle is in equilibrium. Since $F = -\frac{dU}{dx}$, we have:

$$\frac{d^2U}{dx^2} = -\frac{dF}{dx} < 0$$

Because $\frac{d^2U}{dx^2} < 0$, $U(x)$ has a local maximum at $x = x_0$, so it is a point of **unstable equilibrium**.

</details>

3. A particle has total mechanical energy $E = 20\text{ J}$ and moves in a conservative field where $U(x) = 15 + (x - 4)^2\text{ J}$. What is the maximum kinetic energy of the particle, and where does it occur?

<details>
<summary>Show Answer & Explanation</summary>

Since $E = U + \text{KE} = 20\text{ J}$ is constant, kinetic energy is maximum where potential energy $U$ is minimum.

For $U(x) = 15 + (x - 4)^2$, the minimum value occurs when $(x - 4)^2 = 0$, i.e., at $x = 4$, giving $U_{\min} = 15\text{ J}$.

Therefore:

$$\text{KE}_{\max} = E - U_{\min} = 20 - 15 = 5\text{ J}$$

The maximum kinetic energy is $5\text{ J}$ at $x = 4$.

</details>

