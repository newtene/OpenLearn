## Introduction

When you plug a charger, a fan, or a fluorescent tube into a wall socket, the alternating current (AC) rarely flows through just a resistor, an inductor, or a capacitor on its own. Real-world circuits almost always combine resistance with inductance (such as a motor winding or a choke coil) or resistance with capacitance (such as timing and filtering networks). Understanding how a resistor behaves alongside an inductor or a capacitor is the essential bridge between single-component AC theory and full $L$-$C$-$R$ circuits.

Think of pushing a heavy shopping cart across a rough floor that also has a springy bumper or a heavy flywheel attached. The rough floor resists motion right away in step with your push (just like a resistor $R$), while the flywheel or spring either opposes sudden changes in speed or stores and releases energy out of step with your push (just like an inductor $L$ or capacitor $C$). Because these two effects do not peak at the same instant, you cannot simply add their voltages like ordinary numbers on a grocery receipt you have to combine them using **phasors** (rotating vectors).

**Prerequisites:** Before starting this lesson, you should be familiar with:
- Purely resistive, purely inductive ($X_L = \omega L$), and purely capacitive ($X_C = \frac{1}{\omega C}$) AC circuits.
- Basic trigonometry and the Pythagorean theorem for right-angled triangles.

---

## Resistance and Inductance in Series ($R$-$L$ Circuit)

A series $R$-$L$ circuit consists of a resistance $R$ and an inductance $L$ connected in series with a source of alternating emf $E = E_0 \sin \omega t$. Because $R$ and $L$ are in series, the **same instantaneous current $I$** flows through both components at every moment.

![Series rl ac circuit](assets/series-rl-ac-circuit.webp)
*Figure: Series rl ac circuit*

### Voltage and Phasor Diagram

Even though both components carry the same current $I$, their potential differences behave differently with respect to time:
- Across the resistor, the potential difference is $V_R = I R$, and $V_R$ is **in phase** with the current $I$.
- Across the inductor, the potential difference is $V_L = I X_L$, and $V_L$ **leads** the current $I$ by $90^\circ$ ($\frac{\pi}{2}$ radians).

Because $V_R$ and $V_L$ are out of phase by $90^\circ$, they are mutually perpendicular on a phasor diagram. You cannot add them algebraically:

$$
E \neq V_R + V_L
$$

Instead, if vector $OP$ along the horizontal axis represents $V_R$ (in phase with $I$) and vector $OQ$ along the vertical axis represents $V_L$ (leading $I$ by $90^\circ$), the resultant applied emf $E$ is given by the diagonal vector $OR$ of the rectangle formed by $OP$ and $OQ$.

### Resultant EMF and Current

Applying the Pythagorean theorem to the right-angled phasor triangle gives the magnitude of the resultant emf $E$:

$$
E = \sqrt{V_R^2 + V_L^2}
$$

Substituting $V_R = I R$ and $V_L = I X_L$:

$$
E^2 = V_R^2 + V_L^2 = I^2 (R^2 + X_L^2)
$$

Solving for the current $I$:

$$
I = \frac{E}{\sqrt{R^2 + X_L^2}}
$$

### Phase Angle ($\phi$)

From the phasor diagram, the applied emf $E$ leads the current $I$ or equivalently, the current $I$ lags behind the applied emf $E$ by a phase angle $\phi$ (between $0$ and $\frac{\pi}{2}$). Using the right-angled triangle of voltages:

$$
\tan \phi = \frac{V_L}{V_R} = \frac{I X_L}{I R} = \frac{X_L}{R} = \frac{\omega L}{R}
$$

Therefore, the phase angle is:

$$
\phi = \tan^{-1}\left(\frac{\omega L}{R}\right)
$$

### Impedance Triangle, Inductive Impedance, and Admittance

If we divide every side of the voltage phasor triangle ($V_R$, $V_L$, $E$) by the current $I$, we obtain a similar right-angled triangle called the **impedance triangle**:
- The horizontal base represents the resistance $R$.
- The vertical side represents the inductive reactance $X_L = \omega L = 2 \pi f L$.
- The hypotenuse represents the effective opposition offered by the $R$-$L$ circuit to alternating current, called the **inductive impedance** $Z_L$, making an angle $\phi$ with $R$.

![Right-angled impedance triangle with horizontal resistance R, vertical reactance X, and hypotenuse |Z|](assets/impedance-triangle.webp)
*Figure: Impedance triangle showing real resistance R along the horizontal axis, reactance X along the vertical axis, resultant impedance magnitude |Z|, and phase angle theta.*

For the peak current $I_0 = \frac{E_0}{\sqrt{R^2 + \omega^2 L^2}}$, the effective opposition $\sqrt{R^2 + \omega^2 L^2}$ is the inductive impedance $Z_L$:

$$
Z_L = \sqrt{R^2 + \omega^2 L^2} = \sqrt{R^2 + (2 \pi f L)^2}
$$

As the frequency $f$ increases, $X_L$ increases, so $Z_L$ increases. At very low frequencies ($X_L \to 0$), $Z_L \approx R$; at very high frequencies, $Z_L \approx X_L$.

The reciprocal of impedance is called **admittance** ($Y_L$):

$$
Y_L = \frac{1}{Z_L} = \frac{1}{\sqrt{R^2 + \omega^2 L^2}}
$$

---

## Resistance and Capacitor in Series ($R$-$C$ Circuit)

A series $R$-$C$ circuit consists of a resistance $R$ and a capacitor $C$ connected in series with an alternating emf source of peak value $E_0$ ($E = E_0 \sin \omega t$). Just as before, the **same instantaneous current $I$** flows through both the resistor and the capacitor at every instant.

![Series rc circuit](assets/series-rc-circuit.webp)
*Figure: Series rc circuit*

### Voltage and Phasor Diagram

The instantaneous potential differences across $R$ and $C$ are $V_R = I R$ and $V_C = I X_C$, where $X_C = \frac{1}{\omega C}$ is the capacitive reactance. Their phase relationships with $I$ are:
- $V_R$ is **in phase** with $I$.
- $V_C$ **lags behind** $I$ by $90^\circ$ ($\frac{\pi}{2}$ radians).

On the phasor diagram, vector $OP$ along the positive horizontal axis represents $V_R$ (in phase with $I$), while vector $OQ$ pointing vertically downward represents $V_C$ (lagging $I$ by $\frac{\pi}{2}$). The diagonal vector $OS$ represents the resultant applied emf $E$.

### Resultant EMF, Current, and Capacitive Impedance

Since $V_R$ and $V_C$ are perpendicular, the resultant applied emf $E$ is:

$$
E = \sqrt{V_R^2 + V_C^2}
$$

Squaring both sides and substituting $V_R = I R$ and $V_C = I X_C$:

$$
E^2 = V_R^2 + V_C^2 = I^2 (R^2 + X_C^2)
$$

Solving for the current $I$:

$$
I = \frac{E}{\sqrt{R^2 + X_C^2}}
$$

The term $\sqrt{R^2 + X_C^2}$ represents the effective opposition offered by the $R$-$C$ circuit to the flow of AC and is called the **capacitive impedance** $Z_C$:

$$
Z_C = \sqrt{R^2 + X_C^2} = \sqrt{R^2 + \left(\frac{1}{\omega C}\right)^2}
$$

As the frequency $f$ increases, $X_C = \frac{1}{2 \pi f C}$ decreases, so $Z_C$ decreases. At very low frequencies, $Z_C \approx X_C$; at very high frequencies ($X_C \to 0$), $Z_C \approx R$.

### Phase Angle ($\phi$)

The phasor diagram shows that in an $R$-$C$ circuit, the applied emf $E$ **lags behind** the current $I$ (or equivalently, the current $I$ **leads** the emf $E$) by a phase angle $\phi$ (between $0$ and $\frac{\pi}{2}$, or written as $-\frac{\pi}{2}$ to $0$ when measuring $V$ relative to $I$):

$$
\tan \phi = \frac{V_C}{V_R} = \frac{X_C}{R} = \frac{1 / (\omega C)}{R} = \frac{1}{\omega C R}
$$

$$
\phi = \tan^{-1}\left(\frac{1}{\omega C R}\right)
$$

---

## Side-by-Side Comparison: Series $R$-$L$ vs. Series $R$-$C$ Circuits

Before solving numerical problems, it helps to contrast the two circuits side by side so you can immediately see how the inductor and capacitor mirror each other.

| Property | Series $R$-$L$ Circuit | Series $R$-$C$ Circuit |
| :--- | :--- | :--- |
| **Current in components** | Same $I$ in $R$ and $L$ | Same $I$ in $R$ and $C$ |
| **Reactive voltage phase** | $V_L$ leads $I$ by $90^\circ$ | $V_C$ lags $I$ by $90^\circ$ |
| **Resultant voltage** | $E = \sqrt{V_R^2 + V_L^2}$ | $E = \sqrt{V_R^2 + V_C^2}$ |
| **Phase between $E$ and $I$** | $E$ leads $I$ ($\phi$ from $0$ to $\frac{\pi}{2}$) | $E$ lags $I$ ($\phi$ from $-\frac{\pi}{2}$ to $0$) |
| **Impedance $Z$** | $Z_L = \sqrt{R^2 + X_L^2}$ | $Z_C = \sqrt{R^2 + X_C^2}$ |
| **Effect of increasing $f$** | $f \uparrow \implies Z_L \uparrow$ | $f \uparrow \implies Z_C \downarrow$ |

---

## Worked Examples

### Example 1: Finding Inductor Voltage in a Series $R$-$L$ Circuit

In a series $R$-$L$ circuit connected to an AC source $V = 100\sqrt{2} \sin \omega t\text{ V}$, the voltage across the resistor is measured to be $V_R = 60\text{ V}$. Calculate the voltage across the inductor $V_L$.

**Idea / Strategy:** Extract the rms supply voltage $V$ from the peak voltage $V_0 = 100\sqrt{2}\text{ V}$, then use the phasor relation $V^2 = V_R^2 + V_L^2$ to solve for $V_L$.

1. Identify the rms supply voltage from $V = V_0 \sin \omega t$:

$$
V = \frac{V_0}{\sqrt{2}} = \frac{100\sqrt{2}}{\sqrt{2}} = 100\text{ V}
$$

2. Use the series $R$-$L$ voltage relation $V^2 = V_R^2 + V_L^2$:

$$
V_L^2 = V^2 - V_R^2
$$

3. Substitute $V = 100\text{ V}$ and $V_R = 60\text{ V}$:

$$
V_L = \sqrt{(100)^2 - (60)^2} = \sqrt{10000 - 3600} = \sqrt{6400} = 80\text{ V}
$$

---

### Example 2: Finding Coil Reactance from DC and AC Measurements

When $10\text{ V}$ DC is applied across a coil, the current through it is $2.5\text{ A}$. When $10\text{ V}$, $50\text{ Hz}$ AC is applied across the same coil, the current reduces to $2\text{ A}$. Calculate the reactance of the coil.

**Idea / Strategy:** For DC ($f = 0$), the inductor offers zero reactance ($X_L = 0$), so only the coil's resistance $R$ limits the current. For AC, both $R$ and $X_L$ act together as impedance $Z = \sqrt{R^2 + X_L^2}$.

1. From the $10\text{ V}$ DC measurement ($V = I R$), find the resistance $R$ of the coil:

$$
R = \frac{V}{I_{\text{DC}}} = \frac{10}{2.5} = 4\ \Omega
$$

2. From the $10\text{ V}$ AC measurement ($V = I Z$), find the impedance $Z$ of the coil:

$$
Z = \frac{V}{I_{\text{AC}}} = \frac{10}{2} = 5\ \Omega
$$

3. Relate $Z$, $R$, and $X_L$ using $Z = \sqrt{R^2 + X_L^2}$:

$$
R^2 + X_L^2 = Z^2 \implies X_L^2 = 5^2 - 4^2 = 25 - 16 = 9
$$

$$
X_L = 3\ \Omega
$$

---

### Example 3: Identifying Devices and Finding Series Current

When an alternating voltage of $220\text{ V}$ is applied across a device $X$, a current of $0.5\text{ A}$ flows through the circuit and is in phase with the applied voltage. When the same voltage is applied across another device $Y$, the same current ($0.5\text{ A}$) flows through the circuit, but it leads the applied voltage by $\frac{\pi}{2}$ radians.
1. Name the devices $X$ and $Y$.
2. Calculate the current flowing in the circuit when the same voltage is applied across the series combination of $X$ and $Y$.

**Idea / Strategy:** Use the phase difference between current and voltage to identify each component, find their individual opposition ($R$ and $X_C$) from $220\text{ V}$ and $0.5\text{ A}$, and combine them in series as an $R$-$C$ circuit.

1. Identify the devices:
   - In device $X$, the current is **in phase** with the applied voltage, so **$X$ is a resistor**.
   - In device $Y$, the current **leads** the applied voltage by $\frac{\pi}{2}$ radians, so **$Y$ is a capacitor**.

2. Since the current in both devices individually is $0.5\text{ A}$ at $220\text{ V}$:

$$
R = X_C = \frac{220}{0.5} = 440\ \Omega
$$

3. When $R$ and $C$ are connected in series across the same $220\text{ V}$ supply, the impedance is $Z_C = \sqrt{R^2 + X_C^2}$, so the rms current is:

$$
I_{\text{rms}} = \frac{V_{\text{rms}}}{\sqrt{R^2 + X_C^2}} = \frac{220}{\sqrt{(440)^2 + (440)^2}} = \frac{220}{440\sqrt{2}} = 0.35\text{ A}
$$

---

### Example 4: Choosing a Series Capacitor for a Rated Lamp

A $50\text{ W}$, $100\text{ V}$ lamp is to be connected to an AC main of $200\text{ V}$, $50\text{ Hz}$. What capacitance is essential to be put in series with the lamp?

**Idea / Strategy:** Treat the lamp as a pure resistor $R$. Find $R$ and the required operating current $I$ from the lamp's power and voltage ratings, then find the total impedance $Z$ needed at $200\text{ V}$ to keep the current at $I$, and solve $Z = \sqrt{R^2 + \frac{1}{(\omega C)^2}}$ for $C$.

1. Calculate the resistance $R$ and maximum rated current $I$ of the lamp:

$$
R = \frac{V^2}{P} = \frac{(100)^2}{50} = 200\ \Omega
$$

$$
I = \frac{V}{R} = \frac{100}{200} = \frac{1}{2}\text{ A}
$$

2. When the lamp is put in series with a capacitor across the $200\text{ V}$ AC main, the required impedance $Z$ from $V = I Z$ is:

$$
Z = \frac{V}{I} = \frac{200}{1/2} = 400\ \Omega
$$

3. Use the $R$-$C$ impedance formula $Z = \sqrt{R^2 + \frac{1}{(\omega C)^2}}$:

$$
R^2 + \frac{1}{(\omega C)^2} = (400)^2
$$

$$
\frac{1}{(\omega C)^2} = 16 \times 10^4 - (200)^2 = 16 \times 10^4 - 4 \times 10^4 = 12 \times 10^4
$$

$$
\frac{1}{\omega C} = \sqrt{12} \times 10^2\ \Omega
$$

4. Substitute $\omega = 2 \pi f = 2 \pi (50) = 100 \pi\text{ rad/s}$ to find $C$:

$$
C = \frac{1}{100 \pi \times \sqrt{12} \times 10^2}\text{ F} = \frac{100}{\pi \sqrt{12}}\ \mu\text{F} \approx 9.2\ \mu\text{F}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Resultant emf ($R$-$L$) | $E = \sqrt{V_R^2 + V_L^2}$ | Total applied emf across series $R$-$L$; volts ($\text{V}$) |
| Inductive impedance | $Z_L = \sqrt{R^2 + \omega^2 L^2} = \sqrt{R^2 + (2\pi f L)^2}$ | Effective AC opposition of series $R$-$L$; ohms ($\Omega$) |
| Admittance ($R$-$L$) | $Y_L = \frac{1}{Z_L} = \frac{1}{\sqrt{R^2 + \omega^2 L^2}}$ | Reciprocal of impedance; $\text{mho}$ or $\text{siemens}$ ($\text{S}$) |
| Phase angle ($R$-$L$) | $\tan \phi = \frac{X_L}{R} = \frac{\omega L}{R}$ | Angle by which $E$ leads $I$; radians or degrees |
| Resultant emf ($R$-$C$) | $E = \sqrt{V_R^2 + V_C^2}$ | Total applied emf across series $R$-$C$; volts ($\text{V}$) |
| Capacitive impedance | $Z_C = \sqrt{R^2 + X_C^2} = \sqrt{R^2 + \frac{1}{(\omega C)^2}}$ | Effective AC opposition of series $R$-$C$; ohms ($\Omega$) |
| Phase angle ($R$-$C$) | $\tan \phi = \frac{X_C}{R} = \frac{1}{\omega C R}$ | Angle by which $E$ lags behind $I$; radians or degrees |
| Series AC current | $I = \frac{E}{Z}$ | Current in series $R$-$L$ ($Z = Z_L$) or $R$-$C$ ($Z = Z_C$); amperes ($\text{A}$) |

---

## Common Mistakes and JEE Traps

1. **Adding Component Voltages Algebraically**
   - **Wrong:** $E = V_R + V_L$ or $E = V_R + V_C$.
   - **Right:** $V_R$ is perpendicular to $V_L$ and $V_C$ on the phasor diagram, so always use $E = \sqrt{V_R^2 + V_L^2}$ or $E = \sqrt{V_R^2 + V_C^2}$.

2. **Confusing Which Quantity Leads or Lags**
   - **Wrong:** Assuming the applied voltage always leads the current in every series AC circuit.
   - **Right:** In an $R$-$L$ circuit, $E$ **leads** $I$ ($I$ lags $E$). In an $R$-$C$ circuit, $E$ **lags** $I$ ($I$ leads $E$).

3. **Treating a Real Coil as a Pure Inductor**
   - **Wrong:** Assuming $Z = X_L$ for a physical coil when both DC and AC data are given.
   - **Right:** A real coil has internal resistance $R$ in series with inductance $L$; find $R$ from the DC measurement ($X_L = 0$) and $Z = \sqrt{R^2 + X_L^2}$ from the AC measurement.

4. **Mixing Peak and RMS Values**
   - **Wrong:** Plugging peak voltage $V_0$ directly into $V_{\text{rms}} = I_{\text{rms}} Z$ without dividing by $\sqrt{2}$.
   - **Right:** When given $V = V_0 \sin \omega t$, convert to $V_{\text{rms}} = \frac{V_0}{\sqrt{2}}$ before combining with rms readings such as $V_R$ or ammeter current.

---

## Quick Check (Try It Yourself)

1. In a series $R$-$C$ circuit, the resistance is $30\ \Omega$ and the capacitive reactance is $40\ \Omega$. What is the impedance $Z_C$ of the circuit?

<details>
<summary>Show Answer & Explanation</summary>

Using the capacitive impedance formula:

$$Z_C = \sqrt{R^2 + X_C^2} = \sqrt{(30)^2 + (40)^2} = \sqrt{900 + 1600} = \sqrt{2500} = 50\ \Omega$$

</details>

2. A series $R$-$L$ circuit has $R = 10\ \Omega$ and inductive reactance $X_L = 10\sqrt{3}\ \Omega$. Find the phase angle $\phi$ by which the applied emf $E$ leads the current $I$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\tan \phi = \frac{X_L}{R}$:

$$\tan \phi = \frac{10\sqrt{3}}{10} = \sqrt{3}$$

Therefore, $\phi = \tan^{-1}(\sqrt{3}) = 60^\circ$ (or $\frac{\pi}{3}$ radians), with $E$ leading $I$.

</details>

3. What happens to the impedance of a series $R$-$L$ circuit and a series $R$-$C$ circuit if the frequency $f$ of the AC source is increased?

<details>
<summary>Show Answer & Explanation</summary>

- In a **series $R$-$L$ circuit**, $X_L = 2 \pi f L$ increases as $f$ increases, so $Z_L = \sqrt{R^2 + X_L^2}$ **increases**.
- In a **series $R$-$C$ circuit**, $X_C = \frac{1}{2 \pi f C}$ decreases as $f$ increases, so $Z_C = \sqrt{R^2 + X_C^2}$ **decreases** (approaching $R$ at very high frequencies).

</details>

