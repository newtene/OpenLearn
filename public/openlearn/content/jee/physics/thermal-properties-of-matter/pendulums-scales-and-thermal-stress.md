## Introduction

Why do antique grandfather clocks run slightly slow in the summer, why do engineers leave small expansion gaps between railway tracks and bridge decks, and how does an electric iron or home thermostat automatically click off when it gets hot enough? All of these everyday phenomena come down to one simple fact: solids expand when heated and contract when cooled.

Think of a solid as a grid of atoms connected by tiny springs. When the temperature rises, the atoms vibrate more vigorously, pushing their average spacing slightly farther apart. Although a fractional change of a few parts in a hundred thousand sounds tiny, over a full day of clock ticks, a long metal bridge, or a tightly clamped rod, those microscopic shifts add up to measurable time errors, enormous mechanical forces, or deliberate bending.

Before diving into this lesson, make sure you are comfortable with:

- The basic linear expansion formula, $\Delta L = \alpha L_0 \Delta T$ and $L = L_0(1 + \alpha \Delta T)$, where $\alpha$ is the coefficient of linear expansion.
- The binomial approximation $(1 + x)^n \approx 1 + nx$ when $|x| \ll 1$.
- Young's modulus, $Y = \frac{\text{Stress}}{\text{Strain}} = \frac{F/A}{\Delta L / L_0}$, for elastic solids.

---

## Pendulum Clocks and Thermal Expansion

A mechanical pendulum clock keeps time by counting oscillations of a metal rod carrying a heavy bob. Every time the pendulum reaches an extreme position, the second hand advances by $1\text{ s}$. Therefore, the second hand moves forward by $2\text{ s}$ when one complete oscillation finishes. A pendulum whose time period is $T = 2\text{ s}$ is called a **seconds pendulum**.

![Diagram of a simple gravity pendulum showing length, pivot, and oscillating bob](assets/simple-pendulum.webp)
*Figure: A simple gravity pendulum oscillating about a frictionless pivot; changing the rod length with temperature alters its time period.*

### How Temperature Changes the Time Period

Let the pendulum be calibrated to keep correct time at a reference temperature $\theta_0$, where its length is $L$ and its time period is:

$$
T = 2\pi \sqrt{\frac{L}{g}}
$$

If the surrounding temperature changes to $\theta$ (so $\Delta\theta = \theta - \theta_0$), the metal rod expands or contracts to a new length $L' = L(1 + \alpha \Delta\theta)$. Its new time period $T'$ becomes:

$$
T' = 2\pi \sqrt{\frac{L'}{g}}
$$

Dividing $T'$ by $T$ cancels $2\pi$ and $g$:

$$
\frac{T'}{T} = \sqrt{\frac{L'}{L}} = \sqrt{1 + \alpha \Delta\theta} = (1 + \alpha \Delta\theta)^{1/2}
$$

Because $\alpha \Delta\theta \ll 1$ for ordinary temperature changes, we apply the binomial approximation $(1 + x)^{1/2} \approx 1 + \frac{1}{2}x$:

$$
\frac{T'}{T} \approx 1 + \frac{1}{2}\alpha \Delta\theta
$$

Rearranging gives the fractional change in time period, which equals the time lost or gained per unit time elapsed:

$$
\frac{T' - T}{T} = \frac{1}{2}\alpha \Delta\theta
$$

### Time Lost or Gained Over a Duration

If $t$ is the true elapsed time interval, the total time difference $\Delta t$ (loss or gain) accumulated by the clock in duration $t$ is:

$$
\Delta t = \frac{1}{2}\alpha \Delta\theta\, t
$$

Two cases follow directly from the sign of $\Delta\theta = \theta - \theta_0$:

- **On heating ($\theta > \theta_0$):** The rod lengthens, so $T' > T$. Each tick takes longer than it should, meaning the clock **goes slow** and **loses time**.
- **On cooling ($\theta < \theta_0$):** The rod shortens, so $T' < T$. Each tick finishes sooner than it should, meaning the clock **becomes fast** and **gains time**.

---

## Measurement of Length by a Metallic Scale

When you measure an object with a metal ruler at a temperature different from the ruler's calibration temperature, two things can happen: the object itself may change size, and the spacing between the ruler's markings may change. Imagine stretching a rubber tape measure if the markings move farther apart, the object spans fewer markings and appears shorter than it actually is.

Let $\theta_1$ be the reference (calibration) temperature, $\theta_2$ be the new temperature, $\alpha_0$ be the coefficient of linear expansion of the object, and $\alpha_s$ be the coefficient of linear expansion of the scale. Let $\ell_1$ be the actual length of the object at $\theta_1$.

### Case (i): Only the Object Expands

If the scale does not expand ($\alpha_s = 0$), the ruler's markings stay fixed at their true spacing. At temperature $\theta_2$, the object expands to a new actual length $\ell_2$, which is also what the scale reads:

$$
\ell_2 = \ell_1 \left[1 + \alpha_0(\theta_2 - \theta_1)\right]
$$

### Only the Scale Expands

If the object does not expand ($\alpha_0 = 0$) while the scale expands, the object's true length remains $\ell_1$, but the markings on the scale move apart. As a result, the **measured value** ($MV$) decreases:

$$
MV = \ell_1 \left[1 - \alpha_s(\theta_2 - \theta_1)\right]
$$

Equivalently, if a scale calibrated at $\theta_0$ gives a scale reading at temperature $\theta$, the true length of the object at $\theta$ is:

$$
\text{True measurement} = \text{Scale reading} \left[1 + \alpha_s(\theta - \theta_0)\right]
$$

When $\theta > \theta_0$, the true measurement is greater than the scale reading; when $\theta < \theta_0$, the true measurement is less than the scale reading.

### Case (ii): Both Object and Scale Expand

When both the object and the metallic scale expand simultaneously from $\theta_1$ to $\theta_2$, the measured value ($MV$) depends on the difference between their expansion coefficients:

$$
MV = \ell_1 \left[1 + (\alpha_0 - \alpha_s)(\theta_2 - \theta_1)\right]
$$

From this expression:

- If $\alpha_0 > \alpha_s$, the object expands more than the scale, so the measured value is **more** than the actual length $\ell_1$ at $\theta_1$.
- If $\alpha_0 < \alpha_s$, the scale expands more than the object, so the measured value is **less** than the actual length $\ell_1$ at $\theta_1$.

---

## Thermal Stress and Strain in Constrained Rods

If a metal rod is completely free to expand or contract when its temperature changes, no internal force builds up there is **zero thermal stress** and **zero thermal strain**. Stress and strain appear only when the rod is **constrained** and prevented from reaching its natural length at the new temperature.

### Single Rod Fixed Between Rigid Walls

Consider a rod of original length $\ell_0$, cross-sectional area $A$, Young's modulus $Y$, and coefficient of linear expansion $\alpha$, tightly fixed between two rigid walls separated by a fixed distance $\ell_0$. Suppose the temperature is increased by $\Delta T$.

At the new temperature, the rod's **natural (unconstrained) length** would be $\ell_0(1 + \alpha \Delta T)$, whereas its **actual constrained length** remains $\ell_0$. Thermal strain is defined using the natural length at the new temperature as the reference:

$$
\text{Strain} = \frac{\text{Actual length at new temperature} - \text{Natural length at new temperature}}{\text{Natural length at new temperature}}
$$

$$
\text{Strain} = \frac{\ell_0 - \ell_0(1 + \alpha \Delta T)}{\ell_0(1 + \alpha \Delta T)} = \frac{-\alpha \Delta T}{1 + \alpha \Delta T}
$$

Since $\alpha \Delta T \ll 1$, the denominator is essentially $1$, giving:

$$
\text{Strain} = -\alpha \Delta T
$$

The negative sign indicates **compressive strain** (the rod is squeezed shorter than its natural length). In magnitude:

$$
\text{Strain} = \frac{\Delta L}{L_0} = \alpha \Delta T
$$

Using Young's modulus $Y = \frac{\text{Thermal stress}}{\text{Strain}} = \frac{F/A}{\Delta L / L_0}$, the **thermal stress** and the **compressive force** $F$ exerted on the walls are:

$$
\text{Thermal stress} = Y \alpha \Delta T
$$

$$
F = Y A \alpha \Delta T
$$

If the constrained rod is cooled instead of heated, it tries to contract, and the walls pull it outward, producing **tensile stress** of the same magnitude.

### Composite System of Two Rods Between Rigid Walls

Now suppose two rods of equal cross-sectional area $A$ are joined end-to-end and fixed between two rigid walls:

- Rod 1 has natural length $L_1$, Young's modulus $Y_1$, and expansion coefficient $\alpha_1$.
- Rod 2 has natural length $L_2$, Young's modulus $Y_2$, and expansion coefficient $\alpha_2$.

When the temperature increases by $\Delta T$, both rods try to expand, pushing against each other. Assume the interface shifts by a distance $x$ toward rod 2.

- Rod 1 would naturally expand by $L_1 \alpha_1 \Delta T$, but the interface only moves by $x$, so rod 1 is compressed by:

$$
\Delta L_1 = L_1 \alpha_1 \Delta T - x
$$

- Rod 2 would naturally expand by $L_2 \alpha_2 \Delta T$, and the interface pushes into it by $x$, so rod 2 is compressed by:

$$
\Delta L_2 = L_2 \alpha_2 \Delta T + x
$$

Using $F = \frac{Y A \Delta L}{L}$ for each rod, the compressive forces in the two rods are:

$$
F_1 = \frac{Y_1 A (L_1 \alpha_1 \Delta T - x)}{L_1}, \qquad F_2 = \frac{Y_2 A (L_2 \alpha_2 \Delta T + x)}{L_2}
$$

By Newton's third law, the interface is in equilibrium when $F_1 = F_2$. Canceling $A$ from both sides:

$$
\frac{Y_1 (L_1 \alpha_1 \Delta T - x)}{L_1} = \frac{Y_2 (L_2 \alpha_2 \Delta T + x)}{L_2}
$$

Expanding both sides:

$$
Y_1 \alpha_1 \Delta T - \frac{Y_1}{L_1} x = Y_2 \alpha_2 \Delta T + \frac{Y_2}{L_2} x
$$

Grouping the $x$ terms on one side:

$$
\left(\frac{Y_1}{L_1} + \frac{Y_2}{L_2}\right) x = (Y_1 \alpha_1 - Y_2 \alpha_2)\Delta T
$$

Solving for the interface shift $x$ gives:

$$
x = \frac{(Y_1 \alpha_1 - Y_2 \alpha_2)\Delta T}{\frac{Y_1}{L_1} + \frac{Y_2}{L_2}}
$$

---

## The Bimetallic Strip

A **bimetallic strip** is made from two thin strips of different metals welded or riveted together along their length. A classic pair is **brass** ($\alpha_1 = 19 \times 10^{-6}\ ^\circ\text{C}^{-1}$) and **steel** ($\alpha_2 = 12 \times 10^{-6}\ ^\circ\text{C}^{-1}$).

![Diagram showing two metal bars expanding at different rates and a bimetallic strip bending when heated or cooled](assets/bimetallic-strip.webp)
*Figure: Differential thermal expansion of two bonded metals causes a bimetallic strip to bend toward the metal with the smaller linear expansion coefficient when heated, and in the opposite direction when cooled.*

### Bending Behaviour on Heating and Cooling

Because brass has a larger coefficient of linear expansion than steel, it changes length more for the same temperature change:

- **When heated:** The brass strip expands more than the steel strip. Since they are bonded together, the strip bends into an arc with the longer **brass** layer on the **outer** side (larger radius) and the **steel** layer on the **inner** side (smaller radius).
- **When cooled:** The brass strip contracts more than the steel strip, so the bimetallic strip bends in the **opposite direction**, with **steel** on the outer side and **brass** on the inner side.

### Derivation of the Radius of Curvature

Suppose the bimetallic strip has initial length $L_0$ and each metal layer has thickness $d$ (or center-to-center separation $d$ between the two layers). When heated by $\Delta\theta$, the strip bends into a circular arc subtending an angle $\phi$ at the center of curvature, with mean radius of curvature $R$.

The outer layer (brass, $\alpha_1$) lies at radius $R + \frac{d}{2}$, and the inner layer (steel, $\alpha_2$) lies at radius $R - \frac{d}{2}$. Equating the arc length $r\phi$ of each layer to its expanded length:

$$
\left(R + \frac{d}{2}\right)\phi = L_0(1 + \alpha_1 \Delta\theta)
$$

$$
\left(R - \frac{d}{2}\right)\phi = L_0(1 + \alpha_2 \Delta\theta)
$$

Dividing the first equation by the second eliminates both $\phi$ and $L_0$:

$$
\frac{R + d/2}{R - d/2} = \frac{1 + \alpha_1 \Delta\theta}{1 + \alpha_2 \Delta\theta}
$$

Cross-multiplying:

$$
\left(R + \frac{d}{2}\right)(1 + \alpha_2 \Delta\theta) = \left(R - \frac{d}{2}\right)(1 + \alpha_1 \Delta\theta)
$$

Expanding both sides and collecting terms in $R$ on the left and $d$ on the right:

$$
R(1 + \alpha_2 \Delta\theta - 1 - \alpha_1 \Delta\theta) = -\frac{d}{2}(1 + \alpha_1 \Delta\theta + 1 + \alpha_2 \Delta\theta)
$$

$$
R(\alpha_1 - \alpha_2)\Delta\theta = d\left(1 + \frac{\alpha_1 + \alpha_2}{2}\Delta\theta\right)
$$

Since $\alpha_1 \Delta\theta \ll 1$ and $\alpha_2 \Delta\theta \ll 1$, the term $\frac{\alpha_1 + \alpha_2}{2}\Delta\theta$ is negligible compared to $1$, yielding the radius of curvature:

$$
R \approx \frac{d}{(\alpha_1 - \alpha_2)\Delta\theta}
$$

Notice that the greater the difference $(\alpha_1 - \alpha_2)$ or the larger the temperature change $\Delta\theta$, the smaller the radius $R$ meaning the strip bends more sharply.

---

## Worked Examples

### Example 1: 24-Hour Time Loss of a Pendulum Clock

A pendulum clock consists of an iron rod connected to a small, heavy bob. It is designed to keep correct time at $20^\circ\text{C}$. How fast or slow will it go in $24\text{ hours}$ at $40^\circ\text{C}$? (Coefficient of linear expansion of iron, $\alpha = 1.2 \times 10^{-6}\ ^\circ\text{C}^{-1}$.)

**Idea / Strategy:** Find the temperature rise $\Delta\theta = \theta - \theta_0$, convert $24\text{ hours}$ into seconds, and apply $\Delta t = \frac{1}{2}\alpha \Delta\theta\, t$. Because $\theta > \theta_0$, the clock goes slow.

Step 1: Identify the given values.

- Reference temperature: $\theta_0 = 20^\circ\text{C}$
- Operating temperature: $\theta = 40^\circ\text{C}$, so $\Delta\theta = 40 - 20 = 20^\circ\text{C}$
- Duration: $t = 24\text{ hours} = 24 \times 3600\text{ s} = 86400\text{ s}$
- Coefficient of linear expansion: $\alpha = 1.2 \times 10^{-6}\ ^\circ\text{C}^{-1}$

Step 2: Calculate the time difference $\Delta t$.

$$
\Delta t = \frac{1}{2} \alpha \Delta\theta\, t
$$

$$
\Delta t = \frac{1}{2} \times (1.2 \times 10^{-6}) \times 20 \times 86400
$$

$$
\Delta t = 1.2 \times 10^{-5} \times 86400 = 1.0368\text{ s} \approx 1.04\text{ s}
$$

Step 3: Determine whether it gains or loses time.

Since $\theta > \theta_0$, the iron rod expands, the time period increases, and the clock **goes slow** by $1.04\text{ s}$ in $24\text{ hours}$.

---

### Example 2: Glass Rod Measured with a Metallic Scale at 30 °C and Reduced to 0 °C

A glass rod, when measured with a zinc scale, both being at $30^\circ\text{C}$, appears to be of length $100\text{ cm}$. If the scale shows correct readings at $0^\circ\text{C}$, determine the true length of the glass rod at (a) $30^\circ\text{C}$ and (b) $0^\circ\text{C}$. ($\alpha_{\text{glass}} = 8 \times 10^{-6}\ ^\circ\text{C}^{-1}$ and $\alpha_{\text{zinc}} = 26 \times 10^{-6}\ ^\circ\text{C}^{-1}$.)

**Idea / Strategy:** At $30^\circ\text{C}$, the zinc scale has expanded, so its $100\text{ cm}$ mark is actually farther than $100\text{ cm}$ from zero giving the true length of the glass rod at $30^\circ\text{C}$. Then contract the glass rod back to $0^\circ\text{C}$ using $\alpha_{\text{glass}}$.

Step 1: Find the true length of the glass rod at $30^\circ\text{C}$.

At $30^\circ\text{C}$, the distance between two markings on the zinc scale that were $100\text{ cm}$ apart at $0^\circ\text{C}$ has expanded to:

$$
l_{30} = 100\left(1 + \alpha_{\text{zinc}} \Delta\theta\right) = 100\left(1 + 26 \times 10^{-6} \times 30\right)
$$

$$
l_{30} = 100(1 + 0.00078) = 100.078\text{ cm}
$$

Thus, the true length of the glass rod at $30^\circ\text{C}$ is $100.078\text{ cm}$.

Step 2: Reduce the true length of the glass rod to $0^\circ\text{C}$.

Using $l_t = l_0(1 + \alpha_{\text{glass}} \Delta t)$, we have:

$$
l_0 = \frac{l_{30}}{1 + \alpha_{\text{glass}} \Delta t} = \frac{100.078}{1 + 8 \times 10^{-6} \times 30}
$$

$$
l_0 = \frac{100.078}{1.00024} \approx 100.054\text{ cm}
$$

The true length of the glass rod at $0^\circ\text{C}$ is $100.054\text{ cm}$.

---

### Example 3: Compressive Strain of a Constrained Steel Rod

A steel rod is clamped at its two ends and rests on a fixed horizontal base. The rod is at its natural length at $20^\circ\text{C}$. Find the longitudinal strain developed in the rod if the temperature rises to $50^\circ\text{C}$. ($\alpha_{\text{steel}} = 1.2 \times 10^{-5}\ ^\circ\text{C}^{-1}$.)

**Idea / Strategy:** Because both ends are clamped, the rod cannot expand when heated. Its thermal strain magnitude is simply $\alpha \Delta\theta$, and because it is prevented from expanding, the strain is compressive.

Step 1: Find the temperature change.

$$
\Delta\theta = 50^\circ\text{C} - 20^\circ\text{C} = 30^\circ\text{C}
$$

Step 2: Compute the longitudinal strain.

$$
\text{Strain} = \frac{\Delta L}{L_0} = \alpha \Delta\theta
$$

$$
\text{Strain} = 1.2 \times 10^{-5} \times 30 = 3.6 \times 10^{-4}
$$

Because the constrained final length is smaller than the rod's natural length at $50^\circ\text{C}$, this is a **compressive strain** of $3.6 \times 10^{-4}$.

---

### Example 4: Interface Shift of Two Rods Between Rigid Ends

Two rods of equal cross-sectional area $A$ are joined end-to-end and fixed between two rigid walls. Rod 1 has parameters $(\alpha_1, L_1, Y_1)$ and rod 2 has parameters $(\alpha_2, L_2, Y_2)$. When the temperature of the system is increased by $\Delta T$, find the shift $x$ in the interface of the two rods.

**Idea / Strategy:** Assume the interface shifts by $x$ toward rod 2, write the net compression $\Delta L$ of each rod, and equate the compressive forces $F_1 = F_2$ at the interface.

Step 1: Express the net compression of each rod.

$$
\Delta L_1 = L_1 \alpha_1 \Delta T - x
$$

$$
\Delta L_2 = L_2 \alpha_2 \Delta T + x
$$

Step 2: Write the elastic force in each rod using $F = \frac{Y A \Delta L}{L}$ and apply $F_1 = F_2$.

$$
\frac{Y_1 A(L_1 \alpha_1 \Delta T - x)}{L_1} = \frac{Y_2 A(L_2 \alpha_2 \Delta T + x)}{L_2}
$$

Step 3: Solve for $x$.

Canceling $A$ and expanding both sides:

$$
Y_1 \alpha_1 \Delta T - \frac{Y_1}{L_1}x = Y_2 \alpha_2 \Delta T + \frac{Y_2}{L_2}x
$$

$$
x\left(\frac{Y_1}{L_1} + \frac{Y_2}{L_2}\right) = (Y_1 \alpha_1 - Y_2 \alpha_2)\Delta T
$$

$$
x = \frac{(Y_1 \alpha_1 - Y_2 \alpha_2)\Delta T}{\frac{Y_1}{L_1} + \frac{Y_2}{L_2}} = \frac{Y_1 L_1 L_2 \alpha_1 \Delta T - Y_2 L_2 L_1 \alpha_2 \Delta T}{Y_1 L_2 + Y_2 L_1}
$$

If $Y_1 \alpha_1 > Y_2 \alpha_2$, $x > 0$, confirming the interface shifts toward rod 2.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| Pendulum time difference | $\Delta t = \frac{1}{2}\alpha \Delta\theta\, t$ | Time lost (if $\Delta\theta > 0$) or gained (if $\Delta\theta < 0$) in duration $t$; units in $\text{s}$ |
| Scale reading (scale expands only) | $\text{True length} = \text{Reading}\,[1 + \alpha_s(\theta - \theta_0)]$ | Corrects reading when scale is calibrated at $\theta_0$; units in $\text{m}$ or $\text{cm}$ |
| Measured value (both expand) | $MV = \ell_1[1 + (\alpha_0 - \alpha_s)(\theta_2 - \theta_1)]$ | Reading at $\theta_2$ when $\ell_1$ is actual length at $\theta_1$; units in $\text{m}$ or $\text{cm}$ |
| Thermal strain (constrained rod) | $\text{Strain} = \frac{\Delta L}{L_0} = \alpha \Delta T$ | Dimensionless ratio (compressive on heating, tensile on cooling) |
| Thermal force (constrained rod) | $F = Y A \alpha \Delta T$ | Force exerted on rigid walls; units in $\text{N}$ |
| Interface shift (two constrained rods) | $x = \frac{(Y_1 \alpha_1 - Y_2 \alpha_2)\Delta T}{\frac{Y_1}{L_1} + \frac{Y_2}{L_2}}$ | Shift of junction toward rod 2 on heating by $\Delta T$; units in $\text{m}$ |
| Bimetallic strip curvature | $\frac{R + d/2}{R - d/2} = \frac{1 + \alpha_1 \Delta\theta}{1 + \alpha_2 \Delta\theta}$ | Gives mean radius of curvature $R \approx \frac{d}{(\alpha_1 - \alpha_2)\Delta\theta}$; units in $\text{m}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing "clock goes slow" with "clock gains time":**
   - *Wrong:* When heated, $T'$ increases, so the clock reads a larger time.
   - *Right:* When heated, each swing takes longer ($T' > T$), so the clock completes fewer swings in a real day and **loses time** (runs **slow**).

2. **Thinking a rod with one free end develops thermal stress:**
   - *Wrong:* Applying $F = Y A \alpha \Delta T$ whenever a rod is heated, even if one end is free.
   - *Right:* A rod fixed at one end and free at the other expands freely, so its thermal strain and thermal stress are **zero**.

3. **Subtracting the wrong way when correcting a metallic scale:**
   - *Wrong:* Thinking that when a metal ruler expands on a hot day, the reading is larger than the true length.
   - *Right:* When the ruler expands ($\theta > \theta_0$), its markings spread apart, so the scale reading is **smaller** than the true length; multiply the reading by $[1 + \alpha_s(\theta - \theta_0)]$.

4. **Getting the bending direction of a bimetallic strip backward:**
   - *Wrong:* Assuming the metal with the larger $\alpha$ bends toward the inside when heated.
   - *Right:* The metal with the larger $\alpha$ (brass) expands more on heating, so it must lie on the **outer** arc (larger radius $R + d/2$), and it contracts more on cooling, moving to the **inner** arc.

---

## Quick Check (Try It Yourself)

1. A pendulum clock with a steel rod ($\alpha = 12 \times 10^{-6}\ ^\circ\text{C}^{-1}$) keeps correct time at $15^\circ\text{C}$. How much time does it lose or gain at the end of $1\text{ week}$ when the temperature rises to $40^\circ\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

The temperature rise is $\Delta\theta = 40 - 15 = 25^\circ\text{C}$.

The time lost per second is:

$$\frac{\Delta t}{t} = \frac{1}{2}\alpha \Delta\theta = \frac{1}{2} \times (12 \times 10^{-6}) \times 25 = 150 \times 10^{-6}\text{ s/s}$$

In $1\text{ week}$ ($t = 7 \times 86400\text{ s}$):

$$\Delta t = 150 \times 10^{-6} \times 7 \times 86400 = 90.72\text{ s}$$

Since the temperature increased, the clock goes slow and **loses $90.72\text{ s}$**.

</details>

2. A brass scale correctly calibrated at $15^\circ\text{C}$ ($\alpha = 2.0 \times 10^{-5}\ ^\circ\text{C}^{-1}$) is used to measure a length at $35^\circ\text{C}$. If the scale gives a reading of $75\text{ cm}$, what is the true length?

<details>
<summary>Show Answer & Explanation</summary>

Using $\text{True length} = \text{Scale reading}\,[1 + \alpha_s(\theta - \theta_0)]$:

$$L_{\text{true}} = 75 \left[1 + 2.0 \times 10^{-5} \times (35 - 15)\right] = 75(1 + 0.0004) = 75.03\text{ cm}$$

</details>

3. A metal rod of length $L_0$ is fixed rigidly at one end and completely free at the other end. If its temperature is increased by $\Delta\theta$, what is the thermal strain produced in the rod?

<details>
<summary>Show Answer & Explanation</summary>

The thermal strain is **zero**. Because the other end is free, the rod expands unimpeded to its natural length $L_0(1 + \alpha \Delta\theta)$, so no internal stress or strain develops.

</details>

