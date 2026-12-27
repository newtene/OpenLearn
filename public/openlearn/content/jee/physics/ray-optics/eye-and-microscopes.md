# Human Eye, Defects of Vision, and Microscopes

## Introduction

Think about how effortlessly you can read tiny text on your phone and, a split second later, look up to read a road sign hundreds of metres away. No glass camera lens can reshape itself in milliseconds, yet your eye does this automatically all day long. Understanding how the **human eye** focuses light and why it sometimes needs glasses is the foundation of **optical instruments**.

When our unaided eyes hit their natural limits, we extend them with lenses. A single convex lens becomes a **simple microscope** (magnifying glass) for inspecting small details, while pairing two convex lenses in a **compound microscope** lets us see microscopic cells. Even then, the wave nature of light sets a fundamental **resolving limit**, which explains why **electron microscopes** are needed to see atomic-scale structures.

**Prerequisites:** Before starting this lesson, you should be familiar with the **thin lens formula** ($\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$), **lateral magnification** ($m = \frac{h_i}{h_o} = \frac{v}{u}$), and the **Cartesian sign convention** for lenses.

---

## Structure of the Human Eye

Your eye works much like a self-focusing camera: curved transparent surfaces bend incoming light to form a sharp image on a light-sensitive screen at the back. Let us trace the path of light and identify each key part from front to back:

![Schematic cross-section diagram of the human eye with English labels](assets/human-eye-anatomy.webp)
*Figure: Cross-sectional anatomy of the human eye showing the cornea, lens, ciliary muscles, sclera, retina, and optic nerve.*

- **Sclera:** The tough, opaque outer protective layer that maintains the shape of the eyeball.
- **Cornea:** The transparent, curved front bulge of the sclera where light first enters the eye and undergoes most of its initial refraction.
- **Aqueous Humour:** The clear, watery fluid filling the space between the cornea and the eye lens.
- **Eye Lens:** A flexible, transparent crystalline structure that overall behaves as a **convex lens** of refractive index $\mu = 1.437$.
- **Ciliary Muscles:** The ring of muscles holding the eye lens in place. By applying or releasing pressure, these muscles change both radii of curvature of the eye lens, thereby adjusting its focal length.
- **Vitreous Humour:** The clear, jelly-like fluid filling the large chamber between the eye lens and the retina, helping maintain the eye's spherical shape.
- **Retina:** The light-sensitive inner lining at the back of the eye where a **real and inverted** image of the object is formed. The brain interprets the electrical signals from the retina so that we perceive the object **erect**.
- **Yellow Spot:** A small region on the retina that is the **most sensitive part** to light; the image formed at the yellow spot is the brightest and sharpest.
- **Blind Spot:** The point where the **optic nerves** leave the eye to carry visual signals to the brain. It contains no light-sensitive cells and is completely insensitive to light.

---

## Key Visual Capabilities and Limits of the Eye

### Power of Accommodation

Unlike a glass lens with a fixed focal length, the eye lens can change its curvature. The ability of the eye to see both near objects and far objects clearly by adjusting the focal length of its lens is called the **power of accommodation**.

- **Relaxed eye (distant objects):** When looking at very distant objects, the ciliary muscles are relaxed, the eye lens is at its thinnest, and its **focal length is largest**.
- **Strained eye (near objects):** When looking at nearby objects, the ciliary muscles contract to make the eye lens thicker (smaller radius of curvature), decreasing its focal length so the diverging rays still converge onto the retina.

### Range of Vision and Least Distance of Distinct Vision

Because the ciliary muscles can only compress the eye lens up to a certain limit, there is a closest point at which an object can be seen clearly without strain.

- **Near Point and Least Distance of Distinct Vision ($D$):** A normal eye can see objects clearly only if they are at a distance greater than or equal to $25\text{ cm}$. This minimum distance is called the **least distance of distinct vision** and is represented by $D = 25\text{ cm}$.
- **Far Point:** For a normal, healthy eye, the farthest point visible clearly is at infinity ($\infty$).
- **Range of Vision:** For a healthy human eye, the range of vision extends from $25\text{ cm}$ (near point) to $\infty$ (far point).

### Persistence of Vision and Binocular Vision

- **Persistence of Vision:** The sensation of an image lingers on the retina for about $\frac{1}{10}\text{ s}$ ($0.1\text{ s}$) after the light source is removed. If the time interval between two consecutive light pulses is less than $0.1\text{ s}$, the eye cannot distinguish them separately this is why rapid sequences of still frames appear as smooth motion in movies.
- **Binocular Vision:** Seeing with two eyes simultaneously is called **binocular vision**, which provides depth perception and a wider field of view.

### Resolving Limit of the Eye

Imagine two headlights of a distant car. Far away, they blur into a single point of light; as the car comes closer, you suddenly see two distinct headlights. The **resolving limit** of the eye is the minimum angular displacement $\theta$ between two point objects so that they are just seen as separate (resolved). For a normal human eye:

$$
\theta_{\min} = 1' = \left(\frac{1}{60}\right)^\circ
$$

### Example 1: Resolving Two Distant Pillars

**Idea / Strategy:** Convert the eye's resolving limit from degrees to radians, then use the small-angle relation $\theta \approx \frac{d}{L}$ (where $d$ is the separation between the pillars and $L$ is their distance from the observer) to find the minimum separation $d$.

A person wishes to distinguish between two pillars located at a distance of $11\text{ km}$. What should be the minimum distance between the pillars?

1. **Identify the given values:**
   Distance to the pillars, $L = 11\text{ km} = 11 \times 10^3\text{ m}$.
   Resolving limit of the human eye, $\theta_{\min} = \left(\frac{1}{60}\right)^\circ$.

2. **Convert the angle to radians:**

$$
\theta_{\min} = \frac{1}{60} \times \frac{\pi}{180}\text{ rad}
$$

3. **Apply the resolution condition $\theta > \theta_{\min}$:**

$$
\frac{d}{L} > \frac{1}{60} \times \frac{\pi}{180}
$$

$$
\frac{d}{11 \times 10^3} > \frac{1}{60} \times \frac{\pi}{180}
$$

4. **Solve for $d$:**

$$
d > 11 \times 10^3 \times \frac{\pi}{10800} \approx 3.2\text{ m}
$$

The minimum distance between the two pillars must be greater than **$3.2\text{ m}$**.

---

## Defects of Vision and Their Correction

If the eye lens loses flexibility or the eyeball is slightly too long or too short, light no longer focuses directly on the retina. We correct this by placing a spectacle lens in front of the eye to shift the apparent position of the object to a distance the defective eye can actually focus on.

### Myopia vs. Hypermetropia

| Feature | Myopia (Short-Sightedness) | Hypermetropia (Long-Sightedness) |
| :--- | :--- | :--- |
| **What is seen clearly?** | Nearer objects are clearly visible; distant objects are blurred. | Distant objects are clearly visible; nearer objects are blurred. |
| **Where is the image formed?** | Before (in front of) the retina. | Behind the retina. |
| **Effect on vision points** | Far point comes closer than $\infty$. | Near point moves farther away than $25\text{ cm}$. |
| **Causes (Reasons)** | (a) Focal length or radii of curvature of the eye lens decreases (power of lens increases). (b) Distance between eye lens and retina increases. | (a) Focal length or radii of curvature of the eye lens increases (power of lens decreases). (b) Distance between eye lens and retina decreases. |
| **Corrective Lens** | **Concave (diverging) lens** of suitable focal length. | **Convex (converging) lens** of suitable focal length. |
| **Focal Length Formula** | (a) Sees up to $x$, wants to see $\infty$: $f = -x = -(\text{defected far point})$ (b) Sees up to $x$, wants to see $y$ ($y > x$): $f = \frac{xy}{x - y}$ | Cannot see closer than $d$, wants to see at $D$: $f = \frac{dD}{d - D}$ |

![Diagram showing myopia focusing before the retina and correction with a concave lens](assets/myopia-correction.webp)
*Figure: In myopia, parallel rays focus in front of the retina; a diverging (concave) lens shifts the focus onto the retina.*

#### Why the Corrective Lens Formulas Work

- **Myopia (far point $x \to \infty$):** A concave lens must take an object at $u = -\infty$ and form a virtual image at the person's defected far point $v = -x$. Using the lens formula:

$$
\frac{1}{f} = \frac{1}{v} - \frac{1}{u} = \frac{1}{-x} - \frac{1}{-\infty} = -\frac{1}{x} \implies f = -x
$$

- **Myopia (far point $x \to y$, where $y > x$):** For an object at $u = -y$, the image is formed at $v = -x$:

$$
\frac{1}{f} = \frac{1}{-x} - \frac{1}{-y} = \frac{x - y}{xy} \implies f = \frac{xy}{x - y}
$$

- **Hypermetropia (near point $d \to D$):** A convex lens must take an object at $u = -D$ ($25\text{ cm}$) and form a virtual image at the person's defected near point $v = -d$:

$$
\frac{1}{f} = \frac{1}{-d} - \frac{1}{-D} = \frac{d - D}{dD} \implies f = \frac{dD}{d - D}
$$

Since $d > D$, $f$ is positive, confirming a **convex lens**.

### Presbyopia and Astigmatism

- **Presbyopia:** In this defect, **both near and far objects** are not clearly visible. It is an old-age condition caused by the gradual loss of the eye's **power of accommodation** (weakening of ciliary muscles and stiffening of the lens). It is corrected using a **bifocal lens** (the upper portion is concave for distant vision, and the lower portion is convex for near reading).
- **Astigmatism:** In this defect, the eye **cannot see horizontal and vertical lines clearly at the same time**. It occurs due to an **imperfect spherical shape** of the eye lens (or cornea), giving different curvatures in different planes. It is corrected using a **cylindrical lens** (also called **toric lenses**).

### Example 2: Correcting Myopia

**Idea / Strategy:** A myopic person has a reduced far point $x$. To see objects at infinity, the corrective concave lens must have focal length $f = -x$, and its power is $P = \frac{1}{f\text{ (in m)}} = \frac{100}{f\text{ (in cm)}}$.

A man can see objects clearly up to a distance of $1\text{ m}$ ($100\text{ cm}$) from his eyes. What is the power of the lens required so that he can see an object at infinity?

1. **Identify the defected far point:**
   $x = 1\text{ m} = 100\text{ cm}$.

2. **Find the focal length of the required concave lens:**

$$
f = -(\text{defected far point}) = -100\text{ cm} = -1\text{ m}
$$

3. **Calculate the lens power $P$:**

$$
P = \frac{100}{f\text{ (in cm)}} = \frac{100}{-100} = -1.0\text{ D}
$$

The person requires a **concave lens of power $-1.0\text{ D}$**.

*(Bonus check: If the same person had a far point of $x = 3\text{ m}$ and only wanted to see up to $y = 12\text{ m}$, then $f = \frac{xy}{x - y} = \frac{3 \times 12}{3 - 12} = -4\text{ m}$, giving $P = -\frac{1}{4}\text{ D} = -0.25\text{ D}$.)*

---

## Simple Microscope (Magnifying Glass)

To see a tiny object more clearly, we bring it closer to the eye so that it subtends a larger visual angle. However, we cannot bring it closer than $D = 25\text{ cm}$ without the image blurring. A **simple microscope** (also called a **magnifying glass** or **reading lens**) is a single **convex lens of short focal length** that lets us hold the object closer than $D$ while still forming an enlarged, virtual, erect image at a comfortable viewing distance ($D$ to $\infty$).

![Ray diagram illustrating how a convex lens acts as a magnifying glass](assets/simple-microscope-rays.webp)
*Figure: Ray diagram of a simple microscope forming a virtual, erect, and enlarged image when the object is placed within the focal length.*

### Magnifying Power ($m$)

Magnifying power (or angular magnification) is defined as the ratio of the visual angle subtended at the eye by the image seen through the instrument ($\beta$) to the visual angle subtended by the object when placed directly at the least distance of distinct vision ($D$) without the instrument ($\alpha$):

$$
m = \frac{\text{Visual angle with instrument }(\beta)}{\text{Visual angle when object is at } D\text{ }(\alpha)}
$$

### Two Standard Viewing Settings

1. **Final image formed at $D$ (Maximum Magnification, Strained Eye):**
   Using the lens formula with $v = -D$, the magnifying power reaches its maximum value:

$$
m_D = \left(1 + \frac{D}{f}\right) = m_{\max}
$$

2. **Final image formed at $\infty$ (Minimum Magnification, Relaxed Eye):**
   When the object is placed at the focus ($u = f$), parallel rays enter the relaxed eye, giving:

$$
m_\infty = \left(\frac{D}{f}\right) = m_{\min}
$$

Notice a useful identity connecting these two extremes:

$$
m_{\max} - m_{\min} = 1
$$

### Effect of Eye-to-Lens Distance ($a$)

In the formulas above, the eye is assumed to be right against the lens. If the lens is held at a distance $a$ from the eye, the distance from the lens to the near-point image becomes $D - a$, so the magnifying powers become:

$$
m_D = 1 + \frac{D - a}{f} \quad \text{and} \quad m_\infty = \frac{D - a}{f}
$$

---

## Compound Microscope

A single lens cannot provide very high magnification without severe optical distortions. A **compound microscope** solves this by magnifying the object in **two stages** using two converging lenses aligned along a common axis:

![Ray optics diagram of a compound microscope showing objective and eyepiece lenses](assets/compound-microscope-rays.webp)
*Figure: Two-stage image formation in a compound microscope: the objective forms a real, inverted intermediate image, which the eyepiece magnifies into a virtual final image.*

- **Objective Lens ($O$):** Faces the object and has a **smaller focal length** and **smaller diameter** ($f_{\text{objective}} < f_{\text{eye lens}}$ and $d_{\text{objective}} < d_{\text{eye lens}}$). It forms a **real, inverted, and magnified** intermediate image ($A'B'$) inside the microscope tube.
- **Eye Lens / Eyepiece ($E$):** Acts as a simple microscope looking at the intermediate image $A'B'$. It forms a final image that is **virtual, magnified, and inverted** relative to the original object.

Let:
- $u_o$ = distance of the object from the objective ($O$)
- $v_o$ = distance of the intermediate image ($A'B'$) from the objective
- $u_e$ = distance of $A'B'$ from the eye lens ($E$)
- $v_e$ = distance of the final image from the eye lens
- $f_o$ = focal length of the objective
- $f_e$ = focal length of the eye lens

### Magnifying Power of a Compound Microscope

The total magnifying power is the product of the lateral magnification of the objective ($m_o$) and the angular magnification of the eyepiece ($m_e$):

$$
m = m_o \times m_e
$$

Note: When using the standard textbook formulas below, substitute magnitudes without applying sign conventions to $u_o, v_o, f_o, f_e$; the negative sign in front already indicates that the final image is **inverted**.

#### Case 1: Final Image at Least Distance of Distinct Vision ($D$)

$$
m_D = -\frac{v_o}{u_o}\left(1 + \frac{D}{f_e}\right) = -\frac{f_o}{u_o - f_o}\left(1 + \frac{D}{f_e}\right) = -\frac{v_o - f_o}{f_o}\left(1 + \frac{D}{f_e}\right)
$$

The **tube length** (distance between the objective and the eye lens) is:

$$
L_D = v_o + u_e = \frac{u_o f_o}{u_o - f_o} + \frac{f_e D}{f_e + D}
$$

#### Case 2: Final Image at Infinity ($\infty$, Relaxed Eye)

$$
m_\infty = -\frac{v_o}{u_o}\left(\frac{D}{f_e}\right) = -\left(\frac{f_o}{u_o - f_o}\right)\left(\frac{D}{f_e}\right) = -\frac{(v_o - f_o)D}{f_o f_e}
$$

The **tube length** for a relaxed eye is:

$$
L_\infty = v_o + f_e = \frac{u_o f_o}{u_o - f_o} + f_e
$$

Since $v_o = L_\infty - f_e$, substituting this into $m_\infty$ gives a very handy relation directly in terms of tube length $L_\infty$:

$$
m_\infty = -\frac{(L_\infty - f_o - f_e)D}{f_o f_e}
$$

**Design notes:**
1. For **maximum magnification**, both $f_o$ and $f_e$ must be **small**.
2. If the objective and eye lens are interchanged, practically there is no change in magnification (because both have small, comparable focal lengths, unlike in a telescope).

### Example 3: Finding Object Distance from Tube Length

**Idea / Strategy:** Use the relaxed-eye tube length formula $L_\infty = v_o + f_e$ to find the intermediate image distance $v_o$, then use the objective lens relation $\frac{v_o}{u_o} = \frac{v_o - f_o}{f_o}$ to find $u_o$.

In a compound microscope, the focal lengths of the objective and eye lens are $f_o = 2\text{ cm}$ and $f_e = 3\text{ cm}$ respectively. If the tube length for a relaxed eye is $L_\infty = 15\text{ cm}$, find the distance of the object from the objective.

1. **Find $v_o$ from $L_\infty$:**

$$
L_\infty = v_o + f_e \implies 15 = v_o + 3 \implies v_o = 12\text{ cm}
$$

2. **Relate $u_o$ and $v_o$ using the objective magnification relation:**

$$
\frac{v_o}{u_o} = \frac{v_o - f_o}{f_o}
$$

$$
\frac{12}{u_o} = \frac{12 - 2}{2} = \frac{10}{2} = 5
$$

3. **Solve for $u_o$:**

$$
u_o = \frac{12}{5} = 2.4\text{ cm}
$$

The object is placed **$2.4\text{ cm}$** in front of the objective lens.

### Example 4: Finding Tube Length from Magnifying Power

**Idea / Strategy:** When $f_o$, $f_e$, and the relaxed-eye magnifying power $m_\infty$ are given, use $m_\infty = \frac{(L_\infty - f_o - f_e)D}{f_o f_e}$ (magnitude) with $D = 25\text{ cm}$ directly.

The focal lengths of the objective and eye lens of a microscope are $1\text{ cm}$ and $5\text{ cm}$ respectively. If the magnifying power for the relaxed eye is $45$, what is the length of the tube?

1. **Identify the given values:**
   $f_o = 1\text{ cm}$, $f_e = 5\text{ cm}$, $|m_\infty| = 45$, $D = 25\text{ cm}$.

2. **Substitute into the relaxed-eye magnification formula:**

$$
|m_\infty| = \frac{(L_\infty - f_o - f_e)D}{f_o f_e}
$$

$$
45 = \frac{(L_\infty - 1 - 5) \times 25}{1 \times 5}
$$

3. **Simplify and solve for $L_\infty$:**

$$
45 = 5(L_\infty - 6) \implies L_\infty - 6 = 9 \implies L_\infty = 15\text{ cm}
$$

The length of the microscope tube is **$15\text{ cm}$**.

### Example 5: Calculating Magnifying Power from Object Distance

**Idea / Strategy:** When $f_o$, $f_e$, and $u_o$ are given for a relaxed eye ($v_e = \infty$), use $m_\infty = -\left(\frac{f_o}{u_o - f_o}\right)\left(\frac{D}{f_e}\right)$ directly.

If the focal lengths of the objective and eye lens of a microscope are $1.2\text{ cm}$ and $3\text{ cm}$ respectively, the object is placed $1.25\text{ cm}$ away from the objective lens, and the final image is formed at infinity, find the magnifying power of the microscope.

1. **Identify the given values:**
   $f_o = 1.2\text{ cm}$, $f_e = 3\text{ cm}$, $u_o = 1.25\text{ cm}$, $D = 25\text{ cm}$.

2. **Substitute into the formula:**

$$
m_\infty = -\frac{f_o}{u_o - f_o} \times \frac{D}{f_e}
$$

$$
m_\infty = -\frac{1.2}{1.25 - 1.2} \times \frac{25}{3}
$$

3. **Compute the value:**

$$
m_\infty = -\frac{1.2}{0.05} \times \frac{25}{3} = -24 \times \frac{25}{3} = -200
$$

The magnifying power of the microscope is **$-200$** (the negative sign indicates an inverted final image).

---

## Resolving Limit, Resolving Power, and Electron Microscope

Magnification alone is not enough if two tiny points are too close together, diffraction causes their images to blur into one.

- **Resolving Limit ($RL$):** In reference to a microscope, the minimum distance between two lines (or point objects) at which they are just seen as distinct is called the **resolving limit**:

$$
RL = \frac{\lambda}{2\mu \sin\theta}
$$

- **Resolving Power ($RP$):** The reciprocal of the resolving limit is called the **resolving power**:

$$
RP = \frac{1}{RL} = \frac{2\mu \sin\theta}{\lambda} \implies RP \propto \frac{1}{\lambda}
$$

Here:
- $\lambda$ = wavelength of light used to illuminate the object
- $\mu$ = refractive index of the medium between the object and the objective
- $\theta$ = half-angle of the cone of light entering the objective from the point object
- **Numerical Aperture ($\text{NA}$):** The product $\mu \sin\theta$ is called the **numerical aperture** of the objective.

### Electron Microscope

Since $RP \propto \frac{1}{\lambda}$, using radiation with a much shorter wavelength dramatically boosts resolving power. An **electron microscope** uses an **electron beam** with wavelength $\lambda \approx 1\text{ \AA}$, compared to an ordinary optical microscope using visible light ($\lambda \approx 5000\text{ \AA}$). As a result, the resolving power of an electron microscope is approximately **$5000$ times greater** than that of an ordinary optical microscope.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Eye resolving limit** | $\theta_{\min} = 1' = \left(\frac{1}{60}\right)^\circ$ | Minimum angular separation for two objects to be distinct |
| **Myopia lens ($\infty$)** | $f = -x$ | $x$ = defected far point; concave lens ($f < 0$) |
| **Myopia lens ($x \to y$)** | $f = \frac{xy}{x - y}$ | $x$ = defected far point, $y$ = desired distance ($y > x$) |
| **Hypermetropia lens** | $f = \frac{dD}{d - D}$ | $d$ = defected near point, $D = 25\text{ cm}$; convex lens ($f > 0$) |
| **Simple microscope ($D$)** | $m_D = 1 + \frac{D}{f}$ | Maximum magnification (image at $D$); with gap $a$: $1 + \frac{D - a}{f}$ |
| **Simple microscope ($\infty$)** | $m_\infty = \frac{D}{f}$ | Minimum magnification (relaxed eye); with gap $a$: $\frac{D - a}{f}$ |
| **Compound microscope ($D$)** | $m_D = -\frac{v_o}{u_o}\left(1 + \frac{D}{f_e}\right)$ | $L_D = v_o + u_e = \frac{u_o f_o}{u_o - f_o} + \frac{f_e D}{f_e + D}$ |
| **Compound microscope ($\infty$)** | $m_\infty = -\frac{v_o}{u_o}\frac{D}{f_e} = -\frac{(L_\infty - f_o - f_e)D}{f_o f_e}$ | $L_\infty = v_o + f_e = \frac{u_o f_o}{u_o - f_o} + f_e$ |
| **Resolving limit ($RL$)** | $RL = \frac{\lambda}{2\mu \sin\theta}$ | Minimum resolvable separation; $\text{NA} = \mu \sin\theta$ |
| **Resolving power ($RP$)** | $RP = \frac{2\mu \sin\theta}{\lambda}$ | Reciprocal of $RL$; $\text{m}^{-1}$ |

---

## Common Mistakes and JEE Traps

1. **Applying sign conventions twice in compound microscope formulas:**
   - **Wrong:** Substituting $u_o = -1.25\text{ cm}$ and $f_o = +1.2\text{ cm}$ into $m_\infty = -\left(\frac{f_o}{u_o - f_o}\right)\left(\frac{D}{f_e}\right)$, which gives $-u_o - f_o = -2.45\text{ cm}$ in the denominator.
   - **Right:** The textbook formulas $L_\infty = \frac{u_o f_o}{u_o - f_o} + f_e$ and $m_\infty = -\left(\frac{f_o}{u_o - f_o}\right)\left(\frac{D}{f_e}\right)$ already account for the signs. Substitute **positive magnitudes** ($u_o = 1.25\text{ cm}, f_o = 1.2\text{ cm}$).

2. **Confusing $f = -x$ for Myopia with Hypermetropia:**
   - **Wrong:** Using $f = -d$ for a hypermetropic person whose near point is $d$.
   - **Right:** Myopia needs a **concave** lens ($f < 0$, $f = -x$), whereas hypermetropia needs a **convex** lens ($f > 0$, $f = \frac{dD}{d - D}$).

3. **Forgetting $m_{\max} - m_{\min} = 1$ for a simple microscope:**
   - **Wrong:** Thinking $m_\infty = 1 + \frac{D}{f}$ is for the relaxed eye.
   - **Right:** The relaxed eye (image at $\infty$) always gives the **smaller** magnification $m_\infty = \frac{D}{f}$, while straining the eye at $D$ gives $m_D = 1 + \frac{D}{f}$.

4. **Confusing resolving limit with resolving power:**
   - **Wrong:** Thinking a *larger* resolving limit means a better microscope.
   - **Right:** A **smaller** resolving limit ($RL = \frac{\lambda}{2\mu\sin\theta}$) means finer details can be distinguished, which corresponds to a **larger** resolving power ($RP = \frac{1}{RL}$).

---

## Quick Check (Try It Yourself)

1. A hypermetropic person cannot see objects clearly closer than $50\text{ cm}$. What focal length and power of lens should be prescribed so they can read comfortably at $D = 25\text{ cm}$?

<details>
<summary>Show Answer & Explanation</summary>

Using the hypermetropia formula with $d = 50\text{ cm}$ and $D = 25\text{ cm}$:

$$f = \frac{dD}{d - D} = \frac{50 \times 25}{50 - 25} = \frac{1250}{25} = +50\text{ cm} = +0.5\text{ m}$$

The power of the required convex lens is:

$$P = \frac{100}{f\text{ (in cm)}} = \frac{100}{50} = +2.0\text{ D}$$

</details>

2. A magnifying glass of focal length $f = 5\text{ cm}$ is held at a distance $a = 2\text{ cm}$ from the eye. Calculate its magnifying power when the final image is formed at $D = 25\text{ cm}$ and when formed at $\infty$.

<details>
<summary>Show Answer & Explanation</summary>

When the lens is at a distance $a = 2\text{ cm}$ from the eye:

$$m_D = 1 + \frac{D - a}{f} = 1 + \frac{25 - 2}{5} = 1 + \frac{23}{5} = 1 + 4.6 = 5.6$$

For the relaxed eye (image at $\infty$):

$$m_\infty = \frac{D - a}{f} = \frac{25 - 2}{5} = 4.6$$

Notice that $m_D - m_\infty = 1$ still holds!

</details>

3. In an optical microscope, the illuminating wavelength $\lambda$ is halved and the air between the object and objective ($\mu = 1$) is replaced by an oil medium of refractive index $\mu = 2$, keeping the cone half-angle $\theta$ unchanged. By what factor does the resolving power change?

<details>
<summary>Show Answer & Explanation</summary>

Resolving power is given by:

$$RP = \frac{2\mu \sin\theta}{\lambda}$$

Since $\mu$ is doubled ($\mu' = 2\mu$) and $\lambda$ is halved ($\lambda' = \frac{\lambda}{2}$):

$$RP' = \frac{2(2\mu)\sin\theta}{\lambda / 2} = 4 \left(\frac{2\mu \sin\theta}{\lambda}\right) = 4\,RP$$

The resolving power increases by a factor of **$4$**.

</details>

