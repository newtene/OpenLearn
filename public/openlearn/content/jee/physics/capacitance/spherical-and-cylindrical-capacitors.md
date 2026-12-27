## Introduction

Not every capacitor in the real world is built from two flat metal sheets facing each other. High-voltage cables, coaxial internet lines, underground power conduits, and even the Earth's atmosphere behave as curved capacitors. Whenever two conductors are arranged as concentric spheres or coaxial cylinders separated by an insulating gap, they store electric charge and energy in a radial electric field.

Think of a **Russian nesting doll** (for a spherical capacitor) or a **garden hose with a solid metal wire running down its center** (for a cylindrical capacitor). In both cases, one conductor sits completely inside the other. Because the inner conductor is enclosed by the outer one, the electric field stays trapped in the space between them making these geometries ideal for shielding signals and storing charge safely without stray fields leaking outside.

Before diving in, make sure you are comfortable with:
- The definition of capacitance: $C = \frac{Q}{V}$
- Electric potential due to a point charge or spherical shell: $V = \frac{KQ}{r}$, where $K = \frac{1}{4\pi\varepsilon_0}$
- The concept of **earthing (grounding)**, which fixes a conductor's electric potential at $V = 0$

---

## Isolated Spherical Conductor (Warm-Up)

Before placing two spheres together, let us see how much charge a *single* isolated conducting sphere of radius $R$ can hold. Suppose we give it a charge $Q$, which spreads uniformly over its outer surface. Because the sphere is spherically symmetric, its potential at the surface (relative to infinity) is the same as if all charge $Q$ were concentrated at its center.

Using $V = \frac{KQ}{R}$ and $Q = CV$:

$$
Q = C \left(\frac{KQ}{R}\right) \implies C = \frac{R}{K} = 4\pi\varepsilon_0 R
$$

In vacuum or air, the capacitance of an isolated spherical conductor (whether solid or hollow) is:

$$
C_{\text{vacuum}} = 4\pi\varepsilon_0 R
$$

If the entire space from the surface of the sphere to infinity is filled with a dielectric medium of dielectric constant $K$, the capacitance increases by a factor of $K$:

$$
C_{\text{medium}} = 4\pi\varepsilon_0 K R \qquad \text{so} \qquad \frac{C_{\text{medium}}}{C_{\text{air/vacuum}}} = K
$$

Notice that a single sphere has a remarkably small capacitance unless $R$ is enormous (as we will see in Example 1 with the Earth itself!). To get large capacitance in a compact space, we bring a second, earthed conductor nearby.

---

## Spherical Capacitor

A **spherical capacitor** consists of two concentric conducting spheres: an inner sphere of radius $a$ and an outer spherical shell of radius $b$ ($b > a$). Depending on which sphere is connected to Earth (grounded), we get two distinct cases.

![Schematic diagram of a spherical capacitor with two concentric conducting spheres](assets/spherical-capacitor.webp)
*Figure: Schematic of a spherical capacitor formed by two concentric conducting spheres separated by an insulating gap, illustrating the geometry where the electric field is confined between the inner and outer conductors.*

```mermaid
flowchart TD
    A["Concentric Spheres (radii a and b, b > a)"] --> B["Case (a): Outer sphere is earthed"]
    A --> C["Case (b): Inner sphere is earthed"]
    B --> B1["Charge +Q on inner sphere; -Q on inner face of outer sphere"]
    B1 --> B2["E = 0 for r < a and r > b"]
    B2 --> B3["C = 4 pi epsilon_0 ab / (b - a)"]
    C --> C1["Charge Q given to outer sphere splits: Q' = Qa/b inside, (b-a)Q/b outside"]
    C1 --> C2["Equivalent to spherical capacitor in parallel with isolated sphere of radius b"]
    C2 --> C3["C = 4 pi epsilon_0 b^2 / (b - a)"]
```

### Case (a): Outer Sphere Is Earthed

Imagine giving a charge $+Q$ to the inner sphere (radius $a$) while the outer sphere (radius $b$) is connected to Earth.

1. **Charge distribution:** The charge $+Q$ distributes uniformly on the outer surface of the inner sphere. By electrostatic induction, a charge $-Q$ is induced on the inner surface of the outer sphere. The $+Q$ charge that would appear on the outer surface of the outer sphere flows directly into the Earth because the outer sphere is grounded.
2. **Electric field regions:** Because the net charge enclosed inside any Gaussian sphere of radius $r < a$ is zero (conductors hold charge on their surfaces), and the net charge enclosed inside any Gaussian sphere of radius $r > b$ is $+Q + (-Q) = 0$:

$$
E = 0 \quad \text{for } r < a \qquad \text{and} \qquad E = 0 \quad \text{for } r > b
$$

The electric field exists *only* in the gap $a < r < b$ between the two spheres.

3. **Potential of each sphere:** The potential of the inner sphere is the sum of the potential due to its own charge $+Q$ (at radius $a$) and the potential due to the induced charge $-Q$ on the outer sphere (at radius $b$):

$$
V_1 = \frac{Q}{4\pi\varepsilon_0 a} + \frac{-Q}{4\pi\varepsilon_0 b} = \frac{Q}{4\pi\varepsilon_0}\left(\frac{b - a}{ab}\right)
$$

Since the outer sphere is earthed, its potential is:

$$
V_2 = 0
$$

(Explicitly checking both spheres' potentials confirms this: $V_1 - V_2 = \left[\frac{KQ}{a} - \frac{KQ}{b}\right] - \left[\frac{KQ}{b} - \frac{KQ}{b}\right] = \frac{KQ}{a} - \frac{KQ}{b}$.)

4. **Capacitance:** Applying $C = \frac{Q}{V_1 - V_2}$:

$$
C = \frac{Q}{\frac{KQ}{a} - \frac{KQ}{b}} = \frac{ab}{K(b - a)} = \frac{4\pi\varepsilon_0 ab}{b - a}
$$

### Special Cases for the Outer-Earthed Spherical Capacitor

- **Very large outer sphere ($b \gg a$):** As $b \to \infty$, $(b - a) \approx b$, so $C = \frac{4\pi\varepsilon_0 ab}{b} = 4\pi\varepsilon_0 a$. This recovers the capacitance of an isolated sphere of radius $a$.
- **Dielectric media in the three regions:** Suppose the region $r < a$ has relative permittivity $\varepsilon_{r1}$, the gap $a < r < b$ has relative permittivity $\varepsilon_{r2}$, and the region $r > b$ has relative permittivity $\varepsilon_{r3}$. Because $E = 0$ for $r < a$ and $r > b$, only the medium *between* the spheres affects the capacitance:

$$
C = \frac{4\pi\varepsilon_0 \varepsilon_{r2} ab}{b - a}
$$

### Case (b): Inner Sphere Is Earthed

Now suppose we reverse the grounding: the **inner sphere (radius $a$) is earthed** ($V_1 = 0$), and we give a total charge $Q$ to the **outer sphere (radius $b$)**.

Intuitively, the charge $Q$ on the outer sphere now has two paths to create an electric field:
- Some of it stays on the **inner face** of the outer sphere, facing the earthed inner sphere.
- The rest stays on the **outer face** of the outer sphere, facing infinity (just like an isolated sphere of radius $b$).

Because both regions share the same potential difference $V_b - 0 = V_b$, the system behaves exactly like **a spherical capacitor of radii $a$ and $b$ in parallel with an isolated spherical conductor of radius $b$**.

Let us find the exact charge split. Let $Q'$ be the charge on the inner side of the outer sphere (so $-Q'$ is induced on the inner earthed sphere), and $Q - Q'$ be the charge on the outer side of the outer sphere.

- The capacitance of the inner capacitor part (between $a$ and $b$) is $C_1 = \frac{4\pi\varepsilon_0 ab}{b - a}$.
- The capacitance of the outer isolated sphere part (radius $b$ to infinity) is $C_2 = 4\pi\varepsilon_0 b$.

Since $C_1$ and $C_2$ are in parallel (same potential $V$), their charges divide in proportion to their capacitances:

$$
\frac{Q'}{Q} = \frac{C_1}{C_1 + C_2} = \frac{\frac{ab}{b - a}}{\frac{ab}{b - a} + b} = \frac{ab}{ab + b(b - a)} = \frac{ab}{b^2} = \frac{a}{b}
$$

Therefore, the charge distribution on the outer sphere is:
- **On the inner side:** $Q' = \frac{Qa}{b}$ (with $-Q'$ induced on the inner sphere)
- **On the outer side:** $Q - Q' = Q - \frac{a}{b}Q = \frac{(b - a)}{b}Q$

And the **total capacitance** of the system is the sum of the two parallel capacitances:

$$
C = C_1 + C_2 = \frac{4\pi\varepsilon_0 ab}{b - a} + 4\pi\varepsilon_0 b = \frac{4\pi\varepsilon_0 \left(ab + b^2 - ab\right)}{b - a} = \frac{4\pi\varepsilon_0 b^2}{b - a}
$$

Notice that when the inner sphere is earthed, the capacitance $\frac{4\pi\varepsilon_0 b^2}{b - a}$ is always larger than when the outer sphere is earthed ($\frac{4\pi\varepsilon_0 ab}{b - a}$) by $4\pi\varepsilon_0 b$.

---

## Cylindrical Capacitor

A **cylindrical capacitor** consists of two coaxial conducting cylindrical surfaces of inner radius $a$, outer radius $b$ ($b > a$), and length $\ell$, where the cylinders are very long compared to their radii ($\ell \gg a$ and $\ell \gg b$). This long-cylinder condition lets us ignore fringing effects at the ends and treat the electric field as purely radial.

![Schematic diagram of a coaxial cylindrical capacitor](assets/cylindrical-capacitor.webp)
*Figure: Schematic of a cylindrical capacitor consisting of two coaxial conducting cylinders separated by an insulating gap, illustrating the geometry in which the radial electric field is confined between the inner and outer conductors.*

Suppose a charge $+Q$ is given to the inner cylinder, and the outer cylinder is earthed.
1. **Charge distribution:** $+Q$ distributes uniformly on the outer surface of the inner cylinder, giving a linear charge density $\lambda = \frac{Q}{\ell}$. A charge $-Q$ is induced on the inner surface of the outer cylinder, while the $+Q$ induced on its outer surface flows to Earth.
2. **Electric field between the cylinders:** By Gauss's Law for a coaxial cylindrical surface of radius $r$ ($a < r < b$), the radial electric field is:

$$
E = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{Q/\ell}{2\pi\varepsilon_0 r}
$$

3. **Potential difference between the cylinders:** Integrating the electric field radially from $r = a$ to $r = b$ gives the potential difference $V$:

$$
V = \int_a^b E\,dr = \int_a^b \frac{Q}{2\pi\varepsilon_0 r \ell}\,dr = \frac{Q}{2\pi\varepsilon_0 \ell} \ln\left(\frac{b}{a}\right)
$$

4. **Capacitance and capacitance per unit length:** Using $C = \frac{Q}{V}$ (or $\frac{C}{\ell} = \frac{\lambda}{V}$):

$$
C = \frac{2\pi\varepsilon_0 \ell}{\ln(b/a)}
$$

Dividing by the length $\ell$, the **capacitance per unit length** is:

$$
\frac{C}{\ell} = \frac{\lambda}{V} = \frac{\lambda}{2K\lambda \ln(b/a)} = \frac{4\pi\varepsilon_0}{2\ln(b/a)} = \frac{2\pi\varepsilon_0}{\ln(b/a)}\ \text{F/m}
$$

In numerical calculations, it is often convenient to convert the natural logarithm to base-10 logarithm using $\ln(b/a) = 2.303 \log_{10}(b/a)$.

---

## Progressive Worked Examples

### Example 1: Capacitance of the Earth as an Isolated Sphere

Find the capacitance of the Earth, treating it as an isolated spherical conductor of radius $R = 6400\text{ km}$.

**Idea / Strategy:** Use the isolated spherical conductor formula $C = 4\pi\varepsilon_0 R$ with $\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$ (here $9 \times 10^9$ in SI units).

1. Convert the radius to meters:

$$
R = 6400\text{ km} = 6400 \times 10^3\text{ m}
$$

2. Substitute into $C = 4\pi\varepsilon_0 R = \frac{R}{1/(4\pi\varepsilon_0)}$:

$$
C = \frac{6400 \times 10^3}{9 \times 10^9} = 711 \times 10^{-6}\text{ F} = 711\ \mu\text{F}
$$

Even a conductor the size of the entire Earth has a capacitance of only $711\ \mu\text{F}$ when isolated!

---

### Example 2: The Earth-Stratosphere Spherical Capacitor

The stratosphere acts as a conducting layer for the Earth. If the stratosphere extends beyond $50\text{ km}$ from the surface of the Earth, calculate the capacitance of the spherical capacitor formed between the stratosphere and the Earth's surface. Take the radius of the Earth as $6400\text{ km}$.

**Idea / Strategy:** Model the Earth's surface (radius $a$) and the conducting stratosphere layer (radius $b = a + 50\text{ km}$) as a spherical capacitor with $C = 4\pi\varepsilon_0 \frac{ab}{b - a}$.

1. Identify the inner and outer radii in meters:

$$
a = 6400\text{ km} = 6.4 \times 10^6\text{ m}
$$

$$
b = 6400\text{ km} + 50\text{ km} = 6450\text{ km} = 6.45 \times 10^6\text{ m}
$$

2. Substitute into the spherical capacitor formula using $4\pi\varepsilon_0 = \frac{1}{9 \times 10^9}$:

$$
C = \frac{1}{9 \times 10^9} \times \frac{6.45 \times 10^6 \times 6.4 \times 10^6}{6.45 \times 10^6 - 6.4 \times 10^6}
$$

3. Simplify the denominator ($6.45 \times 10^6 - 6.4 \times 10^6 = 0.05 \times 10^6\text{ m}$):

$$
C = \frac{6.45 \times 6.4 \times 10^{12}}{9 \times 10^9 \times 0.05 \times 10^6} = 0.092\text{ F}
$$

Notice how bringing a second conducting shell just $50\text{ km}$ above the Earth boosts the capacitance from $711\ \mu\text{F}$ to $0.092\text{ F}$ (over $129$ times larger!).

---

### Example 3: Coaxial Cylindrical Capacitor

A cylindrical capacitor has two coaxial cylinders of length $\ell = 15\text{ cm}$ and radii $b = 1.5\text{ cm}$ and $a = 1.4\text{ cm}$. The outer cylinder is earthed and the inner cylinder is given a charge of $Q = 3.5\ \mu\text{C}$. Determine the capacitance of the system and the potential of the inner cylinder.

**Idea / Strategy:** Convert all lengths to meters, find the capacitance from $C = \frac{2\pi\varepsilon_0 \ell}{2.303 \log_{10}(b/a)}$, and then use $V = \frac{Q}{C}$ since the outer cylinder is earthed ($V_{\text{outer}} = 0$).

1. List the given quantities in SI units:

$$
\ell = 15\text{ cm} = 15 \times 10^{-2}\text{ m}, \qquad a = 1.4\text{ cm} = 1.4 \times 10^{-2}\text{ m}
$$

$$
b = 1.5\text{ cm} = 1.5 \times 10^{-2}\text{ m}, \qquad Q = 3.5\ \mu\text{C} = 3.5 \times 10^{-6}\text{ C}
$$

2. Calculate the capacitance using $\varepsilon_0 = 8.854 \times 10^{-12}\ \text{F/m}$:

$$
C = \frac{2\pi\varepsilon_0 \ell}{2.303 \log_{10}(b/a)} = \frac{2\pi \times 8.854 \times 10^{-12} \times 15 \times 10^{-2}}{2.303 \log_{10}\left(\frac{1.5 \times 10^{-2}}{1.4 \times 10^{-2}}\right)} = 1.21 \times 10^{-10}\text{ F}
$$

3. Since the outer cylinder is earthed, the potential of the inner cylinder equals the potential difference between the cylinders:

$$
V = \frac{Q}{C} = \frac{3.5 \times 10^{-6}}{1.2 \times 10^{-10}} = 2.89 \times 10^4\text{ V}
$$

---

### Example 4: Comparing Outer-Earthed vs. Inner-Earthed Spherical Capacitors

Suppose two concentric conducting spheres have radii $a = 10\text{ cm}$ and $b = 20\text{ cm}$. If a charge $Q = 6\ \mu\text{C}$ is given to the outer sphere while the inner sphere is earthed, find: (i) the charge on the inner surface of the outer sphere, (ii) the charge on the outer surface of the outer sphere, and (iii) the ratio of the capacitance in this configuration to the capacitance when the outer sphere is earthed.

**Idea / Strategy:** Use the charge-splitting formulas $Q' = \frac{Qa}{b}$ and $Q - Q' = \frac{(b - a)Q}{b}$, then compare $C_{\text{inner earthed}} = \frac{4\pi\varepsilon_0 b^2}{b - a}$ with $C_{\text{outer earthed}} = \frac{4\pi\varepsilon_0 ab}{b - a}$.

1. Calculate the charge on the inner surface of the outer sphere:

$$
Q' = \frac{Qa}{b} = 6\ \mu\text{C} \times \frac{10\text{ cm}}{20\text{ cm}} = 3\ \mu\text{C}
$$

2. Calculate the charge on the outer surface of the outer sphere:

$$
Q - Q' = \frac{b - a}{b}Q = \frac{20 - 10}{20} \times 6\ \mu\text{C} = 3\ \mu\text{C}
$$

3. Find the ratio of the two capacitances:

$$
\frac{C_{\text{inner earthed}}}{C_{\text{outer earthed}}} = \frac{\frac{4\pi\varepsilon_0 b^2}{b - a}}{\frac{4\pi\varepsilon_0 ab}{b - a}} = \frac{b}{a} = \frac{20}{10} = 2
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Isolated spherical conductor (vacuum) | $C = 4\pi\varepsilon_0 R$ | $R$ = sphere radius ($\text{m}$); $C$ in $\text{F}$ |
| Isolated spherical conductor (dielectric $K$) | $C = 4\pi\varepsilon_0 K R$ | $K$ = dielectric constant of surrounding medium |
| Spherical capacitor (outer sphere earthed) | $C = \frac{4\pi\varepsilon_0 ab}{b - a}$ | $a$ = inner radius, $b$ = outer radius ($\text{m}$) |
| Spherical capacitor (with dielectric $\varepsilon_{r2}$ in gap) | $C = \frac{4\pi\varepsilon_0 \varepsilon_{r2} ab}{b - a}$ | $\varepsilon_{r2}$ = relative permittivity of gap ($a < r < b$) |
| Spherical capacitor (inner sphere earthed) | $C = \frac{4\pi\varepsilon_0 b^2}{b - a}$ | Equivalent to gap capacitor in parallel with outer sphere |
| Charge split (inner sphere earthed, $Q$ on outer) | $Q' = \frac{Qa}{b}$, $Q_{\text{out}} = \frac{(b - a)Q}{b}$ | $Q'$ on inner face, $Q_{\text{out}}$ on outer face of outer sphere |
| Cylindrical capacitor (electric field in gap) | $E = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{Q/\ell}{2\pi\varepsilon_0 r}$ | $a < r < b$, $\lambda = Q/\ell$ ($\text{V/m}$) |
| Cylindrical capacitor (potential difference) | $V = \frac{Q}{2\pi\varepsilon_0 \ell}\ln\left(\frac{b}{a}\right)$ | $\ell \gg a, b$; $V$ in $\text{V}$ |
| Cylindrical capacitor (capacitance per unit length) | $\frac{C}{\ell} = \frac{2\pi\varepsilon_0}{\ln(b/a)}$ | Units: $\text{F/m}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing the two earthing configurations for a spherical capacitor**
   - **Wrong:** Using $C = \frac{4\pi\varepsilon_0 ab}{b - a}$ regardless of which sphere is earthed.
   - **Right:** $C = \frac{4\pi\varepsilon_0 ab}{b - a}$ applies *only* when the **outer** sphere is earthed. When the **inner** sphere is earthed and charge is given to the outer sphere, the outer surface also acts as an isolated spherical capacitor to infinity, giving $C = \frac{4\pi\varepsilon_0 b^2}{b - a}$.

2. **Thinking dielectrics outside the gap affect a standard spherical capacitor**
   - **Wrong:** Including $\varepsilon_{r1}$ (inside $r < a$) or $\varepsilon_{r3}$ (outside $r > b$) in the capacitance formula when the outer sphere is earthed.
   - **Right:** Because $E = 0$ for $r < a$ and $r > b$, no electric field energy is stored in those regions. Only the relative permittivity $\varepsilon_{r2}$ in the gap $a < r < b$ enters the formula: $C = \frac{4\pi\varepsilon_0 \varepsilon_{r2} ab}{b - a}$.

3. **Using $\log_{10}$ directly instead of $\ln$ in the cylindrical capacitor formula**
   - **Wrong:** Writing $C/\ell = \frac{2\pi\varepsilon_0}{\log_{10}(b/a)}$.
   - **Right:** The integration of $1/r$ gives the natural logarithm $\ln(b/a)$. If you use base-10 logarithms, you must include the conversion factor $2.303$: $\frac{C}{\ell} = \frac{2\pi\varepsilon_0}{2.303 \log_{10}(b/a)}$.

---

## Quick Check (Try It Yourself)

1. A spherical capacitor has an inner sphere of radius $a$ and an earthed outer sphere of radius $b$. What is the electric field at a distance $r = \frac{a}{2}$ from the center, and at a distance $r = 2b$ from the center?

<details>
<summary>Show Answer & Explanation</summary>

The electric field is **$E = 0$ at both locations**.

For $r < a$ (such as $r = a/2$), there is no charge enclosed inside the Gaussian sphere because the charge $+Q$ resides on the outer surface of the inner conductor. For $r > b$ (such as $r = 2b$), the enclosed charge is $+Q + (-Q) = 0$ because the induced $+Q$ on the outer surface of the outer sphere has flowed to Earth.

</details>

2. If the outer radius $b$ of an outer-earthed spherical capacitor is made infinitely large ($b \gg a$), what does the capacitance formula reduce to?

<details>
<summary>Show Answer & Explanation</summary>

It reduces to **$C = 4\pi\varepsilon_0 a$**, which is the capacitance of an isolated spherical conductor of radius $a$.

Starting from:

$$C = \frac{4\pi\varepsilon_0 ab}{b - a}$$

When $b \gg a$, we have $b - a \approx b$, so:

$$C \approx \frac{4\pi\varepsilon_0 ab}{b} = 4\pi\varepsilon_0 a$$

</details>

3. In a coaxial cylindrical capacitor of length $\ell$, inner radius $a$, and outer radius $b$, how does the capacitance per unit length change if both $a$ and $b$ are doubled?

<details>
<summary>Show Answer & Explanation</summary>

The capacitance per unit length **remains unchanged**.

The formula is:

$$\frac{C}{\ell} = \frac{2\pi\varepsilon_0}{\ln(b/a)}$$

If both $a$ and $b$ are doubled, the ratio $\frac{2b}{2a} = \frac{b}{a}$ is unchanged, so $\ln(b/a)$ and $\frac{C}{\ell}$ stay exactly the same.

</details>

