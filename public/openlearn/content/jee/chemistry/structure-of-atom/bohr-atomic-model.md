## Introduction

Why do heated gases glow in sharp, signature colors instead of a continuous rainbow? And why don't negatively charged electrons simply spiral inward and crash into the positively charged nucleus? Classical physics could not answer these questions, leaving a major puzzle at the heart of atomic structure. In 1913, Niels Bohr proposed a model for the hydrogen atom that restricted electrons to specific "allowed" paths with fixed energies, explaining atomic stability and discrete spectral lines in one stroke.

Think of Bohr's allowed orbits like **rungs on a ladder** or **steps on a staircase**. You can stand firmly on step 1, step 2, or step 3, but you cannot hover in mid-air between steps. To climb up, you must absorb an exact amount of energy; when you step down, you release that exact energy difference as a single packet of light (a photon).

**Prerequisites:** Before diving in, you should be comfortable with basic algebra, Coulomb's law of electrostatic attraction, centripetal/centrifugal force in circular motion, and Planck's quantum relation $E = h\nu$.

## Bohr's Postulates for the Hydrogen Atom

Before writing any equations, Bohr laid down four foundational rules describing how an electron behaves inside a hydrogen atom (and any single-electron, hydrogen-like ion such as $\text{He}^+$, $\text{Li}^{2+}$, or $\text{Be}^{3+}$).

![Bohr model of the atom showing concentric circular electron orbits around a central nucleus and a photon emitted during an electron transition.](assets/bohr-atom-model.webp)
*Figure: Bohr's atomic model illustrating stationary circular orbits around the nucleus and photon emission during an electronic transition between energy levels.*

### Postulate 1: Stationary Orbits

An electron in a hydrogen atom can revolve around the nucleus only in certain circular paths of fixed radius and fixed energy. These paths are called **orbits**, **stationary states**, or **allowed energy states**, and they are arranged concentrically around the nucleus.

### Postulate 2: Constant Energy Within an Orbit

The energy of an electron in a given orbit does not change with time. However, an electron jumps from a lower stationary state to a higher stationary state when it absorbs the required amount of energy, and it emits energy when it moves from a higher stationary state to a lower stationary state. This energy change is discontinuous it happens in discrete jumps, never gradually.

### Postulate 3: Bohr's Frequency Rule

When an electron transitions between two stationary states that differ in energy by $\Delta E$, the frequency $\nu$ of the radiation absorbed or emitted is directly proportional to that energy gap:

$$
\nu = \frac{\Delta E}{h} = \frac{E_2 - E_1}{h}
$$

Here, $E_1$ and $E_2$ are the energies of the lower and higher allowed energy states, respectively, and $h$ is Planck's constant ($6.626 \times 10^{-34}\text{ J}\cdot\text{s}$   written simply as $6.626 \times 10^{-34}\text{ J s}$).

### Postulate 4: Quantization of Angular Momentum

Not every circular path is permitted. An electron can move only in those orbits for which its angular momentum is an integral multiple of $\frac{h}{2\pi}$:

$$
m_e v r = \frac{nh}{2\pi}, \quad n = 1, 2, 3, \dots
$$

Here, $m_e$ (often written $m$) is the mass of the electron, $v$ is its speed, $r$ is the radius of the orbit, and $n$ is the principal quantum number (the orbit number). This single restriction is why only certain fixed orbits are allowed.

## Deriving the Bohr Formulas

To turn Bohr's postulates into predictive formulas for orbit radius, electron speed, and energy, we balance the forces keeping the electron in circular motion.

### Force Balance Condition

An electron of charge $-e$ revolving around a nucleus of charge $+Ze$ (where $Z$ is the atomic number) at distance $r$ experiences an inward **electrostatic force of attraction**:

$$
F_{\text{electrostatic}} = \frac{K q_1 q_2}{r^2} = \frac{K (Ze)(e)}{r^2} = \frac{KZe^2}{r^2}
$$

Here, $K$ is the electrostatic constant: $K = 9 \times 10^9\text{ N m}^2/\text{C}^2$ in MKS (SI) units, and $K = 1$ in CGS units.

For the electron to stay in a stable circular orbit of radius $r$ at speed $v$, this inward attraction must balance the outward **centrifugal force**:

$$
F_{\text{centrifugal}} = \frac{mv^2}{r}
$$

Equating the two forces gives our fundamental balance equation:

$$
\frac{KZe^2}{r^2} = \frac{mv^2}{r}
$$

Multiplying both sides by $r$ simplifies this to:

$$
\frac{KZe^2}{r} = mv^2 \quad \text{(MKS)}, \qquad \frac{Ze^2}{r} = mv^2 \quad \text{(CGS)}
$$

### Radius of the $n$th Orbit

From Bohr's fourth postulate, angular momentum is quantized:

$$
mvr = \frac{nh}{2\pi} \implies v = \frac{nh}{2\pi m r}
$$

Substitute this expression for $v$ into the force-balance equation $\frac{KZe^2}{r} = mv^2$:

$$
\frac{KZe^2}{r} = m \left( \frac{nh}{2\pi m r} \right)^2 = \frac{m n^2 h^2}{4\pi^2 m^2 r^2} = \frac{n^2 h^2}{4\pi^2 m r^2}
$$

Multiply both sides by $r^2$ and solve for $r$:

$$
r_n = \frac{n^2 h^2}{4\pi^2 m K Z e^2} \quad \text{(MKS)}, \qquad r_n = \frac{n^2 h^2}{4\pi^2 m Z e^2} \quad \text{(CGS, } K = 1\text{)}
$$

Notice how cleanly the variables separate: $r_n \propto \frac{n^2}{Z}$. Higher shells ($n$) push the electron farther out rapidly, while a stronger nuclear charge ($Z$) pulls it closer.

Substituting the known values of the constants $\pi$, $h$, $m$, $K$, and $e$ gives the practical working formula:

$$
r_n = 0.529 \times 10^{-10} \frac{n^2}{Z}\text{ m} = 0.529 \frac{n^2}{Z}\text{ \AA}
$$

Remember that $1\text{ \AA} = 10^{-10}\text{ m} = 10^{-8}\text{ cm}$, and this formula applies **only** to hydrogen and hydrogen-like (single-electron) species.

### Velocity of the Electron in the $n$th Orbit

To find how fast the electron moves, start again from $mvr = \frac{nh}{2\pi}$, which gives $v = \frac{nh}{2\pi m r}$, and substitute our expression for $r_n$:

$$
v = \frac{nh}{2\pi m \left( \frac{n^2 h^2}{4\pi^2 m K Z e^2} \right)}
$$

Canceling common factors of $n$, $h$, $2\pi$, and $m$ yields:

$$
v = \frac{2\pi K Z e^2}{nh} \quad \text{(MKS)}, \qquad v = \frac{2\pi Z e^2}{nh} \quad \text{(CGS)}
$$

Here, $v \propto \frac{Z}{n}$: electrons move faster when pulled by a larger nuclear charge $Z$, and slower in larger outer orbits $n$.

Substituting the values of $\pi$, $h$, $K$, and $e$ gives the numerical formula:

$$
v = 2.18 \times 10^6 \frac{Z}{n}\text{ m/s}
$$

## Energy of an Electron in a Bohr Orbit

An electron bound to a nucleus has two forms of mechanical energy: **potential energy** due to electrostatic attraction and **kinetic energy** due to its orbital motion.

![Energy level diagram for the hydrogen atom showing quantized negative energy levels converging toward zero at the ionization limit.](assets/hydrogen-energy-levels.webp)
*Figure: Quantized energy levels of the hydrogen atom converging toward the ionization limit as the principal quantum number increases.*

### Potential Energy ($P.E.$)

The electrostatic potential energy between the nucleus ($+Ze$) and the electron ($-e$) separated by distance $r$ is:

$$
P.E. = \frac{K q_1 q_2}{r} = \frac{K (+Ze)(-e)}{r} = -\frac{KZe^2}{r}
$$

Potential energy is negative because the attractive force binds the electron to the nucleus; at infinite separation ($r \to \infty$), $P.E. = 0$.

### Kinetic Energy ($K.E.$)

Using the force-balance relation $mv^2 = \frac{KZe^2}{r}$, the kinetic energy is:

$$
K.E. = \frac{1}{2}mv^2 = \frac{KZe^2}{2r}
$$

Kinetic energy is always positive.

### Total Energy ($T.E.$)

Total energy is the sum of kinetic and potential energy:

$$
T.E. = K.E. + P.E. = \frac{KZe^2}{2r} - \frac{KZe^2}{r} = -\frac{KZe^2}{2r}
$$

Now substitute $r = \frac{n^2 h^2}{4\pi^2 m K Z e^2}$ into the expression for $T.E.$:

$$
T.E. = -\frac{KZe^2 \times 4\pi^2 m K Z e^2}{2 n^2 h^2} = -\frac{2\pi^2 m K^2 Z^2 e^4}{n^2 h^2}
$$

### Total Energy in Common Units

Because chemistry and physics problems use several different energy units, it is essential to know the numerical value of $E_n$ (the total energy in the $n$th orbit) across all standard units:

| Unit | Formula for $E_n$ |
| :--- | :--- |
| Joules per atom ($\text{J/atom}$) | $E_n = -2.18 \times 10^{-18} \frac{Z^2}{n^2}\text{ J/atom}$ |
| Kilojoules per mole ($\text{kJ/mol}$) | $E_n = -1312 \frac{Z^2}{n^2}\text{ kJ/mol}$ |
| Ergs per atom ($\text{erg/atom}$) | $E_n = -2.18 \times 10^{-11} \frac{Z^2}{n^2}\text{ erg/atom}$ |
| Kilocalories per mole ($\text{kcal/mol}$) | $E_n = -313.6 \frac{Z^2}{n^2}\text{ kcal/mol}$ |
| Electron-volts per atom ($\text{eV/atom}$) | $E_n = -13.6 \frac{Z^2}{n^2}\text{ eV/atom}$ |

### Relationships Between $K.E.$, $P.E.$, and $T.E.$

Comparing the three $r$-dependent formulas reveals remarkably simple ratios:

$$
P.E. = -\frac{KZe^2}{r}, \qquad K.E. = \frac{KZe^2}{2r}, \qquad T.E. = -\frac{KZe^2}{2r}
$$

From these expressions, we get three direct relationships that save huge amounts of time in calculations:

$$
P.E. = -2\,K.E.
$$

$$
K.E. = -T.E.
$$

$$
P.E. = 2\,T.E.
$$

### How Energy Varies with Radius $r$

Be careful with the minus signs when asked how energy changes as the electron moves to a larger orbit (increasing $r$):

- **Kinetic Energy ($K.E. \propto \frac{1}{r}$):** As radius $r$ increases, $K.E.$ **decreases** (the electron slows down).
- **Potential Energy ($P.E. \propto -\frac{1}{r}$):** As radius $r$ increases, $-\frac{1}{r}$ becomes less negative (closer to $0$), so $P.E.$ **increases**.
- **Total Energy ($T.E. \propto -\frac{1}{r}$):** As radius $r$ increases, total energy becomes less negative, so $T.E.$ **increases**.

## Important Energy Definitions

When an electron absorbs energy to jump upward or leave the atom completely, three specific terms are used:

1. **Ionization Energy ($I.E.$):** The minimum energy required to liberate an electron from the **ground state** ($n = 1$) of an isolated atom (removing it to $n = \infty$).
2. **Separation Energy:** The minimum energy required to remove an electron from an **excited state** ($n > 1$) to $n = \infty$.
3. **Excitation Energy:** The amount of energy required to shift an electron from the **ground state** ($n = 1$) to any **excited state** ($n = 2, 3, 4, \dots$).

**Key Rule:** All three of these energies ionization energy, separation energy, and excitation energy are **always positive**, because energy must be supplied to the atom to move an electron to a higher state or remove it.

## Limitations of Bohr's Model

Although Bohr's model was a triumph for hydrogen and single-electron ions, it could not serve as a complete theory of the atom:

1. **Multi-electron atoms:** It fails to explain the spectra of atoms containing more than one electron.
2. **No explanation for quantized angular momentum:** Bohr postulated $mvr = \frac{nh}{2\pi}$ without explaining *why* angular momentum is quantized in this way (this was later explained by de Broglie's matter waves).
3. **Arbitrary mixing of classical and quantum physics:** Bohr combined classical laws of mechanics with Planck's quantum theory without any deeper theoretical justification, which was its biggest conceptual drawback.
4. **Fine structure:** It cannot explain the fine structure of spectral lines observed when a spectrum is viewed through a spectroscope of high resolving power.
5. **Zeeman and Stark effects:** It does not explain the splitting of spectral lines in the presence of a magnetic field (**Zeeman effect**) or an electric field (**Stark effect**).

## Progressive Worked Examples

### Example 1: First Four Orbit Radii of the Hydrogen Atom

Calculate the radius of the first 4 orbits of the hydrogen atom.

**Idea / Strategy:** Use $r_n = 0.529 \frac{n^2}{Z}\text{ \AA}$ with $Z = 1$ for hydrogen and $n = 1, 2, 3, 4$.

For $n = 1$:

$$
r_1 = 0.529 \times \frac{1^2}{1} = 0.529\text{ \AA}
$$

For $n = 2$:

$$
r_2 = 0.529 \times \frac{2^2}{1} = 2.116\text{ \AA} = r_1 \times 2^2
$$

For $n = 3$:

$$
r_3 = 0.529 \times \frac{3^2}{1} = 4.761\text{ \AA} = r_1 \times 3^2
$$

For $n = 4$:

$$
r_4 = 0.529 \times \frac{4^2}{1} = 8.464\text{ \AA} = r_1 \times 4^2
$$

Notice that for the same $Z$, $r_n = r_1 \times n^2$.

### Example 2: Radius Ratio of Two Different Ions

Calculate the ratio of the radius of the 2nd orbit of $\text{Li}^{2+}$ and the 3rd orbit of $\text{He}^+$.

**Idea / Strategy:** Both $\text{Li}^{2+}$ ($Z = 3$) and $\text{He}^+$ ($Z = 2$) are single-electron species, so $r_n = 0.529 \frac{n^2}{Z}\text{ \AA}$ applies to both. Cancel the $0.529$ factor in the ratio.

For $\text{Li}^{2+}$ ($Z = 3, n = 2$):

$$
r_{2,\text{Li}^{2+}} = 0.529 \times \frac{2^2}{3} = 0.529 \times \frac{4}{3}\text{ \AA}
$$

For $\text{He}^+$ ($Z = 2, n = 3$):

$$
r_{3,\text{He}^+} = 0.529 \times \frac{3^2}{2} = 0.529 \times \frac{9}{2}\text{ \AA}
$$

Taking the ratio:

$$
\frac{r_{2,\text{Li}^{2+}}}{r_{3,\text{He}^+}} = \frac{0.529 \times \frac{4}{3}}{0.529 \times \frac{9}{2}} = \frac{4}{3} \times \frac{2}{9} = \frac{8}{27}
$$

### Example 3: Radius Ratio Within the Same Ion

Calculate the radius ratio of the 3rd and 5th orbits of $\text{He}^+$.

**Idea / Strategy:** Since both orbits belong to the same ion ($\text{He}^+$, $Z = 2$), both $0.529$ and $Z$ cancel, leaving $r_3 / r_5 = 3^2 / 5^2$.

Using $r_n = 0.529 \frac{n^2}{Z}\text{ \AA}$ with $Z = 2$:

$$
r_3 = 0.529 \times \frac{3^2}{2}, \qquad r_5 = 0.529 \times \frac{5^2}{2}
$$

Dividing $r_3$ by $r_5$:

$$
\frac{r_3}{r_5} = \frac{0.529 \times \frac{3^2}{2}}{0.529 \times \frac{5^2}{2}} = \frac{9}{25}
$$

### Example 4: Energy of $\text{Li}^{2+}$ in the 2nd Excited State

Calculate the energy of $\text{Li}^{2+}$ in its 2nd excited state.

**Idea / Strategy:** Be careful with "excited state" numbering: the ground state is $n = 1$, the 1st excited state is $n = 2$, and the 2nd excited state is $n = 3$.

For $\text{Li}^{2+}$, $Z = 3$ and $n = 3$. Using $E_n = -13.6 \frac{Z^2}{n^2}\text{ eV/atom}$:

$$
E = -13.6 \times \frac{3^2}{3^2} = -13.6\text{ eV/atom}
$$

### Example 5: Finding $K.E.$, Total Energy, Orbit, and Radius from $P.E.$

If the potential energy ($P.E.$) of an electron in a hydrogen atom is $-6.8\text{ eV}$, find its kinetic energy ($K.E.$), the total energy ($E$), the orbit number where the electron exists, and the radius of that orbit.

**Idea / Strategy:** Use the direct energy relations $P.E. = -2\,K.E.$ and $E = -K.E.$ first, then match $E$ to $E_n = -13.6 \frac{Z^2}{n^2}$ to find $n$, and finally compute $r_n$.

1. **Kinetic Energy:** Using $P.E. = -2\,K.E.$:

$$
-6.8 = -2\,K.E. \implies K.E. = \frac{6.8}{2} = 3.4\text{ eV}
$$

2. **Total Energy:** Using $E = -K.E.$:

$$
E = -3.4\text{ eV}
$$

3. **Orbit Number:** For hydrogen ($Z = 1$), $E = -13.6 \frac{1^2}{n^2}$:

$$
-3.4 = -13.6 \times \frac{1}{n^2} \implies n^2 = \frac{-13.6}{-3.4} = 4 \implies n = 2\text{ (2nd orbit)}
$$

4. **Radius of the Orbit:** Using $r_n = 0.529 \frac{n^2}{Z}\text{ \AA}$:

$$
r_2 = 0.529 \times \frac{2^2}{1} = 0.529 \times 4 = 2.116\text{ \AA}
$$

### Example 6: First Excitation Energy of Hydrogen

The ionization energy for the hydrogen atom is $13.6\text{ eV}$. Calculate the required energy in $\text{eV}$ to excite it from the ground state to the 1st excited state.

**Idea / Strategy:** Excitation energy is the positive difference $E_2 - E_1$, where $n = 1$ is the ground state and $n = 2$ is the 1st excited state.

Since ionization energy is $13.6\text{ eV}$, the ground state ($n = 1$) energy is $E_1 = -13.6\text{ eV}$.

The 1st excited state ($n = 2$) energy is:

$$
E_2 = -13.6 \times \frac{1^2}{2^2} = -3.4\text{ eV}
$$

Therefore, the excitation energy is:

$$
\Delta E = E_2 - E_1 = -3.4 - (-13.6) = 10.2\text{ eV}
$$

### Example 7: Energy Absorbed in a Transition in $\text{Li}^{2+}$

Calculate the amount of energy absorbed in the transition $n = 1$ to $n = 3$ in a $\text{Li}^{2+}$ ion.

**Idea / Strategy:** Use the transition energy formula $\Delta E = E_{n_2} - E_{n_1} = 13.6 Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)\text{ eV}$ with $Z = 3$, $n_1 = 1$, and $n_2 = 3$.

$$
\Delta E = \left(-13.6 \frac{Z^2}{n_2^2}\right) - \left(-13.6 \frac{Z^2}{n_1^2}\right) = 13.6 Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)\text{ eV}
$$

Substituting $Z = 3$, $n_1 = 1$, and $n_2 = 3$:

$$
\Delta E = 13.6 \times 3^2 \left(\frac{1}{1^2} - \frac{1}{3^2}\right) = 13.6 \times 9 \times \frac{8}{9} = 108.8\text{ eV}
$$

### Example 8: Ground-State Excitation Energy of $\text{Be}^{3+}$

Calculate the excitation energy of a $\text{Be}^{3+}$ ion in its ground state (to the 1st excited state).

**Idea / Strategy:** Excitation from ground state to 1st excited state means $n_1 = 1$ to $n_2 = 2$. For $\text{Be}^{3+}$, $Z = 4$, so $Z^2 = 16$.

$$
\Delta E = 13.6 Z^2 \left(\frac{1}{1^2} - \frac{1}{2^2}\right) = 13.6 \times 16 \left(1 - \frac{1}{4}\right) = 13.6 \times 16 \times \frac{3}{4} = 163.2\text{ eV}
$$

### Example 9: Comparing Ionization Energies of $\text{He}^+$ and $\text{Li}^{2+}$

The ionization energy of $\text{He}^+$ ion is $x\text{ kJ/mol}$. Calculate the ionization energy of $\text{Li}^{2+}$ ion.

**Idea / Strategy:** Ionization corresponds to $n = 1 \to n = \infty$, so $I.E. = 13.6 Z^2\text{ eV}$ (or proportional to $Z^2$ in any unit). Take the ratio of $Z^2$ values.

For ionization ($n = 1 \to n = \infty$):

$$
I.E. = 13.6 Z^2 \left(\frac{1}{1^2} - \frac{1}{\infty^2}\right) = 13.6 Z^2\text{ eV}
$$

Since $I.E. \propto Z^2$, comparing $\text{Li}^{2+}$ ($Z = 3$) to $\text{He}^+$ ($Z = 2$):

$$
\frac{(I.E.)_{\text{Li}^{2+}}}{(I.E.)_{\text{He}^+}} = \frac{3^2}{2^2} = \frac{9}{4}
$$

Therefore:

$$
(I.E.)_{\text{Li}^{2+}} = \frac{9}{4}x\text{ kJ/mol}
$$

### Example 10: Transition Energy from Given Ionization Energy

The ionization energy for a single-electron system is $14.4\text{ eV}$. Calculate the amount of energy released when the electron jumps from the 3rd orbit to the 2nd orbit.

**Idea / Strategy:** Since $I.E. = 13.6 Z^2$ (for a single-electron system in $\text{eV}$), the transition energy formula simplifies directly to $\Delta E = (I.E.) \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$.

Substituting $I.E. = 14.4\text{ eV}$, $n_1 = 2$, and $n_2 = 3$:

$$
\Delta E = (I.E.) \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) = 14.4 \left(\frac{1}{2^2} - \frac{1}{3^2}\right) = 14.4 \left(\frac{1}{4} - \frac{1}{9}\right)
$$

$$
\Delta E = 14.4 \times \frac{5}{36} = 2\text{ eV}
$$

### Example 11: Speed and Revolutions per Second in $\text{Li}^{2+}$

Calculate the speed of an electron in the 3rd orbit of the $\text{Li}^{2+}$ ion. Also calculate the number of revolutions per second that it makes around the nucleus.

**Idea / Strategy:** Find the radius $r_3$ and speed $v$ using Bohr's formulas with $Z = 3$ and $n = 3$. Then, since one revolution covers circumference $2\pi r$, the number of revolutions per second is $\frac{v}{2\pi r}$.

1. **Radius of 3rd orbit:**

$$
r_3 = 0.529 \times \frac{3^2}{3} = 1.587\text{ \AA} = 1.587 \times 10^{-10}\text{ m}
$$

2. **Speed in 3rd orbit:**

$$
v = 2.18 \times 10^6 \times \frac{Z}{n} = 2.18 \times 10^6 \times \frac{3}{3} = 2.18 \times 10^6\text{ m/s}
$$

3. **Number of revolutions per second:**

$$
\text{Revolutions/sec} = \frac{1}{2\pi r / v} = \frac{v}{2\pi r} = \frac{2.18 \times 10^6\text{ m/s}}{2 \times 3.14 \times 1.587 \times 10^{-10}\text{ m}} = 2.187 \times 10^{15}\text{ rev/s}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Angular momentum | $m_e v r = \frac{nh}{2\pi}$ | Quantized orbital angular momentum; $n = 1, 2, 3, \dots$ |
| Bohr frequency rule | $\nu = \frac{\Delta E}{h} = \frac{E_2 - E_1}{h}$ | Frequency of photon absorbed or emitted |
| Force balance | $\frac{KZe^2}{r^2} = \frac{mv^2}{r}$ | $K = 9 \times 10^9\text{ N m}^2/\text{C}^2$ (MKS), $K = 1$ (CGS) |
| Orbit radius ($r_n$) | $r_n = \frac{n^2 h^2}{4\pi^2 m K Z e^2} = 0.529 \frac{n^2}{Z}\text{ \AA}$ | Radius of $n$th orbit for H / H-like ions ($\text{\AA} = 10^{-10}\text{ m}$) |
| Electron velocity ($v$) | $v = \frac{2\pi K Z e^2}{nh} = 2.18 \times 10^6 \frac{Z}{n}\text{ m/s}$ | Speed of electron in $n$th orbit |
| Potential energy ($P.E.$) | $P.E. = -\frac{KZe^2}{r}$ | Electrostatic potential energy; $P.E. = -2\,K.E. = 2\,T.E.$ |
| Kinetic energy ($K.E.$) | $K.E. = \frac{KZe^2}{2r}$ | Orbital kinetic energy; $K.E. = -T.E.$ |
| Total energy ($T.E.$ or $E_n$) | $T.E. = -\frac{KZe^2}{2r} = -\frac{2\pi^2 m K^2 Z^2 e^4}{n^2 h^2}$ | $-13.6 \frac{Z^2}{n^2}\text{ eV/atom}$, $-1312 \frac{Z^2}{n^2}\text{ kJ/mol}$, $-2.18 \times 10^{-18} \frac{Z^2}{n^2}\text{ J/atom}$ |
| Energy (other units) | $-2.18 \times 10^{-11} \frac{Z^2}{n^2}\text{ erg/atom}$ | Also $-313.6 \frac{Z^2}{n^2}\text{ kcal/mol}$ |
| Transition energy | $\Delta E = 13.6 Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)\text{ eV}$ | Energy absorbed ($n_1 \to n_2$) or emitted ($n_2 \to n_1$) |
| Ionization energy ($I.E.$) | $I.E. = 13.6 Z^2\text{ eV}$ | Always positive; energy to remove electron from $n = 1$ to $\infty$ |

## Common Mistakes and JEE Traps

1. **Confusing "2nd excited state" with $n = 2$:**
   - **Wrong:** Putting $n = 2$ for the "2nd excited state."
   - **Right:** The ground state is $n = 1$, the 1st excited state is $n = 2$, and the 2nd excited state is $n = 3$. In general, the $k$th excited state corresponds to $n = k + 1$.

2. **Thinking Potential Energy decreases as $r$ increases:**
   - **Wrong:** Seeing $P.E. = -\frac{KZe^2}{r}$ and concluding that larger $r$ means smaller $P.E.$
   - **Right:** Because of the negative sign, increasing $r$ makes $P.E.$ less negative (closer to zero), so $P.E.$ (and $T.E.$) **increases** with $r$, while only $K.E.$ **decreases**.

3. **Writing negative values for Ionization, Separation, or Excitation Energy:**
   - **Wrong:** Reporting $I.E. = -13.6\text{ eV}$ for hydrogen because $E_1 = -13.6\text{ eV}$.
   - **Right:** Orbit energies $E_n$ are negative, but ionization energy, separation energy, and excitation energy are energy *inputs* required to move or remove an electron, so they are **always positive**.

4. **Applying Bohr's formulas to multi-electron atoms:**
   - **Wrong:** Using $r_n = 0.529 \frac{n^2}{Z}\text{ \AA}$ or $E_n = -13.6 \frac{Z^2}{n^2}\text{ eV}$ for neutral $\text{He}$ or $\text{Li}$.
   - **Right:** Bohr's formulas work **only** for single-electron species ($\text{H}$, $\text{He}^+$, $\text{Li}^{2+}$, $\text{Be}^{3+}$).

## Quick Check (Try It Yourself)

1. An electron in a hydrogen-like ion has total energy $T.E. = -13.6\text{ eV}$. What are its kinetic energy ($K.E.$) and potential energy ($P.E.$)?

<details>
<summary>Show Answer & Explanation</summary>

Using the energy relations $K.E. = -T.E.$ and $P.E. = 2\,T.E.$:

$$K.E. = -(-13.6\text{ eV}) = +13.6\text{ eV}$$

$$P.E. = 2 \times (-13.6\text{ eV}) = -27.2\text{ eV}$$

</details>

2. Find the ratio of the speed of an electron in the 2nd orbit of $\text{He}^+$ to its speed in the 3rd orbit of $\text{Li}^{2+}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $v = 2.18 \times 10^6 \frac{Z}{n}\text{ m/s}$, speed is proportional to $\frac{Z}{n}$:

For $\text{He}^+$ ($Z = 2, n = 2$): $\frac{Z}{n} = \frac{2}{2} = 1$.

For $\text{Li}^{2+}$ ($Z = 3, n = 3$): $\frac{Z}{n} = \frac{3}{3} = 1$.

Therefore, the ratio is:

$$\frac{v_{\text{He}^+, 2}}{v_{\text{Li}^{2+}, 3}} = \frac{1}{1} = 1 : 1$$

</details>

3. What is the separation energy of an electron in the 1st excited state ($n = 2$) of a hydrogen atom?

<details>
<summary>Show Answer & Explanation</summary>

Separation energy is the minimum energy required to remove an electron from an excited state to $n = \infty$, and it is always positive.

For hydrogen ($Z = 1$) in the 1st excited state ($n = 2$):

$$E_2 = -13.6 \times \frac{1^2}{2^2} = -3.4\text{ eV}$$

To remove it to $E_\infty = 0$:

$$\text{Separation Energy} = E_\infty - E_2 = 0 - (-3.4\text{ eV}) = +3.4\text{ eV}$$

</details>

