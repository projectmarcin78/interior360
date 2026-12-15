/* interior360 GA4: no Google script or analytics events before consent. */
(() => {
  'use strict';
  const ID = 'G-LE5KPT1PEN', KEY = 'interior360.analytics-consent.v1', TTL = 180 * 24 * 60 * 60 * 1000;
  if (document.body.dataset.entry === 'konsultacje' && !['#interior360','#youtube'].includes(location.hash)) return;
  let choice = null, started = false, lastSection = '', open = false;
  const panel = document.getElementById('analyticsConsent'), settings = document.getElementById('analyticsSettings');
  if (!panel || !settings) return;
  const state = {section: document.querySelector('.navitem.active[data-tab]')?.dataset.tab || 'interior360', language: document.documentElement.lang || 'pl'};
  const text = (pl,en) => state.language === 'en' ? en : pl;
  window.dataLayer = window.dataLayer || [];
  function tag(){ window.dataLayer.push(arguments); }
  tag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  function validChoice(record) {
    const age = record && Date.now() - record.time;
    return record && ['granted','denied'].includes(record.choice) && Number.isFinite(record.time) && age >= 0 && age < TTL;
  }
  function saveCookie(record) {
    try {
      const remaining = Math.floor((record.time + TTL - Date.now()) / 1000);
      if (remaining <= 0) return;
      // Share the preference between the canonical domain and its www address.
      const domain = ['interior360.pl','www.interior360.pl'].includes(location.hostname) ? '; Domain=interior360.pl' : '';
      document.cookie = KEY + '=' + encodeURIComponent(JSON.stringify(record)) + '; Max-Age=' + remaining + '; Path=/; SameSite=Lax' + domain + (location.protocol === 'https:' ? '; Secure' : '');
    } catch {}
  }
  function loadChoice() {
    try {
      const cookie = document.cookie.split(';').map(value=>value.trim()).find(value=>value.startsWith(KEY+'='));
      const record = cookie && JSON.parse(decodeURIComponent(cookie.slice(KEY.length+1)));
      if (validChoice(record)) return record.choice;
    } catch {}
    try {
      const record = JSON.parse(localStorage.getItem(KEY));
      if (validChoice(record)) {
        saveCookie(record);
        return record.choice;
      }
    } catch {}
    return null;
  }
  function saveChoice(value) {
    const record = {choice:value,time:Date.now()};
    saveCookie(record);
    try { localStorage.setItem(KEY,JSON.stringify(record)); } catch {}
  }
  function cleanCookies() {
    const names = document.cookie.split(';').map(s=>s.trim().split('=')[0]).filter(n=>n==='_ga'||n==='_ga_LE5KPT1PEN');
    const parts=location.hostname.split('.');
    const domains=['',...parts.map((_,i)=>'.'+parts.slice(i).join('.'))];
    for(const name of names) for(const domain of domains) {
      document.cookie=name+'=; Max-Age=0; Path=/'+(domain?'; Domain='+domain:'')+'; SameSite=Lax';
    }
  }
  function renderConsent() {
    settings.textContent=text('Ustawienia prywatności','Privacy settings');
    settings.setAttribute('aria-expanded',String(open));
    panel.hidden=!open;
    panel.querySelector('[data-consent-title]').textContent=text('Pliki cookie','Cookies');
    panel.querySelector('[data-consent-copy]').textContent=text('Za Twoją zgodą korzystamy z analitycznych plików cookie Google Analytics, by sprawdzać, co Was interesuje i ulepszać stronę. Ty decydujesz — stronę obejrzysz również bez zgody.','With your permission, we use Google Analytics cookies to understand what interests you and improve our site. The choice is yours — you can browse without accepting.');
    panel.querySelector('[data-consent-details]').textContent=text('Szczegóły i ustawienia','Details and settings');
    panel.querySelector('[data-consent-info]').textContent=text('Twój wybór zapamiętujemy do 180 dni. Dostawca: Google. Po zgodzie mogą być zapisywane pliki _ga oraz _ga_LE5KPT1PEN (do 180 dni). Nie włączamy funkcji reklamowych. Zgodę możesz wycofać tutaj w każdej chwili; wycofanie usuwa te pliki z tej przeglądarki, ale nie usuwa danych wcześniej wysłanych do Google.','We remember your choice for up to 180 days. Provider: Google. After consent, _ga and _ga_LE5KPT1PEN cookies may be stored (up to 180 days). Advertising features are disabled. You can withdraw consent here at any time; this deletes these cookies from this browser but does not delete data previously sent to Google.');
    panel.querySelector('[data-consent-accept]').textContent=text('Akceptuję','Accept');
    panel.querySelector('[data-consent-decline]').textContent=text('Odrzucam','Reject');
  }
  function event(name,params={}) {
    if(choice!=='granted'||!started||window['ga-disable-'+ID])return;
    tag('event',name,{send_to:ID,section_name:state.section,site_language:state.language,...params});
  }
  function sectionView() {
    if(choice!=='granted'||lastSection===state.section)return;
    lastSection=state.section;
    event('section_view');
  }
  function start() {
    if(started||choice!=='granted')return;
    started=true;window['ga-disable-'+ID]=false;
    tag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    // Standard page_view is automatic; section_view records hash navigation separately.
    tag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:TTL/1000,cookie_update:false});
    const script=document.createElement('script');
    script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(script);
    sectionView();
  }
  function choose(value) {
    const wasStarted=started;
    choice=value;saveChoice(value);open=false;renderConsent();
    if(value==='granted')start();
    else {
      window['ga-disable-'+ID]=true;cleanCookies();
      // Unload the previously granted tag so it cannot emit cookieless events.
      if(wasStarted)location.reload();
    }
  }
  panel.querySelector('[data-consent-accept]').addEventListener('click',()=>choose('granted'));
  panel.querySelector('[data-consent-decline]').addEventListener('click',()=>choose('denied'));
  settings.addEventListener('click',()=>{open=!open;renderConsent();if(open)panel.querySelector('[data-consent-accept]').focus({preventScroll:true});});
  window.addEventListener('interior360:route',e=>{
    state.section=e.detail.section;state.language=e.detail.language;renderConsent();sectionView();
  });
  window.addEventListener('storage',e=>{
    if(e.key!==KEY)return;
    const next=loadChoice();
    if(next!==choice){window['ga-disable-'+ID]=true;location.reload();}
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a'), play=e.target.closest('[data-play]');
    if(play){event('video_open',{content_type:'youtube',video_index:play.dataset.play});return;}
    if(!a)return;
    let u;try{u=new URL(a.href,location.href);}catch{return;}
    const position=a.id==='wa'?'floating':a.closest('#contactBar')?'contact_bar':a.closest('nav')?'menu':a.closest('.portfolio-pin')?'portfolio':a.closest('footer')?'footer':'page';
    const common={link_position:position};
    if(u.protocol==='tel:')event('contact_click',{...common,contact_method:'phone'});
    else if(u.hostname==='wa.me')event('contact_click',{...common,contact_method:'whatsapp'});
    else if(u.hostname==='app.zencal.io')event('consultation_click',{...common,destination:'zencal'});
    else if(/(^|\.)pinterest\.(com|[a-z]{2})$/.test(u.hostname))event('pinterest_click',{...common,pin_id:u.pathname.match(/\/pin\/(\d+)/)?.[1]||'profile'});
    else if(/(^|\.)youtube\.com$/.test(u.hostname)||u.hostname==='youtu.be')event('youtube_click',{...common,video_id:u.searchParams.get('v')||'channel'});
    else if(a.closest('footer'))event('social_click',{...common,destination:u.hostname});
  },{capture:true});
  choice=loadChoice();open=choice===null;
  renderConsent();
  if(choice==='granted')start();else{window['ga-disable-'+ID]=true;cleanCookies();}
})();
