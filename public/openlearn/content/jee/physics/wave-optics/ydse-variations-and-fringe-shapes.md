# YDSE Variations and Fringe Shapes

## Introduction

In a standard Young's Double-Slit Experiment (YDSE), we shine a single-colour (monochromatic) laser through two parallel slits in air and observe equally spaced, identical bright and dark bands on a screen. Real-world optics and JEE problems, however, rarely stay that simple. What happens if you use ordinary white light, submerge the entire setup in water, replace the long slits with tiny pinholes, tilt the incoming beam, or slip a thin piece of glass in front of one slit?

Each of these modifications alters either the **wavelength** of light, the **geometry** of the setup, or the **optical path** travelled by one of the beams. Understanding how the interference pattern responds to each change turns a single experiment into a precision measurement tool used in optical testing, thin-film metrology, and locating the true zero-order fringe.

Think of two runners starting a race side by side on identical tracks. If one runner's track is suddenly covered in mud (a denser medium or glass slab), that runner slows down and falls behind even though the physical distance looks the same. To finish tied (constructive interference), the other runner must take a slightly longer path. That is the entire secret behind YDSE variations: **fringes always chase the point of equal optical path (or constant phase difference)**.

**Prerequisites:** Before starting this lesson, you should be comfortable with standard YDSE path difference ($\Delta x = d\sin\theta \approx \frac{yd}{D}$), conditions for maxima ($\Delta x = n\lambda$) and minima ($\Delta x = (2n - 1)\frac{\lambda}{2}$), and fringe width ($\beta = \frac{\lambda D}{d}$).

---

## YDSE with White Light

When monochromatic light is used in YDSE, every bright fringe looks identical, making it impossible to tell which bright band is the central maximum ($n = 0$). Using **white light** solves this problem immediately because white light contains all visible wavelengths (from violet around $380\text{ nm}$ to red around $700\text{ nm}$), and each wavelength forms its own fringe pattern with a different fringe width $\beta = \frac{\lambda D}{d}$.

![White light interference fringe pattern showing a white central maximum flanked by coloured fringes](assets/white-light-interference.webp)
*Figure: White light interference produces a bright white central fringe at zero path difference, surrounded by a few coloured fringes that fade into uniform white illumination.*

At the geometric centre of the screen, the path difference is $\Delta x = 0$ for every wavelength simultaneously. Because every colour satisfies the constructive interference condition $\Delta x = 0 \cdot \lambda = 0$ at this single point, all colours overlap constructively to produce a bright **white central maximum**.

Moving slightly away from the centre, the path difference $\Delta x = S_2 P - S_1 P$ increases, and different colours fall out of phase at different positions:

- **Reddish fringe near the centre:** At a point $P$ where $\Delta x = S_2 P - S_1 P = \frac{\lambda_{\text{violet}}}{2} = 190\text{ nm}$, violet light undergoes complete destructive interference. With violet missing from the white spectrum, the resulting line appears **reddish**.
- **Violet fringe slightly farther out:** At a point where $\Delta x = S_2 P - S_1 P = \frac{\lambda_{\text{red}}}{2} = 350\text{ nm}$, red light undergoes complete destructive interference, leaving the fringe rich in shorter wavelengths so it appears **violet**.
- **Fading to uniform white:** Far from the central fringe, $\Delta x$ becomes large enough that many visible wavelengths satisfy $\Delta x = n\lambda$ simultaneously. For example, at $S_2 P - S_1 P = 3000\text{ nm}$, constructive interference occurs for wavelengths given by:

$$
\lambda = \frac{3000}{n}\text{ nm}
$$

In the visible region, this includes $750\text{ nm}$ (red, $n = 4$), $600\text{ nm}$ (yellow, $n = 5$), $500\text{ nm}$ (greenish-yellow, $n = 6$), and $428.6\text{ nm}$ (violet, $n = 7$). Because so many colours across the spectrum reinforce at once, the unaided eye perceives **uniform white illumination** and the coloured fringes disappear.

Thus, white light produces a **white central fringe** at zero path difference, flanked by a **few coloured fringes** on both sides, which quickly fade into **uniform white light** making white light ideal for locating the central maximum.

---

## Coinciding Fringes and Missing Wavelengths

When two or more wavelengths are present simultaneously, two common questions arise: where do bright fringes of two wavelengths land on top of each other, and which wavelengths disappear at a specific point on a white-light screen?

### Coinciding Bright Fringes (LCM Method)

Suppose a beam contains two wavelengths $\lambda_1$ and $\lambda_2$. At the central maximum ($y = 0$), both wavelengths have their $0$th-order bright fringe. Away from the centre, the $n_1$-th bright fringe of $\lambda_1$ coincides with the $n_2$-th bright fringe of $\lambda_2$ at a distance $y$ when:

$$
y = n_1 \beta_1 = n_2 \beta_2
$$

Because $n_1$ and $n_2$ must be positive integers, the **least non-zero distance** from the central maximum where two bright fringes coincide is simply the **Least Common Multiple (LCM)** of their fringe widths $\beta_1$ and $\beta_2$:

$$
y_{\text{min}} = \text{LCM}(\beta_1, \beta_2)
$$

### Example 1: Least Distance for Coinciding Bright Fringes

A beam of light consisting of wavelengths $6000\text{ \AA}$ and $4500\text{ \AA}$ is used in a YDSE with $D = 1\text{ m}$ and $d = 1\text{ mm}$. Find the least distance from the central maximum where bright fringes due to the two wavelengths coincide.

**Idea / Strategy:** Calculate the individual fringe widths $\beta_1$ and $\beta_2$, then take their LCM to find the smallest non-zero position $y$ where an integer multiple of both fringe widths matches.

1. Convert wavelengths to metres and compute $\beta_1$ for $\lambda_1 = 6000\text{ \AA} = 6000 \times 10^{-10}\text{ m}$:

$$
\beta_1 = \frac{\lambda_1 D}{d} = \frac{6000 \times 10^{-10} \times 1}{10^{-3}} = 0.6\text{ mm}
$$

2. Compute $\beta_2$ for $\lambda_2 = 4500\text{ \AA} = 4500 \times 10^{-10}\text{ m}$:

$$
\beta_2 = \frac{\lambda_2 D}{d} = \frac{4500 \times 10^{-10} \times 1}{10^{-3}} = 0.45\text{ mm}
$$

3. Equate positions for the $n_1$-th maximum of $\lambda_1$ and $n_2$-th maximum of $\lambda_2$:

$$
y = n_1 \beta_1 = n_2 \beta_2 = \text{LCM}(0.6\text{ mm}, 0.45\text{ mm}) = 1.8\text{ mm}
$$

Here $n_1 = \frac{1.8}{0.6} = 3$ and $n_2 = \frac{1.8}{0.45} = 4$. Thus, at $y = 1.8\text{ mm}$, the **3rd maximum** of $6000\text{ \AA}$ and the **4th maximum** of $4500\text{ \AA}$ coincide.

### Missing Wavelengths in a White-Light Spectrum

If you place a narrow slit on the viewing screen at a fixed position $y$ and pass the light reaching that point through a prism, you see a continuous spectrum with dark gaps the **missing wavelengths** that suffered destructive interference at $y$.

At position $y$, the path difference is fixed at $\Delta x = \frac{yd}{D}$. Any wavelength $\lambda$ satisfying the minima condition $\Delta x = (2n - 1)\frac{\lambda}{2}$ will be absent:

$$
\lambda = \frac{2 \Delta x}{2n - 1}, \quad n = 1, 2, 3, \dots
$$

### Example 2: Finding Missing Lines in the Visible Spectrum

White light is used in a YDSE with $D = 1\text{ m}$ and $d = 0.9\text{ mm}$. Light reaching the screen at position $y = 1\text{ mm}$ is passed through a prism and its spectrum is obtained. Find the missing lines in the visible region of this spectrum.

**Idea / Strategy:** First compute the fixed path difference $\Delta x$ at $y = 1\text{ mm}$, then solve $\Delta x = (2n - 1)\frac{\lambda}{2}$ for $\lambda$ across integer orders $n = 1, 2, 3, \dots$ and pick the wavelengths that fall in the visible range.

1. Calculate the path difference at $y = 1\text{ mm} = 1 \times 10^{-3}\text{ m}$:

$$
\Delta x = \frac{yd}{D} = \frac{(1 \times 10^{-3})(0.9 \times 10^{-3})}{1} = 9 \times 10^{-7}\text{ m} = 900\text{ nm}
$$

2. Apply the destructive interference condition $\Delta x = (2n - 1)\frac{\lambda}{2}$:

$$
\lambda = \frac{2 \Delta x}{2n - 1} = \frac{1800}{2n - 1}\text{ nm}
$$

3. Substitute $n = 1, 2, 3, 4, \dots$:

$$
\lambda = \frac{1800}{1}, \frac{1800}{3}, \frac{1800}{5}, \frac{1800}{7}, \dots = 1800\text{ nm},\; 600\text{ nm},\; 360\text{ nm},\; 257.1\text{ nm}, \dots
$$

Of these, **$600\text{ nm}$** and **$360\text{ nm}$** lie in the visible range and will appear as missing lines in the spectrum.

---

## YDSE Immersed in a Liquid Medium

What happens when the entire YDSE apparatus (slits and screen) is submerged in a transparent liquid of refractive index $\mu$?

The **frequency** $f$ of light is set by the source and never changes when entering a medium, while the speed of light drops from $c$ to $v = \frac{c}{\mu}$. Because $v = f\lambda$, the wavelength shrinks by a factor of $\mu$:

$$
\lambda_{\text{medium}} = \frac{\lambda_0}{\mu}
$$

where $\lambda_0$ is the wavelength in vacuum (or air). Since the slit separation $d$ and screen distance $D$ are unchanged, the fringe width $\beta = \frac{\lambda D}{d}$ scales down in the exact same ratio:

$$
\beta_{\text{medium}} = \frac{\lambda_{\text{medium}} D}{d} = \frac{\beta}{\mu}
$$

For instance, if the fringe width in air is $\beta = 0.6\text{ mm}$ and the apparatus is immersed in a medium of refractive index $\mu = 1.5$, the new fringe width becomes $\beta_{\text{medium}} = \frac{0.6}{1.5} = 0.4\text{ mm}$. In general, immersing YDSE in a denser medium ($\mu > 1$) compresses the fringe pattern closer together.

---

## Shape of Interference Fringes with Pinholes

In a textbook YDSE, the sources $S_1$ and $S_2$ are long parallel slits, which produce straight fringes. What if we replace the two slits with **two tiny pinholes** $S_1$ and $S_2$?

An interference fringe is the locus of all points $P$ in space where the path difference from the two point sources remains constant:

$$
S_2 P - S_1 P = \Delta = \text{constant}
$$

In geometry, the locus of a point whose difference of distances from two fixed points ($S_1$ and $S_2$) is constant is a **hyperbola** with foci at $S_1$ and $S_2$:

- $\Delta = 0$ gives the perpendicular bisector (central maximum).
- $\Delta = \pm \frac{\lambda}{2}$ gives the 1st minima.
- $\Delta = \pm \lambda$ gives the 1st maxima.
- $\Delta = \pm \frac{3\lambda}{2}$ gives the 2nd minima, and so on.

In three dimensions, revolving these hyperbolas around the line joining the pinholes (the $S_1 S_2$ axis, taken along the $Y$-axis) creates a family of **hyperboloids of revolution**. The fringe shape you actually see depends on how the viewing screen slices through these 3D surfaces:

| Screen Orientation | Plane of Screen | Fringe Shape Observed | Special Details |
| :--- | :--- | :--- | :--- |
| Perpendicular to $X$-axis (standard setup) | $YZ$ plane | Hyperbolic fringes | Central fringe ($\Delta = 0$) is a straight line |
| Parallel to $XY$ plane | $XY$ plane | Hyperbolic fringes | Symmetric hyperbolas opening along $Y$-axis |
| Perpendicular to $Y$-axis (axis $S_1 S_2$) | $XZ$ plane | Concentric circles | Centre lies on $S_1 S_2$; central fringe is bright if $S_1 S_2 = n\lambda$ and dark if $S_1 S_2 = (2n - 1)\frac{\lambda}{2}$ |

---

## YDSE with Oblique Incidence

In standard YDSE, the incident plane wavefront arrives head-on (perpendicular to the slit plane), so both slits $S_1$ and $S_2$ are illuminated in phase. Now suppose the incident rays arrive at an inclination $\theta_0$ to the axis of symmetry, tilting downward toward the lower slit $S_2$.

![Schematic diagram of Young's double-slit interference with light waves](content/jee/physics/electromagnetic-waves/assets/double-slit-interference.webp)
*Figure: Standard Young's double-slit geometry; tilting the incident beam by an angle shifts the zero-path-difference point away from the screen's geometric centre.*

Because the wavefront is tilted, the wave reaching the lower slit $S_2$ must travel an **extra distance $d\sin\theta_0$** before even reaching the slit! After passing through the slits, the two waves travel to a point $P$ on the screen at angular position $\theta$ (with $d \ll D$). We must combine the pre-slit path difference with the post-slit path difference:

1. **For points $P_1$ above the geometric centre $O$:** Before the slits, the $S_2$ ray already lags by $d\sin\theta_0$. After the slits, $S_2 P_1$ is also longer than $S_1 P_1$ by $d\sin\theta_1$. The two path lags add together:

$$
\Delta x = d\sin\theta_0 + (S_2 P_1 - S_1 P_1) = d(\sin\theta_0 + \sin\theta)
$$

2. **For points $P_2$ below $O$:** After the slits, the $S_1$ ray travels the longer path ($S_1 P_2 - S_2 P_2 = d\sin\theta_2$), which partially or fully cancels the pre-slit lag $d\sin\theta_0$:

$$
\Delta x = \left| d\sin\theta_0 - (S_1 P_2 - S_2 P_2) \right| = \left| d\sin\theta_0 - d\sin\theta \right|
$$

The **central maximum** ($\Delta x = 0$) occurs where the two lags cancel completely:

$$
d\sin\theta_0 - d\sin\theta_2 = 0 \implies \theta_2 = \theta_0
$$

This shifted central maximum is located at point $O'$ below $O$, right along the undeviated direction of the incident rays. Summarizing all three regions of the screen:

$$
\Delta x = \begin{cases} d(\sin\theta_0 + \sin\theta) & \text{for points above } O \\ d(\sin\theta_0 - \sin\theta) & \text{for points between } O \text{ and } O' \\ d(\sin\theta - \sin\theta_0) & \text{for points below } O' \end{cases}
$$

### Example 3: Oblique Incidence Analysis

In a YDSE with $D = 1\text{ m}$ and $d = 1\text{ mm}$, light of wavelength $500\text{ nm}$ is incident at an angle of $0.57^\circ$ with respect to the axis of symmetry of the setup, where $O$ is the centre of symmetry of the screen. Find:
1. The position of the central maximum.
2. The intensity at point $O$ in terms of the central maximum intensity $I_0$.
3. The number of maxima lying between $O$ and the central maximum.

**Idea / Strategy:** Use $\theta = \theta_0$ (with small-angle radian conversion $1\text{ rad} \approx 57^\circ$) to locate the central maximum $O'$, then evaluate $\Delta x$ at $O$ ($\theta = 0$) to find its fringe order and count the maxima strictly in between.

1. **Position of the central maximum:** The central maximum occurs at $\theta = \theta_0 = 0.57^\circ$ below $O$. Converting to radians ($\theta_0 = \frac{0.57}{57}\text{ rad} = 10^{-2}\text{ rad}$):

$$
y = -D\tan\theta_0 \approx -D\theta_0 = -1\text{ m} \times 10^{-2}\text{ rad} = -1\text{ cm}
$$

So the central maximum is $1\text{ cm}$ below $O$.

2. **Intensity at point $O$:** At $O$, $\theta = 0$, so the path difference is:

$$
\Delta x = d\sin\theta_0 \approx d\theta_0 = (1\text{ mm})(10^{-2}\text{ rad}) = 10^{-5}\text{ m} = 10{,}000\text{ nm}
$$

Dividing by $\lambda = 500\text{ nm}$:

$$
\frac{\Delta x}{\lambda} = \frac{10{,}000}{500} = 20 \implies \Delta x = 20\lambda
$$

Point $O$ corresponds to the **20th maximum**, so the intensity at $O$ is **$I_0$**.

3. **Number of maxima between $O$ and the central maximum:** Between the 0th maximum (at $O'$) and the 20th maximum (at $O$), excluding both endpoints, lie the maxima of orders $n = 1, 2, \dots, 19$. Therefore, there are **19 maxima** strictly between $O$ and the central maximum.

---

## Geometrical Path, Optical Path, and Thin Glass Slab Shift

Before inserting a glass slab into a YDSE beam, we must distinguish between the physical distance light travels and the phase it accumulates.

### Geometrical Path vs. Optical Path

The actual physical distance travelled by light in a medium is called the **geometrical path** ($\Delta x$). For a wave $E = E_0 \sin(\omega t - kx + \phi)$ travelling a distance $\Delta x$ in a medium of refractive index $\mu$ (where speed is $v = \frac{c}{\mu}$ and angular frequency $\omega$ is independent of the medium), the phase change is:

$$
\Delta\phi = k\Delta x = \frac{\omega}{v}\Delta x = \frac{\omega}{c}(\mu\Delta x)
$$

This shows that travelling a geometrical distance $\Delta x$ in a medium of refractive index $\mu$ produces the **exact same phase change** as travelling a distance $\mu\Delta x$ in vacuum. We define the **optical path length** as:

$$
\Delta x_{\text{opt}} = \mu\Delta x
$$

In terms of optical path length and vacuum wavelength $\lambda_0$:

$$
\Delta\phi = \frac{\omega}{c}\Delta x_{\text{opt}} = \frac{2\pi}{\lambda_0}\Delta x_{\text{opt}}
$$

Equivalently, using the geometrical path $\Delta x$ and the medium wavelength $\lambda = \frac{\lambda_0}{\mu}$, this becomes $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$.

### Fringe Displacement with a Thin Glass Slab

Suppose we place a thin glass slab of thickness $t$ and refractive index $\mu$ in front of the upper slit $S_1$. The ray from $S_1$ now travels through thickness $t$ of glass instead of air, so its optical path increases by:

$$
\mu t - t = t(\mu - 1)
$$

The net optical path difference at any point $P$ on the screen becomes:

$$
\Delta x = S_2 P - \left[S_1 P + t(\mu - 1)\right] = (S_2 P - S_1 P) - t(\mu - 1)
$$

Using the standard approximations ($d \ll D$ and $y \ll D$):

$$
\Delta x = d\sin\theta - t(\mu - 1) \approx \frac{yd}{D} - t(\mu - 1)
$$

To find the new position of the **central bright fringe**, set $\Delta x = 0$:

$$
\frac{yd}{D} = t(\mu - 1) \implies y = OO' = \frac{(\mu - 1)tD}{d} = \frac{\beta}{\lambda}(\mu - 1)t
$$

Every other fringe shifts by the exact same amount, so the entire fringe pattern translates without changing the fringe width $\beta$. Importantly, **the shift is always toward the slit in front of which the slab is placed**:

- Slab in front of the **upper slit ($S_1$)** $\rightarrow$ pattern shifts **upward**.
- Slab in front of the **lower slit ($S_2$)** $\rightarrow$ pattern shifts **downward**.

If slabs are placed in front of *both* slits, the net shift is the difference of their individual shifts, in the direction of the slab that produces the larger optical path increase $(\mu - 1)t$.

### Example 4: Unequal Slabs in Front of Both Slits

In a YDSE with $d = 1\text{ mm}$ and $D = 1\text{ m}$, slabs of ($t_1 = 1\text{ }\mu\text{m}, \mu_1 = 3$) and ($t_2 = 0.5\text{ }\mu\text{m}, \mu_2 = 2$) are introduced in front of the upper slit $S_1$ and lower slit $S_2$, respectively. Find the shift in the fringe pattern.

**Idea / Strategy:** Compute the extra optical path $(\mu - 1)t$ added to each ray, write the net optical path difference $\Delta x$, and set $\Delta x = 0$ to find the shifted central maximum.

1. Extra optical path for light from the upper slit $S_1$:

$$
t_1(\mu_1 - 1) = 1\text{ }\mu\text{m} \times (3 - 1) = 2\text{ }\mu\text{m}
$$

2. Extra optical path for light from the lower slit $S_2$:

$$
t_2(\mu_2 - 1) = 0.5\text{ }\mu\text{m} \times (2 - 1) = 0.5\text{ }\mu\text{m}
$$

3. Net optical path difference at position $y$ above $O$:

$$
\Delta x = (S_2 P + 0.5\text{ }\mu\text{m}) - (S_1 P + 2\text{ }\mu\text{m}) = (S_2 P - S_1 P) - 1.5\text{ }\mu\text{m} = \frac{yd}{D} - 1.5\text{ }\mu\text{m}
$$

4. Set $\Delta x = 0$ for the central bright fringe:

$$
y = \frac{1.5\text{ }\mu\text{m} \times 1\text{ m}}{1\text{ mm}} = \frac{1.5 \times 10^{-6}}{10^{-3}}\text{ m} = 1.5\text{ mm}
$$

Because the upper slit gained more optical path, the whole fringe pattern shifts **$1.5\text{ mm}$ upward**.

### Example 5: Two-Slab Fringe Shift in Terms of Fringe Width

In a YDSE, fringes are observed using light of wavelength $4800\text{ \AA}$. A glass plate ($\mu_1 = 1.5$) is introduced in the path of one wave, and another plate of the same thickness $t$ ($\mu_2 = 1.8$) is introduced in the path of the other wave. The central fringe takes the position of the fifth bright fringe. Find the thickness $t$ of the plates.

**Idea / Strategy:** Each plate shifts the pattern in opposite directions; set the magnitude of the net shift $\frac{\beta}{\lambda}(\mu_2 - \mu_1)t$ equal to $5\beta$ and solve for $t$.

1. Shift due to the first plate ($\mu_1 = 1.5$, say upward):

$$
x_1 = \frac{\beta}{\lambda}(\mu_1 - 1)t
$$

2. Shift due to the second plate ($\mu_2 = 1.8$, downward):

$$
x_2 = \frac{\beta}{\lambda}(\mu_2 - 1)t
$$

3. Net shift of the fringe pattern:

$$
x_{\text{net}} = x_2 - x_1 = \frac{\beta}{\lambda}(\mu_2 - \mu_1)t
$$

4. Since the central fringe shifts to the position of the 5th bright fringe, $x_{\text{net}} = 5\beta$:

$$
5\beta = \frac{\beta}{\lambda}(1.8 - 1.5)t \implies t = \frac{5\lambda}{0.3}
$$

5. Substitute $\lambda = 4800\text{ \AA} = 4800 \times 10^{-10}\text{ m}$:

$$
t = \frac{5 \times 4800 \times 10^{-10}}{0.3} = 8 \times 10^{-6}\text{ m} = 8\text{ }\mu\text{m}
$$

The thickness of each plate is **$8\text{ }\mu\text{m}$** ($8\text{ micron}$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Least coinciding distance (2 wavelengths) | $y_{\text{min}} = \text{LCM}(\beta_1, \beta_2)$ | $\beta_1, \beta_2$ in m or mm |
| Missing wavelengths at screen position $y$ | $\lambda = \frac{2\Delta x}{2n - 1} = \frac{2yd}{(2n - 1)D}$ | $n = 1, 2, 3, \dots$; $\lambda$ in m or nm |
| Wavelength and fringe width in liquid ($\mu$) | $\lambda_{\text{med}} = \frac{\lambda_0}{\mu},\; \beta_{\text{med}} = \frac{\beta}{\mu}$ | $\mu$: refractive index (dimensionless) |
| Oblique incidence path difference ($\theta_0$) | $\Delta x = d(\sin\theta_0 + \sin\theta)$ (above $O$); $\left\|d\sin\theta_0 - d\sin\theta\right\|$ (below $O$) | Central maximum at $O'$ where $\theta_2 = \theta_0$ |
| Optical path length | $\Delta x_{\text{opt}} = \mu \Delta x$ | Equivalent vacuum path (m) |
| Slab path difference ($d \ll D$) | $\Delta x = d\sin\theta - t(\mu - 1)$ | $t$: slab thickness (m) |
| Single-slab fringe shift | $\Delta y = \frac{(\mu - 1)tD}{d} = \frac{\beta}{\lambda}(\mu - 1)t$ | Shifts toward the slit with the slab |
| Two-slab net fringe shift (equal thickness $t$) | $\Delta y_{\text{net}} = \frac{\beta}{\lambda}\left\|\mu_2 - \mu_1\right\|t$ | Shifts toward the higher-$\mu$ slab |

---

## Common Mistakes and JEE Traps

1. **Wrong direction of slab shift:**
   - **Wrong:** Thinking the fringe pattern shifts *away* from the glass slab because the wave is slowed down.
   - **Right:** The central maximum always moves to keep $\Delta x_{\text{opt}} = 0$. Since the slab adds optical path $(\mu - 1)t$ to $S_1 P$, the geometrical path $S_1 P$ must become *shorter* than $S_2 P$ to compensate so the pattern shifts **toward** the slit holding the slab.

2. **Forgetting to include $(\mu - 1)$ instead of $\mu$ for a slab:**
   - **Wrong:** Writing the extra optical path introduced by a glass slab as $\mu t$.
   - **Right:** Before the slab was inserted, light already travelled a distance $t$ in air (optical path $1 \cdot t$). Replacing air with glass of index $\mu$ changes the optical path by $\mu t - t = (\mu - 1)t$.

3. **Confusing fringe shapes on $XZ$ vs. $YZ$ planes with pinholes:**
   - **Wrong:** Assuming pinholes always produce concentric circles on the standard screen.
   - **Right:** On the standard screen perpendicular to the $X$-axis ($YZ$ plane), pinhole fringes are **hyperbolic** (with a straight central fringe). Concentric circular fringes appear only when the screen is placed perpendicular to the line joining the pinholes ($XZ$ plane).

4. **Using $\Delta x = \frac{yd}{D}$ when $\theta_0$ is not small or mixing up signs in oblique incidence:**
   - **Wrong:** Adding $d\sin\theta_0$ and $d\sin\theta$ everywhere on the screen.
   - **Right:** The pre-slit lag $d\sin\theta_0$ and post-slit difference $d\sin\theta$ **add** above $O$, **subtract** between $O$ and $O'$, and **reverse sign** below $O'$, with the central maximum at $\theta_2 = \theta_0$.

---

## Quick Check (Try It Yourself)

1. A YDSE setup has a fringe width of $0.9\text{ mm}$ in air. If the entire apparatus is immersed in a liquid of refractive index $\mu = 1.5$, what is the new fringe width?

<details>
<summary>Show Answer & Explanation</summary>

When the apparatus is immersed in a medium of refractive index $\mu$, the wavelength shrinks to $\lambda_{\text{medium}} = \frac{\lambda_0}{\mu}$, so the fringe width becomes:

$$\beta_{\text{medium}} = \frac{\beta}{\mu} = \frac{0.9\text{ mm}}{1.5} = 0.6\text{ mm}$$

</details>

2. A thin mica sheet of thickness $2 \times 10^{-6}\text{ m}$ and refractive index $\mu = 1.5$ is introduced in the path of the upper wave in a YDSE using light of wavelength $5000\text{ \AA}$. By how many fringes and in which direction does the central bright maximum shift?

<details>
<summary>Show Answer & Explanation</summary>

The fringe shift is given by:

$$\Delta y = \frac{\beta}{\lambda}(\mu - 1)t = \frac{\beta}{5000 \times 10^{-10}}(1.5 - 1)(2 \times 10^{-6}) = 2\beta$$

Because the sheet is placed in front of the upper slit, the central bright maximum shifts **2 fringes upward**.

</details>

3. In a YDSE with two pinholes $S_1$ and $S_2$ separated by $S_1 S_2 = 2.5\lambda$, a viewing screen is placed perpendicular to the line $S_1 S_2$ (in the $XZ$ plane). What is the shape of the fringes, and is the central fringe bright or dark?

<details>
<summary>Show Answer & Explanation</summary>

When the screen is placed in the $XZ$ plane (perpendicular to the axis $S_1 S_2$), the fringes are **concentric circles** centred on the axis $S_1 S_2$. Since $S_1 S_2 = 2.5\lambda = \frac{5\lambda}{2}$ is an odd half-integer multiple of $\lambda$ (matching $(2n - 1)\frac{\lambda}{2}$ for $n = 3$), the central fringe is **dark**.

</details>

