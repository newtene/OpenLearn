---
deckId: "jee-physics-experimental-physics-screw-gauge-deck-01"
lessonId: "jee-physics-experimental-physics-screw-gauge"
title: "Screw Gauge Flashcards"
subject: "Physics"
chapter: "Experimental Physics"
description: "High-yield flashcards covering screw gauge principle, construction, pitch, least count, zero error, measurements, and common traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [screw-gauge, definition, principle]
- **Source:** screw-gauge.md
- **Asset:** assets/micrometer-parts.webp

**Front:** What is the primary physical principle underlying the operation of a micrometer screw gauge?

**Hint:** Think about how rotational motion of a cap or screw is converted into linear motion.

**Solution:**
**Answer:** The translational (linear) motion of the screw is directly proportional to the total rotation of the screw head, where each complete rotation advances or retracts the screw by an identical fixed axial distance.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [screw-gauge, construction, parts]
- **Source:** screw-gauge.md
- **Asset:** assets/micrometer-parts.webp

**Front:** What is the specific function of the ratchet stop ($R$) in a screw gauge?

**Hint:** It relates to applying appropriate force when gripping an object between the anvil and spindle.

**Solution:**
**Answer:** The ratchet slips once gentle contact is made with the object, preventing over-tightening and ensuring consistent clamping pressure without crushing or deforming delicate samples.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [screw-gauge, construction, parts]
- **Source:** screw-gauge.md
- **Asset:** assets/micrometer-parts.webp

**Front:** What are the roles of the fixed stud (anvil $P$) and the movable spindle ($Q$) in a screw gauge?

**Hint:** Consider how the sample is held during measurement.

**Solution:**
**Answer:** 
1. The anvil ($P$) provides a rigid, flat fixed surface on one arm of the U-frame against which the object rests.
2. The movable spindle ($Q$) is the flat end of the screw shaft that moves toward or away from $P$ to securely grip the object.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [screw-gauge, formula, pitch]
- **Source:** screw-gauge.md
- **Asset:** assets/screw-pitch.webp

**Front:** Write the general formula for calculating the pitch of a screw gauge in terms of translational distance and rotations.

**Hint:** Pitch is the linear advance per single complete revolution.

**Solution:**
**Answer:** $\text{Pitch} = \frac{\text{Distance moved by the screw}}{\text{Number of complete rotations of the cap}}$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [screw-gauge, formula, least-count]
- **Source:** screw-gauge.md
- **Asset:** assets/screw-pitch.webp

**Front:** What is the standard formula for the least count ($\text{LC}$) of a screw gauge?

**Hint:** It combines the pitch and the number of divisions on the rotating cap scale.

**Solution:**
**Answer:** $\text{LC} = \frac{\text{Pitch}}{\text{Total number of divisions on the cap scale}}$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [screw-gauge, formula, measurement]
- **Source:** screw-gauge.md

**Front:** State the complete formula used to calculate the observed length or thickness $L_{\text{observed}}$ measured by a screw gauge.

**Hint:** It combines the main scale reading and the circular head scale reading.

**Solution:**
**Answer:** $L_{\text{observed}} = n \times \text{Pitch} + f \times \text{LC}$, where $n$ is the main scale reading and $f$ is the coinciding circular cap division.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [screw-gauge, formula, zero-error]
- **Source:** screw-gauge.md

**Front:** Write the formula relating true length ($L_{\text{true}}$), observed length ($L_{\text{observed}}$), and zero error.

**Hint:** Zero error must always be removed with its proper sign.

**Solution:**
**Answer:** $L_{\text{true}} = L_{\text{observed}} - (\text{Zero Error}) = L_{\text{observed}} + \text{Zero Correction}$

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [screw-gauge, derivation, least-count]
- **Source:** screw-gauge.md

**Front:** Derive the least count in centimeters for a screw gauge where $10$ complete rotations advance the screw by $5\text{ mm}$ and the cap has $100$ divisions.

**Hint:** First find pitch in mm, convert to cm, then divide by cap divisions.

**Solution:**
**Answer:** 
1. $\text{Pitch} = \frac{5\text{ mm}}{10} = 0.5\text{ mm} = 0.05\text{ cm}$.
2. $\text{LC} = \frac{0.05\text{ cm}}{100} = 0.0005\text{ cm}$ (or $0.005\text{ mm}$).

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [screw-gauge, derivation, cap-divisions]
- **Source:** screw-gauge.quiz.json

**Front:** Derive the number of cap scale divisions required if a screw gauge has a pitch of $0.5\text{ mm}$ and must achieve a least count of $0.0025\text{ mm}$.

**Hint:** Rearrange the least count equation to solve for total cap divisions $N$.

**Solution:**
**Answer:** 
1. $\text{LC} = \frac{\text{Pitch}}{N} \implies N = \frac{\text{Pitch}}{\text{LC}}$.
2. Substitute values: $N = \frac{0.5\text{ mm}}{0.0025\text{ mm}} = 200$ divisions.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [screw-gauge, application, measurement-technique]
- **Source:** screw-gauge.md

**Front:** Why must readings when measuring a wire's diameter be taken in two mutually perpendicular directions at several places?

**Hint:** Real objects like drawn wires are rarely perfectly symmetrical or uniform.

**Solution:**
**Answer:** To account for potential cross-sectional ellipticity (non-uniformity) and local thickness variations along the length of the wire.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [screw-gauge, application, backlash-error]
- **Source:** screw-gauge.md

**Front:** What is backlash error in a screw gauge, and how is it experimentally avoided?

**Hint:** It arises from mechanical play when reversing the direction of rotation of the screw.

**Solution:**
**Answer:** 
1. Backlash error is play between the screw threads and the fixed nut when direction is reversed.
2. It is avoided by always turning the screw in the same rotational direction when taking final measurements.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [screw-gauge, application, zero-error]
- **Source:** screw-gauge.md

**Front:** Describe how to determine whether a screw gauge has a positive zero error when the gap is fully closed.

**Hint:** Look at the relative position of the cap's zero mark and the sleeve's reference graduation line.

**Solution:**
**Answer:** When the stud and spindle are in contact, if the zero mark of the circular cap lies **below** the reference line of graduation, the zero error is positive.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [screw-gauge, comparison, precision]
- **Source:** screw-gauge.md

**Front:** Compare the typical least counts and precision of Vernier callipers versus a micrometer screw gauge.

**Hint:** Which instrument resolves finer fractional parts of a millimeter?

**Solution:**
**Answer:** 
1. Vernier callipers typically have a least count of $0.01\text{ cm}$ ($0.1\text{ mm}$).
2. A screw gauge achieves higher precision with a typical least count of $0.001\text{ cm}$ ($0.01\text{ mm}$ or $0.005\text{ mm}$).

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [screw-gauge, comparison, zero-error-signs]
- **Source:** screw-gauge.md

**Front:** Contrast positive zero error and negative zero error in terms of cap scale position and the resulting correction sign.

**Hint:** Think about whether the scale reads too high or too low when closed.

**Solution:**
**Answer:** 
1. Positive error: Cap zero is below graduation; error is $+k \times \text{LC}$, correction is negative.
2. Negative error: Cap zero is above graduation; error is $-k \times \text{LC}$, correction is positive.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [screw-gauge, trap, negative-zero-error]
- **Source:** screw-gauge.md

**Front:** Trap: A screw gauge with $100$ cap divisions shows the $97\text{th}$ division coinciding with the graduation line when closed (zero above line). What is the correct zero error?

**Hint:** Do not use $97$ directly; count distance from the $0/100$ mark.

**Solution:**
**Answer:** 
1. The cap zero is $100 - 97 = 3$ divisions above the reference line.
2. Therefore, $\text{Zero Error} = -3 \times \text{LC}$ (not $-97 \times \text{LC}$).

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [screw-gauge, trap, unit-conversion]
- **Source:** screw-gauge.md

**Front:** Trap: Why is adding main scale readings in millimeters directly to cap scale readings multiplied by LC in centimeters an error?

**Hint:** Dimensional consistency requires all terms in an addition to share identical units.

**Solution:**
**Answer:** It leads to severe dimensional mismatch; both pitch contribution ($n \times \text{Pitch}$) and cap contribution ($f \times \text{LC}$) must be converted to the exact same unit ($\text{mm}$ or $\text{cm}$) before summing.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [screw-gauge, diagram, construction]
- **Source:** screw-gauge.md
- **Asset:** assets/micrometer-parts.webp

**Front:** Refer to `assets/micrometer-parts.webp`: Which part of the screw gauge carries the main scale (pitch scale) along the axial barrel?

**Hint:** It is the stationary cylindrical barrel surrounding the screw.

**Solution:**
**Answer:** The sleeve (or barrel/nut, labeled $M$), which carries the longitudinal reference line of graduation and main scale markings.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [screw-gauge, diagram, pitch]
- **Source:** screw-gauge.md
- **Asset:** assets/screw-pitch.webp

**Front:** Refer to `assets/screw-pitch.webp`: What physical distance does the pitch represent between adjacent threads?

**Hint:** Look at the parallel helical thread ridges along the screw shaft axis.

**Solution:**
**Answer:** The axial linear distance between two consecutive thread crests (or corresponding points) of the screw.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [screw-gauge, quiz, numerical]
- **Source:** screw-gauge.quiz.json

**Front:** A screw gauge has a pitch of $0.5\text{ mm}$ and $100$ cap divisions (zero error = $0$). If the main scale reads $3$ divisions and the $24\text{th}$ cap division coincides, find the total thickness.

**Hint:** Compute $\text{LC} = \frac{0.5}{100}\text{ mm}$ and apply $L = 3 \times 0.5 + 24 \times \text{LC}$.

**Solution:**
**Answer:** 
1. $\text{LC} = 0.005\text{ mm}$.
2. $L = 3(0.5\text{ mm}) + 24(0.005\text{ mm}) = 1.5\text{ mm} + 0.120\text{ mm} = 1.620\text{ mm}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [screw-gauge, quiz, zero-correction]
- **Source:** screw-gauge.quiz.json

**Front:** A screw gauge ($\text{LC} = 0.001\text{ cm}$) has negative zero error with the $97\text{th}$ division coinciding when closed. If the observed measurement is $0.242\text{ cm}$, calculate the true reading.

**Hint:** Find zero error first ($3$ divisions above $\implies -0.003\text{ cm}$), then apply correction.

**Solution:**
**Answer:** 
1. $\text{Zero Error} = -3 \times 0.001\text{ cm} = -0.003\text{ cm}$.
2. $L_{\text{true}} = 0.242\text{ cm} - (-0.003\text{ cm}) = 0.245\text{ cm}$.
