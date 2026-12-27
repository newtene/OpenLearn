## Introduction

Every atom in the universe has an extraordinarily tiny, dense core at its center: the **nucleus**. Understanding the structure, size, and density of this core is the starting point of **Nuclear Physics** the branch of physics that deals with the study of the nucleus.

To picture the scale of a nucleus, imagine an entire football stadium representing a single atom. In that analogy, the nucleus would be smaller than a marble sitting on the center spot, yet it would hold almost the entire mass of the stadium. Despite its tiny size, the matter inside a nucleus is packed to an astonishingly high density hundreds of trillions of times denser than water and that density stays nearly the same whether you look at a light carbon nucleus or a heavy iron nucleus.

### Prerequisites

Before diving in, you should be comfortable with:
- Basic atomic structure (positive core surrounded by electrons)
- Exponential and cube-root arithmetic (for example, evaluating $A^{1/3}$)
- Coulomb's law for electrostatic potential energy between two point charges: $U = \frac{q_1 q_2}{4\pi\varepsilon_0 r}$

---

## Discovery and Structure of the Nucleus

The atomic nucleus was discovered by **Ernest Rutherford**, who showed that almost all the mass and all the positive charge of an atom are concentrated in a tiny central volume.

![Rutherford planetary model of the atom showing electrons orbiting a central nucleus](assets/rutherford-atom-model.webp)
*Figure: Rutherford's nuclear model of the atom, with electrons orbiting a tiny central positively charged nucleus.*

### Nucleons: Protons and Neutrons

Inside the nucleus, there are two types of constituent particles, collectively called **nucleons**:

![Schematic representation of an atomic nucleus made of protons and neutrons](content/jee/chemistry/some-basic-concepts-of-chemistry/assets/atomic-nucleus.webp)
*Figure: An atomic nucleus composed of tightly packed nucleons: protons (red) and neutrons (blue).*

1. **Proton ($p$):** Discovered by **Goldstein**, the proton carries a positive electric charge of $+e$. Its mass is
   
   

$$
m_p = 1.6726231 \times 10^{-27}\text{ kg}
$$

2. **Neutron ($n$):** Discovered by **J. Chadwick in 1932**, the neutron is an electrically neutral particle (zero charge). Its mass is
   
   

$$
m_n = 1.6749286 \times 10^{-27}\text{ kg}
$$

Notice how close these two masses are: the proton is only slightly lighter than the neutron ($m_p \lesssim m_n$). Because both particles have nearly identical masses and make up the nucleus together, it is natural to count them as a single group nucleons when describing how heavy a nucleus is.

| Constituent | Discoverer | Charge | Mass ($\text{kg}$) |
| :--- | :--- | :--- | :--- |
| **Proton ($p$)** | Goldstein | $+e$ | $1.6726231 \times 10^{-27}$ |
| **Neutron ($n$)** | J. Chadwick (1932) | $0$ (Neutral) | $1.6749286 \times 10^{-27}$ |

### Nuclear Representation

To specify a particular nucleus compactly, physicists write it in the standard symbolic form:

$$
{}_Z^A X
$$

Each symbol in this notation tells you a specific piece of information:
- **$X$:** The chemical symbol of the atom (for example, $\text{C}$ for carbon or $\text{Ge}$ for germanium).
- **$Z$ (Atomic Number):** The number of protons in the nucleus.
- **$A$ (Atomic Mass Number):** The total number of nucleons in the nucleus, meaning the sum of protons and neutrons:

$$
A = \text{Number of protons} + \text{Number of neutrons} = Z + N
$$

From this, the number of neutrons $N$ in any nucleus is simply $N = A - Z$.

---

## Atomic Mass Unit and Nuclear Classifications

Measuring nuclear masses in kilograms gives inconveniently tiny numbers like $10^{-27}\text{ kg}$. Instead, nuclear physics uses a much more natural scale: the **atomic mass unit (a.m.u., or $\text{u}$)**.

### Atomic Mass Number and $1\text{ a.m.u.}$

The **Atomic Mass Number ($A$)** is the nearest integer value of the nuclear mass when expressed in atomic mass units ($\text{a.m.u.}$).

One atomic mass unit ($1\text{ a.m.u.}$) is defined as exactly $\frac{1}{12}$ of the mass of one ${}_6^{12}\text{C}$ atom at rest and in its ground state:

$$
1\text{ a.m.u.} = \frac{1}{12} \left[\text{Mass of one } {}_6^{12}\text{C atom at rest and in ground state}\right]
$$

In standard SI units and in nuclear energy-equivalent units (using $E = mc^2$), $1\text{ a.m.u.}$ equals:

$$
1\text{ a.m.u.} = 1.6603 \times 10^{-27}\text{ kg} = 931.478\text{ MeV}/c^2
$$

On this scale, the mass of a single proton and the mass of a single neutron are each approximately $1\text{ a.m.u.}$:

$$
m_p \approx m_n \approx 1\text{ a.m.u.}
$$

### Isotopes, Isotones, and Isobars

Nuclei can be grouped into three important families depending on which count protons ($Z$), neutrons ($N$), or total nucleons ($A$) they share.

![Diagram comparing the three isotopes of hydrogen with one proton and zero, one, or two neutrons](assets/hydrogen-isotopes.webp)
*Figure: The three isotopes of hydrogen, illustrating nuclei with the same proton number (Z = 1) but different neutron numbers (N = 0, 1, 2).*

```mermaid
flowchart TD
    A["Nuclear Classifications"] --> B["Isotopes: Same Z, Different N"]
    A --> C["Isotones: Same N, Different Z"]
    A --> D["Isobars: Same A, Different Z"]
```

- **Isotopes:** Nuclei having the **same number of protons ($Z$)** but **different numbers of neutrons ($N$)** (and therefore different mass numbers $A$). For example, ${}_{10}^{20}\text{Ne}$, ${}_{10}^{21}\text{Ne}$, and ${}_{10}^{22}\text{Ne}$ all have $Z = 10$ protons, with $10$, $11$, and $12$ neutrons respectively.
- **Isotones:** Nuclei with the **same neutron number ($N$)** but **different atomic numbers ($Z$)**.
- **Isobars:** Nuclei with the **same mass number ($A$)** but **different atomic numbers ($Z$)**.

| Classification | Same Quantity | Different Quantity |
| :--- | :--- | :--- |
| **Isotopes** | Atomic number ($Z$, protons) | Neutron number ($N$) and mass number ($A$) |
| **Isotones** | Neutron number ($N = A - Z$) | Atomic number ($Z$) and mass number ($A$) |
| **Isobars** | Mass number ($A = Z + N$) | Atomic number ($Z$) and neutron number ($N$) |

---

## Nuclear Size and Radius Formula

A nucleus is extraordinarily small its size is on the order of $10^{-15}\text{ m}$, a length scale so common in nuclear physics that it has its own name: the **fermi ($\text{fm}$)**, where $1\text{ fm} = 10^{-15}\text{ m}$.

Because nucleons pack together like nearly incompressible spheres, adding more nucleons increases the *volume* of the nucleus proportionally to the total nucleon count $A$. Since the volume of a sphere of radius $R$ is $\frac{4}{3}\pi R^3$, having $V \propto A$ means $R^3 \propto A$, or $R \propto A^{1/3}$.

### Formula for Nuclear Radius

Experimentally, the radius $R$ of a nucleus with mass number $A$ is given by:

$$
R = R_0 A^{1/3}
$$

where:
- **$R_0 = 1.1 \times 10^{-15}\text{ m} = 1.1\text{ fm}$** is an empirical constant.
- **$A$** is the atomic mass number of the atom.

---

## Nuclear Density

If the volume of a nucleus grows proportionally to the number of nucleons $A$, and its mass also grows proportionally to $A$, what happens to the **density** (mass divided by volume)? The $A$ in the numerator and the $A$ in the denominator should cancel out! Let us derive this step by step.

### Step-by-Step Derivation of Nuclear Density

### Step 1: Write Mass and Volume in Terms of $A$

Taking the mass of each nucleon as approximately $m_p$, the total mass of a nucleus with $A$ nucleons is:

$$
\text{Mass} \approx A m_p
$$

Modeling the nucleus as a sphere of radius $R = R_0 A^{1/3}$, its volume is:

$$
\text{Volume} = \frac{4}{3}\pi R^3 = \frac{4}{3}\pi \left(R_0 A^{1/3}\right)^3 = \frac{4}{3}\pi R_0^3 A
$$

### Step 2: Divide Mass by Volume

$$
\rho = \frac{\text{Mass}}{\text{Volume}} \approx \frac{A m_p}{\frac{4}{3}\pi R^3} = \frac{A m_p}{\frac{4}{3}\pi (R_0 A^{1/3})^3} = \frac{3 m_p}{4\pi R_0^3}
$$

Notice that **$A$ cancels completely**, and **$Z$ never appears** in the expression.

### Step 3: Substitute the Numerical Values

Using $m_p \approx 1.67 \times 10^{-27}\text{ kg}$, $\pi \approx 3.14$, and $R_0 = 1.1 \times 10^{-15}\text{ m}$:

$$
\rho = \frac{3 \times 1.67 \times 10^{-27}}{4 \times 3.14 \times (1.1 \times 10^{-15})^3} \approx 3 \times 10^{17}\text{ kg/m}^3
$$

This leads to a fundamental conclusion: **nuclei of almost all atoms have almost the same density, because nuclear density is independent of both the mass number ($A$) and the atomic number ($Z$).**

---

## Progressive Worked Examples

### Example 1: Calculating the Radius of a Germanium Nucleus

Calculate the radius of a ${}^{70}\text{Ge}$ nucleus.

**Idea / Strategy:** Identify the mass number $A$ directly from the superscript and substitute it into $R = R_0 A^{1/3}$ with $R_0 = 1.1\text{ fm}$.

**Step 1: Identify $A$ and $R_0$.**
- Mass number $A = 70$
- Empirical constant $R_0 = 1.1\text{ fm}$

**Step 2: Apply the nuclear radius formula.**

$$
R = R_0 A^{1/3} = (1.1\text{ fm})(70)^{1/3}
$$

**Step 3: Evaluate the cube root and multiply.**
Since $(70)^{1/3} \approx 4.12$:

$$
R = (1.1\text{ fm})(4.12) = 4.53\text{ fm}
$$

The radius of the ${}^{70}\text{Ge}$ nucleus is **$4.53\text{ fm}$**.

---

### Example 2: Electrostatic Potential Energy of Two Touching Carbon-12 Nuclei

Calculate the electric potential energy of interaction due to electric repulsion between two nuclei of ${}^{12}\text{C}$ when they "touch" each other at the surface.

**Idea / Strategy:** First find the radius $R$ of one ${}^{12}\text{C}$ nucleus. When two identical spherical nuclei touch at their surfaces, the center-to-center separation is $r = 2R$. Then use Coulomb's potential energy formula $U = \frac{q_1 q_2}{4\pi\varepsilon_0 r}$ with $q_1 = q_2 = Ze$.

**Step 1: Find the radius of one ${}^{12}\text{C}$ nucleus.**
For ${}^{12}\text{C}$, $A = 12$ and atomic number $Z = 6$:

$$
R = R_0 A^{1/3} = (1.1\text{ fm})(12)^{1/3} = 2.52\text{ fm}
$$

**Step 2: Find the center-to-center separation when they touch.**

$$
r = 2R = 2 \times 2.52\text{ fm} = 5.04\text{ fm} = 5.04 \times 10^{-15}\text{ m}
$$

**Step 3: Compute the electrostatic potential energy.**
Each ${}^{12}\text{C}$ nucleus has charge $q = 6e = 6 \times 1.6 \times 10^{-19}\text{ C}$, and $\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N-m}^2/\text{C}^2$:

$$
U = \frac{q_1 q_2}{4\pi\varepsilon_0 r} = \frac{(9 \times 10^9\text{ N-m}^2/\text{C}^2)(6 \times 1.6 \times 10^{-19}\text{ C})^2}{5.04 \times 10^{-15}\text{ m}}
$$

$$
U = 1.64 \times 10^{-12}\text{ J}
$$

**Step 4: Convert Joules to $\text{MeV}$.**
Using $1\text{ MeV} = 1.6 \times 10^{-13}\text{ J}$:

$$
U = \frac{1.64 \times 10^{-12}\text{ J}}{1.6 \times 10^{-13}\text{ J/MeV}} = 10.2\text{ MeV}
$$

The electric potential energy of interaction is **$10.2\text{ MeV}$**.

---

### Example 3: Average Atomic Mass of Neon Isotopes

The three stable isotopes of neon ${}_{10}^{20}\text{Ne}$, ${}_{10}^{21}\text{Ne}$, and ${}_{10}^{22}\text{Ne}$ have respective natural abundances of $90.51\%$, $0.27\%$, and $9.22\%$. The atomic masses of the three isotopes are $19.99\text{ u}$, $20.99\text{ u}$, and $22\text{ u}$, respectively. Obtain the average atomic mass of neon.

**Idea / Strategy:** The average atomic mass is the weighted average of the individual isotope masses, weighted by their percentage abundances.

**Step 1: Set up the weighted-average formula.**

$$
m = \frac{(\% \text{ abundance}_1 \times m_1) + (\% \text{ abundance}_2 \times m_2) + (\% \text{ abundance}_3 \times m_3)}{100}
$$

**Step 2: Substitute the given abundances and masses.**

$$
m = \frac{90.51 \times 19.99 + 0.27 \times 20.99 + 9.22 \times 22}{100}
$$

**Step 3: Compute the final value.**

$$
m = 20.18\text{ u}
$$

The average atomic mass of neon is **$20.18\text{ u}$**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Nucleon Count** | $A = Z + N$ | $A$: mass number, $Z$: protons, $N$: neutrons |
| **Atomic Mass Unit** | $1\text{ a.m.u.} = \frac{1}{12} m({}_6^{12}\text{C})$ | $1.6603 \times 10^{-27}\text{ kg} = 931.478\text{ MeV}/c^2$ |
| **Nuclear Radius** | $R = R_0 A^{1/3}$ | $R_0 = 1.1 \times 10^{-15}\text{ m} = 1.1\text{ fm}$ |
| **Nuclear Density** | $\rho = \frac{3 m_p}{4\pi R_0^3}$ | $\approx 3 \times 10^{17}\text{ kg/m}^3$ (independent of $A$ and $Z$) |
| **Average Atomic Mass** | $m = \frac{\sum (\%_i \times m_i)}{100}$ | Weighted average over isotopes (in $\text{u}$) |

---

## Common Mistakes and JEE Traps

1. **Thinking heavier nuclei are denser:**
   - *Wrong:* Assuming ${}^{238}\text{U}$ has a higher nuclear density than ${}^{12}\text{C}$ because it has more nucleons.
   - *Right:* Nuclear density $\rho = \frac{3 m_p}{4\pi R_0^3} \approx 3 \times 10^{17}\text{ kg/m}^3$ is **independent of $A$ and $Z$**; all nuclei have nearly the same density.

2. **Confusing radius scaling with volume scaling:**
   - *Wrong:* Writing $R \propto A$ when comparing two nuclei.
   - *Right:* Volume is proportional to $A$, so radius scales as the **cube root**: $R \propto A^{1/3}$.

3. **Using $R$ instead of $2R$ when two nuclei touch:**
   - *Wrong:* Using $r = R$ in Coulomb's formula $U = \frac{q_1 q_2}{4\pi\varepsilon_0 r}$ for two touching nuclei.
   - *Right:* The distance between the *centers* of two touching spheres of radius $R$ is $r = 2R$.

4. **Mixing up Isotones and Isobars:**
   - *Wrong:* Thinking isotones have the same mass number $A$.
   - *Right:* Iso**t**ones have the same **n**eutron number $N = A - Z$, whereas Iso**b**ars have the same mass number $A$.

---

## Quick Check (Try It Yourself)

**Question 1:** A nucleus is represented as ${}_{13}^{27}\text{Al}$. How many protons, neutrons, and nucleons does it contain?

<details>
<summary>Show Answer & Explanation</summary>

From the notation ${}_Z^A X$, we have $Z = 13$ and $A = 27$.

- **Protons:** $Z = 13$
- **Total nucleons:** $A = 27$
- **Neutrons:** $N = A - Z = 27 - 13 = 14$

</details>

**Question 2:** What is the ratio of the nuclear radius of ${}^{64}\text{Cu}$ to that of ${}^{27}\text{Al}$?

<details>
<summary>Show Answer & Explanation</summary>

Using $R = R_0 A^{1/3}$, the constant $R_0$ cancels in the ratio:

$$
\frac{R_1}{R_2} = \left(\frac{A_1}{A_2}\right)^{1/3} = \left(\frac{64}{27}\right)^{1/3} = \frac{4}{3}
$$

The ratio of their radii is **$4:3$**.

</details>

**Question 3:** Two nuclei have mass numbers $A_1 = 16$ and $A_2 = 128$. What is the ratio of their nuclear densities $\rho_1 : \rho_2$?

<details>
<summary>Show Answer & Explanation</summary>

Because nuclear density $\rho = \frac{3 m_p}{4\pi R_0^3}$ is independent of the mass number $A$ and atomic number $Z$, both nuclei have essentially the same density:

$$
\rho_1 : \rho_2 = 1 : 1
$$

</details>

