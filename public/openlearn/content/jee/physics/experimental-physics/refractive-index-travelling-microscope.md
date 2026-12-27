## Introduction

Have you ever looked into a clear swimming pool or a bucket of water and noticed that the bottom looks shallower than it actually is? Or placed a thick glass paperweight over printed text and seen the letters appear lifted closer to the surface? That optical illusion happens because light bends (refracts) when it travels from a denser medium like water or glass into air.

![Diagram showing refraction and apparent depth of a pencil partially submerged in water](content/jee/physics/ray-optics/assets/apparent-depth-water.webp)
*Figure: Everyday analogy of apparent depth: light rays bending away from the normal at the water-air interface make the submerged part appear shallower than its real depth.*

In this lesson, you will learn how to turn that everyday observation into a precise laboratory measurement. Using a **travelling microscope**, we can measure how much an ink mark appears to "rise" when viewed through a glass slab, and use that shift to determine the **refractive index ($\mu$)** of the glass.

**Prerequisites:** Before starting, you should be comfortable with:
- The basic idea of refraction of light at a plane surface.
- Reading a standard metric scale and understanding how a Vernier scale improves measurement precision.

## Apparatus and the Travelling Microscope

To determine the refractive index of a glass slab, you need four simple items:
1. A **travelling microscope**
2. A transparent **glass slab**
3. A **marker** (or ink pen) and a sheet of white paper
4. Fine **lycopodium powder**

### What Is a Travelling Microscope?

A **travelling microscope** is a compound microscope mounted vertically on a vertical graduated scale. A rack-and-pinion screw lets you move the entire microscope tube smoothly up and down along this vertical column while keeping it aimed straight down at the table. Because you can track its exact vertical position at every focus setting, it acts as a high-precision optical depth gauge.

### Vernier Scale and Least Count

To read vertical positions accurately to fractions of a millimeter, the microscope carries a **Vernier scale** that slides alongside a fixed **main scale**.

![Labeled diagram of a Vernier caliper showing the main scale and sliding Vernier scale](assets/vernier-scale-parts.webp)
*Figure: Structure of a main scale and sliding Vernier scale used to measure readings with precision down to the least count.*

Before taking any depth readings, you must know the smallest measurement the instrument can resolve without guessing its **least count** (also called the Vernier constant). If $N$ divisions on the Vernier scale coincide with $(N - 1)$ divisions on the main scale, then each Vernier scale division ($\text{V.S.D.}$) is slightly shorter than one main scale division ($\text{M.S.D.}$):

$$
N \times (1\text{ V.S.D.}) = (N - 1) \times (1\text{ M.S.D.})
$$

Dividing both sides by $N$ gives:

$$
1\text{ V.S.D.} = \left(\frac{N - 1}{N}\right)\text{ M.S.D.}
$$

The **least count** ($\text{L.C.}$) is the difference between one main scale division and one Vernier scale division:

$$
\text{L.C.} = 1\text{ M.S.D.} - 1\text{ V.S.D.} = \left(1 - \frac{N - 1}{N}\right)\text{ M.S.D.} = \frac{1\text{ M.S.D.}}{N}
$$

Whenever you record a vertical position $r$ on the microscope, you combine the **Main Scale Reading ($\text{M.S.R.}$)** (given by the zero mark of the Vernier scale) with the **coinciding Vernier Scale Division ($n$)** multiplied by the least count:

$$
r = \text{M.S.R.} + (\text{L.C.} \times n)
$$

## Principle: Real Depth and Apparent Depth

When an object lies at the bottom of a transparent glass slab and is viewed from directly above (in air), light rays from the object bend away from the normal as they exit the glass into air. To an observer or a microscope objective looking straight down, the rays appear to diverge from a point higher up than the actual object.

![Diagram illustrating refraction of a light ray passing through a rectangular glass slab](content/jee/physics/ray-optics/assets/parallel-glass-slab.webp)
*Figure: Refraction of light through a rectangular glass slab, the optical phenomenon responsible for the apparent shift of the cross mark.*

- **Real depth ($d_{\text{real}}$):** The actual thickness of the glass slab between the bottom mark and the top surface of the slab.
- **Apparent depth ($d_{\text{app}}$):** The reduced vertical distance between the raised image of the mark and the top surface of the slab.

The refractive index $\mu$ of the glass slab is the ratio of the real depth to the apparent depth:

$$
\mu = \frac{\text{Real depth}}{\text{Apparent depth}}
$$

Why do we need three separate readings ($r_1$, $r_2$, and $r_3$) to measure these two depths? Because a microscope does not have a ruler that touches the glass it only tells you the vertical position of its own tube when an object is in sharp focus. By focusing on three different vertical levels while keeping the microscope's focal length fixed, the *differences* between the readings give us the exact vertical distances!

### Expressing Depth Using Microscope Readings

Suppose the vertical scale increases upward, and you record three sharp-focus readings:
1. $r_1$: Focus on the cross mark directly on the paper (bottom level).
2. $r_2$: Focus on the apparent raised image of the cross mark through the glass slab (middle level).
3. $r_3$: Focus on fine lycopodium powder particles sprinkled on the top surface of the glass slab (top level).

Since the distance from the microscope objective to whatever is in sharp focus is always the same, moving the microscope upward from level $r_1$ to level $r_3$ moves the focal plane from the bottom of the slab to the top of the slab. Therefore:

$$
\text{Real depth} = r_3 - r_1
$$

$$
\text{Apparent depth} = r_3 - r_2
$$

Substituting these into the refractive index formula gives the working equation for the experiment:

$$
\mu = \frac{r_3 - r_1}{r_3 - r_2}
$$

## Step-by-Step Experimental Procedure

```mermaid
flowchart TD
    A["1. Find Least Count: L.C. = 1 M.S.D. - 1 V.S.D."] --> B["2. Focus on cross mark on paper -> Record r1"]
    B --> C["3. Place glass slab over mark; move microscope UP to focus on raised image -> Record r2"]
    C --> D["4. Sprinkle fine lycopodium powder on top of slab; move microscope UP to focus on particles -> Record r3"]
    D --> E["5. Compute Real Depth (r3 - r1), Apparent Depth (r3 - r2), and mu"]
```

### Step 1: Calibrate and Level the Microscope
Note the value of one main scale division ($1\text{ M.S.D.}$) and the number of Vernier divisions coinciding with main scale divisions to calculate the least count ($\text{L.C.} = 1\text{ M.S.D.} - 1\text{ V.S.D.}$). Set the microscope in its vertical stand so that it slides smoothly up and down when the rack-and-pinion screw is turned.

### Step 2: Focus on the Cross Mark on Paper ($r_1$)
Mark a clear cross on a sheet of white paper and place it directly below the objective lens of the microscope. Gently turn the focusing screw to bring the cross into sharp focus so that the intersection of the microscope's cross-wires coincides with the cross mark on the paper. Note this vertical scale reading as $r_1$.

### Step 3: Focus on the Apparent Image Through the Slab ($r_2$)
Without disturbing the paper, place the given glass slab directly over the cross mark. Looking through the eyepiece, the cross mark will now appear blurred because refraction has raised its apparent position. Move the microscope **gradually and gently upward** until the raised image of the cross mark comes back into sharp focus on the cross-wires. Record this reading as $r_2$.

### Step 4: Focus on Lycopodium Powder on Top of the Slab ($r_3$)
Sprinkle an **extremely small amount** of fine lycopodium powder onto the top surface of the glass slab. Move the microscope **upward** again until the powder particles are in sharp focus. Record this reading as $r_3$.

### Step 5: Compute the Refractive Index
Calculate the real depth $(r_3 - r_1)$, the apparent depth $(r_3 - r_2)$, and finally the refractive index $\mu = \frac{r_3 - r_1}{r_3 - r_2}$.

### Precautions and Sources of Error

To keep your measurement reliable, keep these laboratory precautions and error sources in mind:

| Category | Key Points from the Experiment |
| :--- | :--- |
| **Precautions** | 1. Focus the microscope properly and take every reading carefully. 2. Use an extremely small amount of lycopodium powder so it forms a thin, single-particle layer without blocking view. |
| **Sources of Error** | 1. The microscope may not be focused sharply at each stage. 2. The vertical scale may have faulty calibration. |

## Worked Examples

### Example 1: Direct Calculation from Microscope Readings

A student performs the travelling microscope experiment on a glass block and records the following vertical scale readings:
- Reading when focused on the ink mark on paper: $r_1 = 2.10\text{ cm}$
- Reading when focused on the mark through the glass slab: $r_2 = 3.60\text{ cm}$
- Reading when focused on lycopodium powder on top of the slab: $r_3 = 6.60\text{ cm}$

Find the real depth, the apparent depth, and the refractive index $\mu$ of the glass slab.

**Idea / Strategy:** Identify $r_3 - r_1$ as the real depth and $r_3 - r_2$ as the apparent depth, then take their ratio.

**Step 1: Calculate the real depth.**

$$
\text{Real depth} = r_3 - r_1 = 6.60\text{ cm} - 2.10\text{ cm} = 4.50\text{ cm}
$$

**Step 2: Calculate the apparent depth.**

$$
\text{Apparent depth} = r_3 - r_2 = 6.60\text{ cm} - 3.60\text{ cm} = 3.00\text{ cm}
$$

**Step 3: Compute the refractive index $\mu$.**

$$
\mu = \frac{r_3 - r_1}{r_3 - r_2} = \frac{4.50\text{ cm}}{3.00\text{ cm}} = 1.50
$$

The refractive index of the glass slab is **$1.50$**.

### Example 2: Reading Main Scale and Vernier Scale Before Computing $\mu$

A travelling microscope has a main scale where $1\text{ M.S.D.} = 0.05\text{ cm}$, and $50$ divisions on the Vernier scale coincide with $49$ divisions on the main scale. During an experiment, the following observations are recorded:
- Cross mark on paper ($r_1$): $\text{M.S.R.} = 3.00\text{ cm}$, $20\text{th}$ Vernier division coinciding.
- Apparent image through slab ($r_2$): $\text{M.S.R.} = 4.00\text{ cm}$, $10\text{th}$ Vernier division coinciding.
- Lycopodium powder on top ($r_3$): $\text{M.S.R.} = 6.00\text{ cm}$, $40\text{th}$ Vernier division coinciding.

Determine the least count of the microscope, the three readings $r_1, r_2, r_3$, and the refractive index of the glass slab.

**Idea / Strategy:** First compute the least count from $\text{L.C.} = \frac{1\text{ M.S.D.}}{N}$, convert each observation into a single reading using $r = \text{M.S.R.} + (\text{L.C.} \times n)$, and then apply $\mu = \frac{r_3 - r_1}{r_3 - r_2}$.

**Step 1: Find the least count.**
Here $N = 50$ and $1\text{ M.S.D.} = 0.05\text{ cm}$:

$$
\text{L.C.} = \frac{1\text{ M.S.D.}}{N} = \frac{0.05\text{ cm}}{50} = 0.001\text{ cm}
$$

**Step 2: Calculate $r_1$, $r_2$, and $r_3$.**

$$
r_1 = 3.00\text{ cm} + (20 \times 0.001\text{ cm}) = 3.020\text{ cm}
$$

$$
r_2 = 4.00\text{ cm} + (10 \times 0.001\text{ cm}) = 4.010\text{ cm}
$$

$$
r_3 = 6.00\text{ cm} + (40 \times 0.001\text{ cm}) = 6.040\text{ cm}
$$

**Step 3: Compute real depth, apparent depth, and $\mu$.**

$$
\text{Real depth} = r_3 - r_1 = 6.040\text{ cm} - 3.020\text{ cm} = 3.020\text{ cm}
$$

$$
\text{Apparent depth} = r_3 - r_2 = 6.040\text{ cm} - 4.010\text{ cm} = 2.030\text{ cm}
$$

$$
\mu = \frac{3.020}{2.030} \approx 1.488
$$

The least count is **$0.001\text{ cm}$**, and the refractive index of the slab is approximately **$1.49$**.

### Example 3: Maximum Error in Real Depth Using Least Count

A travelling microscope with a least count of $0.001\text{ cm}$ is used to measure the thickness (real depth) of a glass slab. The reading for the cross mark on paper is $r_1 = 1.250\text{ cm}$ and the reading for the lycopodium powder on top of the slab is $r_3 = 4.850\text{ cm}$. Express the real depth of the slab along with its maximum absolute error.

**Idea / Strategy:** When an instrument has a known least count, the absolute error in each individual reading is taken equal to the least count ($\Delta r = 0.001\text{ cm}$). When two measured quantities are subtracted ($r_3 - r_1$), the worst-case errors add up: $\Delta(r_3 - r_1) = \Delta r_3 + \Delta r_1$.

**Step 1: Compute the real depth.**

$$
d_{\text{real}} = r_3 - r_1 = 4.850\text{ cm} - 1.250\text{ cm} = 3.600\text{ cm}
$$

**Step 2: Compute the maximum error in the difference.**
Each reading has an error limit of $\Delta r = 0.001\text{ cm}$. For subtraction $A - B$, the maximum error is $a + b$:

$$
\Delta d_{\text{real}} = \Delta r_3 + \Delta r_1 = 0.001\text{ cm} + 0.001\text{ cm} = 0.002\text{ cm}
$$

The real depth of the glass slab is **$3.600 \pm 0.002\text{ cm}$**.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Least Count ($\text{L.C.}$)** | $\text{L.C.} = 1\text{ M.S.D.} - 1\text{ V.S.D.} = \frac{1\text{ M.S.D.}}{N}$ | Minimum length measurable on the scale ($\text{cm}$ or $\text{mm}$) |
| **Scale Reading ($r$)** | $r = \text{M.S.R.} + (\text{L.C.} \times n)$ | Vertical position for coinciding Vernier division $n$ ($\text{cm}$) |
| **Real Depth** | $d_{\text{real}} = r_3 - r_1$ | Actual thickness of the glass slab ($\text{cm}$) |
| **Apparent Depth** | $d_{\text{app}} = r_3 - r_2$ | Apparent distance from top of slab to raised image ($\text{cm}$) |
| **Refractive Index ($\mu$)** | $\mu = \frac{\text{Real depth}}{\text{Apparent depth}} = \frac{r_3 - r_1}{r_3 - r_2}$ | Ratio of real to apparent depth (dimensionless) |

## Common Mistakes and JEE Traps

1. **Swapping $r_1$, $r_2$, and $r_3$ in the formula:**
   - **Wrong:** Writing $\mu = \frac{r_2 - r_1}{r_3 - r_2}$ or $\frac{r_3 - r_2}{r_3 - r_1}$.
   - **Right:** Remember that $r_3$ is always the **top surface** (powder), $r_1$ is the **bottom** (paper), and $r_2$ is the **raised image** in between ($r_1 < r_2 < r_3$). Thus real depth is $r_3 - r_1$ (larger) and apparent depth is $r_3 - r_2$ (smaller), ensuring $\mu > 1$.

2. **Dumping too much lycopodium powder on the slab:**
   - **Wrong:** Covering the slab with a thick layer of powder.
   - **Right:** Always use an extremely small amount of powder so you focus cleanly on individual particles resting directly on the top glass surface.

3. **Subtracting errors when subtracting readings:**
   - **Wrong:** Writing $\Delta(r_3 - r_1) = \Delta r_3 - \Delta r_1 = 0$.
   - **Right:** Errors always add in the worst case for both addition and subtraction: $\Delta(r_3 - r_1) = \Delta r_3 + \Delta r_1 = 2 \times \text{L.C.}$

## Quick Check (Try It Yourself)

1. In a travelling microscope experiment, $r_1 = 1.50\text{ cm}$, $r_2 = 2.70\text{ cm}$, and $r_3 = 5.10\text{ cm}$. What is the refractive index $\mu$ of the glass slab?

<details>
<summary>Show Answer & Explanation</summary>

The real depth is:

$$
r_3 - r_1 = 5.10\text{ cm} - 1.50\text{ cm} = 3.60\text{ cm}
$$

The apparent depth is:

$$
r_3 - r_2 = 5.10\text{ cm} - 2.70\text{ cm} = 2.40\text{ cm}
$$

Therefore, the refractive index is:

$$
\mu = \frac{3.60}{2.40} = 1.50
$$

</details>

2. Why must you move the microscope **upward** after placing the glass slab over the cross mark?

<details>
<summary>Show Answer & Explanation</summary>

When the glass slab is placed over the cross mark, refraction at the glass-air interface makes the cross mark appear raised (closer to the top surface of the slab). Since the distance between the microscope objective and the in-focus object is fixed, the microscope must be moved upward to bring this raised apparent image back into focus.

</details>

3. A travelling microscope has $1\text{ M.S.D.} = 0.5\text{ mm}$ and $50$ Vernier scale divisions coinciding with $49$ main scale divisions. What is its least count in $\text{cm}$?

<details>
<summary>Show Answer & Explanation</summary>

Using $\text{L.C.} = \frac{1\text{ M.S.D.}}{N}$:

$$
\text{L.C.} = \frac{0.5\text{ mm}}{50} = 0.01\text{ mm} = 0.001\text{ cm}
$$

</details>

