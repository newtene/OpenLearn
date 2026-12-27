---
deckId: "jee-physics-magnetic-properties-of-matter-magnetic-field-of-bar-magnet-deck-01"
lessonId: "jee-physics-magnetic-properties-of-matter-magnetic-field-of-bar-magnet"
title: "Magnetic Field of a Bar Magnet and Dipole Interactions - Deck 1"
subject: "Physics"
chapter: "Magnetic Properties of Matter"
description: "Covers single pole magnetic fields, exact and approximate axial/equatorial fields of bar magnets, general point magnetic fields, and collinear dipole forces."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-dipole, monopole, definition]
- **Source:** Magnetic Field Due to a Single Pole and a Bar Magnet
- **Front:** What is the fundamental difference between an electric dipole and a bar magnet regarding isolated constituent charges versus poles?
- **Hint:** Think about whether isolated entities of a single sign exist in electricity versus magnetism.
- **Solution:** **Answer:** In electricity, isolated positive ($+q$) or negative ($-q$) charges exist freely in nature. In magnetism, isolated magnetic poles (monopoles of strength $+m$ or $-m$) do not exist; north and south poles are always locked together in pairs.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [magnetic-field, pole-strength, formula]
- **Source:** Magnetic Field Due to a Single Pole and a Bar Magnet
- **Front:** What is the formula for the magnetic field magnitude $B$ produced by an isolated magnetic pole of strength $m$ at distance $r$?
- **Hint:** It resembles Coulomb's law for electrostatics with $\frac{\mu_0}{4\pi}$ replacing $\frac{1}{4\pi\varepsilon_0}$.
- **Solution:** **Answer:** 
$$B = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^2}$$
where $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T m/A}$ and $m$ is the pole strength in $\text{A m}$.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-moment, vector, definition]
- **Source:** Magnetic Field Due to a Single Pole and a Bar Magnet
- **Front:** How is the magnetic dipole moment $\vec{M}$ of a bar magnet defined in terms of its pole strength $m$ and magnetic length $2a$?
- **Hint:** It is a vector pointing in a specific direction between the poles with magnitude equal to pole strength times magnetic length.
- **Solution:** **Answer:** The magnetic dipole moment is defined as $\vec{M} = m(2a)\,\hat{u}$, where $2a$ is the magnetic length and the vector points from the South pole to the North pole.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [axial-field, exact-formula, derivation]
- **Source:** Axial (End-On) Position
- **Front:** What is the exact formula for the magnetic field $B_{\text{axial}}$ on the axis of a finite bar magnet of magnetic length $2l$ (or half-length $l$) at distance $d$ from its center?
- **Hint:** Subtract the inverse-square fields of the two poles at distances $(d-l)$ and $(d+l)$.
- **Solution:** **Answer:** 
$$B_{\text{axial}} = \left(\frac{\mu_0}{4\pi}\right)\frac{2Md}{(d^2 - l^2)^2}$$
derived by combining the fields of the North and South poles over a common denominator.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [short-dipole, axial-field, approximation]
- **Source:** Axial (End-On) Position
- **Front:** How does the exact axial magnetic field formula simplify for a short bar magnet where the distance $r \gg a$?
- **Hint:** Neglect $a^2$ compared to $r^2$ in the exact axial denominator $(r^2 - a^2)^2$.
- **Solution:** **Answer:** 
$$B_{\text{axial}} = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}$$
where $r \gg a$. The field points in the same direction as the magnetic moment $\vec{M}$.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [equatorial-field, broadside-on, approximation]
- **Source:** Equatorial (Broadside-On) Position
- **Front:** What is the formula for the magnetic field $B_{\text{eq}}$ on the equatorial line (perpendicular bisector) of a short bar magnet at distance $r$?
- **Hint:** It has the same $1/r^3$ dependence as the axial field but differs by a factor of 2 and a sign.
- **Solution:** **Answer:** 
$$B_{\text{eq}} = -\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}$$
where the negative sign indicates that the equatorial field vector points antiparallel to the dipole moment $\vec{M}$.

## Card 7
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [axial-field, equatorial-field, ratio]
- **Source:** Equatorial (Broadside-On) Position
- **Front:** For a short bar magnet at the same distance $r$, what is the ratio of the magnitude of the axial field to the equatorial field?
- **Hint:** Compare $2\frac{M}{r^3}$ with $\frac{M}{r^3}$.
- **Solution:** **Answer:** The magnitude of the axial field is exactly twice the equatorial field:
$$\frac{|B_{\text{axial}}}{|B_{\text{eq}}|} = 2 : 1$$

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [general-point, components, derivation]
- **Source:** Magnetic Field at a General Point $(r, \theta)$
- **Front:** How do we resolve the magnetic dipole moment $\vec{M}$ to find the radial ($B_r$) and transverse ($B_n$) field components at a general polar coordinate $(r, \theta)$?
- **Hint:** Split $\vec{M}$ into components parallel and perpendicular to the position vector $\vec{r}$.
- **Solution:** **Answer:** 
1. Resolve $\vec{M}$ into $M\cos\theta$ along $\vec{r}$ (axial position) and $M\sin\theta$ perpendicular to $\vec{r}$ (equatorial position).
2. Apply axial formula to $M\cos\theta$: $B_r = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M\cos\theta}{r^3}$.
3. Apply equatorial formula to $M\sin\theta$: $B_n = \left(\frac{\mu_0}{4\pi}\right)\frac{M\sin\theta}{r^3}$.

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [general-point, magnitude, formula]
- **Source:** Magnetic Field at a General Point $(r, \theta)$
- **Front:** What is the formula for the resultant magnetic field magnitude $B_{\text{res}}$ at a general point $(r, \theta)$ due to a short bar magnet?
- **Hint:** Combine the perpendicular radial and transverse components using Pythagoras theorem and $\sin^2\theta = 1 - \cos^2\theta$.
- **Solution:** **Answer:** 
$$B_{\text{res}} = \frac{\mu_0 M}{4\pi r^3}\sqrt{1 + 3\cos^2\theta}$$
obtained by evaluating $\sqrt{B_r^2 + B_n^2}$.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [general-point, direction, formula]
- **Source:** Magnetic Field at a General Point $(r, \theta)$
- **Front:** If the resultant magnetic field vector at a general point $(r, \theta)$ makes an angle $\phi$ with the radial line $\vec{r}$, what is $\tan\phi$?
- **Hint:** It is the ratio of the transverse component $B_n$ to the radial component $B_r$.
- **Solution:** **Answer:** 
$$\tan\phi = \frac{B_n}{B_r} = \frac{\tan\theta}{2}$$
where $\phi$ is the angle between $\vec{B}_{\text{res}}$ and the position vector $\vec{r}$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [general-point, calculation, worked-example]
- **Source:** Progressive Worked Examples
- **Front:** Find the magnitude of the magnetic field due to a short dipole of moment $M = 1.2\text{ A m}^2$ at $r = 1\text{ m}$ when $\theta = 60^\circ$.
- **Hint:** Use $B_{\text{res}} = \frac{\mu_0 M}{4\pi r^3}\sqrt{1 + 3\cos^2 60^\circ}$ with $\cos 60^\circ = 0.5$.
- **Solution:** **Answer:** 
1. Substitute values: $\cos^2 60^\circ = 0.25$.
2. Compute radical: $\sqrt{1 + 3(0.25)} = \sqrt{7}/2$.
3. Result: $B = 10^{-7} \times \frac{1.2}{1^3} \times \frac{\sqrt{7}}{2} \approx 1.6 \times 10^{-7}\text{ T}$.

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [field-lines, loops, visualization]
- **Source:** Magnetic Lines of Force of a Bar Magnet
- **Asset:** assets/bar-magnet-field-lines.webp
- **Front:** How do magnetic field lines behave inside a bar magnet compared to outside, and what geometric property do they always form?
- **Hint:** Think about where magnetic poles begin and end and whether magnetic monopoles exist.
- **Solution:** **Answer:** Outside the magnet, lines run from North to South. Inside the magnet, they continue from South to North, forming unbroken closed continuous loops because isolated magnetic poles do not exist.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [dipole-force, binomial-expansion, derivation]
- **Source:** Force Between Two Short Collinear Bar Magnets
- **Front:** How is the binomial expansion used to derive the force between two short collinear bar magnets separated by distance $r$?
- **Hint:** Expand $(1 \mp a/r)^{-3}$ for the forces acting on the poles of $M_2$ in the non-uniform field of $M_1$.
- **Solution:** **Answer:** 
1. Write net force $F = 2\left(\frac{\mu_0}{4\pi}\right)M_1 m \left[(r-a)^{-3} - (r+a)^{-3}\right]$.
2. Factor out $r^3$ to get $(1 - a/r)^{-3} - (1 + a/r)^{-3}$.
3. Apply binomial approximation $(1 \mp x)^{-3} \approx 1 \pm 3x$, leaving $\frac{6a}{r}$ inside the bracket, which converts $2am$ to $M_2$.

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dipole-force, inverse-fourth-power, formula]
- **Source:** Force Between Two Short Collinear Bar Magnets
- **Front:** What is the formula for the magnetic force $F_{\text{res}}$ between two short collinear bar magnets of dipole moments $M_1$ and $M_2$ separated by distance $r$?
- **Hint:** It scales inversely with the fourth power of the separation distance $r$.
- **Solution:** **Answer:** 
$$F_{\text{res}} = 6\left(\frac{\mu_0}{4\pi}\right)\frac{M_1 M_2}{r^4}$$
where the force is repulsive when like poles face each other and attractive when unlike poles face each other.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [scaling-law, force, distance]
- **Source:** Progressive Worked Examples
- **Front:** If the distance between two short collinear bar magnets is doubled from $r$ to $2r$, how does the magnetic force between them change?
- **Hint:** Use the $F \propto 1/r^4$ proportionality relation.
- **Solution:** **Answer:** Since $F \propto 1/r^4$, doubling the distance reduces the force by a factor of $2^4 = 16$. The new force is $F' = F / 16$.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, approximation, validity]
- **Source:** Common Mistakes and JEE Traps
- **Front:** When is it invalid to use the short-dipole axial formula $B = 2\left(\frac{\mu_0}{4\pi}\right)\frac{M}{r^3}$?
- **Hint:** Consider the relative magnitude of the magnet half-length $l$ compared to the observation distance $d$.
- **Solution:** **Answer:** It is invalid when the observation distance $d$ is comparable to the half-length $l$ of the magnet (e.g., $l/d \ge 0.1$). In such cases, the exact axial formula $B = \frac{\mu_0}{4\pi}\frac{2Md}{(d^2 - l^2)^2}$ must be used.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, vector-direction, trap]
- **Source:** Common Mistakes and JEE Traps
- **Front:** What is a common conceptual error regarding the direction of the magnetic field vector $\vec{B}$ on the equatorial line of a bar magnet?
- **Hint:** Compare the direction of $\vec{B}_{\text{eq}}$ with the magnetic dipole moment vector $\vec{M}$.
- **Solution:** **Answer:** Assuming $\vec{B}_{\text{eq}}$ points in the same direction as $\vec{M}$. In reality, the equatorial magnetic field vector points **antiparallel** to $\vec{M}$ (from North to South).

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-length, geometric-length, definition]
- **Source:** Magnetic Field Due to A Single Pole and A Bar Magnet
- **Front:** What is the typical ratio of the magnetic length $\ell_m$ to the geometric length $\ell_g$ of a standard bar magnet?
- **Hint:** Magnetic poles do not sit precisely at the extreme physical edges of a magnet.
- **Solution:** **Answer:** The magnetic length $\ell_m$ (separation between effective poles) is slightly less than the geometric length $\ell_g$, typically with a ratio $\ell_m / \ell_g \approx 0.84$.

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [exact-formula, calculation, worked-example]
- **Source:** Progressive Worked Examples
- **Front:** A bar magnet has magnetic length $10\text{ cm}$ ($l = 5\text{ cm}$) and pole strength $12\text{ A m}$. Find its exact axial magnetic field at $d = 20\text{ cm}$ from its center.
- **Hint:** Use $B = \frac{\mu_0}{4\pi}\frac{4mld}{(d^2 - l^2)^2}$ with SI units.
- **Solution:** **Answer:** 
1. Substitute values: $m = 12\text{ A m}$, $l = 0.05\text{ m}$, $d = 0.2\text{ m}$.
2. Numerator: $4(12)(0.05)(0.2) = 0.48$.
3. Denominator: $(0.04 - 0.0025)^2 = 1.40625 \times 10^{-3}$.
4. Result: $B = 10^{-7} \times \frac{0.48}{1.40625 \times 10^{-3}} \approx 3.4 \times 10^{-5}\text{ T}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-mcq, general-point, review]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/magnetic-field-of-bar-magnet.quiz.json
- **Front:** At what angle $\theta$ from the dipole axis of a short bar magnet is the radial magnetic field component $B_r$ equal in magnitude to the transverse component $B_n$?
- **Hint:** Set $B_r = B_n$, which gives $\tan\phi = 1$, and use $\tan\phi = \tan\theta / 2$.
- **Solution:** **Answer:** 
1. Equate components: $B_r = B_n \implies \tan\phi = 1$.
2. Use $\tan\phi = \frac{\tan\theta}{2} = 1 \implies \tan\theta = 2$.
3. Therefore, $\theta = \tan^{-1}(2) \approx 63.4^\circ$.
