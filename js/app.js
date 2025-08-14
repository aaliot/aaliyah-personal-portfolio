// Z-index tracker for focus ordering
let zIndex = 100;

// LANDING -> DESKTOP
function enterPortfolio(){
  const landing = document.getElementById('landing');
  landing.style.transition = 'opacity .4s ease';
  landing.style.opacity = '0';
  setTimeout(()=>{
    landing.style.display = 'none';
    document.getElementById('desktop').removeAttribute('aria-hidden');
  }, 400);
}
window.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' && document.getElementById('landing').style.display !== 'none'){ enterPortfolio(); } });

// GENERIC WINDOW HELPERS
function openWindow(id){
  const win = document.getElementById(id);
  if(!win) return;
  win.style.display = 'block';
  focusWindow(win);
  // animation
  win.style.opacity = '0';
  win.style.transform = 'scale(.95)';
  setTimeout(()=>{
    win.style.transition = 'opacity .18s ease, transform .18s ease';
    win.style.opacity = '1';
    win.style.transform = 'scale(1)';
    setTimeout(()=>{ win.style.transition = ''; }, 200);
  }, 10);

  if(id === 'skills') setTimeout(animateSkills, 250);
}

function closeWindowByEl(win){
  win.style.transition = 'opacity .16s ease, transform .16s ease';
  win.style.opacity = '0';
  win.style.transform = 'scale(.95)';
  setTimeout(()=>{ win.style.display = 'none'; win.style.transition = ''; }, 160);
}
function closeWindow(id){ const w = document.getElementById(id); if(w) closeWindowByEl(w); }

function focusWindow(win){ win.style.zIndex = ++zIndex; }

// Dragging logic (only via header)
let draggedWindow = null;
let dragOffset = {x:0, y:0};

document.addEventListener('mousedown', (e)=>{
  const header = e.target.closest('.window-header');
  if(!header) return;
  // ignore if clicked on control buttons
  if(e.target.closest('.window-control')) return;

  draggedWindow = header.parentElement;
  if(draggedWindow.classList.contains('maximized')) return; // disable drag when maximized
  focusWindow(draggedWindow);
  const rect = draggedWindow.getBoundingClientRect();
  dragOffset.x = e.clientX - rect.left;
  dragOffset.y = e.clientY - rect.top;
  document.body.style.cursor = 'move';
});

document.addEventListener('mousemove', (e)=>{
  if(!draggedWindow) return;
  const x = e.clientX - dragOffset.x;
  const y = e.clientY - dragOffset.y;
  const maxX = window.innerWidth - draggedWindow.offsetWidth - 8;
  const maxY = window.innerHeight - draggedWindow.offsetHeight - 60; // keep above taskbar
  draggedWindow.style.left = Math.max(0, Math.min(x, maxX)) + 'px';
  draggedWindow.style.top  = Math.max(0, Math.min(y, maxY)) + 'px';
});
document.addEventListener('mouseup', ()=>{ draggedWindow = null; document.body.style.cursor = 'default'; });

// Window controls (close/minimize/maximize)
const windows = document.querySelectorAll('.window');
windows.forEach(win => {
  const header = win.querySelector('.window-header');
  const btnClose = win.querySelector('[data-close]');
  const btnMin   = win.querySelector('[data-minimize]');
  const btnMax   = win.querySelector('[data-maximize]');

  // save last position/size for restore
  let lastRect = null;

  btnClose?.addEventListener('click', ()=> closeWindowByEl(win));
  btnMin?.addEventListener('click', ()=>{ win.style.display = 'none'; });
  btnMax?.addEventListener('click', ()=>{
    if(!win.classList.contains('maximized')){
      const r = win.getBoundingClientRect();
      lastRect = { left: win.style.left || r.left + 'px', top: win.style.top || r.top + 'px', width: win.style.width || r.width + 'px', height: win.style.height || r.height + 'px' };
      win.classList.add('maximized');
      win.style.left = '8px'; win.style.top = '8px'; win.style.width = 'calc(100vw - 16px)'; win.style.height = 'calc(100vh - 68px)';
    } else {
      win.classList.remove('maximized');
      if(lastRect){ win.style.left = lastRect.left; win.style.top = lastRect.top; win.style.width = lastRect.width; win.style.height = lastRect.height; }
    }
  });

  header?.addEventListener('dblclick', ()=> btnMax?.click());
  win.addEventListener('mousedown', ()=> focusWindow(win));
});

function showStartMenu(){
  alert('Start menu coming soon!\n\nTip: You can drag windows by the pink header and resize from the bottom-right corner. Double‑click the header to maximize/restore.');
}

// Projects click handler (placeholder)
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', ()=>{
    alert('Project details coming soon!\n\nThis would open a detailed view with screenshots, live demo, and repo link.');
  });
});

// Skills animation
function animateSkills(){
  document.querySelectorAll('#skills .skill-progress').forEach(bar => {
    const target = bar.style.width; bar.style.width = '0%';
    setTimeout(()=>{ bar.style.transition = 'width 1s ease-out'; bar.style.width = target; }, 50);
  });
}

// Initial fade-in for body
window.addEventListener('load', ()=>{
  document.body.style.opacity = '0';
  setTimeout(()=>{ document.body.style.transition = 'opacity .4s ease'; document.body.style.opacity = '1'; }, 80);
});