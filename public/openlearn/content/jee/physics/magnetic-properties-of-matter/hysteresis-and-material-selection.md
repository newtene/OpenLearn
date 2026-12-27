## Introduction

Have you ever wondered why a steel paperclip stays slightly magnetized after touching a fridge magnet, whereas the iron core inside an electric bell or a power transformer needs to snap on and off thousands of times a second without staying permanently magnetized? The answer lies in **magnetic hysteresis** the tendency of a ferromagnetic material to "remember" its magnetic history.

Think of bending a stiff wire versus squeezing a soft sponge. A soft sponge springs back almost immediately when you let go, losing very little energy. A stiff metal strip resists bending, retains a permanent bend after you release it, and heats up if you flex it back and forth repeatedly. Ferromagnetic materials behave the same way when an external magnetising field is turned up, reversed, and cycled. Understanding the **hysteresis loop** lets engineers choose the right material for permanent magnets, electromagnets, and transformer cores.

**Prerequisites:** You should be familiar with **magnetisation** ($M$ or intensity of magnetisation $I$, net magnetic moment per unit volume in $\text{A m}^{-1}$), **magnetic intensity** ($H$, the external magnetising field in $\text{A m}^{-1}$), **magnetic induction** ($B = \mu H = \mu_0(H + M)$ in $\text{T}$), **magnetic susceptibility** ($\chi$), and **relative permeability** ($\mu_r = 1 + \chi$), as well as the domain picture of ferromagnetic materials.

---

## What Is Magnetic Hysteresis?

When an unmagnetised ferromagnetic specimen is placed inside a magnetising field $H$ whose strength and direction can be varied, its intensity of magnetisation $I$ increases as $H$ increases. However, if you reduce $H$ back to zero, the magnetisation $I$ does **not** return to zero. It only drops to zero when you apply a magnetising field in the *reverse* direction.

In other words, $I$ does not immediately follow $H$ back to zero it lags behind.

> **Hysteresis:** The lag of intensity of magnetisation ($I$) behind the magnetising field ($H$) during the process of magnetisation and demagnetisation of a ferromagnetic material is called **hysteresis**.

### Tracing the Hysteresis Loop ($I$-$H$ Curve $ABCDEFA$)

Suppose we start with a completely unmagnetised ferromagnetic specimen ($I = 0$ at $H = 0$, corresponding to the origin $O$) and take it through one complete cycle of magnetisation and demagnetisation.

![Ferromagnetic hysteresis loop starting from an unmagnetised state](assets/hysteresis-loop-unmagnetised.webp)
*Figure: Hysteresis curve plotting core magnetisation against the external magnetising field, tracing initial magnetisation from the unmagnetised state (0) to saturation (1, 4), residual magnetisation at zero field (2, 5), and the reverse coercive field (3, 6).*

### 1. Initial Magnetisation to Saturation ($OA$)

As the magnetising field $H$ is gradually increased from $0$ in the positive direction, the intensity of magnetisation $I$ increases along the curve $OA$. At point $A$, corresponding to $H = H_0$, $I$ reaches its maximum possible value. Increasing $H$ beyond $H_0$ produces no further increase in $I$: the specimen has reached **magnetic saturation** (all magnetic domains are aligned with the external field).

### 2. Retentivity, Residual Magnetism, or Remanence ($OB$)

Now slowly decrease the magnetising field $H$ from $H_0$ back to $0$. Instead of retracing the original path $AO$, the intensity of magnetisation decreases along a higher curve $AB$. At point $B$, $H = 0$, yet the specimen still retains a finite magnetisation equal to $OB$.

> **Retentivity (Residual Magnetism / Remanence):** The value of the intensity of magnetisation ($I$) of a material when the magnetising field ($H$) is reduced to zero is called the **retentivity** of the material. On the $I$-$H$ curve, it is represented by the intercept $OB$.

### 3. Coercivity ($OC$)

To wipe out this residual magnetism and bring $I$ back to zero, we must apply a magnetising field in the **reverse** (negative) direction. As the reverse field increases, $I$ decreases along $BC$ until it becomes zero at point $C$. The magnitude of this reverse magnetising field is $OC$.

> **Coercivity:** The value of the reverse magnetising field ($H$) required to reduce the residual magnetism of a material to zero is called the **coercivity** of the material. On the $I$-$H$ curve, it is represented by the intercept $OC$.

### 4. Reverse Saturation ($CD$) and Cyclic Retracing ($DEFA$)

If the reverse magnetising field is increased further, the specimen magnetises in the opposite direction along $CD$ until it reaches **reverse saturation** at point $D$ (corresponding to $-H_0$), which is symmetrical to point $A$.

Now reduce the reverse field from $-H_0$ back to $0$: the magnetisation follows $DE$, leaving a negative residual magnetisation $OE$ at $H = 0$. Finally, increasing $H$ again in the original positive direction brings $I$ to zero at $F$ (where $OF = OC$) and back to positive saturation at $A$ along $EFA$.

If the magnetising field is repeatedly cycled between $+H_0$ and $-H_0$, the closed curve **$ABCDEFA$** is retraced indefinitely. This closed curve is the **hysteresis loop**.

---

## Hysteresis Loss: Energy Dissipated as Heat

Every time a ferromagnetic core is taken around a complete magnetisation cycle, domains must realign against internal resistance, which absorbs energy from the magnetising source and dissipates it as **heat**.

- **On an $I$-$H$ loop:** The area enclosed by the $I$-$H$ hysteresis loop ($ABCDEFA$) is **proportional** to the net energy absorbed per unit volume by the specimen during one complete cycle of magnetisation and demagnetisation.
- **On a $B$-$H$ loop:** When the hysteresis loop is plotted between magnetic induction ($B$) and magnetising field ($H$), the area of the $B$-$H$ loop is **numerically equal** to the work done per unit volume (or energy absorbed per unit volume) in taking the specimen over one complete cycle:

$$
E_{\text{cycle, per unit volume}} = \oint H \, dB = \text{Area of } B\text{-}H \text{ loop}
$$

For a specimen of volume $V$ undergoing $N$ cycles (or operating at frequency $f$ cycles per second), the total energy dissipated as heat is:

$$
E_{\text{total}} = (\text{Area of } B\text{-}H \text{ loop}) \times V \times N
$$

---

## Comparing Soft Iron and Steel

The shape of a material's hysteresis loop is a fingerprint of its magnetic personality. Comparing **soft iron** and **steel** reveals why they are used for completely different jobs:

![Comparison of hysteresis loops for magnetically soft and hard materials](assets/hysteresis-soft-vs-hard.webp)
*Figure: Comparison of hysteresis loops for a magnetically soft material (a) with a narrow loop and low energy loss versus a magnetically hard material (b) with a wide loop, high coercivity, and large hysteresis loss.*

- **Soft iron** has a **tall, narrow** hysteresis loop. It reaches saturation at a relatively small $H$ (high susceptibility and permeability at low $H$), retains a large magnetisation at $H = 0$ (high retentivity), loses its magnetism easily with a small reverse field (low coercivity), and encloses a very small area (low hysteresis loss).
- **Steel** has a **wide, shorter** hysteresis loop. It encloses a much larger area (high hysteresis loss), has slightly lower retentivity than soft iron, and requires a much larger reverse field to demagnetise (much higher coercivity).

| Property | Soft Iron | Steel |
| :--- | :--- | :--- |
| **Shape of hysteresis loop** | Narrow | Wide |
| **Area of loop (hysteresis loss per unit volume)** | Much smaller (low heat loss) | Much larger (high heat loss) |
| **Susceptibility / permeability at low $H$** | Higher (saturates at much lower $H$) | Lower (requires larger $H$) |
| **Retentivity** | Higher ($OB_{\text{soft iron}} > OB_{\text{steel}}$) | High, but slightly lower than soft iron |
| **Coercivity** | Much lower (easy to demagnetise) | Much higher (hard to demagnetise) |

---

## Selection of Magnetic Materials

From the hysteresis loop, we can match each engineering application to the exact magnetic properties it demands.

```mermaid
flowchart TD
    A["Ferromagnetic Core Selection"] --> B["Permanent Magnets"]
    A --> C["Electromagnets"]
    A --> D["Transformer Cores & Telephone Diaphragms"]
    B --> B1["Need: High retentivity + High coercivity<br/>Hysteresis loss immaterial<br/>Choice: Steel"]
    C --> C1["Need: High permeability at low H + Low retentivity<br/>Choice: Soft iron"]
    D --> D1["Need: Low hysteresis loss + High permeability + High specific resistance<br/>Choice: Soft iron, Permalloys, Mumetals"]
```

### 1. Permanent Magnets

A permanent magnet must produce a strong magnetic field on its own and **keep** that magnetism permanently, even when exposed to stray external magnetic fields, mechanical shocks, or temperature changes.

- **Required properties:** **High retentivity** (so the magnet is strong) and **high coercivity** (so its magnetisation is not easily wiped out).
- **Hysteresis loss:** **Immaterial**, because a permanent magnet is not subjected to repeated cycles of magnetisation and demagnetisation.
- **Material choice:** **Steel** (as well as hard ferromagnetic alloys such as Alnico). Even though soft iron has slightly higher retentivity than steel, soft iron's very low coercivity makes it far too easy to demagnetise.

### 2. Electromagnets

An electromagnet must become strongly magnetised when current flows and lose its magnetism as soon as the current is switched off.

- **Required properties:** **High permeability** (or high susceptibility), especially at low magnetising fields, and **low retentivity** (so it does not stay magnetised when turned off).
- **Material choice:** **Soft iron**.

### 3. Transformer Cores and Telephone Diaphragms

In transformers and telephone ear-pieces, the core goes through complete cycles of magnetisation and demagnetisation continuously.

- **Required properties:**
  1. **Low hysteresis loss** to minimise energy dissipation and heating (excessive heating can damage the insulation of the windings).
  2. **High permeability** to obtain a large magnetic flux density $B$ even at a low magnetising field $H$.
  3. **High specific resistance (resistivity)** to reduce **eddy current losses**.
- **Material choice:** **Soft iron**, and specialised alloys developed for this purpose such as **permalloys** and **mumetals**.

---

## Electromagnets: Construction and Working

An **electromagnet** is a temporary magnet created by placing a **soft-iron rod** inside a current-carrying solenoid.

![Diagram of an electromagnet with wire windings around an iron core and magnetic field lines](assets/electromagnet-iron-core.webp)
*Figure: Schematic of an electromagnet showing current-carrying windings around a ferromagnetic core (C) that concentrates magnetic field lines (B) along the core circuit, with leakage flux (BL) and fringing fields (BF) at the air gaps (G).*

- **Construction:** A large number of turns of insulated copper wire are wound closely over a straight soft-iron rod or a **horseshoe-shaped** soft-iron rod.
- **Field amplification:** When current passes through the solenoid, the soft-iron core concentrates the magnetic field lines and increases the magnetism of the solenoid **hundreds of times** (since $\mu_r \gg 1$ for soft iron).
- **Temporary magnetism:** Because soft iron has low coercivity and behaves as a soft ferromagnet, switching off the current causes the magnetisation to drop away rapidly, making the electromagnet a controllable temporary magnet.

---

## Worked Examples

### Example 1: Permeability and Susceptibility of an Iron Bar (Easy)

**Problem:** A magnetising field of $1600\text{ A m}^{-1}$ produces a magnetic flux of $2.4 \times 10^{-5}\text{ Wb}$ in an iron bar of cross-sectional area $0.2\text{ cm}^2$. Calculate the permeability and susceptibility of the bar.

**Idea / Strategy:** First find the magnetic induction $B$ from the magnetic flux $\Phi$ and area $A$ using $B = \Phi / A$. Then compute the permeability $\mu = B / H$, and finally extract the susceptibility $\chi_m$ from $\mu = \mu_0(1 + \chi_m)$.

**Solution:**

1. Convert the cross-sectional area to SI units and find $B$:

$$
A = 0.2\text{ cm}^2 = 0.2 \times 10^{-4}\text{ m}^2
$$

$$
B = \frac{\Phi}{A} = \frac{2.4 \times 10^{-5}\text{ Wb}}{0.2 \times 10^{-4}\text{ m}^2} = 1.2\text{ Wb m}^{-2} = 1.2\text{ N A}^{-1}\text{ m}^{-1}
$$

2. Calculate the magnetic permeability $\mu$ using $H = 1600\text{ A m}^{-1}$:

$$
\mu = \frac{B}{H} = \frac{1.2\text{ N A}^{-1}\text{ m}^{-1}}{1600\text{ A m}^{-1}} = 7.5 \times 10^{-4}\text{ N A}^{-2}
$$

3. Find the magnetic susceptibility $\chi_m$ using $\mu_0 = 4\pi \times 10^{-7}\text{ N A}^{-2}$:

$$
\mu = \mu_0(1 + \chi_m) \implies \chi_m = \frac{\mu}{\mu_0} - 1
$$

$$
\chi_m = \frac{7.5 \times 10^{-4}}{4 \times 3.14 \times 10^{-7}} - 1 \approx 597 - 1 = 596
$$

**Answer:** $\mu = 7.5 \times 10^{-4}\text{ N A}^{-2}$ and $\chi_m = 596$.

---

### Example 2: Solenoid with a Ferromagnetic Core (Medium)

**Problem:** A solenoid has a core of a material with relative permeability $400$. The windings of the solenoid are insulated from the core and carry a current of $2\text{ A}$. If the number of turns is $1000$ per metre, calculate: (a) $H$, (b) $M$, (c) $B$, and (d) the magnetising current $I_M$.

**Idea / Strategy:** The magnetic intensity $H = nI$ depends only on the external current and winding density, not on the core. The core then amplifies the field to $B = \mu_r \mu_0 H$ and contributes magnetisation $M = (\mu_r - 1)H$. Finally, $I_M$ is the additional current needed in an air-core solenoid to match the same $B$.

**Solution:**

1. **Magnetic intensity $H$:**

$$
H = nI = 1000\text{ m}^{-1} \times 2.0\text{ A} = 2 \times 10^3\text{ A m}^{-1}
$$

2. **Magnetic induction $B$:**

$$
B = \mu_r \mu_0 H = 400 \times (4\pi \times 10^{-7}\text{ N A}^{-2}) \times (2 \times 10^3\text{ A m}^{-1}) \approx 1.0\text{ T}
$$

3. **Magnetisation $M$:**

$$
M = \frac{B - \mu_0 H}{\mu_0} = \frac{\mu_r \mu_0 H - \mu_0 H}{\mu_0} = (\mu_r - 1)H
$$

$$
M = (400 - 1) \times 2 \times 10^3 = 399 \times 2 \times 10^3 \approx 8 \times 10^5\text{ A m}^{-1}
$$

4. **Magnetising current $I_M$:** Without the core, a total current $(I + I_M)$ would be needed to produce the same field $B$:

$$
B = \mu_0 n (I + I_M) \implies 1.0 = (4\pi \times 10^{-7})(1000)(2 + I_M)
$$

$$
2 + I_M \approx 796 \implies I_M = 794\text{ A}
$$

**Answer:** (a) $2 \times 10^3\text{ A m}^{-1}$, (b) $8 \times 10^5\text{ A m}^{-1}$, (c) $1.0\text{ T}$, (d) $794\text{ A}$.

---

### Example 3: Relative Permeability of a Toroid Core (Medium)

**Problem:** The core of a toroid of $3000$ turns has inner and outer radii of $11\text{ cm}$ and $12\text{ cm}$ respectively. A current of $0.7\text{ A}$ produces a magnetic field of $2.5\text{ T}$ in the core. Compute the relative permeability of the core. ($\mu_0 = 4\pi \times 10^{-7}\text{ T m A}^{-1}$)

![Toroidal inductor showing confined circumferential magnetic field inside the core](assets/toroid-magnetic-field.webp)
*Figure: Diagram of a toroidal coil illustrating the current windings and the resulting magnetic field B confined along the circumferential path inside the toroid core.*

**Idea / Strategy:** Use the mean radius $r$ of the toroid to compute the turn density $n = N / (2\pi r)$, then apply $B = \mu_0 \mu_r n i_0$ to solve for $\mu_r$.

**Solution:**

1. Find the mean radius $r$ of the toroid:

$$
r = \frac{11 + 12}{2} = 11.5\text{ cm} = 11.5 \times 10^{-2}\text{ m}
$$

2. Express the number of turns per unit length $n$:

$$
n = \frac{N}{2\pi r} = \frac{3000}{2\pi \times 11.5 \times 10^{-2}}\text{ m}^{-1}
$$

3. Solve for $\mu_r$ from $B = \mu_0 \mu_r n i_0$:

$$
\mu_r = \frac{B}{\mu_0 n i_0} = \frac{2.5}{(4\pi \times 10^{-7}) \times \left(\frac{3000}{2\pi \times 11.5 \times 10^{-2}}\right) \times 0.7}
$$

$$
\mu_r = \frac{2.5 \times 11.5 \times 10^{-2}}{2 \times 10^{-7} \times 3000 \times 0.7} = 684.5
$$

**Answer:** $\mu_r = 684.5$.

---

### Example 4: Hysteresis Loss and Material Selection for a Transformer Core (JEE Level)

**Problem:** Two ferromagnetic specimens $X$ and $Y$ have $B$-$H$ hysteresis loops of areas $40\text{ J m}^{-3}$ and $600\text{ J m}^{-3}$ respectively. Specimen $X$ is soft iron (low coercivity, high permeability at low $H$, high retentivity) and specimen $Y$ is steel (high coercivity, slightly lower retentivity).
(a) Which specimen is suitable for a transformer core and which for a permanent magnet?
(b) If a transformer core of volume $5 \times 10^{-3}\text{ m}^3$ is made of specimen $X$ and undergoes $50$ cycles per second, calculate the hysteresis energy lost as heat in $10$ seconds.

**Idea / Strategy:** Match each application to its required hysteresis characteristics (low loop area for cyclic devices; high coercivity and retentivity for permanent magnets). Then use the fact that the area of a $B$-$H$ loop equals the energy absorbed per unit volume per cycle.

**Solution:**

1. **Material selection:**
   - **Transformer core $\rightarrow$ Specimen $X$ (soft iron):** A transformer core undergoes continuous cyclic magnetisation, so it needs **low hysteresis loss** (small loop area of $40\text{ J m}^{-3}$) to prevent overheating and **high permeability** at low $H$.
   - **Permanent magnet $\rightarrow$ Specimen $Y$ (steel):** A permanent magnet is never put through cyclic magnetisation, so hysteresis loss is immaterial. It needs **high retentivity** and **high coercivity** so that stray fields, mechanical shocks, or temperature changes do not demagnetise it.

2. **Hysteresis heat loss calculation:**
   - Energy lost per unit volume per cycle $= \text{Area of } B\text{-}H \text{ loop} = 40\text{ J m}^{-3}$.
   - Total number of cycles in $t = 10\text{ s}$ at $f = 50\text{ cycles s}^{-1}$:

$$
N = f \times t = 50 \times 10 = 500\text{ cycles}
$$

   - Total energy dissipated as heat in volume $V = 5 \times 10^{-3}\text{ m}^3$:

$$
E_{\text{total}} = (\text{Area of } B\text{-}H \text{ loop}) \times V \times N = 40 \times (5 \times 10^{-3}) \times 500 = 100\text{ J}
$$

**Answer:** (a) $X$ for the transformer core, $Y$ for the permanent magnet; (b) $100\text{ J}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Magnetic intensity** | $H = nI$ | External magnetising field inside a solenoid ($\text{A m}^{-1}$); independent of core |
| **Magnetic induction** | $B = \mu H = \mu_0(H + M)$ | Total magnetic field inside material ($\text{T}$ or $\text{Wb m}^{-2}$) |
| **Permeability and susceptibility** | $\mu = \mu_0 \mu_r = \mu_0(1 + \chi)$ | $\mu_r$ and $\chi$ are dimensionless; $\mu$ in $\text{N A}^{-2}$ |
| **Hysteresis loss ($B$-$H$ loop)** | $E_{\text{unit vol, cycle}} = \text{Area of } B\text{-}H \text{ loop}$ | Work done / energy dissipated as heat per unit volume per cycle ($\text{J m}^{-3}$) |
| **Total hysteresis heat loss** | $E = (\text{Area of } B\text{-}H \text{ loop}) \times V \times N$ | Total energy lost in volume $V$ over $N$ cycles ($\text{J}$) |

---

## Common Mistakes and JEE Traps

1. **Trap: Choosing soft iron for permanent magnets because it has higher retentivity than steel.**
   - **Wrong:** "Soft iron has greater retentivity than steel, so it makes a stronger permanent magnet."
   - **Right:** Soft iron's slightly higher retentivity is outweighed by its **much lower coercivity**, which allows stray fields, mechanical shocks, or temperature changes to demagnetise it easily. **Steel** is used for permanent magnets because it combines high retentivity with **high coercivity**.

2. **Trap: Assuming hysteresis loss matters for permanent magnets.**
   - **Wrong:** "A permanent magnet should have a narrow hysteresis loop to avoid energy loss."
   - **Right:** Hysteresis loss is **immaterial** for a permanent magnet because it is never subjected to repeated cycles of magnetisation and demagnetisation.

3. **Trap: Confusing retentivity and coercivity on the $I$-$H$ loop.**
   - **Wrong:** Reading the horizontal intercept ($OC$) as retentivity and the vertical intercept ($OB$) as coercivity.
   - **Right:** **Retentivity** ($OB$) is the *vertical* intercept on the $I$-axis (residual magnetisation when $H = 0$). **Coercivity** ($OC$) is the *horizontal* intercept on the negative $H$-axis (reverse magnetising field required to make $I = 0$).

4. **Trap: Forgetting specific resistance in transformer cores.**
   - **Wrong:** Thinking low hysteresis loss and high permeability are the only requirements for a transformer core.
   - **Right:** A transformer core also needs **high specific resistance** to reduce **eddy current losses** (which is why alloys like permalloys and mumetals are used).

---

## Quick Check (Try It Yourself)

1. **Retentivity vs. Coercivity:** On an $I$-$H$ hysteresis loop $ABCDEFA$, what do the intercepts $OB$ and $OC$ represent, and which one determines how resistant a magnet is to being demagnetised by stray fields?

<details>
<summary>Show Answer & Explanation</summary>

$OB$ represents **retentivity** (residual magnetism left when $H = 0$), while $OC$ represents **coercivity** (the reverse magnetising field needed to reduce $I$ to zero). **Coercivity ($OC$)** determines how resistant the magnet is to demagnetisation by stray fields, mechanical ill-treatment, and temperature changes.

</details>

2. **Soft Iron vs. Steel Loop Area:** Why is soft iron preferred over steel for the core of an AC transformer?

<details>
<summary>Show Answer & Explanation</summary>

A transformer core undergoes continuous cycles of magnetisation and demagnetisation. Soft iron has a **narrow** hysteresis loop (much smaller area than steel), resulting in **low hysteresis energy loss** and minimal heating of the core, along with **high permeability** at low magnetising fields.

</details>

3. **Electromagnet Core:** Why is a soft-iron rod (rather than steel) placed inside a solenoid to make an electromagnet?

<details>
<summary>Show Answer & Explanation</summary>

Soft iron has **high permeability** (especially at low magnetising fields), which amplifies the solenoid's magnetic field hundreds of times, and **low retentivity / low coercivity**, so its magnetism disappears rapidly when the current is switched off making it an effective temporary magnet.

</details>

