# Magnetic Field of Circular Loops, Arcs, and Helmholtz Coils

## Introduction

A straight current-carrying wire creates magnetic field lines that wrap around it in circles, spreading out its magnetic effect in space. If you bend that same wire into a circular loop, every segment of the wire cooperates: the magnetic field lines from all parts of the loop pass through the centre in the same direction, concentrating the field inside the loop. Stack two identical loops coaxially at a precise spacing, and you get **Helmholtz coils** a classic laboratory setup used to create a remarkably uniform magnetic field in a small region of space.

Think of it like people shouting toward the centre of a circle: if everyone stands in a ring and faces inward, all their voices reinforce at the middle. Similarly, bending a wire into a circular loop focuses the magnetic field at the centre and along the axis of symmetry.

**Prerequisites:** Before starting this lesson, you should be familiar with **Biot-Savart's Law** ($d\vec{B} = \frac{\mu_0}{4\pi}\frac{i\,d\vec{\ell} \times \vec{r}}{r^3}$), basic vector cross products, and standard trigonometry and calculus (integration and binomial approximation).

---

## Magnetic Field at the Centre of a Circular Loop or Arc

### Why Bending a Wire Concentrates the Field

Consider a circular loop of radius $R$ carrying a steady current $I$. Divide the loop into tiny length elements $d\vec{\ell}$. For every element around the circumference, the vector $\vec{r}$ from the element to the centre $C$ is perpendicular to $d\vec{\ell}$ (so $\theta = 90^\circ$ and $\sin 90^\circ = 1$), and every element lies at the exact same distance $R$ from $C$. Furthermore, by the cross product $d\vec{\ell} \times \vec{r}$, every single element produces a magnetic field $d\vec{B}$ at $C$ pointing in the **same direction** (either all into the page or all out of the page).

### Step-by-Step Derivation at the Centre

Using Biot-Savart's law for a single small element $d\ell$ at distance $R$ from the centre $C$:

$$
dB = \frac{\mu_0}{4\pi} \frac{I\,d\ell \sin 90^\circ}{R^2} = \frac{\mu_0 I}{4\pi R^2}\,d\ell
$$

Since all elements contribute in the same direction, we integrate the scalar magnitudes over the entire length $\ell$ of the circular loop or arc:

$$
B = \int dB = \frac{\mu_0 I}{4\pi R^2} \int_0^\ell d\ell = \frac{\mu_0 I \ell}{4\pi R^2}
$$

We can express the length $\ell$ in terms of the **number of turns** $N = \frac{\ell}{2\pi R}$ (where $N$ can be an integer like $1, 2, 3$ or a fraction like $\frac{1}{2}, \frac{1}{4}, \frac{1}{3}$):

$$
\ell = 2\pi R N \implies B = \frac{\mu_0 I (2\pi R N)}{4\pi R^2} = \frac{\mu_0 N I}{2R}
$$

### Circular Arcs and Common Fractions of a Loop

When a wire forms a circular arc of radius $r$ subtending an angle $\theta$ (in radians) at the centre $O$, the arc length is $\ell = r\theta$. Substituting $\ell = r\theta$ (or $N = \frac{\theta}{2\pi}$) gives:

$$
B_{\text{arc}} = \frac{\mu_0}{4\pi} \frac{\theta i}{r}
$$

If the magnetic field at the centre of a complete single-turn circular coil is denoted by $B_0 = \frac{\mu_0}{4\pi} \frac{2\pi i}{r} = \frac{\mu_0 i}{2r}$, then the field due to an arc subtending angle $\theta$ at the centre is simply:

$$
B_{\text{arc}} = \frac{B_0}{2\pi}\theta
$$

Notice also that if a wire forms the **remaining** portion of a circle after removing an angle $\theta$, the subtended angle is $(2\pi - \theta)$, giving $B = \frac{\mu_0}{4\pi}\frac{(2\pi - \theta)i}{r}$.

The table below summarizes the magnetic field at the centre for standard circular arcs:

| Geometry / Arc | Angle at Centre | Number of Turns ($N$) | Magnetic Field at Centre | Field in Terms of $B_0$ |
| :--- | :--- | :--- | :--- | :--- |
| Full circle | $360^\circ$ ($2\pi$) | $1$ | $\frac{\mu_0 i}{2r}$ | $B_0$ |
| Semi-circle | $180^\circ$ ($\pi$) | $\frac{1}{2}$ | $\frac{\mu_0 i}{4r}$ | $\frac{B_0}{2}$ |
| One-third circle | $120^\circ$ ($\frac{2\pi}{3}$) | $\frac{1}{3}$ | $\frac{\mu_0 i}{6r}$ | $\frac{B_0}{3}$ |
| Quarter-circle | $90^\circ$ ($\frac{\pi}{2}$) | $\frac{1}{4}$ | $\frac{\mu_0 i}{8r}$ | $\frac{B_0}{4}$ |
| One-sixth circle | $60^\circ$ ($\frac{\pi}{3}$) | $\frac{1}{6}$ | $\frac{\mu_0 i}{12r}$ | $\frac{B_0}{6}$ |
| One-twelfth circle | $30^\circ$ ($\frac{\pi}{6}$) | $\frac{1}{12}$ | $\frac{\mu_0 i}{24r}$ | $\frac{B_0}{12}$ |

---

## Direction Rules: Right-Hand Thumb Rule and Face-View Rule

Knowing the magnitude of $\vec{B}$ is only half the problem; you also need its direction, especially when superposing fields from multiple loops or arcs.

![Right-hand thumb rule for a current-carrying circular coil showing curled fingers along current I and stretched thumb along magnetic field B.](assets/coil-right-hand-rule.webp)
*Figure: Right-hand thumb rule: curling the right-hand fingers along the current I makes the stretched thumb point in the direction of the magnetic field B.*

### Right-Hand Thumb Rule for a Circular Loop

Curl the fingers of your right hand along the direction of the current around the circular loop or arc. Your stretched right thumb then points in the direction of the magnetic field $\vec{B}$ at the centre and along the axis.

### Face-View Direction Rule

An even faster way when looking directly at the plane of a loop along its axis is the **face-view rule**:

- **Anticlockwise current:** The magnetic field points **towards the viewer** (out of the page, denoted by a dot $\odot$).
- **Clockwise current:** The magnetic field points **away from the viewer** (into the page, denoted by a cross $\otimes$).

---

## Magnetic Field on the Axis of a Circular Loop

### Intuition: Why Only Axial Components Survive

Now move away from the centre along the axis of the circular loop (perpendicular to the plane of the loop) by a distance $x$. Every current element $d\vec{\ell}$ on the ring is at the same slant distance $\sqrt{R^2 + x^2}$ from the axial point $P$. Each element produces a tilted magnetic field $d\vec{B}$ perpendicular to the slant line.

By symmetry, if you pair up two diametrically opposite elements on the loop, their perpendicular (radial) components $dB\cos\phi$ point in opposite directions and **cancel out completely**. Only their components along the axis, $dB\sin\phi$, point in the same direction and add up.

### Step-by-Step Derivation on the Axis

Consider a circular coil of radius $R$ with $N$ integer turns carrying current $I$, and a point $P$ on its axis at distance $x$ from the centre.

For a single turn, take a small element $d\ell$ at distance $s = \sqrt{R^2 + x^2}$ from $P$. Since $d\vec{\ell}$ is tangent to the circle and $\vec{s}$ lies in the plane perpendicular to $d\vec{\ell}$, the angle between $d\vec{\ell}$ and $\vec{s}$ is $90^\circ$. By Biot-Savart's law:

$$
dB = \frac{\mu_0}{4\pi} \frac{I\,d\ell \sin 90^\circ}{s^2} = \frac{\mu_0 I\,d\ell}{4\pi (R^2 + x^2)}
$$

Let $\phi$ be the angle between the slant line $s$ and the axis. Then the axial component of $d\vec{B}$ is $dB\sin\phi$, where $\sin\phi = \frac{R}{s} = \frac{R}{\sqrt{R^2 + x^2}}$. Integrating around the entire circumference ($0$ to $2\pi R$) and multiplying by $N$ turns:

$$
B = N \int_0^{2\pi R} dB\sin\phi = N \int_0^{2\pi R} \frac{\mu_0 I\,d\ell}{4\pi (R^2 + x^2)} \cdot \frac{R}{\sqrt{R^2 + x^2}}
$$

$$
B = \frac{\mu_0 N I R}{4\pi (R^2 + x^2)^{3/2}} \int_0^{2\pi R} d\ell = \frac{\mu_0 N I R}{4\pi (R^2 + x^2)^{3/2}} (2\pi R)
$$

Simplifying gives the exact axial magnetic field formula:

$$
B = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}
$$

The direction of $\vec{B}$ on the axis is the same on both sides of the loop and is found by curling your right-hand fingers along the current; your thumb points along $\vec{B}$.

### Qualitative Magnetic Field Lines of a Circular Loop

Calculating $\vec{B}$ at points **off** the axis is mathematically difficult, but the qualitative pattern of magnetic field lines gives clear physical insight:

![Qualitative magnetic field lines passing through the interior of a circular current-carrying loop and looping around the outside.](assets/circular-loop-field-lines.webp)
*Figure: Qualitative magnetic field lines of a circular current loop: dense and nearly straight near the centre, forming closed loops around the conductor.*

- Near the centre of the loop, field lines are nearly straight, parallel, and closely spaced indicating a strong, nearly uniform field.
- Closer to the wire, the field lines form closed loops encircling the conductor.
- Further away, the field lines bulge outward and loop back around the outside of the coil, resembling the field of a short bar magnet (a magnetic dipole).

---

## Ratio of Centre Field to Axial Field and Limiting Cases

### The Ratio $B_{\text{centre}} / B_{\text{axis}}$

Let $r$ (or $a$) denote the radius of the circular coil. Comparing $B_{\text{centre}} = \frac{\mu_0 N i}{2r}$ with $B_{\text{axis}} = \frac{\mu_0 N i r^2}{2(r^2 + x^2)^{3/2}}$, we obtain the dimensionless ratio:

$$
\frac{B_{\text{centre}}}{B_{\text{axis}}} = \left(1 + \frac{x^2}{r^2}\right)^{3/2}
$$

This ratio is extremely useful for quick calculations at standard axial positions (using $a$ for the coil radius):

| Axial Position ($x$) | Ratio $\frac{B_c}{B_a}$ | Axial Field $B_a$ in Terms of $B_c$ |
| :--- | :--- | :--- |
| $x = 0$ (centre) | $1$ | $B_c$ |
| $x = \pm \frac{a}{2}$ | $\frac{5\sqrt{5}}{8}$ | $\frac{8}{5\sqrt{5}} B_c = \frac{4\mu_0 N i}{5\sqrt{5}\,a}$ |
| $x = \pm \frac{a}{\sqrt{2}}$ | $\left(\frac{3}{2}\right)^{3/2}$ | $\left(\frac{2}{3}\right)^{3/2} B_c$ |
| $x = \pm a$ | $2\sqrt{2}$ | $\frac{B_c}{2\sqrt{2}}$ |

### Inverse Formulas: Finding $x$ for a Given Field Drop

Often a problem gives the fraction by which the field has dropped and asks for the distance $x$:

1. If $B_a = \frac{B_c}{n}$, then $\left(1 + \frac{x^2}{r^2}\right)^{3/2} = n \implies 1 + \frac{x^2}{r^2} = n^{2/3}$, which gives:

$$
x = \pm r\sqrt{n^{2/3} - 1}
$$

2. If $B_a = \frac{B_c}{\sqrt{n}}$, then $\left(1 + \frac{x^2}{r^2}\right)^{3/2} = n^{1/2} \implies 1 + \frac{x^2}{r^2} = n^{1/3}$, which gives:

$$
x = \pm r\sqrt{n^{1/3} - 1}
$$

### Far-Field Limit ($x \gg r$)

When the observation point is very far from the coil ($x \gg r$), we can neglect $r^2$ compared to $x^2$ in the denominator $(r^2 + x^2)^{3/2} \approx x^3$:

$$
B_{\text{axis}} \approx \frac{\mu_0 N i r^2}{2x^3} = \frac{\mu_0}{4\pi} \frac{2\pi N i r^2}{x^3} = \frac{\mu_0}{4\pi} \frac{2 N i A}{x^3}
$$

where $A = \pi r^2$ is the area of each turn of the coil. Notice that at large distances, the field falls off as $\frac{1}{x^3}$, just like an electric or magnetic dipole.

### Near-Centre Limit ($x \ll r$)

When the point is very close to the centre ($x \ll r$), $B_{\text{axis}}$ is slightly smaller than $B_{\text{centre}}$. Rewriting the axial field using the binomial theorem and neglecting higher powers of $\frac{x^2}{r^2}$:

$$
B_{\text{axis}} = B_{\text{centre}} \left(1 + \frac{x^2}{r^2}\right)^{-3/2} \approx B_{\text{centre}} \left(1 - \frac{3x^2}{2r^2}\right)
$$

---

## The $B$-$x$ Variation Curve and Points of Inflection

Plotting $B_{\text{axis}}$ against axial position $x$ reveals a smooth, bell-shaped symmetric curve:

- $B$ varies **non-linearly** with $x$.
- $B$ is **maximum** at $x = 0$ (since $x^2$ is minimum at $0$), where $B = B_0 = \frac{\mu_0 N i}{2r}$.
- $B \to 0$ asymptotically as $x \to \pm \infty$.

### Points of Inflection ($A$ and $A'$)

Between the central peak and the outer tails, the curve changes from concave-down to concave-up. The two points where this curvature change happens are called **points of inflection** ($A$ and $A'$), also known as points of zero curvature:

1. At these points, $\frac{d^2 B}{dx^2} = 0$, which means the slope $\frac{dB}{dx}$ is locally constant and $B$ varies **linearly** with $x$ in a tiny region around them.
2. They are located at $x = \pm \frac{r}{2}$ from the centre of the coil.
3. The separation between the two points of inflection $A$ and $A'$ is equal to the radius $r$ of the coil.
4. At $x = \pm \frac{r}{2}$, the magnetic field is $B = \frac{4\mu_0 N i}{5\sqrt{5}\,r}$.

---

## Helmholtz Coils and the Helmholtz Galvanometer

### What Are Helmholtz Coils?

**Helmholtz coils** are a direct application of the points of inflection of a circular coil. The setup consists of **two identical coaxial circular coils** of the same radius $R$ (and same number of turns $N$), placed such that the **distance between their centres is equal to their radius $R$**, and carrying **equal currents $i$ in the same direction**.

![Magnetic field lines of a Helmholtz coil pair showing parallel, uniform field lines in the central region between the two coaxial coils.](assets/helmholtz-coil-field-lines.webp)
*Figure: Magnetic field lines of a Helmholtz coil pair: two identical coaxial coils separated by their radius R produce a nearly uniform field in the central region.*

If the current directions are opposite, the arrangement is **not** a Helmholtz coil arrangement.

### Why the Field Between Them Is Uniform

Place the first coil at $x = -\frac{R}{2}$ and the second coil at $x = +\frac{R}{2}$, so their axial midpoint $O$ is at $x = 0$. Notice what happens at $O$:

![Plot of the axial magnetic field of each individual coil and their flat, uniform resultant sum in a Helmholtz coil arrangement.](assets/helmholtz-coil-axial-plot.webp)
*Figure: Superposition of the axial magnetic fields of the two coils in a Helmholtz arrangement, producing a flat, uniform resultant field around the midpoint.*

- For the first coil, $O$ is at distance $+\frac{R}{2}$ its point of inflection, where its field decreases linearly with $x$.
- For the second coil, $O$ is at distance $-\frac{R}{2}$ its point of inflection, where its field increases linearly with $x$ at the exact same rate.

When you add the two fields together, the linear decrease from one coil cancels the linear increase from the other! As a result, the resultant magnetic field curve flattens out around the midpoint $O$, producing a **uniform magnetic field of short range** between the coils.

The resultant $B$-$x$ graph for Helmholtz coils has **three points of inflection** ($A, A', A''$): one at the midpoint $O$ ($A''$) and two on the outer flanks ($A'$ and $A$).

### Magnetic Field at the Axial Midpoint $O$

At the midpoint $O$ (distance $x = \frac{R}{2}$ from each coil), each coil contributes $B_1 = \frac{4\mu_0 N i}{5\sqrt{5}\,R}$. Because both currents flow in the same direction, their fields add:

$$
B = 2 \left(\frac{4\mu_0 N i}{5\sqrt{5}\,R}\right) = \frac{8\mu_0 N i}{5\sqrt{5}\,R} \approx 0.716\,\frac{\mu_0 N i}{R} = 1.432\,B_c
$$

where $B_c = \frac{\mu_0 N i}{2R}$ is the magnetic field at the centre of a single coil.

### Helmholtz Galvanometer

A measuring instrument whose working principle is based on this arrangement using the uniform magnetic field produced between Helmholtz coils is called a **Helmholtz galvanometer**.

---

## Choosing the Right Formula (Decision Flow)

```mermaid
flowchart TD
    A["Current-carrying circular wire"] --> B{"Single coil or two coaxial coils?"}
    B -- "Single coil / arc" --> C{"Where is point P?"}
    C -- "At the centre" --> D["Use B = mu0 * N * I / (2R)<br/>with N = l / (2*pi*R) or theta / (2*pi)"]
    C -- "On the axis at x" --> E{"Is x extreme?"}
    E -- "General x" --> F["Use B = mu0 * N * I * R^2 / (2*(R^2+x^2)^(3/2))"]
    E -- "x >> r" --> G["Far-field: B = (mu0/4*pi) * (2*N*i*A / x^3)"]
    E -- "x << r" --> H["Near-centre: B = B_c * (1 - 3*x^2 / (2*r^2))"]
    B -- "Two coaxial coils, sep = R,<br/>same current direction" --> I["Helmholtz Coils:<br/>Midpoint B = 8*mu0*N*i / (5*sqrt(5)*R) = 1.432 * B_c"]
```

---

## Worked Examples

### Example 1: Magnetic Field at the Centre of a Circular Arc
A wire carries a steady current $I = 4\text{ A}$ and is bent into a circular arc of radius $r = 10\text{ cm}$ subtending an angle of $120^\circ$ at its centre $O$. When viewed along the axis, the current flows clockwise. Find the magnitude and direction of the magnetic field at $O$. (Take $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$.)

**Idea / Strategy:** Convert the central angle to radians (or find the fractional number of turns $N = \theta / 2\pi$), apply $B_{\text{arc}} = \frac{\mu_0}{4\pi}\frac{\theta I}{r}$, and use the face-view rule for direction.

**Step 1: Convert given quantities to SI units and radians.**
Radius: $r = 10\text{ cm} = 0.10\text{ m}$.
Angle: $\theta = 120^\circ = \frac{2\pi}{3}\text{ rad}$ (which corresponds to $N = \frac{1}{3}$ turn).

**Step 2: Calculate the magnitude of $B$.**

$$
B = \frac{\mu_0}{4\pi} \frac{\theta I}{r} = \left(10^{-7}\text{ T}\cdot\text{m/A}\right) \times \frac{\frac{2\pi}{3} \times 4\text{ A}}{0.10\text{ m}}
$$

$$
B = \frac{8\pi}{3} \times 10^{-6}\text{ T} \approx 8.38 \times 10^{-6}\text{ T}
$$

**Step 3: Determine the direction.**
Looking into the arc along its axis, the current is **clockwise**. By the face-view rule, the magnetic field at $O$ points **away from the viewer** (into the page, $\otimes$).

---

### Example 2: Finding the Axial Distance Using the Field Ratio
A circular coil of radius $r = 6\text{ cm}$ carries a current $i$. At what distance $x$ from the centre along its axis is the magnetic field equal to $\frac{1}{8}$ of its value at the centre?

**Idea / Strategy:** Use the inverse formula $x = \pm r\sqrt{n^{2/3} - 1}$ derived from $\frac{B_c}{B_a} = \left(1 + \frac{x^2}{r^2}\right)^{3/2}$.

**Step 1: Identify $n$ from the given ratio.**
We are given $B_a = \frac{B_c}{8}$, so $n = 8$.

**Step 2: Apply the inverse formula.**

$$
x = \pm r\sqrt{n^{2/3} - 1} = \pm (6\text{ cm})\sqrt{8^{2/3} - 1}
$$

**Step 3: Simplify the exponent.**
Since $8^{1/3} = 2$, we have $8^{2/3} = 2^2 = 4$. Therefore:

$$
x = \pm 6\sqrt{4 - 1} = \pm 6\sqrt{3}\text{ cm} \approx \pm 10.39\text{ cm}
$$

---

### Example 3: Near-Centre Fractional Drop in Magnetic Field
Find the approximate percentage decrease in the magnetic field as you move from the centre of a circular coil of radius $r = 20\text{ cm}$ to an axial point at $x = 2\text{ cm}$.

**Idea / Strategy:** Since $x = 2\text{ cm} \ll r = 20\text{ cm}$, use the near-centre binomial approximation $B_{\text{axis}} \approx B_{\text{centre}}\left(1 - \frac{3x^2}{2r^2}\right)$.

**Step 1: Check the small-distance condition.**
Here $\frac{x}{r} = \frac{2}{20} = 0.1$, so $\frac{x^2}{r^2} = 0.01 \ll 1$, making the binomial approximation valid.

**Step 2: Compute the fractional decrease.**

$$
\frac{B_{\text{centre}} - B_{\text{axis}}}{B_{\text{centre}}} \approx \frac{3x^2}{2r^2} = \frac{3}{2}(0.1)^2 = \frac{3}{2}(0.01) = 0.015
$$

**Step 3: Convert to percentage.**
The magnetic field decreases by approximately $0.015 \times 100\% = 1.5\%$.

---

### Example 4: Comparing a Single Coil and a Helmholtz Coil Pair
A single circular coil of radius $R = 10\text{ cm}$ and $N = 50$ turns carries a current $i = 2\text{ A}$, producing a field $B_c$ at its centre. A second identical coil is placed coaxially at a distance of $10\text{ cm}$ from the first, carrying $2\text{ A}$ in the same direction to form a Helmholtz pair. Find the magnetic field at the axial midpoint $O$ of the Helmholtz coils. (Take $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$.)

**Idea / Strategy:** First verify the Helmholtz condition (same radius $R$, separation $R$, same current direction), then compute $B_c$ and use $B = 1.432\,B_c$ (or $\frac{8\mu_0 N i}{5\sqrt{5}\,R}$).

**Step 1: Calculate $B_c$ for a single coil.**

$$
B_c = \frac{\mu_0 N i}{2R} = \frac{(4\pi \times 10^{-7}) \times 50 \times 2}{2 \times 0.10} = 2\pi \times 10^{-4}\text{ T} \approx 6.28 \times 10^{-4}\text{ T}
$$

**Step 2: Calculate the Helmholtz midpoint field.**

$$
B = \frac{8\mu_0 N i}{5\sqrt{5}\,R} = 1.432\,B_c \approx 1.432 \times (6.28 \times 10^{-4}\text{ T}) \approx 9.00 \times 10^{-4}\text{ T}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Field at centre of circular loop | $B = \frac{\mu_0 N I}{2R}$ | $N = \frac{\ell}{2\pi R}$ (integer or fraction), $R$ in $\text{m}$, $I$ in $\text{A}$, $B$ in $\text{T}$ |
| Field at centre of circular arc | $B_{\text{arc}} = \frac{\mu_0}{4\pi}\frac{\theta i}{r} = \frac{B_0}{2\pi}\theta$ | $\theta$ in radians; $B_0 = \frac{\mu_0 i}{2r}$ |
| Semi-circular / Quarter-circle loop | $B_{\text{semi}} = \frac{\mu_0 I}{4R}$, $B_{\text{quarter}} = \frac{\mu_0 I}{8R}$ | Special cases with $N = \frac{1}{2}$ and $N = \frac{1}{4}$ |
| Field on axis of circular loop | $B = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$ | $x$ = axial distance from centre ($\text{m}$), $N$ = integer turns |
| Ratio of centre to axial field | $\frac{B_{\text{centre}}}{B_{\text{axis}}} = \left(1 + \frac{x^2}{r^2}\right)^{3/2}$ | Dimensionless ratio; $r$ = coil radius |
| Axial distance for $B_a = B_c / n$ | $x = \pm r\sqrt{n^{2/3} - 1}$ | Inverse formula (and $x = \pm r\sqrt{n^{1/3} - 1}$ for $B_a = B_c/\sqrt{n}$) |
| Far-field limit ($x \gg r$) | $B_{\text{axis}} = \frac{\mu_0}{4\pi}\frac{2 N i A}{x^3}$ | $A = \pi r^2$ = area of each turn ($\text{m}^2$) |
| Near-centre limit ($x \ll r$) | $B_{\text{axis}} = B_{\text{centre}}\left(1 - \frac{3x^2}{2r^2}\right)$ | Valid when $x \ll r$ |
| Field at point of inflection ($x = \pm r/2$) | $B = \frac{4\mu_0 N i}{5\sqrt{5}\,r}$ | $\frac{d^2 B}{dx^2} = 0$ at $x = \pm \frac{r}{2}$ |
| Helmholtz coils midpoint field | $B = \frac{8\mu_0 N i}{5\sqrt{5}\,R} = 0.716\frac{\mu_0 N i}{R} = 1.432 B_c$ | Two coaxial coils of radius $R$, separation $R$, same current direction |

---

## Common Mistakes and JEE Traps

1. **Using degrees instead of radians in the arc formula:**
   - **Wrong:** Substituting $\theta = 60$ into $B_{\text{arc}} = \frac{\mu_0}{4\pi}\frac{\theta i}{r}$.
   - **Right:** Always convert $\theta$ to radians ($\theta = \frac{\pi}{3}$ for $60^\circ$) or use $N = \frac{\theta^\circ}{360^\circ} = \frac{1}{6}$ in $B = \frac{\mu_0 N I}{2R}$.

2. **Confusing the face-view direction rule (dot vs cross):**
   - **Wrong:** Assuming clockwise current produces a field towards the viewer.
   - **Right:** **Anticlockwise** current gives a **dot** ($\odot$, towards the viewer), while **clockwise** current gives a **cross** ($\otimes$, away from the viewer).

3. **Applying the near-centre formula when $x$ is comparable to $r$:**
   - **Wrong:** Using $B_{\text{axis}} = B_c\left(1 - \frac{3x^2}{2r^2}\right)$ at $x = r$ (which gives a negative value $-\frac{1}{2}B_c$).
   - **Right:** The binomial approximation holds **only** when $x \ll r$; for general $x$ (such as $x = r$ or $x = r/2$), always use the exact formula $B = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$.

4. **Calling opposite-current coaxial coils "Helmholtz coils":**
   - **Wrong:** Applying $B = 1.432 B_c$ at the midpoint when the two coils carry currents in opposite directions.
   - **Right:** In Helmholtz coils, the current direction **must be the same** in both coils (otherwise the fields at the midpoint $O$ cancel to zero instead of adding uniformly).

---

## Quick Check (Try It Yourself)

**Question 1:** A wire of length $\ell$ is bent into a circular arc of radius $R$. What is the magnetic field at the centre of the arc in terms of $\mu_0$, $I$, $\ell$, and $R$?

<details>
<summary>Show Answer & Explanation</summary>

The number of turns is $N = \frac{\ell}{2\pi R}$. Substituting into $B = \frac{\mu_0 N I}{2R}$:

$$B = \frac{\mu_0 I}{2R} \left(\frac{\ell}{2\pi R}\right) = \frac{\mu_0 I \ell}{4\pi R^2}$$

</details>

**Question 2:** At what distance $x$ along the axis of a circular coil of radius $r$ does the magnetic field drop to $\frac{1}{\sqrt{8}}$ of its value at the centre?

<details>
<summary>Show Answer & Explanation</summary>

Here $B_a = \frac{B_c}{\sqrt{8}}$, so $n = 8$. Using $x = \pm r\sqrt{n^{1/3} - 1}$:

$$x = \pm r\sqrt{8^{1/3} - 1} = \pm r\sqrt{2 - 1} = \pm r$$

</details>

**Question 3:** In a Helmholtz coil setup of radius $R$, how many points of inflection does the resultant axial $B$-$x$ curve have, and where is the field most uniform?

<details>
<summary>Show Answer & Explanation</summary>

The resultant $B$-$x$ curve has **three** points of inflection ($A$, $A'$, and $A''$), and the field is most uniform in the short-range region around the **axial midpoint $O$** ($A''$) halfway between the two coils.

</details>

