# Magnetic Energy Stored in an Inductor

## Introduction

Have you ever wondered why unplugging a heavy appliance like a vacuum cleaner or a power tool while it is running can sometimes produce a bright spark at the outlet? That spark is a direct clue that magnetic fields carry real, usable energy. Just as a stretched spring stores mechanical energy and a charged capacitor stores energy in its electric field, an inductor stores energy in its **magnetic field** whenever current flows through it.

Think of an inductor like a heavy flywheel in a mechanical engine. Getting the flywheel spinning from rest takes effort you have to push against its inertia. Once it is spinning at a steady speed, no extra push is needed to keep it going (ignoring friction). And if you suddenly try to stop it, the flywheel pushes back, releasing all the rotational energy you put into it. In an electrical circuit, **self-inductance** $L$ plays the role of rotational inertia, **current** $i$ plays the role of angular speed, and **magnetic energy** plays the role of rotational kinetic energy.

**Prerequisites:** Before diving into this lesson, you should be comfortable with:
- Faraday's law of electromagnetic induction and Lenz's law
- Self-inductance ($\phi = L I$) and self-induced emf ($e = -L \frac{di}{dt}$)
- Basic integration ($\int i \, di$) and the definition of electrical power ($P = \text{emf} \times \text{current}$)

---

## Power Delivered to an Inductor During Current Buildup

When a battery or external power source tries to increase the current in an inductor from zero, the inductor opposes this change by generating a self-induced emf across its terminals:

![Diagram of a coil storing energy in its magnetic field as current flows through it](assets/inductor-magnetic-field-energy.webp)
*Figure: Diagram illustrating how electrical energy supplied to a coil is stored in the surrounding magnetic field.*

$$
e = -L \frac{di}{dt}
$$

Because this induced emf opposes the increasing current, the external source must do work to push charge against it. The instantaneous **power** $P$ (the rate at which work is done) associated with the induced emf at any instant when the current is $i$ is given by:

$$
P = \frac{dW}{dt} = -e i = -L i \frac{di}{dt}
$$

Here, $i$ is the instantaneous current and $L$ is the self-inductance of the coil.

Let us connect this work rate to the energy stored in the inductor. By conservation of energy, the work done against the opposing induced emf is stored as magnetic potential energy $U$ in the inductor, so $dW = -dU$. Dividing by $dt$ gives:

$$
\frac{dW}{dt} = -\frac{dU}{dt}
$$

Substituting $\frac{dW}{dt} = -L i \frac{di}{dt}$ into this relation:

$$
-\frac{dU}{dt} = -L i \frac{di}{dt}
$$

$$
\frac{dU}{dt} = L i \frac{di}{dt}
$$

Multiplying both sides by $dt$ gives the infinitesimal increase in stored magnetic energy $dU$ when the current increases by $di$:

$$
dU = L i \, di
$$

Notice what this tells us physically:
- When the current is **increasing** ($\frac{di}{dt} > 0$), $\frac{dU}{dt} > 0$, meaning energy is actively flowing from the external source into the inductor's magnetic field.
- Once the current reaches a **final steady-state value** $I$, the current stops changing ($\frac{di}{dt} = 0$), so $\frac{dU}{dt} = 0$. At steady state, no more energy is input to the inductor.

---

## Work-Energy Derivation for Magnetic Energy Stored

To find the total magnetic energy $U$ stored in an inductor when the current builds up from $0$ to a final steady value $I$, we integrate $dU = L i \, di$ over the entire buildup:

### Step 1: Set Up the Integral

Since the self-inductance $L$ is a constant determined by the geometry of the coil, we can pull it outside the integral:

$$
U = \int_0^U dU = L \int_0^I i \, di
$$

### Step 2: Evaluate the Integral

Using the power rule for integration ($\int i \, di = \frac{i^2}{2}$):

$$
U = L \left[ \frac{i^2}{2} \right]_0^I
$$

$$
U = \frac{1}{2} L I^2
$$

Thus, the total energy stored in the magnetic field of an inductor carrying a current $I$ is:

$$
U = \frac{1}{2} L I^2
$$

The source of this stored energy is the external source of emf that supplies the current during the buildup phase. Notice the strong parallel with a capacitor: a capacitor stores electric energy $U_E = \frac{1}{2} C V^2$, whereas an inductor stores magnetic energy $U_B = \frac{1}{2} L I^2$.

---

## Behavior of an Inductor as an Energy Source

What happens when the external source is removed or the current begins to drop? Instead of absorbing energy, the inductor reverses its role and acts as an **energy source**.

![Schematic of a series RL circuit with a voltage source, resistor, inductor, and switch](assets/rl-series-open-closed.webp)
*Figure: Series RL circuit diagram with a switch controlling current buildup when closed and inductive energy release when opened.*

When the current decreases from $I$ to $0$, $\frac{di}{dt}$ becomes negative, so the induced emf $e = -L \frac{di}{dt}$ reverses direction to oppose the decrease in current. During this decay, the inductor supplies a total amount of energy $\frac{1}{2} L I^2$ back to the external circuit.

If we interrupt the circuit **suddenly** by opening a switch, the current drops from $I$ to $0$ in a very short time interval. Because $\frac{di}{dt}$ is extremely large in magnitude, the induced emf becomes very large, and the stored magnetic energy $\frac{1}{2} L I^2$ may be rapidly dissipated often visible as a spark or arc across the opening switch contacts.

```mermaid
flowchart TD
    A["Current State in Inductor"] --> B{"Is current changing? (di/dt)"}
    B -->|"di/dt > 0 (Buildup)"| C["External source does work\ndU/dt = L i (di/dt) > 0\nEnergy stored in magnetic field"]
    B -->|"di/dt = 0 (Steady State)"| D["No energy input\ndU/dt = 0\nTotal stored energy U = 1/2 L I^2"]
    B -->|"di/dt < 0 (Decay / Switch Opens)"| E["Inductor acts as energy source\nSupplies 1/2 L I^2 to circuit\nSudden opening -> very large emf & dissipation"]
```

*Figure: Energy flow in an inductor during current buildup, steady state, and decay.*

---

## Magnetic Energy Density

Instead of thinking about energy as belonging to the coil as a whole, we can ask: *where* in space does that energy live? It lives inside the magnetic field itself! **Magnetic energy density** ($u_B$) is the magnetic energy stored per unit volume of space where a magnetic field $B$ exists.

![Cross-sectional diagram of a solenoid showing current directions and uniform interior magnetic field lines](assets/solenoid-magnetic-field.webp)
*Figure: Cross-sectional diagram of a solenoid showing the current into and out of the windings and the uniform magnetic field lines concentrated inside its interior volume.*

Let us see how $u_B$ emerges naturally from a long solenoid of length $\ell$, cross-sectional area $A$, and $n$ turns per unit length carrying a steady current $I$:

### Step 1: Recall Solenoid Inductance and Magnetic Field

Inside a long solenoid, the magnetic field is uniform and given by:

$$
B = \mu_0 n I
$$

The self-inductance of the solenoid is:

$$
L = \mu_0 n^2 \ell A = \mu_0 n^2 V
$$

where $V = \ell A$ is the interior volume of the solenoid.

### Step 2: Substitute into the Energy Formula

Plugging $L = \mu_0 n^2 V$ into $U = \frac{1}{2} L I^2$:

$$
U = \frac{1}{2} (\mu_0 n^2 V) I^2 = \frac{1}{2 \mu_0} (\mu_0 n I)^2 V
$$

Since $B = \mu_0 n I$, this simplifies to:

$$
U = \frac{B^2}{2 \mu_0} V
$$

### Step 3: Divide by Volume to Get Energy Density

Dividing both sides by the volume $V$ gives the **magnetic energy density** $u_B$:

$$
u_B = \frac{U}{V} = \frac{B^2}{2 \mu_0}
$$

Although we derived this using a solenoid, this expression $u_B = \frac{B^2}{2 \mu_0}$ is completely general and holds for any magnetic field $B$ in vacuum (or air).

---

## Worked Examples

### Example 1: Steady-State Energy and Power Input

An inductor of self-inductance $L = 4\text{ H}$ carries a steady current $I = 3\text{ A}$.
(a) Calculate the magnetic energy stored in the inductor.
(b) Find the rate at which energy is being input to the inductor at this steady state.

**Idea / Strategy:** Use the total stored energy formula $U = \frac{1}{2} L I^2$ for part (a). For part (b), use $\frac{dU}{dt} = L i \frac{di}{dt}$ and note that a steady current has zero time derivative.

**(a) Magnetic energy stored:**

$$
U = \frac{1}{2} L I^2
$$

$$
U = \frac{1}{2} (4\text{ H}) (3\text{ A})^2 = 2 \times 9 = 18\text{ J}
$$

**(b) Rate of energy input:**

Because the current is steady at $3\text{ A}$, $\frac{di}{dt} = 0$. Therefore:

$$
\frac{dU}{dt} = L i \frac{di}{dt} = (4)(3)(0) = 0\text{ W}
$$

Once the current reaches its steady value, no additional energy is supplied to the inductor.

---

### Example 2: Instantaneous Power and Energy During Current Buildup

A coil of self-inductance $L = 0.5\text{ H}$ carries a current that increases linearly with time according to $i(t) = 2t$, where $i$ is in amperes and $t$ is in seconds.
(a) Find the rate at which magnetic energy is being stored in the inductor at $t = 3\text{ s}$.
(b) Find the total magnetic energy stored in the inductor from $t = 0$ to $t = 3\text{ s}$.

**Idea / Strategy:** Differentiate $i(t)$ to get $\frac{di}{dt}$, evaluate $i$ at $t = 3\text{ s}$, and apply $\frac{dU}{dt} = L i \frac{di}{dt}$. Then use $U = \frac{1}{2} L I^2$ for the total energy stored.

**(a) Rate of energy storage at $t = 3\text{ s}$:**

First, find the instantaneous current and its rate of change at $t = 3\text{ s}$:

$$
i(3) = 2(3) = 6\text{ A}
$$

$$
\frac{di}{dt} = \frac{d}{dt}(2t) = 2\text{ A/s}
$$

Now substitute into $\frac{dU}{dt} = L i \frac{di}{dt}$:

$$
\frac{dU}{dt} = (0.5\text{ H})(6\text{ A})(2\text{ A/s}) = 6\text{ W}
$$

**(b) Total magnetic energy stored at $t = 3\text{ s}$:**

$$
U = \frac{1}{2} L I^2 = \frac{1}{2}(0.5\text{ H})(6\text{ A})^2 = 0.25 \times 36 = 9\text{ J}
$$

---

### Example 3: Magnetic Energy Density in a Solenoid

A long air-core solenoid has length $\ell = 0.5\text{ m}$, cross-sectional area $A = 4 \times 10^{-4}\text{ m}^2$, and $n = 1000\text{ turns/m}$. It carries a steady current $I = 2\text{ A}$. Take $\mu_0 = 4\pi \times 10^{-7}\text{ T m/A}$.
(a) Find the magnetic field $B$ inside the solenoid.
(b) Find the magnetic energy density $u_B$ inside the solenoid.
(c) Verify that $U = u_B V$ gives the same total energy as $U = \frac{1}{2} L I^2$.

**Idea / Strategy:** Compute $B = \mu_0 n I$, then $u_B = \frac{B^2}{2\mu_0}$. Finally, compute $V = A \ell$ and $L = \mu_0 n^2 V$ to compare $u_B V$ with $\frac{1}{2} L I^2$.

**(a) Magnetic field inside the solenoid:**

$$
B = \mu_0 n I = (4\pi \times 10^{-7})(1000)(2) = 8\pi \times 10^{-4}\text{ T}
$$

**(b) Magnetic energy density:**

$$
u_B = \frac{B^2}{2\mu_0} = \frac{(8\pi \times 10^{-4})^2}{2(4\pi \times 10^{-7})} = \frac{64\pi^2 \times 10^{-8}}{8\pi \times 10^{-7}} = 0.8\pi\text{ J/m}^3 \approx 2.51\text{ J/m}^3
$$

**(c) Verification of total energy:**

The interior volume of the solenoid is:

$$
V = A \ell = (4 \times 10^{-4}\text{ m}^2)(0.5\text{ m}) = 2 \times 10^{-4}\text{ m}^3
$$

Using energy density:

$$
U = u_B V = (0.8\pi)(2 \times 10^{-4}) = 1.6\pi \times 10^{-4}\text{ J}
$$

Using self-inductance $L = \mu_0 n^2 V$:

$$
L = (4\pi \times 10^{-7})(1000)^2(2 \times 10^{-4}) = 8\pi \times 10^{-5}\text{ H}
$$

$$
U = \frac{1}{2} L I^2 = \frac{1}{2}(8\pi \times 10^{-5})(2)^2 = 1.6\pi \times 10^{-4}\text{ J}
$$

Both methods give the exact same stored energy, $1.6\pi \times 10^{-4}\text{ J}$ (about $5.03 \times 10^{-4}\text{ J}$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Power associated with induced emf | $P = \frac{dW}{dt} = -e i = -L i \frac{di}{dt}$ | Rate of work done by induced emf; Watts ($\text{W} = \text{J/s}$) |
| Rate of magnetic energy storage | $\frac{dU}{dt} = L i \frac{di}{dt}$ | Rate at which energy enters the magnetic field; Watts ($\text{W}$) |
| Infinitesimal stored energy | $dU = L i \, di$ | Differential energy added for current increment $di$; Joules ($\text{J}$) |
| Total magnetic energy stored | $U = \frac{1}{2} L I^2$ | Energy stored in inductor at steady current $I$; Joules ($\text{J}$) |
| Magnetic energy density | $u_B = \frac{B^2}{2 \mu_0}$ | Magnetic energy per unit volume; $\text{J/m}^3$ |

---

## Common Mistakes and JEE Traps

1. **Thinking an inductor consumes power at steady state:**
   - **Wrong:** Assuming an ideal inductor keeps absorbing energy as long as a steady current $I$ flows through it.
   - **Right:** At steady state, $\frac{di}{dt} = 0$, so $\frac{dU}{dt} = L i \frac{di}{dt} = 0$. The energy $\frac{1}{2} L I^2$ is already stored; no further energy is input unless the current changes.

2. **Confusing $U \propto I$ with $U \propto I^2$:**
   - **Wrong:** Assuming that doubling the current doubles the stored magnetic energy.
   - **Right:** Because $U = \frac{1}{2} L I^2$, energy scales with the **square** of the current (and $u_B \propto B^2$). Doubling $I$ quadruples $U$.

3. **Ignoring what happens when a switch opens suddenly:**
   - **Wrong:** Assuming that opening a switch immediately makes current and induced emf vanish harmlessly.
   - **Right:** Opening a switch suddenly forces the current to drop rapidly, making $\frac{di}{dt}$ huge. The inductor acts as a source, producing a very large induced emf and rapidly dissipating $\frac{1}{2} L I^2$ (often as a spark).

---

## Quick Check (Try It Yourself)

1. If the steady current flowing through an inductor is doubled from $I$ to $2I$, by what factor does the stored magnetic energy change?

<details>
<summary>Show Answer & Explanation</summary>

The stored magnetic energy increases by a factor of $4$.

Since $U = \frac{1}{2} L I^2$, replacing $I$ with $2I$ gives:

$$
U_{\text{new}} = \frac{1}{2} L (2I)^2 = 4 \left(\frac{1}{2} L I^2\right) = 4 U
$$

</details>

2. An inductor stores $25\text{ J}$ of magnetic energy when a steady current of $5\text{ A}$ flows through it. What is its self-inductance $L$?

<details>
<summary>Show Answer & Explanation</summary>

$L = 2\text{ H}$.

Using $U = \frac{1}{2} L I^2$:

$$
25 = \frac{1}{2} L (5)^2 = \frac{25}{2} L
$$

$$
L = 2\text{ H}
$$

</details>

3. Why can a large spark appear across a switch when a circuit containing a large inductor is opened suddenly?

<details>
<summary>Show Answer & Explanation</summary>

When the switch is opened suddenly, the current decreases from $I$ to zero very rapidly, which makes $\frac{di}{dt}$ very large in magnitude. The inductor acts as an energy source supplying $\frac{1}{2} L I^2$ to the circuit, generating a very large induced emf that rapidly dissipates the stored energy across the switch gap as a spark.

</details>

