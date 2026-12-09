/* QA02 offline helper. Never fetch, login, submit or grant consent. */
(function(root){'use strict';
const categories=new Set(['school','score','exam','qualification','university','cost','schedule','confirm']);
function isTarget(c,l){return !!c&&!!l&&c.environment==='isolated-test'&&l.origin===c.origin&&l.pathname===c.qaPath;}
function shouldInitializeLiff(c,l){return isTarget(c,l)&&c.allowLineConnection===true;}
function shouldLoadUsage(c){return !!c&&c.allowLineConnection===true&&c.allowGasReadFromBrowser===true&&c.allowPost===true;}
function validateRelatedPayload(p){
  if(!p||p.version!==1||!Array.isArray(p.questions)||p.questions.length!==3)return false;
  const ids=new Set();
  for(const q of p.questions){
    if(!q||typeof q.id!=='string'||!/^rq_[A-Za-z0-9_-]{8,128}$/.test(q.id)||ids.has(q.id))return false;
    ids.add(q.id);
    if(typeof q.text!=='string'||!q.text.trim()||q.text.length>2000||!categories.has(q.category))return false;
    if(q.theme!=null&&typeof q.theme!=='string')return false;
    if(q.school!=null&&typeof q.school!=='string')return false;
  }
  return true;
}
function applyRelatedQuestion(q,d){
  // Disabled until a 03+06 approved contract: server must attest same logged-in LINE identity.
  if(!d||!d.config||d.config.relatedQuestionLookupEnabled!==true||
     d.serverVerified!==true||d.userVerified!==true)return false;
  if(!q||typeof q.text!=='string'||!q.text.trim()||q.text.length>2000||!categories.has(q.category))return false;
  const doc=d.document;
  if(!doc||typeof doc.getElementById!=='function')return false;
  const cat=doc.getElementById('category'),theme=doc.getElementById('theme'),manual=doc.getElementById('questionManual');
  if(!cat||!theme||!manual||!Array.from(cat.options||[]).some(o=>o.value===q.category))return false;
  if(typeof d.changeTheme!=='function'||typeof d.setQuestionMode!=='function'||
     typeof d.clearApprovedValidation_!=='function')return false;
  cat.value=q.category;d.changeTheme(true);
  if(typeof q.theme==='string'&&Array.from(theme.options||[]).some(o=>o.value===q.theme)){
    theme.value=q.theme;
    if(typeof d.renderQuestionOptions==='function')d.renderQuestionOptions();
  }
  d.setQuestionMode('manual',{skipFocus:true});
  manual.value=q.text.trim();d.clearApprovedValidation_();
  return true;
}
root.ROUTEQ_QA02=Object.freeze({isTarget,shouldInitializeLiff,shouldLoadUsage,validateRelatedPayload,applyRelatedQuestion});
})(typeof window!=='undefined'?window:globalThis);
