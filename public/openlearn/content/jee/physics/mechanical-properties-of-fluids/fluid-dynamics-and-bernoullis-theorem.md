# Fluid Dynamics and Bernoulli's Theorem

## Introduction

Have you ever wondered why a river flows slowly in a wide valley but rushes rapidly through a narrow gorge, or why placing your thumb over the end of a garden hose makes the water shoot out much faster? Both everyday experiences are governed by **fluid dynamics** the study of fluids in motion. Understanding how speed, cross-sectional area, and pressure relate in a moving fluid is essential in engineering, aerodynamics, meteorology, and medical science (such as blood flow through arteries).

Before diving into moving fluids, you should be comfortable with a few basic ideas from mechanics:
- **Density** ($\rho = m / V$), defined as mass per unit volume.
- **Pressure** ($P = F_\perp / A$), defined as normal force per unit area.
- **Work-Energy Theorem** ($W = \Delta U + \Delta K$), which connects the net work done on a system to changes in its potential and kinetic energy.

In this lesson, we start by defining an **ideal fluid**, explore how **streamlines** visualize steady flow, derive the **Equation of Continuity** from conservation of mass, and derive **Bernoulli's Theorem** from conservation of mechanical energy.

## Conditions of Ideal Fluid Flow

Real fluids like honey, air, or river water can be messy to model because of internal friction, swirling eddies, and compression. To uncover the core laws of fluid motion, we first study an **ideal fluid**, which satisfies four simplifying conditions:

1. **Incompressible:** The density ($\rho$) of the fluid remains constant with respect to both time and position.
2. **Non-viscous:** Dissipative (internal friction) forces are absent between adjacent layers of the fluid.
3. **Irrotational:** The angular velocity of all fluid particles is zero with respect to each other (no swirling or rotation of fluid elements about their own centers).
4. **Steady (or streamlined):** The flow pattern does not change over time.

## Steady Flow and Streamlines

Imagine standing on a bridge and watching leaves float down a calm, steady river. If every leaf that passes a specific rock follows the exact same path at the exact same speed, the flow is steady.

![Streamlines forming a streamtube with tangential velocity vectors](assets/streamlines-streamtube-svg.webp)
*Figure: Streamlines forming a streamtube, with velocity vectors drawn tangent to the streamline.*

Specifically, a flow is called **steady flow** if, at any given point in space, the **velocity** and **density** of the fluid remain **constant with respect to time**. Note that velocity and density *may* vary from one position to another along the flow, as long as they do not change over time at any fixed point.

To visualize steady flow, we draw **streamlines** imaginary curves in space that trace the flow. Streamlines obey three key properties:

- **Direction of velocity:** The tangent to a streamline at any point gives the direction of the fluid velocity at that point.
- **Speed and streamline spacing:** The density of streamlines (how closely packed they are) at any point is proportional to the magnitude of the velocity at that point. Where streamlines crowd together, the fluid moves faster; where they spread apart, the fluid moves slower.
- **No crossing:** Two streamlines never cross each other. If they did, a fluid particle at the intersection would have two different velocity directions at the same point, which is impossible in steady flow.

Consider a steady flow passing through three regions labeled $1$, $2$, and $3$, where the streamlines are moderately spaced at $1$, spread widest apart at $2$, and packed closest together at $3$. Because streamline density is proportional to speed, the speeds compare as:

$$
V_3 > V_1 > V_2
$$

## Mass Flow Rate and Volume Flow Rate

To keep track of how much fluid passes through a pipe each second, we define two flow rates for a fluid of density $\rho$ moving with speed $V$ perpendicular to a cross-sectional area $A$.

Intuitively, in a tiny time interval $dt$, a fluid slice of length $V \, dt$ crosses the area $A$, sweeping out a volume $dV = A (V \, dt)$. Dividing by $dt$ gives the **volume flow rate** (volume flowing per unit time):

$$
\frac{dV}{dt} = A V
$$

Multiplying this volume by the fluid density $\rho$ gives the mass crossing the area, yielding the **mass flow rate** (mass flowing per unit time):

$$
\frac{dm}{dt} = \rho A V
$$

## Equation of Continuity

In steady flow, fluid cannot be created or destroyed inside a pipe, nor can it pile up indefinitely at any section. The **Equation of Continuity** is the mathematical expression of the **law of conservation of mass in fluid dynamics**.

![Fluid flowing from a wider cross-section to a narrower cross-section with higher speed](assets/continuity-equation-svg.webp)
*Figure: As cross-sectional area decreases, fluid speed increases to keep the volume flow rate constant.*

### Derivation for a Single Tube of Flow

Consider a fluid flowing steadily through a tube whose cross-sectional area changes from $A_1$ (where fluid density is $\rho_1$ and speed is $v_1$) to $A_2$ (where fluid density is $\rho_2$ and speed is $v_2$).

In a small time interval $\Delta t$:
- The fluid at section $1$ moves a distance $v_1 \Delta t$, so the mass entering is $m_1 = \rho_1 A_1 v_1 \Delta t$.
- The fluid at section $2$ moves a distance $v_2 \Delta t$, so the mass leaving is $m_2 = \rho_2 A_2 v_2 \Delta t$.

Because the mass entering per unit time must equal the mass leaving per unit time ($\frac{m_1}{\Delta t} = \frac{m_2}{\Delta t}$):

$$
\rho_1 A_1 v_1 = \rho_2 A_2 v_2
$$

For an **incompressible fluid**, density is constant ($\rho_1 = \rho_2$), so $\rho$ cancels out:

$$
A_1 v_1 = A_2 v_2 \quad \text{or} \quad A v = \text{constant}
$$

This tells us a fundamental rule: **the speed of an incompressible liquid is smaller in wider parts of a tube and larger in narrower parts.**

### Branched Pipes

What if a single pipe splits into two branches? Conservation of mass still holds: the total volume flow rate entering the junction must equal the sum of the volume flow rates leaving the branches. If a main pipe of area $A_1$ and speed $V_1$ splits into two branches with $(A_2, V_2)$ and $(A_3, V_3)$, then:

$$
A_1 V_1 = A_2 V_2 + A_3 V_3
$$

```mermaid
flowchart LR
    A["Ideal Fluid Flow<br/>(Incompressible, Non-viscous,<br/>Irrotational, Steady)"] --> B["Conservation of Mass<br/>(Equation of Continuity)<br/>A1 v1 = A2 v2"]
    A --> C["Conservation of Mechanical Energy<br/>(Bernoulli's Theorem)<br/>P + rho g h + 1/2 rho v^2 = constant"]
```

## Bernoulli's Theorem

While the Equation of Continuity tells us *how fast* an ideal fluid moves when a pipe narrows, **Bernoulli's Theorem** tells us how the fluid's **pressure** and **height** respond to that change in speed. It is the mathematical expression of the **law of conservation of mechanical energy in fluid dynamics**, and it applies strictly to **ideal fluids** (incompressible, non-viscous, steady, and irrotational).

![Diagram for deriving Bernoulli's equation across two heights and cross-sections](assets/bernoulli-derivation-svg.webp)
*Figure: Fluid element moving between two different heights and cross-sectional areas used in deriving Bernoulli's equation.*

### Three Forms of Energy per Unit Volume

Every point in an ideal fluid flow is associated with three types of energy. Because a continuous fluid has no single "object mass," it is most useful to express each energy **per unit volume**:

### Kinetic Energy per Unit Volume

If a liquid of mass $m$ and volume $V$ flows with speed $v$, its kinetic energy is $\text{KE} = \frac{1}{2} m v^2$. Dividing by volume $V$ and using $\rho = m / V$:

$$
\text{Kinetic energy per unit volume} = \frac{\frac{1}{2} m v^2}{V} = \frac{1}{2} \rho v^2
$$

### Potential Energy per Unit Volume

If the same liquid is at height $h$ above a reference level (such as the surface of the Earth), its gravitational potential energy is $\text{PE} = m g h$. Dividing by volume $V$:

$$
\text{Potential energy per unit volume} = \frac{m g h}{V} = \rho g h
$$

### Pressure Energy per Unit Volume

If a pressure $P$ acts on a cross-sectional area $A$ of a liquid and pushes it through a distance $\ell$, the work done is:

$$
\text{Pressure energy} = \text{Force} \times \text{Displacement} = (P A) \ell = P V
$$

since $A \ell = V$ is the displaced volume. Dividing by volume $V$ gives:

$$
\text{Pressure energy per unit volume} = \frac{P V}{V} = P
$$

### Statement and Derivation of Bernoulli's Equation

**Bernoulli's Theorem** states that in the steady flow of an incompressible and non-viscous fluid through a tube of non-uniform cross-section, the sum of the pressure, the potential energy per unit volume, and the kinetic energy per unit volume is the same at every point in the tube:

$$
P + \rho g h + \frac{1}{2} \rho v^2 = \text{constant}
$$

Let us derive this step by step using the work-energy theorem. Consider a liquid flowing steadily through a tube from point $B$ (pressure $P_1$, area $A_1$, height $h_1$, speed $v_1$) to point $C$ (pressure $P_2$, area $A_2$, height $h_2$, speed $v_2$).

**Step 1: Find the net work done by pressure forces.**
The net work done in pushing a volume $\Delta V$ of incompressible liquid from $B$ to $C$ is:

$$
W = (P_1 - P_2) \Delta V
$$

**Step 2: Find the change in potential energy.**
Let $\Delta m$ be the mass of the liquid in volume $\Delta V$. As this mass moves from height $h_1$ to $h_2$, the change in gravitational potential energy is:

$$
\Delta U = \Delta m \, g (h_2 - h_1)
$$

**Step 3: Find the change in kinetic energy.**
As the speed changes from $v_1$ to $v_2$, the change in kinetic energy is:

$$
\Delta K = \frac{1}{2} \Delta m (v_2^2 - v_1^2)
$$

**Step 4: Apply conservation of mechanical energy ($W = \Delta U + \Delta K$).**
Because the fluid is non-viscous, no mechanical energy is lost to friction:

$$
(P_1 - P_2) \Delta V = \Delta m \, g (h_2 - h_1) + \frac{1}{2} \Delta m (v_2^2 - v_1^2)
$$

**Step 5: Divide by $\Delta V$ and rearrange.**
Dividing every term by $\Delta V$ and substituting $\rho = \frac{\Delta m}{\Delta V}$:

$$
P_1 - P_2 = \rho g (h_2 - h_1) + \frac{1}{2} \rho (v_2^2 - v_1^2)
$$

Grouping all quantities at point $B$ on the left and point $C$ on the right gives:

$$
P_1 + \rho g h_1 + \frac{1}{2} \rho v_1^2 = P_2 + \rho g h_2 + \frac{1}{2} \rho v_2^2
$$

Therefore:

$$
P + \rho g h + \frac{1}{2} \rho v^2 = \text{constant}
$$

## Worked Examples

### Example 1: Branched Pipe Flow (Equation of Continuity)

Water flows steadily through a main horizontal pipe of cross-sectional area $10\text{ cm}^2$ at a speed of $4\text{ m/s}$. The pipe splits into two branches: one with cross-sectional area $4\text{ cm}^2$ where water flows at $5\text{ m/s}$, and a second branch with cross-sectional area $5\text{ cm}^2$. Find the speed of water in the second branch.

**Idea / Strategy:** Apply the branched-pipe Equation of Continuity ($A_1 V_1 = A_2 V_2 + A_3 V_3$), since the total volume flow rate entering the junction equals the sum of the volume flow rates leaving the two branches. Notice that because area appears in every term, $\text{cm}^2$ cancels out cleanly without needing conversion.

**Step 1: Identify the given values.**
- $A_1 = 10\text{ cm}^2$, $V_1 = 4\text{ m/s}$
- $A_2 = 4\text{ cm}^2$, $V_2 = 5\text{ m/s}$
- $A_3 = 5\text{ cm}^2$, $V_3 = ?$

**Step 2: Apply the continuity equation for a branched pipe.**

$$
A_1 V_1 = A_2 V_2 + A_3 V_3
$$

$$
(10)(4) = (4)(5) + (5) V_3
$$

**Step 3: Solve for $V_3$.**

$$
40 = 20 + 5 V_3
$$

$$
5 V_3 = 20 \implies V_3 = 4\text{ m/s}
$$

### Example 2: Flow Rate in a Horizontal Constricted Tube

Water flows in a horizontal tube. The pressure of water changes by $600\text{ N/m}^2$ between two points $x$ and $y$ where the areas of cross-section are $3\text{ cm}^2$ and $1.5\text{ cm}^2$, respectively. Find the rate of flow of water through the tube. (Take density of water $\rho = 1000\text{ kg/m}^3$.)

![Horizontal constricted tube showing higher speed and lower pressure in the narrow section](assets/venturi-tube-svg.webp)
*Figure: In a horizontal constricted tube, fluid speed increases and pressure drops in the narrower section.*

**Idea / Strategy:** We have two unknowns ($v_x$ and $v_y$) and two equations: the Equation of Continuity relates $v_x$ and $v_y$ using the areas, and Bernoulli's equation (with $h_x = h_y$ because the tube is horizontal) relates the pressure drop $P_x - P_y$ to the speeds. Solve for $v_x$ first, then compute the volume flow rate $A_x v_x$.

**Step 1: Relate the speeds using the Equation of Continuity.**
Let the velocity at $x$ be $v_x$ and at $y$ be $v_y$. Since $A_x v_x = A_y v_y$:

$$
\frac{v_y}{v_x} = \frac{A_x}{A_y} = \frac{3\text{ cm}^2}{1.5\text{ cm}^2} = 2 \implies v_y = 2 v_x
$$

Because $y$ is narrower, the water moves faster at $y$, so the pressure is lower at $y$ ($P_x - P_y = 600\text{ N/m}^2$).

**Step 2: Apply Bernoulli's equation between $x$ and $y$.**
Since the tube is horizontal, $h_x = h_y$, so the $\rho g h$ terms cancel:

$$
P_x + \frac{1}{2} \rho v_x^2 = P_y + \frac{1}{2} \rho v_y^2
$$

$$
P_x - P_y = \frac{1}{2} \rho (v_y^2 - v_x^2)
$$

**Step 3: Substitute $v_y = 2 v_x$ and the given values.**

$$
P_x - P_y = \frac{1}{2} \rho \left((2 v_x)^2 - v_x^2\right) = \frac{3}{2} \rho v_x^2
$$

$$
600\text{ N/m}^2 = \frac{3}{2} \left(1000\text{ kg/m}^3\right) v_x^2
$$

$$
v_x^2 = \frac{1200}{3000} = 0.4\text{ m}^2/\text{s}^2 \implies v_x = \sqrt{0.4} \approx 0.63\text{ m/s}
$$

**Step 4: Calculate the volume rate of flow.**
Convert $v_x$ to $\text{cm/s}$ ($0.63\text{ m/s} = 63\text{ cm/s}$) to match $A_x = 3\text{ cm}^2$:

$$
\text{Rate of flow} = A_x v_x = (3\text{ cm}^2)(63\text{ cm/s}) = 189\text{ cm}^3/\text{s}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Volume flow rate | $\frac{dV}{dt} = A V$ | Volume passing cross-section $A$ per unit time ($\text{m}^3/\text{s}$) |
| Mass flow rate | $\frac{dm}{dt} = \rho A V$ | Mass passing cross-section $A$ per unit time ($\text{kg/s}$) |
| Continuity (general) | $\rho_1 A_1 v_1 = \rho_2 A_2 v_2$ | Conservation of mass for any steady flow |
| Continuity (incompressible) | $A_1 v_1 = A_2 v_2$ | Constant volume flow rate when $\rho$ is constant |
| Continuity (branched pipe) | $A_1 V_1 = A_2 V_2 + A_3 V_3$ | Total inflow rate equals sum of outflow rates |
| Kinetic energy per unit volume | $\frac{1}{2} \rho v^2$ | Energy of motion per cubic meter ($\text{J/m}^3$ or $\text{Pa}$) |
| Potential energy per unit volume | $\rho g h$ | Gravitational energy per cubic meter ($\text{J/m}^3$ or $\text{Pa}$) |
| Pressure energy per unit volume | $P$ | Flow work per cubic meter ($\text{N/m}^2$ or $\text{Pa}$) |
| Bernoulli's Equation | $P + \rho g h + \frac{1}{2} \rho v^2 = \text{constant}$ | Conservation of mechanical energy for ideal fluid flow |

## Common Mistakes and JEE Traps

1. **Thinking narrow pipes have higher pressure:**
   - **Wrong:** "The pipe narrows, so the fluid gets squeezed and the pressure increases."
   - **Right:** By continuity ($A v = \text{constant}$), a narrower section forces the fluid to speed *up*. By Bernoulli's equation in a horizontal pipe ($P + \frac{1}{2} \rho v^2 = \text{constant}$), higher speed means **lower** pressure.

2. **Mixing CGS and SI units in Bernoulli's equation:**
   - **Wrong:** Plugging $A$ in $\text{cm}^2$, $\Delta P$ in $\text{N/m}^2$, and $\rho = 1\text{ g/cm}^3$ directly into $P + \frac{1}{2}\rho v^2$.
   - **Right:** Always convert all quantities to consistent SI units ($\text{m}^2$, $\text{kg/m}^3$, $\text{N/m}^2$, $\text{m/s}$) before substituting into Bernoulli's equation. (Unit cancellation only works in $A_1 v_1 = A_2 v_2$ when both sides use the same area and speed units.)

3. **Applying Bernoulli's equation to viscous or turbulent flow:**
   - **Wrong:** Using $P_1 + \rho g h_1 + \frac{1}{2}\rho v_1^2 = P_2 + \rho g h_2 + \frac{1}{2}\rho v_2^2$ when friction/viscosity is present.
   - **Right:** Bernoulli's theorem is derived assuming **ideal fluid flow** (incompressible, non-viscous, irrotational, steady). If viscous forces are present, mechanical energy is dissipated and the sum is no longer constant.

4. **Confusing steady flow with uniform flow:**
   - **Wrong:** Assuming velocity must be the same everywhere in steady flow.
   - **Right:** In steady flow, velocity and density are constant **with respect to time** at any fixed point, but they can still vary **with respect to position** (such as when a pipe narrows).

## Quick Check (Try It Yourself)

**Question 1:** Can two streamlines in a steady fluid flow ever intersect? Why or why not?

<details>
<summary>Show Answer & Explanation</summary>

No, two streamlines can never cross each other. The tangent to a streamline at any point gives the direction of the fluid velocity at that point. If two streamlines intersected, there would be two different directions of velocity at the same point, which is impossible in steady flow.

</details>

**Question 2:** Water flows through a horizontal pipe whose cross-sectional area decreases from $6\text{ cm}^2$ to $2\text{ cm}^2$. If the speed of water in the wider section is $1.5\text{ m/s}$, what is its speed in the narrower section, and is the pressure higher in the wider or narrower section?

<details>
<summary>Show Answer & Explanation</summary>

By the Equation of Continuity for an incompressible fluid:

$$
A_1 v_1 = A_2 v_2
$$

$$
(6\text{ cm}^2)(1.5\text{ m/s}) = (2\text{ cm}^2) v_2 \implies v_2 = 4.5\text{ m/s}
$$

Since the pipe is horizontal ($h_1 = h_2$), Bernoulli's equation gives $P + \frac{1}{2}\rho v^2 = \text{constant}$. Because the speed is lower in the wider section ($1.5\text{ m/s} < 4.5\text{ m/s}$), the **pressure is higher in the wider section**.

</details>

**Question 3:** A horizontal pipe has a pressure drop of $1500\text{ N/m}^2$ between a wider section of area $4\text{ cm}^2$ and a narrower section of area $2\text{ cm}^2$. If water ($\rho = 1000\text{ kg/m}^3$) flows steadily through it, find the speed of water in the wider section.

<details>
<summary>Show Answer & Explanation</summary>

Let $v_1$ be the speed in the wider section ($A_1 = 4\text{ cm}^2$) and $v_2$ be the speed in the narrower section ($A_2 = 2\text{ cm}^2$). By continuity:

$$
\frac{v_2}{v_1} = \frac{4}{2} = 2 \implies v_2 = 2 v_1
$$

By Bernoulli's equation for a horizontal pipe:

$$
P_1 - P_2 = \frac{1}{2} \rho (v_2^2 - v_1^2) = \frac{1}{2} \rho (4 v_1^2 - v_1^2) = \frac{3}{2} \rho v_1^2
$$

Substituting $P_1 - P_2 = 1500\text{ N/m}^2$ and $\rho = 1000\text{ kg/m}^3$:

$$
1500 = \frac{3}{2} (1000) v_1^2 = 1500 v_1^2 \implies v_1^2 = 1 \implies v_1 = 1\text{ m/s}
$$

</details>

