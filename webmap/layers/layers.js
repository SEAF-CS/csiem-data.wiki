var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' &middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'http://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_warehouse_sites_1 = new ol.format.GeoJSON();
var features_warehouse_sites_1 = format_warehouse_sites_1.readFeatures(json_warehouse_sites_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_warehouse_sites_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_warehouse_sites_1.addFeatures(features_warehouse_sites_1);
var lyr_warehouse_sites_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_warehouse_sites_1, 
                style: style_warehouse_sites_1,
                interactive: true,
    title: 'warehouse_sites<br />\
    <img src="styles/legend/warehouse_sites_1_0.png" /> Ecology (Benthic)<br />\
    <img src="styles/legend/warehouse_sites_1_1.png" /> Ecology (Planktonic)<br />\
    <img src="styles/legend/warehouse_sites_1_2.png" /> Hydrodynamics<br />\
    <img src="styles/legend/warehouse_sites_1_3.png" /> Hydrology<br />\
    <img src="styles/legend/warehouse_sites_1_4.png" /> Light<br />\
    <img src="styles/legend/warehouse_sites_1_5.png" /> Meteorology<br />\
    <img src="styles/legend/warehouse_sites_1_6.png" /> Misc<br />\
    <img src="styles/legend/warehouse_sites_1_7.png" /> Water Quality (Contaminants)<br />\
    <img src="styles/legend/warehouse_sites_1_8.png" /> Water Quality (Light)<br />\
    <img src="styles/legend/warehouse_sites_1_9.png" /> Water Quality (Nutrient)<br />\
    <img src="styles/legend/warehouse_sites_1_10.png" /> Water Quality (PhysChm)<br />\
    <img src="styles/legend/warehouse_sites_1_11.png" /> <br />'
        });

lyr_Positronretina_0.setVisible(true);lyr_warehouse_sites_1.setVisible(true);
var layersList = [lyr_Positronretina_0,lyr_warehouse_sites_1];
lyr_warehouse_sites_1.set('fieldAliases', {'Agency_Name': 'Agency_Name', 'Agency_Code': 'Agency_Code', 'Program_Name': 'Program_Name', 'Program_Code': 'Program_Code', 'Tag': 'Tag', 'Data_File_Name': 'Data_File_Name', 'Data_File_Location': 'Data_File_Location', 'Status': 'Status', 'Lat': 'Lat', 'Lon': 'Lon', 'Time_Zone': 'Time_Zone', 'Vertical_Datum': 'Vertical_Datum', 'Station_ID': 'Station_ID', 'Site_Description': 'Site_Description', 'Deployment': 'Deployment', 'Deployment_Position': 'Deployment_Position', 'Vertical_Reference': 'Vertical_Reference', 'Site_Mean_Depth': 'Site_Mean_Depth', 'Bad_Data_Code': 'Bad_Data_Code', 'Email': 'Email', 'Variable_ID': 'Variable_ID', 'DataCategory': 'DataCategory', 'Sampling_Rate': 'Sampling_Rate', 'Date_Format': 'Date_Format', 'Depth_Format': 'Depth_Format', 'Variable_Name': 'Variable_Name', 'QC_Code': 'QC_Code', 'X': 'X', 'Y': 'Y', 'calc_SMD': 'calc_SMD', 'mAHD': 'mAHD', });
lyr_warehouse_sites_1.set('fieldImages', {'Agency_Name': 'TextEdit', 'Agency_Code': 'TextEdit', 'Program_Name': 'TextEdit', 'Program_Code': 'TextEdit', 'Tag': 'TextEdit', 'Data_File_Name': 'TextEdit', 'Data_File_Location': 'TextEdit', 'Status': 'TextEdit', 'Lat': 'TextEdit', 'Lon': 'TextEdit', 'Time_Zone': 'TextEdit', 'Vertical_Datum': 'TextEdit', 'Station_ID': 'TextEdit', 'Site_Description': 'TextEdit', 'Deployment': 'TextEdit', 'Deployment_Position': 'TextEdit', 'Vertical_Reference': 'TextEdit', 'Site_Mean_Depth': 'TextEdit', 'Bad_Data_Code': 'TextEdit', 'Email': 'TextEdit', 'Variable_ID': 'TextEdit', 'DataCategory': 'TextEdit', 'Sampling_Rate': 'TextEdit', 'Date_Format': 'TextEdit', 'Depth_Format': 'TextEdit', 'Variable_Name': 'TextEdit', 'QC_Code': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'calc_SMD': 'TextEdit', 'mAHD': 'TextEdit', });
lyr_warehouse_sites_1.set('fieldLabels', {'Agency_Name': 'no label', 'Agency_Code': 'no label', 'Program_Name': 'no label', 'Program_Code': 'no label', 'Tag': 'no label', 'Data_File_Name': 'no label', 'Data_File_Location': 'no label', 'Status': 'no label', 'Lat': 'no label', 'Lon': 'no label', 'Time_Zone': 'no label', 'Vertical_Datum': 'no label', 'Station_ID': 'no label', 'Site_Description': 'no label', 'Deployment': 'no label', 'Deployment_Position': 'no label', 'Vertical_Reference': 'no label', 'Site_Mean_Depth': 'no label', 'Bad_Data_Code': 'no label', 'Email': 'no label', 'Variable_ID': 'no label', 'DataCategory': 'no label', 'Sampling_Rate': 'no label', 'Date_Format': 'no label', 'Depth_Format': 'no label', 'Variable_Name': 'no label', 'QC_Code': 'no label', 'X': 'no label', 'Y': 'no label', 'calc_SMD': 'no label', 'mAHD': 'no label', });
lyr_warehouse_sites_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});