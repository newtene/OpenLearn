## Introduction

Imagine sliding a sheet of plastic between the metal plates of a charged parallel-plate capacitor. Even though the plastic is an insulator and carries no free charges of its own, its presence dramatically alters the capacitor's ability to store energy, changes the electric field or voltage across the plates, and can even pull the plastic sheet inward like a magnet pulling on iron.

Why does this happen? Inside a dielectric (an insulating material), microscopic charges shift slightly in response to an electric field, creating aligned electric dipoles. This polarization opposes the original field and increases the capacitance by a factor $K$ (the dielectric constant, also written $k$ or $\varepsilon_r$). However, what happens to the charge, voltage, electric field, and stored energy depends critically on **whether the battery is still connected or has been disconnected** before you slide the slab in.

Think of it like a water tank connected to a municipal water main versus an isolated water tank:
- **Battery connected (constant potential difference $V$):** Like a tank connected to a pressurized main, the voltage stays fixed while the battery supplies extra charge as the capacitance increases.
- **Battery disconnected (constant charge $Q$):** Like a sealed tank with a fixed amount of water, the charge has nowhere to go, so increasing the capacitance forces the voltage and electric field to drop.

**Prerequisites:** Before starting this lesson, you should be comfortable with parallel-plate capacitance ($C = \frac{\varepsilon_0 A}{d}$), the relation $Q = CV$, electric field between parallel plates ($E = \frac{\sigma}{\varepsilon_0} = \frac{V}{d}$), and electrostatic energy stored in a capacitor ($U = \frac{1}{2}CV^2 = \frac{Q^2}{2C}$).

```mermaid
flowchart TD
    A["Dielectric Slab Inserted into Charged Capacitor"] --> B{"Is the battery still connected?"}
    B -->|"Yes: Constant V"| C["Case 1: V stays constant"]
    B -->|"No: Isolated plates"| D["Case 2: Q stays constant"]
    C --> C1["Capacitance increases: C' = KC"]
    C1 --> C2["Battery supplies extra charge: Q' = KCV"]
    C2 --> C3["Field unchanged: E' = E = V/d"]
    D --> D1["Capacitance increases: C' = kC"]
    D1 --> D2["Charge unchanged: Q' = Q"]
    D2 --> D3["Field and voltage drop: E' = E/k, V' = V/k"]
```

---

## Dielectric Insertion Cases: Constant Voltage vs. Constant Charge

When a dielectric slab of dielectric constant $K$ completely fills the space between the plates of a parallel-plate capacitor (plate area $A$, separation $d$), the capacitance always increases by a factor $K$:

$$
C' = \frac{K \varepsilon_0 A}{d} = KC
$$

To understand how every other electrical quantity responds, we analyze the two standard experimental setups separately.

### Case 1: Constant Potential Difference (Battery Connected)

In this setup, a parallel-plate capacitor of initial capacitance $C$ is connected to a voltage source of emf $V$, giving it an initial steady-state charge $q = CV$. Because the battery remains connected while the dielectric slab of constant $K$ is inserted, the potential difference across the capacitor plates cannot change: $V' = V$.

Because the voltage $V$ across the same plate separation $d$ is unchanged, the electric field inside the capacitor also remains unchanged:

$$
E' = \frac{V}{d} = E
$$

Inside the dielectric, the net electric field is $E' = \frac{\sigma'}{K\varepsilon_0}$, whereas before insertion it was $E = \frac{\sigma}{\varepsilon_0}$. Equating the two expressions for the electric field gives the new free surface charge density $\sigma'$ on the plates:

$$
\frac{\sigma'}{K\varepsilon_0} = \frac{\sigma}{\varepsilon_0} \implies \sigma' = K\sigma
$$

Correspondingly, the total free charge on the plates increases by a factor $K$:

$$
Q' = C'V = KCV = KQ
$$

Because the plate charge grows from $CV$ to $KCV$, an additional amount of charge must flow from the battery onto the capacitor plates:

$$
\Delta Q = Q' - Q = CV(K - 1)
$$

As this charge $\Delta Q$ passes through the battery of constant emf $V$, the battery performs work:

$$
W_{\text{batt}} = (\Delta Q) V = CV^2(K - 1)
$$

Meanwhile, the electrostatic potential energy stored in the capacitor increases from $U = \frac{1}{2}CV^2$ to:

$$
U' = \frac{1}{2}C'V^2 = \frac{1}{2}KCV^2 = KU
$$

Notice something interesting here: the change in stored energy is $\Delta U = U' - U = \frac{1}{2}CV^2(K - 1)$, which is only **half** of the work done by the battery! Where does the rest of the energy go? By energy conservation for the circuit during the dielectric insertion process:

$$
W_{\text{batt}} + W_{\text{ext}} = \Delta U + \text{Heat}
$$

If the dielectric is inserted slowly and the circuit has negligible resistance, then $\text{Heat} \approx 0$. Solving for the work done by the external agent $W_{\text{ext}}$ gives:

$$
W_{\text{ext}} = \Delta U - W_{\text{batt}} = \frac{1}{2}CV^2(K - 1) - CV^2(K - 1) = -\frac{1}{2}CV^2(K - 1)
$$

The negative sign means the external agent does negative work the capacitor pulls the dielectric inward, so you have to hold it back to insert it slowly!

### Case 2: Constant Charge (Battery Disconnected)

In this setup, the parallel-plate capacitor of initial capacitance $C = \frac{\varepsilon_0 A}{d}$ is first charged to a charge $Q$ and then **disconnected** from the voltage source. Because the plates are isolated and not connected to any circuit, the free charge on the plates has no path to leave or enter, so it remains constant during dielectric insertion:

$$
Q' = Q
$$

Since the plate area $A$ is unchanged, the free surface charge density also stays the same ($\sigma' = \sigma$). However, the dielectric becomes polarized, inducing bound charges on its surfaces that oppose the original electric field. Using $k$ for the dielectric constant, the new capacitance is:

$$
C' = kC
$$

Because $Q$ is fixed and $C$ increases by $k$, the potential difference across the plates must decrease by a factor $k$:

$$
V' = \frac{Q}{C'} = \frac{Q}{kC} = \frac{V}{k}
$$

Since $E = \frac{V}{d}$ and $d$ is unchanged, the electric field between the plates also drops by a factor $k$:

$$
E' = \frac{V'}{d} = \frac{E}{k}
$$

Finally, using $U = \frac{Q^2}{2C}$, the stored electrostatic energy decreases by a factor $k$:

$$
U' = \frac{Q^2}{2C'} = \frac{Q^2}{2kC} = \frac{U}{k}
$$

Why did the stored energy decrease? Because the capacitor pulls the dielectric slab inward, doing positive work on the slab (or negative work is done by an external agent holding it back), reducing the system's internal electrostatic energy.

### Side-by-Side Comparison of Parameters

The table below summarizes how every parameter changes after full dielectric insertion in both cases (using $K$ in Case 1 and $k$ in Case 2).

| Parameter | Before Insertion | Case 1: Battery Connected ($V$ constant) | Case 2: Battery Disconnected ($Q$ constant) |
| :--- | :--- | :--- | :--- |
| Capacitance | $C = \frac{\varepsilon_0 A}{d}$ | $C' = KC$ | $C' = kC$ |
| Charge on plates | $Q = CV$ | $Q' = KCV$ | $Q' = Q$ |
| Surface charge density | $\sigma = \frac{Q}{A}$ | $\sigma' = K\sigma$ | $\sigma' = \sigma$ |
| Electric field | $E = \frac{V}{d} = \frac{\sigma}{\varepsilon_0}$ | $E' = E = \frac{V}{d}$ | $E' = \frac{E}{k}$ |
| Potential difference | $V = Ed$ | $V' = V$ | $V' = \frac{V}{k}$ |
| Stored energy | $U = \frac{1}{2}CV^2 = \frac{Q^2}{2C}$ | $U' = \frac{1}{2}KCV^2 = KU$ | $U' = \frac{U}{k}$ |

---

## Force on a Dielectric Slab in a Charged Capacitor

Why does a charged capacitor pull a partially inserted dielectric slab inward? Think about the electric field near the edges of the plates: while the field deep inside the plates is uniform and perpendicular to the plates, the fringing field at the edges curves outward and is non-uniform. This non-uniform edge field pulls on the induced dipoles of the dielectric, drawing the slab into the region between the plates.

![Parallel-plate capacitor partially filled with a dielectric and its equivalent circuit](assets/partial-dielectric-equivalent-circuit.webp)
*Figure: Diagram of a parallel-plate capacitor with plate area A and separation d partially filled with a dielectric of relative permittivity epsilon_r alongside its equivalent circuit of capacitors C_1 and C_2.*

![Electric field lines between oppositely charged parallel plates showing curved fringing fields at the edges](assets/capacitor-fringing-field.webp)
*Figure: Electric field-line plot for two oppositely charged parallel plates showing the uniform field inside and the curved non-uniform fringing field at the edges that pulls on a partially inserted dielectric.*

What happens once the dielectric is **completely inside** the capacitor? By symmetry, there is no net sideways pull the force on the dielectric is **zero** when it is completely inside the capacitor.

When the dielectric is **not completely inside** the capacitor, we can calculate the magnitude of the pulling force $F$ using the energy method. Consider a parallel-plate capacitor with plate length $\ell$, plate width $b$, and plate separation $d$. Suppose a dielectric slab of dielectric constant $K$ (or $k$) and matching thickness $d$ and width $b$ is inserted a distance $x$ into the capacitor.

The region of length $x$ filled with dielectric and the remaining region of length $(\ell - x)$ filled with air act as two capacitors connected in **parallel** (both share the same two metal plates and thus the same potential difference). Therefore, the total capacitance as a function of $x$ is:

$$
C(x) = \frac{x b \varepsilon_0 K}{d} + \frac{\varepsilon_0 (\ell - x) b}{d} = \frac{\varepsilon_0 b}{d}[Kx + \ell - x]
$$

Differentiating $C(x)$ with respect to $x$ gives a constant rate of change of capacitance:

$$
\frac{dC}{dx} = \frac{\varepsilon_0 b}{d}(K - 1)
$$

Now let us find the force in both cases.

### Force Under Case I: Constant Voltage ($V$ constant)

When the voltage source remains connected, $V$ is constant. The electrostatic energy of the capacitor is $U = \frac{1}{2}CV^2$. Using the virtual work / energy relation (accounting for both the capacitor energy change and the battery work, which gives $F = \frac{dU}{dx}$ in magnitude):

$$
|\vec{F}| = \frac{dU}{dx} = \frac{V^2}{2} \frac{dC}{dx}
$$

Substituting $\frac{dC}{dx} = \frac{\varepsilon_0 b}{d}(K - 1)$:

$$
F = \frac{\varepsilon_0 b (K - 1) V^2}{2d}
$$

Notice that at constant voltage, the force $F$ is **constant** it does not depend on the inserted length $x$ (as long as the slab is partially inside).

### Force Under Case II: Constant Charge ($Q$ constant)

When the capacitor is isolated so that charge $Q$ is constant, the electrostatic energy is $U = \frac{Q^2}{2C}$. Taking the magnitude of the derivative with respect to $x$:

$$
F = \left|\frac{dU}{dx}\right| = \frac{Q^2}{2C^2} \frac{dC}{dx}
$$

Substituting $\frac{dC}{dx} = \frac{\varepsilon_0 b}{d}(k - 1)$:

$$
F = \frac{\varepsilon_0 b (k - 1) Q^2}{2d C^2}
$$

Unlike Case I, here the force $F$ **depends on $x$** because the total capacitance $C = \frac{\varepsilon_0 b}{d}[kx + \ell - x]$ in the denominator changes as $x$ changes!

---

## Progressive Worked Examples

### Example 1: Potential Drop After Dielectric Insertion (Constant Charge)

The parallel plates of a capacitor have an area $A = 0.2\text{ m}^2$ and are $d = 10^{-2}\text{ m}$ apart. The original potential difference between them is $3000\text{ V}$, and it decreases to $1000\text{ V}$ when a sheet of dielectric is inserted between the plates filling the full space. Taking $\varepsilon_0 = 9 \times 10^{-12}\text{ S.I. units}$, compute:
(i) Original capacitance $C_0$
(ii) Charge $Q$ on each plate
(iii) Capacitance $C_1$ after insertion of the dielectric
(iv) Dielectric constant $K$
(v) Permittivity $\varepsilon$ of the dielectric
(vi) Original electric field $E_0$ between the plates
(vii) Electric field $E$ after insertion of the dielectric

**Idea / Strategy:** Because the potential difference drops from $3000\text{ V}$ to $1000\text{ V}$ upon inserting the dielectric, the capacitor must be isolated (Case 2: constant charge $Q$). We first find $C_0$ from geometry, use $Q = C_0 V_0$ to find the fixed charge, and then compute $C_1$, $K$, $\varepsilon$, $E_0$, and $E$.

1. **Original capacitance $C_0$:**

$$
C_0 = \frac{\varepsilon_0 A}{d} = \frac{(9 \times 10^{-12})(0.2)}{10^{-2}} = 20 \varepsilon_0 = 20 \times 9 \times 10^{-12} = 180\text{ pF}
$$

2. **Charge $Q$ on each plate:**

$$
Q = C_0 V_0 = (180 \times 10^{-12})(3000) = 5.4 \times 10^{-7}\text{ C}
$$

3. **Capacitance $C_1$ after dielectric insertion (using $Q = \text{constant}$ and $V_1 = 1000\text{ V}$):**

$$
C_1 = \frac{Q}{V_1} = \frac{5.4 \times 10^{-7}}{1000} = 540\text{ pF}
$$

4. **Dielectric constant $K$:**

$$
K = \frac{C_1}{C_0} = \frac{540}{180} = 3
$$

5. **Permittivity $\varepsilon$ of the dielectric:**

$$
\varepsilon = \varepsilon_r \varepsilon_0 = K\varepsilon_0 = 3 \times 9 \times 10^{-12} = 27 \times 10^{-12}\text{ C}^2\text{ N}^{-1}\text{ m}^{-2}
$$

6. **Original electric field $E_0$:**

$$
E_0 = \frac{V_0}{d} = \frac{3000}{10^{-2}} = 3 \times 10^5\text{ V/m}
$$

7. **Electric field $E$ after insertion:**

$$
E = \frac{V_1}{d} = \frac{1000}{10^{-2}} = 1 \times 10^5\text{ V/m}
$$

Notice that $E = E_0 / K$ ($1 \times 10^5 = 3 \times 10^5 / 3$), confirming Case 2 behavior.

---

### Example 2: Equilibrium Extension of a Spring Attached to a Dielectric Slab

A parallel-plate capacitor has plates of length $\ell$, width $b$, and separation $d$. The plates are rigidly clamped in the laboratory and connected to a battery of emf $V$. A dielectric slab of dielectric constant $K$, thickness $d$, and width $b$ is partially inside the capacitor and attached to a non-conducting spring of spring constant $K_s$ fixed to a wall on the right. All surfaces are frictionless. Calculate the extension $x$ in the spring at equilibrium.

**Idea / Strategy:** The battery maintains a constant voltage $V$ across the clamped plates (Case I). As the capacitor pulls the dielectric slab inward (to the left), it stretches the spring (attached on the right). At equilibrium, the inward electrostatic force $F$ on the dielectric balances the outward restoring force $K_s x$ of the spring.

1. **Write the total capacitance and potential energy:**
Let a length $x$ of the air-filled region be inside the plates and $(\ell - x)$ be filled with the dielectric (or equivalently, $x$ is the extension of the spring from the plates' edge). The two regions act as capacitors in parallel:

$$
U = \frac{1}{2}(C_1 + C_2)V^2 = \frac{1}{2}\left[\frac{\varepsilon_0 x b}{d} + \frac{\varepsilon_0 K (\ell - x) b}{d}\right]V^2
$$

2. **Find the rate of change of capacitance with $x$:**

$$
\frac{dC}{dx} = \frac{\varepsilon_0 b}{d}(1 - K)
$$

3. **Calculate the magnitude of the electrostatic force $F$:**
Using $F = -\frac{\partial U}{\partial x} = -\frac{V^2}{2}\frac{dC}{dx}$:

$$
F = -\frac{1}{2}V^2 \left[\frac{\varepsilon_0 b}{d}(1 - K)\right] = \frac{\varepsilon_0 b V^2 (K - 1)}{2d}
$$

4. **Apply the equilibrium condition:**
At equilibrium, the electrostatic pull balances the spring force $K_s x$:

$$
F = K_s x \implies x = \frac{F}{K_s} = \frac{\varepsilon_0 b V^2 (K - 1)}{2 d K_s}
$$

---

![Dielectric polarization capacitor](assets/capacitor-dielectric-polarization.webp)
*Figure: Dielectric polarization capacitor.*

![Constant charge dielectric energy](assets/constant-charge-dielectric-energy.webp)
*Figure: Constant charge dielectric energy.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Capacitance with full dielectric | $C' = KC$ | $K$: dielectric constant (dimensionless); $C$: air capacitance ($\text{F}$) |
| Charge flown (constant $V$) | $\Delta Q = CV(K - 1)$ | Extra charge supplied by battery ($\text{C}$) |
| Work done by battery (constant $V$) | $W_{\text{batt}} = CV^2(K - 1)$ | Energy delivered by voltage source ($\text{J}$) |
| Circuit energy balance | $W_{\text{batt}} + W_{\text{ext}} = \Delta U + \text{Heat}$ | Conservation of energy during insertion ($\text{J}$) |
| Parameters after insertion (constant $V$) | $Q' = KCV,\ \sigma' = K\sigma,\ E' = E,\ U' = KU$ | Potential $V$ and field $E = V/d$ stay fixed |
| Parameters after insertion (constant $Q$) | $V' = \frac{V}{k},\ E' = \frac{E}{k},\ U' = \frac{U}{k},\ Q' = Q$ | Charge $Q$ and $\sigma$ stay fixed |
| Force on slab (constant $V$) | $F = \frac{\varepsilon_0 b (K - 1) V^2}{2d}$ | Constant force independent of $x$ ($\text{N}$) |
| Force on slab (constant $Q$) | $F = \frac{\varepsilon_0 b (k - 1) Q^2}{2d C^2}$ | Position-dependent force since $C$ varies with $x$ ($\text{N}$) |
| Force when completely inside | $F = 0$ | No net electrostatic pull once fully inside ($\text{N}$) |

---

## Common Mistakes and JEE Traps

1. **Assuming the electric field always drops by $K$:**
   - **Wrong:** Saying $E' = E/K$ whenever a dielectric is inserted.
   - **Right:** $E' = E/k$ only when the battery is **disconnected** ($Q$ constant). When the battery stays **connected** ($V$ constant), $E' = V/d = E$ remains unchanged because the battery pumps extra charge $\Delta Q = CV(K-1)$ onto the plates.

2. **Forgetting battery work in the constant-voltage energy balance:**
   - **Wrong:** Setting $W_{\text{ext}} = \Delta U = \frac{1}{2}CV^2(K-1)$ when a dielectric is inserted with the battery connected.
   - **Right:** Always use $W_{\text{batt}} + W_{\text{ext}} = \Delta U + \text{Heat}$. Since $W_{\text{batt}} = CV^2(K-1)$ and $\Delta U = \frac{1}{2}CV^2(K-1)$, for slow insertion ($\text{Heat} \approx 0$) we get $W_{\text{ext}} = -\frac{1}{2}CV^2(K-1)$.

3. **Thinking the force on a dielectric slab is always independent of $x$:**
   - **Wrong:** Using $F = \text{constant}$ for both constant-$V$ and constant-$Q$ cases.
   - **Right:** The force is independent of $x$ only in **Case I (constant $V$)**. In **Case II (constant $Q$)**, $F = \frac{\varepsilon_0 b (k - 1) Q^2}{2d C^2}$ depends on $x$ because $C = \frac{\varepsilon_0 b}{d}[kx + \ell - x]$ changes as the slab moves.

---

## Quick Check (Try It Yourself)

1. A parallel-plate air capacitor is charged to a potential difference $V$ and then disconnected from the battery. A dielectric slab of dielectric constant $k = 4$ is inserted to completely fill the space between the plates. By what factor do the electric field $E$ and stored energy $U$ change?

<details>
<summary>Show Answer & Explanation</summary>

Both the electric field $E$ and the stored energy $U$ decrease by a factor of $4$ (become $\frac{E}{4}$ and $\frac{U}{4}$).

Because the battery is disconnected, the charge $Q$ remains constant (Case 2). Inserting the dielectric increases the capacitance to $C' = kC = 4C$. Therefore:

$$
V' = \frac{Q}{C'} = \frac{V}{4}, \quad E' = \frac{V'}{d} = \frac{E}{4}, \quad U' = \frac{Q^2}{2C'} = \frac{U}{4}
$$

</details>

2. A capacitor of capacitance $C$ is connected to a battery of emf $V$. A dielectric slab of constant $K = 3$ is slowly inserted to fill the entire space between the plates while the battery remains connected. If circuit resistance is negligible, find the work done by the battery and the work done by the external agent.

<details>
<summary>Show Answer & Explanation</summary>

For constant potential difference $V$ (Case 1), the charge increases from $CV$ to $KCV = 3CV$, so the charge flown through the battery is $\Delta Q = CV(K - 1) = 2CV$.

$$
W_{\text{batt}} = CV^2(K - 1) = 2CV^2
$$

The change in stored energy is $\Delta U = \frac{1}{2}CV^2(K - 1) = CV^2$. Since the insertion is slow and resistance is negligible ($\text{Heat} \approx 0$):

$$
W_{\text{ext}} = \Delta U - W_{\text{batt}} = CV^2 - 2CV^2 = -CV^2
$$

</details>

3. A dielectric slab of dielectric constant $K$ is being pulled into a parallel-plate capacitor connected to a constant voltage source $V$. Compare the magnitude of the pulling force when the slab is $25\%$ inside versus when it is $75\%$ inside, and when it is $100\%$ inside.

<details>
<summary>Show Answer & Explanation</summary>

At $25\%$ inside and $75\%$ inside, the slab is only partially inside the capacitor, and since the voltage $V$ is constant (Case I), the force is:

$$
F = \frac{\varepsilon_0 b (K - 1) V^2}{2d}
$$

This force is constant and independent of $x$, so it has the **exact same magnitude** at $25\%$ and $75\%$ insertion. Once the slab is $100\%$ (completely) inside, the net force drops to **zero** ($F = 0$).

</details>

