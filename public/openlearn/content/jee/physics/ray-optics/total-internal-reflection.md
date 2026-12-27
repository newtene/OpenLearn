## Introduction

Have you ever looked up from underwater in a swimming pool and noticed that the surface above you looks like a bright circular window surrounded by a silvery mirror? Or wondered how fiber-optic internet cables carry light signals across oceans without the light leaking out through the transparent glass walls? Both phenomena are governed by **critical angle** and **total internal reflection (T.I.R.)**.

Normally, when light hits the boundary between two transparent materials (such as water and air), part of it passes through (refracts) and part of it bounces back (reflects). However, when light tries to travel from an optically **denser** medium into a **rarer** medium at a steep enough angle, it cannot escape at all. Instead, 100% of the light reflects back into the denser medium, turning the boundary into a perfect mirror.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Refractive index ($n$ or $\mu$) and distinguishing optically denser ($n_d$) vs. rarer ($n_r$) media.
- Snell's Law of refraction: $n_1 \sin i = n_2 \sin r$.
- Basic right-triangle trigonometry ($\sin$, $\cos$, $\tan$).

---

## Critical Angle and Total Internal Reflection

![Ray diagram showing refraction, critical angle grazing at 90 degrees, and total internal reflection as angle of incidence increases](assets/tir-critical-angle-svg.webp)
*Figure: Transition from refraction to critical grazing and Total Internal Reflection as the angle of incidence increases in the denser medium.*

### Why Light Bends Away from the Normal

When a light ray travels from an optically **denser** medium (higher refractive index $n_d$) into an optically **rarer** medium (lower refractive index $n_r$), it bends **away** from the normal, meaning the angle of refraction $r$ is always greater than the angle of incidence $i$ ($r > i$).

As you gradually increase the angle of incidence $i$ in the denser medium, the refracted ray bends closer and closer to the interface until it eventually skims right along the boundary at $r = 90^\circ$.

### Deriving the Critical Angle Formula

The **critical angle ($\theta_C$)** is defined as the angle of incidence in the denser medium for which the angle of refraction in the rarer medium is $90^\circ$.

Applying Snell's Law at the interface when $i = \theta_C$ and $r = 90^\circ$:

$$
n_d \sin \theta_C = n_r \sin 90^\circ
$$

Since $\sin 90^\circ = 1$, we get:

$$
\sin \theta_C = \frac{n_r}{n_d}
$$

Taking the inverse sine gives the critical angle formula:

$$
\theta_C = \sin^{-1}\left(\frac{n_r}{n_d}\right)
$$

When the rarer medium is air or vacuum ($n_r \approx 1$) and the denser medium has refractive index $\mu$, this simplifies to:

$$
\theta_C = \sin^{-1}\left(\frac{1}{\mu}\right)
$$

### What Happens Beyond the Critical Angle?

When the angle of incidence in the denser medium exceeds the critical angle ($i > \theta_C$), Snell's Law would require $\sin r > 1$, which is mathematically impossible. As a result, **refraction stops completely**, and the light ray reflects back into the denser medium obeying the laws of reflection ($r = i$). The interface behaves like a **perfectly reflecting mirror**. This phenomenon is called **Total Internal Reflection (T.I.R.)**.

### Necessary Conditions for T.I.R.

For Total Internal Reflection to occur, **both** of the following conditions must be satisfied simultaneously:

1. **Medium condition:** Light must be incident on the interface from the **optically denser medium** (travelling toward a rarer medium).
2. **Angle condition:** The angle of incidence in the denser medium must be **strictly greater than the critical angle** ($i > \theta_C$).

```mermaid
flowchart TD
    A["Light ray hits interface at angle i"] --> B{"Travelling from denser\nto rarer medium?"}
    B -- "No (rarer to denser)" --> C["Refracts toward normal\n(T.I.R. impossible)"]
    B -- "Yes" --> D{"Compare i with\ncritical angle theta_C"}
    D -- "i < theta_C" --> E["Refracts into rarer medium\n(bends away from normal)"]
    D -- "i = theta_C" --> F["Grazes the interface\n(r = 90 deg)"]
    D -- "i > theta_C" --> G["Total Internal Reflection\n(reflects back with r = i)"]
```

---

## Circle of Illuminance (C.O.I.)

Imagine a point light source $O$ placed at a depth $h$ inside a denser medium (refractive index $\mu_d$) below a flat interface separating it from a rarer medium (refractive index $\mu_r$). Rays leave $O$ in all upward directions, hitting the interface at different angles of incidence:

- **Rays inside the critical cone ($i < \theta_C$):** Refract out into the rarer medium.
- **Boundary rays ($i = \theta_C$):** Graze along the interface at $90^\circ$ to the normal.
- **Rays outside the critical cone ($i > \theta_C$):** Undergo T.I.R. and stay trapped inside the denser medium.

The locus of all points on the interface where rays strike at the critical angle $\theta_C$ forms a circle called the **Circle of Illuminance (C.O.I.)**. An observer in the rarer medium can see light emerging **only** from within this circular patch.

### Radius of the Circle of Illuminance

From the right-angled triangle formed by the vertical depth $h$, the radius $R$ of the circle on the interface, and the critical ray making angle $\theta_C$ with the normal:

$$
\tan \theta_C = \frac{R}{h} \implies R = h \tan \theta_C
$$

Since $\sin \theta_C = \frac{\mu_r}{\mu_d}$, we can use $\cos \theta_C = \sqrt{1 - \sin^2 \theta_C} = \frac{\sqrt{\mu_d^2 - \mu_r^2}}{\mu_d}$ to write $\tan \theta_C$ in terms of the refractive indices:

$$
\tan \theta_C = \frac{\mu_r}{\sqrt{\mu_d^2 - \mu_r^2}}
$$

Therefore, the radius of the Circle of Illuminance is:

$$
R = \frac{h \mu_r}{\sqrt{\mu_d^2 - \mu_r^2}}
$$

For the common case where the rarer medium is air ($\mu_r = 1$) and the denser medium has refractive index $\mu_d = \mu$:

$$
R = \frac{h}{\sqrt{\mu^2 - 1}}
$$

### Blocking Emergent Light with an Opaque Plate

Because all emergent rays pass through the Circle of Illuminance, placing an **opaque circular plate** of radius $R$ directly over the C.O.I. blocks every ray that could have refracted into the rarer medium. Rays hitting outside the plate have $i > \theta_C$ and undergo T.I.R. back into the denser medium. Consequently, **no light escapes into the rarer medium**, and the luminous object $O$ becomes completely invisible from above.

---

## Deviation During Refraction and T.I.R.

The **angle of deviation ($\delta$)** is the angle between the final ray (refracted or reflected) and the original direction of the incident ray. Consider a ray travelling from a denser medium (relative refractive index $\mu = n_d / n_r$) toward a rarer medium, incident at an angle $\alpha$.

### Case 1: Refraction ($\alpha < \theta_C$)

When $\alpha < \theta_C$, the ray refracts into the rarer medium at angle $\beta > \alpha$. By Snell's Law, $\sin \beta = \mu \sin \alpha$, so $\beta = \sin^{-1}(\mu \sin \alpha)$. The ray bends away from the normal by:

$$
\delta = \beta - \alpha = \sin^{-1}(\mu \sin \alpha) - \alpha
$$

As $\alpha$ increases toward $\theta_C$, the refracted angle $\beta$ approaches $\frac{\pi}{2}$ ($90^\circ$). At critical grazing ($\alpha \to \theta_C$), the deviation in the refraction regime reaches its maximum:

$$
\delta_{\max\text{ (refraction)}} = \frac{\pi}{2} - \theta_C
$$

### Case 2: Total Internal Reflection ($\alpha > \theta_C$)

When $\alpha > \theta_C$, the ray undergoes T.I.R. and reflects back into the denser medium at angle $\alpha$ on the other side of the normal. The angle between the incident ray's forward direction and the reflected ray is:

$$
\delta = \pi - 2\alpha
$$

Since $\alpha$ is bounded below by $\theta_C$, $\delta$ is largest just above the critical angle ($\alpha \to \theta_C^+$):

$$
\delta_{\max\text{ (T.I.R.)}} = \pi - 2\theta_C
$$

As $\alpha$ increases further toward grazing incidence ($\alpha = \frac{\pi}{2}$), $\delta$ decreases linearly down to $0$.

---

## Graph of Deviation ($\delta$) vs. Angle of Incidence ($\alpha$)

The relationship between $\delta$ and $\alpha$ has two distinct branches separated by a sudden jump at $\alpha = \theta_C$:

| Incidence Region | Phenomenon | Formula for $\delta$ | Behavior on Graph |
| :--- | :--- | :--- | :--- |
| $0 \le \alpha \le \theta_C$ | Refraction | $\delta = \sin^{-1}(\mu \sin \alpha) - \alpha$ | Curve starts at $(0, 0)$ and rises with increasing slope to $(\theta_C, \frac{\pi}{2} - \theta_C)$ |
| $\alpha = \theta_C$ | Critical transition | Jump discontinuity | $\delta$ jumps vertically from $\frac{\pi}{2} - \theta_C$ to $\pi - 2\theta_C$ |
| $\theta_C < \alpha \le \frac{\pi}{2}$ | Total Internal Reflection | $\delta = \pi - 2\alpha$ | Straight line with slope $-2$, falling from $(\theta_C, \pi - 2\theta_C)$ to $(\frac{\pi}{2}, 0)$ |

Notice that the global maximum deviation for a ray going from denser to rarer medium is always $\pi - 2\theta_C$ (achieved right at the onset of T.I.R.), which is strictly larger than $\frac{\pi}{2} - \theta_C$ because $\theta_C < \frac{\pi}{2}$.

---

## Worked Examples

### Example 1: Ray Incident from Vacuum at Twice the Critical Angle

**Problem:** Find the angle of refraction in a medium ($\mu = 2$) if light is incident in vacuum, making an angle equal to twice the critical angle.

**Idea / Strategy:** Always check the **first condition** for T.I.R. before applying any T.I.R. shortcut. Here, light travels from vacuum (rarer) into the medium ($\mu = 2$, denser), so T.I.R. cannot occur regardless of how large the angle of incidence is.

### Step 1: Find the critical angle $\theta_C$

For the medium-vacuum interface:

$$
\theta_C = \sin^{-1}\left(\frac{1}{\mu}\right) = \sin^{-1}\left(\frac{1}{2}\right) = 30^\circ
$$

Therefore, the angle of incidence in vacuum is:

$$
i = 2\theta_C = 2(30^\circ) = 60^\circ
$$

### Step 2: Apply Snell's Law

Since light travels from vacuum ($n_1 = 1$) into the medium ($n_2 = 2$), refraction occurs:

$$
1 \times \sin 60^\circ = 2 \sin r
$$

$$
\frac{\sqrt{3}}{2} = 2 \sin r \implies \sin r = \frac{\sqrt{3}}{4}
$$

$$
r = \sin^{-1}\left(\frac{\sqrt{3}}{4}\right)
$$

---

### Example 2: Right-Angled Isosceles Prism in Air and Water

**Problem:** A ray of light incident normally on one of the faces of a right-angled isosceles prism ($90^\circ$-$45^\circ$-$45^\circ$) is totally reflected at the hypotenuse $AB$.
(a) What is the minimum value of the refractive index $\mu$ of the material of the prism?
(b) When the prism (with this minimum $\mu$) is immersed in water ($\mu_w = 4/3$), trace the path of the emergent ray for the same incident ray, indicating the angle of refraction.

![Diagram of a right-angled isosceles prism reflecting a normally incident ray via total internal reflection](assets/porro-prism-tir-svg.webp)
*Figure: Total internal reflection inside a right-angled isosceles prism.*

**Idea / Strategy:** A ray entering a face normally ($i_1 = 0^\circ$) passes undeviated ($r_1 = 0^\circ$) and strikes the hypotenuse $AB$ at $i = 45^\circ$. Compare $45^\circ$ with the critical angle $\theta_C$ first in air, then in water.

### Step 1: Minimum refractive index in air

At the hypotenuse $AB$, the angle of incidence is $i = 45^\circ$. For T.I.R. to occur in air:

$$
i > \theta_C \implies \sin i > \sin \theta_C
$$

Substituting $i = 45^\circ$ and $\sin \theta_C = \frac{1}{\mu}$:

$$
\sin 45^\circ > \frac{1}{\mu} \implies \frac{1}{\sqrt{2}} > \frac{1}{\mu} \implies \mu > \sqrt{2}
$$

Thus, the minimum refractive index required is:

$$
\mu_{\min} = \sqrt{2}
$$

### Step 2: Check for T.I.R. when immersed in water

Now the prism ($\mu_g = \sqrt{2}$) is surrounded by water ($\mu_w = 4/3$). The relative refractive index of the prism with respect to water is:

$$
\mu_{\text{rel}} = \frac{\mu_g}{\mu_w} = \frac{\sqrt{2}}{4/3} = \frac{3\sqrt{2}}{4} \approx \frac{4.2}{4}
$$

The new critical angle for the glass-water interface is:

$$
\theta_C = \sin^{-1}\left(\frac{4}{4.2}\right) \approx 72.25^\circ
$$

Since the angle of incidence at $AB$ is $i = 45^\circ < \theta_C$, **T.I.R. will not take place**.

### Step 3: Find the refracted ray angle into water

Applying Snell's Law at the hypotenuse $AB$:

$$
\mu_g \sin i = \mu_w \sin r
$$

$$
\sqrt{2} \sin 45^\circ = \frac{4}{3} \sin r
$$

$$
\sqrt{2} \times \frac{1}{\sqrt{2}} = \frac{4}{3} \sin r \implies 1 = \frac{4}{3} \sin r
$$

$$
\sin r = \frac{3}{4} \implies r = \sin^{-1}\left(\frac{3}{4}\right) \approx 48.6^\circ
$$

So the ray refracts out of the hypotenuse $AB$ into the water at an angle of $48.6^\circ$ with the normal.

---

### Example 3: Two Internal Reflections in a Right Prism

**Problem:** A right prism is made by selecting a proper material and angles $A$ and $B$ ($B \le A$, with $\angle C = 90^\circ$). A ray of light incident normally on face $AB$ must emerge parallel to the incident direction after two internal reflections (first at $P$ on face $AC$, then at $Q$ on face $BC$).
(a) What should be the minimum refractive index $\mu$ for this to be possible?
(b) For $\mu = 5/3$, is it possible to achieve this with angle $B = 30^\circ$?

**Idea / Strategy:** Because the ray enters face $AB$ normally, it travels straight to $P$ on $AC$, reflects to $Q$ on $BC$, and must undergo T.I.R. at **both** $P$ and $Q$. Using the prism's geometry ($\angle A + \angle B = 90^\circ$), express the two internal angles of incidence $i_A$ and $i_B$ in terms of $A$ and $B$.

### Step 1: Relate the angles of incidence to $A$ and $B$

Since $\angle C = 90^\circ$, we have:

$$
A + B = 90^\circ \quad \text{with } B \le A
$$

From the geometry of the triangle and the normals at $P$ and $Q$:

$$
i_A = A \quad \text{and} \quad i_B = B
$$

### Step 2: Find the minimum refractive index $\mu_{\min}$

For T.I.R. to occur at $P$ and at $Q$:

$$
i_A > \theta_C \quad \text{and} \quad i_B > \theta_C
$$

Adding the two inequalities:

$$
i_A + i_B > 2\theta_C \implies A + B > 2\theta_C
$$

Since $A + B = 90^\circ$:

$$
90^\circ > 2\theta_C \implies \theta_C < 45^\circ
$$

Taking the sine of both sides (since $\sin$ is increasing on $[0^\circ, 90^\circ]$):

$$
\sin \theta_C < \sin 45^\circ \implies \frac{1}{\mu} < \frac{1}{\sqrt{2}} \implies \mu > \sqrt{2}
$$

Hence, the minimum refractive index is:

$$
\mu_{\min} = \sqrt{2}
$$

### Step 3: Test feasibility for $\mu = 5/3$ and $B = 30^\circ$

For $B = 30^\circ$, T.I.R. at $Q$ requires:

$$
i_B > \theta_C \implies 30^\circ > \theta_C
$$

$$
\sin 30^\circ > \sin \theta_C \implies \frac{1}{2} > \frac{1}{\mu} \implies \mu > 2
$$

Therefore, achieving T.I.R. at $Q$ when $B = 30^\circ$ requires $\mu_{\min} = 2$. Since the given refractive index is $\mu = \frac{5}{3} \approx 1.67 < 2$, **T.I.R. at $Q$ is not possible** with $\mu = 5/3$ and $B = 30^\circ$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Critical angle (general) | $\theta_C = \sin^{-1}\left(\frac{n_r}{n_d}\right)$ | Angle in denser medium ($n_d$) where $r = 90^\circ$ in rarer medium ($n_r$); degrees or radians |
| Critical angle (denser to air) | $\theta_C = \sin^{-1}\left(\frac{1}{\mu}\right)$ | Special case with $n_r = 1$ and $n_d = \mu$; degrees or radians |
| Radius of Circle of Illuminance | $R = h \tan \theta_C = \frac{h \mu_r}{\sqrt{\mu_d^2 - \mu_r^2}}$ | Radius of emergent light circle on interface for source at depth $h$; same length units as $h$ |
| Deviation (refraction, $\alpha < \theta_C$) | $\delta = \sin^{-1}(\mu \sin \alpha) - \alpha$ | Angle turned by refracted ray ($\mu = n_d / n_r$); radians or degrees |
| Max deviation (refraction) | $\delta_{\max} = \frac{\pi}{2} - \theta_C$ | Deviation at critical grazing ($\alpha \to \theta_C^-$); radians |
| Deviation (T.I.R., $\alpha > \theta_C$) | $\delta = \pi - 2\alpha$ | Angle turned by totally internally reflected ray; radians |
| Max deviation (T.I.R.) | $\delta_{\max} = \pi - 2\theta_C$ | Global maximum deviation (at $\alpha \to \theta_C^+$); radians |

---

## Common Mistakes and JEE Traps

- **Trap 1: Applying T.I.R. when light enters from a rarer medium.**
  - *Wrong:* Seeing $i = 2\theta_C$ in vacuum and concluding T.I.R. occurs.
  - *Right:* T.I.R. is **only** possible when light travels from a **denser** to a **rarer** medium. From vacuum into glass ($\mu = 2$), the ray bends toward the normal and always refracts.

- **Trap 2: Using the air critical angle after immersing a prism in water.**
  - *Wrong:* Keeping $\theta_C = \sin^{-1}(1/\mu_g)$ when the surrounding medium changes from air to water.
  - *Right:* Always recompute $\theta_C = \sin^{-1}(n_r / n_d) = \sin^{-1}(\mu_{\text{water}} / \mu_{\text{glass}})$. Surrounding a glass prism with water increases $\theta_C$ and can stop T.I.R.

- **Trap 3: Checking only the sum $A + B > 2\theta_C$ in a two-reflection prism.**
  - *Wrong:* Assuming $\mu > \sqrt{2}$ guarantees two internal reflections for any $A$ and $B$.
  - *Right:* You must satisfy **each** reflection individually ($i_A > \theta_C$ and $i_B > \theta_C$). Because $B \le A$, the smaller angle $B$ is the bottleneck and requires $\sin B > 1/\mu$.

- **Trap 4: Confusing $\delta_{\max}$ of refraction with $\delta_{\max}$ of T.I.R.**
  - *Wrong:* Thinking the deviation graph is continuous at $\alpha = \theta_C$.
  - *Right:* The $\delta$ vs. $\alpha$ graph jumps discontinuously at $\alpha = \theta_C$ from $\frac{\pi}{2} - \theta_C$ (refraction limit) up to $\pi - 2\theta_C$ (T.I.R. maximum).

---

## Quick Check (Try It Yourself)

1. A light ray travels from a medium of refractive index $\mu = \frac{2}{\sqrt{3}}$ into air. Find the critical angle $\theta_C$ and the maximum possible angle of deviation $\delta_{\max}$ (in degrees) across all angles of incidence.

<details>
<summary>Show Answer & Explanation</summary>

First, find the critical angle using $\sin \theta_C = \frac{1}{\mu}$:

$$
\sin \theta_C = \frac{\sqrt{3}}{2} \implies \theta_C = 60^\circ
$$

In the refraction regime ($\alpha < 60^\circ$), $\delta$ reaches up to $90^\circ - 60^\circ = 30^\circ$. In the T.I.R. regime ($\alpha > 60^\circ$), the maximum deviation occurs just above $\theta_C$:

$$
\delta_{\max} = 180^\circ - 2\theta_C = 180^\circ - 2(60^\circ) = 60^\circ
$$

</details>

2. A point light source is placed at a depth of $h = 4\text{ m}$ below the surface of a liquid of refractive index $\mu = \frac{5}{3}$ (with air above). What is the minimum radius of an opaque circular disc placed on the liquid surface directly above the source so that no light escapes into the air?

<details>
<summary>Show Answer & Explanation</summary>

To block all emergent light, the opaque circular disc must cover the entire Circle of Illuminance:

$$
R = \frac{h}{\sqrt{\mu^2 - 1}}
$$

Substituting $h = 4\text{ m}$ and $\mu = \frac{5}{3}$:

$$
R = \frac{4}{\sqrt{(5/3)^2 - 1}} = \frac{4}{\sqrt{25/9 - 1}} = \frac{4}{\sqrt{16/9}} = \frac{4}{4/3} = 3\text{ m}
$$

</details>

3. A ray of light is incident on a medium of refractive index $\mu = \sqrt{2}$ from air at an angle of incidence $i = 60^\circ$. Does Total Internal Reflection occur? Explain briefly.

<details>
<summary>Show Answer & Explanation</summary>

**No**, Total Internal Reflection does not occur. Even though $\theta_C = \sin^{-1}(1/\sqrt{2}) = 45^\circ$ and $i = 60^\circ > 45^\circ$, the light is travelling from **air (rarer)** into the **medium (denser)**. Because the first condition for T.I.R. (denser to rarer) is violated, the ray refracts into the medium.

</details>

