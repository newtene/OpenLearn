# Bar Magnets, Pole Strength, and Magnetic Dipole Moment

## Introduction

Long before electric circuits and electromagnets were understood, sailors and explorers relied on a simple physical property of certain stones and magnetized iron bars: when suspended freely, they always align themselves in a fixed north–south direction. Even though a bar magnet is electrically neutral and shows no electric interaction, it can strongly attract or repel another magnet. This special property is called **magnetism**, and the force between such bodies is called the **magnetic force**.

You can think of a bar magnet as a directional compass needle scaled up into a rigid rod, or as the magnetic twin of an electric dipole: just as an electric dipole has equal and opposite charges ($+q$ and $-q$) separated by a small distance, a bar magnet has two equal and opposite magnetic poles separated by a fixed length. Unlike electric charges, however, magnetic poles can never be isolated from one another.

**Prerequisites:** Basic familiarity with vectors (magnitude, direction, position vector $\vec{r}$) and the concept of an electric dipole ($+q$ and $-q$) from electrostatics.

---

## Magnetism and Directional Alignment of a Bar Magnet

When a bar magnet is suspended at its middle so that it is free to rotate in a horizontal plane, it always settles into equilibrium along a fixed direction. This observation holds everywhere on Earth and happens because the magnet rotates under the influence of Earth's magnetic field.

![Schematic diagram of Earth's magnetic field lines](assets/earth-magnetic-field.webp)
*Figure: Schematic representation of Earth's magnetic field lines, illustrating why a freely suspended bar magnet aligns along the north-south direction.*

- **North Pole (`N`):** The end of the freely suspended bar magnet that points approximately towards geographical north.
- **South Pole (`S`):** The end of the freely suspended bar magnet that points approximately towards geographical south.

Because all four cardinal directions (North, South, East, and West) lie in the horizontal plane, identifying North and South with a freely suspended magnet immediately determines East and West as well even when celestial cues such as the rising and setting of the Sun are unavailable. Navigators on ships and aeroplanes rely on this property to determine direction anywhere on Earth.

---

## Pole Strength and the Non-Existence of Isolated Poles

### Interaction Between Poles

Every magnet has two poles: a North pole (`N`) and a South pole (`S`). When two magnets are brought near each other:

![Diagram of magnetic forces between the poles of two bar magnets](assets/bar-magnets-pole-forces.webp)
*Figure: Two bar magnets labeled with north (N) and south (S) poles showing the pairwise attractive and repulsive force vectors between their poles.*

- **Like poles repel** each other (`N` repels `N`; `S` repels `S`).
- **Unlike poles attract** each other (`N` attracts `S`).

The forces exerted by the two poles on each other are equal in magnitude and opposite in direction they form a Newton's third-law **action–reaction pair**.

### Why Poles Never Exist Alone

If the `N` and `S` poles of the same magnet attract each other, why do they not collapse together? Their positions are maintained within the rigid body of the magnet, and more fundamentally, **North and South poles always exist together**.

![Diagram showing that cutting a bar magnet produces smaller magnets each with north and south poles](assets/cutting-bar-magnet-poles.webp)
*Figure: Repeatedly cutting a bar magnet in half produces smaller bar magnets, each retaining both a north pole and a south pole.*

If you cut a bar magnet $AB$ (with `N` at $A$ and `S` at $B$) right through its middle $C$, you do **not** obtain an isolated North pole and an isolated South pole. Instead, each cut face immediately becomes a pole of the opposite nature:

- Piece $AC$ has `N` at $A$ and `S` at $C$.
- Piece $CB$ has `N` at $C$ and `S` at $B$.

No matter how many times you divide a magnet, you can never isolate a single magnetic pole (a magnetic monopole).

### Pole Strength ($+m$ and $-m$)

Just as electric charges in electrostatics are represented quantitatively by $+q$ and $-q$, magnetic poles are treated as positive and negative magnetic charges and represented by their **pole strength**:

- **North pole:** Treated as a positive pole with pole strength **$+m$**.
- **South pole:** Treated as a negative pole with pole strength **$-m$**.

Pole strength $m$ is a **scalar quantity** that measures the strength of a pole and therefore the strength of the magnet itself. In SI units, pole strength is measured in $\text{A}\cdot\text{m}$ (with $1\text{ CGS unit of pole strength} = 0.1\text{ A}\cdot\text{m}$).

---

## Magnetic Dipole and Magnetic Dipole Moment

Because a bar magnet always possesses two equal and opposite poles ($+m$ and $-m$) separated by a distance, it behaves as a **magnetic dipole** directly analogous to an electric dipole ($-q$ and $+q$).

### Magnetic Length vs. Geometrical Length

The two poles `N` and `S` of a bar magnet are not situated right at the physical tips of the bar; they lie slightly inside the ends. This creates an important distinction between two lengths:

| Length | Symbol | Definition | Relationship |
| :--- | :---: | :--- | :--- |
| **Geometrical length** | $l_g$ | End-to-end physical length of the bar magnet | Larger than $l_m$ |
| **Magnetic length** | $l_m$ | Distance between the `N` ($+m$) and `S` ($-m$) poles | Slightly less than $l_g$; $\frac{l_m}{l_g} \approx 0.84$ |

For approximate calculations when no distinction is specified, we often take $l_m \approx l_g$, though in precision problems the ratio $\frac{l_m}{l_g} \approx 0.84$ is used.

### Magnetic Dipole Moment ($\vec{M}$)

The **magnetic dipole moment**, denoted by $\vec{M}$, is a **vector quantity** that characterizes the overall magnetic strength and orientation of the dipole.

- **Direction:** From the negative pole ($-m$) to the positive pole ($+m$), that is, from **South (`S`) to North (`N`)** along the axis of the magnet.
- **Magnitude:** Equal to the product of the pole strength $m$ and the magnetic length $l_m$:

$$
M = m \cdot l_m
$$

In vector form, if $\vec{l}_m$ is the displacement vector directed from `S` to `N`, then:

$$
\vec{M} = m\,\vec{l}_m
$$

Its SI unit is $\text{A}\cdot\text{m}^2$ (also expressed as $\text{J/T}$).

---

## Magnetic Field, Magnetic Induction, and Magnetic Flux Density

The physical space around a magnetic pole acquires a special influence due to which another magnetic pole placed in that space experiences a force. This influence is called the **magnetic field**.

![Magnetic flux density field lines inside and outside a bar magnet](assets/bar-magnet-field-lines.webp)
*Figure: Magnetic field lines around and inside a bar magnet, emerging from the north pole and entering the south pole externally to form closed loops.*

Quantitatively, this field is described by the vector $\vec{B}$, which goes by three equivalent names:
- **Strength of magnetic field**
- **Magnetic induction**
- **Magnetic flux density**

### Definition of $\vec{B}$

The strength of the magnetic field $\vec{B}$ at a point due to source poles is defined as the **magnetic force experienced by a North pole of unit pole strength** placed at that point:

$$
\vec{B} = \frac{\vec{F}}{m}
$$

Here, $\vec{F}$ is the magnetic force acting on a test pole of pole strength $m$ (where $m$ can be positive or negative and of any magnitude). Crucially, the field $\vec{B}$ produced by the sources **does not depend on the test pole** (neither on its magnitude nor on its sign).

- **SI Unit of $B$:** **Tesla** ($\text{T}$) or **Weber per square metre** ($\text{Wb/m}^2$).

### Force on a Pole in a Magnetic Field

Rearranging the definition gives the magnetic force on any pole of strength $m$ placed in a field $\vec{B}$:

$$
\vec{F} = m\vec{B}
$$

This equation immediately tells us the direction of the force on each type of pole:

- **On a positive pole (North pole, $+m$):** $\vec{F} = (+m)\vec{B}$, so the force acts **in the direction of $\vec{B}$**.
- **On a negative pole (South pole, $-m$):** $\vec{F} = (-m)\vec{B}$, so the force acts **opposite to the direction of $\vec{B}$**.

---

## Magnetic Field Due to a Single Pole

Although an isolated magnetic pole is never found in nature, treating each pole of a magnet individually is a powerful mathematical tool just like finding the electric field of a point charge in electrostatics.

### Scalar Magnitude

At a distance $r$ from a single pole of pole strength $m$, the magnitude of the magnetic field is:

$$
B = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^2}
$$

where $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T}\cdot\text{m/A}$ is the magnetic constant in vacuum.

- For a **North pole** ($+m$), $\vec{B}$ points **radially outward** (away from the pole).
- For a **South pole** ($-m$), $\vec{B}$ points **radially inward** (towards the pole).

### Vector Form

To capture both magnitude and direction in a single equation, let $\vec{r}$ be the position vector of the test point with respect to the pole (pointing from the pole to the test point), so that $\hat{r} = \frac{\vec{r}}{r}$. Multiplying the magnitude by $\hat{r}$ gives:

$$
\vec{B} = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^2}\hat{r} = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^3}\vec{r}
$$

In this vector form, **$m$ must be substituted with its sign** ($+m$ for a North pole, $-m$ for a South pole):
- If $m > 0$, $\vec{B}$ is parallel to $\vec{r}$ (outward).
- If $m < 0$, $\vec{B}$ is antiparallel to $\vec{r}$ (inward).

---

## Worked Examples

### Example 1: Magnetic Dipole Moment from Geometrical Length (Easy)

A bar magnet has a geometrical length of $10\text{ cm}$ and a pole strength of $50\text{ CGS units}$ (given $1\text{ CGS unit of pole strength} = 0.1\text{ A}\cdot\text{m}$). Find its magnetic dipole moment using the actual magnetic-to-geometrical length ratio $\frac{l_m}{l_g} \approx 0.84$.

**Idea / Strategy:** Convert the pole strength from CGS units to SI units ($\text{A}\cdot\text{m}$), find the magnetic length $l_m$ from $l_g$, and multiply them using $M = m \cdot l_m$.

**Step 1:** Convert pole strength $m$ to SI units:

$$
m = 50 \times 0.1\text{ A}\cdot\text{m} = 5\text{ A}\cdot\text{m}
$$

**Step 2:** Find the magnetic length $l_m$ in metres:

$$
l_g = 10\text{ cm} = 0.10\text{ m}
$$

$$
l_m = 0.84 \times l_g = 0.84 \times 0.10\text{ m} = 0.084\text{ m}
$$

**Step 3:** Calculate the magnetic dipole moment $M$:

$$
M = m \cdot l_m = (5\text{ A}\cdot\text{m})(0.084\text{ m}) = 0.42\text{ A}\cdot\text{m}^2
$$

---

### Example 2: Forces on the Poles of a Magnet in a Uniform Field (Easy)

A bar magnet with pole strength $m = 4\text{ A}\cdot\text{m}$ is placed in a uniform magnetic field $\vec{B} = 0.25\,\hat{i}\text{ T}$. Find the magnetic force on its North pole, the force on its South pole, and the net translational force on the magnet.

**Idea / Strategy:** Apply $\vec{F} = m\vec{B}$ separately to the North pole ($+m$) and the South pole ($-m$), then add the two force vectors.

**Step 1:** Force on the North pole ($+m = +4\text{ A}\cdot\text{m}$):

$$
\vec{F}_N = (+4\text{ A}\cdot\text{m})(0.25\,\hat{i}\text{ T}) = +1.0\,\hat{i}\text{ N}
$$

This force acts along the direction of $\vec{B}$.

**Step 2:** Force on the South pole ($-m = -4\text{ A}\cdot\text{m}$):

$$
\vec{F}_S = (-4\text{ A}\cdot\text{m})(0.25\,\hat{i}\text{ T}) = -1.0\,\hat{i}\text{ N}
$$

This force acts opposite to the direction of $\vec{B}$.

**Step 3:** Net translational force on the magnet:

$$
\vec{F}_{\text{net}} = \vec{F}_N + \vec{F}_S = 1.0\,\hat{i} + (-1.0\,\hat{i}) = \vec{0}
$$

---

### Example 3: Cutting a Bar Magnet Perpendicular to Its Axis (Medium)

A bar magnet of magnetic dipole moment $M = 1.2\text{ A}\cdot\text{m}^2$ and magnetic length $l_m$ is cut into two equal halves by a plane perpendicular to its length. What are the pole strength and magnetic dipole moment of each half?

**Idea / Strategy:** Cutting a magnet perpendicular to its length creates new opposite poles at the cut ends without changing the pole strength $m$, while the magnetic length of each piece is halved.

**Step 1:** Identify the pole strength of each half. Because the cut is perpendicular to the axis, each half retains the full cross-section and therefore the same pole strength $m$ at its ends (with a new `S` pole appearing on one cut face and a new `N` pole on the other).

**Step 2:** Find the new magnetic length $l_m'$ of each half:

$$
l_m' = \frac{l_m}{2}
$$

**Step 3:** Compute the new magnetic dipole moment $M'$:

$$
M' = m \cdot l_m' = m \left(\frac{l_m}{2}\right) = \frac{m \cdot l_m}{2} = \frac{M}{2} = \frac{1.2}{2} = 0.6\text{ A}\cdot\text{m}^2
$$

---

### Example 4: Net Magnetic Field Using the Single-Pole Vector Formula (JEE Level)

A North pole of strength $+m$ is located at $(-a, 0)$ and a South pole of strength $-m$ is located at $(+a, 0)$ in the $xy$-plane. Using the single-pole vector formula $\vec{B} = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^3}\vec{r}$, find the net magnetic field $\vec{B}_{\text{net}}$ at a point $P(0, y)$ on the $y$-axis.

![Geometric diagram of a magnetic dipole for finding axial and equatorial magnetic fields](assets/magnetic-dipole-field-geometry.webp)
*Figure: Geometric setup of a magnetic dipole showing the poles and reference points used to determine the net magnetic field along the axial and equatorial lines.*

**Idea / Strategy:** Write the position vector $\vec{r}$ from each pole to point $P$, substitute $m$ with its sign into the single-pole vector formula, and add the two field vectors.

**Step 1:** Find the position vectors from each pole to $P(0, y)$:

- From the North pole at $(-a, 0)$ to $P(0, y)$:

$$
\vec{r}_1 = (0 - (-a))\,\hat{i} + (y - 0)\,\hat{j} = a\,\hat{i} + y\,\hat{j}
$$

$$
r_1 = \sqrt{a^2 + y^2}
$$

- From the South pole at $(+a, 0)$ to $P(0, y)$:

$$
\vec{r}_2 = (0 - a)\,\hat{i} + (y - 0)\,\hat{j} = -a\,\hat{i} + y\,\hat{j}
$$

$$
r_2 = \sqrt{a^2 + y^2}
$$

**Step 2:** Compute the magnetic field due to each pole using $\vec{B} = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^3}\vec{r}$:

- Due to the North pole ($+m$):

$$
\vec{B}_1 = \frac{\mu_0}{4\pi}\frac{+m}{(a^2 + y^2)^{3/2}}(a\,\hat{i} + y\,\hat{j})
$$

- Due to the South pole ($-m$):

$$
\vec{B}_2 = \frac{\mu_0}{4\pi}\frac{-m}{(a^2 + y^2)^{3/2}}(-a\,\hat{i} + y\,\hat{j}) = \frac{\mu_0}{4\pi}\frac{m}{(a^2 + y^2)^{3/2}}(a\,\hat{i} - y\,\hat{j})
$$

**Step 3:** Add $\vec{B}_1$ and $\vec{B}_2$ to get the resultant field:

$$
\vec{B}_{\text{net}} = \vec{B}_1 + \vec{B}_2 = \frac{\mu_0}{4\pi}\frac{m}{(a^2 + y^2)^{3/2}}\left[(a + a)\,\hat{i} + (y - y)\,\hat{j}\right]
$$

$$
\vec{B}_{\text{net}} = \frac{\mu_0}{4\pi}\frac{2ma}{(a^2 + y^2)^{3/2}}\,\hat{i}
$$

Notice that the $\hat{j}$ components cancel by symmetry, and $\vec{B}_{\text{net}}$ points along $+\hat{i}$ (from `N` towards `S`), which is opposite to the dipole moment vector $\vec{M}$ (which points from `S` at $+a$ to `N` at $-a$, along $-\hat{i}$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Magnetic dipole moment (magnitude)** | $M = m \cdot l_m$ | $m$: pole strength ($\text{A}\cdot\text{m}$); $l_m$: magnetic length ($\text{m}$); unit: $\text{A}\cdot\text{m}^2$ or $\text{J/T}$ |
| **Magnetic vs. geometrical length** | $\frac{l_m}{l_g} \approx 0.84$ | Poles lie slightly inside the ends; often approximated as $l_m \approx l_g$ |
| **Magnetic field (definition)** | $\vec{B} = \frac{\vec{F}}{m}$ | Force per unit North pole strength; SI unit: $\text{Tesla}$ ($\text{T}$) or $\text{Wb/m}^2$ |
| **Force on a magnetic pole** | $\vec{F} = m\vec{B}$ | Along $\vec{B}$ for North ($+m$); opposite to $\vec{B}$ for South ($-m$) |
| **Field of a single pole (scalar)** | $B = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^2}$ | Magnitude at distance $r$ from pole of strength $m$ |
| **Field of a single pole (vector)** | $\vec{B} = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^3}\vec{r}$ | Substitute $m$ with sign ($+m$ or $-m$); $\vec{r}$ points from pole to test point |

---

## Common Mistakes and JEE Traps

1. **Direction of $\vec{M}$:**
   - **Wrong:** Assuming $\vec{M}$ points from North (`N`) to South (`S`) because magnetic field lines outside a magnet go from `N` to `S`.
   - **Right:** $\vec{M}$ always points from **South (`S`, $-m$) to North (`N`, $+m$)**, just as an electric dipole moment $\vec{p}$ points from $-q$ to $+q$.

2. **Confusing Pole Strength with a Vector:**
   - **Wrong:** Treating pole strength $m$ as a vector quantity because it has a $+$ or $-$ sign.
   - **Right:** Pole strength $m$ is a **scalar** quantity; the $+$ and $-$ signs only indicate the nature of the pole (North vs. South). Magnetic dipole moment $\vec{M}$ and magnetic field $\vec{B}$ are vectors.

3. **Assuming Poles Sit at the Physical Ends:**
   - **Wrong:** Always using $l_m = l_g$ when a problem explicitly asks for the exact magnetic length or gives the $0.84$ factor.
   - **Right:** The poles lie slightly inside the magnet, so $l_m < l_g$ with $\frac{l_m}{l_g} \approx 0.84$. Only set $l_m = l_g$ when the problem treats them as approximately equal.

4. **Sign Error in the Single-Pole Vector Formula:**
   - **Wrong:** Dropping the negative sign of a South pole ($-m$) in $\vec{B} = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^3}\vec{r}$, which reverses the field direction.
   - **Right:** Always substitute $m$ **with its sign** in the vector form so that a South pole's field points towards the pole ($-\hat{r}$).

---

## Quick Check (Try It Yourself)

1. **Cutting a Bar Magnet:** A bar magnet of magnetic dipole moment $M$ is cut into $4$ equal parts by planes perpendicular to its length. What is the magnetic dipole moment of each piece, and can any piece have only a North pole?

<details>
<summary>Show Answer & Explanation</summary>

Each piece has magnetic dipole moment $\frac{M}{4}$, and **no** piece can have only a North pole.

Cutting perpendicular to the length leaves the pole strength $m$ unchanged while reducing the magnetic length of each piece to $\frac{l_m}{4}$. Therefore:

$$M' = m \left(\frac{l_m}{4}\right) = \frac{M}{4}$$

New opposite poles appear at every cut face, so `N` and `S` always exist together.

</details>

2. **Force Direction on a South Pole:** A uniform magnetic field $\vec{B}$ points vertically upward. What is the direction of the magnetic force acting on a South pole of strength $-m$ placed in this field?

<details>
<summary>Show Answer & Explanation</summary>

The force acts **vertically downward** (opposite to $\vec{B}$).

From $\vec{F} = m\vec{B}$, substituting $-m$ for a South pole gives:

$$\vec{F} = (-m)\vec{B}$$

The negative sign reverses the direction relative to $\vec{B}$.

</details>

3. **Vector Field of a Single South Pole:** A single South pole of strength $-m$ is placed at the origin. Using $\vec{B} = \left(\frac{\mu_0}{4\pi}\right)\frac{m}{r^3}\vec{r}$, write the magnetic field vector at the point $(0, d, 0)$.

<details>
<summary>Show Answer & Explanation</summary>

Here, the position vector from the origin to $(0, d, 0)$ is $\vec{r} = d\,\hat{j}$, and $r = d$. Substituting $-m$ for the South pole:

$$\vec{B} = \left(\frac{\mu_0}{4\pi}\right)\frac{-m}{d^3}(d\,\hat{j}) = -\left(\frac{\mu_0}{4\pi}\right)\frac{m}{d^2}\,\hat{j}$$

The field points in the $-\hat{j}$ direction (towards the South pole at the origin).

</details>

