const menu=document.querySelector('.menu');
const nav=document.querySelector('.nav');
if(menu){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))})}

const track=(name,details={})=>{
  window.dataLayer=window.dataLayer||[];
  window.dataLayer.push({event:name,...details});
};

document.addEventListener('click',event=>{
  const link=event.target.closest('[data-track]');
  if(!link)return;
  track(link.dataset.track,{label:link.dataset.label||link.textContent.trim(),href:link.href||''});
});

const calc=document.querySelector('[data-pricing-calculator]');
if(calc){
  const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
  const update=()=>{
    const income=Number(calc.querySelector('#income').value)||0;
    const weeks=Number(calc.querySelector('#weeks').value)||1;
    const hours=Number(calc.querySelector('#hours').value)||1;
    const utilization=Number(calc.querySelector('#utilization').value)||1;
    const overhead=Number(calc.querySelector('#overhead').value)||0;
    const rate=(income*(1+overhead/100))/(weeks*hours*(utilization/100));
    calc.querySelector('[data-rate]').textContent=money(Math.ceil(rate/5)*5)+'/hr';
    calc.querySelector('[data-project]').textContent=money(Math.ceil(rate*40/100)*100);
  };
  calc.addEventListener('input',update);
  update();
}

window.addEventListener('message',event=>{
  if(event.data?.type!=='hsFormCallback')return;
  if(event.data.eventName==='onFormSubmitted'){
    document.querySelectorAll('[data-after-submit]').forEach(el=>el.hidden=false);
    track('hubspot_form_submit',{offer:document.body.dataset.offer||'general'});
  }
});
