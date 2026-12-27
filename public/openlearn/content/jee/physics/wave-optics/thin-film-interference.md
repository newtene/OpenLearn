## Introduction

Have you ever wondered why a thin soap bubble or a puddle of oil on wet asphalt shimmers with rainbow colors, even though soap and oil are clear? Or why high-end camera lenses and eyeglasses have a faint purplish-green tint? Both effects come from **thin-film interference**.

In Young's double-slit experiment (YDSE), we created two coherent light sources from a single source by **division of wavefront** sending parts of the same wavefront through two separate slits. In thin-film interference, we do something different: we achieve coherence by **division of amplitude**. When a single light ray hits a thin transparent layer (like a soap film or a lens coating), part of its amplitude reflects off the top surface, and the rest refracts into the film, reflects off the bottom surface, and exits back out. Because both reflected waves come from the exact same incident wave, they are coherent and interfere with one another.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Optical path length ($\Delta x_{\text{opt}} = \mu \Delta x$) and how refractive index $\mu$ relates to wavelength in a medium ($\lambda_{\text{medium}} = \lambda / \mu$).
- Basic conditions for constructive interference ($\Delta x_{\text{opt}} = n\lambda$) and destructive interference ($\Delta x_{\text{opt}} = (n + 1/2)\lambda$).

---

## Phase Change on Reflection: The Hidden Half-Wavelength Shift

Before we calculate how far light travels inside a film, we must account for a crucial rule about what happens *at the boundary* when light reflects.

Think of a pulse traveling along a light rope tied to a heavy wall. When the pulse hits the rigid wall, it bounces back **inverted** (upside down). By contrast, if the rope is tied to a light ring that slides freely, the pulse bounces back **upright**. Light waves behave in the exact same way when they hit an optical boundary:

- **Reflection from a denser medium** (higher refractive index, $n_2 > n_1$): The reflected wave suffers a **sudden phase change of $\pi$ radians**, which is equivalent to an extra path difference of $\frac{\lambda}{2}$.
- **Reflection from a rarer medium** (lower refractive index, $n_2 < n_1$): The reflected wave suffers **no sudden phase change** ($0$ radians, or $0$ extra path difference).
- **Refraction (transmission)** across any boundary never introduces a sudden phase change.

```mermaid
flowchart TD
    A["Incident Light Wave in Medium 1 (n1)"] --> B{"Hits Medium 2 (n2)"}
    B -->|"n2 > n1 (Denser)"| C["Phase change = pi (Extra path = lambda/2)"]
    B -->|"n2 < n1 (Rarer)"| D["Phase change = 0 (No extra path)"]
    B -->|"Transmitted Wave"| E["Phase change = 0"]
```

---

## Interference in a Thin Film Surrounded by a Rarer Medium

Imagine a plane wave (parallel rays) of monochromatic light with free-space wavelength $\lambda$ striking a thin film of uniform thickness $d$ and refractive index $\mu$ at **normal incidence**. Suppose the film is surrounded by air ($\mu_{\text{air}} \approx 1 < \mu$) on both sides like a suspended soap or water film.

![Diagram showing light reflecting from the upper and lower boundaries of a thin film](assets/thin-film-interference.webp)
*Figure: Wave reflections at the upper and lower boundaries of a thin film producing interference in reflected light.*

### Step-by-Step Derivation for Reflected Light

1. **Wave 1 (reflected from the upper surface):** Light travels from air (rarer) and reflects off the film (denser). It experiences a sudden phase change of $\pi$, equivalent to a path shift of $\frac{\lambda}{2}$.
2. **Wave 2 (reflected from the lower surface):** Light enters the film, travels down a distance $d$, reflects off the lower air boundary (rarer), and travels back up a distance $d$.
   - Since the reflection at the lower surface is from a rarer medium, Wave 2 experiences **no sudden phase change**.
   - However, Wave 2 travels an extra geometrical distance $2d$ inside a medium of refractive index $\mu$, which adds an **optical path difference** of $2\mu d$.

To find the net path difference between Wave 1 and Wave 2, we combine the optical path difference $2\mu d$ with the $\frac{\lambda}{2}$ shift from the top reflection:

$$
\Delta x_{\text{net}} = 2\mu d - \frac{\lambda}{2}
$$

(Note: Adding or subtracting $\frac{\lambda}{2}$ shifts the phase by $\pi$, which gives the exact same interference condition.)

Setting $\Delta x_{\text{net}} = m\lambda$ for constructive interference gives:

$$
2\mu d - \frac{\lambda}{2} = n\lambda \implies 2\mu d = \left(n + \frac{1}{2}\right)\lambda \quad (n = 0, 1, 2, \dots)
$$

Setting $\Delta x_{\text{net}} = \left(n - \frac{1}{2}\right)\lambda$ (an odd multiple of $\frac{\lambda}{2}$) for destructive interference gives:

$$
2\mu d - \frac{\lambda}{2} = \left(n - \frac{1}{2}\right)\lambda \implies 2\mu d = n\lambda \quad (n = 0, 1, 2, \dots)
$$

Notice how the usual conditions appear **flipped** compared to YDSE because of the $\pi$ phase shift at the top surface!

### Interference in Transmitted Light and Fringe Contrast

What happens to the light that passes all the way through the film? Two main waves interfere in the transmitted direction:
1. The **directly transmitted wave** (passes straight through both boundaries, no reflections).
2. The **doubly reflected transmitted wave** (reflects off the bottom surface, travels up, reflects off the top surface, and exits downward).

Both reflections occur inside the denser film against the rarer air boundaries, so **neither reflection introduces a $\pi$ phase change**. The only path difference is the extra optical path $2\mu d$ inside the film. Therefore, the conditions in **transmitted light** are the exact reverse of reflected light:

$$
2\mu d = n\lambda \quad \text{(Constructive interference in transmitted light)}
$$

$$
2\mu d = \left(n + \frac{1}{2}\right)\lambda \quad \text{(Destructive interference in transmitted light)}
$$

**Why does this make physical sense?** By **energy conservation**, if a particular wavelength undergoes constructive interference (maximum intensity) in reflected light, less energy is available to pass through, so it must undergo destructive interference (minimum intensity) in transmitted light.

**Why do we usually view thin films in reflected light?** In transmitted light, the directly transmitted wave carries almost all the incident energy, whereas the wave that reflects twice inside the film is very weak. Because their amplitudes differ substantially, the interference minima are not very dark and the **fringe contrast in transmitted light is poor**. In reflected light, the two reflected waves have comparable amplitudes, producing crisp, vivid fringes.

---

## Surrounding Media: All Three Cases Compared

The rules we just derived assumed a rarer medium (like air) on *both* sides of the film. What if the film sits between two denser media, or between a rarer medium on one side and a denser medium on the other?

Always track the phase change at **both** the upper and lower reflections:

- **Case 1: Both surrounding media are rarer than the film** ($n_1 < \mu$ and $n_3 < \mu$, e.g., air–soap–air).
  - Upper reflection: $\pi$ phase shift. Lower reflection: $0$ phase shift.
  - Net reflection shift: $\pi$ ($\lambda/2$).
- **Case 2: Both surrounding media are denser than the film** ($n_1 > \mu$ and $n_3 > \mu$).
  - Upper reflection: $0$ phase shift. Lower reflection: $\pi$ phase shift.
  - Net reflection shift: $\pi$ ($\lambda/2$). The conditions in reflected light remain identical to Case 1!
- **Case 3: One surrounding medium is rarer and the other is denser** (e.g., $n_1 < \mu < n_3$, like air–$\text{MgF}_2$–glass, or $n_1 < n_3 < \mu$, like air–glass–water).
  - If $n_1 < \mu < n_3$: **both** reflections occur from denser media ($\pi$ shift at both surfaces $\implies$ net shift $0$).
  - If $n_1 > \mu > n_3$: **neither** reflection occurs from a denser medium ($0$ shift at both surfaces $\implies$ net shift $0$).
  - In both sub-cases, the relative phase shift from reflections cancels out, so the conditions in reflected light **reverse** ($2\mu d = n\lambda$ for constructive, $2\mu d = (n + 1/2)\lambda$ for destructive).

| Surrounding Media | Upper Reflection Shift | Lower Reflection Shift | Reflected Constructive | Reflected Destructive |
| :--- | :---: | :---: | :--- | :--- |
| Both rarer ($n_1, n_3 < \mu$) | $\pi$ | $0$ | $2\mu d = (n + 1/2)\lambda$ | $2\mu d = n\lambda$ |
| Both denser ($n_1, n_3 > \mu$) | $0$ | $\pi$ | $2\mu d = (n + 1/2)\lambda$ | $2\mu d = n\lambda$ |
| One rarer, one denser ($n_1 < \mu < n_3$) | $\pi$ | $\pi$ | $2\mu d = n\lambda$ | $2\mu d = (n + 1/2)\lambda$ |
| One denser, one rarer ($n_1 > \mu > n_3$) | $0$ | $0$ | $2\mu d = n\lambda$ | $2\mu d = (n + 1/2)\lambda$ |

---

## Anti-Reflection Coatings and Plane Mirror Reflections

### Anti-Reflection Coatings

Camera lenses and eyeglasses are coated with a thin transparent layer commonly magnesium fluoride ($\text{MgF}_2$, $n_2 = 1.38$) on glass ($n_3 = 1.50$) in air ($n_1 = 1.00$). Because $n_1 < n_2 < n_3$, both the upper reflection (air to $\text{MgF}_2$) and lower reflection ($\text{MgF}_2$ to glass) experience a $\pi$ phase shift. To **eliminate** reflection at a target wavelength $\lambda$, the two reflected waves must interfere destructively:

![Diagram of an anti-reflection coating on a glass substrate showing reflections at air-coating and coating-substrate boundaries](assets/anti-reflection-coating.webp)
*Figure: Anti-reflection coating between air and a substrate showing the two reflected rays that interfere destructively.*

$$
2n_2 L = \left(m + \frac{1}{2}\right)\lambda
$$

For the **least thickness** ($m = 0$), we get the quarter-wavelength coating rule:

$$
L_{\min} = \frac{\lambda}{4n_2}
$$

### Plane Mirror Reflection and Partial Reflection/Refraction

Even outside thin films, whenever a light ray reflects off a **plane mirror** (a denser optical boundary), it picks up an extra path difference of $\frac{\lambda}{2}$ relative to a direct ray. And when light strikes a **parallel glass slab**, each surface reflects a fraction $R$ and transmits $(1 - R)$ of the incident intensity allowing us to calculate the exact intensities $I_1$ and $I_2$ of the interfering beams and their fringe contrast ratio $I_{\max} / I_{\min}$.

---

## Progressive Worked Examples

### Example 1: White Light Reflection from a Suspended Water Film

White light, with uniform intensity across the visible wavelength range $430\text{ nm}$ to $690\text{ nm}$, is perpendicularly incident on a water film of refractive index $\mu = 1.33$ and thickness $d = 320\text{ nm}$ suspended in air. At what wavelength $\lambda$ is the light reflected by the film brightest to an observer?

**Idea / Strategy:** A water film suspended in air has a rarer medium on both sides, so constructive interference in reflected light occurs when $2\mu d = (m + 1/2)\lambda$. Solve for $\lambda$ and test integer values of $m$ to find which wavelength falls inside the visible range ($430\text{ nm}$ to $690\text{ nm}$).

**Step 1:** Write the constructive interference condition for reflected light and solve for $\lambda$:

$$
2\mu d = \left(m + \frac{1}{2}\right)\lambda \implies \lambda = \frac{2\mu d}{m + 1/2}
$$

**Step 2:** Substitute $\mu = 1.33$ and $d = 320\text{ nm}$:

$$
\lambda = \frac{2 \times 1.33 \times 320\text{ nm}}{m + 1/2} = \frac{851\text{ nm}}{m + 1/2}
$$

**Step 3:** Test integer values of $m = 0, 1, 2, \dots$:
- For $m = 0$: $\lambda = \frac{851\text{ nm}}{0.5} = 1702\text{ nm} \approx 1700\text{ nm}$ (infrared, not visible).
- For $m = 1$: $\lambda = \frac{851\text{ nm}}{1.5} \approx 567\text{ nm}$ (yellow-green, inside $430\text{–}690\text{ nm}$).
- For $m = 2$: $\lambda = \frac{851\text{ nm}}{2.5} \approx 340\text{ nm}$ (ultraviolet, not visible).

**Answer:** The reflected light is brightest at $\lambda = 567\text{ nm}$ (yellow-green).

---

### Example 2: Minimum Thickness of an Anti-Reflection Coating

A glass lens ($n_3 = 1.50$) is coated on one side with a thin film of magnesium fluoride ($\text{MgF}_2$, $n_2 = 1.38$) to reduce reflection in air ($n_1 = 1.00$). What is the least coating thickness $L$ that eliminates reflection at the middle of the visible spectrum ($\lambda = 550\text{ nm}$), assuming normal incidence?

**Idea / Strategy:** Since $n_3 > n_2 > n_1$, both reflections suffer a $\pi$ phase change, so their relative reflection phase shift is zero. Destructive interference in reflected light requires $2n_2 L = (m + 1/2)\lambda$, and the least thickness corresponds to $m = 0$.

**Step 1:** Check the phase shifts at both boundaries:
- Air to $\text{MgF}_2$ ($n_2 > n_1$): $\pi$ phase shift.
- $\text{MgF}_2$ to glass ($n_3 > n_2$): $\pi$ phase shift.
- Relative reflection phase shift $= \pi - \pi = 0$.

**Step 2:** Apply the destructive interference condition for reflected light:

$$
2n_2 L = \left(m + \frac{1}{2}\right)\lambda
$$

**Step 3:** Set $m = 0$ for the least thickness $L$:

$$
L = \frac{\lambda}{4n_2} = \frac{550\text{ nm}}{4 \times 1.38} \approx 99.6\text{ nm}
$$

**Answer:** The least coating thickness required is $99.6\text{ nm}$.

---

### Example 3: Thin Glass Film Between Air and Water

A thin glass plate of refractive index $\mu_g = 1.50$ and thickness $t$ has air ($n = 1.00$) above it and water ($n = 1.33$) below it. Find the minimum thickness $t$ of the glass so that reflected light of wavelength $\lambda_{\text{air}} = 600\text{ nm}$ undergoes destructive interference at normal incidence.

**Idea / Strategy:** Identify whether each surrounding medium is rarer or denser than glass. Here, both air ($1.00$) and water ($1.33$) are **rarer** than glass ($1.50$), so the air–glass–water system behaves just like a film surrounded by a rarer medium on both sides.

**Step 1:** Check the phase shifts at both boundaries:
- Upper surface (air to glass, $1.00 \to 1.50$): reflection from a denser medium gives a $\pi$ shift ($\lambda/2$ path difference).
- Lower surface (glass to water, $1.50 \to 1.33$): reflection from a rarer medium gives $0$ shift.

**Step 2:** Write the net path difference and set it equal to an odd multiple of $\lambda/2$ for destructive interference:

$$
2\mu_g t - \frac{\lambda}{2} = (2n - 1)\frac{\lambda}{2} \implies 2\mu_g t = n\lambda \quad (n = 1, 2, 3, \dots)
$$

**Step 3:** Solve for the minimum non-zero thickness ($n = 1$):

$$
t_{\min} = \frac{\lambda}{2\mu_g} = \frac{600\text{ nm}}{2 \times 1.50} = 200\text{ nm}
$$

**Answer:** The minimum thickness of the glass is $200\text{ nm}$.

---

### Example 4: Direct Wave Interfering with a Plane-Mirror Reflected Wave

A source produces intensity $I$ at a point $P$ on a screen via two different paths: (a) directly, and (b) after reflection from a plane mirror. If the geometrical path difference between the two paths is $\frac{3\lambda}{2}$, find the resultant intensity at $P$.

**Idea / Strategy:** Reflection from a plane mirror introduces an additional phase change of $\pi$ (equivalent to $\frac{\lambda}{2}$ path difference). Add this to the geometrical path difference before computing the resultant intensity.

**Step 1:** Compute the total effective path difference:

$$
\Delta x_{\text{total}} = \frac{3\lambda}{2} + \frac{\lambda}{2} = 2\lambda
$$

**Step 2:** Identify the interference type: Since $\Delta x_{\text{total}} = 2\lambda$ is an integer multiple of $\lambda$, the two waves interfere **constructively**.

**Step 3:** Calculate the resultant intensity for two waves each of intensity $I$:

$$
I_{\text{resultant}} = \left(\sqrt{I} + \sqrt{I}\right)^2 = 4I
$$

**Answer:** The resultant intensity at $P$ is $4I$.

---

### Example 5: Partial Reflection and Refraction in a Parallel Glass Slab

A ray of light of intensity $I$ is incident on a parallel glass slab at point $A$. At each reflection, $25\%$ of the incident energy is reflected and the rest is transmitted. The first reflected ray $AB$ and the second reflected ray $A'B'$ (which enters the slab, reflects off the bottom surface at $C$, and refracts back out at $A'$) undergo interference. Find the ratio $I_{\max} / I_{\min}$.

**Idea / Strategy:** Track the intensity step by step at each boundary ($25\% = \frac{1}{4}$ reflected, $75\% = \frac{3}{4}$ transmitted) to find $I_1$ (intensity of $AB$) and $I_2$ (intensity of $A'B'$), then apply the interference intensity ratio formula.

**Step 1:** Find $I_1$, the intensity of ray $AB$ reflected at the top surface $A$:

$$
I_1 = 25\% \text{ of } I = \frac{I}{4}
$$

**Step 2:** Track the ray inside the slab to find $I_2$ (intensity of ray $A'B'$):
- Transmitted into the slab at $A$: $\frac{3}{4}I$.
- Reflected at the bottom surface $C$: $\frac{1}{4}\left(\frac{3}{4}I\right) = \frac{3I}{16}$.
- Transmitted out into air at $A'$: $I_2 = \frac{3}{4}\left(\frac{3I}{16}\right) = \frac{9I}{64}$.

**Step 3:** Find the ratio $I_2 / I_1$:

$$
\frac{I_2}{I_1} = \frac{9I / 64}{I / 4} = \frac{9}{16}
$$

**Step 4:** Compute $I_{\max} / I_{\min}$:

$$
\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_2 / I_1} + 1}{\sqrt{I_2 / I_1} - 1}\right)^2 = \left(\frac{3/4 + 1}{3/4 - 1}\right)^2 = \left(\frac{7/4}{-1/4}\right)^2 = 49 : 1
$$

**Answer:** The ratio $I_{\max} / I_{\min}$ is $49 : 1$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Phase shift on denser reflection | $\Delta\phi = \pi \iff \Delta x = \frac{\lambda}{2}$ | Applies when $n_{\text{next}} > n_{\text{current}}$ |
| Optical path difference (normal incidence) | $\Delta x_{\text{opt}} = 2\mu d$ | $\mu$: film refractive index; $d$: film thickness ($\text{m}$ or $\text{nm}$) |
| Reflected constructive (both sides rarer or denser) | $2\mu d = \left(n + \frac{1}{2}\right)\lambda$ | $n = 0, 1, 2, \dots$; $\lambda$: free-space wavelength |
| Reflected destructive (both sides rarer or denser) | $2\mu d = n\lambda$ | $n = 0, 1, 2, \dots$; $\lambda$: free-space wavelength |
| Transmitted constructive (both sides rarer) | $2\mu d = n\lambda$ | Opposite of reflected light (energy conservation) |
| Anti-reflection coating least thickness | $L_{\min} = \frac{\lambda}{4n_2}$ | Valid when $n_1 < n_2 < n_3$ |
| Intensity ratio of interfering beams | $\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_2/I_1} + 1}{\sqrt{I_2/I_1} - 1}\right)^2$ | Dimensionless fringe contrast ratio |

---

## Common Mistakes and JEE Traps

1. **Blindly applying $2\mu d = n\lambda$ for bright fringes in reflected light:**
   - **Wrong:** Assuming constructive interference in reflected light always uses $2\mu d = n\lambda$, just like YDSE.
   - **Right:** Check the refractive indices on *both* sides of the film first. For a soap/water film in air, one reflection has a $\pi$ shift and the other has $0$, which flips the condition to $2\mu d = (n + 1/2)\lambda$ for bright fringes.

2. **Using the wavelength inside the film instead of free-space wavelength $\lambda$:**
   - **Wrong:** Writing $2\mu d = n\lambda_{\text{film}}$ when $\mu$ is already included on the left side.
   - **Right:** The factor $\mu$ in $2\mu d$ already converts the geometrical path $2d$ into the equivalent **vacuum/air optical path**, so the right-hand side must use the **free-space wavelength** $\lambda$. (Alternatively, $2d = n\lambda_{\text{film}}$ without $\mu$.)

3. **Forgetting the $\lambda/2$ shift on a plane mirror:**
   - **Wrong:** Treating a mirror-reflected ray as having only its geometrical path difference.
   - **Right:** Reflection from a plane mirror adds $\frac{\lambda}{2}$ to the effective path difference.

4. **Confusing air–glass–water ($1.00 - 1.50 - 1.33$) with air–$\text{MgF}_2$–glass ($1.00 - 1.38 - 1.50$):**
   - **Wrong:** Assuming every three-layer system has the same phase-shift rule.
   - **Right:** In air–glass–water, glass ($\mu = 1.50$) is denser than *both* air and water, so only the top reflection gets a $\pi$ shift. In air–$\text{MgF}_2$–glass, the refractive indices increase monotonically ($1.00 < 1.38 < 1.50$), so *both* reflections get a $\pi$ shift.

---

## Quick Check (Try It Yourself)

1. A soap film ($\mu = 1.33$) in air is illuminated normally by monochromatic light of wavelength $\lambda = 532\text{ nm}$. What is the minimum non-zero thickness of the film for it to appear **dark** in reflected light?

<details>
<summary>Show Answer & Explanation</summary>

For a soap film in air (rarer medium on both sides), destructive interference (darkness) in reflected light occurs when:

$$
2\mu d = n\lambda
$$

For the minimum non-zero thickness, take $n = 1$:

$$
d = \frac{\lambda}{2\mu} = \frac{532\text{ nm}}{2 \times 1.33} = 200\text{ nm}
$$

</details>

2. Why is the fringe contrast poor in transmitted light compared to reflected light for a thin film in air?

<details>
<summary>Show Answer & Explanation</summary>

In transmitted light, the two interfering waves are the **directly transmitted wave** and the **wave transmitted after two internal reflections**. Their amplitudes differ substantially (the doubly reflected wave is much weaker), so destructive interference does not cancel the intensity completely and the fringe contrast is poor.

</details>

3. In an anti-reflection coating where $n_1 < n_2 < n_3$, what is the net phase difference introduced solely by the two reflections (excluding the optical path inside the film)?

<details>
<summary>Show Answer & Explanation</summary>

Zero. Both the upper reflection ($n_1 \to n_2$, denser) and the lower reflection ($n_2 \to n_3$, denser) introduce a sudden phase change of $\pi$, so the relative phase shift between the two reflected waves due to reflection alone is $\pi - \pi = 0$.

</details>

