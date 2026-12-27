## Introduction

Imagine standing on a quiet sidewalk as an ambulance races toward you with its siren wailing. As it approaches, the pitch sounds noticeably higher; the moment it passes and speeds away, the pitch drops. Light, just like sound, travels as a wave and when a light source and an observer move relative to one another, the observed frequency and wavelength of light shift in an analogous way.

Why does this matter? In astronomy, we cannot send a speedometer to a distant star or galaxy. Instead, the **Doppler effect of light** lets us measure how fast stars and galaxies are moving toward or away from Earth simply by examining the shift in their spectral lines. Closer to home, the same principle powers **RADAR** speed tracking, satellite monitoring, and medical imaging techniques like **echocardiograms** and **sonography**.

**Prerequisites:** Before starting this lesson, you should be familiar with:
- The wave relation $c = f \lambda$, where $c = 3 \times 10^8 \text{ m/s}$ is the speed of light in vacuum, $f$ is frequency, and $\lambda$ is wavelength.
- The visible spectrum order (from shorter-wavelength **violet** light to longer-wavelength **red** light).
- Basic binomial approximation for small quantities: $(1 + x)^n \approx 1 + nx$ when $|x| \ll 1$.

---

## Definition of the Doppler Effect of Light

The **Doppler effect of light** is the phenomenon of an apparent change in the frequency (or wavelength) of light due to relative motion between the source of light and the observer.

![Diagram showing spherical wavefronts compressed in front of a moving source and stretched behind it](assets/doppler-wavefronts-svg.webp)
*Figure: Wavefronts emitted by a moving source: compressed ahead of the motion (higher frequency, shorter wavelength) and stretched behind (lower frequency, longer wavelength).*

Unlike sound waves, which require a material medium (like air) to propagate, light is an electromagnetic wave that travels through vacuum at the universal speed $c$. Therefore, the Doppler shift for light depends only on the **relative velocity** $v$ between the source and the observer, not on who is moving through a medium.

- If the source and observer are moving **closer together**, wave crests arrive more frequently: apparent frequency increases ($f' > f$) and apparent wavelength decreases ($\lambda' < \lambda$).
- If the source and observer are moving **farther apart**, wave crests arrive less frequently: apparent frequency decreases ($f' < f$) and apparent wavelength increases ($\lambda' > \lambda$).

---

## Source Moving Towards a Stationary Observer (Violet Shift)

**Intuition:** When a light source moves toward a stationary observer at speed $v$, each successive wave crest is emitted from a position closer to the observer than the previous one. This compresses the distance between consecutive wavefronts in front of the source, causing the observer to measure a shorter wavelength and a higher frequency.

Let $f$ be the actual frequency, $\lambda$ be the actual wavelength, $f'$ be the apparent (observed) frequency, $\lambda'$ be the apparent wavelength, $v$ be the speed of the source with respect to the stationary observer, and $c$ be the speed of light.

### Exact Relativistic Formulas (Source Approaching)

Because light travels at speed $c$ and relativistic time dilation affects moving sources, the exact formulas for a source moving toward a stationary observer are:

$$
f' = f \sqrt{\frac{1 + \frac{v}{c}}{1 - \frac{v}{c}}}
$$

$$
\lambda' = \lambda \sqrt{\frac{1 - \frac{v}{c}}{1 + \frac{v}{c}}}
$$

Here, $f' > f$ and $\lambda' < \lambda$.

### Low-Speed Approximation ($v \ll c$)

In most astronomical and everyday situations, the source speed $v$ is much smaller than the speed of light ($v \ll c$, so $\frac{v}{c} \ll 1$). Let us derive the simplified formulas step by step using the binomial approximation $(1 + x)^n \approx 1 + nx$ for $|x| \ll 1$:

1. Rewrite the exact frequency formula in exponent form:

$$
f' = f \left(1 + \frac{v}{c}\right)^{1/2} \left(1 - \frac{v}{c}\right)^{-1/2}
$$

2. Apply the binomial approximation to each factor:

$$
\left(1 + \frac{v}{c}\right)^{1/2} \approx 1 + \frac{v}{2c}, \qquad \left(1 - \frac{v}{c}\right)^{-1/2} \approx 1 + \frac{v}{2c}
$$

3. Multiply the two factors and drop the tiny $\left(\frac{v}{2c}\right)^2$ term:

$$
f' \approx f \left(1 + \frac{v}{2c}\right)\left(1 + \frac{v}{2c}\right) \approx f \left(1 + \frac{v}{c}\right)
$$

4. By the exact same steps for wavelength $\lambda' = \lambda \left(1 - \frac{v}{c}\right)^{1/2} \left(1 + \frac{v}{c}\right)^{-1/2}$:

$$
\lambda' \approx \lambda \left(1 - \frac{v}{c}\right)
$$

Because $\lambda' < \lambda$, the spectrum of radiation from the light source shifts toward the shorter-wavelength **violet** end of the visible spectrum. This is called **violet shift** (or blueshift).

- **Doppler's shift (magnitude of wavelength change):**

$$
\Delta \lambda = \lambda - \lambda' = \lambda \frac{v}{c}
$$

- **Fractional decrease in wavelength:**

$$
\frac{\Delta \lambda}{\lambda} = \frac{v}{c}
$$

---

## Source Moving Away from a Stationary Observer (Red Shift)

**Intuition:** When a light source moves away from a stationary observer at speed $v$, each successive wave crest is emitted from farther away. The wavefronts are stretched out behind the source, so the observer measures a longer wavelength and a lower frequency.

![Diagram comparing redshift for a receding light source and blueshift for an approaching light source](assets/redshift-blueshift-svg.webp)
*Figure: Doppler shift of light: a receding source shifts spectral lines toward the red end (longer wavelength), while an approaching source shifts them toward the blue/violet end (shorter wavelength).*

### Exact Relativistic Formulas (Source Receding)

For a source moving away from a stationary observer, $f' < f$ and $\lambda' > \lambda$:

$$
f' = f \sqrt{\frac{1 - \frac{v}{c}}{1 + \frac{v}{c}}}
$$

$$
\lambda' = \lambda \sqrt{\frac{1 + \frac{v}{c}}{1 - \frac{v}{c}}}
$$

### Low-Speed Approximation ($v \ll c$)

Applying the binomial approximation $(1 \pm \frac{v}{c})^{\pm 1/2} \approx 1 \pm \frac{v}{2c}$ just as before, we obtain:

1. **Apparent frequency:**

$$
f' = f \left(1 - \frac{v}{c}\right)
$$

2. **Apparent wavelength:**

$$
\lambda' = \lambda \left(1 + \frac{v}{c}\right)
$$

Because $\lambda' > \lambda$, the spectrum of radiation from the light source shifts toward the longer-wavelength **red** end of the visible spectrum. This is called **red shift**.

- **Doppler's shift:**

$$
\Delta \lambda = \lambda' - \lambda = \lambda \frac{v}{c}
$$

- **Fractional increase in wavelength:**

$$
\frac{\Delta \lambda}{\lambda} = \frac{v}{c}
$$

---

## Doppler Broadening of Spectral Lines

**Intuition:** If you look at light emitted by a hot gas inside a discharge tube, the glowing atoms are not sitting still they are zipping around randomly in all directions due to thermal motion. Some atoms happen to move toward the detector (producing a slight violet shift), while others move away (producing a slight red shift).

As a result, a spectral line that would ideally appear at a single sharp frequency $f$ and wavelength $\lambda$ is instead smeared out over a continuous range:

$$
\pm \Delta f = \pm \frac{v}{c} f, \qquad \pm \Delta \lambda = \pm \frac{v}{c} \lambda
$$

This spreads the spectral line out by a total width of $2\Delta \lambda$, a phenomenon called **Doppler broadening**.

Since the typical thermal speed $v$ of gas atoms increases with temperature as $v \propto \sqrt{T}$ (where $T$ is the absolute temperature in Kelvin), the Doppler broadening $2\Delta \lambda$ is also proportional to $\sqrt{T}$:

$$
\text{Line width } (2\Delta \lambda) \propto v \propto \sqrt{T}
$$

---

## Radar Doppler Effect

**Intuition:** **Radar** is a system for locating distant objects by means of reflected radio waves (usually of microwave frequencies), widely used for navigation and guidance of aircraft, ships, and other moving targets. Radar uses the Doppler effect to distinguish between stationary and moving targets by measuring the change in frequency between the transmitted wave and the received echo.

Why is there a factor of $2$ in radar? Because the wave undergoes **reflection**:
1. First, the moving target acts as a moving observer receiving the transmitted radar wave (one Doppler shift).
2. Second, the target reflects the wave back, acting as a moving source emitting toward the stationary radar station (a second Doppler shift of the same sign).

For a target moving at speed $v$ ($v \ll c$):

- **Approaching target:**

$$
\Delta f = \frac{2v}{c} f
$$

- **Receding target:**

$$
\Delta f = -\frac{2v}{c} f
$$

Here, the minus sign indicates a decrease in frequency.

---

## Applications of the Doppler Effect

The Doppler effect is used across physics, astronomy, engineering, and medicine:

| Field | Application | How It Works |
| :--- | :--- | :--- |
| Navigation & Defense | Speed of moving bodies (aeroplanes, submarines) in RADAR and SONAR | Measures frequency shift of reflected radio or sound waves |
| Astronomy | Velocities of stars and galaxies | Measures spectral red shift or violet shift of starlight |
| Solar Physics | Rotational motion of the Sun | Compares shifts from the approaching and receding limbs of the Sun |
| Spectroscopy | Width of spectral lines | Explains thermal Doppler broadening in glowing gases |
| Space Technology | Tracking of satellites | Monitors Doppler shift of radio signals from orbiting satellites |
| Medical Sciences | Echocardiogram and sonography | Measures blood flow and heart motion using reflected waves |

---

## Worked Examples

### Example 1: Star Moving Towards Earth

A star is moving towards the Earth with a speed of $4.5 \times 10^6 \text{ m/s}$. If the true wavelength of a certain line in the spectrum received from the star is $5890 \text{ \AA}$, find its apparent wavelength (take $c = 3 \times 10^8 \text{ m/s}$).

**Idea / Strategy:** Since the star is moving *towards* Earth and $v \ll c$, the apparent wavelength decreases (violet shift). Use the low-speed approximation $\lambda' = \lambda \left(1 - \frac{v}{c}\right)$.

**Step 1:** Identify the given values.
- $v = 4.5 \times 10^6 \text{ m/s}$
- $\lambda = 5890 \text{ \AA}$
- $c = 3 \times 10^8 \text{ m/s}$

**Step 2:** Substitute into the approaching-source formula:

$$
\lambda' = \lambda \left(1 - \frac{v}{c}\right) = 5890 \left(1 - \frac{4.5 \times 10^6}{3 \times 10^8}\right)
$$

**Step 3:** Compute the ratio $\frac{v}{c}$ and simplify:

$$
\frac{4.5 \times 10^6}{3 \times 10^8} = 1.5 \times 10^{-2} = 0.015
$$

$$
\lambda' = 5890 (1 - 0.015) = 5890 \times 0.985 \approx 5802 \text{ \AA}
$$

**Answer:** The apparent wavelength is about $5802 \text{ \AA}$.

---

### Example 2: Finding Star Speed from Wavelength Shift

Light coming from a star is observed to have a wavelength of $3737 \text{ \AA}$, while its real wavelength is $3700 \text{ \AA}$. Find the speed of the star relative to the Earth (take $c = 3 \times 10^8 \text{ m/s}$).

**Idea / Strategy:** Compare $\lambda'$ and $\lambda$ to find $\Delta \lambda$, then use $\Delta \lambda = \lambda \frac{v}{c}$ to solve for $v$.

**Step 1:** Compute the Doppler shift $\Delta \lambda$:

$$
\Delta \lambda = \lambda' - \lambda = 3737 \text{ \AA} - 3700 \text{ \AA} = 37 \text{ \AA}
$$

**Step 2:** Apply the Doppler shift formula $\Delta \lambda = \lambda \frac{v}{c}$:

$$
37 = 3700 \times \frac{v}{3 \times 10^8}
$$

**Step 3:** Solve for $v$:

$$
v = \frac{37}{3700} \times 3 \times 10^8 = 0.01 \times 3 \times 10^8 = 3 \times 10^6 \text{ m/s}
$$

**Answer:** The speed of the star relative to Earth is $3 \times 10^6 \text{ m/s}$ (moving away, since $\lambda' > \lambda$).

---

### Example 3: Constellation Virgo Percentage Wavelength Increase

Light from the constellation Virgo is observed to increase in wavelength by $0.4\%$. Find the velocity and direction of the constellation with respect to Earth (take $c = 3 \times 10^8 \text{ m/s}$).

**Idea / Strategy:** An *increase* in wavelength means red shift, so the constellation is moving away. Use the fractional shift formula $\frac{\Delta \lambda}{\lambda} = \frac{v}{c}$.

**Step 1:** Convert the percentage increase into a fractional change:

$$
\frac{\Delta \lambda}{\lambda} = \frac{0.4}{100} = 0.004
$$

**Step 2:** Set $\frac{\Delta \lambda}{\lambda} = \frac{v}{c}$ and solve for $v$:

$$
\frac{0.4}{100} = \frac{v}{3 \times 10^8}
$$

$$
v = 0.004 \times 3 \times 10^8 = 1.2 \times 10^6 \text{ m/s}
$$

**Step 3:** Determine the direction of motion. Since the wavelength is increasing ($\lambda' > \lambda$), the constellation is **moving away** from Earth.

**Answer:** The constellation Virgo is moving away with a velocity of $1.2 \times 10^6 \text{ m/s}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Exact frequency (approaching) | $f' = f \sqrt{\frac{1 + v/c}{1 - v/c}}$ | Apparent frequency in Hz; $f' > f$ |
| Exact wavelength (approaching) | $\lambda' = \lambda \sqrt{\frac{1 - v/c}{1 + v/c}}$ | Apparent wavelength in m or $\text{\AA}$; $\lambda' < \lambda$ |
| Exact frequency (receding) | $f' = f \sqrt{\frac{1 - v/c}{1 + v/c}}$ | Apparent frequency in Hz; $f' < f$ |
| Exact wavelength (receding) | $\lambda' = \lambda \sqrt{\frac{1 + v/c}{1 - v/c}}$ | Apparent wavelength in m or $\text{\AA}$; $\lambda' > \lambda$ |
| Low-speed frequency ($v \ll c$) | $f' = f \left(1 \pm \frac{v}{c}\right)$ | $+$ for approaching, $-$ for receding |
| Low-speed wavelength ($v \ll c$) | $\lambda' = \lambda \left(1 \mp \frac{v}{c}\right)$ | $-$ for approaching (violet shift), $+$ for receding (red shift) |
| Fractional Doppler shift | $\frac{\Delta \lambda}{\lambda} = \frac{v}{c}$ | Dimensionless ratio ($v \ll c$) |
| Doppler broadening | $2\Delta \lambda = 2 \frac{v}{c} \lambda \propto \sqrt{T}$ | Spectral line width; $T$ in Kelvin |
| Radar Doppler shift | $\Delta f = \pm \frac{2v}{c} f$ | Factor of $2$ due to reflection; $+$ approaching, $-$ receding |

---

## Common Mistakes and JEE Traps

1. **Forgetting the factor of $2$ in Radar problems:**
   - **Wrong:** Using $\Delta f = \frac{v}{c} f$ for a radar signal bouncing off a moving airplane.
   - **Right:** Always use $\Delta f = \pm \frac{2v}{c} f$ for reflected waves (RADAR/SONAR), because the wave is shifted once upon hitting the moving target and a second time upon reflection back to the detector.

2. **Confusing Red Shift and Violet Shift directions:**
   - **Wrong:** Thinking an increase in wavelength means the star is approaching.
   - **Right:** Wavelength $\lambda$ and frequency $f$ are inversely related ($c = f\lambda$). Longer wavelength ($\lambda' > \lambda$) means **red shift** (source moving **away**); shorter wavelength ($\lambda' < \lambda$) means **violet shift** (source moving **towards**).

3. **Using the low-speed approximation when $v$ is comparable to $c$:**
   - **Wrong:** Using $f' = f(1 + v/c)$ when $v = 0.5c$ or $0.6c$.
   - **Right:** Whenever $v$ is a significant fraction of $c$, you must use the exact relativistic square-root formula $f' = f \sqrt{\frac{1 \pm v/c}{1 \mp v/c}}$.

---

## Quick Check (Try It Yourself)

1. A distant galaxy shows a red shift in its hydrogen spectral line: the real wavelength is $6560 \text{ \AA}$, and the observed wavelength is $6625.6 \text{ \AA}$. Is the galaxy moving towards or away from Earth, and at what speed? (Take $c = 3 \times 10^8 \text{ m/s}$.)

<details>
<summary>Show Answer & Explanation</summary>

Since the observed wavelength is greater than the real wavelength ($\lambda' > \lambda$), this is a **red shift**, so the galaxy is moving **away** from Earth.

$$
\Delta \lambda = 6625.6 - 6560 = 65.6 \text{ \AA}
$$

Using $\frac{\Delta \lambda}{\lambda} = \frac{v}{c}$:

$$
v = c \frac{\Delta \lambda}{\lambda} = 3 \times 10^8 \times \frac{65.6}{6560} = 3 \times 10^8 \times 0.01 = 3 \times 10^6 \text{ m/s}
$$

</details>

2. A police radar operates at a frequency of $1.5 \times 10^{10} \text{ Hz}$ and detects a car approaching at $30 \text{ m/s}$. What is the magnitude of the frequency shift $\Delta f$ measured by the radar? (Take $c = 3 \times 10^8 \text{ m/s}$.)

<details>
<summary>Show Answer & Explanation</summary>

Because the radar wave reflects off the moving car, we use the Radar Doppler formula with the factor of $2$:

$$
\Delta f = \frac{2v}{c} f = \frac{2 \times 30}{3 \times 10^8} \times 1.5 \times 10^{10} = 2 \times 10^{-7} \times 1.5 \times 10^{10} = 3000 \text{ Hz}
$$

</details>

3. If the absolute temperature of the gas in a discharge tube is increased from $300 \text{ K}$ to $1200 \text{ K}$, by what factor does the Doppler broadening ($2\Delta \lambda$) of its spectral lines change?

<details>
<summary>Show Answer & Explanation</summary>

Doppler broadening is proportional to the thermal speed $v$, which is proportional to $\sqrt{T}$:

$$
\frac{(2\Delta \lambda)_2}{(2\Delta \lambda)_1} = \sqrt{\frac{T_2}{T_1}} = \sqrt{\frac{1200}{300}} = \sqrt{4} = 2
$$

The Doppler broadening **doubles**.

</details>

