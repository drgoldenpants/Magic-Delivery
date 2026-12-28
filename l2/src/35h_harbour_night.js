// ---------- level 2, S5: the harbour seen from the town at night ----------
// At two kilometres the lattice of the towers is only grain, and the mist cut it off in a sharp line, so that they hung in the sky like combs.
// Until the gate of the foundry (picture HBPLAN.DAWN; from there to 1780 the harbour is hidden) every tower is a soft dark shape that dissolves downwards into the haze.
HBPLAN.DAWN=1290;
// along the canal the haze takes what is moored, slowly (0 there, 1 gone): over the roofs near by it would hang without anything under it. The lamps and the ships under way stay
HBPLAN.haze=n=>n<HBPLAN.DAWN?sstep(860,1100,n):0;
{const VS=`#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec2 aK;uniform mat4 uVP,uM;out float vH;void main(){vH=aK.x;gl_Position=uVP*uM*vec4(aP,1.);}`,
FS=`in float vH;uniform float uK;layout(location=0)out vec4 o;void main(){float h=clamp(vH,0.,1.);o=vec4(0.,0.,0.,1.-uK*h*h*(3.-2.*h));}`;
const Y0=112;// harbour height where nothing is left of them
let P=null,E=null;
const load=()=>{P=new Prog('hnight',FS,VS);const v=[],I=[];for(const[x,z,y1,a,b]of HBPLAN.TOW){const o=v.length/5,yb=70;for(const[y,w]of[[yb,a],[y1,b]])for(const[s,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.push(x+s*w/2,y,z+t*w/2,(y-Y0)/(y1-Y0),0);for(let k=0;k<4;k++){const j=(k+1)%4;I.push(o+k,o+4+k,o+4+j,o+k,o+4+j,o+j);}}
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);E={vao,n:I.length};};
// after the haze: it only takes light from what stands behind
L2.add({id:'S5 night',from:-100,to:HBPLAN.DAWN-.001,draw(n,c,pass,U,vp){if(pass!=='air')return;if(!E)load();gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(false);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);P.use({...U,uVP:vp,uM:HBPLAN.B,uK:.20*(1-HBPLAN.haze(n))});gl.bindVertexArray(E.vao);gl.drawElements(gl.TRIANGLES,E.n,gl.UNSIGNED_INT,0);gl.bindVertexArray(null);gl.disable(gl.CULL_FACE);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);}});}
