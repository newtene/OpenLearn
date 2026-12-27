## Introduction

Imagine trying to describe the location of a fast-moving ceiling fan blade while it is spinning. You cannot point to a single exact spot and say "the blade is right here," because by the time you look, it has already moved. Instead, you see a blurred disk where the blade is most likely to be found. Inside an atom, electrons behave in an even stranger way: because they have wave-like properties, you cannot trace a neat circular orbit around the nucleus like a planet orbiting the Sun.

Why does this matter? Every chemical bond, every molecular shape, and every reaction in chemistry depends on where electrons are most likely to be found in space. The **Schrödinger wave equation** replaces the flat, circular orbits of the Bohr model with three-dimensional probability clouds called **atomic orbitals**, giving us the exact shapes ($s$, $p$, and $d$) that govern how atoms bond together.

**Prerequisites:** Before starting this lesson, you should be comfortable with the Bohr model ($a_0 = 0.529\text{ \AA}$ and $E_n = -13.6\frac{Z^2}{n^2}\text{ eV}$), de Broglie's matter-wave concept, Heisenberg's uncertainty principle, and basic quantum numbers ($n$, $l$, $m_l$).

---

## The Quantum Mechanical Model of the Atom

Classical mechanics fails at the atomic scale because electrons exhibit wave-like properties and obey the **Heisenberg uncertainty principle**: it is impossible to determine both the exact position and the exact velocity of an electron in an atom simultaneously. Consequently, we can never know the exact path (trajectory) of an electron; we can only speak of the **probability** of finding the electron at different points around the nucleus.

The quantum mechanical model emerges from applying the Schrödinger wave equation to atoms and rests on five core ideas:

1. **Quantized Energy:** Electrons bound to a nucleus can only occupy certain specific, discrete energy levels.
2. **Wave-Like Origin:** These quantized energy levels are a direct consequence of the wave-like properties of electrons and arise naturally as allowed solutions of the Schrödinger wave equation, characterized by three quantum numbers: principal ($n$), azimuthal ($l$), and magnetic ($m_l$).
3. **Atomic Orbital ($\psi$):** The wave function $\psi$ for an electron in an atom is called an **atomic orbital**. It is purely a mathematical function of the electron's coordinates and carries **no physical meaning** on its own, yet it stores all information about the electron. An orbital can hold at most two electrons.
4. **Probability Density ($|\psi|^2$):** According to German physicist **Max Born**, the square of the wave function, $|\psi|^2$, gives the **probability density** of finding the electron at a given point. Because $|\psi|^2$ is always positive, mapping its value across space reveals the regions around the nucleus where the electron is most likely to be found.
5. **Multi-Electron Atoms:** The Schrödinger equation cannot be solved exactly for multi-electron atoms, so approximate computer-assisted methods are used. While the resulting orbitals resemble hydrogen orbitals, the higher nuclear charge causes all orbitals to **contract**. Furthermore, unlike one-electron species (H, $\text{He}^+$, $\text{Li}^{2+}$) where energy depends only on $n$, orbital energies in multi-electron atoms depend on both **$n$ and $l$** (following the $(n+l)$ rule, with $s < p < d < f$ for a given shell).

---

## The Schrödinger Wave Equation and Coordinate Separation

Think of a vibrating guitar string: only specific standing-wave patterns fit neatly between the two fixed ends. Similarly, an electron bound to a nucleus forms three-dimensional standing waves described by the **Schrödinger wave equation** in Cartesian coordinates $(x, y, z)$:

$$
\frac{\partial^2 \psi}{\partial x^2} + \frac{\partial^2 \psi}{\partial y^2} + \frac{\partial^2 \psi}{\partial z^2} + \frac{8\pi^2 m}{h^2}(E - V)\psi = 0
$$

Here, $m$ is the mass of the electron, $h$ is Planck's constant, $E$ is the total energy, and $V$ is the potential energy of the electron.

### Spherical Coordinate Solution

Because the electric attraction of the nucleus pulls equally in all directions from the center, solving the equation is much cleaner in **spherical polar coordinates** $(r, \theta, \phi)$, where $r$ is the distance from the nucleus, $\theta$ is the polar angle from the $z$-axis, and $\phi$ is the azimuthal angle in the $xy$-plane. In these coordinates, the total wave function splits into a product of a radial part and an angular part:

![Spherical coordinate system showing radius r, polar angle theta, and azimuthal angle phi](assets/spherical-coordinates.webp)
*Figure: Spherical polar coordinates (r, theta, phi) used to separate the Schrödinger wave equation into radial and angular parts.*

$$
\psi(r, \theta, \phi) = R(r)\,\Theta(\theta)\,\Phi(\phi)
$$

- **$R(r)$ (Radial function):** Depends only on distance $r$ from the nucleus and is governed by quantum numbers **$n$ and $l$**. It controls the size of the orbital and how electron density varies with distance.
- **$\Theta(\theta)\Phi(\phi)$ (Angular function):** Depends only on the angles $\theta$ and $\phi$ and is governed by quantum numbers **$l$ and $m_l$**. It controls the 3D shape and spatial orientation of the orbital.

---

## Radial Wave Functions $R(r)$

To write the radial wave functions cleanly for any one-electron species of atomic number $Z$, we define a dimensionless distance variable $\sigma$:

$$
\sigma = \frac{2Zr}{n a_0}
$$

where $a_0 = 0.529\text{ \AA}$ is the first Bohr radius of hydrogen. Notice that every radial wave function contains a polynomial in $\sigma$ of degree $(n - l - 1)$ multiplied by an exponential decay factor $e^{-\sigma/2}$.

| Orbital | $n$ | $l$ | Polynomial Order ($n - l - 1$) | Radial Wave Function $R_{n,l}(r)$ |
| :--- | :--- | :--- | :--- | :--- |
| $1s$ | $1$ | $0$ | $0$ | $R_{1s}(r) = 2 \left(\frac{Z}{a_0}\right)^{3/2} e^{-\sigma/2}$ |
| $2s$ | $2$ | $0$ | $1$ | $R_{2s}(r) = \frac{1}{2\sqrt{2}} \left(\frac{Z}{a_0}\right)^{3/2} (2 - \sigma) e^{-\sigma/2}$ |
| $2p$ | $2$ | $1$ | $0$ | $R_{2p}(r) = \frac{1}{2\sqrt{6}} \left(\frac{Z}{a_0}\right)^{3/2} \sigma e^{-\sigma/2}$ |
| $3s$ | $3$ | $0$ | $2$ | $R_{3s}(r) = \frac{1}{9\sqrt{3}} \left(\frac{Z}{a_0}\right)^{3/2} (6 - 6\sigma + \sigma^2) e^{-\sigma/2}$ |
| $3p$ | $3$ | $1$ | $1$ | $R_{3p}(r) = \frac{1}{9\sqrt{6}} \left(\frac{Z}{a_0}\right)^{3/2} \sigma (4 - \sigma) e^{-\sigma/2}$ |
| $3d$ | $3$ | $2$ | $0$ | $R_{3d}(r) = \frac{1}{9\sqrt{30}} \left(\frac{Z}{a_0}\right)^{3/2} \sigma^2 e^{-\sigma/2}$ |

---

## Nodes and Radial Graphs

A **node** (or nodal surface) is a region in space where the wave function $\psi$ and therefore the probability density $|\psi|^2$ drops to zero (excluding $r = 0$ and $r \to \infty$). Nodes come in two types:

- **Radial (spherical) nodes:** Concentric spherical shells around the nucleus where $R(r) = 0$. Their number equals the degree of the radial polynomial:

$$
\text{Number of radial nodes} = n - l - 1
$$

- **Angular nodes:** Planes (or cones) passing through the nucleus where the angular part $\Theta(\theta)\Phi(\phi) = 0$:

$$
\text{Number of angular nodes} = l
$$

- **Total nodes:** Adding both types gives the total number of nodes in any orbital:

$$
\text{Total nodes} = (n - l - 1) + l = n - 1
$$

### Graphs of $R(r)$ and $R^2(r)$ vs $r$

Plotting $R(r)$ and $R^2(r)$ against distance $r$ reveals two key visual rules:

1. **Behavior at the nucleus ($r = 0$):** **Only $s$-orbitals do not start from the origin.** For $1s$, $2s$, $3s$, etc., $R(0)$ and $R^2(0)$ have a finite, maximum value at $r = 0$. Every other orbital ($p, d, f, \dots$) starts at zero at the origin ($R(0) = 0$) because of the $\sigma^l$ factor.
2. **Crossing/touching the $r$-axis:** The number of times $R(r)$ crosses the $r$-axis (changing sign) and $R^2(r)$ touches the $r$-axis (staying non-negative) for $r > 0$ equals $n - l - 1$:
   - **$n - l - 1 = 0$ ($1s, 2p, 3d, 4f$):** Zero radial nodes; the curve decays smoothly toward zero without crossing the axis.
   - **$n - l - 1 = 1$ ($2s, 3p, 4d, 5f$):** One radial node; $R(r)$ crosses the $r$-axis once and goes negative before approaching zero, while $R^2(r)$ dips to zero once and rises to a second positive hump.
   - **$n - l - 1 = 2$ ($3s, 4p, 5d, 6f$):** Two radial nodes; $R(r)$ crosses the $r$-axis twice, and $R^2(r)$ touches zero twice.

---

## Radial Probability Distribution Function $P(r)$

Knowing the probability density $R^2(r)$ at a single point is not enough to tell us at what **radius** $r$ we are most likely to find an electron, because larger spheres have much more surface area. Imagine throwing darts at a target: even if the density of hits is highest at the bullseye, a ring further out covers a much larger area.

To find the probability of locating the electron anywhere inside a thin spherical shell of thickness $dr$ at radius $r$ (between $r$ and $r + dr$), we multiply the probability density $R^2(r)$ by the volume $dV$ of that spherical shell.

### Deriving Shell Volume $dV$ and $P(r)$

The volume $dV$ of a spherical shell between radius $r$ and $r + dr$ is:

$$
dV = \frac{4}{3}\pi(r + dr)^3 - \frac{4}{3}\pi r^3
$$

Expanding $(r + dr)^3 = r^3 + 3r^2\,dr + 3r\,(dr)^2 + (dr)^3$:

$$
dV = \frac{4}{3}\pi \left[ r^3 + 3r^2\,dr + 3r\,(dr)^2 + (dr)^3 - r^3 \right]
$$

Since $dr$ is infinitesimally small, higher powers $(dr)^2$ and $(dr)^3$ are negligible, leaving:

$$
dV = \frac{4}{3}\pi (3r^2\,dr) = 4\pi r^2\,dr
$$

The probability $P$ of finding the electron in this shell is $P = R^2(r)\,dV = 4\pi r^2 R^2(r)\,dr$. Dividing by $dr$ gives the **radial probability distribution function (RPDF)**, $P(r)$:

$$
P(r) = 4\pi r^2 R^2(r)
$$

Key characteristics of $P(r)$ vs $r$ plots:

- **Starts at the origin:** Because of the $r^2$ factor, $P(0) = 0$ for *all* orbitals, including $s$-orbitals.
- **Number of maxima:** The number of peaks (maxima) in a $P(r)$ vs $r$ plot is $(n - l)$.
- **Ground-state hydrogen ($1s$):** Has $1 - 0 = 1$ peak, located at $r = a_0$ (the first Bohr radius).

### Comparing $2s$ and $2p$ Curves: Penetration

Comparing the $P(r)$ curves for $2s$ and $2p$ explains a crucial rule in multi-electron atoms:

- **$2s$ orbital ($n=2, l=0$):** Has $n - l = 2$ maxima a small inner peak very close to the nucleus and a large outer peak at $270\text{ pm}$, separated by $1$ radial node.
- **$2p$ orbital ($n=2, l=1$):** Has $n - l = 1$ maximum, located at $210\text{ pm}$, with $0$ radial nodes.

Even though the main peak of $2p$ ($210\text{ pm}$) is slightly closer to the nucleus than the main peak of $2s$ ($270\text{ pm}$), the small inner maximum of $2s$ allows the $2s$ electron to spend more time very close to the nucleus (**penetration**). As a result, a $2s$ electron is held more tightly by the nucleus and has lower energy than a $2p$ electron in multi-electron atoms.

---

## Angular Wave Functions and Orbital Shapes

Because $|\psi|^2$ remains nonzero at all finite distances, we cannot draw a surface enclosing $100\%$ of the electron's probability. Instead, we draw **boundary surface diagrams** that enclose a region (typically around $90\%$ probability) where $|\psi|^2$ is constant. The **sign** ($+$ or $-$) shown on orbital lobes indicates the **sign of the wave function $\psi$**, not electric charge.

### Shapes of s and p Orbitals

- **$s$-orbital ($l = 0, m_l = 0$):** Its angular function is a constant:

![Boundary surface diagrams of spherical s orbitals and dumbbell-shaped px, py, and pz orbitals](assets/s-p-orbitals.webp)
*Figure: Boundary surface shapes of s (spherical) and p (dumbbell) atomic orbitals.*

$$
\Theta(\theta)\Phi(\phi) = \frac{1}{\sqrt{4\pi}}
$$

Because there is no dependence on $\theta$ or $\phi$, the probability of finding an $s$-electron at a given distance is identical in every direction, making all $s$-orbitals **spherical**. Their size increases with $n$: $4s > 3s > 2s > 1s$.

- **$p$-orbitals ($l = 1, m_l = -1, 0, +1$):** Each $p$-orbital is **dumbbell-shaped**, consisting of two lobes on opposite sides of a nodal plane passing through the nucleus. The three $p$-orbitals are identical in size, shape, and energy for a given $n$, and are oriented mutually perpendicular along the $x$, $y$, and $z$ axes ($4p > 3p > 2p$):
  - $p_x$: $\Theta(\theta)\Phi(\phi) = \sqrt{\frac{3}{4\pi}}\sin\theta\cos\phi$
  - $p_y$: $\Theta(\theta)\Phi(\phi) = \sqrt{\frac{3}{4\pi}}\sin\theta\sin\phi$
  - $p_z$: $\Theta(\theta)\Phi(\phi) = \sqrt{\frac{3}{4\pi}}\cos\theta$

### Shapes of d Orbitals

For $l = 2$, $n$ must be at least $3$, and there are five $m_l$ values ($-2, -1, 0, +1, +2$), giving five $d$-orbitals that are equivalent in energy (for a given $n$):

![Boundary surface diagrams of the five d orbitals including dz2 with its central ring and the four cloverleaf d orbitals](assets/d-orbitals.webp)
*Figure: Boundary surface shapes of the five d orbitals: dxy, dxz, dyz, dx2-y2, and the doughnut-shaped dz2.*

- **$d_{z^2}$ ($m_l = 0$):** $\Theta(\theta)\Phi(\phi) = \sqrt{\frac{5}{16\pi}}(3\cos^2\theta - 1)$. Uniquely **doughnut-shaped**, with two main lobes along the $z$-axis and a central ring (torus) in the $xy$-plane.
- **$d_{x^2 - y^2}$:** $\Theta(\theta)\Phi(\phi) = \sqrt{\frac{15}{4\pi}}\sin^2\theta\cos 2\phi$. Double-dumbbell with four lobes lying directly along the $x$ and $y$ axes.
- **$d_{xy}$:** $\Theta(\theta)\Phi(\phi) = \sqrt{\frac{15}{4\pi}}\sin^2\theta\sin 2\phi$. Double-dumbbell in the $xy$-plane with lobes between the $x$ and $y$ axes.
- **$d_{xz}$:** $\Theta(\theta)\Phi(\phi) = \sqrt{\frac{15}{4\pi}}\sin\theta\cos\theta\cos\phi$. Double-dumbbell in the $xz$-plane with lobes between the $x$ and $z$ axes.
- **$d_{yz}$:** $\Theta(\theta)\Phi(\phi) = \sqrt{\frac{15}{4\pi}}\sin\theta\cos\theta\sin\phi$. Double-dumbbell in the $yz$-plane with lobes between the $y$ and $z$ axes.

### Nodal Planes Table for s, p, and d Orbitals

A **nodal plane** is a flat plane passing through the nucleus where the probability of finding an electron is zero.

| Orbital | Angular Nodes ($l$) | Nodal Planes / Surfaces |
| :--- | :--- | :--- |
| $s$ | $0$ | None |
| $p_x$ | $1$ | $yz$-plane |
| $p_y$ | $1$ | $xz$-plane |
| $p_z$ | $1$ | $xy$-plane |
| $d_{xy}$ | $2$ | $xz$ and $yz$ planes |
| $d_{yz}$ | $2$ | $xz$ and $xy$ planes |
| $d_{xz}$ | $2$ | $xy$ and $yz$ planes |
| $d_{x^2 - y^2}$ | $2$ | Two planes perpendicular to the $xy$-plane, passing through the origin and inclined at $45^\circ$ to the $x$ and $y$ axes |
| $d_{z^2}$ | $2$ | None (**two nodal cones** are present instead of nodal planes) |

---

## Worked Examples

### Example 1: Locating the Radial Node of a 2s Orbital

**Problem:** The wave function of a $2s$ electron in a hydrogen atom is given by:

$$
\psi_{2s} = \frac{1}{4\sqrt{2\pi}} \left(\frac{1}{a_0}\right)^{3/2} \left(2 - \frac{r}{a_0}\right) e^{-r/(2a_0)}
$$

If it has a radial node at $r = r_0$, find the relation between $r_0$ and $a_0$.

**Idea / Strategy:** At a radial node, the probability density $|\psi|^2$ (and thus $\psi_{2s}$) equals zero. Set $\psi_{2s} = 0$ at $r = r_0$ and solve for $r_0$.

Setting $\psi_{2s} = 0$ at $r = r_0$:

$$
\frac{1}{4\sqrt{2\pi}} \left(\frac{1}{a_0}\right)^{3/2} \left(2 - \frac{r_0}{a_0}\right) e^{-r_0/(2a_0)} = 0
$$

Since the constant prefactor and the exponential term $e^{-r_0/(2a_0)}$ are always nonzero for finite $r_0$, the polynomial factor must be zero:

$$
2 - \frac{r_0}{a_0} = 0 \implies r_0 = 2a_0
$$

---

### Example 2: Nodal Surface Radius for a $\text{He}^+$ Ion

**Problem:** Given that the radial polynomial factor for a $2s$-like orbital is $(2 - Zr)$ where radius $r$ is in atomic units ($\text{au}$), find the radius of the nodal surface for a $\text{He}^+$ ion.

**Idea / Strategy:** Identify the atomic number $Z$ for $\text{He}^+$ and set the polynomial factor $(2 - Zr)$ equal to zero.

For $\text{He}^+$, the atomic number is $Z = 2$. At the nodal surface, $R(r) = 0$:

$$
2 - Zr = 0
$$

Substitute $Z = 2$:

$$
2 - 2r = 0 \implies r = \frac{2}{2} = 1\text{ au}
$$

---

### Example 3: Ratio of Probability Densities at $r = 0$ and $r = a_0$

**Problem:** For an orbital whose radial wave function decays as $\psi \propto e^{-r/a_0}$, find the ratio of the probability density of finding the electron at the nucleus ($r = 0$) to that at $r = a_0$.

**Idea / Strategy:** Probability density is $P = |\psi|^2$. Square the exponential dependence first, then evaluate at $r = 0$ and $r = a_0$.

Since $\psi \propto e^{-r/a_0}$, the probability density is:

$$
|\psi|^2 \propto \left(e^{-r/a_0}\right)^2 = e^{-2r/a_0}
$$

Evaluating at $r = 0$ and $r = a_0$:

$$
\frac{|\psi|^2_{r=0}}{|\psi|^2_{r=a_0}} = \frac{e^{0}}{e^{-2a_0/a_0}} = \frac{1}{e^{-2}} = e^2
$$

---

### Example 4: Counting Angular and Spherical Nodes in 4p, 3p, and 3s

**Problem:** Find the number of angular nodes and spherical (radial) nodes in: (a) $4p$, (b) $3p$, and (c) $3s$.

**Idea / Strategy:** Use $\text{Angular nodes} = l$ and $\text{Spherical (radial) nodes} = n - l - 1$, recalling $l = 0$ for $s$ and $l = 1$ for $p$.

- **(a) $4p$:** $n = 4$, $l = 1$
  - Angular nodes $= l = 1$
  - Spherical nodes $= n - l - 1 = 4 - 1 - 1 = 2$

- **(b) $3p$:** $n = 3$, $l = 1$
  - Angular nodes $= l = 1$
  - Spherical nodes $= n - l - 1 = 3 - 1 - 1 = 1$

- **(c) $3s$:** $n = 3$, $l = 0$
  - Angular nodes $= l = 0$
  - Spherical nodes $= n - l - 1 = 3 - 0 - 1 = 2$

---

### Example 5: Energy of State $s_1$ in Hydrogen Ground-State Units

**Problem:** In a $\text{Li}^{2+}$ ion ($Z = 3$), let $s_1$ be a spherically symmetrical state with one radial node, and let $s_2$ be another state with one radial node whose energy equals the ground-state energy of a hydrogen atom, $(E_{s_2})_{\text{Li}^{2+}} = (E_1)_{\text{H}}$. Find the energy of state $s_1$ in units of the hydrogen atom ground-state energy.

**Idea / Strategy:** First identify the quantum number $n$ of $s_1$ from its symmetry ($s$-orbital, $l = 0$) and radial node count ($n - l - 1 = 1$). Then use $E_n \propto \frac{Z^2}{n^2}$ to take the ratio with hydrogen ($n = 1, Z = 1$).

1. **Identify $s_1$:** A spherically symmetrical state is an $s$-orbital ($l = 0$). Having one radial node means:

$$
n - l - 1 = 1 \implies n - 0 - 1 = 1 \implies n = 2
$$

So $s_1$ is the $2s$ state of $\text{Li}^{2+}$ ($Z = 3, n = 2$). (For completeness, $s_2$ satisfies $-13.6\frac{3^2}{n_2^2} = -13.6\frac{1^2}{1^2} \implies n_2 = 3$, and having $1$ radial node means $3 - l_2 - 1 = 1 \implies l_2 = 1$, so $s_2 = 3p$.)

2. **Calculate the energy ratio:**

$$
\frac{E_{s_1}}{(E_{\text{H}})_{n=1}} = \frac{-13.6 \times \frac{3^2}{2^2}}{-13.6 \times \frac{1^2}{1^2}} = \frac{9}{4} = 2.25
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Schrödinger wave equation | $\frac{\partial^2 \psi}{\partial x^2} + \frac{\partial^2 \psi}{\partial y^2} + \frac{\partial^2 \psi}{\partial z^2} + \frac{8\pi^2 m}{h^2}(E - V)\psi = 0$ | 3D standing-wave equation for an electron |
| Separated wave function | $\psi(r,\theta,\phi) = R(r)\Theta(\theta)\Phi(\phi)$ | Radial part ($n, l$) $\times$ Angular part ($l, m_l$) |
| Dimensionless radius | $\sigma = \frac{2Zr}{n a_0}$ | $a_0 = 0.529\text{ \AA}$; dimensionless |
| Radial (spherical) nodes | $n - l - 1$ | Concentric spherical shells where $R(r) = 0$ |
| Angular nodes | $l$ | Nodal planes or cones where $\Theta\Phi = 0$ |
| Total nodes | $n - 1$ | Sum of radial and angular nodes |
| Spherical shell volume | $dV = 4\pi r^2\,dr$ | Volume between radius $r$ and $r + dr$ |
| Radial probability distribution | $P(r) = 4\pi r^2 R^2(r)$ | Probability per unit radius; $n - l$ maxima |

---

## Common Mistakes and JEE Traps

1. **Thinking $\psi$ has physical meaning or that $|\psi|^2$ can be negative:**
   - **Wrong:** Treating $\psi$ as the electron's path or assuming negative lobes of a $p$-orbital have negative probability or negative charge.
   - **Right:** $\psi$ has no physical meaning; its sign only indicates the mathematical sign of the wave function. Probability density $|\psi|^2$ is always positive.

2. **Confusing $R^2(r)$ graphs with $P(r) = 4\pi r^2 R^2(r)$ graphs at $r = 0$:**
   - **Wrong:** Assuming the radial probability distribution $P(r)$ for a $1s$ orbital is maximum at the nucleus ($r = 0$).
   - **Right:** $R^2(r)$ is maximum at $r = 0$ for all $s$-orbitals, whereas $P(r) = 4\pi r^2 R^2(r)$ is **zero at $r = 0$** for *every* orbital and peaks at $r = a_0$ for $1s$.

3. **Counting nodal planes in $d_{z^2}$:**
   - **Wrong:** Claiming $d_{z^2}$ has $2$ nodal planes because all $d$-orbitals have $l = 2$.
   - **Right:** $d_{z^2}$ has $2$ angular nodes, which are **two nodal cones**, and **zero nodal planes**.

4. **Assuming $2p$ is closer to the nucleus than $2s$ in multi-electron atoms:**
   - **Wrong:** Concluding $2p$ is lower in energy than $2s$ because its single $P(r)$ peak ($210\text{ pm}$) is smaller than the outer $2s$ peak ($270\text{ pm}$).
   - **Right:** The small inner peak of $2s$ gives it greater penetration near the nucleus, so $2s$ is held more tightly and has lower energy than $2p$.

---

## Quick Check (Try It Yourself)

1. How many radial nodes, angular nodes, and total nodes are present in a $4d$ orbital?

<details>
<summary>Show Answer & Explanation</summary>

For a $4d$ orbital, $n = 4$ and $l = 2$.

- Radial nodes $= n - l - 1 = 4 - 2 - 1 = 1$
- Angular nodes $= l = 2$
- Total nodes $= n - 1 = 4 - 1 = 3$

</details>

2. Which of the following orbitals has a nonzero value of $R(r)$ at the nucleus ($r = 0$): $2p$, $3d$, $3s$, or $4f$?

<details>
<summary>Show Answer & Explanation</summary>

Only **$3s$** has a nonzero value of $R(r)$ at $r = 0$. Among all orbitals, only $s$-orbitals ($l = 0$) do not start from the origin in $R(r)$ vs $r$ and $R^2(r)$ vs $r$ graphs.

</details>

3. How many maxima appear in the radial probability distribution curve $P(r)$ vs $r$ for a $3p$ orbital, and how many nodal planes does $d_{x^2 - y^2}$ have?

<details>
<summary>Show Answer & Explanation</summary>

- Number of maxima in $P(r)$ vs $r$ for $3p$ ($n = 3, l = 1$) $= n - l = 3 - 1 = 2$.
- $d_{x^2 - y^2}$ has **$2$ nodal planes**, both perpendicular to the $xy$-plane, passing through the origin, and inclined at $45^\circ$ to the $x$ and $y$ axes.

</details>

