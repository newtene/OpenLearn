## Introduction

Every smartphone, laptop, and solar panel relies on ultra-pure semiconductor crystals most commonly **silicon ($\text{Si}$)** and **germanium ($\text{Ge}$)** whose electrical conductivity can be controlled with remarkable precision. Before we add any impurities to engineer devices like diodes and transistors, we must understand how a completely pure semiconductor behaves on its own and how temperature transforms it from a perfect insulator into a conductor.

Think of a crowded theater where every single seat is occupied and no one is allowed to stand in the aisles. Because nobody can move from seat to seat, there is no flow of people. Now imagine that a little heat makes a few people stand up and step into the open aisle. Suddenly, two things can happen: the people in the aisle can walk freely, and the empty seats they left behind allow seated people nearby to shift over one seat at a time. In a pure semiconductor, those "people in the aisle" are **free electrons**, and the "empty seats" are **holes**.

To get the most out of this lesson, you should be familiar with basic atomic structure (valence electrons and covalent bonds), Ohm's law ($V = IR$), and the difference between conductors and insulators.

---

## What Is an Intrinsic Semiconductor?

An **intrinsic semiconductor** is a semiconductor in its purest possible form, completely free from any type of impurity atom. The two classic elemental examples are pure **silicon ($\text{Si}$)** and pure **germanium ($\text{Ge}$)**.

In an isolated atom, electrons occupy discrete, quantized energy levels. However, inside a solid crystal, atoms sit close together and interact with their neighbors. By **Pauli's exclusion principle**, the sharp energy levels of the outermost shells split and spread out into continuous ranges of allowed energies called **energy bands**.

- **Valence Band (VB):** The range of energies possessed by bonded valence electrons. Electrons in this band are tied to atoms and cannot produce current on their own. The valence band is either completely or partially filled, never empty.
- **Conduction Band (CB):** The range of energies possessed by free, conducting electrons. Electric current flows when electrons occupy this band. If the conduction band is completely empty, no conduction is possible.
- **Forbidden Energy Gap ($\Delta E_g$):** The energy gap between the bottom of the conduction band and the top of the valence band, where no free electron can exist:

$$
\Delta E_g = (CB)_{\min} - (VB)_{\max}
$$

For semiconductors, the forbidden energy gap is small typically $\Delta E_g \le 1\text{ eV}$ approximately. Specifically, for silicon $E_g = 1.1\text{ eV}$, and for germanium $E_g = 0.7\text{ eV}$. As temperature increases, this forbidden energy gap decreases very slightly.

---

## Covalent Bonding Structure of Silicon and Germanium

To see why pure $\text{Si}$ and $\text{Ge}$ behave the way they do, look at how their atoms bond in a crystal lattice. Both silicon and germanium are tetravalent elements: each atom has a **$+4$ core** (nucleus plus inner-shell electrons) surrounded by **four valence (bonding) electrons**.

![Two-dimensional schematic of a pure silicon crystal lattice showing +4 cores sharing pairs of valence electrons in covalent bonds.](assets/silicon-crystal-structure-svg.webp)
*Figure: Covalent bonding in a pure silicon crystal: each tetravalent atom shares four valence electrons with its four nearest neighbors.*

Each atom shares one valence electron with each of its four nearest neighbors, forming **four strong covalent bonds**. Every atom thus achieves a stable octet of eight shared electrons around it, locking all valence electrons into place when the crystal is undisturbed.

---

## Energy Bands and Temperature Effects

Unlike metals whose resistance increases when heated semiconductors show the exact opposite behavior. Raising the temperature of a semiconductor supplies thermal energy that liberates charge carriers, **decreasing its resistance** and giving it a **negative temperature coefficient of resistance ($\alpha < 0$)**.

![Energy band diagram of a semiconductor showing the valence band, forbidden energy gap, and conduction band.](assets/bandgap-in-semiconductor-svg.webp)
*Figure: Energy band structure of a semiconductor showing the valence band separated from the conduction band by a small forbidden energy gap.*

### Behaviour at Absolute Zero (0 K)

At absolute zero ($T = 0\text{ K}$), there is zero thermal energy available to disturb the crystal lattice:

- All covalent bonds are completely intact and very strong.
- There are **no free electrons** anywhere in the crystal.
- The **valence band is completely filled**, and the **conduction band is completely empty**.
- Because no electron has enough energy to cross the forbidden energy gap $\Delta E_g$, an intrinsic semiconductor behaves as a **perfect insulator** at $0\text{ K}$.

### Behaviour at Room Temperature (300 K) and Above

As the temperature rises above $0\text{ K}$ (for example, to room temperature, $300\text{ K}$), atoms in the lattice vibrate with thermal energy. Some valence electrons gain energy greater than the forbidden energy gap $E_g$, break free from their covalent bonds, and jump from the valence band into the conduction band:

![Band diagram of an intrinsic semiconductor above 0 K showing thermally excited electrons in the conduction band and equal numbers of holes in the valence band.](assets/intrinsic-semiconductor-bands.webp)
*Figure: Above 0 K, thermal energy excites valence electrons across the band gap into the conduction band, leaving behind an equal number of holes in the valence band.*

- The **valence band becomes partially empty**, and the **conduction band becomes partially filled**.
- Even a weak external electric field can now move these free electrons, so the crystal behaves as a **poor conductor**.
- At room temperature, thermal bond-breaking is still rare: in silicon, only about **1 out of $10^{12}$** $\text{Si}$ atoms releases an electron from VB to CB; in germanium (which has a smaller band gap of $0.7\text{ eV}$), about **1 out of $10^9$** $\text{Ge}$ atoms releases an electron.

The concentration $n$ of electrons reaching the conduction band from the valence band at absolute temperature $T$ (in kelvin) is given by:

$$
n = A T^{3/2} \exp\left(-\frac{E_g}{2kT}\right)
$$

where $A$ is a material-dependent constant, $E_g$ is the forbidden energy gap between CB and VB, and $k = 1.38 \times 10^{-23}\text{ J/K}$ is Boltzmann's constant. Because $T$ appears in the denominator of the negative exponent, even a modest increase in temperature causes an exponential rise in the number of free charge carriers.

| Temperature | Covalent Bonds | Valence Band (VB) | Conduction Band (CB) | Electrical Behaviour |
| :--- | :--- | :--- | :--- | :--- |
| $0\text{ K}$ (Absolute zero) | All bonds complete; no free electrons | Completely filled | Completely empty | Perfect insulator |
| $300\text{ K}$ and above | Some bonds broken by thermal energy | Partially empty (holes present) | Partially filled (free electrons present) | Poor conductor (conductivity rises with $T$) |

---

## Concept of a Hole and Intrinsic Carrier Concentration

When a valence electron breaks free from a covalent bond at a lattice site (say, **Site 1**) and jumps to the conduction band, it leaves behind an **electron vacancy** in the valence band. This deficiency of an electron in the valence band is called a **hole**.

Although a hole has no physical particle of its own, it acts as a **virtual (imaginary) positive charge carrier** with an effective charge of $+e$. How does a hole move? Imagine an electron from a neighboring intact covalent bond at **Site 2** jumps into the vacancy at **Site 1** to complete that bond. Now Site 1 is complete, and the vacancy appears at Site 2. Through this continuous breaking and making of covalent bonds, the hole appears to drift through the crystal in the direction opposite to the valence electrons.

Because hole motion relies on bound valence electrons hopping from bond to bond rather than moving freely through the conduction band:

- The **effective mass of a hole is greater** than that of a free electron.
- The **mobility of a hole is less** than that of a free electron ($\mu_h < \mu_e$).

### Equal Electron and Hole Concentrations

In an intrinsic semiconductor, every free electron promoted to the conduction band leaves behind exactly one hole in the valence band. Therefore, the concentration of free electrons ($n_e$) is always equal to the concentration of holes ($n_h$). This common value is called the **intrinsic carrier concentration ($n_i$)**:

$$
n_e = n_h = n_i
$$

At the same time, free electrons from the conduction band can fall back into holes in the valence band a process called **electron-hole recombination**. At thermal equilibrium, the rate of thermal generation of electron-hole pairs equals the rate of recombination, maintaining a steady concentration $n_i$ and satisfying the **mass action law**:

$$
n_e n_h = n_i^2
$$

---

## Conduction Under an External Electric Field

When an intrinsic semiconductor is placed across a battery producing an external electric field $E$, both types of charge carriers respond:

- **Free electrons** in the conduction band drift opposite to the electric field $E$, creating a **conduction band current ($I_e$)**.
- **Holes** in the valence band drift in the direction of the electric field $E$, creating a **valence band current ($I_h$)**.

Because negative charges moving opposite to $E$ and positive charges moving along $E$ both constitute conventional current in the **same direction** (along $E$), the total current $I$ is the sum of the two currents:

$$
I = I_e + I_h
$$

### Step-by-Step Derivation of Conductivity

If a semiconductor sample of cross-sectional area $A$ and length $l$ carries free electrons of drift speed $v_e$ and holes of drift speed $v_h$, then:

$$
I_e = n_e e A v_e
$$

$$
I_h = n_h e A v_h
$$

Adding the two currents gives the total current:

$$
I = e A (n_e v_e + n_h v_h)
$$

From Ohm's law, $I = \frac{V}{R} = \frac{V A}{\rho l} = \sigma E A$, where $\rho$ is resistivity, $\sigma = \frac{1}{\rho}$ is electrical conductivity, and $E = \frac{V}{l}$ is the electric field. Equating the two expressions for $I$ and cancelling $A$:

$$
\sigma E = e (n_e v_e + n_h v_h)
$$

**Mobility ($\mu$)** is defined as the drift velocity per unit electric field, $\mu = \frac{v_d}{E}$, so $v_e = \mu_e E$ and $v_h = \mu_h E$. Substituting these into the equation and cancelling $E$ yields the general conductivity formula:

$$
\sigma = e (n_e \mu_e + n_h \mu_h) = \sigma_e + \sigma_h
$$

where $\sigma_e = n_e e \mu_e$ and $\sigma_h = n_h e \mu_h$. For an intrinsic semiconductor, since $n_e = n_h = n_i$, this simplifies to:

$$
\sigma = e n_i (\mu_e + \mu_h)
$$

Although mobility $\mu$ depends relatively weakly on temperature, the intrinsic carrier concentration $n_i$ increases exponentially with temperature, which is why the overall conductivity $\sigma$ of an intrinsic semiconductor rises sharply (and resistivity $\rho$ drops) as temperature increases.

---

## Progressive Worked Examples

### Example 1: Comparing Temperature Effects on a Metal and a Semiconductor

A Platinum rod and a pure Silicon rod are both heated. What happens to their electrical resistances?

**Idea / Strategy:** Identify whether each material is a metallic conductor or a semiconductor, then apply the sign of its temperature coefficient of resistance ($\alpha$).

1. **Platinum** is a metallic conductor ($\alpha > 0$). It already has an abundance of free electrons, and heating increases lattice vibrations (collisions), so its resistivity increases according to $\rho_\theta = \rho_0 (1 + \alpha \theta)$. Therefore, the resistance of the Platinum rod **increases**.
2. **Silicon** is a semiconductor ($\alpha < 0$). Heating supplies thermal energy that breaks covalent bonds and exponentially increases the number of free electrons and holes ($n_i$). Therefore, the conductivity increases and the resistance of the Silicon rod **decreases**.

### Example 2: Calculating Conductivity and Total Current

A pure silicon sample at $300\text{ K}$ has an intrinsic carrier concentration $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$. Given $\mu_e = 0.13\text{ m}^2\text{ V}^{-1}\text{s}^{-1}$, $\mu_h = 0.05\text{ m}^2\text{ V}^{-1}\text{s}^{-1}$, and $e = 1.6 \times 10^{-19}\text{ C}$, find (a) its electrical conductivity $\sigma$, and (b) the total current $I$ when an electric field $E = 100\text{ V/m}$ is applied across a cross-sectional area $A = 2 \times 10^{-4}\text{ m}^2$.

**Idea / Strategy:** In an intrinsic semiconductor, $n_e = n_h = n_i$. Use $\sigma = e n_i (\mu_e + \mu_h)$ for conductivity, then find $I_e$ and $I_h$ separately (or use $I = \sigma E A$) to get the total current.

1. **Calculate conductivity $\sigma$:**

$$
\sigma = e n_i (\mu_e + \mu_h) = (1.6 \times 10^{-19})(1.5 \times 10^{16})(0.13 + 0.05)
$$

$$
\sigma = (2.4 \times 10^{-3})(0.18) = 4.32 \times 10^{-4}\text{ }\Omega^{-1}\text{m}^{-1}
$$

2. **Calculate drift velocities $v_e$ and $v_h$:**

$$
v_e = \mu_e E = (0.13)(100) = 13\text{ m/s}
$$

$$
v_h = \mu_h E = (0.05)(100) = 5\text{ m/s}
$$

3. **Calculate electron current $I_e$, hole current $I_h$, and total current $I$:**

$$
I_e = n_i e A v_e = (1.5 \times 10^{16})(1.6 \times 10^{-19})(2 \times 10^{-4})(13) = 6.24 \times 10^{-6}\text{ A}
$$

$$
I_h = n_i e A v_h = (1.5 \times 10^{16})(1.6 \times 10^{-19})(2 \times 10^{-4})(5) = 2.40 \times 10^{-6}\text{ A}
$$

$$
I = I_e + I_h = 6.24 \times 10^{-6} + 2.40 \times 10^{-6} = 8.64 \times 10^{-6}\text{ A}
$$

### Example 3: Fractional Current Carried by Electrons and Holes

In an intrinsic semiconductor at room temperature, the electron mobility is three times the hole mobility ($\mu_e = 3\mu_h$). What percentage of the total current is carried by electrons, and what percentage by holes?

**Idea / Strategy:** Even though $n_e = n_h = n_i$, the currents $I_e$ and $I_h$ are not equal because electrons and holes have different mobilities. Express $I_e / I$ and $I_h / I$ in terms of $\mu_e$ and $\mu_h$.

1. Write the ratio of electron current to total current using $I_e = n_i e A \mu_e E$ and $I = n_i e A (\mu_e + \mu_h) E$:

$$
\frac{I_e}{I} = \frac{\mu_e}{\mu_e + \mu_h}
$$

2. Substitute $\mu_e = 3\mu_h$:

$$
\frac{I_e}{I} = \frac{3\mu_h}{3\mu_h + \mu_h} = \frac{3}{4} = 75\%
$$

3. Find the hole contribution:

$$
\frac{I_h}{I} = 1 - \frac{I_e}{I} = \frac{1}{4} = 25\%
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Forbidden energy gap | $\Delta E_g = (CB)_{\min} - (VB)_{\max}$ | Energy gap between CB and VB ($\text{eV}$); $\text{Si}: 1.1\text{ eV}$, $\text{Ge}: 0.7\text{ eV}$ |
| Intrinsic carrier condition | $n_e = n_h = n_i$ | Free electron and hole concentrations ($\text{m}^{-3}$) |
| Mass action law | $n_e n_h = n_i^2$ | Thermal equilibrium carrier product ($\text{m}^{-6}$) |
| Carrier concentration vs. $T$ | $n = A T^{3/2} e^{-E_g / (2kT)}$ | $k = 1.38 \times 10^{-23}\text{ J/K}$, $T$ in $\text{K}$ |
| Total current | $I = I_e + I_h = e A (n_e v_e + n_h v_h)$ | Sum of CB electron and VB hole currents ($\text{A}$) |
| Drift mobility | $\mu = \frac{v_d}{E}$ | Drift speed per unit electric field ($\text{m}^2\text{ V}^{-1}\text{s}^{-1}$) |
| Electrical conductivity | $\sigma = e (n_e \mu_e + n_h \mu_h) = e n_i (\mu_e + \mu_h)$ | Intrinsic conductivity ($\Omega^{-1}\text{m}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Assuming $I_e = I_h$ in an intrinsic semiconductor:**
   - **Wrong:** Since $n_e = n_h = n_i$, electrons and holes carry equal currents ($I_e = I_h$).
   - **Right:** Although their concentrations are equal, electrons have higher mobility than holes ($\mu_e > \mu_h$), so $v_e > v_h$ and therefore $I_e > I_h$.

2. **Subtracting $I_h$ from $I_e$ because they move in opposite directions:**
   - **Wrong:** Electrons and holes move in opposite directions under an electric field, so $I = I_e - I_h = 0$.
   - **Right:** Electrons carry negative charge opposite to $\vec{E}$, while holes act as positive charges moving along $\vec{E}$. Both produce conventional current in the same direction, so $I = I_e + I_h$.

3. **Confusing semiconductor resistance with metallic resistance when heated:**
   - **Wrong:** Heating any material increases collisions and therefore increases resistance.
   - **Right:** Metals have $\alpha > 0$ (resistance increases with $T$), whereas semiconductors have $\alpha < 0$ (resistance decreases with $T$ because $n_i$ grows exponentially).

4. **Treating a hole as a real subatomic particle like a positron:**
   - **Wrong:** A hole is a physical positively charged particle inside the conduction band.
   - **Right:** A hole is a virtual charge carrier representing the absence of an electron in the **valence band**; its motion is caused by the breaking and making of covalent bonds.

---

## Quick Check (Try It Yourself)

1. A circuit consists of a battery, an ammeter, a resistor $R$, and a pure semiconductor strip $S$ connected in series. If the temperature of strip $S$ is reduced, what happens to the ammeter reading?

<details>
<summary>Show Answer & Explanation</summary>

The ammeter reading **decreases**.

When the temperature of the semiconductor strip $S$ is reduced, fewer covalent bonds break, so the intrinsic carrier concentration $n_i$ drops. As a result, the resistance of $S$ increases, total circuit resistance increases, and the current measured by the ammeter decreases.

</details>

2. At room temperature, why is the fraction of broken covalent bonds higher in pure Germanium ($1$ in $10^9$ atoms) than in pure Silicon ($1$ in $10^{12}$ atoms)?

<details>
<summary>Show Answer & Explanation</summary>

Germanium has a smaller forbidden energy gap ($E_g = 0.7\text{ eV}$) than Silicon ($E_g = 1.1\text{ eV}$).

From $n = A T^{3/2} \exp(-E_g / (2kT))$, a smaller $E_g$ makes the negative exponent smaller in magnitude, allowing a larger fraction of valence electrons to gain enough thermal energy to jump into the conduction band at $300\text{ K}$.

</details>

3. What is the state of the valence band and conduction band of an intrinsic semiconductor at $T = 0\text{ K}$, and how does it behave electrically?

<details>
<summary>Show Answer & Explanation</summary>

At $T = 0\text{ K}$, all covalent bonds are complete with no free electrons. The **valence band is completely filled**, the **conduction band is completely empty**, and the semiconductor behaves as a **perfect insulator**.

</details>

