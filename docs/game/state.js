const SPOTS=[{n:'Ridge',x:170,y:350},{n:'Bridge',x:360,y:500},{n:'Village',x:550,y:350}],CALL=['Bravo','Charlie','Delta','Echo'];
const SERVER='wss://ink-skirmish.onrender.com'; // for GitHub Pages, put your server here, e.g. 'wss://your-app.example.com'
let state='home',time=0,strokes=[],allies={},tool='atk',log=[],team=[],side=0,me='Alpha',opponents='',humans=1,dirty=true,gain,ws,token,sentAt=0;
try{token=localStorage.getItem('gridToken')}catch(e){}
