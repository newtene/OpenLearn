# Hydrogen Emission Spectrum and Spectral Series

## Introduction

Have you ever wondered how astronomers know what distant stars are made of without ever touching them? Every element emits its own unique barcode of light when energized, and hydrogen the simplest atom in the universe produces the cleanest barcode of all. Instead of a smooth rainbow, excited hydrogen gas emits sharp, discrete colored and invisible lines at very specific wavelengths.

Think of the hydrogen atom like a staircase with uneven steps. An electron normally rests on the bottom step, but when it absorbs energy, it jumps to a higher step. Because it cannot hover between steps, it can only drop down to lower steps by releasing exact packets of light photons whose colors correspond to the exact height differences between the steps.

**Prerequisites:** Before starting, you should be familiar with Bohr's model of the hydrogen atom, specifically that an electron in the $n$-th orbit has quantized energy $E_n = -\frac{13.6}{n^2}\text{ eV}$ (and $-13.6\frac{Z^2}{n^2}\text{ eV}$ for hydrogen-like ions), and that a photon's energy is related to its frequency $\nu$ and wavelength $\lambda$ by $E = h\nu = \frac{hc}{\lambda}$.

---

## How the Hydrogen Emission Spectrum Is Produced

Under normal conditions, the single electron in a hydrogen atom stays in its lowest energy state, the **ground state** ($n = 1$). When the atom acquires energy from an external source (such as an electric discharge or heat), the electron is promoted to a higher energy state. However, it is unstable there and **hardly stays in an excited state for more than $\sim 10^{-8}\text{ s}$**.

![Bohr model diagram showing an electron jumping to a lower orbit and emitting a photon](content/jee/chemistry/structure-of-atom/assets/bohr-atom-model.webp)
*Figure: Schematic of the Bohr atom model showing concentric electron orbits around the nucleus and a downward transition emitting a photon of energy equal to the orbit energy difference.*

When the atom de-excites by making a transition from an initial higher energy state $n_i$ to a lower final energy state $n_f$ (either a lower excited level or the ground state), it emits a single photon corresponding to a specific spectral line.

In the laboratory, this is observed using a simple optical setup:

```mermaid
flowchart LR
    A["H-gas excited by heating coil"] -->|"Emitted light"| B["Prism"]
    B -->|"Disperses light by wavelength"| C["Screen / Photographic Plate"]
    C -->|"Produces discrete lines"| D["Lyman, Balmer, Paschen Series"]
```

On the screen, instead of a continuous band of colors, we observe groups of sharp, well-separated spectral lines (labeled $1, 2, 3, \dots$ for the first, second, third lines, and so on) that gradually crowd closer and closer together toward the short-wavelength end of each group.

---

## Photon Energy and the Balmer-Rydberg Formula

### Intuition

Because the electron's energy levels are fixed, the energy of any emitted photon must equal the exact energy lost by the electron during its jump. A bigger jump releases a more energetic photon, which means a higher frequency and a **shorter wavelength**.

### Step-by-Step Derivation

Let $E_i$ be the initial energy of the atom before the transition (in state $n_i$) and $E_f$ be its final energy after the transition (in state $n_f$). By conservation of energy, the emitted photon has energy:

$$
h\nu = \frac{hc}{\lambda} = E_i - E_f
$$

In 1885, Swiss teacher Johann Balmer discovered an empirical formula for the visible lines of hydrogen ($n_f = 2$):

$$
\frac{1}{\lambda} = R\left(\frac{1}{2^2} - \frac{1}{n^2}\right), \quad n = 3, 4, 5, \dots
$$

where $R$ is the **Rydberg constant**:

$$
R = 1.097 \times 10^7\text{ m}^{-1} = 1.097 \times 10^{-3}\text{ \AA}^{-1}
$$

Multiplying both sides of Balmer's formula by $hc$ gives the photon energy:

$$
E = \frac{hc}{\lambda} = hcR\left(\frac{1}{2^2} - \frac{1}{n^2}\right) = \frac{Rhc}{2^2} - \frac{Rhc}{n^2}
$$

Comparing this directly with $E = E_i - E_f$ reveals the formula for the energy of the $n$-th orbit:

$$
E_n = -\frac{Rhc}{n^2}, \quad n = 1, 2, 3, \dots
$$

Generalizing this to a transition between any upper state $n_i$ and lower state $n_f$ gives the **Rydberg formula** for hydrogen:

$$
\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)
$$

*(Note: For hydrogen-like single-electron ions with atomic number $Z$, such as $\text{He}^+$ or $\text{Li}^{++}$, the energy levels scale as $E_n = -13.6\frac{Z^2}{n^2}\text{ eV}$, and the Rydberg formula includes a $Z^2$ factor: $\frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$. A very handy constant for photon energy conversions is $hc \approx 12400\text{ eV}\cdot\text{\AA} = 1240\text{ eV}\cdot\text{nm}$.)*

---

## The Five Spectral Series of Hydrogen

![Diagram of electron transitions in hydrogen showing the Lyman, Balmer, and Paschen series](content/jee/chemistry/structure-of-atom/assets/hydrogen-transitions.webp)
*Figure: Diagram of concentric Bohr energy shells in hydrogen illustrating downward electron transitions and wavelengths for the Lyman, Balmer, and Paschen spectral series.*

### Intuition

Every time an electron drops from any higher level and lands on the *same* destination level $n_f$, the emitted photons belong to the same family, called a **spectral series**. Because the energy gap between $n=1$ and $n=2$ ($10.2\text{ eV}$) is huge compared to the gaps between higher levels, each series sits in a distinct region of the electromagnetic spectrum.

```mermaid
flowchart TD
    S["Hydrogen Spectral Series"] --> L["Lyman: nf = 1 (Ultraviolet)"]
    S --> B["Balmer: nf = 2 (Visible)"]
    S --> P["Paschen: nf = 3 (Infrared)"]
    S --> Br["Brackett: nf = 4 (Infrared)"]
    S --> Pf["Pfund: nf = 5 (Infrared)"]
```

### Energy-Level Transitions ($n = 1$ to $n = 7$)

Consider the first seven energy levels of the hydrogen atom:
- $n = 1$: $-13.6\text{ eV}$
- $n = 2$: $-3.40\text{ eV}$
- $n = 3$: $-1.51\text{ eV}$
- $n = 4$: $-0.85\text{ eV}$
- $n = 5$: $-0.54\text{ eV}$
- $n = 6$: $-0.38\text{ eV}$
- $n = 7$: $-0.28\text{ eV}$

![Hydrogen energy levels](content/jee/chemistry/structure-of-atom/assets/hydrogen-energy-levels.webp)
*Figure: Hydrogen energy levels*

Depending on the final state $n_f$, the five named series are:

1. **Lyman Series ($n_f = 1$, Ultraviolet region):**
   

$$
\frac{1}{\lambda} = R\left(\frac{1}{1^2} - \frac{1}{n_i^2}\right), \quad n_i = 2, 3, 4, \dots
$$

2. **Balmer Series ($n_f = 2$, Visible region):**
   

$$
\frac{1}{\lambda} = R\left(\frac{1}{2^2} - \frac{1}{n_i^2}\right), \quad n_i = 3, 4, 5, \dots
$$

   The visible line with the longest wavelength (lowest frequency) is called **$H_\alpha$** ($n_i = 3 \to n_f = 2$), the next line is **$H_\beta$** ($n_i = 4 \to n_f = 2$), and so on. For $n_i = \infty$, the smallest wavelength of this series is $3646\text{ \AA}$.

3. **Paschen Series ($n_f = 3$, Infrared region):**
   

$$
\frac{1}{\lambda} = R\left(\frac{1}{3^2} - \frac{1}{n_i^2}\right), \quad n_i = 4, 5, 6, \dots
$$

4. **Brackett Series ($n_f = 4$, Infrared region):**
   

$$
\frac{1}{\lambda} = R\left(\frac{1}{4^2} - \frac{1}{n_i^2}\right), \quad n_i = 5, 6, 7, \dots
$$

5. **Pfund Series ($n_f = 5$, Infrared region):**
   

$$
\frac{1}{\lambda} = R\left(\frac{1}{5^2} - \frac{1}{n_i^2}\right), \quad n_i = 6, 7, 8, \dots
$$

---

## Series Limit and Selected Hydrogen Spectrum Lines

### What Is the Series Limit?

Within any spectral series, the **series limit** is defined as the line of that group having the **maximum photon energy** and the **minimum wavelength**. It corresponds to a transition starting from the ionization edge ($n_i = \infty$) down to the series' final state $n_f$. Conversely, the **first line** of a series ($n_i = n_f + 1 \to n_f$) has the minimum photon energy and the **maximum wavelength**.

![Logarithmic wavelength plot of the hydrogen spectral series from Lyman to Humphreys](content/jee/chemistry/structure-of-atom/assets/hydrogen-spectrum.webp)
*Figure: Hydrogen spectral lines separated by series (Lyman, Balmer, Paschen, Brackett, Pfund, and Humphreys) on a logarithmic wavelength axis, showing lines crowding toward each short-wavelength series limit.*

### Selected Lines of the Hydrogen Spectrum

| Name of Series | Line Number | Lower State | Upper State | Wavelength ($\text{nm}$) | Energy ($\text{eV}$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lyman** | I | $1$ | $2$ | $121.6$ | $10.2$ |
| **Lyman** | II | $1$ | $3$ | $102.6$ | $12.09$ |
| **Lyman** | III | $1$ | $4$ | $97$ | $12.78$ |
| **Lyman** | Series limit | $1$ | $\infty$ | $91.2$ | $13.6$ |
| **Balmer** | I ($H_\alpha$) | $2$ | $3$ | $656.3$ | $1.89$ |
| **Balmer** | II ($H_\beta$) | $2$ | $4$ | $486.1$ | $2.55$ |
| **Balmer** | III | $2$ | $5$ | $434.1$ | $2.86$ |
| **Balmer** | Series limit | $2$ | $\infty$ | $364.6$ | $3.41$ |
| **Paschen** | I | $3$ | $4$ | $1875.1$ | $0.66$ |
| **Paschen** | II | $3$ | $5$ | $1281.8$ | $0.97$ |
| **Paschen** | III | $3$ | $6$ | $1093.8$ | $1.13$ |
| **Paschen** | Series limit | $3$ | $\infty$ | $822$ | $1.51$ |

![Visible emission spectrum of hydrogen showing discrete colored Balmer lines with wavelengths](assets/hydrogen-visible-emission-spectrum.webp)
*Figure: Visible emission spectrum of hydrogen displaying the discrete colored Balmer lines against a dark background with their corresponding wavelengths labeled.*

---

## Total Number of Distinct Spectral Lines from the $n$-th State

### Intuition

If a sample of many hydrogen atoms is excited to level $n$, different atoms can cascade down to the ground state along different routes. One atom might jump straight from $n$ to $1$, while another might stop at intermediate levels along the way. How many distinct wavelengths can the sample emit in total?

### Step-by-Step Derivation

From the $n$-th state, an atom can transition downward to $(n - 1)$, $(n - 2)$, $\dots$, $2$, or $1$. That gives $(n - 1)$ possible transitions starting from level $n$.

Atoms that arrive at the $(n - 1)$-th state can then make $(n - 2)$ different downward transitions. Continuing this pattern down to the $2$-nd state (which has $1$ transition to $n=1$), the total number of distinct transitions (assuming all energy differences are unique) is:

$$
N = (n - 1) + (n - 2) + (n - 3) + \dots + 2 + 1
$$

Using the sum of the first $(n - 1)$ natural numbers (or equivalently choosing any $2$ levels out of $n$, $\binom{n}{2}$):

$$
N = \frac{n(n - 1)}{2}
$$

*(For example, from $n = 5$, a sample of hydrogen atoms can emit $\binom{5}{2} = \frac{5(4)}{2} = 10$ different photons.)*

---

## Worked Examples

### Example 1: Wavelength and Frequency of the $H_\beta$ Line (Easy)

Calculate (a) the wavelength and (b) the frequency of the $H_\beta$ line of the Balmer series for hydrogen.

**Idea / Strategy:** Identify the initial and final quantum numbers for the $H_\beta$ line ($n_i = 4 \to n_f = 2$), apply the Balmer-Rydberg formula to find $\lambda$, and then use $\nu = \frac{c}{\lambda}$.

**(a) Wavelength:**
The $H_\beta$ line of the Balmer series corresponds to the transition from $n = 4$ to $n = 2$. Using $R = 1.097 \times 10^7\text{ m}^{-1}$:

$$
\frac{1}{\lambda} = (1.097 \times 10^7\text{ m}^{-1})\left(\frac{1}{2^2} - \frac{1}{4^2}\right) = (1.097 \times 10^7)\left(\frac{1}{4} - \frac{1}{16}\right)
$$

$$
\frac{1}{\lambda} = (1.097 \times 10^7)\left(\frac{3}{16}\right) = 0.2056 \times 10^7\text{ m}^{-1}
$$

Taking the reciprocal:

$$
\lambda = \frac{1}{0.2056 \times 10^7} \approx 4.9 \times 10^{-7}\text{ m}
$$

**(b) Frequency:**
Using $c = 3.0 \times 10^8\text{ m/s}$:

$$
\nu = \frac{c}{\lambda} = \frac{3.0 \times 10^8\text{ m/s}}{4.9 \times 10^{-7}\text{ m}} \approx 6.12 \times 10^{14}\text{ Hz}
$$

---

### Example 2: Largest and Shortest Wavelengths in the Lyman Series (Easy)

Find the largest and shortest wavelengths in the Lyman series for hydrogen. In what region of the electromagnetic spectrum does this series lie?

**Idea / Strategy:** For the Lyman series, $n_f = 1$. The largest wavelength corresponds to the smallest energy jump ($n_i = 2 \to 1$), and the shortest wavelength corresponds to the series limit ($n_i = \infty \to 1$).

The transition equation for the Lyman series is:

$$
\frac{1}{\lambda} = R\left(\frac{1}{1^2} - \frac{1}{n^2}\right), \quad n = 2, 3, \dots
$$

**Largest wavelength ($n = 2$):**

$$
\frac{1}{\lambda_{\max}} = 1.097 \times 10^7 \left(1 - \frac{1}{4}\right) = 1.097 \times 10^7 \times \frac{3}{4} = 0.823 \times 10^7\text{ m}^{-1}
$$

$$
\lambda_{\max} = 1.2154 \times 10^{-7}\text{ m} = 1215\text{ \AA}
$$

**Shortest wavelength ($n = \infty$, series limit):**

$$
\frac{1}{\lambda_{\min}} = 1.097 \times 10^7 \left(1 - \frac{1}{\infty}\right) = 1.097 \times 10^7\text{ m}^{-1}
$$

$$
\lambda_{\min} = 0.911 \times 10^{-7}\text{ m} = 911\text{ \AA}
$$

Both wavelengths lie in the **ultraviolet (UV)** region of the electromagnetic spectrum.

---

### Example 3: Excitation and Emission in $\text{Li}^{++}$ (Medium)

(a) Find the wavelength of the radiation required to excite the electron in $\text{Li}^{++}$ ($Z = 3$) from the first to the third Bohr orbit.
(b) How many spectral lines are observed in the emission spectrum of the above excited system?

**Idea / Strategy:** Use $E_n = \frac{Z^2 E_0}{n^2}$ with $E_0 = -13.6\text{ eV}$ and $Z = 3$ to find the energy difference $E_3 - E_1$, then convert to wavelength using $\lambda = \frac{hc}{\Delta E}$. For part (b), count all downward transitions from $n = 3$.

**(a) Excitation wavelength:**
For $\text{Li}^{++}$ ($Z = 3$), the ground state energy ($n = 1$) is:

$$
E_1 = Z^2 E_0 = 9 \times (-13.6\text{ eV}) = -122.4\text{ eV}
$$

The energy in the third orbit ($n = 3$) is:

$$
E_3 = \frac{E_1}{3^2} = \frac{-122.4\text{ eV}}{9} = -13.6\text{ eV}
$$

The energy required to excite $\text{Li}^{++}$ from $n = 1$ to $n = 3$ is:

$$
\Delta E = E_3 - E_1 = -13.6\text{ eV} - (-122.4\text{ eV}) = 8 \times 13.6\text{ eV} = 108.8\text{ eV}
$$

Using $hc = 1240\text{ eV}\cdot\text{nm}$:

$$
\lambda = \frac{hc}{E_3 - E_1} = \frac{1240\text{ eV}\cdot\text{nm}}{108.8\text{ eV}} \approx 11.4\text{ nm}
$$

**(b) Number of emitted spectral lines:**
From $n = 3$, the possible downward transitions are $n = 3 \to n = 2$, $n = 3 \to n = 1$, and $n = 2 \to n = 1$ (matching $\frac{3(3-1)}{2} = 3$). Thus, **3 spectral lines** are observed in the emission spectrum.

---

### Example 4: Identifying a Hydrogen-Like Gas from Absorption and Emission (JEE Level)

A gas of hydrogen-like atoms can absorb radiation of $68\text{ eV}$. Consequently, the atoms emit radiations of only three different wavelengths, and all emitted wavelengths are equal to or smaller than that of the absorbed photon.
1. Determine the initial state of the gas atoms.
2. Identify the gas atoms (find $Z$).
3. Find the minimum wavelength of the emitted radiations.
4. Find the ionization energy and the corresponding wavelength for the gas atoms.

**Idea / Strategy:** Use the number of emitted lines ($3$) to find the upper excited state $n_f$ after absorption. Then use the condition $\lambda_{\text{emitted}} \le \lambda_{\text{absorbed}}$ (which means $E_{\text{emitted}} \ge E_{\text{absorbed}}$) to pin down the initial state $n_i$ before absorption.

**1. Initial state of the gas atoms:**
Since $3$ different wavelengths are emitted from the excited state $n$:

$$
\frac{n(n - 1)}{2} = 3 \implies n = 3
$$

So after absorbing $68\text{ eV}$, the atom jumps to the second excited state ($n_f = 3$). This means the initial state before absorption, $n_i$, could only be $1$ or $2$.
- If $n_i = 1$, the absorbed energy would be $E_3 - E_1$, which is the maximum possible transition energy among $n = 1, 2, 3$. Then the emitted lines ($3 \to 2$ and $2 \to 1$) would have *smaller* energy and *larger* wavelength than the absorbed photon, contradicting the given condition.
- If $n_i = 2$, the absorbed energy is $E_3 - E_2$. The emitted transitions ($3 \to 2$, $3 \to 1$, $2 \to 1$) all have energies $E_e \ge E_3 - E_2$ (since $E_2 - E_1 > E_3 - E_2$), so $\lambda_e \le \lambda_{\text{absorbed}}$.

Therefore, the initial state is **$n_i = 2$** (first excited state).

**2. Identify the gas atoms ($Z$):**
The absorbed energy corresponds to the transition $n = 2 \to n = 3$:

$$
E_3 - E_2 = 68\text{ eV}
$$

$$
13.6 Z^2 \left(\frac{1}{2^2} - \frac{1}{3^2}\right) = 68
$$

$$
13.6 Z^2 \left(\frac{1}{4} - \frac{1}{9}\right) = 13.6 Z^2 \left(\frac{5}{36}\right) = 68
$$

$$
Z^2 = \frac{68 \times 36}{13.6 \times 5} = \frac{5 \times 36}{5} = 36 \implies Z = 6
$$

Thus, the gas consists of **$\text{C}^{5+}$ ions** (carbon with atomic number $Z = 6$).

**3. Minimum wavelength of emitted radiations:**
The minimum wavelength corresponds to the maximum energy transition among the $3$ emitted lines, which is $n = 3 \to n = 1$:

$$
\Delta E_{\max} = E_3 - E_1 = (13.6)(6)^2 \left(1 - \frac{1}{9}\right) = 489.6 \times \frac{8}{9} = 435.2\text{ eV}
$$

$$
\lambda_{\min} = \frac{12400}{\Delta E_{\max}} = \frac{12400}{435.2} \approx 28.49\text{ \AA}
$$

**4. Ionization energy and its corresponding wavelength:**
The ionization energy (from the ground state $n = 1$ to $n = \infty$) is:

$$
\text{IE} = 13.6 Z^2 = (13.6)(6)^2 = 489.6\text{ eV}
$$

The corresponding wavelength is:

$$
\lambda_{\text{IE}} = \frac{12400}{489.6} \approx 25.33\text{ \AA}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Photon Energy** | $h\nu = \frac{hc}{\lambda} = E_i - E_f$ | $hc \approx 12400\text{ eV}\cdot\text{\AA} = 1240\text{ eV}\cdot\text{nm}$ |
| **Rydberg Formula (H)** | $\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$ | $R = 1.097 \times 10^7\text{ m}^{-1}$; $n_i > n_f$ |
| **Rydberg Formula (H-like)** | $\frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$ | $Z$ = atomic number of single-electron ion |
| **Orbit Energy** | $E_n = -\frac{Rhc}{n^2} = -13.6\frac{Z^2}{n^2}\text{ eV}$ | Negative sign indicates bound state |
| **Series Limit** | $n_i = \infty \to n_f$ | Maximum photon energy, minimum wavelength ($\lambda_{\min}$) |
| **First Line of Series** | $n_i = n_f + 1 \to n_f$ | Minimum photon energy, maximum wavelength ($\lambda_{\max}$) |
| **Distinct Spectral Lines** | $N = \frac{n(n - 1)}{2}$ | Total lines emitted from a sample excited to state $n$ |

---

## Common Mistakes and JEE Traps

1. **Confusing "First Line" with "Shortest Wavelength":**
   - **Wrong:** Assuming the first line of a series ($n_i = n_f + 1 \to n_f$) has the shortest wavelength because it is the smallest transition.
   - **Right:** A smaller transition means *smaller energy* ($\Delta E$), which means *longer wavelength* ($\lambda = \frac{hc}{\Delta E}$). The first line always has the **maximum wavelength** ($\lambda_{\max}$), while the series limit ($n_i = \infty \to n_f$) has the **minimum wavelength** ($\lambda_{\min}$).

2. **Miscounting "Excited State" Quantum Numbers:**
   - **Wrong:** Taking "second excited state" as $n = 2$.
   - **Right:** $n = 1$ is the ground state, $n = 2$ is the *first* excited state, and $n = 3$ is the *second* excited state. In general, the $k$-th excited state is $n = k + 1$.

3. **Forgetting $Z^2$ for Hydrogen-Like Ions:**
   - **Wrong:** Using $\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)$ for $\text{He}^+$ or $\text{Li}^{++}$.
   - **Right:** Always multiply by $Z^2$ for single-electron ions ($Z = 2$ for $\text{He}^+$, $Z = 3$ for $\text{Li}^{++}$, $Z = 6$ for $\text{C}^{5+}$).

4. **Using $\frac{n(n-1)}{2}$ for a Single Atom:**
   - **Wrong:** Saying a *single* hydrogen atom in state $n = 4$ emits $6$ photons.
   - **Right:** $\frac{n(n-1)}{2}$ gives the maximum number of distinct wavelengths emitted by a **sample** of many atoms. A single atom jumping down from $n = 4$ to $n = 1$ can emit at most $n - 1 = 3$ photons (e.g., $4 \to 3 \to 2 \to 1$).

---

## Quick Check (Try It Yourself)

1. **Balmer Series Region and Lines:** Which transition in the hydrogen atom produces the $H_\alpha$ line, and in which region of the electromagnetic spectrum does it lie?

<details>
<summary>Show Answer & Explanation</summary>

The $H_\alpha$ line is produced by the transition from **$n_i = 3$ to $n_f = 2$**, and it lies in the **visible** region (at $656.3\text{ nm}$). It is the first line of the Balmer series and has the longest wavelength (lowest frequency) in that series.

</details>

2. **Counting Spectral Lines:** How many distinct spectral lines are observed when a sample of hydrogen atoms is excited to the third excited state?

<details>
<summary>Show Answer & Explanation</summary>

The third excited state corresponds to $n = 4$. The total number of distinct spectral lines is:

$$N = \frac{n(n - 1)}{2} = \frac{4(4 - 1)}{2} = 6$$

</details>

3. **Series Limit Comparison:** Which has a shorter wavelength: the series limit of the Lyman series or the series limit of the Balmer series?

<details>
<summary>Show Answer & Explanation</summary>

The **Lyman series limit** ($91.2\text{ nm}$ or $911\text{ \AA}$, $\Delta E = 13.6\text{ eV}$) has a much shorter wavelength than the Balmer series limit ($364.6\text{ nm}$ or $3646\text{ \AA}$, $\Delta E = 3.41\text{ eV}$) because the energy drop to $n_f = 1$ is four times larger than the energy drop to $n_f = 2$.

</details>

