## Introduction

Imagine opening a drawer full of unmarked electronic parts: tiny black chips with rows of metal legs, three-legged plastic cylinders, two-legged glass beads, colored bulbs, and striped cylinders. Before you can build or repair any circuit, you need a reliable way to tell these components apart and verify that they actually work.

Think of a **multimeter** as a medical stethoscope for electronics. Just as a doctor listens to a heartbeat to check if an organ is healthy, an engineer uses a multimeter to send a tiny, safe test current through a component and watch how it responds.

**Prerequisites:** Before starting this lesson, you should be familiar with basic concepts of electric current, voltage, resistance ($R$), $p$-type and $n$-type semiconductors, and how a $p\text{-}n$ junction behaves under forward and reverse bias.

---

## Identification of Electronic Devices from a Mixed Collection

When you are handed a mixed collection containing an **integrated circuit (IC)**, a **transistor**, a **junction diode**, a **light emitting diode (LED)**, a **resistor**, and a **capacitor**, you can sort them in two stages: first by **looking at their pins**, and then by **testing the two-pin devices with a multimeter**.

### Stage 1: Physical Inspection (Counting the Pins)

Look at the body and count the number of metallic legs (terminals or pins) on each component. An IC stands out immediately because it looks like a flat-backed chip with many pins (such as $8, 10, 14,$ or $16$ pins). A transistor has exactly three pins (for example, types such as BC 548 or AC 128). Every remaining component the junction diode, LED, resistor, and capacitor has two pins.

| S.No. | Number of Legs (Pins) & Appearance | Inference |
| :--- | :--- | :--- |
| 1 | More than three pins (e.g., $8, 10, 14,$ or $16$) with a flat back/face | Integrated Circuit (IC) |
| 2 | Three legs (terminals) | Transistor |
| 3 | Two legs (terminals) | Junction diode, LED, resistor, or capacitor |

### Stage 2: Multimeter-as-Ohmmeter Test for Two-Pin Devices

Once you have separated the two-pin components, you cannot always tell them apart by shape alone. Set the multimeter selector switch to the **ohmmeter (resistance) range** ($R$). Touch the two probes to the two ends of a component and observe the deflection on the resistance scale. Then **interchange (reverse) the two probes** and observe the deflection again.

Why does reversing the probes reveal the component's identity?
- A **resistor** obeys Ohm's law equally in both directions (it conducts with both DC and AC, and conducts equally even when DC battery terminals are reversed).
- A **junction diode** and an **LED** are $p\text{-}n$ junctions that conduct easily only when forward biased; an LED also emits light when forward biased.
- A **capacitor** blocks steady DC in both directions (though it conducts AC), so it only draws a brief charging current when the probes first touch it, after which the current drops to zero.

| S.No. | Deflection Before and After Interchanging Probes | Inference |
| :--- | :--- | :--- |
| 1 | Same constant deflection in both cases | Resistor |
| 2 | Unequal deflection: small (or zero) deflection in one case and large deflection in the other | Junction diode |
| 3 | Unequal deflection: small deflection in one case and large deflection in the other, **along with emission of light** when deflection is large | Light Emitting Diode (LED) |
| 4 | Large initial deflection that gradually decays (falls) to zero | Capacitor (of small capacity) |

**Special Note on Picofarad ($\text{pF}$) Capacitors:** If the capacitance of the capacitor is very small of the order of picofarads ($\text{pF}$) it charges almost instantaneously, so the needle deflection falls to zero **within no time** (instantly).

```mermaid
flowchart TD
    A["Pick a component from the mixed collection"] --> B{"Count the number of pins"}
    B -->|"> 3 pins (flat face)"| C["IC (Integrated Circuit)"]
    B -->|"3 pins"| D["Transistor"]
    B -->|"2 pins"| E["Test with multimeter as ohmmeter; then reverse probes"]
    E -->|"Same constant deflection both ways"| F["Resistor"]
    E -->|"Unequal deflection, no light"| G["Junction Diode"]
    E -->|"Unequal deflection + emits light"| H["LED"]
    E -->|"Large deflection decaying to zero (instant for pF)"| I["Capacitor"]
```

---

## Multimeter (AVO Meter) Basics

A **multimeter** (or multi-tester) is also known as an **AVO meter**, which stands for **Ampere / Volt / Ohm meter**. It is a single hand-held electronic measuring instrument that combines several measurement functions principally **current** (amperes), **voltage** (volts), and **resistance** (ohms).

![Diagram of a handheld digital multimeter showing display, selector dial, and probe jacks](assets/handheld-dmm.webp)
*Figure: A typical handheld digital multimeter (DMM) with a central rotary selector switch for measuring voltage, current, and resistance.*

Multimeters are widely used for basic fault finding and troubleshooting electrical problems in industrial and household devices such as batteries, appliances, and power supplies. They fall into two main categories:

| Feature | Analog Multimeter | Digital Multimeter (DMM) |
| :--- | :--- | :--- |
| **Display** | Moving pointer (needle) over a printed scale | Numerical LCD/LED readout |
| **Reading Method** | Observe needle deflection on the selected scale | Read the exact digits directly from the screen |
| **Best Use in Lab** | Visualizes continuous changes (such as capacitor charging decay or high/low resistance sweeps) | Gives quick, precise numerical values without parallax error |

---

## Multimeter Experiment: Testing Transistors, Diodes, and LEDs

Before touching probes to a semiconductor device in resistance mode, there is one critical rule about the multimeter's internal battery that you must know.

### Crucial Polarity Rule in Ohmmeter Mode

When a multimeter is set to the resistance ($R$) range, it uses an internal battery to push a small test current through the component. Insert the **black lead** into the terminal marked **Com** (common or $-\text{ve}$) and the **red lead** into the terminal marked **$P$**.

Inside the multimeter, the **$+\text{ve}$ terminal of the internal battery is connected to Com**, and the **$-\text{ve}$ terminal of the internal battery is connected to $P$**. Therefore, during resistance measurements:
- **Com ($-\text{ve}$ / Black lead) acts as $+\text{ve}$**.
- **$P$ (Red lead) acts as $-\text{ve}$**.

### Step 1: Identifying the Base of a Transistor

A bipolar junction transistor can be thought of as two $p\text{-}n$ junction diodes joined back-to-back in opposite directions, sharing a common middle region called the **base**. (Note: the base lead is not always the middle physical pin!)

Because the base is common to both junctions, **conduction takes place between the base and either of the remaining two terminals** when properly biased. Conversely, there is **no conduction between the emitter and collector in either direction** (high resistance in both cases).

**Procedure:**
1. Set the selector switch to the ohm range ($R$). Insert the black lead in **Com** ($+\text{ve}$) and the red lead in **$P$** ($-\text{ve}$).
2. Label the three transistor pins as $1$, $2$, and $3$.
3. Touch the probes across two pins (say $3$ and $2$), note whether the resistance is high or low, and then reverse the probes across the same pair.
4. Repeat for all pairs ($3\text{--}2$, $3\text{--}1$, and $2\text{--}1$).
5. Find the pair of pins that shows **high resistance (no conduction) in both forward and reverse probe connections**. Those two pins are the emitter and collector, and the **remaining third pin is the Base**.

### Step 2: Distinguishing $n\text{-}p\text{-}n$ vs. $p\text{-}n\text{-}p$ Transistors

Once you know which pin is the base, look at which multimeter lead must touch the base to make **both** junctions conduct (low resistance):

![Circuit symbols for NPN and PNP bipolar junction transistors](assets/npn-pnp-symbols.webp)
*Figure: Circuit symbols for PNP and NPN bipolar junction transistors showing the Base, Emitter, and Collector terminals.*

- **$n\text{-}p\text{-}n$ Transistor:** Here, a $p$-type wafer sits between two $n$-type regions, so the base is **$p$-type**. For both junctions to be forward biased (low resistance), the base must be connected to **$+\text{ve}$ (Com / black lead)** while the red lead ($P$ / $-\text{ve}$) touches each of the other two pins.
- **$p\text{-}n\text{-}p$ Transistor:** Here, an $n$-type wafer sits between two $p$-type regions, so the base is **$n$-type**. For both junctions to be forward biased (low resistance), the base must be connected to **$-\text{ve}$ ($P$ / red lead)** while the black lead (Com / $+\text{ve}$) touches each of the other two pins.

### Step 3: Identifying Emitter vs. Collector Leads

Having found the base and the transistor type, how do you tell the **emitter** apart from the **collector**?

In any transistor, the **emitter region is heavily doped** compared to the **collector region**. Because higher doping means more charge carriers and lower barrier resistance, the **forward resistance of the emitter-base junction is smaller than the forward resistance of the collector-base junction**:

$$
R_{\text{EB, forward}} < R_{\text{CB, forward}}
$$

Keep the multimeter in the ohm range ($R$) and forward-bias the base with each of the other two pins in turn:
- The pin that shows the **lower forward resistance** with the base is the **Emitter**.
- The pin that shows the **higher forward resistance** with the base is the **Collector**.

### Step 4: Verifying Unidirectional Flow in a Diode and LED

To verify that a diode or an LED conducts current in one direction only:

![Standard circuit symbol for a p-n junction diode](assets/diode-symbol.webp)
*Figure: Standard circuit symbol of a p-n junction diode; conventional current flows in the direction of the triangle arrow when forward biased.*

1. Connect the $+\text{ve}$ marked ($p$) end of the diode to the $+\text{ve}$ terminal of a $6\text{ V}$ variable DC battery eliminator adjusted to its minimum voltage.
2. Set the multimeter selector switch to **DC current ($10\text{ mA}$ range)**. Insert the red probe into $P(+)$ and the black probe into **Com**.
3. Connect the red probe to the free ($n$) end of the diode and the black probe to the $-\text{ve}$ terminal of the battery eliminator. Adjust the battery eliminator slightly; because the diode is **forward biased**, a current reading appears on the milliampere scale.
4. Now **reverse the diode terminals** so that the $-\text{ve}$ end is at higher potential and the $+\text{ve}$ end is at lower potential (reverse bias). **No current reading** is observed on the multimeter, confirming unidirectional flow.
5. Replace the diode with an **LED** and repeat steps $1\text{--}4$. The LED also conducts only when forward biased **and emits light** at the same time.

### Step 5: Checking Working Order of a Diode and a Transistor

- **Checking a Diode:** Connect the multimeter (in ohm range) across the diode, then reverse the probes. If it conducts in **one direction only**, the diode is in **working order**. If it conducts in **both** directions (short-circuited) or does **not** conduct in either direction (open-circuited), the diode is **damaged**.
- **Checking a Transistor:** Find the two terminals (emitter and collector) between which there is **no conduction in either forward or reverse biasing**. If conduction is observed between the emitter and collector in either direction, the transistor is **damaged**.

---

## Progressive Worked Examples

### Example 1: Sorting Unmarked Components from a Box

**Idea / Strategy:** Use a two-step filter first count the pins to separate ICs and transistors, then use the ohmmeter probe-reversal test to distinguish the two-pin devices.

A student picks four unmarked components $W, X, Y,$ and $Z$ from a lab tray and records the following observations:
- $W$ has $14$ pins on a flat rectangular body.
- $X$ has $2$ pins; when tested with an ohmmeter, it gives a steady $470\ \Omega$ reading, and reversing the probes still gives $470\ \Omega$.
- $Y$ has $2$ pins; the ohmmeter shows a large needle deflection that smoothly drops back to zero.
- $Z$ has $2$ pins; one probe orientation gives a large deflection and the component glows red, while the reversed orientation gives no deflection.

Identify $W, X, Y,$ and $Z$.

**Solution:**
1. **Component $W$:** Having more than three pins ($14$ pins) on a flat body means $W$ is an **Integrated Circuit (IC)**.
2. **Component $X$:** A two-pin device that shows the exact same constant deflection (resistance) in both probe orientations is a **Resistor**.
3. **Component $Y$:** A two-pin device that shows a large initial deflection which gradually decays to zero is a **Capacitor** (of small capacity).
4. **Component $Z$:** A two-pin device that conducts in only one direction and emits light when conducting is a **Light Emitting Diode (LED)**.

---

### Example 2: Finding the Base and Type of a Transistor

**Idea / Strategy:** Remember that in ohmmeter mode, the black lead in **Com** acts as $+\text{ve}$ and the red lead in **$P$** acts as $-\text{ve}$. Two terminals that never conduct with each other are the emitter and collector.

A transistor has three leads labeled $1, 2,$ and $3$. Using an analog multimeter in ohm ($R$) mode (black lead in **Com**, red lead in **$P$**), a student observes:
- Between pins $1$ and $3$: High resistance in both probe orientations.
- With black lead on pin $2$ and red lead on pin $1$: Low resistance.
- With black lead on pin $2$ and red lead on pin $3$: Low resistance.

Identify the base pin and determine whether the transistor is $n\text{-}p\text{-}n$ or $p\text{-}n\text{-}p$.

**Solution:**
1. **Identify the Base:** Since pins $1$ and $3$ show high resistance (no conduction) in both probe orientations, one of them is the emitter and the other is the collector. Therefore, the remaining pin **pin $2$** is the **Base**.
2. **Determine the Polarity:** Both junctions ($2\text{--}1$ and $2\text{--}3$) conduct (show low resistance) when the **black lead (Com / $+\text{ve}$)** is connected to pin $2$ (the base) and the red lead ($P$ / $-\text{ve}$) is connected to pins $1$ and $3$.
3. **Conclude the Type:** Since the base must be connected to $+\text{ve}$ for conduction in both cases, the base is $p$-type and the other two regions are $n$-type. Hence, the transistor is an **$n\text{-}p\text{-}n$ transistor**.

---

### Example 3: Distinguishing Emitter from Collector and Checking for Damage

**Idea / Strategy:** The emitter is more heavily doped than the collector, so the emitter-base forward resistance is lower than the collector-base forward resistance. Also check that emitter-collector never conducts.

For a working $p\text{-}n\text{-}p$ transistor, pin $1$ is already identified as the base. With the red lead ($P$ / $-\text{ve}$) fixed on pin $1$:
- Touching the black lead (Com / $+\text{ve}$) to pin $2$ gives a forward resistance of $120\ \Omega$.
- Touching the black lead (Com / $+\text{ve}$) to pin $3$ gives a forward resistance of $165\ \Omega$.
- Testing between pins $2$ and $3$ shows infinite (very high) resistance in both directions.

Identify which pin is the emitter, which is the collector, and verify whether the transistor is healthy.

**Solution:**
1. **Compare Forward Resistances:**
   

$$
R_{1\text{--}2} = 120\ \Omega < R_{1\text{--}3} = 165\ \Omega
$$

2. **Identify Emitter and Collector:** Because the emitter is heavily doped relative to the collector, the emitter-base junction offers lower forward resistance than the collector-base junction. Thus, **pin $2$ is the Emitter** and **pin $3$ is the Collector**.
3. **Check Working Order:** There is no conduction between the emitter (pin $2$) and collector (pin $3$) in either direction, and both base junctions forward-bias cleanly. Therefore, the transistor is in **working order**.

---

## Quick Formula Summary

| Quantity / Rule | Relation / Condition | Meaning / Units |
| :--- | :--- | :--- |
| Ohmmeter battery polarity | $\text{Com } (-\text{ve}) \rightarrow +\text{ve}$, $P \rightarrow -\text{ve}$ | Internal battery polarity during resistance ($R$) measurement |
| Transistor emitter vs. collector resistance | $R_{\text{EB, forward}} < R_{\text{CB, forward}}$ | Emitter is heavily doped, giving lower forward resistance ($\Omega$) than collector |
| Junction diode working condition | Conducts in $1$ direction only | Low resistance in forward bias, very high resistance in reverse bias |
| Transistor working condition | No conduction between $E$ and $C$ | High resistance between emitter and collector in both probe orientations |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming the red lead ($P$) is always $+\text{ve}$ when measuring resistance with an analog multimeter.
   **Right:** In ohmmeter ($R$) mode, the internal battery's $+\text{ve}$ terminal is connected to **Com** (black lead) and $-\text{ve}$ is connected to **$P$** (red lead). Forgetting this flips $n\text{-}p\text{-}n$ and $p\text{-}n\text{-}p$ identifications.

2. **Wrong:** Assuming the middle physical pin of a transistor is always the base.
   **Right:** The base lead is not always between the emitter and collector physically. Always identify the base electrically by finding the pin that conducts with both of the other two pins (or the third pin left over when two pins show no conduction between them).

3. **Wrong:** Concluding a component is an open circuit when a multimeter shows an instant zero-deflection spike that immediately drops to zero.
   **Right:** A capacitor of very small capacitance (order of picofarads, $\text{pF}$) charges so fast that its deflection drops to zero almost instantly.

4. **Wrong:** Thinking a diode that conducts in both directions is "extra good."
   **Right:** A healthy diode conducts in **one direction only**. Conduction in both directions (or neither direction) means the diode is damaged.

---

## Quick Check (Try It Yourself)

1. A two-terminal component shows a large deflection on an analog ohmmeter when the black lead (Com) is on terminal $A$ and the red lead ($P$) is on terminal $B$, while emitting bright green light. When the probes are reversed, there is no deflection and no light. Identify the component and state which terminal ($A$ or $B$) is the $p$-side.

<details>
<summary>Show Answer & Explanation</summary>

The component is a **Light Emitting Diode (LED)** because it shows unequal deflection in the two probe orientations and emits light when conducting.

In ohmmeter mode, the **Com** (black lead) acts as $+\text{ve}$ and **$P$** (red lead) acts as $-\text{ve}$. Since it conducts and glows when $A$ is connected to Com ($+\text{ve}$) and $B$ is connected to $P$ ($-\text{ve}$), the LED is forward biased in that orientation. Therefore, **terminal $A$ is the $p$-side** and terminal $B$ is the $n$-side.

</details>

2. During a multimeter test on a three-pin transistor, conduction occurs between pin $3$ and pin $1$, and between pin $3$ and pin $2$, only when the red lead ($P$) is connected to pin $3$ and the black lead (Com) is connected to pin $1$ or pin $2$. Which pin is the base, and what type of transistor is it?

<details>
<summary>Show Answer & Explanation</summary>

**Pin $3$ is the base**, because it is the common terminal that conducts with both of the other two terminals ($1$ and $2$).

In ohmmeter mode, the red lead ($P$) acts as $-\text{ve}$ and the black lead (Com) acts as $+\text{ve}$. Because the base (pin $3$) must be connected to **$-\text{ve}$** for both junctions to be forward biased, the base is $n$-type. Therefore, it is a **$p\text{-}n\text{-}p$ transistor**.

</details>

3. A student tests a diode with a multimeter in ohmmeter mode and finds low resistance in both forward and reverse probe connections. Is the diode working, and what should a working diode show?

<details>
<summary>Show Answer & Explanation</summary>

No, the diode is **damaged** (short-circuited). A diode in **working order** must conduct in **one direction only** showing low resistance when forward biased and very high resistance (no conduction) when reverse biased.

</details>

