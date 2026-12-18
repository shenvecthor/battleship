"""Local tests only. Run against an empty Realtime Database emulator on 127.0.0.1:9104."""
import secrets, base64, json, time, urllib.request as http, urllib.error as errors
from pathlib import Path
from urllib.parse import urlencode
base='http://127.0.0.1:9104/'
db='demo-nightfall-'+secrets.token_hex(5)
def now():return int(time.time()*1000)
def token(user):
    t=now()//1000
    def b(obj):return base64.urlsafe_b64encode(json.dumps(obj).encode()).decode().rstrip('=')
    return b(dict(alg='none',typ='JWT'))+'.'+b(dict(sub=user,user_id=user,iat=t,exp=t+3600,auth_time=t,aud=db,iss='https://securetoken.google.com/'+db,firebase={'identities':{},'sign_in_provider':'anonymous'}))+'.'
def call(user,method,path,value=None):
    query={'ns':db}
    if user and user!='owner':query['auth']=token(user)
    url=base+path+'.json?'+urlencode(query)
    hd={'Content-Type':'application/json'}
    if user=='owner':hd['Authorization']='Bearer owner'
    req=http.Request(url,headers=hd,method=method,data=json.dumps(value).encode() if method in ('PUT','PATCH') else None)
    try:
        with http.urlopen(req,timeout=12) as res:return res.status,json.load(res)
    except errors.HTTPError as e:return e.code,e.read().decode()
def install(f):
    r=call('owner','PUT','.settings/rules',json.loads(Path(f).read_text()))
    assert r[0]==200,r
    assert call('owner','GET','')==(200,None)
def suite():
    install(Path(__file__).resolve().parent/'firebase-rules.json')
    count=[0,0]
    pin='0042'
    path='rooms/'+pin
    def test(u,m,p='',v=None,deny=False):
        status,res=call(u,m,p[1:] if p.startswith('/') else path+('/'+p if p else ''),v)
        expected=(401,403) if deny else (200,)
        assert status in expected, (lenlog(),u,m,p,str(v)[:160],status,str(res)[:180])
        count[int(deny)]+=1
        return res
    def lenlog():return sum(count)+1
    def no(*args):test(*args,deny=True)
    h,g,x='alice','bob','chris'
    roles={h:'host',g:'guest'}
    def lobby(user,pub):return dict(status='waiting',hostUid=user,createdAt=now(),round=0,turn='host',seq=0,publicflag=pub)
    def create(w,pub):
        L=lobby(w,pub);L['public']=L.pop('publicflag')
        return {'lobby':L}
    def seat(w):return dict(uid=w,name=w,online=True,lastSeen={'.sv':'timestamp'},readyRound=-1,rematchRound=-1)
    ships=[dict(id=k,r=i,c=0,horiz=True) for i,k in enumerate(['carrier','battleship','cruiser','submarine','destroyer'])]
    def shot(w,n,r=1,c=2,mod=None,axis=None):
        key='%04d'%n;by=roles[w]
        move=dict(by=by,n=n,r=r,c=c,at={'.sv':'timestamp'})
        if mod:move['mod']=mod
        if axis:move['axis']=axis
        return {'moves/'+key:move,'lobby/seq':n+1,'lobby/pending':key,'lobby/turn':'guest' if w==h else 'host'}
    def result(n,outcome,**kw):
        return {'moves/%04d/result'%n:dict(outcome=outcome,at=now(),**kw),'lobby/pending':None}
    no(None,'GET','/register')
    no(None,'GET','lobby')
    no(h,'GET','/rooms')
    no(x,'PUT','/rooms/a123',create(x,False))
    no(x,'PUT','',create(g,False))
    test(h,'PUT','',create(h,False))
    no(x,'PUT','',create(x,True))
    test(g,'GET','lobby')
    test(h,'PATCH','players/host',seat(h))
    test(h,'PATCH','lobby',{'mods':True})
    test(h,'PATCH','lobby',{'scene':'caribbean'})
    no(h,'DELETE','lobby/mods')
    no(h,'PATCH','lobby',{'scene':'iceland'})
    no(g,'GET','players')
    no(g,'PATCH','lobby',{'turn':'guest'})
    no(h,'PUT','knocks/bob',dict(name=g,state='waiting',at=now()))
    no(g,'PUT','knocks/bob',dict(name=g,state='waiting',at=now()))
    no(h,'PATCH','lobby',dict(guestUid=g,status='deploying'))
    entry=dict(status='waiting',public=False,createdAt=now(),updatedAt=now(),round=0,players=1)
    test(h,'PUT','/register/alice',entry)
    no(h,'PATCH','/register/alice',dict(pin=pin))
    no(h,'PATCH','/register/alice',dict(public=True,pin=pin))
    no(g,'DELETE','/register/alice')
    test(h,'PATCH','/',{'rooms/'+pin+'/lobby/public':True,'register/alice/public':True,'register/alice/pin':pin})
    no(h,'DELETE','/register/alice/public')
    no(h,'PUT','lobby/public',False)
    no(g,'PATCH','lobby',dict(guestUid=g,status='deploying'))
    test(x,'PUT','knocks/chris',dict(name=x,state='waiting',at=now()))
    test(h,'PATCH','knocks/chris',dict(state='declined'))
    no(h,'PATCH','lobby',dict(guestUid=x,status='deploying'))
    test(g,'PUT','knocks/bob',dict(name=g,state='waiting',at=now()))
    no(x,'GET','knocks/bob')
    test(h,'GET','knocks')
    test(h,'PATCH','lobby',dict(guestUid=g,status='deploying'))
    test(h,'DELETE','knocks/bob')
    test(g,'PATCH','players/guest',seat(g))
    no(g,'PUT','lobby/hostUid',g)
    no(g,'DELETE','lobby')
    no(h,'DELETE','lobby/guestUid')
    no(x,'GET','lobby')
    no(x,'GET','moves')
    no(x,'GET','reveal')
    no(x,'GET','players')
    no(g,'PATCH','players/host',dict(online=False))
    no(g,'PATCH','players/guest',dict(readyRound=0))
    no(h,'PATCH','lobby',dict(status='battle'))
    no(h,'PATCH','',shot(h,0))
    no(g,'PUT','fleets/guest/ships',ships[:-1])
    no(g,'PUT','fleets/guest/ships',ships+[ships[0]])
    no(g,'PUT','fleets/guest/ships',[dict(ships[0],c=6)]+ships[1:])
    no(g,'PUT','fleets/guest/ships',[dict(ships[0],horiz=False)]+ships[1:])
    no(g,'PUT','fleets/guest/ships',[dict(ships[0],r=.5)]+ships[1:])
    for w in [h,g]:
        d='fleets/'+roles[w]
        test(w,'PUT',d+'/ships',ships)
        assert test(w,'GET',d)['ships']==ships
        no(g if w==h else h,'GET',d)
        no(x,'GET',d)
        no(w,'GET','fleets')
        no(w,'GET','')
        test(w,'PATCH','players/'+roles[w],{'readyRound':0})
        no(w,'DELETE','players/'+roles[w])
        no(w,'DELETE','players/'+roles[w]+'/readyRound')
        no(w,'PATCH','players/'+roles[w],dict(readyRound=-1))
        no(w,'PUT',d+'/ships/0/r',8)
    test(h,'PATCH','lobby',dict(status='battle'))
    test(g,'PATCH','lobby',dict(night=True))
    test(g,'PATCH','players/guest',dict(online=True,lastSeen={'.sv':'timestamp'}))
    no(g,'PUT','reveal/guest/ships',ships)
    no(g,'PATCH','',shot(g,0))
    no(h,'PATCH','',shot(h,0,c=9.1))
    no(h,'PATCH','',shot(h,0,mod='sonarSweep'))
    no(h,'PATCH','',shot(h,0,mod='fakeMod'))
    no(h,'PUT','moves/0000',shot(h,0)['moves/0000'])
    no(h,'PATCH','lobby',dict(seq=1,pending='0000',turn='guest'))
    bad=shot(h,0);bad['moves/0008']=bad.pop('moves/0000');bad['lobby/pending']='0008'
    no(h,'PATCH','',bad)
    test(h,'PATCH','',shot(h,0))
    no(h,'PATCH','',shot(h,1))
    no(g,'PATCH','',shot(g,1))
    no(h,'PATCH','',result(0,'hit'))
    no(g,'DELETE','lobby/pending')
    no(g,'PUT','moves/0000/result',dict(outcome='hit',at=now()))
    no(g,'PATCH','',dict(result(0,'miss'),**{'moves/0000/c':4}))
    no(g,'PATCH','',result(0,'sunk'))
    no(g,'PATCH','',result(0,'miss',count=9))
    test(g,'PATCH','',result(0,'intercept'))
    no(g,'PATCH','',result(0,'hit'))
    no(h,'DELETE','moves/0000')
    test(g,'PATCH','',shot(g,1,mod='sonarSweep',axis='col'))
    no(h,'PATCH','',result(1,'miss',count=11))
    no(h,'PATCH','',result(1,'miss',count=3,probe=[1]))
    test(h,'PATCH','',result(1,'miss',count=3))
    test(h,'PATCH','',shot(h,2,mod='reconNuke'))
    no(g,'PATCH','',result(2,'miss',probe=[99]))
    test(g,'PATCH','',result(2,'hit',probe=[1,2,3,11,13,21,22,23],guard=True,decoy=2,patch=10,moved=True))
    test(g,'PATCH','',shot(g,3,mod='rollingThunder'))
    test(h,'PATCH','',result(3,'miss'))
    test(h,'PATCH','',shot(h,4))
    sunk=dict(shipId='destroyer',shipName='Destroyer',len=2,cells=[11,12])
    no(g,'PATCH','',result(4,'sunk',**dict(sunk,cells=[10,12])))
    no(g,'PATCH','',result(4,'sunk',**dict(sunk,cells=[75,76])))
    no(g,'PATCH','',result(4,'sunk',gameOver=True,**sunk))
    end=result(4,'sunk',gameOver=True,**sunk)
    end.update({'lobby/winner':'host','lobby/status':'over'})
    no(g,'PATCH','',dict(end,**{'lobby/winner':'guest'}))
    test(g,'PATCH','',end)
    test(h,'PUT','reveal/host/ships',ships)
    test(g,'GET','reveal/host')
    no(h,'PUT','reveal/host/ships',ships)
    no(h,'DELETE','moves')
    reset={'moves':None,'reveal':None,'lobby/round':1,'lobby/seq':0,'lobby/pending':None,'lobby/turn':'host','lobby/status':'deploying','lobby/winner':None}
    no(h,'PATCH','',reset)
    for w in [g,h]:test(w,'PATCH','players/'+roles[w],dict(rematchRound=0))
    no(g,'PATCH','',reset)
    test(h,'PATCH','',reset)
    assert test(g,'GET','moves') is None
    test(g,'PUT','fleets/guest/ships',ships)
    test(g,'PATCH','players/guest',dict(online=False,lastSeen={'.sv':'timestamp'}))
    claim=dict(status='over',winner='host',pending=None)
    no(h,'PATCH','lobby',claim)
    test('owner','PUT','players/guest/lastSeen',now()-46000)
    test(h,'PATCH','lobby',claim)
    no(g,'PATCH','lobby',dict(status='closed',createdAt=0))
    test(h,'PATCH','lobby',dict(status='closed',createdAt=0))
    no(x,'PUT','lobby',create(x,False)['lobby'])
    test(x,'PUT','',create(x,False))
    assert test(x,'GET','fleets/host') is None
    no(h,'GET','players')
    test(g,'PATCH','lobby',dict(guestUid=g,status='deploying'))
    no(h,'PATCH','lobby',dict(guestUid=h,status='deploying'))
    # Time is simulated using emulator-only fixtures. No production admin credentials.
    old=create(h,False)
    old['lobby']['createdAt']=now()-21601000
    old['players']={'host':dict(seat(h),lastSeen=now())}
    old['fleets']={'host':{'ships':ships}}
    test('owner','PUT','',old)
    no(x,'PUT','',create(x,False))
    test('owner','PUT','players/host/lastSeen',now()-96000)
    no(x,'PUT','lobby',create(x,False)['lobby'])
    test(x,'PUT','',create(x,False))
    assert test(x,'GET','players') is None
    assert test(x,'GET','fleets/host') is None
    test(x,'PUT','players/host',seat(x))
    test(g,'PATCH','lobby',dict(guestUid=g,status='deploying'))
    test(g,'PUT','players/guest',seat(g))
    vertical=[dict(s,c=i,r=0,horiz=False) for i,s in enumerate(ships)]
    for u,role in [(x,'host'),(g,'guest')]:
        test(u,'PUT','fleets/'+role+'/ships',vertical)
        test(u,'PUT','players/'+role+'/readyRound',0)
    no(g,'PUT','lobby/status','battle')
    test(x,'PUT','lobby/status','battle')
    no(x,'PATCH','',shot(h,0,mod='sonarSweep',axis='row'))
    test(x,'PATCH','',shot(h,0))
    test(g,'PATCH','',result(0,'sunk',shipName='Cruiser',shipId='cruiser',len=3,cells=[2,12,22]))
    test(g,'PATCH','',shot(g,1))
    test(x,'PATCH','',result(1,'hit'))
    test(x,'PUT','/register/chris',dict(status='battle',createdAt=now(),public=False,solo=True,round=0,players=2))
    no(g,'PATCH','/register/chris',dict(round=1))
    print('Passed',sum(count),'checks including',count[1],'expected denials.')
if __name__=='__main__':suite()

