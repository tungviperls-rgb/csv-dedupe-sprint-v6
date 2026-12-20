import*as F from'fs';let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(let f of F.readdirSync(I))if(f.endsWith('.in')){
let b=F.readFileSync(I+'/'+f),n=b.length,o=Buffer.alloc(n+1),p=0,cap=1,c=0,i=-1;
while((i=b.indexOf(10,i+1))>=0)c++;while(cap<c*1.4)cap*=2;
let t=new Uint32Array(cap*2),mask=2*cap-2,run=0,last=0,s=0,W=x=>b[x]|b[x+1]<<8|b[x+2]<<16|b[x+3]<<24,C=()=>p+=b.copy(o,p,run,last);
while(s<n){let e=b.indexOf(10,s);e=~e?e:n;let L=e-s,keep=!s;
if(s&&(L||e<n-1)){
let h=L,g=~L,k=s;for(;k+8<=e;k+=8){h^=W(k);h=h<<7|h>>>25;g^=W(k+4);g=g<<9|g>>>23}for(;k<e;)h=(h<<7|h>>>25)^b[k++];h^=g;h^=h>>>16;h=(Math.imul(h,2246822507)^(h>>>13))>>>0;
for(let j=h&mask;;j=(j+2)&mask){let x=t[j+1];if(!x){t[j]=h;t[j+1]=s+1;keep=1;break}if(t[j]==h&&b[x+L-1]==10){for(k=0;k<L&&b[s+k]==b[x-1+k];k++);if(k==L)break}}
}
keep?last=e+1:(last>run&&C(),run=last=e+1);s=e+1}
if(last>run){C();if(o[p-1]!=10)o[p++]=10}
F.writeFileSync(O+'/'+f.slice(0,-2)+'out',o.slice(0,p))}
