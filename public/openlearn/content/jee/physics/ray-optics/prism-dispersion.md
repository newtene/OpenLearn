# Refraction Through a Prism and Dispersion of Light

## Introduction

Have you ever noticed how a beam of sunlight passing through the beveled edge of a glass window or a crystal chandelier paints a miniature rainbow across the wall? Or how a triangular piece of glass can bend a laser beam sharply around a corner? Both of these everyday effects happen because of a **prism**.

Understanding how light bends and splits inside a prism matters for everything from designing **spectrometers** that identify elements in distant stars to building **achromatic optical instruments** that keep camera and telescope images sharp without color fringes.

Before diving in, make sure you are comfortable with two prerequisites:
- **Snell's Law of Refraction:** $n_1 \sin i = n_2 \sin r$ at an interface between two media.
- **Total Internal Reflection (TIR) and Critical Angle:** When light travels from a denser medium (refractive index $\mu$) to a rarer medium (air, $\mu = 1$) at an angle greater than the critical angle $\theta_C = \sin^{-1}\left(\frac{1}{\mu}\right)$, it reflects completely back into the denser medium.

---

## Characteristics of a Prism

A **prism** is a homogeneous, solid, transparent, and refracting medium bounded by two plane surfaces inclined at an angle. Unlike a parallel-sided glass slab where the emergent ray stays parallel to the incident ray the two tilted faces of a prism force the light ray to turn permanently toward the thicker base of the prism.

![Diagram showing a light ray refracting through a triangular glass prism with incidence, refraction, emergence, and deviation angles](assets/prism-deflection.webp)
*Figure: Refraction of a monochromatic ray through a prism showing the refracting surfaces, apex angle, and overall angular deflection.*

In the standard cross-section of a prism:
- **Refracting surfaces:** The two inclined plane faces (such as $PQ$ and $PR$, or $AB$ and $AC$) through which light enters and exits.
- **Apex angle (Refracting angle) $A$:** The angle between the two refracting surfaces ($\angle QPR = A$).
- **Angle of deviation $\delta$:** The angle between the direction of the emergent ray and the direction of the incident ray in other words, the total angle through which the incident ray turns while passing through the prism.

### Deriving the Prism Angle Relation and Angle of Deviation

To track how much a light ray bends, we follow it through both faces of the prism. At the first face, the ray enters from air into the prism at an angle of incidence $i$ and refracts at an angle $r_1$. Inside the prism, it strikes the second face at an angle of incidence $r_2$ and emerges into air at an angle of emergence $e$.

Consider the triangle formed by the two normals inside the prism and the two refracting faces. Because each normal is perpendicular to its respective refracting surface, the interior angles of the quadrilateral formed by the apex and the intersection of the normals sum to $360^\circ$, with two angles equal to $90^\circ$. In the triangle formed by the ray inside the prism and the intersection of the normals, the sum of angles gives the fundamental **prism angle relation**:

$$
A = r_1 + r_2
$$

At the first refracting surface, the ray bends toward the normal by an angle $\delta_1 = i - r_1$. At the second refracting surface, it bends away from the normal in the same rotational sense by an angle $\delta_2 = e - r_2$. Adding these two turns gives the total **angle of deviation**:

$$
\delta = (i - r_1) + (e - r_2)
$$

Grouping the external angles and internal angles together:

$$
\delta = i + e - (r_1 + r_2)
$$

Substituting $r_1 + r_2 = A$:

$$
\delta = i + e - A
$$

---

## Limiting Cases: No Emergence, Critical Angle, Grazing Emergence, and Maximum Deviation

Because light inside the prism travels from a denser medium (glass, refractive index $\mu$) to a rarer medium (air), it can undergo **total internal reflection** at the second face instead of emerging. Whether a ray escapes the prism depends on both the apex angle $A$ and the angle of incidence $i$.

### Condition of No Emergence and Critical Angle of a Prism

Suppose we want to know when a prism traps light completely meaning **no ray can emerge** from the second face, no matter what angle of incidence $i$ you choose on the first face.

To test the worst-case scenario for trapping, we make $r_2$ as small as possible. Since $r_1 + r_2 = A$, minimizing $r_2$ requires maximizing $r_1$. The largest possible angle of incidence at the first face is grazing incidence, $i_{\max} = 90^\circ$. Applying Snell's law at the first face:

$$
1 \times \sin 90^\circ = \mu \sin r_1 \implies \sin r_1 = \frac{1}{\mu} \implies r_1 = \theta_C
$$

For the ray not to emerge from the second face even in this extreme case, we need $r_2 > \theta_C$. Adding $r_1 = \theta_C$ to both sides:

$$
r_1 + r_2 > 2\theta_C
$$

Since $r_1 + r_2 = A$, the **condition of no emergence** is:

$$
A > 2\theta_C
$$

We can also express this in terms of the refractive index $\mu$. Taking the sine of half-angles (since $0 < \frac{A}{2} < 90^\circ$ and $0 < \theta_C < 90^\circ$):

$$
\sin\left(\frac{A}{2}\right) > \sin \theta_C = \frac{1}{\mu}
$$

Rearranging for $\mu$ gives the equivalent condition of no emergence:

$$
\mu > \operatorname{cosec}\left(\frac{A}{2}\right)
$$

The boundary value between possible emergence and guaranteed no emergence defines the **critical angle of the prism**:

$$
A = 2\theta_C
$$

Above this prism angle, no incident ray on the first surface can emerge from the second surface for any angle of incidence.

### Condition of Grazing Emergence

If a prism allows emergence ($A \le 2\theta_C$), there is a minimum angle of incidence $i_{\min}$ below which the ray undergoes TIR at the second face. At this exact threshold, the ray just skims along the second face a condition called **grazing emergence**, where $e = 90^\circ$.

When $e = 90^\circ$, the internal angle at the second face equals the critical angle:

$$
r_2 = \theta_C
$$

From the prism relation $r_1 + r_2 = A$:

$$
r_1 = A - \theta_C
$$

Applying Snell's law at the first face:

$$
\sin i = \mu \sin r_1 = \mu \sin(A - \theta_C)
$$

Expanding $\sin(A - \theta_C)$:

$$
\sin i = \mu \left(\sin A \cos \theta_C - \cos A \sin \theta_C\right)
$$

Using $\sin \theta_C = \frac{1}{\mu}$ and $\cos \theta_C = \sqrt{1 - \sin^2 \theta_C} = \sqrt{1 - \frac{1}{\mu^2}}$:

$$
\sin i = \mu \left(\sin A \sqrt{1 - \frac{1}{\mu^2}} - \frac{1}{\mu}\cos A\right) = \sqrt{\mu^2 - 1}\sin A - \cos A
$$

Taking the inverse sine gives the angle of incidence for grazing emergence:

$$
i = \sin^{-1}\left[\sqrt{\mu^2 - 1}\sin A - \cos A\right]
$$

Light will emerge from the prism only if the angle of incidence is greater than this grazing emergence value ($i > i_{\min}$).

### Condition of Maximum Deviation (Grazing Incidence)

Deviation reaches its maximum value at the two endpoints of the emergence range: either at grazing emergence ($e = 90^\circ$, $i = i_{\min}$) or, by the reversibility of light, at **grazing incidence** ($i_{\max} = 90^\circ$).

When $i = 90^\circ$ at the first face, Snell's law gives:

$$
1 \times \sin 90^\circ = \mu \sin r_1 \implies r_1 = \theta_C
$$

Using $r_1 + r_2 = A$:

$$
r_2 = A - \theta_C
$$

Applying Snell's law at the second face:

$$
\mu \sin r_2 = 1 \times \sin e \implies \sin e = \mu \sin(A - \theta_C)
$$

$$
e = \sin^{-1}\left[\mu \sin(A - \theta_C)\right]
$$

Substituting $i_{\max} = 90^\circ$ and $e$ into $\delta = i + e - A$ gives the **maximum deviation**:

$$
\delta_{\max} = 90^\circ + \sin^{-1}\left[\mu \sin(A - \theta_C)\right] - A
$$

---

## Minimum Deviation and the Prism Formula

If you slowly rotate a prism while shining a monochromatic light beam through it, you will see the refracted spot move, slow down, pause at a turning point, and then reverse direction. At that turning point, the ray passes through the prism with the **minimum possible deviation** ($\delta_{\min}$).

### Proof of Minimum Deviation

To find when $\delta$ is a minimum, we differentiate $\delta = i + e - A$ with respect to $i$ and set $\frac{d\delta}{di} = 0$ (since $A$ is constant):

$$
\frac{d\delta}{di} = 1 + \frac{de}{di} = 0 \implies de = -di
$$

Differentiating the prism relation $r_1 + r_2 = A$ gives:

$$
dr_1 + dr_2 = 0 \implies dr_1 = -dr_2
$$

Differentiating Snell's law at both faces ($\sin i = \mu \sin r_1$ and $\sin e = \mu \sin r_2$):

$$
\cos i \, di = \mu \cos r_1 \, dr_1
$$

$$
\cos e \, de = \mu \cos r_2 \, dr_2
$$

Dividing the first equation by the second:

$$
\frac{\cos i \, di}{\cos e \, de} = \frac{\cos r_1 \, dr_1}{\cos r_2 \, dr_2}
$$

Since $de = -di$ and $dr_1 = -dr_2$, the ratios $\frac{di}{de} = -1$ and $\frac{dr_1}{dr_2} = -1$ cancel out:

$$
\frac{\cos i}{\cos e} = \frac{\cos r_1}{\cos r_2}
$$

Squaring both sides and expressing $\cos^2 r$ in terms of $\sin^2 r$:

$$
\frac{\cos^2 i}{\cos^2 e} = \frac{\cos^2 r_1}{\cos^2 r_2} = \frac{1 - \sin^2 r_1}{1 - \sin^2 r_2} = \frac{1 - \frac{1}{\mu^2}\sin^2 i}{1 - \frac{1}{\mu^2}\sin^2 e} = \frac{\mu^2 - \sin^2 i}{\mu^2 - \sin^2 e}
$$

Replacing $\cos^2 i = 1 - \sin^2 i$ and $\cos^2 e = 1 - \sin^2 e$, this equality holds only when:

$$
\sin^2 i = \sin^2 e \implies i = e
$$

Thus, minimum deviation occurs when the ray passes **symmetrically** through the prism:

$$
i = e \quad \text{and} \quad r_1 = r_2 = \frac{A}{2}
$$

### Deriving the Prism Formula

At minimum deviation, substituting $i = e$ into $\delta_{\min} = i + e - A$ gives:

$$
\delta_{\min} = 2i - A \implies i = \frac{\delta_{\min} + A}{2}
$$

And from $r_1 = r_2 = \frac{A}{2}$, applying Snell's law at the first face ($\mu = \frac{\sin i}{\sin r_1}$) yields the **prism formula**:

$$
\mu = \frac{\sin\left(\frac{\delta_{\min} + A}{2}\right)}{\sin\left(\frac{A}{2}\right)}
$$

### Graph of Angle of Deviation ($\delta$) vs. Angle of Incidence ($i$)

For a fixed prism angle $A$, refractive index $\mu$, and wavelength $\lambda$, plotting $\delta$ against $i$ produces an asymmetric U-shaped curve:
- **Decrease then increase:** $\delta$ decreases rapidly as $i$ increases for $i < e$, reaches its lowest point $\delta_{\min}$ at the symmetric point $i = e$, and then increases more gradually for $i > e$.
- **Reversibility of light:** For any deviation $\delta > \delta_{\min}$, there are two distinct angles of incidence ($i = x$ and $i = y$) that produce the exact same deviation. Interchanging $i$ and $e$ leaves $\delta = i + e - A$ unchanged because light retraces its path when reversed.
- **Endpoints:** The curve starts at $i = i_{\min}$ (where $e = 90^\circ$ and $\delta = \delta_{\max}$) and ends at $i = 90^\circ$ (where $e = i_{\min}$ and $\delta = \delta_{\max}$).

![Graph of angle of deviation versus angle of incidence showing the U-shaped curve and minimum deviation point](assets/minimum-deviation-graph.webp)
*Figure: Variation of the angle of deviation with the angle of incidence, illustrating the minimum deviation point where the ray passes symmetrically through the prism.*

---

## Thin Prisms and Image Formation

A **thin prism** (or small-angled prism) is one where the distance between the refracting surfaces is negligible and the apex angle $A$ is very small (typically $A \le 10^\circ$).

Because $A = r_1 + r_2$ is small, both $r_1$ and $r_2$ are small. For small angles of incidence $i$ (and therefore small $e$), we can apply the small-angle approximation $\sin\theta \approx \theta$ (in radians) to Snell's law at both faces:

$$
i \approx \mu r_1 \quad \text{and} \quad e \approx \mu r_2
$$

Substituting these into the deviation formula:

$$
\delta = (i - r_1) + (e - r_2) = (\mu r_1 - r_1) + (\mu r_2 - r_2) = (r_1 + r_2)(\mu - 1)
$$

Since $r_1 + r_2 = A$:

$$
\delta = A(\mu - 1)
$$

Notice that for a small-angled prism with small incidence, **the deviation $\delta$ is independent of the angle of incidence $i$**.

### Image Formation by a Small-Angled Prism

When a real point object $O$ is placed at a distance $a$ from a thin prism, rays from $O$ passing through the prism are all deflected toward the base by nearly the same small angle $\delta$. Extending the emergent rays backward shows that:
1. The image $I$ formed is **virtual** (for a real object).
2. The object appears shifted toward the apex by a transverse distance $OI = a\delta$.

---

## Dispersion of White Light and the Electromagnetic Spectrum

When a narrow beam of white light passes through a prism, it does not just bend it fans out into a band of colors. The angular splitting of white light into its component colors and spreading in different directions is called **dispersion of light**, and this phenomenon applies across the **entire electromagnetic spectrum** in totality.

![Diagram of white light dispersing into the visible spectrum as it passes through a triangular prism](assets/prism-dispersion-svg.webp)
*Figure: Dispersion of white light by a triangular prism, separating shorter-wavelength violet light (bent more) from longer-wavelength red light (bent less).*

Dispersion happens because waves of different wavelengths travel at the same speed $c$ in vacuum, but at **different speeds inside a transparent medium**. Consequently, the refractive index $\mu$ of a medium depends slightly on the wavelength $\lambda$.

### Cauchy's Formula

The variation of refractive index with wavelength is given by **Cauchy's formula**:

$$
\mu(\lambda) = a + \frac{b}{\lambda^2}
$$

where $a$ and $b$ are positive constants characteristic of the medium. Because $\lambda_{\text{violet}} < \lambda_{\text{red}}$, Cauchy's formula tells us that $\mu_v > \mu_r$, so violet light slows down more and bends more than red light. (Note: sound waves do not exhibit this dispersion phenomenon.)

By contrast, when white light passes through a parallel-sided glass slab, the colors separate slightly inside the slab, but on emerging into air all colored rays travel **parallel to one another**, so the angular dispersion is zero ($\theta = 0$). A prism, with its inclined faces, keeps the colors diverging.

### Angular Dispersion and Mean Deviation

The **angle of dispersion** (or angular dispersion $\theta$) is the angle between the extreme emergent rays violet and red:

$$
\theta = \delta_v - \delta_r
$$

For a small-angled prism ($A \le 10^\circ$) with small angle of incidence $i$, we use $\delta = (\mu - 1)A$ for each color:

$$
\theta = (\mu_v - 1)A - (\mu_r - 1)A = (\mu_v - \mu_r)A
$$

Yellow light sits in the middle of the visible spectrum, so its deviation is taken as the **mean deviation** (deviation of the beam):

$$
\delta_y = (\mu_y - 1)A
$$

If $\mu_y$ is not given directly in a problem, we approximate it as the average of the violet and red refractive indices:

$$
\mu_y \approx \frac{\mu_v + \mu_r}{2}
$$

---

## Dispersive Power

Suppose two prisms made of different types of glass produce the same mean deviation $\delta_y$, yet one spreads the colors much wider than the other. To measure how strongly a *material itself* disperses light relative to how much it bends the beam, we define **dispersive power ($\omega$)**:

$$
\omega = \frac{\mu_v - \mu_r}{\mu_y - 1}
$$

Dispersive power $\omega$ is a dimensionless property of the medium alone (independent of the prism's apex angle $A$). For a small-angled prism ($A \le 10^\circ$) with small $i$, multiplying numerator and denominator by $A$ connects $\omega$ directly to angular dispersion and mean deviation:

$$
\omega = \frac{(\mu_v - \mu_r)A}{(\mu_y - 1)A} = \frac{\delta_v - \delta_r}{\delta_y} = \frac{\theta}{\delta_y} = \frac{\text{Angular dispersion}}{\text{Deviation of mean ray (yellow)}}
$$

---

## Achromatic and Additive Prism Combinations

By placing two thin prisms side by side either with their apexes pointing in **opposite directions** (canceling one effect) or in the **same direction** (adding both effects) we can engineer combinations that either remove color spreading or amplify it.

### Achromatic Combination (Deviation Without Dispersion)

An **achromatic combination** bends a beam of white light without splitting it into colors ($\theta_{\text{net}} = 0$). To achieve this, two prisms of different materials and apex angles $A$ and $A'$ are placed with their apexes **inverted** relative to each other so their dispersions oppose:

$$
\theta + \theta' = 0 \implies (\mu_v - \mu_r)A = (\mu'_v - \mu'_r)A'
$$

Writing $\theta = \omega \delta$ and $\theta' = \omega' \delta'$ (with signs included for orientation), the achromatic condition becomes:

$$
\omega \delta + \omega' \delta' = 0
$$

or equivalently:

$$
\omega A(\mu_y - 1) + \omega' A'(\mu'_y - 1) = 0
$$

Because $\omega \neq \omega'$ for different glasses (such as crown and flint glass), the net mean deviation $\delta_{\text{net}} = \delta + \delta'$ remains non-zero!

*(Note: The complementary setup is a **direct vision combination** dispersion without deviation where $(\mu_y - 1)A = (\mu'_y - 1)A'$ cancels the mean deviation while leaving a net angular dispersion.)*

### Additive Prism Combination

If two thin prisms are placed with their bases on the **same side** (apexes pointing the same way), both prisms turn the light rays in the same direction. Their effects simply add up:

$$
\theta_{\text{total}} = \theta + \theta' = (\mu_v - \mu_r)A + (\mu'_v - \mu'_r)A'
$$

$$
\delta_{\text{total}} = \delta + \delta' = (\mu_y - 1)A + (\mu'_y - 1)A'
$$

---

## Worked Examples

### Example 1: $30^\circ$ Prism with Normal Emergence

A ray of light is incident at an angle of $60^\circ$ on one face of a prism which has an apex angle of $30^\circ$. The ray emerging out of the prism makes an angle of $30^\circ$ with the incident ray. Show that the emergent ray is perpendicular to the face through which it emerges, and calculate the refractive index of the material of the prism.

**Idea / Strategy:** Use the prism deviation formula $\delta = i_1 + i_2 - A$ to find the angle of emergence $i_2$, then apply $r_1 + r_2 = A$ and Snell's law at the first face to find $\mu$.

Given: $A = 30^\circ$, $i_1 = 60^\circ$, and $\delta = 30^\circ$.

1. **Find the angle of emergence $i_2$:**
   Using $\delta = (i_1 + i_2) - A$:

   

$$
30^\circ = (60^\circ + i_2) - 30^\circ \implies i_2 = 0^\circ
$$

   Since $i_2 = 0^\circ$, the emergent ray is **perpendicular (normal)** to the face from which it emerges.

2. **Find the internal angles $r_2$ and $r_1$:**
   Since $i_2 = 0^\circ$, by Snell's law at the second face, $r_2 = 0^\circ$.
   Using $r_1 + r_2 = A$:

   

$$
r_1 = A - r_2 = 30^\circ - 0^\circ = 30^\circ
$$

3. **Calculate the refractive index $\mu$:**
   Applying Snell's law at the first face:

   

$$
1 \times \sin 60^\circ = \mu \sin 30^\circ
$$

   

$$
\frac{\sqrt{3}}{2} = \mu \left(\frac{1}{2}\right) \implies \mu = \sqrt{3}
$$

---

### Example 2: Angular Dispersion of a $5^\circ$ Flint Glass Prism

The refractive indices of flint glass for red and violet light are $1.613$ and $1.632$, respectively. Find the angular dispersion produced by a thin prism of flint glass having a refracting angle of $5^\circ$.

**Idea / Strategy:** Since the prism is thin ($A = 5^\circ$), compute $\theta = \delta_v - \delta_r = (\mu_v - \mu_r)A$ directly.

Given: $\mu_r = 1.613$, $\mu_v = 1.632$, and $A = 5^\circ$.

1. **Write the deviations for red and violet light:**

   

$$
\delta_r = (\mu_r - 1)A \quad \text{and} \quad \delta_v = (\mu_v - 1)A
$$

2. **Calculate the angular dispersion:**

   

$$
\theta = \delta_v - \delta_r = (\mu_v - \mu_r)A = (1.632 - 1.613) \times 5^\circ = 0.019 \times 5^\circ = 0.095^\circ
$$

---

### Example 3: Dispersive Power Calculation

The refractive index of glass for red and violet colors are $1.50$ and $1.60$, respectively. Find:
1. The refractive index for yellow color, approximately.
2. The dispersive power of the medium.

**Idea / Strategy:** Approximate $\mu_y$ as the arithmetic mean of $\mu_v$ and $\mu_r$, then substitute into $\omega = \frac{\mu_v - \mu_r}{\mu_y - 1}$.

Given: $\mu_r = 1.50$ and $\mu_v = 1.60$.

1. **Approximate the mean refractive index $\mu_y$:**

   

$$
\mu_y \approx \frac{\mu_v + \mu_r}{2} = \frac{1.60 + 1.50}{2} = 1.55
$$

2. **Calculate the dispersive power $\omega$:**

   

$$
\omega = \frac{\mu_v - \mu_r}{\mu_y - 1} = \frac{1.60 - 1.50}{1.55 - 1} = \frac{0.10}{0.55} \approx 0.18
$$

---

### Example 4: Achromatic Combination with a $4.2^\circ$ Prism

Find the angle of a prism of dispersive power $0.021$ and refractive index $1.53$ to form an achromatic combination with a prism of angle $4.2^\circ$ and dispersive power $0.045$ having refractive index $1.65$. Also find the resultant deviation.

**Idea / Strategy:** Apply the zero-dispersion condition $\omega\delta + \omega'\delta' = 0$ to solve for the apex angle $A$ (its negative sign indicates opposite orientation), then sum the individual deviations.

Given: $\omega = 0.021$, $\mu = 1.53$, $A' = 4.2^\circ$, $\omega' = 0.045$, and $\mu' = 1.65$.

1. **Apply the achromatic condition $\omega\delta + \omega'\delta' = 0$:**

   

$$
\omega A(\mu - 1) + \omega' A'(\mu' - 1) = 0
$$

   

$$
A = -\frac{\omega' A'(\mu' - 1)}{\omega(\mu - 1)} = -\frac{0.045 \times 4.2^\circ \times (1.65 - 1)}{0.021 \times (1.53 - 1)}
$$

   

$$
A = -\frac{0.045 \times 4.2^\circ \times 0.65}{0.021 \times 0.53} = -11.04^\circ
$$

   The negative sign shows that the two prisms are placed with their apexes pointing in opposite directions.

2. **Calculate the resultant (net) deviation:**

   

$$
\delta_{\text{net}} = \delta + \delta' = A(\mu - 1) + A'(\mu' - 1)
$$

   

$$
\delta_{\text{net}} = -11.04^\circ(1.53 - 1) + 4.2^\circ(1.65 - 1)
$$

   

$$
\delta_{\text{net}} = -11.04^\circ \times 0.53 + 4.2^\circ \times 0.65 = -5.85^\circ + 2.73^\circ = -3.12^\circ
$$

   The magnitude of the resultant deviation is $3.12^\circ$.

---

### Example 5: Additive Angular Dispersion and Net Deviation

Two thin prisms of apex angles $4^\circ$ and $2^\circ$ are combined with their bases on the same side. For the first prism, $\mu_v = 1.5$ and $\mu_r = 1.4$; for the second prism, $\mu'_v = 1.7$ and $\mu'_r = 1.5$. Find the total angular dispersion and the total angle of deviation suffered by a white ray of light incident on the combination.

**Idea / Strategy:** Since both prisms bend light toward their bases in the same direction, add their angular dispersions and add their mean deviations, estimating $\mu_y$ as $\frac{\mu_v + \mu_r}{2}$ for each prism.

Given: $A = 4^\circ$, $\mu_v = 1.5$, $\mu_r = 1.4$; $A' = 2^\circ$, $\mu'_v = 1.7$, $\mu'_r = 1.5$.

1. **Calculate the total angular dispersion:**

   

$$
\theta_{\text{total}} = \theta + \theta' = (\mu_v - \mu_r)A + (\mu'_v - \mu'_r)A'
$$

   

$$
\theta_{\text{total}} = (1.5 - 1.4) \times 4^\circ + (1.7 - 1.5) \times 2^\circ = 0.4^\circ + 0.4^\circ = 0.8^\circ
$$

2. **Calculate the mean refractive indices:**

   

$$
\mu_y = \frac{1.5 + 1.4}{2} = 1.45, \qquad \mu'_y = \frac{1.7 + 1.5}{2} = 1.60
$$

3. **Calculate the total angle of deviation:**

   

$$
\delta_{\text{total}} = (\mu_y - 1)A + (\mu'_y - 1)A'
$$

   

$$
\delta_{\text{total}} = (1.45 - 1) \times 4^\circ + (1.60 - 1) \times 2^\circ = 0.45 \times 4^\circ + 0.60 \times 2^\circ = 1.80^\circ + 1.20^\circ = 3.0^\circ
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Prism angle relation | $A = r_1 + r_2$ | Apex angle equals sum of internal refraction angles (deg or rad) |
| Angle of deviation | $\delta = i + e - A$ | Total turning angle of ray through prism (deg or rad) |
| Condition of no emergence | $A > 2\theta_C$ or $\mu > \operatorname{cosec}\left(\frac{A}{2}\right)$ | Ray undergoes TIR at second face for all $i$ |
| Critical prism angle | $A = 2\theta_C$ | Maximum apex angle allowing emergence (deg or rad) |
| Grazing emergence ($e = 90^\circ$) | $i = \sin^{-1}\left[\sqrt{\mu^2 - 1}\sin A - \cos A\right]$ | Minimum incidence angle $i_{\min}$ for emergence (deg or rad) |
| Maximum deviation ($i_{\max} = 90^\circ$) | $\delta_{\max} = 90^\circ + \sin^{-1}\left[\mu\sin(A - \theta_C)\right] - A$ | Largest deviation at grazing incidence (deg or rad) |
| Minimum deviation condition | $i = e$, $r_1 = r_2 = \frac{A}{2}$ | Symmetric ray path yielding $\delta_{\min}$ |
| Prism formula | $\mu = \frac{\sin\left(\frac{\delta_{\min} + A}{2}\right)}{\sin\left(\frac{A}{2}\right)}$ | Refractive index from $A$ and $\delta_{\min}$ (dimensionless) |
| Thin prism deviation | $\delta = A(\mu - 1)$ | Deviation for small $A$ ($\le 10^\circ$) and small $i$ (deg or rad) |
| Cauchy's formula | $\mu(\lambda) = a + \frac{b}{\lambda^2}$ | Wavelength dependence of $\mu$ ($a$ dimensionless, $b$ in $\text{m}^2$) |
| Angular dispersion (thin prism) | $\theta = \delta_v - \delta_r = (\mu_v - \mu_r)A$ | Angle between extreme violet and red rays (deg or rad) |
| Mean deviation (thin prism) | $\delta_y = (\mu_y - 1)A$ | Deviation of mean yellow ray (deg or rad) |
| Dispersive power | $\omega = \frac{\mu_v - \mu_r}{\mu_y - 1} = \frac{\theta}{\delta_y}$ | Material dispersion per unit deviation (dimensionless) |
| Achromatic condition | $(\mu_v - \mu_r)A = (\mu'_v - \mu'_r)A'$ or $\omega\delta + \omega'\delta' = 0$ | Zero net dispersion ($\theta_{\text{net}} = 0$) with inverted prisms |

---

## Common Mistakes and JEE Traps

1. **Applying $\delta = A(\mu - 1)$ to large-angled prisms:**
   - **Wrong:** Using $\delta = A(\mu - 1)$ for a $60^\circ$ equilateral prism.
   - **Right:** The thin prism formula $\delta = A(\mu - 1)$ holds only when $A \le 10^\circ$ and $i$ is small. For large $A$, use Snell's law at both faces with $A = r_1 + r_2$ and $\delta = i + e - A$ (or the exact prism formula at minimum deviation).

2. **Confusing "achromatic" with "direct vision":**
   - **Wrong:** Setting $(\mu_y - 1)A = (\mu'_y - 1)A'$ when asked for an achromatic combination.
   - **Right:** **Achromatic** means zero net dispersion ($\omega\delta + \omega'\delta' = 0$) with non-zero deviation; **direct vision** means zero net deviation ($(\mu_y - 1)A = (\mu'_y - 1)A'$) with non-zero dispersion.

3. **Assuming minimum deviation gives $i = r_1$:**
   - **Wrong:** Thinking $i = r_1 = \frac{A}{2}$ at minimum deviation.
   - **Right:** At minimum deviation, $i = e$ and $r_1 = r_2 = \frac{A}{2}$, while $i$ is found from $i = \frac{\delta_{\min} + A}{2}$.

4. **Forgetting the sign of $A'$ in prism combinations:**
   - **Wrong:** Plugging positive values for both $A$ and $A'$ into $\omega\delta + \omega'\delta' = 0$ and concluding no solution exists.
   - **Right:** For opposed (inverted) prisms, one apex angle is positive and the other is negative (or use $\omega\delta = \omega'\delta'$ for magnitudes).

---

## Quick Check (Try It Yourself)

1. A ray of light is incident at $45^\circ$ on one face of a $60^\circ$ prism and emerges at $45^\circ$ from the other face. Find the angle of deviation $\delta$ and the refractive index $\mu$ of the prism.

<details>
<summary>Show Answer & Explanation</summary>

Since $i = e = 45^\circ$, the prism is in the **minimum deviation** position.

$$\delta_{\min} = i + e - A = 45^\circ + 45^\circ - 60^\circ = 30^\circ$$

Using the prism formula:

$$\mu = \frac{\sin\left(\frac{\delta_{\min} + A}{2}\right)}{\sin\left(\frac{A}{2}\right)} = \frac{\sin\left(\frac{30^\circ + 60^\circ}{2}\right)}{\sin\left(\frac{60^\circ}{2}\right)} = \frac{\sin 45^\circ}{\sin 30^\circ} = \frac{1/\sqrt{2}}{1/2} = \sqrt{2}$$

</details>

2. What is the minimum refractive index $\mu$ of a prism of apex angle $A = 60^\circ$ so that no ray of light can emerge from the second face regardless of the angle of incidence?

<details>
<summary>Show Answer & Explanation</summary>

The condition of no emergence is:

$$\mu > \operatorname{cosec}\left(\frac{A}{2}\right)$$

Substituting $A = 60^\circ$:

$$\mu > \operatorname{cosec}(30^\circ) = 2$$

So the refractive index must be greater than $2$.

</details>

3. A thin prism of apex angle $4^\circ$ has refractive indices $\mu_v = 1.54$ and $\mu_r = 1.50$. Find the angular dispersion $\theta$ and the dispersive power $\omega$.

<details>
<summary>Show Answer & Explanation</summary>

First, find the angular dispersion:

$$\theta = (\mu_v - \mu_r)A = (1.54 - 1.50) \times 4^\circ = 0.16^\circ$$

Next, approximate the mean refractive index $\mu_y$:

$$\mu_y \approx \frac{\mu_v + \mu_r}{2} = \frac{1.54 + 1.50}{2} = 1.52$$

Finally, calculate the dispersive power:

$$\omega = \frac{\mu_v - \mu_r}{\mu_y - 1} = \frac{1.54 - 1.50}{1.52 - 1} = \frac{0.04}{0.52} = \frac{1}{13} \approx 0.077$$

</details>

