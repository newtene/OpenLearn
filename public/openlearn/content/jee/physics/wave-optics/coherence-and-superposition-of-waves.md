## Introduction

Have you ever wondered why two identical flashlights pointed at the same wall never create dark and bright bands, whereas light passing through two tiny pinholes from a single lamp produces crisp, alternating bright and dark stripes? Or why a thin film of soap or oil shimmers with vivid rainbow colours in sunlight?

The answer lies in **coherence** and **superposition**. Think of two people jumping on a trampoline. If they jump in a completely random, uncoordinated rhythm, their motions sometimes add up and sometimes cancel out, changing every split second so fast that you only see an average bounce. If they jump in a locked, steady rhythm always matching each other's timing their combined motion can either double in height or cancel out completely in a stable, predictable pattern. Light waves behave the exact same way.

Before diving into this lesson, you should be comfortable with basic wave terminology: **wavelength** ($\lambda$), **angular frequency** ($\omega$), **wave number** ($k = \frac{2\pi}{\lambda}$), and basic trigonometry for sine and cosine functions.

## Coherence and Incoherence

When two light waves meet at a point in space, the way their crests and troughs align determines how bright that point looks. **Coherence** is the property of two waves having a definite, fixed phase relationship with each other over time and across space.

Why do two ordinary, independent light bulbs fail to produce a stationary interference pattern? In a conventional light source, light does not come out as one continuous, unbroken wave. Instead, it is emitted by a huge number of individual atoms, where each atom emits a short burst (pulse) of light lasting only about $1\text{ ns}$ ($10^{-9}\text{ s}$). Even if two atoms emit under identical conditions, waves from different atoms start with different, unrelated initial phases.

As a result, light from two independent conventional sources maintains a fixed phase relationship for only about $1\text{ ns}$. Any interference pattern formed would shift and scramble every billionth of a second. Because the human eye can only notice intensity changes that last at least one-tenth of a second ($0.1\text{ s}$), our eyes average out these rapid fluctuations completely. Instead of bright and dark fringes, we observe a **uniform intensity** across the screen equal to the simple sum of the two individual intensities:

$$
I = I_1 + I_2
$$

Sources that have no fixed phase relationship and cannot produce a stationary interference pattern are called **incoherent sources**.

## Methods of Obtaining Coherent Sources

Since two independent light sources are always incoherent, how do we create coherent waves in the laboratory? We take **a single source of light** and split its light into two beams. Because both beams originate from the same atomic emission, any random phase jump in one beam happens simultaneously in the other, keeping their phase difference constant.

```mermaid
flowchart TD
    A["Single Light Source"] --> B["Division of Wavefront (Narrow Source)"]
    A --> C["Division of Amplitude (Extended Source)"]
    B --> D["Imaginary coherent sources<br/>Fresnel's biprism, Lloyd's mirror, Young's double slit"]
    C --> E["Real coherent sources<br/>Newton's rings, Michelson's interferometer, thin films"]
```

### Division of Wavefront

In the **division of wavefront** method, a wavefront emitted by a **narrow source** is split into two parts using reflection, refraction, or diffraction. The two resulting coherent sources are **imaginary** (virtual) sources. Classic setups that use this method include:

![Diagram of Young's double-slit wavefront division showing incident plane waves passing through a single slit and then two slits to form interference fringes](assets/division-of-wavefront.webp)
*Figure: Division of a single wavefront at two slits creates two coherent sources that produce a stationary interference pattern on the screen.*

- **Fresnel's biprism** (splits a wavefront by refraction through two thin prisms joined at their bases)
- **Lloyd's mirror** (splits a wavefront by grazing reflection from a plane mirror)
- **Young's double slit** (splits a wavefront by diffraction through two narrow slits $S_1$ and $S_2$ illuminated by a single slit $S_0$)

### Division of Amplitude

In the **division of amplitude** method, the amplitude of a wave emitted by an **extended source** of light is split into two parts by **partial reflection** (typically $50\%$) and **partial refraction / transmission** (typically $50\%$) at a boundary. The two resulting coherent sources are **real**. Classic examples include:

![Schematic diagram of a Michelson interferometer showing a light source, beam splitter, two perpendicular mirrors, and detector](assets/michelson-interferometer.webp)
*Figure: Michelson's interferometer uses partial reflection and transmission at a beam splitter (division of amplitude) to produce two coherent beams that recombine.*

- **Newton's rings** (interference between light reflected from a curved lens surface and a flat glass plate)
- **Michelson's interferometer** (a beam splitter with a reflection coating divides light from source $S$ after lens $L$ into two perpendicular arms heading to mirrors $M_1$ and $M_2$, which then recombine so the two waves superimpose for the observer)
- **Colours in thin films** (partial reflection at the top and bottom surfaces of a thin film such as a soap bubble or oil slick)

The table below summarizes the key differences between the two methods:

| Feature | Division of Wavefront | Division of Amplitude |
| :--- | :--- | :--- |
| Type of primary source | Narrow source | Extended source |
| Physical mechanism | Reflection, refraction, or diffraction of parts of a wavefront | Partial reflection ($50\%$) and partial transmission ($50\%$) |
| Nature of coherent sources | Imaginary | Real |
| Examples | Fresnel's biprism, Lloyd's mirror, Young's double slit | Newton's rings, Michelson's interferometer, colours in thin films |

## Principle of Superposition

When two or more waves pass through the same point in space at the same time, they do not collide or bounce off one another they simply pass right through. The **principle of superposition** states that the net disturbance at that point is the sum of the disturbances each wave would produce on its own in the absence of the other waves.

Depending on the type of wave, "disturbance" means different physical quantities:

- For a **wave on a string**, it is the transverse **displacement**.
- For a **sound wave**, it is the **pressure change**.
- For an **electromagnetic wave** (including light), it is the **electric field** or **magnetic field**.

When two light waves travelling in almost the same direction superpose, they redistribute the light energy in the region of overlap, creating alternating bright and dark regions. This modification in the distribution of light intensity is called **interference**.

## Superposition of Two Sinusoidal Waves

Suppose two sinusoidal waves of the same frequency ($\omega$) arrive at a point $P$ with their displacements along the same line. Let their individual disturbances be:

$$
x_1(t) = a_1 \sin(\omega t)
$$

$$
x_2(t) = a_2 \sin(\omega t + \phi)
$$

Here, $a_1$ and $a_2$ are the amplitudes of the two waves, and $\phi$ is the phase difference between them. By the principle of superposition, the resultant disturbance is:

$$
x(t) = x_1(t) + x_2(t) = a_1 \sin(\omega t) + a_2 \sin(\omega t + \phi)
$$

Let us expand $\sin(\omega t + \phi) = \sin(\omega t)\cos\phi + \cos(\omega t)\sin\phi$ and group the $\sin(\omega t)$ and $\cos(\omega t)$ terms:

$$
x(t) = (a_1 + a_2 \cos\phi)\sin(\omega t) + (a_2 \sin\phi)\cos(\omega t)
$$

We can write this in the compact form $x(t) = A \sin(\omega t + \phi_0)$ by setting:

$$
A \cos\phi_0 = a_1 + a_2 \cos\phi
$$

$$
A \sin\phi_0 = a_2 \sin\phi
$$

Squaring and adding both equations gives the **resultant amplitude** $A$:

$$
A^2 = (a_1 + a_2 \cos\phi)^2 + (a_2 \sin\phi)^2 = a_1^2 + a_2^2 (\cos^2\phi + \sin^2\phi) + 2 a_1 a_2 \cos\phi
$$

$$
A^2 = a_1^2 + a_2^2 + 2 a_1 a_2 \cos\phi
$$

Dividing the two equations gives the **resultant phase angle** $\phi_0$:

$$
\tan\phi_0 = \frac{a_2 \sin\phi}{a_1 + a_2 \cos\phi}
$$

Notice how this mirrors vector addition: if you add two vectors of magnitudes $a_1$ and $a_2$ separated by an angle $\phi$, the resultant magnitude is $\sqrt{a_1^2 + a_2^2 + 2 a_1 a_2 \cos\phi}$.

## Superposition of Progressive Waves and Path Difference

In real experiments, waves travel through space from two sources $S_1$ and $S_2$ to a point $P$ along paths of lengths $x_1$ and $x_2$. Let the two progressive waves at $P$ be:

$$
y_1 = a_1 \sin(\omega t - k x_1 + \theta_1)
$$

$$
y_2 = a_2 \sin(\omega t - k x_2 + \theta_2)
$$

where $k = \frac{2\pi}{\lambda}$ is the wave number, and $\theta_1, \theta_2$ are the initial phases of sources $S_1$ and $S_2$. The total phase difference $\Delta\phi$ between the two waves arriving at $P$ is:

$$
\Delta\phi = (\omega t - k x_1 + \theta_1) - (\omega t - k x_2 + \theta_2) = k(x_2 - x_1) + (\theta_1 - \theta_2)
$$

Defining the **path difference** as $\Delta p = \Delta x = x_2 - x_1$ and the initial phase difference as $\Delta\theta = \theta_2 - \theta_1$, we get:

$$
\Delta\phi = k \Delta p - \Delta\theta
$$

When both sources start in phase ($\Delta\theta = 0$), the phase difference arises purely from the path difference:

$$
\Delta\phi = k \Delta p = \frac{2\pi}{\lambda} \Delta x
$$

This simple relation connects geometry (how much farther one wave travels, $\Delta x$) to wave alignment (phase difference, $\Delta\phi$).

## Constructive and Destructive Interference

Since the intensity $I$ of a wave is proportional to the square of its amplitude ($I \propto A^2$), the amplitude formula $A^2 = A_1^2 + A_2^2 + 2 A_1 A_2 \cos\phi$ directly gives the **resultant intensity** for two coherent waves:

![Comparison of constructive interference of in-phase waves on the left and destructive interference of 180-degree out-of-phase waves on the right](content/jee/physics/waves-and-sound/assets/interference-of-two-waves.webp)
*Figure: In-phase waves add to produce constructive interference (left), while waves 180 degrees out of phase cancel in destructive interference (right).*

$$
I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi
$$

Two extreme cases occur depending on the value of $\cos\phi$:

### Constructive Interference (Maximum Intensity)

When the waves arrive **in phase**, their crests align with crests and troughs with troughs, so $\cos\Delta\phi = +1$. This happens when:

$$
\Delta\phi = 2n\pi \quad (n = 0, 1, 2, \dots)
$$

Using $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$, the equivalent path difference condition is:

$$
\Delta x = n\lambda \quad (n = 0, 1, 2, \dots)
$$

At these points, the resultant amplitude and intensity reach their maximum values:

$$
A_{\max} = A_1 + A_2
$$

$$
I_{\max} = \left(\sqrt{I_1} + \sqrt{I_2}\right)^2
$$

### Destructive Interference (Minimum Intensity)

When the waves arrive **out of phase** by half a cycle, crests align with troughs and cancel each other as much as possible, so $\cos\Delta\phi = -1$. This happens when:

$$
\Delta\phi = (2n + 1)\pi \quad (n = 0, 1, 2, \dots)
$$

In terms of path difference, this corresponds to an odd multiple of half-wavelengths:

$$
\Delta x = (2n + 1)\frac{\lambda}{2} \quad (n = 0, 1, 2, \dots)
$$

At these points, the resultant amplitude and intensity reach their minimum values:

$$
A_{\min} = |A_1 - A_2|
$$

$$
I_{\min} = \left(\sqrt{I_1} - \sqrt{I_2}\right)^2
$$

## Coherent vs. Incoherent Resultant Intensity for $n$ Identical Waves

Suppose we combine $n$ identical waves, each having intensity $I_0$. How bright is the result if the waves are coherent versus incoherent?

- **Coherent waves (at constructive maximum):** Because the phase difference $\phi$ is fixed over time, we can set $\cos\phi = 1$ at the point of maximum intensity. The square roots of the individual intensities add directly before squaring:

$$
(I_{\max})_{\text{co}} = \left(\sqrt{I_0} + \sqrt{I_0} + \dots \text{ ($n$ times)}\right)^2 = \left(n\sqrt{I_0}\right)^2 = n^2 I_0
$$

- **Incoherent waves:** Because $\phi$ varies randomly over time, the time average of the interference term vanishes: $(\cos\phi)_{\text{av}} = 0$. The individual intensities simply add up:

$$
(I_R)_{\text{inco}} = I_0 + I_0 + \dots \text{ ($n$ times)} = n I_0
$$

Thus, $n$ coherent waves can produce a peak intensity $n$ times brighter than $n$ incoherent waves!

## Worked Examples

### Example 1: Superposition of Two Orthogonal-Phase Light Waves

$S_1$ and $S_2$ are two sources of light which individually produce disturbances at point $P$ given by $E_1 = 3\sin(\omega t)$ and $E_2 = 4\cos(\omega t)$. Assuming $\vec{E}_1$ and $\vec{E}_2$ act along the same line, find the resultant wave after superposition.

**Idea / Strategy:** Convert the cosine wave into a sine wave so both waves have the same reference function, identify $a_1$, $a_2$, and $\phi$, and apply the resultant amplitude and phase formulas.

1. Rewrite $E_2$ as a sine function using $\cos(\omega t) = \sin\left(\omega t + \frac{\pi}{2}\right)$:

$$
E_2 = 4\sin\left(\omega t + \frac{\pi}{2}\right)
$$

So $a_1 = 3$, $a_2 = 4$, and $\phi = \frac{\pi}{2}$.

2. Calculate the resultant amplitude $A$:

$$
A^2 = a_1^2 + a_2^2 + 2 a_1 a_2 \cos\phi = 3^2 + 4^2 + 2(3)(4)\cos\left(\frac{\pi}{2}\right) = 9 + 16 + 0 = 25
$$

$$
A = 5
$$

3. Calculate the phase angle $\phi_0$:

$$
\tan\phi_0 = \frac{a_2 \sin\phi}{a_1 + a_2 \cos\phi} = \frac{4\sin(\pi/2)}{3 + 4\cos(\pi/2)} = \frac{4}{3}
$$

$$
\phi_0 = \tan^{-1}\left(\frac{4}{3}\right) \approx 53^\circ
$$

4. Write the resultant disturbance:

$$
E = 5\sin(\omega t + 53^\circ)
$$

### Example 2: Two-Source Path Difference ($3\text{ m}$ and $4\text{ m}$ Geometry)

Two coherent sound sources $S_1$ and $S_2$ of frequency $f$ each are separated by $4\text{ m}$. A point $P$ lies $3\text{ m}$ from $S_1$ along a line perpendicular to $S_1 S_2$. Given $\theta_1 = \theta_2 = 0^\circ$ and $v_{\text{sound}} = 330\text{ m/s}$, find the frequencies $f$ for which (1) constructive interference and (2) destructive interference occur at $P$.

**Idea / Strategy:** Use the right-triangle geometry to find the distance $S_2 P$ and the path difference $\Delta x = S_2 P - S_1 P$, then apply $k\Delta x = 2n\pi$ for constructive interference and $k\Delta x = (2n + 1)\pi$ for destructive interference.

1. Find the path difference $\Delta x$:
   Since $S_1 P = 3\text{ m}$ and $S_1 S_2 = 4\text{ m}$ form a right angle at $S_1$, the distance from $S_2$ to $P$ is:

$$
S_2 P = \sqrt{3^2 + 4^2} = 5\text{ m}
$$

$$
\Delta x = S_2 P - S_1 P = 5\text{ m} - 3\text{ m} = 2\text{ m}
$$

2. For **constructive interference** at $P$ ($\Delta\theta = 0$):

$$
k\Delta x = 2n\pi \implies \frac{2\pi}{\lambda}(2) = 2n\pi \implies \lambda = \frac{2}{n}\text{ m}
$$

Using $v = \lambda f$, we get:

$$
f = \frac{v}{\lambda} = \frac{330}{2/n} = 165n\text{ Hz} \quad (n = 1, 2, 3, \dots)
$$

3. For **destructive interference** at $P$:

$$
k\Delta x = (2n + 1)\pi \implies \frac{2\pi}{\lambda}(2) = (2n + 1)\pi \implies \frac{1}{\lambda} = \frac{2n + 1}{4}\text{ m}^{-1}
$$

Using $f = \frac{v}{\lambda}$, we get:

$$
f = \frac{330(2n + 1)}{4} = 82.5(2n + 1)\text{ Hz} \quad (n = 0, 1, 2, \dots)
$$

### Example 3: Maximum-to-Minimum Intensity Ratio ($I_{\max} / I_{\min}$)

A ray of light of intensity $I$ is incident on a parallel glass slab. It undergoes partial reflection and refraction such that $25\%$ of the incident energy is reflected at each reflection. The two reflected rays $AB$ and $A'B'$ interfere. Find the ratio $I_{\max} / I_{\min}$.

**Idea / Strategy:** Track the intensity transmitted and reflected at each surface to find $I_1$ and $I_2$, then compute $\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_2/I_1} + 1}{\sqrt{I_2/I_1} - 1}\right)^2$.

1. Find the intensities of the two interfering rays:
   - The first reflected ray $AB$ reflects once at the top surface ($25\%$ of $I$):

$$
I_1 = \frac{I}{4}
$$

   - The remaining $75\%$ ($\frac{3}{4}I$) enters the slab, reflects at the bottom surface ($25\%$ of $\frac{3}{4}I = \frac{3}{16}I$), and then transmits back out at the top surface ($75\%$ of $\frac{3}{16}I$):

$$
I_2 = \frac{3}{4} \times \frac{1}{4} \times \frac{3}{4} I = \frac{9I}{64}
$$

2. Find the intensity ratio $\frac{I_2}{I_1}$:

$$
\frac{I_2}{I_1} = \frac{9I/64}{I/4} = \frac{9}{16} \implies \sqrt{\frac{I_2}{I_1}} = \frac{3}{4}
$$

3. Compute $\frac{I_{\max}}{I_{\min}}$:

$$
\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_2/I_1} + 1}{\sqrt{I_2/I_1} - 1}\right)^2 = \left(\frac{\frac{3}{4} + 1}{\frac{3}{4} - 1}\right)^2 = \left(\frac{7/4}{-1/4}\right)^2 = 49 : 1
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Incoherent resultant intensity | $I = I_1 + I_2$ | Sum of individual intensities ($\text{W/m}^2$) |
| Resultant amplitude | $A^2 = a_1^2 + a_2^2 + 2 a_1 a_2 \cos\phi$ | $a_1, a_2$: amplitudes; $\phi$: phase difference ($\text{rad}$) |
| Resultant phase angle | $\tan\phi_0 = \frac{a_2 \sin\phi}{a_1 + a_2 \cos\phi}$ | Phase of resultant wave relative to wave 1 ($\text{rad}$) |
| Total phase difference | $\Delta\phi = k\Delta p - \Delta\theta = \frac{2\pi}{\lambda}\Delta x$ (when $\Delta\theta = 0$) | $\Delta p = \Delta x$: path difference ($\text{m}$); $k = \frac{2\pi}{\lambda}$ ($\text{rad/m}$) |
| Constructive interference | $\Delta\phi = 2n\pi$, $\Delta x = n\lambda$ | $A_{\max} = A_1 + A_2$, $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2$ |
| Destructive interference | $\Delta\phi = (2n+1)\pi$, $\Delta x = (2n+1)\frac{\lambda}{2}$ | $A_{\min} = |A_1 - A_2|$, $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$ |
| $n$ identical waves | $(I_{\max})_{\text{co}} = n^2 I_0$, $(I_R)_{\text{inco}} = n I_0$ | Coherent peak vs. incoherent uniform intensity |

## Common Mistakes and JEE Traps

1. **Adding intensities directly for coherent sources:**
   - **Wrong:** Writing $I = I_1 + I_2$ when two coherent waves meet.
   - **Right:** Always include the interference term: $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$. Simple addition $I = I_1 + I_2$ applies only to **incoherent** sources (or when $\phi = \frac{\pi}{2}$).

2. **Mixing $\sin$ and $\cos$ directly in the amplitude formula:**
   - **Wrong:** Taking $\phi = 0$ for $E_1 = 3\sin(\omega t)$ and $E_2 = 4\cos(\omega t)$ to get $A = 3 + 4 = 7$.
   - **Right:** Express both waves using the same trigonometric function first: $4\cos(\omega t) = 4\sin(\omega t + \frac{\pi}{2})$, so $\phi = \frac{\pi}{2}$ and $A = \sqrt{3^2 + 4^2} = 5$.

3. **Confusing division of wavefront with division of amplitude:**
   - **Wrong:** Classifying Young's double slit or Fresnel's biprism as producing *real* coherent sources by division of amplitude.
   - **Right:** Division of wavefront (Fresnel's biprism, Lloyd's mirror, Young's double slit) uses a narrow source and produces **imaginary** coherent sources. Division of amplitude (Newton's rings, Michelson's interferometer, thin films) uses an extended source and produces **real** coherent sources.

4. **Using $\frac{I_{\max}}{I_{\min}} = \left(\frac{I_1 + I_2}{I_1 - I_2}\right)^2$:**
   - **Wrong:** Squaring the sum and difference of intensities instead of amplitudes.
   - **Right:** Intensity is proportional to amplitude squared ($I \propto A^2$), so $\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_1} + \sqrt{I_2}}{\sqrt{I_1} - \sqrt{I_2}}\right)^2$.

## Quick Check (Try It Yourself)

**Question 1:** Two waves represented by $y_1 = 4\sin(\omega t)$ and $y_2 = 3\sin\left(\omega t + \frac{\pi}{3}\right)$ interfere at a point. What is the approximate amplitude of the resulting wave?

<details>
<summary>Show Answer & Explanation</summary>

Using $A = \sqrt{a_1^2 + a_2^2 + 2 a_1 a_2 \cos\phi}$ with $a_1 = 4$, $a_2 = 3$, and $\phi = \frac{\pi}{3}$:

$$A = \sqrt{4^2 + 3^2 + 2(4)(3)\cos\left(\frac{\pi}{3}\right)} = \sqrt{16 + 9 + 24\left(\frac{1}{2}\right)} = \sqrt{37} \approx 6$$

</details>

**Question 2:** Two interfering coherent waves have intensities $9I$ and $4I$, and the path difference between them at a point is $11\lambda$. What is the resultant intensity at this point?

<details>
<summary>Show Answer & Explanation</summary>

Since the path difference is $\Delta x = 11\lambda$ (an integral multiple of $\lambda$, $n = 11$), the waves interfere **constructively** ($\Delta\phi = 22\pi$, $\cos\Delta\phi = 1$):

$$I_{\max} = \left(\sqrt{9I} + \sqrt{4I}\right)^2 = (3\sqrt{I} + 2\sqrt{I})^2 = (5\sqrt{I})^2 = 25I$$

</details>

**Question 3:** Why do we not observe a stationary interference pattern on a screen illuminated by two independent sodium lamps?

<details>
<summary>Show Answer & Explanation</summary>

In a conventional source, individual atoms emit light pulses lasting only about $1\text{ ns}$ with random initial phases. As a result, the phase difference between two independent lamps remains fixed for only about $1\text{ ns}$, causing the interference pattern to change every billionth of a second. Since the human eye can only detect intensity changes lasting at least $0.1\text{ s}$, it averages out these rapid variations and perceives a uniform intensity $I = I_1 + I_2$.

</details>

