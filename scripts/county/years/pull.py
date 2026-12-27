"""Year built of condo buildings from the three county property appraisers (grouped records; owner fields are never asked for).
Run in an empty folder with these four files: get.py, pull.py, match.py -> years.json, then write data/building-years.json {slug:[year, county]}.
Broward: ACTUAL_YEAR_BUILT, not BLDG_YEAR_BUILT (that is the effective year)."""
import sys,json,time;sys.path.insert(0,'.')
from q import *
PV='https://services.arcgis.com/8Pc9XBTAsYuxx9Ny/arcgis/rest/services/ParcelsView_gdb/FeatureServer/0'
BC='https://services.arcgis.com/JMAJrTsHNLrSsWf5/arcgis/rest/services/QAlertBCPA_Parcel_TaxRoll/FeatureServer/3'
PB='https://services1.arcgis.com/ZWOoUZbtaYePLlPw/arcgis/rest/services/Parcels_and_Property_Details_WebMercator/FeatureServer/0'
st=lambda f,t,n:{'statisticType':t,'onStatisticField':f,'outStatisticFieldName':n}
def pull(name,u,where,group,stats):
    out=[];off=0;fail=0
    while True:
        r=q(u,where=where,groupByFieldsForStatistics=group,outStatistics=json.dumps(stats),orderByFields=group,resultRecordCount=2000,resultOffset=off)
        if not isinstance(r,list):
            fail+=1;print(name,off,str(r)[:200],flush=True)
            if fail>3:break
            time.sleep(10);continue
        out+=r;off+=len(r);print(name,off,flush=True)
        if len(r)<2000:break
        time.sleep(1.5)
    json.dump(out,open(f'{name}.json','w'))
if __name__=='__main__':
    pull('md',PV,"PARENT_FOLIO IS NOT NULL AND PARENT_FOLIO<>''",'PARENT_FOLIO,YEAR_BUILT',[st('OBJECTID','count','n'),st('TRUE_SITE_ADDR','min','a'),st('TRUE_SITE_ADDR','max','b'),st('LEGAL','min','l'),st('TRUE_SITE_ZIP_CODE','min','z')])
    pull('pb',PB,"CONDO='YES'",'STREET_NUMBER,PRE_DIR,STREET_NAME,STREET_SUFFIX_ABBR,MUNICIPALITY,SUBDIV_NAME,YRBLT',[st('PARID','count','n')])
    pull('bc',BC,"USE_CODE='04'",'SITUS_STREET_NUMBER,SITUS_STREET_DIRECTION,SITUS_STREET_NAME,SITUS_STREET_TYPE,SITUS_ZIP_CODE,ACTUAL_YEAR_BUILT,BLDG_YEAR_BUILT,LEGAL_LINE_1',[st('FOLIO','count','n')])
