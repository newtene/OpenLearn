# Radius Ratio Rule and Ionic Crystal Structures

## Introduction

Why does table salt ($\text{NaCl}$) form cubic crystals where every sodium ion is surrounded by $6$ chloride ions, while cesium chloride ($\text{CsCl}$) packs with $8$ neighbors around each cesium ion, and zinc sulfide ($\text{ZnS}$) settles for only $4$? 

Think of packing marbles and ball bearings into a jar. If you stack large marbles (anions) together, they leave small triangular, tetrahedral, octahedral, or cubic pockets called **voids** between them. Now suppose you want to drop smaller ball bearings (cations) into those pockets. If a ball bearing is too small for a pocket, it rattles around loosely and the outer marbles crash into one another. If it is too large, it pushes the outer marbles apart. **Size matching** decides which pocket fits best and in ionic crystals, that same geometric fit determines the entire 3D crystal structure.

**Prerequisites:** Before diving in, you should be comfortable with basic cubic unit cells (Simple Cubic, BCC, FCC/CCP), effective number of atoms per unit cell ($Z$), and the crystal density formula $d = \frac{Z \times M}{N_A \cdot a^3}$.

---

## Packing in Ionic Solids and the Limiting Radius Ratio

In ionic solids, anions are normally larger than cations. Because of this, we model an ionic crystal as a close-packed lattice formed by the larger **anions** (radius $R$), while the smaller **cations** (radius $r$) sit inside the interstitial **voids**.

Two competing forces govern how the ions arrange themselves:

1. **Electrostatic attraction vs. repulsion:** Oppositely charged ions want to lie as close together as possible, while similarly charged ions want to stay away from each other.
2. **Maximizing coordination number (CN):** Each ion tries to surround itself with as many oppositely charged neighbors as possible to maximize stability.

These two goals contradict each other: if you pack too many anions around a tiny cation, the anions start touching and repelling one another. The crystal resolves this tug-of-war using the **radius ratio** ($r/R$, or $r^+/r^-$):

$$
\text{Radius Ratio} = \frac{r}{R} = \frac{r^+}{r^-}
$$

The **limiting radius ratio** is the *minimum* value of $r/R$ required for a cation to sit stably in a given void without causing the surrounding anions to overlap or destabilize the lattice. As $r/R$ increases, the space between anions grows, allowing the cation to achieve a higher coordination number:

$$
\text{Plane Triangular } (\text{CN}=3) \xrightarrow{0.225} \text{Tetrahedral } (\text{CN}=4) \xrightarrow{0.414} \text{Octahedral } (\text{CN}=6) \xrightarrow{0.732} \text{Cubic } (\text{CN}=8)
$$

---

## Step-by-Step Derivations of Limiting Radius Ratios

To find the limiting radius ratio for any void, we examine the **ideal limiting condition**: the central cation (radius $r$) touches all surrounding anions (radius $R$), and the surrounding anions simultaneously just touch each other.

### 1. Triangular Void ($\text{CN} = 3$)

**Intuition:** Three identical anions of radius $R$ lie in a single plane, touching each other to form an equilateral triangle at their centers. A small cation of radius $r$ sits right in the middle of the three anions.

**Derivation:**
Let the centers of two touching anions be $A$ and $P$ (or let $B$ be the point of contact between two anions), and let $C$ be the center of the cation in the void:
- Distance from anion center $A$ to the contact point $B$ between two anions: $AB = R$.
- Distance from anion center $A$ to cation center $C$: $AC = R + r$.
- Because the three anion centers form an equilateral triangle ($60^\circ$ at each vertex) and $AC$ bisects the vertex angle, $\angle BAC = 30^\circ$.

In the right-angled triangle $\triangle ABC$:

$$
\cos 30^\circ = \frac{AB}{AC} \implies \frac{\sqrt{3}}{2} = \frac{R}{R + r}
$$

Solving for $r$:

$$
R + r = \frac{2}{\sqrt{3}} R \implies r = \left(\frac{2}{\sqrt{3}} - 1\right)R \approx (1.155 - 1)R = 0.155R
$$

Thus, the limiting radius ratio for a **triangular void** is:

$$
\frac{r}{R} = 0.155 \quad (\text{CN} = 3)
$$

---

### 2. Tetrahedral Void ($\text{CN} = 4$)

**Intuition:** Four anions sit at the alternate corners of a small cube (forming a regular tetrahedron), and the cation sits at the exact body center of that cube.

**Derivation:**
Consider a small cube of edge length $a$ with four anions at alternate corners and the cation at the body center $C$:
- Two anions at opposite corners of a cube face touch each other along the face diagonal:
  
$$
\text{Face diagonal} = \sqrt{2}a = 2R \implies a = \sqrt{2}R
$$

- The cation at the body center $C$ touches each corner anion along half the body diagonal:
  
$$
\frac{\sqrt{3}a}{2} = R + r
$$

Divide the second equation by $R = \frac{\sqrt{2}a}{2}$:

$$
\frac{R + r}{R} = \frac{\sqrt{3}a / 2}{\sqrt{2}a / 2} = \sqrt{\frac{3}{2}}
$$

Solving for $r$:

$$
1 + \frac{r}{R} = \sqrt{1.5} \approx 1.225 \implies r = \left(\sqrt{\frac{3}{2}} - 1\right)R = 0.225R
$$

Thus, the limiting radius ratio for a **tetrahedral void** is:

$$
\frac{r}{R} = 0.225 \quad (\text{CN} = 4)
$$

---

### 3. Octahedral Void ($\text{CN} = 6$)

**Intuition:** Six anions surround a central cation four in a square equatorial plane, one directly above, and one directly below. In the equatorial plane, four anions touch each other and the central cation.

**Derivation:**
Look at the cross-section of the four coplanar anions forming a square, with the cation at the center $O$:
- Let $A$ be the center of one anion, $P$ be the point of contact between two adjacent anions along the square's edge, and $O$ be the center of the cation.
- $AP = R$, and $AO = R + r$.
- Since $AO$ bisects the $90^\circ$ corner of the square, $\angle OAP = 45^\circ$.

In the right-angled triangle $\triangle APO$:

$$
\cos 45^\circ = \frac{AP}{AO} \implies \frac{1}{\sqrt{2}} = \frac{R}{R + r}
$$

Solving for $r$:

$$
R + r = \sqrt{2}R \implies r = (\sqrt{2} - 1)R \approx (1.414 - 1)R = 0.414R
$$

Thus, the limiting radius ratio for an **octahedral void** is:

$$
\frac{r}{R} = 0.414 \quad (\text{CN} = 6)
$$

---

### 4. Cubic Void ($\text{CN} = 8$)

**Intuition:** Eight anions sit at the eight corners of a simple cube, touching each other along the cube edges, while a large cation sits at the body center.

**Derivation:**
Let the cube have edge length $a$:
- Along each cube edge, two corner anions touch:
  
$$
a = 2R
$$

- Along the body diagonal of length $\sqrt{3}a$, the body-centered cation touches two opposite corner anions:
  
$$
\sqrt{3}a = 2(R + r)
$$

Substituting $a = 2R$ into the body-diagonal equation:

$$
\sqrt{3}(2R) = 2(R + r) \implies R + r = \sqrt{3}R
$$

Solving for $r$:

$$
r = (\sqrt{3} - 1)R \approx (1.732 - 1)R = 0.732R
$$

Thus, the limiting radius ratio for a **cubic void** is:

$$
\frac{r}{R} = 0.732 \quad (\text{CN} = 8)
$$

---

## Complete Limiting Radius Ratio Table

Once you know the four threshold values ($0.155, 0.225, 0.414, 0.732$), you can predict the coordination number and geometry of any ionic solid from its $r/R$ ratio. Note that the range $0.414 - 0.732$ corresponds to both **octahedral** ($\text{CN} = 6$) and **square planar** ($\text{CN} = 4$) arrangements.

| Limiting Radius Ratio ($r/R$) | Coordination Number of Cation | Structural Arrangement (Geometry of Void) | Examples |
| :--- | :---: | :--- | :--- |
| $0.155 - 0.225$ | $3$ | Plane Trigonal | Boron Oxide ($\text{B}_2\text{O}_3$) |
| $0.225 - 0.414$ | $4$ | Tetrahedral | $\text{ZnS}, \text{SiO}_2$ |
| $0.414 - 0.732$ | $4$ | Square Planar |   |
| $0.414 - 0.732$ | $6$ | Octahedral | $\text{NaCl}, \text{MgO}_2$ |
| $0.732 - 1.000$ | $8$ | Cubic | $\text{CsCl}$ |

---

## Standard Ionic and Covalent Crystal Prototypes

Knowing how voids work lets us understand the exact architecture of the most important crystal lattices.

### 1. Rock-Salt ($\text{NaCl}$) Structure

**Intuition:** Here $r^+/r^-$ lies between $0.414$ and $0.732$, so $\text{Na}^+$ fits neatly into octahedral voids. The larger $\text{Cl}^-$ ions build an FCC (CCP) framework, and $\text{Na}^+$ ions fill **all** octahedral voids (12 edge centers + 1 body center).

![Rock-salt (NaCl) lattice showing octahedral coordination](assets/nacl-crystal.webp)

- **Coordination:** $6:6$ (each $\text{Na}^+$ is surrounded by $6$ $\text{Cl}^-$ ions, and each $\text{Cl}^-$ by $6$ $\text{Na}^+$ ions).
- **Formula units per unit cell ($Z$):** $4$ ($\text{Cl}^-$: $\frac{1}{8}\times 8 + \frac{1}{2}\times 6 = 4$; $\text{Na}^+$: $\frac{1}{4}\times 12 + 1 = 4$).
- **Edge-radius relation:** Along the cube edge, two $\text{Cl}^-$ corners and one $\text{Na}^+$ edge-center touch:
  
$$
a = 2r^+ + 2r^- \implies \frac{a}{2} = r^+ + r^-
$$

- **Density:**
  
$$
d_{\text{NaCl}} = \frac{4 \times M_{\text{NaCl}}}{N_A \cdot a^3}
$$

---

### 2. Zinc Blende ($\text{ZnS}$, Sphalerite) Structure

**Intuition:** When the cation is much smaller ($r^+/r^-$ in $0.225 - 0.414$), it drops into tetrahedral voids. In $\text{ZnS}$, $\text{S}^{2-}$ ions form a CCP (FCC) lattice, and $\text{Zn}^{2+}$ ions occupy **half of the tetrahedral voids** (specifically, alternate tetrahedral voids).

- **Coordination:** $4:4$ ($\text{CN}$ of $\text{Zn}^{2+} = 4$, $\text{CN}$ of $\text{S}^{2-} = 4$).
- **Formula units per unit cell ($Z$):** $4$ ($\text{S}^{2-}$ = $4$, $\text{Zn}^{2+} = \frac{1}{2} \times 8 = 4$).
- **Edge-radius relation:** Since each tetrahedral void lies at a distance of $\frac{a\sqrt{3}}{4}$ from the nearest corner along the body diagonal:
  
$$
r_{\text{Zn}^{2+}} + r_{\text{S}^{2-}} = \frac{a\sqrt{3}}{4}
$$

- **Density:**
  
$$
d_{\text{ZnS}} = \frac{4 \times M_{\text{ZnS}}}{N_A \cdot a^3}
$$

---

### 3. Cesium Halide ($\text{CsCl}$) Structure

**Intuition:** When the cation is nearly as large as the anion ($r^+/r^-$ in $0.732 - 1.000$), it requires a cubic void. $\text{Cl}^-$ ions sit at the $8$ corners of a simple cube, and $\text{Cs}^+$ sits at the body center. (Note: Because the corner and center ions are *different* species, $\text{CsCl}$ is **not** a BCC lattice its lattice type is simple cubic with a two-ion basis.)

![Cesium chloride (CsCl) 8:8 cubic coordination unit cell](assets/cscl-crystal.webp)

- **Coordination:** $8:8$ ($\text{CN}$ of $\text{Cs}^+ = 8$, $\text{CN}$ of $\text{Cl}^- = 8$).
- **Formula units per unit cell ($Z$):** $1$ ($\text{Cl}^-$: $\frac{1}{8} \times 8 = 1$; $\text{Cs}^+$: $1$).
- **Edge-radius relation:** Ions touch along the body diagonal:
  
$$
r_{\text{Cs}^+} + r_{\text{Cl}^-} = \frac{a\sqrt{3}}{2}
$$

- **Density:**
  
$$
d_{\text{CsCl}} = \frac{1 \times M_{\text{CsCl}}}{N_A \cdot a^3}
$$

---

### 4. Fluorite ($\text{CaF}_2$) Structure

**Intuition:** In $\text{CaF}_2$, there are twice as many anions as cations, so the $\text{Ca}^{2+}$ ions form the CCP lattice while the $\text{F}^-$ ions fill **all** $8$ tetrahedral voids.

- **Coordination:** $8:4$ ($\text{CN}$ of $\text{Ca}^{2+} = 8$, $\text{CN}$ of $\text{F}^- = 4$).
- **Formula units per unit cell ($Z$):** $4$ ($\text{Ca}^{2+} = 4$, $\text{F}^- = 8$).
- **Edge-radius relation:**
  
$$
r_{\text{Ca}^{2+}} + r_{\text{F}^-} = \frac{a\sqrt{3}}{4}
$$

- **Density:**
  
$$
d_{\text{CaF}_2} = \frac{4 \times M_{\text{CaF}_2}}{N_A \cdot a^3}
$$

---

### 5. Antifluorite ($\text{Li}_2\text{O}, \text{Na}_2\text{O}$) Structure

**Intuition:** This is the exact inverse of fluorite. Here there are twice as many cations as anions, so the $\text{O}^{2-}$ anions form the CCP lattice and the $\text{Li}^+$ (or $\text{Na}^+$) cations occupy **all** $8$ tetrahedral voids.

- **Coordination:** $4:8$ ($\text{CN}$ of $\text{Li}^+ = 4$, $\text{CN}$ of $\text{O}^{2-} = 8$).
- **Formula units per unit cell ($Z$):** $4$ ($\text{O}^{2-} = 4$, $\text{Li}^+ = 8$).
- **Edge-radius relation:**
  
$$
r_{\text{Li}^+} + r_{\text{O}^{2-}} = \frac{a\sqrt{3}}{4}
$$

- **Density:**
  
$$
d_{\text{Li}_2\text{O}} = \frac{4 \times M_{\text{Li}_2\text{O}}}{N_A \cdot a^3}
$$

---

### 6. Other Key Prototypes: Corundum, Rutile, Perovskite, and Spinel

| Structure | Example | Anion Arrangement | Cation Placement |
| :--- | :--- | :--- | :--- |
| **Corundum** | $\text{Al}_2\text{O}_3$ | $\text{O}^{2-}$ forms HCP | $\text{Al}^{3+}$ fills $\frac{2}{3}$ of octahedral voids |
| **Rutile** | $\text{TiO}_2$ | $\text{O}^{2-}$ forms HCP | $\text{Ti}^{4+}$ occupies $\frac{1}{2}$ of octahedral voids |
| **Perovskite** | $\text{CaTiO}_3$ | $\text{O}^{2-}$ at face centers | $\text{Ca}^{2+}$ at cube corners; $\text{Ti}^{4+}$ at body center |
| **Spinel** | $\text{MgAl}_2\text{O}_4$ | $\text{O}^{2-}$ forms FCC | $\text{Mg}^{2+}$ in $\frac{1}{8}$ of tetrahedral voids; $\text{Al}^{3+}$ in $\frac{1}{2}$ of octahedral voids |
| **Inverse Spinel** | Inverse $\text{AB}_2\text{O}_4$ | $\text{O}^{2-}$ forms FCC | Divalent cations in $\frac{1}{8}$ of tetrahedral voids; trivalent cations in $\frac{1}{8}$ of tetrahedral voids and $\frac{1}{4}$ of octahedral voids |

---

### 7. Diamond Structure (Covalent Network Analog of Zinc Blende)

**Intuition:** Diamond is not ionic, yet it shares the exact geometry of zinc blende ($\text{ZnS}$) except *every* position is occupied by a carbon atom! Carbon atoms sit at all FCC lattice points **and** in half (alternate) of the tetrahedral voids.

- **Effective atoms per unit cell ($Z$):**
  
$$
Z = \left(\frac{1}{8} \times 8\right) + \left(\frac{1}{2} \times 6\right) + 4 = 1 + 3 + 4 = 8
$$

- **Coordination Number ($\text{CN}$):** $4$ (each carbon is tetrahedrally bonded to $4$ others).
- **Edge-radius relation:**
  
$$
\frac{\sqrt{3}a}{4} = 2r = d_{\text{C}-\text{C}}
$$

- **C–C bonds per unit cell:** Each of the $4$ carbon atoms inside tetrahedral voids forms $4$ bonds, giving $4 \times 4 = 16$ C–C bonds per unit cell (or $\frac{16}{8} = 2$ C–C bonds per carbon atom).
- **Packing Efficiency (PE):** Substituting $a = \frac{8r}{\sqrt{3}}$ into the packing fraction formula:
  
$$
\text{PE} = \frac{8 \times \frac{4}{3}\pi r^3}{a^3} = \frac{8 \times \frac{4}{3}\pi r^3}{\left(\frac{8r}{\sqrt{3}}\right)^3} = \frac{\sqrt{3}\pi}{16} \approx 0.34 \text{ or } 34\%
$$

---

### Summary Comparison of Major Crystal Prototypes

| Prototype | Lattice / Void Occupancy | Coordination | $Z$ | Edge-Radius Relation |
| :--- | :--- | :---: | :---: | :--- |
| **NaCl** | $\text{Cl}^-$ in CCP, $\text{Na}^+$ in all OV | $6:6$ | $4$ | $\frac{a}{2} = r^+ + r^-$ |
| **ZnS (Zinc blende)** | $\text{S}^{2-}$ in CCP, $\text{Zn}^{2+}$ in $\frac{1}{2}$ TV | $4:4$ | $4$ | $\frac{a\sqrt{3}}{4} = r^+ + r^-$ |
| **CsCl** | $\text{Cl}^-$ at corners, $\text{Cs}^+$ at body center | $8:8$ | $1$ | $\frac{a\sqrt{3}}{2} = r^+ + r^-$ |
| **CaF$_2$ (Fluorite)** | $\text{Ca}^{2+}$ in CCP, $\text{F}^-$ in all TV | $8:4$ | $4$ | $\frac{a\sqrt{3}}{4} = r^+ + r^-$ |
| **Li$_2$O (Antifluorite)** | $\text{O}^{2-}$ in CCP, $\text{Li}^+$ in all TV | $4:8$ | $4$ | $\frac{a\sqrt{3}}{4} = r^+ + r^-$ |
| **Diamond** | $\text{C}$ in FCC + $\frac{1}{2}$ TV | $4$ | $8$ | $\frac{a\sqrt{3}}{4} = 2r$ |

---

## Worked Examples

### Example 1 (Easy): Largest Sphere Fitting into Standard Voids
Calculate the radius ($r$) of the largest sphere that can fit into (i) triangular voids, (ii) tetrahedral voids, (iii) octahedral voids, and (iv) cubic voids formed by identical spheres of radius $R$, without disturbing the crystal.

**Idea / Strategy:** "Without disturbing the crystal" means the host spheres of radius $R$ stay in contact with each other while just touching the guest sphere of radius $r$. That is the exact limiting radius ratio condition for each void.

**Solution:**
1. **Triangular void:**
   Using the right triangle from the centers of two touching spheres and the void center ($AB = R$, $AC = R + r$, $\angle BAC = 30^\circ$):
   
$$
\cos 30^\circ = \frac{AB}{AC} \implies \frac{\sqrt{3}}{2} = \frac{R}{R + r}
$$

   
$$
r = \left(\frac{2}{\sqrt{3}} - 1\right)R = 0.155R
$$

2. **Tetrahedral void:**
   Using the mini-cube geometry ($AB = \sqrt{2}a = 2R$ and $AC = \frac{\sqrt{3}a}{2} = R + r$):
   
$$
\frac{R + r}{R} = \sqrt{\frac{3}{2}} \implies r = \left(\sqrt{\frac{3}{2}} - 1\right)R = 0.225R
$$

3. **Octahedral void:**
   Using the square equatorial cross-section ($AB = R$, $AC = R + r$, $\angle BAC = 45^\circ$):
   
$$
\cos 45^\circ = \frac{AB}{AC} \implies \frac{1}{\sqrt{2}} = \frac{R}{R + r}
$$

   
$$
r = (\sqrt{2} - 1)R = 0.414R
$$

4. **Cubic void:**
   Using the simple cubic geometry ($AB = a = 2R$ and $AC = \frac{\sqrt{3}a}{2} = R + r$):
   
$$
\frac{R + r}{R} = \sqrt{3} \implies r = (\sqrt{3} - 1)R = 0.732R
$$

---

### Example 2 (Medium): Ideal Cation Radius and Site Compatibility in $\text{A}^+\text{B}^-$
A solid $\text{A}^+\text{B}^-$ has a $\text{NaCl}$-type close-packed structure. If the anion $\text{B}^-$ has a radius of $250\text{ pm}$, what should be the ideal radius for the cation $\text{A}^+$? Can a cation $\text{C}^+$ having a radius of $180\text{ pm}$ be slipped into a tetrahedral site of the crystal $\text{A}^+\text{B}^-$? Give a reason for your answer.

**Idea / Strategy:** Identify the void occupied in a $\text{NaCl}$-type crystal (octahedral), use its limiting ratio ($0.414$) to find the ideal radius for $\text{A}^+$, and then compare $180\text{ pm}$ against the limiting tetrahedral void radius ($0.225R$).

**Solution:**
1. **Ideal radius for $\text{A}^+$ in the octahedral site:**
   In a $\text{NaCl}$-type crystal, each $\text{A}^+$ ion is surrounded by $6$ $\text{B}^-$ ions, so $\text{A}^+$ occupies an octahedral hole. The limiting radius ratio for an octahedral site is $0.414$:
   
$$
\frac{r_{\text{A}^+}}{r_{\text{B}^-}} = 0.414 \implies r_{\text{A}^+} = 0.414 \times 250\text{ pm} = 103.5\text{ pm}
$$

2. **Testing $\text{C}^+$ ($180\text{ pm}$) in a tetrahedral site:**
   The limiting radius ratio for a tetrahedral hole is $0.225$:
   
$$
r_{\text{ideal, tet}} = 0.225 \times R = 0.225 \times 250\text{ pm} = 56.25\text{ pm}
$$

   Since the radius of $\text{C}^+$ ($180\text{ pm}$) is much larger than the ideal tetrahedral void radius ($56.25\text{ pm}$), **we cannot slip cation $\text{C}^+$ into the tetrahedral site** without severely distorting the crystal.

---

### Example 3 (Medium): Calculating Carbon Radius in Diamond
In diamond, carbon atoms occupy FCC lattice points as well as alternate tetrahedral voids. If the edge length of the unit cell is $356\text{ pm}$, calculate the radius of a carbon atom.

**Idea / Strategy:** In diamond, a corner atom and the nearest tetrahedral-void atom touch along the body diagonal at a distance of $\frac{\sqrt{3}a}{4}$. Set this equal to $2r$.

**Solution:**
1. Relate the C–C bond distance $2r$ to the unit cell edge $a$:
   
$$
2r = \frac{\sqrt{3}a}{4} \implies r = \frac{\sqrt{3}a}{8}
$$

2. Substitute $a = 356\text{ pm}$ and $\sqrt{3} \approx 1.732$:
   
$$
r = \frac{1.732 \times 356\text{ pm}}{8} = 77.07\text{ pm}
$$

---

### Example 4 (JEE Level): Density of Simple Cubic Lattice with Interstitial Guest
An element $X$ (atomic weight $= 125\text{ g/mol}$) crystallizes in a simple cubic structure. If the diameter of the largest atom that can be placed in its void without disturbing the unit cell is $366\text{ pm}$, find the density of pure element $X$ in $\text{g/cm}^3$. (Given: $\sqrt{3} = 1.732$, $N_A = 6 \times 10^{23}\text{ mol}^{-1}$.)

**Idea / Strategy:** In a simple cubic unit cell ($Z = 1$), the host atoms touch along the edge ($2r = a$), and the largest guest atom (radius $R$) sits in the cubic void at the body center, touching the corner atoms along the body diagonal ($2r + 2R = \sqrt{3}a$). Solve for $a$, then compute $d = \frac{Z \cdot M}{N_A \cdot a^3}$.

**Solution:**
1. For the simple cubic host lattice of $X$ (radius $r$):
   
$$
2r = a
$$

2. The diameter of the largest guest atom is $2R = 366\text{ pm}$. Along the body diagonal:
   
$$
2r + 2R = \sqrt{3}a
$$

3. Substitute $2r = a$ and $2R = 366\text{ pm}$:
   
$$
a + 366 = \sqrt{3}a \implies a(\sqrt{3} - 1) = 366
$$

   
$$
a = \frac{366}{1.732 - 1} = \frac{366}{0.732} = 500\text{ pm} = 5 \times 10^{-8}\text{ cm}
$$

4. Compute the density with $Z = 1$ and $M = 125\text{ g/mol}$:
   
$$
d = \frac{Z \times M}{a^3 \cdot N_A} = \frac{1 \times 125}{(5 \times 10^{-8})^3 \times 6 \times 10^{23}} = \frac{125}{125 \times 10^{-24} \times 6 \times 10^{23}} = \frac{10}{6} = \frac{5}{3}\text{ g/cm}^3 \approx 1.67\text{ g/cm}^3
$$

---

## Common Mistakes and JEE Traps

1. **Calling $\text{CsCl}$ a "BCC" lattice:**
   - **Wrong:** "$\text{CsCl}$ has a BCC unit cell, so $Z = 2$."
   - **Right:** In BCC, all lattice points (corners and body center) are occupied by *identical* atoms. In $\text{CsCl}$, $\text{Cl}^-$ is at the corners and $\text{Cs}^+$ is at the center, so it is a **simple cubic** lattice with $Z = 1$ formula unit per unit cell.

2. **Confusing Fluorite ($\text{CaF}_2$) and Antifluorite ($\text{Li}_2\text{O}$) Coordination:**
   - **Wrong:** Assuming cations always occupy the voids and anions always form the CCP lattice.
   - **Right:** In **fluorite** ($\text{CaF}_2$), $\text{Ca}^{2+}$ forms the CCP lattice and $\text{F}^-$ fills all tetrahedral voids ($8:4$ coordination). In **antifluorite** ($\text{Li}_2\text{O}$), $\text{O}^{2-}$ forms the CCP lattice and $\text{Li}^+$ fills all tetrahedral voids ($4:8$ coordination).

3. **Using $Z = 4$ for Diamond:**
   - **Wrong:** Using $Z = 4$ because diamond is built on an FCC lattice.
   - **Right:** Diamond has $4$ carbon atoms from the FCC lattice **plus** $4$ carbon atoms inside alternate tetrahedral voids, giving $Z = 8$ and a low packing efficiency of $\frac{\sqrt{3}\pi}{16} \approx 34\%$.

4. **Using $\frac{a}{2} = r^+ + r^-$ for Tetrahedral-Void Crystals:**
   - **Wrong:** Applying $\frac{a}{2} = r^+ + r^-$ to $\text{ZnS}$ or $\text{CaF}_2$.
   - **Right:** $\frac{a}{2} = r^+ + r^-$ applies only when ions touch along the cube edge (**octahedral** voids, as in $\text{NaCl}$). For **tetrahedral** voids ($\text{ZnS}$, $\text{CaF}_2$, $\text{Li}_2\text{O}$), ions touch along one-fourth of the body diagonal: $r^+ + r^- = \frac{a\sqrt{3}}{4}$.

---

## Quick Check (Try It Yourself)

**1.** What is the coordination number and geometry of a cation if its radius ratio $r^+/r^-$ is $0.35$?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Coordination number $= 4$, **Tetrahedral** geometry.  
**Explanation:** The value $0.35$ falls in the range $0.225 - 0.414$, which corresponds to a tetrahedral void with $\text{CN} = 4$.

</details>

**2.** In a $\text{NaCl}$-type crystal, if the edge length $a$ is $500\text{ pm}$, what is the sum of the cation and anion radii ($r^+ + r^-$)?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $250\text{ pm}$.  
**Explanation:** In $\text{NaCl}$, ions touch along the edge of the unit cell, so $r^+ + r^- = \frac{a}{2} = \frac{500\text{ pm}}{2} = 250\text{ pm}$.

</details>

**3.** How many $\text{C}-\text{C}$ bonds are present per unit cell of diamond, and how many $\text{C}-\text{C}$ bonds are there per carbon atom?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $16$ $\text{C}-\text{C}$ bonds per unit cell, and $2$ $\text{C}-\text{C}$ bonds per carbon atom.  
**Explanation:** Each of the $4$ carbon atoms inside the alternate tetrahedral voids forms $4$ bonds ($4 \times 4 = 16$ bonds/cell). Since $Z = 8$ carbon atoms per unit cell, there are $\frac{16}{8} = 2$ bonds per carbon atom.

</details>

