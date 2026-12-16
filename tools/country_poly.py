"""Build tools/country_poly.json: one SVG outline per country (map units of the mBrief projection), from world-atlas countries-50m (Natural Earth, public domain).
Usage: python3 country_poly.py countries-50m.json  and  python3 country_poly.py countries-110m.json country_poly_110.json (coarse outlines for countries away from the route)"""
import json,math,sys,os
t=json.load(open(sys.argv[1]))
sx,sy=t['transform']['scale'];tx,ty=t['transform']['translate']
arcs=[]
for a in t['arcs']:
    x=y=0;pts=[]
    for dx,dy in a:x+=dx;y+=dy;pts.append((x*sx+tx,y*sy+ty))
    arcs.append(pts)
def ring(ix):
    out=[]
    for i in ix:
        p=arcs[i] if i>=0 else arcs[~i][::-1]
        out+= p if not out else p[1:]
    return out
K=math.cos(32*math.pi/180)
P=lambda lo,la:((lo-27)*K*10,-la*10)
NAMES={'United States of America':'United States','Dem. Rep. Congo':'DR Congo','Central African Rep.':'Central African Republic','Bosnia and Herz.':'Bosnia and Herzegovina','Dominican Rep.':'Dominican Republic','S. Sudan':'South Sudan','Eq. Guinea':'Equatorial Guinea','W. Sahara':'Western Sahara',"Côte d'Ivoire":"Côte d'Ivoire",'N. Cyprus':'Northern Cyprus','Solomon Is.':'Solomon Islands','Fr. S. Antarctic Lands':'French Southern Lands'}
out={}
for g in t['objects']['countries']['geometries']:
    name={'784':'UAE'}.get(str(g.get('id')))or NAMES.get(g['properties'].get('name',''),g['properties'].get('name',''))
    if not name:continue
    polys=g['arcs'] if g['type']=='MultiPolygon' else [g['arcs']] if g['type']=='Polygon' else []
    d=''
    for poly in polys:
        for r in poly[:1]:                      # outer ring only
            pts=ring(r)
            if len(pts)<4 or max(la for lo,la in pts)<-55:continue
            u=[pts[0]]
            for lo,la in pts[1:]:
                pl=u[-1][0]
                while lo-pl>180:lo-=360
                while lo-pl<-180:lo+=360
                u.append((lo,la))
            q=[P(lo,la) for lo,la in u];s=[q[0]]
            for x,y in q[1:]:
                if math.hypot(x-s[-1][0],y-s[-1][1])>=1.2:s.append((x,y))   # ~0.12° steps
            if len(s)<4:continue
            d+='M'+'L'.join('%d %d'%(round(x),round(y)) for x,y in s)+'Z'
    if d:out[name]=out.get(name,'')+d
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),sys.argv[2] if len(sys.argv)>2 else 'country_poly.json')
json.dump(out,open(p,'w'),separators=(',',':'),ensure_ascii=False);print(len(out),'countries',os.path.getsize(p)//1024,'KB')
