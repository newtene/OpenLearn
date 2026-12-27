# Angles and Trigonometric Ratios

## Introduction

In physics, almost everything moves, tilts, or rotates from a pendulum swinging through a small arc to a block sliding down an inclined ramp, or a force pulling at a slant. To describe how much something has turned or how a tilted quantity splits along horizontal and vertical directions, we need two foundational tools: a way to measure **angles** and a way to relate angles to the sides of a **right-angled triangle** using **trigonometric ratios**.

Think of opening a door. When the door is shut against the frame, it has turned by $0^\circ$. As you swing it open, the edge of the door sweeps out a larger and larger angle, and the direction you swing it (anticlockwise vs. clockwise) tells you which way it turned. Once you know that angle, trigonometry lets you calculate exact lengths and components like how far the door handle stands out from the wall without ever needing a ruler.

**Prerequisites:** Basic familiarity with circles (radius and circumference), right-angled triangles, and the Pythagorean theorem.

---

## Defining an Angle and Its Sign

Before measuring an angle, we need a clear geometric picture of how an angle is created.

![Diagram comparing clockwise negative rotation and counterclockwise positive rotation](assets/angle-sign-convention.webp)
*Figure: Sign convention for angles showing clockwise rotation as negative and anticlockwise rotation as positive.*

Imagine a ray $OP$ starting at a fixed initial position $OX$ and pivoting around the point $O$. As the revolving line $OP$ turns, the **angle** $\theta = \angle POX$ is defined as the amount of revolution that the revolving line makes with its initial position.

Why does direction matter? In physics, turning one way is the opposite of turning the other way (just like moving forward vs. backward). Therefore, we use a sign convention:

- **Positive angle ($+\theta$):** Traced when the revolving line $OP$ rotates in the **anticlockwise** direction from $OX$.
- **Negative angle ($-\theta$):** Traced when the revolving line $OP$ rotates in the **clockwise** direction from $OX$.

---

## Units of Angle: Degrees and Radians

There are two standard ways to measure the amount of revolution: the familiar **degree** system (used in geometry and everyday life) and the **radian** system (the natural SI unit used throughout physics).

### Degrees, Minutes, and Seconds

A complete quarter-turn called **1 right angle** is divided into $90$ equal parts called **degrees** ($^\circ$). For very fine measurements (such as in astronomy or optics), each degree is subdivided into $60$ **minutes** ($'$), and each minute is subdivided into $60$ **seconds** ($''$):

$$
1\text{ right angle} = 90^\circ
$$

$$
1^\circ = 60'
$$

$$
1' = 60''
$$

### The Radian: Measuring Angles with a Circle

Degrees are somewhat arbitrary why $90$ for a right angle instead of $100$? **Radians** solve this by defining an angle directly from the geometry of a circle.

![Circle diagram illustrating a radian angle where arc length is compared to radius](assets/radian-arc-radius.webp)
*Figure: Geometric definition of a radian showing the central angle subtended by a circular arc relative to the circle's radius.*

**One radian ($\text{rad}$)** is defined as the angle subtended at the centre of a circle by an arc whose length $s$ is equal to the radius $r$ of the circle.

In general, for any circular arc of length $s$ on a circle of radius $r$, the angle $\theta$ (in radians) subtended at the centre is the ratio of arc length to radius:

$$
\theta = \frac{s}{r}
$$

Notice that because both $s$ and $r$ are lengths, their units cancel out making an angle a **dimensionless quantity** even though it carries the supplementary unit $\text{rad}$.

### Converting Between Degrees and Radians

How do we connect degrees and radians? Consider a right angle. On a circle of radius $r$, a quarter-circle has arc length $s = \frac{1}{4}(2\pi r) = \frac{\pi r}{2}$. Plugging this into $\theta = \frac{s}{r}$ gives:

![Circular chart converting between degrees and radians across all four quadrants](assets/degree-radian-conversion.webp)
*Figure: Conversion chart mapping angles between degrees and radians around a full circle along with trigonometric function signs in each quadrant.*

$$
1\text{ right angle} = 90^\circ = \frac{\pi}{2}\text{ rad}
$$

Multiplying both sides by $2$, we get the fundamental bridge between the two systems:

$$
180^\circ = \pi\text{ rad}
$$

Dividing both sides by $\pi$ tells us the size of $1\text{ rad}$ in degrees:

$$
1\text{ rad} = \frac{180^\circ}{\pi} \approx 57.3^\circ
$$

From $180^\circ = \pi\text{ rad}$, we get two simple conversion rules:

- **Degree to radian:** Multiply the angle in degrees by $\frac{\pi}{180^\circ}$.
- **Radian to degree:** Multiply the angle in radians by $\frac{180^\circ}{\pi}$.

---

## Trigonometric Ratios (T-Ratios)

Now let us place our revolving line $OP$ on a coordinate plane. Let two fixed perpendicular lines $XOX'$ (the $X$-axis) and $YOY'$ (the $Y$-axis) intersect at right angles at the origin $O$. These axes divide the plane into four regions called **quadrants**:

![Right-angled triangle with hypotenuse, opposite, and adjacent sides labeled](assets/right-triangle-t-ratios.webp)
*Figure: Right-angled triangle illustrating the hypotenuse, opposite side, and adjacent side relative to an acute reference angle.*

- **I Quadrant:** $XOY$
- **II Quadrant:** $YOX'$
- **III Quadrant:** $X'OY'$
- **IV Quadrant:** $Y'OX$

Suppose the revolving line $OP$ traces out an acute angle $\theta$ in the first quadrant in the anticlockwise direction. From $P$, drop a perpendicular $PM$ onto the $X$-axis $OX$. This forms a right-angled triangle $\triangle OMP$ with the right angle at $M$:

- **Hypotenuse ($OP$):** The side opposite the $90^\circ$ angle.
- **Perpendicular / Opposite side ($MP$):** The side directly across from the angle $\theta$.
- **Base / Adjacent side ($OM$):** The side next to $\theta$ that forms the angle with the hypotenuse.

The ratios of the three sides of $\triangle OMP$ depend *only* on the angle $\theta$, not on how big or small the triangle is. There are six possible ratios, called **trigonometric ratios** (or **$T$-ratios**):

$$
\sin\theta = \frac{\text{Perpendicular}}{\text{Hypotenuse}} = \frac{MP}{OP} \qquad \cos\theta = \frac{\text{Base}}{\text{Hypotenuse}} = \frac{OM}{OP}
$$

$$
\tan\theta = \frac{\text{Perpendicular}}{\text{Base}} = \frac{MP}{OM} \qquad \cot\theta = \frac{\text{Base}}{\text{Perpendicular}} = \frac{OM}{MP}
$$

$$
\sec\theta = \frac{\text{Hypotenuse}}{\text{Base}} = \frac{OP}{OM} \qquad \text{cosec}\,\theta = \frac{\text{Hypotenuse}}{\text{Perpendicular}} = \frac{OP}{MP}
$$

### Reciprocal Relations

Comparing the fractions above shows that three of the $T$-ratios are simply flipped (reciprocal) versions of the other three:

$$
\text{cosec}\,\theta = \frac{1}{\sin\theta}, \qquad \sec\theta = \frac{1}{\cos\theta}, \qquad \cot\theta = \frac{1}{\tan\theta}
$$

### Pythagorean Identities

Because $\triangle OMP$ is a right-angled triangle, the Pythagorean theorem gives:

$$
MP^2 + OM^2 = OP^2
$$

We can derive three core identities directly from this single equation:

1. **Divide every term by $OP^2$:**

$$
\left(\frac{MP}{OP}\right)^2 + \left(\frac{OM}{OP}\right)^2 = 1 \implies \sin^2\theta + \cos^2\theta = 1
$$

2. **Divide every term by $OM^2$:**

$$
\left(\frac{MP}{OM}\right)^2 + 1 = \left(\frac{OP}{OM}\right)^2 \implies 1 + \tan^2\theta = \sec^2\theta
$$

3. **Divide every term by $MP^2$:**

$$
1 + \left(\frac{OM}{MP}\right)^2 = \left(\frac{OP}{MP}\right)^2 \implies 1 + \cot^2\theta = \text{cosec}^2\theta
$$

---

## Standard Angles from $0^\circ$ to $180^\circ$

In physics problems, certain angles appear repeatedly. Memorizing the values of $\sin\theta$, $\cos\theta$, and $\tan\theta$ for these standard angles from $0^\circ$ up to $180^\circ$ saves enormous time. Notice how $\sin\theta$ stays positive from $0^\circ$ to $180^\circ$ (symmetric around $90^\circ$), while $\cos\theta$ and $\tan\theta$ become negative for obtuse angles ($90^\circ < \theta \le 180^\circ$).

![Unit circle showing standard angles in degrees and radians with cosine and sine coordinates](content/jee/mathematics/indefinite-integration/assets/unit-circle-angles.webp)
*Figure: Unit circle displaying common angles in degrees and radians alongside their corresponding cosine and sine coordinate values.*

| Angle ($\theta$) | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sin\theta$ | $0$ | $\frac{1}{2}$ | $\frac{1}{\sqrt{2}}$ | $\frac{\sqrt{3}}{2}$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{\sqrt{2}}$ | $\frac{1}{2}$ | $0$ |
| $\cos\theta$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{\sqrt{2}}$ | $\frac{1}{2}$ | $0$ | $-\frac{1}{2}$ | $-\frac{1}{\sqrt{2}}$ | $-\frac{\sqrt{3}}{2}$ | $-1$ |
| $\tan\theta$ | $0$ | $\frac{1}{\sqrt{3}}$ | $1$ | $\sqrt{3}$ | Not defined | $-\sqrt{3}$ | $-1$ | $-\frac{1}{\sqrt{3}}$ | $0$ |

---

## Worked Examples

### Example 1: Angle Subtended by a Circular Arc (Easy)

A circular arc of radius $6\text{ cm}$ has a length of $\pi\text{ cm}$. Find the angle subtended by it at the centre in radians and in degrees.

**Idea / Strategy:** Use the radian definition $\theta = \frac{s}{r}$ to find the angle in radians, then multiply by $\frac{180^\circ}{\pi}$ to convert to degrees.

**Solution:**
Given arc length $s = \pi\text{ cm}$ and radius $r = 6\text{ cm}$.

Step 1: Find the angle in radians.

$$
\theta = \frac{s}{r} = \frac{\pi\text{ cm}}{6\text{ cm}} = \frac{\pi}{6}\text{ rad}
$$

Step 2: Convert radians to degrees using $1\text{ rad} = \frac{180^\circ}{\pi}$.

$$
\theta = \frac{\pi}{6} \times \frac{180^\circ}{\pi} = 30^\circ
$$

**Answer:** $\frac{\pi}{6}\text{ rad}$ or $30^\circ$.

---

### Example 2: Angle Between Clock Hands at 4 O'Clock (Medium)

When a clock shows 4 o'clock, what angle do its minute and hour needles make? Express your answer in both degrees and radians.

**Idea / Strategy:** A full clock face is $360^\circ$ divided into $12$ equal hour marks, so each hour mark corresponds to $\frac{360^\circ}{12} = 30^\circ$. Count the hour divisions between the minute hand (at 12) and the hour hand (at 4).

**Solution:**
At 4 o'clock, the minute hand points at $12$ and the hour hand points at $4$. There are $4$ hour divisions between them.

Step 1: Calculate the angle in degrees.

$$
\theta = 4 \times 30^\circ = 120^\circ
$$

Step 2: Convert $120^\circ$ to radians by multiplying by $\frac{\pi}{180^\circ}$.

$$
\theta = 120^\circ \times \frac{\pi}{180^\circ} = \frac{2\pi}{3}\text{ rad}
$$

**Answer:** $120^\circ$ or $\frac{2\pi}{3}\text{ rad}$.

---

### Example 3: Finding All T-Ratios from One Ratio (Medium)

Given $\sin\theta = \frac{3}{5}$, find all the other $T$-ratios if $\theta$ lies in the first quadrant.

**Idea / Strategy:** Model $\theta$ in a right-angled triangle $\triangle OMP$ where $\sin\theta = \frac{MP}{OP} = \frac{3}{5}$. Use the Pythagorean theorem to find the base $OM$, then compute all remaining ratios.

**Solution:**
In right-angled $\triangle OMP$, let the perpendicular $MP = 3$ and the hypotenuse $OP = 5$.

Step 1: Find the base $OM$ using the Pythagorean theorem.

$$
OM = \sqrt{OP^2 - MP^2} = \sqrt{5^2 - 3^2} = \sqrt{25 - 9} = \sqrt{16} = 4
$$

Step 2: Compute the remaining five $T$-ratios (all positive in the first quadrant).

$$
\cos\theta = \frac{OM}{OP} = \frac{4}{5}, \qquad \tan\theta = \frac{MP}{OM} = \frac{3}{4}
$$

$$
\cot\theta = \frac{OM}{MP} = \frac{4}{3}, \qquad \sec\theta = \frac{OP}{OM} = \frac{5}{4}, \qquad \text{cosec}\,\theta = \frac{OP}{MP} = \frac{5}{3}
$$

---

### Example 4: Combining Rotations and Standard Angles (JEE Level)

A revolving line starts along $OX$, rotates **clockwise** by $\frac{\pi}{4}\text{ rad}$, and then rotates **anticlockwise** by $180^\circ$. Find the final angle $\theta$ in both degrees and radians, and determine $\sin\theta$, $\cos\theta$, and $\tan\theta$.

**Idea / Strategy:** Apply the sign convention carefully (clockwise is negative, anticlockwise is positive), convert all angles to degrees to combine them, and then read the $T$-ratios from the standard angle table.

**Solution:**
Step 1: Convert the clockwise rotation to degrees with a negative sign.

$$
\theta_1 = -\frac{\pi}{4}\text{ rad} = -\frac{\pi}{4} \times \frac{180^\circ}{\pi} = -45^\circ
$$

Step 2: Add the anticlockwise rotation $\theta_2 = +180^\circ$.

$$
\theta = \theta_1 + \theta_2 = -45^\circ + 180^\circ = 135^\circ
$$

Step 3: Convert the final angle to radians.

$$
\theta = 135^\circ \times \frac{\pi}{180^\circ} = \frac{3\pi}{4}\text{ rad}
$$

Step 4: Read the $T$-ratios for $135^\circ$ from the standard angle table.

$$
\sin 135^\circ = \frac{1}{\sqrt{2}}, \qquad \cos 135^\circ = -\frac{1}{\sqrt{2}}, \qquad \tan 135^\circ = -1
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Degree subdivisions | $1^\circ = 60'$, $1' = 60''$ | Minutes ($'$) and seconds ($''$) of arc |
| Radian definition | $\theta = \frac{s}{r}$ | $s$ = arc length, $r$ = radius; $\theta$ in $\text{rad}$ (dimensionless) |
| Degree–radian bridge | $90^\circ = \frac{\pi}{2}\text{ rad}$, $1\text{ rad} \approx 57.3^\circ$ | Multiply by $\frac{\pi}{180^\circ}$ ($^\circ \to \text{rad}$) or $\frac{180^\circ}{\pi}$ ($\text{rad} \to ^\circ$) |
| Primary $T$-ratios | $\sin\theta = \frac{MP}{OP}$, $\cos\theta = \frac{OM}{OP}$, $\tan\theta = \frac{MP}{OM}$ | $MP$ = perpendicular, $OM$ = base, $OP$ = hypotenuse |
| Reciprocal $T$-ratios | $\text{cosec}\,\theta = \frac{1}{\sin\theta}$, $\sec\theta = \frac{1}{\cos\theta}$, $\cot\theta = \frac{1}{\tan\theta}$ | Defined wherever the denominator is non-zero |
| Pythagorean identities | $\sin^2\theta + \cos^2\theta = 1$, $1 + \tan^2\theta = \sec^2\theta$, $1 + \cot^2\theta = \text{cosec}^2\theta$ | Valid for all $\theta$ where the ratios are defined |

---

## Common Mistakes and JEE Traps

1. **Swapping the Degree–Radian Conversion Factors**
   - **Wrong:** Multiplying $60^\circ$ by $\frac{180^\circ}{\pi}$ to get radians.
   - **Right:** To convert degrees to radians, multiply by $\frac{\pi}{180^\circ}$ so the degree symbol cancels out: $60^\circ \times \frac{\pi}{180^\circ} = \frac{\pi}{3}\text{ rad}$.

2. **Plugging Degrees into $\theta = \frac{s}{r}$**
   - **Wrong:** Saying an arc of radius $6\text{ cm}$ and angle $30^\circ$ has length $s = 6 \times 30 = 180\text{ cm}$.
   - **Right:** The formula $s = r\theta$ **only works when $\theta$ is in radians**. Convert $30^\circ = \frac{\pi}{6}\text{ rad}$ first, giving $s = 6 \times \frac{\pi}{6} = \pi\text{ cm}$.

3. **Forgetting Negative Signs for Obtuse Angles**
   - **Wrong:** Writing $\cos 120^\circ = \frac{1}{2}$ or $\tan 135^\circ = 1$.
   - **Right:** In the second quadrant ($90^\circ < \theta < 180^\circ$), $\cos\theta$ and $\tan\theta$ are negative: $\cos 120^\circ = -\frac{1}{2}$ and $\tan 135^\circ = -1$.

4. **Confusing Adjacent and Opposite Sides**
   - **Wrong:** Assuming the vertical side is always the perpendicular and the horizontal side is always the base.
   - **Right:** The **perpendicular** ($MP$) is always the side *opposite* the specific angle $\theta$ you are using, and the **base** ($OM$) is the side *adjacent* to $\theta$.

---

## Quick Check (Try It Yourself)

1. **Radian Conversion:** Convert $150^\circ$ into radians, and convert $\frac{5\pi}{4}\text{ rad}$ into degrees.

<details>
<summary>Show Answer & Explanation</summary>

To convert $150^\circ$ to radians, multiply by $\frac{\pi}{180^\circ}$:

$$
150^\circ \times \frac{\pi}{180^\circ} = \frac{5\pi}{6}\text{ rad}
$$

To convert $\frac{5\pi}{4}\text{ rad}$ to degrees, multiply by $\frac{180^\circ}{\pi}$:

$$
\frac{5\pi}{4} \times \frac{180^\circ}{\pi} = 5 \times 45^\circ = 225^\circ
$$

</details>

2. **Pythagorean Identity:** If $\tan\theta = \frac{5}{12}$ and $\theta$ lies in the first quadrant, find $\sec\theta$ and $\cos\theta$ without drawing a triangle.

<details>
<summary>Show Answer & Explanation</summary>

Use the identity $1 + \tan^2\theta = \sec^2\theta$:

$$
\sec^2\theta = 1 + \left(\frac{5}{12}\right)^2 = 1 + \frac{25}{144} = \frac{169}{144}
$$

Since $\theta$ is in the first quadrant, $\sec\theta > 0$:

$$
\sec\theta = \frac{13}{12}
$$

Using the reciprocal relation $\cos\theta = \frac{1}{\sec\theta}$:

$$
\cos\theta = \frac{12}{13}
$$

</details>

3. **Standard Angle Evaluation:** Evaluate $\sin 120^\circ \cos 150^\circ + \tan 135^\circ$.

<details>
<summary>Show Answer & Explanation</summary>

From the standard angle table: $\sin 120^\circ = \frac{\sqrt{3}}{2}$, $\cos 150^\circ = -\frac{\sqrt{3}}{2}$, and $\tan 135^\circ = -1$.

$$
\left(\frac{\sqrt{3}}{2}\right)\left(-\frac{\sqrt{3}}{2}\right) + (-1) = -\frac{3}{4} - 1 = -\frac{7}{4}
$$

</details>

