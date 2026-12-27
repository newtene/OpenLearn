---
deckId: "jee-physics-ray-optics-refraction-slabs-depth-deck-01"
lessonId: "jee-physics-ray-optics-refraction-slabs-depth"
title: "Refraction, Snell's Law, and Parallel Slabs"
subject: "Physics"
chapter: "Ray Optics"
description: "Covers refractive index, optical density, Snell's law, parallel slab refraction, lateral shift, and multiple parallel slabs."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["refraction", "optics", "fundamentals"]
- **Source:** "Refraction of Light and Optical Density"

**Front:** What is refraction of light and why does it occur when light crosses a transparent boundary?
**Hint:** Think about what happens to light's speed and path when entering a different medium.
**Solution:**
**Answer:** Refraction is the deviation of light from its straight-line path when crossing the boundary between two transparent media. It occurs because the speed of light changes when passing from one medium to another.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["refractive-index", "optical-density"]
- **Source:** "Refractive Index and Optical Density"

**Front:** How is the absolute refractive index $n$ of a medium related to its relative permittivity $\varepsilon_r$ and relative permeability $\mu_r$?
**Hint:** Recall the electromagnetic wave speed relation in a medium $v = \frac{1}{\sqrt{\mu \varepsilon}}$.
**Solution:**
**Answer:** The absolute refractive index is given by $n = \sqrt{\mu_r \varepsilon_r}$, where $\mu_r$ is the relative permeability and $\varepsilon_r$ is the relative permittivity of the medium.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["normal-incidence", "refraction"]
- **Source:** "Refraction of Light and Optical Density"

**Front:** What happens to a ray of light striking a boundary at normal incidence ($i = 0^\circ$), and is this considered refraction?
**Hint:** Consider the angle of refraction and whether speed or wavelength changes.
**Solution:**
**Answer:** The ray passes straight through without bending ($r = 0^\circ$). Yes, this is still refraction because the speed and wavelength of light change across the boundary.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** ["snells-law", "refraction-formula"]
- **Source:** "Snell's Law Formula"

**Front:** State Snell's Law relating the angles of incidence $i$ and refraction $r$ between two media of refractive indices $n_1$ and $n_2$.
**Hint:** The product of refractive index and sine of angle is constant across the boundary.
**Solution:**
**Answer:** Snell's law states that $n_1 \sin i = n_2 \sin r$, where $n_1$ and $n_2$ are the refractive indices of the first and second media respectively.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["wavelength", "frequency", "speed"]
- **Source:** "Snell's Law Formula"

**Front:** How do the speed $v$, wavelength $\lambda$, and frequency $f$ of light change when traveling from medium $1$ to medium $2$? Which of these quantities remains invariant?
**Hint:** Frequency is determined entirely by the source.
**Solution:**
**Answer:** The ratio is given by $\frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2} = \frac{n_2}{n_1}$. The **frequency $f$ remains invariant** across the boundary, while $v$ and $\lambda$ change proportionally.

## Card 6
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** ["bending", "rarer-to-denser"]
- **Source:** "Special Cases of Bending"

**Front:** When light passes from an optically rarer medium to an optically denser medium ($n_1 < n_2$), how does the ray bend relative to the normal, and what is its deviation $\delta$?
**Hint:** Compare $r$ and $i$ using Snell's law.
**Solution:**
**Answer:** The ray bends **towards the normal** ($r < i$), and the angle of deviation is given by $\delta = i - r$.

## Card 7
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** ["bending", "denser-to-rarer"]
- **Source:** "Special Cases of Bending"

**Front:** When light passes from an optically denser medium to an optically rarer medium ($n_1 > n_2$), how does the ray bend relative to the normal, and what is its deviation $\delta$?
**Hint:** Compare $r$ and $i$ when moving into a faster medium.
**Solution:**
**Answer:** The ray bends **away from the normal** ($r > i$), and the angle of deviation is given by $\delta = r - i$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ["multiple-slabs", "snells-law"]
- **Source:** "Refraction Through Multiple Parallel Slabs"

**Front:** For a stack of $m$ parallel slabs with refractive indices $n_1, n_2, \dots, n_m$, what is the exact relationship between the angle of incidence $\theta_1$ in the first medium and the angle $\theta_m$ in the final medium?
**Hint:** Use alternate interior angles at each parallel interface.
**Solution:**
**Answer:** 
1. Apply Snell's law at each consecutive interface: $n_1 \sin \theta_1 = n_2 \sin \theta_2 = \dots = n_m \sin \theta_m$.
2. All intermediate terms cancel out.
3. Therefore, $n_1 \sin \theta_1 = n_m \sin \theta_m$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["variable-index", "trajectory"]
- **Source:** "Continuous Variation: Variable Refractive Index Slab $n(y)$"

**Front:** In a medium with a continuously varying refractive index $n(y)$, how is the local slope $\frac{dy}{dx}$ of the light ray's trajectory related to the angle of incidence $i$?
**Hint:** Relate the tangent angle $\theta$ of the ray to the normal angle $i$.
**Solution:**
**Answer:**
1. The tangent angle $\theta$ of the ray with the $x$-axis is related to the normal angle $i$ by $\theta = 90^\circ - i$.
2. Therefore, the slope is $\frac{dy}{dx} = \tan \theta = \cot i$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** ["variable-index", "integration"]
- **Source:** Example 3: Grazing Incidence in a Variable Refractive Index Slab

**Front:** A light ray enters a slab of refractive index $n(y) = \sqrt{y^{3/2} + 1}$ at grazing incidence ($i = 90^\circ, y = 0$). Derive the differential equation for its trajectory $\frac{dy}{dx}$.
**Hint:** Use $n(y) \sin i = \text{constant}$ and $\cot i = \frac{\cos i}{\sin i}$.
**Solution:**
**Answer:**
1. Invariant relation: $(1)\sin 90^\circ = n(y)\sin i \implies \sin i = \frac{1}{n(y)}$.
2. Then $\cos i = \sqrt{1 - \sin^2 i} = \frac{\sqrt{n^2 - 1}}{n}$.
3. Slope is $\frac{dy}{dx} = \cot i = \frac{\cos i}{\sin i} = \sqrt{n(y)^2 - 1} = y^{3/4}$.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["parallel-slab", "lateral-shift"]
- **Source:** "Refraction Through a Single Parallel Slab"

**Front:** When a ray of light passes through a parallel-sided glass slab surrounded by air on both sides, how does the emergent ray relate to the incident ray?
**Hint:** Check the angle of emergence $e$ using the multiple slab rule.
**Solution:**
**Answer:** The emergent ray is **strictly parallel** to the incident ray (because the surrounding medium on both sides is identical), but it undergoes a perpendicular displacement called lateral shift.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["lateral-shift", "formula"]
- **Source:** "Derivation of Lateral Shift"

**Front:** Write the formula for the lateral shift $d$ of a light ray passing through a parallel glass slab of thickness $t$, angle of incidence $i$, and angle of refraction $r$.
**Hint:** Lateral shift $d = L \sin(i - r)$ where $L = \frac{t}{\cos r}$.
**Solution:**
**Answer:** The lateral shift formula is:
$$d = \frac{t \sin(i - r)}{\cos r}$$

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ["lateral-shift", "geometry"]
- **Source:** "Derivation of Lateral Shift"

**Front:** Outline the two key geometric steps used to derive the lateral shift formula $d = \frac{t \sin(i - r)}{\cos r}$ for a parallel slab of thickness $t$.
**Hint:** Find the path length $L$ inside the slab using $\cos r$, then use $\sin(i - r)$.
**Solution:**
**Answer:**
1. The path length of the ray inside the slab of thickness $t$ is $L = \frac{t}{\cos r}$.
2. The perpendicular lateral shift is $d = L \sin(i - r) = \frac{t \sin(i - r)}{\cos r}$.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** ["common-mistakes", "snells-law"]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** What is the most common student error when applying Snell's Law $n_1 \sin i = n_2 \sin r$, and how should angles always be measured?
**Hint:** Think about the boundary interface versus the perpendicular.
**Solution:**
**Answer:** 
1. **Error:** Measuring angles $i$ and $r$ from the surface interface instead of the normal.
2. **Correction:** Always measure angles $i$ and $r$ from the **normal** perpendicular to the boundary interface.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["slab", "surrounding-medium"]
- **Source:** "Refraction Through a Single Parallel Slab"

**Front:** Under what exact condition is the emergent ray from a parallel glass slab parallel to the incident ray? What happens if the media on either side of the slab differ?
**Hint:** Look at the product $n_1 \sin \theta_1 = n_m \sin \theta_m$.
**Solution:**
**Answer:**
1. The emergent ray is parallel to the incident ray **only if the surrounding medium on both sides of the slab is identical** ($n_1 = n_m$).
2. If the surrounding media differ, the emergent angle differs from $i$, so the emergent ray is not parallel.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["water-glass", "snells-law"]
- **Source:** Example 1: Water-Glass Interface Refraction

**Front:** A beam of light passes from water ($n_w = \frac{4}{3}$) to glass ($n_g = \frac{3}{2}$) at an angle of refraction of $37^\circ$ ($\sin 37^\circ = \frac{3}{5}$). Set up the equation to find the angle of incidence $\theta$.
**Hint:** Apply $n_w \sin \theta = n_g \sin 37^\circ$.
**Solution:**
**Answer:**
1. Write Snell's law: $\frac{4}{3} \sin \theta = \frac{3}{2} \left(\frac{3}{5}\right)$.
2. Simplify: $\frac{4}{3} \sin \theta = \frac{9}{10} \implies \sin \theta = \frac{27}{40} = 0.675$.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["lateral-shift", "calculation"]
- **Source:** Example 2: Lateral Shift Through a Glass Slab

**Front:** Find the lateral shift for a $10\text{ cm}$ thick glass slab in air when $i = 60^\circ$ and $r = 45^\circ$. Leave in exact radical form.
**Hint:** Use $d = \frac{t \sin(i - r)}{\cos r}$ with $\sin 15^\circ$.
**Solution:**
**Answer:**
1. Substitute values: $d = \frac{10 \sin(60^\circ - 45^\circ)}{\cos 45^\circ} = \frac{10 \sin 15^\circ}{1/\sqrt{2}}$.
2. Result: $d = 10\sqrt{2} \sin 15^\circ\text{ cm}$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** ["emergent-ray", "traps"]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** A student assumes that whenever light passes through any glass slab, the emergent ray is always parallel to the incident ray. Is this true? Explain.
**Hint:** Recall the multi-slab relation $n_1 \sin \theta_1 = n_m \sin \theta_m$.
**Solution:**
**Answer:**
1. **False.** The emergent ray is parallel to the incident ray *only* if the initial and final surrounding media are identical ($n_1 = n_m$).
2. If the slab is placed between air and water, $n_1 \neq n_m$, so the emergent ray bends relative to the initial incident direction.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** ["snells-law", "diagram"]
- **Source:** Snell's Law and Bending of Light

**Front:** In a standard ray diagram showing refraction across a flat boundary between two media, how is the angle of deviation $\delta$ defined in terms of $i$ and $r$?
**Hint:** Deviation is the angle between the undeviated straight path and the actual refracted path.
**Solution:**
**Answer:**
1. Deviation $\delta$ is the angle between the extended incident ray and the refracted ray.
2. For rarer to denser ($i > r$), $\delta = i - r$. For denser to rarer ($r > i$), $\delta = r - i$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** ["quiz-derivative", "multiple-slabs"]
- **Source:** "Refraction Through Multiple Parallel Slabs"

**Front:** A ray of light passes through three parallel layers of refractive indices $1.0$, $1.5$, and $1.33$ at an angle of incidence of $30^\circ$ in air. What is the sine of the angle of refraction in the final water layer?
**Hint:** Use the multi-slab shortcut $n_1 \sin \theta_1 = n_m \sin \theta_m$ where intermediate layers cancel.
**Solution:**
**Answer:**
1. Apply the multi-slab invariant: $n_{\text{air}} \sin 30^\circ = n_{\text{water}} \sin \theta_m$.
2. Substitute values: $1.0 \times 0.5 = \frac{4}{3} \sin \theta_m \implies \sin \theta_m = \frac{3}{8} = 0.375$.
