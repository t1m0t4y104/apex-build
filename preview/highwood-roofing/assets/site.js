(function(){
  var art=document.getElementById('roofArt'), list=document.getElementById('layers');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function build(){
    art.classList.add('built');
    var seen={};
    art.querySelectorAll('.ly').forEach(function(g){
      var l=g.getAttribute('data-l'); if(seen[l]) return; seen[l]=1;
      var d=reduce?0:parseFloat(g.style.transitionDelay)*1000;
      setTimeout(function(){var li=list.querySelector('[data-l="'+l+'"]'); if(li) li.classList.add('on');},d);
    });
  }
  if(reduce||!('IntersectionObserver' in window)){build();}
  else{var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){build();io.disconnect();}},{threshold:.35});io.observe(art);}
  var f=document.getElementById('qform');
  f.addEventListener('submit',function(e){e.preventDefault();var d=document.getElementById('fdone');d.style.display='block';d.textContent='Mockup only: on your real site, this would land in your inbox.';});
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
