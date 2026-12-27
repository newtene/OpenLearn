---
deckId: "jee-chemistry-structure-of-atom-schrodinger-equation-and-orbital-shapes-deck-01"
lessonId: "jee-chemistry-structure-of-atom-schrodinger-equation-and-orbital-shapes"
title: "Schrodinger Wave Equation and Orbital Shapes Deck 1"
subject: "Chemistry"
chapter: "Structure of Atom"
description: "Master the fundamental principles of the Schrodinger wave equation, coordinate separation, radial and angular wave functions, nodes, probability distribution, and shapes of s, p, and d orbitals."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [quantum-mechanical-model, atomic-orbital, schrodinger-equation]
- **Source:** notes-section-2

**Front:** What is the physical meaning of the wave function $\psi$ for an electron in an atom, and what does its square $|\psi|^2$ represent?
**Hint:** Consider Max Born's interpretation and whether $\psi$ itself describes a physical trajectory.
**Solution:**
**Answer:**
1. The wave function $\psi$ is purely a mathematical function representing the electron's quantum state; it has **no direct physical meaning** on its own and does not trace a trajectory.
2. Its square, $|\psi|^2$, defined by Max Born, represents the **probability density** of finding the electron at a given point in space.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [schrodinger-equation, cartesian-coordinates, wave-mechanics]
- **Source:** notes-section-3

**Front:** Write down the time-independent Schrödinger wave equation in Cartesian coordinates $(x, y, z)$ and identify the terms $m$, $h$, $E$, and $V$.
**Hint:** Combine spatial second derivatives of $\psi$ with kinetic and potential energy terms.
**Solution:**
**Answer:**
1. Equation: $\frac{\partial^2 \psi}{\partial x^2} + \frac{\partial^2 \psi}{\partial y^2} + \frac{\partial^2 \psi}{\partial z^2} + \frac{8\pi^2 m}{h^2}(E - V)\psi = 0$.
2. Here, $m$ is the mass of the electron, $h$ is Planck's constant, $E$ is the total energy of the system, and $V$ is the potential energy of the electron.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [spherical-coordinates, coordinate-separation, radial-angular]
- **Source:** notes-section-3

**Front:** How does the Schrödinger wave equation simplify when transformed from Cartesian to spherical polar coordinates $(r, \theta, \phi)$?
**Hint:** Express the total wave function $\psi(r, \theta, \phi)$ as a product of independent functions.
**Solution:**
**Answer:**
1. Because the nuclear Coulomb potential depends only on distance $r$, spherical polar coordinates $(r, \theta, \phi)$ are used.
2. The total wave function splits into a product of a radial part and an angular part: $\psi(r, \theta, \phi) = R(r)\,\Theta(\theta)\,\Phi(\phi)$.
3. $R(r)$ governs size and radial nodes ($n, l$), while $\Theta(\theta)\Phi(\phi)$ governs shape and angular nodes ($l, m_l$).

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [radial-wave-function, dimensionless-radius, bohr-radius]
- **Source:** notes-section-4

**Front:** What is the dimensionless radial variable $\sigma$ used in hydrogen-like radial wave functions, and how is it defined in terms of atomic number $Z$, distance $r$, principal quantum number $n$, and Bohr radius $a_0$?
**Hint:** It scales distance with nuclear charge and shell size.
**Solution:**
**Answer:**
1. Definition: $\sigma = \frac{2Zr}{n a_0}$.
2. Here, $Z$ is the atomic number, $r$ is the radial distance from the nucleus, $n$ is the principal quantum number, and $a_0 = 0.529\text{ \AA}$ is the first Bohr radius of hydrogen.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [nodes, radial-nodes, angular-nodes]
- **Source:** notes-section-5

**Front:** What are the general formulas for calculating the number of radial (spherical) nodes, angular nodes, and total nodes in an atomic orbital given $n$ and $l$?
**Hint:** Relate radial nodes to the radial polynomial degree and angular nodes to azimuthal quantum number $l$.
**Solution:**
**Answer:**
1. Radial (spherical) nodes $= n - l - 1$.
2. Angular nodes $= l$.
3. Total nodes $= (n - l - 1) + l = n - 1$.

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [radial-graphs, wave-function, node-behavior]
- **Source:** notes-section-5

**Front:** How do $R(r)$ vs $r$ graphs differ between $s$-orbitals and non-$s$ orbitals ($p, d, f$) at the nucleus ($r = 0$)?
**Hint:** Look at the polynomial order or $\sigma^l$ factor at the origin.
**Solution:**
**Answer:**
1. **$s$-orbitals ($l = 0$):** $R(0)$ and $R^2(0)$ have a finite, maximum positive value at $r = 0$ (they do not start from zero).
2. **Non-$s$ orbitals ($l \ge 1$):** $R(0) = 0$ because of the $\sigma^l$ factor, so their curves start at the origin on the $r$-axis.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [radial-probability-distribution, spherical-shell-volume, calculus]
- **Source:** notes-section-6

**Front:** Derive the expression for the volume $dV$ of a thin spherical shell between radius $r$ and $r + dr$, and write down the radial probability distribution function $P(r)$.
**Hint:** Subtract the volume of a sphere of radius $r$ from a sphere of radius $r + dr$, dropping higher-order infinitesimals.
**Solution:**
**Answer:**
1. Shell volume: $dV = \frac{4}{3}\pi(r + dr)^3 - \frac{4}{3}\pi r^3 = \frac{4}{3}\pi [3r^2\,dr + 3r(dr)^2 + (dr)^3] \approx 4\pi r^2\,dr$.
2. Probability in shell: $P = R^2(r)\,dV = 4\pi r^2 R^2(r)\,dr$.
3. Radial probability distribution function: $P(r) = \frac{P}{dr} = 4\pi r^2 R^2(r)$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [radial-probability, maxima, n-l-rule]
- **Source:** notes-section-6

**Front:** How many peaks (maxima) appear in the radial probability distribution function $P(r)$ vs $r$ plot for an orbital with principal quantum number $n$ and azimuthal quantum number $l$?
**Hint:** Relate the maxima count to the difference between $n$ and $l$.
**Solution:**
**Answer:**
1. The number of maxima in a $P(r)$ vs $r$ plot is given by $(n - l)$.
2. For example, a $1s$ orbital ($n=1, l=0$) has $1 - 0 = 1$ peak (at $r = a_0$).
3. A $2s$ orbital ($n=2, l=0$) has $2 - 0 = 2$ peaks separated by $1$ radial node.

## Card 9
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [penetration-effect, 2s-vs-2p, multi-electron-atoms]
- **Source:** notes-section-6

**Front:** Explain why a $2s$ electron is held more tightly and has lower energy than a $2p$ electron in multi-electron atoms, even though the main peak of $2p$ is slightly closer to the nucleus than the main peak of $2s$.
**Hint:** Consider the inner maximum of the $2s$ radial probability distribution curve.
**Solution:**
**Answer:**
1. The $2s$ radial probability curve has two maxima: a small inner peak very close to the nucleus and a large outer peak.
2. This inner peak allows the $2s$ electron to spend significant time very close to the nucleus (**penetration**).
3. Greater penetration shields the $2s$ electron less from nuclear charge, resulting in tighter binding and lower energy compared to $2p$.

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [boundary-surface-diagram, orbital-shape, wave-function-sign]
- **Source:** notes-section-7

**Front:** What do boundary surface diagrams represent, and what do the positive ($+$) and negative ($-$) signs on orbital lobes indicate?
**Hint:** Think about constant probability contours and mathematical signs of $\psi$.
**Solution:**
**Answer:**
1. Boundary surface diagrams enclose a region (typically $90\%$ probability) where the electron probability density $|\psi|^2$ is constant.
2. The $+$ and $-$ signs indicate the **mathematical sign of the wave function $\psi$** in that lobe, not electrical charge or positive/negative probability.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [s-orbital, spherical-symmetry, angular-function]
- **Source:** notes-section-7

**Front:** Why are all $s$-orbitals spherically symmetrical?
**Hint:** Examine the angular part of the wave function for $l = 0$.
**Solution:**
**Answer:**
1. For $s$-orbitals ($l = 0, m_l = 0$), the angular wave function is a constant: $\Theta(\theta)\Phi(\phi) = \frac{1}{\sqrt{4\pi}}$.
2. Because it has no dependence on polar angle $\theta$ or azimuthal angle $\phi$, the probability of finding an $s$-electron is equal in all directions, yielding a spherical shape.

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [p-orbitals, dumbbell-shape, nodal-plane]
- **Source:** notes-section-7

**Front:** Describe the geometric shape, spatial orientation, and nodal characteristics of $p$-orbitals ($l = 1$).
**Hint:** Consider the number of lobes and the plane passing through the nucleus.
**Solution:**
**Answer:**
1. **Shape:** Dumbbell-shaped, consisting of two lobes on opposite sides of the nucleus.
2. **Orientation:** There are three degenerate $p$-orbitals ($p_x, p_y, p_z$) directed mutually perpendicular along the $x, y,$ and $z$ axes.
3. **Nodal characteristics:** Each $p$-orbital has $1$ angular node, which is a nodal plane passing through the nucleus (e.g., $yz$-plane for $p_x$).

## Card 13
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [d-orbitals, dz2-orbital, nodal-cones]
- **Source:** notes-section-8

**Front:** What is unique about the geometry and nodal structure of the $d_{z^2}$ orbital compared to the other four $d$-orbitals ($d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}$)?
**Hint:** Look at its toroidal ring and nodal surfaces.
**Solution:**
**Answer:**
1. **Geometry:** The $d_{z^2}$ orbital has two main lobes along the $z$-axis surrounded by a doughnut-shaped torus (ring) in the $xy$-plane, whereas the other four $d$-orbitals are four-lobed cloverleafs.
2. **Nodal structure:** While all $d$-orbitals have $2$ angular nodes ($l=2$), $d_{z^2}$ has **zero nodal planes**; its angular nodes are **two nodal cones** meeting at the nucleus.

## Card 14
- **Asset:** assets/spherical-coordinates.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [spherical-coordinates, polar-angle, azimuthal-angle]
- **Source:** notes-section-3

**Front:** Referring to the spherical polar coordinate diagram, identify what variables $r$, $\theta$, and $\phi$ represent and why they simplify the Schrödinger equation.
**Hint:** Relate distance from center and angles to spherical symmetry.
**Solution:**
**Answer:**
1. **$r$:** Radial distance from the nucleus to the electron.
2. **$\theta$:** Polar angle measured from the positive $z$-axis.
3. **$\phi$:** Azimuthal angle measured in the $xy$-plane from the $x$-axis.
4. Spherical coordinates match the central Coulomb field symmetry, allowing complete separation of radial and angular differential equations.

## Card 15
- **Asset:** assets/s-p-orbitals.webp
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [s-orbital, p-orbital, boundary-surface]
- **Source:** notes-section-7

**Front:** Based on the boundary surface diagram for $s$ and $p$ orbitals, how do their spatial volumes change as the principal quantum number $n$ increases?
**Hint:** Compare $2s$ vs $3s$ or $2p$ vs $3p$.
**Solution:**
**Answer:**
1. As the principal quantum number $n$ increases (e.g., $1s \to 2s \to 3s$ or $2p \to 3p$), the spatial volume enclosed by the boundary surface increases.
2. Higher $n$ orbitals extend further from the nucleus and contain additional radial nodes.

## Card 16
- **Asset:** assets/d-orbitals.webp
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [d-orbitals, cloverleaf, nodal-planes]
- **Source:** notes-section-8

**Front:** Examine the five $d$-orbitals in the diagram. How are $d_{xy}$ and $d_{x^2-y^2}$ oriented relative to the Cartesian axes?
**Hint:** Check whether lobes lie along axes or between axes.
**Solution:**
**Answer:**
1. **$d_{xy}$:** The four lobes lie in the $xy$-plane **between** the $x$ and $y$ axes.
2. **$d_{x^2-y^2}$:** The four lobes lie **directly along** the $x$ and $y$ axes.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nodes-calculation, 4d-orbital, quantum-numbers]
- **Source:** notes-section-5

**Front:** Calculate the number of radial nodes, angular nodes, and total nodes for a $4d$ orbital.
**Hint:** Use $n = 4$ and $l = 2$ for a $d$-orbital.
**Solution:**
**Answer:**
1. Principal quantum number $n = 4$, azimuthal quantum number $l = 2$.
2. Radial nodes $= n - l - 1 = 4 - 2 - 1 = 1$.
3. Angular nodes $= l = 2$.
4. Total nodes $= 1 + 2 = 3$ (verifying $n - 1 = 4 - 1 = 3$).

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, probability-density, wave-function-sign]
- **Source:** notes-section-10

**Front:** *(Trap Question)* A student claims that the negative lobes of a $p_z$ orbital indicate regions where the electron has negative probability density or negative electrical charge. Explain why this claim is incorrect.
**Hint:** Distinguish between wave function $\psi$ and probability density $|\psi|^2$.
**Solution:**
**Answer:**
1. **Incorrect claim.** The negative sign on a lobe refers strictly to the mathematical sign of the wave function $\psi$ (its phase).
2. The probability density is given by $|\psi|^2$, which is squared and therefore **always positive** everywhere in space.
3. There is no such thing as negative probability or negative electrical charge density in an orbital.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, radial-probability, origin-behavior]
- **Source:** notes-section-10

**Front:** *(Trap Question)* A beginner states that the maximum probability of finding a $1s$ electron in hydrogen is right at the nucleus ($r = 0$) because $R^2(0)$ is maximum there. Why is this statement false regarding the radial probability distribution $P(r)$?
**Hint:** Factor in the spherical shell volume $4\pi r^2$.
**Solution:**
**Answer:**
1. While the probability density at a single point $R^2(0)$ is indeed maximum at $r = 0$ for $s$-orbitals, the **volume** of a spherical shell $4\pi r^2\,dr$ at $r = 0$ is zero.
2. The radial probability distribution function $P(r) = 4\pi r^2 R^2(r)$ evaluates to **zero at $r = 0$**.
3. $P(r)$ peaks at $r = a_0$ (the Bohr radius), meaning the electron is most likely found in a shell at distance $a_0$, not right at the nucleus.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, nodal-planes, d-orbital-nodes]
- **Source:** notes-section-8

**Front:** How many nodal planes does a $d_{xy}$ orbital possess, and where are they located?
**Hint:** Consider the planes that separate the four lobes lying between the axes.
**Solution:**
**Answer:**
1. A $d_{xy}$ orbital has **$2$ nodal planes**.
2. Because the four lobes lie between the $x$ and $y$ axes in the $xy$-plane, the two nodal planes are the **$xz$-plane** and the **$yz$-plane**.
