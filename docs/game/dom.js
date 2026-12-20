const $=id=>document.getElementById(id);
const tides=InkTides.create();
const src=$('src'),view=$('view'),ctx=src.getContext('2d');
let wallet={coins:0,xp:0};
const sheet=document.createElement('div');sheet.id='sheet';sheet.setAttribute('drawable','');
$('park').appendChild(sheet);
const box=(x,y,w,h,cls,text,size,extra='')=>`<div class="p ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${size}px;line-height:${size*1.15}px;${extra}">${text}</div>`;
