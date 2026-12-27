# Hydrogen Spectrum and Rydberg Formula

## Introduction

When you look at a neon sign glowing bright red-orange or a streetlamp shining yellow, you are seeing atoms release light at very specific colors. Unlike a glowing lightbulb filament that produces a smooth, continuous rainbow, an excited gas of hydrogen atoms emits only a handful of sharp, isolated colored lines like a unique barcode printed by nature.

Understanding this "atomic barcode" is what led scientists to unlock the quantized structure of the atom. By measuring the exact wavelengths of these lines, physicists discovered that electrons cannot orbit at arbitrary distances; instead, they occupy fixed energy levels and release or absorb light only when jumping between them.

**Prerequisites:** Before starting this lesson, you should be familiar with Planck's quantum relation ($E = h\nu = \frac{hc}{\lambda}$) and the basic postulates of the Bohr atomic model, including the energy of an electron in the $n$-th orbit.

## Atomic Emission and the Hydrogen Line Spectrum

When a sample of excited hydrogen atoms (at low pressure under electric excitation) emits light and that light is passed through a prism, it separates into discrete wavelengths rather than a continuous band. A photographic recording of these separated wavelengths is called an **emission line spectrum**.

Even though a single hydrogen atom can only be in one excited state at any given instant, a macroscopic sample contains an enormous number of atoms distributed across all possible excited states. As electrons in different atoms fall back down to lower energy states, they emit photons of specific energies, producing the characteristic set of sharp lines.

Spectroscopic analysis is so reliable that elements such as rubidium ($\text{Rb}$), caesium ($\text{Cs}$), thallium ($\text{Tl}$), indium ($\text{In}$), gallium ($\text{Ga}$), and scandium ($\text{Sc}$) were discovered by analyzing their minerals, and helium ($\text{He}$) was first discovered in the Sun using spectroscopy.

## Hydrogen Atomic Spectrum and Energy Level Diagram

In the Bohr model, the allowed orbits around the nucleus are labeled by the principal quantum number $n = 1, 2, 3, 4, 5, 6, 7, \dots$, which correspond to the shells **K, L, M, N, O, P, Q**, respectively.

![Electron shell energy level transitions in the hydrogen atom showing spectral series](assets/hydrogen-transitions.webp)
*Figure: Electron transitions between energy levels in the hydrogen atom, illustrating how jumps to different lower shells produce distinct spectral series.*

As $n$ increases, the energy levels get closer and closer together. You can see this directly from the energy gaps between adjacent shells in a hydrogen atom:

- Transition between $n = 1$ (K) and $n = 2$ (L): **$10.2\text{ eV}$**
- Transition between $n = 2$ (L) and $n = 3$ (M): **$1.89\text{ eV}$**
- Transition between $n = 3$ (M) and $n = 4$ (N): **$0.66\text{ eV}$**
- Transition between $n = 4$ (N) and $n = 5$ (O): **$0.31\text{ eV}$**

Notice how huge the first jump ($10.2\text{ eV}$) is compared to the higher jumps ($1.89\text{ eV}$, $0.66\text{ eV}$, $0.31\text{ eV}$). Because larger energy differences produce higher-frequency (shorter-wavelength) photons, transitions ending at $n_1 = 1$ fall in the high-energy ultraviolet region, whereas transitions ending at higher shells fall in the visible and infrared regions.

## Spectral Series of Hydrogen

The discrete lines in the hydrogen emission spectrum are grouped into six named **spectral series**, determined by the lower energy level ($n_1$) where the electron lands.

![Spectral lines of hydrogen divided into Lyman, Balmer, Paschen, Brackett, Pfund, and Humphreys series](assets/hydrogen-spectrum.webp)
*Figure: The spectral lines of hydrogen divided into their respective series across ultraviolet, visible, and infrared regions.*

| Series | Discovered by | Electromagnetic Region | Upper Levels ($n_2$) | Lower Level ($n_1$) |
| :--- | :--- | :--- | :--- | :--- |
| **Lyman** | Lyman | Ultraviolet (U.V.) region | $n_2 = 2, 3, 4, \dots$ | $n_1 = 1$ |
| **Balmer** | Balmer | Visible region | $n_2 = 3, 4, 5, \dots$ | $n_1 = 2$ |
| **Paschen** | Paschen | Infra-Red (I.R.) region | $n_2 = 4, 5, 6, \dots$ | $n_1 = 3$ |
| **Brackett** | Brackett | Infra-Red (I.R.) region | $n_2 = 5, 6, 7, \dots$ | $n_1 = 4$ |
| **Pfund** | Pfund | Infra-Red (I.R.) region | $n_2 = 6, 7, 8, \dots$ | $n_1 = 5$ |
| **Humphrey** | Humphrey | Far Infra-Red (Far I.R.) region | $n_2 = 7, 8, 9, \dots$ | $n_1 = 6$ |

Within any spectral series, the lines are named in order of increasing energy (decreasing wavelength):

- **First line (Starting / Initial line, $\alpha$ line):** Transition from $n_2 = n_1 + 1$ to $n_1$. This has the smallest energy gap, so it corresponds to **$\lambda_{\max}$** and **$\nu_{\min}$**.
- **Second line ($\beta$ line):** Transition from $n_2 = n_1 + 2$ to $n_1$.
- **Third line ($\gamma$ line):** Transition from $n_2 = n_1 + 3$ to $n_1$.
- **Last line (Limiting line / Series limit):** Transition from $n_2 = \infty$ to $n_1$. This has the largest energy gap, so it corresponds to **$\lambda_{\min}$** and **$\nu_{\max}$**.

## Derivation of the Rydberg Formula

To predict the exact wavelength of any line in the hydrogen spectrum (or any single-electron hydrogen-like species such as $\text{He}^+$ or $\text{Li}^{2+}$), we connect Bohr's energy-level expression with Planck's photon energy formula.

### Step 1: Energy Difference Between Two Orbits

When an electron transitions from a higher energy level $n_2$ to a lower energy level $n_1$, the energy change $\Delta E$ is:

$$
\Delta E = E_{n_2} - E_{n_1}
$$

Using the Bohr energy expression $E_n = -\frac{2\pi^2 m K^2 Z^2 e^4}{n^2 h^2}$:

$$
\Delta E = \left(-\frac{2\pi^2 m K^2 Z^2 e^4}{n_2^2 h^2}\right) - \left(-\frac{2\pi^2 m K^2 Z^2 e^4}{n_1^2 h^2}\right)
$$

$$
\Delta E = \frac{2\pi^2 m K^2 Z^2 e^4}{h^2}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$

### Step 2: Converting Energy to Wave Number

According to Planck's relation, the emitted photon carries energy $\Delta E = h\nu = \frac{hc}{\lambda}$. Substituting this in gives:

$$
\frac{hc}{\lambda} = \frac{2\pi^2 m K^2 Z^2 e^4}{h^2}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$

Dividing both sides by $hc$ yields the wave number $\bar{\nu} = \frac{1}{\lambda}$:

$$
\bar{\nu} = \frac{1}{\lambda} = \frac{2\pi^2 m K^2 e^4}{c h^3} Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$

### Step 3: The Rydberg Constant

Assuming the nucleus is stationary, the collection of fundamental constants $\frac{2\pi^2 m K^2 e^4}{c h^3}$ is a constant called the **Rydberg constant ($R$)**. This gives the **Rydberg formula**:

$$
\bar{\nu} = \frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$

The accepted value of $R$ is:

- $R = 109,677\text{ cm}^{-1} = 10,967,700\text{ m}^{-1}$ (often approximated as $109,700\text{ cm}^{-1}$ or $10,970,000\text{ m}^{-1}$ for quick calculations)
- $\frac{1}{R} = 912\text{ \AA}$ (a handy shortcut when working in Angstroms!)

## Total Number of Spectral Lines

When a large sample of atoms has electrons excited to level $n_2$ and they cascade down to level $n_1$ (where $n_2 > n_1$) through all possible intermediate steps, each unique pair of levels produces a distinct spectral line.

The total number of emission lines observed between $n_2$ and $n_1$ is:

$$
\text{Total number of lines} = \frac{(n_2 - n_1)\left[(n_2 - n_1) + 1\right]}{2}
$$

For the special case where the electron returns all the way to the ground state ($n_1 = 1$) from any orbit $n$:

$$
\text{Total number of lines} = \frac{n(n - 1)}{2}
$$

**Important physical distinction:** This formula counts all possible transitions across a *sample* containing many atoms. For a **single isolated atom**, only $1$ line spectrum is counted for $1$ transition.

## Worked Examples

### Example 1: Wavelength of a Transition in Hydrogen

What is the wavelength of light emitted when the electron in a hydrogen atom undergoes transition from the energy level with $n = 4$ to the energy level with $n = 1$?

**Idea / Strategy:** Identify the atomic number $Z = 1$ for hydrogen and the quantum numbers $n_1 = 1$ and $n_2 = 4$, then substitute into the Rydberg formula to find the wave number $\bar{\nu}$ and invert it to get $\lambda$.

According to the Rydberg formula:

$$
\bar{\nu}\text{ (cm}^{-1}\text{)} = 109,677 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$

Here $n_1 = 1$ and $n_2 = 4$:

$$
\bar{\nu} = 109,677 \left(\frac{1}{1^2} - \frac{1}{4^2}\right) = 109,677 \left(1 - \frac{1}{16}\right) = 109,677 \times \frac{15}{16} = 102,822\text{ cm}^{-1}
$$

Now take the reciprocal to find the wavelength $\lambda$:

$$
\lambda = \frac{1}{\bar{\nu}} = \frac{1}{102,822}\text{ cm} = 9.7 \times 10^{-6}\text{ cm}
$$

Convert centimeters to nanometers ($1\text{ cm} = 10^7\text{ nm}$):

$$
\lambda = 9.7 \times 10^{-6} \times 10^7\text{ nm} = 97\text{ nm}
$$

The emitted wavelength is **$97\text{ nm}$**, which lies in the ultraviolet (Lyman) region.

### Example 2: Wavelength of the Same Transition in $\text{He}^+$ Ion

Calculate the wavelength of light emitted when the electron in a $\text{He}^+$ ion undergoes transition from $n = 4$ to $n = 1$.

**Idea / Strategy:** Because $\text{He}^+$ is a single-electron (hydrogen-like) ion with atomic number $Z = 2$, the Rydberg formula includes a factor of $Z^2 = 4$. Thus, $\bar{\nu}$ is $4$ times larger, and $\lambda$ is $4$ times smaller than in hydrogen.

Using the Rydberg formula with $Z = 2$, $n_1 = 1$, and $n_2 = 4$:

$$
\bar{\nu} = R Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) = 109,677 \times 2^2 \left(\frac{1}{1^2} - \frac{1}{4^2}\right)
$$

$$
\bar{\nu} = 109,677 \times 4 \times \frac{15}{16} = 411,289\text{ cm}^{-1}
$$

Taking the reciprocal to find $\lambda$:

$$
\lambda = \frac{1}{411,289}\text{ cm} \approx 2.43 \times 10^{-6}\text{ cm} = 24.3\text{ nm}
$$

Notice that $\frac{97\text{ nm}}{4} = 24.25\text{ nm} \approx 24.3\text{ nm}$, confirming the inverse $Z^2$ scaling of wavelength.

### Example 3: Counting Spectral Lines in a Multi-Step Transition

In a hydrogen spectrum, if an electron moves from the $6\text{th}$ orbit to the $2\text{nd}$ orbit by transition in multiple steps, find the total number of lines in the spectrum.

**Idea / Strategy:** Apply the spectral lines formula $\frac{(n_2 - n_1)[(n_2 - n_1) + 1]}{2}$ with $n_2 = 6$ and $n_1 = 2$.

First, find $n_2 - n_1 = 6 - 2 = 4$. Substituting into the formula:

$$
\text{Total number of lines} = \frac{(n_2 - n_1)\left[(n_2 - n_1) + 1\right]}{2} = \frac{(6 - 2)(4 + 1)}{2} = \frac{4 \times 5}{2} = 10
$$

We can also verify this by counting transitions step by step: $4 + 3 + 2 + 1 + 0 = 10$ lines.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Rydberg Formula** | $\bar{\nu} = \frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$ | $\bar{\nu}$ in $\text{cm}^{-1}$ or $\text{m}^{-1}$; $Z$ = atomic number; $n_2 > n_1$ |
| **Rydberg Constant** | $R = 109,677\text{ cm}^{-1}$ | $\frac{1}{R} = 912\text{ \AA}$; approx. $109,700\text{ cm}^{-1}$ |
| **Total Spectral Lines ($n_2 \to n_1$)** | $\frac{(n_2 - n_1)\left[(n_2 - n_1) + 1\right]}{2}$ | Maximum emission lines in a sample ($n_2 > n_1$) |
| **Total Spectral Lines ($n \to 1$)** | $\frac{n(n - 1)}{2}$ | Maximum emission lines to ground state in a sample |

## Common Mistakes and JEE Traps

1. **Forgetting the $Z^2$ factor for hydrogen-like ions:**
   - **Wrong:** Using $\frac{1}{\lambda} = R\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$ for $\text{He}^+$ or $\text{Li}^{2+}$.
   - **Right:** Always include $Z^2$: $\frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$, where $Z = 2$ for $\text{He}^+$ and $Z = 3$ for $\text{Li}^{2+}$.

2. **Confusing "first line" with $\lambda_{\min}$:**
   - **Wrong:** Assuming the first ($\alpha$) line of a series has the shortest wavelength.
   - **Right:** The **first line** ($n_2 = n_1 + 1$) has the *smallest* energy difference, so it has the **maximum wavelength ($\lambda_{\max}$)** and minimum frequency ($\nu_{\min}$). The **limiting line** ($n_2 = \infty$) has **$\lambda_{\min}$**.

3. **Using $\frac{n(n-1)}{2}$ when the electron does not reach $n_1 = 1$:**
   - **Wrong:** Using $\frac{n_2(n_2 - 1)}{2}$ for a transition from $n_2 = 6$ to $n_1 = 2$.
   - **Right:** Use $\frac{(n_2 - n_1)[(n_2 - n_1) + 1]}{2}$, which gives $10$ lines for $6 \to 2$ (not $15$).

4. **Unit mismatch between $\bar{\nu}$ and $\lambda$:**
   - **Wrong:** Taking $\frac{1}{\bar{\nu}}$ with $R$ in $\text{cm}^{-1}$ and reporting the answer directly in meters or nanometers.
   - **Right:** When $R = 109,677\text{ cm}^{-1}$, $\lambda = \frac{1}{\bar{\nu}}$ is in **$\text{cm}$**. Multiply by $10^7$ to get $\text{nm}$ or by $10^8$ to get $\text{\AA}$.

## Quick Check (Try It Yourself)

1. Which spectral series of hydrogen lies in the Far Infra-Red region, and what is its value of $n_1$?

<details>
<summary>Show Answer & Explanation</summary>

The **Humphrey series** lies in the Far Infra-Red (Far I.R.) region, with **$n_1 = 6$** and $n_2 = 7, 8, 9, \dots$.

</details>

2. Using the shortcut $\frac{1}{R} = 912\text{ \AA}$, calculate the wavelength of the limiting line ($n_2 = \infty$) of the Lyman series ($n_1 = 1$) for hydrogen.

<details>
<summary>Show Answer & Explanation</summary>

For the limiting line of the Lyman series, $n_1 = 1$, $n_2 = \infty$, and $Z = 1$:

$$
\frac{1}{\lambda} = R \left(\frac{1}{1^2} - \frac{1}{\infty^2}\right) = R
$$

Therefore:

$$
\lambda = \frac{1}{R} = 912\text{ \AA}
$$

</details>

3. A sample of hydrogen atoms has electrons in the $5\text{th}$ orbit ($n_2 = 5$) transitioning to the $2\text{nd}$ orbit ($n_1 = 2$). How many total spectral lines can be emitted?

<details>
<summary>Show Answer & Explanation</summary>

Using the spectral lines formula with $n_2 = 5$ and $n_1 = 2$:

$$
\text{Total lines} = \frac{(5 - 2)\left[(5 - 2) + 1\right]}{2} = \frac{3 \times 4}{2} = 6
$$

</details>

