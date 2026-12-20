const flag=k=>{try{return localStorage.getItem(k)==='1'}catch(e){return false}};
const setFlag=k=>{try{localStorage.setItem(k,'1')}catch(e){}};
let tutOn=!flag('inkTut'),nudge='';
