---
deckId: "jee-physics-electrostatics-applications-of-gausss-law-deck-01"
lessonId: "jee-physics-electrostatics-applications-of-gausss-law"
title: "Applications of Gauss's Law: Shells, Cylinders, and Spheres"
subject: "Physics"
chapter: "Electrostatics"
description: "Master electric fields of spherical shells, concentric shells, line charges, charged tubes, and solid non-conducting spheres using Gauss's law."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gausss-law, symmetry, electrostatics]
- **Source:** lesson-intro

**Front:** Why is Gauss's law particularly useful for calculating electric fields of continuous charge distributions compared directly to Coulomb's law?
**Hint:** Think about what mathematical operation Coulomb's law requires for continuous distributions versus how symmetric surfaces simplify integrals.
**Solution:**
**Answer:**
1. Direct application of Coulomb's law for continuous charge distributions requires setting up complex 3D vector integrals.
2. Gauss's law exploits high spatial symmetry (spherical, cylindrical, or planar).
3. By choosing an appropriate Gaussian surface where the electric field magnitude $E$ is constant and parallel to area vectors $d\vec{S}$, the surface integral $\oint \vec{E} \cdot d\vec{S}$ simplifies into algebraic multiplication $E \cdot A$.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [spherical-shell, hollow-sphere, gausss-law]
- **Source:** uniformly-charged-spherical-shell

**Front:** What is the direction of the electric field produced by a uniformly charged spherical shell at any point in space (inside or outside)?
**Hint:** Consider the high degree of rotational and directional symmetry of a hollow spherical shell.
**Solution:**
**Answer:**
1. Due to spherical symmetry, the electric field must point radially (straight outward if the total charge $Q > 0$, or straight inward if $Q < 0$).
2. The field has the exact same magnitude at all points lying at a fixed radial distance $r$ from the center.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [spherical-shell, electric-field, outside]
- **Source:** uniformly-charged-spherical-shell

**Front:** What is the magnitude of the electric field at a point outside ($r > R$) a uniformly charged spherical shell of radius $R$ carrying total charge $Q$?
**Hint:** Apply Gauss's law with a concentric spherical Gaussian surface of radius $r > R$.
**Solution:**
**Answer:**
1. A spherical Gaussian surface of radius $r > R$ encloses total charge $q_{\text{in}} = Q$.
2. Gauss's law gives $E \cdot (4\pi r^2) = \frac{Q}{\varepsilon_0}$.
3. Solving for $E$ yields $E_{\text{out}} = \frac{Q}{4\pi\varepsilon_0 r^2} = \frac{kQ}{r^2}$, behaving exactly like a point charge at the center.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [spherical-shell, electric-field, inside]
- **Source:** uniformly-charged-spherical-shell

**Front:** What is the electric field inside ($r < R$) a uniformly charged hollow spherical shell of radius $R$?
**Hint:** Consider what charge is enclosed by a concentric spherical Gaussian surface drawn inside the hollow cavity ($r < R$).
**Solution:**
**Answer:**
1. All charge resides on the outer surface at radius $R$.
2. A concentric spherical Gaussian surface of radius $r < R$ encloses zero charge ($q_{\text{in}} = 0$).
3. By Gauss's law, $E \cdot (4\pi r^2) = \frac{0}{\varepsilon_0}$, which gives $E_{\text{in}} = 0$.

## Card 5
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [gaussian-surface, spherical-shell, visualization]
- **Source:** uniformly-charged-spherical-shell
- **Asset:** assets/spherical-shell-gaussian-surface.webp

**Front:** In the setup for a spherical shell, what does the auxiliary concentric sphere shown in the diagram represent, and how are $\vec{E}$ and $d\vec{S}$ oriented relative to it?
**Hint:** Look at the parallel radial vectors pointing outward from the Gaussian surface.
**Solution:**
**Answer:**
1. The auxiliary sphere represents a spherical Gaussian surface of radius $r$ concentric with the charged shell.
2. The electric field vector $\vec{E}$ and the area vector $d\vec{S}$ are parallel and point radially outward at every point on the surface, making $\vec{E} \cdot d\vec{S} = E \, dS$.

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [concentric-shells, gausss-law, superposition]
- **Source:** concentric-uniformly-charged-spherical-shells

**Front:** For two concentric uniform spherical shells of radii $R_1$ and $R_2$ ($R_2 > R_1$) with charges $Q_1$ and $Q_2$, what is the electric field in the intermediate region $R_1 < r < R_2$?
**Hint:** Draw a Gaussian surface of radius $r$ between $R_1$ and $R_2$. Which shell is enclosed?
**Solution:**
**Answer:**
1. A Gaussian surface of radius $r$ where $R_1 < r < R_2$ encloses only the inner shell of charge $Q_1$.
2. The outer shell of charge $Q_2$ lies outside this Gaussian surface and contributes zero electric field in the intermediate region.
3. Therefore, $E = \frac{kQ_1}{r^2}$, exactly as if only the inner shell were present.

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [spherical-shells, total-charge, region-three]
- **Source:** concentric-uniformly-charged-spherical-shells

**Front:** A student claims that in Region 3 ($r > R_2$) outside two concentric charged shells, the electric field depends separately on $Q_1$ and $Q_2$ as two distinct terms. Is this correct?
**Hint:** Check what total charge is enclosed when $r > R_2$.
**Solution:**
**Answer:**
1. False. For $r > R_2$, the Gaussian surface encloses both shells, so $q_{\text{in}} = Q_1 + Q_2$.
2. The field is $E = \frac{k(Q_1 + Q_2)}{r^2}$, depending only on the algebraic sum of the charges, not separately on their individual positions beyond being concentric.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [shell-with-point-charge, superposition, force]
- **Source:** uniformly-charged-thin-sphere-with-a-point-charge-at-the-center

**Front:** Why is the electrostatic force on a point charge $q$ placed at the exact center of a uniformly charged hollow spherical shell equal to zero?
**Hint:** Consider the net electric field produced by the shell itself at its center.
**Solution:**
**Answer:**
1. By symmetry, the electric field produced by a uniformly charged hollow spherical shell at its center is zero ($E_{\text{sphere}} = 0$).
2. The electrostatic force on the central point charge is $F = q E_{\text{sphere}} = q(0) = 0$.
3. Opposing elements of the spherical shell exert equal and opposite forces on the central charge.

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [shell-with-point-charge, interior-field, superposition]
- **Source:** uniformly-charged-thin-sphere-with-a-point-charge-at-the-center

**Front:** A spherical shell of charge $Q$ has a point charge $q$ at its center. What is the electric field at an interior point $A$ ($r < R$) from the center?
**Hint:** Use the principle of superposition and the interior field of a shell.
**Solution:**
**Answer:**
1. The net electric field at interior point $A$ is $\vec{E}_A = \vec{E}_{\text{sphere}} + \vec{E}_q$.
2. Inside the hollow shell, $\vec{E}_{\text{sphere}} = 0$.
3. Therefore, $\vec{E}_A = \vec{E}_q = \frac{kq}{r^2}\hat{r}$, determined solely by the central point charge $q$.

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [line-charge, cylindrical-symmetry, linear-charge-density]
- **Source:** infinitely-long-line-charge

**Front:** What is diploma/symmetry of the electric field around an infinitely long straight wire with uniform linear charge density $\lambda$?
**Hint:** Consider what happens if you shift along the wire or rotate around its axis.
**Solution:**
**Answer:**
1. Due to translational invariance along the wire and rotational symmetry around it, the electric field must point radially outward/inward (perpendicular to the wire).
2. The field magnitude depends only on the perpendicular distance $r$ from the wire, not on position along the wire or azimuthal angle.

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [line-charge, flux-integral, end-caps]
- **Source:** infinitely-long-line-charge

**Front:** When applying Gauss's law to an infinitely long line charge using a coaxial cylinder of radius $r$ and length $\ell$, why is the flux through the flat end caps equal to zero?
**Hint:** Examine the angle between the electric field $\vec{E}$ and the area vector $d\vec{S}$ on the flat circular caps.
**Solution:**
**Answer:**
1. The electric field $\vec{E}$ is strictly radial (perpendicular to the wire).
2. The area vectors $d\vec{S}$ of the flat circular end caps point parallel to the wire (perpendicular to the end caps).
3. Thus, $\vec{E} \perp d\vec{S}$ everywhere on the end caps, making $\vec{E} \cdot d\vec{S} = E \, dS \cos 90^\circ = 0$.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [line-charge, electric-field, radial-dependence]
- **Source:** infinitely-long-line-charge

**Front:** What is the magnitude of the electric field at a perpendicular distance $r$ from an infinitely long straight wire with uniform linear charge density $\lambda$?
**Hint:** Set up Gauss's law with curved cylindrical wall area $2\pi r \ell$ and enclosed charge $\lambda \ell$.
**Solution:**
**Answer:**
1. Flux through the curved cylindrical wall is $\Phi = E \cdot (2\pi r \ell)$.
2. Enclosed charge is $q_{\text{in}} = \lambda \ell$.
3. By Gauss's law, $E(2\pi r \ell) = \frac{\lambda \ell}{\varepsilon_0}$, giving $E = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{2k\lambda}{r}$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [line-charge, point-charge, distance-dependence]
- **Source:** infinitely-long-line-charge

**Front:** How does the electric field distance dependence for an infinite line charge ($\propto \frac{1}{r}$) differ from that of a point charge ($\propto \frac{1}{r^2}$), and why?
**Hint:** Compare the surface area expansion in 2D cylindrical geometry versus 3D spherical geometry.
**Solution:**
**Answer:**
A point charge spreads field lines over a spherical area $4\pi r^2$ ($\propto r^2$), yielding an inverse-square field ($\frac{1}{r^2}$).
An infinite line charge spreads field lines over a cylindrical lateral area $2\pi r \ell$ ($\propto r$), yielding an inverse-linear field ($\frac{1}{r}$).

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [charged-cylinder, coaxial-gaussian-surface, visualization]
- **Source:** infinitely-long-charged-tube
- **Asset:** assets/charged-cylinder-gaussian-surface.webp

**Front:** In the diagram of an infinitely long charged cylinder with a coaxial Gaussian surface, why do electric field lines pass exclusively through the curved cylindrical wall rather than the flat end caps?
**Hint:** Relate field line orientation to the cylindrical geometry of the hollow tube.
**Solution:**
**Answer:**
1. The electric field of a charged cylinder is directed radially outward perpendicular to the central axis.
2. The curved wall of the coaxial Gaussian cylinder is parallel to these radial field lines, whereas the flat end caps are perpendicular to the axis, resulting in zero flux through the caps.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [charged-tube, hollow-cylinder, surface-charge-density]
- **Source:** infinitely-long-charged-tube

**Front:** For an infinitely long charged tube of radius $R$ with surface charge density $\sigma$, what is the electric field magnitude outside ($r > R$) and inside ($r < R$)?
**Hint:** Use a coaxial cylindrical Gaussian surface of radius $r$ and length $\ell$.
**Solution:**
**Answer:**
1. Inside ($r < R$): Enclosed charge $q_{\text{in}} = 0$, so $E_{\text{in}} = 0$.
2. Outside ($r > R$): Enclosed charge in length $\ell$ is $q_{\text{in}} = \sigma (2\pi R \ell)$.
3. Gauss's law $E_{\text{out}}(2\pi r \ell) = \frac{\sigma 2\pi R \ell}{\varepsilon_0}$ yields $E_{\text{out}} = \frac{\sigma R}{r \varepsilon_0}$.

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [solid-sphere, volume-charge-density, non-conducting]
- **Source:** uniformly-charged-solid-non-conducting-sphere

**Front:** What is the volume charge density $\rho$ of a solid non-conducting sphere of radius $R$ carrying total charge $Q$ distributed uniformly throughout its volume?
**Hint:** Divide total charge $Q$ by the volume of a sphere of radius $R$.
**Solution:**
**Answer:**
1. The volume of a sphere of radius $R$ is $V = \frac{4}{3}\pi R^3$.
2. The uniform volume charge density is $\rho = \frac{Q}{\frac{4}{3}\pi R^3} = \frac{3Q}{4\pi R^3}$.

## Card 17
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [solid-sphere, interior-field, linear-growth]
- **Source:** uniformly-charged-solid-non-conducting-sphere

**Front:** What is the electric field magnitude at an interior point ($r < R$) inside a uniformly charged solid non-conducting sphere of radius $R$ and total charge $Q$?
**Hint:** Find the enclosed charge inside radius $r$ using volume charge density $\rho$, then apply Gauss's law.
**Solution:**
**Answer:**
1. Enclosed charge inside radius $r$ is $q_{\text{in}} = \rho \left(\frac{4}{3}\pi r^3\right) = Q \frac{r^3}{R^3}$.
2. Gauss's law gives $E_{\text{in}} \cdot (4\pi r^2) = \frac{Q r^3}{\varepsilon_0 R^3}$.
3. Solving for $E_{\text{in}}$ yields $E_{\text{in}} = \frac{Qr}{4\pi\varepsilon_0 R^3} = \frac{kQr}{R^3} = \frac{\rho r}{3\varepsilon_0}$.

## Card 18
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [solid-sphere, shell, interior-behavior]
- **Source:** uniformly-charged-solid-non-conducting-sphere

**Front:** Contrast the electric field behavior inside a hollow spherical shell ($E_{\text{in}} = 0$) versus inside a solid non-conducting sphere ($E_{\text{in}} \propto r$). Why do they differ?
**Hint:** Consider whether enclosed charge changes as you move inward in each case.
**Solution:**
**Answer:**
1. Inside a hollow shell, no charge is enclosed at any interior point ($q_{\text{in}} = 0$), so $E_{\text{in}} = 0$.
2. Inside a solid non-conducting sphere, moving outward from the center encloses an increasing volume of charge ($q_{\text{in}} \propto r^3$), which when divided by area ($\propto r^2$) results in linear growth ($E_{\text{in}} \propto r$).

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [solid-sphere, conducting-vs-non-conducting, electrostatic-equilibrium]
- **Source:** uniformly-charged-solid-non-conducting-sphere

**Front:** Why does the formula $E_{\text{in}} = \frac{kQr}{R^3}$ apply to a solid *non-conducting* sphere, but NOT to a solid *conducting* sphere in electrostatic equilibrium?
**Hint:** Where does charge reside in a conductor versus a non-conductor?
**Solution:**
**Answer:**
1. In a solid conductor, mobile charge carriers immediately redistribute themselves entirely to the outer surface under electrostatic equilibrium.
2. Thus, a solid conductor has zero interior charge ($q_{\text{in}} = 0$ for $r < R$), making $E_{\text{in}} = 0$.
3. A non-conducting (insulating) sphere traps charges in place, maintaining a uniform volume distribution ($\rho = \text{constant}$).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [solid-sphere, max-field, surface]
- **Source:** uniformly-charged-solid-non-conducting-sphere

**Front:** At what radial distance $r$ does a uniformly charged solid non-conducting sphere of radius $R$ achieve its maximum electric field magnitude, and what is that maximum value?
**Hint:** Compare the interior formula ($E \propto r$) and exterior formula ($E \propto \frac{1}{r^2}$).
**Solution:**
**Answer:**
1. Inside ($r < R$), $E$ increases linearly with $r$. Outside ($r > R$), $E$ decreases as $\frac{1}{r^2}$.
2. Therefore, the electric field reaches its maximum at the boundary surface $r = R$.
3. Substituting $r = R$ gives $E_{\max} = \frac{kQ}{R^2}$.
