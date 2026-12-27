---
deckId: "jee-physics-ray-optics-telescopes-and-design-deck-01"
lessonId: "jee-physics-ray-optics-telescopes-and-design"
title: "Telescopes and Optical Instrument Design - Deck 1"
subject: "Physics"
chapter: "Ray Optics"
description: "Comprehensive flashcards covering astronomical telescopes, terrestrial telescopes, Galilean telescopes, tube lengths, angular magnification, aberrations, resolving power, and design principles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [telescopes, optical-instruments, ray-optics]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** What is the primary purpose of a telescope in geometrical optics, and how do its objective and eyepiece function together?
**Hint:** It is an optical instrument designed to view distant objects by increasing the visual angle they subtend at the eye.
**Solution:**
**Answer:**
1. A telescope increases the visual angle subtended by distant objects at the eye, making them appear closer and larger.
2. The front lens (objective) gathers faint light from a distant scene and brings it to a focus to form a real intermediate image.
3. The rear lens (eyepiece) acts as a simple magnifying glass allowing the eye to inspect that intermediate image up close.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [astronomical-telescope, focal-length, aperture]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** What are the fundamental design inequalities relating the focal lengths ($f_o, f_e$) and apertures ($d_o, d_e$) of an astronomical telescope's objective and eyepiece?
**Hint:** The objective must gather light from distant objects and achieve high angular magnification.
**Solution:**
**Answer:**
1. The objective has a large focal length and large aperture: $f_o > f_e$.
2. The objective also has a larger diameter than the eyepiece: $d_o > d_e$.
3. These conditions ensure high light-gathering power, high image brightness, and high magnifying power.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [astronomical-telescope, magnification, normal-adjustment]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** Derive the angular magnifying power $m_\infty$ and tube length $L_\infty$ of an astronomical telescope in normal adjustment (final image at infinity).
**Hint:** Express object angle $\alpha$ and image angle $\beta$ in terms of the intermediate image height $A'B'$ and focal lengths $f_o, f_e$.
**Solution:**
**Answer:**
1. Object angle $\alpha \approx \tan\alpha = \frac{A'B'}{f_o}$ and image angle $\beta \approx \tan\beta = \frac{A'B'}{f_e}$.
2. Angular magnification $m_\infty = \frac{\beta}{\alpha} = -\frac{f_o}{f_e}$ (negative sign indicates an inverted final image).
3. In normal adjustment, the intermediate image is at the focal point of both lenses, giving tube length $L_\infty = f_o + f_e$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [astronomical-telescope, distinct-vision, magnification]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** Write the formulas for the magnifying power $m_D$ and tube length $L_D$ of an astronomical telescope when the final image is formed at the least distance of distinct vision $D$.
**Hint:** Use the eyepiece object distance $u_e = \frac{f_e D}{f_e + D}$ derived from the lens formula.
**Solution:**
**Answer:**
1. Magnifying power: $m_D = -\frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)$.
2. Eyepiece object distance: $u_e = \frac{f_e D}{f_e + D}$.
3. Tube length: $L_D = f_o + u_e = f_o + \frac{f_e D}{f_e + D}$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, astronomical-telescope, focal-length]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** An astronomical telescope has a normal adjustment magnifying power of $8$ and a lens separation of $54\text{ cm}$. Find the focal lengths of its objective and eyepiece.
**Hint:** Use $\frac{f_o}{f_e} = 8$ and $f_o + f_e = 54\text{ cm}$.
**Solution:**
**Answer:**
1. From $\frac{f_o}{f_e} = 8$, we get $f_o = 8f_e$.
2. Substituting into $f_o + f_e = 54\text{ cm}$ gives $9f_e = 54 \implies f_e = 6\text{ cm}$.
3. Therefore, $f_o = 8 \times 6 = 48\text{ cm}$ and $f_e = 6\text{ cm}$.

## Card 6
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [terrestrial-telescope, erecting-lens, image-erection]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** What is the specific purpose of a terrestrial telescope compared to an astronomical telescope, and how is it achieved structurally?
**Hint:** Terrestrial viewing requires an erect final image rather than an inverted one.
**Solution:**
**Answer:**
1. Terrestrial telescopes are designed to view terrestrial objects (ships, landscapes) with an **erect** final image instead of an inverted one.
2. This is achieved by inserting a third converging lens called an **erecting lens** of focal length $f$ between the objective and the eyepiece.
3. The erecting lens inverts the real inverted intermediate image to make it erect without changing the magnitude of magnification.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [terrestrial-telescope, magnification, tube-length]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** State the formulas for normal adjustment magnifying power $m_\infty$ and tube length $L_\infty$ of a terrestrial telescope with an erecting lens of focal length $f$.
**Hint:** The erecting lens adds $4f$ to the optical separation between objective and eyepiece.
**Solution:**
**Answer:**
1. Magnifying power (normal adjustment): $m_\infty = +\frac{f_o}{f_e}$ (positive sign indicates an erect final image).
2. Tube length (normal adjustment): $L_\infty = f_o + 4f + f_e$.
3. Magnification magnitude is unchanged by the erecting lens, but tube length increases by $4f$.

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [galilean-telescope, diverging-eyepiece, erect-image]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** What are the optical components of a Galilean telescope, and how does it produce an erect final image with a shorter tube length?
**Hint:** It uses a converging objective and a diverging eyepiece placed inside the objective's focal length.
**Solution:**
**Answer:**
1. The objective is a converging (convex) lens of focal length $f_o$, and the eyepiece is a **diverging (concave)** lens of focal length $-f_e$.
2. The diverging eyepiece intercepts convergent rays before they meet, forming a virtual object that yields an erect final image.
3. Because the eyepiece sits inside $f_o$, the normal adjustment tube length is $L_\infty = f_o - f_e$ (shorter than astronomical telescopes).

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [galilean-telescope, magnification, tube-length]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** State the formulas for magnifying power $m_\infty$ (normal adjustment) and distinct vision $m_D$, along with tube length $L_\infty$ for a Galilean telescope.
**Hint:** The magnification formulas have a positive sign due to the erect image, and the length is a difference.
**Solution:**
**Answer:**
1. Normal adjustment magnification: $m_\infty = +\frac{f_o}{f_e}$.
2. Distinct vision magnification: $m_D = \frac{f_o}{f_e}\left(1 - \frac{f_e}{D}\right)$.
3. Normal adjustment tube length: $L_\infty = f_o - f_e$.

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, astronomical, terrestrial, galilean]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** Compare the final image orientation and normal adjustment tube lengths of astronomical, terrestrial, and Galilean telescopes.
**Hint:** Think about image inversion and whether lenses are added or subtracted.
**Solution:**
**Answer:**
1. Astronomical: Virtual, inverted image; tube length $L_\infty = f_o + f_e$.
2. Terrestrial: Virtual, erect image (via erecting lens); tube length $L_\infty = f_o + 4f + f_e$.
3. Galilean: Virtual, erect image (via diverging eyepiece); tube length $L_\infty = f_o - f_e$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lens-interchange, magnification, telescope-properties]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** What happens to the magnifying power of a telescope in normal adjustment if its objective and eyepiece lenses are interchanged?
**Hint:** Initial magnification is $m = \frac{f_o}{f_e}$; check the new ratio and factor of change.
**Solution:**
**Answer:**
1. The initial magnification is $m = \frac{f_o}{f_e}$.
2. When interchanged, the new magnification becomes $m' = \frac{f_e}{f_o} = \frac{1}{m}$.
3. The ratio of new magnification to initial magnification is $\frac{1/m}{m} = \frac{1}{m^2}$ (it becomes $\frac{1}{m^2}$ times its initial value).

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [aperture, brightness, optical-aberration]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** Why is the objective aperture (diameter $D$) of a professional astronomical telescope made as large as practically possible?
**Hint:** Consider light gathering power, image brightness, and diffraction resolving power.
**Solution:**
**Answer:**
1. A larger objective aperture gathers more light from faint distant celestial objects, increasing image brightness (intensity $I \propto D^2$).
2. A larger aperture improves the telescope's angular resolving power ($\text{R.P.} \propto D$).
3. The primary trade-off is increased optical aberrations, particularly spherical aberration.

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [resolving-power, aperture, wavelength]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** State the proportionality relation for the resolving power ($\text{R.P.}$) of a telescope in terms of its objective aperture $D$ and the wavelength $\lambda$ of light.
**Hint:** Resolving power increases with aperture diameter and decreases with wavelength.
**Solution:**
**Answer:**
1. Proportionality relation: $\text{R.P.} \propto \frac{D}{\lambda}$.
2. Minimum resolvable spatial separation $d$ at distance $r$: $d = \frac{r}{\text{R.P.}}$.
3. Shorter wavelengths and larger apertures resolve finer details.

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [beam-diameter, magnification, similarities]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
- **Asset:** assets/astronomical-telescope-svg.webp
**Front:** What is the relation between the objective beam diameter $D$, eyepiece emergent beam diameter $d$, and magnifying power $m$ in normal adjustment?
**Hint:** Use similar triangles formed by parallel ray bundles at the common focal plane.
**Solution:**
**Answer:**
1. Relation: $m = \frac{f_o}{f_e} = \frac{D}{d}$.
2. $D$ is the diameter of the parallel light beam entering the objective.
3. $d$ is the diameter of the emergent parallel light beam exiting the eyepiece.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lens-selection, telescope, microscope]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** Given four convex lenses with focal lengths $f_1 > f_2 > f_3 > f_4$, which lenses should be selected to build the best telescope versus a compound microscope?
**Hint:** Telescope needs maximum focal length ratio; microscope needs both focal lengths small with $f_e > f_o$.
**Solution:**
**Answer:**
1. For a Telescope: Choose the largest focal length for the objective ($f_1$) and smallest for the eyepiece ($f_4$) to maximize $\frac{f_o}{f_e}$.
2. For a Microscope: Choose small focal lengths with $f_e > f_o$, selecting $f_4$ for the objective and $f_3$ for the eyepiece.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [jee-trap, parrot-on-lens, brightness]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** A parrot sits directly on the objective lens of an astronomical telescope while viewing the Moon. Will the observer see the parrot in the image? Explain.
**Hint:** Objects placed directly on the objective are not focused at the image plane.
**Solution:**
**Answer:**
1. No, the parrot will not be seen in the image because it is not in focus at the intermediate focal plane.
2. Every unblocked part of the objective forms a complete image of the distant Moon.
3. The parrot merely acts as an optical obstruction that reduces the effective light-gathering aperture, slightly decreasing the image brightness.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [jee-trap, lens-interchange, microscope]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
**Front:** True or False: Interchanging the objective and eyepiece of an astronomical telescope converts it into a compound microscope. Explain why.
**Hint:** Compare the required focal lengths of telescopes vs. microscopes.
**Solution:**
**Answer:**
1. False.
2. A compound microscope requires both objective and eyepiece to have small focal lengths with $f_e > f_o$, whereas a telescope has a large $f_o$ and small $f_e$.
3. Interchanging them simply yields a telescope with magnification $\frac{1}{m}$ rather than a microscope.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [ray-diagram, galilean-telescope, optics]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.md
- **Asset:** assets/galilean-telescope.webp
**Front:** Describe the ray path and virtual object formation in a Galilean telescope using its convex objective and concave eyepiece.
**Hint:** Converging rays from the objective are intercepted by the concave lens before meeting.
**Solution:**
**Answer:**
1. Converging rays from the objective lens tend to meet at the focal point $F_o$.
2. The diverging eyepiece lens is placed before $F_o$, intercepting these converging rays.
3. The rays act as a virtual object for the concave eyepiece, emerging as a parallel (or slightly diverging) beam to form a virtual, erect final image.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, astronomical-telescope, calculations]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.quiz.json
**Front:** An astronomical telescope has $f_o = 60\text{ cm}$ and $f_e = 5\text{ cm}$ in normal adjustment. If a distant object subtends $2^\circ$ at the eye, what angle does the final image subtend at the eyepiece?
**Hint:** Use the angular magnification formula $\frac{\beta}{\alpha} = \frac{f_o}{f_e}$.
**Solution:**
**Answer:**
1. Angular magnification ratio: $\frac{\beta}{\alpha} = \frac{f_o}{f_e} = \frac{60}{5} = 12$.
2. Given $\alpha = 2^\circ$, the image angle is $\beta = 12 \times 2^\circ = 24^\circ$.
3. The final image subtends an angle of $24^\circ$ at the eyepiece.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, lens-selection, telescope-design]
- **Source:** public/openlearn/content/jee/physics/ray-optics/telescopes-and-design.quiz.json
**Front:** Among four lenses with focal lengths $f_1 > f_2 > f_3 > f_4$, explain why $f_1$ and $f_4$ are chosen for a telescope while $f_4$ and $f_3$ are chosen for a compound microscope.
**Hint:** Telescope magnification depends on the ratio $\frac{f_o}{f_e}$, while microscope magnification depends on small individual focal lengths.
**Solution:**
**Answer:**
1. Telescope magnifying power is $m = \frac{f_o}{f_e}$, requiring maximum $f_o$ ($f_1$) and minimum $f_e$ ($f_4$).
2. Compound microscope magnification requires both objective and eyepiece to have small focal lengths, with the objective having the smallest ($f_4$) and eyepiece slightly larger ($f_3$).
3. Thus, telescope uses $f_1(o), f_4(e)$ and microscope uses $f_4(o), f_3(e)$.
