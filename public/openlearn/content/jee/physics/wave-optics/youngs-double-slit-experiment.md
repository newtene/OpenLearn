## Introduction

If you drop two pebbles side by side into a calm pond, their circular ripples spread out and overlap. Where two crests meet, the water rises extra high; where a crest meets a trough, the surface flattens out. In 1802, Thomas Young showed that light behaves the exact same way: when light passes through two tiny, closely spaced openings, it does not simply cast two bright spots on a screen. Instead, it creates a striking pattern of alternating bright and dark bands called **interference fringes**.

This experiment **Young's Double Slit Experiment (YDSE)** is one of the foundational demonstrations of the wave nature of light. Before diving in, you only need a few basic ideas:
- Waves have a wavelength $\lambda$ and combine by superposition.
- Two waves are **coherent** if they maintain a constant phase relationship over time.
- A path difference $\Delta x$ between two waves of wavelength $\lambda$ produces a phase difference $\Delta \phi = \frac{2\pi}{\lambda} \Delta x$.

## Young's 1802 Experimental Arrangement

To observe a steady, stationary interference pattern, the two interfering light waves must come from coherent sources. Two independent light bulbs will never stay in phase, so Thomas Young solved this using **division of wavefront**.

![Schematic of Young's double-slit experiment showing incident wave divided at two slits and forming interference fringes on a screen](assets/youngs-double-slit-setup.webp)
*Figure: Young's double-slit arrangement showing wavefront division at the slits and overlapping waves forming bright and dark fringes on the viewing screen.*

In his 1802 setup:
1. Light first passes through a single narrow pinhole $S_0$ in screen $A$, producing a single spherical wavefront.
2. This wavefront reaches screen $B$, which contains two closely spaced pinholes (or slits) $S_1$ and $S_2$.
3. Because $S_1$ and $S_2$ lie on the same wavefront from $S_0$, the light waves emerging from $S_1$ and $S_2$ are automatically in phase and maintain a fixed phase relationship.
4. Light diffracts out of $S_1$ and $S_2$, overlaps in the space between screen $B$ and the viewing screen $C$, and forms a stationary pattern of bright and dark fringes on screen $C$.

Even though the waves leave $S_1$ and $S_2$ in phase, they generally travel different distances to reach a given point $P$ on screen $C$. That difference in travel distance the **path difference** $\Delta x$ decides whether the waves reinforce or cancel at $P$:
- If $\Delta x = 0$ or $n\lambda$ (an integral multiple of $\lambda$), the waves arrive in phase and produce **constructive interference** (a bright fringe, or maximum).
- If $\Delta x = (2n - 1)\frac{\lambda}{2}$ (an odd multiple of $\frac{\lambda}{2}$), the waves arrive out of phase and produce **destructive interference** (a dark fringe, or minimum).

## Exact Path Difference and the Two Approximations

Let the separation between slits $S_1$ and $S_2$ be $d$, and let the perpendicular distance from the slit plane to the viewing screen be $D$. Measure the vertical position $y$ of any point $P$ on the screen from the central axis (midway between $S_1$ and $S_2$).

### Exact Path Difference

From the right-angled triangles formed by $S_1$, $S_2$, and $P$, the distances $S_1 P$ and $S_2 P$ give the exact path difference:

$$
\Delta x = S_1 P - S_2 P = \sqrt{\left(y + \frac{d}{2}\right)^2 + D^2} - \sqrt{\left(y - \frac{d}{2}\right)^2 + D^2}
$$

While this formula is exact, working with the difference of two square roots is cumbersome. In almost all optical setups, $D$ is much larger than $d$, which lets us simplify the geometry cleanly.

### Approximation I: Parallel Rays ($D \gg d$)

When the screen is much farther from the slits than the slit separation ($D \gg d$), the two rays $S_1 P$ and $S_2 P$ are nearly parallel and both make an angle $\theta$ with the principal axis. Dropping a perpendicular $S_2 A$ from $S_2$ onto ray $S_1 P$, the extra distance traveled by the wave from $S_1$ is simply the segment $S_1 A$:

![Geometry of the parallel-ray approximation in Young's double-slit experiment showing path difference d sin theta](assets/two-slit-approximation-svg.webp)
*Figure: Geometric construction for the far-field approximation (D >> d), where rays from the two slits are treated as parallel at angle theta.*

$$
\Delta x = S_1 P - S_2 P = S_1 A = S_1 S_2 \sin\theta = d \sin\theta
$$

### Approximation II: Small Angles ($y \ll D$)

If we also look close to the center of the screen so that $y \ll D$, the angle $\theta$ is very small. For small angles (in radians), $\sin\theta \approx \tan\theta = \frac{y}{D}$. Substituting this into Approximation I gives the standard linear path difference formula:

$$
\Delta x = \frac{d y}{D}
$$

Notice the hierarchy: Approximation I ($\Delta x = d\sin\theta$) only needs $D \gg d$, whereas Approximation II ($\Delta x = \frac{dy}{D}$) needs **both** $D \gg d$ and $y \ll D$.

## Positions of Maxima, Minima, and Fringe Width

Using $\Delta x = \frac{dy}{D}$ (valid when $D \gg d$ and $y \ll D$), we can locate every bright and dark fringe on the screen.

![Far-field double-slit interference geometry with slit separation, screen distance, and fringe position](assets/double-slit-geometry-svg.webp)
*Figure: Double-slit geometry relating slit separation, screen distance, and the vertical position of interference fringes on the screen.*

### Positions of Maxima (Bright Fringes)

Constructive interference occurs when $\Delta x = n\lambda$:

$$
\frac{d y}{D} = n\lambda \implies y = \frac{n\lambda D}{d}, \quad n = 0, \pm 1, \pm 2, \pm 3, \dots
$$

Here, $n = 0$ is the **central maximum** ($y = 0$), $n = \pm 1$ are the **1st maxima**, $n = \pm 2$ are the **2nd maxima**, and so on.

### Positions of Minima (Dark Fringes)

Destructive interference occurs when $\Delta x = \pm \frac{\lambda}{2}, \pm \frac{3\lambda}{2}, \pm \frac{5\lambda}{2}, \dots$:

$$
\Delta x = \begin{cases} \dfrac{(2n - 1)\lambda}{2}, & n = 1, 2, 3, \dots \\ \dfrac{(2n + 1)\lambda}{2}, & n = -1, -2, -3, \dots \end{cases}
$$

Setting $\frac{dy}{D} = \Delta x$ gives the positions of the dark fringes:

$$
y = \begin{cases} \dfrac{(2n - 1)\lambda D}{2d}, & n = 1, 2, 3, \dots \\ \dfrac{(2n + 1)\lambda D}{2d}, & n = -1, -2, -3, \dots \end{cases}
$$

Here, $n = \pm 1$ corresponds to the **1st minima**, $n = \pm 2$ to the **2nd minima**, and so on.

### Fringe Width and Angular Fringe Width

The **fringe width** $\beta$ is the distance between two successive maxima (or two successive minima) on one side of the central maximum:

$$
\beta = y_{n+1} - y_n = \frac{(n+1)\lambda D}{d} - \frac{n\lambda D}{d} = \frac{\lambda D}{d}
$$

Notice that $\beta$ is directly proportional to the wavelength $\lambda$ and screen distance $D$, and inversely proportional to the slit separation $d$.

The **angular fringe width** $\alpha$ is the angle subtended by one fringe width $\beta$ at the slits:

$$
\tan\alpha = \frac{\beta}{D} = \frac{\lambda D}{d D} = \frac{\lambda}{d}
$$

For small angles ($\tan\alpha \approx \alpha$):

$$
\alpha = \frac{\beta}{D} = \frac{\lambda}{d}
$$

## Maximum Order of Interference Fringes

The formula $y = \frac{n\lambda D}{d}$ seems to allow $n$ to grow to infinity, which would put fringes infinitely far from the axis and violate the small-angle condition $y \ll D$ (that is, $\frac{n\lambda}{d} \ll 1$, or $n \ll \frac{d}{\lambda}$).

When $n$ is no longer much smaller than $\frac{d}{\lambda}$, we must drop Approximation II and return to Approximation I:

$$
\Delta x = d\sin\theta
$$

From the triangle $\triangle S_1 S_2 P$, the difference of two sides cannot exceed the third side, so the maximum possible path difference is:

$$
\Delta x_{\max} = d
$$

Equivalently, since $|\sin\theta| \le 1$, the order $n$ is bounded. This gives exact limits on how many fringes can ever appear on the screen:

- **Highest order of maxima**: Since $d\sin\theta = n\lambda \implies n = \frac{d\sin\theta}{\lambda} \le \frac{d}{\lambda}$,

$$
n_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor
$$

- **Highest order of minima**: Since $d\sin\theta = (2n - 1)\frac{\lambda}{2} \implies n - \frac{1}{2} \le \frac{d}{\lambda}$,

$$
n_{\min} = \left\lfloor \frac{d}{\lambda} + \frac{1}{2} \right\rfloor
$$

Here $\lfloor \cdot \rfloor$ denotes the greatest integer function. Counting the central maximum ($n = 0$) plus $n_{\max}$ maxima on each side, and $n_{\min}$ minima on each side:

$$
\text{Total maxima} = 2n_{\max} + 1, \qquad \text{Total minima} = 2n_{\min}
$$

## Resultant Intensity in YDSE

Knowing where bright and dark fringes lie is only half the story what is the brightness at *any* point $P$ between a maximum and a minimum?

### Equal Slit Intensities

Suppose the two slits $S_1$ and $S_2$ produce waves of equal intensity $I_0$ (and equal electric-field amplitude $E_0$) at point $P$:

$$
E_1 = E_0 \sin(\omega t), \qquad E_2 = E_0 \sin(\omega t + \phi)
$$

where the phase difference is $\phi = k\Delta x = \frac{2\pi}{\lambda}\Delta x$. Adding the two fields as phasors gives a resultant amplitude $E_0'$:

$$
E_0'^2 = E_0^2 + E_0^2 + 2E_0^2 \cos\phi = 2E_0^2(1 + \cos\phi) = 4E_0^2 \cos^2\left(\frac{\phi}{2}\right)
$$

Since intensity is proportional to the square of the amplitude ($I \propto E_0'^2$), the resultant intensity at $P$ is:

$$
I = 4I_0 \cos^2\left(\frac{\phi}{2}\right)
$$

- **Maxima**: $I_{\max} = 4I_0$ when $\frac{\phi}{2} = n\pi$ ($n = 0, \pm 1, \pm 2, \dots$).
- **Minima**: $I_{\min} = 0$ when $\frac{\phi}{2} = \left(n - \frac{1}{2}\right)\pi$ ($n = 0, \pm 1, \pm 2, \dots$).

Depending on which approximation holds, you compute $\phi$ as:
- $\phi = \frac{2\pi}{\lambda} d\sin\theta$ if $D \gg d$.
- $\phi = \frac{2\pi}{\lambda} \frac{dy}{D}$ if both $D \gg d$ and $y \ll D$.

### Unequal Slit Intensities

If the two slits have different intensities $I_1$ and $I_2$ (amplitudes $E_{01}$ and $E_{02}$), then $E_0'^2 = E_{01}^2 + E_{02}^2 + 2E_{01}E_{02}\cos\phi$, which gives:

$$
I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi
$$

In this case, the dark fringes are not completely dark unless $I_1 = I_2$.

## Worked Examples

### Example 1: Large-Angle YDSE ($D = 1\text{ m}$, $d = 1\text{ mm}$, $\lambda = 0.5\text{ mm}$)

In a YDSE setup, $D = 1\text{ m}$, $d = 1\text{ mm}$, and $\lambda = \frac{1}{2}\text{ mm} = 0.5\text{ mm}$.
1. Find the distance between the 1st and central maxima on the screen.
2. Find the total number of maxima and minima obtained on the screen.

**Idea / Strategy:** Always check $\frac{d}{\lambda}$ first. If $n$ is not much smaller than $\frac{d}{\lambda}$, Approximation II ($\Delta x = \frac{dy}{D}$) fails and you must use $\Delta x = d\sin\theta$ and $y = D\tan\theta$.

**Step 1:** Check the ratio $\frac{d}{\lambda}$:

$$
\frac{d}{\lambda} = \frac{1\text{ mm}}{0.5\text{ mm}} = 2
$$

Since $n = 1$ is not much smaller than $2$, we cannot use $\Delta x = \frac{dy}{D}$. Using $D \gg d$, we apply $\Delta x = d\sin\theta$:

$$
d\sin\theta = 1 \cdot \lambda \implies \sin\theta = \frac{\lambda}{d} = \frac{1}{2} \implies \theta = 30^\circ
$$

Now find the vertical position $y$ on the screen using exact trigonometry:

$$
y = D\tan\theta = 1\text{ m} \times \tan 30^\circ = \frac{1}{\sqrt{3}}\text{ m}
$$

**Step 2:** Find the highest orders using $\Delta x_{\max} = d = 1\text{ mm}$:

$$
n_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor = \lfloor 2 \rfloor = 2
$$

$$
n_{\min} = \left\lfloor \frac{d}{\lambda} + \frac{1}{2} \right\rfloor = \lfloor 2 + 0.5 \rfloor = 2
$$

Therefore:

$$
\text{Total maxima} = 2n_{\max} + 1 = 2(2) + 1 = 5
$$

$$
\text{Total minima} = 2n_{\min} = 2(2) = 4
$$

### Example 2: Unequal Slit Intensities and High-Order Maxima

Monochromatic light of wavelength $5000\text{ \AA}$ is used in a YDSE with $d = 1\text{ mm}$ and $D = 1\text{ m}$. The intensities at the two slits are $I_1 = 4I_0$ and $I_2 = I_0$. Find:
1. Fringe width $\beta$.
2. Distance of the 5th minimum from the central maximum.
3. Intensity at $y = \frac{1}{3}\text{ mm}$.
4. Distance of the 1000th maximum from the central maximum.
5. Distance of the 5000th maximum from the central maximum.

**Idea / Strategy:** Use small-angle formulas when $n \ll \frac{d}{\lambda}$, use the general unequal-slit intensity formula for $I_1 \ne I_2$, and switch to $d\sin\theta$ or $n_{\max}$ when $n$ becomes comparable to or larger than $\frac{d}{\lambda}$.

**Step 1 (Fringe width):**

$$
\beta = \frac{\lambda D}{d} = \frac{5000 \times 10^{-10}\text{ m} \times 1\text{ m}}{1 \times 10^{-3}\text{ m}} = 0.5\text{ mm}
$$

**Step 2 (5th minimum):** For $n = 5$:

$$
y = \frac{(2n - 1)\lambda D}{2d} = \frac{(2 \times 5 - 1) \times 0.5\text{ mm}}{2} = \frac{9 \times 0.5\text{ mm}}{2} = 2.25\text{ mm}
$$

**Step 3 (Intensity at $y = \frac{1}{3}\text{ mm}$):** Since $y \ll D$, $\Delta x = \frac{dy}{D}$, so the phase difference is:

$$
\Delta\phi = \frac{2\pi}{\lambda} \frac{dy}{D} = \frac{2\pi \times (10^{-3}\text{ m}) \times \left(\frac{1}{3} \times 10^{-3}\text{ m}\right)}{(5 \times 10^{-7}\text{ m}) \times 1\text{ m}} = \frac{4\pi}{3}
$$

Using $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\Delta\phi$:

$$
I = 4I_0 + I_0 + 2\sqrt{4I_0^2}\cos\left(\frac{4\pi}{3}\right) = 5I_0 + 4I_0\left(-\frac{1}{2}\right) = 3I_0
$$

**Step 4 (1000th maximum):** First check $\frac{d}{\lambda}$:

$$
\frac{d}{\lambda} = \frac{10^{-3}\text{ m}}{0.5 \times 10^{-6}\text{ m}} = 2000
$$

Since $n = 1000$ is not much smaller than $2000$, we must use $\Delta x = d\sin\theta$:

$$
d\sin\theta = 1000\lambda \implies \sin\theta = \frac{1000\lambda}{d} = \frac{1}{2} \implies \theta = 30^\circ
$$

$$
y = D\tan\theta = 1\text{ m} \times \tan 30^\circ = \frac{1}{\sqrt{3}}\text{ m}
$$

**Step 5 (5000th maximum):** The highest possible order of maxima is:

$$
n_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor = 2000
$$

Since $5000 > 2000$, the 5000th maximum is **not possible** on the screen.

### Example 3: 3rd Dark Fringe Path Difference and Position

1. Find the path difference for the 3rd dark fringe when light of wavelength $\lambda = 6000\text{ \AA}$ is used.
2. In a YDSE with $d = 1\text{ mm}$, $D = 1\text{ m}$, and $\lambda = 500\text{ nm}$, find the distance of the 3rd minimum from the central maximum.

**Idea / Strategy:** For the $n$th dark fringe (minimum), the path difference is $\Delta x = (2n - 1)\frac{\lambda}{2}$ and the position (when $y \ll D$) is $y = \frac{(2n - 1)\lambda D}{2d}$.

**Part 1:** With $n = 3$ and $\lambda = 6000 \times 10^{-10}\text{ m} = 6 \times 10^{-7}\text{ m}$:

$$
\Delta x = (2n - 1)\frac{\lambda}{2} = (2 \times 3 - 1) \times \frac{6 \times 10^{-7}\text{ m}}{2} = 5 \times 3 \times 10^{-7}\text{ m} = 1.5 \times 10^{-6}\text{ m} = 1.5\text{ }\mu\text{m}
$$

**Part 2:** With $n = 3$, $d = 1\text{ mm} = 10^{-3}\text{ m}$, $D = 1\text{ m}$, and $\lambda = 500\text{ nm} = 5 \times 10^{-7}\text{ m}$:

$$
y = \frac{(2n - 1)\lambda D}{2d} = \frac{(2 \times 3 - 1) \times 5 \times 10^{-7}\text{ m} \times 1\text{ m}}{2 \times 10^{-3}\text{ m}} = \frac{5 \times 5 \times 10^{-7}}{2 \times 10^{-3}}\text{ m} = 1.25 \times 10^{-3}\text{ m} = 1.25\text{ mm}
$$

### Example 4: Initial Phase Difference $\frac{\pi}{4}$ with $d = \frac{\lambda}{4}$

Two identical radiators have a separation of $d = \frac{\lambda}{4}$ and an initial phase difference of $\phi_0 = \frac{\pi}{4}$. Find the intensity on a distant screen at an angle $\theta = 30^\circ$, where $I_0$ is the intensity at that point due to one radiator.

**Idea / Strategy:** The total phase difference $\phi$ is the sum of the initial phase difference $\phi_0$ and the phase difference $\phi'$ caused by the path difference $\Delta x = d\sin\theta$.

**Step 1:** Compute the phase difference due to path difference:

$$
\phi' = \frac{2\pi}{\lambda} \Delta x = \frac{2\pi}{\lambda}(d\sin\theta) = \frac{2\pi}{\lambda} \left(\frac{\lambda}{4} \sin 30^\circ\right) = \frac{2\pi}{\lambda} \left(\frac{\lambda}{8}\right) = \frac{\pi}{4}
$$

**Step 2:** Find the total phase difference:

$$
\phi = \phi_0 + \phi' = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}
$$

**Step 3:** Apply the equal-intensity interference formula:

$$
I = 4I_0 \cos^2\left(\frac{\phi}{2}\right) = 4I_0 \cos^2\left(\frac{\pi}{4}\right) = 4I_0 \left(\frac{1}{\sqrt{2}}\right)^2 = 2I_0
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Exact path difference | $\Delta x = \sqrt{\left(y + \frac{d}{2}\right)^2 + D^2} - \sqrt{\left(y - \frac{d}{2}\right)^2 + D^2}$ | Exact difference $S_1P - S_2P$ ($\text{m}$) |
| Path difference (Approx. I) | $\Delta x = d\sin\theta$ | Valid for $D \gg d$ ($\text{m}$) |
| Path difference (Approx. II) | $\Delta x = \frac{dy}{D}$ | Valid for $D \gg d$ and $y \ll D$ ($\text{m}$) |
| Position of $n$th maximum | $y = \frac{n\lambda D}{d}$ | $n = 0, \pm 1, \pm 2, \dots$ ($\text{m}$) |
| Position of $n$th minimum | $y = \frac{(2n - 1)\lambda D}{2d}$ ($n \ge 1$) | $n = 1, 2, 3, \dots$ ($\text{m}$) |
| Fringe width | $\beta = \frac{\lambda D}{d}$ | Spacing between successive maxima/minima ($\text{m}$) |
| Angular fringe width | $\alpha = \frac{\beta}{D} = \frac{\lambda}{d}$ | Angular spacing ($\text{rad}$) |
| Highest order of maxima | $n_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor$ | Total maxima $= 2n_{\max} + 1$ (dimensionless) |
| Highest order of minima | $n_{\min} = \left\lfloor \frac{d}{\lambda} + \frac{1}{2} \right\rfloor$ | Total minima $= 2n_{\min}$ (dimensionless) |
| Intensity (equal slits) | $I = 4I_0 \cos^2\left(\frac{\phi}{2}\right)$ | $\phi = \frac{2\pi}{\lambda}\Delta x$, $I_0$ = single-slit intensity |
| Intensity (unequal slits) | $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$ | General interference intensity ($\text{W/m}^2$) |

## Common Mistakes and JEE Traps

1. **Using $y = \frac{n\lambda D}{d}$ when $n$ is comparable to $\frac{d}{\lambda}$**
   - **Wrong:** Plugging $n = 1000$ into $y = n\beta$ when $\frac{d}{\lambda} = 2000$ to get $y = 0.5\text{ m}$.
   - **Right:** Check if $n \ll \frac{d}{\lambda}$ first. When $n$ is comparable to $\frac{d}{\lambda}$, use $d\sin\theta = n\lambda$ and $y = D\tan\theta$ (which gives $\theta = 30^\circ$ and $y = \frac{1}{\sqrt{3}}\text{ m} \approx 0.577\text{ m}$).

2. **Confusing $n$ for the $n$th minimum**
   - **Wrong:** Using $\Delta x = (2n + 1)\frac{\lambda}{2}$ with $n = 3$ for the 3rd dark fringe, giving $\frac{7\lambda}{2}$.
   - **Right:** For $n = 1, 2, 3, \dots$, the $n$th minimum has $\Delta x = (2n - 1)\frac{\lambda}{2}$, so the 3rd dark fringe corresponds to $\frac{5\lambda}{2}$.

3. **Forgetting to add initial phase difference $\phi_0$**
   - **Wrong:** Setting $\phi = \frac{2\pi}{\lambda} d\sin\theta$ even when the two sources have a built-in phase difference $\phi_0$.
   - **Right:** Always use $\phi_{\text{total}} = \phi_0 + \frac{2\pi}{\lambda} \Delta x$ before plugging into $I = 4I_0\cos^2\left(\frac{\phi}{2}\right)$.

4. **Using $I = 4I_0\cos^2\left(\frac{\phi}{2}\right)$ for unequal slit intensities**
   - **Wrong:** Assuming $I_{\min} = 0$ when $I_1 \ne I_2$.
   - **Right:** Use $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$; the minimum intensity is $(\sqrt{I_1} - \sqrt{I_2})^2 > 0$.

## Quick Check (Try It Yourself)

1. In a YDSE, $d = 2\text{ mm}$, $D = 2\text{ m}$, and $\lambda = 600\text{ nm}$. Find the fringe width $\beta$ and the angular fringe width $\alpha$.

<details>
<summary>Show Answer & Explanation</summary>

Using the fringe width formula:

$$
\beta = \frac{\lambda D}{d} = \frac{600 \times 10^{-9}\text{ m} \times 2\text{ m}}{2 \times 10^{-3}\text{ m}} = 6 \times 10^{-4}\text{ m} = 0.6\text{ mm}
$$

Using the angular fringe width formula:

$$
\alpha = \frac{\lambda}{d} = \frac{600 \times 10^{-9}\text{ m}}{2 \times 10^{-3}\text{ m}} = 3 \times 10^{-4}\text{ rad}
$$

</details>

2. A YDSE has slit separation $d = 1.4\text{ mm}$ and uses light of wavelength $\lambda = 0.4\text{ mm}$. How many total maxima and total minima are formed on the screen?

<details>
<summary>Show Answer & Explanation</summary>

First compute $\frac{d}{\lambda} = \frac{1.4\text{ mm}}{0.4\text{ mm}} = 3.5$.

- Highest order of maxima: $n_{\max} = \lfloor 3.5 \rfloor = 3$, so total maxima $= 2(3) + 1 = 7$.
- Highest order of minima: $n_{\min} = \lfloor 3.5 + 0.5 \rfloor = \lfloor 4.0 \rfloor = 4$, so total minima $= 2(4) = 8$.

</details>

3. Two coherent slits have intensities $I_1 = 9I_0$ and $I_2 = I_0$. What is the resultant intensity at a point where the phase difference between the waves is $\phi = \frac{2\pi}{3}$?

<details>
<summary>Show Answer & Explanation</summary>

Using the unequal-slit intensity formula:

$$
I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi
$$

Substitute $I_1 = 9I_0$, $I_2 = I_0$, and $\cos\left(\frac{2\pi}{3}\right) = -\frac{1}{2}$:

$$
I = 9I_0 + I_0 + 2\sqrt{9I_0^2}\left(-\frac{1}{2}\right) = 10I_0 - 3I_0 = 7I_0
$$

</details>

