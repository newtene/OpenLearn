## Introduction

Why can a single molecule twist into different three-dimensional shapes without breaking a single chemical bond? Because atoms joined by a carbon-carbon single ($\sigma$) bond can rotate freely around the bond axis. In organic chemistry, these different spatial arrangements that arise from free rotation around a $\text{C}-\text{C}$ single bond are called **conformations**, and the phenomenon is called **conformational isomerism**. Understanding conformations is essential because a molecule's shape directly controls its stability, dipole moment, and chemical reactivity.

Think of a $\text{C}-\text{C}$ single bond like an axle connecting two three-bladed propellers. Even though the propellers remain permanently attached to the same axle, you can spin the front propeller relative to the back propeller into infinitely many positions. Some positions align the blades directly behind one another (crowded and tense), while others place the blades neatly in the gaps between the back blades (relaxed and stable).

Before diving in, you should be comfortable with:
- Covalent $\sigma$ bonds and tetrahedral ($sp^3$) carbon geometry.
- Basic Cahn-Ingold-Prelog (CIP) priority rules for ranking substituent groups.
- The concept of bond polarity and molecular dipole moment ($\mu$).

---

## Key Terms in Conformational Analysis

Before comparing specific molecules, we need a shared vocabulary to describe how groups on adjacent carbons are oriented in space and why some orientations are more stable than others.

| Term | Definition | Key Takeaway |
| :--- | :--- | :--- |
| **Dihedral (Torsional) Angle** | The angle between bonds on two adjacent carbon atoms when viewed along the $\text{C}-\text{C}$ bond axis. | Measures the degree of twist ($0^\circ$ to $360^\circ$) between front and back bonds. |
| **Staggered / Anti Conformation** | A conformation in which the two valency triangles are opposite and the highest-priority groups are also opposite ($180^\circ$ apart). | Minimizes repulsion; corresponds to an energy minimum. |
| **Eclipsed Conformation** | A conformation in which the two valency triangles and highest-priority groups (according to CIP) are superimposed ($0^\circ$ apart). | Maximizes repulsion; corresponds to an energy maximum. |
| **Skew Conformation** | Any conformation other than the exact staggered or eclipsed conformations. | Represents the infinite intermediate states during rotation. |
| **Torsional Strain** | Repulsion felt by the bonded electrons of the front carbon atom with the bonded electrons of the back carbon atom. | Increases sharply when bonds eclipse; **generally dominates over steric strain** in most circumstances. |
| **Steric Strain** | Strain felt by the repulsion of atoms or groups of atoms on the front carbon with atoms or groups on the back carbon. | Depends on the physical bulk/size of the substituents. |

Notice the crucial rule comparing the two types of strain: in most circumstances, **torsional strain dominates over steric strain**.

---

## Visualizing Conformations: Sawhorse and Newman Projections

To study 3D rotation on a flat page, chemists use two standard 2D representations: **Sawhorse projections** and **Newman projections**.

![Newman projection of eclipsed and staggered conformations of ethane](assets/newman-projection-ethane.webp)
*Figure: Newman projections of ethane comparing the eclipsed (left) and staggered (right) conformations.*

- **Sawhorse Projection:** Views the $\text{C}-\text{C}$ bond at an oblique angle from the side. The bond connecting the front and back carbons is drawn as a slanted diagonal line, with three substituents radiating from each carbon. This makes it easy to see the entire carbon-carbon backbone at once.
- **Newman Projection:** Views the molecule straight down the $\text{C}-\text{C}$ bond axis. The **front carbon** is represented as a central point (vertex) with three bonds radiating outward at $120^\circ$ intervals. The **back carbon** is represented as a circle behind it, with its three bonds radiating from the circumference of the circle. The **dihedral angle** between any front bond and back bond is immediately visible in this view.

---

## Conformers of Ethane

Ethane ($\text{CH}_3\text{ CH}_3$) is the simplest acyclic molecule that exhibits conformational isomerism. As the front $\text{CH}_3$ group rotates relative to the back $\text{CH}_3$ group around the $\text{C}-\text{C}$ bond, two extreme conformations appear every $60^\circ$:

![Potential energy diagram of ethane conformations versus dihedral angle](assets/ethane-conformations-energy-svg.webp)
*Figure: Relative potential energy of ethane as a function of dihedral angle, alternating between staggered minima and eclipsed maxima.*

1. **Eclipsed Form (Dihedral angle = $0^\circ$):** In both Sawhorse and Newman projections, the $\text{C}-\text{H}$ bonds on the front carbon align directly behind the $\text{C}-\text{H}$ bonds on the back carbon. Here, the distance between two adjacent $\text{C}-\text{H}$ bonds is **minimum**, resulting in **maximum repulsion** and **minimum stability**.
2. **Staggered Form (Dihedral angle = $60^\circ$):** Each $\text{C}-\text{H}$ bond on the front carbon sits exactly halfway between two $\text{C}-\text{H}$ bonds on the back carbon. Here, the distance between adjacent $\text{C}-\text{H}$ bonds is **maximum**, resulting in **minimum repulsion** and **maximum stability**.
3. **Skew Forms:** Between the eclipsed and staggered extremes, there are **infinite conformers** as the bond rotates continuously; these are called **skew forms**.

The overall stability order for ethane's conformations is:

$$
\text{Staggered} > \text{Skew} > \text{Eclipsed}
$$

### Potential Energy Diagram of Ethane

If we plot the potential energy of ethane against the angle of rotation around the $\text{C}-\text{C}$ bond, we obtain a smooth, periodic wave. Every staggered conformation sits at an energy valley (minimum), and every eclipsed conformation sits at an energy peak (maximum). The energy difference between the staggered and eclipsed forms known as the **rotational energy barrier** is $12.5\text{ kJ mol}^{-1}$.

---

## Conformers of Propane

Replacing one hydrogen atom on ethane with a methyl group ($\text{ CH}_3$) gives propane ($\text{CH}_3\text{ CH}_2\text{ CH}_3$). Looking down the $\text{C}_1\text{ C}_2$ bond in a Sawhorse or Newman projection, the front carbon carries three hydrogens ($\text{H, H, H}$) while the back carbon carries one methyl group ($\text{Me}$) and two hydrogens ($\text{H, H}$).

Rotating the bond in $60^\circ$ steps from $0^\circ$ to $360^\circ$ produces alternating eclipsed and staggered conformations:

- **At $0^\circ, 120^\circ, 240^\circ, 360^\circ$ (Eclipsed Forms I, III, etc.):** The $\text{CH}_3$ group eclipses an $\text{H}$ atom, while the other two $\text{H}$ atoms on the back carbon eclipse $\text{H}$ atoms on the front carbon. All eclipsed conformations of propane have identical energy and represent **potential energy maxima**.
- **At $60^\circ, 180^\circ, 300^\circ$ (Staggered Forms II, IV, etc.):** The $\text{CH}_3$ group sits staggered between two $\text{H}$ atoms. All staggered conformations of propane have identical energy and represent **potential energy minima**.

Because all three eclipsed peaks are equal in height and all three staggered valleys are equal in depth, the potential energy curve of propane from $0^\circ$ to $360^\circ$ shows three identical peaks and three identical valleys.

---

## Conformers of Butane

When we move to butane ($\text{CH}_3\text{ CH}_2\text{ CH}_2\text{ CH}_3$) and rotate around the central $\text{C}_2\text{ C}_3$ bond, both $\text{C}_2$ and $\text{C}_3$ carry one bulky methyl ($\text{ CH}_3$) group and two hydrogens. Because the two methyl groups can either be close together or far apart, not all eclipsed forms and not all staggered forms have the same energy!

![Potential energy diagram of butane conformations versus dihedral angle](assets/butane-conformations-energy-svg.webp)
*Figure: Newman projections and relative potential energy curve for rotation around the C2-C3 bond of butane.*

Rotating from $0^\circ$ to $360^\circ$ in $60^\circ$ increments yields **seven** benchmark conformations (where $0^\circ$ and $360^\circ$ represent the same starting state):

| Conformer | Dihedral Angle ($\text{CH}_3\text{ CH}_3$) | Name | Repulsive Interactions | Relative Energy |
| :--- | :--- | :--- | :--- | :--- |
| **I / VII** | $0^\circ / 360^\circ$ | **Fully Eclipsed** | $\text{CH}_3\text{ CH}_3$ eclipsing + two $\text{H H}$ eclipsings | Highest P.E. (Least stable) |
| **II / VI** | $60^\circ / 300^\circ$ | **Gauche** | Staggered, but $\text{CH}_3$ groups are $60^\circ$ apart | Low P.E. (Local minimum) |
| **III / V** | $120^\circ / 240^\circ$ | **Partially Eclipsed** | Two $\text{CH}_3\text{ H}$ eclipsings + one $\text{H H}$ eclipsing | High P.E. (Lower peak than I/VII) |
| **IV** | $180^\circ$ | **Anti** | $\text{CH}_3$ groups are $180^\circ$ apart (opposite) | Lowest P.E. (Most stable) |

From this table, the **stability order** of butane's conformers is:

$$
\text{IV (Anti)} > \text{II / VI (Gauche)} > \text{III / V (Partially eclipsed)} > \text{I / VII (Fully eclipsed)}
$$

Correspondingly, the **potential energy (P.E.) order** is the exact reverse:

$$
\text{IV} < \text{II / VI} < \text{III / V} < \text{I / VII}
$$

On the potential energy diagram from $0^\circ$ to $360^\circ$, **I** ($0^\circ$) and **VII** ($360^\circ$) are the tallest peaks, **III** ($120^\circ$) and **V** ($240^\circ$) are shorter peaks, **II** ($60^\circ$) and **VI** ($300^\circ$) are shallow valleys, and **IV** ($180^\circ$) is the deepest global minimum.

---

## Substituted Ethanes and Intramolecular Hydrogen Bonding

In butane, the **anti** conformation is always more stable than the **gauche** conformation because the two methyl groups repel each other when they are $60^\circ$ apart. However, in certain 1,2-disubstituted ethanes ($\text{X CH}_2\text{ CH}_2\text{ Y}$), an attractive interaction between $\text{X}$ and $\text{Y}$ can flip this rule!

When $\text{X}$ and $\text{Y}$ can form an **intramolecular hydrogen bond** (or experience strong electrostatic attraction), they must be close enough in space to interact. In the anti conformation ($180^\circ$ apart), they are too far apart; in the **gauche** conformation ($60^\circ$ apart), they are close enough to form a stabilizing intramolecular H-bond. As a result, **gauche becomes more stable than anti**.

| Compound | Formula | Most Stable Conformer | Reason |
| :--- | :--- | :--- | :--- |
| **Ethylene glycol** | $\text{HO CH}_2\text{ CH}_2\text{ OH}$ | **Gauche** | Intramolecular $\text{H}$-bonding between the two $-\text{OH}$ groups. |
| **2-Fluoroethanol** | $\text{HO CH}_2\text{ CH}_2\text{ F}$ | **Gauche** | Intramolecular $\text{H}$-bonding between $-\text{OH}$ and $-\text{F}$. |
| **2-Fluoroethylamine** | $\text{H}_2\text{N CH}_2\text{ CH}_2\text{ F}$ | **Gauche** | Intramolecular $\text{H}$-bonding between $-\text{NH}_2$ and $-\text{F}$. |
| **Succinic acid** | $\text{HOOC CH}_2\text{ CH}_2\text{ COOH}$ | **Gauche** | Intramolecular $\text{H}$-bonding between the two $-\text{COOH}$ groups. |
| **Zwitterionic amino-acid system** | $\text{R}_3\text{N}^+\text{ CH}_2\text{ CH}_2\text{ COO}^-$ | **Gauche** | Electrostatic attraction between oppositely charged $-\text{NR}_3^+$ and $-\text{COO}^-$ groups. |
| **Disodium succinate** | $\text{NaOOC CH}_2\text{ CH}_2\text{ COONa}$ | **Anti** | Strong electrostatic **repulsion** between the two negatively charged $-\text{COO}^-$ groups. |

Notice the contrast between succinic acid ($\text{HOOC CH}_2\text{ CH}_2\text{ COOH}$) and its disodium salt ($\text{NaOOC CH}_2\text{ CH}_2\text{ COONa}$): protonated $-\text{COOH}$ groups attract via H-bonding (favoring gauche), whereas deprotonated $-\text{COO}^-$ groups carry like negative charges that repel each other (favoring anti).

---

## Dipole Moment Calculation in Conformational Analysis

At room temperature, a sample of an acyclic molecule is not frozen in a single shape it is a dynamic mixture of its stable conformers (predominantly **anti** and **gauche**, because eclipsed conformers sit at energy maxima and have negligible populations).

Because we measure the **net dipole moment** ($\mu_{\text{net}}$) of the entire sample, the observed dipole moment is the weighted average of the dipole moments of the stable conformers, weighted by their mole fractions ($x_i$).

### Step-by-Step Formula

1. Consider only the **stable conformers**: anti ($a$) and gauche ($g$).
2. Write the general weighted-average expression:

$$
\mu_{\text{net}} = \sum \mu_i x_i = \mu_a x_a + \mu_g x_g
$$

3. Since only these two stable conformer populations are considered, their mole fractions must sum to $1$:

$$
x_a + x_g = 1
$$

4. Substituting $x_a = 1 - x_g$ (or $x_g = 1 - x_a$) lets you solve for the exact fraction of each conformer if you know $\mu_{\text{net}}$, $\mu_a$, and $\mu_g$.

---

## Progressive Worked Examples

### Example 1: Comparing Conformational Stability in Butane

Arrange the following conformers of butane in **increasing order of potential energy**: Gauche, Fully Eclipsed, Anti, and Partially Eclipsed.

**Idea / Strategy:** Potential energy is inversely related to stability higher strain means higher potential energy and lower stability. Identify the degree of eclipsing and methyl-methyl proximity in each conformer.

1. **Anti** ($180^\circ$): All bonds are staggered and the two bulky $\text{CH}_3$ groups are as far apart as possible. This has the **lowest potential energy**.
2. **Gauche** ($60^\circ$ or $300^\circ$): All bonds are staggered (no torsional strain from eclipsing), though the two $\text{CH}_3$ groups experience mild steric proximity. This is the next lowest in energy.
3. **Partially Eclipsed** ($120^\circ$ or $240^\circ$): Experiences torsional strain from eclipsing, with $\text{CH}_3$ eclipsing $\text{H}$ and $\text{H}$ eclipsing $\text{H}$.
4. **Fully Eclipsed** ($0^\circ$ or $360^\circ$): Experiences both torsional strain and maximum steric repulsion because the two $\text{CH}_3$ groups directly eclipse each other. This has the **highest potential energy**.

Therefore, the increasing order of potential energy is:

$$
\text{Anti} < \text{Gauche} < \text{Partially Eclipsed} < \text{Fully Eclipsed}
$$

---

### Example 2: Predicting the Most Stable Conformer in Substituted Ethanes

For each of the following molecules, predict whether the **anti** or **gauche** conformation is more stable, and state the reason:
(a) $\text{HO CH}_2\text{ CH}_2\text{ OH}$ (ethylene glycol)
(b) $\text{NaOOC CH}_2\text{ CH}_2\text{ COONa}$ (disodium succinate)

**Idea / Strategy:** Check whether the two substituent groups can form an intramolecular hydrogen bond (or attract electrostatically) or whether they carry like charges that repel.

1. For **(a) $\text{HO CH}_2\text{ CH}_2\text{ OH}$**: Both substituents are $-\text{OH}$ groups, which can act as both hydrogen-bond donors and acceptors. In the **gauche** conformation ($60^\circ$ dihedral angle), the two $-\text{OH}$ groups are close enough to form a stabilizing **intramolecular hydrogen bond**. Thus, **gauche is more stable than anti**.
2. For **(b) $\text{NaOOC CH}_2\text{ CH}_2\text{ COONa}$**: In solution/ionic form, the substituents are two negatively charged carboxylate groups ($-\text{COO}^-$). Because like charges repel strongly and there is no acidic hydrogen for H-bonding between them, the molecule minimizes electrostatic repulsion by keeping the $-\text{COO}^-$ groups $180^\circ$ apart. Thus, **anti is more stable than gauche**.

---

### Example 3: Finding Conformer Mole Fractions from Dipole Moment

Suppose a 1,2-disubstituted ethane has an anti conformer dipole moment of $\mu_a = 0\text{ D}$, a gauche conformer dipole moment of $\mu_g = 3.0\text{ D}$, and an experimentally measured net dipole moment of $\mu_{\text{net}} = 0.9\text{ D}$. Calculate the mole fractions $x_a$ and $x_g$ (percentage of each conformer) in the mixture.

**Idea / Strategy:** Use $\mu_{\text{net}} = \mu_a x_a + \mu_g x_g$ together with $x_a + x_g = 1$, considering only the stable anti and gauche conformers.

1. Write the dipole moment equation:

$$
\mu_{\text{net}} = \mu_a x_a + \mu_g x_g
$$

2. Substitute the given values ($\mu_{\text{net}} = 0.9\text{ D}$, $\mu_a = 0\text{ D}$, $\mu_g = 3.0\text{ D}$):

$$
0.9 = (0)(x_a) + (3.0)(x_g)
$$

$$
0.9 = 3.0 x_g
$$

3. Solve for $x_g$:

$$
x_g = \frac{0.9}{3.0} = 0.30
$$

4. Use $x_a + x_g = 1$ to find $x_a$:

$$
x_a = 1 - 0.30 = 0.70
$$

Thus, the mixture consists of **$70\%$ anti** ($x_a = 0.70$) and **$30\%$ gauche** ($x_g = 0.30$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Ethane rotational barrier** | $\Delta E = 12.5\text{ kJ mol}^{-1}$ | Energy difference between staggered and eclipsed ethane ($\text{kJ mol}^{-1}$) |
| **Net dipole moment** | $\mu_{\text{net}} = \sum \mu_i x_i = \mu_a x_a + \mu_g x_g$ | Weighted average dipole moment of stable conformers ($\text{D}$, Debye) |
| **Mole fraction sum** | $x_a + x_g = 1$ | Total mole fraction of anti ($a$) and gauche ($g$) conformers (dimensionless) |

---

## Common Mistakes and JEE Traps

- **Trap 1: Thinking steric strain is always larger than torsional strain.**
  - *Wrong:* Assuming steric repulsion between atoms is the main reason eclipsed ethane is less stable than staggered ethane.
  - *Right:* In most circumstances, **torsional strain dominates over steric strain** (bonded electron-electron repulsion between front and back $\text{C}-\text{H}$ bonds).
- **Trap 2: Assuming anti is ALWAYS more stable than gauche.**
  - *Wrong:* Automatically picking anti as the most stable conformer for every $\text{X CH}_2\text{ CH}_2\text{ Y}$ molecule.
  - *Right:* Whenever intramolecular **hydrogen bonding** (e.g., ethylene glycol, 2-fluoroethanol, succinic acid) or **opposite-charge attraction** (e.g., $\text{R}_3\text{N}^+\text{ CH}_2\text{ CH}_2\text{ COO}^-$) is possible, **gauche** becomes more stable than anti.
- **Trap 3: Including eclipsed conformers in the dipole moment average.**
  - *Wrong:* Trying to assign mole fractions to eclipsed conformers when calculating $\mu_{\text{net}}$.
  - *Right:* Only **stable conformers** (anti and gauche) are considered in $\mu_{\text{net}} = \mu_a x_a + \mu_g x_g$ with $x_a + x_g = 1$.

---

## Quick Check (Try It Yourself)

1. How many skew conformations exist between the eclipsed and staggered conformations of ethane, and what is the stability order among staggered, skew, and eclipsed forms?

<details>
<summary>Show Answer & Explanation</summary>

There are **infinite** skew conformations between the eclipsed and staggered forms of ethane. The stability order is:

$$
\text{Staggered} > \text{Skew} > \text{Eclipsed}
$$

</details>

2. In the potential energy diagram of propane ($\text{CH}_3\text{ CH}_2\text{ CH}_3$) from $0^\circ$ to $360^\circ$, at which angles do the potential energy minima occur?

<details>
<summary>Show Answer & Explanation</summary>

The potential energy minima correspond to the **staggered** conformations, which occur at **$60^\circ$, $180^\circ$, and $300^\circ$** (while the eclipsed maxima occur at $0^\circ, 120^\circ, 240^\circ$, and $360^\circ$).

</details>

3. Why is the **gauche** conformation of 2-fluoroethanol ($\text{HO CH}_2\text{ CH}_2\text{ F}$) more stable than its **anti** conformation, whereas for disodium succinate ($\text{NaOOC CH}_2\text{ CH}_2\text{ COONa}$) the **anti** conformation is more stable?

<details>
<summary>Show Answer & Explanation</summary>

In 2-fluoroethanol, the $-\text{OH}$ and $-\text{F}$ groups form a stabilizing **intramolecular hydrogen bond** in the gauche form ($60^\circ$ apart), making gauche more stable than anti. In disodium succinate, the two negatively charged $-\text{COO}^-$ groups experience strong **electrostatic repulsion** in the gauche form, so they stay $180^\circ$ apart in the **anti** conformation.

</details>

