from pathlib import Path
import json
import numpy as np
from PIL import Image
from manim import *

ROOT=Path(__file__).resolve().parent
ASSETS=ROOT/'assets'
SPECS={x['class']:x for x in json.loads((ROOT/'scenes.json').read_text(encoding='utf8'))}
config.background_color='#101820'
config.frame_width=16
config.frame_height=9
INK='#F1F4F5'; MUTED='#9EADB6'; DIM='#33434E'; TEAL='#47B8AE'; CORAL='#E57D67'
FONT='Segoe UI'

def text(s,size=30,color=INK,width=None,weight=NORMAL):
    t=Text(s,font=FONT,font_size=size,color=color,weight=weight,disable_ligatures=False)
    if width and t.width>width:t.scale_to_fit_width(width)
    return t

def words(s,size=30,color=INK,width=13):
    return text(s,size,color,width)

def event_icon(kind):
    color=MUTED
    if kind==0:
        road=VGroup(Line([-.7,-.45,0],[-.18,.5,0],color=color),Line([.7,-.45,0],[.18,.5,0],color=color))
        for x in [-.82,.82]:
            road.add(Line([x,-.3,0],[x,.5,0],color=color),Arc(radius=.33,start_angle=0,angle=PI,color=color).move_to([x,.48,0]))
        road.add(DashedLine([0,-.4,0],[0,.45,0],dash_length=.12,color=TEAL))
        return road
    if kind==1:
        g=VGroup(Rectangle(width=1.15,height=.62,color=color).move_to([0,-.15,0]))
        for x in [-.4,.4]:
            g.add(Rectangle(width=.22,height=.65,color=color).move_to([x,.32,0]),Polygon([x-.18,.65,0],[x,.98,0],[x+.18,.65,0],color=color,fill_opacity=0))
        return g.scale(.8)
    return VGroup(Polygon([-.85,-.4,0],[-.7,.5,0],[.55,.5,0],[.9,-.4,0],color=color,fill_opacity=0),Line([-.05,-.4,0],[-.05,.5,0],color=color),Line([-.8,-.16,0],[.8,-.16,0],color=TEAL))

def event_unit(i,label):
    return VGroup(event_icon(i),text(label,27,width=3.7).move_to([0,-1.08,0]))

class MPVScene(Scene):
    def setup(self):
        self.spec=SPECS[type(self).__name__]
        self.checks=[]
    def chrome(self,title,kicker=None):
        top=text(f"REPLY 404   /   MMM 2027",18,MUTED).move_to([-5.7,3.88,0])
        page=text(f"{int(self.spec['id']):02d} / 08",18,MUTED).move_to([6.65,3.88,0])
        rule=Line([-7.25,3.48,0],[7.25,3.48,0],stroke_color=DIM,stroke_width=1)
        heading=text(title,44,width=14.4,weight=SEMIBOLD).move_to([0,2.87,0])
        self.add(top,page,rule)
        self.play(FadeIn(heading,shift=.12*UP),run_time=.55)
        if kicker:self.add(text(kicker,21,MUTED,width=14).move_to([0,2.22,0]))
    def source(self,s):
        self.add(text(s,17,MUTED,width=14.3).move_to([0,-3.05,0]))
    def until(self,t):
        if self.time<t:self.wait(t-self.time)
    def checkpoint(self,name):
        ts=[];seen=set()
        for root in self.mobjects:
            for m in root.get_family():
                if isinstance(m,Text) and id(m) not in seen:
                    seen.add(id(m));a=m.get_left()[0];b=m.get_right()[0];c=m.get_bottom()[1];d=m.get_top()[1]
                    ts.append({'text':m.text,'bounds':[float(a),float(c),float(b),float(d)],'inside':bool(a>=-7.8 and b<=7.8 and c>=-4.3 and d<=4.3)})
        self.checks.append({'frame':name,'text':ts})
    def finish(self):
        self.checkpoint('final')
        remaining=self.spec['duration']-self.time
        if remaining<-.06:raise RuntimeError(f'{type(self).__name__} exceeds duration: {self.time}')
        if remaining>0:self.wait(remaining)
        out=ROOT/'output/layout';out.mkdir(parents=True,exist_ok=True)
        (out/f'{self.spec["id"]}.json').write_text(json.dumps(self.checks,indent=2),encoding='utf8')

class Opening(MPVScene):
    def construct(self):
        logo=ImageMobject(str(ASSETS/'logo.png')).set_height(1.9).move_to([-5.8,.95,0])
        brand=text('Reply 404',64,weight=SEMIBOLD).move_to([.4,1.75,0])
        title=Text('Interactive video retrieval\nwith multi-event temporal alignment',font=FONT,font_size=35,color=INK,line_spacing=1.3)
        title.move_to([.7,.4,0]);title.scale_to_fit_width(min(10.9,title.width))
        author=text('Nam-Khanh Le',28).move_to([0,-1.17,0])
        affiliation=text('University of Science, VNU-HCM',23,MUTED).move_to([0,-1.7,0])
        venue=text('MMM 2027  ·  VIDEO BROWSER SHOWDOWN  ·  PAPER 874',20,TEAL).move_to([0,-2.55,0])
        self.play(FadeIn(logo),FadeIn(brand,shift=.15*UP),run_time=.7)
        self.play(FadeIn(title),FadeIn(author),FadeIn(affiliation),FadeIn(venue),run_time=.7)
        self.finish()

class Task(MPVScene):
    def construct(self):
        self.chrome('Find a sequence, not just a frame','Interactive video retrieval under time pressure')
        labels=['Find candidates','Verify events','Mark an interval','Submit']
        xs=[-5.4,-1.8,1.8,5.4]
        steps=[]
        for i,(lab,x) in enumerate(zip(labels,xs)):
            n=text(str(i+1),65,TEAL).move_to([x,.75,0]);t=text(lab,26,width=3.2).move_to([x,-.25,0])
            steps.append(VGroup(n,t))
        for i,g in enumerate(steps):
            self.play(FadeIn(g,shift=.2*UP),run_time=.6)
            if i<3:self.play(GrowArrow(Arrow([xs[i]+.8,.65,0],[xs[i+1]-.8,.65,0],buff=0,color=DIM)),run_time=.35)
        band=Line([-5.7,-1.55,0],[5.7,-1.55,0],color=DIM)
        selected=Line([-2.7,-1.55,0],[2.4,-1.55,0],color=TEAL,stroke_width=8)
        l=text('L',24,TEAL).move_to([-2.7,-2.1,0]);r=text('R',24,TEAL).move_to([2.4,-2.1,0])
        self.play(Create(band),Create(selected),FadeIn(l),FadeIn(r),run_time=1)
        self.source('One multi-event search example · not every VBS task has the same format')
        self.finish()

class Candidates(MPVScene):
    def construct(self):
        self.chrome('Three clues. One video.','A conceptual example from the paper')
        units=[]
        for i,(x,label) in enumerate(zip([-4.8,0,4.8],['Palm-lined boulevard','Church spires','Car window'])):
            g=event_unit(i,label).move_to([x,.9,0]);units.append(g)
        self.play(LaggedStart(*[FadeIn(g,shift=.15*UP) for g in units],lag_ratio=.2),run_time=1.6)
        candidates=[]
        for x,vid in zip([-4.8,0,4.8],['Video A','Video B','Video C']):
            line=Line([x-1.3,-1.4,0],[x+1.3,-1.4,0],color=DIM)
            dot=Dot([x,-1.4,0],radius=.1,color=CORAL)
            label=text(vid,26,CORAL).move_to([x,-1.98,0]);candidates.append(VGroup(line,dot,label))
        self.play(LaggedStart(*[FadeIn(c) for c in candidates],lag_ratio=.2),run_time=1.3)
        self.wait(1)
        cross=text('Separate matches can break the sequence',29,CORAL,width=13).move_to([0,-2.63,0])
        self.play(FadeIn(cross),run_time=.6)
        self.source('Illustrative candidates · not benchmark outputs')
        self.finish()

class Channels(MPVScene):
    def construct(self):
        self.chrome('Search the content','Four channels, connected by a shared frame identifier')
        ys=[1.25,.27,-.71,-1.69]
        rows=[]
        for y,lab,back in zip(ys,['Visual images','On-screen text','Spoken words','Object counts'],['FAISS','Elasticsearch','Elasticsearch / BM25','SQLite']):
            a=text(lab,31,width=4.1).move_to([-4.7,y,0])
            b=text(back,26,TEAL,width=3.2).move_to([.3,y,0])
            line=Arrow([-2.3,y,0],[-1.55,y,0],buff=.05,color=DIM,stroke_width=2)
            rows.append(VGroup(a,line,b))
        self.play(LaggedStart(*[FadeIn(g,shift=.12*RIGHT) for g in rows],lag_ratio=.25),run_time=2.2)
        spine=Line([3,1.5,0],[3,-1.95,0],color=TEAL,stroke_width=2)
        links=VGroup(*[Line([2.2,y,0],[3,y,0],color=TEAL,stroke_width=2) for y in ys])
        join=text('frame_uid',31,TEAL).move_to([5.05,.1,0])
        caption=text('One identity\nacross channels',22,MUTED).move_to([5.05,-.8,0])
        self.play(Create(spine),Create(links),FadeIn(join),FadeIn(caption),run_time=1.5)
        self.source('Accepted paper · Table 1 and Fig. 1 · visual models operate on sampled keyframes')
        self.finish()

class Alignment(MPVScene):
    def construct(self):
        self.chrome('GEMTRA links the evidence','For this query: boulevard BEFORE spires BEFORE window')
        legend=text('1  Boulevard         2  Spires         3  Window',25,MUTED,width=13).move_to([0,1.6,0])
        self.add(legend)
        left=-4.9;right=5.9
        row_y=[.57,-.85]
        rows=[];dots=[]
        times=[[44,26,10],[12,28,48]]
        for i,(y,tt) in enumerate(zip(row_y,times)):
            lab=text(['Video B','Video A'][i],24,MUTED).move_to([-6.25,y,0])
            axis=Line([left,y,0],[right,y,0],color=DIM,stroke_width=2)
            ds=VGroup()
            for j,t in enumerate(tt):
                x=left+(right-left)*t/60
                dot=Circle(radius=.19,color=MUTED,fill_color='#101820',fill_opacity=1,stroke_width=2).move_to([x,y,0])
                num=text(str(j+1),20).move_to([x,y,0]);timestamp=text(f'{t}s',18,MUTED).move_to([x,y-.43,0])
                ds.add(VGroup(dot,num,timestamp))
            rows.append(VGroup(lab,axis,ds));dots.append(ds)
        self.play(FadeIn(rows[0]),run_time=.8);self.until(6.5)
        bad=VGroup(*[Arrow(dots[0][j][0].get_center(),dots[0][j+1][0].get_center(),buff=.24,color=CORAL,stroke_width=3) for j in [0,1]])
        self.play(Create(bad),run_time=1)
        rejected=text('Wrong order',25,CORAL).move_to([5.05,1.12,0])
        self.until(9.5)
        self.play(FadeIn(rejected),*[d[0].animate.set_stroke(CORAL) for d in dots[0]],run_time=.6)
        self.until(11.6);self.play(rows[0].animate.set_opacity(.4),bad.animate.set_opacity(.4),rejected.animate.set_opacity(.5),FadeIn(rows[1]),run_time=.8)
        good=VGroup(*[Arrow(dots[1][j][0].get_center(),dots[1][j+1][0].get_center(),buff=.24,color=TEAL,stroke_width=4) for j in [0,1]])
        self.play(Create(good),*[d[0].animate.set_stroke(TEAL) for d in dots[1]],run_time=1.3)
        valid=text('Same video · valid order · rank jointly',29,TEAL,width=13).move_to([0,-1.95,0])
        self.play(FadeIn(valid),run_time=.7)
        self.checkpoint('ordered-example')
        self.until(16.5)
        extra=text('Other queries: overlap · near · optional events',24,MUTED,width=13).move_to([0,-2.55,0])
        self.play(FadeIn(extra),run_time=.8)
        self.source('Schematic times · ordered example uses BEFORE only · general relations: paper §3')
        self.finish()

class Inspection(MPVScene):
    def construct(self):
        self.chrome('Verify. Mark. Submit.')
        image=ImageMobject(str(ASSETS/'inspector_full.jpg')).set_height(4.75).move_to([-.5,-.3,0])
        if image.width>13.6:image.scale_to_fit_width(13.6)
        evidence=text('Interface from the accepted paper · Fig. 3',19,MUTED).move_to([0,2.3,0])
        self.play(FadeIn(image),FadeIn(evidence),run_time=.8)
        # Coordinates relative to the unaltered full screenshot: timeline and L/R panel.
        box=Rectangle(width=image.width*.69,height=image.height*.105,color=TEAL,stroke_width=3).move_to(image.get_center()+np.array([-image.width*.12,-image.height*.28,0]))
        label=text('Check events, then mark L / R',25,TEAL,width=12).move_to([0,-3.05,0])
        self.play(Create(box),FadeIn(label),run_time=.8)
        self.wait(6.7)
        self.checkpoint('actual-interface')
        self.play(FadeOut(image),FadeOut(evidence),FadeOut(box),FadeOut(label),run_time=.7)
        caption=text('DRES submission logic',25,MUTED).move_to([0,1.95,0])
        self.play(FadeIn(caption),run_time=.4)
        xs=[-4.8,0,4.8];nodes=VGroup()
        for x,lab in zip(xs,['Preview','Confirm','Send once']):
            dot=Circle(radius=.12,color=TEAL,fill_color=TEAL,fill_opacity=1).move_to([x,.55,0])
            nodes.add(VGroup(dot,text(lab,32).move_to([x,-.1,0])))
        links=VGroup(Arrow([-4.4,.55,0],[-.4,.55,0],buff=0,color=DIM),Arrow([.4,.55,0],[4.4,.55,0],buff=0,color=DIM))
        self.play(LaggedStart(*[FadeIn(n) for n in nodes],lag_ratio=.3),Create(links),run_time=1.7)
        self.wait(1)
        warn=text('Outcome uncertain?',32,CORAL).move_to([0,-1.18,0])
        state=text('Resend blocked → check DRES',31,CORAL,width=13).move_to([0,-1.98,0])
        self.play(FadeIn(warn),run_time=.5);self.play(FadeIn(state),run_time=.6)
        self.source('Schematic status flow · block resubmission only when the outcome is uncertain')
        self.finish()

class Results(MPVScene):
    def construct(self):
        self.chrome('Measured offline','36 author-written multi-event queries · 100 V3C1 videos')
        base=-1.72;scale=3.62/36
        self.add(Line([-5.6,base,0],[5.6,base,0],color=DIM,stroke_width=2))
        bars=[];nums=[]
        for x,value,label,color in [(-2.8,26,'GEMTRA',TEAL),(2.8,12,'Independent matching',MUTED)]:
            bar=Rectangle(width=1.85,height=value*scale,stroke_width=0,fill_color=color,fill_opacity=1).move_to([x,base+value*scale/2,0])
            number=text(str(value),62,color,weight=SEMIBOLD).move_to([x,base+value*scale+.48,0])
            lab=text(label,28,width=4.6).move_to([x,base-.35,0])
            bars.append(bar);nums.append(number);self.add(lab)
        self.play(*[GrowFromEdge(b,DOWN) for b in bars],run_time=1.8)
        self.play(*[FadeIn(n) for n in nums],run_time=.6)
        detail=text('Solved queries out of 36 · identical candidate pools',23,MUTED,width=13).move_to([0,-2.65,0])
        self.add(detail)
        self.source('Table 2 · beam 64 · correct top video, event times ±2s, valid relations, optional handling')
        self.finish()

class Closing(MPVScene):
    def construct(self):
        self.add(text('REPLY 404  /  VBS 2027',20,TEAL).move_to([0,2.7,0]))
        main=text('Search → align → verify',52,width=14,weight=SEMIBOLD).move_to([0,1.2,0])
        self.play(FadeIn(main,shift=.15*UP),run_time=.7)
        author=text('Nam-Khanh Le',29).move_to([0,-.1,0])
        aff=text('University of Science, VNU-HCM',24,MUTED).move_to([0,-.75,0])
        paper=text('MMM 2027 · Paper 874',25,MUTED).move_to([0,-1.55,0])
        line=Line([-2,-2.25,0],[2,-2.25,0],color=TEAL,stroke_width=3)
        self.play(FadeIn(author),FadeIn(aff),FadeIn(paper),Create(line),run_time=.7)
        self.finish()
