// ---------- level 2, the air: the hour of the day as light and colour. Pure functions of the hour h (L2.clock(n), 4.667 .. 12), nothing else ----------
// L2AIR.day(h) -> {sun, sunC, sky, hor, gnd, moon, moonC, key, keyC, dome, glow, stars, fog, ...}
//   key, keyC   the light that gives form: the moon until the first grey, then the sun. Where the one takes over from the other both are dark, so nothing turns on the spot
//   sky hor gnd light from above, from the side, from below (linear, as uSky uHor uGnd in level 1)
// Colours of the dome are written as they are to be seen (0-255) and turned into light by D(), so what is set here is what the picture shows at exposure 1.
// Directions: x right of the start, y up, -z ahead at the start. Azimuth in degrees right of -z. The sun comes up at 14 degrees: she flies towards it over the canal and out of the engine's tower, it stands beside her in the high air and behind her at noon.
const L2AIR={};
L2AIR.dir=(az,el)=>[Math.sin(az*PI/180)*Math.cos(el*PI/180),Math.sin(el*PI/180),-Math.cos(az*PI/180)*Math.cos(el*PI/180)];
// keys over the hour, evenly curved (no kink in any light): v(h) for a table [[h, a, b, ...], ...]
L2AIR.at=(k,h)=>spline(k,h);
L2AIR.SUN=[[4.5,-10,-15],[5.0,-3,-10],[5.5,5,-5],[6.0,13,-.2],[6.35,19,3.2],[6.667,24,6.2],[7.2,35,11.5],[8,54,19.5],[9,78,30],[10.25,110,43],[11.2,138,53],[12,164,58]];
//            hour     zenith          25 degrees up    horizon away from sun  horizon at the sun
L2AIR.DOME=[[4.5,   11, 17, 42,     19, 31, 66,     26, 42, 76,     38, 56, 94],
            [5.0,   14, 23, 54,     27, 41, 82,     36, 51, 90,     84, 88,128],
            [5.333, 22, 34, 74,     45, 60,108,     60, 70,114,    160,136,160],
            [5.75,  42, 64,116,     88,106,156,    118,118,156,    234,172,152],
            [6.167, 64, 98,160,    132,150,190,    172,158,180,    252,202,150],
            [6.667, 78,120,188,    156,176,206,    204,184,192,    254,216,158],
            [7.3,   72,126,200,    146,184,218,    206,206,212,    252,230,194],
            [8,     58,120,204,    120,176,226,    192,214,232,    238,234,220],
            [10.25, 46,112,206,    100,166,230,    184,214,236,    206,226,238],
            [12,    42,108,204,     94,162,230,    180,212,236,    196,220,238]];
// lights, linear: sun, sky, side, ground
L2AIR.LIT=[[4.5,   0,0,0,          .040,.060,.135,  .034,.046,.088,  .012,.014,.026],
           [5.0,   0,0,0,          .055,.080,.170,  .050,.062,.110,  .016,.018,.032],
           [5.333, 0,0,0,          .090,.120,.235,  .110,.105,.155,  .024,.026,.044],
           [5.75,  0,0,0,          .190,.235,.400,  .270,.220,.250,  .050,.050,.075],
           [6.0,   .25,.10,.035,   .270,.320,.510,  .400,.300,.300,  .070,.068,.095],
           [6.35,  2.1,.98,.40,    .360,.420,.640,  .560,.420,.380,  .100,.096,.125],
           [6.667, 3.5,1.95,.95,   .430,.510,.760,  .640,.520,.460,  .135,.128,.150],
           [7.3,   4.0,2.75,1.70,  .480,.610,.900,  .620,.590,.580,  .190,.180,.190],
           [8,     4.2,3.35,2.45,  .500,.680,1.00,  .560,.620,.700,  .230,.220,.210],
           [10.25, 4.5,3.95,3.20,  .520,.730,1.08,  .520,.620,.750,  .270,.260,.230],
           [12,    4.6,4.15,3.50,  .520,.740,1.10,  .520,.630,.770,  .290,.280,.250]];
//          hour   stars haze(1/m)  low fog: 1/m, top m   sea of mist: 1/m, top m    glow round the sun: strength, width (rad), wide strength, wide width
L2AIR.AIRK=[[4.5,  1,    .00034,    .0125, 15,            .000, 10,                  0, .30, .000, .8],
            [5.0,  .86,  .00033,    .0120, 14,            .000, 10,                  0, .30, .010, .8],
            [5.333,.45,  .00032,    .0110, 12,            .000, 14,                  0, .30, .060, .8],
            [5.75, .06,  .00030,    .0095, 11,            .000, 14,                  0, .28, .200, .8],
            [6.0,  0,    .00028,    .0085, 11,            .003, 26,                .15, .24, .330, .8],
            [6.18, 0,    .00026,    .0078, 11,            .036, 74,                .45, .22, .420, .8],
            [6.35, 0,    .00025,    .0070, 11,            .058,112,                .85, .20, .500, .8],
            [6.667,0,    .00022,    .0060, 11,            .060,119,               1.30, .18, .560, .8],
            [7.3,  0,    .00018,    .0045, 10,            .046, 84,               1.10, .16, .400, .8],
            [8,    0,    .00014,    .0025,  9,            .018, 40,                .80, .14, .200, .7],
            [8.8,  0,    .00012,    .0012,  8,            .000, 14,                .70, .13, .140, .7],
            [10.25,0,    .00010,    .0005,  8,            .000, 10,                .60, .12, .100, .6],
            [12,   0,    .00009,    .0004,  8,            .000, 10,                .60, .12, .090, .6]];
// clouds: lit, middle, shaded side as they are to be seen; feather clouds: colour, amount
L2AIR.CLOUD=[[4.5,   46, 58, 98,    30, 40, 76,    20, 28, 58,    40, 52, 92,  .05],
             [5.0,   62, 74,118,    42, 54, 96,    28, 38, 74,    70, 78,122,  .09],
             [5.333,118,108,146,    72, 80,128,    48, 58,102,   150,126,160,  .16],
             [5.75, 214,152,158,   120,114,156,    80, 88,134,   240,172,168,  .24],
             [6.167,250,192,162,   160,142,172,   108,110,154,   254,200,176,  .28],
             [6.667,254,222,184,   184,172,192,   126,130,170,   255,224,200,  .28],
             [7.3,  253,236,214,   194,196,214,   134,146,184,   254,238,224,  .25],
             [8,    250,245,236,   194,208,228,   132,154,192,   250,247,242,  .22],
             [10.25,248,248,246,   192,210,234,   130,156,192,   245,248,251,  .20],
             [12,   248,248,247,   192,210,234,   130,156,190,   245,248,251,  .20]];
L2AIR.MOON=[212,38];   // the moon stands behind her and is not seen; its light goes out before the sun's comes
L2AIR.day=h=>{const A=L2AIR,s=A.at(A.SUN,h),d=A.at(A.DOME,h),l=A.at(A.LIT,h).map(v=>max(0,v)),k=A.at(A.AIRK,h).map(v=>max(0,v)),c=A.at(A.CLOUD,h).map(v=>max(0,v)),g=sstep(5.05,5.95,h),mk=1-sstep(4.9,5.8,h);
 const sun=A.dir(s[0],s[1]),moon=A.dir(...A.MOON),sunC=l.slice(0,3),moonC=[.085*mk,.125*mk,.235*mk],up=h>=5.88;
 return{h,az:s[0],el:s[1],sun,sunC,moon,moonC,key:up?sun:moon,keyC:up?sunC:moonC,sky:l.slice(3,6),hor:l.slice(6,9),gnd:l.slice(9,12),light:g,
  dome:{zen:d.slice(0,3),mid:d.slice(3,6),far:d.slice(6,9),near:d.slice(9,12)},stars:k[0],haze:k[1],low:{k:k[2],top:k[3]},mist:{k:k[4],top:k[5]},glow:k.slice(6,10),
  cloud:{lit:c.slice(0,3),mid:c.slice(3,6),low:c.slice(6,9),fea:c.slice(9,12),feaK:c[12]}};};
// the clear sky in direction d as light (linear), the same formula as airClear in 11_air_sky.js: for whoever needs the colour of the sky or of the far haze in the page
L2AIR.clear=(d,h)=>{const q=h.dome?h:L2AIR.day(h),e=max(0,Math.asin(clamp(d[1],-1,1))*180/PI),l=Math.hypot(d[0],d[2])||1,sl=Math.hypot(q.sun[0],q.sun[2])||1,c=(d[0]*q.sun[0]+d[2]*q.sun[2])/(l*sl),w=Math.pow(.5+.5*c,2.2),a=1-exp(-e/9),z=sstep(8,78,e),D3=q.dome;
 const v=[0,1,2].map(i=>mix(mix(mix(D3.far[i],D3.near[i],w),D3.mid[i],a),D3.zen[i],z));return D(...v);};
// what the core asks for (L2.light): one glide over the whole run
L2AIR.light=h=>{const q=L2AIR.day(h),s=Math.hypot(q.sun[0],q.sun[2])||1;return{sun:q.key,sunC:q.keyC,sky:q.sky,hor:q.hor,gnd:q.gnd,fog:q.haze,fogC:L2AIR.clear([q.sun[2]/s,.03,-q.sun[0]/s],q),exp:1};};
