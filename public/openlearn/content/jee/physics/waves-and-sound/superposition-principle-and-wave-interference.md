## Introduction

When two ripples cross paths on the surface of a quiet pond, they do not bounce off each other like billiard balls. Instead, they pass right through one another, briefly combining their heights where they overlap before continuing on their way unchanged. In physics, this ability of waves to overlap and combine is governed by the **principle of superposition**, and when two continuous waves overlap steadily, the result is **wave interference**.

Understanding superposition and interference explains why noise-cancelling headphones can silence a steady hum, why two speakers in a room can create loud spots and quiet spots, and how waves combine in strings and air columns. Before starting this lesson, you should be comfortable with the basic equation of a progressive sinusoidal wave, $y = A\sin(kx - \omega t)$, as well as the ideas of amplitude ($A$), wavelength ($\lambda$), phase, and wave intensity ($I$).

---

## The Principle of Superposition

Suppose you pluck two ends of a stretched rope at the same time so that two pulses travel toward each other. As they meet, each particle of the rope is pulled by both waves at once. For waves of **moderate amplitude** (waves that are not of very large amplitude), the medium responds linearly: neither wave alters the motion of the other, and the net displacement of any particle at any instant is simply the sum of the individual displacements.

If $y_1(x, t), y_2(x, t), \dots, y_n(x, t)$ are the individual wave functions, the resultant displacement $y(x, t)$ at position $x$ and time $t$ is the vector sum:

$$
y(x, t) = y_1(x, t) + y_2(x, t) + \dots + y_n(x, t) = \sum_{j=1}^{n} y_j(x, t)
$$

This **principle of superposition** holds for all types of waves transverse or longitudinal as long as the amplitudes are not very large. Once the waves pass through the overlap region, each continues with its original shape, speed, and direction.

---

## Interference of Two Sinusoidal Waves

When two continuous sinusoidal waves of the **same frequency** travel in the **same direction** with the **same velocity**, their overlap produces a steady pattern of reinforcement and cancellation called **interference**.

![Diagram comparing constructive interference on the left and destructive interference on the right for two waves](assets/interference-of-two-waves.webp)
*Figure: Superposition of two waves: when in phase (left), their displacements add to produce constructive interference; when 180 degrees out of phase (right), they cancel in destructive interference.*

Let the two waves reaching a point have amplitudes $A_1$ and $A_2$ and a constant phase difference $\phi$:

$$
y_1 = A_1 \sin(kx - \omega t)
$$

$$
y_2 = A_2 \sin(kx - \omega t + \phi)
$$

### Step-by-Step Derivation of Resultant Amplitude

By the principle of superposition, the resultant displacement at the point where the waves meet is:

$$
y = y_1 + y_2 = A_1 \sin(kx - \omega t) + A_2 \sin(kx - \omega t + \phi)
$$

Using the trigonometric identity $\sin(\alpha + \phi) = \sin\alpha\cos\phi + \cos\alpha\sin\phi$ with $\alpha = kx - \omega t$:

$$
y = A_1 \sin(kx - \omega t) + A_2 \sin(kx - \omega t)\cos\phi + A_2 \cos(kx - \omega t)\sin\phi
$$

Group the $\sin(kx - \omega t)$ and $\cos(kx - \omega t)$ terms together:

$$
y = (A_1 + A_2\cos\phi)\sin(kx - \omega t) + (A_2\sin\phi)\cos(kx - \omega t)
$$

To write this as a single sine wave of amplitude $A$ and phase shift $\theta$, define $A$ and $\theta$ such that:

$$
A_1 + A_2\cos\phi = A\cos\theta
$$

$$
A_2\sin\phi = A\sin\theta
$$

Substituting these into the expression for $y$ gives:

$$
y = A\cos\theta\sin(kx - \omega t) + A\sin\theta\cos(kx - \omega t) = A\sin(kx - \omega t + \theta)
$$

To find the resultant amplitude $A$, square and add the two defining equations:

$$
A^2(\cos^2\theta + \sin^2\theta) = (A_1 + A_2\cos\phi)^2 + (A_2\sin\phi)^2
$$

$$
A^2 = A_1^2 + A_2^2\cos^2\phi + 2A_1 A_2\cos\phi + A_2^2\sin^2\phi = A_1^2 + A_2^2 + 2A_1 A_2\cos\phi
$$

Taking the positive square root gives the **resultant amplitude**:

$$
A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\phi}
$$

And dividing the two defining equations gives the phase angle $\theta$ of the resultant wave relative to the first wave:

$$
\tan\theta = \frac{A\sin\theta}{A\cos\theta} = \frac{A_2\sin\phi}{A_1 + A_2\cos\phi}
$$

### Graphical (Vector) Interpretation

Notice that $A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\phi}$ has the exact same form as the magnitude of the sum of two vectors! You can picture $\vec{A}_1$ as a vector of length $A_1$ and $\vec{A}_2$ as a vector of length $A_2$ drawn at an angle $\phi$ to $\vec{A}_1$. Their vector resultant has length $A$ and makes an angle $\theta$ with $\vec{A}_1$.

### Resultant Intensity

A wave's loudness or brightness depends on its **intensity** $I$, which is proportional to the square of its amplitude:

$$
I = \frac{1}{2}\rho A^2 \omega^2 v \implies I \propto A^2
$$

When the medium density $\rho$, angular frequency $\omega$, and wave speed $v$ are the same for both interfering waves, we can replace $A^2$, $A_1^2$, and $A_2^2$ by $I$, $I_1$, and $I_2$ in the amplitude equation $A^2 = A_1^2 + A_2^2 + 2A_1 A_2\cos\phi$:

$$
I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi
$$

The term $2\sqrt{I_1 I_2}\cos\phi$ is the **interference term**. Depending on $\cos\phi$, the resultant intensity can be greater than, equal to, or less than the simple sum $I_1 + I_2$.

---

## Constructive and Destructive Interference

As the phase difference $\phi$ changes, $\cos\phi$ varies between $+1$ and $-1$, producing points of maximum reinforcement and maximum cancellation.

### Constructive Interference

When the two waves arrive **in phase**, their crests align with crests and troughs align with troughs, so $\cos\phi = +1$. This happens when:

![Diagram showing two waves with a path difference of an integer number of wavelengths resulting in constructive interference](assets/constructive-path-diff.webp)
*Figure: When the path difference between two waves is an integer multiple of the wavelength, crests align with crests to give constructive interference.*

- **Phase difference:** $\phi = 0, 2\pi, 4\pi, \dots$
- **Path difference:** $\Delta x = 0, \lambda, 2\lambda, \dots$

At these points, the resultant amplitude and intensity reach their maximum values:

$$
A_{\max} = A_1 + A_2
$$

$$
I_{\max} = I_1 + I_2 + 2\sqrt{I_1 I_2} = \left(\sqrt{I_1} + \sqrt{I_2}\right)^2
$$

### Destructive Interference

When the two waves arrive **completely out of phase**, a crest of one wave meets a trough of the other, so $\cos\phi = -1$. This happens when:

![Diagram showing two waves with a half-integer wavelength path difference resulting in destructive interference](assets/destructive-path-diff.webp)
*Figure: When the path difference is an odd half-integer multiple of the wavelength, crests meet troughs and produce destructive interference.*

- **Phase difference:** $\phi = \pi, 3\pi, 5\pi, \dots$
- **Path difference:** $\Delta x = \frac{\lambda}{2}, \frac{3\lambda}{2}, \frac{5\lambda}{2}, \dots$

At these points, the resultant amplitude and intensity drop to their minimum values:

$$
A_{\min} = |A_1 - A_2|
$$

$$
I_{\min} = I_1 + I_2 - 2\sqrt{I_1 I_2} = \left(\sqrt{I_1} - \sqrt{I_2}\right)^2
$$

### Equal Spacing, Alternating Pattern, and Intensity Ratio

Look at how maxima and minima are arranged as $\phi$ or $\Delta x$ increases:

| Feature | Constructive Interference (Maxima) | Destructive Interference (Minima) |
| :--- | :--- | :--- |
| Value of $\cos\phi$ | $+1$ | $-1$ |
| Phase difference $\phi$ | $0, 2\pi, 4\pi, 6\pi, \dots$ | $\pi, 3\pi, 5\pi, \dots$ |
| Path difference $\Delta x$ | $0, \lambda, 2\lambda, 3\lambda, \dots$ | $\frac{\lambda}{2}, \frac{3\lambda}{2}, \frac{5\lambda}{2}, \dots$ |
| Resultant amplitude | $A_{\max} = A_1 + A_2$ | $A_{\min} = |A_1 - A_2|$ |
| Resultant intensity | $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2$ | $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$ |

Three key properties follow directly from this table:

1. **Equal spacing and equal strength:** Every pair of consecutive maxima is separated by a path difference of $\lambda$ (or phase difference $2\pi$), and all maxima have the same intensity $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2$. Likewise, consecutive minima are separated by $\lambda$, and all minima have the same intensity $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$.
2. **Alternating nature:** Maxima ($\Delta x = 0, \lambda, 2\lambda, \dots$) and minima ($\Delta x = \frac{\lambda}{2}, \frac{3\lambda}{2}, \dots$) alternate evenly along the pattern, with a minimum lying halfway between every two adjacent maxima.
3. **Intensity ratio and equal-intensity case:** Comparing the maximum and minimum intensities gives:

$$
\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_1} + \sqrt{I_2}}{\sqrt{I_1} - \sqrt{I_2}}\right)^2 = \left(\frac{A_1 + A_2}{|A_1 - A_2|}\right)^2 \quad \text{where} \quad \frac{I_1}{I_2} = \frac{A_1^2}{A_2^2}
$$

If both waves have **equal intensities** ($I_1 = I_2 = I_0$), then:

$$
I_{\max} = (\sqrt{I_0} + \sqrt{I_0})^2 = 4I_0, \qquad I_{\min} = (\sqrt{I_0} - \sqrt{I_0})^2 = 0
$$

So at a constructive maximum, the intensity is $4$ times that of a single wave, while at a destructive minimum, complete cancellation occurs ($I_{\min} = 0$).

---

## Progressive Worked Examples

### Example 1: Graphical Superposition of Approaching Pulses

A rectangular pulse (height $2\text{ cm}$, spanning $x = -2\text{ cm}$ to $x = 0\text{ cm}$ at $t = 0$) moves to the right at $0.5\text{ cm/s}$, while a triangular pulse (peak height $2\text{ cm}$, spanning $x = 1\text{ cm}$ to $x = 3\text{ cm}$ with its peak at $x = 2\text{ cm}$ at $t = 0$) moves to the left at $0.5\text{ cm/s}$. Find the shape of the resultant pulse at $t = 2\text{ s}$.

**Idea / Strategy:** Find how far each pulse travels in $2\text{ s}$, determine their new positions, identify the overlap interval, and add their displacements $y = y_1 + y_2$ point by point.

1. **Distance travelled in $t = 2\text{ s}$:**

$$
\text{Distance} = v \times t = 0.5\text{ cm/s} \times 2\text{ s} = 1\text{ cm}
$$

2. **New positions at $t = 2\text{ s}$:**
   - The rectangular pulse shifts $1\text{ cm}$ to the right, so it now spans from $x = -1\text{ cm}$ to $x = 1\text{ cm}$ with a constant height of $2\text{ cm}$.
   - The triangular pulse shifts $1\text{ cm}$ to the left, so it now spans from $x = 0\text{ cm}$ to $x = 2\text{ cm}$, with its peak of $2\text{ cm}$ at $x = 1\text{ cm}$.

3. **Resultant displacement $y = y_1 + y_2$ across each region:**
   - **For $-1\text{ cm} \le x < 0\text{ cm}$:** Only the rectangular pulse is present, so $y = 2\text{ cm}$ (flat horizontal segment).
   - **For $0\text{ cm} \le x < 1\text{ cm}$:** Both pulses overlap. The rectangular pulse contributes $y_1 = 2\text{ cm}$, while the left half of the triangular pulse rises linearly from $y_2 = 0$ at $x = 0$ to $y_2 = 2\text{ cm}$ at $x = 1\text{ cm}$. Adding them gives a straight line rising from $y = 2\text{ cm}$ at $x = 0$ to $y = 4\text{ cm}$ at $x = 1\text{ cm}$.
   - **At $x = 1\text{ cm}$:** The rectangular pulse ends (dropping by $2\text{ cm}$), so the resultant drops vertically from $4\text{ cm}$ down to $2\text{ cm}$.
   - **For $1\text{ cm} < x \le 2\text{ cm}$:** Only the right half of the triangular pulse is present, so $y$ decreases linearly from $2\text{ cm}$ at $x = 1\text{ cm}$ to $0$ at $x = 2\text{ cm}$.

---

### Example 2: Resultant Amplitude and Intensity from Phase Difference

Two coherent waves of the same frequency travel in the same direction with amplitudes $A_1 = 3\text{ mm}$ and $A_2 = 4\text{ mm}$, and a phase difference $\phi = \frac{\pi}{3}$. Find the resultant amplitude $A$, and if the first wave has intensity $I_1 = 9\text{ W/m}^2$, find the resultant intensity $I$.

**Idea / Strategy:** Substitute $A_1$, $A_2$, and $\phi$ directly into the resultant amplitude formula, then use $I \propto A^2$ to find $I_2$ and the resultant intensity $I$.

1. **Resultant amplitude:**

$$
A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \cos\phi}
$$

Since $\cos\left(\frac{\pi}{3}\right) = \frac{1}{2}$:

$$
A = \sqrt{3^2 + 4^2 + 2(3)(4)\left(\frac{1}{2}\right)} = \sqrt{9 + 16 + 12} = \sqrt{37}\text{ mm} \approx 6.08\text{ mm}
$$

2. **Intensity of the second wave ($I_2$):**

Using $\frac{I_2}{I_1} = \frac{A_2^2}{A_1^2}$:

$$
I_2 = I_1 \left(\frac{A_2}{A_1}\right)^2 = 9 \left(\frac{4}{3}\right)^2 = 16\text{ W/m}^2
$$

3. **Resultant intensity:**

$$
I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi = 9 + 16 + 2\sqrt{9 \times 16}\left(\frac{1}{2}\right) = 25 + 12 = 37\text{ W/m}^2
$$

---

### Example 3: Calculating $I_{\max} / I_{\min}$ from Wave Intensities

Two interfering waves have intensities in the ratio $I_1 : I_2 = 9 : 1$. Find the ratio of the maximum intensity to the minimum intensity in the interference pattern.

**Idea / Strategy:** Use the direct relation $\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_1} + \sqrt{I_2}}{\sqrt{I_1} - \sqrt{I_2}}\right)^2$ by expressing $I_1 = 9I_0$ and $I_2 = I_0$.

1. **Let $I_2 = I_0$, so $I_1 = 9I_0$.** Then $\sqrt{I_1} = 3\sqrt{I_0}$ and $\sqrt{I_2} = \sqrt{I_0}$.

2. **Compute $I_{\max}$ and $I_{\min}$:**

$$
I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2 = (3\sqrt{I_0} + \sqrt{I_0})^2 = 16I_0
$$

$$
I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2 = (3\sqrt{I_0} - \sqrt{I_0})^2 = 4I_0
$$

3. **Take the ratio:**

$$
\frac{I_{\max}}{I_{\min}} = \frac{16I_0}{4I_0} = \frac{4}{1}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Superposition displacement | $y(x, t) = \sum_{j=1}^{n} y_j(x, t)$ | Vector sum of individual displacements ($\text{m}$) |
| Resultant amplitude | $A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\phi}$ | Combined amplitude for phase difference $\phi$ ($\text{m}$) |
| Resultant phase angle | $\tan\theta = \frac{A_2\sin\phi}{A_1 + A_2\cos\phi}$ | Phase of resultant wave relative to first wave ($\text{rad}$) |
| Resultant intensity | $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$ | Combined intensity when $\rho, \omega, v$ match ($\text{W/m}^2$) |
| Constructive interference | $A_{\max} = A_1 + A_2$, $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2$ | $\cos\phi = +1$; $\Delta x = 0, \lambda, 2\lambda, \dots$ |
| Destructive interference | $A_{\min} = |A_1 - A_2|$, $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$ | $\cos\phi = -1$; $\Delta x = \frac{\lambda}{2}, \frac{3\lambda}{2}, \dots$ |
| Intensity ratio | $\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_1} + \sqrt{I_2}}{\sqrt{I_1} - \sqrt{I_2}}\right)^2 = \left(\frac{A_1 + A_2}{|A_1 - A_2|}\right)^2$ | Dimensionless ratio of peak to trough intensity |

---

## Common Mistakes and JEE Traps

- **Trap 1: Adding intensities directly instead of amplitudes**
  - **Wrong:** Assuming $I_{\max} = I_1 + I_2$ or $I = I_1 + I_2$ when two waves interfere constructively.
  - **Right:** You must add **amplitudes** vectorially first ($A_{\max} = A_1 + A_2$), then square to get intensity: $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2 = I_1 + I_2 + 2\sqrt{I_1 I_2}$. For equal waves ($I_0$), $I_{\max} = 4I_0$, not $2I_0$.

- **Trap 2: Forgetting the absolute value in destructive amplitude**
  - **Wrong:** Writing $A_{\min} = A_1 - A_2$ without absolute value signs and getting a negative amplitude when $A_2 > A_1$.
  - **Right:** Amplitude is always non-negative, so $A_{\min} = |A_1 - A_2|$ and $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$.

- **Trap 3: Mixing up path difference and phase difference**
  - **Wrong:** Using $\Delta x = 2\lambda$ for destructive interference or $\Delta x = \frac{\lambda}{2}$ for constructive interference.
  - **Right:** A full wavelength $\lambda$ corresponds to a phase difference of $2\pi$. Constructive interference occurs at $\phi = 0, 2\pi, 4\pi, \dots$ ($\Delta x = 0, \lambda, 2\lambda, \dots$), while destructive interference occurs at $\phi = \pi, 3\pi, 5\pi, \dots$ ($\Delta x = \frac{\lambda}{2}, \frac{3\lambda}{2}, \dots$).

---

## Quick Check (Try It Yourself)

1. Two waves of equal intensity $I_0$ interfere at a point where their phase difference is $\phi = \frac{2\pi}{3}$. What is the resultant intensity at that point in terms of $I_0$?

<details>
<summary>Show Answer & Explanation</summary>

Using $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$ with $I_1 = I_2 = I_0$ and $\cos\left(\frac{2\pi}{3}\right) = -\frac{1}{2}$:

$$
I = I_0 + I_0 + 2\sqrt{I_0 \cdot I_0}\left(-\frac{1}{2}\right) = 2I_0 - I_0 = I_0
$$

</details>

2. Two interfering waves have amplitudes $A_1 = 5\text{ cm}$ and $A_2 = 2\text{ cm}$. What are the maximum and minimum possible resultant amplitudes?

<details>
<summary>Show Answer & Explanation</summary>

For constructive interference ($\cos\phi = +1$):

$$
A_{\max} = A_1 + A_2 = 5 + 2 = 7\text{ cm}
$$

For destructive interference ($\cos\phi = -1$):

$$
A_{\min} = |A_1 - A_2| = |5 - 2| = 3\text{ cm}
$$

</details>

3. In an interference pattern, the ratio of maximum intensity to minimum intensity is $25 : 9$. What is the ratio of the amplitudes $A_1 : A_2$ (assuming $A_1 > A_2$)?

<details>
<summary>Show Answer & Explanation</summary>

Using $\frac{I_{\max}}{I_{\min}} = \left(\frac{A_1 + A_2}{A_1 - A_2}\right)^2$:

$$
\frac{A_1 + A_2}{A_1 - A_2} = \sqrt{\frac{25}{9}} = \frac{5}{3}
$$

Cross-multiplying gives $3A_1 + 3A_2 = 5A_1 - 5A_2$, so $8A_2 = 2A_1$, which gives:

$$
\frac{A_1}{A_2} = \frac{4}{1}
$$

</details>

