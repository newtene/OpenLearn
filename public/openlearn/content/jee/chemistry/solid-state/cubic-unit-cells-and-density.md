# Cubic Unit Cells Packing and Crystal Density

## Introduction

Imagine stacking identical oranges in a crate at a grocery store. You could line them up in neat rows and columns like a grid, or you could nestle each layer into the dips of the layer below it to squeeze more oranges into the same box. Atoms, ions, and molecules in a crystalline solid face the exact same geometric puzzle: how to arrange themselves in three-dimensional space.

**Why this matters:** The way particles pack inside a crystal determines almost everything about a material's macroscopic properties how dense it is, how hard it is, and even how much empty space (voids) is left inside for other atoms to slip into. By studying just one tiny repeating building block the **unit cell** we can predict the density of an entire crystal block using nothing more than geometry and atomic mass.

**Prerequisites:** You only need basic 3D geometry (the volume of a cube $V = a^3$, the volume of a sphere $V = \frac{4}{3}\pi r^3$, and the Pythagorean theorem) and the mole concept ($N_A \approx 6.023 \times 10^{23}\text{ mol}^{-1}$).

---

## Core Building Blocks: Unit Cells, Coordination Number, and Packing Fraction

Before diving into the three cubic arrangements, let us define the three quantities we will calculate for every crystal:

1. **Unit Cell and Effective Number of Particles ($Z$):** A unit cell is the smallest repeating portion of a crystal lattice that generates the entire crystal when repeated in all directions. In a cubic unit cell, all three edge lengths are equal ($a = b = c$) and all three axial angles are $90^\circ$ ($\alpha = \beta = \gamma = 90^\circ$). Because particles sitting on corners, edges, or faces are shared with neighbouring unit cells, we count only the fraction of each particle that lies *inside* one unit cell:
   - **Corner particle:** shared among 8 unit cells $\rightarrow$ contributes $\frac{1}{8}$.
   - **Face-centre particle:** shared between 2 unit cells $\rightarrow$ contributes $\frac{1}{2}$.
   - **Body-centre particle:** lies completely inside 1 unit cell $\rightarrow$ contributes $1$.
2. **Coordination Number ($\text{CN}$):** The number of nearest-neighbour particles directly touching (or equidistantly closest to) a given particle in the crystal.
3. **Packing Fraction ($\text{P.F.}$) and Packing Efficiency:** Treating atoms as hard spheres, the packing fraction is the ratio of the volume actually occupied by the particles inside a unit cell to the total volume of the unit cell:
   
$$
\text{P.F.} = \frac{\text{Volume occupied by particles in unit cell}}{\text{Volume of unit cell}} = \frac{Z \times \frac{4}{3}\pi r^3}{a^3}
$$

   Multiplying $\text{P.F.}$ by $100\%$ gives the **packing efficiency**, and $(100\% - \text{packing efficiency})$ gives the **void space**.

### Essential Cube Geometry

To connect the atomic radius $r$ to the cube edge length $a$, we need the lengths of two diagonals inside a cube of side $a$:
- **Face diagonal:** On any square face of side $a$, the Pythagorean theorem gives:
  
$$
\text{Face diagonal} = \sqrt{a^2 + a^2} = \sqrt{2}a
$$

- **Cube (body) diagonal:** Connecting opposite corners through the centre of the cube uses a right triangle whose legs are one edge ($a$) and one face diagonal ($\sqrt{2}a$):
  
$$
\text{Cube diagonal} = \sqrt{a^2 + (\sqrt{2}a)^2} = \sqrt{3a^2} = \sqrt{3}a
$$

---

## 1. Simple Cubic (SC) Unit Cell

### Intuition and Structure

A **simple cubic (SC)** (also called **primitive**) unit cell is the simplest possible 3D grid like stacking cubes directly on top of one another in an $\text{AAA}\dots$ arrangement. Lattice points sit **only at the 8 corners** of the cube, with no particles at the faces or the body centre. (Among metals, manganese is a classic example that crystallises in an SC lattice.)

- **Effective number of particles ($Z$):**
  
$$
Z = 8 \times \frac{1}{8} = 1\text{ particle per unit cell}
$$

- **Edge length ($a$) and radius ($r$):** Adjacent corner spheres touch each other directly along the cube edge, so:
  
$$
a = 2r \implies r = \frac{a}{2}
$$

- **Nearest-neighbour distance and Coordination Number ($\text{CN}$):** Taking any corner sphere as our reference, it touches 4 neighbours in its own horizontal plane (left, right, front, back) plus 1 directly above and 1 directly below all at distance $a$. Thus:
  
$$
\text{Nearest-neighbour distance} = a, \qquad \text{CN} = 6
$$

### Step-by-Step Derivation of Packing Efficiency (SC)

Substitute $Z = 1$ and $r = \frac{a}{2}$ into the packing fraction formula:

$$
\text{P.F.} = \frac{Z \times \frac{4}{3}\pi r^3}{a^3} = \frac{1 \times \frac{4}{3}\pi \left(\frac{a}{2}\right)^3}{a^3} = \frac{\frac{4}{3}\pi \cdot \frac{a^3}{8}}{a^3} = \frac{\pi}{6} \approx 0.52
$$

- **Occupied space:** $52\%$
- **Void space:** $100\% - 52\% = 48\%$

Because almost half of the cube is empty space (forming a large **cubic void** at the centre), simple cubic packing is the least space-efficient of the three cubic lattices.

### Nearest-Neighbour Shells in Simple Cubic

| Nearest-Neighbour Shell | Distance | Number of Neighbours |
| :--- | :--- | :--- |
| 1st (Nearest) | $a$ | $6$ |
| 2nd (Next-nearest) | $\sqrt{2}a$ | $12$ |
| 3rd | $\sqrt{3}a$ | $8$ |

---

## 2. Body-Centred Cubic (BCC) Unit Cell

### Intuition and Structure

Imagine taking a simple cubic cell, pulling the corner spheres slightly apart so they no longer touch along the edges, and dropping one extra sphere right into the **body centre** of the cube. Now, the central sphere pushes against all 8 corner spheres, so the spheres touch along the **body (cube) diagonal** instead of along the edge.

![Body-centred cubic (BCC) unit cell](assets/bcc-unit-cell.webp)

- **Effective number of particles ($Z$):**
  
$$
Z = \left(8 \times \frac{1}{8}\right) + (1 \times 1) = 1 + 1 = 2\text{ particles per unit cell}
$$

- **Edge length ($a$) and radius ($r$):** Along the cube diagonal of length $\sqrt{3}a$, we traverse one corner radius ($r$), the full diameter of the central sphere ($2r$), and the opposite corner radius ($r$):
  
$$
4r = \sqrt{3}a \implies r = \frac{\sqrt{3}a}{4}
$$

- **Nearest-neighbour distance and Coordination Number ($\text{CN}$):** The body-centre atom is surrounded by 8 equidistant corner atoms, each at a distance of half the body diagonal ($2r$):
  
$$
\text{Nearest-neighbour distance} = \frac{\sqrt{3}a}{2}, \qquad \text{CN} = 8
$$

### Step-by-Step Derivation of Packing Efficiency (BCC)

Substitute $Z = 2$ and $r = \frac{\sqrt{3}a}{4}$ into the packing fraction formula:

$$
\text{P.F.} = \frac{Z \times \frac{4}{3}\pi r^3}{a^3} = \frac{2 \times \frac{4}{3}\pi \left(\frac{\sqrt{3}a}{4}\right)^3}{a^3}
$$

Expanding the cubed term $\left(\frac{\sqrt{3}a}{4}\right)^3 = \frac{3\sqrt{3}a^3}{64}$:

$$
\text{P.F.} = \frac{\frac{8}{3}\pi \cdot \frac{3\sqrt{3}a^3}{64}}{a^3} = \frac{8 \times 3\sqrt{3}\pi}{3 \times 64} = \frac{\sqrt{3}\pi}{8} \approx 0.68
$$

- **Occupied space:** $68\%$
- **Void space:** $100\% - 68\% = 32\%$

### Nearest-Neighbour Shells in Body-Centred Cubic

Notice how the 1st shell is closer than $a$ ($\frac{\sqrt{3}}{2}a \approx 0.866a$), while the 6 adjacent corners along the cube edges become the **2nd nearest neighbours** at distance $a$:

| Nearest-Neighbour Shell | Distance | Number of Neighbours |
| :--- | :--- | :--- |
| 1st (Nearest) | $\frac{\sqrt{3}a}{2}$ | $8$ |
| 2nd (Next-nearest) | $a$ | $6$ |
| 3rd | $\sqrt{2}a$ | $12$ |

---

## 3. Face-Centred Cubic (FCC) / Cubic Close Packing (CCP)

### Intuition and Structure

To pack spheres as tightly as possible in 3D, we start with a flat hexagonal close-packed layer ($A$), place a second layer ($B$) into half of its triangular dips, and place a third layer ($C$) over the remaining uncovered dips of layer $A$. Repeating this $\text{ABCABC}\dots$ sequence creates **cubic close packing (CCP)**, whose repeating cubic unit cell is the **face-centred cubic (FCC)** unit cell.

In an FCC unit cell, lattice points sit at all **8 corners** plus the **centres of all 6 faces**. Here, the spheres touch each other along the **face diagonal** (neither along the edge nor along the body diagonal).

![Face-centred cubic (FCC) unit cell](assets/fcc-unit-cell.webp)

- **Effective number of particles ($Z$):**
  
$$
Z = \left(8 \times \frac{1}{8}\right) + \left(6 \times \frac{1}{2}\right) = 1 + 3 = 4\text{ atoms per unit cell}
$$

- **Edge length ($a$) and radius ($r$):** Across a face diagonal of length $\sqrt{2}a$, we pass through one corner radius ($r$), the diameter of the face-centre sphere ($2r$), and the opposite corner radius ($r$):
  
$$
4r = \sqrt{2}a \implies r = \frac{\sqrt{2}a}{4} = \frac{a}{2\sqrt{2}}
$$

- **Nearest-neighbour distance and Coordination Number ($\text{CN}$):** The closest atoms are a corner atom and its adjacent face-centre atom, separated by half a face diagonal ($2r$). Each sphere touches 12 other spheres (6 in its own layer, 3 above, and 3 below):
  
$$
\text{Nearest-neighbour distance} = \frac{a}{\sqrt{2}} = \frac{a\sqrt{2}}{2}, \qquad \text{CN} = 12
$$

  *(By contrast, adjacent corners along a cube edge are at distance $a$, making them the next-nearest neighbours in FCC.)*

### Step-by-Step Derivation of Packing Efficiency (FCC)

Substitute $Z = 4$ and $a = 2\sqrt{2}r$ (from $4r = \sqrt{2}a$) into the packing fraction formula:

$$
\text{P.F.} = \frac{Z \times \frac{4}{3}\pi r^3}{a^3} = \frac{4 \times \frac{4}{3}\pi r^3}{(2\sqrt{2}r)^3}
$$

Since $(2\sqrt{2}r)^3 = 8 \times 2\sqrt{2}\,r^3 = 16\sqrt{2}\,r^3$:

$$
\text{P.F.} = \frac{\frac{16}{3}\pi r^3}{16\sqrt{2}\,r^3} = \frac{\pi}{3\sqrt{2}} \approx 0.74
$$

- **Occupied space:** $74\%$
- **Void space:** $100\% - 74\% = 26\%$

This $74\%$ packing efficiency is the maximum possible for identical hard spheres in three dimensions (shared with hexagonal close packing, HCP).

---

## Side-by-Side Comparison of Cubic Unit Cells

| Property | Simple Cubic (SC) | Body-Centred Cubic (BCC) | Face-Centred Cubic (FCC / CCP) |
| :--- | :--- | :--- | :--- |
| **Particle positions** | Corners only | Corners + body centre | Corners + all 6 face centres |
| **Where spheres touch** | Along cube edge | Along body diagonal | Along face diagonal |
| **Relation between $r$ and $a$** | $r = \frac{a}{2}$ | $r = \frac{\sqrt{3}a}{4}$ | $r = \frac{a}{2\sqrt{2}}$ |
| **Effective atoms ($Z$)** | $1$ | $2$ | $4$ |
| **Coordination number ($\text{CN}$)** | $6$ | $8$ | $12$ |
| **Nearest-neighbour distance** | $a$ | $\frac{\sqrt{3}a}{2}$ | $\frac{a\sqrt{2}}{2}$ |
| **Packing fraction ($\text{P.F.}$)** | $\frac{\pi}{6} \approx 0.52$ ($52\%$) | $\frac{\sqrt{3}\pi}{8} \approx 0.68$ ($68\%$) | $\frac{\pi}{3\sqrt{2}} \approx 0.74$ ($74\%$) |
| **Void space** | $48\%$ | $32\%$ | $26\%$ |

---

## Crystal Density Formula and Unit Conversions

### Intuition and Derivation

Because a crystal is built by repeating the exact same unit cell in every direction, the **density of the macroscopic crystal** equals the **density of a single unit cell**:

$$
d = \frac{\text{Mass of unit cell}}{\text{Volume of unit cell}}
$$

Let us write both the numerator and denominator in measurable quantities:
1. **Mass of the unit cell:** If there are $Z$ particles per unit cell and each particle has mass $m$, then:
   
$$
\text{Mass of unit cell} = Z \times m
$$

   Since $1\text{ mol}$ ($N_A$ particles) has molar mass $M\text{ (in g mol}^{-1}\text{)}$, the mass of one particle is $m = \frac{M}{N_A}$. Thus:
   
$$
\text{Mass of unit cell} = \frac{Z \times M}{N_A}
$$

2. **Volume of the unit cell:** For a cubic unit cell of edge length $a$, $V = a^3$.

Combining these gives the master crystal density formula:

$$
d = \frac{Z \times M}{N_A \times a^3}
$$

### Crucial Unit Conversions ($\text{pm}$, $\text{\AA}$, and $\text{cm}$)

In JEE and textbook problems, density $d$ is almost always expressed in $\text{g cm}^{-3}$ and molar mass $M$ in $\text{g mol}^{-1}$, while edge length $a$ is given in **picometres ($\text{pm}$)** or **angstroms ($\text{\AA}$)**. Always convert $a$ to **centimetres ($\text{cm}$)** *before* cubing:

- $1\text{ pm} = 10^{-12}\text{ m} = 10^{-10}\text{ cm}$
- $1\text{ \AA} = 10^{-10}\text{ m} = 10^{-8}\text{ cm}$
- $1\text{ \AA} = 100\text{ pm}$

A quick mental check: if $a = x \times 10^{-8}\text{ cm}$, then $a^3 = x^3 \times 10^{-24}\text{ cm}^3$. Notice how $10^{-24}$ pairs cleanly with $N_A \approx 6 \times 10^{23}$ to leave a factor of $10^{-1}$!

---

## Worked Examples

### Example 1: Finding Density from Edge Length and Atom Count (Easy)

An element crystallises in a structure having an FCC unit cell of edge length $200\text{ pm}$. Calculate its density if $200\text{ g}$ of this element contains $24 \times 10^{23}$ atoms.

**Idea / Strategy:** We are not given the molar mass $M$ and $N_A$ separately; instead, we are given the total mass of a known number of atoms, which directly gives the mass of one atom $m = \frac{M}{N_A}$. Convert $a$ to $\text{cm}$ and apply $d = \frac{Z \times m}{a^3}$.

1. **Identify the unit cell parameters:**
   - For FCC, $Z = 4$.
   - Edge length $a = 200\text{ pm} = 200 \times 10^{-10}\text{ cm} = 2 \times 10^{-8}\text{ cm}$.
   - Volume of unit cell $V = a^3 = (2 \times 10^{-8}\text{ cm})^3 = 8 \times 10^{-24}\text{ cm}^3$.
2. **Find the mass per atom:**
   
$$
m = \frac{200\text{ g}}{24 \times 10^{23}\text{ atoms}}
$$

3. **Compute the density:**
   
$$
d = \frac{Z \times m}{V} = \frac{4 \times 200\text{ g}}{(8 \times 10^{-24}\text{ cm}^3)(24 \times 10^{23})} = \frac{800}{19.2} \approx 41.7\text{ g cm}^{-3}
$$

---

### Example 2: Identifying the Lattice Type from Density (Medium)

The density of $\text{KBr}$ is $2.75\text{ g cm}^{-3}$, and the edge length of its unit cell is $654\text{ pm}$. Show that $\text{KBr}$ has a face-centred cubic structure. (Atomic masses: $\text{K} = 39$, $\text{Br} = 80$; $N_A = 6.023 \times 10^{23}\text{ mol}^{-1}$.)

**Idea / Strategy:** Rearrange the density formula to solve for $Z$. If $Z \approx 4$, the unit cell must be FCC.

1. **Convert edge length to $\text{cm}$ and find volume:**
   
$$
a = 654\text{ pm} = 6.54 \times 10^{-8}\text{ cm}
$$

   
$$
V = a^3 = (6.54 \times 10^{-8}\text{ cm})^3
$$

2. **Find the molar mass of $\text{KBr}$:**
   
$$
M = 39 + 80 = 119\text{ g mol}^{-1}
$$

3. **Solve for $Z$:**
   
$$
Z = \frac{d \times V \times N_A}{M} = \frac{2.75\text{ g cm}^{-3} \times (6.54 \times 10^{-8}\text{ cm})^3 \times 6.023 \times 10^{23}\text{ mol}^{-1}}{119\text{ g mol}^{-1}}
$$

   
$$
Z = \frac{2.75 \times (6.54)^3 \times 6.023 \times 10^{-1}}{119} = 3.9 \approx 4
$$

4. **Conclusion:** Since the number of formula units per unit cell is $4$, $\text{KBr}$ crystallises in a **face-centred cubic (FCC)** structure.

---

### Example 3: Next-Nearest-Neighbour Distance in a CCP Element (Medium)

An element (molar mass $M = 60\text{ g mol}^{-1}$) crystallises in a CCP lattice. If its density is $6.25\text{ g cm}^{-3}$, find the distance between its **next-nearest neighbours** in $\text{\AA}$. (Take $N_A = 6 \times 10^{23}\text{ mol}^{-1}$.)

**Idea / Strategy:** First use the density formula with $Z = 4$ (since CCP = FCC) to find the edge length $a$. Then identify the next-nearest-neighbour distance in an FCC lattice (which is $a$, *not* $\frac{a}{\sqrt{2}}$).

1. **Set up the density equation:**
   
$$
d = \frac{Z \times M}{N_A \times a^3} \implies 6.25 = \frac{4 \times 60}{6 \times 10^{23} \times a^3}
$$

2. **Solve for $a^3$ and $a$:**
   
$$
a^3 = \frac{240}{6.25 \times 6 \times 10^{23}} = \frac{40}{6.25 \times 10^{23}} = 6.4 \times 10^{-23}\text{ cm}^3 = 64 \times 10^{-24}\text{ cm}^3
$$

   Taking the cube root:
   
$$
a = 4.0 \times 10^{-8}\text{ cm} = 4\text{ \AA}
$$

3. **Find the next-nearest-neighbour distance:**
   In an FCC/CCP lattice, the nearest neighbours are at $\frac{a}{\sqrt{2}}$ (adjacent face centres from a corner), while the **next-nearest neighbours** are the adjacent corners along the cube edge, at distance $a$. Therefore:
   
$$
\text{Next-nearest-neighbour distance} = a = 4\text{ \AA}
$$

---

### Example 4: Simple Cubic Lattice with a Guest Atom in the Cubic Void (JEE Level)

An element $X$ (atomic weight $= 125$) crystallises in a simple cubic structure. If the diameter of the largest atom that can be placed inside the unit cell without disturbing it is $366\text{ pm}$, find the density of pure element $X$ in $\text{g cm}^{-3}$. (Given: $\sqrt{3} = 1.732$, $N_A = 6 \times 10^{23}\text{ mol}^{-1}$.)

**Idea / Strategy:** The largest guest atom fits in the cubic void at the body centre of the SC unit cell. It touches the corner atoms along the **body diagonal** ($\sqrt{3}a$), giving $2r + 2R = \sqrt{3}a$. Combine this with $2r = a$ to find $a$, then compute the density of pure $X$ ($Z = 1$).

1. **Relate the radii along the body diagonal:**
   - For the host SC lattice, $2r = a$.
   - The guest atom has diameter $2R = 366\text{ pm}$.
   - Along the body diagonal:
     
$$
2r + 2R = \sqrt{3}a \implies a + 366 = \sqrt{3}a
$$

2. **Solve for $a$:**
   
$$
366 = a(\sqrt{3} - 1) = a(1.732 - 1) = 0.732a
$$

   
$$
a = \frac{366}{0.732} = 500\text{ pm} = 5 \times 10^{-8}\text{ cm}
$$

3. **Calculate the density of pure element $X$:**
   For SC, $Z = 1$:
   
$$
d = \frac{Z \times M}{a^3 \times N_A} = \frac{1 \times 125}{(5 \times 10^{-8})^3 \times 6 \times 10^{23}} = \frac{125}{125 \times 10^{-24} \times 6 \times 10^{23}} = \frac{10}{6} = \frac{5}{3}\text{ g cm}^{-3} \approx 1.67\text{ g cm}^{-3}
$$

---

## Common Mistakes and JEE Traps

1. **Assuming spheres touch along the cube edge in BCC or FCC**
   - *Wrong:* Using $a = 2r$ for all cubic unit cells.
   - *Right:* Spheres touch along the edge ($a = 2r$) **only** in SC. In BCC they touch along the body diagonal ($4r = \sqrt{3}a$), and in FCC they touch along the face diagonal ($4r = \sqrt{2}a$).
2. **Forgetting to convert $\text{pm}$ or $\text{\AA}$ to $\text{cm}$ before cubing**
   - *Wrong:* Plugging $a = 4\text{ \AA}$ directly into $a^3 = 64$, or using $1\text{ pm} = 10^{-12}\text{ cm}$.
   - *Right:* Always convert to $\text{cm}$ first: $1\text{ pm} = 10^{-10}\text{ cm}$ and $1\text{ \AA} = 10^{-8}\text{ cm}$, so $(4 \times 10^{-8}\text{ cm})^3 = 64 \times 10^{-24}\text{ cm}^3$.
3. **Confusing nearest-neighbour and next-nearest-neighbour distances in FCC and BCC**
   - *Wrong:* Thinking the 1st nearest-neighbour distance in FCC is $a$, or thinking the 1st nearest-neighbour distance in BCC is $a$.
   - *Right:* In **FCC**, 1st nearest neighbours are at $\frac{a}{\sqrt{2}}$ and **next-nearest** neighbours are at $a$. In **BCC**, 1st nearest neighbours are at $\frac{\sqrt{3}a}{2}$ (8 neighbours) and **2nd nearest** neighbours are at $a$ (6 neighbours).
4. **Using the wrong $Z$ for "CCP"**
   - *Wrong:* Treating CCP as a separate lattice with $Z = 6$ (confusing it with HCP).
   - *Right:* CCP has an FCC unit cell, so $Z = 4$ (whereas HCP has $Z = 6$).

---

## Quick Check (Try It Yourself)

1. **Radius in BCC:** A metal crystallises in a BCC lattice with edge length $a = 400\text{ pm}$. What is the atomic radius $r$ of the metal in $\text{pm}$?

<details>
<summary>Show Answer & Explanation</summary>

In a BCC unit cell, atoms touch along the body diagonal: $4r = \sqrt{3}a$.
$$r = \frac{\sqrt{3} \times 400\text{ pm}}{4} = 100\sqrt{3}\text{ pm} \approx 173.2\text{ pm}$$

</details>

2. **Identifying Nearest Neighbours:** In a BCC crystal, how many **second-nearest** neighbours does each atom have, and at what distance are they located?

<details>
<summary>Show Answer & Explanation</summary>

Each atom in a BCC lattice has **$6$ second-nearest neighbours** at a distance equal to the edge length **$a$** (whereas its $8$ first-nearest neighbours are at $\frac{\sqrt{3}a}{2}$).

</details>

3. **Density and Void Space:** If an element ($M = 50\text{ g mol}^{-1}$, $N_A = 6 \times 10^{23}\text{ mol}^{-1}$) crystallises in an FCC lattice with edge length $a = 500\text{ pm}$, what is its density in $\text{g cm}^{-3}$, and what percentage of the unit cell volume is empty space?

<details>
<summary>Show Answer & Explanation</summary>

For FCC, $Z = 4$ and $a = 500\text{ pm} = 5 \times 10^{-8}\text{ cm} \implies a^3 = 125 \times 10^{-24}\text{ cm}^3$.
$$d = \frac{4 \times 50}{6 \times 10^{23} \times 125 \times 10^{-24}} = \frac{200}{75} = \frac{8}{3}\text{ g cm}^{-3} \approx 2.67\text{ g cm}^{-3}$$
Since FCC occupies $74\%$ of the unit cell volume, the empty (void) space is $100\% - 74\% = 26\%$.

</details>

