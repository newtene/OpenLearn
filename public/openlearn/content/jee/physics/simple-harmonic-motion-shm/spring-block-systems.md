## Introduction

Imagine bouncing gently on a trampoline, feeling the suspension springs of a car absorb a speed bump, or watching a bungee jumper bob up and down at the end of an elastic cord. In every one of these situations, a stretched or compressed elastic object pulls or pushes a mass back toward a central resting spot. When that restoring force grows in direct proportion to how far the object is displaced, the resulting back-and-forth motion is **Simple Harmonic Motion (SHM)**.

Spring-block systems are the cleanest, most universal physical model of SHM. Once you master how a single spring and block behave, you can immediately understand how constant forces shift the oscillation center without changing the rhythm, how sudden collisions or accelerating frames alter amplitude, and how networks of springs, pulleys, or even solid elastic rods combine into a single equivalent spring.

**Prerequisites:** Before starting, you should be comfortable with Newton's second law ($F = ma$), Hooke's law for an ideal spring ($F = -kx$), basic conservation of linear momentum and mechanical energy, and the defining equation of linear SHM:

$$
a = -\omega^2 x
$$

where $\omega$ is the angular frequency and $T = \frac{2\pi}{\omega}$ is the time period.

---

## Single Spring-Mass Systems

### Horizontal Spring-Mass System

Picture a block of mass $m$ resting on a perfectly smooth (frictionless) horizontal surface, attached to one end of a light spring of force constant $k$ whose other end is fixed to a rigid wall. At the **natural length position (NLP)**, the spring is neither stretched nor compressed, so the block sits in equilibrium.

![Horizontal mass on a spring resting on a frictionless surface](content/jee/physics/thermodynamics/assets/mass-on-spring-shm.webp)
*Figure: Horizontal spring-mass system with spring constant k and mass m on a smooth surface.*

If you pull the block to the right by a displacement $x$ and release it, the spring pulls back with a restoring force proportional to $x$. By Hooke's law:

$$
F = -kx
$$

Applying Newton's second law ($F = ma$) gives the block's acceleration:

$$
ma = -kx \implies a = -\left(\frac{k}{m}\right)x
$$

Because $k$ and $m$ are constants, $a \propto -x$, confirming that the block executes SHM. Comparing this with the standard SHM equation $a = -\omega^2 x$, we read off the angular frequency:

$$
\omega^2 = \frac{k}{m} \implies \omega = \sqrt{\frac{k}{m}}
$$

Using $T = \frac{2\pi}{\omega}$, the time period of oscillation is:

$$
T = 2\pi\sqrt{\frac{m}{k}}
$$

### Vertical Spring-Mass System

Now hang the same spring vertically from a rigid ceiling and attach the block of mass $m$. Gravity pulls the block downward, so the spring must stretch to support it. At the new **equilibrium (mean) position**, the upward spring force balances the downward weight, giving an equilibrium extension $x_0$:

$$
kx_0 = mg \implies x_0 = \frac{mg}{k}
$$

What happens if we pull the block further downward by an additional displacement $x$ from this equilibrium position? The total stretch in the spring is now $(x_0 + x)$. Taking the downward direction as positive, the net force on the block is:

$$
F_{\text{net}} = mg - k(x_0 + x) = mg - kx_0 - kx
$$

Since $mg = kx_0$, those two constant terms cancel out completely:

$$
F_{\text{net}} = -kx \implies ma = -kx \implies a = -\left(\frac{k}{m}\right)x
$$

Comparing with $a = -\omega^2 x$ once again yields:

$$
\omega = \sqrt{\frac{k}{m}}, \qquad T = 2\pi\sqrt{\frac{m}{k}}
$$

Notice a remarkable consequence: **the time period of a spring-mass system is completely independent of the acceleration due to gravity ($g$)**. Gravity only shifts the equilibrium position downward by $\frac{mg}{k}$; it does not alter the stiffness $k$ or the mass $m$. Therefore, a watch or clock regulated by a spring-based oscillator keeps the exact same time everywhere on Earth, on the Moon, or in deep space.

---

## Spring-Block Systems Under Constant Forces

The vertical spring-mass system reveals a general principle: **if an additional constant force acts on a spring-block system, the time period remains unchanged; the constant force only shifts the equilibrium position.**

Let us see how this single rule handles three classic setups without needing to re-derive $T$ every time.

### Constant Horizontal Force $F_0$

Suppose a horizontal spring-block system is subjected to a constant rightward force $F_0$. At the new equilibrium position, the spring's leftward restoring force balances $F_0$:

$$
kx_0 = F_0 \implies x_0 = \frac{F_0}{k}
$$

The equilibrium position shifts by $\frac{F_0}{k}$ from the NLP in the direction of $F_0$, while the time period stays $T = 2\pi\sqrt{\frac{m}{k}}$.

### Block on a Smooth Inclined Plane

Place the spring-block system on a smooth plane inclined at angle $\theta$ to the horizontal, with the upper end of the spring fixed at the top of the incline. Along the incline, the block experiences a constant downward gravitational component $mg\sin\theta$. At equilibrium, the spring stretches by $x_0$ so that:

$$
kx_0 = mg\sin\theta \implies x_0 = \frac{mg\sin\theta}{k}
$$

The mean position shifts down the incline by $\frac{mg\sin\theta}{k}$ from the NLP, and the time period remains $T = 2\pi\sqrt{\frac{m}{k}}$.

### Block in an Accelerating Car

Suppose a horizontal spring-block system is mounted inside a car accelerating forward with constant acceleration $a$. Working in the non-inertial reference frame of the car, a constant pseudo-force $ma$ acts on the block opposite to the car's acceleration. At equilibrium inside the car, the spring force balances this pseudo-force:

$$
kx_0 = ma \implies x_0 = \frac{ma}{k}
$$

Again, the equilibrium position shifts by $\frac{ma}{k}$ relative to the NLP, and the time period in the car's frame is still $T = 2\pi\sqrt{\frac{m}{k}}$.

---

## Variation of Parameters During SHM

Real physics problems often disturb an oscillating spring-block system mid-motion changing its speed, mass, or reference frame. Let us analyze the four key scenarios step by step.

### Velocity Doubled at Displacement $X_0$

Suppose a block of mass $m$ oscillates with amplitude $A$ and angular frequency $\omega = \sqrt{\frac{k}{m}}$. At displacement $x = X_0$ from the mean position, its speed is $V_0$:

$$
V_0 = \omega\sqrt{A^2 - X_0^2}
$$

Suddenly, at that exact position $x = X_0$, an impulse doubles the block's speed to $2V_0$ while its mass $m$ and spring constant $k$ remain unchanged. Because $m$ and $k$ do not change, $\omega$ and the time period $T$ remain the same. Let the new amplitude be $A_{\text{new}}$:

$$
2V_0 = \omega\sqrt{A_{\text{new}}^2 - X_0^2}
$$

Dividing the second equation by the first and squaring both sides eliminates $V_0$ and $\omega$:

$$
4 = \frac{A_{\text{new}}^2 - X_0^2}{A^2 - X_0^2} \implies 4A^2 - 4X_0^2 = A_{\text{new}}^2 - X_0^2
$$

Solving for $A_{\text{new}}$ gives:

$$
A_{\text{new}} = \sqrt{4A^2 - 3X_0^2}
$$

### Inelastic Collision During Oscillation

When a moving block collides perfectly inelastically with another block and sticks to it, **linear momentum is conserved during the collision**, while the spring's extension does not have time to change at the instant of impact.

**Scenario A (Collision at displacement $X_0$):** A block of mass $m$ executing SHM of amplitude $A$ (with spring constant $k$) collides perfectly inelastically with an identical stationary block of mass $m$ at displacement $x = X_0$. Just before impact, its speed is:

$$
V_0 = \sqrt{\frac{k}{m}}\sqrt{A^2 - X_0^2}
$$

After sticking together, the combined mass is $2m$. The new angular frequency and time period are:

$$
\omega' = \sqrt{\frac{k}{2m}}, \qquad T_{\text{new}} = 2\pi\sqrt{\frac{2m}{k}}
$$

By conservation of linear momentum, $mV_0 = (2m)V_{\text{after}}$, so the speed immediately drops to $\frac{V_0}{2}$:

$$
\frac{V_0}{2} = \sqrt{\frac{k}{2m}}\sqrt{A_1^2 - X_0^2}
$$

Squaring both sides and substituting $V_0^2 = \frac{k}{m}(A^2 - X_0^2)$:

$$
\frac{1}{4}\left(\frac{k}{m}\right)(A^2 - X_0^2) = \left(\frac{k}{2m}\right)(A_1^2 - X_0^2) \implies 2(A_1^2 - X_0^2) = A^2 - X_0^2
$$

$$
A_1 = \sqrt{\frac{A^2 + X_0^2}{2}}
$$

**Scenario B (Collision at the unstretched position):** If a block of mass $m$ moving at speed $v$ strikes an identical stationary block of mass $m$ attached to an unstretched spring of constant $k$ and sticks to it, momentum conservation gives a common speed $\frac{v}{2}$. Because the spring is unstretched at that instant, the entire mechanical energy of the resulting SHM equals the kinetic energy just after collision:

$$
E_{\text{total}} = \frac{1}{2}(2m)\left(\frac{v}{2}\right)^2 = \frac{1}{4}mv^2
$$

Equating this to the maximum elastic potential energy $\frac{1}{2}kA^2$:

$$
\frac{1}{2}kA^2 = \frac{1}{4}mv^2 \implies A = v\sqrt{\frac{m}{2k}}
$$

### Two-Block System with Static Friction

Place a small block of mass $m$ on top of a larger block of mass $M$ attached to a horizontal spring of constant $k$ on a smooth surface. The coefficient of static friction between the two blocks is $\mu$. What is the maximum amplitude $A_{\max}$ for which the upper block does not slip?

For small amplitudes where both blocks move together as a single mass $(M + m)$, the angular frequency and time period are:

$$
\omega = \sqrt{\frac{k}{M + m}}, \qquad T = 2\pi\sqrt{\frac{M + m}{k}}
$$

At displacement $x$ from the mean position, the acceleration of both blocks is $a = -\omega^2 x = -\frac{kx}{M + m}$. The only horizontal force acting on the upper block is static friction $f$ from the lower block, so:

$$
f = m|a| = \frac{mkx}{M + m}
$$

Friction is largest at the extreme positions ($x = A$), where $f_{\text{req}} = \frac{mkA}{M + m}$. Since static friction cannot exceed $\mu mg$:

$$
\frac{mkA_{\max}}{M + m} = \mu mg \implies A_{\max} = \frac{\mu(M + m)g}{k}
$$

### Block in a Freely Falling Elevator

Suppose a block of mass $m$ hangs at rest from a spring of constant $k$ attached to the ceiling of a stationary elevator. Initially, the spring is stretched by $x_0 = \frac{mg}{k}$ to balance the block's weight.

Suddenly, the elevator cable breaks and the elevator falls freely with downward acceleration $g$. Working in the elevator's frame of reference, an upward pseudo-force $mg$ acts on the block, completely balancing its downward weight $mg$.

The only net force left on the block is the spring force $kx$ measured from the **unstretched position (NLP)**. Therefore, the unstretched position becomes the new mean position. Since the block starts from rest ($v = 0$) at a distance $\frac{mg}{k}$ below the NLP, that starting point is an extreme position so the block executes SHM inside the elevator with amplitude:

$$
A = \frac{mg}{k}
$$

---

## Spring Cutting and Spring Combinations

### Dependence of Spring Constant on Natural Length

Think of a uniform spring of natural length $l$ as a chain of identical tiny coils. When you pull the spring with a force $F$, every coil stretches by a tiny amount. If you cut the spring into shorter pieces and apply the same force $F$, there are fewer coils to share the stretch, so the total extension is smaller meaning a shorter spring is **stiffer**.

Specifically, the spring constant $k$ is inversely proportional to the natural length $l$:

$$
k \propto \frac{1}{l} \implies k_1 l_1 = k_2 l_2 = k_3 l_3 = \text{constant}
$$

If a spring of force constant $k$ is cut into $n$ equal pieces, each piece has length $\frac{l}{n}$, so the spring constant of each piece becomes:

$$
k_{\text{piece}} = nk
$$

### Series Combination

When two springs of constants $k_1$ and $k_2$ are connected end-to-end (in series) between a wall and a block of mass $m$, pulling the block by $x$ transmits the **same tension (force) $F$** through both springs, while their individual extensions $x_1$ and $x_2$ differ:

![Two springs connected end-to-end in series](content/jee/physics/mechanical-properties-of-solids/assets/springs-in-series.webp)
*Figure: Series combination of two springs where both springs experience the same tension.*

$$
F = k_1 x_1 = k_2 x_2, \qquad x = x_1 + x_2
$$

Because $x_1 = \frac{F}{k_1}$ and $x_2 = \frac{F}{k_2}$, the total extension is:

$$
x = \frac{F}{k_1} + \frac{F}{k_2} = F\left(\frac{1}{k_1} + \frac{1}{k_2}\right)
$$

Comparing this with $x = \frac{F}{k_{\text{eq}}}$, the equivalent spring constant $k_{\text{eq}}$ satisfies:

$$
\frac{1}{k_{\text{eq}}} = \frac{1}{k_1} + \frac{1}{k_2} \implies k_{\text{eq}} = \frac{k_1 k_2}{k_1 + k_2}
$$

Substituting $k_{\text{eq}}$ into $T = 2\pi\sqrt{\frac{m}{k_{\text{eq}}}}$ gives the time period:

$$
T = 2\pi\sqrt{\frac{m(k_1 + k_2)}{k_1 k_2}}
$$

Notice that in series, the extension of each spring is inversely proportional to its spring constant, and $k_{\text{eq}}$ is always smaller than the smallest individual spring constant.

### Parallel Combination

When two springs of constants $k_1$ and $k_2$ are connected side-by-side (in parallel) to the same block of mass $m$, displacing the block by $x$ stretches or compresses **both springs by the exact same amount $x$**. Their restoring forces add together:

![Two springs connected side-by-side in parallel](content/jee/physics/mechanical-properties-of-solids/assets/springs-in-parallel.webp)
*Figure: Parallel combination of two springs where both springs undergo the same extension.*

$$
F_{\text{net}} = -(k_1 x + k_2 x) = -(k_1 + k_2)x = ma
$$

Comparing with $F_{\text{net}} = -k_{\text{eq}} x$, the equivalent spring constant is simply the sum:

$$
k_{\text{eq}} = k_1 + k_2
$$

The time period is therefore:

$$
T = 2\pi\sqrt{\frac{m}{k_1 + k_2}}
$$

### Elastic Rod as a Spring

Even a solid elastic rod of length $L$, cross-sectional area $A$, and Young's modulus $Y$ behaves like a spring for small axial deformations. From the definition of Young's modulus, $Y = \frac{F/A}{\Delta L / L}$, rearranging for $F$ gives $F = \left(\frac{AY}{L}\right)\Delta L$. Comparing with Hooke's law $F = Kx$, the effective spring constant of the rod is:

$$
K = \frac{AY}{L}
$$

---

## Spring-Pulley Systems

When a massless pulley connects a spring to a block via an inextensible string, the block's displacement $y$ and the spring's extension $x_{\text{spring}}$ are no longer equal they are linked by the string constraint.

How do you find $k_{\text{eff}}$ systematically?

```mermaid
flowchart TD
    A["Displace block by small distance x from equilibrium"] --> B["Use string constraint to find spring extension x_s"]
    B --> C["Find spring tension F_s = k * x_s"]
    C --> D["Use massless pulley balance to find restoring force F_net on block"]
    D --> E["Read k_eff from F_net = -k_eff * x and compute T = 2*pi*sqrt(m / k_eff)"]
```

For example, if displacing the block by $y$ stretches the spring by $2y$ (say, because the pulley moves with the block and one end of the string is fixed), the spring force is $F = 2ky$. Since the pulley is massless, both string segments pull with $2ky$, giving a total restoring force $4ky$ on the block so $k_{\text{eff}} = 4k$. Conversely, if the block moves by $y$ and the pulley moves by $y/2$, the spring stretches by $y/2$, giving $k_{\text{eff}} = k/4$.

---

## Worked Examples

### Example 1: Three Spring-Mass Systems in Gravity-Free vs. Gravity Space

Three spring-mass systems are arranged as follows:
- (a) A block of mass $m$ placed between two fixed walls, connected to $k_1$ on the left and $k_2$ on the right.
- (b) A block of mass $m$ attached to two parallel springs $k_1$ and $k_2$ fixed to the same wall.
- (c) A block of mass $m$ attached to two springs $k_1$ and $k_2$ connected end-to-end (in series).

Find the time period of oscillations in each case in gravity-free space. How do the answers change if gravity is present?

**Idea / Strategy:** Displace the block by $x$ from equilibrium, identify whether the springs share the same displacement (parallel) or the same tension (series), find $k_{\text{eq}}$, and check if gravity affects $k_{\text{eq}}$.

1. **Case (a):** When the block is displaced by $x$ to the right, one spring stretches by $x$ and the other compresses by $x$. Both push/pull the block back toward equilibrium:

$$
F = k_1 x + k_2 x = (k_1 + k_2)x \implies k_{\text{eq}} = k_1 + k_2
$$

$$
T = 2\pi\sqrt{\frac{m}{k_1 + k_2}}
$$

2. **Case (b):** Both springs undergo the same displacement $x$, so $F = k_1 x + k_2 x \implies k_{\text{eq}} = k_1 + k_2$:

$$
T = 2\pi\sqrt{\frac{m}{k_1 + k_2}}
$$

3. **Case (c):** The springs are in series, so they carry the same tension $F$ and their extensions $x_1 = F/k_1$ and $x_2 = F/k_2$ add up to $x = F/k_{\text{eq}}$:

$$
\frac{1}{k_{\text{eq}}} = \frac{1}{k_1} + \frac{1}{k_2} \implies k_{\text{eq}} = \frac{k_1 k_2}{k_1 + k_2}
$$

$$
T = 2\pi\sqrt{\frac{m(k_1 + k_2)}{k_1 k_2}}
$$

4. **Effect of gravity:** When space is not gravity-free, **none of the time periods change**, because the time period of a spring-mass system is independent of gravity.

---

### Example 2: Infinite Springs in Series

Infinite springs with force constants $k, 2k, 4k, 8k, \dots$ are connected in series. Calculate the effective force constant $k_{\text{eff}}$ of the combination.

**Idea / Strategy:** Apply the series reciprocal formula and evaluate the resulting infinite geometric progression (G.P.) using $S_{\infty} = \frac{a}{1 - r}$.

1. Write the series combination formula:

$$
\frac{1}{k_{\text{eff}}} = \frac{1}{k} + \frac{1}{2k} + \frac{1}{4k} + \frac{1}{8k} + \dots
$$

2. Factor out $\frac{1}{k}$:

$$
\frac{1}{k_{\text{eff}}} = \frac{1}{k}\left(1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \dots\right)
$$

3. Inside the parentheses is an infinite G.P. with first term $a = 1$ and common ratio $r = \frac{1}{2}$:

$$
S_{\infty} = \frac{1}{1 - \frac{1}{2}} = 2
$$

4. Substitute back and invert:

$$
\frac{1}{k_{\text{eff}}} = \frac{2}{k} \implies k_{\text{eff}} = \frac{k}{2}
$$

---

### Example 3: Single Movable Pulley with a Spring ($k_{\text{eff}} = 4k$)

A massless pulley is suspended from a rigid ceiling by a string wrapped around it: one end of the string is fixed to the ceiling, and the other end is attached to a vertical spring of force constant $k = 4000\text{ N/m}$ fixed to the ceiling. A block of mass $m = 1\text{ kg}$ hangs from the axle of the pulley. Find the frequency of vertical oscillation of the block.

**Idea / Strategy:** Relate the block's displacement $y$ to the spring's stretch using the inextensible string constraint, then balance forces on the massless pulley to find the restoring force on the block.

1. If the block moves down by $y$, the pulley axle also moves down by $y$. Because the left segment of the string is fixed to the ceiling, the spring must stretch by $2y$.
2. The tension in the spring (and thus in the right string segment) is:

$$
T' = F = k(2y) = 2ky
$$

3. Since the pulley is massless, the net downward force on the pulley from the block's string must balance the upward tension from both string segments:

$$
T_{\text{block}} = F + T' = 2ky + 2ky = 4ky
$$

4. Thus, the effective spring constant on the block is $k' = 4k$. The oscillation frequency is:

$$
f = \frac{1}{2\pi}\sqrt{\frac{k'}{m}} = \frac{1}{2\pi}\sqrt{\frac{4k}{m}} = \frac{1}{2\pi}\sqrt{\frac{4 \times 4000}{1}} \approx 20\text{ Hz}
$$

---

### Example 4: Two-Pulley Spring System

A block of mass $m$ hangs from a system of two ideal massless pulleys and an ideal spring of force constant $k$. One end of the spring is fixed to the ceiling, and its other end is attached to the axle of the upper pulley, while the string arrangement gives a mechanical advantage of $4$ between the block and the spring. Find the period of small oscillations of the block.

**Idea / Strategy:** Track the spring extension when the block is displaced by $x$, find the spring force, and then find the restoring force on the block.

1. When the block is displaced downward by $x$, the two-pulley constraint causes the spring to stretch by $4x$.
2. The tension in the spring is therefore $F_{\text{spring}} = k(4x) = 4kx$.
3. Across the two massless pulleys, this tension is multiplied by $4$ at the block, so the restoring force acting on the block is:

$$
F_{\text{net}} = -(4)(4kx) = -16kx
$$

4. Reading off $k_{\text{eq}} = 16k$, the time period is:

$$
T = 2\pi\sqrt{\frac{m}{k_{\text{eq}}}} = 2\pi\sqrt{\frac{m}{16k}}
$$

---

### Example 5: Elastic Rod Oscillator

A rod of length $L = 4\text{ m}$, cross-sectional area $A = 4\text{ cm}^2$, and Young's modulus $Y = 2 \times 10^{10}\text{ N/m}^2$ is attached to a mass $m = 200\text{ kg}$. Find the angular frequency $\omega$ (in $\text{rad/s}$) of SHM of the mass.

**Idea / Strategy:** Convert the area to SI units ($\text{m}^2$), compute the rod's effective spring constant $K = \frac{AY}{L}$, and use $\omega = \sqrt{\frac{K}{m}}$.

1. Convert area to $\text{m}^2$: $A = 4\text{ cm}^2 = 4 \times 10^{-4}\text{ m}^2$.
2. Compute the effective spring constant of the rod:

$$
K = \frac{AY}{L} = \frac{(4 \times 10^{-4})(2 \times 10^{10})}{4} = 2 \times 10^6\text{ N/m}
$$

3. Compute the angular frequency:

$$
\omega = \sqrt{\frac{K}{m}} = \sqrt{\frac{2 \times 10^6}{200}} = \sqrt{10^4} = 100\text{ rad/s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Angular frequency (single spring) | $\omega = \sqrt{\frac{k}{m}}$ | Natural angular frequency ($\text{rad/s}$) |
| Time period (single spring) | $T = 2\pi\sqrt{\frac{m}{k}}$ | Period ($\text{s}$); independent of $g$ |
| Equilibrium shift under constant force | $x_0 = \frac{F_0}{k}$ | Shift from NLP ($\text{m}$); $mg/k$ vertical, $mg\sin\theta/k$ incline, $ma/k$ car |
| Spring cutting relation | $k_1 l_1 = k_2 l_2 = \text{const.}$ | $n$ equal parts give $k_{\text{piece}} = nk$ ($\text{N/m}$) |
| Series equivalent constant | $\frac{1}{k_{\text{eq}}} = \frac{1}{k_1} + \frac{1}{k_2}$ | Same tension; $k_{\text{eq}} = \frac{k_1 k_2}{k_1 + k_2}$ ($\text{N/m}$) |
| Parallel equivalent constant | $k_{\text{eq}} = k_1 + k_2$ | Same extension; forces add ($\text{N/m}$) |
| Elastic rod spring constant | $K = \frac{AY}{L}$ | $A$ area ($\text{m}^2$), $Y$ Young's modulus ($\text{N/m}^2$), $L$ length ($\text{m}$) |
| Max amplitude without slipping | $A_{\max} = \frac{\mu(M + m)g}{k}$ | Two-block horizontal system with static friction $\mu$ ($\text{m}$) |

---

## Common Mistakes and JEE Traps

1. **Thinking gravity changes the time period of a vertical or inclined spring:**
   - **Wrong:** Using $g\sin\theta$ or $g_{\text{eff}}$ inside the square root for $T$ of a spring-block system.
   - **Right:** Constant forces (gravity, incline component, uniform pseudo-force) **only shift the equilibrium position**. The time period is always $T = 2\pi\sqrt{\frac{m}{k}}$.

2. **Swapping the series and parallel formulas for springs:**
   - **Wrong:** Treating springs like resistors in series ($k_1 + k_2$).
   - **Right:** Springs behave like **capacitors**: series gives $\frac{1}{k_{\text{eq}}} = \frac{1}{k_1} + \frac{1}{k_2}$ (softer), while parallel gives $k_{\text{eq}} = k_1 + k_2$ (stiffer).

3. **Forgetting that cutting a spring increases its stiffness:**
   - **Wrong:** Assuming half a spring has spring constant $k/2$.
   - **Right:** Since $k \propto \frac{1}{l}$, cutting a spring into $n$ equal parts gives each part a spring constant of $nk$ (half a spring has constant $2k$).

4. **Using $V_{\text{after}}$ directly without checking energy in pulley-spring problems:**
   - **Wrong:** Assuming $k_{\text{eff}} = k$ whenever a single spring is attached to a pulley.
   - **Right:** Always relate the block's displacement $x$ to the spring's stretch $x_s$ and the pulley's force balance. If the spring stretches by $n x$, then $k_{\text{eff}} = n^2 k$.

---

## Quick Check (Try It Yourself)

1. A spring of force constant $k$ is cut into $3$ equal pieces, and these $3$ pieces are then connected in parallel to a block of mass $m$. What is the time period of oscillation?

<details>
<summary>Show Answer & Explanation</summary>

Cutting the spring of constant $k$ into $n = 3$ equal pieces gives each piece a spring constant of $k_{\text{piece}} = 3k$. When these $3$ pieces are connected in parallel, their spring constants add directly:

$$k_{\text{eq}} = 3k + 3k + 3k = 9k$$

Therefore, the time period is:

$$T = 2\pi\sqrt{\frac{m}{9k}} = \frac{2\pi}{3}\sqrt{\frac{m}{k}}$$

</details>

2. A vertical spring-mass system has a time period $T$ on Earth. What will be its time period on a planet where the acceleration due to gravity is $4g$, and how does the equilibrium extension change?

<details>
<summary>Show Answer & Explanation</summary>

The time period $T = 2\pi\sqrt{\frac{m}{k}}$ is independent of $g$, so the time period remains **$T$**. However, the equilibrium extension $x_0 = \frac{mg_{\text{planet}}}{k} = \frac{4mg}{k}$ becomes **$4$ times** as large as on Earth.

</details>

3. A block of mass $m$ oscillates horizontally with amplitude $A$ on a smooth surface. At displacement $x = \frac{A}{2}$ from the mean position, its velocity is suddenly doubled. Find the new amplitude $A_{\text{new}}$.

<details>
<summary>Show Answer & Explanation</summary>

Using $A_{\text{new}} = \sqrt{4A^2 - 3X_0^2}$ with $X_0 = \frac{A}{2}$:

$$A_{\text{new}} = \sqrt{4A^2 - 3\left(\frac{A}{2}\right)^2} = \sqrt{4A^2 - \frac{3}{4}A^2} = \sqrt{\frac{13}{4}A^2} = \frac{\sqrt{13}}{2}A$$

</details>

