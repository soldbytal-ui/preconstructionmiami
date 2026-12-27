import json,subprocess,urllib.parse,sys
def q(base,**k):
    k.setdefault('f','json');k.setdefault('returnGeometry','false')
    r=subprocess.run(['curl','-s','-m','90','-G',base+'/query']+sum([['--data-urlencode',f'{a}={b}'] for a,b in k.items()],[]),capture_output=True,text=True).stdout
    try: d=json.loads(r)
    except: return r[:300]
    return [f['attributes'] for f in d['features']] if 'features' in d else d
MD='https://services.arcgis.com/8Pc9XBTAsYuxx9Ny/arcgis/rest/services/PaParcelView_gdb/FeatureServer/0'
FL='https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services/Florida_Statewide_Cadastral/FeatureServer/0'
