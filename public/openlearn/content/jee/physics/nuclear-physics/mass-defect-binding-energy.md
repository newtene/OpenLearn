# Mass Defect, Binding Energy, and the Stability Curve

## Introduction

Have you ever wondered why the Sun shines for billions of years, or how a small amount of nuclear fuel in a power plant can generate electricity for an entire city? Both phenomena come down to a surprising fact about atomic nuclei: when protons and neutrons bind together to form a nucleus, the resulting nucleus weighs **less** than the sum of its separate parts. That tiny "missing mass" is converted directly into a tremendous amount of energy that holds the nucleus together.

Think of building a structure out of strong magnets. When the magnets snap together, they release a loud click of energy and settle into a tight, stable state. To pull them apart again, you have to supply at least that much energy back. Inside an atomic nucleus, protons and neutrons behave in a similar way except the energy involved is millions of times greater than in ordinary chemical reactions.

### Prerequisites

Before diving in, make sure you are comfortable with:

- **Nuclear notation** ${}_Z^A X$, where $Z$ is the atomic number (number of protons), $A$ is the mass number (total number of nucleons, $Z + N$), and $A - Z$ is the number of neutrons.
- **Atomic mass unit ($\text{u}$ or $\text{amu}$)**: $1\text{ u}$ is $\frac{1}{12}$ the mass of one ${}_6^{12}\text{C}$ atom at rest in its ground state ($1\text{ u} \approx 1.6603 \times 10^{-27}\text{ kg}$, equivalent to $931.5\text{ MeV}/c^2$).
- **Mass-energy equivalence**: $E = mc^2$.

---

## Mass Defect: Where Does the Missing Mass Go?

If you weigh $Z$ free protons and $(A - Z)$ free neutrons separately, you might expect their combined mass to equal the mass of the nucleus they form. In reality, experiments show that the actual (observed) mass of a stable nucleus is always **less** than the expected sum of its constituent nucleons.

![Mass comparison on scales between a helium-4 nucleus and two free protons plus two free neutrons](assets/mass-defect-helium.webp)
*Figure: Mass defect illustrated: a bound helium-4 nucleus has less mass than its two protons and two neutrons weighed separately.*

### Expected Mass of Constituents

Suppose a nucleus ${}_Z^A X$ has $Z$ protons (each of mass $m_p$) and $(A - Z)$ neutrons (each of mass $m_n$). Before they combine, the total expected mass of the nucleons is:

$$
M_{\text{expected}} = Z m_p + (A - Z) m_n
$$

### Observed Nuclear Mass

In practice, mass spectrometers measure the mass of the **neutral atom** ($M_{\text{atom}}$), which includes the nucleus plus $Z$ orbital electrons (each of mass $m_e$). To isolate the observed mass of the bare nucleus, we subtract the mass of those $Z$ electrons:

$$
M_{\text{observed}} = M_{\text{atom}} - Z m_e
$$

### Defining Mass Defect ($\Delta m$)

Because $M_{\text{observed}} < M_{\text{expected}}$, the difference between the two is called the **mass defect** ($\Delta m$):

$$
\Delta m = M_{\text{expected}} - M_{\text{observed}}
$$

Substituting the expressions for $M_{\text{expected}}$ and $M_{\text{observed}}$ gives the complete formula:

$$
\Delta m = [Z m_p + (A - Z) m_n] - [M_{\text{atom}} - Z m_e]
$$

Notice a very useful algebraic shortcut when atomic masses are given in problems! Rearranging the terms inside the brackets:

$$
\Delta m = [Z(m_p + m_e) + (A - Z) m_n] - M_{\text{atom}}
$$

Since $(m_p + m_e)$ is essentially the mass of a neutral hydrogen atom ${}_1^1\text{H}$ (ignoring the tiny electronic binding energy of $13.6\text{ eV}$), we can directly use the atomic mass of ${}_1^1\text{H}$ in place of $m_p + m_e$ when $M_{\text{atom}}$ is given.

---

## Binding Energy ($\text{B.E.}$)

Where did the missing mass $\Delta m$ go? According to Einstein's mass-energy equivalence, it was converted into energy and released when the nucleus formed. This energy is called the **binding energy** ($\text{B.E.}$).

We can view binding energy in two equivalent ways:

1. **Breaking apart:** It is the minimum energy required to break a nucleus completely into its separate constituent protons and neutrons.
2. **Formation:** It is the amount of energy released when constituent protons and neutrons are brought together from infinite separation to form the nucleus.

Using $E = mc^2$, the binding energy corresponding to mass defect $\Delta m$ is:

$$
\text{B.E.} = \Delta m c^2
$$

In nuclear physics, $\Delta m$ is almost always measured in atomic mass units ($\text{amu}$ or $\text{u}$). Since $1\text{ amu}$ corresponds to $931.5\text{ MeV}$ of energy (some problems use $931\text{ MeV}$ as a rounded value), we write:

$$
\text{B.E.} = \Delta m \text{ (in amu)} \times 931.5\text{ MeV}
$$

---

## Nuclear Stability and Binding Energy Per Nucleon

A common first-time mistake is to assume that a nucleus with a larger total binding energy is automatically more stable. Let us see why that is misleading: a large house requires more total bricks than a small hut, yet the small hut could be built with stronger mortar per brick.

To compare how tightly **each individual nucleon** is held inside different nuclei, we divide the total binding energy by the total number of nucleons ($A$):

$$
\text{Binding Energy per Nucleon} = \frac{\text{B.E.}}{A}
$$

**Stability Criterion:** A nucleus with a **higher binding energy per nucleon** ($\text{B.E.}/A$) is **more stable**. Specifically, if

$$
\left(\frac{\text{B.E.}_1}{A_1}\right) > \left(\frac{\text{B.E.}_2}{A_2}\right)
$$

then nucleus $1$ is more stable than nucleus $2$.

### Comparing Nuclei $P$, $Q$, and $R$

Consider three nuclei $P$, $Q$, and $R$ with the following mass numbers and total binding energies:

| Nucleus | Atomic Mass Number ($A$) | Binding Energy ($\text{MeV}$) |
| :--- | :---: | :---: |
| $P$ | $10$ | $100$ |
| $Q$ | $5$ | $60$ |
| $R$ | $6$ | $66$ |

Even though $P$ has the highest total binding energy ($100\text{ MeV}$), we will see in Example 1 that $P$ is actually the **least** stable of the three once we compute $\text{B.E.}/A$.

---

## Worked Examples

### Example 1: Ordering Nuclei by Stability

Using the table above for nuclei $P$ ($A = 10$, $\text{B.E.} = 100\text{ MeV}$), $Q$ ($A = 5$, $\text{B.E.} = 60\text{ MeV}$), and $R$ ($A = 6$, $\text{B.E.} = 66\text{ MeV}$), arrange them in decreasing order of stability.

**Idea / Strategy:** Nuclear stability depends on the binding energy per nucleon ($\text{B.E.}/A$), not the total binding energy. Compute $\text{B.E.}/A$ for each nucleus and rank from highest to lowest.

For nucleus $P$:

$$
\left(\frac{\text{B.E.}}{A}\right)_P = \frac{100}{10} = 10\text{ MeV}
$$

For nucleus $Q$:

$$
\left(\frac{\text{B.E.}}{A}\right)_Q = \frac{60}{5} = 12\text{ MeV}
$$

For nucleus $R$:

$$
\left(\frac{\text{B.E.}}{A}\right)_R = \frac{66}{6} = 11\text{ MeV}
$$

Comparing the values ($12 > 11 > 10$), the decreasing order of stability is:

$$
Q > R > P
$$

### Example 2: Energy Released in a Nuclear Reaction

A nuclear reaction is given as $A + B \to C + D$. The binding energies of $A$, $B$, $C$, and $D$ are $B_1$, $B_2$, $B_3$, and $B_4$, respectively. Find the energy released in the reaction.

**Idea / Strategy:** Breaking the reactants $A$ and $B$ into free nucleons costs energy $(B_1 + B_2)$. Reassembling those nucleons into the products $C$ and $D$ releases energy $(B_3 + B_4)$. The net energy released is the difference between the product binding energy and the reactant binding energy.

Energy required to break $A$ and $B$ into constituent nucleons:

$$
E_{\text{in}} = B_1 + B_2
$$

Energy released when the nucleons form $C$ and $D$:

$$
E_{\text{out}} = B_3 + B_4
$$

Therefore, the net energy released in the reaction is:

$$
\text{Energy released} = (B_3 + B_4) - (B_1 + B_2)
$$

### Example 3: Binding Energy of an Alpha Particle (${}_2^4\text{He}$)

Calculate the binding energy of an alpha particle (${}_2^4\text{He}$) from the following data:
- Mass of ${}_1^1\text{H}$ atom $= 1.007826\text{ u}$
- Mass of neutron $= 1.008665\text{ u}$
- Mass of ${}_2^4\text{He}$ atom $= 4.00260\text{ u}$
- Take $1\text{ u} = 931\text{ MeV}/c^2$.

**Idea / Strategy:** An alpha particle (${}_2^4\text{He}$) contains $Z = 2$ protons and $A - Z = 4 - 2 = 2$ neutrons. Since the given masses of ${}_1^1\text{H}$ and ${}_2^4\text{He}$ are atomic masses, the $2$ electron masses in $2 \times m({}_1^1\text{H})$ cancel the $2$ electron masses in $M({}_2^4\text{He})$. Find $\Delta m$ in $\text{u}$ and multiply by $931\text{ MeV}/\text{u}$.

Step 1: Compute the expected mass of $2$ protons (with electrons, i.e., $2$ hydrogen atoms) and $2$ neutrons:

$$
M_{\text{expected}} = 2 \times 1.007826\text{ u} + 2 \times 1.008665\text{ u} = 2.015652\text{ u} + 2.017330\text{ u} = 4.032982\text{ u}
$$

Step 2: Subtract the observed atomic mass of ${}_2^4\text{He}$ to get the mass defect:

$$
\Delta m = 4.032982\text{ u} - 4.00260\text{ u} = 0.03038\text{ u}
$$

Step 3: Multiply by $931\text{ MeV}/\text{u}$ to find the binding energy:

$$
\text{B.E.} = (\Delta m) c^2 = (0.03038\text{ u}) \times 931\text{ MeV}/\text{u} = 28.3\text{ MeV}
$$

### Example 4: Binding Energy of Iron-56 (${}_{26}^{56}\text{Fe}$)

Find the binding energy of ${}_{26}^{56}\text{Fe}$. The atomic mass of ${}_{26}^{56}\text{Fe}$ is $55.9349\text{ u}$, the atomic mass of ${}_1^1\text{H}$ is $1.00783\text{ u}$, and the mass of a neutron is $1.00867\text{ u}$. Take $1\text{ u} = 931\text{ MeV}/c^2$.

**Idea / Strategy:** Identify the number of protons ($Z = 26$) and neutrons ($A - Z = 56 - 26 = 30$). Use atomic masses so the $26$ electron masses cancel out, find $\Delta m$, and convert to $\text{MeV}$.

Step 1: Count the nucleons in ${}_{26}^{56}\text{Fe}$:
- Number of protons $= 26$
- Number of neutrons $= 56 - 26 = 30$

Step 2: Calculate the mass defect $\Delta m$:

$$
\Delta m = 26 \times 1.00783\text{ u} + 30 \times 1.00867\text{ u} - 55.9349\text{ u}
$$

$$
\Delta m = 26.20358\text{ u} + 30.26010\text{ u} - 55.9349\text{ u} = 0.52878\text{ u}
$$

Step 3: Convert the mass defect to binding energy:

$$
\text{B.E.} = (0.52878\text{ u}) \times (931\text{ MeV}/\text{u}) = 492\text{ MeV}
$$

---

## Variation of Binding Energy Per Nucleon with Mass Number

When we plot the binding energy per nucleon ($\text{B.E.}/A$) against the mass number $A$ for all nuclei, we obtain one of the most important graphs in physics the **nuclear stability curve**.

![Graph of average binding energy per nucleon in MeV versus mass number A for common isotopes](assets/binding-energy-curve.webp)
*Figure: Variation of binding energy per nucleon with mass number A, peaking around iron-56 and showing the regions of nuclear fusion and fission.*

### Key Features of the Curve

1. **Rapid rise for light nuclei:** Starting from low values for very light nuclei, $\text{B.E.}/A$ increases on average as $A$ grows.
2. **Broad maximum for medium nuclei ($A = 50$ to $80$):** The curve reaches a maximum of about $8.8\text{ MeV}$ for mass numbers $A = 50 \to 80$.
3. **Peak at Iron-56 (${}_{26}^{56}\text{Fe}$):** Binding energy per nucleon is maximum for ${}_{26}^{56}\text{Fe}$, where $\text{B.E.}/A = 8.8\text{ MeV}$ (using Example 4: $492\text{ MeV} / 56 \approx 8.8\text{ MeV}$).
4. **Slow decrease for heavy nuclei:** Beyond $A = 80$, as $A$ increases further, $\text{B.E.}/A$ slowly decreases.

### How the Curve Explains Fission and Fusion

Because medium-mass nuclei ($A = 50$ to $80$) have higher binding energy per nucleon than either very heavy or very light nuclei, **medium nuclei are highly stable**. Whenever a nuclear reaction moves nuclei **up** the curve toward higher $\text{B.E.}/A$, the total binding energy increases and excess energy is released:

```mermaid
flowchart LR
    L["Light Nuclei (low B.E./A, unstable)"] -->|"Fusion: combine into medium nucleus"| M["Medium Nuclei (A = 50 to 80, peak ~8.8 MeV at Fe-56, highly stable)"]
    H["Heavy Nuclei (lower B.E./A, unstable)"] -->|"Fission: split into medium nuclei"| M
```

- **Nuclear Fission:** Heavy nuclei, being less stable (lower $\text{B.E.}/A$), have a tendency to split into medium-mass nuclei. Because the resulting medium nuclei have higher $\text{B.E.}/A$, energy is released.
- **Nuclear Fusion:** Light nuclei, also being less stable (lower $\text{B.E.}/A$), have a tendency to fuse together into a medium nucleus, again increasing $\text{B.E.}/A$ and releasing energy.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Expected nuclear mass | $M_{\text{expected}} = Z m_p + (A - Z) m_n$ | Sum of free proton and neutron masses ($\text{kg}$ or $\text{u}$) |
| Observed nuclear mass | $M_{\text{observed}} = M_{\text{atom}} - Z m_e$ | Bare nuclear mass from atomic mass ($\text{kg}$ or $\text{u}$) |
| Mass defect | $\Delta m = [Z m_p + (A - Z) m_n] - [M_{\text{atom}} - Z m_e]$ | Missing mass upon forming the nucleus ($\text{u}$ or $\text{kg}$) |
| Binding energy | $\text{B.E.} = \Delta m c^2 = \Delta m\text{ (in amu)} \times 931.5\text{ MeV}$ | Energy to break nucleus / released on formation ($\text{MeV}$ or $\text{J}$) |
| Binding energy per nucleon | $\text{B.E.} / A$ | Measure of nuclear stability ($\text{MeV}$ per nucleon) |
| Energy released in reaction | $Q = (B_3 + B_4) - (B_1 + B_2)$ | Products' B.E. minus reactants' B.E. for $A + B \to C + D$ ($\text{MeV}$) |

---

## Common Mistakes and JEE Traps

1. **Confusing total $\text{B.E.}$ with stability**
   - **Wrong:** Thinking a nucleus with $\text{B.E.} = 100\text{ MeV}$ ($A = 10$) is more stable than one with $\text{B.E.} = 60\text{ MeV}$ ($A = 5$).
   - **Right:** Always compare **$\text{B.E.}/A$**. Here $60/5 = 12\text{ MeV} > 100/10 = 10\text{ MeV}$, so the second nucleus is more stable.

2. **Double-counting or forgetting electron masses**
   - **Wrong:** Mixing $m_p$ (bare proton mass) with $M_{\text{atom}}$ (neutral atom mass) in $\Delta m = Z m_p + (A - Z) m_n - M_{\text{atom}}$.
   - **Right:** Either subtract $Z m_e$ from $M_{\text{atom}}$, OR pair $m_p$ with $m_e$ by using the neutral hydrogen atom mass $m({}_1^1\text{H})$ in place of $m_p$.

3. **Flipping the sign of energy released in reactions**
   - **Wrong:** Writing energy released in $A + B \to C + D$ as $\text{B.E.}_{\text{reactants}} - \text{B.E.}_{\text{products}}$ (confusing binding energy with mass!).
   - **Right:** Higher binding energy means **lower** mass. So energy released is $\text{B.E.}_{\text{products}} - \text{B.E.}_{\text{reactants}} = (B_3 + B_4) - (B_1 + B_2)$.

---

## Quick Check (Try It Yourself)

1. Two nuclei $X$ ($A = 8$, $\text{B.E.} = 56\text{ MeV}$) and $Y$ ($A = 12$, $\text{B.E.} = 90\text{ MeV}$) are compared. Which nucleus is more stable, and why?

<details>
<summary>Show Answer & Explanation</summary>

Nucleus $Y$ is more stable because it has a higher binding energy per nucleon:

$$\left(\frac{\text{B.E.}}{A}\right)_X = \frac{56}{8} = 7.0\text{ MeV}, \qquad \left(\frac{\text{B.E.}}{A}\right)_Y = \frac{90}{12} = 7.5\text{ MeV}$$

Since $7.5\text{ MeV} > 7.0\text{ MeV}$, $Y$ is more stable.

</details>

2. If the mass defect of a nucleus is $0.02\text{ amu}$, what is its binding energy (using $1\text{ amu} = 931.5\text{ MeV}$)?

<details>
<summary>Show Answer & Explanation</summary>

Using $\text{B.E.} = \Delta m\text{ (in amu)} \times 931.5\text{ MeV}$:

$$\text{B.E.} = 0.02 \times 931.5\text{ MeV} = 18.63\text{ MeV}$$

</details>

3. According to the binding energy per nucleon curve, why does both the fission of heavy nuclei and the fusion of light nuclei release energy?

<details>
<summary>Show Answer & Explanation</summary>

Both processes move nuclei toward the medium-mass region ($A = 50$ to $80$), where binding energy per nucleon ($\text{B.E.}/A$) is higher (peaking at $8.8\text{ MeV}$ for ${}_{26}^{56}\text{Fe}$). Because the products have greater total binding energy than the reactants, the excess energy is released.

</details>

