## Introduction

Imagine two runners sprinting around a circular track at the exact same speed, one lap after another. Even though they complete each lap in the same amount of time, if Runner B starts a quarter-lap ahead of Runner A, they will never cross the finish line together Runner B will always reach every point on the track earlier than Runner A. In alternating current (AC) circuits, voltage and current behave just like those two runners. Both oscillate back and forth sinusoidally at the same frequency, yet components such as inductors and capacitors can cause the current to reach its peak earlier or later than the voltage.

Why does this timing offset matter? In real-world electrical systems from household power grids to audio amplifiers and radio receivers knowing the peak values of voltage and current is not enough. To calculate actual power consumption, combine voltages across different components, or design resonant circuits, we must track **when** each quantity reaches its peak relative to the other. That timing relationship is captured by **phase**, **phase difference**, and **phasor diagrams**.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic sinusoidal AC equations of the form $I = I_0 \sin(\omega t)$, where $I_0$ is the peak value and $\omega = \frac{2\pi}{T} = 2\pi f$ is the angular frequency.
- Basic trigonometry, especially converting between $\sin$ and $\cos$ functions (for example, $\cos\theta = \sin\left(\frac{\pi}{2} + \theta\right)$) and measuring angles in radians.

---

## What Is Phase in an Alternating Current?

When an alternating current varies sinusoidally with time, its value at any instant depends on the angle inside the sine function. Think of this angle as a clock hand telling you exactly where the wave is in its cycle whether it is at zero, rising toward a positive peak, falling back through zero, or reaching a negative peak.

A general sinusoidal alternating current is written as:

$$
I = I_0 \sin(\omega t \pm \phi)
$$

Here, the angle inside the sine function determines both the **value** and the **sign** (direction) of the current at any instant. We break this angle into two distinct parts:

### Initial Phase ($\phi$)

The **initial phase** is $\phi$, which is the phase angle at $t = 0$. It **does not change with time** and tells us the starting state of the oscillation when our stopwatch begins at $t = 0$.

### Instantaneous Phase ($\omega t \pm \phi$)

The **instantaneous phase** is the entire argument $(\omega t \pm \phi)$ at any time $t$. Because it contains $t$, it **changes continuously with time** as the wave progresses through its cycle.

### Unit of Phase

Both initial phase and instantaneous phase are angles, and their standard SI unit is the **radian** ($\text{rad}$).

| Term | Expression | Time Dependence | Physical Meaning |
| :--- | :--- | :--- | :--- |
| **Initial Phase** | $\phi$ | Constant (does not change with $t$) | Starting angle of the wave at $t = 0$ (in $\text{rad}$) |
| **Instantaneous Phase** | $\omega t \pm \phi$ | Changes linearly with $t$ | Complete angle at time $t$; decides both value and sign (in $\text{rad}$) |

---

## Phase Difference Between Voltage and Current

In an AC circuit, voltage and current usually oscillate with the same angular frequency $\omega$, but they do not always cross zero or reach their peaks at the same instant. To compare their relative timing, we look at the difference between their instantaneous phases.

![Graph of two sinusoidal waves offset by a phase shift angle theta](assets/phase-shift-sine-waves.webp)
*Figure: Two sinusoidal waveforms of the same frequency plotted against horizontal angle or time, illustrating the phase shift theta between them.*

Suppose the alternating voltage and current are given by:

$$
V = V_0 \sin(\omega t + \phi_1)
$$

$$
I = I_0 \sin(\omega t + \phi_2)
$$

Notice that the $\omega t$ terms are identical in both expressions, so when we subtract one instantaneous phase from the other, $\omega t$ cancels out! The **phase difference** depends only on the initial phases:

- **Phase difference of $I$ with respect to $V$:**

$$
\phi = \phi_2 - \phi_1
$$

- **Phase difference of $V$ with respect to $I$:**

$$
\phi = \phi_1 - \phi_2
$$

Before subtracting phases, always make sure both $V$ and $I$ are written using the **same trigonometric function** (both $\sin$, or both $\cos$) with a **positive sign** in front of $\omega t$.

```mermaid
flowchart TD
    A["Given V(t) and I(t) at same frequency"] --> B{"Are both written as +sin(ωt + ...)?"}
    B -- "Yes" --> C["Read initial phases φ1 (for V) and φ2 (for I)"]
    B -- "No (e.g., cos)" --> D["Convert using cos(θ) = sin(π/2 + θ)"]
    D --> C
    C --> E["Compute φ = φ2 - φ1 (I w.r.t. V)"]
    E --> F{"Is φ > 0 or φ < 0?"}
    F -- "φ > 0" --> G["I leads V (or V lags I) by φ"]
    F -- "φ < 0" --> H["V leads I (or I lags V) by |φ|"]
    F -- "φ = 0" --> I["V and I are in the same phase"]
```

---

## Lagging and Leading Concepts

Saying one quantity **leads** or **lags** another simply tells us which one reaches its maximum value **first** in time.

### Case 1: $V$ Leads $I$ (or $I$ Lags $V$)

When **$V$ leads $I$** (equivalently, **$I$ lags $V$**), it means **$V$ reaches its maximum before $I$**.

In equation form, there are two equivalent ways to write this for a phase difference $\phi > 0$:
- If $V = V_0 \sin(\omega t)$, then $I = I_0 \sin(\omega t - \phi)$.
- If $V = V_0 \sin(\omega t + \phi)$, then $I = I_0 \sin(\omega t)$.

On a waveform graph plotted against $\omega t$:
- $V = V_0 \sin(\omega t)$ starts at $0$ when $\omega t = 0$ and reaches its positive peak at $\omega t = \frac{\pi}{2}$.
- $I = I_0 \sin(\omega t - \phi)$ starts at a negative value ($-I_0 \sin\phi$) when $\omega t = 0$, crosses zero later at $\omega t = \phi$, and reaches its positive peak later at $\omega t = \frac{\pi}{2} + \phi$.

Because the $I$ curve is shifted to the **right** along the $\omega t$ axis relative to $V$, $I$ reaches every milestone later than $V$ it lags behind $V$.

### Case 2: $V$ Lags $I$ (or $I$ Leads $V$)

When **$V$ lags $I$** (equivalently, **$I$ leads $V$**), it means **$V$ reaches its maximum after $I$**.

In equation form, for a phase difference $\phi > 0$:
- If $V = V_0 \sin(\omega t)$, then $I = I_0 \sin(\omega t + \phi)$.
- If $V = V_0 \sin(\omega t - \phi)$, then $I = I_0 \sin(\omega t)$.

On a waveform graph plotted against $\omega t$:
- $V = V_0 \sin(\omega t)$ starts at $0$ when $\omega t = 0$ and peaks at $\omega t = \frac{\pi}{2}$.
- $I = I_0 \sin(\omega t + \phi)$ already has a positive value ($I_0 \sin\phi$) at $\omega t = 0$ and reaches its positive peak earlier at $\omega t = \frac{\pi}{2} - \phi$.

Because the $I$ curve is shifted to the **left** along the $\omega t$ axis relative to $V$, $I$ reaches its peak earlier than $V$ it leads $V$.

| Relationship | Meaning in Time | Example Pair 1 | Example Pair 2 |
| :--- | :--- | :--- | :--- |
| **$V$ leads $I$ ($I$ lags $V$)** | $V$ reaches maximum before $I$ | $V = V_0\sin(\omega t)$, $I = I_0\sin(\omega t - \phi)$ | $V = V_0\sin(\omega t + \phi)$, $I = I_0\sin(\omega t)$ |
| **$V$ lags $I$ ($I$ leads $V$)** | $V$ reaches maximum after $I$ | $V = V_0\sin(\omega t)$, $I = I_0\sin(\omega t + \phi)$ | $V = V_0\sin(\omega t - \phi)$, $I = I_0\sin(\omega t)$ |

---

## Phasors and Phasor Diagrams

Drawing overlapping sine waves every time we want to add two AC voltages or compare $V$ and $I$ quickly becomes tedious. Instead, physicists use a geometric shortcut called a **phasor diagram**.

![Diagram showing a rotating phasor vector on a circle projected onto a sine wave](assets/phasor-rotating-vector-sine.webp)
*Figure: A rotating phasor vector of constant length sweeping through an angle on a circle on the left, with its vertical projection tracing a sinusoidal curve against time on the right.*

A **phasor** is a rotating vector used to represent a sinusoidally varying quantity. A **phasor diagram** is a diagram representing alternating current and voltage (of the same frequency) as vectors (phasors) with the phase angle between them.

Let us see how a phasor works for $V = V_0 \sin(\omega t)$ and $I = I_0 \sin(\omega t + \phi)$:

1. **Length of the phasor:** The length of each arrow represents the **maximum (peak) value** of the quantity ($V_0$ for the voltage phasor, $I_0$ for the current phasor).
2. **Angle of the phasor:** Both phasors rotate counterclockwise around the origin at the same angular speed $\omega$. At time $t$, the voltage phasor makes an angle $\omega t$ with the positive $x$-axis, while the current phasor makes an angle $\omega t + \phi$ with the positive $x$-axis (meaning it is ahead of $V_0$ by angle $\phi$).
3. **Projection on the $y$-axis:** The **projection of a phasor on the $y$-axis** gives the **instantaneous value** of that quantity at time $t$:
   - $y$-projection of voltage phasor $= V_0 \sin(\omega t) = V$
   - $y$-projection of current phasor $= I_0 \sin(\omega t + \phi) = I$

Because both phasors rotate at the same angular frequency $\omega$, the angle $\phi$ between them stays **constant** at all times. That is why we often draw a simplified phasor diagram with one reference phasor (such as $V_0$) placed along the $x$-axis and the other phasor ($I_0$) drawn at the fixed angle $\phi$ relative to it.

---

## Progressive Worked Examples

### Example 1: Reading RMS, Peak, Frequency, Initial Phase, and Instantaneous Value

The equation of current in an AC circuit is $I = 4\sin\left(100\pi t + \frac{\pi}{3}\right)\text{ A}$. Calculate:
(i) RMS value, (ii) Peak value, (iii) Frequency, (iv) Initial phase, and (v) Current at $t = 0$.

![Sine wave graph marking peak, peak-to-peak, and RMS voltage levels against angle in degrees](assets/sine-wave-peak-rms.webp)
*Figure: A sinusoidal voltage waveform plotted against phase angle in degrees, comparing the peak amplitude, peak-to-peak span, and root-mean-square (RMS) level.*

**Idea / Strategy:** Compare the given equation directly with the standard form $I = I_0 \sin(\omega t + \phi)$ to read off $I_0$, $\omega$, and $\phi$, then use $I_{rms} = \frac{I_0}{\sqrt{2}}$, $f = \frac{\omega}{2\pi}$, and substitute $t = 0$.

**Step-by-step solution:**

1. **Peak value ($I_0$):** Comparing with $I = I_0 \sin(\omega t + \phi)$, the amplitude is:

$$
I_0 = 4\text{ A}
$$

2. **RMS value ($I_{rms}$):**

$$
I_{rms} = \frac{I_0}{\sqrt{2}} = \frac{4}{\sqrt{2}} = 2\sqrt{2}\text{ A}
$$

3. **Frequency ($f$):** From the coefficient of $t$, $\omega = 100\pi\text{ rad/s}$. Since $\omega = 2\pi f$:

$$
f = \frac{\omega}{2\pi} = \frac{100\pi}{2\pi} = 50\text{ Hz}
$$

4. **Initial phase ($\phi$):** Reading the constant angle added to $\omega t$:

$$
\phi = \frac{\pi}{3}\text{ rad}
$$

5. **Current at $t = 0$:** Substitute $t = 0$ into the current equation:

$$
I = 4\sin\left(100\pi(0) + \frac{\pi}{3}\right) = 4\sin\left(\frac{\pi}{3}\right) = 4 \times \frac{\sqrt{3}}{2} = 2\sqrt{3}\text{ A}
$$

---

### Example 2: Time Taken to Reach from Zero to Maximum

If $E = 500\sin(100\pi t)\text{ V}$, calculate the time taken for the emf to reach from zero to its maximum value.

**Idea / Strategy:** A sine wave $E = E_0 \sin(\omega t)$ starts at zero at $t = 0$ and reaches its first positive maximum at one-quarter of a full time period ($t = \frac{T}{4}$). Find $T$ from $\omega = \frac{2\pi}{T}$ first.

**Step-by-step solution:**

1. **Find the angular frequency $\omega$:** Comparing $E = 500\sin(100\pi t)$ with $E = E_0\sin(\omega t)$, we get:

$$
\omega = 100\pi\text{ rad/s}
$$

2. **Calculate the time period $T$:**

$$
T = \frac{2\pi}{\omega} = \frac{2\pi}{100\pi} = \frac{1}{50}\text{ s}
$$

3. **Calculate the time from zero to maximum:** A sinusoidal wave completes one full cycle in time $T$ and reaches its first maximum at one-quarter of a cycle:

$$
t = \frac{T}{4} = \frac{1}{4 \times 50} = \frac{1}{200}\text{ s}
$$

---

### Example 3: Phase Difference Between Sine and Cosine Expressions

If $I = I_0 \sin(\omega t)$ and $E = E_0 \cos\left(\omega t + \frac{\pi}{3}\right)$, calculate the phase difference between $E$ and $I$.

**Idea / Strategy:** You cannot subtract phases directly when one function is $\sin$ and the other is $\cos$. Convert the cosine function into a sine function using $\cos\theta = \sin\left(\frac{\pi}{2} + \theta\right)$, then subtract the initial phases.

**Step-by-step solution:**

1. **Write $I$ in standard sine form:**

$$
I = I_0 \sin(\omega t + 0)
$$

So the initial phase of $I$ is $\phi_I = 0$.

2. **Convert $E$ from cosine to sine:** Using $\cos\theta = \sin\left(\frac{\pi}{2} + \theta\right)$ with $\theta = \omega t + \frac{\pi}{3}$:

$$
E = E_0 \sin\left(\frac{\pi}{2} + \omega t + \frac{\pi}{3}\right) = E_0 \sin\left(\omega t + \frac{5\pi}{6}\right)
$$

So the initial phase of $E$ is $\phi_E = \frac{\pi}{2} + \frac{\pi}{3} = \frac{5\pi}{6}$.

3. **Calculate the phase difference:**

$$
\phi = \phi_E - \phi_I = \left(\frac{\pi}{2} + \frac{\pi}{3}\right) - 0 = \frac{5\pi}{6}\text{ rad}
$$

Thus, $E$ leads $I$ by $\frac{5\pi}{6}\text{ rad}$.

---

### Example 4: Proof That Average Heat Produced by AC Equals DC Heat with $I = I_{rms}$

Show that the average heat produced during a cycle of AC ($I = I_0 \sin\omega t$) in a resistance $R$ is the same as the heat produced by DC with $I = I_{rms}$.

![Ac power average cycle](assets/ac-power-average-cycle.webp)
*Figure: Ac power average cycle*

**Idea / Strategy:** Although the average of $\sin(\omega t)$ over a full cycle is zero, heating depends on $I^2$, which is always positive. Integrate the instantaneous heating rate $H = I^2 R$ over one full cycle $T$ and divide by $T$ to find the average heat produced per second, then compare with DC.

**Step-by-step solution:**

1. **Instantaneous heat produced per second in resistance $R$:** For $I = I_0 \sin(\omega t)$:

$$
H = I^2 R = I_0^2 \sin^2(\omega t) \times R
$$

2. **Average heat produced per second over one complete cycle ($0$ to $T$):**

$$
H_{av} = \frac{\int_0^T H\,dt}{\int_0^T dt} = \frac{\int_0^T I_0^2 \sin^2(\omega t) R\,dt}{\int_0^T dt}
$$

3. **Evaluate the integral:** Since $\int_0^T \sin^2(\omega t)\,dt = \frac{1}{2}T$ and $\int_0^T dt = T$:

$$
H_{av} = \frac{I_0^2 R \left(\frac{1}{2}T\right)}{T} = \frac{1}{2}I_0^2 R
$$

4. **Express in terms of $I_{rms}$:** Since $I_{rms} = \frac{I_0}{\sqrt{2}}$, we can rewrite $\frac{1}{2}I_0^2 R$ as:

$$
H_{av} = \left(\frac{I_0}{\sqrt{2}}\right)^2 R = I_{rms}^2 R
$$

5. **Compare with DC:** For a direct current $I$ flowing through the same resistance $R$, the heat produced per second is:

$$
H_{DC} = I^2 R
$$

When $I = I_{rms}$, we get $H_{DC} = H_{av}$. Therefore, AC produces the same heating effect as a DC of value $I = I_{rms}$. This is also why AC instruments based on the heating effect of current read the RMS value.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Sinusoidal AC** | $I = I_0 \sin(\omega t \pm \phi)$ | Instantaneous current ($\text{A}$); $I_0$ is peak current |
| **Initial Phase** | $\phi$ | Phase angle at $t = 0$ ($\text{rad}$) |
| **Instantaneous Phase** | $\omega t \pm \phi$ | Phase angle at time $t$; decides value and sign ($\text{rad}$) |
| **Phase Difference ($I$ w.r.t. $V$)** | $\phi = \phi_2 - \phi_1$ | For $V = V_0\sin(\omega t + \phi_1)$ and $I = I_0\sin(\omega t + \phi_2)$ ($\text{rad}$) |
| **Phase Difference ($V$ w.r.t. $I$)** | $\phi = \phi_1 - \phi_2$ | Relative phase of voltage with respect to current ($\text{rad}$) |
| **Time Period** | $T = \frac{2\pi}{\omega} = \frac{1}{f}$ | Time for one complete cycle ($\text{s}$) |
| **Time from Zero to Peak** | $t = \frac{T}{4}$ | Quarter-cycle time for $E = E_0\sin(\omega t)$ ($\text{s}$) |
| **Average AC Heat (per sec)** | $H_{av} = \frac{1}{2}I_0^2 R = I_{rms}^2 R$ | Equals DC heat $H_{DC} = I^2 R$ when $I = I_{rms}$ ($\text{J/s}$ or $\text{W}$) |

---

## Common Mistakes and JEE Traps

1. **Subtracting phases without matching $\sin$ and $\cos$**
   - **Wrong:** Saying the phase difference between $I = I_0\sin(\omega t)$ and $E = E_0\cos(\omega t + \frac{\pi}{3})$ is $\frac{\pi}{3} - 0 = \frac{\pi}{3}$.
   - **Right:** First convert $\cos(\omega t + \frac{\pi}{3})$ to $\sin(\frac{\pi}{2} + \omega t + \frac{\pi}{3}) = \sin(\omega t + \frac{5\pi}{6})$, giving a phase difference of $\frac{5\pi}{6}$.

2. **Confusing initial phase with instantaneous phase**
   - **Wrong:** Treating $\omega t + \phi$ as constant or $\phi$ as time-varying.
   - **Right:** $\phi$ is the initial phase (constant, independent of $t$), whereas $\omega t \pm \phi$ is the instantaneous phase (changes with $t$).

3. **Reversing lead and lag on waveform graphs**
   - **Wrong:** Thinking a curve shifted to the right on a $t$-axis (or $\omega t$-axis) is "leading" because it sits further right.
   - **Right:** Further right means it reaches its peak **later** in time, so it **lags**. For example, $I = I_0\sin(\omega t - \phi)$ lags $V = V_0\sin(\omega t)$.

4. **Using peak current $I_0$ instead of $I_{rms}$ in heating calculations**
   - **Wrong:** Writing average AC heat per second over a cycle as $I_0^2 R$.
   - **Right:** The average of $\sin^2(\omega t)$ over a full cycle is $\frac{1}{2}$, so $H_{av} = \frac{1}{2}I_0^2 R = I_{rms}^2 R$.

---

## Quick Check (Try It Yourself)

1. In the alternating current equation $I = 10\sin\left(200\pi t - \frac{\pi}{4}\right)\text{ A}$, what are the initial phase and the instantaneous phase at $t = 0.01\text{ s}$?

<details>
<summary>Show Answer & Explanation</summary>

Comparing with $I = I_0\sin(\omega t \pm \phi)$:

- **Initial phase:** $-\frac{\pi}{4}\text{ rad}$ (constant, independent of time).
- **Instantaneous phase at $t = 0.01\text{ s}$:**

$$\omega t - \frac{\pi}{4} = (200\pi)(0.01) - \frac{\pi}{4} = 2\pi - \frac{\pi}{4} = \frac{7\pi}{4}\text{ rad}$$

</details>

2. If $V = V_0\sin\left(\omega t + \frac{\pi}{6}\right)$ and $I = I_0\sin\left(\omega t - \frac{\pi}{3}\right)$, find the phase difference of $I$ with respect to $V$ and state which quantity leads.

<details>
<summary>Show Answer & Explanation</summary>

Here $\phi_1 = +\frac{\pi}{6}$ and $\phi_2 = -\frac{\pi}{3}$.

- **Phase difference of $I$ with respect to $V$:**

$$\phi = \phi_2 - \phi_1 = -\frac{\pi}{3} - \frac{\pi}{6} = -\frac{\pi}{2}\text{ rad}$$

Because $\phi < 0$, **$I$ lags $V$ by $\frac{\pi}{2}\text{ rad}$** (equivalently, **$V$ leads $I$ by $\frac{\pi}{2}\text{ rad}$**).

</details>

3. An alternating voltage is given by $V = 220\sqrt{2}\sin(50\pi t)\text{ V}$. How much time does it take to go from zero to its first maximum value?

<details>
<summary>Show Answer & Explanation</summary>

Here $\omega = 50\pi\text{ rad/s}$, so the time period is:

$$T = \frac{2\pi}{\omega} = \frac{2\pi}{50\pi} = \frac{1}{25}\text{ s}$$

The time taken to reach from zero to the first maximum is $\frac{T}{4}$:

$$t = \frac{T}{4} = \frac{1}{4 \times 25} = \frac{1}{100}\text{ s} = 0.01\text{ s}$$

</details>

