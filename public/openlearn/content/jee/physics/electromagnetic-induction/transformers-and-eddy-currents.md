# Transformers and Eddy Currents

## Introduction

One of the greatest advantages of alternating current (AC) over direct current (DC) for electric-power distribution is that AC voltage levels can be stepped up or stepped down far more easily. High voltages reduce losses during long-distance transmission, while lower voltages are needed for safe household and industrial use. The static device that makes this voltage conversion possible is the **transformer**, which operates without any moving parts using **mutual induction**.

Think of a transformer like a pair of coupled waterwheels connected by a shared stream of water rather than a rigid axle. Changing the flow in the first wheel sets the stream in motion, which in turn drives the second wheel and by changing the number of paddles on each wheel, you can trade speed for force. In a transformer, the "shared stream" is a changing magnetic flux inside an iron core, and the "paddles" are the wire turns of the primary and secondary coils.

At the same time, whenever a changing magnetic field passes through a bulk piece of metal such as the iron core of a transformer or a moving metal sheet it induces swirling loops of current inside the metal itself. These are called **eddy currents** (or **Foucault's currents**). They can cause unwanted heating in transformer cores, yet they also produce strong opposing forces that are harnessed in electromagnetic damping.

**Prerequisites:** Before starting this lesson, you should be familiar with Faraday's law of electromagnetic induction ($E = -\frac{d\phi_B}{dt}$), Lenz's law (induced currents oppose the change in flux that produces them), and the concept of mutual inductance between two coils.

---

## Principle and Construction of a Transformer

A **transformer** is a static electrical device that transfers electrical energy from one AC circuit to another, changing the voltage and current levels while keeping the frequency unchanged. It works on the principle of **mutual induction**.

### Structure of an Idealized Transformer

An idealized transformer consists of two coils (or windings) that are electrically insulated from each other but wound on the same magnetic core:

![Diagram of an idealized single-phase transformer with primary and secondary coils wound on a magnetic core](assets/coupled-coils-shared-core.webp)
*Figure: An idealized single-phase transformer in which an alternating current in the primary winding produces a changing magnetic flux guided through the high-permeability core to link the secondary winding and induce an output voltage.*

1. **Primary winding ($p_1, p_2$):** The coil to which AC input power is supplied, having $N_1$ turns.
2. **Secondary winding ($s_1, s_2$):** The coil from which output power is delivered to a load resistance $R$, having $N_2$ turns.
3. **Laminated core:** A shared magnetic core (made of stacked, insulated thin sheets) that guides the magnetic flux from the primary to the secondary while minimizing core heating.

In a standard schematic of an idealized transformer, an AC source is connected across the primary terminals $p_1$ and $p_2$, which wrap around the left limb of a rectangular laminated core. The secondary coil wraps around the right limb, with its terminals $s_1$ and $s_2$ connected across an output load resistor $R$.

---

## Ideal Transformer Equations and Derivations

Before writing the equations, let us build the physical intuition. When an AC source is connected to the primary coil, it drives an alternating current through the $N_1$ turns. This alternating current sets up an alternating magnetic flux $\phi_B$ in the core. Because the core links both windings, the *same* changing magnetic flux passes through every single turn of both the primary and the secondary coils.

For an **ideal transformer**, we make three simplifying assumptions:
- The primary and secondary windings have **negligible (zero) resistance**.
- **All the magnetic flux** in the core links both the primary and secondary windings (zero flux leakage).
- The transformer is **100% efficient** (no energy losses).

### Step 1: Induced EMF in Primary and Secondary

By Faraday's law of electromagnetic induction, a changing magnetic flux $\phi_B$ through each turn induces the same EMF per turn in both coils. With $N_1$ turns in the primary and $N_2$ turns in the secondary, the total induced EMFs are:

$$
E_1 = -N_1 \frac{d\phi_B}{dt}
$$

$$
E_2 = -N_2 \frac{d\phi_B}{dt}
$$

### Step 2: The Turns Ratio and Voltage Ratio

Dividing the secondary EMF equation by the primary EMF equation cancels the common factor $-\frac{d\phi_B}{dt}$:

$$
\frac{E_2}{E_1} = \frac{N_2}{N_1}
$$

Because the windings are assumed to have zero resistance, there is no internal resistive voltage drop. Thus, the induced EMFs $E_1$ and $E_2$ equal the terminal voltages $V_1$ (across the primary) and $V_2$ (across the secondary), respectively:

$$
\frac{V_2}{V_1} = \frac{N_2}{N_1}
$$

This relation tells us how a transformer changes voltage:
- **Step-up transformer ($N_2 > N_1$):** Since $N_2 > N_1$, we get $V_2 > V_1$. The output voltage is higher than the input voltage.
- **Step-down transformer ($N_2 < N_1$):** Since $N_2 < N_1$, we get $V_2 < V_1$. The output voltage is lower than the input voltage.

### Step 3: Power Conservation and Current Ratio

A transformer cannot create energy. Under the ideal assumption of 100% efficiency (no energy losses), the electrical power supplied to the primary equals the electrical power delivered by the secondary:

$$
I_2 V_2 = I_1 V_1
$$

Rearranging this power conservation equation and substituting $\frac{V_2}{V_1} = \frac{N_2}{N_1}$ gives the current ratio:

$$
\frac{I_2}{I_1} = \frac{V_1}{V_2} = \frac{N_1}{N_2}
$$

Notice the trade-off: stepping **up** the voltage ($V_2 > V_1$) automatically steps **down** the current ($I_2 < I_1$) in the same proportion, and vice versa. Moreover, all currents and voltages in both windings have the **same frequency** as the AC input source.

In practice, real transformers are not 100% ideal, though well-designed transformers achieve efficiencies **greater than 95%**, making the ideal equations an excellent approximation.

---

## Energy Losses in Transformers and Their Rectification

Why is a real transformer not 100% efficient? Four physical mechanisms convert a small fraction of the input electrical energy into lost flux or heat. Understanding each cause immediately reveals how engineers fix (rectify) it.

![Diagram comparing large eddy current loops in a solid transformer core with restricted loops in a laminated core](content/jee/physics/alternating-current/assets/laminated-core-eddy-currents.webp)
*Figure: Comparison of a solid core (left), where an alternating magnetic field B induces large circulating eddy currents I, and a laminated core (right), where nonconductive coatings C between thin steel sheets break up the current paths to reduce heating losses.*

| Cause of Energy Loss | Physical Mechanism | Method of Rectification |
| :--- | :--- | :--- |
| **1. Flux leakage** | Due to poor core design and air gaps, not all magnetic flux produced by the primary passes through the secondary. | Wind the primary and secondary coils **one over the other** on the same core. |
| **2. Winding ($I^2 R$) loss** | Finite resistance of the copper windings causes Joule heating ($I^2 R$ loss), especially in high-current, low-voltage windings. | Minimize resistance by using **thick wire** for the windings. |
| **3. Core eddy current heating** | The alternating magnetic flux induces circulating eddy currents in the solid metal core, causing resistive heating. | Use a **laminated core** (thin insulated sheets) to break up current paths and reduce eddy currents. |
| **4. Core hysteresis loss** | Repeated alternating magnetization and demagnetization of the core dissipates energy as heat in each AC cycle. | Use a magnetic core material with **low hysteresis loss** (e.g., **soft iron**). |

---

## Eddy Currents (Foucault's Currents)

When a thin closed wire loop sits in a changing magnetic field, a single induced current flows along the wire. What happens if we replace that thin wire loop with a **solid metal body** such as a metal disc or a metal sheet?

**Definition:** **Eddy currents** (also called **Foucault's currents**, experimentally verified by Foucault) are groups of induced circulating currents produced when metal bodies are placed in a time-varying magnetic field or move in an external magnetic field such that the magnetic flux through them changes with respect to time.

### Comparing Metal Loops, Discs, and Sheets

Because a solid metal body offers many parallel conducting paths across its entire bulk, eddy currents behave differently in strength compared to a single thin loop. Consider two key comparisons:

![Diagram of circulating eddy currents induced in a moving conductive metal sheet under a magnet pole](assets/eddy-currents-metal-sheet.webp)
*Figure: Circulating eddy currents I induced in a conductive metal sheet C moving beneath a magnet pole N generate opposing magnetic fields against the external field B, producing a retarding damping force.*

1. **Time-varying magnetic field ($\otimes B$ increasing with time):**
   Suppose an inward magnetic field ($\otimes B$) is increasing with time, and we place a **metal loop** and a **metal disc** in this field. By Lenz's law, the induced current in both must oppose the increase in inward flux by generating an outward ($\odot$) magnetic field. Therefore, the induced current flows **anticlockwise (ACW)** in both the metal loop and the metal disc, and both experience a Lenz opposing effect ($F_{\text{Lenz}}$). However, the solid metal disc supports a whole group of circulating eddy currents throughout its cross-section rather than just along a single thin perimeter.

2. **Moving in a magnetic field ($\otimes B$):**
   Now suppose a **metal loop** and a **metal sheet** of similar overall dimensions are pulled out of (or moved across the boundary of) a uniform inward magnetic field ($\otimes B$). As the inward flux through them decreases, Lenz's law dictates that induced currents flow **clockwise (CW)** to reinforce the inward field and oppose the flux decrease. This induced current interacts with the magnetic field to produce an opposing damping force ($F_{\text{Lenz}}$ or $F_{\text{eddy}}$) that resists the motion:
   - Let $F_1$ be the opposing Lenz force on the **metal loop**.
   - Let $F_2$ be the opposing eddy-current damping force on the **metal sheet**.

   Because the solid metal sheet has a much larger conducting cross-section (much lower electrical resistance) than the thin wire loop, the induced eddy currents in the sheet are vastly stronger. Consequently, the damping force on the metal sheet is dramatically larger than on the metal loop:

$$
F_1 \lll F_2
$$

This strong damping force ($F_{\text{eddy}}$) is why a solid metal sheet slows down rapidly when moving through a magnetic field, whereas cutting slots into the sheet (or laminating a transformer core) breaks up the eddy-current loops and dramatically reduces both the damping force and resistive heating.

```mermaid
flowchart TD
    A["Metal body in magnetic field"] --> B{"Does magnetic flux change with time?"}
    B -- "No (constant flux)" --> C["No induced EMF, no eddy currents"]
    B -- "Yes (time-varying B or motion across field boundary)" --> D["Eddy currents (Foucault's currents) induced"]
    D --> E["Direction opposes flux change (Lenz's law)"]
    D --> F["Solid sheet / bulk metal: low resistance, large F_eddy"]
    D --> G["Laminated core / thin loop: high resistance, F_1 <<< F_2"]
```

---

## Progressive Worked Examples

### Example 1: Step-Down Transformer Voltage and Turns Ratio

A step-down transformer has $2000$ turns in the primary coil and $100$ turns in the secondary coil. If it is connected to a $220\text{ V}$ AC supply, find the output voltage across the secondary coil assuming ideal behavior.

**Idea / Strategy:** Use the ideal transformer voltage-to-turns ratio $\frac{V_2}{V_1} = \frac{N_2}{N_1}$ directly, since winding resistance and flux leakage are negligible.

**Solution:**

Given:
- Number of primary turns, $N_1 = 2000$
- Number of secondary turns, $N_2 = 100$
- Primary voltage, $V_1 = 220\text{ V}$

Using the ideal transformer relation:

$$
\frac{V_2}{V_1} = \frac{N_2}{N_1}
$$

Substitute the known values:

$$
V_2 = V_1 \times \frac{N_2}{N_1} = 220 \times \frac{100}{2000} = 220 \times \frac{1}{20} = 11\text{ V}
$$

Since $N_2 < N_1$, the secondary voltage $V_2 = 11\text{ V}$ is smaller than $V_1 = 220\text{ V}$, confirming this is a step-down transformer.

---

### Example 2: Step-Up Transformer Current and Power Conservation

An ideal step-up transformer increases the voltage from $120\text{ V}$ to $2400\text{ V}$. If the secondary coil delivers a current of $0.5\text{ A}$ to a load resistance $R$, calculate:
1. The turns ratio $\frac{N_2}{N_1}$.
2. The current drawn from the AC source in the primary coil.
3. The power delivered to the load.

**Idea / Strategy:** Apply $\frac{V_2}{V_1} = \frac{N_2}{N_1}$ for the turns ratio, and use power conservation $I_2 V_2 = I_1 V_1$ (or $\frac{I_2}{I_1} = \frac{N_1}{N_2}$) to find the primary current.

**Solution:**

1. **Turns ratio:**

$$
\frac{N_2}{N_1} = \frac{V_2}{V_1} = \frac{2400}{120} = 20
$$

2. **Primary current ($I_1$):**
   By power conservation in an ideal transformer:

$$
I_1 V_1 = I_2 V_2
$$

$$
I_1 = I_2 \times \frac{V_2}{V_1} = 0.5 \times 20 = 10\text{ A}
$$

   Notice that stepping the voltage up by a factor of $20$ reduces the current in the secondary by a factor of $20$ compared to the primary ($0.5\text{ A}$ vs. $10\text{ A}$).

3. **Power delivered to the load:**

$$
P_{\text{out}} = I_2 V_2 = 0.5 \times 2400 = 1200\text{ W}
$$

   Check input power: $P_{\text{in}} = I_1 V_1 = 10 \times 120 = 1200\text{ W}$, confirming $100\%$ ideal efficiency.

---

### Example 3: Induced EMF from Core Flux Rate of Change

An ideal transformer has $N_1 = 500$ turns on its primary coil and $N_2 = 1500$ turns on its secondary coil. At a certain instant, the magnetic flux per turn in the laminated core is changing at the rate $\frac{d\phi_B}{dt} = 0.04\text{ Wb/s}$. Find the magnitude of the induced EMF in the primary and secondary coils at that instant, and verify the ratio $\frac{E_2}{E_1}$.

**Idea / Strategy:** Because all flux in the ideal core links both coils, $\frac{d\phi_B}{dt}$ is identical for every turn of both windings. Apply $E_1 = -N_1 \frac{d\phi_B}{dt}$ and $E_2 = -N_2 \frac{d\phi_B}{dt}$.

**Solution:**

1. **Magnitude of primary EMF:**

$$
|E_1| = N_1 \left|\frac{d\phi_B}{dt}\right| = 500 \times 0.04 = 20\text{ V}
$$

2. **Magnitude of secondary EMF:**

$$
|E_2| = N_2 \left|\frac{d\phi_B}{dt}\right| = 1500 \times 0.04 = 60\text{ V}
$$

3. **Verification of turns ratio:**

$$
\frac{E_2}{E_1} = \frac{60}{20} = 3 \quad \text{and} \quad \frac{N_2}{N_1} = \frac{1500}{500} = 3
$$

Thus, $\frac{E_2}{E_1} = \frac{N_2}{N_1}$ holds at every instant.

---

### Example 4: Eddy Currents and Damping Force Comparison

A student drops two identically sized square conductors one made of a thin copper wire loop and the other a solid copper sheet through a region of uniform inward magnetic field ($\otimes B$) directed perpendicular to their faces. Compare the direction of induced currents as they exit the field, and explain why the solid copper sheet experiences a much larger opposing force than the wire loop.

**Idea / Strategy:** Use Lenz's law to determine the induced current direction when the inward flux decreases, then compare the electrical resistance and current paths of a thin loop versus a solid sheet.

**Solution:**

1. **Direction of induced currents:**
   As each conductor exits the inward ($\otimes B$) magnetic field region, the inward magnetic flux through it decreases. By Lenz's law, the induced current must oppose this decrease by producing its own inward ($\otimes$) magnetic field. By the right-hand rule, the induced currents in both the loop and the sheet flow **clockwise (CW)**.

2. **Comparison of opposing forces ($F_1$ vs. $F_2$):**
   - For the thin wire loop, the current is restricted to a single narrow path of relatively higher resistance, producing a small opposing Lenz force $F_1$.
   - For the solid copper sheet, the entire metal body provides broad, low-resistance paths for groups of circulating **eddy currents** (Foucault's currents). These much larger currents experience a much stronger opposing force $F_2$ from the magnetic field.
   - Therefore, $F_1 \lll F_2$, and the solid copper sheet is damped far more strongly than the thin wire loop.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Primary induced EMF** | $E_1 = -N_1 \frac{d\phi_B}{dt}$ | EMF induced across $N_1$ primary turns ($\text{V}$); $\phi_B$ in $\text{Wb}$ |
| **Secondary induced EMF** | $E_2 = -N_2 \frac{d\phi_B}{dt}$ | EMF induced across $N_2$ secondary turns ($\text{V}$) |
| **Ideal voltage & turns ratio** | $\frac{E_2}{E_1} = \frac{V_2}{V_1} = \frac{N_2}{N_1}$ | $N_2 > N_1$ step-up; $N_2 < N_1$ step-down (dimensionless) |
| **Power conservation (ideal)** | $I_2 V_2 = I_1 V_1$ | Input power equals output power ($\text{W}$); $100\%$ efficiency |
| **Ideal current ratio** | $\frac{I_2}{I_1} = \frac{N_1}{N_2}$ | Secondary-to-primary current ratio (inverse of turns ratio) |

---

## Common Mistakes and JEE Traps

1. **Trap: Thinking a transformer changes the frequency of AC.**
   - **Wrong:** Stepping up the voltage by a factor of $10$ also multiplies the frequency by $10$.
   - **Right:** A transformer only changes voltage and current levels; the output AC has the **exact same frequency** as the input source.

2. **Trap: Using the same ratio $\frac{N_2}{N_1}$ for both voltage and current.**
   - **Wrong:** Writing $\frac{I_2}{I_1} = \frac{N_2}{N_1}$.
   - **Right:** Voltage is directly proportional to turns ($\frac{V_2}{V_1} = \frac{N_2}{N_1}$), while current is **inversely** proportional to turns ($\frac{I_2}{I_1} = \frac{N_1}{N_2}$) because $I_2 V_2 = I_1 V_1$.

3. **Trap: Confusing how core eddy-current loss and winding $I^2 R$ loss are reduced.**
   - **Wrong:** Using thick wire to reduce core eddy currents, or laminating the copper windings.
   - **Right:** **Winding $I^2 R$ loss** is minimized by using **thick wire** (especially in high-current, low-voltage coils), whereas **core eddy-current heating** is reduced by using a **laminated core**.

4. **Trap: Assuming a thin metal loop and a solid metal sheet experience the same magnetic damping force.**
   - **Wrong:** Treating $F_{\text{Lenz}}$ on a wire loop as equal to $F_{\text{eddy}}$ on a metal sheet of the same outer dimensions.
   - **Right:** A solid metal sheet allows strong circulating eddy currents, giving $F_1 \lll F_2$ (the damping force on the sheet is much greater than on the loop).

---

## Quick Check (Try It Yourself)

1. An ideal transformer has $400$ primary turns and $1200$ secondary turns. If the primary is connected to a $100\text{ V}$, $50\text{ Hz}$ AC supply and draws $6\text{ A}$, find the secondary voltage, secondary current, and output frequency.

<details>
<summary>Show Answer & Explanation</summary>

Using the ideal transformer turns ratio:

$$
\frac{V_2}{V_1} = \frac{N_2}{N_1} \implies V_2 = 100 \times \frac{1200}{400} = 300\text{ V}
$$

Using power conservation ($I_2 V_2 = I_1 V_1$):

$$
I_2 = I_1 \times \frac{N_1}{N_2} = 6 \times \frac{400}{1200} = 2\text{ A}
$$

The output frequency remains unchanged at **$50\text{ Hz}$**.

</details>

2. Which two methods are used to reduce (a) core hysteresis loss and (b) flux leakage in a practical transformer?

<details>
<summary>Show Answer & Explanation</summary>

- **(a) Core hysteresis loss** is kept minimum by using a magnetic core material with low hysteresis loss, such as **soft iron**.
- **(b) Flux leakage** is rectified by winding the primary and secondary coils **one over the other** on the same core.

</details>

3. A metal disc is placed in a region where a magnetic field directed into the page ($\otimes B$) is increasing with time. What is the direction of the induced eddy currents in the disc, and what happens to the heating if the disc is replaced by a laminated stack of thin insulated metal sheets?

<details>
<summary>Show Answer & Explanation</summary>

Because the inward ($\otimes$) magnetic flux is increasing with time, Lenz's law requires the induced eddy currents to oppose this increase by creating an outward ($\odot$) magnetic field. Therefore, the eddy currents flow **anticlockwise (ACW)**.

If the solid disc is replaced by a **laminated** stack of thin insulated sheets, the circulating eddy-current paths are broken up, which significantly reduces both the eddy currents and the resulting resistive heating.

</details>

