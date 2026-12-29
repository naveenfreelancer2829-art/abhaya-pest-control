(function(){
  var WA='917411657400', PHONE='+91 74116 57400';
  function bind(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var g=function(n){var el=f.querySelector('[name='+n+']');return el?el.value.trim():''};
      if(!g('name')||!g('phone')){var ok=f.querySelector('.wa-ok');ok.style.display='block';ok.textContent='Please enter your name and phone number.';return}
      var msg='Hi Abhaya Pest Control, I would like a quote.\nName: '+g('name')+'\nPhone: '+g('phone')+'\nService: '+g('service')+'\nProperty: '+g('property')+'\nArea: '+g('area')+'\n'+g('message');
      var url='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
      var ok=f.querySelector('.wa-ok');ok.style.display='block';
      ok.innerHTML='Your request is ready. <a href="'+url+'" target="_blank" rel="noopener"><b>Open WhatsApp to send it</b></a>, or call '+PHONE+'.';
    });
  }
  document.querySelectorAll('form.wa-form').forEach(bind);
  // enquiry modal
  var tplForm=document.querySelector('form.wa-form');
  var m=document.createElement('div');m.className='ab-mdl';
  m.innerHTML='<div class="ab-mbox"><button class="x" aria-label="Close">&times;</button><div class="h4 mt-0 mb-2 ab-mt">Enquire now</div><p class="mb-3">Leave your phone number and we\'ll call you back with a free quote.</p><div class="ab-mf"></div></div>';
  document.body.appendChild(m);
  var formHTML='<form class="wa-form" novalidate><div class="row"><div class="col-sm-6 mb-3"><input name="name" class="form-control" placeholder="Your name" required></div><div class="col-sm-6 mb-3"><input name="phone" type="tel" class="form-control" placeholder="Phone number" required></div></div><input type="hidden" name="service"><div class="mb-3"><select name="property" class="form-control"><option>1 BHK</option><option>2 BHK</option><option>3 BHK</option><option>Villa / Independent house</option><option>Office / Commercial</option></select></div><div class="mb-3"><input name="area" class="form-control" placeholder="Area / locality"></div><div class="mb-3"><textarea name="message" class="form-control" rows="3" placeholder="Tell us about the pest problem"></textarea></div><button type="submit" class="theme-btn btn-style-two"><span class="btn-title">Send request on WhatsApp</span></button><div class="wa-ok"></div></form>';
  function close(){m.classList.remove('on');document.body.style.overflow=''}
  m.addEventListener('click',function(e){if(e.target===m||e.target.classList.contains('x'))close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-enq]');if(!b)return;e.preventDefault();
    var n=b.getAttribute('data-enq');m.querySelector('.ab-mt').textContent='Enquire: '+n;
    var box=m.querySelector('.ab-mf');box.innerHTML=formHTML;box.querySelector('[name=service]').value=n;bind(box.querySelector('form'));
    m.classList.add('on');document.body.style.overflow='hidden';setTimeout(function(){box.querySelector('[name=name]').focus()},50);
  });
})();
(function(){
  var WA='917411657400', TEL='+917411657400', PHONE='+91 74116 57400';
  var p=document.createElement('div');p.className='ab-pop';p.setAttribute('role','dialog');p.setAttribute('aria-label','Contact Abhaya Pest Control');
  p.innerHTML='<button class="ab-pop-x" aria-label="Close">&times;</button>'+
   '<div class="ab-pop-top"><img src="images/logo2.png" alt="Abhaya Pest Control"><div><b>Pest problem at home?</b><span>Talk to our expert now · Free quote</span></div></div>'+
   '<div class="ab-pop-btns"><a class="wa" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent('Hi Abhaya Pest Control, I need pest control service. Please share details.')+'"><i class="fab fa-whatsapp"></i> WhatsApp us</a>'+
   '<a class="call" href="tel:'+TEL+'"><i class="fa-solid fa-phone"></i> Call now</a></div>'+
   '<div class="ab-pop-num">'+PHONE+' · All days 8 am – 7 pm</div>';
  document.body.appendChild(p);
  var seen=false;try{seen=sessionStorage.getItem('abPop')==='1'}catch(e){}
  function show(){p.classList.add('on')}
  function hide(){p.classList.remove('on');try{sessionStorage.setItem('abPop','1')}catch(e){}}
  p.querySelector('.ab-pop-x').onclick=hide;
  p.querySelectorAll('.ab-pop-btns a').forEach(function(a){a.addEventListener('click',hide)});
  if(!seen) setTimeout(show,6000);
  document.querySelectorAll('.ab-float a').forEach(function(a){a.addEventListener('mouseenter',function(){})});
})();
(function(){
  var WA='917411657400';
  var btn=document.querySelector('.ab-float .wa');if(!btn)return;
  var box=document.createElement('div');box.className='ab-wa';box.setAttribute('role','dialog');box.setAttribute('aria-label','WhatsApp chat');
  var t=new Date();var hm=('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2);
  box.innerHTML='<div class="ab-wa-h"><div class="ab-wa-av"><img src="images/favicon.png" alt=""><i></i></div><div><b>Abhaya Pest Control</b><span>Typically replies within minutes</span></div><button class="ab-wa-x" aria-label="Close">&times;</button></div>'+
   '<div class="ab-wa-body"><div class="ab-wa-msg"><b>Abhaya Pest Control</b>Hi there 👋<br>Pest problem at home or office? Tell us the pest and your area — we\'ll send a free quote.<em>'+hm+'</em></div>'+
   '<div class="ab-wa-quick">'+['Cockroach','Termite','Bed bugs','Rats','Other'].map(function(q){return '<button>'+q+'</button>'}).join('')+'</div></div>'+
   '<form class="ab-wa-f"><input placeholder="Type your message…" aria-label="Message"><button type="submit" aria-label="Send"><i class="fas fa-paper-plane"></i></button></form>'+
   '<a class="ab-wa-go" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Start chat on WhatsApp</a>';
  document.body.appendChild(box);
  var inp=box.querySelector('input'),go=box.querySelector('.ab-wa-go');
  function link(){go.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Hi Abhaya Pest Control, '+(inp.value||'I need pest control service. Please share details.'))}
  link();inp.addEventListener('input',link);
  box.querySelectorAll('.ab-wa-quick button').forEach(function(b){b.onclick=function(){inp.value='I need '+b.textContent.toLowerCase()+' control. My area is ';link();inp.focus()}});
  box.querySelector('form').onsubmit=function(e){e.preventDefault();link();window.open(go.href,'_blank')};
  btn.addEventListener('click',function(e){e.preventDefault();box.classList.toggle('on');var p=document.querySelector('.ab-pop');if(p)p.classList.remove('on')});
  box.querySelector('.ab-wa-x').onclick=function(){box.classList.remove('on')};
})();
