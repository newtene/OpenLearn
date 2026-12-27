# Galvanometer Half Deflection Method

## Introduction

Have you ever wondered how physicists detect a tiny electric current so small that an ordinary ammeter wouldn't even budge and measure the internal resistance of the detector itself without damaging it? A **galvanometer** is the go-to instrument for spotting and measuring weak currents in a circuit, and the **half-deflection method** is a clever laboratory technique used to find both the galvanometer's internal resistance $G$ and its sensitivity (figure of merit $k$).

Think of a galvanometer like a delicate spring-loaded water wheel placed in a gentle stream. Even a trickle of water pushes the wheel slightly against the spring; the stronger the trickle, the further the pointer turns. Now suppose you want to know how much resistance the water wheel channel itself offers, without taking it apart. If you open a bypass channel alongside it and adjust that bypass until the wheel's deflection drops to *half* its original value, the current has split equally between the two paths meaning the bypass resistance must be nearly equal to the wheel's own resistance!

Before diving into this lesson, you should be comfortable with:
- Ohm's Law ($V = IR$) and series/parallel combinations of resistors
- Basic DC circuit components (battery/cell, plug keys, and resistance boxes)
- Straight-line equations ($y = mx + c$) and reading slopes and intercepts from a graph

---

## Galvanometer Basics and Working Principle

A **galvanometer** is a device used to detect the presence of current or to measure weak electric current in a circuit. It works on the principle that a current-carrying coil placed in a uniform magnetic field experiences a magnetic torque.

![Schematic diagram of a moving-coil galvanometer showing the permanent magnet, current-carrying coil, restoring spring, and pointer scale](content/jee/physics/current-electricity/assets/moving-coil-galvanometer-diagram.webp)
*Figure: Internal construction of a moving-coil (D'Arsenval/Weston) galvanometer: current in the coil creates a magnetic torque balanced by a restoring spring.*

Broadly, galvanometers are classified into two types:
1. **Moving coil type** (where the coil rotates in a fixed magnetic field)
2. **Moving magnet type** (such as a Tangent Galvanometer)

Within moving coil galvanometers, laboratory design depends on the required precision:

| Type | Where Used | Key Characteristic |
| :--- | :--- | :--- |
| **Suspension type** | Advanced laboratories in colleges and universities | Used for very accurate measurements |
| **Pivoted type (Weston)** | School laboratories | Rugged, compact design with a pivoted coil |

### Equilibrium of the Coil

When a current $I$ flows through a coil of $N$ turns and area $A$ placed in a uniform magnetic field $B$, the coil experiences a **deflecting torque**:

$$
\tau_{\text{deflecting}} = NIAB
$$

As the coil twists by an angle (or scale deflection) $\theta$, a spring or suspension fibre produces an opposing **restoring torque**:

$$
\tau_{\text{restoring}} = C\theta
$$

Here, $C$ is the torsional constant (restoring torque per unit twist). In equilibrium, these two opposing torques balance each other:

$$
\tau_{\text{deflecting}} = \tau_{\text{restoring}}
$$

$$
NIAB = C\theta
$$

Solving for the current $I$ gives:

$$
I = \left(\frac{C}{BAN}\right)\theta = k\theta
$$

where $k = \frac{C}{BAN}$ is the **galvanometer's constant**. Because $C$, $B$, $A$, and $N$ are constants for a given instrument, $I \propto \theta$: the deflection of the needle in the galvanometer is directly proportional to the current flowing through it.

---

## Figure of Merit, Current Sensitivity, and Voltage Sensitivity

To compare how responsive different galvanometers are, we use three closely related quantities. Intuition first: if you need a *tiny* current to move the needle by one division, the instrument is very sensitive (small $k$, large $S_C$).

### Figure of Merit ($F$ or $k$)

The **figure of merit** is the current required to produce a deflection of one division in the galvanometer. It is equal to the galvanometer's constant $k$:

$$
F = \frac{I}{\theta} = k
$$

Its unit is amperes per division ($\text{A/div}$).

### Current Sensitivity ($S_C$)

The **current sensitivity** is the deflection produced per unit current. It is the exact reciprocal of the figure of merit:

$$
S_C = \frac{\theta}{I} = \frac{1}{k} = \frac{1}{F}
$$

Its unit is divisions per ampere ($\text{div/A}$).

### Voltage Sensitivity ($S_V$)

The **voltage sensitivity** is the deflection produced per unit voltage applied across the galvanometer. Using Ohm's law ($V = IR$, where $R$ here represents the resistance across which $V$ is applied, such as the galvanometer resistance):

$$
S_V = \frac{\theta}{V} = \frac{\theta}{IR} = \frac{S_C}{R}
$$

Its unit is divisions per volt ($\text{div/V}$).

---

## Half Deflection Method: Objective and Apparatus

### Experiment Objective

1. To determine the resistance $G$ of a galvanometer by the half-deflection method.
2. To find its figure of merit $k$.

### Apparatus Required

- A galvanometer ($G$)
- A battery or accumulator ($E$)
- A high resistance box, HRB ($R$, typically up to $10\text{ k}\Omega$)
- A low resistance box, LRB ($S$, typically $0\text{ to }200\ \Omega$)
- Two one-way plug keys ($K_1$ and $K_2$)
- Connecting wires

### Circuit Layout

The circuit consists of two loops sharing the galvanometer branch $AB$:
- **Main loop:** The battery $E$, one-way key $K_1$, high resistance box HRB ($R$), and galvanometer $G$ (connected between terminals $A$ and $B$) are all connected in series.
- **Shunt loop:** Connected in parallel across the galvanometer terminals $A$ and $B$ is a series combination of the low resistance box LRB ($S$) and the second one-way key $K_2$.

```mermaid
flowchart TD
    A["Introduce high resistance R in HRB"] --> B["Close key K1 (keep K2 open)"]
    B --> C["Adjust R to get a large, even-division deflection theta"]
    C --> D["Close key K2 to connect LRB shunt S in parallel with G"]
    D --> E["Adjust S until deflection drops to exactly theta/2"]
    E --> F["Record R, S, and theta; compute G and k"]
```

---

## Theory and Step-by-Step Derivations

### Part A: Resistance of the Galvanometer ($G$)

Suppose a high resistance $R$ is introduced in the HRB, key $K_1$ is closed, and key $K_2$ is kept **open**. Because the shunt branch is disconnected, all current flows through the main series loop of $R$ and $G$. The galvanometer draws a current $I_g$ and shows a deflection $\theta$:

$$
I_g = \frac{E}{R + G}
$$

Now, key $K_2$ is **closed**, putting the shunt resistance $S$ from the LRB in parallel with the galvanometer resistance $G$. The equivalent resistance of the parallel combination between $A$ and $B$ is $\frac{GS}{G+S}$, so the total current $I$ drawn from the battery becomes:

$$
I = \frac{E}{R + \frac{GS}{G + S}} = \frac{E(G + S)}{R(G + S) + GS}
$$

By current division between the parallel branches $G$ and $S$, the new current $I'_g$ passing through the galvanometer is:

$$
I'_g = I \left(\frac{S}{G + S}\right) = \frac{ES}{R(G + S) + GS}
$$

We adjust $S$ until the galvanometer deflection becomes **half** of its original value ($\frac{\theta}{2}$). Since deflection is directly proportional to current ($I \propto \theta$), halving the deflection means halving the galvanometer current:

$$
I'_g = \frac{1}{2} I_g
$$

Substituting the expressions for $I'_g$ and $I_g$:

$$
\frac{ES}{R(G + S) + GS} = \frac{1}{2} \left(\frac{E}{R + G}\right)
$$

Canceling $E$ from both sides and cross-multiplying:

$$
2S(R + G) = R(G + S) + GS
$$

$$
2RS + 2GS = RG + RS + GS
$$

$$
RS + GS = RG
$$

$$
G(R - S) = RS
$$

$$
G = \frac{RS}{R - S}
$$

**Approximation when $R \gg S$:** In practice, $R$ is chosen in thousands of ohms while $S$ is around $50\text{–}200\ \Omega$. When $R \gg S$, $S$ can be neglected in comparison to $R$ in the denominator ($R - S \approx R$), which simplifies the formula to:

$$
G \approx S
$$

### Part B: Figure of Merit ($k$)

With key $K_2$ open and a high resistance $R$ in the circuit, the current through the galvanometer is $I_g = k\theta$. Combining this with $I_g = \frac{E}{R + G}$:

$$
k\theta = \frac{E}{R + G}
$$

$$
k = \frac{1}{\theta} \left(\frac{E}{R + G}\right)
$$

If the galvanometer scale has $n$ divisions on one side of the zero mark, the **maximum (full-scale deflection) current** that the galvanometer can measure is:

$$
I_{\text{max}} = n \times k
$$

### Part C: Graph of $1/\theta$ versus $R$

Rearranging the figure of merit equation gives a linear relationship between $\frac{1}{\theta}$ and $R$:

$$
\frac{1}{\theta} = \left(\frac{k}{E}\right)R + \left(\frac{k}{E}\right)G
$$

Comparing this with the straight-line equation $y = mx + c$:
- **Vertical axis ($y$):** $\frac{1}{\theta}$ (in $\text{div}^{-1}$)
- **Horizontal axis ($x$):** $R$ (in $\Omega$)
- **Slope ($m$):** $\frac{k}{E}$, so $k = mE$
- **Vertical intercept ($c$):** $\frac{k}{E}G$

---

## Precautions and Sources of Error

### Precautions

1. All connections in the circuit should be neat, clean, and tight.
2. All plugs in the HRB and LRB should be tight.
3. A very high resistance $R$ from the HRB should be introduced **first**, and only then should key $K_1$ be closed, to avoid any over-current damage to the galvanometer.
4. The emf $E$ of the cell or battery should remain constant throughout the experiment.
5. The initial deflection $\theta$ in the galvanometer should be as large as possible and should be an **even number of divisions** (so that $\frac{\theta}{2}$ can be read cleanly on the scale).

### Sources of Error

1. The plugs of the HRB and LRB may not be clean (introducing unwanted contact resistance).
2. The emf of the battery may not be constant during the readings.
3. The galvanometer scale divisions may not be uniform.

---

## Worked Examples

### Example 1: Finding Galvanometer Resistance $G$ (Exact vs. Approximate)

**Idea / Strategy:** Use the exact half-deflection formula $G = \frac{RS}{R - S}$ first, then compare it with the $R \gg S$ approximation $G \approx S$.

In a half-deflection experiment, a student introduces $R = 4950\ \Omega$ in the HRB and closes $K_1$ to get a deflection of $24$ divisions. After closing $K_2$, she adjusts the LRB to $S = 50\ \Omega$ to bring the deflection to $12$ divisions. Find the exact resistance $G$ of the galvanometer and compare it with the approximate value.

**Step 1: Apply the exact formula.**

$$
G = \frac{RS}{R - S} = \frac{4950 \times 50}{4950 - 50}
$$

$$
G = \frac{247500}{4900} \approx 50.51\ \Omega
$$

**Step 2: Compare with the $R \gg S$ approximation.**

Since $R = 4950\ \Omega \gg S = 50\ \Omega$, the approximation gives $G \approx S = 50\ \Omega$, which is within about $1\%$ of the exact value.

---

### Example 2: Figure of Merit, Current Sensitivity, and Full-Scale Current

**Idea / Strategy:** Compute $k$ from $k = \frac{1}{\theta}\left(\frac{E}{R+G}\right)$, take its reciprocal for $S_C$, and multiply $k$ by the number of divisions on one side of the scale for full-scale deflection current.

A galvanometer of resistance $G = 100\ \Omega$ is connected in series with a battery of emf $E = 2\text{ V}$ and a high resistance $R = 4900\ \Omega$. With $K_2$ open, the galvanometer shows a deflection of $\theta = 20$ divisions. If the galvanometer scale has $30$ divisions on each side of zero, find:
1. The figure of merit $k$
2. The current sensitivity $S_C$
3. The full-scale deflection current

**Step 1: Calculate the figure of merit $k$.**

$$
k = \frac{1}{\theta} \left(\frac{E}{R + G}\right) = \frac{1}{20} \left(\frac{2}{4900 + 100}\right)
$$

$$
k = \frac{2}{20 \times 5000} = 2 \times 10^{-5}\text{ A/div}
$$

**Step 2: Calculate the current sensitivity $S_C$.**

$$
S_C = \frac{1}{k} = \frac{1}{2 \times 10^{-5}} = 5 \times 10^{4}\text{ div/A}
$$

**Step 3: Calculate the full-scale deflection current.**

$$
I_{\text{max}} = \text{Number of divisions on one side} \times k = 30 \times 2 \times 10^{-5} = 6 \times 10^{-4}\text{ A} = 0.6\text{ mA}
$$

---

### Example 3: Extracting $k$ and $G$ from a $1/\theta$ vs. $R$ Graph

**Idea / Strategy:** Match the experimental straight-line equation $\frac{1}{\theta} = \frac{k}{E}R + \frac{k}{E}G$ to $y = mx + c$ so that $k = mE$ and $G = \frac{c}{m}$.

Using a constant battery of emf $E = 3\text{ V}$, a student measures $\theta$ for several values of $R$ (with $K_2$ open) and plots $\frac{1}{\theta}$ on the $y$-axis against $R$ on the $x$-axis. The best-fit straight line has a slope $m = 1.0 \times 10^{-5}\ \text{div}^{-1}\Omega^{-1}$ and a $y$-intercept $c = 1.2 \times 10^{-3}\ \text{div}^{-1}$. Determine the figure of merit $k$ and the galvanometer resistance $G$.

**Step 1: Find $k$ from the slope.**

Since $m = \frac{k}{E}$:

$$
k = mE = (1.0 \times 10^{-5}\ \text{div}^{-1}\Omega^{-1}) \times (3\text{ V}) = 3.0 \times 10^{-5}\text{ A/div}
$$

**Step 2: Find $G$ from the $y$-intercept.**

Since $c = \frac{k}{E}G = mG$:

$$
G = \frac{c}{m} = \frac{1.2 \times 10^{-3}\ \text{div}^{-1}}{1.0 \times 10^{-5}\ \text{div}^{-1}\Omega^{-1}} = 120\ \Omega
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Coil equilibrium | $NIAB = C\theta$ | Deflecting torque equals restoring torque |
| Current–deflection law | $I = k\theta$, where $k = \frac{C}{BAN}$ | Current is proportional to deflection ($\text{A}$) |
| Figure of merit | $F = \frac{I}{\theta} = k$ | Current per unit division ($\text{A/div}$) |
| Current sensitivity | $S_C = \frac{\theta}{I} = \frac{1}{k} = \frac{1}{F}$ | Deflection per unit current ($\text{div/A}$) |
| Voltage sensitivity | $S_V = \frac{\theta}{V} = \frac{\theta}{IR} = \frac{S_C}{R}$ | Deflection per unit voltage ($\text{div/V}$) |
| Galvanometer resistance (exact) | $G = \frac{RS}{R - S}$ | Resistance of galvanometer ($\Omega$) |
| Galvanometer resistance ($R \gg S$) | $G \approx S$ | Shunt approximation ($\Omega$) |
| Figure of merit (experiment) | $k = \frac{1}{\theta}\left(\frac{E}{R + G}\right)$ | Experimental figure of merit ($\text{A/div}$) |
| Linear graph equation | $\frac{1}{\theta} = \frac{k}{E}R + \frac{k}{E}G$ | Straight line of $\frac{1}{\theta}$ vs. $R$ ($\text{div}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Trap: Closing $K_1$ before introducing high resistance $R$**
   - **Wrong:** Closing $K_1$ with $R = 0$ and then adjusting $R$ upward.
   - **Right:** Always introduce a very high resistance $R$ in the HRB **first**, then close $K_1$. Otherwise, a large surge of current will damage the delicate galvanometer coil.

2. **Trap: Using $G = S$ when $R$ is not much larger than $S$**
   - **Wrong:** Always assuming $G = S$ regardless of the value of $R$.
   - **Right:** $G \approx S$ is only valid when $R \gg S$. If $R$ is comparable to $S$ (or if exact precision is required), always use $G = \frac{RS}{R - S}$.

3. **Trap: Confusing Figure of Merit ($k$) with Current Sensitivity ($S_C$)**
   - **Wrong:** Thinking a larger figure of merit means a more sensitive galvanometer.
   - **Right:** $S_C = \frac{1}{k}$. A **smaller** figure of merit $k$ means less current is needed per division, which means **higher** current sensitivity.

---

## Quick Check (Try It Yourself)

1. Why must the initial deflection $\theta$ in the half-deflection experiment be chosen as a large, even number of divisions?

<details>
<summary>Show Answer & Explanation</summary>

Choosing $\theta$ as an **even number of divisions** ensures that $\frac{\theta}{2}$ falls cleanly on an integer scale mark when adjusting $S$, avoiding estimation errors between divisions. Keeping $\theta$ **as large as possible** reduces the relative reading error on the scale.

</details>

2. In a circuit with $E = 4\text{ V}$, $R = 3920\ \Omega$, and $G = 80\ \Omega$, the galvanometer shows a deflection of $\theta = 25\text{ divisions}$ with $K_2$ open. Calculate the figure of merit $k$ and the current sensitivity $S_C$.

<details>
<summary>Show Answer & Explanation</summary>

Using $k = \frac{1}{\theta}\left(\frac{E}{R+G}\right)$:

$$
k = \frac{1}{25}\left(\frac{4}{3920 + 80}\right) = \frac{4}{25 \times 4000} = 4 \times 10^{-5}\text{ A/div}
$$

The current sensitivity is the reciprocal of $k$:

$$
S_C = \frac{1}{k} = \frac{1}{4 \times 10^{-5}} = 2.5 \times 10^{4}\text{ div/A}
$$

</details>

3. A student obtains a deflection $\theta$ with $R = 1900\ \Omega$ ($K_2$ open) and $\frac{\theta}{2}$ with $S = 100\ \Omega$ ($K_2$ closed). Find the exact resistance $G$ of the galvanometer.

<details>
<summary>Show Answer & Explanation</summary>

Using the exact formula $G = \frac{RS}{R - S}$:

$$
G = \frac{1900 \times 100}{1900 - 100} = \frac{190000}{1800} = \frac{950}{9} \approx 105.56\ \Omega
$$

</details>

