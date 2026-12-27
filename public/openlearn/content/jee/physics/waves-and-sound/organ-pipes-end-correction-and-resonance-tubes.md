## Introduction

Have you ever blown across the top of a half-empty water bottle and heard a clear musical note, then noticed the pitch drop as you poured more water out? Inside that bottle, you were creating **stationary sound waves** in an air column. The exact same physics governs church organ pipes, flutes, clarinets, and laboratory **resonance tubes** used to measure the speed of sound in air.

To get the most out of this lesson, you should already be familiar with:
- The wave speed relation $v = f\lambda$
- How two identical waves travelling in opposite directions interfere to form **nodes** (zero displacement) and **antinodes** (maximum displacement)
- The fact that adjacent nodes and antinodes are separated by $\frac{\lambda}{4}$, while consecutive nodes (or consecutive antinodes) are separated by $\frac{\lambda}{2}$

Unlike waves on a stretched string which are transverse standing waves in organ pipes are **longitudinal stationary waves**. Understanding how the open and closed ends of a pipe force specific wave patterns explains why different instruments produce different harmonics and how a simple glass tube with water can measure the speed of sound.

---

## Stationary Waves in Closed Organ Pipes

A **closed organ pipe** is a cylindrical tube that is closed at one end and open at the other. When air is blown across the open end, sound waves travel down the tube, reflect off the closed end, and interfere with the incoming waves to form a stationary wave pattern.

![Diagram showing the fundamental mode and first two overtones in a pipe closed at one end and open at the other](assets/closed-pipe-harmonics.webp)
*Figure: Standing wave patterns in a closed organ pipe showing a node at the closed end and an antinode at the open end for the fundamental mode and first two overtones.*

A stationary wave can be maintained in a closed tube only for frequencies that make the length of the air column fit a specific boundary condition:
- **Closed end:** The air particles cannot move against the rigid wall, so the closed end is always a **displacement node** ($N$).
- **Open end:** The air particles are free to vibrate with maximum amplitude, so the open end is always a **displacement antinode** ($A$).

Because longitudinal sound waves also involve pressure variations that are $\frac{\pi}{2}$ out of phase with displacement, a displacement node is a **pressure antinode** (maximum pressure variation), and a displacement antinode is a **pressure node** (minimum pressure variation).

### First Mode of Vibration (Fundamental Mode)

In the simplest possible standing wave pattern, there is one node at the closed end and one antinode at the open end, with no other nodes or antinodes in between. Since the distance between a node and the nearest antinode is one-quarter of a wavelength, the length $L$ of the air column equals $\frac{\lambda}{4}$:

$$
L = \frac{\lambda}{4} \implies \lambda = 4L
$$

Using $v = f\lambda$, the **fundamental frequency** (or **first harmonic**) $f$ is:

$$
f = \frac{v}{\lambda} = \frac{v}{4L}
$$

### Second Mode of Vibration (First Overtone)

To fit the next valid pattern while keeping a node at the closed end and an antinode at the open end, we add one more node-antinode pair inside the pipe. Now there are three quarter-wavelengths inside the length $L$:

$$
L = \frac{3\lambda_1}{4} \implies \lambda_1 = \frac{4L}{3}
$$

The frequency of this **first overtone** is:

$$
f_1 = \frac{v}{\lambda_1} = \frac{3v}{4L} = 3f
$$

Notice that the frequency of the first overtone is $3$ times the fundamental frequency. Because its frequency is $3f$, it is called the **third harmonic**.

### Third Mode of Vibration (Second Overtone)

Adding one more loop gives five quarter-wavelengths along the pipe:

$$
L = \frac{5\lambda_2}{4} \implies \lambda_2 = \frac{4L}{5}
$$

The frequency of this **second overtone** is:

$$
f_2 = \frac{v}{\lambda_2} = \frac{5v}{4L} = 5f
$$

This corresponds to the **fifth harmonic**.

### Why Only Odd Harmonics Exist

When an air column is excited, the fundamental mode and several overtones are present simultaneously. The fundamental is the loudest, while higher overtones progressively decrease in intensity. Overtones whose frequencies are integral multiples of the fundamental frequency $f$ are called **harmonics** ($f$ is the 1st harmonic, $2f$ is the 2nd harmonic, $3f$ is the 3rd harmonic, and so on).

In a closed organ pipe, the allowed frequencies follow the pattern $f, 3f, 5f, \dots$:

$$
f_n = \frac{nv}{4L}, \quad n = 1, 3, 5, \dots
$$

Therefore, **only odd harmonics are present** in a closed organ pipe, and **all even harmonics ($2f, 4f, \dots$) are absent**.

---

## End Correction

So far, we assumed that the displacement antinode sits *exactly* at the open end of the pipe. In reality, the air just outside the mouth of the pipe also participates in the vibration, so the antinode is displaced slightly **beyond** the open end.

This small extra distance is called the **end correction**, denoted by $e$. It depends on the internal diameter $d$ of the pipe:

$$
e = 0.3d
$$

When we include the end correction, the effective acoustic length of a closed pipe becomes $L + e$:

- For the fundamental mode:

$$
\frac{\lambda_1}{4} = L + e
$$

- For the first overtone:

$$
\frac{3\lambda_2}{4} = L + e
$$

In general, for the $n$-th odd harmonic ($n = 1, 3, 5, \dots$), the condition is $\frac{n\lambda}{4} = L + e$.

---

## Open Organ Pipes

An **open organ pipe** has **both ends open** to the atmosphere. Because air can vibrate freely at both openings, there must be **displacement antinodes at both ends** ($A$ at each end).

![Diagram showing the fundamental mode and first two overtones in an organ pipe open at both ends](assets/open-pipe-harmonics.webp)
*Figure: First three standing wave modes in an open organ pipe with antinodes at both open ends.*

### First Mode of Vibration (Fundamental Mode)

To place an antinode at each end in the simplest way, there is a single node right at the midpoint of the pipe. The distance from one antinode through the central node to the other antinode is two quarter-wavelengths, or $\frac{\lambda}{2}$:

$$
L = \frac{\lambda}{2} \implies \lambda = 2L
$$

Thus, the fundamental frequency (first harmonic) is:

$$
f = \frac{v}{\lambda} = \frac{v}{2L}
$$

### Second Mode of Vibration (First Overtone)

Adding one more node inside the pipe gives two nodes between the two end antinodes. The length $L$ now spans one full wavelength:

$$
\lambda_1 = L
$$

The frequency of the **first overtone** is:

$$
f_1 = \frac{v}{\lambda_1} = \frac{v}{L} = \frac{2v}{2L} = 2f
$$

Because $f_1 = 2f$, the first overtone of an open pipe is the **second harmonic**.

### Third Mode of Vibration (Second Overtone)

With three nodes between the two end antinodes, the pipe holds three half-wavelengths:

$$
L = \frac{3\lambda_2}{2} \implies \lambda_2 = \frac{2L}{3}
$$

The frequency of the **second overtone** is:

$$
f_2 = \frac{v}{\lambda_2} = \frac{3v}{2L} = 3f
$$

This corresponds to the **third harmonic**.

### All Harmonics Are Present

In an open organ pipe, the allowed frequencies are $f, 2f, 3f, 4f, \dots$:

$$
f_n = \frac{nv}{2L}, \quad n = 1, 2, 3, \dots
$$

Unlike a closed pipe, **all harmonics both odd and even are present** in an open organ pipe.

If end correction $e$ is included for an open pipe, it applies at **both** open ends, so the effective length is $L + 2e$:

$$
\frac{\lambda}{2} = L + 2e \implies f = \frac{v}{2(L + 2e)}
$$

### Comparing Closed and Open Organ Pipes

| Feature | Closed Organ Pipe | Open Organ Pipe |
| :--- | :--- | :--- |
| Boundary conditions | Node at closed end, antinode at open end | Antinodes at both ends |
| Fundamental wavelength ($\lambda$) | $4L$ | $2L$ |
| Fundamental frequency ($f$) | $\frac{v}{4L}$ | $\frac{v}{2L}$ |
| Allowed harmonics | Odd harmonics only ($1, 3, 5, \dots$) | Both odd and even harmonics ($1, 2, 3, \dots$) |
| Frequency with end correction | $\frac{nv}{4(L + e)}$ ($n = 1, 3, 5, \dots$) | $\frac{nv}{2(L + 2e)}$ ($n = 1, 2, 3, \dots$) |

---

## Free, Damped, and Forced Vibrations

Before exploring how a resonance tube works, we need to distinguish three ways a physical system can vibrate.

### Free Vibrations

When a body capable of vibrating is disturbed and then left alone, it vibrates freely in its own natural way. The frequency of this motion called the **free frequency** or **natural frequency** depends on the mass, elastic properties, and dimensions of the body.

### Damped Vibrations

In real life, the amplitude of free vibrations gradually diminishes until the motion dies away completely. This happens because internal and external resistive forces (such as air resistance or internal friction) oppose the motion. Such decaying oscillations are called **damped vibrations**.

### Forced Vibrations

If an external periodic force is applied to a vibrating body whose natural frequency differs from the driving frequency, the body initially vibrates at its own natural frequency. Those natural vibrations quickly die down due to damping, and the body ultimately settles into vibrating at the **frequency of the external periodic force**. These steady-state oscillations are called **forced vibrations**.

---

## Resonance and the Resonance Tube Apparatus

**Resonance** is a special case of forced vibration. When the frequency of the external periodic force matches the **natural frequency** of the body, the body responds most strongly, and there is a sharp **gain in the amplitude** of its vibrations.

A **resonance tube apparatus** uses this principle to measure the wavelength and speed of sound in air without needing to know the end correction $e$ directly.

### How the Apparatus Works

A long vertical tube has its air column length adjusted either by dipping it into a water reservoir or by raising and lowering the water level inside it. An excited tuning fork of known frequency $f$ is held just over the open mouth of the tube. Because the water surface acts as a rigid closed boundary, the air column behaves just like a **closed organ pipe**.

As the air column is gradually lengthened from zero, loud resonance is heard at two distinct lengths:

1. **First resonance length ($L_1$):** Corresponds to the fundamental mode:

$$
L_1 + e = \frac{\lambda}{4}
$$

2. **Second resonance length ($L_2 \approx 3L_1$):** Corresponds to the first overtone:

$$
L_2 + e = \frac{3\lambda}{4}
$$

### Eliminating End Correction to Find Speed of Sound

Subtracting the first equation from the second cancels the unknown end correction $e$:

$$
(L_2 + e) - (L_1 + e) = \frac{3\lambda}{4} - \frac{\lambda}{4}
$$

$$
L_2 - L_1 = \frac{\lambda}{2} \implies \lambda = 2(L_2 - L_1)
$$

Using $v = f\lambda$, the speed of sound $v$ in air is:

$$
v = 2f(L_2 - L_1)
$$

---

## Worked Examples

### Example 1: Cylinder Divided by a Central Flexible Diaphragm

$AB$ is a cylinder of length $1\text{ m}$ fitted with a thin flexible diaphragm $C$ at its middle and two other thin flexible diaphragms $A$ and $B$ at the ends. The sections $AC$ and $BC$ contain hydrogen and oxygen gases respectively. The diaphragms $A$ and $B$ are set into vibrations of the same frequency. Find the minimum frequency of these vibrations for which diaphragm $C$ is a node, given that the velocity of sound in hydrogen is $1100\text{ m/s}$ and in oxygen is $300\text{ m/s}$.

**Idea / Strategy:** Because $C$ is a node while $A$ and $B$ are vibrating diaphragms (antinodes), each $0.5\text{ m}$ half behaves like an independent closed organ pipe. Both halves must vibrate at the same common frequency $f_C$, which must be an odd harmonic of each side.

**Step 1: Find the fundamental frequency of each gas column.**

Each section has length $L_H = L_O = 0.5\text{ m}$. Treating each half as a closed pipe:

$$
f_H = \frac{v_H}{4L_H} = \frac{1100}{4 \times 0.5} = 550\text{ Hz}
$$

$$
f_O = \frac{v_O}{4L_O} = \frac{300}{4 \times 0.5} = 150\text{ Hz}
$$

**Step 2: Match a common frequency using odd harmonics.**

Let the hydrogen column vibrate in its $n_H$-th harmonic and the oxygen column in its $n_O$-th harmonic at the common frequency $f_C$:

$$
f_C = n_H f_H = n_O f_O
$$

$$
\frac{n_H}{n_O} = \frac{f_O}{f_H} = \frac{150}{550} = \frac{3}{11}
$$

Both $n_H = 3$ and $n_O = 11$ are odd integers, which are valid harmonics for a closed pipe. (Note that even multiples such as $6$ and $22$ cannot exist in a closed pipe.)

**Step 3: Calculate the minimum common frequency.**

$$
f_C = 3 \times 550\text{ Hz} = 11 \times 150\text{ Hz} = 1650\text{ Hz}
$$

---

### Example 2: Pop Gun with Piston and Cork

A pop gun consists of a tube $25\text{ cm}$ long closed at one end by a cork and at the other end by a tightly fitted piston. The piston is pushed slowly in. When the pressure rises to $1.5$ times the atmospheric pressure, the cork is violently blown out. Calculate the frequency of the pop caused by its ejection, taking the speed of sound as $v = 340\text{ m/s}$.

**Idea / Strategy:** Pushing the piston slowly means the air compression is isothermal, so we use Boyle's law ($P_1V_1 = P_2V_2$) to find the compressed air-column length $L$ at the moment the cork pops. After the cork leaves, the tube acts as a closed organ pipe (node at the piston, antinode at the open end).

**Step 1: Find the length $L$ of the air column when the cork blows out.**

Let the cross-sectional area of the tube be $A$ and initial atmospheric pressure be $P$. Applying $P_1 V_1 = P_2 V_2$:

$$
P \times (25\text{ cm}) \times A = \left(\frac{3}{2}P\right) \times L \times A
$$

$$
L = \frac{50}{3}\text{ cm}
$$

**Step 2: Find the wavelength and frequency of the fundamental mode.**

With a node at the rigid piston and an antinode at the open end, the minimum distance between them is $\frac{\lambda}{4}$:

$$
\frac{\lambda}{4} = L = \frac{50}{3}\text{ cm} \implies \lambda = \frac{200}{3}\text{ cm} = \frac{2}{3}\text{ m}
$$

Now calculate the frequency:

$$
f = \frac{v}{\lambda} = \frac{340}{2/3} = \frac{340 \times 3}{2} = 510\text{ Hz}
$$

---

### Example 3: Adjustable Water Level in a Vertical Glass Tube

The water level in a vertical glass tube $1.0\text{ m}$ long can be adjusted to any position in the tube. A tuning fork vibrating at $660\text{ Hz}$ is held just over the open top end of the tube. At what positions of the water level will there be resonance? Take the speed of sound as $330\text{ m/s}$.

**Idea / Strategy:** Resonance occurs when the air column above the water acts as a closed pipe (pressure antinode at the water surface, pressure node at the open top). Find all odd-harmonic air column lengths $l \le 1.0\text{ m}$, then subtract each from $1.0\text{ m}$ to get the water height.

**Step 1: Find the allowed air-column lengths.**

For resonance in a closed pipe, $l = n\frac{\lambda}{4} = n\left(\frac{v}{4f}\right)$ with $n = 1, 3, 5, \dots$:

$$
l_1 = 1 \times \frac{330}{4 \times 660} = 0.125\text{ m}
$$

The subsequent odd-harmonic lengths are:
- $l_2 = 3 l_1 = 0.375\text{ m}$
- $l_3 = 5 l_1 = 0.625\text{ m}$
- $l_4 = 7 l_1 = 0.875\text{ m}$
- $l_5 = 9 l_1 = 1.125\text{ m}$ (exceeds the $1.0\text{ m}$ tube length, so impossible)

**Step 2: Convert air-column lengths to water-level heights.**

Since water level $= 1.0\text{ m} - l$, resonance occurs at water levels of:
- $1.0 - 0.125 = 0.875\text{ m}$ (fundamental / 1st harmonic)
- $1.0 - 0.375 = 0.625\text{ m}$ (1st overtone / 3rd harmonic)
- $1.0 - 0.625 = 0.375\text{ m}$ (2nd overtone / 5th harmonic)
- $1.0 - 0.875 = 0.125\text{ m}$ (3rd overtone / 7th harmonic)

---

### Example 4: Finding End Correction in an Open Tube

A tube of a certain diameter and length $48\text{ cm}$ is open at both ends. Its fundamental frequency is found to be $320\text{ Hz}$, and the velocity of sound in air is $320\text{ m/s}$. Estimate the value of the end correction in $\text{cm}$.

**Idea / Strategy:** Because the tube is open at *both* ends, the end correction $e$ must be added twice once at each end making the effective length $L + 2e$.

**Step 1: Relate the fundamental frequency to the effective length.**

For the fundamental mode of an open pipe:

$$
\frac{\lambda}{2} = L + 2e \implies \lambda = 2(L + 2e)
$$

$$
f = \frac{v}{\lambda} = \frac{v}{2(L + 2e)}
$$

**Step 2: Substitute the given values and solve for $e$.**

Using $f = 320\text{ Hz}$, $v = 320\text{ m/s}$, and $L = 0.48\text{ m}$:

$$
320 = \frac{320}{2(L + 2e)} \implies L + 2e = 0.5\text{ m}
$$

$$
2e = 0.5\text{ m} - 0.48\text{ m} = 0.02\text{ m}
$$

$$
e = 0.01\text{ m} = 1\text{ cm}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Closed pipe frequency | $f_n = \frac{nv}{4L}$ ($n = 1, 3, 5, \dots$) | Odd harmonics only; $f_n$ in $\text{Hz}$, $v$ in $\text{m/s}$, $L$ in $\text{m}$ |
| Open pipe frequency | $f_n = \frac{nv}{2L}$ ($n = 1, 2, 3, \dots$) | All odd and even harmonics; $f_n$ in $\text{Hz}$, $L$ in $\text{m}$ |
| End correction | $e = 0.3d$ | $d$ = internal diameter of pipe ($\text{m}$ or $\text{cm}$) |
| Closed pipe with end correction | $\frac{n\lambda}{4} = L + e$ ($n = 1, 3, 5, \dots$) | Effective length is $L + e$ |
| Open pipe with end correction | $\frac{n\lambda}{2} = L + 2e$ ($n = 1, 2, 3, \dots$) | Effective length is $L + 2e$ |
| Resonance tube wavelength | $\lambda = 2(L_2 - L_1)$ | $L_1, L_2$ = first and second resonance air-column lengths |
| Speed of sound (resonance tube) | $v = 2f(L_2 - L_1)$ | $f$ = tuning fork frequency ($\text{Hz}$) |

---

## Common Mistakes and JEE Traps

| Trap / Mistake | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Overtone vs. Harmonic in a closed pipe** | Calling the 1st overtone of a closed pipe the "2nd harmonic" ($2f$). | In a closed pipe, even harmonics are absent. The 1st overtone has frequency $3f$, so it is the **3rd harmonic**. |
| **End correction in an open pipe** | Adding $e$ only once ($L + e$) for a tube open at both ends. | An open pipe has **two** open ends, so the effective length is $L + 2e$. |
| **Assuming $L_2 = 3L_1$ when end correction is non-zero** | Using $L_2 = 3L_1$ directly without accounting for $e$. | Including end correction, $L_2 + e = 3(L_1 + e)$, so $L_2 = 3L_1 + 2e$ (which is slightly greater than $3L_1$). |
| **Confusing water height with air-column length** | Plugging the height of water $h$ directly into $f = \frac{nv}{4L}$. | $L$ is always the length of the **air column** above the water, i.e., $L = L_{\text{tube}} - h$. |

---

## Quick Check (Try It Yourself)

1. A closed organ pipe has a length of $50\text{ cm}$ and the speed of sound in air is $340\text{ m/s}$. Neglecting end correction, find its fundamental frequency and the frequency of its first overtone.

<details>
<summary>Show Answer & Explanation</summary>

For a closed pipe, the fundamental frequency is:

$$
f = \frac{v}{4L} = \frac{340}{4 \times 0.50} = 170\text{ Hz}
$$

Since only odd harmonics are present, the first overtone is the third harmonic:

$$
f_1 = 3f = 3 \times 170 = 510\text{ Hz}
$$

</details>

2. An open organ pipe of length $47.6\text{ cm}$ has an internal diameter of $4\text{ cm}$. If the speed of sound in air is $330\text{ m/s}$, find its fundamental frequency including end correction.

<details>
<summary>Show Answer & Explanation</summary>

First calculate the end correction at each open end:

$$
e = 0.3d = 0.3 \times 4\text{ cm} = 1.2\text{ cm}
$$

Because both ends are open, the effective length is:

$$
L_{\text{eff}} = L + 2e = 47.6 + 2(1.2) = 50.0\text{ cm} = 0.50\text{ m}
$$

The fundamental frequency is:

$$
f = \frac{v}{2L_{\text{eff}}} = \frac{330}{2 \times 0.50} = 330\text{ Hz}
$$

</details>

3. In a resonance tube experiment using a $500\text{ Hz}$ tuning fork, the first two resonance air-column lengths are measured as $16\text{ cm}$ and $50\text{ cm}$. Find the speed of sound in air and the end correction of the tube.

<details>
<summary>Show Answer & Explanation</summary>

Using the resonance tube formula to eliminate $e$:

$$
v = 2f(L_2 - L_1) = 2 \times 500 \times (0.50 - 0.16) = 1000 \times 0.34 = 340\text{ m/s}
$$

The wavelength is $\lambda = 2(50 - 16) = 68\text{ cm}$, so $\frac{\lambda}{4} = 17\text{ cm}$. Since $L_1 + e = \frac{\lambda}{4}$:

$$
e = 17\text{ cm} - 16\text{ cm} = 1\text{ cm}
$$

</details>

