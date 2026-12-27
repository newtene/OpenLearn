# Spring Force, Spring Balance, and Weighing Machines

## Introduction

Have you ever wondered why a trampoline pushes you back up, how a luggage scale knows the weight of your suitcase, or why a bathroom scale reading flickers when an elevator starts moving? All of these everyday experiences depend on **restoring forces**, **tension**, and **normal reaction**.

Think of a spring as a coiled metal memory: whenever you stretch it or squeeze it away from its relaxed shape, it pushes or pulls back to return to its original length. Similarly, a spring balance and a weighing machine do not magically "sense" mass they simply measure the **pull** at a hook or the **push** on a platform.

Before diving in, make sure you are comfortable with:
- Drawing a **Free Body Diagram (FBD)** for a block
- **Newton's Second Law** ($F_{\text{net}} = ma$) and **equilibrium** ($\sum F = 0$)
- Basic properties of **tension** in an ideal string and **normal force** ($N$)

---

## Spring Force and Hooke's Law

When a spring is left undisturbed, it stays at its **natural length** ($l_0$). If you pull it to make it longer (extension) or push it to make it shorter (compression) by a change in length $x$, the spring develops an internal **restoring force** that tries to bring it back to its natural length.

![Diagram showing spring elongation x, applied force F, and restoring spring force Fs = -kx](assets/hookes-law-forces.webp)
*Figure: Hooke's law: elongating a spring by x produces an opposing restoring force Fs = -kx.*

Notice the direction: if you pull the spring to the right, the spring pulls back to the left. If you compress it to the left, it pushes back to the right. Because the spring force always opposes the displacement $x$ from the natural length, we include a minus sign in **Hooke's law**:

$$
F = -kx
$$

In vector form along the axis $\hat{x}$:

$$
\vec{F} = -kx\hat{x}
$$

Here:
- $x$ is the **change in length** (elongation or compression) from the natural length, measured in meters ($\text{m}$).
- $k$ is the **spring constant** (or stiffness), measured in $\text{N/m}$.

For an **ideal (massless) spring**, the restoring spring force balances the external applied force at the end:

$$
F_{\text{spring}} = F_{\text{ext}}
$$

### What Does the Spring Constant ($k$) Mean?

The spring constant $k$ measures the **stiffness** of the spring how hard it is to deform it. Imagine placing the same ball on two vertical springs that have the same natural length $l_0$. Even though the weight pressing down is identical, the stiffer spring (higher $k$) compresses by a smaller amount $x_1$, while the softer spring (lower $k$) compresses by a larger amount $x_2$.

- **Higher $k$**: stiffer, more robust spring; smaller deformation for the same force.
- **Lower $k$**: softer spring; larger deformation for the same force.

### Ideal Spring vs. Ideal String

Both ideal springs and ideal strings are treated as massless in mechanics problems, but they behave very differently when pulled:

| Property | Ideal String | Ideal Spring |
| :--- | :--- | :--- |
| **Mass** | Massless | Massless |
| **Extensibility** | Inextensible (length cannot change) | Extensible/compressible due to its helical shape |
| **Force Adjustment** | Tension changes instantaneously when constraints change | Spring force ($kx$) cannot change instantaneously because length cannot jump instantaneously |

---

## Worked Examples on Spring Force

### Example 1: Equilibrium Elongation of a Vertical Block

A block of mass $5\text{ kg}$ hangs vertically from a ceiling via a spring of spring constant $K = 100\text{ N/m}$ and is at rest in equilibrium. Find the elongation $x$ in the spring (take $g = 10\text{ m/s}^2$).

**Idea / Strategy:** Draw the FBD of the $5\text{ kg}$ block. In equilibrium, the upward spring force balances the downward weight of the block.

1. **Identify the forces on the $5\text{ kg}$ block:**
   - Downward gravitational force (weight):
   
   

$$
W = mg = 5 \times 10 = 50\text{ N}
$$

   
   - Upward restoring spring force:
   
   

$$
F_{\text{sp}} = Kx = 100x
$$

2. **Apply the equilibrium condition ($\sum F_y = 0$):**

$$
100x = 50
$$

$$
x = \frac{50}{100} = 0.5\text{ m}
$$

The elongation in the spring at equilibrium is **$0.5\text{ m}$**.

### Example 2: Block Between Two Horizontal Springs

A $2\text{ kg}$ block rests on a smooth horizontal surface between two springs attached to rigid walls: the left spring has $K_1 = 20\text{ N/m}$ and the right spring has $K_2 = 10\text{ N/m}$. At the Natural Length Position (NLP), both springs are relaxed. The block is pulled $1\text{ m}$ to the right from the NLP and released. Find the acceleration of the block just after release.

**Idea / Strategy:** When the block is displaced $1\text{ m}$ to the right, the left spring is stretched by $1\text{ m}$ and the right spring is compressed by $1\text{ m}$. Both springs exert forces toward the left to restore the block toward the NLP.

1. **Force from the left spring ($K_1 = 20\text{ N/m}$, elongated by $x = 1\text{ m}$):**
   Since it is stretched, it pulls the block to the left:

$$
F_1 = K_1 x = 20 \times 1 = 20\text{ N} \quad (\text{to the left})
$$

2. **Force from the right spring ($K_2 = 10\text{ N/m}$, compressed by $x = 1\text{ m}$):**
   Since it is compressed, it pushes the block to the left:

$$
F_2 = K_2 x = 10 \times 1 = 10\text{ N} \quad (\text{to the left})
$$

3. **Net horizontal force and acceleration:**
   Both forces act in the same direction (to the left):

$$
F_{\text{net}} = F_1 + F_2 = 20 + 10 = 30\text{ N}
$$

   Using Newton's Second Law ($F_{\text{net}} = ma$):

$$
30 = 2a \implies a = 15\text{ m/s}^2
$$

The acceleration of the block just after release is **$15\text{ m/s}^2$** toward the Natural Length Position (to the left).

---

## Spring Balance

A **spring balance** contains an internal spring connected to a hook. When an object pulls on the hook, the spring stretches until its restoring force matches the pull.

![Diagram of a spring balance showing the internal coiled spring and lower hook](assets/spring-balance-gauge.webp)
*Figure: A spring balance measures the tensile force exerted at its hook via the extension of its internal spring.*

- **What it actually measures:** A spring balance **does not measure weight**. It measures the **restoring spring force**, which equals the **tensile force ($T$)** exerted by the object at the hook.
- **When does it equal weight?** Only when the hanging body is in **equilibrium** ($a = 0$).

Let us verify this for a block of mass $m$ hanging in equilibrium from a spring balance:

1. Draw the FBD of mass $m$: weight $mg$ acts downward, and tension $T$ from the hook acts upward.
2. Since the block is in equilibrium:

$$
mg - T = 0 \implies T = mg
$$

The magnitude of $T$ gives the reading of the spring balance (in newtons, or in $\text{kg}$ if the scale is calibrated by dividing $T$ by $g$).

---

## Weighing Machine

Just like a spring balance does not directly measure weight, a **weighing machine** does not measure weight either. Instead, it measures the **normal force ($N$)** exerted by the object on its upper surface.

- When a block of mass $m$ sits at rest on a horizontal weighing machine, the vertical forces on the block are its weight $mg$ downward and the normal reaction $N$ upward:

$$
N = mg
$$

- If the machine is calibrated in kilograms, it displays:

$$
\text{Reading (in kg)} = \frac{N}{g}
$$

If another force (such as tension from a rope or acceleration of an elevator) changes the normal force $N$, the weighing machine reading changes accordingly even though the true weight $mg$ has not changed!

---

## Combined Pulley, Spring Balance, and Weighing Machine Problems

Let us apply these principles to systems in equilibrium (taking $g = 10\text{ m/s}^2$).

![Diagram of an ideal pulley with two hanging masses connected by a string](assets/atwood-machine.webp)
*Figure: An ideal pulley redirects string tension without changing its magnitude.*

### Example 3: Two Spring Balances in Series ($20\text{ kg}$ Block)

A $20\text{ kg}$ block is suspended vertically from a ceiling through two light (massless) spring balances, (1) on top and (2) below it, connected in series. Find the reading of spring balance (1) and spring balance (2).

**Idea / Strategy:** Start from the FBD of the $20\text{ kg}$ block to find the tension supporting it, then trace that tension through the massless balances.

1. **FBD of the $20\text{ kg}$ block:**
   Downward weight $= 20g = 20 \times 10 = 200\text{ N}$. Upward tension $= T$.
   In equilibrium:

$$
20g - T = 0 \implies T = 200\text{ N}
$$

2. **Reading of the two balances:**
   Because both spring balances are light (massless), the same tension $T = 200\text{ N}$ acts through balance (2) and balance (1).
   In kilogram units ($\frac{T}{g} = \frac{200}{10}$), both scales read **$20\text{ kg}$** (or **$200\text{ N}$**).

### Example 4: Pulley with Spring Balance and Weighing Machine ($2\text{ kg}$ and $3\text{ kg}$ System)

A $2\text{ kg}$ block hangs on the left side of an ideal pulley. On the right side, the string passes through a light spring balance and attaches to a $3\text{ kg}$ block resting on a weighing machine. The entire system is in equilibrium. Find the readings of the spring balance and the weighing machine.

**Idea / Strategy:** Use the $2\text{ kg}$ block to find the tension $T$ in the string, then use the $3\text{ kg}$ block's FBD to find the normal force $N$ from the weighing machine.

1. **FBD of the $2\text{ kg}$ block:**
   Since the $2\text{ kg}$ block is in equilibrium:

$$
T = 2g = 2 \times 10 = 20\text{ N}
$$

2. **Reading of the spring balance:**
   The spring balance measures the tension $T = 20\text{ N}$, so its reading is:

$$
\text{SB} = \frac{20}{10} = 2\text{ kg}
$$

3. **FBD of the $3\text{ kg}$ block:**
   Two upward forces act on the $3\text{ kg}$ block tension $T$ and normal force $N$ from the weighing machine balancing its downward weight $3g = 30\text{ N}$:

$$
T + N = 30
$$

$$
20 + N = 30 \implies N = 10\text{ N}
$$

4. **Reading of the weighing machine:**

$$
\text{WM} = \frac{N}{g} = \frac{10}{10} = 1\text{ kg}
$$

The spring balance reads **$2\text{ kg}$** ($20\text{ N}$) and the weighing machine reads **$1\text{ kg}$** ($10\text{ N}$).

### Example 5: Spring Balance Readings in Cases A, B, and C ($10\text{ kg}$ Blocks and $30^\circ$ Incline)

All three systems below are in equilibrium, and each spring balance is calibrated in newtons ($g = 10\text{ m/s}^2$). Find what the spring balance records in each case:
- **Case (A):** Two $10\text{ kg}$ blocks hang over two pulleys on opposite sides of a horizontal spring balance.
- **Case (B):** A vertical spring balance hangs from the ceiling, supporting an ideal pulley over which two $10\text{ kg}$ blocks hang on either side.
- **Case (C):** A $10\text{ kg}$ block rests on a smooth $30^\circ$ inclined plane, held in place by a spring balance anchored at the top of the incline.

**Idea / Strategy:** Remember that a spring balance always reads the tension $T$ at its hook never add the two opposing pulls in Case (A), and do not forget that a pulley in Case (B) is pulled down by *two* string segments.

1. **Case (A):**
   One $10\text{ kg}$ block acts as the fixed support while the other $10\text{ kg}$ block provides the pulling weight. The tension in the string (and at the hook of the spring balance) is:

$$
T = 10g = 10 \times 10 = 100\text{ N}
$$

   So the spring balance reads **$100\text{ N}$**.

2. **Case (B):**
   Each hanging $10\text{ kg}$ block is in equilibrium, so the tension in the string passing over the pulley is $T = 10g = 100\text{ N}$.
   Looking at the FBD of the pulley, two string segments pull it downward, each with tension $T$, while the spring balance pulls it upward with force $T'$:

$$
T' = 2T = 2 \times 100 = 200\text{ N}
$$

   So the spring balance reads **$200\text{ N}$**.

3. **Case (C):**
   Along the smooth $30^\circ$ incline, the downward component of the $10\text{ kg}$ block's weight is $mg\sin 30^\circ$. In equilibrium, the spring balance tension $T$ balances this component:

$$
T = 10 \times 10 \times \sin 30^\circ = 100 \times \frac{1}{2} = 50\text{ N}
$$

   So the spring balance reads **$50\text{ N}$**.

---

## Cutting a String When a Spring Is Attached

When a **string** is cut, its tension drops to **zero instantaneously**.
When a **spring** is in the system, however, its length cannot change instantaneously, so the **spring force ($kx$) remains unchanged at the exact instant of the cut**.

### Example 6: Instant Accelerations After Cutting a String ($2\text{ kg}$ and $3\text{ kg}$)

A spring of spring constant $K = 10\text{ N/m}$ hangs from the ceiling. A $2\text{ kg}$ block is attached to the lower end of the spring, and a string connects the $2\text{ kg}$ block to a $3\text{ kg}$ block hanging below it. The system is in equilibrium ($g = 10\text{ m/s}^2$). If the string between the blocks is cut, find the acceleration of the $2\text{ kg}$ and $3\text{ kg}$ blocks immediately after the cut.

**Idea / Strategy:** First find the equilibrium spring force $Kx$ before the cut. Immediately after the cut, set the string tension to $0$ while keeping $Kx$ at its pre-cut value.

1. **Before the cut (equilibrium):**
   The spring supports the combined weight of both blocks ($2\text{ kg} + 3\text{ kg} = 5\text{ kg}$):

$$
Kx = (2 + 3)g = 5 \times 10 = 50\text{ N}
$$

   (With $K = 10\text{ N/m}$, the elongation is $x = \frac{50}{10} = 5\text{ m}$.)

2. **Just after the string is cut:**
   The tension in the cut string becomes $0$, while the spring force stays $kx = 50\text{ N}$ upward.

3. **Acceleration of the $2\text{ kg}$ block:**
   Upward spring force $= 50\text{ N}$; downward weight $= 2g = 20\text{ N}$.

$$
kx - 2g = 2a_1
$$

$$
50 - 20 = 2a_1 \implies 30 = 2a_1 \implies a_1 = 15\text{ m/s}^2 \quad (\text{upward})
$$

4. **Acceleration of the $3\text{ kg}$ block:**
   With the string cut, only its weight $3g$ acts downward:

$$
3g = 3a_2 \implies a_2 = g = 10\text{ m/s}^2 \quad (\text{downward})
$$

Immediately after the cut, the $2\text{ kg}$ block accelerates at **$15\text{ m/s}^2$ upward**, and the $3\text{ kg}$ block accelerates at **$10\text{ m/s}^2$ downward**.

---

## Variation of Spring Constant with Natural Length

If you cut a uniform spring into shorter pieces, each piece becomes **stiffer** it is harder to stretch a short piece by $1\text{ cm}$ than to stretch the whole long spring by $1\text{ cm}$. Specifically, for a uniform spring, the product of the spring constant $k$ and its natural length $l$ is constant:

$$
kl = \text{constant}
$$

### Cutting into Two Equal Halves ($l/2$ and $l/2$)

If a spring of natural length $l$ and spring constant $k$ is cut into two equal parts of length $\frac{l}{2}$, let the new spring constant of each part be $k'$:

$$
k' \left(\frac{l}{2}\right) = kl \implies k' = 2k
$$

### Cutting into Parts of Length $l/3$ and $2l/3$

Suppose the same spring (natural length $l$, spring constant $k$) is cut into two pieces of lengths $\frac{l}{3}$ and $\frac{2l}{3}$ with spring constants $k_1$ and $k_2$:

1. **For the piece of length $\frac{l}{3}$:**

$$
kl = k_1 \left(\frac{l}{3}\right) \implies k_1 = 3k
$$

2. **For the piece of length $\frac{2l}{3}$:**

$$
kl = k_2 \left(\frac{2l}{3}\right) \implies k_2 = \frac{3k}{2}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Hooke's Law (Spring Force)** | $F = -kx$ | Restoring force opposite to deformation $x$ ($\text{N}$) |
| **Spring Balance Reading** | $T = mg$ (equilibrium only) | Measures tensile force $T$ at the hook ($\text{N}$ or $\text{kg}$) |
| **Weighing Machine Reading** | $\text{Reading} = \frac{N}{g}$ | Measures normal force $N$ on upper surface ($\text{N}$ or $\text{kg}$) |
| **Spring Constant & Length** | $kl = \text{constant}$ | Shorter piece has higher stiffness $k$ ($\text{N/m}$) |
| **Parallel Springs** | $k_e = k_1 + k_2 + \dots$ | Equivalent spring constant in parallel ($\text{N/m}$) |
| **Series Springs** | $\frac{1}{k_e} = \frac{1}{k_1} + \frac{1}{k_2} + \dots$ | Equivalent spring constant in series ($\text{N/m}$) |

---

## Common Mistakes and JEE Traps

1. **Thinking a spring balance reads $200\text{ N}$ when pulled by $100\text{ N}$ on both sides (Case A):**
   - **Wrong:** Adding the two tensions ($100 + 100 = 200\text{ N}$).
   - **Right:** One side acts as the support and the other provides the tension. The tension at the hook is $100\text{ N}$, so the balance reads **$100\text{ N}$**.

2. **Assuming a spring balance or weighing machine always reads the true weight $mg$:**
   - **Wrong:** Writing $\text{SB} = mg$ or $\text{WM} = mg$ in every problem.
   - **Right:** A spring balance always measures **tension $T$** at its hook, and a weighing machine always measures **normal reaction $N$** on its top surface. They equal $mg$ only in simple vertical equilibrium with no extra forces.

3. **Treating spring force like string tension right after a cut:**
   - **Wrong:** Assuming the spring force drops to zero (or jumps instantly) when a connected string is cut.
   - **Right:** String tension drops to zero instantaneously, whereas **spring force ($kx$) stays the same** immediately after the cut because the spring's length cannot change instantaneously.

---

## Quick Check (Try It Yourself)

### Question 1
A $10\text{ kg}$ block hangs from a vertical spring balance that is attached to the ceiling. If a second identical light spring balance is inserted in series above the first one, what do the two balances read in equilibrium ($g = 10\text{ m/s}^2$)?

<details>
<summary>Show Answer & Explanation</summary>

Both spring balances read **$10\text{ kg}$** (or **$100\text{ N}$**). Since both balances are massless and connected in series, the tension throughout is equal to the weight of the block:

$$
T = mg = 10 \times 10 = 100\text{ N}
$$

</details>

### Question 2
A uniform spring of natural length $l$ and spring constant $k$ is cut into two pieces of lengths $\frac{l}{4}$ and $\frac{3l}{4}$. Find the spring constants of the two pieces.

<details>
<summary>Show Answer & Explanation</summary>

Using $kl = \text{constant}$:

- For length $\frac{l}{4}$:

$$
k_1 \left(\frac{l}{4}\right) = kl \implies k_1 = 4k
$$

- For length $\frac{3l}{4}$:

$$
k_2 \left(\frac{3l}{4}\right) = kl \implies k_2 = \frac{4k}{3}
$$

</details>

### Question 3
In the $2\text{ kg}$ and $3\text{ kg}$ pulley system in equilibrium (where $2\text{ kg}$ hangs freely on one side and $3\text{ kg}$ rests on a weighing machine on the other side, with $g = 10\text{ m/s}^2$), what is the reading of the weighing machine?

<details>
<summary>Show Answer & Explanation</summary>

The weighing machine reads **$1\text{ kg}$** (or **$10\text{ N}$**).

From the $2\text{ kg}$ block in equilibrium, $T = 2g = 20\text{ N}$. For the $3\text{ kg}$ block on the weighing machine:

$$
T + N = 3g \implies 20 + N = 30 \implies N = 10\text{ N}
$$

Dividing by $g = 10\text{ m/s}^2$ gives $\frac{10}{10} = 1\text{ kg}$.

</details>

