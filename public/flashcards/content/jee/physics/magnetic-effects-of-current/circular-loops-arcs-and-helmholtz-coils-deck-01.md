---
deckId: "jee-physics-magnetic-effects-of-current-circular-loops-arcs-and-helmholtz-coils-deck-01"
lessonId: "jee-physics-magnetic-effects-of-current-circular-loops-arcs-and-helmholtz-coils"
title: "Magnetic Field of Circular Loops, Arcs, and Helmholtz Coils: Deck 1"
subject: "Physics"
chapter: "Magnetic Effects of Current"
description: "Core definitions, Biot-Savart derivations at the centre and axis of circular loops and arcs, and directional rules."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circular-loop, biot-savart, centre-field]
- **Source:** lesson-notes

**Front:** Why does bending a straight current-carrying wire into a circular loop concentrate the magnetic field at its centre?

**Hint:** Think about how the magnetic field vector contributions from individual wire elements combine in space.

**Solution:**
**Answer:** Every differential element $d\vec{\ell}$ of the circular loop is equidistant from the centre and perpendicular to the position vector $\vec{r}$. By the right-hand cross product $d\vec{\ell} \times \vec{r}$, the magnetic field contributions $d\vec{B}$ from all elements around the circumference point in the exact same direction, reinforcing each other.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circular-loop, centre-field, formula]
- **Source:** lesson-notes

**Front:** State the exact formula for the magnetic field $B$ at the centre of a circular coil of radius $R$ with $N$ turns carrying current $I$.

**Hint:** The formula involves $\mu_0$, $N$, $I$, and inversely $R$.

**Solution:**
**Answer:** 
$$
B = \frac{\mu_0 N I}{2R}
$$
where $\mu_0$ is the permeability of free space ($4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$), $N$ is the number of turns, $I$ is the current, and $R$ is the radius of the circular loop.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [circular-loop, biot-savart, derivation]
- **Source:** lesson-notes

**Front:** Outline the step-by-step Biot-Savart integration to derive the magnetic field at the centre of a circular loop of radius $R$.

**Hint:** Write $dB$ for a small element $d\ell$, note that $\sin 90^\circ = 1$, and integrate $d\ell$ around the full circumference.

**Solution:**
**Answer:** 
1. By Biot-Savart's law, $dB = \frac{\mu_0}{4\pi}\frac{I\,d\ell \sin 90^\circ}{R^2} = \frac{\mu_0 I}{4\pi R^2}\,d\ell$.
2. All elements contribute in the same direction, so we integrate scalar magnitudes: $B = \int dB = \frac{\mu_0 I}{4\pi R^2} \int_0^{2\pi R} d\ell$.
3. Evaluating the integral over circumference $2\pi R$ yields $B = \frac{\mu_0 I (2\pi R)}{4\pi R^2} = \frac{\mu_0 I}{2R}$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [circular-arc, radius, centre-field]
- **Source:** lesson-notes

**Front:** Express the magnetic field $B_{\text{arc}}$ at the centre of a circular arc of radius $r$ carrying current $i$ that subtends an angle $\theta$ (in radians) at the centre.

**Hint:** Relate arc length $\ell$ to angle $\theta$, and use the fractional turns $N = \frac{\theta}{2\pi}$.

**Solution:**
**Answer:** 
$$
B_{\text{arc}} = \frac{\mu_0}{4\pi}\frac{\theta i}{r} = \frac{B_0}{2\pi}\theta
$$
where $B_0 = \frac{\mu_0 i}{2r}$ is the magnetic field of a full single-turn circular coil.

---

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [circular-arc, semi-circle, quarter-circle]
- **Source:** lesson-notes

**Front:** Compare the magnetic fields at the centre for a full circle ($B_0$), a semi-circle ($B_{\text{semi}}$), and a quarter-circle ($B_{\text{quarter}}$) of the same radius carrying the same current $i$.

**Hint:** Use the fractional number of turns $N = 1$, $\frac{1}{2}$, and $\frac{1}{4}$ respectively.

**Solution:**
**Answer:** 
1. Full circle ($N = 1$): $B_0 = \frac{\mu_0 i}{2r}$.
2. Semi-circle ($N = \frac{1}{2}$, $\theta = \pi$): $B_{\text{semi}} = \frac{\mu_0 i}{4r} = \frac{B_0}{2}$.
3. Quarter-circle ($N = \frac{1}{4}$, $\theta = \frac{\pi}{2}$): $B_{\text{quarter}} = \frac{\mu_0 i}{8r} = \frac{B_0}{4}$.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [right-hand-rule, direction, circular-loop]
- **Source:** lesson-notes

**Front:** State the Right-Hand Thumb Rule for finding the direction of the magnetic field $\vec{B}$ produced by a current-carrying circular loop.

**Hint:** Curl your right-hand fingers in one specific circuit parameter and observe where your thumb points.

**Solution:**
**Answer:** Curl the fingers of your right hand in the direction of the electric current $I$ around the circular loop. Your stretched right thumb then points in the direction of the magnetic field $\vec{B}$ along the axis of the loop.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [face-view-rule, direction, dot-cross]
- **Source:** lesson-notes

**Front:** Using the face-view rule, determine the direction of $\vec{B}$ at the centre of a circular loop when the current flows (a) anticlockwise and (b) clockwise.

**Hint:** Think about standard dot ($\odot$) and cross ($\otimes$) conventions for vectors perpendicular to the page.

**Solution:**
**Answer:** 
(a) **Anticlockwise current:** The magnetic field points towards the viewer (out of the page, denoted by a dot $\odot$).
(b) **Clockwise current:** The magnetic field points away from the viewer (into the page, denoted by a cross $\otimes$).

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [circular-arc, degrees-radians, common-mistakes]
- **Source:** lesson-notes

**Front:** What is the most common mistake when calculating the magnetic field of a circular arc subtending $60^\circ$, and how do you avoid it?

**Hint:** Check whether trigonometric angle units are substituted directly into arc length formulas.

**Solution:**
**Answer:** 
**Wrong:** Substituting $\theta = 60$ directly into $\frac{\theta i}{r}$ without converting to radians.
**Right:** Always convert degrees to radians ($\theta = 60^\circ = \frac{\pi}{3}\text{ rad}$) or use turns $N = \frac{60^\circ}{360^\circ} = \frac{1}{6}$ in $B = \frac{\mu_0 N i}{2r}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [axial-field, biot-savart, symmetry, derivation]
- **Source:** lesson-notes

**Front:** Explain why radial (perpendicular) components of $d\vec{B}$ cancel out when calculating the magnetic field at an axial point $P$ of a circular loop.

**Hint:** Consider diametrically opposite current elements on the circular loop.

**Solution:**
**Answer:** 
1. For any element $d\vec{\ell}$ on the ring, a diametrically opposite element produces an equal and opposite radial component $dB\cos\phi$.
2. Summing around the entire ring, these transverse radial components cancel out in pairs by symmetry.
3. Only the axial components $dB\sin\phi$ point in the same direction and survive integration.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [axial-field, circular-loop, formula]
- **Source:** lesson-notes

**Front:** State the formula for the magnetic field $B$ on the axis of a circular coil of radius $R$ and $N$ turns carrying current $I$ at a distance $x$ from its centre.

**Hint:** The denominator involves $(R^2 + x^2)^{3/2}$ and the numerator has $R^2$.

**Solution:**
**Answer:** 
$$
B = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}
$$
where $x$ is the axial distance from the centre of the coil.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [axial-field, integration, derivation]
- **Source:** lesson-notes

**Front:** Outline the integration steps to obtain $B = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$ on the axis of a circular loop.

**Hint:** Start with $dB = \frac{\mu_0 I d\ell}{4\pi (R^2 + x^2)}$, multiply by $\sin\phi = \frac{R}{\sqrt{R^2 + x^2}}$, and integrate $d\ell$ from $0$ to $2\pi R$.

**Solution:**
**Answer:** 
1. $dB = \frac{\mu_0 I\,d\ell}{4\pi (R^2 + x^2)}$ for an element at slant distance $s = \sqrt{R^2 + x^2}$.
2. Axial component is $dB_{\text{axis}} = dB \sin\phi = \frac{\mu_0 I\,d\ell}{4\pi (R^2 + x^2)} \cdot \frac{R}{\sqrt{R^2 + x^2}}$.
3. Integrating around circumference $2\pi R$ for $N$ turns: $B = N \cdot \frac{\mu_0 I R}{4\pi (R^2 + x^2)^{3/2}} (2\pi R) = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [centre-field, axial-field, ratio]
- **Source:** lesson-notes

**Front:** Write the dimensionless ratio of the centre field $B_{\text{centre}}$ to the axial field $B_{\text{axis}}$ for a circular coil of radius $r$ at axial distance $x$.

**Hint:** Divide $B_{\text{centre}} = \frac{\mu_0 N i}{2r}$ by $B_{\text{axis}} = \frac{\mu_0 N i r^2}{2(r^2 + x^2)^{3/2}}$.

**Solution:**
**Answer:** 
$$
\frac{B_{\text{centre}}}{B_{\text{axis}}} = \left(1 + \frac{x^2}{r^2}\right)^{3/2}
$$

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [axial-field, calculation, special-distance]
- **Source:** lesson-notes

**Front:** What is the ratio $\frac{B_{\text{centre}}}{B_{\text{axis}}}$ and the axial field $B_{\text{axis}}$ at an axial distance $x = \frac{r}{\sqrt{2}}$ from the centre?

**Hint:** Substitute $x = \frac{r}{\sqrt{2}}$ into $\left(1 + \frac{x^2}{r^2}\right)^{3/2}$.

**Solution:**
**Answer:** 
1. $\frac{x^2}{r^2} = \left(\frac{r/\sqrt{2}}{r}\right)^2 = \frac{1}{2}$.
2. Ratio $\frac{B_c}{B_a} = \left(1 + \frac{1}{2}\right)^{3/2} = \left(\frac{3}{2}\right)^{3/2}$.
3. Axial field $B_a = \left(\frac{2}{3}\right)^{3/2} B_c$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-formula, axial-distance, formula]
- **Source:** lesson-notes

**Front:** State the inverse formula for finding the axial distance $x$ where the magnetic field drops to $\frac{1}{n}$ of its centre value ($B_a = \frac{B_c}{n}$).

**Hint:** Start from $\left(1 + \frac{x^2}{r^2}\right)^{3/2} = n$, raise both sides to the power of $\frac{2}{3}$, and solve for $x$.

**Solution:**
**Answer:** 
$$
x = \pm r\sqrt{n^{2/3} - 1}
$$

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-formula, calculation, axial-distance]
- **Source:** lesson-notes

**Front:** A circular coil has radius $r = 6\text{ cm}$. At what axial distance $x$ from the centre is the magnetic field equal to $\frac{1}{8}$ of its centre value?

**Hint:** Use $x = \pm r\sqrt{n^{2/3} - 1}$ with $n = 8$, noting that $8^{2/3} = 4$.

**Solution:**
**Answer:** 
1. Given $n = 8$, compute $n^{2/3} = (8^{1/3})^2 = 2^2 = 4$.
2. Substitute into formula: $x = \pm (6\text{ cm})\sqrt{4 - 1} = \pm 6\sqrt{3}\text{ cm} \approx \pm 10.39\text{ cm}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [far-field, magnetic-dipole, formula]
- **Source:** lesson-notes

**Front:** What does the axial magnetic field formula reduce to in the far-field limit ($x \gg r$), and what physical system does it resemble?

**Hint:** Approximate $(r^2 + x^2)^{3/2} \approx x^3$ and introduce the coil area $A = \pi r^2$.

**Solution:**
**Answer:** 
1. Formula: $B_{\text{axis}} \approx \frac{\mu_0 N I r^2}{2x^3} = \frac{\mu_0}{4\pi}\frac{2 N I A}{x^3}$ where $A = \pi r^2$.
2. It falls off as $\frac{1}{x^3}$, exactly resembling the magnetic field of a short bar magnet (magnetic dipole).

---

## Card 17
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [binomial-approximation, near-centre, formula]
- **Source:** lesson-notes

**Front:** Using the binomial theorem, write the near-centre approximation ($x \ll r$) for the axial magnetic field of a circular coil in terms of $B_{\text{centre}}$.

**Hint:** Expand $B_{\text{axis}} = B_c \left(1 + \frac{x^2}{r^2}\right)^{-3/2}$ keeping the first-order correction term.

**Solution:**
**Answer:** 
$$
B_{\text{axis}} \approx B_{\text{centre}}\left(1 - \frac{3x^2}{2r^2}\right)
$$
This is valid when $x$ is much smaller than the coil radius $r$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [near-centre-approximation, binomial-trap, common-mistakes]
- **Source:** lesson-notes

**Front:** Why is using the near-centre binomial formula $B_a \approx B_c\left(1 - \frac{3x^2}{2r^2}\right)$ invalid when $x = r$?

**Hint:** Test $x = r$ in the binomial expansion versus the exact formula $B = \frac{\mu_0 N I r^2}{2(r^2 + x^2)^{3/2}}$.

**Solution:**
**Answer:** 
**Wrong:** Plugging $x = r$ gives $B_a \approx B_c(1 - \frac{3}{2}) = -\frac{1}{2}B_c$ (physically absurd).
**Right:** The binomial approximation requires $x \ll r$. At $x = r$, $\frac{x}{r} = 1$ is not small, so the full exact formula $B = \frac{B_c}{(1 + 1)^{3/2}} = \frac{B_c}{2\sqrt{2}}$ must be used.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [field-lines, circular-loop, diagram]
- **Source:** lesson-notes
- **Asset:** assets/circular-loop-field-lines.webp

**Front:** Describe the qualitative pattern of magnetic field lines near the centre versus far outside a current-carrying circular loop.

**Hint:** Look at field line spacing and curvature near the axis and outside the conductor loop.

**Solution:**
**Answer:** 
1. Near the centre of the loop, field lines are nearly straight, parallel, and closely spaced, indicating a strong, uniform field region.
2. Near the wire, lines form closed loops encircling the conductor.
3. Far away, field lines bulge outward and loop back around the coil, resembling a dipole field.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-rephrase, centre-field, circular-loop]
- **Source:** lesson-notes

**Front:** A circular loop of radius $R = 20\text{ cm}$ carries a current of $5\text{ A}$. If the loop is reshaped into a circular arc subtending $90^\circ$ ($\frac{\pi}{2}\text{ rad}$) while carrying the same current in the same radius, what is the ratio of the new arc's centre field to the original full loop's centre field?

**Hint:** Use $N_{\text{arc}} = \frac{1}{4}$ versus $N_{\text{loop}} = 1$.

**Solution:**
**Answer:** 
1. Original full loop field: $B_{\text{loop}} = \frac{\mu_0 (1) I}{2R}$.
2. Quarter-circle arc field: $B_{\text{arc}} = \frac{\mu_0 (\frac{1}{4}) I}{2R}$.
3. Ratio $\frac{B_{\text{arc}}}{B_{\text{loop}}} = \frac{1}{4}$ (or $0.25$).
