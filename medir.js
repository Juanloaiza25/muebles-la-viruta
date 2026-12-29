// Cuenta las visitas y los toques en WhatsApp con Google Analytics. Sin ID, no carga nada.
(()=>{const ID='G-9EYF28XDMC',TEL='573128110894';
if(!ID||!/(^|\.)pixeltinto\.com$/.test(location.hostname))return;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('js',new Date());gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
const carga=()=>{const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s)};
if(document.readyState==='complete')carga();else addEventListener('load',carga);
let ult=0;
// El evento sale antes de abrir WhatsApp. No lleva lo que la persona escribió.
const cuenta=donde=>{const t=Date.now();if(t-ult<2000)return;ult=t;gtag('event','generate_lead',{lead_source:'WhatsApp',boton:donde,transport_type:'beacon'})};
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="wa.me/'+TEL+'"]');if(a)cuenta(a.closest('nav')?'menu':a.closest('.estu,.hero,header')?'portada':'pagina')},true);
addEventListener('submit',e=>{if(e.target.id==='carta')cuenta('formulario')},true)})();
