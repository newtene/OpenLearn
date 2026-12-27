## Introduction

When a guitarist plucks a string, a violinist draws a bow, or a student tunes a laboratory **sonometer**, the string does not simply carry a single pulse away into the distance. Instead, waves race toward the supports, reflect back, and overlap with incoming waves to form a **standing wave** a stable, singing vibration pattern locked between the ends of the string.

Think of jumping rope held by two friends. If you shake it at just the right rhythm, the rope forms one big smooth arc, or two equal arcs with a still point in the middle, or three arcs never anything in between. Only specific frequencies "fit" the length of the rope. Understanding why only these discrete frequencies exist, and how they depend on tension, length, thickness, and material, is the heart of stretched-string vibrations and sonometer experiments.

Before diving in, make sure you are comfortable with two foundational ideas from earlier in this chapter:
- **Wave speed on a stretched string:** $v = \sqrt{\frac{T}{\mu}}$, where $T$ is the tension in the string and $\mu$ is its linear mass density (mass per unit length).
- **Standing wave spacing:** Adjacent nodes (points of permanent zero displacement) are separated by $\frac{\lambda}{2}$, adjacent antinodes (points of maximum amplitude) are separated by $\frac{\lambda}{2}$, and the distance between a node and the nearest antinode is $\frac{\lambda}{4}$.

## Boundary Conditions for Standing Waves on a String

### Fixed-Fixed vs. Fixed-Free Ends

When a transverse harmonic wave travels along a string under tension, it reflects at the boundaries. The interference of the incident and reflected waves produces a stationary transverse wave whose shape is dictated by what happens at the two ends:

![Standing wave resonance with one end fixed as a node and the other end free as an antinode](assets/fixed-free-resonance.webp)
*Figure: Standing wave with one end fixed and one end free: the fixed end is a node and the free end is an antinode.*

![Standing wave resonance on a string with both ends fixed showing nodes at both boundaries](assets/fixed-fixed-resonance.webp)
*Figure: Standing wave with both ends fixed: both boundaries remain permanent nodes.*

- **Both ends fixed:** If both ends of the string are rigidly clamped, neither end can move. Therefore, **both ends must always be nodes**. Every allowed standing wave pattern must fit an integer number of half-wavelengths ($\frac{\lambda}{2}$) between the two fixed supports.
- **One end fixed, one end free:** If one end is rigidly clamped and the other end is free to move transversely (for example, attached to a light ring sliding smoothly on a vertical rod), the fixed end is a **node**, while the free end has maximum displacement and is an **antinode**.

In laboratory sonometers and stringed instruments, both ends are fixed (either by clamps, bridges, or a pulley), so we focus primarily on the fixed-fixed boundary condition.

## Normal Modes of a String Fixed at Both Ends

Because both ends are nodes and the distance between consecutive nodes is $\frac{\lambda}{2}$, a string of length $L$ can only sustain standing waves whose wavelengths allow an exact whole number of loops (segments) to fit between $x = 0$ and $x = L$.

![Illustration of fundamental mode and harmonic overtones on a stretched string fixed at both ends](assets/harmonic-partials-strings-svg.webp)
*Figure: Normal modes (harmonics) of a stretched string fixed at both ends, showing increasing numbers of loops and nodes.*

### Fundamental Mode (First Harmonic)

In the simplest possible vibration pattern, the string vibrates in **one single loop**. The two ends are nodes, and the midpoint is an antinode. Since the entire length $L$ spans just one node-to-node segment:

$$
L = \frac{\lambda_1}{2} \implies \lambda_1 = 2L
$$

Using $v = f_1 \lambda_1$, the **fundamental frequency** (or **first harmonic**) is:

$$
f_1 = \frac{v}{2L}
$$

This is the lowest natural frequency at which the string can vibrate.

### Second Harmonic (First Overtone)

The same string under the same tension can also vibrate in **two equal loops**, with an additional node appearing right at the center of the string. Now two half-wavelengths fit into $L$:

$$
L = 2\left(\frac{\lambda_2}{2}\right) = \lambda_2
$$

The frequency of this mode is:

$$
f_2 = \frac{v}{\lambda_2} = \frac{v}{L} = 2f_1
$$

This frequency $f_2$ is called the **second harmonic** or the **first overtone**.

### Third Harmonic (Second Overtone)

If the string vibrates in **three equal loops**, there are two internal nodes in addition to the two fixed-end nodes. Fitting three half-wavelengths into $L$ gives:

$$
L = \frac{3\lambda_3}{2} \implies \lambda_3 = \frac{2L}{3}
$$

The corresponding frequency is:

$$
f_3 = \frac{v}{\lambda_3} = \frac{3v}{2L} = 3f_1
$$

This frequency $f_3$ is called the **third harmonic** or the **second overtone**.

### Generalizing to the $n$th Harmonic

In general, if the string vibrates in $n$ loops ($n = 1, 2, 3, \dots$), then $n$ half-wavelengths fit along the length $L$:

$$
L = n\left(\frac{\lambda_n}{2}\right) \implies \lambda_n = \frac{2L}{n}
$$

Substituting the wave speed $v = \sqrt{\frac{T}{\mu}}$ into $f_n = \frac{v}{\lambda_n}$ gives the natural frequencies of a stretched string:

$$
f_n = \frac{nv}{2L} = \frac{n}{2L}\sqrt{\frac{T}{\mu}} \quad (n = 1, 2, 3, \dots)
$$

Writing $f = f_1 = \frac{1}{2L}\sqrt{\frac{T}{\mu}}$ for the fundamental (minimum) frequency, we see that $f_n = nf$. All higher natural frequencies are **integral multiples** of the fundamental frequency ($f, 2f, 3f, \dots$), forming a complete harmonic series.

When a string vibrates in its $n$th harmonic:
- The number of loops (or antinodes) is $n$.
- The total number of nodes (including the two at the fixed ends) is $n + 1$.
- Because a string possesses this entire series of natural frequencies, exciting it with a tuning fork (or any vibrating body) produces **resonance** whenever the driving frequency coincides with *any* one of its natural frequencies.

### Summary of Normal Modes for a Fixed-End String

Before jumping into calculations, it helps to see how the harmonic number, overtone label, loop count, node count, frequency, and wavelength all march together in lockstep:

| Harmonic | Mode | Antinodes or Loops | Nodes (Including Ends) | Frequency | Wavelength |
| :--- | :--- | :--- | :--- | :--- | :--- |
| First | Fundamental | $1$ | $2$ | $f$ | $\frac{2L}{1}$ |
| Second | I overtone | $2$ | $3$ | $2f$ | $\frac{2L}{2}$ |
| Third | II overtone | $3$ | $4$ | $3f$ | $\frac{2L}{3}$ |
| $\dots$ | $\dots$ | $\dots$ | $\dots$ | $\dots$ | $\dots$ |
| $n$th | $(n - 1)$th overtone | $n$ | $n + 1$ | $nf$ | $\frac{2L}{n}$ |

## Mersenne's Laws of Vibrating Strings and Sonometer Forms

How can a musician or experimenter change the pitch of a string? Looking at the fundamental frequency formula:

$$
f = \frac{1}{2L}\sqrt{\frac{T}{\mu}}
$$

we immediately see three direct proportionalities, known as **Mersenne's laws of vibrating strings**:

1. **Law of length:** $f \propto \frac{1}{L}$ when tension $T$ and linear mass density $\mu$ are constant (shorter strings produce higher pitch).
2. **Law of tension:** $f \propto \sqrt{T}$ when length $L$ and $\mu$ are constant (tighter strings produce higher pitch).
3. **Law of mass:** $f \propto \frac{1}{\sqrt{\mu}}$ when length $L$ and tension $T$ are constant (thinner/lighter strings produce higher pitch).

### Useful Alternate Forms for Sonometer Problems

In many problems, instead of $\mu$ directly, you are given either the **total mass** $M$ of the wire of length $L$, or its **radius** $r$ and **material density** $\rho$. Let us derive both forms step by step.

- **In terms of total mass $M$:** Since $\mu = \frac{M}{L}$,

$$
f = \frac{1}{2L}\sqrt{\frac{T}{M/L}} = \frac{1}{2}\sqrt{\frac{T}{ML}}
$$

- **In terms of radius $r$ and density $\rho$:** For a cylindrical wire of radius $r$, cross-sectional area $A = \pi r^2$, so the mass per unit length is $\mu = \rho A = \pi r^2 \rho$. Substituting this into the fundamental frequency formula gives:

$$
f = \frac{1}{2L}\sqrt{\frac{T}{\pi r^2 \rho}} = \frac{1}{2Lr}\sqrt{\frac{T}{\pi \rho}}
$$

Notice how cleanly this shows that for wires of the same material and tension, $f \propto \frac{1}{Lr}$.

## Composite Strings (Two Wires Joined in Series)

Suppose two strings of different lengths ($L_1, L_2$), cross-sections, and densities ($\mu_1, \mu_2$) are joined end-to-end and stretched under the **same tension** $T$ throughout. When the composite string is driven to form standing waves such that **the joint is a node**, each section vibrates with its own integer number of loops ($n_1$ loops in the first section and $n_2$ loops in the second section) at the **same common frequency** $f_C$:

$$
f_C = n_1 f_1 = n_2 f_2
$$

where $f_1 = \frac{1}{2L_1}\sqrt{\frac{T}{\mu_1}}$ and $f_2 = \frac{1}{2L_2}\sqrt{\frac{T}{\mu_2}}$ are the individual fundamental frequencies of the two segments.

To find the **lowest common fundamental frequency** $f_C$, we take the ratio $\frac{n_1}{n_2} = \frac{f_2}{f_1}$ and reduce it to its **simplest integer ratio** (coprime integers). Higher harmonics of the composite string are then integral multiples of $f_C$.

## Worked Examples

### Example 1: Changing Tension and Length on a Sonometer Wire

**Problem:** The fundamental frequency of a sonometer wire increases by $6\text{ Hz}$ if its tension is increased by $44\%$ keeping the length constant. Find the change in the fundamental frequency of the sonometer wire when the length of the wire is increased by $20\%$ keeping the original tension in the wire.

**Idea / Strategy:** Use Mersenne's laws directly as ratios: first $f \propto \sqrt{T}$ at constant $L$ and $\mu$ to find the original frequency $f$, then $f \propto \frac{1}{L}$ at constant $T$ and $\mu$ to find the new frequency.

**Step 1: Find the original fundamental frequency $f$**
When the length and linear mass density are kept constant, $f \propto \sqrt{T}$, so:

$$
\frac{f'}{f} = \sqrt{\frac{T'}{T}}
$$

Here $f' = f + 6\text{ Hz}$ and $T' = T + 0.44T = 1.44T$. Substituting these values:

$$
\frac{f + 6}{f} = \sqrt{\frac{1.44T}{T}} = 1.2
$$

$$
f + 6 = 1.2f \implies 0.2f = 6 \implies f = 30\text{ Hz}
$$

**Step 2: Find the new frequency $f''$ when length increases by $20\%$**
Now, keeping the original tension $T$ constant, $f \propto \frac{1}{L}$:

$$
\frac{f''}{f} = \frac{L}{L''}
$$

With $L'' = L + 0.20L = 1.20L$:

$$
f'' = \frac{30}{1.20} = 25\text{ Hz}
$$

**Step 3: Compute the change in frequency**

$$
\Delta f = f'' - f = 25 - 30 = -5\text{ Hz}
$$

Thus, the fundamental frequency decreases by $5\text{ Hz}$.

---

### Example 2: Comparing Two Steel Strings of Different Radii

**Problem:** Two strings $A$ (length $L_1$) and $B$ (length $L_2$) are made of steel and are kept under the same tension. If $A$ has a radius twice that of $B$, what should be the value of $\frac{L_2}{L_1}$ for them to have the same fundamental frequencies? What should be the value of $\frac{L_2}{L_1}$ if the first overtone of $A$ equals the third harmonic of $B$?

**Idea / Strategy:** Both strings have the same material density $\rho$ and tension $T$, so use $f = \frac{1}{2Lr}\sqrt{\frac{T}{\pi \rho}}$ with $r_A = r$ and $r_B = \frac{r}{2}$.

**Step 1: Write the fundamental frequencies of strings $A$ and $B$**
For string $A$ (radius $r$):

$$
f_A = \frac{1}{2L_1}\sqrt{\frac{T}{\pi r^2 \rho}}
$$

For string $B$ (radius $\frac{r}{2}$):

$$
f_B = \frac{1}{2L_2}\sqrt{\frac{T}{\pi \left(\frac{r}{2}\right)^2 \rho}} = \frac{1}{2L_2}\sqrt{\frac{4T}{\pi r^2 \rho}} = \frac{2}{2L_2}\sqrt{\frac{T}{\pi r^2 \rho}}
$$

**Step 2: Case 1   Same fundamental frequencies ($f_A = f_B$)**

$$
\frac{1}{2L_1}\sqrt{\frac{T}{\pi r^2 \rho}} = \frac{1}{2L_2}\sqrt{\frac{4T}{\pi r^2 \rho}}
$$

Canceling the common factors gives:

$$
\frac{1}{L_1} = \frac{2}{L_2} \implies \frac{L_2}{L_1} = 2
$$

**Step 3: Case 2   First overtone of $A$ equals third harmonic of $B$**
The first overtone of $A$ is its second harmonic, $2f_A$. The third harmonic of $B$ is $3f_B$. Setting $2f_A = 3f_B$:

$$
2\left(\frac{1}{2L_1}\sqrt{\frac{T}{\pi r^2 \rho}}\right) = 3\left(\frac{1}{2L_2}\sqrt{\frac{4T}{\pi r^2 \rho}}\right)
$$

Simplifying both sides:

$$
\frac{1}{L_1}\sqrt{\frac{T}{\pi r^2 \rho}} = \frac{3}{L_2}\sqrt{\frac{T}{\pi r^2 \rho}} \implies \frac{L_2}{L_1} = 3
$$

---

### Example 3: Composite Metallic Strings Over a Pulley

**Problem:** Two metallic strings $A$ and $B$ of different materials are connected in series forming a joint. The strings have similar cross-sectional area. The length of $A$ is $l_A = 0.3\text{ m}$ and that of $B$ is $l_B = 0.75\text{ m}$. One end of the combined string is tied to a rigid support and the other end is loaded with a block of mass $m$ passing over a frictionless pulley. Transverse waves are set up in the combined string using an external source of variable frequency. Calculate (i) the lowest frequency for which standing waves are observed such that the joint is a node and (ii) the total number of antinodes at this frequency. The densities of $A$ and $B$ are $6.3 \times 10^3\text{ kg/m}^3$ and $2.8 \times 10^3\text{ kg/m}^3$ respectively.

**Idea / Strategy:** Since both strings share the same tension $T$ and cross-sectional area $A_{\text{cs}}$, equate their frequencies $p f_A = q f_B$ to find the simplest integer ratio $\frac{p}{q}$ of loops in each segment.

**Step 1: Relate the loop numbers $p$ and $q$**
If string $A$ vibrates with $p$ loops and string $B$ vibrates with $q$ loops at the same frequency:

$$
\frac{p}{2l_A}\sqrt{\frac{T}{\mu_A}} = \frac{q}{2l_B}\sqrt{\frac{T}{\mu_B}}
$$

Since $\mu = \rho A_{\text{cs}}$ and $A_{\text{cs}}$ and $T$ are identical for both segments:

$$
\frac{p}{q} = \frac{l_A}{l_B}\sqrt{\frac{\mu_A}{\mu_B}} = \frac{l_A}{l_B}\sqrt{\frac{\rho_A}{\rho_B}}
$$

Substituting the given values:

$$
\frac{p}{q} = \frac{0.3}{0.75}\sqrt{\frac{6.3 \times 10^3}{2.8 \times 10^3}} = \frac{2}{5}\sqrt{\frac{9}{4}} = \frac{2}{5} \times \frac{3}{2} = \frac{3}{5}
$$

**Step 2: Address parts (i) and (ii)**
- For the **lowest** common frequency, we take the smallest coprime integers: $p = 3$ loops in $A$ and $q = 5$ loops in $B$.
- **(i) Lowest frequency:** The numerical value of the frequency **cannot be calculated** because the tension $T$ (or the hanging mass $m$ and cross-sectional area) is not provided in the problem.
- **(ii) Total number of antinodes:** Each loop contains one antinode, so:

$$
\text{Total antinodes} = p + q = 3 + 5 = 8
$$

(Also note that the total number of nodes, including the two at the ends, is $8 + 1 = 9$.)

---

### Example 4: Aluminium–Copper Compound Sonometer Wire

**Problem:** An aluminium wire of cross-sectional area $1 \times 10^{-6}\text{ m}^2$ is joined to a copper wire of the same cross-section. This compound wire is stretched on a sonometer, pulled by a weight of $10\text{ kg}$. The total length of the compound wire between the two bridges is $1.5\text{ m}$, of which the aluminium wire is $0.6\text{ m}$ and the rest is copper wire. Transverse vibrations are set up in the wire using an external force of variable frequency. Find the lowest frequency of excitation for which standing waves are formed such that the joint in the wire is a node. What is the total number of nodes observed at this frequency excluding the two at the ends of the wire? (Density of aluminium $= 2.6 \times 10^3\text{ kg/m}^3$, density of copper $= 1.0401 \times 10^4\text{ kg/m}^3$, and $g = 9.8\text{ m/s}^2$.)

**Idea / Strategy:** Find the length of the copper segment, equate $n_A f_A = n_C f_C$ to determine the smallest integer loop counts $n_A$ and $n_C$, then compute the frequency using $T = 10g$.

**Step 1: Determine lengths and fundamental frequencies**
The length of the aluminium wire is $L_A = 0.6\text{ m}$, so the length of the copper wire is:

$$
L_C = 1.5 - 0.6 = 0.9\text{ m}
$$

The tension throughout the compound wire is $T = Mg = 10 \times 9.8 = 98\text{ N}$. With $\mu = \rho A$:

$$
f_A = \frac{1}{2L_A}\sqrt{\frac{T}{\rho_A A}}, \quad f_C = \frac{1}{2L_C}\sqrt{\frac{T}{\rho_C A}}
$$

**Step 2: Find the loop ratio $\frac{n_A}{n_C}$**
For the joint to be a node, $f = n_A f_A = n_C f_C$:

$$
\frac{n_A}{2 \times 0.6}\sqrt{\frac{T}{A \times 2.6 \times 10^3}} = \frac{n_C}{2 \times 0.9}\sqrt{\frac{T}{A \times 1.0401 \times 10^4}}
$$

$$
\frac{n_A}{n_C} = \frac{0.6}{0.9}\sqrt{\frac{2.6 \times 10^3}{1.0401 \times 10^4}} \approx \frac{2}{3}\sqrt{\frac{2.6}{10.4}} = \frac{2}{3} \times \frac{1}{2} = \frac{1}{3}
$$

For the lowest common frequency, $n_A = 1$ (aluminium vibrates in its fundamental mode with $1$ loop) and $n_C = 3$ (copper vibrates in its 3rd harmonic / 2nd overtone with $3$ loops).

**Step 3: Calculate the lowest frequency and internal nodes**

$$
f = f_A = \frac{1}{2 \times 0.6}\sqrt{\frac{10 \times 9.8}{10^{-6} \times 2.6 \times 10^3}} \approx 161.8\text{ Hz}
$$

There are $1 + 3 = 4$ loops in total, which means there are $4 + 1 = 5$ total nodes (the two ends, the joint, and two internal nodes in the copper wire). Excluding the two nodes at the ends:

$$
\text{Internal nodes} = 5 - 2 = 3
$$

---

### Example 5: Finding Maximum Amplitude and Harmonic from Equal-Amplitude Points

**Problem:** A string $120\text{ cm}$ in length sustains a standing wave, with the points of the string at which the displacement amplitude is equal to $2\text{ mm}$ being separated by $15.0\text{ cm}$. Find the maximum displacement amplitude. Also find the harmonic corresponding to this wave.

**Idea / Strategy:** On a standing wave, points of equal amplitude are spaced symmetrically around nodes and antinodes. Four consecutive equal-amplitude points span one full wavelength $\lambda$, which then gives both the harmonic $n$ and the distance of each point from the nearest node.

**Step 1: Find the wavelength $\lambda$ and the harmonic $n$**
If consecutive points along the string with the same displacement amplitude $a = 2\text{ mm}$ are separated by $15.0\text{ cm}$, then spanning four such intervals covers one complete wavelength:

$$
\lambda = 4 \times 15.0\text{ cm} = 60\text{ cm}
$$

For a string of length $L = 120\text{ cm}$ fixed at both ends, $\lambda = \frac{2L}{n}$, so:

$$
n = \frac{2L}{\lambda} = \frac{2 \times 120}{60} = 4
$$

Thus, the standing wave corresponds to the **4th harmonic**.

**Step 2: Find the maximum displacement amplitude $A$**
Because consecutive equal-amplitude points on either side of a node are $15.0\text{ cm}$ apart, the distance from the node to the nearest such point is $x = \frac{15.0}{2} = 7.5\text{ cm}$. Taking the node as the origin ($x = 0$), the standing-wave amplitude at position $x$ is:

$$
a = A\sin(kx)
$$

where $a = 2\text{ mm}$ and $k = \frac{2\pi}{\lambda} = \frac{2\pi}{60}\text{ cm}^{-1}$. Substituting these values:

$$
2 = A\sin\left(\frac{2\pi}{60} \times 7.5\right) = A\sin\left(\frac{\pi}{4}\right) = \frac{A}{\sqrt{2}}
$$

$$
A = 2\sqrt{2}\text{ mm}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Wave speed on a string | $v = \sqrt{\frac{T}{\mu}}$ | $T$ in $\text{N}$, $\mu$ in $\text{kg/m}$, $v$ in $\text{m/s}$ |
| $n$th harmonic wavelength (both ends fixed) | $\lambda_n = \frac{2L}{n}$ | $L$ in $\text{m}$, $n = 1, 2, 3, \dots$ |
| $n$th harmonic frequency (both ends fixed) | $f_n = n f_1 = \frac{n}{2L}\sqrt{\frac{T}{\mu}}$ | $f_n$ in $\text{Hz}$; $n$ loops, $n + 1$ nodes |
| Fundamental frequency (with total mass $M$) | $f_1 = \frac{1}{2}\sqrt{\frac{T}{ML}}$ | $M$ is total mass of string of length $L$ |
| Fundamental frequency (with radius $r$, density $\rho$) | $f_1 = \frac{1}{2Lr}\sqrt{\frac{T}{\pi \rho}}$ | $r$ in $\text{m}$, $\rho$ in $\text{kg/m}^3$ |
| Composite string common frequency | $f_C = n_1 f_1 = n_2 f_2$ | Joint is a node; $n_1, n_2$ are coprime for lowest $f_C$ |

## Common Mistakes and JEE Traps

1. **Confusing harmonic number with overtone number:**
   - **Wrong:** Thinking the "2nd overtone" is the 2nd harmonic ($2f_1$).
   - **Right:** For a string fixed at both ends, all harmonics exist, so the **$k$th overtone is the $(k + 1)$th harmonic**. The 1st overtone is the 2nd harmonic ($2f_1$), and the 2nd overtone is the 3rd harmonic ($3f_1$).

2. **Forgetting to square-root when using Mersenne's law of tension:**
   - **Wrong:** Saying that increasing tension $T$ by $44\%$ increases the frequency by $44\%$.
   - **Right:** Since $f \propto \sqrt{T}$, a $44\%$ increase in $T$ means $T' = 1.44T$, so $f' = \sqrt{1.44}\,f = 1.2f$ only a $20\%$ increase in frequency.

3. **Counting internal nodes vs. total nodes:**
   - **Wrong:** Reporting $n + 1$ when a question asks for nodes *excluding* the ends (as in Example 4).
   - **Right:** A string vibrating in $n$ loops has $n$ antinodes, $n + 1$ **total** nodes, and $(n + 1) - 2 = n - 1$ **internal** nodes.

4. **Using non-coprime integers for a composite string's lowest frequency:**
   - **Wrong:** If $\frac{n_1}{n_2} = \frac{6}{10}$, taking $n_1 = 6$ and $n_2 = 10$.
   - **Right:** Always reduce $\frac{n_1}{n_2}$ to its simplest integer ratio ($\frac{3}{5}$ here) to get the *lowest* common frequency $f_C$.

## Quick Check (Try It Yourself)

1. A stretched string fixed at both ends vibrates in its third overtone. How many loops (antinodes) and how many total nodes does it have, and what is its wavelength in terms of length $L$?

<details>
<summary>Show Answer & Explanation</summary>

The third overtone corresponds to the fourth harmonic ($n = 4$).

- Number of loops (antinodes) $= n = 4$.
- Total number of nodes (including the two fixed ends) $= n + 1 = 5$.
- Wavelength:

$$\lambda_4 = \frac{2L}{4} = \frac{L}{2}$$

</details>

2. Two wires of the same material and same length are stretched under the same tension. Wire $X$ has radius $2\text{ mm}$ and wire $Y$ has radius $1\text{ mm}$. What is the ratio of their fundamental frequencies $\frac{f_X}{f_Y}$?

<details>
<summary>Show Answer & Explanation</summary>

From $f = \frac{1}{2Lr}\sqrt{\frac{T}{\pi \rho}}$, when $L$, $T$, and $\rho$ are the same for both wires, $f \propto \frac{1}{r}$.

Therefore:

$$\frac{f_X}{f_Y} = \frac{r_Y}{r_X} = \frac{1\text{ mm}}{2\text{ mm}} = \frac{1}{2}$$

</details>

3. A composite wire made of two segments $P$ ($L_P = 0.4\text{ m}$) and $Q$ ($L_Q = 0.6\text{ m}$) of equal cross-sectional area is stretched between two fixed supports. The density of $P$ is $4$ times the density of $Q$. For the lowest common frequency with the joint as a node, how many loops form in $P$ and in $Q$?

<details>
<summary>Show Answer & Explanation</summary>

Equating the frequencies in both segments ($n_P f_P = n_Q f_Q$) with equal tension and cross-sectional area:

$$\frac{n_P}{n_Q} = \frac{L_P}{L_Q}\sqrt{\frac{\rho_P}{\rho_Q}} = \frac{0.4}{0.6}\sqrt{\frac{4}{1}} = \frac{2}{3} \times 2 = \frac{4}{3}$$

Since $4$ and $3$ are coprime, at the lowest common frequency segment $P$ forms **$4$ loops** and segment $Q$ forms **$3$ loops**.

</details>

