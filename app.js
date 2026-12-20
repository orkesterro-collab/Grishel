const menu=document.querySelector('#menu'),nav=document.querySelector('nav');
function toggle(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
 menu.textContent=open?'×':'☰';
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const form=document.querySelector('form');
if(form){
 const {product,variant,size,city,note}=form.elements;
 const item=new URLSearchParams(location.search).get('item');
 if([...product.options].some(o=>o.value===item))product.value=item;
 const hints={
 bath:'Покажите тумбу и пришлите модель раковины, если уже выбрали её.',
 basin:'Покажите место для чаши, смесителя и слива.',
 table:'Снимите подстолье сбоку и сверху. Для круга укажите диаметр.',
 dresser:'Снимите комод спереди и сверху, захватите стену за ним.',
 other:'Подойдёт фотография или эскиз от руки.'
 };
 function update(){
 const option=product.selectedOptions[0];
 variant.replaceChildren(new Option('Обсудить с мастером',''),...option.dataset.choices.split('|').map(v=>new Option(v,v)));
 document.querySelector('#hint').textContent=hints[product.value];
 document.querySelector('.quote img').src='img/'+(product.value==='other'?'hero':product.value)+'.webp';
 document.querySelector('.quote img').alt=option.text;
 }
 product.onchange=update;update();
 function message(){
 return ['Алексей, здравствуйте! Прошу рассчитать стоимость.',product.selectedOptions[0].text,variant.value,size.value.trim()&&'Размеры, мм: '+size.value.trim(),city.value.trim()&&'Город: '+city.value.trim(),note.value.trim()].filter(Boolean).join('\n');
 }
 form.onsubmit=e=>{e.preventDefault();location.href='https://wa.me/375333479012?text='+encodeURIComponent(message())};
 const output=document.querySelector('output');
 form.oninput=()=>output.textContent='';
 document.querySelector('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(message());output.textContent='Текст скопирован'}
 catch{output.textContent=message()}
 };
}
