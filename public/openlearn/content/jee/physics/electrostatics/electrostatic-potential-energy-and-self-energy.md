## Introduction

When you stretch a rubber band or lift a heavy book onto a high shelf, you are storing energy in a system. When you let go, that stored energy converts into motion. Electric charges behave in a remarkably similar way. Because electric forces are conservative, moving charges closer together or pulling them apart stores or releases energy this stored energy is **electrostatic potential energy**.

Why does this matter? Understanding electrostatic potential energy lets us calculate how fast charged particles fly apart when released, how much work a power supply or external agent must do to assemble a charge distribution, and even where that energy lives in space (inside the electric field itself!).

### Everyday Analogy

Think of pushing two north poles of strong magnets together. You have to push hard to bring them close, and the moment you let go, they spring apart. The effort you put into forcing them together didn't vanish it was stored as potential energy in the interaction. Similarly, forcing two like charges together stores positive potential energy, while letting opposite charges pull together releases energy (resulting in negative potential energy).

### Prerequisites

Before diving in, make sure you are comfortable with:
- Coulomb's law for the electrostatic force between two point charges, $F = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}$
- Basic work-energy theorem and conservative forces ($\Delta K + \Delta U = 0$ when only conservative internal forces act)
- Electric field expressions for a point charge, a spherical shell, a solid sphere, and an infinite non-conducting sheet
- Basic definite integration ($\int r^{-2} dr$ and $\int x^4 dx$)

---

## Work Done by Electrostatic Force and Potential Energy

Before writing down a formula, let's connect **work** and **potential energy** using intuition. Because the electrostatic force is a conservative force, the work it does in moving a charge from one point to another depends only on the initial and final positions, not on the path taken.

Whenever we choose a system such that the electrostatic forces act as internal conservative forces, the change in electrostatic potential energy $\Delta U$ is defined as the negative of the work done by those internal conservative forces:

$$
\Delta U = U_f - U_i = -W_{\text{int, cons}} = -\int dW
$$

If an external agent moves the charges slowly (without changing their kinetic energy, so $\Delta K = 0$), the work done by the external agent is equal and opposite to the work done by the electric force:

$$
W_{\text{ext}} = \Delta U = U_f - U_i
$$

$$
W_{\text{elec}} = -\Delta U = U_i - U_f
$$

---

## Potential Energy of Two Point Charges

Imagine fixing a charge $q_1$ in place and allowing a second charge $q_2$ to move from an initial separation $r_i$ to a final separation $r_f$.

![Diagram showing two positive point charges being pushed together and their electric field lines](assets/work-on-charges.webp)
*Figure: Bringing two positive point charges closer together requires external work against their mutual repulsion, storing electrostatic potential energy in the surrounding electric field.*

### Step-by-Step Derivation

Suppose $q_1$ is fixed and $q_2$ is at a distance $r$ from $q_1$. When $q_2$ moves a small radial distance $dr$ away from $q_1$, the infinitesimal work done by the electrostatic force is:

$$
dW = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}\,dr
$$

To find the change in potential energy $\Delta U$ as the separation changes from $r_i$ to $r_f$, we integrate $-dW$:

$$
\Delta U = U_f - U_i = -\int_{r_i}^{r_f} \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}\,dr
$$

Evaluating the integral $\int r^{-2}\,dr = -\frac{1}{r}$ gives:

$$
U_f - U_i = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r_f} - \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r_i}
$$

From this, we can define the electrostatic potential energy of two point charges at separation $r$ as:

$$
U(r) = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r} + U_0
$$

where $U_0$ is an arbitrary reference constant. It is customary to choose $U_0 = 0$, which means the potential energy is zero when the two charges are infinitely far apart ($r \to \infty$) and no longer interact. With this choice:

$$
U = \frac{q_1 q_2}{4\pi\varepsilon_0 r}
$$

### Important Properties and Validity

- **Like vs. Unlike Charges:** Although we pictured two like charges repelling each other in the derivation, the formula is equally valid for opposite charges as long as you substitute $q_1$ and $q_2$ **with their signs**. For two like charges ($q_1 q_2 > 0$), $U$ is positive; for two opposite charges ($q_1 q_2 < 0$), $U$ is negative.
- **Uniformly Charged Spheres:** Because the electric field outside a uniformly charged sphere is identical to that of a point charge located at its centre, this same formula gives the interaction potential energy of two uniformly charged spheres (as long as they do not overlap), where $r$ is the distance between their centres.

![Plot of Coulomb interaction potential energy versus separation distance for charged particles](assets/charge-interaction-potential-energy.webp)
*Figure: Potential energy plotted against inter-particle separation from Coulomb's law, showing positive repulsive energy for like charges and negative attractive energy for opposite charges.*

---

## Potential Energy of a System of More Than Two Charges

What if we have three, four, or $n$ point charges? Think of building the system one pair at a time. By the principle of superposition of electric forces, the total electrostatic potential energy of a system of $n$ point charges is simply the **algebraic sum of the potential energies of every unique pair** of charges in the system.

For a system of $n$ charges, we can write this either by summing over all unique pairs $(i < j)$ or by summing over all $i \neq j$ and dividing by $2$ to avoid double-counting:

$$
U = \frac{1}{2} \sum_{i=1}^{n} \sum_{\substack{j=1 \\ i \neq j}}^{n} \frac{1}{4\pi\varepsilon_0}\frac{q_i q_j}{r_{ij}}
$$

Always substitute every charge $q_i$ and $q_j$ with its algebraic sign ($+$ or $-$). For $n$ charges, there are $\frac{n(n-1)}{2}$ unique pairs:
- $n = 2 \rightarrow 1$ pair
- $n = 3 \rightarrow 3$ pairs
- $n = 4 \rightarrow 6$ pairs
- $n = 6$ (e.g., a regular hexagon) $\rightarrow 15$ pairs

---

## Interaction Energy Between Two Charge Systems

Often, charges are grouped into two distinct systems, say System A and System B. For example, suppose System A consists of charges $q_1$ and $q_2$ separated by $r_{12}$, and System B consists of charges $q_3$ and $q_4$ separated by $r_{34}$.

We split the total potential energy into two parts:
- **Self-energy** of a system is the total electric potential energy arising from interactions among charges *within* that same system.
- **Interaction energy** between System A and System B is the energy arising solely from interactions between charges in A and charges in B.

```mermaid
flowchart LR
    U_total["Total Energy of A + B"] --> U_A["Self-Energy of System A"]
    U_total --> U_B["Self-Energy of System B"]
    U_total --> U_int["Interaction Energy between A and B"]
```

For our four-charge example:

$$
U_{\text{self}, A} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r_{12}}, \qquad U_{\text{self}, B} = \frac{1}{4\pi\varepsilon_0}\frac{q_3 q_4}{r_{34}}
$$

$$
U_{\text{int}, AB} = \frac{1}{4\pi\varepsilon_0}\left(\frac{q_1 q_3}{r_{13}} + \frac{q_1 q_4}{r_{14}} + \frac{q_2 q_3}{r_{23}} + \frac{q_2 q_4}{r_{24}}\right)
$$

Here, we ignore the self-energy of individual point charges, because the self-energy of an ideal point charge ($r \to 0$) is not defined.

---

## Self-Energy of Continuous Charge Distributions

Unlike point charges, continuous charge distributions like a charged spherical shell or a solid sphere have a finite, well-defined **self-energy**. We find it by calculating the total work an external agent must do to assemble the charge distribution piece by piece from infinity.

### Self-Energy of a Uniformly Charged Spherical Shell

Imagine starting with an uncharged thin spherical shell of radius $R$. We bring tiny increments of charge $dq$ from infinity to the shell's surface until the total charge reaches $Q$.

![Diagram of a uniformly charged sphere surrounded by a concentric spherical surface with outward radial electric field vectors](assets/spherical-shell-gaussian-surface.webp)
*Figure: A uniformly charged sphere surrounded by a concentric spherical surface, illustrating the radially symmetric electric field used when assembling charge from infinity.*

At an intermediate stage when the shell already holds charge $q$, the electric potential on its surface is $V_f = \frac{kq}{R}$ (where $k = \frac{1}{4\pi\varepsilon_0}$), while the potential at infinity is $V_i = 0$. The work required to bring the next bit of charge $dq$ from infinity to the shell is:

$$
dW = dq\,(V_f - V_i) = dq\left(\frac{kq}{R} - 0\right) = \frac{kq}{R}\,dq
$$

Integrating from $q = 0$ to $q = Q$ gives the total work stored as self-energy:

$$
U_{\text{shell}} = W = \int_{0}^{Q} \frac{kq}{R}\,dq = \frac{kQ^2}{2R} = \frac{Q^2}{8\pi\varepsilon_0 R}
$$

### Self-Energy of a Uniformly Charged Solid Sphere

Now imagine assembling a uniformly charged non-conducting solid sphere of radius $R$, total charge $Q$, and uniform volume charge density $\rho = \frac{Q}{\frac{4}{3}\pi R^3}$. We build it layer by layer, bringing thin spherical shells of charge $dq$ from infinity so that the sphere's radius grows from $0$ to $R$.

At an intermediate stage when the sphere has radius $x$, the charge already assembled is:

$$
q = \rho\left(\frac{4}{3}\pi x^3\right)
$$

The potential on the surface of this intermediate sphere is $\frac{kq}{x}$. Adding an outer layer of thickness $dx$ brings a charge $dq = \rho\,(4\pi x^2\,dx)$ from infinity. The infinitesimal work required is:

$$
dW = dq\left(\frac{kq}{x} - 0\right) = \frac{kq\,dq}{x}
$$

Substituting $q$ and $dq$ and integrating from $x = 0$ to $x = R$:

$$
U_{\text{solid}} = W = \int_{0}^{R} \frac{k\left(\frac{4}{3}\pi x^3 \rho\right)\left(4\pi x^2 \rho\,dx\right)}{x} = \frac{16}{3}\pi^2 k \rho^2 \int_{0}^{R} x^4\,dx
$$

$$
U_{\text{solid}} = \frac{16}{3}\pi^2 k \rho^2 \left(\frac{R^5}{5}\right) = \frac{16\pi^2 k R^5}{15} \left(\frac{Q}{\frac{4}{3}\pi R^3}\right)^2 = \frac{3kQ^2}{5R} = \frac{3Q^2}{20\pi\varepsilon_0 R}
$$

Notice that $\frac{3}{5} = 0.6 > \frac{1}{2} = 0.5$: a solid sphere has more self-energy than a shell of the same charge and radius because the charges are packed closer together inside the volume.

---

## Energy Density in an Electric Field

Where is electrostatic energy actually stored? We can view it as being stored directly in the electric field throughout space. **Energy density** $u$ is defined as the electrostatic energy stored per unit volume at any point in an electric field:

$$
u = \frac{dU}{dV} = \frac{1}{2}\varepsilon E^2
$$

Here, $E$ is the electric field intensity at that point, and $\varepsilon = \varepsilon_0 \varepsilon_r$ is the absolute permittivity of the medium (where $\varepsilon_0$ is the permittivity of vacuum and $\varepsilon_r$ is the relative permittivity of the medium; in vacuum or air, $\varepsilon_r = 1$ and $\varepsilon = \varepsilon_0$).

To find the total energy stored in any region of space, we integrate the energy density over that volume:

$$
U = \int \frac{1}{2}\varepsilon E^2\,dV
$$

---

## Progressive Worked Examples

### Example 1: Speed of Two Released Like Charges

Two point charges, each of mass $m$ and charge $q$, are released from rest when they are at a distance $r$ from each other. Find the speed of each charged particle when they are at a distance $2r$.

**Idea / Strategy:** No external forces act on the two-particle system, so both linear momentum and total mechanical energy are conserved. Since they start from rest with equal masses, they move in opposite directions with equal speeds $v$.

1. Apply conservation of mechanical energy between the initial state (separation $r$, at rest) and the final state (separation $2r$, each moving at speed $v$):

$$
K_i + U_i = K_f + U_f
$$

$$
0 + \frac{kq^2}{r} = \frac{1}{2}mv^2 + \frac{1}{2}mv^2 + \frac{kq^2}{2r}
$$

2. Simplify and solve for $v$:

$$
\frac{kq^2}{r} - \frac{kq^2}{2r} = mv^2
$$

$$
\frac{kq^2}{2r} = mv^2 \implies v = \sqrt{\frac{kq^2}{2rm}}
$$

---

### Example 2: Work to Bring Two Charges from Infinity to 10 cm

Two charged particles, each having equal charges $2 \times 10^{-5}\text{ C}$, are brought from infinity to within a separation of $10\text{ cm}$. Calculate the increase in potential energy during the process and the work required for this purpose.

**Idea / Strategy:** At infinity, the initial potential energy is zero ($U_i = 0$). The increase in potential energy equals the final potential energy $U_f$, which is also the work required by an external agent.

1. Convert the given values to SI units:
   - $q_1 = q_2 = 2 \times 10^{-5}\text{ C}$
   - $r = 10\text{ cm} = 0.1\text{ m}$
   - $k = \frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$ (Wait let's avoid middle-dots in text: write `N m^2 C^-2` or $9 \times 10^9\text{ N m}^2\text{ C}^{-2}$).

2. Compute the change in potential energy:

$$
\Delta U = U_f - U_i = U_f - 0 = \frac{kq_1 q_2}{r}
$$

$$
\Delta U = \frac{(9 \times 10^9)(2 \times 10^{-5})(2 \times 10^{-5})}{0.1} = \frac{9 \times 10^9 \times 4 \times 10^{-10}}{0.1} = 36\text{ J}
$$

3. The increase in potential energy is $36\text{ J}$, and the work required is equal to the change in potential energy, which is $36\text{ J}$.

---

### Example 3: Expanding a Charged Spherical Shell

A spherical shell of radius $R$ with uniform charge $q$ is expanded to a radius $2R$. Find the work performed by the electric forces and by an external agent against electric forces in this process.

**Idea / Strategy:** The self-energy of a spherical shell decreases as its radius increases. Use $W_{\text{ext}} = U_f - U_i$ and $W_{\text{elec}} = U_i - U_f$.

1. Write the initial and final self-energies of the shell:

$$
U_i = \frac{q^2}{8\pi\varepsilon_0 R}, \qquad U_f = \frac{q^2}{8\pi\varepsilon_0 (2R)} = \frac{q^2}{16\pi\varepsilon_0 R}
$$

2. Calculate the work done by the external agent:

$$
W_{\text{ext}} = U_f - U_i = \frac{q^2}{16\pi\varepsilon_0 R} - \frac{q^2}{8\pi\varepsilon_0 R} = -\frac{q^2}{16\pi\varepsilon_0 R}
$$

3. Calculate the work done by the electric forces:

$$
W_{\text{elec}} = U_i - U_f = \frac{q^2}{8\pi\varepsilon_0 R} - \frac{q^2}{16\pi\varepsilon_0 R} = \frac{q^2}{16\pi\varepsilon_0 R}
$$

Notice that $W_{\text{elec}}$ is positive because the repulsive electric forces naturally push the shell outward as it expands.

---

### Example 4: Total Energy of Two Concentric Spherical Shells

Two concentric spherical shells of radii $R_1$ and $R_2$ ($R_2 > R_1$) have uniformly distributed charges $Q_1$ and $Q_2$ respectively. Find the total electrostatic energy of the system.

![Cross-sectional diagram of two concentric spherical conducting shells](content/jee/physics/capacitance/assets/spherical-capacitor.webp)
*Figure: Cross-section of two concentric spherical shells of inner and outer radii, illustrating the nested geometry used to compute self-energy and interaction energy.*

**Idea / Strategy:** The total energy is the sum of the self-energy of shell 1, the self-energy of shell 2, and the interaction energy between them. To find the interaction energy, note that all points on the inner shell (radius $R_1$) lie inside the outer shell, where the potential due to the outer shell is constant and equal to $\frac{Q_2}{4\pi\varepsilon_0 R_2}$.

1. Write the self-energies of the two shells:

$$
U_{\text{self}, 1} = \frac{Q_1^2}{8\pi\varepsilon_0 R_1}, \qquad U_{\text{self}, 2} = \frac{Q_2^2}{8\pi\varepsilon_0 R_2}
$$

2. Write the interaction energy (charge $Q_1$ sitting at potential $\frac{Q_2}{4\pi\varepsilon_0 R_2}$ due to $Q_2$):

$$
U_{\text{interaction}} = \frac{Q_1 Q_2}{4\pi\varepsilon_0 R_2}
$$

3. Add all three terms to get the total energy:

$$
U_{\text{total}} = U_{\text{self}, 1} + U_{\text{self}, 2} + U_{\text{interaction}} = \frac{Q_1^2}{8\pi\varepsilon_0 R_1} + \frac{Q_2^2}{8\pi\varepsilon_0 R_2} + \frac{Q_1 Q_2}{4\pi\varepsilon_0 R_2}
$$

---

### Example 5: Energy Stored in a Cubical Volume Near an Infinite Sheet

Find the energy stored in an imaginary cubical volume of side $a$ in front of an infinitely large non-conducting sheet of uniform surface charge density $\sigma$.

![Electric field lines pointing uniformly away from a flat positively charged sheet](content/jee/physics/capacitance/assets/charged-sheet-electric-field.webp)
*Figure: Electric field lines around a flat, uniformly charged sheet, showing the uniform perpendicular field near the surface where energy density is constant.*

**Idea / Strategy:** The electric field in front of an infinite non-conducting sheet is uniform everywhere, so the energy density $u$ is constant throughout the cube. Multiply $u$ by the volume $a^3$.

1. Recall the electric field due to an infinite non-conducting sheet of charge density $\sigma$:

$$
E = \frac{\sigma}{2\varepsilon_0}
$$

2. Integrate the energy density over the cubical volume $V = a^3$:

$$
U = \int \frac{1}{2}\varepsilon_0 E^2\,dV = \frac{1}{2}\varepsilon_0 E^2 \int dV = \frac{1}{2}\varepsilon_0 \left(\frac{\sigma}{2\varepsilon_0}\right)^2 a^3
$$

$$
U = \frac{\sigma^2 a^3}{8\varepsilon_0}
$$

---

### Example 6: Energy Stored via Energy Density Integration (Shell vs. Solid Sphere)

**(a)** Find the energy stored in the electric field of a uniformly charged thin spherical shell of total charge $Q$ and radius $R$ using energy density.
**(b)** Find the energy stored **inside** a uniformly charged solid non-conducting sphere of total charge $Q$ and radius $R$.

**Idea / Strategy:** Divide space into thin concentric spherical shells of radius $x$ and thickness $dx$, each having volume $dV = 4\pi x^2\,dx$, and integrate $\frac{1}{2}\varepsilon_0 E^2\,dV$ over the region where the field exists.

#### Part (a): Outside a Spherical Shell

1. Inside the shell ($x < R$), $E = 0$, so zero energy is stored inside. Outside the shell ($x > R$), the electric field is $E = \frac{kQ}{x^2}$.
2. Integrate from $x = R$ to $x \to \infty$:

$$
U_{\text{self}} = \int_{R}^{\infty} \frac{1}{2}\varepsilon_0 \left(\frac{kQ}{x^2}\right)^2 (4\pi x^2\,dx) = \frac{1}{2}\varepsilon_0 k^2 Q^2 (4\pi) \int_{R}^{\infty} \frac{dx}{x^2}
$$

3. Using $k = \frac{1}{4\pi\varepsilon_0}$ and $\int_{R}^{\infty} x^{-2}\,dx = \frac{1}{R}$:

$$
U_{\text{self}} = \frac{4\pi\varepsilon_0 Q^2}{2(4\pi\varepsilon_0)^2} \left(\frac{1}{R}\right) = \frac{Q^2}{8\pi\varepsilon_0 R} = \frac{kQ^2}{2R}
$$

This matches the self-energy derived earlier by assembling charges from infinity!

#### Part (b): Inside a Solid Non-Conducting Sphere

1. Inside a uniformly charged solid sphere ($0 \le x \le R$), the electric field at distance $x$ from the centre is $E = \frac{kQx}{R^3}$.
2. Integrate the energy density over the interior volume from $x = 0$ to $x = R$:

$$
U_{\text{inside}} = \int_{0}^{R} \frac{1}{2}\varepsilon_0 \left(\frac{kQx}{R^3}\right)^2 (4\pi x^2\,dx) = \frac{1}{2}\varepsilon_0 \frac{k^2 Q^2 (4\pi)}{R^6} \int_{0}^{R} x^4\,dx
$$

3. Evaluate the integral $\int_{0}^{R} x^4\,dx = \frac{R^5}{5}$ and substitute $k = \frac{1}{4\pi\varepsilon_0}$:

$$
U_{\text{inside}} = \frac{4\pi\varepsilon_0 Q^2}{2(4\pi\varepsilon_0)^2 R^6} \left(\frac{R^5}{5}\right) = \frac{Q^2}{40\pi\varepsilon_0 R} = \frac{kQ^2}{10R}
$$

Notice that since the total self-energy of the solid sphere is $\frac{3kQ^2}{5R} = \frac{6kQ^2}{10R}$, the energy stored inside the sphere is $\frac{kQ^2}{10R}$, while the remaining $\frac{5kQ^2}{10R} = \frac{kQ^2}{2R}$ is stored outside the sphere!

---

## Quick Formula Summary

The table below brings together the core formulas from this lesson for quick reference.

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Change in Potential Energy | $\Delta U = -W_{\text{int, cons}} = -\int dW$ | Negative of work by internal conservative forces ($\text{J}$) |
| Two-Charge Potential Energy | $U = \frac{q_1 q_2}{4\pi\varepsilon_0 r}$ | Reference $U_0 = 0$ at $r \to \infty$ ($\text{J}$) |
| System of $n$ Charges | $U = \frac{1}{2}\sum_{i=1}^{n}\sum_{j \neq i}^{n} \frac{q_i q_j}{4\pi\varepsilon_0 r_{ij}}$ | Algebraic sum over all unique pairs ($\text{J}$) |
| Self-Energy (Spherical Shell) | $U = \frac{kQ^2}{2R} = \frac{Q^2}{8\pi\varepsilon_0 R}$ | Energy to assemble shell of charge $Q$, radius $R$ ($\text{J}$) |
| Self-Energy (Solid Sphere) | $U = \frac{3kQ^2}{5R} = \frac{3Q^2}{20\pi\varepsilon_0 R}$ | Energy to assemble uniform solid sphere ($\text{J}$) |
| Electric Field Energy Density | $u = \frac{1}{2}\varepsilon E^2$ | Energy per unit volume; $\varepsilon = \varepsilon_0 \varepsilon_r$ ($\text{J/m}^3$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting Signs in Potential Energy Sums:**
   - **Wrong:** Treating $q_1$ and $q_2$ as magnitudes only when computing $U = \frac{kq_1 q_2}{r}$.
   - **Right:** Always plug in $q_i$ and $q_j$ **with their signs**. Opposite charges give negative potential energy, which is crucial when a system has both positive and negative charges.

2. **Double-Counting Pairs in Multi-Charge Systems:**
   - **Wrong:** Summing the potential energy of each charge with every other charge without dividing by $2$.
   - **Right:** Either count each unique pair once (for $n$ charges, there are $\frac{n(n-1)}{2}$ pairs) or sum over all $i \neq j$ and multiply by $\frac{1}{2}$.

3. **Confusing $W_{\text{ext}}$ and $W_{\text{elec}}$:**
   - **Wrong:** Assuming $W_{\text{elec}} = U_f - U_i$.
   - **Right:** $W_{\text{ext}} = U_f - U_i = \Delta U$ (when $\Delta K = 0$), whereas $W_{\text{elec}} = -\Delta U = U_i - U_f$.

4. **Using $\frac{Q_1 Q_2}{4\pi\varepsilon_0 R_1}$ for Concentric Shells:**
   - **Wrong:** Using the inner radius $R_1$ in the interaction energy term for two concentric shells.
   - **Right:** Every point on the inner shell is inside the outer shell, where the outer shell's potential is $\frac{Q_2}{4\pi\varepsilon_0 R_2}$. Therefore, the interaction energy is $\frac{Q_1 Q_2}{4\pi\varepsilon_0 R_2}$ (using the **outer** radius $R_2$).

---

## Quick Check (Try It Yourself)

1. Three point charges $+q$, $+q$, and $-Q$ are arranged such that the two $+q$ charges are separated by $2r$, and each $+q$ charge is at a distance $r$ from $-Q$. If the total electrostatic potential energy of this system is zero, what is the ratio $\frac{q}{Q}$?

<details>
<summary>Show Answer & Explanation</summary>

Set the algebraic sum of the potential energies of all $3$ pairs to zero:

$$
U_{\text{sys}} = \frac{1}{4\pi\varepsilon_0}\left[\frac{(+q)(-Q)}{r} + \frac{(+q)(-Q)}{r} + \frac{(+q)(+q)}{2r}\right] = 0
$$

Simplifying inside the brackets:

$$
-\frac{2qQ}{r} + \frac{q^2}{2r} = 0 \implies \frac{q}{2} = 2Q \implies \frac{q}{Q} = 4
$$

</details>

2. A uniformly charged solid non-conducting sphere of radius $R$ and total charge $Q$ has total self-energy $U_{\text{total}} = \frac{3kQ^2}{5R}$. What fraction of this total energy is stored **outside** the sphere ($r > R$)?

<details>
<summary>Show Answer & Explanation</summary>

Outside the sphere ($r > R$), the electric field is $E = \frac{kQ}{r^2}$, identical to that of a spherical shell of radius $R$. Thus, the energy stored outside is $\frac{kQ^2}{2R}$.

Dividing by the total self-energy:

$$
\frac{U_{\text{outside}}}{U_{\text{total}}} = \frac{\frac{kQ^2}{2R}}{\frac{3kQ^2}{5R}} = \frac{5}{6}
$$

(Equivalently, since $U_{\text{inside}} = \frac{kQ^2}{10R}$, $U_{\text{outside}} = \frac{3kQ^2}{5R} - \frac{kQ^2}{10R} = \frac{5kQ^2}{10R}$, which is $\frac{5}{6}$ of the total.)

</details>

3. What is the energy stored in an imaginary cubical volume of side $2a$ placed in front of an infinitely large non-conducting sheet of uniform surface charge density $\sigma$?

<details>
<summary>Show Answer & Explanation</summary>

The electric field due to the infinite non-conducting sheet is uniform and equal to $E = \frac{\sigma}{2\varepsilon_0}$. The volume of a cube of side $2a$ is $V = (2a)^3 = 8a^3$.

Using $U = \frac{1}{2}\varepsilon_0 E^2 V$:

$$
U = \frac{1}{2}\varepsilon_0 \left(\frac{\sigma}{2\varepsilon_0}\right)^2 (8a^3) = \frac{\sigma^2 a^3}{\varepsilon_0}
$$

</details>

