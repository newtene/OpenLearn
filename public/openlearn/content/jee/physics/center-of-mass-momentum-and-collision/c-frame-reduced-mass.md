## Introduction

When two objects collide or push against each other through a spring while moving across a floor, tracking both of them from the ground can quickly get messy. You have to solve simultaneous equations for momentum and energy, and the algebra grows even heavier when the masses are unequal.

Think of watching two figure skaters push off each other while gliding together down an ice rink. From the stands (the ground frame), both skaters are moving forward while drifting apart, so their speeds look lopsided. If you instead skate alongside their **center of mass**, their shared forward drift disappears completely you simply see them move directly away from each other in opposite directions with balanced momenta.

That moving viewpoint is the **Center of Mass frame ($C$-frame)**, and pairing it with **reduced mass ($\mu$)** turns a two-body problem into an equivalent one-body problem.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Position and velocity of the center of mass ($\vec{v}_{\text{cm}}$)
- Conservation of linear momentum when $\vec{F}_{\text{ext}} = 0$
- Kinetic energy ($\frac{1}{2}mv^2$) and elastic potential energy of a spring ($\frac{1}{2}kx^2$)

---

## The Center of Mass Frame ($C$-Frame)

Suppose you attach a coordinate system $(X_C, Y_C, Z_C)$ directly to the center of mass of a system of particles. Because this frame travels with the center of mass, the center of mass itself never moves relative to it.

![Jacobi coordinates com frame](content/jee/physics/atomic-physics/assets/two-body-center-of-mass.webp)
*Figure: Jacobi coordinates com frame*

In the **$C$-frame**, the velocity of the center of mass is always zero:

$$
v_{\text{CM}} = 0
$$

Why does this make physics so much simpler? Recall that the total linear momentum of any system is $\vec{P}_{\text{sys}} = M\vec{v}_{\text{cm}}$, where $M$ is the total mass of the system. Since $\vec{v}_{\text{cm}} = 0$ in the $C$-frame, the total momentum of the system in the $C$-frame is **always zero**:

$$
\vec{P}_{\text{sys}} = \sum_i \vec{P}_i = 0 \quad \text{(in the } C\text{-frame)}
$$

For this reason, the $C$-frame is also called the **zero-momentum frame**.

The $C$-frame moves with velocity $\vec{v}_{\text{CM}}$ relative to the ground frame. When no net external force acts on the system ($\vec{F}_{\text{ext}} = 0$), $\vec{v}_{\text{CM}}$ remains constant, which means the $C$-frame is an **inertial frame of reference**. Newton's laws and energy conservation apply in it without any pseudo-forces.

---

## Two-Particle Velocities in the $C$-Frame

Consider two particles of masses $m_1$ and $m_2$ moving with velocities $\vec{v}_1$ and $\vec{v}_2$ relative to an inertial ground observer. First, the velocity of their center of mass relative to the ground is:

![Ground vs com frame velocities](assets/ground-vs-com-frame-velocities.webp)
*Figure: Ground vs com frame velocities*

$$
\vec{v}_{\text{cm}} = \frac{m_1\vec{v}_1 + m_2\vec{v}_2}{m_1 + m_2}
$$

To find the velocity of each particle as seen from the $C$-frame, we subtract $\vec{v}_{\text{cm}}$ from its ground-frame velocity.

### Velocity of Particle 1 Relative to COM

$$
\vec{v}_{1,\text{COM}} = \vec{v}_1 - \vec{v}_{\text{cm}} = \vec{v}_1 - \frac{m_1\vec{v}_1 + m_2\vec{v}_2}{m_1 + m_2}
$$

Combining terms over the common denominator $m_1 + m_2$:

$$
\vec{v}_{1,\text{COM}} = \frac{m_1\vec{v}_1 + m_2\vec{v}_1 - m_1\vec{v}_1 - m_2\vec{v}_2}{m_1 + m_2} = \frac{m_2(\vec{v}_1 - \vec{v}_2)}{m_1 + m_2} = \frac{m_2\vec{v}_{12}}{m_1 + m_2}
$$

### Velocity of Particle 2 Relative to COM

Similarly, subtracting $\vec{v}_{\text{cm}}$ from $\vec{v}_2$ gives:

$$
\vec{v}_{2,\text{COM}} = \vec{v}_2 - \vec{v}_{\text{cm}} = \frac{m_1(\vec{v}_2 - \vec{v}_1)}{m_1 + m_2} = -\frac{m_1\vec{v}_{21}}{m_1 + m_2}
$$

Here $\vec{v}_{12} = \vec{v}_1 - \vec{v}_2$ is the relative velocity of particle 1 with respect to particle 2. Notice what these two expressions tell us: in the $C$-frame, the two particles always move in **opposite directions**, and their speeds are **inversely proportional to their masses** the lighter particle moves faster, and the heavier particle moves slower.

---

## Reduced Mass ($\mu$) and Equal-Opposite Momenta

Because the total momentum in the $C$-frame is zero ($\vec{p}_{1/c} + \vec{p}_{2/c} = 0$), the two particles must carry equal and opposite momenta. Let us compute the momentum of particle 1 in the $C$-frame:

![Two body reduced mass](assets/two-body-reduced-mass.webp)
*Figure: Two body reduced mass*

$$
\vec{p}_{1/c} = m_1 \vec{v}_{1/c} = m_1(\vec{v}_1 - \vec{v}_{\text{cm}}) = \frac{m_1 m_2}{m_1 + m_2}(\vec{v}_1 - \vec{v}_2)
$$

The mass combination $\frac{m_1 m_2}{m_1 + m_2}$ appears so frequently in two-body mechanics that we give it its own name the **reduced mass** $\mu$:

$$
\mu = \frac{m_1 m_2}{m_1 + m_2} \quad \text{or equivalently} \quad \frac{1}{\mu} = \frac{1}{m_1} + \frac{1}{m_2}
$$

Using $\mu$, the momenta of the two particles in the $C$-frame become remarkably compact:

$$
\vec{p}_{1/c} = \mu(\vec{v}_1 - \vec{v}_2) \quad \text{and} \quad \vec{p}_{2/c} = \mu(\vec{v}_2 - \vec{v}_1)
$$

Both particles have the exact same momentum magnitude $p = |\vec{p}_{1/c}| = |\vec{p}_{2/c}|$:

$$
|\vec{p}_{1/c}| = |\vec{p}_{2/c}| = \mu v_{\text{rel}}
$$

where $v_{\text{rel}} = |\vec{v}_1 - \vec{v}_2|$ is the relative speed between the two particles.

---

## Kinetic Energy in the Ground Frame vs. $C$-Frame

How does the kinetic energy of a system look from the ground compared to from the $C$-frame? Intuition suggests that the total kinetic energy should split into two parts: the energy of the center of mass moving as a whole, plus the internal kinetic energy of the particles moving relative to the center of mass.

Let us prove this for a system of $N$ particles. In the ground frame, the total kinetic energy is:

$$
K_s = \sum_i \frac{1}{2} m_i v_i^2
$$

Write each particle's ground-frame velocity as $\vec{v}_i = \vec{v}_{i/c} + \vec{v}_c$, where $\vec{v}_{i/c}$ is its velocity in the $C$-frame and $\vec{v}_c$ is the velocity of the center of mass in the ground frame. Substituting this into $K_s$:

$$
K_s = \sum_i \frac{1}{2} m_i (\vec{v}_{i/c} + \vec{v}_c) \cdot (\vec{v}_{i/c} + \vec{v}_c)
$$

Expanding the dot product gives three terms:

$$
K_s = \sum_i \frac{1}{2} m_i v_{i/c}^2 + \frac{1}{2}\left(\sum_i m_i\right) v_c^2 + \left(\sum_i m_i \vec{v}_{i/c}\right) \cdot \vec{v}_c
$$

Because $\vec{v}_c$ is the same for all particles, it factors out of the second and third sums. Look at the third term: $\sum_i m_i \vec{v}_{i/c} = M\vec{v}_{c/c}$, which is the total momentum of the system in the $C$-frame. Since $\vec{v}_{c/c} = 0$, the entire cross term vanishes!

What remains is the fundamental kinetic energy decomposition theorem:

$$
K_s = \sum_i \frac{1}{2} m_i v_{i/c}^2 + \frac{1}{2} M v_c^2 = K_{s/c} + \frac{1}{2} M v_c^2
$$

Here $K_{s/c} = \sum_i \frac{1}{2} m_i v_{i/c}^2$ is the kinetic energy of the system in the $C$-frame, and $\frac{1}{2}Mv_c^2 = \frac{P_c^2}{2M}$ is the kinetic energy of the center of mass.

### Two-Particle Kinetic Energy in the $C$-Frame

For a two-particle system, each particle has momentum magnitude $p = \mu v_{\text{rel}}$ in the $C$-frame. Summing their kinetic energies in the $C$-frame gives:

$$
K_{s/c} = K_1 + K_2 = \frac{p^2}{2m_1} + \frac{p^2}{2m_2} = \frac{p^2}{2}\left(\frac{1}{m_1} + \frac{1}{m_2}\right) = \frac{p^2}{2\mu}
$$

Substituting $p = \mu v_{\text{rel}}$ yields one of the most useful formulas in mechanics:

$$
K_{s/c} = \frac{1}{2}\mu v_{\text{rel}}^2
$$

And therefore, the total ground-frame kinetic energy of two particles is:

$$
K_s = \frac{1}{2}\mu v_{\text{rel}}^2 + \frac{1}{2} M v_c^2
$$

If the two particles interact through a conservative internal force (such as a spring) with potential energy $U$, the total mechanical energy in the $C$-frame is conserved:

$$
E = T + U
$$

where $T = K_{s/c}$ is the kinetic energy in the $C$-frame.

---

## Application to Spring-Block Systems

Imagine two blocks connected by a light spring sliding on a smooth horizontal surface. Because there is no external horizontal force ($\vec{F}_{\text{ext}} = 0$), $\vec{v}_{\text{cm}}$ stays constant throughout the motion. That means the center-of-mass kinetic energy $\frac{1}{2}Mv_c^2$ never changes it is "locked" and cannot be converted into spring potential energy.

Only the $C$-frame kinetic energy $K_{s/c} = \frac{1}{2}\mu v_{\text{rel}}^2$ is available to deform the spring!

```mermaid
flowchart LR
    A["Initial state: relative speed v_rel"] --> B["Spring compresses or stretches"]
    B --> C["Max deformation x: v_rel becomes 0"]
    C --> D["All K_(s/c) converted to spring PE: (1/2) mu v_rel^2 = (1/2) k x^2"]
```

When does the spring reach its **maximum extension or maximum compression**? Precisely at the instant when the two blocks stop moving relative to each other that is, when their **relative velocity vanishes** ($v_{\text{rel}} = 0$, so both blocks move together at $\vec{v}_{\text{cm}}$). At that moment, $K_{s/c} = 0$, and energy conservation in the $C$-frame gives:

$$
\frac{1}{2}\mu v_{\text{rel}}^2 = \frac{1}{2}kx^2
$$

where $x$ is the maximum extension or compression from the spring's natural length.

---

## Progressive Worked Examples

### Example 1: Two Particles in Ground Frame and $C$-Frame

A particle of mass $2\text{ kg}$ moves with velocity $6\hat{i}\text{ m/s}$ and another particle of mass $1\text{ kg}$ moves with velocity $3\hat{i}\text{ m/s}$. Find:
1. $\vec{v}_{\text{cm}}$, $\vec{v}_{2/\text{COM}}$, and $\vec{v}_{1/\text{COM}}$
2. Kinetic energies $KE_2$, $KE_1$, and $KE_{\text{sys}}$ in the ground frame
3. Kinetic energies $KE_2$, $KE_1$, and $KE_{\text{sys/COM}}$ in the $C$-frame
4. Momenta $\vec{p}_{1/\text{cm}}$, $\vec{p}_{2/\text{COM}}$, and $\vec{P}_{\text{sys/COM}}$
5. Reduced mass $\mu$, $\frac{1}{2}\mu v_{\text{rel}}^2$, and $\frac{1}{2}Mv_{\text{cm}}^2$

**Idea / Strategy:** Compute $\vec{v}_{\text{cm}}$ directly from the weighted average of velocities, subtract $\vec{v}_{\text{cm}}$ to transform into the $C$-frame, and then verify that $KE_{\text{sys}} = KE_{\text{sys/COM}} + \frac{1}{2}Mv_{\text{cm}}^2$.

**Step 1: Center of mass velocity and $C$-frame velocities**

$$
\vec{v}_{\text{cm}} = \frac{2(6\hat{i}) + 1(3\hat{i})}{2 + 1} = \frac{15\hat{i}}{3} = 5\hat{i}\text{ m/s}
$$

Subtracting $\vec{v}_{\text{cm}}$ from each particle's velocity:

$$
\vec{v}_{2/\text{COM}} = 6\hat{i} - 5\hat{i} = 1\hat{i}\text{ m/s}
$$

$$
\vec{v}_{1/\text{COM}} = 3\hat{i} - 5\hat{i} = -2\hat{i}\text{ m/s}
$$

**Step 2: Ground-frame kinetic energies**

$$
KE_2 = \frac{1}{2}(2)(6)^2 = 36\text{ J}, \qquad KE_1 = \frac{1}{2}(1)(3)^2 = 4.5\text{ J}
$$

$$
KE_{\text{sys}} = 36 + 4.5 = 40.5\text{ J}
$$

**Step 3: $C$-frame kinetic energies**

Using $v_{2/\text{COM}} = 1\text{ m/s}$ and $v_{1/\text{COM}} = -2\text{ m/s}$:

$$
KE_{2/\text{COM}} = \frac{1}{2}(2)(1)^2 = 1\text{ J}, \qquad KE_{1/\text{COM}} = \frac{1}{2}(1)(-2)^2 = 2\text{ J}
$$

$$
KE_{\text{sys/COM}} = 1 + 2 = 3\text{ J}
$$

**Step 4: Momenta in the $C$-frame**

$$
\vec{p}_{1/\text{cm}} = (1\text{ kg})(-2\hat{i}\text{ m/s}) = -2\hat{i}\text{ kg m/s}
$$

$$
\vec{p}_{2/\text{COM}} = (2\text{ kg})(1\hat{i}\text{ m/s}) = 2\hat{i}\text{ kg m/s}
$$

$$
\vec{P}_{\text{sys/COM}} = 2\hat{i} - 2\hat{i} = 0
$$

**Step 5: Reduced mass and energy check**

$$
\mu = \frac{m_1 m_2}{m_1 + m_2} = \frac{2 \times 1}{2 + 1} = \frac{2}{3}\text{ kg}
$$

Since $v_{\text{rel}} = |6 - 3| = 3\text{ m/s}$:

$$
\frac{1}{2}\mu v_{\text{rel}}^2 = \frac{1}{2}\left(\frac{2}{3}\right)(3)^2 = 3\text{ J}
$$

The kinetic energy of the center of mass (total mass $M = 2 + 1 = 3\text{ kg}$) is:

$$
\frac{1}{2} M v_{\text{cm}}^2 = \frac{1}{2}(3)(5)^2 = 37.5\text{ J}
$$

Notice that $3\text{ J} + 37.5\text{ J} = 40.5\text{ J} = KE_{\text{sys}}$, confirming our decomposition formula!

---

### Example 2: Blocks $m$ and $2m$ Connected by a Spring

Two blocks $A$ and $B$ of masses $m$ and $2m$ placed on a smooth horizontal surface are connected with a light spring of spring constant $k$. When the spring is at its natural length, block $A$ is given velocity $v$ to the left and block $B$ is given velocity $2v$ to the right. Find:
1. The velocity of the center of mass.
2. The maximum extension in the spring.

**Idea / Strategy:** Find $v_{\text{cm}}$ and the initial relative speed $v_{\text{rel}}$, then equate the initial $C$-frame kinetic energy $\frac{1}{2}\mu v_{\text{rel}}^2$ to the maximum elastic potential energy $\frac{1}{2}kx^2$.

**Step 1: Velocity of the center of mass**

Taking the right direction as positive, $v_A = -v$ and $v_B = 2v$:

$$
v_{\text{cm}} = \frac{m(-v) + 2m(2v)}{m + 2m} = \frac{3mv}{3m} = v
$$

**Step 2: Reduced mass and initial relative velocity**

$$
\mu = \frac{m(2m)}{m + 2m} = \frac{2m}{3}
$$

Because the blocks move in opposite directions, the initial relative speed is:

$$
v_{\text{rel}} = 2v - (-v) = 3v
$$

**Step 3: Maximum extension in the spring**

At maximum elongation, both blocks move with the same speed, so $v_{\text{rel}} = 0$ and the decrease in $C$-frame kinetic energy equals the increase in spring potential energy:

$$
\frac{1}{2}\mu v_{\text{rel}}^2 = \frac{1}{2}kx^2
$$

Substituting $\mu = \frac{2m}{3}$ and $v_{\text{rel}} = 3v$:

$$
\frac{1}{2}\left(\frac{2m}{3}\right)(3v)^2 = \frac{1}{2}kx^2
$$

$$
3mv^2 = \frac{1}{2}kx^2 \implies x^2 = \frac{6mv^2}{k} \implies x = v\sqrt{\frac{6m}{k}}
$$

---

### Example 3: Maximum Energy Stored in a Spring Between Identical Blocks

Two identical blocks of mass $m$ each are connected by a spring on a smooth horizontal surface. At $t = 0$, one block is given velocity $v_1$ and the other is given velocity $v_2$ ($v_1 > v_2$) in the same direction simultaneously. Find the maximum energy stored in the spring.

**Idea / Strategy:** The maximum potential energy stored in the spring equals the total kinetic energy of the system in the $C$-frame, which can be computed either from the individual $C$-frame velocities or directly via $\frac{1}{2}\mu v_{\text{rel}}^2$.

**Step 1: Center of mass velocity**

$$
v_{\text{COM}} = \frac{mv_1 + mv_2}{2m} = \frac{v_1 + v_2}{2}
$$

**Step 2: Velocities in the $C$-frame**

$$
v_{1,\text{COM}} = v_1 - \frac{v_1 + v_2}{2} = \frac{v_1 - v_2}{2}
$$

$$
v_{2,\text{COM}} = v_2 - \frac{v_1 + v_2}{2} = \frac{v_2 - v_1}{2} = -\frac{v_1 - v_2}{2}
$$

**Step 3: Maximum spring energy**

The total kinetic energy in the $C$-frame is the sum of the two blocks' $C$-frame kinetic energies:

$$
K_{S/\text{COM}} = \frac{1}{2}m\left(\frac{v_1 - v_2}{2}\right)^2 + \frac{1}{2}m\left(\frac{v_1 - v_2}{2}\right)^2 = \frac{1}{4}m(v_1 - v_2)^2
$$

(Alternatively, using $\mu = \frac{m}{2}$ and $v_{\text{rel}} = v_1 - v_2$: $K_{S/\text{COM}} = \frac{1}{2}\left(\frac{m}{2}\right)(v_1 - v_2)^2 = \frac{1}{4}m(v_1 - v_2)^2$.)

Since maximum kinetic energy in the $C$-frame converts completely into spring potential energy when $v_{\text{rel}} = 0$, the maximum energy stored in the spring is:

$$
U_{\text{max}} = \frac{1}{4}m(v_1 - v_2)^2
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Total momentum in $C$-frame | $\vec{P}_{\text{sys}} = \sum_i \vec{P}_i = 0$ | Zero-momentum frame ($\text{kg m/s}$) |
| Particle 1 velocity in $C$-frame | $\vec{v}_{1,\text{COM}} = \frac{m_2(\vec{v}_1 - \vec{v}_2)}{m_1 + m_2} = \frac{m_2\vec{v}_{12}}{m_1 + m_2}$ | Velocity of $m_1$ w.r.t. COM ($\text{m/s}$) |
| Particle 2 velocity in $C$-frame | $\vec{v}_{2,\text{COM}} = \frac{m_1(\vec{v}_2 - \vec{v}_1)}{m_1 + m_2} = -\frac{m_1\vec{v}_{21}}{m_1 + m_2}$ | Velocity of $m_2$ w.r.t. COM ($\text{m/s}$) |
| Reduced mass | $\mu = \frac{m_1 m_2}{m_1 + m_2}$ | Effective single-body mass ($\text{kg}$) |
| $C$-frame momentum magnitude | $|\vec{p}_{1/c}| = |\vec{p}_{2/c}| = \mu v_{\text{rel}}$ | Equal and opposite momenta ($\text{kg m/s}$) |
| Ground vs. $C$-frame KE | $K_s = K_{s/c} + \frac{1}{2}Mv_c^2$ | Total KE = internal KE + COM KE ($\text{J}$) |
| Two-particle $C$-frame KE | $K_{s/c} = \frac{p^2}{2\mu} = \frac{1}{2}\mu v_{\text{rel}}^2$ | Available internal kinetic energy ($\text{J}$) |
| Maximum spring deformation | $\frac{1}{2}\mu v_{\text{rel}}^2 = \frac{1}{2}kx^2$ | Holds when $v_{\text{rel}} = 0$ ($\text{J}$) |

---

## Common Mistakes and JEE Traps

1. **Wrong vs. Right: Converting all ground-frame KE into spring energy**
   - **Wrong:** Setting $\frac{1}{2}m_1 v_1^2 + \frac{1}{2}m_2 v_2^2 = \frac{1}{2}kx^2$ for an isolated two-block spring system.
   - **Right:** The center-of-mass kinetic energy $\frac{1}{2}Mv_c^2$ cannot change when $\vec{F}_{\text{ext}} = 0$. Only $K_{s/c} = \frac{1}{2}\mu v_{\text{rel}}^2$ converts into spring potential energy.

2. **Wrong vs. Right: Computing relative velocity with signs**
   - **Wrong:** Subtracting speeds blindly (e.g., $2v - v = v$) when two blocks move in opposite directions.
   - **Right:** Always use vectors: if block $A$ moves left ($-v$) and block $B$ moves right ($+2v$), then $v_{\text{rel}} = 2v - (-v) = 3v$.

3. **Wrong vs. Right: Confusing reduced mass $\mu$ with total mass $M$**
   - **Wrong:** Writing $\mu = m_1 + m_2$ or $K_{s/c} = \frac{1}{2}(m_1 + m_2)v_{\text{rel}}^2$.
   - **Right:** $\mu = \frac{m_1 m_2}{m_1 + m_2}$ is always smaller than either $m_1$ or $m_2$ (for example, $\mu = \frac{m}{2}$ for two identical masses $m$).

---

## Quick Check (Try It Yourself)

**Question 1:** Two particles of masses $4\text{ kg}$ and $12\text{ kg}$ are connected by a light spring. What is the reduced mass $\mu$ of the system?

<details>
<summary>Show Answer & Explanation</summary>

Using $\mu = \frac{m_1 m_2}{m_1 + m_2}$:

$$
\mu = \frac{4 \times 12}{4 + 12} = \frac{48}{16} = 3\text{ kg}
$$

</details>

**Question 2:** In a two-particle system, the total kinetic energy in the ground frame is $50\text{ J}$, the total mass is $4\text{ kg}$, and the center of mass moves at $4\text{ m/s}$. What is the kinetic energy of the system in the $C$-frame?

<details>
<summary>Show Answer & Explanation</summary>

Using $K_s = K_{s/c} + \frac{1}{2}Mv_c^2$:

$$
\frac{1}{2}Mv_c^2 = \frac{1}{2}(4)(4)^2 = 32\text{ J}
$$

Therefore:

$$
K_{s/c} = K_s - \frac{1}{2}Mv_c^2 = 50 - 32 = 18\text{ J}
$$

</details>

**Question 3:** Two blocks of masses $2\text{ kg}$ and $2\text{ kg}$ are connected by a spring of stiffness $k = 100\text{ N/m}$ on a smooth horizontal floor. If they are given velocities $4\text{ m/s}$ and $2\text{ m/s}$ in the same direction when the spring is unstretched, find the maximum extension of the spring.

<details>
<summary>Show Answer & Explanation</summary>

First find the reduced mass and relative speed:

$$
\mu = \frac{2 \times 2}{2 + 2} = 1\text{ kg}, \qquad v_{\text{rel}} = 4 - 2 = 2\text{ m/s}
$$

At maximum extension, $\frac{1}{2}\mu v_{\text{rel}}^2 = \frac{1}{2}kx^2$:

$$
\frac{1}{2}(1)(2)^2 = \frac{1}{2}(100)x^2 \implies 2 = 50x^2 \implies x^2 = \frac{1}{25} \implies x = 0.2\text{ m}
$$

</details>

