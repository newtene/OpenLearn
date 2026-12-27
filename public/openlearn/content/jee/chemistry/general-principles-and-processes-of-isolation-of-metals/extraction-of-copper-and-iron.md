## Introduction

Iron and copper are the two most useful metals in modern civilization, forming the backbone of everything from electrical power grids and buildings to railway tracks and surgical instruments. In nature, however, metals rarely sit around in shiny, pure bars. Instead, they are locked inside rocks as oxides, sulphides, or carbonates mixed with earthy impurities called **gangue**.

Think of metallurgy like baking in reverse: instead of combining clean ingredients into a cake, you start with a muddy, mixed rock and use heat, air, chemical fluxes, and electricity to separate the pure metal from everything else.

Before diving into this lesson, you should be comfortable with:
- Basic oxidation and reduction (loss and gain of electrons or oxygen).
- Balancing simple chemical equations.
- The difference between acidic oxides (like $\text{SiO}_2$ and $\text{P}_4\text{O}_{10}$) and basic oxides (like $\text{CaO}$ and $\text{FeO}$).

---

## Extraction of Copper

### Main Ores of Copper

Copper occurs in both the free (native) state and the combined state. Depending on the geological deposit, copper is mined from sulphide, oxide, or carbonate ores.

| Ore Name | Chemical Formula | Ore Type |
| :--- | :--- | :--- |
| Copper pyrites (Chalcopyrite) | $\text{CuFeS}_2$ or $\text{Cu}_2\text{S}.\text{Fe}_2\text{S}_3$ | Sulphide ore |
| Copper glance | $\text{Cu}_2\text{S}$ | Sulphide ore |
| Cuprite (Ruby copper) | $\text{Cu}_2\text{O}$ | Oxide ore |
| Malachite (Basic copper carbonate) | $\text{Cu(OH)}_2.\text{CuCO}_3$ | Carbonate ore |
| Azurite | $2\text{Cu(OH)}_2.\text{CuCO}_3$ | Carbonate ore |

Because copper deposits vary widely in richness, metallurgists choose between two routes:
1. **Pyrometallurgical process** (dry process): used for high-grade sulphide ores containing $4\%$ or more copper.
2. **Hydrometallurgical process** (wet process): used for low-grade ores where heating huge amounts of rock would waste fuel.

---

### Pyrometallurgical Process (For High-Grade Ores ≥ 4% Cu)

The pyrometallurgical extraction of copper from copper pyrites ($\text{CuFeS}_2$) follows five sequential stages: concentration, roasting, smelting, bessemerisation, and refining.

![Flow diagram of the primary copper smelting and refining process](assets/copper-smelter-process.webp)
*Figure: Overview of the primary copper smelting, converting, and electrolytic refining stages.*

```mermaid
flowchart LR
    A["Copper Pyrites (CuFeS2)"] --> B["Crushing & Froth Floatation"]
    B --> C["Roasting (Air)"]
    C --> D["Smelting (SiO2 + Coke)"]
    D --> E["Matte (Cu2S + FeS) + Slag (FeSiO3)"]
    E --> F["Bessemerisation (Self-Reduction)"]
    F --> G["Blister Copper (98% Cu)"]
    G --> H["Poling & Electrolytic Refining"]
    H --> I["Pure Copper (99.99% Cu)"]
```

### Concentration by Froth Floatation

Sulphide ores like copper pyrites ($\text{CuFeS}_2$) are crushed in a jaw crusher and finely powdered in a ball mill, then concentrated by the **froth floatation process**. This method works because sulphide ore particles are preferentially wetted by oil, while the rocky gangue is wetted by water.

- **Frothers** (such as pine oil or camphor oil) create a stable froth that rises to the top of the cell.
- **Froth stabilizers** (aniline and cresol) keep the froth stable long enough to be skimmed off.
- **Collectors** (pine oil, fatty acids, potassium or sodium ethyl xanthate) attach to the sulphide particles and make them water-repellent so they ride up with the air bubbles.

### Roasting

The concentrated ore is heated strongly in a reverberatory furnace below its melting point in an excess supply of air. This serves two purposes: volatile impurities like sulphur, arsenic, and antimony escape as gaseous oxides, and the sulphide ore is partially oxidized into a mixture of cuprous sulphide ($\text{Cu}_2\text{S}$) and ferrous sulphide ($\text{FeS}$).

Removal of volatile impurities:

$$
\text{S} + \text{O}_2 \rightarrow \text{SO}_2 \uparrow
$$

$$
2\text{As}_2\text{S}_3 + 9\text{O}_2 \rightarrow 2\text{As}_2\text{O}_3 \uparrow + 6\text{SO}_2 \uparrow
$$

$$
2\text{Sb}_2\text{S}_3 + 9\text{O}_2 \rightarrow 2\text{Sb}_2\text{O}_3 \uparrow + 6\text{SO}_2 \uparrow
$$

Partial oxidation of copper pyrites:

$$
2\text{CuFeS}_2 + \text{O}_2 \rightarrow \text{Cu}_2\text{S} + 2\text{FeS} + \text{SO}_2
$$

$$
2\text{FeS} + 3\text{O}_2 \rightarrow 2\text{FeO} + 2\text{SO}_2
$$

### Smelting

Even after roasting, the ore still contains a large amount of iron. To remove iron, the roasted ore is mixed with **sand ($\text{SiO}_2$, acidic flux)** and **coke (fuel)** and heated in a water-jacketed blast furnace (smelter).

Why add sand? Ferrous oxide ($\text{FeO}$) is a basic impurity, so it reacts with acidic silica ($\text{SiO}_2$) to form fusible **ferrous silicate ($\text{FeSiO}_3$) slag**, which floats on top and can be drained away:

$$
\text{FeO} + \text{SiO}_2 \rightarrow \text{FeSiO}_3 \text{ (Slag)}
$$

Meanwhile, any cuprous oxide ($\text{Cu}_2\text{O}$) formed during oxidation reacts with remaining $\text{FeS}$ to regenerate $\text{Cu}_2\text{S}$:

$$
2\text{Cu}_2\text{S} + 3\text{O}_2 \rightarrow 2\text{Cu}_2\text{O} + 2\text{SO}_2
$$

$$
\text{Cu}_2\text{O} + \text{FeS} \rightarrow \text{Cu}_2\text{S} + \text{FeO}
$$

At the end of smelting, two liquid layers separate in the furnace:
- **Upper layer**: molten slag ($\text{FeSiO}_3$).
- **Lower layer**: molten **matte**, consisting of $\text{Cu}_2\text{S}$ and a little $\text{FeS}$.

### Bessemerisation (Self-Reduction)

The molten matte is transferred to a **Bessemer converter**, and a blast of hot air mixed with sand ($\text{SiO}_2$) is blown through the tuyeres. Here, two things happen in sequence:

First, all remaining $\text{FeS}$ is oxidized and removed as slag:

$$
2\text{FeS} + 3\text{O}_2 \rightarrow 2\text{FeO} + 2\text{SO}_2 \uparrow
$$

$$
\text{FeO} + \text{SiO}_2 \rightarrow \text{FeSiO}_3 \text{ (Slag)}
$$

Second, copper undergoes **self-reduction** (auto-reduction) no external reducing agent like carbon is needed. Part of $\text{Cu}_2\text{S}$ is oxidized to $\text{Cu}_2\text{O}$, and the remaining $\text{Cu}_2\text{S}$ reduces $\text{Cu}_2\text{O}$ to metallic copper:

$$
2\text{Cu}_2\text{S} + 3\text{O}_2 \rightarrow 2\text{Cu}_2\text{O} + 2\text{SO}_2 \uparrow
$$

$$
2\text{Cu}_2\text{O} + \text{Cu}_2\text{S} \rightarrow 6\text{Cu} + \text{SO}_2 \uparrow
$$

When the molten copper is poured into moulds and cools, dissolved $\text{SO}_2$ gas escapes, leaving blisters on the metal surface. This $98\%$ pure product is called **blister copper**.

### Refining: Poling and Electrolytic Refining

Blister copper ($98\%$ pure) is purified further in two stages:

1. **Poling:** Molten blister copper is heated in the presence of air and stirred with poles of green wood. Remaining $\text{S}$ and $\text{As}$ oxidize to volatile oxides, and iron forms a slag scum that is skimmed off. The green wood liberates hydrocarbon gases ($\text{CH}_4$) and $\text{CO}$, which reduce any $\text{Cu}_2\text{O}$ (or $\text{CuO}$) impurity back to copper:

$$
\text{Cu}_2\text{O} + \text{CO} \rightarrow 2\text{Cu} + \text{CO}_2
$$

$$
4\text{Cu}_2\text{O} + \text{CH}_4 \rightarrow 8\text{Cu} + 2\text{H}_2\text{O} + \text{CO}_2
$$

This produces about $99.5\%$ pure **tough pitch copper**.

2. **Electrolytic Refining:** To reach electrical-grade purity ($99.99\%$), copper is refined electrolytically:
- **Anode**: Impure copper slab
- **Cathode**: Thin pure copper strip
- **Electrolyte**: Acidified $\text{CuSO}_4$ solution

When electric current passes, pure copper transfers from the anode and deposits on the cathode. Precious and insoluble impurities settle beneath the anode as **anode mud**, which contains $\text{Au}$, $\text{Ag}$, $\text{Sb}$, $\text{Te}$, $\text{Se}$, and $\text{Pt}$.

---

### Hydrometallurgical Process (For Low-Grade Ores)

For low-grade ores, smelting is uneconomical. Instead, crushed low-grade ore is exposed to air and water over about a year, oxidizing copper sulphides to soluble copper sulphate ($\text{CuSO}_4$):

$$
\text{CuFeS}_2 + 4\text{O}_2 \rightarrow \text{CuSO}_4 + \text{FeSO}_4
$$

$$
2\text{Cu}_2\text{S} + 5\text{O}_2 \rightarrow 2\text{CuSO}_4 + 2\text{CuO}
$$

For carbonate ores like malachite, dilute sulphuric acid ($\text{H}_2\text{SO}_4$) is used to leach out copper as $\text{CuSO}_4$:

$$
\text{CuCO}_3.\text{Cu(OH)}_2 + 2\text{H}_2\text{SO}_4 \rightarrow 2\text{CuSO}_4 + \text{CO}_2 + 3\text{H}_2\text{O}
$$

The pale green $\text{CuSO}_4$ solution draining from the heaps is collected and treated with scrap iron ($\text{Fe}$), zinc ($\text{Zn}$), or $\text{H}_2$ to precipitate pure copper as a red precipitate:

$$
\text{CuSO}_4 + \text{Fe} \rightarrow \text{FeSO}_4 + \text{Cu} \downarrow
$$

$$
\text{CuSO}_4 + \text{Zn} \rightarrow \text{ZnSO}_4 + \text{Cu} \downarrow
$$

$$
\text{CuSO}_4 + \text{H}_2 \rightarrow \text{H}_2\text{SO}_4 + \text{Cu} \downarrow
$$

---

### Uses and Alloys of Copper

Copper is the second most useful metal (after iron) due to its stability in air and water and its high electrical conductivity. It is used in electrical wires and cables, electroplating, coinage, ornaments, and jewellery.

| Alloy | Composition |
| :--- | :--- |
| Brass | $\text{Cu} + \text{Zn}$ (typically $60\% \text{ Cu}, 40\% \text{ Zn}$) |
| Bronze | $\text{Cu} + \text{Sn}$ |
| German silver | $\text{Cu} + \text{Zn} + \text{Ni}$ ($25\text{--}30\% \text{ Cu}, 25\text{--}30\% \text{ Zn}, 40\text{--}50\% \text{ Ni}$) |
| Bell metal | $\text{Cu} + \text{Sn}$ |
| Gun metal | $\text{Cu} + \text{Sn} + \text{Zn}$ |
| Copper coins | $\text{Cu} + \text{Zn} + \text{Sn}$ |

---

## Extraction of Iron

### Main Ores and Preliminary Steps

The main ore used for extracting iron is **Haematite ($\text{Fe}_2\text{O}_3$)**. Other important ores include **Magnetite ($\text{Fe}_3\text{O}_4$)**, **Siderite ($\text{FeCO}_3$)**, and **Limonite ($\text{Fe}_2\text{O}_3.3\text{H}_2\text{O}$)**.

Before entering the blast furnace, the ore undergoes three preparation steps:
1. **Crushing and Grinding**: The ore is broken down in a jaw crusher.
2. **Concentration**: Lighter earthy gangue is removed by **gravity separation** or **magnetic separation**.
3. **Roasting / Calcination**: The concentrated ore is heated in a reverberatory furnace to drive off moisture and volatile substances, decompose carbonates, and make the ore porous.

```mermaid
flowchart LR
    A["Haematite Ore (Fe2O3)"] --> B["Crushing (Jaw Crusher)"]
    B --> C["Concentration (Gravity / Magnetic)"]
    C --> D["Roasting (Reverberatory Furnace)"]
    D --> E["Blast Furnace Smelting (8:4:1 Charge)"]
    E --> F["Pig Iron (~4% C)"]
    F --> G["Refining (Puddling, Bessemer, Open Hearth, L.D.)"]
    G --> H["Wrought Iron / Steel"]
```

---

### Blast Furnace Smelting: The Four Temperature Zones

The calcined ore is mixed with **coke** (reducing agent and fuel) and **limestone** ($\text{CaCO}_3$, basic flux) in a fixed mass ratio:

![Cross-sectional schematic of a blast furnace showing top charge, tuyeres, molten slag, and molten iron layers](assets/blast-furnace-schematic.webp)
*Figure: Cross-section of a blast furnace illustrating the counter-current flow of solid charge and hot air blast.*

$$
\text{Calcined ore} : \text{Coke} : \text{Limestone} = 8 : 4 : 1
$$

This charge is fed from the top of a tall **blast furnace**, while a blast of hot air and oxygen is blown in near the bottom through tuyeres. Because temperature decreases from the bottom ($1500\text{--}1600^\circ\text{C}$) to the top ($400\text{--}700^\circ\text{C}$), different chemical reactions occur in four distinct zones:

| Zone | Temperature Range | Key Reactions | Purpose |
| :--- | :--- | :--- | :--- |
| Zone of combustion | $1500\text{--}1600^\circ\text{C}$ | $\text{C} + \text{O}_2 \rightarrow \text{CO}_2$; $2\text{C} + \text{O}_2 \rightarrow 2\text{CO}$ | Exothermic burning of coke generates furnace heat |
| Zone of fusion | $1200\text{--}1300^\circ\text{C}$ | Molten $\text{Fe}$ and molten $\text{CaSiO}_3$ separate | Iron melts and trickles to hearth; lighter slag floats and prevents oxidation of $\text{Fe}$ |
| Zone of heat absorption / slag formation | $800\text{--}1000^\circ\text{C}$ | $\text{CO}_2 + \text{C} \rightarrow 2\text{CO}$; $\text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2$; $\text{CaO} + \text{SiO}_2 \rightarrow \text{CaSiO}_3$ | Endothermic $\text{CO}$ formation; limestone decomposes and removes silica gangue as slag |
| Zone of reduction | $400\text{--}700^\circ\text{C}$ | $\text{Fe}_2\text{O}_3$, $\text{Fe}_3\text{O}_4$, and $\text{FeO}$ reduced by $\text{CO}$ | Iron oxides reduce to solid **spongy iron** |

Let us look closely at the reduction steps near the top of the furnace ($400\text{--}700^\circ\text{C}$):

$$
\text{Fe}_2\text{O}_3 + \text{CO} \rightarrow 2\text{FeO} + \text{CO}_2 \uparrow
$$

$$
\text{Fe}_3\text{O}_4 + \text{CO} \rightarrow 3\text{FeO} + \text{CO}_2 \uparrow
$$

$$
\text{FeO} + \text{CO} \rightarrow \text{Fe} + \text{CO}_2 \uparrow
$$

To prevent the backward reaction from re-oxidizing iron, an excess of $\text{CO}$ is continuously maintained via:

$$
\text{CO}_2 + \text{C} \rightarrow 2\text{CO}
$$

Because $400\text{--}700^\circ\text{C}$ is too cool to melt iron, the solid, porous metal formed here is called **spongy iron**. As it descends into the **zone of fusion** ($1200\text{--}1300^\circ\text{C}$), it melts and collects at the bottom of the hearth as **pig iron**, protected from air oxidation by the floating layer of calcium silicate ($\text{CaSiO}_3$) slag.

---

### Refining of Iron and Manufacture of Steel

The **pig iron** tapped from the blast furnace is brittle because it contains about $4\%$ carbon along with impurities like $\text{Si}$, $\text{P}$, $\text{S}$, and $\text{Mn}$. Purifying pig iron is done by four industrial methods:
1. **Puddling process**
2. **Bessemerisation process**
3. **Open hearth process**
4. **L.D. process** (basic oxygen process)

#### Manufacture of Steel (Bessemer Process)

To make steel, molten iron is oxidized in a pear-shaped **Bessemer converter** to burn away excess carbon and impurities, and then the desired amount of carbon is adjusted. The inner lining of the converter is chosen based on the chemical nature of the impurities:

- **Acid process** (silica $\text{SiO}_2$ brick lining): used when impurities are basic (like $\text{MnO}$). Silicon and manganese are oxidized and removed as manganese silicate slag:

$$
\text{Si} + \text{O}_2 \rightarrow \text{SiO}_2
$$

$$
2\text{Mn} + \text{O}_2 \rightarrow 2\text{MnO}
$$

$$
\text{MnO} + \text{SiO}_2 \rightarrow \text{MnSiO}_3 \text{ (Slag)}
$$

- **Basic process** (basic lining of lime $\text{CaO}$ or magnesia $\text{MgO}$): used when impurities are acidic (like $\text{P}_4\text{O}_{10}$ or $\text{SiO}_2$). Phosphorus is oxidized to $\text{P}_4\text{O}_{10}$ and reacts with lime to form **Thomas slag**:

$$
\text{P}_4 + 5\text{O}_2 \rightarrow \text{P}_4\text{O}_{10}
$$

$$
\text{P}_4\text{O}_{10} + 6\text{CaO} \rightarrow 2\text{Ca}_3(\text{PO}_4)_2 \text{ (Thomas slag)}
$$

#### Properties, Types, and Surface Treatment of Steel

Steel combines the useful properties of cast iron and wrought iron it is both hard and elastic. As the carbon percentage increases, **hardness increases** while **ductility decreases**:
- **Low carbon (soft) steel**: up to $0.25\% \text{ C}$
- **Medium carbon (mild) steel**: $0.25\text{--}0.5\% \text{ C}$
- **High carbon (hard) steel**: $0.5\text{--}1.5\% \text{ C}$

Steel surfaces can also be hardened by two treatments:
1. **Nitriding**: Heating steel at $1000\text{ K}$ in an atmosphere of $\text{NH}_3$ to form a hard surface coating of iron nitride.
2. **Case hardening**: Heating steel in contact with charcoal followed by quenching in oil to give a thin hardened steel coating (used for axles of railway wagons).

---

### Types of Iron and Their Properties

All commercial forms of iron differ primarily in their carbon content. Higher purity means fewer interruptions in the metallic crystal lattice, which gives purer iron a **higher melting point**:

$$
\text{Melting Point Order: } \text{Wrought Iron} > \text{Steel} > \text{Cast Iron or Pig Iron}
$$

| Type of Iron | Carbon Content ($\% \text{ C}$) | Key Preparation & Properties | Major Uses |
| :--- | :--- | :--- | :--- |
| Wrought iron | $0.1\text{--}0.25\%$ | Purest commercial form; prepared from cast iron by oxidizing impurities in a reverberatory furnace lined with haematite; malleable | Anchors, wires, bolts, chains, agricultural implements |
| Steel | $0.25\text{--}2.0\%$ | Mid-way between cast iron and wrought iron; hard and elastic | Nickel steel (cables, automobiles, aeroplane parts, pendulums, measuring tapes); Chrome steel (cutting tools, crushing machines); Stainless steel (cycles, automobiles, utensils, pens) |
| Cast iron | $2.6\text{--}4.3\%$ | Made by melting pig iron with scrap iron and coke using hot air blast (~$3\% \text{ C}$); extremely hard and brittle | Casting stoves, railway sleepers, gutter pipes, toys; making wrought iron and steel |
| Pig iron | $2.3\text{--}4.6\%$ | Obtained directly from blast furnace (~$4\% \text{ C}$ plus $\text{S}, \text{P}, \text{Si}, \text{Mn}$); brittle, can be moulded | Feedstock for cast iron, wrought iron, and steel |

---

## Progressive Worked Examples

### Example 1: Identifying the Role of Silica ($\text{SiO}_2$) in Copper Metallurgy

During the smelting and bessemerisation of copper pyrites ($\text{CuFeS}_2$), sand ($\text{SiO}_2$) is added. Explain the chemical role of $\text{SiO}_2$ and write the balanced equation for slag formation.

**Idea / Strategy:** Identify whether the iron impurity formed during roasting is acidic or basic, then pair it with the opposite character flux ($\text{SiO}_2$) to form a fusible slag.

**Step 1:** During roasting and smelting, ferrous sulphide ($\text{FeS}$) is oxidized to ferrous oxide ($\text{FeO}$):

$$
2\text{FeS} + 3\text{O}_2 \rightarrow 2\text{FeO} + 2\text{SO}_2 \uparrow
$$

**Step 2:** $\text{FeO}$ is a basic metal oxide impurity. Sand ($\text{SiO}_2$) acts as an **acidic flux** that combines with $\text{FeO}$ at high temperature to form molten ferrous silicate slag:

$$
\text{FeO} + \text{SiO}_2 \rightarrow \text{FeSiO}_3 \text{ (Slag)}
$$

**Step 3:** Because $\text{FeSiO}_3$ is lighter than the molten copper matte ($\text{Cu}_2\text{S} + \text{FeS}$), it floats as the upper layer and is tapped off separately.

---

### Example 2: Tracing Carbon Monoxide ($\text{CO}$) Generation and Reduction in the Blast Furnace

Explain how $\text{CO}$ is generated in the blast furnace and how it reduces haematite ($\text{Fe}_2\text{O}_3$) in the upper zone without letting the reaction reverse.

**Idea / Strategy:** Follow the upward path of hot gases from the combustion zone ($1500\text{--}1600^\circ\text{C}$) through the heat absorption zone ($800\text{--}1000^\circ\text{C}$) to the reduction zone ($400\text{--}700^\circ\text{C}$).

**Step 1:** At the bottom (zone of combustion, $1500\text{--}1600^\circ\text{C}$), coke burns exothermically in hot air to produce $\text{CO}_2$ and $\text{CO}$:

$$
\text{C} + \text{O}_2 \rightarrow \text{CO}_2
$$

$$
2\text{C} + \text{O}_2 \rightarrow 2\text{CO}
$$

**Step 2:** As $\text{CO}_2$ rises into the middle zone ($800\text{--}1000^\circ\text{C}$), it reacts endothermically with hot coke to generate more $\text{CO}$:

$$
\text{CO}_2 + \text{C} \rightarrow 2\text{CO}
$$

**Step 3:** In the top zone ($400\text{--}700^\circ\text{C}$), rising $\text{CO}$ reduces $\text{Fe}_2\text{O}_3$ in steps to $\text{FeO}$ and finally to spongy iron:

$$
\text{Fe}_2\text{O}_3 + \text{CO} \rightarrow 2\text{FeO} + \text{CO}_2 \uparrow
$$

$$
\text{FeO} + \text{CO} \rightarrow \text{Fe} + \text{CO}_2 \uparrow
$$

Maintaining an excess supply of $\text{CO}$ via $\text{CO}_2 + \text{C} \rightarrow 2\text{CO}$ retards the backward oxidation of iron.

---

### Example 3: Choosing the Correct Lining in Steel Manufacture

A sample of molten pig iron contains significant phosphorus impurity. Which Bessemer converter lining should be selected, and what slag is produced?

**Idea / Strategy:** Determine the acidic or basic nature of the oxide formed when phosphorus is oxidized, then choose the chemically opposite furnace lining.

**Step 1:** Under an air/oxygen blast, phosphorus oxidizes to phosphorus pentoxide:

$$
\text{P}_4 + 5\text{O}_2 \rightarrow \text{P}_4\text{O}_{10}
$$

**Step 2:** $\text{P}_4\text{O}_{10}$ is an **acidic oxide**, so a **basic lining** of lime ($\text{CaO}$) or magnesia ($\text{MgO}$) must be used (the Basic Bessemer process).

**Step 3:** $\text{CaO}$ reacts with $\text{P}_4\text{O}_{10}$ to form molten calcium phosphate, known as **Thomas slag**:

$$
\text{P}_4\text{O}_{10} + 6\text{CaO} \rightarrow 2\text{Ca}_3(\text{PO}_4)_2 \text{ (Thomas slag)}
$$

---

## Quick Formula Summary

| Quantity / Process | Formula / Equation | Meaning / Context |
| :--- | :--- | :--- |
| Copper roasting | $2\text{CuFeS}_2 + \text{O}_2 \rightarrow \text{Cu}_2\text{S} + 2\text{FeS} + \text{SO}_2$ | Converts chalcopyrite to cuprous and ferrous sulphides |
| Copper slag formation | $\text{FeO} + \text{SiO}_2 \rightarrow \text{FeSiO}_3$ | Acidic flux ($\text{SiO}_2$) removes basic $\text{FeO}$ |
| Copper self-reduction | $2\text{Cu}_2\text{O} + \text{Cu}_2\text{S} \rightarrow 6\text{Cu} + \text{SO}_2 \uparrow$ | Yields $98\%$ blister copper in Bessemer converter |
| Copper poling | $4\text{Cu}_2\text{O} + \text{CH}_4 \rightarrow 8\text{Cu} + 2\text{H}_2\text{O} + \text{CO}_2$ | Green wood gases reduce oxide impurity ($99.5\%$ Cu) |
| Malachite leaching | $\text{CuCO}_3.\text{Cu(OH)}_2 + 2\text{H}_2\text{SO}_4 \rightarrow 2\text{CuSO}_4 + \text{CO}_2 + 3\text{H}_2\text{O}$ | Hydrometallurgical step for low-grade carbonate ore |
| Blast furnace charge | $8 : 4 : 1$ | Mass ratio of calcined ore : coke : limestone |
| Iron slag formation | $\text{CaO} + \text{SiO}_2 \rightarrow \text{CaSiO}_3$ | Basic flux ($\text{CaO}$) removes acidic $\text{SiO}_2$ gangue |
| Iron reduction | $\text{FeO} + \text{CO} \rightarrow \text{Fe} + \text{CO}_2 \uparrow$ | Final reduction step at $400\text{--}700^\circ\text{C}$ |
| Steel basic slag | $\text{P}_4\text{O}_{10} + 6\text{CaO} \rightarrow 2\text{Ca}_3(\text{PO}_4)_2$ | Removes phosphorus as Thomas slag |
| Melting point order | $\text{Wrought Iron} > \text{Steel} > \text{Cast/Pig Iron}$ | Melting point decreases as carbon content rises |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Thinking carbon or $\text{CO}$ reduces $\text{Cu}_2\text{S}$ to copper inside the Bessemer converter.
   **Right:** Copper is obtained by **self-reduction** ($2\text{Cu}_2\text{O} + \text{Cu}_2\text{S} \rightarrow 6\text{Cu} + \text{SO}_2$), where $\text{Cu}_2\text{S}$ itself acts as the reducing agent for $\text{Cu}_2\text{O}$.

2. **Wrong:** Confusing the fluxes used in copper and iron smelting ($\text{CaO}$ vs $\text{SiO}_2$).
   **Right:** Copper smelting removes basic $\text{FeO}$ using an **acidic flux** ($\text{SiO}_2 \rightarrow \text{FeSiO}_3$), whereas iron smelting removes acidic $\text{SiO}_2$ gangue using a **basic flux** ($\text{CaCO}_3 \rightarrow \text{CaO} \rightarrow \text{CaSiO}_3$).

3. **Wrong:** Assuming the hottest zone of the blast furnace ($1500\text{--}1600^\circ\text{C}$) is where $\text{Fe}_2\text{O}_3$ is reduced by $\text{CO}$.
   **Right:** Reduction of $\text{Fe}_2\text{O}_3$, $\text{Fe}_3\text{O}_4$, and $\text{FeO}$ by $\text{CO}$ happens near the **top** of the furnace in the **zone of reduction** ($400\text{--}700^\circ\text{C}$), forming solid spongy iron.

4. **Wrong:** Thinking pig iron and cast iron are identical, or that cast iron has a higher melting point than wrought iron.
   **Right:** Pig iron comes directly from the blast furnace (~$4\% \text{ C}$), while cast iron is made by remelting pig iron with scrap iron and coke (~$3\% \text{ C}$). Wrought iron ($0.1\text{--}0.25\% \text{ C}$) is the purest and has the **highest** melting point.

---

## Quick Check (Try It Yourself)

1. Why is the product obtained from the Bessemer converter in copper extraction called **blister copper**, and what is its approximate purity?

<details>
<summary>Show Answer & Explanation</summary>

When molten copper from the Bessemer converter is poured into moulds and cools, dissolved sulphur dioxide ($\text{SO}_2$) gas escapes, forming blisters on the surface of the metal. It is about $98\%$ pure.

</details>

2. In the blast furnace extraction of iron, why is the reaction $\text{CO}_2 + \text{C} \rightarrow 2\text{CO}$ important in both the $800\text{--}1000^\circ\text{C}$ zone and the $400\text{--}700^\circ\text{C}$ zone?

<details>
<summary>Show Answer & Explanation</summary>

In the $800\text{--}1000^\circ\text{C}$ zone (zone of heat absorption), $\text{CO}_2 + \text{C} \rightarrow 2\text{CO}$ is endothermic, which lowers the temperature of that zone while generating the reducing gas $\text{CO}$. In the $400\text{--}700^\circ\text{C}$ zone (zone of reduction), maintaining an excess supply of $\text{CO}$ via this reaction retards the backward oxidation of iron.

</details>

3. Arrange **Steel**, **Pig Iron**, and **Wrought Iron** in decreasing order of their melting points, and state the carbon percentage range of Wrought Iron.

<details>
<summary>Show Answer & Explanation</summary>

The decreasing order of melting points is:

$$\text{Wrought Iron} > \text{Steel} > \text{Pig Iron}$$

Wrought iron is the purest commercial form of iron and contains $0.1\text{ to }0.25\%$ carbon.

</details>

