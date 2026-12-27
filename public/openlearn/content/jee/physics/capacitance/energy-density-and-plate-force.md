## Introduction

When you charge a capacitor using a battery, you are not just moving electrons from one plate to another you are packing energy into the space between the plates and creating a real mechanical pull between them. Understanding how much energy a capacitor stores, where that energy lives, and how strongly the oppositely charged plates pull on each other is essential for designing everything from camera flashes and defibrillators to MEMS (micro-electromechanical) sensors and electrostatic balances.

Think of charging a capacitor like **stretching a rubber band** or **compressing a spring**: the very first tiny bit of charge is easy to place because the plates are still neutral, so there is almost no opposition. As more charge accumulates, each new bit of charge must be pushed against a growing voltage just like a spring pushes back harder the further you stretch it. And just as a stretched spring pulls its two ends together, the $+Q$ and $-Q$ plates of a charged capacitor continuously pull toward one another.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic definition of capacitance ($Q = CV$)
- Parallel-plate capacitance in air ($C = \frac{\varepsilon_0 A}{d}$)
- Electric field due to a uniform surface charge sheet ($E = \frac{\sigma}{2\varepsilon_0}$) and between two oppositely charged plates ($E = \frac{\sigma}{\varepsilon_0}$)
- Hooke's law for springs ($F = kx$) and basic integration ($\int q\,dq = \frac{q^2}{2}$)

---

## Electrostatic Energy Stored in a Capacitor

### Intuition: Why Is There a Factor of $\frac{1}{2}$?

Suppose a capacitor has capacitance $C$ and we want to charge it to a final charge $Q$ and final potential difference $V$. If the potential difference were constant at $V$ from start to finish, moving charge $Q$ would take work $QV$. However, the capacitor starts uncharged at $0\ \text{V}$, and its potential rises linearly as $V(q) = \frac{q}{C}$ while charge $q$ builds up from $0$ to $Q$. Because the average potential during charging is $\frac{0 + V}{2} = \frac{V}{2}$, the total work done and hence the stored electrostatic energy is half of $QV$.

### Step-by-Step Derivation

Let us compute the exact work done by an external agent in charging a conductor or capacitor. At an intermediate instant during charging, let the charge on the conductor be $q$ and its potential be $V = \frac{q}{C}$.

### Step 1: Work Done to Add an Infinitesimal Charge $dq$

To bring a small positive charge element $dq$ from infinity (where $V_i = V_\infty = 0$) to the conductor at potential $V_f = V$, the external agent performs infinitesimal work:

$$
dw = dq\,(V_f - V_i) = V\,dq
$$

### Step 2: Integrate from Initial Charge $q_1$ to Final Charge $q_2$

Substituting $V = \frac{q}{C}$ and integrating from $q_1$ to $q_2$:

$$
W = \int_{q_1}^{q_2} \frac{q}{C}\,dq = \frac{1}{C}\left[\frac{q^2}{2}\right]_{q_1}^{q_2} = \frac{q_2^2 - q_1^2}{2C}
$$

Using $q_1 = CV_1$ and $q_2 = CV_2$, the work done to raise the potential difference from $V_1$ to $V_2$ is:

$$
W = \frac{C}{2}(V_2^2 - V_1^2)
$$

### Step 3: Energy Stored from Uncharged State ($0$ to $Q$ or $0$ to $V$)

Setting $V_1 = 0$ and $V_2 = V$ (or $q_1 = 0$ and $q_2 = Q$), and noting that the electrostatic field is conservative so the external agent's work is stored as electrostatic potential energy $U$:

$$
U = \frac{1}{2}CV^2 = \frac{1}{2}QV = \frac{Q^2}{2C}
$$

Notice how all three forms are equivalent via $Q = CV$:
- Use $U = \frac{1}{2}CV^2$ when the capacitor stays connected to a battery (**$V$ is constant**).
- Use $U = \frac{Q^2}{2C}$ when the capacitor is isolated or disconnected from a battery (**$Q$ is constant**).

---

## Energy Density in an Electric Field

![Schematic diagram of a parallel-plate capacitor with plate area A, separation d, charges +Q and -Q, and electric field E](assets/parallel-plate-capacitor.webp)
*Figure: Parallel-plate capacitor of plate area A and separation d carrying charges +Q and -Q with a uniform electric field E in the volume between the plates.*

### Intuition: Where Is the Energy Stored?

We often say energy is "stored in the capacitor," but physically it resides in the **electric field** filling the space between the plates. If we divide the total stored energy $U$ by the volume of the region between the plates, we get the **energy density** $u$ (energy per unit volume).

### Step-by-Step Derivation

Consider a parallel-plate capacitor in air with plate area $A$, plate separation $d$, and surface charge densities $+\sigma$ and $-\sigma$.

### Step 1: Express $U$ in Terms of $\sigma$, $A$, and $d$

The total charge on the positive plate is $Q = \sigma A$, and the capacitance is $C = \frac{\varepsilon_0 A}{d}$. Substituting these into $U = \frac{Q^2}{2C}$:

$$
U = \frac{(\sigma A)^2}{2\left(\frac{\varepsilon_0 A}{d}\right)} = \frac{1}{2}(Ad)\frac{\sigma^2}{\varepsilon_0}
$$

### Step 2: Divide by the Volume Between the Plates

The volume of the uniform electric field region between the plates is $\text{Volume} = A d$. Dividing $U$ by $Ad$ gives the energy density $u$:

$$
u = \frac{U}{\text{Volume}} = \frac{\sigma^2}{2\varepsilon_0}
$$

### Step 3: Express Energy Density in Terms of Electric Field $E$

Between the plates of a parallel-plate capacitor, the electric field is $E = \frac{\sigma}{\varepsilon_0}$, so $\sigma = \varepsilon_0 E$. Substituting this gives:

$$
u = \frac{(\varepsilon_0 E)^2}{2\varepsilon_0} = \frac{1}{2}\varepsilon_0 E^2
$$

**General Result:** Once it is established that a region containing an electric field $E$ has energy $\frac{1}{2}\varepsilon_0 E^2$ per unit volume, this result holds for **any** electric field in vacuum/air whether produced by a parallel-plate capacitor, a spherical conductor, or a point charge.

---

## Attractive Force Between Parallel Plates and Electrostatic Pressure

### Intuition: Why Don't We Multiply $Q$ by the Net Field $E$?

The two plates of a capacitor carry opposite charges ($+Q$ and $-Q$), so they attract each other. A very common mistake is to write $F = Q E_{\text{net}}$, where $E_{\text{net}} = \frac{\sigma}{\varepsilon_0}$ is the total field between the plates. **Why is that wrong?** Because a charge cannot exert a net electrostatic force on itself! The negative plate (charge $-Q$) experiences a force **only** from the electric field produced by the **positive plate**, not from its own field.

### Step-by-Step Derivation

### Step 1: Electric Field Due to One Plate

Treat the positive plate (area $A$, charge $+Q$, surface charge density $\sigma = \frac{Q}{A}$) as a large uniformly charged sheet. The magnitude of the electric field produced by this single plate is:

![Electric field lines pointing outward perpendicularly on both sides of a positively charged flat sheet](assets/charged-sheet-electric-field.webp)
*Figure: Uniformly charged positive sheet with electric field lines pointing perpendicularly away on both sides.*

$$
E_{\text{one plate}} = \frac{\sigma}{2\varepsilon_0} = \frac{Q}{2\varepsilon_0 A}
$$

### Step 2: Force on the Other Plate

The negative plate carries charge $-Q$ and sits in the field $E_{\text{one plate}}$ created by the positive plate. The magnitude of the attractive force between the plates is:

$$
F = Q \times E_{\text{one plate}} = Q\left(\frac{Q}{2\varepsilon_0 A}\right) = \frac{Q^2}{2\varepsilon_0 A}
$$

### Step 3: Force in Terms of the Net Field $E$ Between the Plates

Since the net electric field between the two plates is $E = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}$, we have $Q = \varepsilon_0 A E$. Substituting this into the force formula yields:

$$
F = \frac{(\varepsilon_0 A E)^2}{2\varepsilon_0 A} = \frac{1}{2}\varepsilon_0 A E^2
$$

### Step 4: Electrostatic Pressure (Force per Unit Area)

Dividing the attractive force $F$ by the plate area $A$ gives the **electrostatic pressure** $p$ (force per unit area) pulling each plate inward:

$$
p = \frac{F}{A} = \frac{1}{2}\varepsilon_0 E^2 = \frac{\sigma^2}{2\varepsilon_0} = u
$$

Notice the remarkable identity: **electrostatic pressure equals electrostatic energy density** ($p = u = \frac{1}{2}\varepsilon_0 E^2$). Both have the same numerical value and equivalent SI units ($\text{N/m}^2 = \text{J/m}^3$).

### Strategy Flowchart: Battery Connected vs. Disconnected

When solving work and force problems where plate separation changes, always check whether the battery stays connected or is disconnected first:

```mermaid
flowchart TD
    A["Plate separation changes"] --> B{"Is the battery connected?"}
    B -- "Yes (V = constant)" --> C["Use U = (1/2) C V^2"]
    C --> D["C changes as 1/d; Q = CV changes"]
    D --> E["F = (1/2) epsilon_0 A (V/d)^2"]
    B -- "No (Q = constant)" --> F["Use U = Q^2 / (2C)"]
    F --> G["C changes as 1/d; V = Q/C changes"]
    G --> H["F = Q^2 / (2 epsilon_0 A) is constant!"]
```

---

## Worked Examples

### Example 1: Energy Stored in a Charged Capacitor

A capacitor of capacitance $\frac{1}{3}\ \mu\text{F}$ is connected to a battery of $300\ \text{V}$ and charged. Find the energy stored in the capacitor.

**Idea / Strategy:** Both capacitance $C$ and potential difference $V$ are given directly, so use $U = \frac{1}{2}CV^2$ after converting $\mu\text{F}$ to farads.

**Step 1: List the given quantities in SI units.**

$$
C = \frac{1}{3}\ \mu\text{F} = \frac{1}{3} \times 10^{-6}\ \text{F}, \qquad V = 300\ \text{V}
$$

**Step 2: Substitute into the energy formula.**

$$
U = \frac{1}{2}CV^2 = \frac{1}{2}\left(\frac{1}{3} \times 10^{-6}\right)(300)^2
$$

$$
U = \frac{1}{6} \times 10^{-6} \times 90000 = 1.5 \times 10^{-2}\ \text{J}
$$

---

### Example 2: Work Done Increasing Potential Difference

The work done against electric forces in increasing the potential difference of a capacitor from $20\ \text{V}$ to $40\ \text{V}$ is $W$. What will be the work done in increasing its potential difference from $40\ \text{V}$ to $50\ \text{V}$?

**Idea / Strategy:** Work done against electric forces equals the change in stored potential energy, $W = U_f - U_i = \frac{1}{2}C(V_f^2 - V_i^2)$. Write $W$ and $W_1$ in terms of $C$ and take their ratio.

**Step 1: Express $W$ for the voltage increase from $20\ \text{V}$ to $40\ \text{V}$.**

$$
W = U_f - U_i = \frac{1}{2}C(40^2 - 20^2) = \frac{1}{2}C(1600 - 400) = 600C
$$

**Step 2: Express $W_1$ for the voltage increase from $40\ \text{V}$ to $50\ \text{V}$.**

$$
W_1 = \frac{1}{2}C(50^2 - 40^2) = \frac{1}{2}C(2500 - 1600) = \frac{900}{2}C = 450C
$$

**Step 3: Express $W_1$ in terms of $W$.**

From Step 1, $C = \frac{W}{600}$. Substituting this into $W_1$:

$$
W_1 = \frac{900}{2} \times \frac{W}{600} = \frac{3}{4}W
$$

---

### Example 3: Work Done Doubling Plate Separation (Battery Disconnected)

The plate separation in a parallel-plate capacitor is $d$ and the plate area is $A$. If it is charged to $V$ volts and the battery is then disconnected, find the work done in increasing the plate separation to $2d$.

**Idea / Strategy:** Because the battery is disconnected, the charge $Q$ on the plates remains constant during the process. Compute the work done as the difference between the final and initial potential energies using $U = \frac{Q^2}{2C}$.

**Step 1: Find the constant charge $Q$ and initial/final capacitances.**

$$
C_0 = \frac{\varepsilon_0 A}{d}, \qquad C' = \frac{\varepsilon_0 A}{2d}, \qquad Q = C_0 V = \frac{\varepsilon_0 A V}{d}
$$

**Step 2: Compute the work done as $U_f - U_i$.**

$$
W = \frac{Q^2}{2C'} - \frac{Q^2}{2C_0} = \frac{Q^2}{2}\left(\frac{1}{C'} - \frac{1}{C_0}\right)
$$

**Step 3: Substitute $C_0$, $C'$, and $Q$.**

$$
W = \frac{1}{2}\left(\frac{\varepsilon_0 A V}{d}\right)^2\left(\frac{2d}{\varepsilon_0 A} - \frac{d}{\varepsilon_0 A}\right) = \frac{1}{2}\left(\frac{\varepsilon_0^2 A^2 V^2}{d^2}\right)\left(\frac{d}{\varepsilon_0 A}\right) = \frac{\varepsilon_0 A V^2}{2d}
$$

---

### Example 4: Equilibrium Extension of a Spring-Connected Plate

Plate $A$ of a parallel air-filled capacitor is connected to a non-conducting spring having force constant $k$, and plate $B$ is fixed. If a charge $+q$ is placed on plate $A$ and charge $-q$ on plate $B$, find the extension in the spring in equilibrium. Assume the area of each plate is $A$.

**Idea / Strategy:** At equilibrium, the attractive electrostatic force pulling plate $A$ toward plate $B$ is balanced by the restoring force of the stretched spring.

**Step 1: Write the magnitudes of the electrostatic attraction and spring force.**

$$
F_{\text{attraction}} = \frac{q^2}{2\varepsilon_0 A}, \qquad F_{\text{spring}} = kx
$$

**Step 2: Equate the two forces for equilibrium and solve for $x$.**

$$
kx = \frac{q^2}{2\varepsilon_0 A} \implies x = \frac{q^2}{2k\varepsilon_0 A}
$$

---

### Example 5: Balance-Pan Mass Countering Plate Attraction

The lower plate of a parallel-plate capacitor is supported on a rigid rod, and the upper plate is suspended from one end of a balance. The two plates are joined together by a thin wire and subsequently disconnected, and the balance is counterpoised. Now a voltage $V = 5000\ \text{V}$ is applied between the plates. The distance between the plates is $d = 5\ \text{mm}$ and the area of each plate is $A = 100\ \text{cm}^2$. Find the additional mass placed on the balance pan to maintain balance. (All elements other than the plates are massless and non-conducting; take $g = 10\ \text{m/s}^2$ and $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{F/m}$.)

**Idea / Strategy:** The additional weight $mg$ on the balance pan must equal the downward attractive electrostatic force between the plates. Since $V$ is given, express $Q = CV$ in the force formula.

**Step 1: Equate the additional weight to the attractive force.**

$$
mg = \frac{Q^2}{2\varepsilon_0 A} = \frac{C^2 V^2}{2\varepsilon_0 A}
$$

Using $C = \frac{\varepsilon_0 A}{d}$:

$$
mg = \frac{\left(\frac{\varepsilon_0 A}{d}\right)^2 V^2}{2\varepsilon_0 A} = \frac{\varepsilon_0 A V^2}{2d^2}
$$

**Step 2: Solve for $m$ and substitute SI values.**

$$
A = 100\ \text{cm}^2 = 100 \times 10^{-4}\ \text{m}^2, \qquad d = 5\ \text{mm} = 5 \times 10^{-3}\ \text{m}, \qquad V = 5000\ \text{V}
$$

$$
m = \frac{\varepsilon_0 A V^2}{2d^2 g} = \frac{8.85 \times 10^{-12} \times 100 \times 10^{-4} \times (5000)^2}{2 \times (5 \times 10^{-3})^2 \times 10}
$$

$$
m = \frac{8.85 \times 10^{-12} \times 10^{-2} \times 2.5 \times 10^7}{2 \times 2.5 \times 10^{-5} \times 10} = 4.425 \times 10^{-3}\ \text{kg} = 4.425\ \text{g}
$$

---

### Example 6: Spring-Plate Equilibrium Connected to a Battery

One plate of a parallel-plate capacitor is fixed and the other is connected to a spring. The area of both plates is $A$. When the capacitor was uncharged, the spring was unstretched and the distance between the plates was $d$. When connected to a battery of emf $E$, the separation between the plates in steady state (equilibrium) becomes $0.8d$. Find the approximate force constant $K$ of the spring.

**Idea / Strategy:** Because the battery keeps the potential difference constant at $E$, the capacitance at the new equilibrium separation $0.8d$ increases to $C' = \frac{\varepsilon_0 A}{0.8d}$, which determines the equilibrium charge $Q = C'E$. Equate the electrostatic attraction at separation $0.8d$ to the spring force for compression $x = d - 0.8d = 0.2d$.

**Step 1: Find the equilibrium charge $Q$ on the plates.**

At steady state, the plate separation is $0.8d$, so:

$$
C' = \frac{\varepsilon_0 A}{0.8d}, \qquad Q = C' E = \frac{\varepsilon_0 A E}{0.8d}
$$

**Step 2: Equate the electrostatic force to the spring restoring force.**

The spring is compressed by $x = d - 0.8d = 0.2d$. In equilibrium:

$$
\frac{Q^2}{2\varepsilon_0 A} = K(0.2d)
$$

**Step 3: Substitute $Q$ and solve for $K$.**

$$
\frac{\left(\frac{\varepsilon_0 A E}{0.8d}\right)^2}{2\varepsilon_0 A} = 0.2 K d
$$

$$
\frac{\varepsilon_0 A E^2}{2 \times 0.64\, d^2} = 0.2 K d
$$

$$
K = \frac{\varepsilon_0 A E^2}{2 \times 0.64 \times 0.2\, d^3} = \frac{\varepsilon_0 A E^2}{0.256\, d^3} \approx \frac{3.9\,\varepsilon_0 A E^2}{d^3}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Electrostatic Energy Stored** | $U = \frac{1}{2}CV^2 = \frac{1}{2}QV = \frac{Q^2}{2C}$ | Total energy stored in capacitor ($\text{J}$) |
| **Work to Change Potential** | $W = \frac{C}{2}(V_2^2 - V_1^2)$ | External work to change PD from $V_1$ to $V_2$ ($\text{J}$) |
| **Energy Density** | $u = \frac{U}{\text{Volume}} = \frac{\sigma^2}{2\varepsilon_0} = \frac{1}{2}\varepsilon_0 E^2$ | Energy per unit volume in any electric field ($\text{J/m}^3$) |
| **Field Due to One Plate** | $E_{\text{one plate}} = \frac{\sigma}{2\varepsilon_0} = \frac{Q}{2\varepsilon_0 A}$ | Field acting on the opposite plate ($\text{V/m}$ or $\text{N/C}$) |
| **Attractive Force Between Plates** | $F = \frac{Q^2}{2\varepsilon_0 A} = \frac{1}{2}\varepsilon_0 A E^2$ | Magnitude of force pulling plates together ($\text{N}$) |
| **Electrostatic Pressure** | $p = \frac{F}{A} = u = \frac{1}{2}\varepsilon_0 E^2$ | Force per unit area on each plate ($\text{N/m}^2$ or $\text{Pa}$) |

---

## Common Mistakes and JEE Traps

1. **Using the net field $E$ instead of one plate's field $\frac{E}{2}$ for plate force:**
   - **Wrong:** Writing $F = QE = Q\left(\frac{\sigma}{\varepsilon_0}\right) = \frac{Q^2}{\varepsilon_0 A}$ (off by a factor of $2$!).
   - **Right:** A plate cannot exert force on itself. Use the field due to *only* the other plate: $E_{\text{one plate}} = \frac{\sigma}{2\varepsilon_0}$, giving $F = \frac{Q^2}{2\varepsilon_0 A} = \frac{1}{2}\varepsilon_0 A E^2$.

2. **Forgetting whether $Q$ or $V$ is constant when plates move:**
   - **Wrong:** Always using $U = \frac{1}{2}CV^2$ even when the battery is disconnected.
   - **Right:** If the battery is **disconnected**, $Q$ is constant, so $F = \frac{Q^2}{2\varepsilon_0 A}$ stays constant as separation changes and $U = \frac{Q^2}{2C}$ *increases* when plates are pulled apart. If the battery stays **connected**, $V$ is constant, so $E = \frac{V}{d}$ and $F$ *decrease* as $d$ increases.

3. **Evaluating $Q$ at the initial separation $d$ instead of the equilibrium separation in spring problems:**
   - **Wrong:** In Example 6, using $Q = \frac{\varepsilon_0 A E}{d}$ instead of $\frac{\varepsilon_0 A E}{0.8d}$.
   - **Right:** When connected to a battery, charge flows onto the plates as they move closer, so at equilibrium you must compute $Q$ using the *final* capacitance $C' = \frac{\varepsilon_0 A}{0.8d}$.

4. **Confusing work done from $0 \to V$ with work done from $V_1 \to V_2$:**
   - **Wrong:** Thinking increasing voltage from $40\ \text{V}$ to $50\ \text{V}$ takes $\frac{1}{2}C(50 - 40)^2$.
   - **Right:** Energy scales as $V^2$, so $\Delta U = \frac{1}{2}C(V_2^2 - V_1^2)$, never $\frac{1}{2}C(V_2 - V_1)^2$.

---

## Quick Check (Try It Yourself)

**Question 1:** A $4\ \mu\text{F}$ capacitor is charged to a potential difference of $100\ \text{V}$. Calculate the electrostatic energy stored in it.

<details>
<summary>Show Answer & Explanation</summary>

Using $U = \frac{1}{2}CV^2$ with $C = 4 \times 10^{-6}\ \text{F}$ and $V = 100\ \text{V}$:

$$U = \frac{1}{2}(4 \times 10^{-6})(100)^2 = 2 \times 10^{-6} \times 10^4 = 2 \times 10^{-2}\ \text{J} = 20\ \text{mJ}$$

</details>

**Question 2:** The uniform electric field between the plates of an air-filled parallel-plate capacitor is $2 \times 10^4\ \text{V/m}$. Find the energy density in the region between the plates. (Take $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{F/m}$.)

<details>
<summary>Show Answer & Explanation</summary>

The energy density in an electric field $E$ is $u = \frac{1}{2}\varepsilon_0 E^2$:

$$u = \frac{1}{2}(8.85 \times 10^{-12})(2 \times 10^4)^2 = \frac{1}{2}(8.85 \times 10^{-12})(4 \times 10^8) = 1.77 \times 10^{-3}\ \text{J/m}^3$$

</details>

**Question 3:** A parallel-plate capacitor of plate area $A$ and separation $d$ is charged to potential $V$, and the battery is then disconnected. Find the work done by an external agent in increasing the plate separation from $d$ to $3d$.

<details>
<summary>Show Answer & Explanation</summary>

Since the battery is disconnected, the charge $Q = C_i V = \frac{\varepsilon_0 A V}{d}$ remains constant. The initial and final capacitances are $C_i = \frac{\varepsilon_0 A}{d}$ and $C_f = \frac{\varepsilon_0 A}{3d}$.

$$W = U_f - U_i = \frac{Q^2}{2}\left(\frac{1}{C_f} - \frac{1}{C_i}\right) = \frac{1}{2}\left(\frac{\varepsilon_0 A V}{d}\right)^2\left(\frac{3d}{\varepsilon_0 A} - \frac{d}{\varepsilon_0 A}\right) = \frac{\varepsilon_0 A V^2}{d}$$

</details>

