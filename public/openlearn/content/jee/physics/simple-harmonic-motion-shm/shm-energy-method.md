## Introduction

When a block hangs from a massive pulley, or a ring rolls back and forth against a spring, tracking every force and torque with free-body diagrams can get messy fast. The **Energy Method** gives you a cleaner, faster alternative: instead of hunting for vector forces and constraint accelerations, you write down a single scalar equation for the **total mechanical energy** of the system and differentiate it with respect to time.

Think of an ideal roller coaster gliding back and forth in a smooth valley without friction. At the bottom of the valley, all its energy is kinetic; as it climbs either slope, kinetic energy trades into potential energy, yet the total energy stays constant. Because that total energy never changes with time, its time derivative is zero and that single fact immediately reveals the acceleration of the oscillation.

### Prerequisites

Before diving in, make sure you are comfortable with:

- The standard defining equation of Simple Harmonic Motion (SHM): $a = -\omega^2 x$, where $a$ is acceleration, $x$ is displacement from the mean position, and $\omega$ is angular frequency.
- Basic mechanical energy terms: translational kinetic energy $\frac{1}{2}mv^2$, rotational kinetic energy $\frac{1}{2}I\omega_{\text{rot}}^2$, spring potential energy $\frac{1}{2}kx^2$, and gravitational potential energy $mgh$.
- Basic chain-rule differentiation with respect to time $t$: $\frac{d}{dt}(x^2) = 2x\frac{dx}{dt} = 2xv$ and $\frac{d}{dt}(v^2) = 2v\frac{dv}{dt} = 2va$.

## The Four-Step Energy Method

In any undamped, conservative oscillating system, total mechanical energy $E = K + U$ remains constant throughout the motion. The workflow below turns that conservation law into a systematic recipe for finding $\omega$ and the time period $T$.

![Graph of kinetic, potential, and total mechanical energy versus time in simple harmonic motion](assets/shm-energy-vs-time.webp)
*Figure: Kinetic and potential energy oscillate out of phase while total mechanical energy remains constant over time.*

```mermaid
flowchart TD
    A["Step 1: Locate Mean Position"] --> B["Step 2: Write Total Energy E = K + U at displacement x"]
    B --> C["Step 3: Differentiate dE/dt = 0 to find acceleration a"]
    C --> D["Step 4: Compare with a = -omega^2 x to get omega and T"]
```

### Step 1: Locate the Mean Position

Find the equilibrium (mean) position of the system and write down the equilibrium condition, if any (for example, balancing gravity against an initial spring stretch). Measuring displacement $x$ from this mean position ensures that constant equilibrium forces cancel cleanly later.

### Step 2: Write Total Mechanical Energy at Displacement $x$

Displace the system slightly by $x$ from the mean position, where its speed is $v$. Write the total mechanical energy:

$$
E = K + U
$$

Include all translational and rotational kinetic energy terms in $K$, and all elastic and gravitational potential energy terms in $U$. When gravity is involved, take the **mean position as the reference level** ($U_g = 0$) for writing gravitational potential energy.

### Step 3: Differentiate with Respect to Time

Since total mechanical energy in undamped SHM remains constant, its time derivative is zero:

$$
\frac{dE}{dt} = 0
$$

Differentiate your expression for $E$ with respect to time $t$ using $\frac{dx}{dt} = v$ and $\frac{dv}{dt} = a$. Factor out $v$ (for $v \neq 0$) and solve for the acceleration $a$ in terms of $x$.

### Step 4: Compare with the Standard SHM Equation

Compare your acceleration expression with the standard defining equation of linear SHM:

$$
a = -\omega^2 x
$$

Read off $\omega^2$, take the square root to get the angular frequency $\omega$, and compute the time period:

$$
T = \frac{2\pi}{\omega}
$$

## Worked Examples

### Example 1: Horizontal Spring-Block System

A block of mass $m$ rests on a smooth horizontal surface and is attached to a wall by an ideal spring of spring constant $k$. It is displaced slightly from rest and released. Find the time period of oscillation using the Energy Method.

![Horizontal mass m attached to a spring of spring constant k on a frictionless surface](content/jee/physics/thermodynamics/assets/mass-on-spring-shm.webp)
*Figure: A horizontal spring-block system of mass m and spring constant k oscillating on a frictionless surface.*

**Idea / Strategy:** On a horizontal frictionless surface, gravity does no work during horizontal motion, so the mean position is simply the spring's natural length and the total energy is the sum of translational kinetic energy and spring potential energy.

**Step 1 (Mean Position):** At equilibrium, the net horizontal force is zero, so the block sits at the **natural length position** (NLP) of the spring ($x = 0$).

**Step 2 (Total Energy):** At displacement $x$ from the equilibrium position, let the block move with speed $v$. The total mechanical energy is:

$$
E = K + U = \frac{1}{2}mv^2 + \frac{1}{2}kx^2
$$

**Step 3 (Differentiate):** Differentiate $E$ with respect to time $t$ and set $\frac{dE}{dt} = 0$:

$$
\frac{dE}{dt} = \frac{1}{2}m(2va) + \frac{1}{2}k(2xv) = 0
$$

$$
mva + kxv = 0
$$

Dividing through by $v$ gives the acceleration:

$$
a = -\frac{k}{m}x
$$

**Step 4 (Compare and Extract $T$):** Comparing with $a = -\omega^2 x$:

$$
\omega^2 = \frac{k}{m} \implies \omega = \sqrt{\frac{k}{m}}
$$

$$
T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}}
$$

### Example 2: Pure Rolling Ring Attached to a Spring

A uniform ring of mass $m$ and radius $R$ rests on a rough horizontal surface, attached at its center to a horizontal spring of spring constant $k$. The ring is displaced slightly from its natural length position and released. Assuming **pure rolling**, find the time period of oscillation.

**Idea / Strategy:** Because the ring rolls without slipping, it possesses both translational and rotational kinetic energy. Using the pure-rolling constraint $\omega_{\text{rot}} = \frac{v}{R}$ lets us express the entire kinetic energy in terms of $v$ alone before differentiating.

**Step 1 (Mean Position):** In equilibrium on the horizontal surface, the spring is at its natural length ($x = 0$).

**Step 2 (Total Energy):** At displacement $x$ from the natural length, let the center of the ring move at speed $v$ and rotate at angular speed $\omega_{\text{rot}}$. For a ring, the moment of inertia about its center is $I = mR^2$, and pure rolling requires $\omega_{\text{rot}} = \frac{v}{R}$. The total mechanical energy is:

$$
E = U + K = \frac{1}{2}kx^2 + \frac{1}{2}mv^2 + \frac{1}{2}I\omega_{\text{rot}}^2
$$

Substitute $I = mR^2$ and $\omega_{\text{rot}} = \frac{v}{R}$:

$$
E = \frac{1}{2}kx^2 + \frac{1}{2}mv^2 + \frac{1}{2}(mR^2)\left(\frac{v}{R}\right)^2
$$

$$
E = \frac{1}{2}kx^2 + mv^2
$$

**Step 3 (Differentiate):** Differentiate $E$ with respect to time $t$ and set $\frac{dE}{dt} = 0$:

$$
\frac{dE}{dt} = \frac{1}{2}k(2xv) + m(2va) = 0
$$

$$
kxv + 2mva = 0
$$

Solving for $a$:

$$
a = -\left(\frac{k}{2m}\right)x
$$

**Step 4 (Compare and Extract $T$):** Comparing with $a = -\omega^2 x$ (where $\omega$ is the angular frequency of SHM):

$$
\omega^2 = \frac{k}{2m} \implies \omega = \sqrt{\frac{k}{2m}}
$$

$$
T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{2m}{k}}
$$

### Example 3: Massive Pulley–Spring–Block System Without Slipping

A block of mass $m$ hangs vertically from a string that passes over a massive pulley of radius $r$ and moment of inertia $I$ about its axle. The other end of the string is attached to a vertical spring of spring constant $k$ anchored to the floor. If the block is displaced slightly downward from equilibrium and released, find the time period of oscillation. Assume sufficient friction between the pulley and string so that the string does not slip over the pulley surface.

**Idea / Strategy:** Gravity shifts the equilibrium position by stretching the spring by $h$. Writing gravitational potential energy with the equilibrium position as the zero reference makes the constant $kh$ and $mg$ terms cancel automatically when we differentiate.

**Step 1 (Mean Position):** When the block of mass $m$ is in equilibrium, the tension in the string must equal $mg$, and the spring is stretched by an amount $h$ such that:

$$
mg = kh
$$

**Step 2 (Total Energy):** Displace the block downward by $x$ from the equilibrium position. At this instant, let the block move at speed $v$. Because the string does not slip over the pulley, the pulley rotates at angular speed $\omega_{\text{rot}} = \frac{v}{r}$. Meanwhile, the total extension of the spring is $(x + h)$, and taking the equilibrium position as the gravitational reference level gives a gravitational potential energy of $-mgx$. Thus, the total energy $E_T$ of the oscillating system is:

$$
E_T = \frac{1}{2}mv^2 + \frac{1}{2}I\omega_{\text{rot}}^2 + \frac{1}{2}k(x + h)^2 - mgx
$$

Substitute $\omega_{\text{rot}} = \frac{v}{r}$:

$$
E_T = \frac{1}{2}mv^2 + \frac{1}{2}I\left(\frac{v}{r}\right)^2 + \frac{1}{2}k(x + h)^2 - mgx
$$

**Step 3 (Differentiate):** Differentiate $E_T$ with respect to time $t$ and set $\frac{dE_T}{dt} = 0$:

$$
\frac{dE_T}{dt} = \frac{1}{2}m\left(2v\frac{dv}{dt}\right) + \frac{1}{2}I\left(\frac{1}{r^2}\right)\left(2v\frac{dv}{dt}\right) + \frac{1}{2}k\left[2(x + h)\frac{dx}{dt}\right] - mg\left(\frac{dx}{dt}\right) = 0
$$

$$
mva + \frac{I}{r^2}va + k(x + h)v - mgv = 0
$$

Since $mg = kh$ from Step 1, the $khv$ and $-mgv$ terms cancel out:

$$
\left(m + \frac{I}{r^2}\right)va + kxv = 0
$$

$$
a = -\left(\frac{k}{m + \frac{I}{r^2}}\right)x
$$

**Step 4 (Compare and Extract $T$):** Comparing with $a = -\omega^2 x$:

$$
\omega = \sqrt{\frac{k}{m + \frac{I}{r^2}}}
$$

$$
T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m + \frac{I}{r^2}}{k}}
$$

### Example 4: Floating Wooden Cube in a Liquid

A wooden cube of density $\frac{\rho}{3}$ and side $l$ floats in a liquid of density $\rho$ with its upper and lower surfaces horizontal. If the cube is pushed slightly down and released, it performs simple harmonic motion of period $T$. Find $T$.

![Floating block in liquid showing downward weight and upward buoyant force](assets/buoyancy-floating-block.webp)
*Figure: Equilibrium between downward weight and upward buoyant force for a floating body in a liquid.*

**Idea / Strategy:** Pushing the cube down by $x$ below its floating equilibrium displaces an extra volume $Ax$ of liquid (where $A = l^2$), creating an upward restoring buoyant force $\rho A g x$ just like a spring of effective stiffness $k_{\text{eff}} = \rho A g$.

**Step 1 (Mean Position):** At floating equilibrium, the weight of the cube balances the upward buoyant force. With cross-sectional area $A = l^2$, the mass of the cube is $m = \frac{\rho}{3}Al$, so equilibrium occurs when one-third of the cube's height is submerged.

**Step 2 (Total Energy):** When the cube is pushed down by a small displacement $x$ from its equilibrium position and moves with speed $v$, the net restoring force is $F_{\text{net}} = -\rho A g x$, which corresponds to an effective potential energy $\frac{1}{2}(\rho A g)x^2$ relative to the mean position. The total mechanical energy is:

$$
E = \frac{1}{2}mv^2 + \frac{1}{2}\rho A g x^2 = \frac{1}{2}\left(\frac{\rho}{3}Al\right)v^2 + \frac{1}{2}\rho A g x^2
$$

**Step 3 (Differentiate):** Differentiate $E$ with respect to time $t$ and set $\frac{dE}{dt} = 0$:

$$
\frac{dE}{dt} = \left(\frac{\rho}{3}Al\right)va + \rho A g x v = 0
$$

Canceling $\rho A v$ gives:

$$
\frac{l}{3}a + gx = 0 \implies a = -\left(\frac{3g}{l}\right)x
$$

**Step 4 (Compare and Extract $T$):** Comparing with $a = -\omega^2 x$:

$$
\omega^2 = \frac{3g}{l} \implies \omega = \sqrt{\frac{3g}{l}}
$$

$$
T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{l}{3g}}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Total Mechanical Energy | $E = K + U$ | Constant in undamped SHM ($\text{J}$) |
| Energy Conservation Condition | $\frac{dE}{dt} = 0$ | Differentiating gives $a$ in terms of $x$ ($\text{J/s}$) |
| Standard SHM Acceleration | $a = -\omega^2 x$ | $\omega$ is angular frequency ($\text{rad/s}$), $x$ in $\text{m}$ |
| Time Period | $T = \frac{2\pi}{\omega}$ | Duration of one complete oscillation ($\text{s}$) |
| Horizontal Spring-Block Period | $T = 2\pi\sqrt{\frac{m}{k}}$ | Mass $m$ ($\text{kg}$), spring constant $k$ ($\text{N/m}$) |
| Pure Rolling Ring Period | $T = 2\pi\sqrt{\frac{2m}{k}}$ | Ring of mass $m$ and radius $R$ rolling without slipping ($\text{s}$) |
| Massive Pulley–Spring–Block Period | $T = 2\pi\sqrt{\frac{m + I/r^2}{k}}$ | Pulley inertia $I$ ($\text{kg}\cdot\text{m}^2$), radius $r$ ($\text{m}$) |
| Floating Cube Period | $T = 2\pi\sqrt{\frac{l}{3g}}$ | Cube of side $l$, density $\rho/3$ in liquid of density $\rho$ ($\text{s}$) |

## Common Mistakes and JEE Traps

1. **Forgetting the equilibrium stretch $h$ in the spring energy:** Writing $\frac{1}{2}kx^2$ instead of $\frac{1}{2}k(x + h)^2 - mgx$ for a vertical spring-block system. When $mg = kh$, the linear $khx$ and $-mgx$ terms cancel only if you include both the initial extension $h$ and the gravitational potential energy $-mgx$.
2. **Omitting rotational kinetic energy in rolling or pulley systems:** Treating a pure rolling ring as a sliding block (giving $\frac{1}{2}mv^2$ instead of $mv^2$) or ignoring $\frac{1}{2}I\omega_{\text{rot}}^2$ for a massive pulley leads to missing the factor of $2$ in $2m$ or the $\frac{I}{r^2}$ term.
3. **Mixing up angular speed of rotation with SHM angular frequency:** Both are often denoted by $\omega$. Keep the instantaneous rotational speed $\omega_{\text{rot}} = \frac{v}{r}$ clearly separate from the constant SHM angular frequency $\omega$ in $a = -\omega^2 x$.

## Quick Check (Try It Yourself)

**Question 1:** Why does the Energy Method allow us to set $\frac{dE}{dt} = 0$ when finding the time period of an ideal oscillating system?

<details>
<summary>Show Answer & Explanation</summary>

In an undamped, conservative oscillating system, mechanical energy continuously converts between kinetic energy $K$ and potential energy $U$, but the **total mechanical energy** $E = K + U$ remains constant over time. Because the derivative of any constant with respect to time is zero, $\frac{dE}{dt} = 0$ holds at every instant.

</details>

**Question 2:** In the massive pulley–spring–block system of Example 3, suppose the pulley is a uniform solid disc of mass $M$ and radius $r$ (so $I = \frac{1}{2}Mr^2$). What is the time period of oscillation of the block of mass $m$?

<details>
<summary>Show Answer & Explanation</summary>

Using the general formula from Example 3:

$$T = 2\pi\sqrt{\frac{m + \frac{I}{r^2}}{k}}$$

Substitute $I = \frac{1}{2}Mr^2$:

$$\frac{I}{r^2} = \frac{\frac{1}{2}Mr^2}{r^2} = \frac{M}{2}$$

Therefore, the time period is:

$$T = 2\pi\sqrt{\frac{m + \frac{M}{2}}{k}}$$

</details>

**Question 3:** A uniform ring of mass $m$ and radius $R$ performs pure rolling while attached to a spring of constant $k$ (as in Example 2). If the ring is replaced by a block of the same mass $m$ sliding on a frictionless surface with the same spring $k$, how does the time period change?

<details>
<summary>Show Answer & Explanation</summary>

For the pure rolling ring, the total kinetic energy is $\frac{1}{2}mv^2 + \frac{1}{2}I\omega_{\text{rot}}^2 = mv^2$, giving:

$$
T_{\text{ring}} = 2\pi\sqrt{\frac{2m}{k}}
$$

For the sliding block without rotation, the kinetic energy is only $\frac{1}{2}mv^2$, giving:

$$
T_{\text{block}} = 2\pi\sqrt{\frac{m}{k}}
$$

Thus, the time period decreases by a factor of $\sqrt{2}$ (i.e., $T_{\text{block}} = \frac{T_{\text{ring}}}{\sqrt{2}}$).

</details>

