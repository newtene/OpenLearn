## Introduction

An ordinary metre scale has markings spaced $1\text{ mm}$ ($0.1\text{ cm}$) apart. If you measure the thickness of a coin or the diameter of a metal cylinder with a ruler, you can tell whether it lies between $1.2\text{ cm}$ and $1.3\text{ cm}$, but anything finer than $1\text{ mm}$ is just an eye estimate. In experimental physics, guessing by eye introduces unnecessary uncertainty. **Vernier Callipers** solve this problem by letting you measure lengths accurately down to $0.01\text{ cm}$ ($0.1\text{ mm}$) without eye estimation.

Think of it like comparing two slightly different stride lengths: if one person's step is $1.0\text{ m}$ and another's is $0.9\text{ m}$, after $1$ step they are separated by $0.1\text{ m}$, after $2$ steps by $0.2\text{ m}$, and so on. A Vernier scale uses this exact small difference between two scales to magnify fractions of a millimetre so your eyes can read them directly.

**Prerequisites:** You should be comfortable reading a standard centimetre/millimetre ruler and understand the basic idea of **least count** (the smallest value an instrument can measure directly) and **systematic error** (a consistent offset in all readings, such as a zero error).

---

## Construction and Parts of a Vernier Callipers

Before taking a measurement, you need to know what each part of the instrument does. A Vernier Callipers consists of a fixed **Main Scale ($M$)** graduated in centimetres and millimetres, over which an auxiliary **Vernier Scale ($V$)** slides along the length. Crucially, each division on the Vernier scale is slightly shorter than a division on the main scale.

![Labeled diagram of a vernier caliper showing outside jaws, inside jaws, depth probe, main scale, vernier scale, and retainer](assets/vernier-caliper-parts.webp)
*Figure: Parts of a Vernier Callipers: outside jaws for external length, inside jaws for internal length, depth probe, main scale, vernier scale, and locking retainer.*

| Part | Label | Function |
| :--- | :---: | :--- |
| **Main Scale** | $M$ | Fixed metallic strip graduated in $\text{cm}$ and $\text{mm}$ |
| **Vernier Scale** | $V$ | Auxiliary scale that slides along the main scale; its divisions are shorter than main scale divisions |
| **External Jaws** | $C, D$ | Lower jaws used to grip and measure external dimensions (such as the outer diameter of a sphere or cylinder) |
| **Internal Jaws** | $P, Q$ | Upper jaws used to measure internal dimensions (such as the inner diameter of a hollow tube) |
| **Depth Rod** | $N$ | Thin metallic strip extending from the rear end, used to measure the depth of holes or vessels |
| **Locking Screw** | $S$ | Screw on the sliding frame used to clamp the Vernier scale in place once a measurement is set |

---

## Principle of Vernier and Least Count

The **least count** also called the **Vernier Constant ($\text{v.c.}$ or $\text{VC}$)** is the minimum value of correct estimation of length that can be made without eye estimation.

To see how it works, suppose $N$ divisions of the Vernier scale ($\text{VS}$) coincide exactly with $(N - 1)$ divisions of the main scale ($\text{ms}$) when the jaws are closed.

### Step-by-Step Derivation of Vernier Constant

Since $N$ Vernier scale divisions have the same total length as $(N - 1)$ main scale divisions:

$$
N\text{ (VS)} = (N - 1)\text{ ms}
$$

Dividing both sides by $N$ gives the length of $1$ Vernier scale division in terms of a main scale division:

$$
1\text{ VS} = \left(\frac{N - 1}{N}\right)\text{ ms}
$$

The Vernier constant is the difference between $1$ main scale division and $1$ Vernier scale division:

$$
\text{VC} = 1\text{ ms} - 1\text{ vs} = \left(1 - \frac{N - 1}{N}\right)\text{ ms} = \frac{1\text{ ms}}{N}
$$

In words, the **Vernier constant (least count)** is equal to the value of the smallest division on the main scale divided by the total number of divisions on the Vernier scale.

In a standard Vernier Callipers, $1\text{ ms} = 1\text{ mm} = 0.1\text{ cm}$ and $N = 10$ divisions on the Vernier scale coincide with $9$ divisions on the main scale, giving:

$$
\text{VC} = \frac{0.1\text{ cm}}{10} = 0.01\text{ cm}
$$

---

## Measuring Length with Vernier Callipers

When an object is held between the jaws, the zeroth division of the Vernier scale usually does not land exactly on a main scale mark it sits slightly past a main scale division by some small distance $x$.

To find $x$ without guessing by eye, you look along the Vernier scale to find which Vernier division aligns (coincides) best with any main scale division. For example, if the $4\text{th}$ Vernier division coincides with a main scale division (with $\text{L.C.} = 0.01\text{ cm}$):

- The $3\text{rd}$ Vernier division is $0.01\text{ cm}$ ahead of its nearby main scale mark.
- The $2\text{nd}$ Vernier division is $0.02\text{ cm}$ ahead.
- The $1\text{st}$ Vernier division is $0.03\text{ cm}$ ahead.
- The $0\text{th}$ Vernier division is $x = 0.04\text{ cm}$ ahead of the main scale mark just to its left.

This gives the general formula for measuring length:

$$
L = \text{Main Scale Reading} + \text{Least Count} \times (\text{Vernier scale division coinciding with a main scale division})
$$

Here, the **Main Scale Reading (MSR)** is the main scale mark immediately to the left of (or given by) the **zeroth division** of the Vernier scale.

---

## Zero Error and Zero Correction

If the zero mark of the main scale and the zero mark of the Vernier scale do not coincide when the jaws are completely closed, the instrument has a **zero error**. Zero error is a **systematic error** it has the same size and sign for every measurement, so it must be determined and removed to get the true value.

### Positive Zero Error

If the zero of the Vernier scale lies to the **right** of the zero of the main scale when the jaws are closed, the zero error is **positive**, and the correction will be **negative**.

Because the Vernier zero is already ahead of $0$, the instrument reads more than the actual length. Its value is calculated in the exact same way as a normal reading. For example, if the $4\text{th}$ Vernier division coincides with a main scale division when the jaws are closed (and $\text{L.C.} = 0.01\text{ cm}$):

$$
\text{Zero error} = +4 \times 0.01\text{ cm} = +0.04\text{ cm}
$$

$$
\text{Correction} = -0.04\text{ cm}
$$

### Negative Zero Error

If the zero of the Vernier scale lies to the **left** of the zero of the main scale when the jaws are closed, the zero error is **negative**, and the correction will be **positive**.

Because the Vernier zero is behind $0$, the instrument reads less than the actual length. We count backwards from the total number of Vernier scale divisions ($\text{vsd}$) using the formula:

$$
\text{Negative zero error} = -[\text{Total number of vsd} - \text{vsd coinciding}] \times \text{L.C.}
$$

For example, on a $10$-division Vernier scale ($\text{L.C.} = 0.01\text{ cm}$), if the $6\text{th}$ division coincides with a main scale division when the jaws are closed:

$$
\text{Negative zero error} = -(10 - 6) \times 0.01\text{ cm} = -0.04\text{ cm}
$$

$$
\text{Correction} = +0.04\text{ cm}
$$

### Corrected Reading Formula

In all cases whether the zero error is positive or negative the zero error is always subtracted (with its proper sign) from the observed reading to get the corrected value:

$$
\text{Corrected reading} = \text{Observed reading} - \text{Zero error}
$$

```mermaid
flowchart TD
    A["Close jaws completely"] --> B{"Do 0 marks coincide?"}
    B -- "Yes" --> C["Zero error = 0"]
    B -- "Vernier 0 is to the RIGHT" --> D["Positive zero error = + (coinciding VSD x L.C.)"]
    B -- "Vernier 0 is to the LEFT" --> E["Negative zero error = - (Total VSD - coinciding VSD) x L.C."]
    C --> F["Corrected Reading = Observed Reading - Zero Error"]
    D --> F
    E --> F
```

---

## Practical Estimation Rule Near Vernier Marks 9, 0, or 1

When taking a reading, **do not try to read the main scale at the point where the lines match best** that has no meaning. Always read the main scale at the **zeroth division** of the Vernier scale, and read only the coinciding division number from the Vernier scale.

Sometimes it is difficult to tell whether the best match of lines is for Vernier marks $9$, $0$, or $1$. Make your best estimate, keeping in mind a simple consistency check: **the final result including the Vernier must round off to the result you would choose if there was no Vernier.**

- If the Vernier zero is close to $3.20\text{ cm}$ on the main scale, but the Vernier reading is $9$, the length is $3.19\text{ cm}$ (because $3.19\text{ cm}$ rounds to $3.2\text{ cm}$, whereas $3.29\text{ cm}$ would round to $3.3\text{ cm}$).
- If the Vernier zero is close to $3.2\text{ cm}$ on the main scale and the Vernier reading is $1$, the length is $3.21\text{ cm}$ (which also rounds to $3.2\text{ cm}$).

---

## Worked Examples

### Example 1: Calculating Least Count

**Idea / Strategy:** Express $1\text{ VS}$ in terms of $\text{ms}$ using $N\text{ (VS)} = (N - 1)\text{ ms}$, or directly divide $1\text{ ms}$ by the total number of Vernier divisions $N$.

In a Vernier Callipers, the main scale is graduated in millimetres ($1\text{ ms} = 1\text{ mm} = 0.1\text{ cm}$), and $20$ divisions on the Vernier scale coincide with $19$ divisions on the main scale. Find the least count (Vernier constant) in $\text{cm}$.

Here, $N = 20$ and $1\text{ ms} = 0.1\text{ cm}$. Since $20\text{ (VS)} = 19\text{ ms}$:

$$
1\text{ VS} = \frac{19}{20}\text{ ms}
$$

Now compute the Vernier constant:

$$
\text{VC} = 1\text{ ms} - 1\text{ vs} = \left(1 - \frac{19}{20}\right)\text{ ms} = \frac{1\text{ ms}}{20}
$$

Substituting $1\text{ ms} = 0.1\text{ cm}$:

$$
\text{VC} = \frac{0.1\text{ cm}}{20} = 0.005\text{ cm}
$$

---

### Example 2: Reading a Length Measurement

**Idea / Strategy:** Identify the main scale reading just to the left of the Vernier $0$ mark, then add $\text{L.C.} \times (\text{coinciding VSD})$.

A Vernier Callipers has a least count of $0.01\text{ cm}$ and no zero error. When measuring the length of a block, the zeroth division of the Vernier scale lies just past the $3.2\text{ cm}$ mark on the main scale, and the $4\text{th}$ Vernier scale division coincides with a main scale division. Find the length of the block.

1. Main Scale Reading ($\text{MSR}$) $= 3.2\text{ cm}$.
2. Coinciding Vernier scale division $= 4$.
3. Least Count ($\text{L.C.}$) $= 0.01\text{ cm}$.

Using the length formula:

$$
L = \text{MSR} + \text{L.C.} \times (\text{coinciding VSD})
$$

$$
L = 3.2\text{ cm} + 0.01\text{ cm} \times 4 = 3.2\text{ cm} + 0.04\text{ cm} = 3.24\text{ cm}
$$

---

### Example 3: Applying Positive and Negative Zero Error Corrections

**Idea / Strategy:** Find the zero error with its proper sign first, then subtract it from the observed reading using $\text{Corrected reading} = \text{Observed reading} - \text{Zero error}$.

A Vernier Callipers has $10$ divisions on its Vernier scale and a least count of $0.01\text{ cm}$. When measuring a rod, the observed reading is $2.56\text{ cm}$. Find the corrected reading in each of the following two cases:

- **Case (a):** When the jaws are closed, the Vernier $0$ is to the right of the main scale $0$, and the $4\text{th}$ Vernier division coincides with a main scale division.
- **Case (b):** When the jaws are closed, the Vernier $0$ is to the left of the main scale $0$, and the $6\text{th}$ Vernier division coincides with a main scale division.

**Case (a)   Positive zero error:**

Since the Vernier $0$ is to the right of the main scale $0$, the zero error is positive:

$$
\text{Zero error} = +4 \times 0.01\text{ cm} = +0.04\text{ cm}
$$

Subtracting the zero error from the observed reading:

$$
\text{Corrected reading} = 2.56\text{ cm} - (+0.04\text{ cm}) = 2.52\text{ cm}
$$

**Case (b)   Negative zero error:**

Since the Vernier $0$ is to the left of the main scale $0$, the zero error is negative. With total $\text{vsd} = 10$ and coinciding $\text{vsd} = 6$:

$$
\text{Zero error} = -(10 - 6) \times 0.01\text{ cm} = -4 \times 0.01\text{ cm} = -0.04\text{ cm}
$$

Subtracting the zero error from the observed reading:

$$
\text{Corrected reading} = 2.56\text{ cm} - (-0.04\text{ cm}) = 2.60\text{ cm}
$$

---

### Example 4: Combining Negative Zero Error and the Near-Zero Estimation Rule

**Idea / Strategy:** Use the rounding consistency rule to determine the true main scale reading when the Vernier mark is near $9$, then subtract the negative zero error.

A Vernier Callipers ($\text{L.C.} = 0.01\text{ cm}$, total $\text{vsd} = 10$) has its Vernier $0$ to the left of the main scale $0$ when the jaws are closed, with the $7\text{th}$ division coinciding. When measuring a metal bar, the Vernier $0$ mark sits very close to the $3.20\text{ cm}$ mark on the main scale, and the $9\text{th}$ Vernier division coincides best. Find the corrected length of the bar.

1. **Find the observed reading:** Since the Vernier $0$ is close to $3.20\text{ cm}$ and the Vernier reading is $9$, the final observed reading must round to $3.2\text{ cm}$. Thus the Vernier $0$ is just before $3.20\text{ cm}$, meaning $\text{MSR} = 3.1\text{ cm}$:

$$
\text{Observed reading} = 3.1\text{ cm} + 9 \times 0.01\text{ cm} = 3.19\text{ cm}
$$

2. **Find the negative zero error:**

$$
\text{Zero error} = -(10 - 7) \times 0.01\text{ cm} = -0.03\text{ cm}
$$

3. **Find the corrected length:**

$$
\text{Corrected reading} = 3.19\text{ cm} - (-0.03\text{ cm}) = 3.22\text{ cm}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Vernier Scale Equivalence** | $N\text{ (VS)} = (N - 1)\text{ ms}$ | $N$ Vernier divisions equal $(N - 1)$ main scale divisions |
| **Least Count (Vernier Constant)** | $\text{VC} = 1\text{ ms} - 1\text{ vs} = \frac{1\text{ ms}}{N}$ | Minimum length measurable without eye estimation ($\text{cm}$ or $\text{mm}$) |
| **Observed Length** | $L = \text{MSR} + \text{L.C.} \times (\text{coinciding VSD})$ | $\text{MSR}$ is read at the Vernier $0$ mark ($\text{cm}$ or $\text{mm}$) |
| **Positive Zero Error** | $+(\text{coinciding VSD}) \times \text{L.C.}$ | Vernier $0$ is to the right of main scale $0$; correction is negative |
| **Negative Zero Error** | $-[\text{Total vsd} - \text{vsd coinciding}] \times \text{L.C.}$ | Vernier $0$ is to the left of main scale $0$; correction is positive |
| **Corrected Reading** | $\text{Observed reading} - \text{Zero error}$ | Always subtract the zero error with its sign |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Why It Fails | Correct Approach (Right) |
| :--- | :--- | :--- |
| Reading the main scale at the point where the Vernier and main scale lines coincide | That position has no physical meaning for the length being measured | Always read the main scale at the **zeroth division** of the Vernier scale |
| Calculating negative zero error as $-(\text{coinciding VSD}) \times \text{L.C.}$ | When Vernier $0$ is to the left of main scale $0$, the shift is measured from the right end ($N - \text{coinciding VSD}$) | Use $-[\text{Total vsd} - \text{vsd coinciding}] \times \text{L.C.}$ |
| Adding a negative zero error directly or forgetting the double minus sign | Subtracting a negative error increases the reading; adding it decreases the reading | Always apply $\text{Corrected reading} = \text{Observed reading} - \text{Zero error}$ with the sign included |
| Writing $3.29\text{ cm}$ when the Vernier $0$ is near $3.20\text{ cm}$ and the $9\text{th}$ VSD coincides | $3.29\text{ cm}$ rounds to $3.3\text{ cm}$, contradicting the visual position near $3.2\text{ cm}$ | Choose $\text{MSR} = 3.1\text{ cm}$ so the reading $3.19\text{ cm}$ rounds to $3.2\text{ cm}$ |

---

## Quick Check (Try It Yourself)

**Question 1:** Which part of a Vernier Callipers would you use to measure the internal diameter of a hollow pipe, and which part measures the depth of a narrow hole?

<details>
<summary>Show Answer & Explanation</summary>

Use the **internal jaws** ($P, Q$) to measure the internal diameter of a hollow pipe, and the **depth rod** ($N$) to measure the depth of a narrow hole.

</details>

**Question 2:** In a Vernier Callipers, $10$ Vernier scale divisions coincide with $9$ main scale divisions, where $1\text{ ms} = 0.1\text{ cm}$. If the jaws are closed and the Vernier $0$ is to the left of the main scale $0$ with the $3\text{rd}$ Vernier division coinciding, what is the zero error?

<details>
<summary>Show Answer & Explanation</summary>

First, find the least count:

$$
\text{L.C.} = \frac{0.1\text{ cm}}{10} = 0.01\text{ cm}
$$

Since the Vernier $0$ is to the left of the main scale $0$, the zero error is negative:

$$
\text{Negative zero error} = -(10 - 3) \times 0.01\text{ cm} = -7 \times 0.01\text{ cm} = -0.07\text{ cm}
$$

</details>

**Question 3:** Using a Vernier Callipers with $\text{L.C.} = 0.01\text{ cm}$ and zero error $+0.02\text{ cm}$, you observe a main scale reading of $4.1\text{ cm}$ with the $8\text{th}$ Vernier division coinciding. What is the corrected length?

<details>
<summary>Show Answer & Explanation</summary>

First, calculate the observed reading:

$$
\text{Observed reading} = 4.1\text{ cm} + 8 \times 0.01\text{ cm} = 4.18\text{ cm}
$$

Now subtract the positive zero error:

$$
\text{Corrected reading} = 4.18\text{ cm} - (+0.02\text{ cm}) = 4.16\text{ cm}
$$

</details>

