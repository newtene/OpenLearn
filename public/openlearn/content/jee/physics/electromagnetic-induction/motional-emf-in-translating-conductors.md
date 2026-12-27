## Introduction

When a metal conductor moves through a magnetic field, a potential difference appears across its ends even though there is no battery in sight. This phenomenon called **motional electromotive force (motional EMF)** is the physical principle behind electric generators, electromagnetic braking in trains, and inductive speed sensors.

Think of a crowded hallway where everyone is walking together toward the exit, and suddenly a sideways breeze pushes only people carrying metal backpacks toward the right wall. Soon, people with backpacks pile up on the right wall while the left wall is left empty, creating a crowd pressure that opposes any further sideways drift until a balance is reached. Inside a moving metal rod, free electrons behave just like those people: the magnetic force pushes them toward one end until an internal electrostatic field builds up and stops further migration.

Before diving in, make sure you are comfortable with:
- The **magnetic Lorentz force** on a moving charge, $\vec{F}_m = q(\vec{v} \times \vec{B})$, and the right-hand rule for cross products.
- **Electrostatic force** $\vec{F}_e = q\vec{E}$ and the relationship between electric field and potential difference.
- Basic **DC circuit analysis** (internal resistance of a cell, series and parallel resistors, and Kirchhoff's loop rule).

---

## Motional EMF from the Magnetic Lorentz Force

### How Charge Separation Begins

Consider a straight conducting rod $PQ$ of length $l$ placed in a uniform magnetic field $\vec{B}$ directed outward, perpendicular to the plane of the page. Suppose the rod is moved translationally with a constant velocity $\vec{v}$ perpendicular to both its length and the magnetic field.

![Diagram of a straight conducting wire moving through a uniform magnetic field](assets/straight-wire-moving-magnetic-field.webp)
*Figure: A straight conductor moving perpendicular to a uniform magnetic field experiences a magnetic Lorentz force that drives charge separation along its length.*

Every free electron inside the rod moves along with the rod at velocity $\vec{v}$. Because each electron carries charge $-e$ and moves through a magnetic field $\vec{B}$, it experiences a magnetic Lorentz force:

$$
\vec{F}_m = -e(\vec{v} \times \vec{B})
$$

By the right-hand rule, $\vec{v} \times \vec{B}$ points from $Q$ toward $P$, so the negative sign directs the magnetic force on the electrons from $P$ toward $Q$. As a result, free electrons drift toward end $Q$, leaving behind an excess of positive charge at end $P$ and accumulating negative charge at end $Q$.

### Equilibrium Between Magnetic and Electric Forces

As positive charge builds up at $P$ and negative charge builds up at $Q$, an electrostatic field $\vec{E}$ is established inside the conductor, pointing from the positive end $P$ to the negative end $Q$. This electric field exerts an opposing electrostatic force on every free electron:

$$
\vec{F}_e = -e\vec{E}
$$

(In magnitude, $F_e = eE$, directed from $Q$ toward $P$.)

Charge accumulation continues only until these two opposing forces balance each other and the net force on the free electrons becomes zero:

$$
\vec{F}_m + \vec{F}_e = \vec{0} \implies -e(\vec{v} \times \vec{B}) - e\vec{E} = \vec{0}
$$

Dividing through by $-e$ gives the equilibrium electric field inside the moving conductor:

$$
\vec{E} = -(\vec{v} \times \vec{B})
$$

### Potential Difference and Motional EMF

Because an electrostatic field $\vec{E}$ exists along the length of the rod from $P$ to $Q$, a steady potential difference $V$ is maintained between the two ends. Taking the displacement vector $\vec{l}$ along the rod from $Q$ to $P$ (or taking the magnitude of $\int \vec{E} \cdot d\vec{l}$), the potential difference is:

$$
V = (\vec{v} \times \vec{B}) \cdot \vec{l}
$$

In the standard perpendicular configuration where $\vec{B} \perp \vec{v} \perp \vec{l}$, the cross product has magnitude $vB$ and is parallel to $\vec{l}$, so the induced motional EMF simplifies to:

$$
\mathcal{E} = B l v
$$

Here, end $P$ is at the higher potential (positive terminal) and end $Q$ is at the lower potential (negative terminal).

---

## Electrical Equivalent of a Moving Rod

When the moving rod $PQ$ is connected to an external circuit (such as stationary conducting rails), it acts as a source of EMF that drives current. If the rod itself has an internal resistance $r$, it behaves identically to an ideal battery of EMF $\mathcal{E} = B l v$ in series with an internal resistance $r$, with its positive terminal at $P$ and negative terminal at $Q$.

![Equivalent circuit diagram showing an ideal voltage source in series with an internal resistance](assets/internal-resistance-model.webp)
*Figure: Electrical equivalent of a moving conducting rod modeled as an ideal EMF source in series with its internal resistance.*

| Property of Moving Rod $PQ$ | Equivalent Circuit Element |
| :--- | :--- |
| Motional EMF generated | Ideal cell of EMF $\mathcal{E} = B l v$ |
| High-potential end ($P$) | Positive terminal of the cell |
| Low-potential end ($Q$) | Negative terminal of the cell |
| Resistance of the rod | Internal resistance $r$ in series with the cell |

---

## Generalized Integral Form for Arbitrary Shapes

What if the conductor is curved, bent, or moving through a non-uniform magnetic field? We can slice the conductor into tiny, nearly straight elements of length $d\vec{l}$. Each element experiences a local velocity $\vec{v}$ and local magnetic field $\vec{B}$, contributing a small elemental EMF $de$:

$$
de = (\vec{v} \times \vec{B}) \cdot d\vec{l}
$$

Summing these contributions along the entire conductor from one end to the other gives the **generalized integral form** of motional EMF:

$$
\mathcal{E} = \int (\vec{v} \times \vec{B}) \cdot d\vec{l}
$$

Notice what this scalar triple product tells us immediately: if any two of the three vectors $\vec{v}$, $\vec{B}$, and $d\vec{l}$ are parallel (or antiparallel), then $(\vec{v} \times \vec{B}) \cdot d\vec{l} = 0$, and that segment contributes zero EMF.

---

## Arbitrary-Shaped Wire Moving Translationally in a Uniform Magnetic Field

### Proof Using a Closed Loop $ABCA$

Suppose a closed conducting loop $ABCA$ formed by a curved wire segment $ACB$ and a straight rod $BA$ moves translationally with velocity $\vec{v}$ in a uniform magnetic field $\vec{B}$ directed into the page.

Because $\vec{B}$ is uniform and the loop moves purely by translation without changing its area or orientation, the magnetic flux $\Phi$ through the closed loop remains constant at all times. By Faraday's law, the net induced EMF around the closed loop must be zero:

$$
\mathcal{E}_{\text{loop}} = \mathcal{E}_{ACB} + \mathcal{E}_{BA} = 0
$$

We already know that the straight rod $AB$ (of length $L$ perpendicular to $\vec{v}$ and $\vec{B}$) develops an EMF of magnitude $B L v$. Writing $\mathcal{E}_{BA} = -B L v$ (in the opposite traversal sense) and $\mathcal{E}_{ACB} = E$, we get:

$$
E - B L v = 0 \implies E = B L v
$$

This proves a powerful shortcut: **in a uniform magnetic field, the motional EMF induced across any curved or irregular wire moving translationally depends only on the straight-line displacement vector joining its endpoints $A$ and $B$**, not on the actual shape of the wire. Furthermore, if both the curved path $ACB$ and the straight rod $AB$ are connected in parallel between $A$ and $B$, the two equal EMFs act in parallel, so the equivalent EMF between $A$ and $B$ remains $B L v$.

### Irregular Wire $AB$ at an Angle $\theta$

If an irregular wire $AB$ moves translationally with velocity $\vec{v}$ in a uniform magnetic field $\vec{B}$ (perpendicular to the plane of $\vec{v}$ and the displacement $\vec{AB}$), and the straight line joining $A$ and $B$ of length $l$ makes an angle $\theta$ with the velocity vector $\vec{v}$, we can replace the irregular wire by an imaginary straight wire $AB$ of length $l$.

Only the component of length perpendicular to $\vec{v}$ (which is $l \sin\theta$) cuts magnetic field lines, so the induced EMF is:

$$
\mathcal{E}_{\text{irregular}} = B v l \sin\theta
$$

---

## Progressive Worked Examples

### Example 1: Irregular Wire Moving in a Uniform Magnetic Field

**Idea / Strategy:** Replace the irregular wire with a straight imaginary rod connecting its endpoints $A$ and $B$, and take the component of that straight-line length perpendicular to the velocity $\vec{v}$.

Suppose an irregular conducting wire with endpoints $A$ and $B$ separated by a straight-line distance $l$ moves translationally with speed $v$ in a uniform magnetic field $\vec{B}$ directed into the page. The velocity $\vec{v}$ makes an angle $\theta$ with the line segment $AB$.

### Step 1: Replace with the equivalent straight segment

Because the magnetic field is uniform and the motion is purely translational, the line integral $\int_A^B (\vec{v} \times \vec{B}) \cdot d\vec{l}$ depends only on the net displacement $\vec{l}_{AB}$:

$$
\mathcal{E} = (\vec{v} \times \vec{B}) \cdot \vec{l}_{AB}
$$

### Step 2: Evaluate the scalar triple product

Since $\vec{v}$ is perpendicular to $\vec{B}$, the vector $\vec{v} \times \vec{B}$ has magnitude $v B$ and lies in the plane of the page, perpendicular to $\vec{v}$. The angle between $\vec{v} \times \vec{B}$ and $\vec{l}_{AB}$ is $90^\circ - \theta$.

$$
\mathcal{E} = (v B) l \cos(90^\circ - \theta) = B v l \sin\theta
$$

---

### Example 2: Two Rods Moving on Parallel Rails with a Central Resistor

**Idea / Strategy:** Model each moving rod as a cell with EMF $B l v$ and its own internal resistance, determine the polarity of each cell using the right-hand rule, and combine the two parallel cells using $E_{\text{eq}}$ and $r_{\text{eq}}$ to find the current in the central resistor.

Two parallel rails with negligible resistance are $10\text{ cm}$ apart and are connected by a $5\ \Omega$ resistor ($cd$). Two metal rods $ab$ (resistance $10\ \Omega$) and $ef$ (resistance $15\ \Omega$) slide along the rails. Rod $ab$ is pulled to the left at $4\text{ m/s}$ and rod $ef$ is pulled to the right at $2\text{ m/s}$. A uniform magnetic field $B = 0.01\text{ T}$ is directed into the plane of the rails. Find the equivalent EMF, equivalent internal resistance, and current in the $5\ \Omega$ resistor.

### Step 1: Find the EMF and internal resistance of each rod

Convert the rail separation to meters: $l = 10\text{ cm} = 0.1\text{ m}$.

For rod $ab$:

$$
e_1 = B l v_1 = (0.01)(0.1)(4) = 4 \times 10^{-3}\text{ V}, \quad r_1 = 10\ \Omega
$$

For rod $ef$:

$$
e_2 = B l v_2 = (0.01)(0.1)(2) = 2 \times 10^{-3}\text{ V}, \quad r_2 = 15\ \Omega
$$

### Step 2: Determine polarities using the right-hand rule

Using $\vec{v} \times \vec{B}$ (direction of positive-charge accumulation):
- For rod $ab$ moving left with $\vec{B}$ into the page, $\vec{v} \times \vec{B}$ points downward (from $a$ to $b$), so $V_b > V_a$.
- For rod $ef$ moving right with $\vec{B}$ into the page, $\vec{v} \times \vec{B}$ points upward (from $f$ to $e$), so $V_e > V_f$.

Thus, the two cells are connected in parallel across the $5\ \Omega$ resistor with **opposite polarities**.

### Step 3: Compute $E_{\text{eq}}$, $r_{\text{eq}}$, and the current in the $5\ \Omega$ resistor

For two opposing cells in parallel:

$$
E_{\text{eq}} = \frac{e_1 r_2 - e_2 r_1}{r_1 + r_2} = \frac{(4 \times 10^{-3})(15) - (2 \times 10^{-3})(10)}{10 + 15} = \frac{60 - 20}{25} \times 10^{-3} = 1.6 \times 10^{-3}\text{ V}
$$

The equivalent internal resistance is the parallel combination of $r_1$ and $r_2$:

$$
r_{\text{eq}} = \frac{r_1 r_2}{r_1 + r_2} = \frac{10 \times 15}{10 + 15} = 6\ \Omega
$$

Since $e_1 r_2 > e_2 r_1$, rod $ab$ dominates, making the bottom rail ($d$) higher in potential than the top rail ($c$). The current through $R = 5\ \Omega$ is:

$$
I = \frac{E_{\text{eq}}}{r_{\text{eq}} + R} = \frac{1.6 \times 10^{-3}}{6 + 5} = \frac{1.6}{11} \times 10^{-3} = \frac{8}{55} \times 10^{-3}\text{ A} \text{ (from } d \text{ to } c\text{)}
$$

---

### Example 3: Rod Parallel to a Long Current-Carrying Wire Moving Away

**Idea / Strategy:** Because the rod is parallel to the wire, every point along the rod is at the same distance $x$ from the wire and experiences the same magnetic field $B(x)$.

A rod of length $l$ is kept parallel to an infinitely long straight wire carrying a constant current $i$. It moves away from the wire with speed $v$. Find the EMF induced in the rod when its distance from the wire is $x$.

### Step 1: Write the magnetic field at distance $x$

The magnetic field produced by a long straight wire carrying current $i$ at a perpendicular distance $x$ is:

![Magnetic field straight wire](assets/wire-magnetic-field-rhr.webp)
*Figure: Magnetic field straight wire*

$$
B = \frac{\mu_0 i}{2\pi x}
$$

### Step 2: Apply the motional EMF formula

Since $\vec{B}$ is perpendicular to the plane containing the rod and $\vec{v}$, and $\vec{v}$ is perpendicular to the rod's length $l$, every element of the rod cuts magnetic field lines at the same rate:

$$
\mathcal{E} = B l v = \frac{\mu_0 i l v}{2\pi x}
$$

---

### Example 4: Rod Perpendicular to a Long Current-Carrying Wire Moving Parallel to It

**Idea / Strategy:** Here the magnetic field varies along the length of the rod, so we must take a small element $dx$ at distance $x$ from the wire and integrate across the rod's length.

A rod of length $b$ is placed perpendicular to a long straight wire carrying current $i$, with its nearest end at a distance $a$ from the wire. The rod moves parallel to the wire with velocity $v$. Find the induced EMF across the rod.

### Step 1: Find the EMF $d\mathcal{E}$ across an elemental length $dx$

Consider a small segment of length $dx$ at a distance $x$ from the long wire. At this location, the magnetic field is $B = \frac{\mu_0 i}{2\pi x}$, directed perpendicular to the plane of the wire and rod. The elemental EMF induced across $dx$ is:

$$
d\mathcal{E} = B v\, dx = \frac{\mu_0 i v}{2\pi x}\, dx
$$

### Step 2: Integrate from the nearest end to the farthest end

The rod spans from $x = a$ to $x = a + b$. Integrating $d\mathcal{E}$ over these limits gives:

$$
\mathcal{E} = \int_{a}^{a+b} \frac{\mu_0 i v}{2\pi x}\, dx = \frac{\mu_0 i v}{2\pi} \ln\left(\frac{a + b}{a}\right)
$$

---

### Example 5: Rectangular Loop Moving Parallel to a Long Current-Carrying Wire

**Idea / Strategy:** Treat each of the four sides of the rectangular loop separately as a moving rod, find the EMF and polarity of each side, and combine them in the loop's equivalent electrical diagram.

A rectangular loop of width $b$ and length $l$ moves parallel to a long wire carrying constant current $i$ with velocity $v$, with its nearest side at a distance $a$ from the wire. Find the net EMF induced in the loop and describe its equivalent electrical diagram.

### Step 1: Analyze the two sides parallel to the wire

Both vertical sides (each of length $l$) move with velocity $\vec{v}$ parallel to their own length. Because $\vec{v} \parallel d\vec{l}$, the scalar triple product $(\vec{v} \times \vec{B}) \cdot d\vec{l} = 0$ everywhere on these two sides. Therefore, no EMF is induced in either vertical side.

### Step 2: Analyze the two sides perpendicular to the wire

Both the top and bottom horizontal sides (each of width $b$, spanning from $x = a$ to $x = a + b$) move perpendicular to their length with speed $v$. From Example 4, each horizontal side develops an EMF of magnitude:

$$
\mathcal{E}_{\text{side}} = \frac{\mu_0 i v}{2\pi} \ln\left(\frac{a + b}{a}\right)
$$

By the right-hand rule, $\vec{v} \times \vec{B}$ points toward the wire (to the left) for both horizontal sides. Thus, in the equivalent electrical diagram, the top and bottom branches each act as a cell of EMF $\frac{\mu_0 i v}{2\pi} \ln\left(\frac{a+b}{a}\right)$ with their positive terminals on the left (closer to the wire) and negative terminals on the right, while the left and right vertical branches are plain wires with zero EMF.

### Step 3: Find the net EMF in the loop

Tracing around the closed loop, the two equal cells oppose each other (positive-to-positive on the left, negative-to-negative on the right):

$$
\mathcal{E}_{\text{loop}} = \frac{\mu_0 i v}{2\pi} \ln\left(\frac{a + b}{a}\right) - \frac{\mu_0 i v}{2\pi} \ln\left(\frac{a + b}{a}\right) = 0
$$

---

### Example 6: Constant Force Pulling a Rod on Conducting Rails

**Idea / Strategy:** Write Newton's second law for the rod including the retarding magnetic force $i B l$, substitute $i = \frac{B l v}{R + r}$, and integrate the resulting first-order differential equation from $v = 0$ at $t = 0$.

A rod of mass $m$, length $l$, and resistance $r$ rests on fixed, smooth, resistance-less conducting rails closed at one end by a resistor $R$, in a uniform perpendicular magnetic field $B$. A constant external force $F$ is applied to pull the rod from rest ($v = 0$ at $t = 0$). Find the velocity $v(t)$ as a function of time and describe the $v$-$t$ graph.

### Step 1: Write the equation of motion and circuit current

At any instant when the rod's speed is $v$, the induced EMF is $\mathcal{E} = B l v$, so the current in the closed loop is:

![Vector diagram showing velocity v, magnetic field B, and Lorentz force components on a moving conductor](assets/lorentz-force-moving-conductor.webp)
*Figure: Vector diagram of a conductor of length l moving at velocity v through a perpendicular magnetic field B, illustrating both the EMF-inducing force and the opposing magnetic retarding force when current flows.*

$$
i = \frac{B l v}{R + r}
$$

The magnetic force on the current-carrying rod is $F_m = i l B$, opposing the motion. By Newton's second law:

$$
m\frac{dv}{dt} = F - i B l
$$

Substituting $i$ gives:

$$
m\frac{dv}{dt} = F - \frac{B^2 l^2}{R + r} v
$$

### Step 2: Separate variables and integrate

Let $K = \frac{B^2 l^2}{R + r}$. Then $m\frac{dv}{dt} = F - K v$. Separating variables and integrating from $v = 0$ at $t = 0$ to $v$ at time $t$:

$$
\int_{0}^{v} \frac{dv}{F - K v} = \int_{0}^{t} \frac{dt}{m}
$$

$$
-\frac{1}{K} \left[ \ln(F - K v) \right]_{0}^{v} = \frac{t}{m} \implies \ln\left(\frac{F - K v}{F}\right) = -\frac{K t}{m}
$$

Exponentiating both sides and solving for $v$:

$$
F - K v = F e^{-Kt/m} \implies v(t) = \frac{F}{K}\left(1 - e^{-Kt/m}\right)
$$

### Step 3: Describe the $v$-$t$ graph

At $t = 0$, $v = 0$ and the initial acceleration is $F/m$. As $t$ increases, $v(t)$ rises along a concave-down exponential curve and asymptotically approaches a constant terminal (maximum) velocity:

![Terminal velocity graph](assets/terminal-velocity-graph.webp)
*Figure: Terminal velocity graph*

$$
v_{\max} = \frac{F}{K} = \frac{F(R + r)}{B^2 l^2}
$$

---

### Example 7: Rod on Rails Closed on Both Sides by $R_1$ and $R_2$

**Idea / Strategy:** Replace the moving rod $PQ$ by a cell of EMF $B l v$ and internal resistance $r$, and notice that the two end resistors $R_1$ and $R_2$ sit in parallel across the cell's terminals.

A rod $PQ$ of mass $m$, length $l$, and resistance $r$ moves with velocity $v$ on two fixed, smooth, resistance-less conducting rails that are closed on the left by resistance $R_1$ and on the right by resistance $R_2$, in a uniform perpendicular magnetic field $B$. Find the current $i$ in the rod at the instant its velocity is $v$.

### Step 1: Draw the equivalent electrical circuit

The moving rod $PQ$ acts as a cell of EMF $\mathcal{E} = B l v$ with internal resistance $r$ connected between the upper and lower rails. Both $R_1$ (on the left) and $R_2$ (on the right) are connected directly between the same two rails, so $R_1$ and $R_2$ are in **parallel** with each other across the rod.

### Step 2: Calculate the total circuit resistance and current

The equivalent external resistance of $R_1$ and $R_2$ in parallel is:

$$
R_{\text{ext}} = \frac{R_1 R_2}{R_1 + R_2}
$$

The total resistance seen by the cell is $r + R_{\text{ext}}$. Therefore, the current $i$ flowing through the rod $PQ$ is:

$$
i = \frac{B l v}{r + \dfrac{R_1 R_2}{R_1 + R_2}}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Magnetic Lorentz force on electron | $\vec{F}_m = -e(\vec{v} \times \vec{B})$ | Force driving charge separation ($\text{N}$) |
| Electrostatic force on electron | $\vec{F}_e = -e\vec{E}$ | Opposing force from accumulated charges ($\text{N}$) |
| Equilibrium electric field | $\vec{E} = -(\vec{v} \times \vec{B})$ | Internal field when $\vec{F}_m + \vec{F}_e = \vec{0}$ ($\text{V/m}$) |
| Potential difference across ends | $V = (\vec{v} \times \vec{B}) \cdot \vec{l}$ | Vector form for straight rod ($\text{V}$) |
| Motional EMF (perpendicular case) | $\mathcal{E} = B l v$ | Valid when $\vec{B} \perp \vec{v} \perp \vec{l}$ ($\text{V}$) |
| Elemental motional EMF | $de = (\vec{v} \times \vec{B}) \cdot d\vec{l}$ | EMF across differential element $d\vec{l}$ ($\text{V}$) |
| Generalized motional EMF | $\mathcal{E} = \int (\vec{v} \times \vec{B}) \cdot d\vec{l}$ | Arbitrary shape and field ($\text{V}$) |
| Irregular wire in uniform $\vec{B}$ | $\mathcal{E}_{\text{irregular}} = B v l \sin\theta$ | $l$ is straight-line distance $AB$ ($\text{V}$) |
| Rod pulled by constant force $F$ | $v(t) = \frac{F}{K}\left(1 - e^{-Kt/m}\right)$ | $K = \frac{B^2 l^2}{R+r}$, $v_{\max} = \frac{F}{K}$ ($\text{m/s}$) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Using the total arc length of a curved wire in $\mathcal{E} = B l v$ when moving translationally in a uniform magnetic field.
   **Right:** Only the straight-line displacement vector $\vec{l}_{AB}$ between the two endpoints matters; use $\mathcal{E} = B v l_{AB} \sin\theta$.

2. **Wrong:** Assuming $\mathcal{E} = B l v$ applies directly when a rod moves near a long current-carrying wire in any orientation.
   **Right:** Check whether $B$ is constant along the rod. If the rod is parallel to the wire, $B$ is constant ($\mathcal{E} = \frac{\mu_0 i l v}{2\pi x}$); if the rod is perpendicular to the wire, $B$ varies with distance and you must integrate $d\mathcal{E} = B v\, dx$.

3. **Wrong:** Adding the EMFs of two rods on parallel rails blindly without checking their polarities.
   **Right:** Always use $\vec{v} \times \vec{B}$ to mark the positive end of each rod. If both rods push positive charge to opposite rails (e.g., one moving left, one moving right), their cells oppose each other in the loop, giving $E_{\text{eq}} = \frac{e_1 r_2 - e_2 r_1}{r_1 + r_2}$.

4. **Wrong:** Treating a rod moving on rails closed on both sides ($R_1$ and $R_2$) as if $R_1$ and $R_2$ are in series with $r$.
   **Right:** Both $R_1$ and $R_2$ connect the same top and bottom rails, so they are in parallel with each other and that parallel combination is in series with the rod's internal resistance $r$.

---

## Quick Check (Try It Yourself)

1. A semicircular conducting wire of radius $R$ moves translationally with speed $v$ in a uniform magnetic field $B$ perpendicular to its plane, with $\vec{v}$ perpendicular to the diameter $AB$ joining its ends. What is the motional EMF induced between $A$ and $B$?

<details>
<summary>Show Answer & Explanation</summary>

The induced EMF is $2 B R v$.

Because the magnetic field is uniform and the motion is purely translational, the semicircular wire can be replaced by the straight diameter joining its endpoints $A$ and $B$, which has length $l = 2R$. Since $\vec{v} \perp \vec{l}$, we get:

$$
\mathcal{E} = B (2R) v = 2 B R v
$$

</details>

2. A conducting rod of length $l$ is oriented along the $x$-axis and moves with velocity $\vec{v} = v\hat{i}$ in a uniform magnetic field $\vec{B} = B\hat{k}$. What is the motional EMF induced across the rod?

<details>
<summary>Show Answer & Explanation</summary>

The induced EMF is $0$.

The rod is moving parallel to its own length ($\vec{v} \parallel d\vec{l}$). Computing the scalar triple product:

$$
(\vec{v} \times \vec{B}) \cdot d\vec{l} = (v\hat{i} \times B\hat{k}) \cdot (dx\,\hat{i}) = (-v B\hat{j}) \cdot (dx\,\hat{i}) = 0
$$

Because $\vec{v} \times \vec{B}$ is perpendicular to the rod, no potential difference is established along its length.

</details>

3. In Example 6 (constant force $F$ pulling a rod of mass $m$ and resistance $r$ on rails closed by $R$), what is the power dissipated as Joule heating once the rod reaches its terminal velocity $v_{\max} = \frac{F(R+r)}{B^2 l^2}$?

<details>
<summary>Show Answer & Explanation</summary>

At terminal velocity, the acceleration is zero, so the magnetic retarding force equals the applied force: $i B l = F$. The power delivered by the external force is completely converted into Joule heating:

$$
P = F v_{\max} = \frac{F^2 (R + r)}{B^2 l^2}
$$

Equivalently, using $i = \frac{F}{B l}$, we get $P = i^2 (R + r) = \frac{F^2 (R + r)}{B^2 l^2}$.

</details>

