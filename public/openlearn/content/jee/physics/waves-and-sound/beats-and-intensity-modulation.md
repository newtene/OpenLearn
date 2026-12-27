## Introduction

Have you ever listened to two guitar strings that are *almost* in tune being plucked at the same time? Instead of hearing a steady, uniform tone, you hear a distinctive pulsing sound   a rhythmic "wah-wah-wah" where the volume swells up and fades down repeatedly. Piano tuners and musicians rely on this exact phenomenon: as they tighten or loosen a string, the pulsing slows down and finally disappears the moment the two pitches match perfectly.

In physics, this periodic rise and fall in sound intensity is called **beats**. Understanding beats connects the wave equation directly to what our ears actually perceive, and it is a favorite topic in JEE Physics because it combines superposition, trigonometry, temperature effects in air columns, and intensity-time graphs.

Before diving in, make sure you are comfortable with:
- The equation of a harmonic wave at a point, $y = A \sin(2\pi f t)$
- The principle of superposition ($y = y_1 + y_2$)
- The relationship between wave intensity and amplitude ($I \propto A^2$)

## What Are Beats?

When two sound waves of **nearly equal** (but not identical) frequencies travel in the same direction and overlap at a given point in space, their superposition causes the resultant intensity to increase and decrease periodically over time. This periodic waxing (swelling) and waning (fading) of sound at a fixed position is called **beats**.

Why must the frequencies be *nearly* equal? If the two frequencies are too far apart, the volume fluctuates too rapidly for the human ear to distinguish individual pulses; when they are close (typically differing by only a few hertz), each pulse is clearly audible.

## Derivation of Beat Period and Beat Frequency

There are two complementary ways to derive the beat period and beat frequency: a direct phase-difference argument (which works even when amplitudes are unequal) and a trigonometric superposition derivation (which reveals the exact waveform and envelope).

### Method 1: Phase Difference Between Two Waves

Suppose two waves of frequencies $f_1$ and $f_2$ (with $f_2 < f_1$) and amplitudes $A_1$ and $A_2$ meet at a fixed point in space (say $x = 0$). Their individual displacements at time $t$ are:

$$
y_1 = A_1 \sin(2\pi f_1 t)
$$

$$
y_2 = A_2 \sin(2\pi f_2 t)
$$

Because $f_1 > f_2$, the first wave advances in phase slightly faster than the second wave. Think of two runners on a circular track starting side by side: the faster runner gradually pulls ahead until they lap the slower runner and are side by side again.

If the two waves are in phase at some instant $t$ (constructive interference, giving resultant amplitude $A_1 + A_2$), they will next be in phase after one beat period $T$, at time $t + T$, when the phase of the faster wave has gained exactly $2\pi$ radians over the slower wave:

$$
2\pi f_1 (t + T) = 2\pi f_2 (t + T) + 2\pi
$$

Dividing both sides by $2\pi$:

$$
f_1 (t + T) = f_2 (t + T) + 1
$$

Since the waves were in phase at time $t$ (meaning $f_1 t = f_2 t$ up to an integer), the $t$ terms cancel, leaving:

$$
(f_1 - f_2) T = 1 \implies T = \frac{1}{f_1 - f_2}
$$

In general, whether $f_1 > f_2$ or $f_2 > f_1$, the **beat period** $T$ and **beat frequency** $f_b$ (number of beats per second) are:

$$
T = \frac{1}{|f_1 - f_2|}, \qquad f_b = \frac{1}{T} = |f_1 - f_2|
$$

Halfway between two consecutive constructive interferences, the phase difference is $\pi$ radians (destructive interference), where the resultant amplitude drops to $|A_1 - A_2|$. If $t_0$ is the time interval between a maximum (constructive) and the adjacent minimum (destructive), then:

$$
T = 2t_0 = \frac{1}{|f_1 - f_2|}
$$

## Trigonometric Superposition and Amplitude Modulation

To see the exact shape of the resulting wave, let us take the common case where both waves have the same amplitude $A$ at $x = 0$:

![Two equal-amplitude waves with a 5:6 frequency ratio summing to a beating wave](assets/wave-interference-beating.webp)
*Figure: Superposition of two equal-amplitude waves (red and green) with a 5:6 frequency ratio, showing constructive interference at the endpoints and midpoint and destructive interference in between.*

$$
y_1 = A \sin(2\pi f_1 t), \qquad y_2 = A \sin(2\pi f_2 t)
$$

By the principle of superposition, the resultant displacement is $y = y_1 + y_2$. Applying the sum-to-product identity $\sin C + \sin D = 2 \sin\left(\frac{C + D}{2}\right) \cos\left(\frac{C - D}{2}\right)$:

$$
y = A \sin(2\pi f_1 t) + A \sin(2\pi f_2 t)
$$

$$
y = 2A \cos\left(2\pi \frac{f_1 - f_2}{2} t\right) \sin\left(2\pi \frac{f_1 + f_2}{2} t\right)
$$

Defining the **modulation (amplitude) frequency** $f_A$ and the **average (carrier) frequency** $f_{av}$ as:

$$
f_A = \frac{|f_1 - f_2|}{2}, \qquad f_{av} = \frac{f_1 + f_2}{2}
$$

we can write the resultant wave compactly as:

$$
y = 2A \cos(2\pi f_A t) \sin(2\pi f_{av} t) = A_b \sin(2\pi f_{av} t)
$$

where the time-varying amplitude is:

$$
A_b = 2A \cos(2\pi f_A t)
$$

This equation has a clear physical meaning: the resultant wave behaves like a harmonic wave oscillating rapidly at the average frequency $f_{av}$, inside a slowly varying amplitude envelope $A_b$.

### Locating Intensity Maxima and Minima

Since sound intensity is proportional to the square of the amplitude ($I \propto A_b^2$), we have:

$$
I \propto 4A^2 \cos^2(2\pi f_A t)
$$

Notice why the beat frequency is $2f_A$ rather than $f_A$: intensity depends on $\cos^2(2\pi f_A t)$, so **both** $\cos(2\pi f_A t) = +1$ and $\cos(2\pi f_A t) = -1$ produce maximum intensity!

- **Maxima** ($I = I_{\max} \propto 4A^2$): occur when $\cos(2\pi f_A t) = \pm 1$, i.e., $2\pi f_A t = 0, \pi, 2\pi, 3\pi, \dots$, which gives:

$$
t = 0, \frac{1}{2f_A}, \frac{2}{2f_A}, \frac{3}{2f_A}, \dots
$$

- **Minima** ($I = 0$): occur when $\cos(2\pi f_A t) = 0$, i.e., $2\pi f_A t = \frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}, \dots$, which gives:

$$
t = \frac{1}{4f_A}, \frac{3}{4f_A}, \frac{5}{4f_A}, \dots
$$

The time interval between two consecutive maxima (or two consecutive minima) is:

$$
\Delta t = \frac{1}{2f_A}
$$

Therefore, the beat frequency is:

$$
f_b = \frac{1}{\Delta t} = 2f_A = |f_1 - f_2|
$$

## The Beat Envelope and Resultant Wave

Let us make this concrete with a specific example: suppose Wave 1 has amplitude $A$ and frequency $f_1 = 17\text{ Hz}$, and Wave 2 has amplitude $A$ and frequency $f_2 = 19\text{ Hz}$.

![Superposition of two sine waves of slightly different frequencies forming a beat envelope](assets/superposition-beat.webp)
*Figure: Two waves of slightly different frequencies (red and blue) interfere to produce a resultant wave (black) whose amplitude rises and falls periodically inside a beat envelope.*

- **Carrier frequency:** $f_{av} = \frac{17 + 19}{2} = 18\text{ Hz}$ (the resultant wave oscillates 18 times per second).
- **Amplitude modulation frequency:** $f_A = \frac{|17 - 19|}{2} = 1\text{ Hz}$ (the cosine envelope completes 1 full cycle per second).
- **Beat frequency:** $f_b = |17 - 19| = 2\text{ Hz}$ (in 1 second, the envelope reaches maximum magnitude $2A$ twice and drops to $0$ twice, producing **2 beats per second**).

| Quantity | Wave 1 | Wave 2 | Resultant Wave |
| :--- | :--- | :--- | :--- |
| Amplitude | $A$ | $A$ | Varies between $0$ and $2A$ |
| Frequency | $17\text{ Hz}$ | $19\text{ Hz}$ | Carrier $18\text{ Hz}$, Beats $2\text{ Hz}$ |
| Beat period |   |   | $T = 0.5\text{ s}$ |

## Progressive Worked Examples

### Example 1: Air Column and Tuning Fork at Changing Temperature

A column of air and a tuning fork produce $4$ beats per second when sounded together, with the tuning fork giving the lower note. The temperature of the air is $15^\circ\text{C}$. When the temperature falls to $10^\circ\text{C}$, the two produce $3$ beats per second. If the frequency of the tuning fork is $f$, find the value of $5f$.

**Idea / Strategy:** The wavelength $\lambda$ of the standing wave in the air column is fixed by the column's physical length, while the speed of sound in air varies with absolute temperature as $v \propto \sqrt{T_K}$. Because the tuning fork gives the lower note, the air column's frequency $\frac{v}{\lambda}$ is higher than $f$ at both temperatures.

**Step 1: Set up the beat equations at both temperatures.**
At $15^\circ\text{C}$ ($T_{15} = 273 + 15 = 288\text{ K}$), the air column frequency is higher than $f$ by $4\text{ Hz}$:

$$
\frac{v_{15}}{\lambda} - f = 4 \implies \frac{v_{15}}{\lambda} = f + 4
$$

At $10^\circ\text{C}$ ($T_{10} = 273 + 10 = 283\text{ K}$), the speed of sound decreases, so the air column frequency drops closer to $f$, giving $3\text{ beats/s}$:

$$
\frac{v_{10}}{\lambda} - f = 3 \implies \frac{v_{10}}{\lambda} = f + 3
$$

**Step 2: Take the ratio to eliminate $\lambda$.**

$$
\frac{v_{15}}{v_{10}} = \frac{f + 4}{f + 3}
$$

**Step 3: Relate the speed ratio to absolute temperature.**
Since $v \propto \sqrt{T_K}$:

$$
\frac{v_{15}}{v_{10}} = \sqrt{\frac{273 + 15}{273 + 10}} = \sqrt{\frac{288}{283}} = \left(1 + \frac{5}{283}\right)^{1/2}
$$

Because $\frac{5}{283} \ll 1$, apply the binomial approximation $(1 + x)^{1/2} \approx 1 + \frac{x}{2}$:

$$
\frac{v_{15}}{v_{10}} \approx 1 + \frac{5}{2 \times 283} = 1 + \frac{5}{566}
$$

**Step 4: Solve for $5f$.**
Equating the two expressions for $\frac{v_{15}}{v_{10}}$:

$$
1 + \frac{5}{566} = \frac{f + 4}{f + 3} = 1 + \frac{1}{f + 3}
$$

$$
\frac{5}{566} = \frac{1}{f + 3}
$$

$$
5(f + 3) = 566 \implies 5f + 15 = 566 \implies 5f = 551
$$

*(Thus $f = 110.2\text{ Hz}$, and $5f = 551$.)*

---

### Example 2: Intensity vs. Time and Threshold Detection

Two radio stations broadcast their programmes at the same amplitude $A$ and at slightly different frequencies $\omega_1$ and $\omega_2$ (in $\text{Hz}$), where $\omega_2 - \omega_1 = 10^3\text{ Hz}$. A detector receives both signals simultaneously, and it can only detect signals of intensity $I > 2A^2$.
(a) Find the time interval between successive maxima of the intensity of the signal received by the detector.
(b) Find the time $\Delta t$ for which the detector remains idle in each cycle of the intensity of the signal.

**Idea / Strategy:** Superpose the two equal-amplitude waves to express intensity $I$ as a $\cos^2$ function of time. Then find the period $T$ between maxima and solve $I = 2A^2$ to find the crossing times on the intensity-time curve.

**Step 1: Find the resultant wave and intensity as a function of time.**
At the detector ($x = 0$), with $f_1 = \omega_1$ and $f_2 = \omega_2$:

$$
y_1 = A \sin(2\pi \omega_1 t), \qquad y_2 = A \sin(2\pi \omega_2 t)
$$

Using $\sin C + \sin D = 2 \sin\left(\frac{C + D}{2}\right) \cos\left(\frac{C - D}{2}\right)$:

$$
y = y_1 + y_2 = 2A \cos\left(2\pi \frac{\omega_2 - \omega_1}{2} t\right) \sin\left(2\pi \frac{\omega_1 + \omega_2}{2} t\right)
$$

Writing $y = A' \sin\left(2\pi \frac{\omega_1 + \omega_2}{2} t\right)$ with $A' = 2A \cos(\pi(\omega_2 - \omega_1)t)$, the intensity is:

$$
I \propto (A')^2 = 4A^2 \cos^2(\pi(\omega_2 - \omega_1)t)
$$

**Step 2: Find the time interval between successive maxima.**
Intensity reaches its maximum ($4A^2$) when $\cos^2(\pi(\omega_2 - \omega_1)t) = 1$, i.e., $\cos(\pi(\omega_2 - \omega_1)t) = \pm 1$:

$$
\pi(\omega_2 - \omega_1)t = 0, \pi, 2\pi, \dots \implies t = 0, \frac{1}{\omega_2 - \omega_1}, \frac{2}{\omega_2 - \omega_1}, \dots
$$

The time interval between two consecutive maxima is:

$$
T = t_2 - t_1 = \frac{1}{\omega_2 - \omega_1} = \frac{1}{10^3} = 10^{-3}\text{ s}
$$

**Step 3: Find the idle time $\Delta t$ where $I \le 2A^2$.**
Set $I = 2A^2$:

$$
4A^2 \cos^2(\pi(\omega_2 - \omega_1)t) = 2A^2 \implies \cos(\pi(\omega_2 - \omega_1)t) = \pm \frac{1}{\sqrt{2}}
$$

This gives:

$$
\pi(\omega_2 - \omega_1)t = \frac{\pi}{4}, \frac{3\pi}{4}, \frac{5\pi}{4}, \dots
$$

$$
t = \frac{1}{4(\omega_2 - \omega_1)}, \frac{3}{4(\omega_2 - \omega_1)}, \frac{5}{4(\omega_2 - \omega_1)}, \dots
$$

The intensity vs. time curve starts at $4A^2$ at $t = 0$, drops below $2A^2$ at $t = \frac{1}{4} \times 10^{-3}\text{ s}$, hits $0$ at $t = \frac{1}{2} \times 10^{-3}\text{ s}$, and rises back to $2A^2$ at $t = \frac{3}{4} \times 10^{-3}\text{ s}$ before peaking again at $T = 10^{-3}\text{ s}$:

| Time $t$ (in $10^{-3}\text{ s}$) | $0$ | $\frac{1}{4}$ | $\frac{1}{2}$ | $\frac{3}{4}$ | $1$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Intensity $I$ | $4A^2$ | $2A^2$ | $0$ | $2A^2$ | $4A^2$ |

Therefore, the idle time in each cycle (for which $I \le 2A^2$) is:

$$
\Delta t = t_n - t_{n-1} = \frac{3}{4(\omega_2 - \omega_1)} - \frac{1}{4(\omega_2 - \omega_1)} = \frac{1}{2(\omega_2 - \omega_1)} = \frac{1}{2 \times 10^3} = 5 \times 10^{-4}\text{ s}
$$

---

### Example 3: Three Equal-Intensity Sources Sounded Together

Three sources of sound of equal intensities have frequencies $400\text{ Hz}$, $401\text{ Hz}$, and $402\text{ Hz}$. What is the beat frequency heard if all three are sounded simultaneously?

**Idea / Strategy:** Group the outer two frequencies ($400\text{ Hz}$ and $402\text{ Hz}$) first using the sum-to-product identity so that their carrier frequency matches the middle frequency ($401\text{ Hz}$). Then factor out $\sin(2\pi f t)$ to get a single modulated amplitude $A'$, and use calculus ($\frac{dI}{dt} = 0$) to locate all maxima and minima in one second.

**Step 1: Superpose the three waves.**
Because the intensities are equal, all three waves have the same amplitude $A$. Setting $f = 401\text{ Hz}$ at $x = 0$:

$$
y_1 = A \sin(2\pi(f - 1)t), \qquad y_2 = A \sin(2\pi f t), \qquad y_3 = A \sin(2\pi(f + 1)t)
$$

Adding $y_1 + y_3$ first:

$$
y_1 + y_3 = 2A \cos(2\pi t) \sin(2\pi f t)
$$

Now add $y_2$:

$$
y = 2A \cos(2\pi t) \sin(2\pi f t) + A \sin(2\pi f t) = A[1 + 2\cos(2\pi t)] \sin(2\pi f t)
$$

**Step 2: Write the resultant intensity $I(t)$.**
The modulated amplitude is $A' = A[1 + 2\cos(2\pi t)]$, so:

$$
I \propto (A')^2 = A^2 (1 + 2\cos(2\pi t))^2
$$

**Step 3: Find all maxima and minima using $\frac{dI}{dt} = 0$.**

$$
\frac{d}{dt}(1 + 2\cos(2\pi t))^2 = 2(1 + 2\cos(2\pi t))(-2\sin(2\pi t))(2\pi) = 0
$$

This gives two conditions:

1. **Minima ($1 + 2\cos(2\pi t) = 0$):**
   Here $\cos(2\pi t) = -\frac{1}{2}$, so:

   

$$
2\pi t = 2\pi n \pm \frac{2\pi}{3} \quad (n = 0, 1, 2, \dots)
$$

   

$$
t = \frac{1}{3}, \frac{2}{3}, \frac{4}{3}, \frac{5}{3}, \dots\text{ s}
$$

   At these instants, $I = 0$ (intensity is minimum).

2. **Maxima ($\sin(2\pi t) = 0$):**
   Here $2\pi t = n\pi$ ($n = 0, 1, 2, \dots$), giving:

   

$$
t = 0, \frac{1}{2}, 1, \frac{3}{2}, 2, \dots\text{ s}
$$

   Substituting these into $I \propto A^2(1 + 2\cos(2\pi t))^2$:
   - At $t = 0, 1, 2, \dots$ ($\cos(2\pi t) = +1$): $I \propto A^2(1 + 2)^2 = 9A^2$
   - At $t = \frac{1}{2}, \frac{3}{2}, \dots$ ($\cos(2\pi t) = -1$): $I \propto A^2(1 - 2)^2 = A^2$

**Step 4: Read the intensity-time behavior and beat frequency.**
Over two seconds, the intensity-time curve follows this pattern:

| Time $t$ (s) | $0$ | $\frac{1}{3}$ | $\frac{1}{2}$ | $\frac{2}{3}$ | $1$ | $\frac{4}{3}$ | $\frac{3}{2}$ | $\frac{5}{3}$ | $2$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\cos(2\pi t)$ | $+1$ | $-\frac{1}{2}$ | $-1$ | $-\frac{1}{2}$ | $+1$ | $-\frac{1}{2}$ | $-1$ | $-\frac{1}{2}$ | $+1$ |
| Intensity $I$ | $9A^2$ | $0$ | $A^2$ | $0$ | $9A^2$ | $0$ | $A^2$ | $0$ | $9A^2$ |

In each $1\text{ s}$ interval, there are **2 minima** ($t = \frac{1}{3}\text{ s}$ and $\frac{2}{3}\text{ s}$) and **2 maxima** of alternating heights ($9A^2$ and $A^2$). Therefore, the beat frequency heard is **$2\text{ Hz}$** ($2$ beats per second).

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Beat frequency | $f_b = \|f_1 - f_2\|$ | Number of beats per second ($\text{Hz}$ or $\text{s}^{-1}$) |
| Beat period | $T = \frac{1}{\|f_1 - f_2\|}$ | Time between two successive maxima or minima ($\text{s}$) |
| Carrier frequency | $f_{av} = \frac{f_1 + f_2}{2}$ | Frequency of the fast oscillation inside the envelope ($\text{Hz}$) |
| Modulation frequency | $f_A = \frac{\|f_1 - f_2\|}{2}$ | Frequency of the cosine amplitude envelope ($\text{Hz}$); $f_b = 2f_A$ |
| Resultant wave (equal $A$) | $y = 2A \cos(2\pi f_A t) \sin(2\pi f_{av} t)$ | Superposition of $A\sin(2\pi f_1 t)$ and $A\sin(2\pi f_2 t)$ ($\text{m}$) |
| Max & min amplitude | $A_{\max} = A_1 + A_2, \quad A_{\min} = \|A_1 - A_2\|$ | Resultant amplitude at constructive & destructive interference ($\text{m}$) |
| Idle time ($I \le 2A^2$) | $\Delta t = \frac{1}{2(\omega_2 - \omega_1)}$ | Duration per cycle where intensity of two equal-$A$ waves is $\le 2A^2$ ($\text{s}$) |

## Common Mistakes and JEE Traps

1. **Confusing the envelope frequency $f_A$ with the beat frequency $f_b$:**
   - **Wrong:** Reading $y = 2A\cos(2\pi f_A t)\sin(2\pi f_{av} t)$ and concluding the beat frequency is $f_A = \frac{|f_1 - f_2|}{2}$.
   - **Right:** Intensity depends on $A_b^2 \propto \cos^2(2\pi f_A t)$, which peaks twice per cosine cycle (at both $+1$ and $-1$). Thus $f_b = 2f_A = |f_1 - f_2|$.

2. **Assuming temperature changes the tuning fork's frequency instead of the air column's:**
   - **Wrong:** Treating $v/\lambda$ as constant and changing $f$ when air temperature changes.
   - **Right:** A tuning fork's frequency is nearly independent of small air temperature changes, whereas the air column's frequency $f_{\text{air}} = \frac{v}{\lambda}$ changes because $v \propto \sqrt{T_K}$.

3. **Guessing the beat frequency of three sources as $|f_3 - f_1|$ without checking all extrema:**
   - **Wrong:** Seeing $400, 401, 402\text{ Hz}$ and immediately claiming $f_b = 402 - 400 = 2\text{ Hz}$ by subtracting the highest and lowest frequencies (which fails if the intensities are unequal or the spacing is asymmetric), or claiming $1\text{ Hz}$.
   - **Right:** Always write $I(t)$ from superposition and count the actual maxima/minima per second. For three equal-intensity sources at $400, 401, 402\text{ Hz}$, $I \propto A^2(1 + 2\cos 2\pi t)^2$ produces alternating maxima ($9A^2$ and $A^2$) and two zero minima per second, giving $2\text{ Hz}$.

4. **Using $^\circ\text{C}$ instead of Kelvin in $v \propto \sqrt{T}$:**
   - **Wrong:** Writing $\frac{v_{15}}{v_{10}} = \sqrt{\frac{15}{10}}$.
   - **Right:** Always convert to Kelvin: $\frac{v_{15}}{v_{10}} = \sqrt{\frac{273 + 15}{273 + 10}} = \sqrt{\frac{288}{283}}$.

## Quick Check (Try It Yourself)

1. Two tuning forks of frequencies $256\text{ Hz}$ and $260\text{ Hz}$ are sounded together. What is the carrier frequency $f_{av}$, the modulation frequency $f_A$, and the time interval between a maximum and the very next minimum of sound intensity?

<details>
<summary>Show Answer & Explanation</summary>

The carrier frequency is:

$$f_{av} = \frac{256 + 260}{2} = 258\text{ Hz}$$

The modulation frequency is:

$$f_A = \frac{|260 - 256|}{2} = 2\text{ Hz}$$

The beat frequency is $f_b = |260 - 256| = 4\text{ Hz}$, so the beat period is $T = \frac{1}{4} = 0.25\text{ s}$. The time interval $t_0$ between a maximum and the adjacent minimum is half a beat period:

$$t_0 = \frac{T}{2} = \frac{0.25}{2} = 0.125\text{ s}$$

</details>

2. Two waves of equal amplitude $A$ and frequencies $500\text{ Hz}$ and $504\text{ Hz}$ interfere at a point. For how long in each beat cycle does the resultant intensity remain greater than $2A^2$?

<details>
<summary>Show Answer & Explanation</summary>

Here $\omega_2 - \omega_1 = 504 - 500 = 4\text{ Hz}$, so the beat period is:

$$T = \frac{1}{4} = 0.25\text{ s}$$

The time per cycle for which $I \le 2A^2$ is:

$$\Delta t = \frac{1}{2(\omega_2 - \omega_1)} = \frac{1}{2 \times 4} = 0.125\text{ s}$$

Therefore, the time for which $I > 2A^2$ in each cycle is:

$$T - \Delta t = 0.25 - 0.125 = 0.125\text{ s}$$

</details>

3. In a three-source setup with equal intensities at $300\text{ Hz}$, $301\text{ Hz}$, and $302\text{ Hz}$, what are the values of the two different intensity maxima (in terms of $A^2$) and at what times in the first second ($0 \le t < 1\text{ s}$) does the resultant intensity become zero?

<details>
<summary>Show Answer & Explanation</summary>

Following the superposition $I \propto A^2(1 + 2\cos(2\pi t))^2$:
- The two alternating maxima occur when $\sin(2\pi t) = 0$: at $t = 0\text{ s}$ ($\cos 2\pi t = +1$), $I_{\max,1} \propto 9A^2$; at $t = 0.5\text{ s}$ ($\cos 2\pi t = -1$), $I_{\max,2} \propto A^2$.
- Intensity is zero when $1 + 2\cos(2\pi t) = 0 \implies \cos(2\pi t) = -\frac{1}{2}$, which in $0 \le t < 1\text{ s}$ occurs at:

$$t = \frac{1}{3}\text{ s} \quad \text{and} \quad t = \frac{2}{3}\text{ s}$$

</details>

