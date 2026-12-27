# Post Office Box Experiment

## Introduction

Measuring an unknown electrical resistance accurately is a core skill in experimental physics. If you simply connect a battery, an ammeter, and a voltmeter to a resistor, the internal resistance of the meters and heating of the wires can distort your reading. A **Post Office Box** solves this problem by using a **null-deflection method** instead of reading a needle's angle, you adjust known resistances until **zero current** flows through a sensitive galvanometer. Historically, telegraph engineers used this compact box of plug-in resistors to locate faults in long telegraph cables, which is how it earned the name "Post Office Box."

Think of it like using a **two-pan balance scale** to weigh a mystery object. Rather than guessing the weight from how far a spring stretches, you place standard calibrated weights on the other side until the beam sits perfectly level. When the pointer reads zero, the two sides are in exact balance. In the same way, a Post Office Box balances an unknown resistance against known, high-precision resistance coils.

**Prerequisites:** Before starting this lesson, you should be familiar with:
- **Ohm's Law:** $V = IR$
- **Kirchhoff's Laws:** Junction rule and loop rule for simple circuits
- **Wheatstone Bridge:** Basic four-resistor bridge network and null-deflection condition

---

## Wheatstone Bridge Principle Behind the Post Office Box

A Post Office Box is a practical, compact version of a **Wheatstone bridge**. A Wheatstone bridge is a special electric network in which four resistors are connected to form the four arms of a quadrilateral $ABCD$. A cell with a key $K_1$ is connected across one diagonal $AC$, and a galvanometer with a key $K_2$ is connected across the other diagonal $BD$.

![Wheatstone bridge circuit diagram showing four resistor arms, galvanometer, and battery](content/jee/physics/current-electricity/assets/wheatstone-bridge-circuit.webp)
*Figure: Circuit diagram of a Wheatstone bridge, the four-arm network on which the Post Office Box is based to measure an unknown resistance at null deflection.*

In a Post Office Box:
- **Ratio arms ($P$ and $Q$):** Two arms whose resistances are kept in a fixed ratio (such as $1:1$, $1:10$, or $1:100$). Typically, $P$ and $Q$ each offer selectable resistances like $10\ \Omega$, $100\ \Omega$, and $1000\ \Omega$.
- **Rheostat arm ($R$):** A variable known resistance box providing step-by-step resistance values (for example, from $1\ \Omega$ upward).
- **Unknown resistance ($S$):** Connected externally as the fourth arm of the bridge.

### Deriving the Balance Condition

Intuitively, current flows between two points only if there is a potential difference between them. When we close keys $K_1$ and $K_2$ and adjust the rheostat arm $R$ until the galvanometer shows **zero deflection** (null deflection), points $B$ and $D$ must be at the exact same electric potential:

$$
V_B = V_D
$$

Because $V_B = V_D$, no current flows through the galvanometer branch $BD$, meaning the galvanometer current is $i_2 = 0$. Let $i$ be the total current entering junction $A$, splitting into $i_1$ through arm $AB$ and $(i - i_1)$ through arm $AD$.

Since $i_2 = 0$, the entire current $i_1$ continues through arm $BC$, and the entire current $(i - i_1)$ continues through arm $DC$. Equating the potential drops from $A$ to $B$ and $A$ to $D$ (since $V_A - V_B = V_A - V_D$), and similarly from $B$ to $C$ and $D$ to $C$ (since $V_B - V_C = V_D - V_C$), we get two equations.

For the standard bridge arms where $Q$ lies between $A$ and $B$, $P$ lies between $B$ and $C$, $R$ lies between $A$ and $D$, and $S$ lies between $C$ and $D$:

$$
Q i_1 = R (i - i_1)
$$

$$
P i_1 = S (i - i_1)
$$

Dividing the second equation by the first eliminates both $i_1$ and $(i - i_1)$:

$$
\frac{P}{Q} = \frac{S}{R}
$$

Rearranging for the unknown resistance $S$ gives the **Post Office Box balance formula**:

$$
S = \left(\frac{P}{Q}\right) R
$$

*(Note: Depending on how the arms are labeled in a textbook diagram, if $P$ and $Q$ are the ratio arms and $S$ is the unknown resistance opposite to $P$ or $Q$ as wired in the Post Office Box, the balanced unknown resistance is written as $S = \left(\frac{P}{Q}\right) R$.)*

---

## Step-by-Step Experimental Procedure

Because the rheostat arm $R$ changes in discrete integer steps (typically $1\ \Omega$ at a time), you will rarely hit *exact* zero deflection on your first try. Instead, the Post Office Box uses a clever **bracketing and zooming-in** strategy.

```mermaid
flowchart TD
    A["Set ratio arms P = 100 ohm, Q = 100 ohm (P/Q = 1)"] --> B["Adjust R in 1 ohm steps until deflection reverses between R0 and R0 + 1"]
    B --> C["Bracket S: R0 < S < R0 + 1"]
    C --> D["Change ratio to P = 100 ohm, Q = 1000 ohm (P/Q = 1:10)"]
    D --> E["Adjust R to find new reversal between R1 and R1 + 1"]
    E --> F["Narrow S to 0.1 ohm precision"]
    F --> G["Change ratio to P/Q = 1:100 (e.g., P = 10 ohm, Q = 1000 ohm)"]
    G --> H["Adjust R to find reversal between R2 and R2 + 1"]
    H --> I["Compute S = (P/Q) * R to 0.01 ohm precision"]
```

### Stage 1: Coarse Bracketing ($P/Q = 1:1$)

First, adjust the ratio arms so that they carry $100\ \Omega$ each:

$$
P = 100\ \Omega, \qquad Q = 100\ \Omega \implies \frac{P}{Q} = 1
$$

With this $1:1$ ratio, $S = R$ at balance. Now vary the resistance in the rheostat arm $R$ in $1\ \Omega$ steps, closing the battery key $K_1$ first and then tapping the galvanometer key $K_2$ briefly. Suppose at $R = R_0\ \Omega$, the galvanometer needle deflects to one side (say, left), and at $R = R_0 + 1\ \Omega$, the needle deflects to the **opposite** side (right).

This opposite deflection proves that the exact balance point and therefore the unknown resistance $S$ must lie strictly between $R_0$ and $R_0 + 1\ \Omega$:

$$
R_0 < S < R_0 + 1
$$

### Stage 2: First Refinement ($P/Q = 1:10$)

Next, keep $P = 100\ \Omega$ and increase $Q$ to $1000\ \Omega$, making the ratio:

$$
\frac{P}{Q} = \frac{100}{1000} = \frac{1}{10}
$$

Now the balance formula becomes $S = \frac{1}{10} R$, which means $R$ needs to be $10$ times larger than $S$ to balance the bridge. Since we already know $R_0 < S < R_0 + 1$, the new balance value of $R$ must lie between $10 R_0$ and $10(R_0 + 1)$. Adjust $R$ in $1\ \Omega$ steps within this range until you again find two consecutive integers $R_1$ and $R_1 + 1$ that produce opposite galvanometer deflections. Now $S$ is bracketed to $0.1\ \Omega$ precision:

$$
0.1 R_1 < S < 0.1 (R_1 + 1)
$$

### Stage 3: High-Precision Measurement ($P/Q = 1:100$)

Finally, change the ratio $P/Q$ to $1:100$ (for example, $P = 10\ \Omega$ and $Q = 1000\ \Omega$). Now:

$$
S = \left(\frac{1}{100}\right) R
$$

Search for the $1\ \Omega$ step between $R_2$ and $R_2 + 1$ (near $10 R_1$) where the galvanometer deflection reverses direction. If an exact null is found at $R$, compute $S = \left(\frac{P}{Q}\right) R$; otherwise, $S$ is pinned down to within $0.01\ \Omega$:

$$
0.01 R_2 < S < 0.01 (R_2 + 1)
$$

| Stage | $P\ (\Omega)$ | $Q\ (\Omega)$ | Ratio $P/Q$ | Formula for $S$ | Precision Achieved |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 (Coarse) | $100$ | $100$ | $1:1$ | $S = R$ | $1\ \Omega$ |
| 2 (Medium) | $100$ | $1000$ | $1:10$ | $S = 0.1 R$ | $0.1\ \Omega$ |
| 3 (Fine) | $10$ | $1000$ | $1:100$ | $S = 0.01 R$ | $0.01\ \Omega$ |

---

## Sources of Error and How to Minimize Them

Even with a null-deflection method, real laboratory equipment introduces systematic and random errors. Knowing what causes these errors and how to prevent them is essential for accurate measurements and JEE experimental physics questions.

Intuitively, any extra unwanted resistance in the arms, loose contacts, or temperature changes will shift the balance point away from the true value of $S$, while a sluggish galvanometer makes it hard to tell where the true null point lies.

| Source of Error | Why It Happens | How to Mitigate It |
| :--- | :--- | :--- |
| **Connecting wires** | Long or thin connecting wires add their own resistance to the unknown arm $S$. | Use **thick connecting wires** (low resistance) kept as short as possible. |
| **Unclean resistance plugs** | Dirt, grease, or oxidation on brass plugs adds contact resistance when inserted. | **Clean the plugs** thoroughly and ensure all plugs are pushed in tightly. |
| **Joule heating** | Continuous current heats the resistance coils ($H = I^2 R t$), increasing their resistance. | Keep the circuit on for **very brief periods** only while taking readings. |
| **Insensitivity of the Wheatstone bridge** | If arm resistances are poorly matched, small changes in $R$ produce negligible galvanometer deflection. | Calculate sensitivity; **maximum sensitivity** is achieved when the resistance in arm **$P$ is close to $S$**. |

---

## Worked Examples

### Example 1: Finding Unknown Resistance from a Balanced Bridge

In a Post Office Box experiment, the ratio arms are set to $P = 100\ \Omega$ and $Q = 1000\ \Omega$. Exact null deflection in the galvanometer is obtained when the rheostat arm is set to $R = 47\ \Omega$. Calculate the unknown resistance $S$.

**Idea / Strategy:** Identify the ratio $P/Q$ and the balancing resistance $R$, then substitute directly into the Post Office Box balance formula $S = \left(\frac{P}{Q}\right) R$.

**Step 1:** Write down the given values:
- $P = 100\ \Omega$
- $Q = 1000\ \Omega$
- $R = 47\ \Omega$

**Step 2:** Apply the balance condition:

$$
S = \left(\frac{P}{Q}\right) R
$$

$$
S = \left(\frac{100}{1000}\right) \times 47\ \Omega = 0.1 \times 47\ \Omega = 4.7\ \Omega
$$

The unknown resistance is $4.7\ \Omega$.

---

### Example 2: Progressive Bracketing Using Ratio Changes

A student uses a Post Office Box to measure an unknown resistance $S$ and records the following observations:
1. With $P = 100\ \Omega$ and $Q = 100\ \Omega$, the galvanometer deflects left at $R = 6\ \Omega$ and right at $R = 7\ \Omega$.
2. With $P = 100\ \Omega$ and $Q = 1000\ \Omega$, the deflection is left at $R = 64\ \Omega$ and right at $R = 65\ \Omega$.
3. With $P = 10\ \Omega$ and $Q = 1000\ \Omega$, exact null deflection is observed at $R = 643\ \Omega$.

Verify how each stage narrows down $S$ and determine the final value of $S$.

**Idea / Strategy:** At each stage, opposite deflections at $R_0$ and $R_0 + 1$ bracket $S$ between $\left(\frac{P}{Q}\right) R_0$ and $\left(\frac{P}{Q}\right) (R_0 + 1)$.

**Step 1 (Stage 1, $1:1$ ratio):**
Here $\frac{P}{Q} = \frac{100}{100} = 1$. Since deflections reverse between $R = 6\ \Omega$ and $R = 7\ \Omega$:

$$
6\ \Omega < S < 7\ \Omega
$$

**Step 2 (Stage 2, $1:10$ ratio):**
Here $\frac{P}{Q} = \frac{100}{1000} = 0.1$. Since deflections reverse between $R = 64\ \Omega$ and $R = 65\ \Omega$:

$$
0.1 \times 64\ \Omega < S < 0.1 \times 65\ \Omega
$$

$$
6.4\ \Omega < S < 6.5\ \Omega
$$

Notice how $6.4\ \Omega$ to $6.5\ \Omega$ lies neatly inside the earlier $[6\ \Omega, 7\ \Omega]$ interval.

**Step 3 (Stage 3, $1:100$ ratio):**
Here $\frac{P}{Q} = \frac{10}{1000} = 0.01$. Null deflection is obtained at $R = 643\ \Omega$:

$$
S = \left(\frac{10}{1000}\right) \times 643\ \Omega = 0.01 \times 643\ \Omega = 6.43\ \Omega
$$

The unknown resistance is $S = 6.43\ \Omega$.

---

### Example 3: Optimizing Sensitivity and Minimizing Error

An unknown resistance is estimated to be around $12\ \Omega$. Two students set up a Post Office Box to measure it:
- **Student A** keeps the circuit key $K_1$ closed continuously for 5 minutes while adjusting $R$, uses thin long wires to connect $S$, and sets $P = 1000\ \Omega, Q = 1000\ \Omega$.
- **Student B** uses thick short connecting wires, cleans the plugs, closes $K_1$ only briefly during each test, and chooses $P = 10\ \Omega$.

Which student gets the more accurate and sensitive measurement, and why?

**Idea / Strategy:** Compare each experimental choice against the four sources of error in a Post Office Box: wire resistance, plug contact resistance, Joule heating, and bridge sensitivity.

**Step 1 (Connecting wires and plugs):**
Student A's thin, long connecting wires add appreciable resistance in series with $S$, causing an overestimate of $S$. Student B's thick connecting wires and clean plugs minimize stray series and contact resistances.

**Step 2 (Joule heating):**
Leaving key $K_1$ closed continuously causes Joule heating in the coils and unknown resistor, changing their resistance values during the experiment. Student B keeps the circuit on for very brief periods, preventing Joule heating.

**Step 3 (Sensitivity):**
For maximum sensitivity of the Wheatstone bridge in a Post Office Box, the resistance in arm $P$ should be close to the unknown resistance $S$. Since $S \approx 12\ \Omega$, Student B's choice of $P = 10\ \Omega$ is very close to $S$, giving much higher sensitivity than Student A's choice of $P = 1000\ \Omega$.

Therefore, **Student B** obtains the far more accurate and sensitive measurement.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Balance potential condition | $V_B = V_D$ | Equal potentials at galvanometer terminals ($i_2 = 0$, Volts) |
| Unknown resistance at balance | $S = \left(\frac{P}{Q}\right) R$ | $P, Q$: ratio arms ($\Omega$); $R$: rheostat arm ($\Omega$); $S$: unknown resistance ($\Omega$) |
| Bracketing interval ($1:1$) | $R_0 < S < R_0 + 1$ | $R_0, R_0 + 1$: consecutive $R$ values giving opposite deflections ($\Omega$) |
| Sensitivity condition | $P \approx S$ | Condition for maximum Wheatstone bridge sensitivity ($\Omega$) |

---

## Common Mistakes and JEE Traps

1. **Confusing which arm is $P$ and which is $Q$ in $S = (P/Q) R$**
   - **Wrong:** Blindly assuming $P/Q$ is always greater than $1$, or writing $S = (Q/P) R$ when $Q$ is increased to $1000\ \Omega$, which would give $S = 10 R$ instead of $0.1 R$.
   - **Right:** Always check the ratio $P/Q$ carefully: when $P = 100\ \Omega$ and $Q = 1000\ \Omega$, $\frac{P}{Q} = \frac{1}{10}$, so $S = \frac{1}{10} R$, meaning $R$ must be $10$ times *larger* than $S$ to increase precision to $0.1\ \Omega$.

2. **Assuming $R_0$ itself is the exact value of $S$**
   - **Wrong:** Reporting $S = R_0$ just because $R_0$ gave the smaller deflection.
   - **Right:** Opposite deflections at $R_0$ and $R_0 + 1$ only tell you that $S$ lies **between** $\left(\frac{P}{Q}\right) R_0$ and $\left(\frac{P}{Q}\right) (R_0 + 1)$. You must tighten the ratio $P/Q$ to $1:10$ and $1:100$ to narrow the interval.

3. **Keeping the battery key closed continuously**
   - **Wrong:** Leaving $K_1$ plugged in while searching for the next resistance plug.
   - **Right:** Continuous current causes **Joule heating**, altering the resistances of the coils and $S$. Keep the circuit on only for very brief periods while observing the galvanometer.

4. **Using a very large $P$ for a small unknown resistance $S$**
   - **Wrong:** Thinking $P = 1000\ \Omega$ is always better because it is a larger number.
   - **Right:** Maximum sensitivity occurs when the resistance in arm **$P$ is close to $S$**.

---

## Quick Check (Try It Yourself)

1. In a Post Office Box, $P = 100\ \Omega$ and $Q = 100\ \Omega$. The galvanometer deflects to the left for $R = 14\ \Omega$ and to the right for $R = 15\ \Omega$. What can you conclude about the unknown resistance $S$?

<details>
<summary>Show Answer & Explanation</summary>

With $P = 100\ \Omega$ and $Q = 100\ \Omega$, the ratio is $\frac{P}{Q} = 1$, so at balance $S = R$.

Because the galvanometer deflections are in opposite directions at $R = 14\ \Omega$ and $R = 15\ \Omega$, the null point lies strictly between these two values:

$$
14\ \Omega < S < 15\ \Omega
$$

</details>

2. Continuing from Question 1, the ratio arms are changed to $P = 100\ \Omega$ and $Q = 1000\ \Omega$, and then to $P = 10\ \Omega$ and $Q = 1000\ \Omega$. At $P/Q = 1:100$, the galvanometer shows opposite deflections at $R = 1462\ \Omega$ and $R = 1463\ \Omega$. What is the narrowed range for $S$?

<details>
<summary>Show Answer & Explanation</summary>

For $\frac{P}{Q} = \frac{10}{1000} = \frac{1}{100}$, the balance relation is:

$$
S = \left(\frac{1}{100}\right) R = 0.01 R
$$

Since opposite deflections occur at $R = 1462\ \Omega$ and $R = 1463\ \Omega$:

$$
0.01 \times 1462\ \Omega < S < 0.01 \times 1463\ \Omega
$$

$$
14.62\ \Omega < S < 14.63\ \Omega
$$

</details>

3. Name two experimental precautions you should take in a Post Office Box experiment to prevent errors from Joule heating and stray contact resistance.

<details>
<summary>Show Answer & Explanation</summary>

- **To prevent Joule heating:** Keep the circuit switched on only for very brief periods while taking galvanometer readings.
- **To prevent stray contact and wire resistance:** Clean all resistance plugs thoroughly (pushing them in tightly) and use thick connecting wires.

</details>

