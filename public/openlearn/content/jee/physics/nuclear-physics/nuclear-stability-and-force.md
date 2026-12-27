# Nuclear Stability and Nuclear Forces

## Introduction

Every atom around us has a tiny, dense core called the nucleus, packed with positively charged protons and neutral neutrons. If you have ever tried pushing the north poles of two magnets together, you know how strongly like charges or poles repel each other. Inside a nucleus of radius around $10^{-15}\text{ m}$, protons are squeezed together far closer than any macroscopic magnet so why does the nucleus not blow itself apart?

**Why it matters:** Understanding what holds a nucleus together and what makes certain nuclei break apart explains why some elements (like carbon-12 and iron-56) last forever while others are radioactive and transform into new elements through beta decay or electron capture.

**Everyday analogy:** Imagine a crowded elevator where some passengers strongly repel each other. To keep everyone inside without the doors bursting open, you need an even stronger short-range "velcro" holding neighbors together plus enough neutral buffers between the repelling passengers so the outward push does not overwhelm the grip. In the nucleus, the **nuclear force** is that ultra-strong short-range grip, and **neutrons** act as the stabilizing partners that keep the nucleus balanced.

**Prerequisites:** You should be familiar with atomic notation ${}_Z^A X$, where $Z$ is the atomic number (number of protons), $A$ is the mass number (total number of nucleons), and $N = A - Z$ is the number of neutrons, as well as the basic idea of Coulomb's electrostatic repulsion between like charges.

---

## Nuclear Stability and the N vs Z Curve

To see which combinations of protons and neutrons form stable nuclei, physicists plot the **neutron number ($N$)** on the vertical axis against the **proton number ($Z$)** on the horizontal axis for all nuclides found in nature.

![Plot of neutron number N versus proton number Z showing the band of stability curving above the N = Z line for heavier nuclides](assets/band-of-stability.webp)
*Figure: Band of stability plotting neutron number (N) against proton number (Z), showing light stable nuclides near N/Z = 1 and heavier stable nuclides curving upward toward higher N/Z ratios.*

When we examine this plot, stable nuclides do not scatter randomly across the graph. Instead, the points $(Z, N)$ for stable nuclides fall inside a narrow, well-defined region known as the **stability belt** (or **stability curve**).

### How the N/Z Ratio Changes with Nuclear Size

For **light stable nuclides**, the number of neutrons equals the number of protons, so the neutron-to-proton ratio is:

$$
\frac{N}{Z} = 1
$$

As nuclei get heavier (larger $Z$), more protons are packed into the nucleus, increasing the total electrostatic repulsion between protons. To keep the nucleus stable, more neutrons are needed relative to protons. Consequently, the ratio $\frac{N}{Z}$ increases for heavier nuclides and reaches approximately:

$$
\frac{N}{Z} \approx 1.6
$$

for the heaviest stable nuclides. Generally, nuclei with atomic numbers from $Z = 1$ to $Z = 83$ are stable (with only a few exceptions), whereas nuclei with atomic numbers from $Z = 84$ to $Z = 112$ show radioactivity.

| Nuclear Region | Proton Number ($Z$) | Neutron-to-Proton Ratio ($\frac{N}{Z}$) | Stability Behavior |
| :--- | :--- | :--- | :--- |
| Light stable nuclides | Small $Z$ | $\frac{N}{Z} = 1$ | Stable; lies on the $N = Z$ line |
| Heavy stable nuclides | Larger $Z$ (up to $83$) | Increases up to $\frac{N}{Z} \approx 1.6$ | Curve bends upward above $N = Z$ |
| Very heavy nuclides | $Z = 84$ to $112$ | Above stable limit | Radioactive |

---

## Decay Behavior Relative to the Stability Belt

What happens if a nuclide's $(Z, N)$ point lies **outside** the stability belt? Such a nuclide is unstable and undergoes radioactive decay to move closer to the stability curve. The type of decay depends on which side of the stability belt the nuclide sits on.

```mermaid
flowchart TD
    A["Unstable Nuclide (Z, N) outside stability belt"] --> B{"Compare N/Z with (N/Z)stable"}
    B -->|"Left / Above belt: N/Z > (N/Z)stable (Excess neutrons)"| C["Beta-minus decay: n -> p + e- + antineutrino"]
    B -->|"Right / Below belt: N/Z < (N/Z)stable (Excess protons)"| D["Beta-plus decay: p -> n + e+ + neutrino"]
    B -->|"Right / Below belt (especially heavy nuclides)"| E["K-capture: p + e- (K-shell) -> n + neutrino"]
    C --> F["N decreases by 1, Z increases by 1 (N/Z decreases)"]
    D --> G["N increases by 1, Z decreases by 1 (N/Z increases)"]
    E --> G
```

### Nuclides Above or to the Left of the Stability Belt (Excess Neutrons)

Nuclides lying to the **left** (or **above**) the stability belt have too many neutrons relative to protons:

$$
\frac{N}{Z} > \left(\frac{N}{Z}\right)_{\text{stable}}
$$

To reduce this excess of neutrons and move toward the stability belt, these nuclides undergo **$\beta^-$ decay** (beta-minus decay). Inside the nucleus, a neutron converts into a proton, emitting an electron (${}_{-1}e^0$) and an antineutrino ($\bar{\nu}$):

$$
n \rightarrow p + {}_{-1}e^0 + \bar{\nu}
$$

For an atom ${}_Z^A X$, the overall $\beta^-$ decay equation is:

$$
{}_Z^A X \rightarrow {}_{Z+1}^A Y + {}_{-1}e^0 + \bar{\nu} + Q
$$

Notice that $N$ decreases by $1$ and $Z$ increases by $1$ (while $A$ stays constant), which lowers $\frac{N}{Z}$ toward the stability curve.

### Nuclides Below or to the Right of the Stability Belt (Excess Protons)

Nuclides lying to the **right** (or **below**) the stability belt have too many protons relative to neutrons:

$$
\frac{N}{Z} < \left(\frac{N}{Z}\right)_{\text{stable}}
$$

To reduce this excess of protons and increase $\frac{N}{Z}$ toward the stability belt, these nuclides undergo **$\beta^+$ decay** (beta-plus decay) or **$K$-capture** (electron capture).

In **$\beta^+$ decay**, a proton inside the nucleus converts into a neutron, emitting a positron (${}_{+1}e^0$) and a neutrino ($\nu$):

$$
p \rightarrow n + {}_{+1}e^0 + \nu
$$

For an atom ${}_Z^A X$, the $\beta^+$ decay equation is:

$$
{}_Z^A X \rightarrow {}_{Z-1}^A Y + {}_{+1}e^0 + \nu + Q
$$

Because a neutron is slightly heavier than a proton, converting a proton into a neutron requires energy from the nucleus itself, making $\beta^+$ decay a rare process.

In **$K$-capture**, the nucleus captures one of the atomic electrons from the innermost $K$-shell. A proton in the nucleus combines with this captured electron to form a neutron and emit a neutrino:

$$
p + {}_{-1}e^0 \rightarrow n + \nu
$$

Written for atoms, the $K$-capture reaction produces characteristic X-rays of the daughter atom $Y$ as outer electrons drop down to fill the $K$-shell vacancy:

$$
{}_Z^A X \rightarrow {}_{Z-1}^A Y + \nu + Q + \text{characteristic X-rays of } Y
$$

$K$-capture competes with $\beta^+$ emission and occurs more often than positron emission in heavy nuclides because the inner-shell electrons are relatively closer to the nucleus, allowing greater interaction.

---

## Properties of the Nuclear Force

What keeps nucleons bound together inside a nucleus of radius $\sim 10^{-15}\text{ m}$ despite the strong electrostatic repulsion between protons? The answer is the **nuclear force**, which has six defining properties.

### 1. Basically Attractive

Nuclear forces are basically attractive and are responsible for keeping the nucleons bound together in a nucleus, overcoming the electrostatic repulsion between the positively charged protons.

### 2. Strongest Force Within Nuclear Dimensions

Within nuclear dimensions (on the order of $10^{-15}\text{ m}$), the nuclear force is the strongest known force in nature. Its magnitude $F_n$ is roughly $100$ times stronger than the electrostatic force $F_e$:

$$
F_n \approx 100\, F_e
$$

### 3. Short-Range Force

The nuclear force is a short-range force that acts **only inside the nucleus**. Outside nuclear dimensions (beyond a few femtometers), the nuclear force drops off and becomes negligible, leaving only long-range forces like electrostatic repulsion.

### 4. Acts Between Nucleons

The nuclear force acts only between **neutron-neutron ($n$-$n$)**, **neutron-proton ($n$-$p$)**, and **proton-proton ($p$-$p$)** pairs that is, exclusively between nucleons. Electrons outside the nucleus do not experience the nuclear force.

### 5. Independent of the Nature of Nucleons

The nuclear force does not depend on the nature or electric charge of the nucleons. At the same separation and spin state, the nuclear attraction between $n$-$n$, $n$-$p$, and $p$-$p$ pairs is the same.

### 6. Non-Central and Spin-Dependent

An important property of the nuclear force is that it is **not a central force** the force between a pair of nucleons is not determined solely by the distance between them. In particular, the nuclear force depends on the directions of the **spins** of the nucleons:

- **Parallel spins** (both nucleons have spin quantum number $m_s = +\frac{1}{2}$ or both have $m_s = -\frac{1}{2}$): the nuclear force is **stronger**.
- **Antiparallel spins** (one nucleon has $m_s = +\frac{1}{2}$ and the other has $m_s = -\frac{1}{2}$): the nuclear force is **weaker**.

---

## Progressive Worked Examples

### Example 1: Comparing N/Z Ratios for Light and Heavy Stable Nuclides

Compare the neutron-to-proton ratio $\frac{N}{Z}$ for the light stable nuclide ${}_6^{12}\text{C}$ and a heavy stable nuclide ${}_{82}^{208}\text{Pb}$, and explain why the two ratios differ.

**Idea / Strategy:** Use $N = A - Z$ to find the neutron number for each nuclide, compute $\frac{N}{Z}$, and connect the result to the $N$ vs $Z$ stability curve.

**Step 1: Analyze the light nuclide ${}_6^{12}\text{C}$.**

Here $Z = 6$ and $A = 12$. The number of neutrons is:

$$
N = A - Z = 12 - 6 = 6
$$

The neutron-to-proton ratio is:

$$
\frac{N}{Z} = \frac{6}{6} = 1.0
$$

**Step 2: Analyze the heavy nuclide ${}_{82}^{208}\text{Pb}$.**

Here $Z = 82$ and $A = 208$. The number of neutrons is:

$$
N = A - Z = 208 - 82 = 126
$$

The neutron-to-proton ratio is:

$$
\frac{N}{Z} = \frac{126}{82} \approx 1.54
$$

**Step 3: Interpret the trend.**

For light stable nuclides like ${}_6^{12}\text{C}$, $\frac{N}{Z} = 1$. For heavy stable nuclides, $\frac{N}{Z}$ increases toward $1.6$ (here $1.54$) because extra neutrons are needed to help bind the nucleus against the growing electrostatic repulsion among the $82$ protons.

---

### Example 2: Predicting Decay Modes from the Stability Belt

Predict the decay mode and write the nuclear reaction for:
1. ${}_8^{19}\text{O}$
2. ${}_{13}^{25}\text{Al}$

**Idea / Strategy:** For light nuclides, the stability curve lies along $\left(\frac{N}{Z}\right)_{\text{stable}} = 1$. Compute $\frac{N}{Z}$ for each nuclide and check whether it lies above/left ($\beta^-$ decay) or below/right ($\beta^+$ decay / $K$-capture) of the stability belt.

**Part 1: ${}_8^{19}\text{O}$**

Here $Z = 8$ and $N = 19 - 8 = 11$.

$$
\frac{N}{Z} = \frac{11}{8} = 1.375 > 1
$$

Since $\frac{N}{Z} > \left(\frac{N}{Z}\right)_{\text{stable}}$, ${}_8^{19}\text{O}$ lies to the **left/above** the stability belt and has excess neutrons. It undergoes **$\beta^-$ decay**:

$$
{}_8^{19}\text{O} \rightarrow {}_9^{19}\text{F} + {}_{-1}e^0 + \bar{\nu} + Q
$$

Notice that the daughter ${}_9^{19}\text{F}$ has $N = 10$ and $Z = 9$, giving $\frac{N}{Z} = \frac{10}{9} \approx 1.11$, much closer to $1$.

**Part 2: ${}_{13}^{25}\text{Al}$**

Here $Z = 13$ and $N = 25 - 13 = 12$.

$$
\frac{N}{Z} = \frac{12}{13} \approx 0.923 < 1
$$

Since $\frac{N}{Z} < \left(\frac{N}{Z}\right)_{\text{stable}}$, ${}_{13}^{25}\text{Al}$ lies to the **right/below** the stability belt and has excess protons. It undergoes **$\beta^+$ decay** (or $K$-capture):

$$
{}_{13}^{25}\text{Al} \rightarrow {}_{12}^{25}\text{Mg} + {}_{+1}e^0 + \nu + Q
$$

The daughter ${}_{12}^{25}\text{Mg}$ has $N = 13$ and $Z = 12$, bringing it back toward the stability belt.

---

### Example 3: Nuclear Force Magnitude, Range, and Spin Dependence

Two protons are inside a nucleus at a separation of $1.5\text{ fm}$. Later, two protons are separated by $1.0\text{ nm}$ ($10^{-9}\text{ m}$). Compare the nuclear force and electrostatic force in both cases, and state how the nuclear force changes if the two protons inside the nucleus switch from parallel spins ($m_s = +\frac{1}{2}$ for both) to antiparallel spins ($m_s = +\frac{1}{2}$ and $m_s = -\frac{1}{2}$).

**Idea / Strategy:** Apply the short-range property, the relative strength $F_n \approx 100 F_e$ inside nuclear dimensions, and the spin-dependence property of the nuclear force.

**Step 1: Inside the nucleus ($r = 1.5\text{ fm} = 1.5 \times 10^{-15}\text{ m}$).**

Because $1.5\text{ fm}$ is within nuclear dimensions ($\sim 10^{-15}\text{ m}$), the short-range nuclear force acts strongly between the two protons. Its attractive magnitude is approximately:

$$
F_n \approx 100\, F_e
$$

Since $F_n \gg F_e$, the attractive nuclear force easily overcomes the electrostatic repulsion between the two protons.

**Step 2: Outside the nucleus ($r = 1.0\text{ nm} = 10^{-9}\text{ m}$).**

Because $10^{-9}\text{ m}$ is six orders of magnitude larger than nuclear dimensions, the short-range nuclear force is **zero** ($F_n = 0$). Only the repulsive electrostatic force $F_e$ acts between the protons.

**Step 3: Effect of spin orientation inside the nucleus.**

Because the nuclear force is **non-central and spin-dependent**, the attraction is **stronger** when both protons have parallel spins ($m_s = +\frac{1}{2}$ for both) and becomes **weaker** when their spins are antiparallel ($m_s = +\frac{1}{2}$ and $m_s = -\frac{1}{2}$), even though the distance between them is unchanged.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Neutron number | $N = A - Z$ | Number of neutrons in a nucleus (dimensionless count) |
| Light stable nuclide ratio | $\frac{N}{Z} = 1$ | Equal neutrons and protons for light stable nuclei |
| Heaviest stable nuclide ratio | $\frac{N}{Z} \approx 1.6$ | Upper limit of $\frac{N}{Z}$ for heaviest stable nuclei |
| $\beta^-$ decay (excess neutrons) | $n \rightarrow p + {}_{-1}e^0 + \bar{\nu}$ | Occurs when $\frac{N}{Z} > \left(\frac{N}{Z}\right)_{\text{stable}}$ |
| $\beta^+$ decay (excess protons) | $p \rightarrow n + {}_{+1}e^0 + \nu$ | Occurs when $\frac{N}{Z} < \left(\frac{N}{Z}\right)_{\text{stable}}$ |
| $K$-capture (excess protons) | $p + {}_{-1}e^0 \rightarrow n + \nu$ | Captures $K$-shell electron; emits $\nu$ and characteristic X-rays |
| Nuclear vs electrostatic force | $F_n \approx 100\, F_e$ | Approximate strength of nuclear force within $\sim 10^{-15}\text{ m}$ |

---

## Common Mistakes and JEE Traps

| Wrong Thinking (Trap) | Correct Understanding |
| :--- | :--- |
| Thinking $\frac{N}{Z} = 1$ for **all** stable nuclei. | $\frac{N}{Z} = 1$ holds only for **light** stable nuclides; for heavier stable nuclides, $\frac{N}{Z}$ increases up to about $1.6$. |
| Mixing up which side of the stability belt gives $\beta^-$ vs $\beta^+$ decay. | **Left/above** the belt means excess neutrons ($\frac{N}{Z}$ too high) $\rightarrow$ $\beta^-$ decay ($n \rightarrow p$). **Right/below** means excess protons ($\frac{N}{Z}$ too low) $\rightarrow$ $\beta^+$ decay or $K$-capture ($p \rightarrow n$). |
| Assuming nuclear force is a central force like gravity or Coulomb's law (depending only on distance $r$). | The nuclear force is **non-central** and **spin-dependent**: it is stronger for parallel nucleon spins and weaker for antiparallel spins. |
| Thinking the nuclear force acts only between protons, or that $p$-$p$ nuclear force is different from $n$-$n$ nuclear force. | The nuclear force acts equally between $n$-$n$, $n$-$p$, and $p$-$p$ pairs and is **independent of the nature of the nucleons**. |

---

## Quick Check (Try It Yourself)

**Question 1:** A nuclide has $Z = 15$ and $A = 34$. Determine its $\frac{N}{Z}$ ratio and predict whether it is more likely to undergo $\beta^-$ decay or $\beta^+$ decay.

<details>
<summary>Show Answer & Explanation</summary>

Here $Z = 15$ and $N = A - Z = 34 - 15 = 19$.

$$
\frac{N}{Z} = \frac{19}{15} \approx 1.27
$$

For a light-to-medium nuclide with $Z = 15$, this ratio is above the stability curve ($\frac{N}{Z} > \left(\frac{N}{Z}\right)_{\text{stable}}$), meaning the nuclide has excess neutrons and lies to the left/above the stability belt. Therefore, it will undergo **$\beta^-$ decay**, converting a neutron into a proton to lower $\frac{N}{Z}$.

</details>

**Question 2:** Why does $K$-capture occur more frequently than $\beta^+$ emission in heavy proton-rich nuclides?

<details>
<summary>Show Answer & Explanation</summary>

In heavy nuclides, the inner $K$-shell electrons are relatively closer to the nucleus, which allows greater interaction between the nucleus and the $K$-shell electron. As a result, capturing a $K$-shell electron ($p + {}_{-1}e^0 \rightarrow n + \nu$) competes strongly with $\beta^+$ emission and occurs more often in heavy nuclides.

</details>

**Question 3:** Two pairs of nucleons are at the same separation inside a nucleus: Pair X is a neutron-proton pair with parallel spins ($m_s = +\frac{1}{2}$ for both), and Pair Y is a neutron-neutron pair with antiparallel spins ($m_s = +\frac{1}{2}$ and $m_s = -\frac{1}{2}$). Which pair experiences the stronger nuclear force, and why?

<details>
<summary>Show Answer & Explanation</summary>

**Pair X** experiences the stronger nuclear force. The nuclear force is independent of the nature of the nucleons (so $n$-$p$ vs $n$-$n$ makes no difference), but it is **spin-dependent**: it is stronger when the nucleon spins are **parallel** ($m_s = +\frac{1}{2}$ for both) and weaker when the spins are **antiparallel**.

</details>

