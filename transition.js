'use strict';

const first = document.getElementById('first-page');
const second = document.getElementById('second-page');
const status = document.querySelector('.status');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const selectedVariant = new URLSearchParams(location.search).get('transition');
const variant = ['horizon', 'sunrise'].includes(selectedVariant) ? selectedVariant : 'orbit';
const timings = {
  orbit: { reveal: 3850, fade: 550, cards: 550 },
  sunrise: { reveal: 2850, fade: 1600, cards: 0 },
  horizon: { reveal: 2600, fade: 1200, cards: 0 }
};
const timing = timings[variant];
document.body.dataset.transition = variant;
document.body.style.setProperty('--gallery-fade', timing.fade + 'ms');
let secondReady = false;
let stage = 'first';
let revealTimer;
let finishTimer;
let cardsTimer;
let galleryRequested = false;
function loadGallery() {
  if (galleryRequested) return;
  galleryRequested = true;
  second.src = second.dataset.src;
}

function tellFirst(type) {
  first.contentWindow.postMessage({ type, variant }, location.origin);
}

function showGallery() {
  const directGallery=!first.getAttribute('src');
  stage = 'transition';
  document.body.classList.toggle('departing', !directGallery);
  status.hidden = true;
  first.inert = true;
  tellFirst('meridiam:depart');
  second.contentWindow.postMessage({ type: 'meridiam:prepare' }, location.origin);
  document.body.classList.toggle('reduced', reducedMotion.matches);

  revealTimer = setTimeout(() => {
    document.body.classList.add('revealing');
    cardsTimer = setTimeout(() => {
      second.contentWindow.postMessage({ type: 'meridiam:arrive' }, location.origin);
    }, reducedMotion.matches ? 0 : timing.cards);
    finishTimer = setTimeout(() => {
      document.body.classList.add('gallery');
      document.body.classList.remove('revealing');
      first.setAttribute('aria-hidden', 'true');
      second.removeAttribute('aria-hidden');
      second.inert = false;
      tellFirst('meridiam:pause');
      stage = 'second';
      if (location.hash !== '#directions') {
        history.pushState({fromEarth:true}, '', '#directions');
      }
      second.contentWindow.focus();
    }, reducedMotion.matches ? 200 : timing.fade + 50);
  }, reducedMotion.matches || directGallery ? 0 : timing.reveal);
}

function showFirst() {
  if(!first.getAttribute('src'))first.src=first.dataset.src;
  second.contentWindow.postMessage({ type: 'meridiam:leave' }, location.origin);
  clearTimeout(revealTimer);
  clearTimeout(finishTimer);
  clearTimeout(cardsTimer);
  stage = 'first';
  status.hidden = true;
  second.inert = true;
  second.setAttribute('aria-hidden', 'true');
  first.inert = false;
  first.removeAttribute('aria-hidden');
  document.body.classList.remove('gallery', 'revealing', 'departing');
  tellFirst('meridiam:reset');
}

function markGalleryReady(){
  secondReady=true;
  if(stage==='waiting' || (location.hash==='#directions' && stage==='first'))showGallery();
}
second.addEventListener('load',()=>{
  const doc = second.contentDocument;
  doc?.querySelector('.home-link')?.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (history.state?.fromEarth) {
      history.back();
    } else {
      // A direct gallery link has no home entry to return to.
      history.replaceState(null, '', location.pathname + location.search);
      showFirst();
    }
  });
  if(doc?.body?.dataset.galleryReady==='true')markGalleryReady();
});

window.addEventListener('message', event => {
  if(event.origin!==location.origin)return;
  if(event.source===second.contentWindow){
    if(event.data?.type==='meridiam:gallery-ready')markGalleryReady();
    return;
  }
  if(event.source!==first.contentWindow)return;
  // Let the first complete Earth frame take priority, then use the typing time.
  if (event.data?.type === 'meridiam:earth-ready' || event.data?.type === 'meridiam:intro-complete') {
    if (galleryRequested) return;
    if ('requestIdleCallback' in window) requestIdleCallback(loadGallery,{timeout:1500});
    else setTimeout(loadGallery,300);
    return;
  }
  if (event.data?.type === 'meridiam:sun-position' && stage === 'transition') {
    document.body.style.setProperty('--sun-x', event.data.x * 100 + '%');
    document.body.style.setProperty('--sun-y', event.data.y * 100 + '%');
    return;
  }
  if (event.data?.type !== 'meridiam:explore' || stage !== 'first') return;
  loadGallery();
  if (secondReady) {
    showGallery();
  } else {
    stage = 'waiting';
    status.hidden = false;
  }
});

if(location.hash==='#directions'){
  stage='waiting'; status.hidden=false; loadGallery();
} else if(!first.getAttribute('src')){
  first.src=first.dataset.src;
}

window.addEventListener('popstate', () => {
  if (location.hash === '#directions') {
    if (stage !== 'first') return;
    if (secondReady) showGallery();
    else { stage = 'waiting'; status.hidden = false; loadGallery(); }
  } else {
    showFirst();
  }
});
