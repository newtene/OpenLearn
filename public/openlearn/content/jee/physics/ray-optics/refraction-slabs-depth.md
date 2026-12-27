## Introduction

Have you ever dipped a straight spoon into a glass of water and noticed it suddenly looks bent at the surface, or tried to grab a coin from the bottom of a swimming pool only to find it is deeper than it looks? Both illusions happen because light changes speed and therefore direction whenever it crosses from one transparent material into another.

Understanding how light bends at flat boundaries, passes through parallel glass slabs, and shifts the apparent position of objects is one of the foundational skills in geometrical optics. Whether you are designing camera lenses, analyzing optical fibers, or solving multi-layer refraction problems on the JEE, these principles appear everywhere.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic trigonometry ($\sin$, $\cos$, $\tan$, and $\cot$), the geometry of parallel lines and transversals, and the concept of a normal (a line perpendicular to a surface).

---

## Refraction of Light and Optical Density

When light travels through a uniform medium, it moves in a straight line. However, when light crosses the boundary into a different medium, some of its properties change this phenomenon is known as **refraction**.

* If light strikes the boundary at an oblique angle ($0^\circ < i < 90^\circ$), it deviates from its original straight-line path because its **speed changes** as it moves from one medium to the other.
* If light strikes the boundary perpendicularly (**normal incidence**, $i = 0^\circ$), it enters the second medium without bending ($r = 0^\circ$). Even though there is no bending, this is still called refraction because the speed and wavelength of light still change.

During refraction, **the frequency of light never changes**. Because the frequency is set by the source, it remains invariant across any boundary, while the speed $v$ and wavelength $\lambda$ adjust together ($v = f\lambda$).

### Refractive Index and Optical Density

To quantify how much a medium slows down light, we define its **refractive index** ($n$ or $\mu$). A higher refractive index means the medium is **optically denser** (light travels more slowly in it), while a lower refractive index means the medium is **optically rarer**.

For a medium with relative permeability $\mu_r$ and relative permittivity $\varepsilon_r$, the refractive index relative to vacuum is:

$$
n = \sqrt{\mu_r \varepsilon_r}
$$

Here are the standard refractive index values you will use throughout geometrical optics:

| Medium | Refractive Index ($n$ or $\mu$) | Notes |
| --- | --- | --- |
| Vacuum | $1$ | Reference medium; speed of light $c = 3 \times 10^8\text{ m/s}$ |
| Air | $\approx 1$ | Slightly greater than $1$, treated as $1$ in standard problems |
| Water (average) | $\frac{4}{3}$ | Optically denser than air |
| Glass (average) | $\frac{3}{2}$ | Optically denser than both air and water |

---

## Snell's Law and Bending of Light

Intuitively, a ray of light bends toward the slower medium just as a car rolling from smooth pavement onto mud turns toward the perpendicular if one front wheel hits the mud first. **Snell's Law** makes this exact by relating the angles of the rays (measured from the normal $NN'$) to the refractive indices, speeds, and wavelengths in the two media.

![Diagram showing an incident ray, normal line, and refracted ray bending across a boundary between two media according to Snell's law](assets/snells-law-refraction.webp)
*Figure: Refraction of a light ray across a flat interface between two media of different refractive indices, illustrating the angles measured from the normal.*

### Snell's Law Formula

For a ray passing from Medium $1$ (refractive index $n_1$) into Medium $2$ (refractive index $n_2$) with angle of incidence $i$ and angle of refraction $r$:

$$
n_1 \sin i = n_2 \sin r
$$

Equivalently, in ratio form:

$$
\frac{\sin i}{\sin r} = \frac{n_2}{n_1} = {}_1 n_2 = \frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}
$$

Here, ${}_1 n_2 = \frac{n_2}{n_1}$ is the refractive index of the second medium with respect to the first medium.

### Special Cases of Bending

Let $\delta$ be the angle of deviation (the angle between the original incident direction and the refracted ray):

1. **Normal Incidence ($i = 0^\circ$):** By Snell's law, $n_1 \sin 0^\circ = n_2 \sin r \implies r = 0^\circ$. The ray passes straight through without deviation ($\delta = 0^\circ$).
2. **Rarer to Denser Medium ($n_1 < n_2$):** Since $\sin r < \sin i$, we have $r < i$. The ray **bends towards the normal**, and the deviation is:

$$
\delta = i - r
$$

3. **Denser to Rarer Medium ($n_1 > n_2$):** Since $\sin r > \sin i$, we have $r > i$. The ray **bends away from the normal**, and the deviation is:

$$
\delta = r - i
$$

---

## Refraction Through Multiple Parallel Slabs

Suppose a stack of $m$ parallel slabs with refractive indices $n_1, n_2, n_3, \dots, n_m$ is placed one after another. Because all interfaces are parallel, the normals at every interface are also parallel. By alternate interior angles, the angle of refraction $\theta_2$ at the first interface equals the angle of incidence $\theta_2$ at the second interface, and so on down the stack.

Applying Snell's law at each consecutive interface gives:

$$
n_1 \sin \theta_1 = n_2 \sin \theta_2
$$

$$
n_2 \sin \theta_2 = n_3 \sin \theta_3
$$

Continuing this chain all the way to the $m$-th slab, every intermediate term cancels out:

$$
n_1 \sin \theta_1 = n_2 \sin \theta_2 = n_3 \sin \theta_3 = \dots = n_m \sin \theta_m
$$

Therefore, you can directly relate the first and last media without worrying about the intermediate layers:

$$
n_1 \sin \theta_1 = n_m \sin \theta_m
$$

### Continuous Variation: Variable Refractive Index Slab $n(y)$

What if the refractive index does not jump in discrete steps, but varies continuously with height $y$ as $n(y)$? We can imagine slicing the medium into infinitely many infinitesimally thin parallel horizontal slabs. At every height $y$, the same invariant holds:

$$
n(y) \sin i(y) = n_1 \sin \theta_1 = \text{constant}
$$

If the tangent to the curved ray at point $B(x, y)$ makes an angle $\theta$ with the $x$-axis, and the angle of incidence with the vertical normal is $i$, then $\theta = 90^\circ - i$. Thus, the slope of the ray's trajectory is:

$$
\frac{dy}{dx} = \tan \theta = \cot i
$$

Using $\sin i = \frac{n_1 \sin \theta_1}{n(y)}$, you can express $\cot i$ in terms of $n(y)$ and integrate $\frac{dy}{dx}$ to find the exact curved trajectory $y(x)$ of the light ray.

---

## Refraction Through a Single Parallel Slab

Consider a parallel-sided glass slab of thickness $t$ surrounded by the **same medium** (for example, air) on both sides.

![Ray diagram of light refracting through a rectangular glass slab showing lateral shift between the extended incident ray and the parallel emergent ray](assets/parallel-glass-slab.webp)
*Figure: Refraction through a parallel-sided glass slab in air: the emergent ray is parallel to the incident ray but displaced by a lateral shift.*

1. **Emergent Ray is Parallel to Incident Ray:** Applying the multiple-slab rule $n_1 \sin \theta_1 = n_m \sin \theta_m$ when $n_1 = n_m = n_{\text{air}}$, we get $\sin \theta_{\text{emergent}} = \sin i$, so the angle of emergence equals the angle of incidence $i$. Thus, the emergent ray is **parallel to the incident ray** (note that if the media on the two sides of the slab are different, the emergent ray will *not* be parallel to the incident ray).
2. **Lateral Shift ($d$):** Although the ray exits in the same direction, it is shifted sideways perpendicular to its original path. This perpendicular distance between the incident ray (extended forward) and the emergent ray is called the **lateral shift**.

### Derivation of Lateral Shift

Let the ray enter the slab of thickness $t$ at angle of incidence $i$ and refract at angle $r$.
* Inside the slab, the path length $L$ of the ray between the top and bottom faces forms the hypotenuse of a right triangle with vertical side $t$:

$$
L = \frac{t}{\cos r}
$$

* Looking at the right triangle formed by the refracted segment of length $L$, the extended incident ray, and the perpendicular lateral shift $d$, the angle between the refracted ray and the extended incident ray is $(i - r)$. Therefore:

$$
d = L \sin(i - r) = \frac{t \sin(i - r)}{\cos r}
$$

---

## Apparent Depth and Apparent Shift

When you look straight down into a swimming pool, the bottom appears closer to the surface than it actually is. This happens because rays from an underwater object $O$ bend *away* from the normal as they exit from water (denser) into air (rarer). Tracing those refracted rays backward makes them appear to diverge from a shallower virtual image $I$.

![Diagram showing refraction and apparent depth compression of a pencil partially submerged in a bowl of water](assets/apparent-depth-water.webp)
*Figure: Apparent depth effect: rays from the submerged portion bend away from the normal upon entering air, making the underwater part appear shallower than its real depth.*

### Derivation of Apparent Depth ($d'$)

Consider an object $O$ at real depth $d$ below an interface separating medium of incidence $n_i$ from medium of refraction $n_r$. An observer views $O$ at **near-normal incidence** (paraxial rays, so angles $i$ and $r$ are small).

* A ray along the normal ($OA$) passes undeviated.
* A second ray $OB$ strikes the interface at a small angle $i$ and refracts at angle $r$. Extending it back intersects the normal at the virtual image $I$ at apparent depth $d' = IA$.
* From $\triangle OAB$ and $\triangle IAB$:

$$
\tan i = \frac{AB}{d} \quad \text{and} \quad \tan r = \frac{AB}{d'}
$$

$$
\frac{\tan i}{\tan r} = \frac{d'}{d}
$$

For paraxial rays (small angles), $\tan i \approx \sin i$ and $\tan r \approx \sin r$. Applying Snell's law $\frac{\sin i}{\sin r} = \frac{n_r}{n_i}$:

$$
\frac{d'}{d} = \frac{n_r}{n_i} \implies d' = \frac{d}{\left(\frac{n_i}{n_r}\right)}
$$

Defining the relative refractive index as $n_{\text{rel}} = \frac{n_i}{n_r}$ (refractive index of the medium of incidence divided by that of the medium of refraction):

$$
d' = \frac{d}{n_{\text{rel}}}
$$

By differentiating with respect to time (for motion perpendicular to the interface relative to the surface), the apparent velocity $v'$ is related to the real velocity $v$ in the exact same way:

$$
v' = \frac{v}{n_{\text{rel}}}
$$

The **apparent shift** $S$ is the distance between the real object and its apparent image:

$$
S = d - d' = d\left(1 - \frac{1}{n_{\text{rel}}}\right)
$$

### Apparent Shift Through a Parallel Slab (Converging & Diverging Beams)

When a parallel slab of thickness $t$ and refractive index $\mu$ (placed in air) is inserted in the path of a beam of light:

* **For converging rays:** The point of convergence shifts forward by $S = t\left(1 - \frac{1}{\mu}\right)$.
* **For diverging rays:** The point of divergence (virtual image of the source) shifts forward by $S = t\left(1 - \frac{1}{\mu}\right)$.

**Key Rules for Apparent Shift:**
1. The shift $S$ is **always in the direction of light** propagation.
2. **Air slab in a medium $\mu$:** If the slab itself is made of air ($n = 1$) and the surrounding medium has refractive index $\mu$, then $n_{\text{rel}} = \frac{1}{\mu}$ (or reversing the roles gives shift $S = t(\mu - 1)$), so:

$$
S = t(\mu - 1)
$$

### Multiple Slabs and Effective Refractive Index ($\mu_{\text{eff}}$)

If $n$ parallel slabs of thicknesses $t_1, t_2, \dots, t_n$ and refractive indices $\mu_1, \mu_2, \dots, \mu_n$ are stacked between the object and the observer (in air), the total apparent shift is simply the sum of the individual shifts:

$$
S = S_1 + S_2 + \dots + S_n = \sum_{i=1}^{n} t_i \left(1 - \frac{1}{\mu_i}\right)
$$

The actual (real) depth is $d_{\text{AC}} = t_1 + t_2 + \dots + t_n$, and the total apparent depth is $d_{\text{AP}} = \frac{t_1}{\mu_1} + \frac{t_2}{\mu_2} + \dots + \frac{t_n}{\mu_n}$. Therefore, the **effective refractive index** $\mu_{\text{eff}}$ of the combination is:

$$
\mu_{\text{eff}} = \frac{d_{\text{AC}}}{d_{\text{AP}}} = \frac{t_1 + t_2 + \dots + t_n}{\frac{t_1}{\mu_1} + \frac{t_2}{\mu_2} + \dots + \frac{t_n}{\mu_n}} = \frac{\sum t_i}{\sum \left(\frac{t_i}{\mu_i}\right)}
$$

---

## Worked Examples

### Example 1: Water-Glass Interface Refraction

A beam of light is incident from water ($n_w = \frac{4}{3}$) to glass ($n_g = \frac{3}{2}$) and gets refracted at an angle of $37^\circ$. Find the angle of incidence $\theta$.

**Idea / Strategy:** Identify the incident medium (water) and refracting medium (glass), then apply Snell's law directly using $\sin 37^\circ = \frac{3}{5}$.

**Step 1:** Write Snell's law at the water-glass interface:

$$
\mu_w \sin \theta = \mu_g \sin 37^\circ
$$

**Step 2:** Substitute $\mu_w = \frac{4}{3}$, $\mu_g = \frac{3}{2}$, and $\sin 37^\circ = \frac{3}{5}$:

$$
\frac{4}{3} \sin \theta = \frac{3}{2} \left(\frac{3}{5}\right)
$$

**Step 3:** Solve for $\sin \theta$:

$$
\frac{4}{3} \sin \theta = \frac{9}{10} \implies \sin \theta = \frac{27}{40} = 0.675
$$

$$
\theta = \sin^{-1}\left(\frac{27}{40}\right)
$$

---

### Example 2: Lateral Shift Through a Glass Slab

Find the lateral shift of a light ray while it passes through a parallel glass slab of thickness $10\text{ cm}$ placed in air. The angle of incidence in air is $60^\circ$ and the angle of refraction in glass is $45^\circ$.

**Idea / Strategy:** Both sides of the slab are air, so the emergent ray is parallel to the incident ray and we can directly apply the lateral shift formula.

**Step 1:** Write the lateral shift formula:

$$
d = \frac{t \sin(i - r)}{\cos r}
$$

**Step 2:** Substitute $t = 10\text{ cm}$, $i = 60^\circ$, and $r = 45^\circ$:

$$
d = \frac{10 \sin(60^\circ - 45^\circ)}{\cos 45^\circ} = \frac{10 \sin 15^\circ}{\frac{1}{\sqrt{2}}}
$$

**Step 3:** Simplify:

$$
d = 10\sqrt{2} \sin 15^\circ\text{ cm}
$$

---

### Example 3: Grazing Incidence in a Variable Refractive Index Slab

A ray of light travelling in air is incident at a grazing angle ($i \approx 90^\circ$) at origin $A(0, 0)$ on a long rectangular slab of thickness $t = 1.0\text{ m}$. The medium has a variable refractive index $n(y) = \left[K y^{3/2} + 1\right]^{1/2}$ where $K = 1\text{ m}^{-3/2}$.
1. Obtain a relation between the slope of the trajectory at $B(x, y)$ and the angle of incidence $i$ at that point.
2. Obtain the equation for the trajectory $y(x)$.
3. Determine the coordinates $(x_1, y_1)$ of point $P$ where the ray exits the upper surface.
4. Indicate the path of the ray subsequently.

**Idea / Strategy:** Treat the medium as infinitely many thin horizontal layers so $n(y) \sin i = \text{constant}$ holds everywhere, connect $\frac{dy}{dx}$ to $\cot i$, and integrate.

**Step 1 (Slope relation):** At any point $B(x, y)$, the tangent makes an angle $\theta$ with the $x$-axis, while the angle of incidence with the vertical normal is $i$. Since $\theta = 90^\circ - i$:

$$
\frac{dy}{dx} = \tan \theta = \tan(90^\circ - i) = \cot i
$$

**Step 2 (Trajectory equation):** Applying Snell's law across continuous horizontal layers from air ($n_1 = 1$, $\theta_1 = 90^\circ$) to point $B$ where refractive index is $n = n(y)$:

$$
(1) \sin 90^\circ = n \sin i \implies \sin i = \frac{1}{n}
$$

Then $\cos i = \sqrt{1 - \sin^2 i} = \frac{\sqrt{n^2 - 1}}{n}$, which gives:

$$
\frac{dy}{dx} = \cot i = \frac{\cos i}{\sin i} = \sqrt{n^2 - 1}
$$

Substitute $n(y) = \left[y^{3/2} + 1\right]^{1/2}$ (since $K = 1$):

$$
\frac{dy}{dx} = \sqrt{\left(y^{3/2} + 1\right) - 1} = y^{3/4}
$$

Separate variables and integrate from $A(0, 0)$:

$$
\int y^{-3/4}\, dy = \int dx \implies \frac{y^{1/4}}{1/4} = x + c
$$

Since the ray passes through $(0, 0)$, $c = 0$, giving $4 y^{1/4} = x$, or:

$$
y = \left(\frac{x}{4}\right)^4
$$

**Step 3 (Exit point $P$):** At the upper surface of the slab, $y_1 = t = 1\text{ m}$. Substituting $y = 1$:

$$
1 = \left(\frac{x_1}{4}\right)^4 \implies x_1 = 4\text{ m}
$$

So the exit coordinates are $P(4\text{ m}, 1\text{ m})$.

**Step 4 (Subsequent path):** Using $n_1 \sin \theta_1 = n_m \sin \theta_m$ between the bottom air medium ($n_1 = 1$, $\theta_1 = 90^\circ$) and the top air medium ($n_m = 1$):

$$
(1)\sin 90^\circ = (1)\sin \theta_m \implies \theta_m = 90^\circ
$$

The emergent ray grazes along the upper surface, parallel to the incident ray.

---

### Example 4: Apparent Depth of an Underwater Object

An object lies $100\text{ cm}$ inside water ($n_{\text{water}} = \frac{4}{3}$). It is viewed from air nearly normally. Find the apparent depth of the object.

**Idea / Strategy:** Light travels from water (incident medium) to air (refracting medium), so $n_{\text{rel}} = \frac{n_{\text{water}}}{n_{\text{air}}}$.

**Step 1:** Compute the relative refractive index:

$$
n_{\text{rel}} = \frac{n_{\text{water}}}{n_{\text{air}}} = \frac{4/3}{1} = \frac{4}{3}
$$

**Step 2:** Apply the apparent depth formula:

$$
d' = \frac{d}{n_{\text{rel}}} = \frac{100}{4/3} = 75\text{ cm}
$$

---

### Example 5: Concave Mirror Placed Inside Water

A concave mirror of radius of curvature $R = 40\text{ cm}$ is placed inside water ($n_{\text{water}} = \frac{4}{3}$) at a depth of $30\text{ cm}$ below the water surface, with its shining surface upwards and principal axis vertical. Rays are incident from air parallel to the principal axis of the concave mirror. Find the position of the final image as seen from air.

**Idea / Strategy:** Trace the rays step by step first normal refraction into water (no bending), then reflection at the concave mirror, and finally refraction back out into air (apparent depth).

**Step 1 (Entry into water):** The incident rays strike the air-water surface normally ($i = 0^\circ$), so they pass undeviated into the water and hit the mirror parallel to its principal axis.

**Step 2 (Reflection at the mirror):** For the concave mirror, the object is at $\infty$, so it forms a real image $A$ at its focus:

$$
f = \frac{R}{2} = \frac{40}{2} = 20\text{ cm}
$$

This image $A$ is $20\text{ cm}$ above the mirror. Since the water surface is $30\text{ cm}$ above the mirror, the real depth of $A$ below the water surface is:

$$
d = 30 - 20 = 10\text{ cm}
$$

**Step 3 (Exit into air):** The reflected rays diverge from $A$ and refract from water into air. Using the apparent depth formula:

$$
d' = \frac{d}{n_w / n_a} = \frac{10}{4/3} = 7.5\text{ cm}
$$

The final image is formed $7.5\text{ cm}$ below the water surface.

---

### Example 6: Relative Velocity of a Bird and a Fish

A fish is in a pond at a depth of $36\text{ cm}$ from the water surface, and a bird is at a height of $36\text{ cm}$ above the water surface ($n_{\text{water}} = \frac{4}{3}$, $n_{\text{air}} = 1$).
1. Find the apparent height of the bird (as seen from water).
2. Find the apparent depth of the fish (as seen from air).
3. At what distance will the bird appear to the fish?
4. At what distance will the fish appear to the bird?
5. If the bird moves downward at $12\text{ cm/s}$ and the fish moves upward at $12\text{ cm/s}$, find their relative velocities with respect to each other.

**Idea / Strategy:** Always identify which medium the light starts in (incident medium) and which medium it enters (refracting medium) before computing $n_{\text{rel}} = \frac{n_i}{n_r}$.

**Step 1 (Apparent height of bird):** Light travels from the bird (air, $n_i = 1$) to the fish (water, $n_r = \frac{4}{3}$), so $n_{\text{rel}} = \frac{1}{4/3} = \frac{3}{4}$:

$$
d'_B = \frac{36}{3/4} = 48\text{ cm}
$$

**Step 2 (Apparent depth of fish):** Light travels from the fish (water, $n_i = \frac{4}{3}$) to the bird (air, $n_r = 1$), so $n_{\text{rel}} = \frac{4/3}{1} = \frac{4}{3}$:

$$
d'_F = \frac{36}{4/3} = 27\text{ cm}
$$

**Step 3 (Distance of bird as seen by fish):** The fish is $36\text{ cm}$ below the surface and sees the bird at $48\text{ cm}$ above the surface:

$$
d_B = 36 + 48 = 84\text{ cm}
$$

**Step 4 (Distance of fish as seen by bird):** The bird is $36\text{ cm}$ above the surface and sees the fish at $27\text{ cm}$ below the surface:

$$
d_F = 36 + 27 = 63\text{ cm}
$$

**Step 5 (Relative velocities):**
* **Velocity of fish with respect to bird:** The bird moves downward at $12\text{ cm/s}$, and the fish's apparent upward speed in air is $\frac{12}{4/3} = 9\text{ cm/s}$. Since they move toward each other:

$$
v_{F/B} = 12 + \frac{12}{4/3} = 12 + 9 = 21\text{ cm/s}
$$

* **Velocity of bird with respect to fish:** The fish moves upward at $12\text{ cm/s}$, and the bird's apparent downward speed in water is $\frac{12}{3/4} = 16\text{ cm/s}$. Since they move toward each other:

$$
v_{B/F} = 12 + \frac{12}{3/4} = 12 + 16 = 28\text{ cm/s}
$$

---

### Example 7: Coin Under Two Liquid Layers

A coin lies at the bottom of two immiscible liquid layers: a bottom layer of thickness $4.5\text{ cm}$ with $\mu_2 = \frac{3}{2}$, and a top layer of thickness $8\text{ cm}$ with $\mu_1 = \frac{4}{3}$. Viewed normally from air above, determine the apparent shift in the position of the coin and the effective refractive index of the combination.

**Idea / Strategy:** Add the individual shifts from each layer to find the total shift $S$, subtract from the total real depth to get the apparent depth, and take the ratio $\frac{d_{\text{AC}}}{d_{\text{AP}}}$.

**Step 1 (Total apparent shift):**

$$
S = t_1\left(1 - \frac{1}{\mu_1}\right) + t_2\left(1 - \frac{1}{\mu_2}\right)
$$

$$
S = 8\left(1 - \frac{1}{4/3}\right) + 4.5\left(1 - \frac{1}{3/2}\right) = 8\left(\frac{1}{4}\right) + 4.5\left(\frac{1}{3}\right) = 2 + 1.5 = 3.5\text{ cm}
$$

**Step 2 (Apparent depth and real depth):**
* Real depth: $t_1 + t_2 = 8 + 4.5 = 12.5\text{ cm}$
* Apparent depth from the top: $t = 12.5 - 3.5 = 9\text{ cm}$

**Step 3 (Effective refractive index):**

$$
\mu_{\text{eff}} = \frac{t_1 + t_2}{t} = \frac{12.5}{9} \approx 1.39
$$

---

### Example 8: Glass Slab in Front of a Plane Mirror

A $20\text{ cm}$ thick glass slab of refractive index $\mu = 1.5$ is kept in front of a plane mirror. Find the position of the image (relative to the mirror) as seen by an observer looking through the glass slab when a point object $O$ is kept in air at a distance of $40\text{ cm}$ from the mirror (on the side of the slab away from the mirror).

**Idea / Strategy:** Break the ray's journey into three optical events (1) refraction through the slab toward the mirror, (2) reflection at the plane mirror, and (3) refraction back through the slab toward the observer applying the shift $S = t\left(1 - \frac{1}{\mu}\right)$ in the direction of light at each pass.

**Step 1 (Event 1   Refraction through slab toward mirror):** The slab shifts the object $O$ in the direction of light (toward the mirror) by:

$$
OI_1 = t\left(1 - \frac{1}{\mu}\right) = 20\left(1 - \frac{1}{1.5}\right) = 20\left(1 - \frac{2}{3}\right) = \frac{20}{3}\text{ cm}
$$

So the distance of the virtual object $I_1$ from the mirror is:

$$
40 - \frac{20}{3} = \frac{100}{3}\text{ cm}
$$

**Step 2 (Event 2   Reflection at the plane mirror):** $I_1$ acts as the object for the plane mirror, which forms an image $I_2$ at the same distance behind the mirror:

$$
\text{Distance of } I_2 \text{ behind mirror} = \frac{100}{3}\text{ cm}
$$

**Step 3 (Event 3   Refraction back through slab toward observer):** Light now travels from the mirror back through the slab toward the observer. The slab shifts $I_2$ in the direction of light (toward the mirror/observer) by:

$$
I_3 I_2 = \frac{20}{3}\text{ cm}
$$

Therefore, the distance of the final image $I_3$ behind the mirror is:

$$
\frac{100}{3} - \frac{20}{3} = \frac{80}{3}\text{ cm}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| Refractive Index (EM) | $n = \sqrt{\mu_r \varepsilon_r}$ | Dimensionless; higher $n$ means optically denser |
| Snell's Law | $n_1 \sin i = n_2 \sin r$ | Relates angles $i, r$ (from normal) to indices $n_1, n_2$ |
| Speed & Wavelength Ratio | $\frac{\sin i}{\sin r} = \frac{n_2}{n_1} = \frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}$ | Frequency $f$ remains constant during refraction |
| Angular Deviation | $\delta = \|i - r\|$ | $i - r$ (rarer to denser); $r - i$ (denser to rarer) |
| Multiple Parallel Slabs | $n_1 \sin \theta_1 = n_m \sin \theta_m$ | First and last layers directly related |
| Lateral Shift (Parallel Slab) | $d = \frac{t \sin(i - r)}{\cos r}$ | Perpendicular shift of emergent ray ($\text{cm}$ or $\text{m}$) |
| Apparent Depth | $d' = \frac{d}{n_{\text{rel}}}$ | $n_{\text{rel}} = \frac{n_i}{n_r}$; valid for near-normal incidence |
| Apparent Velocity | $v' = \frac{v}{n_{\text{rel}}}$ | Velocity perpendicular to interface relative to surface |
| Apparent Shift (Interface) | $S = d\left(1 - \frac{1}{n_{\text{rel}}}\right)$ | Shift between real and apparent position |
| Apparent Shift (Slab in Air) | $S = t\left(1 - \frac{1}{\mu}\right)$ | Always in the direction of light propagation |
| Apparent Shift (Air Slab in $\mu$) | $S = t(\mu - 1)$ | Air slab of thickness $t$ inside medium $\mu$ |
| Total Shift (Multiple Slabs) | $S = \sum_{i=1}^{n} t_i \left(1 - \frac{1}{\mu_i}\right)$ | Sum of shifts from each slab |
| Effective Refractive Index | $\mu_{\text{eff}} = \frac{\sum t_i}{\sum (t_i / \mu_i)}$ | Ratio of total real depth to total apparent depth |

---

## Common Mistakes and JEE Traps

1. **Measuring angles from the surface instead of the normal:**
   * *Wrong:* Using the angle between the ray and the boundary interface in $n_1 \sin i = n_2 \sin r$.
   * *Right:* Always measure $i$ and $r$ from the **normal** ($NN'$) perpendicular to the interface.
2. **Reversing $n_{\text{rel}}$ when switching observer/object media:**
   * *Wrong:* Always dividing by $\mu_{\text{water}} = \frac{4}{3}$ even when a fish underwater is looking at a bird in air.
   * *Right:* Use $n_{\text{rel}} = \frac{n_{\text{incident}}}{n_{\text{refracted}}}$. Light always travels *from* the object *to* the observer, so $n_i$ is the object's medium and $n_r$ is the observer's medium.
3. **Forgetting the direction of apparent shift in mirror-slab problems:**
   * *Wrong:* Subtracting or adding $S$ blindly without tracking which way the light is moving on each pass.
   * *Right:* The shift $S = t\left(1 - \frac{1}{\mu}\right)$ is **always in the direction of light**. When light goes toward the mirror, the object shifts *toward* the mirror; after reflection, as light travels back through the slab, the mirror's image also shifts *toward* the observer (closer to the mirror).
4. **Assuming the emergent ray is always parallel to the incident ray:**
   * *Wrong:* Applying lateral shift $d = \frac{t \sin(i - r)}{\cos r}$ when a glass slab has air on one side and water on the other.
   * *Right:* The emergent ray is parallel to the incident ray **only if the medium on both sides of the parallel slab is the same**.

---

## Quick Check (Try It Yourself)

1. A ray of light enters a medium of refractive index $\mu = 1.5$ from air. If the frequency of light in air is $5 \times 10^{14}\text{ Hz}$, what is its frequency inside the medium?

<details>
<summary>Show Answer & Explanation</summary>

The frequency of light inside the medium remains **$5 \times 10^{14}\text{ Hz}$**.

During refraction, the speed and wavelength of light change, but the **frequency never changes** because it depends only on the light source.

</details>

2. A slab of air of thickness $6\text{ cm}$ is enclosed inside a large tank of water ($\mu = \frac{4}{3}$). What is the apparent shift produced by this air slab?

<details>
<summary>Show Answer & Explanation</summary>

The apparent shift is **$2\text{ cm}$** (in the direction of light).

For an air slab of thickness $t$ placed in a surrounding medium of refractive index $\mu$, the apparent shift is:

$$S = t(\mu - 1) = 6\left(\frac{4}{3} - 1\right) = 6 \times \frac{1}{3} = 2\text{ cm}$$

</details>

3. A point object lies beneath two parallel transparent layers: a $6\text{ cm}$ layer of refractive index $\frac{3}{2}$ and a $4\text{ cm}$ layer of refractive index $\frac{4}{3}$. Find the effective refractive index $\mu_{\text{eff}}$ of the combination.

<details>
<summary>Show Answer & Explanation</summary>

The effective refractive index is **$\frac{10}{7} \approx 1.43$**.

First compute the real depth and apparent depth:

$$d_{\text{AC}} = t_1 + t_2 = 6 + 4 = 10\text{ cm}$$

$$d_{\text{AP}} = \frac{t_1}{\mu_1} + \frac{t_2}{\mu_2} = \frac{6}{3/2} + \frac{4}{4/3} = 4 + 3 = 7\text{ cm}$$

Therefore:

$$\mu_{\text{eff}} = \frac{d_{\text{AC}}}{d_{\text{AP}}} = \frac{10}{7} \approx 1.43$$

</details>

