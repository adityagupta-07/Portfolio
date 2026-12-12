import { useEffect, useRef } from 'react'
import { site } from '../data/site.js'
import { SCENES } from '../data/scenes.js'
import './Hero.css'

export default function Hero() {
  const codeRef = useRef(null)
  const titleRef = useRef(null)

  // Terminal: types a command set, deletes it, then types the next one
  useEffect(() => {
    const code = codeRef.current
    const title = titleRef.current
    let stopped = false

    const esc = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const prefix = (k) =>
      k === "cmd" ? "<b>$</b> " : k === "ok" ? "<em>✔</em> " : k === "end" ? "<b>🚀</b> " : "";
    const CARET = '<i class="caret"></i>';

    // shown[i] = how many characters of line i are visible (-1 = line not started)
    function render(lines, shown) {
      if (stopped) return;
      let html = "";
      let last = -1;
      shown.forEach((n, i) => { if (n >= 0) last = i; });
      lines.forEach((l, i) => {
        if (shown[i] < 0) return;
        const txt = esc(l.t.slice(0, shown[i]));
        const body = l.k === "dim" ? `<span class="dim">${txt}</span>` : txt;
        html += `<span class="ln">${prefix(l.k)}${body}${i === last ? CARET : ""}</span>`;
      });
      code.innerHTML = html || `<span class="ln">${CARET}</span>`;
    }

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(code);
    const whenVisible = async () => { while (!visible && !stopped) await wait(300); };

    const TYPE_CMD = 22;   // ms per character for commands
    const TYPE_OUT = 9;    // ms per character for output lines
    const DELETE_STEP = 12; // ms per delete tick
    const DELETE_CHARS = 3; // characters removed per tick

    async function play(i) {
      const scene = SCENES[i];
      title.textContent = scene.title;
      const shown = scene.lines.map(() => -1);
      render(scene.lines, shown);

      // type
      for (let li = 0; li < scene.lines.length; li++) {
        const line = scene.lines[li];
        shown[li] = 0;
        render(scene.lines, shown);
        if (li > 0) await wait(line.k === "cmd" ? 260 : 120);
        for (let c = 1; c <= line.t.length; c++) {
          await whenVisible();
          shown[li] = c;
          render(scene.lines, shown);
          await wait(line.k === "cmd" ? TYPE_CMD : TYPE_OUT);
        }
      }
      await wait(1800);

      // delete everything, last character first
      for (let li = scene.lines.length - 1; li >= 0; li--) {
        while (shown[li] > 0) {
          await whenVisible();
          shown[li] = Math.max(0, shown[li] - DELETE_CHARS);
          render(scene.lines, shown);
          await wait(DELETE_STEP);
        }
        shown[li] = -1;
        if (li > 0) render(scene.lines, shown);
      }
      render(scene.lines, shown);
      await wait(350);
    }

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const sc = SCENES[0];
      render(sc.lines, sc.lines.map((l) => l.t.length));
    } else {
      (async () => {
        await wait(500);
        for (let i = 0; !stopped; i = (i + 1) % SCENES.length) await play(i);
      })();
    }

    return () => {
      stopped = true
      io.disconnect()
    }
  }, [])

  return (
    <div className="c-hero" style={{ display: 'contents' }}>
      <section id="home" className="hero">
        <div className="wrap grid">
          <div className="copy">
            <p className="status glass reveal">
              <span className="dot"></span>{site.location}
            </p>
            <h1 className="reveal" style={{ '--i': 1 }}>
              <span className="small">Hi, I'm {site.name.split(" ")[0]}.</span>
              <span className="big"><span className="grad">Built</span> <span className="emo">🚀🔥</span><br /><span className="grad">Different</span></span>
            </h1>
            <p className="lede reveal" style={{ '--i': 2 }}>
              <strong>Python &amp; DevOps.</strong> I automate the repetitive, containerise the messy and
              ship things that just <em>work</em>. Linux, Docker, Kubernetes and AWS are my daily toolkit.
            </p>
            <div className="actions reveal" style={{ '--i': 3 }}>
              <a href="#projects" className="btn primary liquid">
                View my work
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <a href="#contact" className="btn glass liquid">Get in touch</a>
            </div>
          </div>

          <div className="term reveal" style={{ '--i': 2 }} aria-hidden="true">
            <div className="bar">
              <i></i><i></i><i></i>
              <span ref={titleRef}>aditya@devops: ~/pipeline</span>
            </div>
            <pre><code id="term-code" ref={codeRef}></code></pre>
          </div>
        </div>
        <a href="#about" className="scroll" aria-label="Scroll down"><span></span></a>
      </section>
    </div>
  )
}
