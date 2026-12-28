#!/usr/bin/env python3
# The small drawings: ten stamps, the empty one, the wax seal, dust, icons, watch, biscuit, bowl. All in one hand: cut paper and gouache, light from the upper left, colours of the film.
#   python3 tools/game/look_pictures.py game/play/img
import sys,os,math
OUT=sys.argv[1]
def rng(s):
    x=[s]
    def r():
        x[0]=(x[0]*1103515245+12345)&0x7fffffff;return x[0]/0x7fffffff
    return r
def perf(w=120,h=140,p=10,r=3.1):   # edge of a stamp: half circles bitten out
    d=f'M{r} 0'
    for i in range(1,w//p):d+=f'H{i*p-r}a{r} {r} 0 0 0 {2*r} 0'
    d+=f'H{w-r}a{r} {r} 0 0 0 {r} {r}'
    for i in range(1,h//p):d+=f'V{i*p-r}a{r} {r} 0 0 0 0 {2*r}'
    d+=f'V{h-r}a{r} {r} 0 0 0 {-r} {r}'
    for i in range(w//p-1,0,-1):d+=f'H{i*p+r}a{r} {r} 0 0 0 {-2*r} 0'
    d+=f'H{r}a{r} {r} 0 0 0 {-r} {-r}'
    for i in range(h//p-1,0,-1):d+=f'V{i*p+r}a{r} {r} 0 0 0 0 {-2*r}'
    return d+f'V{r}a{r} {r} 0 0 0 {r} {-r}Z'
NS='xmlns="http://www.w3.org/2000/svg"'
def stamp(name,pic):
    s=f'''<svg {NS} viewBox="0 0 120 140" width="240" height="280"><defs><clipPath id="c"><rect x="10" y="10" width="100" height="120" rx="2"/></clipPath></defs>
<path d="{perf()}" fill="#fbf3e0"/><g clip-path="url(#c)">{pic}</g><rect x="10" y="10" width="100" height="120" rx="2" fill="none" stroke="#3a2418" stroke-opacity=".28"/></svg>'''
    open(f'{OUT}/stamp_{name}.svg','w').write(s)
def puff(cs,fill):return ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>' for x,y,r in cs)
# --- the train on the high bridge, its steam over it
arch=''.join(f'<path d="M{x} 96h3.2l2.4 40h-3.6z"/><path d="M{x+13} 96h3.2l-1 40h-3.6z"/>' for x in range(6,118,28))
cross=''.join(f'<path d="M{x+3} 98l12 14M{x+15} 98l-11 14M{x+4} 114l11 16M{x+15} 114l-9 16"/>' for x in range(6,118,28))
wheel=lambda x,y,r:f'<circle cx="{x}" cy="{y}" r="{r}" fill="#231a22"/><circle cx="{x}" cy="{y}" r="{r*.66:.1f}" fill="#a3262a"/><circle cx="{x}" cy="{y}" r="{r*.2:.1f}" fill="#f2c14e"/>'
stamp('train',f'''<path d="M0 0h120v140H0z" fill="#5fb0e6"/><path d="M0 0h120v44Q60 58 0 40z" fill="#3f95dc"/>
<path d="M0 84Q24 66 48 80T120 70v70H0z" fill="#5d9a4d"/><path d="M0 104Q34 88 66 106T120 100v40H0z" fill="#3f7c3f"/>
{puff([(47,38,10),(60,30,13),(76,27,14),(93,25,16),(112,22,18),(70,38,9),(88,38,10),(106,38,11)],'#cfdbe8')}{puff([(44,35,8),(57,26,11),(73,22,13),(91,19,15),(111,15,17)],'#fffdf6')}
<g fill="#5a3a2c">{arch}</g><g fill="none" stroke="#5a3a2c" stroke-width="1.5">{cross}</g><path d="M0 92h120v5H0z" fill="#3c2620"/><path d="M0 91h120v1.8H0z" fill="#b98a5a"/>
<path d="M31 62h38v20H31z" fill="#2c2a38"/><path d="M29 60q-5 11 0 22h5V60z" fill="#4a4a5e"/><path d="M31 62h38v5H31z" fill="#565a72"/>
<path d="M39 62l-2-14h11l-2 14z" fill="#2c2a38"/><path d="M35.500 45h14v4h-14z" fill="#a3262a"/><path d="M53 62v-3a4.500 4.500 0 0 1 9 0v3z" fill="#f2c14e"/>
<path d="M68 50h22v32H68z" fill="#a3262a"/><path d="M65 46h28v5H65z" fill="#2c2a38"/><path d="M73 55h11v11H73z" fill="#ffe3a0"/><path d="M73 55h4v11h-4z" fill="#fff3cf"/>
<path d="M95 58h26v24H95z" fill="#2c2a38"/><path d="M95 58h26v4H95z" fill="#565a72"/><path d="M22 91l9-12v12z" fill="#a3262a"/><path d="M31 79h88v4H31z" fill="#1c1720"/>
{wheel(38,86,5)}{wheel(51,84,7)}{wheel(66,84,7)}{wheel(81,84,7)}{wheel(100,86,5)}{wheel(112,86,5)}<path d="M50 85.500h32" stroke="#e8dcc4" stroke-width="2.200" stroke-linecap="round"/><circle cx="28" cy="66" r="3" fill="#ffe9a8"/>''')
# --- a blossom of the bed
def blossom(x,y,R,a0,c1,c2,mid='#f2b33c'):
    s=''
    for i in range(8):
        a=a0+i*45;s+=f'<g transform="translate({x} {y}) rotate({a}) scale({R/40})"><path d="M0-4C-13-14-15-32-9-39Q-5-37-3-40Q0-37 3-40Q5-37 9-39C15-32 13-14 0-4z" fill="{c1}"/><path d="M0-6C-4-16-5-28-3-36M0-6C3-16 5-26 5-34" fill="none" stroke="{c2}" stroke-width="1.700" stroke-linecap="round"/><path d="M0-4C-13-14-15-32-9-39C-9-26-6-14 0-4z" fill="#fff" opacity=".22"/></g>'
    s+=f'<circle cx="{x}" cy="{y}" r="{R*.215:.1f}" fill="{mid}"/><circle cx="{x-R*.05:.1f}" cy="{y-R*.06:.1f}" r="{R*.13:.1f}" fill="#ffdc7a"/>'
    return s
r=rng(7);dots=''.join(f'<circle cx="{8+104*r():.1f}" cy="{(y:=52+30*r()**1.3):.1f}" r="{.9+(y-50)*.045:.1f}" fill="{["#e86a9d","#fbe9f0","#f29bbf","#fffaf2"][int(r()*4)]}"/>' for _ in range(70))
stamp('flowers',f'''<path d="M0 0h120v140H0z" fill="#8ccbea"/><path d="M0 40Q30 24 62 38T120 32v20H0z" fill="#4f8f55"/><path d="M0 48Q50 40 120 50v90H0z" fill="#5da04c"/>{dots}<path d="M0 84Q60 74 120 88v56H0z" fill="#3f7c3f"/>
<g fill="none" stroke="#2f6336" stroke-width="3.200" stroke-linecap="round"><path d="M62 76Q66 108 58 142"/><path d="M30 106Q34 124 30 142"/><path d="M95 104Q90 124 94 142"/></g>
<g fill="none" stroke="#2f6336" stroke-width="2" stroke-linecap="round"><path d="M62 118q12-6 16-18M61 124q-12-4-17-15M31 128q8-3 10-9M92 126q-7-3-9-9"/></g>
{blossom(29,104,17,10,"#fffaf2","#e8d7dc")}{blossom(96,102,16,-6,"#f29bbf","#d65f92")}{blossom(61,62,40,4,"#e86a9d","#b93d74")}''')
# --- the white ship
win=lambda x0,x1,y,s,f='#2f5f93':''.join(f'<rect x="{x}" y="{y}" width="2.600" height="2.600" rx=".5" fill="{f}"/>' for x in [x0+s*i for i in range(int((x1-x0)/s)+1)])
stamp('liner',f'''<path d="M0 0h120v140H0z" fill="#7cc4ec"/><path d="M0 0h120v36Q50 52 0 34z" fill="#55aee4"/>{puff([(16,62,10),(29,58,12),(43,64,9),(101,48,9),(112,44,12)],'#fdf8ec')}
<path d="M0 84h120v56H0z" fill="#1f7fae"/>
<path d="M10 78H112Q111 92 103 100H26Q14 94 10 78z" fill="#fffdf6"/><path d="M103 100Q111 92 112 78h-7Q104 92 96 100z" fill="#cfdbe8"/><path d="M15 87.500h95l-1 3H16.500z" fill="#c4232b"/>
<path d="M28 68h74v10H28z" fill="#fffdf6"/><path d="M34 58h62v10H34z" fill="#f3efe4"/><path d="M40 48h50v10H40z" fill="#fffdf6"/><path d="M46 40h20v8H46z" fill="#f3efe4"/>
<path d="M28 68h74v1.600H28zM34 58h62v1.600H34zM40 48h50v1.600H40z" fill="#b9c8d8"/><path d="M96 68v10h6V68zM90 58v10h6V58zM84 48v10h6V48z" fill="#cfdbe8"/>
<path d="M68 26h14l2 22H67z" fill="#24407c"/><path d="M67.700 32h15l.5 6H67.300z" fill="#fffdf6"/><path d="M80 26h2l2 22h-3z" fill="#1a2f60"/><path d="M52 40V28" stroke="#24407c" stroke-width="1.600"/><path d="M52 28l9 2.500-9 2.500z" fill="#c4232b"/>
{win(33,96,72,6)}{win(38,90,62,6)}{win(44,82,52,6)}{win(48,62,43,5)}{win(24,100,81.500,5.500,'#5e88b0')}
<path d="M0 98q7-6 14 0t14 0 14 0 14 0 14 0 14 0 14 0 14 0 14 0v42H0z" fill="#2b93bf"/><path d="M0 98q7-6 14 0t14 0 14 0 14 0 14 0 14 0 14 0 14 0 14 0" fill="none" stroke="#fdf8ec" stroke-width="2.600"/>
<path d="M-7 112q7-6 14 0t14 0 14 0 14 0 14 0 14 0 14 0 14 0 14 0v30H-7z" fill="#1f7fae"/><path d="M8 121q6-4 12 0t12 0M66 124q6-4 12 0t12 0" fill="none" stroke="#8fd0e6" stroke-width="2" stroke-linecap="round"/>''')
# --- the airliner over the clouds at dusk
stamp('plane',f'''<path d="M0 0h120v140H0z" fill="#4a4a9c"/><path d="M0 46Q60 34 120 50v90H0z" fill="#7a68b4"/><path d="M0 72Q60 60 120 74v70H0z" fill="#d98a9c"/><path d="M0 90Q60 80 120 92v50H0z" fill="#f7bd83"/>
<circle cx="90" cy="92" r="13" fill="#ffe9b0"/>{''.join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="#fdf3d8"/>' for x,y,q in[(22,20,1.1),(38,31,.8),(100,20,1.2),(82,16,.8),(60,18,1),(16,42,.8)])}
{puff([(12,112,14),(32,106,15),(54,114,14),(76,110,13),(98,114,15),(114,108,13)],'#b9a3d6')}{puff([(6,126,16),(28,122,17),(52,128,16),(74,124,15),(96,128,16),(116,124,15)],'#fdeee4')}<path d="M0 126h120v14H0z" fill="#fdeee4"/>
<g transform="translate(62 64) rotate(-14) scale(.9) translate(-60 -66)"><path d="M62 62L40 30h9l31 30z" fill="#cdd3e6"/><path d="M12 64L4 38h10l20 22z" fill="#2a4fa0"/><path d="M14 68L2 60h8l18 6z" fill="#cdd3e6"/>
<path d="M10 62Q13 57 30 57H92Q108 57 114 66Q109 75 92 75H34Q14 73 10 62z" fill="#fffdf8"/><path d="M12 66Q17 73 34 75H92Q109 75 114 66Q104 70 92 70H34Q20 70 12 66z" fill="#c9cde2"/>
<path d="M100 60.500h6.500q2.500 1.500 4 3.500H100z" fill="#26305c"/>{win(34,92,61.500,5.200,"#26305c")}
<path d="M66 69L34 104h11L86 70z" fill="#eef0f8"/><path d="M66 69L34 104h4L72 69z" fill="#bcc3dc"/><rect x="49" y="83" width="16" height="7.500" rx="3.600" fill="#2a4fa0"/><rect x="60" y="83" width="5" height="7.500" rx="2.500" fill="#e9ecf6"/></g>''')
# --- the helmet
chk=''.join(f'<path d="M{x} {y}h8v8h-8z"/>' for j,y in enumerate((106,114,122)) for x in range(4+8*(j%2),120,16))
stamp('driver',f'''<path d="M0 0h120v140H0z" fill="#232250"/><path d="M0 60V34h14v-8h16v20h10V22h18v30h12V30h16v14h12V20h14v24h8v62H0z" fill="#34316a"/>
{''.join(f'<rect x="{x}" y="{y}" width="3" height="3.600" fill="#ffc96b"/>' for x,y in[(15,36),(22,32),(22,44),(45,30),(51,30),(45,40),(74,38),(80,38),(74,48),(103,28),(109,36),(103,44),(15,50),(51,48),(109,52)])}
<path d="M0 98h120v42H0z" fill="#fbf3e0"/><g fill="#2a2430">{chk}</g><ellipse cx="60" cy="112" rx="42" ry="6" fill="#17142e" opacity=".45"/>
<path d="M18 78C16 44 40 28 63 28C88 28 103 46 103 72Q103 86 97 104Q94 111 86 111H42Q35 111 31 103Q19 98 18 78z" fill="#c4232b"/><path d="M103 72Q103 86 97 104Q94 111 86 111H72Q92 100 90 70Q88 44 70 28.500C90 31 103 48 103 72z" fill="#961a22"/>
<path d="M52 29.500Q57 28 63 28Q67 28 70.500 28.600Q79 40 80 54H61Q60 40 52 29.500z" fill="#fffaf0"/><path d="M60 28.200Q63 27.900 65 28.100Q71 40 72 54H67Q66 40 60 28.200z" fill="#24407c"/>
<path d="M20 60Q44 50 84 54Q91 55 91 62V76Q91 82 84 82Q48 86 21 88Q17 76 20 60z" fill="#231d2e"/><path d="M25 63Q46 55 78 58L70 66Q46 63 25 70z" fill="#7f9fd0"/><path d="M40 67Q56 65 66 68L62 72Q50 69 39 72z" fill="#4a5f95"/>
<circle cx="91" cy="68" r="5" fill="#f2c14e"/><circle cx="91" cy="68" r="2" fill="#7a4a1c"/><path d="M27 94q18-2 34 2M30 100q14-1 28 1" stroke="#fffaf0" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M27 48Q36 36 48 33" stroke="#f08a80" stroke-width="3.400" fill="none" stroke-linecap="round"/>''')
# --- the bow (of the seal): two loops, two ends, a knot
BOW='M0 0C-10-15-33-22-37-13C-41-3-38 9-31 11C-20 13-8 8 0 0C10-15 33-22 37-13C41-3 38 9 31 11C20 13 8 8 0 0zM-3 5L-19 34L-10 32L-7 39L4 8zM3 5L19 34L10 32L7 39L-4 8z'
KNOT='<ellipse cx="0" cy="1" rx="7.500" ry="8.500"/>'
for name,c,w in(('empty','#fbf3e0',2.4),):   # not found yet
    open(f'{OUT}/stamp_{name}.svg','w').write(f'<svg {NS} viewBox="0 0 120 140" width="240" height="280"><g transform="translate(60 70) scale(.945) translate(-60 -70)"><path d="{perf()}" fill="#161436" fill-opacity=".34" stroke="#161436" stroke-opacity=".5" stroke-width="{w+2.6}"/><path d="{perf()}" fill="none" stroke="{c}" stroke-width="{w}" stroke-opacity=".95"/><g transform="translate(60 66) scale(.72)" fill="none" stroke="{c}" stroke-opacity=".7" stroke-width="3" stroke-linejoin="round"><path d="{BOW}"/></g></g></svg>')
# --- wax seal
r=rng(11);n=26;pt=[(50+(44+2.6*math.sin(i*1.9)+2.4*math.sin(i*.75+1))*math.cos(2*math.pi*i/n),50+(44+2.6*math.sin(i*1.9)+2.4*math.sin(i*.75+1))*math.sin(2*math.pi*i/n)) for i in range(n)]
def closed(P):
    d=f'M{P[0][0]:.1f} {P[0][1]:.1f}';N=len(P)
    for i in range(N):
        a,b,c,e=P[i-1],P[i],P[(i+1)%N],P[(i+2)%N];d+=f'C{b[0]+(c[0]-a[0])/6:.1f} {b[1]+(c[1]-a[1])/6:.1f} {c[0]-(e[0]-b[0])/6:.1f} {c[1]-(e[1]-b[1])/6:.1f} {c[0]:.1f} {c[1]:.1f}'
    return d+'Z'
blob=closed(pt)
open(f'{OUT}/seal.svg','w').write(f'''<svg {NS} viewBox="0 0 100 100" width="200" height="200"><defs><clipPath id="b"><path d="{blob}"/></clipPath></defs><path d="{blob}" fill="#8e1219"/><g clip-path="url(#b)"><path d="{blob}" fill="#c4232b" transform="translate(-1.500 -2.500)"/><path d="{blob}" fill="none" stroke="#e8685f" stroke-width="3" transform="translate(1.500 2)" opacity=".75"/><path d="{blob}" fill="none" stroke="#8e1219" stroke-width="5" transform="translate(-2.500 -3)" opacity=".55"/></g>
<circle cx="50" cy="50" r="33" fill="#a8181f"/><path d="M50 17a33 33 0 0 0-33 33" fill="none" stroke="#7a0e14" stroke-width="2.400" stroke-linecap="round"/><path d="M50 83a33 33 0 0 0 33-33" fill="none" stroke="#e8685f" stroke-width="2.200" stroke-linecap="round"/>
<g transform="translate(50 45) scale(.7)"><g fill="#6e0c12" transform="translate(1.800 2.600)"><path d="{BOW}"/></g><g fill="#d93a3c"><path d="{BOW}"/></g><path d="M-31-8Q-22-14-10-6M31-8Q22-14 12-6" fill="none" stroke="#f59a8c" stroke-width="3" stroke-linecap="round"/><path d="M-30 3Q-20 5-9 1M30 3Q20 5 9 1" fill="none" stroke="#a8181f" stroke-width="2.600" stroke-linecap="round"/><g fill="#a8181f" transform="translate(.8 1)">{KNOT}</g><g fill="#e2494a">{KNOT}</g></g></svg>''')
# --- dust of gold in a circle
def sparks(name,seed,n,r0,r1,streak,size=1):
    r=rng(seed);s=''
    for i in range(n):
        a=2*math.pi*(i+.7*r())/n;q=r0+(r1-r0)*r()**.8;x,y=100+q*math.cos(a),100+q*math.sin(a);l=streak*(.4+.8*r());w=(1.1+2.3*r()**2)*size;c=['#ffd98a','#ffc558','#fff3d0','#ffb347'][int(r()*4)]
        s+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{w*2.6:.1f}" fill="#ffb347" opacity=".22"/>'+(f'<path d="M{x:.1f} {y:.1f}L{x-l*math.cos(a):.1f} {y-l*math.sin(a):.1f}" stroke="{c}" stroke-width="{w*1.3:.1f}" stroke-linecap="round"/>' if l>1 else f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{w:.1f}" fill="{c}"/>')
    open(f'{OUT}/{name}.svg','w').write(f'<svg {NS} viewBox="0 0 200 200" width="200" height="200">{s}</svg>')
sparks('dust',21,34,70,92,0,.8)
# --- signs on the buttons: night-blue ink, one pen
def icon(name,body,c='#24305f'):open(f'{OUT}/{name}.svg','w').write(f'<svg {NS} viewBox="0 0 48 48" width="96" height="96"><g fill="none" stroke="{c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>')
icon('i_sound',f'<path d="M8 19.500v9h6.500L23 36V12l-8.500 7.500z" fill="#24305f"/><path d="M29.500 18.500q4 5.500 0 11M35 13.500q8 10.500 0 21"/>')
icon('i_mute',f'<path d="M8 19.500v9h6.500L23 36V12l-8.500 7.500z" fill="#24305f"/><path d="M30.500 19l10 10M40.500 19l-10 10" stroke="#b01a22"/>')
icon('i_full','<path d="M9 18V9h9M30 9h9v9M39 30v9h-9M18 39H9v-9"/>')
# --- version 2: the pocket watch, the biscuit, the bowl
def out(name,vb,body,w=0):
    x,y=map(int,vb.split()[2:]);open(f'{OUT}/{name}.svg','w').write(f'<svg {NS} viewBox="{vb}" width="{x*(w or 3)}" height="{y*(w or 3)}">{body}</svg>')
tick=''.join(f'<path d="M50 {29 if k%3 else 28}v{3 if k%3 else 6}" stroke="#33211a" stroke-width="{1.6 if k%3 else 2.8}" stroke-linecap="round" transform="rotate({k*30} 50 57)"/>' for k in range(12))
out('watch','0 0 100 100',f'''<circle cx="50" cy="10" r="7" fill="none" stroke="#a8691f" stroke-width="4"/><path d="M44 14h12v9H44z" fill="#cd8527" stroke="#7a4714" stroke-width="1.500"/><path d="M47 14v9M50 14v9M53 14v9" stroke="#7a4714" stroke-width="1"/>
<circle cx="50" cy="57" r="38" fill="#cd8527" stroke="#7a4714" stroke-width="2"/><path d="M17 57a33 33 0 0 1 33-33" transform="rotate(8 50 57)" fill="none" stroke="#ffe7a6" stroke-width="4" stroke-linecap="round"/>
<circle cx="50" cy="57" r="31" fill="#fbf3e0" stroke="#7a4714" stroke-width="1.500"/><path d="M50 57V26A31 31 0 0 1 80.500 51.500Z" fill="#b8202a" fill-opacity=".2"/>{tick}
<path d="M50 60V37" stroke="#24305f" stroke-width="4" stroke-linecap="round"/><path d="M47 58.500L66 50.500" stroke="#24305f" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="57" r="3.800" fill="#b8202a"/>''',2)

# a biscuit like a fish, a little uneven; must be read at 20 px
FISH='M4 21C6 14 14 8 24.500 7.500C33 7 39 11 43.500 16.500C47 13 51.500 8.500 55.500 8C57.500 8 58 9.500 57.300 11C55.500 15 54.500 18 54.800 21C55 24.500 56.500 28 58 31.500C58.500 33.500 57 34.500 55 34C50.500 32.800 47 29 43.500 26C38.500 32 32 35.500 24 35C13.500 34.500 6 29 4 21Z'
out('chow','0 0 62 42',f'''<path d="{FISH}" fill="#6d3a14" stroke="#4a250b" stroke-width="3" stroke-linejoin="round" transform="translate(.6 1.600)"/><path d="{FISH}" fill="#b8712f"/><path d="M8 19C11 13 18 10 25 10C32 10 37.500 13 41.500 18C35 15 27 14 20 15.500C15 16.500 11 18 8 19Z" fill="#dfa35a"/>
<path d="M50 12.500L46 18M51 29.500L46.500 25" stroke="#7a4318" stroke-width="2" stroke-linecap="round"/><path d="M25 17q4 4.500 0 9.500M32.500 17.500q3.500 4 0 8.500" fill="none" stroke="#7a4318" stroke-width="2.200" stroke-linecap="round"/><circle cx="14" cy="19.500" r="2.500" fill="#4a250b"/>
<g fill="#f0c283"><circle cx="19" cy="28.500" r="1.200"/><circle cx="29" cy="30" r="1"/><circle cx="38.500" cy="22" r="1.100"/></g><g fill="#7a4318"><circle cx="12" cy="25.500" r="1"/><circle cx="23.500" cy="31.500" r="1.100"/><circle cx="20" cy="13" r="1"/></g>''')
# the bowl: whole, and its front alone, which lies over the biscuits
BODY='M8 26C10 44 18 62 30 72Q32 76 38 76H122Q128 76 130 72C142 62 150 44 152 26A72 13 0 0 1 8 26Z'
front=f'''<path d="{BODY}" fill="#24407c"/><path d="M152 26C150 44 142 62 130 72Q128 76 122 76H92C122 66 134 48 137 32.500Q147 30 152 26Z" fill="#1a2f60"/><path d="M12 42Q40 56 80 56T148 42L145.500 50Q118 64 80 64T14.500 50Z" fill="#fbf3e0"/><path d="M137.500 46.500L148 42L145.500 50L136 54.500Z" fill="#d9cba8"/>
<path d="M8 26A72 13 0 0 0 152 26" fill="none" stroke="#6f8fd0" stroke-width="3" stroke-linecap="round"/><path d="M19 38q3 14 9 23" fill="none" stroke="#6f8fd0" stroke-width="3.400" stroke-linecap="round" opacity=".8"/><g transform="translate(80 57.500) scale(.56)"><g fill="#7f1119" transform="translate(1.500 2.500)"><path d="{BOW}"/></g><g fill="#c4232b"><path d="{BOW}"/></g><g fill="#e2494a">{KNOT}</g></g>'''
out('bowl','0 0 160 80',f'<ellipse cx="80" cy="26" rx="72" ry="13" fill="#0f1c40" stroke="#6f8fd0" stroke-width="3"/>'+front,2);out('bowl_front','0 0 160 80',front,2)
# --- five more stamps: washing on the line, the shining flower, the wave, balloons, the moon
gr=lambda seed,y0,y1,n,cs:(lambda r:''.join(f'<circle cx="{4+112*r():.1f}" cy="{y0+(y1-y0)*r():.1f}" r="{1.1+1.5*r():.1f}" fill="{cs[int(r()*len(cs))]}"/>' for _ in range(n)))(rng(seed))
def cloth(x,y,w,h,c,d,a):return f'<g transform="rotate({a} {x} {y})"><path d="M{x} {y}h{w}q2 {h/2} -1 {h}q-{w/4} 4 -{w/2} 0t-{w/2} 0q-2 -{h/2} 1 -{h}z" fill="{c}"/><path d="M{x+w*.64:.1f} {y}h{w*.36:.1f}q2 {h/2} -1 {h}q-{w*.16:.1f} 3 -{w*.3:.1f} 1q3 -{h/2} 0 -{h+1}z" fill="{d}"/><path d="M{x+2.500} {y-3}v6M{x+w-2.500} {y-3}v6" stroke="#8a5a34" stroke-width="2.200" stroke-linecap="round"/></g>'
stamp('washing',f'''<path d="M0 0h120v140H0z" fill="#5fb0e6"/><path d="M0 0h120v30Q60 46 0 28z" fill="#3f95dc"/>{puff([(20,40,9),(33,34,12),(48,38,10),(92,28,9),(104,24,11)],'#fdf8ec')}
<path d="M0 82Q30 60 62 74T120 66v74H0z" fill="#4f8f55"/><path d="M0 98Q50 84 120 98v42H0z" fill="#5da04c"/><path d="M0 116Q60 106 120 118v24H0z" fill="#3f7c3f"/>
<path d="M17 46V126M105 40V126" stroke="#6b452c" stroke-width="5" stroke-linecap="round"/><path d="M16 46V126M104 40V126" stroke="#a87b4f" stroke-width="1.800" stroke-linecap="round"/><path d="M17 50Q60 66 105 44" fill="none" stroke="#fbf3e0" stroke-width="1.800"/>
{cloth(24,53,15,34,'#fffdf6','#cfdbe8',6)}{cloth(42,57.500,13,27,'#c4232b','#961a22',3)}{cloth(58,58,16,36,'#24407c','#1a2f60',-3)}{cloth(77,55.500,11,24,'#f2c14e','#cf962c',-8)}{cloth(90,51.500,10,31,'#fffdf6','#cfdbe8',-11)}{gr(4,108,128,26,['#fffaf2','#c4232b','#f2c14e','#f29bbf'])}''')
def bell(x,y,s,a):return f'<g transform="translate({x} {y}) rotate({a}) scale({s})"><path d="M0 0C-9-3-15-14-13-27L-19-37Q-10-36-7-30Q-5-38 0-42Q5-38 7-30Q10-36 19-37L13-27C15-14 9-3 0 0z" fill="#a97bf0"/><path d="M0 0C-9-3-15-14-13-27L-19-37Q-10-36-7-30Q-6-14 0 0z" fill="#cfb2ff"/><path d="M0 0C5-10 8-20 7-30Q10-36 19-37L13-27C15-14 9-3 0 0z" fill="#7d4fd0"/><path d="M0-5V-29M-3.500-10L-6-31M3.500-10L6-31" stroke="#fff3cf" stroke-width="1.800" stroke-linecap="round"/><circle cx="0" cy="-32" r="2.600" fill="#fff3cf"/><circle cx="-6.500" cy="-33" r="2.200" fill="#ffe08a"/><circle cx="6.500" cy="-33" r="2.200" fill="#ffe08a"/></g>'
halo=lambda x,y,R:''.join(f'<circle cx="{x}" cy="{y}" r="{R*k:.1f}" fill="#b48cff" opacity="{o}"/>' for k,o in((1,.12),(.76,.16),(.5,.24)))
stamp('glow',f'''<path d="M0 0h120v140H0z" fill="#17305e"/><path d="M0 0h120v70Q60 88 0 66z" fill="#21457c"/><g fill="#12234a"><path d="M8 0h13l3 120H4zM40 0h8l2 104H37zM74 0h9l3 106H71zM100 0h14l3 122H97z"/></g><g fill="#0d1838"><path d="M8 0h5l-3 120H4zM100 0h5l-3 122h-5z"/></g>
<path d="M0 104Q40 90 74 102T120 98v42H0z" fill="#133a4a"/><path d="M0 120Q60 108 120 122v20H0z" fill="#0f2b3a"/>{halo(61,58,46)}{halo(24,98,17)}{halo(99,94,19)}
<g fill="none" stroke="#3f9a8a" stroke-width="3.400" stroke-linecap="round"><path d="M61 76Q66 106 58 142"/><path d="M24 106Q27 124 22 142" stroke-width="2.200"/><path d="M99 104Q95 124 99 142" stroke-width="2.200"/></g><path d="M62 112q15-3 20-16q-16 0-20 16zM60 122q-15-2-20-14q15 0 20 14z" fill="#2f7d74"/>{bell(61,84,1.18,0)}{bell(24,108,.44,-10)}{bell(99,106,.48,9)}
{''.join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="#fff3cf"/>' for x,y,q in[(18,48,1.6),(32,28,1.2),(94,36,1.7),(104,62,1.2),(82,20,1.1),(38,84,1.3),(86,78,1.4),(14,76,1)])}''')
stamp('wave',f'''<path d="M0 0h120v140H0z" fill="#8ccbea"/><path d="M0 0h120v30Q60 44 0 26z" fill="#5fb0e6"/>{puff([(86,40,8),(98,35,11),(111,39,9)],'#fdf8ec')}<path d="M0 96h120v44H0z" fill="#1f7fae"/>
<path d="M22 112q8-7 16 0t16 0 16 0 16 0 16 0 16 0 16 0v30H22z" fill="#1a6c99"/><path d="M22 112q8-7 16 0t16 0 16 0 16 0 16 0 16 0" fill="none" stroke="#fdf8ec" stroke-width="2.600"/><path d="M70 126q6-4 12 0t12 0" fill="none" stroke="#8fd0e6" stroke-width="2" stroke-linecap="round"/><path d="M0 34C22 22 52 22 72 36C88 47 93 62 86 74C82 62 72 57 62 60C50 64 48 82 58 96C68 109 90 112 120 106V142H0z" fill="#1f7fae"/><path d="M0 48C20 34 44 32 60 42C44 46 34 62 38 82C42 102 62 118 92 120L88 142H0z" fill="#2b93bf"/><path d="M0 70C10 56 22 50 34 50C24 64 24 86 36 104C46 118 60 126 76 130L70 142H0z" fill="#4db3d2"/>
<path d="M10 66C16 88 28 110 50 128M2 88C10 106 20 120 34 134" fill="none" stroke="#bfe6f0" stroke-width="2.600" stroke-linecap="round"/>
{puff([(4,33,9),(17,28,9),(31,25,9),(45,26,9),(58,30,9),(70,37,9),(80,46,9),(86,57,8),(87,68,7),(84,77,5),(74,56,6),(64,54,5)],'#fffdf6')}{puff([(8,37,5),(24,32,5),(40,31,5),(55,36,5),(67,43,5),(77,53,5),(81,64,4)],'#d5e8f2')}<g fill="#fffdf6"><circle cx="98" cy="60" r="2.600"/><circle cx="96" cy="75" r="2"/><circle cx="103" cy="69" r="1.500"/><circle cx="91" cy="87" r="2.200"/><circle cx="79" cy="88" r="1.600"/></g>''')
def balloon(x,y,s,a,c,d,l):return f'<g transform="translate({x} {y}) rotate({a}) scale({s})"><path d="M0 22C-13 15-18 4-18-5A18 19 0 0 1 18-5C18 4 13 15 0 22z" fill="{c}"/><path d="M0 22C13 15 18 4 18-5A18 19 0 0 0 7-22.500C15-8 12 10 0 22z" fill="{d}"/><path d="M-4 26L0 21L4 26z" fill="{d}"/><path d="M-11-6Q-10-14-4-17" fill="none" stroke="{l}" stroke-width="3.600" stroke-linecap="round"/></g>'
stamp('balloons',f'''<path d="M0 0h120v140H0z" fill="#33347c"/><path d="M0 60Q60 46 120 62v80H0z" fill="#5a4c98"/><path d="M0 92Q60 80 120 94v50H0z" fill="#a5688f"/>{''.join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="#fdf3d8"/>' for x,y,q in[(18,20,1.1),(104,22,1.2),(98,84,.9),(17,72,1),(108,58,.9),(30,46,.8)])}
<path d="M0 140V116h12v-7h13v12h11v-17h14v14h12v-9h12v13h11v-19h13v11h12v-6h10v32z" fill="#232250"/>{''.join(f'<rect x="{x}" y="{y}" width="2.800" height="3.400" fill="#ffc96b"/>' for x,y in[(4,121),(16,115),(20,124),(40,110),(44,118),(56,124),(68,116),(78,126),(89,109),(94,117),(104,120),(115,114)])}
<g fill="none" stroke="#fbf3e0" stroke-width="1.300"><path d="M39 55Q48 80 60 100M61 38Q62 70 60 100M83 54Q74 80 60 100M49 74Q54 88 60 100M73 74Q68 88 60 100"/><path d="M60 100Q64 112 58 124"/></g>
{balloon(39,38,.92,-14,'#2a6fc0','#1d4f94','#9fcdf2')}{balloon(83,37,.92,14,'#f2c14e','#cf962c','#fff0bd')}{balloon(61,24,.98,0,'#c4232b','#961a22','#f59a8c')}{balloon(48,57,.84,-7,'#e86a9d','#b93d74','#fbd3e2')}{balloon(74,57,.84,8,'#4f9e63','#2f6f45','#bfe6c4')}<path d="M56 98l4 4 4-4-2 6h-4z" fill="#fbf3e0"/>''')
stamp('moon',f'''<path d="M0 0h120v140H0z" fill="#232250"/><path d="M0 58Q60 40 120 60v82H0z" fill="#33347c"/><path d="M0 96Q60 84 120 98v44H0z" fill="#4a4a9c"/><circle cx="60" cy="58" r="44" fill="#fff3cf" opacity=".12"/><circle cx="60" cy="58" r="38" fill="#fff3cf" opacity=".16"/>
<circle cx="60" cy="58" r="32" fill="#fff3cf"/><path d="M60 26A32 32 0 0 1 60 90A32 32 0 0 1 44 85.700C70 84 82 58 68 27Z" fill="#ecd9a6"/><g fill="#dcc48a"><ellipse cx="48" cy="48" rx="8" ry="7"/><ellipse cx="64" cy="66" rx="10" ry="8"/><circle cx="70" cy="43" r="5"/><circle cx="46" cy="70" r="4"/><circle cx="58" cy="37" r="2.600"/><circle cx="81" cy="58" r="3.400"/></g><g fill="#f7e6b8"><ellipse cx="49.500" cy="49.500" rx="6" ry="5"/><ellipse cx="65.500" cy="67.500" rx="7.500" ry="6"/><circle cx="71" cy="44" r="3.400"/></g>
{''.join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="#fdf3d8"/>' for x,y,q in[(16,22,1.4),(28,14,.9),(100,18,1.3),(108,40,1),(12,50,1),(106,74,1.2),(18,84,.9),(92,12,.8)])}{puff([(8,96,9),(21,91,11),(36,95,10),(50,99,7)],'#8f8cd0')}{puff([(76,84,7),(88,80,9),(101,83,9),(114,86,8)],'#a9a4e0')}
<path d="M0 118Q24 100 50 112T120 106v36H0z" fill="#17163c"/><path d="M14 112l5-15 5 13zM26 109l6-18 6 18zM84 111l6-17 5 15zM98 108l5-14 5 13z" fill="#17163c"/>''')
