---
title: Radiation Dose in CT
description: CT dose calculations and dose reduction techniques
sidebar:
    order: 5
---

## Dosimetry

### Phantom for CT dosimetry

- Cylinders with 5 ionisation chambers
- Cylinder size
    - length: 15 cm
    - diameter:
        - 16 cm for head
        - 32 cm for body
- Ionisation chamber
    - 8 mm wide, 100 mm long
    - converts radiation to charge

### CT dose index (CTDI)

- Dose of a single gantry rotation
- Measure of the area under curve having dose on y-axis and z-axis position on x-axis

    $$
        \text{CTDI} = \frac{\int D(z) \, dz}{Z}
    $$

    - Here, $D(z)$ is the dose of radiation on the ionisation chamber located at position $Z$, when the entire ionisation chamber is considered to be made of infinitesimally small lengths of size $dz$
- It averages out over the entire length of the ionisation chamber, hence CTDI does not depend on slice thickness
- kV, mAs, and ﬁltration are the factors that affect CTDI

### CTDI weighted

- Mean of the dose of peripheral and central ionisation chambers in the phantom
    $$
        \text{CTDI}_{\text{weighted}} = \frac{2}{3} \cdot \text{CTDI}_{\text{periphery}} + \frac{1}{3} \cdot \text{CTDI}_{\text{centre}}
    $$

### CTDI volumetric

- In helical scans, the speed of gantry rotation (hence, the pitch) affects the average ionisaion chamber irradiation
    $$
        \text{CTDI}_{\text{volumetric}} = \frac{\text{CTDI}_{\text{weighted}}}{\text{pitch}}
    $$

### Dose length product

- CTDI is calibrated for every protocol set into the machine with the use of phantoms
    - It does not account for scan length for the same protocol
- Dose length product does so with
    $$
        \text{DLP} = \text{CTDI}_{\text{volumetric}} \times \text{scan length}
    $$

### Effective dose of a CT scan

- Depending on the tissue weighting factors, the total effective dose is calculated by

    $$
        \text{Effective dose} = \sum \text{Equivalent tissue dose} \cdot \text{weighting factor for that tissue}
    $$

## Factors affecting CT dose

- Dose is $\propto \text{kVp}^2$
- Dose is $\propto \text{mAs}$
- Dose is $\propto \frac{1}{\text{pitch}}$
- Dose is $\propto \frac{1}{\text{acquisition slice thickness}}$
- Dose is $\propto \text{scan length}$

## Methods of CT dose reduction

| Pre-scan optimisation | During scan | Post-scan auditing |
| --- | --- | --- |
| Reduce number of scan phases | Use of automated tube current modulation | Use of iterative reconstruction to decrease mAs |
| Define scan length | Use very thin acquisition slices only when necessary | Use of DECT  to cut down phases |
| Define need for paediatric protocols | Patient in gantry isocenter | QA programmes |
| Use of prospective ECG gating | Recent kVp modulation (kV Assist) |  |

## Further reading

1. [Pediatric CT: Strategies to Lower Radiation Dose in AJR (2013)](https://doi.org/10.2214/AJR.12.9026)

