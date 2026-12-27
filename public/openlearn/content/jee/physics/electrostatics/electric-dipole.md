## Introduction

Every time you heat food in a microwave oven or dissolve salt in water, you are watching **electric dipoles** at work. A water molecule, for instance, is electrically neutral overall, yet its oxygen end carries a slight negative charge and its hydrogen end carries a slight positive charge. Because those opposite charges sit a tiny distance apart, the molecule twists and aligns whenever an external electric field passes by.

Think of an electric dipole like a tiny dumbbell with equal and opposite charges at its two ends instead of equal masses. Even though the net charge is zero, the separation between $+q$ and $-q$ means their effects do not cancel everywhere in space. One end is always slightly closer to a nearby point than the other, creating a distinct electric field, electric potential, and rotational response.

**Prerequisites:** Before starting this lesson, you should be comfortable with Coulomb's law, the electric field of a point charge ($E = \frac{kq}{r^2}$), electric potential ($V = \frac{kq}{r}$), basic vector cross and dot products, and simple harmonic motion (SHM).

## What Is an Electric Dipole?

An **electric dipole** is a system of two point charges of equal magnitude $q$ and opposite sign ($-q$ and $+q$) separated by a small distance $a$, such that the distance $r$ to any observation point is much larger than the separation ($r \gg a$).

![Diagram showing two equal and opposite charges -q and +q separated by a displacement vector pointing from -q to +q, defining the electric dipole moment p.](assets/dipole-moment-definition.webp)
*Figure: Definition of an electric dipole moment vector pointing from the negative charge to the positive charge.*

To describe both the strength and orientation of this pair, we define the **electric dipole moment** $\vec{p}$. Intuitively, a dipole is stronger if the charges are larger or if they are pulled farther apart, so its magnitude is the product of charge and separation. In physics, the dipole moment vector points from the negative charge ($-q$) to the positive charge ($+q$).

$$
p = q a
$$

- **SI Unit:** coulomb-metre ($\text{C}\cdot\text{m}$, often written $\text{C m}$).
- **CGS Unit:** **Debye ($\text{D}$)**, defined as the dipole moment of two equal and opposite charges of $10^{-10}\ \text{Franklin}$ ($\text{Fr}$) separated by $1\ \text{\AA} = 10^{-8}\ \text{cm}$:

$$
1\ \text{D} = 10^{-10}\ \text{Fr} \times 10^{-8}\ \text{cm} = 10^{-18}\ \text{Fr}\cdot\text{cm}
$$

Converting to SI units (using $1\ \text{C} = 3 \times 10^9\ \text{Fr}$ and $1\ \text{cm} = 10^{-2}\ \text{m}$):

$$
1\ \text{D} = 10^{-18} \times \frac{1}{3 \times 10^9}\ \text{C} \times 10^{-2}\ \text{m} \approx 3.3 \times 10^{-30}\ \text{C}\cdot\text{m}
$$

> **Physics vs. Chemistry Convention:** In physics, $\vec{p}$ points from $-q$ to $+q$. In chemistry, the dipole moment arrow is conventionally drawn from $+q$ to $-q$. Always use the $-q \to +q$ direction in electrostatics problems.

## Electric Field Due to an Electric Dipole

Because a dipole consists of two point charges, we can find its electric field at any location by adding the fields of $+q$ and $-q$ vectorially (the principle of superposition). Let $K = \frac{1}{4\pi\varepsilon_0}$.

![Electric field lines around an electric dipole consisting of a positive and a negative point charge.](content/jee/physics/capacitance/assets/electric-dipole-field.webp)
*Figure: Electric field lines around a physical electric dipole, emerging from +q and terminating on -q.*

### Field at an Axial Point

Consider a point $P$ on the axis of the dipole at a distance $r$ from its centre, on the side of $+q$. Since $P$ is closer to $+q$ (at distance $r - \frac{a}{2}$) than to $-q$ (at distance $r + \frac{a}{2}$), the outward field from $+q$ is stronger than the inward field from $-q$. The net field points along $\vec{p}$:

$$
E_{\text{axial}} = \frac{Kq}{\left(r - \frac{a}{2}\right)^2} - \frac{Kq}{\left(r + \frac{a}{2}\right)^2}
$$

Combining the fractions over a common denominator gives the **exact axial field** for any dipole:

$$
E_{\text{axial}} = Kq \frac{\left(r + \frac{a}{2}\right)^2 - \left(r - \frac{a}{2}\right)^2}{\left(r^2 - \frac{a^2}{4}\right)^2} = \frac{Kq(2ra)}{\left(r^2 - \frac{a^2}{4}\right)^2} = \frac{2Kpr}{\left(r^2 - \frac{a^2}{4}\right)^2}
$$

When the dipole is **short** ($r \gg a$), we neglect $\frac{a^2}{4}$ compared to $r^2$, giving:

$$
\vec{E}_{\text{axial}} = \frac{2K\vec{p}}{r^3}
$$

Notice that the axial field points in the **same direction** as $\vec{p}$ and falls off as $\frac{1}{r^3}$ (faster than the $\frac{1}{r^2}$ decay of a single point charge because the opposite charges partially cancel).

### Field at an Equatorial Point

Now consider a point on the perpendicular bisector (equatorial line) of the dipole at a distance $r$ from its centre. By symmetry, the point is equidistant from $-q$ and $+q$, at distance $\sqrt{r^2 + \left(\frac{a}{2}\right)^2}$ from each.

Both charges produce fields of equal magnitude $E_0 = \frac{Kq}{r^2 + (a/2)^2}$: the field from $+q$ points away from $+q$, while the field from $-q$ points toward $-q$. When we resolve these two vectors:
- Their components perpendicular to the dipole axis are equal and opposite, so they cancel out.
- Their components parallel to the dipole axis both point **opposite** to $\vec{p}$ (from $+q$ toward $-q$), so they add up: $E_{\text{net}} = 2 E_0 \cos\theta$.

From the geometry of the triangle, $\cos\theta = \frac{a/2}{\sqrt{r^2 + (a/2)^2}}$. Substituting $E_0$ and $\cos\theta$:

$$
E_{\text{eqt}} = 2 \left(\frac{Kq}{r^2 + \frac{a^2}{4}}\right) \frac{a/2}{\left(r^2 + \frac{a^2}{4}\right)^{1/2}} = \frac{Kqa}{\left(r^2 + \frac{a^2}{4}\right)^{3/2}} = \frac{Kp}{\left(r^2 + \frac{a^2}{4}\right)^{3/2}}
$$

For a **short dipole** ($r \gg a$), neglecting $\frac{a^2}{4}$ gives the vector form:

$$
\vec{E}_{\text{eqt}} = -\frac{K\vec{p}}{r^3}
$$

The negative sign shows that at any equatorial point, $\vec{E}_{\text{eqt}}$ is **antiparallel** (opposite) to $\vec{p}$, and its magnitude is half the axial field at the same distance $r$.

### Field at a General Point $(r, \theta)$

What if a point $A$ lies at distance $r$ from the centre of a short dipole at an arbitrary angle $\theta$ from the dipole moment $\vec{p}$? Instead of doing messy coordinate geometry from scratch, we can **resolve $\vec{p}$ into two perpendicular components**:

1. $p \cos\theta$ **along the radial line** $OA$: relative to this component, $A$ is an **axial** point, so it produces a radial field $E_r$ pointing outward along $\vec{r}$:

$$
E_r = \frac{2Kp\cos\theta}{r^3}
$$

2. $p \sin\theta$ **perpendicular to the radial line**: relative to this component, $A$ is an **equatorial** point, so it produces a tangential field $E_t$ pointing opposite to the $p\sin\theta$ component (in the direction of increasing $\theta$):

$$
E_t = \frac{Kp\sin\theta}{r^3}
$$

Since $E_r$ and $E_t$ are perpendicular to each other, the magnitude of the net electric field is:

$$
E_{\text{net}} = \sqrt{E_r^2 + E_t^2} = \sqrt{\left(\frac{2Kp\cos\theta}{r^3}\right)^2 + \left(\frac{Kp\sin\theta}{r^3}\right)^2}
$$

Using $\sin^2\theta + \cos^2\theta = 1$, we get $4\cos^2\theta + \sin^2\theta = 1 + 3\cos^2\theta$:

$$
E_{\text{net}} = \frac{Kp}{r^3}\sqrt{1 + 3\cos^2\theta}
$$

If $\phi$ is the angle that $\vec{E}_{\text{net}}$ makes with the radial line $\vec{r}$, then:

$$
\tan\phi = \frac{E_t}{E_r} = \frac{Kp\sin\theta / r^3}{2Kp\cos\theta / r^3} = \frac{\tan\theta}{2}
$$

## Electric Potential Due to a Short Dipole

Electric potential $V$ is a **scalar** quantity, which makes it much easier to compute than the electric field we simply add the potentials due to $+q$ and $-q$ algebraically.

![Electric field lines and equipotential surfaces of an electric dipole, showing the zero-potential equatorial plane.](assets/dipole-equipotentials.webp)
*Figure: Electric field lines and equipotential contours around an electric dipole, with V = 0 along the equatorial bisector.*

### Potential at an Axial Point

At a distance $r$ from the centre along the axis (on the $+q$ side):

$$
V = \frac{Kq}{r - \frac{a}{2}} + \frac{K(-q)}{r + \frac{a}{2}} = \frac{Kqa}{r^2 - \frac{a^2}{4}}
$$

For a short dipole ($r \gg a$), we neglect $\frac{a^2}{4}$:

$$
V_{\text{axial}} = \frac{Kp}{r^2}
$$

### Potential at an Equatorial Point

Every point on the perpendicular bisector is at the same distance $\sqrt{r^2 + \frac{a^2}{4}}$ from $+q$ and $-q$. Therefore, the positive and negative potentials cancel completely:

$$
V_{\text{eqt}} = \frac{Kq}{\sqrt{r^2 + \frac{a^2}{4}}} + \frac{K(-q)}{\sqrt{r^2 + \frac{a^2}{4}}} = 0
$$

This means the entire equatorial plane of a dipole is an equipotential surface at $V = 0$.

### Potential at a General Point $(r, \theta)$

Just as we did for the electric field, resolve $\vec{p}$ into $p\cos\theta$ along $\vec{r}$ and $p\sin\theta$ perpendicular to $\vec{r}$.
- For $p\cos\theta$, point $A$ is axial, giving $V_1 = \frac{Kp\cos\theta}{r^2}$.
- For $p\sin\theta$, point $A$ is equatorial, giving $V_2 = 0$.

Adding these scalar potentials gives the general dipole potential:

$$
V = \frac{Kp\cos\theta}{r^2} = \frac{K(\vec{p} \cdot \vec{r})}{r^3}
$$

## Dipole in a Uniform Electric Field: Torque and SHM

Suppose a dipole of moment $\vec{p}$ is placed in a uniform electric field $\vec{E}$ at an angle $\theta$ with $\vec{E}$.

![An electric dipole p oriented at an angle in a uniform electric field E, experiencing a restoring torque tau = p x E.](assets/dipole-torque-uniform-field.webp)
*Figure: Torque acting on an electric dipole in a uniform electric field, tending to align p with E.*

- The charge $+q$ experiences a force $\vec{F}_+ = +q\vec{E}$.
- The charge $-q$ experiences a force $\vec{F}_- = -q\vec{E}$.

Because $\vec{E}$ is uniform, the two forces are equal in magnitude and opposite in direction, so the **net translational force is zero**:

$$
\vec{F}_{\text{net}} = q\vec{E} - q\vec{E} = \vec{0}
$$

However, the two forces act along different lines (unless $\theta = 0^\circ$ or $180^\circ$), forming a couple that tends to rotate the dipole toward alignment with $\vec{E}$. The perpendicular distance between the lines of action of the forces is $a\sin\theta$, so the magnitude of the **torque** is:

$$
\tau = (qE)(a\sin\theta) = pE\sin\theta
$$

In vector form:

$$
\vec{\tau} = \vec{p} \times \vec{E}
$$

### Small-Angle Simple Harmonic Motion (SHM)

If the dipole is displaced by a small angle $\theta$ from its aligned position ($\theta = 0$), the torque acts to restore it back toward $\theta = 0$:

$$
\tau_{\text{net}} = -pE\sin\theta
$$

For small angles ($\theta \ll 1\ \text{rad}$), $\sin\theta \approx \theta$, so:

$$
\tau_{\text{net}} = -(pE)\theta
$$

Since the restoring torque is proportional to $-\theta$, the dipole executes **angular SHM** with torsional constant $C = pE$. If $I$ is the moment of inertia of the dipole about its axis of rotation, the time period of oscillation is:

$$
T = 2\pi\sqrt{\frac{I}{C}} = 2\pi\sqrt{\frac{I}{pE}}
$$

## Interaction Energy and Equilibrium

To find the potential (interaction) energy $U$ of a dipole in a uniform electric field $\vec{E}$, imagine the two charges $-q$ and $+q$ sitting on two equipotential planes at potentials $V_1$ and $V_2$, respectively. Since potential decreases in the direction of $\vec{E}$ and the separation along $\vec{E}$ is $a\cos\theta$, we have:

$$
V_1 - V_2 = E a \cos\theta \implies V_2 - V_1 = -E a \cos\theta
$$

The electrostatic interaction energy of the dipole is:

$$
U = (-q)V_1 + (+q)V_2 = q(V_2 - V_1) = -qEa\cos\theta = -pE\cos\theta
$$

In vector form:

$$
U = -\vec{p} \cdot \vec{E}
$$

From $U = -pE\cos\theta$, we identify two equilibrium positions (where $\tau = pE\sin\theta = 0$):

1. **Stable Equilibrium ($\theta = 0^\circ$):** $\vec{p}$ is parallel to $\vec{E}$. Here $U = -pE$ is **minimum**, and a small angular displacement produces a restoring torque that brings the dipole back.
2. **Unstable Equilibrium ($\theta = 180^\circ$):** $\vec{p}$ is antiparallel to $\vec{E}$. Here $U = +pE$ is **maximum**, and any small displacement causes the dipole to flip away from $180^\circ$.

## Dipole in a Non-Uniform Electric Field

When $\vec{E}$ varies with position, the forces on $+q$ and $-q$ no longer have the same magnitude, so the dipole experiences a **net translational force** in addition to any torque.

Suppose a short dipole of length $dx$ and moment $p = q\,dx$ is placed along the $x$-axis in an electric field $E(x)$ directed along $+x$. The charge $-q$ at $x$ feels force $-qE(x)$, while $+q$ at $x + dx$ feels force $+qE(x + dx)$. Thus:

$$
F_{\text{net}} = qE(x + dx) - qE(x) = q \left(\frac{E(x + dx) - E(x)}{dx}\right) dx
$$

Since $q\,dx = p$, we obtain:

$$
F_{\text{net}} = p\frac{dE}{dx}
$$

If the field increases in the direction of $\vec{p}$ ($\frac{dE}{dx} > 0$), the dipole is pulled toward the stronger field; if $\frac{dE}{dx} < 0$, it is pulled in the opposite direction.

## Dipole-Dipole Interaction

When two short dipoles $\vec{p}_1$ and $\vec{p}_2$ are separated by a distance $r$, each sits in the non-uniform electric field of the other. Because a dipole's field scales as $\frac{1}{r^3}$, its spatial derivative $\frac{dE}{dr}$ scales as $\frac{1}{r^4}$. Thus, dipole-dipole forces fall off as $\frac{1}{r^4}$ and interaction energies scale as $\frac{1}{r^3}$.

| Relative Orientation of Dipoles | Force ($F$) | Potential Energy ($U$) |
| :--- | :--- | :--- |
| **Collinear** ($\vec{p}_1$ and $\vec{p}_2$ aligned head-to-tail along the line joining them) | $\frac{1}{4\pi\varepsilon_0}\frac{6p_1 p_2}{r^4}$ (attractive) | $\frac{1}{4\pi\varepsilon_0}\frac{2p_1 p_2}{r^3}$ |
| **Parallel, perpendicular to $r$** ($\vec{p}_1 \parallel \vec{p}_2$, both perpendicular to the line joining them) | $\frac{1}{4\pi\varepsilon_0}\frac{3p_1 p_2}{r^4}$ (repulsive) | $\frac{1}{4\pi\varepsilon_0}\frac{p_1 p_2}{r^3}$ |
| **Orthogonal** ($\vec{p}_1 \perp r$ and $\vec{p}_2$ along the equatorial line of $\vec{p}_1$) | $\frac{1}{4\pi\varepsilon_0}\frac{3p_1 p_2}{r^4}$ (perpendicular to $r$) | $0$ |

## Worked Examples

### Example 1: Axial Field of a Non-Short Dipole

Two charges, each of magnitude $5\ \mu\text{C}$ but opposite in sign, are placed $4\ \text{cm}$ apart. Calculate the electric field intensity at a point that is at a distance $4\ \text{cm}$ from the midpoint on the axial line of the dipole (on the $+q$ side).

**Idea / Strategy:** Check whether the short-dipole condition ($r \gg a$) holds. Here $r = 4\ \text{cm}$ and $a = 4\ \text{cm}$, so $r$ is comparable to $a$ we **cannot** use $\frac{2Kp}{r^3}$ and must add the fields of $+q$ and $-q$ directly.

Given: $q = 5 \times 10^{-6}\ \text{C}$, $a = 4 \times 10^{-2}\ \text{m}$, $r = 4 \times 10^{-2}\ \text{m}$.

1. Distance of the point from $+q$: $r - \frac{a}{2} = 4\ \text{cm} - 2\ \text{cm} = 2\ \text{cm} = 2 \times 10^{-2}\ \text{m}$.
2. Distance of the point from $-q$: $r + \frac{a}{2} = 4\ \text{cm} + 2\ \text{cm} = 6\ \text{cm} = 6 \times 10^{-2}\ \text{m}$.
3. Net electric field along $\vec{p}$:

$$
E_{\text{res}} = E_+ - E_- = \frac{Kq}{(2 \times 10^{-2})^2} - \frac{Kq}{(6 \times 10^{-2})^2}
$$

$$
E_{\text{res}} = (9 \times 10^9)(5 \times 10^{-6}) \left(\frac{1}{4 \times 10^{-4}} - \frac{1}{36 \times 10^{-4}}\right)
$$

$$
E_{\text{res}} = 4.5 \times 10^4 \times \frac{8}{36 \times 10^{-4}} = 10^8\ \text{N/C}
$$

---

### Example 2: Equatorial Field of a Short Dipole

Two charges $\pm 10\ \mu\text{C}$ are placed $5 \times 10^{-3}\ \text{m}$ apart. Determine the electric field at a point $Q$ which is $0.15\ \text{m}$ away from the midpoint $O$ on the equatorial line.

**Idea / Strategy:** Compare $r = 0.15\ \text{m}$ with $a = 0.005\ \text{m}$. Since $r \gg a$, we can safely use the short-dipole equatorial formula $E = \frac{Kp}{r^3}$.

1. Calculate the dipole moment:

$$
p = q a = (10 \times 10^{-6}\ \text{C})(5 \times 10^{-3}\ \text{m}) = 5 \times 10^{-8}\ \text{C}\cdot\text{m}
$$

2. Substitute into the short-dipole equatorial formula:

$$
E = \frac{1}{4\pi\varepsilon_0}\frac{p}{r^3} = \frac{(9 \times 10^9)(5 \times 10^{-8})}{(0.15)^3} = \frac{450}{3.375 \times 10^{-3}} = 1.33 \times 10^5\ \text{N/C}
$$

The field is directed opposite to $\vec{p}$.

---

### Example 3: Charged Rod Released from $53^\circ$ in a Uniform Electric Field

Two point masses, each of mass $m$ and carrying equal and opposite charges $+q$ and $-q$, are attached to the ends of a non-conducting uniform rod of mass $m$ and length $\ell$. The system is released from rest in a uniform electric field $E$ at an initial angle $\theta = 53^\circ$ with $\vec{E}$. Find:
1. The angular acceleration of the rod just after release.
2. The angular velocity of the rod when it passes through stable equilibrium.
3. The work required by an external agent to rotate the system by $180^\circ$ from its initial position.

**Idea / Strategy:** Treat the rod-and-charge assembly as a rigid body with dipole moment $p = q\ell$ and total moment of inertia $I$ about its centre. Use $\tau = I\alpha$ for part (1), conservation of mechanical + electrostatic energy for part (2), and $W_{\text{ext}} = U_f - U_i$ for part (3).

First, compute the moment of inertia $I$ about the midpoint of the rod:

$$
I = \frac{m\ell^2}{12} + m\left(\frac{\ell}{2}\right)^2 + m\left(\frac{\ell}{2}\right)^2 = \frac{m\ell^2}{12} + \frac{m\ell^2}{2} = \frac{7m\ell^2}{12}
$$

**Part 1 (Angular acceleration just after release):**

The net torque at $\theta = 53^\circ$ is $\tau_{\text{net}} = pE\sin 53^\circ = q\ell E \left(\frac{4}{5}\right)$. Using $\tau_{\text{net}} = I\alpha$:

$$
\alpha = \frac{\frac{4}{5}q\ell E}{\frac{7}{12}m\ell^2} = \frac{48 qE}{35 m\ell}
$$

**Part 2 (Angular velocity at stable equilibrium $\theta = 0^\circ$):**

By energy conservation, $K_i + U_i = K_f + U_f$:

$$
0 + (-pE\cos 53^\circ) = \frac{1}{2}I\omega^2 + (-pE\cos 0^\circ)
$$

$$
\frac{1}{2}\left(\frac{7m\ell^2}{12}\right)\omega^2 = pE\left(1 - \frac{3}{5}\right) = \frac{2}{5}q\ell E
$$

Solving for $\omega$:

$$
\omega^2 = \frac{48 qE}{35 m\ell} \implies \omega = \sqrt{\frac{48 qE}{35 m\ell}}
$$

**Part 3 (Work required to rotate by $180^\circ$):**

Rotating from $\theta_i = 53^\circ$ by $180^\circ$ brings the dipole to $\theta_f = 180^\circ + 53^\circ$ (where $\cos(180^\circ + 53^\circ) = -\cos 53^\circ = -\frac{3}{5}$):

$$
W_{\text{ext}} = U_f - U_i = \left[-pE\cos(180^\circ + 53^\circ)\right] - \left[-pE\cos 53^\circ\right]
$$

$$
W_{\text{ext}} = q\ell E\left(\frac{3}{5}\right) + q\ell E\left(\frac{3}{5}\right) = \frac{6}{5}q\ell E
$$

---

### Example 4: Short Dipole on the Axis of a Charged Ring

A short dipole of dipole moment $p$ is placed on the axis of a uniformly charged ring (total charge $-Q$, radius $R$) at a distance $x = \frac{R}{\sqrt{2}}$ from the centre of the ring, with $\vec{p}$ along the axis. Find the force on the dipole due to the ring.

**Idea / Strategy:** A dipole on the axis of a ring experiences a force $F = p\frac{dE}{dx}$. Recall that the electric field on the axis of a ring is $E(x) = \frac{KQx}{(R^2 + x^2)^{3/2}}$ (in magnitude), which reaches its maximum at $x = \frac{R}{\sqrt{2}}$.

Using the non-uniform field force formula:

$$
F = p\frac{dE}{dx} = p\frac{d}{dx}\left[\frac{KQx}{(R^2 + x^2)^{3/2}}\right]
$$

Differentiating with respect to $x$:

$$
\frac{dE}{dx} = KQ\frac{(R^2 + x^2)^{3/2} - x \cdot \frac{3}{2}(R^2 + x^2)^{1/2}(2x)}{(R^2 + x^2)^3} = KQ\frac{R^2 - 2x^2}{(R^2 + x^2)^{5/2}}
$$

Evaluating at $x = \frac{R}{\sqrt{2}}$, we have $2x^2 = 2\left(\frac{R^2}{2}\right) = R^2$, so $R^2 - 2x^2 = 0$:

$$
F = 0
$$

Because the electric field of the ring is at an extremum at $x = \frac{R}{\sqrt{2}}$, its spatial gradient $\frac{dE}{dx}$ vanishes, and the net force on the short dipole is zero.

---

### Example 5: Short Dipole Near a Point Charge $Q$

A short dipole of dipole moment $p$ is placed at a distance $r$ from a point charge $+Q$, with $\vec{p}$ pointing radially away from $+Q$. Find the force on the dipole due to the point charge.

**Idea / Strategy:** The point charge creates a radially outward, non-uniform electric field $E(r) = \frac{KQ}{r^2}$ along $\vec{p}$. Apply $F = p\frac{dE}{dr}$.

1. Write the electric field of $+Q$ at distance $r$:

$$
E(r) = \frac{KQ}{r^2}
$$

2. Differentiate with respect to $r$ and multiply by $p$:

$$
F = p\frac{d}{dr}\left(\frac{KQ}{r^2}\right) = p\left(-\frac{2KQ}{r^3}\right) = -\frac{2KpQ}{r^3}
$$

The magnitude of the force is $\frac{2KpQ}{r^3}$, and the negative sign indicates it is directed **toward $+Q$** (attractive, because $-q$ is closer to $+Q$ than $+q$ is).

---

### Example 6: Force Between Two Perpendicular Short Dipoles

Find the force on short dipole $p_2$ due to short dipole $p_1$ if they are placed a distance $r$ apart in the orthogonal configuration: $\vec{p}_1$ points upward (perpendicular to the line joining them), and $\vec{p}_2$ points to the right along the equatorial line of $\vec{p}_1$.

**Idea / Strategy:** Dipole $p_2$ sits on the equatorial line of $p_1$. Find the electric field $E_1$ produced by $p_1$ at distance $r$, and evaluate $F_{\text{net}} = p_2 \frac{dE_1}{dr}$.

1. At the equatorial position of $p_1$, the electric field magnitude is:

$$
E_1(r) = \frac{Kp_1}{r^3}
$$

directed downward (opposite to $\vec{p}_1$).

2. For $p_2$, the net force on its charges $-q_2$ and $+q_2$ is:

$$
F_{\text{net}} = q_2 E_1(x + dx) - q_2 E_1(x) = p_2 \frac{dE_1}{dr}
$$

(Although $F = p\frac{dE}{dr}$ is usually derived when $\vec{p}$ is parallel to $\vec{E}$, in this configuration we obtain the same expression for the vertical force magnitude.)

3. Differentiating $E_1(r) = \frac{Kp_1}{r^3}$:

$$
F_{\text{net}} = p_2 \left|\frac{d}{dr}\left(\frac{Kp_1}{r^3}\right)\right| = \frac{3Kp_1 p_2}{r^4}
$$

The force has magnitude $\frac{3Kp_1 p_2}{r^4}$ and points **upward** (perpendicular to $r$).

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Electric dipole moment | $p = qa$ | Vector from $-q$ to $+q$; SI unit $\text{C}\cdot\text{m}$ ($1\ \text{D} = 3.3 \times 10^{-30}\ \text{C}\cdot\text{m}$) |
| Axial field (short dipole) | $\vec{E}_{\text{axial}} = \frac{2K\vec{p}}{r^3}$ | Along $\vec{p}$; valid for $r \gg a$; $\text{N/C}$ |
| Equatorial field (short dipole) | $\vec{E}_{\text{eqt}} = -\frac{K\vec{p}}{r^3}$ | Opposite to $\vec{p}$; valid for $r \gg a$; $\text{N/C}$ |
| General field ($r, \theta$) | $E_{\text{net}} = \frac{Kp}{r^3}\sqrt{1 + 3\cos^2\theta}$ | Radial $E_r = \frac{2Kp\cos\theta}{r^3}$, tangential $E_t = \frac{Kp\sin\theta}{r^3}$; $\tan\phi = \frac{\tan\theta}{2}$ |
| General potential ($r, \theta$) | $V = \frac{Kp\cos\theta}{r^2} = \frac{K(\vec{p}\cdot\vec{r})}{r^3}$ | $V_{\text{axial}} = \frac{Kp}{r^2}$, $V_{\text{eqt}} = 0$; Volts ($\text{V}$) |
| Torque in uniform field | $\vec{\tau} = \vec{p} \times \vec{E}$ | Magnitude $\tau = pE\sin\theta$; $\text{N}\cdot\text{m}$ |
| Small-angle SHM period | $T = 2\pi\sqrt{\frac{I}{pE}}$ | Valid for small oscillations about $\theta = 0$; seconds ($\text{s}$) |
| Interaction energy | $U = -\vec{p} \cdot \vec{E} = -pE\cos\theta$ | Minimum at $\theta = 0^\circ$ (stable), maximum at $\theta = 180^\circ$ (unstable); Joules ($\text{J}$) |
| Force in non-uniform field | $F_{\text{net}} = p\frac{dE}{dx}$ | Non-zero only when $\vec{E}$ varies with position; Newtons ($\text{N}$) |

## Common Mistakes and JEE Traps

1. **Using short-dipole formulas when $r$ is comparable to $a$:**
   - **Wrong:** Applying $E_{\text{axial}} = \frac{2Kp}{r^3}$ when $r = 4\ \text{cm}$ and $a = 4\ \text{cm}$.
   - **Right:** Check $r \gg a$ first. If $r$ is not much larger than $a$, use the exact formula $\frac{2Kpr}{\left(r^2 - \frac{a^2}{4}\right)^2}$ or superpose $+q$ and $-q$ directly.

2. **Confusing the chemistry and physics dipole directions:**
   - **Wrong:** Drawing $\vec{p}$ from $+q$ to $-q$ in electrostatics, which flips the signs of $\vec{E}_{\text{axial}}$, $\vec{E}_{\text{eqt}}$, $\vec{\tau}$, and $U$.
   - **Right:** In physics, $\vec{p}$ always points from $-q$ to $+q$.

3. **Assuming a dipole experiences zero net force in every electric field:**
   - **Wrong:** Saying $F_{\text{net}} = 0$ for a dipole near a point charge or on the axis of a ring.
   - **Right:** $F_{\text{net}} = 0$ holds **only in a uniform electric field**. In a non-uniform field, $F_{\text{net}} = p\frac{dE}{dx}$.

4. **Using $\cos\theta$ instead of $1 - \cos\theta$ for work done from equilibrium:**
   - **Wrong:** Writing $W_{\text{ext}} = -pE\cos\theta$ as the work to rotate a dipole from $\theta = 0^\circ$ to $\theta$.
   - **Right:** $W_{\text{ext}} = U_f - U_i = (-pE\cos\theta) - (-pE\cos 0^\circ) = pE(1 - \cos\theta)$.

## Quick Check (Try It Yourself)

1. The electric field due to a short dipole at a distance $r$ on the axial line is equal in magnitude to the electric field at a distance $r'$ on the equatorial line. What is the ratio $\frac{r}{r'}$?

<details>
<summary>Show Answer & Explanation</summary>

Equating the magnitudes of the axial and equatorial fields for a short dipole:

$$\frac{1}{4\pi\varepsilon_0}\frac{2p}{r^3} = \frac{1}{4\pi\varepsilon_0}\frac{p}{(r')^3}$$

$$\frac{2}{r^3} = \frac{1}{(r')^3} \implies \frac{r^3}{(r')^3} = 2 \implies \frac{r}{r'} = 2^{1/3}$$

</details>

2. A small charge system fixed near the origin has dipole moment $\vec{p} = (qa)\hat{i} + (qa)\hat{j}$. Find the electric potential at point $A(4, 3)$ (all parameters in SI units).

<details>
<summary>Show Answer & Explanation</summary>

The position vector of $A$ is $\vec{r} = 4\hat{i} + 3\hat{j}$, so $r = \sqrt{4^2 + 3^2} = 5\ \text{m}$. Using $V = \frac{K(\vec{p}\cdot\vec{r})}{r^3}$:

$$V_A = \frac{K[(qa)\hat{i} + (qa)\hat{j}] \cdot (4\hat{i} + 3\hat{j})}{5^3} = \frac{K(qa)(4 + 3)}{125} = \frac{7Kqa}{125}$$

</details>

3. What is the potential energy of two short dipoles $\vec{p}_1$ and $\vec{p}_2$ separated by distance $r$ when $\vec{p}_1$ is perpendicular to the line joining them and $\vec{p}_2$ lies along that line (orthogonal orientation)?

<details>
<summary>Show Answer & Explanation</summary>

The potential energy is $0$. Since $\vec{p}_2$ lies on the equatorial line of $\vec{p}_1$, the electric field of $\vec{p}_1$ at $\vec{p}_2$ is perpendicular to $\vec{p}_2$ (parallel to $-\vec{p}_1$). Thus $U = -\vec{p}_2 \cdot \vec{E}_1 = 0$.

</details>

