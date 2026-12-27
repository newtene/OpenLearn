## Introduction

Imagine carrying a stack of two books on a flat tray and suddenly pushing the bottom book forward. If you push gently, both books move together as one unit. If you jerk the bottom book too hard, the top book slips backward and slides relative to the bottom book. This everyday experience captures the exact physics of **two-block systems with friction**.

Understanding how friction couples two stacked blocks is essential in classical mechanics. Friction does not always resist motion; in a two-block system, static friction is often the **only horizontal force** that accelerates the unpushed block! To get the most out of this lesson, you should already be comfortable with drawing Free Body Diagrams (FBDs), applying Newton's Second Law ($F_{\text{net}} = ma$), and distinguishing between static friction ($f_s \le \mu_s N$) and kinetic friction ($f_k = \mu_k N$).

---

## Static vs. Kinetic Friction in Stacked Blocks

Before we dive into the step-by-step method, let us build intuition for what happens at the contact surface between an upper block $A$ and a lower block $B$.

![Free body diagram showing applied force and opposing friction force on a block](assets/friction-force-diagram.webp)
*Figure: Basic force diagram illustrating how friction opposes the applied force or tendency of relative motion at a contact surface.*

* **Static friction ($f_s$)** acts when there is a *tendency* of relative slipping between the two blocks, but no actual slipping occurs. It is a **self-adjusting variable force** that takes whatever value is needed to keep the two blocks moving together, up to a maximum limit called **limiting friction**:

$$
(f_s)_{\max} = \mu_s N
$$

* **Kinetic friction ($f_k$)** takes over the moment relative slipping begins between the two surfaces. Unlike static friction, kinetic friction has a **constant magnitude** and always opposes the relative velocity between the blocks:

$$
f_k = \mu_k N
$$

* By **Newton's Third Law**, the friction force exerted by block $A$ on block $B$ and the friction force exerted by block $B$ on block $A$ form an action–reaction pair: they are equal in magnitude and opposite in direction.

---

## The 8-Step Method for Solving Two-Block Friction Problems

Because we do not know in advance whether the two blocks will move together or slip relative to each other, we must **assume they move together first and test that assumption**. Here is the complete 8-step method from the chapter:

![Diagram comparing static friction before slipping and kinetic friction after slipping begins](assets/static-to-kinetic-friction.webp)
*Figure: Transition from static friction (when surfaces move together without slipping) to kinetic friction (once relative slipping occurs).*

```mermaid
flowchart TD
    A[Step 1-2: Draw FBDs and assign unknown static friction f] --> B[Step 3-4: Assume Case 1 - Move Together and find common a]
    B --> C[Step 5: Calculate required static friction f from FBD of one block]
    C --> D{Step 6: Is f <= f_max?}
    D -- Yes --> E[Step 7a: They move together with common acceleration a]
    D -- No --> F[Step 7b: Case 2 - Move Separately using kinetic friction fk = mu * N]
    F --> G[Step 8: Calculate individual accelerations a_A and a_B from separate FBDs]
```

### Step 1: Make the Force Diagram

Draw separate Free Body Diagrams (FBDs) for both the upper block and the lower block. Include weights ($m_A g$, $m_B g$), normal reactions ($N_1$ between the blocks, $N_2$ between the lower block and the ground), and any applied external forces.

### Step 2: Assign Unknown Static Friction $f$

Show the static friction force at the contact surface between the blocks as $f$, because the actual value of friction is not yet known. Remember to draw $f$ in opposite directions on the two blocks (for example, if the upper block tends to move forward relative to the lower block, $f$ acts backward on the upper block and forward on the lower block).

### Step 3: Split into Two Possible Cases

Recognize that the system can behave in one of two ways: **Case 1 (Move Together)** or **Case 2 (Move Separately)**. Always test Case 1 first.

### Step 4: Assume Case 1 (Move Together) and Find Common Acceleration

Assume both blocks move together with no relative slipping. Treating both blocks as a single combined system of mass $(m_A + m_B)$, calculate the common acceleration $a$:

$$
a = \frac{F_{\text{net, ext}}}{m_A + m_B}
$$

### Step 5: Check the Required Friction $f$

Using the FBD of the block that has fewer external forces acting on it (typically the unpushed block), apply $F_{\text{net}} = ma$ with the common acceleration $a$ to find the **required** static friction $f$.

### Step 6: Compare Required Friction vs. Available Limiting Friction

Compare the required friction $f$ against the maximum available static friction $f_{\max} = \mu_s N$ at that contact surface.

### Step 7(a): If $f \le f_{\max}$, They Move Together

If the required friction is less than or equal to the available limiting friction, the surface can supply it without slipping. The common acceleration $a$ found in Step 4 is the true acceleration of both blocks.

### Step 7(b) and Step 8: If $f > f_{\max}$, They Move Separately

If the required friction exceeds the available limiting friction, the blocks cannot stay together they **slip** relative to each other. In **Step 7(b)**, replace the unknown static friction $f$ with kinetic friction $f_k = \mu_k N$. In **Step 8**, use the separate FBDs of each block with $f_k$ to calculate their individual accelerations $a_A$ and $a_B$.

---

## Progressive Worked Examples

Let us apply the 8-step method to three progressively deeper problems. Throughout these examples, take $g = 10\text{ m/s}^2$.

### Example 1: Blocks Moving Together ($10\text{ kg}$ on $20\text{ kg}$ with $60\text{ N}$ Applied)

A $10\text{ kg}$ upper block $A$ rests on a $20\text{ kg}$ lower block $B$, which sits on a smooth (frictionless) horizontal floor. The coefficient of friction between $A$ and $B$ is $\mu = 0.5$. A horizontal force $F = 60\text{ N}$ is applied to the upper $10\text{ kg}$ block. Find the acceleration of the two blocks.

**Idea / Strategy:** Assume both blocks move together, compute the common acceleration of the $30\text{ kg}$ system, and check if the $20\text{ kg}$ lower block's required friction is within the $50\text{ N}$ limiting friction.

**Step 1 & 2 (FBDs and Limiting Friction):**
The normal force between the $10\text{ kg}$ block and the $20\text{ kg}$ block is:

$$
N = m_A g = 10 \times 10 = 100\text{ N}
$$

The maximum available friction between the blocks is:

$$
f_{\max} = \mu N = 0.5 \times 100 = 50\text{ N}
$$

**Step 3 & 4 (Test Case 1   Move Together):**
Assuming both blocks move together as a single system of total mass $10 + 20 = 30\text{ kg}$:

$$
a = \frac{60}{30} = 2\text{ m/s}^2
$$

**Step 5 & 6 (Check Required Friction on the $20\text{ kg}$ Block):**
The only horizontal force acting on the $20\text{ kg}$ lower block is the static friction $f$ from the upper block. To accelerate at $2\text{ m/s}^2$, the required friction is:

$$
f = m_B a = 20 \times 2 = 40\text{ N}
$$

Comparing required vs. available friction:

$$
40\text{ N} < 50\text{ N}
$$

**Step 7(a) (Conclusion):**
Since the required friction ($40\text{ N}$) is less than the available friction ($50\text{ N}$), there is no need to calculate Case 2. Both blocks **move together** with a common acceleration of $a = 2\text{ m/s}^2$.

---

### Example 2: Blocks Slipping ($10\text{ kg}$ on $10\text{ kg}$ with $101\text{ N}$ Applied)

A $10\text{ kg}$ block $A$ is placed on top of another $10\text{ kg}$ block $B$ resting on a smooth horizontal surface. The coefficient of friction between $A$ and $B$ is $\mu = 0.5$. A horizontal force of $101\text{ N}$ is applied to the upper block $A$. Find the acceleration of each block.

**Idea / Strategy:** Test Case 1 first; when the required friction ($50.5\text{ N}$) exceeds the available limiting friction ($50\text{ N}$), switch to Case 2 using kinetic friction $f_k = 50\text{ N}$.

**Step 1 & 2 (FBDs and Limiting Friction):**
The normal force between $A$ and $B$ is $N = 10 \times 10 = 100\text{ N}$, so:

$$
f_{\max} = \mu N = 0.5 \times 100 = 50\text{ N}
$$

Thus, static friction can only provide $f \le 50\text{ N}$.

**Step 3 & 4 (Test Case 1   Move Together):**
If both blocks move together (total mass $10 + 10 = 20\text{ kg}$):

$$
a = \frac{101}{20} = 5.05\text{ m/s}^2
$$

**Step 5 & 6 (Check Required Friction on $B$):**
For block $B$ ($10\text{ kg}$) to accelerate at $5.05\text{ m/s}^2$, the required friction is:

$$
f = 10 \times 5.05 = 50.5\text{ N}
$$

Comparing required vs. available friction:

$$
50.5\text{ N} > 50\text{ N}
$$

Because required friction exceeds available friction, the blocks **will not move together**.

**Step 7(b) & 8 (Case 2   Move Separately):**
Since they slip relative to each other, kinetic friction acts between them with magnitude:

$$
f_k = \mu N = 50\text{ N}
$$

On upper block $A$, the $101\text{ N}$ force pulls forward while $f_k = 50\text{ N}$ opposes it backward:

$$
a_A = \frac{101 - 50}{10} = \frac{51}{10} = 5.1\text{ m/s}^2
$$

On lower block $B$, kinetic friction $f_k = 50\text{ N}$ pushes it forward:

$$
a_B = \frac{50}{10} = 5\text{ m/s}^2
$$

Notice that $a_A > a_B$ ($5.1\text{ m/s}^2 > 5\text{ m/s}^2$), which makes physical sense because the external force is applied to block $A$.

---

### Example 3: Comprehensive Multi-Case Problem (Varying Force $F$ on Lower Block)

A $10\text{ kg}$ upper block $A$ has a constant horizontal force of $120\text{ N}$ applied to it to the right. It rests on a $20\text{ kg}$ lower block $B$, which is on a smooth horizontal floor. A horizontal force $F$ (also to the right) is applied to the lower block $B$ and is gradually increased from zero. Given $\mu_k = \mu_s = 0.3$ between $A$ and $B$ and $g = 10\text{ m/s}^2$, discuss the nature and direction of friction and the accelerations of both blocks across the different regimes of $F$.

**Idea / Strategy:** First find the limiting friction ($30\text{ N}$) between the blocks. Then analyze three regimes as $F$ increases: $F = 0$ (slipping), $0 < F \le 150\text{ N}$ (slipping until transition to moving together), and $F > 150\text{ N}$ (moving together as static friction decreases to zero).

First, compute the maximum possible friction between $A$ and $B$:

$$
f_{\max} = \mu_s m_A g = 0.3 \times 10 \times 10 = 30\text{ N}
$$

#### Case (i): When $F = 0$

If there were no slipping between the blocks, the combined system ($10 + 20 = 30\text{ kg}$) would accelerate at:

$$
a = \frac{120}{20 + 10} = 4\text{ m/s}^2
$$

However, only the friction force from $A$ can accelerate $B$. The maximum acceleration $B$ can achieve from friction alone is:

$$
a_{B,\max} = \frac{f_{\max}}{m_B} = \frac{30}{20} = 1.5\text{ m/s}^2
$$

Since $4\text{ m/s}^2 > 1.5\text{ m/s}^2$, the blocks **do not move together**. Kinetic friction of $30\text{ N}$ acts backward (left) on $A$ and forward (right) on $B$. Drawing separate FBDs:

$$
a_A = \frac{120 - 30}{10} = 9\text{ m/s}^2 \text{ (towards right)}
$$

$$
a_B = \frac{30}{20} = 1.5\text{ m/s}^2 \text{ (towards right)}
$$

#### Case (ii): $F$ Increased from $0$ up to $150\text{ N}$ ($0 < F < 150\text{ N}$ and $F = 150\text{ N}$)

As $F$ is gradually increased from $0$, block $B$ gets an additional forward push, so $a_B$ increases from $1.5\text{ m/s}^2$ while $a_A$ stays at $9\text{ m/s}^2$. For $0 < F < 150\text{ N}$, $a_B < a_A$, so the blocks still do not move together and the friction remains **kinetic** ($30\text{ N}$).

The two blocks just start moving together when $B$ catches up to $A$'s acceleration ($a_B = a_A = 9\text{ m/s}^2$), with limiting static friction ($30\text{ N}$) still acting:

$$
a_A = \frac{120 - 30}{10} = 9\text{ m/s}^2
$$

$$
a_B = \frac{F + 30}{20} = a_A \implies \frac{F + 30}{20} = 9 \implies F = 150\text{ N}
$$

At $F = 150\text{ N}$, limiting static friction acts and both blocks start moving together at $9\text{ m/s}^2$.

#### Case (iii): When $F > 150\text{ N}$

When $F$ increases above $150\text{ N}$, static friction adjusts itself to keep the two blocks moving together. The magnitude of static friction $f$ starts **reducing** from $30\text{ N}$ while keeping the same direction (backward on $A$, forward on $B$) until $f$ reaches zero. Using the FBDs with common acceleration $a_A = a_B$:

$$
a_A = a_B = \frac{120 - f}{10} = \frac{F + f}{20}
$$

When the static friction force $f$ reduces to zero ($f = 0$), the common acceleration becomes:

$$
a_A = \frac{120}{10} = 12\text{ m/s}^2 \implies a_B = \frac{F}{20} = a_A = 12\text{ m/s}^2
$$

| Force Regime on Lower Block | Nature of Friction | Acceleration of $A$ ($10\text{ kg}$) | Acceleration of $B$ ($20\text{ kg}$) |
| :--- | :--- | :--- | :--- |
| $F = 0$ | Kinetic ($30\text{ N}$) | $9\text{ m/s}^2$ | $1.5\text{ m/s}^2$ |
| $0 < F < 150\text{ N}$ | Kinetic ($30\text{ N}$) | $9\text{ m/s}^2$ | Increases from $1.5$ to $9\text{ m/s}^2$ |
| $F = 150\text{ N}$ | Limiting static ($30\text{ N}$) | $9\text{ m/s}^2$ | $9\text{ m/s}^2$ (move together) |
| $F > 150\text{ N}$ (up to $f = 0$) | Static ($f$ decreases to $0$) | Increases from $9$ to $12\text{ m/s}^2$ | Increases from $9$ to $12\text{ m/s}^2$ |

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Limiting static friction | $(f_s)_{\max} = \mu_s N$ | Maximum static friction before slipping ($\text{N}$) |
| Kinetic friction | $f_k = \mu_k N$ | Constant friction during relative slipping ($\text{N}$) |
| Common acceleration (Case 1) | $a = \frac{F_{\text{net, ext}}}{m_A + m_B}$ | Acceleration when blocks move together ($\text{m/s}^2$) |
| No-slip condition | $f_{\text{required}} \le (f_s)_{\max}$ | Condition for blocks to move without slipping |

---

## Common Mistakes and JEE Traps

* **Trap 1: Using $(f_s)_{\max}$ directly when blocks move together.**
  * *Wrong:* Assuming friction equals $\mu_s N$ as soon as a force is applied.
  * *Right:* Static friction is self-adjusting. In Example 1, $(f_s)_{\max} = 50\text{ N}$, but the actual friction acting is only $40\text{ N}$.
* **Trap 2: Using the wrong normal force for friction between blocks.**
  * *Wrong:* Using the ground normal force $(m_A + m_B)g$ to calculate friction between the upper and lower blocks.
  * *Right:* The friction between $A$ and $B$ depends only on the normal reaction **at that interface**, which is $N = m_A g$.
* **Trap 3: Putting friction in the same direction on both blocks.**
  * *Wrong:* Drawing $f$ to the right on both $A$ and $B$.
  * *Right:* By Newton's Third Law, friction on $A$ and friction on $B$ are an action–reaction pair and must point in **opposite** directions.

---

## Quick Check (Try It Yourself)

**Question 1:** A $10\text{ kg}$ block $A$ rests on a $20\text{ kg}$ block $B$ on a smooth horizontal floor ($\mu = 0.5$ between $A$ and $B$, $g = 10\text{ m/s}^2$). If a horizontal force of $60\text{ N}$ is applied to the upper block $A$, what is the actual friction force acting between $A$ and $B$?

<details>
<summary>Show Answer & Explanation</summary>

The actual friction force is $40\text{ N}$.

First, find the limiting friction: $f_{\max} = \mu m_A g = 0.5 \times 10 \times 10 = 50\text{ N}$. Assuming they move together, the common acceleration is:

$$
a = \frac{60}{10 + 20} = 2\text{ m/s}^2
$$

From the FBD of the $20\text{ kg}$ block, the required friction is $f = 20 \times 2 = 40\text{ N}$. Since $40\text{ N} < 50\text{ N}$, static friction supplies exactly $40\text{ N}$.

</details>

**Question 2:** In Example 2 ($10\text{ kg}$ on $10\text{ kg}$, $\mu = 0.5$, smooth floor), why does the lower block accelerate at $5\text{ m/s}^2$ instead of $5.05\text{ m/s}^2$ when $101\text{ N}$ is applied to the upper block?

<details>
<summary>Show Answer & Explanation</summary>

To accelerate at $5.05\text{ m/s}^2$, the lower $10\text{ kg}$ block would need $10 \times 5.05 = 50.5\text{ N}$ of friction. However, the contact surface can only supply a maximum of $f_{\max} = 0.5 \times 10 \times 10 = 50\text{ N}$. Therefore, the blocks slip, kinetic friction $f_k = 50\text{ N}$ acts on the lower block, and its acceleration is:

$$
a_B = \frac{50}{10} = 5\text{ m/s}^2
$$

</details>

**Question 3:** In Example 3 ($120\text{ N}$ on $10\text{ kg}$ block $A$, varying $F$ on $20\text{ kg}$ block $B$, $\mu_s = \mu_k = 0.3$, $g = 10\text{ m/s}^2$), what value of $F$ is required for the static friction between the blocks to become zero while they move together?

<details>
<summary>Show Answer & Explanation</summary>

A force of $F = 240\text{ N}$ is required.

When $f = 0$, the common acceleration of both blocks is determined by block $A$:

$$
a_A = \frac{120}{10} = 12\text{ m/s}^2
$$

Since $a_B = a_A = 12\text{ m/s}^2$ and $f = 0$:

$$
\frac{F}{20} = 12 \implies F = 240\text{ N}
$$

</details>

