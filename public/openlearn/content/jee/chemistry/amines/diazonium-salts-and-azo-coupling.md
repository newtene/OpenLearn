## Introduction

Imagine you are a master builder trying to attach different decorative tiles onto a sturdy brick wall, except the wall's surface is too unreactive for the tiles to stick directly. What if you could first attach a temporary, spring-loaded "handle" to the wall that pops off at the slightest tap, instantly snapping any new tile whether chlorine, bromine, fluorine, iodine, a cyanide group, or even a hydrogen atom right into its place? In organic chemistry, **benzene diazonium chloride** ($\text{C}_6\text{H}_5\text{N}_2\text{Cl}$) is that ultimate spring-loaded handle.

Why does this matter? Because aromatic rings like benzene are notoriously stubborn when it comes to direct nucleophilic substitution, and direct halogenation or nitration often gives mixtures or fails altogether for groups like fluorine ($-\text{F}$) or cyanide ($-\text{CN}$). By converting **aniline** ($\text{C}_6\text{H}_5\text{NH}_2$) into a diazonium salt through **diazotisation**, chemists unlock a synthetic crossroads that leads to haloarenes, phenols, nitriles, benzene itself, and when the nitrogen atoms are kept instead of expelled vibrant **azo dyes** used across industry to colour fabrics, lakes, and pigments.

**Prerequisites:** You should be comfortable with the structure of benzene, the basicity and resonance of aniline ($\text{C}_6\text{H}_5\text{NH}_2$), and the general idea of electrophilic aromatic substitution (how electron-donating groups like $-\text{OH}$ and $-\text{NH}_2$ activate the *ortho* and *para* positions of a benzene ring).

---

## Diazotisation of Aniline: Making the Diazonium Salt

Before you can replace the amino group or couple it to make a dye, you first have to build the diazonium salt itself. The key idea behind **diazotisation** is converting the $-\text{NH}_2$ group of aniline into a diazonium group ($-\text{N}_2^+$) using nitrous acid generated *in situ* (freshly in the reaction vessel) from sodium nitrite ($\text{NaNO}_2$) and an inorganic acid such as $\text{HCl}$.

Because diazonium salts are thermally unstable and decompose readily if warmed, the reaction must be kept ice-cold at $0\text{–}5\,^\circ\text{C}$. At this low temperature, an ice-cooled solution of aniline in $\text{HCl}$ reacts with $\text{NaNO}_2$ solution to form **benzene diazonium chloride** ($\text{C}_6\text{H}_5\text{N}_2\text{Cl}$), eliminating water:

$$
\text{C}_6\text{H}_5\text{NH}_2 + \text{NaNO}_2 + \text{HCl} \xrightarrow{0\text{–}5\,^\circ\text{C},\; -\text{H}_2\text{O}} \text{C}_6\text{H}_5\text{N}_2\text{Cl}
$$

Think of the $-\text{N}_2^+$ group as a compressed nitrogen gas molecule ($\text{N}_2$) waiting for an excuse to leave. Nitrogen gas ($\text{N}_2$) is extraordinarily stable, which is why benzene diazonium chloride is such a versatile synthetic reagent: almost any nucleophile or reducing agent can trigger the loss of $\text{N}_2$ and replace it with a new group.

---

## Reactions That Replace the Diazonium Group (Loss of $\text{N}_2$)

Once you have $\text{C}_6\text{H}_5\text{N}_2\text{Cl}$ in solution, warming it with different reagents causes $\text{N}_2$ gas to bubble off, leaving behind a substituted benzene ring. Let's organize these substitution and reduction pathways by what replaces the $-\text{N}_2^+$ group.

```mermaid
flowchart TD
    A["Aniline (C6H5NH2)"] -->|"NaNO2 + HCl, 0-5°C"| B["Benzene Diazonium Chloride (C6H5N2Cl)"]
    B -->|"Cu2Cl2/HCl or Cu/HCl, heat"| C["Chlorobenzene (C6H5Cl)"]
    B -->|"Cu2Br2/HBr or Cu/HBr, heat"| D["Bromobenzene (C6H5Br)"]
    B -->|"Cu2(CN)2/HCN or CuCN/KCN, heat"| E["Benzonitrile (C6H5CN)"]
    B -->|"KI (aq.), heat"| F["Iodobenzene (C6H5I)"]
    B -->|"NaBF4 or HBF4, heat"| G["Fluorobenzene (C6H5F)"]
    B -->|"H2O, heat"| H["Phenol (C6H5OH)"]
    B -->|"C2H5OH or H3PO2 + H2O"| I["Benzene (C6H6)"]
    B -->|"SnCl2 + HCl"| J["Phenylhydrazine (C6H5NHNH2)"]
```

### Sandmeyer and Gattermann Reactions

To introduce $-\text{Cl}$, $-\text{Br}$, or $-\text{CN}$ onto the benzene ring, chemists use copper-assisted reactions. In the **Sandmeyer reaction**, benzene diazonium chloride is heated with a **copper(I) salt** dissolved in the corresponding acid:

1. **Chlorination** using $\text{Cu}_2\text{Cl}_2 / \text{HCl}$ with heat ($\Delta$):

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{Cu}_2\text{Cl}_2 / \text{HCl},\; \Delta} \text{C}_6\text{H}_5\text{Cl} + \text{N}_2 + \text{HCl}
$$

2. **Bromination** using $\text{Cu}_2\text{Br}_2 / \text{HBr}$ with heat ($\Delta$):

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{Cu}_2\text{Br}_2 / \text{HBr},\; \Delta} \text{C}_6\text{H}_5\text{Br} + \text{N}_2 + \text{HCl}
$$

3. **Cyanation** using $\text{Cu}_2(\text{CN})_2 / \text{HCN}$ or $\text{CuCN} / \text{KCN}$ with heat ($\Delta$):

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{Cu}_2(\text{CN})_2 / \text{HCN},\; \Delta \text{ or } \text{CuCN} / \text{KCN},\; \Delta} \text{C}_6\text{H}_5\text{CN} + \text{N}_2 + \text{HCl}
$$

In the **Gattermann reaction**, instead of using copper(I) salts, you use **copper powder** ($\text{Cu}$) with $\text{HCl}$ or $\text{HBr}$ and heat:

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{Cu} / \text{HCl},\; \Delta} \text{C}_6\text{H}_5\text{Cl}
$$

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{Cu} / \text{HBr},\; \Delta} \text{C}_6\text{H}_5\text{Br}
$$

Both Sandmeyer and Gattermann reactions accomplish the same halogenation goal; the key distinction is the form of copper used ($\text{Cu}_2\text{X}_2$ salt in Sandmeyer vs. metallic $\text{Cu}$ powder in Gattermann).

### Iodination and the Balz-Schiemann Reaction

Unlike chlorination and bromination, introducing iodine ($-\text{I}$) or fluorine ($-\text{F}$) does not use a copper catalyst.

![Reaction scheme showing conversion of an aryl diazonium salt with tetrafluoroborate and heat to form an aryl fluoride](assets/balz-schiemann-reaction.webp)
*Figure: Fluorination of a diazonium salt via tetrafluoroborate and heating (Balz-Schiemann pathway).*

For **iodobenzene** ($\text{C}_6\text{H}_5\text{I}$), simply warming benzene diazonium chloride with **aqueous potassium iodide** ($\text{KI (aq.)}$) is enough:

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} + \text{KI (aq.)} \xrightarrow{\Delta} \text{C}_6\text{H}_5\text{I} + \text{N}_2 + \text{KCl}
$$

For **fluorobenzene** ($\text{C}_6\text{H}_5\text{F}$), direct fluorination of benzene is too violent to control, so the **Balz-Schiemann reaction** provides a clean route. Treating benzene diazonium chloride with **sodium tetrafluoroborate** ($\text{NaBF}_4$) or **fluoroboric acid** ($\text{HBF}_4$) followed by heating ($\Delta$) yields fluorobenzene along with $\text{BF}_3$ and $\text{N}_2$:

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{NaBF}_4 / \Delta \text{ or } \text{HBF}_4 / \Delta} \text{C}_6\text{H}_5\text{F} + \text{BF}_3 + \text{NaCl}
$$

### Hydrolysis to Phenol

If you simply warm an aqueous solution of benzene diazonium chloride ($\text{H}_2\text{O}$ with heat, $\Delta$), water acts as the nucleophile and **hydrolysis** occurs, converting the diazonium salt into **phenol** ($\text{C}_6\text{H}_5\text{OH}$):

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{H}_2\text{O},\; \Delta} \text{C}_6\text{H}_5\text{OH}
$$

### Reduction to Benzene vs. Reduction to Phenylhydrazine

Diazonium salts can be reduced in two completely different ways depending on the reducing agent:

1. **Complete reduction (replacement by $-\text{H}$ to form benzene):** Mild reducing agents such as **ethanol** ($\text{C}_2\text{H}_5\text{OH}$) or **hypophosphorous acid with water** ($\text{H}_3\text{PO}_2 + \text{H}_2\text{O}$) remove the entire $-\text{N}_2^+$ group as $\text{N}_2$ gas and replace it with a hydrogen atom, giving **benzene** ($\text{C}_6\text{H}_6$). Ethanol is oxidized to acetaldehyde ($\text{CH}_3\text{CHO}$), while $\text{H}_3\text{PO}_2$ is oxidized to phosphorous acid ($\text{H}_3\text{PO}_3$):

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{C}_2\text{H}_5\text{OH}} \text{C}_6\text{H}_6 + \text{CH}_3\text{CHO} + \text{N}_2 + \text{HCl}
$$

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{H}_3\text{PO}_2 + \text{H}_2\text{O}} \text{C}_6\text{H}_6 + \text{H}_3\text{PO}_3 + \text{N}_2 + \text{HCl}
$$

2. **Partial reduction (retaining both nitrogens to form phenylhydrazine):** When treated with **stannous chloride and hydrochloric acid** ($\text{SnCl}_2 + \text{HCl}$, supplying $4[\text{H}]$), the $\text{N}\equiv\text{N}$ triple bond is reduced without losing $\text{N}_2$ gas, forming **phenylhydrazine** ($\text{C}_6\text{H}_5\text{NHNH}_2$):

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{SnCl}_2 + \text{HCl}\; (+4\text{H})} \text{C}_6\text{H}_5\text{NHNH}_2
$$

---

## Azo Coupling Reactions: Keeping the Nitrogen Bridge

In all the reactions above, the two nitrogen atoms escaped as $\text{N}_2$ gas. What if we keep both nitrogen atoms as a bridge ($-\text{N}=\text{N}-$) linking two aromatic rings? That is **azo coupling**, the most widely used industrial reaction for producing **dyes, lakes, and pigments**.

### Azo Coupling Reactions with Phenols, Naphthols, and Aniline

When benzene diazonium chloride reacts with strongly activated aromatic rings such as **$\beta$-naphthol**, **phenol**, or **aniline** under carefully controlled pH conditions, brightly coloured **azo dyes** are formed:

![Reaction scheme for azo coupling of benzenediazonium chloride with phenol to form p-hydroxyazobenzene](assets/azo-coupling-phenol.webp)
*Figure: Azo coupling of benzenediazonium chloride with phenol at the para position to yield p-hydroxyazobenzene.*

| Coupling Partner | Conditions & pH | Product | Dye Colour |
| :--- | :--- | :--- | :--- |
| $\beta$-Naphthol | Alkaline medium | Phenylazo-$\beta$-naphthol | Red-orange dye |
| Phenol ($\text{C}_6\text{H}_5\text{OH}$) | $10\%\;\text{NaOH}$, $\text{pH } 8\text{–}10$ | *p*-Hydroxyazobenzene ($\text{C}_6\text{H}_5\text{N=N–C}_6\text{H}_4\text{OH}$) | Orange dye |
| Aniline ($\text{C}_6\text{H}_5\text{NH}_2$) | Mildly acidic, $\text{pH } 4\text{–}5$ | *p*-Aminoazobenzene ($\text{C}_6\text{H}_5\text{N=N–C}_6\text{H}_4\text{NH}_2$) | Aniline yellow (yellow dye) |

With **phenol** in $10\%\;\text{NaOH}$ at $\text{pH } 8\text{–}10$:

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} + \text{C}_6\text{H}_5\text{OH} \xrightarrow{10\%\;\text{NaOH},\; \text{pH } 8\text{–}10} \text{C}_6\text{H}_5\text{N=N–C}_6\text{H}_4\text{OH}
$$

With **aniline** at $\text{pH } 4\text{–}5$:

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} + \text{C}_6\text{H}_5\text{NH}_2 \xrightarrow{\text{pH } 4\text{–}5} \text{C}_6\text{H}_5\text{N=N–C}_6\text{H}_4\text{NH}_2
$$

With **$\beta$-naphthol**, coupling occurs next to the $-\text{OH}$ group to give a **red-orange dye**.

### Mechanism of Azo Coupling and Why pH Matters

How does azo coupling work at the molecular level?

1. **Diazonium ion as the electrophile:** The aromatic diazonium ion ($\text{Ar–N}\equiv\text{N}^+$) acts as a relatively weak **electrophile**. Because it is a weak electrophile, it only reacts with **strongly activated** aromatic rings such as phenols (or phenoxide ions) and anilines.
2. **Regioselectivity (*para* vs. *ortho*):** Substitution normally occurs at the ***para* position** relative to the activating $-\text{OH}$ or $-\text{NH}_2$ group because it is less sterically hindered. However, if the *para* position is already occupied, coupling is favoured at the ***ortho* position**.
3. **Step-by-step electron flow:** The electron-rich activated ring (such as the phenoxide/naphtholate ion generated in base, or neutral aniline) attacks the terminal nitrogen of the $-\text{N}\equiv\text{N}^+$ group, forming a resonance-stabilized intermediate. Subsequent proton transfer ($-\text{H}^+ / +\text{H}^+$) restores the aromaticity of the ring and yields the conjugated $-\text{N=N}-$ azo dye.
4. **Importance of pH:** The pH of the solution is critical and must be **mildly acidic or neutral** (or mildly basic for phenols, $\text{pH } 8\text{–}10$, to convert phenol into the more nucleophilic phenoxide ion). **No reaction takes place if the pH is too low** (strongly acidic), because excess $\text{H}^+$ protonates aniline ($\text{C}_6\text{H}_5\text{NH}_2 + \text{H}^+ \rightarrow \text{C}_6\text{H}_5\text{NH}_3^+$) into the strongly deactivating anilinium ion, or keeps phenol un-ionized, shutting down electrophilic attack.

---

## Progressive Worked Examples

### Example 1: Synthesizing Fluorobenzene from Aniline

**Idea / Strategy:** Direct fluorination of benzene is not feasible in this chapter's toolkit, so convert aniline into benzene diazonium chloride first (diazotisation at $0\text{–}5\,^\circ\text{C}$) and then apply the Balz-Schiemann reaction.

1. **Step 1   Diazotisation:** Treat aniline ($\text{C}_6\text{H}_5\text{NH}_2$) with $\text{NaNO}_2$ and $\text{HCl}$ at $0\text{–}5\,^\circ\text{C}$ to form benzene diazonium chloride:

$$
\text{C}_6\text{H}_5\text{NH}_2 + \text{NaNO}_2 + \text{HCl} \xrightarrow{0\text{–}5\,^\circ\text{C},\; -\text{H}_2\text{O}} \text{C}_6\text{H}_5\text{N}_2\text{Cl}
$$

2. **Step 2   Balz-Schiemann Reaction:** Treat the resulting $\text{C}_6\text{H}_5\text{N}_2\text{Cl}$ with $\text{NaBF}_4$ (or $\text{HBF}_4$) and heat ($\Delta$) to obtain fluorobenzene:

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{NaBF}_4,\; \Delta} \text{C}_6\text{H}_5\text{F} + \text{BF}_3 + \text{NaCl} + \text{N}_2
$$

### Example 2: Choosing the Right Reducing Agent for a Diazonium Salt

**Idea / Strategy:** Check whether the target product retains the two nitrogen atoms or loses them as $\text{N}_2$ gas.

Suppose you start with $\text{C}_6\text{H}_5\text{N}_2\text{Cl}$ and want to prepare (a) **benzene** ($\text{C}_6\text{H}_6$) and (b) **phenylhydrazine** ($\text{C}_6\text{H}_5\text{NHNH}_2$).

1. **For benzene (loss of $\text{N}_2$):** Use $\text{H}_3\text{PO}_2 + \text{H}_2\text{O}$ or ethanol ($\text{C}_2\text{H}_5\text{OH}$):

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{H}_3\text{PO}_2 + \text{H}_2\text{O}} \text{C}_6\text{H}_6 + \text{H}_3\text{PO}_3 + \text{N}_2 + \text{HCl}
$$

2. **For phenylhydrazine (retention of both nitrogens):** Use $\text{SnCl}_2 + \text{HCl}$:

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{SnCl}_2 + \text{HCl}} \text{C}_6\text{H}_5\text{NHNH}_2
$$

### Example 3: Predicting the Product and Conditions for Azo Coupling

**Idea / Strategy:** Identify the activating group on the coupling ring, match it to the required pH window, and place the $-\text{N=N}-\text{C}_6\text{H}_5$ group at the *para* position (or *ortho* if *para* is blocked).

You mix an ice-cold solution of $\text{C}_6\text{H}_5\text{N}_2\text{Cl}$ with **phenol** ($\text{C}_6\text{H}_5\text{OH}$) in $10\%\;\text{NaOH}$ at $\text{pH } 9$.

1. **Check the pH:** $\text{pH } 9$ falls right inside the optimal $\text{pH } 8\text{–}10$ window for phenol coupling, where phenol is converted into the strongly nucleophilic phenoxide ion.
2. **Determine the substitution site:** The *para* position of phenol is unoccupied, so the diazonium electrophile attacks *para* to the $-\text{OH}$ group.
3. **Write the final product and colour:**

$$
\text{C}_6\text{H}_5\text{N}_2\text{Cl} + \text{C}_6\text{H}_5\text{OH} \xrightarrow{10\%\;\text{NaOH},\; \text{pH } 8\text{–}10} \text{C}_6\text{H}_5\text{N=N–C}_6\text{H}_4\text{OH}
$$

The product is ***p*-hydroxyazobenzene**, an **orange dye**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Diazotisation | $\text{C}_6\text{H}_5\text{NH}_2 + \text{NaNO}_2 + \text{HCl} \xrightarrow{0\text{–}5\,^\circ\text{C}} \text{C}_6\text{H}_5\text{N}_2\text{Cl}$ | Forms benzene diazonium chloride ($-\text{H}_2\text{O}$) |
| Sandmeyer ($\text{Cl}/\text{Br}/\text{CN}$) | $\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{Cu}_2\text{X}_2/\text{HX},\; \Delta} \text{C}_6\text{H}_5\text{X} + \text{N}_2 + \text{HCl}$ | $\text{X} = \text{Cl},\; \text{Br},\; \text{CN}$ (or $\text{CuCN}/\text{KCN}$) |
| Gattermann ($\text{Cl}/\text{Br}$) | $\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{Cu}/\text{HX},\; \Delta} \text{C}_6\text{H}_5\text{X}$ | Uses metallic $\text{Cu}$ powder ($\text{X} = \text{Cl},\; \text{Br}$) |
| Iodination | $\text{C}_6\text{H}_5\text{N}_2\text{Cl} + \text{KI (aq.)} \xrightarrow{\Delta} \text{C}_6\text{H}_5\text{I} + \text{N}_2 + \text{KCl}$ | Forms iodobenzene without $\text{Cu}$ catalyst |
| Balz-Schiemann | $\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{NaBF}_4 \text{ or } \text{HBF}_4,\; \Delta} \text{C}_6\text{H}_5\text{F} + \text{BF}_3 + \text{NaCl}$ | Forms fluorobenzene |
| Hydrolysis | $\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{H}_2\text{O},\; \Delta} \text{C}_6\text{H}_5\text{OH}$ | Forms phenol |
| Reduction to benzene | $\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{C}_2\text{H}_5\text{OH} \text{ or } \text{H}_3\text{PO}_2+\text{H}_2\text{O}} \text{C}_6\text{H}_6$ | Byproducts: $\text{CH}_3\text{CHO}$ or $\text{H}_3\text{PO}_3$, plus $\text{N}_2 + \text{HCl}$ |
| Reduction to phenylhydrazine | $\text{C}_6\text{H}_5\text{N}_2\text{Cl} \xrightarrow{\text{SnCl}_2 + \text{HCl}} \text{C}_6\text{H}_5\text{NHNH}_2$ | Partial reduction retaining both nitrogens |
| Phenol azo coupling | $\text{C}_6\text{H}_5\text{N}_2\text{Cl} + \text{C}_6\text{H}_5\text{OH} \xrightarrow{10\%\;\text{NaOH},\; \text{pH } 8\text{–}10} \text{C}_6\text{H}_5\text{N=N–C}_6\text{H}_4\text{OH}$ | *p*-Hydroxyazobenzene (orange dye) |
| Aniline azo coupling | $\text{C}_6\text{H}_5\text{N}_2\text{Cl} + \text{C}_6\text{H}_5\text{NH}_2 \xrightarrow{\text{pH } 4\text{–}5} \text{C}_6\text{H}_5\text{N=N–C}_6\text{H}_4\text{NH}_2$ | *p*-Aminoazobenzene (aniline yellow dye) |

---

## Common Mistakes and JEE Traps

1. **Confusing Sandmeyer and Gattermann reagents:**
   - **Wrong:** Calling $\text{Cu} / \text{HCl}$ the Sandmeyer reaction.
   - **Right:** **Sandmeyer** uses copper(I) salts ($\text{Cu}_2\text{Cl}_2 / \text{HCl}$, $\text{Cu}_2\text{Br}_2 / \text{HBr}$, $\text{Cu}_2(\text{CN})_2 / \text{HCN}$ or $\text{CuCN} / \text{KCN}$); **Gattermann** uses metallic copper powder ($\text{Cu} / \text{HCl}$ or $\text{Cu} / \text{HBr}$).
2. **Mixing up the two reduction pathways ($\text{H}_3\text{PO}_2$ vs. $\text{SnCl}_2/\text{HCl}$):**
   - **Wrong:** Thinking $\text{SnCl}_2 + \text{HCl}$ reduces benzene diazonium chloride to benzene.
   - **Right:** $\text{C}_2\text{H}_5\text{OH}$ or $\text{H}_3\text{PO}_2 + \text{H}_2\text{O}$ reduces $\text{C}_6\text{H}_5\text{N}_2\text{Cl}$ to **benzene** ($\text{C}_6\text{H}_6$), whereas $\text{SnCl}_2 + \text{HCl}$ reduces it to **phenylhydrazine** ($\text{C}_6\text{H}_5\text{NHNH}_2$).
3. **Running azo coupling at too low a pH or forgetting the pH difference between phenol and aniline:**
   - **Wrong:** Performing azo coupling in strongly acidic solution ($\text{pH} \ll 4$) or swapping the pH ranges of phenol and aniline.
   - **Right:** No reaction takes place if the pH is too low. Phenol couples at **$\text{pH } 8\text{–}10$** in $10\%\;\text{NaOH}$ (giving an orange dye), whereas aniline couples in mildly acidic medium at **$\text{pH } 4\text{–}5$** (giving aniline yellow).
4. **Assuming diazonium coupling always stops if the *para* position is blocked:**
   - **Wrong:** Concluding no azo dye forms when the *para* position of the activated ring is occupied.
   - **Right:** Substitution normally occurs at the *para* position, **except when this position is already occupied**, in which case the ***ortho* position** is favoured.

---

## Quick Check (Try It Yourself)

1. What are the reagents and temperature required to convert aniline ($\text{C}_6\text{H}_5\text{NH}_2$) into benzene diazonium chloride ($\text{C}_6\text{H}_5\text{N}_2\text{Cl}$)?

<details>
<summary>Show Answer & Explanation</summary>

Treat an ice-cooled solution of aniline in hydrochloric acid ($\text{HCl}$) with sodium nitrite ($\text{NaNO}_2$) at $0\text{–}5\,^\circ\text{C}$:

$$
\text{C}_6\text{H}_5\text{NH}_2 + \text{NaNO}_2 + \text{HCl} \xrightarrow{0\text{–}5\,^\circ\text{C},\; -\text{H}_2\text{O}} \text{C}_6\text{H}_5\text{N}_2\text{Cl}
$$

</details>

2. Predict the major organic products when $\text{C}_6\text{H}_5\text{N}_2\text{Cl}$ is treated with (a) $\text{KI (aq.)}$ and heat, and (b) $\text{H}_3\text{PO}_2 + \text{H}_2\text{O}$.

<details>
<summary>Show Answer & Explanation</summary>

(a) Warming $\text{C}_6\text{H}_5\text{N}_2\text{Cl}$ with aqueous $\text{KI}$ yields **iodobenzene** ($\text{C}_6\text{H}_5\text{I}$), along with $\text{N}_2$ and $\text{KCl}$.

(b) Reduction with $\text{H}_3\text{PO}_2 + \text{H}_2\text{O}$ yields **benzene** ($\text{C}_6\text{H}_6$), along with $\text{H}_3\text{PO}_3$, $\text{N}_2$, and $\text{HCl}$.

</details>

3. What dye colour is observed when benzene diazonium chloride couples with $\beta$-naphthol, and why does azo coupling fail if the pH of the solution is too low?

<details>
<summary>Show Answer & Explanation</summary>

Coupling with $\beta$-naphthol produces a **red-orange dye**. Azo coupling fails if the pH is too low because the solution must be mildly acidic or neutral (or $\text{pH } 8\text{–}10$ for phenol) so that the activated aromatic ring remains nucleophilic enough to attack the weak diazonium electrophile.

</details>

