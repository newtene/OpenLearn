## Introduction

Why can't even the most expensive telescope turn a distant star into a sharp mathematical point, or let your eyes read a car's license plate from a kilometer away? Even if a lens is ground with zero manufacturing defects, the wave nature of light sets a fundamental limit on how fine a detail any optical instrument can distinguish.

Imagine throwing a pebble into a pond and letting the ripples pass through a narrow circular ring floating on the water. Instead of continuing in a neat, narrow beam, the ripples spread out in concentric circles beyond the ring. Light waves behave the exact same way when they pass through a circular opening such as a pinhole, a camera aperture, a telescope lens, or the pupil of your eye.

Before diving into circular apertures, it helps to recall two ideas from wave optics:
- **Diffraction of light:** Light bends around the edges of an obstacle or aperture whose size is comparable to the wavelength $\lambda$, forming alternating bright and dark regions due to the superposition of secondary wavelets.
- **Single-slit diffraction:** A long, narrow slit of width $a$ produces a broad central bright band flanked by rapidly dimming dark and bright bands, where the first dark fringe appears at $\sin\theta_1 = \frac{\lambda}{a}$.

In this lesson, you will see how changing the opening from a long slit to a circle transforms the pattern into concentric rings, why every lens turns a point source into a tiny bright disc, and how the **Rayleigh criterion** tells us when two close-together objects can still be told apart.

## Diffraction by a Circular Aperture

### Diffraction Pattern of a Circular Aperture

When plane-wave monochromatic light passes through a circular aperture of diameter $D$, geometric optics would predict a crisp circular spot of light on a distant screen. In reality, because light diffracts at the circular boundary, the pattern on the screen consists of a **central bright spot** known as the **Airy disk** surrounded by a series of **alternating dark and bright rings** whose intensity fades rapidly as you move outward.

![Optical system with a circular aperture and observation screen showing angular radius](assets/circular-aperture-variables.webp)
*Figure: Diffraction geometry for a circular aperture showing the aperture diameter and the angular radius to the observation screen.*

In principle, we could calculate the exact intensity at any point $P$ on the screen by dividing the circular area of the aperture into tiny elements and adding up the wave amplitudes from every element. In practice, that integration cannot be written in terms of elementary functions, so we describe the pattern geometrically and use the key angular result.

### Angular Radius of the First Dark Ring

Just as a narrower single slit spreads light over a wider angle, a smaller circular aperture spreads the central bright Airy disk over a larger angle. Because a circular opening has symmetry in all directions around its centre, the positions of the rings are measured by the **angular radius** $\theta$ the angle between the centre of the pattern and a given ring.

For a circular aperture of diameter $D$ illuminated by light of wavelength $\lambda$, the angular radius $\theta_1$ of the **first dark ring** (the boundary of the central Airy disk) is:

$$
\sin\theta_1 = \frac{1.22\lambda}{D}
$$

Notice the factor $1.22$ instead of $1$ (which appeared for a rectangular slit of width $a$). That extra $1.22$ comes from the circular geometry of the aperture when summing wavelets across a disk rather than a straight strip. When $\theta_1$ is very small (which is almost always true for visible light and macroscopic apertures), $\sin\theta_1 \approx \theta_1$ in radians:

$$
\theta_1 \approx \frac{1.22\lambda}{D}
$$

### Radius of the Image Disc Formed by a Lens

A converging lens has a circular rim, so it acts like a circular aperture of diameter $D$. As a result, a converging lens can **never** form an exact point image of a distant point source or, in fact, of any point source. Under the best possible conditions, it forms a central bright disc surrounded by faint dark and bright rings.

Since most of the light is concentrated inside the central bright Airy disk, we can treat the image of a point source as a bright disc whose edge lies at the first dark ring. If the image plane is at a distance $d$ from the lens, the linear radius $R$ of this image disc is related to the angular radius $\theta_1$ by $R = d\tan\theta_1 \approx d\sin\theta_1$ for small angles:

$$
R = \frac{1.22\lambda d}{D}
$$

This simple formula reveals a crucial trade-off:
- Increasing the wavelength $\lambda$ or the lens-to-screen distance $d$ makes the image disc **larger**.
- Increasing the aperture diameter $D$ makes the image disc **smaller** and sharper.

## Limit of Resolution and Resolving Power

### Limit of Resolution of a Converging Lens

Because a lens turns every point source into a bright disc of finite radius rather than a true point, it faces a fundamental limit when trying to separate two nearby point sources, $S_1$ and $S_2$, placed in front of it.

![Diffraction from a circular aperture focused by a converging lens onto an image plane](assets/circular-aperture-lens.webp)
*Figure: A converging lens focusing the circular-aperture diffraction pattern onto an image plane.*

- If $S_1$ and $S_2$ are very close together, the separation between the centres of their two image discs is small compared to the radii of the discs. The two discs overlap heavily and merge into what looks like a single bright spot. The two sources are **not resolved**.
- As $S_1$ and $S_2$ are moved farther apart, the centres of their image discs separate. Once the separation is large enough, an observer can distinguish two distinct discs in the pattern. At this threshold, the two points are **just resolved**.

When expressing the angular radius $\theta$ of the diffraction disc in terms of the radius $b$ of a converging lens, the chapter gives:

$$
\sin\theta = \frac{1.22\lambda}{b}
$$

From this relation, increasing the radius $b$ of the lens decreases $\theta$, shrinking the diffraction disc and improving resolution. This is the exact reason why the **objective lenses of powerful microscopes and telescopes are kept large in size**: a larger objective lens produces smaller diffraction discs, allowing finer details and closer stars or cellular structures to be distinguished.

### Resolution of the Human Eye

Your own eye is a converging lens system that focuses light from objects in front of you onto the retina. Because the pupil acts as a circular aperture of finite size, two points that are very close together form overlapping diffraction discs on the retina. As a result, the human eye cannot perceive two extremely close points as separate they blur into one.

### Rayleigh Criterion for Point Sources

Whether two overlapping disc images look "separate" can vary from one observer to another. To remove this subjectivity, **Rayleigh** proposed a clear quantitative rule known as the **Rayleigh criterion**.

![Overlapping diffraction intensity profiles illustrating resolution criteria](assets/rayleigh-criterion.webp)
*Figure: Intensity profiles of two overlapping diffraction patterns illustrating the Rayleigh criterion, where the peak of one coincides with the first minimum of the other.*

According to the Rayleigh criterion, two point-source images are **just resolved** when the **centre of one bright disc falls on the periphery (first dark ring) of the second bright disc**. Equivalently, the distance between the centres of the two bright discs equals the radius $R$ of each disc, and their angular separation equals $\theta_1$.

```mermaid
flowchart TD
    A["Two point sources imaged by a circular aperture / lens"] --> B{"Compare centre-to-centre separation s with disc radius R"}
    B -->|"s < R"| C["Unresolved: discs largely overlap into a single peak"]
    B -->|"s = R"| D["Just resolved (Rayleigh criterion): centre of one disc lies on periphery of the other; intensity minimum between centres"]
    B -->|"s > R"| E["Well resolved: two clearly separated bright discs with a deep minimum between them"]
```

When the Rayleigh criterion is met (just resolved), adding the intensities of the two diffraction patterns produces a **distinct intensity minimum between the centres** of the two images, making the two peaks distinguishable:

| Resolution State | Separation vs. Disc Radius | Visual & Intensity Pattern |
| :--- | :--- | :--- |
| **Unresolved** | Separation $< R$ | Discs overlap strongly; appears as a single elongated peak with no dip between centres |
| **Just resolved** | Separation $= R$ | Centre of each disc falls on the first dark ring (periphery) of the other; a clear intensity minimum appears between the two centres |
| **Well resolved** | Separation $> R$ | Two bright discs are clearly separated with a deep minimum between them |

## Worked Examples

### Example 1: Angular Radius of the First Dark Ring

Monochromatic light of wavelength $\lambda = 500\text{ nm}$ passes through a circular pinhole of diameter $D = 1.22\text{ mm}$. Find the angular radius $\theta_1$ of the central bright Airy disk in radians.

**Idea / Strategy:** Use the circular-aperture first-minimum condition $\sin\theta_1 = \frac{1.22\lambda}{D}$ and convert all lengths to meters before applying the small-angle approximation.

First, express the given quantities in SI units:

$$
\lambda = 500\text{ nm} = 5.0 \times 10^{-7}\text{ m}
$$

$$
D = 1.22\text{ mm} = 1.22 \times 10^{-3}\text{ m}
$$

Substitute these values into the formula for the first dark ring:

$$
\sin\theta_1 = \frac{1.22\lambda}{D} = \frac{1.22 \times 5.0 \times 10^{-7}}{1.22 \times 10^{-3}} = 5.0 \times 10^{-4}
$$

Since $\sin\theta_1$ is very small, $\theta_1 \approx \sin\theta_1$:

$$
\theta_1 \approx 5.0 \times 10^{-4}\text{ rad}
$$

### Example 2: Radius of the Image Disc on a Screen

A converging lens of diameter $D = 2.0\text{ cm}$ forms an image of a distant point source on a screen placed at a distance $d = 0.50\text{ m}$ from the lens. If the light has wavelength $\lambda = 600\text{ nm}$, calculate the radius $R$ of the central bright image disc.

**Idea / Strategy:** Apply the image-disc radius formula $R = \frac{1.22\lambda d}{D}$ directly after converting all lengths to meters.

Convert the given values to SI units:

$$
\lambda = 600\text{ nm} = 6.0 \times 10^{-7}\text{ m}, \quad d = 0.50\text{ m}, \quad D = 2.0\text{ cm} = 2.0 \times 10^{-2}\text{ m}
$$

Substitute into the formula for $R$:

$$
R = \frac{1.22\lambda d}{D} = \frac{1.22 \times (6.0 \times 10^{-7}) \times 0.50}{2.0 \times 10^{-2}}
$$

Simplify the numerator and divide:

$$
R = \frac{1.22 \times 3.0 \times 10^{-7}}{2.0 \times 10^{-2}} = 1.22 \times 1.5 \times 10^{-5}\text{ m} = 1.83 \times 10^{-5}\text{ m} = 18.3\ \mu\text{m}
$$

### Example 3: Minimum Separation Using the Rayleigh Criterion

Two point sources are located at a distance $L = 10\text{ km}$ from a telescope whose objective lens has radius $b = 0.122\text{ m}$. Using light of wavelength $\lambda = 500\text{ nm}$ and the lens resolution formula $\sin\theta = \frac{1.22\lambda}{b}$, find the minimum linear separation $x$ between the two sources so that they are just resolved.

**Idea / Strategy:** By the Rayleigh criterion, the sources are just resolved when their angular separation equals the angular radius $\theta$ of the diffraction disc; relate $x$ and $L$ using $\theta \approx \frac{x}{L}$.

First, calculate the angular limit of resolution $\sin\theta$:

$$
\sin\theta = \frac{1.22\lambda}{b} = \frac{1.22 \times 5.0 \times 10^{-7}\text{ m}}{0.122\text{ m}} = 5.0 \times 10^{-6}
$$

For small angles, $\theta \approx \sin\theta \approx \frac{x}{L}$, where $L = 10\text{ km} = 10^4\text{ m}$:

$$
x = L \sin\theta = 10^4\text{ m} \times 5.0 \times 10^{-6} = 5.0 \times 10^{-2}\text{ m} = 5.0\text{ cm}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Angular radius of first dark ring (circular aperture) | $\sin\theta_1 = \frac{1.22\lambda}{D}$ | $\theta_1$: angular radius of first minimum (rad for small angles); $\lambda$: wavelength ($\text{m}$); $D$: aperture diameter ($\text{m}$) |
| Radius of central bright image disc | $R = \frac{1.22\lambda d}{D}$ | $R$: linear radius of image disc ($\text{m}$); $d$: distance between lens and image plane ($\text{m}$); $D$: aperture/lens diameter ($\text{m}$) |
| Angular radius of diffraction disc for a converging lens | $\sin\theta = \frac{1.22\lambda}{b}$ | $\theta$: angular radius of diffraction disc; $b$: lens radius ($\text{m}$); larger $b$ gives smaller $\theta$ (better resolution) |

## Common Mistakes and JEE Traps

- **Using $\frac{\lambda}{D}$ instead of $\frac{1.22\lambda}{D}$:** Wrong: $\sin\theta_1 = \frac{\lambda}{D}$ (that is for a long rectangular single slit of width $a$). Right: $\sin\theta_1 = \frac{1.22\lambda}{D}$ for a circular aperture of diameter $D$.
- **Confusing aperture diameter $D$ with lens radius $b$:** Wrong: plugging the lens radius into $\frac{1.22\lambda}{D}$ or plugging the diameter into $\frac{1.22\lambda}{b}$ without checking how the problem defines the symbol. Right: always check whether the given dimension is diameter or radius and match it to the formula being used.
- **Thinking a larger lens worsens resolution:** Wrong: assuming a bigger lens spreads light more. Right: increasing the lens size ($D$ or $b$) *decreases* the angular radius $\theta$ of the diffraction disc, which shrinks the Airy disk and *improves* resolution.

## Quick Check (Try It Yourself)

1. Why are the objective lenses of powerful astronomical telescopes and microscopes made as large as possible?

<details>
<summary>Show Answer & Explanation</summary>

From $\sin\theta = \frac{1.22\lambda}{b}$, increasing the radius $b$ of the objective lens decreases the angular radius $\theta$ of the diffraction disc formed by a point source. Smaller diffraction discs overlap less, so two nearby point sources can be distinguished more easily meaning the resolving power of the instrument improves.

</details>

2. Light of wavelength $\lambda = 600\text{ nm}$ passes through a circular aperture of diameter $D = 1.22\text{ mm}$ and forms a diffraction pattern on a screen $d = 1.0\text{ m}$ away. What is the radius $R$ of the central bright disc?

<details>
<summary>Show Answer & Explanation</summary>

Using $R = \frac{1.22\lambda d}{D}$ with $\lambda = 6.0 \times 10^{-7}\text{ m}$, $d = 1.0\text{ m}$, and $D = 1.22 \times 10^{-3}\text{ m}$:

$$
R = \frac{1.22 \times (6.0 \times 10^{-7}) \times 1.0}{1.22 \times 10^{-3}} = 6.0 \times 10^{-4}\text{ m} = 0.60\text{ mm}
$$

</details>

3. State the Rayleigh criterion for two point-source images to be "just resolved" and describe what happens to the resultant intensity between their centres.

<details>
<summary>Show Answer & Explanation</summary>

Two point-source images are **just resolved** according to the Rayleigh criterion when the centre of one bright diffraction disc falls on the periphery (first dark ring) of the second bright disc, meaning the separation between their centres equals the radius of each bright disc. At this separation, the resultant intensity shows a clear minimum between the centres of the two images.

</details>

