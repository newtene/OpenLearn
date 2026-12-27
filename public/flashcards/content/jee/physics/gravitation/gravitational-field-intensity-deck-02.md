---
deckId: "jee-physics-gravitation-gravitational-field-intensity-deck-02"
lessonId: "jee-physics-gravitation-gravitational-field-intensity"
title: "Gravitational Field Intensity: Continuous Mass Distributions and Spheres"
subject: "Physics"
chapter: "Gravitation"
description: "Covers continuous mass distributions (rings, discs), spherical shells, solid spheres, and planet comparisons."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [continuous-mass, integration]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What general approach is used to find the gravitational field intensity of a continuous mass distribution instead of a point mass?

**Hint:**
Think about breaking a macroscopic object into infinitesimal mass elements $dm$.

**Solution:**
**Answer:**
1. The continuous body is divided into tiny elemental masses $dm$.
2. Each element $dm$ is treated as a point mass to write its infinitesimal field contribution $d\vec{E} = \frac{G\,dm}{r^2}\hat{r}$.
3. The net field is obtained by integrating these contributions vectorially over the entire body: $\vec{E} = \int d\vec{E}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ring, axial-field, formula]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What is the formula for the gravitational field intensity at an axial distance $x$ from the centre of a uniform circular ring of mass $M$ and radius $R$?

**Hint:**
Consider how perpendicular components cancel out by symmetry and axial components integrate.

**Solution:**
**Answer:**
1. The magnitude of the gravitational field on the axis of a uniform ring is:
$$
E = \frac{G M x}{(R^2 + x^2)^{3/2}}
$$
2. The field is directed toward the centre of the ring along its axis.

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [ring, integration, derivation]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Explain why the perpendicular components of the gravitational field cancel out when calculating the axial field of a uniform circular ring.

**Hint:**
Think about diametrically opposite mass elements on the ring.

**Solution:**
**Answer:**
1. For every mass element $dm$ on one side of the ring, there is a diametrically opposite element $dm$ on the other side.
2. Their perpendicular field components with respect to the axis are equal in magnitude but opposite in direction, so they cancel out completely in pairs.
3. Only the components parallel to the axis add up constructively.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [ring, maximum-field, calculus]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
At what axial distance $x$ from the centre of a uniform circular ring of radius $R$ is the gravitational field intensity maximum?

**Hint:**
Differentiate the ring field expression $E(x)$ with respect to $x$ and set $\frac{dE}{dx} = 0$.

**Solution:**
**Answer:**
1. Given $E = \frac{GMx}{(R^2 + x^2)^{3/2}}$, setting $\frac{dE}{dx} = 0$ yields:
$$
R^2 - 2x^2 = 0 \implies x = \frac{R}{\sqrt{2}}
$$
2. At $x = \frac{R}{\sqrt{2}}$, the gravitational field intensity reaches its maximum value.

---

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [disc, axial-field, formula]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Write the formula for the gravitational field intensity at an axial distance $x$ from the centre of a uniform circular disc of mass $M$ and radius $R$.

**Hint:**
Think of a disc as a collection of concentric circular rings of varying radii.

**Solution:**
**Answer:**
1. Integrating the ring formula across radial strips from $r = 0$ to $r = R$ gives the disc axial field:
$$
E = \frac{2 G M}{R^2}\left[1 - \frac{x}{\sqrt{x^2 + R^2}}\right]
$$
2. The field is directed toward the centre of the disc along its axis.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ring-vs-disc, approximation]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
How does the axial gravitational field formula of a disc reduce to that of a point mass when the distance $x$ is much greater than the disc radius $R$ ($x \gg R$)?

**Hint:**
Use binomial approximation or Taylor expansion on $\frac{1}{\sqrt{x^2 + R^2}}$.

**Solution:**
**Answer:**
1. For $x \gg R$, express the radical as $\frac{1}{\sqrt{x^2+R^2}} = \frac{1}{x}\left(1 + \frac{R^2}{x^2}\right)^{-1/2} \approx \frac{1}{x}\left(1 - \frac{R^2}{2x^2}\right)$.
2. Substituting into the disc formula:
$$
E \approx \frac{2GM}{R^2}\left[1 - \left(1 - \frac{R^2}{2x^2}\right)\right] = \frac{2GM}{R^2}\left(\frac{R^2}{2x^2}\right) = \frac{GM}{x^2}
$$
3. Thus, at large distances, a disc behaves like a point mass $M$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [spherical-shell, shell-theorem]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What is the gravitational field intensity of a uniform spherical shell of mass $M$ and radius $R$ at an external point ($r \ge R$)?

**Hint:**
By shell theorem, how does a spherical shell behave for points outside its boundary?

**Solution:**
**Answer:**
1. For an external point ($r \ge R$), a uniform spherical shell behaves as if its entire mass $M$ were concentrated at its centre.
2. The formula is:
$$
E = \frac{G M}{r^2}
$$

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [spherical-shell, interior-field, common-mistakes]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What is the gravitational field intensity inside a uniform hollow spherical shell ($r < R$), and why do opposing gravitational pulls cancel out?

**Hint:**
Consider a test mass inside the cavity and the solid angle contributions from opposite sides of the shell.

**Solution:**
**Answer:**
1. The gravitational field intensity inside a uniform spherical shell is exactly **$0$** ($E = 0$).
2. Although a test mass closer to one side is pulled more strongly, the larger surface area (and thus larger mass) of the farther side compensates exactly, resulting in zero net field everywhere inside.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [solid-sphere, exterior-field]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What is the gravitational field intensity due to a uniform solid sphere of mass $M$ and radius $R$ at an external point where $r > R$?

**Hint:**
Apply Newton's shell theorem for spherically symmetric bodies outside their radius.

**Solution:**
**Answer:**
1. For any point outside a uniform solid sphere ($r > R$), the sphere behaves as a point mass concentrated at its centre.
2. The formula is:
$$
g = \frac{G M}{r^2}
$$

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [solid-sphere, interior-field]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What is the formula for the gravitational field intensity inside a uniform solid sphere of mass $M$ and radius $R$ at a distance $r$ from the centre ($r < R$)?

**Hint:**
Only the mass enclosed within the concentric sphere of radius $r$ contributes to the gravitational field.

**Solution:**
**Answer:**
1. Enclosed mass: $M_{\text{enclosed}} = M \left(\frac{r}{R}\right)^3$.
2. Applying Newton's law for the enclosed mass:
$$
g = \frac{G M_{\text{enclosed}}}{r^2} = \frac{G M r}{R^3}
$$
3. In terms of uniform density $\rho$: $g = \frac{4}{3}\pi G \rho r$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [solid-sphere, density-form, derivation]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Derive the interior gravitational field of a uniform solid sphere in terms of its uniform density $\rho$, radius $R$, and radial distance $r$.

**Hint:**
Express mass $M$ as $\frac{4}{3}\pi R^3 \rho$ and substitute into the interior field formula.

**Solution:**
**Answer:**
1. Interior field formula: $g = \frac{G M r}{R^3}$.
2. Substitute total mass $M = \frac{4}{3}\pi R^3 \rho$:
$$
g = \frac{G \left(\frac{4}{3}\pi R^3 \rho\right) r}{R^3} = \frac{4}{3}\pi G \rho r
$$
3. Thus, interior field is directly proportional to radial distance $r$ ($g \propto r$).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [solid-sphere, surface-field, max-field]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
At what radial distance $r$ from the centre does a uniform solid sphere achieve its maximum gravitational field intensity, and what is that maximum value?

**Hint:**
Compare interior ($g \propto r$) and exterior ($g \propto \frac{1}{r^2}$) variations.

**Solution:**
**Answer:**
1. Inside ($r < R$), $g$ increases linearly with $r$: $g = \frac{GMr}{R^3}$.
2. Outside ($r > R$), $g$ decreases inversely as $r^2$: $g = \frac{GM}{r^2}$.
3. Therefore, the maximum field occurs at the surface ($r = R$), with magnitude $g_{\max} = \frac{GM}{R^2}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [planets, equal-mass, surface-gravity]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Two planets $A$ and $B$ have equal mass ($m_A = m_B$), but planet $A$ has twice the radius of planet $B$ ($R_A = 2R_B$). What is the ratio of their surface gravitational field intensities $E_A / E_B$?

**Hint:**
Use the surface field formula $E = \frac{Gm}{R^2}$ and take the ratio.

**Solution:**
**Answer:**
1. Surface field formula: $E = \frac{Gm}{R^2}$.
2. Since masses are equal ($m_A = m_B$), the field is inversely proportional to $R^2$:
$$
\frac{E_A}{E_B} = \frac{R_B^2}{R_A^2} = \left(\frac{R_B}{2R_B}\right)^2 = \frac{1}{4}
$$
3. The ratio $E_A / E_B$ is $1 : 4$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [planets, equal-density, surface-gravity]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
Two planets $A$ and $B$ have the same uniform density $\rho$, and planet $A$ has twice the radius of planet $B$ ($R_A = 2R_B$). What is the ratio of their surface gravitational field intensities $E_A / E_B$?

**Hint:**
Express surface field in terms of density: $E = \frac{4}{3}\pi G \rho R$.

**Solution:**
**Answer:**
1. Express surface field using density: $E = \frac{4}{3}\pi G \rho R$.
2. For equal density ($\rho_A = \rho_B$), the field is directly proportional to radius $R$:
$$
\frac{E_A}{E_B} = \frac{R_A}{R_B} = \frac{2R_B}{R_B} = 2
$$
3. The ratio $E_A / E_B$ is $2 : 1$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [solid-sphere, common-mistakes, interior-field]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What is the common mistake students make regarding the gravitational field inside a uniform solid sphere compared to a hollow spherical shell?

**Hint:**
Think about whether mass inside a radius $r$ contributes to the field at point $r$.

**Solution:**
**Answer:**
1. *Wrong:* Assuming the gravitational field is zero everywhere inside a uniform solid sphere (confusing it with a hollow shell).
2. *Right:* Inside a solid sphere ($r < R$), the mass enclosed within radius $r$ exerts a net attractive pull, giving $g = \frac{GMr}{R^3}$. Only the outer shell mass (where $r' > r$) contributes zero net force.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cavity, solid-sphere, superposition]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
A spherical cavity of radius $R/2$ is carved out from a uniform solid sphere of radius $R$ and mass $M$. What is the gravitational field intensity at the centre of the cavity?

**Hint:**
Treat the system as a complete solid sphere minus the smaller sphere representing the cavity.

**Solution:**
**Answer:**
1. By superposition, the field at any point inside the cavity is the vector difference between the field due to the complete solid sphere and the field due to the removed smaller sphere.
2. At the centre of the cavity, the distance from the large sphere's centre is vector $\vec{d}$, and the cavity centre coincides with the small sphere's centre where its field is zero.
3. Using the uniform solid sphere field formula for displacement $\vec{d}$, the resulting field inside the cavity is uniform and depends only on position offset and density.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tunnel, earth, simple-harmonic-motion]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
If a smooth tunnel is bored straight through the Earth passing through its centre, how does the gravitational field intensity vary with distance $r$ from the centre for $r < R$?

**Hint:**
Use the interior solid sphere formula $g = \frac{GMr}{R^3}$.

**Solution:**
**Answer:**
1. Inside the Earth ($r < R$), $g(r) = \frac{GM}{R^3} r$.
2. Since $\frac{GM}{R^3}$ is constant, $g$ is directly proportional to $r$ ($g \propto r$).
3. This linear restoring field leads to simple harmonic motion for any particle dropped into the tunnel.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ring, axial-field, evaluation]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What does the axial gravitational field formula of a uniform ring, $E = \frac{GMx}{(R^2+x^2)^{3/2}}$, yield at the exact centre of the ring ($x = 0$)?

**Hint:**
Substitute $x = 0$ into the equation.

**Solution:**
**Answer:**
1. Substitute $x = 0$ into $E = \frac{GMx}{(R^2+x^2)^{3/2}}$:
$$
E = \frac{GM(0)}{(R^2 + 0)^{3/2}} = 0
$$
2. At the exact centre of a uniform ring, the gravitational field intensity is zero due to complete symmetrical cancellation.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [disc, axial-field, special-cases]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.md

**Front:**
What is the gravitational field intensity at the surface of a uniform circular disc ($x = 0$) at its centre, according to the axial disc formula?

**Hint:**
Substitute $x = 0$ into $E = \frac{2GM}{R^2}\left[1 - \frac{x}{\sqrt{x^2+R^2}}\right]$.

**Solution:**
**Answer:**
1. Substitute $x = 0$:
$$
E = \frac{2GM}{R^2}\left[1 - \frac{0}{R}\right] = \frac{2GM}{R^2}
$$
2. The gravitational field intensity at the centre of a uniform circular disc is $\frac{2GM}{R^2}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [solid-sphere, ratio, review-quiz]
- **Source:** public/openlearn/content/jee/physics/gravitation/gravitational-field-intensity.quiz.json

**Front:**
A uniform solid sphere of mass $M$ and radius $R$ has gravitational field $g_1$ at distance $r_1 = \frac{R}{2}$ from its centre and $g_2$ at distance $r_2 = 2R$ from its centre. What is the ratio $g_1 : g_2$?

**Hint:**
Use the interior formula for $r_1 < R$ and the exterior formula for $r_2 > R$.

**Solution:**
**Answer:**
1. Interior field at $r_1 = R/2$: $g_1 = \frac{GMr_1}{R^3} = \frac{GM(R/2)}{R^3} = \frac{GM}{2R^2}$.
2. Exterior field at $r_2 = 2R$: $g_2 = \frac{GM}{r_2^2} = \frac{GM}{(2R)^2} = \frac{GM}{4R^2}$.
3. Ratio: $\frac{g_1}{g_2} = \frac{1/2}{1/4} = 2 : 1$.
