## Introduction

Every electric current creates an invisible magnetic field in the space around it the principle behind electromagnets, electric motors, MRI scanners, and power transmission lines. Before you can design or analyze any of these systems, you need a reliable way to calculate the exact magnetic field produced by a current-carrying wire of any shape.

Think of a current-carrying wire as a long string of tiny lightbulbs: each tiny segment of the wire contributes a small amount of brightness (magnetic field) at a distant point, and the total effect at that point is the sum of the contributions from every segment. **Biot-Savart's law** gives us the exact rule for the magnetic field produced by one tiny current element, and calculus lets us add them all up for a straight conductor.

### Prerequisites
- Basic vector algebra (cross product $\vec{A} \times \vec{B}$ and unit vectors $\hat{i}, \hat{j}, \hat{k}$)
- Right-triangle trigonometry ($\sin$, $\cos$, $\tan$, $\sec$)
- Basic definite integration ($\int \cos\theta \, d\theta$ and $\int \frac{dx}{x}$)

---

## Biot-Savart's Experimental Law

Suppose a steady current $i$ flows through a thin wire (which may be straight or curved). Rather than trying to guess the field of the entire wire at once, Biot and Savart measured how a tiny infinitesimal length element $d\vec{l}$ of the wire pointing in the direction of the current creates a small magnetic field $d\vec{B}$ at a test point $P$ located at position vector $\vec{r}$ relative to the element.

![Diagram illustrating Biot-Savart's law with a current element, position vector r, and magnetic field vector dB](assets/biot-savart-law.webp)
*Figure: Geometry of Biot-Savart's law showing the current element, position vector r to the test point, angle between them, and the resulting magnetic field element dB.*

### Proportionality Relations

Experimental observations show that the magnitude $dB$ of the magnetic field at point $P$ due to the current element $i \, d\vec{l}$ depends on four factors:

1. **Directly proportional to the current and element length:** $dB \propto i \, dl$ (doubling the current or the length of the tiny segment doubles its magnetic contribution).
2. **Inversely proportional to the square of the distance:** $dB \propto \frac{1}{r^2}$ (just like gravity or electrostatics, the influence weakens rapidly with distance).
3. **Proportional to the sine of the angle:** $dB \propto \sin\theta$, where $\theta$ is the angle between the current element $d\vec{l}$ and the position vector $\vec{r}$. A point directly ahead of or behind the current element ($\theta = 0^\circ$ or $180^\circ$) experiences zero magnetic field, while a point perpendicular to the element ($\theta = 90^\circ$) experiences the maximum field.

Combining these experimental relations gives:

$$
dB \propto \frac{i \, dl \sin\theta}{r^2}
$$

### Scalar and Vector Forms

Introducing the proportionality constant $\frac{\mu_0}{4\pi}$ (where $\mu_0$ is the permeability of free space), we obtain the **scalar form** of Biot-Savart's law:

$$
dB = \frac{\mu_0}{4\pi} \frac{i \, dl \sin\theta}{r^2}
$$

Because magnetic field is a vector quantity, its direction matters just as much as its magnitude. Experimentally, $d\vec{B}$ is perpendicular to both $d\vec{l}$ and $\vec{r}$, following the right-hand cross-product rule. Writing $\sin\theta$ via the cross product $d\vec{l} \times \vec{r}$ (which has magnitude $dl \, r \sin\theta$, requiring an extra factor of $r$ in the denominator) gives the **vector form**:

$$
d\vec{B} = \frac{\mu_0}{4\pi} \frac{i (d\vec{l} \times \vec{r})}{r^3}
$$

Here, $\vec{r}$ is the position vector of the test point $P$ with respect to $d\vec{l}$, and $\theta$ is the angle between $d\vec{l}$ and $\vec{r}$.

### Resultant Magnetic Field

To find the total magnetic field $\vec{B}$ due to the entire wire, we apply the principle of superposition and integrate the vector contributions from every current element along the wire:

$$
\vec{B} = \int d\vec{B}
$$

---

## Magnetic Field of a Thin Straight Current-Carrying Conductor

Now let us use Biot-Savart's law to find the magnetic field at a point $P$ near a thin straight conductor $AB$ carrying a steady current $I$ from $B$ to $A$.

![Diagram for determining the magnetic field due to a steady current in a straight wire](assets/straight-wire-field.webp)
*Figure: Setup for integrating Biot-Savart's law along a straight current-carrying conductor at a perpendicular distance from the wire.*

### Step-by-Step Derivation ($\sin\theta_1 + \sin\theta_2$ Form)

Let $O$ be the foot of the perpendicular dropped from point $P$ onto the line of the wire, and let the perpendicular distance be $OP = d$ (also commonly denoted $a$ or $R$). Consider a small element $d\vec{l}$ of the wire at a distance $l$ from $O$, and let $\theta$ be the angle that the line joining the element to $P$ makes with the perpendicular $OP$.

Because all current elements along the straight wire lie on the same line, the cross product $d\vec{l} \times \vec{r}$ points in the **same direction** for every element perpendicular to the plane of the page, inwards ($\otimes$, when $P$ is to the right of an upward current). This means we can directly integrate the scalar magnitudes $dB$!

From the right triangle formed by $O$, the element, and $P$:

- The position along the wire is $l = d \tan\theta$. Differentiating gives:

$$
dl = d \sec^2\theta \, d\theta
$$

- The distance from the element to $P$ is:

$$
r = d \sec\theta
$$

- The angle $\alpha$ between $d\vec{l}$ and $\vec{r}$ satisfies $\alpha = 90^\circ - \theta$, so $\sin\alpha = \sin(90^\circ - \theta) = \cos\theta$.

Substituting these into Biot-Savart's scalar law:

$$
dB = \frac{\mu_0}{4\pi} \frac{I \, dl \sin\alpha}{r^2} = \frac{\mu_0}{4\pi} \frac{I (d \sec^2\theta \, d\theta) \cos\theta}{d^2 \sec^2\theta}
$$

The $\sec^2\theta$ factors cancel, and one factor of $d$ cancels, leaving a remarkably simple integrand:

$$
dB = \frac{\mu_0 I}{4\pi d} \cos\theta \, d\theta
$$

If the ends $A$ and $B$ of the wire subtend angles $\theta_1$ (above $OP$) and $\theta_2$ (below $OP$) at point $P$, we integrate $\theta$ from $-\theta_2$ to $+\theta_1$:

$$
B = \frac{\mu_0 I}{4\pi d} \int_{-\theta_2}^{\theta_1} \cos\theta \, d\theta = \frac{\mu_0 I}{4\pi d} [\sin\theta]_{-\theta_2}^{\theta_1} = \frac{\mu_0 I}{4\pi d} (\sin\theta_1 - \sin(-\theta_2))
$$

Since $\sin(-\theta_2) = -\sin\theta_2$, we obtain the standard finite-wire formula:

$$
B = \frac{\mu_0 I}{4\pi d} (\sin\theta_1 + \sin\theta_2)
$$

### Alternative Form When $P$ Lies Outside the Line of the Wire ($\cos\alpha_1 - \cos\alpha_2$ Form)

Sometimes a point $P$ lies off to the side such that the perpendicular from $P$ to the line of the wire falls *outside* the segment $AB$. Suppose the lines from $P$ to the two ends of the wire make angles $\alpha_1$ and $\alpha_2$ with the direction of the current, as measured along the wire.

Then the angles measured from the perpendicular line are $90^\circ - \alpha_1$ and $90^\circ - \alpha_2$, both on the same side of the perpendicular. Taking the integration limits from $-(90^\circ - \alpha_1)$ to $-(90^\circ - \alpha_2)$:

$$
B_P = \frac{\mu_0 I}{4\pi d} \int_{-(90^\circ - \alpha_1)}^{-(90^\circ - \alpha_2)} \cos\theta \, d\theta = \frac{\mu_0 I}{4\pi d} [\sin(90^\circ - \alpha_1) - \sin(90^\circ - \alpha_2)]
$$

Using $\sin(90^\circ - \alpha) = \cos\alpha$, this becomes:

$$
B_P = \frac{\mu_0 I}{4\pi d} (\cos\alpha_1 - \cos\alpha_2)
$$

### Important Special Cases

| Configuration | Angle Limits | Magnetic Field Magnitude $B$ |
|---|---|---|
| **Perpendicular bisector** (symmetric wire of length $2L$ at distance $a$) | $\theta_1 = \theta_2 = \theta$, $\sin\theta = \frac{L}{\sqrt{L^2 + a^2}}$ | $B = \frac{\mu_0 I \sin\theta}{2\pi a} = \frac{\mu_0 I L}{2\pi a \sqrt{L^2 + a^2}}$ |
| **Infinitely long straight wire** | $\theta_1 \to 90^\circ$, $\theta_2 \to 90^\circ$ | $B = \frac{\mu_0 I}{2\pi d}$ |
| **Point opposite one end of a semi-infinite wire** | $\theta_1 = 0^\circ$, $\theta_2 = 90^\circ$ | $B = \frac{\mu_0 I}{4\pi d}$ |

---

## Cylindrical Symmetry and the Right-Hand Thumb Rule

When a straight wire is infinitely long, rotating the wire around its own axis or sliding it along its length changes nothing physically. Because of this **cylindrical symmetry**, the magnitude of the magnetic field depends only on the perpendicular distance $r$ from the wire ($B = \frac{\mu_0 I}{2\pi r}$), and the **magnetic field lines are concentric circles** centered on the wire in planes perpendicular to it.

![Right-hand thumb rule showing concentric circular magnetic field lines around a straight current-carrying wire](assets/right-hand-thumb-rule.webp)
*Figure: Right-hand thumb rule: pointing the right thumb in the direction of the current causes the fingers to curl in the direction of the circular magnetic field lines.*

To find the direction of the magnetic field intensity (MFI) at any point around a straight wire, we use the **Right-Hand Thumb Rule**:

- Hold the wire in your right hand with your **thumb pointing along the direction of the current**.
- The **direction in which your fingers curl** gives the direction of the magnetic field lines (MFI).

In cylindrical coordinates $(r, \phi, z)$ where $\hat{r} \times \hat{\phi} = \hat{z}$, if the current flows in the $+z$-direction, Biot-Savart's law shows that the magnetic field points purely in the $\hat{\phi}$-direction (tangent to the circle). On a 2D page, we use $\otimes$ to represent a vector pointing **into** the page and $\odot$ to represent a vector pointing **out of** the page.

---

## Progressive Worked Examples

### Example 1: Semi-Infinite Straight Wire

Find the magnetic field at point $P$ due to a semi-infinite straight wire carrying current $I$ upwards, where $P$ is at perpendicular distance $d$ from the line of the wire, and the line joining $P$ to the finite bottom end $M$ makes an angle $\theta$ below the perpendicular.

**Idea / Strategy:** A semi-infinite wire extends to infinity on one side ($\theta_2 = 90^\circ$) and ends at angle $\theta_1 = \theta$ on the other side of the perpendicular. Integrate $\cos\theta \, d\theta$ between these limits.

1. Set the lower limit to $-\theta$ (since the finite end $M$ lies below the perpendicular at angle $\theta$) and the upper limit to $+90^\circ$ (since the other end extends to $\infty$).
2. Apply the integral form of the straight-wire formula:

$$
B_P = \frac{\mu_0 I}{4\pi d} \int_{-\theta}^{90^\circ} \cos\theta' \, d\theta'
$$

3. Evaluate the antiderivative:

$$
B_P = \frac{\mu_0 I}{4\pi d} [\sin 90^\circ - \sin(-\theta)] = \frac{\mu_0 I}{4\pi d} (\sin\theta + 1)
$$

4. By the Right-Hand Thumb Rule, if the current flows upwards and $P$ is to the right, the field at $P$ is directed into the page ($\otimes$).

---

### Example 2: Magnetic Field Due to Two Parallel Wires at $P_1$, $P_2$, and $P_3$

Two long parallel wires separated by $10\text{ m}$ carry currents of $2\text{ A}$ (upwards, on the left) and $5\text{ A}$ (downwards, on the right). Find the resultant magnetic field at:
- $P_1$, located $2\text{ m}$ to the left of the $2\text{ A}$ wire,
- $P_2$, located $2\text{ m}$ to the right of the $2\text{ A}$ wire (between the wires),
- $P_3$, located $5\text{ m}$ to the right of the $5\text{ A}$ wire.

**Idea / Strategy:** Use the infinite-wire formula $B = \frac{\mu_0 I}{2\pi r}$ for each wire separately, determine each field's direction ($\otimes$ or $\odot$) using the Right-Hand Thumb Rule, and take into-the-page ($\otimes$) as positive.

1. **At point $P_1$:**
   - Distance from the $2\text{ A}$ wire is $2\text{ m}$ (field is $\odot$, negative).
   - Distance from the $5\text{ A}$ wire is $2 + 10 = 12\text{ m}$ (field is $\otimes$, positive).
   - Resultant field:

$$
B_{P_1} = -\frac{\mu_0(2)}{2\pi(2)} + \frac{\mu_0(5)}{2\pi(12)} = \frac{\mu_0}{2\pi}\left(-1 + \frac{5}{12}\right) = -\frac{7\mu_0}{24\pi}
$$

   The negative sign indicates the net field is directed out of the page ($\odot$).

2. **At point $P_2$:**
   - Distance from the $2\text{ A}$ wire is $2\text{ m}$ (field is $\otimes$, positive).
   - Distance from the $5\text{ A}$ wire is $10 - 2 = 8\text{ m}$ (field is $\otimes$, positive).
   - Since both fields point into the page, their magnitudes add:

$$
B_{P_2} = \frac{\mu_0(2)}{2\pi(2)} + \frac{\mu_0(5)}{2\pi(8)} = \frac{\mu_0}{2\pi}\left(1 + \frac{5}{8}\right) = \frac{13\mu_0}{16\pi} \quad (\otimes)
$$

3. **At point $P_3$:**
   - Distance from the $2\text{ A}$ wire is $10 + 5 = 15\text{ m}$ (field is $\otimes$, positive).
   - Distance from the $5\text{ A}$ wire is $5\text{ m}$ (field is $\odot$, negative).
   - Resultant field:

$$
B_{P_3} = \frac{\mu_0(2)}{2\pi(15)} - \frac{\mu_0(5)}{2\pi(5)} = \frac{\mu_0}{2\pi}\left(\frac{2}{15} - 1\right) = -\frac{13\mu_0}{30\pi}
$$

   The net field at $P_3$ is $\frac{13\mu_0}{30\pi}$ directed out of the page ($\odot$).

---

### Example 3: Resultant Magnetic Field at the Centre $C$ of a Rectangular Loop

A rectangular wire loop $PQRS$ of length $PQ = SR = \sqrt{3}a$ and width $QR = PS = a$ carries a steady clockwise current $i$. Find the resultant magnetic field at its centre $C$.

**Idea / Strategy:** Break the loop into four finite straight segments. By the Right-Hand Thumb Rule, all four segments produce fields in the same direction ($\otimes$) at $C$, and opposite sides contribute equally.

1. **Field due to $PQ$ (and $SR$):**
   - Perpendicular distance from $C$ to $PQ$ is $d_1 = \frac{a}{2}$.
   - Half-length of $PQ$ is $\frac{\sqrt{3}a}{2}$, so $\tan\theta_1 = \frac{\sqrt{3}a / 2}{a / 2} = \sqrt{3} \implies \theta_1 = 60^\circ$ on both sides.
   - Using the finite-wire formula:

$$
B_{PQ} = \frac{\mu_0 i}{4\pi(a/2)}(\sin 60^\circ + \sin 60^\circ) = \frac{\mu_0 i}{2\pi a}\left(\frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2}\right) = \frac{\sqrt{3}\mu_0 i}{2\pi a}
$$

2. **Field due to $SP$ (and $QR$):**
   - Perpendicular distance from $C$ to $SP$ is $d_2 = \frac{\sqrt{3}a}{2}$.
   - Half-length of $SP$ is $\frac{a}{2}$, so $\tan\theta_2 = \frac{a / 2}{\sqrt{3}a / 2} = \frac{1}{\sqrt{3}} \implies \theta_2 = 30^\circ$ on both sides.
   - Using the finite-wire formula:

$$
B_{SP} = \frac{\mu_0 i}{4\pi(\sqrt{3}a/2)}(\sin 30^\circ + \sin 30^\circ) = \frac{\mu_0 i}{2\pi\sqrt{3}a}\left(\frac{1}{2} + \frac{1}{2}\right) = \frac{\mu_0 i}{2\pi\sqrt{3}a}
$$

3. **Total magnetic field at $C$:**
   - Since all four segments produce $\otimes$ fields and $B_{PQ} = B_{SR}$, $B_{SP} = B_{QR}$:

$$
B_{\text{res}} = 2(B_{PQ} + B_{SP}) = 2\left(\frac{\sqrt{3}\mu_0 i}{2\pi a} + \frac{\mu_0 i}{2\pi\sqrt{3}a}\right) = \frac{\mu_0 i}{\pi a}\left(\sqrt{3} + \frac{1}{\sqrt{3}}\right) = \frac{4\mu_0 i}{\sqrt{3}\pi a} \quad (\otimes)
$$

---

### Example 4: Two Parallel Wires Along the $z$-Axis

Two long straight wires $W_1$ and $W_2$ are placed parallel to the $z$-axis at $(-a, 0)$ and $(+a, 0)$ respectively, each carrying current $I$. The current in $W_1$ is directed outwards ($\odot$, along $+z$) and in $W_2$ is directed inwards ($\otimes$, along $-z$). Find the magnetic field vector $\vec{B}$ at $P(0, \sqrt{3}a)$ and $Q(a, a)$.

**Idea / Strategy:** Find the magnitude $B = \frac{\mu_0 I}{2\pi r}$ from each wire, draw each vector perpendicular to the line joining the wire to the point using the Right-Hand Thumb Rule, and add the vectors by resolving into $\hat{i}$ and $\hat{j}$ components.

1. **At point $P(0, \sqrt{3}a)$:**
   - Distance from both $W_1$ and $W_2$ to $P$ is $r = \sqrt{a^2 + (\sqrt{3}a)^2} = \sqrt{4a^2} = 2a$.
   - Thus, $| \vec{B}_1 | = | \vec{B}_2 | = B = \frac{\mu_0 I}{2\pi(2a)} = \frac{\mu_0 I}{4\pi a}$.
   - The triangle $W_1 P W_2$ is equilateral (base $2a$, sides $2a$), so the lines $W_1 P$ and $W_2 P$ make $60^\circ$ with the $x$-axis.
   - By the Right-Hand Thumb Rule, $\vec{B}_1$ points up-and-left and $\vec{B}_2$ points up-and-right, each making an angle of $60^\circ$ with the $+y$-axis.
   - Their $x$-components cancel by symmetry, and their $y$-components add:

$$
B_P = 2B \cos 60^\circ = 2\left(\frac{\mu_0 I}{4\pi a}\right)\left(\frac{1}{2}\right) = \frac{\mu_0 I}{4\pi a}
$$

$$
\vec{B}_P = \frac{\mu_0 I}{4\pi a}\hat{j}
$$

2. **At point $Q(a, a)$:**
   - Distance from $W_1(-a, 0)$ to $Q(a, a)$ is $r_1 = \sqrt{(2a)^2 + a^2} = \sqrt{5}a$, so:

$$
B_1 = \frac{\mu_0 I}{2\pi\sqrt{5}a}
$$

   - Distance from $W_2(a, 0)$ to $Q(a, a)$ is $r_2 = a$ (directly above $W_2$), so:

$$
B_2 = \frac{\mu_0 I}{2\pi a}
$$

   - By the Right-Hand Thumb Rule (current in $W_2$ is inwards), $\vec{B}_2$ points along $+\hat{i}$.
   - The line $W_1 Q$ makes an angle $\theta$ with the $+x$-axis where $\tan\theta = \frac{a}{2a} = \frac{1}{2}$, giving $\sin\theta = \frac{1}{\sqrt{5}}$ and $\cos\theta = \frac{2}{\sqrt{5}}$.
   - Since $\vec{B}_1$ is perpendicular to $W_1 Q$ (pointing up and left, making angle $\theta$ with the $+y$-axis):

$$
\vec{B}_1 = -B_1 \sin\theta\,\hat{i} + B_1 \cos\theta\,\hat{j}
$$

   - Combining $\vec{B}_1$ and $\vec{B}_2$:

$$
\vec{B}_Q = (B_2 - B_1 \sin\theta)\hat{i} + (B_1 \cos\theta)\hat{j}
$$

$$
\vec{B}_Q = \left(\frac{\mu_0 I}{2\pi a} - \frac{\mu_0 I}{2\pi\sqrt{5}a} \cdot \frac{1}{\sqrt{5}}\right)\hat{i} + \left(\frac{\mu_0 I}{2\pi\sqrt{5}a} \cdot \frac{2}{\sqrt{5}}\right)\hat{j} = \frac{2\mu_0 I}{5\pi a}\hat{i} + \frac{\mu_0 I}{5\pi a}\hat{j}
$$

---

### Example 5: Large Metal Sheet of Width $w$

A large (infinitely long) metal sheet of width $w$ carries a total steady current $I$ uniformly distributed across its width $w$. Find the magnetic field at a point $P$ lying in the plane of the sheet at a distance $a$ from its near edge.

**Idea / Strategy:** Model the sheet as a collection of infinitely many thin, infinitely long parallel wires of width $dx$. Find the field $dB$ of one strip at distance $x$ from $P$ and integrate across the width of the sheet.

1. Consider a thin strip of width $dx$ at a distance $x$ from point $P$. Because the current $I$ is uniformly distributed over width $w$, the current carried by this strip is:

$$
dI = \frac{I}{w} dx
$$

2. Treating this strip as an infinitely long thin wire at distance $x$ from $P$, the magnitude of its magnetic field at $P$ is:

$$
dB = \frac{\mu_0 \, dI}{2\pi x} = \frac{\mu_0 I \, dx}{2\pi w x}
$$

3. Every strip in the sheet produces a magnetic field in the same direction (inwards, $\otimes$, if current flows up the sheet and $P$ is to the right). Therefore, we integrate $dB$ from the near edge ($x = a$) to the far edge ($x = a + w$):

$$
B_{\text{res}} = \int_{x=a}^{a+w} \frac{\mu_0 I}{2\pi w} \frac{dx}{x} = \frac{\mu_0 I}{2\pi w} [\ln x]_a^{a+w} = \frac{\mu_0 I}{2\pi w} \ln\left(\frac{a + w}{a}\right)
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Biot-Savart Law (Scalar) | $dB = \frac{\mu_0}{4\pi} \frac{i \, dl \sin\theta}{r^2}$ | Magnitude of magnetic field ($\text{T}$) due to element $dl$ |
| Biot-Savart Law (Vector) | $d\vec{B} = \frac{\mu_0}{4\pi} \frac{i (d\vec{l} \times \vec{r})}{r^3}$ | Vector field ($\text{T}$); $\vec{r}$ from $d\vec{l}$ to $P$ |
| Finite Straight Wire | $B = \frac{\mu_0 I}{4\pi d}(\sin\theta_1 + \sin\theta_2)$ | $d$ = perpendicular distance ($\text{m}$); $\theta_1, \theta_2$ from perpendicular |
| Finite Wire (Point Outside) | $B = \frac{\mu_0 I}{4\pi d}(\cos\alpha_1 - \cos\alpha_2)$ | $\alpha_1, \alpha_2$ = angles with wire direction |
| Infinite Straight Wire | $B = \frac{\mu_0 I}{2\pi d}$ | Cylindrical symmetry; circular field lines ($\text{T}$) |
| Semi-Infinite Wire (at End) | $B = \frac{\mu_0 I}{4\pi d}$ | Point $P$ on perpendicular at one end ($\theta_1 = 0^\circ, \theta_2 = 90^\circ$) |
| Uniform Current Sheet (Width $w$) | $B = \frac{\mu_0 I}{2\pi w} \ln\left(\frac{a + w}{a}\right)$ | In plane of sheet, distance $a$ from near edge ($\text{T}$) |

---

## Common Mistakes and JEE Traps

1. **Using $r$ instead of $d$ in the straight-wire formula:**
   - **Wrong:** Plugging the slant distance from the wire's end into $B = \frac{\mu_0 I}{4\pi d}(\sin\theta_1 + \sin\theta_2)$.
   - **Right:** $d$ is always the **perpendicular distance** from point $P$ to the extended line of the wire, even if the foot of the perpendicular falls outside the wire segment.

2. **Sign of $\theta_1$ and $\theta_2$ when both ends lie on the same side of the perpendicular:**
   - **Wrong:** Blindly adding $\sin\theta_1 + \sin\theta_2$ when point $P$ is not opposite the wire segment.
   - **Right:** When both ends are on the same side of the perpendicular, one angle is negative relative to the other, giving $\sin\theta_1 - \sin\theta_2$ (or equivalently $\cos\alpha_1 - \cos\alpha_2$).

3. **Confusing $r^2$ in the scalar form with $r^3$ in the vector form:**
   - **Wrong:** Writing $d\vec{B} = \frac{\mu_0}{4\pi} \frac{i (d\vec{l} \times \vec{r})}{r^2}$.
   - **Right:** The numerator $d\vec{l} \times \vec{r}$ already contains a factor of $r$ (since $|\vec{r}| = r$), so the denominator in the vector form must be $r^3$ (unless you use the unit vector $\hat{r}$).

4. **Treating a wide metal sheet as a single wire at its centre:**
   - **Wrong:** Replacing a sheet of width $w$ at distance $a$ with a single wire at distance $a + \frac{w}{2}$.
   - **Right:** Because $B \propto \frac{1}{x}$ is nonlinear, you must integrate $dB$ across the width $w$, which yields the logarithmic formula $\frac{\mu_0 I}{2\pi w}\ln\left(\frac{a+w}{a}\right)$.

---

## Quick Check (Try It Yourself)

1. A straight wire carries a current $I$ along the $+x$-axis. What is the magnetic field at a point $P$ lying on the $+x$-axis ahead of the wire?

<details>
<summary>Show Answer & Explanation</summary>

The magnetic field is **zero** ($B = 0$). Every current element $d\vec{l}$ along the wire is parallel to the position vector $\vec{r}$ pointing to $P$, so $\theta = 0^\circ$ and $\sin 0^\circ = 0$ in Biot-Savart's law $dB = \frac{\mu_0}{4\pi}\frac{I \, dl \sin\theta}{r^2}$.

</details>

2. Find the magnitude of the magnetic field at the centre of a square loop of side $L$ carrying a steady current $I$.

<details>
<summary>Show Answer & Explanation</summary>

For each of the 4 sides, the perpendicular distance from the centre is $d = \frac{L}{2}$, and both ends subtend $\theta_1 = \theta_2 = 45^\circ$ at the centre. Using the Right-Hand Thumb Rule, all 4 sides produce fields in the same direction:

$$B_{\text{side}} = \frac{\mu_0 I}{4\pi(L/2)}(\sin 45^\circ + \sin 45^\circ) = \frac{\mu_0 I}{2\pi L}\left(\frac{2}{\sqrt{2}}\right) = \frac{\mu_0 I}{\sqrt{2}\pi L}$$

Multiplying by 4 for all four sides:

$$B_{\text{total}} = 4 B_{\text{side}} = \frac{2\sqrt{2}\mu_0 I}{\pi L}$$

</details>

3. A long metal sheet of width $w$ carries current $I$ uniformly distributed across its width. What happens to the magnetic field $B = \frac{\mu_0 I}{2\pi w}\ln\left(\frac{a+w}{a}\right)$ at point $P$ in the plane of the sheet when $a \gg w$?

<details>
<summary>Show Answer & Explanation</summary>

When $a \gg w$, $\frac{w}{a} \ll 1$, so we can use the approximation $\ln\left(1 + \frac{w}{a}\right) \approx \frac{w}{a}$:

$$B \approx \frac{\mu_0 I}{2\pi w}\left(\frac{w}{a}\right) = \frac{\mu_0 I}{2\pi a}$$

Far away from the sheet, its width becomes negligible and it behaves just like a single infinitely long thin wire at distance $a$.

</details>

