// Feedback is independent of scoring, career saves, study scheduling and journal data.
'use strict';
const QuestionFeedback = (() => {
  const prefix = 'sommVoteV1.';
  const reasons = Object.freeze({
    incorrect:'Answer seems wrong', ambiguous:'Several answers fit', unclear:'Unclear wording',
    explanation:'Unhelpful explanation', choices:'Unrealistic choices', level:'Difficulty feels off',
    repeat:'Too repetitive', other:'Other'
  });
  const votes=new Map(), index=new Map();
  function identity(r) {
    // Sort a copy. Shuffling answers or changing mode never creates an extra vote.
    return JSON.stringify([r.edition,r.code,r.prompt,r.answer,[...r.options].sort(),r.why]);
  }
  for (const [k,raw] of Studio.records()) {
    try {
      const {proof,pending,...v}=JSON.parse(raw);
      if (prefix+v.id!==k || ![1,0,-1].includes(v.vote) || !Number.isSafeInteger(v.seq)) continue;
      if (v.vote) index.set(identity(v),v.id);
      votes.set(v.id,v);
    } catch {} // A damaged record must never stop a shift from loading.
  }
  function update(id,fields){
    const last = votes.get(id);
    const base = {id, seq:(last?.seq||0)+1, updated:new Date().toISOString()};
    // A retraction retains only the information needed to cancel an earlier export.
    const v = fields ? {...base,...fields} : {...base,vote:0};
    if(!Studio.putVote(v))return null;
    if(last?.vote)index.delete(identity(last));
    if(v.vote)index.set(identity(v),id);
    votes.set(id,v);return v;
  }
  let redraw=()=>{};
  document.addEventListener('sommSync',()=>redraw());
  function finish(){}
  function el(tag,cls,text) {
    const n=document.createElement(tag);
    n.className=cls;
    if (text!==undefined) n.textContent=text;
    return n;
  }
  function button(cls,label,action) {
    const b=el('button',cls,label);
    b.type='button';
    b.addEventListener('click',action);
    return b;
  }
  function thumb(n,act) {
    const b=button('qf-thumb '+(n>0?'qf-up':'qf-down'),'',()=>act(n));
    b.setAttribute('aria-label',n>0?'Helpful question':'Unhelpful question');
    b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 10h4v11H3zM7 11l4-5 1-4c2 0 3.5 1.5 3 4l-.7 3H19a2.3 2.3 0 0 1 2.3 2.8l-1.5 7.1a2.6 2.6 0 0 1-2.6 2.1H11l-4-1.5z"/></svg>';
    return b;
  }
  function mount(parent,item,mode,detail='') {
    if (!parent || !item) return;
    const info=Studio.snapshot(item);
    const key=identity(info);
    let id=index.get(key), current=votes.get(id), reason=current?.reason||'';
    const root=el('section','qf'), line=el('div','qf-line'), controls=el('div','qf-controls');
    const label=el('div','qf-label','Was this question helpful?');
    label.append(el('small','','Tap to send to BluVIII Studios · 18+'));
    const status=el('div','qf-status');
    status.setAttribute('role','status');
    root.setAttribute('aria-label','Optional question feedback');
    root.addEventListener('keydown',e=>e.stopPropagation());
    root.addEventListener('click',e=>e.stopPropagation());
    const up=thumb(1,rate), down=thumb(-1,rate);
    const extra=el('div','qf-extra'), list=el('div','qf-reasons');
    list.setAttribute('role','group');
    list.setAttribute('aria-label','Reason for your rating');
    const buttons=Object.entries(reasons).map(([code,text])=>{
      const b=button('qf-reason',text,()=>{
        reason=reason===code?'':code;
        if (reason!=='other') note.value='';
        save(-1);
        if (reason==='other') show(note);
      });
      list.append(b);return [code,b];
    });
    const note=el('textarea','qf-note');
    note.maxLength=300;note.rows=3;
    note.setAttribute('aria-label','Other reason, up to 300 characters');
    note.placeholder='What could we improve?';
    note.value=current?.note||'';
    const field=el('div','qf-field'), count=el('div','qf-count');
    const done=button('qf-done','Send note',()=>{save(-1,true);note.blur()});
    function counter(){count.textContent=note.value.length+' / 300';done.disabled=note.value===(current?.note||'')}
    note.addEventListener('input',counter);
    const foot=el('div','qf-foot');
    foot.append(count,done);
    field.append(note,foot,el('div','qf-hint','Please leave out personal details.'));
    extra.append(el('div','qf-caption','Tap a reason to share it (optional)'),list,field);
    controls.append(up,down);line.append(label,controls);root.append(line,extra,status);
    function show(node) {
      // Only scroll the nearby result pane after an explicit request for more controls.
      const pane=root.closest('.readingPane,.folioScroll,.menuBody,#glassNote');
      if (!pane) return;
      const a=pane.getBoundingClientRect(), b=node.getBoundingClientRect();
      if (b.bottom>a.bottom) pane.scrollTop+=Math.min(b.bottom-a.bottom+8,Math.max(0,b.top-a.top-6));
    }
    function paint() {
      const value=current?.vote||0;
      up.setAttribute('aria-pressed',String(value===1));
      down.setAttribute('aria-pressed',String(value===-1));
      down.setAttribute('aria-expanded',String(value===-1));
      extra.hidden=value!==-1;field.hidden=reason!=='other';
      buttons.forEach(([code,b])=>b.setAttribute('aria-pressed',String(reason===code)));
      counter();
      status.textContent=current?Studio.syncState(current)+(value?' · Tap again to undo':''):'';
    }
    redraw=()=>{if(root.isConnected)paint()};
    function save(value,explicit=false) {
      id??=Studio.id();
      const next=update(id,value?{...info,mode,detail:String(detail||'').slice(0,360),build:Studio.build,
        vote:value,reason,note:explicit&&reason==='other'?note.value.slice(0,300):''}:null);
      if(!next){status.textContent='Storage unavailable. Feedback was not sent.';return}
      current=next;paint();
    }
    function rate(n) {
      const value=current?.vote===n?0:n;
      reason='';note.value='';
      save(value);
      if (value===-1) show(list);
    }
    paint();
    parent.append(root);
  }
  function exportData() {
    finish();
    return {format:'sommulator-feedback/1',votes:Array.from(votes.values())};
  }
  function settings() {
    return '<button onclick="QuestionFeedback.open()">Question feedback<small>'+index.size+(index.size===1?' rating':' ratings')+'</small></button>';
  }
  function open() {
    finish();
    front('Question feedback','<div id="qf-history"></div>',()=>preferences(true),'','Settings');
    const view=document.getElementById('qf-history');
    const help=el('div','qf-copy','Each thumb sends the question, rating, mode, version, platform, time and a random rating ID to BluVIII Studios. Reasons are shared when tapped. Written comments require Send note. Offline changes sync when you reconnect. Your profile, scores and journal stay private.');
    const notice=el('div','qf-hint');notice.setAttribute('role','status');
    const send=button('qf-share','Share feedback file',async()=>{
      send.disabled=true;notice.textContent='';
      try {
        if(Studio.platform==='ios'){
          const sent=await Blu.shareFeedback(JSON.stringify(exportData()));
          notice.textContent=sent?'File shared.':'Sharing canceled.';
        }else{
          const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(exportData())],{type:'application/json'}));
          a.download='Sommulator-Feedback.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
        }
      } catch {notice.textContent='Couldn’t share the file. Your ratings are still here.'}
      finally {send.disabled=false}
    });
    send.disabled=votes.size===0;
    const tally=el('div','qf-tally');
    function total(){tally.textContent=index.size===0?'No ratings yet':index.size+' question'+(index.size===1?'':'s')+' rated'}
    total();
    const pending=el('div','qf-hint');redraw=()=>{pending.textContent=Studio.queued?Studio.queued+' changes waiting to sync. Reconnect before clearing local data.':'No pending changes.'};
    redraw();
    view.append(tally,help,pending,el('div','qf-hint','Remove a rating here to withdraw it from the studio inbox. Exported copies you shared separately cannot be recalled.'));
    const entries=[...votes.values()].filter(v=>v.vote).sort((a,b)=>b.updated.localeCompare(a.updated));
    let pos=0;
    const items=el('div','qf-items'),more=button('qf-more','Show more',page);
    view.append(items,more);
    function page() {
      for (const v of entries.slice(pos,pos+20)) {
        const row=el('div','qf-item');
        const remove=button('qf-remove','Remove',()=>{
          if(!update(v.id,null)){notice.textContent='Could not save this change.';return}
          row.remove();total();redraw();
          if(!items.children.length)page();
        });
        row.append(el('div','qf-caption',v.mode+' · '+(v.vote===1?'Helpful':reasons[v.reason]||'Unhelpful')),
          el('div','qf-copy',v.prompt));
        if (v.note) row.append(el('div','qf-comment',v.note));
        row.append(remove);items.append(row);
      }
      pos+=20;more.hidden=pos>=entries.length;
    }
    page();send.textContent='Export my feedback';view.append(send,notice);
  }
  return Object.freeze({mount,open,settings,exportData,reasons});
})();
