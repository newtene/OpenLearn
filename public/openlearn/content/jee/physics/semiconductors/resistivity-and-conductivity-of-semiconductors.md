# Resistivity and Conductivity of Semiconductors

## Introduction

Why can a tiny silicon microchip power a smartphone, while a copper wire of the exact same size just carries current without doing any computation? The secret lies in how **electrical conductivity** ($\sigma$) and **resistivity** ($\rho$) behave inside conductors versus semiconductors. Metals have fixed, enormous numbers of free electrons, so their conductivity is always high and drops slightly as they heat up. Semiconductors sit in an intermediate zone: at absolute zero ($0\text{ K}$) a pure semiconductor acts like a perfect insulator, yet at room temperature or when spiked with a trace impurity its conductivity can jump by hundreds of thousands of times.

Think of charge flow like commuters moving along a highway. **Carrier concentration** ($n$) is the number of cars on the road, while **mobility** ($\mu$) measures how easily each car weaves through traffic when pushed by an electric field. A wide-open highway with only a few cars carries little traffic, and a packed road where cars are stuck bumper-to-bumper moves slowly. Total traffic flow the **current density** ($J$) depends on both how many carriers are present and how fast they drift.

Before diving in, make sure you are comfortable with basic Ohm's law ($V = IR$), the definition of electric current ($I = q/t$), and the idea of an electric field ($E = V/\ell$) across a uniform material.

---

## Conduction in Conductors

In a metallic conductor, there is an abundance of free electrons. When no external battery is connected, these electrons move randomly in all directions, so the net current is zero. Once a potential difference $V$ is applied across a conductor of length $\ell$ and uniform cross-sectional area $A$, a uniform electric field $E = \frac{V}{\ell}$ is set up inside it. Under this field, the free electrons acquire a steady average velocity called the **drift velocity** ($v_d$).

### Relating Current and Drift Velocity

Imagine a cylindrical conductor of cross-sectional area $A$ with $n$ free electrons per unit volume (called the electron number density). In a small time interval $\Delta t$, every electron drifts a distance $v_d \Delta t$. Therefore, all free electrons inside a cylinder of volume $A v_d \Delta t$ cross a given cross-section in time $\Delta t$.

Since each electron carries charge of magnitude $e$, the total charge $\Delta Q$ crossing the area in time $\Delta t$ is:

$$
\Delta Q = n e A v_d \Delta t
$$

Dividing by $\Delta t$ gives the electric current $I = \frac{\Delta Q}{\Delta t}$:

$$
I = n e A v_d
$$

### Current Density and Mobility

To describe how concentrated the current is at any point inside the material, we define **current density** ($J$) as the current flowing per unit cross-sectional area, measured in $\text{A/m}^2$:

$$
J = \frac{I}{A} = n e v_d
$$

How fast do the electrons drift for a given electric field? **Mobility** ($\mu$) measures the ease with which charge carriers drift in an electric field. Numerically, it is the drift velocity per unit electric field:

$$
\mu = \frac{v_d}{E}
$$

Rearranging this gives $v_d = \mu E$. Substituting $v_d = \mu E$ into the current density equation connects $J$ directly to the electric field $E$:

$$
J = n e \mu E
$$

### Conductivity and Resistivity of a Conductor

From Ohm's law, the resistance of a conductor of length $\ell$, cross-sectional area $A$, and resistivity $\rho$ is $R = \frac{\rho \ell}{A}$. Using $I = \frac{V}{R}$ and $E = \frac{V}{\ell}$:

$$
J = \frac{I}{A} = \frac{V}{R A} = \frac{V}{\left(\frac{\rho \ell}{A}\right) A} = \frac{1}{\rho} \frac{V}{\ell} = \frac{1}{\rho} E
$$

Since **electrical conductivity** ($\sigma$) is defined as the inverse of resistivity ($\sigma = \frac{1}{\rho}$, with S.I. unit $\text{ohm}^{-1}\text{m}^{-1}$ or $\text{mho/m}$), we obtain the microscopic form of Ohm's law:

$$
J = \sigma E
$$

Comparing $J = \sigma E$ with $J = n e \mu E$ gives the fundamental expression for the conductivity of a conductor:

$$
\sigma = \frac{1}{\rho} = n e \mu
$$

---

## Energy Bands and Temperature Behavior

Before moving to semiconductors, it helps to compare conductors, semiconductors, and insulators side by side. In a solid, atomic energy levels split into bands: the **valence band (VB)** contains bonded electrons that do not conduct current, while the **conduction band (CB)** contains free electrons that carry current. The gap between them is the **forbidden energy gap** ($E_g$).

![Comparison of valence band, conduction band, and band gap in metals, semiconductors, and insulators](content/jee/chemistry/solid-state/assets/band-gap-comparison.webp)
*Figure: Energy band comparison showing overlapping bands in metals, a small forbidden gap in semiconductors, and a wide gap in insulators.*

| Property | Conductor | Semiconductor | Insulator |
| :--- | :--- | :--- | :--- |
| Resistivity ($\rho$) | $10^{-2}$ to $10^{-8}\text{ }\Omega\text{m}$ | $10^{-5}$ to $10^{6}\text{ }\Omega\text{m}$ | $10^{11}$ to $10^{19}\text{ }\Omega\text{m}$ |
| Conductivity ($\sigma$) | $10^{2}$ to $10^{8}\text{ mho/m}$ | $10^{5}$ to $10^{-6}\text{ mho/m}$ | $10^{-11}$ to $10^{-19}\text{ mho/m}$ |
| Temp. coefficient ($\alpha$) | Positive | Negative | Negative |
| Charge carriers | Free electrons | Electrons and holes | No current |
| Forbidden gap ($E_g$) | $\approx 0\text{ eV}$ (bands overlap) | $\approx 1\text{ eV}$ ($\text{Si}: 1.1\text{ eV}$, $\text{Ge}: 0.7\text{ eV}$) | $\ge 3\text{ eV}$ |

Because conductors have a positive temperature coefficient of resistance ($\alpha > 0$), heating a metal increases its resistance. In a semiconductor, $\alpha$ is negative: as temperature rises, covalent bonds break, more electrons jump from the valence band to the conduction band, and resistance decreases.

---

## Conduction in Semiconductors

Unlike metals, semiconductors conduct electricity through **two** types of charge carriers:

1. **Free electrons** moving in the conduction band (concentration $n_e$, drift velocity $v_e$, mobility $\mu_e$).
2. **Holes** moving in the valence band (concentration $n_h$, drift velocity $v_h$, mobility $\mu_h$). A hole is a deficiency of an electron in a covalent bond and acts as a positive charge carrier of charge $+e$.

Notice two key properties of holes versus electrons:
- Because holes move through the breaking and making of covalent bonds in the valence band, a hole's effective mass is greater than an electron's, so **electron mobility is higher than hole mobility** ($\mu_e > \mu_h$).
- Mobility depends relatively weakly on temperature, whereas carrier concentrations in semiconductors depend strongly on temperature.

### General Conductivity Formula for Any Semiconductor

When an external electric field $E$ is applied across a semiconductor of cross-sectional area $A$, electrons drift opposite to $E$ and holes drift along $E$. Because their charges have opposite signs, both streams produce conventional current in the **same direction** (along $E$). Thus, the total current is the sum of the conduction-band electron current $I_e$ and the valence-band hole current $I_h$:

$$
I = I_e + I_h = n_e e A v_e + n_h e A v_h = e A (n_e v_e + n_h v_h)
$$

Dividing both sides by $A$ gives the total current density:

$$
J = \frac{I}{A} = e (n_e v_e + n_h v_h)
$$

Replacing $v_e = \mu_e E$ and $v_h = \mu_h E$, and using $J = \sigma E$:

$$
\sigma E = e (n_e \mu_e + n_h \mu_h) E
$$

Canceling $E$ from both sides yields the master conductivity equation for semiconductors:

$$
\sigma = \frac{1}{\rho} = e (n_e \mu_e + n_h \mu_h) = \sigma_e + \sigma_h
$$

where $\sigma_e = n_e e \mu_e$ is the electron conductivity and $\sigma_h = n_h e \mu_h$ is the hole conductivity.

### Mass Action Law

At thermal equilibrium, electron-hole pairs are continuously generated by thermal energy and simultaneously lost through recombination. The **mass action law** states that the product of free electron concentration $n_e$ and hole concentration $n_h$ is a constant equal to the square of the intrinsic carrier concentration $n_i$, independent of doping:

$$
n_e n_h = n_i^2
$$

Now let us apply the general conduction equations to the three types of semiconductors.

---

### Intrinsic Semiconductors

An **intrinsic semiconductor** is a semiconductor in its purest form (such as pure $\text{Si}$ or $\text{Ge}$), free from any impurity. At $0\text{ K}$, all covalent bonds are complete, the valence band is full, the conduction band is empty, and it behaves as a perfect insulator.

![Conduction and valence bands in an intrinsic semiconductor above 0 K showing equal electrons and holes](assets/intrinsic-semiconductor-bands.webp)
*Figure: At temperatures above 0 K, thermal excitation promotes electrons from the valence band to the conduction band, leaving behind an equal number of holes.*

At room temperature ($300\text{ K}$), thermal energy breaks some covalent bonds, creating equal numbers of free electrons and holes:

$$
n_e = n_h = n_i
$$

(Often simply written $n_e = n_h = n$.) Substituting $n_e = n_h = n$ into the general current density and conductivity formulas gives:

$$
J = n e (v_e + v_h)
$$

$$
\sigma = \frac{1}{\rho} = e n (\mu_e + \mu_h)
$$

At temperature $T$ (in kelvin), the intrinsic carrier concentration varies as $n = A T^{3/2} \exp\left(-\frac{E_g}{2kT}\right)$, where $k = 1.38 \times 10^{-23}\text{ J/K}$ is the Boltzmann constant. As temperature rises, $n$ increases rapidly, so $\sigma$ increases and $\rho$ decreases.

---

### P-type Semiconductors

When a pure semiconductor ($\text{Si}$ or $\text{Ge}$) is doped with a **trivalent acceptor impurity** (such as $\text{B}$, $\text{Al}$, $\text{In}$, or $\text{Ga}$, with acceptor concentration $N_A$), each impurity atom accepts a valence electron from a neighboring bond and creates a hole. This makes holes the majority carriers and electrons the minority carriers:

![Energy band diagram of a P-type semiconductor showing acceptor levels and majority holes in the valence band](assets/p-type-semiconductor-bands.webp)
*Figure: In a P-type semiconductor, acceptor states near the valence band capture electrons, creating a large concentration of majority holes.*

$$
n_h \gg n_e \quad (n_h \approx N_A)
$$

Because $n_h \gg n_e$, the tiny electron term in $J$ and $\sigma$ can be neglected:

$$
J \approx e n_h v_h
$$

$$
\sigma = \frac{1}{\rho} \approx e n_h \mu_h
$$

---

### N-type Semiconductors

When a pure semiconductor is doped with a **pentavalent donor impurity** (such as $\text{As}$, with donor concentration $N_D$), each impurity atom donates a free electron to the crystal. This makes electrons the majority carriers and holes the minority carriers:

![Crystal lattice diagrams of P-type and N-type doped silicon showing extra electrons and holes](assets/silicon-doping-p-and-n.webp)
*Figure: Substitution of pentavalent donor atoms (N-type) introduces free electrons, while trivalent acceptor atoms (P-type) introduce holes into the silicon lattice.*

$$
n_e \gg n_h \quad (n_e \approx N_D)
$$

Neglecting the tiny hole contribution gives:

$$
J \approx e n_e v_e
$$

$$
\sigma = \frac{1}{\rho} \approx e n_e \mu_e
$$

```mermaid
flowchart TD
    A["Semiconductor Conduction: sigma = e(ne*mu_e + nh*mu_h)"] --> B["Intrinsic (Pure): ne = nh = n"]
    A --> C["Extrinsic (Doped): ne * nh = ni^2"]
    B --> B1["sigma = en(mu_e + mu_h)"]
    C --> D["P-type (Trivalent Acceptor NA): nh >> ne"]
    C --> E["N-type (Pentavalent Donor ND): ne >> nh"]
    D --> D1["sigma ≈ e * nh * mu_h"]
    E --> E1["sigma ≈ e * ne * mu_e"]
```

---

## Progressive Worked Examples

### Example 1: Drift Velocity, Mobility, and Conductivity in a Conductor

A uniform copper wire of length $\ell = 2.0\text{ m}$ and cross-sectional area $A = 1.0 \times 10^{-6}\text{ m}^2$ has a free electron density $n = 8.0 \times 10^{28}\text{ m}^{-3}$. When a potential difference $V = 0.40\text{ V}$ is applied across its ends, a steady current $I = 3.2\text{ A}$ flows. Find (a) the current density $J$, (b) the drift velocity $v_d$, (c) the electron mobility $\mu$, and (d) the conductivity $\sigma$ of the wire. (Take $e = 1.6 \times 10^{-19}\text{ C}$.)

**Idea / Strategy:** Start with the macroscopic definitions $J = I/A$ and $E = V/\ell$, then use $J = n e v_d$ to extract $v_d$, $\mu = v_d / E$ to find mobility, and $\sigma = J/E = n e \mu$ to find conductivity.

**Step 1   Current density ($J$):**

$$
J = \frac{I}{A} = \frac{3.2}{1.0 \times 10^{-6}} = 3.2 \times 10^{6}\text{ A/m}^2
$$

**Step 2   Drift velocity ($v_d$):**

$$
v_d = \frac{J}{n e} = \frac{3.2 \times 10^{6}}{(8.0 \times 10^{28})(1.6 \times 10^{-19})} = \frac{3.2 \times 10^{6}}{1.28 \times 10^{10}} = 2.5 \times 10^{-4}\text{ m/s}
$$

**Step 3   Electric field ($E$) and mobility ($\mu$):**

$$
E = \frac{V}{\ell} = \frac{0.40}{2.0} = 0.20\text{ V/m}
$$

$$
\mu = \frac{v_d}{E} = \frac{2.5 \times 10^{-4}}{0.20} = 1.25 \times 10^{-3}\text{ m}^2\text{/(V s)}
$$

**Step 4   Conductivity ($\sigma$):**

$$
\sigma = n e \mu = (8.0 \times 10^{28})(1.6 \times 10^{-19})(1.25 \times 10^{-3}) = 1.6 \times 10^{7}\text{ mho/m}
$$

---

### Example 2: Conductivity and Resistivity of Intrinsic Silicon

At $300\text{ K}$, pure silicon has an intrinsic carrier concentration $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$. The electron and hole mobilities are $\mu_e = 0.135\text{ m}^2\text{/(V s)}$ and $\mu_h = 0.048\text{ m}^2\text{/(V s)}$. Calculate the conductivity $\sigma$ and resistivity $\rho$ of intrinsic silicon at $300\text{ K}$.

**Idea / Strategy:** In an intrinsic semiconductor, $n_e = n_h = n_i$, so both electrons and holes contribute equally to carrier count, and their mobilities add: $\sigma = e n_i (\mu_e + \mu_h)$.

**Step 1   Sum the mobilities:**

$$
\mu_e + \mu_h = 0.135 + 0.048 = 0.183\text{ m}^2\text{/(V s)}
$$

**Step 2   Calculate conductivity ($\sigma$):**

$$
\sigma = e n_i (\mu_e + \mu_h) = (1.6 \times 10^{-19})(1.5 \times 10^{16})(0.183)
$$

$$
\sigma = (2.4 \times 10^{-3})(0.183) = 4.392 \times 10^{-4}\text{ mho/m}
$$

**Step 3   Calculate resistivity ($\rho$):**

$$
\rho = \frac{1}{\sigma} = \frac{1}{4.392 \times 10^{-4}} \approx 2.28 \times 10^{3}\text{ }\Omega\text{m}
$$

---

### Example 3: Effect of Doping and the Mass Action Law

The silicon sample from Example 2 ($n_i = 1.5 \times 10^{16}\text{ m}^{-3}$, $\mu_e = 0.135\text{ m}^2\text{/(V s)}$, $\mu_h = 0.048\text{ m}^2\text{/(V s)}$) is doped with pentavalent arsenic atoms to a donor concentration $N_D = 1.0 \times 10^{22}\text{ m}^{-3}$. Find (a) the type of semiconductor formed, (b) the electron and hole concentrations, and (c) the new conductivity $\sigma$ and resistivity $\rho$.

**Idea / Strategy:** Pentavalent doping produces an N-type semiconductor with $n_e \approx N_D$. Use the mass action law $n_e n_h = n_i^2$ to verify that $n_e \gg n_h$, then apply $\sigma \approx e n_e \mu_e$.

**Step 1   Identify semiconductor type and majority carrier concentration:**

Pentavalent arsenic is a donor impurity, so the crystal becomes an **N-type semiconductor**. Since $N_D \gg n_i$, the electron concentration is:

$$
n_e \approx N_D = 1.0 \times 10^{22}\text{ m}^{-3}
$$

**Step 2   Find minority carrier (hole) concentration using the mass action law:**

$$
n_h = \frac{n_i^2}{n_e} = \frac{(1.5 \times 10^{16})^2}{1.0 \times 10^{22}} = \frac{2.25 \times 10^{32}}{1.0 \times 10^{22}} = 2.25 \times 10^{10}\text{ m}^{-3}
$$

Notice that $n_e = 1.0 \times 10^{22}\text{ m}^{-3}$ is twelve orders of magnitude larger than $n_h = 2.25 \times 10^{10}\text{ m}^{-3}$, confirming $n_e \gg n_h$.

**Step 3   Calculate new conductivity and resistivity:**

$$
\sigma \approx e n_e \mu_e = (1.6 \times 10^{-19})(1.0 \times 10^{22})(0.135) = 216\text{ mho/m}
$$

$$
\rho = \frac{1}{\sigma} = \frac{1}{216} \approx 4.63 \times 10^{-3}\text{ }\Omega\text{m}
$$

Doping increased the conductivity from $4.392 \times 10^{-4}\text{ mho/m}$ to $216\text{ mho/m}$ a factor of nearly $5 \times 10^5$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Current in conductor | $I = n e A v_d$ | $n$: electron density ($\text{m}^{-3}$), $A$: area ($\text{m}^2$), $v_d$: drift velocity ($\text{m/s}$) |
| Carrier mobility | $\mu = \frac{v_d}{E}$ | Drift velocity per unit electric field ($\text{m}^2\text{/(V s)}$) |
| Current density (conductor) | $J = \frac{I}{A} = n e v_d = n e \mu E = \sigma E$ | Current per unit area ($\text{A/m}^2$ or $\text{amp/m}^2$) |
| Conductivity (conductor) | $\sigma = \frac{1}{\rho} = n e \mu$ | Inverse of resistivity ($\text{ohm}^{-1}\text{m}^{-1}$ or $\text{mho/m}$) |
| Conductivity (general semiconductor) | $\sigma = e (n_e \mu_e + n_h \mu_h)$ | Sum of electron and hole contributions ($\text{mho/m}$) |
| Mass action law | $n_e n_h = n_i^2$ | Constant carrier product at thermal equilibrium ($\text{m}^{-6}$) |
| Intrinsic semiconductor | $n_e = n_h = n$, $J = n e (v_e + v_h)$, $\sigma = e n (\mu_e + \mu_h)$ | Pure semiconductor; equal electron and hole densities |
| P-type semiconductor | $n_h \gg n_e$, $J \approx e n_h v_h$, $\sigma \approx e n_h \mu_h$ | Trivalent acceptor doping ($n_h \approx N_A$) |
| N-type semiconductor | $n_e \gg n_h$, $J \approx e n_e v_e$, $\sigma \approx e n_e \mu_e$ | Pentavalent donor doping ($n_e \approx N_D$) |

---

## Common Mistakes and JEE Traps

1. **Assuming electrons and holes have the same mobility:**
   - **Wrong:** Setting $\mu_e = \mu_h$ when comparing N-type and P-type semiconductors of equal doping concentration.
   - **Right:** Electron mobility is always higher than hole mobility ($\mu_e > \mu_h$) because holes move via covalent bond breaking and making and have a larger effective mass. Therefore, for equal doping ($N_D = N_A$), an N-type semiconductor has higher conductivity than a P-type semiconductor.

2. **Subtracting hole current from electron current:**
   - **Wrong:** Writing $I = I_e - I_h$ because electrons and holes drift in opposite directions.
   - **Right:** Electrons carry negative charge and drift opposite to $E$, while holes carry positive charge and drift along $E$. Both produce conventional current in the **same direction**, so $I = I_e + I_h$ and $\sigma = e(n_e \mu_e + n_h \mu_h)$.

3. **Thinking doping makes a semiconductor electrically charged:**
   - **Wrong:** Assuming an N-type semiconductor is negatively charged and a P-type semiconductor is positively charged.
   - **Right:** Both N-type and P-type semiconductors are **entirely electrically neutral** because each extra electron is balanced by a stationary positive donor ion, and each extra hole is balanced by a stationary negative acceptor ion.

4. **Confusing the temperature dependence of conductors and semiconductors:**
   - **Wrong:** Assuming resistance always increases when a material is heated.
   - **Right:** Metals have a positive temperature coefficient ($\alpha > 0$), so heating increases their resistance. Semiconductors have a negative temperature coefficient ($\alpha < 0$), so heating breaks more covalent bonds, increases carrier density $n$, and **decreases** resistance.

---

## Quick Check (Try It Yourself)

1. A silicon crystal ($n_i = 1.5 \times 10^{16}\text{ m}^{-3}$) is doped with indium (a trivalent impurity) to an acceptor concentration $N_A = 4.5 \times 10^{21}\text{ m}^{-3}$. Find the electron concentration $n_e$ in this doped crystal.

<details>
<summary>Show Answer & Explanation</summary>

Indium is a trivalent acceptor, so the crystal becomes P-type with $n_h \approx N_A = 4.5 \times 10^{21}\text{ m}^{-3}$. Using the mass action law $n_e n_h = n_i^2$:

$$
n_e = \frac{n_i^2}{n_h} = \frac{(1.5 \times 10^{16})^2}{4.5 \times 10^{21}} = \frac{2.25 \times 10^{32}}{4.5 \times 10^{21}} = 5.0 \times 10^{10}\text{ m}^{-3}
$$

</details>

2. Two identical silicon bars are doped separately to the same majority carrier concentration of $10^{22}\text{ m}^{-3}$ one with arsenic (N-type) and one with boron (P-type). Which bar has lower resistivity, and why?

<details>
<summary>Show Answer & Explanation</summary>

The **N-type bar (arsenic-doped)** has lower resistivity (higher conductivity). Since both bars have the same majority carrier concentration ($n_e = n_h = 10^{22}\text{ m}^{-3}$), $\sigma_N \approx e n_e \mu_e$ and $\sigma_P \approx e n_h \mu_h$. Because electron mobility is higher than hole mobility ($\mu_e > \mu_h$), $\sigma_N > \sigma_P$, which means $\rho_N < \rho_P$.

</details>

3. In a series circuit containing a battery, an ammeter, a resistor, and a semiconductor strip $S$, the temperature of strip $S$ is reduced. What happens to the ammeter reading?

<details>
<summary>Show Answer & Explanation</summary>

The **ammeter reading decreases**. Because semiconductors have a negative temperature coefficient of resistance ($\alpha < 0$), reducing the temperature of strip $S$ reduces the number of thermally generated charge carriers and increases its resistance, which lowers the circuit current.

</details>

