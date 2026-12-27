# Lens Combinations, Cutting, Displacement Method, and Silvered Lenses

## Introduction

Real optical instruments such as camera lenses, microscopes, and telescopes rarely rely on a single piece of glass. Instead, they stack multiple lenses together, sometimes in tight contact and sometimes separated by carefully chosen gaps, or even coat one surface of a lens with a reflective silver layer to fold the path of light. In the laboratory, you also need practical ways to measure a lens's focal length without knowing its internal curvature or refractive index, which is where the **displacement method** comes in.

Think of combining lenses like wearing reading glasses on top of contact lenses: each optical element bends the light a little further, and the final image depends on the combined bending power of the whole chain. Similarly, cutting a lens is like slicing a windowpane in different directions some cuts leave the curvature (and therefore the focal length) untouched while dimming the view, whereas other cuts flatten one side and halve the lens's bending power.

Before diving in, make sure you are comfortable with:
- The **thin-lens formula**: $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$
- The **lens-maker's formula**: $\frac{1}{f} = (\mu - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$
- The **Cartesian sign convention** with the optical centre of the lens as the origin
- **Linear magnification** for a lens: $m = \frac{v}{u} = \frac{h_i}{h_o}$

---

## Combination of Thin Lenses in Contact

When two or more thin lenses are placed coaxially, light passes through them one after another. The image formed by the first lens acts as the **object** for the second lens, the image from the second acts as the object for the third, and so on.

Because each lens scales the image size by its own lateral magnification ($m_1, m_2, m_3, \dots$), the **net magnification** of the combined system is the product of the individual magnifications:

$$
m = m_1 \times m_2 \times m_3 \times \dots
$$

### Deriving the Equivalent Focal Length

Suppose two thin lenses of focal lengths $f_1$ and $f_2$ are kept in close contact with their principal axes coinciding. A point object $O$ is placed at distance $u$ from the combination.

For the first lens alone, let the image $I_1$ be formed at distance $v_1$:

$$
\frac{1}{v_1} - \frac{1}{u} = \frac{1}{f_1}
$$

Because the lenses are thin and in contact, $I_1$ is at distance $v_1$ from the second lens as well. Acting as the object for the second lens, $I_1$ produces the final image $I$ at distance $v$:

$$
\frac{1}{v} - \frac{1}{v_1} = \frac{1}{f_2}
$$

Adding these two equations eliminates the intermediate image distance $v_1$:

$$
\frac{1}{v} - \frac{1}{u} = \frac{1}{f_1} + \frac{1}{f_2}
$$

Comparing this with $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$, the combination behaves like a single thin lens of **equivalent focal length** $f$ given by:

$$
\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} + \frac{1}{f_3} + \dots
$$

Remember two essential rules when applying this formula:
1. All focal lengths $f_1, f_2, f_3, \dots$ must be evaluated with respect to the surrounding medium of the whole system.
2. Every focal length must be substituted **with its proper sign** ($+$ for converging, $-$ for diverging). A positive resultant $f$ means the combination acts as a converging lens; a negative $f$ means it acts as a diverging lens.

Since the **power** of a lens in a medium of refractive index $\mu$ is $P = \frac{\mu}{f}$ (in diopters, $\text{D}$, when $f$ is in meters), the powers of lenses in contact simply add algebraically:

$$
P = P_1 + P_2 + P_3 + \dots
$$

### Special Cases for Two Lenses in Contact

| Case | Condition | Resultant Focal Length and Power | Physical Behaviour |
| :--- | :--- | :--- | :--- |
| Equal focal length, opposite nature | $f_1 = -f_2 = f_0$ | $f = \infty$, $P = 0$ | System behaves like a **plane glass plate** |
| Same nature (both converging or both diverging) | $f_1, f_2$ have the same sign | $\frac{1}{f} > \frac{1}{f_1}$ and $\frac{1}{f} > \frac{1}{f_2}$ (in magnitude) | Resultant focal length is **less than the smallest individual** ($f < f_1$ and $f < f_2$) |
| Opposite nature, different focal lengths | $f_1$ and $f_2$ have opposite signs, $\lvert f_1 \rvert \ne \lvert f_2 \rvert$ | Same sign as the lens with the **shorter** focal length | Magnitude of resultant $f$ is **greater than** the shorter focal length |

---

## Combination of Lenses Separated by a Distance

When lenses are separated by a non-zero distance $d$ along a common principal axis, we cannot simply add $\frac{1}{f_1} + \frac{1}{f_2}$ directly for general object positions. Instead, we trace image formation **sequentially**, step by step:

1. Find the image $I_1$ formed by the first lens using $\frac{1}{v_1} - \frac{1}{u_1} = \frac{1}{f_1}$.
2. Determine the object distance $u_2$ for the second lens by accounting for the separation $d$ between the two lenses.
3. Apply the lens formula to the second lens to locate the final image.

### Example 1: Two Converging Lenses Separated by Distance $d$

Two converging lenses $L_1$ ($f_1 = 10\text{ cm}$) and $L_2$ ($f_2 = 20\text{ cm}$) are placed coaxially at a separation $d$. Incident rays are parallel to the principal axis. What should be the value of $d$ so that the final emergent rays are also parallel to the principal axis?

**Idea / Strategy:**  
For the final rays emerging from $L_2$ to be parallel to the principal axis, the intermediate image formed by $L_1$ must lie at the first focal point of $L_2$.

**Step 1: Locate the intermediate image formed by $L_1$.**  
Parallel rays incident on $L_1$ converge at its second focus, which is at a distance $f_1 = 10\text{ cm}$ to the right of $L_1$.

**Step 2: Match with the first focus of $L_2$.**  
Rays diverging from the first focus of $L_2$ (at a distance $f_2 = 20\text{ cm}$ to the left of $L_2$) emerge parallel to the principal axis after passing through $L_2$. Therefore, the second focus of $L_1$ must coincide with the first focus of $L_2$.

**Step 3: Compute the separation $d$.**

$$
d = f_1 + f_2 = 10\text{ cm} + 20\text{ cm} = 30\text{ cm}
$$

Notice also that if the incident parallel beam has radius $r$ on $L_1$, by similar triangles the emergent parallel beam from $L_2$ has radius $r \times \frac{f_2}{f_1} = 2r$, so the diameter of the ray beam becomes wider.

---

## Cutting of Lenses and Recombining the Parts

Imagine slicing a symmetric equi-convex lens (of focal length $f$ and radii of curvature $+R$ and $-R$) in half. Depending on the direction of the cut, the focal length, aperture, and image brightness behave very differently.

From the lens-maker's formula for the original equi-convex lens:

$$
\frac{1}{f} = (\mu - 1)\left(\frac{1}{R} - \frac{1}{-R}\right) = \frac{2(\mu - 1)}{R}
$$

### Cutting Perpendicular to the Principal Axis (Transverse Cut)

If the lens is cut into two equal parts by a vertical plane $CD$ perpendicular to the principal axis, each half becomes a **plano-convex lens** with one curved surface of radius $R$ and one flat surface of radius $\infty$.

Applying the lens-maker's formula to one half (focal length $f'$):

$$
\frac{1}{f'} = (\mu - 1)\left(\frac{1}{R} - \frac{1}{\infty}\right) = \frac{\mu - 1}{R} = \frac{1}{2f}
$$

Therefore:

$$
f' = 2f
$$

- **Focal length:** Doubles ($2f$).
- **Aperture and brightness:** Because the light-transmitting area of each half remains equal to the original lens, neither the **aperture** nor the **image intensity** changes.

### Cutting Along the Principal Axis (Longitudinal Cut)

If the same lens is cut into two equal parts by a horizontal plane $AB$ passing along the principal axis, neither $\mu$, $R_1$, nor $R_2$ changes for either half.

- **Focal length:** Remains unchanged: $f' = f$.
- **Aperture and brightness:** The light-transmitting area of each part becomes **half** of the initial area. Since image intensity $I \propto (\text{Aperture})^2$, the **intensity is reduced to half** and the effective **aperture becomes $\frac{1}{\sqrt{2}}$ times** its initial value.

### Recombining Cut Parts in Contact

When we place the two cut halves back in contact in various orientations, we can find the resultant focal length $F$ using $\frac{1}{F} = \frac{1}{f_1} + \frac{1}{f_2}$:

| Cut Type | Focal Length of Each Half | Recombined Orientation | Equivalent Focal Length $F$ |
| :--- | :--- | :--- | :--- |
| Transverse (vertical cut) | $f' = 2f$ | Placed in contact (curved sides together or flat sides together) | $\frac{1}{F} = \frac{1}{2f} + \frac{1}{2f} \implies F = f$ |
| Longitudinal (horizontal cut) | $f' = f$ | Placed in contact coaxially | $\frac{1}{F} = \frac{1}{f} + \frac{1}{f} \implies F = \frac{f}{2}$ |

---

## Lenses Made of Multiple Refractive-Index Layers

What if a single lens is built out of horizontal layers (or strips) of materials with different refractive indices, such as alternating layers of $\mu_1$ and $\mu_2$?

From the lens-maker's formula, for a fixed geometry ($R_1, R_2$):

$$
\frac{1}{f} \propto (\mu - 1)
$$

For a given wavelength of light, rays passing through layers of refractive index $\mu_1$ experience one focal length, while rays passing through layers of refractive index $\mu_2$ experience a different focal length. Consequently, the lens will have **as many focal lengths and will form as many distinct images as there are different refractive indices ($\mu$'s)** in the lens.

---

## The Displacement Method for a Converging Lens

How can you measure the focal length $f$ of a converging lens in the lab without knowing its radii of curvature? In the **displacement method**, you fix a small object of height $H$ and a screen at a fixed distance $D$ apart, then slide the converging lens between them to find positions where a sharp real image forms on the screen.

![Schematic diagram of the Bessel displacement method showing two lens positions between an object and a screen](assets/bessel-method.webp)
*Figure: Schematic of the displacement (Bessel) method showing the two lens positions that form sharp images on a fixed screen.*

### Deriving the Quadratic Equation and Focal Length Formula

Suppose a sharp image forms on the screen when the lens is at a distance $a$ from the object. Then the image distance is $v = +(D - a)$ and the object distance is $u = -a$. Substituting these into the thin-lens formula:

$$
\frac{1}{D - a} - \frac{1}{-a} = \frac{1}{f}
$$

$$
\frac{1}{D - a} + \frac{1}{a} = \frac{1}{f} \implies \frac{D}{a(D - a)} = \frac{1}{f}
$$

Cross-multiplying gives a quadratic equation in $a$:

$$
a^2 - Da + fD = 0
$$

Because this is a quadratic equation, there are **two possible lens positions** $a_1$ and $a_2$ that produce a sharp image on the screen. From the properties of roots of a quadratic equation:

$$
a_1 + a_2 = D \quad \text{and} \quad a_1 a_2 = fD
$$

Let $d = \lvert a_1 - a_2 \rvert$ be the physical **separation (displacement)** between the two lens positions. Using $(a_1 - a_2)^2 = (a_1 + a_2)^2 - 4a_1 a_2$:

$$
d = \sqrt{D^2 - 4fD}
$$

Squaring both sides and solving for $f$:

$$
d^2 = D^2 - 4fD \implies f = \frac{D^2 - d^2}{4D}
$$

### Minimum Screen-to-Object Distance ($D \ge 4f$)

For the quadratic equation $a^2 - Da + fD = 0$ to have **real** roots (meaning a real image can actually be formed on the screen), its discriminant must be non-negative:

$$
b^2 - 4ac \ge 0 \implies D^2 - 4fD \ge 0 \implies D(D - 4f) \ge 0
$$

Since $D > 0$, we must have:

$$
D \ge 4f \implies D_{\min} = 4f
$$

When $D = 4f$, the displacement $d = 0$, meaning the two lens positions coincide at $a = 2f$ (the midpoint between object and screen). If $D < 4f$, the roots become imaginary and no sharp real image can be formed on the screen for any lens position.

### Lateral Magnification in the Displacement Method

Let $m_1$ and $m_2$ be the lateral magnifications at the two positions $a_1$ and $a_2 = D - a_1$:

$$
m_1 = \frac{v_1}{u_1} = \frac{D - a_1}{-a_1}, \qquad m_2 = \frac{v_2}{u_2} = \frac{a_1}{-(D - a_1)}
$$

Multiplying them together:

$$
m_1 m_2 = \left(\frac{D - a_1}{-a_1}\right)\left(\frac{a_1}{-(D - a_1)}\right) = 1
$$

If $h_1$ and $h_2$ are the image heights in the two cases for an object of height $H$, then $m_1 = -\frac{h_1}{H}$ and $m_2 = -\frac{h_2}{H}$. Since $m_1 m_2 = 1$:

$$
\frac{h_1 h_2}{H^2} = 1 \implies H = \sqrt{h_1 h_2}
$$

---

## Silvered Lenses (Lens-Mirror Combinations)

When one surface of a thin lens is silvered (polished to act as a mirror), light entering the unsilvered face is **refracted** by the lens, **reflected** by the silvered surface, and then **refracted again** as it exits back through the lens. Overall, the system behaves like a single **mirror** with an effective focal length $F$.

![Cross-sectional shapes of converging and diverging lenses including biconvex and plano-convex lenses](assets/lens-shapes.webp)
*Figure: Standard converging and diverging lens profiles, including the plano-convex geometry used in silvered lens combinations.*

The effective focal length $F$ of a silvered thin lens is given by summing the reciprocal focal lengths of every optical event the ray undergoes:

$$
\frac{1}{F} = \sum \frac{1}{f_i}
$$

where each $f_i$ (of the lens or the mirror) is repeated as many times as refraction or reflection occurs. For a single pass in, reflection, and pass out:

$$
\frac{1}{F} = \frac{1}{f} + \frac{1}{f_m} + \frac{1}{f} = \frac{2}{f} + \frac{1}{f_m}
$$

Here, $f$ is the focal length of the lens and $f_m = \frac{R_m}{2}$ is the focal length of the silvered mirror surface (using magnitudes when combining powers of converging elements, or proper signs in general).

### Case 1: Plano-Convex Lens Silvered at Its Plane Surface

- The ray refracts at the convex surface, reflects from the plane mirror ($R_m = \infty$), and refracts again at the convex surface.
- Lens focal length: $\frac{1}{f} = (\mu - 1)\frac{1}{R}$
- Mirror focal length: $\frac{1}{f_m} = \frac{2}{\infty} = 0$

Substituting into $\frac{1}{F} = \frac{2}{f} + \frac{1}{f_m}$:

$$
\frac{1}{F} = \frac{2}{f} \implies F = \frac{f}{2} = \frac{R}{2(\mu - 1)}
$$

### Case 2: Plano-Convex Lens Silvered at Its Convex Surface

- The ray enters through the plane surface, reflects from the silvered convex surface (which acts as a concave mirror of radius $R_m = R$), and exits through the plane surface.
- Lens focal length: $\frac{1}{f} = \frac{\mu - 1}{R}$
- Mirror focal length: $\frac{1}{f_m} = \frac{2}{R}$

Substituting into $\frac{1}{F} = \frac{2}{f} + \frac{1}{f_m}$:

$$
\frac{1}{F} = \frac{2(\mu - 1)}{R} + \frac{2}{R} = \frac{2\mu}{R} \implies F = \frac{R}{2\mu}
$$

### Case 3: General Convex Lens Silvered at Its Second Surface ($R_2$)

For any thin convex lens with radii $R_1$ and $R_2$, if the second convex surface of radius $R_2$ is silvered:

$$
\frac{1}{F} = \frac{2}{f} + \frac{2}{R_2} = 2(\mu - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right) + \frac{2}{R_2}
$$

*(Note: Once you find $F$, treat the silvered lens as a spherical mirror and apply the mirror formula $\frac{1}{v} + \frac{1}{u} = \frac{1}{F}$ to locate the final image.)*

---

## More Worked Examples

### Example 2: Silvered Plano-Convex Lens-Mirror Combination

An object is placed $1\text{ m}$ ($100\text{ cm}$) in front of the curved surface of a plano-convex lens whose flat surface is silvered. A real image is formed $120\text{ cm}$ in front of the lens. What is the focal length $F_L$ of the lens?

**Idea / Strategy:**  
A silvered lens behaves as an equivalent mirror of focal length $F$. Use the mirror formula with the given object and image distances to find $F$, then relate $F$ to $F_L$ and $F_M$.

**Step 1: Find the effective focal length $F$ of the silvered combination.**  
Taking distances in front of the silvered lens as positive (or using the mirror formula with magnitudes since both object and real image are in front of the converging mirror system, $u = 100\text{ cm}$ and $v = 120\text{ cm}$):

$$
\frac{1}{F} = \frac{1}{v} + \frac{1}{u} = \frac{1}{120} + \frac{1}{100} = \frac{5 + 6}{600} = \frac{11}{600}\text{ cm}^{-1}
$$

**Step 2: Relate $F$ to the lens focal length $F_L$ and plane mirror focal length $F_M$.**  
Because the flat surface is silvered, $F_M = \infty$, so $\frac{1}{F_M} = 0$:

$$
\frac{1}{F} = \frac{1}{F_L} + \frac{1}{F_M} + \frac{1}{F_L} = \frac{2}{F_L}
$$

**Step 3: Solve for $F_L$.**

$$
\frac{11}{600} = \frac{2}{F_L} \implies F_L = \frac{1200}{11}\text{ cm} \approx 109.1\text{ cm}
$$

### Example 3: Displacement Method Calculation

In a displacement method experiment, an object and a screen are placed $D = 90\text{ cm}$ apart. A converging lens forms a sharp image on the screen at two positions separated by $d = 30\text{ cm}$. Find (a) the focal length of the lens, and (b) the object height if the two image heights are $8\text{ cm}$ and $2\text{ cm}$.

**Idea / Strategy:**  
Apply the displacement method focal length formula directly for part (a), and use $H = \sqrt{h_1 h_2}$ for part (b).

**Step 1: Find the focal length $f$.**

$$
f = \frac{D^2 - d^2}{4D} = \frac{90^2 - 30^2}{4 \times 90} = \frac{8100 - 900}{360} = \frac{7200}{360} = 20\text{ cm}
$$

*(Check: $D = 90\text{ cm} \ge 4f = 80\text{ cm}$, so real images are indeed possible.)*

**Step 2: Find the object height $H$.**

$$
H = \sqrt{h_1 h_2} = \sqrt{8 \times 2} = \sqrt{16} = 4\text{ cm}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Equivalent focal length (contact) | $\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} + \dots$ | Put $f_i$ with sign ($\text{m}$ or $\text{cm}$) |
| Equivalent power (contact) | $P = P_1 + P_2 + \dots$ | Diopters ($\text{D}$), where $P = \frac{\mu}{f(\text{m})}$ |
| Net magnification | $m = m_1 \times m_2 \times m_3 \times \dots$ | Dimensionless ratio |
| Cut lens (transverse / vertical) | $f' = 2f$ | Same aperture and intensity |
| Cut lens (longitudinal / horizontal) | $f' = f$ | Intensity halves; aperture becomes $\frac{1}{\sqrt{2}}$ times |
| Multi-layer lens | $\frac{1}{f} \propto (\mu - 1)$ | One image per distinct $\mu$ |
| Displacement method quadratic | $a^2 - Da + fD = 0$ | $a$: lens-object distance; $D$: screen-object distance |
| Displacement method focal length | $f = \frac{D^2 - d^2}{4D}$ | $d = \lvert a_1 - a_2 \rvert$, valid for $D \ge 4f$ |
| Displacement method object height | $H = \sqrt{h_1 h_2}$ | Since $m_1 m_2 = 1$ |
| Silvered lens effective focal length | $\frac{1}{F} = \sum \frac{1}{f_i} = \frac{2}{f} + \frac{1}{f_m}$ | Acts as a mirror of focal length $F$ |
| Plano-convex (plane silvered) | $F = \frac{f}{2} = \frac{R}{2(\mu - 1)}$ | $f_m = \infty$ |
| Plano-convex (convex silvered) | $F = \frac{R}{2\mu}$ | $f_m = \frac{R}{2}$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting signs in $\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2}$:**  
   - **Wrong:** Adding magnitudes when a convex lens ($f_1 = 20\text{ cm}$) and a concave lens ($f_2 = 30\text{ cm}$) are in contact.  
   - **Right:** Substitute $f_1 = +20\text{ cm}$ and $f_2 = -30\text{ cm}$ to get $\frac{1}{f} = \frac{1}{20} - \frac{1}{30} = \frac{1}{60}\text{ cm}^{-1}$, so $f = +60\text{ cm}$ (converging).

2. **Confusing transverse and longitudinal lens cuts:**  
   - **Wrong:** Thinking any cut halves the intensity or doubles the focal length.  
   - **Right:** A **transverse** (vertical) cut doubles $f$ ($f' = 2f$) and keeps intensity unchanged; a **longitudinal** (horizontal) cut keeps $f$ unchanged ($f' = f$) and halves the intensity.

3. **Using the lens formula instead of the mirror formula for a silvered lens:**  
   - **Wrong:** Plugging the effective focal length $F$ of a silvered lens into $\frac{1}{v} - \frac{1}{u} = \frac{1}{F}$.  
   - **Right:** A silvered lens reflects light back into the incident medium, so it behaves as a **mirror** always use $\frac{1}{v} + \frac{1}{u} = \frac{1}{F}$.

4. **Ignoring the $D \ge 4f$ condition in the displacement method:**  
   - **Wrong:** Applying $f = \frac{D^2 - d^2}{4D}$ without checking if the screen is far enough from the object.  
   - **Right:** No real image can form on the screen if $D < 4f$.

---

## Quick Check (Try It Yourself)

1. Two thin lenses of focal lengths $+12\text{ cm}$ and $-24\text{ cm}$ are placed in contact. Find the equivalent focal length and state whether the combination is converging or diverging.

<details>
<summary>Show Answer & Explanation</summary>

Using $\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2}$ with $f_1 = +12\text{ cm}$ and $f_2 = -24\text{ cm}$:

$$\frac{1}{f} = \frac{1}{12} + \frac{1}{-24} = \frac{2 - 1}{24} = \frac{1}{24}\text{ cm}^{-1}$$

So $f = +24\text{ cm}$. Because $f > 0$, the combination is **converging** (matching the nature of the shorter-focal-length lens, with magnitude $24\text{ cm} > 12\text{ cm}$).

</details>

2. In a displacement method experiment, the heights of the two sharp images formed on the screen are $h_1 = 9\text{ cm}$ and $h_2 = 4\text{ cm}$. What is the height $H$ of the object?

<details>
<summary>Show Answer & Explanation</summary>

In the displacement method, the two magnifications satisfy $m_1 m_2 = 1$, which gives $H = \sqrt{h_1 h_2}$:

$$H = \sqrt{9 \times 4} = \sqrt{36} = 6\text{ cm}$$

</details>

3. A plano-convex lens of focal length $f = 40\text{ cm}$ in air is silvered at its plane surface. What is the effective focal length $F$ of the resulting lens-mirror combination?

<details>
<summary>Show Answer & Explanation</summary>

For a plano-convex lens silvered at its plane surface, $f_m = \infty$, so:

$$\frac{1}{F} = \frac{2}{f} + \frac{1}{\infty} = \frac{2}{f} \implies F = \frac{f}{2} = \frac{40}{2} = 20\text{ cm}$$

</details>

