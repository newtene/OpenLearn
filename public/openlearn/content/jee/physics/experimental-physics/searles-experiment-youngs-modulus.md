## Introduction

When engineers design suspension bridges, elevator cables, or crane hoists, they need to know exactly how much a metal wire will stretch under a heavy load and whether it will snap back to its original length once the load is removed. That stiffness of a solid material under tension is measured by **Young's modulus ($Y$)**.

Think of stretching a thick rubber band versus a thin steel guitar string. Both pull back when you stretch them, yet the steel string requires a much larger force to produce even a tiny, barely visible extension. Because a metal wire stretches by fractions of a millimetre under laboratory weights, you cannot measure its extension accurately with an ordinary ruler. **Searle's apparatus** solves this problem by using a sensitive **spirit level** and a **micrometer screw** alongside a **reference wire** to detect tiny extensions cleanly.

Before starting this experiment, you should be comfortable with:
- Basic mechanics: force due to gravity ($F = Mg$)
- Geometry of a cylinder: cross-sectional area of a circular wire ($A = \pi r^2$)
- Reading a **screw gauge** (pitch, least count, and zero error)

---

## Objective and Apparatus

**Objective:** To determine Young's modulus of elasticity ($Y$) of the material of a given wire using Searle's apparatus.

To carry out the experiment, you need the following instruments:

| Apparatus | Role in the Experiment |
| :--- | :--- |
| **Searle's apparatus** | Holds the reference wire $A$ and experimental wire $B$ side by side from the same rigid support, connected by two frames carrying a spirit level and a micrometer screw. |
| **Metre scale** | Measures the initial length $L$ of the experimental wire. |
| **Screw gauge** | Measures the diameter $d$ of the wire accurately at multiple places to find the mean radius $r$. |
| **Slotted weights** | Applies known loads in regular $0.5\text{ kg}$ steps to stretch the experimental wire. |
| **Hanger** | Suspends the slotted weights from the experimental wire frame. |

---

## Theory and Formulas

### Stress, Strain, and Young's Modulus

Suppose an experimental wire of initial length $L$ and uniform circular cross-sectional area $A$ is stretched by a small amount $l$ (also written as $\Delta l$) when a force $F$ acts along its length.

![Stress-strain curve of a ductile material showing the linear elastic region where Young's modulus is the slope.](content/jee/physics/mechanical-properties-of-solids/assets/stress-strain-ductile.webp)
*Figure: Stress-strain curve of a ductile material: Young's modulus is the slope of the initial linear elastic region.*

First, we measure how concentrated the pulling force is over the wire's cross-section. This quantity is called **stress**:

$$
\text{Stress} = \frac{F}{A}
$$

Next, we measure how much the wire stretches relative to its original length, so that wires of different lengths can be compared fairly. This dimensionless ratio is called **strain**:

$$
\text{Strain} = \frac{l}{L}
$$

Within the elastic limit, the ratio of stress to strain is a constant characteristic of the wire's material, called **Young's modulus ($Y$)**:

$$
Y = \frac{\text{Stress}}{\text{Strain}} = \left(\frac{F}{A}\right) \times \left(\frac{L}{l}\right)
$$

In Searle's experiment, the stretching force is the weight of the suspended mass $M$, so $F = Mg$, and the cross-sectional area of a circular wire of radius $r$ is $A = \pi r^2$. Substituting these into the expression for $Y$ gives the working formula:

$$
Y = \frac{MgL}{\pi r^2 l}
$$

### Graphical Method ($\Delta l$ vs. $W$ Graph)

Instead of relying on a single load reading, we record the extension $\Delta l$ for several loads $W = Mg$ and plot $\Delta l$ (on the vertical axis) against $W$ (on the horizontal axis). The graph is a straight line passing through the origin. Its slope $\tan \theta$ is:

$$
\tan \theta = \frac{\Delta l}{W} = \frac{l}{Mg}
$$

Substituting $\frac{l}{Mg} = \tan \theta$ into our working formula gives:

$$
Y = \frac{L}{\pi r^2 \tan \theta}
$$

With known values of $L$, $r$, and the slope $\tan \theta$ from the graph, $Y$ is determined reliably across all observations.

---

## Measuring Wire Diameter with a Screw Gauge

Because the radius $r$ appears as $r^2$ in the denominator of $Y = \frac{MgL}{\pi r^2 l}$, even a small error in measuring the diameter causes twice as large a percentage error in $Y$. Therefore, we use a **screw gauge** (micrometer screw) rather than a vernier calliper.

### Pitch, Least Count, and Zero Error

A screw gauge has two scales:
1. **Main scale (pitch scale) $M$:** Graduated along the axis of the screw.
2. **Cap scale (head scale) $H$:** Marked around the edge of the circular screw head.

![Labeled diagram of a micrometer screw gauge showing anvil, spindle, sleeve, thimble, thimble scale, ratchet stop, and frame.](assets/micrometer-parts.webp)
*Figure: Parts of a micrometer screw gauge used to measure the wire diameter accurately.*

The **pitch** is the distance between two consecutive threads of the screw, which equals the linear distance moved by the screw in one complete rotation of the cap. For example, if $10$ rotations of the cap advance the screw by $5\text{ mm}$, then $\text{Pitch} = 0.5\text{ mm}$.

The **least count (LC)** is the distance moved when the cap is rotated by one circular division:

$$
\text{Least Count} = \frac{\text{Pitch}}{\text{Total number of divisions on the cap scale}}
$$

For a pitch of $0.5\text{ mm}$ and $100$ cap divisions, $\text{LC} = \frac{0.5\text{ mm}}{100} = 0.005\text{ mm}$.

The measured diameter (or thickness) is:

$$
d_{\text{observed}} = (n \times \text{Pitch}) + (f \times \text{Least Count})
$$

where $n$ is the main scale reading and $f$ is the cap scale reading.

Before measuring the wire, close the gap completely to check for **zero error**:
- If the zero of the cap scale coincides with the reference line of graduation, there is **no zero error**.
- If the zero of the cap scale lies **below** the reference line of graduation, the zero error is **positive**, and the correction is negative.
- If the zero of the cap scale lies **above** the reference line of graduation, the zero error is **negative**, and the correction is positive.

In all cases:

$$
d_{\text{corrected}} = d_{\text{observed}} - \text{Zero Error}
$$

### Ten-Place, Perpendicular Measurement ($P$-$Q$ and $R$-$S$)

A drawn metal wire may not be perfectly circular or uniform along its length. To average out any ovality or thickness variation, measure the diameter at about **10 different places** along the wire, and at each place measure along **two mutually perpendicular directions** ($P$-$Q$ and $R$-$S$). Average all 20 readings to find the mean diameter $d$, then compute the mean radius:

$$
r = \frac{d}{2}
$$

---

## Step-by-Step Procedure

```mermaid
flowchart TD
    A["1. Remove kinks & fatigue on wire B;<br/>keep reference wire A taut with weight W on H1"] --> B["2. Measure initial length L of wire B<br/>with a metre scale"]
    B --> C["3. Find screw gauge pitch, LC, zero error;<br/>measure diameter at 10 places (P-Q, R-S) for mean r"]
    C --> D["4. Check breaking stress;<br/>limit maximum load to <= 1/3 breaking stress"]
    D --> E["5. Find frame micrometer pitch & LC;<br/>centre spirit level bubble & take initial reading"]
    E --> F["6. Load in 0.5 kg steps;<br/>turn screw UPWARDS only to level bubble"]
    F --> G["7. Unload in 0.5 kg steps;<br/>turn screw DOWNWARDS in one direction only"]
    G --> H["8. Plot extension vs. load W;<br/>compute Y from slope or mean extension"]
```

### Preparing the Wires and Measuring $L$ and $r$

Attach weights to the hooks of both frames so that the reference wire $A$ and experimental wire $B$ become straight and free from kinks. Next, load and unload a $1\text{ kg}$ weight on the hanger of the experimental wire $B$ to remove elastic fatigue, and leave a constant dead weight $W$ on hook $H_1$ to keep the reference wire $A$ taut throughout the experiment.

Measure the initial length $L$ of the experimental wire $B$ using a metre scale from the point where it leaves the fixed upper support to the point where it is clamped in the lower frame. Then find the pitch and least count of the screw gauge and measure the wire's diameter at about 10 different places in two mutually perpendicular directions ($P$-$Q$ and $R$-$S$) to obtain the mean diameter and mean radius $r$.

### Setting the Maximum Load and Initial Micrometer Reading

Consult the table of constants for the breaking stress of the steel wire used. Ensure that the **maximum load** applied during the experiment does not exceed **one-third ($\frac{1}{3}$) of the breaking stress**, so the wire stays well within its elastic limit and does not deform permanently or snap.

Find the pitch and least count of the micrometer attached to Searle's frame. Adjust the micrometer screw until the air bubble in the spirit level sits exactly at the centre, and record this initial reading.

### Loading and Unloading Without Backlash Error

Gradually increase the load on the hanger of the experimental wire $B$ in regular steps of **$0.5\text{ kg}$**. After adding each weight, wait briefly for the wire to settle, bring the spirit level bubble back to the centre by turning the adjusting screw **upwards only**, and record the micrometer reading. Moving the screw in one direction only prevents **backlash error** (play between the screw threads and the nut). If you ever raise the screw too far, lower it well below the central position and then raise it slowly upwards to the exact centre.

Once the maximum permissible load is reached, unload the wire by removing the weights in the same $0.5\text{ kg}$ steps. At each step, level the bubble by moving the adjusting screw **downwards in one direction only** and record the reading. For any given load, the micrometer readings during loading and unloading should agree closely.

---

## Precautions and Sources of Error

### Key Precautions

- Support both the reference wire and the experimental wire from the **same rigid support**.
- Remove all kinks from the experimental wire before starting the experiment.
- Measure the wire diameter at several different places and along two mutually perpendicular directions at each place.
- Add and remove slotted weights gently, and wait before taking each observation.
- Increase and decrease the load in regular steps, never exceeding $\frac{1}{3}$ of the breaking stress.
- Always turn the micrometer screw in the same direction during final adjustment to avoid backlash error.

### Sources of Error

- **Non-uniform wire cross-section:** The experimental wire may not have a uniform cross-section throughout its length.
- **Non-standard slotted weights:** The slotted weights used may not have their exact marked masses.
- **Screw gauge issues:** The screw gauge may have friction or backlash error.

---

## Worked Examples

### Example 1: Finding Pitch, Least Count, and Mean Radius

A screw gauge advances by $5\text{ mm}$ when its cap is rotated through $10$ complete turns, and the circular cap has $100$ divisions. When its gap is closed, the zero of the cap scale lies $2$ divisions below the reference line. At one place on a wire, the main scale reads $1$ division ($0.5\text{ mm}$) and the cap scale reads $40$ divisions. Find the pitch, least count, corrected diameter, and radius at this place.

**Idea / Strategy:** Compute the pitch from the total distance divided by the number of rotations, divide the pitch by the cap divisions for the least count, determine the positive zero error, and subtract it from the observed reading.

$$
\text{Pitch} = \frac{5\text{ mm}}{10} = 0.5\text{ mm}
$$

$$
\text{Least Count} = \frac{0.5\text{ mm}}{100} = 0.005\text{ mm}
$$

Because the cap zero lies $2$ divisions **below** the reference line, the zero error is positive:

$$
\text{Zero Error} = +2 \times 0.005\text{ mm} = +0.010\text{ mm}
$$

Now compute the observed diameter:

$$
d_{\text{observed}} = (1 \times 0.5\text{ mm}) + (40 \times 0.005\text{ mm}) = 0.500\text{ mm} + 0.200\text{ mm} = 0.700\text{ mm}
$$

Subtract the zero error to get the corrected diameter and divide by $2$ for the radius:

$$
d_{\text{corrected}} = 0.700\text{ mm} - 0.010\text{ mm} = 0.690\text{ mm}
$$

$$
r = \frac{0.690\text{ mm}}{2} = 0.345\text{ mm} = 3.45 \times 10^{-4}\text{ m}
$$

### Example 2: Calculating Young's Modulus from Searle's Experiment

In Searle's experiment, a steel wire of length $L = 2.2\text{ m}$ and mean radius $r = 0.5\text{ mm}$ is loaded with $M = 2.0\text{ kg}$, producing a mean extension of $l = 0.28\text{ mm}$. Calculate Young's modulus $Y$ of the steel wire. (Take $g = 9.8\text{ m/s}^2$ and $\pi = \frac{22}{7}$.)

**Idea / Strategy:** Convert all lengths ($r$ and $l$) into metres so every quantity is in SI units, then substitute directly into $Y = \frac{MgL}{\pi r^2 l}$.

Convert the radius and extension to metres:

$$
r = 0.5\text{ mm} = 5.0 \times 10^{-4}\text{ m}
$$

$$
l = 0.28\text{ mm} = 2.8 \times 10^{-4}\text{ m}
$$

Substitute all values into the Young's modulus formula:

$$
Y = \frac{MgL}{\pi r^2 l} = \frac{2.0 \times 9.8 \times 2.2}{\frac{22}{7} \times (5.0 \times 10^{-4})^2 \times (2.8 \times 10^{-4})}
$$

Simplify the numerator and denominator separately:

$$
\text{Numerator} = 2.0 \times 9.8 \times 2.2 = 43.12\text{ N m}
$$

$$
\text{Denominator} = \frac{22}{7} \times 25 \times 10^{-8} \times 2.8 \times 10^{-4} = 22 \times 25 \times 0.4 \times 10^{-12} = 2.2 \times 10^{-10}\text{ m}^3
$$

Divide to obtain $Y$:

$$
Y = \frac{43.12}{2.2 \times 10^{-10}} = 1.96 \times 10^{11}\text{ N/m}^2
$$

### Example 3: Maximum Permissible Load and Percentage Error in $Y$

A steel wire of mean radius $r = 0.7\text{ mm}$ and length $L = 200.0\text{ cm}$ has a breaking stress of $7.5 \times 10^8\text{ N/m}^2$.
(a) Find the maximum permissible mass that can be suspended on the hanger. (Take $g = 10\text{ m/s}^2$, $\pi = \frac{22}{7}$.)
(b) If $L$ is measured with a metre scale of least count $0.1\text{ cm}$, diameter $d = 1.00\text{ mm}$ with least count $0.01\text{ mm}$, extension $l = 0.50\text{ mm}$ with least count $0.01\text{ mm}$, and $M$ is exact, find the maximum percentage error in $Y$.

**Idea / Strategy:** For part (a), enforce the safety limit $\sigma_{\max} = \frac{1}{3}\sigma_{\text{breaking}}$ and multiply by the cross-sectional area $A = \pi r^2$. For part (b), apply the fractional error propagation rule to $Y = \frac{MgL}{\pi r^2 l}$.

**Part (a):** Calculate the cross-sectional area and the maximum permissible stress:

$$
A = \pi r^2 = \frac{22}{7} \times (7 \times 10^{-4}\text{ m})^2 = 1.54 \times 10^{-6}\text{ m}^2
$$

$$
\sigma_{\max} = \frac{1}{3} \times 7.5 \times 10^8\text{ N/m}^2 = 2.5 \times 10^8\text{ N/m}^2
$$

Find the maximum permissible force and mass:

$$
F_{\max} = \sigma_{\max} \times A = (2.5 \times 10^8) \times (1.54 \times 10^{-6}) = 385\text{ N}
$$

$$
M_{\max} = \frac{F_{\max}}{g} = \frac{385}{10} = 38.5\text{ kg}
$$

**Part (b):** From $Y = \frac{MgL}{\pi r^2 l}$, the maximum fractional error is:

$$
\frac{\Delta Y}{Y} = \frac{\Delta M}{M} + \frac{\Delta L}{L} + 2\frac{\Delta r}{r} + \frac{\Delta l}{l}
$$

Since $\frac{\Delta r}{r} = \frac{\Delta d}{d}$ and $\Delta M = 0$:

$$
\frac{\Delta L}{L} \times 100\% = \frac{0.1}{200.0} \times 100\% = 0.05\%
$$

$$
2\frac{\Delta r}{r} \times 100\% = 2 \times \frac{0.01}{1.00} \times 100\% = 2.00\%
$$

$$
\frac{\Delta l}{l} \times 100\% = \frac{0.01}{0.50} \times 100\% = 2.00\%
$$

Adding all contributions gives the maximum percentage error in $Y$:

$$
\frac{\Delta Y}{Y} \times 100\% = 0.05\% + 2.00\% + 2.00\% = 4.05\%
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Stress** | $\text{Stress} = \frac{F}{A} = \frac{Mg}{\pi r^2}$ | Restoring force per unit cross-sectional area ($\text{N/m}^2$ or $\text{Pa}$) |
| **Strain** | $\text{Strain} = \frac{l}{L}$ | Fractional change in length (dimensionless) |
| **Young's Modulus** | $Y = \frac{MgL}{\pi r^2 l}$ | Material stiffness within elastic limit ($\text{N/m}^2$) |
| **Graphical Formula** | $Y = \frac{L}{\pi r^2 \tan \theta}$ | Where $\tan \theta = \frac{\Delta l}{W}$ is the slope of the $\Delta l$ vs. $W$ line ($\text{N/m}^2$) |
| **Screw Gauge Least Count** | $\text{LC} = \frac{\text{Pitch}}{\text{Cap divisions}}$ | Smallest measurable length on the screw gauge ($\text{mm}$ or $\text{cm}$) |
| **Maximum Safe Load** | $F_{\max} \le \frac{1}{3} \sigma_{\text{breaking}} \times \pi r^2$ | Upper load limit to stay within the elastic region ($\text{N}$) |
| **Fractional Error in $Y$** | $\frac{\Delta Y}{Y} = \frac{\Delta M}{M} + \frac{\Delta L}{L} + 2\frac{\Delta r}{r} + \frac{\Delta l}{l}$ | Propagation of measurement errors into $Y$ (dimensionless) |

---

## Common Mistakes and JEE Traps

1. **Turning the micrometer screw back and forth while levelling:**
   - **Wrong:** Raising the screw past the spirit level's centre and turning it slightly downwards to bring the bubble back.
   - **Right:** Moving the screw in **one direction only** upwards during loading and downwards during unloading. If you overshoot while loading, lower it well below the centre and raise it slowly upwards again to eliminate **backlash error**.

2. **Forgetting the factor of $2$ in the radius error:**
   - **Wrong:** Writing $\frac{\Delta Y}{Y} = \frac{\Delta L}{L} + \frac{\Delta r}{r} + \frac{\Delta l}{l}$.
   - **Right:** Because $r$ is squared in $Y = \frac{MgL}{\pi r^2 l}$, its fractional error is doubled: $\frac{\Delta Y}{Y} = \frac{\Delta M}{M} + \frac{\Delta L}{L} + 2\frac{\Delta r}{r} + \frac{\Delta l}{l}$.

3. **Mixing up positive and negative zero error signs:**
   - **Wrong:** Adding a positive zero error to the observed screw gauge reading.
   - **Right:** Always **subtract** the zero error with its sign: $d_{\text{corrected}} = d_{\text{observed}} - \text{Zero Error}$. If the cap zero is below the reference line, the zero error is positive and the correction is negative.

4. **Using diameter instead of radius in $A = \pi r^2$:**
   - **Wrong:** Plugging the screw gauge reading $d$ directly as $r$ into $Y = \frac{MgL}{\pi r^2 l}$ (which makes $Y$ four times too small).
   - **Right:** Divide the mean corrected diameter by $2$ first ($r = d/2$), or use $A = \frac{\pi d^2}{4}$.

---

## Quick Check (Try It Yourself)

1. Why must the micrometer adjusting screw be turned upwards only during loading and downwards only during unloading in Searle's experiment?

<details>
<summary>Show Answer & Explanation</summary>

Turning the screw in one direction only avoids **backlash error** caused by play between the screw threads and the nut. During loading, if the screw is accidentally raised too far, you must lower it below the central position and then raise it slowly upwards again.

</details>

2. A screw gauge moves $2.5\text{ mm}$ in $5$ complete rotations of its cap, and the cap scale has $100$ divisions. Calculate its pitch and least count.

<details>
<summary>Show Answer & Explanation</summary>

The pitch is the distance moved in one complete rotation:

$$
\text{Pitch} = \frac{2.5\text{ mm}}{5} = 0.5\text{ mm}
$$

The least count is the pitch divided by the total cap divisions:

$$
\text{LC} = \frac{0.5\text{ mm}}{100} = 0.005\text{ mm}
$$

</details>

3. Why is the diameter of the experimental wire measured at 10 different places and along two mutually perpendicular directions ($P$-$Q$ and $R$-$S$) at each place?

<details>
<summary>Show Answer & Explanation</summary>

The experimental wire may not have a perfectly uniform or circular cross-section along its length. Measuring at 10 different places in two mutually perpendicular directions ($P$-$Q$ and $R$-$S$) averages out local thickness variations and ovality to give an accurate mean radius $r$, which is critical because $r$ appears as $r^2$ in $Y = \frac{MgL}{\pi r^2 l}$.

</details>

