// ---------- level 2, S7, the glass garden 1: the plan. A palm house of white iron and glass, 160 m long, on its hill; she flies through it along l ----------
// Everything of the house is built in its own axes: x = to the right of her way (u), y = height as in the world, z = -l (she flies along -z). PALM.B turns that into the world.
// Section of the house (half): low stone wall at 22 m, upright glass to y 144, a quarter round up to the clerestory at 13 m, above it the great vault up to y 170.5
const PALM=(()=>{const G=L2.GARDEN,o={len:G.len,F:G.floor,half:22,nave:13,bay:5,EV:144,CL:153,VA:156.5,TOP:170.5,pond:{a:14,b:146,w:4.6,y:139.62},gal:{y:151,in:11.2}};
 o.B=[-.954,0,-.30,0, 0,1,0,0, .30,0,-.954,0, G.o[0],0,G.o[1],1];{const x=V.norm([-.954,0,-.30]),z=V.cross(x,[0,1,0]);o.B=[...x,0,0,1,0,0,...z,0,G.o[0],0,G.o[1],1];}
 o.Bi=M.invRigid(o.B);o.at=(l,u,y)=>M.pt(o.B,[u,y,-l]);o.loc=p=>{const q=M.pt(o.Bi,p);return[-q[2],q[0],q[1]];};
 // the glass skin as a line in x-y, from the low wall on the right up to the ridge; parts: wall, curve, clerestory, vault
 o.skin=(k=1)=>{const P=[[22,140.2],[22,142.1],[22,144]];const a=Math.round(9*k),b=Math.round(14*k);for(let i=1;i<=a;i++){const t=i/a*PI/2;P.push([13+9*cos(t),144+9*sin(t)]);}P.push([13,154.7],[13,156.5]);for(let i=1;i<=b;i++){const t=i/b*PI/2;P.push([13*cos(t),156.5+14*sin(t)]);}return P;};
 // light in the house: the sky comes in through the glass, green light from the leaves below
 L2.room({a:[L2.GARDEN.o[0]-.30*80-22.4+0,136,L2.GARDEN.o[1]+.954*80-80.3],b:[L2.GARDEN.o[0]-.30*80+22.4,171.5,L2.GARDEN.o[1]+.954*80+80.3],yaw:-Math.atan2(.30,.954),soft:2.5,sky:.72,amb:n=>V.mul([.050,.070,.040],sstep(6,9,L2.clock(n))),dust:.15});
 L2.mirror({from:4090,to:4530,y:o.pond.y});L2.EXP.push([4150,1],[4200,.86],[4440,.86],[4520,1]);const G0=L2.grade;L2.grade=n=>{const g=G0?G0(n):{},w=sstep(4150,4210,n)*sstep(4540,4470,n);if(w>0)for(const[k,a,b]of[['con',.03,.16],['sat',1.02,1.2]])g[k]=mix(g[k]??a,b,w);return g;};
 L2.STAND.push([3990,4560]);
 return o;})();
