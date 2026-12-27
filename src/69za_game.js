// ---------- the game "Magic Delivery": branches off the one flight ----------
// A branch is a short piece that begins at a film picture B with exactly the film's own picture and then goes its own way: she does something with the thing the player has found, or a portal takes her home.
// It is drawn by drawFlight itself, with the film's clock running on, so camera, light, water, clouds, cloth and hair are the film's; the file of the branch (69z<letter>_game_*.js) wraps the functions it needs and changes
// something only while GAME.at(<id>) is not null. Every change grows from nothing after picture 0: that is what makes the join invisible.
//  GAME.add(id, {B, N, v})   B: film picture of branch picture 0, N: how many pictures, v(n): film picture whose clock runs at branch picture n (default B+n; it need not be whole)
//  GAME.at(id)               branch picture being drawn now (n), or null: in the film and in all other branches
//  drawBranch(id, n)         draws one picture. tools/game/draw.mjs draws them all.
// Many things are asked for the state half a picture before as well (motion blur): take the time from the film picture you are asked for, x = v - B, wherever a function is given one, not from GAME.at.
const GAME={BR:{},now:null,add(id,o){this.BR[id]={id,...o};return this.BR[id];},film(id,n){const b=this.BR[id];return b.v?b.v(n):b.B+n;},at(id){return this.now&&this.now.id===id?this.now.n:null;}};
function drawBranch(id,n,opt){const b=GAME.BR[id];if(!b)throw Error('no branch '+id);GAME.now={id,n,b};try{(b.draw||drawFlight)(GAME.film(id,n),opt,n);}finally{GAME.now=null;}}
GAME.add('test',{B:624,N:3});   // the film's own pictures: must be the same as V:624-627
