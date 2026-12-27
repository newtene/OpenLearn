## Introduction

If you push a child on a swing and then stop pushing, the swing does not keep going forever each arc gets a little lower until it finally comes to rest. In an ideal simple harmonic oscillator, mechanical energy stays constant forever. In the real world, however, air drag, friction at the pivot, or fluid resistance continuously drains energy from the system, causing **damped oscillations**.

On the other hand, if you give the swing a gentle push at just the right rhythm matching its natural back-and-forth tempo the swing rises higher and higher with very little effort. That phenomenon is **forced oscillation**, and matching the natural rhythm produces **resonance**. Understanding how damping drains energy and how driving forces replenish it is essential for designing earthquake-resistant buildings, stable suspension bridges, and tuned radio circuits.

**Prerequisites:** Before starting this lesson, you should be comfortable with the basics of ideal Simple Harmonic Motion (SHM): restoring force $F = -kx$, natural angular frequency $\omega_0 = \sqrt{\frac{k}{m}}$, natural time period $T_0 = \frac{2\pi}{\omega_0}$, and mechanical energy $E = \frac{1}{2}kA^2$.

---

## Damped Oscillations

In real life, a simple pendulum swinging in air eventually dies out because air drag and friction at the support oppose its motion and gradually dissipate its mechanical energy. Even though the energy is dissipated continuously, when the damping is small, the oscillations remain approximately periodic.

To model this, consider a block of mass $m$ attached to a vertical elastic spring of spring constant $k$. In an ideal, frictionless vacuum, the block oscillates with angular frequency $\omega_0 = \sqrt{\frac{k}{m}}$. When surrounded by a medium such as air or immersed in a liquid, the medium exerts a resistive **damping force** that opposes the motion and converts the oscillator's mechanical energy into heat in the surrounding medium and the block.

### Equation of Motion for a Damped Oscillator

At low speeds, the damping force $F_d$ exerted by the surrounding medium is proportional to the velocity $v$ of the oscillating mass and acts opposite to the direction of velocity:

![Schematic diagram of a mass-spring-damper oscillating system](assets/mass-spring-damper.webp)
*Figure: A mass m connected to a spring of stiffness k and a viscous damper with damping coefficient b (c).*

$$
F_d = -bv
$$

Here, $b$ is a positive **damping constant** (with SI units $\text{kg/s}$ or $\text{N}\cdot\text{s/m}$) that depends on the properties of the medium and the shape/size of the oscillating body. A thicker medium like water or oil gives a much larger value of $b$ than air, leading to much faster energy dissipation.

Now, apply Newton's second law along the vertical direction of motion (taking downward displacement $x$ from the unstretched position as positive). Three forces act on the block: gravity ($mg$ downward), the spring restoring force ($-kx$ upward), and the damping force ($-bv$ opposite to velocity). Thus, the net force is:

$$
F_{\text{net}} = mg - kx - bv
$$

Setting $F_{\text{net}} = ma$ and writing $v = \frac{dx}{dt}$ and $a = \frac{d^2x}{dt^2}$, we obtain the differential equation of a damped oscillator:

$$
m\frac{d^2x}{dt^2} + b\frac{dx}{dt} + kx = mg
$$

### Solution, Angular Frequency, and Time Period

For small damping, solving this differential equation gives the displacement from the equilibrium position as a function of time:

$$
x(t) = A_0 e^{-\frac{b}{2m}t} \cos(\omega t + \phi)
$$

Here, $A_0$ is the initial amplitude, $\phi$ is the initial phase constant, and $\omega$ is the **angular frequency of the damped oscillator**. Notice that $x(t)$ is not strictly periodic because the factor $e^{-\frac{b}{2m}t}$ decreases continuously with time. However, if the decrease in one time period $T$ is small, the motion is approximately periodic with cosine period $\frac{2\pi}{\omega}$.

Defining the **damping constant** $\lambda$ (sometimes called the decay constant) and the **natural angular frequency** $\omega_0$ as:

$$
\lambda = \frac{b}{2m}, \qquad \omega_0 = \sqrt{\frac{k}{m}}
$$

the angular frequency $\omega$ of the damped oscillation is:

$$
\omega = \sqrt{\frac{k}{m} - \frac{b^2}{4m^2}} = \sqrt{\omega_0^2 - \lambda^2}
$$

Because $\lambda^2 \ge 0$, damping always reduces the angular frequency ($\omega < \omega_0$). Consequently, the **time period of damped oscillation** $T$ is greater than the natural (undamped) time period $T_0$:

$$
T = \frac{2\pi}{\omega} = \frac{2\pi}{\sqrt{\omega_0^2 - \lambda^2}} > T_0 = \frac{2\pi}{\omega_0}
$$

Importantly, even though the amplitude shrinks over time, the time period $T$ remains **constant** with time as long as $b$, $m$, and $k$ are constant.

### Exponential Decay of Amplitude and Mechanical Energy

In the solution $x(t) = A_0 e^{-\lambda t}\cos(\omega t + \phi)$, the factor multiplying the cosine acts as the time-varying amplitude $A(t)$:

$$
A(t) = A_0 e^{-\frac{b}{2m}t} = A_0 e^{-\lambda t}
$$

For an undamped oscillator, the total mechanical energy is $E = \frac{1}{2}kA^2$. When damping is small, we can treat the amplitude as slowly varying and substitute $A(t)$ into the energy formula:

$$
E(t) = \frac{1}{2}k \left(A_0 e^{-\frac{b}{2m}t}\right)^2 = \frac{1}{2}kA_0^2 e^{-\frac{b}{m}t} = E_0 e^{-2\lambda t}
$$

where $E_0 = \frac{1}{2}kA_0^2$ is the initial mechanical energy. Notice the crucial factor of $2$ in the exponent: while amplitude decays with damping constant $\lambda$, mechanical energy decays twice as fast, with an **energy damping constant of $2\lambda$**.

### Characteristic Decay Times: Half-Time and Mean Time

To quantify how quickly a damped oscillator loses amplitude, we use two standard time scales:

1. **Half-Time ($t_h$):** The time taken for the amplitude to drop to half of its initial value ($A = \frac{A_0}{2}$).

   Setting $A_0 e^{-\lambda t_h} = \frac{A_0}{2}$ gives $e^{-\lambda t_h} = \frac{1}{2}$, or $\lambda t_h = \ln(2)$:

   

$$
t_h = \frac{\ln(2)}{\lambda} = \frac{0.693}{\lambda}
$$

   Because energy decays with constant $2\lambda$, the time for mechanical energy to drop to half its initial value is $\frac{\ln(2)}{2\lambda} = \frac{t_h}{2}$ exactly half of the amplitude half-time.

2. **Average or Mean Time ($t_a$):** The time taken for the amplitude to drop to $\frac{1}{e}$ of its initial value ($A = \frac{A_0}{e}$).

   Setting $A_0 e^{-\lambda t_a} = A_0 e^{-1}$ gives $\lambda t_a = 1$:

   

$$
t_a = \frac{1}{\lambda}
$$

### Damping Regimes: Undamped, Underdamped, Critically Damped, and Overdamped

Depending on the relative size of the damping constant $\lambda = \frac{b}{2m}$ compared to the natural angular frequency $\omega_0 = \sqrt{\frac{k}{m}}$ (equivalently, comparing $b^2$ with $4mk$), a system exhibits four distinct behaviors:

![Comparison plot of underdamped, critically damped, and overdamped oscillations over time](assets/damping-regimes.webp)
*Figure: Displacement versus time for underdamped (oscillating with decaying amplitude), critically damped (fastest non-oscillatory return), and overdamped (slower exponential return) regimes.*

| Regime | Condition on $\lambda$ and $\omega_0$ | Condition on $b^2$ and $4mk$ | Behavior of the System |
| :--- | :--- | :--- | :--- |
| **Undamped** | $\lambda = 0$ ($b = 0$) | $b^2 = 0$ | Amplitude $A_0$ and energy $E_0$ remain constant; oscillates at natural frequency $\omega_0$ with period $T_0$. |
| **Underdamped** | $\lambda \neq 0$ and $\lambda < \omega_0$ | $b^2 < 4mk$ | Oscillates at a reduced frequency $\omega = \sqrt{\omega_0^2 - \lambda^2} > 0$ with amplitude and energy decaying exponentially to zero. |
| **Critically Damped** | $\lambda = \omega_0$ | $b^2 = 4mk$ | Returns to equilibrium in the **shortest possible time** without oscillating; fastest non-oscillatory decay. |
| **Overdamped** | $\lambda \neq 0$ and $\lambda > \omega_0$ | $b^2 > 4mk$ | $\omega = \sqrt{\omega_0^2 - \lambda^2}$ becomes imaginary; system returns exponentially to equilibrium **without oscillating**, and the larger $\lambda$ is, the more slowly it returns. |

```mermaid
flowchart TD
    A["Damped Oscillator: Compare b/(2m) = lambda with omega_0 = sqrt(k/m)"] --> B{"Is lambda = 0?"}
    B -- "Yes (b = 0)" --> C["Undamped: Constant A0, oscillates at omega_0"]
    B -- "No (b > 0)" --> D{"Compare lambda and omega_0"}
    D -- "lambda < omega_0 (b^2 < 4mk)" --> E["Underdamped: Oscillates at reduced omega = sqrt(omega_0^2 - lambda^2)"]
    D -- "lambda = omega_0 (b^2 = 4mk)" --> F["Critically Damped: Fastest return to rest without oscillating"]
    D -- "lambda > omega_0 (b^2 > 4mk)" --> G["Overdamped: Slow exponential return without oscillating"]
```

---

## Forced (Driven) Oscillations

A damped oscillator left on its own eventually stops. To keep it oscillating indefinitely, an external periodic **driving force** must continuously supply energy. Initially, the amplitude grows or adjusts until the energy supplied per cycle by the driving force exactly equals the energy dissipated per cycle by damping ($E_{\text{driving}} = E_{\text{lost}}$). Once this balance is reached, the system enters a **steady-state condition**, oscillating with a constant amplitude at the **driving frequency $\omega_d$**.

### Differential Equation and Steady-State Solution

Suppose an external periodic driving force

$$
F(t) = F_0 \cos(\omega_d t + \phi')
$$

acts on our vertical spring-block system in a damping medium, where $F_0$ is the driving force amplitude and $\omega_d$ is the driving angular frequency. Adding $F(t)$ to the net force gives:

$$
F_{\text{net}} = F_0 \cos(\omega_d t + \phi') - b\frac{dx}{dt} - kx + mg = m\frac{d^2x}{dt^2}
$$

Rearranging into standard differential equation form:

$$
m\frac{d^2x}{dt^2} + b\frac{dx}{dt} + kx - mg = F_0 \cos(\omega_d t + \phi')
$$

In the steady state, the system always oscillates at the driving frequency $\omega_d$ (not its natural frequency $\omega_0$), with displacement:

$$
X(t) = A \cos(\omega_d t + \phi)
$$

### Amplitude of Forced Oscillations

Solving the driven differential equation yields the steady-state amplitude $A$:

$$
A = \frac{F_0 / m}{\sqrt{(\omega_d^2 - \omega_0^2)^2 + \left(\dfrac{b\omega_d}{m}\right)^2}}
$$

Notice what happens when damping is very small ($b$ is negligible) and $\omega_d \neq \omega_0$: the term $\left(\frac{b\omega_d}{m}\right)^2$ drops out, giving the **small-damping approximation** (writing $\omega$ for the driving frequency):

$$
A \approx \frac{F_0}{m(\omega_0^2 - \omega^2)}
$$

(When taking the magnitude of amplitude for $\omega > \omega_0$, we use $|\omega_0^2 - \omega^2|$.)

---

## Resonance and Power Transfer

Why does a child's swing go so high when pushed at its natural tempo? Look closely at the denominator of the forced amplitude formula:

$$
A = \frac{F_0 / m}{\sqrt{(\omega_d^2 - \omega_0^2)^2 + \left(\dfrac{b\omega_d}{m}\right)^2}}
$$

### Condition for Resonance and Sharpness of the Resonance Curve

For fixed values of $m$, $b$, and $F_0$, the first term inside the square root, $(\omega_d^2 - \omega_0^2)^2$, vanishes when the driving frequency matches the natural angular frequency:

![Resonance curves showing steady-state amplitude versus relative driving frequency for different damping ratios](assets/resonance-curves.webp)
*Figure: Steady-state amplitude versus relative driving frequency for different damping levels: weaker damping yields a sharper, taller resonance peak near the natural frequency.*

$$
\omega_d = \omega_0
$$

This condition is called **resonance**. At resonance:
- Both the **amplitude** of oscillation and the **total mechanical energy** of the oscillator reach their **maximum** values.
- The **weaker the damping** (smaller $b$), the **sharper** the resonance peak and the **larger** the maximum amplitude at $\omega_d = \omega_0$.

This behavior is clearly seen when comparing resonance curves (Amplitude vs. $\omega_d / \omega_0$) for different damping constants such as $b = 50\text{ g/s}$, $b = 70\text{ g/s}$, and $b = 140\text{ g/s}$: the curve for $b = 50\text{ g/s}$ (least damping) rises to the tallest, sharpest peak at $\omega_d / \omega_0 = 1.0$, whereas $b = 140\text{ g/s}$ produces a much lower, broader peak.

### Phase Relationship and Maximum Power Transfer

At resonance ($\omega_d = \omega_0$), the applied driving force $F(t)$ is **in phase with the velocity** $v$ of the oscillating body. Because instantaneous power delivered by a force is $P = Fv$, having $F$ and $v$ in phase means the driving force always pushes in the direction of motion, maximizing the power $F_0 v$ transferred to the oscillator. When damping is weak, resonant oscillations can build up to enormous amplitudes and store enormous amounts of energy.

### Real-World Applications of Resonance

Resonance appears across mechanical, civil, and electrical engineering:
- **Buildings driven by earthquakes:** Seismic waves can drive a building at its natural frequency, causing large, potentially destructive resonant swaying if damping is insufficient.
- **Bridges under wind load:** Periodic wind gusts or vortex shedding matching a bridge's natural frequency can induce dangerous resonant oscillations.
- **Radio and microwave devices:** Tuning circuits use resonance to selectively amplify signals at a desired frequency while rejecting others.

---

## Progressive Worked Examples

### Example 1: Damped Simple Pendulum Time Period

**Problem:** A simple pendulum has a time period $T_0$ when there is no air resistance. If a small air resistance acts on the bob as it oscillates, how does its time period $T$ compare to $T_0$, and does it change with time?

**Idea / Strategy:** Compare the damped time period formula $T = \frac{2\pi}{\sqrt{\omega_0^2 - \lambda^2}}$ with the undamped period $T_0 = \frac{2\pi}{\omega_0}$, noting that $\lambda$ depends only on $b$ and $m$.

**Solution:**
In the presence of damping, the angular frequency is reduced from $\omega_0$ to $\omega = \sqrt{\omega_0^2 - \lambda^2}$. Therefore, the time period is:

$$
T = \frac{2\pi}{\sqrt{\omega_0^2 - \lambda^2}}
$$

Since air resistance is present, $\lambda > 0$, which means $\sqrt{\omega_0^2 - \lambda^2} < \omega_0$. Thus:

$$
T > T_0
$$

Furthermore, because $\omega_0$ and $\lambda = \frac{b}{2m}$ are constants independent of time and amplitude, the time period $T$ **is more than $T_0$ and remains constant with time**.

---

### Example 2: Amplitude Decay After Multiple Oscillations

**Problem:** When a damped oscillator completes $100$ oscillations, its amplitude is reduced to $\frac{1}{3}$ of its initial value. What will its amplitude be when it completes $200$ oscillations?

**Idea / Strategy:** Express the time for $N$ oscillations as $t = NT$ (since the damped period $T$ is constant) and use $A(t) = A_0 e^{-\lambda t}$ to relate the decay factor after $200$ oscillations to the decay factor after $100$ oscillations.

**Solution:**
The amplitude at any time $t$ is $A = A_0 e^{-\lambda t}$.

**Case 1:** After $100$ oscillations, $t = 100T$ and $A = \frac{A_0}{3}$:

$$
\frac{A_0}{3} = A_0 e^{-\lambda (100T)} \implies e^{-100\lambda T} = \frac{1}{3}
$$

**Case 2:** After $200$ oscillations, $t = 200T$:

$$
A = A_0 e^{-\lambda (200T)} = A_0 \left(e^{-100\lambda T}\right)^2
$$

Substituting $e^{-100\lambda T} = \frac{1}{3}$:

$$
A = A_0 \left(\frac{1}{3}\right)^2 = \frac{A_0}{9}
$$

The amplitude after $200$ oscillations is **$\frac{1}{9}$ of the initial value**.

---

### Example 3: Finding Amplitude Decay and Damping Constant

**Problem:** In a damped oscillation, the amplitude after $10\text{ s}$ is $0.6 A_0$, where $A_0$ is the initial amplitude.
(a) Determine the amplitude after another $10\text{ s}$ (at $t = 20\text{ s}$).
(b) Determine the value of the damping constant $\lambda$ (in $\text{s}^{-1}$), given $\ln(5) = 1.61$ and $\ln(3) = 1.1$.

**Idea / Strategy:** Use $A(t) = A_0 e^{-\lambda t}$ at $t = 10\text{ s}$ to find $e^{-10\lambda}$, square it for $t = 20\text{ s}$, and take the natural logarithm to solve for $\lambda$.

**Solution:**

**(a) Amplitude at $t = 20\text{ s}$:**
At $t = 10\text{ s}$:

$$
A = A_0 e^{-10\lambda} = 0.6 A_0 \implies e^{-10\lambda} = 0.6
$$

At $t = 20\text{ s}$:

$$
A = A_0 e^{-20\lambda} = A_0 \left(e^{-10\lambda}\right)^2 = A_0 (0.6)^2 = 0.36 A_0
$$

**(b) Damping constant $\lambda$:**
Taking the natural logarithm of $e^{-10\lambda} = 0.6 = \frac{3}{5}$:

$$
-10\lambda = \ln\left(\frac{3}{5}\right) = \ln(3) - \ln(5)
$$

Substitute $\ln(3) = 1.1$ and $\ln(5) = 1.61$:

$$
-10\lambda = 1.1 - 1.61 = -0.51 \approx -0.5 \implies \lambda = 0.05\text{ s}^{-1}
$$

---

### Example 4: Damped Spring-Block Oscillator (Frequency and Time Period)

**Problem:** A damped harmonic oscillator consists of a block of mass $m = 2\text{ kg}$, a spring of spring constant $k = 50\pi^2\text{ N/m}$, and a damping force $F_d = -12\pi v\text{ N}$. Find the angular frequency and time period of the damped motion. Also find the angular frequency and time period if the damping force is removed.

**Idea / Strategy:** Identify $b = 12\pi\text{ kg/s}$ from $F_d = -bv$, compute $\omega_0 = \sqrt{\frac{k}{m}}$ and $\lambda = \frac{b}{2m}$, and then find $\omega = \sqrt{\omega_0^2 - \lambda^2}$ and $T = \frac{2\pi}{\omega}$.

**Solution:**
Given $m = 2\text{ kg}$, $k = 50\pi^2\text{ N/m}$, and $b = 12\pi\text{ kg/s}$:

First, find the natural angular frequency $\omega_0$ and undamped time period $T_0$ (if damping is removed):

$$
\omega_0 = \sqrt{\frac{k}{m}} = \sqrt{\frac{50\pi^2}{2}} = \sqrt{25\pi^2} = 5\pi\text{ rad/s}
$$

$$
T_0 = \frac{2\pi}{\omega_0} = \frac{2\pi}{5\pi} = \frac{2}{5}\text{ s} = 0.4\text{ s}
$$

Next, compute the damping constant $\lambda$:

$$
\lambda = \frac{b}{2m} = \frac{12\pi}{2 \times 2} = 3\pi\text{ s}^{-1}
$$

Since $\lambda < \omega_0$, the system is underdamped. Its damped angular frequency $\omega$ and damped time period $T$ are:

$$
\omega = \sqrt{\omega_0^2 - \lambda^2} = \sqrt{(5\pi)^2 - (3\pi)^2} = \sqrt{25\pi^2 - 9\pi^2} = \sqrt{16\pi^2} = 4\pi\text{ rad/s}
$$

$$
T = \frac{2\pi}{\omega} = \frac{2\pi}{4\pi} = \frac{1}{2}\text{ s} = 0.5\text{ s}
$$

Notice that $T = 0.5\text{ s} > T_0 = 0.4\text{ s}$, confirming that damping increases the time period.

---

### Example 5: Forced Oscillator Amplitude with Small Damping

**Problem:** A particle of mass $m$ is attached to a spring of spring constant $k$ and has a natural angular frequency $\omega_0$. An external force $F(t) = F_0 \cos(\omega t + \phi')$ with $\omega \neq \omega_0$ is applied to the oscillator. Assuming small damping, how does the displacement amplitude depend on $m$, $\omega_0$, and $\omega$?

**Idea / Strategy:** Start from the exact steady-state amplitude formula for forced oscillations and apply the small-damping limit ($b \to 0$ when $\omega \neq \omega_0$).

**Solution:**
The steady-state displacement is $x(t) = A\cos(\omega t + \phi)$, where the exact amplitude is:

$$
A = \frac{F_0 / m}{\sqrt{(\omega^2 - \omega_0^2)^2 + \left(\dfrac{b\omega}{m}\right)^2}}
$$

For small damping ($b$ negligible) and $\omega \neq \omega_0$, the $\left(\frac{b\omega}{m}\right)^2$ term is negligible compared to $(\omega^2 - \omega_0^2)^2$:

$$
A \approx \frac{F_0}{m(\omega_0^2 - \omega^2)}
$$

Therefore, the displacement of the oscillator is proportional to $\frac{1}{m(\omega_0^2 - \omega^2)}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Damping force | $F_d = -bv$ | Resistive force opposing velocity ($\text{N}$) |
| Damping constant | $\lambda = \dfrac{b}{2m}$ | Exponential decay rate of amplitude ($\text{s}^{-1}$) |
| Damped angular frequency | $\omega = \sqrt{\omega_0^2 - \lambda^2} = \sqrt{\dfrac{k}{m} - \dfrac{b^2}{4m^2}}$ | Oscillation frequency for underdamped motion ($\text{rad/s}$) |
| Damped time period | $T = \dfrac{2\pi}{\sqrt{\omega_0^2 - \lambda^2}}$ | Constant period $> T_0$ ($\text{s}$) |
| Damped displacement | $x(t) = A_0 e^{-\lambda t}\cos(\omega t + \phi)$ | Position in underdamped motion ($\text{m}$) |
| Damped amplitude | $A(t) = A_0 e^{-\lambda t} = A_0 e^{-bt/(2m)}$ | Decaying envelope ($\text{m}$) |
| Damped mechanical energy | $E(t) = E_0 e^{-2\lambda t} = E_0 e^{-bt/m}$ | Energy decays at rate $2\lambda$ ($\text{J}$) |
| Half-time (amplitude) | $t_h = \dfrac{\ln(2)}{\lambda} = \dfrac{0.693}{\lambda}$ | Time for amplitude to reach $A_0/2$ ($\text{s}$) |
| Mean / average time | $t_a = \dfrac{1}{\lambda}$ | Time for amplitude to reach $A_0/e$ ($\text{s}$) |
| Forced steady-state amplitude | $A = \dfrac{F_0/m}{\sqrt{(\omega_d^2 - \omega_0^2)^2 + (b\omega_d/m)^2}}$ | Constant amplitude at driving frequency $\omega_d$ ($\text{m}$) |
| Small-damping forced amplitude | $A \approx \dfrac{F_0}{m(\omega_0^2 - \omega^2)}$ | Valid for small $b$ and $\omega \neq \omega_0$ ($\text{m}$) |

---

## Common Mistakes and JEE Traps

1. **Confusing the amplitude decay constant with the energy decay constant:**
   - **Wrong:** Assuming energy decays as $E_0 e^{-\lambda t}$ and has the same half-life $t_h$ as amplitude.
   - **Right:** Because $E \propto A^2$, energy decays as $E_0 e^{-2\lambda t}$ (energy damping constant is $2\lambda$). Therefore, the half-life of energy is $\frac{t_h}{2}$, half of the amplitude half-life.

2. **Thinking the damped time period increases over time as the oscillator slows down:**
   - **Wrong:** Believing that as amplitude shrinks, the time period $T$ keeps increasing or decreasing.
   - **Right:** Damping makes $T > T_0$, but $T = \frac{2\pi}{\sqrt{\omega_0^2 - \lambda^2}}$ depends only on $k$, $m$, and $b$, so $T$ **remains constant with time**.

3. **Confusing the oscillation frequency in steady-state forced oscillations:**
   - **Wrong:** Assuming a driven oscillator vibrates at its natural frequency $\omega_0$ or damped frequency $\omega$.
   - **Right:** In steady state, a forced oscillator **always** oscillates at the **driving frequency $\omega_d$**, regardless of $\omega_0$.

4. **Reversing the overdamped vs. critically damped return speed:**
   - **Wrong:** Thinking a heavier damping ($\lambda > \omega_0$) brings the block to rest faster than critical damping ($\lambda = \omega_0$).
   - **Right:** **Critical damping ($\lambda = \omega_0$)** returns the system to equilibrium in the **smallest possible time** without oscillating. In overdamped motion ($\lambda > \omega_0$), larger $\lambda$ makes the block return *more slowly*.

---

## Quick Check (Try It Yourself)

1. A damped oscillator has $m = 1\text{ kg}$, $b = 4\text{ kg/s}$, and $k = 3\text{ N/m}$. Determine whether the system is underdamped, critically damped, or overdamped.

<details>
<summary>Show Answer & Explanation</summary>

The system is **overdamped**.

Compare $b^2$ with $4mk$:

$$b^2 = 4^2 = 16, \qquad 4mk = 4(1)(3) = 12$$

Since $b^2 > 4mk$ (equivalently, $\lambda = \frac{b}{2m} = 2\text{ s}^{-1} > \omega_0 = \sqrt{3}\text{ rad/s}$), the system is **overdamped** and returns to equilibrium exponentially without oscillating.

</details>

2. In a damped oscillation, the amplitude drops to half its initial value in $10\text{ s}$. How long does it take for the **mechanical energy** of the oscillator to drop to half its initial value?

<details>
<summary>Show Answer & Explanation</summary>

It takes **$5\text{ s}$**.

Amplitude decays as $A = A_0 e^{-\lambda t}$, so $t_h = \frac{\ln 2}{\lambda} = 10\text{ s}$. Mechanical energy decays as $E = E_0 e^{-2\lambda t}$ with decay constant $2\lambda$, so the energy half-time is:

$$t_{1/2,\text{ energy}} = \frac{\ln 2}{2\lambda} = \frac{t_h}{2} = \frac{10}{2} = 5\text{ s}$$

</details>

3. In a forced oscillation, the amplitude is maximum at driving frequency $\omega_1$ and the energy is maximum at driving frequency $\omega_2$. What is the relationship between $\omega_1$, $\omega_2$, and the natural frequency $\omega_0$?

<details>
<summary>Show Answer & Explanation</summary>

**$\omega_1 = \omega_2 = \omega_0$**.

Both the steady-state amplitude and the mechanical energy of a forced oscillator reach their maximum values at **resonance**, which occurs when the driving frequency equals the natural frequency $\omega_0$ of the oscillator.

</details>

