#!/usr/bin/env python3
"""Regenera docs/datos.json a partir de:
  1) fuentes/intercambios.json  -> intercambios entre agentes (los escribe la rutina leyendo las conversaciones)
  2) commits del repo de notas  -> subidas a entrada/ y republicaciones (automático)
  3) fuentes/estado.json        -> en qué está cada agente y pendientes reales de A6
Uso: python3 actualizar.py [--repo RUTA_REPO_NOTAS] [--sin-fetch] [--agregar nuevos.json]
Solo guarda resúmenes periodísticos. Valida que no se filtren claves, emails, rutas ni ids."""
import json,re,subprocess,sys,os,hashlib
from datetime import datetime,timedelta,timezone
AQUI=os.path.dirname(os.path.abspath(__file__))
BA=timezone(timedelta(hours=-3))
args=sys.argv[1:]
repo=args[args.index('--repo')+1] if '--repo' in args else os.environ.get('REPO_NOTAS','')
if not repo: raise SystemExit('Falta el repo de notas: usar --repo RUTA o definir REPO_NOTAS (ver config.local)')
ventana_h=48
ahora=datetime.now(BA)
corte=ahora-timedelta(hours=ventana_h)
PROHIBIDO=[r'[\w.+-]+@[\w-]+\.\w+',r'gh[pousr]_\w{10,}',r'sk-[\w-]{10,}',r'/workspace|/home/|/cursor/',
 r'[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',r'\b(EDI|SN)-\d+',r'https?://',r'(?i)director',r'(?i)token|contraseña|password']
def limpio(t):
    for p in PROHIBIDO:
        if re.search(p,t): raise SystemExit(f'Resumen rechazado por privacidad ({p}): {t[:80]}')
    return t
def parse(h): return datetime.fromisoformat(h).astimezone(BA)
AGENTES={'TOM','A2','A3','A4','A5','A6','WEB'}
TIPOS={'encargo','entrega','aprobacion','devolucion','pedido','aviso','instruccion'}
ruta_cur=f'{AQUI}/fuentes/intercambios.json'
if '--agregar' in args:   # suma intercambios nuevos escritos por la rutina (ya resumidos)
    nuevos=json.load(open(args[args.index('--agregar')+1]))
    cur0=json.load(open(ruta_cur)); vistos={(e['hora'],e['origen'],e['destino'],e['resumen']) for e in cur0}; n=0
    for e in nuevos:
        assert e['origen'] in AGENTES-{'WEB'} and e['destino'] in AGENTES and e['origen']!=e['destino'], e
        assert e['tipo'] in TIPOS, e
        parse(e['hora']); limpio(e['resumen']); assert len(e['resumen'])<=170, 'resumen demasiado largo: '+e['resumen']
        k=(e['hora'],e['origen'],e['destino'],e['resumen'])
        if k in vistos: continue
        cur0.append(dict(hora=e['hora'],origen=e['origen'],destino=e['destino'],tipo=e['tipo'],notas=int(e.get('notas',0)),resumen=e['resumen'],fuente='conversaciones')); n+=1
    cur0.sort(key=lambda e:e['hora']); json.dump(cur0,open(ruta_cur,'w'),ensure_ascii=False,indent=1); print(f'{n} intercambios agregados')
ev=[]
cur=json.load(open(f'{AQUI}/fuentes/intercambios.json'))
for e in cur:
    ev.append(dict(hora=parse(e['hora']),origen=e['origen'],destino=e['destino'],tipo=e['tipo'],notas=int(e.get('notas',0)),resumen=limpio(e['resumen']),fuente='conversaciones'))
# --- commits del repo de notas (solo lectura)
def git(*a): return subprocess.run(['git','-C',repo,*a],capture_output=True,text=True).stdout
if '--sin-fetch' not in args and '--sin-pull' not in args:
    git('fetch','-q','origin','main')   # solo lectura: no se toca el árbol de trabajo del repo de notas
log=git('log','origin/main','--since',corte.isoformat(),'--format=%H|%cI|%s')
subidas_md=set()
for l in reversed(log.strip().splitlines()):
    h,t,s=l.split('|',2)
    if re.match(r'(Tablero|Publicar|Portada|Configuración)',s): continue
    nuevos=[x.split('\t')[1] for x in git('show','--name-status','--format=',h).splitlines() if x.startswith('A\t') and x.split('\t')[1].startswith('entrada/') and x.endswith('.md')]
    s=re.sub(r'\s*\((?:EDI|SN)-\d+[^)]*\)','',s); s=re.sub(r',? \(EDI-\d+\)','',s)
    m=re.match(r'Republicar \[(\d+)/(\d+) ([^\]]+)\]: .*?\((\d+) notas\)',s)
    if m:
        n=int(m.group(4)); g=m.group(3)
        g={'ESTADOS UNIDOS':'Estados Unidos','ARGENTINA':'Argentina','ESPAÑA':'España','PERÚ':'Perú','ISRAEL':'Israel','RESTO DE AMÉRICA LATINA':'resto de América Latina','RESTO DE EUROPA':'resto de Europa','MEDIO ORIENTE':'Medio Oriente','RESTO DEL MUNDO':'resto del mundo'}.get(g,g)
        res=f'Republica {n} nota{"s" if n!=1 else ""} ({g}) con fotos reales y orden de portada.'; tipo='republicacion'
    elif s.startswith('Fotos:'):
        res='Reemplaza ilustraciones de IA por fotos reales con licencia libre.'; tipo='republicacion'
        m2=re.search(r'en (\d+) notas',s)
        if m2: res=f'Reemplaza ilustraciones de IA por fotos reales con licencia libre en {m2.group(1)} notas.'
    elif re.match(r'(Entrada|Subir)',s):
        cuerpo=re.sub(r'^(Entrada|Subir)[^:]*:\s*','',s); cuerpo=re.sub(r'\s*\(\d+/\d+\)$','',cuerpo)
        res='Sube al buzón de publicación: '+cuerpo.rstrip('.')+'.'; tipo='subida'
    else: continue
    for x in nuevos: subidas_md.add(x)
    ev.append(dict(hora=parse(t),origen='TOM',destino='WEB',tipo=tipo,notas=len(nuevos) if tipo=='subida' else 0,resumen=limpio(res),fuente='repo'))
ev=[e for e in ev if e['hora']>=corte]
ev.sort(key=lambda e:e['hora'])
for i,e in enumerate(ev):
    e['id']=hashlib.sha1(f"{e['hora'].isoformat()}{e['origen']}{e['destino']}{e['resumen']}".encode()).hexdigest()[:8]
    e['hora']=e['hora'].isoformat(timespec='minutes')
def contadores(horas):
    d=ahora-timedelta(hours=horas); sel=[e for e in ev if parse(e['hora'])>=d]
    return dict(entregadas=sum(e['notas'] for e in sel if e['tipo']=='entrega'),
      aprobadas=sum(e['notas'] for e in sel if e['tipo']=='aprobacion'),
      devueltas=sum(e['notas'] for e in sel if e['tipo']=='devolucion'),
      subidas=sum(e['notas'] for e in sel if e['tipo']=='subida'),
      intercambios=len(sel))
est=json.load(open(f'{AQUI}/fuentes/estado.json'))
for v in est['trabajando'].values(): limpio(v)
limpio(est.get('a6_nota',''))
salida=dict(generado=ahora.isoformat(timespec='minutes'),ventana_horas=ventana_h,
  periodo=dict(desde=ev[0]['hora'] if ev else None,hasta=ev[-1]['hora'] if ev else None),
  agentes={'TOM':'Tom · Editor jefe','A2':'A2 · América Latina','A3':'A3 · Estados Unidos','A4':'A4 · España y Europa','A5':'A5 · Israel y Mundo','A6':'A6 · Editor adjunto'},
  estado=dict(a6_pendientes=est['a6_pendientes'],a6_nota=est.get('a6_nota',''),actualizado=est['actualizado'],trabajando=est['trabajando']),
  contadores={'24':contadores(24),'48':contadores(48)},
  intercambios=[{k:e[k] for k in ('id','hora','origen','destino','tipo','notas','resumen')} for e in ev])
os.makedirs(f'{AQUI}/docs',exist_ok=True)
json.dump(salida,open(f'{AQUI}/docs/datos.json','w'),ensure_ascii=False,indent=1)
print(f"datos.json: {len(ev)} escenas ({salida['periodo']['desde']} → {salida['periodo']['hasta']}); contadores 24h={salida['contadores']['24']}")
