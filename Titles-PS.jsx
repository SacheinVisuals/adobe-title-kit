#target photoshop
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
    function color(hex) {
        var c = new SolidColor();
        c.rgb.hexValue = hex;
        return c;
    }
    function makeTitle(row) {
        var doc = app.documents.add(1920, 1080, 72, "Title - " + row[0],
            NewDocumentMode.RGB, DocumentFill.TRANSPARENT);
        function bar(label, x, w, hex) {
            var layer = doc.artLayers.add();
            layer.name = label;
            doc.selection.select([[x,810],[x+w,810],[x+w,980],[x,980]]);
            doc.selection.fill(color(hex));
            doc.selection.deselect();
        }
        function line(label, value, size, y, hex) {
            var layer = doc.artLayers.add();
            layer.kind = LayerKind.TEXT;
            var t = layer.textItem;
            t.contents = value;
            t.justification = Justification.LEFT;
            t.size = UnitValue(size, "pt");
            t.color = color(hex);
            t.position = [UnitValue(147,"px"), UnitValue(y,"px")];
            var b = layer.bounds, width = b[2].as("px") - b[0].as("px");
            if (width > 880) t.size = UnitValue(size * 880 / width, "pt");
            layer.name = label;
        }
        bar("Panel",96,980,"102442");
        bar("Accent",96,12,"42EAC6");
        line("Name", row[0], 58, 890, "FFFFFF");
        line("Role", row[1], 34, 945, "79EBD5");
    }
    var previous = app.preferences.rulerUnits;
    try {
        var rows = readRows();
        app.preferences.rulerUnits = Units.PIXELS;
        for (var i = 0; i < rows.length; i++) makeTitle(rows[i]);
    } catch (e) { alert("Title Kit: " + e.message); }
    finally { app.preferences.rulerUnits = previous; }
}());
