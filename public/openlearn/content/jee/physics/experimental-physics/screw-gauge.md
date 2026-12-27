## Introduction

Suppose you are trying to measure the thickness of a single sheet of paper or the diameter of a thin copper wire. A standard ruler marked in millimeters is far too coarse, and even Vernier callipers which measure accurately up to $0.01\text{ cm}$ ($0.1\text{ mm}$) cannot reliably resolve differences smaller than a tenth of a millimeter. For greater accuracy (better than $0.01\text{ cm}$), physics laboratories use **micrometer screw devices** such as the **screw gauge** and the **spherometer**.

You already know how a screw works from everyday life: when you twist a jar lid or a bolt through one complete turn, it advances or retreats by a tiny, fixed distance along its axis. A screw gauge harnesses this exact mechanical advantage. By spreading one tiny forward step across $50$ or $100$ divisions around a rotating circular cap, even a small fraction of a turn corresponds to a microscopic linear displacement.

Before starting this lesson, you should be comfortable converting between millimeters and centimeters ($1\text{ cm} = 10\text{ mm}$) and familiar with the general idea of **least count** (the smallest measurement an instrument can make reliably).

---

## Principle and Construction of a Screw Gauge

### Principle of a Micrometer Screw

A screw gauge consists of an accurately cut screw that moves inside a closely fitting fixed nut when turned axially. The core physical principle is simple: **the translational (linear) motion of the screw is directly proportional to the total rotation of the screw head**. Every complete rotation advances or retracts the screw by an identical distance, allowing rotational motion to be converted into ultra-fine linear measurement.

### Construction and Parts of a Screw Gauge

To turn a threaded screw into a practical measuring tool, the screw is mounted on a rigid frame with two scales one linear and one circular. The table below summarizes each part and its role:

![Labeled diagram of a micrometer screw gauge showing frame, anvil, spindle, sleeve, thimble, and ratchet stop](assets/micrometer-parts.webp)
*Figure: Main parts of a micrometer screw gauge: U-shaped frame, fixed anvil, movable spindle, sleeve (main scale), rotating thimble (circular scale), and ratchet stop.*

| Part | Label | Function |
| :--- | :--- | :--- |
| Frame | $E$ | U-shaped rigid metallic frame that holds the fixed stud and the nut at a constant separation. |
| Anvil (Fixed Stud) | $P$ | Flat, fixed end on one arm of the frame against which the object rests. |
| Spindle (Movable Stud) | $Q$ | Flat end of the screw that moves toward or away from $P$ to grip the object. |
| Screw | $S$ | Accurately cut threaded shaft that advances or retreats axially inside the fixed nut. |
| Sleeve (Nut) | $M$ | Stationary cylindrical barrel carrying the **main scale** (or **pitch scale**) along the screw axis, marked with a reference **line of graduation**. |
| Thimble (Cap-Scale) | $H$ | Rotating cylindrical cap carrying the **head scale** (or **circular scale**) round the edge of the screw head. |
| Ratchet | $R$ | End knob that slips once gentle contact is made, preventing over-tightening and deformation of the object. |

When measuring a **thin sheet** or a **wire**, the object is placed gently in the gap between the fixed stud $P$ and the movable spindle $Q$. Turning the ratchet $R$ advances the spindle until it touches the object lightly and the ratchet clicks, ensuring consistent pressure without crushing the sample.

---

## Constants of the Screw Gauge

Before taking any reading with a screw gauge, you must determine two fundamental instrument constants: its **pitch** and its **least count**.

### Pitch of the Screw

Think of pitch as the "step size" of one full turn. When you rotate the circular cap through one complete revolution, the screw moves forward or backward by a fixed distance equal to the spacing between adjacent threads.

![Diagram illustrating pitch as the axial distance between adjacent screw threads](assets/screw-pitch.webp)
*Figure: The pitch of a screw is the axial distance between two consecutive threads; for a single-start screw, this equals the translational distance moved in one complete rotation.*

The **pitch** of a screw gauge is defined as the distance between two consecutive threads of the screw, which equals the translational distance moved by the screw due to one complete rotation of the cap:

$$
\text{Pitch} = \frac{\text{Distance moved by the screw}}{\text{Number of complete rotations of the cap}}
$$

For example, if $10$ complete rotations of the cap move the screw by $5\text{ mm}$ along the main scale, then:

$$
\text{Pitch} = \frac{5\text{ mm}}{10} = 0.5\text{ mm}
$$

### Least Count (LC)

If one full rotation moves the screw by one pitch, then turning the cap by just **one circular division** moves the screw by a tiny fraction of that pitch. That smallest measurable length is the **least count** (LC) of the screw gauge.

The **least count** is equal to one division on the head (cap) scale, which is the pitch divided by the total number of divisions on the cap scale:

$$
\text{Least Count (LC)} = \frac{\text{Pitch}}{\text{Total number of divisions on the cap scale}}
$$

Continuing the example above, if $\text{Pitch} = 0.5\text{ mm}$ and the cap scale has $100$ equal divisions, then:

$$
\text{LC} = \frac{0.5\text{ mm}}{100} = 0.005\text{ mm} = 0.0005\text{ cm}
$$

*(Note: Many standard laboratory screw gauges have $\text{Pitch} = 1\text{ mm}$ and $100$ cap divisions, giving $\text{LC} = \frac{1\text{ mm}}{100} = 0.01\text{ mm} = 0.001\text{ cm}$.)*

---

## Measuring Length with a Screw Gauge

When an object is held between $P$ and $Q$, its thickness is the total distance the spindle $Q$ has backed away from $P$. We read this in two parts: the whole number of pitch steps visible on the sleeve's main scale ($n$), plus the extra fraction of a turn read on the circular cap scale ($f$) where it aligns with the line of graduation.

The observed length $L$ is given by:

$$
L_{\text{observed}} = n \times \text{Pitch} + f \times \text{LC}
$$

where:
- $n$ is the **main scale (pitch scale) reading** (number of complete main-scale divisions visible just to the edge of the thimble).
- $f$ is the **cap scale (head scale) reading** (the circular division coinciding with the reference line of graduation).

**Good laboratory practice:** When measuring the diameter of a wire, take readings at several different places along the wire and in **two mutually perpendicular directions** at each place to account for non-uniformity. Also, always turn the screw in the **same direction** when taking final readings to avoid **backlash error** (play between the screw threads and the nut).

---

## Zero Error and Zero Correction

In a perfect screw gauge, when the gap between the stud $P$ and spindle $Q$ is completely closed (with nothing in between), the **zero of the head scale coincides with the line of graduation** along the screw axis. Such an instrument has **no zero error**.

However, due to wear or miscalibration, the zero mark on the cap scale may not line up with the line of graduation when the gap is closed. This fixed offset is a systematic error called **zero error**, equal to the cap reading with the gap closed.

```mermaid
flowchart TD
    A["Close gap between P and Q"] --> B{"Where is the cap zero relative to the line of graduation?"}
    B -- "Coincides with line" --> C["No Zero Error (0)"]
    B -- "Lies BELOW line" --> D["Positive Zero Error (+e)"]
    B -- "Lies ABOVE line" --> E["Negative Zero Error (-e)"]
    C --> F["True Length = Observed Reading"]
    D --> G["Correction is Negative: True Length = Observed - e"]
    E --> H["Correction is Positive: True Length = Observed + e"]
```

### Positive Zero Error

When the zero or reference line of the cap lies **below** the line of graduation with the gap closed, the **zero error is positive**. Why? Because the scale has already rotated past zero into the positive direction even when the jaws are closed, so every measurement will be overestimated by that amount.

- If the $2\text{nd}$ division on the cap scale coincides with the line of graduation (with zero below the line) and $\text{LC} = 0.001\text{ cm}$, then:
  

$$
\text{Zero Error} = +2 \times 0.001\text{ cm} = +0.002\text{ cm}
$$

- The **zero correction** is opposite in sign: $-0.002\text{ cm}$.

### Negative Zero Error

When the zero or reference line of the cap lies **above** the line of graduation with the gap closed, the **zero error is negative**. The scale has stopped short of zero, so every measurement will be underestimated.

- If the zero of the cap is $3$ divisions above the line of graduation (for example, on a $100$-division circular scale, the $97\text{th}$ division coincides with the line of graduation) and $\text{LC} = 0.001\text{ cm}$, then:
  

$$
\text{Zero Error} = -3 \times 0.001\text{ cm} = -0.003\text{ cm}
$$

- The **zero correction** is opposite in sign: $+0.003\text{ cm}$.

### True Length Formula

Always subtract the zero error (keeping its sign) from the observed reading equivalently, add the zero correction:

$$
L_{\text{true}} = L_{\text{observed}} - (\text{Zero Error}) = L_{\text{observed}} + \text{Zero Correction}
$$

---

## Worked Examples

### Example 1: Finding Pitch and Least Count

**Idea / Strategy:** Use the translational distance per rotation to find the pitch first, then divide the pitch by the total number of circular cap divisions to get the least count.

In a screw gauge, $8$ complete rotations of the thimble move the spindle by $4\text{ mm}$ along the main scale. The circular cap has $50$ equal divisions. Find the pitch and least count of the screw gauge.

**Step 1: Calculate the pitch.**

$$
\text{Pitch} = \frac{\text{Distance moved}}{\text{Number of rotations}} = \frac{4\text{ mm}}{8} = 0.5\text{ mm}
$$

**Step 2: Calculate the least count.**

$$
\text{LC} = \frac{\text{Pitch}}{\text{Total cap divisions}} = \frac{0.5\text{ mm}}{50} = 0.01\text{ mm} = 0.001\text{ cm}
$$

---

### Example 2: Measuring a Thin Sheet Without Zero Error

**Idea / Strategy:** Identify the main scale reading $n$ and the coinciding cap division $f$, then apply $L = n \times \text{Pitch} + f \times \text{LC}$.

A screw gauge has a pitch of $0.5\text{ mm}$ and $100$ divisions on its circular scale. With no zero error, a thin metal sheet is placed between the anvil and spindle. The main scale reads $2$ divisions and the $44\text{th}$ division on the cap scale coincides with the line of graduation. Find the thickness of the sheet.

**Step 1: Find the least count.**

$$
\text{LC} = \frac{0.5\text{ mm}}{100} = 0.005\text{ mm}
$$

**Step 2: Compute the observed (and true) thickness.**
Since there is no zero error, $L_{\text{true}} = L_{\text{observed}}$:

$$
L = n \times \text{Pitch} + f \times \text{LC}
$$

$$
L = 2 \times 0.5\text{ mm} + 44 \times 0.005\text{ mm} = 1.0\text{ mm} + 0.220\text{ mm} = 1.220\text{ mm}
$$

---

### Example 3: Diameter of a Wire with Positive Zero Error

**Idea / Strategy:** Compute the positive zero error first (cap zero below the graduation line), compute the observed reading, and then subtract the positive zero error.

A screw gauge has a pitch of $1\text{ mm}$ and $100$ divisions on the circular scale. When the stud and spindle are closed, the zero of the cap lies below the line of graduation and the $2\text{nd}$ circular division coincides with it. When a wire is placed in the gap, the main scale reads $3\text{ mm}$ and the $28\text{th}$ circular division coincides with the line of graduation. Find the true diameter of the wire in $\text{cm}$.

**Step 1: Find the least count.**

$$
\text{LC} = \frac{1\text{ mm}}{100} = 0.01\text{ mm} = 0.001\text{ cm}
$$

**Step 2: Find the zero error and zero correction.**
Since the cap zero lies **below** the line of graduation, the zero error is positive:

$$
\text{Zero Error} = +2 \times 0.001\text{ cm} = +0.002\text{ cm}
$$

$$
\text{Zero Correction} = -0.002\text{ cm}
$$

**Step 3: Find the observed reading.**

$$
L_{\text{observed}} = 3\text{ mm} + 28 \times 0.01\text{ mm} = 3.28\text{ mm} = 0.328\text{ cm}
$$

**Step 4: Apply zero correction to get the true diameter.**

$$
L_{\text{true}} = L_{\text{observed}} - (\text{Zero Error}) = 0.328\text{ cm} - (+0.002\text{ cm}) = 0.326\text{ cm}
$$

---

### Example 4: Thickness Measurement with Negative Zero Error

**Idea / Strategy:** When the cap zero lies above the line of graduation, count how many divisions the zero is above the line (using $\text{Total divisions} - \text{coinciding division}$) to get the negative zero error, then subtract that negative value from the observed reading.

A screw gauge with $\text{Pitch} = 1\text{ mm}$ and $100$ circular divisions has its cap zero lying **above** the line of graduation when closed, with the $97\text{th}$ circular division coinciding with the line of graduation. While measuring a glass plate, the main scale reads $1\text{ mm}$ and the $45\text{th}$ circular division coincides with the line of graduation. Find the true thickness of the plate.

**Step 1: Find the least count.**

$$
\text{LC} = \frac{1\text{ mm}}{100} = 0.01\text{ mm} = 0.001\text{ cm}
$$

**Step 2: Find the negative zero error.**
Since the cap zero lies $100 - 97 = 3$ divisions **above** the line of graduation:

$$
\text{Zero Error} = -3 \times 0.001\text{ cm} = -0.003\text{ cm}
$$

$$
\text{Zero Correction} = +0.003\text{ cm}
$$

**Step 3: Find the observed reading.**

$$
L_{\text{observed}} = 1\text{ mm} + 45 \times 0.01\text{ mm} = 1.45\text{ mm} = 0.145\text{ cm}
$$

**Step 4: Apply zero correction to get the true thickness.**

$$
L_{\text{true}} = L_{\text{observed}} - (\text{Zero Error}) = 0.145\text{ cm} - (-0.003\text{ cm}) = 0.148\text{ cm}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Pitch | $\text{Pitch} = \frac{\text{Distance moved}}{\text{Number of rotations}}$ | Translational distance per full cap rotation ($\text{mm}$ or $\text{cm}$) |
| Least Count ($\text{LC}$) | $\text{LC} = \frac{\text{Pitch}}{\text{Total cap divisions}}$ | Smallest length measurable ($\text{mm}$ or $\text{cm}$) |
| Observed Length | $L_{\text{observed}} = n \times \text{Pitch} + f \times \text{LC}$ | $n =$ main scale reading, $f =$ cap scale reading ($\text{mm}$ or $\text{cm}$) |
| Positive Zero Error | $+k \times \text{LC}$ | Cap zero lies $k$ divisions **below** line of graduation; correction is $-k \times \text{LC}$ |
| Negative Zero Error | $-k \times \text{LC}$ | Cap zero lies $k$ divisions **above** line of graduation; correction is $+k \times \text{LC}$ |
| True Length | $L_{\text{true}} = L_{\text{observed}} - (\text{Zero Error})$ | Corrected measurement ($\text{mm}$ or $\text{cm}$) |

---

## Common Mistakes and JEE Traps

1. **Swapping positive and negative zero error rules:**
   - **Wrong:** Thinking that "cap zero above the line of graduation" means positive zero error.
   - **Right:** Cap zero **below** the line of graduation = **positive** zero error (correction is negative). Cap zero **above** the line of graduation = **negative** zero error (correction is positive).

2. **Reading the circular mark directly for negative zero error:**
   - **Wrong:** If the $97\text{th}$ division coincides with the line of graduation (cap zero above the line on a $100$-division cap), taking the zero error as $-97 \times \text{LC}$.
   - **Right:** Count the divisions from zero: $100 - 97 = 3$ divisions above the line, so the zero error is $-3 \times \text{LC}$.

3. **Adding instead of subtracting a positive zero error (or dropping the minus sign on a negative zero error):**
   - **Wrong:** Doing $L_{\text{observed}} + (+0.002\text{ cm})$ for a positive zero error, or $L_{\text{observed}} - 0.003\text{ cm}$ for a negative zero error.
   - **Right:** Always use $L_{\text{true}} = L_{\text{observed}} - (\text{Zero Error})$ with the exact sign of the zero error.

4. **Mixing millimeters and centimeters:**
   - **Wrong:** Adding $n$ in $\text{mm}$ directly to $f \times \text{LC}$ in $\text{cm}$.
   - **Right:** Convert both the pitch and the least count to the **same unit** ($\text{mm}$ or $\text{cm}$) before adding.

---

## Quick Check (Try It Yourself)

**Question 1:** When the cap of a screw gauge is given $4$ complete rotations, the screw advances by $2\text{ mm}$. If there are $50$ divisions on the circular cap scale, calculate the pitch and least count of the screw gauge.

<details>
<summary>Show Answer & Explanation</summary>

First, find the pitch:

$$
\text{Pitch} = \frac{2\text{ mm}}{4} = 0.5\text{ mm}
$$

Next, divide the pitch by the total number of cap divisions to find the least count:

$$
\text{LC} = \frac{0.5\text{ mm}}{50} = 0.01\text{ mm} = 0.001\text{ cm}
$$

</details>

**Question 2:** A screw gauge has a pitch of $0.5\text{ mm}$ and $100$ divisions on its circular scale, with no zero error. While measuring the thickness of a metal foil, the main scale reads $4$ divisions and the $36\text{th}$ division of the cap scale coincides with the line of graduation. Find the thickness of the foil in $\text{mm}$.

<details>
<summary>Show Answer & Explanation</summary>

The least count is:

$$
\text{LC} = \frac{0.5\text{ mm}}{100} = 0.005\text{ mm}
$$

Using $L = n \times \text{Pitch} + f \times \text{LC}$:

$$
L = 4 \times 0.5\text{ mm} + 36 \times 0.005\text{ mm} = 2.0\text{ mm} + 0.180\text{ mm} = 2.180\text{ mm}
$$

</details>

**Question 3:** A screw gauge with a least count of $0.001\text{ cm}$ has its cap zero lying $4$ divisions **above** the line of graduation when the gap is closed. If the observed diameter of a wire is $0.215\text{ cm}$, what is the true diameter of the wire?

<details>
<summary>Show Answer & Explanation</summary>

Because the cap zero lies $4$ divisions **above** the line of graduation, the zero error is negative:

$$
\text{Zero Error} = -4 \times 0.001\text{ cm} = -0.004\text{ cm}
$$

Subtract the zero error from the observed reading:

$$
L_{\text{true}} = 0.215\text{ cm} - (-0.004\text{ cm}) = 0.219\text{ cm}
$$

</details>

