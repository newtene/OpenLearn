# Capacitor Principle and Parallel Plate Capacitor

## Introduction

Have you ever wondered how a camera flash can release a blinding burst of light in a fraction of a second, or how a heart defibrillator delivers a life-saving pulse of energy? A small battery alone cannot push out energy that fast. Instead, electronic devices use a component called a **capacitor** to store electrical charge and energy, and then release it when needed.

Think of a capacitor like an overhead water tank in a building. A thin pipe from the street supply fills the tank gradually, storing a large volume of water at a steady pressure. When you open a wide tap downstairs, the tank delivers a strong, immediate rush of water. Similarly, a capacitor accumulates electric charge on two conductors and stores electrostatic energy in the space between them.

Before diving into this lesson, you should be familiar with:
- Basic electrostatics: electric charge ($q$), electric potential ($V$), and potential difference.
- The electric field due to a uniformly charged infinite plane sheet, $E = \frac{\sigma}{2\varepsilon}$.
- The definition of capacitance of a conductor: $C = \frac{Q}{V}$, measured in farads ($\text{F}$).

---

## What Is a Capacitor?

A **capacitor** (historically also called a **condenser**) consists of two conductors separated by an insulator or a dielectric medium, carrying equal and opposite charges, on which a sufficient quantity of charge can be accommodated.

### Circuit Representation

In circuit diagrams, a fixed-value capacitor is represented by two equal, parallel straight lines perpendicular to the connecting wires, symbolizing the two conducting plates separated by an insulating gap.

---

## Principle of a Capacitor

A single isolated conductor can hold only a limited amount of charge before its electric potential rises too high and charge begins to leak into the surrounding air. The **principle of a capacitor** explains how we can dramatically increase the charge-storing capacity of a conductor without increasing its potential.

It is based on the fact that **if an identical earthed conductor is placed in the vicinity of a charged conductor, the capacitance of the charged conductor increases appreciably.**

Let us see how this works step by step.

### Step 1: Isolated Charged Plate

Consider a conducting plate $M$ given a positive charge $+Q$ such that its electric potential rises to $V$. Its initial capacitance is:

$$
C = \frac{Q}{V}
$$

### Step 2: Bringing an Identical Insulated Plate Near It

Now place another identical, uncharged conducting plate $N$ parallel and close to plate $M$. By electrostatic induction:
- A **negative charge** is induced on the inner face of $N$ (the face closer to $M$).
- An equal **positive charge** is induced on the outer face of $N$ (the face farther from $M$).

Let $V_-$ be the magnitude of the negative potential produced at $M$ by the induced negative charge on $N$, and $V_+$ be the positive potential produced at $M$ by the induced positive charge on $N$. The new net potential of plate $M$ becomes:

$$
V' = V + V_+ - V_-
$$

Because the induced negative charge on $N$ lies closer to plate $M$ than the induced positive charge, its effect is stronger ($V_- > V_+$). Therefore, $V' < V$. Since capacitance is $C = \frac{Q}{V}$, a lower potential for the same charge $Q$ means the new capacitance increases:

$$
C' = \frac{Q}{V'} = \frac{Q}{V + V_+ - V_-} > C
$$

### Step 3: Earthing the Outer Face of Plate N

Next, connect the outer face of plate $N$ to the earth (ground). The entire induced positive charge on the outer face flows away to the earth, so $V_+ = 0$, while the induced negative charge remains bound on the inner face due to attraction from $+Q$ on $M$.

The potential of plate $M$ drops even further to:

$$
V'' = V - V_-
$$

Since $V''$ is much smaller than $V'$, the capacitance increases enormously:

$$
C'' = \frac{Q}{V''} = \frac{Q}{V - V_-} \gg C' > C
$$

This is the fundamental working principle of every capacitor: an earthed nearby conductor lowers the potential of the charged conductor, allowing it to store much more charge at a given potential.

---

## Parallel Plate Capacitor: Step-by-Step Derivation

A **parallel plate capacitor** consists of two parallel metallic plates $M$ and $N$, each of area $A$, separated by a distance $d$. Plate $M$ is given a positive charge $+q$, and plate $N$ is earthed so that it holds an equal and opposite charge $-q$ on its inner face.

![Schematic of a parallel plate capacitor with plate area A, plate separation d, opposite charges +Q and -Q, and electric field E between the plates](assets/parallel-plate-capacitor.webp)
*Figure: Parallel plate capacitor geometry showing two conducting plates of area A separated by distance d, carrying opposite charges +Q and -Q with electric field E directed between them.*

Let the space between the plates be filled with a dielectric medium of dielectric constant (relative permittivity) $\varepsilon_r$, so that the absolute permittivity of the medium is $\varepsilon = \varepsilon_0 \varepsilon_r$.

The surface charge density on the inner faces of the plates is:

$$
\sigma = \frac{q}{A}
$$

### Step I: Finding the Electric Field Between the Plates

Consider any point $P$ between the two plates. Both the positively charged plate $M$ (surface charge density $+\sigma$) and the negatively charged plate $N$ (surface charge density $-\sigma$) produce electric fields at $P$ pointing in the same direction (from $M$ toward $N$).

Adding the two fields together:

$$
E = E_+ + E_- = \frac{\sigma}{2\varepsilon} + \frac{\sigma}{2\varepsilon} = \frac{\sigma}{\varepsilon} = \frac{\sigma}{\varepsilon_0 \varepsilon_r}
$$

### Step II: Finding the Potential Difference Between the Plates

Assuming the electric field $E$ between the plates is uniform over the separation distance $d$, the potential difference $V$ between the plates is:

$$
V = E d = \frac{\sigma d}{\varepsilon_0 \varepsilon_r}
$$

Substituting $\sigma = \frac{q}{A}$ gives:

$$
V = \frac{q d}{A \varepsilon_0 \varepsilon_r}
$$

### Step III: Finding the Capacitance

By definition, capacitance is the ratio of charge $q$ to potential difference $V$:

$$
C = \frac{q}{V} = \frac{q}{\left(\frac{q d}{A \varepsilon_0 \varepsilon_r}\right)} = \frac{\varepsilon_r \varepsilon_0 A}{d}
$$

When the medium between the plates is vacuum or air ($\varepsilon_r = 1$), the capacitance is:

$$
C = \frac{\varepsilon_0 A}{d}
$$

---

## What Does Capacitance Depend On?

Looking at the formula $C = \frac{\varepsilon_r \varepsilon_0 A}{d}$, the capacitance of a parallel plate capacitor depends on three geometric and material factors:

![Schematic of a parallel plate capacitor with a dielectric spacer showing plate area A, separation d, opposite plate charges, and polarized dielectric dipoles](assets/capacitor-dielectric-polarization.webp)
*Figure: Parallel plate capacitor containing a dielectric medium between plates of area A and separation d, showing how dielectric polarization opposes and weakens the internal electric field.*

| Factor | Relationship | Physical Intuition |
| :--- | :--- | :--- |
| **Plate Area ($A$)** | $C \propto A$ | Larger plates can spread out more charge at the same surface charge density $\sigma$, lowering repulsion and potential for a given $q$. |
| **Plate Separation ($d$)** | $C \propto \frac{1}{d}$ | Closer plates mean the opposite charges attract more strongly, reducing the potential difference $V = Ed$ for a fixed charge $q$. |
| **Dielectric Medium ($\varepsilon_r$)** | $C \propto \varepsilon_r$ | A dielectric medium weakens the net electric field between the plates by a factor of $\varepsilon_r$, lowering $V$ and increasing $C$. |

Notice what is **not** in the formula: $q$ and $V$. For a fixed capacitor, doubling $V$ doubles $q$, leaving the ratio $C = q/V$ unchanged.

---

## Edge Effect (Fringing of the Field)

In our derivation above, we assumed the electric field between the plates is completely uniform everywhere. In reality, near the outer boundaries (edges) of the plates, the electric field lines bulge outward and the field becomes **non-uniform**. This is called the **edge effect**.

- In the **central region** between the plates, $\vec{E}$ is uniform and perpendicular to the plates.
- At the **edges**, $\vec{E}$ is non-uniform and weaker.

However, this non-uniformity at the boundaries is **negligible** if the distance between the plates is very small compared to the length of the plates ($d \ll \text{plate length}$). Under this condition, the ideal formula $C = \frac{\varepsilon_r \varepsilon_0 A}{d}$ holds with high accuracy.

---

## Progressive Worked Examples

### Example 1: Changing the Plate Separation

**Problem:** The capacitance of a parallel plate capacitor is $10\ \mu\text{F}$ when the distance between its plates is $8\text{ cm}$. If the distance between the plates is reduced to $4\text{ cm}$, what will its new capacitance be?

**Idea / Strategy:** Plate area $A$ and the medium ($\varepsilon_0$) remain unchanged, so $C$ is inversely proportional to $d$. Compare the new capacitance $C'$ directly with the original capacitance $C$ using a ratio.

**Step 1:** Write the initial and final capacitance expressions.

$$
C = \frac{\varepsilon_0 A}{d}, \qquad C' = \frac{\varepsilon_0 A}{d'}
$$

**Step 2:** Express the new separation $d'$ in terms of $d$.

$$
d' = 4\text{ cm} = \frac{8\text{ cm}}{2} = \frac{d}{2}
$$

**Step 3:** Substitute $d' = \frac{d}{2}$ into the expression for $C'$.

$$
C' = \frac{\varepsilon_0 A}{d / 2} = 2 \left(\frac{\varepsilon_0 A}{d}\right) = 2C
$$

**Step 4:** Calculate the numerical value.

$$
C' = 2 \times 10\ \mu\text{F} = 20\ \mu\text{F}
$$

---

### Example 2: Scaling Both Area and Separation

**Problem:** The capacitance of a parallel plate capacitor is $12\ \mu\text{F}$. If the distance between its plates is reduced to half and the area of the plates is doubled, what will the capacitance of the capacitor become?

**Idea / Strategy:** Use the proportionality $C \propto \frac{A}{d}$ to set up a ratio $\frac{C'}{C}$ combining both changes at once.

**Step 1:** Identify the given initial value and the new dimensions.

$$
C = 12\ \mu\text{F}, \qquad d' = \frac{d}{2}, \qquad A' = 2A
$$

**Step 2:** Take the ratio of the new capacitance to the original capacitance.

$$
\frac{C'}{C} = \frac{\varepsilon_0 A' / d'}{\varepsilon_0 A / d} = \left(\frac{A'}{A}\right)\left(\frac{d}{d'}\right)
$$

**Step 3:** Substitute $A' = 2A$ and $d' = \frac{d}{2}$.

$$
\frac{C'}{C} = (2)(2) = 4
$$

**Step 4:** Solve for $C'$.

$$
C' = 4C = 4 \times 12\ \mu\text{F} = 48\ \mu\text{F}
$$

---

### Example 3: Small Parallel Plate Capacitor Acting as an Electric Dipole

**Problem:** Two small plates of a parallel plate capacitor carry charges $+Q$ and $-Q$ and are separated by a distance $d$. Find the magnitude of the electrostatic force on a charged particle of charge $q$ placed at a distance $\ell$ from the capacitor along the axis perpendicular to the plates, assuming $d \ll \ell$.

**Idea / Strategy:** Because the plates are small and the observation distance is very large compared to the plate separation ($d \ll \ell$), the two oppositely charged plates behave like an electric dipole of dipole moment $p = Qd$. Find the axial electric field of this dipole at distance $\ell$, then multiply by $q$.

**Step 1:** Model the capacitor plates as an electric dipole.
The two small plates have charges $+Q$ and $-Q$ separated by distance $d$, so the dipole moment is:

$$
p = Qd
$$

**Step 2:** Write the magnitude of the electric field due to this dipole at an axial distance $\ell \gg d$.

$$
|\vec{E}| = \frac{2kp}{\ell^3} = \frac{2kQd}{\ell^3}
$$

where $k = \frac{1}{4\pi\varepsilon_0}$.

**Step 3:** Compute the magnitude of the force $|\vec{F}| = |\vec{E}| q$ on the charge $q$.

$$
|\vec{F}| = \left(\frac{2kQd}{\ell^3}\right) q
$$

**Step 4:** Substitute $k = \frac{1}{4\pi\varepsilon_0}$ to express the answer in terms of $\varepsilon_0$.

$$
|\vec{F}| = \frac{2 Qd q}{4\pi\varepsilon_0 \ell^3} = \frac{Qqd}{2\pi\varepsilon_0 \ell^3}
$$

---

![Capacitor circuit symbol](assets/capacitor-circuit-symbol.webp)
*Figure: Capacitor circuit symbol.*

![Parallel plate fringing field](assets/parallel-plate-fringing-field.webp)
*Figure: Parallel plate fringing field.*

![Electric dipole field](assets/electric-dipole-field.webp)
*Figure: Electric dipole field.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Capacitance (general)** | $C = \frac{Q}{V}$ | Charge stored per unit potential difference; unit: farad ($\text{F}$) |
| **Electric field between plates** | $E = \frac{\sigma}{\varepsilon_0 \varepsilon_r} = \frac{q}{A \varepsilon_0 \varepsilon_r}$ | Uniform field in the central region; unit: $\text{N/C}$ or $\text{V/m}$ |
| **Potential difference** | $V = E d = \frac{qd}{A \varepsilon_0 \varepsilon_r}$ | Voltage across plates separated by $d$; unit: volt ($\text{V}$) |
| **Parallel plate capacitance (medium)** | $C = \frac{\varepsilon_r \varepsilon_0 A}{d}$ | Capacitance with dielectric constant $\varepsilon_r$; unit: $\text{F}$ |
| **Parallel plate capacitance (vacuum/air)** | $C = \frac{\varepsilon_0 A}{d}$ | Capacitance when $\varepsilon_r = 1$; unit: $\text{F}$ |
| **Force on $q$ far from small capacitor ($\ell \gg d$)** | $|\vec{F}| = \frac{Qqd}{2\pi\varepsilon_0 \ell^3}$ | Axial dipole force when $d \ll \ell$; unit: newton ($\text{N}$) |

---

## Common Mistakes and JEE Traps

1. **Thinking capacitance depends on charge $Q$ or voltage $V$**
   - **Wrong:** "If I double the voltage across a parallel plate capacitor, its capacitance halves because $C = Q/V$."
   - **Right:** Doubling $V$ doubles $Q$ so that $C = \frac{Q}{V}$ stays constant. Capacitance depends only on geometry ($A$, $d$) and the dielectric medium ($\varepsilon_r$).

2. **Forgetting the factor of 2 in the electric field between two plates**
   - **Wrong:** Using $E = \frac{\sigma}{2\varepsilon_0}$ (the field of a single sheet) for the field inside a parallel plate capacitor.
   - **Right:** Both the $+ \sigma$ plate and the $- \sigma$ plate contribute $\frac{\sigma}{2\varepsilon_0 \varepsilon_r}$ in the same direction, so the total field between the plates is $E = \frac{\sigma}{\varepsilon_0 \varepsilon_r}$.

3. **Applying the uniform-field formula when $d$ is not much smaller than the plate length**
   - **Wrong:** Assuming $E = \frac{\sigma}{\varepsilon_0 \varepsilon_r}$ holds everywhere even when $d$ is comparable to the plate size.
   - **Right:** Edge effects (fringing) make the field non-uniform at the boundaries; $C = \frac{\varepsilon_r \varepsilon_0 A}{d}$ is accurate only when $d \ll \text{plate length}$.

4. **Using parallel-plate field $E = \frac{\sigma}{\varepsilon_0}$ outside a small capacitor at large distance $\ell \gg d$**
   - **Wrong:** Assuming the electric field outside any capacitor is zero at all distances.
   - **Right:** For an ideal infinite plate capacitor, the exterior field is zero, but for a **small** finite capacitor at distance $\ell \gg d$, the two plates act as an electric dipole producing an axial field $|\vec{E}| = \frac{2kQd}{\ell^3}$.

---

## Quick Check (Try It Yourself)

1. A parallel plate capacitor has an air-filled capacitance of $6\ \mu\text{F}$. If the plate area is tripled and the separation between the plates is tripled, what is the new capacitance?

<details>
<summary>Show Answer & Explanation</summary>

The new capacitance remains $6\ \mu\text{F}$.

Since $C = \frac{\varepsilon_0 A}{d}$, tripling both $A$ and $d$ gives:

$$
C' = \frac{\varepsilon_0 (3A)}{3d} = \frac{\varepsilon_0 A}{d} = C = 6\ \mu\text{F}
$$

</details>

2. Why does earthing the outer face of plate $N$ increase the capacitance of plate $M$ much more than simply placing an insulated plate $N$ nearby?

<details>
<summary>Show Answer & Explanation</summary>

When plate $N$ is insulated, both induced negative and induced positive charges remain on $N$, so the net potential of $M$ is $V' = V + V_+ - V_-$. When $N$ is earthed, the induced positive charge flows to the earth ($V_+ = 0$), reducing the potential of $M$ further to $V'' = V - V_-$. Because $V'' \ll V'$, the capacitance $C'' = \frac{Q}{V''}$ is much greater than $C' = \frac{Q}{V'}$.

</details>

3. A parallel plate capacitor of plate area $A$ and separation $d$ is filled with a dielectric of dielectric constant $\varepsilon_r = 4$. If it carries charge $q$ on its plates, write the expression for the potential difference $V$ across the plates.

<details>
<summary>Show Answer & Explanation</summary>

Using $V = \frac{qd}{A \varepsilon_0 \varepsilon_r}$ with $\varepsilon_r = 4$:

$$
V = \frac{qd}{4 \varepsilon_0 A}
$$

</details>

