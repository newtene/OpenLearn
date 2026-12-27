## Introduction

Why can a single pellet of uranium power a city, or why does a nuclear power plant require such precise control? The answer lies in **nuclear fission** a process where a heavy atomic nucleus splits apart, converting a tiny fraction of its mass into an enormous burst of energy.

Think of a heavy nucleus like an overfilled water balloon. A light tap such as absorbing a single slow-moving neutron causes it to wobble, stretch, and snap into two smaller droplets, releasing a splash of smaller drops (neutrons) and a burst of energy. In a **nuclear reactor**, engineers harness this chain of splits at a steady, controlled pace to generate electricity or conduct scientific research.

Before diving into this lesson, make sure you are comfortable with:
- Basic nuclear notation ${}^{A}_{Z}\text{X}$, where $Z$ is the atomic number (protons) and $A$ is the mass number (protons plus neutrons).
- **Mass defect** ($\Delta m$) and **binding energy** ($B.E. = \Delta m c^2$, where $1\text{ u} \approx 931.5\text{ MeV}/c^2$).
- The **binding energy per nucleon curve**, which peaks around $8.8\text{ MeV}$ for medium-sized nuclei (such as ${}^{56}_{26}\text{Fe}$) and slowly decreases for heavier nuclei.

---

## Nuclear Fission: Splitting Heavy Nuclei

Because medium-mass nuclei have a higher binding energy per nucleon than very heavy nuclei, heavy nuclei are less tightly bound and less stable. Consequently, heavy nuclei with mass number $A > 200$ have a natural tendency to break up into two or more fragments of comparable masses. This splitting process is called **nuclear fission**.

![Diagram showing a slow neutron absorbed by U-235 to form excited U-236, which splits into Ba-141, Kr-92, and three neutrons](assets/nuclear-fission-u235.webp)
*Figure: Neutron-induced fission of a U-235 nucleus via unstable U-236 into Ba-141, Kr-92, and three neutrons.*

When a heavy nucleus splits into medium-mass fragments, the products sit higher on the binding energy per nucleon curve. As a result, the **total binding energy increases**, and the excess energy is released.

### How ${}^{235}_{92}\text{U}$ Fissions with Thermal Neutrons

From a practical standpoint, the most effective way to achieve energy from nuclear fission is to use uranium-235 (${}^{235}_{92}\text{U}$), forming ${}^{236}_{92}\text{U}$ as the fissioning nucleus. Because neutrons carry no electric charge, they do not experience electrostatic repulsion from the positively charged nucleus and can enter it easily.

However, speed matters: a ${}^{235}_{92}\text{U}$ nucleus has a large probability of absorbing **slow-moving neutrons** called **thermal neutrons** which have a kinetic energy of roughly $0.04\text{ eV}$. Upon absorbing a thermal neutron, ${}^{235}_{92}\text{U}$ forms an unstable ${}^{236}_{92}\text{U}$ nucleus, which immediately splits into two middle-weight nuclei along with $2$ or $3$ neutrons.

A variety of fragment pairs can form:

$$
{}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow {}^{236}_{92}\text{U} \rightarrow X + Y + 2\,{}^{1}_{0}\text{n}
$$

$$
{}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow {}^{236}_{92}\text{U} \rightarrow X' + Y' + 3\,{}^{1}_{0}\text{n}
$$

A classic example of this reaction produces barium and krypton:

$$
{}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow {}^{236}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,{}^{1}_{0}\text{n} + \text{energy}
$$

Notice that both mass number ($235 + 1 = 141 + 92 + 3 = 236$) and atomic number ($92 + 0 = 56 + 36 + 0 = 92$) are conserved.

### Key Fission Facts

| Property | Value / Behavior |
| :--- | :--- |
| Target heavy nuclei | Mass number $A > 200$ (practically ${}^{235}_{92}\text{U} \rightarrow {}^{236}_{92}\text{U}$) |
| Triggering neutron energy | $\approx 0.04\text{ eV}$ (slow / thermal neutrons) |
| Average neutrons emitted per fission | $2.5$ neutrons |
| Mass lost per reaction ($\Delta m$) | $\approx 0.2\text{ a.m.u.}$ |
| Total binding energy change | Increases |
| Energy released per fission event | $\approx 200\text{ MeV}$ |
| Energy carried by emitted neutrons | $\approx 5\text{ MeV}$ (most of the remaining energy goes to the kinetic energy of the two fragments) |

---

## Deriving the $Q$-Value Formula for Fission

In any nuclear reaction, the **$Q$-value** is the energy released, equal to the rest mass energy of the reactants minus the rest mass energy of the products. When working with tabulated atomic masses, we must be careful about the masses of the orbital electrons let us see why they cancel out cleanly in fission.

### Step-by-Step Derivation Using Atomic Masses

Consider the fission reaction:

$$
{}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,{}^{1}_{0}\text{n}
$$

Let $M_{\text{U}}$, $M_{\text{Ba}}$, and $M_{\text{Kr}}$ denote the **atomic masses** of ${}^{235}_{92}\text{U}$, ${}^{141}_{56}\text{Ba}$, and ${}^{92}_{36}\text{Kr}$, respectively, $m_n$ the mass of a neutron, and $m_e$ the mass of an electron. To get the **nuclear mass** of each atom, we subtract its $Z$ electrons:

- Nuclear mass of ${}^{235}_{92}\text{U}$ $= M_{\text{U}} - 92m_e$
- Nuclear mass of ${}^{141}_{56}\text{Ba}$ $= M_{\text{Ba}} - 56m_e$
- Nuclear mass of ${}^{92}_{36}\text{Kr}$ $= M_{\text{Kr}} - 36m_e$

Now substitute these nuclear masses into $Q = (\text{Mass of reactants} - \text{Mass of products})c^2$:

$$
Q = \left[ (M_{\text{U}} - 92m_e + m_n) - \left\{ (M_{\text{Ba}} - 56m_e) + (M_{\text{Kr}} - 36m_e) + 3m_n \right\} \right] c^2
$$

Notice that $56m_e + 36m_e = 92m_e$, so the electron masses cancel out completely:

$$
Q = \left[ (M_{\text{U}} + m_n) - (M_{\text{Ba}} + M_{\text{Kr}} + 3m_n) \right] c^2
$$

Thus, in nuclear fission, $\Delta m = \Delta m_{\text{atom}} = \Delta m_{\text{nucleus}}$, allowing us to use atomic masses directly in the $Q$-value formula.

---

## Neutron-Induced Chain Reaction

A crucial feature of neutron-induced fission is the **chain reaction**. Because a single fission event absorbs $1$ neutron and emits an average of $2.5$ neutrons, those newly released neutrons can strike neighboring ${}^{235}_{92}\text{U}$ nuclei, causing them to fission and release even more neutrons.

![Schematic diagram of a nuclear fission chain reaction showing neutrons triggering successive U-235 fissions](assets/fission-chain-reaction.webp)
*Figure: Schematic of a neutron-induced chain reaction in U-235, showing how emitted neutrons can either continue the reaction or be lost/absorbed.*

```mermaid
flowchart TD
    A["Thermal Neutron (0.04 eV)"] --> B["Absorbed by 92U235 -> forms 92U236"]
    B --> C["Fission into 2 fragments + ~200 MeV + 2 to 3 neutrons"]
    C --> D["Neutron 1 hits another 92U235"]
    C --> E["Neutron 2 hits another 92U235"]
    C --> F["Neutron 3 escapes or is absorbed"]
    D --> G["Next generation of fissions"]
    E --> G
```

If left completely unchecked, the number of fissions multiplies rapidly in a fraction of a second, releasing explosive energy. If controlled so that only one neutron from each fission triggers the next fission, the reaction releases energy at a steady, usable rate.

---

## Nuclear Reactors and Their Components

**Nuclear reactors** utilize the energy released in controlled nuclear fission reactions to produce power. Broadly, reactors fall into two categories based on their purpose:

![Diagram of a thermal nuclear reactor illustrating the core, moderator, control rods, and heat transfer](assets/thermal-reactor-diagram.webp)
*Figure: Layout of a thermal nuclear reactor showing how moderators slow fast neutrons and control rods regulate the chain reaction.*

- **Research reactors**: Their primary aim is to provide a facility for research on different aspects of nuclear science and technology.
- **Power reactors**: Built to generate usable electrical or thermal power continuously.

To keep a chain reaction safe, steady, and efficient, a nuclear reactor relies on **four important components**:

### 1. Moderators

The neutrons liberated during the fission of ${}^{235}_{92}\text{U}$ are fast-moving, with an average energy of about $2\text{ MeV}$. Unless slowed down, these fast neutrons will escape from the reactor without interacting with uranium nuclei. To be absorbed efficiently by ${}^{235}_{92}\text{U}$, they must be slowed down to thermal energies.

When a fast neutron collides elastically with a light nucleus (such as hydrogen), it transfers a large fraction of its kinetic energy and slows down rapidly. Materials containing light nuclei used for this purpose are called **moderators**.

Commonly used moderators include:
- **Ordinary water ($\text{H}_2\text{O}$)**: Used in the **Apsara** reactor at BARC.
- **Heavy water ($\text{D}_2\text{O}$)**: Used in **RAPP** (Rajasthan Atomic Power Project).
- **Graphite**: Another widely used light-nucleus moderator.

### 2. Multiplication Factor ($K$)

To measure whether a chain reaction is dying out, holding steady, or growing out of control, we define the **multiplication factor ($K$)** as:

$$
K = \frac{\text{Number of fissions produced by a given generation of neutrons}}{\text{Number of fissions of the preceding generation}}
$$

The value of $K$ determines the state of the reactor:

| Value of $K$ | Reactor State | Physical Behavior |
| :--- | :--- | :--- |
| $K = 1$ | **Critical** | Steady generation of power; each fission leads to one new fission on average. |
| $K > 1$ | **Supercritical** | Reaction rate and reactor power increase exponentially; if $K$ is not brought down, the reactor may explode. |

### 3. Control Rods

To maintain $K = 1$ during normal operation and adjust the power level, reactors use **control rods** made of neutron-absorbing material such as **cadmium**. Pushing control rods deeper into the core absorbs more neutrons and lowers $K$; pulling them out allows more neutrons to cause fission and raises $K$.

### 4. Safety Rods

In addition to control rods, reactors are equipped with **safety rods**. Whenever required such as during an emergency or when $K$ rises above $1$ safety rods can be inserted immediately into the reactor to absorb neutrons and reduce $K$.

---

## Progressive Worked Examples

### Example 1: Estimating Energy Released from Mass Defect

**Idea / Strategy:** Use Einstein's mass-energy equivalence $Q = \Delta m c^2$ with the conversion factor $1\text{ u} = 931.5\text{ MeV}/c^2$ to find the energy released when $0.2\text{ u}$ of mass is lost per fission.

**Step 1:** Identify the given mass defect per fission event.

$$
\Delta m = 0.2\text{ u}
$$

**Step 2:** Convert the mass defect into energy using $B.E. = \Delta m\text{ (in amu)} \times 931.5\text{ MeV}$.

$$
Q = 0.2 \times 931.5\text{ MeV} = 186.3\text{ MeV}
$$

This is why each fission event releases approximately $200\text{ MeV}$ of energy.

---

### Example 2: Energy Sharing and $Q$-Value from Binding Energies

**Idea / Strategy:** In a nuclear reaction, the $Q$-value equals the total binding energy of the products minus the total binding energy of the reactants: $Q = B_{\text{products}} - B_{\text{reactants}}$. Once $Q$ is known, subtract the energy carried away by the emitted neutrons to find the kinetic energy of the fission fragments.

Suppose in a fission reaction, the total binding energy of the reactants is $1780\text{ MeV}$ and the total binding energy of the products is $1980\text{ MeV}$. If the emitted neutrons carry away $5\text{ MeV}$, find:
(a) the $Q$-value of the reaction, and
(b) the total kinetic energy of the two fission fragments.

**Step 1:** Calculate the $Q$-value from the change in total binding energy.

$$
Q = B_{\text{products}} - B_{\text{reactants}} = 1980\text{ MeV} - 1780\text{ MeV} = 200\text{ MeV}
$$

**Step 2:** Subtract the neutron kinetic energy from the total energy released.

$$
K_{\text{fragments}} = Q - K_{\text{neutrons}} = 200\text{ MeV} - 5\text{ MeV} = 195\text{ MeV}
$$

Thus, the two fragments carry away $195\text{ MeV}$ the vast majority of the released energy.

---

### Example 3: Reactor Power and Multiplication Factor ($K$)

**Idea / Strategy:** Power is energy per unit time ($P = N \cdot E_{\text{fission}}$). Convert MeV to joules using $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$ to find the fission rate. For generation growth, multiply the previous generation's fissions by $K$.

A power reactor operates steadily at $3.2\text{ MW}$, releasing $200\text{ MeV}$ per ${}^{235}_{92}\text{U}$ fission.
(a) How many fissions occur per second when the reactor is critical ($K = 1$)?
(b) If a small disturbance temporarily raises $K$ to $1.1$ starting from $1000$ fissions in generation $1$, how many fissions occur in generation $4$ before control rods restore $K = 1$?

**Step 1:** Convert the energy per fission from MeV to joules.

$$
E_{\text{fission}} = 200\text{ MeV} = 200 \times 10^6\text{ eV} \times 1.6 \times 10^{-19}\text{ J/eV} = 3.2 \times 10^{-11}\text{ J}
$$

**Step 2:** Divide the reactor power ($3.2\text{ MW} = 3.2 \times 10^6\text{ J/s}$) by the energy per fission.

$$
\text{Fissions per second} = \frac{3.2 \times 10^6\text{ J/s}}{3.2 \times 10^{-11}\text{ J/fission}} = 10^{17}\text{ fissions/s}
$$

**Step 3:** Use the definition of $K$ step by step from generation $1$ to generation $4$.

- Generation $1$: $N_1 = 1000$
- Generation $2$: $N_2 = K N_1 = 1.1 \times 1000 = 1100$
- Generation $3$: $N_3 = K N_2 = 1.1 \times 1100 = 1210$
- Generation $4$: $N_4 = K N_3 = 1.1 \times 1210 = 1331$

Even a slight rise to $K = 1.1$ causes exponential growth, which is why cadmium control rods and safety rods are essential to keep $K = 1$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| $Q$-value (atomic masses) | $Q = \left[(M_{\text{U}} + m_n) - (M_{\text{Ba}} + M_{\text{Kr}} + 3m_n)\right]c^2$ | Energy released in ${}^{235}_{92}\text{U}$ fission ($\text{MeV}$) |
| Mass-energy conversion | $B.E. = \Delta m \times 931.5\text{ MeV}$ | Energy equivalent of mass defect $\Delta m$ in $\text{u}$ |
| $Q$-value (binding energies) | $Q = B_{\text{products}} - B_{\text{reactants}}$ | Excess energy from total $B.E.$ increase ($\text{MeV}$) |
| Multiplication factor | $K = \frac{N_{n}}{N_{n-1}}$ | Ratio of fissions in successive generations (dimensionless) |

---

## Common Mistakes and JEE Traps

1. **Thinking fast neutrons are best for ${}^{235}_{92}\text{U}$ fission**
   - **Wrong:** Fast neutrons ($2\text{ MeV}$) produced in fission directly trigger the next ${}^{235}_{92}\text{U}$ fission efficiently.
   - **Right:** Fast neutrons escape easily without interacting; they must be slowed down by a **moderator** to thermal energies ($\approx 0.04\text{ eV}$) so ${}^{235}_{92}\text{U}$ has a large probability of absorbing them.

2. **Confusing moderators with control rods**
   - **Wrong:** Cadmium rods slow down neutrons, while heavy water absorbs excess neutrons.
   - **Right:** **Moderators** ($\text{H}_2\text{O}$, $\text{D}_2\text{O}$, graphite) *slow down* neutrons through elastic collisions with light nuclei without absorbing them; **control rods** (cadmium) *absorb* neutrons to regulate $K$.

3. **Double-counting electron masses in the $Q$-value of fission**
   - **Wrong:** Subtracting $92m_e$ from $M_{\text{U}}$ without subtracting $56m_e$ and $36m_e$ from $M_{\text{Ba}}$ and $M_{\text{Kr}}$.
   - **Right:** Because $92 = 56 + 36$, all electron masses cancel out, so $\Delta m = \Delta m_{\text{atom}} = \Delta m_{\text{nucleus}}$ and atomic masses can be used directly.

4. **Confusing $K = 1$ with a stopped reactor**
   - **Wrong:** $K = 1$ means no fissions are happening.
   - **Right:** $K = 1$ (critical) means the number of fissions per generation stays constant, which is required for **steady power generation**.

---

## Quick Check (Try It Yourself)

1. Why does a nuclear reactor need a moderator if fission already releases neutrons?

<details>
<summary>Show Answer & Explanation</summary>

Neutrons emitted in the fission of ${}^{235}_{92}\text{U}$ have an average kinetic energy of about $2\text{ MeV}$, which is too fast they tend to escape the reactor without interacting with uranium nuclei. A moderator (such as $\text{H}_2\text{O}$, $\text{D}_2\text{O}$, or graphite) slows them down via collisions with light nuclei to thermal energies ($\approx 0.04\text{ eV}$), where ${}^{235}_{92}\text{U}$ has a large probability of absorbing them.

</details>

2. In the fission reaction ${}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow {}^{236}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + x\,{}^{1}_{0}\text{n}$, find $x$ and state the average number of neutrons emitted per fission event across all possible fission pathways.

<details>
<summary>Show Answer & Explanation</summary>

Conserving total mass number gives:

$$
235 + 1 = 141 + 92 + x \implies 236 = 233 + x \implies x = 3
$$

Across all possible fission combinations, an average of $2.5$ neutrons are emitted per fission event.

</details>

3. What happens to the power output of a reactor if $K > 1$, and which two components can be inserted to bring $K$ down?

<details>
<summary>Show Answer & Explanation</summary>

When $K > 1$, the reaction rate and reactor power increase exponentially; if $K$ is not brought down, the reactor becomes supercritical and may explode. **Control rods** (made of neutron-absorbing material such as cadmium) and **safety rods** can be inserted into the reactor to absorb excess neutrons and reduce $K$.

</details>

