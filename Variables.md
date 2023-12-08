# Variable Standardisation

Fundamental to the data collation program is the concept of data standardisation. All data contained within the data lake is processed nightly into standardised data products.

As part of this standardisation, all incoming variables need to be converted into a common variable name and unit. To facilitate this, a global variable translation glossary is being developed, which will allow the data engineers to quickly and transparently create importation scripts to process new datasets.


## CSIEM Variables


| Variable ID | Name | Units | Symbol | Programmatic Name | 
| :--- | :----: | :----: | :----: | :--- |
| *var00001* | E coli | cfu/100mL | C_{ecoli} | e_coli |
| *var00002* | Enterococci | cfu/100mL | C_{entercocci} | enterococci |
| *var00003* | TN:TP | mg N / mg P | TN:TP | tn_tp_ratio |
| *var00004* | Organic Nitrogen | mg/L | ON | organic_nitrogen |
| *var00005* | Organic Phosphorus | mg/L | OP | organic_phosphorus |
| *var00006* | Salinity | psu | S | salinity |
| *var00007* | Temperature | C | T | temperature |
| *var00008* | Depth | m | D | depth |
| *var00009* | Total Nitrogen | mg/L | TN | total_nitrogen |
| *var00010* | Total Phosphorus | mg/L | TP | total_phosphorus |
| *var00011* | Total Organic Carbon | mg/L | TOC | total_organic_carbon |
| *var00012* | Total Suspended Solids | mg/L | TSS | total_suspended_solids |
| *var00013* | Turbidity | NTU | C_T | turbidity |
| *var00014* | Chlorophyll-a | µg/l | Chl-a | tchl_a |
| *var00016* | Suspended Solids #1 | mg/L | SS_1 | suspended_solids_1 |
| *var00017* | Sediment Mass #1 | g/m^2 | SS_1_{SED} | sediment_mass_1 |
| *var00018* | Suspended Solids #2 | mg/L | SS_2 | suspended_solids_2 |
| *var00019* | Sediment Mass #2 | g/m^2 | SS_2_{SED} | sediment_mass_2 |
| *var00020* | Suspended Solids #3 | mg/L | SS_3 | suspended_solids_3 |
| *var00021* | Sediment Mass #3 | g/m^2 | SS_3_{SED} | sediment_mass_3 |
| *var00022* | Water Age | days | \tau_{age} | water_age |
| *var00023* | Dissolved Oxygen | mg/L | O_2 | oxygen |
| *var00024* | Reactive Silica | mg/L | RSi | reactive_silica |
| *var00025* | Ammonium | mg/L | NH_4 | ammonium |
| *var00026* | Nitrate | mg/L | NO_3 | nitrate |
| *var00027* | Filterable Reactive Phosphate | mg/L | FRP | filterable_reactive_phosphate |
| *var00028* | Adsorped Phosphate | mg/L | FRP_{ads} | adsorped_phosphate |
| *var00029* | Dissolved Organic Carbon | mg/L | DOC | dissolved_organic_carbon |
| *var00030* | Dissolved Organic Carbon (refractory) | mg/L | DOC_R | dissolved_organic_carbon_refractory |
| *var00031* | Particulate Organic Carbon | mg/L | POC | particulate_organic_carbon |
| *var00032* | Dissolved Organic Nitrogen | mg/L | DON | dissolved_organic_nitrogen |
| *var00033* | Particulate Organic Nitrogen | mg/L | PON | particulate_organic_nitrogen |
| *var00034* | Dissolved Organic Nitrogen (refractory) | mg/L | DON_R | dissolved_organic_nitrogen_refractory |
| *var00035* | Dissolved Organic Phosphorus | mg/L | DOP | dissolved_organic_phosphorus |
| *var00036* | Particulate Organic Phosphorus | mg/L | POP | particulate_organic_phosphorus |
| *var00037* | Dissolved Organic Phosphorus (refractory) | mg/L | DOP_R | dissolved_organic_phosphorus_refractory |
| *var00038* | Phytoplankton Biomass (greens) | mmol C/m^3 | PHY_{grn} | phytoplankton_biomass_greens |
| *var00039* | Phytoplankton Biomass (crypt) | mmol C/m^3 | PHY_{crypt} | phytoplankton_biomass_crypt |
| *var00040* | Phytoplankton Biomass (diatom) | mmol C/m^3 | PHY_{diatom} | phytoplankton_biomass_diatom |
| *var00041* | Phytoplankton Biomass (dino) | mmol C/m^3 | PHY_{dino} | phytoplankton_biomass_dino |
| *var00042* | Filamentous Algae (floating) | mmol C/m^3 | M_{ulva\:(float)} | filamentous_algae_floating |
| *var00043* | Filamentous Algae Nitrogen (floating) | mmol N/m^3 | MIN_{ulva\:(float)} | filamentous_algae_nitrogen_floating |
| *var00044* | Filamentous Algae Phosphorus (floating) | mmol P/m^3 | MIP_{ulva\:(float)} | filamentous_algae_phosphorus_floating |
| *var00045* | Filamentous Algae Biomass (total) | g DW/m^2 | M_{ulva} | filamentous_algae_biomass_total |
| *var00046* | Filamentous Algae Biomass (total) | g DW/m^2 | M_{ulva} | filamentous_algae_biomass_total |
| *var00047* | Filamentous Algae Biomass (total) | g DW/m^2 | M_{ulva} | filamentous_algae_biomass_total |
| *var00048* | O2 Dissolved Sediment Flux | mmol O_2/m^2 | F_{sed}^{oxy} | o2_dissolved_sediment_flux |
| *var00049* | DIC Dissolved Sediment Flux | mmol C/m^2 | mmol C/m^2 | dic_dissolved_sediment_flux |
| *var00050* | NH4 Dissolved Sediment Flux | mmol N/m^2 | mmol N/m^2 | nh4_dissolved_sediment_flux |
| *var00051* | NO3 Dissolved Sediment Flux | mmol N/m^2 | mmol N/m^2 | no3_dissolved_sediment_flux |
| *var00052* | FRP Dissolved Sediment Flux | mmol P/m^2 | mmol P/m^2 | frp_dissolved_sediment_flux |
| *var00053* | POC Dissolved Sediment Flux | mmol C/m^2 | mmol C/m^2 | poc_dissolved_sediment_flux |
| *var00054* | DOC Dissolved Sediment Flux | mmol C/m^2 | F_{dsf}^{doc} | doc_dissolved_sediment_flux |
| *var00055* | PON Dissolved Sediment Flux | mmol N/m^2 | mmol N/m^2 | pon_dissolved_sediment_flux |
| *var00056* | DON Dissolved Sediment Flux | mmol N/m^2 | mmol N/m^2 | don_dissolved_sediment_flux |
| *var00057* | POP Dissolved Sediment Flux | mmol P/m^2 | mmol P/m^2 | pop_dissolved_sediment_flux |
| *var00058* | DOP Dissolved Sediment Flux | mmol P/m^2 | mmol P/m^2 | dop_dissolved_sediment_flux |
| *var00059* | Photosynthetically Active Radiation | W/m^2 | I_{PAR} | photosynthetically_active_radiation |
| *var00060* | Ruppia Gross Primary Productivity | mmol C/m^3/d | mmol C/m^3/d | ruppia_gross_primary_productivity |
| *var00061* | Ruppia Net Primary Productivity | mmol C/m^3/d | mmol C/m^3/d | ruppia_net_primary_productivity |
| *var00062* | Ruppia Biomass | mmol C/m^2 | mmol C/m^2 | ruppia_biomass |
| *var00063* | Ruppia Leaf Area Index | m^2/m^2 | m^2/m^2 | ruppia_leaf_area_index |
| *var00064* | Ruppia Biomass (above-ground) | mmol C/m^2 | mmol C/m^2 | ruppia_biomass_ag |
| *var00065* | Ruppia Biomass (below-ground) | mmol C/m^2 | mmol C/m^2 | ruppia_biomass_bg |
| *var00066* | Ruppia Root Depth | m | m | ruppia_root_depth |
| *var00067* | Ruppia O2 Injection Rate | mmol O_2/m^2 | mmol O_2/m^2 | ruppia_o2_injection_rate |
| *var00068* | SS1 Sedimentation Velocity | m/d | m/d | ss1_sedimentation_velocity |
| *var00069* | SS1 Sedimentation Rate | g/m^3/d | g/m^3/d | ss1_sedimentation_rate |
| *var00070* | SS2 Sedimentation Velocity | m/d | m/d | ss2_sedimentation_velocity |
| *var00071* | SS2 Sedimentation Rate | g/m^3/d | g/m^3/d | ss2_sedimentation_rate |
| *var00072* | SS3 Sedimentation Velocity | m/d | m/d | ss3_sedimentation_velocity |
| *var00073* | SS3 Sedimentation Rate | g/m^3/d | g/m^3/d | ss3_sedimentation_rate |
| *var00074* | Sediment Mass | g/m^2 | g/m^2 | sediment_mass |
| *var00075* | Critical Shear Stress | N/m^2 | N/m^2 | critical_shear_stress |
| *var00076* | Resuspension Rate | g/m^2/d | g/m^2/d | resuspension_rate |
| *var00077* | SS1 Sediment Fraction | v/v | v/v | ss1_sediment_fraction |
| *var00078* | SS2 Sediment Fraction | v/v | v/v | ss2_sediment_fraction |
| *var00079* | SS3 Sediment Fraction | v/v | v/v | ss3_sediment_fraction |
| *var00080* | SS Sedimentation Rate | g/m^3/d | g/m^3/d | ss_sedimentation_rate |
| *var00081* | SS Net SWI Flux | g/m^2/d | g/m^2/d | ss_net_swi_flux |
| *var00082* | Change in SWI Position | m | m | change_in_swi_position |
| *var00083* | SS Resuspension Rate | g/m^2/d | g/m^2/d | ss_resuspension_rate |
| *var00084* | Bottom Shear Stress | N/m^2 | N/m^2 | bottom_shear_stress |
| *var00085* | O2 Saturation | % | % | o2_saturation |
| *var00087* | O2 Atmospheric Flux | mmol O_2/m^2 | mmol O_2/m^2 | o2_atmospheric_flux |
| *var00088* | O2 Dissolved Sediment Exchange Rate | mmol O_2/m^3 | mmol O_2/m^3 | o2_dissolved_sediment_exchange_rate |
| *var00089* | O2 Atmospheric Exchange Rate | mmol O_2/m^3 | mmol O_2/m^3 | o2_atmospheric_exchange_rate |
| *var00090* | Si Dissolved Sediment Flux | mmol Si/m^2 | mmol Si/m^2 | si_dissolved_sediment_flux |
| *var00093* | Nitrification Rate | mmol N/m^3/d | mmol N/m^3/d | nitrification_rate |
| *var00094* | Denitrification Rate | mmol N/m^3/d | mmol N/m^3/d | denitrification_rate |
| *var00095* | Annamox Rate | mmol N/m^3/d | mmol N/m^3/d | annamox_rate |
| *var00096* | DNRA Rate | mmol N/m^3/d | mmol N/m^3/d | dnra_rate |
| *var00097* | DIN Atmospheric Deposition Flux | mmol N/m^2/d | mmol N/m^2/d | din_atmospheric_deposition_flux |
| *var00098* | PIP Sedimentation Rate | mmol P/m^3/d | mmol P/m^3/d | pip_sedimentation_rate |
| *var00099* | PIP Resuspension Rate | mmol P/m^2/d | mmol P/m^2/d | pip_resuspension_rate |
| *var00100* | PIP Net SWI Flux | mmol P/m^2/d | mmol P/m^2/d | pip_net_swi_flux |
| *var00101* | FRP Sorption Rate | mmol P/m^3/d | mmol P/m^3/d | frp_sorption_rate |
| *var00103* | DIP Atmospheric Deposition Flux | mmol P/m^2/d | mmol P/m^2/d | dip_atmospheric_deposition_flux |
| *var00104* | POC Sedimentation Rate | mmol C/m^3/d | mmol C/m^3/d | poc_sedimentation_rate |
| *var00105* | PON Sedimentation Rate | mmol N/m^3/d | mmol N/m^3/d | pon_sedimentation_rate |
| *var00106* | POP Sedimentation Rate | mmol P/m^3/d | mmol P/m^3/d | pop_sedimentation_rate |
| *var00107* | OM Sediment Fraction | v/v | v/v | om_sediment_fraction |
| *var00108* | Chromophoric DOM | /m | /m | chromophoric_dom |
| *var00109* | Sediment Total Organic Carbon | mmol C/m^2 | mmol C/m^2 | sediment_total_organic_carbon |
| *var00110* | Sediment Total Organic Nitrogen | mmol N/m^2 | mmol N/m^2 | sediment_total_organic_nitrogen |
| *var00111* | Sediment Total Organic Phosphorus | mmol P/m^2 | mmol P/m^2 | sediment_total_organic_phosphorus |
| *var00112* | POC Net SWI Flux | mmol C/m^2/d | mmol C/m^2/d | poc_net_swi_flux |
| *var00113* | DOC Net SWI Flux | mmol C/m^2/d | mmol C/m^2/d | doc_net_swi_flux |
| *var00114* | PON Net SWI Flux | mmol N/m^2/d | mmol N/m^2/d | pon_net_swi_flux |
| *var00115* | DON Net SWI Flux | mmol N/m^2/d | mmol N/m^2/d | don_net_swi_flux |
| *var00116* | POP Net SWI Flux | mmol P/m^2/d | mmol P/m^2/d | pop_net_swi_flux |
| *var00117* | DOP Net SWI Flux | mmol P/m^2/d | mmol P/m^2/d | dop_net_swi_flux |
| *var00118* | POC Resuspension Rate | mmol C/m^2/d | mmol C/m^2/d | poc_resuspension_rate |
| *var00119* | PON Resuspension Rate | mmol N/m^2/d | mmol N/m^2/d | pon_resuspension_rate |
| *var00120* | POP Resuspension Rate | mmol P/m^2/d | mmol P/m^2/d | pop_resuspension_rate |
| *var00121* | POC Hydrolysis Rate | mmol C/m^3/d | mmol C/m^3/d | poc_hydrolysis_rate |
| *var00122* | PON Hydrolysis Rate | mmol N/m^3/d | mmol N/m^3/d | pon_hydrolysis_rate |
| *var00123* | POP Hydrolysis Rate | mmol P/m^3/d | mmol P/m^3/d | pop_hydrolysis_rate |
| *var00124* | DOC Mineralisation Rate | mmol C/m^3/d | mmol C/m^3/d | doc_mineralisation_rate |
| *var00125* | DON Mineralisation Rate | mmol N/m^3/d | mmol N/m^3/d | don_mineralisation_rate |
| *var00126* | DOP Mineralisation Rate | mmol P/m^3/d | mmol P/m^3/d | dop_mineralisation_rate |
| *var00127* | DOC Mineralisation Rate (anaerobic) | mmol C/m^3/d | mmol C/m^3/d | doc_mineralisation_rate_anaerobic |
| *var00128* | DOC Mineralisation Rate (denitrification) | mmol C/m^3/d | mmol C/m^3/d | doc_mineralisation_rate_denitrification |
| *var00129* | Wind Direction | deg | deg | wind_direction |
| *var00130* | Wind Speed | m/s | m/s | wind_speed |
| *var00131* | Chlorophyll-b | µg/L | Chl-b | tchl_b |
| *var00132* | Chlorophyll-c | µg/L | Chl-c | tchl_c |
| *var00133* | Cloud Cover | % | % | cloud_cover |
| *var00134* | Specific Conductivity | µS/cm | µS/cm | specific_conductivity |
| *var00135* | Flow Status |   |   | flow_status |
| *var00136* | Total Kjeldahl Nitrogen | mg/L | TKN | total_kjeldahl_nitrogen |
| *var00137* | pH | - | pH | ph |
| *var00138* | Phaeophytin-a | mg/L | mg/L | phaeophytin_a |
| *var00139* | Total Alkalinity | mg/L | CaCO_3 | total_alkalinity |
| *var00140* | Secchi Depth | m | m | secchi_depth |
| *var00141* | Tide Status |  |  | tide_status |
| *var00142* | Discharge (max) | m3/s | m3/s | max_discharge |
| *var00143* | Discharge | m3/s | m3/s | discharge |
| *var00144* | Discharge (min) | m3/s | m3/s | min_discharge |
| *var00145* | Daily Discharge | ML/day | ML/day | daily_discharge |
| *var00146* | Stage Height CTF (max) | m above datum | m above datum | max_stage_height_ctf |
| *var00147* | Stage Height CTF | m above datum | m above datum | mean_stage_height_ctf |
| *var00148* | Stage Height CTF (min) | m above datum | m above datum | min_stage_height_ctf |
| *var00149* | Stage Height (max) | m above datum | m above datum | max_stage_height |
| *var00150* | Stage Height | m above datum | m above datum | mean_stage_height |
| *var00151* | Stage Height (min) | m above datum | m above datum | min_stage_height |
| *var00152* | Precipitation | m | m | precipitation |
| *var00153* | Air Temperature | C | C | air_temperature |
| *var00154* | Wet Bulb Air Temperature | C | C | wet_bulb_air_temperature |
| *var00155* | Dew Point Temperature | C | C | dew_point_temperature |
| *var00156* | Relative Humidity | % | % | relative_humidity |
| *var00157* | Wind Speed (max) | m/s | m/s | max_wind_speed |
| *var00158* | Cloud Amount of First Group in Eighths | oktas | oktas | cloud_amount_of_first_group_in_eighths |
| *var00159* | Cloud Height of First Group | ft | ft | cloud_height_of_first_group |
| *var00160* | Cloud Amount of Second Group in Eighths | oktas | oktas | cloud_amount_of_second_group_in_eighths |
| *var00161* | Cloud Height of Second Group | ft | ft | cloud_height_of_second_group |
| *var00162* | Cloud Amount of Third Group in Eighths | oktas | oktas | cloud_amount_of_third_group_in_eighths |
| *var00163* | Cloud Height of Third Group | ft | ft | cloud_height_of_third_group |
| *var00164* | Cloud Amount of Fourth Group in Eighths | oktas | oktas | cloud_amount_of_fourth_group_in_eighths |
| *var00165* | Cloud Height of Fourth Group | ft | ft | cloud_height_of_fourth_group |
| *var00166* | Ceilometer Cloud Amount of First Group | oktas | oktas | ceilometer_cloud_amount_of_first_group |
| *var00167* | Ceilometer Cloud Height of First Group | ft | ft | ceilometer_cloud_height_of_first_group |
| *var00168* | Ceilometer Cloud Amount of Second Group | oktas | oktas | ceilometer_cloud_amount_of_second_group |
| *var00169* | Ceilometer Cloud Height of Second Group | ft | ft | ceilometer_cloud_height_of_second_group |
| *var00170* | Ceilometer Cloud Amount of Third Group | oktas | oktas | ceilometer_cloud_amount_of_third_group |
| *var00171* | Ceilometer Cloud Height of Third Group | ft | ft | ceilometer_cloud_height_of_third_group |
| *var00172* | Ceilometer Sky Clear Flag |  |  | ceilometer_sky_clear_flag |
| *var00173* | Horizontal Visibility | km | km | horizontal_visibility |
| *var00174* | AWS Visibility | km | km | aws_visibility |
| *var00175* | Present Weather in Code |  |  | present_weather_in_code |
| *var00177* | Station Level Pressure | hPa | hPa | station_level_pressure |
| *var00178* | Chlorophyll Sample Volume | mL | mL | chlorophyll_sample_volume |
| *var00179* | Bottom Depth | m | D | bottom_depth |
| *var00180* | Water Surface Height | m | H | water_surface_height |
| *var00182* | Tilt | deg | deg |  |
| *var00183* | Spectral Radiative Flux (WL - 410µW) | µW/cm2/nm | µW/cm2/nm |  |
| *var00184* | Spectral Radiative Flux (WL - 440µW) | µW/cm2/nm | µW/cm2/nm |  |
| *var00185* | Spectral Radiative Flux (WL - 490µW) | µW/cm2/nm | µW/cm2/nm |  |
| *var00186* | Spectral Radiative Flux (WL - 510µW) | µW/cm2/nm | µW/cm2/nm |  |
| *var00187* | Spectral Radiative Flux (WL - 550µW) | µW/cm2/nm | µW/cm2/nm |  |
| *var00188* | Spectral Radiative Flux (WL - 590µW) | µW/cm2/nm | µW/cm2/nm |  |
| *var00189* | Spectral Radiative Flux (WL - 635µW) | µW/cm2/nm | µW/cm2/nm |  |
| *var00190* | Spectral Radiative Flux (WL - 660µW) | µW/cm2/nm | µW/cm2/nm |  |
| *var00191* | Spectral Radiative Flux (WL - 700µW) | µW/cm2/nm | µW/cm2/nm |  |
| *var00192* | ACCELERATIONX | m s-2 | m s-2 |  |
| *var00193* | ACCELERATIONY | m s-2 | m s-2 |  |
| *var00194* | ACCELERATIONZ | m s-2 | m s-2 |  |
| *var00195* | AMPLITUDE1 | counts | counts |  |
| *var00196* | AMPLITUDE2 | counts | counts |  |
| *var00197* | AMPLITUDE3 | counts | counts |  |
| *var00198* | CELL | m | m |  |
| *var00199* | DENSITY ANOMALY | kg m-3 | kg m-3 |  |
| *var00201* | HEADING | Degrees clockwise from true North | Degrees clockwise from true North |  |
| *var00202* | LOWER_UCUR | m s-1 | m s-1 |  |
| *var00203* | LOWER_VCUR | m s-1 | m s-1 |  |
| *var00204* | MIDDLE_UCUR | m s-1 | m s-1 |  |
| *var00205* | MIDDLE_VCUR | m s-1 | m s-1 |  |
| *var00206* | Pitch | deg | deg |  |
| *var00207* | PRESSURE | dbar | dbar |  |
| *var00208* | PRESSURE_SENSOR_DEPTH | metres | metres |  |
| *var00209* | ROLL | degrees | degrees |  |
| *var00210* | SPEED_OF_SOUND | m s-1 | c |  |
| *var00211* | UCUR (eastward velocity) | m s-1 | m s-1 |  |
| *var00212* | UPPER_UCUR | m s-1 | m s-1 |  |
| *var00213* | UPPER_VCUR | m s-1 | m s-1 |  |
| *var00214* | VCUR (northward velocity) | m s-1 | m s-1 |  |
| *var00215* | WCUR | m s-1 | m s-1 |  |
| *var00216* | Light Attenuation Coefficient | m-1 | K_d | light_attenuation_coefficient |
| *var00218* | Density | kg m-3 | kg m-3 | density |
| *var00219* | Fluorescence | - | - | fluorescence |
| *var00220* | Prochlorococcus | cellsmL | cellsmL | prochlorococcus |
| *var00221* | Synechococcus | cellsmL | cellsmL | synechococcus |
| *var00222* | Picoeukaryotes | cellsmL | cellsmL | picoeukaryotes |
| *var00223* | Allo | mg/m3 | mg/m3 | Allo |
| *var00224* | AlphaBetaCar | mg/m3 | mg/m3 | AlphaBetaCar |
| *var00225* | Anth | mg/m3 | mg/m3 | Anth |
| *var00226* | Asta | mg/m3 | mg/m3 | Asta |
| *var00227* | BetaBetaCar | mg/m3 | mg/m3 | BetaBetaCar |
| *var00228* | BetaEpiCar | mg/m3 | mg/m3 | BetaEpiCar |
| *var00229* | Butfuco | mg/m3 | mg/m3 | Butfuco |
| *var00230* | Cantha | mg/m3 | mg/m3 | Cantha |
| *var00231* | CphlA | mg/m3 | mg/m3 | CphlA |
| *var00232* | CphlB | mg/m3 | mg/m3 | CphlB |
| *var00233* | CphlC1 | mg/m3 | mg/m3 | CphlC1 |
| *var00234* | CphlC2 | mg/m3 | mg/m3 | CphlC2 |
| *var00235* | CphlC3 | mg/m3 | mg/m3 | CphlC3 |
| *var00236* | CphlC1C2 | mg/m3 | mg/m3 | CphlC1C2 |
| *var00237* | CphlideA | mg/m3 | mg/m3 | CphlideA |
| *var00238* | Diadchr | mg/m3 | mg/m3 | Diadchr |
| *var00239* | Diadino | mg/m3 | mg/m3 | Diadino |
| *var00240* | Diato | mg/m3 | mg/m3 | Diato |
| *var00241* | Dino | mg/m3 | mg/m3 | Dino |
| *var00242* | DvCphlA+CphlA | mg/m3 | mg/m3 | DvCphlA_CphlA |
| *var00243* | DvCphlA | mg/m3 | mg/m3 | DvCphlA |
| *var00244* | DvCphlB+CphlB | mg/m3 | mg/m3 | DvCphlB_CphlB |
| *var00245* | DvCphlB | mg/m3 | mg/m3 | DvCphlB |
| *var00246* | Echin | mg/m3 | mg/m3 | Echin |
| *var00247* | Fuco | mg/m3 | mg/m3 | Fuco |
| *var00248* | Gyro | mg/m3 | mg/m3 | Gyro |
| *var00249* | Hexfuco | mg/m3 | mg/m3 | Hexfuco |
| *var00250* | Ketohexfuco | mg/m3 | mg/m3 | Ketohexfuco |
| *var00251* | Lut | mg/m3 | mg/m3 | Lut |
| *var00252* | Lyco | mg/m3 | mg/m3 | Lyco |
| *var00253* | MgDvp | mg/m3 | mg/m3 | MgDvp |
| *var00254* | Neo | mg/m3 | mg/m3 | Neo |
| *var00255* | Perid | mg/m3 | mg/m3 | Perid |
| *var00256* | PhideA | mg/m3 | mg/m3 | PhideA |
| *var00257* | PhytinA | mg/m3 | mg/m3 | PhytinA |
| *var00258* | PhytinB | mg/m3 | mg/m3 | PhytinB |
| *var00259* | Pras | mg/m3 | mg/m3 | Pras |
| *var00260* | PyrophideA | mg/m3 | mg/m3 | PyrophideA |
| *var00261* | PyrophytinA | mg/m3 | mg/m3 | PyrophytinA |
| *var00262* | Viola | mg/m3 | mg/m3 | Viola |
| *var00263* | Zea | mg/m3 | mg/m3 | Zea |
| *var00264* | Nitrite | mg/L | mg/L | Nitrite |
| *var00265* | TSSorganic | mg/L | mg/L | TSSorganic |
| *var00266* | TSSinorganic | mg/L | mg/L | TSSinorganic |
| *var00267* | Dissolved Inorganic Carbon | mg/L | DIC | dissolved_inorganic_carbon |
| *var00268* | Pressure Head | m | H | pressure_head |
| *var00269* | Current Velocity (x component) | m/s | V_x | velocity_x_component_of_current |
| *var00270* | Current Velocity (y component) | m/s | V_y | velocity_y_component_of_current |
| *var00271* | Significant Wave Height | m | WVHT | significant_waveheight |
| *var00272* | Mean 1/3 Wave Height | m | H_{1/3} | mean_1_3_waveheight |
| *var00273* | Mean 1/10 Wave Height | m | H_{1/10} | mean_1_10_waveheight |
| *var00274* | Maximum Wave Height | m | Hmax | maximum_waveheight |
| *var00275* | Mean Wave Height | m | Hmean | mean_wave_height |
| *var00276* | Mean Wave Period | s | Tmean | mean_wave_period |
| *var00277* | Peak Wave Period | s | WVPER | peak_wave_period |
| *var00278* | Mean 1/3 Period | s | T_{1/3} | mean_1_3_period |
| *var00279* | Mean 1/10 Period | s | T_{1/10} | mean_1_10_period |
| *var00280* | Maximum Wave Period | s | Tmax | maximum_wave_period |
| *var00281* | Peak Wave Direction | deg | WVDIR | peak_wave_direction |
| *var00282* | Directional Spread | deg | SprTp | directional_spread |
| *var00283* | Mean Wave Direction | deg | Mdir | mean_wave_direction |
| *var00284* | Current Velocity | m/s | Vmag | current_velocity |
| *var00285* | Current Direction | deg | Vdir | current_direction |
| *var00286* | Wind Speed (min) | m/s | m/s | min_wind_speed |
| *var00287* | Wind Direction (std) | deg | deg | wind_direction_std |
| *var00288* | Station Level Pressure (max) | hPa | hPa | max_station_level_pressure |
| *var00289* | Station Level Pressure (min) | hPa | hPa | min_station_level_pressure |
| *var00290* | Station Level Pressure (std) | hPa | hPa | sea_level_pressure_std |
| *var00291* | Surface Solar Irradiance | W/m^2 | W/m^2 | solar_raditation |
| *var00292* | Surface Solar Irradiance (min) | W/m^2 | W/m^2 | min_solar_raditation |
| *var00293* | Surface Solar Irradiance (max) | W/m^2 | W/m^2 | max_solar_raditation |
| *var00294* | Surface Solar Irradiance (std) | W/m^2 | W/m^2 | solar_raditation_std |
| *var00295* | Surface Photosynthetically Active Photon Flux (max) | µmol/m2/s | µmol/m2/s | max_PAR |
| *var00296* | Surface Photosynthetically Active Photon Flux (min) | µmol/m2/s | µmol/m2/s | min_PAR |
| *var00297* | Surface Photosynthetically Active Photon Flux (std) | µmol/m2/s | µmol/m2/s | PAR_STD |
| *var00298* | Daily Surface Photosynthetically Active Photon Flux | µmol/m2/day | µmol/m2/day | daily_surface_photon_flux |
| *var00299* | Daily Solar Irradiance | MJ/day | MJ/day | daily_solar_irradiance |
| *var00300* | Spectral Radiative Flux (WL - 398µW) | µW/cm2/nm | µW/cm2/nm | spectral_radiative_flux_wl_398 |
| *var00301* | Spectral Radiative Flux (WL - 448µW) | µW/cm2/nm | µW/cm2/nm | spectral_radiative_flux_wl_399 |
| *var00302* | Spectral Radiative Flux (WL - 470µW) | µW/cm2/nm | µW/cm2/nm | spectral_radiative_flux_wl_400 |
| *var00303* | Spectral Radiative Flux (WL - 524µW) | µW/cm2/nm | µW/cm2/nm | spectral_radiative_flux_wl_401 |
| *var00304* | Spectral Radiative Flux (WL - 554µW) | µW/cm2/nm | µW/cm2/nm | spectral_radiative_flux_wl_402 |
| *var00305* | Spectral Radiative Flux (WL - 590µW) | µW/cm2/nm | µW/cm2/nm | spectral_radiative_flux_wl_403 |
| *var00306* | Spectral Radiative Flux (WL - 628µW) | µW/cm2/nm | µW/cm2/nm | spectral_radiative_flux_wl_404 |
| *var00307* | Spectral Radiative Flux (WL - 656µW) | µW/cm2/nm | µW/cm2/nm | spectral_radiative_flux_wl_405 |
| *var00308* | Spectral Radiative Flux (WL - 699µW) | µW/cm2/nm | µW/cm2/nm | spectral_radiative_flux_wl_406 |
| *var00309* | Spectral Photon Flux (WL - 398µmol) | µmol/m2/s | µmol/m2/s | spectral_photon_flux_wl_398 |
| *var00310* | Spectral Photon Flux (WL - 448µmol) | µmol/m2/s | µmol/m2/s | spectral_photon_flux_wl_448 |
| *var00311* | Spectral Photon Flux (WL - 470µmol) | µmol/m2/s | µmol/m2/s | spectral_photon_flux_wl_470 |
| *var00312* | Spectral Photon Flux (WL - 524µmol) | µmol/m2/s | µmol/m2/s | spectral_photon_flux_wl_524 |
| *var00313* | Spectral Photon Flux (WL - 554µmol) | µmol/m2/s | µmol/m2/s | spectral_photon_flux_wl_554 |
| *var00314* | Spectral Photon Flux (WL - 590µmol) | µmol/m2/s | µmol/m2/s | spectral_photon_flux_wl_590 |
| *var00315* | Spectral Photon Flux (WL - 628µmol) | µmol/m2/s | µmol/m2/s | spectral_photon_flux_wl_628 |
| *var00316* | Spectral Photon Flux (WL - 656µmol) | µmol/m2/s | µmol/m2/s | spectral_photon_flux_wl_656 |
| *var00317* | Spectral Photon Flux (WL - 699µmol) | µmol/m2/s | µmol/m2/s | spectral_photon_flux_wl_699 |
| *var00318* | Daily Photosynthetically Active Photon Flux | µmol/m2/day | µmol/m2/day | daily_photon_flux |
| *var00320* | Fluorescence | V | V | fluorescence |
| *var00321* | Logger Temperature | C | T_{logger} | logger_temperature |
| *var00322* | Photosynthetically Active Photon Flux | µmol/m2/s | µmol/m2/s | photosynthetically_active_photon_flux |
| *var00323* | Surface Photosynthetically Active Photon Flux | µmol/m2/s | µmol/m2/s | surface_photosynthetically_active_photon_flux |
| *var00324* | Posidonia Sinuosa Count | counts | counts | posidonia_sinuosa_count |
| *var00325* | Posidonia Sinuosa Density | counts/m2 | counts/m2 | posidonia_sinuosa_density |
| *var00326* | Posidonia Sinuosa Above Ground Biomass | mmol C/m2 | mmol C/m2 | posidonia_sinuosa_above_ground_biomass |
| *var00327* | Posidonia Sinuosa Below Ground Biomass | mmol C/m2 | mmol C/m2 | posidonia_sinuosa_below_ground_biomass |
| *var00328* | Phaeophytin-a | µg/l | µg/l | phaeophytin_a |
| *var00329* | Copper | mg/L | mg/L | copper |
| *var00330* | Lead | mg/L | mg/L | lead |
| *var00331* | Nickel | mg/L | mg/L | nickel |
| *var00332* | Silver | mg/L | mg/L | silver |
| *var00333* | Zinc | mg/L | mg/L | zinc |
| *var00334* | Filtered Copper | μg/L | μg/L | filtered copper |
| *var00335* | Benzene | μg/L | μg/L | benzene |
| *var00336* | Toluene | μg/L | μg/L | toluene |
| *var00337* | Ethylbenzene | μg/L | μg/L | ethylbenzene |
| *var00338* | Xylene | μg/L | μg/L | xylene |
| *var00339* | m,p-Xylene | μg/L | μg/L | m_p_xylene |
| *var00340* | Total BTEX | μg/L | μg/L | total btex |
| *var00341* | TPH C6 - C9 | μg/L | μg/L | tph_c6_c9 |
| *var00342* | TPH C10 - C14 | μg/L | μg/L | tph_c10_c14 |
| *var00343* | TPH C15 - C28 | μg/L | μg/L | tph_c15_c28 |
| *var00344* | TPH C29 - C36 | μg/L | μg/L | tph_c29_c36 |
| *var00345* | Total TPH | μg/L | μg/L | total_tph |
| *var00346* | TRH C6-C10 | μg/L | μg/L | trh_c6_c10 |
| *var00347* | TRH gtC10-C16 | μg/L | μg/L | trh_gtc10_c16 |
| *var00348* | TRH gtC16-C34 | μg/L | μg/L | trh_gtc16_c34 |
| *var00349* | TRH gtC34-C40 | μg/L | μg/L | trh_gtc34_c40 |
| *var00350* | Total TRHs | μg/L | μg/L | total_trhs |
| *var00351* | Posidonia Sinuosa Total Biomass | mmol C/m2 | mmol C/m2 | posidonia_sinuosa_total_biomass |
| *var00352* | Posidonia Sinuosa Dry Weight | g | g | posidonia_sinuosa_dry_weight |


