/* Lightbox JS (works across all category pages)
 - Expects window.galleryData to be defined (list of {src,alt,title})
*/
(function(){
  // state
  let currentIndex = 0;
  let data = window.galleryData || [];

  // DOM
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbThumbs = document.getElementById('lb-thumbs');

  // Open lightbox helper
  window.openLightbox = function(obj){
    // obj can be {index: n} when called from HTML
    const idx = (obj && typeof obj.index === 'number') ? obj.index : 0;
    data = window.galleryData || data;
    currentIndex = idx;
    showLightbox();
    populateThumbs();
    updateImage();
  }

  function showLightbox(){
    if(!lb) return;
    lb.style.display = 'flex';
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  window.closeLightbox = function(){
    if(!lb) return;
    lb.style.display = 'none';
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  window.nextImage = function(){
    if(!data || data.length===0) return;
    currentIndex = (currentIndex + 1) % data.length;
    updateImage();
  }

  window.prevImage = function(){
    if(!data || data.length===0) return;
    currentIndex = (currentIndex - 1 + data.length) % data.length;
    updateImage();
  }

  function updateImage(){
    if(!data || data.length===0) return;
    const item = data[currentIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt || '';
    lbCaption.textContent = item.title || '';
    highlightThumb(currentIndex);
  }

  function populateThumbs(){
    if(!lbThumbs || !data) return;
    lbThumbs.innerHTML = '';
    data.forEach((it, i) => {
      const img = document.createElement('img');
      img.src = it.src;
      img.alt = it.alt || '';
      img.addEventListener('click', ()=>{ currentIndex = i; updateImage(); });
      if(i===currentIndex) img.classList.add('active');
      lbThumbs.appendChild(img);
    });
  }

  function highlightThumb(idx){
    if(!lbThumbs) return;
    const imgs = lbThumbs.querySelectorAll('img');
    imgs.forEach((im,i)=> {
      im.classList.toggle('active', i===idx);
    });
    // try to scroll thumbnail into view
    const active = imgs[idx];
    if(active && active.scrollIntoView) active.scrollIntoView({behavior:'smooth', inline:'center'});
  }

  // keyboard navigation
  document.addEventListener('keydown', function(e){
    if(!lb || lb.style.display!=='flex') return;
    if(e.key === 'ArrowRight') nextImage();
    if(e.key === 'ArrowLeft') prevImage();
    if(e.key === 'Escape') closeLightbox();
  });

  // Close on background click
  if(lb){
    lb.addEventListener('click', function(e){
      if(e.target === lb) closeLightbox();
    });
  }

  // If page contains plain <img onclick="openLightbox({index:0})"> calls,
  // they will use window.openLightbox defined above.
})();