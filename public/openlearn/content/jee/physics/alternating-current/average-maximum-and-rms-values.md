# Average, Maximum, and RMS Values of AC

## Introduction

When you plug a charger or a heater into a wall socket labeled $220\text{ V}$, $50\text{ Hz}$, the voltage at the terminals is not steady. Unlike direct current (DC) from a battery, alternating current (AC) and alternating voltage change continuously in magnitude and reverse direction periodically with time. Because the current is constantly oscillating, we cannot describe it with a single fixed number the way we do for DC. Instead, we use three key quantities: the **maximum (peak) value**, the **average (mean) value**, and the **root mean square (RMS) value**.

Think of driving in stop-and-go city traffic. Your speedometer needle swings up and down every second (**instantaneous value**), hits a highest speed on an open stretch (**maximum value**), and has an overall trip average (**mean value**). However, if you want to know how much fuel your engine burned or how much heat your brakes generated, a simple average of positive and negative velocities would cancel out to zero if you drove out and back! You need an effective measure tied to energy and in AC circuits, that role is played by the **RMS value**.

Before starting this lesson, you should be comfortable with:
- Basic trigonometry ($\sin\theta$, $\cos\theta$, and double-angle identities such as $\sin 2\theta = 2\sin\theta\cos\theta$ and $\sin^2\theta = \frac{1 - \cos 2\theta}{2}$).
- Basic definite integration of polynomial and trigonometric functions.
- The standard equation of sinusoidal AC: $I = I_0 \sin(\omega t)$ or $I = I_0 \cos(\omega t)$, where $\omega = \frac{2\pi}{T} = 2\pi f$.

---

## Average (Mean) Value of AC

For any symmetric alternating current (such as a sine wave or cosine wave), the positive half cycle and the negative half cycle have identical shapes with opposite signs. Over one complete cycle ($0$ to $T$), the total charge flowing in the forward direction is exactly canceled by the total charge flowing in the reverse direction. Therefore, the average value of a symmetric AC over a full cycle is **zero**.

To get a meaningful measure of charge transfer, we define the average value over a **half cycle** (either positive or negative).

> **Definition:** The **mean (average) value of AC** over any half cycle (positive or negative) is that value of DC which would send the same amount of charge through a circuit as is sent by the AC through the same circuit in the same time.

If a time-varying current $I(t)$ flows for a half cycle from $t = 0$ to $t = \frac{T}{2}$, the total charge transferred is $\int_0^{T/2} I \, dt$. Dividing by the duration $\int_0^{T/2} dt = \frac{T}{2}$ gives the general integral formula for the half-cycle average current:

$$
\langle I \rangle = \frac{\int_0^{T/2} I \, dt}{\int_0^{T/2} dt}
$$

### Derivation of Average Value for Sinusoidal AC

Consider a sinusoidal current $I = I_0 \sin(\omega t)$ over its positive half cycle from $t = 0$ to $t = \frac{T}{2}$.

Step 1: Substitute $I = I_0 \sin(\omega t)$ into the half-cycle average formula:

$$
I_{\text{av}} = \frac{\int_0^{T/2} I_0 \sin(\omega t) \, dt}{\int_0^{T/2} dt}
$$

Step 2: Evaluate the denominator, $\int_0^{T/2} dt = \frac{T}{2}$, and pull the constant $I_0$ out of the numerator:

$$
I_{\text{av}} = \frac{2 I_0}{T} \int_0^{T/2} \sin(\omega t) \, dt
$$

Step 3: Integrate $\sin(\omega t)$ with respect to $t$, using $\int \sin(\omega t) \, dt = -\frac{\cos(\omega t)}{\omega}$:

$$
I_{\text{av}} = \frac{2 I_0}{\omega T} \left[ -\cos(\omega t) \right]_0^{T/2}
$$

Step 4: Substitute $\omega T = 2\pi$ (since $\omega = \frac{2\pi}{T}$), so $\omega \cdot \frac{T}{2} = \pi$:

$$
I_{\text{av}} = \frac{2 I_0}{2\pi} \left[ -\cos(\pi) - (-\cos(0)) \right] = \frac{I_0}{\pi} \left[ -(-1) + 1 \right] = \frac{2 I_0}{\pi}
$$

Numerically, $\frac{2}{\pi} \approx 0.637$, so $I_{\text{av}} \approx 0.637 I_0$ for the positive half cycle. Over the negative half cycle (from $\frac{T}{2}$ to $T$), the integral gives $-\frac{2I_0}{\pi}$.

### Trigonometric Cycle Averages

When calculating averages and RMS values over a full cycle ($0$ to $2\pi$ in angle $\theta = \omega t$), several standard trigonometric averages appear repeatedly. Knowing them saves time and prevents integration mistakes:

- $\langle \sin\theta \rangle = \langle \sin 2\theta \rangle = 0$
- $\langle \cos\theta \rangle = \langle \cos 2\theta \rangle = 0$
- $\langle \sin\theta \cos\theta \rangle = 0$
- $\langle \sin^2\theta \rangle = \langle \cos^2\theta \rangle = \frac{1}{2}$

### Summary of Average Values for Sinusoidal AC

Because the full-cycle average of symmetric AC is zero, the average value is always specified for a half cycle (either positive or negative).

| Interval | Average Value of $I = I_0 \sin(\omega t)$ |
| :--- | :--- |
| Full cycle ($0$ to $T$) | $0$ |
| Positive ($+\text{ve}$) half cycle ($0$ to $T/2$) | $\frac{2I_0}{\pi}$ |
| Negative ($-\text{ve}$) half cycle ($T/2$ to $T$) | $-\frac{2I_0}{\pi}$ |

---

## Maximum (Peak) Value of AC

The **maximum value** (also called the **peak value** or **amplitude**, $I_0$) is the greatest magnitude reached by the alternating current in either direction during a cycle. Depending on how the current equation is written, you can find $I_{\max}$ directly without calculus.

Let $\theta = \omega t$ and assume $a, b > 0$:

1. **Single sine or cosine wave:** If $I = a \sin\theta$, the maximum value of $\sin\theta$ is $1$, so:

$$
I_{\max} = a
$$

2. **Sum of sine and cosine of the same frequency:** If $I = a \sin\theta + b \cos\theta$, we can combine the two orthogonal components into a single sinusoid of amplitude $\sqrt{a^2 + b^2}$, giving:

$$
I_{\max} = \sqrt{a^2 + b^2}
$$

3. **DC offset superimposed on AC:** If $I = a + b \sin\theta$ (with $a, b > 0$), the maximum occurs when $\sin\theta = +1$:

$$
I_{\max} = a + b
$$

4. **Squared sine wave:** If $I = a \sin^2\theta$ (with $a > 0$), the maximum value of $\sin^2\theta$ is $1$, so:

$$
I_{\max} = a
$$

---

## Root Mean Square (RMS) Value of AC

Since a symmetric AC has a full-cycle average of zero, we cannot use its full-cycle mean to measure its ability to deliver power or produce heat. Heating in a resistor $R$ depends on $I^2 R$, which is always positive regardless of whether the current flows forward or backward. This leads to the most important measure of AC in practical physics and electrical engineering: the **Root Mean Square (RMS) value**, also known as the **virtual value** or **apparent value**.

![Graph of a sinusoidal AC waveform versus phase angle with peak, peak-to-peak, and RMS levels marked](assets/sine-wave-peak-rms.webp)
*Figure: Sinusoidal AC waveform plotted against phase angle (0 to 360 degrees) showing the peak amplitude, peak-to-peak span, and the constant RMS level at 0.707 times the peak value.*

> **Definition:** The **RMS value of AC** is that value of DC which would produce the same heat in a given resistance in a given time as is produced by the alternating current when passed through the same resistance for the same time.

The name "Root Mean Square" tells you the exact order of operations:
1. **Square** the instantaneous current: $I^2$.
2. Take the **Mean** (average) over one complete time period $T$: $\frac{\int_0^T I^2 \, dt}{\int_0^T dt}$.
3. Take the square **Root**:

$$
I_{\text{rms}} = \sqrt{\frac{\int_0^T I^2 \, dt}{\int_0^T dt}}
$$

### Derivation of RMS Value for Sinusoidal AC

Let us find $I_{\text{rms}}$ for a sinusoidal current $I = I_0 \sin(\omega t)$ over one complete cycle ($0$ to $T$).

Step 1: Substitute $I = I_0 \sin(\omega t)$ into the RMS integral formula:

$$
I_{\text{rms}} = \sqrt{\frac{\int_0^T (I_0 \sin\omega t)^2 \, dt}{\int_0^T dt}} = \sqrt{\frac{I_0^2}{T} \int_0^T \sin^2(\omega t) \, dt}
$$

Step 2: Use the trigonometric identity $\sin^2(\omega t) = \frac{1 - \cos(2\omega t)}{2}$:

$$
I_{\text{rms}} = I_0 \sqrt{\frac{1}{T} \int_0^T \left( \frac{1 - \cos 2\omega t}{2} \right) dt}
$$

Step 3: Integrate term by term from $0$ to $T$:

$$
I_{\text{rms}} = I_0 \sqrt{\frac{1}{T} \left[ \frac{t}{2} - \frac{\sin 2\omega t}{4\omega} \right]_0^T}
$$

Step 4: Since $\omega T = 2\pi$, we have $\sin(2\omega T) = \sin(4\pi) = 0$ and $\sin(0) = 0$. The oscillatory term vanishes, leaving:

$$
I_{\text{rms}} = I_0 \sqrt{\frac{1}{T} \left( \frac{T}{2} \right)} = \frac{I_0}{\sqrt{2}}
$$

Numerically, $\frac{1}{\sqrt{2}} \approx 0.707$, so $I_{\text{rms}} \approx 0.707 I_0$.

### Practical Meaning: Meter Readings and Appliance Ratings

In practice, **if nothing is mentioned**, all values printed on electrical appliances (such as a $220\text{ V}$ bulb or heater), any given or unknown AC values in circuit problems, and the readings of AC ammeters and voltmeters are assumed to be **RMS values**. For example, the $220\text{ V}$ domestic supply in India has an RMS voltage of $220\text{ V}$, which means its peak voltage reaches $V_0 = 220\sqrt{2} \approx 311\text{ V}$.

---

## Comparing Common AC Expressions and Waveforms

### Common Sinusoidal Varieties

The table below summarizes three frequently tested AC current expressions. Notice that for all three of these symmetric sinusoidal forms, $\text{RMS} = \frac{\text{Peak value}}{\sqrt{2}}$.

| Current | Average (Full Cycle) | Peak | RMS | Angular Frequency |
| :--- | :--- | :--- | :--- | :--- |
| $I_1 = I_0 \sin(\omega t)$ | $0$ | $I_0$ | $\frac{I_0}{\sqrt{2}}$ | $\omega$ |
| $I_2 = I_0 \sin(\omega t)\cos(\omega t) = \frac{I_0}{2}\sin(2\omega t)$ | $0$ | $\frac{I_0}{2}$ | $\frac{I_0}{2\sqrt{2}}$ | $2\omega$ |
| $I_3 = I_0 \sin(\omega t) + I_0 \cos(\omega t)$ | $0$ | $\sqrt{2}\,I_0$ | $I_0$ | $\omega$ |

### Sinusoidal vs. Rectified Waveforms

When an AC signal passes through a rectifier, the negative half cycles are either blocked (**half-wave rectified**) or flipped to become positive (**full-wave rectified**). In a half-wave rectified wave, current flows only for half the cycle ($0$ to $\pi$) and is zero for the other half ($\pi$ to $2\pi$), so both its average and RMS values drop compared to a full-wave rectified wave.

![Three stacked voltage-versus-time plots comparing an AC sine wave, a half-wave rectified wave, and a full-wave rectified wave](assets/sinusoidal-half-full-rectification.webp)
*Figure: Voltage-versus-time plots over three cycles comparing an unrectified sinusoidal AC wave with half-wave rectified (negative half-cycles blocked) and full-wave rectified (negative half-cycles inverted) waveforms.*

| Nature of Waveform | RMS Value | Average or Mean Value |
| :--- | :--- | :--- |
| Sinusoidal | $\frac{I_0}{\sqrt{2}} = 0.707\,I_0$ | $\frac{2I_0}{\pi} = 0.637\,I_0$ (half cycle) |
| Half-wave rectified | $\frac{I_0}{2} = 0.5\,I_0$ | $\frac{I_0}{\pi} = 0.318\,I_0$ (full cycle) |
| Full-wave rectified | $\frac{I_0}{\sqrt{2}} = 0.707\,I_0$ | $\frac{2I_0}{\pi} = 0.637\,I_0$ (full cycle) |

---

## Worked Examples

### Example 1: Instantaneous Value of Alternating EMF

If $E = 20 \sin(100\pi t)\text{ V}$, calculate the instantaneous value of $E$ at $t = \frac{1}{600}\text{ s}$.

**Idea / Strategy:** Substitute the given time $t$ directly into the instantaneous EMF equation and evaluate the sine of the resulting angle in radians.

Step 1: Substitute $t = \frac{1}{600}\text{ s}$ into $E = 20 \sin(100\pi t)$:

$$
E = 20 \sin\left(100\pi \times \frac{1}{600}\right)
$$

Step 2: Simplify the angle inside the sine function:

$$
E = 20 \sin\left(\frac{\pi}{6}\right)
$$

Step 3: Use $\sin\left(\frac{\pi}{6}\right) = \frac{1}{2}$:

$$
E = 20 \times \frac{1}{2} = 10\text{ V}
$$

---

### Example 2: Time to Reach RMS Value from Zero

Find the time required for a $50\text{ Hz}$ alternating current to change its value from zero to its RMS value.

**Idea / Strategy:** Set the instantaneous current $I = I_0 \sin(\omega t)$ equal to $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$, solve for the phase angle $\omega t$, and convert the angle to time using $\omega = \frac{2\pi}{T}$ and $T = \frac{1}{f}$.

Step 1: Equate instantaneous current to the RMS value:

$$
I_0 \sin(\omega t) = \frac{I_0}{\sqrt{2}} \implies \sin(\omega t) = \frac{1}{\sqrt{2}}
$$

Step 2: Solve for the smallest positive phase angle $\omega t$:

$$
\omega t = \frac{\pi}{4}
$$

Step 3: Replace $\omega$ with $\frac{2\pi}{T}$:

$$
\left(\frac{2\pi}{T}\right) t = \frac{\pi}{4} \implies t = \frac{T}{8}
$$

Step 4: Since $f = 50\text{ Hz}$, the time period is $T = \frac{1}{50}\text{ s}$. Substitute this into $t = \frac{T}{8}$:

$$
t = \frac{1}{8 \times 50} = \frac{1}{400}\text{ s} = 2.5 \times 10^{-3}\text{ s} = 2.5\text{ ms}
$$

---

### Example 3: Average and RMS Values of a Linearly Varying Current

If $I = 2t\text{ A}$, calculate the average and RMS values of the current over the interval $t = 2\text{ s}$ to $t = 4\text{ s}$.

**Idea / Strategy:** Since $I = 2t$ is not sinusoidal, do not use the $\frac{2I_0}{\pi}$ or $\frac{I_0}{\sqrt{2}}$ shortcuts. Apply the general integral definitions for $\langle I \rangle$ and $I_{\text{rms}}$ directly over the limits $t = 2$ to $t = 4$.

Step 1: Calculate the average value $\langle I \rangle$:

$$
\langle I \rangle = \frac{\int_2^4 2t \, dt}{\int_2^4 dt} = \frac{\left[ t^2 \right]_2^4}{\left[ t \right]_2^4} = \frac{4^2 - 2^2}{4 - 2} = \frac{16 - 4}{2} = 6\text{ A}
$$

Step 2: Calculate the RMS value $I_{\text{rms}}$:

$$
I_{\text{rms}} = \sqrt{\frac{\int_2^4 (2t)^2 \, dt}{\int_2^4 dt}} = \sqrt{\frac{\int_2^4 4t^2 \, dt}{4 - 2}}
$$

Step 3: Evaluate the integral $\int_2^4 4t^2 \, dt = \frac{4}{3}\left[ t^3 \right]_2^4$:

$$
I_{\text{rms}} = \sqrt{\frac{4}{2 \times 3} \left( 4^3 - 2^3 \right)} = \sqrt{\frac{2}{3} (64 - 8)} = \sqrt{\frac{112}{3}} = 4\sqrt{\frac{7}{3}}\text{ A}
$$

---

### Example 4: Effective Current of Superimposed DC and AC

If a direct current of value $a\text{ A}$ is superimposed on an alternating current $I_{\text{AC}} = b \sin(\omega t)\text{ A}$ flowing through a wire, what is the effective (RMS) value of the resulting current in the circuit?

**Idea / Strategy:** Write the total instantaneous current as $I = a + b\sin(\omega t)$, then apply the RMS integral definition over one full cycle $T$ using the known cycle averages $\langle \sin\omega t \rangle = 0$ and $\langle \sin^2\omega t \rangle = \frac{1}{2}$.

Step 1: Write the instantaneous resulting current:

$$
I = I_{\text{DC}} + I_{\text{AC}} = a + b \sin(\omega t)
$$

Step 2: Apply the RMS formula over one complete period $T$:

$$
I_{\text{eff}} = \sqrt{\frac{1}{T} \int_0^T (a + b \sin\omega t)^2 \, dt} = \sqrt{\frac{1}{T} \int_0^T \left( a^2 + 2ab\sin\omega t + b^2\sin^2\omega t \right) dt}
$$

Step 3: Separate the integral into three terms and use $\frac{1}{T} \int_0^T \sin(\omega t)\,dt = 0$ and $\frac{1}{T} \int_0^T \sin^2(\omega t)\,dt = \frac{1}{2}$:

$$
I_{\text{eff}} = \sqrt{a^2 + 0 + \frac{b^2}{2}} = \sqrt{a^2 + \frac{b^2}{2}}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Half-cycle average current | $\langle I \rangle = \frac{\int_0^{T/2} I \, dt}{\int_0^{T/2} dt}$ | General mean over a half cycle ($\text{A}$) |
| Sinusoidal half-cycle average | $I_{\text{av}} = \pm \frac{2I_0}{\pi} \approx \pm 0.637\,I_0$ | Charge-equivalent DC value ($\text{A}$) |
| Maximum of $a\sin\theta + b\cos\theta$ | $I_{\max} = \sqrt{a^2 + b^2}$ | Peak value of combined sinusoids ($\text{A}$) |
| RMS current (general) | $I_{\text{rms}} = \sqrt{\frac{\int_0^T I^2 \, dt}{\int_0^T dt}}$ | Heat-equivalent DC value ($\text{A}$) |
| Sinusoidal RMS current | $I_{\text{rms}} = \frac{I_0}{\sqrt{2}} \approx 0.707\,I_0$ | Virtual / apparent value ($\text{A}$) |
| Half-wave rectified RMS / Avg | $I_{\text{rms}} = \frac{I_0}{2}$, $I_{\text{av}} = \frac{I_0}{\pi}$ | Peak $I_0$ for $0$ to $\pi$, zero for $\pi$ to $2\pi$ ($\text{A}$) |
| Full-wave rectified RMS / Avg | $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$, $I_{\text{av}} = \frac{2I_0}{\pi}$ | Both half cycles positive ($\text{A}$) |
| DC + AC effective current | $I_{\text{eff}} = \sqrt{a^2 + \frac{b^2}{2}}$ | $I = a + b\sin(\omega t)$ ($\text{A}$) |

---

## Common Mistakes and JEE Traps

1. **Using $\frac{I_0}{\sqrt{2}}$ for non-sinusoidal waveforms**
   - **Wrong:** Assuming $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$ for a linear current like $I = 2t$ or a half-wave rectified current.
   - **Right:** Only sinusoidal (and full-wave rectified sinusoidal) currents have $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$. For half-wave rectified current, $I_{\text{rms}} = \frac{I_0}{2}$; for arbitrary functions like $I = 2t$, you must integrate $\sqrt{\frac{\int I^2\,dt}{\int dt}}$.

2. **Confusing the peak value with the RMS value in problem statements**
   - **Wrong:** Treating $220\text{ V}$ in "a $220\text{ V}$ AC source" as the peak voltage $V_0$.
   - **Right:** Unless explicitly stated as peak/maximum, any AC voltage or current rating or meter reading is an **RMS** value, so $V_0 = \sqrt{2}\,V_{\text{rms}}$.

3. **Adding DC and AC RMS values arithmetically**
   - **Wrong:** Writing $I_{\text{eff}} = a + \frac{b}{\sqrt{2}}$ when a DC current $a$ is superimposed on an AC current $b\sin(\omega t)$.
   - **Right:** Powers ($I^2 R$) add, not currents, because the cross-term $2ab\sin(\omega t)$ averages to zero over a cycle. Thus $I_{\text{eff}} = \sqrt{a^2 + \frac{b^2}{2}}$.

4. **Using $\frac{2I_0}{\pi}$ for the full-cycle average of symmetric AC**
   - **Wrong:** Saying the average of $I = I_0\sin(\omega t)$ over a full cycle is $\frac{2I_0}{\pi}$.
   - **Right:** Over a full cycle, the average of symmetric sinusoidal AC is $0$. The value $\frac{2I_0}{\pi}$ is the average over a **half cycle** (or over a full cycle of a **full-wave rectified** wave).

---

## Quick Check (Try It Yourself)

1. A sinusoidal alternating current has a peak value of $10\sqrt{2}\text{ A}$. Find its RMS value and its average value over the positive half cycle.

<details>
<summary>Show Answer & Explanation</summary>

Given $I_0 = 10\sqrt{2}\text{ A}$:

- **RMS value:**

$$
I_{\text{rms}} = \frac{I_0}{\sqrt{2}} = \frac{10\sqrt{2}}{\sqrt{2}} = 10\text{ A}
$$

- **Positive half-cycle average value:**

$$
I_{\text{av}} = \frac{2I_0}{\pi} = \frac{2 \times 10\sqrt{2}}{\pi} = \frac{20\sqrt{2}}{\pi}\text{ A}
$$

</details>

2. Find the maximum value of the alternating current given by $I = 3\sin\theta + 4\cos\theta\text{ A}$.

<details>
<summary>Show Answer & Explanation</summary>

For a current of the form $I = a\sin\theta + b\cos\theta$, the maximum value is $I_{\max} = \sqrt{a^2 + b^2}$.

With $a = 3$ and $b = 4$:

$$
I_{\max} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5\text{ A}
$$

</details>

3. A half-wave rectified sinusoidal current has a peak value $I_0 = 10\text{ A}$. What are its RMS value and its average value over a full cycle?

<details>
<summary>Show Answer & Explanation</summary>

For a half-wave rectified sinusoidal waveform with peak $I_0 = 10\text{ A}$:

- **RMS value:**

$$
I_{\text{rms}} = \frac{I_0}{2} = \frac{10}{2} = 5\text{ A}
$$

- **Average value:**

$$
I_{\text{av}} = \frac{I_0}{\pi} = \frac{10}{\pi} \approx 3.18\text{ A}
$$

</details>

