## Introduction

Have you ever filled a kettle or a saucepan right up to the brim with cold water, put it on the stove, and noticed water spilling over before it even starts boiling? Or wondered why a pond freezes into solid ice on top during a harsh winter while fish continue swimming safely in the liquid water below? Both of these everyday phenomena happen because liquids expand when heated and because both the liquid and its container expand at different rates.

In this lesson, you will learn how to track the **apparent** and **real** volume expansion of a liquid inside a heated container, predict whether a liquid level will rise, fall, or stay unchanged, calculate how density and buoyant force change with temperature, and understand the life-preserving **anomalous expansion of water** between $0\,^\circ\text{C}$ and $4\,^\circ\text{C}$.

**Prerequisites:** Before starting, you should be familiar with linear thermal expansion ($\Delta L = \alpha L_0 \Delta T$), volume thermal expansion ($\Delta V = \gamma V_0 \Delta T$, with $\gamma = 3\alpha$ for isotropic solids), and basic buoyancy ($F_B = V_{\text{submerged}} \rho_{\text{liquid}} g$).

---

## Volume-Only Expansion of Liquids

Unlike solids, liquids do not have a fixed shape of their own they take the shape of whatever container holds them. Because of this, it makes no physical sense to talk about a liquid's "length" or "surface area" expanding independently. Liquids exhibit **only volume expansion**.

Another crucial difference is that liquids are much more sensitive to temperature changes than solids. For most liquids, the coefficient of volume expansion $\gamma$ is of the order of $10^{-3}\text{ K}^{-1}$ (or $^\circ\text{C}^{-1}$), which is roughly $10$ to $100$ times larger than the volume expansion coefficient of typical solids like glass or metals.

---

## Heating a Liquid in a Vessel: Real vs. Apparent Expansion

Because a liquid must always be held in a solid container, whenever you heat the liquid, you inevitably heat the vessel too. What you observe with your eyes is the **combined** effect of both the vessel and the liquid expanding.

### Why the Liquid Level Initially Falls and Then Rises

Imagine a round-bottomed glass flask with a narrow graduated neck, filled with a liquid up to a mark $P$. When you place a burner underneath the flask, something surprising happens first:

1. **Initial fall ($P \to Q$):** Heat reaches the glass vessel before it spreads uniformly through the liquid. The vessel absorbs heat and expands first, increasing its internal capacity while the liquid has barely expanded yet. As a result, the liquid level **drops** from $P$ to a lower mark $Q$.
2. **Subsequent rise ($Q \to R$):** As heat conducts into the liquid, the liquid begins expanding and because liquids typically have a much larger volume expansion coefficient than solids, the liquid expands faster than the flask. The level rises past $P$ up to a higher mark $R$.

Here:
- The drop $PQ$ represents the **expansion of the vessel**.
- The total rise $QR$ from the lowest point represents the **real (actual) expansion of the liquid**.
- The net visible rise $PR$ above the starting mark represents the **apparent expansion of the liquid**.

From the geometry of these three marks, the actual increase in the volume of the liquid equals the apparent increase in volume plus the increase in volume of the vessel:

$$
\Delta V_{\text{real}} = \Delta V_{\text{app}} + \Delta V_{\text{vessel}}
$$

### Coefficients of Real and Apparent Expansion

To quantify these two effects, we define two volume expansion coefficients for a liquid of initial volume $V$ undergoing a temperature rise $\Delta \theta$:

1. **Coefficient of Real Expansion ($\gamma_r$ or $\gamma_{\text{Real}}$):** This is the fractional change in the actual volume of the liquid per unit rise in temperature:

$$
\gamma_r = \frac{\text{Real increase in volume}}{\text{Initial volume} \times \Delta \theta} = \frac{\Delta V_{\text{real}}}{V \Delta \theta}
$$

2. **Coefficient of Apparent Expansion ($\gamma_{\text{app}}$ or $\gamma_{\text{Apparent}}$):** This is the fractional change in the *observed* volume of the liquid relative to the vessel per unit rise in temperature:

$$
\gamma_{\text{app}} = \frac{\Delta V_{\text{app}}}{V \Delta \theta}
$$

3. **Coefficient of Volume Expansion of the Vessel ($\gamma_{\text{Vessel}}$):** For an isotropic solid vessel with linear expansion coefficient $\alpha$:

$$
\gamma_{\text{Vessel}} = \frac{(\Delta V)_{\text{Vessel}}}{V \Delta \theta} = 3\alpha
$$

Dividing $\Delta V_{\text{real}} = \Delta V_{\text{app}} + \Delta V_{\text{vessel}}$ by $V \Delta \theta$ gives the fundamental relationship connecting all three coefficients:

$$
\gamma_{\text{Real}} = \gamma_{\text{Apparent}} + \gamma_{\text{Vessel}}
$$

Rearranging for the apparent change in volume of the liquid relative to the vessel:

$$
\Delta V_{\text{app}} = V(\gamma_{\text{Real}} - \gamma_{\text{Vessel}})\Delta \theta = V(\gamma_r - 3\alpha)\Delta \theta
$$

### Liquid Level Behaviour on Heating

Whether the liquid level ultimately ends up higher, lower, or at the exact same mark after heating depends entirely on how $\gamma_{\text{Real}}$ compares with $\gamma_{\text{Vessel}} = 3\alpha$:

| Condition on Coefficients | Sign of $\gamma_{\text{app}}$ and $\Delta V_{\text{app}}$ | Net Effect on Liquid Level on Heating |
| :--- | :--- | :--- |
| $\gamma_{\text{Real}} > \gamma_{\text{Vessel}}\,(= 3\alpha)$ | $\gamma_{\text{app}} > 0$, $\Delta V_{\text{app}}$ is positive | Level of liquid in the vessel **rises** |
| $\gamma_{\text{Real}} < \gamma_{\text{Vessel}}\,(= 3\alpha)$ | $\gamma_{\text{app}} < 0$, $\Delta V_{\text{app}}$ is negative | Level of liquid in the vessel **falls** |
| $\gamma_{\text{Real}} = \gamma_{\text{Vessel}}\,(= 3\alpha)$ | $\gamma_{\text{app}} = 0$, $\Delta V_{\text{app}} = 0$ | Level of liquid in the vessel **remains unchanged** |

---

## Overflow from a Brim-Full Container and Column Height Change

### Overflow Volume from a Brim-Full Vessel

Suppose a container of initial volume $V_0$ is filled right up to the brim with a liquid ($\gamma_L > \gamma_V$), and the temperature is raised by $\Delta T$. Both the liquid and the container expand, so the volume of liquid that spills over is simply the apparent expansion:

$$
V_{\text{overflow}} = \Delta V_{\text{liq}} - \Delta V_{\text{vessel}} = V_0 \gamma_L \Delta T - V_0 \gamma_V \Delta T
$$

$$
V_{\text{overflow}} = V_0 (\gamma_L - \gamma_V) \Delta T
$$

### Change in Height of a Liquid Column

What if the vessel is a tall cylinder filled to an initial height $h$ (not necessarily to the brim)? When heated by $\Delta T$, the liquid volume expands by $\gamma_L \Delta T$ fractionally, **and** the cross-sectional area $A_{\text{vessel}}$ of the container also expands! Because area expansion has coefficient $\beta = 2\alpha$ (where $\alpha$ is the linear expansion coefficient of the vessel):

Let us write the volume of the liquid column as:

$$
V_{\text{liq}} = h A_{\text{vessel}}
$$

Taking the fractional change for small expansions:

$$
\frac{\Delta V_L}{V_L} = \frac{\Delta h}{h} + \frac{\Delta A_V}{A_V}
$$

Substituting $\frac{\Delta V_L}{V_L} = \gamma_L \Delta T$ and $\frac{\Delta A_V}{A_V} = 2\alpha \Delta T$:

$$
\gamma_L \Delta T = \frac{\Delta h}{h} + 2\alpha \Delta T
$$

Solving for $\Delta h$ gives the change in height of the liquid column:

$$
\Delta h = h(\gamma_L - 2\alpha)\Delta T
$$

Notice the key distinction: **volume** overflow depends on $\gamma_L - 3\alpha$, whereas **column height** change in a cylindrical vessel depends on $\gamma_L - 2\alpha$, because only the 2D cross-sectional area of the container affects the height!

---

## Variation of Density with Temperature

When a substance is heated, its mass $m$ stays constant while its volume $V$ increases. Since density is defined as $d = \frac{m}{V}$, an increase in volume causes a **decrease in density** (and cooling causes an increase in density).

Let $d_0$ and $V_0$ be the density and volume at the initial temperature, and $d$ and $V$ be the density and volume after a temperature rise $\Delta T$:

$$
m = d_0 V_0 = d V
$$

Since $V = V_0(1 + \gamma \Delta T)$:

$$
d = \frac{d_0 V_0}{V_0(1 + \gamma \Delta T)} = \frac{d_0}{1 + \gamma \Delta T}
$$

For solids, $\gamma$ is very small (typically $\sim 10^{-5}\text{ K}^{-1}$), so $\gamma \Delta T \ll 1$. Using the binomial approximation $(1 + x)^{-1} \approx 1 - x$:

$$
d \approx d_0 (1 - \gamma \Delta T)
$$

For liquids, $\gamma$ is larger (order of $10^{-3}\text{ K}^{-1}$), so the exact formula $d = \frac{d_0}{1 + \gamma \Delta T}$ is safer whenever $\gamma \Delta T$ is not negligible.

---

## Anomalous Expansion of Water

Most liquids expand steadily as you heat them and contract steadily as you cool them. **Water is a famous exception** between $0\,^\circ\text{C}$ and $4\,^\circ\text{C}$.

- **From $0\,^\circ\text{C}$ to $4\,^\circ\text{C}$:** When water at $0\,^\circ\text{C}$ is heated, it actually **contracts** instead of expanding! Its volume decreases and its **density increases**, meaning its coefficient of volume expansion $\gamma$ is **negative** ($\gamma < 0$) in this range.
- **At $4\,^\circ\text{C}$:** Water reaches its **minimum volume** (about $1.000\text{ cm}^3/\text{g}$, compared to $1.00013\text{ cm}^3/\text{g}$ at $0\,^\circ\text{C}$) and therefore its **maximum density**.
- **Above $4\,^\circ\text{C}$:** Water behaves like a normal liquid again its volume increases and density decreases as temperature rises, so $\gamma$ is **positive** ($\gamma > 0$).

| Temperature Range | Volume per Unit Mass ($\text{cm}^3/\text{g}$) | Density Behaviour | Sign of $\gamma$ |
| :--- | :--- | :--- | :--- |
| $0\,^\circ\text{C} \to 4\,^\circ\text{C}$ | Decreases from $1.00013$ to $1.000$ | Increases to maximum | Negative ($\gamma < 0$) |
| At $4\,^\circ\text{C}$ | Minimum ($1.000$) | Maximum density | $\gamma = 0$ (turning point) |
| Above $4\,^\circ\text{C}$ | Increases above $1.000$ | Decreases normally | Positive ($\gamma > 0$) |

### Why Lakes Freeze from the Top Down

This anomalous behaviour is what allows aquatic life to survive harsh winters:

![Temperature distribution in a lake during summer and winter showing 4 degree Celsius water at the bottom](assets/anomalous-water-lake.webp)
*Figure: Temperature profile of a lake in summer and winter: in winter, surface water cools to 0 degrees Celsius and forms an insulating ice layer on top while the densest water at 4 degrees Celsius remains at the bottom, preserving aquatic life.*

1. As winter approaches, the water at the **surface** of a lake cools down first. As it cools toward $4\,^\circ\text{C}$, its density increases, so the cooler, denser surface water **sinks** to the bottom, pushing warmer water up.
2. Once the entire lake reaches $4\,^\circ\text{C}$, further cooling at the surface drops the surface temperature below $4\,^\circ\text{C}$. Because water between $4\,^\circ\text{C}$ and $0\,^\circ\text{C}$ **expands** as it cools, this colder water becomes **less dense** than the $4\,^\circ\text{C}$ water below it so it stays floating at the surface instead of sinking.
3. Consequently, the surface water reaches $0\,^\circ\text{C}$ first and freezes into a layer of ice on top.
4. Because ice is a **poor conductor of heat**, the ice layer slows down further heat loss from the water beneath. As a result, the bottom of the lake remains unfrozen at around $4\,^\circ\text{C}$, preserving fish and aquatic plants through the winter.

---

## Variation of Buoyancy Force with Temperature

When a solid object is immersed in a liquid and the temperature of the system increases by $\Delta \theta$, **two things happen simultaneously**:
- The solid's volume expands, which tends to displace *more* liquid and increase buoyancy.
- The liquid's density decreases, which tends to *reduce* buoyancy.

### Completely Submerged Body

Suppose a solid of initial volume $V_0$ is completely submerged in a liquid of initial density $d_L$. The initial buoyant force is:

$$
F_B = V_0 d_L g
$$

After increasing the temperature by $\Delta \theta$:
- The new volume of the solid is $V = V_0(1 + \gamma_S \Delta \theta)$.
- The new density of the liquid is $d_L' = \frac{d_L}{1 + \gamma_L \Delta \theta}$.

The new buoyant force $F_B' = V d_L' g$ is therefore:

$$
F_B' = V_0 (1 + \gamma_S \Delta \theta) \frac{d_L}{1 + \gamma_L \Delta \theta} g
$$

Taking the ratio $\frac{F_B'}{F_B}$:

$$
\frac{F_B'}{F_B} = \frac{1 + \gamma_S \Delta \theta}{1 + \gamma_L \Delta \theta}
$$

For small temperature changes ($\gamma \Delta \theta \ll 1$), using the binomial approximation:

$$
F_B' \approx F_B \left[1 + (\gamma_S - \gamma_L)\Delta \theta\right]
$$

Usually $\gamma_S < \gamma_L$ (liquids expand more than solids), so $F_B' < F_B$: the buoyant force **decreases** on heating, and the apparent weight of the submerged body ($W - F_B'$) **increases** ($W - F_B' > W - F_B$).

### Floating Body

What if the body is **floating** in equilibrium (and continues to float after heating)?
- In equilibrium, the buoyant force $B$ always balances the weight $mg$: $B = mg$.
- Because neither mass $m$ nor gravitational acceleration $g$ changes with temperature, **the buoyant force $B$ remains constant**.
- As the liquid's density decreases on heating, the submerged volume of the body adjusts so that $v_2 d_2 g = v_1 d_1 g$.

Let $f_1 = \frac{v_1}{v_0}$ be the initial fraction of the body's volume submerged at $\theta_1\,^\circ\text{C}$. After heating by $\Delta \theta = \theta_2 - \theta_1$, the new total volume of the solid is $v_0(1 + 3\alpha_S \Delta \theta)$, and the new submerged volume is $v_2 = \frac{v_1 d_1}{d_2} = v_1(1 + \gamma_L \Delta \theta)$. Thus the new submerged fraction is:

$$
f_2 = \frac{v_1(1 + \gamma_L \Delta \theta)}{v_0(1 + 3\alpha_S \Delta \theta)} = f_1 \frac{1 + \gamma_L \Delta \theta}{1 + 3\alpha_S \Delta \theta}
$$

This gives three clear outcomes on heating:
- If $\gamma_L > 3\alpha_S$, then $f_2 > f_1$: the body **sinks deeper** (moves downward).
- If $\gamma_L < 3\alpha_S$, then $f_2 < f_1$: the body **rises** (moves upward).
- If $\gamma_L = 3\alpha_S$, then $f_2 = f_1$: the body **remains at the same submerged fraction**.

---

## Progressive Worked Examples

### Example 1: Overflow from a Brim-Full Glass Vessel

A glass vessel of volume $100\text{ cm}^3$ is completely filled with mercury at $25\,^\circ\text{C}$ and heated to $75\,^\circ\text{C}$. Find the volume of mercury that overflows, given the coefficient of linear expansion of glass is $\alpha_{\text{glass}} = 1.8 \times 10^{-6}\,^\circ\text{C}^{-1}$ and the coefficient of volume expansion of mercury is $\gamma_{\text{Hg}} = 1.8 \times 10^{-4}\,^\circ\text{C}^{-1}$.

**Idea / Strategy:** Overflow equals the apparent expansion of the liquid relative to the container. First convert the glass vessel's linear expansion coefficient $\alpha$ into its volume expansion coefficient $\gamma_V = 3\alpha$, then apply $V_{\text{overflow}} = V_0(\gamma_L - \gamma_V)\Delta T$.

**Step 1: Identify the given values and temperature change.**
Initial volume $V_0 = 100\text{ cm}^3$, and temperature rise:

$$
\Delta T = 75\,^\circ\text{C} - 25\,^\circ\text{C} = 50\,^\circ\text{C}
$$

**Step 2: Find the volume expansion coefficient of the glass vessel.**

$$
\gamma_V = 3\alpha_{\text{glass}} = 3 \times 1.8 \times 10^{-6}\,^\circ\text{C}^{-1} = 5.4 \times 10^{-6}\,^\circ\text{C}^{-1}
$$

**Step 3: Compute the overflow volume.**

$$
\Delta V_{\text{overflow}} = V_0(\gamma_L - \gamma_V)\Delta T
$$

$$
\Delta V_{\text{overflow}} = 100 \times \left(1.8 \times 10^{-4} - 5.4 \times 10^{-6}\right) \times 50
$$

$$
\Delta V_{\text{overflow}} = 100 \times \left(1.746 \times 10^{-4}\right) \times 50 = 0.873\text{ cm}^3 \approx 0.87\text{ cm}^3
$$

So **$0.87\text{ cm}^3$** of mercury overflows.

---

### Example 2: Keeping Empty Space Constant vs. Equal Expansion Coefficients

A vessel of volume $V_V$ contains a liquid of volume $V_L$ with an empty space of $4\text{ cm}^3$ above the liquid ($V_V - V_L = 4\text{ cm}^3$).
1. If $\gamma_V = 2 \times 10^{-6}\,^\circ\text{C}^{-1}$ and $\gamma_L = 3 \times 10^{-6}\,^\circ\text{C}^{-1}$, find $V_V$ and $V_L$ such that the empty space remains constant at all temperatures.
2. What happens to the empty space if $\gamma_V = \gamma_L = \gamma$ (with $V_V > V_L$)?

**Idea / Strategy:** The empty space $V_V - V_L$ stays constant on heating if and only if the increase in volume of the vessel equals the increase in volume of the liquid ($\Delta V_V = \Delta V_L$).

**Part 1: Constant empty space**

**Step 1: Equate the volume expansions.**
For $\Delta V_{\text{vessel}} = \Delta V_{\text{liq}}$:

$$
V_V \gamma_V \Delta T = V_L \gamma_L \Delta T
$$

$$
V_V \left(2 \times 10^{-6}\right) = V_L \left(3 \times 10^{-6}\right) \implies \frac{V_V}{V_L} = \frac{3}{2}
$$

**Step 2: Use the given empty space $V_V - V_L = 4\text{ cm}^3$.**
Substituting $V_V = \frac{3}{2}V_L$:

$$
\frac{3}{2}V_L - V_L = 4 \implies \frac{V_L}{2} = 4 \implies V_L = 8\text{ cm}^3
$$

$$
V_V = \frac{3}{2} \times 8 = 12\text{ cm}^3
$$

**Part 2: Equal expansion coefficients ($\gamma_V = \gamma_L = \gamma$)**

Here $\Delta V_V = V_V \gamma \Delta T$ and $\Delta V_L = V_L \gamma \Delta T$. Because the vessel is not completely full, $V_V > V_L$, which means:

$$
\Delta V_V > \Delta V_L
$$

Therefore, on increasing the temperature, the **empty space increases** (in fact, if the vessel expands by $x\%$, the empty space also expands by $x\%$ because every volume scales isotropically by the same percentage).

---

### Example 3: Change in Liquid Column Height

A liquid with volume expansion coefficient $\gamma_L$ fills a cylindrical vessel (linear expansion coefficient $\alpha_V$) up to an initial height $h$. Derive the change in height $\Delta h$ of the liquid column when the temperature is raised by $\Delta T$.

**Idea / Strategy:** Express the liquid volume as $V_L = h A_{\text{vessel}}$, then relate the fractional change in liquid volume to the sum of the fractional changes in height and cross-sectional area.

**Step 1: Write the volume relation and take fractional changes.**

$$
V_L = h A_{\text{vessel}}
$$

For small thermal expansions:

$$
\frac{\Delta V_L}{V_L} = \frac{\Delta h}{h} + \frac{\Delta A_V}{A_V}
$$

**Step 2: Substitute the thermal expansion formulas.**
The liquid's fractional volume change is $\frac{\Delta V_L}{V_L} = \gamma_L \Delta T$, and the vessel's cross-sectional area expands with areal coefficient $\beta = 2\alpha_V$, so $\frac{\Delta A_V}{A_V} = 2\alpha_V \Delta T$:

$$
\gamma_L \Delta T = \frac{\Delta h}{h} + 2\alpha_V \Delta T
$$

**Step 3: Solve for $\Delta h$.**

$$
\frac{\Delta h}{h} = (\gamma_L - 2\alpha_V)\Delta T \implies \Delta h = h(\gamma_L - 2\alpha_V)\Delta T
$$

---

### Example 4: Buoyancy Force on a Submerged Solid When Heated

A solid sphere ($\gamma_S = 3 \times 10^{-5}\,^\circ\text{C}^{-1}$) is completely submerged in a liquid ($\gamma_L = 8 \times 10^{-4}\,^\circ\text{C}^{-1}$) and experiences a buoyant force $F_B = 100\text{ N}$ at $20\,^\circ\text{C}$. What is the approximate buoyant force $F_B'$ when the system is heated to $40\,^\circ\text{C}$?

**Idea / Strategy:** Use the buoyancy ratio $\frac{F_B'}{F_B} = \frac{1 + \gamma_S \Delta \theta}{1 + \gamma_L \Delta \theta}$ or its small-angle approximation $F_B' \approx F_B[1 + (\gamma_S - \gamma_L)\Delta \theta]$.

**Step 1: Compute the temperature change.**

$$
\Delta \theta = 40\,^\circ\text{C} - 20\,^\circ\text{C} = 20\,^\circ\text{C}
$$

**Step 2: Apply the exact ratio formula.**

$$
\frac{F_B'}{F_B} = \frac{1 + \gamma_S \Delta \theta}{1 + \gamma_L \Delta \theta} = \frac{1 + (3 \times 10^{-5})(20)}{1 + (8 \times 10^{-4})(20)} = \frac{1 + 0.0006}{1 + 0.016} = \frac{1.0006}{1.016} \approx 0.9848
$$

**Step 3: Calculate $F_B'$.**

$$
F_B' = 100 \times 0.9848 \approx 98.48\text{ N}
$$

(Using the linear approximation gives $F_B' \approx 100[1 + (0.00003 - 0.0008)\times 20] = 100(1 - 0.0154) = 98.46\text{ N}$.) Because $\gamma_S < \gamma_L$, the buoyant force decreases and the sphere's apparent weight increases.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Real vs. apparent expansion | $\gamma_{\text{Real}} = \gamma_{\text{Apparent}} + \gamma_{\text{Vessel}}$ | $\gamma_{\text{Vessel}} = 3\alpha$; units: $\text{K}^{-1}$ or $^\circ\text{C}^{-1}$ |
| Apparent volume change | $\Delta V_{\text{app}} = V(\gamma_r - 3\alpha)\Delta \theta$ | Volume rise/fall relative to vessel ($\text{m}^3$ or $\text{cm}^3$) |
| Overflow from brim-full vessel | $V_{\text{overflow}} = V_0(\gamma_L - \gamma_V)\Delta T$ | Valid when $\gamma_L > \gamma_V$ ($\text{m}^3$ or $\text{cm}^3$) |
| Liquid column height change | $\Delta h = h(\gamma_L - 2\alpha)\Delta T$ | Height change in cylindrical vessel ($\text{m}$ or $\text{cm}$) |
| Density variation (exact) | $d = \frac{d_0}{1 + \gamma \Delta T}$ | Density after temperature change $\Delta T$ ($\text{kg/m}^3$) |
| Density variation (solids approx.) | $d \approx d_0(1 - \gamma \Delta T)$ | Binomial approximation for $\gamma \Delta T \ll 1$ |
| Submerged buoyancy ratio | $\frac{F_B'}{F_B} = \frac{1 + \gamma_S \Delta \theta}{1 + \gamma_L \Delta \theta}$ | Buoyant force ratio on heating ($\text{dimensionless}$) |

---

## Common Mistakes and JEE Traps

1. **Confusing $3\alpha$ and $2\alpha$ in vessel problems:**
   - **Wrong:** Using $\gamma_L - 3\alpha$ for the change in height $\Delta h$ of a liquid column in a cylinder.
   - **Right:** Use $\gamma_L - 3\alpha$ for **volume** overflow, and $\gamma_L - 2\alpha$ for **column height** change $\Delta h$, because the vessel's cross-sectional area expands with $2\alpha$.
2. **Assuming a floating body's buoyant force changes with temperature:**
   - **Wrong:** Applying $\frac{F_B'}{F_B} = \frac{1 + \gamma_S \Delta \theta}{1 + \gamma_L \Delta \theta}$ to a **floating** object.
   - **Right:** That ratio is ONLY for a **completely submerged** object. For a floating object in equilibrium, $F_B = mg$, which is independent of temperature instead, the *submerged fraction* changes.
3. **Thinking water always expands on heating:**
   - **Wrong:** Assuming $\gamma_{\text{water}} > 0$ at all temperatures above $0\,^\circ\text{C}$.
   - **Right:** Between $0\,^\circ\text{C}$ and $4\,^\circ\text{C}$, water contracts on heating ($\gamma < 0$) and reaches its maximum density at $4\,^\circ\text{C}$.
4. **Assuming empty space stays constant when $\gamma_L = \gamma_V$:**
   - **Wrong:** Thinking that if $\gamma_L = \gamma_V$, the empty space $V_V - V_L$ does not change on heating.
   - **Right:** Because $V_V > V_L$, $\Delta V_V = V_V \gamma \Delta T > \Delta V_L = V_L \gamma \Delta T$, so the empty space **increases** (to keep empty space constant, you need $V_V \gamma_V = V_L \gamma_L$).

---

## Quick Check (Try It Yourself)

1. A glass flask ($\alpha = 9 \times 10^{-6}\,^\circ\text{C}^{-1}$) is filled to a mark with a liquid of real expansion coefficient $\gamma_r = 2.7 \times 10^{-5}\,^\circ\text{C}^{-1}$. When heated, will the final liquid level rise, fall, or remain at the same mark?

<details>
<summary>Show Answer & Explanation</summary>

The final liquid level will **remain at the same mark**.

The volume expansion coefficient of the glass vessel is:

$$\gamma_{\text{Vessel}} = 3\alpha = 3 \times 9 \times 10^{-6}\,^\circ\text{C}^{-1} = 2.7 \times 10^{-5}\,^\circ\text{C}^{-1}$$

Since $\gamma_{\text{Real}} = \gamma_{\text{Vessel}}$, the apparent expansion coefficient is $\gamma_{\text{app}} = \gamma_r - 3\alpha = 0$, so $\Delta V_{\text{app}} = 0$. (Note: initially the level still dips briefly as the flask heats first, then returns to the original mark once thermal equilibrium is reached.)

</details>

2. A vessel of volume $500\text{ cm}^3$ is filled to the brim with mercury ($\gamma_L = 1.8 \times 10^{-4}\,^\circ\text{C}^{-1}$) at $25\,^\circ\text{C}$. If the vessel's volume expansion coefficient is $\gamma_V = 9.0 \times 10^{-6}\,^\circ\text{C}^{-1}$, how much mercury overflows at $45\,^\circ\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

**$1.71\text{ cm}^3$** of mercury overflows.

Using $V_{\text{overflow}} = V_0(\gamma_L - \gamma_V)\Delta T$ with $\Delta T = 45 - 25 = 20\,^\circ\text{C}$:

$$V_{\text{overflow}} = 500 \times (1.8 \times 10^{-4} - 9.0 \times 10^{-6}) \times 20 = 500 \times 1.71 \times 10^{-4} \times 20 = 1.71\text{ cm}^3$$

</details>

3. A wooden block floats in a liquid at $20\,^\circ\text{C}$. When the system is heated to $50\,^\circ\text{C}$, the block sinks slightly deeper into the liquid while still floating. What does this tell you about $\gamma_L$ compared to $3\alpha_S$, and what happens to the magnitude of the buoyant force on the block?

<details>
<summary>Show Answer & Explanation</summary>

Because the submerged fraction increases ($f_2 > f_1$), we must have **$\gamma_L > 3\alpha_S$** (the liquid's density drops faster than the block's volume expands).

However, the **magnitude of the buoyant force remains constant** because the block is still floating in equilibrium, so $F_B = mg$, and neither $m$ nor $g$ changes with temperature.

</details>

