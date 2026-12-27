# Law of Radioactive Decay, Activity, and Half-Life

## Introduction

Radioactive decay is one of nature's most reliable clocks. Whether geologists are dating ancient rocks to billions of years, doctors are calibrating medical isotopes for imaging, or physicists are measuring how fast an unstable sample transforms, every calculation traces back to a single statistical law discovered by Rutherford and Soddy.

Think of a large room full of people, each flipping a fair coin once every minute and leaving the room if they get heads. You can never predict *which* specific person will leave in the next minute, yet you know with high precision that roughly half the people currently in the room will leave during each minute. As the crowd shrinks, the *number* of people leaving per minute also shrinks proportionally. Unstable atomic nuclei behave in the exact same way: each nucleus has a fixed probability of decaying per unit time, completely independent of its age or how many neighbors surround it.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic nuclear notation ($^A_Z X$), exponential and logarithmic functions ($e^x$ and $\ln x$), and elementary integral calculus ($\int \frac{dx}{x}$ and integration by parts).

## Statistical Law of Radioactive Decay

Why does a sample of uranium take billions of years to decay while a sample of gold-198 decays in days? The answer lies in how likely each individual nucleus is to disintegrate in a given second.

![Exponential decay curves plotted for multiple decay constants](assets/decay-constant-comparison.webp)
*Figure: Comparison of exponential decay curves for different decay constants: larger decay constants produce steeper drops in the remaining quantity over time.*

In a radioactive sample containing $N$ active (undecayed) nuclei at time $t$, Rutherford and Soddy's statistical law states that the rate of radioactive decay is directly proportional to the number of active nuclei present at that instant:

$$
\frac{dN}{dt} \propto N
$$

Introducing a proportionality constant $\lambda$ and a minus sign (because $N$ decreases as time $t$ increases), we obtain the differential equation of radioactive decay:

$$
\frac{dN}{dt} = -\lambda N
$$

Here, $\lambda$ is called the **decay constant** of the radioactive substance.

- **SI unit:** $\text{s}^{-1}$ (per second).
- **Physical independence:** $\lambda$ is a characteristic property of the specific nuclide. It is different for different radioactive substances, and it does **not** depend on the amount of substance present or on time.
- **Measure of instability:** If two radioactive substances have decay constants $\lambda_1$ and $\lambda_2$ such that $\lambda_1 > \lambda_2$, then the first substance decays faster it is **more radioactive** (and **less stable**) than the second one.

## Exponential Decay Derivation and Graphs

Knowing the *rate* at which nuclei disappear at any instant is useful, but in practice we want a formula that tells us directly how many nuclei remain after a given time $t$. We can find this by integrating the differential equation.

Consider a parent nucleus $A$ decaying into a daughter nucleus $B$ with decay constant $\lambda$:

$$
A \xrightarrow{\lambda} B
$$

At $t = 0$, suppose there are $N_0$ active nuclei of $A$ and $0$ nuclei of $B$. At a later time $t$, let $N$ be the number of active nuclei of $A$ remaining, and $N'$ be the number of nuclei of $A$ that have decayed (which equals the number of nuclei of $B$ formed).

### Deriving the Number of Active Nuclei

Starting from the rate of decay of $A$:

$$
-\frac{dN}{dt} = \lambda N
$$

Separating the variables $N$ and $t$, and integrating from the initial state ($t = 0, N = N_0$) to the state at time $t$:

$$
-\int_{N_0}^{N} \frac{dN}{N} = \int_{0}^{t} \lambda \, dt
$$

Evaluating both integrals gives:

$$
-[\ln N]_{N_0}^{N} = \lambda t \implies \ln\left(\frac{N}{N_0}\right) = -\lambda t
$$

Exponentiating both sides yields the **exponential decay law**:

$$
N = N_0 e^{-\lambda t}
$$

### Deriving the Number of Decayed Nuclei

Since every nucleus of $A$ that disappears becomes a nucleus of $B$, the number of decayed nuclei $N'$ at time $t$ is simply the initial number minus the remaining active nuclei:

$$
N' = N_0 - N = N_0 - N_0 e^{-\lambda t}
$$

$$
N' = N_0\left(1 - e^{-\lambda t}\right)
$$

### Comparing the Graphs of Active and Decayed Nuclei

At $t = 0$, the active population starts at its maximum $N = N_0$ and falls exponentially toward zero as $t \to \infty$, never quite reaching zero in finite time. Conversely, the decayed population $N'$ starts at $0$ and rises exponentially, approaching $N_0$ asymptotically as $t \to \infty$. At every instant, their sum remains constant: $N + N' = N_0$.

| Time ($t$) | Active Nuclei Remaining ($N$) | Decayed Nuclei ($N' = N_0 - N$) |
| :--- | :--- | :--- |
| $0$ | $N_0$ | $0$ |
| $t_{1/2}$ | $\frac{N_0}{2}$ | $\frac{N_0}{2}$ |
| $2t_{1/2}$ | $\frac{N_0}{4}$ | $\frac{3N_0}{4}$ |
| $3t_{1/2}$ | $\frac{N_0}{8}$ | $\frac{7N_0}{8}$ |
| $t \to \infty$ | $0$ | $N_0$ |

## Half-Life ($T_{1/2}$)

Because an exponential curve never actually hits zero, it makes no sense to ask for the "total lifetime" of a radioactive sample. Instead, physicists measure how fast a substance decays by asking: *how long does it take for half of the active nuclei to disappear?*

![Exponential decay curve showing successive half-life intervals](assets/half-life-intervals.webp)
*Figure: Exponential decay illustrated across successive half-life intervals, where the remaining number of active nuclei halves after each half-life.*

The **half-life** ($T_{1/2}$ or $t_{1/2}$) is defined as the time in which the number of active nuclei becomes half of its initial value.

### Deriving the Half-Life Formula

Substitute $N = \frac{N_0}{2}$ and $t = t_{1/2}$ into the exponential decay law $N = N_0 e^{-\lambda t}$:

$$
\frac{N_0}{2} = N_0 e^{-\lambda t_{1/2}}
$$

Dividing both sides by $N_0$ and taking the natural logarithm:

$$
\frac{1}{2} = e^{-\lambda t_{1/2}} \implies e^{\lambda t_{1/2}} = 2 \implies \lambda t_{1/2} = \ln 2
$$

$$
t_{1/2} = \frac{\ln 2}{\lambda} = \frac{0.693}{\lambda}
$$

### Nuclei Remaining After $n$ Half-Lives

Suppose a total time $t$ corresponds to $n$ half-lives, so that $t = n t_{1/2}$, or equivalently $n = \frac{t}{t_{1/2}}$. Note that $n$ **need not be an integer** it can be any positive real number, including a fraction.

Substituting $t = n t_{1/2} = n \frac{\ln 2}{\lambda}$ into $N = N_0 e^{-\lambda t}$:

$$
N = N_0 e^{-\lambda n \left(\frac{\ln 2}{\lambda}\right)} = N_0 e^{-n \ln 2} = N_0 e^{\ln(2^{-n})} = N_0 (2)^{-n}
$$

$$
N = N_0 \left(\frac{1}{2}\right)^n = \frac{N_0}{2^n}
$$

You can visualize this as successive halving:

$$
N_0 \xrightarrow{\text{after 1st } t_{1/2}} \frac{N_0}{2} \xrightarrow{2} N_0\left(\frac{1}{2}\right)^2 \xrightarrow{3} N_0\left(\frac{1}{2}\right)^3 \cdots \xrightarrow{n} N_0\left(\frac{1}{2}\right)^n
$$

## Activity ($A$ or $R$) and Specific Activity

In a laboratory, you cannot count individual atoms one by one. Instead, a radiation detector clicks each time a nucleus decays, directly measuring the *rate* of disintegrations.

**Activity** (denoted by $A$ or $R$) is defined as the rate of radioactive decay of nuclei:

$$
A = \lambda N
$$

If the radioactive substance changes *only* due to decay (and not because new nuclei are being added or removed externally), then:

$$
A = -\frac{dN}{dt}
$$

Substituting $N = N_0 e^{-\lambda t}$ into $A = \lambda N$ shows that activity also decays exponentially with the exact same decay constant $\lambda$:

$$
A = \lambda N_0 e^{-\lambda t} = A_0 e^{-\lambda t}
$$

where $A_0 = \lambda N_0$ is the initial activity at $t = 0$. Consequently, activity also halves after every half-life: $A = \frac{A_0}{2^n}$.

### Units of Activity

- **SI unit:** **becquerel ($\text{Bq}$)**, where $1\text{ Bq} = 1\text{ dps}$ (disintegration per second).
- **Popular (traditional) unit:** **curie ($\text{Ci}$)**, defined as the activity of $1\text{ g}$ of Radium:

$$
1\text{ Ci} = 3.7 \times 10^{10}\text{ dps} = 3.7 \times 10^{10}\text{ Bq}
$$

### Specific Activity

**Specific activity** is defined as the activity per unit mass of the radioactive substance:

$$
\text{Specific Activity} = \frac{A}{m}
$$

## Average Life ($T_{\text{avg}}$)

Individual nuclei in a sample decay at different times some decay almost immediately ($t \approx 0$), while others survive for a very long time ($t \to \infty$). What is the *average* age at which a nucleus decays?

![Radioactive decay curve relating half-life and average lifetime](assets/activity-and-mean-life.webp)
*Figure: Radioactive decay as a function of time, showing the percentage of initial particles or activity remaining and the relationship between half-life and average lifetime.*

The **average life** (or mean life, $T_{\text{avg}}$ or $t_{\text{av}}$) is the sum of the ages of all $N_0$ nuclei divided by the total initial number of nuclei $N_0$.

### Integral Derivation of Average Life

In a small time interval between $t$ and $t + dt$, the number of nuclei that decay is $|dN| = \lambda N \, dt = \lambda N_0 e^{-\lambda t} \, dt$. Each of these nuclei lived for an age $t$ before decaying. Summing (integrating) $t \cdot |dN|$ from $t = 0$ to $t = \infty$ and dividing by $N_0$:

$$
T_{\text{avg}} = \frac{\text{Sum of ages of all the nuclei}}{N_0} = \frac{\int_{0}^{\infty} \lambda N_0 e^{-\lambda t} \cdot t \, dt}{N_0} = \int_{0}^{\infty} \lambda t e^{-\lambda t} \, dt
$$

Applying integration by parts with $u = t$ ($du = dt$) and $dv = \lambda e^{-\lambda t} \, dt$ ($v = -e^{-\lambda t}$):

$$
T_{\text{avg}} = \left[-t e^{-\lambda t}\right]_{0}^{\infty} - \int_{0}^{\infty} \left(-e^{-\lambda t}\right) dt
$$

At $t \to \infty$, $t e^{-\lambda t} \to 0$, and at $t = 0$, $t e^{-\lambda t} = 0$, so the boundary term vanishes. Evaluating the remaining integral:

$$
T_{\text{avg}} = \int_{0}^{\infty} e^{-\lambda t} \, dt = \left[-\frac{e^{-\lambda t}}{\lambda}\right]_{0}^{\infty} = 0 - \left(-\frac{1}{\lambda}\right) = \frac{1}{\lambda}
$$

Notice how average life compares with half-life: since $t_{1/2} = \frac{0.693}{\lambda}$ and $T_{\text{avg}} = \frac{1}{\lambda}$, we have $T_{\text{avg}} = \frac{t_{1/2}}{0.693} \approx 1.44 \, t_{1/2}$. The average life is always longer than the half-life because the long-lived tail of nuclei pulls the mean upward.

## Progressive Worked Examples

### Example 1: Active Nuclei Remaining After Two Half-Lives

A radioactive sample has $6.0 \times 10^{18}$ active nuclei at a certain instant. How many of these nuclei will still be in the same active state after two half-lives?

**Idea / Strategy:** Use the discrete half-life relation $N = N_0 \left(\frac{1}{2}\right)^n$ with $n = 2$.

**Step 1:** Identify the given quantities.
- Initial number of active nuclei: $N_0 = 6.0 \times 10^{18}$
- Number of half-lives elapsed: $n = 2$

**Step 2:** Apply the half-life formula. In one half-life, the number of active nuclei reduces to half the original number, so in two half-lives it reduces to $\left(\frac{1}{2}\right) \times \left(\frac{1}{2}\right)$ of the original number:

$$
N = N_0 \left(\frac{1}{2}\right)^2 = 6.0 \times 10^{18} \times \frac{1}{2} \times \frac{1}{2} = 1.5 \times 10^{18}
$$

**Answer:** $1.5 \times 10^{18}$ active nuclei will remain after two half-lives.

### Example 2: Estimating the Age of an Ancient Rock

The number of $^{238}\text{U}$ atoms in an ancient rock equals the number of $^{206}\text{Pb}$ atoms. The half-life of decay of $^{238}\text{U}$ is $4.5 \times 10^9\text{ y}$. Estimate the age of the rock assuming that all the $^{206}\text{Pb}$ atoms are formed from the decay of $^{238}\text{U}$.

**Idea / Strategy:** Compare the remaining parent nuclei ($^{238}\text{U}$) to the decayed nuclei ($^{206}\text{Pb}$) to determine how many half-lives have passed.

**Step 1:** Relate the current atoms to the initial $^{238}\text{U}$ population. Since every decayed $^{238}\text{U}$ atom becomes a $^{206}\text{Pb}$ atom, the initial number of $^{238}\text{U}$ atoms was:

$$
N_0 = N_{\text{U}} + N_{\text{Pb}}
$$

**Step 2:** Use the given condition $N_{\text{U}} = N_{\text{Pb}}$:

$$
N_{\text{U}} = \frac{N_0}{2}
$$

**Step 3:** Determine the elapsed time. Since half of the original $^{238}\text{U}$ atoms have decayed, exactly one half-life has passed:

$$
t = t_{1/2} = 4.5 \times 10^9\text{ y}
$$

**Answer:** The estimated age of the rock is $4.5 \times 10^9\text{ y}$.

### Example 3: Activity of a Microgram Sample of Copper-64

The decay constant for the radioactive nuclide $^{64}\text{Cu}$ is $1.516 \times 10^{-5}\text{ s}^{-1}$. Find the activity of a sample containing $1\text{ }\mu\text{g}$ of $^{64}\text{Cu}$. Atomic weight of copper $= 63.5\text{ g/mol}$. Neglect the mass difference between the given radioisotope and normal copper.

**Idea / Strategy:** First convert the sample mass into the number of active nuclei $N$ using Avogadro's number ($6 \times 10^{23}\text{ mol}^{-1}$), then compute $A = \lambda N$ in $\text{dps}$ and convert to curies ($\text{Ci}$).

**Step 1:** Find the number of atoms $N$ in $1\text{ }\mu\text{g}$ of copper. Since $63.5\text{ g}$ of copper contains $6 \times 10^{23}$ atoms:

$$
N = \frac{6 \times 10^{23} \times 1\text{ }\mu\text{g}}{63.5\text{ g}} = \frac{6 \times 10^{23} \times 10^{-6}\text{ g}}{63.5\text{ g}} = 9.45 \times 10^{15}
$$

**Step 2:** Calculate the activity in disintegrations per second ($\text{dps}$):

$$
A = \lambda N = \left(1.516 \times 10^{-5}\text{ s}^{-1}\right) \times \left(9.45 \times 10^{15}\right) = 1.43 \times 10^{11}\text{ disintegrations/s}
$$

**Step 3:** Convert from $\text{dps}$ to curies using $1\text{ Ci} = 3.7 \times 10^{10}\text{ dps}$:

$$
A = \frac{1.43 \times 10^{11}}{3.7 \times 10^{10}}\text{ Ci} = 3.86\text{ Ci}
$$

**Answer:** The activity of the $1\text{ }\mu\text{g}$ sample of $^{64}\text{Cu}$ is $3.86\text{ Ci}$.

### Example 4: Fraction of Original Activity Remaining

The half-life of a radioactive nuclide is $20\text{ hours}$. What fraction of original activity will remain after $40\text{ hours}$?

**Idea / Strategy:** Find the number of half-lives $n = \frac{t}{t_{1/2}}$ and use $A = \frac{A_0}{2^n}$.

**Step 1:** Calculate the number of half-lives in $40\text{ hours}$:

$$
n = \frac{t}{t_{1/2}} = \frac{40\text{ hours}}{20\text{ hours}} = 2\text{ half-lives}
$$

**Step 2:** Find the remaining fraction of activity:

$$
A = \frac{A_0}{2^2} = \frac{A_0}{4} \implies \frac{A}{A_0} = \frac{1}{4}
$$

**Answer:** One-fourth ($\frac{1}{4}$) of the original activity will remain after $40\text{ hours}$.

### Example 5: Decay Constant, Average Life, and Activity of Gold-198

The half-life of $^{198}\text{Au}$ is $2.7\text{ days}$. Calculate (a) the decay constant, (b) the average life, and (c) the activity of $1.00\text{ mg}$ of $^{198}\text{Au}$. Take the atomic weight of $^{198}\text{Au}$ to be $198\text{ g/mol}$.

**Idea / Strategy:** Convert $t_{1/2}$ into seconds to find $\lambda$ in SI units, use $T_{\text{avg}} = \frac{1}{\lambda}$ for the average life, and find $N$ from the sample mass to compute $A = \lambda N$ in curies.

**Step 1 (Part a   Decay constant):** Use $t_{1/2} = \frac{\ln 2}{\lambda} = \frac{0.693}{\lambda}$:

$$
\lambda = \frac{0.693}{t_{1/2}} = \frac{0.693}{2.7\text{ days}} = \frac{0.693}{2.7 \times 24 \times 3600\text{ s}} = 2.9 \times 10^{-6}\text{ s}^{-1}
$$

**Step 2 (Part b   Average life):** Use $t_{\text{av}} = \frac{1}{\lambda} = \frac{t_{1/2}}{0.693}$:

$$
t_{\text{av}} = \frac{1}{\lambda} = \frac{2.7\text{ days}}{0.693} = 3.9\text{ days}
$$

**Step 3 (Part c   Activity of $1.00\text{ mg}$):** Since $198\text{ g}$ of $^{198}\text{Au}$ has $6 \times 10^{23}$ atoms, the number of atoms in $1.00\text{ mg}$ ($1.0 \times 10^{-3}\text{ g}$) is:

$$
N = \frac{6 \times 10^{23} \times 1.0\text{ mg}}{198\text{ g}} = \frac{6 \times 10^{23} \times 1.0 \times 10^{-3}\text{ g}}{198\text{ g}} = 3.03 \times 10^{18}
$$

Now compute the activity $A = \lambda N$:

$$
A = \left(2.9 \times 10^{-6}\text{ s}^{-1}\right)\left(3.03 \times 10^{18}\right) = 8.8 \times 10^{12}\text{ disintegrations/s}
$$

Convert to curies:

$$
A = \frac{8.8 \times 10^{12}}{3.7 \times 10^{10}}\text{ Ci} = 240\text{ Ci}
$$

**Answer:** (a) $\lambda = 2.9 \times 10^{-6}\text{ s}^{-1}$, (b) $t_{\text{av}} = 3.9\text{ days}$, (c) $A = 240\text{ Ci}$.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Rate of decay | $\frac{dN}{dt} = -\lambda N$ | $\lambda$ = decay constant ($\text{s}^{-1}$); $N$ = active nuclei |
| Active nuclei at time $t$ | $N = N_0 e^{-\lambda t}$ | $N_0$ = initial active nuclei at $t = 0$ |
| Decayed nuclei at time $t$ | $N' = N_0(1 - e^{-\lambda t})$ | $N'$ = nuclei decayed in time $t$ |
| Half-life | $t_{1/2} = \frac{\ln 2}{\lambda} = \frac{0.693}{\lambda}$ | Time for active nuclei to drop to $N_0/2$ ($\text{s}$, $\text{h}$, $\text{d}$, $\text{y}$) |
| Active nuclei after $n$ half-lives | $N = N_0\left(\frac{1}{2}\right)^n = \frac{N_0}{2^n}$ | $n = \frac{t}{t_{1/2}}$ (can be fractional) |
| Activity | $A = \lambda N = -\frac{dN}{dt} = A_0 e^{-\lambda t}$ | SI unit: $\text{Bq}$ ($1\text{ dps}$); $1\text{ Ci} = 3.7 \times 10^{10}\text{ dps}$ |
| Specific activity | $\text{Specific Activity} = \frac{A}{m}$ | Activity per unit mass ($\text{Bq/kg}$ or $\text{Ci/g}$) |
| Average life | $T_{\text{avg}} = \frac{1}{\lambda} = \frac{t_{1/2}}{0.693}$ | Mean lifetime of a nucleus ($\text{s}$, $\text{h}$, $\text{d}$, $\text{y}$) |

## Common Mistakes and JEE Traps

1. **Thinking all nuclei decay in two half-lives ($2t_{1/2}$):**
   - **Wrong:** "If half the sample decays in $10\text{ days}$, the entire sample will be gone in $20\text{ days}$."
   - **Right:** Each half-life reduces the *remaining* active nuclei by half. After $2t_{1/2}$, $\frac{N_0}{4}$ still remains!

2. **Forgetting to convert $t_{1/2}$ to seconds when calculating activity in $\text{Bq}$ or $\text{Ci}$:**
   - **Wrong:** Using $\lambda = \frac{0.693}{t_{1/2}\text{ (in days)}}$ directly in $A = \lambda N$ and calling the result $\text{dps}$ ($\text{Bq}$).
   - **Right:** Since $1\text{ Bq} = 1\text{ s}^{-1}$ and $1\text{ Ci} = 3.7 \times 10^{10}\text{ s}^{-1}$, you must convert $t_{1/2}$ to seconds so $\lambda$ is in $\text{s}^{-1}$ before computing $A = \lambda N$.

3. **Confusing decayed nuclei ($N'$) with remaining active nuclei ($N$):**
   - **Wrong:** Plugging the number of daughter atoms ($N'$) directly into $N = N_0 e^{-\lambda t}$.
   - **Right:** Always check what the problem gives. If it gives decayed nuclei or daughter atoms, use $N' = N_0(1 - e^{-\lambda t})$ or first find $N = N_0 - N'$.

4. **Assuming $n = \frac{t}{t_{1/2}}$ must be an integer:**
   - **Wrong:** Thinking $N = \frac{N_0}{2^n}$ only works when $t$ is an exact multiple of $t_{1/2}$.
   - **Right:** $N = N_0\left(\frac{1}{2}\right)^n$ is algebraically identical to $N = N_0 e^{-\lambda t}$ for *any* real value of $n$, including fractions.

## Quick Check (Try It Yourself)

1. Substance $P$ has decay constant $\lambda_P = 4 \times 10^{-4}\text{ s}^{-1}$ and substance $Q$ has $\lambda_Q = 1 \times 10^{-4}\text{ s}^{-1}$. Which substance is more stable, and what is the ratio of their half-lives $t_{1/2, P} : t_{1/2, Q}$?

<details>
<summary>Show Answer & Explanation</summary>

Substance $Q$ is more stable, and $t_{1/2, P} : t_{1/2, Q} = 1 : 4$.

Because $\lambda_P > \lambda_Q$, substance $P$ is more radioactive and therefore less stable than substance $Q$. Since $t_{1/2} = \frac{\ln 2}{\lambda}$, half-life is inversely proportional to $\lambda$:

$$\frac{t_{1/2, P}}{t_{1/2, Q}} = \frac{\lambda_Q}{\lambda_P} = \frac{1 \times 10^{-4}}{4 \times 10^{-4}} = \frac{1}{4}$$

</details>

2. A radioactive sample initially has $8.0 \times 10^{16}$ active nuclei. How many nuclei have **decayed** after $3$ half-lives?

<details>
<summary>Show Answer & Explanation</summary>

$7.0 \times 10^{16}$ nuclei have decayed.

After $n = 3$ half-lives, the number of **remaining** active nuclei is:

$$N = \frac{N_0}{2^3} = \frac{8.0 \times 10^{16}}{8} = 1.0 \times 10^{16}$$

Therefore, the number of **decayed** nuclei is:

$$N' = N_0 - N = 8.0 \times 10^{16} - 1.0 \times 10^{16} = 7.0 \times 10^{16}$$

</details>

3. A radioactive nuclide has an average life of $100\text{ s}$. What is its decay constant $\lambda$ and its half-life $t_{1/2}$?

<details>
<summary>Show Answer & Explanation</summary>

$\lambda = 0.01\text{ s}^{-1}$ and $t_{1/2} = 69.3\text{ s}$.

Using $T_{\text{avg}} = \frac{1}{\lambda}$:

$$\lambda = \frac{1}{T_{\text{avg}}} = \frac{1}{100\text{ s}} = 0.01\text{ s}^{-1}$$

Using $t_{1/2} = \frac{0.693}{\lambda}$:

$$t_{1/2} = \frac{0.693}{0.01\text{ s}^{-1}} = 69.3\text{ s}$$

</details>

