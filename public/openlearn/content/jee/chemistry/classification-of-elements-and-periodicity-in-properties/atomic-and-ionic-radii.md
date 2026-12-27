## Introduction

Imagine trying to measure the size of a spinning ceiling fan while it is switched on. You cannot walk up to a single blade and lay a ruler against it instead, you see a blurred circular boundary, and the easiest way to measure its radius is to place two identical fans side by side until their blurs just touch and measure the distance between their centers. Atoms behave much the same way. An atom does not have a hard, sharp outer wall; its electrons form a fuzzy probability cloud around the nucleus. Because we cannot isolate a single atom and measure its edge directly, chemists measure the **internuclear distance** between two neighboring atoms using **X-ray crystallography** or **spectroscopic methods**, and define the atomic radius as half of that distance.

Understanding atomic and ionic radii is the foundation of chemical periodicity. Almost every other periodic property how tightly an atom holds its electrons (ionization energy), how strongly it attracts shared electrons (electronegativity), how tightly ions pack in a crystal, and even why certain heavy elements like zirconium and hafnium behave like chemical twins comes directly down to atomic size.

**Prerequisites:** To get the most out of this lesson, you should be familiar with basic atomic structure (protons, electrons, and shells $n = 1, 2, 3, \dots$), the layout of the modern periodic table (periods, groups, and $s$-, $p$-, $d$-, and $f$-blocks), and the concept of electronegativity.

---

## What Is Atomic Radius and How Is It Measured?

At the simplest level, the **atomic radius** is the distance from the center of the nucleus to the outermost electron shell. Experimentally, we determine the **internuclear distance** (or bond length) between two adjacent atoms using X-ray diffraction or spectroscopic techniques, and take half of that value:

$$
r_{\text{atomic}} = \frac{\text{Internuclear distance}}{2}
$$

However, two atoms do not always sit at the same distance from each other. Depending on whether they are sharing electrons in a covalent bond, sitting side by side in a metal crystal, or merely touching via weak intermolecular forces, the measured internuclear distance changes. For this reason, chemists classify atomic size into **four distinct types of radii**:

1. **Covalent radius** (for non-metals joined by a covalent bond)
2. **Ionic radius** (for positively or negatively charged ions)
3. **Metallic radius** (for metal atoms in a metallic lattice)
4. **Van der Waals radius** (for non-bonded atoms, such as noble gases or adjacent molecules)

For convenience, when people refer simply to the "atomic radius" of an element, they mean its **covalent radius** if it is a non-metal, and its **metallic radius** if it is a metal.

---

## The Four Types of Radii

### 1. Covalent Radius (Single Bonded Covalent Radius, SBCR)

When two non-metal atoms form a covalent bond, their atomic orbitals **overlap**. Because the electron clouds interpenetrate, the nuclei are pulled closer together than in any other type of solid-state contact, making the internuclear distance the **minimum** possible.

For a homonuclear diatomic molecule $A_2$ ($A\text{–}A$) joined by a single covalent bond, the bond length $d_{A-A}$ is simply twice the covalent radius $r_A$:

$$
d_{A-A} = r_A + r_A = 2r_A \implies r_A = \frac{d_{A-A}}{2}
$$

For example, in a $\text{Cl}_2$ molecule, the measured internuclear distance is $1.98\text{ \AA}$, so the single bonded covalent radius (SBCR) of chlorine is:

$$
r_{\text{Cl}} = \frac{1.98\text{ \AA}}{2} = 0.99\text{ \AA}
$$

Similarly, the SBCR values of $\text{O}$, $\text{N}$, and $\text{C}$ are determined from single-bonded molecules such as $\text{H}_2\text{O}_2$, $\text{N}_2\text{H}_4$, and $\text{C}_2\text{H}_6$, respectively.

What if the two bonded atoms are different ($A\text{–}B$)? There are two cases depending on their electronegativity difference $\Delta\text{EN} = |\chi_A - \chi_B|$.

#### Case I: Heteroatomic Molecule with Zero Electronegativity Difference

When atoms $A$ and $B$ have virtually the same electronegativity ($\Delta\text{EN} \approx 0$), there is no extra ionic attraction pulling the nuclei closer, so the bond length is simply the sum of their covalent radii:

$$
d_{A-B} = r_A + r_B
$$

For instance, in $\text{C–I}$, both carbon and iodine have an electronegativity of approximately $2.5$. Given $d_{\text{C–I}} = 2.13\text{ \AA}$ and $r_{\text{C}} = 0.77\text{ \AA}$, we get:

$$
r_{\text{I}} = d_{\text{C–I}} - r_{\text{C}} = 2.13\text{ \AA} - 0.77\text{ \AA} = 1.36\text{ \AA}
$$

#### Case II: Heteroatomic Molecule with Significant Electronegativity Difference (Schomaker and Stevenson Law)

When $\chi_A$ and $\chi_B$ differ significantly, the more electronegative atom pulls shared electron density toward itself, creating partial opposite charges ($\delta+$ and $\delta-$) on the two atoms. This extra electrostatic attraction shortens the bond length below $r_A + r_B$. **Schomaker and Stevenson** quantified this shortening as:

$$
d_{A-B} = r_A + r_B - 0.09(\chi_A - \chi_B)
$$

where $\chi_A$ is the electronegativity of the more electronegative atom $A$ and $\chi_B$ is the electronegativity of $B$ (in $\text{\AA}$).

---

### 2. Ionic Radius: Cations, Anions, and Isoelectronic Series

When a neutral atom gains or loses electrons, its size changes dramatically because the balance between nuclear pull and electron-electron repulsion shifts.

![Comparison of neutral atomic radii with their corresponding cation and anion radii in picometers](content/jee/chemistry/s-block-elements/assets/atomic-ionic-radii.webp)
*Figure: Neutral atoms compared with their cations (smaller) and anions (larger).*

#### Cationic Radius

When a neutral atom loses one or more electrons, it becomes a **cation** (positively charged ion). A cation is always **smaller** than its parent neutral atom:

$$
\text{Cationic radius} < \text{Atomic radius}
$$

Two effects cause this shrinkage:
- The number of protons stays the same while the number of electrons drops, so the **effective nuclear charge ($Z_{\text{eff}}$)** per electron increases, pulling the remaining electrons closer to the nucleus.
- Often, losing all valence electrons removes the outermost shell entirely, making the inner (penultimate) shell the new outermost shell.

As the magnitude of positive charge increases, $Z_{\text{eff}}$ increases and the cation shrinks further:
- $\text{Fe} > \text{Fe}^{2+} > \text{Fe}^{3+}$
- $\text{Pb}^{2+} > \text{Pb}^{4+}$
- $\text{Mn} > \text{Mn}^{2+} > \text{Mn}^{3+} > \text{Mn}^{4+} > \text{Mn}^{5+} > \text{Mn}^{6+} > \text{Mn}^{7+}$

#### Anionic Radius

When a neutral atom gains one or more electrons, it becomes an **anion** (negatively charged ion). An anion is always **larger** than its parent neutral atom:

$$
\text{Anionic radius} > \text{Atomic radius}
$$

Why? In an anion, there are more electrons than protons, so $Z_{\text{eff}}$ decreases. At the same time, inter-electronic repulsion and the screening effect increase, pushing the electron cloud outward.

For example, fluorine ($Z = 9$) has $9$ protons and $9$ electrons ($Z/e = 9/9 = 1.0$), whereas $\text{F}^-$ has $9$ protons and $10$ electrons ($Z/e = 9/10 = 0.9$). Because $Z_{\text{eff}}$ is lower in $\text{F}^-$, $\text{F}^- > \text{F}$. Likewise, for oxygen ions: $\text{O} < \text{O}^- < \text{O}^{2-}$.

For any single element, the size order is always:

$$
\text{Cationic radius} < \text{Atomic radius} < \text{Anionic radius}
$$

#### Isoelectronic Series

Species that have the **same number of electrons** but **different nuclear charges ($Z$)** form an **isoelectronic series**. Since the electron count (and therefore shell structure) is identical across the series, a higher nuclear charge $Z$ pulls the electron cloud more tightly:

$$
\text{Radius} \propto \frac{1}{Z} \quad \text{(for isoelectronic species)}
$$

Consider the $18$-electron series:

| Species | $\text{S}^{2-}$ | $\text{Cl}^-$ | $\text{K}^+$ | $\text{Ca}^{2+}$ |
| :--- | :---: | :---: | :---: | :---: |
| Nuclear charge ($Z$) | $16$ | $17$ | $19$ | $20$ |
| Number of electrons ($e^-$) | $18$ | $18$ | $18$ | $18$ |

As $Z$ increases from $16$ to $20$, the radius decreases steadily:

$$
\text{S}^{2-} > \text{Cl}^- > \text{K}^+ > \text{Ca}^{2+}
$$

Similarly, for the $10$-electron isoelectronic series:

$$
\text{N}^{3-} > \text{O}^{2-} > \text{F}^- > \text{Na}^+ > \text{Mg}^{2+} > \text{Al}^{3+}
$$

---

### 3. Metallic Radius

The **metallic radius** is half the internuclear distance between two adjacent metal atoms in a solid crystalline lattice. Unlike covalent bonding, there is **no orbital overlap** between neighboring atoms they behave like spheres packed side by side. Therefore:

$$
\text{Metallic radius} > \text{Covalent radius}
$$

For example, in solid copper, the distance between two adjacent $\text{Cu}$ nuclei is $2.56\text{ \AA}$, giving a metallic radius of:

$$
r_{\text{Cu}} = \frac{2.56\text{ \AA}}{2} = 1.28\text{ \AA}
$$

Metallic radius is directly tied to **crystal packing and bond strength**:
- **Larger metallic radius** $\to$ looser crystal packing $\to$ weaker metallic bond strength.
- **Smaller metallic radius** $\to$ tighter crystal packing (such as face-centered cubic, FCC) $\to$ higher metallic bond strength.

---

### 4. Van der Waals Radius

Non-bonded atoms such as noble gas atoms or neighboring molecules in a molecular solid experience weak attractive forces (Van der Waals forces) that bring them near each other without forming a chemical bond. The **Van der Waals radius (VWR)** is half the internuclear distance between two adjacent non-bonded atoms in the solid state.

- Noble gases do not form covalent or metallic bonds in their elemental state, so they have **only** a Van der Waals radius.
- Molecular non-metals (like $\text{Cl}_2$) have **both** a covalent radius (within a molecule) and a Van der Waals radius (between two neighboring molecules). For $\text{Cl}_2$:
  - Covalent radius $= 0.99\text{ \AA}$
  - Van der Waals radius $= 1.80\text{ \AA}$

Notice that the Van der Waals radius is roughly twice the covalent radius, and across the three neutral-atom radius types, the universal hierarchy is:

$$
\text{Van der Waals radius} > \text{Metallic radius} > \text{Covalent radius}
$$

In noble gases, Van der Waals forces increase with atomic or molecular weight. Across a period (left to right), VWR decreases, and down a group (top to bottom), VWR increases.

| Radius Type | Where It Applies | Orbital Overlap? | Relative Size | Key Example |
| :--- | :--- | :---: | :---: | :--- |
| **Covalent (SBCR)** | Singly bonded non-metals | Yes (maximum) | Smallest | $\text{Cl}$ in $\text{Cl}_2$: $0.99\text{ \AA}$ |
| **Metallic** | Metal atoms in a crystal lattice | No | Medium | $\text{Cu}$: $1.28\text{ \AA}$ |
| **Van der Waals** | Non-bonded atoms / noble gases | No (weak attraction) | Largest | $\text{Cl}$ in $\text{Cl}_2$: $1.80\text{ \AA}$ |

---

## Factors Affecting Atomic Size

Before looking at periodic trends, it helps to see the five physical levers that control how big or small an atom or ion is. Think of it as a tug-of-war between the nucleus pulling electrons inward and inner electrons/shells pushing them outward.

1. **Effective Nuclear Charge ($Z_{\text{eff}}$):** Defined as $Z_{\text{eff}} = Z - \sigma$, where $Z$ is the atomic number and $\sigma$ is the screening constant. Higher $Z_{\text{eff}}$ pulls valence electrons closer, so **atomic size decreases as $Z_{\text{eff}}$ increases** (e.g., $\text{Li} > \text{Be} > \text{B} > \text{C} > \text{N} > \text{O} > \text{F}$).
2. **Number of Shells ($n$):** Adding a new principal shell places electrons much farther from the nucleus, so **atomic size increases as the number of shells increases** (e.g., $\text{Li} < \text{Na} < \text{K} < \text{Rb} < \text{Cs}$).
3. **Screening / Shielding Effect ($\sigma$):** Inner-shell electrons repel outer-shell electrons, reducing the nuclear pull they feel. Lower screening allows stronger pull, so **atomic size decreases as screening decreases** (or increases when screening increases). Within the same shell, shielding power follows $s > p > d > f$ due to penetration.
4. **Magnitude of Charge:** Higher positive charge increases $Z_{\text{eff}}$ and shrinks the ion ($\text{Mn} > \text{Mn}^{2+} > \text{Mn}^{3+} > \text{Mn}^{4+}$); higher negative charge lowers $Z_{\text{eff}}$ and expands the ion ($\text{O} < \text{O}^- < \text{O}^{2-}$).
5. **Bond Order:** Multiple bonds pull two bonded nuclei closer together through greater orbital overlap, so **bond length / covalent size decreases as bond order increases** (e.g., $\text{N–N} > \text{–N=N–} > \text{N}\equiv\text{N}$).

```mermaid
flowchart TD
    A["What determines atomic/ionic size?"] --> B["Pull Inward: Z_eff = Z - sigma"]
    A --> C["Push Outward: Shells (n) & Screening (sigma)"]
    B --> D["Higher Z_eff or +ve charge -> Smaller radius"]
    B --> E["Higher Bond Order -> Shorter bond / Smaller radius"]
    C --> F["More shells (n) -> Larger radius"]
    C --> G["Poor shielding (d or f) -> Smaller-than-expected radius"]
```

---

## Periodic Trends in Atomic Radius

![Plot of empirical atomic radius versus atomic number showing periodic peaks and troughs](content/jee/chemistry/s-block-elements/assets/atomic-radius-trends-svg.webp)
*Figure: Empirical atomic radius plotted against atomic number across periods and groups.*

### Across a Period (Left to Right)

Moving across a period, electrons are added to the **same** outermost shell while protons are added to the nucleus. Because valence electrons in the same shell shield each other poorly ($\sigma = 0.35$ per $ns$/$np$ electron), $Z_{\text{eff}}$ rises steadily from left to right and atomic radius **decreases**:

$$
\text{Li} > \text{Be} > \text{B} > \text{C} > \text{N} > \text{O} > \text{F}
$$

**Crucial Exception   Noble Gases:** When we include the noble gas at the end of the period (such as $\text{Ne}$), we are comparing its **Van der Waals radius** (non-bonded) against the **covalent radii** of the preceding elements. Because $\text{VWR} \gg \text{Covalent R}$, the noble gas is the **largest** element in its period:

$$
\text{Ne} > \text{Li} > \text{Be} > \text{B} > \text{C} > \text{N} > \text{O} > \text{F}
$$

#### Transition Series Exception ($3d$ Series: ${}_{21}\text{Sc}$ to ${}_{30}\text{Zn}$)

In the first transition series, $Z_{\text{eff}}$ increases continuously, yet atomic size does **not** decrease smoothly across all ten elements. Instead, it splits into three distinct zones:

- **${}_{21}\text{Sc}$ to ${}_{26}\text{Fe}$ (Size decreases):** Nuclear charge dominates over the screening effect of added $3d$ electrons.
- **${}_{26}\text{Fe}$ to ${}_{28}\text{Ni}$ (Size stays almost constant):** Nuclear charge and screening effect nearly balance each other ($\text{Fe} \ge \text{Co} \approx \text{Ni}$).
- **${}_{28}\text{Ni}$ to ${}_{30}\text{Zn}$ (Size increases):** As the $3d$ subshell fills up, electron-electron repulsion (screening effect) outweighs the increase in nuclear charge ($\text{Ni} < \text{Cu} < \text{Zn}$).

---

### Down a Group (Top to Bottom)

Moving down a group, the number of shells ($n$) increases by one at each step while $Z_{\text{eff}}$ remains nearly constant. Adding a new shell outweighs the extra nuclear charge, so atomic radius **increases** down a group:

$$
\text{Li} < \text{Na} < \text{K} < \text{Rb} < \text{Cs}
$$

### Exceptions Down a Group: Scandide and Lanthanide Contractions

Two famous exceptions break the smooth increase down a group:

![Diagram illustrating d-block contraction affecting post-transition main-group elements such as gallium](assets/d-block-contraction.webp)
*Figure: Effect of d-block (scandide) contraction on atomic radii down Group 13 and neighboring main groups.*

1. **Boron Family ($\text{Al} > \text{Ga}$)   $d$-Contraction (Scandide Contraction):**
   Moving from $\text{Al}$ ($1.43\text{ \AA}$) to $\text{Ga}$ ($1.35\text{ \AA}$), we expect $\text{Ga}$ to be larger because it has an extra shell ($n = 4$ vs $n = 3$). However, $10$ electrons are filled into the $3d$ subshell right before $\text{Ga}$. Because $d$-electrons have poor shielding power, $Z_{\text{eff}}$ jumps significantly, pulling the $4p$ valence electron inward and making $\text{Ga}$ smaller than $\text{Al}$.

2. **Transition Elements ($3d < 4d \approx 5d$, except Group IIIB):**
   Going from the $3d$ series to the $4d$ series, atomic radii increase normally because of the extra shell (e.g., $\text{Ti} < \text{Zr}$, $\text{Sc} < \text{Y}$). However, going from the $4d$ series to the $5d$ series, atomic radii remain **almost identical** (for example, $\text{Zr} \approx \text{Hf}$) due to **lanthanide contraction**. The only exception is **Group IIIB**, where $\text{La}$ comes *before* the lanthanides, so the normal trend holds: $\text{Sc} < \text{Y} < \text{La}$.

---

## Lanthanide Contraction Mechanism

Why do $5d$ elements like hafnium ($\text{Hf}$) end up almost the exact same size as $4d$ elements like zirconium ($\text{Zr}$), even though $\text{Hf}$ has an entire extra electron shell?

The outermost electronic configuration of inner transition elements (lanthanides) is:

$$
(n-2)f^{1-14}(n-1)s^2p^6d^{0-1}ns^2 \quad (n = 6 \text{ or } 7)
$$

After Lanthanum ($\text{La}$), $14$ electrons are added one by one into the deep-seated $(n-2)f$ ($4f$) subshell before the $5d$ subshell continues filling. Because $f$-orbitals have a very **diffused structure**, their mutual screening effect is extremely poor.

From the $5\text{th}$ period to the $6\text{th}$ period, the nuclear charge increases by $+32$ protons. Since the $14$ added $4f$ electrons provide very little shielding against this rising nuclear pull, the outermost electrons are attracted much more strongly toward the nucleus. This steady shrinkage across the lanthanide series regular in lanthanide ions, though slightly less regular in neutral atoms is called **lanthanide contraction**. It completely cancels out the size increase expected from adding the $6\text{th}$ shell, leaving $4d$ and $5d$ transition metals (such as $\text{Zr}$ and $\text{Hf}$) with nearly equal radii.

---

## Group-Wise Graphical Trends and Key Radius Orders

Below are the covalent/metallic radii (in $\text{\AA}$) across main-group families, showing the steady rise down every group and the sharp dip at $\text{Ga}$ in the Boron family:

| Group / Family | Elements and Radii (in $\text{\AA}$) | Trend |
| :--- | :--- | :--- |
| **Alkali Metals (IA)** | $\text{Li} (1.23) < \text{Na} (1.57) < \text{K} (2.03) < \text{Rb} (2.16) < \text{Cs} (2.35)$ | Steady increase |
| **Alkaline Earths (IIA)** | $\text{Be} (0.89) < \text{Mg} (1.36) < \text{Ca} (1.74) < \text{Sr} (1.91) < \text{Ba} (1.98)$ | Steady increase |
| **Boron Family (IIIA)** | $\text{B} (0.80) < \text{Al} (1.43) > \text{Ga} (1.35) < \text{In} (1.67) < \text{Tl} (1.70)$ | Dip at $\text{Ga}$ ($d$-contraction) |
| **Carbon Family (IVA)** | $\text{C} (0.77) < \text{Si} (1.17) < \text{Ge} (1.22) < \text{Sn} (1.41) < \text{Pb} (1.44)$ | Steady increase |
| **Nitrogen Family (VA)** | $\text{N} (0.74) < \text{P} (1.10) < \text{As} (1.21) < \text{Sb} (1.41) < \text{Bi} (1.52)$ | Steady increase |
| **Chalcogens (VIA)** | $\text{O} (0.66) < \text{S} (1.04) < \text{Se} (1.14) < \text{Te} (1.37)$ | Steady increase |
| **Halogens (VIIA)** | $\text{F} (0.64) < \text{Cl} (0.99) < \text{Br} (1.14) < \text{I} (1.33)$ | Steady increase |

**Important Radius Orders to Remember:**
- Same element ions: $\text{H}^+ < \text{H} < \text{H}^-$, $\text{I}^+ < \text{I} < \text{I}^-$
- Mixed Period 2 & 3 comparisons: $\text{Ar} > \text{Na} > \text{Cl}$, $\text{Na}^+ < \text{Ne} < \text{F}^-$, $\text{Be} < \text{Li} < \text{Na}$
- $3d$ series & coinage metals: $\text{Ni} < \text{Cu} < \text{Zn}$, $\text{Sc} > \text{Ti} > \text{V} > \text{Cr} < \text{Mn} > \text{Fe}$, $\text{Fe} \ge \text{Co} \approx \text{Ni}$, $\text{Cu} < \text{Au} < \text{Ag}$
- Down $d$-block groups: $\text{Sc} < \text{Y} < \text{La}$, $\text{Ti} < \text{Zr} \approx \text{Hf}$

---

## Progressive Worked Examples

### Example 1: Calculating Bond Length with the Schomaker–Stevenson Law

**Question:** The bond length of $\text{F}_2$ is $1.44\text{ \AA}$ and that of $\text{H}_2$ is $0.74\text{ \AA}$. Find the bond length of $\text{H–F}$, given that the electronegativity of $\text{F}$ is $4.0$ and that of $\text{H}$ is $2.1$.

**Idea / Strategy:** First find the single bonded covalent radius of each homonuclear atom ($r = d/2$). Because $\text{H}$ and $\text{F}$ have a large electronegativity difference ($\Delta\text{EN} = 4.0 - 2.1 = 1.9$), apply the Schomaker–Stevenson equation to account for bond shortening.

**Step 1   Find individual covalent radii:**

$$
r_{\text{F}} = \frac{1.44\text{ \AA}}{2} = 0.72\text{ \AA}
$$

$$
r_{\text{H}} = \frac{0.74\text{ \AA}}{2} = 0.37\text{ \AA}
$$

**Step 2   Apply the Schomaker and Stevenson law:**

$$
d_{\text{H–F}} = r_{\text{F}} + r_{\text{H}} - 0.09(\chi_{\text{F}} - \chi_{\text{H}})
$$

$$
d_{\text{H–F}} = 0.72 + 0.37 - 0.09(4.0 - 2.1)
$$

$$
d_{\text{H–F}} = 1.09 - (0.09 \times 1.9) = 1.09 - 0.171 = 0.919\text{ \AA}
$$

---

### Example 2: Finding the Smallest Species in Mixed Sets

**Question:** From each of the following sets, identify the species with the **least** radius:
(a) $\text{O}^{2-}, \text{F}^-, \text{Na}^+$
(b) $\text{Ni}, \text{Cu}, \text{Zn}$
(c) $\text{Li}, \text{Be}, \text{Mg}$
(d) $\text{He}, \text{Li}^+, \text{H}^-$

**Idea / Strategy:** Check whether each set is isoelectronic (compare $Z$), part of the $3d$ transition series (check screening vs nuclear charge), or spans periods/groups (compare shells and $Z_{\text{eff}}$).

- **(a) $\text{O}^{2-}, \text{F}^-, \text{Na}^+$:** All three are $10$-electron isoelectronic species. Higher nuclear charge $Z$ gives a smaller radius ($\text{O}^{2-} > \text{F}^- > \text{Na}^+$). Smallest: **$\text{Na}^+$**.
- **(b) $\text{Ni}, \text{Cu}, \text{Zn}$:** At the end of the $3d$ series, screening by filled $3d$ electrons outweighs nuclear charge, so size increases from $\text{Ni}$ to $\text{Zn}$ ($\text{Ni} < \text{Cu} < \text{Zn}$). Smallest: **$\text{Ni}$**.
- **(c) $\text{Li}, \text{Be}, \text{Mg}$:** Across Period 2, $\text{Be} < \text{Li}$. Down Group IA, $\text{Li} < \text{Na}$, and $\text{Mg}$ ($n=3$) is larger than $\text{Be}$ ($n=2$). Smallest: **$\text{Be}$**.
- **(d) $\text{He}, \text{Li}^+, \text{H}^-$:** All three are $2$-electron isoelectronic species ($Z = 2, 3, 1$). Higher $Z$ gives a smaller radius ($\text{Li}^+ < \text{He} < \text{H}^-$). Smallest: **$\text{Li}^+$**.

---

### Example 3: Relating Ionic Radii Back to Parent Atomic Radii

**Question:** If the ionic radii of $\text{K}^+$ and $\text{F}^-$ are nearly the same (about $1.34\text{ \AA}$), what are the likely atomic radii of neutral $\text{K}$ and $\text{F}$?

**Idea / Strategy:** Remember the fundamental rule for any single element: a cation is smaller than its neutral atom ($\text{K}^+ < \text{K}$), and an anion is larger than its neutral atom ($\text{F}^- > \text{F}$).

- For potassium: $r_{\text{K}} > r_{\text{K}^+} \implies r_{\text{K}} > 1.34\text{ \AA}$ (specifically $1.96\text{ \AA}$).
- For fluorine: $r_{\text{F}} < r_{\text{F}^-} \implies r_{\text{F}} < 1.34\text{ \AA}$ (specifically $0.72\text{ \AA}$).

Therefore, the atomic radii of $\text{K}$ and $\text{F}$ are **$1.96\text{ \AA}$ and $0.72\text{ \AA}$**, respectively.

---

## Quick Formula Summary

| Quantity | Formula / Relation | Meaning & Units |
| :--- | :--- | :--- |
| **Effective Nuclear Charge** | $Z_{\text{eff}} = Z - \sigma$ | Net nuclear pull felt by valence $e^-$; $Z$ = atomic number, $\sigma$ = screening constant |
| **Atomic Radius (General)** | $r = \frac{d}{2}$ | Half the internuclear distance $d$ ($\text{\AA}$ or $\text{pm}$) |
| **Homonuclear SBCR** | $r_A = \frac{d_{A-A}}{2}$ | Single-bonded covalent radius from homonuclear bond length ($\text{\AA}$) |
| **Heteronuclear ($\Delta\text{EN} \approx 0$)** | $d_{A-B} = r_A + r_B$ | Sum of covalent radii when electronegativities match ($\text{\AA}$) |
| **Schomaker–Stevenson Law** | $d_{A-B} = r_A + r_B - 0.09(\chi_A - \chi_B)$ | Bond length with $\Delta\text{EN} > 0$; $\chi_A > \chi_B$ ($\text{\AA}$) |
| **Isoelectronic Size Order** | $r \propto \frac{1}{Z}$ | Radius decreases as nuclear charge $Z$ increases for fixed $e^-$ count |
| **Neutral Radius Hierarchy** | $\text{VWR} > \text{Metallic R} > \text{Covalent R}$ | Van der Waals $>$ Metallic $>$ Covalent for comparable atoms |
| **Same-Element Ion Order** | $r_{\text{cation}} < r_{\text{atom}} < r_{\text{anion}}$ | Losing $e^-$ shrinks size; gaining $e^-$ expands size |

---

## Common Mistakes and JEE Traps

1. **Trap: Assuming Noble Gases Are the Smallest in Their Period**
   - **Wrong:** "Size decreases left to right, so $\text{F} > \text{Ne}$."
   - **Right:** Noble gases use **Van der Waals radii** rather than covalent radii, making $\text{Ne}$ the **largest** element in Period 2 ($\text{Ne} > \text{Li} > \dots > \text{F}$).

2. **Trap: Assuming Radius Increases Smoothly Down Group IIIA**
   - **Wrong:** "$\text{Ga}$ is below $\text{Al}$, so $\text{Ga} > \text{Al}$."
   - **Right:** Due to **$d$-contraction (scandide contraction)** from poor shielding by $3d^{10}$ electrons, **$\text{Al}$ ($1.43\text{ \AA}$) $>$ $\text{Ga}$ ($1.35\text{ \AA}$)**.

3. **Trap: Thinking $5d$ Elements Are Always Larger Than $4d$ Elements**
   - **Wrong:** "$\text{Hf}$ has $6$ shells and $\text{Zr}$ has $5$, so $\text{Hf} > \text{Zr}$."
   - **Right:** **Lanthanide contraction** cancels the extra shell, so $4d \approx 5d$ ($\text{Zr} \approx \text{Hf}$) in all transition groups **except Group IIIB** ($\text{Sc} < \text{Y} < \text{La}$).

4. **Trap: Ignoring the $3d$ Series Rebound at $\text{Ni}$–$\text{Zn}$**
   - **Wrong:** "Across the $3d$ series, size decreases all the way from $\text{Sc}$ to $\text{Zn}$."
   - **Right:** Size decreases from $\text{Sc}$ to $\text{Fe}$, stays nearly constant from $\text{Fe}$ to $\text{Ni}$, and **increases** from $\text{Ni}$ to $\text{Zn}$ ($\text{Ni} < \text{Cu} < \text{Zn}$) because $3d$ electron repulsion overtakes nuclear charge.

---

## Quick Check (Try It Yourself)

1. Arrange the following isoelectronic ions in **decreasing** order of ionic radius: $\text{N}^{3-}, \text{Mg}^{2+}, \text{F}^-, \text{O}^{2-}, \text{Al}^{3+}, \text{Na}^+$.

<details>
<summary>Show Answer & Explanation</summary>

All six ions have $10$ electrons, so ionic radius decreases as nuclear charge $Z$ increases ($\text{N}=7, \text{O}=8, \text{F}=9, \text{Na}=11, \text{Mg}=12, \text{Al}=13$).

$$\text{N}^{3-} > \text{O}^{2-} > \text{F}^- > \text{Na}^+ > \text{Mg}^{2+} > \text{Al}^{3+}$$

</details>

2. Why is the metallic radius of copper ($1.28\text{ \AA}$) larger than a typical covalent radius of a similarly sized atom, and what happens to metallic bond strength if metallic radius increases?

<details>
<summary>Show Answer & Explanation</summary>

In a metallic lattice, there is **no overlapping of atomic orbitals**, unlike in a covalent bond where orbitals overlap and pull nuclei closer together. Hence, $\text{Metallic radius} > \text{Covalent radius}$. A larger metallic radius leads to **looser crystal packing** and therefore **weaker metallic bond strength**.

</details>

3. Which element in each pair has the **larger** atomic radius: (a) $\text{Al}$ or $\text{Ga}$, (b) $\text{Cl}$ (covalent) or $\text{Cl}$ (Van der Waals), (c) $\text{Ni}$ or $\text{Zn}$?

<details>
<summary>Show Answer & Explanation</summary>

- **(a) $\text{Al}$:** $\text{Al}$ ($1.43\text{ \AA}$) is larger than $\text{Ga}$ ($1.35\text{ \AA}$) due to $d$-contraction (poor shielding by $3d$ electrons in $\text{Ga}$).
- **(b) $\text{Cl}$ (Van der Waals):** Van der Waals radius ($1.80\text{ \AA}$) is much larger than covalent radius ($0.99\text{ \AA}$).
- **(c) $\text{Zn}$:** In the $3d$ series from $\text{Ni}$ to $\text{Zn}$, screening effect outweighs nuclear charge, so size increases ($\text{Ni} < \text{Cu} < \text{Zn}$).

</details>

