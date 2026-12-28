#!/usr/bin/env python3
# The small drawings: five stamps, the empty one, the wax seal, sparks, icons. All in one hand: cut paper and gouache, light from the upper left, colours of the film.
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
for name,c,w in(('empty','#fbf3e0',2.4),('now','#ffc558',4)):   # not found yet; the one she is looking for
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
# --- sparks of gold: two rings that fly apart, a small puff, dust in a circle
def sparks(name,seed,n,r0,r1,streak,size=1):
    r=rng(seed);s=''
    for i in range(n):
        a=2*math.pi*(i+.7*r())/n;q=r0+(r1-r0)*r()**.8;x,y=100+q*math.cos(a),100+q*math.sin(a);l=streak*(.4+.8*r());w=(1.1+2.3*r()**2)*size;c=['#ffd98a','#ffc558','#fff3d0','#ffb347'][int(r()*4)]
        s+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{w*2.6:.1f}" fill="#ffb347" opacity=".22"/>'+(f'<path d="M{x:.1f} {y:.1f}L{x-l*math.cos(a):.1f} {y-l*math.sin(a):.1f}" stroke="{c}" stroke-width="{w*1.3:.1f}" stroke-linecap="round"/>' if l>1 else f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{w:.1f}" fill="{c}"/>')
    open(f'{OUT}/{name}.svg','w').write(f'<svg {NS} viewBox="0 0 200 200" width="200" height="200">{s}</svg>')
sparks('sparks_a',3,22,55,96,11);sparks('sparks_b',9,30,22,92,0,1.1);sparks('dust',21,34,70,92,0,.8)
# --- signs on the buttons: night-blue ink, one pen
def icon(name,body,c='#24305f'):open(f'{OUT}/{name}.svg','w').write(f'<svg {NS} viewBox="0 0 48 48" width="96" height="96"><g fill="none" stroke="{c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>')
icon('i_sound',f'<path d="M8 19.500v9h6.500L23 36V12l-8.500 7.500z" fill="#24305f"/><path d="M29.500 18.500q4 5.500 0 11M35 13.500q8 10.500 0 21"/>')
icon('i_mute',f'<path d="M8 19.500v9h6.500L23 36V12l-8.500 7.500z" fill="#24305f"/><path d="M30.500 19l10 10M40.500 19l-10 10" stroke="#b01a22"/>')
icon('i_home','<path d="M7 24L24 9.500 41 24"/><path d="M12 21v17.500h24V21"/><path d="M20.500 38v-9.500h7V38" fill="#24305f"/><path d="M33 12.500V9"/>')
icon('i_fast','<path d="M8 13l12 11L8 35zM24 13l12 11-12 11z" fill="#24305f"/><path d="M42 14v20"/>'.replace('<path d="M42 14v20"/>',''))

icon('i_full','<path d="M9 18V9h9M30 9h9v9M39 30v9h-9M18 39H9v-9"/>')
# --- the night round the picture: small, dim, standing still
r=rng(5);s=''.join(f'<circle cx="{420*r():.0f}" cy="{420*r():.0f}" r="{.6+1.1*r()**2:.1f}" fill="{["#fbf3e0","#ffd98a","#b9c4ff"][int(r()*3)]}" opacity="{.18+.42*r()**2:.2f}"/>' for _ in range(46))
open(f'{OUT}/night.svg','w').write(f'<svg {NS} viewBox="0 0 420 420" width="420" height="420">{s}</svg>')
# --- version 2: the star, the pocket watch
def out(name,vb,body,w=0):
    x,y=map(int,vb.split()[2:]);open(f'{OUT}/{name}.svg','w').write(f'<svg {NS} viewBox="{vb}" width="{x*(w or 3)}" height="{y*(w or 3)}">{body}</svg>')
P=[(20+(17.5 if k%2==0 else 8)*math.sin(math.pi*k/5),21.5-(17.5 if k%2==0 else 8)*math.cos(math.pi*k/5)) for k in range(10)]
pt=lambda q:' '.join(f'{x:.1f},{y:.1f}' for x,y in q)
fac=''.join(f'<polygon points="20,21.500 {pt([P[k],P[(k+1)%10]])}" fill="{"#d8922b" if k%2==0 else "#ffd873"}"/>' for k in range(10))
out('star','0 0 40 42',f'<polygon points="{pt(P)}" fill="#f3b63f" stroke="#7a4714" stroke-width="3" stroke-linejoin="round"/>{fac}<polygon points="{pt(P)}" fill="none" stroke="#fff0bd" stroke-opacity=".55" stroke-width=".8" stroke-linejoin="round"/>')
tick=''.join(f'<path d="M50 {29 if k%3 else 28}v{3 if k%3 else 6}" stroke="#33211a" stroke-width="{1.6 if k%3 else 2.8}" stroke-linecap="round" transform="rotate({k*30} 50 57)"/>' for k in range(12))
out('watch','0 0 100 100',f'''<circle cx="50" cy="10" r="7" fill="none" stroke="#a8691f" stroke-width="4"/><path d="M44 14h12v9H44z" fill="#cd8527" stroke="#7a4714" stroke-width="1.500"/><path d="M47 14v9M50 14v9M53 14v9" stroke="#7a4714" stroke-width="1"/>
<circle cx="50" cy="57" r="38" fill="#cd8527" stroke="#7a4714" stroke-width="2"/><path d="M17 57a33 33 0 0 1 33-33" transform="rotate(8 50 57)" fill="none" stroke="#ffe7a6" stroke-width="4" stroke-linecap="round"/>
<circle cx="50" cy="57" r="31" fill="#fbf3e0" stroke="#7a4714" stroke-width="1.500"/><path d="M50 57V26A31 31 0 0 1 80.500 51.500Z" fill="#b8202a" fill-opacity=".2"/>{tick}
<path d="M50 60V37" stroke="#24305f" stroke-width="4" stroke-linecap="round"/><path d="M47 58.500L66 50.500" stroke="#24305f" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="57" r="3.800" fill="#b8202a"/>''',2)
