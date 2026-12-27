## Introduction

Imagine you are standing inside a train car that is gently swaying back and forth, and at the same time, you are bouncing a ball on a spring inside the car. To an observer standing on the ground outside, your ball's motion is the sum of two oscillations happening at once: the oscillation of the train car and the oscillation of the ball inside it. This combined motion is everywhere in physics and engineering from sound waves interfering in a concert hall to alternating currents combining in electrical circuits, and even laser beams tracing patterns on a screen.

In this lesson, you will learn how two or more Simple Harmonic Motions (SHMs) combine both when they act along the **same line** (collinear superposition) and when they act along **perpendicular directions** (producing **Lissajous figures**).

**Prerequisites:** Before starting, you should be comfortable with the standard equation of SHM $x = A\sin(\omega t + \phi)$, the meaning of amplitude $A$, angular frequency $\omega$, phase $\phi$, and basic trigonometry ($\sin$, $\cos$, and vector addition).

---

## The Principle of Superposition

When a particle is simultaneously subjected to two or more independent oscillatory motions, its net displacement at any instant is simply the vector sum of the individual displacements.

Consider a block attached to a spring of spring constant $k$ inside a cart, while the cart itself is attached to another spring of constant $k$ fixed to a wall. Suppose at some instant, the block is displaced $4\text{ cm}$ to the right relative to the cart, and the cart is displaced $5\text{ cm}$ to the right relative to the ground. To a person standing on the ground, the total displacement of the block is:

$$
S_{\text{block/ground}} = S_{\text{block/cart}} + S_{\text{cart}} = 4\text{ cm} + 5\text{ cm} = 9\text{ cm}
$$

More generally, if the displacement of the block relative to the cart is $x_1 = A_1\sin(\omega_1 t + \phi_1)$ and the displacement of the cart relative to the ground is $x_2 = A_2\sin(\omega_2 t + \phi_2)$, then the resultant displacement of the block relative to the ground is:

$$
x_{\text{res}} = x_1 + x_2
$$

In terms of restoring forces, if two linear restoring forces $F_1 = -kx_1$ and $F_2 = -kx_2$ act on the particle along the same line, the net restoring force is:

$$
F_{\text{res}} = F_1 + F_2 = -k(x_1 + x_2) = -k x_{\text{res}}
$$

---

## Collinear Superposition of SHMs

When two SHMs act along the same straight line, the nature of the combined motion depends critically on whether their angular frequencies are equal or different.

```mermaid
flowchart TD
    A["Two Collinear SHMs: x1 and x2"] --> B{"Are frequencies equal? (omega1 = omega2)"}
    B -- "No (omega1 != omega2)" --> C["Periodic & Oscillatory, NOT SHM"]
    B -- "Yes (omega1 = omega2 = omega)" --> D["Resultant is SHM with same omega"]
    D --> E["Use Analytical Formula or Phasor Addition"]
```

### Different Frequencies ($\omega_1 \neq \omega_2$)

To check whether the resultant motion is SHM, we examine the resultant acceleration $a = \frac{d^2 x_{\text{res}}}{dt^2}$. Since $x_{\text{res}} = x_1 + x_2$, differentiating twice gives:

$$
a = a_1 + a_2 = -\omega_1^2 A_1 \sin(\omega_1 t + \phi_1) - \omega_2^2 A_2 \sin(\omega_2 t + \phi_2)
$$

$$
a = -\omega_1^2 x_1 - \omega_2^2 x_2
$$

Because $\omega_1 \neq \omega_2$, we cannot factor out a single $-\omega^2$ to write $a = -\omega^2 x_{\text{res}}$. Therefore, the overall motion is **periodic and oscillatory, but it is NOT Simple Harmonic Motion**.

### Same Frequency ($\omega_1 = \omega_2 = \omega$)

When both SHMs share the same angular frequency $\omega$, the acceleration becomes:

$$
a = -\omega^2 x_1 - \omega^2 x_2 = -\omega^2(x_1 + x_2) = -\omega^2 x_{\text{res}}
$$

This satisfies the defining condition of SHM! Thus, **the superposition of two or more collinear SHMs of the same frequency is always an SHM** with the same angular frequency $\omega$.

Let the two SHMs be:

$$
x_1 = A_1\sin(\omega t + \phi_1)
$$

$$
x_2 = A_2\sin(\omega t + \phi_2)
$$

Let $\theta = \phi_2 - \phi_1$ be the constant phase difference between them. We can write $\phi_2 = \phi_1 + \theta$ and expand $x = x_1 + x_2$:

$$
x = A_1\sin(\omega t + \phi_1) + A_2\sin(\omega t + \phi_1 + \theta)
$$

$$
x = A_1\sin(\omega t + \phi_1) + A_2\left[\sin(\omega t + \phi_1)\cos\theta + \cos(\omega t + \phi_1)\sin\theta\right]
$$

Grouping the $\sin(\omega t + \phi_1)$ and $\cos(\omega t + \phi_1)$ terms:

$$
x = (A_1 + A_2\cos\theta)\sin(\omega t + \phi_1) + (A_2\sin\theta)\cos(\omega t + \phi_1)
$$

Now set $A_1 + A_2\cos\theta = A_{\text{net}}\cos\alpha$ and $A_2\sin\theta = A_{\text{net}}\sin\alpha$. Substituting these in gives:

$$
x = A_{\text{net}}\sin(\omega t + \phi_1 + \alpha)
$$

Squaring and adding the two definitions gives the **resultant amplitude**:

$$
A_{\text{net}} = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \cos\theta}
$$

Dividing the two definitions gives the **phase shift** $\alpha$ relative to the first SHM:

$$
\tan\alpha = \frac{A_2\sin\theta}{A_1 + A_2\cos\theta}
$$

Notice how this matches the familiar parallelogram law of vector addition! Two important special cases follow immediately:

1. **In phase ($\theta = 0$):** $\cos 0 = 1$, so $A_{\text{net}} = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2} = A_1 + A_2$. The two motions reinforce each other maximally.
2. **Out of phase ($\theta = \pi$):** $\cos\pi = -1$, so $A_{\text{net}} = \sqrt{A_1^2 + A_2^2 - 2A_1 A_2} = |A_1 - A_2|$. The two motions oppose each other maximally.

### Graphical Phasor Addition

When adding **two or more** collinear SHMs of the same frequency, expanding sines and cosines becomes tedious. Instead, we use **phasors** rotating vectors whose lengths equal the amplitudes $A_i$ and whose angles represent the phases $(\omega t + \phi_i)$.

![Vectorial phasor summation of two sinusoidal waves into a resultant wave](assets/phasor-summation.webp)
*Figure: Phasor addition: two rotating vectors representing SHMs of the same frequency add head-to-tail to give the resultant amplitude and phase.*

Because all phasors rotate at the same angular speed $\omega$, the relative angles $\phi_i - \phi_1$ between them stay frozen in time! You can therefore draw the amplitudes $A_1, A_2, A_3, \dots$ as ordinary vectors at their respective initial phase angles $\phi_1, \phi_2, \phi_3, \dots$, add them head-to-tail (or resolve them into horizontal and vertical components), and read off the resultant amplitude $A_{\text{net}}$ and phase directly.

---

## Perpendicular Superposition and Lissajous Figures

What happens if a particle is free to move in two dimensions for example, a mass $M$ attached simultaneously to a horizontal spring and a vertical spring? Its $x$ and $y$ coordinates each execute SHM:

![Lissajous figures for equal-frequency perpendicular oscillations across different phase shifts](assets/lissajous-phase-svg.webp)
*Figure: Lissajous figures for equal frequencies showing how the trajectory changes from a straight line to an ellipse and a circle as the phase difference varies.*

$$
x = A\sin(\omega_1 t)
$$

$$
y = B\sin(\omega_2 t + \theta)
$$

where $\theta = \phi_2 - \phi_1$ is the phase difference between the $y$-oscillation and the $x$-oscillation. As time $t$ passes, the particle traces a two-dimensional curve in the $x\text{-}y$ plane called a **Lissajous figure**. The shape of this curve depends on the frequency ratio $\omega_1 : \omega_2$, the amplitudes $A$ and $B$, and the phase difference $\theta$.

### Case 1: Same Frequency ($\omega_1 = \omega_2 = \omega$), $\theta = 0$ or $\theta = \pi$

When $\theta = 0$, $x = A\sin(\omega t)$ and $y = B\sin(\omega t)$. Dividing the two equations eliminates $t$:

$$
y = \frac{B}{A}x
$$

When $\theta = \pi$, $y = B\sin(\omega t + \pi) = -B\sin(\omega t)$, which gives:

$$
y = -\frac{B}{A}x
$$

In both cases ($\theta = 0$ or $\pi$), the path is a **straight line** passing through the origin with slope $\pm\frac{B}{A}$. The resultant displacement along this line is:

$$
r = \sqrt{x^2 + y^2} = \sqrt{A^2 + B^2}\,\sin(\omega t)
$$

So the particle executes **SHM along the straight line** with resultant amplitude $\sqrt{A^2 + B^2}$.

### Case 2: Same Frequency ($\omega_1 = \omega_2 = \omega$), $\theta = \frac{\pi}{2}$

Here $x = A\sin(\omega t)$ and $y = B\sin\left(\omega t + \frac{\pi}{2}\right) = B\cos(\omega t)$. Dividing by $A$ and $B$ respectively, then squaring and adding using $\sin^2(\omega t) + \cos^2(\omega t) = 1$, we get:

$$
\frac{x^2}{A^2} + \frac{y^2}{B^2} = 1
$$

This is the equation of an **ellipse** whose axes lie along the $x$- and $y$-axes. In the special case where the amplitudes are equal ($A = B$), the equation simplifies to $x^2 + y^2 = A^2$, which is a **circle** of radius $A$.

### Case 3: Same Frequency ($\omega_1 = \omega_2 = \omega$), General $\theta \neq 0, \frac{\pi}{2}, \pi$

For any other phase difference $\theta$ (such as $\pi/4$ or $3\pi/4$), eliminating $t$ produces a **tilted (oblique) ellipse** inscribed inside the rectangle $-A \le x \le A$ and $-B \le y \le B$. As $\theta$ varies from $0$ to $2\pi$, the figure morphs smoothly from a straight line ($\theta = 0$), to a tilted ellipse, to an upright ellipse/circle ($\theta = \pi/2$), to a negatively sloped tilted ellipse, to a negatively sloped straight line ($\theta = \pi$), and back again.

### Unequal Frequencies ($\omega_y = 2\omega_x$)

When the two perpendicular SHMs have different frequencies in a simple integer ratio, the particle traces closed multi-loop patterns. Specifically, when $\omega_y = 2\omega_x$ (for example, $x = A\sin(\omega t + \delta)$ and $y = B\sin(2\omega t)$ with $\delta = \pi/2$), the vertical oscillation completes two full cycles for every one horizontal cycle, tracing a **figure-eight curve**.

![Figure-eight Lissajous curve for a 1:2 frequency ratio](assets/lissajous-1by2-svg.webp)
*Figure: Figure-eight Lissajous curve produced when the vertical frequency is twice the horizontal frequency.*

| Condition ($\omega_1 = \omega_2$) | Phase Difference $\theta$ | Path / Lissajous Figure | Notes |
| :--- | :--- | :--- | :--- |
| Case 1 | $0$ or $\pi$ | Straight line $y = \pm\frac{B}{A}x$ | Particle executes SHM with amplitude $\sqrt{A^2 + B^2}$ |
| Case 2 | $\frac{\pi}{2}$ (or $\frac{3\pi}{2}$) | Upright ellipse $\frac{x^2}{A^2} + \frac{y^2}{B^2} = 1$ | Becomes a circle $x^2 + y^2 = A^2$ when $A = B$ |
| Case 3 | $\theta \neq 0, \frac{\pi}{2}, \pi$ | Tilted (oblique) ellipse | Inscribed in $[-A, A] \times [-B, B]$ |
| Unequal frequencies ($\omega_y = 2\omega_x$) | Depends on $\delta$ | Figure-eight curve | Two vertical cycles per one horizontal cycle |

---

## Worked Examples

### Example 1: Superposition of Three Collinear SHMs

Find the resultant equation of motion for:

$$
x = 3\sin(\omega t) + 4\sin\left(\omega t + \frac{\pi}{2}\right) + 3\sin(\omega t + \pi)
$$

**Idea / Strategy:** All three SHMs have the same angular frequency $\omega$, so we can represent each term as a phasor (vector) and add them graphically.

**Step 1:** Identify the amplitude and phase of each phasor relative to $\omega t$:
- Phasor 1: amplitude $3$ at angle $0$ (along $+x$ axis).
- Phasor 2: amplitude $4$ at angle $+\frac{\pi}{2}$ (along $+y$ axis).
- Phasor 3: amplitude $3$ at angle $+\pi$ (along $-x$ axis).

**Step 2:** Add the horizontal ($0$ and $\pi$) components:
Phasor 1 ($3$ at $0$) and Phasor 3 ($3$ at $\pi$) point in exactly opposite directions and have equal magnitudes, so they cancel completely: $3 - 3 = 0$.

**Step 3:** Write the resultant:
Only Phasor 2 remains, with amplitude $A_{\text{res}} = 4$ at angle $\frac{\pi}{2}$. Therefore, the resultant SHM is:

$$
x = 4\sin\left(\omega t + \frac{\pi}{2}\right)
$$

---

### Example 2: Combining Sine and Cosine (Algebraic and Phasor Methods)

Determine whether $x = A\left(\sin(\omega t) - \sqrt{3}\cos(\omega t)\right)$ represents SHM. If yes, find its amplitude and initial phase $\phi$.

**Idea / Strategy:** We can solve this in two ways: (1) algebraically by factoring out $\sqrt{1^2 + (\sqrt{3})^2} = 2$ to match a standard trig identity, or (2) using phasors by rewriting $-\cos(\omega t)$ as $\sin\left(\omega t + \frac{3\pi}{2}\right)$.

#### Method 1: Algebraic Method

**Step 1:** Multiply and divide the expression by $2$:

$$
x = 2A\left(\frac{1}{2}\sin(\omega t) - \frac{\sqrt{3}}{2}\cos(\omega t)\right)
$$

**Step 2:** Recognize that $\cos\left(\frac{\pi}{3}\right) = \frac{1}{2}$ and $\sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$:

$$
x = 2A\left(\sin(\omega t)\cos\frac{\pi}{3} - \cos(\omega t)\sin\frac{\pi}{3}\right)
$$

**Step 3:** Apply $\sin(P - Q) = \sin P\cos Q - \cos P\sin Q$:

$$
x = 2A\sin\left(\omega t - \frac{\pi}{3}\right)
$$

(Equivalently, using $\sin(30^\circ) = \frac{1}{2}$ and $\cos(30^\circ) = \frac{\sqrt{3}}{2}$, this can also be written as $x = -2A\cos(\omega t + 30^\circ)$.)

#### Method 2: Phasor Method

**Step 1:** Rewrite both terms as positive sine functions:
- $x_1 = A\sin(\omega t)$ has amplitude $A$ at angle $0$.
- $x_2 = -\sqrt{3}A\cos(\omega t) = \sqrt{3}A\sin\left(\omega t + \frac{3\pi}{2}\right)$ has amplitude $\sqrt{3}A$ at angle $\frac{3\pi}{2}$ (or $-\frac{\pi}{2}$).

**Step 2:** Since the two phasors are perpendicular ($\theta = \frac{\pi}{2}$), find the resultant amplitude using the Pythagorean theorem:

$$
A_{\text{net}} = \sqrt{A^2 + (\sqrt{3}A)^2} = \sqrt{A^2 + 3A^2} = 2A
$$

**Step 3:** Find the phase angle $\phi$ below the reference axis:

$$
\tan\alpha = \frac{\sqrt{3}A}{A} = \sqrt{3} \implies \alpha = \frac{\pi}{3}
$$

Since $x_2$ points along $-\frac{\pi}{2}$, the resultant lies in the fourth quadrant at angle $-\frac{\pi}{3}$:

$$
x_{\text{res}} = 2A\sin\left(\omega t - \frac{\pi}{3}\right)
$$

Both methods confirm that the motion is SHM with **amplitude $2A$** and **initial phase $-\frac{\pi}{3}$** (lagging $\sin(\omega t)$ by $\frac{\pi}{3}$).

---

### Example 3: Collinear SHMs with Arbitrary Phase Difference

Find the resultant amplitude and equation of motion for the superposition of $x_1 = 5\sin(\omega t + 30^\circ)$ and $x_2 = 10\sin\left(\omega t + \frac{\pi}{2}\right)$.

**Idea / Strategy:** Both SHMs have the same angular frequency $\omega$ and act along the same line. Convert all angles to the same unit, find the phase difference $\theta = \phi_2 - \phi_1$, and apply the resultant amplitude and phase formulas.

**Step 1:** Identify the amplitudes and initial phases:
- $A_1 = 5$, $\phi_1 = 30^\circ = \frac{\pi}{6}$
- $A_2 = 10$, $\phi_2 = \frac{\pi}{2} = 90^\circ$

**Step 2:** Calculate the phase difference $\theta$:

$$
\theta = \phi_2 - \phi_1 = 90^\circ - 30^\circ = 60^\circ
$$

**Step 3:** Compute the resultant amplitude $A_{\text{net}}$:

$$
A_{\text{net}} = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \cos\theta} = \sqrt{5^2 + 10^2 + 2(5)(10)\cos 60^\circ}
$$

$$
A_{\text{net}} = \sqrt{25 + 100 + 100\left(\frac{1}{2}\right)} = \sqrt{175} = 5\sqrt{7}
$$

**Step 4:** Compute the phase shift $\alpha$ relative to $x_1$:

$$
\tan\alpha = \frac{A_2\sin\theta}{A_1 + A_2\cos\theta} = \frac{10\sin 60^\circ}{5 + 10\cos 60^\circ} = \frac{10\left(\frac{\sqrt{3}}{2}\right)}{5 + 10\left(\frac{1}{2}\right)} = \frac{5\sqrt{3}}{10} = \frac{\sqrt{3}}{2}
$$

**Step 5:** Write the resultant equation of motion:

$$
x = 5\sqrt{7}\sin\left(\omega t + \frac{\pi}{6} + \arctan\left(\frac{\sqrt{3}}{2}\right)\right)
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Superposition displacement | $x_{\text{res}} = x_1 + x_2$ | Net displacement (m or cm) |
| Resultant amplitude (same $\omega$) | $A_{\text{net}} = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \cos\theta}$ | Amplitude of resultant SHM (m or cm) |
| Phase difference | $\theta = \phi_2 - \phi_1$ | Angle between phasors (rad or degrees) |
| Resultant phase shift | $\tan\alpha = \frac{A_2\sin\theta}{A_1 + A_2\cos\theta}$ | Shift relative to $\phi_1$ |
| Special cases ($\theta = 0, \pi$) | $A_{\max} = A_1 + A_2$, $A_{\min} = |A_1 - A_2|$ | In phase vs. out of phase |
| Perpendicular SHM ($\omega_1 = \omega_2, \theta = 0, \pi$) | $y = \pm\frac{B}{A}x$, $A_{\text{res}} = \sqrt{A^2 + B^2}$ | Straight-line SHM |
| Perpendicular SHM ($\omega_1 = \omega_2, \theta = \frac{\pi}{2}$) | $\frac{x^2}{A^2} + \frac{y^2}{B^2} = 1$ | Upright ellipse (circle if $A = B$) |

---

## Common Mistakes and JEE Traps

1. **Assuming every sum of SHMs is SHM:**
   - **Wrong:** Thinking $x = \sin(\omega t) + \sin(2\omega t)$ is SHM because both terms are sine functions.
   - **Right:** Only collinear SHMs with the **same angular frequency** ($\omega_1 = \omega_2$) produce SHM. Different frequencies give periodic oscillatory motion that is **not** SHM.

2. **Mixing up $\sin$ and $\cos$ when reading phase difference $\theta$:**
   - **Wrong:** Taking $\theta = 0$ for $x_1 = 3\sin(\omega t)$ and $x_2 = 4\cos(\omega t)$.
   - **Right:** Convert both functions to the **same** trigonometric form (both $\sin$ or both $\cos$) with positive amplitudes before subtracting phases. Here $\cos(\omega t) = \sin(\omega t + \pi/2)$, so $\theta = \pi/2$ and $A_{\text{net}} = 5$.

3. **Confusing collinear and perpendicular resultant amplitudes at $\theta = 0$:**
   - **Wrong:** Saying two perpendicular SHMs of amplitudes $A$ and $B$ with $\theta = 0$ have resultant amplitude $A + B$.
   - **Right:** Collinear SHMs with $\theta = 0$ give $A + B$, whereas **perpendicular** SHMs with $\theta = 0$ trace a straight line $y = \frac{B}{A}x$ with resultant amplitude $\sqrt{A^2 + B^2}$.

---

## Quick Check (Try It Yourself)

1. Two collinear SHMs are given by $x_1 = 6\sin(\omega t)$ and $x_2 = 8\cos(\omega t)$. What is the resultant amplitude?

<details>
<summary>Show Answer & Explanation</summary>

First rewrite $x_2$ as a sine function: $x_2 = 8\sin\left(\omega t + \frac{\pi}{2}\right)$. The phase difference is $\theta = \frac{\pi}{2}$. Using the resultant amplitude formula:

$$A_{\text{net}} = \sqrt{6^2 + 8^2 + 2(6)(8)\cos\frac{\pi}{2}} = \sqrt{36 + 64 + 0} = 10$$

</details>

2. Does the displacement $x = 4\sin(\omega t) + 5\sin(3\omega t)$ represent Simple Harmonic Motion? Why or why not?

<details>
<summary>Show Answer & Explanation</summary>

**No.** The two collinear SHMs have different angular frequencies ($\omega$ and $3\omega$). The acceleration is $a = -4\omega^2\sin(\omega t) - 45\omega^2\sin(3\omega t)$, which cannot be written as $a = -\omega_{\text{eff}}^2 x$. The motion is periodic and oscillatory, but not SHM.

</details>

3. A particle is subjected to two perpendicular SHMs: $x = 4\sin(\omega t)$ and $y = 4\sin\left(\omega t + \frac{\pi}{2}\right)$. Describe the path traced by the particle.

<details>
<summary>Show Answer & Explanation</summary>

Here $\omega_1 = \omega_2 = \omega$, $\theta = \frac{\pi}{2}$, and the amplitudes are equal ($A = B = 4$). Since $y = 4\cos(\omega t)$, squaring and adding gives:

$$x^2 + y^2 = 4^2 = 16$$

The path is a **circle** of radius $4$.

</details>

