# Capacitance and Isolated Conductors

## Introduction

Have you ever wondered why a camera flash can release a huge burst of energy in a fraction of a second, or how electronic circuits store electric charge for quick use? At the heart of these devices is the concept of **capacitance** a measure of how effectively a conductor can store electric charge for a given rise in electric potential.

Think of an **isolated conductor** like a water tank. If you pour water into a narrow tank, the water level rises rapidly; if you pour the same amount of water into a wide tank, the water level rises only slightly. In electrostatics:
- **Electric charge ($Q$)** is like the volume of water poured in.
- **Electric potential ($V$)** is like the water level.
- **Capacitance ($C$)** is like the cross-sectional area (capacity) of the tank it tells you how much charge the conductor can hold per unit rise in potential.

Before starting this lesson, you should be familiar with basic electrostatics concepts: electric charge ($Q$, measured in coulombs), electric potential ($V$, measured in volts), and the potential of a charged conducting sphere ($V = \frac{1}{4\pi\varepsilon_0}\frac{Q}{R}$).

---

## Capacitance of an Isolated Conductor

An **isolated conductor** is a conductor of finite dimensions placed far away from all other conductors and charges, so that the electric potential at infinity can be taken as zero.

When you add positive charge $Q$ to an isolated conductor, its electric potential $V$ increases. Experimentally and theoretically, the potential of an isolated conductor is directly proportional to the charge given to it:

$$
Q \propto V
$$

Replacing the proportionality sign with a constant $C$ gives the fundamental relation:

$$
Q = CV
$$

Rearranging this gives the **definition of capacitance**:

$$
C = \frac{Q}{V}
$$

In words, the **capacitance** of a conductor is defined as the **charge required to increase the potential of the conductor by one unit**.

---

## Units, Nature, and Dimensional Formula

Understanding the units and dimensions of capacitance helps us check equations and work comfortably with practical values.

- **Scalar quantity:** Capacitance has magnitude only and no direction, so it is a **scalar quantity**.
- **SI unit:** The SI unit of capacitance is the **farad ($\text{F}$)**.
- **Definition of $1\text{ farad}$:** A conductor has a capacitance of $1\text{ farad}$ if giving it a charge of $1\text{ coulomb}$ increases its potential by $1\text{ volt}$:

$$
1\text{ farad} = \frac{1\text{ coulomb}}{1\text{ volt}}
$$

Because $1\text{ farad}$ is an enormous capacitance for ordinary conductors, smaller submultiples are commonly used in practice:

| Unit | Symbol | Value in Farads |
| :--- | :--- | :--- |
| Microfarad | $\mu\text{F}$ | $10^{-6}\text{ F}$ |
| Nanofarad | $\text{nF}$ | $10^{-9}\text{ F}$ |
| Picofarad | $\text{pF}$ | $10^{-12}\text{ F}$ |

### Deriving the Dimensional Formula

To find the dimensional formula of capacitance $C = \frac{Q}{V}$, express potential $V$ as work done per unit charge ($V = \frac{W}{Q}$):

$$
C = \frac{Q}{W / Q} = \frac{Q^2}{W}
$$

Now substitute the dimensions of charge ($[Q] = [I T]$) and work ($[W] = [M L^2 T^{-2}]$):

$$
[C] = \frac{[I T]^2}{[M L^2 T^{-2}]} = [M^{-1} L^{-2} I^2 T^4]
$$

Thus, the dimensional formula of capacitance is **$M^{-1} L^{-2} I^2 T^4$**.

---

## What Capacitance Depends On (and What It Does Not)

Students often look at $C = \frac{Q}{V}$ and mistakenly think that increasing the charge $Q$ increases the capacitance $C$. In reality, if you double $Q$, the potential $V$ also doubles, so the ratio $\frac{Q}{V}$ stays constant just like pouring twice as much water into a tank doubles the water height without changing the width of the tank.

```mermaid
flowchart TD
    A[Capacitance C of an Isolated Conductor] --> B[Depends On]
    A --> C[Independent Of]
    B --> B1[Shape and size: larger size increases C]
    B --> B2[Surrounding medium: higher dielectric constant K increases C]
    B --> B3[Presence of other conductors: nearby neutral conductor increases C]
    C --> C1[Charge Q on the conductor]
    C --> C2[Potential V of the conductor]
```

### Factors That Affect Capacitance

1. **Shape and size of the conductor:** On increasing the size of the conductor, its capacitance increases (since the same charge spreads over a larger region, producing a lower potential).
2. **Surrounding medium:** With an increase in the dielectric constant $K$ of the surrounding medium, the capacitance increases.
3. **Presence of other conductors:** When a neutral conductor is placed near a charged conductor, the capacitance of the charged conductor increases.

![Electric field lines around a positively charged conducting sphere near a neutral conducting sphere](assets/charged-neutral-conducting-spheres.webp)
*Figure: Electric field lines around a positively charged conducting sphere near a neutral conducting sphere, showing induced negative and positive surface charges on the neutral sphere.*

### Factors That Do Not Affect Capacitance

1. **Charge ($Q$)** on the conductor.
2. **Potential ($V$)** of the conductor.

---

## Capacitance of an Isolated Spherical Conductor

Let us derive the capacitance of an isolated conducting sphere (solid or hollow) of radius $R$.

### Step 1: Isolated Sphere in Vacuum or Air

Suppose a charge $Q$ is placed on an isolated spherical conductor of radius $R$ surrounded by vacuum or air. Because the sphere is a conductor, the charge distributes uniformly over its outer surface, and the electric potential on its surface (taking potential at infinity as zero) is:

![Isolated charged conducting sphere with radial electric field arrows and concentric spherical Gaussian surface](content/jee/physics/electrostatics/assets/spherical-shell-gaussian-surface.webp)
*Figure: Electrically charged sphere surrounded by a concentric spherical surface, illustrating the radial electric field used to determine the surface potential and capacitance.*

$$
V = \frac{1}{4\pi\varepsilon_0} \frac{Q}{R}
$$

Substitute this expression for $V$ into the capacitance equation $Q = CV$:

$$
Q = C \left(\frac{1}{4\pi\varepsilon_0} \frac{Q}{R}\right)
$$

Canceling $Q$ from both sides and solving for $C$ gives:

$$
C_{\text{air/vacuum}} = 4\pi\varepsilon_0 R
$$

This formula applies to both **solid** and **hollow** conducting spheres of radius $R$. Notice that $C$ is directly proportional to the radius $R$ (size) and does not depend on $Q$ or $V$.

### Step 2: Isolated Sphere in a Dielectric Medium

Now suppose the entire space surrounding the sphere (from its surface $r = R$ to infinity) is filled with a uniform dielectric medium of dielectric constant $K$. In a dielectric medium, the permittivity $\varepsilon_0$ is replaced by $K\varepsilon_0$, which reduces the potential by a factor of $K$ for the same charge $Q$. Therefore, the capacitance in the medium becomes:

![Classical dielectric polarization model showing an atom's charge distribution shifting in an applied electric field](assets/dielectric-polarization-model.webp)
*Figure: Polarization of a dielectric atom in an applied electric field, showing the separation of positive and negative charge centers that reduces the net electric field and increases capacitance.*

$$
C_{\text{medium}} = 4\pi\varepsilon_0 K R
$$

Dividing $C_{\text{medium}}$ by $C_{\text{air/vacuum}}$ gives a clean way to understand the dielectric constant $K$:

$$
\frac{C_{\text{medium}}}{C_{\text{air/vacuum}}} = K
$$

---

## Worked Examples

### Example 1: Potential of a Charged Isolated Conductor

When a charge of $30\ \mu\text{C}$ is given to an isolated conductor of capacitance $5\ \mu\text{F}$, find the potential of the conductor.

**Idea / Strategy:** Use the defining relation $Q = CV$ directly, keeping track of micro-units ($\mu\text{C}$ and $\mu\text{F}$ cancel nicely).

**Step 1: List the given quantities.**

- Charge: $Q = 30\ \mu\text{C} = 30 \times 10^{-6}\text{ C}$
- Capacitance: $C = 5\ \mu\text{F} = 5 \times 10^{-6}\text{ F}$

**Step 2: Calculate the potential $V$.**

$$
V = \frac{Q}{C} = \frac{30 \times 10^{-6}\text{ C}}{5 \times 10^{-6}\text{ F}} = 6\text{ V}
$$

**Answer:** The potential of the conductor is **$6\text{ V}$**.

---

### Example 2: Two-Conductor Electron Transfer System

Two insulated conductors are charged by transferring electrons from one conductor to the other. A potential difference of $100\text{ V}$ is produced on transferring $6.25 \times 10^{15}$ electrons. What is the capacitance of the system?

**Idea / Strategy:** First find the magnitude of charge $Q$ transferred using $Q = ne$ (where $e = 1.6 \times 10^{-19}\text{ C}$ is the elementary charge), then apply $C = \frac{Q}{V}$.

**Step 1: Find the transferred charge $Q$.**

- Number of electrons transferred: $n = 6.25 \times 10^{15}$
- Charge of one electron: $e = 1.6 \times 10^{-19}\text{ C}$

$$
Q = ne = (6.25 \times 10^{15}) \times (1.6 \times 10^{-19}\text{ C}) = 10 \times 10^{-4}\text{ C} = 10^{-3}\text{ C}
$$

**Step 2: Calculate the capacitance $C$.**

- Potential difference: $V = 100\text{ V}$

$$
C = \frac{Q}{V} = \frac{6.25 \times 10^{15} \times 1.6 \times 10^{-19}}{100} = \frac{10^{-3}\text{ C}}{100\text{ V}} = 10^{-5}\text{ F} = 10\ \mu\text{F}
$$

**Answer:** The capacitance of the system is **$10\ \mu\text{F}$**.

---

### Example 3: Capacitance of the Earth

Find the capacitance of the Earth, treating it as an isolated spherical conductor of radius $R = 6400\text{ km}$.

**Idea / Strategy:** Convert the radius to meters and use $C = 4\pi\varepsilon_0 R$, noting that $\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2\text{ C}^{-2}$.

**Step 1: Convert the radius to SI units.**

$$
R = 6400\text{ km} = 6400 \times 10^3\text{ m} = 6.4 \times 10^6\text{ m}
$$

**Step 2: Substitute into $C = 4\pi\varepsilon_0 R$.**

$$
C = 4\pi\varepsilon_0 R = \frac{R}{1 / (4\pi\varepsilon_0)} = \frac{6400 \times 10^3\text{ m}}{9 \times 10^9\text{ N m}^2\text{ C}^{-2}}
$$

$$
C = \frac{6.4 \times 10^6}{9 \times 10^9} \approx 7.11 \times 10^{-4}\text{ F} = 711 \times 10^{-6}\text{ F} = 711\ \mu\text{F}
$$

**Answer:** The capacitance of the Earth is **$711\ \mu\text{F}$**. Even an object as massive as our entire planet has a capacitance of less than $1\text{ mF}$ which shows just how large $1\text{ farad}$ really is!

---

![Two conductor opposite charges](assets/two-conductor-opposite-charges.webp)
*Figure: Two conductor opposite charges.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Capacitance (definition) | $C = \frac{Q}{V}$ | Charge stored per unit rise in potential; SI unit: $\text{F}$ ($\text{C/V}$) |
| Dimensional formula of $C$ | $[C] = M^{-1} L^{-2} I^2 T^4$ | Derived from $\frac{Q^2}{W}$ |
| Isolated sphere (vacuum/air) | $C = 4\pi\varepsilon_0 R$ | $R$ = radius of solid or hollow sphere ($\text{m}$) |
| Isolated sphere (dielectric medium) | $C_{\text{medium}} = 4\pi\varepsilon_0 K R$ | $K$ = dielectric constant of surrounding medium |
| Dielectric constant relation | $K = \frac{C_{\text{medium}}}{C_{\text{air/vacuum}}}$ | Dimensionless ratio |

---

## Common Mistakes and JEE Traps

1. **Thinking $C$ depends on $Q$ or $V$:**
   - **Wrong:** "If I double the charge $Q$ on a conductor, its capacitance $C = \frac{Q}{V}$ doubles."
   - **Right:** Doubling $Q$ doubles $V$ as well, so the ratio $C = \frac{Q}{V}$ remains unchanged. Capacitance depends only on geometry (shape/size), surrounding medium ($K$), and nearby conductors.

2. **Forgetting to convert $\text{km}$ or $\text{cm}$ to meters in $C = 4\pi\varepsilon_0 R$:**
   - **Wrong:** Plugging $R = 6400\text{ km}$ directly into $\frac{R}{9 \times 10^9}$ without multiplying by $10^3$.
   - **Right:** Always convert $R$ to meters ($6400\text{ km} = 6.4 \times 10^6\text{ m}$) before using $\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2\text{ C}^{-2}$.

3. **Confusing solid vs. hollow spherical conductors:**
   - **Wrong:** Assuming a solid conducting sphere has a larger capacitance than a hollow conducting sphere of the same outer radius $R$.
   - **Right:** Charge resides entirely on the outer surface of a conductor in electrostatic equilibrium, so $C = 4\pi\varepsilon_0 R$ is identical for both solid and hollow spheres of radius $R$.

4. **Misremembering the dimensions of capacitance:**
   - **Wrong:** Guessing positive powers of $M$ and $L$ for $[C]$.
   - **Right:** Derive it quickly from $C = \frac{Q^2}{W}$: $\frac{(IT)^2}{ML^2T^{-2}} = M^{-1} L^{-2} I^2 T^4$.

---

## Quick Check (Try It Yourself)

1. A charge of $45\ \mu\text{C}$ is given to an isolated conductor, raising its potential by $15\text{ V}$. What is the capacitance of the conductor, and what will its capacitance become if the charge is increased to $90\ \mu\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

Using $C = \frac{Q}{V}$:

$$
C = \frac{45\ \mu\text{C}}{15\text{ V}} = 3\ \mu\text{F}
$$

If the charge is increased to $90\ \mu\text{C}$, the potential will also double to $30\text{ V}$, so the capacitance remains **$3\ \mu\text{F}$** (since $C$ is independent of $Q$ and $V$).

</details>

2. An isolated spherical conductor has a capacitance of $20\text{ pF}$ in air. What will be its capacitance if it is completely immersed in a dielectric medium of dielectric constant $K = 4$?

<details>
<summary>Show Answer & Explanation</summary>

Using $C_{\text{medium}} = K C_{\text{air}}$:

$$
C_{\text{medium}} = 4 \times 20\text{ pF} = 80\text{ pF}
$$

</details>

3. What would be the radius of an isolated conducting sphere in vacuum whose capacitance is $1\text{ F}$?

<details>
<summary>Show Answer & Explanation</summary>

From $C = 4\pi\varepsilon_0 R$:

$$
R = \frac{C}{4\pi\varepsilon_0} = (1\text{ F}) \times (9 \times 10^9\text{ N m}^2\text{ C}^{-2}) = 9 \times 10^9\text{ m} = 9 \times 10^6\text{ km}
$$

This is more than $1400$ times the radius of the Earth!

</details>

