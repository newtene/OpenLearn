## Introduction

Calculating the electric field of a continuous charge distribution using Coulomb's law directly often requires setting up complicated three-dimensional integrals. When a charge distribution has high symmetry such as spherical or cylindrical symmetry Gauss's law turns those difficult integrals into a few lines of algebra.

Think of Gauss's law like counting water flowing out of a sprinkler inside a porous bag. No matter how large or oddly shaped the bag is, the total amount of water crossing the bag's surface per second depends only on the strength of the sprinkler inside. When the sprinkler sprays evenly in all directions and you wrap it in a concentric spherical bag, the flow rate per unit area is identical everywhere on the bag, so you can find the flow speed simply by dividing the total flow by the surface area.

Before diving into these applications, make sure you are comfortable with:
- The definition of electric flux $\Phi = \int \vec{E} \cdot d\vec{S}$.
- Gauss's law for a closed Gaussian surface:

$$
\oint \vec{E} \cdot d\vec{S} = \frac{q_{\text{in}}}{\varepsilon_0}
$$

- The relation between Coulomb's constant and permittivity of free space, $k = \frac{1}{4\pi\varepsilon_0}$.

```mermaid
flowchart TD
    A["Identify Symmetry of Charge Distribution"] --> B{"Spherical Symmetry?"}
    B -- "Yes (Shell / Solid Sphere)" --> C["Choose Concentric Spherical Gaussian Surface"]
    B -- "No (Line / Tube)" --> D["Choose Coaxial Cylindrical Gaussian Surface"]
    C --> E["Find Enclosed Charge q_in"]
    D --> E
    E --> F["Evaluate Flux: E times Symmetric Area"]
    F --> G["Solve E = q_in / (epsilon_0 times Area)"]
```

## Uniformly Charged Spherical Shell

A uniformly charged spherical shell (or hollow sphere) of radius $R$ carries a total charge $Q$ spread evenly over its outer surface. Because the charge distribution looks identical from every direction around the center, the electric field must point radially (straight outward if $Q > 0$, straight inward if $Q < 0$) and have the same magnitude at every point at a fixed distance $r$ from the center.

![Charged sphere surrounded by a concentric spherical Gaussian surface with radial electric field vectors](assets/spherical-shell-gaussian-surface.webp)
*Figure: A uniformly charged sphere surrounded by a concentric spherical Gaussian surface, showing the radial direction of the electric field perpendicular to the surface.*

To exploit this symmetry, we choose a concentric spherical Gaussian surface of radius $r$. At every point on this surface, the area vector $d\vec{S}$ points radially outward, parallel to $\vec{E}$ (for $Q > 0$).

### Electric Field Outside the Shell ($r > R$)

When $r > R$, the spherical Gaussian surface completely encloses the charged shell, so the enclosed charge is $q_{\text{in}} = Q$.

1. Write Gauss's law for the spherical Gaussian surface:

$$
\oint \vec{E} \cdot d\vec{S} = \frac{q_{\text{in}}}{\varepsilon_0}
$$

2. Since $\vec{E}$ is parallel to $d\vec{S}$ and constant in magnitude over the sphere of radius $r$, pull $E$ out of the integral:

$$
E \oint dS = E (4\pi r^2) = \frac{Q}{\varepsilon_0}
$$

3. Solve for $E_{\text{out}}$:

$$
E_{\text{out}} = \frac{Q}{4\pi \varepsilon_0 r^2} = \frac{kQ}{r^2}
$$

Outside a uniformly charged spherical shell, the electric field behaves exactly as if the entire charge $Q$ were concentrated as a point charge at the center.

### Electric Field Inside the Shell ($r < R$)

When $r < R$, the spherical Gaussian surface lies completely inside the hollow shell. Because all the charge resides on the surface at radius $R$, there is no charge inside the Gaussian surface: $q_{\text{in}} = 0$.

$$
E (4\pi r^2) = \frac{0}{\varepsilon_0} = 0
$$

$$
E_{\text{in}} = 0
$$

Inside a uniformly charged spherical shell, the electric field is zero everywhere the contributions from all parts of the charged surface cancel out completely at every interior point.

## Concentric Uniformly Charged Spherical Shells

Now consider two concentric uniformly charged spherical shells of radii $R_1$ and $R_2$ ($R_2 > R_1$) carrying total charges $Q_1$ and $Q_2$, respectively. Because both shells share the same center, the total system still has spherical symmetry. By drawing a concentric spherical Gaussian surface of radius $r$, only the shells with radius smaller than $r$ contribute to $q_{\text{in}}$.

### Region 1: Inside the Inner Shell ($r < R_1$)

A spherical Gaussian surface of radius $r < R_1$ encloses neither shell, so $q_{\text{in}} = 0$:

$$
E = 0
$$

### Region 2: Between the Two Shells ($R_1 < r < R_2$)

A spherical Gaussian surface of radius $r$ between $R_1$ and $R_2$ encloses only the inner shell of charge $Q_1$. The outer shell contributes zero field in this region.

$$
E (4\pi r^2) = \frac{Q_1}{\varepsilon_0}
$$

$$
E = \frac{Q_1}{4\pi \varepsilon_0 r^2} = \frac{kQ_1}{r^2}
$$

### Region 3: Outside Both Shells ($r > R_2$)

A spherical Gaussian surface of radius $r > R_2$ encloses both shells, so $q_{\text{in}} = Q_1 + Q_2$:

$$
E (4\pi r^2) = \frac{Q_1 + Q_2}{\varepsilon_0}
$$

$$
E = \frac{Q_1 + Q_2}{4\pi \varepsilon_0 r^2} = \frac{k(Q_1 + Q_2)}{r^2}
$$

## Uniformly Charged Thin Sphere with a Point Charge at the Center

Suppose a uniformly charged thin sphere of total charge $Q$ and radius $R$ has a point charge $q$ placed at its center $C$. We can find the force on $q$ and the electric field at an interior point $A$ ($r = CA < R$) and an exterior point $B$ ($r = CB > R$) using superposition together with the shell results.

### Force on the Point Charge $q$ at the Center

At the center $C$ of the uniformly charged hollow sphere, the electric field produced by the shell itself is zero ($E_{\text{sphere}} = 0$). Therefore, the force acting on $q$ is:

$$
F = q E_{\text{sphere}} = 0
$$

### Electric Field at Interior Point $A$ ($r = CA < R$)

At point $A$ inside the shell, the net electric field is the vector sum of the field due to the shell and the field due to the central point charge $q$. Because $A$ lies inside the hollow shell, $E_{\text{sphere}} = 0$.

$$
E_A = E_{\text{sphere}} + E_q = 0 + \frac{kq}{r^2} = \frac{kq}{r^2}
$$

The field points radially outward from $C$ if $q > 0$ (and radially inward if $q < 0$).

### Electric Field at Exterior Point $B$ ($r = CB > R$)

At point $B$ outside the shell, both the shell and the central point charge act like point charges located at $C$.

$$
\vec{E}_B = \vec{E}_{\text{sphere}} + \vec{E}_q = \frac{kQ}{r^2} \hat{r} + \frac{kq}{r^2} \hat{r} = \frac{k(Q + q)}{r^2} \hat{r}
$$

Equivalently, for any point outside, the total charge $Q + q$ can be treated as concentrated at the center $C$.

## Infinitely Long Line Charge

Consider an infinitely long straight wire with a uniform linear charge density $\lambda$ (charge per unit length, in $\text{C/m}$). Because the wire is infinitely long, shifting along the wire or rotating around it changes nothing. Therefore, the electric field must point radially away from the wire (perpendicular to it) and depend only on the perpendicular distance $r$ from the wire.

To match this cylindrical symmetry, we choose a coaxial cylindrical Gaussian surface of radius $r$ and length $\ell$. This closed cylinder has three surfaces: two flat circular end caps (surfaces 1 and 2) and one curved cylindrical wall (surface 3).

### Flux Through the End Caps and Curved Surface

- **Flat end caps (surfaces 1 and 2):** The electric field $\vec{E}$ is radial, whereas the area vectors of the flat end caps point parallel to the wire. Since $\vec{E} \perp d\vec{S}$ everywhere on the end caps, $\cos 90^\circ = 0$, so:

$$
\Phi_1 = 0, \qquad \Phi_2 = 0
$$

- **Curved wall (surface 3):** At every point on the curved wall, $\vec{E}$ is perpendicular to the wire and parallel to the outward normal $d\vec{S}$ (for $\lambda > 0$), and $E$ has the same magnitude at distance $r$. The area of the curved wall is $2\pi r \ell$.

$$
\Phi_3 = \int E \, dS = E \int dS = E (2\pi r \ell)
$$

### Applying Gauss's Law

The length $\ell$ of wire inside the cylinder carries charge $q_{\text{in}} = \lambda \ell$. Setting the total flux $\Phi_{\text{net}} = \Phi_1 + \Phi_2 + \Phi_3$ equal to $\frac{q_{\text{in}}}{\varepsilon_0}$:

$$
E (2\pi r \ell) = \frac{\lambda \ell}{\varepsilon_0}
$$

Canceling $\ell$ from both sides gives:

$$
E = \frac{\lambda}{2\pi \varepsilon_0 r} = \frac{2k\lambda}{r}
$$

Notice that the field falls off as $\frac{1}{r}$ rather than $\frac{1}{r^2}$ because the charge extends infinitely along one dimension.

## Infinitely Long Charged Tube

An infinitely long charged tube (hollow cylinder) of radius $R$ has a uniform surface charge density $\sigma$ (charge per unit area, in $\text{C/m}^2$). Like the line charge, it has cylindrical symmetry, so we again use a coaxial cylindrical Gaussian surface of radius $r$ and length $\ell$.

![Infinitely long charged cylinder enclosed by a coaxial cylindrical Gaussian surface](assets/charged-cylinder-gaussian-surface.webp)
*Figure: An infinitely long charged cylinder enclosed by a coaxial cylindrical Gaussian surface, illustrating how radial electric field lines pass through the curved wall rather than the flat end caps.*

### Electric Field Outside the Tube ($r > R$)

When $r > R$, the Gaussian cylinder encloses a length $\ell$ of the tube. The surface area of that portion of the tube is $2\pi R \ell$, so the enclosed charge is $q_{\text{in}} = \sigma (2\pi R \ell)$.

$$
\Phi_{\text{net}} = E_{\text{out}} (2\pi r \ell) = \frac{\sigma (2\pi R \ell)}{\varepsilon_0}
$$

Canceling $2\pi \ell$ from both sides:

$$
E_{\text{out}} = \frac{\sigma R}{r \varepsilon_0}
$$

### Electric Field Inside the Tube ($r < R$)

When $r < R$, the coaxial cylindrical Gaussian surface lies completely inside the hollow tube. Because all the charge is on the outer surface at radius $R$, the enclosed charge is $q_{\text{in}} = 0$.

$$
\Phi_{\text{net}} = \frac{q_{\text{in}}}{\varepsilon_0} = 0 \implies E_{\text{in}} = 0
$$

## Uniformly Charged Solid Non-Conducting Sphere

Consider a solid non-conducting sphere of radius $R$ with total charge $Q$ distributed uniformly throughout its volume. Its uniform volume charge density is:

![Uniformly charged solid sphere with concentric Gaussian surface geometry](assets/charged-solid-sphere-gaussian-surface.webp)
*Figure: A uniformly charged solid sphere with spherical Gaussian surface geometry illustrating how enclosed charge determines the electric field inside and outside the sphere.*

$$
\rho = \frac{Q}{\frac{4}{3}\pi R^3}
$$

By spherical symmetry, we draw a concentric spherical Gaussian surface of radius $r$.

### Electric Field Outside the Sphere ($r > R$)

For $r > R$, the Gaussian surface encloses the entire sphere, so $q_{\text{in}} = Q$:

$$
E_{\text{out}} (4\pi r^2) = \frac{Q}{\varepsilon_0}
$$

$$
E_{\text{out}} = \frac{Q}{4\pi \varepsilon_0 r^2} = \frac{kQ}{r^2}
$$

### Electric Field Inside the Sphere ($r < R$)

For $r < R$, only the charge contained within the smaller sphere of radius $r$ is enclosed by the Gaussian surface. The enclosed volume is $\frac{4}{3}\pi r^3$, so:

$$
q_{\text{in}} = \rho \left(\frac{4}{3}\pi r^3\right) = Q \frac{r^3}{R^3}
$$

Applying Gauss's law:

$$
E_{\text{in}} (4\pi r^2) = \frac{\rho \left(\frac{4}{3}\pi r^3\right)}{\varepsilon_0}
$$

Dividing both sides by $4\pi r^2$ gives the expression in terms of $\rho$:

$$
E_{\text{in}} = \frac{\rho r}{3\varepsilon_0}
$$

Substituting $\rho = \frac{Q}{\frac{4}{3}\pi R^3}$ and $k = \frac{1}{4\pi\varepsilon_0}$ gives the expression in terms of $Q$:

$$
E_{\text{in}} = \frac{kQr}{R^3}
$$

Inside a uniformly charged solid non-conducting sphere, the electric field grows linearly with distance $r$ from zero at the center to a maximum of $\frac{kQ}{R^2}$ at the surface $r = R$, and then decreases as $\frac{1}{r^2}$ outside.

## Worked Examples

### Example 1: Thin Charged Shell with a Central Point Charge

A uniformly charged thin spherical shell of radius $R = 0.20\text{ m}$ carries a total charge $Q = +6.0\,\mu\text{C}$. A point charge $q = -2.0\,\mu\text{C}$ is placed at its center $C$. Find:
1. The force on the point charge $q$.
2. The electric field magnitude at an interior point $A$ at $r = 0.10\text{ m}$ from $C$.
3. The electric field magnitude at an exterior point $B$ at $r = 0.40\text{ m}$ from $C$.

**Idea / Strategy:** Use superposition. Inside the shell ($r < R$), the shell produces zero electric field, so only the central charge $q$ contributes. Outside the shell ($r > R$), both the shell and $q$ act as point charges at the center $C$.

1. **Force on $q$:** The electric field at the center $C$ due to the uniformly charged shell is $E_{\text{sphere}} = 0$, so:

$$
F = q E_{\text{sphere}} = 0
$$

2. **Electric field at interior point $A$ ($r = 0.10\text{ m} < R$):** Since $E_{\text{sphere}} = 0$ inside the shell, only $q$ contributes:

$$
E_A = \frac{k |q|}{r^2} = \frac{(9 \times 10^9)(2.0 \times 10^{-6})}{(0.10)^2} = \frac{1.8 \times 10^4}{0.01} = 1.8 \times 10^6\text{ N/C}
$$

Because $q < 0$, $\vec{E}_A$ points radially inward toward $C$.

3. **Electric field at exterior point $B$ ($r = 0.40\text{ m} > R$):** The net enclosed charge is $Q + q = +6.0\,\mu\text{C} - 2.0\,\mu\text{C} = +4.0\,\mu\text{C}$:

$$
E_B = \frac{k(Q + q)}{r^2} = \frac{(9 \times 10^9)(4.0 \times 10^{-6})}{(0.40)^2} = \frac{3.6 \times 10^4}{0.16} = 2.25 \times 10^5\text{ N/C}
$$

Because $Q + q > 0$, $\vec{E}_B$ points radially outward.

### Example 2: Concentric Spherical Shells

Two concentric uniformly charged spherical shells have radii $R_1 = 0.10\text{ m}$ and $R_2 = 0.30\text{ m}$, carrying charges $Q_1 = +2.0\,\mu\text{C}$ and $Q_2 = -5.0\,\mu\text{C}$, respectively. Find the magnitude and direction of the electric field at:
1. $r = 0.05\text{ m}$
2. $r = 0.20\text{ m}$
3. $r = 0.50\text{ m}$

**Idea / Strategy:** Identify which region each distance $r$ falls into, then count only the charges enclosed within radius $r$.

1. **At $r = 0.05\text{ m}$ ($r < R_1$):** No charge is enclosed ($q_{\text{in}} = 0$), so:

$$
E = 0
$$

2. **At $r = 0.20\text{ m}$ ($R_1 < r < R_2$):** Only $Q_1 = +2.0\,\mu\text{C}$ is enclosed:

$$
E = \frac{k Q_1}{r^2} = \frac{(9 \times 10^9)(2.0 \times 10^{-6})}{(0.20)^2} = \frac{1.8 \times 10^4}{0.04} = 4.5 \times 10^5\text{ N/C}
$$

Since $Q_1 > 0$, the field points radially outward.

3. **At $r = 0.50\text{ m}$ ($r > R_2$):** Both shells are enclosed, so $q_{\text{in}} = Q_1 + Q_2 = +2.0\,\mu\text{C} - 5.0\,\mu\text{C} = -3.0\,\mu\text{C}$:

$$
E = \frac{k |Q_1 + Q_2|}{r^2} = \frac{(9 \times 10^9)(3.0 \times 10^{-6})}{(0.50)^2} = \frac{2.7 \times 10^4}{0.25} = 1.08 \times 10^5\text{ N/C}
$$

Since $Q_1 + Q_2 < 0$, the field points radially inward.

### Example 3: Charged Tube vs. Line Charge

An infinitely long hollow cylindrical tube of radius $R = 5.0\text{ cm}$ has a uniform surface charge density $\sigma = 4.0 \times 10^{-6}\text{ C/m}^2$.
1. Find the electric field at a distance $r = 2.0\text{ cm}$ from the axis.
2. Find the electric field at a distance $r = 20.0\text{ cm}$ from the axis.
3. What linear charge density $\lambda$ on an infinitely long line charge would produce the exact same electric field at $r = 20.0\text{ cm}$?

**Idea / Strategy:** Use $E_{\text{in}} = 0$ inside the tube and $E_{\text{out}} = \frac{\sigma R}{r \varepsilon_0}$ outside. Match it to the line-charge formula $E = \frac{\lambda}{2\pi \varepsilon_0 r}$.

1. **Inside the tube ($r = 2.0\text{ cm} < R$):** A coaxial Gaussian cylinder of radius $2.0\text{ cm}$ encloses zero charge, so:

$$
E = 0
$$

2. **Outside the tube ($r = 20.0\text{ cm} = 0.20\text{ m} > R = 0.05\text{ m}$):** Using $\varepsilon_0 = 8.85 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$ (or $\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$):

$$
E = \frac{\sigma R}{r \varepsilon_0} = \frac{(4.0 \times 10^{-6})(0.050)}{(0.20)(8.85 \times 10^{-12})} \approx 1.13 \times 10^5\text{ N/C}
$$

3. **Equivalent line charge density $\lambda$:** Equating the two external field expressions:

$$
\frac{\lambda}{2\pi \varepsilon_0 r} = \frac{\sigma R}{r \varepsilon_0} \implies \lambda = 2\pi R \sigma
$$

$$
\lambda = 2\pi (0.050)(4.0 \times 10^{-6}) = 4.0\pi \times 10^{-7} \approx 1.26 \times 10^{-6}\text{ C/m}
$$

Notice that $2\pi R \sigma$ is simply the charge per unit length of the tube.

### Example 4: Uniformly Charged Solid Non-Conducting Sphere

A solid non-conducting sphere of radius $R$ carries a total charge $Q$ distributed uniformly throughout its volume.
1. Find the ratio of the electric field at $r_1 = \frac{R}{2}$ to the electric field at $r_2 = 2R$.
2. Find the distance $r < R$ inside the sphere where the electric field has the same magnitude as at $r_2 = 2R$.

**Idea / Strategy:** Apply $E_{\text{in}} = \frac{kQr}{R^3}$ for points inside ($r < R$) and $E_{\text{out}} = \frac{kQ}{r^2}$ for points outside ($r > R$).

1. **Ratio $\frac{E_1}{E_2}$:**

At $r_1 = \frac{R}{2} < R$:

$$
E_1 = \frac{kQ (R/2)}{R^3} = \frac{kQ}{2R^2}
$$

At $r_2 = 2R > R$:

$$
E_2 = \frac{kQ}{(2R)^2} = \frac{kQ}{4R^2}
$$

Dividing $E_1$ by $E_2$:

$$
\frac{E_1}{E_2} = \frac{kQ / (2R^2)}{kQ / (4R^2)} = 2
$$

2. **Interior point matching $E_2$:** Set $E_{\text{in}}(r) = E_2$:

$$
\frac{kQr}{R^3} = \frac{kQ}{4R^2}
$$

Canceling $kQ$ and multiplying by $R^3$:

$$
r = \frac{R}{4}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Shell ($r > R$) | $E = \frac{kQ}{r^2} = \frac{Q}{4\pi\varepsilon_0 r^2}$ | Field outside spherical shell ($\text{N/C}$) |
| Shell ($r < R$) | $E = 0$ | Field inside spherical shell ($\text{N/C}$) |
| Concentric shells ($R_1 < r < R_2$) | $E = \frac{kQ_1}{r^2}$ | Field between shells of charges $Q_1, Q_2$ ($\text{N/C}$) |
| Concentric shells ($r > R_2$) | $E = \frac{k(Q_1 + Q_2)}{r^2}$ | Field outside both shells ($\text{N/C}$) |
| Infinite line charge | $E = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{2k\lambda}{r}$ | Radial field at distance $r$, $\lambda$ in $\text{C/m}$ ($\text{N/C}$) |
| Infinite charged tube ($r > R$) | $E = \frac{\sigma R}{r\varepsilon_0}$ | Field outside tube of radius $R$, $\sigma$ in $\text{C/m}^2$ ($\text{N/C}$) |
| Infinite charged tube ($r < R$) | $E = 0$ | Field inside hollow charged tube ($\text{N/C}$) |
| Solid non-conducting sphere ($r > R$) | $E = \frac{kQ}{r^2}$ | Field outside solid sphere ($\text{N/C}$) |
| Solid non-conducting sphere ($r < R$) | $E = \frac{kQr}{R^3} = \frac{\rho r}{3\varepsilon_0}$ | Field inside solid sphere, $\rho$ in $\text{C/m}^3$ ($\text{N/C}$) |

## Common Mistakes and JEE Traps

- **Confusing solid spheres with hollow shells inside ($r < R$):**
  - *Wrong:* Assuming $E_{\text{in}} = 0$ for every sphere.
  - *Right:* $E_{\text{in}} = 0$ applies to a **spherical shell** (or a conducting sphere, where charge sits on the surface). For a **uniformly charged solid non-conducting sphere**, charge fills the interior, so $E_{\text{in}} = \frac{kQr}{R^3} = \frac{\rho r}{3\varepsilon_0} \propto r$.

- **Using $kQ/r^2$ for an infinite line charge or tube:**
  - *Wrong:* Applying $E \propto \frac{1}{r^2}$ to cylindrical symmetry.
  - *Right:* Cylindrical Gaussian surfaces have curved area $2\pi r \ell$, so $E$ falls off as $\frac{1}{r}$: $E = \frac{2k\lambda}{r}$ for a line charge and $E = \frac{\sigma R}{r\varepsilon_0}$ outside a charged tube.

- **Forgetting that $\vec{E}$ on a Gaussian surface depends on all charges, even when $\Phi = 0$:**
  - *Wrong:* Thinking that if $q_{\text{in}} = 0$ (so $\Phi_{\text{net}} = 0$), then $E = 0$ everywhere on the surface or thinking a shell blocks an interior point charge's field outside.
  - *Right:* $\Phi = 0$ only implies $E = 0$ everywhere if symmetry forces $E$ to be constant over the Gaussian surface. When a point charge $q$ is at the center of a shell of charge $Q$, the field at an interior point $A$ is $E_A = \frac{kq}{r^2} \neq 0$, and outside it is $\frac{k(Q+q)}{r^2}$.

## Quick Check (Try It Yourself)

1. Two concentric uniformly charged spherical shells of radii $R_1$ and $R_2$ ($R_2 > R_1$) carry charges $+Q$ and $-Q$, respectively. Write the electric field magnitude $E$ in all three regions: $r < R_1$, $R_1 < r < R_2$, and $r > R_2$.

<details>
<summary>Show Answer & Explanation</summary>

- For $r < R_1$: $q_{\text{in}} = 0$, so $E = 0$.
- For $R_1 < r < R_2$: $q_{\text{in}} = +Q$, so:

$$
E = \frac{kQ}{r^2}
$$

- For $r > R_2$: $q_{\text{in}} = +Q + (-Q) = 0$, so $E = 0$.

</details>

2. An infinitely long charged tube of radius $R$ has uniform surface charge density $\sigma$. What is the electric field at $r = \frac{R}{2}$ and at $r = 3R$?

<details>
<summary>Show Answer & Explanation</summary>

- At $r = \frac{R}{2} < R$ (inside the tube): $q_{\text{in}} = 0$, so $E = 0$.
- At $r = 3R > R$ (outside the tube):

$$
E = \frac{\sigma R}{r \varepsilon_0} = \frac{\sigma R}{(3R) \varepsilon_0} = \frac{\sigma}{3\varepsilon_0}
$$

</details>

3. For a uniformly charged solid non-conducting sphere of radius $R$ and volume charge density $\rho$, at what distance $r < R$ from the center is the electric field equal to half of its value at the surface ($r = R$)?

<details>
<summary>Show Answer & Explanation</summary>

Inside the sphere, $E_{\text{in}} = \frac{\rho r}{3\varepsilon_0}$, which is directly proportional to $r$. At the surface ($r = R$), $E_{\text{surface}} = \frac{\rho R}{3\varepsilon_0}$. Setting $E_{\text{in}} = \frac{1}{2} E_{\text{surface}}$:

$$
\frac{\rho r}{3\varepsilon_0} = \frac{1}{2} \left(\frac{\rho R}{3\varepsilon_0}\right) \implies r = \frac{R}{2}
$$

</details>

