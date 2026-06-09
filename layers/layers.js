var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_FresnosRehechorehecho_1 = new ol.format.GeoJSON();
var features_FresnosRehechorehecho_1 = format_FresnosRehechorehecho_1.readFeatures(json_FresnosRehechorehecho_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FresnosRehechorehecho_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FresnosRehechorehecho_1.addFeatures(features_FresnosRehechorehecho_1);
var lyr_FresnosRehechorehecho_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FresnosRehechorehecho_1, 
                style: style_FresnosRehechorehecho_1,
                popuplayertitle: 'Fresnos Rehecho — rehecho',
                interactive: true,
    title: 'Fresnos Rehecho — rehecho<br />\
    <img src="styles/legend/FresnosRehechorehecho_1_0.png" /> 1 - 1<br />\
    <img src="styles/legend/FresnosRehechorehecho_1_1.png" /> 1 - 1<br />\
    <img src="styles/legend/FresnosRehechorehecho_1_2.png" /> 1 - 2<br />\
    <img src="styles/legend/FresnosRehechorehecho_1_3.png" /> 2 - 2<br />\
    <img src="styles/legend/FresnosRehechorehecho_1_4.png" /> 2 - 3<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_FresnosRehechorehecho_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_FresnosRehechorehecho_1];
lyr_FresnosRehechorehecho_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_FresnosRehechorehecho_1.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ESPECIE': 'TextEdit', 'DN_cm': 'TextEdit', 'DB_cm': 'TextEdit', 'H': 'TextEdit', 'SF': 'Range', 'DN_m': 'TextEdit', 'AB': 'TextEdit', 'V': 'TextEdit', });
lyr_FresnosRehechorehecho_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_FresnosRehechorehecho_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});