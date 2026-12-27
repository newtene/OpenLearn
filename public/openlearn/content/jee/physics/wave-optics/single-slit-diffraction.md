## Introduction

Why can you hear someone talking around an open doorway, yet you cannot see them? Both sound and light are waves, and waves do not always travel in perfectly straight lines. When a wave passes through a narrow opening or grazes the edge of an obstacle, it spreads out into the region that geometric optics says should be a sharp shadow. This bending and spreading of waves is **diffraction**.

Think of ocean waves rolling toward a harbor wall with a narrow gap. As the straight wave crests pass through the opening, they fan out in semicircles on the other side rather than marching forward as a narrow beam of the same width as the gap. Light behaves in the exact same way except visible light has a wavelength of only a few hundred nanometers, so you only notice the spreading when the opening is tiny, such as the narrow gap between two thumbs held up against a distant streetlight.

Before diving in, make sure you are comfortable with:
- **Wavefront and Huygens' principle**: Every point on a wavefront acts as a source of secondary spherical wavelets.
- **Superposition and phase difference**: Two waves with path difference $\Delta x$ have a phase difference $\phi = \frac{2\pi}{\lambda}\Delta x$.
- **Small-angle approximations**: For $\theta \ll 1\text{ rad}$, $\sin\theta \approx \tan\theta \approx \theta$.

---

## Discovery and Definition of Diffraction

The phenomenon of diffraction was first discovered by **Francesco Grimaldi**, and its early experimental study was carried out by **Isaac Newton** and **Thomas Young**. The first complete theoretical explanation was later given by **Augustin-Jean Fresnel**.

Physically, diffraction is defined in two equivalent ways:
- **Obstacle/aperture view**: The bending of light around the corners of an obstacle or aperture whose size is comparable to the wavelength $\lambda$ of the light.
- **Wavelet view**: The interference pattern resulting from the superposition of secondary Huygens' wavelets originating from different parts of the *same* wavefront.

Diffraction is a universal property of all types of waves light, sound, water waves, and matter waves. Moreover, the **greater the wavelength** of a wave (for a given obstacle size), the **higher the degree of diffraction**.

---

## Fresnel vs. Fraunhofer Diffraction

When plane-wave monochromatic light hits a single rectangular slit of width $a$, we can imagine dividing the slit into many narrow strips parallel to its long axis. Each strip acts as a source of Huygens' wavelets. Depending on how far away we place the viewing screen, we observe two distinct regimes:

```mermaid
flowchart TD
    A["Plane Wave Incident on Slit of Width a"] --> B{"Screen Distance"}
    B -->|"Screen close to slit"| C["Fresnel (Near-Field) Diffraction"]
    B -->|"Screen very far from slit"| D["Fraunhofer (Far-Field) Diffraction"]
    B -->|"Converging cylindrical lens placed after slit"| E["Fraunhofer Pattern at Focal Plane (f)"]
    C --> C1["Rays from strips to point P are NOT parallel"]
    D --> D1["Rays from strips to point P are approximately parallel"]
    E --> E1["Lens focuses parallel rays onto nearby screen at distance f"]
```

| Feature | Fresnel Diffraction (Near-Field) | Fraunhofer Diffraction (Far-Field) |
| :--- | :--- | :--- |
| **Screen position** | Close to the slit or obstacle | Very far from the slit (effectively at infinity), or at the focal plane of a converging lens |
| **Rays reaching point $P$** | Non-parallel | Parallel (or focused by a converging cylindrical lens of focal length $f$) |
| **Mathematical analysis** | More complex (curved wavefronts) | Simpler (plane wavefronts and parallel rays) |

In the laboratory, waiting for a screen to be infinitely far away is impractical. Instead, we place a **converging cylindrical lens** right after the slit and put the screen in its focal plane at distance $f$. All rays leaving the slit at the same angle $\theta$ are brought together at a single point $P$ on the nearby screen, producing a crisp Fraunhofer diffraction pattern.

---

## The Single-Slit Diffraction Pattern

What does geometric optics predict when parallel monochromatic light passes through a long, narrow slit of width $a$? It predicts a single bright band on the screen with the exact same width as the slit and sharp, completely dark shadows outside.

![Schematic diagram of single-slit diffraction setup and resulting fringe pattern on a screen](assets/single-slit-diffraction-setup.webp)
*Figure: Schematic of monochromatic light passing through a single narrow slit and forming a broad central bright band flanked by alternating dark and bright fringes.*

What we actually observe is dramatically different:
- The beam spreads out perpendicular to the slit's length.
- Instead of a single sharp band, we see a **broad central bright band** flanked on both sides by **alternating dark and bright bands** whose intensities drop off rapidly.
- About **$85\%$ of the transmitted power** lies inside the central bright band.
- The width of the central band is **inversely proportional** to the slit width $a$: making the slit narrower makes the entire diffraction pattern *wider*.

You can see this yourself by looking at a distant streetlamp through the narrow gap between your two thumbs held close to your eye your retina acts as the screen, and you will see the light stretch into a band crossed by dark fringes.

---

## Phasor-Addition Derivation of Intensity

To find the exact intensity at any angle $\theta$ on a distant screen, we use the **phasor-addition method**. Imagine subdividing the slit of width $a$ into $N$ equal, narrow strips parallel to the slit's long axis. Each strip sends a wavelet to point $P$, contributing an electric field of the same tiny amplitude, represented by a phasor vector.

![Phasor diagram showing individual wavelet phasors forming a circular arc and resultant chord](assets/single-slit-phasor-diagram.webp)
*Figure: Phasor-addition model for single-slit diffraction: subdividing the slit into many strips produces a curved chain of phasors whose chord gives the resultant electric field amplitude.*

### At the Center of the Pattern

At the central point $O$ ($\theta = 0$), when the screen distance is much larger than the slit width, all strips are virtually equidistant from $O$. Every wavelet arrives in phase, so all $N$ phasors point in the same direction and add straight along a line to give the maximum resultant amplitude $E_0$:

$$
E_{\text{center}} = E_0
$$

### Off-Center Point at Angle $\theta$

Now consider a point $P$ at an angle $\theta$ from the normal. Because the strips are at different heights across the slit, rays from adjacent strips travel slightly different path lengths to reach $P$. The path difference between the ray from the **top edge** of the slit and the ray from the **bottom edge** is $a \sin\theta$. Multiplying by $\frac{2\pi}{\lambda}$ gives the **total phase difference** $\beta$ between the first and last phasors:

$$
\beta = \frac{2\pi}{\lambda} a \sin\theta
$$

Because each adjacent pair of strips has the same small phase shift, the $N$ phasors form a curved chain part of a many-sided polygon whose straight chord from start to finish is the resultant amplitude $E_P$.

### Taking the Continuous Limit

If we divide the slit into infinitely many infinitesimally narrow strips ($N \to \infty$), the polygon chain becomes a smooth **circular arc** of total arc length $E_0$ subtending an angle $\beta$ (in radians) at the center $C$ of the circle.

From the geometry of a circle (arc length $= R\beta$), the radius $R$ of this phasor arc is:

$$
R = \frac{E_0}{\beta}
$$

The resultant electric field amplitude $E_P$ is the length of the chord $AB$. Dropping a perpendicular from $C$ to the chord bisects the angle $\beta$ into two $\frac{\beta}{2}$ angles, so each half-chord has length $R \sin(\beta/2)$:

$$
E_P = 2 R \sin\left(\frac{\beta}{2}\right) = 2 \left(\frac{E_0}{\beta}\right) \sin\left(\frac{\beta}{2}\right)
$$

Simplifying gives the **amplitude in single-slit diffraction**:

$$
E_P = E_0 \frac{\sin(\beta/2)}{\beta/2}
$$

Since the intensity $I$ of a wave is proportional to the square of its electric field amplitude ($I \propto E_P^2$ and $I_0 \propto E_0^2$), the **intensity in single-slit diffraction** is:

$$
I = I_0 \left[\frac{\sin(\beta/2)}{\beta/2}\right]^2
$$

Substituting $\frac{\beta}{2} = \frac{\pi a \sin\theta}{\lambda}$ expresses the intensity directly in terms of $\theta$:

$$
I = I_0 \left[\frac{\sin(\pi a \sin\theta / \lambda)}{\pi a \sin\theta / \lambda}\right]^2
$$

At the exact center ($\theta = 0$, $\beta = 0$), the formula gives $0/0$, which is indeterminate. Taking the limit as $\beta \to 0$ using L'Hôpital's rule gives $\lim_{\beta \to 0} \frac{\sin(\beta/2)}{\beta/2} = 1$, confirming $I = I_0$ at the center.

---

## Positions of Minima (Dark Fringes)

Dark fringes occur wherever the intensity drops to zero ($I = 0$). From the intensity formula, $I = 0$ when the numerator $\sin(\beta/2) = 0$ while the denominator $\beta/2 \neq 0$.

This happens whenever $\frac{\beta}{2}$ is a nonzero integer multiple of $\pi$:

$$
\frac{\beta}{2} = m\pi \implies \frac{\pi a \sin\theta}{\lambda} = m\pi \quad (m = \pm 1, \pm 2, \pm 3, \dots)
$$

Canceling $\pi$ gives the condition for the **$m$-th diffraction minimum**:

$$
a \sin\theta = m\lambda \quad \text{or} \quad \sin\theta = \frac{m\lambda}{a} \quad (m = \pm 1, \pm 2, \pm 3, \dots)
$$

Notice that $m = 0$ is **excluded** it corresponds to $\theta = 0$, which is the **central maximum**, not a minimum.

---

## Positions and Intensities of Secondary Maxima

Between consecutive dark fringes, the intensity rises to form smaller bright bands called **secondary (side) maxima**.

![Single-slit diffraction intensity distribution showing central maximum and rapidly decreasing side maxima](assets/single-slit-intensity-pattern.webp)
*Figure: Intensity distribution of a single-slit Fraunhofer diffraction pattern, showing the dominant central peak and faint side maxima separated by dark minima.*

### Approximate Positions and Intensities

As a first guess, you might expect the maxima to occur where $|\sin(\beta/2)| = 1$, which gives:

$$
\beta \approx \pm (2m + 1)\pi \quad (m = 1, 2, 3, \dots)
$$

(There is **no** side maximum near $\beta = \pm \pi$; that value lies inside the central peak, which is still falling toward the first minimum at $\beta = \pm 2\pi$.)

Substituting $\beta \approx \pm(2m + 1)\pi$ into the intensity equation gives the approximate intensity of the $m$-th side maximum:

$$
I_m \approx \frac{I_0}{\left(m + \frac{1}{2}\right)^2 \pi^2}
$$

This yields approximate values of $0.0450 I_0$ ($m=1$), $0.0162 I_0$ ($m=2$), and $0.0083 I_0$ ($m=3$).

### Exact Positions from the Transcendental Equation

Because the denominator $(\beta/2)^2$ also varies with $\beta$, the true peaks are shifted slightly inward toward the center. Setting $\frac{dI}{d\beta} = 0$ produces a **transcendental equation** ($\tan(\beta/2) = \beta/2$) that must be solved numerically. Comparing the approximate and exact results:

| Side Maximum Order ($m$) | Approximate $\beta$ | Exact $\beta$ | Approximate $I_m / I_0$ | Exact $I_m / I_0$ |
| :--- | :--- | :--- | :--- | :--- |
| $m = 1$ (1st side max) | $\pm 3\pi$ | $\pm 2.860\pi$ | $0.0450$ ($4.50\%$) | $0.0472$ ($4.72\%$) |
| $m = 2$ (2nd side max) | $\pm 5\pi$ | $\pm 4.918\pi$ | $0.0162$ ($1.62\%$) | $0.0165$ ($1.65\%$) |
| $m = 3$ (3rd side max) | $\pm 7\pi$ | $\approx \pm 7\pi$ | $0.0083$ ($0.83\%$) | $0.0083$ ($0.83\%$) |

Notice how rapidly the side maxima fade: even the **first side maximum** has less than $5\%$ ($4.72\%$) of the central peak's intensity, and the second has only $1.65\%$. For large $m$, the error in the approximate formula vanishes.

---

## Angular Width and Linear Width of the Pattern

For light waves, the wavelength $\lambda$ is usually much smaller than the slit width $a$, so the angles $\theta$ are very small and $\sin\theta \approx \theta$ (in radians).

### Angular Width

Setting $m = 1$ in $a\sin\theta = m\lambda$ gives the angular position $\theta_1$ of the **first minimum** on either side of the central peak:

$$
\theta_1 = \frac{\lambda}{a}
$$

Since the central maximum stretches from $-\theta_1$ to $+\theta_1$, its **full angular width** $w_\theta$ is:

$$
w_\theta = 2\theta_1 = \frac{2\lambda}{a}
$$

Under the small-angle approximation, the central maximum is **exactly twice as wide** as each side maximum (each side maximum has an angular width of $\frac{\lambda}{a}$).

### Linear Width on a Screen or Focal Plane

If a screen is placed at a distance $D$ from the slit, the linear distance to the first minimum is $x_1 = D \theta_1 = \frac{D\lambda}{a}$. Therefore, the **linear width** $w_x$ of the central bright band is:

$$
w_x = \frac{2D\lambda}{a}
$$

If a converging lens of focal length $f$ focuses the Fraunhofer pattern onto a screen in its focal plane, $D$ is replaced by $f$, and the linear distance of the **$n$-th minimum** from the central maximum is:

$$
x_n = \frac{n f \lambda}{a}
$$

---

## Dependence on $a/\lambda$ and Sound vs. Light Through Doorways

The angular spread of the diffraction pattern is governed by the ratio $\frac{a}{\lambda}$:

- **When $a \le \lambda$**: Only **one broad central maximum** forms. For $a < \lambda$, the central maximum spreads over $180^\circ$, and no side fringes are seen at all.
- **When $a = 5\lambda$**: The central peak narrows, and distinct side maxima and minima appear (for example, the first minimum is at $\sin\theta = 1/5 \implies \theta \approx 11.5^\circ$).
- **When $a = 8\lambda$**: The central peak becomes even narrower and sharper, and more fringes pack into the same angular range.
- **When $a \gg \lambda$** (e.g., $a \sim 1\text{ cm}$): $\theta_1$ is so tiny that practically all light stays concentrated in the geometric shadow, giving a uniform intensity distribution.

### Why You Can Hear Around Corners, But Cannot See Around Corners

Diffraction explains an everyday contrast between sound and light passing through a standard doorway (width $a < 1\text{ m}$):

| Wave Type | Typical Wavelength ($\lambda$) | Ratio $a / \lambda$ for a Doorway | Diffraction Behavior |
| :--- | :--- | :--- | :--- |
| **Speech sound waves** | $\sim 1\text{ m}$ or greater | $a < \lambda$ | Central maximum spreads over $180^\circ$; sound bends easily around doorways and around a lecturer's head. |
| **Visible light** | $\sim 5 \times 10^{-7}\text{ m}$ | $a \gg \lambda$ | Essentially no observable diffraction; light casts sharp shadows at the doorway edges. |

---

## Worked Examples

### Example 1: Intensity and Slit Width from Phase Difference

At a point in a single-slit diffraction pattern $7.0^\circ$ away from the central maximum, the phase difference between wavelets from the two edges of the slit is $66\text{ rad}$.
1. What is the intensity at this point in terms of the central intensity $I_0$?
2. How many wavelengths wide is the slit, and what is the slit width $a$ if $\lambda = 550\text{ nm}$?

**Idea / Strategy:** Use $\beta = 66\text{ rad}$ directly in $I = I_0 [\sin(\beta/2)/(\beta/2)]^2$, then relate $\beta$ to $a/\lambda$ using $\beta = \frac{2\pi}{\lambda} a \sin\theta$.

**Step 1:** Calculate $\beta/2$ and find the intensity.

$$
\frac{\beta}{2} = \frac{66\text{ rad}}{2} = 33\text{ rad}
$$

$$
I = I_0 \left(\frac{\sin 33\text{ rad}}{33\text{ rad}}\right)^2 = 9.2 \times 10^{-4} I_0
$$

**Step 2:** Find the ratio $a/\lambda$ from $\beta = \frac{2\pi}{\lambda} a \sin\theta$.

$$
\frac{a}{\lambda} = \frac{\beta}{2\pi \sin\theta} = \frac{66\text{ rad}}{(2\pi\text{ rad}) \sin 7.0^\circ} = 86
$$

**Step 3:** Calculate $a$ for $\lambda = 550\text{ nm}$.

$$
a = 86 \times 550\text{ nm} = 4.7 \times 10^{-5}\text{ m} = 0.047\text{ mm}
$$

---

### Example 2: Intensity at $3.0\text{ mm}$ from the Center

Light of wavelength $\lambda = 6.33 \times 10^{-7}\text{ m}$ passes through a slit of width $a = 2.4 \times 10^{-4}\text{ m}$ and forms a diffraction pattern on a screen $6\text{ m}$ away. If the central intensity is $I_0$, what is the intensity at a point on the screen $3.0\text{ mm}$ from the center?

**Idea / Strategy:** Because $y = 3.0\text{ mm}$ is tiny compared to $D = 6\text{ m}$, use the small-angle approximation $\sin\theta \approx \tan\theta = y/D$ to compute $\frac{\beta}{2} = \frac{\pi a \sin\theta}{\lambda}$.

**Step 1:** Find $\sin\theta$.

$$
\tan\theta = \frac{y}{D} = \frac{3.0 \times 10^{-3}\text{ m}}{6\text{ m}} = 5 \times 10^{-4}
$$

Since $\theta$ is very small, $\sin\theta \approx \tan\theta = 5 \times 10^{-4}$.

**Step 2:** Calculate $\frac{\beta}{2} = \frac{\pi a \sin\theta}{\lambda}$.

$$
\frac{\beta}{2} = \frac{\pi (2.4 \times 10^{-4}\text{ m})(5 \times 10^{-4})}{6.33 \times 10^{-7}\text{ m}} = 0.60\text{ rad}
$$

**Step 3:** Substitute into the intensity formula.

$$
I = I_0 \left(\frac{\sin 0.60}{0.60}\right)^2 \approx 0.89 I_0
$$

---

### Example 3: Angular Position of the 2nd Minimum

Light of wavelength $6000\text{ \AA}$ is incident normally on a slit of width $24 \times 10^{-5}\text{ cm}$. Find the angular position of the second minimum from the central maximum.

**Idea / Strategy:** Apply the condition for the $m$-th minimum, $a \sin\theta = m\lambda$, with $m = 2$. (Do not assume small angles before checking $\sin\theta$!)

**Step 1:** Convert all quantities to meters.

$$
\lambda = 6000\text{ \AA} = 6 \times 10^{-7}\text{ m}
$$

$$
a = 24 \times 10^{-5}\text{ cm} = 24 \times 10^{-7}\text{ m}
$$

**Step 2:** Solve $a \sin\theta = 2\lambda$ for $\theta$.

$$
\sin\theta = \frac{2\lambda}{a} = \frac{2 \times 6 \times 10^{-7}\text{ m}}{24 \times 10^{-7}\text{ m}} = \frac{1}{2}
$$

$$
\theta = 30^\circ
$$

---

### Example 4: Angular Width and Linear Width of the Central Maximum

1. Light of wavelength $6328\text{ \AA}$ is incident normally on a slit of width $0.2\text{ mm}$. Calculate the angular width of the central maximum on a screen $9\text{ m}$ away.
2. Light of wavelength $5000\text{ \AA}$ is incident normally on a slit of width $0.1\text{ mm}$. Find the linear width of the central bright line on a screen $2\text{ m}$ from the slit.

**Idea / Strategy:** Use $w_\theta = \frac{2\lambda}{a}$ (in radians, then convert to degrees) for part 1, and $w_x = \frac{2D\lambda}{a}$ for part 2.

**Step 1 (Part 1):** Compute the angular width $w_\theta$.

$$
w_\theta = \frac{2\lambda}{a} = \frac{2 \times 6.328 \times 10^{-7}\text{ m}}{2 \times 10^{-4}\text{ m}} = 6.328 \times 10^{-3}\text{ rad}
$$

Converting to degrees:

$$
w_\theta = \frac{6.328 \times 10^{-3} \times 180^\circ}{3.14} = 0.36^\circ
$$

*(Note: The angular width $w_\theta$ does not depend on the screen distance $D = 9\text{ m}$.)*

**Step 2 (Part 2):** Compute the linear width $w_x$.

$$
w_x = \frac{2D\lambda}{a} = \frac{2 \times 2\text{ m} \times 5 \times 10^{-7}\text{ m}}{10^{-4}\text{ m}} = 20\text{ mm}
$$

---

### Example 5: Focal-Plane 3rd Minimum

The Fraunhofer diffraction pattern of a single slit is formed at the focal plane of a lens of focal length $1\text{ m}$. The width of the slit is $0.3\text{ mm}$. If the third minimum is formed at a distance of $5\text{ mm}$ from the central maximum, calculate the wavelength of light.

**Idea / Strategy:** At the focal plane of a lens of focal length $f$, the $n$-th minimum is at $x_n = \frac{n f \lambda}{a}$. Rearrange for $\lambda$ with $n = 3$.

**Step 1:** Rearrange the focal-plane formula for $\lambda$.

$$
x_n = \frac{n f \lambda}{a} \implies \lambda = \frac{a x_n}{n f}
$$

**Step 2:** Substitute $a = 3 \times 10^{-4}\text{ m}$, $x_3 = 5 \times 10^{-3}\text{ m}$, $n = 3$, and $f = 1\text{ m}$.

$$
\lambda = \frac{(3 \times 10^{-4}\text{ m})(5 \times 10^{-3}\text{ m})}{3 \times 1\text{ m}} = 5 \times 10^{-7}\text{ m} = 5000\text{ \AA}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Total phase difference** | $\beta = \frac{2\pi}{\lambda} a \sin\theta$ | Phase difference between top and bottom slit edges (radians) |
| **Resultant amplitude** | $E_P = E_0 \frac{\sin(\beta/2)}{\beta/2}$ | Electric field amplitude at angle $\theta$; $E_0$ is central amplitude |
| **Intensity distribution** | $I = I_0 \left[\frac{\sin(\beta/2)}{\beta/2}\right]^2 = I_0 \left[\frac{\sin(\pi a \sin\theta/\lambda)}{\pi a \sin\theta/\lambda}\right]^2$ | Intensity at angle $\theta$; $I_0$ is central maximum intensity |
| **Positions of minima** | $a \sin\theta = m\lambda$ ($m = \pm 1, \pm 2, \dots$) | Dark fringes; $m = 0$ is excluded (central maximum) |
| **Secondary maxima (approx.)** | $\beta \approx \pm (2m+1)\pi$, $I_m \approx \frac{I_0}{(m + 1/2)^2 \pi^2}$ | $m = 1, 2, 3, \dots$; exact 1st & 2nd at $\pm 2.860\pi$ ($4.72\%$), $\pm 4.918\pi$ ($1.65\%$) |
| **First minimum angle** | $\theta_1 = \frac{\lambda}{a}$ | Half-angular width of central maximum (radians, small-angle approx.) |
| **Full angular width** | $w_\theta = \frac{2\lambda}{a}$ | Full angular width of central bright band (radians) |
| **Linear width (screen at $D$)** | $w_x = \frac{2D\lambda}{a}$ | Linear width of central bright band (meters) |
| **$n$-th minimum (focal plane)** | $x_n = \frac{n f \lambda}{a}$ | Distance from center at focal plane of lens of focal length $f$ |

---

## Common Mistakes and JEE Traps

1. **Confusing single-slit minima with double-slit (YDSE) maxima**:
   - **Wrong:** Thinking $a\sin\theta = m\lambda$ gives bright fringes in single-slit diffraction (just like $d\sin\theta = n\lambda$ does in YDSE).
   - **Right:** In single-slit diffraction, $a\sin\theta = m\lambda$ ($m = \pm 1, \pm 2, \dots$) gives **dark fringes (minima)**, and $m = 0$ is the central bright maximum.

2. **Assuming $\beta$ can be plugged in degrees into $\sin(\beta/2)/(\beta/2)$**:
   - **Wrong:** Computing $\beta/2$ in degrees for the denominator of $\frac{\sin(\beta/2)}{\beta/2}$.
   - **Right:** Because the phasor derivation uses arc length $E_0 = R\beta$, $\beta$ **must be in radians** in the denominator.

3. **Thinking the central maximum has the same width as the side maxima**:
   - **Wrong:** Assuming all bright fringes in single-slit diffraction have equal width $\frac{D\lambda}{a}$.
   - **Right:** In the small-angle approximation, the central maximum has linear width $\frac{2D\lambda}{a}$, which is **twice as wide** as each side maximum ($\frac{D\lambda}{a}$).

4. **Using $\beta = \pm \pi$ as the first side maximum**:
   - **Wrong:** Setting $m = 0$ in $\beta \approx \pm(2m+1)\pi$ to claim there is a side maximum at $\beta = \pm \pi$.
   - **Right:** There is **no** maximum near $\beta = \pm\pi$. The first side maximum is near $\beta = \pm 3\pi$ (specifically at $\pm 2.860\pi$, with intensity $0.0472 I_0$).

---

## Quick Check (Try It Yourself)

1. A single slit of width $a$ is illuminated by monochromatic light of wavelength $\lambda$. If the slit width $a$ is halved while keeping $\lambda$ and screen distance $D$ constant, what happens to the linear width of the central maximum?

<details>
<summary>Show Answer & Explanation</summary>

The linear width of the central maximum **doubles**.

From the formula for linear width:

$$w_x = \frac{2D\lambda}{a}$$

Since $w_x$ is inversely proportional to the slit width $a$, halving $a$ ($a \to a/2$) doubles $w_x$.

</details>

2. What is the ratio of the intensity of the second side maximum to the intensity of the central maximum in a Fraunhofer single-slit diffraction pattern (exact value)?

<details>
<summary>Show Answer & Explanation</summary>

The exact intensity of the second side maximum is **$0.0165 I_0$** (or **$1.65\%$** of $I_0$).

It occurs at $\beta = \pm 4.918\pi$, which is slightly inward from the approximate value $\pm 5\pi$ (which would give $0.0162 I_0$).

</details>

3. If a single slit has width $a = 2\lambda$, at what angle $\theta$ does the first diffraction minimum occur?

<details>
<summary>Show Answer & Explanation</summary>

The first diffraction minimum occurs at **$\theta = 30^\circ$**.

Using the condition for the $m$-th minimum with $m = 1$:

$$a \sin\theta = (1)\lambda \implies \sin\theta = \frac{\lambda}{a} = \frac{\lambda}{2\lambda} = \frac{1}{2} \implies \theta = 30^\circ$$

*(Note that here $\theta = 30^\circ$ is too large for the small-angle approximation $\theta_1 \approx \lambda/a$, so you must use $\sin\theta = \lambda/a$.)*

</details>

