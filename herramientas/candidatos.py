#!/usr/bin/env python3
"""Convierte los resultados de SearchTranscripts (uno por agente) en una lista de CANDIDATOS a intercambio.
Uso: python3 herramientas/candidatos.py --desde 2026-12-05T22:00:00-03:00 archivo1.txt archivo2.txt ... > candidatos.json
Los archivos son lo que devuelve SearchTranscripts con write_to_file (el script sigue los 'Full text: <ruta>' si el
resultado quedó cortado). Cada candidato lleva hora, origen, destino y un extracto; la rutina escribe el resumen."""
import re,sys,json,os
from datetime import datetime
LAB={'AGENTE 2':'A2','AGENTE 3':'A3','AGENTE 4':'A4','AGENTE 5':'A5','AGENTE 6':'A6','TOM':'TOM'}
def etiqueta(s):
    for k,v in LAB.items():
        if s.startswith(k): return v
def destino(txt,propio):
    t=txt[:140]
    m=re.search(r'Para: (Tom|Agente (\d))',t)
    if m: return 'TOM' if (m.group(1)=='Tom' or m.group(2)=='1') else 'A'+m.group(2)
    if t.startswith('Tom,'): return 'TOM'
    if re.match(r'Agente (\d)(?:\.º \d)? a Tom',t): return 'TOM'
    m=re.match(r'Agente (\d)[,:]',t)
    if m and 'A'+m.group(1)!=propio: return 'TOM' if m.group(1)=='1' else 'A'+m.group(1)
    if t.startswith('Soy el Agente'): return 'A6'
def leer(archivos):
    vistos=set();pend=list(archivos);filas=[]
    while pend:
        f=pend.pop()
        if f in vistos or not os.path.exists(f): continue
        vistos.add(f)
        cab=open(f,errors='ignore').read(600); m=re.search(r'in agent "(.*?)" \(',cab); propio=None
        if m: propio=etiqueta(m.group(1).upper().replace('MÉ','ME'))
        for l in open(f,errors='ignore'):
            m=re.match(r'- position (\d+) at (\S+) \((.*?)\) (.*)$',l.rstrip('\n'))
            if m: filas.append((m.group(1),m.group(2),m.group(3),m.group(4),propio))
            pend+=re.findall(r'Full text: (/\S+?\.txt)',l)
    return filas
def main():
    a=sys.argv[1:]; desde=None
    if '--desde' in a: i=a.index('--desde'); desde=datetime.fromisoformat(a[i+1]); del a[i:i+2]
    out={}
    for pos,t,de,txt,propio in leer(a):
        if desde and datetime.fromisoformat(t)<=desde: continue
        o=etiqueta(de)
        if o: d=propio
        elif de=='assistant': o=propio; d=destino(txt,propio)
        else: continue
        if not o or not d or o==d: continue
        k=(t[:16],o,d,txt[:25])
        out.setdefault(k,dict(hora=t,origen=o,destino=d,extracto=txt[:400]))
    json.dump(sorted(out.values(),key=lambda e:e['hora']),sys.stdout,ensure_ascii=False,indent=1)
main()
