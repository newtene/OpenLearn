---
deckId: "jee-physics-work-power-energy-energy-and-work-kinetic-energy-theorem-deck-02"
lessonId: "jee-physics-work-power-energy-energy-and-work-kinetic-energy-theorem"
title: "Energy and the Work Kinetic Energy Theorem - Deck 2"
subject: "Physics"
chapter: "Work Power Energy"
description: "Covers reference frame dependency, non-inertial frames and pseudo forces, internal forces, pendulum in accelerating trolleys, and wedge-block normal work."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [reference-frames, definition, work]
- **Source:** reference-frames

**Front:** Why do work and kinetic energy depend on the choice of reference frame?

**Hint:** Think about how displacement and velocity measurements change when observed from a moving vehicle versus the ground.

**Solution:**
**Answer:** 
1. Both work and kinetic energy depend on displacement and velocity vectors respectively.
2. Because displacement and velocity are frame-dependent kinematics quantities, work and kinetic energy values also change across different reference frames.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [pseudo-force, non-inertial, definition]
- **Source:** reference-frames

**Front:** How can the Work-Kinetic Energy Theorem be correctly applied in a non-inertial (accelerating) reference frame?

**Hint:** You must account for the inertial acceleration of the frame by introducing an effective force.

**Solution:**
**Answer:** 
1. By including the work done by the **pseudo force** ($-ma_0$) alongside real forces.
2. Equation: $W_{\text{real}} + W_{\text{pseudo}} = \Delta K_{\text{frame}}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [internal-forces, definition, system]
- **Source:** reference-frames

**Front:** What is a key property of the total work done by internal forces in a rigid system across different reference frames?

**Hint:** Consider whether relative positions change along internal interaction lines.

**Solution:**
**Answer:** 
1. While individual force work is frame-dependent, the **total work done by an internal force** on a rigid system is independent of the reference frame.
2. If particle separation along the internal force line remains constant (e.g. rigid contact or string), internal work sums to zero.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, non-inertial, wke-theorem]
- **Source:** reference-frames

**Front:** Write the expanded work-energy relation for a particle observed in a non-inertial frame accelerating with $a_0$.

**Hint:** Total work includes real force work plus pseudo force work $-ma_0$.

**Solution:**
**Answer:** 
1. Formula: $\Sigma W_{\text{real}} + \int (-ma_0) \cdot d\vec{s} = \Delta KE_{\text{frame}}$.
2. This ensures the WKE theorem holds in accelerating frames.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, pendulum, trolley]
- **Source:** worked-examples

**Front:** What is the formula for the maximum angular displacement $\theta_m$ of a pendulum inside a trolley accelerating horizontally with $a_0$?

**Hint:** Derived from trolley-frame equilibrium equating gravity and pseudo force torques: $\tan(\theta_m/2) = a_0/g$.

**Solution:**
**Answer:** 
1. Formula: $\theta_m = 2\tan^{-1}\left(\frac{a_0}{g}\right)$.
2. Relates trolley acceleration $a_0$ and gravity $g$ directly to max swing angle.

---

## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [formula, spring, equilibrium]
- **Source:** worked-examples

**Front:** A block of mass $m$ hangs with $4m$ from a spring of constant $k$. When $4m$ suddenly falls away, what is the total upward rise of block $m$?

**Hint:** Initial extension is $5mg/k$, and upward overshoot from natural length is $3mg/k$.

**Solution:**
**Answer:** 
1. Total rise formula: $\Delta y = \frac{5mg}{k} + \frac{3mg}{k} = \frac{8mg}{k}$.
2. Combines initial equilibrium stretch and subsequent oscillation amplitude.

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [formula, pulley, work-energy]
- **Source:** worked-examples

**Front:** In a pulley system where $m_1$ is on a movable pulley and $m_2$ on a free end, what is descending speed $v$ after descent $h$?

**Hint:** System kinetic energy is $\frac{1}{4}m_1 v^2 + \frac{1}{2}m_2 v^2$, equated to net gravity work $(2m_2 - m_1)gh/2$.

**Solution:**
**Answer:** 
1. Formula: $v = \sqrt{\frac{8m_2 - 4m_1}{4m_2 + m_1}gh}$.
2. Derived by equating system gravity work to total kinetic energy using string constraints.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, wedge-block, normal-force]
- **Source:** worked-examples

**Front:** What is the work done by the normal reaction on a movable wedge of mass $M$ when a block of mass $m$ descends vertically by $h$?

**Hint:** Equals the kinetic energy acquired by the wedge: $\frac{1}{2}MV^2 = \frac{1}{2}M\left(\frac{mv_x}{M+m}\right)^2$.

**Solution:**
**Answer:** 
1. Formula: $W_{N \text{ on wedge}} = \frac{1}{2}M\left(\frac{mv_x}{M+m}\right)^2 > 0$.
2. The normal reaction does positive work on the movable wedge by pushing it in its direction of motion.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, pendulum, non-inertial]
- **Source:** worked-examples

**Front:** Outline the derivation for the maximum angular displacement $\theta_m$ of a pendulum in a horizontally accelerating trolley ($a_0$).

**Hint:** Use trolley frame where $\Delta KE = 0$, balancing gravity work $-mg\ell(1-\cos\theta_m)$ and pseudo force work $+ma_0\ell\sin\theta_m$.

**Solution:**
**Answer:** 
1. Set $\Delta KE = 0$ in trolley frame: $-mg\ell(1 - \cos\theta_m) + ma_0\ell\sin\theta_m = 0$.
2. Use half-angle identities: $g(2\sin^2\frac{\theta_m}{2}) = a_0(2\sin\frac{\theta_m}{2}\cos\frac{\theta_m}{2})$.
3. Simplify to $\tan\frac{\theta_m}{2} = \frac{a_0}{g} \implies \theta_m = 2\tan^{-1}\left(\frac{a_0}{g}\right)$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, internal-forces, wedge]
- **Source:** worked-examples

**Front:** Explain why the net work done by the internal normal reaction between a block and a movable wedge on the combined system is zero.

**Hint:** Normal reaction is an internal force pair, and the contact separation along the normal is identically zero.

**Solution:**
**Answer:** 
1. Normal reaction $N$ and $-N$ act between block and wedge as an internal action-reaction pair.
2. The relative displacement along the line of action of normal force is zero because they remain in contact.
3. Therefore, $W_{N \text{ on block}} + W_{N \text{ on wedge}} = 0$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, reference-frames, work]
- **Source:** worked-examples

**Front:** A $2\text{ kg}$ block is dragged by $20\text{ N}$ on a smooth surface for $1\text{ s}$. What is the work done as observed by an observer $A$ moving at constant $10\text{ m/s}$ in the force direction?

**Hint:** Initial relative velocity is $u_{\text{rel}} = -10\text{ m/s}$ and final relative velocity is $v_{\text{rel}} = 0$.

**Solution:**
**Answer:** 
1. Initial relative velocity $u_{\text{rel}} = 0 - 10 = -10\text{ m/s}$; final relative velocity $v_{\text{rel}} = 10 - 10 = 0$.
2. Apply WKE theorem in frame $A$: $W_A = \frac{1}{2}(2)(0)^2 - \frac{1}{2}(2)(-10)^2 = -100\text{ J}$.
3. Work is negative because the block decelerates relative to observer $A$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, pendulum, trolley]
- **Source:** worked-examples

**Front:** What is the maximum swing angle $\theta_m$ of a pendulum inside a trolley whose horizontal acceleration equals gravity ($a_0 = g$)?

**Hint:** Substitute $a_0 = g$ into $\tan(\theta_m/2) = a_0/g$.

**Solution:**
**Answer:** 
1. Formula: $\tan\frac{\theta_m}{2} = \frac{g}{g} = 1$.
2. Therefore, $\frac{\theta_m}{2} = 45^\circ$, which gives $\theta_m = 90^\circ$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [application, wedge-block, normal-force]
- **Source:** worked-examples

**Front:** For a block sliding down a movable wedge, how does the net work done on the block compare to $mgh$?

**Hint:** Normal reaction on the block does negative work, so net work $W_{\text{net}} = mgh + W_{N \text{ on block}}$ is less than $mgh$.

**Solution:**
**Answer:** 
1. Gravity does $+mgh$ work on the block.
2. Normal reaction does negative work on the block ($W_{N \text{ on block}} < 0$) because energy is transferred to the movable wedge.
3. Thus, net work on the block is strictly less than $mgh$ in magnitude.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, internal-forces, string]
- **Source:** reference-frames

**Front:** Why does tension in an ideal inextensible string do zero net work on a connected two-block system?

**Hint:** Tension forces are internal, and string length between blocks is constant.

**Solution:**
**Answer:** 
1. Tension acts as internal action-reaction pairs with equal magnitudes pulling both connected bodies.
2. Because the string is inextensible, work done by tension on one body is exactly equal and opposite to work done on the other.
3. Net internal work by tension on the system is identically zero.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, reference-frames, work]
- **Source:** reference-frames

**Front:** Compare the work done by an applied force on a body as measured in the ground inertial frame versus a moving inertial frame ($A$).

**Hint:** Displacement depends on frame velocity, so $W = \vec{F} \cdot \Delta\vec{s}$ yields different numerical values.

**Solution:**
**Answer:** 
1. In the ground frame, displacement $\Delta s_{\text{ground}}$ determines $W_{\text{ground}}$.
2. In moving frame $A$, displacement $\Delta s_A$ differs by relative motion, yielding different work values ($W_A \neq W_{\text{ground}}$).
3. Both frames correctly validate the WKE theorem using their respective frame-dependent kinetic energy changes.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, normal-force, wedge]
- **Source:** worked-examples

**Front:** Contrast the work done by the normal reaction on a block resting on a fixed inclined plane versus a movable wedge.

**Hint:** Fixed plane has zero displacement perpendicular to normal, whereas movable wedge moves horizontally.

**Solution:**
**Answer:** 
1. **Fixed plane:** Normal reaction is perpendicular to the fixed surface, so displacement is zero along $N \implies W_N = 0$.
2. **Movable wedge:** The wedge moves horizontally, so normal reaction does non-zero work ($W_{N \text{ on wedge}} > 0$ and $W_{N \text{ on block}} < 0$).

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, non-inertial, pseudo-force]
- **Source:** common-mistakes

**Front:** What common trap occurs when applying the Work-Kinetic Energy Theorem inside an accelerating elevator or trolley?

**Hint:** Forgetting that real forces alone do not account for kinetic energy changes in a non-inertial frame.

**Solution:**
**Answer:** 
1. *Wrong:* Applying $W_{\text{real}} = \Delta K_{\text{frame}}$ directly in an accelerating frame.
2. *Right:* You must include the work done by the pseudo force ($-ma_0$) along with real forces ($W_{\text{real}} + W_{\text{pseudo}} = \Delta K_{\text{frame}}$).

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, normal-force, work]
- **Source:** common-mistakes

**Front:** Why is assuming normal reaction always performs zero work a dangerous trap in mechanics?

**Hint:** Think about contact surfaces that accelerate or move parallel to displacement components.

**Solution:**
**Answer:** 
1. Normal reaction does zero work *only* when the point of application has zero displacement along the normal direction (e.g. stationary surfaces).
2. When contact surfaces move (like movable wedges or accelerating elevators), normal reaction can and does perform positive or negative work.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Asset:** content/jee/physics/mathematics-in-physics/assets/inclined-plane-fbd.webp
- **Tags:** [diagram, inclined-plane, fbd]
- **Source:** worked-examples

**Front:** According to the inclined plane FBD diagram, which forces act on a block on an inclined plane and which one does zero work?

**Hint:** Normal reaction is perpendicular to displacement along the incline.

**Solution:**
**Answer:** 
1. Forces acting are gravity ($mg$), normal reaction ($N$), and kinetic friction ($f_k$).
2. Normal reaction $N$ is perpendicular to displacement along the incline, so $W_N = 0$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, wedge-block, practice]
- **Source:** lesson-quiz

**Front:** A block slides down a smooth movable wedge starting from rest. During vertical descent $h$, what is true about normal reaction work?

**Hint:** Normal reaction does positive work on the wedge and negative work on the block, summing to zero.

**Solution:**
**Answer:** 
1. Normal reaction does positive work on the wedge ($\Delta K_{\text{wedge}} > 0$).
2. Normal reaction does negative work on the block equal in magnitude to wedge kinetic energy.
3. Their sum is zero, and net work on the block is less than $mgh$.
