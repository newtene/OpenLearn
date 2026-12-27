## Introduction

When you tune a radio to your favorite station, or when an electronic circuit generates a steady alternating signal without any battery pushing it back and forth, you are seeing **LC oscillations** in action. A capacitor stores energy in an electric field, and an inductor stores energy in a magnetic field. When you connect a charged capacitor to an ideal (zero-resistance) inductor, the two components begin trading energy back and forth continuously creating an electrical oscillation without any external AC source.

Think of a playground swing. If you pull a swing back to its highest point and let go (with no friction), it starts with pure gravitational potential energy. As it swings down to the lowest point, all that potential energy turns into kinetic energy of motion. That motion carries it up to the opposite side, turning kinetic energy back into potential energy, and the cycle repeats forever. In an **LC circuit**, the **capacitor** plays the role of height (storing electric potential energy), the **inductor** plays the role of inertia and motion (storing magnetic energy through current), and the **charge** swings back and forth just like the pendulum.

Before diving in, make sure you are comfortable with:
- Charge and electric energy stored in a capacitor: $U_E = \frac{Q^2}{2C}$ and voltage $V_C = \frac{Q}{C}$.
- Self-inductance, induced emf $e = -L\frac{dI}{dt}$, and magnetic energy stored in an inductor: $U_B = \frac{1}{2}LI^2$.
- Basic Kirchhoff's loop rule and the standard equation of simple harmonic motion (SHM).

---

## Charge and Current Oscillations in a Resistanceless L-C Circuit

Consider a circuit containing only a capacitor of capacitance $C$ and an inductor of self-inductance $L$, with **zero ohmic resistance** ($R = 0$).

![Schematic diagram of a closed LC circuit with capacitor C and inductor L](assets/lc-circuit-schematic.webp)
*Figure: Schematic of a closed LC circuit showing an inductor L connected directly across a capacitor C.*

Suppose the capacitor is initially charged to a maximum charge $Q_0$ (one plate has $+Q_0$ and the other has $-Q_0$), and at time $t = 0$ it is connected across the inductor $L$. At $t = 0$, the current in the circuit is $I = 0$, and all the energy is stored in the electric field between the capacitor plates.

As soon as the connection is complete, the capacitor begins to discharge through the inductor. Let at any later time $t$:
- $Q$ be the charge remaining on the initially positive plate of the capacitor, and
- $I$ be the current flowing in the circuit.

Because the capacitor is discharging, $Q$ decreases as positive charge flows out, so the current is:

$$
I = -\frac{dQ}{dt}
$$

### Step-by-Step Derivation of the Oscillation Equation

To find how $Q$ changes with time, we apply Kirchhoff's loop rule to the closed $L\text{-}C$ loop at time $t$. The inductor opposes the change in current with a back emf, while the capacitor drives current due to its potential difference $\frac{Q}{C}$:

$$
L \frac{dI}{dt} - \frac{Q}{C} = 0
$$

Since $I = -\frac{dQ}{dt}$, taking the time derivative gives $\frac{dI}{dt} = -\frac{d^2Q}{dt^2}$. Substituting this into the loop equation:

$$
-L \frac{d^2Q}{dt^2} - \frac{Q}{C} = 0
$$

Rearranging the terms to isolate $Q$:

$$
Q = -LC \frac{d^2Q}{dt^2}
$$

Dividing both sides by $LC$ and bringing both terms to one side gives the **differential equation of LC oscillations**:

$$
\frac{d^2Q}{dt^2} + \frac{1}{LC} Q = 0
$$

Notice that this has the exact mathematical form of **simple harmonic motion (SHM)**: $\frac{d^2x}{dt^2} + \omega^2 x = 0$. Therefore, the charge $Q$ on the capacitor oscillates sinusoidally with time!

---

## Angular Frequency and Initial Phase of Oscillation

Comparing $\frac{d^2Q}{dt^2} + \frac{1}{LC} Q = 0$ with the standard SHM equation $\frac{d^2Q}{dt^2} + \omega^2 Q = 0$, we immediately read off $\omega^2 = \frac{1}{LC}$. Thus, the **angular frequency** of LC oscillations is:

$$
\omega = \frac{1}{\sqrt{LC}}
$$

Since $Q$ starts at its maximum value $Q = Q_0$ at $t = 0$ (when $I = 0$), the cosine function naturally describes this initial condition:

$$
Q = Q_0 \cos(\omega t)
$$

We can also write this in standard sine form using $\cos(\theta) = \sin\left(\theta + \frac{\pi}{2}\right)$:

$$
Q = Q_0 \sin\left(\omega t + \frac{\pi}{2}\right)
$$

From this standard form, we see that the **initial phase** of the charge oscillation is:

$$
\phi = \frac{\pi}{2}
$$

### How Current Varies with Time

Using $I = -\frac{dQ}{dt}$ and differentiating $Q = Q_0 \cos(\omega t)$:

![Graph of voltage and current versus time over one period in an LC circuit](assets/lc-voltage-current-phase.webp)
*Figure: Oscillation waveforms over one full period showing the 90-degree phase shift between capacitor voltage U (blue dashed, proportional to charge Q) and circuit current I (red solid). The numbers 2, 3, 4, and 1 mark the quarter-cycle stages (T/4, T/2, 3T/4, and T) corresponding to the cycle diagram below.*

$$
I = -\frac{d}{dt}\left[Q_0 \cos(\omega t)\right] = Q_0 \omega \sin(\omega t) = I_0 \sin(\omega t)
$$

Here, the **maximum (peak) current** is:

$$
I_0 = Q_0 \omega = \frac{Q_0}{\sqrt{LC}}
$$

Notice that when charge is maximum ($Q = \pm Q_0$), the current is zero ($I = 0$). When the capacitor is completely discharged ($Q = 0$), the current reaches its peak ($I = \pm I_0$). Charge and current are out of phase by $\frac{\pi}{2}$.

---

## Conservation of Total Electromagnetic Energy

In a resistanceless $L\text{-}C$ circuit, no energy is lost as heat ($I^2 R = 0$). Instead, the total energy stays constant and simply shifts back and forth between the capacitor's electric field and the inductor's magnetic field.

![Snapshots of an LC circuit oscillation showing electric field E, magnetic field B, and current i](assets/lc-energy-oscillation-cycle.webp)
*Figure: Sequential snapshots of an LC circuit cycle showing energy transferring between the capacitor electric field E and the inductor magnetic field B (green) as current i (red) reverses.*

```mermaid
flowchart LR
    A["t = 0: Electric Energy Only\nQ = Q0, I = 0\nU = Q0^2 / (2C)"] --> B["Quarter Cycle (T/4): Magnetic Energy Only\nQ = 0, I = I0\nU = (1/2) L I0^2"]
    B --> C["Half Cycle (T/2): Electric Energy (Reversed)\nQ = -Q0, I = 0\nU = Q0^2 / (2C)"]
    C --> D["Three-Quarter Cycle (3T/4): Magnetic Energy (Reversed)\nQ = 0, I = -I0\nU = (1/2) L I0^2"]
    D --> A
```

At $t = 0$, the capacitor holds all the energy in its electric field and the inductor holds none:

$$
U_{\text{initial}} = \frac{Q_0^2}{2C} + 0
$$

At any intermediate time $t$, the capacitor has charge $Q$ and the inductor carries current $I$, so the total energy is the sum of electric and magnetic energies:

$$
U(t) = \frac{Q^2}{2C} + \frac{1}{2} L I^2
$$

When the capacitor is completely discharged ($Q = 0$), all energy resides in the inductor's magnetic field at peak current $I_0$:

$$
U_{\text{magnetic, max}} = \frac{1}{2} L I_0^2 + 0
$$

By conservation of electromagnetic energy, these three expressions are equal at all times:

$$
\frac{Q_0^2}{2C} = \frac{Q^2}{2C} + \frac{1}{2} L I^2 = \frac{1}{2} L I_0^2
$$

### Verifying Energy Conservation Algebraically

We can check this directly by plugging $Q = Q_0 \cos(\omega t)$ and $I = Q_0 \omega \sin(\omega t)$ into $U(t)$:

$$
U(t) = \frac{Q_0^2 \cos^2(\omega t)}{2C} + \frac{1}{2} L Q_0^2 \omega^2 \sin^2(\omega t)
$$

Substituting $\omega^2 = \frac{1}{LC}$ into the second term:

$$
U(t) = \frac{Q_0^2}{2C} \cos^2(\omega t) + \frac{1}{2} L Q_0^2 \left(\frac{1}{LC}\right) \sin^2(\omega t) = \frac{Q_0^2}{2C}\left[\cos^2(\omega t) + \sin^2(\omega t)\right] = \frac{Q_0^2}{2C}
$$

The time dependence cancels out completely, proving that total electromagnetic energy is conserved.

---

## Worked Examples

### Example 1: Angular Frequency and Peak Current in an LC Circuit

A $2\text{ }\mu\text{F}$ capacitor is charged to hold a maximum charge of $Q_0 = 40\text{ }\mu\text{C}$ and then connected across a resistanceless inductor of $L = 8\text{ mH}$ at $t = 0$. Find the angular frequency $\omega$ of the oscillations and the maximum current $I_0$ in the circuit.

**Idea / Strategy:**  
Use $\omega = \frac{1}{\sqrt{LC}}$ to find the angular frequency directly from $L$ and $C$. Then use $I_0 = Q_0 \omega$ (which is equivalent to equating maximum electric energy $\frac{Q_0^2}{2C}$ to maximum magnetic energy $\frac{1}{2} L I_0^2$) to find the peak current.

**Step 1: Convert given values to SI units.**  
$C = 2 \times 10^{-6}\text{ F}$, $L = 8 \times 10^{-3}\text{ H}$, and $Q_0 = 40 \times 10^{-6}\text{ C}$.

**Step 2: Calculate the angular frequency $\omega$.**

$$
\omega = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{(8 \times 10^{-3})(2 \times 10^{-6})}} = \frac{1}{\sqrt{16 \times 10^{-9}}} = \frac{1}{4 \times 10^{-4.5}}
$$

To keep the power of $10$ clean, write $16 \times 10^{-9} = 1.6 \times 10^{-8}$ or $160 \times 10^{-10}$:

$$
\omega = \frac{1}{\sqrt{160 \times 10^{-10}}} = \frac{10^5}{4\sqrt{10}}\text{ rad/s} \approx 7.91 \times 10^3\text{ rad/s}
$$

**Step 3: Calculate the peak current $I_0$.**

$$
I_0 = Q_0 \omega = (40 \times 10^{-6}) \left(\frac{10^5}{4\sqrt{10}}\right) = \frac{1}{\sqrt{10}}\text{ A} \approx 0.316\text{ A}
$$

---

### Example 2: Instantaneous Current at Half-Maximum Charge

In a resistanceless $L\text{-}C$ circuit with maximum charge $Q_0$, find the magnitude of the current $I$ at the instant when the charge on the capacitor has dropped to $Q = \frac{Q_0}{2}$.

**Idea / Strategy:**  
Use the energy conservation equation $\frac{Q_0^2}{2C} = \frac{Q^2}{2C} + \frac{1}{2} L I^2$, substitute $Q = \frac{Q_0}{2}$, and solve for $I$ in terms of $Q_0$, $L$, and $C$ (or $I_0$).

**Step 1: Write the energy conservation equation.**

$$
\frac{Q_0^2}{2C} = \frac{Q^2}{2C} + \frac{1}{2} L I^2
$$

**Step 2: Substitute $Q = \frac{Q_0}{2}$.**

$$
\frac{Q_0^2}{2C} = \frac{(Q_0/2)^2}{2C} + \frac{1}{2} L I^2 = \frac{Q_0^2}{8C} + \frac{1}{2} L I^2
$$

**Step 3: Solve for $\frac{1}{2} L I^2$ and then $I$.**

$$
\frac{1}{2} L I^2 = \frac{Q_0^2}{2C} - \frac{Q_0^2}{8C} = \frac{3 Q_0^2}{8C}
$$

Multiply both sides by $\frac{2}{L}$:

$$
I^2 = \frac{3 Q_0^2}{4 LC}
$$

Taking the square root gives the magnitude of the current:

$$
I = \frac{\sqrt{3}}{2} \frac{Q_0}{\sqrt{LC}} = \frac{\sqrt{3}}{2} I_0
$$

---

### Example 3: Time When Plate-2 First Attains Half of Maximum Positive Charge

Consider an $L\text{-}C$ oscillation circuit whose elements have zero resistance. Initially at $t = 0$, all the energy is stored in the form of an electric field and plate-1 has a positive charge $+q_0$. Find the time $t_1$ when plate-2 attains half of the maximum positive charge for the first time.

**Idea / Strategy:**  
Express the charge on plate-1 as $q_1 = q_0 \sin\left(\omega t + \frac{\pi}{2}\right)$. Because the two plates of a capacitor always carry equal and opposite charges ($q_2 = -q_1$), plate-2 having $+\frac{q_0}{2}$ means plate-1 has $q_1 = -\frac{q_0}{2}$. Solve for the smallest positive time $t_1$ satisfying this condition.

**Step 1: Write the charge on plate-1 as a function of time.**  
Since plate-1 has maximum positive charge $+q_0$ at $t = 0$, its initial phase is $\frac{\pi}{2}$:

$$
q_1 = q_0 \sin\left(\omega t + \frac{\pi}{2}\right) = q_0 \cos(\omega t)
$$

**Step 2: Translate the condition on plate-2 to plate-1.**  
At $t = t_1$, plate-2 attains $+\frac{q_0}{2}$ for the first time. Since $q_1 + q_2 = 0$, the charge on plate-1 at $t = t_1$ must be:

$$
q_1 = -\frac{q_0}{2}
$$

**Step 3: Solve for $\omega t_1$ and $t_1$.**  
Substitute $q_1 = -\frac{q_0}{2}$ into the equation for $q_1$:

$$
q_0 \cos(\omega t_1) = -\frac{q_0}{2} \implies \cos(\omega t_1) = -\frac{1}{2}
$$

For the **first time** ($t_1 > 0$), the angle $\omega t_1$ lies in the second quadrant:

$$
\omega t_1 = \pi - \frac{\pi}{3} = \frac{2\pi}{3}
$$

**Step 4: Substitute $\omega = \frac{1}{\sqrt{LC}}$ to find $t_1$.**

$$
t_1 = \frac{2\pi}{3\omega} = \frac{2\pi}{3}\sqrt{LC}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Kirchhoff's Loop Equation | $L\frac{dI}{dt} - \frac{Q}{C} = 0$ | Voltage balance in a resistanceless $L\text{-}C$ loop ($\text{V}$) |
| Differential Equation | $\frac{d^2Q}{dt^2} + \frac{1}{LC}Q = 0$ | SHM equation for capacitor charge ($\text{C/s}^2$) |
| Angular Frequency | $\omega = \frac{1}{\sqrt{LC}}$ | Natural angular frequency of oscillation ($\text{rad/s}$) |
| Charge at Time $t$ | $Q = Q_0 \cos(\omega t) = Q_0 \sin\left(\omega t + \frac{\pi}{2}\right)$ | Instantaneous charge when $Q(0) = Q_0$ ($\text{C}$) |
| Initial Phase | $\phi = \frac{\pi}{2}$ | Initial phase in $Q_0 \sin(\omega t + \phi)$ ($\text{rad}$) |
| Energy Conservation | $\frac{Q_0^2}{2C} = \frac{Q^2}{2C} + \frac{1}{2}LI^2 = \frac{1}{2}LI_0^2$ | Constant total electromagnetic energy ($\text{J}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the square root in $\omega$:**  
   - **Wrong:** Writing $\omega = \frac{1}{LC}$ from $\frac{d^2Q}{dt^2} + \frac{1}{LC}Q = 0$.  
   - **Right:** Comparing with $\frac{d^2Q}{dt^2} + \omega^2 Q = 0$ gives $\omega^2 = \frac{1}{LC}$, so $\omega = \frac{1}{\sqrt{LC}}$.

2. **Confusing the charge on Plate-1 and Plate-2:**  
   - **Wrong:** Setting $q_1 = +\frac{q_0}{2}$ when the question asks for plate-2 attaining $+\frac{q_0}{2}$ (which gives $t = \frac{\pi}{3}\sqrt{LC}$).  
   - **Right:** If plate-1 starts at $+q_0$, then when plate-2 has $+\frac{q_0}{2}$, plate-1 has $-\frac{q_0}{2}$, giving $t_1 = \frac{2\pi}{3}\sqrt{LC}$.

3. **Assuming $Q$ and $I$ reach maximum together:**  
   - **Wrong:** Thinking maximum charge and maximum current occur at the same instant.  
   - **Right:** By energy conservation $\frac{Q^2}{2C} + \frac{1}{2}LI^2 = \text{constant}$, when $Q$ is maximum ($Q_0$), $I = 0$; when $I$ is maximum ($I_0$), $Q = 0$.

---

## Quick Check (Try It Yourself)

1. In an $L\text{-}C$ circuit with $L = 4\text{ mH}$ and $C = 9\text{ }\mu\text{F}$, what is the angular frequency $\omega$ of free oscillations?

<details>
<summary>Show Answer & Explanation</summary>

Using $\omega = \frac{1}{\sqrt{LC}}$:

$$\omega = \frac{1}{\sqrt{(4 \times 10^{-3})(9 \times 10^{-6})}} = \frac{1}{\sqrt{36 \times 10^{-9}}} = \frac{1}{6 \times 10^{-4}\sqrt{10}} \approx 5.27 \times 10^3\text{ rad/s}$$

</details>

2. At $t = 0$, a capacitor with maximum charge $Q_0$ begins to discharge through a resistanceless inductor $L$. What is the total electromagnetic energy of the circuit when the current reaches its peak value $I_0$?

<details>
<summary>Show Answer & Explanation</summary>

Because the circuit has zero resistance, total electromagnetic energy is conserved at all times. When the current reaches its peak $I_0$, the capacitor charge is $Q = 0$, so all the energy is stored in the magnetic field of the inductor:

$$
U_{\text{total}} = \frac{1}{2} L I_0^2 = \frac{Q_0^2}{2C}
$$

</details>

3. In an $L\text{-}C$ circuit where plate-1 starts with $+q_0$ at $t = 0$, at what earliest time $t > 0$ does the current first reach its maximum value (meaning $q_1 = 0$)?

<details>
<summary>Show Answer & Explanation</summary>

The charge on plate-1 is $q_1 = q_0 \cos(\omega t)$. Setting $q_1 = 0$ for the first time after $t = 0$ gives:

$$
\cos(\omega t) = 0 \implies \omega t = \frac{\pi}{2}
$$

Substituting $\omega = \frac{1}{\sqrt{LC}}$:

$$
t = \frac{\pi}{2}\sqrt{LC}
$$

</details>

