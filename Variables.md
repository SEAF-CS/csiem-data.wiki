# Variable Standardisation

Fundamental to the data collation program is the concept of data standardisation. All data contained within the data lake is processed nightly into standardised data products.

As part of this standardisation, all incoming variables need to be converted into a common variable name and unit. To facilitate this, a global variable translation glossary is being developed, which will allow the data engineers to quickly and transparently create importation scripts to process new datasets.


## CSIEM Variables


| Variable ID | Name | Units | Category | 
| :--- | :----: | :----: | :----: |
| *var00001* | E coli | cfu/100mL | Water Quality (Contaminants) |
| *var00002* | Enterococci | cfu/100mL | Water Quality (Contaminants) |
| *var00003* | TN:TP | mg N / mg P | Water Quality (Nutrient) |
| *var00004* | Organic Nitrogen | mg/L | Water Quality (Nutrient) |
| *var00005* | Organic Phosphorus | mg/L | Water Quality (Nutrient) |
| *var00006* | Salinity | psu | Water Quality (PhysChm) |
| *var00007* | Temperature | C | Water Quality (PhysChm) |
| *var00008* | Depth | m | Hydrodynamics |
| *var00009* | Total Nitrogen | mg/L | Water Quality (Nutrient) |
| *var00010* | Total Phosphorus | mg/L | Water Quality (Nutrient) |
| *var00011* | Total Organic Carbon | mg/L | Water Quality (Nutrient) |
| *var00012* | Total Suspended Solids | mg/L | Water Quality (Nutrient) |
| *var00013* | Turbidity | NTU | Water Quality (Light) |
| *var00014* | Chlorophyll-a | µg/l | Water Quality (Nutrient) |
| *var00016* | Suspended Solids #1 | mg/L | Water Quality (Nutrient) |
| *var00017* | Sediment Mass #1 | g/m^2 | Sediment |
| *var00018* | Suspended Solids #2 | mg/L | Water Quality (Nutrient) |
| *var00019* | Sediment Mass #2 | g/m^2 | Sediment |
| *var00020* | Suspended Solids #3 | mg/L | Water Quality (Nutrient) |
| *var00021* | Sediment Mass #3 | g/m^2 | Sediment |
| *var00022* | Water Age | days | Hydrodynamics |
| *var00023* | Dissolved Oxygen | mg/L | Water Quality (PhysChm) |
| *var00024* | Reactive Silica | mg/L | Water Quality (Nutrient) |
| *var00025* | Ammonium | mg/L | Water Quality (Nutrient) |
| *var00026* | Nitrate | mg/L | Water Quality (Nutrient) |
| *var00027* | Filterable Reactive Phosphate | mg/L | Water Quality (Nutrient) |
| *var00028* | Adsorped Phosphate | mg/L | Water Quality (Nutrient) |
| *var00029* | Dissolved Organic Carbon | mg/L | Water Quality (Nutrient) |
| *var00030* | Dissolved Organic Carbon (refractory) | mg/L | Water Quality (Nutrient) |
| *var00031* | Particulate Organic Carbon | mg/L | Water Quality (Nutrient) |
| *var00032* | Dissolved Organic Nitrogen | mg/L | Water Quality (Nutrient) |
| *var00033* | Particulate Organic Nitrogen | mg/L | Water Quality (Nutrient) |
| *var00034* | Dissolved Organic Nitrogen (refractory) | mg/L | Water Quality (Nutrient) |
| *var00035* | Dissolved Organic Phosphorus | mg/L | Water Quality (Nutrient) |
| *var00036* | Particulate Organic Phosphorus | mg/L | Water Quality (Nutrient) |
| *var00037* | Dissolved Organic Phosphorus (refractory) | mg/L | Water Quality (Nutrient) |
| *var00038* | Phytoplankton Biomass (greens) | mmol C/m^3 | Ecology (Planktonic) |
| *var00039* | Phytoplankton Biomass (crypt) | mmol C/m^3 | Ecology (Planktonic) |
| *var00040* | Phytoplankton Biomass (diatom) | mmol C/m^3 | Ecology (Planktonic) |
| *var00041* | Phytoplankton Biomass (dino) | mmol C/m^3 | Ecology (Planktonic) |
| *var00042* | Filamentous Algae (floating) | mmol C/m^3 | Ecology (Benthic) |
| *var00043* | Filamentous Algae Nitrogen (floating) | mmol N/m^3 | Ecology (Benthic) |
| *var00044* | Filamentous Algae Phosphorus (floating) | mmol P/m^3 | Ecology (Benthic) |
| *var00045* | Filamentous Algae Biomass (total) | g DW/m^2 | Ecology (Benthic) |
| *var00046* | Filamentous Algae Biomass (total) | g DW/m^2 | Ecology (Benthic) |
| *var00047* | Filamentous Algae Biomass (total) | g DW/m^2 | Ecology (Benthic) |
| *var00048* | O2 Dissolved Sediment Flux | mmol O_2/m^2 | Water Quality (Nutrient) |
| *var00049* | DIC Dissolved Sediment Flux | mmol C/m^2 | Water Quality (Nutrient) |
| *var00050* | NH4 Dissolved Sediment Flux | mmol N/m^2 | Water Quality (Nutrient) |
| *var00051* | NO3 Dissolved Sediment Flux | mmol N/m^2 | Water Quality (Nutrient) |
| *var00052* | FRP Dissolved Sediment Flux | mmol P/m^2 | Water Quality (Nutrient) |
| *var00053* | POC Dissolved Sediment Flux | mmol C/m^2 | Water Quality (Nutrient) |
| *var00054* | DOC Dissolved Sediment Flux | mmol C/m^2 | Water Quality (Nutrient) |
| *var00055* | PON Dissolved Sediment Flux | mmol N/m^2 | Water Quality (Nutrient) |
| *var00056* | DON Dissolved Sediment Flux | mmol N/m^2 | Water Quality (Nutrient) |
| *var00057* | POP Dissolved Sediment Flux | mmol P/m^2 | Water Quality (Nutrient) |
| *var00058* | DOP Dissolved Sediment Flux | mmol P/m^2 | Water Quality (Nutrient) |
| *var00059* | Photosynthetically Active Radiation | W/m^2 | Light |
| *var00060* | Ruppia Gross Primary Productivity | mmol C/m^3/d | Ecology (Benthic) |
| *var00061* | Ruppia Net Primary Productivity | mmol C/m^3/d | Ecology (Benthic) |
| *var00062* | Ruppia Biomass | mmol C/m^2 | Ecology (Benthic) |
| *var00063* | Ruppia Leaf Area Index | m^2/m^2 | Ecology (Benthic) |
| *var00064* | Ruppia Biomass (above-ground) | mmol C/m^2 | Ecology (Benthic) |
| *var00065* | Ruppia Biomass (below-ground) | mmol C/m^2 | Ecology (Benthic) |
| *var00066* | Ruppia Root Depth | m | Ecology (Benthic) |
| *var00067* | Ruppia O2 Injection Rate | mmol O_2/m^2 | Ecology (Benthic) |
| *var00068* | SS1 Sedimentation Velocity | m/d | Sediment |
| *var00069* | SS1 Sedimentation Rate | g/m^3/d | Sediment |
| *var00070* | SS2 Sedimentation Velocity | m/d | Sediment |
| *var00071* | SS2 Sedimentation Rate | g/m^3/d | Sediment |
| *var00072* | SS3 Sedimentation Velocity | m/d | Sediment |
| *var00073* | SS3 Sedimentation Rate | g/m^3/d | Sediment |
| *var00074* | Sediment Mass | g/m^2 | Sediment |
| *var00075* | Critical Shear Stress | N/m^2 | Sediment |
| *var00076* | Resuspension Rate | g/m^2/d | Sediment |
| *var00077* | SS1 Sediment Fraction | v/v | Sediment |
| *var00078* | SS2 Sediment Fraction | v/v | Sediment |
| *var00079* | SS3 Sediment Fraction | v/v | Sediment |
| *var00080* | SS Sedimentation Rate | g/m^3/d | Sediment |
| *var00081* | SS Net SWI Flux | g/m^2/d | Sediment |
| *var00082* | Change in SWI Position | m | Sediment |
| *var00083* | SS Resuspension Rate | g/m^2/d | Sediment |
| *var00084* | Bottom Shear Stress | N/m^2 | Hydrodynamics |
| *var00085* | O2 Saturation | % | Water Quality (PhysChm) |
| *var00087* | O2 Atmospheric Flux | mmol O_2/m^2 | Water Quality (PhysChm) |
| *var00088* | O2 Dissolved Sediment Exchange Rate | mmol O_2/m^3 | Water Quality (PhysChm) |
| *var00089* | O2 Atmospheric Exchange Rate | mmol O_2/m^3 | Water Quality (PhysChm) |
| *var00090* | Si Dissolved Sediment Flux | mmol Si/m^2 | Water Quality (Nutrient) |
| *var00093* | Nitrification Rate | mmol N/m^3/d | Water Quality (Nutrient) |
| *var00094* | Denitrification Rate | mmol N/m^3/d | Water Quality (Nutrient) |
| *var00095* | Annamox Rate | mmol N/m^3/d | Water Quality (Nutrient) |
| *var00096* | DNRA Rate | mmol N/m^3/d | Water Quality (Nutrient) |
| *var00097* | DIN Atmospheric Deposition Flux | mmol N/m^2/d | Water Quality (Nutrient) |
| *var00098* | PIP Sedimentation Rate | mmol P/m^3/d | Water Quality (Nutrient) |
| *var00099* | PIP Resuspension Rate | mmol P/m^2/d | Water Quality (Nutrient) |
| *var00100* | PIP Net SWI Flux | mmol P/m^2/d | Water Quality (Nutrient) |
| *var00101* | FRP Sorption Rate | mmol P/m^3/d | Water Quality (Nutrient) |
| *var00103* | DIP Atmospheric Deposition Flux | mmol P/m^2/d | Water Quality (Nutrient) |
| *var00104* | POC Sedimentation Rate | mmol C/m^3/d | Water Quality (Nutrient) |
| *var00105* | PON Sedimentation Rate | mmol N/m^3/d | Water Quality (Nutrient) |
| *var00106* | POP Sedimentation Rate | mmol P/m^3/d | Water Quality (Nutrient) |
| *var00107* | OM Sediment Fraction | v/v | Sediment |
| *var00108* | Chromophoric DOM | /m | Water Quality (PhysChm) |
| *var00109* | Sediment Total Organic Carbon | mmol C/m^2 | Sediment |
| *var00110* | Sediment Total Organic Nitrogen | mmol N/m^2 | Sediment |
| *var00111* | Sediment Total Organic Phosphorus | mmol P/m^2 | Sediment |
| *var00112* | POC Net SWI Flux | mmol C/m^2/d | Water Quality (Nutrient) |
| *var00113* | DOC Net SWI Flux | mmol C/m^2/d | Water Quality (Nutrient) |
| *var00114* | PON Net SWI Flux | mmol N/m^2/d | Water Quality (Nutrient) |
| *var00115* | DON Net SWI Flux | mmol N/m^2/d | Water Quality (Nutrient) |
| *var00116* | POP Net SWI Flux | mmol P/m^2/d | Water Quality (Nutrient) |
| *var00117* | DOP Net SWI Flux | mmol P/m^2/d | Water Quality (Nutrient) |
| *var00118* | POC Resuspension Rate | mmol C/m^2/d | Water Quality (Nutrient) |
| *var00119* | PON Resuspension Rate | mmol N/m^2/d | Water Quality (Nutrient) |
| *var00120* | POP Resuspension Rate | mmol P/m^2/d | Water Quality (Nutrient) |
| *var00121* | POC Hydrolysis Rate | mmol C/m^3/d | Water Quality (Nutrient) |
| *var00122* | PON Hydrolysis Rate | mmol N/m^3/d | Water Quality (Nutrient) |
| *var00123* | POP Hydrolysis Rate | mmol P/m^3/d | Water Quality (Nutrient) |
| *var00124* | DOC Mineralisation Rate | mmol C/m^3/d | Water Quality (Nutrient) |
| *var00125* | DON Mineralisation Rate | mmol N/m^3/d | Water Quality (Nutrient) |
| *var00126* | DOP Mineralisation Rate | mmol P/m^3/d | Water Quality (Nutrient) |
| *var00127* | DOC Mineralisation Rate (anaerobic) | mmol C/m^3/d | Water Quality (Nutrient) |
| *var00128* | DOC Mineralisation Rate (denitrification) | mmol C/m^3/d | Water Quality (Nutrient) |
| *var00129* | Wind Direction | deg | Meteorology |
| *var00130* | Wind Speed | m/s | Meteorology |
| *var00131* | Chlorophyll-b | µg/L | Water Quality (Nutrient) |
| *var00132* | Chlorophyll-c | µg/L | Water Quality (Nutrient) |
| *var00133* | Cloud Cover | % | Meteorology |
| *var00134* | Specific Conductivity | µS/cm | Water Quality (PhysChm) |
| *var00135* | Flow Status |   | Hydrology |
| *var00136* | Total Kjeldahl Nitrogen | mg/L | Water Quality (Nutrient) |
| *var00137* | pH | - | Water Quality (PhysChm) |
| *var00138* | Phaeophytin-a | mg/L | Water Quality (Nutrient) |
| *var00139* | Total Alkalinity | mg/L | Water Quality (Nutrient) |
| *var00140* | Secchi Depth | m | Light |
| *var00141* | Tide Status |  | Hydrodynamics |
| *var00142* | Discharge (max) | m3/s | Hydrology |
| *var00143* | Discharge | m3/s | Hydrology |
| *var00144* | Discharge (min) | m3/s | Hydrology |
| *var00145* | Daily Discharge | ML/day | Hydrology |
| *var00146* | Stage Height CTF (max) | m above datum | Hydrology |
| *var00147* | Stage Height CTF | m above datum | Hydrology |
| *var00148* | Stage Height CTF (min) | m above datum | Hydrology |
| *var00149* | Stage Height (max) | m above datum | Hydrology |
| *var00150* | Stage Height | m above datum | Hydrology |
| *var00151* | Stage Height (min) | m above datum | Hydrology |
| *var00152* | Precipitation | m | Meteorology |
| *var00153* | Air Temperature | C | Meteorology |
| *var00154* | Wet Bulb Air Temperature | C | Meteorology |
| *var00155* | Dew Point Temperature | C | Meteorology |
| *var00156* | Relative Humidity | % | Meteorology |
| *var00157* | Wind Speed (max) | m/s | Meteorology |
| *var00158* | Cloud Amount of First Group in Eighths | oktas | Meteorology |
| *var00159* | Cloud Height of First Group | ft | Meteorology |
| *var00160* | Cloud Amount of Second Group in Eighths | oktas | Meteorology |
| *var00161* | Cloud Height of Second Group | ft | Meteorology |
| *var00162* | Cloud Amount of Third Group in Eighths | oktas | Meteorology |
| *var00163* | Cloud Height of Third Group | ft | Meteorology |
| *var00164* | Cloud Amount of Fourth Group in Eighths | oktas | Meteorology |
| *var00165* | Cloud Height of Fourth Group | ft | Meteorology |
| *var00166* | Ceilometer Cloud Amount of First Group | oktas | Meteorology |
| *var00167* | Ceilometer Cloud Height of First Group | ft | Meteorology |
| *var00168* | Ceilometer Cloud Amount of Second Group | oktas | Meteorology |
| *var00169* | Ceilometer Cloud Height of Second Group | ft | Meteorology |
| *var00170* | Ceilometer Cloud Amount of Third Group | oktas | Meteorology |
| *var00171* | Ceilometer Cloud Height of Third Group | ft | Meteorology |
| *var00172* | Ceilometer Sky Clear Flag |  | Meteorology |
| *var00173* | Horizontal Visibility | km | Meteorology |
| *var00174* | AWS Visibility | km | Meteorology |
| *var00175* | Present Weather in Code |  | Meteorology |
| *var00177* | Station Level Pressure | hPa | Meteorology |
| *var00178* | Chlorophyll Sample Volume | mL | Water Quality (Nutrient) |
| *var00179* | Bottom Depth | m | Hydrodynamics |
| *var00180* | Water Surface Height | m | Hydrodynamics |
| *var00182* | Tilt | deg | Hydrodynamics |
| *var00183* | Spectral Radiative Flux (WL - 410µW) | µW/cm2/nm | Light |
| *var00184* | Spectral Radiative Flux (WL - 440µW) | µW/cm2/nm | Light |
| *var00185* | Spectral Radiative Flux (WL - 490µW) | µW/cm2/nm | Light |
| *var00186* | Spectral Radiative Flux (WL - 510µW) | µW/cm2/nm | Light |
| *var00187* | Spectral Radiative Flux (WL - 550µW) | µW/cm2/nm | Light |
| *var00188* | Spectral Radiative Flux (WL - 590µW) | µW/cm2/nm | Light |
| *var00189* | Spectral Radiative Flux (WL - 635µW) | µW/cm2/nm | Light |
| *var00190* | Spectral Radiative Flux (WL - 660µW) | µW/cm2/nm | Light |
| *var00191* | Spectral Radiative Flux (WL - 700µW) | µW/cm2/nm | Light |
| *var00192* | ACCELERATIONX | m s-2 | Hydrodynamics |
| *var00193* | ACCELERATIONY | m s-2 | Hydrodynamics |
| *var00194* | ACCELERATIONZ | m s-2 | Hydrodynamics |
| *var00195* | AMPLITUDE1 | counts | Hydrodynamics |
| *var00196* | AMPLITUDE2 | counts | Hydrodynamics |
| *var00197* | AMPLITUDE3 | counts | Hydrodynamics |
| *var00198* | CELL | m | Hydrodynamics |
| *var00199* | DENSITY ANOMALY | kg m-3 | Hydrodynamics |
| *var00201* | HEADING | Degrees clockwise from true North | Hydrodynamics |
| *var00202* | LOWER_UCUR | m s-1 | Hydrodynamics |
| *var00203* | LOWER_VCUR | m s-1 | Hydrodynamics |
| *var00204* | MIDDLE_UCUR | m s-1 | Hydrodynamics |
| *var00205* | MIDDLE_VCUR | m s-1 | Hydrodynamics |
| *var00206* | Pitch | deg | Hydrodynamics |
| *var00207* | PRESSURE | dbar | Hydrodynamics |
| *var00208* | PRESSURE_SENSOR_DEPTH | metres | Hydrodynamics |
| *var00209* | ROLL | degrees | Hydrodynamics |
| *var00210* | SPEED_OF_SOUND | m s-1 | Hydrodynamics |
| *var00211* | UCUR (eastward velocity) | m s-1 | Hydrodynamics |
| *var00212* | UPPER_UCUR | m s-1 | Hydrodynamics |
| *var00213* | UPPER_VCUR | m s-1 | Hydrodynamics |
| *var00214* | VCUR (northward velocity) | m s-1 | Hydrodynamics |
| *var00215* | WCUR | m s-1 | Hydrodynamics |
| *var00216* | Light Attenuation Coefficient | m-1 | Light |
| *var00218* | Density | kg m-3 | Hydrodynamics |
| *var00219* | Fluorescence | - | Water Quality (PhysChm) |
| *var00220* | Prochlorococcus | cellsmL | Ecology (Planktonic) |
| *var00221* | Synechococcus | cellsmL | Ecology (Planktonic) |
| *var00222* | Picoeukaryotes | cellsmL | Ecology (Planktonic) |
| *var00223* | Allo | mg/m3 | Ecology (Planktonic) |
| *var00224* | AlphaBetaCar | mg/m3 | Ecology (Planktonic) |
| *var00225* | Anth | mg/m3 | Ecology (Planktonic) |
| *var00226* | Asta | mg/m3 | Ecology (Planktonic) |
| *var00227* | BetaBetaCar | mg/m3 | Ecology (Planktonic) |
| *var00228* | BetaEpiCar | mg/m3 | Ecology (Planktonic) |
| *var00229* | Butfuco | mg/m3 | Ecology (Planktonic) |
| *var00230* | Cantha | mg/m3 | Ecology (Planktonic) |
| *var00231* | CphlA | mg/m3 | Ecology (Planktonic) |
| *var00232* | CphlB | mg/m3 | Ecology (Planktonic) |
| *var00233* | CphlC1 | mg/m3 | Ecology (Planktonic) |
| *var00234* | CphlC2 | mg/m3 | Ecology (Planktonic) |
| *var00235* | CphlC3 | mg/m3 | Ecology (Planktonic) |
| *var00236* | CphlC1C2 | mg/m3 | Ecology (Planktonic) |
| *var00237* | CphlideA | mg/m3 | Ecology (Planktonic) |
| *var00238* | Diadchr | mg/m3 | Ecology (Planktonic) |
| *var00239* | Diadino | mg/m3 | Ecology (Planktonic) |
| *var00240* | Diato | mg/m3 | Ecology (Planktonic) |
| *var00241* | Dino | mg/m3 | Ecology (Planktonic) |
| *var00242* | DvCphlA+CphlA | mg/m3 | Ecology (Planktonic) |
| *var00243* | DvCphlA | mg/m3 | Ecology (Planktonic) |
| *var00244* | DvCphlB+CphlB | mg/m3 | Ecology (Planktonic) |
| *var00245* | DvCphlB | mg/m3 | Ecology (Planktonic) |
| *var00246* | Echin | mg/m3 | Ecology (Planktonic) |
| *var00247* | Fuco | mg/m3 | Ecology (Planktonic) |
| *var00248* | Gyro | mg/m3 | Ecology (Planktonic) |
| *var00249* | Hexfuco | mg/m3 | Ecology (Planktonic) |
| *var00250* | Ketohexfuco | mg/m3 | Ecology (Planktonic) |
| *var00251* | Lut | mg/m3 | Ecology (Planktonic) |
| *var00252* | Lyco | mg/m3 | Ecology (Planktonic) |
| *var00253* | MgDvp | mg/m3 | Ecology (Planktonic) |
| *var00254* | Neo | mg/m3 | Ecology (Planktonic) |
| *var00255* | Perid | mg/m3 | Ecology (Planktonic) |
| *var00256* | PhideA | mg/m3 | Ecology (Planktonic) |
| *var00257* | PhytinA | mg/m3 | Ecology (Planktonic) |
| *var00258* | PhytinB | mg/m3 | Ecology (Planktonic) |
| *var00259* | Pras | mg/m3 | Ecology (Planktonic) |
| *var00260* | PyrophideA | mg/m3 | Ecology (Planktonic) |
| *var00261* | PyrophytinA | mg/m3 | Ecology (Planktonic) |
| *var00262* | Viola | mg/m3 | Ecology (Planktonic) |
| *var00263* | Zea | mg/m3 | Ecology (Planktonic) |
| *var00264* | Nitrite | mg/L | Water Quality (Nutrient) |
| *var00265* | TSSorganic | mg/L | Water Quality (Nutrient) |
| *var00266* | TSSinorganic | mg/L | Water Quality (Nutrient) |
| *var00267* | Dissolved Inorganic Carbon | mg/L | Water Quality (Nutrient) |
| *var00268* | Pressure Head | m | Hydrodynamics |
| *var00269* | Current Velocity (x component) | m/s | Hydrodynamics |
| *var00270* | Current Velocity (y component) | m/s | Hydrodynamics |
| *var00271* | Significant Wave Height | m | Hydrodynamics |
| *var00272* | Mean 1/3 Wave Height | m | Hydrodynamics |
| *var00273* | Mean 1/10 Wave Height | m | Hydrodynamics |
| *var00274* | Maximum Wave Height | m | Hydrodynamics |
| *var00275* | Mean Wave Height | m | Hydrodynamics |
| *var00276* | Mean Wave Period | s | Hydrodynamics |
| *var00277* | Peak Wave Period | s | Hydrodynamics |
| *var00278* | Mean 1/3 Period | s | Hydrodynamics |
| *var00279* | Mean 1/10 Period | s | Hydrodynamics |
| *var00280* | Maximum Wave Period | s | Hydrodynamics |
| *var00281* | Peak Wave Direction | deg | Hydrodynamics |
| *var00282* | Directional Spread | deg | Hydrodynamics |
| *var00283* | Mean Wave Direction | deg | Hydrodynamics |
| *var00284* | Current Velocity | m/s | Hydrodynamics |
| *var00285* | Current Direction | deg | Hydrodynamics |
| *var00286* | Wind Speed (min) | m/s | Meteorology |
| *var00287* | Wind Direction (std) | deg | Meteorology |
| *var00288* | Station Level Pressure (max) | hPa | Meteorology |
| *var00289* | Station Level Pressure (min) | hPa | Meteorology |
| *var00290* | Station Level Pressure (std) | hPa | Meteorology |
| *var00291* | Surface Solar Irradiance | W/m^2 | Meteorology |
| *var00292* | Surface Solar Irradiance (min) | W/m^2 | Meteorology |
| *var00293* | Surface Solar Irradiance (max) | W/m^2 | Meteorology |
| *var00294* | Surface Solar Irradiance (std) | W/m^2 | Meteorology |
| *var00295* | Surface Photosynthetically Active Photon Flux (max) | µmol/m2/s | Light |
| *var00296* | Surface Photosynthetically Active Photon Flux (min) | µmol/m2/s | Light |
| *var00297* | Surface Photosynthetically Active Photon Flux (std) | µmol/m2/s | Light |
| *var00298* | Daily Surface Photosynthetically Active Photon Flux | µmol/m2/day | Light |
| *var00299* | Daily Solar Irradiance | MJ/day | Meteorology |
| *var00300* | Spectral Radiative Flux (WL - 398µW) | µW/cm2/nm | Light |
| *var00301* | Spectral Radiative Flux (WL - 448µW) | µW/cm2/nm | Light |
| *var00302* | Spectral Radiative Flux (WL - 470µW) | µW/cm2/nm | Light |
| *var00303* | Spectral Radiative Flux (WL - 524µW) | µW/cm2/nm | Light |
| *var00304* | Spectral Radiative Flux (WL - 554µW) | µW/cm2/nm | Light |
| *var00305* | Spectral Radiative Flux (WL - 590µW) | µW/cm2/nm | Light |
| *var00306* | Spectral Radiative Flux (WL - 628µW) | µW/cm2/nm | Light |
| *var00307* | Spectral Radiative Flux (WL - 656µW) | µW/cm2/nm | Light |
| *var00308* | Spectral Radiative Flux (WL - 699µW) | µW/cm2/nm | Light |
| *var00309* | Spectral Photon Flux (WL - 398µmol) | µmol/m2/s | Light |
| *var00310* | Spectral Photon Flux (WL - 448µmol) | µmol/m2/s | Light |
| *var00311* | Spectral Photon Flux (WL - 470µmol) | µmol/m2/s | Light |
| *var00312* | Spectral Photon Flux (WL - 524µmol) | µmol/m2/s | Light |
| *var00313* | Spectral Photon Flux (WL - 554µmol) | µmol/m2/s | Light |
| *var00314* | Spectral Photon Flux (WL - 590µmol) | µmol/m2/s | Light |
| *var00315* | Spectral Photon Flux (WL - 628µmol) | µmol/m2/s | Light |
| *var00316* | Spectral Photon Flux (WL - 656µmol) | µmol/m2/s | Light |
| *var00317* | Spectral Photon Flux (WL - 699µmol) | µmol/m2/s | Light |
| *var00318* | Daily Photosynthetically Active Photon Flux | µmol/m2/day | Light |
| *var00320* | Fluorescence | V | Water Quality (PhysChm) |
| *var00321* | Logger Temperature | C | Misc |
| *var00322* | Photosynthetically Active Photon Flux | µmol/m2/s | Light |
| *var00323* | Surface Photosynthetically Active Photon Flux | µmol/m2/s | Light |
| *var00324* | Posidonia Sinuosa Count | counts | Ecology (Benthic) |
| *var00325* | Posidonia Sinuosa Density | counts/m2 | Ecology (Benthic) |
| *var00326* | Posidonia Sinuosa Above Ground Biomass | mmol C/m2 | Ecology (Benthic) |
| *var00327* | Posidonia Sinuosa Below Ground Biomass | mmol C/m2 | Ecology (Benthic) |
| *var00328* | Phaeophytin-a | µg/l | Water Quality (Nutrient) |
| *var00329* | Copper | mg/L | Water Quality (Contaminants) |
| *var00330* | Lead | mg/L | Water Quality (Contaminants) |
| *var00331* | Nickel | mg/L | Water Quality (Contaminants) |
| *var00332* | Silver | mg/L | Water Quality (Contaminants) |
| *var00333* | Zinc | mg/L | Water Quality (Contaminants) |
| *var00334* | Filtered Copper | μg/L | Water Quality (Contaminants) |
| *var00335* | Benzene | μg/L | Water Quality (Contaminants) |
| *var00336* | Toluene | μg/L | Water Quality (Contaminants) |
| *var00337* | Ethylbenzene | μg/L | Water Quality (Contaminants) |
| *var00338* | Xylene | μg/L | Water Quality (Contaminants) |
| *var00339* | m,p-Xylene | μg/L | Water Quality (Contaminants) |
| *var00340* | Total BTEX | μg/L | Water Quality (Contaminants) |
| *var00341* | TPH C6 - C9 | μg/L | Water Quality (Contaminants) |
| *var00342* | TPH C10 - C14 | μg/L | Water Quality (Contaminants) |
| *var00343* | TPH C15 - C28 | μg/L | Water Quality (Contaminants) |
| *var00344* | TPH C29 - C36 | μg/L | Water Quality (Contaminants) |
| *var00345* | Total TPH | μg/L | Water Quality (Contaminants) |
| *var00346* | TRH C6-C10 | μg/L | Water Quality (Contaminants) |
| *var00347* | TRH gtC10-C16 | μg/L | Water Quality (Contaminants) |
| *var00348* | TRH gtC16-C34 | μg/L | Water Quality (Contaminants) |
| *var00349* | TRH gtC34-C40 | μg/L | Water Quality (Contaminants) |
| *var00350* | Total TRHs | μg/L | Water Quality (Contaminants) |
| *var00351* | Posidonia Sinuosa Total Biomass | mmol C/m2 | Ecology (Benthic) |
| *var00352* | Posidonia Sinuosa Dry Weight | g | Ecology (Benthic) |


