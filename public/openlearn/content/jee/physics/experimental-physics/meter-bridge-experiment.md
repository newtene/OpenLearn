## Introduction

Imagine you have a spool of thin metal wire in a physics lab and you need to know its electrical resistance and even identify what metal it is made of without letting the measuring instrument itself disturb the circuit. Using an ordinary ammeter and voltmeter introduces errors because those meters draw current or drop voltage, and their readings depend on how steady the battery is. A **meter bridge** solves this problem using a clever **null-deflection** technique: instead of measuring current directly, you adjust a sliding contact until a sensitive galvanometer reads **zero**.

Think of a **balanced seesaw** or a **two-pan beam balance**. When two weights on opposite sides are equal, the beam sits perfectly level and does not tilt either way. You do not need to measure how hard gravity pulls on the beam; the zero-tilt condition alone tells you the two sides are balanced. In a meter bridge, electrical potentials play the role of weights, and the galvanometer needle is the level indicator.

Before diving into this lesson, you should be comfortable with:
- **Ohm's law** ($V = IR$) and the definition of **resistance** and **resistivity** ($\rho$).
- **Series and parallel combinations** of resistors and basic potential difference ideas along a uniform wire.
- Reading a **meter scale** and a **screw gauge** (micrometer screw).

---

## Wheatstone Bridge: The Underlying Principle

Before we build the meter bridge on a wooden board, we need to understand the circuit that makes it work: the **Wheatstone bridge**.

![Circuit diagram of a Wheatstone bridge showing four resistors, branch currents, a central galvanometer, and a voltage source](content/jee/physics/current-electricity/assets/wheatstone-bridge-circuit.webp)
*Figure: Circuit diagram of a Wheatstone bridge illustrating the four resistor arms, branch currents, and the central galvanometer used to detect the null-deflection balance condition.*

A Wheatstone bridge is an electrical network in which four resistors $P$, $Q$, $R$, and $X$ are connected to form the four arms of a quadrilateral $ABCD$. A cell with a key $K_1$ is connected across one diagonal $AC$, and a galvanometer $G$ with a key $K_2$ is connected across the other diagonal $BD$.

- $P$ and $Q$ are kept in a fixed ratio and are called the **ratio arms** of the bridge.
- $R$ is a **resistance box** providing a variable, known resistance in steps.
- $X$ is the **unknown resistance** to be measured.

### Deriving the Balanced Bridge Condition

Intuitively, current enters junction $A$ from the battery and splits into two paths: one branch goes through $P$ and $Q$ (top path $ABC$), and the other goes through $R$ and $X$ (bottom path $ADC$). If the potential at junction $B$ happens to equal the potential at junction $D$, no current can flow through the galvanometer connecting $B$ and $D$.

Let the total current entering at $A$ be $i$, the current through $P$ be $i_1$, and the current through the galvanometer from $B$ to $D$ be $i_2$. Then:
- Current through $R$ is $(i - i_1)$.
- Current through $Q$ is $(i_1 - i_2)$.
- Current through $X$ is $(i - i_1 + i_2)$.

After closing keys $K_1$ and $K_2$, we adjust the resistance $R$ until the galvanometer shows **null deflection** (zero current). In this balanced state:

$$
V_B = V_D \quad \text{and} \quad i_2 = 0
$$

Since $V_B = V_D$, the potential drops from $A$ to $B$ and from $A$ to $D$ must be equal, and similarly the drops from $B$ to $C$ and $D$ to $C$ must be equal:

$$
V_A - V_B = V_A - V_D \implies P i_1 = R(i - i_1) \quad \text{(Equation 1)}
$$

And for the right-hand arms, in general $Q(i_1 - i_2) = X(i - i_1 + i_2)$. Setting $i_2 = 0$ gives:

$$
V_B - V_C = V_D - V_C \implies Q i_1 = X(i - i_1) \quad \text{(Equation 2)}
$$

Dividing Equation 1 by Equation 2 cancels both $i_1$ and $(i - i_1)$:

$$
\frac{P}{Q} = \frac{R}{X}
$$

This is the **condition for a balanced Wheatstone bridge**. Notice that the battery's EMF and internal resistance do not appear anywhere in this equation as long as the bridge is balanced, small fluctuations in the battery voltage do not affect the ratio!

Two practical laboratory versions of the Wheatstone bridge are:
1. **Post Office Box** (uses discrete resistance coils in ratio arms $P$ and $Q$).
2. **Meter Bridge** or **Slide Wire Bridge** (uses a $1\text{ m}$ uniform wire to vary the ratio $P/Q$ continuously).

---

## Meter Bridge Construction and Apparatus

Why replace two fixed resistors $P$ and $Q$ with a single $1\text{ m}$ wire? Because sliding a contact along a uniform wire lets you vary the ratio $P/Q$ smoothly to any value you want, instead of being restricted to fixed steps.

![Schematic diagram of a slide-wire meter bridge showing a uniform wire divided by a sliding contact, two resistors, a galvanometer, and a voltage source](content/jee/physics/current-electricity/assets/meter-bridge-circuit.webp)
*Figure: Schematic of a slide-wire meter bridge showing how a sliding contact divides a uniform resistance wire into two ratio segments balanced against a known and an unknown resistor via a galvanometer.*

A **meter bridge** consists of a **$1\text{ m}$ ($100\text{ cm}$) long wire** $AC$, made of a homogeneous alloy such as **constantan** or **eureka**, having a **uniform cross-section**. The wire is stretched tightly on a wooden board, with a **meter scale** fixed on the board parallel to the wire.

- The ends $A$ and $C$ of the wire are fixed to two thick **copper strips** $M$ and $N$, respectively (thick copper has negligible resistance compared to the alloy wire).
- A third thick copper strip $D$ is fixed between $M$ and $N$, creating **two gaps** for introducing the known resistance $R$ and the unknown resistance $X$.
- Connecting terminals are provided at the ends of the copper strips and in the middle of strip $D$.

### Apparatus Required
- A meter bridge
- A resistance box ($RB$)
- An unknown resistance wire about $1\text{ m}$ long (whose specific resistance is to be determined)
- A **jockey** (a metal pointer with an insulated handle that makes point contact on the wire)
- A one-way key ($K$)
- A galvanometer ($G$)
- A battery eliminator or a cell
- Thick connecting wires, sandpaper (for cleaning wire ends), and a **screw gauge**

---

## Working Formulas and Experimental Procedure

### How the Meter Bridge Maps to a Wheatstone Bridge

When the jockey touches the wire $AC$ at point $B$ at a distance $l\text{ cm}$ from end $A$:
- Segment $AB$ has length $l$ and acts as one ratio arm.
- Segment $BC$ has length $(100 - l)$ and acts as the second ratio arm.

Because the wire has uniform cross-section $A_{\text{wire}}$ and uniform resistivity $\rho_{\text{wire}}$, its resistance is directly proportional to its length. Therefore, the ratio of the two wire segments equals the ratio of their lengths:

$$
\frac{R_{AB}}{R_{BC}} = \frac{l}{100 - l}
$$

### Unknown Resistance Formula

Depending on which gap holds the resistance box $RB$ ($R$) and which holds the unknown resistance $X$:

- **Case 1: Resistance box $R$ in the left gap and $X$ in the right gap** (with $AB = l$ and $BC = 100 - l$):

$$
\frac{R}{X} = \frac{l}{100 - l} \implies X = R\left(\frac{100 - l}{l}\right)
$$

- **Case 2: Unknown resistance $X$ in the left gap and resistance box $R$ in the right gap** (interchanged gaps, with $AB = l$ opposite $X$ and $BC = 100 - l$ opposite $R$):

$$
\frac{X}{R} = \frac{l}{100 - l} \implies X = R\left(\frac{l}{100 - l}\right)
$$

### Specific Resistance (Resistivity) Formula

Once $X$ is known, we can find the **specific resistance** ($\rho$) of the material of the unknown wire. Since $X = \rho \frac{L}{A}$, where $L$ is the length of the test wire and $A = \pi r^2$ is its circular cross-sectional area ($r$ being its radius):

$$
\rho = \frac{X A}{L} = \frac{X (\pi r^2)}{L}
$$

### Step-by-Step Procedure

```mermaid
flowchart TD
    A["1. Clean ends with sandpaper and make tight connections"] --> B["2. Place X in left gap, RB in right gap; introduce R (e.g., 2 ohm) and close key K"]
    B --> C["3. Lift and touch jockey to find null point (l from A); record AB = l, BC = 100 - l"]
    C --> D["4. Interchange X and RB (RB in left gap, X in right gap) and repeat to find new null point"]
    D --> E["5. Disconnect X, straighten wire without kinks, measure length L with meter scale"]
    E --> F["6. Measure diameter of wire in two perpendicular directions with screw gauge; compute rho"]
```

![Labeled diagram of a micrometer screw gauge showing the frame, anvil, spindle, sleeve scale, thimble scale, lock nut, and ratchet stop](assets/micrometer-parts.webp)
*Figure: Diagram of a micrometer screw gauge showing the anvil, spindle, sleeve, rotating thimble, and ratchet stop used to measure the diameter of the test wire.*

1. Arrange the meter bridge and components cleanly and make **tight connections**. Put the resistance box $RB$ in the right gap and the unknown resistance $X$ in the left gap.
2. Take out a plug from $RB$ to introduce a suitable known resistance (say $R = 2\ \Omega$) and close the key $K$.
3. Gently touch the jockey at different points on the meter-bridge wire until you locate the **null point** where the galvanometer shows zero deflection. Note the lengths $AB = l$ and $BC = (100 - l)$.
4. **Interchange** $RB$ and $X$ (now $RB$ is in the left gap and $X$ is in the right gap) and repeat steps 2 and 3. In this configuration, if the balancing length from $C$ is $l$, then $BC = l$ and $AB = (100 - l)$.
5. Disconnect the unknown resistance wire from the circuit, straighten it by stretching gently to remove any kinks, and measure its length $L$ using a meter scale.
6. Measure the diameter of the wire using a **screw gauge** in two mutually perpendicular directions at one place, and take half of the mean diameter as the radius $r$.

---

## Error Analysis: Systematic and Random Errors

Even with careful technique, measurements are never exact. Understanding where errors come from lets you **correct** systematic biases and **minimize** random uncertainties.

### Systematic Errors

The major **systematic errors** in the meter bridge experiment arise from:
1. **Heating effect:** Current flowing continuously heats the wire, changing its resistance.
2. **End corrections ($\alpha$ and $\beta$):** A shift in the zero mark of the scale at the two ends $A$ and $C$, plus **stray resistances** at the junctions where the wire is soldered to the copper strips and in the connecting leads of $P$ and $Q$.
3. **Non-uniformity of the meter bridge wire:** Variations in cross-sectional area along the $1\text{ m}$ wire.

#### Estimating End Corrections ($\alpha$ and $\beta$)

Suppose the stray/contact resistance at end $A$ is equivalent to an extra length $\alpha\text{ cm}$ of the bridge wire, and at end $C$ is equivalent to $\beta\text{ cm}$. Then a measured balancing length $l$ actually corresponds to an effective length $(l + \alpha)$ on the left and $(100 - l + \beta)$ on the right.

To determine $\alpha$ and $\beta$, place two known resistances $P_1$ (left gap) and $Q_1$ (right gap) and find the null point $l_1$:

$$
\frac{P_1}{Q_1} = \frac{l_1 + \alpha}{100 - l_1 + \beta} \quad \text{(Equation 3)}
$$

Now interchange them ($Q_1$ in the left gap, $P_1$ in the right gap) and find the new null point $l_2$:

$$
\frac{Q_1}{P_1} = \frac{l_2 + \alpha}{100 - l_2 + \beta} \quad \text{(Equation 4)}
$$

Equations 3 and 4 give **two linear equations** in two unknowns, which can be solved simultaneously for $\alpha$ and $\beta$. For $\alpha$ and $\beta$ to be measured accurately, $P_1$ and $Q_1$ should be **as different from each other as possible** (for example, $1\ \Omega$ and $10\ \Omega$, rather than $5\ \Omega$ and $5\ \Omega$).

Once $\alpha$ and $\beta$ are known, the true ratio for an actual balance point $l$ is:

$$
\frac{P}{Q} = \frac{l + \alpha}{100 - l + \beta} = \frac{l_1'}{l_2'}
$$

where $l_1' = l + \alpha$ and $l_2' = 100 - l + \beta$.

#### Minimizing Wire Non-Uniformity Error

Errors caused by non-uniformity of the meter bridge wire are minimized by **interchanging the resistances in the two gaps** ($P$ and $Q$) and taking the mean value.

### Random Errors

Let $l_1'$ and $l_2'$ be the two effective balancing lengths on either side of the null point, and let $\delta l_1'$ and $\delta l_2'$ be their measurement uncertainties (of the order of the **least count** of the meter scale). From $\frac{P}{Q} = \frac{l_1'}{l_2'}$ (with $Q$ treated as exact), taking fractional errors gives:

$$
\frac{\delta P}{P} = \frac{\delta l_1'}{l_1'} + \frac{\delta l_2'}{l_2'}
$$

Notice that $l_1' + l_2'$ is fixed (about $100\text{ cm}$), and $\delta l_1' = \delta l_2' = \delta l$. When is $\frac{1}{l_1'} + \frac{1}{l_2'}$ smallest? By symmetry, the fractional error is **minimum when $l_1' = l_2'$**, that is, when the balance point lies right at the **middle of the bridge** ($50\text{ cm}$, or practically between **$30\text{ cm}$ and $70\text{ cm}$**).

Finally, since $\rho = \frac{P \pi r^2}{L}$ (where $P$ is the unknown resistance), the maximum fractional error in specific resistance $\rho$ combines the errors in radius $r$, length $L$, and resistance $P$:

$$
\frac{\delta \rho}{\rho} = \frac{2\delta r}{r} + \frac{\delta L}{L} + \frac{\delta P}{P}
$$

Notice the factor of **$2$** in front of $\frac{\delta r}{r}$ because $\rho$ depends on $r^2$! That is why we use a high-precision screw gauge to measure the wire's diameter.

---

## Precautions and Sources of Error

### Essential Precautions
1. All connections should be **neat, clean, and tight**.
2. All plugs in the resistance box must be **tight**.
3. While locating the balance point, **lift and touch the jockey** gently at different points **never press and slide (rub) the jockey** along the wire, as scraping ruins the wire's uniform cross-section.
4. Insert the plug-in key $K$ **only while taking observations**, so current does not heat the wire unnecessarily.
5. Always choose $R$ so that the balance point falls near the midpoint, between **$30\text{ cm}$ and $70\text{ cm}$**.
6. Measure the diameter of the wire in **two mutually perpendicular directions** at one place to account for any slight elliptical cross-section.

### Common Sources of Error
1. The plugs in the resistance box may not be clean.
2. The meter bridge wire may not have a uniform cross-section throughout its length.
3. Connecting wires or terminals may be loose.
4. The screw gauge may have **faulty calibration** or **backlash error**.

---

## Worked Examples

### Example 1: Finding an Unknown Resistance (Basic)

In a meter bridge experiment, a resistance box $R = 6\ \Omega$ is placed in the left gap and an unknown resistor $X$ is placed in the right gap. The null point is obtained at $l = 40\text{ cm}$ from the left end $A$. Find the value of $X$.

**Idea / Strategy:**
Identify which resistor is in which gap, apply the balanced Wheatstone bridge ratio $\frac{R}{X} = \frac{l}{100 - l}$, and solve for $X$.

**Solution:**
- Left gap resistance: $R = 6\ \Omega$, balancing length $AB = l = 40\text{ cm}$.
- Right gap resistance: $X$, balancing length $BC = 100 - l = 100 - 40 = 60\text{ cm}$.
- Applying the balance condition:

$$
X = R\left(\frac{100 - l}{l}\right) = 6\left(\frac{60}{40}\right) = 6 \times 1.5 = 9\ \Omega
$$

**Answer:** The unknown resistance is $X = 9\ \Omega$.

---

### Example 2: Interchanging Gaps and Computing Specific Resistance

An unknown wire of length $L = 1.0\text{ m}$ and radius $r = 0.50\text{ mm}$ is placed in the left gap, and $R = 4\ \Omega$ is placed in the right gap. The null point is found at $l = 60\text{ cm}$ from $A$.
(a) Find $X$.
(b) Where would the null point be if $X$ and $R$ are interchanged?
(c) Calculate the specific resistance $\rho$ of the wire's material.

**Idea / Strategy:**
First match $X$ to its adjacent length $l = 60\text{ cm}$, then use the symmetry of interchanging gaps, and finally convert $r$ to meters before substituting into $\rho = \frac{X \pi r^2}{L}$.

**Solution:**
**(a)** With $X$ in the left gap and $R$ in the right gap:

$$
X = R\left(\frac{l}{100 - l}\right) = 4\left(\frac{60}{100 - 60}\right) = 4 \times \frac{60}{40} = 6\ \Omega
$$

**(b)** When $X$ and $R$ are interchanged ($R$ in left gap, $X$ in right gap), the new balancing length $l'$ from $A$ satisfies:

$$
\frac{R}{X} = \frac{l'}{100 - l'} \implies \frac{4}{6} = \frac{l'}{100 - l'} \implies 400 - 4l' = 6l' \implies l' = 40\text{ cm}
$$

**(c)** Convert $r = 0.50\text{ mm} = 5.0 \times 10^{-4}\text{ m}$. Using $\rho = \frac{X \pi r^2}{L}$:

$$
\rho = \frac{6 \times \pi \times (5.0 \times 10^{-4})^2}{1.0} = 6 \times 3.1416 \times 2.5 \times 10^{-7} \approx 4.71 \times 10^{-6}\ \Omega\text{-m}
$$

---

### Example 3: Estimating End Corrections $\alpha$ and $\beta$

To calibrate a meter bridge, known resistors $P_1 = 2\ \Omega$ and $Q_1 = 8\ \Omega$ are placed in the left and right gaps, respectively, giving a null point at $l_1 = 19\text{ cm}$. When $P_1$ and $Q_1$ are interchanged, the null point shifts to $l_2 = 79\text{ cm}$. Find the end corrections $\alpha$ and $\beta$.

**Idea / Strategy:**
Set up the two linear equations $\frac{P_1}{Q_1} = \frac{l_1 + \alpha}{100 - l_1 + \beta}$ and $\frac{Q_1}{P_1} = \frac{l_2 + \alpha}{100 - l_2 + \beta}$, and solve simultaneously.

**Solution:**
1. First configuration ($P_1 = 2\ \Omega$ left, $Q_1 = 8\ \Omega$ right, $l_1 = 19\text{ cm}$):

$$
\frac{2}{8} = \frac{19 + \alpha}{100 - 19 + \beta} \implies \frac{1}{4} = \frac{19 + \alpha}{81 + \beta}
$$

Cross-multiplying gives:

$$
81 + \beta = 76 + 4\alpha \implies 4\alpha - \beta = 5 \quad \text{(Equation A)}
$$

2. Second configuration ($Q_1 = 8\ \Omega$ left, $P_1 = 2\ \Omega$ right, $l_2 = 79\text{ cm}$):

$$
\frac{8}{2} = \frac{79 + \alpha}{100 - 79 + \beta} \implies 4 = \frac{79 + \alpha}{21 + \beta}
$$

Cross-multiplying gives:

$$
84 + 4\beta = 79 + \alpha \implies \alpha - 4\beta = -5 \quad \text{(Equation B)}
$$

3. Solving Equations A and B: from Equation A, $\beta = 4\alpha - 5$. Substitute into Equation B:

$$
\alpha - 4(4\alpha - 5) = -5 \implies -15\alpha + 20 = -5 \implies 15\alpha = 25 \implies \alpha = \frac{5}{3}\text{ cm} \approx 1.67\text{ cm}
$$

Then $\beta = 4\left(\frac{5}{3}\right) - 5 = \frac{20 - 15}{3} = \frac{5}{3}\text{ cm} \approx 1.67\text{ cm}$.

**Answer:** $\alpha = 1.67\text{ cm}$ and $\beta = 1.67\text{ cm}$.

---

### Example 4: Fractional Error in Specific Resistance $\rho$

In a meter bridge experiment, the null point is found at $l_1' = 50.0\text{ cm}$ (so $l_2' = 50.0\text{ cm}$) on a meter scale of least count $\delta l = 0.1\text{ cm}$. The wire has length $L = 100.0\text{ cm}$ (measured with least count $\delta L = 0.1\text{ cm}$) and radius $r = 0.50\text{ mm}$ measured with a screw gauge of least count $\delta r = 0.01\text{ mm}$. Find the maximum percentage error in $\rho$.

**Idea / Strategy:**
First compute $\frac{\delta P}{P}$ from $\frac{\delta l_1'}{l_1'} + \frac{\delta l_2'}{l_2'}$, then combine all three fractional error terms in $\frac{\delta \rho}{\rho} = \frac{2\delta r}{r} + \frac{\delta L}{L} + \frac{\delta P}{P}$ and multiply by $100\%$.

**Solution:**
1. Fractional error in unknown resistance $P$:

$$
\frac{\delta P}{P} = \frac{0.1}{50.0} + \frac{0.1}{50.0} = 0.002 + 0.002 = 0.004 \quad (0.4\%)
$$

2. Fractional error in $L$:

$$
\frac{\delta L}{L} = \frac{0.1}{100.0} = 0.001 \quad (0.1\%)
$$

3. Contribution from radius $r$:

$$
\frac{2\delta r}{r} = 2 \times \frac{0.01}{0.50} = 2 \times 0.02 = 0.040 \quad (4.0\%)
$$

4. Total fractional and percentage error in $\rho$:

$$
\frac{\delta \rho}{\rho} = 0.040 + 0.001 + 0.004 = 0.045 \implies 4.5\%
$$

Notice how the radius measurement dominates the total uncertainty because of the factor of $2$!

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Balanced Wheatstone bridge | $\frac{P}{Q} = \frac{R}{X}$ | Ratio of resistances at null deflection ($i_2 = 0$); dimensionless |
| Unknown resistance ($R$ left, $X$ right) | $X = R\left(\frac{100 - l}{l}\right)$ | $R$ in $\Omega$, $l$ in $\text{cm}$, $X$ in $\Omega$ |
| Unknown resistance ($X$ left, $R$ right) | $X = R\left(\frac{l}{100 - l}\right)$ | $R$ in $\Omega$, $l$ in $\text{cm}$, $X$ in $\Omega$ |
| Specific resistance (resistivity) | $\rho = \frac{XA}{L} = \frac{X(\pi r^2)}{L}$ | $r, L$ in $\text{m}$, $X$ in $\Omega$, $\rho$ in $\Omega\text{-m}$ |
| End-corrected balance equation | $\frac{P}{Q} = \frac{l + \alpha}{100 - l + \beta}$ | $\alpha, \beta$ are end corrections in $\text{cm}$ |
| Fractional error in resistance $P$ | $\frac{\delta P}{P} = \frac{\delta l_1'}{l_1'} + \frac{\delta l_2'}{l_2'}$ | $\delta l_1', \delta l_2'$ are least counts of meter scale; minimum at $l_1' = l_2'$ |
| Fractional error in resistivity $\rho$ | $\frac{\delta \rho}{\rho} = \frac{2\delta r}{r} + \frac{\delta L}{L} + \frac{\delta P}{P}$ | Dimensionless fractional error (multiply by $100$ for $\%$) |

---

## Common Mistakes and JEE Traps

1. **Swapping the numerator and denominator when gaps are interchanged**
   - **Wrong:** Memorizing $X = R\left(\frac{100 - l}{l}\right)$ blindly even when $X$ is placed in the left gap.
   - **Right:** Always match the left-gap resistance to the left-side length $l$ and the right-gap resistance to $(100 - l)$: $\frac{\text{Left Gap}}{\text{Right Gap}} = \frac{l}{100 - l}$.

2. **Sliding the jockey continuously along the wire**
   - **Wrong:** Dragging the jockey across the constantan wire to save time while hunting for the null point.
   - **Right:** Lift and touch the jockey gently at discrete points. Sliding scrapes the wire, alters its cross-sectional area locally, and introduces non-uniformity errors.

3. **Choosing $P_1 \approx Q_1$ when finding end corrections $\alpha$ and $\beta$**
   - **Wrong:** Using two equal known resistors (like $5\ \Omega$ and $5\ \Omega$) to calibrate $\alpha$ and $\beta$.
   - **Right:** Choose $P_1$ and $Q_1$ as different from each other as possible so the two linear equations are well separated and $\alpha, \beta$ can be determined accurately.

4. **Forgetting the factor of $2$ in the radius error for $\rho$**
   - **Wrong:** Writing $\frac{\delta \rho}{\rho} = \frac{\delta r}{r} + \frac{\delta L}{L} + \frac{\delta P}{P}$.
   - **Right:** Because $A = \pi r^2$, the fractional error in $r$ is doubled: $\frac{\delta \rho}{\rho} = \frac{2\delta r}{r} + \frac{\delta L}{L} + \frac{\delta P}{P}$.

---

## Quick Check (Try It Yourself)

**Question 1:** Why is the balance point in a meter bridge preferably kept between $30\text{ cm}$ and $70\text{ cm}$?

<details>
<summary>Show Answer & Explanation</summary>

The fractional error in the measured resistance is $\frac{\delta P}{P} = \frac{\delta l_1'}{l_1'} + \frac{\delta l_2'}{l_2'}$. Since $l_1' + l_2'$ is fixed, this sum is **minimum when $l_1' = l_2'$**, which occurs at the midpoint ($50\text{ cm}$). Keeping the null point between $30\text{ cm}$ and $70\text{ cm}$ ensures the random percentage error in length measurement stays small.

</details>

**Question 2:** In a meter bridge, $X$ is in the left gap and $R = 12\ \Omega$ is in the right gap. If the null point is at $25\text{ cm}$ from the left end $A$, what is $X$?

<details>
<summary>Show Answer & Explanation</summary>

Since $X$ is in the left gap and $R$ is in the right gap:

$$\frac{X}{R} = \frac{l}{100 - l} \implies X = 12 \times \frac{25}{100 - 25} = 12 \times \frac{25}{75} = 4\ \Omega$$

</details>

**Question 3:** Name the two practical versions of a Wheatstone bridge and explain why thick copper strips are used at the ends of a meter bridge.

<details>
<summary>Show Answer & Explanation</summary>

The two practical versions of a Wheatstone bridge are the **Post Office Box** and the **Meter Bridge (Slide Wire Bridge)**. Thick copper strips are used so that their electrical resistance is negligible compared to the resistance of the constantan/eureka wire, keeping stray end resistances as small as possible.

</details>

