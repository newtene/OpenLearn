## Introduction

Every modern electronic device from smartphone chargers and solar panels to LEDs and computer processors relies on a tiny semiconductor boundary called a **P-N junction**. Unlike a simple copper wire that conducts electricity equally well in both directions, a P-N junction acts like a **one-way valve for electric current**: it lets current flow easily in one direction and blocks it in the opposite direction.

Think of a P-N junction like a **one-way swing door** at a subway station. When you push from the allowed side, the door swings open effortlessly and a crowd flows through. When you push from the wrong side, the door presses tighter against its frame, blocking the crowd. In electronics, this one-way behavior allows us to convert alternating current (AC) from wall outlets into direct current (DC) for our devices, regulate voltages, and build digital logic circuits.

Before diving into this lesson, you should be comfortable with:
- **P-type semiconductors** (doped with trivalent impurities; majority carriers are **holes**) and **N-type semiconductors** (doped with pentavalent impurities; majority carriers are **free electrons**).
- Basic concepts of **electric potential**, **electric field** ($E = V/d$), and **Ohm's law** ($R = V/I$).

---

## Techniques for Making a P-N Junction

You cannot make a working P-N junction simply by pressing a piece of P-type silicon against a piece of N-type silicon microscopic air gaps and crystal discontinuities at the surface would ruin the junction. Instead, the P-type and N-type regions must be formed within a **single continuous crystal lattice**. Two primary laboratory and industrial techniques are used:

### 1. Alloy Method (Alloy Junction)

In the alloy method, a small pellet of a **Group III (trivalent) impurity** such as **indium** is placed onto a wafer of $n$-type germanium ($n$-Ge) or $n$-type silicon ($n$-Si) and heated until it melts. As the molten indium dissolves a thin surface layer of the $n$-type crystal and then cools, it recrystallizes as a P-type region, forming a P-N junction right inside the single crystal.

Alternatively, a small piece of a **Group V (pentavalent) impurity** such as **arsenic** can be placed on a $p$-type semiconductor and melted to create an N-type layer and form the P-N junction.

### 2. Diffusion Junction

In the diffusion method considered the best doping technique for precise control a heated **P-type semiconductor** wafer is placed in a chamber containing **pentavalent impurity vapors**. The impurity atoms diffuse into the heated P-type crystal, converting its outer layer into N-type material and creating a smooth P-N junction.

Conversely, an **N-type Ge or Si** wafer can be heated inside a vacuum chamber exposed to **aluminum (Al) vapors** (a trivalent impurity), which diffuse into the surface to form a diffused P-type layer and a P-N junction.

*(Note: A third method, the **epitaxial or vapor-deposited junction**, grows a fresh $n$-Si layer directly onto a $p$-Si wafer by decomposing silane gas mixed with phosphorus vapors at high temperature.)*

---

## The Unbiased P-N Junction (Zero Bias)

What happens inside a P-N junction the instant it is formed, before any battery is connected?

![Diagram showing diffusion of holes and electrons across a p-n junction, uncovered space charges, electric field, and drift current](assets/pn-junction-diffusion-drift.webp)
*Figure: Diffusion of majority carriers across the junction uncovers fixed space charges, creating an internal electric field that drives an opposing drift current.*

### Diffusion and Formation of the Depletion Layer

Immediately after formation:
- The **P-region** has mobile majority **holes** and **immobile negatively charged impurity (acceptor) ions**.
- The **N-region** has mobile majority **free electrons** and **immobile positively charged impurity (donor) ions**.

Because there is a sharp concentration difference across the boundary many holes on the P-side, almost none on the N-side, and many free electrons on the N-side, almost none on the P-side **diffusion** begins:
1. Holes diffuse from the **P-side to the N-side**.
2. Free electrons diffuse from the **N-side to the P-side**.

When a free electron leaves the N-side, it uncovers a fixed positive ion near the junction. When a hole leaves the P-side (or an electron recombines with it), it uncovers a fixed negative ion near the junction. This creates a narrow region on both sides of the junction containing **only immobile positive and negative ions**, completely depleted of mobile charge carriers (no free electrons and no holes). This region is called the **depletion layer**.

The width $d$ of the depletion layer is typically:

$$
d \approx 10^{-6}\text{ m}
$$

How does the depletion layer width change with doping and temperature?
- **Effect of doping:** As doping concentration **increases**, the depletion layer width **decreases** (fewer atomic layers need to be uncovered to build the same opposing electric field).
- **Effect of temperature:** As temperature **increases**, the depletion layer width **increases**.
- **Non-ohmic nature:** A P-N junction is **non-ohmic** because the relationship between current $I$ and voltage $V$ is nonlinear.

### Potential Barrier and Barrier Electric Field

The uncovered positive ions on the N-side and negative ions on the P-side set up an internal **electric field** directed from the **N-side to the P-side**. This internal field opposes further diffusion of majority carriers. As more ions are uncovered, the electric field grows stronger until diffusion gradually slows down and eventually stops.

The potential difference developed across the depletion layer due to these immobile ions is called the **potential barrier** (or **contact potential**, $V_0$ or $V_B$). Its typical values at room temperature are:
- **Germanium ($\text{Ge}$):** $V_B \approx 0.3\text{ V}$
- **Silicon ($\text{Si}$):** $V_B \approx 0.7\text{ V}$

Even though the barrier voltage is less than $1\text{ V}$, it acts across a microscopic thickness of about $10^{-6}\text{ m}$, producing a remarkably strong **barrier electric field**:

$$
E = \frac{V}{d}
$$

Taking a typical barrier potential $V \approx 0.5\text{ V}$ and depletion width $d \approx 10^{-6}\text{ m}$:

$$
E = \frac{0.5}{10^{-6}} \approx 10^{5}\text{ V/m}
$$

This strong internal electric field prevents majority carriers from crossing the barrier region at zero bias.

### Diffusion Current vs. Drift Current at Zero Bias

Even at equilibrium (zero external voltage), two tiny opposite currents exist across the junction:
1. **Diffusion current** (from **P to N** side): Caused by majority carriers with enough thermal energy to overcome the potential barrier.
2. **Drift current** (from **N to P** side): Caused by thermally generated minority carriers (electrons in P-side, holes in N-side) that are swept across the junction by the barrier electric field.

When **no external bias** is applied:

$$
\text{Diffusion current} = \text{Drift current}
$$

Because these two currents are equal in magnitude and opposite in direction, the **net (total) current is zero**.

---

## Biasing a P-N Junction

Connecting an external DC voltage source (battery) across a P-N junction is called **biasing**. Depending on which terminal of the battery connects to the P-side and N-side, we get two distinct modes of operation.

```mermaid
flowchart TD
    A["External Voltage V Applied to P-N Junction"] --> B["Forward Bias: P to (+), N to (-)"]
    A --> C["Reverse Bias: P to (-), N to (+)"]
    B --> B1["Opposes barrier potential VB"]
    B1 --> B2["Barrier & depletion width DECREASE"]
    B2 --> B3["Majority carrier current flows (mA)"]
    C --> C1["Aids barrier potential VB"]
    C1 --> C2["Barrier & depletion width INCREASE"]
    C2 --> C3["Only minority carrier current flows (μA / nA)"]
```

### Forward Bias (FB)

A P-N junction is **forward biased** when the **P-side is connected to the positive terminal** and the **N-side is connected to the negative terminal** of the external battery $V$.

![Diagram of a forward-biased p-n junction showing reduced depletion zone and opposing external electric field](assets/pn-junction-forward-bias.webp)
*Figure: Under forward bias, the external field opposes the internal barrier field, narrowing the depletion zone and allowing majority-carrier conduction.*

- **Effect on potential barrier:** The applied voltage $V$ opposes the internal barrier potential $V_B$. As a result, the **effective potential barrier decreases** ($V_{\text{eff}} = V_B - V$), and the **depletion layer width decreases**.
- **Current flow:** Because the barrier is lowered, large numbers of majority carriers (holes from P to N, electrons from N to P) easily cross the junction.
- **Order of current:** The forward current is principally due to **majority charge carriers** and is large, in the order of **milliamperes ($\text{mA}$)**.

### Reverse Bias (RB)

A P-N junction is **reverse biased** when the **P-side is connected to the negative terminal** and the **N-side is connected to the positive terminal** of the external battery $V$.

- **Effect on potential barrier:** The applied voltage $V$ acts in the **same direction** as the internal barrier potential $V_B$. As a result, the **effective potential barrier increases** ($V_{\text{eff}} = V_B + V$), and the **depletion layer width increases**.
- **Current flow:** Majority carriers are pulled away from the junction, so **no majority carriers can cross**. Only **minority carriers** are drifted across the junction by the strengthened field.
- **Reverse saturation current:** The reverse current is due to minority carriers, is **very small** in the order of **microamperes ($\mu\text{A}$) for Ge** and **nanoamperes ($\text{nA}$) for Si** and remains **nearly constant** with increasing reverse voltage. This nearly constant current is called the **reverse saturation current**.
- **Reverse breakdown:** If the reverse bias voltage is increased beyond a critical high value called the **breakdown voltage ($V_B$)**, the depletion layer breaks down and the reverse current increases very sharply. Reverse breakdown occurs via two mechanisms: **Zener breakdown** (high electric field directly breaks covalent bonds in heavily doped, thin-depletion junctions) and **Avalanche breakdown** (high-velocity minority carriers collide with lattice atoms to break covalent bonds in a chain reaction in lightly doped, thick-depletion junctions).

---

## Comparison of Forward Bias and Reverse Bias

The table below summarizes all key differences between forward bias and reverse bias for a P-N junction diode:

| Property | Forward Bias (FB) | Reverse Bias (RB) |
|---|---|---|
| **Battery connection** | P-side positive ($+$), N-side negative ($-$) | P-side negative ($-$), N-side positive ($+$) |
| **Potential barrier** | Reduces | Increases |
| **Depletion layer width** | Decreases | Increases |
| **Junction resistance** | Very small; $R_f = \frac{\Delta V_f}{\Delta I_f} \approx 100\ \Omega$ | Very high; $R_r = \frac{\Delta V_r}{\Delta I_r} \approx 10^{6}\ \Omega$ |
| **Resistance ratio ($R_r / R_f$)** | $\text{Ge}: 10^{3} : 1$ | $\text{Si}: 10^{4} : 1$ |
| **Current magnitude** | Large, order of $\text{mA}$ | Very small, order of $\mu\text{A}$ (Ge) or $\text{nA}$ (Si) |
| **Primary charge carriers** | Majority carriers | Minority carriers |
| **Characteristic threshold voltage** | Knee / cut-in voltage: $\text{Ge} \approx 0.3\text{ V}$, $\text{Si} \approx 0.7\text{ V}$ | Breakdown voltage: $\text{Ge} \approx 25\text{ V}$, $\text{Si} \approx 35\text{ V}$ |

---

## V-I Characteristic Curves and Diode Resistance

To study how a P-N junction behaves experimentally, we plot the **V-I characteristic curve** with voltage $V$ on the horizontal axis and current $I$ on the vertical axis.

![P-N junction diode V-I characteristic curve showing forward-biased, reverse-biased, and breakdown regions](content/jee/physics/experimental-physics/assets/diode-iv-curve.webp)
*Figure: Typical V-I characteristic curve of a P-N junction diode illustrating the forward knee voltage, reverse saturation region, and reverse breakdown.*

### Forward Characteristic Curve

When forward voltage $V_f$ is increased from $0\text{ V}$ in small steps:
- Initially, for $V_f$ below the barrier potential, the current is almost zero because the potential barrier still opposes majority carriers.
- Once $V_f$ reaches the **knee voltage** (or **cut-in voltage**, $\approx 0.3\text{ V}$ for Ge and $\approx 0.7\text{ V}$ for Si), the barrier potential is completely eliminated, the diode offers very low resistance, and the forward current $I_f$ (in $\text{mA}$) **increases very sharply**.

From the forward V-I curve, we define two resistances:
1. **Static (DC) resistance:** The ratio of forward voltage to forward current at a specific operating point:

$$
R = \frac{V_F}{I_F}
$$

2. **Dynamic (AC) resistance:** The ratio of a small change in forward voltage to the corresponding change in forward current:

$$
r = R_f = \frac{\Delta V_F}{\Delta I_F}
$$

### Reverse Characteristic Curve

In reverse bias, a **microammeter** is used because the current is tiny:
- As reverse voltage $V_r$ increases from $0\text{ V}$, the reverse current $I_r$ (in $\mu\text{A}$) quickly reaches a tiny, nearly flat plateau the **reverse saturation current** showing that the diode's reverse resistance $R_r = \frac{\Delta V_r}{\Delta I_r} \approx 10^{6}\ \Omega$ is extremely high.
- When $V_r$ reaches the **breakdown voltage** ($25\text{ V}$ for Ge, $35\text{ V}$ for Si), the reverse current shoots up sharply.

---

## Ideal Diode Model

In circuit analysis, we often simplify a real P-N junction diode using the **ideal diode model**, which ignores the small knee voltage and forward resistance:

| Bias Condition | Forward Resistance | Switch Equivalent |
|---|---|---|
| **Forward Bias** ($V_P > V_N$) | $R_f = 0$ | **'ON' switch** (closed circuit, zero voltage drop) |
| **Reverse Bias** ($V_P < V_N$) | $R_f = \infty$ | **'OFF' switch** (open circuit, zero current) |

---

## Worked Examples

### Example 1: Barrier Electric Field Across a Depletion Layer

A silicon P-N junction has a potential barrier of $0.7\text{ V}$ and a depletion layer width of $1.4 \times 10^{-6}\text{ m}$. Calculate the magnitude of the barrier electric field inside the depletion region.

**Idea / Strategy:** Use the relation $E = \frac{V}{d}$ between barrier potential $V$, depletion width $d$, and barrier electric field $E$.

Given:
- Potential barrier, $V = 0.7\text{ V}$
- Depletion layer width, $d = 1.4 \times 10^{-6}\text{ m}$

Substitute into the electric field formula:

$$
E = \frac{V}{d} = \frac{0.7}{1.4 \times 10^{-6}} = 0.5 \times 10^{6}\text{ V/m} = 5 \times 10^{5}\text{ V/m}
$$

The barrier electric field is $5 \times 10^{5}\text{ V/m}$, directed from the N-side to the P-side.

---

### Example 2: Static and Dynamic Forward Resistance from V-I Data

In a forward-bias experiment on a P-N junction diode, the forward current is $10\text{ mA}$ at $V_F = 0.70\text{ V}$ and rises to $20\text{ mA}$ at $V_F = 0.80\text{ V}$. Find:
1. The static resistance at $V_F = 0.70\text{ V}$.
2. The dynamic forward resistance $R_f$ between these two points.

**Idea / Strategy:** Apply $R = \frac{V_F}{I_F}$ for static resistance and $R_f = \frac{\Delta V_F}{\Delta I_F}$ for dynamic resistance, remembering to convert $\text{mA}$ to $\text{A}$.

1. **Static resistance at $V_F = 0.70\text{ V}$:**

$$
I_F = 10\text{ mA} = 10 \times 10^{-3}\text{ A} = 0.01\text{ A}
$$

$$
R = \frac{V_F}{I_F} = \frac{0.70}{0.01} = 70\ \Omega
$$

2. **Dynamic forward resistance:**

$$
\Delta V_F = 0.80\text{ V} - 0.70\text{ V} = 0.10\text{ V}
$$

$$
\Delta I_F = 20\text{ mA} - 10\text{ mA} = 10\text{ mA} = 10 \times 10^{-3}\text{ A}
$$

$$
R_f = \frac{\Delta V_F}{\Delta I_F} = \frac{0.10}{10 \times 10^{-3}} = 10\ \Omega
$$

Notice that the dynamic resistance ($10\ \Omega$) is much smaller than the static resistance ($70\ \Omega$) because the V-I curve is steep above the knee voltage.

---

### Example 3: Ideal Diode in a DC Circuit

An ideal P-N junction diode is connected in series with a $500\ \Omega$ resistor and a $10\text{ V}$ DC battery. Find the current through the resistor when:
1. The P-side is connected to the positive terminal of the battery.
2. The P-side is connected to the negative terminal of the battery.

**Idea / Strategy:** Model the ideal diode as an `'ON'` switch ($R_f = 0$) in forward bias and an `'OFF'` switch ($R_f = \infty$) in reverse bias.

1. **P-side to positive terminal (Forward Bias):**
The ideal diode acts as a closed `'ON'` switch with $R_f = 0$. The entire $10\text{ V}$ drops across the $500\ \Omega$ resistor:

$$
I = \frac{V}{R} = \frac{10\text{ V}}{500\ \Omega} = 0.02\text{ A} = 20\text{ mA}
$$

2. **P-side to negative terminal (Reverse Bias):**
The ideal diode acts as an open `'OFF'` switch with $R_f = \infty$. No current can flow through the circuit:

$$
I = 0\text{ A}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Barrier electric field | $E = \frac{V}{d}$ | $V$: barrier potential ($\text{V}$), $d$: depletion width ($\approx 10^{-6}\text{ m}$), $E$ in $\text{V/m}$ ($\approx 10^{5}\text{ V/m}$) |
| Static forward resistance | $R = \frac{V_F}{I_F}$ | Ratio of DC forward voltage to forward current ($\Omega$) |
| Dynamic forward resistance | $R_f = \frac{\Delta V_F}{\Delta I_F}$ | Slope-inverse in forward bias ($\approx 100\ \Omega$) |
| Reverse resistance | $R_r = \frac{\Delta V_r}{\Delta I_r}$ | Ratio of change in reverse voltage to reverse current ($\approx 10^{6}\ \Omega$) |
| Resistance ratio ($R_r / R_f$) | $\frac{R_r}{R_f} = 10^{3} : 1\ (\text{Ge}),\ 10^{4} : 1\ (\text{Si})$ | Dimensionless ratio of reverse to forward resistance |
| Ideal diode (FB / RB) | $R_f = 0\ (\text{FB}),\ R_f = \infty\ (\text{RB})$ | `'ON'` switch in forward bias; `'OFF'` switch in reverse bias |

---

## Common Mistakes and JEE Traps

1. **Confusing the direction of the barrier electric field:**
   - **Wrong:** Thinking the barrier field points from P to N because holes are positive.
   - **Right:** Uncovered positive donor ions sit on the **N-side** and uncovered negative acceptor ions sit on the **P-side**, so the barrier electric field points from **N to P**.

2. **Thinking depletion width increases with doping:**
   - **Wrong:** Assuming more dopant atoms create a wider depletion layer.
   - **Right:** Higher doping means more charge per unit volume, so fewer layers of ions are needed to stop diffusion therefore, **depletion layer width decreases as doping increases** (and **increases as temperature increases**).

3. **Treating a P-N junction as an ohmic conductor:**
   - **Wrong:** Assuming $R_f$ is constant for all forward voltages.
   - **Right:** A P-N junction is **non-ohmic**; its V-I curve is nonlinear, so static resistance ($V_F/I_F$) differs from dynamic resistance ($\Delta V_F/\Delta I_F$).

4. **Mixing up majority and minority carrier currents:**
   - **Wrong:** Assuming zero current flows in reverse bias for a real diode, or that forward current is due to minority carriers.
   - **Right:** Real diodes in reverse bias carry a tiny **minority-carrier** reverse saturation current ($\mu\text{A}$ for Ge, $\text{nA}$ for Si). Only an **ideal** diode has $I = 0$ in reverse bias. Forward bias carries **majority-carrier** current ($\text{mA}$).

---

## Quick Check (Try It Yourself)

1. In an unbiased P-N junction, why is the net current zero even though both diffusion and drift occur?

<details>
<summary>Show Answer & Explanation</summary>

At zero bias, the **diffusion current** (majority carriers moving from P to N) and the **drift current** (minority carriers swept from N to P by the barrier electric field) are **equal in magnitude and opposite in direction**. Therefore, they cancel each other out, making the net current zero.

</details>

2. What happens to the potential barrier and depletion layer width when a P-N junction is (a) forward biased and (b) reverse biased?

<details>
<summary>Show Answer & Explanation</summary>

- **(a) Forward Bias (P positive, N negative):** The applied voltage opposes the barrier potential, so both the **effective potential barrier** and the **depletion layer width decrease**.
- **(b) Reverse Bias (P negative, N positive):** The applied voltage aids the barrier potential, so both the **effective potential barrier** and the **depletion layer width increase**.

</details>

3. A silicon P-N junction diode has a forward dynamic resistance of $50\ \Omega$. Using the typical $R_r / R_f$ ratio for silicon, estimate its reverse resistance $R_r$.

<details>
<summary>Show Answer & Explanation</summary>

For silicon, the typical ratio of reverse resistance to forward resistance is:

$$
\frac{R_r}{R_f} = 10^{4} : 1
$$

Given $R_f = 50\ \Omega$:

$$
R_r = 10^{4} \times 50\ \Omega = 5 \times 10^{5}\ \Omega
$$

</details>

