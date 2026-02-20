export function injectStyles() {
    const css = `
  :root{
    --bg: #0b1220;
    --panel: rgba(255,255,255,.06);
    --panel2: rgba(255,255,255,.09);
    --text: #e6edf6;
    --muted: rgba(230,237,246,.72);
    --border: rgba(255,255,255,.14);
    --primary: #6ea8ff;
    --danger: #ff6b6b;
    --shadow: 0 10px 30px rgba(0,0,0,.35);
    --radius: 14px;
    --radius2: 18px;
  }

  body[data-theme="light"]{
    --bg: #f7f8fb;
    --panel: rgba(10,18,32,.05);
    --panel2: rgba(10,18,32,.07);
    --text: #0b1220;
    --muted: rgba(11,18,32,.72);
    --border: rgba(11,18,32,.12);
    --primary: #2563eb;
    --danger: #dc2626;
    --shadow: 0 10px 30px rgba(11,18,32,.12);
  }

  *{ box-sizing: border-box; }
  html,body{ height:100%; }
  body{
    margin:0;
    font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, "Noto Sans", "Helvetica Neue", sans-serif;
    color: var(--text);
    background: var(--bg);
  }

  a{ color: inherit; }
  .link{ color: var(--primary); text-decoration: none; }
  .link:hover{ text-decoration: underline; }

  .header{
    position: sticky; top:0;
    backdrop-filter: blur(10px);
    background: rgba(0,0,0,.15);
    border-bottom: 1px solid var(--border);
    z-index: 10;
  }
  body[data-theme="light"] .header{ background: rgba(255,255,255,.65); }
  .header__inner{
    max-width: 1100px;
    margin: 0 auto;
    padding: 14px 16px;
    display:flex;
    align-items:center;
    justify-content: space-between;
    gap: 12px;
  }

  .brand{ display:flex; align-items:center; gap:10px; font-weight: 700; }
  .brand__icon{ width: 26px; height: 26px; }
  .brand__text{ letter-spacing: .2px; }

  .container{
    max-width: 1100px;
    margin: 0 auto;
    padding: 18px 16px 44px;
  }

  .layout-main{
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(220px, 1fr);
    gap: 16px;
    align-items: flex-start;
    margin-top: 18px;
  }
  @media (max-width: 900px){
    .layout-main{
      grid-template-columns: minmax(0, 1fr);
    }
    .section--favorites{
      position: static;
    }
  }

  .panel{
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: var(--radius2);
    box-shadow: var(--shadow);
    padding: 14px;
  }
  .panel__row{ display:flex; gap: 12px; align-items:end; flex-wrap: wrap; }
  .panel__row--actions{ margin-top: 12px; align-items:center; }

  .field{ flex: 1 1 280px; display:flex; flex-direction:column; gap:6px; }
  .field__label{ font-size: 12px; color: var(--muted); }
  .input{
    width:100%;
    border-radius: 12px;
    border: 1px solid var(--border);
    background: rgba(0,0,0,.14);
    color: var(--text);
    padding: 12px 12px;
    outline: none;
  }
  body[data-theme="light"] .input{ background: rgba(255,255,255,.7); }
  .input:focus{ border-color: rgba(110,168,255,.6); box-shadow: 0 0 0 4px rgba(110,168,255,.18); }

  .btn{
    display:inline-flex;
    align-items:center;
    gap:8px;
    border-radius: 12px;
    border: 1px solid var(--border);
    padding: 10px 12px;
    background: var(--panel2);
    color: var(--text);
    cursor: pointer;
    user-select: none;
  }
  .btn:hover{ filter: brightness(1.05); }
  .btn:disabled{ opacity: .65; cursor: not-allowed; }
  .btn--primary{
    background: rgba(37,99,235,.20);
    border-color: rgba(37,99,235,.30);
  }
  .btn--ghost{ background: transparent; }
  .btn--small{ padding: 9px 10px; font-size: 13px; }
  .btn__icon{ width: 18px; height: 18px; }

  /* Make icons readable on dark theme by inverting their colors */
  body:not([data-theme="light"]) .brand__icon,
  body:not([data-theme="light"]) .btn__icon{
    filter: invert(1) brightness(1.1);
  }

  .switch{ display:flex; align-items:center; gap: 10px; color: var(--muted); font-size: 13px; }
  .switch__input{ position:absolute; opacity:0; pointer-events:none; }
  .switch__track{
    width: 44px; height: 26px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: rgba(0,0,0,.14);
    position: relative;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.05);
  }
  .switch__track::after{
    content:"";
    width: 20px; height: 20px;
    border-radius: 50%;
    background: var(--text);
    position:absolute;
    top: 2px; left: 2px;
    transition: transform .18s ease;
  }
  .switch__input:checked + .switch__track::after{ transform: translateX(18px); }

  .status{
    flex: 1 1 auto;
    min-height: 18px;
    color: var(--muted);
    font-size: 13px;
    padding: 0 4px;
  }
  .status[data-tone="error"]{ color: var(--danger); }
  .status[data-tone="warn"]{ color: rgba(255,214,102,.7); }
  body[data-theme="light"] .status[data-tone="warn"]{ color: #111827; }
  .status[data-tone="muted"]{ color: var(--muted); }

  .section{ margin-top: 18px; }
  .section__head{ display:flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 10px 2px; }
  .section__title{ margin: 0; font-size: 16px; letter-spacing: .2px; }
  .section__meta{ color: var(--muted); font-size: 13px; }

  .section--favorites{
    position: sticky;
    top: 96px; /* below header + search panel spacing */
    align-self: flex-start;
  }

  .grid{
    display:grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }
  @media (max-width: 980px){ .grid{ grid-template-columns: repeat(2, minmax(0,1fr)); } }
  @media (max-width: 620px){ .grid{ grid-template-columns: 1fr; } }

  .grid--favorites{
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .card{
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    display:flex;
    min-height: 140px;
  }
  .card__media{ width: 92px; background: rgba(0,0,0,.10); display:flex; align-items: stretch; justify-content: stretch; }

  .grid--favorites .card{
    min-height: 100px;
  }
  .grid--favorites .card__media{
    width: 70px;
    flex-shrink: 0;
  }
  .grid--favorites .card__body{
    padding: 10px;
    gap: 6px;
  }
  .grid--favorites .card__title{
    font-size: 13px;
    line-height: 1.3;
  }
  .grid--favorites .card__meta{
    font-size: 11px;
    gap: 3px;
  }
  .grid--favorites .card__actions{
    margin-top: auto;
  }
  .grid--favorites .btn--small{
    padding: 6px 10px;
    font-size: 12px;
  }
  .cover{
    width: 100%;
    height: 100%;
    object-fit: cover;
    display:block;
  }
  .cover--placeholder{
    display:flex;
    align-items:center;
    justify-content:center;
    color: var(--muted);
    font-size: 12px;
    padding: 8px;
    text-align:center;
  }
  .card__body{ padding: 12px; display:flex; flex-direction: column; gap: 10px; flex: 1 1 auto; }
  .card__title{ margin: 0; font-size: 14px; line-height: 1.25; }
  .card__meta{ color: var(--muted); font-size: 12px; display:flex; flex-direction: column; gap: 4px; }
  .card__actions{ margin-top: auto; display:flex; gap: 10px; align-items:center; }

  .empty{
    border: 1px dashed var(--border);
    border-radius: var(--radius);
    padding: 14px;
    color: var(--muted);
    background: rgba(0,0,0,.10);
  }

  .footer{
    padding: 22px 16px;
    color: var(--muted);
    border-top: 1px solid var(--border);
  }
  .footer__inner{
    max-width: 1100px;
    margin: 0 auto;
    font-size: 13px;
  }
  `;

  const style = document.createElement('style');
  style.setAttribute('data-app-styles', 'true');
  style.textContent = css;
  document.head.appendChild(style);
}
