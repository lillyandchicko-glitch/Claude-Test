# Setzt auf jeder Folie den Übergang "Morphen" (ältere PowerPoint-Versionen: Verblassen).
import sys,zipfile,re,os
f=sys.argv[1];z=zipfile.ZipFile(f);t=f+'.tmp';o=zipfile.ZipFile(t,'w',zipfile.ZIP_DEFLATED)
X='<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159"><p:transition spd="slow" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" p14:dur="1600"><p159:morph option="byObject"/></p:transition></mc:Choice><mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>'
for i in z.infolist():
    if i.is_dir(): continue
    d=z.read(i)
    if re.fullmatch(r'ppt/slides/slide\d+\.xml',i.filename):
        s=d.decode();assert '</p:clrMapOvr>' in s;d=s.replace('</p:clrMapOvr>','</p:clrMapOvr>'+X,1).encode()
    o.writestr(i,d)
o.close();os.replace(t,f)
