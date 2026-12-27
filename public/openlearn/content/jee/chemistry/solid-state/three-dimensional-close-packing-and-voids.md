# Three Dimensional Close Packing and Voids

## Introduction

Imagine stacking oranges at a grocery store or packing marbles into a box. If you simply line them up in neat square grids and stack each layer directly on top of the one below, you leave huge gaps between them. To build a sturdy, compact pyramid, you naturally nestle each new layer of oranges into the hollows formed by the layer underneath.

Atoms and ions in metallic and ionic crystals behave in the exact same way. Treating constituent particles as hard spheres, **close packing** is the arrangement that achieves maximum packing fraction and space utilization. Even in the tightest possible 3D packing, spheres cannot fill 100% of space small empty pockets called **voids** (or interstices) always remain. Understanding how 3D layers stack and where these voids sit is the key to predicting crystal densities, coordination numbers, and the chemical formulas of ionic solids.

**Prerequisites:** Before diving in, you should be familiar with 2D close packing (square close packing vs. hexagonal close packing), basic cubic unit cells (simple cubic, BCC, and FCC), and how to count atoms per unit cell ($Z$) using corner ($\frac{1}{8}$), face-centre ($\frac{1}{2}$), edge-centre ($\frac{1}{4}$), and body-centre ($1$) contributions.

---

## Building 3D Close-Packed Structures from 2D Layers

### Why Stacking Matters: The Two Types of Triangular Hollows

Start with a single, flat 2D hexagonal close-packed layer, which we call **Layer A**. Every sphere in this layer is surrounded by 6 neighbours, and the small triangular spaces between touching spheres fall into two alternating orientations:
- **Type 'b' voids:** curved triangular spaces with tips pointing downwards.
- **Type 'c' voids:** curved triangular spaces with tips pointing upwards.

When you place a **second layer (Layer B)** on top of Layer A to minimize empty space, the spheres of Layer B sit in the hollows of Layer A. However, because the spheres are as large as the ones below, you can place Layer B spheres over **either** the 'b' voids **or** the 'c' voids never both at once. As a result, half of the triangular voids in Layer A remain uncovered.

Now, when you add the **third layer**, you have a crucial geometric choice that creates two completely different crystal lattices:

1. **ABAB... Stacking (Hexagonal Close Packing, HCP):** You place the third-layer spheres directly over the spheres of Layer A. Repeating this pattern gives the **ABABAB...** sequence. Every sphere touches 12 neighbours (6 in its own layer, 3 in the layer above, and 3 in the layer below), and the structure has a single 6-fold axis of symmetry (looking identical upon a $60^\circ$ rotation). The unit cell is a hexagonal prism with $a = b = 2R$, $\gamma = 120^\circ$, and $\alpha = \beta = 90^\circ$.
2. **ABCABC... Stacking (Cubic Close Packing, CCP / FCC):** You place the third-layer spheres (called **Layer C**) over the unoccupied voids of Layer A, so Layer C is aligned with neither Layer A nor Layer B. Repeating this gives **ABCABC...** packing. This arrangement has 3-fold axes of symmetry passing through the body diagonals of a cube, and its unit cell is the **Face-Centred Cubic (FCC)** cell where spheres touch along the face diagonal ($\sqrt{2}a = 4R$).

![Layer-by-layer close packing showing A, B, and C stacking](assets/close-packing.webp)

![Hexagonal close-packed (HCP) ABAB unit cell](assets/hcp-unit-cell.webp)

### Comparing 3D Packing Arrangements

Before looking at the numbers, notice the key distinction: **CCP/FCC** and **HCP** are true close-packed structures (74% space occupied, 26% empty), whereas **BCC** is a looser packing (68% occupied) that is *not* close packing.

| Property | BCC | CCP / FCC | HCP |
| :--- | :--- | :--- | :--- |
| **Type of Packing** | ABAB... packing (not close packing) | ABCABC... close packing | ABAB... close packing |
| **Atoms per Unit Cell ($Z$)** | $2$ | $4$ | $6$ |
| **Coordination Number (CN)** | $8$ | $12$ | $12$ |
| **Packing Efficiency** | $68\%$ | $74\%$ | $74\%$ |
| **Metal Examples** | Group IA, Ba, V & Cr groups, Fe | Ca, Sr, Al, Co group, Ni group, Copper group, all inert gases except He | Be, Mg, and d-block metals (e.g., Sc, Ti, Zn, Cd) |

> **Special Exception Note:** Only **Mn** crystallizes in a Simple Cubic Cell (**SCC**).

---

## Voids (Interstices) in Close-Packed Crystals

Even in 74%-efficient CCP and HCP lattices, 26% of the volume is empty space. These empty pockets between touching spheres are called **voids**, **holes**, or **interstices**. In 3D close packing (CCP and HCP), there are two types of voids: **tetrahedral voids** and **octahedral voids**.

### 1. Tetrahedral Voids (TV)

**Intuition:** When one sphere from Layer B rests on top of three touching spheres in Layer A, a tiny pocket is trapped in the middle. Because four spheres touch around this pocket, it is called a **tetrahedral void**. Note that the hole itself is not shaped like a tetrahedron rather, the centres of the four surrounding spheres lie at the four corners (apices) of a regular tetrahedron.

**How many tetrahedral voids per sphere?**
Every sphere in a close-packed layer sits on top of 3 spheres in the layer below (forming 1 tetrahedral void below it) and supports 3 spheres in the layer above (forming 1 tetrahedral void above it). Therefore:

$$
\text{Number of Tetrahedral Voids per sphere} = 2
$$

**Where are Tetrahedral Voids located in an FCC unit cell?**
Consider one corner of an FCC cube and the three face-centred atoms on the faces meeting at that corner. Together, these 4 spheres touch to enclose a tetrahedral void right near that corner along the **body diagonal** (cube diagonal).
- Each cube has **4 body diagonals**, and each body diagonal passes through **2 corners** giving **2 tetrahedral voids per body diagonal**.
- Equivalently, imagine slicing the FCC cube (volume $a^3$) into **8 identical small sub-cubes**, each of volume $\frac{a^3}{8}$. The centre of each tetrahedral void lies at the **centre (midpoint of the body diagonal) of each $\frac{a^3}{8}$ sub-cube**.

$$
\text{Total TV in FCC unit cell} = 8 \text{ (completely inside the cell)}
$$

Since an FCC unit cell has $Z = \left(8 \times \frac{1}{8}\right) + \left(6 \times \frac{1}{2}\right) = 4$ atoms:

$$
\text{Effective TV per atom} = \frac{8}{4} = 2
$$

*(In an HCP unit cell with $Z = 6$ atoms, there is a tetrahedral void above and below each sphere, giving $12$ tetrahedral voids per HCP unit cell.)*

### 2. Octahedral Voids (OV)

**Intuition:** When a triangle of three touching spheres in Layer A sits beneath an inverted triangle of three touching spheres in Layer B (apices pointing in opposite directions), the six spheres enclose a larger pocket called an **octahedral void**. Again, the void is not necessarily an octahedron in shape its name means it is surrounded by **6 nearest-neighbour spheres** arranged at the vertices of an octahedron.

**Where are Octahedral Voids located in an FCC unit cell?**
By symmetry, octahedral voids sit in two distinct places in an FCC cell:
1. **At the mid-point of each of the 12 edges:** Each edge is shared by 4 adjacent unit cells, so each edge-centre void contributes $\frac{1}{4}$ to one unit cell.
   
$$
\text{Contribution from edges} = 12 \times \frac{1}{4} = 3
$$

2. **At the body centre of the cube:** Located right in the middle of the cell, surrounded by the 6 face-centred atoms. It belongs entirely to that unit cell, contributing $1$.
   
$$
\text{Contribution from body centre} = 1 \times 1 = 1
$$

Adding both contributions gives the total octahedral voids per FCC unit cell:

$$
\text{Total OV in FCC unit cell} = 3 + 1 = 4
$$

Since $Z = 4$ atoms per FCC unit cell:

$$
\text{Effective OV per atom} = \frac{4}{4} = 1
$$

*(In an HCP unit cell with $Z = 6$ atoms, there are $2 \times 3 = 6$ octahedral voids per unit cell.)*

### Summary Rule for Any Close-Packed Structure (CCP or HCP)

For $N$ spheres forming a close-packed lattice (CCP or HCP):
- **Number of Octahedral Voids (OV)** $= N$
- **Number of Tetrahedral Voids (TV)** $= 2N$
- **Total Number of Voids** $= N + 2N = 3N$

---

## Worked Examples

### Example 1: Formula from CCP Lattice and Partial Tetrahedral Void Occupancy (Easy)

A compound is formed by two elements $M$ and $N$. Element $N$ forms a CCP lattice, and atoms of $M$ occupy $\frac{1}{3}$ of the tetrahedral voids. What is the formula of the compound?

**Idea / Strategy:** Use the standard FCC/CCP counts ($Z = 4$ for lattice-forming atoms, $8$ for tetrahedral voids), multiply the TV count by the occupied fraction, and simplify the ratio to whole numbers.

1. In one unit cell of CCP, the number of $N$ atoms is:
   
$$
N = 4
$$

2. The total number of tetrahedral voids in a CCP unit cell is $2 \times 4 = 8$.
3. Atoms of $M$ occupy $\frac{1}{3}$ of these tetrahedral voids:
   
$$
M = \frac{1}{3} \times 8 = \frac{8}{3}
$$

4. Write the unsimplified formula and multiply through by $3$ to clear the fraction:
   
$$
N_4 M_{8/3} \implies N_{12} M_8 \implies N_3 M_2 \text{ (or } M_2N_3\text{)}
$$

---

### Example 2: Formula from HCP Lattice and Partial Tetrahedral Void Occupancy (Medium)

Atoms of element $B$ form an HCP lattice, and those of element $A$ occupy $\frac{2}{3}$ of the tetrahedral voids. What is the formula of the compound formed by $A$ and $B$?

**Idea / Strategy:** In an HCP unit cell, $Z = 6$, so there are $2 \times 6 = 12$ tetrahedral voids. Apply the occupancy fraction and simplify.

1. Number of $B$ atoms per HCP unit cell:
   
$$
B = \left(\frac{1}{6} \times 12\right) + \left(\frac{1}{2} \times 2\right) + 3 = 2 + 1 + 3 = 6
$$

2. Total tetrahedral voids in the HCP unit cell $= 2 \times 6 = 12$.
3. Number of $A$ atoms occupying $\frac{2}{3}$ of the tetrahedral voids:
   
$$
A = \frac{2}{3} \times 12 = 8
$$

4. Simplify the ratio $A_8 B_6$ by dividing by $2$:
   
$$
\text{Formula} = A_4 B_3
$$

---

### Example 3: Counting Total Voids in a Given Mass of Magnesium (Medium)

Magnesium ($\text{Mg}$, atomic mass $= 24\text{ g mol}^{-1}$) crystallizes in an HCP structure. Calculate the total number of tetrahedral and octahedral voids in $12\text{ mg}$ of Mg (take $N_A = 6 \times 10^{23}\text{ mol}^{-1}$). If the total number of voids is $x \times 10^{20}$, find $x$.

**Idea / Strategy:** Convert mass to moles, then to number of Mg atoms ($N$). Since Mg forms an HCP close-packed lattice, each atom contributes $2$ tetrahedral voids and $1$ octahedral void ($3$ voids per atom in total).

1. Convert $12\text{ mg}$ to grams and find moles of Mg:
   
$$
\text{Moles of Mg} = \frac{12 \times 10^{-3}\text{ g}}{24\text{ g mol}^{-1}} = 0.5 \times 10^{-3}\text{ mol}
$$

2. Calculate the number of Mg atoms:
   
$$
N_{\text{Mg}} = 0.5 \times 10^{-3} \times 6 \times 10^{23} = 3 \times 10^{20}\text{ atoms}
$$

3. Calculate each type of void:
   - $\text{Tetrahedral voids} = 2 \times N_{\text{Mg}} = 2 \times 3 \times 10^{20} = 6 \times 10^{20}$
   - $\text{Octahedral voids} = 1 \times N_{\text{Mg}} = 1 \times 3 \times 10^{20} = 3 \times 10^{20}$
4. Total number of voids:
   
$$
\text{Total voids} = 3 \times N_{\text{Mg}} = 3 \times 3 \times 10^{20} = 9 \times 10^{20}\text{ voids}
$$

   Thus, $x = 9$.

---

### Example 4: Formula After Removing Atoms Along a Plane in an NaCl-Type Solid (JEE Level)

Solid $AB$ has an NaCl-type structure in which $B$ atoms occupy the corners and face centres (FCC), while $A$ atoms occupy all octahedral voids (edge centres and body centre). If all atoms present in a plane passing through the body centre and two opposite edges (removing 4 corners, 2 face centres, 2 edge centres, and the body centre) are removed, what is the formula of the remaining compound?

**Idea / Strategy:** Identify the exact count of $A$ and $B$ in a full FCC cell ($4$ each), subtract the number of sites removed by the plane, and multiply each remaining site by its unit-cell sharing fraction.

1. **For $A$ (Octahedral voids: 12 edge centres + 1 body centre):**
   - The plane removes the $1$ body-centre $A$ ion and $2$ edge-centre $A$ ions.
   - Remaining $A$ ions $= 10$ edge-centre ions (each shared by 4 cells):
     
$$
A_{\text{left}} = 10 \times \frac{1}{4} = \frac{5}{2}
$$

2. **For $B$ (FCC lattice: 8 corners + 6 face centres):**
   - The plane removes $4$ corner $B$ ions and $2$ face-centre $B$ ions.
   - Remaining $B$ ions $= 4$ corners (each $\frac{1}{8}$) and $4$ face centres (each $\frac{1}{2}$):
     
$$
B_{\text{left}} = \left(4 \times \frac{1}{8}\right) + \left(4 \times \frac{1}{2}\right) = \frac{1}{2} + 2 = \frac{5}{2}
$$

3. **Determine the remaining formula:**
   
$$
A_{5/2} B_{5/2} \implies AB
$$

---

### Example 5: Removing Ions Along One Body Diagonal in a CCP Lattice (JEE Level)

In a CCP lattice formed by $A$ ions, $B$ ions occupy one set of alternate tetrahedral voids ($4$ per cell) and $C$ ions occupy the other set of alternate tetrahedral voids ($4$ per cell). If all ions lying along one body diagonal are removed, what is the formula of the remaining crystal?

**Idea / Strategy:** Recall that a body diagonal of an FCC cube passes through $2$ corner $A$ atoms and $2$ tetrahedral voids (here, $1$ $B$ ion and $1$ $C$ ion). Subtract these from the full unit cell counts.

1. **Initial counts in one CCP unit cell:**
   - $A = 4$ (corners + face centres)
   - $B = 4$ (alternate TV)
   - $C = 4$ (alternate TV)
2. **Ions removed along one body diagonal:**
   - $A$ ions removed $= 2$ corners $\times \frac{1}{8} = \frac{1}{4}$
   - $B$ ions removed $= 1$ (completely inside the cube, sharing $= 1$)
   - $C$ ions removed $= 1$ (completely inside the cube, sharing $= 1$)
3. **Remaining ions:**
   - $A_{\text{left}} = 4 - \frac{1}{4} = 3.75$
   - $B_{\text{left}} = 4 - 1 = 3$
   - $C_{\text{left}} = 4 - 1 = 3$
4. **Remaining formula:**
   
$$
A_{3.75} B_3 C_3
$$

---

## Common Mistakes and JEE Traps

1. **Confusing "Octahedral/Tetrahedral Void" with the Shape of the Hole**
   - **Wrong:** Thinking a tetrahedral void is a tetrahedron-shaped hole or an octahedral void is an octahedron-shaped hole.
   - **Right:** The name refers to the **coordination geometry** of the surrounding lattice spheres 4 spheres at the vertices of a regular tetrahedron (for TV) or 6 spheres at the vertices of an octahedron (for OV).

2. **Treating BCC as Close Packing**
   - **Wrong:** Assuming BCC has $74\%$ packing efficiency or $2N$ tetrahedral voids per atom like CCP/HCP.
   - **Right:** BCC has **ABAB...** packing that is *not* close packing; its packing efficiency is $68\%$ and $\text{CN} = 8$. The "$2N$ TV and $N$ OV" rule applies strictly to maximum-efficiency close packing (**CCP** and **HCP**).

3. **Miscounting Edge-Centre Octahedral Voids**
   - **Wrong:** Counting all 12 edge-centre octahedral voids as belonging fully to one FCC cell (getting $12 + 1 = 13$ OV).
   - **Right:** Each edge is shared by 4 unit cells, so each edge-centre OV contributes $\frac{1}{4}$. Total OV $= \left(12 \times \frac{1}{4}\right) + 1 = 4$.

4. **Forgetting Which Ions Lie on a Body Diagonal vs. Face Diagonal**
   - **Wrong:** Removing octahedral voids when asked to remove ions along a *body diagonal* (or removing tetrahedral voids along an *edge*).
   - **Right:** In FCC, **tetrahedral voids** lie on the **body diagonals** (2 per diagonal, inside the cell), while **octahedral voids** lie at the **edge mid-points** and the **body centre** (where all body diagonals intersect).

---

## Quick Check (Try It Yourself)

1. **In an FCC unit cell, how many tetrahedral voids lie along a single body diagonal, and where is each located?**

<details>
<summary>Show Answer & Explanation</summary>

There are **2 tetrahedral voids** along each body diagonal of an FCC unit cell. Equivalently, if the cube of volume $a^3$ is divided into 8 small sub-cubes of volume $\frac{a^3}{8}$, each tetrahedral void sits at the centre (midpoint of the body diagonal) of one of those $\frac{a^3}{8}$ sub-cubes, nearer to the corners.

</details>

2. **Elements $X$ and $Y$ form a solid in which $Y$ atoms form a CCP lattice and $X$ atoms occupy all the octahedral voids. What is the formula of the compound?**

<details>
<summary>Show Answer & Explanation</summary>

In a CCP unit cell, the number of $Y$ atoms is $Z = 4$. The number of octahedral voids is equal to $Z = 4$ (from $12 \times \frac{1}{4} + 1 = 4$). Since $X$ occupies all octahedral voids, $X = 4$. Thus the formula is $X_4Y_4 = XY$.

</details>

3. **How many total voids (tetrahedral + octahedral) are present in $0.5\text{ mol}$ of a substance that crystallizes in an HCP structure?**

<details>
<summary>Show Answer & Explanation</summary>

In HCP, every atom is associated with $2$ tetrahedral voids and $1$ octahedral void, giving $3$ voids per atom. For $0.5\text{ mol}$ of atoms, total tetrahedral voids $= 2 \times 0.5 = 1\text{ mol}$, total octahedral voids $= 1 \times 0.5 = 0.5\text{ mol}$, and total voids $= 3 \times 0.5 = 1.5\text{ mol}$ (i.e., $1.5 \times N_A$).

</details>

