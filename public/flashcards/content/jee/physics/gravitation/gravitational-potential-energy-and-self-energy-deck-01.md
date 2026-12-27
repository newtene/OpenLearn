---
deckId: "jee-physics-gravitation-gravitational-potential-energy-and-self-energy-deck-01"
lessonId: "jee-physics-gravitation-gravitational-potential-energy-and-self-energy"
title: "Gravitational Potential Energy and Self Energy - Deck 1"
subject: "Physics"
chapter: "Gravitation"
description: "Core definitions, formulas, derivations, applications, traps, diagrams, and quizzes covering gravitational potential energy, energy conservation, null points, and self-energy."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitational-potential-energy, mechanics, reference-point]
- **Source:** lesson-notes-1

**Front:** Why is the reference point for gravitational potential energy in celestial mechanics chosen at infinite separation ($r \to \infty$) rather than at Earth's surface?

**Hint:** Think about where gravitational influence vanishes and how universal formulas behave.

**Solution:**
**Answer:** At infinite separation ($r \to \infty$), the gravitational force between masses approaches zero, providing a natural, universal reference where $U = 0$ independent of local geometry.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitational-potential-energy, sign-convention, work-done]
- **Source:** lesson-notes-1

**Front:** What does a negative sign in the gravitational potential energy formula $U = -\frac{GMm}{r}$ physically signify?

**Hint:** Consider whether masses attract or repel, and the work required to separate them.

**Solution:**
**Answer:** The negative sign indicates a bound system where masses attract; external work must be supplied to move them apart to infinity, where $U$ rises to zero.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [self-energy, assembling-masses, work-done]
- **Source:** lesson-notes-1

**Front:** Define the gravitational self-energy of a continuous body or a system of particles.

**Hint:** Think about building the object piece by piece starting from infinity.

**Solution:**
**Answer:** Gravitational self-energy is the total work done by an external agent in assembling the system from infinitesimal elements or particles initially at infinite separation.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, gravitational-potential-energy, two-mass-system]
- **Source:** lesson-notes-1

**Front:** State the exact expression for the gravitational potential energy of two point masses $M$ and $m$ separated by distance $r$.

**Hint:** It involves $G$, $M$, $m$, $r$, and a negative sign.

**Solution:**
**Answer:** \(U = -\frac{GMm}{r}\), where \(U\) is measured in joules (\(\text{J}\)) with \(U(\infty) = 0\).

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, self-energy, particle-system]
- **Source:** lesson-notes-1

**Front:** Write the general formula for the gravitational self-energy \(U_s\) of a system of \(n\) distinct point masses \(m_i\) separated pairwise by distances \(r_{ij}\).

**Hint:** Remember to avoid double-counting pairs by using a factor of \(\frac{1}{2}\) or summing over distinct pairs.

**Solution:**
**Answer:** \(U_s = -\frac{1}{2} G \sum_{i=1}^{n} \sum_{j \neq i} \frac{m_i m_j}{r_{ij}}\).

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, uniform-sphere, self-energy]
- **Source:** lesson-notes-1

**Front:** What is the standard formula for the gravitational self-energy of a uniform solid sphere of mass \(M\) and radius \(R\)?

**Hint:** The numerical prefactor is a fraction involving 3 and 5.

**Solution:**
**Answer:** \(U_{\text{star}} = -\frac{3GM^2}{5R}\).

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, work-energy, integral]
- **Source:** lesson-notes-1

**Front:** Outline the integration steps to derive \(U = -\frac{GMm}{r}\) from the gravitational force law \(F = \frac{GMm}{r^2}\).

**Hint:** Integrate the force \(F \, dr\) from infinity (\(\infty\)) to \(r\).

**Solution:**
**Answer:** 
1. The gravitational force opposing inward displacement is \(F = \frac{GMm}{r^2}\).
2. Integrate the work \(dW = F \, dr\) from \(\infty\) to \(r\): \(U = \int_{\infty}^{r} \frac{GMm}{r^2} \, dr\).
3. Evaluating the integral yields \(U = -\frac{GMm}{r}\).

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, uniform-sphere, shell-method]
- **Source:** lesson-notes-1

**Front:** How do you set up the integral for the gravitational self-energy of a uniform solid sphere of density \(\rho\), mass \(M\), and radius \(R\) using concentric shell integration?

**Hint:** Consider adding a shell of mass \(dm\) to an existing inner sphere of radius \(r\) and mass \(M(r)\).

**Solution:**
**Answer:**
1. Mass of inner sphere of radius \(r\) is \(M(r) = \frac{4}{3}\pi r^3 \rho\).
2. Work to bring shell of mass \(dm = 4\pi r^2 \rho \, dr\) from infinity is \(dU = -\frac{G M(r) dm}{r}\).
3. Integrating \(dU\) from \(r = 0\) to \(R\) gives \(U_{\text{star}} = -\frac{3GM^2}{5R}\).

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, velocity, release-from-infinity]
- **Source:** lesson-notes-1

**Front:** A mass \(m\) is released from rest at infinity toward a fixed mass \(M_1\). Derive its velocity \(v\) when the separation becomes \(r\).

**Hint:** Apply mechanical energy conservation between infinity and distance \(r\).

**Solution:**
**Answer:**
1. Initial energy at infinity is \(0\); final energy at distance \(r\) is \(-\frac{GM_1 m}{r} + \frac{1}{2}mv^2\).
2. By energy conservation: \(0 = -\frac{GM_1 m}{r} + \frac{1}{2}mv^2\).
3. Solving for \(v\) yields \(v = \sqrt{\frac{2GM_1}{r}}\).

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, projection-height, energy-conservation]
- **Source:** lesson-notes-1

**Front:** A particle is projected upward from the surface of Earth (mass \(M_e\), radius \(R\)) and reaches a maximum height of \(3R\). Express its initial projection speed \(u_0\) in terms of \(G\), \(M_e\), and \(R\).

**Hint:** Remember that maximum height \(3R\) means distance from Earth's centre is \(r_f = R + 3R = 4R\), and \(KE_f = 0\).

**Solution:**
**Answer:**
1. Energy conservation between surface (\(r_i = R\)) and max height (\(r_f = 4R\)): \(-\frac{GM_e m}{R} + \frac{1}{2}m u_0^2 = -\frac{GM_e m}{4R}\).
2. Rearrange: \(\frac{1}{2}m u_0^2 = GM_e m \left(\frac{1}{R} - \frac{1}{4R}\right) = \frac{3GM_e m}{4R}\).
3. Solve for \(u_0\): \(u_0 = \sqrt{\frac{3GM_e}{2R}}\).

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, null-point, star-projectile]
- **Source:** lesson-notes-1

**Front:** Two stars of masses \(M\) and \(16M\) are separated by distance \(10a\). Where is the null point \(P\) where net gravitational force on a projectile is zero, measured from mass \(M\)?

**Hint:** Equate the gravitational field magnitudes from both stars at distance \(r\) from \(M\).

**Solution:**
**Answer:**
1. Set field magnitudes equal: \(\frac{GM}{r^2} = \frac{16GM}{(10a - r)^2}\).
2. Take square roots: \(10a - r = 4r \implies 5r = 10a\).
3. Solving gives \(r = 2a\) from the smaller star \(M\).

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, potential-vs-energy, units]
- **Source:** lesson-notes-1

**Front:** Differentiate clearly between gravitational potential \(V\) and gravitational potential energy \(U\), including their formulas and SI units.

**Hint:** One is per unit mass; the other applies to a specific mass \(m\).

**Solution:**
**Answer:**
1. Gravitational Potential (\(V\)): Potential per unit mass, \(V = -\frac{GM}{r}\), unit \(\text{J/kg}\).
2. Gravitational Potential Energy (\(\mathbf{U}\)): Total interaction energy for mass \(m\), \(U = mV = -\frac{GMm}{r}\), unit \(\text{J}\).

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, mgh-vs-exact, limits]
- **Source:** lesson-notes-1

-- **Asset:** assets/gravity-potential-curve.webp

**Front:** Under what physical conditions does the exact gravitational potential energy formula \(U = -\frac{GMm}{r}\) reduce to the familiar school formula \(mgh\)?

**Hint:** Consider a small height change \(h \ll R\) near Earth's surface using binomial approximation.

**Solution:**
**Answer:**
1. Let \(r = R + h\). Then \(U = -\frac{GMm}{R+h} = -\frac{GMm}{R(1 + h/R)}\).
2. Using binomial expansion \((1 + x)^{-1} \approx 1 - x\) for \(h \ll R\): \(U \approx -\frac{GMm}{R}\left(1 - \frac{h}{R}\right) = -\frac{GMm}{R} + \frac{GMm h}{R^2}\).
3. Since \(g = \frac{GM}{R^2}\), the change in potential energy relative to the surface is \(\Delta U \approx mgh\).

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, height-vs-distance, radius]
- **Source:** lesson-notes-1

**Front:** **JEE Trap:** A student calculates potential energy at height \(h\) above Earth's surface by using \(U = -\frac{GMm}{h}\). Why is this incorrect?

**Hint:** Distance in universal gravitation is measured from the centre of mass, not just the surface.

**Solution:**
**Answer:**
1. Distance \(r\) must always be measured from the **centre** of the spherical mass, not from the surface.
2. The correct distance from the centre is \(r = R + h\), so the correct formula is \(U = -\frac{GMm}{R+h}\).

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, self-energy, double-counting]
- **Source:** lesson-notes-1

**Front:** **JEE Trap:** When writing the self-energy of \(n\) point particles as \(U_s = -G \sum_{i} \sum_{j \neq i} \frac{m_i m_j}{r_{ij}}\) without any prefactor, what major error is committed?

**Hint:** Think about pairs like particle 1-2 versus particle 2-1.

**Solution:**
**Answer:**
1. Summing over all \(i\) and \(j\) (\(j \neq i\)) counts every distinct pair twice (once as \(i\)-\(j\) and once as \(j\)-\(i\)).
2. This results in **double-counting**. The correct formula requires a factor of \(\frac{1}{2}\) to account for distinct pairs properly.

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, potential-curve, potential-well]
- **Source:** lesson-notes-1

-- **Asset:** assets/gravity-potential-curve.webp

**Front:** Referring to the gravitational potential curve in the lesson notes, describe how the curve behaves as distance \(r\) approaches zero versus infinity.

**Hint:** Examine the graph asymptote and value at the center or near the body.

**Solution:**
**Answer:**
1. As \(r \to \infty\), the potential curve asymptotically approaches zero from below.
2. Near and inside the body, the potential drops deeply into a negative potential well (\(V < 0\)), reflecting strong gravitational attraction.

## Card 17
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [diagram, null-point, potential-barrier]
- **Source:** lesson-notes-1

-- **Asset:** assets/two-body-potential-well.webp

**Front:** Referring to the two-body potential well diagram, what physical significance does the local maximum (null point \(P\)) between two masses have for a projectile crossing from one star to the other?

**Hint:** Think about net force and the velocity required to cross the barrier.

**Solution:**
**Answer:**
1. The null point \(P\) represents a potential barrier where the opposing gravitational fields cancel out (\(E_{\text{net}} = 0\)).
2. A projectile must possess enough kinetic energy to reach \(P\) with zero speed; once past \(P\), the gravitational pull of the target star accelerates it inward.

## Card 18
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, conceptual, potential-energy-sign]
- **Source:** lesson-notes-1

**Front:** Why is the gravitational potential energy of a two-mass system negative when referenced to zero at infinity?

**Hint:** Consider the work done by external agents during slow assembly.

**Solution:**
**Answer:**
**Answer:** Gravity attracts masses together; thus, an external agent must perform negative work pulling against the inward pull to assemble them slowly from infinity, making \(U = -\frac{GMm}{r}\) negative.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, numerical, self-energy-tetrahedron]
- **Source:** lesson-notes-1

**Front:** Four identical point masses \(m\) are placed at the vertices of a regular tetrahedron of side length \(a\). What is the gravitational self-energy \(U_s\) of the system?

**Hint:** A regular tetrahedron has 4 vertices and 6 edges of length \(a\).

**Solution:**
**Answer:**
**Answer:** Using \(U_s = -\frac{1}{2} G n(n-1)\frac{m^2}{a}\) with \(n = 4\): \(U_s = -\frac{1}{2} G (4)(3)\frac{m^2}{a} = -\frac{6Gm^2}{a}\).

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, numerical, star-contraction]
- **Source:** lesson-notes-1

**Front:** A uniform spherical star of mass \(M\) and radius \(R\) contracts uniformly to half its radius (\(\frac{R}{2}\)). How much gravitational energy is released?

**Hint:** Calculate initial self-energy \(U_i = -\frac{3GM^2}{5R}\) and final self-energy \(U_f\), then find \(\Delta E = U_i - U_f\).

**Solution:**
**Answer:**
**Answer:**
1. Initial self-energy \(U_i = -\frac{3GM^2}{5R}\). Final self-energy \(U_f = -\frac{3GM^2}{5(R/2)} = -\frac{6GM^2}{5R}\).
2. Energy released \(\Delta E = U_i - U_f = -\frac{3GM^2}{5R} - \left(-\frac{6GM^2}{5R}\right) = \frac{3GM^2}{5R}\).
