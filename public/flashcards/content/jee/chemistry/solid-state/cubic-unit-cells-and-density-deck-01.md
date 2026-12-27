---
deckId: "jee-chemistry-solid-state-cubic-unit-cells-and-density-deck-01"
lessonId: "jee-chemistry-solid-state-cubic-unit-cells-and-density"
title: "Cubic Unit Cells, Packing Efficiency, and Crystal Density"
subject: "Chemistry"
chapter: "Solid State"
description: "Master SC, BCC, and FCC unit cells: effective particle counts, edge-radius geometry, packing efficiency derivations, nearest-neighbour shells, and crystal density calculations."
cardCount: 20
---

# Cubic Unit Cells, Packing Efficiency, and Crystal Density

Master SC, BCC, and FCC unit cells: effective particle counts, edge-radius geometry, packing efficiency derivations, nearest-neighbour shells, and crystal density calculations.

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** unit-cell, effective-particles
- **Source:** Core Building Blocks: Unit Cells, Coordination Number, and Packing Fraction

**Front:**
What defines a **cubic unit cell**, and how much does a particle at a corner, face centre, or body centre contribute to $Z$ (effective number of particles)?

**Hint:**
Think about how many adjacent unit cells share each type of position in a 3D cubic grid.

**Solution:**
**Answer:** A cubic unit cell is the smallest repeating portion of a crystal with $a = b = c$ and $\alpha = \beta = \gamma = 90^\circ$; particle contributions are $\frac{1}{8}$ (corner), $\frac{1}{2}$ (face centre), and $1$ (body centre).
- **Corner particle:** Shared among $8$ unit cells, so it contributes $\frac{1}{8}$ to one cell.
- **Face-centre particle:** Shared between $2$ unit cells, so it contributes $\frac{1}{2}$ to one cell.
- **Body-centre particle:** Lies completely inside $1$ unit cell, contributing $1$.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** coordination-number, nearest-neighbours
- **Source:** Core Building Blocks: Unit Cells, Coordination Number, and Packing Fraction

**Front:**
What is the **Coordination Number ($\text{CN}$)** of a particle in a crystalline solid?

**Hint:**
Focus on direct contact or shortest equidistant spacing around a single reference sphere.

**Solution:**
**Answer:** The number of nearest-neighbour particles directly touching (or equidistantly closest to) a given particle in the crystal.
- In a **simple cubic (SC)** lattice, $\text{CN} = 6$ (at distance $a$).
- In a **body-centred cubic (BCC)** lattice, $\text{CN} = 8$ (at distance $\frac{\sqrt{3}a}{2}$).
- In a **face-centred cubic (FCC)** lattice, $\text{CN} = 12$ (at distance $\frac{a}{\sqrt{2}}$).

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** packing-fraction, void-space
- **Source:** Core Building Blocks: Unit Cells, Coordination Number, and Packing Fraction

**Front:**
How are **Packing Fraction ($\text{P.F.}$)**, **Packing Efficiency**, and **Void Space** defined for a unit cell of edge length $a$?

**Hint:**
Compare the volume of $Z$ hard spheres of radius $r$ to the total volume of the cube.

**Solution:**
**Answer:** $\text{P.F.} = \frac{Z \times \frac{4}{3}\pi r^3}{a^3}$, packing efficiency is $\text{P.F.} \times 100\%$, and void space is $100\% - \text{packing efficiency}$.
- Atoms are modelled as **hard spheres** of volume $\frac{4}{3}\pi r^3$.
- The total volume of the cubic unit cell is $a^3$.
- Void space represents the empty fraction left inside the unit cell for guest atoms or ions.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** cube-geometry, diagonals
- **Source:** Essential Cube Geometry

**Front:**
For a cube of edge length $a$, what are the lengths of the **face diagonal** and the **cube (body) diagonal**?

**Hint:**
Apply the Pythagorean theorem first on a square face, then on a right triangle formed by an edge and a face diagonal.

**Solution:**
**Answer:** The face diagonal is $\sqrt{2}a$ and the cube (body) diagonal is $\sqrt{3}a$.
- **Face diagonal:** $\sqrt{a^2 + a^2} = \sqrt{2}a$.
- **Cube diagonal:** $\sqrt{a^2 + (\sqrt{2}a)^2} = \sqrt{3a^2} = \sqrt{3}a$.
- These two lengths determine where spheres touch in FCC (face diagonal) and BCC (cube diagonal).

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** simple-cubic, packing-efficiency
- **Source:** 1. Simple Cubic (SC) Unit Cell

**Front:**
For a **Simple Cubic (SC)** unit cell of edge length $a$ and atomic radius $r$, state $Z$, the $r$–$a$ relation, nearest-neighbour distance, $\text{CN}$, and packing efficiency.

**Hint:**
In SC, particles sit only at the 8 corners and touch directly along the cube edge.

**Solution:**
**Answer:** $Z = 1$, $r = \frac{a}{2}$, nearest-neighbour distance $= a$, $\text{CN} = 6$, and packing efficiency $= \frac{\pi}{6} \approx 52\%$ ($48\%$ void space).
- **Effective particles:** $Z = 8 \times \frac{1}{8} = 1$.
- **Edge contact:** $a = 2r \implies r = \frac{a}{2}$, leaving a large cubic void at the centre.
- **Packing fraction:** $\text{P.F.} = \frac{\pi}{6} \approx 0.52$, making SC the least space-efficient cubic lattice.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** bcc, edge-radius
- **Source:** 2. Body-Centred Cubic (BCC) Unit Cell

**Front:**
In a **Body-Centred Cubic (BCC)** unit cell, what are $Z$, the relation between $r$ and $a$, and the nearest-neighbour distance?

**Hint:**
Corner spheres do not touch along the edge; instead, they touch the central sphere along the body diagonal of length $\sqrt{3}a$.

**Solution:**
**Answer:** $Z = 2$, $4r = \sqrt{3}a \implies r = \frac{\sqrt{3}a}{4}$, and nearest-neighbour distance $= \frac{\sqrt{3}a}{2}$ ($\text{CN} = 8$).
- **Effective particles:** $Z = \left(8 \times \frac{1}{8}\right) + (1 \times 1) = 2$.
- **Body-diagonal contact:** Crossing the cube diagonal spans $r + 2r + r = 4r = \sqrt{3}a$.
- **Nearest neighbours:** The body-centre atom touches $8$ corner atoms at half the body diagonal, $\frac{\sqrt{3}a}{2}$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** fcc, ccp, edge-radius
- **Source:** 3. Face-Centred Cubic (FCC) / Cubic Close Packing (CCP)

**Front:**
In a **Face-Centred Cubic (FCC / CCP)** unit cell, what are $Z$, the relation between $r$ and $a$, and the nearest-neighbour distance?

**Hint:**
Spheres touch along the face diagonal of length $\sqrt{2}a$, passing through a corner, a face centre, and the opposite corner.

**Solution:**
**Answer:** $Z = 4$, $4r = \sqrt{2}a \implies r = \frac{a}{2\sqrt{2}}$, and nearest-neighbour distance $= \frac{a}{\sqrt{2}} = \frac{a\sqrt{2}}{2}$ ($\text{CN} = 12$).
- **Effective particles:** $Z = \left(8 \times \frac{1}{8}\right) + \left(6 \times \frac{1}{2}\right) = 1 + 3 = 4$.
- **Face-diagonal contact:** $4r = \sqrt{2}a \implies r = \frac{\sqrt{2}a}{4} = \frac{a}{2\sqrt{2}}$.
- **Nearest neighbours:** A corner atom and its adjacent face-centre atom are separated by $2r = \frac{a}{\sqrt{2}}$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** crystal-density, unit-conversion
- **Source:** Crystal Density Formula and Unit Conversions

**Front:**
Write the master **crystal density formula** in terms of $Z$, $M$, $N_A$, and $a$, along with the exact conversions from $\text{pm}$ and $\text{\AA}$ to $\text{cm}$.

**Hint:**
Density equals the mass of $Z$ particles divided by the unit cell volume $a^3$, with $a$ converted to $\text{cm}$ before cubing.

**Solution:**
**Answer:** $d = \frac{Z \times M}{N_A \times a^3}$, where $1\text{ pm} = 10^{-10}\text{ cm}$ and $1\text{ \AA} = 10^{-8}\text{ cm}$.
- **Mass of unit cell:** $Z \times \frac{M}{N_A}$, where $M$ is molar mass ($\text{g mol}^{-1}$) and $N_A \approx 6.023 \times 10^{23}\text{ mol}^{-1}$.
- **Unit conversions:** $1\text{ \AA} = 100\text{ pm}$; converting $a = x \times 10^{-8}\text{ cm}$ gives $a^3 = x^3 \times 10^{-24}\text{ cm}^3$.
- The $10^{-24}$ factor pairs cleanly with $N_A \approx 6 \times 10^{23}$ to leave $10^{-1}$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** bcc, packing-efficiency, derivation
- **Source:** Step-by-Step Derivation of Packing Efficiency (BCC)

**Front:**
Derive the exact **packing fraction** and **packing efficiency** of a **BCC** unit cell starting from $\text{P.F.} = \frac{Z \times \frac{4}{3}\pi r^3}{a^3}$.

**Hint:**
Substitute $Z = 2$ and $r = \frac{\sqrt{3}a}{4}$, then simplify the cubed radical.

**Solution:**
**Answer:** $\text{P.F.} = \frac{\sqrt{3}\pi}{8} \approx 0.68$, giving $68\%$ packing efficiency and $32\%$ void space.
- **Substitute $Z = 2$ and $r = \frac{\sqrt{3}a}{4}$:** $\text{P.F.} = \frac{2 \times \frac{4}{3}\pi \left(\frac{\sqrt{3}a}{4}\right)^3}{a^3}$.
- **Expand the cube:** $\left(\frac{\sqrt{3}a}{4}\right)^3 = \frac{3\sqrt{3}a^3}{64}$.
- **Simplify:** $\text{P.F.} = \frac{\frac{8}{3}\pi \cdot \frac{3\sqrt{3}a^3}{64}}{a^3} = \frac{8 \times 3\sqrt{3}\pi}{3 \times 64} = \frac{\sqrt{3}\pi}{8} \approx 0.68$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** fcc, packing-efficiency, derivation
- **Source:** Step-by-Step Derivation of Packing Efficiency (FCC)

**Front:**
Derive the exact **packing fraction** and **packing efficiency** of an **FCC (CCP)** unit cell starting from $\text{P.F.} = \frac{Z \times \frac{4}{3}\pi r^3}{a^3}$.

**Hint:**
Use $Z = 4$ and express $a$ in terms of $r$ via $a = 2\sqrt{2}r$.

**Solution:**
**Answer:** $\text{P.F.} = \frac{\pi}{3\sqrt{2}} \approx 0.74$, giving $74\%$ packing efficiency and $26\%$ void space.
- **Substitute $Z = 4$ and $a = 2\sqrt{2}r$:** $\text{P.F.} = \frac{4 \times \frac{4}{3}\pi r^3}{(2\sqrt{2}r)^3}$.
- **Expand the denominator:** $(2\sqrt{2}r)^3 = 8 \times 2\sqrt{2}\,r^3 = 16\sqrt{2}\,r^3$.
- **Simplify:** $\text{P.F.} = \frac{\frac{16}{3}\pi r^3}{16\sqrt{2}\,r^3} = \frac{\pi}{3\sqrt{2}} \approx 0.74$ (the maximum for identical hard spheres in 3D).

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** bcc, unit-cell-diagram
- **Source:** 2. Body-Centred Cubic (BCC) Unit Cell
- **Asset:** assets/bcc-unit-cell.webp

**Front:**
Inspect the unit cell diagram. Identify the lattice type, its effective particle count $Z$, and along which geometric line the spheres touch.

**Hint:**
Count the positions occupied besides the 8 corners and note which sphere pushes the corners apart.

**Solution:**
**Answer:** This is a **Body-Centred Cubic (BCC)** unit cell with $Z = 2$, where spheres touch along the **body (cube) diagonal**.
- **Occupied sites:** $8$ corners ($\frac{1}{8}$ each) plus $1$ full sphere at the body centre, giving $Z = 1 + 1 = 2$.
- **Contact geometry:** The central sphere pushes the corner spheres apart so they touch along the body diagonal ($4r = \sqrt{3}a$), not along the cube edges.

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** sc-vs-bcc-vs-fcc, packing-efficiency
- **Source:** Side-by-Side Comparison of Cubic Unit Cells

**Front:**
Compare **SC**, **BCC**, and **FCC** unit cells across $Z$, $\text{CN}$, packing efficiency, and void space.

**Hint:**
Order them from least tightly packed to most tightly packed ($52\% \to 68\% \to 74\%$).

**Solution:**
**Answer:** Packing efficiency and $\text{CN}$ increase from SC ($Z=1$, $\text{CN}=6$, $52\%$) to BCC ($Z=2$, $\text{CN}=8$, $68\%$) to FCC ($Z=4$, $\text{CN}=12$, $74\%$).
- **SC:** $Z = 1$, $\text{CN} = 6$, $52\%$ occupied ($48\%$ void space); spheres touch along cube edge.
- **BCC:** $Z = 2$, $\text{CN} = 8$, $68\%$ occupied ($32\%$ void space); spheres touch along body diagonal.
- **FCC / CCP:** $Z = 4$, $\text{CN} = 12$, $74\%$ occupied ($26\%$ void space); spheres touch along face diagonal.

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** nearest-neighbour-shells, sc-vs-bcc
- **Source:** Nearest-Neighbour Shells in Body-Centred Cubic

**Front:**
Compare the **1st, 2nd, and 3rd nearest-neighbour shells** (distance and neighbour count) in **SC** versus **BCC** lattices of edge length $a$.

**Hint:**
In BCC, the body-centre atom at $\frac{\sqrt{3}a}{2}$ is closer than the adjacent corner at $a$.

**Solution:**
**Answer:** SC has shells at $a$ ($6$), $\sqrt{2}a$ ($12$), and $\sqrt{3}a$ ($8$); BCC has shells at $\frac{\sqrt{3}a}{2}$ ($8$), $a$ ($6$), and $\sqrt{2}a$ ($12$).
- **1st nearest neighbours:** $a$ ($6$ neighbours) in SC vs. $\frac{\sqrt{3}a}{2} \approx 0.866a$ ($8$ neighbours) in BCC.
- **2nd nearest neighbours:** $\sqrt{2}a$ ($12$ neighbours) in SC vs. $a$ ($6$ neighbours) in BCC.
- **3rd nearest neighbours:** $\sqrt{3}a$ ($8$ neighbours) in SC vs. $\sqrt{2}a$ ($12$ neighbours) in BCC.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** jee-trap, nearest-neighbours, edge-radius
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why is it wrong to use $a = 2r$ or assume the 1st nearest-neighbour distance is $a$ in **BCC** and **FCC** lattices?

**Hint:**
Remember where spheres actually touch in BCC and FCC, and where adjacent corners at distance $a$ rank in the neighbour shells.

**Solution:**
**Answer:** Spheres touch along the cube edge ($a = 2r$) **only** in SC; in BCC and FCC, distance $a$ corresponds to the **2nd (next-nearest)** neighbours, not the 1st.
- **In BCC:** Spheres touch along the body diagonal ($4r = \sqrt{3}a$); 1st neighbours ($8$) are at $\frac{\sqrt{3}a}{2}$, while $a$ is the 2nd-nearest distance ($6$ neighbours).
- **In FCC:** Spheres touch along the face diagonal ($4r = \sqrt{2}a$); 1st neighbours are at $\frac{a}{\sqrt{2}}$, while adjacent corners at $a$ are the next-nearest neighbours.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** jee-trap, unit-conversion, ccp
- **Source:** Common Mistakes and JEE Traps

**Front:**
What are the two most common numerical traps when using $d = \frac{ZM}{N_A a^3}$ for a **CCP** crystal with edge length given in $\text{pm}$ or $\text{\AA}$?

**Hint:**
Check both the power-of-10 conversion to $\text{cm}$ and the effective particle count $Z$ for CCP vs. HCP.

**Solution:**
**Answer:** Failing to convert $\text{pm}$ ($10^{-10}\text{ cm}$) or $\text{\AA}$ ($10^{-8}\text{ cm}$) to $\text{cm}$ before cubing, and mistakenly using $Z = 6$ instead of $Z = 4$ for CCP.
- **Unit conversion trap:** $1\text{ pm} = 10^{-10}\text{ cm}$ (not $10^{-12}\text{ cm}$); always convert to $\text{cm}$ *before* computing $a^3$.
- **Lattice $Z$ trap:** **CCP** has an FCC unit cell, so $Z = 4$ (whereas HCP has $Z = 6$).

## Card 16
- **Type:** application
- **Difficulty:** easy
- **Tags:** bcc, atomic-radius, numerical
- **Source:** Quick Check (Try It Yourself)

**Front:**
A metal crystallises in a **BCC** lattice with edge length $a = 400\text{ pm}$. Calculate its atomic radius $r$ in $\text{pm}$.

**Hint:**
Use the BCC body-diagonal contact relation between $r$ and $a$.

**Solution:**
**Answer:** $r = 100\sqrt{3}\text{ pm} \approx 173.2\text{ pm}$.
- In BCC, atoms touch along the body diagonal: $4r = \sqrt{3}a$.
- Substitute $a = 400\text{ pm}$: $r = \frac{\sqrt{3} \times 400\text{ pm}}{4} = 100\sqrt{3}\text{ pm} \approx 173.2\text{ pm}$.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** crystal-density, fcc, numerical
- **Source:** Example 1: Finding Density from Edge Length and Atom Count (Easy)

**Front:**
An element crystallises in an **FCC** unit cell of edge length $200\text{ pm}$. If $200\text{ g}$ of this element contains $24 \times 10^{23}$ atoms, what is its density in $\text{g cm}^{-3}$?

**Hint:**
You do not need $M$ and $N_A$ separately; find the mass of one atom $m$ directly and use $d = \frac{Z \times m}{a^3}$.

**Solution:**
**Answer:** $d \approx 41.7\text{ g cm}^{-3}$.
- **Convert $a$ and find $V$:** $a = 200\text{ pm} = 2 \times 10^{-8}\text{ cm} \implies V = a^3 = 8 \times 10^{-24}\text{ cm}^3$, with $Z = 4$ for FCC.
- **Mass of one atom:** $m = \frac{200\text{ g}}{24 \times 10^{23}}$.
- **Compute density:** $d = \frac{4 \times 200}{(8 \times 10^{-24})(24 \times 10^{23})} = \frac{800}{19.2} \approx 41.7\text{ g cm}^{-3}$.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** crystal-density, lattice-identification, numerical
- **Source:** Example 2: Identifying the Lattice Type from Density (Medium)

**Front:**
$\text{KBr}$ has a density of $2.75\text{ g cm}^{-3}$ and a cubic unit cell edge length of $654\text{ pm}$. Determine $Z$ and its cubic lattice type. ($\text{K} = 39$, $\text{Br} = 80$, $N_A = 6.023 \times 10^{23}\text{ mol}^{-1}$.)

**Hint:**
Rearrange $d = \frac{ZM}{N_A a^3}$ to solve for $Z$ after converting $654\text{ pm}$ to $\text{cm}$.

**Solution:**
**Answer:** $Z \approx 3.9 \approx 4$, so $\text{KBr}$ has a **face-centred cubic (FCC)** structure.
- **Edge length & molar mass:** $a = 654\text{ pm} = 6.54 \times 10^{-8}\text{ cm}$, and $M = 39 + 80 = 119\text{ g mol}^{-1}$.
- **Solve for $Z$:** $Z = \frac{2.75 \times (6.54 \times 10^{-8})^3 \times 6.023 \times 10^{23}}{119} = 3.9 \approx 4$.
- Since there are $4$ formula units per unit cell, the lattice is FCC.

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** simple-cubic, cubic-void, jee-level
- **Source:** Example 4: Simple Cubic Lattice with a Guest Atom in the Cubic Void (JEE Level)

**Front:**
Element $X$ (atomic weight $= 125$) forms a **simple cubic** lattice. If the largest guest atom that fits in its cubic void without disturbing the cell has diameter $366\text{ pm}$, find the density of pure $X$ in $\text{g cm}^{-3}$. ($\sqrt{3} = 1.732$, $N_A = 6 \times 10^{23}\text{ mol}^{-1}$.)

**Hint:**
Along the body diagonal of the SC cell, the guest atom touches the corner atoms, giving $2r + 2R = \sqrt{3}a$, while $2r = a$.

**Solution:**
**Answer:** $d = \frac{5}{3}\text{ g cm}^{-3} \approx 1.67\text{ g cm}^{-3}$.
- **Find edge length $a$:** With $2r = a$ and $2R = 366\text{ pm}$, $a + 366 = \sqrt{3}a \implies 366 = 0.732a \implies a = 500\text{ pm} = 5 \times 10^{-8}\text{ cm}$.
- **Compute density ($Z = 1$):** $d = \frac{1 \times 125}{(5 \times 10^{-8})^3 \times 6 \times 10^{23}} = \frac{125}{125 \times 10^{-24} \times 6 \times 10^{23}} = \frac{10}{6} \approx 1.67\text{ g cm}^{-3}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** fcc, crystal-density, void-space, quiz
- **Source:** Quick Check (Try It Yourself)

**Front:**
An element ($M = 50\text{ g mol}^{-1}$) crystallises in an **FCC** lattice with edge length $a = 500\text{ pm}$. Taking $N_A = 6 \times 10^{23}\text{ mol}^{-1}$, what are its density and percentage of empty (void) space?
- **A)** $1.33\text{ g cm}^{-3}$, $32\%$ void space
- **B)** $2.67\text{ g cm}^{-3}$, $26\%$ void space
- **C)** $2.67\text{ g cm}^{-3}$, $48\%$ void space
- **D)** $5.33\text{ g cm}^{-3}$, $26\%$ void space

**Hint:**
Use $Z = 4$ and $a = 5 \times 10^{-8}\text{ cm}$ in the density equation, and subtract FCC's packing efficiency from $100\%$.

**Solution:**
**Answer:** **B)** $2.67\text{ g cm}^{-3}$, $26\%$ void space.
- **Volume:** $a = 500\text{ pm} = 5 \times 10^{-8}\text{ cm} \implies a^3 = 125 \times 10^{-24}\text{ cm}^3$.
- **Density ($Z = 4$):** $d = \frac{4 \times 50}{6 \times 10^{23} \times 125 \times 10^{-24}} = \frac{200}{75} = \frac{8}{3}\text{ g cm}^{-3} \approx 2.67\text{ g cm}^{-3}$.
- **Void space:** Since FCC has $74\%$ packing efficiency, empty space is $100\% - 74\% = 26\%$.
