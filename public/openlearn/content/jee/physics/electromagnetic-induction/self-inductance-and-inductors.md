# Self-Inductance and Inductors

## Introduction

Whenever you flip a switch to turn off a heavy electric motor or a fluorescent tube light, you may notice a tiny spark at the switch contacts. That spark is a direct consequence of **self-inductance** the tendency of a circuit to resist any sudden change in the electric current flowing through it. Just as mass gives a mechanical object inertia against changes in velocity, self-inductance gives an electric circuit electrical inertia against changes in current.

Think of a heavy flywheel attached to a water wheel. Once the flywheel is spinning, it takes effort to speed it up, and it resists stopping immediately if you shut off the water. Similarly, a coiled wire called an **inductor** stores energy in its magnetic field and pushes back whenever you try to ramp the current up or down.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Magnetic flux ($\phi = \int \mathbf{B} \cdot d\mathbf{A}$) and its SI unit, the Weber ($\text{Wb}$).
- Faraday's law of electromagnetic induction ($\varepsilon = -\frac{d\phi}{dt}$) and Lenz's law.
- Magnetic fields inside a long solenoid ($B = \mu_0 n I$) and a toroid ($B = \frac{\mu_0 N I}{2\pi x}$).

---

## Self-Inductance and Self-Induced EMF

### Physical Meaning and Definition

When an electric current $I$ flows through a single rigid circuit (such as a loop or a coil of wire) in the absence of magnetic materials, it creates a magnetic field $\mathbf{B}$ in the surrounding space. At any point, the strength of $\mathbf{B}$ is directly proportional to the current $I$. Because magnetic flux is the surface integral of $\mathbf{B}$ over the area of the circuit, the total magnetic flux $\phi$ linking the circuit due to its own current $I$ is also directly proportional to $I$:

$$
\phi \propto I
$$

We define the **self-inductance** $L$ of the circuit as the constant of proportionality between the self-flux $\phi$ and the current $I$:

$$
\phi = L I
$$

Because the self-flux defines the positive direction for $\phi$, the self-inductance $L$ is essentially positive and depends only on the shape, size, and geometry of the circuit (not on the current $I$ itself).

### SI Unit of Self-Inductance

From $L = \frac{\phi}{I}$, the SI unit of self-inductance is Weber per ampere ($\text{Wb}/\text{A}$), which is called the **henry** (symbol $\text{H}$):

$$
1\text{ H} = 1\text{ Wb}/\text{A}
$$

### Self-Induced EMF Opposing Current Change

Suppose the current $I$ in a rigid circuit changes with time. Because $\phi = L I$ and $L$ is constant for a fixed geometry, the magnetic flux linking the circuit also changes:

$$
\frac{d\phi}{dt} = L \frac{dI}{dt}
$$

By Faraday's law of electromagnetic induction, a changing magnetic flux induces an electromotive force (EMF) $\varepsilon = -\frac{d\phi}{dt}$ in the circuit itself. Substituting $\phi = L I$ gives the **self-induced EMF**:

$$
\varepsilon = -L \frac{dI}{dt}
$$

The negative sign is a direct expression of Lenz's law:
- When the current $I$ **increases** ($\frac{dI}{dt} > 0$), $\varepsilon$ is negative, acting in a direction that opposes the growth of $I$.
- When the current $I$ **decreases** ($\frac{dI}{dt} < 0$), $\varepsilon$ is positive, acting in the same direction as $I$ to oppose its decay.

### Resistance to Sudden Current Changes

Self-inductance is the physical property of a loop or coil due to which it opposes any change in current it tries to keep the current constant. If a current tried to jump instantaneously (meaning $\Delta t \to 0$ for a finite $\Delta I$), $\frac{dI}{dt}$ would become infinite, requiring an infinite opposing EMF. Therefore, **current cannot change suddenly in an inductor**.

---

## Inductors, Circuit Symbols, and the Real Inductor Model

A circuit element specially constructed to have a definite self-inductance $L$ is called an **inductor** (often a tightly wound coil of wire).

### Circuit Symbols for Inductors

In circuit diagrams, inductors are represented according to their construction:

![Schematic circuit symbols for different types of inductors](assets/inductor-circuit-symbols.webp)
*Figure: Standard circuit symbols used to represent fixed air-core, variable, and magnetic-core inductors in schematic diagrams.*

| Inductor Type | Visual Description of Symbol | Physical Meaning |
| :--- | :--- | :--- |
| Standard (air-core) inductor | A series of coiled loops in a line | Fixed self-inductance $L$ |
| Variable inductor | Standard coiled loops crossed by a diagonal arrow | Self-inductance $L$ can be adjusted |
| Ferromagnetic-core inductor | Standard coiled loops with parallel straight lines adjacent to them | Core of ferromagnetic material increases the magnetic flux and inductance |

### Equivalent Circuit of a Real Inductor

An ideal inductor has pure inductance $L$ and zero electrical resistance. In practice, however, the wire used to wind the coil always has some unavoidable internal resistance $R$. 

![Equivalent circuit diagrams for passive components including an inductor with series resistance](assets/real-inductor-equivalent-circuit.webp)
*Figure: Equivalent circuit representation showing how a real passive inductor is modeled with an ideal inductance in series with parasitic resistance.*

Therefore, a real inductor behaves like a pure inductance $L$ connected in series with its internal resistance $R$. Once the direction of current $I$ is chosen, traversing the real inductor in the direction of $I$ gives a total potential drop $V$ equal to the sum of the inductive drop and the resistive drop:

$$
V = L \frac{dI}{dt} + R I
$$

Notice the signs carefully:
- If $I$ is increasing ($\frac{dI}{dt} > 0$), the pure inductor acts like an opposing EMF of magnitude $L\frac{dI}{dt}$, so the potential drops by $L\frac{dI}{dt}$ along the direction of $I$.
- If $I$ is decreasing ($\frac{dI}{dt} < 0$), $L\frac{dI}{dt}$ is negative, so the potential actually rises across the pure inductor along the direction of $I$ as the inductor tries to maintain the current.

---

## Self-Inductance of a Long Solenoid

Let us derive the self-inductance $L$ of a long cylindrical solenoid of length $l$, radius $r$, cross-sectional area $A = \pi r^2$, and volume $V = l A$. Suppose the solenoid has $n$ turns per unit length, so the total number of turns is $N = n l$, and it is long enough that $l \gg r$ (end effects are negligible).

![Cross-sectional diagram of a solenoid and its magnetic field lines](assets/solenoid-magnetic-field.webp)
*Figure: Cross-section of a cylindrical solenoid showing current flowing out of the top windings and into the bottom windings, producing nearly uniform magnetic field lines along the interior axis.*

### Step 1: Magnetic Field Inside the Solenoid

When a current $i$ flows through the solenoid, the uniform magnetic field inside the core is:

$$
B = \mu_0 n i
$$

### Step 2: Magnetic Flux Through One Turn and Total Flux

Each circular turn has area $A$ perpendicular to $\mathbf{B}$, so the magnetic flux through a single turn is:

$$
\phi = B A = \mu_0 n i A
$$

Because the solenoid has $N = n l$ turns in total, the total magnetic flux linkage through the entire solenoid is:

$$
\Phi_{\text{total}} = N \phi = (n l)(\mu_0 n i A) = \mu_0 n^2 i A l
$$

### Step 3: Self-Inductance and Inductance per Unit Volume

Using the definition $L = \frac{\Phi_{\text{total}}}{i}$, we divide by $i$:

$$
L = \mu_0 n^2 l A
$$

Since the volume of the solenoid's interior is $V = l A$ and the circular cross-sectional area is $A = \pi r^2$, we can write $L$ in three equivalent forms:

$$
L = \mu_0 n^2 l A = \mu_0 n^2 V = \mu_0 n^2 \pi r^2 l
$$

Dividing both sides by the volume $V = l A$ gives the **inductance per unit volume** of a long solenoid:

$$
\frac{L}{V} = \mu_0 n^2
$$

Notice that $L$ depends purely on the geometry ($n$, $l$, $r$) and the permeability of free space $\mu_0$, and is completely independent of the current $i$.

---

## Self-Inductance of a Toroid and the Thin-Toroid Limit

A **toroid** is a solenoid bent into a closed ring (doughnut shape). Consider a toroid with $N$ total turns and a rectangular cross-section of inner radius $a$, outer radius $b$, and height $h$. Unlike an infinitely long straight solenoid, the magnetic field inside a toroid is not uniform across its cross-section it is stronger near the inner radius $a$ and weaker near the outer radius $b$.

![Diagram of a toroidal inductor with a rectangular cross-section and confined magnetic field](content/jee/physics/magnetic-properties-of-matter/assets/toroid-magnetic-field.webp)
*Figure: Toroidal inductor of rectangular cross-section illustrating the winding current directions and the circumferential magnetic field confined within the core.*

### Step 1: Magnetic Field and Flux Integral

At a radial distance $x$ from the center of the toroid ($a \le x \le b$), the magnetic field produced by a current $I$ is:

$$
B(x) = \frac{\mu_0 N I}{2 \pi x}
$$

Consider a thin vertical strip of the rectangular cross-section at radius $x$, with width $dx$ and height $h$. Its area is $dA = h\,dx$, and the flux through one turn is obtained by integrating from $x = a$ to $x = b$:

$$
\phi = \int_a^b B \cdot dA = \int_a^b \frac{\mu_0 N I}{2 \pi x} h\,dx = \frac{\mu_0 N I h}{2 \pi} \ln\left(\frac{b}{a}\right)
$$

### Step 2: Exact Self-Inductance of the Toroid

The total flux linkage for $N$ turns is $N\phi$, so the self-inductance $L = \frac{N\phi}{I}$ is:

$$
L = \frac{N}{I} \int_a^b \frac{\mu_0 N I}{2\pi x} h\,dx = \frac{\mu_0 N^2 h}{2\pi} \ln\left(\frac{b}{a}\right)
$$

### Step 3: Thin-Toroid Limit ($b - a \ll a$)

When the toroid is very thin compared to its inner radius ($b - a \ll a$), we can rewrite the logarithm as:

$$
\ln\left(\frac{b}{a}\right) = \ln\left(1 + \frac{b - a}{a}\right)
$$

Using the small-argument approximation $\ln(1 + u) \approx u$ for $|u| \ll 1$:

$$
\ln\left(1 + \frac{b - a}{a}\right) \approx \frac{b - a}{a}
$$

Substituting this into the exact toroid formula gives:

$$
L \approx \frac{\mu_0 N^2 h (b - a)}{2 \pi a}
$$

Since the rectangular cross-sectional area of the toroid is $A = h(b - a)$, this simplifies to:

$$
L = \frac{\mu_0 N^2 A}{2 \pi a}
$$

Now let us find the inductance per unit length along the toroid's circumference $2\pi a$. Let $n = \frac{N}{2\pi a}$ be the number of turns per unit length:

$$
\frac{L}{2\pi a} = \mu_0 \left(\frac{N}{2\pi a}\right)^2 A = \mu_0 n^2 A
$$

This matches $\frac{L}{l} = \mu_0 n^2 A$, the exact inductance per unit length of an infinitely long straight solenoid! Physically, a very thin toroid looks locally like a straight solenoid with negligible curvature.

---

## Progressive Worked Examples

### Example 1: Potential Difference Across a Branch Containing an Inductor

A circuit branch $AB$ carries a current $i = 2\text{ A}$ from $A$ to $B$ through three elements in series: an ideal inductor $L = 1\text{ H}$, a $5\text{ V}$ cell (with its positive terminal toward $A$ and negative terminal toward $B$), and a $2\,\Omega$ resistor. Find the potential difference $V_A - V_B$ if:
1. $i = 2\text{ A}$ and is constant.
2. $i = 2\text{ A}$ and is increasing at $1\text{ A/s}$.
3. $i = 2\text{ A}$ and is decreasing at $1\text{ A/s}$.

**Idea / Strategy:** Apply Kirchhoff's Voltage Law (KVL) from $A$ to $B$ in the direction of the current $i$. Use $-L\frac{di}{dt}$ for the potential change across the inductor, $-5\text{ V}$ for moving from $+$ to $-$ across the cell, and $-iR$ for moving along the current through the resistor.

**Solution:**

Writing KVL from $A$ to $B$:

$$
V_A - L \frac{di}{dt} - 5 - i R = V_B
$$

Substituting $L = 1\text{ H}$ and $R = 2\,\Omega$:

$$
V_A - V_B = 1 \cdot \frac{di}{dt} + 5 + 2i
$$

1. **Constant current** ($i = 2\text{ A}$, $\frac{di}{dt} = 0$):

$$
V_A - V_B = 1(0) + 5 + 2(2) = 9\text{ V}
$$

2. **Increasing current** ($i = 2\text{ A}$, $\frac{di}{dt} = +1\text{ A/s}$):

$$
V_A - V_B = 1(1) + 5 + 2(2) = 10\text{ V}
$$

3. **Decreasing current** ($i = 2\text{ A}$, $\frac{di}{dt} = -1\text{ A/s}$):

$$
V_A - V_B = 1(-1) + 5 + 2(2) = 8\text{ V}
$$

---

### Example 2: Self-Inductance and Induced EMF of a Long Solenoid

An air-core solenoid of length $l = 0.5\text{ m}$ and radius $r = 0.02\text{ m}$ is wound with $n = 1000\text{ turns/m}$.
1. Calculate its self-inductance $L$.
2. Find the magnitude of the self-induced EMF when the current changes at a rate of $5\text{ A/s}$.

**Idea / Strategy:** Since $l \gg r$, use the long-solenoid formula $L = \mu_0 n^2 \pi r^2 l$, then apply $|\varepsilon| = L\left|\frac{dI}{dt}\right|$.

**Solution:**

1. Given $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ (wait: let us express $\mu_0 = 4\pi \times 10^{-7}\text{ H/m}$), $n = 10^3\text{ m}^{-1}$, $r = 2 \times 10^{-2}\text{ m}$, and $l = 0.5\text{ m}$:

$$
L = \mu_0 n^2 \pi r^2 l = (4\pi \times 10^{-7})(10^3)^2 \pi (2 \times 10^{-2})^2 (0.5)
$$

$$
L = 4\pi^2 \times 10^{-1} \times 4 \times 10^{-4} \times 0.5 = 8\pi^2 \times 10^{-5}\text{ H} \approx 7.90 \times 10^{-4}\text{ H}
$$

2. With $\left|\frac{dI}{dt}\right| = 5\text{ A/s}$:

$$
|\varepsilon| = L \left|\frac{dI}{dt}\right| \approx (7.90 \times 10^{-4})(5) = 3.95 \times 10^{-3}\text{ V} = 3.95\text{ mV}
$$

---

### Example 3: Toroid Inductance   Exact Formula vs. Thin-Toroid Limit

A toroid of rectangular cross-section has inner radius $a = 10\text{ cm}$, outer radius $b = 12\text{ cm}$, height $h = 2\text{ cm}$, and $N = 500$ turns. Compare the self-inductance $L$ calculated from the exact toroid formula with the thin-toroid approximation.

**Idea / Strategy:** Compute $L_{\text{exact}} = \frac{\mu_0 N^2 h}{2\pi}\ln\left(\frac{b}{a}\right)$ and compare it to $L_{\text{thin}} = \frac{\mu_0 N^2 A}{2\pi a}$ where $A = h(b - a)$.

**Solution:**

Convert dimensions to meters: $a = 0.10\text{ m}$, $b = 0.12\text{ m}$, $h = 0.02\text{ m}$.

1. **Exact formula:**

$$
L_{\text{exact}} = \frac{\mu_0 N^2 h}{2\pi} \ln\left(\frac{b}{a}\right) = \frac{(4\pi \times 10^{-7})(500)^2 (0.02)}{2\pi} \ln\left(\frac{0.12}{0.10}\right)
$$

$$
L_{\text{exact}} = (2 \times 10^{-7})(2.5 \times 10^5)(0.02) \ln(1.2) = 1.0 \times 10^{-3} \ln(1.2)\text{ H} \approx 1.82 \times 10^{-4}\text{ H}
$$

2. **Thin-toroid approximation:**

The cross-sectional area is $A = h(b - a) = (0.02)(0.12 - 0.10) = 4 \times 10^{-4}\text{ m}^2$.

$$
L_{\text{thin}} = \frac{\mu_0 N^2 A}{2\pi a} = \frac{(4\pi \times 10^{-7})(2.5 \times 10^5)(4 \times 10^{-4})}{2\pi (0.10)} = 2.00 \times 10^{-4}\text{ H}
$$

The thin-toroid approximation overestimates $L$ slightly because it treats the magnetic field across the entire cross-section as equal to its maximum value at the inner radius $a$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Self-inductance (definition) | $\phi = L I$ | $\phi$ is total self-flux ($\text{Wb}$), $I$ is current ($\text{A}$), $L$ is in henry ($\text{H} = \text{Wb}/\text{A}$) |
| Self-induced EMF | $\varepsilon = -L \frac{dI}{dt}$ | Opposes the change in current ($\text{V}$) |
| Potential drop across real inductor | $V = L \frac{dI}{dt} + R I$ | Pure inductance $L$ in series with internal resistance $R$ ($\text{V}$) |
| Magnetic field in long solenoid | $B = \mu_0 n i$ | $n$ is turns per unit length ($\text{m}^{-1}$), $B$ in tesla ($\text{T}$) |
| Self-inductance of long solenoid | $L = \mu_0 n^2 l A = \mu_0 n^2 V = \mu_0 n^2 \pi r^2 l$ | Valid for $l \gg r$; $V = l A$ is interior volume ($\text{H}$) |
| Inductance per unit volume (solenoid) | $\frac{L}{V} = \mu_0 n^2$ | Depends only on $n$ and $\mu_0$ ($\text{H}/\text{m}^3$) |
| Self-inductance of toroid (exact) | $L = \frac{\mu_0 N^2 h}{2\pi} \ln\left(\frac{b}{a}\right)$ | Rectangular cross-section: inner radius $a$, outer radius $b$, height $h$ ($\text{H}$) |
| Thin-toroid limit ($b - a \ll a$) | $L = \frac{\mu_0 N^2 A}{2\pi a}$, $\frac{L}{2\pi a} = \mu_0 n^2 A$ | Reduces to long-solenoid inductance per unit length |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| Thinking self-inductance $L$ depends on the current $I$ because $L = \frac{\phi}{I}$. | Since $\phi \propto I$, the current cancels out. $L$ depends **only on the geometry** (shape, size, number of turns) and core material. |
| Confusing total turns $N$ with turns per unit length $n$ in the solenoid formula and writing $L = \mu_0 N^2 l A$. | $n = \frac{N}{l}$ is turns **per unit length**. In terms of total turns $N$, $L = \frac{\mu_0 N^2 A}{l}$, whereas in terms of $n$, $L = \mu_0 n^2 l A$. |
| Assuming the potential drop across an inductor is always $+L\left|\frac{dI}{dt}\right|$ in the direction of current. | The drop in the direction of $I$ is $L\frac{dI}{dt}$, which is **positive** when $I$ is increasing ($\frac{dI}{dt} > 0$) and **negative** (a potential rise) when $I$ is decreasing ($\frac{dI}{dt} < 0$). |
| Using the uniform-field formula $B = \mu_0 n I$ for a thick toroid. | In a toroid, $B = \frac{\mu_0 N I}{2\pi x}$ varies with radius $x$, so you must integrate over $x \in [a, b]$ to get $\ln(b/a)$ unless $b - a \ll a$. |

---

## Quick Check (Try It Yourself)

1. A coil has a self-inductance of $L = 0.4\text{ H}$. If the current through it decreases uniformly from $5\text{ A}$ to $1\text{ A}$ in $0.2\text{ s}$, find the magnitude and sense of the self-induced EMF.

<details>
<summary>Show Answer & Explanation</summary>

The rate of change of current is:

$$\frac{dI}{dt} = \frac{1 - 5}{0.2} = -20\text{ A/s}$$

Using $\varepsilon = -L\frac{dI}{dt}$:

$$
\varepsilon = -(0.4)(-20) = +8\text{ V}
$$

The magnitude of the induced EMF is $8\text{ V}$, and its positive sign indicates it acts in the same direction as the current to oppose its decrease.

</details>

2. A long solenoid of length $l$ and radius $r$ has self-inductance $L$. If its radius $r$ is doubled and its length $l$ is halved while keeping the turns per unit length $n$ constant, what is its new self-inductance?

<details>
<summary>Show Answer & Explanation</summary>

For a long solenoid, $L = \mu_0 n^2 \pi r^2 l$.

Replacing $r$ by $2r$ and $l$ by $\frac{l}{2}$ while keeping $n$ constant:

$$
L' = \mu_0 n^2 \pi (2r)^2 \left(\frac{l}{2}\right) = 4 \cdot \frac{1}{2} \left(\mu_0 n^2 \pi r^2 l\right) = 2L
$$

The new self-inductance is $2L$.

</details>

3. A real inductor has inductance $L = 0.5\text{ H}$ and internal resistance $R = 4\,\Omega$. At an instant when the current is $I = 3\text{ A}$ and increasing at $10\text{ A/s}$, what is the potential drop across the inductor in the direction of current?

<details>
<summary>Show Answer & Explanation</summary>

The potential drop across a real inductor in the direction of current is:

$$
V = L \frac{dI}{dt} + R I
$$

Substituting $L = 0.5\text{ H}$, $\frac{dI}{dt} = +10\text{ A/s}$, $R = 4\,\Omega$, and $I = 3\text{ A}$:

$$
V = (0.5)(10) + (4)(3) = 5 + 12 = 17\text{ V}
$$

</details>

