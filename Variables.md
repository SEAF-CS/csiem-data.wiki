# Variable Standardisation

Fundamental to the data collation program is the concept of data standardisation. All data contained within the data lake is processed nightly into standardised data products.

As part of this standardisation, all incoming variables need to be converted into a common variable name and unit. To facilitate this, a global variable translation glossary is being developed, which will allow the data engineers to quickly and transparently create importation scripts to process new datasets.


## CSIEM Variables


| Variable ID | Name | Units | 
| :--- | :----: | :----: |
| *var00001* | E coli | cfu/100mL |
| *var00002* | Enterococci | cfu/100mL |
| *var00003* | TN:TP | mg N / mg P |
| *var00004* | Organic Nitrogen | mg/L |
| *var00005* | Organic Phosphorus | mg/L |
| *var00006* | Salinity | psu |
| *var00007* | Temperature | C |
| *var00008* | Depth | m |
| *var00009* | Total Nitrogen | mg/L |
| *var00010* | Total Phosphorus | mg/L |
| *var00011* | Total Organic Carbon | mg/L |
| *var00012* | Total Suspended Solids | mg/L |
| *var00013* | Turbidity | NTU |
| *var00014* | Chlorophyll-a | µg/l |
| *var00016* | Suspended Solids #1 | mg/L |
| *var00017* | Sediment Mass #1 | g/m^2 |
| *var00018* | Suspended Solids #2 | mg/L |
| *var00019* | Sediment Mass #2 | g/m^2 |
| *var00020* | Suspended Solids #3 | mg/L |
| *var00021* | Sediment Mass #3 | g/m^2 |
| *var00022* | Water Age | days |
| *var00023* | Dissolved Oxygen | mg/L |
| *var00024* | Reactive Silica | mg/L |
| *var00025* | Ammonium | mg/L |
| *var00026* | Nitrate | mg/L |
| *var00027* | Filterable Reactive Phosphate | mg/L |
| *var00028* | Adsorped Phosphate | mg/L |
| *var00029* | Dissolved Organic Carbon | mg/L |
| *var00030* | Dissolved Organic Carbon (refractory) | mg/L |
| *var00031* | Particulate Organic Carbon | mg/L |
| *var00032* | Dissolved Organic Nitrogen | mg/L |
| *var00033* | Particulate Organic Nitrogen | mg/L |
| *var00034* | Dissolved Organic Nitrogen (refractory) | mg/L |
| *var00035* | Dissolved Organic Phosphorus | mg/L |
| *var00036* | Particulate Organic Phosphorus | mg/L |
| *var00037* | Dissolved Organic Phosphorus (refractory) | mg/L |
| *var00038* | Phytoplankton Biomass (greens) | mmol C/m^3 |
| *var00039* | Phytoplankton Biomass (crypt) | mmol C/m^3 |
| *var00040* | Phytoplankton Biomass (diatom) | mmol C/m^3 |
| *var00041* | Phytoplankton Biomass (dino) | mmol C/m^3 |
| *var00042* | Filamentous Algae (floating) | mmol C/m^3 |
| *var00043* | Filamentous Algae Nitrogen (floating) | mmol N/m^3 |
| *var00044* | Filamentous Algae Phosphorus (floating) | mmol P/m^3 |
| *var00045* | Filamentous Algae Biomass (total) | g DW/m^2 |
| *var00046* | Filamentous Algae Biomass (total) | g DW/m^2 |
| *var00047* | Filamentous Algae Biomass (total) | g DW/m^2 |
| *var00048* | O2 Dissolved Sediment Flux | mmol O_2/m^2 |
| *var00049* | DIC Dissolved Sediment Flux | mmol C/m^2 |
| *var00050* | NH4 Dissolved Sediment Flux | mmol N/m^2 |
| *var00051* | NO3 Dissolved Sediment Flux | mmol N/m^2 |
| *var00052* | FRP Dissolved Sediment Flux | mmol P/m^2 |
| *var00053* | POC Dissolved Sediment Flux | mmol C/m^2 |
| *var00054* | DOC Dissolved Sediment Flux | mmol C/m^2 |
| *var00055* | PON Dissolved Sediment Flux | mmol N/m^2 |
| *var00056* | DON Dissolved Sediment Flux | mmol N/m^2 |
| *var00057* | POP Dissolved Sediment Flux | mmol P/m^2 |
| *var00058* | DOP Dissolved Sediment Flux | mmol P/m^2 |
| *var00059* | Photosynthetically Active Radiation | W/m^2 |
| *var00060* | Ruppia Gross Primary Productivity | mmol C/m^3/d |
| *var00061* | Ruppia Net Primary Productivity | mmol C/m^3/d |
| *var00062* | Ruppia Biomass | mmol C/m^2 |
| *var00063* | Ruppia Leaf Area Index | m^2/m^2 |
| *var00064* | Ruppia Biomass (above-ground) | mmol C/m^2 |
| *var00065* | Ruppia Biomass (below-ground) | mmol C/m^2 |
| *var00066* | Ruppia Root Depth | m |
| *var00067* | Ruppia O2 Injection Rate | mmol O_2/m^2 |
| *var00068* | SS1 Sedimentation Velocity | m/d |
| *var00069* | SS1 Sedimentation Rate | g/m^3/d |
| *var00070* | SS2 Sedimentation Velocity | m/d |
| *var00071* | SS2 Sedimentation Rate | g/m^3/d |
| *var00072* | SS3 Sedimentation Velocity | m/d |
| *var00073* | SS3 Sedimentation Rate | g/m^3/d |
| *var00074* | Sediment Mass | g/m^2 |
| *var00075* | Critical Shear Stress | N/m^2 |
| *var00076* | Resuspension Rate | g/m^2/d |
| *var00077* | SS1 Sediment Fraction | v/v |
| *var00078* | SS2 Sediment Fraction | v/v |
| *var00079* | SS3 Sediment Fraction | v/v |
| *var00080* | SS Sedimentation Rate | g/m^3/d |
| *var00081* | SS Net SWI Flux | g/m^2/d |
| *var00082* | Change in SWI Position | m |
| *var00083* | SS Resuspension Rate | g/m^2/d |
| *var00084* | Bottom Shear Stress | N/m^2 |
| *var00085* | O2 Saturation | % |
| *var00087* | O2 Atmospheric Flux | mmol O_2/m^2 |
| *var00088* | O2 Dissolved Sediment Exchange Rate | mmol O_2/m^3 |
| *var00089* | O2 Atmospheric Exchange Rate | mmol O_2/m^3 |
| *var00090* | Si Dissolved Sediment Flux | mmol Si/m^2 |
| *var00093* | Nitrification Rate | mmol N/m^3/d |
| *var00094* | Denitrification Rate | mmol N/m^3/d |
| *var00095* | Annamox Rate | mmol N/m^3/d |
| *var00096* | DNRA Rate | mmol N/m^3/d |
| *var00097* | DIN Atmospheric Deposition Flux | mmol N/m^2/d |
| *var00098* | PIP Sedimentation Rate | mmol P/m^3/d |
| *var00099* | PIP Resuspension Rate | mmol P/m^2/d |
| *var00100* | PIP Net SWI Flux | mmol P/m^2/d |
| *var00101* | FRP Sorption Rate | mmol P/m^3/d |
| *var00103* | DIP Atmospheric Deposition Flux | mmol P/m^2/d |
| *var00104* | POC Sedimentation Rate | mmol C/m^3/d |
| *var00105* | PON Sedimentation Rate | mmol N/m^3/d |
| *var00106* | POP Sedimentation Rate | mmol P/m^3/d |
| *var00107* | OM Sediment Fraction | v/v |
| *var00108* | Chromophoric DOM | /m |
| *var00109* | Sediment Total Organic Carbon | mmol C/m^2 |
| *var00110* | Sediment Total Organic Nitrogen | mmol N/m^2 |
| *var00111* | Sediment Total Organic Phosphorus | mmol P/m^2 |
| *var00112* | POC Net SWI Flux | mmol C/m^2/d |
| *var00113* | DOC Net SWI Flux | mmol C/m^2/d |
| *var00114* | PON Net SWI Flux | mmol N/m^2/d |
| *var00115* | DON Net SWI Flux | mmol N/m^2/d |
| *var00116* | POP Net SWI Flux | mmol P/m^2/d |
| *var00117* | DOP Net SWI Flux | mmol P/m^2/d |
| *var00118* | POC Resuspension Rate | mmol C/m^2/d |
| *var00119* | PON Resuspension Rate | mmol N/m^2/d |
| *var00120* | POP Resuspension Rate | mmol P/m^2/d |
| *var00121* | POC Hydrolysis Rate | mmol C/m^3/d |
| *var00122* | PON Hydrolysis Rate | mmol N/m^3/d |
| *var00123* | POP Hydrolysis Rate | mmol P/m^3/d |
| *var00124* | DOC Mineralisation Rate | mmol C/m^3/d |
| *var00125* | DON Mineralisation Rate | mmol N/m^3/d |
| *var00126* | DOP Mineralisation Rate | mmol P/m^3/d |
| *var00127* | DOC Mineralisation Rate (anaerobic) | mmol C/m^3/d |
| *var00128* | DOC Mineralisation Rate (denitrification) | mmol C/m^3/d |
| *var00129* | Wind Direction | deg |
| *var00130* | Wind Speed | m/s |
| *var00131* | Chlorophyll-b | µg/L |
| *var00132* | Chlorophyll-c | µg/L |
| *var00133* | Cloud Cover | % |
| *var00134* | Specific Conductivity | µS/cm |
| *var00135* | Flow Status |   |
| *var00136* | Total Kjeldahl Nitrogen | mg/L |
| *var00137* | pH | - |
| *var00138* | Phaeophytin-a | mg/L |
| *var00139* | Total Alkalinity | mg/L |
| *var00140* | Secchi Depth | m |
| *var00141* | Tide Status |  |
| *var00142* | Discharge (max) | m3/s |
| *var00143* | Discharge | m3/s |
| *var00144* | Discharge (min) | m3/s |
| *var00145* | Daily Discharge | ML/day |
| *var00146* | Stage Height CTF (max) | m above datum |
| *var00147* | Stage Height CTF | m above datum |
| *var00148* | Stage Height CTF (min) | m above datum |
| *var00149* | Stage Height (max) | m above datum |
| *var00150* | Stage Height | m above datum |
| *var00151* | Stage Height (min) | m above datum |
| *var00152* | Precipitation | m |
| *var00153* | Air Temperature | C |
| *var00154* | Wet Bulb Air Temperature | C |
| *var00155* | Dew Point Temperature | C |
| *var00156* | Relative Humidity | % |
| *var00157* | Wind Speed (max) | m/s |
| *var00158* | Cloud Amount of First Group in Eighths | oktas |
| *var00159* | Cloud Height of First Group | ft |
| *var00160* | Cloud Amount of Second Group in Eighths | oktas |
| *var00161* | Cloud Height of Second Group | ft |
| *var00162* | Cloud Amount of Third Group in Eighths | oktas |
| *var00163* | Cloud Height of Third Group | ft |
| *var00164* | Cloud Amount of Fourth Group in Eighths | oktas |
| *var00165* | Cloud Height of Fourth Group | ft |
| *var00166* | Ceilometer Cloud Amount of First Group | oktas |
| *var00167* | Ceilometer Cloud Height of First Group | ft |
| *var00168* | Ceilometer Cloud Amount of Second Group | oktas |
| *var00169* | Ceilometer Cloud Height of Second Group | ft |
| *var00170* | Ceilometer Cloud Amount of Third Group | oktas |
| *var00171* | Ceilometer Cloud Height of Third Group | ft |
| *var00172* | Ceilometer Sky Clear Flag |  |
| *var00173* | Horizontal Visibility | km |
| *var00174* | AWS Visibility | km |
| *var00175* | Present Weather in Code |  |
| *var00177* | Station Level Pressure | hPa |
| *var00178* | Chlorophyll Sample Volume | mL |
| *var00179* | Bottom Depth | m |
| *var00180* | Water Surface Height | m |
| *var00182* | Tilt | deg |
| *var00183* | Spectral Radiative Flux (WL - 410µW) | µW/cm2/nm |
| *var00184* | Spectral Radiative Flux (WL - 440µW) | µW/cm2/nm |
| *var00185* | Spectral Radiative Flux (WL - 490µW) | µW/cm2/nm |
| *var00186* | Spectral Radiative Flux (WL - 510µW) | µW/cm2/nm |
| *var00187* | Spectral Radiative Flux (WL - 550µW) | µW/cm2/nm |
| *var00188* | Spectral Radiative Flux (WL - 590µW) | µW/cm2/nm |
| *var00189* | Spectral Radiative Flux (WL - 635µW) | µW/cm2/nm |
| *var00190* | Spectral Radiative Flux (WL - 660µW) | µW/cm2/nm |
| *var00191* | Spectral Radiative Flux (WL - 700µW) | µW/cm2/nm |
| *var00192* | ACCELERATIONX | m s-2 |
| *var00193* | ACCELERATIONY | m s-2 |
| *var00194* | ACCELERATIONZ | m s-2 |
| *var00195* | AMPLITUDE1 | counts |
| *var00196* | AMPLITUDE2 | counts |
| *var00197* | AMPLITUDE3 | counts |
| *var00198* | CELL | m |
| *var00199* | DENSITY ANOMALY | kg m-3 |
| *var00201* | HEADING | Degrees clockwise from true North |
| *var00202* | LOWER_UCUR | m s-1 |
| *var00203* | LOWER_VCUR | m s-1 |
| *var00204* | MIDDLE_UCUR | m s-1 |
| *var00205* | MIDDLE_VCUR | m s-1 |
| *var00206* | Pitch | deg |
| *var00207* | PRESSURE | dbar |
| *var00208* | PRESSURE_SENSOR_DEPTH | metres |
| *var00209* | ROLL | degrees |
| *var00210* | SPEED_OF_SOUND | m s-1 |
| *var00211* | UCUR (eastward velocity) | m s-1 |
| *var00212* | UPPER_UCUR | m s-1 |
| *var00213* | UPPER_VCUR | m s-1 |
| *var00214* | VCUR (northward velocity) | m s-1 |
| *var00215* | WCUR | m s-1 |
| *var00216* | Light Attenuation Coefficient | m-1 |
| *var00218* | Density | kg m-3 |
| *var00219* | Fluorescence | - |
| *var00220* | Prochlorococcus | cellsmL |
| *var00221* | Synechococcus | cellsmL |
| *var00222* | Picoeukaryotes | cellsmL |
| *var00223* | Allo | mg/m3 |
| *var00224* | AlphaBetaCar | mg/m3 |
| *var00225* | Anth | mg/m3 |
| *var00226* | Asta | mg/m3 |
| *var00227* | BetaBetaCar | mg/m3 |
| *var00228* | BetaEpiCar | mg/m3 |
| *var00229* | Butfuco | mg/m3 |
| *var00230* | Cantha | mg/m3 |
| *var00231* | CphlA | mg/m3 |
| *var00232* | CphlB | mg/m3 |
| *var00233* | CphlC1 | mg/m3 |
| *var00234* | CphlC2 | mg/m3 |
| *var00235* | CphlC3 | mg/m3 |
| *var00236* | CphlC1C2 | mg/m3 |
| *var00237* | CphlideA | mg/m3 |
| *var00238* | Diadchr | mg/m3 |
| *var00239* | Diadino | mg/m3 |
| *var00240* | Diato | mg/m3 |
| *var00241* | Dino | mg/m3 |
| *var00242* | DvCphlA+CphlA | mg/m3 |
| *var00243* | DvCphlA | mg/m3 |
| *var00244* | DvCphlB+CphlB | mg/m3 |
| *var00245* | DvCphlB | mg/m3 |
| *var00246* | Echin | mg/m3 |
| *var00247* | Fuco | mg/m3 |
| *var00248* | Gyro | mg/m3 |
| *var00249* | Hexfuco | mg/m3 |
| *var00250* | Ketohexfuco | mg/m3 |
| *var00251* | Lut | mg/m3 |
| *var00252* | Lyco | mg/m3 |
| *var00253* | MgDvp | mg/m3 |
| *var00254* | Neo | mg/m3 |
| *var00255* | Perid | mg/m3 |
| *var00256* | PhideA | mg/m3 |
| *var00257* | PhytinA | mg/m3 |
| *var00258* | PhytinB | mg/m3 |
| *var00259* | Pras | mg/m3 |
| *var00260* | PyrophideA | mg/m3 |
| *var00261* | PyrophytinA | mg/m3 |
| *var00262* | Viola | mg/m3 |
| *var00263* | Zea | mg/m3 |
| *var00264* | Nitrite | mg/L |
| *var00265* | TSSorganic | mg/L |
| *var00266* | TSSinorganic | mg/L |
| *var00267* | Dissolved Inorganic Carbon | mg/L |
| *var00268* | Pressure Head | m |
| *var00269* | Current Velocity (x component) | m/s |
| *var00270* | Current Velocity (y component) | m/s |
| *var00271* | Significant Wave Height | m |
| *var00272* | Mean 1/3 Wave Height | m |
| *var00273* | Mean 1/10 Wave Height | m |
| *var00274* | Maximum Wave Height | m |
| *var00275* | Mean Wave Height | m |
| *var00276* | Mean Wave Period | s |
| *var00277* | Peak Wave Period | s |
| *var00278* | Mean 1/3 Period | s |
| *var00279* | Mean 1/10 Period | s |
| *var00280* | Maximum Wave Period | s |
| *var00281* | Peak Wave Direction | deg |
| *var00282* | Directional Spread | deg |
| *var00283* | Mean Wave Direction | deg |
| *var00284* | Current Velocity | m/s |
| *var00285* | Current Direction | deg |
| *var00286* | Wind Speed (min) | m/s |
| *var00287* | Wind Direction (std) | deg |
| *var00288* | Station Level Pressure (max) | hPa |
| *var00289* | Station Level Pressure (min) | hPa |
| *var00290* | Station Level Pressure (std) | hPa |
| *var00291* | Surface Solar Irradiance | W/m^2 |
| *var00292* | Surface Solar Irradiance (min) | W/m^2 |
| *var00293* | Surface Solar Irradiance (max) | W/m^2 |
| *var00294* | Surface Solar Irradiance (std) | W/m^2 |
| *var00295* | Surface Photosynthetically Active Photon Flux (max) | µmol/m2/s |
| *var00296* | Surface Photosynthetically Active Photon Flux (min) | µmol/m2/s |
| *var00297* | Surface Photosynthetically Active Photon Flux (std) | µmol/m2/s |
| *var00298* | Daily Surface Photosynthetically Active Photon Flux | µmol/m2/day |
| *var00299* | Daily Solar Irradiance | MJ/day |
| *var00300* | Spectral Radiative Flux (WL - 398µW) | µW/cm2/nm |
| *var00301* | Spectral Radiative Flux (WL - 448µW) | µW/cm2/nm |
| *var00302* | Spectral Radiative Flux (WL - 470µW) | µW/cm2/nm |
| *var00303* | Spectral Radiative Flux (WL - 524µW) | µW/cm2/nm |
| *var00304* | Spectral Radiative Flux (WL - 554µW) | µW/cm2/nm |
| *var00305* | Spectral Radiative Flux (WL - 590µW) | µW/cm2/nm |
| *var00306* | Spectral Radiative Flux (WL - 628µW) | µW/cm2/nm |
| *var00307* | Spectral Radiative Flux (WL - 656µW) | µW/cm2/nm |
| *var00308* | Spectral Radiative Flux (WL - 699µW) | µW/cm2/nm |
| *var00309* | Spectral Photon Flux (WL - 398µmol) | µmol/m2/s |
| *var00310* | Spectral Photon Flux (WL - 448µmol) | µmol/m2/s |
| *var00311* | Spectral Photon Flux (WL - 470µmol) | µmol/m2/s |
| *var00312* | Spectral Photon Flux (WL - 524µmol) | µmol/m2/s |
| *var00313* | Spectral Photon Flux (WL - 554µmol) | µmol/m2/s |
| *var00314* | Spectral Photon Flux (WL - 590µmol) | µmol/m2/s |
| *var00315* | Spectral Photon Flux (WL - 628µmol) | µmol/m2/s |
| *var00316* | Spectral Photon Flux (WL - 656µmol) | µmol/m2/s |
| *var00317* | Spectral Photon Flux (WL - 699µmol) | µmol/m2/s |
| *var00318* | Daily Photosynthetically Active Photon Flux | µmol/m2/day |
| *var00320* | Fluorescence | V |
| *var00321* | Logger Temperature | C |
| *var00322* | Photosynthetically Active Photon Flux | µmol/m2/s |
| *var00323* | Surface Photosynthetically Active Photon Flux | µmol/m2/s |
| *var00324* | Posidonia Sinuosa Count | counts |
| *var00325* | Posidonia Sinuosa Density | counts/m2 |
| *var00326* | Posidonia Sinuosa Above Ground Biomass | mmol C/m2 |
| *var00327* | Posidonia Sinuosa Below Ground Biomass | mmol C/m2 |
| *var00328* | Phaeophytin-a | µg/l |
| *var00329* | Copper | mg/L |
| *var00330* | Lead | mg/L |
| *var00331* | Nickel | mg/L |
| *var00332* | Silver | mg/L |
| *var00333* | Zinc | mg/L |
| *var00334* | Filtered Copper | μg/L |
| *var00335* | Benzene | μg/L |
| *var00336* | Toluene | μg/L |
| *var00337* | Ethylbenzene | μg/L |
| *var00338* | Xylene | μg/L |
| *var00339* | m,p-Xylene | μg/L |
| *var00340* | Total BTEX | μg/L |
| *var00341* | TPH C6 - C9 | μg/L |
| *var00342* | TPH C10 - C14 | μg/L |
| *var00343* | TPH C15 - C28 | μg/L |
| *var00344* | TPH C29 - C36 | μg/L |
| *var00345* | Total TPH | μg/L |
| *var00346* | TRH C6-C10 | μg/L |
| *var00347* | TRH gtC10-C16 | μg/L |
| *var00348* | TRH gtC16-C34 | μg/L |
| *var00349* | TRH gtC34-C40 | μg/L |
| *var00350* | Total TRHs | μg/L |
| *var00351* | Posidonia Sinuosa Total Biomass | mmol C/m2 |
| *var00352* | Posidonia Sinuosa Dry Weight | g |


