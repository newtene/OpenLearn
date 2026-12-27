## Introduction

Measuring an unknown electrical resistance accurately is one of the most fundamental tasks in circuit design and laboratory physics. While a simple ammeter-voltmeter setup suffers from errors because the meters themselves draw current or drop voltage, **null-deflection methods** solve this problem completely. When a circuit is balanced so that zero current flows through the detector, the measurement becomes independent of the detector's internal resistance and the battery's voltage fluctuations.

Think of a **balanced beam scale** (two-pan balance). When equal weights sit on both sides, the pointer stays dead center at zero. Even if you swap the pans or slightly change the pivot's sensitivity, the balance point does not shift. A **Wheatstone Bridge** works on the exact same principle using electrical potentials instead of weights, and the **Meter Bridge** and **Post Office Box** are its two classic practical instruments.

Before diving in, make sure you are comfortable with **Ohm's law** ($V = IR$), **series and parallel combinations of resistors**, and the idea of **electrical potential** at a node.

---

## The Wheatstone Bridge

A **Wheatstone bridge** is a five-resistor network arranged across four terminals ($A$, $B$, $C$, and $D$). Four resistors ($R_1$, $R_2$, $R_3$, and $R_4$) form the four outer arms of a diamond:
- $R_1$ connects $A$ to $C$, and $R_2$ connects $C$ to $B$.
- $R_3$ connects $A$ to $D$, and $R_4$ connects $D$ to $B$.
- A fifth resistive element $R_5$ (typically a **galvanometer** $G$) bridges the middle terminals $C$ and $D$.
- A battery of emf $E$ (often with a series resistor $R$) is connected across the outer terminals $A$ and $B$.

![Wheatstone bridge circuit diagram with four resistors, a central galvanometer, and branch currents](assets/wheatstone-bridge-circuit.webp)
*Figure: Circuit schematic of a Wheatstone bridge showing the four outer resistive arms, the central galvanometer bridge, the voltage source, and the branch currents used to derive the null-balance condition.*

### Balanced Condition (Null Point)

For no current to flow through the central galvanometer branch ($I_G = 0$, or current in $R_5$ is $0$), the two middle terminals $C$ and $D$ must be at the exact same electrical potential: $V_C = V_D$.

Let us derive the condition for this balance step by step. When $I_G = 0$:
1. The same current $I_1$ flows through $R_1$ and $R_2$, and the same current $I_2$ flows through $R_3$ and $R_4$.
2. Because $V_C = V_D$, the potential drops from $A$ to $C$ and from $A$ to $D$ must be equal:

$$
I_1 R_1 = I_2 R_3
$$

3. Similarly, the potential drops from $C$ to $B$ and from $D$ to $B$ must be equal:

$$
I_1 R_2 = I_2 R_4
$$

Dividing the first equation by the second eliminates $I_1$ and $I_2$:

$$
\frac{R_1}{R_2} = \frac{R_3}{R_4} \quad \text{or} \quad R_1 R_4 = R_2 R_3
$$

In words, **the bridge is balanced when the products of resistances in opposite arms are equal**. At this balance point (or **null point**), $V_C = V_D$ and $I_G = 0$, so the central branch can be removed when calculating the equivalent resistance across $AB$.

### Invariance of the Null Point

Because zero current flows through the central branch at balance, the null point depends solely on the four arm resistances $R_1, R_2, R_3, R_4$:
- It is **not affected** by the resistance $R_5$ of the central branch, the battery emf $E$, or any series resistance $R$ connected with the battery.
- It is **not affected even if the positions of the galvanometer and the battery ($E$) are interchanged**. (If $R_1 R_4 = R_2 R_3$ holds, swapping the detector between $C$–$D$ and the source between $A$–$B$ still yields $R_1 R_3^{-1} = R_2 R_4^{-1}$, which is the exact same product condition $R_1 R_4 = R_2 R_3$.)

### Current Direction When Unbalanced

What happens if the bridge is not balanced? Comparing the ratio $\frac{R_1}{R_2}$ with $\frac{R_3}{R_4}$ tells us immediately which middle node is at a higher potential and which way current flows through the galvanometer (assuming current enters the bridge at $A$ and leaves at $B$, so $V_A > V_B$):

| Condition | Potential Comparison | Current Direction in Central Branch |
| :--- | :--- | :--- |
| $\frac{R_1}{R_2} = \frac{R_3}{R_4}$ | $V_C = V_D$ | Zero current (balanced) |
| $\frac{R_1}{R_2} < \frac{R_3}{R_4}$ | $V_C > V_D$ | Flows from $C$ to $D$ |
| $\frac{R_1}{R_2} > \frac{R_3}{R_4}$ | $V_C < V_D$ | Flows from $D$ to $C$ |

Intuitively, if $\frac{R_1}{R_2} < \frac{R_3}{R_4}$, then $R_1$ takes a smaller fraction of the voltage drop along the upper branch $ACB$ than $R_3$ takes along the lower branch $ADB$. Thus $V_C$ drops less below $V_A$ than $V_D$ does, leaving $V_C > V_D$ and driving current from $C$ to $D$.

---

## The Meter Bridge

A **meter bridge** is a practical laboratory instrument based on the principle of the Wheatstone bridge, used to find the unknown resistance of a wire.

### Construction and Working Principle

The meter bridge consists of a uniform wire $AC$ of length $100\text{ cm}$ ($1\text{ m}$) stretched between two thick metallic strips of negligible resistance:
- A known **Resistance Box (R.B.)** of resistance $R$ is connected in the left gap (between terminals $a$ and $b$).
- The **unknown resistance** $X$ is connected in the right gap (between terminals $c$ and $d$).
- A **galvanometer** $G$ is connected between the central strip terminal $D$ and a sliding **jockey** $B$ that can touch any point on the wire $AC$.
- A battery and key $K$ are connected across $A$ and $C$.

![Slide-wire meter bridge circuit schematic with a sliding contact along a uniform wire](assets/meter-bridge-circuit.webp)
*Figure: Schematic of a slide-wire meter bridge showing how a sliding jockey divides the uniform resistance wire into two proportional segments balanced against the gap resistances via a galvanometer.*

When the jockey touches the wire at $B$ at a distance $l\text{ cm}$ from $A$, the wire is divided into two segments: $AB$ of length $l\text{ cm}$ and $BC$ of length $(100 - l)\text{ cm}$. Since the specific resistance $\rho$ and cross-sectional area $A$ are uniform throughout the wire, the resistance of each segment is directly proportional to its length:

$$
P \propto l \quad \text{and} \quad Q \propto (100 - l)
$$

Taking their ratio cancels $\frac{\rho}{A}$:

$$
\frac{P}{Q} = \frac{l}{100 - l}
$$

### Balanced Condition and Optimal Accuracy

At the null point (zero deflection in $G$), the four arms form a balanced Wheatstone bridge with $R$ opposite $Q$ and $P$ opposite $X$:

$$
R Q = P X \implies X = R \frac{Q}{P}
$$

Substituting $\frac{Q}{P} = \frac{100 - l}{l}$ gives the working formula for the unknown resistance:

$$
X = \left(\frac{100 - l}{l}\right) R
$$

For better accuracy, $R$ is adjusted so that the null point $l$ lies **close to $50\text{ cm}$** (the midpoint of the wire). Near $l = 50\text{ cm}$, the percentage error in measuring $l$ and $(100 - l)$ is minimized.

### End Corrections ($\alpha$ and $\beta$)

In a real meter bridge, some extra length of the wire lies under the thick metallic strips (or has contact resistance) at the end points $A$ and $C$. To account for this, we include small additional **end-correction lengths** $\alpha$ at end $A$ and $\beta$ at end $C$. Thus, $l$ is replaced by $(l + \alpha)$ and $(100 - l)$ is replaced by $(100 - l + \beta)$.

To determine $\alpha$ and $\beta$, we place two known resistances $R_1$ and $R_2$ in the gaps:
1. With $R_1$ in the left gap and $R_2$ in the right gap, suppose the null point is at $l_1$:

$$
\frac{R_1}{R_2} = \frac{l_1 + \alpha}{100 - l_1 + \beta}
$$

2. Interchanging $R_1$ and $R_2$, suppose the new null point is at $l_2$:

$$
\frac{R_2}{R_1} = \frac{l_2 + \alpha}{100 - l_2 + \beta}
$$

Solving these two equations simultaneously yields the end corrections:

$$
\alpha = \frac{R_2 l_1 - R_1 l_2}{R_1 - R_2}, \qquad \beta = \frac{R_1 l_1 - R_2 l_2}{R_1 - R_2} - 100
$$

Once $\alpha$ and $\beta$ are known, they are added to $l$ and $(100 - l)$ respectively to obtain accurate resistance values.

---

## The Post Office Box

A **Post Office Box** is a compact, enclosed form of the Wheatstone bridge capable of measuring an unknown resistance accurately up to the **2nd decimal place** that is, up to $0.01\text{ }\Omega$ ($\frac{1}{100}\text{th}$ of an ohm).

![Photograph of a Post Office Box electrical resistance testing apparatus](assets/post-office-box.webp)
*Figure: A physical Post Office Box apparatus displaying the brass terminal blocks and removable plugs used to select ratio-arm and resistance-arm values in an enclosed Wheatstone bridge.*

### Internal Layout as a Wheatstone Bridge

Inside the box, four arms correspond directly to the four arms of a Wheatstone bridge:
- **Ratio arms ($AB$ and $BC$)**: Arm $AB$ (resistance $P$) and arm $BC$ (resistance $Q$) each contain three plug-selectable resistances: $10\text{ }\Omega$, $100\text{ }\Omega$, and $1000\text{ }\Omega$.
- **Resistance arm ($AD$)**: Arm $AD$ (resistance $R$) is a complete resistance box containing resistances from $1\text{ }\Omega$ to $5000\text{ }\Omega$ (plus an $\infty$ plug).
- **Unknown arm ($CD$)**: The unknown resistance $X$ is connected externally across $C$ and $D$.
- **Keys**: A cell is connected between $A$ and $C$ with **battery key $K_1$**, and a galvanometer is connected between $B$ and $D$ with **galvanometer key $K_2$**.

At balance, $\frac{P}{R} = \frac{Q}{X}$, so:

$$
X = R \frac{Q}{P}
$$

### Key-Pressing Order

While using a Post Office Box, the keys must always be switched on in a strict order: **press the cell key ($K_1$) first, and then press the galvanometer key ($K_2$)**. Pressing $K_1$ first allows any transient/inductive current in the circuit to stabilize before the galvanometer is connected, protecting the sensitive galvanometer coil.

### Step-by-Step Working Procedure

```mermaid
flowchart TD
    A["Step 1: Connection Check\nSet P = 10 Ω, Q = 10 Ω.\nCompare R = 0 vs R = ∞.\nOpposite deflections confirm connections."] --> B["Step 2: Units Place (X = R)\nKeep P = 10 Ω, Q = 10 Ω.\nAdjust R from 1 Ω until 1 Ω step reverses deflection.\n(e.g., 4 Ω left, 5 Ω right → 4 < X < 5 Ω)"]
    B --> C["Step 3: Tenths Place (X = R / 10)\nSet P = 100 Ω, Q = 10 Ω.\nTest R starting at 10× previous lower bound.\n(e.g., 42 Ω left, 43 Ω right → 4.2 < X < 4.3 Ω)"]
    C --> D["Step 4: Hundredths Place (X = R / 100)\nSet P = 1000 Ω, Q = 10 Ω.\nTest R in the narrowed 10 Ω window.\n(e.g., 425 Ω gives null → X = 4.25 Ω)"]
```

Let us trace an actual measurement table using these four steps:
1. **Check connections**: Set $P = 10\text{ }\Omega$ and $Q = 10\text{ }\Omega$. Keep $R = 0$, press $K_1$ then $K_2$, and note the deflection direction. Make $R = \infty$ and note the deflection again. Opposite directions confirm correct connections.
2. **Find the integer range ($X = R \frac{10}{10} = R$)**: Keeping $P = 10\text{ }\Omega$ and $Q = 10\text{ }\Omega$, increase $R$ from $1\text{ }\Omega$ until a $1\text{ }\Omega$ step reverses the deflection. For example, if $R = 4\text{ }\Omega$ deflects left and $R = 5\text{ }\Omega$ deflects right, then $4\text{ }\Omega < X < 5\text{ }\Omega$.
3. **Find the tenths digit ($X = R \frac{10}{100} = \frac{R}{10}$)**: Make $P = 100\text{ }\Omega$ and keep $Q = 10\text{ }\Omega$. Now $R$ is $10$ times $X$, so we start adjusting $R$ from $40\text{ }\Omega$ onwards. If $42\text{ }\Omega$ deflects left and $43\text{ }\Omega$ deflects right, then $4.2\text{ }\Omega < X < 4.3\text{ }\Omega$.
4. **Find the hundredths digit ($X = R \frac{10}{1000} = \frac{R}{100}$)**: Make $P = 1000\text{ }\Omega$ and keep $Q = 10\text{ }\Omega$. Now $R$ is $100$ times $X$, so $R$ lies between $420\text{ }\Omega$ and $430\text{ }\Omega$. If $424\text{ }\Omega$ deflects left, $426\text{ }\Omega$ deflects right, and $425\text{ }\Omega$ gives zero deflection, then:

$$
X = \frac{425}{100} = 4.25\text{ }\Omega
$$

---

## Worked Examples

### Example 1: Five-Resistor Network ($R_{AB} = r$)

A network consists of five identical resistors, each of resistance $r\text{ }\Omega$, arranged in a triangle $CDE$ with a central star-like junction connected to $C$, $D$, and $A$, while $E$ connects to $B$ (forming a bridge across terminals $A$ and $B$). Find the equivalent resistance $R_{AB}$ between points $A$ and $B$.

**Idea / Strategy:** Redraw the network between terminals $A$ and $B$ to check if it forms a balanced Wheatstone bridge. If balanced, remove the central resistor between the equipotential nodes and combine the remaining series-parallel branches.

1. Identify the four outer arms between $A$ and $B$:
   - Upper path from $A$ to $B$ via $C$ has resistance $r$ (from $A$ to $C$) and $r$ (from $C$ to $B$).
   - Lower path from $A$ to $B$ via $D$ has resistance $r$ (from $A$ to $D$) and $r$ (from $D$ to $B$).
   - The fifth resistor of resistance $r$ connects $C$ and $D$.
2. Check the balance condition:

$$
\frac{r}{r} = \frac{r}{r} \implies 1 = 1
$$

3. Since the Wheatstone bridge is balanced, $V_C = V_D$ and no current flows through the resistor between $C$ and $D$. Removing it leaves two parallel branches between $A$ and $B$, each of resistance $r + r = 2r$.
4. Combine the two $2r$ branches in parallel:

$$
\frac{1}{R_{AB}} = \frac{1}{2r} + \frac{1}{2r} = \frac{1}{r} \implies R_{AB} = r
$$

---

### Example 2: Wheatstone Bridge with Parallel Arm ($100\text{ }\Omega \parallel R$)

In a Wheatstone bridge, the upper-left arm has $100\text{ }\Omega$, the upper-right arm has a $100\text{ }\Omega$ resistor in parallel with an unknown resistor $R$, the lower-left arm has $200\text{ }\Omega$, and the lower-right arm has $40\text{ }\Omega$. If the galvanometer shows zero deflection, what is the value of $R$?

**Idea / Strategy:** First write the equivalent resistance of the parallel combination in the upper-right arm, then apply the balanced Wheatstone bridge ratio $\frac{R_1}{R_2} = \frac{R_3}{R_4}$.

1. The equivalent resistance of the upper-right arm ($100\text{ }\Omega \parallel R$) is:

$$
R_2 = \frac{100 R}{100 + R}
$$

2. Apply the balanced Wheatstone bridge condition with $R_1 = 100\text{ }\Omega$, $R_3 = 200\text{ }\Omega$, and $R_4 = 40\text{ }\Omega$:

$$
\frac{100}{\frac{100 R}{100 + R}} = \frac{200}{40}
$$

3. Simplify both sides:

$$
\frac{100 + R}{R} = 5
$$

4. Solve for $R$:

$$
100 + R = 5R \implies 4R = 100 \implies R = \frac{100}{4} = 25\text{ }\Omega
$$

---

### Example 3: End-Correction Calculation ($\alpha$ and $\beta$)

In a meter bridge experiment, when $100\text{ }\Omega$ and $200\text{ }\Omega$ resistances are placed in the left and right gaps ($R$ and $X$), the null deflection is obtained at $l_1 = 33.0\text{ cm}$. When the resistances are interchanged, the null deflection is found at $l_2 = 67.0\text{ cm}$. Find the end corrections $\alpha$ and $\beta$.

**Idea / Strategy:** Substitute $R_1 = 100\text{ }\Omega$, $R_2 = 200\text{ }\Omega$, $l_1 = 33.0\text{ cm}$, and $l_2 = 67.0\text{ cm}$ directly into the end-correction formulas.

1. Calculate $\alpha$:

$$
\alpha = \frac{R_2 l_1 - R_1 l_2}{R_1 - R_2} = \frac{(200)(33) - (100)(67)}{100 - 200} = \frac{6600 - 6700}{-100} = \frac{-100}{-100} = 1\text{ cm}
$$

2. Calculate $\beta$:

$$
\beta = \frac{R_1 l_1 - R_2 l_2}{R_1 - R_2} - 100 = \frac{(100)(33) - (200)(67)}{100 - 200} - 100 = \frac{3300 - 13400}{-100} - 100
$$

$$
\beta = \frac{-10100}{-100} - 100 = 101 - 100 = 1\text{ cm}
$$

So the end corrections are $\alpha = 1\text{ cm}$ and $\beta = 1\text{ cm}$.

---

### Example 4: Error Comparison With and Without End Corrections

In a meter bridge, let $R_1$ be the resistance calculated without using end corrections, and $R_2$ be the resistance calculated with end corrections (assuming equal end corrections $\alpha = \beta > 0$ and known resistance $X$ in the right gap, so $R_1 = X \frac{l}{100 - l}$ and $R_2 = X \frac{l + \alpha}{100 - l + \beta}$). Compare $R_1$ and $R_2$ when the balance point is in the first half ($l < 50\text{ cm}$) versus the second half ($l > 50\text{ cm}$).

**Idea / Strategy:** Test a representative balance length in each half (such as $l = 40\text{ cm}$ and $l = 70\text{ cm}$) with $\alpha = \beta = 1\text{ cm}$ to see whether adding equal positive corrections to numerator and denominator increases or decreases the fraction.

1. **First half ($l = 40\text{ cm}$):**

$$
R_1 = X\left(\frac{40}{60}\right), \qquad R_2 = X\left(\frac{41}{61}\right)
$$

Comparing the fractions: $\frac{40}{60} = 0.667$ and $\frac{41}{61} \approx 0.672$, so **$R_1 < R_2$** when the balance point is in the first half.

2. **Second half ($l = 70\text{ cm}$):**

$$
R_1 = X\left(\frac{70}{30}\right), \qquad R_2 = X\left(\frac{71}{31}\right)
$$

Comparing the fractions: $\frac{70}{30} \approx 2.333$ and $\frac{71}{31} \approx 2.290$, so **$R_1 > R_2$** when the balance point is in the second half.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Wheatstone Bridge Balance | $R_1 R_4 = R_2 R_3$ or $\frac{R_1}{R_2} = \frac{R_3}{R_4}$ | Zero galvanometer current ($I_G = 0$, $V_C = V_D$); $R_i$ in $\Omega$ |
| Meter Bridge Unknown Resistance | $X = \left(\frac{100 - l}{l}\right) R$ | $l$ in $\text{cm}$ from left end; $R, X$ in $\Omega$ |
| Meter Bridge with End Corrections | $\frac{R_1}{R_2} = \frac{l_1 + \alpha}{100 - l_1 + \beta}$ | $\alpha, \beta$ in $\text{cm}$ (end corrections at $A$ and $C$) |
| End Correction $\alpha$ | $\alpha = \frac{R_2 l_1 - R_1 l_2}{R_1 - R_2}$ | Left-end correction in $\text{cm}$ |
| End Correction $\beta$ | $\beta = \frac{R_1 l_1 - R_2 l_2}{R_1 - R_2} - 100$ | Right-end correction in $\text{cm}$ |
| Post Office Box Unknown Resistance | $X = R \frac{Q}{P}$ | $P, Q$ ratio arms ($\Omega$); $R$ arm $AD$ ($\Omega$); $X$ accurate to $0.01\text{ }\Omega$ |

---

## Common Mistakes and JEE Traps

1. **Wrong vs. Right: Unbalanced Current Direction**
   - **Wrong:** Assuming that $\frac{R_1}{R_2} < \frac{R_3}{R_4}$ means $V_C < V_D$ and current flows from $D$ to $C$.
   - **Right:** When $\frac{R_1}{R_2} < \frac{R_3}{R_4}$ (with $V_A > V_B$), $V_C > V_D$ and current flows from **$C$ to $D$**; when $\frac{R_1}{R_2} > \frac{R_3}{R_4}$, $V_C < V_D$ and current flows from **$D$ to $C$**.

2. **Wrong vs. Right: Interchanging Galvanometer and Battery**
   - **Wrong:** Thinking that swapping the galvanometer and battery changes the null-point condition or shifts the balance length in a Wheatstone bridge.
   - **Right:** The null point is **completely invariant** when the galvanometer and battery are interchanged, and it does not depend on $R_5$, $E$, or any series resistor $R$ in the battery branch.

3. **Wrong vs. Right: Key-Pressing Order in a Post Office Box**
   - **Wrong:** Pressing the galvanometer key $K_2$ first or pressing both keys simultaneously.
   - **Right:** Always press the **cell key ($K_1$) first**, and then press the **galvanometer key ($K_2$)**.

4. **Wrong vs. Right: Meter Bridge Ratio Orientation**
   - **Wrong:** Blindly writing $X = \frac{l}{100 - l} R$ when $R$ is in the left gap and $X$ is in the right gap.
   - **Right:** Always match opposite arms: $\frac{R}{l} = \frac{X}{100 - l}$, which gives $X = \left(\frac{100 - l}{l}\right) R$ when $R$ is on the left and $X$ is on the right.

---

## Quick Check (Try It Yourself)

1. A Wheatstone bridge is balanced with a $10\text{ V}$ battery across $AB$ and a $15\text{ }\Omega$ galvanometer across $CD$. If the galvanometer and battery are interchanged and the battery emf is doubled to $20\text{ V}$, does the null point shift?

<details>
<summary>Show Answer & Explanation</summary>

No, the null point does **not** shift. The balance condition $R_1 R_4 = R_2 R_3$ is independent of the battery emf $E$, the galvanometer resistance, and whether the positions of the galvanometer and battery are interchanged.

</details>

2. In a Post Office Box experiment with $P = 10\text{ }\Omega$ and $Q = 10\text{ }\Omega$, the galvanometer deflects to the left for $R = 6\text{ }\Omega$ and to the right for $R = 7\text{ }\Omega$. In the next step, $P$ is changed to $100\text{ }\Omega$ while $Q$ remains $10\text{ }\Omega$. Between what two values of $R$ will the null point lie?

<details>
<summary>Show Answer & Explanation</summary>

With $P = 10\text{ }\Omega$ and $Q = 10\text{ }\Omega$, $X = R \frac{Q}{P} = R$, so $6\text{ }\Omega < X < 7\text{ }\Omega$.

When $P = 100\text{ }\Omega$ and $Q = 10\text{ }\Omega$, the balance condition gives:

$$X = R \frac{10}{100} = \frac{R}{10} \implies R = 10 X$$

Therefore, $R$ will lie between **$60\text{ }\Omega$ and $70\text{ }\Omega$**.

</details>

3. In a meter bridge, why is it recommended to adjust the known resistance $R$ so that the balance point $l$ is near $50\text{ cm}$? Also, if end corrections $\alpha = \beta = 1\text{ cm}$ are ignored when $l = 70\text{ cm}$, is the uncorrected resistance $R_1 = X \frac{l}{100 - l}$ greater than or less than the corrected resistance $R_2$?

<details>
<summary>Show Answer & Explanation</summary>

Adjusting $R$ so that $l$ is close to $50\text{ cm}$ gives **better accuracy** in measuring the unknown resistance.

At $l = 70\text{ cm}$ (second half), with $\alpha = \beta = 1\text{ cm}$:

$$R_1 = X \left(\frac{70}{30}\right) \approx 2.333 X, \qquad R_2 = X \left(\frac{71}{31}\right) \approx 2.290 X$$

Thus, **$R_1 > R_2$** (the uncorrected value is greater than the corrected value in the second half).

</details>

