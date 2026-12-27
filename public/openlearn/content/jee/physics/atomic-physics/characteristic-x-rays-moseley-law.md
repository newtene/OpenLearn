# Characteristic X-Rays and Moseley Law

## Introduction

When high-speed electrons slam into a metal target inside an X-ray tube, they produce a smooth, continuous background of X-rays. Superimposed on that smooth curve, however, are needle-sharp intensity spikes at very specific wavelengths. These spikes act like an **atomic barcode**: while the continuous background depends only on the accelerating voltage, the sharp peaks depend entirely on the target metal itself.

Think of it like striking a musical instrument. Sliding your hand down a guitar string produces a continuous glide of pitches, much like the continuous X-ray spectrum. Plucking a single tuned string, on the other hand, produces one crisp, unmistakable note determined by the string itself just like characteristic X-rays. In 1913, Henry Moseley used these atomic barcodes to uncover a simple linear law connecting X-ray frequencies to atomic number, giving physics and chemistry a direct way to identify elements and order the periodic table.

**Prerequisites:** Before starting this lesson, you should be familiar with:
- The photon energy-wavelength relation $E = h\nu = \frac{hc}{\lambda}$.
- Bohr's atomic model for energy levels and transitions, $E_n \propto -\frac{Z^2}{n^2}$.
- The cut-off wavelength $\lambda_{\min} = \frac{hc}{eV}$ of the continuous X-ray spectrum.

---

## Characteristic X-Rays and Their Spectrum

### Sharp Peaks on the Continuous Background

When the intensity $I$ of X-rays emitted from a target of atomic number $Z$ at accelerating voltage $V$ is plotted against wavelength $\lambda$, the graph has two distinct features:
1. A **continuous spectrum** starting at a sharp cut-off wavelength $\lambda_{\min}$.
2. **Sharp intensity peaks** at discrete wavelengths $\lambda_1, \lambda_2, \lambda_3, \lambda_4, \dots$ rising abruptly above the smooth continuous curve.

![X-ray emission spectrum showing a smooth continuous curve with sharp characteristic K-line peaks](assets/continuous-xray-spectrum.webp)
*Figure: X-ray intensity versus wavelength spectrum for a rhodium target operated at 60 kV, showing the smooth continuous bremsstrahlung background and sharp characteristic K emission spikes.*

These sharp peaks are called **characteristic X-rays** because their wavelengths are a unique signature of the target material's atomic number $Z$, and the resulting line spectrum is called the **characteristic spectrum**.

### Dependence on Target Atomic Number ($Z$)

What happens if we keep the accelerating voltage $V$ the same, but swap the target metal for a lighter element with atomic number $Z' < Z$?

- **Cut-off wavelength stays fixed:** Since $\lambda_{\min} = \frac{hc}{eV}$ depends only on the accelerating voltage $V$ applied between the filament and the target, $\lambda_{\min}$ is identical for both metals ($Z$ and $Z'$).
- **Characteristic peaks shift:** Because the energy spacing between inner atomic shells shrinks when the nuclear charge is smaller, the emitted photons carry less energy and therefore have **longer wavelengths**. Thus, for $Z' < Z$, every characteristic peak shifts to the right on the wavelength axis:

$$
\lambda'_1 > \lambda_1, \quad \lambda'_2 > \lambda_2, \quad \lambda'_3 > \lambda_3, \quad \lambda'_4 > \lambda_4
$$

| Spectral Feature | Controlled By | Effect of Replacing Target $Z$ with $Z' < Z$ (at fixed $V$) |
| :--- | :--- | :--- |
| Cut-off wavelength ($\lambda_{\min}$) | Accelerating voltage $V$ | Remains unchanged ($\lambda_{\min} = \frac{hc}{eV}$) |
| Characteristic wavelengths ($\lambda_1, \lambda_2, \dots$) | Target atomic number $Z$ | Shift to longer wavelengths ($\lambda'_i > \lambda_i$) |

---

## Mechanism of Characteristic X-Ray Emission

### Inner-Shell Vacancy and De-Excitation

Continuous X-rays come from incident electrons decelerating near target nuclei. Characteristic X-rays, by contrast, come from **electron transitions inside the target atoms themselves**:

1. **Knock-out (Ionization):** An energetic incoming electron collides with a target atom and knocks out an electron from an inner shell (such as the innermost $K$-shell, $n = 1$), leaving behind a vacancy.
2. **De-excitation (Photon Emission):** An electron from a higher energy shell ($L, M, N, \dots$) drops down to fill this inner-shell vacancy. Because the energy gap between inner shells in heavy atoms is huge (thousands of electron-volts), the emitted photon lies in the X-ray region.

### Naming the Transitions ($K, L, M, N$ Series)

Each spectral series is named after the **lower shell where the vacancy is filled**, and the Greek subscript ($\alpha, \beta, \gamma, \dots$) tells us how many shells above it the jumping electron came from:
- $\alpha$ means a jump from **1 shell higher** ($\Delta n = 1$).
- $\beta$ means a jump from **2 shells higher** ($\Delta n = 2$).
- $\gamma$ means a jump from **3 shells higher** ($\Delta n = 3$).

![Characteristic xray transitions](assets/characteristic-xray-transitions.webp)
*Figure: Characteristic xray transitions*

| Series | Vacancy Shell ($n_1$) | Line | Initial Shell ($n_2$) | Transition |
| :--- | :--- | :--- | :--- | :--- |
| **$K$-series** | $K$ ($n_1 = 1$) | $K_\alpha$ | $L$ ($n_2 = 2$) | $n = 2 \to n = 1$ |
| **$K$-series** | $K$ ($n_1 = 1$) | $K_\beta$ | $M$ ($n_2 = 3$) | $n = 3 \to n = 1$ |
| **$K$-series** | $K$ ($n_1 = 1$) | $K_\gamma$ | $N$ ($n_2 = 4$) | $n = 4 \to n = 1$ |
| **$L$-series** | $L$ ($n_1 = 2$) | $L_\alpha$ | $M$ ($n_2 = 3$) | $n = 3 \to n = 2$ |
| **$L$-series** | $L$ ($n_1 = 2$) | $L_\beta$ | $N$ ($n_2 = 4$) | $n = 4 \to n = 2$ |
| **$L$-series** | $L$ ($n_1 = 2$) | $L_\gamma$ | $O$ ($n_2 = 5$) | $n = 5 \to n = 2$ |
| **$M$-series** | $M$ ($n_1 = 3$) | $M_\alpha$ | $N$ ($n_2 = 4$) | $n = 4 \to n = 3$ |
| **$M$-series** | $M$ ($n_1 = 3$) | $M_\beta$ | $O$ ($n_2 = 5$) | $n = 5 \to n = 3$ |
| **$N$-series** | $N$ ($n_1 = 4$) | $N_\alpha$ | $O$ ($n_2 = 5$) | $n = 5 \to n = 4$ |

Because energy levels get closer together as $n$ increases, transitions ending at $n = 1$ ($K$-series) release much more energy than transitions ending at $n = 2$ ($L$-series), and within the $K$-series, a jump from $M \to K$ ($K_\beta$) releases more energy than $L \to K$ ($K_\alpha$).

---

## Worked Examples: Identifying Characteristic Peaks

### Example 1: Identifying $K_\beta$ vs $K_\alpha$ Peaks (Easy)

**Problem:** An X-ray intensity-versus-wavelength spectrum shows two sharp characteristic peaks at wavelengths $\lambda_1$ and $\lambda_2$, with $\lambda_1 < \lambda_2$. Identify which peak corresponds to $K_\alpha$ and which corresponds to $K_\beta$.

**Idea / Strategy:** Compare the transition energy differences $\Delta E$ for $K_\alpha$ and $K_\beta$, then use the inverse relation $\lambda = \frac{hc}{\Delta E}$ to order their wavelengths.

**Step 1: Relate photon energy and wavelength.**

$$
\Delta E = \frac{hc}{\lambda} \implies \lambda = \frac{hc}{\Delta E}
$$

A larger energy drop produces a shorter wavelength.

**Step 2: Compare energy differences.**
- $K_\alpha$ is a transition from $n = 2$ ($L$-shell) to $n = 1$ ($K$-shell).
- $K_\beta$ is a transition from $n = 3$ ($M$-shell) to $n = 1$ ($K$-shell).

Since $n = 3$ lies higher in energy than $n = 2$:

$$
\Delta E_{K_\alpha} < \Delta E_{K_\beta}
$$

**Step 3: Order the wavelengths.**

$$
\lambda_{K_\beta} < \lambda_{K_\alpha}
$$

Since $\lambda_1 < \lambda_2$, **peak 1 ($\lambda_1$) is $K_\beta$** and **peak 2 ($\lambda_2$) is $K_\alpha$**.

---

### Example 2: Identifying $K_\alpha$ vs $L_\alpha$ Peaks (Easy)

**Problem:** On an X-ray spectrum, two sharp peaks appear at wavelengths $\lambda_1$ and $\lambda_2$ ($\lambda_1 < \lambda_2$). One is the $K_\alpha$ line and the other is the $L_\alpha$ line. Which peak is which?

**Idea / Strategy:** Compare the energy gap between $n = 2 \to 1$ ($K_\alpha$) and $n = 3 \to 2$ ($L_\alpha$), remembering that energy levels pack closer together at higher $n$.

**Step 1: Compare the transition energies.**
The gap between the two innermost shells ($n = 2$ and $n = 1$) is much larger than the gap between $n = 3$ and $n = 2$:

$$
\Delta E_{K_\alpha} > \Delta E_{L_\alpha}
$$

**Step 2: Convert energy ordering to wavelength ordering.**
Since $\lambda = \frac{hc}{\Delta E}$:

$$
\lambda_{K_\alpha} < \lambda_{L_\alpha}
$$

Therefore, **peak 1 ($\lambda_1$) is $K_\alpha$** and **peak 2 ($\lambda_2$) is $L_\alpha$**.

---

## Moseley's Law

### The Linear Plot of $\sqrt{\nu}$ Against $Z$

Moseley measured the frequencies $\nu$ of characteristic X-rays for a large number of elements and plotted the square root of frequency, $\sqrt{\nu}$, against the element's position number in the periodic table its **atomic number $Z$**. He discovered that for any given characteristic line (such as $K_\alpha$), the data points fall very close to a **straight line that does not pass through the origin**.

![Moseley law plot](assets/moseley-law-plot.webp)
*Figure: Moseley law plot*

Mathematically, Moseley's observations are expressed as:

$$
\sqrt{\nu} = a(Z - b)
$$

Here, $a$ and $b$ are positive constants for a given type of X-ray line (such as $K_\alpha$) and are independent of $Z$ (the same for all elements).
- $a$ is the **slope** of the $\sqrt{\nu}$ versus $Z$ line.
- $b$ is the **$Z$-intercept** (the reason the line does not pass through the origin).

### Derivation from Bohr Theory and Effective Nuclear Charge

Why does $\sqrt{\nu}$ depend linearly on $(Z - b)$ instead of $Z$? In a hydrogen-like (single-electron) atom, Bohr's theory gives the transition wavelength between levels $n_2$ and $n_1$ as:

$$
\frac{1}{\lambda} = R Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$

In a multi-electron target atom, however, an electron dropping into an inner shell does not feel the full nuclear charge $+Ze$. The remaining inner-shell electrons partially **shield** (screen) the nucleus. To account for this multi-electron shielding, we replace $Z$ with the **effective nuclear charge** $(Z - b)$, where $b$ is called the **screening constant** (or shielding constant).

**Step 1: Write the modified frequency equation.**
Using $\nu = \frac{c}{\lambda}$ and replacing $Z$ with $(Z - b)$:

$$
\nu = c R \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) (Z - b)^2
$$

**Step 2: Take the square root of both sides.**

$$
\sqrt{\nu} = \sqrt{c R \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)} \, (Z - b)
$$

Comparing this directly with Moseley's equation $\sqrt{\nu} = a(Z - b)$ gives the theoretical expression for the slope $a$:

$$
a = \sqrt{c R \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)}
$$

**Step 3: Specialize to the $K_\alpha$ line ($n_1 = 1, n_2 = 2$).**
Substituting $n_1 = 1$ and $n_2 = 2$:

$$
\frac{1}{n_1^2} - \frac{1}{n_2^2} = \frac{1}{1^2} - \frac{1}{2^2} = 1 - \frac{1}{4} = \frac{3}{4}
$$

Thus, for the $K_\alpha$ line:

$$
\nu = \frac{3Rc}{4}(Z - b)^2 \implies \sqrt{\nu} = a(Z - b)
$$

where:

$$
a = \sqrt{\frac{3Rc}{4}} \quad \text{and} \quad b = 1 \text{ (for } K_\alpha \text{ lines)}
$$

*(Why is $b \approx 1$ for $K_\alpha$? When one electron is knocked out of the $K$-shell, one electron remains in the $K$-shell, screening the nucleus by roughly $1$ unit of charge as seen by the $L$-shell electron dropping in.)*

### Characteristic Wavelengths vs Atomic Number ($Z$)

Because $\sqrt{\nu} = \sqrt{\frac{c}{\lambda}} = a(Z - b)$, a larger atomic number $Z$ produces a higher frequency $\nu$ and a **shorter characteristic wavelength $\lambda$**. The table below illustrates this trend using experimental $K_\alpha$ data from the text:

| Element | Atomic Number ($Z$) | $K_\alpha$ Wavelength ($\lambda$) | Trend |
| :--- | :--- | :--- | :--- |
| Cobalt ($\text{Co}$) | $27$ | $178.5\text{ pm}$ (or $178.9\text{ pm}$) | Lowest $Z \implies$ longest $\lambda$ |
| Zinc ($\text{Zn}$) | $30$ | $143.5\text{ pm}$ | Intermediate $Z \implies$ intermediate $\lambda$ |
| Molybdenum ($\text{Mo}$) | $42$ | $71\text{ pm}$ | Highest $Z \implies$ shortest $\lambda$ |

---

## Worked Examples: Applying Moseley's Law

### Example 3: Comparing $Z_1$ and $Z_2$ from $K_\alpha$ Peaks (Easy)

**Problem:** Two different target materials with atomic numbers $Z_1$ and $Z_2$ produce $K_\alpha$ peaks at wavelengths $\lambda_1$ and $\lambda_2$, respectively, with $\lambda_1 < \lambda_2$. Which atomic number is greater, $Z_1$ or $Z_2$?

**Idea / Strategy:** Use the Bohr-Moseley relation $\nu \propto (Z - b)^2$ together with $\nu = \frac{c}{\lambda}$ to link smaller wavelength to larger $Z$.

**Step 1: Relate $Z$, $\nu$, and $\lambda$.**
From Moseley's law:

$$
\nu = c R \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) (Z - b)^2
$$

If $Z$ is greater, the frequency $\nu$ is greater, which means the wavelength $\lambda = \frac{c}{\nu}$ is smaller.

**Step 2: Apply the given inequality.**
We are given $\lambda_1 < \lambda_2$. Since shorter wavelength corresponds to higher atomic number:

$$
Z_1 > Z_2
$$

---

### Example 4: Identifying a Target Impurity (Medium)

**Problem:** A cobalt target ($Z_{\text{Co}} = 27$) is bombarded with electrons, and the wavelengths of its characteristic spectrum are measured. A second, fainter characteristic spectrum is also found because of an impurity in the target. The wavelengths of the $K_\alpha$ lines are $178.9\text{ pm}$ (cobalt) and $143.5\text{ pm}$ (impurity). Assuming $b = 1$, what is the atomic number $Z_x$ of the impurity, and what element is it?

**Idea / Strategy:** Write Moseley's law $\sqrt{\frac{c}{\lambda}} = a(Z - 1)$ for both cobalt and the impurity, then divide the two equations to cancel the constants $a$ and $c$.

**Step 1: Write Moseley's law for both elements.**
Using $\nu = \frac{c}{\lambda}$ and $b = 1$:

$$
\sqrt{\frac{c}{\lambda_{\text{Co}}}} = a(Z_{\text{Co}} - 1)
$$

$$
\sqrt{\frac{c}{\lambda_x}} = a(Z_x - 1)
$$

**Step 2: Divide the second equation by the first.**
Dividing cancels $\sqrt{c}$ and $a$:

$$
\sqrt{\frac{\lambda_{\text{Co}}}{\lambda_x}} = \frac{Z_x - 1}{Z_{\text{Co}} - 1}
$$

**Step 3: Substitute the given values and solve for $Z_x$.**

$$
\sqrt{\frac{178.9\text{ pm}}{143.5\text{ pm}}} = \frac{Z_x - 1}{27 - 1}
$$

$$
\sqrt{1.2467} = \frac{Z_x - 1}{26}
$$

$$
1.1166 = \frac{Z_x - 1}{26} \implies Z_x - 1 \approx 29.0 \implies Z_x = 30.0
$$

The element with atomic number $30$ is **zinc ($\text{Zn}$)**, so the impurity is zinc.

---

### Example 5: Determining Moseley Constants $a$ and $b$ from Data (JEE Level)

**Problem:** Find the constants $a$ and $b$ in Moseley's equation $\sqrt{\nu} = a(Z - b)$ from the following $K_\alpha$ X-ray data:

| Element | $Z$ | Wavelength of $K_\alpha$ X-ray |
| :--- | :--- | :--- |
| $\text{Mo}$ | $42$ | $71\text{ pm}$ |
| $\text{Co}$ | $27$ | $178.5\text{ pm}$ |

**Idea / Strategy:** Set up two simultaneous equations using $\sqrt{\frac{c}{\lambda}} = a(Z - b)$. Subtract them to eliminate $b$ and find $a$, then divide them to eliminate $a$ and find $b$.

**Step 1: Write the two equations.**
Let $Z_1 = 42$, $\lambda_1 = 71\text{ pm} = 71 \times 10^{-12}\text{ m}$ (for $\text{Mo}$) and $Z_2 = 27$, $\lambda_2 = 178.5\text{ pm} = 178.5 \times 10^{-12}\text{ m}$ (for $\text{Co}$):

$$
\sqrt{\frac{c}{\lambda_1}} = a(Z_1 - b)
$$

$$
\sqrt{\frac{c}{\lambda_2}} = a(Z_2 - b)
$$

**Step 2: Subtract to find $a$.**
Subtracting the second equation from the first eliminates $b$:

$$
\sqrt{c}\left(\frac{1}{\sqrt{\lambda_1}} - \frac{1}{\sqrt{\lambda_2}}\right) = a(Z_1 - Z_2)
$$

$$
a = \frac{\sqrt{c}}{Z_1 - Z_2}\left(\frac{1}{\sqrt{\lambda_1}} - \frac{1}{\sqrt{\lambda_2}}\right)
$$

Substituting $c = 3 \times 10^8\text{ m/s}$ and the data:

$$
a = \frac{\sqrt{3 \times 10^8\text{ m/s}}}{42 - 27}\left(\frac{1}{(71 \times 10^{-12}\text{ m})^{1/2}} - \frac{1}{(178.5 \times 10^{-12}\text{ m})^{1/2}}\right)
$$

$$
a = \frac{1.732 \times 10^4}{15}\left(1.187 \times 10^5 - 7.485 \times 10^4\right) \approx 5.0 \times 10^7\text{ Hz}^{1/2}
$$

**Step 3: Divide to find $b$.**
Dividing the first equation by the second eliminates $a$ and $\sqrt{c}$:

$$
\sqrt{\frac{\lambda_2}{\lambda_1}} = \frac{Z_1 - b}{Z_2 - b}
$$

Substituting the values:

$$
\sqrt{\frac{178.5}{71}} = \frac{42 - b}{27 - b}
$$

$$
1.5856 = \frac{42 - b}{27 - b}
$$

$$
1.5856(27 - b) = 42 - b \implies 42.81 - 1.5856b = 42 - b \implies 0.5856b = 0.81 \implies b \approx 1.37
$$

Thus, $a = 5.0 \times 10^7\text{ Hz}^{1/2}$ and $b = 1.37$.

---

### Example 6: Comparing Constant $a$ for $K_\alpha$ vs $K_\beta$ Transitions (Medium)

**Problem:** In Moseley's relation $\sqrt{\nu} = a(Z - b)$, which transition will have the greater value for the constant $a$: $K_\alpha$ or $K_\beta$?

**Idea / Strategy:** Use the Bohr-theory expression $a = \sqrt{cR\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)}$ and compare the bracketed factor for $K_\alpha$ ($n_1 = 1, n_2 = 2$) and $K_\beta$ ($n_1 = 1, n_2 = 3$).

**Step 1: Compute the factor for $K_\alpha$ ($n_1 = 1, n_2 = 2$).**

$$
a_{K_\alpha} = \sqrt{cR\left(\frac{1}{1^2} - \frac{1}{2^2}\right)} = \sqrt{\frac{3}{4}cR}
$$

**Step 2: Compute the factor for $K_\beta$ ($n_1 = 1, n_2 = 3$).**

$$
a_{K_\beta} = \sqrt{cR\left(\frac{1}{1^2} - \frac{1}{3^2}\right)} = \sqrt{\frac{8}{9}cR}
$$

**Step 3: Compare the two values.**
Since $\frac{8}{9} > \frac{3}{4}$, we have $a_{K_\beta} > a_{K_\alpha}$. Thus, **$a$ is larger for the $K_\beta$ transition than for the $K_\alpha$ transition**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Cut-off wavelength | $\lambda_{\min} = \frac{hc}{eV} = \frac{12400}{V\text{ (in volts)}}\text{ \AA}$ | Depends only on accelerating voltage $V$, not on target $Z$ |
| Moseley's Law | $\sqrt{\nu} = a(Z - b)$ | Linear plot not passing through origin; $a, b > 0$ |
| Bohr-Moseley frequency | $\nu = cR\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)(Z - b)^2$ | $b$ = screening constant; $(Z - b)$ = effective nuclear charge |
| Moseley slope constant | $a = \sqrt{cR\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)}$ | Independent of $Z$; depends on transition ($n_1, n_2$) |
| $K_\alpha$ line ($n_1=1, n_2=2$) | $\nu = \frac{3Rc}{4}(Z - b)^2$ | $a = \sqrt{\frac{3Rc}{4}}$, $b = 1$ (standard $K_\alpha$ approximation) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the square root in Moseley's law**
   - **Wrong:** Writing $\nu \propto (Z - b)$ or $\frac{\lambda_1}{\lambda_2} = \frac{Z_2 - b}{Z_1 - b}$.
   - **Right:** Frequency scales with the **square** of $(Z - b)$, so $\sqrt{\nu} = a(Z - b)$ and $\sqrt{\frac{\lambda_2}{\lambda_1}} = \frac{Z_1 - b}{Z_2 - b}$.

2. **Confusing $K_\alpha$ and $K_\beta$ on a wavelength graph**
   - **Wrong:** Assuming $K_\alpha$ has the shorter wavelength because $\alpha$ comes first.
   - **Right:** $K_\beta$ ($n=3 \to 1$) has a larger energy drop than $K_\alpha$ ($n=2 \to 1$), so $K_\beta$ has the **shorter** wavelength ($\lambda_{K_\beta} < \lambda_{K_\alpha}$).

3. **Thinking $\lambda_{\min}$ shifts when the target metal changes**
   - **Wrong:** Shifting both $\lambda_{\min}$ and the characteristic peaks when $Z$ is changed to $Z'$.
   - **Right:** $\lambda_{\min} = \frac{hc}{eV}$ depends only on accelerating voltage $V$. Changing $Z$ at constant $V$ shifts **only** the characteristic peaks.

4. **Using $Z$ instead of $(Z - b)$ in ratio problems**
   - **Wrong:** Writing $\sqrt{\frac{\lambda_1}{\lambda_2}} = \frac{Z_2}{Z_1}$ for $K_\alpha$ lines.
   - **Right:** Always include the screening constant $b$ (typically $b = 1$ for $K_\alpha$ unless stated otherwise): $\sqrt{\frac{\lambda_1}{\lambda_2}} = \frac{Z_2 - b}{Z_1 - b}$.

---

## Quick Check (Try It Yourself)

1. **Order of characteristic wavelengths:** Arrange the $K_\alpha$, $K_\beta$, and $L_\alpha$ lines of a given target element in increasing order of wavelength.

<details>
<summary>Show Answer & Explanation</summary>

Since $\lambda = \frac{hc}{\Delta E}$, a larger transition energy gives a shorter wavelength. Comparing the energy drops:

$$\Delta E_{K_\beta} > \Delta E_{K_\alpha} > \Delta E_{L_\alpha}$$

Therefore, in increasing order of wavelength:

$$\lambda_{K_\beta} < \lambda_{K_\alpha} < \lambda_{L_\alpha}$$

</details>

2. **Target swap at constant voltage:** A molybdenum target ($Z = 42$) is replaced by a copper target ($Z = 29$) in an X-ray tube operated at the same accelerating voltage $V$. What happens to $\lambda_{\min}$ and to the $K_\alpha$ peak wavelength?

<details>
<summary>Show Answer & Explanation</summary>

- **Cut-off wavelength $\lambda_{\min}$:** Remains unchanged, because $\lambda_{\min} = \frac{hc}{eV}$ depends only on the accelerating voltage $V$.
- **$K_\alpha$ peak wavelength:** Shifts to a **longer wavelength**, because $Z' = 29 < Z = 42$, and by Moseley's law a smaller $Z$ gives a smaller frequency $\nu$ and thus a larger $\lambda$.

</details>

3. **Finding an unknown atomic number:** The $K_\alpha$ line of element $A$ ($Z_A = 25$) has wavelength $196\text{ pm}$, and that of element $B$ has wavelength $144\text{ pm}$. Assuming $b = 1$, find $Z_B$.

<details>
<summary>Show Answer & Explanation</summary>

Using Moseley's law with $b = 1$:

$$\sqrt{\frac{\lambda_A}{\lambda_B}} = \frac{Z_B - 1}{Z_A - 1}$$

$$\sqrt{\frac{196}{144}} = \frac{Z_B - 1}{25 - 1}$$

$$\frac{14}{12} = \frac{Z_B - 1}{24} \implies \frac{7}{6} = \frac{Z_B - 1}{24} \implies Z_B - 1 = 28 \implies Z_B = 29$$

</details>

