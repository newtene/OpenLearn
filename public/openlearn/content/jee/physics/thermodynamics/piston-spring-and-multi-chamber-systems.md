# Piston-Spring Systems, SHM, and Multi-Chamber Cylinders

## Introduction

When a gas is trapped inside a cylinder by a movable piston, it rarely expands into empty space. In real engines, shock absorbers, pneumatic actuators, and classic JEE problems, the piston is coupled to springs, pulleys, gravity, the outside atmosphere, or even a second gas chamber on the other side. Every time the gas pushes the piston, its pressure changes and that pressure change simultaneously alters how much force the springs or the opposing gas push back with.

Think of pressing down on a bicycle pump whose handle is also attached to a bungee cord: as you push, both the trapped air inside the pump and the stretched cord resist you, and when you let go, the handle bounces back and forth like a mass on a spring.

Before diving in, make sure you are comfortable with:

- The ideal gas law ($PV = nRT$) and work done by a gas ($W = \int P\,dV$)
- The First Law of Thermodynamics ($dQ = dU + dW$, with $\Delta U = nC_V\Delta T$)
- Basic mechanics: free-body diagrams, Hooke's law ($F_s = Kx$), and simple harmonic motion ($\frac{d^2y}{dt^2} = -\omega^2 y$)

---

## Quasi-Static Equilibrium and Coupled Piston Mechanics

When a piston moves **slowly** (quasi-statically) or is **light** (massless), it never builds up noticeable acceleration or kinetic energy. This gives us two powerful, interchangeable tools for analyzing any coupled piston-cylinder system.

### Force Balance on the Piston

At every instant during a slow displacement, the piston is in mechanical equilibrium, so the net force acting on it is zero:

$$
F_{\text{net}} = 0
$$

For example, if a gas at pressure $P$ pushes upward on a piston of cross-sectional area $A$ and mass $m$, while atmospheric pressure $P_0$ pushes downward and a spring compressed or stretched by $y$ exerts a downward force $Ky$, equilibrium at displacement $y$ requires:

$$
PA = P_0 A + mg + Ky
$$

Because $P$ depends on $y$ through this force-balance equation, you can substitute $P(y)$ directly into $W = \int P\,dV = \int PA\,dy$ to find the work done by the gas.

### Work-Energy Theorem on the Piston

Alternatively, since the piston moves slowly from rest to rest (or at constant velocity), its change in kinetic energy is zero ($\Delta K = 0$). By the work-energy theorem, the total work done by **all** forces acting on the piston is zero:

$$
W_{\text{all forces on piston}} = \Delta K = 0
$$

This means the work done by the gas on the piston is simply the sum of the work done against every opposing agent:

$$
W_{\text{gas}} = W_{\text{atmosphere}} + W_{\text{gravity}} + W_{\text{spring}} + W_{\text{opposing gas}}
$$

For a slow upward displacement $h$ starting from a relaxed spring:

- **Work against atmosphere:** $W_{\text{atm}} = P_0 A h$
- **Work against gravity:** $W_{\text{grav}} = mgh$
- **Work against a spring:** $W_{\text{spring}} = \frac{1}{2}Kh^2$

---

## Simple Harmonic Motion (SHM) of a Piston in a Cylinder

If you slightly push a piston inward in a sealed, insulated cylinder and release it, the trapped gas compresses, its pressure rises, and it pushes the piston back out. Because the piston has inertia (mass $m$), it overshoots equilibrium, expanding the gas and dropping its pressure below atmospheric or equilibrium pressure, which pulls it back in. The gas itself acts just like a spring!

### Gas Restoring Force for a Polytropic or Adiabatic Process

Consider a gas in equilibrium at pressure $P_0$ and volume $V_0$ inside a cylinder of cross-sectional area $A$, undergoing a general polytropic process:

![Diagram showing adiabatic compression and expansion of gas particles in a cylinder with a movable piston](assets/adiabatic-piston-model.webp)
*Figure: Microscopic model of adiabatic compression and expansion in a piston-cylinder system: inward piston motion increases particle kinetic energy and gas pressure, creating a restoring force.*

$$
PV^x = \text{constant}
$$

where $x$ is the polytropic exponent ($x = \gamma$ for an adiabatic process, $x = 1$ for an isothermal process).

Differentiating $PV^x = \text{constant}$ gives the pressure-volume slope:

$$
\frac{dP}{dV} = -x\frac{P}{V}
$$

Now suppose the piston is displaced downward (inward) by a small distance $y$ from equilibrium. The volume decreases by $dV = -A\,dy$. Substituting this into the differential relation gives the small increase in gas pressure:

$$
dP = -x\left(\frac{P_0}{V_0}\right)(-A\,dy) = +x\left(\frac{P_0}{V_0}\right)A\,dy
$$

Multiplying by the piston area $A$ gives the upward restoring force $F_{\text{gas}} = dP \cdot A$ (written as $dPA$) exerted by the gas toward the equilibrium position:

$$
F_{\text{gas}} = x\left(\frac{P_0}{V_0}\right)A^2 y
$$

Notice that $F_{\text{gas}}$ is directly proportional to the displacement $y$ and acts opposite to it the exact signature of Hooke's law! The gas therefore behaves as an effective spring with stiffness:

$$
K_{\text{gas}} = \frac{x P_0 A^2}{V_0}
$$

For an adiabatic cylinder ($x = \gamma$), this gas spring constant is:

$$
K_{\text{gas}} = \frac{\gamma P_0 A^2}{V_0}
$$

### Coupled Pulley-Spring Time Period Derivation

When the piston is also connected to external springs for instance, through a massless pulley system the total restoring force is the sum of the gas restoring force and the spring-pulley restoring force:

![Mass m attached to a spring with spring constant k on a frictionless surface](assets/mass-on-spring-shm.webp)
*Figure: Analogous mass-spring simple harmonic oscillator: both a trapped gas and external springs provide linear restoring forces proportional to displacement.*

$$
F_{\text{net}} = -\left(K_{\text{gas}} + K_{\text{pulley-spring}}\right)y = m\frac{d^2 y}{dt^2}
$$

Comparing this with the standard SHM equation $\frac{d^2 y}{dt^2} = -\omega^2 y$, the angular frequency is $\omega = \sqrt{\frac{K_{\text{eff}}}{m}}$ and the time period is:

$$
T = 2\pi\sqrt{\frac{m}{K_{\text{gas}} + K_{\text{pulley-spring}}}}
$$

---

## Multi-Chamber Cylinders

When a movable piston separates a cylinder into two chambers (left and right), the two gases are mechanically coupled and sometimes thermally coupled too.

```mermaid
flowchart TD
    A["Two-Chamber Cylinder"] --> B{"Piston Thermal Property?"}
    B -->|"Insulating Piston"| C["Temperatures T1 and T2 can differ; no heat crosses piston"]
    B -->|"Conducting Piston"| D["Temperatures stay equal: T1 = T2 = T at every instant"]
    C --> E["Apply First Law separately to each chamber"]
    D --> F["If outer walls insulated: dQ_total = 0 so dW_ext = dU_total"]
```

In both cases, if the cylinder has fixed total volume $V_{\text{total}} = V_1 + V_2 = 2V_0$, differentiating gives:

$$
dV_1 + dV_2 = 0 \implies dV_1 = -dV_2
$$

And if the piston moves slowly, force balance gives the external force required to hold or move it:

$$
F_{\text{ext}} = (P_1 - P_2)A
$$

---

## Worked Examples

### Example 1: Spring-Loaded Piston Heated by an Electric Heater

An ideal monatomic gas is confined in a cylinder by a spring-loaded piston of cross-section $A = 8 \times 10^{-3}\text{ m}^2$. Initially the gas is at $T_I = 300\text{ K}$, occupies a volume $V_I = 2.4 \times 10^{-3}\text{ m}^3$, and the spring is in its relaxed position. The gas is heated by a small electric heater until the piston moves out slowly by $x = 0.1\text{ m}$. Calculate (a) the final temperature of the gas and (b) the heat supplied (in J) by the heater. The force constant of the spring is $K = 8000\text{ N/m}$ and atmospheric pressure is $P_0 = 1 \times 10^5\text{ N/m}^2$.

**Idea / Strategy:** Use force balance on the slowly moving piston to find the final pressure $P_F$, combine with the new volume $V_F = V_I + Ax$ in the ideal gas law to get $T_F$, and then apply the First Law ($\Delta Q = \Delta U + \Delta W$) where $\Delta W$ splits into atmospheric work and spring potential energy.

**Step 1: Identify initial and final state variables.**

Initially, $P_I = P_0 = 1 \times 10^5\text{ N/m}^2$, $V_I = V_0 = 2.4 \times 10^{-3}\text{ m}^3$, and $T_I = T_0 = 300\text{ K}$.

When the piston moves out by $x = 0.1\text{ m}$, the spring compresses by $x$, so force equilibrium gives the final pressure:

$$
P_F = P_0 + \frac{Kx}{A} = 1 \times 10^5 + \frac{8000 \times 0.1}{8 \times 10^{-3}} = 1 \times 10^5 + 1 \times 10^5 = 2 \times 10^5\text{ N/m}^2
$$

The final volume is:

$$
V_F = V_0 + Ax = 2.4 \times 10^{-3} + (0.1)(8 \times 10^{-3}) = 3.2 \times 10^{-3}\text{ m}^3
$$

**Step 2: Calculate the final temperature $T_F$.**

From the ideal gas equation $\frac{P_I V_I}{T_I} = \frac{P_F V_F}{T_F}$:

$$
T_F = \frac{P_F}{P_I} \times \frac{V_F}{V_I} \times T_I = \frac{2 \times 10^5}{1 \times 10^5} \times \frac{3.2 \times 10^{-3}}{2.4 \times 10^{-3}} \times 300 = 800\text{ K}
$$

**Step 3: Calculate the work done by the gas.**

At any intermediate displacement $x'$, the gas pressure is $P = P_0 + \frac{Kx'}{A}$, so:

$$
\Delta W = \int P\,dV = \int_0^{0.1} \left(P_0 + \frac{Kx'}{A}\right)A\,dx' = \int_0^{0.1} (P_0 A + Kx')\,dx'
$$

$$
\Delta W = P_0 A x + \frac{1}{2}Kx^2 = (10^5)(8 \times 10^{-3})(0.1) + \frac{1}{2}(8000)(0.1)^2 = 80 + 40 = 120\text{ J}
$$

Here, **$80\text{ J}$** of work is done against the atmosphere and **$40\text{ J}$** against the spring.

**Step 4: Calculate $\Delta U$ and total heat supplied $\Delta Q$.**

For a monatomic gas, $\gamma = \frac{5}{3}$, so:

$$
\Delta U = nC_V\Delta T = \frac{P_F V_F - P_I V_I}{\gamma - 1} = \frac{(2 \times 10^5)(3.2 \times 10^{-3}) - (1 \times 10^5)(2.4 \times 10^{-3})}{\frac{5}{3} - 1}
$$

$$
\Delta U = \frac{3}{2} \times 10^2 (6.4 - 2.4) = 600\text{ J}
$$

By the First Law of Thermodynamics:

$$
\Delta Q = \Delta U + \Delta W = 600 + 120 = 720\text{ J}
$$

---

### Example 2: Time Period of SHM for an Adiabatic Piston with a Pulley-Spring System

An ideal gas with adiabatic constant $\gamma$ is enclosed in an adiabatic container fitted with an adiabatic piston of mass $m$ which can smoothly move inside the cylinder. The pressure and volume of the gas in equilibrium are $P_0$ and $V_0$. The piston is connected to a movable pulley around which a massless string passes; one end of the string goes over a fixed pulley to a grounded spring of constant $K_2$, and the other end connects to a ceiling-mounted spring of constant $K_1$. If the piston is slightly displaced, find the time period of the SHM executed by the piston.

**Idea / Strategy:** Displace the piston downward by a small amount $y$, find the gas restoring force from the adiabatic/polytropic relation $\frac{dP}{dV} = -x\frac{P}{V}$, and use pulley constraint plus zero torque on the massless pulley to find the spring-pulley restoring tension $\Delta T$.

**Step 1: Find the restoring force exerted by the gas.**

For a polytropic process $PV^x = \text{constant}$ (where $x = \gamma$ for an adiabatic process), $\frac{dP}{dV} = -x\frac{P_0}{V_0}$. When the piston moves down by $y$, $dV = -A\,dy$, so:

$$
dP = -x\left(\frac{P_0}{V_0}\right)(-A\,dy) = +x\left(\frac{P_0}{V_0}\right)A\,dy
$$

Therefore, the upward restoring force exerted by the gas on the piston is:

$$
F_{\text{gas}} = dPA = x\left(\frac{P_0}{V_0}\right)A^2 y
$$

**Step 2: Relate the spring extensions to the piston displacement $y$.**

When the piston (and attached movable pulley) moves down by $y$, the total length of string released on both sides of the movable pulley is $2y$. Thus, if spring $K_1$ stretches by $y_1$ and spring $K_2$ stretches by $y_2$:

$$
y_1 + y_2 = 2y
$$

Since the pulley is massless (moment of inertia $I = 0$), the net torque on it is zero, so the tension is the same on both sides:

$$
K_1 y_1 = K_2 y_2 \implies y_2 = \frac{K_1}{K_2}y_1
$$

Substituting $y_2$ into the string constraint:

$$
y_1 + \frac{K_1}{K_2}y_1 = 2y \implies y_1\left(\frac{K_1 + K_2}{K_2}\right) = 2y \implies y_1 = \frac{2K_2 y}{K_1 + K_2}
$$

**Step 3: Find the increase in upward tension $\Delta T$ on the piston.**

The upward force exerted by the pulley on the piston increases by:

$$
\Delta T = K_1 y_1 + K_2 y_2 = 2K_1 y_1 = \frac{4 K_1 K_2}{K_1 + K_2}y
$$

**Step 4: Write the equation of motion and find the time period.**

Combining both restoring forces acting toward equilibrium:

$$
F_{\text{net}} = -\left[\frac{x P_0 A^2}{V_0} + \frac{4 K_1 K_2}{K_1 + K_2}\right]y = m\frac{d^2 y}{dt^2}
$$

$$
\frac{d^2 y}{dt^2} = -\frac{1}{m}\left(\frac{x P_0 A^2}{V_0} + \frac{4 K_1 K_2}{K_1 + K_2}\right)y
$$

Setting $x = \gamma$ for the adiabatic gas, the time period of SHM is:

$$
T = 2\pi\sqrt{\frac{m}{\frac{\gamma P_0 A^2}{V_0} + \frac{4 K_1 K_2}{K_1 + K_2}}}
$$

---

### Example 3: Two-Chamber Cylinder with Insulating Piston and Springs ($K, 2K$)

A horizontal cylinder of length $2l$ is initially divided by a thin insulating piston into 2 equal parts, each containing $n\text{ mol}$ of an ideal monatomic gas at equal temperature $T$. Two springs of constant $K$ in parallel are attached on the left side of the piston, and one spring of constant $2K$ is attached on the right side. Now heat $Q$ is supplied to the right chamber and the piston displaces slowly by a distance $\frac{l}{2}$ toward the left (so the left chamber length becomes $\frac{l}{2}$ and the right chamber length becomes $\frac{3l}{2}$). Find the heat dissipated $Q'$ by the left chamber gas if the temperature of the left chamber remains constant and there is no heat exchange through the right chamber.

![Mass m connected between two springs on opposite sides](assets/mass-between-two-springs.webp)
*Figure: Mechanical analogy for a piston coupled to springs on both sides: displacing the central piston compresses one side while stretching the other.*

**Idea / Strategy:** Apply the First Law to the isothermal left chamber ($\Delta U_{\text{left}} = 0 \implies Q' = \Delta W$), apply the First Law to the right chamber where its work goes into the springs and compressing the left chamber, and use force equilibrium at the final position to find the temperature rise $\Delta T$ of the right chamber.

**Step 1: Energy balance for both chambers.**

Since the left chamber undergoes isothermal compression, $\Delta U_{\text{left}} = 0$, so the heat dissipated by the left chamber equals the work done on it:

$$
Q' = \Delta W
$$

The heat $Q$ supplied to the right chamber increases its internal energy ($nC_V\Delta T$), increases the elastic potential energy of the springs, and performs work $Q'$ on the left chamber:

$$
Q = nC_V\Delta T + \left[\left(\frac{1}{2}\frac{Kl^2}{4}\right)\times 2 + Q'\right]
$$

Rearranging for $Q'$:

$$
Q' = Q - nC_V\Delta T - \frac{Kl^2}{4}
$$

**Step 2: Apply force equilibrium at the final position.**

At the displaced equilibrium position (displacement $l/2$), the net force on the piston is zero:

$$
P_2 A = P_1 A + Kl \implies (P_2 - P_1)A = Kl
$$

Using $P = \frac{nRT}{V}$ with $V_2 = A\left(\frac{3l}{2}\right)$, $T_2 = T + \Delta T$, $V_1 = A\left(\frac{l}{2}\right)$, and $T_1 = T$:

$$
\left[\frac{nR(T + \Delta T)}{A(3l/2)} - \frac{nRT}{A(l/2)}\right]A = Kl
$$

$$
\frac{nR}{l}\left[\frac{2T}{3} - 2T + \frac{2\Delta T}{3}\right] = Kl \implies \Delta T = \frac{Kl^2}{nR} + \frac{4T}{3}
$$

**Step 3: Solve for the heat dissipated $Q'$.**

For a monatomic gas, $C_V = \frac{3}{2}R$. Substituting $C_V$ and $\Delta T$ into the expression for $Q'$:

$$
Q' = Q - n\left(\frac{3}{2}R\right)\left[\frac{Kl^2}{nR} + \frac{4T}{3}\right] - \frac{Kl^2}{4}
$$

$$
Q' = Q - \frac{7Kl^2}{4} - 2nRT
$$

---

### Example 4: Vertical Piston with Spring $K$ and Atmospheric Pressure $P_0$

Find the work done by the gas in moving a vertical piston of mass $m$ and cross-sectional area $A$ slowly upward by height $h$. A spring of force constant $K$ is attached between the ceiling and the top of the piston (initially relaxed), and atmospheric pressure $P_0$ acts from above.

**Idea / Strategy:** Because the piston moves slowly, you can either integrate the equilibrium gas force $PA = mg + Ky + P_0 A$ over $y$ from $0$ to $h$, or set the sum of work done by all forces on the piston to zero ($\Delta K = 0$).

**Method 1: Force Balance and Integration**

At an intermediate upward displacement $y$, net force on the piston is zero:

$$
PA = mg + Ky + P_0 A
$$

The work done by the gas as the piston rises from $0$ to $h$ is:

$$
W = \int_0^h PA\,dy = \int_0^h (mg + Ky + P_0 A)\,dy
$$

$$
\Delta W = mgh + \frac{1}{2}Kh^2 + P_0 A h
$$

**Method 2: Work-Energy Theorem**

Since the piston moves slowly, $\Delta K = 0$, so the work done by all forces on the piston sums to zero:

$$
\Delta W - mgh - P_0 A h - \frac{1}{2}Kh^2 = 0
$$

$$
\Delta W = mgh + P_0 A h + \frac{1}{2}Kh^2
$$

---

### Example 5: Isothermal Piston Movement in a Two-Chamber Cylinder

A thin piston can freely move inside a horizontal container closed at both ends, initially divided into two equal parts, each containing $n$ moles of an ideal gas at equal pressure $P_0$, volume $V_0$, and temperature $T$. Find the work required to increase the volume of the larger section to $\eta$ times that of the smaller section ($\frac{V_2}{V_1} = \eta$) by slowly moving the piston isothermally.

**Idea / Strategy:** Use total volume conservation $V_1 + V_2 = 2V_0$ to find $V_1$ and $V_2$ in terms of $\eta$, then integrate the external force $F_{\text{ext}} = (P_1 - P_2)A$ using $dV_1 = -dV_2$ and $PV = nRT = P_0 V_0$.

**Step 1: Find the final volumes $V_1$ and $V_2$.**

Since the total volume is constant:

$$
V_1 + V_2 = 2V_0
$$

Given $V_2 = \eta V_1$:

$$
V_1 + \eta V_1 = 2V_0 \implies V_1(1 + \eta) = 2V_0
$$

$$
V_1 = \frac{2V_0}{1 + \eta}, \qquad V_2 = \frac{2\eta V_0}{1 + \eta}
$$

**Step 2: Relate differential volume changes and external work.**

Differentiating $V_1 + V_2 = 2V_0$ gives $dV_1 + dV_2 = 0 \implies dV_1 = -dV_2$. When the piston moves a small distance $dx$ to expand $V_2$ and compress $V_1$, $dV_1 = -A\,dx$ and $dV_2 = A\,dx$.

Since the piston moves slowly, net force on it is zero, so $F_{\text{ext}} = (P_1 - P_2)A$. The work required from the external agent is:

$$
W_{\text{ext}} = \int (P_1 - P_2)A\,dx = \int_{V_0}^{V_1} P_1(-dV_1) - \int_{V_0}^{V_2} P_2\,dV_2
$$

**Step 3: Integrate at constant temperature $T$.**

Using $P_1 = \frac{nRT}{V_1}$ and $P_2 = \frac{nRT}{V_2}$:

$$
W_{\text{ext}} = nRT\int_{V_0}^{V_1} \left(-\frac{dV_1}{V_1}\right) - nRT\int_{V_0}^{V_2} \frac{dV_2}{V_2}
$$

$$
W_{\text{ext}} = nRT\left[\ln\left(\frac{V_0}{V_1}\right) + \ln\left(\frac{V_0}{V_2}\right)\right] = nRT\ln\left(\frac{V_0^2}{V_1 V_2}\right)
$$

Substituting $nRT = P_0 V_0$, $V_1 = \frac{2V_0}{1+\eta}$, and $V_2 = \frac{2\eta V_0}{1+\eta}$:

$$
W_{\text{ext}} = P_0 V_0 \ln\left[\frac{1 + \eta}{2} \times \frac{1 + \eta}{2\eta}\right] = P_0 V_0 \ln\left[\frac{(1 + \eta)^2}{4\eta}\right]
$$

---

### Example 6: Thermally Insulated Cylinder with a Conducting Piston

A thermally insulated horizontal cylinder is initially divided into two equal parts by a thin conducting piston which can freely move inside the cylinder. Each part contains an ideal gas at temperature $T_0$ (with initial pressure $P_0$ and volume $V_0$). Find the work required to increase the volume of the larger section to $\eta$ times the volume of the smaller section by slowly moving the piston.

**Idea / Strategy:** Because the piston is conducting, both chambers share the same instantaneous temperature $T$, which rises as work is done because the outer cylinder is insulated ($dQ = 0$). Equate the external work $dW_{\text{ext}} = (P_1 - P_2)A\,dx$ to the total internal energy increase $dU = 2nC_V\,dT$ to find the final temperature $T$, then compute $W_{\text{ext}} = \Delta U$.

**Step 1: Apply the First Law to the entire insulated system.**

For the entire cylinder, $dQ = 0$, so:

$$
dQ = dU + dW_{\text{gas}} = 0 \implies dW_{\text{gas}} = -dU
$$

Since the piston moves slowly, $dW_{\text{ext}} + dW_{\text{gas}} = 0$, which gives:

$$
dW_{\text{ext}} = -dW_{\text{gas}} = dU = 2nC_V\,dT
$$

**Step 2: Relate temperature $T$ to the chamber volumes.**

Writing $dW_{\text{ext}} = (P_1 - P_2)A\,dx = -nRT\left(\frac{dV_1}{V_1} + \frac{dV_2}{V_2}\right)$ and $C_V = \frac{R}{\gamma - 1}$:

$$
2\left(\frac{nR}{\gamma - 1}\right)dT = -nRT\left(\frac{dV_1}{V_1} + \frac{dV_2}{V_2}\right)
$$

Dividing both sides by $nRT$ and integrating from the initial state ($T_0, V_0, V_0$) to the final state ($T, V_1, V_2$):

$$
-\frac{2}{\gamma - 1}\int_{T_0}^{T} \frac{dT}{T} = \int_{V_0}^{V_1} \frac{dV_1}{V_1} + \int_{V_0}^{V_2} \frac{dV_2}{V_2}
$$

$$
\frac{2}{\gamma - 1}\ln\left(\frac{T}{T_0}\right) = \ln\left(\frac{V_0^2}{V_1 V_2}\right) = \ln\left[\frac{(1 + \eta)^2}{4\eta}\right]
$$

Solving for the final temperature $T$:

$$
\frac{T}{T_0} = \frac{(1 + \eta)^{\gamma - 1}}{(4\eta)^{\frac{\gamma - 1}{2}}} \implies T = T_0 \frac{(1 + \eta)^{\gamma - 1}}{(4\eta)^{\frac{\gamma - 1}{2}}}
$$

**Step 3: Calculate the total external work required.**

Since $W_{\text{ext}} = \Delta U = 2nC_V(T - T_0)$:

$$
W_{\text{ext}} = 2nC_V T_0 \left[\frac{(1 + \eta)^{\gamma - 1}}{(4\eta)^{\frac{\gamma - 1}{2}}} - 1\right] = \frac{2P_0 V_0}{\gamma - 1}\left[\frac{(1 + \eta)^{\gamma - 1}}{(4\eta)^{\frac{\gamma - 1}{2}}} - 1\right]
$$

---

### Example 7: Velocity of a Vertical Adiabatic Piston Heated at Constant Rate

$2\text{ mol}$ of an ideal monatomic gas is enclosed in a vertical adiabatic cylinder fitted with an adiabatic piston of mass $m$, which can freely move inside the cylinder. A heater supplies heat at a constant rate of $q\text{ J/s}$. Find the velocity of the piston under isobaric conditions.

**Idea / Strategy:** Under isobaric heating, relate the heating rate $q = \frac{dq}{dt}$ to $\frac{dT}{dt}$ via $nC_P$, use the First Law rate equation to connect $\frac{dT}{dt}$ to the piston speed $v = \frac{dx}{dt}$, and substitute the equilibrium pressure $PA = P_0 A + mg$.

**Step 1: Relate the heating rate $q$ to $\frac{dT}{dt}$.**

For $n = 2\text{ mol}$ of a monatomic gas under isobaric conditions ($C_P = \frac{5R}{2}$):

$$q = \frac{dq}{dt} = nC_P\frac{dT}{dt} = 2\left(\frac{5R}{2}\right)\frac{dT}{dt} = 5R\frac{dT}{dt}$$

**Step 2: Apply the First Law in rate form.**

From $dq = dU + dW = nC_V\,dT + PA\,dx$, dividing by $dt$ and using $\frac{dq}{dt} = nC_P\frac{dT}{dt}$:

$$n(C_P - C_V)\frac{dT}{dt} = PA\frac{dx}{dt}$$

Since $C_P - C_V = R$, $n = 2$, and $\frac{dx}{dt} = v$:

$$2R\frac{dT}{dt} = PAv$$

**Step 3: Substitute $R\frac{dT}{dt} = \frac{q}{5}$ and the equilibrium pressure.**

$$\frac{2q}{5} = PAv \implies v = \frac{2q}{5PA}$$

Because the piston velocity is constant, the net force on the piston is zero:

$$PA = P_0 A + mg$$

Substituting this into the velocity expression gives:

$$v = \frac{2q}{5(P_0 A + mg)}$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Quasi-static piston equilibrium | $F_{\text{net}} = 0,\; W_{\text{all forces}} = 0$ | Applies when piston moves slowly or is massless |
| Gas restoring force (SHM) | $F_{\text{gas}} = x\left(\frac{P_0}{V_0}\right)A^2 y$ | Polytropic exponent $x$ ($x = \gamma$ if adiabatic), N |
| Effective gas spring constant | $K_{\text{gas}} = \frac{x P_0 A^2}{V_0}$ | Equivalent stiffness of trapped gas, N/m |
| Pulley-spring SHM time period | $T = 2\pi\sqrt{\frac{m}{\frac{\gamma P_0 A^2}{V_0} + \frac{4 K_1 K_2}{K_1 + K_2}}}$ | Period for adiabatic piston + two pulley springs, s |
| Vertical spring-piston work | $W = mgh + P_0 A h + \frac{1}{2}Kh^2$ | Slow upward lift by height $h$ from relaxed spring, J |
| Two-chamber isothermal work | $W_{\text{ext}} = P_0 V_0 \ln\left[\frac{(1+\eta)^2}{4\eta}\right]$ | Slow isothermal shift to volume ratio $\eta = V_2/V_1$, J |
| Two-chamber insulated work | $W_{\text{ext}} = \frac{2P_0 V_0}{\gamma - 1}\left[\frac{(1+\eta)^{\gamma - 1}}{(4\eta)^{\frac{\gamma - 1}{2}}} - 1\right]$ | Conducting piston in insulated cylinder, J |

---

## Common Mistakes and JEE Traps

1. **Using isothermal stiffness instead of adiabatic stiffness for fast oscillations:**
   - **Wrong:** Assuming $P_0 V_0 = \text{constant}$ ($x = 1$) when an insulated piston oscillates.
   - **Right:** In an adiabatic cylinder, rapid small oscillations follow $PV^\gamma = \text{constant}$, so use $x = \gamma$ in $K_{\text{gas}} = \frac{x P_0 A^2}{V_0}$.

2. **Treating a conducting piston in an insulated cylinder as isothermal:**
   - **Wrong:** Using $W_{\text{ext}} = P_0 V_0 \ln\left[\frac{(1+\eta)^2}{4\eta}\right]$ when the outer walls are thermally insulated and only the dividing piston conducts heat.
   - **Right:** A conducting piston keeps $T_1 = T_2 = T$ at each instant, but $T$ itself increases because $dQ_{\text{total}} = 0$ and external work converts into internal energy ($dW_{\text{ext}} = 2nC_V\,dT$).

3. **Forgetting the factor of 2 in pulley-spring constraints:**
   - **Wrong:** Assuming each spring stretches by $y$ when the movable pulley attached to the piston moves by $y$.
   - **Right:** Moving the pulley by $y$ releases $2y$ of string ($y_1 + y_2 = 2y$), and the pulley pulls on the piston with $2T$, giving $K_{\text{eff}} = \frac{4K_1 K_2}{K_1 + K_2}$.

---

## Quick Check (Try It Yourself)

**Question 1:** A vertical cylinder contains an ideal gas trapped below a frictionless piston of mass $m$ and area $A$, open to atmospheric pressure $P_0$, with a relaxed spring of constant $K$ attached from the ceiling to the piston. If the gas is heated slowly so the piston rises by $h$, what is the work done by the gas?

<details>
<summary>Show Answer & Explanation</summary>

By quasi-static equilibrium ($F_{\text{net}} = 0$), at height $y$ the gas pressure satisfies $PA = mg + P_0 A + Ky$. Integrating over $y$ from $0$ to $h$ gives:

$$W = \int_0^h (mg + P_0 A + Ky)\,dy = mgh + P_0 A h + \frac{1}{2}Kh^2$$

</details>

**Question 2:** In an adiabatic cylinder of cross-sectional area $A$, an ideal gas ($\gamma = \frac{5}{3}$) is in equilibrium at pressure $P_0$ and volume $V_0$ beneath a piston of mass $m$ (with no external springs). What is the time period of small vertical oscillations of the piston?

<details>
<summary>Show Answer & Explanation</summary>

For small adiabatic displacements, the gas acts as a spring with stiffness $K_{\text{gas}} = \frac{\gamma P_0 A^2}{V_0}$. Therefore, the time period is:

$$T = 2\pi\sqrt{\frac{m}{K_{\text{gas}}}} = 2\pi\sqrt{\frac{m V_0}{\gamma P_0 A^2}} = 2\pi\sqrt{\frac{3 m V_0}{5 P_0 A^2}}$$

</details>

**Question 3:** A horizontal cylinder closed at both ends is divided into two equal chambers ($P_0, V_0, T$) by a movable piston. If the piston is moved slowly and isothermally until the larger volume is $\eta = 3$ times the smaller volume, what is the external work required?

<details>
<summary>Show Answer & Explanation</summary>

Using $W_{\text{ext}} = P_0 V_0 \ln\left[\frac{(1+\eta)^2}{4\eta}\right]$ with $\eta = 3$:

$$W_{\text{ext}} = P_0 V_0 \ln\left[\frac{(1+3)^2}{4 \times 3}\right] = P_0 V_0 \ln\left(\frac{16}{12}\right) = P_0 V_0 \ln\left(\frac{4}{3}\right)$$

</details>

