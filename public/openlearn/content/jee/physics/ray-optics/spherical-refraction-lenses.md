# Refraction at Spherical Surfaces and Thin Lenses

## Introduction

Have you ever noticed how a goldfish in a round glass bowl looks larger or closer than it really is, or how a simple magnifying glass can focus sunlight into a tiny, scorching bright spot on a piece of paper? Both effects happen because light bends or **refracts** when it crosses a curved boundary between two transparent media.

When light hits a flat glass window, the rays shift slightly, but they do not converge or diverge. Curve that surface into part of a sphere, however, and you gain the power to **focus** light, form **images**, and build everything from eyeglasses and smartphone cameras to microscopes and telescopes.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Snell's Law of refraction ($\mu_1 \sin i = \mu_2 \sin r$)
- Small-angle approximations for paraxial rays ($\sin\theta \approx \theta \approx \tan\theta$ in radians)
- Basic geometry of triangles and similar triangles

---

## Cartesian Sign Convention

Before writing any optical formula, we need a consistent coordinate system so that every distance whether to the left or right of the surface has an unambiguous plus or minus sign.

**Intuition:** Imagine placing a standard $x$-$y$ coordinate grid right on top of the optical system, with the origin at the center of the refracting surface (pole $P$) or at the center of the lens (optical centre $O$). Instead of always calling "right" positive, we define the **direction of the incoming light** as the positive $x$-direction.

### Rules of the Cartesian Sign Convention

1. **Origin:** All distances along the principal axis are measured from the **pole ($P$)** for a single spherical surface, or from the **optical centre ($O$)** for a thin lens.
2. **Horizontal ($x$) Coordinates:** Distances measured **in the direction of incident rays** are taken as **positive ($+$)**. Distances measured **opposite to the direction of incident rays** are taken as **negative ($-$)**.
3. **Vertical ($y$) Coordinates:** Heights measured **above** the principal axis are taken as **positive ($+$)**, and heights measured **below** the principal axis are taken as **negative ($-$)**.

The coordinates $u$, $v$, $R$, and $f$ represent the $x$-coordinates of the object, image, centre of curvature, and focus, respectively, while $h_1$ (or $h_o$) and $h_2$ (or $h_i$) represent the $y$-coordinates of the object and image.

---

## Refraction at a Single Spherical Surface

Suppose a curved spherical boundary separates two transparent media of refractive indices $\mu_1$ and $\mu_2$. Before deriving the formula connecting object and image positions, let us name the key geometric features of this boundary:

![Ray diagram of light refracting at a convex spherical boundary between two media](assets/spherical-surface-refraction.webp)
*Figure: Refraction of a light ray from an object across a spherical surface separating two media of different refractive indices.*

- **Centre of curvature ($C$):** The centre of the sphere of which the refracting surface is a part.
- **Radius of curvature ($R$):** The radius of that sphere.
- **Pole ($P$):** The geometrical centre of the spherical refracting surface.
- **Principal Axis:** The straight line joining the centre of curvature $C$ and the pole $P$.
- **Focus ($F$):** When a narrow beam of **paraxial rays** (rays parallel to and very close to the principal axis) strikes the spherical boundary, the refracted beam either converges to or appears to diverge from a point on the principal axis called the focus.

### Geometric Derivation of the Spherical Surface Formula

**Intuition:** A ray from a point object $O$ strikes the curved surface at a small height $MN$. Because the surface is curved, the normal at $M$ passes through the centre of curvature $C$. By relating the angles of incidence and refraction to the triangle angles $\alpha$, $\beta$, and $\theta$, and using the small-angle approximation for paraxial rays, the height $MN$ cancels out completely leaving a clean relation between $u$, $v$, and $R$.

Consider a convex spherical surface $AB$ separating a medium of refractive index $\mu_1$ (containing point object $O$) from a medium of refractive index $\mu_2$ (forming real image $I$). Let a paraxial ray $OM$ strike the surface at $M$ at an angle of incidence $i$ and refract into the second medium along $MI$ at an angle of refraction $r$. Drop a perpendicular $MN$ from $M$ onto the principal axis.

Let $\alpha$, $\beta$, and $\theta$ be the angles made by the incident ray $OM$, the normal $CM$, and the refracted ray $MI$ with the principal axis, respectively.

### Step 1: Relate $i$ and $r$ to $\alpha$, $\beta$, and $\theta$

Using the exterior angle theorem in $\triangle MOC$ and $\triangle MCI$:

$$
i = \alpha + \beta
$$

$$
\beta = r + \theta \implies r = \beta - \theta
$$

### Step 2: Apply Snell's Law for Paraxial Rays

From Snell's Law at point $M$:

$$
\mu_1 \sin i = \mu_2 \sin r
$$

For a small aperture (paraxial rays), $i$ and $r$ are very small, so $\sin i \approx i$ and $\sin r \approx r$:

$$
\mu_1 i = \mu_2 r
$$

Substituting $i = \alpha + \beta$ and $r = \beta - \theta$:

$$
\mu_1(\alpha + \beta) = \mu_2(\beta - \theta)
$$

Rearranging terms gives:

$$
\mu_2 \theta + \mu_1 \alpha = (\mu_2 - \mu_1)\beta
$$

### Step 3: Convert Angles to Distances

Since $\alpha$, $\beta$, and $\theta$ are small, we replace each angle with its tangent ($\theta \approx \tan\theta$, $\alpha \approx \tan\alpha$, $\beta \approx \tan\beta$):

$$
\mu_2 \tan\theta + \mu_1 \tan\alpha = (\mu_2 - \mu_1)\tan\beta
$$

From the right-angled triangles $\triangle MNI$, $\triangle MNO$, and $\triangle MNC$:

$$
\mu_2 \frac{MN}{NI} + \mu_1 \frac{MN}{NO} = (\mu_2 - \mu_1)\frac{MN}{NC}
$$

Cancelling $MN$ from every term and noting that for a small aperture, $N$ coincides with the pole $P$:

$$
\frac{\mu_2}{PI} + \frac{\mu_1}{PO} = \frac{\mu_2 - \mu_1}{PC}
$$

### Step 4: Apply the Cartesian Sign Convention

Taking the pole $P$ as the origin and the direction of incident light (left to right) as positive:
- $PO = -u$ (object is to the left of $P$, so $u$ is negative, hence the physical distance $PO = -u$)
- $PI = +v$ (image is to the right of $P$)
- $PC = +R$ (centre of curvature is to the right of $P$)

Substituting $PI = v$, $PO = -u$, and $PC = R$:

$$
\frac{\mu_2}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R}
$$

This is the fundamental **spherical surface refraction formula**, valid for both convex and concave surfaces, real and virtual images, provided all values are substituted with their proper Cartesian signs.

---

## Thin Lenses: Definitions, Focus, and Ray Tracing

A **lens** is a piece of transparent material bounded by two refracting surfaces such that at least one surface is curved, and the refractive index of the lens material differs from that of its surroundings.

![Cross-sectional shapes of converging and diverging thin lenses](assets/lens-types.webp)
*Figure: Common types of convex (converging) and concave (diverging) thin lenses.*

Depending on the shapes of the two surfaces, lenses are classified into **convex** (converging in air: bi-convex, equi-convex, plano-convex, concavo-convex) and **concave** (diverging in air: bi-concave, equi-concave, plano-concave, convexo-concave).

### Key Terms for a Thin Lens

- **Optical centre ($O$):** A point on the principal axis of a given lens through which any light ray passes **undeviated**.
- **Principal Axis ($C_1C_2$):** The straight line passing through the optical centre and perpendicular to the lens; the centres of curvature of both curved surfaces lie on this line.

### Principal Focus, Focal Length, and Aperture

Because a lens has two refracting surfaces, it has **two focal points**:

![Labeled diagram of a convex lens showing parallel rays converging at the focal point](assets/convex-lens-focus.webp)
*Figure: Parallel paraxial rays converging at the focal point of a convex lens.*

1. **First focal point ($F_1$):** An object point on the principal axis whose image is formed at infinity. Rays starting from (or directed toward) $F_1$ emerge from the lens parallel to the principal axis.
2. **Second focal point ($F_2$):** An image point on the principal axis whose object lies at infinity. Rays arriving parallel to the principal axis converge at (or appear to diverge from) $F_2$.

- **Focal length ($f$):** The distance between the optical centre of a lens and the point where a parallel beam of light converges or appears to diverge.
- **Aperture:** The effective diameter of the light-transmitting area of a lens. Because the area of a circular lens is proportional to $(\text{aperture})^2$, the brightness (intensity $I$) of the image formed by a lens is proportional to the square of its aperture:

$$
I \propto (\text{aperture})^2
$$

### Graphical Ray-Tracing Rules

To locate the image of an object graphically, draw any **two** of the following three standard rays:

1. A ray initially **parallel to the principal axis** will pass through (for a convex lens) or appear to diverge from (for a concave lens) the second focus $F_2$.
2. A ray that initially passes through (or appears to pass toward) the first focus $F_1$ will emerge **parallel to the principal axis**.
3. A ray passing through the **optical centre ($O$)** goes **undeviated** through the lens.

**Lens Representation:** In schematic ray diagrams, a converging lens is drawn as a vertical line with outward-pointing arrowheads at both ends ($\updownarrow$), while a diverging lens is drawn as a vertical line with inward-pointing V-shaped arrowheads at both ends.

---

## Two-Surface Refraction and the Lens-Maker's Formula

**Intuition:** A thin lens is simply two spherical refracting surfaces placed back-to-back with negligible thickness ($t \approx 0$) between them. Light refracts at the first surface to form an intermediate image $I_1$, and that intermediate image immediately acts as the object for the second surface to produce the final image $I_2$.

### Derivation of the Two-Surface Refraction Equation

Suppose a thin lens of refractive index $\mu_2$ and surface radii $R_1$ and $R_2$ has a medium of refractive index $\mu_1$ on its object side and a medium of refractive index $\mu_3$ on its image side.

### Step 1: Refraction at the First Surface

For an object $O$ at coordinate $u$, the first surface (radius $R_1$, separating $\mu_1$ and $\mu_2$) forms an intermediate image $I_1$ at coordinate $v_1$:

$$
\frac{\mu_2}{v_1} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R_1} \qquad \text{(1)}
$$

### Step 2: Refraction at the Second Surface

Because the lens is thin ($t \approx 0$), the distance of $I_1$ from the second surface is also $v_1$. Thus $I_1$ acts as the object for the second surface (radius $R_2$, separating $\mu_2$ and $\mu_3$), which forms the final image $I_2$ at coordinate $v$:

$$
\frac{\mu_3}{v} - \frac{\mu_2}{v_1} = \frac{\mu_3 - \mu_2}{R_2} \qquad \text{(2)}
$$

### Step 3: Add Equations (1) and (2)

Adding (1) and (2) eliminates the intermediate image term $\frac{\mu_2}{v_1}$:

$$
\frac{\mu_3}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R_1} + \frac{\mu_3 - \mu_2}{R_2}
$$

This is the **general two-surface refraction equation**, which works even when the media on the two sides of the lens are different ($\mu_1 \neq \mu_3$).

### Deriving the Lens-Maker's Formula and Thin Lens Formula

In the common case where the same medium surrounds both sides of the lens ($\mu_3 = \mu_1$), the two-surface equation simplifies to:

$$
\frac{\mu_1}{v} - \frac{\mu_1}{u} = (\mu_2 - \mu_1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)
$$

Dividing both sides by $\mu_1$ and defining the relative refractive index $\mu = \frac{\mu_2}{\mu_1}$:

$$
\frac{1}{v} - \frac{1}{u} = (\mu - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)
$$

By definition, when the object is at infinity ($u = -\infty$), the image forms at the focus ($v = f$). Substituting these values gives the **Lens-Maker's Formula**:

$$
\frac{1}{f} = (\mu - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)
$$

where $\mu = \frac{\mu_2}{\mu_1} = \frac{\text{refractive index of lens}}{\text{refractive index of surrounding medium}}$.

Comparing the two equations directly yields the **Thin Lens Formula**:

$$
\frac{1}{v} - \frac{1}{u} = \frac{1}{f}
$$

### Conjugate Positions

Notice that in $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$, if you swap the object and image positions (for a real object and real image), the equation remains satisfied. Thus, the positions of object and image are interchangeable; such pairs of points are called **conjugate positions**.

---

## Lateral Magnification and Power of a Lens

### Lateral Magnification

**Intuition:** A ray passing straight through the optical centre $O$ is undeviated, forming two similar right-angled triangles for the object and image.

The **lateral magnification** $m$ is the ratio of image height $h_i$ to object height $h_o$:

$$
m = \frac{h_i}{h_o} = \frac{v}{u}
$$

Using the thin lens formula $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$, we can also express $m$ purely in terms of $f$ and $u$:

$$
m = \frac{f}{f + u}
$$

| Magnification Condition | Image Nature / Size |
| :--- | :--- |
| $\|m\| > 1$ | Enlarged |
| $\|m\| < 1$ | Diminished |
| $m < 0$ | Inverted (real image for a real object) |
| $m > 0$ | Erect (virtual image for a real object) |

### Power of a Lens

The **power** $P$ of a lens measures how strongly it converges or diverges light. When the focal length $f$ is expressed in **metres**, the power in **diopters ($\text{D}$)** is:

$$
P = \frac{\mu}{f}\text{ D}
$$

where $\mu$ is the refractive index of the medium in which the lens is placed (for air, $\mu = 1$, so $P = \frac{1}{f}$).

---

## Image Formation by a Convex Lens (6 Standard Cases)

**Intuition:** Imagine walking toward a convex lens from very far away. While you are beyond $2F$, your real, inverted image sits quietly between $F$ and $2F$. The moment you cross $2F$, the image overtakes you in size and races out toward infinity. Once you step inside $F$, the refracted rays can no longer meet they diverge, and you see a magnified, upright virtual image behind you on the same side.

| S.No. | Position of Object | Position of Image | Ray-Tracing Behavior | Nature and Size |
| :--- | :--- | :--- | :--- | :--- |
| **1.** | At infinity ($\infty$) | At focus ($F_2$) | Parallel rays converge at $F_2$ | Real, inverted, highly diminished ($\|m\| \ll 1$, $m < 0$) |
| **2.** | Between $\infty$ and $2F$ (beyond $2F$) | Between $F$ and $2F$ | Parallel ray passes through $F_2$; ray through $O$ goes straight; they meet between $F_2$ and $2F_2$ | Real, inverted, diminished ($\|m\| < 1$, $-1 < m < 0$) |
| **3.** | At $2F$ | At $2F$ | Rays intersect symmetrically at $2F_2$ on the opposite side | Real, inverted, equal size ($m = -1$) |
| **4.** | Between $2F$ and $F$ | Between $2F$ and $\infty$ | Rays diverge less sharply and meet beyond $2F_2$ | Real, inverted, enlarged ($\|m\| > 1$, $m < -1$) |
| **5.** | At $F$ | At infinity ($\infty$) | Refracted rays emerge parallel to each other | Real, inverted, highly enlarged ($\|m\| \gg 1$, $m < 0$) |
| **6.** | Between $F$ and $P$ (optical centre $O$) | Between $\infty$ and $O$ on the same side | Refracted rays diverge; extended backward, they meet on the object side | Virtual, erect, enlarged ($m > +1$) |

---

## Focal Length Graphs: $\frac{1}{v}$ vs. $\frac{1}{u}$ and $u$-$v$ Hyperbola

In laboratory experiments, you can determine the focal length $f$ of a convex lens by plotting real-image measurements ($u = -|u|$, $v = +|v|$, $f = +|f|$).

### The $\frac{1}{v}$ vs. $\frac{1}{u}$ Straight-Line Graph

Substituting signed values ($u$ negative, $v$ and $f$ positive) into the thin lens formula gives:

$$
\frac{1}{v} - \frac{1}{-u} = \frac{1}{f} \implies \frac{1}{v} = -\frac{1}{u} + \frac{1}{f}
$$

Comparing this with $y = mx + c$:
- Plotting $\frac{1}{v}$ on the vertical axis against $\frac{1}{u}$ (magnitude) on the horizontal axis produces a **straight line with slope $-1$**.
- Both the vertical intercept $A$ and horizontal intercept $B$ equal $\frac{1}{f}$.
- A line $OC$ drawn at $45^\circ$ from the origin intersects the line $AB$ at $C\left(\frac{1}{2f}, \frac{1}{2f}\right)$. Measuring the coordinates of $A$, $B$, or $C$ directly gives $f$.

### The $u$-$v$ Hyperbola

Plotting the magnitude of $u$ versus $v$ produces a **hyperbola**. A $45^\circ$ line drawn from the origin intersects the hyperbola at the symmetric point $C(2f, 2f)$, from which $f$ is immediately obtained.

---

## Velocity of Image in a Thin Lens

**Intuition:** When an object moves near a lens, its image moves too but not necessarily at the same speed. As an object moves at constant speed from $\infty$ to $2F$, its image only travels from $F$ to $2F$ (slower than the object). Once the object moves from $2F$ to $F$, the image must race from $2F$ to $\infty$ (much faster than the object).

We resolve the velocity of the image relative to the lens ($\vec{V}_{IL}$) into two perpendicular components relative to the velocity of the object ($\vec{V}_{OL}$).

### 1. Velocity Component Along the Principal Axis

Differentiating the thin lens formula $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$ with respect to time $t$ (noting that $f$ is constant):

$$
-\frac{1}{v^2}\frac{dv}{dt} + \frac{1}{u^2}\frac{du}{dt} = 0
$$

Rearranging gives:

$$
\frac{dv}{dt} = +\left(\frac{v^2}{u^2}\right)\frac{du}{dt}
$$

In velocity notation:

$$
(V_{IL})_\parallel = +\left(\frac{v^2}{u^2}\right)(V_{OL})_\parallel
$$

The **plus sign** means that along the principal axis, the image always moves in the **same direction** as the object relative to the lens.

### 2. Velocity Component Perpendicular to the Principal Axis

From the magnification relation $m = \frac{h_i}{h_o} = \frac{v}{u}$, we have:

$$
h_i = \frac{v}{u}h_o
$$

When the object moves purely perpendicular to the principal axis (at constant $u$ and $v$), differentiating both sides with respect to time $t$ gives:

$$
\frac{dh_i}{dt} = \frac{v}{u}\frac{dh_o}{dt}
$$

In velocity notation:

$$
(V_{IL})_\perp = +\left(\frac{v}{u}\right)(V_{OL})_\perp
$$

---

## Worked Examples

### Example 1: Fish in a Spherical Fish Bowl

A thin spherical fish bowl of radius $10\text{ cm}$ is filled with water ($\mu = 4/3$). A small fish is at a distance of $4\text{ cm}$ from the centre $C$. Where will the fish appear to be when viewed from (a) side $E$ (the closer side) and (b) side $F$ (the opposite side)? Neglect the thickness of the glass.

**Idea / Strategy:** Rays travel from the fish (inside water, $\mu_1 = 4/3$) into air ($\mu_2 = 1$) across a single spherical surface of radius $10\text{ cm}$. In both views, light travels from the fish toward the observer, so the direction of incident light points from the fish toward the surface being viewed making $u$ and $R$ both negative!

**Solution:**

**(a) Viewed from side $E$:**
- Light travels from the fish toward $E$.
- $\mu_1 = \frac{4}{3}$, $\mu_2 = 1$
- $R = -10\text{ cm}$ (centre $C$ is opposite to the direction of incident light)
- $u = -(10 - 4) = -6\text{ cm}$

Applying $\frac{\mu_2}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R}$:

$$
\frac{1}{v} - \frac{4/3}{-6} = \frac{1 - 4/3}{-10}
$$

$$
\frac{1}{v} + \frac{2}{9} = \frac{1}{30} \implies \frac{1}{v} = \frac{1}{30} - \frac{2}{9} = \frac{3 - 20}{90} = -\frac{17}{90}
$$

$$
v = -\frac{90}{17} \approx -5.3\text{ cm}
$$

The fish appears at **$5.3\text{ cm}$ from $E$ towards $F$** (closer than its actual distance of $6\text{ cm}$).

**(b) Viewed from side $F$:**
- Light travels from the fish toward $F$.
- $\mu_1 = \frac{4}{3}$, $\mu_2 = 1$, $R = -10\text{ cm}$
- $u = -(10 + 4) = -14\text{ cm}$

Applying $\frac{\mu_2}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R}$:

$$
\frac{1}{v} - \frac{4/3}{-14} = \frac{1 - 4/3}{-10}
$$

$$
\frac{1}{v} + \frac{2}{21} = \frac{1}{30} \implies \frac{1}{v} = \frac{1}{30} - \frac{2}{21} = \frac{7 - 20}{210} = -\frac{13}{210}
$$

$$
v = -\frac{210}{13} \approx -16.15\text{ cm}
$$

The fish appears at **$16.15\text{ cm}$ from $F$ towards $E$** (farther than its actual distance of $14\text{ cm}$).

---

### Example 2: Symmetry of $\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ When Reversing Light Direction

A thin glass lens ($n_{\text{rel}} = 3/2$) has two curved surfaces with radii of curvature of magnitudes $60\text{ cm}$ and $20\text{ cm}$ curving in the same direction (a concavo-convex lens). Show that the focal length is the same whether light is incident from the left or from the right.

**Idea / Strategy:** Reversing the direction of light flips the positive $x$-direction, which swaps which surface is first ($R_1$) and second ($R_2$) and reverses the signs of both radii. We evaluate $\frac{1}{f} = (n_{\text{rel}} - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ for both directions.

**Solution:**

**Case 1: Light incident from the left**
Both centres of curvature lie to the left of the lens (opposite to incident light), with the $60\text{ cm}$ surface struck first:
- $R_1 = -60\text{ cm}$, $R_2 = -20\text{ cm}$

$$
\frac{1}{f} = \left(\frac{3}{2} - 1\right)\left(\frac{1}{-60} - \frac{1}{-20}\right) = \frac{1}{2}\left(-\frac{1}{60} + \frac{1}{20}\right) = \frac{1}{2}\left(\frac{2}{60}\right) = \frac{1}{60}\text{ cm}^{-1}
$$

$$
f = +60\text{ cm}
$$

**Case 2: Light incident from the right**
Now the $20\text{ cm}$ surface is struck first, and both centres of curvature lie in the direction of incident light (to the left):
- $R_1 = +20\text{ cm}$, $R_2 = +60\text{ cm}$

$$
\frac{1}{f} = \left(\frac{3}{2} - 1\right)\left(\frac{1}{20} - \frac{1}{60}\right) = \frac{1}{2}\left(\frac{2}{60}\right) = \frac{1}{60}\text{ cm}^{-1}
$$

$$
f = +60\text{ cm}
$$

In both cases, $f = 60\text{ cm}$: the factor $\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ does not depend on which surface light strikes first.

---

### Example 3: Thin Lens With One Side Replaced by a Medium of $\mu = 2$

The focal length of a thin lens in air is $10\text{ cm}$. Now the medium on one side of the lens is replaced by a medium of refractive index $\mu = 2$. The radius of curvature of the lens surface in contact with this medium is $20\text{ cm}$. Find the new focal length.

**Idea / Strategy:** Because the media on the two sides of the lens are now different ($\mu_1 = 1$ on the air side, $\mu_3 = 2$ on the other side), the standard Lens-Maker's formula cannot be used directly. Instead, apply the single-surface refraction formula to each surface for parallel incident rays ($u = -\infty$) and add the two equations.

**Solution:**

Let the radius of the first surface be $R_1$, the refractive index of the lens be $\mu_L$, and the radius of the second surface (convex toward air, concave toward the incoming rays) be $R_2 = -20\text{ cm}$.

In air, the Lens-Maker's formula gives:

$$
(\mu_L - 1)\left(\frac{1}{R_1} - \frac{1}{-20}\right) = \frac{1}{f_{\text{air}}} = \frac{1}{10}
$$

Now let parallel rays ($u = -\infty$) be incident from the air side ($\mu_1 = 1$):

**At the first surface:**

$$
\frac{\mu_L}{v_1} - \frac{1}{\infty} = \frac{\mu_L - 1}{R_1} \qquad \text{(1)}
$$

**At the second surface (emerging into $\mu_3 = 2$):**

$$
\frac{2}{v} - \frac{\mu_L}{v_1} = \frac{2 - \mu_L}{-20} \qquad \text{(2)}
$$

Adding (1) and (2):

$$
\frac{2}{v} = \frac{\mu_L - 1}{R_1} + \frac{2 - \mu_L}{-20} = \frac{\mu_L - 1}{R_1} + \frac{\mu_L - 1 - 1}{20}
$$

$$
\frac{2}{v} = (\mu_L - 1)\left(\frac{1}{R_1} - \frac{1}{-20}\right) - \frac{1}{20}
$$

Substituting $(\mu_L - 1)\left(\frac{1}{R_1} - \frac{1}{-20}\right) = \frac{1}{10}$:

$$
\frac{2}{v} = \frac{1}{10} - \frac{1}{20} = \frac{1}{20}
$$

$$
v = 40\text{ cm} \implies f = 40\text{ cm}
$$

---

### Example 4: Point Object and a Converging Lens

A point object is placed $15\text{ cm}$ in front of a converging lens of focal length $10\text{ cm}$. Find the position and nature of the final image formed.

**Idea / Strategy:** Apply the thin lens formula $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$ with Cartesian signs ($u$ negative for a real object, $f$ positive for a converging lens).

**Solution:**

Given $u = -15\text{ cm}$ and $f = +10\text{ cm}$:

$$
\frac{1}{v} - \frac{1}{-15} = \frac{1}{10}
$$

$$
\frac{1}{v} = \frac{1}{10} - \frac{1}{15} = \frac{3 - 2}{30} = \frac{1}{30}
$$

$$
v = +30\text{ cm}
$$

A **real image** is formed $30\text{ cm}$ behind the lens (in the direction of incident light).

---

### Example 5: Magnification and Differential Change in Magnification

An extended real object of height $2\text{ cm}$ is placed perpendicular to the principal axis of a converging lens of focal length $20\text{ cm}$ at a distance of $30\text{ cm}$.
1. Find the lateral magnification produced by the lens.
2. Find the height of the image.
3. Find the change in lateral magnification if the object is brought closer to the lens by $1\text{ mm}$ along the principal axis.

**Idea / Strategy:** Use $m = \frac{f}{f + u}$ for parts 1 and 2. For a small displacement $du$, differentiate $m = \frac{f}{f + u}$ to get $dm = -\frac{f}{(f + u)^2}\,du$.

**Solution:**

**1. Lateral magnification:**
With $f = +20\text{ cm}$ and $u = -30\text{ cm}$:

$$m = \frac{f}{f + u} = \frac{+20}{+20 + (-30)} = \frac{20}{-10} = -2$$

The negative sign shows that the image is **inverted**.

**2. Height of the image:**

$$h_2 = m h_1 = (-2)(2\text{ cm}) = -4\text{ cm}$$

**3. Differential change in magnification:**
Bringing the object closer to the lens by $1\text{ mm} = 0.1\text{ cm}$ shifts its $x$-coordinate from $-30\text{ cm}$ toward $-29.9\text{ cm}$, so $du = +0.1\text{ cm}$.

Differentiating $m = \frac{f}{f + u}$:

$$dm = -\frac{f}{(f + u)^2}\,du$$

$$dm = -\frac{20}{(-10)^2}(0.1) = -\frac{2}{100} = -0.02$$

*(Check by direct substitution: at $u = -29.9\text{ cm}$, $m = \frac{20}{20 - 29.9} = -2.02$, so the change in $m$ is indeed $-0.02$.)*

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Single spherical surface refraction | $\frac{\mu_2}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R}$ | $\mu_1, \mu_2$: refractive indices; $u, v, R$ in m or cm |
| Two-surface refraction ($\mu_1 \neq \mu_3$) | $\frac{\mu_3}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R_1} + \frac{\mu_3 - \mu_2}{R_2}$ | Thin lens with different media on each side |
| Lens-Maker's formula | $\frac{1}{f} = (\mu - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ | $\mu = \mu_2 / \mu_1$; $R_1, R_2$ with Cartesian signs |
| Thin lens formula | $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$ | $u, v, f$: coordinates from optical centre $O$ |
| Lateral magnification | $m = \frac{h_i}{h_o} = \frac{v}{u} = \frac{f}{f + u}$ | Dimensionless; $m < 0$ inverted, $m > 0$ erect |
| Power of a lens | $P = \frac{\mu}{f}$ | Diopters ($\text{D}$); $f$ must be in metres |
| Image intensity vs. aperture | $I \propto (\text{aperture})^2$ | Effective light-transmitting diameter |
| Image velocity (along axis) | $(V_{IL})_\parallel = +\left(\frac{v^2}{u^2}\right)(V_{OL})_\parallel$ | Same direction as object w.r.t. lens |
| Image velocity (perpendicular) | $(V_{IL})_\perp = +\left(\frac{v}{u}\right)(V_{OL})_\perp$ | Parallel to lens plane |

---

## Common Mistakes and JEE Traps

1. **Using the thin lens formula sign in single spherical surface problems:**
   - **Wrong:** Writing $\frac{\mu_2}{v} + \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R}$ (mirror-style plus sign).
   - **Right:** Always use $\frac{\mu_2}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R}$ (minus sign), and substitute $u$, $v$, and $R$ with their Cartesian signs.

2. **Forgetting that $\mu_1$ is always the medium of the incident ray:**
   - **Wrong:** Assuming $\mu_1$ is always air ($\mu = 1$) in the spherical surface formula.
   - **Right:** $\mu_1$ is the refractive index of the medium **from which the light is coming**, and $\mu_2$ is the medium **into which the light is entering** (as in the fish bowl problem, where $\mu_1 = 4/3$ and $\mu_2 = 1$).

3. **Confusing lens magnification with mirror magnification:**
   - **Wrong:** Writing $m = -\frac{v}{u}$ for a thin lens.
   - **Right:** For a thin lens, $m = +\frac{v}{u}$ (while $m = -\frac{v}{u}$ is for spherical mirrors).

4. **Using Lens-Maker's formula when the media on the two sides differ:**
   - **Wrong:** Using $\frac{1}{f} = (\mu - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ when air is on one side and water/glass ($\mu_3 \neq \mu_1$) is on the other.
   - **Right:** Use the two-surface refraction equation $\frac{\mu_3}{v} - \frac{\mu_1}{u} = \frac{\mu_2 - \mu_1}{R_1} + \frac{\mu_3 - \mu_2}{R_2}$ (and remember $P = \frac{\mu}{f}$ when surrounded by a medium of index $\mu$).

---

## Quick Check (Try It Yourself)

1. A thin converging lens has a focal length of $20\text{ cm}$ in air. What is its power in diopters, and where does it form the image of a real object placed $40\text{ cm}$ in front of it?

<details>
<summary>Show Answer & Explanation</summary>

Convert focal length to metres: $f = +20\text{ cm} = +0.20\text{ m}$.

$$P = \frac{1}{f} = \frac{1}{0.20} = +5\text{ D}$$

Since the object is at $u = -40\text{ cm} = -2f$ (the $2F$ position), the thin lens formula gives:

$$\frac{1}{v} - \frac{1}{-40} = \frac{1}{20} \implies \frac{1}{v} = \frac{1}{20} - \frac{1}{40} = \frac{1}{40} \implies v = +40\text{ cm}$$

A **real, inverted image of equal size** ($m = -1$) is formed $40\text{ cm}$ behind the lens.

</details>

2. An object moves along the principal axis toward a convex lens at $4\text{ cm/s}$ when it is at $u = -30\text{ cm}$. If the lens has focal length $f = +10\text{ cm}$, find the velocity of the image relative to the lens at that instant.

<details>
<summary>Show Answer & Explanation</summary>

First find $v$ from $\frac{1}{v} - \frac{1}{-30} = \frac{1}{10}$:

$$\frac{1}{v} = \frac{1}{10} - \frac{1}{30} = \frac{2}{30} \implies v = +15\text{ cm}$$

Now use $(V_{IL})_\parallel = +\left(\frac{v^2}{u^2}\right)(V_{OL})_\parallel$:

$$(V_{IL})_\parallel = \left(\frac{15}{-30}\right)^2 (+4\text{ cm/s}) = \frac{1}{4}(4) = +1\text{ cm/s}$$

The image moves at **$1\text{ cm/s}$ in the same direction** as the object.

</details>

3. If the lower half of a convex lens is covered with black paper, what happens to (a) the completeness of the image and (b) its brightness?

<details>
<summary>Show Answer & Explanation</summary>

Every part of a lens forms a complete image. Therefore:
- **(a)** A **complete image** is still formed.
- **(b)** Since the light-transmitting area is halved (and intensity $I \propto \text{area}$), the **brightness (intensity) is reduced to half**.

</details>

