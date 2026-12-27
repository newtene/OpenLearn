## Introduction

Why does placing an iron rod inside a current-carrying coil turn a weak laboratory solenoid into a powerful electromagnet capable of lifting heavy scrap metal? The secret lies in how matter responds to an external magnetic field. When you wrap copper wire around a core and switch on the current, the wire creates a baseline magnetic field but the atoms inside the core can amplify (or slightly oppose) that field, sometimes by hundreds of times.

Think of it like shouting in an empty field versus shouting inside a resonant concert hall. Your voice is the external effort (which we will call **magnetic intensity**, $H$), while the acoustic response of the hall's walls is the material's reaction (**magnetisation**, $M$). Together, your voice and the hall's response determine the total sound you hear (the **total magnetic field**, $B$).

Before diving into this lesson, you should be comfortable with:
- The magnetic field inside a long, empty solenoid, $B_0 = \mu_0 n I$, and a toroid.
- The concept of magnetic dipole moment ($m$) for a current loop.

---

## Atomic Origin of Magnetism

At the microscopic level, every atom contains electrons circulating around a nucleus. Because a moving charge constitutes an electric current, each circulating electron behaves like a tiny current-carrying loop and possesses an **orbital magnetic moment** (along with its intrinsic magnetic moment).

![Diagram of an electron orbiting a nucleus showing angular momentum and orbital magnetic moment vectors](assets/electron-orbital-magnetic-moment.webp)
*Figure: Classical model of an electron orbiting an atomic nucleus, illustrating the orbital angular momentum and the resulting orbital magnetic moment vector.*

In a bulk material, there are billions of such atomic magnetic moments. How a material behaves magnetically depends on how these tiny moments add up:
- In some materials, the individual atomic magnetic moments cancel each other out in the absence of an external field, giving zero net magnetic moment.
- In other materials, the atomic moments do not cancel completely, and in a bulk sample they add up vectorially to produce a non-zero net magnetic moment when aligned.

---

## Magnetisation Vector ($M$)

To measure how strongly a piece of material is magnetised overall, we cannot track every single atom. Instead, we define an average macroscopic quantity: the **net magnetic moment per unit volume**.

### Definition, Dimensions, and Units

The **magnetisation** $\vec{M}$ of a sample is defined as:

$$
M = \frac{m_{\text{net}}}{V}
$$

where $m_{\text{net}}$ is the net magnetic dipole moment of the sample and $V$ is its volume.

- **Nature:** $\vec{M}$ is a **vector** quantity pointing in the direction of the net magnetic moment.
- **Units:** Since magnetic moment $m = I A$ has units $\text{A}\cdot\text{m}^2$ (ampere-metre squared) and volume $V$ has units $\text{m}^3$, magnetisation has units:

$$
\text{Unit of } M = \frac{\text{A m}^2}{\text{m}^3} = \text{A m}^{-1} \text{ (or A/m)}
$$

- **Dimensions:** The dimensional formula of $M$ is $L^{-1} A$.

---

## Magnetic Field Inside a Solenoid with a Material Core

Consider a long solenoid with $n$ turns per unit length carrying a steady current $I$. When the interior of the solenoid is empty (vacuum or air), the magnetic field inside is:

![Cross-sectional diagram of a solenoid showing current directions and magnetic field lines](content/jee/physics/electromagnetic-induction/assets/solenoid-magnetic-field.webp)
*Figure: Cross-sectional view of a solenoid showing the winding currents into and out of the page and the uniform magnetic field lines concentrated inside the coil.*

$$
B_0 = \mu_0 n I
$$

where $\mu_0 = 4\pi \times 10^{-7}\text{ N A}^{-2}$ (or $\text{T m A}^{-1}$) is the permeability of free space.

Now, suppose we fill the interior of the solenoid with a material that develops a non-zero magnetisation $M$. The aligned atomic currents inside the material create an additional magnetic field $B_m$ inside the core. Therefore, the total (net) magnetic field $B$ inside the solenoid becomes greater than $B_0$ and is given by the sum of both contributions:

$$
B = B_0 + B_m
$$

Experiments and theory show that the additional field $B_m$ contributed by the material core is directly proportional to the magnetisation $M$ of the material:

$$
B_m = \mu_0 M
$$

Substituting $B_0$ and $B_m$ into the total field expression gives:

$$
B = \mu_0 n I + \mu_0 M
$$

---

## Magnetic Intensity ($H$)

Notice that the total magnetic field $B$ inside the core depends on two completely different things:
1. **External factors**, such as the current $I$ flowing through the solenoid windings and the number of turns per unit length $n$.
2. **Internal material properties**, represented by the magnetisation $M$ of the core.

To separate the external driving effort from the material's response, we define a new vector field called the **magnetic intensity** (or magnetising field), $\vec{H}$:

$$
H = \frac{B}{\mu}
$$

where $\mu$ is the magnetic permeability of the core material. For the solenoid, we can partition the total field into the external contribution ($H = nI$) and the material contribution ($M$).

### Relating $B$, $H$, and $M$

Since $B_0 = \mu_0 n I = \mu_0 H$ and $B_m = \mu_0 M$, the total magnetic field $B = B_0 + B_m$ can be written cleanly as:

![Comparison of magnetic B-field, H-field, and magnetisation M field lines for a cylindrical bar magnet](assets/b-h-m-fields-comparison.webp)
*Figure: Comparison of the magnetic field B, magnetic intensity H, and magnetisation M for a uniformly magnetised cylinder, showing how B and H differ inside the material.*

$$
B = \mu_0 (H + M)
$$

- **Units and Dimensions of $H$:** From $H = n I$ (turns per metre times amperes) or $B = \mu_0 (H + M)$, $H$ has the exact same units ($\text{A m}^{-1}$ or $\text{A/m}$) and dimensions ($L^{-1} A$) as $M$.
- **Key Distinction:** $H$ depends only on the external free currents (like $nI$ in a solenoid), **not** on the material of the core. In contrast, $M$ and $B$ depend strongly on the core material.

```mermaid
flowchart LR
    A["External Current (I, n)"] --> B["Magnetic Intensity H = nI"]
    B --> C["Material Core Response: M = chi * H"]
    B --> D["Total Magnetic Field: B = mu_0 (H + M)"]
    C --> D
```

---

## Magnetic Susceptibility ($\chi$) and Permeability ($\mu_r$, $\mu$)

How much magnetisation $M$ does a material develop when placed in a magnetic intensity $H$? That depends on the material itself.

### Magnetic Susceptibility ($\chi$)

For linear, isotropic materials (such as diamagnetic and paramagnetic substances), the magnetisation $M$ is directly proportional to the magnetic intensity $H$:

$$
M = \chi H
$$

Here, $\chi$ (chi) is called the **magnetic susceptibility**.
- **Units:** Since $M$ and $H$ both have units of $\text{A/m}$, $\chi$ is a **dimensionless** quantity.
- **Physical Meaning:** $\chi$ measures how easily a material can be magnetised in response to an external magnetising field:
  - **Diamagnetic materials:** $\chi$ is small and **negative** ($-1 \le \chi < 0$). The material weakly opposes the applied field.
  - **Paramagnetic materials:** $\chi$ is small and **positive** ($0 < \chi < \varepsilon$, where $\varepsilon$ is a small positive number). The material weakly enhances the applied field.
  - **Ferromagnetic materials:** $\chi$ is very **large and positive** ($\chi \gg 1$).

### Relative Permeability ($\mu_r$) and Absolute Permeability ($\mu$)

Let us derive the relationship between $\mu_r$, $\mu$, and $\chi$ step by step. Start from the definition of magnetic intensity:

$$
H = \frac{B}{\mu}
$$

Substitute $B = \mu_0 (H + M)$ into this equation:

$$
H = \frac{\mu_0 H + \mu_0 M}{\mu}
$$

Since the ratio $\frac{\mu}{\mu_0}$ is defined as the **relative magnetic permeability** $\mu_r$, we have $\frac{\mu_0}{\mu} = \frac{1}{\mu_r}$, so:

$$
H = \frac{H}{\mu_r} + \frac{M}{\mu_r}
$$

Multiply both sides by $\mu_r$ and rearrange:

$$
\mu_r H = H + M \implies (\mu_r - 1) H = M
$$

Comparing this with $M = \chi H$, we immediately obtain:

$$
\mu_r - 1 = \chi \implies \mu_r = 1 + \chi
$$

The relative magnetic permeability $\mu_r$ is a dimensionless quantity and is the magnetic analog of the dielectric constant in electrostatics.

Finally, the **absolute magnetic permeability** $\mu$ of the substance is:

$$
\mu = \mu_0 \mu_r = \mu_0 (1 + \chi)
$$

It has the same dimensions and units as $\mu_0$ ($\text{N A}^{-2}$ or $\text{T m A}^{-1}$). Notice that $\chi$, $\mu_r$, and $\mu$ are all interrelated only **one** of them is independent. Given any one, the other two can be determined immediately.

---

## Table 1: Magnetic Susceptibility of Some Elements at 300 K

To get a concrete feel for how weak diamagnetism and paramagnetism are at room temperature ($300\text{ K}$), look at the experimental values of $\chi$ below. Notice that for all listed elements, $|\chi|$ is tiny on the order of $10^{-9}$ to $10^{-4}$ which means $\mu_r = 1 + \chi$ is very close to $1$.

| Diamagnetic substance | $\chi$ | Paramagnetic substance | $\chi$ |
| :--- | :--- | :--- | :--- |
| Bismuth | $-1.66 \times 10^{-5}$ | Aluminium | $2.3 \times 10^{-5}$ |
| Copper | $-9.8 \times 10^{-6}$ | Calcium | $1.9 \times 10^{-5}$ |
| Diamond | $-2.2 \times 10^{-5}$ | Chromium | $2.7 \times 10^{-4}$ |
| Gold | $-3.6 \times 10^{-5}$ | Lithium | $2.1 \times 10^{-5}$ |
| Lead | $-1.7 \times 10^{-5}$ | Magnesium | $1.2 \times 10^{-5}$ |
| Mercury | $-2.9 \times 10^{-5}$ | Niobium | $2.6 \times 10^{-5}$ |
| Nitrogen (STP) | $-5.0 \times 10^{-9}$ | Oxygen (STP) | $2.1 \times 10^{-6}$ |
| Silver | $-2.6 \times 10^{-5}$ | Platinum | $2.9 \times 10^{-4}$ |
| Silicon | $-4.2 \times 10^{-6}$ | Tungsten | $6.8 \times 10^{-5}$ |

---

## Worked Examples

### Example 1: Solenoid with a High-Permeability Core

A solenoid has a core of a material with relative permeability $400$. The windings of the solenoid are insulated from the core and carry a current of $2\text{ A}$. If the number of turns is $1000\text{ per metre}$, calculate: (a) $H$, (b) $B$, (c) $M$, and (d) the magnetising current $I_M$.

**Idea / Strategy:**  
First find $H = nI$, which depends only on the winding geometry and current, not the core. Then use $B = \mu_r \mu_0 H$ to get the total field, $M = (\mu_r - 1)H$ to get the magnetisation, and equate $B = \mu_0 n (I + I_M)$ to find the extra current $I_M$ that would be needed in an empty solenoid to produce the same $B$.

**Step 1: Find the magnetic intensity $H$**

$$
H = n I = 1000\text{ m}^{-1} \times 2.0\text{ A} = 2 \times 10^3\text{ A/m}
$$

**Step 2: Find the total magnetic field $B$**

$$
B = \mu_r \mu_0 H = 400 \times (4\pi \times 10^{-7}\text{ N/A}^2) \times (2 \times 10^3\text{ A/m}) \approx 1.0\text{ T}
$$

**Step 3: Find the magnetisation $M$**

Using $B = \mu_0 (H + M)$, we solve for $M$:

$$
M = \frac{B - \mu_0 H}{\mu_0} = \frac{\mu_r \mu_0 H - \mu_0 H}{\mu_0} = (\mu_r - 1) H
$$

$$
M = (400 - 1) \times 2 \times 10^3\text{ A/m} = 399 \times 2 \times 10^3\text{ A/m} \approx 8 \times 10^5\text{ A/m}
$$

**Step 4: Find the magnetising current $I_M$**

The magnetising current $I_M$ is the additional current that would need to pass through the windings in the absence of the core to produce the same $B = 1.0\text{ T}$:

$$
B = \mu_0 n (I + I_M)
$$

Substituting $B = 1.0\text{ T}$, $\mu_0 = 4\pi \times 10^{-7}\text{ T m/A}$, $n = 1000\text{ m}^{-1}$, and $I = 2\text{ A}$:

$$
1.0 = (4\pi \times 10^{-7}) \times 1000 \times (2 + I_M)
$$

$$
2 + I_M = \frac{1.0}{4\pi \times 10^{-4}} \approx 796\text{ A} \implies I_M = 794\text{ A}
$$

---

### Example 2: Iron Bar in a Magnetising Field

A magnetising field of $1600\text{ A m}^{-1}$ produces a magnetic flux of $2.4 \times 10^{-5}\text{ Wb}$ in an iron bar of cross-sectional area $0.2\text{ cm}^2$. Calculate the permeability and susceptibility of the bar.

**Idea / Strategy:**  
Convert the cross-sectional area to $\text{m}^2$, compute the magnetic field $B = \Phi / A$, then find $\mu = B / H$ and $\chi_m = (\mu / \mu_0) - 1$.

**Step 1: Convert area and find the magnetic field $B$**

Given $\Phi = 2.4 \times 10^{-5}\text{ Wb}$ and $A = 0.2\text{ cm}^2 = 0.2 \times 10^{-4}\text{ m}^2$:

$$
B = \frac{\Phi}{A} = \frac{2.4 \times 10^{-5}\text{ Wb}}{0.2 \times 10^{-4}\text{ m}^2} = 1.2\text{ Wb/m}^2 = 1.2\text{ N A}^{-1}\text{ m}^{-1}
$$

**Step 2: Calculate the magnetic permeability $\mu$**

Given $H = 1600\text{ A m}^{-1}$:

$$
\mu = \frac{B}{H} = \frac{1.2\text{ N A}^{-1}\text{ m}^{-1}}{1600\text{ A m}^{-1}} = 7.5 \times 10^{-4}\text{ N/A}^2
$$

**Step 3: Calculate the magnetic susceptibility $\chi_m$**

From $\mu = \mu_0 (1 + \chi_m)$, we get:

$$
\chi_m = \frac{\mu}{\mu_0} - 1 = \frac{7.5 \times 10^{-4}}{4 \times 3.14 \times 10^{-7}} - 1 = 597 - 1 = 596
$$

---

### Example 3: Core of a Toroid

The core of a toroid of $3000$ turns has inner and outer radii of $11\text{ cm}$ and $12\text{ cm}$, respectively. A current of $0.7\text{ A}$ produces a magnetic field of $2.5\text{ T}$ in the core. Compute the relative permeability of the core ($\mu_0 = 4\pi \times 10^{-7}\text{ T m A}^{-1}$).

![Diagram of a circular toroidal coil wound around a ring core](assets/circular-toroidal-core.webp)
*Figure: Schematic of a circular toroidal coil showing the wire windings wrapped uniformly around a ring-shaped core.*

**Idea / Strategy:**  
For a toroid, use the mean radius $r$ to find the number of turns per unit length $n = N / (2\pi r)$, then apply $B = \mu_0 \mu_r n i_0$ to solve for $\mu_r$.

**Step 1: Find the mean radius $r$ and turns per unit length $n$**

$$
r = \frac{11\text{ cm} + 12\text{ cm}}{2} = 11.5\text{ cm} = 11.5 \times 10^{-2}\text{ m}
$$

$$
n = \frac{N}{2\pi r} = \frac{3000}{2\pi \times 11.5 \times 10^{-2}}\text{ m}^{-1}
$$

**Step 2: Solve for the relative permeability $\mu_r$**

In the presence of a core of permeability $\mu = \mu_0 \mu_r$, the magnetic field inside the toroid is:

$$
B = \mu n i_0 = \mu_0 \mu_r n i_0 \implies \mu_r = \frac{B}{\mu_0 n i_0}
$$

Substituting $B = 2.5\text{ T}$ and $i_0 = 0.7\text{ A}$:

$$
\mu_r = \frac{2.5}{(4\pi \times 10^{-7}) \times \left(\frac{3000}{2\pi \times 11.5 \times 10^{-2}}\right) \times 0.7} = \frac{2.5 \times 11.5 \times 10^{-2}}{2 \times 10^{-7} \times 3000 \times 0.7} = 684.5
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Magnetisation | $M = \frac{m_{\text{net}}}{V}$ | Net magnetic moment per unit volume; units: $\text{A m}^{-1}$, dimensions: $L^{-1} A$ |
| Empty solenoid field | $B_0 = \mu_0 n I$ | Magnetic field due to external current alone; units: $\text{T}$ ($\text{Wb/m}^2$) |
| Material core field | $B_m = \mu_0 M$ | Additional field contributed by the magnetised core; units: $\text{T}$ |
| Magnetic intensity | $H = \frac{B}{\mu}$ | External magnetising effort ($H = nI$ for solenoid); units: $\text{A m}^{-1}$ |
| Total magnetic field | $B = \mu_0 (H + M)$ | Combined field from external current and core; units: $\text{T}$ |
| Magnetic susceptibility | $\chi = \frac{M}{H}$ | Material's magnetic response to $H$; dimensionless |
| Relative permeability | $\mu_r = 1 + \chi$ | Factor by which the material scales permeability; dimensionless |
| Absolute permeability | $\mu = \mu_0 \mu_r = \mu_0 (1 + \chi)$ | Permeability of the medium; units: $\text{N A}^{-2}$ or $\text{T m A}^{-1}$ |

---

## Common Mistakes and JEE Traps

1. **Assuming $H$ changes when a core is inserted:**
   - **Wrong:** Thinking $H$ increases by a factor of $\mu_r$ when an iron core is placed inside a solenoid.
   - **Right:** For a solenoid with fixed $n$ and $I$, $H = nI$ depends **only** on the external current and winding density. Inserting a core changes $M$ and $B$, not $H$.

2. **Confusing $M = \chi H$ with $M = \mu_r H$:**
   - **Wrong:** Writing $M = \mu_r H$ when computing magnetisation.
   - **Right:** Since $\mu_r = 1 + \chi$, we have $\chi = \mu_r - 1$, so $M = (\mu_r - 1)H$. (For $\mu_r \gg 1$, $\mu_r - 1 \approx \mu_r$, which is why $399 \approx 400$ in Example 1, but for small $\mu_r$ or exact problems you must use $\mu_r - 1$.)

3. **Forgetting to convert $\text{cm}^2$ to $\text{m}^2$ in flux problems:**
   - **Wrong:** Converting $0.2\text{ cm}^2$ to $0.2 \times 10^{-2}\text{ m}^2$.
   - **Right:** $1\text{ cm} = 10^{-2}\text{ m}$, so $1\text{ cm}^2 = 10^{-4}\text{ m}^2$. Thus $0.2\text{ cm}^2 = 0.2 \times 10^{-4}\text{ m}^2$.

4. **Using inner or outer radius instead of mean radius for a toroid:**
   - **Wrong:** Taking $r = r_{\text{inner}}$ or $r = r_{\text{outer}}$ in $n = N / (2\pi r)$.
   - **Right:** Always use the mean radius $r = \frac{r_{\text{inner}} + r_{\text{outer}}}{2}$ when computing the turns per unit length $n$ of a toroid.

---

## Quick Check (Try It Yourself)

1. A long solenoid with $500\text{ turns/m}$ carries a current of $4\text{ A}$. Its core is filled with a material of relative permeability $\mu_r = 250$. Find the magnetic intensity $H$ and the magnetisation $M$ inside the core.

<details>
<summary>Show Answer & Explanation</summary>

The magnetic intensity depends only on the turns per unit length and the free current:

$$H = n I = 500 \times 4 = 2000\text{ A/m}$$

Using $\chi = \mu_r - 1 = 250 - 1 = 249$, the magnetisation is:

$$M = \chi H = 249 \times 2000 = 4.98 \times 10^5\text{ A/m}$$

</details>

2. From Table 1, Chromium has a magnetic susceptibility $\chi = 2.7 \times 10^{-4}$ at $300\text{ K}$. Is Chromium diamagnetic or paramagnetic, and what is its relative permeability $\mu_r$?

<details>
<summary>Show Answer & Explanation</summary>

Because $\chi = 2.7 \times 10^{-4}$ is small and **positive**, Chromium is **paramagnetic**.

Its relative permeability is:

$$\mu_r = 1 + \chi = 1 + 2.7 \times 10^{-4} = 1.00027$$

</details>

3. What is the SI unit and dimensional formula of magnetic intensity $H$? How do they compare with those of magnetisation $M$?

<details>
<summary>Show Answer & Explanation</summary>

Both magnetic intensity $H$ and magnetisation $M$ have the exact same SI unit, $\text{A m}^{-1}$ (or $\text{A/m}$), and the same dimensional formula, $L^{-1} A$.

</details>

