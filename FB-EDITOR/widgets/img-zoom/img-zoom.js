(function () {
    'use strict';
    window.FBImageZoom = {
        init(root, options = {}) {
            const settings = { mode: 'side', zoom: 2.5, lens: 150, ...options };
            const stage = root.querySelector('.fb-zoom-stage');
            const img = stage.querySelector('img');
            const lens = document.createElement('div');
            const panel = document.createElement('div');
            lens.className = 'fb-zoom-lens';
            panel.className = 'fb-zoom-panel';
            lens.hidden = panel.hidden = true;
            stage.append(lens);
            root.append(panel);
            let last = null;
            const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
            function hide() {
                last = null;
                lens.hidden = panel.hidden = true;
                img.style.transform = '';
                img.style.transformOrigin = '';
            }
            function move(e) {
                if (!img.naturalWidth || !stage.clientWidth) return;
                last = e;
                const r = stage.getBoundingClientRect();
                const w = r.width, h = r.height;
                const x = clamp(e.clientX-r.left, 0, w);
                const y = clamp(e.clientY-r.top, 0, h);
                const z = Math.max(1, Number(settings.zoom) || 2.5);
                lens.hidden = panel.hidden = true;
                img.style.transform = '';
                const url = `url(${JSON.stringify(settings.highRes || img.currentSrc || img.src)})`;
                if (settings.mode === 'inner') {
                    img.style.transformOrigin = `${100*x/w}% ${100*y/h}%`;
                    img.style.transform = `scale(${z})`;
                } else if (settings.mode === 'lens') {
                    const d = Math.min(Number(settings.lens)||150,w,h);
                    const lx = clamp(x-d/2,0,w-d), ly = clamp(y-d/2,0,h-d);
                    Object.assign(lens.style, {left:lx+'px',top:ly+'px',width:d+'px',height:d+'px',borderRadius:'50%',backgroundColor:'white',backgroundImage:url,backgroundSize:`${w*z}px ${h*z}px`,backgroundPosition:`${d/2-x*z}px ${d/2-y*z}px`});
                    lens.hidden = false;
                } else {
                    panel.hidden = false;
                    const pw=panel.clientWidth, ph=panel.clientHeight;
                    const scale=Math.max(z,pw/w,ph/h);
                    const lw=pw/scale, lh=ph/scale;
                    const lx=clamp(x-lw/2,0,w-lw), ly=clamp(y-lh/2,0,h-lh);
                    Object.assign(lens.style,{left:lx+'px',top:ly+'px',width:lw+'px',height:lh+'px',borderRadius:'0',backgroundImage:'none',backgroundColor:'rgba(100,150,210,.25)'});
                    lens.hidden=false;
                    Object.assign(panel.style,{backgroundImage:url,backgroundSize:`${w*scale}px ${h*scale}px`,backgroundPosition:`${-lx*scale}px ${-ly*scale}px`});
                }
            }
            stage.addEventListener('pointermove',move);
            stage.addEventListener('pointerleave',hide);
            stage.addEventListener('pointercancel',hide);
            const up = e => { if(e.pointerType !== 'mouse') hide(); };
            stage.addEventListener('pointerup', up);
            return { update(values) { Object.assign(settings,values); if(last) move(last); }, destroy() { hide(); stage.removeEventListener('pointermove',move); stage.removeEventListener('pointerleave',hide); stage.removeEventListener('pointercancel',hide); stage.removeEventListener('pointerup',up); lens.remove(); panel.remove(); } };
        }
    };
})();
