# Electric Charge and Methods of Charging

## Introduction

Have you ever pulled a wool sweater over your head on a dry winter day and heard tiny crackling sparks, or noticed a plastic comb picking up small bits of paper after you run it through dry hair? Those everyday moments are your first glimpse into **electrostatics** the branch of physics that deals with electric charges at rest and the fields or phenomena produced by stationary charges.

Understanding electric charge is the foundation for everything that follows in electricity and magnetism: from Coulomb's law and electric fields to capacitors, circuits, and electromagnetic waves. Before we calculate forces between charges, we need to know what electric charge is, what rules it obeys, and how an ordinary neutral object becomes charged.

**Prerequisites:** Basic familiarity with atomic structure (protons and electrons), SI and CGS unit conversions, and the concept of gravitational mass.

---

## What Is Electric Charge?

**Electric charge** is the property (either natural or acquired) of a material body or particle due to which it produces and experiences electrical and magnetic effects. Naturally occurring charged particles include **electrons**, **protons**, and **$\alpha$-particles**.

To measure how much charge an object carries, we treat charge as a derived physical quantity (expressed in terms of electric current and time, since current is charge per unit time).

### Units and Dimensions of Charge

- **SI Unit:** **coulomb** ($\text{C}$). In practical problems, charges are often much smaller than $1\text{ C}$, so we use subunits such as:
  - $1\text{ mC} = 10^{-3}\text{ C}$ (millicoulomb)
  - $1\text{ }\mu\text{C} = 10^{-6}\text{ C}$ (microcoulomb)
  - $1\text{ nC} = 10^{-9}\text{ C}$ (nanocoulomb)
- **CGS Unit:** **electrostatic unit** ($\text{esu}$). The conversion between SI and CGS units is:

$$
1\text{ C} = 3 \times 10^{9}\text{ esu}
$$

- **Dimensional Formula:** Since electric charge equals electric current multiplied by time ($Q = I t$), its dimensional formula is:

$$
[M^{0} L^{0} T^{1} I^{1}]
$$

---

## Fundamental Properties of Electric Charge

### 1. Scalar Nature

Imagine adding $2\text{ kg}$ and $3\text{ kg}$ of sugar you simply add the numbers without worrying about direction. Electric charge behaves the same way: **charge is a scalar quantity**. It adds algebraically (taking signs into account) and represents an excess or deficiency of electrons. For example, if a system has $+5\text{ }\mu\text{C}$ and $-2\text{ }\mu\text{C}$, the net charge is $+5\text{ }\mu\text{C} + (-2\text{ }\mu\text{C}) = +3\text{ }\mu\text{C}$.

### 2. Two Types of Charge and Mass Change

There are two types of electric charge: **positive charge** and **negative charge**.

![Diagram showing repulsion between like electric charges and attraction between opposite electric charges](assets/coulombs-law-attraction-repulsion.webp)
*Figure: Like charges repel each other with equal and opposite forces, while opposite charges attract each other along the line joining them.*

- Charging a body means transferring **electrons** from one body to another.
- A **positively charged body** has lost electrons it has a **deficiency of electrons**.
- A **negatively charged body** has gained electrons it has an **excess of electrons**.

Because every electron carries a tiny (non-zero) mass, adding electrons to a body slightly increases its mass, while removing electrons slightly decreases its mass. Therefore, for two identical bodies:

$$
\text{Mass of a negatively charged body} > \text{Mass of an identical positively charged body}
$$

In addition, charges with the **same electrical sign repel** each other, while charges with **opposite electrical signs attract** each other.

### 3. Conservation of Charge

In an **isolated system**, the **total charge** (the algebraic sum of positive and negative charges) remains constant, no matter what physical or chemical changes take place inside that system. Charge can be transferred from one body to another, or positive and negative charges can be created or neutralized in equal amounts, but the net charge of an isolated system never changes.

### 4. Quantization of Charge

When you buy eggs at a store, you can buy $1$, $2$, or $12$ eggs, but never $2.5$ eggs. Electric charge works the same way at the microscopic level: the charge on any body always exists as an **integral multiple** of a fundamental unit of electric charge. This fundamental unit is equal to the magnitude of charge on a single electron, denoted by $e$:

![Simplified schematic diagram of Millikan's oil-drop experiment apparatus](content/jee/chemistry/structure-of-atom/assets/millikan-oil-drop.webp)
*Figure: Simplified schematic of Millikan's oil-drop experiment showing the atomizer, charged parallel plates connected to a voltage source, and microscope used to observe suspended oil droplets.*

$$
e = 1.6 \times 10^{-19}\text{ C}
$$

Thus, the charge $Q$ on any body is given by:

$$
Q = \pm ne
$$

where $n$ is an integer ($n = 0, 1, 2, 3, \dots$) and $e = 1.6 \times 10^{-19}\text{ C}$. This property is called the **quantization of charge** (or atomicity of charge) and was experimentally proved by **Millikan's oil drop experiment**.

### 5. Relativistic Invariance of Charge

If a particle moves at a very high speed $v$ (comparable to the speed of light $c$), its relativistic mass increases according to $m = \frac{m_{0}}{\sqrt{1 - v^{2}/c^{2}}}$. **Electric charge, however, is relativistically invariant**: it is independent of the frame of reference. The charge on a body does not change regardless of how fast it moves.

### 6. Association of Charge with Mass

**Charge is always associated with mass.** Charge cannot exist without mass, although mass can exist without charge (a neutral object has mass but zero net charge). Consequently, particles that have zero rest mass such as a **photon** or a **neutrino** can **never** carry an electric charge.

### 7. Fields Produced by Moving and Stationary Charges

The kind of field a charge creates in the space around it depends on its state of motion:

- **Stationary charge (at rest):** Produces **only an electric field** around itself.
- **Charge in uniform motion (constant velocity):** Produces **both an electric field and a magnetic field** around itself.
- **Accelerated charge:** Emits **electromagnetic radiations** (in addition to producing electric and magnetic fields).

---

## Comparison: Electric Charge vs. Mass

Before we look at how objects are charged, let us compare electric charge with gravitational mass two fundamental properties of matter you will often contrast in physics.

| Property | Electric Charge | Mass |
| :--- | :--- | :--- |
| **Sign** | Can be positive, negative, or zero | Always a positive quantity |
| **Velocity Dependence** | Does not depend on the velocity of the body | Increases with velocity as $m = \frac{m_{0}}{\sqrt{1 - v^{2}/c^{2}}}$ |
| **Quantization** | Always quantized ($Q = \pm ne$) | Quantization is yet to be established |
| **Conservation** | Always conserved in an isolated system | Not conserved (can convert into energy and vice versa) |
| **Nature of Force** | Attractive (unlike charges) or repulsive (like charges) | Gravitational force between two masses is always attractive |

---

## Methods of Charging a Body

A neutral body can be charged by three methods: **friction**, **conduction**, and **induction**.

```mermaid
flowchart TD
    A["Methods of Charging a Neutral Body"] --> B["Friction: Rubbing two neutral bodies transfers electrons"]
    A --> C["Conduction: Direct contact with a charged conductor"]
    A --> D["Induction: Nearby charged body redistributes free electrons without contact"]
    D --> E["Method I: Using a second neutral conductor"]
    D --> F["Method II: Using grounding / earthing"]
```

### 1. Charging by Friction

When one neutral body is rubbed against another neutral body, some electrons are transferred from one body to the other. The material that holds electrons more tightly pulls electrons away from the material that holds them less tightly:

![Chart of the triboelectric series ordering materials from positive to negative charge affinity](assets/triboelectric-series.webp)
*Figure: The triboelectric series ordering common materials by their tendency to lose electrons and become positively charged or gain electrons and become negatively charged when rubbed together.*

- The body that **gains electrons** acquires a **negative charge**.
- The body that **loses electrons** acquires a **positive charge**.

Different materials have different affinities for electrons, and ordering them by their tendency to gain or lose electrons gives the **triboelectric series**.

**Classic Example (Glass Rod and Silk):** When a **glass rod** is rubbed with a **silk cloth**, silk holds electrons more tightly than glass due to their chemical properties. Some electrons leave the glass rod and transfer to the silk cloth. As a result, the glass rod develops a deficiency of electrons (**positively charged**), while the silk cloth develops an excess of electrons (**negatively charged**).

### 2. Charging by Conduction

In charging by conduction, we take a **charged conductor** $A$ and bring it into direct contact (or connect it with a conducting wire) with an **uncharged conductor** $B$.

- Charge flows from the charged body to the uncharged body until **both conductors reach the same electric potential**.
- If both conductors are **identical** and kept at a **large distance** from each other when connected, the total charge divides **equally** between them.

### 3. Charging by Induction

Conductors contain a large number of free electrons. When a positively charged body $+Q$ is brought **near** a neutral conductor (without touching it), the free electrons are attracted toward $+Q$ and accumulate on the closer surface, leaving a deficiency of electrons (positive charge) on the farther surface. This redistribution continues until the resultant force on the free electrons inside the conductor becomes zero. This phenomenon is called **induction**, and the separated charges are called **induced charges**.

![Diagram of electrostatic induction showing separated negative and positive charges on conductors near a positive charge](assets/electrostatic-induction.webp)
*Figure: Electrostatic induction: bringing a positive charge near neutral conductors attracts negative charges to the near surface and repels positive charges to the far surface, with electric field lines terminating perpendicularly on the conductor surfaces.*

A neutral conductor can be given a permanent net charge by induction in two ways:

#### Method I: Using Two Neutral Conductors

1. Take an isolated neutral conductor.
2. Bring a positively charged rod ($+Q$) near it; charges are induced on its surfaces.
3. Connect a **second neutral conductor** to the first conductor (for instance, using a conducting wire). Due to the attraction of the $+Q$ rod, free electrons move from the second (right) conductor to the first (left) conductor.
4. Disconnect the connecting wire first, and then remove the charged rod. The first conductor now has an excess of electrons (**negatively charged**), and the second conductor has a deficiency of electrons (**positively charged**).

#### Method II: Using Grounding (Earthing)

1. Take an isolated neutral conductor.
2. Bring a positively charged rod ($+Q$) near it; negative charge is induced on the near face and positive charge on the far face.
3. Connect the conductor to the earth a process called **grounding** or **earthing**. Due to the attraction of the $+Q$ rod, free electrons flow from the earth into the conductor.
4. Disconnect the grounding wire first, and then remove the charged rod. The conductor retains the extra electrons and becomes **negatively charged**.

---

## Progressive Worked Examples

### Example 1: Conservation of Charge vs. Conservation of Mass

**Question:** Charge conservation is always valid. Is the same true for mass?

**Idea / Strategy:** Compare the conservation law for electric charge in an isolated system with the behavior of mass in nuclear processes.

1. In an isolated system, the total algebraic electric charge always remains constant, regardless of the process taking place.
2. Mass, however, is **not** always conserved. In certain nuclear reactions, some mass is lost and converted into energy (and energy can likewise convert into mass).
3. Therefore, mass conservation is not universally valid in the way charge conservation is.

---

### Example 2: Attraction of a Neutral Conductor by a Nearby Charged Body

**Question:** If a charged body is placed near a neutral conductor, will it attract the conductor or repel it? What does this imply about testing whether an object is charged?

![Diagram showing a positively charged rod attracting a neutral pith ball through charge separation](assets/neutral-body-attraction-induction.webp)
*Figure: Charge separation in a neutral pith ball (A) when a positively charged rod (B) is brought nearby: induced negative charges sit closer to the rod than the repelled positive charges, producing a net attractive force (C).*

**Idea / Strategy:** Use electrostatic induction to locate the induced positive and negative charges on the neutral conductor, then compare the distances and therefore the strengths of the attractive and repulsive forces.

1. Suppose a positively charged body ($+q$) is placed to the left of a neutral conductor.
2. Due to induction, free electrons in the conductor are pulled toward the left, creating a **negative induced charge** on the left (closer) surface and an equal **positive induced charge** on the right (farther) surface.
3. The $+q$ body attracts the negative induced charge on the left surface and repels the positive induced charge on the right surface.
4. Because the negative induced charge is **closer** to $+q$ than the positive induced charge is, the **attractive force is greater than the repulsive force**.
5. Therefore, the **net force on the neutral conductor is attractive**. (The exact same logic holds if a negatively charged body is brought near: positive charge is induced on the closer face, negative on the farther face, and attraction again wins.)

**Key Conclusion:** A charged body can attract a neutral body. So if two bodies attract each other, one of them might be neutral. However, if two bodies **repel** each other, both must carry charges of the same sign. Thus, **repulsion is the sure test of electrification**.

---

### Example 3: Identifying Charges Using Attraction and Repulsion

**Question:** Five styrofoam balls $A, B, C, D$, and $E$ are tested in an experiment (note that a neutral styrofoam ball is sensitive to induction and gets attracted by a nearby charged body):
1. Ball $A$ repels $C$ and attracts $B$.
2. Ball $D$ attracts $B$ and has no effect on $E$.
3. A negatively charged rod attracts both $A$ and $E$.

Find the nature of charge ($+$, $-$, or $0$) on each ball.

**Idea / Strategy:** Start with the interactions that rule out neutrality **repulsion** proves both bodies have the same non-zero charge, and **no effect** between two bodies proves both are neutral.

1. From observation (1), $A$ **repels** $C$. Since repulsion only occurs between similarly charged bodies, $A$ and $C$ must have the **same sign of charge** (either both $+$ or both $-$).
2. From observation (3), a **negatively charged rod** attracts $A$. Since $A$ is already known to be charged, $A$ must carry the opposite sign, so **$A$ is positively charged ($+$)**. Consequently, **$C$ is also positively charged ($+$)**.
3. From observation (2), $D$ has **no effect** on $E$. Two bodies have zero electrostatic interaction only when **both are neutral**. Thus, **$D = 0$** and **$E = 0$**. (This also agrees with observation (3): the negatively charged rod attracts neutral $E$ via induction.)
4. From observation (2), neutral $D$ attracts $B$. A neutral body can only be attracted by a **charged** body, so $B$ must be charged. From observation (1), positively charged $A$ attracts $B$. Since $B$ is charged and attracted to $+$, **$B$ is negatively charged ($-$)**.

**Final Answer:** $A = +$, $B = -$, $C = +$, $D = 0$, $E = 0$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Quantization of charge** | $Q = \pm ne$ | $n$ is an integer; $e = 1.6 \times 10^{-19}\text{ C}$ |
| **Unit conversion (SI to CGS)** | $1\text{ C} = 3 \times 10^{9}\text{ esu}$ | Coulomb ($\text{C}$) in SI; $\text{esu}$ in CGS |
| **Dimensional formula of charge** | $[M^{0} L^{0} T^{1} I^{1}]$ | Derived from $Q = I t$ |
| **Relativistic mass** | $m = \frac{m_{0}}{\sqrt{1 - v^{2}/c^{2}}}$ | Mass depends on speed $v$; charge does not |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming attraction between two bodies proves both are charged.
   **Right:** A charged body attracts a neutral body by induction. Only **repulsion** is the sure test of electrification.

2. **Wrong:** Thinking a glass rod becomes positively charged when rubbed with silk because protons move onto the rod.
   **Right:** Protons are bound inside atomic nuclei and do not transfer during rubbing. The glass rod becomes positive because **electrons are removed** from it and transferred to the silk.

3. **Wrong:** Assuming a body's electric charge increases when it moves at relativistic speeds, just like its mass does.
   **Right:** Electric charge is **relativistically invariant** it remains unchanged regardless of the body's speed.

4. **Wrong:** Thinking a photon or neutrino can carry a small electric charge.
   **Right:** Charge is always associated with mass. Particles with zero rest mass (photons, neutrinos) can never carry electric charge.

---

## Quick Check (Try It Yourself)

**Question 1:** Which of the following charges is **not** possible on an isolated body?
(A) $3.2 \times 10^{-19}\text{ C}$
(B) $4.8 \times 10^{-19}\text{ C}$
(C) $2.4 \times 10^{-19}\text{ C}$
(D) $8.0 \times 10^{-19}\text{ C}$

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** (C) $2.4 \times 10^{-19}\text{ C}$

By quantization of charge, $Q = \pm ne$ where $n$ must be an integer and $e = 1.6 \times 10^{-19}\text{ C}$. Dividing each option by $1.6 \times 10^{-19}\text{ C}$:
- (A) $n = 2$ (possible)
- (B) $n = 3$ (possible)
- (C) $n = 1.5$ (not an integer, so **not possible**)
- (D) $n = 5$ (possible)

</details>

**Question 2:** Two identical metallic spheres are initially neutral. Sphere $A$ is given a charge $+Q$ and sphere $B$ is given an equal negative charge $-Q$. Compare the masses of $A$ and $B$ after charging.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Mass of sphere $B$ is greater than mass of sphere $A$ ($m_{B} > m_{A}$).

Sphere $A$ becomes positively charged by **losing electrons**, which slightly reduces its mass. Sphere $B$ becomes negatively charged by **gaining electrons**, which slightly increases its mass. Therefore, the negatively charged body has greater mass than the identical positively charged body.

</details>

**Question 3:** What fields or radiations are produced by (a) a stationary charge, (b) a uniformly moving charge, and (c) an accelerated charge?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:**
- (a) A **stationary charge** produces **only an electric field** around itself.
- (b) A **uniformly moving charge** produces **both an electric field and a magnetic field** around itself.
- (c) An **accelerated charge** emits **electromagnetic radiations** (along with electric and magnetic fields).

</details>

