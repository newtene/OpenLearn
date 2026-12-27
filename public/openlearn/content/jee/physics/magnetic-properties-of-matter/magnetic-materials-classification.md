## Introduction

Hold a fridge magnet near a steel spoon and it snaps right onto the metal. Hold that same magnet near a copper coin, a glass of water, or an aluminium can, and nothing seems to happen. Yet *every* substance in the universe solid, liquid, or gas responds to a magnetic field. Some are fiercely pulled in, some are faintly attracted, and some are actually pushed away.

Think of how crowds react when a famous celebrity walks into a room. Some people rush toward them in tight, coordinated groups (**ferromagnetism**). Others turn their heads with mild interest, though random chatter keeps most of them distracted (**paramagnetism**). A third group quietly steps back to clear the space (**diamagnetism**). At the atomic level, electrons orbiting nuclei and spinning on their axes act like tiny current loops, giving atoms magnetic properties that determine which "crowd behavior" a material exhibits.

Before diving in, make sure you are comfortable with:
- Magnetic dipole moment ($\vec{m}$) and magnetisation ($\vec{M}$, magnetic moment per unit volume)
- Magnetic intensity ($\vec{H}$) and magnetic field ($\vec{B}_0 = \mu_0 \vec{H}$ in vacuum)
- The relationships $\vec{M} = \chi \vec{H}$, $\mu_r = 1 + \chi$, and $\mu = \mu_0 \mu_r = \mu_0(1 + \chi)$

---

## Magnetic Classification of Substances

Every material falls into one of three magnetic classes **diamagnetic**, **paramagnetic**, or **ferromagnetic** based on how strongly it magnetises in an external magnetic field and in which direction.

![Graph of magnetic flux density B versus magnetic field intensity H for ferromagnetic, paramagnetic, vacuum, and diamagnetic materials.](assets/magnetic-permeability-curves.webp)
*Figure: Plot of magnetic flux density B against magnetic field intensity H comparing the permeabilities of ferromagnetic, paramagnetic, free space, and diamagnetic materials.*

Because $\chi$ (magnetic susceptibility), $\mu_r$ (relative magnetic permeability), and $\mu$ (magnetic permeability) are linked by $\mu_r = 1 + \chi$ and $\mu = \mu_0 \mu_r$, knowing the range of one immediately tells you the ranges of the other two. Here, $\varepsilon$ represents a small positive number used to quantify weak paramagnetic responses.

| Property | Diamagnetic | Paramagnetic | Ferromagnetic |
| --- | --- | --- | --- |
| **Magnetic Susceptibility ($\chi$)** | $-1 \le \chi < 0$ | $0 < \chi < \varepsilon$ | $\chi \gg 1$ |
| **Relative Permeability ($\mu_r$)** | $0 \le \mu_r < 1$ | $1 < \mu_r < 1 + \varepsilon$ | $\mu_r \gg 1$ |
| **Permeability ($\mu$)** | $\mu < \mu_0$ | $\mu > \mu_0$ | $\mu \gg \mu_0$ |
| **Response to External Field** | Feebly magnetised opposite to field (repelled) | Feebly magnetised along field (weakly attracted) | Strongly magnetised along field (strongly attracted) |

```mermaid
flowchart TD
    A["Place material in external magnetic field"] --> B{"Sign and size of susceptibility?"}
    B -->|"Negative: -1 <= chi < 0"| C["Diamagnetic (repelled; field lines expelled)"]
    B -->|"Small positive: 0 < chi < epsilon"| D["Paramagnetic (weakly attracted; field lines concentrated)"]
    B -->|"Very large positive: chi >> 1"| E["Ferromagnetic (strongly attracted; domains align)"]
```

---

## Diamagnetism

### Atomic Origin and Lenz's Law

Electrons orbiting a nucleus behave like tiny current-carrying loops and therefore possess orbital magnetic moments. In **diamagnetic** substances, the individual atomic magnetic moments cancel each other out, so the **net magnetic moment of each atom is zero** in the absence of an external field.

When an external magnetic field is applied, the orbiting electrons experience a change in magnetic flux. By **Lenz's law**, an induced current is set up to oppose this change:
- Electrons whose orbital magnetic moment points in the **same** direction as the applied field **slow down**.
- Electrons whose orbital magnetic moment points in the **opposite** direction **speed up**.

As a result, the substance develops a small net induced magnetic moment **opposite** to the applied field, causing it to be feebly repelled.

Because every atom has orbiting electrons, diamagnetism is actually present in *all* substances. However, in paramagnetic and ferromagnetic materials, this weak effect is completely overshadowed by stronger magnetic interactions.

### Field Line Expulsion and Examples

When a diamagnetic bar is placed in an external magnetic field, the magnetic field lines are **repelled or expelled** from the interior, slightly reducing the field inside (typically by about $1$ part in $10^5$).

Common diamagnetic materials include **bismuth ($\text{Bi}$), zinc ($\text{Zn}$), copper ($\text{Cu}$), silver ($\text{Ag}$), gold ($\text{Au}$), lead ($\text{Pb}$), water, mercury ($\text{Hg}$), sodium chloride ($\text{NaCl}$), nitrogen ($\text{N}_2$ at STP), hydrogen ($\text{H}_2$), and silicon ($\text{Si}$)**.

### Superconductors and the Meissner Effect

The most extreme diamagnetic materials are **superconductors** metals cooled to very low temperatures that exhibit both perfect electrical conductivity and **perfect diamagnetism**. Inside a superconductor, magnetic field lines are **completely expelled**, giving:

![Magnetic field lines curving around and completely expelled from a superconducting sphere.](assets/meissner-effect-superconductor.webp)
*Figure: Field-line plot of the Meissner effect showing external magnetic field lines completely expelled from the interior of a superconducting sphere.*

$$
\chi = -1 \quad \text{and} \quad \mu_r = 0
$$

This phenomenon of perfect diamagnetism in superconductors is called the **Meissner effect**. Because a superconductor strongly repels a magnet (and by Newton's third law is repelled by it), superconducting magnets are used to run **magnetically levitated (maglev) superfast trains**.

### Five Experimental Properties of Diamagnetic Substances

1. **Freely suspended rod:** When a rod of diamagnetic material is suspended freely between two magnetic poles, its axis aligns **perpendicular** to the magnetic field.
2. **Non-uniform magnetic field:** A diamagnetic substance tends to move from the **stronger** to the **weaker** part of a non-uniform magnetic field.
3. **U-tube liquid level:** If a diamagnetic liquid is poured into a U-tube and one arm is placed between the poles of a strong magnet, the liquid level in that arm is **depressed**.
4. **Ascending gas:** A diamagnetic gas allowed to ascend between magnetic poles **spreads across** (perpendicular to) the field.
5. **Temperature dependence:** The susceptibility ($\chi$) of a diamagnetic substance is **independent of temperature**.

---

## Paramagnetism

### Permanent Atomic Dipoles and Thermal Agitation

Unlike diamagnetic atoms, the individual atoms, ions, or molecules of a **paramagnetic** material possess a **permanent magnetic dipole moment** of their own. Left alone at room temperature, ceaseless random thermal motion keeps these tiny dipoles pointing in all directions, so the bulk material shows no net magnetisation.

![Diagram comparing disordered atomic magnetic moments with no external field against aligned moments when an external magnetic field is applied.](assets/paramagnetic-moments-alignment.webp)
*Figure: Schematic of a paramagnetic material showing randomly oriented atomic magnetic moments in zero field and alignment along an applied external magnetic field.*

When a strong enough external field $\vec{B}_0$ is applied especially at low temperatures the atomic dipoles partially align with $\vec{B}_0$. As a result, magnetic field lines **concentrate inside** the material, slightly enhancing the internal field (again typically by about $1$ part in $10^5$).

Common paramagnetic materials include **aluminium ($\text{Al}$), sodium ($\text{Na}$), calcium ($\text{Ca}$), oxygen ($\text{O}_2$ at STP), and copper chloride ($\text{CuCl}_2$)**.

### Curie's Law and Saturation

Experimentally, Pierre Curie found that for a paramagnetic material, magnetisation $M$ is directly proportional to the applied field $B_0$ and inversely proportional to the absolute (Kelvin) temperature $T$:

![Graphs of magnetic susceptibility chi versus temperature T and inverse susceptibility 1/chi versus T for a paramagnetic material.](assets/curie-law-susceptibility-plot.webp)
*Figure: Curie's law plots showing magnetic susceptibility chi decreasing inversely with temperature T and inverse susceptibility 1/chi increasing linearly with T.*

$$
M = \frac{C B_0}{T}
$$

Using $M = \chi H$ and $B_0 = \mu_0 H$, we can substitute $M$ and $B_0$ to find the susceptibility:

$$
\chi H = \frac{C (\mu_0 H)}{T} \implies \chi = \frac{C \mu_0}{T}
$$

Here, $C$ is **Curie's constant**. Notice that unlike diamagnetic materials, both $\chi$ and $\mu_r$ for a paramagnetic material depend on temperature.

What happens if we keep increasing $B_0$ or lowering $T$? Eventually, all the atomic dipoles become **perfectly aligned** with the field. At this point, magnetisation reaches its **saturation value $M_s$**, and **Curie's law is no longer valid** beyond this limit.

### Five Experimental Properties of Paramagnetic Substances

1. **Freely suspended rod:** A paramagnetic rod suspended freely between two magnetic poles aligns **parallel** to the magnetic field (with poles induced at its ends opposite to the nearer magnet poles).
2. **Non-uniform magnetic field:** A paramagnetic substance tends to move from the **weaker** to the **stronger** part of a non-uniform magnetic field.
3. **U-tube liquid level:** If a paramagnetic solution is poured into a U-tube and one arm is placed between strong magnetic poles, the liquid level in that arm **rises**.
4. **Ascending gas:** A paramagnetic gas allowed to ascend between magnetic pole-pieces **spreads along** the direction of the field.
5. **Temperature dependence:** Magnetic susceptibility varies inversely with Kelvin temperature:

$$
\chi_m \propto \frac{1}{T}
$$

---

## Ferromagnetism

### Domain Theory

Atoms in a **ferromagnetic** material also have permanent magnetic dipole moments, just like paramagnetic atoms. However, they interact strongly with their neighbors and **spontaneously align themselves in a common direction** over macroscopic regions called **domains**.

![Diagram illustrating magnetic domains in a ferromagnetic material rotating and growing to align with an applied external magnetic field.](assets/ferromagnetic-domain-growth.webp)
*Figure: Schematic of ferromagnetic domain theory showing randomly oriented magnetic domains aligning and growing in the direction of an applied external magnetic field.*

- A typical domain is about **$1\text{ mm}$** across and contains roughly **$10^{11}$ atoms**.
- Each individual domain is already magnetised to saturation, but in an unmagnetised sample, different domains point in random directions, so the net bulk magnetisation is zero.

When an external magnetic field $\vec{B}_0$ is applied, two things happen simultaneously:
1. **Domain rotation:** Domains orient themselves toward the direction of $\vec{B}_0$.
2. **Domain growth:** Domains already aligned with $\vec{B}_0$ grow larger at the expense of neighboring domains.

Together, these processes can merge the domains into a single "giant" aligned domain, concentrating field lines strongly inside the material and giving ferromagnetic elements such as **iron ($\text{Fe}$), cobalt ($\text{Co}$), nickel ($\text{Ni}$), and gadolinium ($\text{Gd}$)** relative permeabilities of **$\mu_r > 1000$**.

### Hard vs. Soft Ferromagnets

What happens when the external magnetic field $\vec{B}_0$ is turned off?

- **Hard ferromagnets:** Magnetisation **persists** after the external field is removed. Examples include **Alnico** (an alloy of iron, aluminium, nickel, cobalt, and copper) and naturally occurring **lodestone**. They are used to make permanent magnets, such as compass needles.
- **Soft ferromagnets:** Magnetisation **disappears** when the external field is removed. **Soft iron** is the classic example, making it ideal for electromagnets and transformer cores.

### Curie Temperature ($T_c$)

Heating a ferromagnetic material agitates the atoms and gradually breaks down the domain alignment. Above a critical temperature called the **Curie temperature ($T_c$)**, the domain structure disintegrates and the ferromagnet **transitions into a paramagnetic material**.

- Curie temperature of **iron ($\text{Fe}$)**: **$770^\circ\text{C}$**
- Curie temperature of **nickel ($\text{Ni}$)**: **$358^\circ\text{C}$**

Above the Curie temperature ($T > T_c$), the material is in the paramagnetic phase and its susceptibility is given by:

$$
\chi = \frac{C}{T - T_c} \quad (T > T_c)
$$

---

## Worked Examples

### Example 1: Identifying Material Type from Susceptibility

A material at $300\text{ K}$ has a magnetic susceptibility of $\chi = -1.66 \times 10^{-5}$. Identify its magnetic class and calculate its relative permeability $\mu_r$.

**Idea / Strategy:** Check the sign and magnitude of $\chi$ against the classification ranges, then use $\mu_r = 1 + \chi$.

1. Since $\chi = -1.66 \times 10^{-5}$ satisfies $-1 \le \chi < 0$, the material is **diamagnetic** (in fact, this is the value for bismuth).
2. Calculate the relative permeability:

$$
\mu_r = 1 + \chi = 1 + (-1.66 \times 10^{-5}) = 0.9999834
$$

Since $0 \le \mu_r < 1$, we also have $\mu < \mu_0$, confirming diamagnetism.

---

### Example 2: Temperature Dependence in Paramagnets and Ferromagnets Above $T_c$

A paramagnetic sample has susceptibility $\chi_1 = 1.2 \times 10^{-5}$ at $300\text{ K}$. (a) Find its susceptibility at $150\text{ K}$ assuming it remains far from saturation. (b) Separately, if a piece of iron ($T_c = 770^\circ\text{C}$) is heated to $870^\circ\text{C}$ and then to $970^\circ\text{C}$, by what factor does its susceptibility change?

**Idea / Strategy:** Use Curie's law ($\chi \propto \frac{1}{T}$) for the paramagnet, and $\chi = \frac{C}{T - T_c}$ for iron above $T_c$.

**Part (a):** By Curie's law, $\chi = \frac{C \mu_0}{T}$, so $\chi T = \text{constant}$:

$$
\frac{\chi_2}{\chi_1} = \frac{T_1}{T_2} = \frac{300\text{ K}}{150\text{ K}} = 2
$$

$$
\chi_2 = 2 \times 1.2 \times 10^{-5} = 2.4 \times 10^{-5}
$$

**Part (b):** Both $870^\circ\text{C}$ and $970^\circ\text{C}$ are above iron's Curie temperature $T_c = 770^\circ\text{C}$, so iron is in its paramagnetic phase. Since $T - T_c$ is a temperature difference, its value is the same in ${}^\circ\text{C}$ and $\text{K}$:

$$
\frac{\chi_{970}}{\chi_{870}} = \frac{870 - 770}{970 - 770} = \frac{100}{200} = \frac{1}{2}
$$

The susceptibility drops to **half** its value when heated from $870^\circ\text{C}$ to $970^\circ\text{C}$.

---

### Example 3: Atoms, Dipole Moment, and Magnetisation of a Cubic Iron Domain

A domain in ferromagnetic iron is in the form of a cube of side length $1\ \mu\text{m}$. Estimate the number of iron atoms in the domain, the maximum possible dipole moment, and the maximum magnetisation of the domain. (Molar mass of iron $= 55\text{ g/mol}$, density $= 7.9\text{ g/cm}^3$, atomic dipole moment $= 9.27 \times 10^{-24}\text{ A m}^2$, Avogadro's number $N_A = 6.023 \times 10^{23}\text{ mol}^{-1}$.)

**Idea / Strategy:** Find the domain's volume, convert it to mass using density, use molar mass and Avogadro's number to count the atoms, multiply by the atomic dipole moment for $m_{\max}$, and divide by volume for $M_{\max}$.

1. **Volume of the cubic domain:**

$$
V = (1\ \mu\text{m})^3 = (10^{-6}\text{ m})^3 = 10^{-18}\text{ m}^3 = 10^{-12}\text{ cm}^3
$$

2. **Mass of the domain:**

$$
\text{Mass} = \text{density} \times \text{volume} = 7.9\text{ g/cm}^3 \times 10^{-12}\text{ cm}^3 = 7.9 \times 10^{-12}\text{ g}
$$

3. **Number of iron atoms ($N$):** Since $55\text{ g}$ of iron contains $6.023 \times 10^{23}$ atoms:

$$
N = \frac{7.9 \times 10^{-12}\text{ g}}{55\text{ g/mol}} \times 6.023 \times 10^{23}\text{ mol}^{-1} = 8.65 \times 10^{10}\text{ atoms}
$$

4. **Maximum possible dipole moment ($m_{\max}$):** Achieved when all atomic moments are perfectly aligned:

$$
m_{\max} = N \times m_{\text{atom}} = (8.65 \times 10^{10}) \times (9.27 \times 10^{-24}\text{ A m}^2) = 8.0 \times 10^{-13}\text{ A m}^2
$$

5. **Maximum magnetisation ($M_{\max}$):**

$$
M_{\max} = \frac{m_{\max}}{V} = \frac{8.0 \times 10^{-13}\text{ A m}^2}{10^{-18}\text{ m}^3} = 8.0 \times 10^5\text{ A/m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| **Susceptibility & Permeability** | $\mu_r = 1 + \chi$, $\mu = \mu_0(1 + \chi)$ | $\chi$ and $\mu_r$ are dimensionless; $\mu$ in $\text{T m/A}$ (or $\text{N/A}^2$) |
| **Magnetisation** | $M = \chi H$ | $M$ and $H$ in $\text{A/m}$ |
| **Superconductor (Meissner Effect)** | $\chi = -1$, $\mu_r = 0$ | Complete expulsion of magnetic field lines |
| **Curie's Law (Paramagnets)** | $M = \frac{C B_0}{T}$, $\chi = \frac{C \mu_0}{T}$ | $T$ in $\text{K}$; valid only below saturation $M_s$ |
| **Ferromagnet Above $T_c$** | $\chi = \frac{C}{T - T_c}$ | Valid for $T > T_c$ (paramagnetic phase) |

---

## Common Mistakes and JEE Traps

1. **Using Celsius instead of Kelvin in Curie's Law**
   - **Wrong:** Doubling the temperature from $27^\circ\text{C}$ to $54^\circ\text{C}$ halves $\chi$.
   - **Right:** Curie's law uses absolute temperature $T$ in **Kelvin** ($27^\circ\text{C} = 300\text{ K}$, $54^\circ\text{C} = 327\text{ K}$), so $\chi$ drops by $\frac{300}{327}$, not $\frac{1}{2}$. (Note: in $\chi = \frac{C}{T - T_c}$, the *difference* $T - T_c$ is the same in ${}^\circ\text{C}$ and $\text{K}$.)

2. **Confusing Diamagnetic and Paramagnetic Rod Alignment**
   - **Wrong:** Assuming all rods align parallel to an external magnetic field.
   - **Right:** A freely suspended **paramagnetic** rod aligns **parallel** to the field, whereas a **diamagnetic** rod aligns **perpendicular** to the field (seeking weaker field regions at its ends).

3. **Applying Curie's Law at Very High Fields or Very Low Temperatures**
   - **Wrong:** Claiming $M \to \infty$ as $T \to 0\text{ K}$ using $M = \frac{C B_0}{T}$.
   - **Right:** Once all permanent atomic dipoles align with $\vec{B}_0$, magnetisation hits its **saturation value $M_s$**, and Curie's law breaks down.

4. **Thinking Diamagnetism Only Exists in "Diamagnetic" Materials**
   - **Wrong:** Saying paramagnetic or ferromagnetic atoms have no diamagnetic response.
   - **Right:** Diamagnetism is present in **all** substances due to orbiting electrons, but it is masked whenever atoms have permanent magnetic dipoles.

---

## Quick Check (Try It Yourself)

1. A superconductor is cooled below its critical temperature and placed in an external magnetic field. What are the values of its magnetic susceptibility $\chi$ and relative permeability $\mu_r$?

<details>
<summary>Show Answer & Explanation</summary>

By the **Meissner effect**, a superconductor exhibits perfect diamagnetism and expels all magnetic field lines from its interior. Therefore:

$$
\chi = -1 \quad \text{and} \quad \mu_r = 1 + \chi = 0
$$

</details>

2. A U-tube containing a liquid is placed so that one arm sits between the poles of a strong magnet, and the liquid level in that arm rises. What type of magnetic material is the liquid, and how would a rod of this same class align if suspended freely between magnetic poles?

<details>
<summary>Show Answer & Explanation</summary>

Because the liquid moves into the stronger magnetic field region (causing the level to rise), it is **paramagnetic**. A freely suspended rod of a paramagnetic material aligns **parallel** to the magnetic field.

</details>

3. A sample of nickel ($T_c = 358^\circ\text{C}$) is heated to $458^\circ\text{C}$. Does it behave as a ferromagnet or a paramagnet, and what is the ratio of its susceptibility at $558^\circ\text{C}$ to its susceptibility at $458^\circ\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

Since $458^\circ\text{C} > T_c = 358^\circ\text{C}$, nickel is in its **paramagnetic** phase. Using $\chi = \frac{C}{T - T_c}$:

$$
\frac{\chi_{558}}{\chi_{458}} = \frac{458 - 358}{558 - 358} = \frac{100}{200} = \frac{1}{2}
$$

</details>

