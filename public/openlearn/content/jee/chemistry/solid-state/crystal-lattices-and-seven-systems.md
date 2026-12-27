# Crystal Lattices and the Seven Crystal Systems

## Introduction

Imagine you are tiling an enormous bathroom floor. Instead of designing a unique pattern for every square meter, you pick **one single tile** and repeat it side by side in every direction. Once you know the exact shape of that one tile and how atoms or patterns sit on it, you know the structure of the entire floor.

Crystalline solids work the exact same way except in three dimensions. Whether you are looking at a grain of table salt ($\text{NaCl}$), a piece of copper wire ($\text{Cu}$), or a quartz crystal, the atoms, ions, or molecules are locked into an orderly, repeating 3D pattern. Understanding how to describe that single repeating "3D tile" is the key to predicting a crystal's density, symmetry, and physical properties.

### Prerequisites
To get the most out of this lesson, you only need:
* Basic 3D geometry (cubes, rectangular boxes, and right-angled triangles via the Pythagorean theorem).
* Familiarity with sphere volume ($V = \frac{4}{3}\pi r^3$) and basic chemical formulas.

---

## Crystal Lattice, Lattice Points, and the Unit Cell

Before we can classify crystals, we need a clean language to describe their repeating geometry.

### Intuition
If you strip away the physical size of atoms and simply mark the **centre position** of each repeating particle in 3D space with a dot, you get a 3D grid of points. Connecting those dots with straight lines reveals the underlying geometric scaffolding of the crystal.

* **Crystal Lattice (Space Lattice):** A regular, three-dimensional arrangement of points in space representing the orderly, cohesive arrangement of constituent particles (atoms, ions, or molecules).
* **Lattice Point (Lattice Site):** Each individual point in a crystal lattice. Every lattice point represents one constituent particle (an atom, a molecule, or an ion).
* **Unit Cell:** The smallest geometrical portion of a crystal lattice which, when repeated in different directions without gaps, generates the entire crystal lattice. A valid unit cell shares the same symmetry elements as the entire crystal.

### Unit Cell Parameters ($a, b, c$ and $\alpha, \beta, \gamma$)

To define a 1D lattice (a line of spheres), you only need one number: the repeat distance. To define a 2D lattice (a flat layer), you need three parameters: two edge lengths and one angle. To define a **3D unit cell** completely, you need **six lattice parameters**:

1. **Three edge lengths (axial distances):** $a$, $b$, and $c$ along the three intersecting edges of the unit cell.
2. **Three axial angles:** $\alpha$, $\beta$, and $\gamma$ between the pairs of edges:
   * $\alpha$ is the angle between edges $b$ and $c$.
   * $\beta$ is the angle between edges $c$ and $a$.
   * $\gamma$ is the angle between edges $a$ and $b$.

*(Note: An instrument called a **goniometer** is used to measure the interfacial angle the angle between the perpendiculars to two intersecting crystal faces which remains constant for a given substance regardless of its external shape.)*

---

## Primitive vs Centred Unit Cells

Once you have a 3D box defined by $(a, b, c, \alpha, \beta, \gamma)$, the next question is: **where do the constituent particles sit inside that box?**

### Intuition
The simplest way to build a unit cell is to put particles *only* at the 8 corners of the box. However, nature often packs extra particles into the middle of the box or onto its flat faces to achieve greater stability or higher packing efficiency.

```mermaid
flowchart TD
    UC["Unit Cell"] --> P["Primitive Unit Cell (P): Particles at corners only"]
    UC --> C["Centred Unit Cell: Particles at corners + other positions"]
    C --> BC["Body-Centred (I): + 1 particle at the body centre"]
    C --> FC["Face-Centred (F): + 1 particle at the centre of each face (6 faces)"]
    C --> EC["End-Centred (E): + 1 particle at the centre of any 2 opposite faces"]
```

### Detailed Definitions
1. **Primitive Unit Cell (P):** Constituent particles are present **only at the corner positions** of the unit cell.
2. **Centred Unit Cell:** Contains one or more constituent particles at positions other than corners, in addition to those at the corners. There are three types:
   * **Body-Centred Unit Cell (I or BC):** Contains one constituent particle at its **body centre** besides the ones at its corners.
   * **Face-Centred Unit Cell (F or FC):** Contains one constituent particle at the **centre of each face** besides the ones at its corners.
   * **End-Centred Unit Cell (E or EC):** Contains one constituent particle at the **centre of any two opposite faces** besides the ones at its corners. *(Key rule: End-centred lattices exist **only** in Orthorhombic and Monoclinic crystal systems.)*

### How Atoms at Different Positions Contribute to a Cubic Unit Cell

Because unit cells are stacked edge-to-edge in 3D space, particles on the boundaries are shared among neighbouring unit cells. In a cube (which has **8 corners**, **6 faces**, **12 edges**, **1 body centre**, **12 face diagonals**, and **4 body diagonals**):

* **Corner atom:** Shared by **8** adjacent cubes $\implies$ contribution per unit cell $= \frac{1}{8}$.
* **Face-centred atom:** Shared by **2** adjacent cubes $\implies$ contribution per unit cell $= \frac{1}{2}$.
* **Edge-centred atom:** Shared by **4** adjacent cubes $\implies$ contribution per unit cell $= \frac{1}{4}$.
* **Body-centred atom:** Not shared by any other cube $\implies$ contribution per unit cell $= 1$.

---

## The Seven Crystal Systems and 14 Bravais Lattices

### Intuition
Think of a cube as the most symmetric 3D box possible: all edges are equal ($a = b = c$) and all angles are $90^\circ$ ($\alpha = \beta = \gamma = 90^\circ$). Now imagine systematically "breaking" that symmetry stretching one edge, stretching a second edge, tilting one angle, and finally making every edge and every angle different.

On the basis of symmetry classification, all crystal lattices fall into **7 crystal systems**. When you combine these 7 geometries with the four unit-cell centring possibilities (P, I, F, E), only **14 distinct 3D space lattices** known as the **14 Bravais lattices** are geometrically possible.

![The 14 Bravais lattices grouped across the 7 crystal systems](assets/14-bravais-lattices.webp)

### Complete Reference Table: 7 Crystal Systems and 14 Bravais Lattices

| Crystal System | Possible Variations (Bravais Lattices) | Axial Distances (Edge Lengths) | Axial Angles | Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Cubic** | Primitive, Body-centred, Face-centred (**3**) | $a = b = c$ | $\alpha = \beta = \gamma = 90^\circ$ | $\text{NaCl}$, Zinc blende ($\text{ZnS}$), $\text{Cu}$ |
| **Tetragonal** | Primitive, Body-centred (**2**) | $a = b \neq c$ | $\alpha = \beta = \gamma = 90^\circ$ | White tin, $\text{SnO}_2$, $\text{TiO}_2$, $\text{CaSO}_4$ |
| **Orthorhombic** | Primitive, Body-centred, Face-centred, End-centred (**4**) | $a \neq b \neq c$ | $\alpha = \beta = \gamma = 90^\circ$ | Rhombic sulphur, $\text{KNO}_3$, $\text{BaSO}_4$ |
| **Hexagonal** | Primitive (**1**) | $a = b \neq c$ | $\alpha = \beta = 90^\circ, \, \gamma = 120^\circ$ | Graphite, $\text{ZnO}$, $\text{CdS}$ |
| **Rhombohedral or Trigonal** | Primitive (**1**) | $a = b = c$ | $\alpha = \beta = \gamma \neq 90^\circ$ | Calcite ($\text{CaCO}_3$), $\text{HgS}$ (Cinnabar) |
| **Monoclinic** | Primitive, End-centred (**2**) | $a \neq b \neq c$ | $\alpha = \gamma = 90^\circ, \, \beta \neq 90^\circ$ | Monoclinic sulphur, $\text{Na}_2\text{SO}_4 \cdot 10\text{H}_2\text{O}$ |
| **Triclinic** | Primitive (**1**) | $a \neq b \neq c$ | $\alpha \neq \beta \neq \gamma \neq 90^\circ$ | $\text{K}_2\text{Cr}_2\text{O}_7$, $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$, $\text{H}_3\text{BO}_3$ |

> **Total Bravais Lattices:** $3 + 2 + 4 + 1 + 1 + 2 + 1 = 14$.
> * **Most symmetric system:** Cubic ($a = b = c$, $\alpha = \beta = \gamma = 90^\circ$).
> * **Most asymmetric (general) system:** Triclinic ($a \neq b \neq c$, $\alpha \neq \beta \neq \gamma \neq 90^\circ$).
> * **System with all 4 variations:** Orthorhombic (P, I, F, E).

---

## Coordination Number (CN) and Packing Fraction (P.F.)

### Coordination Number (CN)
**Intuition:** Imagine you are a sphere inside a tightly packed box of identical marbles. How many marbles are *physically touching* you right now? That count is your coordination number.

* **Definition:** The number of nearest neighbouring particles around a specific particle in a given crystalline substance is called its **coordination number (CN)**.

#### Summary of Coordination Numbers Across Dimensions
* **1D close packing:** Each sphere touches 2 neighbours $\implies \text{CN} = 2$.
* **2D square close packing (AAA...):** Each sphere touches 4 neighbours $\implies \text{CN} = 4$.
* **2D hexagonal close packing:** Each sphere touches 6 neighbours $\implies \text{CN} = 6$.
* **3D Simple Cubic (SC):** Each corner atom touches 6 equidistant neighbours at distance $a$ $\implies \text{CN} = 6$. *(Second-nearest neighbours: 12 at $\sqrt{2}a$; third-nearest: 8 at $\sqrt{3}a$.)*
* **3D Body-Centred Cubic (BCC):** The body-centre atom touches 8 corner atoms at distance $\frac{\sqrt{3}a}{2}$ $\implies \text{CN} = 8$. *(Second-nearest neighbours: 6 at $a$; third-nearest: 12 at $\sqrt{2}a$.)*
* **3D Face-Centred Cubic (FCC / CCP) and Hexagonal Close Packing (HCP):** Each sphere is surrounded by 12 touching spheres $\implies \text{CN} = 12$ (in FCC, nearest-neighbour distance is $\frac{a}{\sqrt{2}}$).

---

### Packing Fraction (P.F.)

**Intuition:** Even when you pack spheres as tightly as possible into a box, there is always empty space (voids) left between them. **Packing fraction** measures how efficiently the box's volume is actually filled by solid spheres.

$$
\text{P.F.} = \frac{\text{Volume occupied by particles present in unit cell}}{\text{Volume of unit cell}} = \frac{Z \times \frac{4}{3}\pi r^3}{V}
$$

where:
* $Z =$ effective number of atoms (particles) present in the unit cell,
* $r =$ radius of each spherical particle,
* $V =$ volume of the unit cell ($V = a^3$ for a cube).

The percentage of occupied space is $\text{P.F.} \times 100\%$, and the **void space** is $(100 - \text{Packing Efficiency})\%$.

---

### Step-by-Step Derivations for Cubic Unit Cells

#### 1. Simple Cubic (SC)
* **Atoms touch along the cube edge:** $a = 2r \implies r = \frac{a}{2}$.
* **Effective atoms per unit cell ($Z$):** $8 \text{ corners} \times \frac{1}{8} = 1$.
* **Packing Fraction:**
  
$$
\text{P.F.} = \frac{1 \times \frac{4}{3}\pi \left(\frac{a}{2}\right)^3}{a^3} = \frac{\frac{4}{3}\pi \cdot \frac{a^3}{8}}{a^3} = \frac{\pi}{6} \approx 0.52
$$

* **Result:** **52%** of the volume is occupied by particles; **48%** is void space.

#### 2. Body-Centred Cubic (BCC)
* **Atoms touch along the body diagonal:** The body diagonal of a cube has length $\sqrt{3}a$, and it spans one corner radius ($r$), the full diameter of the body-centre atom ($2r$), and the opposite corner radius ($r$).
  
$$
\sqrt{3}a = 4r \implies r = \frac{\sqrt{3}a}{4}
$$

* **Effective atoms per unit cell ($Z$):** $\left(8 \times \frac{1}{8}\right) + (1 \times 1) = 1 + 1 = 2$.
* **Packing Fraction:**
  
$$
\text{P.F.} = \frac{2 \times \frac{4}{3}\pi \left(\frac{\sqrt{3}a}{4}\right)^3}{a^3} = \frac{\frac{8}{3}\pi \cdot \frac{3\sqrt{3}a^3}{64}}{a^3} = \frac{\sqrt{3}\pi}{8} \approx 0.68
$$

* **Result:** **68%** of the volume is occupied by particles; **32%** is void space.

#### 3. Face-Centred Cubic (FCC / CCP)
* **Atoms touch along the face diagonal:** A face diagonal has length $\sqrt{2}a$, and it spans $r + 2r + r = 4r$.
  
$$
\sqrt{2}a = 4r \implies r = \frac{\sqrt{2}a}{4} = \frac{a}{2\sqrt{2}}
$$

* **Effective atoms per unit cell ($Z$):** $\left(8 \times \frac{1}{8}\right) + \left(6 \times \frac{1}{2}\right) = 1 + 3 = 4$.
* **Packing Fraction:**
  
$$
\text{P.F.} = \frac{4 \times \frac{4}{3}\pi \left(\frac{a}{2\sqrt{2}}\right)^3}{a^3} = \frac{\frac{16}{3}\pi \cdot \frac{a^3}{16\sqrt{2}}}{a^3} = \frac{\pi}{3\sqrt{2}} \approx 0.74
$$

* **Result:** **74%** of the volume is occupied by particles; **26%** is void space (the same maximum efficiency as HCP).

*(Bonus connection to density: Because the density of a crystal equals the density of its unit cell, $\rho = \frac{\text{Mass of unit cell}}{\text{Volume of unit cell}} = \frac{Z \times M}{V \times N_A}$, where $M$ is molar mass and $N_A$ is Avogadro's number.)*

---

## Worked Examples (Easy to JEE Level)

### Example 1: Comparing Packing Efficiency (Easy)
Which of the following lattices has the highest packing efficiency: (i) Simple cubic, (ii) Body-centred cubic, or (iii) Hexagonal close-packed lattice?

**Idea / Strategy:** Compare the fraction of total unit-cell volume occupied by spheres in each 3D lattice.

**Step-by-step Solution:**
1. Simple cubic (SC) packing efficiency $= 52\%$.
2. Body-centred cubic (BCC) packing efficiency $= 68\%$.
3. Hexagonal close-packed (HCP) packing efficiency $= 74\%$.

Therefore, the **hexagonal close-packed (HCP)** lattice has the highest packing efficiency ($74\%$).

---

### Example 2: Finding the Simplest Formula from Unit Cell Positions (Medium)
A solid crystallises in a cubic crystal in which $X$ atoms occupy all the corners and the body centre, while $Y$ atoms occupy all the face centres. What is the simplest formula of the solid?

**Idea / Strategy:** Multiply the number of atoms at each type of site by its fractional contribution to a single cubic unit cell to find $Z_X$ and $Z_Y$.

**Step-by-step Solution:**
1. **Effective number of $X$ atoms ($Z_X$):**
   * 8 corners $\times \frac{1}{8}$ per corner $= 1$
   * 1 body centre $\times 1 = 1$
   * $Z_X = 1 + 1 = 2$
2. **Effective number of $Y$ atoms ($Z_Y$):**
   * 6 face centres $\times \frac{1}{2}$ per face $= 3$
   * $Z_Y = 3$
3. **Simplest formula:** Combine the whole-number ratio $Z_X : Z_Y = 2 : 3$.

The simplest formula of the solid is **$X_2Y_3$**.

---

### Example 3: Identifying the Bravais Lattice from Density Data (Medium)
A crystalline solid has density $\rho = 2.75\text{ g cm}^{-3}$, unit cell edge length $a = 6.54 \times 10^{-8}\text{ cm}$ (cubic unit cell), and molar mass $M = 119\text{ g mol}^{-1}$. Determine the type of cubic unit cell. ($N_A = 6.023 \times 10^{23}\text{ mol}^{-1}$)

**Idea / Strategy:** Use the crystal density equation $\rho = \frac{Z \times M}{V \times N_A}$ to solve for $Z$, then match $Z$ to SC ($1$), BCC ($2$), or FCC ($4$).

**Step-by-step Solution:**
1. Rearrange the density formula for $Z$:
   
$$
Z = \frac{\rho \times V \times N_A}{M}
$$

2. Compute the volume $V = a^3 = (6.54 \times 10^{-8}\text{ cm})^3$.
3. Substitute the given values:
   
$$
Z = \frac{(2.75\text{ g cm}^{-3}) \times (6.54 \times 10^{-8}\text{ cm})^3 \times (6.023 \times 10^{23}\text{ mol}^{-1})}{119\text{ g mol}^{-1}}
$$

   
$$
Z = \frac{2.75 \times (6.54)^3 \times 6.023 \times 10^{-1}}{119} = 3.9 \approx 4
$$

4. Since $Z = 4$ atoms (or ions) per unit cell, the crystal must be **face-centred cubic (FCC)**.

---

### Example 4: Percentage Occupancy of Lattice Points in FCC (JEE Level)
An element $X$ (atomic weight $= 24\text{ g mol}^{-1}$) forms a face-centred cubic (FCC) lattice. If the edge length of the lattice is $4 \times 10^{-8}\text{ cm}$ and the observed density is $2.40 \times 10^3\text{ kg m}^{-3}$, calculate the percentage occupancy of lattice points by element $X$. (Given $N_A = 6 \times 10^{23}\text{ mol}^{-1}$)

**Idea / Strategy:** Calculate the *theoretical* density assuming $100\%$ occupancy ($Z = 4$ for FCC), then compare the observed density to the theoretical density.

**Step-by-step Solution:**
1. Convert units to SI for consistency:
   * $M = 24\text{ g mol}^{-1} = 24 \times 10^{-3}\text{ kg mol}^{-1}$
   * $a = 4 \times 10^{-8}\text{ cm} = 4 \times 10^{-10}\text{ m}$
2. Calculate theoretical density ($d_{\text{theo}}$) using $Z = 4$:
   
$$
d_{\text{theo}} = \frac{Z \times M}{N_A \times a^3} = \frac{4 \times 24 \times 10^{-3}}{6 \times 10^{23} \times (4 \times 10^{-10})^3}
$$

   
$$
d_{\text{theo}} = \frac{96 \times 10^{-3}}{6 \times 10^{23} \times 64 \times 10^{-30}} = \frac{96 \times 10^{-3}}{384 \times 10^{-7}} = 0.25 \times 10^4 = 2.5 \times 10^3\text{ kg m}^{-3}
$$

3. Calculate percentage occupancy:
   
$$
\text{Percentage occupancy} = \frac{d_{\text{obs}}}{d_{\text{theo}}} \times 100 = \frac{2.40 \times 10^3}{2.50 \times 10^3} \times 100 = 96\%
$$

The percentage occupancy of lattice points by element $X$ is **$96\%$**.

---

## Common Mistakes and JEE Traps

1. **Confusing Monoclinic and Rhombohedral Axial Angles**
   * **Wrong:** Thinking Monoclinic has $\alpha = \beta = \gamma \neq 90^\circ$.
   * **Right:** **Rhombohedral (Trigonal)** has $a = b = c$ and $\alpha = \beta = \gamma \neq 90^\circ$. **Monoclinic** has $a \neq b \neq c$, with two angles equal to $90^\circ$ and one different: $\alpha = \gamma = 90^\circ, \, \beta \neq 90^\circ$.

2. **Assuming Every Crystal System Has All 4 Centred Variations**
   * **Wrong:** Multiplying 7 crystal systems $\times$ 4 unit cell types $= 28$ Bravais lattices.
   * **Right:** Only **Orthorhombic** has all 4 (P, I, F, E). **End-centred (E)** exists *only* in Orthorhombic and Monoclinic. In total, there are exactly **14 Bravais lattices**.

3. **Using $a = 2r$ for BCC or FCC Packing Fraction**
   * **Wrong:** Plugging $r = \frac{a}{2}$ into the packing fraction formula for BCC or FCC.
   * **Right:** Particles touch along the edge *only* in **SC** ($a = 2r$). In **BCC**, they touch along the body diagonal ($\sqrt{3}a = 4r$); in **FCC**, they touch along the face diagonal ($\sqrt{2}a = 4r$).

4. **Mixing Up the Definitions of $\alpha, \beta, \gamma$**
   * **Wrong:** Thinking $\alpha$ is the angle between $a$ and $b$.
   * **Right:** $\alpha$ is opposite edge $a$ (between $b$ and $c$), $\beta$ is opposite $b$ (between $c$ and $a$), and $\gamma$ is opposite $c$ (between $a$ and $b$).

---

## Quick Check (Try It Yourself)

**Question 1:** Which crystal system has $a \neq b \neq c$ and $\alpha = \beta = \gamma = 90^\circ$, and how many Bravais lattices belong to it?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **Orthorhombic**, which has **4** Bravais lattices (Primitive, Body-centred, Face-centred, and End-centred).

</details>

**Question 2:** In a body-centred cubic (BCC) unit cell, what is the coordination number of an atom, and what percentage of the unit cell volume is empty void space?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Coordination number $\text{CN} = 8$, and void space $= 32\%$ (since packing efficiency is $68\%$).

</details>

**Question 3:** A crystal has axial parameters $a = b \neq c$ and $\alpha = \beta = 90^\circ, \, \gamma = 120^\circ$. Name the crystal system and give one example from your textbook/notes.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **Hexagonal** crystal system. Examples include **Graphite**, **$\text{ZnO}$**, and **$\text{CdS}$**.

</details>

