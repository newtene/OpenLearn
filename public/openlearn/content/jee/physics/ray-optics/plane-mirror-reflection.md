## Introduction

Why can you see your face clearly in a bathroom mirror, yet you see no reflection at all when looking at a painted wall or a sheet of newspaper? Both surfaces bounce light back toward your eyes, yet one preserves a crisp image while the other scatters light in every direction.

Think of a bouncing basketball. On a smooth, polished gym floor, a ball thrown at a specific angle rebounds predictably at the exact same angle. On a rough, cobblestone street, the ball hits tiny tilted surfaces and bounces off in unpredictable directions. Light behaves in much the same way at smooth and rough boundaries.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic geometry (triangles, angles on a straight line), elementary trigonometry ($\sin$, $\cos$, $\tan$), and basic 3D vectors (unit vectors $\hat{i}$, $\hat{j}$, $\hat{k}$, dot products, and cross products).

### What Is Geometrical Optics and When Does Light Travel in Straight Lines?

In everyday life, light appears to travel in straight lines, casting sharp shadows behind opaque objects. **Geometrical optics** (or ray optics) is the branch of optics that models light as straight-line **rays** traveling through uniform media and bending or bouncing only when they encounter boundaries between media.

However, light is fundamentally a wave of wavelength $\lambda$. When a beam of light passes through an aperture (opening) of width $a$, it spreads out slightly a wave phenomenon called diffraction. The angular spread $\theta$ of the beam is governed by:

$$
\sin\theta = \frac{\lambda}{a}
$$

Suppose a screen is placed at a distance $D$ from the aperture, where the beam has spread to a width $b$. From geometry, the angular spread satisfies $\frac{b - a}{2D} \approx \frac{\lambda}{a}$. This tells us that bending is considerable only when the aperture size is comparable to the wavelength ($a \simeq \lambda$). For example, diffraction is much more noticeable for sound waves than for visible light because sound has a much larger wavelength, comparable to the size of everyday doors and obstacles.

For light to travel rectilinearly (in straight lines) with negligible bending, the aperture or obstacle size $a$ must be much larger than $D\lambda$:

$$
a \gg D\lambda
$$

In almost all everyday optical situations involving mirrors, lenses, and prisms, this condition is easily satisfied, allowing us to treat light propagation using straight rays.

## Reflection of Light

When light rays strike the boundary between two media such as air and glass a portion of the light turns back into the same medium. This phenomenon is called **reflection of light**.

### Regular vs. Diffused Reflection

Depending on the smoothness of the reflecting surface, reflection falls into two categories:

![Comparison of specular reflection on a smooth surface and diffuse reflection on a rough surface](assets/specular-diffuse-reflection.webp)
*Figure: Regular (specular) reflection keeps parallel rays parallel, whereas diffused reflection scatters rays in many directions from surface irregularities.*

| Feature | Regular Reflection | Diffused Reflection |
| :--- | :--- | :--- |
| **Surface type** | Smooth, flat plane surface (e.g., a mirror) | Rough, irregular surface (e.g., a wall or newspaper) |
| **Behavior of parallel rays** | Reflected rays remain parallel, concentrating high intensity in one direction | Individual rays obey the law of reflection locally, but reflect in many directions due to surface irregularities |
| **Image formation** | Forms a clear, sharp image | Does not form a visible image (you cannot see your face in a wall) |
| **Everyday role** | Used in mirrors and optical instruments | Enables us to see non-luminous objects from any viewing position |

### Key Terminologies and Laws of Reflection

To describe reflection precisely at any point on a surface, we draw a perpendicular line to the surface at the point where the ray strikes, called the **normal**.

![Incident ray, normal, and reflected ray on a flat mirror showing equal angles of incidence and reflection](assets/law-of-reflection.webp)
*Figure: Law of reflection at a plane mirror: the incident ray, reflected ray, and normal lie in the same plane with equal angles of incidence and reflection.*

- **Angle of incidence ($i$):** The angle between the incident ray and the normal to the reflecting surface.
- **Angle of reflection ($r$):** The angle between the reflected ray and the normal to the reflecting surface.
- **Angle of deviation ($\delta$):** The angle between the direction of the reflected ray and the original direction of the incident ray (the path the ray would have taken in the absence of the reflecting surface).

Reflection is governed by two fundamental **laws of reflection**:

1. **Coplanarity:** The incident ray, the reflected ray, and the normal at the point of incidence all lie in the same plane, called the **plane of incidence** (or plane of reflection). If $\hat{e}$, $\hat{r}$, and $\hat{n}$ are unit vectors along the incident ray, reflected ray, and outward normal respectively, their scalar triple product vanishes:

$$
\hat{e} \cdot (\hat{n} \times \hat{r}) = 0
$$

2. **Equality of angles:** The angle of incidence equals the angle of reflection:

$$
\angle i = \angle r
$$

### Vector Form of the Law of Reflection

In 3D problems especially when a mirror is tilted in space tracking angles in multiple planes is tedious. Expressing the law of reflection in vector form gives a single, powerful equation that works in any orientation.

**Derivation via Vector Addition:**
Let $\hat{e}$ be the unit vector along the incident ray (pointing toward the mirror), $\hat{r}$ be the unit vector along the reflected ray (pointing away from the mirror), and $\hat{n}$ be the unit normal vector pointing away from the reflecting surface.

Consider equal lengths $a$ along the incident ray (from point $A$ to the point of incidence $B$) and along the reflected ray (from $B$ to point $C$). Let $D$ be the point on the normal line directly between $A$ and $C$, so that $\vec{AD} = -\vec{CD}$.

From triangle vector addition:

$$
\vec{AB} + \vec{BD} = \vec{AD} \quad \text{and} \quad \vec{CB} + \vec{BD} = \vec{CD}
$$

Since $\vec{AD} = -\vec{CD}$, adding or equating gives $\vec{AB} + \vec{BD} = \vec{BC} + \vec{DB}$, which rearranges to $\vec{AB} + 2\vec{BD} = \vec{BC}$. Notice that $\vec{AB} = a\hat{e}$, $\vec{BC} = a\hat{r}$, and the component of length $a$ along the normal is $a\cos i$, so $\vec{BD} = (a\cos i)\hat{n}$. Substituting these in:

$$
a\hat{e} + 2(a\cos i)\hat{n} = a\hat{r} \implies \hat{r} = \hat{e} + 2\cos i\,\hat{n}
$$

Now look at the angle between $\hat{e}$ and $\hat{n}$. Because $\hat{e}$ points into the mirror and $\hat{n}$ points out of the mirror, the angle between them is $\pi - i$. Therefore:

$$
\hat{e} \cdot \hat{n} = \cos(\pi - i) = -\cos i \implies \cos i = -(\hat{e} \cdot \hat{n})
$$

Substituting $\cos i = -(\hat{e} \cdot \hat{n})$ into our vector equation yields the **vector law of reflection**:

$$
\hat{r} = \hat{e} - 2(\hat{e} \cdot \hat{n})\hat{n}
$$

**Physical Intuition via Newton's Corpuscular Theory:**
According to Newton's corpuscular theory, light consists of tiny elastic particles (corpuscles) that collide elastically with the reflecting surface. During an elastic collision with a flat wall, the velocity component **tangent** to the surface remains unchanged, while the component **along the normal** reverses its direction. Since $\hat{e} = \hat{e}_{\parallel} + (\hat{e}\cdot\hat{n})\hat{n}$, reversing the normal component $(\hat{e}\cdot\hat{n})\hat{n}$ to $-(\hat{e}\cdot\hat{n})\hat{n}$ immediately gives $\hat{r} = \hat{e} - 2(\hat{e}\cdot\hat{n})\hat{n}$.

### Example 1: Vector Reflection in the $x$-$z$ Plane

A light ray travelling along $3\hat{i} - 4\hat{j}$ is reflected by a plane mirror placed in the $x$-$z$ plane. Find the vector (and unit vector) along the reflected ray.

**Idea / Strategy:** Identify the unit normal $\hat{n}$ perpendicular to the $x$-$z$ plane, then apply $\hat{r} = \hat{e} - 2(\hat{e}\cdot\hat{n})\hat{n}$ (or simply reverse the normal component).

1. Since the mirror lies in the $x$-$z$ plane, the normal lies along the $y$-axis:

$$
\hat{n} = \hat{j}
$$

2. Let the incident direction vector be $\vec{e} = 3\hat{i} - 4\hat{j}$ (its magnitude is $\sqrt{3^2 + (-4)^2} = 5$, so the unit incident vector is $\hat{e} = \frac{3\hat{i} - 4\hat{j}}{5}$). Applying the reflection formula directly to $\vec{e}$:

$$
\vec{e} \cdot \hat{n} = (3\hat{i} - 4\hat{j}) \cdot \hat{j} = -4
$$

$$
\vec{r} = \vec{e} - 2(\vec{e} \cdot \hat{n})\hat{n} = (3\hat{i} - 4\hat{j}) - 2(-4)\hat{j} = 3\hat{i} + 4\hat{j}
$$

3. Dividing by the magnitude $5$, the unit vector along the reflected ray is:

$$
\hat{r} = \frac{3\hat{i} + 4\hat{j}}{5}
$$

**Shortcut:** Only the component along the normal ($y$-axis) reverses sign, so $3\hat{i} - 4\hat{j}$ immediately becomes $3\hat{i} + 4\hat{j}$.

## Deviation and Rotation of Reflected Rays

### Deviation by a Single Plane Mirror

When a ray strikes a plane mirror at an angle of incidence $i$, it reflects at an angle $r = i$. Without the mirror, the ray would have continued straight along the incident line, making an angle of $180^\circ$ with its backward path. Since the total angle between the incident ray and reflected ray is $i + r = 2i$, the **angle of deviation** $\delta$ is:

$$
\delta = 180^\circ - 2i
$$

The deviation is largest when $i$ is as small as possible. At **normal incidence** ($i = 0^\circ$), the ray bounces straight back along its own path, giving the maximum possible deviation:

$$
\delta_{\max} = 180^\circ
$$

### Deviation by Two Inclined Plane Mirrors

Suppose two plane mirrors $M_1$ and $M_2$ are inclined at an angle $\theta$ to each other. A ray strikes $M_1$ at an angle of incidence $\alpha$, reflects toward $M_2$, and strikes $M_2$ at an angle of incidence $\beta$.

1. The individual deviations at the two mirrors (in the same rotational sense) are:

$$
\delta_1 = 180^\circ - 2\alpha \quad \text{and} \quad \delta_2 = 180^\circ - 2\beta
$$

2. The total deviation $\delta$ is their sum:

$$
\delta = \delta_1 + \delta_2 = 360^\circ - 2(\alpha + \beta)
$$

3. In the triangle formed by the two mirrors and the ray segment between them, the interior angles are $\theta$, $90^\circ - \alpha$, and $90^\circ - \beta$. Since the angles of a triangle sum to $180^\circ$:

$$
\theta + (90^\circ - \alpha) + (90^\circ - \beta) = 180^\circ \implies \theta = \alpha + \beta
$$

4. Substituting $\alpha + \beta = \theta$ into the total deviation formula gives:

$$
\delta = 360^\circ - 2\theta
$$

Notice that the net deviation depends *only* on the angle $\theta$ between the two mirrors, not on the initial angle of incidence $\alpha$! (For instance, if $\theta = 90^\circ$, $\delta = 180^\circ$, meaning the ray always exits parallel and opposite to its incoming direction.)

### Rotation of the Mirror vs. Rotation of the Incident Ray

- **Rotating the mirror (incident ray fixed):** If the incident ray's direction is kept constant and the mirror is rotated by an angle $\theta$ about an axis in the plane of the mirror, the normal also rotates by $\theta$. Because both the angle of incidence and the angle of reflection change by $\theta$ in the same direction relative to the new normal, the **reflected ray rotates through an angle $2\theta$** in the same sense as the mirror.
- **Rotating the incident ray (mirror fixed):** If the mirror is kept fixed and the incident ray is rotated by an angle $\theta$ toward or away from the normal, the angle of incidence changes by $\theta$. To keep $r = i$, the **reflected ray rotates by the same angle $\theta$ in the opposite sense**.

### Example 2: Multiple Reflections Between Two Parallel Mirrors

Two plane mirrors $M_1$ and $M_2$ have a length of $20\text{ m}$ each and are separated by a distance $d = 10\text{ cm}$. A ray of light is incident on one end of mirror $M_2$ at an angle of $53^\circ$. Calculate the number of reflections the light undergoes before reaching the other end (given $\tan 53^\circ = \frac{4}{3}$).

**Idea / Strategy:** Find the horizontal distance $x$ traveled along the mirrors between two consecutive reflections, then divide the total mirror length by $x$ and add $1$ for the initial reflection at the entry end.

1. Between one reflection on $M_2$ and the next reflection on $M_1$, the ray travels across the gap $d = 10\text{ cm}$ at an angle $53^\circ$ to the normal. The horizontal distance $x$ covered along the mirror is:

$$
x = d \tan 53^\circ = 10\text{ cm} \times \frac{4}{3} = \frac{40}{3}\text{ cm}
$$

2. Convert the mirror length to centimeters: $L = 20\text{ m} = 2000\text{ cm}$.
3. The number of $x$-intervals along the $2000\text{ cm}$ length is $\frac{2000}{40/3} = \frac{2000 \times 3}{40} = 150$.
4. Because the first reflection occurs right at the entry end ($x = 0$) and the last occurs at $x = 2000\text{ cm}$, the total number of reflections is:

$$
N = \frac{20 \times 100}{40/3} + 1 = 150 + 1 = 151
$$

## Objects, Images, and Plane Mirror Properties

### Real vs. Virtual Objects and Images

In optics, **objects** and **images** are defined strictly by whether light rays are diverging or converging:

- **Object ($O$):** The point of intersection of **incident** rays.
  - **Real Object:** Incident rays diverge from a physical point in front of the optical element.
  - **Virtual Object:** Incident rays are already converging toward a point behind the optical element.
- **Image ($I$):** The point of intersection of **reflected** (or refracted) rays.
  - **Real Image:** Reflected/refracted rays actually converge to a point; a real image can be captured on a white screen.
  - **Virtual Image:** Reflected/refracted rays diverge and appear to originate from a point behind the mirror; a virtual image cannot be captured on a screen.

A mirror (plane or curved) divides space into two regions: **Real Space** (the side where reflected rays actually exist) and **Virtual Space** (the opposite side behind the mirror where reflected rays do not exist).

**How Can We See or Photograph a Virtual Image?**
Even though a virtual image cannot be projected onto a screen, we see ourselves in a plane mirror every day. How? The lens inside your eye takes the **diverging rays** coming from the virtual image and focuses them onto your retina, forming a **real image** inside your eye. In the exact same way, a camera lens converts the diverging rays from a virtual image into a converging set of rays, forming a real image captured on the camera film or sensor.

### Image Formation by a Plane Mirror

Consider a point object $O$ placed at a perpendicular distance $p$ in front of a flat mirror. Diverging rays strike the mirror and reflect according to $\angle i = \angle r$. Extending the diverging reflected rays backward behind the mirror shows they intersect at a single point $I$ at a distance $q$ behind the mirror.

![Diverging rays from a point object reflecting off a plane mirror and extending backward to a virtual image at equal distance behind the mirror](assets/plane-mirror-virtual-image.webp)
*Figure: A plane mirror forms a virtual image behind the mirror at the same perpendicular distance as the object in front.*

Key properties of the image formed by a plane mirror:

1. **Equal distance:** The perpendicular distance of the object from the mirror equals the perpendicular distance of the image from the mirror ($p = q$, or $s = s$).
2. **Sharp point image:** All incident rays from a point object meet (or appear to meet) at a single image point after reflection.
3. **Normal line:** The line joining a point object and its image is **perpendicular (normal)** to the reflecting surface.
4. **Opposite nature:** For a real object, a plane mirror forms a virtual image; for a virtual object, it forms a real image.
5. **Extended objects:** An extended object $AB$ is a collection of infinitely many point objects from $A$ to $B$. Each point forms its own image at an equal perpendicular distance behind the mirror, creating an extended image $A'B'$ of the same size.

## Velocity of Image in a Plane Mirror

If an object or the plane mirror itself is moving, how fast does the image move? Let the mirror lie in the $y$-$z$ plane, so the $x$-axis is normal to the mirror.

From the equal-distance property, the coordinates of the image with respect to the mirror ($im$) are related to the coordinates of the object with respect to the mirror ($om$) by:

$$
x_{im} = -x_{om}, \quad y_{im} = y_{om}, \quad z_{im} = z_{om}
$$

Differentiating both sides with respect to time gives the velocity components of the image relative to the mirror:

$$
v_{(im)x} = -v_{(om)x}, \quad v_{(im)y} = v_{(om)y}, \quad v_{(im)z} = v_{(om)z}
$$

Rewriting these in the **ground frame** (using $v_{im} = v_{iG} - v_{mG}$ and $v_{om} = v_{oG} - v_{mG}$):

- **Perpendicular to the mirror ($x$-axis):**

$$
v_{iG,x} - v_{mG,x} = -(v_{oG,x} - v_{mG,x}) \implies v_{iG,x} = 2v_{mG,x} - v_{oG,x}
$$

- **Parallel to the mirror ($y$ and $z$ axes):**

$$
v_{iG,y} = v_{oG,y} \quad \text{and} \quad v_{iG,z} = v_{oG,z}
$$

Motion of the mirror parallel to its own plane does not affect the image's velocity!

## Field of View

Because a real plane mirror has finite size, reflected rays from an object do not fill all of real space they are confined to a cone bounded by the rays that strike the extreme edges of the mirror. The region in which an observer's eye must be placed in order to see the image is called the **field of view**.

To find the field of view of a point object $A$:
1. Locate the image $A'$ behind the mirror.
2. Draw straight lines from $A'$ through the two extreme edges $M$ and $N$ of the mirror and extend them into real space.
3. The region between these two extended rays is the field of view.

### Example 3: Field of View on the $Y$-Axis

An object is placed at $A(2, 0)$ and a plane mirror $MN$ extends from $M(4, 2)$ to $N(4, 3)$. Find the region on the $Y$-axis in which reflected rays are present (the field of view on the $Y$-axis).

**Idea / Strategy:** Locate the virtual image $A'$ of $A$, then extend the lines $A'M$ and $A'N$ backward to intersect the $Y$-axis at $M'$ and $N'$.

1. The mirror lies along the vertical line $x = 4$. Since $A$ is at $(2, 0)$ (a distance $2$ in front of the mirror), its image $A'$ lies at distance $2$ behind the mirror:

$$
A' = (6, 0)
$$

2. A ray from $A$ striking the bottom edge $M(4, 2)$ reflects along the line coming from $A'(6, 0)$ through $M(4, 2)$. The slope of line $A'M$ is $\frac{2 - 0}{4 - 6} = -1$. Extending it to the $Y$-axis ($x = 0$):

$$
y_{M'} - 0 = -1(0 - 6) \implies y_{M'} = 6 \implies M' = (0, 6)
$$

3. A ray from $A$ striking the top edge $N(4, 3)$ reflects along the line coming from $A'(6, 0)$ through $N(4, 3)$. The slope of line $A'N$ is $\frac{3 - 0}{4 - 6} = -\frac{3}{2}$. Extending it to the $Y$-axis ($x = 0$):

$$
y_{N'} - 0 = -\frac{3}{2}(0 - 6) \implies y_{N'} = 9 \implies N' = (0, 9)
$$

4. Therefore, reflected rays are present on the $Y$-axis in the segment $M'N'$, from $y = 6$ to $y = 9$.

### Example 4: Time for Which a Walking Man Sees an Image

Two plane mirrors of length $L$ each are separated by a gap of length $L$ along a vertical line. A stationary man $M_2$ stands at $O$ at a perpendicular distance $L$ from the connecting line of the mirrors. Another man $M_1$ walks at speed $u$ along a straight line parallel to the mirrors at a perpendicular distance $2L$ from them. Find the total time for which $M_2$ at $O$ can see the image of $M_1$.

**Idea / Strategy:** By the principle of reversibility of light, $M_2$ sees $M_1$ whenever $M_1$ is inside the field of view of $M_2$'s image $I$ formed by the two mirrors. Use similar triangles to find the lengths of the two visible segments along $M_1$'s path.

1. Let the upper mirror be $XY$ (length $L$) and the lower mirror be $X_1Y_1$ (length $L$), separated by a gap $YX_1 = L$. Note that the distance from the outer edge $X$ to the far edge $Y_1$ is $XY_1 = L + L + L = 3L$, while the inner gap is $XX_1 = L + L = 2L$? Wait let's check the geometry carefully from the symmetry of the setup: the gap between the mirrors is $YX_1 = L$, and each mirror has length $L$, with $O$ on the perpendicular bisector? Let's trace the rays from $I$ (at distance $L$ behind the mirror line) through the mirror edges to $M_1$'s path (at distance $2L$ in front of the mirror line, which is $3L$ from $I$):
   - The inner rays passing through the gap edges $Y$ and $X_1$ (Wait: in the problem's similar triangles, $\triangle PIQ \sim \triangle X I X_1$ or $\triangle Y I X_1$? Let's check the distance ratios!)
   - The distance from image $I$ to the mirror line is $L$. The distance from image $I$ to $M_1$'s walking line is $L + 2L = 3L$.
   - Therefore, by similar triangles, every segment on the mirror line scales by a factor of $\frac{3L}{L} = 3$ on $M_1$'s walking line!
   - Specifically, let $P$ and $Q$ be the intersections on $M_1$'s path corresponding to the inner edges, and $R$ and $S$ be the intersections corresponding to the outer edges:
     - For the inner span of length $L$, the scaled span on $M_1$'s path is $PQ = 3 \times L = 3L$.
     - For the outer span of length $3L$, the scaled span on $M_1$'s path is $RS = 3 \times 3L = 9L$.
2. The total visible distance along $M_1$'s path (regions $RP$ and $QS$ where rays reflect off the two mirrors rather than passing through the gap) is:

$$
RP + QS = RS - PQ = 9L - 3L = 6L
$$

3. Since $M_1$ walks at constant speed $u$, the total time for which $M_2$ sees $M_1$ is:

$$
t = \frac{6L}{u}
$$

## Two Inclined Plane Mirrors

### Locating Images and Counting Reflections in Two Inclined Mirrors

Consider two plane mirrors $M_1$ and $M_2$ inclined at an angle $\theta = \alpha + \beta$, with an object $P$ placed at an angle $\alpha$ from $M_1$ and $\beta$ from $M_2$.

![Multiple images formed by two plane mirrors inclined at 60 degrees](assets/two-inclined-mirrors-60deg.webp)
*Figure: Multiple virtual images formed by two plane mirrors inclined at 60 degrees, lying on a circle centered at the mirror intersection.*

- $M_1$ forms a first image $I_1$ at angle $\alpha$ behind $M_1$.
- $M_2$ forms a first image $I_2$ at angle $\beta$ behind $M_2$.
- Now $I_2$ acts as an object for $M_1$ (since it is at angle $\alpha + \beta + \beta = \alpha + 2\beta$ from $M_1$), forming image $I_{21}$ at angle $\alpha + 2\beta$ behind $M_1$.
- Similarly, $I_1$ acts as an object for $M_2$, forming $I_{12}$ at angle $2\alpha + \beta$ behind $M_2$.

All these images lie on a **circle** centered at the point of intersection of the two mirrors, with radius equal to the distance of $P$ from the intersection. The process stops when an image falls in front of the mirror (or its extension) that is, when its angular position from a mirror reaches or exceeds $180^\circ$.

The total number of distinct images formed by two inclined mirrors is summarized below:

| Condition on $\frac{360^\circ}{\theta}$ | Object Position | Number of Images |
| :--- | :--- | :--- |
| **Even integer** | Any position between mirrors | $\frac{360^\circ}{\theta} - 1$ |
| **Odd integer** | On the angle bisector ($\alpha = \beta$) | $\frac{360^\circ}{\theta} - 1$ |
| **Odd integer** | Not on the angle bisector ($\alpha \neq \beta$) | $\frac{360^\circ}{\theta}$ |
| **Non-integer** | Any position | Count images step-by-step using the angular-addition method until angle $\ge 180^\circ$ (and check if the last two images overlap) |

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Diffraction spread** | $\sin\theta = \frac{\lambda}{a}$ | $\theta$: angular spread; $\lambda$: wavelength; $a$: aperture width |
| **Rectilinear propagation** | $a \gg D\lambda$ | $D$: screen distance; condition for ray optics validity |
| **Scalar laws of reflection** | $\angle i = \angle r$, $\hat{e}\cdot(\hat{n}\times\hat{r}) = 0$ | $i, r$: angles with normal; coplanarity condition |
| **Vector law of reflection** | $\hat{r} = \hat{e} - 2(\hat{e}\cdot\hat{n})\hat{n}$ | $\hat{e}, \hat{r}, \hat{n}$: unit incident, reflected, normal vectors |
| **Single-mirror deviation** | $\delta = 180^\circ - 2i$ | $\delta_{\max} = 180^\circ$ at $i = 0^\circ$ (degrees) |
| **Two-mirror deviation** | $\delta = 360^\circ - 2\theta$ | $\theta$: angle between mirrors (degrees) |
| **Mirror rotation** | $\Delta\theta_{\text{reflected}} = 2\theta$ | Mirror turns by $\theta$ with incident ray fixed |
| **Image velocity (normal)** | $v_{(im)x} = -v_{(om)x}$ | $v_{iG,x} = 2v_{mG,x} - v_{oG,x}$ ($\text{m/s}$) |
| **Image velocity (parallel)** | $v_{(im)y} = v_{(om)y}$, $v_{(im)z} = v_{(om)z}$ | $v_{iG,y} = v_{oG,y}$ ($\text{m/s}$) |

## Common Mistakes and JEE Traps

- **Measuring $i$ or $r$ from the mirror surface instead of the normal:** Wrong: using the grazing angle with the mirror as $i$. Right: always measure $i$ and $r$ from the **normal**; if the ray makes angle $\alpha$ with the mirror, then $i = 90^\circ - \alpha$.
- **Using non-unit vectors or wrong normal sign in $\hat{r} = \hat{e} - 2(\hat{e}\cdot\hat{n})\hat{n}$:** Wrong: forgetting to normalize $\hat{n}$ (which breaks the factor of $2$). Right: $\hat{n}$ must be a **unit** vector; note that replacing $\hat{n}$ with $-\hat{n}$ leaves the formula unchanged because $(-\hat{n})(-\hat{n})$ cancels!
- **Forgetting to add $+1$ in parallel-mirror reflection counts:** Wrong: dividing total mirror length by step $x$ and stopping there. Right: if a ray reflects right at the entry edge ($x=0$), count that initial reflection by adding $+1$ (so $150$ intervals give $151$ reflections).
- **Applying $v_{iG} = -v_{oG}$ when the mirror is moving:** Wrong: ignoring mirror motion along the normal. Right: use $v_{iG,x} - v_{mG,x} = -(v_{oG,x} - v_{mG,x})$, which gives $v_{iG,x} = 2v_{mG,x} - v_{oG,x}$.

## Quick Check (Try It Yourself)

1. A ray of light is incident on a plane mirror at an angle of $30^\circ$ with the **mirror surface**. What is the angle of deviation $\delta$?

<details>
<summary>Show Answer & Explanation</summary>

Since the ray makes $30^\circ$ with the mirror surface, the angle of incidence with the normal is:

$$i = 90^\circ - 30^\circ = 60^\circ$$

Using the single-mirror deviation formula:

$$\delta = 180^\circ - 2i = 180^\circ - 2(60^\circ) = 60^\circ$$

</details>

2. An object moves toward a stationary plane mirror at $4\text{ m/s}$, while the mirror moves toward the object at $2\text{ m/s}$ along the normal. What is the speed of the image in the ground frame?

<details>
<summary>Show Answer & Explanation</summary>

Take the direction of the object's motion (toward the mirror) as the $+x$ direction. Then $v_{oG,x} = +4\text{ m/s}$ and $v_{mG,x} = -2\text{ m/s}$. Using $v_{iG,x} = 2v_{mG,x} - v_{oG,x}$:

$$v_{iG,x} = 2(-2) - 4 = -8\text{ m/s}$$

Thus, the image moves at $8\text{ m/s}$ in the direction opposite to the object (toward the mirror from behind).

</details>

3. How many images are formed when an object is placed between two plane mirrors inclined at $72^\circ$ if the object is (a) on the angle bisector, and (b) off the angle bisector?

<details>
<summary>Show Answer & Explanation</summary>

First compute $\frac{360^\circ}{\theta}$:

$$\frac{360^\circ}{72^\circ} = 5$$

Since $5$ is an **odd** integer:
- (a) On the angle bisector: number of images $= 5 - 1 = 4$.
- (b) Off the angle bisector: number of images $= 5$.

</details>

