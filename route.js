/* LA ROUTE. Chaque rue = une liste de cases [x, y, type]. SUITE dit où mène chaque rue (plusieurs = carrefour). */
const RUES={
A:[[1.2,15.8,'depart'],[2.2,15.8,'plus1'],[3.2,15.8,'gage'],[4.2,15.8,'bar'],[5.2,15.5,'mystere'],[6,14.8,'gage']],
B:[[5.3,14,'bar'],[4.3,13.7,'trou'],[3.3,13.7,'gage'],[2.3,13.4,'boite'],[1.6,12.6,'radar'],[1.6,11.6,'bar'],[2.3,10.8,'boutique'],[3.3,10.6,'mystere']],
C:[[7,14.9,'plus1'],[8,15.2,'port'],[9,15.5,'gage'],[10,15.5,'plus1'],[11,15.3,'banque'],[12,14.8,'mystere'],[12.6,13.9,'bar'],[12.4,12.9,'plus2'],[11.5,12.4,'boutique'],[10.5,12.3,'taxi'],[9.5,12.3,'trou'],[8.5,12.1,'plus1'],[7.5,11.7,'gage'],[6.5,11.1,'banque'],[5.5,10.7,'pickpocket']],
M:[[4.4,10.6,'remi'],[4.6,9.6,'mystere']],
E:[[3.6,9.2,'casino'],[2.6,8.9,'boutique'],[1.6,8.4,'pickpocket'],[1.2,7.4,'plus2'],[1.3,6.4,'prison'],[1.9,5.5,'gage'],[2.9,5.1,'bar']],
G:[[5,8.6,'radar'],[5,7.6,'prison'],[4.6,6.7,'trou'],[4.2,5.9,'gage']],
H:[[5.6,9.4,'taxi'],[6.6,9.2,'plus1'],[7.6,9.2,'boutique'],[8.6,9.2,'banque']],
I:[[8.6,8.2,'boite'],[8.4,7.2,'casino'],[8.2,6.2,'depanneuse'],[8,5.2,'bar']],
J:[[9.6,9.3,'plus1'],[10.6,9.4,'gage'],[11.6,9.2,'plus2'],[12.4,8.6,'kebab'],[12.6,7.6,'boutique'],[12.3,6.6,'banque'],[11.6,5.9,'mystere'],[10.7,5.5,'plus1']],
N:[[4,4.9,'banque'],[4.4,4,'gage'],[5,3.2,'boite'],[5.9,3,'mystere'],[6.8,3.5,'boutique']],
O:[[7.8,4.2,'peage'],[8.8,4.3,'plus1'],[9.7,4.5,'bar']],
Q:[[10.6,4.5,'mystere']],
U:[[10.2,3.6,'prison'],[9.7,2.7,'depanneuse'],[10.2,1.8,'trou']],
V:[[11.6,4.5,'boutique'],[12.5,3.9,'peage'],[12.7,2.9,'plus1'],[12.3,1.9,'boite']],
Z:[[11.3,1.3,'arrivee']],
/* la rivière : on y entre seulement depuis le port, en barque. À garder en dernier, les numéros de cases sont dans les sauvegardes. */
R:[[8.22,13.9,'bouee'],[7.72,12.95,'peche'],[6.98,10.18,'tourbillon'],[6.85,8.2,'guinguette'],[6.45,6.85,'pirates'],[6.52,5.1,'cascade']]};
const SUITE={A:'BC',B:'M',C:'M',M:'EGH',E:'N',G:'N',H:'IJ',I:'O',J:'Q',N:'O',O:'Q',Q:'UV',U:'Z',V:'Z',Z:'',R:'N'};
const NOMS={B:['La rue de la Soif','Courte, bars et pièges'],C:['Le port','Longue, pleine d\'étoiles'],E:['La zone','Casino, voleur et prison'],G:['Le boulevard','Très court, très piégé'],H:['Le pont','Vers les beaux quartiers'],I:['Le strip','Court : boîte et casino'],J:['Les hauteurs','Long et généreux'],U:['La ruelle','3 cases, que des pièges'],V:['L\'avenue','Un détour plus sûr'],R:['La rivière','En barque, depuis le port']};
const LARG=1400,HAUT=1700;
const CASES=[],DEBUT={};Object.entries(RUES).forEach(([r,l])=>{DEBUT[r]=CASES.length;l.forEach(([x,y,k])=>CASES.push({x:x*100,y:y*100,k,r,nx:[]}))});
Object.entries(RUES).forEach(([r,l])=>l.forEach((_,i)=>{const c=CASES[DEBUT[r]+i];c.nx=i<l.length-1?[DEBUT[r]+i+1]:[...SUITE[r]].map(q=>DEBUT[q])}));
/* la rivière rejoint la rue N sous le dernier pont, et on y entre par PORT */
const PORT=DEBUT.C+1,RIV=DEBUT.R;CASES[RIV+RUES.R.length-1].nx=[DEBUT.N+4];

/* LE VOLCAN et ses coulées : c = les 2 cases coupées, p = chemin de la lave depuis le cratère */
const VOLCAN=[560,1240],COULEES=[{c:[6,7],p:[[560,1240],[525,1310],[512,1362],[530,1400],[430,1370]]},{c:[5,14],p:[[560,1240],[598,1330],[622,1425],[600,1480],[700,1490]]},{c:[27,28],p:[[560,1240],[592,1160],[618,1128],[650,1110],[550,1070]]},{c:[29,13],p:[[560,1240],[492,1160],[452,1105],[440,1060],[330,1060]]}];
