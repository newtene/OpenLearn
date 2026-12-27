## Introduction

Every chemical property of an element why sodium reacts violently with water, why neon refuses to react at all, and why iron is magnetic comes down to how its electrons are arranged around the nucleus. In the quantum mechanical model of the atom, electrons do not travel in fixed circular tracks; instead, they occupy three-dimensional regions of space called **atomic orbitals**, each described by a wave function $\psi$.

To keep track of where an electron lives and how it behaves, chemistry uses a four-part "postal address" system: **quantum numbers**. Just as a mailing address narrows down a location from country to city, street, and apartment number, the four quantum numbers narrow down an electron's energy shell, subshell shape, spatial orientation, and spin. Combined with three filling rules, these quantum numbers let us build the complete **electronic configuration** of any atom and predict its stability and magnetic behavior.

**Prerequisites:** Before starting, you should be familiar with the basic structure of the atom (nucleus and electrons) and the idea from the quantum mechanical model that $|\psi|^2$ represents the probability density of finding an electron in a region around the nucleus.

---

## The Four Quantum Numbers

Solving the Schrödinger wave equation for the hydrogen atom naturally produces three quantum numbers $n$, $l$, and $m_l$ that define every atomic orbital. A fourth quantum number, $m_s$, describes the intrinsic spin of the electron itself.

### Principal Quantum Number ($n$)

Before looking at any formula, imagine nested spherical layers surrounding a nucleus, like the layers of an onion. The **principal quantum number ($n$)** tells you which main layer, or **shell**, an electron occupies.

- **Allowed values:** Positive integers $n = 1, 2, 3, 4, 5, 6, \dots$
- **Shell designations:** The shells are labeled with capital letters starting from $K$:

| Value of $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Designation of shell** | $K$ | $L$ | $M$ | $N$ | $O$ | $P$ |

- **Distance and energy:** $n$ indicates the average distance of the electron from the nucleus and determines its main energy level. In general, a higher value of $n$ means the electron is farther from the nucleus and has higher energy.
- **Capacity of a shell:** A shell with principal quantum number $n$ contains a total of $n^2$ orbitals. Since each orbital can hold at most $2$ electrons, the maximum number of electrons in a shell is:

$$
\text{Total orbitals in a shell} = n^2
$$

$$
\text{Maximum electrons in a shell} = 2n^2
$$

### Azimuthal Quantum Number ($l$)

Within a single energy shell, electrons do not all share the same cloud shape. Think of a floor in a building ($n$) being divided into different room types ($l$). The **azimuthal quantum number ($l$)** also called the angular momentum or subsidiary quantum number identifies the **subshell** and determines the **shape** of the orbital.

- **Allowed values:** For a given $n$, $l$ can take any integer value from $0$ to $(n - 1)$:

$$
l = 0, 1, 2, \dots, (n - 1)
$$

- **Number of subshells:** The number of subshells in a shell equals $n$. For example, when $n = 1$, $l$ can only be $0$ ($1$ subshell); when $n = 3$, $l = 0, 1, 2$ ($3$ subshells).
- **Subshell names and shapes:** Each value of $l$ corresponds to a letter notation, a historical spectroscopic name, and a characteristic orbital shape:

| Value of $l$ | Notation | Name | Shape |
| :---: | :---: | :--- | :--- |
| $l = 0$ | $s$ | Sharp | Spherical |
| $l = 1$ | $p$ | Principal | Dumbbell |
| $l = 2$ | $d$ | Diffused | Double dumbbell |
| $l = 3$ | $f$ | Fundamental | Complex |

- **Subshell energy order:** Along with $n$, $l$ determines the energy of an orbital in multi-electron atoms. Within the same shell (same $n$), the energies of the subshells increase in the order:

$$
s < p < d < f
$$

- **Capacity of a subshell:** The number of orbitals in a subshell is $(2l + 1)$, and since each orbital holds up to $2$ electrons, the maximum number of electrons in a subshell is:

$$
\text{Orbitals in a subshell} = 2l + 1
$$

$$
\text{Maximum electrons in a subshell} = 2(2l + 1)
$$

### Magnetic Quantum Number ($m$ or $m_l$)

A dumbbell-shaped $p$ orbital can point along the $x$-axis, the $y$-axis, or the $z$-axis. The **magnetic quantum number ($m$ or $m_l$)** specifies the **spatial orientation** of an orbital and counts the number of orbitals in a given subshell.

- **Allowed values:** For a given $l$, $m_l$ can take all integral values from $-l$ to $+l$, including $0$:

$$
m_l = -l, \dots, 0, \dots, +l
$$

For example, in the $N$ shell ($n = 4$), $l$ ranges from $0$ to $3$, giving the following orientations:

| Subshell ($l$) | $0$ ($s$) | $1$ ($p$) | $2$ ($d$) | $3$ ($f$) |
| :--- | :---: | :---: | :---: | :---: |
| **Values of $m_l$** | $0$ | $-1, 0, +1$ | $-2, -1, 0, +1, +2$ | $-3, -2, -1, 0, +1, +2, +3$ |
| **Possible orientations** | $1$ | $3$ | $5$ | $7$ |
| **Orbital designations** | $s$ | $p_x, p_y, p_z$ | $d_{z^2}, d_{x^2-y^2}, d_{xy}, d_{yz}, d_{xz}$ | Complex ($7$ orbitals) |

- **Degenerate orbitals:** Orbitals that share the same values of $n$ and $l$ but have different values of $m_l$ possess the exact same energy in the absence of an external electric or magnetic field. Such equal-energy orbitals of a particular subshell are called **degenerate orbitals** (for example, $2p_x$, $2p_y$, and $2p_z$ are three degenerate orbitals).

### Orbital Shapes in Three Dimensions

While $s$ orbitals are spherically symmetric around the nucleus, $p$ orbitals have two lobes separated by a nodal plane passing through the nucleus where the probability density $|\psi|^2$ is zero. The three $2p$ orbitals ($2p_x, 2p_y, 2p_z$) are mutually perpendicular.

![Boundary surface diagrams of the five d atomic orbitals](assets/d-orbitals.webp)
*Figure: The five degenerate d orbitals: four double-dumbbell orbitals (dxy, dyz, dxz, dx2-y2) and dz2 with its doughnut-shaped ring.*

![Boundary surface diagrams of spherical s and dumbbell-shaped p atomic orbitals](assets/s-p-orbitals.webp)
*Figure: Spherical s orbital and the three mutually perpendicular dumbbell-shaped p orbitals (px, py, pz).*

For $l = 2$, the minimum principal quantum number is $n = 3$ (since $l \le n - 1$). The five $3d$ orbitals ($d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}, d_{z^2}$) are all degenerate in energy; the first four share a four-lobed double-dumbbell shape, while $d_{z^2}$ has two lobes along the $z$-axis with a doughnut-shaped ring in the $xy$-plane.

### Spin Quantum Number ($s$ or $m_s$)

Even after specifying the shell, subshell, and orientation, one property remains: as an electron moves around the nucleus, it also spins about its own axis either clockwise or anticlockwise. The **spin quantum number ($s$ or $m_s$)** represents this spin direction.

- **Allowed values:** Only two values are possible:

$$
m_s = +\frac{1}{2} \quad \text{or} \quad -\frac{1}{2}
$$

- **Notation:** These two spin states are represented by vertical arrows: $\uparrow$ (spin up) and $\downarrow$ (spin down).

---

## Rules for Filling Electrons

Once we know the available orbitals, we need rules to decide which orbitals electrons enter first and how they arrange themselves. Three fundamental rules govern electron filling.

### Pauli's Exclusion Principle

Think of quantum numbers as an identification badge: no two electrons in the same atom can carry the exact same badge.

> **Pauli's Exclusion Principle:** No two electrons in an atom can have the same values of all four quantum numbers.

Because an orbital is defined by fixed values of $n$, $l$, and $m_l$, any two electrons sharing the same orbital must differ in their fourth quantum number, $m_s$. Since $m_s$ has only two possible values ($+1/2$ and $-1/2$), **an orbital can accommodate at most two electrons, and they must have opposite spins**.

For example, in the $K$ shell ($n = 1$, $l = 0$, $m_l = 0$):
- **1st electron:** $n = 1, l = 0, m_l = 0, m_s = +1/2$
- **2nd electron:** $n = 1, l = 0, m_l = 0, m_s = -1/2$

### Aufbau Principle and the $(n + l)$ Rule

The German word *Aufbau* means "building up." The **Aufbau principle** states that in the ground state of an atom, electrons are added progressively to orbitals in order of **increasing energy**, starting with the lowest-energy orbital.

![Diagonal arrow diagram showing the Aufbau order of filling atomic orbitals](assets/aufbau-principle.webp)
*Figure: The Aufbau (building-up) filling order of atomic orbitals from 1s upward.*

For multi-electron atoms, the energy filling order is:

$$
1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s < 5f < 6d < 7p
$$

Rather than memorizing this entire chain blindly, you can derive it using the **$(n + l)$ rule**:

1. **Lower $(n + l)$ means lower energy:** An orbital with a smaller value of $(n + l)$ has lower energy and fills first.
2. **Tie-breaker lower $n$ wins:** If two orbitals have the same $(n + l)$ value, the orbital with the lower value of $n$ has lower energy. For instance, comparing $2p$ ($n=2, l=1 \Rightarrow n+l=3$) and $3s$ ($n=3, l=0 \Rightarrow n+l=3$), both sum to $3$, so $2p$ has lower energy than $3s$ because $n = 2 < 3$.

**Single-electron vs. multi-electron systems:** Notice a crucial distinction! In a **single-electron (hydrogenic) system** such as $\text{H}$, $\text{He}^+$, or $\text{Li}^{2+}$, there are no electron-electron repulsions, so orbital energy depends **only on $n$**:

$$
1s < 2s = 2p < 3s = 3p = 3d < 4s = 4p = 4d = 4f \dots
$$

In **multi-electron atoms**, orbital energies depend on **both $n$ and $l$**, which splits the subshells within a shell and pushes $4s$ below $3d$.

### Hund's Rule of Maximum Multiplicity

When filling degenerate orbitals within the same subshell ($p$, $d$, or $f$), electrons avoid sharing a room if an empty room of equal energy is available and they align their spins in the same direction.

> **Hund's Rule of Maximum Multiplicity:** Pairing of electrons in the orbitals belonging to the same subshell ($p, d, f$) does not take place until each orbital belonging to that subshell has received one electron each (singly occupied). Moreover, all singly occupied orbitals must have electrons with **parallel spins**.

This maximizes the number of unpaired electrons and maximizes the **spin multiplicity**, defined as:

$$
\text{Multiplicity} = 2|S| + 1
$$

where $S$ is the total spin (the algebraic sum of $m_s$ values of the electrons in the subshell).

---

## Methods of Writing Electronic Configuration

The distribution of electrons across shells, subshells, and orbitals is called an atom's **electronic configuration**. In the standard $nl^x$ notation, $n$ is the shell number, $l$ is the subshell letter ($s, p, d, f$), and $x$ is the number of electrons in that subshell (for example, $2p^5$ means $5$ electrons in the $p$ subshell of the second shell).

There are three common ways to write configurations, illustrated below for **Lithium ($\text{Li}$, $Z = 3$)** and **Nitrogen ($\text{N}$, $Z = 7$)**:

| Element | Orbital Notation Method | Orbital Diagram Method | Condensed Form |
| :--- | :--- | :--- | :--- |
| **$\text{Li}$ ($Z = 3$)** | $1s^2\, 2s^1$ | $[\uparrow\downarrow]_{1s}\; [\uparrow]_{2s}$ | $[\text{He}]\, 2s^1$ |
| **$\text{N}$ ($Z = 7$)** | $1s^2\, 2s^2\, 2p^3$ | $1s^2\, 2s^2\, 2p_x^1\, 2p_y^1\, 2p_z^1$ or $[\uparrow\downarrow]_{1s}\; [\uparrow\downarrow]_{2s}\; [\uparrow|\uparrow|\uparrow]_{2p}$ | $[\text{He}]\, 2s^2\, 2p^3$ |

---

## Extra Stability of Half-Filled and Fully-Filled Orbitals

Most atoms strictly follow the Aufbau $(n + l)$ order. However, when two subshells such as $4s$ and $3d$ differ only slightly in energy ($4s < 3d$), an electron can shift from the lower-energy $s$ subshell to the higher-energy $d$ subshell if doing so makes the $d$ subshell **exactly half-filled ($d^5$)** or **completely filled ($d^{10}$)**.

For example:
- **Chromium ($\text{Cr}$, $Z = 24$):** $[\text{Ar}]\, 3d^5\, 4s^1$ (not $[\text{Ar}]\, 3d^4\, 4s^2$)
- **Copper ($\text{Cu}$, $Z = 29$):** $[\text{Ar}]\, 3d^{10}\, 4s^1$ (not $[\text{Ar}]\, 3d^9\, 4s^2$)

Two physical factors explain this extra stability (which is most dominant in $d$ and $f$ orbitals, i.e., $p^3, p^6, d^5, d^{10}, f^7, f^{14}$):

1. **Symmetrical distribution of electrons:** Symmetry leads to stability. Half-filled and completely filled subshells have a uniform, symmetrical distribution of electron charge around the nucleus, lowering the energy of the atom.
2. **Exchange energy:** Whenever two or more electrons with the **same spin** occupy degenerate orbitals of a subshell, they tend to exchange their positions, releasing energy called **exchange energy**. The more exchange pairs possible, the greater the energy released and the higher the stability. For $n$ electrons with parallel spins, the number of possible exchange pairs is:

$$
\text{Number of exchange pairs} = \frac{n(n - 1)}{2}
$$

---

## Exceptional Electronic Configurations

The following $13$ elements deviate from the simple Aufbau filling order due to small energy differences between $(n)s$, $(n-1)d$, and $(n-2)f$ subshells combined with exchange and symmetry stabilization:

| S.No. | Element | Atomic Number ($Z$) | Electronic Configuration |
| :---: | :---: | :---: | :--- |
| $1$ | $\text{Cr}$ | $24$ | $[\text{Ar}]\, 4s^1\, 3d^5$ |
| $2$ | $\text{Cu}$ | $29$ | $[\text{Ar}]\, 4s^1\, 3d^{10}$ |
| $3$ | $\text{Nb}$ | $41$ | $[\text{Kr}]\, 5s^1\, 4d^4$ |
| $4$ | $\text{Mo}$ | $42$ | $[\text{Kr}]\, 5s^1\, 4d^5$ |
| $5$ | $\text{Ru}$ | $44$ | $[\text{Kr}]\, 5s^1\, 4d^7$ |
| $6$ | $\text{Rh}$ | $45$ | $[\text{Kr}]\, 5s^1\, 4d^8$ |
| $7$ | $\text{Pd}$ | $46$ | $[\text{Kr}]\, 4d^{10}$ |
| $8$ | $\text{Ag}$ | $47$ | $[\text{Kr}]\, 5s^1\, 4d^{10}$ |
| $9$ | $\text{La}$ | $57$ | $[\text{Xe}]\, 6s^2\, 5d^1$ |
| $10$ | $\text{Pt}$ | $78$ | $[\text{Xe}]\, 6s^1\, 4f^{14}\, 5d^9$ |
| $11$ | $\text{Au}$ | $79$ | $[\text{Xe}]\, 6s^1\, 4f^{14}\, 5d^{10}$ |
| $12$ | $\text{Ac}$ | $89$ | $[\text{Rn}]\, 7s^2\, 6d^1$ |
| $13$ | $\text{Th}$ | $90$ | $[\text{Rn}]\, 7s^2\, 6d^2$ |

---

## Magnetic Properties and Spin-Only Magnetic Moment

A spinning electron acts like a tiny magnet. When electrons are paired ($\uparrow\downarrow$), their opposite spins cancel each other's magnetic fields. When unpaired electrons are present, the atom or ion has a net magnetic moment.

- **Paramagnetism:** Substances containing unpaired electrons are **weakly attracted** by an external magnetic field. They retain their magnetic character only while inside the magnetic field and lose it once removed.
- **Diamagnetism:** Substances that **lack unpaired electrons** (all spins paired, net spin magnetic moment $= 0$) are **weakly repelled** by a magnetic field. Examples include $\text{NaCl}$ and $\text{N}_2\text{O}_4$.

For species where orbital angular momentum contribution is excluded (such as $3d$ transition metal ions), the **spin-only magnetic moment ($\mu$)** is given by:

$$
\mu = \sqrt{n(n + 2)}\text{ B.M.}
$$

where $n$ is the **number of unpaired electrons** in the species and $\text{B.M.}$ stands for **Bohr magneton**.

---

## Worked Examples

### Example 1: Ordering Orbitals by Energy

Write the increasing order of energies of the orbitals $4s$, $3p$, $4p$, and $3d$.

**Idea / Strategy:** Calculate $(n + l)$ for each orbital. Orbitals with smaller $(n + l)$ have lower energy; if two orbitals tie in $(n + l)$, the one with the smaller $n$ has lower energy.

- For $4s$: $n = 4$, $l = 0 \implies (n + l) = 4 + 0 = 4$
- For $3p$: $n = 3$, $l = 1 \implies (n + l) = 3 + 1 = 4$
- For $4p$: $n = 4$, $l = 1 \implies (n + l) = 4 + 1 = 5$
- For $3d$: $n = 3$, $l = 2 \implies (n + l) = 3 + 2 = 5$

Comparing the $(n + l) = 4$ pair ($3p$ and $4s$), $3p$ has $n = 3 < 4$, so $3p < 4s$. Comparing the $(n + l) = 5$ pair ($3d$ and $4p$), $3d$ has $n = 3 < 4$, so $3d < 4p$.

Putting them together gives the increasing energy order:

$$
3p < 4s < 3d < 4p
$$

### Example 2: Total Spin and Spin Multiplicity

Find the total spin $S$ and spin multiplicity for each of the following electron arrangements:
(a) Three electrons with parallel spins: $+1/2, +1/2, +1/2$
(b) Three electrons with spins: $+1/2, -1/2, +1/2$
(c) Five electrons with parallel spins: $+1/2, +1/2, +1/2, +1/2, +1/2$

**Idea / Strategy:** Sum the individual $m_s$ values to find the total spin $S$, then substitute $|S|$ into $\text{Multiplicity} = 2|S| + 1$.

**(a) Three parallel spins:**

$$
S = \frac{1}{2} + \frac{1}{2} + \frac{1}{2} = \frac{3}{2}
$$

$$
\text{Multiplicity} = 2\left(\frac{3}{2}\right) + 1 = 4
$$

**(b) Two spin-up and one spin-down:**

$$
S = \frac{1}{2} - \frac{1}{2} + \frac{1}{2} = \frac{1}{2}
$$

$$
\text{Multiplicity} = 2\left(\frac{1}{2}\right) + 1 = 2
$$

**(c) Five parallel spins (as in $d^5$):**

$$
S = 5 \times \frac{1}{2} = \frac{5}{2}
$$

$$
\text{Multiplicity} = 2\left(\frac{5}{2}\right) + 1 = 6
$$

### Example 3: Counting Exchange Pairs in a $d^5$ Subshell

Calculate the total number of exchange pairs possible for $5$ electrons with parallel spins in a $d^5$ configuration, and compare it with $d^4$.

**Idea / Strategy:** Use the exchange-pair formula $\frac{n(n - 1)}{2}$ or count exchanges step by step from the first electron to the last.

Counting step by step for $d^5$ ($5$ parallel-spin electrons):
- Electron $1$ can exchange with $4$ other electrons ($4$ exchanges)
- Electron $2$ can exchange with $3$ remaining electrons ($3$ exchanges)
- Electron $3$ can exchange with $2$ remaining electrons ($2$ exchanges)
- Electron $4$ can exchange with $1$ remaining electron ($1$ exchange)

$$
\text{Total exchange pairs for } d^5 = 4 + 3 + 2 + 1 = \frac{5(5 - 1)}{2} = 10
$$

By contrast, for $d^4$ ($n = 4$ parallel-spin electrons):

$$
\text{Total exchange pairs for } d^4 = \frac{4(4 - 1)}{2} = 6
$$

This jump from $6$ to $10$ exchange pairs (along with symmetrical distribution) explains why $\text{Cr}$ adopts $3d^5 4s^1$ instead of $3d^4 4s^2$.

### Example 4: Electronic Configuration from Magnetic Moment

A compound of vanadium has a magnetic moment of $1.73\text{ B.M.}$ Work out the electronic configuration of the vanadium ion in the compound.

**Idea / Strategy:** Use $\mu = \sqrt{n(n + 2)}$ to find the number of unpaired electrons $n$, then remove electrons from the neutral vanadium atom ($Z = 23$) starting from the outermost $4s$ subshell.

**Step 1: Find the number of unpaired electrons ($n$).**

$$
\mu = \sqrt{n(n + 2)} = 1.73 \approx \sqrt{3}
$$

Squaring both sides:

$$
n(n + 2) = 3 \implies n = 1
$$

So the vanadium ion has $1$ unpaired electron.

**Step 2: Write the configuration of neutral vanadium ($Z = 23$).**

$$
\text{V}: 1s^2\, 2s^2\, 2p^6\, 3s^2\, 3p^6\, 4s^2\, 3d^3
$$

**Step 3: Remove electrons to leave $1$ unpaired electron.**
To leave $1$ unpaired electron in $3d$, we must remove $4$ electrons. The first $2$ electrons are lost from the outermost $4s$ orbital, and the remaining $2$ from $3d$. Thus, the ion is $\text{V}^{4+}$ with electronic configuration:

$$
\text{V}^{4+}: 1s^2\, 2s^2\, 2p^6\, 3s^2\, 3p^6\, 4s^0\, 3d^1
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Orbitals in a shell** | $n^2$ | Total orbitals in principal shell $n$ |
| **Max electrons in a shell** | $2n^2$ | Maximum electron capacity of shell $n$ |
| **Allowed $l$ values** | $0 \text{ to } (n - 1)$ | Subshells within shell $n$ |
| **Orbitals in a subshell** | $2l + 1$ | Number of degenerate orbitals in subshell $l$ |
| **Max electrons in a subshell** | $2(2l + 1)$ | Maximum electron capacity of subshell $l$ |
| **Allowed $m_l$ values** | $-l \text{ to } +l$ | Spatial orientations of orbitals in subshell $l$ |
| **Spin multiplicity** | $2\|S\| + 1$ | $S = \sum m_s$ (total spin) |
| **Exchange pairs** | $\frac{n(n - 1)}{2}$ | $n =$ number of parallel-spin electrons |
| **Spin-only magnetic moment** | $\mu = \sqrt{n(n + 2)}$ | $n =$ unpaired electrons; units in $\text{B.M.}$ |

---

## Common Mistakes and JEE Traps

1. **Removing electrons from $3d$ before $4s$ when forming cations:**
   - **Wrong:** Removing electrons from $3d$ first because $3d$ is written after $4s$ in the filling order.
   - **Right:** Electrons are always removed first from the **outermost shell** ($4s$, highest $n$). For example, forming $\text{V}^{4+}$ from $\text{V}$ ($4s^2 3d^3$) removes both $4s$ electrons first, giving $4s^0 3d^1$.

2. **Applying the $(n + l)$ rule to hydrogen or single-electron ions:**
   - **Wrong:** Saying $2s < 2p$ or $4s < 3d$ in a hydrogen atom ($\text{H}$) or $\text{He}^+$.
   - **Right:** For single-electron species, energy depends **only on $n$**, so $2s = 2p$ and $3s = 3p = 3d < 4s = 4p$.

3. **Pairing electrons before all degenerate orbitals are singly occupied:**
   - **Wrong:** Writing nitrogen's $2p^3$ as $[\uparrow\downarrow][\uparrow][\phantom{\uparrow}]$.
   - **Right:** By Hund's rule, each $2p$ orbital gets one electron with parallel spin first: $[\uparrow][\uparrow][\uparrow]$.

4. **Using $n$ in $\mu = \sqrt{n(n+2)}$ as the principal quantum number:**
   - **Wrong:** Plugging in the shell number $n$ into the magnetic moment formula.
   - **Right:** In $\mu = \sqrt{n(n+2)}\text{ B.M.}$, $n$ stands for the **number of unpaired electrons**, not the principal quantum number.

---

## Quick Check (Try It Yourself)

1. Which of the two orbitals, $4d$ or $5s$, has higher energy in a multi-electron atom? Use the $(n + l)$ rule to justify your answer.

<details>
<summary>Show Answer & Explanation</summary>

For $4d$: $n = 4, l = 2 \implies n + l = 6$.

For $5s$: $n = 5, l = 0 \implies n + l = 5$.

Since $5s$ has a lower $(n + l)$ value ($5 < 6$), $5s$ has lower energy and **$4d$ has higher energy**.

</details>

2. How many orbitals and how many maximum electrons can exist in the $N$ shell ($n = 4$)?

<details>
<summary>Show Answer & Explanation</summary>

For the $N$ shell, $n = 4$.

$$
\text{Number of orbitals} = n^2 = 4^2 = 16
$$

$$
\text{Maximum electrons} = 2n^2 = 2(4)^2 = 32
$$

</details>

3. Calculate the spin-only magnetic moment (in $\text{B.M.}$) of a $\text{Cr}$ atom ($Z = 24$, $[\text{Ar}]\, 4s^1\, 3d^5$).

<details>
<summary>Show Answer & Explanation</summary>

In $\text{Cr}$ ($[\text{Ar}]\, 4s^1\, 3d^5$), there is $1$ unpaired electron in $4s$ and $5$ unpaired electrons in $3d$, giving $n = 6$ unpaired electrons.

$$
\mu = \sqrt{n(n + 2)} = \sqrt{6(6 + 2)} = \sqrt{48} \approx 6.93\text{ B.M.}
$$

</details>

