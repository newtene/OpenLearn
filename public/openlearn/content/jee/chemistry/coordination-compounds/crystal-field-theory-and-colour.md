## Introduction

Why is a sapphire blue, an emerald green, and a solution of copper sulfate sky-blue, while a zinc sulfate solution is completely colourless? Earlier bonding models like Valence Bond Theory (VBT) could predict the basic geometry of a coordination complex, yet they could not explain **why complexes have vivid colours**, **why some ligands force electrons to pair while others do not**, or **how to quantify their relative stabilities**. **Crystal Field Theory (CFT)** solves these puzzles by focusing on how the electric field of incoming ligands perturbs the five $d$-orbitals of the central metal ion.

Think of the five $d$-orbitals as five identical rooms on the same floor of a quiet hotel. If a uniform, symmetrical sound surrounds the building from every direction equally, all five rooms experience the exact same noise level. However, if six loud speakers are placed only at the front, back, left, right, top, and bottom of the building, the rooms facing directly toward the speakers become much noisier than the rooms tucked in the corners between them. In the same way, ligands approaching along specific directions split the $d$-orbitals into different energy levels.

Before diving in, make sure you are comfortable with two prerequisites:
- **Shapes of the five $d$-orbitals**: two **axial** orbitals ($d_{x^2-y^2}$ and $d_{z^2}$) whose lobes point directly along the $x$, $y$, and $z$ axes, and three **non-axial** orbitals ($d_{xy}$, $d_{yz}$, and $d_{zx}$) whose lobes point *between* the coordinate axes.
- **Oxidation state and $d$-electron count**: how to find the charge on the central metal ion and count its valence $d$-electrons.

## Electrostatic Model of Crystal Field Theory

Crystal Field Theory treats the metal–ligand bond as purely **ionic**, arising from electrostatic interactions between the positively charged central metal ion and the surrounding ligands. In this model:
- **Anionic ligands** (such as $Cl^-$, $F^-$, or $CN^-$) are treated as negative **point charges**.
- **Neutral ligands** (such as $NH_3$ or $H_2O$) are treated as **dipoles**, with the negative end of the dipole pointing toward the metal cation.

In an isolated gaseous metal atom or ion, all five $d$-orbitals have the exact same energy they are **degenerate**. If a **spherically symmetrical field** of negative charge surrounds the metal ion, the average energy of all five $d$-orbitals rises due to repulsion, but their degeneracy is maintained. However, in a real coordination complex, the negative field comes from ligands arranged at specific geometric positions, making the field **asymmetrical**. As a result, the degeneracy of the $d$-orbitals is lost, and they split into sets of different energies. The exact splitting pattern depends on the geometry of the complex.

## Octahedral Crystal Field Splitting

In an octahedral complex, six ligands surround the central metal ion along the $+x, -x, +y, -y, +z,$ and $-z$ axes. Because both the metal $d$-electrons and the ligand lone pairs (or negative charges) are negatively charged, they repel each other.

![Crystal field splitting diagram of five degenerate d-orbitals in an octahedral field into lower t2g and higher eg levels](content/jee/chemistry/d-and-f-block-elements/assets/octahedral-splitting.webp)
*Figure: Octahedral crystal field splitting of d-orbitals into t2g (-0.4 Δo) and eg (+0.6 Δo) sets.*

Orbital lobes that point **directly toward** the incoming ligands experience much stronger repulsion than lobes that point **between** the ligands:
- The two **axial** orbitals ($d_{x^2-y^2}$ and $d_{z^2}$) lie directly along the coordinate axes, facing the ligands head-on. Their energy increases and they form the higher-energy **$e_g$** set.
- The three **non-axial** orbitals ($d_{xy}$, $d_{yz}$, and $d_{zx}$) lie between the axes, away from the ligands. Their energy decreases relative to the average energy in the spherical field (the **barycentre**), forming the lower-energy **$t_{2g}$** set.

The energy gap between the $t_{2g}$ and $e_g$ levels is called the **octahedral crystal field splitting energy**, denoted by $\Delta_o$ (where the subscript $o$ stands for octahedral). To keep the total energy conserved around the barycentre:
- Each of the two $e_g$ orbitals rises by $+\frac{3}{5}\Delta_o = +0.6\,\Delta_o$.
- Each of the three $t_{2g}$ orbitals drops by $-\frac{2}{5}\Delta_o = -0.4\,\Delta_o$.

Notice the energy balance: $2 \times (+0.6\,\Delta_o) + 3 \times (-0.4\,\Delta_o) = +1.2\,\Delta_o - 1.2\,\Delta_o = 0$.

### Pairing Energy vs. Splitting Energy for $d^4$ Complexes

For $d^1$, $d^2$, and $d^3$ octahedral complexes, electrons naturally enter the lower-energy $t_{2g}$ orbitals singly with parallel spins (following Hund's rule). At **$d^4$**, however, a competition arises between two energies:
- **$\Delta_o$**: the energy cost of promoting the fourth electron into the higher-energy $e_g$ orbital.
- **$P$ (pairing energy)**: the energy required to pair two electrons in the same $t_{2g}$ orbital.

```mermaid
flowchart TD
    A["Octahedral d4 metal ion"] --> B{"Compare Δo vs P"}
    B -->|"Δo < P (Weak field ligand)"| C["4th electron enters eg"]
    C --> D["Configuration: t2g3 eg1 (High-spin complex)"]
    B -->|"Δo > P (Strong field ligand)"| E["4th electron pairs in t2g"]
    E --> F["Configuration: t2g4 eg0 (Low-spin complex)"]
```

- When **$\Delta_o < P$**, it is easier to jump the gap than to pair up. The fourth electron enters an $e_g$ orbital, giving $t_{2g}^3 e_g^1$. Ligands that produce this effect are **weak field ligands** and form **high-spin complexes**.
- When **$\Delta_o > P$**, it is energetically cheaper to pair up than to cross the large gap. The fourth electron pairs in a $t_{2g}$ orbital, giving $t_{2g}^4 e_g^0$. Ligands that produce this effect are **strong field ligands** and form **low-spin complexes**.

## The Spectrochemical Series

Experimentally, by measuring the light absorbed by complexes of the same metal ion with different ligands, ligands can be arranged in order of increasing crystal field splitting strength ($\Delta_o$). This experimentally determined list is called the **spectrochemical series**:

$$
I^- < Br^- < SCN^- < Cl^- < S^{2-} < F^- < OH^- < C_2O_4^{2-} < H_2O < NCS^- < \text{edta}^{4-} < NH_3 < en < NO_2^- < CN^- < CO
$$

Pay special attention to the ambidentate thiocyanate ligand: in **$SCN^-$**, the **sulfur ($S$)** atom donates the electron pair (weak field), whereas in **$NCS^-$**, the **nitrogen ($N$)** atom donates the electron pair (stronger field).

## Tetrahedral Crystal Field Splitting

In a tetrahedral complex, four ligands approach the central metal ion along the alternating corners of a cube, **between** the coordinate axes. Because the ligands are no longer aligned with the $x, y, z$ axes, the splitting pattern **inverts** compared to an octahedral field:
- The three non-axial orbitals ($d_{xy}, d_{yz}, d_{zx}$), now called the **$t_2$** set, point closer to the tetrahedral ligand directions, so they experience greater repulsion and rise in energy by **$+0.4\,\Delta_t$** ($+\frac{2}{5}\Delta_t$).
- The two axial orbitals ($d_{x^2-y^2}, d_{z^2}$), now called the **$e$** set, point away from the ligands, so they drop in energy by **$-0.6\,\Delta_t$** ($-\frac{3}{5}\Delta_t$).

![Crystal field splitting diagram of d-orbitals in a tetrahedral field showing inverted e and t2 levels](assets/tetrahedral-splitting-svg.webp)
*Figure: Tetrahedral crystal field splitting showing the inverted e (lower) and t2 (higher) energy levels.*

For the same metal ion, the same ligands, and the same metal–ligand bond distance, the tetrahedral splitting energy $\Delta_t$ is much smaller than $\Delta_o$:

$$
\Delta_t = \frac{4}{9}\Delta_o
$$

This factor of $\frac{4}{9}$ comes from two physical effects acting together:
1. **Fewer ligands ($\frac{2}{3}$)**: A tetrahedral complex has only $4$ ligands instead of $6$, so the total ligand field is $\frac{4}{6} = \frac{2}{3}$ as strong.
2. **Orbital–ligand direction mismatch ($\frac{2}{3}$)**: Unlike in an octahedral complex, none of the $d$-orbitals point directly at the tetrahedral ligands. This poor overlap reduces the splitting by roughly another factor of $\frac{2}{3}$.

Multiplying these two factors gives:

$$
\Delta_t = \frac{2}{3} \times \frac{2}{3}\Delta_o = \frac{4}{9}\Delta_o
$$

Because $\Delta_t$ is less than half of $\Delta_o$, the splitting energy is rarely large enough to overcome the pairing energy $P$. Consequently, **low-spin tetrahedral complexes are rarely observed**.

## Square Planar Crystal Field Splitting

A square planar complex can be imagined as starting from an octahedral complex and **removing the two trans ligands along the $z$-axis**, leaving only four ligands along the $\pm x$ and $\pm y$ axes.

![Crystal field splitting diagram for a square planar complex showing dx2-y2 highest in energy](assets/square-planar-splitting-svg.webp)
*Figure: Square planar crystal field splitting of d-orbitals after removing trans ligands along the z-axis.*

Removing the $z$-axis ligands breaks the degeneracy within both the $e_g$ and $t_{2g}$ sets:
- **$d_{x^2-y^2}$** points directly at all four remaining ligands in the $xy$-plane, so it experiences the greatest repulsion and has the **highest energy**.
- **$d_{xy}$** also lies in the $xy$-plane (between the ligands), so it stays higher in energy than the orbitals with a $z$-component.
- **$d_{z^2}$** loses the two trans ligands along the $z$-axis, dropping sharply in energy below $d_{xy}$.
- **$d_{xz}$ and $d_{yz}$** have lobes tilted out of the $xy$-plane and interact with only two ligands instead of four, making them the **most stable (lowest-energy)** orbitals.

The resulting energy order from highest to lowest is:

$$
d_{x^2-y^2} > d_{xy} > d_{z^2} > d_{xz}, d_{yz}
$$

The total square planar splitting $\Delta_{sp}$ is larger than $\Delta_o$, with the relation:

$$
\Delta_{sp} = 1.3\,\Delta_o
$$

## Crystal Field Stabilization Energy (CFSE)

When $d$-orbitals split, electrons that occupy the lower-energy orbitals stabilize the complex relative to the unsplit spherical field. This net energy stabilization is called the **Crystal Field Stabilization Energy (CFSE)**.

### Octahedral and Tetrahedral CFSE Formulas

For an **octahedral** complex with $n_{t_{2g}}$ electrons in the $t_{2g}$ level and $n_{e_g}$ electrons in the $e_g$ level:

$$
\text{CFSE} = \left[-0.4\,n_{t_{2g}} + 0.6\,n_{e_g}\right]\Delta_o + xP
$$

For a **tetrahedral** complex:

$$
\text{CFSE} = \left[-0.6\,n_{t_2} + 0.4\,n_e\right]\Delta_t + xP
$$

In both formulas, $\Delta_o$ and $\Delta_t$ are the respective crystal field splitting energies, $x$ is the number of electron pairs, and $P$ is the mean pairing energy.

### Factors Influencing CFSE Magnitude

Five main factors govern how large the crystal field splitting and CFSE are:

| Factor | Trend | Example |
| :--- | :--- | :--- |
| **Oxidation state of cation** | Higher charge pulls ligands closer, increasing CFSE | $[\text{Fe}(H_2O)_6]^{3+} > [\text{Fe}(H_2O)_6]^{2+}$ |
| **Number of $d$-electrons** | For the same charge, CFSE varies with $d$-electron count | $[\text{Co}(H_2O)_6]^{2+} > [\text{Ni}(H_2O)_6]^{2+}$ |
| **Principal quantum number ($n$)** | Moving down a group ($3d \to 4d \to 5d$) increases CFSE | $[\text{Co}(NH_3)_6]^{3+} < [\text{Rh}(NH_3)_6]^{3+} < [\text{Ir}(NH_3)_6]^{3+}$ |
| **Geometry / hybridisation** | Octahedral splitting is much larger than tetrahedral | $\Delta_t = \frac{4}{9}\Delta_o$ |
| **Chelating ligands** | Chelating ligands increase CFSE over monodentate analogues | $[\text{Fe}(ox)_3]^{3-} > [\text{Fe}(SCN)_6]^{3-}$ |

## Colour of Coordination Complexes

### $d$-$d$ Transitions

Why are transition metal complexes brightly coloured? When visible light shines on a complex, an electron in a lower-energy $d$-orbital can absorb a photon of energy $E = \Delta$ and jump to a higher-energy $d$-orbital for example, from $t_{2g}^1 e_g^0$ (ground state) to $t_{2g}^0 e_g^1$ (excited state). This excitation is called a **$d$-$d$ transition**.

- If the central metal ion has **$d^0$** (no $d$-electrons) or **$d^{10}$** (all $d$-orbitals completely full), no $d$-$d$ transition is possible, so the complex is generally **colourless**.
- If the metal ion has **$d^1$ to $d^9$** electrons, $d$-$d$ transitions can occur in the visible region, making the complex **coloured**.

### The Complementary Colour Wheel

The colour we *see* is not the colour of light the complex absorbs it is the **complementary colour** of the remaining transmitted light. On the **VIBGYOR** colour wheel (Violet, Indigo, Blue, Green, Yellow, Orange, Red), wavelength ($\lambda$) increases from Violet to Red while energy ($E$) decreases ($\lambda \uparrow \implies E \downarrow$).

![Colour wheel showing diametrically opposed complementary colours](assets/complementary-colour-wheel-svg.webp)
*Figure: Complementary colour wheel where diametrically opposite colours represent absorbed and observed light.*

If a complex absorbs a particular colour on the wheel, it appears as the colour directly opposite to it:

| Absorbed Colour | Observed (Complementary) Colour |
| :--- | :--- |
| Red | Blue-Green |
| Orange | Blue |
| Yellow | Violet / Indigo |
| Green | Red / Purple |

## Limitations of Crystal Field Theory

Despite its success in explaining magnetism, splitting, and colour, CFT has several important limitations because it treats ligands as simple point charges:
1. **Spectrochemical series order**: Pure electrostatics predicts that anionic ligands should produce the largest splitting. In reality, halides ($X^-$) sit at the weak-field bottom of the series, and $OH^-$ (anionic, strong base) produces a weaker field than neutral $H_2O$.
2. **Ignores orbital overlap**: At real metal–ligand bond distances, the radial wave functions of the metal $d$-orbitals and the ligand orbitals overlap. Ligands are not point charges they have their own electron orbitals.
3. **No $\pi$-bonding**: CFT cannot account for $\pi$-bonding interactions (such as $\pi$-backbonding in $CO$ or $CN^-$ complexes).
4. **Charge-transfer spectra and band intensities**: CFT cannot explain charge-transfer transitions or why some absorption bands are much more intense than others.

## Worked Examples

### Example 1: Predicting Spin State and Configuration for a $d^4$ Complex

**Idea / Strategy:** Compare $\Delta_o$ and $P$ to decide whether the fourth $d$-electron enters $e_g$ (high spin) or pairs in $t_{2g}$ (low spin).

An octahedral $d^4$ complex has $\Delta_o = 14{,}000\text{ cm}^{-1}$ and pairing energy $P = 20{,}000\text{ cm}^{-1}$. Determine its $t_{2g}/e_g$ configuration and spin state.

**Step 1:** Compare $\Delta_o$ and $P$.
Here, $\Delta_o = 14{,}000\text{ cm}^{-1} < P = 20{,}000\text{ cm}^{-1}$.

**Step 2:** Place the four electrons.
The first three electrons occupy the three $t_{2g}$ orbitals singly. Because $\Delta_o < P$, the fourth electron avoids pairing and enters an $e_g$ orbital.

**Answer:** The configuration is **$t_{2g}^3 e_g^1$**, which is a **high-spin complex** with $4$ unpaired electrons.

### Example 2: Calculating Octahedral CFSE

**Idea / Strategy:** Identify the oxidation state and $d$-electron count of the metal, determine whether the ligand is weak or strong field, and substitute $n_{t_{2g}}$ and $n_{e_g}$ into the octahedral CFSE formula.

Calculate the CFSE (in terms of $\Delta_o$ and $P$) for $[\text{Co}(NH_3)_6]^{3+}$ (atomic number of $\text{Co} = 27$).

**Step 1:** Find the $d$-electron count.
$\text{Co}$ has configuration $[\text{Ar}]\,3d^7 4s^2$, so $\text{Co}^{3+}$ is $3d^6$.

**Step 2:** Determine the spin state.
$NH_3$ is a strong field ligand with $\text{Co}^{3+}$ ($\Delta_o > P$), so all $6$ electrons pair up in the lower $t_{2g}$ level: $t_{2g}^6 e_g^0$ ($n_{t_{2g}} = 6$, $n_{e_g} = 0$, $x = 3$ pairs).

**Step 3:** Apply the CFSE formula.

$$
\text{CFSE} = [-0.4(6) + 0.6(0)]\,\Delta_o + 3P = -2.4\,\Delta_o + 3P
$$

### Example 3: Relating $\Delta_t$ and $\Delta_o$

**Idea / Strategy:** Use $\Delta_t = \frac{4}{9}\Delta_o$ for complexes with the same metal ion and ligands.

If an octahedral complex $[ML_6]^{2+}$ has $\Delta_o = 18{,}000\text{ cm}^{-1}$, what is the expected $\Delta_t$ for the corresponding tetrahedral complex $[ML_4]^{2+}$?

**Step 1:** Apply the tetrahedral-to-octahedral ratio.

$$
\Delta_t = \frac{4}{9}\Delta_o = \frac{4}{9} \times 18{,}000\text{ cm}^{-1} = 8{,}000\text{ cm}^{-1}
$$

### Example 4: Identifying Colourless vs. Coloured Complexes

**Idea / Strategy:** Check the $d$-electron configuration of the central metal ion; $d^0$ and $d^{10}$ ions cannot undergo $d$-$d$ transitions and are colourless.

Which of the following ions is colourless: $[\text{Ti}(H_2O)_6]^{3+}$ or $[\text{Zn}(H_2O)_6]^{2+}$? (Atomic numbers: $\text{Ti} = 22$, $\text{Zn} = 30$)

**Step 1:** Find the $d$-electron count for each ion.
- $\text{Ti}^{3+}$: $[\text{Ar}]\,3d^1$ ($d^1$ configuration, $1$ unpaired electron).
- $\text{Zn}^{2+}$: $[\text{Ar}]\,3d^{10}$ ($d^{10}$ configuration, completely filled $d$-subshell).

**Step 2:** Predict colour.
$[\text{Ti}(H_2O)_6]^{3+}$ has a $d^1$ configuration, so $d$-$d$ transitions occur and it is **coloured**. $[\text{Zn}(H_2O)_6]^{2+}$ has a $d^{10}$ configuration, so no $d$-$d$ transition is possible and it is **colourless**.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Octahedral $e_g$ energy | $+0.6\,\Delta_o$ ($+\frac{3}{5}\Delta_o$) | Energy rise of axial $d_{x^2-y^2}, d_{z^2}$ orbitals |
| Octahedral $t_{2g}$ energy | $-0.4\,\Delta_o$ ($-\frac{2}{5}\Delta_o$) | Energy drop of non-axial $d_{xy}, d_{yz}, d_{zx}$ orbitals |
| Octahedral CFSE | $\text{CFSE} = [-0.4\,n_{t_{2g}} + 0.6\,n_{e_g}]\Delta_o + xP$ | Net stabilization energy ($\Delta_o$ and pairing energy $P$) |
| Tetrahedral vs. Octahedral | $\Delta_t = \frac{4}{9}\Delta_o$ | Smaller splitting from $\frac{2}{3}$ ligands $\times$ $\frac{2}{3}$ overlap |
| Tetrahedral CFSE | $\text{CFSE} = [-0.6\,n_{t_2} + 0.4\,n_e]\Delta_t + xP$ | Net stabilization energy in tetrahedral field |
| Square planar splitting | $\Delta_{sp} = 1.3\,\Delta_o$ | Larger splitting after removing $z$-axis ligands |

## Common Mistakes and JEE Traps

1. **Swapping $e_g$ and $t_{2g}$ in tetrahedral complexes**:
   - **Wrong**: Assuming $d_{x^2-y^2}, d_{z^2}$ are always higher in energy in every geometry.
   - **Right**: In a **tetrahedral** field, the splitting is **inverted** $e$ ($d_{x^2-y^2}, d_{z^2}$) is lower at $-0.6\,\Delta_t$, and $t_2$ ($d_{xy}, d_{yz}, d_{zx}$) is higher at $+0.4\,\Delta_t$.
2. **Confusing $SCN^-$ and $NCS^-$ in the spectrochemical series**:
   - **Wrong**: Treating $SCN^-$ and $NCS^-$ as having the same ligand field strength.
   - **Right**: $SCN^-$ ($S$-donor) is a weak-field ligand ($Br^- < SCN^- < Cl^-$), whereas $NCS^-$ ($N$-donor) is much stronger ($H_2O < NCS^- < \text{edta}^{4-}$).
3. **Thinking $NH_3$ is always a strong-field ligand for all $+2$ ions**:
   - **Wrong**: Assuming $[\text{Mn}(NH_3)_6]^{2+}$ or $[\text{Fe}(NH_3)_6]^{2+}$ are low-spin $d^2sp^3$ complexes.
   - **Right**: For atomic numbers $24, 25, 26,$ and $27$ in the $+2$ oxidation state with six $NH_3$ ligands ($\text{Cr}^{2+}, \text{Mn}^{2+}, \text{Fe}^{2+}, \text{Co}^{2+}$), $\Delta_o < P$, so they form high-spin $sp^3d^2$ complexes.
4. **Assuming CFT explains why $OH^- < H_2O$**:
   - **Wrong**: Trying to justify $OH^- < H_2O$ using point-charge electrostatics.
   - **Right**: The fact that anionic $OH^-$ gives a weaker field than neutral $H_2O$ is a **limitation of CFT** that requires orbital overlap to explain.

## Quick Check (Try It Yourself)

1. A $d^4$ octahedral complex has $\Delta_o > P$. Write its electronic configuration in terms of $t_{2g}$ and $e_g$, and state whether it is high-spin or low-spin.

<details>
<summary>Show Answer & Explanation</summary>

When $\Delta_o > P$, it is energetically more favourable for the fourth electron to pair up in a lower-energy $t_{2g}$ orbital rather than enter the higher-energy $e_g$ orbital. Therefore, the configuration is **$t_{2g}^4 e_g^0$**, and it is a **low-spin complex**.

</details>

2. Arrange the following complexes in increasing order of CFSE: $[\text{Co}(NH_3)_6]^{3+}$, $[\text{Ir}(NH_3)_6]^{3+}$, $[\text{Rh}(NH_3)_6]^{3+}$.

<details>
<summary>Show Answer & Explanation</summary>

As the principal quantum number $n$ of the metal $d$-orbitals increases ($3d \to 4d \to 5d$), the CFSE increases. Thus, the increasing order is:

$$[\text{Co}(NH_3)_6]^{3+} < [\text{Rh}(NH_3)_6]^{3+} < [\text{Ir}(NH_3)_6]^{3+}$$

</details>

3. A complex absorbs red light during a $d$-$d$ transition. What colour will the complex appear to an observer?

<details>
<summary>Show Answer & Explanation</summary>

According to the complementary colour wheel, the colour observed is opposite to the absorbed colour. The complementary colour of red is **blue-green**.

</details>

