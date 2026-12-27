# Special Purpose Diodes and Breakdown

## Introduction

A standard $p$-$n$ junction diode acts like a one-way valve for electric current: it conducts easily in forward bias and blocks current in reverse bias. While that one-way behavior is great for converting AC into DC, engineers realized that by tweaking how a $p$-$n$ junction is doped, packaged, or biased, the same basic junction can emit light, detect light, generate electricity from sunlight, or hold a rock-steady voltage even when a power supply fluctuates.

Think of a standard diode as a simple check valve in a water pipe. Special purpose diodes are specialized versions of that valve:
- An **LED** is like a glowing nozzle that lights up whenever forward flow passes through.
- A **photodiode** is like a light-triggered sensor that lets a tiny reverse trickle grow stronger as more light hits it.
- A **solar cell** is like a self-powered pump driven directly by sunlight, needing no external battery.
- A **Zener diode** is like a precision pressure-relief valve that opens smoothly at an exact reverse pressure to keep downstream voltage constant.

**Prerequisites:** Before starting this lesson, you should be familiar with $p$-type and $n$-type semiconductors, the depletion layer, potential barrier ($\approx 0.7\text{ V}$ for $\text{Si}$ and $\approx 0.3\text{ V}$ for $\text{Ge}$), forward bias (majority-carrier current in $\text{mA}$), and reverse bias (minority-carrier saturation current in $\mu\text{A}$ or $\text{nA}$).

---

## Light Emitting Diode (LED)

### How an LED Works

A **Light Emitting Diode (LED)** is a forward-biased $p$-$n$ junction diode that emits spontaneous light radiation. When forward bias is applied across the junction, majority carriers cross over and electrons and holes recombine at the junction. During this electron-hole recombination, energy is released in the form of light photons.

For visible light radiation, **phosphorus-doped gallium arsenide ($\text{GaAs}$)** is commonly used. Unlike an ordinary silicon diode where recombination energy is mostly lost as heat, the chosen semiconductor material releases this energy as visible light.

### Circuit, Symbol, and Characteristics

In a circuit, an LED is always connected in **forward bias** (the $p$-side to the positive terminal and the $n$-side to the negative terminal of the battery) in series with a current-limiting resistor $R$. Its circuit symbol is a standard diode arrow with outward-pointing arrows representing emitted light.

![Forward-biased LED circuit diagram with series resistor and voltage source](assets/led-circuit.webp)
*Figure: Basic forward-biased LED circuit with a current-limiting series resistor.*

Key electrical features of an LED:
- Its forward $I$-$V$ characteristic curve has the same general shape as a silicon junction diode, but its **threshold (cut-in) voltages are much higher** and differ slightly for each color.
- It conducts and emits light **only when forward biased**; in reverse bias, no current flows under normal operation.
- Its **reverse breakdown voltage is very low, about $5\text{ V}$**, so applying a large reverse voltage can easily damage it.

### Advantages of LEDs

Compared to conventional incandescent lamps, LEDs offer four major advantages:
1. **Low operational voltage and less power** consumption.
2. **Fast action** with no warm-up time required.
3. **Nearly monochromatic** emitted light (a narrow, pure color band).
4. **Long life** and high reliability.

---

## Photodiode

### How a Photodiode Works

A **photodiode** is a **reverse-biased $p$-$n$ junction** designed to be illuminated by radiation. Its circuit symbol is a diode with inward-pointing arrows representing incident light.

When the photodiode is kept in the dark under reverse bias, only a very small reverse saturation current flows across the junction. This small baseline current is called the **dark current**.

When light of suitable energy strikes the junction, covalent bonds break and **electron-hole pairs** are generated in the depletion region. Under the reverse-bias electric field, these newly created minority carriers are swept across the junction, producing an additional current called the **photocurrent**. This photocurrent is **solely due to minority charge carriers** and increases directly as the light intensity increases.

### Why a Photodiode Is Operated in Reverse Bias

At first glance, it might seem odd to run a light detector in reverse bias when forward bias produces a much larger current ($\text{mA}$ instead of $\mu\text{A}$). The reason is sensitivity to change:
- In forward bias, the large majority-carrier current completely swamps the small additional photocurrent caused by light.
- In **reverse bias**, the baseline dark current is tiny (on the order of $\mu\text{A}$), so **it is much easier to observe the fractional change in current with a change in light intensity**.

Because the reverse current increases with light intensity, a photodiode is widely used to measure light intensity.

### Characteristic Curves of a Photodiode

In the reverse-bias region (third quadrant, with reverse voltage in $\text{V}$ and reverse current in $\mu\text{A}$), the $I$-$V$ curve shifts downward (larger magnitude of reverse current) as illumination increases. For two illumination intensities $I_2 > I_1$, the magnitude of the reverse current at $I_2$ is greater than at $I_1$ across the reverse-bias operating range.

![Photodiode current-voltage characteristic curves at different illumination levels and equivalent circuit](assets/photodiode-iv-curve.webp)
*Figure: Photodiode I-V characteristic showing how reverse current magnitude increases with illumination.*

---

## Solar Cell

### Construction and Materials

A **solar cell** is a $p$-$n$ junction diode with a large junction area that converts light energy directly into electrical energy. Unlike an LED or photodiode, it operates in the **photovoltaic mode** generating a voltage due to the bombardment of optical photons **with no external biasing**.

In its construction, the surface layer of the **$p$-region is made very thin** so that incident sunlight (photons) can easily penetrate to reach the junction, which is the active region. Metal contacts on the top and bottom collect the generated charge carriers and connect to an external load resistance $R_L$.

Materials suitable for solar cells include:
- Silicon ($\text{Si}$)
- Gallium arsenide ($\text{GaAs}$)
- Cadmium sulphide ($\text{CdS}$)
- Cadmium selenide ($\text{CdSe}$)

### Working Principle

When photons with energy greater than the semiconductor's band gap energy,

$$
h\nu > E_g
$$

strike the junction, electron-hole pairs are created. The built-in electric field at the junction pushes electrons toward the $n$-side and holes toward the $p$-side (opposite directions). As these carriers accumulate on the two sides of the junction, a **photo-voltage** develops, which drives a photocurrent $I_L$ through the external load $R_L$.

A major real-world application of solar cells is in **satellites to recharge their batteries**.

### $I$-$V$ Characteristic Curve and Symbol

The solar cell $I$-$V$ curve is plotted in the fourth quadrant (current $I$ vs voltage $V$):
- **Open-circuit voltage ($V_{oc}$):** The maximum voltage across the cell when the external circuit is open ($I = 0$).
- **Short-circuit current ($I_{sc}$):** The maximum current delivered when the terminals are shorted ($V = 0$).

![Schematic I-V curve of a solar cell showing short-circuit current and open-circuit voltage](assets/solar-cell-iv-curve.webp)
*Figure: Schematic I-V characteristic of a solar cell illustrating short-circuit current and open-circuit voltage.*

Its circuit symbol is a circle enclosing a long line and a short parallel line (representing a DC cell).

---

## Reverse Breakdown Mechanisms

When the reverse-bias voltage across a $p$-$n$ junction is increased beyond a certain critical limit, the reverse current increases abruptly at a nearly constant voltage called the **breakdown voltage** (or Zener voltage). Two distinct physical mechanisms can cause this breakdown.

### Zener Breakdown

When the reverse bias is increased, the electric field inside the depletion layer grows stronger. In a heavily doped junction with a very thin depletion layer, the electric field becomes so intense that it **directly breaks the covalent bonds** in the depletion region, generating a huge number of electron-hole pairs. This produces a sharp rise in reverse current without damaging the junction.

### Avalanche Breakdown

In a lightly doped junction with a thick depletion layer, a much higher reverse voltage is needed to reach breakdown. Under this very high electric field, minority carriers crossing the depletion layer accelerate to **very high velocities** (high kinetic energy). They collide with lattice atoms and knock out valence electrons, breaking covalent bonds and creating new carriers. These new carriers also accelerate and collide with other atoms, triggering a **chain reaction** (an avalanche of carriers) that causes a massive reverse current. Because of the abrupt surge of carriers during repetitive collisions, **heating effects permanently damage** the junction.

### Comparison: Zener Breakdown vs. Avalanche Breakdown

| Feature | Zener Breakdown | Avalanche Breakdown |
| :--- | :--- | :--- |
| **Mechanism** | High electric field directly breaks covalent bonds | High-velocity minority carriers collide and break covalent bonds in a chain reaction |
| **Breakdown Voltage** | Occurs at lower breakdown voltage | Occurs at high breakdown voltage |
| **Doping Level** | High doping | Low doping |
| **Depletion Layer Width** | Thin depletion layer | Thick depletion layer |
| **Junction Damage** | No permanent damage to the $p$-$n$ junction | Permanent damage due to heating from repetitive collisions |
| **Primary Application** | Used in DC voltage stabilizers | Not suitable for standard non-destructive regulation |

---

## Zener Diode and DC Voltage Regulation

### What Is a Zener Diode?

A **Zener diode** is a specially designed, **heavily doped $p$-$n$ junction** having a very thin depletion layer and a very sharp reverse breakdown voltage. It is **always operated in the reverse breakdown region**, and its breakdown voltage $V_z$ is typically **less than $6\text{ V}$**. Its symbol resembles a standard diode, except the cathode bar is bent into a Z-like shape.

In its reverse $I$-$V$ characteristic, the current remains tiny ($\mu\text{A}$) until the reverse voltage reaches $V_z$. At $V_z$, the current drops sharply (on the $\text{mA}$ scale) while the voltage across the diode remains practically fixed at $V_z$.

### Zener Diode as a DC Voltage Regulator

Because a Zener diode maintains a nearly constant voltage $V_z$ across its terminals even when the current through it changes widely, it can stabilize an unregulated DC input voltage $V_{in}$.

![Zener diode DC voltage regulator circuit with series resistor and parallel load](assets/zener-voltage-regulator.webp)
*Figure: Zener diode voltage regulator circuit maintaining a constant output voltage across the load.*

In the regulator circuit:
- A series input resistor $R$ (also written $R_i$) is connected between the unregulated input $V_{in}$ and the Zener diode.
- The Zener diode is connected in **reverse bias** in parallel with the load resistance $R_L$.
- The regulated output voltage $V_0$ is measured across $R_L$ (and the Zener diode).

Let $I$ be the total current flowing through the series resistor $R$, $I_Z$ be the current through the Zener diode, and $I_L$ be the current through the load $R_L$. By Kirchhoff's current law at the output node:

$$
I_L = I - I_Z
$$

In the breakdown region, the output voltage across the load equals the Zener voltage:

$$
V_0 = V_z = V_{in} - R I
$$

And by Ohm's law across the load:

$$
V_0 = R_L I_L
$$

### How Regulation Works and the Regulation Curve

- **Below breakdown ($V_{in} < V_z$):** Initially, as $V_{in}$ increases, $I$ increases slowly and $V_0$ increases linearly with $V_{in}$.
- **At and above breakdown ($V_{in} > V_z$):** Once $V_0$ reaches $V_z$, any further increase in $V_{in}$ causes $I$ (and $I_Z$) to increase by a large amount. This extra input voltage is dropped across the series resistor $R$ ($RI$ increases), so $V_0 = V_{in} - RI$ stays constant at $V_z$.

The **voltage regulation curve** ($V_0$ plotted against $V_{in}$) rises linearly from the origin until $V_0 = V_z$, after which it becomes a flat horizontal line at $V_0 = V_z$.

---

## Worked Examples

### Example 1: Currents in a Zener Voltage Regulator

A Zener diode with a breakdown voltage $V_z = 5\text{ V}$ is used as a voltage regulator with an input voltage $V_{in} = 10\text{ V}$ and a series resistor $R = 100\text{ }\Omega$. If the load resistance is $R_L = 250\text{ }\Omega$, find the total input current $I$, the load current $I_L$, and the Zener diode current $I_Z$.

**Idea / Strategy:** Because $V_{in} = 10\text{ V}$ is well above $V_z = 5\text{ V}$, assume the Zener diode is in breakdown so $V_0 = V_z = 5\text{ V}$. Find $I$ from the voltage drop across $R$, $I_L$ from Ohm's law across $R_L$, and $I_Z$ by subtracting $I_L$ from $I$.

**Step 1:** Find the total current $I$ through the series resistor $R$.

$$
V_0 = V_{in} - R I \implies I = \frac{V_{in} - V_z}{R}
$$

$$
I = \frac{10\text{ V} - 5\text{ V}}{100\text{ }\Omega} = \frac{5}{100} = 0.05\text{ A} = 50\text{ mA}
$$

**Step 2:** Find the load current $I_L$ through $R_L$.

$$
I_L = \frac{V_0}{R_L} = \frac{5\text{ V}}{250\text{ }\Omega} = 0.02\text{ A} = 20\text{ mA}
$$

**Step 3:** Find the Zener current $I_Z$ using $I_L = I - I_Z$.

$$
I_Z = I - I_L = 50\text{ mA} - 20\text{ mA} = 30\text{ mA}
$$

**Answer:** $I = 50\text{ mA}$, $I_L = 20\text{ mA}$, and $I_Z = 30\text{ mA}$.

---

### Example 2: Handling Input Voltage Fluctuations

In a Zener regulator circuit using a $6\text{ V}$ Zener diode and a series input resistor $R_i = 20\text{ }\Omega$, the load draws a constant current $I_L = 50\text{ mA}$. If the unregulated input voltage $V_{in}$ fluctuates between $8\text{ V}$ and $10\text{ V}$, find the range of Zener current $I_Z$ and verify that the output voltage remains constant.

**Idea / Strategy:** Calculate the input current $I$ at both extremes of $V_{in}$ using $V_0 = V_z = 6\text{ V}$, then subtract the fixed load current $I_L = 50\text{ mA}$ to see how the Zener diode absorbs the extra current.

**Step 1:** At $V_{in} = 8\text{ V}$, calculate $I$ and $I_Z$.

$$
I = \frac{V_{in} - V_z}{R_i} = \frac{8\text{ V} - 6\text{ V}}{20\text{ }\Omega} = \frac{2}{20} = 0.10\text{ A} = 100\text{ mA}
$$

$$
I_Z = I - I_L = 100\text{ mA} - 50\text{ mA} = 50\text{ mA}
$$

**Step 2:** At $V_{in} = 10\text{ V}$, calculate $I$ and $I_Z$.

$$
I = \frac{10\text{ V} - 6\text{ V}}{20\text{ }\Omega} = \frac{4}{20} = 0.20\text{ A} = 200\text{ mA}
$$

$$
I_Z = I - I_L = 200\text{ mA} - 50\text{ mA} = 150\text{ mA}
$$

**Step 3:** Verify output regulation.
When $V_{in}$ increases by $2\text{ V}$ (from $8\text{ V}$ to $10\text{ V}$), the voltage drop $R_i I$ across the $20\text{ }\Omega$ resistor increases from $2\text{ V}$ to $4\text{ V}$. The extra $2\text{ V}$ appears entirely across $R_i$, keeping $V_0 = 6\text{ V}$ constant.

**Answer:** $I_Z$ varies from $50\text{ mA}$ to $150\text{ mA}$, while $V_0$ stays constant at $6\text{ V}$.

---

### Example 3: Minimum Input Voltage Needed for Regulation

A Zener diode with $V_z = 5.6\text{ V}$ is connected in a regulator circuit with series resistance $R = 200\text{ }\Omega$ and load resistance $R_L = 800\text{ }\Omega$. What is the minimum input voltage $V_{in,\min}$ required for the Zener diode to begin regulating the output?

**Idea / Strategy:** Before the Zener diode reaches breakdown, $I_Z = 0$, so $R$ and $R_L$ act as a simple voltage divider. Regulation begins at the exact point where the voltage across $R_L$ reaches $V_z = 5.6\text{ V}$ with $I_Z = 0$.

**Step 1:** Find the load current $I_L$ at the onset of breakdown ($V_0 = V_z = 5.6\text{ V}$).

$$
I_L = \frac{V_z}{R_L} = \frac{5.6\text{ V}}{800\text{ }\Omega} = 0.007\text{ A} = 7\text{ mA}
$$

**Step 2:** Since $I_Z = 0$ right at the threshold, the total current is $I = I_L = 7\text{ mA}$. Calculate the voltage drop across $R$.

$$
V_R = R I = (200\text{ }\Omega)(0.007\text{ A}) = 1.4\text{ V}
$$

**Step 3:** Add the voltage drop across $R$ to $V_z$ to get $V_{in,\min}$.

$$
V_{in,\min} = V_z + R I = 5.6\text{ V} + 1.4\text{ V} = 7.0\text{ V}
$$

**Answer:** The minimum input voltage required for regulation is $7.0\text{ V}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Solar cell photon condition** | $h\nu > E_g$ | Incident photon energy $h\nu$ must exceed band gap $E_g$ ($\text{J}$ or $\text{eV}$) |
| **Zener regulator node current** | $I_L = I - I_Z$ | Load current equals total input current minus Zener current ($\text{A}$ or $\text{mA}$) |
| **Zener regulator output voltage** | $V_0 = V_z = V_{in} - R I$ | Regulated output equals Zener voltage; extra input drops across $R$ ($\text{V}$) |
| **Load Ohm's law** | $V_0 = R_L I_L$ | Output voltage across load resistance $R_L$ ($\text{V}$) |

---

## Common Mistakes and JEE Traps

1. **Photodiode biasing:**
   - **Wrong:** Operating a photodiode in forward bias because forward current is larger.
   - **Right:** A photodiode is operated in **reverse bias** because the small dark current makes it much easier to detect changes in current with light intensity.

2. **Solar cell biasing:**
   - **Wrong:** Thinking a solar cell needs a reverse-bias battery like a photodiode.
   - **Right:** A solar cell operates in **photovoltaic mode with no external bias**.

3. **Zener vs. Avalanche breakdown:**
   - **Wrong:** Assuming Zener breakdown happens at high voltage in lightly doped junctions.
   - **Right:** **Zener breakdown** occurs at lower voltages in **heavily doped** junctions with a **thin** depletion layer (and causes no permanent damage). **Avalanche breakdown** occurs at high voltages in **lightly doped** junctions with a **thick** depletion layer (and causes permanent heating damage).

4. **LED reverse voltage limit:**
   - **Wrong:** Treating an LED like a standard silicon diode with a $35\text{ V}$ reverse breakdown.
   - **Right:** LEDs have a **very low reverse breakdown voltage of about $5\text{ V}$**.

---

## Quick Check (Try It Yourself)

1. Why is the $p$-type surface layer of a solar cell made very thin?

<details>
<summary>Show Answer & Explanation</summary>

The $p$-surface layer is made very thin so that incident photons can easily penetrate it and reach the $p$-$n$ junction (the active region) to create electron-hole pairs.

</details>

2. A photodiode is illuminated by two light intensities $I_1$ and $I_2$ with $I_2 > I_1$. Which illumination produces a larger magnitude of reverse current, and what is the small current when no light is incident?

<details>
<summary>Show Answer & Explanation</summary>

Illumination $I_2$ produces a larger magnitude of reverse current because photocurrent increases with light intensity. When no light is incident, the small reverse saturation current that flows is called the **dark current**.

</details>

3. In a Zener voltage regulator, $V_z = 6\text{ V}$, $R = 50\text{ }\Omega$, $V_{in} = 11\text{ V}$, and $R_L = 150\text{ }\Omega$. Calculate the Zener current $I_Z$.

<details>
<summary>Show Answer & Explanation</summary>

Since $V_{in} = 11\text{ V} > V_z = 6\text{ V}$, the Zener diode is in breakdown and $V_0 = 6\text{ V}$.

$$
I = \frac{V_{in} - V_z}{R} = \frac{11 - 6}{50} = 0.10\text{ A} = 100\text{ mA}
$$

$$
I_L = \frac{V_0}{R_L} = \frac{6}{150} = 0.04\text{ A} = 40\text{ mA}
$$

$$
I_Z = I - I_L = 100\text{ mA} - 40\text{ mA} = 60\text{ mA}
$$

</details>

