// Paints Murmur's marsh at three hours: sky, far hills, marsh and reeds as separate layers (RGBA raw out).
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef float f; typedef struct{f r,g,b;}C;
enum{W=2400,H=1350};
static float *B;
static unsigned hs(int x,int y,int s){unsigned h=x*374761393u+y*668265263u+s*2246822519u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static f rn(int x,int y,int s){return (hs(x,y,s)&0xffffff)/16777216.f;}
static f ss(f a,f b,f x){x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x);}
static f mx(f a,f b,f t){return a+(b-a)*t;}
static C cm(C a,C b,f t){t=t<0?0:t>1?1:t;return (C){mx(a.r,b.r,t),mx(a.g,b.g,t),mx(a.b,b.b,t)};}
static C hx(int h){return (C){(h>>16&255)/255.f,(h>>8&255)/255.f,(h&255)/255.f};}
static f vn(f x,f y,int s){int i=floorf(x),j=floorf(y);f u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
 return mx(mx(rn(i,j,s),rn(i+1,j,s),u),mx(rn(i,j+1,s),rn(i+1,j+1,s),u),v);}
static f fb(f x,f y,int s,int o){f a=.5,t=0,n=0;for(int k=0;k<o;k++){t+=a*vn(x,y,s+k);n+=a;a*=.5;x=x*2.03+17;y=y*2.03+9;}return t/n;}
static void put(int x,int y,C c,f a){if(x<0||y<0||x>=W||y>=H||a<=0)return;if(a>1)a=1;float*p=B+4*(y*(long)W+x);f o=a+p[3]*(1-a);
 p[0]=(c.r*a+p[0]*p[3]*(1-a))/o;p[1]=(c.g*a+p[1]*p[3]*(1-a))/o;p[2]=(c.b*a+p[2]*p[3]*(1-a))/o;p[3]=o;}
static void disc(f x,f y,f r,C c,f a){for(int j=y-r-1;j<=y+r+1;j++)for(int i=x-r-1;i<=x+r+1;i++){f d=hypotf(i+.5-x,j+.5-y);put(i,j,c,a*ss(r+.6,r-.6,d));}}
static void save(const char*n){FILE*o=fopen(n,"wb");static unsigned char L[W*4];for(int y=0;y<H;y++){for(int x=0;x<W*4;x++){f v=B[y*(long)W*4+x];L[x]=v<0?0:v>1?255:(int)(v*255+.5);}fwrite(L,1,W*4,o);}fclose(o);memset(B,0,sizeof(f)*4L*W*H);}
typedef struct{C top,mid,low,cl,cs;}Sky;
typedef struct{C dk,md,hi,haze,wat,wat2,tip;f hz;}Land;
static void sky(Sky s,int seed,const char*n){
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){f v=y/(H*.72f);C c=v<.55?cm(s.top,s.mid,ss(0,.55,v)):cm(s.mid,s.low,ss(.55,1.02,v));
  // engraved cloud: a field of fine flowing lines, thick where the cloud is
  f wx=fb(x*.0016,y*.003,seed+40,4)*2.2f;
  f d=fb(x*.0013f+wx*.35f,y*.0046f+wx*.5f,seed,6);
  f env=ss(.03,.2,v)*ss(1.0,.62,v);
  f big=ss(.42,.62,fb(x*.0007f+3,y*.0011f,seed+9,3));
  f den=(ss(.5,.74,d)*(.35f+.9f*big))*env;
  f ph=y/5.2f+fb(x*.004,y*.008,seed+5,3)*9+sinf(x*.006f)*.6f;f l=fabsf(ph-floorf(ph)-.5f)*2; // 0 mid of line
  f brk=vn(x*.05f,floorf(ph)*1.7f,seed+7);
  f a=ss(1-den*1.5f,1-den*1.5f+.35f,1-l*.9f)*ss(.12,.4,den+brk*.35f)*ss(.03,.2,den);
  f lit=ss(.0,.5,fb(x*.0016f+wx*.35f,(y-26)*.0046f+wx*.5f,seed,4)-d+.28f);
  c=cm(c,cm(s.cs,s.cl,lit),a*.95f);
  c=cm(c,s.cl,den*.16f);
  f g=(rn(x,y,3)-.5f)*.022f;float*p=B+4*(y*(long)W+x);p[0]=c.r+g;p[1]=c.g+g;p[2]=c.b+g;p[3]=1;}
 save(n);}
static f ridge(int k,f x){f u=x/W;
 if(k==0)return H*(.60f-.055f*sinf(u*5.2f+.6f)-.05f*fb(u*3.1f,1,11,4)-.01f*fb(u*26,2,12,3));
 return H*(.665f-.075f*ss(.95,.1,u)*sinf(u*3.6f+.9f)-.045f*fb(u*2.6f,5,21,4)-.03f*ss(.55,1,u)*sinf(u*7));}
static void hill(int k,Land L){
 static f R[W];for(int x=0;x<W;x++)R[x]=ridge(k,x);
 for(int x=0;x<W;x++)for(int y=(int)R[x]-2;y<H;y++){f d=y-R[x];f a=ss(-1,1,d);
  f fld=fb(x*.0021f+d*.0011f,d*.0062f+3*k,30+k,4),fl2=fb(x*.0021f+.05f+d*.0011f,d*.0062f-.09f+3*k,30+k,4);
  f li=ss(-.075,.085,fl2-fld);li=li*.8f+.35f*ss(60,0,d);
  f fq=mx(4.2f,11.f,ss(0,420,d));f ph=d/fq+fb(x*.0032f,d*.006f,50+k,4)*15+x*.0035f*(k?1:-1);
  f l=fabsf(ph-floorf(ph)-.5f)*2;f w=ss(.25,.95,l);
  C c=cm(L.dk,L.md,li*1.15f);c=cm(c,L.hi,ss(.5,1.1,li)*(.35f+.65f*w));c=cm(c,L.dk,(1-w)*.42f);
  f sp=rn(x/3,y/3,60+k);if(sp>.9965f&&li>.3f)c=cm(c,L.tip,.8f);
  c=cm(c,L.haze,(k?.10f:.42f)*ss(300,0,d)+(k?0:.14f));
  put(x,y,c,a);}
}
static void tree(f x,f y,f s,Land L,int sd){for(int i=0;i<4;i++)put(x+i-2,y,L.dk,1);
 for(f t=0;t<s*.5f;t+=1)disc(x,y-t,s*.045f+1,L.dk,1);
 for(int i=0;i<150;i++){f a=rn(i,sd,1)*6.283f,r=sqrtf(rn(i,sd,2))*s*.55f;f px=x+cosf(a)*r*1.15f,py=y-s*.72f+sinf(a)*r*.72f;
  f li=ss(-.5,.9,(-(py-(y-s*.72f))*.9f+(px-x)*.7f)/(s*.5f)+(rn(i,sd,4)-.5f)*.5f);disc(px,py,s*(.05f+.07f*rn(i,sd,3)),cm(L.dk,cm(L.md,L.hi,.55f),li*.85f),1);}}
static void marsh(Land L){ // flat water with islands of reed, from the hill's foot to the bottom
 f y0=H*.70f;for(int y=y0-3;y<H;y++){f v=(y-y0)/(H-y0);f per=1/(.10f+v*1.05f);
  for(int x=0;x<W;x++){f xx=(x-W*.5f)*per;f n=fb(xx*.0016f+9,per*1.55f+4,70,5);f edge=.5f-.05f*v+.10f*ss(.42,.0,fabsf(x/(f)W-.52f));
   C w=cm(L.wat,L.wat2,ss(0,.9,v));f rip=vn(xx*.012f,per*46,71);w=cm(w,L.hi,ss(.72,.95,rip)*.5f*(1-v*.5f));w=cm(w,L.dk,ss(.35,.1,rip)*.16f);
   f isl=ss(edge-.004f,edge+.012f,n);f ph=xx*.16f+fb(xx*.02f,per*6,72,2)*4;f l=fabsf(ph-floorf(ph)-.5f)*2;
   f li=ss(edge+.12f,edge,n);C g=cm(L.dk,L.md,.25f+li*.5f);g=cm(g,L.hi,ss(.45,1,l)*li*.8f);g=cm(g,L.dk,(1-l)*.3f);
   C c=cm(w,g,isl);c=cm(c,L.dk,ss(.02,.0,fabsf(n-edge+.012f))*.35f);c=cm(c,L.haze,.25f*ss(.25,0,v));put(x,y,c,ss(y0-3,y0+3,y));}}}
static void reeds(Land L){int N=5200;for(int i=0;i<N;i++){f q=i/(f)N;f u=rn(i,1,90);f side=fabsf(u-.5f)*2;f base=H+30;
  f len=H*(.085f+.30f*powf(side,2.3f)+.09f*fb(u*9,1,91,3))*(1.18f-q*.6f)*(.7f+.5f*rn(i,2,90));
  f x=u*W,lean=(fb(u*4,3,92,2)-.42f)*150+(rn(i,3,90)-.5f)*70;f th=1.1f+2.1f*rn(i,4,90)*(.6f+q);
  f lit=rn(i,5,90);C c0=cm(L.dk,L.md,.1f+.3f*lit*(1-q)),c1=cm(L.md,L.hi,lit*.9f);
  int S=len/1.6f;for(int s=0;s<S;s++){f t=s/(f)S;f px=x+lean*t*t,py=base-len*t;disc(px,py,th*(1-t*.75f)*.6f+.35f,cm(c0,c1,ss(.35,1,t)),.95f);}
  if(rn(i,6,90)>.62f){f hl=len*.10f+8;for(int s=0;s<26;s++){f t=s/26.f;f px=x+lean+t*(lean*.16f+6),py=base-len-hl*t*.9f+hl*.25f;
    disc(px+(rn(i,s,93)-.5f)*(7*(1-t)+1.5f),py+(rn(i,s,94)-.5f)*5,1.3f+1.7f*rn(i,s,95)*(1-t*.6f),cm(cm(L.md,L.hi,.5f),L.tip,rn(i,s,96)),.92f);}}
 }}
int main(){B=calloc(4L*W*H,sizeof(f));
 Sky dawn={hx(0x6f7fb4),hx(0xc3a9b8),hx(0xffd2a6),hx(0xfff0dd),hx(0xd99a9c)},day={hx(0x2c62b8),hx(0x5d93d6),hx(0xc4dcec),hx(0xffffff),hx(0xa9c4e4)},
     dusk={hx(0x1d2350),hx(0x6b4a83),hx(0xff8a63),hx(0xffc49a),hx(0xb9587a)};
 Land ld={hx(0x23341f),hx(0x5f7431),hx(0xe0b757),hx(0xb9cfe0),hx(0xa9cbe6),hx(0x4d7fbe),hx(0xfff1c9)},
      lk={hx(0x1c1730),hx(0x4b2f4c),hx(0xf08a5a),hx(0xd0708a),hx(0xffa076),hx(0x5a3f7c),hx(0xffd9ae)};
 sky(dawn,100,"sky-dawn.raw");sky(day,100,"sky-day.raw");sky(dusk,100,"sky-dusk.raw");
 for(int v=0;v<2;v++){Land L=v?lk:ld;char n[40];const char*t=v?"dusk":"day";
  hill(0,L);sprintf(n,"far-%s.raw",t);save(n);
  hill(1,L);f tx[]={.70,.725,.745,.775,.80,.18,.20,.905,.93,.955},ts[]={74,92,66,86,60,54,42,70,96,58};
  {float*K=B;(void)K;}for(int i=0;i<10;i++)tree(tx[i]*W,ridge(1,tx[i]*W)+6,ts[i],L,i+3);
  marsh(L);sprintf(n,"near-%s.raw",t);save(n);
  reeds(L);sprintf(n,"reeds-%s.raw",t);save(n);}
 return 0;}
