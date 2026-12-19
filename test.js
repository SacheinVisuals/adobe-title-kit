// Run with Node.js. These mocks check control flow, not Adobe rendering.
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const sample = fs.readFileSync('speakers.tsv','utf8');
for (const host of ['PS','AE']) {
  const code = fs.readFileSync('Titles-'+host+'.jsx','utf8').replace(/^#target .*$/m,'');
  function run(data) {
    const names=[], errors=[], keys=[], texts=[];
    let groups=0;
    const prop = {property:()=>prop, setValuesAtTimes:(times,values)=>keys.push(values),
      value:{resetCharStyle(){}}, setValue(){}};
    const layer = () => ({textItem:{},bounds:[{as:()=>0},0,{as:()=>950}],
      property:()=>prop, sourceRectAtTime:()=>({width:950})});
    const app = {preferences:{rulerUnits:'inches'}, beginUndoGroup(){groups++}, endUndoGroup(){groups--},
      documents:{add(w,h,r,name){names.push(name);return {
        artLayers:{add(){const l=layer();texts.push(l.textItem);return l}},
        selection:{select(){},fill(){},deselect(){}}}}},
      project:{items:{addComp(name){names.push(name);return {openInViewer(){},
        layers:{addSolid:layer,addText(value){texts.push({contents:value});return layer()}}}}}}};
    vm.runInNewContext(code,{app,File:{openDialog:()=>data===null?null:{open:()=>true,read:()=>data,close(){}}},
      SolidColor:function(){this.rgb={}},UnitValue:x=>x, Units:{},NewDocumentMode:{},DocumentFill:{},
      LayerKind:{},Justification:{},ParagraphJustification:{},alert:m=>errors.push(m)});
    assert.equal(groups,0);
    assert.equal(app.preferences.rulerUnits,'inches');
    return {names,errors,keys,text:texts.map(t=>t.contents).filter(Boolean)};
  }
  const result=run('\uFEFF'+sample.replace(/\n/g,'\r\n'));
  assert.deepEqual(result.errors,[]);
  assert.deepEqual(result.names,['Title - Asha Roy','Title - Kabir Sen']);
  assert.deepEqual(result.text,['Asha Roy','News Anchor','Kabir Sen','Sports Correspondent']);
  assert.equal(result.keys.length,host==='AE'?16:0);
  for (const bad of ['',sample+'Bad row',sample+'Name\t ',sample+'X\tY\n'.repeat(20)]) {
    const r=run(bad);
    assert.equal(r.errors.length,1);
    assert.equal(r.names.length,0);
  }
  assert.deepEqual(run(null).errors,[]);
  assert.equal(run(null).names.length,0);
  console.log(host+' mock tests passed');
}
