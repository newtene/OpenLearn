## Introduction

Transition metals sit at the heart of the periodic table, bridging the highly metallic $s$-block elements and the largely covalent $p$-block elements. Because their $(n-1)d$ orbitals are only partially filled in their atoms or common ions, transition metals display a remarkable set of physical and chemical properties that main-group elements rarely show together: they respond distinctively to magnets, paint aqueous solutions in vivid colours, bind ligands into coordination complexes, trap tiny non-metal atoms inside their crystal lattices, and blend with other metals into high-strength alloys.

Think of a transition metal atom as a versatile workshop. Its partially filled $d$-orbitals act like open workbenches: unpaired electrons spinning on those benches create tiny magnetic dipoles, small energy gaps let electrons absorb specific colours of light, empty orbitals welcome incoming ligand molecules, and sturdy metallic lattices leave just enough room to lock in small atoms or swap in similarly sized metal atoms.

**Prerequisites:** Before starting, you should be familiar with writing ground-state and ionic electronic configurations for the $3d$ transition series ($\text{Sc}$ to $\text{Zn}$), Hund's rule for counting unpaired electrons, and basic oxidation state calculation.

## Magnetic Character

When a substance is placed in an external magnetic field, its response depends on whether its atoms or ions contain unpaired electrons. Before looking at the formula, build the mental picture: every unpaired electron spins and acts like a microscopic bar magnet. When electrons are paired up in an orbital, their opposite spins cancel each other out.

### Paramagnetism, Diamagnetism, and Ferromagnetism

1. **Paramagnetism:** A paramagnetic substance is attracted into a magnetic field. Metals and ions that possess one or more unpaired electrons show paramagnetism. Inside a paramagnetic material, magnetic field lines of force travel more easily than they travel in vacuum, so the material draws the lines of force inward. If free to move, a paramagnetic substance shifts from a weaker region to a stronger region of the magnetic field.
2. **Diamagnetism:** A diamagnetic substance is slightly repelled by a magnetic field. This occurs when all electrons are paired ($n = 0$), leaving no net unpaired spin.
3. **Ferromagnetism:** Ferromagnetism is an extreme form of paramagnetism in which substances are attracted very strongly into a magnetic field. Among the $3d$ transition metals, the ferromagnetic materials are $\text{Fe}$, $\text{Co}$, and $\text{Ni}$.

```mermaid
flowchart TD
    A["Substance in External Magnetic Field"] --> B{"Are there unpaired electrons?"}
    B -- "No (n = 0)" --> C["Diamagnetic: slightly repelled"]
    B -- "Yes (n > 0)" --> D{"Strength of attraction?"}
    D -- "Moderate attraction" --> E["Paramagnetic: attracted into field; moves from weaker to stronger region"]
    D -- "Extreme attraction" --> F["Ferromagnetic: very strongly attracted (Fe, Co, Ni)"]
```

### Spin-Only Magnetic Moment

Because each unpaired electron contributes to the net magnetic behaviour, the strength of paramagnetism increases with the number of unpaired electrons $n$. For first-row ($3d$) transition metal ions, the magnetic moment is calculated using the **spin-only magnetic moment** formula:

$$
\mu = \sqrt{n(n + 2)}
$$

Here, $n$ is the number of unpaired electrons in the ion or atom, and $\mu$ is the spin-only magnetic moment (commonly expressed in Bohr Magneton, $\text{BM}$). Notice how the formula behaves at the extremes: when $n = 0$, $\mu = \sqrt{0(0+2)} = 0$ (diamagnetic), and as $n$ increases from $1$ to $5$, $\mu$ increases steadily.

| Number of Unpaired Electrons ($n$) | Formula Calculation $\sqrt{n(n+2)}$ | Spin-Only Magnetic Moment ($\mu$) | Magnetic Nature |
| :--- | :--- | :--- | :--- |
| $0$ | $\sqrt{0(0+2)} = \sqrt{0}$ | $0$ | Diamagnetic |
| $1$ | $\sqrt{1(1+2)} = \sqrt{3}$ | $1.73$ | Paramagnetic |
| $2$ | $\sqrt{2(2+2)} = \sqrt{8}$ | $2.83$ | Paramagnetic |
| $3$ | $\sqrt{3(3+2)} = \sqrt{15}$ | $3.87$ | Paramagnetic |
| $4$ | $\sqrt{4(4+2)} = \sqrt{24}$ | $4.90$ | Paramagnetic |
| $5$ | $\sqrt{5(5+2)} = \sqrt{35}$ | $5.92$ | Paramagnetic |

### Example 1: Calculating Spin-Only Magnetic Moment

Calculate the spin-only magnetic moment of $\text{Mn}^{2+}$ and $\text{Zn}^{2+}$ ions, and classify each as paramagnetic or diamagnetic.

**Idea / Strategy:** First write the $3d$ valence configuration of each ion by removing the $4s$ electrons before the $3d$ electrons, count the unpaired electrons $n$ using Hund's rule across the five $3d$ orbitals, and substitute $n$ into $\mu = \sqrt{n(n+2)}$.

**Step 1: Analyse $\text{Mn}^{2+}$ ($Z = 25$).**
Neutral $\text{Mn}$ has configuration $3d^5 4s^2$. Removing two $4s$ electrons gives $\text{Mn}^{2+}$ with configuration $3d^5$. Placing $5$ electrons into five $3d$ orbitals one by one gives $n = 5$ unpaired electrons.

$$
\mu = \sqrt{5(5 + 2)} = \sqrt{35} \approx 5.92\text{ BM}
$$

Since $n = 5 > 0$, $\text{Mn}^{2+}$ is **paramagnetic**.

**Step 2: Analyse $\text{Zn}^{2+}$ ($Z = 30$).**
Neutral $\text{Zn}$ has configuration $3d^{10} 4s^2$. Removing two $4s$ electrons gives $\text{Zn}^{2+}$ with configuration $3d^{10}$. All five $3d$ orbitals are completely paired, so $n = 0$.

$$
\mu = \sqrt{0(0 + 2)} = 0\text{ BM}
$$

Since $n = 0$, $\text{Zn}^{2+}$ is **diamagnetic**.

## Formation of Coloured Aquated Ions

When transition metal salts dissolve in water, their ions become surrounded by water molecules (aquated ions) and frequently display bright, characteristic colours. Why are $\text{Sc}^{3+}$, $\text{Ti}^{4+}$, and $\text{Zn}^{2+}$ colourless in water, while $\text{Ti}^{3+}$ is purple and $\text{Cu}^{2+}$ is blue?

![Octahedral crystal field splitting diagram of d-orbitals](assets/octahedral-splitting.webp)
*Figure: Crystal field splitting of d-orbitals in an octahedral complex, illustrating the energy separation between the lower and upper d-orbital sets.*

The pattern tracks the presence of an incompletely filled $d$-subshell. Ions with completely empty $d$-orbitals ($3d^0$, such as $\text{Sc}^{3+}$ and $\text{Ti}^{4+}$) or completely filled $d$-orbitals ($3d^{10}$, such as $\text{Zn}^{2+}$) are **colourless**. Ions with $3d^1$ through $3d^9$ configurations are **coloured** in aqueous solution, with each ion and oxidation state having its own signature hue.

| Ion | Valence $d$-Configuration | Unpaired Electrons ($n$) | Colour of Aquated Ion |
| :--- | :--- | :--- | :--- |
| $\text{Sc}^{3+}$ | $3d^0$ | $0$ | Colourless |
| $\text{Ti}^{4+}$ | $3d^0$ | $0$ | Colourless |
| $\text{Ti}^{3+}$ | $3d^1$ | $1$ | Purple |
| $\text{V}^{4+}$ | $3d^1$ | $1$ | Blue |
| $\text{V}^{3+}$ | $3d^2$ | $2$ | Green |
| $\text{V}^{2+}$ | $3d^3$ | $3$ | Violet |
| $\text{Cr}^{3+}$ | $3d^3$ | $3$ | Violet |
| $\text{Cr}^{2+}$ | $3d^4$ | $4$ | Blue |
| $\text{Mn}^{2+}$ | $3d^5$ | $5$ | Light pink |
| $\text{Mn}^{3+}$ | $3d^4$ | $4$ | Violet |
| $\text{Fe}^{3+}$ | $3d^5$ | $5$ | Yellow |
| $\text{Fe}^{2+}$ | $3d^6$ | $4$ | Light green |
| $\text{Co}^{2+}$ | $3d^7$ | $3$ | Pink |
| $\text{Ni}^{2+}$ | $3d^8$ | $2$ | Green |
| $\text{Cu}^{2+}$ | $3d^9$ | $1$ | Blue |
| $\text{Zn}^{2+}$ | $3d^{10}$ | $0$ | Colourless |

### Example 2: Predicting Colour and Magnetic Behaviour Together

An aqueous solution contains either $\text{Ti}^{4+}$ or $\text{Ti}^{3+}$. Without looking at the table first, determine which ion will be coloured and calculate its spin-only magnetic moment.

**Idea / Strategy:** Determine the $3d$ electron count for each titanium ion. An ion with $3d^0$ or $3d^{10}$ has no unpaired $d$-electrons, so it is both diamagnetic and colourless; an ion with $3d^1$ to $3d^9$ has unpaired $d$-electrons and is both paramagnetic and coloured.

**Step 1: Find the $d$-electron count of $\text{Ti}^{4+}$ ($Z = 22$).**
Neutral $\text{Ti}$ is $3d^2 4s^2$. Removing four electrons leaves $3d^0$ ($n = 0$). Because it has an empty $d$-subshell, $\text{Ti}^{4+}$ is **colourless** and **diamagnetic** ($\mu = 0$).

**Step 2: Find the $d$-electron count of $\text{Ti}^{3+}$.**
Removing three electrons from $3d^2 4s^2$ leaves $3d^1$ ($n = 1$). Because it has an incompletely filled $d$-subshell, $\text{Ti}^{3+}$ is **coloured (purple)** and **paramagnetic**, with:

$$
\mu = \sqrt{1(1 + 2)} = \sqrt{3} \approx 1.73\text{ BM}
$$

## Complex Formation

Complex compounds (coordination compounds) are species in which a central metal ion binds to a number of anions or neutral molecules (ligands) to form a complex ion or molecule with its own characteristic properties. Unlike $s$-block or most $p$-block metals, transition metals form a vast number of stable complexes.

Three features of transition metal ions explain this strong tendency to form complexes:

1. **Comparatively smaller sizes of the metal ions:** A compact ion concentrates positive charge in a small volume, pulling electron pairs from incoming ligands strongly.
2. **High ionic charges:** Transition metals readily form $+2$, $+3$, and higher oxidation states, increasing electrostatic attraction toward anions and polar neutral ligands.
3. **Availability of $d$-orbitals for bond formation:** Transition metal ions have vacant $(n-1)d$ (as well as $ns$ and $np$) orbitals of suitable energy to accept electron pairs from ligands.

Representative complex ions include:

- $[\text{Fe(CN)}_6]^{3-}$ (iron in the $+3$ state bound to six cyanide anions)
- $[\text{Fe(CN)}_6]^{4-}$ (iron in the $+2$ state bound to six cyanide anions)
- $[\text{Cu(NH}_3)_4]^{2+}$ (copper in the $+2$ state bound to four neutral ammonia molecules)
- $[\text{PtCl}_4]^{2-}$ (platinum in the $+2$ state bound to four chloride anions)

### Example 3: Explaining Why Transition Metals Outperform $s$-Block Metals in Complexation

Why does $\text{Fe}^{3+}$ readily form $[\text{Fe(CN)}_6]^{3-}$, whereas $\text{Na}^+$ rarely forms stable coordination complexes?

**Idea / Strategy:** Compare both ions against the three structural requirements for complex formation: ionic size, ionic charge, and availability of $d$-orbitals.

**Step 1: Compare ionic charge and size.**
$\text{Fe}^{3+}$ has a small ionic radius ($65\text{ pm}$ in the $3d$ series) combined with a high $+3$ charge, giving it a strong positive field that attracts $\text{CN}^-$ ligands. $\text{Na}^+$ carries only a $+1$ charge and has a lower charge-to-size ratio.

**Step 2: Compare orbital availability.**
$\text{Fe}^{3+}$ has available $d$-orbitals for bond formation with the incoming $\text{CN}^-$ ligands, whereas $\text{Na}^+$ lacks low-energy vacant $d$-orbitals in its valence shell. Therefore, $\text{Fe}^{3+}$ forms stable complexes such as $[\text{Fe(CN)}_6]^{3-}$.

## Interstitial Compounds

When you pack spheres (metal atoms) into a tight crystal lattice, small empty gaps called **interstices** or voids remain between the spheres. **Interstitial compounds** are formed when very small atoms such as hydrogen ($\text{H}$), carbon ($\text{C}$), or nitrogen ($\text{N}$) get trapped inside these crystal lattices of transition metals.

Because the trapped atoms sit inside the voids and interact with the surrounding metal atoms without destroying the metallic framework, interstitial compounds show four characteristic physical and chemical properties:

1. **Higher melting points than pure metals:** They have high melting points, even higher than those of the corresponding pure metals.
2. **Extreme hardness:** They are very hard; in fact, some borides approach diamond in hardness.
3. **Retained metallic conductivity:** Because the metallic lattice and delocalised electrons remain intact, they retain metallic conductivity.
4. **Chemical inertness:** They are chemically inert compared to the pure metals.

## Alloy Formation

An **alloy** is a blend of metals prepared by mixing the components together. Alloys can form **homogeneous solid solutions** in which the atoms of one metal are distributed randomly among the atoms of the other metal.

![Atomic arrangements of pure metal, substitutional alloy, interstitial alloy, and combined alloy](assets/alloy-arrangements.webp)
*Figure: Atomic arrangements comparing a pure metal lattice, a substitutional solid-solution alloy, an interstitial arrangement with small trapped atoms, and a combined alloy.*

For one metal's atoms to replace and mix randomly with another's without disrupting the crystal lattice, their atomic sizes must match closely: homogeneous solid-solution alloys are formed by atoms whose **metallic radii are within about $15\%$ of each other**. Because transition metals have very similar metallic radii across a series (and similar crystal characteristics), they form alloys with one another very readily.

Key features and examples of transition-metal alloys include:

- **Physical properties:** The alloys so formed are **hard** and often have **high melting points**.
- **Ferrous alloys:** Chromium ($\text{Cr}$), vanadium ($\text{V}$), tungsten ($\text{W}$), molybdenum ($\text{Mo}$), and manganese ($\text{Mn}$) are used to produce a variety of steels and stainless steel.
- **Alloys with non-transition metals:** Transition metals also form industrially important alloys with non-transition metals, such as **brass** (copper-zinc) and **bronze** (copper-tin).

### Example 4: Checking the $15\%$ Metallic Radius Rule for Alloy Formation

Using the metallic radii from the $3d$ series $\text{Cr} = 129\text{ pm}$, $\text{Fe} = 126\text{ pm}$, and $\text{Sc} = 164\text{ pm}$ determine whether $\text{Cr}$ or $\text{Sc}$ is more suitable for forming a homogeneous solid-solution alloy with $\text{Fe}$.

**Idea / Strategy:** Calculate the percentage difference in metallic radius relative to $\text{Fe}$ ($126\text{ pm}$) and compare it with the $15\%$ threshold.

**Step 1: Compare $\text{Cr}$ and $\text{Fe}$.**

$$
\text{Percentage difference} = \frac{|129 - 126|}{126} \times 100\% = \frac{3}{126} \times 100\% \approx 2.4\%
$$

Since $2.4\%$ is well within $15\%$, $\text{Cr}$ and $\text{Fe}$ readily form homogeneous solid-solution alloys (such as stainless steel).

**Step 2: Compare $\text{Sc}$ and $\text{Fe}$.**

$$
\text{Percentage difference} = \frac{|164 - 126|}{126} \times 100\% = \frac{38}{126} \times 100\% \approx 30.2\%
$$

Since $30.2\%$ exceeds the $15\%$ limit, $\text{Sc}$ is far less suitable for forming a simple substitutional solid-solution alloy with $\text{Fe}$.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Spin-only magnetic moment | $\mu = \sqrt{n(n+2)}$ | $n =$ number of unpaired electrons; $\mu$ in Bohr Magneton ($\text{BM}$) |
| Alloy metallic radius criterion | $\frac{|r_1 - r_2|}{r_1} \times 100\% \le 15\%$ | $r_1, r_2 =$ metallic radii ($\text{pm}$); condition for homogeneous solid-solution alloys |

## Common Mistakes and JEE Traps

1. **Wrong:** Removing $3d$ electrons before $4s$ electrons when counting $n$ for cations (for example, writing $\text{Fe}^{2+}$ as $3d^4 4s^2$ instead of $3d^6$).
   **Right:** Always remove the outermost $4s$ electrons first. $\text{Fe}$ ($3d^6 4s^2$) loses two $4s$ electrons to become $\text{Fe}^{2+}$ ($3d^6$, $n = 4$).

2. **Wrong:** Assuming $\text{Cu}^{2+}$ ($3d^9$) or $\text{Zn}^{2+}$ ($3d^{10}$) are both colourless because they lie at the end of the $3d$ series.
   **Right:** $\text{Zn}^{2+}$ ($3d^{10}$, $n = 0$) is colourless, whereas $\text{Cu}^{2+}$ ($3d^9$, $n = 1$) has an incomplete $d$-subshell and forms **blue** aquated ions.

3. **Wrong:** Thinking interstitial compounds lose metallic conductivity because non-metals ($\text{H}$, $\text{C}$, $\text{N}$) are trapped inside the lattice.
   **Right:** Interstitial compounds **retain metallic conductivity** while gaining higher melting points, extreme hardness, and chemical inertness.

4. **Wrong:** Confusing the colour of $\text{Fe}^{2+}$ and $\text{Fe}^{3+}$, or $\text{Mn}^{2+}$ and $\text{Mn}^{3+}$, in aqueous solution.
   **Right:** Aquated $\text{Fe}^{2+}$ is **light green** while $\text{Fe}^{3+}$ is **yellow**; aquated $\text{Mn}^{2+}$ is **light pink** while $\text{Mn}^{3+}$ is **violet**.

## Quick Check (Try It Yourself)

1. Calculate the spin-only magnetic moment of $\text{Cr}^{3+}$ ($Z = 24$) and state the colour of its aquated ion.

<details>
<summary>Show Answer & Explanation</summary>

Neutral $\text{Cr}$ ($Z = 24$) has the electronic configuration $3d^5 4s^1$. Removing three electrons (one from $4s$ and two from $3d$) gives $\text{Cr}^{3+}$ with configuration $3d^3$, which has $n = 3$ unpaired electrons.

$$
\mu = \sqrt{3(3 + 2)} = \sqrt{15} \approx 3.87\text{ BM}
$$

The aquated $\text{Cr}^{3+}$ ion is **violet**.

</details>

2. List the three main reasons why transition metal ions form a large number of complex compounds, and give two examples of such complexes.

<details>
<summary>Show Answer & Explanation</summary>

Transition metals form many complexes because of:
1. Comparatively smaller sizes of the metal ions.
2. High ionic charges.
3. Availability of $d$-orbitals for bond formation.

Examples include $[\text{Fe(CN)}_6]^{3-}$, $[\text{Fe(CN)}_6]^{4-}$, $[\text{Cu(NH}_3)_4]^{2+}$, and $[\text{PtCl}_4]^{2-}$.

</details>

3. State how the melting point, hardness, electrical conductivity, and chemical reactivity of an interstitial compound compare with those of the pure parent metal.

<details>
<summary>Show Answer & Explanation</summary>

Compared to the pure metal, an interstitial compound has:
1. A **higher melting point** than the pure metal.
2. **Very high hardness** (some borides approach diamond in hardness).
3. **Retained metallic conductivity**.
4. **Chemical inertness**.

</details>

