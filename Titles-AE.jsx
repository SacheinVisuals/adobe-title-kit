#target aftereffects
(function () {
    function readRows() {
        var file = File.openDialog("Select a UTF-8 tab-separated speaker list (.tsv)");
        if (!file) return [];
        file.encoding = "UTF-8";
        if (!file.open("r")) throw Error("Cannot open the list.");
        var data;
        try { data = file.read(); } finally { file.close(); }
        var lines = data.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/), rows = [];
        if (lines[0] !== "Name\tRole") throw Error("Expected Name and Role separated by a tab.");
        for (var i = 1; i < lines.length; i++) {
            if (!/\S/.test(lines[i])) continue;
            var pair = lines[i].split("\t");
            if (pair.length !== 2 || !/\S/.test(pair[0]) || !/\S/.test(pair[1]))
                throw Error("Check both columns on line " + (i + 1));
            rows.push(pair);
        }
        if (!rows.length || rows.length > 20) throw Error("Use 1 to 20 speakers per batch.");
        return rows;
    }
    function makeTitle(row) {
        var comp = app.project.items.addComp("Title - " + row[0],1920,1080,1,6,30);
        function animate(layer,x,y,delay) {
            var tr = layer.property("ADBE Transform Group");
            tr.property("ADBE Position").setValuesAtTimes([delay,delay+0.4,5.5,6],
                [[x-70,y],[x,y],[x,y],[x-70,y]]);
            tr.property("ADBE Opacity").setValuesAtTimes([delay,delay+0.35,5.5,6],[0,100,100,0]);
        }
        function line(label,value,size,y,color,delay) {
            var layer = comp.layers.addText(value);
            layer.name = label;
            var src = layer.property("ADBE Text Properties").property("ADBE Text Document");
            var t = src.value;
            t.resetCharStyle();
            t.fontSize = size;
            t.applyFill = true;
            t.fillColor = color;
            t.applyStroke = false;
            t.justification = ParagraphJustification.LEFT_JUSTIFY;
            src.setValue(t);
            var width = layer.sourceRectAtTime(1,false).width;
            if (width > 880) { t.fontSize = size * 880 / width; src.setValue(t); }
            animate(layer,147,y,delay);
        }
        animate(comp.layers.addSolid([16/255,36/255,66/255],"Panel",980,170,1),586,895,0);
        animate(comp.layers.addSolid([66/255,234/255,198/255],"Accent",12,170,1),102,895,0);
        line("Name",row[0],58,890,[1,1,1],0.13);
        line("Role",row[1],34,945,[121/255,235/255,213/255],0.23);
        return comp;
    }
    var grouped = false;
    try {
        var rows = readRows();
        if (!rows.length) return;
        if (!app.project) app.newProject();
        app.beginUndoGroup("Create speaker titles");
        grouped = true;
        var first;
        for (var i = 0; i < rows.length; i++) {
            var comp = makeTitle(rows[i]);
            if (!i) first = comp;
        }
        first.openInViewer();
        first.time = 1;
    } catch (e) { alert("Title Kit: " + e.message); }
    finally { if (grouped) app.endUndoGroup(); }
}());
