(function(){
  var doc=document,root=doc.documentElement;
  root.classList.remove('no-js');root.classList.add('js');

  /* Mobile drawer (documentElement overflow, never body) */
  var ham=doc.getElementById('hamburger'),drawer=doc.getElementById('mobDrawer'),ov=doc.getElementById('mobOverlay'),closeBtn=doc.getElementById('drawerClose');
  function openDrawer(){drawer.hidden=false;void drawer.offsetWidth;ov.classList.add('visible');ham.setAttribute('aria-expanded','true');root.style.overflow='hidden';closeBtn.focus();}
  function closeDrawer(){drawer.hidden=true;ov.classList.remove('visible');ham.setAttribute('aria-expanded','false');root.style.overflow='';ham.focus();}
  if(ham&&drawer){
    ham.addEventListener('click',function(){drawer.hidden?openDrawer():closeDrawer();});
    ov.addEventListener('click',closeDrawer);
    closeBtn.addEventListener('click',closeDrawer);
    doc.addEventListener('keydown',function(e){if(e.key==='Escape'&&!drawer.hidden)closeDrawer();});
    drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){root.style.overflow='';});});
    window.addEventListener('resize',function(){if(window.innerWidth>768&&!drawer.hidden){drawer.hidden=true;ov.classList.remove('visible');ham.setAttribute('aria-expanded','false');root.style.overflow='';}});
  }

  /* Tabs */
  doc.querySelectorAll('[data-tabs]').forEach(function(wrap){
    var btns=[].slice.call(wrap.querySelectorAll('[role="tab"]'));
    var panels=[].slice.call(wrap.querySelectorAll('[role="tabpanel"]'));
    function show(i,focus){
      btns.forEach(function(b,j){var on=i===j;b.classList.toggle('active',on);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;});
      panels.forEach(function(p,j){p.classList.toggle('active',i===j);});
      if(focus)btns[i].focus();
    }
    btns.forEach(function(b,i){
      b.addEventListener('click',function(){show(i,false);});
      b.addEventListener('keydown',function(e){
        var n=btns.length,k=e.key;
        if(k==='ArrowRight'){e.preventDefault();show((i+1)%n,true);}
        else if(k==='ArrowLeft'){e.preventDefault();show((i-1+n)%n,true);}
        else if(k==='Home'){e.preventDefault();show(0,true);}
        else if(k==='End'){e.preventDefault();show(n-1,true);}
      });
    });
    show(0,false);
  });

  /* FAQ accordion via max-height */
  doc.querySelectorAll('.faq-item').forEach(function(it){
    var q=it.querySelector('.faq-q'),a=it.querySelector('.faq-a');
    if(!q||!a)return;
    q.addEventListener('click',function(){
      var open=it.classList.toggle('open');
      q.setAttribute('aria-expanded',open?'true':'false');
      a.style.maxHeight=open?a.scrollHeight+'px':'0px';
    });
  });

  /* Floating call button hides near the footer / sticky bar */
  var fc=doc.querySelector('.float-call'),ft=doc.querySelector('.site-footer');
  if(fc&&ft&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){fc.classList.toggle('hide',e.isIntersecting);});}).observe(ft);
  }
})();
