## Introduction

Imagine dropping a pebble into a calm pond or flicking one end of a taut rope up and down smoothly. A rhythmic pattern travels outward across the water or down the rope, carrying energy from one place to another even though the water molecules or rope segments themselves only bob up and down around their equilibrium positions. This traveling, repeating oscillation is a **plane progressive harmonic wave**.

Understanding plane progressive harmonic waves is essential because almost every wave phenomenon you will encounter in physics from sound waves in air to vibrations on guitar strings and light waves can be built from or analyzed using these fundamental sinusoidal waves.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic trigonometry ($\sin \theta$ and $\cos \theta$), simple harmonic motion (amplitude, frequency, time period, and angular frequency), and basic derivatives.

---

## What Is a Plane Progressive Harmonic Wave?

When a physical quantity $y$ (such as the transverse displacement of a string) is made to oscillate at one place, those oscillations propagate to neighboring places without changing the shape of the disturbance. If a travelling wave is a $\sin$ or $\cos$ function of $(at - bx)$ or $(at + bx)$, the wave is called a **harmonic wave** or **plane progressive wave**.

For a one-dimensional (1D) plane progressive harmonic wave, the most general form of the displacement $y$ as a function of position $x$ and time $t$ is:

$$
y(x, t) = A \sin(\omega t \mp kx \pm \phi)
$$

Here, choosing the minus sign before $kx$ corresponds to a wave travelling in the positive $x$-direction, while choosing the plus sign corresponds to a wave travelling in the negative $x$-direction.

---

## The Four Defining Parameters of a Harmonic Wave

From the general wave equation $y = A \sin(\omega t \mp kx \pm \phi)$, four parameters $A$, $\phi$, $\omega$, and $k$ completely describe the wave.

### 1. Amplitude ($A$)

Because the maximum value of a $\sin$ or $\cos$ function is $1$, the coefficient $A$ represents the maximum displacement of any particle from its equilibrium position. This maximum value is called the **amplitude** of the wave.

### 2. Initial Phase or Phase Constant ($\phi$)

The constant $\phi$ is called the **phase constant** or **initial phase**. It tells us the state of oscillation at the origin ($x = 0$) at the starting instant ($t = 0$). If $y = 0$ at $t = 0$ and $x = 0$ (with the wave starting from equilibrium), then $\phi = 0$. Unless stated otherwise, we usually take $\phi = 0$ and consider a wave travelling along the $+x$-axis:

$$
y = A \sin(\omega t - kx)
$$

### 3. Time Period ($T$), Frequency ($f$), and Angular Frequency ($\omega$)

Suppose we stand at a fixed position $x$ and watch the particle oscillate over time. At time $t$, its displacement is $y = A \sin(\omega t - kx)$. At a later time $t'$, its displacement is $y' = A \sin(\omega t' - kx)$. Since $\sin(\theta + 2\pi) = \sin \theta$, the wave repeats its state at that position when:

$$
\omega t' - kx = (\omega t - kx) + 2\pi \implies t' - t = \frac{2\pi}{\omega}
$$

The time taken for one complete oscillation at a fixed position is the **time period** $T$:

$$
T = \frac{2\pi}{\omega}
$$

The rate at which the wave repeats itself the number of oscillations per second is the **frequency** $f$ (measured in $\text{Hz}$):

$$
f = \frac{1}{T} = \frac{\omega}{2\pi}
$$

Rearranging gives the **angular frequency** $\omega$ (measured in $\text{rad/s}$):

$$
\omega = 2\pi f = \frac{2\pi}{T}
$$

Notice a crucial physical fact: $\omega$, $f$, and $T$ are characteristics of the **source** producing the wave and are **independent of the nature of the medium** in which the wave propagates.

### 4. Wavelength ($\lambda$) and Propagation Constant ($k$)

Now suppose we take a snapshot of the entire wave at a fixed instant $t$ and compare particles at different positions. At position $x$, the displacement is $y = A \sin(\omega t - kx)$. At another position $x'$, it is $y' = A \sin(\omega t - kx')$. Because $\sin(\theta \pm 2\pi) = \sin \theta$, the wave repeats its spatial pattern when:

![Snapshot of a transverse sinusoidal wave showing amplitude A, wavelength lambda, crest, trough, and direction of propagation](assets/snapshot-transverse-wave.webp)
*Figure: Spatial snapshot of a transverse harmonic wave illustrating amplitude A, wavelength lambda, crest, trough, and propagation direction.*

$$
x' - x = \frac{2\pi}{k}
$$

The spatial distance after which the wave repeats itself (for example, the distance between two successive crests or two successive troughs) is the **wavelength** $\lambda$ (measured in $\text{m}$):

$$
\lambda = \frac{2\pi}{k}
$$

Solving for $k$ gives the **propagation constant** (also called the **wave number** or wave vector, measured in $\text{rad/m}$):

$$
k = \frac{2\pi}{\lambda}
$$

Unlike $\omega$ and $f$, the constant $k$ (and therefore $\lambda$) depends on **both** the nature of the medium (the same source produces different wavelengths in different media) and the source producing the wave (in a given medium, sources of different frequencies produce different wavelengths).

---

## Phase and Phase Difference

If the shape of a wave does not change as it travels through a medium, then as time $t$ increases, a given feature of the wave (such as a crest) moves to larger $x$ in such a way that the argument of the sine function stays constant:

![Sinusoidal wave diagram marking amplitude, wavelength, and phase shift](assets/sinusoidal-phase-shift.webp)
*Figure: Sinusoidal wave showing amplitude, wavelength, and phase shift.*

$$
\omega t - kx = \text{constant}
$$

This argument $(\omega t - kx)$ is called the **phase** of the wave.

To compare the oscillation states of two different points at positions $x_1$ and $x_2$ at the same instant $t$, we write their individual phases:

$$
\phi_1 = \omega t - kx_1 \quad \text{and} \quad \phi_2 = \omega t - kx_2
$$

Subtracting the two gives the **phase difference** $\Delta\phi$ between two points separated by a path difference $\Delta x = |x_2 - x_1|$:

$$
\Delta\phi = k \Delta x = \frac{2\pi}{\lambda} \Delta x
$$

From this relation, when $\Delta x = \lambda$, we get $\Delta\phi = 2\pi$. In other words, a path difference of one wavelength $\lambda$ corresponds to a phase change of $2\pi\text{ rad}$.

---

## Phase (Wave) Velocity

How fast does the wave pattern itself move forward? Since a point of constant phase (such as a crest) satisfies $\omega t - kx = \text{constant}$, we can differentiate both sides with respect to time $t$:

$$
\frac{d}{dt}(\omega t - kx) = 0 \implies \omega - k \frac{dx}{dt} = 0
$$

Solving for $\frac{dx}{dt}$ gives the **wave velocity** (or **phase velocity**) $v$:

$$
v = \frac{dx}{dt} = \frac{\omega}{k} = \frac{2\pi f}{2\pi / \lambda} = f\lambda
$$

---

## Particle Velocity and Particle Acceleration

It is vital not to confuse the **wave velocity** $v$ (how fast the pattern travels along the $x$-axis) with the **particle velocity** $v_{pa}$ (how fast an individual particle of the medium oscillates up and down along the $y$-axis).

### Particle Velocity ($v_{pa}$)

For a wave $y(x, t) = A \sin(\omega t - kx)$, a particle at a fixed position $x$ oscillates in time. Differentiating $y$ with respect to $t$ (holding $x$ constant) gives the particle velocity:

$$
v_{pa} = \frac{\partial y}{\partial t} = A\omega \cos(\omega t - kx)
$$

We can also express $v_{pa}$ directly in terms of the particle's displacement $y$. Using the identity $\cos(\omega t - kx) = \pm\sqrt{1 - \sin^2(\omega t - kx)} = \pm\sqrt{1 - \left(\frac{y}{A}\right)^2}$:

$$
v_{pa} = \pm \omega \sqrt{A^2 - y^2}
$$

The magnitude of the particle velocity is maximum when $y^2$ is minimum, i.e., at the equilibrium position $y = 0$:

$$
(v_{pa})_{\max} = A\omega
$$

### Particle Acceleration ($a_p$)

Differentiating $y(x, t)$ a second time with respect to $t$ (holding $x$ constant) gives the **particle acceleration** $a_p$:

$$
a_p = \frac{\partial^2 y(x, t)}{\partial t^2} = -\omega^2 A \sin(\omega t - kx) = -\omega^2 y
$$

Thus, the acceleration of any particle is proportional to its displacement and directed opposite to it (always pointing back toward the equilibrium line $y = 0$):

$$
a_p = -\omega^2 y
$$

---

## Equivalent Forms of the Progressive Wave Equation

Depending on which parameters are given in a problem, the same plane progressive wave $y = A \sin(\omega t - kx)$ can be written in several equivalent forms:

| Form | Substitution Used | Best Used When Given |
| :--- | :--- | :--- |
| $y = A \sin(\omega t - kx)$ | Standard form | $\omega$ and $k$ |
| $y = A \sin 2\pi\left(ft - \frac{x}{\lambda}\right)$ | $\omega = 2\pi f$, $k = \frac{2\pi}{\lambda}$ | Frequency $f$ and wavelength $\lambda$ |
| $y = A \sin 2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right)$ | $f = \frac{1}{T}$ | Time period $T$ and wavelength $\lambda$ |
| $y = A \sin k(vt - x)$ | $v = \frac{\omega}{k}$ | Wave number $k$ and wave speed $v$ |
| $y = A \sin \omega\left(t - \frac{x}{v}\right)$ | $\frac{k}{\omega} = \frac{1}{v}$ | Angular frequency $\omega$ and wave speed $v$ |

---

## 10 Problem-Solving Notes for Progressive Waves

When solving numerical and conceptual problems on plane progressive harmonic waves, keep these 10 rules in mind:

1. **Direction of propagation from the sign:** If the sign between the $t$ term and the $x$ term is negative (opposite signs for $t$ and $x$), the wave travels along the $+x$-axis. If they have the same sign, the wave travels along the $-x$-axis.
2. **Amplitude and phase:** The coefficient of the $\sin$ or $\cos$ function gives the amplitude $A$, while its entire argument $(\omega t \mp kx)$ denotes the phase.
3. **Extracting $\omega$:** The coefficient of $t$ inside the trigonometric function gives the angular frequency $\omega = 2\pi f = \frac{2\pi}{T}$.
4. **Extracting $k$:** The coefficient of $x$ inside the trigonometric function gives the propagation constant or wave number $k = \frac{2\pi}{\lambda}$.
5. **Extracting wave speed $v$:** The ratio of the coefficient of $t$ to the coefficient of $x$ gives the wave (or phase) velocity $v = \frac{\omega}{k}$, which is constant for a given medium.
6. **Particle velocity via slope of the $y$-$x$ curve:** Differentiating $y = f(x - vt)$ with respect to $t$ and $x$ relates particle velocity to the spatial slope of the wave:

$$
v_{pa} = \frac{\partial y}{\partial t} = -v \left(\frac{\partial y}{\partial x}\right) = -v \times (\text{slope of } y\text{-}x \text{ curve})
$$

Unlike wave velocity $v$, particle velocity $v_{pa}$ is not constant; it varies with position and time, reaching a maximum value of $A\omega$.

7. **Frequency invariance across media:** When a wave passes from one medium into another, its frequency $f$ does not change. Therefore, from $v = f\lambda$:

$$
\frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}
$$

8. **Fundamental mode on a string:** For a string vibrating in its fundamental mode, the wavelength is $\lambda = 2L$, where $L$ is the length of the string.
9. **Identify what is constant in $v = f\lambda$:** Before applying $v = f\lambda$ to compare two situations, carefully decide which of $v$, $f$, or $\lambda$ remains constant.
10. **Particle velocity $v_p$ and acceleration $a_p$ on a sinusoidal wave:** Consider two points $1$ and $2$ on a sinusoidal wave travelling along the $+x$-direction (both with positive displacement $y > 0$):
    - **At point 1** (on the rising slope before the crest): The slope $\frac{\partial y}{\partial x}$ is positive, so $v_p = -v \times (\text{slope})$ is negative (downwards). Since displacement $y$ is positive, $a_p = -\omega^2 y$ is negative (downwards).
    - **At point 2** (on the falling slope after the crest): The slope $\frac{\partial y}{\partial x}$ is negative, so $v_p = -v \times (\text{slope})$ is positive (upwards). Since displacement $y$ is positive, $a_p = -\omega^2 y$ is negative (downwards).
    - Note that the direction of $v_p$ reverses if the wave travels along the $-x$-direction, whereas $a_p$ always points toward the equilibrium axis ($y = 0$).

---

## Worked Examples

### Example 1: Extracting Wave Parameters, Particle Velocity, and Acceleration

The equation of a wave is:

$$
y(x, t) = 0.05 \sin\left[\frac{\pi}{2}(10x - 40t) - \frac{\pi}{4}\right]\text{ m}
$$

Find:
(a) the wavelength, the frequency, and the wave velocity
(b) the particle velocity and acceleration at $x = 0.5\text{ m}$ and $t = 0.05\text{ s}$.

**Idea / Strategy:** Expand the bracket inside the sine function so it matches the standard form $y(x, t) = A \sin(kx - \omega t + \phi)$. Read off $k$ and $\omega$ directly to find $\lambda$, $f$, and $v$. Then differentiate $y$ with respect to $t$ once and twice to evaluate $v_{pa}$ and $a_p$ at the given $x$ and $t$.

**Step 1: Rewrite in standard form.**

Distributing $\frac{\pi}{2}$ inside the parentheses:

$$
y(x, t) = 0.05 \sin\left(5\pi x - 20\pi t - \frac{\pi}{4}\right)\text{ m}
$$

Comparing with $y(x, t) = A \sin(kx - \omega t + \phi)$, we identify:
- Amplitude: $A = 0.05\text{ m}$
- Wave number: $k = 5\pi\text{ rad/m}$
- Angular frequency: $\omega = 20\pi\text{ rad/s}$

**Step 2: Find wavelength, frequency, and wave velocity.**

From $k = \frac{2\pi}{\lambda}$:

$$
\lambda = \frac{2\pi}{k} = \frac{2\pi}{5\pi} = 0.4\text{ m}
$$

From $\omega = 2\pi f$:

$$
f = \frac{\omega}{2\pi} = \frac{20\pi}{2\pi} = 10\text{ Hz}
$$

The wave velocity is:

$$
v = f\lambda = \frac{\omega}{k} = \frac{20\pi}{5\pi} = 4\text{ m/s}
$$

Since $x$ and $t$ have opposite signs, the wave travels in the $+x$-direction.

**Step 3: Find particle velocity and acceleration at $x = 0.5\text{ m}$ and $t = 0.05\text{ s}$.**

First, compute the phase at $x = 0.5\text{ m}$ and $t = 0.05\text{ s}$:

$$
5\pi(0.5) - 20\pi(0.05) - \frac{\pi}{4} = \frac{5\pi}{2} - \pi - \frac{\pi}{4} = \frac{5\pi}{4}\text{ rad}
$$

Differentiating $y(x, t)$ with respect to $t$:

$$
v_{pa} = \frac{\partial y}{\partial t} = (0.05)(-20\pi) \cos\left(5\pi x - 20\pi t - \frac{\pi}{4}\right)
$$

Substituting the phase $\frac{5\pi}{4}$ (where $\cos\left(\frac{5\pi}{4}\right) = -\frac{1}{\sqrt{2}}$):

$$
v_{pa} = -\pi \cos\left(\frac{5\pi}{4}\right) = -\pi\left(-\frac{1}{\sqrt{2}}\right) = \frac{\pi}{\sqrt{2}} \approx 2.22\text{ m/s}
$$

Differentiating a second time with respect to $t$:

$$
a_p = \frac{\partial^2 y}{\partial t^2} = -(20\pi)^2 (0.05) \sin\left(5\pi x - 20\pi t - \frac{\pi}{4}\right)
$$

Substituting the phase $\frac{5\pi}{4}$ (where $\sin\left(\frac{5\pi}{4}\right) = -\frac{1}{\sqrt{2}}$):

$$
a_p = -20\pi^2 \left(-\frac{1}{\sqrt{2}}\right) = \frac{20\pi^2}{\sqrt{2}} \approx 140\text{ m/s}^2
$$

---

### Example 2: Writing a Wave Equation from a Snapshot Graph

A snapshot of a sinusoidal travelling wave is taken at $t = 0.3\text{ s}$. The wavelength is $7.5\text{ cm}$ and the amplitude is $2\text{ cm}$. If the crest $P$ was at $x = 0$ at $t = 0$, and at $t = 0.3\text{ s}$ the crest $P$ is at $x = 1.2\text{ cm}$, write the equation of the travelling wave.

**Idea / Strategy:** Use the given amplitude and wavelength to find $A$ and $k$. Use the distance moved by the crest $P$ in $0.3\text{ s}$ to find the wave speed $v$ and direction of travel, then compute $\omega = vk$. Since the crest (maximum displacement) was at $x = 0$ when $t = 0$, a cosine function $y = A \cos(kx - \omega t)$ naturally fits the initial condition.

**Step 1: Find $A$ and $k$.**

We are given $A = 2\text{ cm}$ and $\lambda = 7.5\text{ cm}$. Therefore:

$$
k = \frac{2\pi}{\lambda} = \frac{2\pi}{7.5} \approx 0.84\text{ cm}^{-1}
$$

**Step 2: Find the wave speed $v$ and angular frequency $\omega$.**

The crest $P$ travelled a distance of $1.2\text{ cm}$ along the $+x$-direction in $0.3\text{ s}$, so:

$$
v = \frac{1.2\text{ cm}}{0.3\text{ s}} = 4\text{ cm/s}
$$

Thus, the angular frequency is:

$$
\omega = vk = (4\text{ cm/s})(0.84\text{ cm}^{-1}) = 3.36\text{ rad/s}
$$

**Step 3: Write the wave equation.**

Because the wave travels along the $+x$-direction and has a crest ($y = +A$) at $x = 0$ when $t = 0$, we use the cosine form:

$$
y(x, t) = A \cos(kx - \omega t) = A \cos(\omega t - kx)
$$

Substituting $A = 2\text{ cm}$, $k = 0.84\text{ cm}^{-1}$, and $\omega = 3.36\text{ rad/s}$:

$$
y(x, t) = (2\text{ cm}) \cos\left[(0.84\text{ cm}^{-1})x - (3.36\text{ rad/s})t\right]
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| General 1D harmonic wave | $y = A \sin(\omega t \mp kx \pm \phi)$ | Displacement ($\text{m}$); $-$ for $+x$, $+$ for $-x$ |
| Angular frequency | $\omega = 2\pi f = \frac{2\pi}{T}$ | Source property ($\text{rad/s}$) |
| Wave number / propagation constant | $k = \frac{2\pi}{\lambda}$ | Spatial frequency ($\text{rad/m}$) |
| Phase difference | $\Delta\phi = \frac{2\pi}{\lambda}\Delta x = k\Delta x$ | Phase shift over distance $\Delta x$ ($\text{rad}$) |
| Wave (phase) velocity | $v = \frac{\omega}{k} = f\lambda$ | Speed of wave pattern ($\text{m/s}$) |
| Particle velocity | $v_{pa} = \frac{\partial y}{\partial t} = A\omega \cos(\omega t - kx) = \pm\omega\sqrt{A^2 - y^2}$ | Speed of medium particle ($\text{m/s}$); max is $A\omega$ |
| Particle velocity via slope | $v_{pa} = -v \left(\frac{\partial y}{\partial x}\right)$ | Links $v_{pa}$ to $y$-$x$ graph slope ($\text{m/s}$) |
| Particle acceleration | $a_p = \frac{\partial^2 y}{\partial t^2} = -\omega^2 y$ | Restoring acceleration ($\text{m/s}^2$) |
| Refraction across media | $\frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}$ | Since frequency $f$ stays constant |

---

## Common Mistakes and JEE Traps

1. **Confusing wave velocity with particle velocity:**
   - **Wrong:** Thinking $v = f\lambda$ gives the speed of a particle oscillating on the string.
   - **Right:** $v = \frac{\omega}{k} = f\lambda$ is the constant speed of the **wave pattern** in the medium, whereas particle velocity $v_{pa} = \frac{\partial y}{\partial t}$ varies continuously with time and position, with maximum value $A\omega$.

2. **Getting the direction of propagation backwards:**
   - **Wrong:** Assuming $y = A \sin(\omega t + kx)$ travels in the $+x$-direction because of the $+$ sign.
   - **Right:** When the $t$ and $x$ terms have the **same** sign ($\omega t + kx$), the wave travels in the **$-x$-direction**. When they have **opposite** signs ($\omega t - kx$ or $kx - \omega t$), it travels in the **$+x$-direction**.

3. **Assuming wavelength stays constant when a wave enters a new medium:**
   - **Wrong:** Keeping $\lambda$ fixed when a wave crosses from one medium to another.
   - **Right:** **Frequency $f$** (and $\omega, T$) is set by the source and stays constant across media; both wave speed $v$ and wavelength $\lambda$ change according to $\frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}$.

4. **Using $\sin$ instead of $\cos$ when a crest is at $x = 0, t = 0$:**
   - **Wrong:** Writing $y = A \sin(kx - \omega t)$ when the snapshot shows a crest at $x = 0$ at $t = 0$.
   - **Right:** At $x = 0, t = 0$, $\sin(0) = 0$ (equilibrium), whereas $\cos(0) = 1$ (crest). Use $y = A \cos(kx - \omega t)$ when maximum positive displacement starts at the origin.

---

## Quick Check (Try It Yourself)

1. A progressive wave is given by $y(x, t) = 0.04 \sin(10\pi t + 2\pi x)\text{ m}$. Determine its direction of propagation, wavelength, frequency, and wave speed.

<details>
<summary>Show Answer & Explanation</summary>

Since the $t$ and $x$ terms have the same sign ($+$), the wave propagates in the **$-x$-direction**.

Comparing with $y = A \sin(\omega t + kx)$:

$$k = 2\pi\text{ rad/m} \implies \lambda = \frac{2\pi}{k} = \frac{2\pi}{2\pi} = 1\text{ m}$$

$$\omega = 10\pi\text{ rad/s} \implies f = \frac{\omega}{2\pi} = \frac{10\pi}{2\pi} = 5\text{ Hz}$$

$$v = \frac{\omega}{k} = \frac{10\pi}{2\pi} = 5\text{ m/s}$$

</details>

2. Two points on a progressive wave of wavelength $\lambda = 2\text{ m}$ are separated by $\Delta x = 0.5\text{ m}$ along the direction of propagation. What is the phase difference between them?

<details>
<summary>Show Answer & Explanation</summary>

Using $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$:

$$\Delta\phi = \frac{2\pi}{2}(0.5) = \frac{\pi}{2}\text{ rad}$$

</details>

3. A harmonic wave has amplitude $A = 0.1\text{ m}$ and angular frequency $\omega = 20\text{ rad/s}$. Find the maximum particle velocity and the particle acceleration when the displacement is $y = 0.05\text{ m}$.

<details>
<summary>Show Answer & Explanation</summary>

Maximum particle velocity:

$$(v_{pa})_{\max} = A\omega = (0.1\text{ m})(20\text{ rad/s}) = 2\text{ m/s}$$

Particle acceleration at $y = 0.05\text{ m}$:

$$a_p = -\omega^2 y = -(20)^2(0.05) = -400(0.05) = -20\text{ m/s}^2$$

</details>

