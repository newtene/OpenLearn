## Introduction

Have you ever noticed how a stainless-steel spoon flips your reflection upside down on the inside bowl, while the back of the spoon shows a tiny, upright wide-angle view of the entire room? That everyday kitchen observation captures the core physics of **spherical mirrors**. Unlike a flat plane mirror that only forms same-sized virtual images, a curved mirror bends reflected light rays inward or outward, allowing us to magnify tiny details (as in a shaving or dentist's mirror), focus distant sunlight, or monitor blind spots in a wide-angle rear-view mirror.

Before diving into spherical mirrors, make sure you are comfortable with:
- The **laws of reflection** (angle of incidence equals angle of reflection, $i = r$)
- Basic **similar triangles** from geometry
- Simple **differentiation** (for rates of change and image velocity)

---

## Types of Spherical Mirrors and Key Geometry

A spherical mirror is simply a small slice cut out from a hollow reflecting sphere. Depending on which side of the curved shell is polished to reflect light, we get two distinct mirror types:

![Diagram of a convex spherical mirror showing principal axis, virtual focus, center of curvature, and diverging reflected rays](assets/convex-mirror-anatomy.webp)
*Figure: Basic geometry of a convex (diverging) spherical mirror showing how parallel rays appear to diverge from the virtual focus behind the mirror.*

![Diagram of a concave spherical mirror showing principal axis, center of curvature, focus, and converging reflected rays](content/jee/physics/experimental-physics/assets/concave-mirror-diagram.webp)
*Figure: Basic geometry of a concave (converging) spherical mirror showing how parallel rays reflect through the principal focus.*

- **Concave Mirror:** Reflection takes place from the **inner** (caved-in) surface. Incoming parallel rays converge after reflection.
- **Convex Mirror:** Reflection takes place from the **outer** (bulging) surface. Incoming parallel rays appear to diverge after reflection.

To describe where light hits and where images form, we label six geometric landmarks on every spherical mirror:

| Term | Symbol | Definition |
| :--- | :---: | :--- |
| **Center of Curvature** | $C$ | The center of the hollow sphere of which the mirror is a part. |
| **Pole** | $P$ | The geometrical center of the reflecting mirror surface $APB$. |
| **Principal Axis** |   | The straight line passing through the pole $P$ and the center of curvature $C$ (perpendicular to the mirror at $P$). |
| **Aperture** | $APB$ | The segment or area of the mirror surface available for reflecting light. |
| **Radius of Curvature** | $R$ | The radius of the sphere from which the mirror is cut (distance $PC$). |
| **Principal Focus** | $F$ | The point on the principal axis where paraxial rays parallel to the principal axis converge (concave) or appear to diverge from (convex) after reflection. |

### Paraxial Rays and Focal Length

When a narrow beam of light rays travels parallel and close to the principal axis striking the mirror near the pole $P$ at small angles these rays are called **paraxial rays**. For paraxial rays, the angle of incidence $i$ is very small, so $\cos i \approx 1$. Geometrically, if a parallel ray reflects off point $Q$ and crosses the principal axis at $F$, the distance from the center of curvature $C$ to the focus $F$ is:

$$
CF = \frac{R}{2}
$$

Because $PC = R$, the **focal length** $f$ (distance $PF$) is half the radius of curvature:

$$
f = \frac{R}{2}
$$

If a parallel paraxial beam is incident at a small angle to the principal axis rather than parallel to it, the reflected rays converge (or appear to diverge) at a point in the plane passing through $F$ normal to the principal axis. This plane is called the **focal plane**.

### Four Standard Ray-Tracing Rules

To sketch where an image forms without memorizing every case, you only need to track any two of these four principal rays:

1. **Parallel to Principal Axis:** An incident ray parallel to the principal axis reflects through the focus $F$ (for a concave mirror) or appears to diverge from $F$ (for a convex mirror).
2. **Through the Focus:** An incident ray passing through (or directed toward) the focus $F$ reflects parallel to the principal axis.
3. **Through the Center of Curvature:** An incident ray passing through (or directed toward) $C$ strikes the mirror normally ($i = 0$) and reflects straight back along its own path.
4. **Incident at the Pole:** An incident ray striking the pole $P$ at angle $\theta$ to the principal axis reflects symmetrically on the opposite side of the axis at the same angle $\theta$.

---

## Cartesian Sign Convention

In optical equations, signs tell us *which side of the mirror* an object or image sits on and *whether an image is upright or upside down*. Instead of memorizing separate formulas for concave and convex mirrors, we use one universal **coordinate sign convention**:

1. **Origin at the Pole:** Take the pole $P$ as the origin $(0, 0)$, and align the $x$-axis along the principal axis.
2. **Positive $x$-direction along Incident Light:** Distances measured in the direction of the incident rays are **positive** ($+$); distances measured opposite to the incident rays are **negative** ($-$).
3. **Vertical ($y$) Coordinates:** Heights measured **above** the principal axis are **positive** ($+$); heights measured **below** the principal axis are **negative** ($-$).

Under this convention, $u$, $v$, $R$, and $f$ represent the $x$-coordinates of the object, image, center of curvature, and focus, respectively, while $h_o$ and $h_i$ represent the $y$-coordinates (heights) of the object and image.

- For a **concave mirror** facing incoming light from the left, both $C$ and $F$ lie to the left of $P$ (opposite to the incident light), so $R < 0$ and $f < 0$.
- For a **convex mirror** facing incoming light from the left, both $C$ and $F$ lie behind the mirror to the right of $P$ (along the incident light), so $R > 0$ and $f > 0$.

---

## Mirror Formula and Lateral Magnification

![Ray diagram of a concave mirror forming a real inverted enlarged image when an object is placed between the focus and center of curvature](assets/concave-ray-diagram-svg.webp)
*Figure: Image formation by a concave mirror for an object placed between the focus and the center of curvature, producing a real, inverted, and enlarged image.*

### Derivation of the Mirror Formula

Imagine an extended object $OO'$ placed perpendicular to the principal axis in front of a concave mirror, forming a real, inverted image $II'$. Let $Q$ be the point on the mirror where a ray from $O'$ strikes parallel to the principal axis (with $S$ as the foot of the perpendicular from $Q$ to the axis), and let $R$ be the point where a ray from $O'$ through $F$ strikes the mirror (with $T$ as the foot of the perpendicular from $R$ to the axis).

By similar triangles $\triangle QSF$ and $\triangle FII'$:

$$
\frac{QS}{II'} = \frac{SF}{FI}
$$

By similar triangles $\triangle TRF$ and $\triangle FO'O$:

$$
\frac{OO'}{TR} = \frac{OF}{FT}
$$

Since the ray $O'Q$ is parallel to the axis, $QS = OO'$, and since the reflected ray $RI'$ is parallel to the axis, $TR = II'$. Equating the two ratios gives:

$$
\frac{SF}{FI} = \frac{OF}{FT}
$$

Expressing each segment in terms of distances from the pole $P$:

$$
\frac{PF - PS}{PI - PF} = \frac{OP - FP}{FP - TP}
$$

Now apply the **paraxial ray approximation**: because the aperture is very small and the rays are paraxial, points $S$ and $T$ lie extremely close to the pole $P$, so we set $SP = TP = 0$. Substituting the Cartesian coordinates ($OP = -u$, $PI = -v$, $PF = FP = -f$ for a real object and real image in front of a concave mirror):

$$
\frac{f}{v - f} = \frac{u - f}{f}
$$

Cross-multiplying gives:

$$
f^2 = uv - uf - vf + f^2
$$

$$
uv = uf + vf
$$

Dividing both sides by $uvf$ yields the universal **mirror formula**:

$$
\frac{1}{v} + \frac{1}{u} = \frac{1}{f}
$$

### Derivation of Lateral Magnification

Consider the ray from the tip of the object $O'$ striking the pole $P$ and reflecting to the tip of the image $I'$. Because the angle of incidence equals the angle of reflection at $P$, triangles $\triangle OPO'$ and $\triangle IPI'$ are similar:

$$
\frac{OO'}{OP} = \frac{II'}{IP}
$$

Applying the Cartesian sign convention ($OO' = +h_o$, $II' = -h_i$, $OP = -u$, $IP = -v$):

$$
\frac{h_i}{v} = -\frac{h_o}{u} \implies m = \frac{h_i}{h_o} = -\frac{v}{u}
$$

We can also express $m$ directly in terms of $f$ and $u$ by multiplying the mirror formula $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$ by $u$:

$$
\frac{u}{v} + 1 = \frac{u}{f} \implies \frac{u}{v} = \frac{u - f}{f} \implies m = -\frac{v}{u} = \frac{f}{f - u}
$$

The sign and magnitude of $m$ immediately tell you the orientation and size of the image:

| Condition on $m$ | Image Property | Physical Meaning |
| :---: | :--- | :--- |
| $m > 0$ | **Erect** | Image and object lie on the same side of the principal axis. |
| $m < 0$ | **Inverted** | Image and object lie on opposite sides of the principal axis. |
| $\lvert m \rvert > 1$ | **Enlarged** | Image is taller than the object. |
| $\lvert m \rvert < 1$ | **Diminished** | Image is shorter than the object. |

---

## Longitudinal Magnification for Axial Objects

What if an object is a rod lying *along* the principal axis rather than standing perpendicular to it? Because different points along the rod are at different distances $u$ from the pole, they experience different magnifications.

Suppose a one-dimensional rod of length $\lvert u_B - u_A \rvert$ lies along the principal axis with ends at $u_A$ and $u_B$, and its image has ends at $v_A$ and $v_B$. The **longitudinal magnification** $m_L$ is defined as the ratio of image length to object length:

$$
m_L = \frac{v_B - v_A}{u_B - u_A}
$$

For a **very small** axial object ($du \to 0$), we differentiate the mirror formula $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$:

$$
-\frac{dv}{v^2} - \frac{du}{u^2} = 0 \implies m_L = -\frac{dv}{du} = \left(\frac{v}{u}\right)^2 = m^2
$$

Notice that for a finite (extended) rod, you **must** find $v_A$ and $v_B$ separately using the mirror formula and compute $\frac{v_B - v_A}{u_B - u_A}$; the approximation $m^2$ only works when the rod's length is tiny compared to its distance from the mirror.

---

## Velocity of Image for a Moving Object

When an object moves in front of a spherical mirror, its image moves too and generally at a different speed. We split the velocity of the image relative to the mirror into two components: along the principal axis and perpendicular to it.

### Velocity Component Along the Principal Axis

Start with the mirror formula $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$, where $u$ and $v$ are measured relative to the mirror. Differentiating both sides with respect to time $t$ (noting that $f$ is constant):

$$
-\frac{1}{v^2}\frac{dv}{dt} - \frac{1}{u^2}\frac{du}{dt} = 0
$$

Setting $v_{ix} = \frac{dv}{dt}$ (velocity of the image relative to the mirror along the axis) and $v_{ox} = \frac{du}{dt}$ (velocity of the object relative to the mirror along the axis):

$$
v_{ix} = -\frac{v^2}{u^2} v_{ox} = -m^2 v_{ox}
$$

The minus sign tells us that whenever the object moves toward the mirror along the axis, its image (relative to the mirror) moves in the **opposite** direction along the axis.

### Velocity Component Perpendicular to the Principal Axis

For the transverse height $h_i$ of the image:

$$
h_i = m h_o = \left(\frac{f}{f - u}\right) h_o
$$

If the object moves perpendicular to the axis *and* possibly along the axis at the same time (so both $h_o$ and $u$ can change with time), we apply the product rule when differentiating with respect to $t$:

$$
\frac{dh_i}{dt} = \left(\frac{f}{f - u}\right)\frac{dh_o}{dt} + \frac{f h_o}{(f - u)^2}\frac{du}{dt}
$$

Equivalently, since $m = \frac{f}{f - u}$, this can be written as $(v_{I/M})_\perp = m (v_{O/M})_\perp + h_o \frac{dm}{dt}$. Notice that if the object is right on the principal axis ($h_o = 0$) or has zero axial velocity ($\frac{du}{dt} = 0$), the second term vanishes and the transverse velocity simplifies to $v_{iy} = m v_{oy}$.

If the mirror itself is moving with velocity $\vec{v}_M$, remember that the formulas above give the velocity of the image **relative to the mirror** ($\vec{v}_{I/M}$). To get the velocity of the image relative to the ground, add the mirror's velocity:

$$
\vec{v}_I = \vec{v}_{I/M} + \vec{v}_M
$$

---

## Graphical Determination of Focal Length ($u$-$v$ Method)

In the laboratory, we can determine the focal length $f$ of a concave mirror experimentally by measuring pairs of object distances $u$ and real image distances $v$ on a screen, then plotting either of two standard graphs.

When a concave mirror forms a **real image** on a screen, the object lies between the focus and infinity, so $u$, $v$, and $f$ are all negative under the Cartesian sign convention:

$$
\frac{1}{-v} + \frac{1}{-u} = \frac{1}{-f} \implies \frac{1}{v} + \frac{1}{u} = \frac{1}{f}
$$

### The $\frac{1}{v}$ versus $\frac{1}{u}$ Graph

Rearranging the magnitude equation into slope-intercept form ($y = mx + c$):

$$
\frac{1}{v} = -\frac{1}{u} + \frac{1}{f}
$$

- **Shape:** A straight line with **slope $-1$**.
- **Intercepts:** Both the $\frac{1}{v}$-intercept (point $A$) and the $\frac{1}{u}$-intercept (point $B$) equal $\frac{1}{f}$.
- **$45^\circ$ Line Intersection:** A straight line drawn from the origin at $45^\circ$ to the horizontal axis (where $\frac{1}{v} = \frac{1}{u}$) intersects the line $AB$ at point $C\left(\frac{1}{2f}, \frac{1}{2f}\right)$.

Measuring the coordinates of $A$, $B$, or $C$ directly gives $f$.

### The $u$-$v$ Graph

Plotting the magnitude of $v$ against the magnitude of $u$ produces a **rectangular hyperbola** asymptotic to the lines $u = f$ and $v = f$. A straight line drawn from the origin at $45^\circ$ ($v = u$) intersects the hyperbola at point $C(2f, 2f)$, which corresponds to the object and image both sitting at the center of curvature.

---

## Worked Examples

### Example 1: Virtual Magnified Image of a Face

A person looks into a spherical mirror and sees an image of their face that is twice the actual size. If the face is at a distance of $20\text{ cm}$ from the mirror, find the nature and radius of curvature of the mirror.

**Idea / Strategy:** A person can only see their own face in a mirror when the image is virtual (and a virtual image of a real object is erect, so $m > 0$). Use $m = \frac{f}{f - u}$ with $m = +2$ and $u = -20\text{ cm}$ to find $f$, then $R = 2f$.

1. **Identify knowns using Cartesian sign convention:**
   - Object distance: $u = -20\text{ cm}$
   - Magnification (virtual and erect): $m = +2$

2. **Find the focal length $f$:**

   

$$
m = \frac{f}{f - u} \implies 2 = \frac{f}{f - (-20)} = \frac{f}{f + 20}
$$

   

$$
2f + 40 = f \implies f = -40\text{ cm}
$$

   (Alternatively, using $m = -\frac{v}{u} = 2$ gives $v = +40\text{ cm}$, and $\frac{1}{40} + \frac{1}{-20} = \frac{1}{f}$ gives $f = -40\text{ cm}$.)

3. **Determine nature and radius of curvature:**
   Since $f < 0$, the mirror is **concave**. Its radius of curvature is:

   

$$
R = 2f = -80\text{ cm}
$$

   So the mirror is a **concave mirror** with a radius of curvature of **$80\text{ cm}$**.

---

### Example 2: Lateral Magnification of an Extended Object

An extended object is placed perpendicular to the principal axis of a concave mirror of radius of curvature $20\text{ cm}$ at a distance of $15\text{ cm}$ from the pole. Find the lateral magnification produced.

**Idea / Strategy:** Convert the radius of curvature into focal length ($f = R/2$ with a negative sign for a concave mirror), then apply either the mirror formula followed by $m = -v/u$ or directly use $m = \frac{f}{f - u}$.

1. **Identify knowns:**
   - $R = -20\text{ cm} \implies f = \frac{R}{2} = -10\text{ cm}$
   - $u = -15\text{ cm}$

2. **Find image distance $v$ using the mirror formula:**

   

$$
\frac{1}{v} + \frac{1}{-15} = \frac{1}{-10}
$$

   

$$
\frac{1}{v} = -\frac{1}{10} + \frac{1}{15} = \frac{-3 + 2}{30} = -\frac{1}{30} \implies v = -30\text{ cm}
$$

3. **Calculate lateral magnification $m$:**

   

$$
m = -\frac{v}{u} = -\frac{-30}{-15} = -2
$$

   *(Check with direct formula: $m = \frac{f}{f - u} = \frac{-10}{-10 - (-15)} = \frac{-10}{5} = -2$.)*

The lateral magnification is **$-2$** (meaning the image is real, inverted, and twice as tall as the object).

---

### Example 3: Candle Image Shifting on a Screen

An image of a candle on a screen is found to be double its size. When the candle is shifted by a distance of $5\text{ cm}$, the image becomes triple its size. Find the nature and radius of curvature of the mirror.

**Idea / Strategy:** Since the image is caught on a screen, it is real (and inverted for a real object), which is only possible with a **concave mirror**. In a concave mirror, a real image grows larger only when the real object moves closer to the mirror meaning its $x$-coordinate $u$ increases by $+5\text{ cm}$ (becomes less negative).

1. **Set up the magnification equations:**
   In the initial position, $m_1 = -2$:

   

$$
-2 = \frac{f}{f - u} \implies -2f + 2u = f \implies 2u = 3f \implies u = 1.5f
$$

   After shifting the candle $5\text{ cm}$ closer to the mirror, the new object coordinate is $u + 5$ and $m_2 = -3$:

   

$$
-3 = \frac{f}{f - (u + 5)} \implies -3f + 3u + 15 = f \implies 3u + 15 = 4f
$$

2. **Solve for $f$:**
   Substitute $u = 1.5f$ into the second equation:

   

$$
3(1.5f) + 15 = 4f \implies 4.5f + 15 = 4f \implies 0.5f = -15 \implies f = -30\text{ cm}
$$

3. **Find the nature and radius of curvature:**
   Since $f < 0$, the mirror is **concave**, and its radius of curvature is:

   

$$
R = 2f = -60\text{ cm}
$$

   So the mirror is **concave** with a radius of curvature of **$60\text{ cm}$**.

---

### Example 4: Three Successive Reflections Between a Concave Mirror and a Plane Mirror

A concave mirror $m_1$ of radius of curvature $20\text{ cm}$ faces a plane mirror placed $40\text{ cm}$ away. A point object $O$ is placed on the principal axis $15\text{ cm}$ in front of the concave mirror. Find the position of the final image after three successive reflections, taking the first reflection on $m_1$.

**Idea / Strategy:** Treat each reflection sequentially the image formed by one mirror acts as the object for the next mirror. Keep careful track of distances and the direction of incident light at each step.

1. **First reflection (on concave mirror $m_1$):**
   - $f = -10\text{ cm}$, $u_1 = -15\text{ cm}$
   - Applying the mirror formula:

     

$$
\frac{1}{v_1} + \frac{1}{-15} = \frac{1}{-10} \implies \frac{1}{v_1} = -\frac{1}{10} + \frac{1}{15} = -\frac{1}{30} \implies v_1 = -30\text{ cm}
$$

   - Thus, the first image $I_1$ forms $30\text{ cm}$ in front of $m_1$ (towards the plane mirror).

2. **Second reflection (on the plane mirror):**
   - Since the plane mirror is $40\text{ cm}$ from $m_1$, the distance of $I_1$ in front of the plane mirror is $40 - 30 = 10\text{ cm}$ (so $u_2 = -10\text{ cm}$ relative to the plane mirror).
   - A plane mirror forms a virtual image at the same distance behind it: $v_2 = +10\text{ cm}$ (i.e., $10\text{ cm}$ behind the plane mirror, or $40 + 10 = 50\text{ cm}$ from $m_1$).

3. **Third reflection (back on concave mirror $m_1$):**
   - The second image $I_2$ now acts as a virtual-path real object at $50\text{ cm}$ in front of $m_1$, so $u_3 = -50\text{ cm}$ and $f = -10\text{ cm}$.
   - Applying the mirror formula:

     

$$
\frac{1}{v_3} + \frac{1}{-50} = \frac{1}{-10} \implies \frac{1}{v_3} = -\frac{1}{10} + \frac{1}{50} = -\frac{4}{50} \implies v_3 = -12.5\text{ cm}
$$

The final image is formed **$12.5\text{ cm}$ in front of the concave mirror**.

---

### Example 5: 2D Velocity of Image with Both Object and Mirror Moving

A point object lies on the principal axis at a distance of $30\text{ cm}$ in front of a concave mirror of focal length $20\text{ cm}$. The object moves at $15\text{ m/s}$ at an angle of $53^\circ$ above the principal axis (toward the mirror), while the concave mirror itself moves toward the object (to the left) at $2\text{ m/s}$. Find the velocity of the image relative to the ground.

**Idea / Strategy:** Resolve the object's velocity into components parallel and perpendicular to the principal axis, work in the mirror's reference frame to find $\vec{v}_{I/M}$, and then add $\vec{v}_M$ to return to the ground frame.

1. **Resolve velocities in the ground frame (taking $+x$ to the right, toward the mirror):**
   - Object velocity ($\cos 53^\circ = 3/5$, $\sin 53^\circ = 4/5$):

     

$$
\vec{v}_O = (15\cos 53^\circ)\hat{i} + (15\sin 53^\circ)\hat{j} = (9\hat{i} + 12\hat{j})\text{ m/s}
$$

   - Mirror velocity:

     

$$
\vec{v}_M = -2\hat{i}\text{ m/s}
$$

2. **Find the magnification at this instant:**
   With $f = -20\text{ cm}$ and $u = -30\text{ cm}$:

   

$$
m = \frac{f}{f - u} = \frac{-20}{-20 - (-30)} = \frac{-20}{10} = -2
$$

3. **Find the object's velocity relative to the mirror ($\vec{v}_{O/M} = \vec{v}_O - \vec{v}_M$):**

   

$$
\vec{v}_{O/M} = (9\hat{i} + 12\hat{j}) - (-2\hat{i}) = (11\hat{i} + 12\hat{j})\text{ m/s}
$$

4. **Compute the image's velocity relative to the mirror ($\vec{v}_{I/M}$):**
   - Parallel component:

     

$$
(\vec{v}_{I/M})_\parallel = -m^2 (\vec{v}_{O/M})_\parallel = -(-2)^2 (11\hat{i}) = -44\hat{i}\text{ m/s}
$$

   - Perpendicular component (since the object is on the axis, $h_o = 0$, so the $h_o \frac{dm}{dt}$ term is zero):

     

$$
(\vec{v}_{I/M})_\perp = m (\vec{v}_{O/M})_\perp = (-2)(12\hat{j}) = -24\hat{j}\text{ m/s}
$$

   - Combining both components:

     

$$
\vec{v}_{I/M} = (-44\hat{i} - 24\hat{j})\text{ m/s}
$$

5. **Convert back to the ground frame ($\vec{v}_I = \vec{v}_{I/M} + \vec{v}_M$):**

   

$$
\vec{v}_I = (-44\hat{i} - 24\hat{j}) + (-2\hat{i}) = (-46\hat{i} - 24\hat{j})\text{ m/s}
$$

The velocity of the image relative to the ground is **$(-46\hat{i} - 24\hat{j})\text{ m/s}$**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Focal Length** | $f = \frac{R}{2}$ | Valid for paraxial rays; $\text{cm}$ or $\text{m}$ |
| **Mirror Formula** | $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$ | $u, v, f$ are Cartesian coordinates from pole $P$ ($\text{cm}$ or $\text{m}$) |
| **Lateral Magnification** | $m = \frac{h_i}{h_o} = -\frac{v}{u} = \frac{f}{f - u}$ | Dimensionless; $m > 0$ erect, $m < 0$ inverted |
| **Longitudinal Magnification** | $m_L = \frac{v_B - v_A}{u_B - u_A}$ | Exact for extended axial objects; $m_L \approx m^2$ for small objects |
| **Axial Image Velocity** | $v_{ix} = -m^2 v_{ox}$ | Velocities along axis *relative to the mirror* ($\text{m/s}$) |
| **Transverse Image Velocity** | $\frac{dh_i}{dt} = \left(\frac{f}{f - u}\right)\frac{dh_o}{dt} + \frac{f h_o}{(f - u)^2}\frac{du}{dt}$ | Rate of change of image height relative to mirror ($\text{m/s}$) |
| **Ground Frame Velocity** | $\vec{v}_I = \vec{v}_{I/M} + \vec{v}_M$ | Converts image velocity from mirror frame to ground frame ($\text{m/s}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the sign of $f$ and $u$ in the mirror formula:**
   - **Wrong:** Plugging $f = +10\text{ cm}$ and $u = +15\text{ cm}$ for a concave mirror into $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$.
   - **Right:** For a concave mirror with a real object in front, both $f$ and $u$ are opposite to the incident light, so $f = -10\text{ cm}$ and $u = -15\text{ cm}$.

2. **Shifting $u$ in the wrong direction when real image size increases:**
   - **Wrong:** Thinking "moving the object closer by $5\text{ cm}$" means replacing $u$ with $u - 5$.
   - **Right:** Because $u$ is negative for a real object in front of the mirror (e.g., $u = -45\text{ cm}$), moving closer to the pole makes $u$ less negative (e.g., $-40\text{ cm}$), so the new coordinate is $u + 5$.

3. **Using $v_{ix} = -m^2 v_{ox}$ directly in the ground frame when the mirror is moving:**
   - **Wrong:** Plugging ground-frame object velocity $v_O$ directly into $v_{ix} = -m^2 v_{ox}$ and calling the result $v_I$.
   - **Right:** The formula $v_{ix} = -m^2 v_{ox}$ applies **only** to velocities relative to the mirror ($v_{I/M}$ and $v_{O/M}$). Always subtract $\vec{v}_M$ first and add $\vec{v}_M$ back at the end.

4. **Using $m_L = m^2$ for long axial rods:**
   - **Wrong:** Computing $m$ at one end of a long rod of length $f/3$ and squaring it to get the image length.
   - **Right:** $m_L = m^2$ holds only for infinitesimally short axial objects. For an extended rod, compute $v_A$ and $v_B$ separately and use $m_L = \frac{v_B - v_A}{u_B - u_A}$.

---

## Quick Check (Try It Yourself)

1. A thin rod of length $f/3$ is placed along the principal axis of a concave mirror of focal length $f$ such that its real, elongated image just touches the rod at end $A$ (so $v_A = u_A = -2f$). What is the longitudinal magnification of the rod?

<details>
<summary>Show Answer & Explanation</summary>

The longitudinal magnification is $-\frac{3}{2}$.

Since end $A$ is at the center of curvature ($u_A = -2f$, $v_A = -2f$) and the image is real and elongated, the rod lies between $C$ and $F$. Thus, the other end $B$ is at:

$$u_B = -\left(2f - \frac{f}{3}\right) = -\frac{5}{3}f$$

Using the mirror formula for end $B$:

$$\frac{1}{v_B} + \frac{1}{-\frac{5}{3}f} = \frac{1}{-f} \implies \frac{1}{v_B} = -\frac{1}{f} + \frac{3}{5f} = -\frac{2}{5f} \implies v_B = -\frac{5}{2}f$$

Now compute the longitudinal magnification:

$$m_L = \frac{v_B - v_A}{u_B - u_A} = \frac{-\frac{5}{2}f - (-2f)}{-\frac{5}{3}f - (-2f)} = \frac{-\frac{1}{2}f}{+\frac{1}{3}f} = -\frac{3}{2}$$

</details>

2. In a $u$-$v$ experiment with a concave mirror, a $45^\circ$ line from the origin intersects the $\frac{1}{v}$ vs. $\frac{1}{u}$ straight-line graph at $C(0.05\text{ cm}^{-1}, 0.05\text{ cm}^{-1})$. What is the focal length of the concave mirror?

<details>
<summary>Show Answer & Explanation</summary>

The focal length magnitude is $10\text{ cm}$ (so $f = -10\text{ cm}$).

On the $\frac{1}{v}$ vs. $\frac{1}{u}$ graph, the $45^\circ$ line intersects the line $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$ at $C\left(\frac{1}{2f}, \frac{1}{2f}\right)$. Setting $\frac{1}{2f} = 0.05\text{ cm}^{-1}$ gives:

$$2f = \frac{1}{0.05} = 20\text{ cm} \implies f = 10\text{ cm}$$

With the Cartesian sign convention for a concave mirror, $f = -10\text{ cm}$.

</details>

3. A point object is placed at $(-40\text{ cm}, 1\text{ cm})$ in front of a concave mirror whose pole is at $(0, 0)$ and radius of curvature is $10\text{ cm}$. Find the $(x, y)$ coordinates of the image.

<details>
<summary>Show Answer & Explanation</summary>

The image is located at $\left(-\frac{40}{7}\text{ cm}, -\frac{1}{7}\text{ cm}\right)$.

Here $u = -40\text{ cm}$, $h_o = +1\text{ cm}$, and $f = \frac{R}{2} = -5\text{ cm}$. Using the mirror formula:

$$\frac{1}{v} + \frac{1}{-40} = \frac{1}{-5} \implies \frac{1}{v} = -\frac{1}{5} + \frac{1}{40} = -\frac{7}{40} \implies v = -\frac{40}{7}\text{ cm}$$

Using lateral magnification:

$$h_i = -\frac{v}{u} h_o = -\frac{\left(-\frac{40}{7}\right)}{-40} \times 1 = -\frac{1}{7}\text{ cm}$$

</details>

