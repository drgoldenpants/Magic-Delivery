# Reads the recording of test_real.mjs: joins as they were on the screen, pictures left out, long pictures, dark pictures:  python3 tools/game/test_rec.py <size_rec.json>
import json,sys
R=json.load(open(sys.argv[1])); P=R['pics']; print('pictures',len(P),'errors',R['errs'],'stalls',R['stalls'])
for a,b,c in zip(P,P[1:],P[2:]+[P[-1]]):
    if a[1]!=b[1] or b[2]<a[2]: print(f"join {a[1]}:{a[2]} -> {b[1]}:{b[2]} then {c[2]}  gap {b[0]-a[0]} ms  speed {a[5]}->{b[5]}  difference {b[4]}")
for lo,hi in ((1,1),(2,2),(3,3)):
    q=[(b[0]-a[0],b[2]-a[2],b) for a,b in zip(P,P[1:]) if a[1]==b[1] and a[5]==b[5]==lo]
    if q: print(f"speed {lo}: {len(q)} pictures, longer than 100 ms: {sum(x[0]>100 for x in q)}, longest {max(x[0] for x in q)} ms, more than {2*lo} pictures at once: {sum(x[1]>2*lo for x in q)}")
print('darkest', sorted((p[3],p[1],p[2]) for p in P if not(p[1]=='flight_6' and p[2]>900))[:3])
