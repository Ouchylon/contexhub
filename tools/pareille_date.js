/* À pareille date : 2026 vs 2025, par jour, semaine ou mois. Données : data/ventes-jours.json ([date, ventes nettes, commandes]) */
(function(){
  var box=document.getElementById('pd'); if(!box) return;
  fetch('data/ventes-jours.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(J){
    if(!J||!J.length){box.innerHTML='<p class="gnote">Données quotidiennes indisponibles.</p>';return;}
    var by={}; J.forEach(function(r){by[r[0]]={v:r[1],n:r[2]};});
    var last=J[J.length-1][0], DAY=864e5;
    var MO=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
    var JS=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'];
    var iso=function(t){return new Date(t).toISOString().slice(0,10);}, P=function(s){return Date.parse(s+'T12:00:00Z');};
    var fd=function(s,y){var p=s.split('-');return (+p[2]===1?'1er':+p[2])+' '+MO[+p[1]-1]+(y?' '+p[0]:'');};
    var $=function(v){return Math.round(v).toLocaleString('fr-CA')+' $';};
    var val=function(s){return by[s]||{v:0,n:0};};
    var sumR=function(a,b){var v=0,n=0;for(var t=P(a);t<=P(b);t+=DAY){var x=val(iso(t));v+=x.v;n+=x.n;}return {v:v,n:n};};
    /* jour correspondant en 2025 : même date, ou même jour de la semaine (364 jours avant) */
    var twin=function(s,mode){return mode==='jsem'?iso(P(s)-364*DAY):('2025'+s.slice(4)==='2025-02-29'?'2025-02-28':'2025'+s.slice(4));};
    var st={g:'jour',m:'date',d:last};
    box.innerHTML='<div class="roi-h"><h4>À pareille date : 2026 vs 2025</h4><span class="k">Shopify · ventes nettes avant taxes · relevé '+fd(last,true)+'</span></div>'+
      '<div class="pd-bar"><label class="pd-d">Date <input type="date" id="pd-date" min="2026-01-01" max="'+last+'" value="'+last+'"></label>'+
      '<span class="pd-seg" id="pd-g"><button type="button" data-v="jour" class="on">Par jour</button><button type="button" data-v="semaine">Par semaine</button><button type="button" data-v="mois">Par mois</button></span>'+
      '<span class="pd-seg" id="pd-m"><button type="button" data-v="date" class="on">Même date en 2025</button><button type="button" data-v="jsem">Même jour de la semaine</button></span></div>'+
      '<div id="pd-v"></div><div id="pd-k" class="pd-k"></div><div class="ws-lg"><span><i class="a"></i>2026</span><span><i class="b"></i>2025</span><span class="pd-hint">Cliquez sur une colonne pour choisir sa date.</span></div><div id="pd-c" class="pd-c"></div>'+
      '<p class="gnote">« Même date » compare au même jour du calendrier en 2025 (ex. 30 nov. 2026 et 30 nov. 2025). « Même jour de la semaine » compare au jour équivalent 364 jours plus tôt (ex. Cyber lundi 2026 et Cyber lundi 2025, à un jour près). Remboursements déduits le jour où ils sont faits.</p>';
    function periode(s,full){ // bornes de la période qui contient s (jusqu'à s, ou complète si full)
      if(st.g==='jour') return [s,s];
      var a,e;
      if(st.g==='semaine'){var t=P(s),wd=(new Date(t).getUTCDay()+6)%7;a=iso(t-wd*DAY);e=iso(P(a)+6*DAY);}
      else{a=s.slice(0,8)+'01';var x=new Date(P(a));x.setUTCMonth(x.getUTCMonth()+1);e=iso(x.getTime()-DAY);}
      if(!full)e=s; if(e>last)e=last; return [a,e];
    }
    function cmp(a,b){ // même bornes en 2025
      return [twin(a,st.m),twin(b,st.m)];
    }
    function draw(){
      var s=st.d, ytdA=sumR('2026-01-01',s), b0=st.m==='jsem'?iso(P('2026-01-01')-364*DAY):'2025-01-01', ytdB=sumR(b0,twin(s,st.m));
      var dv=ytdA.v-ytdB.v, pc=ytdB.v?Math.round(1000*dv/ytdB.v)/10:0, up=dv>=0;
      document.getElementById('pd-v').innerHTML='<div class="pd-verdict '+(up?'up':'dn')+'"><span class="k">Cumul du 1er janvier au '+fd(s)+'</span><b>'+(up?'En avance de ':'En retard de ')+$(Math.abs(dv))+'</b><span>'+(up?'+':'−')+Math.abs(pc).toLocaleString('fr-CA')+' % vs 2025 à pareille date · 2026 : '+$(ytdA.v)+' · 2025 : '+$(ytdB.v)+'</span></div>';
      var pr=periode(s), pb=cmp(pr[0],pr[1]), A=sumR(pr[0],pr[1]), B=sumR(pb[0],pb[1]), d2=A.v-B.v;
      var lab=st.g==='jour'?(JS[new Date(P(s)).getUTCDay()]+' '+fd(s)):(fd(pr[0])+' au '+fd(pr[1])+' 2026');
      var labB=st.g==='jour'?(JS[new Date(P(pb[0])).getUTCDay()]+' '+fd(pb[0],true)):(fd(pb[0])+' au '+fd(pb[1],true));
      document.getElementById('pd-k').innerHTML='<div><span class="k">'+lab+'</span><b>'+$(A.v)+'</b><span>'+A.n+' commande'+(A.n>1?'s':'')+'</span></div>'+
        '<div><span class="k">2025 · '+labB+'</span><b>'+$(B.v)+'</b><span>'+B.n+' commande'+(B.n>1?'s':'')+'</span></div>'+
        '<div><span class="k">Écart sur la période</span><b class="'+(d2>=0?'up':'dn')+'">'+(d2>=0?'+':'−')+$(Math.abs(d2))+'</b><span>'+(B.v?((d2>=0?'+':'−')+Math.abs(Math.round(100*d2/B.v))+' %'):'—')+'</span></div>';
      /* colonnes : 14 jours, 12 semaines ou les mois de l'année jusqu'à la date */
      var cols=[];
      if(st.g==='jour'){for(var i=13;i>=0;i--){var x=iso(P(s)-i*DAY);if(x<'2026-01-01')continue;cols.push({k:x,lab:(+x.slice(8))+'',sub:JS[new Date(P(x)).getUTCDay()].slice(0,1).toUpperCase(),r:[x,x]});}}
      else if(st.g==='semaine'){var a0=periode(s)[0];for(var i=11;i>=0;i--){var a=iso(P(a0)-7*i*DAY);if(a<'2025-12-29')continue;var e=iso(P(a)+6*DAY);if(e>s)e=s;cols.push({k:e,lab:fd(a).replace(/ \S+$/,''),sub:MO[+a.slice(5,7)-1].replace('.',''),r:[a,e]});}}
      else{for(var m=1;m<=+s.slice(5,7);m++){var a=s.slice(0,5)+(m<10?'0':'')+m+'-01',pp=periode(a,true);if(m===+s.slice(5,7))pp=[a,s];cols.push({k:pp[1],lab:MO[m-1].replace('.',''),sub:'',r:pp});}}
      cols.forEach(function(c){c.a=sumR(c.r[0],c.r[1]).v;var q=cmp(c.r[0],c.r[1]);c.b=sumR(q[0],q[1]).v;});
      var W=980,H=250,L=56,R=8,T=12,Bm=36,mx=1,mn=0;cols.forEach(function(c){mx=Math.max(mx,c.a,c.b);mn=Math.min(mn,c.a,c.b);});
      var stp=[1000,2000,5000,10000,20000,50000,100000].find(function(x){return (mx-mn)/x<=6;})||200000;mx=Math.ceil(mx/stp)*stp;mn=mn<0?-Math.ceil(-mn/stp)*stp:0;
      var Y=function(v){return T+(mx-v)*(H-T-Bm)/(mx-mn);},cw=(W-L-R)/cols.length,bw=Math.min(26,cw*0.36);
      var g='';for(var v=mn;v<=mx;v+=stp){g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" class="gr'+(v===0?' z':'')+'"/><text x="'+(L-8)+'" y="'+(Y(v)+4)+'" class="ax" text-anchor="end">'+(v/1000)+' k$</text>';}
      cols.forEach(function(c,i){var cx=L+cw*i+cw/2,on=(c.r[0]<=s&&s<=c.r[1]);
        var rb=function(v,x,cl){var y1=Y(Math.max(v,0)),y2=Y(Math.min(v,0));return '<rect x="'+x+'" y="'+y1+'" width="'+bw+'" height="'+Math.max(1,y2-y1)+'" rx="2" class="'+cl+'"/>';};
        g+='<g class="pd-col'+(on?' on':'')+'" data-k="'+c.k+'" data-tip="'+(st.g==='jour'?fd(c.r[0],true):fd(c.r[0])+' au '+fd(c.r[1],true))+'|'+$(c.a)+'|'+$(c.b)+'"><rect x="'+(L+cw*i)+'" y="'+T+'" width="'+cw+'" height="'+(H-T-Bm)+'" class="hit"/>'+rb(c.b,cx-bw-1,'bb')+rb(c.a,cx+1,'ba')+
          '<text x="'+cx+'" y="'+(H-20)+'" class="ax" text-anchor="middle">'+c.lab+'</text>'+(c.sub?'<text x="'+cx+'" y="'+(H-6)+'" class="ax sm" text-anchor="middle">'+c.sub+'</text>':'')+'</g>';});
      var c=document.getElementById('pd-c');c.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" class="pd-s">'+g+'</svg><div class="ws-tt" style="display:none"></div>';
      var tt=c.querySelector('.ws-tt'),sv=c.querySelector('svg');
      sv.querySelectorAll('.pd-col').forEach(function(el){
        el.addEventListener('mousemove',function(e){var p=el.dataset.tip.split('|'),r=sv.getBoundingClientRect();tt.innerHTML='<b>'+p[0]+'</b><span><i class="a"></i>2026 : '+p[1]+'</span><span><i class="b"></i>2025 : '+p[2]+'</span>';tt.style.display='';tt.style.left=Math.min(Math.max(e.clientX-r.left-90,0),r.width-190)+'px';});
        el.addEventListener('mouseleave',function(){tt.style.display='none';});
        el.addEventListener('click',function(){st.d=el.dataset.k;document.getElementById('pd-date').value=st.d;draw();});});
    }
    function seg(id,key){var el=document.getElementById(id);el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;el.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);});st[key]=b.dataset.v;draw();});}
    seg('pd-g','g');seg('pd-m','m');
    document.getElementById('pd-date').addEventListener('change',function(e){var v=e.target.value;if(!v)return;st.d=v>last?last:(v<'2026-01-01'?'2026-01-01':v);draw();});
    draw();
  }).catch(function(){box.innerHTML='<p class="gnote">Données quotidiennes indisponibles.</p>';});
})();
