## Introduction

Imagine walking into a massive library with over a hundred books, where every single book is arranged on shelves by floor, section, and shelf number. If you know the library's numbering system, you can walk straight to any book or predict what kind of book sits at a given shelf without searching the entire building. The modern periodic table works the exact same way for chemical elements.

Knowing how to locate an element's **period**, **block**, and **group** lets you immediately predict whether it is a reactive metal, a transition metal, or a non-metal, and how many valence electrons it has. In addition, when scientists synthesize new superheavy elements with atomic numbers above 100, the International Union of Pure and Applied Chemistry (IUPAC) uses a universal naming system so every chemist agrees on the element's temporary name and symbol before an official name is approved.

**Prerequisites:** Before starting, you should be comfortable writing ground-state electronic configurations using the $s$, $p$, $d$, and $f$ subshells and reading the principal quantum number $n$ (such as $3s^2$ or $4p^5$).

---

## Locating an Element from Its Electronic Configuration

When you are given an element's ground-state electronic configuration, you can find its exact address in the periodic table in three steps: Period, Block, and Group.

![Periodic table of the elements color-coded by s, p, d, and f blocks](assets/periodic-table-blocks.webp)
*Figure: The four blocks (s, p, d, and f) of the modern periodic table, showing how elements are grouped by the subshell receiving the last electron.*

### Determining the Period Number

The **period number** is simply the principal quantum number ($n$) of the outermost (valence) shell in the ground-state electronic configuration. In other words, look for the highest shell number $n$ that contains electrons.

For example, consider **Iodine** ($Z = 53$), which has the electronic configuration:

$$
1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^2 4p^6 4d^{10} 5s^2 5p^5
$$

The highest principal quantum number here is $n = 5$ (the valence shell configuration is $5s^2 5p^5$). Therefore, Iodine belongs to **Period 5**.

### Determining the Block

An element's **block** ($s$, $p$, $d$, or $f$) is determined by the type of subshell that receives the **last (differentiating) electron**.

For instance, if an element $X$ has the configuration $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^8$, the $4s$ subshell fills before $3d$, so the last electron enters the $d$-orbital. Thus, $X$ is a **$d$-block** element.

To avoid mistakes when subshells are written out of filling order (for example, $3d$ written before $4s$), follow this systematic decision tree based on subshell occupancy:

```mermaid
flowchart TD
    A["Inspect ground-state configuration (highest shell = n)"] --> B{"Are np electrons present?"}
    B -- Yes --> C["p-block: ns2 np1-6"]
    B -- No --> D{"Are (n-2)f electrons present?"}
    D -- "No, and (n-1)d has 0 electrons" --> E["s-block: ns1-2"]
    D -- "Yes: (n-2)f1-14 (n-1)d0-2 ns2" --> F["f-block"]
    D -- "Otherwise: (n-1)d1-10 ns0-2" --> G["d-block"]
```

Keep one important exception in mind: **Helium ($\text{He}$)** has the configuration $1s^2$. Because its last electron enters the $s$-subshell, Helium is technically an **$s$-block element**, even though it is placed in Group 18 (zero group) with the other noble gases due to its completely filled valence shell.

### Determining the Group Number

Once you know the block, the **group number** (in the 1-to-18 IUPAC numbering system) is calculated using a specific rule for each block:

| Block | General Valence Configuration | Group Number Formula | Groups Covered |
| :--- | :--- | :--- | :--- |
| $s$-block | $ns^{1-2}$ | $\text{Number of } ns \text{ electrons}$ | Groups 1 and 2 (IA, IIA) |
| $p$-block | $ns^2 np^{1-6}$ | $10 + \text{valence electrons} = 12 + np \text{ electrons}$ | Groups 13 to 18 (IIIA–VIIA, 0) |
| $d$-block | $(n-1)d^{1-10} ns^{0-2}$ | $(n-1)d \text{ electrons} + ns \text{ electrons}$ | Groups 3 to 12 (IIIB–VIIB, VIII, IB, IIB) |
| $f$-block | $(n-2)f^{1-14} (n-1)d^{0-2} ns^2$ | Always Group 3 (IIIB) | Group 3 (IIIB) |

Notice why the $p$-block formula adds $10$ (or $12$ to $np$ electrons): Groups 3 through 12 (the 10 columns of the $d$-block) sit between the $s$-block and the $p$-block in Periods 4 through 7. Adding $10$ to the total valence electrons ($ns + np$) jumps across those 10 $d$-block columns. Similarly, Group 3 (IIIB) is the **largest group** in the periodic table, containing 32 elements ($\text{Sc}$, $\text{Y}$, $\text{La}$ plus 14 lanthanides, and $\text{Ac}$ plus 14 actinides).

### Example 1: Locating an Element from Electronic Configuration

**Idea / Strategy:** Identify the highest principal quantum number $n$ for the period, check $np$, $(n-2)f$, and $(n-1)d$ occupancy to find the block, and apply the matching group formula.

Find the period, block, and group number of the following elements:
1. Element $Y$: $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2$
2. Element $Z$: $1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^2 4p^3$
3. Element $A$: $1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^1$

**Solution:**

1. **Element $Y$:**
   - **Period:** Highest shell number is $n = 4$, so **Period 4**.
   - **Block:** No $4p$, $2f$, or $3d$ electrons are present; the last electron enters $4s$. Thus, **$s$-block**.
   - **Group:** Number of valence $ns$ electrons $= 2$, so **Group 2 (IIA)**.

2. **Element $Z$:**
   - **Period:** Highest shell number is $n = 4$, so **Period 4**.
   - **Block:** $4p$ electrons are present ($4p^3$), so **$p$-block**.
   - **Group:** Using $10 + \text{valence electrons}$:

     

$$
\text{Group} = 10 + (2 + 3) = 15 \text{ (or } 12 + 3 = 15\text{)}
$$

     So Element $Z$ is in **Group 15 (VA)**.

3. **Element $A$:**
   - **Period:** Highest shell number is $n = 4$, so **Period 4**.
   - **Block:** $4p$ is absent, $2f$ is absent, and $3d^{10}$ is present with $4s^1$. Thus, **$d$-block**.
   - **Group:** Sum of $(n-1)d$ and $ns$ electrons:

     

$$
\text{Group} = 10 + 1 = 11
$$

     So Element $A$ is in **Group 11 (IB)**.

---

## Locating an Element from Its Atomic Number ($Z$)

What if you are only given the atomic number $Z$ and not the electronic configuration? Writing out a full configuration for $Z = 82$ or $Z = 115$ takes too long. Instead, you can locate any element in seconds using a three-step shortcut anchored to the noble gases.

![32-column periodic table showing s, f, d, and p blocks across periods 1 to 7](assets/periodic-table-32-col.webp)
*Figure: 32-column layout of periods 1 through 7, illustrating why Periods 6 and 7 contain 32 elements when the 14 f-block elements are included.*

First, keep the noble gas atomic numbers and period ranges handy:

| Period | Element Range | Next Noble Gas ($Z_{\text{next noble gas}}$) |
| :--- | :--- | :--- |
| Period 1 | $1\text{H} - 2\text{He}$ | $2$ ($\text{He}$) |
| Period 2 | $3\text{Li} - 10\text{Ne}$ | $10$ ($\text{Ne}$) |
| Period 3 | $11\text{Na} - 18\text{Ar}$ | $18$ ($\text{Ar}$) |
| Period 4 | $19\text{K} - 36\text{Kr}$ | $36$ ($\text{Kr}$) |
| Period 5 | $37\text{Rb} - 54\text{Xe}$ | $54$ ($\text{Xe}$) |
| Period 6 | $55\text{Cs} - 86\text{Rn}$ | $86$ ($\text{Rn}$) |
| Period 7 | $87\text{Fr} - 118\text{Og}$ | $118$ ($\text{Og}$) |

Now apply these three steps in order:

### Step I: Check the $f$-Block Ranges

Check whether $Z$ falls into either of the two $f$-block series:
- If $58 \le Z \le 71$: The element is a **Lanthanoid** in **Period 6**, **$f$-block**, and **Group 3 (IIIB)**.
- If $90 \le Z \le 103$: The element is an **Actinoid** in **Period 7**, **$f$-block**, and **Group 3 (IIIB)**.

### Step II: Check the Superheavy Range ($Z = 104$ to $118$)

If $104 \le Z \le 118$, the element is in **Period 7**, and its **group number equals the last two digits of its atomic number**. For example, for $Z = 104$, the last two digits are $04$, so it belongs to **Group 4**.

### Step III: Use the Next Noble Gas Formula for All Other $Z$

For any other atomic number $Z$, find the atomic number of the **next noble gas** ($Z_{\text{next noble gas}}$) greater than or equal to $Z$. The period of that noble gas gives the **period number** of your element, and the group number is:

$$
\text{Group number} = 18 + Z - Z_{\text{next noble gas}}
$$

Why does this work? Each period ends at Group 18 (the noble gas), so subtracting $Z_{\text{next noble gas}} - Z$ steps backward from column 18. However, Periods 6 and 7 contain 32 elements because of the 14 $f$-block elements tucked into Group 3. If the formula gives a **negative number**, replace $18$ with $32$:

$$
\text{Group number} = 32 + Z - Z_{\text{next noble gas}} \quad (\text{if } 18 + Z - Z_{\text{next noble gas}} < 0)
$$

### Example 2: Locating Elements from Atomic Number $Z$

**Idea / Strategy:** Test Step I ($f$-block ranges) first, then Step II ($104$–$118$), and finally Step III (next noble gas formula, switching $18$ to $32$ if negative).

Determine the period and group number for: (a) $Z = 30$, (b) $Z = 56$, (c) $Z = 64$, and (d) $Z = 107$.

**Solution:**

1. **$Z = 30$:**
   - Not in $58$–$71$, $90$–$103$, or $104$–$118$.
   - The next noble gas is $\text{Kr}$ ($Z = 36$), which ends **Period 4**.
   - Using Step III:

     

$$
\text{Group} = 18 + 30 - 36 = 12
$$

   - Therefore, $Z = 30$ is in **Period 4, Group 12 (IIB)**.

2. **$Z = 56$:**
   - Not in $58$–$71$, $90$–$103$, or $104$–$118$.
   - The next noble gas is $\text{Rn}$ ($Z = 86$), which ends **Period 6**.
   - Using Step III:

     

$$
\text{Group} = 18 + 56 - 86 = -12
$$

   - Since $-12$ is negative, replace $18$ with $32$:

     

$$
\text{Group} = 32 + 56 - 86 = 2
$$

   - Therefore, $Z = 56$ is in **Period 6, Group 2 (IIA)**.

3. **$Z = 64$:**
   - Since $58 \le 64 \le 71$, Step I applies directly.
   - Therefore, $Z = 64$ is a **Lanthanoid** in **Period 6, $f$-block, Group 3 (IIIB)**.

4. **$Z = 107$:**
   - Since $104 \le 107 \le 118$, Step II applies directly.
   - The period is **7**, and the group number is the last two digits ($07$), which is **Group 7**.

---

## IUPAC Nomenclature for Elements with $Z > 100$

When new elements with atomic numbers greater than $100$ are discovered, different research teams sometimes propose competing names. To avoid confusion, IUPAC introduced a systematic, temporary naming rule based directly on the digits of the atomic number $Z$.

Each digit from $0$ to $9$ is assigned a Latin/Greek numerical root:

| Digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Root** | nil | un | bi | tri | quad | pent | hex | sept | oct | enn |

To build the IUPAC name and symbol for any element with $Z > 100$:
1. Write the roots for each digit of $Z$ in order (capitalize the first letter).
2. Add the suffix **`-ium`** at the end for all elements.
3. Form the **three-letter symbol** from the first letter of each of the three roots.

For example, for $Z = 110$, the digits are $1$, $1$, and $0$:
- Roots: **un** ($1$) + **un** ($1$) + **nil** ($0$) + **-ium** $\rightarrow$ **Ununnilium**
- Symbol: **U** + **u** + **n** $\rightarrow$ **Uun** (its official elemental name is Darmstadtium, $\text{Ds}$).

Here is the complete table for elements $101$ through $110$:

| Atomic No. ($Z$) | IUPAC Systematic Name | IUPAC Symbol | Official Elemental Name | Official Symbol |
| :--- | :--- | :--- | :--- | :--- |
| 101 | Unnilunium | Unu | Mendelevium | Md |
| 102 | Unnilbium | Unb | Nobelium | No |
| 103 | Unniltrium | Unt | Lawrencium | Lr |
| 104 | Unnilquadium | Unq | Rutherfordium | Rf |
| 105 | Unnilpentium | Unp | Dubnium | Db |
| 106 | Unnilhexium | Unh | Seaborgium | Sg |
| 107 | Unnilseptium | Uns | Bohrium | Bh |
| 108 | Unniloctium | Uno | Hassium | Hs |
| 109 | Unnilennium | Une | Meitnerium | Mt |
| 110 | Ununnilium | Uun | Darmstadtium | Ds |

### Example 3: Writing IUPAC Names and Locating Superheavy Elements

**Idea / Strategy:** Convert each digit to its root and add `-ium` for the name, take the initial letters for the symbol, and use Step II (last two digits) for the group number.

Write the IUPAC systematic name, symbol, period, and group number for the element with atomic number $Z = 115$.

**Solution:**

1. **Digits of $115$:** $1 \rightarrow \text{un}$, $1 \rightarrow \text{un}$, $5 \rightarrow \text{pent}$.
2. **IUPAC Name:** Combine the roots and add `-ium`: **Ununpentium**.
3. **IUPAC Symbol:** Take the first letter of each root: **Uup**.
4. **Period and Group:** Since $104 \le 115 \le 118$, it is in **Period 7**, and its group number equals the last two digits: **Group 15**.

---

## Quick Formula Summary

| Quantity | Formula / Rule | Meaning / Scope |
| :--- | :--- | :--- |
| Period Number | Highest $n$ in ground-state configuration | Principal quantum number of valence shell |
| $s$-block Group | $\text{Number of } ns \text{ electrons}$ | Applies when $np$, $(n-2)f$, $(n-1)d$ are empty |
| $p$-block Group | $10 + \text{valence } (ns + np) \text{ electrons} = 12 + np$ | Applies when $np$ electrons are present |
| $d$-block Group | $(n-1)d \text{ electrons} + ns \text{ electrons}$ | Applies when $np$ is absent and $(n-1)d$ has $1$–$10$ electrons |
| $f$-block Group | $\text{Group } 3 \text{ (IIIB)}$ | $58 \le Z \le 71$ (Period 6) and $90 \le Z \le 103$ (Period 7) |
| Group ($Z = 104$–$118$) | $\text{Last two digits of } Z$ | Period 7 superheavy elements |
| Group (General $Z$) | $18 + Z - Z_{\text{next noble gas}}$ | Use $32$ instead of $18$ if the result is negative |

---

## Common Mistakes and JEE Traps

- **Trap 1: Confusing $f$-block and $d$-block when $(n-2)f$ is full.**
  - **Wrong:** Thinking $[Rn] 7s^2 6d^4 5f^{14}$ is an $f$-block element because $5f$ appears in the configuration.
  - **Right:** The $5f^{14}$ subshell is already completely filled, and the differentiating electron is in $6d^4$. By the block rule, $(n-2)f^{1-14} (n-1)d^{0-2} ns^2$ is $f$-block, whereas $6d^4$ puts this element in the **$d$-block** (Period 7, Group $4 + 2 = 6$).

- **Trap 2: Forgetting to switch $18$ to $32$ in the atomic number formula.**
  - **Wrong:** Calculating the group of $Z = 56$ as $18 + 56 - 86 = -12$ and getting stuck.
  - **Right:** Whenever $18 + Z - Z_{\text{next noble gas}}$ is negative, replace $18$ with $32$: $32 + 56 - 86 = 2$ (Group 2).

- **Trap 3: Putting $\text{He}$ ($1s^2$) in the $p$-block or Group 2.**
  - **Wrong:** Calling Helium a $p$-block element because it sits in Group 18, or putting it in Group 2 because it has two $s$-electrons.
  - **Right:** Helium's last electron enters the $1s$ orbital, making it an **$s$-block element**, but it is placed in **Group 18 (zero group)** because its outermost shell is completely filled like the other noble gases.

- **Trap 4: Misnaming $Z = 101$–$110$ roots (especially `0 = nil` and `9 = enn`).**
  - **Wrong:** Writing `Ununnonium` for $Z = 109$ or forgetting the `-ium` ending.
  - **Right:** $0$ is **nil** and $9$ is **enn**, so $Z = 109$ is **Unnilennium** (**Une**), and every IUPAC systematic name ends in **`-ium`**.

---

## Quick Check (Try It Yourself)

**Question 1:** An element has the ground-state electronic configuration $[Kr] 5s^2 4d^{10} 5p^2$. Identify its period, block, and group number.

<details>
<summary>Show Answer & Explanation</summary>

- **Period:** The highest principal quantum number is $n = 5$, so it is in **Period 5**.
- **Block:** Since $5p$ electrons are present ($5p^2$), it is a **$p$-block** element.
- **Group:** Using $12 + np$ electrons (or $10 + \text{valence electrons}$):

$$\text{Group} = 12 + 2 = 14 \quad (\text{or } 10 + 4 = 14)$$

So it belongs to **Group 14 (IVA)**.

</details>

**Question 2:** Find the period, block, and group number of the element with atomic number $Z = 75$.

<details>
<summary>Show Answer & Explanation</summary>

- First check Step I: $75$ is not in $58$–$71$ or $90$–$103$.
- Next check Step III: The next noble gas after $75$ is $\text{Rn}$ ($Z = 86$), which ends **Period 6**.
- Calculate the group number:

$$\text{Group} = 18 + 75 - 86 = 7$$

Since it is in Group 7, it is a **$d$-block** element in **Period 6, Group 7 (VIIB)**.

</details>

**Question 3:** Write the IUPAC systematic name and symbol for the element with atomic number $Z = 108$, and state its group number.

<details>
<summary>Show Answer & Explanation</summary>

- **Digits of $108$:** $1 \rightarrow \text{un}$, $0 \rightarrow \text{nil}$, $8 \rightarrow \text{oct}$.
- **IUPAC Name:** **Unniloctium** (adding the `-ium` suffix).
- **IUPAC Symbol:** **Uno** (its official name is Hassium, $\text{Hs}$).
- **Group Number:** Since $104 \le 108 \le 118$, the group number equals the last two digits: **Group 8**.

</details>

