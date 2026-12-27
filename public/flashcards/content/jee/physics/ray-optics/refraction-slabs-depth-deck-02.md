---
deckId: "jee-physics-ray-optics-refraction-slabs-depth-deck-02"
lessonId: "jee-physics-ray-optics-refraction-slabs-depth"
title: "Apparent Depth, Shift, and Effective Refractive Index"
subject: "Physics"
chapter: "Ray Optics"
description: "Covers apparent depth, apparent shift, apparent velocity, air slabs in water, multiple layers, effective refractive index, and mirror-slab systems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["apparent-depth", "fundamentals"]
- **Source:** "Apparent Depth and Apparent Shift"

**Front:** What physical phenomenon causes the bottom of a swimming pool or a coin in water to appear shallower than its real depth?
**Hint:** Think about how rays bend when passing from water into air.
**Solution:**
**Answer:** Refraction causes rays diverging from an underwater object to bend away from the normal upon entering air, making them appear to originate from a shallower virtual image position.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** ["apparent-depth", "formula"]
- **Source:** "Derivation of Apparent Depth ($d'$)"

**Front:** State the formula for the apparent depth $d'$ of an object at real depth $d$ viewed nearly normally, where $n_i$ is the object's medium and $n_r$ is the observer's medium.
**Hint:** Use the relative refractive index $n_{\text{rel}} = \frac{n_i}{n_r}$.
**Solution:**
**Answer:** The apparent depth formula is $d' = \frac{d}{n_{\text{rel}}} = \frac{d}{(n_i / n_r)}$, where $n_i$ is the refractive index of the medium of incidence and $n_r$ is that of refraction.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ["apparent-depth", "geometry"]
- **Source:** "Derivation of Apparent Depth ($d'$)"

**Front:** Outline the geometric steps and paraxial approximation used to derive the apparent depth formula $d' = \frac{d}{n_{\text{rel}}}$.
**Hint:** Use triangles $OAB$ and $IAB$, then apply $\tan i \approx \sin i$ and Snell's law.
**Solution:**
**Answer:**
1. From triangles $OAB$ and $IAB$, $\frac{\tan i}{\tan r} = \frac{d'}{d}$.
2. For paraxial rays, $\tan i \approx \sin i$ and $\tan r \approx \sin r$.
3. Substitute Snell's law $\frac{\sin i}{\sin r} = \frac{n_r}{n_i}$ to obtain $d' = \frac{d}{n_i/n_r}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** ["apparent-shift", "formula"]
- **Source:** "Apparent Depth and Apparent Shift"

**Front:** What is the formula for the apparent shift $S$ (the distance between real position and apparent image) of an object viewed through a single interface?
**Hint:** Shift is real depth minus apparent depth: $S = d - d'$.
**Solution:**
**Answer:** The apparent shift is given by $S = d - d' = d \left(1 - \frac{1}{n_{\text{rel}}}\right)$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["apparent-velocity", "formula"]
- **Source:** "Apparent Depth and Apparent Shift"

**Front:** How is the apparent velocity $v'$ of an object moving perpendicularly to an interface related to its real velocity $v$ and relative refractive index $n_{\text{rel}}$?
**Hint:** Differentiate the apparent depth relation with respect to time.
**Solution:**
**Answer:** The apparent velocity is given by $v' = \frac{v}{n_{\text{rel}}}$, obtained by differentiating the apparent depth equation with respect to time.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["slab-shift", "formula"]
- **Source:** Apparent Shift Through a Parallel Slab

**Front:** Write the formula for the apparent shift $S$ produced by a parallel glass slab of thickness $t$ and refractive index $\mu$ placed in air.
**Hint:** Substitute $n_{\text{rel}} = \mu$ into the shift formula.
**Solution:**
**Answer:** The apparent shift produced by a slab of thickness $t$ and refractive index $\mu$ in air is $S = t \left(1 - \frac{1}{\mu}\right)$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["shift-direction", "rules"]
- **Source:** "Key Rules for Apparent Shift"

**Front:** In what direction is the apparent shift $S$ always directed when a parallel slab is placed in the path of a light beam?
**Hint:** Think about whether the image moves forward or backward along the ray.
**Solution:**
**Answer:** The apparent shift $S$ is **always in the direction of light** propagation.

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** ["air-slab", "formula"]
- **Source:** "Key Rules for Apparent Shift"

**Front:** What is the apparent shift $S$ produced by an **air slab** (refractive index $1$) of thickness $t$ enclosed inside a surrounding liquid of refractive index $\mu$?
**Hint:** Reverse the relative refractive index $n_{\text{rel}} = \frac{1}{\mu}$.
**Solution:**
**Answer:** The apparent shift for an air slab in medium $\mu$ is $S = t(\mu - 1)$, shifting the image in the direction of light.

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["multiple-slabs", "effective-index"]
- **Source:** "Multiple Slabs and Effective Refractive Index ($\mu_{\text{eff}}$)"

**Front:** Write the formula for the total apparent shift $S$ when $n$ parallel slabs of thicknesses $t_1, t_2, \dots, t_n$ and refractive indices $\mu_1, \mu_2, \dots, \mu_n$ are stacked together.
**Hint:** The total shift is simply the sum of individual shifts.
**Solution:**
**Answer:** The total apparent shift is the algebraic sum of the individual shifts:
$$S = \sum_{i=1}^{n} t_i \left(1 - \frac{1}{\mu_i}\right)$$

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["effective-index", "formula"]
- **Source:** "Multiple Slabs and Effective Refractive Index ($\mu_{\text{eff}}$)"

**Front:** Define the effective refractive index $\mu_{\text{eff}}$ of a combination of multiple parallel transparent layers in terms of their real thicknesses $t_i$ and refractive indices $\mu_i$.
**Hint:** Effective index equals total real depth divided by total apparent depth.
**Solution:**
**Answer:** The effective refractive index is:
$$\mu_{\text{eff}} = \frac{\sum t_i}{\sum \left(\frac{t_i}{\mu_i}\right)} = \frac{d_{\text{AC}}}{d_{\text{AP}}}$$

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** ["apparent-depth", "calculation"]
- **Source:** Example 4: Apparent Depth of an Underwater Object

**Front:** An object lies $100\text{ cm}$ deep in water ($n = \frac{4}{3}$). Viewed normally from air, what is its apparent depth?
**Hint:** Compute $d' = \frac{100}{4/3}$.
**Solution:**
**Answer:**
1. Relative index $n_{\text{rel}} = \frac{4/3}{1} = \frac{4}{3}$.
2. Apparent depth $d' = \frac{100}{4/3} = 75\text{ cm}$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["bird-fish", "relative-velocity"]
- **Source:** Example 6: Relative Velocity of a Bird and a Fish

**Front:** A fish is $36\text{ cm}$ deep in water ($n = \frac{4}{3}$) and a bird is $36\text{ cm}$ above the water. What apparent depth does the fish appear to have when viewed by the bird from air?
**Hint:** Light travels from water to air, so $n_{\text{rel}} = \frac{4/3}{1} = \frac{4}{3}$.
**Solution:**
**Answer:**
1. Object is in water, observer in air, so $n_{\text{rel}} = \frac{4}{3}$.
2. Apparent depth $d'_F = \frac{36}{4/3} = 27\text{ cm}$ below the surface.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["bird-fish", "relative-velocity"]
- **Source:** Example 6: Relative Velocity of a Bird and a Fish

**Front:** Continuing from the previous problem, what apparent height does the bird appear to have when viewed by the fish underwater?
**Hint:** Light travels from air to water, so $n_{\text{rel}} = \frac{1}{4/3} = \frac{3}{4}$.
**Solution:**
**Answer:**
1. Object is in air, observer in water, so $n_{\text{rel}} = \frac{3}{4}$.
2. Apparent height $d'_B = \frac{36}{3/4} = 48\text{ cm}$ above the surface.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["mirror-slab", "reflection"]
- **Source:** Example 8: Glass Slab in Front of a Plane Mirror

**Front:** A $20\text{ cm}$ thick glass slab ($\mu = 1.5$) is placed in front of a plane mirror at $40\text{ cm}$ from a point object. What is the shift $OI_1$ produced on the first pass of light toward the mirror?
**Hint:** Use $S = t\left(1 - \frac{1}{\mu}\right)$ with $t = 20$ and $\mu = 1.5$.
**Solution:**
**Answer:**
1. Shift formula: $S = t\left(1 - \frac{1}{\mu}\right) = 20\left(1 - \frac{2}{3}\right) = \frac{20}{3}\text{ cm}$.
2. The virtual object shifts toward the mirror by $\frac{20}{3}\text{ cm}$.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** ["common-mistakes", "mirror-slab"]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** When calculating the final image position for a glass slab in front of a mirror, why must the slab shift be accounted for *twice* (once on the way to the mirror, once on the way back)?
**Hint:** Light passes through the slab in both directions.
**Solution:**
**Answer:**
1. **Trap:** Forgetting that light traverses the slab twice.
2. **Correction:** Light passes through the slab going toward the mirror (shifting the object) and passes through it again on the way back to the observer (shifting the mirror's image again in the direction of light).

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** ["common-mistakes", "refractive-index"]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** A student always divides the real depth by $\frac{4}{3}$ when calculating apparent depth, regardless of whether a human is looking at a fish or a fish is looking at a human. Why is this incorrect?
**Hint:** $n_{\text{rel}}$ depends on which medium the light starts in and enters.
**Solution:**
**Answer:**
1. **Error:** Assuming $n_{\text{rel}}$ is always $\frac{4}{3}$ (water to air).
2. **Correction:** $n_{\text{rel}} = \frac{n_i}{n_r}$ where $n_i$ is the incident medium (object) and $n_r$ is the refracting medium (observer). When a fish looks at a bird, $n_{\text{rel}} = \frac{1}{4/3} = \frac{3}{4}$.

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["converging-diverging", "shift"]
- **Source:** "Apparent Shift Through a Parallel Slab (Converging & Diverging Beams)"

**Front:** When a parallel glass slab is inserted into a beam of converging or diverging rays, in what direction and by what magnitude does the point of convergence or divergence shift?
**Hint:** The shift formula depends only on slab thickness $t$ and refractive index $\mu$.
**Solution:**
**Answer:**
1. Both converging and diverging ray focal points shift forward by $S = t\left(1 - \frac{1}{\mu}\right)$.
2. The shift is always in the direction of light propagation.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["two-layers", "calculation"]
- **Source:** Example 7: Coin Under Two Liquid Layers

**Front:** A coin lies under two layers: $8\text{ cm}$ of $\mu_1 = \frac{4}{3}$ and $4.5\text{ cm}$ of $\mu_2 = \frac{3}{2}$. What is the total apparent shift?
**Hint:** Sum the individual shifts $t_1\left(1 - \frac{1}{\mu_1}\right) + t_2\left(1 - \frac{1}{\mu_2}\right)$.
**Solution:**
**Answer:**
1. Top layer shift: $8\left(1 - \frac{3}{4}\right) = 2\text{ cm}$.
2. Bottom layer shift: $4.5\left(1 - \frac{2}{3}\right) = 1.5\text{ cm}$.
3. Total shift $S = 2 + 1.5 = 3.5\text{ cm}$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** ["apparent-depth", "diagram"]
- **Source:** "Apparent Depth and Apparent Shift"

**Front:** In a ray diagram for apparent depth, why do the refracted rays diverge as if coming from a shallower point $I$ rather than the actual object $O$?
**Hint:** Rays bend away from the normal when entering a rarer medium.
**Solution:**
**Answer:**
1. As rays pass from a denser to a rarer medium, they bend away from the normal.
2. Extending these refracted rays backward causes them to intersect at a virtual image point $I$ above the real object $O$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** ["quiz-derivative", "apparent-depth"]
- **Source:** "Apparent Depth and Apparent Shift"

**Front:** An object is submerged in a liquid of refractive index $\mu$. If the apparent shift produced by a layer of thickness $t$ is equal to $\frac{t}{3}$, what is the refractive index $\mu$ of the liquid?
**Hint:** Set $t\left(1 - \frac{1}{\mu}\right) = \frac{t}{3}$ and solve for $\mu$.
**Solution:**
**Answer:**
1. Set up equation: $t\left(1 - \frac{1}{\mu}\right) = \frac{t}{3} \implies 1 - \frac{1}{\mu} = \frac{1}{3}$.
2. Solve: $\frac{1}{\mu} = \frac{2}{3} \implies \mu = 1.5$.
