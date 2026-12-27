# Ohm's Law, Conductivity, and Limitations

## Introduction

When you flip a light switch or plug in a phone charger, electric current begins flowing through metallic wires almost instantaneously. Yet the individual free electrons inside those wires actually drift forward at a snail's pace typically on the order of $10^{-4}\text{ m/s}$ while bouncing randomly at thermal speeds near $10^6\text{ m/s}$. Understanding how a steady electric field turns chaotic thermal motion into a predictable current is the heart of Ohm's Law.

Think of electrons moving through a metal wire like people trying to walk across a crowded, bustling train station while constantly bumping into pillars and other travelers. Without an urge to move in one direction, everyone wanders randomly and the net flow is zero. Once a gentle slope or guiding force (the electric field) is introduced, each person still zigzags and collides, but on average the crowd drifts steadily in one direction. The steeper the push, the faster the drift; the more crowded the obstacles, the harder it is to get through.

**Prerequisites:** Before starting this lesson, you should be comfortable with electric current ($I = dQ/dt$), electric field ($E = V/\ell$ for a uniform conductor), and the basic concept of drift velocity ($v_d$) and relaxation time ($\tau$).

---

## Microscopic Derivation of Ohm's Law

To see *why* current is proportional to voltage in a metal, we need to connect what happens to a single electron with what we measure on an ammeter.

### Step 1: Relating Current to Drift Velocity ($I = neAv_d$)

Consider a uniform cylindrical conductor of cross-sectional area $A$ and length $\ell$, with $n$ free electrons per unit volume (called the electron density or number density). When a potential difference $V$ is applied across its ends, a uniform electric field $E = V/\ell$ is set up inside the conductor.

![Electron drift velocity](assets/electron-drift-velocity.webp)
*Figure: Electron drift velocity*

Suppose we look at a thin cylindrical slice of thickness $dx$ inside the conductor. The volume of this slice is $A\,dx$.

- Total number of free electrons in the slice: $n(A\,dx)$
- Total mobile charge in the slice, where $e$ is the magnitude of charge on an electron:

$$
dQ = n(A\,dx)e
$$

If the electrons drift across this thickness $dx$ in time $dt$, then $\frac{dx}{dt} = v_d$ is the drift speed. Dividing both sides by $dt$ gives the electric current $I$:

$$
I = \frac{dQ}{dt} = nAe\frac{dx}{dt} \implies I = neAv_d
$$

### Step 2: Introducing Current Density ($J$)

Current $I$ tells us the total charge flowing per second through the entire cross-section, which depends on how thick the wire is. To describe the flow at a *point* inside the material, we use **current density** $\vec{J}$, defined as the current per unit area normal to the direction of flow.

For a uniform cross-section $A$ perpendicular to the current:

$$
J = \frac{I}{A} = nev_d
$$

### Step 3: Connecting Drift Velocity to the Electric Field

Inside the conductor, each free electron experiences an electrostatic force $-e\vec{E}$, giving it an acceleration $\vec{a} = -\frac{e\vec{E}}{m}$, where $m$ is the mass of an electron. Between collisions with the positive ions of the lattice, an electron accelerates for an average time $\tau$ (called the **relaxation time**). Averaging over all free electrons (whose random thermal velocities average to zero), the magnitude of the drift velocity is:

$$
v_d = \frac{eE}{m}\tau
$$

Substituting this expression for $v_d$ into $J = nev_d$:

$$
J = ne\left(\frac{eE}{m}\tau\right) = \left(\frac{ne^2\tau}{m}\right)E
$$

### Step 4: Conductivity and the Vector Form of Ohm's Law

The quantity in parentheses depends only on the microscopic properties of the material ($n$, $e$, $m$, and $\tau$), not on the size or shape of the wire. We define this quantity as the **electrical conductivity** $\sigma$:

$$
\sigma = \frac{ne^2\tau}{m}
$$

In scalar form, this gives $J = \sigma E$. Because the direction of current density $\vec{J}$ is the same as the direction of the electric field $\vec{E}$, we can write the **microscopic (vector) form of Ohm's Law**:

$$
\vec{J} = \sigma \vec{E}
$$

Its SI unit for conductivity $\sigma$ is siemens per meter ($\text{S/m}$ or $\Omega^{-1}\text{m}^{-1}$). Resistivity $\rho$ is the inverse of conductivity:

$$
\rho = \frac{1}{\sigma} = \frac{m}{ne^2\tau}
$$

---

## Dependence of Conductivity on Material and Temperature

Why is copper a better conductor than nichrome, and why does a metal wire's resistance rise when it gets hot?

The formula $\sigma = \frac{ne^2\tau}{m}$ answers both questions:

1. **Nature of the material:** Different materials have different free-electron densities $n$ and different lattice structures affecting $\tau$. For example, conductors have much lower resistivity (higher conductivity) than semiconductors and alloys ($\rho_{\text{alloy}} > \rho_{\text{semiconductor}} > \rho_{\text{conductor}}$).
2. **Temperature ($T$):** When the temperature of a metallic conductor increases, the thermal agitation of the lattice ions increases. Free electrons collide more frequently with the vibrating ions, so the average time between collisions ($\tau$) decreases.

Looking at $\sigma = \frac{ne^2\tau}{m}$, as $T$ increases:

- Collision frequency increases, so $\tau$ decreases ($\tau \downarrow$).
- Drift velocity $v_d = \frac{eE\tau}{m}$ decreases ($v_d \downarrow$).
- Conductivity $\sigma = \frac{ne^2\tau}{m}$ decreases ($\sigma \downarrow$), and resistivity $\rho = \frac{m}{ne^2\tau}$ increases ($\rho \uparrow$).

```mermaid
flowchart LR
    A["Temperature (T) increases"] --> B["Collision frequency increases"]
    B --> C["Relaxation time (τ) decreases"]
    C --> D["Conductivity (σ) decreases"]
    C --> E["Resistivity (ρ) increases"]
```

---

## Macroscopic Form of Ohm's Law ($V = IR$)

Now let us bridge the microscopic equation $J = \sigma E$ to the familiar circuit equation $V = IR$.

For a uniform conductor of length $\ell$ and cross-sectional area $A$ with a potential difference $V$ across its ends, we have $J = \frac{I}{A}$ and $E = \frac{V}{\ell}$. Substituting these along with $\sigma = \frac{ne^2\tau}{m}$ into $J = \sigma E$:

$$
\frac{I}{A} = \left(\frac{ne^2\tau}{m}\right)\frac{V}{\ell}
$$

Solving for $I$ in terms of $V$:

$$
I = \left(\frac{nAe^2\tau}{m\ell}\right)V
$$

Rearranging for $V$:

$$
V = \left(\frac{m\ell}{ne^2\tau A}\right)I
$$

If the physical conditions of the conductor (such as temperature and dimensions) remain constant, the entire bracketed factor is a constant called the **electrical resistance** $R$:

$$
R = \frac{m\ell}{ne^2\tau A} = \rho \frac{\ell}{A}
$$

This gives the **macroscopic form of Ohm's Law**:

$$
V = IR
$$

- **Statement:** The electric current $I$ flowing through a conductor is directly proportional to the potential difference $V$ applied across its ends ($V \propto I$), provided physical conditions such as temperature and dimensions are kept constant.
- **SI Unit:** The SI unit of resistance $R$ is the **ohm** ($\Omega$).

---

## Limitations of Ohm's Law and Non-Ohmic Devices

Although Ohm's Law works remarkably well for many metallic conductors at moderate currents, it is not a universal law of nature. Materials and devices for which $V$ and $I$ are not strictly proportional are called **non-ohmic devices**. In fact, modern electronics relies heavily on them.

![Current versus voltage graph with a negative differential resistance region](assets/negative-differential-resistance-iv.webp)
*Figure: Current (I) versus Voltage (V) curve illustrating a negative differential resistance region where current decreases as voltage increases, allowing multiple voltages for the same current.*

![Diode I-V curve showing forward-biased, reverse-biased, and breakdown regions](content/jee/physics/experimental-physics/assets/diode-iv-curve.webp)
*Figure: Diode I-V characteristic curve plotting current against voltage across forward-biased (Vd), reverse-biased, and breakdown (Vbr) regions with a finer reverse current scale.*

![Four I-V characteristic plots comparing two ohmic resistors, a diode, and a battery](assets/iv-curves-resistance-slope.webp)
*Figure: Current-voltage (I-V) plots comparing linear ohmic resistors of large and small resistance with non-ohmic devices including a diode and a battery.*

Deviations from Ohm's Law broadly fall into three categories:

1. **$V$ ceases to be proportional to $I$:** Even in a good conductor, at high currents the wire heats up, raising its temperature and resistance. On a $V$-$I$ graph (referred to as Fig. 1 in standard texts), the curve bends away from the straight dashed line representing ideal linear Ohm's Law.
2. **The $V$-$I$ relation depends on the sign of $V$ (asymmetry):** For an ohmic resistor, reversing the battery polarity simply reverses the current with the exact same magnitude. In a **diode** (Fig. 2), reversing the sign of $V$ while keeping its magnitude fixed does *not* produce a current of the same magnitude in the opposite direction. In a diode's characteristic curve, notice that the positive and negative axes use completely different scales (for example, forward voltage in tenths of a volt, such as $0.2\text{ V}$, produces milliamperes of current, whereas reverse voltage of $-2\text{ V}$ produces tiny microampere currents).
3. **The $V$-$I$ relation is not unique:** In certain semiconductor materials like **gallium arsenide ($\text{GaAs}$)** (Fig. 3), the $I$-$V$ curve rises, peaks, and then dips into a **negative resistance region** before rising again. Because of this dip, a single horizontal line of constant current $I$ can intersect the curve at more than one point meaning there is **more than one value of $V$ for the same current $I$**.

| Deviation Type | Key Behaviour | Example / Curve Feature |
| :--- | :--- | :--- |
| Non-proportionality | $V/I$ is not constant | Good conductor at high current (curve bends from dashed linear line) |
| Polarity dependence | Reversing $V$ changes $\|I\|$ | Diode characteristic curve with asymmetric positive/negative scales |
| Non-unique $V$ for same $I$ | Curve has a negative-slope region | $\text{GaAs}$ $I$-$V$ curve with non-linear and negative resistance regions |

For any non-ohmic device, we define **dynamic resistance** at a point on the $I$-$V$ curve as:

$$
R_{\text{dynamic}} = \frac{dV}{dI} = \frac{1}{dI/dV} = \frac{1}{\text{slope of } I\text{-}V \text{ curve}}
$$

---

## Worked Examples

### Example 1: Non-Uniform Conductor ($A_1 > A_2$)

A steady current flows through a metallic conductor of non-uniform cross-sectional area, tapering from a wider cross-section $1$ (area $A_1$) to a narrower cross-section $2$ (area $A_2$), so that $A_1 > A_2$. Compare the following quantities at cross-sections $1$ and $2$: (a) currents $i_1$ and $i_2$, (b) current densities $J_1$ and $J_2$, and (c) drift velocities $v_{d1}$ and $v_{d2}$.

**Idea / Strategy:** Use conservation of charge for steady current to compare $i_1$ and $i_2$, then apply $J = i/A$ and $v_d = J/(ne)$ step by step.

1. **Compare currents ($i_1$ and $i_2$):**
   Current $i$ is the charge flowing through a cross-section per unit time. In steady state, charge cannot accumulate anywhere inside the conductor, so the same charge must pass through section $1$ and section $2$ every second:

$$
i_1 = i_2
$$

2. **Compare current densities ($J_1$ and $J_2$):**
   Current density is $J = \frac{i}{A}$. Since $i_1 = i_2 = i$, we have:

$$
J_1 = \frac{i}{A_1}, \quad J_2 = \frac{i}{A_2}
$$

Because $A_1 > A_2$, dividing by a larger area gives a smaller current density:

$$
J_1 < J_2
$$

3. **Compare drift velocities ($v_{d1}$ and $v_{d2}$):**
   From $J = nev_d$, the drift speed is $v_d = \frac{J}{ne}$. Since the conductor is made of the same material, the free-electron density $n$ and electron charge $e$ are constant throughout. Because $J_1 < J_2$, it follows directly that:

$$
v_{d1} < v_{d2}
$$

Thus, in the narrower region, the electrons must drift faster to carry the same current.

---

### Example 2: Drift Speed in a Copper Wire

A current of $1.34\text{ A}$ exists in a copper wire of cross-sectional area $1.0\text{ mm}^2$. Assuming each copper atom contributes one free electron, calculate the drift speed of the free electrons in the wire. (Density of copper $= 8990\text{ kg/m}^3$, atomic mass $= 63.50\text{ g/mol}$, Avogadro's number $\approx 6 \times 10^{23}\text{ mol}^{-1}$, and $e = 1.6 \times 10^{-19}\text{ C}$.)

**Idea / Strategy:** First find the free-electron number density $n$ from copper's density and molar mass, then substitute into $v_d = \frac{I}{neA}$.

1. **Find the number of moles in $1\text{ m}^3$ of copper:**
   Mass of $1\text{ m}^3$ of copper $= 8990\text{ kg} = 8990 \times 10^3\text{ g}$.

$$
\text{Number of moles in } 1\text{ m}^3 = \frac{8990 \times 10^3}{63.50} \approx 1.4 \times 10^5\text{ mol/m}^3
$$

2. **Find the free-electron density $n$:**
   Since each mole contains $6 \times 10^{23}$ atoms and each atom contributes one free electron:

$$
n = (1.4 \times 10^5) \times (6 \times 10^{23}) = 8.4 \times 10^{28}\text{ m}^{-3}
$$

3. **Calculate the drift speed $v_d$:**
   Convert area to $\text{m}^2$: $A = 1.0\text{ mm}^2 = 10^{-6}\text{ m}^2$. Using $I = neAv_d$:

$$
v_d = \frac{I}{neA} = \frac{1.34}{(8.4 \times 10^{28})(1.6 \times 10^{-19})(10^{-6})} \approx 10^{-4}\text{ m/s}
$$

---

### Example 3: Resistance of a Rectangular Conductor Along Different Faces

A rectangular block of specific resistance $\rho$ has dimensions $a$, $b$, and $c$. Terminals $A$ and $B$ are connected across opposite faces of area $ab$ separated by length $c$; terminals $C$ and $D$ across opposite faces of area $ac$ separated by length $b$; and terminals $E$ and $F$ across opposite faces of area $bc$ separated by length $a$. Find the resistances $R_{AB}$, $R_{CD}$, and $R_{EF}$.

**Idea / Strategy:** Identify the length $\ell$ along the direction of current flow and the cross-sectional area $A$ perpendicular to the current for each pair of faces, then apply $R = \rho \frac{\ell}{A}$.

1. **Across $A$ and $B$:**
   The current travels a length $\ell = c$ through a cross-sectional area $A = ab$:

$$
R_{AB} = \frac{\rho c}{ab}
$$

2. **Across $C$ and $D$:**
   The current travels a length $\ell = b$ through a cross-sectional area $A = ac$:

$$
R_{CD} = \frac{\rho b}{ac}
$$

3. **Across $E$ and $F$:**
   The current travels a length $\ell = a$ through a cross-sectional area $A = bc$:

$$
R_{EF} = \frac{\rho a}{bc}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Electric current | $I = neAv_d$ | Current in terms of carrier density $n$, area $A$, drift speed $v_d$ ($\text{A}$) |
| Current density | $J = \frac{I}{A} = nev_d$ | Current per unit normal area ($\text{A/m}^2$) |
| Drift speed | $v_d = \frac{eE\tau}{m}$ | Average drift velocity magnitude in field $E$ ($\text{m/s}$) |
| Mobility | $\mu = \frac{\|v_d\|}{E} = \frac{e\tau}{m}$ | Drift speed per unit electric field ($\text{m}^2/\text{V-s}$) |
| Conductivity | $\sigma = \frac{ne^2\tau}{m} = \frac{1}{\rho}$ | Ease of charge flow through material ($\text{S/m}$ or $\Omega^{-1}\text{m}^{-1}$) |
| Microscopic Ohm's Law | $\vec{J} = \sigma \vec{E}$ | Local vector relation between current density and field |
| Resistance | $R = \frac{m\ell}{ne^2\tau A} = \rho\frac{\ell}{A}$ | Opposition to current flow ($\Omega$) |
| Macroscopic Ohm's Law | $V = IR$ | Voltage-current proportionality at constant physical conditions ($\text{V}$) |
| Dynamic resistance | $R = \frac{dV}{dI} = \frac{1}{\text{slope of } I\text{-}V}$ | Local slope resistance for non-ohmic devices ($\Omega$) |

---

## Common Mistakes and JEE Traps

1. **Confusing thermal speed with drift speed:**
   - *Wrong:* Thinking electrons move through a wire at $10^6\text{ m/s}$ when carrying current.
   - *Right:* $10^6\text{ m/s}$ is the random *thermal* speed. The net *drift* speed $v_d$ is around $10^{-4}\text{ m/s}$.
2. **Assuming current decreases in a narrower section of wire:**
   - *Wrong:* Thinking $i_1 > i_2$ when $A_1 > A_2$ in a single non-uniform conductor.
   - *Right:* In steady state, current is conserved ($i_1 = i_2$). It is the *current density* $J$ and *drift velocity* $v_d$ that increase in the narrower section ($J_1 < J_2$ and $v_{d1} < v_{d2}$).
3. **Mixing up the slope of $I$-$V$ vs. $V$-$I$ graphs:**
   - *Wrong:* Reading the slope of an $I$-$V$ graph (with $I$ on the y-axis and $V$ on the x-axis) directly as resistance $R$.
   - *Right:* On an $I$-$V$ graph, $\text{slope} = \frac{dI}{dV} = \frac{1}{R}$, so a *smaller* slope means a *larger* resistance!
4. **Thinking $R = \frac{\rho \ell}{A}$ has only one fixed value for a block:**
   - *Wrong:* Using the same length $\ell$ and area $A$ regardless of how the battery is connected.
   - *Right:* $\ell$ is always the dimension parallel to the current, and $A$ is the face area perpendicular to the current.

---

## Quick Check (Try It Yourself)

1. Two wires of the same cross-sectional radius $r$ but different materials are connected in series. If the densities of charge carriers in the two wires are in the ratio $1 : 4$, what is the ratio of the drift velocities of electrons in the two wires ($v_{d1} : v_{d2}$)?

<details>
<summary>Show Answer & Explanation</summary>

Since the wires are connected in series, the current $I$ is the same in both, and they have the same cross-sectional area $A = \pi r^2$. Using $I = neAv_d$, we see that $v_d \propto \frac{1}{n}$. Therefore:

$$\frac{v_{d1}}{v_{d2}} = \frac{n_2}{n_1} = \frac{4}{1}$$

The ratio of drift velocities is **$4 : 1$**.

</details>

2. What happens to the relaxation time $\tau$, conductivity $\sigma$, and resistivity $\rho$ of a metallic conductor when its temperature increases?

<details>
<summary>Show Answer & Explanation</summary>

When the temperature of a metallic conductor increases, the frequency of electron collisions with vibrating lattice ions increases. As a result, the average relaxation time $\tau$ **decreases**. Since $\sigma = \frac{ne^2\tau}{m}$, conductivity $\sigma$ **decreases**, and since $\rho = \frac{1}{\sigma} = \frac{m}{ne^2\tau}$, resistivity $\rho$ **increases**.

</details>

3. Name one device/material where the $V$-$I$ relation depends on the sign of $V$, and one material where there is more than one value of $V$ for the same current $I$.

<details>
<summary>Show Answer & Explanation</summary>

A **diode** has a $V$-$I$ relation that depends on the sign of $V$ (reversing the voltage polarity does not produce a current of the same magnitude in the opposite direction). **Gallium arsenide ($\text{GaAs}$)** exhibits a non-unique $V$-$I$ relation where more than one value of $V$ corresponds to the same current $I$ due to its negative resistance region.

</details>

