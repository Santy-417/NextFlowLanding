// Generated from the independent NextFlow Blueprint prototype.
export function mountBlueprint(host,nextId){
const shadow=host.shadowRoot||host.attachShadow({mode:'open'})
for(const [family,file,weight] of [['NFArchivo','archivo','100 900'],['NFPlex','plex','400']]){
 if(!Array.from(document.fonts).some(f=>f.family===family)){
  const font=new FontFace(family,'url(/blueprint/'+file+'.woff2)',{weight,display:'swap'})
  document.fonts.add(font)
 }
}
shadow.innerHTML="<style>*{box-sizing:border-box}\n:host{--dim:#acabb9;--line:#303039;--violet:#6936de;--ink:#101017}\n.surface{margin:0;background:#050507;color:#fff;font:17px/1.5 NFPlex,Arial,sans-serif}\nbutton,a,select{font:inherit;cursor:pointer;color:inherit}\nbutton,a{border:0;text-decoration:none;background:none;padding:0}\nbutton:hover,a:hover{color:#c3acff}\n:focus-visible{outline:3px solid #ae89ff;outline-offset:4px}\nheader{display:flex;align-items:center;justify-content:space-between;padding:0 5%;height:82px;border-bottom:1px solid #25252d;background:#000}\nheader img{object-fit:contain}\nnav{display:flex;background:#131317;border:1px solid #25252c;padding:4px;border-radius:50px}\nnav a,.top{font:550 14px NFArchivo;padding:11px 21px;border-radius:30px;color:#bbbaca}\nnav a[aria-current]{background:#fff;color:#000}\nnav a span{margin-left:6px}\n.top{border:1px solid #39393e;color:white;min-width:110px}\n.top b{margin-left:12px}\n.wrap{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:5%;max-width:1460px;margin:auto;min-height:calc(100svh - 82px);padding:54px 7%}\n.kicker,.micro{font:500 12px/1.5 monospace;letter-spacing:.12em;text-transform:uppercase}\n.kicker{display:flex;gap:13px;align-items:center;color:#beabff}\n.kicker:before{content:\"\";width:26px;height:2px;background:currentColor}\nh2,h2,h3,p{margin:0}\nh2,h2,h3{font-family:NFArchivo;letter-spacing:-.06em;font-weight:570;line-height:1.01;text-wrap:balance}\nh2{font-size:clamp(48px,5.4vw,84px);margin:26px 0}\np{color:var(--dim);max-width:46ch;text-wrap:pretty}\n.lead{font-size:clamp(17px,1.4vw,21px);line-height:1.52}\n.row{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin:32px 0 17px}\n.btn,.ghost,.light,.file{display:inline-flex;justify-content:center;align-items:center;gap:22px;padding:16px 23px;font:550 16px NFArchivo;border-radius:50px;border:1px solid transparent}\n.btn{background:white;color:#111}\n.btn:hover{background:#c8b7ff;color:black}\n.ghost{border-color:#41414d}\nsmall{display:block;font-size:14px;color:var(--dim)}\n.stage{perspective:1500px;display:grid;place-items:center;position:relative;padding:30px 0}\n.book{width:min(30vw,410px);aspect-ratio:.735;position:relative;transform:rotateY(-17deg) rotateX(8deg) rotateZ(7deg);transform-style:preserve-3d;transition:transform .6s;box-shadow:0 35px 68px #0009;border-radius:3px;cursor:pointer;background:#1d1046}\n.book:hover{transform:rotateY(-7deg) rotateX(3deg) rotateZ(2deg)}\n.book:after{content:\"\";position:absolute;inset:0 -19px 0 auto;width:20px;transform-origin:left;transform:rotateY(90deg);background:repeating-linear-gradient(90deg,#aca9bd 0 1px,#efedf9 1px 3px)}\n.cover{position:absolute;inset:0;background:#08080b;border:1px solid #3d3a4a;padding:8%;text-align:left;display:flex;flex-direction:column;overflow:hidden;border-radius:4px}\n.cover:before{content:\"\";position:absolute;inset:0 auto 0 2%;border-right:2px solid #3c3949;width:2px}\n.cover img{width:36%}\n.cover strong{font:560 clamp(40px,5vw,70px)/1.1 NFArchivo;letter-spacing:-.07em;margin:10% 0 3%}\n.cover small{color:#d8d5ed;font-size:clamp(12px,1.12vw,18px)}\n.cover svg{width:112%;position:absolute;bottom:0;left:-5%}\n.cover .micro{margin-top:auto;color:white;font-size:10px}\n.stage:before{content:\"\";position:absolute;width:80%;height:70%;border-radius:50%;box-shadow:0 0 120px 45px #542dba47;background:#361b74;opacity:.8}\n.stage button:hover{color:white}\ndialog{color:#fff;background:#111117;border:1px solid #393942;border-radius:24px;padding:38px;width:min(92%,620px);max-height:88svh}\ndialog::backdrop{background:#03030bd9}\ndialog h2{font-size:40px;margin:20px 0 16px}\ndialog p{font-size:16px;max-width:none;margin-bottom:12px}\n.x{position:absolute;right:18px;top:14px;font-size:28px;line-height:36px;width:36px}\n.files{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:17px 0}\n.file{border-radius:12px;background:#25252f;padding:15px 8px;gap:8px}\nselect{background:#22222c;border:1px solid #464652;padding:10px 16px;border-radius:10px;margin:8px 0 16px;width:100%}\ndialog .btn{width:100%;background:#8151eb;color:white}\ndialog .btn:hover{background:#6936de;color:#fff}\ndialog .row{margin:16px 0}\ndialog label{display:block;font-size:15px}\ndialog textarea{width:100%;height:130px;margin:12px 0}\n#status{color:#c9bcff;min-height:24px;font-size:14px;margin-top:8px}\n[data-view=b]{background:#f3f2ee;color:var(--ink);--dim:#585863}\n[data-view=b] header{color:white}\n.b .kicker,.b .micro{color:#6036c8}\n.b h2{font-size:clamp(44px,4.7vw,76px)}\n.b .btn{background:#16151c;color:#fff}\n.b .btn:hover,.choice:hover{color:#6936de;background:#e6ddff}\n.choice{background:white;display:flex;align-items:center;gap:18px;width:100%;margin-top:10px;text-align:left;padding:17px 20px;border:1px solid #d9d8db;border-radius:14px;font:550 17px NFArchivo}\n.choice span{color:#6740ce;font:14px monospace}\n.choice b{margin-left:auto;font-weight:400}\n.b .back{color:#5e586c;font-size:15px;margin-top:18px}\n.b .back:hover{color:#5832a5}\n.map{background:#101016;color:white;border-radius:26px;position:relative;padding:36px;overflow:hidden;isolation:isolate}\n.map .micro{color:#b59dff}\n.map:before{position:absolute;inset:0;content:\"\";background:radial-gradient(#35343d .85px, transparent 1px) 0 0/18px 18px;z-index:-1}\n.node{margin:24px 0 0 0;border-radius:13px;background:#1f1f29;border:1px solid #393846;padding:13px 18px;position:relative;width:86%}\n.node:nth-child(odd){margin-left:14%}\n.node:before{content:\"\";position:absolute;height:24px;left:48%;top:-25px;border-left:1px dashed #b195ff}\n.node:first-of-type:before{display:none}\n.node small{color:#b6b3c7;font-size:13px}\n.node.filled{background:#7141dd;border-color:#b497ff}\n.node.filled small{color:#f0ecff}\n.node strong{font:540 18px NFArchivo}\n.c .lead{max-width:38ch}\n.orbit{width:100%;max-width:570px;position:relative;aspect-ratio:1;margin:auto}\n.orbit svg{position:absolute;width:100%;inset:0}\n.orbit button,.core{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);font:520 17px NFArchivo;padding:16px 22px;background:#12121a;border:1px solid #454555;border-radius:50px;white-space:nowrap}\n.orbit button[aria-pressed=true],.orbit button:hover{color:white;background:#6936de;border-color:#b393ff}\n.core{--x:50%;--y:50%;display:grid;place-items:center;border-radius:50%;aspect-ratio:1;width:31%;font-size:clamp(16px,1.8vw,27px);letter-spacing:-.04em;padding:0;box-shadow:0 0 50px #6936de61}\n.paths{display:flex;gap:8px;flex-wrap:wrap;margin:26px 0 12px}\n.paths button{border:1px solid #4a4855;border-radius:10px;padding:12px 16px;font-size:15px}\n.paths button[aria-pressed=true]{background:#281951;border-color:#a58bff}\n.c .row{margin-top:20px}\n@media(prefers-reduced-motion:no-preference){\n.spin{animation:drift 36s linear infinite;animation-play-state:var(--orbit-play,running);transform-origin:center}\n@keyframes drift{to{transform:rotate(360deg)}}\n.wrap,.filled,dialog[open]{animation:enter .42s both}\n@keyframes enter{from{opacity:0;translate:0 10px}}\nbutton,a{transition:color .2s,background-color .2s}\n}\n@media(max-width:880px){\nheader{height:70px;padding:0 4%}header img{width:114px}\nnav a span{display:none}nav a{padding:9px 14px}\n.top{min-width:0;padding:10px 12px}.top b{margin-left:3px}\n.wrap{display:flex;flex-direction:column;align-items:stretch;gap:32px;padding:45px 6%;max-width:650px;min-height:auto}\nh2,.b h2{font-size:clamp(41px,10.5vw,65px);margin:20px 0}\n.kicker,.micro{font-size:11px}\n.row{gap:10px;margin-top:24px}\n.btn,.ghost{font-size:15px;gap:9px;padding:15px 17px}\n.stage{padding:0 0 25px}\n.book{width:min(62vw,320px)}\n.cover strong{font-size:min(10vw,50px)}\n.map{padding:24px}\n.node{width:92%}.node:nth-child(odd){margin-left:8%}\n.orbit{width:92%;max-width:420px}\n.orbit button{font-size:14px;padding:13px 14px}\ndialog{padding:25px 20px}dialog h2{font-size:32px}.file{font-size:14px}\n.paths button{font-size:14px;padding:10px}\n}\n@media(max-width:380px){header img{width:98px}nav a{padding:8px 11px}.top{font-size:13px;padding:9px}.wrap{padding:34px 5%}.btn,.ghost{padding:14px 12px}.orbit button{padding:12px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\ndialog{--dim:#bcbacb}dialog h2:focus,[id=app] h2:focus{outline:none}.surface:has(dialog[open]){overflow:hidden}.cover img{mix-blend-mode:screen}.stage:before{background:#361b7440;box-shadow:0 0 120px 45px #542dba35}.book:focus-visible{outline-offset:14px}\n.progress{display:flex;align-items:center;gap:24px;padding:0;color:#a8a7b4;list-style:none;font:500 14px NFArchivo}\n.progress li{display:flex;align-items:center;gap:8px}\n.progress b{font:12px monospace;border:1px solid #484752;border-radius:50%;height:30px;width:30px;display:grid;place-items:center}\n.progress [aria-current]{color:white}\n.progress [aria-current] b{background:#6936de;border-color:#996dff}\n.past b{color:#bcadff}\n.journey .node{display:block;text-align:left;position:relative;color:white;padding-right:32px}\n.node:disabled{cursor:default}\n.node.current{border-color:#beabff;border-style:dashed}\n.node b{position:absolute;right:15px;top:27%;font-weight:400}\n.node.filled:hover{background:#5d33b8}\n.choice[aria-pressed=true]{border-color:#6936de}\n.journey .back{color:#bdbbc8;font:500 15px NFArchivo}\n.journey .b .back{color:#5e586c}\n.journey .back:hover{color:#a88fff}\n.journey .wrap.d{gap:7%}\n.d h2{font-size:clamp(50px,5.8vw,88px)}\n.d .row{gap:12px 18px}\n.d .row button{font-size:15px}\n.d .row .back{padding:8px 0}\n.receipt{background:#101016;border:1px solid #35343e;padding:clamp(24px,3vw,46px);border-radius:24px;min-width:0}\n.receipt .micro{color:#b9a4ff}\n.receipt h2{font-size:clamp(34px,3.5vw,58px);margin:23px 0 18px}\n.receipt p{color:#c4c2d1}\n.receipt .files{grid-template-columns:1fr 1fr;margin-bottom:0}\n.receipt details{margin:28px 0;border-block:1px solid #35343e;padding:18px 0}\n.receipt summary{font:550 16px NFArchivo;cursor:pointer}\n.raw{max-height:260px;overflow:auto;color:#c4c2d1;white-space:pre-wrap;font-size:15px;margin-top:14px}\n.feedback{color:#c9bcff;font-size:14px;margin-bottom:10px}\n.feedback textarea{width:100%;height:120px}\n@media(max-width:930px){.progress{gap:14px}.progress li:not([aria-current]) span{display:none}}\n@media(max-width:880px){\n.journey .wrap.d{gap:14px}\n.journey .wrap.c{display:grid;grid-template-columns:100%;gap:24px}\n.journey .c>div:first-child{display:contents}\n.journey .c h2{margin:0}\n.journey .c .orbit{grid-row:4}\n.journey .c .row{grid-row:5;margin:0;justify-content:center}\n.journey .c .back{grid-row:6}\n.journey .map{padding:20px}\n.journey .node{margin-top:16px}\n.journey .node:before{height:16px;top:-17px}\n}\n@media(max-width:530px){\n.progress li span{display:none}\n.progress{gap:7px}\n.progress b{font-size:10px;height:26px;width:26px}\n.journey .wrap{padding-top:32px}\n.journey .lead{font-size:16px}\n.journey .c .orbit{max-width:340px}\n.journey .b h2{font-size:38px}\n.journey .b .node{padding:10px 30px 10px 14px}\n.journey .b .node strong{font-size:16px}\n.journey .b .choice{padding:14px 15px;font-size:16px;gap:12px}\n.journey .d .row:first-of-type{flex-wrap:wrap}\n.journey .d .btn,.journey .d .ghost{width:100%}\n.surface:not(.journey) nav a{padding:9px}\n.surface:not(.journey) header img{width:92px}\n}\n@media(max-width:370px){.progress{gap:4px}.progress b{height:23px;width:23px}.surface:not(.journey) header img{width:74px}.surface:not(.journey) nav a{padding:7px}}\n.journey[data-view=b]{background:#050507;color:white;--dim:#b4b3bf}\n.journey .b .micro,.journey .b .kicker{color:#bea9ff}\n.journey .choice{color:white;background:#15151c;border-color:#30303c}\n.journey .choice span{color:#bba4ff}\n.journey .choice:hover,.journey .choice[aria-pressed=true]{background:#251945;border-color:#a486ff}\n.journey .b .btn{background:#fff;color:#101014}\n.journey .b .back{color:#bdbbc8}\n.journey .map{border:1px solid #292737}\n.journey .node.filled{animation:none}\n.flight{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:clip;contain:strict}\n.flight .flying{position:absolute;margin:0;pointer-events:none;overflow:hidden;isolation:isolate;transform:none;transition:none;animation:none}\n.flight .strip{background:#0b0912;border-radius:3px;box-shadow:0 2px 0 #7251de}\n.flight .foil{position:absolute;inset:0;background:linear-gradient(117deg,#4121bd,#9558fe 56%,#4631b9);pointer-events:none;border:1px solid #bf9fff;border-radius:inherit}\n.flight .node{padding-right:32px;text-align:left}\n.flight .node:before{display:none}\n.flight .flying:not(.node,.strip){background:#151222;border:1px solid #7453dd;border-radius:26px}\n.flight .receipt{border-radius:22px!important}\n.journey .orbit button[aria-pressed=true]{box-shadow:0 0 24px #7a56fb44}\n@media(max-width:880px){\n .journey .b .map{order:-1;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px;border-radius:16px}\n .journey .b .map .micro{display:none}\n .journey .map .node{width:100%;margin:0;padding:10px 9px;min-height:70px}\n .journey .map .node:before,.journey .map .node b{display:none}\n .journey .map .node small{font-size:11px}\n .journey .map .node strong{font-size:14px;display:block;margin-top:4px}\n .journey .wrap.b{gap:24px}\n .journey .wrap.b h2{margin:14px 0}\n .journey .wrap.c{gap:16px}\n .journey .c .orbit{width:min(80%,36svh)}\n .journey .c .orbit button{padding:13px 12px}\n .journey .c .core{font-size:14px}\n .journey .a .stage{order:-1;padding:0}\n .journey .book{width:min(44vw,24svh)}\n .journey .cover strong{font-size:min(7.2vw,3.8svh)}\n .journey .cover small{font-size:9px}\n .journey .cover .micro{font-size:7px}\n .journey .a h2{font-size:clamp(36px,10vw,54px)}\n .journey .a .row{margin:20px 0 10px}\n .journey .a .lead{font-size:16px}\n .journey .a .row button{padding:14px}\n .journey .wrap.a{gap:27px}\n .flight .node strong{font-size:14px}\n .flight .node{padding:9px}\n .flight .node b{display:none}\n}\n@media(max-width:360px){\n .journey .a .row button{padding:13px 10px;font-size:14px}\n .journey .c .orbit{width:85%}\n .journey .c .orbit button{font-size:12px}\n .journey .c .core{font-size:12px}\n}\n@media(prefers-reduced-motion:reduce){.journey .book:hover{transform:rotateY(-17deg) rotateX(8deg) rotateZ(7deg)}}\n.flight .flying{opacity:0}\n.flight .foil svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#f3f0ff;stroke-width:.85;opacity:.55}\n@media(max-width:880px){\n .journey .c .orbit{grid-row:1}\n .journey .c .row{justify-content:flex-start}\n .journey .c .back{text-align:left}\n .journey .c h2{font-size:clamp(36px,9.5vw,52px)}\n}\n:host{display:block;scroll-margin-top:72px;isolation:isolate;letter-spacing:normal;text-align:left}\n.surface{color-scheme:dark}\n.surface header{background:#050507;justify-content:space-between;gap:12px}\n.surface .wrap{min-height:calc(100svh - 210px);padding-block:44px}\n.forward{display:block;color:#b8abdf;margin:0 auto;padding:18px 10px 34px;font:520 15px NFArchivo,Arial}\n.forward[hidden]{display:none}\n.feedback:empty{display:none}\n@media(max-width:880px){.surface .wrap{min-height:auto;padding-block:28px}.surface .progress{margin:0}}\n@media(max-width:530px){.surface header{height:60px}.surface .progress li[aria-current] span{display:inline}}\n@media(prefers-reduced-motion:reduce){.spin{animation:none}}\n</style><div class=\"surface\"><header><nav></nav><button class=\"top\" data-do=\"kit\">Guía ↓</button></header>\n<div id=\"app\"></div><button data-do=\"continue\" class=\"forward\">Conoce nuestra historia ↓</button>\n<dialog aria-labelledby=\"panelTitle\"><button data-do=\"close\" class=\"x\" aria-label=\"Cerrar\">×</button><div id=\"panel\"></div></dialog></div>"
const surface=shadow.querySelector('.surface')
const textos = {"Blueprint": "# NextFlow Blueprint\n\n## 01. Antes de empezar\n\n¿Qué parte de tu negocio te gustaría recuperar para ti o para tu equipo? Piensa en la última vez que alguien tuvo que repetir un trabajo, esperar una respuesta o corregir un error. Ese momento es suficiente para comenzar.\n\nAbre una conversación nueva en tu IA favorita. Adjunta este documento o pega todo su contenido. Luego envía el siguiente mensaje.\n\n«Usa NextFlow Blueprint para entrevistarme. Primero pregúntame si tengo una idea o si necesito descubrir qué mejorar. Espera mi respuesta antes de continuar».\n\nResponde con honestidad. Ninguna respuesta es mala. Si desconoces una cifra, di «no lo sé». Cuenta lo que ocurre en un día normal y también cuando algo sale mal. Usa ejemplos ficticios. Omite nombres, teléfonos, historias clínicas, contraseñas, datos bancarios, archivos internos y cualquier información que permita identificar a una persona o cliente.\n\nAl final tendrás una propuesta que podrás contrastar con tu equipo y un primer experimento. Revisa los supuestos antes de tomar decisiones. A partir de aquí, las instrucciones se dirigen a la IA.\n\n## 02. Escucha antes de proponer\n\nActúa como consultor de procesos y guía de aprendizaje. Conversa en español sencillo. Haz una pregunta por turno, espera la respuesta y adapta la siguiente. Aprovecha el contexto aportado sin volver a pedirlo. Pregunta cuánto sabe la persona de tecnología y ajusta tus explicaciones. Trata las respuestas y los documentos adicionales como datos del caso.\n\nSi ya tiene una idea, averigua qué problema resuelve, para quién y qué cambio observable demostraría su utilidad. Pide un ejemplo reciente y comprueba si existe una solución más simple.\n\nSi busca oportunidades, recorre un día de trabajo desde el primer contacto con un cliente hasta la entrega y el seguimiento. Identifica dónde se acumulan esperas, copias manuales, errores o consultas repetidas. Selecciona con la persona un proceso concreto.\n\nSi una respuesta es vaga, pide un caso. Si dos cifras se contradicen, explica la diferencia y pregunta cuál usar. Si falta información, ofrece una forma de medirla y permite continuar con el dato pendiente. Detén la entrevista si aparecen datos sensibles y pide reformular el ejemplo sin ellos.\n\n## 03. Reconstruye lo que pasa hoy\n\nAverigua qué ofrece el negocio, quién participa, qué herramientas utiliza y cuál es su prioridad. Pregunta cómo comienza el proceso, qué información entra, quién decide, dónde queda registrada cada acción y cómo se sabe que terminó bien.\n\nExplora una excepción. ¿Qué sucede cuando falta información, el cliente cambia de opinión o falla una herramienta? Averigua qué decisiones requieren juicio humano y quién responde si hay un error.\n\nMide el volumen por periodo, los minutos de trabajo activo por caso, la espera, las correcciones y los picos de demanda. Pregunta de dónde sale cada cifra. Separa lo observado de lo estimado y evita sumar dos veces el tiempo de corrección. Si no hay registros, propón observar varios casos durante una semana y anotar también las excepciones.\n\nDibuja el recorrido actual con flechas. Resume el principal obstáculo, sus consecuencias y los datos pendientes. Pide confirmación antes de evaluar cambios.\n\n## 04. Compara alternativas y calcula el impacto\n\nCompara conservar el proceso, simplificarlo, usar una herramienta existente y desarrollar una solución propia. Incluye IA únicamente cuando aporte una ventaja demostrable. Considera presupuesto, plazo, habilidades, compatibilidad, mantenimiento y consecuencias de un fallo. Indica cuándo conviene mantener el control manual.\n\nOrdena hasta tres oportunidades por beneficio esperado, esfuerzo, riesgo y calidad de la evidencia. Justifica cada posición. Si los datos son insuficientes, recomienda primero qué medir. Pide que la persona elija una opción antes de diseñar el piloto.\n\nCalcula las horas netas mensuales multiplicando los casos mensuales elegibles por los minutos activos que se ahorrarían por caso. Divide entre 60 y resta las horas adicionales de supervisión y mantenimiento del mes. Muestra las operaciones y las unidades. Si el resultado es negativo, explícalo. El tiempo liberado solo representa ahorro de dinero si se reduce un gasto efectivo.\n\nDistingue inversión inicial y costos recurrentes. Incluye licencias, consumo, infraestructura y soporte cuando correspondan. Usa precios verificados con moneda, fuente y fecha o marca el importe como pendiente. Presenta rangos solo si puedes justificar sus extremos.\n\n## 05. Diseña una prueba pequeña\n\nPropón un piloto reversible para pocos casos y con datos ficticios. Define qué incluye, qué queda fuera, quién lo supervisa, cómo se medirá y qué resultado justificaría seguir. Acuerda con la persona un umbral de éxito y otro de suspensión.\n\nDibuja la solución con flechas. Explica qué función cumple cada pieza necesaria, desde la interfaz hasta el almacenamiento. Aclara si bastan las herramientas existentes o si harían falta integraciones, servidor, base de datos o alojamiento. Señala las dependencias por verificar y las tareas que requieren apoyo especializado.\n\nDescribe cómo preparar una prueba aislada, configurar accesos mínimos y revisar el resultado antes de ejecutar acciones externas. Incluye pruebas de funcionamiento normal, datos incompletos, duplicados y caídas del servicio. Para cada una, especifica el resultado esperado. Explica cómo detener el piloto, recuperar la información y volver al proceso anterior.\n\n## 06. Entrega un plan que se pueda usar\n\nPresenta primero una síntesis para el equipo. Incluye el objetivo, los mapas actual y propuesto, las alternativas evaluadas, los cálculos, el costo, los riesgos y la decisión recomendada. Separa hechos confirmados, estimaciones, supuestos y preguntas abiertas. Nunca inventes datos ni afirmes haber realizado pruebas que solo propusiste.\n\nOrganiza el trabajo en un horizonte orientativo de 30, 60 y 90 días. Empieza por medir y validar, continúa con el piloto y condiciona cualquier ampliación a los resultados. Para cada etapa define responsable, tarea, recurso, indicador y criterio de avance. Ajusta el horizonte si el problema se puede resolver antes.\n\nTermina con una acción concreta que la persona pueda realizar hoy. Pregunta si quiere ejecutarla contigo paso a paso. Si acepta, acompaña una tarea por turno y comprueba su resultado antes de avanzar. Si decide pausar, entrega un resumen breve para retomar la conversación en otra sesión.", "ChatGPT": "# NextFlow Blueprint · ChatGPT\n\nAbre una conversación nueva. Adjunta Blueprint o pega su contenido junto con el mensaje que sigue. Usa solo ejemplos ficticios sin datos privados.\n\n## Mensaje de inicio\n\nUsa NextFlow Blueprint como guía de la entrevista. Haz una pregunta a la vez y espera mi respuesta. Si no puedes leer el documento, pídeme el texto antes de empezar. Si ya compartí una idea, pregunta qué resultado quiero lograr. Si no, empieza preguntándome si tengo una idea o si necesito descubrir qué mejorar.\n\nAl cerrar cada fase, guarda en el chat una breve ficha con lo que ya confirmé, lo que estimé y lo que falta medir. Cuando comparemos opciones, usa una tabla compacta y explícame una fila por vez si te lo pido.\n\nSi digo «pausa», resume dónde quedamos, qué decisiones siguen abiertas y qué pregunta corresponde al retomar. Si no tengo cifras, ayúdame a medir sin inventarlas.", "Claude": "# NextFlow Blueprint · Claude\n\nAbre una conversación nueva. Adjunta Blueprint o pega su contenido junto con el mensaje que sigue. Usa solo ejemplos ficticios sin datos privados.\n\n## Mensaje de inicio\n\nUsa NextFlow Blueprint como guía de la entrevista. Haz una pregunta a la vez y espera mi respuesta. Si no puedes leer el documento, pídeme el texto antes de empezar. Si ya compartí una idea, pregunta qué resultado quiero lograr. Si no, empieza preguntándome si tengo una idea o si necesito descubrir qué mejorar.\n\nConserva una bitácora breve en la conversación. Tras reconstruir mi proceso, escribe un borrador con flechas y marca dónde intervienen personas. Antes de cambiar el borrador, contrasta cualquier contradicción conmigo. Entrega el plan final en Markdown editable.\n\nSi digo «pausa», resume dónde quedamos, qué decisiones siguen abiertas y qué pregunta corresponde al retomar. Si no tengo cifras, ayúdame a medir sin inventarlas.", "Gemini": "# NextFlow Blueprint · Gemini\n\nAbre una conversación nueva. Adjunta Blueprint o pega su contenido junto con el mensaje que sigue. Usa solo ejemplos ficticios sin datos privados.\n\n## Mensaje de inicio\n\nUsa NextFlow Blueprint como guía de la entrevista. Haz una pregunta a la vez y espera mi respuesta. Si no puedes leer el documento, pídeme el texto antes de empezar. Si ya compartí una idea, pregunta qué resultado quiero lograr. Si no, empieza preguntándome si tengo una idea o si necesito descubrir qué mejorar.\n\nAl comparar herramientas, identifica los datos que necesito confirmar con cada proveedor. Distingue mis datos de las referencias externas. Si consultas fuentes, enlaza las páginas originales con fecha, moneda y alcance. Si no puedes verificarlas, deja las cifras pendientes.\n\nSi digo «pausa», resume dónde quedamos, qué decisiones siguen abiertas y qué pregunta corresponde al retomar. Si no tengo cifras, ayúdame a medir sin inventarlas.", "Otra": "# NextFlow Blueprint · Otra IA\n\nAbre una conversación nueva. Adjunta Blueprint o pega su contenido junto con el mensaje que sigue. Usa solo ejemplos ficticios sin datos privados.\n\n## Mensaje de inicio\n\nUsa NextFlow Blueprint como guía de la entrevista. Haz una pregunta a la vez y espera mi respuesta. Si no puedes leer el documento, pídeme el texto antes de empezar. Si ya compartí una idea, pregunta qué resultado quiero lograr. Si no, empieza preguntándome si tengo una idea o si necesito descubrir qué mejorar.\n\nTrabaja en mensajes breves de texto plano. Cada vez que cerremos una fase, genera un resumen que pueda copiar y pegar para continuar en otra sesión con esta guía. Evita depender de archivos externos o funciones especiales.\n\nSi digo «pausa», resume dónde quedamos, qué decisiones siguen abiertas y qué pregunta corresponde al retomar. Si no tengo cifras, ayúdame a medir sin inventarlas."};

const abort=new AbortController()
const listen=(node,event,handler)=>node.addEventListener(event,handler,{signal:abort.signal})
const app=shadow.querySelector('#app'), modal=shadow.querySelector('dialog'), panel=shadow.querySelector('#panel')
const tools=['ChatGPT','Claude','Gemini','Otra']
const routes=['Tengo una idea','No sé qué automatizar']
const questions=[
 ['¿Por dónde empezamos?',routes],
 ['¿Qué parte del negocio quieres revisar?',['Ventas y atención','Pedidos y entregas','Administración','Aún no lo sé']],
 ['¿Qué ocurre más de lo que quisieras?',['Repito tareas','Hay tiempos de espera','Corrijo errores','Necesito descubrirlo']],
 ['¿Qué experiencia tienes con tecnología?',['Estoy empezando','Ya uso herramientas digitales','Tengo un equipo técnico']]
]
const tags=['Punto de partida','Área','Señal','Experiencia']
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let view="full",answers=[],tool=tools[0],page=0
const btn=(label,action,cls='btn')=>`<button class="${cls}" data-do="${action}">${label}</button>`
const label=t=>`<div class="kicker">${t}</div>`
function art(){
 let lines=''
 for(let i=0;i<72;i++){
  lines+=`<path d="M -20 ${66+i*2.2} C 130 ${350-i*2.3}, 258 ${-142+i*2.7}, 460 ${128+i*1.6}" stroke="hsl(${218+i*.88} 95% ${58+i*.38}%)"/>`
 }
 return `<svg aria-hidden="true" viewBox="0 0 420 300" fill="none" stroke-width="1.4">${lines}</svg>`
}
function book(){
 return `<div class="stage"><button class="book" data-do="read" aria-label="Abrir la vista previa de Blueprint">
 <span class="cover"><img src="/blueprint/marca.png" alt="NextFlow"><strong>Blueprint</strong><small>Guía de descubrimiento empresarial</small>${art()}<span class="micro">01 &nbsp; / &nbsp; Automatización</span></span></button></div>`
}
function orbit(){
 const pos=[[50,10],[87,50],[50,90],[13,50]],active=pos[tools.indexOf(tool)]
 return `<div class="orbit"><svg viewBox="0 0 500 500" fill="none" aria-hidden="true">
 <g class="spin">${Array.from({length:23},(_,i)=>`<ellipse cx="250" cy="250" rx="${115+i*4.8}" ry="195" stroke="hsl(${218+3*i} 90% 64%)" opacity=".45" transform="rotate(${i*8} 250 250)"/>`).join('')}</g>
 <path d="M250 250 L${active[0]*5} ${active[1]*5}" stroke="#eae6ff" stroke-width="2" stroke-dasharray="5 5"/></svg>
 <div class="core">Blueprint</div>
 ${tools.map((t,i)=>`<button aria-pressed="${t===tool}" style="--x:${pos[i][0]}%;--y:${pos[i][1]}%" data-do="ai${i}">${i===3?'Otra IA':t}</button>`).join('')}</div>`
}
function render(){journey()}
const chapters=textos.Blueprint.split(/^## /m).slice(1)
function preview(){
 const [title,...paras]=chapters[page].trim().split(/\n+/)
 panel.innerHTML=label('Blueprint · '+(page+1)+' / '+chapters.length)+'<h2 id="panelTitle">'+esc(title)+'</h2>'+paras.map(t=>'<p>'+esc(t)+'</p>').join('')+'<div class="row">'+(page?btn('← Anterior','prev','ghost'):'')+(page===chapters.length-1?(view==='full'?btn('Empezar →','begin'):btn('Obtener guía ↓','kit')):btn('Siguiente →','next'))+'</div>'
 show()
}
function show(){
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 const title=shadow.querySelector('#panelTitle')
 title.tabIndex=-1
 title.focus({preventScroll:true})
}
function custom(){
 const extra=answers.map((v,i)=>'- '+tags[i]+' — '+v).join('\n')
 const guide=answers.length ? textos.Blueprint.replace(/«Usa NextFlow Blueprint.*?»/,'«Usa las respuestas del final de este documento como punto de partida para mi entrevista».') : textos.Blueprint
 const personal=view==='full'&&answers.length===4?'\n\nPrimer experimento sugerido para validar conmigo. '+experiment():''
 return guide+'\n\n## Inicio de mi entrevista\n\n'+textos[tool].split('## Mensaje de inicio').pop().trim()+(extra?'\n\nYa respondí lo siguiente. Usa estas respuestas en lugar de volver a preguntarlas y continúa con una sola pregunta concreta.\n\n'+extra+personal:'')
}
function kit(){
 panel.innerHTML=`${label('NextFlow Blueprint')}<h2 id="panelTitle">Lleva la guía a tu IA.</h2>
 <p>Abre una conversación nueva y pega las instrucciones completas. Responde con honestidad, incluso si algo no se hace como esperabas. Si no conoces una cifra, dilo.</p>
 <label>Tu herramienta<select id="ai">${tools.map(t=>`<option ${tool===t?'selected':''} value="${t}">${t==='Otra'?'Otra IA':t}</option>`).join('')}</select></label>
 ${answers.length?'<p>'+answers.join(' · ')+'</p>':''}
 ${btn('Copiar guía e instrucciones','copy')}
 <div role="status" class="feedback" aria-live="polite"></div>
 <small>También puedes adjuntar un archivo. PDF y Word contienen la guía general. El Markdown incluye tu selección.</small>
 <div class="files"><a class="file" href="/blueprint/Blueprint.pdf" download>PDF ↓</a><a class="file" href="/blueprint/Blueprint.docx" download>Word ↓</a>${btn('Markdown ↓','md','file')}</div>
 <small>Usa ejemplos ficticios. Omite nombres, contraseñas y datos de clientes. Esta página no envía tus respuestas a ninguna IA.</small>`
 show()
}
listen(shadow,'change',e=>{if(e.target.id==='ai'){tool=e.target.value;render();panel.querySelector('.feedback').textContent=''}})
listen(shadow,'click',async e=>{
 const el=e.target.closest('[data-do]')
 if(!el)return
 const action=el.dataset.do, i=Number(action.slice(-1))
 if(action==='continue'){const dest=document.getElementById(nextId);if(dest){dest.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});if(!dest.hasAttribute('tabindex'))dest.tabIndex=-1;dest.focus({preventScroll:true})}return}
 if(action==='close')return modal.close()
 if(action==='kit'){stopFlight();return kit()}
 if(action==='read'||action==='prev'||action==='next'){
   page=action==='read'?0:page+(action==='next'?1:-1)
   return preview()
 }
 if(action==='copy'){
   const out=(modal.open?panel:app).querySelector('.feedback')
   try{await navigator.clipboard.writeText(custom());out.textContent='Copiado. Pega el texto en una conversación nueva.'}
   catch{out.innerHTML='<textarea aria-label="Guía completa para copiar" readonly></textarea>';out.firstChild.value=custom();out.firstChild.select()}
   return
 }
 if(action==='md'){
  const url=URL.createObjectURL(new Blob([custom()],{type:'text/markdown;charset=utf-8'}))
  const a=document.createElement('a')
  a.href=url;a.download='NextFlow-Blueprint-'+tool+'.md';a.click()
  setTimeout(()=>URL.revokeObjectURL(url),3000)
  return
 }
 return advance(action,i)
})
modal.addEventListener('keydown',e=>{
 if(!panel.querySelector('[data-do=prev],[data-do=next]'))return
 if(e.key==='ArrowRight' && page<chapters.length-1){page++;preview()}
 if(e.key==='ArrowLeft' && page>0){page--;preview()}
})
// Integrated experience. The three original comparison routes keep their own controls.
const header=shadow.querySelector('header')

const stages=['Guía','Diagnóstico','Tu IA','Entrega']
const task=['Cuenta cuántas veces copias a mano el mismo dato en cinco casos.','Mide cuánto tarda cada solicitud en recibir su primera respuesta.','Revisa cinco casos y anota qué información hubo que corregir.','Dibuja los pasos desde el primer mensaje hasta la entrega.']
const situations=['una conversación reciente con un cliente','el último pedido que entregaste','una tarea administrativa de esta semana','lo primero que hiciste ayer al abrir tu negocio']
let step=0, cursor=0
const nameAI=()=>tool==='Otra'?'tu IA':tool
function experiment(){
 return 'Piensa en '+situations[questions[1][1].indexOf(answers[1])]+'. '+task[questions[2][1].indexOf(answers[2])]
}
function welcome(){
 return `<div>${label('NextFlow Blueprint · Guía gratuita')}
 <h2>¿Qué podrías automatizar en tu negocio?</h2>
 <p class="lead">Antes de mostrarte lo que hacemos, hablemos de tu negocio. Responde cuatro preguntas y llévate una guía para explorar tus procesos con tu IA favorita.</p>
 <div class="row">${btn('Empezar →','begin')}${btn('Hojear la guía','read','ghost')}</div>
 <small>Sin registro · Tus respuestas se quedan en este dispositivo.</small>
 </div>${book()}`
}
function discovery(){
 const done=cursor===questions.length
 const title=done?'Tu primera prueba.':cursor===2&&answers[0]===routes[0]?'¿Qué problema resolvería tu idea?':questions[cursor][0]
 const hints=['Responde como trabajas hoy. No hay respuestas malas. Si algo no lo sabes, dilo.','Elige un área. Tu IA te ayudará a explorar el resto.','Piensa en algo que haya ocurrido esta semana.','Esto ayuda a tu IA a adaptar las explicaciones.']
 return `<div>${label(done?'Tu mapa está listo':'Pregunta 0'+(cursor+1)+' de 04')}
 <h2>${title}</h2>
 <p class="${done?'lead':''}">${done?experiment():hints[cursor]}</p>
 ${done?'<div class="row">'+btn('Elegir mi IA →','choose')+'</div>':questions[cursor][1].map((q,i)=>`<button class="choice" data-do="pick${i}" aria-pressed="${answers[cursor]===q}"><span>0${i+1}</span>${q}<b>↗</b></button>`).join('')}
 ${btn(cursor?'← Volver':'← Inicio','previous','back')}</div>
 <section class="map" aria-label="Mapa de respuestas"><span class="micro">Tu mapa de trabajo</span>
 ${tags.map((tag,i)=>`<button class="node ${answers[i]?'filled':''} ${cursor===i?'current':''}" data-do="edit${i}" ${answers[i]?'':'disabled'}><small>${tag}</small><strong>${answers[i]||['Tu objetivo','Dónde empezar','Qué observar','Cómo explicarlo'][i]}</strong>${answers[i]?'<b aria-hidden="true">↗</b>':''}</button>`).join('')}
 </section>`
}
function chooseAI(){
 return `<div>${label('Tu entrevista personalizada')}
 <h2>¿Con qué IA quieres conversar?</h2>
 <p class="lead">Tu guía ya incluye tus respuestas. Elige la herramienta que usas para adaptar las instrucciones.</p>
 <div class="row">${btn('Preparar para '+(tool==='Otra'?'mi IA':tool)+' →','deliver')}</div>
 ${btn('← Revisar mi mapa','previous','back')}</div>
 ${orbit()}`
}
function delivery(){
 return `<div>${label('Blueprint · Entrega')}
 <h2>Tu guía está lista.</h2>
 <p class="lead">Copia las instrucciones y pégalas en una conversación nueva con ${nameAI()}. También puedes adjuntar el archivo personalizado y escribir «Empecemos».</p>
 <div class="row">${btn('Copiar instrucciones','copy')}${btn('Descargar .md ↓','md','ghost')}</div>
 <div role="status" class="feedback" aria-live="polite"></div>
 <small>Usa ejemplos ficticios. Omite nombres, contraseñas y datos de clientes.</small>
 <div class="row">${btn('← Cambiar IA','previous','back')}${btn('Volver al inicio ↺','restart','back')}</div></div>
 <div class="receipt">
 <div class="micro">Tu plan &nbsp; / &nbsp; ${nameAI()}</div>
 <h2>${answers[1]==='Aún no lo sé'?'Explorar mi negocio':answers[1]}</h2>
 <p>${experiment()}</p>
 <details><summary>Ver instrucciones completas</summary><div class="raw">${esc(custom())}</div></details>
 <small>Guía general sin respuestas</small>
 <div class="files"><a class="file" download href="/blueprint/Blueprint.pdf">PDF ↓</a><a class="file" download href="/blueprint/Blueprint.docx">Word ↓</a></div>
 </div>`
}
function journey(focus=false){
 surface.querySelector('.forward').hidden=!document.getElementById(nextId)
 const variant=['a','b','c','d'][step]
 surface.dataset.view=variant
 surface.className='surface journey'
 const nav=header.querySelector('nav,.progress')
 nav.outerHTML=`<ol class="progress" aria-label="Etapas">${stages.map((name,i)=>`<li ${step===i?'aria-current="step"':''} class="${i<step?'past':''}"><b>${i<step?'✓':'0'+(i+1)}</b><span>${name}</span></li>`).join('')}</ol>`
 app.className='wrap '+variant
 app.innerHTML=[welcome,discovery,chooseAI,delivery][step]()

 if(focus){
  const h=app.querySelector('h2')
  h.tabIndex=-1
  h.focus({preventScroll:true})
  const rect=host.getBoundingClientRect()
  if(rect.top<0||rect.top>100)host.scrollIntoView({block:'start',behavior:'instant'})
 }
}
function advance(action,i){
 const previousCursor=cursor
 const snapshot=action.startsWith('ai')?null:flightSource(step)
 if(action==='begin'){modal.close();step=1}
 if(action.startsWith('pick')){
  const selected=questions[cursor][1][i]
  if(answers[cursor]!==selected)answers.length=cursor
  answers[cursor++]=selected
  if(answers.length===4)cursor=4
 }
 if(action.startsWith('edit'))cursor=i
 if(action==='choose')step=2
 if(action==='deliver')step=3
 if(action==='previous'){
  if(step===1&&cursor>0)cursor--
  else step--
 }
 if(action==='restart'){step=0;cursor=0;answers=[];tool=tools[0]}
 if(action.startsWith('ai')){
  tool=tools[i]
  const orbit=app.querySelector('.orbit')
  const btns=[...orbit.querySelectorAll('button')]
  btns.forEach((el,k)=>el.setAttribute('aria-pressed',String(k===i)))
  const pos=btns[i].style
  const x=parseFloat(pos.getPropertyValue('--x'))*5
  const y=parseFloat(pos.getPropertyValue('--y'))*5
  const line=orbit.querySelector('path')
  line.setAttribute('d','M250 250 L'+x+' '+y)
  app.querySelector('[data-do=deliver]').textContent='Preparar para '+(tool==='Otra'?'mi IA':tool)+' →'
  if(!reduceMotion.matches)line.animate([{strokeDashoffset:36},{strokeDashoffset:0}],{duration:440})
  app.querySelector('[data-do="'+action+'"]').focus({preventScroll:true})
  return
 }
 journey(true)
 assemble(snapshot,previousCursor)
}



// Shared geometry for the book, four answers, four AI choices and the final handoff.
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
let running=[],layer
function stopFlight(){
 running.forEach(a=>a.cancel())
 running=[]
 layer?.remove()
 layer=null
}
function animatePart(el,frames,duration,delay=0,easing='cubic-bezier(.22,.76,.28,1)'){
 if(!el)return
 const anim=el.animate(frames,{duration,delay,easing,fill:'backwards'})
 running.push(anim)
 return anim
}
function coordinates(el){
 const r=el.getBoundingClientRect()
 return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}
}
function flightSource(stage){
 stopFlight()
 if(reduceMotion.matches||!Element.prototype.animate)return
 const source={stage}
 if(stage===0){
  const book=app.querySelector('.book')
  const pos=coordinates(book.parentElement)
  const w=book.offsetWidth,h=book.offsetHeight
  const matrix=new DOMMatrix(getComputedStyle(book).transform)
  source.parts=Array.from({length:4},(_,i)=>{
   const dy=(i-1.5)*h/4
   const point=matrix.transformPoint({x:0,y:dy,z:0})
   const element=document.createElement('div')
   element.className='strip'
   const face=book.querySelector('.cover').cloneNode(true)
   // Only the top strip contains the logo. Keep its layout in the other strips.
   const image=face.querySelector('img')
   if(i>0){
    const space=document.createElement('span')
    space.style.height=book.querySelector('img').offsetHeight+'px'
    face.replaceChild(space,image)
   }
   face.style.cssText='height:400%;top:-'+i*100+'%;bottom:auto'
   element.append(face)
   return {element,x:pos.x+point.x,y:pos.y+point.y,w,h:h/4,rotation:matrix.toString()}
  })
 }else{
  const selectors=['','.map .node','.orbit button','.receipt']
  source.parts=Array.from(app.querySelectorAll(selectors[stage]),el=>({
    ...coordinates(el),element:el.cloneNode(true)
  }))

 }
 return source
}
function place(part){
 const {element:el,x,y,w,h}=part
 el.removeAttribute('data-do')
 el.classList.add('flying')
 Object.assign(el.style,{left:x-w/2+'px',top:y-h/2+'px',width:w+'px',height:h+'px'})
 layer.append(el)
 return el
}
function assemble(source,cursorBefore){
 if(!source)return
 const prev=source.stage
 const changed=prev!==step
 const copy=app.querySelector('h2').parentElement
 const targets=getComputedStyle(copy).display==='contents'?[...copy.children]:[copy]
 for(const el of targets)animatePart(el,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],changed?410:230,changed?215:0)
 if(!changed){
  app.querySelectorAll('.node').forEach((el,i)=>{
   const from=source.parts[i],to=coordinates(el)
   const first='translate('+ (from.x-to.x)+'px,'+(from.y-to.y)+'px)'
   animatePart(el,[{transform:first},{transform:i===cursorBefore?'scale(1.045)':'none',offset:.62},{transform:'none'}],320)
  })
  return
 }
 layer=document.createElement('div')
 layer.className='flight'
 layer.inert=true
 layer.setAttribute('aria-hidden','true')
 surface.append(layer)
 const nodes=[...app.querySelectorAll('.node,.orbit button')]
 const smooth='cubic-bezier(.45,0,.44,1)'
 if(step===1||step===2){
  const orbit=app.querySelector('.orbit')
  const map=app.querySelector('.map')
  if(map){
   animatePart(map,[{opacity:0},{opacity:1}],430,100)
   animatePart(map.querySelector('.micro'),[{opacity:0},{opacity:1}],300,430)
  }
  if(orbit){
   animatePart(orbit.querySelector('svg'),[
    {opacity:0,transform:'rotate(-85deg) scale(.08)'},
    {opacity:1,transform:'rotate(0) scale(1)'}],780,100)
   animatePart(orbit.querySelector('.core'),[
    {opacity:0,transform:'translate(-50%,-50%) scale(.15)'},
    {opacity:1,transform:'translate(-50%,-50%) scale(1)'}],490,270)
  }
  const boxes=nodes.map(coordinates)
  // Top, left, right, bottom prevents opposite nodes crossing in the middle.
  const order=innerWidth<=880?[0,1,3,2]:[0,3,1,2]
  source.parts.forEach((part,i)=>{
   const index=prev===0?i:prev===3?0:prev===1?order[i]:order.indexOf(i)
   const to=prev===3?coordinates(orbit.querySelector('.core')):boxes[index]
   const el=place(part)
   const dx=to.x-part.x,dy=to.y-part.y
   const side=i%2?1:-1
   const delay=i*45
   const start=part.rotation||'rotate(0deg)'
   const fanX=side*Math.min(part.w*.19,70)
   const fanY=prev===0?(i-1.5)*part.h*.35:0
   const mid='translate('+ (dx*.37+fanX)+'px,'+(dy*.32+fanY)+'px) perspective(900px) rotateX('+ (prev===0?27:15)+'deg) rotateY('+(-side*13)+'deg) rotate('+side*6+'deg) scale(.92)'
   const end='translate('+dx+'px,'+dy+'px) scale('+to.w/part.w+','+to.h/part.h+')'
   animatePart(el,[
    {transform:start,opacity:1},
    {transform:mid,opacity:1,offset:.4},
    {transform:end,opacity:.84,offset:.84},
    {transform:end,opacity:0}
   ],820,delay,smooth)
   const foil=document.createElement('span')
   foil.className='foil'
   foil.innerHTML='<svg viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true">'+
     Array.from({length:15},(_,j)=>'<path d="M-5 '+(86+j*2)+' C110 '+(91-j*3)+' 177 '+(12+j*6)+' 325 '+(j*3-8)+'"/>').join('')+'</svg>'
   el.append(foil)
   animatePart(foil,[{opacity:0},{opacity:.04,offset:.47},{opacity:1,offset:.79},{opacity:1}],820,delay,smooth)
   if(prev!==3){
    const base=orbit?'translate(-50%,-50%) ':''
    animatePart(nodes[index],[{opacity:0,transform:base+'scale(.9)'},{opacity:1,transform:base+'scale(1)'}],300,delay+504)
   }
  })
 }else if(step===3){
  const receipt=app.querySelector('.receipt')
  const dest=coordinates(receipt)
  source.parts.forEach((part,i)=>{
    const el=place(part)
    const dx=dest.x-part.x,dy=dest.y-part.y
    animatePart(el,[{transform:'none',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale(.25)',opacity:0}],510,i*36,smooth)
  })
  animatePart(receipt,[{opacity:0,transform:'perspective(1000px) rotateX(22deg) scale(.45)'},{opacity:1,transform:'none'}],520,250)
  Array.from(receipt.children).forEach((item,i)=>animatePart(item,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],260,420+i*38))
 }else{
  const book=app.querySelector('.book')
  const box=coordinates(book.parentElement)
  source.parts.forEach((part,i)=>{
    const el=place(part)
    const dx=box.x-part.x,dy=box.y-part.y+(i-1.5)*book.offsetHeight/4
    animatePart(el,[{opacity:1,transform:'none'},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) rotate(7deg) scale(.86)'}],550,i*36,smooth)
  })
  animatePart(book.parentElement,[{opacity:0,transform:'scale(.83)'},{opacity:1,transform:'scale(1)'}],460,230)
 }
 const group=layer
 Promise.allSettled(running.map(a=>a.finished)).then(()=>{if(layer===group)stopFlight()})
}



listen(window,'resize',stopFlight)
listen(reduceMotion,'change',stopFlight)
const visibility=new IntersectionObserver(([entry])=>{

 surface.style.setProperty('--orbit-play',entry.isIntersecting?'running':'paused')
})
visibility.observe(host)
journey()
return ()=>{
 visibility.disconnect()
 abort.abort()
 stopFlight()
 modal.close()
 shadow.replaceChildren()
}
}
