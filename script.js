// =============================================
//  MESEUD HADIS REDI — RESUME SCRIPT
// =============================================

document.addEventListener("DOMContentLoaded", () => {

  // --- Fade-in on scroll via IntersectionObserver ---
  const fadeEls = document.querySelectorAll(".fade-up");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  fadeEls.forEach((el) => observer.observe(el));

  // --- Sparkles on name heading ---
  (function () {
    const host = document.getElementById('sparkle-name');
    if (!host) return;

    var NS     = 'http://www.w3.org/2000/svg';
    var COLORS = ['#9E7AFF', '#FE8BBB'];
    var COUNT  = 10;
    var PATH   = 'M9.82531 0.843845C10.0553 0.215178 10.9446 0.215178 11.1746 0.843845L11.8618 2.72026C12.4006 4.19229 12.3916 6.39157 13.5 7.5C14.6084 8.60843 16.8077 8.59935 18.2797 9.13822L20.1561 9.82534C20.7858 10.0553 20.7858 10.9447 20.1561 11.1747L18.2797 11.8618C16.8077 12.4007 14.6084 12.3916 13.5 13.5C12.3916 14.6084 12.4006 16.8077 11.8618 18.2798L11.1746 20.1562C10.9446 20.7858 10.0553 20.7858 9.82531 20.1562L9.13819 18.2798C8.59932 16.8077 8.60843 14.6084 7.5 13.5C6.39157 12.3916 4.19225 12.4007 2.72023 11.8618L0.843814 11.1747C0.215148 10.9447 0.215148 10.0553 0.843814 9.82534L2.72023 9.13822C4.19225 8.59935 6.39157 8.60843 7.5 7.5C8.60843 6.39157 8.59932 4.19229 9.13819 2.72026L9.82531 0.843845Z';

    function spawn() {
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('width', '21');
      svg.setAttribute('height', '21');
      svg.setAttribute('viewBox', '0 0 21 21');
      svg.classList.add('sparkle-star');
      svg.style.left             = (Math.random() * 100) + '%';
      svg.style.top              = (Math.random() * 100) + '%';
      svg.style.animationDelay   = (Math.random() * 2) + 's';
      svg.style.setProperty('--sparkle-scale', String(Math.random() * 1 + 0.3));

      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', PATH);
      p.setAttribute('fill', COLORS[Math.random() > 0.5 ? 0 : 1]);
      svg.appendChild(p);
      host.appendChild(svg);

      setTimeout(function () {
        if (svg.parentNode) svg.parentNode.removeChild(svg);
        spawn();
      }, (Math.random() * 10 + 5) * 1000);
    }

    for (var i = 0; i < COUNT; i++) {
      setTimeout(spawn, Math.random() * 3000);
    }
  }());

  // --- Animated skill bars ---
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fills = entry.target.querySelectorAll(".bar-fill");
          fills.forEach((fill) => {
            const target = fill.getAttribute("data-target");
            fill.style.width = target + "%";
          });
          const pcts = entry.target.querySelectorAll(".skill-pct");
          pcts.forEach((pct) => {
            const val = parseInt(pct.getAttribute("data-val"));
            let count = 0;
            const step = Math.ceil(val / 60);
            const interval = setInterval(() => {
              count = Math.min(count + step, val);
              pct.textContent = count + "%";
              if (count >= val) clearInterval(interval);
            }, 20);
          });
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  const skillSection = document.querySelector(".skill-list");
  if (skillSection) barObserver.observe(skillSection);

  // --- Dynamic duration for internship ---
  const durationEl = document.querySelector(".duration");
  if (durationEl) {
    const start = new Date("June 1, 2023");
    const now = new Date();
    const months = Math.floor((now - start) / (1000 * 60 * 60 * 24 * 30.44));
    const years = Math.floor(months / 12);
    const rem = months % 12;
    let text = "";
    if (years > 0) text += `${years}y `;
    if (rem > 0 || years === 0) text += `${rem > 0 ? rem : months}mo`;
    durationEl.textContent = text;
  }

  // --- Footer year ---
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Contact chip mailto hover colour fix ---
  document.querySelectorAll("a.contact-chip").forEach((chip) => {
    chip.addEventListener("mouseenter", () => {
      const dot = chip.querySelector(".chip-dot");
      if (dot) dot.style.background = "var(--accent)";
    });
  });

  // --- Dark mode toggle ---
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeIcon.className = "fa-solid fa-sun";
  }
  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      themeIcon.className = "fa-solid fa-moon";
      localStorage.setItem("theme", "light");
      if (window._shaderBg) window._shaderBg.stop();
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      themeIcon.className = "fa-solid fa-sun";
      localStorage.setItem("theme", "dark");
      if (window._shaderBg) window._shaderBg.start();
    }
  });

  // --- Scroll to top ---
  const scrollTopBtn = document.getElementById("scrollTop");
  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("visible", window.scrollY > 300);
  });
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // --- Stats counter animation ---
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll(".stat-number").forEach((el) => {
            const target = parseInt(el.getAttribute("data-target"));
            let count = 0;
            const step = Math.ceil(target / 40);
            const interval = setInterval(() => {
              count = Math.min(count + step, target);
              el.textContent = count;
              if (count >= target) clearInterval(interval);
            }, 30);
          });
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  const statsStrip = document.querySelector(".stats-strip");
  if (statsStrip) statObserver.observe(statsStrip);

  // --- Scroll progress bar ---
  const progressBar = document.getElementById("progressBar");
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = (scrolled / docHeight * 100) + "%";
    }
  });

  // --- Typewriter effect on tagline ---
  const taglineEl = document.querySelector(".tagline");
  if (taglineEl) {
    const fullText = taglineEl.textContent;
    taglineEl.textContent = "";
    const cursor = document.createElement("span");
    cursor.className = "typewriter-cursor";
    taglineEl.appendChild(cursor);
    let i = 0;
    setTimeout(() => {
      const typeInterval = setInterval(() => {
        if (i < fullText.length) {
          taglineEl.insertBefore(document.createTextNode(fullText[i]), cursor);
          i++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => cursor.remove(), 3000);
        }
      }, 28);
    }, 700);
  }

  // --- Copy email to clipboard ---
  const emailChipEl = document.getElementById("emailChip");
  if (emailChipEl) {
    emailChipEl.addEventListener("click", (e) => {
      e.preventDefault();
      const email = "2210205530@ogrenci.karabuk.edu.tr";
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email)
          .then(() => showToast("Email copied!"))
          .catch(() => { window.location.href = "mailto:" + email; });
      } else {
        window.location.href = "mailto:" + email;
      }
    });
  }

  // --- Download CV triggers print ---
  const downloadBtn = document.querySelector(".btn-primary[download]");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.print();
    });
  }

  // --- Navigation dots active state ---
  const navSectionIds = ["hero", "interactive-showcase", "about", "education", "experience", "projects"];
  const dotObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const dot = document.querySelector(`.nav-dot[data-section="${entry.target.id}"]`);
        if (dot) dot.classList.toggle("active", entry.isIntersecting);
      });
    },
    { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
  );
  navSectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) dotObserver.observe(el);
  });
  document.querySelectorAll(".nav-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = document.getElementById(dot.getAttribute("data-section"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  // --- WebGL shader background (native, no CDN dependency) ---
  (function () {
    const container = document.getElementById('shader-background');
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    function resize() {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();

    const vsSource = [
      'attribute vec2 aPos;',
      'void main() {',
      '  gl_Position = vec4(aPos, 0.0, 1.0);',
      '}'
    ].join('\n');

    const fsSource = [
      '#define TWO_PI 6.2831853072',
      '#define PI 3.14159265359',
      'precision highp float;',
      'uniform vec2 resolution;',
      'uniform float time;',
      'float random(in float x) { return fract(sin(x)*1e4); }',
      'float random(in vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898,78.233)))*43758.5453123); }',
      'void main() {',
      '  vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);',
      '  vec2 fMosaicScal = vec2(4.0, 2.0);',
      '  vec2 vScreenSize = vec2(256.0, 256.0);',
      '  uv.x = floor(uv.x * vScreenSize.x / fMosaicScal.x) / (vScreenSize.x / fMosaicScal.x);',
      '  uv.y = floor(uv.y * vScreenSize.y / fMosaicScal.y) / (vScreenSize.y / fMosaicScal.y);',
      '  float t = time * 0.06 + random(uv.x) * 0.4;',
      '  float lineWidth = 0.0008;',
      '  vec3 color = vec3(0.0);',
      '  for(int j = 0; j < 3; j++) {',
      '    for(int i = 0; i < 5; i++) {',
      '      color[j] += lineWidth * float(i*i) / abs(fract(t - 0.01*float(j) + float(i)*0.01)*1.0 - length(uv));',
      '    }',
      '  }',
      '  gl_FragColor = vec4(color[2], color[1], color[0], 1.0);',
      '}'
    ].join('\n');

    function makeShader(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, makeShader(gl.VERTEX_SHADER,   vsSource));
    gl.attachShader(prog, makeShader(gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER,
      new Float32Array([-1,-1, 1,-1, -1,1, 1,-1, 1,1, -1,1]),
      gl.STATIC_DRAW);

    const aPos      = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime       = gl.getUniformLocation(prog, 'time');
    const uResolution = gl.getUniformLocation(prog, 'resolution');
    gl.uniform2f(uResolution, canvas.width, canvas.height);

    // Pauseable rAF loop — preserves elapsed time across stop/start cycles
    let rafId        = null;
    let elapsedMs    = 0;
    let loopOrigin   = 0;

    function start() {
      if (rafId !== null) return;
      loopOrigin = performance.now();
      function loop() {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uTime, (elapsedMs + performance.now() - loopOrigin) * 0.001);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        rafId = requestAnimationFrame(loop);
      }
      rafId = requestAnimationFrame(loop);
    }

    function stop() {
      if (rafId === null) return;
      elapsedMs += performance.now() - loopOrigin;
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    // Only run in dark mode; expose controls for the theme toggle
    if (document.documentElement.getAttribute('data-theme') === 'dark') start();
    window._shaderBg = { start: start, stop: stop };

    window.addEventListener('resize', function () {
      resize();
      gl.uniform2f(uResolution, canvas.width, canvas.height);
    });
  }());

  // --- Hide Spline watermark inside shadow DOM ---
  const splineViewer = document.querySelector('#interactive-showcase spline-viewer');
  if (splineViewer) {
    const injectHide = (root) => {
      const s = document.createElement('style');
      s.textContent = '#logo, a[href*="spline.design"] { display: none !important; pointer-events: none !important; }';
      root.appendChild(s);
    };
    if (splineViewer.shadowRoot) {
      injectHide(splineViewer.shadowRoot);
    } else {
      customElements.whenDefined('spline-viewer').then(() => {
        if (splineViewer.shadowRoot) injectHide(splineViewer.shadowRoot);
      });
    }
  }

});

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}
