## Introduction

Every time you plug a phone charger or a fan into a wall socket, you are tapping into **alternating current (AC)**. Unlike the steady, one-way **direct current (DC)** from a battery, the electricity delivered to homes and buildings does not flow in a single fixed direction. Instead, it surges forward, drops to zero, reverses direction, and repeats this cycle dozens of times every second.

Think of the difference like this: DC is like water flowing steadily down a river in one direction, whereas AC is like a saw blade moving back and forth even though the blade keeps reversing its motion, it still transfers energy and gets work done on every stroke.

Before diving into this lesson, you only need to be comfortable with basic trigonometry ($\sin\theta$ and $\cos\theta$), the concept of electric current $I$, and simple algebraic manipulation.

---

## What Makes a Current or Voltage "Alternating"?

Before writing any equations, it helps to be precise about what qualifies as alternating current (AC) or alternating voltage. A current or voltage is said to be **alternating** if it changes **continuously in magnitude** and **periodically in direction** with time.

![Graph comparing alternating current, direct current, and pulsed current over time](assets/types-of-current.webp)
*Figure: Graph plotting electric current on the vertical axis against time on the horizontal axis, contrasting bidirectional alternating current (AC) with unidirectional direct current (DC) and pulsating DC.*

Two strict conditions must be satisfied for a current or voltage to be classified as pure AC:

1. **Constant amplitude:** The maximum value (peak) reached in each cycle remains the same over time.
2. **Alternating positive and negative half cycles:** Each positive half cycle is followed by a negative half cycle, meaning the direction periodically reverses.

If a signal fails either condition for example, if it never reverses direction or if it does not repeat periodically it is **not** pure AC.

---

## Sinusoidal AC Equations: Sine and Cosine Forms

The most common and fundamental form of alternating current is **sinusoidal AC**, which can be represented by either a sine curve or a cosine curve.

### Instantaneous Current Equations

At any instant of time $t$, the current $I$ is given by one of two standard equations:

$$
I = I_0 \sin(\omega t)
$$

$$
I = I_0 \cos(\omega t)
$$

The same mathematical form applies to alternating voltage (or EMF $E$):

$$
V = V_0 \sin(\omega t) \quad \text{or} \quad V = V_0 \cos(\omega t)
$$

How do the sine and cosine forms differ? Only in where the cycle starts at $t = 0$:

- **Sine form ($I = I_0 \sin(\omega t)$):** Starts at $I = 0$ when $t = 0$. It reaches its positive peak $+I_0$ at $t = \frac{T}{4}$, returns to $0$ at $t = \frac{T}{2}$, reaches its negative peak $-I_0$ at $t = \frac{3T}{4}$, and completes one full cycle back at $0$ when $t = T$.
- **Cosine form ($I = I_0 \cos(\omega t)$):** Starts at its positive peak $+I_0$ when $t = 0$. It crosses $0$ at $t = \frac{T}{4}$, reaches its negative peak $-I_0$ at $t = \frac{T}{2}$, crosses $0$ again at $t = \frac{3T}{4}$, and returns to $+I_0$ at $t = T$.

| Time $t$ | $I = I_0 \sin(\omega t)$ | $I = I_0 \cos(\omega t)$ |
| :--- | :--- | :--- |
| $0$ | $0$ | $+I_0$ |
| $\frac{T}{4}$ | $+I_0$ | $0$ |
| $\frac{T}{2}$ | $0$ | $-I_0$ |
| $\frac{3T}{4}$ | $-I_0$ | $0$ |
| $T$ | $0$ | $+I_0$ |

---

## Key Definitions and Relationships

To describe any alternating waveform completely, we use five core quantities.

### Instantaneous Value ($I$)

The **instantaneous value** $I$ is the value of the alternating current at any specific instant of time $t$. Its sign ($+$ or $-$) tells you the direction of current flow at that moment.

### Amplitude or Peak Value ($I_0$) and Peak-to-Peak Value ($2I_0$)

The **amplitude** (or **peak value**) $I_0$ is the maximum value of current attained in either direction (positive or negative). The total swing from the negative peak $-I_0$ to the positive peak $+I_0$ is called the **peak-to-peak value**:

$$
\text{Peak-to-peak value} = I_0 - (-I_0) = 2I_0
$$

### Periodic Time ($T$)

The **periodic time** (or **time period**) $T$ is the time taken by an alternating current to complete **one full cycle** of variation, measured in seconds ($\text{s}$).

### Frequency ($f$)

The **frequency** $f$ is the number of complete cycles completed by an alternating current in **one second**. Its unit is cycles per second, called **hertz ($\text{Hz}$)**. Because one cycle takes $T$ seconds, the number of cycles in $1$ second is the reciprocal of $T$:

$$
f = \frac{1}{T}
$$

### Angular Frequency ($\omega$)

In one full cycle (time $T$), the angle $\omega t$ inside $\sin(\omega t)$ or $\cos(\omega t)$ must advance by $2\pi$ radians ($360^\circ$). Setting $\omega T = 2\pi$ gives the **angular frequency** $\omega$ in radians per second ($\text{rad/s}$):

$$
\omega = \frac{2\pi}{T} = 2\pi f
$$

---

## Standard Mains AC Supply: India vs. USA

Different countries use different standard values for household AC mains supply. You should know the standard frequency and supply voltage for both India and the USA:

| Country | Frequency ($f$) | Supply Voltage | Time Period ($T = \frac{1}{f}$) |
| :--- | :--- | :--- | :--- |
| **India** | $50\text{ Hz}$ | $220\text{ V}$ | $\frac{1}{50}\text{ s} = 0.02\text{ s} = 20\text{ ms}$ |
| **USA** | $60\text{ Hz}$ | $110\text{ V}$ | $\frac{1}{60}\text{ s} \approx 0.0167\text{ s} = 16.7\text{ ms}$ |

Notice what $f = 50\text{ Hz}$ means physically: in India, the AC supply completes $50$ full cycles every second. Since each cycle has one positive half cycle and one negative half cycle, the current reverses direction $100$ times per second.

---

## Classification of Waveforms

Not every time-varying graph is sinusoidal, and not every time-varying graph is AC. Using our two conditions **constant amplitude** and **alternating positive and negative half cycles** we can classify the seven standard waveforms shown in physics problems.

```mermaid
flowchart TD
    A["Time-varying I-t or V-t Graph"] --> B{"Is it periodic with<br/>constant amplitude?"}
    B -- "No" --> C["Not AC (not periodic)"]
    B -- "Yes" --> D{"Does it alternate between<br/>+ve and -ve half cycles?"}
    D -- "No (stays on one side)" --> E["Not AC (direction does not change)"]
    D -- "Yes, symmetric about zero" --> F["Pure AC<br/>(Sinusoidal, Triangular, Square, Saw tooth)"]
    D -- "Yes, shifted by a DC offset" --> G["Mixture of AC and DC"]
```

### Valid Alternating Current (AC) Waveforms

1. **Sinusoidal AC:** Smoothly varies as a sine or cosine wave between $+I_0$ and $-I_0$. It has constant amplitude and symmetric alternating positive and negative half cycles.
2. **Triangular AC:** Rises and falls linearly in straight-line segments, forming symmetric positive ($+$) and negative ($-$) triangles of constant peak height.
3. **Square Wave AC:** Jumps abruptly between a constant positive value $+I_0$ for half a cycle and a constant negative value $-I_0$ for the other half cycle. Because it has constant amplitude and alternates periodically between positive and negative half cycles, it is AC.
4. **Saw Tooth Wave:** Rises linearly from $-I_0$ to $+I_0$ and then drops sharply back to $-I_0$, repeating periodically. Its amplitude is constant and it alternates between positive and negative values in each cycle.

![Comparison of sine, square, triangle, and sawtooth periodic waveforms](assets/ac-waveforms.webp)
*Figure: Plot of four periodic alternating waveforms, including sine, square, triangle, and rising sawtooth waves, shown with equal frequency and amplitude across time on the horizontal axis.*

### Non-AC and Mixed Waveforms

5. **Not AC (Direction does not change):** The current may vary in magnitude periodically (for example, pulsing up and down), but the entire curve stays above (or below) the time axis. Because it never reverses direction, it is not AC.
6. **Mixture of AC and DC:** An alternating waveform superimposed on a constant direct current ($I = I_{\text{DC}} + I_{\text{AC}} = a + b\sin(\omega t)$). The graph oscillates around a non-zero DC level instead of being symmetric about $I = 0$.
7. **Not AC (Not periodic):** The current fluctuates irregularly with changing peaks or irregular intervals, failing to repeat in a fixed periodic time $T$.

| Waveform Type | Constant Amplitude? | Periodic? | Alternates $+$ and $-$? | Classification |
| :--- | :--- | :--- | :--- | :--- |
| **Sinusoidal** | Yes | Yes | Yes (symmetric) | **AC** |
| **Triangular** | Yes | Yes | Yes (symmetric) | **AC** |
| **Square wave** | Yes | Yes | Yes (symmetric) | **AC** |
| **Saw tooth wave** | Yes | Yes | Yes (symmetric) | **AC** |
| **Unidirectional varying** | May be | May be | No | **Not AC (direction does not change)** |
| **AC + DC offset** | Yes (about offset) | Yes | Asymmetric / shifted | **Mixture of AC and DC** |
| **Irregular / erratic** | No | No | Irregular | **Not AC (not periodic)** |

---

## Worked Examples

### Example 1: Extracting Peak Value, Peak-to-Peak Value, and Frequency

An alternating current in a circuit is given by:

$$
I = 4 \sin(100\pi t)\text{ A}
$$

Find: (a) the peak value, (b) the peak-to-peak value, (c) the angular frequency, (d) the frequency, and (e) the periodic time.

**Idea / Strategy:** Compare the given equation directly with the standard form $I = I_0 \sin(\omega t)$ to read off $I_0$ and $\omega$, then use $\omega = 2\pi f$ and $T = \frac{1}{f}$.

**Step 1: Identify $I_0$ and $\omega$.**
Comparing $I = 4 \sin(100\pi t)$ with $I = I_0 \sin(\omega t)$:

$$
I_0 = 4\text{ A}
$$

$$
\omega = 100\pi\text{ rad/s}
$$

**Step 2: Calculate the peak-to-peak value.**

$$
\text{Peak-to-peak value} = 2I_0 = 2 \times 4 = 8\text{ A}
$$

**Step 3: Calculate the frequency $f$ and periodic time $T$.**
Using $\omega = 2\pi f$:

$$
f = \frac{\omega}{2\pi} = \frac{100\pi}{2\pi} = 50\text{ Hz}
$$

And the periodic time is:

$$
T = \frac{1}{f} = \frac{1}{50}\text{ s} = 0.02\text{ s} = 20\text{ ms}
$$

---

### Example 2: Finding Instantaneous Voltage at a Given Time

An alternating EMF is given by $E = 20 \sin(100\pi t)\text{ V}$. Calculate the instantaneous value of $E$ at $t = \frac{1}{600}\text{ s}$.

**Idea / Strategy:** Substitute the given time $t$ directly into the instantaneous EMF equation and evaluate the sine of the resulting angle in radians.

**Step 1: Substitute $t = \frac{1}{600}\text{ s}$ into $E = 20 \sin(100\pi t)$.**

$$
E = 20 \sin\left(100\pi \times \frac{1}{600}\right)
$$

**Step 2: Simplify the angle inside the sine function.**

$$
E = 20 \sin\left(\frac{\pi}{6}\right)
$$

**Step 3: Evaluate $\sin\left(\frac{\pi}{6}\right) = \frac{1}{2}$.**

$$
E = 20 \times \frac{1}{2} = 10\text{ V}
$$

---

### Example 3: Cosine Waveform and Instantaneous Value

An alternating current is described by $I = 12 \cos(120\pi t)\text{ A}$ (matching the $60\text{ Hz}$ US mains frequency). Find (a) the instantaneous current at $t = 0$, and (b) the earliest positive time $t$ at which the current becomes zero.

**Idea / Strategy:** Use the cosine equation $I = I_0 \cos(\omega t)$ and recall that $\cos(0) = 1$ while $\cos\left(\frac{\pi}{2}\right) = 0$.

**Step 1: Find the instantaneous current at $t = 0$.**

$$
I(0) = 12 \cos(0) = 12 \times 1 = 12\text{ A}
$$

**Step 2: Find the earliest positive time when $I = 0$.**
Set $12 \cos(120\pi t) = 0$, which means $\cos(120\pi t) = 0$. The smallest positive angle where cosine is zero is $\frac{\pi}{2}$:

$$
120\pi t = \frac{\pi}{2}
$$

$$
t = \frac{\pi}{2 \times 120\pi} = \frac{1}{240}\text{ s}
$$

Notice that since $f = \frac{120\pi}{2\pi} = 60\text{ Hz}$, the time period is $T = \frac{1}{60}\text{ s}$, and $t = \frac{1}{240}\text{ s} = \frac{T}{4}$, which matches our table for the cosine waveform.

---

### Example 4: Time to Reach a Specific Instantaneous Value

A $50\text{ Hz}$ sinusoidal alternating current $I = I_0 \sin(\omega t)$ starts from zero at $t = 0$. Find the time required for it to reach $\frac{I_0}{\sqrt{2}}$ for the first time.

**Idea / Strategy:** Set $I = \frac{I_0}{\sqrt{2}}$ in $I = I_0 \sin(\omega t)$, solve for the phase angle $\omega t$, and convert that angle to time using $\omega = \frac{2\pi}{T} = 2\pi f$.

**Step 1: Set up the equation.**

$$
\frac{I_0}{\sqrt{2}} = I_0 \sin(\omega t)
$$

$$
\sin(\omega t) = \frac{1}{\sqrt{2}}
$$

**Step 2: Solve for $\omega t$.**
The smallest positive angle whose sine is $\frac{1}{\sqrt{2}}$ is $\frac{\pi}{4}$ radians:

$$
\omega t = \frac{\pi}{4}
$$

**Step 3: Substitute $\omega = 2\pi f$ with $f = 50\text{ Hz}$.**

$$
(2\pi \times 50) t = \frac{\pi}{4}
$$

$$
t = \frac{\pi}{4 \times 100\pi} = \frac{1}{400}\text{ s} = 2.5\text{ ms}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Instantaneous current (sine)** | $I = I_0 \sin(\omega t)$ | Current at time $t$ starting from $0$; Ampere ($\text{A}$) |
| **Instantaneous current (cosine)** | $I = I_0 \cos(\omega t)$ | Current at time $t$ starting from $+I_0$; Ampere ($\text{A}$) |
| **Peak-to-peak value** | $I_{\text{p-p}} = 2I_0$ | Total swing from $-I_0$ to $+I_0$; Ampere ($\text{A}$) |
| **Periodic time** | $T = \frac{1}{f} = \frac{2\pi}{\omega}$ | Time for one complete cycle; second ($\text{s}$) |
| **Frequency** | $f = \frac{1}{T} = \frac{\omega}{2\pi}$ | Cycles per second; Hertz ($\text{Hz}$) |
| **Angular frequency** | $\omega = \frac{2\pi}{T} = 2\pi f$ | Rate of change of phase; $\text{rad/s}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing frequency $f$ with angular frequency $\omega$:**
   - **Wrong:** Reading $I = 10 \sin(100\pi t)$ and writing $f = 100\pi\text{ Hz}$ or $f = 100\text{ Hz}$.
   - **Right:** The coefficient of $t$ inside $\sin(\omega t)$ is always $\omega$ ($\text{rad/s}$). Divide by $2\pi$ to get frequency: $f = \frac{100\pi}{2\pi} = 50\text{ Hz}$.

2. **Treating any time-varying graph as AC:**
   - **Wrong:** Calling a pulsating positive-only wave (like a half-wave or full-wave rectified current) an alternating current simply because its magnitude changes.
   - **Right:** Magnitude variation alone is not enough. If the direction never reverses (the curve never crosses the $t$-axis into negative values), it is **not AC**.

3. **Using degrees instead of radians in $\omega t$:**
   - **Wrong:** Evaluating $\sin(100\pi \times \frac{1}{600}) = \sin(\frac{\pi}{6})$ as $\sin(0.5236^\circ)$.
   - **Right:** Because $\omega = 2\pi f$ is in radians per second, $\omega t$ is always in **radians**. Thus $\frac{\pi}{6}\text{ rad} = 30^\circ$, so $\sin\left(\frac{\pi}{6}\right) = 0.5$.

4. **Confusing peak value $I_0$ with peak-to-peak value $2I_0$:**
   - **Wrong:** Reading a graph that swings from $-5\text{ A}$ to $+5\text{ A}$ and saying the peak value is $10\text{ A}$.
   - **Right:** The peak value (amplitude) is $I_0 = 5\text{ A}$, while $10\text{ A}$ is the **peak-to-peak value** ($2I_0$).

---

## Quick Check (Try It Yourself)

1. An alternating current is given by $I = 6 \cos(200\pi t)\text{ A}$. Find its peak-to-peak value, frequency $f$, and periodic time $T$.

<details>
<summary>Show Answer & Explanation</summary>

Comparing $I = 6 \cos(200\pi t)$ with $I = I_0 \cos(\omega t)$, we get $I_0 = 6\text{ A}$ and $\omega = 200\pi\text{ rad/s}$.

- **Peak-to-peak value:** $2I_0 = 2 \times 6 = 12\text{ A}$
- **Frequency:** $f = \frac{\omega}{2\pi} = \frac{200\pi}{2\pi} = 100\text{ Hz}$
- **Periodic time:** $T = \frac{1}{f} = \frac{1}{100}\text{ s} = 0.01\text{ s} = 10\text{ ms}$

</details>

2. A current varies with time as $I = 5 + 3 \sin(100\pi t)\text{ A}$. Is this a pure alternating current? Explain why or why not.

<details>
<summary>Show Answer & Explanation</summary>

No, this is **not** a pure alternating current. It is a **mixture of AC and DC** (a constant DC value of $5\text{ A}$ superimposed on an AC of amplitude $3\text{ A}$). Furthermore, since $\sin(100\pi t)$ lies between $-1$ and $+1$, the current $I$ always stays between $2\text{ A}$ and $8\text{ A}$ its direction never reverses.

</details>

3. What are the standard AC mains frequency and supply voltage in India, and how long does one half cycle take?

<details>
<summary>Show Answer & Explanation</summary>

In India, the standard AC supply has frequency $f = 50\text{ Hz}$ and supply voltage $220\text{ V}$.

The full time period is:

$$
T = \frac{1}{f} = \frac{1}{50}\text{ s} = 0.02\text{ s} = 20\text{ ms}
$$

Therefore, one half cycle takes:

$$
\frac{T}{2} = \frac{20\text{ ms}}{2} = 10\text{ ms}
$$

</details>

