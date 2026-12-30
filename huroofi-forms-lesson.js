/* Huroofi: «أشكال الحرف» — how a letter holds the next letter's hand and changes shape. */
(()=>{
 'use strict';
 if(typeof games!=='function'||typeof show!=='function')return;
 const host=typeof app!=='undefined'?app:document.getElementById('app');
 if(!host)return;
 const orig=games;
 games=function(...args){
   const result=orig.apply(this,args);
   try{
     if(!document.getElementById('formsAnimEntry')){
       const list=[...host.querySelectorAll('button.opt')];
       const anchor=list[list.length-1];
       if(anchor){
         const b=document.createElement('button');
         b.className='opt'; b.id='formsAnimEntry'; b.type='button';
         b.innerHTML='أشكال الحرف — شاهد كيف يمسك الحرف يد جاره';
         b.onclick=()=>{location.href='huroofi-forms-anim.html';};
         anchor.parentNode.insertBefore(b,anchor.nextSibling);
       }
     }
   }catch(e){}
   return result;
 };
})();
