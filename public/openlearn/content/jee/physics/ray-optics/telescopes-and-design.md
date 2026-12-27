## Introduction

When you look up at the night sky or across a wide valley, distant objects like craters on the Moon or a ship on the horizon look tiny not because they are physically small, but because they subtend a tiny angle at your eye. A **telescope** is an optical instrument designed to see distant objects clearly by increasing the visual angle they subtend at the eye, making them appear both closer and larger.

Think of a telescope as a two-stage angular funnel: the front lens (the **objective**) acts like a wide bucket that gathers faint light from a distant scene and brings it to a focus, while the rear lens (the **eyepiece**) acts like a magnifying glass that lets your eye inspect that focused image up close.

Before diving in, you should be comfortable with:
- The thin lens formula $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$ and sign conventions.
- How a convex (converging) lens forms real inverted images and virtual erect images, and how a concave (diverging) lens forms virtual images.
- The concept of **least distance of distinct vision** ($D = 25\text{ cm}$ for a healthy human eye) and **angular magnification** ($m = \frac{\beta}{\alpha}$).

---

## Types of Refracting Telescopes

Telescopes are built to view distant objects, and their design depends on whether you are looking at symmetrical celestial bodies or upright scenes on Earth.

### 1. Astronomical Telescope

An **astronomical telescope** is used to observe heavenly bodies such as stars and planets. It consists of two converging (convex) lenses mounted coaxially:
- **Objective ($O$):** Faces the distant object and has a **large focal length** ($f_o$) and **large aperture** ($d_o$).
- **Eyepiece ($E$):** Faces the observer's eye and has a **small focal length** ($f_e$) and **small aperture** ($d_e$).

![Ray diagram of an astronomical (Keplerian) refracting telescope](assets/astronomical-telescope-svg.webp)
*Figure: Schematic ray path in an astronomical telescope: the objective (1) forms a real, inverted intermediate image (5) at its focal plane, which the eyepiece (2) magnifies into a virtual image (6) for the eye (3).*

Thus, the fundamental design condition is:

$$
f_o > f_e \quad \text{and} \quad d_o > d_e
$$

**How the image forms:**
Parallel rays coming from a distant object at infinity enter the objective and converge at its second focal plane to form an **intermediate image** $A'B'$. This intermediate image is **real, inverted, and small** (diminished). The eyepiece is positioned so that $A'B'$ lies within its focal length ($u_e \le f_e$), acting as a simple magnifier to form a **final image** that is **virtual, inverted, and small** (though it subtends a much larger angle at the eye than the distant object).

**Deriving Magnifying Power and Tube Length:**
Let $\alpha$ be the angle subtended by the distant object at the objective (and practically at the unaided eye), and $\beta$ be the angle subtended by the final image at the eyepiece. For small angles:

$$
\alpha \approx \tan\alpha = \frac{A'B'}{f_o}, \qquad \beta \approx \tan\beta = \frac{-A'B'}{u_e}
$$

Taking the ratio gives the angular magnification (magnifying power):

$$
m = \frac{\beta}{\alpha} = -\frac{f_o}{u_e}
$$

Now we consider the two standard viewing adjustments:

1. **Normal Adjustment (Final image at infinity, relaxed eye):**
   For the final image to form at $\infty$, the intermediate image $A'B'$ must lie right at the focus of the eyepiece, so $u_e = f_e$.

   

$$
m_\infty = -\frac{f_o}{f_e}
$$

   

$$
L_\infty = f_o + f_e
$$

2. **Distinct Vision Adjustment (Final image at least distance of distinct vision $D$):**
   Applying the lens formula to the eyepiece with $v_e = -D$, $u = -u_e$, and focal length $+f_e$:

   

$$
\frac{1}{-D} - \frac{1}{-u_e} = \frac{1}{f_e} \implies \frac{1}{u_e} = \frac{1}{f_e} + \frac{1}{D} = \frac{1}{f_e}\left(1 + \frac{f_e}{D}\right)
$$

   Substituting $\frac{1}{u_e}$ into $m = -\frac{f_o}{u_e}$ and solving for $u_e = \frac{f_e D}{f_e + D}$ gives:

   

$$
m_D = -\frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)
$$

   

$$
L_D = f_o + u_e = f_o + \frac{f_e D}{f_e + D}
$$

The negative sign in $m_D$ and $m_\infty$ indicates that the final image is **inverted**.

---

### 2. Terrestrial Telescope (with Erecting Lens)

For stargazing, an upside-down Moon is no problem because celestial bodies are roughly symmetrical. On Earth, however, viewing a distant ship or mountain upside down is inconvenient. A **terrestrial telescope** solves this by inserting a third converging lens called an **erecting lens** of focal length $f$ between the objective and the eyepiece.

**How the erecting lens works:**
The erecting lens is placed at a distance $2f$ from the real, inverted intermediate image formed by the objective. A convex lens with an object at $2f$ forms a real, inverted image of the **same size** at a distance $2f$ on the other side. Inverting an already inverted image makes it **erect** without changing its magnification magnitude! The eyepiece then views this erect intermediate image, producing a **final image that is virtual, erect, and smaller**.

Because the erecting lens leaves the angular magnification magnitude unchanged and flips the sign from negative to positive:

$$
m_D = \frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right), \qquad m_\infty = \frac{f_o}{f_e}
$$

However, placing the erecting lens at $2f$ on both sides adds $2f + 2f = 4f$ to the distance between the objective and the eyepiece:

$$
L_D = f_o + 4f + u_e = f_o + 4f + \frac{f_e D}{f_e + D}
$$

$$
L_\infty = f_o + 4f + f_e
$$

---

### 3. Galilean Telescope (Diverging Eyepiece)

A **Galilean telescope** is also a terrestrial telescope that produces an **erect** final image, but it achieves this with only **two lenses** instead of three, making the tube much shorter at the cost of a **much smaller field of view**.

![Ray diagram of a Galilean telescope with converging objective and diverging eyepiece](assets/galilean-telescope.webp)
*Figure: Ray diagram of a Galilean telescope showing the converging objective lens (L1) and the diverging eyepiece lens (L2) separated by distance l, producing an erect virtual image.*

- **Objective:** A converging (convex) lens of focal length $f_o$.
- **Eyepiece:** A **diverging (concave) lens** of focal length $-f_e$ placed *before* the focal plane of the objective.

**How it works:**
Converging rays from the objective are intercepted by the diverging eyepiece before they can meet to form a real image. Those rays act as a **virtual object** for the concave eyepiece, which diverges them into a parallel beam (for viewing at $\infty$) or a slightly diverging beam (for viewing at $D$), forming a **virtual, erect** final image.

Since the final image is erect, the magnifying power is positive:

$$
m_D = \frac{f_o}{f_e}\left(1 - \frac{f_e}{D}\right), \qquad m_\infty = \frac{f_o}{f_e}
$$

And because the eyepiece sits *inside* the objective's focal length $f_o$ at a distance $u_e$ before the objective's focus, the tube length is the *difference* rather than the sum:

$$
L_D = f_o - u_e, \qquad L_\infty = f_o - f_e
$$

| Feature | Astronomical Telescope | Terrestrial Telescope | Galilean Telescope |
| :--- | :--- | :--- | :--- |
| Lenses used | 2 converging ($f_o > f_e$) | 3 converging (with erecting lens $f$) | 1 converging ($f_o$) + 1 diverging ($f_e$) |
| Final image nature | Virtual, inverted, small | Virtual, erect, small | Virtual, erect, small |
| $m_\infty$ (Normal adjustment) | $-\frac{f_o}{f_e}$ | $+\frac{f_o}{f_e}$ | $+\frac{f_o}{f_e}$ |
| $m_D$ (Distinct vision $D$) | $-\frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)$ | $+\frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)$ | $+\frac{f_o}{f_e}\left(1 - \frac{f_e}{D}\right)$ |
| $L_\infty$ (Normal adjustment) | $f_o + f_e$ | $f_o + 4f + f_e$ | $f_o - f_e$ |
| $L_D$ (Distinct vision $D$) | $f_o + \frac{f_e D}{f_e + D}$ | $f_o + 4f + \frac{f_e D}{f_e + D}$ | $f_o - u_e$ |

---

## Design Rules and Practical Properties of Telescopes

Understanding how a telescope behaves in practice is just as important as knowing its formulas.

### Image Inversion and Astronomical Observation

In an astronomical telescope, the magnifying power is negative, which means the image is **truly inverted** (left is turned right and top is turned bottom simultaneously). Because most astronomical objects (like stars and planets) are symmetrical, this inversion does not affect observations.

### Interchanging Objective and Eyepiece

What happens if you look through the wrong end of a telescope or swap the objective and eyepiece?
- **Not a microscope:** If the objective and eyepiece of a telescope are interchanged, it will **not** behave as a microscope; instead, the distant object appears very small.
- **Magnification change:** In normal adjustment, interchanging the field lens (objective) and eye lens changes the magnification from $\frac{f_o}{f_e}$ to $\frac{f_e}{f_o}$, i.e., from $m$ to $\frac{1}{m}$. The ratio of the new magnification to the initial magnification is therefore $\frac{1/m}{m} = \frac{1}{m^2}$ (it becomes $\frac{1}{m^2}$ times its initial value).

### Aperture, Brightness, and Spherical Aberration

To achieve large magnification in normal adjustment ($\left|m_\infty\right| = \frac{f_o}{f_e}$), $f_o$ must be made as large as practically possible and $f_e$ as small as possible.

In addition, the **aperture** (diameter $D$) of the objective (field lens) is made as large as practically possible for two reasons:
1. **Brightness:** A larger objective gathers more light from distant, faint objects, improving the brightness (intensity) of the image, since intensity $I \propto (\text{aperture})^2$.
2. **Trade-off (Aberrations):** Increasing the aperture also increases optical **aberrations**, particularly **spherical aberration**.

Also note that for a telescope, with an increase in the length of the tube, the magnification decreases.

### Resolving Power of a Telescope

A telescope's **resolving power** ($\text{R.P.}$) measures its ability to distinguish two closely spaced distant objects as separate. It is proportional to the objective's aperture $D$ and inversely proportional to the wavelength $\lambda$ of light:

$$
\text{R.P.} \propto \frac{D}{\lambda}
$$

The minimum physical separation $d$ between two objects at a distance $r$ from the telescope so that they are just resolved is:

$$
d = \frac{r}{\text{R.P.}}
$$

### Telescope Beam Diameter Relation

When both the object and the final image are at infinity (normal adjustment), parallel rays of diameter $D$ entering the objective converge at the common focus and then emerge from the eyepiece as a narrower parallel beam of diameter $d$. By similar triangles formed at the common focal plane:

$$
m = \frac{f_o}{f_e} = \frac{D}{d}
$$

### Lens Selection from Four Convex Lenses

Suppose you are given four convex lenses with focal lengths $f_1 > f_2 > f_3 > f_4$. Which two should you pick to build a good **telescope** versus a good **compound microscope**?

- **For a Telescope:** We want $\frac{f_o}{f_e}$ to be as large as possible, so we pick the **largest** focal length for the objective and the **smallest** for the eyepiece:
  - Objective: $f_1$
  - Eyepiece: $f_4$

- **For a Microscope:** For maximum magnification in a compound microscope, both $f_o$ and $f_e$ must be small, with $f_e > f_o$:
  - Objective: $f_4$
  - Eyepiece: $f_3$

### Objective Obstruction (The Parrot on the Lens)

Suppose a parrot sits on the objective lens of a large telescope while you look at (or photograph) a distant astronomical object like the Moon. Will you see the parrot in the image?

**No.** Every part of a lens forms a complete image of a distant object. Blocking a portion of the objective (with a parrot, or even black paper) does not cut off part of the Moon's image and does not make the parrot appear in focus. Instead, the parrot acts as an obstruction to incoming light, reducing the effective aperture of the objective so **the parrot will not be seen, and the intensity (brightness) of the image will be slightly reduced**.

---

## Progressive Worked Examples

### Example 1: Finding Focal Lengths from Magnifying Power and Tube Length

The magnifying power of an astronomical telescope in normal adjustment is $8$, and the distance between the two lenses is $54\text{ cm}$. Find the focal length of the eye lens and the objective lens.

**Idea / Strategy:**
In normal adjustment (final image at infinity), we have two equations in two unknowns ($f_o$ and $f_e$): $\left|m_\infty\right| = \frac{f_o}{f_e}$ and $L_\infty = f_o + f_e$. Solve them simultaneously.

**Step 1:** Use the magnifying power relation:

$$
\left|m_\infty\right| = \frac{f_o}{f_e} = 8 \implies f_o = 8f_e
$$

**Step 2:** Substitute $f_o = 8f_e$ into the tube length equation:

$$
L_\infty = f_o + f_e = 54\text{ cm}
$$

$$
8f_e + f_e = 54 \implies 9f_e = 54 \implies f_e = 6\text{ cm}
$$

**Step 3:** Find $f_o$:

$$
f_o = 8 \times 6 = 48\text{ cm}
$$

Therefore, the focal length of the eye lens is $6\text{ cm}$ and that of the objective lens is $48\text{ cm}$.

---

### Example 2: Angular Subtense of the Image

An object subtends an angle of $2^\circ$ at the eye when seen directly. If it is viewed through an astronomical telescope having an objective of focal length $f_o = 60\text{ cm}$ and an eyepiece of focal length $f_e = 5\text{ cm}$ (in normal adjustment), what angle does the image subtend at the eyepiece?

**Idea / Strategy:**
Angular magnification in normal adjustment relates the image angle $\beta$ to the object angle $\alpha$ via $\frac{\beta}{\alpha} = \frac{f_o}{f_e}$.

**Step 1:** Write the angular ratio:

$$
\frac{\beta}{\alpha} = \frac{f_o}{f_e}
$$

**Step 2:** Substitute $\alpha = 2^\circ$, $f_o = 60\text{ cm}$, and $f_e = 5\text{ cm}$:

$$
\frac{\beta}{2^\circ} = \frac{60}{5} = 12
$$

**Step 3:** Solve for $\beta$:

$$
\beta = 12 \times 2^\circ = 24^\circ
$$

The image subtends an angle of $24^\circ$ at the eyepiece.

---

### Example 3: Telescope Length for Distinct Vision

The focal lengths of the lenses of an astronomical telescope are $50\text{ cm}$ and $5\text{ cm}$. Find the length of the telescope when the final image is formed at the least distance of distinct vision ($D = 25\text{ cm}$).

**Idea / Strategy:**
For an astronomical telescope, $f_o > f_e$, so $f_o = 50\text{ cm}$ and $f_e = 5\text{ cm}$. Use $L_D = f_o + \frac{f_e D}{f_e + D}$.

**Step 1:** Identify the parameters:
- $f_o = 50\text{ cm}$
- $f_e = 5\text{ cm}$
- $D = 25\text{ cm}$

**Step 2:** Compute the eyepiece object distance $u_e$:

$$
u_e = \frac{f_e D}{f_e + D} = \frac{5 \times 25}{5 + 25} = \frac{125}{30} = \frac{25}{6}\text{ cm} \approx 4.17\text{ cm}
$$

**Step 3:** Add $f_o$ to get the total length:

$$
L_D = f_o + u_e = 50 + 4.17 = 54.17\text{ cm}
$$

---

### Example 4: Effect of a Parrot Sitting on the Telescope Objective

A parrot perches right on the objective lens of a large astronomical telescope while an observer views (or photographs) the Moon through it. Describe what is seen in the image and explain why.

**Idea / Strategy:**
Recall that every unblocked portion of a lens refracts rays from all points of a distant object to form a complete image, while the overall brightness depends on the effective light-gathering area (aperture).

**Step 1:** Check whether the parrot forms an image:
The parrot sits directly on the objective lens, so its light is not focused onto the focal plane of the Moon's image. Thus, **the parrot will not be seen**.

**Step 2:** Check what happens to the Moon's image:
The remaining unblocked portion of the objective still forms a **complete image of the Moon**. However, because the parrot blocks some incoming light and reduces the effective aperture of the objective, **the intensity (brightness) of the image will be slightly reduced**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Astronomical telescope magnification (at $D$) | $m_D = -\frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)$ | Dimensionless; negative sign means inverted image |
| Astronomical telescope magnification (at $\infty$) | $m_\infty = -\frac{f_o}{f_e}$ | Dimensionless; $f_o > f_e$ |
| Astronomical telescope length (at $D$) | $L_D = f_o + \frac{f_e D}{f_e + D}$ | Distance between objective and eyepiece ($\text{cm}$ or $\text{m}$) |
| Astronomical telescope length (at $\infty$) | $L_\infty = f_o + f_e$ | Distance between objective and eyepiece ($\text{cm}$ or $\text{m}$) |
| Terrestrial telescope magnification (at $D$, $\infty$) | $m_D = \frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)$, $m_\infty = \frac{f_o}{f_e}$ | Positive sign means erect final image |
| Terrestrial telescope length (at $D$, $\infty$) | $L_D = f_o + 4f + \frac{f_e D}{f_e + D}$, $L_\infty = f_o + 4f + f_e$ | $f$ is focal length of the erecting lens ($\text{cm}$ or $\text{m}$) |
| Galilean telescope magnification (at $D$, $\infty$) | $m_D = \frac{f_o}{f_e}\left(1 - \frac{f_e}{D}\right)$, $m_\infty = \frac{f_o}{f_e}$ | Positive sign; diverging eyepiece ($f_e$) |
| Galilean telescope length (at $D$, $\infty$) | $L_D = f_o - u_e$, $L_\infty = f_o - f_e$ | Shorter tube than astronomical telescope |
| Beam diameter relation (at $\infty$) | $m = \frac{f_o}{f_e} = \frac{D}{d}$ | $D$: objective beam diameter, $d$: eyepiece beam diameter |
| Resolving power of telescope | $\text{R.P.} \propto \frac{D}{\lambda}$ | $D$: objective aperture, $\lambda$: wavelength of light |
| Interchange of objective and eyepiece | $m \to \frac{1}{m}$, ratio $= \frac{1}{m^2}$ | New magnification is $\frac{1}{m^2}$ times initial |

---

## Common Mistakes and JEE Traps

1. **Using a plus sign in $m_D$ for a Galilean telescope:**
   - **Wrong:** Writing $m_D = \frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)$ and $L_\infty = f_o + f_e$ for all two-lens telescopes.
   - **Right:** A Galilean telescope has a **diverging** eyepiece, so its distinct-vision magnification has a minus sign: $m_D = \frac{f_o}{f_e}\left(1 - \frac{f_e}{D}\right)$, and its normal-adjustment length is $L_\infty = f_o - f_e$.

2. **Thinking interchanging objective and eyepiece turns a telescope into a microscope:**
   - **Wrong:** Assuming that swapping the large-$f_o$ objective and small-$f_e$ eyepiece creates a compound microscope.
   - **Right:** A compound microscope requires **both** $f_o$ and $f_e$ to be small. Swapping a telescope's lenses gives magnification $\frac{f_e}{f_o} = \frac{1}{m}$ (the object appears very small, and magnification drops by a factor of $\frac{1}{m^2}$).

3. **Thinking an obstruction on the objective cuts off half the image:**
   - **Wrong:** Saying that if a bird or black paper covers part of the objective, that part of the Moon's image disappears or shows the bird's silhouette.
   - **Right:** Every part of a lens forms a complete image. Blocking part of the objective only reduces the **intensity (brightness)** of the image.

4. **Confusing telescope and microscope lens selection:**
   - **Wrong:** Picking the two smallest focal lengths for a telescope or the largest focal length for a microscope.
   - **Right:** From $f_1 > f_2 > f_3 > f_4$, a telescope needs $f_1(o), f_4(e)$ (maximum ratio), while a microscope needs $f_4(o), f_3(e)$ (both small, with $f_e > f_o$).

---

## Quick Check (Try It Yourself)

1. A terrestrial telescope uses an objective of focal length $60\text{ cm}$, an erecting lens of focal length $5\text{ cm}$, and an eyepiece of focal length $4\text{ cm}$. What is its tube length in normal adjustment?

<details>
<summary>Show Answer & Explanation</summary>

For a terrestrial telescope in normal adjustment, the tube length is:

$$L_\infty = f_o + 4f + f_e$$

Substituting $f_o = 60\text{ cm}$, $f = 5\text{ cm}$, and $f_e = 4\text{ cm}$:

$$L_\infty = 60 + 4(5) + 4 = 60 + 20 + 4 = 84\text{ cm}$$

</details>

2. An astronomical telescope has a magnifying power of $10$ in normal adjustment. If the objective and eyepiece are interchanged, by what factor does the magnification change?

<details>
<summary>Show Answer & Explanation</summary>

Initially, the magnitude of magnification is $m = \frac{f_o}{f_e} = 10$. When the objective and eyepiece are interchanged, the new magnification becomes:

$$
m' = \frac{f_e}{f_o} = \frac{1}{m} = \frac{1}{10}
$$

The ratio of the new magnification to the initial magnification is:

$$
\frac{m'}{m} = \frac{1}{m^2} = \frac{1}{10^2} = \frac{1}{100}
$$

So the magnification becomes $\frac{1}{100}$ times its initial value.

</details>

3. You are given four convex lenses of focal lengths $100\text{ cm}$, $20\text{ cm}$, $5\text{ cm}$, and $2\text{ cm}$. Which lenses should you choose as the objective and eyepiece to construct the best telescope?

<details>
<summary>Show Answer & Explanation</summary>

To maximize the magnifying power $\left|m_\infty\right| = \frac{f_o}{f_e}$ of a telescope, we choose the lens with the **largest** focal length as the objective and the lens with the **smallest** focal length as the eyepiece.

- **Objective:** $100\text{ cm}$ ($f_1$)
- **Eyepiece:** $2\text{ cm}$ ($f_4$)

</details>

