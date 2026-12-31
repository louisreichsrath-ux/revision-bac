import re
from num2words import num2words
LET=dict(b='bé',c='cé',d='dé',e='eu',f='effe',g='gé',h='ache',i='i',j='ji',k='ka',l='elle',m='emme',n='enne',o='o',p='pé',q='ku',r='erre',s='esse',t='té',u='u',v='vé',w='double vé',x='ixe',z='zède')
MATH=set("égale prime de indice plus moins sur au inférieur supérieur strictement avec et est puis environ facteur différent".split())
U1={'J':'joules','W':'watts','K':'kelvins','N':'newtons','V':'volts','A':'ampères','Wh':'wattheures','Ah':'ampères-heures','kN':'kilonewtons','kg':'kilogrammes','Hz':'hertz','mm':'millimètres','cm':'centimètres','nm':'nanomètres','ms':'millisecondes','mA':'milliampères','dB':'décibels','kWh':'kilowattheures','kW':'kilowatts','MPa':'mégapascal','C':'coulombs','T':'teslas','m':'mètres','s':'secondes','h':'heures','rad':'radians','Pa':'pascals','mol':'moles'}
P1={'kg':'kilogramme','K':'kelvin','m':'mètre','s':'seconde','W':'watt','mol':'mole','A':'ampère','V':'volt','J':'joule','L':'litre','Pa':'pascal','sr':'stéradian'}
SIG=dict(PGCD='pé gé cé dé',TVI='té vé i',PFS='pé effe esse',SI="esse i",RSA='erre esse a',CAN='canne',UART='u a erre té',HTTP='ache té té pé',TCP='té cé pé',IP='i pé',DEL='diode',LoRa='lora',ET='et',OU='ou',NON='non',AB='a bé',AU='grand a grand u',ay='a i grec',by='bé i grec',ax='a ixe',Im='partie imaginaire de',Re='partie réelle de',th='thermique',em='électromagnétique',éq='équivalent',range='réïndje',str='chaîne, esse té erre'); SIG['elif']='élif'
def unites(t):
  t=re.sub(r"\b(en|joules|watts) ?(J|W|K|N|V|kg)? fois ",lambda m:m[1]+(' '+U1[m[2]] if m[2] else '')+' fois ',t) if re.search(r'puissance moins|fois m\b|fois s\b',t) else t
  def par(m):
    n=int(m[2]); return ' par '+P1[m[1]]+({1:'',2:(' carrée' if m[1]=='s' else ' carré'),3:' cube',4:' puissance quatre'}[n])
  t=re.sub(r' fois ('+'|'.join(sorted(P1,key=len,reverse=True))+r') puissance moins ([1-4]),?',par,t)
  t=re.sub(r'kilogrammes fois m au carré','kilogrammes mètres carrés',t)
  t=re.sub(r'\bV fois s sur rad\b','volts secondes par radian',t);t=re.sub(r'\bN fois m sur A\b','newtons mètres par ampère',t)
  t=re.sub(r'\b(N|kN) sur (mm|m)( au carré)?\b',lambda m:U1[m[1]]+' par '+('millimètre' if m[2]=='mm' else 'mètre')+(' carré' if m[3] else ''),t)
  t=re.sub(r'\ben ('+'|'.join(sorted(U1,key=len,reverse=True))+r")\b(?! (?:égale|et [A-Z] sont|appliqu|de|sur|plus|moins)|')",lambda m:'en '+U1[m[1]],t)
  t=re.sub(r'\b(kg|mm|cm|nm|ms|kN|Wh|Ah|kWh|kW|mA|dB|Hz|MPa)\b',lambda m:U1[m[1]],t)
  t=re.sub(r'(isocèle|appliquée) en ampères',r'\1 en A',t).replace('(W)','').replace('(J)','')
  return re.sub(r'(décibels), (décibels)\b',r'\1',t.replace('(décibels)','').replace('(wattheures)',''))
PRON=set("en change enroule trouver revenir réalise repère compris calcule définit perdre voit gagne ajoute".split())
def igrec(t):
  def f(m):
    if m[0]=='Y': return 'i grec'
    a=(re.findall(r"[\w'’]+",t[:m.start()]) or [''])[-1]; b=(re.findall(r"^\s*([\w']+)",t[m.end():]) or [''])[0]
    if a in('il','Il','elle','Elle','on','On','ils') or b in PRON or t[m.end():m.end()+5]==' a-t-' or (b in('a','avait') and len(a)>2 and a not in MATH): return m[0]
    return 'i grec'
  return re.sub(r"(?<![\w'\-])[yY](?![\w'\-])",f,t)
def dire(t,maths=True):
  t=t.replace('’',"'").replace('\n',' ').replace('Q C M','quiz')
  t=re.sub(r'^Leçon (\d+)\. ',r'Leçon \1, ',t)
  t=t.replace('aᵏ','a puissance k').replace('𝕌','u').replace('ℤ','zède').replace('π','pi').replace('μ','mu').replace('un wattheures','un wattheure').replace('1 wattheures','1 wattheure')
  t=unites(igrec(t) if maths else t)
  t=re.sub(r'\b('+'|'.join(sorted(SIG,key=len,reverse=True))+r')\b(?!\')',lambda m:SIG[m[1]],t)
  t=t.replace('Teste-toi','Teste toi')
  t=t.replace('f(u n)','f de u n').replace('condition du while','condition de la boucle tant que')
  t=re.sub(r'(inférieur|supérieur) strictement',r'strictement \1',t)
  t=re.sub(r'(moins infini|moins l\'infini|plus l\'infini) sur',r'\1 sur',t)
  t=re.sub(r'\(([^()]*)\)',r', \1,',t)
  t=re.sub(r'(\d+)\s*,\s*(\d+)(?!\d)',lambda m:num2words(int(m[1]),lang='fr')+' virgule '+' '.join(num2words(int(c),lang='fr') for c in m[2]) if ', ' not in m[0] else m[0],t)
  t=re.sub(r'(^|[.,:] )(\d)\. (?=[A-ZÉ])',lambda m:m[1]+'Étape '+m[2]+'. ',t)
  t=re.sub(r'\d+',lambda m:num2words(int(m[0]),lang='fr'),t)
  t=re.sub(r"(?<![\w'])(?<!-(?=t-))([b-xzB-XZ])(?![\w'])",lambda m:('grand ' if m[1] in 'MNKR' else '')+LET.get(m[1].lower(),m[1]),t)
  t=re.sub(r"(?<![\w'])A(?![\w'])",'grand a',t)
  t=t.replace("s'il existe",'s\'il existe').replace('…','.').replace(' ;','.').replace(' :',',').replace('while','ouaïle').replace('etc.','et cetera')
  t=re.sub(r'\s+([.,])',r'\1',t);t=re.sub(r',\s*([.,])',r'\1',t);t=re.sub(r'\.(\s*[.,])+','.',t)
  return re.sub(r'\s+',' ',t).strip()
