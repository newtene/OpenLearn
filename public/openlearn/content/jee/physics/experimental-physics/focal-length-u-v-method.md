## Introduction

When you hold a magnifying glass up to a sunny window, you can focus the sunlight onto a piece of paper to form a tiny, bright spot. The distance from the lens to that sharp spot is its focal length. In a physics laboratory, however, we cannot always rely on distant objects or rough ruler estimates we need a precise, repeatable method to measure the focal length of both concave mirrors and convex lenses.

The **u-v method** on an optical bench solves this problem by measuring pairs of object distances ($u$) and image distances ($v$) for real images. Before starting this lesson, you should be familiar with the basic sign convention for spherical mirrors and thin lenses, the mirror and lens formulas, and the difference between systematic and random errors.

---

## Optical Bench u-v Method: Concave Mirror and Convex Lens

An **optical bench** is a long, rigid horizontal track with an engraved millimeter/centimeter scale and movable vertical uprights that hold optical components and pins.

### Concave Mirror vs. Convex Lens on the Optical Bench

To measure focal length using the $u$-$v$ method, the convex lens or concave mirror is mounted on a holder on the central upright, and its position is read from the index mark on the scale at the bottom of the holder.

![Diagram of a concave mirror showing principal axis, pole, focus, and reflection of rays](assets/concave-mirror-diagram.webp)
*Figure: Basic geometry of a concave mirror showing the pole, focal point, and reflected rays.*

- **Object placement:** A bright object (such as a filament lamp) or a sharp object pin is placed at a fixed distance $u$ in front of the lens or mirror.
- **Locating the image (screen method):** For real images formed by a convex lens, a white screen is moved behind the lens until a sharp, clear image is obtained, giving the image distance $v$.
- **Locating the image (parallax method):** For a concave mirror (or a convex lens using pins), the image position $v$ is determined by placing a sharp pin (the image needle) on the optical bench and adjusting it until there is zero parallax between the object pin's image and the image pin.

### Workflow of the Optical Bench u-v Experiment

```mermaid
flowchart TD
    A[Estimate rough focal length using a distant object] --> B[Level optical bench and align lens/mirror and pin tips to same height]
    B --> C[Measure Index Error using a needle of known length]
    C --> D[Place object beyond 2F and locate real inverted image]
    D --> E[Remove tip-to-tip parallax between image and image needle]
    E --> F[Record positions on scale and repeat for 5 observations]
    F --> G[Apply index correction and calculate focal length graphically]
```

---

## Understanding and Removing Parallax

Suppose two upright objects $O_1$ (nearer) and $O_2$ (farther) lie along your exact line of sight. Because the nearer object blocks the farther one, their images overlap on your retina, making it impossible to tell which object is closer or whether they are at the same spot.

![Diagram illustrating parallax as the apparent shift of a foreground object against a background when viewed from two positions](assets/parallax-example-svg.webp)
*Figure: Apparent shift (parallax) of an object when the observer's eye moves from one position to another.*

If you shift your eye sideways to a new position $E_1$ or $E_2$, the more distant object $O_2$ appears to move in the **opposite direction** to your eye's movement relative to the nearer object $O_1$. This apparent relative shift between two objects caused by moving the observer's eye sideways is called **parallax**.

When two objects are at the exact same position, parallax disappears completely. In the optical bench experiment, we place two upright pins $P_1$ and $P_2$ and shift our eye sideways. As the farther pin $P_1$ is moved toward $P_2$, the sideways shift shrinks until $P_1$ reaches position $P_1'$, where the tips of the two pins touch and coincide. At this point, there is **no parallax** between the tips meaning the real image and the locating pin are at the exact same location.

---

## Index Error (Bench Error) and Correction

On an optical bench, we want the **actual distance** between the tip of a needle and the pole (or vertex) of the mirror (or optical centre of the lens). In practice, however, we read the **observed distance** between the index marks on the uprights along the bench scale. Because the upright's index mark may not align perfectly with the needle tip or the mirror's pole, the observed distance often differs from the actual distance. This discrepancy is called the **Index Error** (or **Bench Error**).

To measure this systematic offset, a needle of known length is placed horizontally between the needle tip and the pole of the mirror or lens. Comparing the known length (actual distance) with the bench scale reading (observed distance) gives the error:

$$
\text{Index Error} = \text{Observed distance} - \text{Actual distance}
$$

$$
\text{Index Correction} = \text{Actual distance} - \text{Observed distance}
$$

Notice that the **Index Correction** is simply the negative of the Index Error. Whether positive or negative, the index correction is always added algebraically to the observed distance to obtain the true, corrected distance:

$$
\text{Corrected distance} = \text{Observed distance} + \text{Index Correction}
$$

---

## Error Analysis in the u-v Method

Every measurement on the optical bench is subject to both systematic and random errors.

### Eliminating Systematic Error

The primary **systematic error** in this experiment arises from an improper position of the object (or lens/mirror) on its holder. Because this offset has a fixed sign and magnitude, it can be eliminated by **reversing the holder** that is, rotating the holder by $180^\circ$ about the vertical axis taking the readings again, and averaging the two sets of measurements.

### Random Error Propagation

Random errors have an unknown sign and arise from the finite least count of the optical bench scale. For a lens or mirror, the focal length $f$ is related to $u$ and $v$ by $\frac{1}{f} = \frac{1}{v} - \frac{1}{u}$ (or $\frac{1}{f} = \frac{1}{v} + \frac{1}{u}$ for a mirror). Because $u$ and $v$ are not independent in the quotient $\frac{uv}{u+v}$, we cannot apply the simple quotient rule directly. Instead, we differentiate the reciprocal relation and take the worst-case sum of magnitudes:

$$
\frac{\delta f}{f^2} = \frac{\delta u}{u^2} + \frac{\delta v}{v^2}
$$

Here, $\delta u$ and $\delta v$ are the maximum random errors in $u$ and $v$. Since each distance is found by subtracting two bench readings (for example, $u = x_{\text{lens}} - x_{\text{object}}$), the absolute errors in the two position readings add up. If the optical bench has a least count of $1\text{ mm}$, the uncertainty in each position reading is $0.5\text{ mm}$, giving $\delta u = 0.5\text{ mm} + 0.5\text{ mm} = 1\text{ mm}$ (and similarly $\delta v = 1\text{ mm}$).

---

## Convex Lens Experiment: Apparatus and Procedure

### Objective and Apparatus

- **Objective:** To find the values of image distance $v$ for different values of object distance $u$ in the case of a convex lens, and to determine its focal length $f$.
- **Apparatus Required:** An optical bench with three uprights, one lens holder, two needles, and the given convex lens.
- **Formula Required:** The thin lens formula relating $u$, $v$, and $f$.

### Ray Diagram and Experimental Setup

When the object needle $AB$ is placed beyond $F$ (for example, beyond $2F$), the convex lens $L$ (with optical centre $O$) forms a real, inverted image $A'B'$ on the opposite side of the lens.

![Ray diagram of a convex lens forming a real, inverted image of an object placed beyond the focal point](assets/convex-lens-real-image-svg.webp)
*Figure: Formation of a real, inverted image by a convex lens when the object is placed beyond the focal point.*

### Step-by-Step Procedure

1. **Rough focal length:** Roughly determine the focal length of the convex lens by focusing a sharp, clear, and inverted image of a distant object onto a white paper, and measuring the distance between the lens and the paper using a meter scale.
2. **Level and align:** Level the optical bench. Mount the convex lens on the central upright and the two needles on the remaining two uprights. Adjust the heights so that the tips of both needles lie at the same vertical height as the centre of the lens.
3. **Distinguish the needles:** Designate one needle $AB$ as the object needle and the other needle $CD$ as the image needle. Mark the tip of one needle with a piece of chalk or attach a small paper flag to tell them apart easily.
4. **Locate the real image:** Shift the object needle $AB$ to a distance greater than $2f$ from the lens. Look from the other side of the lens along its principal axis near the end of the bench; an inverted, real image $A'B'$ will be visible. Adjust the position of the image needle $CD$ until the parallax between the image $A'B'$ and the needle $CD$ is completely removed (tip-to-tip).
5. **Record readings:** Note the positions of the lens, object needle, and image needle on the bench scale to find the observed values of $u$ and $v$.
6. **Take multiple observations:** Repeat steps 4 and 5 for **5 different positions** of the object by placing it both **beyond $2F$** and **between $F$ and $2F$**.

---

## Three Graphical Calculation Methods

Once you have corrected values of $u$ and $v$, you can determine the focal length $f$ using any of three standard graphical methods.

### Method I: $|u|$ vs. $|v|$ Rectangular Hyperbola

Plotting $|u|$ along the horizontal axis and $|v|$ along the vertical axis produces a **rectangular hyperbola**. If you draw a line from the origin $O$ at $45^\circ$ to the axes, it intersects the hyperbola at a point $Q$, where $|u| = |v| = 2f$ (labeled $(-2f, -2f)$ under the standard sign convention). Dropping perpendiculars $QP$ to the $u$-axis and $QR$ to the $v$-axis gives $OP = 2f$ and $OR = 2f$. Thus:

$$
f = \frac{QP}{2} = \frac{QR}{2}
$$

### Method II: $u$-$v$ Lines Intersection

On a coordinate grid with $u$ along the negative $x$-axis and $v$ along the positive $y$-axis, mark each observed pair $(u_1, 0)$ and $(0, v_1)$, $(u_2, 0)$ and $(0, v_2)$, and so on. Join each $u_i$ on the horizontal axis to its corresponding $v_i$ on the vertical axis with a straight line. All such lines intersect at a single common point $Q(-f, f)$. Dropping perpendiculars $QP$ to the $u$-axis and $QR$ to the $v$-axis gives:

$$
f = -QP = QR
$$

### Method III: $\frac{1}{v}$ vs. $\frac{1}{u}$ Straight Line

Because $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$, plotting $\frac{1}{v}$ (in $\text{cm}^{-1}$) on the vertical axis against $\frac{1}{u}$ (in $\text{cm}^{-1}$) on the horizontal axis yields a **straight line**. Extending this line to meet the axes gives an intercept $OA$ on the $\frac{1}{u}$-axis and an intercept $OB$ on the $\frac{1}{v}$-axis, each equal in magnitude to $\frac{1}{f}$. Therefore:

$$
f = \frac{1}{OA} = \frac{1}{OB}
$$

---

## Precautions and Sources of Error

Following proper lab discipline keeps both systematic and random errors small.

### Precautions

1. All the uprights should be strictly vertical.
2. The tips of the needles and the centre of the lens should be at the same vertical height.
3. The principal axis of the lens should be horizontal and parallel to the central line of the optical bench.
4. Parallax between the image and the image needle should be removed tip to tip.
5. The object needle should be placed at such a distance that only a real, inverted image is formed.

### Sources of Error

1. The uprights may not be perfectly vertical.
2. Parallax removal may not be completely perfect.

---

## Worked Examples

### Example 1: Index Error and Corrected Object/Image Distances

A student places a $15.0\text{ cm}$ needle horizontally between the tip of the object pin and the pole of a concave mirror. The bench scale reads $15.4\text{ cm}$ between their uprights. Later, during the experiment, the observed object distance is $u_{\text{obs}} = 30.0\text{ cm}$ and the observed image distance is $v_{\text{obs}} = 60.0\text{ cm}$ (assuming the same index error applies to the image pin). Find the index error, index correction, and corrected $u$ and $v$.

**Idea / Strategy:** Use the known needle length as the actual distance and the bench reading as the observed distance to find the index error and index correction, then add the index correction algebraically to the observed readings.

1. Identify the given values:
   - Actual distance = $15.0\text{ cm}$
   - Observed distance = $15.4\text{ cm}$
2. Calculate the Index Error:

$$
\text{Index Error} = \text{Observed distance} - \text{Actual distance} = 15.4\text{ cm} - 15.0\text{ cm} = +0.4\text{ cm}
$$

3. Calculate the Index Correction:

$$
\text{Index Correction} = \text{Actual distance} - \text{Observed distance} = 15.0\text{ cm} - 15.4\text{ cm} = -0.4\text{ cm}
$$

4. Apply the Index Correction algebraically to $u_{\text{obs}}$ and $v_{\text{obs}}$:

$$
u_{\text{corr}} = 30.0\text{ cm} + (-0.4\text{ cm}) = 29.6\text{ cm}
$$

$$
v_{\text{corr}} = 60.0\text{ cm} + (-0.4\text{ cm}) = 59.6\text{ cm}
$$

---

### Example 2: Calculating Focal Length and Random Error

In a convex lens experiment on an optical bench with a least count of $1\text{ mm}$, the position of the object needle is $10.0\text{ cm}$, the lens is at $40.0\text{ cm}$, and the image needle is at $100.0\text{ cm}$. Calculate the focal length $f$ and the maximum random error $\delta f$ in $f$.

**Idea / Strategy:** First compute $|u|$ and $|v|$ by subtracting the upright positions, and find $\delta u$ and $\delta v$ from the bench least count. Then compute $f$ using the thin lens formula and $\delta f$ using the random error propagation formula.

1. Calculate $|u|$ and $|v|$:

$$
|u| = 40.0\text{ cm} - 10.0\text{ cm} = 30.0\text{ cm}
$$

$$
|v| = 100.0\text{ cm} - 40.0\text{ cm} = 60.0\text{ cm}
$$

2. Find $\delta u$ and $\delta v$:
   Since the least count is $1\text{ mm} = 0.1\text{ cm}$, the error in each position reading is $0.5\text{ mm} = 0.05\text{ cm}$. Because $u$ and $v$ are differences of two positions, their errors add:

$$
\delta u = 0.05\text{ cm} + 0.05\text{ cm} = 0.1\text{ cm}
$$

$$
\delta v = 0.05\text{ cm} + 0.05\text{ cm} = 0.1\text{ cm}
$$

3. Compute the focal length $f$:

$$
\frac{1}{f} = \frac{1}{|v|} + \frac{1}{|u|} = \frac{1}{60.0} + \frac{1}{30.0} = \frac{1 + 2}{60.0} = \frac{3}{60.0} = \frac{1}{20.0}
$$

$$
f = 20.0\text{ cm}
$$

4. Compute the random error $\delta f$:

$$
\frac{\delta f}{f^2} = \frac{\delta u}{u^2} + \frac{\delta v}{v^2}
$$

$$
\frac{\delta f}{(20.0)^2} = \frac{0.1}{(30.0)^2} + \frac{0.1}{(60.0)^2} = \frac{0.1}{900} + \frac{0.1}{3600} = \frac{0.4 + 0.1}{3600} = \frac{0.5}{3600}
$$

$$
\delta f = 400 \times \frac{0.5}{3600} = \frac{200}{3600} \approx 0.056\text{ cm}
$$

Thus, $f = 20.00 \pm 0.06\text{ cm}$.

---

### Example 3: Graphical Focal Length and Systematic Error Elimination

A student plots a graph of $\frac{1}{v}$ versus $\frac{1}{u}$ (Method III) for a convex lens and finds that the best-fit straight line cuts the $\frac{1}{v}$-axis at $OB = 0.050\text{ cm}^{-1}$ and the $\frac{1}{u}$-axis at $OA = 0.050\text{ cm}^{-1}$. Before finalizing, the student notices the lens holder was slightly tilted, causing a systematic offset of $+0.2\text{ cm}$ in $u$ when facing one way. Explain how to eliminate this systematic error and find $f$ from the graph.

**Idea / Strategy:** Reversing the holder by $180^\circ$ cancels the holder-position systematic error upon averaging, and Method III gives $f$ as the reciprocal of either axis intercept.

1. **Eliminating the systematic error:** Rotate the lens holder by $180^\circ$ about its vertical axis, repeat the $u$ and $v$ measurements for the same setup, and take the average of the two sets of readings before plotting the graph.
2. **Calculating $f$ from Method III:** Using the intercepts from the $\frac{1}{v}$ vs. $\frac{1}{u}$ straight-line graph:

$$
f = \frac{1}{OA} = \frac{1}{0.050\text{ cm}^{-1}} = 20.0\text{ cm}
$$

Similarly, from the other intercept:

$$
f = \frac{1}{OB} = \frac{1}{0.050\text{ cm}^{-1}} = 20.0\text{ cm}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Index Error | $\text{Observed distance} - \text{Actual distance}$ | Difference between bench scale reading and true tip-to-pole distance ($\text{cm}$) |
| Index Correction | $\text{Actual distance} - \text{Observed distance}$ | Added algebraically to observed distance to get corrected distance ($\text{cm}$) |
| Random Error in $f$ | $\frac{\delta f}{f^2} = \frac{\delta u}{u^2} + \frac{\delta v}{v^2}$ | Worst-case uncertainty in focal length ($\delta u, \delta v, \delta f, u, v, f$ in $\text{cm}$) |
| Method I ($|u|$ vs. $|v|$) | $f = \frac{QP}{2}$ | Focal length from $45^\circ$ intersection $Q$ on hyperbola ($\text{cm}$) |
| Method II ($u$-$v$ lines) | $f = -QP = QR$ | Focal length from common intersection $Q(-f, f)$ of $u$-$v$ lines ($\text{cm}$) |
| Method III ($\frac{1}{v}$ vs. $\frac{1}{u}$) | $f = \frac{1}{OA} = \frac{1}{OB}$ | Focal length from reciprocal of axis intercepts $OA, OB$ ($\text{cm}$) |

---

## Common Mistakes and JEE Traps

1. **Subtracting Index Correction instead of adding it:**
   - **Wrong:** Subtracting a negative index correction from the observed distance.
   - **Right:** Index correction (whether positive or negative) is **always added algebraically** to the observed distance. (It is the *Index Error* that is subtracted.)

2. **Taking $\delta u = 0.5\text{ mm}$ instead of $1\text{ mm}$ when least count is $1\text{ mm}$:**
   - **Wrong:** Using half the least count for $\delta u$.
   - **Right:** Because $u$ is obtained by subtracting two scale positions (object and lens), each having an error of $0.5\text{ mm}$, the errors add in subtraction to give $\delta u = 0.5\text{ mm} + 0.5\text{ mm} = 1\text{ mm}$.

3. **Using the quotient rule on $f = \frac{uv}{u+v}$:**
   - **Wrong:** Writing $\frac{\delta f}{f} = \frac{\delta u}{u} + \frac{\delta v}{v} + \frac{\delta(u+v)}{u+v}$.
   - **Right:** The numerator and denominator are not independent; differentiate $\frac{1}{f} = \frac{1}{u} + \frac{1}{v}$ to get $\frac{\delta f}{f^2} = \frac{\delta u}{u^2} + \frac{\delta v}{v^2}$.

4. **Placing the object inside $F$ during the convex lens $u$-$v$ experiment:**
   - **Wrong:** Placing the object needle closer than $f$ to the lens.
   - **Right:** The object needle must be placed beyond $F$ (specifically beyond $2F$ and between $F$ and $2F$) so that a **real, inverted image** is formed and can be located with the image needle.

---

## Quick Check (Try It Yourself)

1. In an optical bench experiment, the observed distance between the needle tip and the mirror pole is $19.6\text{ cm}$, while the actual distance measured with a standard needle is $20.0\text{ cm}$. What is the index correction, and what is the corrected value of an observed reading of $35.2\text{ cm}$?

<details>
<summary>Show Answer & Explanation</summary>

The index correction is $+0.4\text{ cm}$, and the corrected reading is $35.6\text{ cm}$.

$$\text{Index Correction} = \text{Actual} - \text{Observed} = 20.0\text{ cm} - 19.6\text{ cm} = +0.4\text{ cm}$$

$$\text{Corrected reading} = 35.2\text{ cm} + (+0.4\text{ cm}) = 35.6\text{ cm}$$

</details>

2. In Method II ($u$-$v$ lines), all lines joining $(u_i, 0)$ to $(0, v_i)$ intersect at $(-15\text{ cm}, 15\text{ cm})$. What is the focal length of the convex lens?

<details>
<summary>Show Answer & Explanation</summary>

The focal length is $15\text{ cm}$.

In Method II, the common point of intersection is $Q(-f, f)$, and $f = -QP = QR$. Comparing $(-15\text{ cm}, 15\text{ cm})$ with $(-f, f)$ gives $f = 15\text{ cm}$.

</details>

3. When you move your eye to the right while checking for parallax between an image and an image needle, the image appears to shift to the left relative to the needle. Which one is farther from your eye the image or the needle?

<details>
<summary>Show Answer & Explanation</summary>

The **image** is farther from your eye than the needle.

When the observer's eye is displaced sideways, the more distant object apparently moves in the direction **opposite** to the eye's displacement relative to the nearer object. Since your eye moved right and the image moved left, the image is the more distant object.

</details>

