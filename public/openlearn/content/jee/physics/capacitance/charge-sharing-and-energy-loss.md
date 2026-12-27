## Introduction

When two charged conductors or capacitors at different voltages are connected by a wire, charge immediately flows until both reach the same electric potential. Yet something surprising happens along the way: even though total electric charge is strictly conserved, the total stored electrostatic energy decreases! Where does that missing energy go, and how do we predict the final charges on each conductor?

![Diagram of communicating vessels of different shapes and cross-sectional areas filled to the same liquid height](assets/communicating-vessels-analogy.webp)
*Figure: Communicating vessels filled to a common equilibrium height illustrate the hydraulic analogy for electric potential equalizing across connected conductors of different capacitances.*

Think of two water tanks of different cross-sectional areas filled to different heights. When you open a pipe connecting the bottoms of the two tanks, water flows from the tank with the higher water level to the one with the lower level until both reach a single common height. As the water rushes through the connecting pipe, friction and turbulence dissipate some of the initial gravitational potential energy as heat. In the exact same way, electric potential plays the role of water height, capacitance plays the role of the tank's cross-sectional area, and electrical resistance in the connecting wire turns the lost electrostatic energy into heat.

Before starting this lesson, you should be comfortable with:
- The definition of capacitance ($Q = CV$) and the capacitance of an isolated sphere ($C = 4\pi\varepsilon_0 R$).
- Electrostatic potential ($V = \frac{Q}{4\pi\varepsilon_0 R}$) and surface electric field ($E = \frac{Q}{4\pi\varepsilon_0 R^2}$) of a charged spherical conductor.
- Electrostatic energy stored in a capacitor ($U = \frac{1}{2}CV^2 = \frac{Q^2}{2C}$).
- The principle of conservation of electric charge in an isolated system.

---

## Why Charge Flows: The Principle of Common Potential

Whenever there is a potential difference between two conductors, connecting them with a conducting wire allows free charges to move. Under the action of electric forces, charges naturally move from higher potential energy to lower potential energy:
- Positive charges move from **high potential** to **low potential**.
- Negative charges move from **low potential** to **high potential**.

This movement continues until the potential difference between the two conductors vanishes that is, both conductors reach a **common potential** $V$.

Consider two conductors of capacitances $C_1$ and $C_2$ carrying initial charges $Q_1$ and $Q_2$ at initial potentials $V_1$ and $V_2$, respectively. After they are connected by a conducting wire, their capacitances remain $C_1$ and $C_2$, their charges redistribute to $Q_1'$ and $Q_2'$, and both settle at the same final potential $V$.

| Parameter | Before Connecting (Conductor 1) | Before Connecting (Conductor 2) | After Connecting (Conductor 1) | After Connecting (Conductor 2) |
| :--- | :--- | :--- | :--- | :--- |
| Capacitance | $C_1$ | $C_2$ | $C_1$ | $C_2$ |
| Charge | $Q_1$ | $Q_2$ | $Q_1'$ | $Q_2'$ |
| Potential | $V_1$ | $V_2$ | $V$ | $V$ |

### Deriving the Common Potential and Final Charges

Because both conductors reach the same potential $V$ after connection:

$$
V = \frac{Q_1'}{C_1} = \frac{Q_2'}{C_2}
$$

Rearranging this gives the **charge-sharing ratio**:

$$
\frac{Q_1'}{Q_2'} = \frac{C_1}{C_2}
$$

By conservation of charge, the total charge before connection equals the total charge after connection:

$$
Q_1 + Q_2 = Q_1' + Q_2'
$$

Substituting $Q_1' = C_1 V$ and $Q_2' = C_2 V$ into the conservation equation gives:

$$
C_1 V + C_2 V = Q_1 + Q_2 = C_1 V_1 + C_2 V_2
$$

Solving for the **common potential** $V$:

$$
V = \frac{Q_1 + Q_2}{C_1 + C_2} = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \frac{\text{Total Charge}}{\text{Total Capacitance}}
$$

Now we can find the **final charge** on each conductor by multiplying its capacitance by the common potential $V$:

$$
Q_1' = C_1 V = \frac{C_1 (Q_1 + Q_2)}{C_1 + C_2}
$$

$$
Q_2' = C_2 V = \frac{C_2 (Q_1 + Q_2)}{C_1 + C_2}
$$

Always substitute $Q_1$, $Q_2$, $V_1$, and $V_2$ with their proper algebraic signs.

---

## Sharing of Charge Between Two Spherical Conductors

When two isolated spherical conductors of radii $R_1$ and $R_2$ are connected by a wire (or touched together and separated, assuming they are far enough apart that mutual induction is negligible), they share charge until both reach the same surface potential $V$.

![Diagram of two spherical conductors labeled with radius R illustrating spherical capacitance](assets/two-spherical-conductors.webp)
*Figure: Two spherical conductors illustrating how capacitance depends on radius and how charge distributes across spherical surfaces.*

Since the capacitance of an isolated sphere in air or vacuum is $C = 4\pi\varepsilon_0 R$, the capacitance is directly proportional to the radius ($C \propto R$). This leads to four key ratios at their surfaces.

### Ratio of Final Charges

Because final charges divide in proportion to capacitance:

$$
\frac{q_1}{q_2} = \frac{C_1}{C_2} = \frac{4\pi\varepsilon_0 R_1}{4\pi\varepsilon_0 R_2} = \frac{R_1}{R_2}
$$

The larger sphere holds more charge.

### Ratio of Surface Potentials

For a spherical conductor, the surface potential is $V_s = \frac{q}{4\pi\varepsilon_0 R}$. Taking the ratio:

$$
\frac{V_1}{V_2} = \frac{q_1}{q_2} \times \frac{R_2}{R_1} = \frac{R_1}{R_2} \times \frac{R_2}{R_1} = 1
$$

Both spheres are at the exact same potential ($V_1 = V_2$).

### Ratio of Surface Charge Densities

Surface charge density is charge per unit surface area, $\sigma = \frac{q}{4\pi R^2}$. Taking the ratio:

$$
\frac{\sigma_1}{\sigma_2} = \frac{q_1}{q_2} \left(\frac{R_2}{R_1}\right)^2 = \frac{R_1}{R_2} \left(\frac{R_2}{R_1}\right)^2 = \frac{R_2}{R_1}
$$

Notice the inverse relationship: the **smaller** sphere has the **higher** surface charge density!

### Ratio of Surface Electric Fields

The electric field just outside a charged sphere is $E_s = \frac{q}{4\pi\varepsilon_0 R^2} = \frac{\sigma}{\varepsilon_0}$. Taking the ratio:

$$
\frac{E_1}{E_2} = \frac{q_1}{q_2} \left(\frac{R_2}{R_1}\right)^2 = \frac{R_2}{R_1}
$$

Again, the **smaller** sphere experiences the **stronger** electric field at its surface.

---

## Sharing of Charge Between Two Charged Capacitors

Now consider two capacitors $C_1$ and $C_2$ that are first charged separately to potentials $V_1$ and $V_2$ (holding charges $Q_1 = C_1 V_1$ and $Q_2 = C_2 V_2$), disconnected from their batteries, and then connected in parallel to each other. Unlike single spheres, each capacitor has **two** plates (a positive plate and a negative plate), so there are two distinct ways to wire them together.

![Circuit diagram showing capacitors connected in parallel between two common terminals](assets/capacitors-in-parallel.webp)
*Figure: Parallel connection of capacitors showing shared top and bottom conductive paths that force both components to reach the same common potential.*

```mermaid
flowchart TD
    A["Connect two charged capacitors C1 and C2"] --> B{"How are the plates connected?"}
    B -->|"+ to + and - to -"| C["Same-Polarity Connection"]
    B -->|"+ to - and - to +"| D["Opposite-Polarity Connection"]
    C --> E["Use positive signs for both V1 and V2"]
    D --> F["Take one capacitor's V and Q as negative"]
    E --> G["V = (C1 V1 + C2 V2) / (C1 + C2)"]
    F --> H["V = (C1 V1 - C2 V2) / (C1 + C2)"]
```

### Case 1: Same-Polarity Terminal Connection ($+$ with $+$ and $-$ with $-$)

Suppose capacitor $C_1$ has plates $A$ ($+$) and $B$ ($-$), and capacitor $C_2$ has plates $C$ ($+$) and $D$ ($-$). When we connect $A$ to $C$ and $B$ to $D$, the two positive plates form one isolated island, and the two negative plates form another.

Let the potential of the negative island ($B$ and $D$) be $0$, and let the common potential of the positive island ($A$ and $C$) be $V$. By conservation of charge on the positive island ($A$ and $C$):

$$
Q_1 + Q_2 = Q_1' + Q_2'
$$

$$
C_1 V_1 + C_2 V_2 = C_1 V + C_2 V
$$

Solving for the common potential $V$:

$$
V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \frac{Q_1 + Q_2}{C_1 + C_2}
$$

And the final charges on the two capacitors are:

$$
Q_1' = C_1 V = \frac{C_1 (Q_1 + Q_2)}{C_1 + C_2}
$$

$$
Q_2' = C_2 V = \frac{C_2 (Q_1 + Q_2)}{C_1 + C_2}
$$

### Case 2: Opposite-Polarity Terminal Connection ($+$ with $-$ and $-$ with $+$)

Now suppose we connect the positive plate $A$ ($+Q_1$) of the first capacitor to the negative plate $D$ ($-Q_2$) of the second capacitor, and connect $B$ ($-Q_1$) to $C$ ($+Q_2$).

The initial net charge on the connected island ($A$ and $D$) is now $Q_1 - Q_2 = C_1 V_1 - C_2 V_2$. Let the potential of the $(B, C)$ side be $0$ and the common potential of the $(A, D)$ side be $V$. By conservation of charge:

$$
C_1 V + C_2 V = C_1 V_1 - C_2 V_2
$$

Solving for the common potential $V$:

$$
V = \frac{C_1 V_1 - C_2 V_2}{C_1 + C_2}
$$

If $C_1 V_1 > C_2 V_2$, $V$ is positive (meaning $A$ and $D$ remain positive). If $C_1 V_1 < C_2 V_2$, $V$ is negative (meaning $A$ and $D$ become negative). In fact, you only need to remember **one** universal formula:

$$
V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}
$$

Simply follow the sign convention:
- For **same-polarity** connections ($+$ with $+$ and $-$ with $-$), put both $V_1$ and $V_2$ (and $Q_1, Q_2$) as positive.
- For **opposite-polarity** connections ($+$ with $-$), take the charge and potential of one capacitor as negative.

---

## Derivation of Heat Loss During Redistribution

When charge flows through the connecting wires from one conductor or capacitor to the other, free electrons in the wires gain kinetic energy. As the system settles into equilibrium and all charges come to rest, that kinetic energy is dissipated into the surroundings as **Joule heating** in the wires.

![Circuit diagram of two capacitors in parallel separated by an open switch with initial voltage labeled on one capacitor](assets/two-capacitor-reconnection.webp)
*Figure: Two-capacitor charge-sharing circuit with an open switch between an initially charged capacitor and an uncharged capacitor, illustrating the setup where closing the switch dissipates electrostatic energy.*

Let us prove that the final electrostatic energy $U_f$ is always less than (or equal to) the initial electrostatic energy $U_i$, and find the exact expression for the heat loss $\Delta H$.

### Step 1: Write the Initial and Final Energies

Before connection, the total electrostatic energy stored in the two capacitors is:

$$
U_i = \frac{1}{2} C_1 V_1^2 + \frac{1}{2} C_2 V_2^2
$$

After connection, both capacitors are at the common potential $V$, so they act like a parallel combination of total capacitance $C_1 + C_2$:

$$
U_f = \frac{1}{2} (C_1 + C_2) V^2
$$

### Step 2: Subtract Final Energy from Initial Energy

The heat dissipated in the connecting wires is $\Delta H = U_i - U_f$:

$$
\Delta H = \frac{1}{2} C_1 V_1^2 + \frac{1}{2} C_2 V_2^2 - \frac{1}{2} (C_1 + C_2) V^2
$$

Substitute $V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$ into the last term:

$$
\Delta H = \frac{1}{2} C_1 V_1^2 + \frac{1}{2} C_2 V_2^2 - \frac{1}{2} \frac{(C_1 V_1 + C_2 V_2)^2}{C_1 + C_2}
$$

### Step 3: Combine Over a Common Denominator

Place all terms over $2(C_1 + C_2)$:

$$
\Delta H = \frac{(C_1 V_1^2 + C_2 V_2^2)(C_1 + C_2) - (C_1 V_1 + C_2 V_2)^2}{2(C_1 + C_2)}
$$

Expand both products in the numerator:

$$
\Delta H = \frac{C_1^2 V_1^2 + C_1 C_2 V_1^2 + C_1 C_2 V_2^2 + C_2^2 V_2^2 - (C_1^2 V_1^2 + C_2^2 V_2^2 + 2 C_1 C_2 V_1 V_2)}{2(C_1 + C_2)}
$$

Notice that $C_1^2 V_1^2$ and $C_2^2 V_2^2$ cancel out completely! Factoring out $C_1 C_2$ from the remaining terms gives:

$$
\Delta H = \frac{C_1 C_2 (V_1^2 + V_2^2 - 2 V_1 V_2)}{2(C_1 + C_2)}
$$

Recognizing $V_1^2 + V_2^2 - 2 V_1 V_2 = (V_1 - V_2)^2$, we obtain the classic heat-loss formula:

$$
\Delta H = U_i - U_f = \frac{1}{2} \left( \frac{C_1 C_2}{C_1 + C_2} \right) (V_1 - V_2)^2
$$

### Heat Loss for Opposite-Polarity Connections

If the capacitors are connected with opposite polarity ($+$ to $-$), replacing $V_2$ with $-V_2$ gives:

$$
\Delta H = \frac{1}{2} \left( \frac{C_1 C_2}{C_1 + C_2} \right) (V_1 + V_2)^2
$$

Because $(V_1 + V_2)^2$ is larger than $(V_1 - V_2)^2$ (for nonzero $V_1, V_2$ of the same sign), connecting capacitors with opposite polarity produces significantly more heat! Notice also that $\Delta H = 0$ if and only if $V_1 = V_2$ (for same-polarity connections), because no charge flows when there is no initial potential difference.

---

## Progressive Worked Examples

### Example 1: Two Spherical Conductors in Contact

Two charged metal spheres of radii $R$ and $2R$ are temporarily placed in contact and then separated. At the surface of each, which sphere has the greater value for: (a) charge, (b) surface charge density, (c) potential, and (d) electric field?

**Idea / Strategy:** When two spheres touch, they reach a common potential. Express the capacitance of each sphere as $C = 4\pi\varepsilon_0 R$, then compute the ratio of each quantity using $R_1 = R$ and $R_2 = 2R$.

**Step 1: Charge ratio**
In charge sharing, charge divides in proportion to capacitance:

$$
\frac{q_1}{q_2} = \frac{C_1}{C_2} = \frac{R_1}{R_2} = \frac{R}{2R} = \frac{1}{2}
$$

Since $q_2 = 2 q_1$, the **larger sphere** (radius $2R$) has the greater charge.

**Step 2: Surface charge density ratio**
Surface charge density is $\sigma = \frac{q}{4\pi R^2}$, so:

$$
\frac{\sigma_1}{\sigma_2} = \frac{q_1}{q_2} \left(\frac{R_2}{R_1}\right)^2 = \frac{1}{2} \left(\frac{2R}{R}\right)^2 = \frac{1}{2} \times 4 = 2
$$

Since $\sigma_1 = 2 \sigma_2$, the **smaller sphere** (radius $R$) has the greater surface charge density.

**Step 3: Potential ratio**
For a spherical conductor, $V_s = \frac{q}{4\pi\varepsilon_0 R}$, so:

$$
\frac{V_1}{V_2} = \frac{q_1}{q_2} \times \frac{R_2}{R_1} = \frac{1}{2} \times \frac{2R}{R} = 1
$$

Both spheres have the **same potential**.

**Step 4: Electric field ratio**
For a spherical conductor, $E_s = \frac{q}{4\pi\varepsilon_0 R^2}$, so:

$$
\frac{E_1}{E_2} = \frac{q_1}{q_2} \left(\frac{R_2}{R_1}\right)^2 = \frac{1}{2} \left(\frac{2R}{R}\right)^2 = 2
$$

The **smaller sphere** (radius $R$) has the greater surface electric field.

---

### Example 2: Ratio of Charges After Connecting Two Conductors

Two conductors having capacitances $2\,\mu\text{F}$ and $5\,\mu\text{F}$ and potentials $2\,\text{V}$ and $10\,\text{V}$ respectively are connected by a conducting wire. Calculate the ratio of their charges after connecting.

**Idea / Strategy:** Once connected by a wire, both conductors reach the same common potential $V$. Their final charges are $Q_1' = C_1 V$ and $Q_2' = C_2 V$, so $V$ cancels directly in the ratio.

**Step 1: Write the final charge expressions**

$$
Q_1' = C_1 V, \qquad Q_2' = C_2 V
$$

**Step 2: Take the ratio**

$$
\frac{Q_1'}{Q_2'} = \frac{C_1 V}{C_2 V} = \frac{C_1}{C_2} = \frac{2 \times 10^{-6}\,\text{F}}{5 \times 10^{-6}\,\text{F}} = \frac{2}{5}
$$

The ratio of their final charges is $2 : 5$.

---

### Example 3: Two Capacitors Connected with Same Polarity

A $2\,\mu\text{F}$ capacitor (plates $A$ and $B$) is charged to $20\,\text{V}$ (with $A$ positive), and a $3\,\mu\text{F}$ capacitor (plates $C$ and $D$) is charged to $10\,\text{V}$ (with $C$ positive). Now $A$ is connected to $C$ and $B$ is connected to $D$. Find the common potential, final charges on each capacitor, and the heat produced in the wires.

**Idea / Strategy:** Since positive is connected to positive and negative to negative, this is a same-polarity connection. Both $V_1$ and $V_2$ are positive. We can find the common potential first, then the final charges, and finally compute $\Delta H = U_i - U_f$.

**Step 1: Find the initial charges**

$$
Q_1 = C_1 V_1 = (2\,\mu\text{F})(20\,\text{V}) = 40\,\mu\text{C}
$$

$$
Q_2 = C_2 V_2 = (3\,\mu\text{F})(10\,\text{V}) = 30\,\mu\text{C}
$$

**Step 2: Find the common potential $V$**

$$
V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \frac{40\,\mu\text{C} + 30\,\mu\text{C}}{2\,\mu\text{F} + 3\,\mu\text{F}} = \frac{70}{5} = 14\,\text{V}
$$

**Step 3: Find the final charges**

$$
Q_1' = C_1 V = (2\,\mu\text{F})(14\,\text{V}) = 28\,\mu\text{C}
$$

$$
Q_2' = C_2 V = (3\,\mu\text{F})(14\,\text{V}) = 42\,\mu\text{C}
$$

(Check: $28\,\mu\text{C} + 42\,\mu\text{C} = 70\,\mu\text{C}$, which equals the initial total charge!)

**Step 4: Find the heat produced**

$$
\Delta H = U_i - U_f = \frac{1}{2} C_1 V_1^2 + \frac{1}{2} C_2 V_2^2 - \frac{1}{2} (C_1 + C_2) V^2
$$

$$
\Delta H = \frac{1}{2}(2)(20)^2 + \frac{1}{2}(3)(10)^2 - \frac{1}{2}(5)(14)^2
$$

$$
\Delta H = 400 + 150 - 490 = 550 - 490 = 60\,\mu\text{J}
$$

(Using the direct formula gives the same result: $\Delta H = \frac{1}{2}\left(\frac{2 \times 3}{2 + 3}\right)(20 - 10)^2 = \frac{1}{2}(1.2)(100) = 60\,\mu\text{J}$.)

---

### Example 4: Same Two Capacitors Connected with Opposite Polarity

Repeat Example 3 if plate $A$ ($+40\,\mu\text{C}$) is connected to plate $D$ ($-30\,\mu\text{C}$) and plate $B$ ($-40\,\mu\text{C}$) is connected to plate $C$ ($+30\,\mu\text{C}$).

**Idea / Strategy:** Because opposite-polarity plates are joined together, the net charge on the $(A, D)$ island is $Q_1 - Q_2$. We take $V_2 = -10\,\text{V}$ in the general formula (or use $V = \frac{C_1 V_1 - C_2 V_2}{C_1 + C_2}$), then compute the final charges and heat produced.

**Step 1: Find the common potential $V$**
Let the potential of $B$ and $C$ be $0$ and the common potential of $A$ and $D$ be $V$. By conservation of charge:

$$
(2V + 3V)\,\mu\text{C} = 40\,\mu\text{C} - 30\,\mu\text{C} = 10\,\mu\text{C}
$$

$$
5V = 10 \implies V = 2\,\text{V}
$$

**Step 2: Find the final charges**

$$
Q_1' = C_1 V = (2\,\mu\text{F})(2\,\text{V}) = 4\,\mu\text{C}
$$

$$
Q_2' = C_2 V = (3\,\mu\text{F})(2\,\text{V}) = 6\,\mu\text{C}
$$

Notice that $4\,\mu\text{C}$ stays on $A$ and $6\,\mu\text{C}$ stays on $D$ (so $A$ and $D$ together hold $10\,\mu\text{C}$).

**Step 3: Find the heat produced**
The initial energy is still $U_i = 400 + 150 = 550\,\mu\text{J}$. The final energy is $U_f = \frac{1}{2}(5)(2)^2 = 10\,\mu\text{J}$.

$$
\Delta H = U_i - U_f = 550\,\mu\text{J} - 10\,\mu\text{J} = 540\,\mu\text{J}
$$

(Check with the opposite-polarity formula: $\Delta H = \frac{1}{2}\left(\frac{2 \times 3}{2 + 3}\right)(20 + 10)^2 = \frac{1}{2}(1.2)(900) = 540\,\mu\text{J}$.)

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Common potential (general) | $V = \frac{Q_1 + Q_2}{C_1 + C_2} = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$ | Final equal potential in volts ($\text{V}$); use signed $Q, V$ |
| Common potential (opposite polarity) | $V = \frac{C_1 V_1 - C_2 V_2}{C_1 + C_2}$ | Final potential when $+$ is joined to $-$ ($\text{V}$) |
| Final charges | $Q_1' = \frac{C_1 (Q_1 + Q_2)}{C_1 + C_2}, \quad Q_2' = \frac{C_2 (Q_1 + Q_2)}{C_1 + C_2}$ | Redistributed charges in coulombs ($\text{C}$ or $\mu\text{C}$) |
| Spherical conductor ratios | $\frac{q_1}{q_2} = \frac{R_1}{R_2}, \quad \frac{V_1}{V_2} = 1, \quad \frac{\sigma_1}{\sigma_2} = \frac{E_1}{E_2} = \frac{R_2}{R_1}$ | Dimensionless surface ratios after contact |
| Heat loss (same polarity) | $\Delta H = \frac{1}{2} \frac{C_1 C_2}{C_1 + C_2} (V_1 - V_2)^2$ | Energy dissipated as Joule heat ($\text{J}$ or $\mu\text{J}$) |
| Heat loss (opposite polarity) | $\Delta H = \frac{1}{2} \frac{C_1 C_2}{C_1 + C_2} (V_1 + V_2)^2$ | Energy dissipated when $+$ is joined to $-$ ($\text{J}$ or $\mu\text{J}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the sign in opposite-polarity connections:**
   - **Wrong:** Always using $V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$ with positive $V_1, V_2$ and $\Delta H \propto (V_1 - V_2)^2$ even when $+$ is connected to $-$.
   - **Right:** Check which plates are wired together. If $+$ is connected to $-$, one potential must be entered as negative, giving $V = \frac{C_1 V_1 - C_2 V_2}{C_1 + C_2}$ and $\Delta H \propto (V_1 + V_2)^2$.

2. **Assuming energy is conserved during charge redistribution:**
   - **Wrong:** Equating $\frac{1}{2} C_1 V_1^2 + \frac{1}{2} C_2 V_2^2 = \frac{1}{2}(C_1 + C_2)V^2$ to solve for $V$.
   - **Right:** Only **charge** is conserved ($Q_1 + Q_2 = Q_1' + Q_2'$). Energy is always lost as Joule heating in the connecting wires whenever $V_1 \neq V_2$ (or whenever opposite plates are joined).

3. **Thinking the larger sphere has the stronger surface electric field:**
   - **Wrong:** Reasoning that since the larger sphere gets more charge ($q \propto R$), its surface charge density and electric field must also be larger.
   - **Right:** While $q \propto R$, surface area grows as $R^2$, so $\sigma = \frac{q}{4\pi R^2} \propto \frac{1}{R}$ and $E_s \propto \frac{1}{R}$. The **smaller** sphere always has the higher surface charge density and stronger surface electric field.

4. **Using $\frac{1}{2}(C_1 + C_2)V^2$ without checking if a battery is still connected:**
   - **Wrong:** Applying the isolated charge-sharing formulas when one of the capacitors remains connected to a constant-voltage battery.
   - **Right:** The formulas $V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$ and $\Delta H = \frac{1}{2}\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$ apply strictly when **no battery** is in the loop during redistribution.

---

## Quick Check (Try It Yourself)

**Question 1:** Two isolated conducting spheres of radii $3\,\text{cm}$ and $6\,\text{cm}$ are charged, brought into contact, and then separated. What is the ratio of the electric field at the surface of the $3\,\text{cm}$ sphere to that at the surface of the $6\,\text{cm}$ sphere?

<details>
<summary>Show Answer & Explanation</summary>

The ratio is $2 : 1$.

After contact, both spheres are at the same potential, so the surface electric field is inversely proportional to the radius:

$$\frac{E_1}{E_2} = \frac{R_2}{R_1} = \frac{6\,\text{cm}}{3\,\text{cm}} = 2$$

</details>

**Question 2:** A $4\,\mu\text{F}$ capacitor charged to $30\,\text{V}$ is connected in parallel with an uncharged $2\,\mu\text{F}$ capacitor. Find the common potential $V$ and the heat dissipated in the wires.

<details>
<summary>Show Answer & Explanation</summary>

The common potential is $20\,\text{V}$ and the heat dissipated is $600\,\mu\text{J}$.

Here $C_1 = 4\,\mu\text{F}$, $V_1 = 30\,\text{V}$, $C_2 = 2\,\mu\text{F}$, and $V_2 = 0\,\text{V}$.

$$V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \frac{4(30) + 2(0)}{4 + 2} = \frac{120}{6} = 20\,\text{V}$$

$$\Delta H = \frac{1}{2} \left(\frac{C_1 C_2}{C_1 + C_2}\right) (V_1 - V_2)^2 = \frac{1}{2} \left(\frac{4 \times 2}{4 + 2}\right) (30 - 0)^2 = \frac{1}{2} \left(\frac{8}{6}\right) (900) = 600\,\mu\text{J}$$

</details>

**Question 3:** Two capacitors of capacitances $2\,\mu\text{F}$ and $6\,\mu\text{F}$ are charged to $10\,\text{V}$ and $20\,\text{V}$ respectively, and then connected with plates of **opposite** polarity joined together. What is the magnitude of the common potential $V$?

<details>
<summary>Show Answer & Explanation</summary>

The magnitude of the common potential is $12.5\,\text{V}$.

Using the opposite-polarity formula with $C_1 = 2\,\mu\text{F}$, $V_1 = 10\,\text{V}$, $C_2 = 6\,\mu\text{F}$, and $V_2 = 20\,\text{V}$:

$$V = \frac{C_1 V_1 - C_2 V_2}{C_1 + C_2} = \frac{2(10) - 6(20)}{2 + 6} = \frac{20 - 120}{8} = \frac{-100}{8} = -12.5\,\text{V}$$

Taking the magnitude gives $|V| = 12.5\,\text{V}$ (the polarity of the second capacitor dominates).

</details>

