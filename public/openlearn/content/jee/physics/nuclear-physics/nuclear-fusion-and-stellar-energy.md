## Introduction

Every second, the Sun radiates an enormous amount of energy into space, warming Earth and sustaining life. That energy does not come from burning chemical fuels or splitting heavy atoms like uranium. Instead, it comes from **nuclear fusion** the process of combining very light atomic nuclei into slightly heavier ones.

Think of two strong magnets held with their north poles facing each other. As you push them closer, they repel each other more and more strongly. However, if you push hard enough to bring them close enough for a hidden latch to snap shut, they lock together and release a burst of energy. Atomic nuclei behave in a remarkably similar way: both nuclei carry positive electric charge, so they repel each other via the electrostatic Coulomb force. Only when they are forced within roughly $1\text{ fm}$ ($10^{-15}\text{ m}$) of each other does the attractive, short-range nuclear force take over, snapping them together and releasing huge amounts of energy.

Before diving in, make sure you are comfortable with:
- Atomic mass number ($A$), atomic number ($Z$), and nuclear notation (${}_Z X^A$).
- Mass defect ($\Delta m$), binding energy ($\text{B.E.} = \Delta m\,c^2$), and the conversion $1\text{ u} \approx 931\text{ MeV}/c^2$.
- Basic electrostatic potential energy between two point charges, $U = \frac{q_1 q_2}{4\pi\varepsilon_0 r}$.

## Why Light Nuclei Fuse: The Binding Energy Curve

The binding energy per nucleon ($\text{B.E.}/A$) measures how tightly a nucleus is held together the higher the binding energy per nucleon, the more stable the nucleus. Across the periodic table, binding energy per nucleon rises rapidly for light nuclei, reaches a maximum of $8.8\text{ MeV}$ at ${}_{26}\text{Fe}^{56}$, and then slowly decreases for very heavy nuclei.

![Binding energy per nucleon versus mass number for common isotopes showing light nuclei, iron-56 peak, and heavy nuclei](assets/binding-energy-curve.webp)
*Figure: Average binding energy per nucleon versus mass number, illustrating why light nuclei release energy when they fuse toward the iron-56 peak.*

Because light nuclei (with mass number $A < 20$) sit low on this curve, they are less stable than medium-mass nuclei. When two unstable light nuclei fuse together to form a heavier nucleus, the binding energy per nucleon increases. Since the products are more tightly bound than the reactants, the total rest mass decreases, and the excess energy is released.

## Key Thermonuclear Fusion Reactions and Q-Value Derivations

Because fusion requires extreme temperatures to overcome electrostatic repulsion, fusion reactions are also called **thermonuclear reactions**. The easiest thermonuclear reactions to handle on Earth involve isotopes of hydrogen: **deuterium** ($D = {}_1\text{H}^2$) and **tritium** ($T = {}_1\text{H}^3$).

In any nuclear reaction, the **$Q$-value** is the energy released, equal to the difference between the rest mass energy of the reactants and the rest mass energy of the products:

$$
Q = (\text{Rest mass energy of reactants} - \text{Rest mass energy of products}) = \Delta m\,c^2
$$

When calculating $Q$-values from tables of atomic masses, we must carefully account for the atomic electrons. Let $M_D$, $M_T$, $M_H$, $M_{\text{He3}}$, and $M_{\text{He4}}$ denote the **atomic** masses of deuterium, tritium, protium (${}_1\text{H}^1$), helium-3, and helium-4, respectively, while $m_e$ is the mass of an electron and $m_n$ is the mass of a neutron. Subtracting the electron masses gives the bare nuclear masses.

### First D-D Reaction Branch

Two deuterons can fuse to produce a helium-3 nucleus, a neutron, and $3.3\text{ MeV}$ of energy:

$$
{}_1\text{H}^2 + {}_1\text{H}^2 \rightarrow {}_2\text{He}^3 + {}_0n^1 + 3.3\text{ MeV}
$$

Writing the mass defect in terms of nuclear masses (each deuterium atom has $1$ electron, and ${}_2\text{He}^3$ has $2$ electrons):

$$
Q = \left[2(M_D - m_e) - \left\{(M_{\text{He3}} - 2m_e) + m_n\right\}\right]c^2
$$

Notice that $-2m_e$ on the reactant side cancels $-2m_e$ on the product side:

$$
Q = \left[2M_D - (M_{\text{He3}} + m_n)\right]c^2
$$

### Second D-D Reaction Branch

Alternatively, two deuterons can fuse to produce a triton, a proton (hydrogen-1 nucleus), and $4.0\text{ MeV}$ of energy:

$$
{}_1\text{H}^2 + {}_1\text{H}^2 \rightarrow {}_1\text{H}^3 + {}_1\text{H}^1 + 4.0\text{ MeV}
$$

Expressing the $Q$-value using nuclear masses:

$$
Q = \left[2(M_D - m_e) - \left\{(M_T - m_e) + (M_H - m_e)\right\}\right]c^2
$$

Again, the electron masses cancel completely ($-2m_e$ on both sides):

$$
Q = \left[2M_D - (M_T + M_H)\right]c^2
$$

### The Deuterium-Tritium (D-T) Reaction

Fusing a deuteron with a triton yields an alpha particle (${}_2\text{He}^4$), a neutron, and a much larger energy release of $17.6\text{ MeV}$:

![Diagram of deuterium and tritium fusing into helium-4 and a neutron while releasing energy](assets/deuterium-tritium-fusion.webp)
*Figure: Deuterium-tritium fusion producing a helium-4 nucleus, a free neutron, and 17.6 MeV of energy.*

$$
{}_1\text{H}^2 + {}_1\text{H}^3 \rightarrow {}_2\text{He}^4 + {}_0n^1 + 17.6\text{ MeV}
$$

Using nuclear masses:

$$
Q = \left[\left\{(M_D - m_e) + (M_T - m_e)\right\} - \left\{(M_{\text{He4}} - 2m_e) + m_n\right\}\right]c^2
$$

Once more, $-2m_e$ cancels out:

$$
Q = \left[(M_D + M_T) - (M_{\text{He4}} + m_n)\right]c^2
$$

### Atomic Mass vs. Nuclear Mass Rule

In all three derivations above, the electron masses canceled out. This leads to a general rule: for both **nuclear fission** and **nuclear fusion**, the mass defect calculated using atomic masses is identical to the mass defect calculated using bare nuclear masses:

$$
\Delta m = \Delta m_{\text{atom}} = \Delta m_{\text{nucleus}}
$$

## Conditions Required for Nuclear Fusion

Unlike nuclear fission, which can be triggered by a slow-moving neutron at room temperature, nuclear fusion does not occur spontaneously under ordinary conditions. Two positively charged nuclei repel each other strongly via the Coulomb force. For fusion to occur, the nuclei must be brought within a separation of about $1\text{ fermi}$ ($1\text{ fm} = 10^{-15}\text{ m}$), where the attractive nuclear force dominates.

To achieve this close approach, the reacting nuclei require very high kinetic energy, which corresponds to the following conditions:

1. **Ultra-high temperature:** Temperatures of the order of $10^7\text{ K}$ to $10^9\text{ K}$ give the nuclei sufficient thermal kinetic energy to overcome the Coulomb barrier.
2. **High pressure:** At sufficiently high pressure, nuclei are compressed closer together, allowing fusion to take place at lower temperatures as well.

When fusion does occur, the energy released in fusion exceeds the energy liberated in the fission of heavy nuclei.

## Fusion Reactions in the Sun: The Proton-Proton (p-p) Cycle

In the core of the Sun and similar stars, hydrogen is converted into helium through a multi-step sequence known as the **proton-proton ($p\text{-}p$) cycle**. Each step releases energy in the form of kinetic energy, gamma-ray photons ($\gamma$), and neutrinos ($\nu$):

![Horizontal schematic of the proton-proton fusion reaction chain converting hydrogen into helium-4](assets/proton-proton-chain.webp)
*Figure: The proton-proton (p-p) chain reaction converting four protons into a helium-4 nucleus in the Sun.*

| Step | Nuclear Reaction | Energy Released |
| :--- | :--- | :--- |
| (i) | ${}_1\text{H}^1 + {}_1\text{H}^1 \rightarrow {}_1\text{H}^2 + {}_{+1}e^0 + \nu$ | $0.42\text{ MeV}$ |
| (ii) | ${}_{+1}e^0 + {}_{-1}e^0 \rightarrow \gamma + \gamma$ | $1.02\text{ MeV}$ |
| (iii) | ${}_1\text{H}^2 + {}_1\text{H}^1 \rightarrow {}_2\text{He}^3 + \gamma$ | $5.49\text{ MeV}$ |
| (iv) | ${}_2\text{He}^3 + {}_2\text{He}^3 \rightarrow {}_2\text{He}^4 + 2\,{}_1\text{H}^1$ | $12.86\text{ MeV}$ |

Notice that step (iv) consumes two ${}_2\text{He}^3$ nuclei, each of which requires one run of steps (i), (ii), and (iii). Therefore, the complete cycle combines the steps in the ratio:

$$
2\left[(\text{i}) + (\text{ii}) + (\text{iii})\right] + (\text{iv})
$$

```mermaid
flowchart TD
    A["Step (i) x2: 1H1 + 1H1 -> 1H2 + +1e0 + nu (0.42 MeV each)"] --> B["Step (ii) x2: +1e0 + -1e0 -> 2 gamma (1.02 MeV each)"]
    A --> C["Step (iii) x2: 1H2 + 1H1 -> 2He3 + gamma (5.49 MeV each)"]
    C --> D["Step (iv) x1: 2He3 + 2He3 -> 2He4 + 2 1H1 (12.86 MeV)"]
    B --> E["Net Reaction: 4 1H1 + 2 -1e0 -> 2He4 + 2 nu + 6 gamma + 26.7 MeV"]
    D --> E
```

### Deriving the Net Solar Fusion Equation

Adding $2\left[(\text{i}) + (\text{ii}) + (\text{iii})\right] + (\text{iv})$ together:

- **Reactants:** $2(2\,{}_1\text{H}^1) + 2({}_{+1}e^0 + {}_{-1}e^0) + 2({}_1\text{H}^2 + {}_1\text{H}^1) + 2\,{}_2\text{He}^3$
- **Products:** $2({}_1\text{H}^2 + {}_{+1}e^0 + \nu) + 2(2\gamma) + 2({}_2\text{He}^3 + \gamma) + ({}_2\text{He}^4 + 2\,{}_1\text{H}^1)$

Canceling the intermediate species ($2\,{}_1\text{H}^2$, $2\,{}_{+1}e^0$, and $2\,{}_2\text{He}^3$) that appear on both sides gives:

$$
6\,{}_1\text{H}^1 + 2\,{}_{-1}e^0 \rightarrow {}_2\text{He}^4 + 2\,{}_1\text{H}^1 + 6\gamma + 2\nu
$$

Finally, subtracting $2\,{}_1\text{H}^1$ from both sides and summing the energies $2(0.42 + 1.02 + 5.49) + 12.86 = 26.72\text{ MeV} \approx 26.7\text{ MeV}$ yields the net $p\text{-}p$ cycle reaction:

$$
4\,{}_1\text{H}^1 + 2\,{}_{-1}e^0 \rightarrow {}_2\text{He}^4 + 2\nu + 6\gamma + 26.7\text{ MeV}
$$

## Worked Examples

### Example 1: Energy Released in Triple-Alpha Fusion to Carbon-12

Calculate the energy released when three alpha particles (${}_2\text{He}^4$) combine to form a ${}_6\text{C}^{12}$ nucleus. The atomic mass of ${}_2\text{He}^4$ is $4.002603\text{ u}$, and the atomic mass of ${}_6\text{C}^{12}$ is exactly $12\text{ u}$. Take $1\text{ u} = 931\text{ MeV}/c^2$.

**Idea / Strategy:**
Since this is a fusion reaction, $\Delta m = \Delta m_{\text{atom}} = \Delta m_{\text{nucleus}}$, so we can subtract the given atomic masses directly to find the mass defect $\Delta m$, then multiply by $931\text{ MeV/u}$ to obtain the $Q$-value.

**Step 1: Write the fusion reaction.**

$$
3\left({}_2\text{He}^4\right) \rightarrow {}_6\text{C}^{12}
$$

**Step 2: Calculate the mass defect $\Delta m$.**

$$
\Delta m = 3\,m({}_2\text{He}^4) - m({}_6\text{C}^{12})
$$

$$
\Delta m = 3(4.002603\text{ u}) - 12\text{ u} = 12.007809\text{ u} - 12\text{ u} = 0.007809\text{ u}
$$

**Step 3: Convert the mass defect to energy.**

$$
Q = \Delta m\,c^2 = (0.007809\text{ u})\left(931\text{ MeV/u}\right) = 7.27\text{ MeV}
$$

### Example 2: Kinetic Energy and Temperature for Deuteron-Deuteron Closest Approach

Consider two deuterons moving towards each other with equal speeds in a deuteron gas. What should be their kinetic energies (when widely separated) so that the closest separation between them becomes $2\text{ fm}$? Assume that the nuclear force is not effective for separations greater than $2\text{ fm}$. At what temperature will the deuterons have this kinetic energy on average?

**Idea / Strategy:**
As the two deuterons approach each other, electrostatic Coulomb repulsion slows them down until both momentarily come to rest at their closest separation ($r = 2\text{ fm}$). By conservation of mechanical energy, the initial total kinetic energy ($2K$) converts completely into Coulomb potential energy. Then, equate the kinetic energy $K$ per deuteron to the average thermal kinetic energy $1.5\,kT$ to find the gas temperature $T$.

**Step 1: Apply conservation of energy at closest separation.**

Each deuteron carries charge $e = 1.6 \times 10^{-19}\text{ C}$ and starts with kinetic energy $K$. At closest separation $r = 2\text{ fm} = 2 \times 10^{-15}\text{ m}$, their kinetic energy is zero and the electrostatic potential energy is $\frac{e^2}{4\pi\varepsilon_0 r}$:

$$
2K = \frac{e^2}{4\pi\varepsilon_0 (2\text{ fm})}
$$

Substitute $e = 1.6 \times 10^{-19}\text{ C}$, $\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2/\text{C}^2$, and $r = 2 \times 10^{-15}\text{ m}$:

$$
2K = \frac{(1.6 \times 10^{-19}\text{ C})^2 \times (9 \times 10^9\text{ N m}^2/\text{C}^2)}{2 \times 10^{-15}\text{ m}}
$$

$$
K = 5.7 \times 10^{-14}\text{ J}
$$

**Step 2: Relate kinetic energy to the gas temperature.**

At temperature $T$, the average kinetic energy of random thermal motion for each nucleus is $1.5\,kT$, where $k = 1.38 \times 10^{-23}\text{ J/K}$ is the Boltzmann constant:

$$
1.5\,kT = 5.7 \times 10^{-14}\text{ J}
$$

$$
T = \frac{5.7 \times 10^{-14}\text{ J}}{1.5 \times 1.38 \times 10^{-23}\text{ J/K}} = 2.8 \times 10^9\text{ K}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| $Q$-value (general) | $Q = \Delta m\,c^2$ | Energy released ($\text{MeV}$ or $\text{J}$); $1\text{ u} \approx 931\text{ MeV}/c^2$ |
| Mass defect in fission & fusion | $\Delta m = \Delta m_{\text{atom}} = \Delta m_{\text{nucleus}}$ | Electron masses cancel out ($\text{u}$ or $\text{kg}$) |
| D-D ($^3\text{He}$ branch) $Q$-value | $Q = [2M_D - (M_{\text{He3}} + m_n)]c^2$ | $3.3\text{ MeV}$ released |
| D-D ($^3\text{H}$ branch) $Q$-value | $Q = [2M_D - (M_T + M_H)]c^2$ | $4.0\text{ MeV}$ released |
| D-T $Q$-value | $Q = [(M_D + M_T) - (M_{\text{He4}} + m_n)]c^2$ | $17.6\text{ MeV}$ released |
| Net solar $p\text{-}p$ cycle | $4\,{}_1\text{H}^1 + 2\,{}_{-1}e^0 \rightarrow {}_2\text{He}^4 + 2\nu + 6\gamma + 26.7\text{ MeV}$ | $2[(\text{i})+(\text{ii})+(\text{iii})] + (\text{iv})$ |
| Head-on Coulomb barrier | $2K = \frac{e^2}{4\pi\varepsilon_0 r}$ | $K$ per deuteron ($\text{J}$); $r$ is closest separation ($\text{m}$) |
| Average thermal kinetic energy | $K = 1.5\,kT$ | $k = 1.38 \times 10^{-23}\text{ J/K}$, $T$ in $\text{K}$ |

## Common Mistakes and JEE Traps

1. **Forgetting the factor of $2$ in total kinetic energy ($2K$ vs. $K$):**
   - **Wrong:** Setting $K = \frac{e^2}{4\pi\varepsilon_0 r}$ when two identical deuterons move toward each other with equal speeds.
   - **Right:** Both deuterons carry kinetic energy $K$, so the total initial kinetic energy that converts to Coulomb potential energy is $2K = \frac{e^2}{4\pi\varepsilon_0 r}$.

2. **Double-counting or forgetting to cancel electron masses:**
   - **Wrong:** Subtracting $2m_e$ from the atomic mass defect in a fusion reaction thinking electron masses remain.
   - **Right:** In both fission and fusion, total atomic number $Z$ is conserved, so electron masses always cancel ($\Delta m = \Delta m_{\text{atom}} = \Delta m_{\text{nucleus}}$).

3. **Simply adding the four $p\text{-}p$ cycle energies without multipliers:**
   - **Wrong:** Adding $0.42 + 1.02 + 5.49 + 12.86 = 19.79\text{ MeV}$ to get the energy per ${}_2\text{He}^4$ formed in the Sun.
   - **Right:** Steps (i), (ii), and (iii) must each occur **twice** for every one occurrence of step (iv), giving $2(0.42 + 1.02 + 5.49) + 12.86 = 26.7\text{ MeV}$.

## Quick Check (Try It Yourself)

1. Why do light nuclei with mass number $A < 20$ release energy when they fuse, whereas heavy nuclei like ${}_{92}\text{U}^{235}$ release energy when they split?

<details>
<summary>Show Answer & Explanation</summary>

Light nuclei ($A < 20$) have a lower binding energy per nucleon than medium-mass nuclei, so fusing them together **increases** the binding energy per nucleon and releases excess energy. Heavy nuclei sit past the ${}_{26}\text{Fe}^{56}$ peak ($8.8\text{ MeV}$), where binding energy per nucleon slowly decreases as $A$ increases, so splitting them into medium-mass nuclei also increases binding energy per nucleon and releases energy.

</details>

2. In the solar $p\text{-}p$ cycle, why is step (ii) (${}_{+1}e^0 + {}_{-1}e^0 \rightarrow 2\gamma + 1.02\text{ MeV}$) multiplied by $2$ when finding the net reaction?

<details>
<summary>Show Answer & Explanation</summary>

Step (iv) requires two ${}_2\text{He}^3$ nuclei, which means step (iii) must occur twice. Each run of step (iii) consumes one deuteron (${}_1\text{H}^2$) produced by step (i), so step (i) must also occur twice, producing two positrons (${}_{+1}e^0$). Those two positrons each annihilate with an electron in step (ii), so step (ii) occurs twice as well, following $2[(\text{i}) + (\text{ii}) + (\text{iii})] + (\text{iv})$.

</details>

3. Using the result from Example 2, if two deuterons instead had to reach a closest separation of $1\text{ fm}$ (half of $2\text{ fm}$), what initial kinetic energy $K$ would each deuteron need?

<details>
<summary>Show Answer & Explanation</summary>

From conservation of energy, $2K = \frac{e^2}{4\pi\varepsilon_0 r}$, so $K$ is inversely proportional to the closest separation $r$:

$$
K \propto \frac{1}{r}
$$

Halving $r$ from $2\text{ fm}$ to $1\text{ fm}$ doubles the required kinetic energy per deuteron from $5.7 \times 10^{-14}\text{ J}$ to $1.14 \times 10^{-13}\text{ J}$.

</details>

