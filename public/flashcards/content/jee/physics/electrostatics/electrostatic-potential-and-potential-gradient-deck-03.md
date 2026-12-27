---
deckId: "jee-physics-electrostatics-electrostatic-potential-and-potential-gradient-deck-03"
lessonId: "jee-physics-electrostatics-electrostatic-potential-and-potential-gradient"
title: "Potential Due to Continuous Charge Distributions and Conductors"
subject: "Physics"
chapter: "Electrostatics"
description: "Covers potential due to continuous charge distributions, rings, rods, spherical shells, solid spheres, and energy conservation applications."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrostatics, continuous-charge, potential-strategy]
- **Source:** lesson-text

**Front:** What is the general strategy for calculating the electrostatic potential due to a continuous charge distribution when the electric field is not trivially known?
**Hint:** Take an infinitesimal charge element $dq$, find its scalar potential contribution $dV = \frac{k\,dq}{r}$, and integrate.
**Solution:**
**Answer:**
1. Divide the continuous charge distribution into infinitesimal charge elements $dq$.
2. Treat each $dq$ as a point charge and integrate the scalar potential contributions over the entire distribution: $V = \int dV = \int \frac{k\,dq}{r}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, charged-rod, potential]
- **Source:** lesson-text

**Front:** What is the electrostatic potential at an axial point at distance $r$ from the nearer end of a finite uniformly charged rod of length $l$ and total charge $q$?
**Hint:** Use linear charge density $\lambda = q/l$ and integrate $\frac{k(q/l)dx}{x}$ from $r$ to $r+l$.
**Solution:**
**Answer:**
1. The potential at distance $r$ from the nearer end is $V = \frac{kq}{l}\ln\left(\frac{l+r}{r}\right)$.
2. Derived by integrating $dV = \frac{k(\lambda\,dx)}{x}$ over the length of the rod.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, charged-ring, center-potential]
- **Source:** lesson-text

**Front:** What is the electric potential at the center of a circular ring of radius $R$ carrying total charge $q$, and does this formula require uniform charge distribution?
**Hint:** Check whether every element $dq$ is at distance $R$ from the center and whether potential is a scalar.
**Solution:**
**Answer:**
1. The potential at the center is $V = \frac{kq}{R}$.
2. This holds for **both uniformly and non-uniformly charged rings** because every charge element $dq$ is at the exact same distance $R$ from the center, and scalar potentials sum algebraically.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, charged-ring, axial-potential]
- **Source:** lesson-text

**Front:** What is the electrostatic potential at an axial point $P$ at distance $x$ from the center of a thin circular ring of radius $R$ and total charge $Q$?
**Hint:** Apply Pythagorean theorem to find the distance from any point on the ring to axial point $P$.
**Solution:**
**Answer:**
1. Every charge element $dq$ on the ring lies at distance $\sqrt{R^2 + x^2}$ from the axial point $P$.
2. Integrating $dV = \frac{k\,dq}{\sqrt{R^2 + x^2}}$ gives $V = \frac{kQ}{\sqrt{R^2 + x^2}}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatics, spherical-shell, potential]
- **Source:** lesson-text

**Front:** What are the formulas for the electrostatic potential inside ($r \le R$) and outside ($r \ge R$) a thin spherical shell of radius $R$ and total charge $Q$?
**Hint:** Use hollow-sphere electric field results ($E=0$ inside, $E=kQ/r^2$ outside).
**Solution:**
**Answer:**
1. **Outside ($r \ge R$):** $V = \frac{kQ}{r}$ (behaves like a point charge at the center).
2. **Inside ($r \le R$):** $V = \frac{kQ}{R}$ (constant throughout the interior, equal to surface potential).

---

## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [electrostatics, solid-sphere, potential]
- **Source:** lesson-text

**Front:** What are the formulas for the electrostatic potential inside ($r \le R$) and outside ($r \ge R$) a uniformly charged solid non-conducting sphere of radius $R$ and total charge $Q$?
**Hint:** Integrate radial electric field $E = \frac{kQr}{R^3}$ inside the sphere from surface to $r$.
**Solution:**
**Answer:**
1. **Outside ($r \ge R$):** $V = \frac{kQ}{r}$.
2. **Inside ($r \le R$):** $V = \frac{kQ}{2R^3}(3R^2 - r^2)$, which peaks at the center ($r=0$) with value $\frac{3kQ}{2R}$.

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrostatics, concentric-shells, potential]
- **Source:** Example 6

**Front:** Two concentric thin spherical shells of radii $R_1$ and $R_2$ ($R_2 > R_1$) carry charges $Q_1$ and $Q_2$. What is the potential at any point in the region between the shells ($R_1 \le r \le R_2$)?
**Hint:** Superpose the potential contributions from the inner shell (as outside) and outer shell (as inside).
**Solution:**
**Answer:**
1. For $R_1 \le r \le R_2$, the point is outside the inner shell ($V_1 = \frac{kQ_1}{r}$) and inside the outer shell ($V_2 = \frac{kQ_2}{R_2}$).
2. The net potential is $V = \frac{kQ_1}{r} + \frac{kQ_2}{R_2}$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrostatics, concentric-shells, potential-difference]
- **Source:** Example 6

**Front:** Prove that the potential difference $\Delta V$ between two concentric spherical shells of radii $b$ and $a$ ($a > b$) carrying charges $Q_b$ and $Q_a$ is completely independent of the outer charge $Q_a$.
**Hint:** Write $V_{\text{inner}}$ and $V_{\text{outer}}$ and subtract them.
**Solution:**
**Answer:**
1. $V_{\text{inner}} = \frac{kQ_b}{b} + \frac{kQ_a}{a}$ and $V_{\text{outer}} = \frac{kQ_b}{a} + \frac{kQ_a}{a}$.
2. Subtracting gives $\Delta V = V_{\text{inner}} - V_{\text{outer}} = kQ_b\left(\frac{1}{b} - \frac{1}{a}\right)$, where the outer charge term $\frac{kQ_a}{a}$ cancels out completely.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electrostatics, hollow-vs-solid, sphere-potential]
- **Source:** lesson-text

**Front:** Compare the potential at the center ($r=0$) of a hollow spherical shell versus a uniformly charged solid sphere of the same radius $R$ and charge $Q$.
**Hint:** Compare $V_{\text{center, hollow}} = \frac{kQ}{R}$ with $V_{\text{center, solid}} = \frac{3kQ}{2R}$.
**Solution:**
**Answer:**
1. **Hollow shell center:** $V = \frac{kQ}{R}$ (same as surface potential, because $E=0$ inside).
2. **Solid sphere center:** $V = \frac{3kQ}{2R} = 1.5\,\frac{kQ}{R}$ (higher than surface potential because integrated internal field adds positive potential).

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, traps, solid-sphere-field]
- **Source:** lesson-text

**Front:** Why is it incorrect to assume the electric field inside a uniformly charged solid sphere is zero, and how does this affect the potential formula inside?
**Hint:** Use Gauss's law for a Gaussian sphere of radius $r < R$.
**Solution:**
**Answer:**
1. Unlike a hollow shell, a solid non-conducting sphere encloses net charge inside a Gaussian radius $r < R$, yielding a non-zero electric field $E = \frac{kQr}{R^3}$.
2. Because $E \neq 0$ inside, potential changes continuously with $r$, requiring integration rather than a constant value.

---

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [electrostatics, potential-profile, solid-sphere]
- **Source:** lesson-text

**Front:** Sketch qualitatively how the electric potential $V(r)$ varies with distance $r$ from $r=0$ to $r > R$ for a uniformly charged solid sphere.
**Hint:** Check value at center ($1.5V_s$), surface ($V_s$), and outside ($kQ/r$).
**Solution:**
**Answer:**
1. Inside ($r \le R$), $V(r)$ follows a parabolic curve starting at a maximum $\frac{3kQ}{2R}$ at $r=0$ and dropping to $\frac{kQ}{R}$ at $r=R$.
2. Outside ($r \ge R$), $V(r)$ decays smoothly as $\frac{kQ}{r}$.

---

## Card 12
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [electrostatics, quiz, ring-center]
- **Source:** lesson-text / Quiz EPG-4

**Front:** A thin semicircular wire of radius $R$ carries a total non-uniform charge $Q$. What is the electric potential at the center of curvature of the arc?
**Hint:** Every element $dq$ is at distance $R$ from the center.
**Solution:**
**Answer:**
1. Every charge element $dq$ on the arc is at distance $R$ from the center.
2. Summing scalar potentials: $V = \int \frac{k\,dq}{R} = \frac{kQ}{R}$.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [electrostatics, half-ring, scalar-sum]
- **Source:** lesson-text

**Front:** Why does a half-ring and a full circular ring produce the exact same potential $V = \frac{kQ}{R}$ at their centers if their radii and total charges are equal?
**Hint:** Potential is scalar; does cancellation of vector components like in electric field occur?
**Solution:**
**Answer:**
1. Electric field involves vector addition where opposite sides cancel out, but electric potential is a scalar.
2. Since every element $dq$ in both rings is at distance $R$ from the center, the scalar sum $\int \frac{k\,dq}{R}$ yields $\frac{kQ}{R}$ regardless of arc angle.

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [electrostatics, energy-conservation, ring-particle]
- **Source:** Example 5

**Front:** A point charge $q_0$ of mass $m$ is released from rest at the center of a charged ring of radius $R$ and charge $Q$ ($Qq_0 > 0$). What is its speed when it reaches infinity?
**Hint:** Use energy conservation between center ($V = kQ/R$) and infinity ($V = 0$).
**Solution:**
**Answer:**
1. Initial potential energy $U_i = q_0 V_{\text{center}} = \frac{kQq_0}{R}$; final potential energy $U_f = 0$.
2. By energy conservation, $\frac{1}{2}mv^2 = \frac{kQq_0}{R} \implies v = \sqrt{\frac{2kQq_0}{mR}}$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrostatics, two-rings, calculation]
- **Source:** Example 4

**Front:** Two coaxial rings have centers $A$ and $B$ separated by distance $R$. Ring 1 (radius $R$, charge $+Q$) and Ring 2 (radius $2R$, charge $-\sqrt{5}Q$). What is the potential $V_A$ at the center of Ring 1?
**Hint:** $V_A$ is the self-potential of Ring 1 plus the axial potential of Ring 2 at distance $x = R$.
**Solution:**
**Answer:**
1. Self-potential from Ring 1 at its center: $V_{\text{self}} = \frac{kQ}{R}$.
2. Potential from Ring 2 at axial distance $x = R$: $V_{\text{ring2}} = \frac{k(-\sqrt{5}Q)}{\sqrt{(2R)^2 + R^2}} = -\frac{kQ}{R}$.
3. Total $V_A = \frac{kQ}{R} - \frac{kQ}{R} = 0$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [electrostatics, shell-vs-solid, potential-energy]
- **Source:** lesson-text

**Front:** Compare the total electrostatic self-energy $U$ of a hollow spherical shell versus a solid uniform sphere of radius $R$ and charge $Q$.
**Hint:** Integrate energy density $u = \frac{1}{2}\varepsilon_0 E^2$ over all space outside and inside.
**Solution:**
**Answer:**
1. **Hollow shell self-energy:** Stored entirely in the external electric field, giving $U = \frac{kQ^2}{2R}$.
2. **Solid sphere self-energy:** Stored in both external and internal electric fields, yielding a higher self-energy of $U = \frac{3kQ^2}{5R}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [electrostatics, traps, infinity-potential]
- **Source:** lesson-text

**Front:** Why can't we use $V = \frac{kQ}{r}$ with $V_\infty = 0$ as the reference for an infinite line charge or infinite sheet of charge?
**Hint:** What happens to $\ln r$ or linear integrals as $r \to \infty$?
**Solution:**
**Answer:**
1. For infinite distributions (like line or sheet charges), the electric field falls off too slowly ($1/r$ or constant), causing the integral $\int \vec{E}\cdot d\vec{l}$ to diverge logarithmically or linearly as $r \to \infty$.
2. Therefore, infinity cannot be assigned as the zero-potential reference point; a finite reference radius must be chosen instead.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [electrostatics, solid-sphere, potential-derivation]
- **Source:** lesson-text

**Front:** Outline the two-step integration used to derive the potential inside a uniformly charged solid sphere at distance $r \le R$.
**Hint:** Integrate from $\infty$ to $R$ using $E_{\text{out}}$, then from $R$ to $r$ using $E_{\text{in}}$.
**Solution:**
**Answer:**
1. From $\infty$ to surface $R$: $V_{\text{surface}} = -\int_\infty^R \frac{kQ}{r^2}\,dr = \frac{kQ}{R}$.
2. From surface $R$ to internal point $r$: $V(r) = V_{\text{surface}} - \int_R^r \frac{kQr}{R^3}\,dr = \frac{kQ}{R} - \frac{kQ}{2R^3}(r^2 - R^2) = \frac{kQ}{2R^3}(3R^2 - r^2)$.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [electrostatics, conducting-sphere, grounding]
- **Source:** lesson-text

**Front:** A neutral uncharged conducting hollow sphere of inner radius $a$ and outer radius $b$ has a point charge $+q$ placed at its exact center. What is the electrostatic potential at a distance $r > b$ outside the shell?
**Hint:** Use charge induction on inner and outer surfaces and superposition.
**Solution:**
**Answer:**
1. Induction places $-q$ on the inner surface ($r=a$) and $+q$ on the outer surface ($r=b$).
2. The net charge enclosed by any Gaussian surface of radius $r > b$ is $+q$, so the potential outside is simply $V = \frac{kq}{r}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [electrostatics, quiz, solid-sphere]
- **Source:** lesson-text / Quiz EPG-5

**Front:** What is the ratio of the electric potential at the center of a uniformly charged solid sphere to the electric potential at its surface?
**Hint:** Compare $V_{\text{center}} = \frac{3kQ}{2R}$ with $V_{\text{surface}} = \frac{kQ}{R}$.
**Solution:**
**Answer:**
1. $V_{\text{center}} = \frac{3kQ}{2R}$ and $V_{\text{surface}} = \frac{kQ}{R}$.
2. Ratio $\frac{V_{\text{center}}}{V_{\text{surface}}} = \frac{3kQ / 2R}{kQ / R} = \frac{3}{2} = 1.5$.

---
