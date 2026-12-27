## Introduction

Have you ever wondered why a massive steel ship floats effortlessly on the ocean while a tiny steel pebble sinks straight to the bottom, or why lifting a heavy bucket of water feels remarkably light until the moment it breaks the surface? Both experiences come down to **buoyancy** the upward push that any fluid exerts on an object placed in it.

Understanding buoyancy and floatation is essential for designing ships, submarines, hydrometers, and hot-air balloons, as well as solving a wide range of JEE Physics problems involving submerged bodies, accelerating containers, springs, and rotational equilibrium.

**Prerequisites:** Before diving in, you should be comfortable with:
- Mass density ($\rho = m / V$) and **relative density** (also called **specific gravity**), $\text{RD} = \frac{\text{Density of substance}}{\text{Density of water at } 4^\circ\text{C}}$ (where $\rho_{\text{water}} = 1\text{ g/cm}^3 = 1000\text{ kg/m}^3$).
- Hydrostatic pressure increasing with depth in a fluid at rest.
- Basic force balance ($\Sigma F = ma$) and torque balance ($\Sigma \tau = 0$).

---

## Archimedes' Principle and Its Proof

When a heavy object is immersed in water, it appears to weigh less than it does in air. This happens because the surrounding fluid exerts a net upward force on the object, called the **buoyant force** (or **upthrust**).

![Diagram illustrating the hydrostatic pressure derivation of Archimedes' principle for a submerged body](assets/archimedes-principle-proof.webp)
*Figure: Hydrostatic pressure forces on a submerged body equal the weight of the displaced fluid.*

**Statement of Archimedes' Principle:** A body wholly or partially submerged in a fluid is buoyed up by a force equal to the weight of the fluid displaced by the body.

If $V_i$ is the immersed volume of the solid, $\rho_L$ is the density of the liquid, and $g$ is the acceleration due to gravity, the magnitude of the buoyant force $F_B$ is:

$$
F_B = V_i \rho_L g
$$

### Proof for an Arbitrarily Shaped Body

**Intuition:** Rather than integrating pressure over a complicated curved surface, we can use a clever thought experiment: the fluid surrounding an immersed object does not know or care what is inside that boundary it exerts the exact same pressure on the surface as it did when that space was filled with fluid itself.

Consider an arbitrarily shaped body of volume $V$ placed in a container filled with a fluid of density $\rho_L$. (Even if we picture it completely immersed so $V_i = V$, complete immersion is not essential to the proof.)

1. **Before the body is immersed:** Imagine the region now occupied by the immersed part of the body was filled with the fluid itself. The volume of this fluid region is $V_i$, so its weight is:

$$
W_{\text{fluid}} = V_i \rho_L g
$$

2. **Hydrostatic equilibrium of that fluid region:** Because the fluid as a whole is at rest in hydrostatic equilibrium, the net upward force exerted by the surrounding fluid on this region (arising from the difference in pressure at different depths) must exactly balance its downward weight:

$$
F_{\text{upward}} = V_i \rho_L g
$$

3. **After the body displaces the fluid:** Now replace that fluid region with the solid body. Because pressure at any point in a fluid at rest depends only on the depth of that point below the free surface, the pressure at every point on the surface of the body is unchanged from what it was when fluid occupied that space.

4. **Conclusion:** Since the surface pressures are identical, the net upward force exerted by the surrounding fluid on the body must be exactly the same as the net upward force exerted on the original fluid region:

$$
F_B = V_i \rho_L g
$$

This proves Archimedes' Principle for a body of any arbitrary shape.

---

## Law of Floatation

**Intuition:** When you place an object in a liquid without holding it, two vertical forces compete: gravity pulls the object downward with its weight, while the liquid pushes it upward with the buoyant force. Whether the object floats, hovers, or sinks depends on which of these two forces wins which directly compares the object's density to the liquid's density.

![Diagram showing the downward weight and upward buoyant force acting on a body in a fluid](assets/buoyancy-floatation.webp)
*Figure: Balance between downward weight and upward buoyant force determines whether a body floats or sinks.*

Consider a solid object of total volume $V$ and density $\rho_s$ floating in a liquid of density $\rho_L$, with an immersed volume $V_i$.

For vertical equilibrium of the floating object:

$$
\text{Weight} = \text{Upthrust}
$$

$$
V \rho_s g = V_i \rho_L g
$$

Dividing both sides by $V \rho_L g$ gives the **fraction of volume immersed** in the liquid:

$$
\frac{V_i}{V} = \frac{\rho_s}{\rho_L}
$$

Multiplying by $100$ gives the **percentage of volume immersed** in the liquid:

$$
\text{Percentage immersed} = \frac{V_i}{V} \times 100 = \frac{\rho_s}{\rho_L} \times 100
$$

### The Three Cases of Immersion

Depending on how the solid's density $\rho_s$ compares with the liquid's density $\rho_L$, three distinct cases arise:

| Case | Density Condition | Behavior of the Body | Immersed Volume |
| :--- | :--- | :--- | :--- |
| **Partial Immersion (Floating)** | $\rho_s < \rho_L$ | Floats partially submerged at the surface | $V_i = V \left(\frac{\rho_s}{\rho_L}\right) < V$ |
| **Neutral Immersion** | $\rho_s = \rho_L$ | Whole rigid body is immersed and remains floating wherever it is left | $V_i = V$ |
| **Sinking** | $\rho_s > \rho_L$ | Weight exceeds maximum possible upthrust ($V \rho_L g$), so the body sinks | $V_i = V$ (at the bottom) |

---

## Apparent Weight and Buoyancy in Accelerating Fluids

**Intuition:** When a body is completely submerged in a liquid, the upward buoyant force supports part of its weight, so a spring balance or scale supporting the body reads less than its true weight in air.

### Apparent Weight of a Completely Immersed Body

If a body of total volume $V$ and density $\rho_s$ is completely immersed in a liquid of density $\rho_L$, the decrease in its weight equals the upthrust:

$$
W_{\text{app}} = W_{\text{actual}} - \text{Upthrust} = V \rho_s g - V \rho_L g
$$

Factoring out $V g$ gives:

$$
W_{\text{app}} = V g (\rho_s - \rho_L)
$$

If the liquid is water (density $\rho_w$), taking the ratio of the body's weight in air to its decrease in weight (upthrust) directly gives its **relative density ($\text{RD}$)**:

$$
\frac{\text{Weight in air}}{\text{Decrease in weight}} = \frac{\text{Weight in air}}{\text{Upthrust}} = \frac{V \rho_s g}{V \rho_w g} = \frac{\rho_s}{\rho_w} = \text{RD}
$$

### Buoyant Force in Accelerating Fluids

Suppose a body is dipped inside a liquid of density $\rho_L$ placed in an elevator (or vessel) moving with acceleration $\vec{a}$. In the accelerating frame, the effective acceleration due to gravity is $g_{\text{eff}} = |\vec{g} - \vec{a}|$, so the buoyant force becomes:

$$
F_B = V_i \rho_L g_{\text{eff}}
$$

- **Accelerating upward with $a$:** $g_{\text{eff}} = g + a$
- **Accelerating downward with $a$:** $g_{\text{eff}} = g - a$
- **Freely falling ($a = g$):** $g_{\text{eff}} = 0$, so the net buoyant force is zero (which is why air bubbles do not rise in a freely falling container of liquid).

---

## Progressive Worked Examples

### Example 1: Gold–Copper Ornament (Apparent Weight and Composition)

**Problem:** An ornament weighing $50\text{ g}$ in air weighs only $46\text{ g}$ in water. Assuming that some copper is mixed with gold to prepare the ornament, find the mass of copper in it. Specific gravity of gold is $20$ and that of copper is $10$.

**Idea / Strategy:** The loss of weight in water equals the buoyant force (upthrust) acting on the total volume of the ornament. Express the total volume as the sum of the volumes of copper and gold using $\text{Volume} = \frac{\text{Mass}}{\text{Density}}$.

Let $m$ (in grams) be the mass of copper in the ornament. Then the mass of gold is $(50 - m)\text{ g}$.

Using $\rho_{\text{copper}} = 10\text{ g/cm}^3$ and $\rho_{\text{gold}} = 20\text{ g/cm}^3$, the individual volumes are:

$$
V_1 = \frac{m}{10}\text{ cm}^3, \qquad V_2 = \frac{50 - m}{20}\text{ cm}^3
$$

When completely immersed in water ($\rho_w = 1\text{ g/cm}^3$):

$$
\text{Decrease in weight} = \text{Upthrust}
$$

$$
(50 - 46)g = (V_1 + V_2) \rho_w g
$$

Canceling $g$ and substituting $\rho_w = 1\text{ g/cm}^3$:

$$
4 = \frac{m}{10} + \frac{50 - m}{20}
$$

Multiply the entire equation by $20$:

$$
80 = 2m + 50 - m
$$

$$
m = 30\text{ g}
$$

Thus, the ornament contains **$30\text{ g}$ of copper** (and $20\text{ g}$ of gold).

---

### Example 2: Tension in a String in an Upward-Accelerating Vessel

**Problem:** The tension in a string holding a solid block below the surface of a liquid (of density greater than that of the solid) is $T_0$ when the system is at rest. What will be the tension $T$ in the string if the system has an upward acceleration $a$?

**Idea / Strategy:** Write the force balance on the block at rest to eliminate its mass and upthrust in terms of $T_0$. Then, when accelerating upward, replace $g$ with $g_{\text{eff}} = g + a$ in the upthrust and apply Newton's second law ($F_{\text{net}} = ma$).

Let $m$ be the mass of the block and $F$ be the upthrust on it when the system is at rest. Since the liquid is denser than the solid, the block tends to rise and the string pulls it downward.

At rest, for equilibrium of the block:

$$
F = T_0 + mg \qquad \text{(1)}
$$

When the vessel accelerates upward with acceleration $a$, the effective gravity becomes $g_{\text{eff}} = g + a$. Therefore, the new upthrust $F'$ is:

$$
F' = F \left(\frac{g + a}{g}\right) \qquad \text{(2)}
$$

Applying Newton's second law to the block in the upward direction:

$$
F' - T - mg = ma \qquad \text{(3)}
$$

Substitute $F'$ from (2) into (3):

$$
F \left(\frac{g + a}{g}\right) - T = m(g + a)
$$

Now substitute $F = T_0 + mg$ from (1):

$$
(T_0 + mg)\left(\frac{g + a}{g}\right) - T = m(g + a)
$$

$$
T_0\left(1 + \frac{a}{g}\right) + m(g + a) - T = m(g + a)
$$

Canceling $m(g + a)$ from both sides gives:

$$
T = T_0 \left(1 + \frac{a}{g}\right)
$$

---

### Example 3: Plastic Cube Floating on a Vertical Spring

**Problem:** A cubical block of plastic of edge $3\text{ cm}$ floats in water. The lower surface of the cube just touches the free end of a vertical spring fixed at the bottom of the pot. Find the maximum weight $W$ that can be put on the block without wetting it. Density of plastic $= 800\text{ kg/m}^3$, spring constant $k = 100\text{ N/m}$, and $g = 10\text{ m/s}^2$.

**Idea / Strategy:** First find how much of the cube sits above water initially this equals the maximum distance the cube can sink (and thus the spring's compression) before its top face gets wet. At that limiting point, the full upthrust plus the spring force balances the block's weight plus the added weight $W$.

1. **Initial immersion:** The specific gravity of the plastic block is $\frac{800}{1000} = 0.8$. Thus, the height initially submerged in water is:

$$
h_{\text{in}} = 3\text{ cm} \times 0.8 = 2.4\text{ cm}
$$

The height initially outside water is:

$$
h_{\text{out}} = 3\text{ cm} - 2.4\text{ cm} = 0.6\text{ cm} = 0.006\text{ m}
$$

2. **Limiting condition (just before wetting):** To put the maximum weight $W$ without wetting the top face, the block becomes completely immersed, which compresses the spring by $x = 0.6\text{ cm} = 0.006\text{ m}$.

3. **Volume and forces at complete immersion:**
The volume of the cube (and of displaced water) is:

$$
V = (3 \times 10^{-2}\text{ m})^3 = 27 \times 10^{-6}\text{ m}^3
$$

- **Buoyant force:**

$$
F_B = V \rho_w g = (27 \times 10^{-6}\text{ m}^3)(1000\text{ kg/m}^3)(10\text{ m/s}^2) = 0.27\text{ N}
$$

- **Upward spring force:**

$$
F_{\text{spring}} = k x = (100\text{ N/m})(0.6 \times 10^{-2}\text{ m}) = 0.6\text{ N}
$$

- **Weight of the plastic block:**

$$
W' = V \rho_s g = (27 \times 10^{-6}\text{ m}^3)(800\text{ kg/m}^3)(10\text{ m/s}^2) \approx 0.22\text{ N}
$$

4. **Force balance:**

$$
F_B + F_{\text{spring}} = W' + W
$$

$$
W = 0.27\text{ N} + 0.6\text{ N} - 0.22\text{ N} = 0.65\text{ N}
$$

---

### Example 4: Hinged Wooden Plank in Water (Torque Balance)

**Problem:** A wooden plank of length $2l$ and uniform cross-section is hinged at one end $O$ at the bottom of a tank. The tank is filled with water up to a height $l$. The specific gravity of the plank is $0.5$. Find the angle $\theta$ that the plank makes with the vertical in the equilibrium position (exclude $\theta = 0^\circ$).

**Idea / Strategy:** Because the plank is hinged at $O$, net force equilibrium involves an unknown hinge reaction. Taking torques about the hinge $O$ eliminates the hinge force completely, leaving a direct balance between the downward weight acting at the plank's midpoint and the upward buoyant force acting at the midpoint of the submerged segment.

Let the plank make an angle $\theta$ with the vertical, and let $C$ be the point where the plank meets the water surface.

1. **Geometry of the submerged part:** Since the water depth is $l$, the submerged length $OC$ satisfies $OC \cos\theta = l$, so:

$$
OC = \frac{l}{\cos\theta}
$$

The weight $mg$ acts at the center $B$ of the plank, at distance $OB = l$ from $O$.
The buoyant force $F$ acts at the center $A$ of the dipped part $OC$, at distance:

$$
OA = \frac{OC}{2} = \frac{l}{2\cos\theta}
$$

2. **Weight and buoyant force:** Let $\lambda$ be the mass per unit length of the plank. Then:

$$
mg = 2l \lambda g
$$

The mass of the submerged part $OC$ of the plank is $\left(\frac{l}{\cos\theta}\right)\lambda$. Since the specific gravity of the plank is $0.5$, the density of water is twice that of the plank, so the mass of water displaced by the segment $OC$ is:

$$
m_{\text{water}} = \frac{1}{0.5} \left(\frac{l}{\cos\theta}\right)\lambda = \frac{2 l \lambda}{\cos\theta}
$$

Therefore, the buoyant force is:

$$
F = \frac{2 l \lambda g}{\cos\theta}
$$

3. **Torque balance about the hinge $O$:**

$$
mg (OB) \sin\theta = F (OA) \sin\theta
$$

Since $\theta \neq 0^\circ$, we can divide both sides by $\sin\theta$:

$$
(2 l \lambda g)(l) = \left(\frac{2 l \lambda g}{\cos\theta}\right)\left(\frac{l}{2\cos\theta}\right)
$$

Canceling $2 l^2 \lambda g$ from both sides:

$$
1 = \frac{1}{2\cos^2\theta} \implies \cos^2\theta = \frac{1}{2}
$$

$$
\cos\theta = \frac{1}{\sqrt{2}} \implies \theta = 45^\circ
$$

---

### Example 5: Floating Ice Block with a Cylindrical Cavity

**Problem:** A large cuboid block of ice of height $l$ and density $\rho_{\text{ice}} = 0.9 \rho_w$ has a large vertical cylindrical hole along its axis. This block is floating in a lake. Find the length of the rope required to raise a bucket of water through the hole.

**Idea / Strategy:** Water fills the vertical hole up to the lake's free surface level. Therefore, the minimum length of rope needed to reach the water surface from the top of the ice block is simply the height $h$ of the ice block protruding above the water.

Let $A$ be the cross-sectional area of the ice cuboid excluding the vertical hole, and let $h$ be the height of the ice block above the water surface. Then the submerged height is $(l - h)$.

For vertical equilibrium of the floating ice block:

$$
\text{Weight of ice block} = \text{Weight of liquid displaced}
$$

$$
A \rho_{\text{ice}} l g = A \rho_w (l - h) g
$$

Cancel $A g$ from both sides and substitute $\rho_{\text{ice}} = 0.9 \rho_w = \frac{9}{10} \rho_w$:

$$
\frac{9}{10} l = l - h
$$

$$
h = l - \frac{9}{10} l = \frac{l}{10}
$$

Thus, the length of rope required to reach the water surface through the hole is **$\frac{l}{10}$**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Relative Density (RD)** | $\text{RD} = \frac{\rho_{\text{substance}}}{\rho_{\text{water at } 4^\circ\text{C}}}$ | Dimensionless ratio; equals density in $\text{g/cm}^3$ |
| **Buoyant Force (Upthrust)** | $F_B = V_i \rho_L g$ | Upward force on submerged volume $V_i$; in $\text{N}$ |
| **Fraction of Volume Immersed** | $\frac{V_i}{V} = \frac{\rho_s}{\rho_L}$ | Valid for a floating body ($\rho_s \le \rho_L$); dimensionless |
| **Percentage Immersed** | $\% \text{ immersed} = \frac{\rho_s}{\rho_L} \times 100$ | Percentage of total volume $V$ below liquid surface |
| **Apparent Weight (Submerged)** | $W_{\text{app}} = V g (\rho_s - \rho_L)$ | Effective weight when completely immersed; in $\text{N}$ |
| **Buoyancy in Accelerating Frame** | $F_B = V_i \rho_L g_{\text{eff}}$ | $g_{\text{eff}} = \lvert\vec{g} - \vec{a}\rvert$ ($g + a$ upward, $g - a$ downward) |

---

## Common Mistakes and JEE Traps

1. **Using total volume $V$ instead of immersed volume $V_i$ in $F_B$:**
   - **Wrong:** Writing $F_B = V \rho_L g$ for a body that is only floating at the surface.
   - **Right:** $F_B$ always depends on the **displaced** (immersed) volume $V_i$, not the total volume $V$ of the body.

2. **Forgetting where the buoyant force acts in torque problems:**
   - **Wrong:** Applying the buoyant force at the center of mass of the entire object.
   - **Right:** As seen in Example 4, weight acts at the center of gravity of the **whole** body, whereas the buoyant force acts at the center of buoyancy the centroid of the **submerged** portion only.

3. **Confusing "change in water level when ice melts" vs. non-uniform densities:**
   - **Wrong:** Guessing that ice melting in water always raises the water level because ice has extra volume above water.
   - **Right:** A floating ice piece of mass $m$ displaces a volume $V_i = \frac{m}{\rho_w}$, which is **identical** to the volume $V = \frac{m}{\rho_w}$ of water formed when it melts so the water level remains unchanged.

4. **Using $g$ instead of $g_{\text{eff}}$ in accelerating vessels:**
   - **Wrong:** Keeping upthrust constant at $V_i \rho_L g$ when an elevator or container accelerates vertically.
   - **Right:** Pressure gradients scale with $g_{\text{eff}} = g \pm a$, so upthrust scales proportionally as $F_B = V_i \rho_L g_{\text{eff}}$.

---

## Quick Check (Try It Yourself)

1. A solid block of density $750\text{ kg/m}^3$ floats in water ($\rho_w = 1000\text{ kg/m}^3$). What percentage of its volume remains **above** the water surface?

<details>
<summary>Show Answer & Explanation</summary>

The fraction of volume immersed is:

$$\frac{V_i}{V} = \frac{\rho_s}{\rho_w} = \frac{750}{1000} = 0.75 \text{ (or } 75\%)$$

Therefore, the percentage of volume remaining **above** the water surface is $100\% - 75\% = 25\%$.

</details>

2. A metallic sphere weighs $200\text{ g}$ in air and $160\text{ g}$ when completely immersed in water ($\rho_w = 1\text{ g/cm}^3$). What is the relative density of the metal?

<details>
<summary>Show Answer & Explanation</summary>

Using the relative density relation for water immersion:

$$\text{RD} = \frac{\text{Weight in air}}{\text{Decrease in weight}} = \frac{200\text{ g}}{(200 - 160)\text{ g}} = \frac{200}{40} = 5$$

</details>

3. A block is held completely submerged in a liquid by a string attached to the bottom of a beaker, with tension $T_0$ at rest. What happens to the tension in the string if the beaker is released into free fall ($a = g$ downward)?

<details>
<summary>Show Answer & Explanation</summary>

In free fall ($a = g$ downward), $g_{\text{eff}} = g - g = 0$, so the buoyant force $F_B = V \rho_L g_{\text{eff}} = 0$. Since the block and the beaker fall together with acceleration $g$, the string goes slack and the tension becomes **$0$**.

</details>

