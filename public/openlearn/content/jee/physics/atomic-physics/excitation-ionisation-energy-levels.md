## Introduction

Why do neon signs glow in specific colours, and how do astronomers know what elements make up distant stars just by looking at their light? The answer lies in the **quantised energy levels** of electrons inside atoms. An electron in an atom cannot have just any arbitrary amount of energy it is restricted to discrete energy states, much like a person standing on the rungs of a ladder rather than floating anywhere between them.

When an atom absorbs just the right amount of energy, its electron jumps to a higher rung (**excitation**) or breaks completely free from the atom (**ionisation**). Understanding these energy jumps and the voltages needed to trigger them is essential for analysing atomic spectra, electron-atom collisions, and X-ray production.

**Prerequisites:** You should be familiar with the Bohr model's energy formula for hydrogen-like (single-electron) atoms,

$$
E_n = -\frac{13.6\,Z^2}{n^2}\text{ eV}
$$

where $Z$ is the atomic number and $n = 1, 2, 3, \dots$ is the principal quantum number, as well as the photon energy-wavelength relation $E = \frac{hc}{\lambda}$ with $hc \approx 12400\text{ eV}\cdot\text{\AA}$.

---

## Core Definitions for Single-Electron Systems

All the definitions below apply strictly to **single-electron systems** (such as $\text{H}$, $\text{He}^+$, and $\text{Li}^{++}$), where only one electron orbits a nucleus of charge $+Ze$.

### 1. Ground State

Every atom naturally settles into its most stable, lowest-energy configuration. The **ground state** is the lowest energy state of an atom or ion, corresponding to $n = 1$.

Using $E_1 = -13.6\,Z^2\text{ eV}$:

- For a hydrogen atom ($\text{H}$, $Z = 1$): $E_1 = -13.6\text{ eV}$
- For a singly ionised helium ion ($\text{He}^+$, $Z = 2$): $E_1 = -13.6 \times 2^2 = -54.4\text{ eV}$
- For a doubly ionised lithium ion ($\text{Li}^{++}$, $Z = 3$): $E_1 = -13.6 \times 3^2 = -122.4\text{ eV}$

The negative sign indicates that the electron is **bound** to the nucleus; energy must be supplied from outside to pull it away.

### 2. Excited State

Any allowed energy state of an atom other than the ground state ($n > 1$) is called an **excited state**. Because $n = 1$ is the ground state, the numbering of excited states is shifted by one relative to the principal quantum number $n$:

![Energy level diagram of hydrogen showing E in eV versus principal quantum number n](content/jee/chemistry/structure-of-atom/assets/hydrogen-energy-levels.webp)
*Figure: Energy level diagram of a hydrogen atom plotting energy E against principal quantum number n, showing the ground state at -13.6 eV and excited states (red bars) converging toward 0 eV.*

- $n = 2$: **first excited state**
- $n = 3$: **second excited state**
- $n = 4$: **third excited state**

In general, the **$n_0$-th excited state** corresponds to the principal quantum number:

$$
n = n_0 + 1
$$

### 3. Ionisation Energy (I.E.)

If you supply enough energy to completely free the electron from the nucleus's pull, the electron reaches $n = \infty$, where its total energy is $E_\infty = 0\text{ eV}$. The **ionisation energy** is the minimum energy required to move an electron from the ground state ($n = 1$) to $n = \infty$:

$$
\text{I.E.} = E_\infty - E_1 = 0 - (-13.6\,Z^2) = 13.6\,Z^2\text{ eV}
$$

- Ionisation energy of $\text{H}$ atom ($Z = 1$): $13.6\text{ eV}$
- Ionisation energy of $\text{He}^+$ ion ($Z = 2$): $54.4\text{ eV}$
- Ionisation energy of $\text{Li}^{++}$ ion ($Z = 3$): $122.4\text{ eV}$

### 4. Ionisation Potential (I.P.)

In the laboratory, we often accelerate free electrons through an electric potential difference $V$ so they gain kinetic energy $K = eV$ before colliding with atoms. The **ionisation potential** is the potential difference through which a free electron must be accelerated from rest so that its kinetic energy equals the ionisation energy of the atom:

$$
\text{I.P.} = \frac{\text{I.E.}}{e}
$$

Numerically, the ionisation potential in volts ($\text{V}$) has the exact same value as the ionisation energy in electron-volts ($\text{eV}$):

- Ionisation potential of $\text{H}$ atom: $13.6\text{ V}$
- Ionisation potential of $\text{He}^+$ ion: $54.4\text{ V}$

### 5. Excitation Energy

An electron does not have to leave the atom completely; it can simply jump from the ground state to a higher bound orbit. The **excitation energy** of a state $n$ is the energy required to move an electron from the ground state ($n = 1$) to that excited state ($n$):

![Schematic Bohr model diagram showing an electron jumping between quantised circular orbits](content/jee/chemistry/structure-of-atom/assets/bohr-atom-model.webp)
*Figure: Schematic Bohr model of a single-electron atom illustrating a bound-bound electron transition between discrete circular orbits with photon energy determined by the level spacing.*

$$
\Delta E_{n,1} = E_n - E_1
$$

For example, in a hydrogen atom ($Z = 1$):

- Ground state energy: $E_1 = -13.6\text{ eV}$
- First excited state ($n = 2$) energy: $E_2 = -\frac{13.6}{2^2} = -3.4\text{ eV}$

Therefore, the **first excitation energy** of hydrogen is:

$$
E_2 - E_1 = -3.4 - (-13.6) = 10.2\text{ eV}
$$

### 6. Excitation Potential

Just as ionisation potential corresponds to ionisation energy, the **excitation potential** of a state is the potential difference through which a free electron must be accelerated from rest so that its kinetic energy equals the excitation energy of that state.

For hydrogen, since the first excitation energy is $10.2\text{ eV}$, the **first excitation potential** is $10.2\text{ V}$.

### Comparison of Single-Electron Systems

The table below summarises the ground state energies, ionisation properties, and first excitation values for $\text{H}$, $\text{He}^+$, and $\text{Li}^{++}$:

| System | Atomic Number ($Z$) | Ground State Energy ($E_1$) | Ionisation Energy (I.E.) | Ionisation Potential (I.P.) | First Excitation Energy ($E_2 - E_1$) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $\text{H}$ | $1$ | $-13.6\text{ eV}$ | $13.6\text{ eV}$ | $13.6\text{ V}$ | $10.2\text{ eV}$ |
| $\text{He}^+$ | $2$ | $-54.4\text{ eV}$ | $54.4\text{ eV}$ | $54.4\text{ V}$ | $40.8\text{ eV}$ |
| $\text{Li}^{++}$ | $3$ | $-122.4\text{ eV}$ | $122.4\text{ eV}$ | $122.4\text{ V}$ | $91.8\text{ eV}$ |

---

## Worked Examples

### Example 1: Finding Third Excitation Potential from First Excitation Potential (Easy)

The first excitation potential of a hypothetical hydrogen-like atom is $15\text{ V}$. Find the third excitation energy and the third excitation potential of the atom.

**Idea / Strategy:**
Since the atom is hydrogen-like, its energy levels follow $E_n = \frac{E_0}{n^2}$, where $E_0$ is the ground state energy ($n = 1$). Use the first excitation energy ($n = 1 \to n = 2$) to solve for $E_0$, and then compute the energy jump for the third excited state ($n = 1 \to n = 4$).

**Solution:**

1. Let the ground state energy be $E_0$. Then the energy of the $n$-th state is:

$$
E_n = \frac{E_0}{n^2}
$$

2. The first excited state corresponds to $n = 2$, so $E_2 = \frac{E_0}{4}$. Since the first excitation potential is $15\text{ V}$, the first excitation energy is $15\text{ eV}$:

$$
E_2 - E_1 = \frac{E_0}{4} - E_0 = 15\text{ eV}
$$

$$
-\frac{3E_0}{4} = 15\text{ eV} \implies E_0 = -\frac{4 \times 15}{3} = -20\text{ eV}
$$

3. The third excited state corresponds to $n = 3 + 1 = 4$, so $E_4 = \frac{E_0}{16}$. The third excitation energy is:

$$
E_4 - E_1 = \frac{E_0}{16} - E_0 = -\frac{15}{16}E_0
$$

4. Substitute $E_0 = -20\text{ eV}$:

$$
\text{Third excitation energy} = -\frac{15}{16}\left(-\frac{4 \times 15}{3}\right) = \frac{75}{4}\text{ eV} = 18.75\text{ eV}
$$

5. Therefore, the **third excitation potential** is $\frac{75}{4}\text{ V}$ (or $18.75\text{ V}$).

---

### Example 2: Analysing a Hypothetical One-Electron Atom Energy Level Diagram (Medium)

The energy levels of a hypothetical one-electron atom are given in the table below:

![Hydrogen electron shell transitions grouped into the first three spectral series](content/jee/chemistry/structure-of-atom/assets/hydrogen-transitions.webp)
*Figure: Energy-level transition diagram for hydrogen showing the first three spectral series and the wavelengths of photons emitted when electrons fall to lower principal quantum numbers.*

| Principal Quantum Number ($n$) | Energy ($E_n$) |
| :---: | :---: |
| $\infty$ | $0\text{ eV}$ |
| $5$ | $-0.80\text{ eV}$ |
| $4$ | $-1.45\text{ eV}$ |
| $3$ | $-3.08\text{ eV}$ |
| $2$ | $-5.30\text{ eV}$ |
| $1$ | $-15.6\text{ eV}$ |

Find:
1. The ionisation potential of this atom.
2. The short wavelength limit of the spectral series terminating at $n = 2$.
3. The excitation potential for the state $n = 3$.
4. The wave number of the photon emitted for the transition $n = 3$ to $n = 1$.
5. The minimum energy that a colliding electron will have after interacting with this atom in the ground state if the initial kinetic energy of the electron is (i) $6\text{ eV}$ and (ii) $11\text{ eV}$.

**Idea / Strategy:**
Notice that this hypothetical atom does not necessarily follow $E_n \propto 1/n^2$, so use the exact energy values given in the table for every transition. For electron collisions, an electron can only lose kinetic energy equal to an exact excitation energy gap ($E_n - E_1$); if its kinetic energy is smaller than the smallest gap ($E_2 - E_1$), the collision must be elastic.

**Solution:**

1. **Ionisation potential:**
   The ionisation energy is the energy required to move the electron from $n = 1$ to $n = \infty$:

   

$$
\text{I.E.} = E_\infty - E_1 = 0 - (-15.6\text{ eV}) = 15.6\text{ eV}
$$

   Hence, the **ionisation potential** is $15.6\text{ V}$.

2. **Short wavelength limit of the series terminating at $n = 2$:**
   The shortest wavelength ($\lambda_{\min}$) corresponds to the maximum energy transition terminating at $n = 2$, which starts from $n = \infty$:

   

$$
\Delta E = E_\infty - E_2 = 0 - (-5.30\text{ eV}) = 5.30\text{ eV}
$$

   Using $\lambda_{\min} = \frac{hc}{\Delta E}$ with $hc = 12400\text{ eV}\cdot\text{\AA}$:

   

$$
\lambda_{\min} = \frac{12400}{5.30} \approx 2340\text{ \AA}
$$

3. **Excitation potential for the state $n = 3$:**
   The excitation energy for $n = 3$ is:

   

$$
\Delta E_{31} = E_3 - E_1 = -3.08 - (-15.6) = 12.52\text{ eV}
$$

   Therefore, the **excitation potential** for $n = 3$ is $12.52\text{ V}$.

4. **Wave number for the transition $n = 3 \to n = 1$:**
   Wave number is $\bar{\nu} = \frac{1}{\lambda_{31}}$. Since $\frac{1}{\lambda} = \frac{\Delta E}{hc}$:

   

$$
\frac{1}{\lambda_{31}} = \frac{\Delta E_{31}}{12400}\text{ \AA}^{-1} = \frac{12.52}{12400}\text{ \AA}^{-1} \approx 1.01 \times 10^{-3}\text{ \AA}^{-1}
$$

   Converting $\text{\AA}^{-1}$ to $\text{m}^{-1}$ (using $1\text{ \AA} = 10^{-10}\text{ m}$, so $1\text{ \AA}^{-1} = 10^{10}\text{ m}^{-1}$):

   

$$
\frac{1}{\lambda_{31}} \approx 1.01 \times 10^7\text{ m}^{-1}
$$

5. **Minimum kinetic energy of the colliding electron:**
   The minimum energy needed to excite the atom from its ground state ($n = 1$) to its first excited state ($n = 2$) is:

   

$$
E_2 - E_1 = -5.30 - (-15.6) = 10.3\text{ eV}
$$

   - **Case (i): Initial kinetic energy $= 6\text{ eV}$**
     Since $E_2 - E_1 = 10.3\text{ eV} > 6\text{ eV}$, the electron does not have enough energy to excite the atom. No energy is absorbed, so the collision is elastic and $K_{\min} = 6\text{ eV}$.

   - **Case (ii): Initial kinetic energy $= 11\text{ eV}$**
     Since $E_2 - E_1 = 10.3\text{ eV} < 11\text{ eV}$, the electron can excite the atom to $n = 2$, transferring $10.3\text{ eV}$ to the atom. The minimum remaining kinetic energy of the electron is:

     

$$
K_{\min} = 11 - 10.3 = 0.7\text{ eV}
$$

---

### Example 3: Simultaneous Excitation in an Atomic Collision (JEE Level)

A hydrogen ($\text{H}$) atom in its ground state is moving with initial kinetic energy $K$. It collides head-on with a $\text{He}^+$ ion in its ground state, which is kept at rest but is free to move. Find the minimum value of $K$ so that both particles can excite to their first excited states.

**Idea / Strategy:**
Because the $\text{He}^+$ ion is free to move, linear momentum must be conserved during the collision, so not all of the initial kinetic energy $K$ can be converted into excitation energy. The maximum possible kinetic energy loss occurs when the collision is **perfectly inelastic** (both particles stick together and move with a common final velocity). Equate this maximum available energy to the sum of the first excitation energies of $\text{H}$ and $\text{He}^+$.

**Solution:**

1. Let the mass of the $\text{H}$ atom be $m$ and its initial speed be $v_0$, so $K = \frac{1}{2}mv_0^2$. The mass of the $\text{He}^+$ ion is $4m$.

2. For maximum energy loss (perfectly inelastic collision), let $v_f$ be the common final speed. By conservation of linear momentum:

$$
mv_0 = (m + 4m)v_f \implies v_f = \frac{v_0}{5}
$$

3. The final kinetic energy of the combined system is:

$$
K_f = \frac{1}{2}(5m)v_f^2 = \frac{1}{2}(5m)\left(\frac{v_0}{5}\right)^2 = \frac{1}{5}\left(\frac{1}{2}mv_0^2\right) = \frac{K}{5}
$$

4. Therefore, the maximum energy available for excitation is:

$$
\Delta E_{\text{avail}} = K - K_f = K - \frac{K}{5} = \frac{4K}{5}
$$

5. Now calculate the total energy required to excite both particles from $n = 1$ to $n = 2$:
   - First excitation energy of $\text{H}$ ($Z = 1$): $10.2\text{ eV}$
   - First excitation energy of $\text{He}^+$ ($Z = 2$): $10.2 \times 2^2 = 40.8\text{ eV}$

$$
\Delta E_{\text{required}} = 10.2\text{ eV} + 40.8\text{ eV} = 51.0\text{ eV}
$$

6. Setting the available energy equal to the required energy:

$$
\frac{4K}{5} = 51.0\text{ eV} \implies K = \frac{51.0 \times 5}{4} = 63.75\text{ eV}
$$

The minimum initial kinetic energy $K$ required is $63.75\text{ eV}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Energy of $n$-th orbit | $E_n = -\frac{13.6\,Z^2}{n^2}\text{ eV}$ | Valid for single-electron systems ($\text{H}$, $\text{He}^+$, $\text{Li}^{++}$) |
| $n_0$-th excited state | $n = n_0 + 1$ | First excited state is $n = 2$, second is $n = 3$, etc. |
| Ionisation Energy (I.E.) | $\text{I.E.} = E_\infty - E_1 = 13.6\,Z^2\text{ eV}$ | Minimum energy to remove electron from $n = 1$ to $\infty$ |
| Ionisation Potential (I.P.) | $\text{I.P.} = \frac{\text{I.E.}}{e}\text{ V}$ | Accelerating potential (in V) numerically equal to I.E. (in eV) |
| Excitation Energy | $\Delta E_{n,1} = E_n - E_1$ | Energy to jump from ground state ($n = 1$) to excited state $n$ |
| Photon Wavelength | $\lambda = \frac{12400}{\Delta E\text{ (in eV)}}\text{ \AA}$ | Used for emission/absorption transitions and series limits |
| Available Energy (head-on) | $\Delta E_{\text{avail}} = \frac{m_2}{m_1 + m_2}K$ | Max energy loss when $m_1$ (with KE $K$) hits stationary $m_2$ |

---

## Common Mistakes and JEE Traps

1. **Confusing the $n$-th state with the $n$-th excited state:**
   - **Wrong:** Taking the third excited state as $n = 3$.
   - **Right:** The ground state is $n = 1$, so the $n_0$-th excited state is always $n = n_0 + 1$. The third excited state is $n = 4$.

![Diagram comparing elastic and inelastic collisions of electrons with atoms](assets/electron-atom-collisions.webp)
*Figure: Illustration of electron-atom collisions showing that slow electrons scatter elastically without exciting the atom, while sufficiently energetic electrons lose kinetic energy in inelastic collisions to excite the atom and trigger photon emission.*

2. **Assuming all of the projectile's kinetic energy is available for excitation in a collision:**
   - **Wrong:** Setting $K = 10.2 + 40.8 = 51.0\text{ eV}$ in Example 3 when the target ion is free to move.
   - **Right:** When the target is free to move, momentum conservation forces the combined system to retain kinetic energy after collision. Only $\frac{m_2}{m_1 + m_2}K$ (here $\frac{4K}{5}$) is available for excitation.

3. **Thinking an electron can transfer *part* of its energy below the first excitation gap:**
   - **Wrong:** Assuming a $6\text{ eV}$ electron colliding with a ground-state atom loses some energy to partially excite it.
   - **Right:** Energy levels are quantised. If the electron's kinetic energy is less than $E_2 - E_1$, no excitation occurs and the collision is purely elastic.

---

## Quick Check (Try It Yourself)

1. **Excited State Quantum Number:** What is the principal quantum number $n$ and energy (in eV) of the second excited state of a $\text{He}^+$ ion ($Z = 2$)?

<details>
<summary>Show Answer & Explanation</summary>

The second excited state corresponds to $n = 2 + 1 = 3$.

Using $E_n = -\frac{13.6\,Z^2}{n^2}\text{ eV}$ with $Z = 2$ and $n = 3$:

$$E_3 = -\frac{13.6 \times 2^2}{3^2} = -\frac{54.4}{9} \approx -6.04\text{ eV}$$

</details>

2. **Ionisation Potential vs. Excitation Potential:** If the first excitation potential of a single-electron hydrogen-like system is $40.8\text{ V}$, what is its ionisation energy?

<details>
<summary>Show Answer & Explanation</summary>

The first excitation energy is $E_2 - E_1 = \frac{E_1}{4} - E_1 = -\frac{3}{4}E_1 = 40.8\text{ eV}$.

Solving for the ground state energy:

$$E_1 = -\frac{4}{3} \times 40.8 = -54.4\text{ eV}$$

Therefore, the ionisation energy is $\text{I.E.} = -E_1 = 54.4\text{ eV}$ (which corresponds to $\text{He}^+$).

</details>

3. **Electron-Atom Collision:** An electron with kinetic energy $12.5\text{ eV}$ collides with a hydrogen atom in its ground state ($E_1 = -13.6\text{ eV}$, $E_2 = -3.4\text{ eV}$, $E_3 = -1.51\text{ eV}$). What is the minimum kinetic energy the electron can have after the collision?

<details>
<summary>Show Answer & Explanation</summary>

Check the excitation energies from $n = 1$:
- To $n = 2$: $\Delta E_{21} = -3.4 - (-13.6) = 10.2\text{ eV}$
- To $n = 3$: $\Delta E_{31} = -1.51 - (-13.6) = 12.09\text{ eV}$

Since $12.5\text{ eV} > 12.09\text{ eV}$, the electron can excite the hydrogen atom all the way to $n = 3$, losing $12.09\text{ eV}$.

Therefore, the minimum remaining kinetic energy is:

$$
K_{\min} = 12.5 - 12.09 = 0.41\text{ eV}
$$

</details>

