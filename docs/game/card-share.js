/* Share button on the result screen: sends the card as a PNG, or saves it where files cannot be shared. */
function cardShare(){
  cardMake().toBlob(async b=>{
    const f=new File([b],'ink-skirmish.png',{type:'image/png'});
    try{
      if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Ink Skirmish'});return}
    }catch(e){if(e.name==='AbortError')return}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  });
}
