## Introduction

For centuries, scientists treated atoms as tiny, solid, indivisible spheres much like indivisible billiard balls. That picture changed completely in the late nineteenth and early twentieth centuries when experiments with electricity and gases revealed that atoms themselves are built from smaller **subatomic particles**: negatively charged **electrons**, positively charged **protons**, and electrically neutral **neutrons**.

Think of an atom like a locked watch: from the outside it looks like a single unit, but probing it with electric and magnetic fields is like opening the back case to see the gears inside. Understanding how these three fundamental particles were discovered and how their charges and masses were measured lays the foundation for all of atomic structure, chemical bonding, and spectroscopy.

**Prerequisites:**
- Basic familiarity with electric charge (like charges repel, unlike charges attract).
- Comfort with scientific notation (for example, $1.6022 \times 10^{-19}$) and basic ratios.

---

## Cathode Ray Discharge Tube Experiments

In 1830, Michael Faraday observed that passing electricity through an electrolyte solution caused chemical reactions at the electrodes, liberating and depositing matter. This gave the first strong hint that electricity itself has a particulate nature.

![Schematic diagram of a cathode ray tube showing cathode, anode, electron beam, and fluorescent screen](assets/cathode-ray-tube.webp)
*Figure: Schematic of a cathode ray tube showing electrons emitted from the cathode, passing through the anode, and striking a fluorescent screen.*

To explore electricity without a liquid medium, Faraday and other scientists in the mid-1850s studied electrical discharge through gases inside partially evacuated glass tubes called **cathode ray discharge tubes**.

### Experimental Setup and Conditions

A cathode ray discharge tube is a sealed glass tube containing two thin metal plates called **electrodes** a negative electrode (**cathode**) and a positive electrode (**anode**) connected to a high-voltage source and a vacuum pump.

Electrical discharge through gases is observed only under two specific conditions:
- **Very low pressure** (adjusted by evacuating gas with a vacuum pump).
- **Very high voltage** across the electrodes.

When a sufficiently high voltage is applied at low pressure, current begins to flow as a stream of particles moving from the cathode to the anode. These streams were named **cathode rays** (or **cathode ray particles**).

To make the invisible rays detectable, a small hole was drilled in the anode, and the glass wall behind the anode was coated with a fluorescent or phosphorescent material such as **zinc sulphide ($\text{ZnS}$)**. When the rays pass through the perforated anode and strike the $\text{ZnS}$ coating, a bright glowing spot appears the exact same principle used in older cathode-ray-tube television screens.

### Properties of Cathode Rays

From these discharge tube experiments, scientists established five key properties:
1. Cathode rays originate from the **cathode** and travel toward the **anode**.
2. They are invisible to the naked eye, but their path can be tracked when they strike fluorescent or phosphorescent materials like $\text{ZnS}$ and produce a glow.
3. In the absence of electric or magnetic fields, cathode rays travel in **straight lines**.
4. In the presence of electric or magnetic fields, their deflection matches what is expected of **negatively charged particles**, showing that cathode rays consist of negatively charged particles called **electrons**.
5. Most importantly, the characteristics of cathode rays **do not depend** on the material of the electrodes or the nature of the gas inside the tube. This proved that electrons are a universal, basic constituent of all atoms.

```mermaid
flowchart LR
    A["High Voltage + Low Pressure Gas"] --> B["Cathode Rays Emitted from Cathode (-)"]
    B --> C["Travel in Straight Lines Toward Anode (+)"]
    C --> D["Pass Through Perforated Anode"]
    D --> E["Strike ZnS Coating -> Bright Fluorescent Spot"]
```

---

## J.J. Thomson’s Charge-to-Mass Ratio of the Electron

Knowing that cathode rays carry a negative charge was only half the story scientists still needed to measure how much charge each particle carried relative to its mass. In **1897**, British physicist **J.J. Thomson** measured the charge-to-mass ratio ($e/m_e$) of the electron using a cathode ray tube equipped with **mutually perpendicular electric and magnetic fields** (both perpendicular to the path of the electrons).

![Diagram of J.J. Thomson's cathode ray experiment showing deflection of the electron beam by an electric field](assets/thomson-em-experiment.webp)
*Figure: J.J. Thomson's cathode ray apparatus illustrating deflection of the negatively charged electron beam by charged plates.*

### Intuition Behind Deflection

Imagine rolling a charged marble through a narrow corridor. How far it curves sideways depends on three intuitive factors:
1. **Magnitude of the negative charge:** A larger charge interacts more strongly with the electric or magnetic field, producing **greater deflection**.
2. **Mass of the particle:** A lighter particle has less inertia and is easier to push off course, producing **greater deflection**.
3. **Strength of the fields:** Increasing the voltage across the plates or increasing the magnetic field strength pushes harder on the particle, producing **greater deflection**.

### Balancing the Fields

In Thomson's apparatus, electrons pass through the field region and strike a fluorescent screen:
- When **only the electric field** is switched on, the electrons are deflected to **point A** (toward the positive plate).
- When **only the magnetic field** is switched on, the electrons are deflected in the opposite direction to **point C**.
- By carefully **balancing the electric and magnetic field strengths**, the two opposing deflections cancel out, bringing the electron beam back to its original undeflected path at **point B**.

By accurately measuring the deflections and the field strengths required to balance them, Thomson determined the specific charge (charge-to-mass ratio) of the electron:

$$
\frac{e}{m_e} = 1.758820 \times 10^{11}\text{ C kg}^{-1}
$$

Here, $e$ is the magnitude of the charge on the electron in coulombs ($\text{C}$), and $m_e$ is the mass of the electron in kilograms ($\text{kg}$). Since electrons are negatively charged, the actual charge on an electron is $-e$.

---

## Millikan’s Oil Drop Experiment

Thomson's experiment gave the ratio $e/m_e$, but it could not separate $e$ from $m_e$ individually. Between **1906 and 1914**, **R.A. Millikan** solved this problem with his famous **oil drop experiment**.

![Simplified schematic of Millikan's oil-drop experiment showing atomizer, charged plates, X-ray source, and viewing microscope](assets/millikan-oil-drop.webp)
*Figure: Simplified schematic of Millikan's oil-drop apparatus used to measure the elementary charge of the electron.*

### How the Experiment Works

Millikan sprayed tiny oil droplets as a fine mist using an **atomizer** into a chamber above an electrical condenser. A few droplets fell through a tiny pinhole in the upper plate into the region between two horizontal charged plates.

The motion of an individual droplet was observed through a **telescope** fitted with a micrometer eyepiece. By measuring the droplet's downward rate of fall with the electric field off, Millikan determined the **mass** of the droplet.

Next, a beam of **X-rays** was passed through the air inside the chamber to ionize the air molecules. The falling oil droplets collided with these gaseous ions and picked up electric charge. Once charged, a droplet experienced three forces while moving:
- **Gravitational force** (pulling downward)
- **Electrostatic force** (from the electric field between the plates)
- **Viscous drag force** (air resistance opposing motion)

By adjusting the polarity and strength of the voltage on the plates, Millikan could **retard, accelerate, or hold a charged oil droplet completely stationary** in mid-air.

### Quantization of Charge and Mass of the Electron

Millikan measured the total electric charge $q$ on many different oil droplets and discovered a striking pattern: $q$ was never an arbitrary number. Instead, it was always an **integral multiple** of a single fundamental unit of charge $e$:

$$
q = n e, \quad \text{where } n = 1, 2, 3, \dots
$$

The **highest common factor (HCF)** of all the measured droplet charges gave the charge of a single electron. Millikan found this elementary charge to be $-1.6 \times 10^{-19}\text{ C}$, and the present accepted value is:

$$
e = -1.6022 \times 10^{-19}\text{ C}
$$

Combining Millikan's value of $e$ with Thomson's $e/m_e$ ratio immediately yields the mass of an electron:

$$
m_e = \frac{e}{e/m_e} = \frac{1.6022 \times 10^{-19}\text{ C}}{1.758820 \times 10^{11}\text{ C kg}^{-1}} = 9.1094 \times 10^{-31}\text{ kg}
$$

---

## Canal Rays and Discovery of the Proton

Because ordinary matter is electrically neutral, the discovery of negatively charged electrons meant atoms had to contain an equal amount of positive charge. In **1886**, **Eugen Goldstein** used a modified discharge tube with a **perforated cathode** (a cathode with tiny holes) and observed a new set of rays passing through the holes in a direction **opposite** to that of cathode rays. These were called **canal rays** (or **anode rays** / **positive rays**).

### Properties of Canal Rays

1. **Dependence on gas:** Unlike cathode rays, positively charged particles **depend on the nature of the gas** inside the tube. They are simply positively charged gaseous ions formed when high-speed electrons knock electrons off gas atoms or molecules.
2. **Variable $e/m$ ratio:** The charge-to-mass ratio of canal rays changes depending on which gas is used in the tube.
3. **Multiple charges:** Some positive particles carry a whole-number multiple of the fundamental unit of electrical charge.
4. **Opposite deflection:** In electric and magnetic fields, canal rays deflect in the **opposite direction** to cathode rays (electrons).

When hydrogen gas was used inside the tube, it produced the smallest and lightest positive ion ($\text{H}^+$), which was named the **proton** ($p$ or $p^+$). This positively charged fundamental particle was characterized in **1919**.

---

## Discovery of the Neutron

Even after electrons and protons were identified, atomic masses did not add up from protons and electrons alone. In **1920**, **Ernest Rutherford** predicted the existence of an electrically neutral fundamental particle.

In **1932**, **James Chadwick** confirmed this prediction by bombarding a thin sheet of **beryllium** with $\alpha$-particles ($^4_2\text{He}$). He observed the emission of a new radiation with three key properties:
1. It was **highly penetrating**.
2. It was **unaffected by electric and magnetic fields**, proving it is electrically neutral.
3. It had **approximately the same mass as a proton**.

Chadwick named this particle the **neutron** (denoted by $n$ or $^1_0\text{n}$). The nuclear reaction is:

$$
^9_4\text{Be} + ^4_2\text{He} \rightarrow ^{12}_6\text{C} + ^1_0\text{n}
$$

The mass of a neutron is $1.00867\text{ amu}$ ($1.67493 \times 10^{-24}\text{ g}$ or $1.67493 \times 10^{-27}\text{ kg}$), slightly heavier than a proton.

---

## Properties of Fundamental Particles

Before comparing particles quantitatively in problems, it helps to keep all three fundamental building blocks side by side. Notice that protons and neutrons have nearly the same mass ($\approx 1\text{ amu}$), whereas an electron is roughly $1836$ times lighter.

| Property | Electron | Proton | Neutron |
| :--- | :--- | :--- | :--- |
| Symbol | $e$ or $e^-$ | $p$ or $p^+$ | $n$ |
| Approximate relative mass | $1/1836$ | $1$ | $1$ |
| Approximate relative charge | $-1$ | $+1$ | $0$ |
| Mass in $\text{kg}$ | $9.10939 \times 10^{-31}$ | $1.67262 \times 10^{-27}$ | $1.67493 \times 10^{-27}$ |
| Mass in $\text{amu}$ | $0.00054$ | $1.00727$ | $1.00867$ |
| Actual charge in $\text{C}$ | $-1.6022 \times 10^{-19}$ | $+1.6022 \times 10^{-19}$ | $0$ |

---

## Progressive Worked Examples

### Example 1: Comparing Specific Charge of Subatomic Particles

Arrange the following particles in increasing order of their specific charge ($e/m$) ratio: $e^+$ (positron), $p$ (proton), $n$ (neutron), and $\alpha$-particle ($^4_2\text{He}^{2+}$).

**Idea / Strategy:** Compute the magnitude of charge-to-mass ratio for each particle in consistent relative units ($e/\text{amu}$), where a proton has charge $1$ and mass $1\text{ amu}$, an electron or positron has mass $1/1836\text{ amu}$, and an $\alpha$-particle has charge $2$ and mass $4\text{ amu}$.

**Step 1:** Calculate $e/m$ for the neutron ($n$).

$$
\left(\frac{e}{m}\right)_n = \frac{0}{1} = 0
$$

**Step 2:** Calculate $e/m$ for the $\alpha$-particle.

$$
\left(\frac{e}{m}\right)_{\alpha} = \frac{2}{4} = \frac{1}{2} = 0.5
$$

**Step 3:** Calculate $e/m$ for the proton ($p$).

$$
\left(\frac{e}{m}\right)_p = \frac{1}{1} = 1
$$

**Step 4:** Calculate $e/m$ for the positron ($e^+$), which has the same mass and magnitude of charge as an electron.

$$
\left(\frac{e}{m}\right)_{e^+} = \frac{1}{1/1836} = 1836
$$

**Step 5:** Arrange in increasing order.

$$
n < \alpha < p < e^+
$$

---

### Example 2: Comparing Specific Charge of Ions

Arrange the following ions in increasing order of their specific charge ($e/m$) ratio: $\text{Na}^+$, $\text{Li}^+$, $\text{F}^-$, $\text{Mg}^{2+}$, and $\text{Al}^{3+}$.

**Idea / Strategy:** Use the magnitude of the ionic charge divided by the atomic mass number (in $\text{amu}$) for each ion, then compare the fractions.

**Step 1:** Write the $e/m$ ratio (in units of $e/\text{amu}$) for each ion using its mass number:
- $\text{Na}^+$ (mass $23$): $\frac{1}{23} \approx 0.0435$
- $\text{F}^-$ (mass $19$): $\frac{1}{19} \approx 0.0526$
- $\text{Mg}^{2+}$ (mass $24$): $\frac{2}{24} = \frac{1}{12} \approx 0.0833$
- $\text{Al}^{3+}$ (mass $27$): $\frac{3}{27} = \frac{1}{9} \approx 0.1111$
- $\text{Li}^+$ (mass $7$): $\frac{1}{7} \approx 0.1429$

**Step 2:** Compare the values from smallest to largest.

$$
\frac{1}{23} < \frac{1}{19} < \frac{1}{12} < \frac{1}{9} < \frac{1}{7}
$$

**Final Order:**

$$
\text{Na}^+ < \text{F}^- < \text{Mg}^{2+} < \text{Al}^{3+} < \text{Li}^+
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Specific charge of electron | $\frac{e}{m_e} = 1.758820 \times 10^{11}$ | Charge-to-mass ratio of electron ($\text{C kg}^{-1}$) |
| Charge quantization (Millikan) | $q = n e$ | Droplet charge $q$ is an integer ($n = 1, 2, 3, \dots$) multiple of $e$ ($\text{C}$) |
| Mass of electron | $m_e = \frac{e}{e/m_e}$ | $m_e = 9.1094 \times 10^{-31}\text{ kg}$ |
| Specific charge of an ion | $\frac{q}{m} = \frac{\text{magnitude of charge}}{\text{mass in amu}}$ | Relative specific charge ($e/\text{amu}$) for comparing particles/ions |

---

## Common Mistakes and JEE Traps

1. **Confusing cathode rays and canal rays on gas dependence:**
   - **Wrong:** Thinking both cathode rays and canal rays depend on the gas inside the discharge tube.
   - **Right:** Cathode rays (electrons) are **independent** of both electrode material and gas nature, whereas canal rays (positive gaseous ions) **depend** on the gas present in the tube.

2. **Treating canal rays as coming from the anode:**
   - **Wrong:** Assuming canal rays are emitted directly by the anode metal just as cathode rays come from the cathode.
   - **Right:** Canal rays are positive ions formed when gas atoms or molecules lose electrons in the discharge tube and move toward (and through) the perforated cathode.

3. **Using net signed charge instead of magnitude when comparing specific charge ($e/m$) of anions vs. cations:**
   - **Wrong:** Placing $\text{F}^-$ below $\text{Na}^+$ just because $\text{F}^-$ has a negative charge.
   - **Right:** Specific charge comparisons use the **magnitude** of charge divided by mass: $\left|\frac{q}{m}\right|_{\text{F}^-} = \frac{1}{19} > \frac{1}{23} = \left|\frac{q}{m}\right|_{\text{Na}^+}$.

---

## Quick Check (Try It Yourself)

**Question 1:** Why must a cathode ray discharge tube be operated at very low pressure and very high voltage?

<details>
<summary>Show Answer & Explanation</summary>

At normal atmospheric pressure, gases are poor conductors of electricity. Lowering the pressure reduces the number of gas molecules obstructing the path, and applying a very high voltage provides enough energy to ionize the remaining gas and sustain a stream of cathode rays from the cathode to the anode.

</details>

**Question 2:** In Millikan's oil drop experiment, four droplets are found to have charges of $3.2 \times 10^{-19}\text{ C}$, $4.8 \times 10^{-19}\text{ C}$, $8.0 \times 10^{-19}\text{ C}$, and $6.4 \times 10^{-19}\text{ C}$. What value of elementary charge $e$ does this data suggest?

<details>
<summary>Show Answer & Explanation</summary>

According to $q = ne$, the elementary charge $e$ is the highest common factor (HCF) of the observed droplet charges:

$$
\text{HCF}(3.2, 4.8, 8.0, 6.4) \times 10^{-19}\text{ C} = 1.6 \times 10^{-19}\text{ C}
$$

Each droplet carries $n = 2, 3, 5,$ and $4$ elementary charges, respectively.

</details>

**Question 3:** Which has a larger specific charge ($e/m$): a proton ($p$) or an $\alpha$-particle ($^4_2\text{He}^{2+}$)?

<details>
<summary>Show Answer & Explanation</summary>

A proton has relative charge $1$ and mass $1\text{ amu}$, giving $e/m = 1/1 = 1$. An $\alpha$-particle has relative charge $2$ and mass $4\text{ amu}$, giving $e/m = 2/4 = 0.5$. Therefore, the **proton** has twice the specific charge of an $\alpha$-particle.

</details>

