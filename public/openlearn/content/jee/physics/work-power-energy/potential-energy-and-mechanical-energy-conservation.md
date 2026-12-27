## Introduction

Imagine stretching a bowstring before releasing an arrow, or lifting a heavy brick onto a high shelf. While the arrow sits still in the drawn bow or the brick rests on the shelf, nothing appears to be moving yet both systems clearly hold stored capacity to set things in motion the moment you let go. That stored capacity is **potential energy**, one of the most powerful bookkeeping tools in physics. Instead of computing complicated force integrals along curved paths every time an object moves, potential energy lets us compare just the starting and ending configurations.

Before diving in, you should be comfortable with **work** ($W = \int \vec{F} \cdot d\vec{r}$), **kinetic energy** ($K = \frac{1}{2}mv^2$), the **work-kinetic energy theorem** ($W_{\text{net}} = K_f - K_i$), and the distinction between **conservative forces** (whose work is path-independent and zero around any closed loop, such as gravity and ideal spring forces) and **non-conservative forces** (whose work depends on the path, such as kinetic friction and air resistance).

## What Is Potential Energy?

### Intuition and Formal Definition

When you lift a book slowly from the floor to a table at constant speed, its kinetic energy does not change, yet you have done positive work against gravity. Where did that energy go? It was stored in the Earth-book system as potential energy. By moving the particle **slowly** (so that its acceleration is zero and no kinetic energy is developed), the external force $\vec{F}_{\text{ext}}$ exactly balances the internal conservative force $\vec{F}_C$:

$$
\vec{F}_{\text{ext}} + \vec{F}_C = m\vec{a} \approx 0 \implies \vec{F}_{\text{ext}} = -\vec{F}_C
$$

Therefore, the **change in potential energy** ($\Delta U$) between an initial point $A$ and a final point $B$ is defined as the work done by an external agent in moving the particle slowly between those two points, which is equal to the negative of the work done by the internal conservative force:

$$
\Delta U = U_B - U_A = W_{\text{ext (slowly)}} = \int_A^B \vec{F}_{\text{ext}} \cdot d\vec{r} = -\int_A^B \vec{F}_C \cdot d\vec{r} = -W_{\text{internal conservative}}
$$

Notice why this is so useful: because conservative forces do path-independent work, $\Delta U$ depends only on the initial and final positions, allowing us to account for conservative forces directly through their potential energies rather than recalculating work integrals every time.

### Key Properties of Potential Energy

Potential energy obeys several strict rules that often appear in conceptual questions:

| Property | Explanation |
| :--- | :--- |
| **Conservative forces only** | Potential energy is defined exclusively for conservative forces (gravity, spring force, electrostatic force), never for non-conservative forces like friction. |
| **Position/configuration energy** | It represents the energy a system possesses by virtue of the positions or configuration of its parts in a conservative force field. |
| **System property** | Potential energy cannot be defined for an isolated single particle; it is always defined for a system of more than one particle (for example, Earth + block, or block + spring). |
| **Relative quantity and reference level** | Only potential energy *differences* ($\Delta U$) are physically defined. To assign a value $U$ at a single position, we must independently choose a reference level where $U = 0$ (where the body has lost its capacity to do work relative to that datum). |
| **Sign of potential energy** | Potential energy is **positive** ($U > 0$) when the force field is **repulsive**, and **negative** ($U < 0$) when the force field is **attractive**. |

### Potential Energy vs. Separation Curves

How does potential energy change as the separation $r$ between a body and a force centre increases?

![Potential energy curve showing a potential energy well as a function of position](assets/potential-energy-well-svg.webp)
*Figure: A potential energy curve illustrating how potential energy varies with position and traps a particle in a bound region when total energy is below the well barrier.*

- **Attractive force field:** Because the force pulls the particles together, you must do positive external work to pull them apart. Therefore, as separation $r$ increases ($r \uparrow$), potential energy increases ($U \uparrow$), approaching zero from negative values.
- **Repulsive force field:** Because the force pushes the particles apart, the field itself does positive work as they separate. Therefore, as separation $r$ increases ($r \uparrow$), potential energy decreases ($U \downarrow$), approaching zero from positive values.

## Standard Forms of Potential Energy

### Gravitational Potential Energy

Near the Earth's surface, gravity exerts a constant downward force $mg$. If a body of mass $m$ moves upward by a vertical height $h$ from an initial position $i$ to a final position $f$, gravity does negative work $W_g = -mgh$. Using $\Delta U = -W_g$:

$$
U_f - U_i = -(-mgh) = mgh
$$

$$
U_f = U_i + mgh
$$

If we choose the ground as our reference level ($U_{\text{ground}} = 0$), then the gravitational potential energy at height $h$ above the ground is:

$$
U = mgh
$$

### Spring (Elastic) Potential Energy

Consider an ideal spring of spring constant $k$ attached to a block. Let the natural (unstretched, uncompressed) length position (NLP) be $x = 0$. When the spring is slowly stretched or compressed by a displacement $x$ from its natural length, the spring force does work $W_{sp} = \frac{1}{2}k(0 - x^2) = -\frac{1}{2}kx^2$. Therefore, the change in spring potential energy is:

![Graph of elastic potential energy and restoring force versus displacement](assets/elastic-potential-energy.webp)
*Figure: Parabolic variation of elastic potential energy $U = \frac{1}{2}kx^2$ with displacement $x$ from the natural length position.*

$$
U_f - U_i = -W_{sp} = -\left(-\frac{1}{2}kx^2\right) = \frac{1}{2}kx^2
$$

Taking the natural length position as the reference ($U_{\text{NLP}} = 0$), the spring potential energy for either **compression or elongation** by distance $x$ is:

$$
U_{sp} = \frac{1}{2}kx^2
$$

Because $x^2$ is always non-negative, $U_{sp} \ge 0$ whether the spring is stretched ($x > 0$) or compressed ($x < 0$).

## Conservation of Energy and Mechanical Energy

### Law of Conservation of Energy

The **Law of Conservation of Energy** states that energy can neither be created nor be destroyed; it can only be converted from one form to another.

### Conservation of Mechanical Energy

The **mechanical energy** ($ME$ or $E$) of a system is the sum of its total kinetic energy ($K$) and total potential energy ($U$):

$$
ME = K + U
$$

Let us derive how mechanical energy changes in general by starting from the work-kinetic energy theorem. The net work done on a system equals the change in its kinetic energy:

$$
W_{\text{net}} = K_f - K_i
$$

Splitting the net work into work done by external forces ($W_{\text{ext}}$) and internal forces ($W_{\text{int}} = W_{\text{int, C}} + W_{\text{int, NC}}$):

$$
W_{\text{ext}} + W_{\text{int, C}} + W_{\text{int, NC}} = K_f - K_i
$$

Since the work done by internal conservative forces is $W_{\text{int, C}} = -\Delta U = U_i - U_f$:

$$
W_{\text{ext}} + (U_i - U_f) + W_{\text{int, NC}} = K_f - K_i
$$

Rearranging the initial and final energy terms onto the right-hand side gives:

$$
W_{\text{ext}} + W_{\text{int, NC}} = (K_f + U_f) - (K_i + U_i) = ME_f - ME_i
$$

```mermaid
flowchart TD
    A["Check forces doing work on the system"] --> B{"Is W_ext + W_int,NC = 0?"}
    B -- "Yes" --> C["Mechanical Energy is conserved: K1 + U1 = K2 + U2"]
    B -- "No" --> D["Use W_ext + W_int,NC = ME_f - ME_i or Work-Energy Theorem"]
```

When there is no net work done by external forces or internal non-conservative forces ($W_{\text{ext}} + W_{\text{int, NC}} = 0$), the total mechanical energy of the system remains **constant (conserved)**:

$$
E = K_1 + U_1 = K_2 + U_2 = \text{constant}
$$

$$
\Delta E = 0 \implies \Delta K + \Delta U = 0
$$

In physical situations where external forces or non-conservative internal forces (such as friction) do non-zero work, using the work-kinetic energy theorem or $W_{\text{ext}} + W_{\text{int, NC}} = ME_f - ME_i$ is the safest approach.

### Bound State Condition

For a particle moving in an attractive force field (such as a circular orbit of radius $r$ under a central attractive force $F = -\frac{k}{r^2}$), the kinetic energy is $K = \frac{1}{2}mv^2 = \frac{k}{2r}$ and the potential energy (with reference at infinity) is $U = -\frac{k}{r}$. The total mechanical energy is:

$$
E = U + K = -\frac{k}{r} + \frac{k}{2r} = -\frac{k}{2r} < 0
$$

A **negative total energy ($E < 0$)** means the particle is in a **bound state** it does not have enough kinetic energy to escape to infinity where $U = 0$.

## Progressive Worked Examples

### Example 1: Final Potential Energy of a Vertical Spring-Mass System at Equilibrium

A block of mass $m$ is attached to the lower end of a vertical ideal spring of spring constant $k$ (whose upper end is fixed to a ceiling) and is slowly lowered until it rests in equilibrium. Find the final elastic potential energy stored in the spring.

**Idea / Strategy:** At equilibrium, the upward spring restoring force balances the downward weight of the block. Find the equilibrium extension $x$ from force balance, then substitute it into $U_{sp} = \frac{1}{2}kx^2$.

1. At the equilibrium position, the net force on the block is zero:

$$
kx = mg \implies x = \frac{mg}{k}
$$

2. Substitute $x = \frac{mg}{k}$ into the spring potential energy formula:

$$
U = \frac{1}{2}kx^2 = \frac{1}{2}k\left(\frac{mg}{k}\right)^2 = \frac{m^2g^2}{2k}
$$

### Example 2: Gravitational Potential Energy of Continuous Bodies

Assume the ground is the reference potential energy level ($U = 0$). Find the gravitational potential energy in each situation:
(a) A thin uniform rod of mass $m$ and length $L$ kept at an angle $\theta$ with one end touching the ground.
(b) A flexible uniform rope of mass $m$ and length $L$ placed on a smooth hemisphere of radius $R$, with one end fixed at the top of the hemisphere.

**Idea / Strategy:** Because mass is distributed continuously over different heights, divide the body into an infinitesimal element of length $dl$ and mass $dm$, write its potential energy $dU = dm \cdot g \cdot h$, and integrate over the entire body.

#### Part (a): Thin Uniform Rod at Angle $\theta$

1. Consider a small element of length $dl$ at a distance $l$ along the rod from the bottom end. Its mass is $dm = \frac{m}{L}dl$, and its height above the ground is $h = l\sin\theta$.
2. The potential energy of this element is:

$$
dU = (dm)gh = \left(\frac{m}{L}dl\right)g(l\sin\theta) = \frac{m}{L}g\sin\theta \cdot l\,dl
$$

3. Integrate from $l = 0$ to $l = L$:

$$
U = \int_0^L \frac{m}{L}g\sin\theta \cdot l\,dl = \frac{m}{L}g\sin\theta \left[\frac{l^2}{2}\right]_0^L = \frac{1}{2}mgL\sin\theta
$$

#### Part (b): Flexible Rope on a Smooth Hemisphere

1. Measure the angular position $\theta$ from the vertical radius at the top of the hemisphere. An infinitesimal element of length $dl = R\,d\theta$ at angle $\theta$ has mass $dm = \frac{m}{L}dl = \frac{m}{L}R\,d\theta$.
2. The height of this element above the ground (the base of the hemisphere) is $h = R\cos\theta$.
3. The potential energy of this element is:

$$
dU = (dm)gh = \left(\frac{m}{L}R\,d\theta\right)g(R\cos\theta) = \frac{m}{L}gR^2\cos\theta\,d\theta
$$

4. Since the rope has total length $L$, it subtends a total angle $\theta_{\max} = \frac{L}{R}$ at the centre. Integrate from $\theta = 0$ to $\theta = \frac{L}{R}$:

$$
U = \int_0^{L/R} \frac{m}{L}gR^2\cos\theta\,d\theta = \frac{m}{L}gR^2\left[\sin\theta\right]_0^{L/R} = \frac{m}{L}gR^2\sin\left(\frac{L}{R}\right)
$$

### Example 3: Ring Sliding Down a Vertical Rod Attached to a Spring

A ring of mass $m = 10\text{ kg}$ can slide without friction along a fixed vertical rod. It is attached to one end of a spring of spring constant $k = 400\text{ N/m}$ and natural length $l_0 = 4\text{ m}$, whose other end is fixed at a wall point $C$ at a horizontal distance of $4\text{ m}$ from the rod. Initially, the ring is at rest at point $A$, $3\text{ m}$ above point $B$ (the horizontal level of $C$), where the spring makes an angle of $37^\circ$ with the horizontal. Find the speed of the ring when it reaches $B$ and the spring becomes horizontal. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** No friction or external agent does work on the ring-spring-Earth system (the normal force from the smooth rod is perpendicular to the motion). Apply conservation of mechanical energy: the decrease in gravitational and spring potential energy equals the increase in kinetic energy.

1. Find the initial and final extensions of the spring:
   - At $A$, the spring length is $\sqrt{4^2 + 3^2} = 5\text{ m}$. Since $l_0 = 4\text{ m}$, the initial extension is $x_i = 5 - 4 = 1\text{ m}$.
   - At $B$, the spring is horizontal with length $4\text{ m} = l_0$, so the final extension is $x_f = 0$.
2. Equate the decrease in total potential energy to the increase in kinetic energy ($\Delta K = -\Delta U$):

$$
\frac{1}{2}kx_i^2 + mgh = \frac{1}{2}mv^2
$$

3. Substitute $k = 400\text{ N/m}$, $x_i = 1\text{ m}$, $m = 10\text{ kg}$, $g = 10\text{ m/s}^2$, and $h = 3\text{ m}$:

$$
\frac{1}{2}(400)(1)^2 + (10)(10)(3) = \frac{1}{2}(10)v^2
$$

$$
200 + 300 = 5v^2 \implies 5v^2 = 500 \implies v^2 = 100 \implies v = 10\text{ m/s}
$$

### Example 4: Block on Smooth and Rough Inclines Connected to a Spring

A $2\text{ kg}$ block situated on a fixed $37^\circ$ incline is connected to a massless spring of spring constant $k = 100\text{ N/m}$ via a frictionless pulley. The block is released from rest when the spring is unstretched. (Take $g = 10\text{ m/s}^2$, $\sin 37^\circ = \frac{3}{5}$, $\cos 37^\circ = \frac{4}{5}$.)
(a) On a **smooth** incline, how far does the block move down the incline before coming momentarily to rest, and what is its acceleration at that lowest point?
(b) On a **rough** incline, if the block moves $0.20\text{ m}$ down the incline before coming to instantaneous rest, calculate the coefficient of kinetic friction $\mu_k$.

**Idea / Strategy:** For part (a), only conservative forces (gravity and spring) do work, so equate the loss in gravitational potential energy to the gain in spring potential energy. For part (b), friction does negative non-conservative work, so use $W_{\text{ext}} + W_{\text{int, NC}} = ME_f - ME_i$ (or the work-energy theorem).

#### Part (a): Smooth Incline

1. Let $s$ be the distance moved down the incline until the block comes momentarily to rest ($K_i = K_f = 0$). By conservation of mechanical energy:

$$
mgs\sin 37^\circ = \frac{1}{2}ks^2
$$

2. Substitute $m = 2\text{ kg}$, $g = 10\text{ m/s}^2$, $\sin 37^\circ = \frac{3}{5}$, and $k = 100\text{ N/m}$:

$$
2 \times 10 \times s \times \frac{3}{5} = \frac{1}{2} \times 100 \times s^2 \implies 12s = 50s^2
$$

Since $s \neq 0$, we get:

$$
s = \frac{12}{50} = 0.24\text{ m}
$$

3. At the lowest point, the spring pulls up the incline with force $ks$ and gravity pulls down with $mg\sin 37^\circ$. The acceleration (directed up the incline) is:

$$
a = \frac{ks - mg\sin 37^\circ}{m} = \frac{100(0.24) - 2(10)(3/5)}{2} = \frac{24 - 12}{2} = 6\text{ m/s}^2
$$

#### Part (b): Rough Incline

1. Applying the work-energy theorem (or $W_{\text{NC}} = ME_f - ME_i$) for displacement $s = 0.20\text{ m}$:

$$
mgs\sin 37^\circ - \mu_k mg\cos 37^\circ \cdot s = \frac{1}{2}ks^2
$$

2. Divide both sides by $s$ and rearrange for $\mu_k mg\cos 37^\circ$:

$$
mg\sin 37^\circ - \frac{1}{2}ks = \mu_k mg\cos 37^\circ
$$

3. Substitute $m = 2\text{ kg}$, $g = 10\text{ m/s}^2$, $k = 100\text{ N/m}$, and $s = 0.20\text{ m}$:

$$
2 \times 10 \times \frac{3}{5} - \frac{1}{2} \times 100 \times 0.20 = \mu_k \times 2 \times 10 \times \frac{4}{5}
$$

$$
12 - 10 = 16\mu_k \implies \mu_k = \frac{2}{16} = \frac{1}{8} = 0.125
$$

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Potential energy difference | $\Delta U = U_B - U_A = -W_{\text{int, C}} = W_{\text{ext (slowly)}}$ | Change in PE between $A$ and $B$ ($\text{J}$) |
| Gravitational PE | $U = mgh$ | PE at height $h$ with ground $U = 0$ ($\text{J}$) |
| Spring PE | $U_{sp} = \frac{1}{2}kx^2$ | Elastic PE for compression/elongation $x$ from NLP ($\text{J}$) |
| Mechanical energy | $ME = K + U$ | Sum of kinetic and potential energy ($\text{J}$) |
| General ME relation | $W_{\text{ext}} + W_{\text{int, NC}} = ME_f - ME_i$ | Change in ME due to external/NC work ($\text{J}$) |
| Conservation of ME | $K_1 + U_1 = K_2 + U_2$ | Valid when $W_{\text{ext}} + W_{\text{int, NC}} = 0$ ($\text{J}$) |
| Bound state condition | $E = K + U < 0$ | Negative total energy indicates a bound particle ($\text{J}$) |

## Common Mistakes and JEE Traps

1. **Forgetting the "slowly" condition in $\Delta U = W_{\text{ext}}$**
   - **Wrong:** Saying $\Delta U = W_{\text{ext}}$ even when the object speeds up.
   - **Right:** If the object gains kinetic energy, $W_{\text{ext}} = \Delta K + \Delta U$. Only when moved **slowly** ($\Delta K = 0$) does $\Delta U = W_{\text{ext}}$.

2. **Thinking spring PE is negative when compressed**
   - **Wrong:** Writing $U_{sp} = -\frac{1}{2}kx^2$ when a spring is compressed by $x$.
   - **Right:** $U_{sp} = \frac{1}{2}kx^2$ is always positive (relative to natural length) for both compression and elongation because $x^2 > 0$.

3. **Applying $K_1 + U_1 = K_2 + U_2$ when friction is present**
   - **Wrong:** Conserving mechanical energy on a rough surface.
   - **Right:** Friction is a non-conservative force ($W_{\text{int, NC}} \neq 0$). Always include $W_f$ using $W_{\text{ext}} + W_{\text{int, NC}} = ME_f - ME_i$ or the work-energy theorem.

4. **Using $mgh_{\text{end}}$ for a continuous rod or rope**
   - **Wrong:** Taking the height of the highest point of a tilted rod or rope to compute gravitational PE.
   - **Right:** Integrate $dU = (dm)gh$ over the entire body (or use the height of the centre of mass for uniform straight rods, which gives $\frac{1}{2}mgL\sin\theta$).

## Quick Check (Try It Yourself)

1. A conservative force $\vec{F}_C$ does $+35\text{ J}$ of work as a particle moves from point $A$ to point $B$. What is the change in potential energy $U_B - U_A$?

<details>
<summary>Show Answer & Explanation</summary>

The change in potential energy is $-35\text{ J}$.

$$\Delta U = U_B - U_A = -W_{\text{internal conservative}} = -(+35\text{ J}) = -35\text{ J}$$

</details>

2. A spring of spring constant $k = 200\text{ N/m}$ is compressed by $0.1\text{ m}$ from its natural length. What is the elastic potential energy stored in the spring?

<details>
<summary>Show Answer & Explanation</summary>

The stored potential energy is $1\text{ J}$.

$$U_{sp} = \frac{1}{2}kx^2 = \frac{1}{2}(200)(0.1)^2 = 100 \times 0.01 = 1\text{ J}$$

Spring potential energy depends on $x^2$, so it is positive for both compression and elongation.

</details>

3. A particle moves in a conservative force field with total mechanical energy $E = -4\text{ J}$ (with $U = 0$ at infinity). Is the particle in a bound state, and can it ever reach a region where $U = +2\text{ J}$?

<details>
<summary>Show Answer & Explanation</summary>

Yes, because $E < 0$, the particle is in a **bound state**. No, it cannot reach a region where $U = +2\text{ J}$, because kinetic energy $K = E - U$ would have to be $-4 - 2 = -6\text{ J}$, which is impossible since $K = \frac{1}{2}mv^2 \ge 0$.

</details>

