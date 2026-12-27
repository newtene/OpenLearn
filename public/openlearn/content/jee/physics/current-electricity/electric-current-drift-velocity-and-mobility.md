## Introduction

Flip a light switch across the room, and the bulb glows almost instantaneously. Yet the electrons inside the copper wire are actually crawling forward at a fraction of a millimeter per second slower than a garden snail. How can an electrical signal race across a room while the charge carriers themselves barely inch along?

To understand this, imagine a long garden hose already filled to the brim with water. The moment you turn on the tap at one end, water pushes out of the nozzle at the other end even though the individual water molecules entering from the tap have barely moved a few centimeters. In a metallic conductor, free electrons act like that column of water: an electric field travels through the wire at near-light speed, nudging all the free electrons simultaneously into a slow, steady **drift**.

Before diving in, make sure you are comfortable with:
- Basic electrostatics (electric charge $q$, electric field $\vec{E}$, and potential difference $V$)
- Elementary calculus (derivatives $\frac{dq}{dt}$ and definite integrals $\int I \, dt$)
- Basic vector dot products ($\vec{A} \cdot \vec{B} = AB \cos\theta$)

---

## Electric Current: Average and Instantaneous Flow

Whenever electric charges are in motion across a surface such as the cross-section of a copper wire we say an **electric current** is flowing. Quantitatively, electric current is defined as the time rate of flow of charge through a cross-sectional area.

### Average Electric Current

If a net charge $\Delta q$ crosses a given cross-sectional area in a finite time interval $\Delta t$, the **average current** over that interval is:

$$
I_{\text{av}} = \frac{\Delta q}{\Delta t}
$$

### Instantaneous Electric Current

When the rate of charge flow varies with time, we shrink the time interval $\Delta t$ to zero to find the **instantaneous current** at a specific moment:

$$
I = \lim_{\Delta t \to 0} \frac{\Delta q}{\Delta t} = \frac{dq}{dt}
$$

### Units, Direction, and Scalar Nature

- **SI Unit:** The SI unit of electric current is the **ampere** ($\text{A}$), where $1\text{ A} = 1\text{ C/s}$ (one coulomb of charge crossing the section every second).
- **Direction of Current:** By convention, the direction of electric current is taken along the direction of flow of **positive** charge, which is **opposite** to the direction of flow of **negative** charge (electrons).
- **Why Current Is a Scalar:** Even though we draw arrows on circuit diagrams to show which way current flows, electric current is a **scalar quantity** because it does not obey the laws of vector addition. Two currents meeting at a junction simply add algebraically ($I = I_1 + I_2$), regardless of the angle between the wires.

![Diagram comparing electron flow direction and conventional current direction in a conductor](assets/conventional-current-vs-electron-flow.webp)
*Figure: Conventional current points in the direction positive charge would move, which is opposite to the actual drift of negatively charged electrons in a metallic conductor.*

### Total Charge from the $I$-$t$ Curve

Rearranging $I = \frac{dq}{dt}$ gives $dq = I \, dt$. Integrating over a time interval from $t_1$ to $t_2$ shows that the **area under the current-time ($I$-$t$) curve** equals the total charge that has flowed through the cross-section:

$$
\Delta q = \int_{t_1}^{t_2} I \, dt
$$

```mermaid
flowchart LR
    A["Charge as a function of time: q(t)"] -->|"Differentiate: dq/dt"| B["Instantaneous Current: I(t)"]
    B -->|"Integrate: Area under I-t curve"| C["Total Charge Flown: Δq"]
    C -->|"Divide by Δt"| D["Average Current: I_av = Δq / Δt"]
```

---

## Current Density Vector

Knowing the total current $I$ in a wire tells us how much charge passes through the entire cross-section per second, but it does not tell us how concentrated that flow is at a particular point inside the conductor. For that, we define **current density** ($\vec{J}$).

Current density at any point inside a conductor is a vector whose magnitude equals the current per unit area surrounding that point, where the area is taken **normal (perpendicular)** to the direction of charge flow:

$$
\vec{J} = \frac{dI}{d\vec{A}}
$$

- **Direction:** $\vec{J}$ is a **vector quantity**, and its direction at any point is the same as the direction of the local electric field $\vec{E}$ (for positive charge flow).
- **SI Unit:** $\text{A/m}^2$ (amperes per square meter).
- **Dimensions:** $[\text{L}^{-2}\text{A}]$.

### Flux Relation When Area Is Tilted

What if the cross-sectional area element $d\vec{A}$ is not perpendicular to the current, so that the area vector $d\vec{A}$ (normal to the surface) makes an angle $\theta$ with the direction of $\vec{J}$? Only the projection of the area perpendicular to the flow, $dA \cos\theta$, intercepts the current. Therefore:

![Diagram of current density vector J passing through a cross-sectional area](assets/current-density-tilted-area.webp)
*Figure: Current density vector J passing through a conductor cross-section, illustrating how total current I is the flux of J across the surface area.*

$$
J = \frac{dI}{dA \cos\theta} \implies dI = J \, dA \cos\theta = \vec{J} \cdot d\vec{A}
$$

Integrating over the entire surface gives the total current as the flux of the current density vector:

$$
I = \int \vec{J} \cdot d\vec{A} = \int J \, dA \cos\theta
$$

Notice how this mirrors electric flux: $I$ is the dot-product integral of two vectors ($\vec{J}$ and $d\vec{A}$), which reinforces why current $I$ itself is a scalar!

---

## Microscopic Picture: Thermal Motion and Drift Velocity

Inside a metal conductor, there is a vast sea of free electrons. Even when no battery is connected, these electrons are in continuous, chaotic **thermal motion**, governed by thermal energy:

![Microscopic diagram of free electrons colliding with positive metal ions while drifting in an electric field](assets/electron-collisions-drift-velocity.webp)
*Figure: Free electrons undergo frequent random collisions with positive metal lattice ions while acquiring a slow net drift velocity opposite to the applied electric field.*

$$
\frac{3}{2}KT = \frac{1}{2}mv^2
$$

At room temperature, an electron's thermal speed is enormous around $10^6\text{ m/s}$ ($10^3\text{ km/s}$). However, because the electrons constantly collide with positive metal ions and bounce in all directions, their individual thermal velocities $\vec{u}_1, \vec{u}_2, \dots, \vec{u}_N$ are randomly distributed. As a result, the **average thermal velocity is zero**, and no net current flows:

$$
\vec{u}_{\text{avg}} = \frac{\vec{u}_1 + \vec{u}_2 + \dots + \vec{u}_N}{N} = 0
$$

Before deriving drift velocity, we need two microscopic parameters:
- **Relaxation Time ($\tau$):** The average time elapsed between two successive collisions of a free electron with positive metal ions, given by $\tau = \frac{\tau_1 + \tau_2 + \dots + \tau_N}{N}$. Its order of magnitude is $10^{-14}\text{ s}$, and it **decreases as temperature increases** (because hotter ions vibrate more vigorously, causing more frequent collisions).
- **Mean Free Path ($\lambda$):** The average distance travelled by a conduction electron during one relaxation time ($\lambda \sim 10\text{ \AA}$).

### Step-by-Step Derivation of Drift Velocity ($\vec{v}_d$)

Now suppose we connect a battery of potential difference $V$ across a conductor of length $\ell$. This establishes an electric field of magnitude $E = \frac{V}{\ell}$ inside the conductor.

### Step 1: Acceleration of Each Electron

The electric field $\vec{E}$ exerts an electrostatic force $\vec{F} = -e\vec{E}$ on each free electron (where $e$ is the magnitude of electron charge and $m$ is the mass of an electron). By Newton's second law, each electron experiences an acceleration opposite to $\vec{E}$:

$$
\vec{a} = -\frac{e\vec{E}}{m}
$$

### Step 2: Velocity of Each Electron Between Collisions

In addition to its random thermal velocity $\vec{u}_i$, the $i$-th electron gains an extra velocity $\vec{a}\tau_i$ during the time $\tau_i$ elapsed since its last collision (this small gain is lost at the next collision):

$$
\vec{v}_i = \vec{u}_i + \vec{a}\tau_i
$$

### Step 3: Averaging Over All $N$ Free Electrons

The **drift velocity** $\vec{v}_d$ is defined as the average velocity of all free electrons in the conductor under the applied electric field:

$$
\vec{v}_d = \frac{\vec{v}_1 + \vec{v}_2 + \dots + \vec{v}_N}{N} = \frac{(\vec{u}_1 + \vec{a}\tau_1) + (\vec{u}_2 + \vec{a}\tau_2) + \dots + (\vec{u}_N + \vec{a}\tau_N)}{N}
$$

Splitting the sum into two parts:

$$
\vec{v}_d = \frac{\vec{u}_1 + \vec{u}_2 + \dots + \vec{u}_N}{N} + \vec{a}\left(\frac{\tau_1 + \tau_2 + \dots + \tau_N}{N}\right)
$$

Since the average thermal velocity $\frac{\vec{u}_1 + \vec{u}_2 + \dots + \vec{u}_N}{N} = 0$ and the average time between collisions is the relaxation time $\tau$:

$$
\vec{v}_d = \vec{a}\tau = -\frac{e\vec{E}}{m}\tau
$$

In magnitude, the drift speed is:

$$
v_d = \frac{eE}{m}\tau
$$

Typically, $v_d$ is of the order of $10^{-4}\text{ m/s}$ (about $0.1\text{ mm/s}$ to $1\text{ mm/s}$) billions of times slower than the random thermal speed!

### Relating Current to Drift Velocity ($I = neAv_d$)

Consider a uniform cylindrical conductor of cross-sectional area $A$ containing $n$ free electrons per unit volume (carrier density). In a small time interval $dt$, all electrons within a slice of length $dx = v_d \, dt$ pass through a cross-section.

![Current drift velocity cylinder](assets/electron-drift-velocity.webp)
*Figure: Current drift velocity cylinder*

- Volume of this slice: $dV = A \, dx$
- Number of free electrons in this slice: $dN = n (A \, dx)$
- Total charge crossing the section: $dQ = n (A \, dx) e$

Dividing by $dt$ gives the electric current:

$$
I = \frac{dQ}{dt} = neA\frac{dx}{dt} = neAv_d
$$

Dividing both sides by $A$ gives the current density in terms of drift velocity:

$$
J = \frac{I}{A} = nev_d
$$

---

## Mobility of Charge Carriers

Different materials conduct electricity through different types of mobile charge carriers: free electrons in metals, electrons and positive ions in ionized gases, and both positive and negative ions in electrolytes. To measure how easily a charge carrier drifts in response to an electric field, we define **mobility** ($\mu$) as the magnitude of drift velocity per unit electric field:

$$
\mu = \frac{|v_d|}{E}
$$

Substituting $v_d = \frac{eE}{m}\tau$ for electrons:

$$
\mu = \frac{e\tau}{m}
$$

- **Sign:** Mobility $\mu$ is always taken as **positive**.
- **SI Unit:** $\text{m}^2/\text{V-s}$ (square meters per volt-second).
- **Conversion to Practical Units:** $1\text{ m}^2/\text{V-s} = 10^4\text{ cm}^2/\text{V-s}$.
- **Temperature Effect:** As temperature increases, collision frequency increases, so relaxation time $\tau$ decreases meaning both drift velocity $v_d$ and mobility $\mu$ **decrease** with rising temperature in a metallic conductor.

---

## Progressive Worked Examples

### Example 1: Uniformly Decreasing Current

Current through a wire decreases uniformly from $4\text{ A}$ to zero in $10\text{ s}$. Calculate the total charge flown through the wire during this interval of time.

**Idea / Strategy:** Because the current decreases uniformly (linearly) with time, the average current over the interval is simply the arithmetic mean of the initial and final currents. Multiply $I_{\text{av}}$ by the total time $\Delta t$ (equivalently, find the triangular area under the $I$-$t$ graph).

1. Identify the initial and final currents: $I_i = 4\text{ A}$, $I_f = 0\text{ A}$, and $\Delta t = 10\text{ s}$.
2. Compute the average current:

$$
I_{\text{av}} = \frac{4 + 0}{2} = 2\text{ A}
$$

3. Calculate the charge flown:

$$
\Delta q = I_{\text{av}} \times \Delta t = 2\text{ A} \times 10\text{ s} = 20\text{ C}
$$

---

### Example 2: Total Charge and Average Current from a Time-Varying Function

The current through a wire depends on time as $i = i_0 + \alpha \sin(\pi t)$, where $i_0 = 10\text{ A}$ and $\alpha = \frac{\pi}{2}\text{ A}$. Find the charge crossed through a section of the wire in $3\text{ seconds}$, and the average current for that interval.

**Idea / Strategy:** When current varies non-linearly with time, integrate $i(t)$ over the time interval $[0, 3\text{ s}]$ to find the total charge $q$ (or equivalently, evaluate $\Delta q = q(3) - q(0)$ from the charge function $q(t)$), and then divide by $\Delta t = 3\text{ s}$ to get $I_{\text{av}}$.

1. Use $I = \frac{dq}{dt} \implies dq = i \, dt$, and integrate from $t = 0$ to $t = 3\text{ s}$:

$$
q = \int_0^3 (i_0 + \alpha \sin \pi t) \, dt = \left[ i_0 t + \frac{\alpha}{\pi}(-\cos \pi t) \right]_0^3
$$

2. Substitute the limits ($t = 3$ and $t = 0$):

$$
q = 3i_0 + \frac{\alpha}{\pi}\left(-\cos(3\pi) - (-\cos 0)\right) = 3i_0 + \frac{\alpha}{\pi}(1 + 1) = 3i_0 + \frac{2\alpha}{\pi}
$$

3. Plug in $i_0 = 10\text{ A}$ and $\alpha = \frac{\pi}{2}\text{ A}$:

$$
q = 3(10) + \frac{2(\pi/2)}{\pi} = 30 + 1 = 31\text{ C}
$$

4. Calculate the average current over $\Delta t = 3\text{ s}$:

$$
I_{\text{av}} = \frac{q}{\Delta t} = \frac{31\text{ C}}{3\text{ s}} = \frac{31}{3}\text{ A}
$$

---

### Example 3: Current Density and Drift Velocity in a Non-Uniform Cross-Section

A conductor has a non-uniform cross-sectional area that narrows from cross-section $1$ (area $A_1$) to cross-section $2$ (area $A_2 < A_1$). Compare the current ($i_1, i_2$), current density ($J_1, J_2$), and drift velocity ($v_{d1}, v_{d2}$) at the two cross-sections.

**Idea / Strategy:** In steady-state flow through a single continuous conductor, charge cannot accumulate anywhere, so the current $i$ is identical at every cross-section. Use $J = i/A$ and $v_d = J/(ne)$ to compare the local quantities.

1. **Current:** Since $i$ is the charge flowing through a cross-section per unit time and no charge piles up:

$$
i_1 = i_2
$$

2. **Current Density:** Since $J = \frac{i}{A}$ and $i$ is constant:

$$
J_1 = \frac{i}{A_1}, \quad J_2 = \frac{i}{A_2}
$$

Because $A_2 < A_1$, the same current is squeezed through a smaller area at section $2$, so:

$$
J_1 < J_2
$$

3. **Drift Velocity:** Using $J = nev_d \implies v_d = \frac{J}{ne}$ (with constant $n$ and $e$ for the same material):

$$
v_{d1} < v_{d2}
$$

---

### Example 4: Cylindrical Conductor with Radially Varying Current Density

The current density across a cylindrical conductor of radius $R$ varies in magnitude according to the equation $J = J_0\left(1 - \frac{r}{R}\right)$, where $r$ is the distance from the central axis. Thus, the current density is maximum ($J_0$) at the axis ($r = 0$) and decreases linearly to zero at the surface ($r = R$). Find the total current $I$ in terms of $J_0$ and the conductor's cross-sectional area $A = \pi R^2$.

**Idea / Strategy:** Since $J$ depends on radial distance $r$, divide the circular cross-section into thin concentric rings of radius $r$ and thickness $dr$ (area $dA = 2\pi r \, dr$), and integrate $I = \int J \, dA$ from $r = 0$ to $r = R$.

1. Set up the flux integral with $\theta = 0^\circ$ ($\vec{J}$ parallel to $d\vec{A}$) and $dA = 2\pi r \, dr$:

$$
I = \int \vec{J} \cdot d\vec{A} = \int_0^R J_0\left(1 - \frac{r}{R}\right)(2\pi r \, dr)
$$

2. Factor out constants and integrate term by term:

$$
I = 2\pi J_0 \int_0^R \left(r - \frac{r^2}{R}\right) dr = 2\pi J_0 \left[ \frac{r^2}{2} - \frac{r^3}{3R} \right]_0^R
$$

3. Evaluate at the upper limit $r = R$:

$$
I = 2\pi J_0 \left( \frac{R^2}{2} - \frac{R^3}{3R} \right) = 2\pi J_0 \left( \frac{R^2}{6} \right) = \frac{\pi J_0 R^2}{3}
$$

4. Substitute $A = \pi R^2$:

$$
I = \frac{J_0 A}{3}
$$

---

### Example 5: Drift Velocity of Electrons in a Copper Wire

A current of $1.34\text{ A}$ exists in a copper wire of cross-sectional area $1.0\text{ mm}^2$. Assuming each copper atom contributes one free electron, calculate the drift speed of the free electrons in the wire. (Density of copper $= 8990\text{ kg/m}^3$, atomic mass $= 63.50\text{ g/mol}$.)

**Idea / Strategy:** First find the free-electron number density $n$ (electrons per $\text{m}^3$) from copper's mass density, molar mass, and Avogadro's number. Then solve $i = neAv_d$ for $v_d$, converting area to $\text{m}^2$.

1. Mass of $1\text{ m}^3$ of copper $= 8990\text{ kg} = 8990 \times 10^3\text{ g}$.
2. Number of moles in $1\text{ m}^3$:

$$
\text{Moles} = \frac{8990 \times 10^3}{63.50} \approx 1.4 \times 10^5\text{ mol}
$$

3. Since each mole contains $6 \times 10^{23}$ atoms and each atom contributes $1$ free electron, the electron density $n$ is:

$$
n = (1.4 \times 10^5) \times (6 \times 10^{23}) = 8.4 \times 10^{28}\text{ m}^{-3}
$$

4. Convert the cross-sectional area to SI units: $A = 1.0\text{ mm}^2 = 10^{-6}\text{ m}^2$.
5. Compute the drift velocity using $i = neAv_d$:

$$
v_d = \frac{i}{neA} = \frac{1.34}{(8.4 \times 10^{28})(1.6 \times 10^{-19})(10^{-6})} \approx 10^{-4}\text{ m/s}
$$

---

### Example 6: Two Wires of Different Materials Connected in Series

Two wires, each of radius of cross-section $r$ but of different materials, are connected together end to end (in series). If the densities of charge carriers in the two wires are in the ratio $1 : 4$, find the ratio of the drift velocities of electrons in the two wires.

**Idea / Strategy:** Because the wires are in series, they carry the exact same current $I$, and because they have the same radius $r$, they have the same cross-sectional area $A = \pi r^2$. Use $I = neAv_d$ to see how $v_d$ scales with $n$.

1. From $I = neAv_d$, since $I$, $e$, and $A$ are the same for both wires:

$$
v_d \propto \frac{1}{n}
$$

2. Take the ratio of drift velocities for wire 1 and wire 2, given $n_1 : n_2 = 1 : 4$ (so $n_2 = 4n_1$):

$$
\frac{v_{d1}}{v_{d2}} = \frac{n_2}{n_1} = \frac{4n_1}{n_1} = \frac{4}{1}
$$

Thus, the drift velocities are in the ratio $4 : 1$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Average Current | $I_{\text{av}} = \frac{\Delta q}{\Delta t}$ | Net charge per unit time interval; SI unit: $\text{A}$ ($1\text{ C/s}$) |
| Instantaneous Current | $I = \frac{dq}{dt}$ | Rate of charge flow at an instant; scalar quantity |
| Charge from $I$-$t$ Curve | $\Delta q = \int_{t_1}^{t_2} I \, dt$ | Area under the $I$-$t$ graph; SI unit: $\text{C}$ |
| Current Density | $\vec{J} = \frac{dI}{d\vec{A}}$ | Current per normal unit area, along $\vec{E}$; SI unit: $\text{A/m}^2$, dim: $[\text{L}^{-2}\text{A}]$ |
| Current Flux Integral | $I = \int \vec{J} \cdot d\vec{A} = \int J \, dA \cos\theta$ | Total current through a surface tilted at angle $\theta$ |
| Drift Velocity | $\vec{v}_d = -\frac{e\vec{E}}{m}\tau$ | Net average drift of electrons; order $\sim 10^{-4}\text{ m/s}$ |
| Current–Drift Relation | $I = neAv_d$, $J = nev_d$ | Connects macroscopic current to carrier density $n$ and $v_d$ |
| Mobility | $\mu = \frac{\lvert v_d \rvert}{E} = \frac{e\tau}{m}$ | Drift speed per unit electric field (positive); SI unit: $\text{m}^2/\text{V-s} = 10^4\text{ cm}^2/\text{V-s}$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| Treating electric current as a vector because it has a direction in circuits. | Current is a **scalar** because it does not obey vector addition laws; current density $\vec{J}$ is the vector. |
| Confusing thermal speed ($\sim 10^6\text{ m/s}$) with drift speed ($\sim 10^{-4}\text{ m/s}$), or assuming average thermal velocity is non-zero. | Average thermal velocity is **zero** ($\vec{u}_{\text{avg}} = 0$), even though average thermal speed is $\sim 10^6\text{ m/s}$. |
| Writing $I = J A$ even when the cross-section is tilted relative to the current. | Use $I = J A \cos\theta$, where $\theta$ is the angle between $\vec{J}$ and the **normal** area vector $d\vec{A}$. |
| Assuming drift velocity decreases when a wire narrows, or stays constant in series wires of different materials. | In a narrowing wire, $I$ stays constant so $J$ and $v_d$ **increase**; in series wires, $v_d \propto \frac{1}{nA}$. |

---

## Quick Check (Try It Yourself)

1. A metallic wire carries a steady current. If the cross-sectional area of the wire is halved at a certain section while keeping the material (and hence carrier density $n$) uniform, how do the current $I$, current density $J$, and drift velocity $v_d$ change at the narrower section?

<details>
<summary>Show Answer & Explanation</summary>

- **Current ($I$):** Remains **unchanged**, because in steady state the same charge flows through every cross-section per second.
- **Current density ($J$):** **Doubles**, because $J = \frac{I}{A}$ and $A$ is halved.
- **Drift velocity ($v_d$):** **Doubles**, because $v_d = \frac{I}{neA}$ and $n, e, I$ are constant.

</details>

2. If the temperature of a metallic conductor increases, what happens to the relaxation time $\tau$, the drift velocity $v_d$ (for a fixed electric field $E$), and the mobility $\mu$ of the free electrons?

<details>
<summary>Show Answer & Explanation</summary>

When temperature increases, the frequency of collisions between free electrons and metal ions increases, so the **average relaxation time $\tau$ decreases**. Since $v_d = \frac{eE}{m}\tau$ and $\mu = \frac{e\tau}{m}$, both **drift velocity $v_d$ and mobility $\mu$ decrease**.

</details>

3. A charge carrier has a mobility of $2 \times 10^{-3}\text{ m}^2/\text{V-s}$. What is its mobility in practical units ($\text{cm}^2/\text{V-s}$), and what drift speed does it acquire in an electric field of $5\text{ V/m}$?

<details>
<summary>Show Answer & Explanation</summary>

1. Since $1\text{ m}^2/\text{V-s} = 10^4\text{ cm}^2/\text{V-s}$:

$$
\mu = 2 \times 10^{-3} \times 10^4\text{ cm}^2/\text{V-s} = 20\text{ cm}^2/\text{V-s}
$$

2. Using $\mu = \frac{|v_d|}{E}$:

$$
|v_d| = \mu E = (2 \times 10^{-3}\text{ m}^2/\text{V-s})(5\text{ V/m}) = 10^{-2}\text{ m/s}
$$

</details>

