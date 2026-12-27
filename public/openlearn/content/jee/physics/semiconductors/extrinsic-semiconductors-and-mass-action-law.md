## Introduction

Pure semiconductors like silicon ($\text{Si}$) and germanium ($\text{Ge}$) are terrible conductors at room temperature. In pure silicon, only about $1$ atom out of $10^{12}$ contributes a free electron to the conduction band at room temperature, and in pure germanium, only about $1$ atom out of $10^9$ does so. If every electronic chip relied on pure semiconductors alone, modern smartphones, computers, and solar cells would barely conduct any useful current.

To make semiconductors practical, engineers intentionally introduce tiny, controlled amounts of specific impurity atoms into the crystal a process called **doping**. Think of doping like adding a pinch of salt to pure distilled water: pure water hardly conducts electricity, but a tiny pinch of salt dramatically boosts its conductivity without changing the fact that it is still water.

Before diving in, make sure you are comfortable with two basic ideas from intrinsic semiconductors:
- **Valence band (VB)** and **Conduction band (CB)** separated by an energy gap $E_g$.
- **Free electrons** (negative charge carriers in the CB, concentration $n_e$) and **holes** (vacancies in the VB acting as positive charge carriers, concentration $n_h$), where $n_e = n_h = n_i$ in a pure (intrinsic) semiconductor.

## Doping and Extrinsic Semiconductors

**Doping** is the deliberate addition of desirable impurity atoms (called **dopants**) to a pure semiconductor to increase its electrical conductivity in a controlled manner. A doped semiconductor is called an **extrinsic semiconductor**.

![Diagram showing P-type and N-type doping in a pure silicon crystal lattice](assets/silicon-doping-p-and-n.webp)
*Figure: Comparison of P-type (trivalent) and N-type (pentavalent) doping in a pure silicon crystal lattice.*

```mermaid
flowchart TD
    A[Semiconductor] --> B[Intrinsic Semiconductor<br/>Pure Si or Ge<br/>ne = nh = ni]
    A --> C[Extrinsic Semiconductor<br/>Doped Semiconductor]
    C --> D[N-Type<br/>Pentavalent Donor Impurity ND<br/>P, As, Sb, Bi<br/>ne >> nh]
    C --> E[P-Type<br/>Trivalent Acceptor Impurity NA<br/>B, Al, In, Ga<br/>nh >> ne]
```

Because we want to boost conductivity without ruining the host crystal, doping follows strict physical rules:
- **Tiny concentration:** The impurity added is roughly $1\text{ part per million (ppm)}$, typically in a doping ratio of $\text{Impure} : \text{Pure}$ between $1 : 10^6$ and $1 : 10^{10}$ (commonly around $1 : 10^8$), and never more than $1\%$ of the crystal atoms.
- **Lattice substitution:** Each dopant atom must take the position of a semiconductor atom in the crystal lattice.
- **Matching atomic size:** The size of the dopant atom must be nearly the same as that of the host crystal atom ($\text{Si}$ or $\text{Ge}$) so that the crystalline lattice structure is not distorted.
- **Doping methods:** The two main methods of doping are the **alloy method** and the **diffusion method** (diffusion is the best and most widely used).

Depending on whether the dopant has five valence electrons or three valence electrons, we get two types of extrinsic semiconductors: **N-type** and **P-type**.

## N-Type Semiconductor

### N-Type Semiconductor (Pentavalent Doping)

When a pure semiconductor ($\text{Si}$ or $\text{Ge}$, each having $4$ valence electrons) is doped with a **pentavalent impurity** elements from Group 15 with $5$ valence electrons such as Phosphorus ($\text{P}$), Arsenic ($\text{As}$), Antimony ($\text{Sb}$), or Bismuth ($\text{Bi}$) we obtain an **N-type semiconductor**.

![Lattice diagram of an N-type semiconductor with a pentavalent donor atom and free electron](assets/n-type-semiconductor-svg.webp)
*Figure: N-type semiconductor crystal lattice showing a pentavalent donor impurity providing a free electron.*

Here is what happens inside the crystal lattice:
- Four out of the five valence electrons of the impurity atom form covalent bonds with the four surrounding $\text{Si}$ (or $\text{Ge}$) atoms.
- The fifth electron is loosely bound and easily set free for conduction.
- Because these impurity atoms donate free electrons ($e^-$) to the crystal, they are called **donor impurities**, and their concentration (number per unit volume) is denoted by $N_D$.
- After donating one electron, the neutral donor atom becomes a positively charged ion locked into the crystal lattice called an **immobile positive donor ion** (for example, $\text{As}^+$).

Because each donor atom supplies one free electron without creating a corresponding hole, the number of free electrons becomes vastly larger than the number of thermally generated holes:

$$
n_e \gg n_h \quad \text{and} \quad n_e \approx N_D
$$

In an N-type semiconductor:
- **Majority charge carriers:** Free electrons ($e^-$).
- **Minority charge carriers:** Holes ($h$).
- **Total current:** $I = I_e + I_h \approx I_e$ (conduction is mainly due to electrons).
- **Conductivity:** Since $n_e \gg n_h$, the general conductivity $\sigma = e(n_e \mu_e + n_h \mu_h)$ simplifies to:

$$
\sigma = \frac{1}{\rho} \approx e n_e \mu_e
$$

### Donor Impurity Energy Level

In the energy band diagram of an N-type semiconductor, the fifth valence electrons of the donor atoms occupy a discrete energy state called the **donor impurity level**, located **just below the conduction band (CB)**. Because this energy gap below the CB is very small, even thermal energy at room temperature easily excites donor electrons into the conduction band.

## P-Type Semiconductor

### P-Type Semiconductor (Trivalent Doping)

When a pure semiconductor ($\text{Si}$ or $\text{Ge}$) is doped with a **trivalent impurity** elements from Group 13 with $3$ valence electrons such as Boron ($\text{B}$), Aluminium ($\text{Al}$), Indium ($\text{In}$), or Gallium ($\text{Ga}$) we obtain a **P-type semiconductor**.

![Lattice diagram of a P-type semiconductor with a trivalent acceptor atom and hole](assets/p-type-semiconductor-svg.webp)
*Figure: P-type semiconductor crystal lattice showing a trivalent acceptor impurity creating a hole.*

Inside the crystal lattice:
- The three outermost valence electrons of the trivalent impurity atom form covalent bonds with three of the four surrounding $\text{Si}$ (or $\text{Ge}$) atoms, leaving the fourth bond incomplete.
- To complete this fourth bond, the impurity atom accepts a bonded electron from a neighboring $\text{Si}$–$\text{Si}$ covalent bond, which creates a **hole** in the valence band.
- Because these impurity atoms accept electrons from the valence band, they are called **acceptor impurities**, and their concentration is denoted by $N_A$.
- After accepting an electron, the neutral acceptor atom acquires a negative charge and remains fixed in the lattice as an **immobile negative acceptor ion** (for example, $\text{Al}^-$).

Because each acceptor atom creates a hole without adding a free electron, holes far outnumber thermally generated free electrons:

$$
n_h \gg n_e \quad \text{and} \quad n_h \approx N_A
$$

In a P-type semiconductor:
- **Majority charge carriers:** Holes ($h$).
- **Minority charge carriers:** Free electrons ($e^-$).
- **Total current:** $I = I_e + I_h \approx I_h$ (conduction is mainly due to holes).
- **Conductivity:** Since $n_h \gg n_e$, the conductivity simplifies to:

$$
\sigma = \frac{1}{\rho} \approx e n_h \mu_h
$$

### Acceptor Impurity Energy Level

In the energy band diagram of a P-type semiconductor, the trivalent impurity introduces a discrete **acceptor impurity level** located **just above the valence band (VB)**. Electrons from the valence band easily jump into this nearby acceptor level, leaving mobile holes behind in the valence band.

## Comparison of Intrinsic, N-Type, and P-Type Semiconductors

A crucial fact that often surprises first-time learners is **electrical neutrality**: even though an N-type semiconductor has an excess of negative free electrons, the crystal as a whole is **electrically neutral** because every extra free electron is balanced by an immobile positive donor ion. Similarly, a P-type semiconductor is **electrically neutral** because every extra hole is balanced by an immobile negative acceptor ion.

![N-type and P-type doping crystal lattices alongside their energy band diagrams](assets/n-and-p-doping-bands.webp)
*Figure: Crystal lattice substitution and corresponding energy level diagrams for N-type and P-type doped semiconductors.*

| Property | Intrinsic Semiconductor | N-Type Semiconductor | P-Type Semiconductor |
| :--- | :--- | :--- | :--- |
| **Material / Dopant** | Pure $\text{Si}$ or $\text{Ge}$ (no impurity) | Pure $\text{Si}$ or $\text{Ge}$ + pentavalent donor ($N_D$: $\text{P}, \text{As}, \text{Sb}, \text{Bi}$) | Pure $\text{Si}$ or $\text{Ge}$ + trivalent acceptor ($N_A$: $\text{B}, \text{Al}, \text{In}, \text{Ga}$) |
| **Impurity Energy Level** | None | Donor level just below CB | Acceptor level just above VB |
| **Immobile Ions** | None | Positive donor ions | Negative acceptor ions |
| **Carrier Concentrations** | $n_e = n_h = n_i$ | $n_h \ll n_e$ ($N_D \approx n_e$) | $n_h \gg n_e$ ($N_A \approx n_h$) |
| **Majority / Minority Carriers** | Equal electrons and holes | Majority: Electrons; Minority: Holes | Majority: Holes; Minority: Electrons |
| **Current ($I = I_e + I_h$)** | Due to both electrons and holes | Mainly due to electrons ($I \approx I_e$) | Mainly due to holes ($I \approx I_h$) |
| **Conductivity ($\sigma = 1/\rho$)** | $e n_i (\mu_e + \mu_h)$ | $\approx e n_e \mu_e$ | $\approx e n_h \mu_h$ |
| **Electrical Neutrality** | Entirely neutral | Entirely neutral | Entirely neutral |

## Electron-Hole Recombination and Mass Action Law

### Electron-Hole Recombination

Inside any semiconductor at a nonzero temperature, two opposing processes happen continuously:
1. **Generation:** Thermal energy breaks covalent bonds, creating free electron-hole pairs.
2. **Electron-hole recombination:** A covalent bond can be completed when an electron is shared from a neighboring atom or received from the conduction band. When a free electron from the conduction band drops into a hole in the valence band, both the free electron and the hole vanish. This process is called **electron-hole recombination**.

At **thermal equilibrium**, the rate of generation of charge carriers equals the rate of recombination of charge carriers, maintaining steady concentrations of free electrons ($n_e$) and holes ($n_h$).

### Derivation of the Mass Action Law

Recombination happens when a free electron collides with a hole. The more free electrons ($n_e$) or holes ($n_h$) there are in a unit volume, the higher the probability that they will collide and recombine. Therefore, for a given semiconductor, the rate of recombination is directly proportional to both $n_e$ and $n_h$:

$$
\text{Rate of recombination} \propto n_e \times n_h
$$

Introducing a proportionality constant $R$ called the **recombination coefficient**, we write:

$$
\text{Rate of recombination} = R \, n_e n_h
$$

According to thermodynamics, $R$ remains constant for a given solid as long as its crystalline lattice structure stays the same (at a fixed temperature).

Now consider the **intrinsic** (undoped) semiconductor at the same temperature, where $n_e = n_h = n_i$:

$$
\text{Rate of recombination (intrinsic)} = R \, n_i^2
$$

At thermal equilibrium, the rate of thermal generation equals the rate of recombination:

$$
\text{Rate of generation} = R \, n_i^2
$$

Because the thermal generation of electron-hole pairs depends on temperature and the host crystal and not on small amounts of doping the generation rate in an **extrinsic** semiconductor at the same temperature is still $R \, n_i^2$. Equating the rate of recombination in the doped semiconductor to the rate of generation at thermal equilibrium gives:

$$
R \, n_e n_h = R \, n_i^2
$$

Dividing both sides by $R$ yields the **Mass Action Law**:

$$
n_e n_h = n_i^2
$$

**Physical meaning:** Under thermal equilibrium, the product of the free electron concentration $n_e$ and the hole concentration $n_h$ is a constant equal to $n_i^2$, **independent of the amount of doping** by donor or acceptor impurities. When you dope a crystal to increase $n_e$ (N-type), the increased electron population speeds up recombination, which automatically drives down the minority hole concentration $n_h$ so that $n_e n_h = n_i^2$ still holds!

## Progressive Worked Examples

### Example 1: Minority Carrier Concentration in an N-Type Semiconductor

A pure silicon crystal has an intrinsic carrier concentration of $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$ at room temperature. It is doped with phosphorus atoms to a donor concentration of $N_D = 5.0 \times 10^{22}\text{ m}^{-3}$. Find the concentrations of majority and minority charge carriers in the doped crystal.

**Idea / Strategy:** Phosphorus is a pentavalent donor impurity, so it creates an N-type semiconductor where $n_e \approx N_D$. Then apply the Mass Action Law $n_e n_h = n_i^2$ to find the minority hole concentration $n_h$.

1. Identify the majority carrier concentration:

$$
n_e \approx N_D = 5.0 \times 10^{22}\text{ m}^{-3}
$$

2. Apply the Mass Action Law $n_e n_h = n_i^2$ to solve for $n_h$:

$$
n_h = \frac{n_i^2}{n_e}
$$

3. Substitute the given values:

$$
n_h = \frac{(1.5 \times 10^{16})^2}{5.0 \times 10^{22}} = \frac{2.25 \times 10^{32}}{5.0 \times 10^{22}} = 4.5 \times 10^{9}\text{ m}^{-3}
$$

Notice that $n_h \ll n_e$ ($4.5 \times 10^{9}\text{ m}^{-3} \ll 5.0 \times 10^{22}\text{ m}^{-3}$). The majority electron concentration is $5.0 \times 10^{22}\text{ m}^{-3}$ and the minority hole concentration is $4.5 \times 10^{9}\text{ m}^{-3}$.

---

### Example 2: Comparing Conductivities of Intrinsic and P-Type Germanium

A germanium sample has $n_i = 2.5 \times 10^{19}\text{ m}^{-3}$, electron mobility $\mu_e = 0.39\text{ m}^2\text{ V}^{-1}\text{ s}^{-1}$, and hole mobility $\mu_h = 0.19\text{ m}^2\text{ V}^{-1}\text{ s}^{-1}$. It is doped with indium to an acceptor concentration of $N_A = 1.0 \times 10^{23}\text{ m}^{-3}$. Calculate (a) the minority electron concentration, (b) the conductivity of the intrinsic germanium, and (c) the conductivity of the P-type germanium. (Take $e = 1.6 \times 10^{-19}\text{ C}$.)

**Idea / Strategy:** Indium is a trivalent acceptor impurity, producing a P-type semiconductor with $n_h \approx N_A$. Use the Mass Action Law for $n_e$, then use $\sigma_{\text{int}} = e n_i (\mu_e + \mu_h)$ and $\sigma_P \approx e n_h \mu_h$.

1. Find the minority electron concentration using $n_h \approx N_A = 1.0 \times 10^{23}\text{ m}^{-3}$ and the Mass Action Law:

$$
n_e = \frac{n_i^2}{n_h} = \frac{(2.5 \times 10^{19})^2}{1.0 \times 10^{23}} = \frac{6.25 \times 10^{38}}{1.0 \times 10^{23}} = 6.25 \times 10^{15}\text{ m}^{-3}
$$

2. Calculate the intrinsic conductivity:

$$
\sigma_{\text{int}} = e n_i (\mu_e + \mu_h)
$$

$$
\sigma_{\text{int}} = (1.6 \times 10^{-19})(2.5 \times 10^{19})(0.39 + 0.19) = 4.0 \times 0.58 = 2.32\text{ S m}^{-1}
$$

3. Calculate the P-type conductivity (since $n_h \gg n_e$):

$$
\sigma_P \approx e n_h \mu_h = (1.6 \times 10^{-19})(1.0 \times 10^{23})(0.19) = 3.04 \times 10^{3}\text{ S m}^{-1}
$$

Doping increased the conductivity by more than $1300$ times!

---

### Example 3: Finding Doping Ratio and Current Contribution

In an N-type silicon crystal at room temperature, the atomic density of silicon is $5.0 \times 10^{28}\text{ atoms m}^{-3}$ and $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$. If silicon is doped with arsenic at a doping ratio of $1 : 10^8$, find (a) the donor concentration $N_D$, (b) the hole concentration $n_h$, and (c) the ratio of electron current to hole current $\frac{I_e}{I_h}$ if $\mu_e = 0.135\text{ m}^2\text{ V}^{-1}\text{ s}^{-1}$ and $\mu_h = 0.048\text{ m}^2\text{ V}^{-1}\text{ s}^{-1}$.

**Idea / Strategy:** First convert the doping ratio into $N_D$, then use the Mass Action Law to get $n_h$. Since $I_e = n_e e A v_e = n_e e A \mu_e E$ and $I_h = n_h e A \mu_h E$, the current ratio is simply $\frac{n_e \mu_e}{n_h \mu_h}$.

1. Calculate the donor concentration $N_D$:

$$
N_D = \frac{5.0 \times 10^{28}}{10^8} = 5.0 \times 10^{20}\text{ m}^{-3}
$$

2. Since $n_e \approx N_D$, find the minority hole concentration $n_h$:

$$
n_h = \frac{n_i^2}{n_e} = \frac{(1.5 \times 10^{16})^2}{5.0 \times 10^{20}} = \frac{2.25 \times 10^{32}}{5.0 \times 10^{20}} = 4.5 \times 10^{11}\text{ m}^{-3}
$$

3. Compute the current ratio $\frac{I_e}{I_h}$:

$$
\frac{I_e}{I_h} = \frac{n_e e A \mu_e E}{n_h e A \mu_h E} = \frac{n_e \mu_e}{n_h \mu_h}
$$

$$
\frac{I_e}{I_h} = \frac{5.0 \times 10^{20} \times 0.135}{4.5 \times 10^{11} \times 0.048} = \frac{6.75 \times 10^{19}}{2.16 \times 10^{10}} = 3.125 \times 10^{9}
$$

This confirms why $I = I_e + I_h \approx I_e$ in an N-type semiconductor: the electron current is over three billion times larger than the hole current.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Mass Action Law** | $n_e n_h = n_i^2$ | Product of electron and hole concentrations at thermal equilibrium ($\text{m}^{-6}$) |
| **Rate of Recombination** | $\text{Rate} = R \, n_e n_h$ | $R$ is the recombination coefficient (constant for a given crystal lattice) |
| **N-Type Approximation** | $n_e \approx N_D, \quad n_h \ll n_e$ | $N_D$: pentavalent donor concentration ($\text{m}^{-3}$) |
| **P-Type Approximation** | $n_h \approx N_A, \quad n_e \ll n_h$ | $N_A$: trivalent acceptor concentration ($\text{m}^{-3}$) |
| **Total Current** | $I = I_e + I_h$ | $I \approx I_e$ (N-type), $I \approx I_h$ (P-type) ($\text{A}$) |
| **Conductivity (General)** | $\sigma = e(n_e \mu_e + n_h \mu_h)$ | $\mu_e, \mu_h$: electron and hole mobilities; $\sigma = 1/\rho$ ($\text{S m}^{-1}$) |
| **Conductivity (N-Type / P-Type)** | $\sigma_N \approx e n_e \mu_e, \quad \sigma_P \approx e n_h \mu_h$ | Dominant majority-carrier conductivity ($\text{S m}^{-1}$) |

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| Thinking an N-type semiconductor is negatively charged and a P-type semiconductor is positively charged. | Both N-type and P-type semiconductors are **entirely electrically neutral**. Mobile majority carriers are balanced by immobile donor ($+$) or acceptor ($-$) ions. |
| Assuming doping increases *both* $n_e$ and $n_h$, or that $n_h$ stays equal to $n_i$ in N-type material. | By the Mass Action Law ($n_e n_h = n_i^2$), increasing $n_e$ *decreases* $n_h$ below $n_i$ so that their product stays $n_i^2$. |
| Confusing the positions of donor and acceptor energy levels in band diagrams. | The **donor level** is just below the **conduction band (CB)**; the **acceptor level** is just above the **valence band (VB)**. |
| Swapping pentavalent and trivalent dopants. | **Pentavalent** ($\text{P}, \text{As}, \text{Sb}, \text{Bi}$) $\rightarrow$ Donor $\rightarrow$ **N-type**. **Trivalent** ($\text{B}, \text{Al}, \text{In}, \text{Ga}$) $\rightarrow$ Acceptor $\rightarrow$ **P-type**. |

## Quick Check (Try It Yourself)

**Question 1:** Pure silicon ($n_i = 1.5 \times 10^{16}\text{ m}^{-3}$) is doped with boron to a concentration of $N_A = 4.5 \times 10^{22}\text{ m}^{-3}$. Identify the type of extrinsic semiconductor formed and calculate the minority carrier concentration.

<details>
<summary>Show Answer & Explanation</summary>

Boron ($\text{B}$) is a trivalent acceptor impurity, so it forms a **P-type semiconductor** with majority carrier (hole) concentration $n_h \approx N_A = 4.5 \times 10^{22}\text{ m}^{-3}$.

Using the Mass Action Law $n_e n_h = n_i^2$:

$$
n_e = \frac{n_i^2}{n_h} = \frac{(1.5 \times 10^{16})^2}{4.5 \times 10^{22}} = \frac{2.25 \times 10^{32}}{4.5 \times 10^{22}} = 5.0 \times 10^{9}\text{ m}^{-3}
$$

The minority carrier (electron) concentration is $5.0 \times 10^{9}\text{ m}^{-3}$.

</details>

**Question 2:** Why does the acceptor impurity energy level lie just above the valence band rather than just below the conduction band?

<details>
<summary>Show Answer & Explanation</summary>

A trivalent acceptor atom has only $3$ valence electrons and needs $1$ more electron to complete its $4$ covalent bonds with neighboring $\text{Si}$ or $\text{Ge}$ atoms. It accepts a bonded electron from the **valence band**, which requires very little energy. Therefore, its empty energy state (the acceptor level) sits **just above the valence band**, making it easy for valence band electrons to jump into it and leave behind mobile holes.

</details>

**Question 3:** If a P-type semiconductor has $n_h \gg n_e$, why is it still electrically neutral?

<details>
<summary>Show Answer & Explanation</summary>

Each trivalent acceptor atom enters the crystal as a neutral atom. When it accepts an electron from the valence band to create a mobile hole (effective charge $+e$), the acceptor atom itself becomes an **immobile negative acceptor ion** (charge $-e$). Thus, the total positive charge (holes) equals the total negative charge (immobile acceptor ions plus minority electrons), keeping the crystal **entirely neutral**.

</details>

