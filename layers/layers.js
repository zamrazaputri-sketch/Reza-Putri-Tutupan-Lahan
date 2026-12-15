var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Tutupan_Lahan_1 = new ol.format.GeoJSON();
var features_Tutupan_Lahan_1 = format_Tutupan_Lahan_1.readFeatures(json_Tutupan_Lahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tutupan_Lahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tutupan_Lahan_1.addFeatures(features_Tutupan_Lahan_1);
var lyr_Tutupan_Lahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tutupan_Lahan_1, 
                style: style_Tutupan_Lahan_1,
                popuplayertitle: 'Tutupan_Lahan',
                interactive: true,
    title: 'Tutupan_Lahan<br />\
    <img src="styles/legend/Tutupan_Lahan_1_0.png" /> 1<br />\
    <img src="styles/legend/Tutupan_Lahan_1_1.png" /> 2<br />\
    <img src="styles/legend/Tutupan_Lahan_1_2.png" /> 3<br />\
    <img src="styles/legend/Tutupan_Lahan_1_3.png" /> 4<br />\
    <img src="styles/legend/Tutupan_Lahan_1_4.png" /> 5<br />\
    <img src="styles/legend/Tutupan_Lahan_1_5.png" /> 6<br />\
    <img src="styles/legend/Tutupan_Lahan_1_6.png" /> 7<br />\
    <img src="styles/legend/Tutupan_Lahan_1_7.png" /> 8<br />\
    <img src="styles/legend/Tutupan_Lahan_1_8.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Tutupan_Lahan_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Tutupan_Lahan_1];
lyr_Tutupan_Lahan_1.set('fieldAliases', {'id': 'id', 'Tutupan La': 'Tutupan La', 'Nilai Cp': 'Nilai Cp', });
lyr_Tutupan_Lahan_1.set('fieldImages', {'id': 'TextEdit', 'Tutupan La': 'TextEdit', 'Nilai Cp': 'TextEdit', });
lyr_Tutupan_Lahan_1.set('fieldLabels', {'id': 'no label', 'Tutupan La': 'inline label - always visible', 'Nilai Cp': 'no label', });
lyr_Tutupan_Lahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});