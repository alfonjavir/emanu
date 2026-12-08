{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const KEY='emanu-eval-v4';
const blank=()=>({kid:null,p:{},r:{},done:{},stars:0,lstars:{},mis:{}});
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||typeof S!=='object'){S=blank();
  try{const o=JSON.parse(localStorage.getItem('evolucion-eval-v3'));if(o&&o.kid){S.kid=o.kid;S.p=o.p||{};for(const k of['p1','p2','p3'])if(o.done&&o.done[k])S.done[k]=1;S.mis=o.mis||{}}}catch(e){}}
for(const k of['p','r','done','lstars','mis'])if(!S[k])S[k]={};S.stars=S.stars||0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const N=()=>S.kid&&S.kid.name?S.kid.name:'tu hijo';
const fx=s=>String(s).replaceAll('{n}',N());
const P1=12,P2=27;

/* ---------- audio: recorded file by code, synthetic voice as fallback ---------- */
const AUD={
adi_13:"Tiene bigotes, dice miau y le gusta tomar leche.",
adi_14:"Es grande, dice muu y nos da leche.",
adi_15:"Nada en el lago, tiene plumas y dice cua cua.",
adi_16:"Tiene una melena grande y dicen que es el rey de la selva.",
adi_17:"Es enorme, tiene orejas grandes y una trompa larga.",
adi_18:"Vuela de flor en flor y hace miel.",
adi_19:"Vive en el mar y tiene ocho brazos.",
adi_20:"Camina muy despacio y lleva su casa en la espalda.",
adi_21:"Tiene el cuello más largo de todos los animales.",
adi_22:"Sale de noche, tiene ojos muy grandes y dice uh uh.",
adi_23:"Es amarillo y largo, y le quitamos la cáscara para comerlo.",
adi_24:"Por fuera es verde y por dentro es roja, con semillas negras.",
adi_25:"Es amarillo, es muy ácido y sirve para hacer limonada.",
adi_26:"Lo hacen en la panadería y lo comemos en el desayuno.",
adi_27:"Lo pone la gallina y por dentro tiene una yema amarilla.",
adi_28:"Tiene velas encima y la comemos en los cumpleaños.",
adi_29:"Es anaranjada, crece debajo de la tierra y al conejo le encanta.",
adi_30:"Tiene granos amarillos y con él se hace el canguil.",
adi_31:"Tiene cuatro ruedas y un volante, y nos lleva por la calle.",
adi_32:"Vuela con unas aspas que giran encima de él.",
adi_33:"Flota en el agua y lleva personas por el mar.",
adi_34:"Va sobre rieles y tiene muchos vagones.",
adi_35:"Es grande, lleva a muchas personas y para en cada parada.",
adi_36:"Brilla de noche en el cielo y se ve pequeña porque está muy lejos.",
adi_37:"Es blanca y suave, flota en el cielo y a veces trae lluvia.",
adi_38:"Sale después de la lluvia y tiene muchos colores.",
adi_39:"Tiene tronco, ramas y hojas, y nos da sombra.",
adi_40:"Es una montaña que a veces echa humo y fuego.",
adi_41:"Es redonda, rebota y con ella jugamos fútbol.",
adi_42:"Lo golpeas con dos palitos y hace pum pum.",
adi_43:"Tiene cuerdas y con ella tocamos canciones.",
adi_44:"Tiene hojas con letras y dibujos, y nos cuenta historias.",
adi_45:"En ella dormimos todas las noches.",
cue_4:"Martina fue a la granja de su abuelo. Allí vio una vaca, tres gallinas y una oveja blanca. La oveja se escondió detrás del establo porque tenía miedo del perro. Martina le dio pasto y la oveja se acercó despacito. Desde ese día, la oveja sigue a Martina por toda la granja.",
cue_4_p1:"¿A dónde fue Martina?",
cue_4_p2:"¿De qué color era la oveja?",
cue_4_p3:"¿Qué le dio Martina a la oveja?",
cue_4_p4:"¿Por qué se escondió la oveja?",
cue_4_p5:"¿Por qué la oveja ahora sigue a Martina?",
cue_5:"Mateo quería preparar una ensalada de frutas para su mamá. Con ayuda de su papá, cortó una sandía, un mango y unas uvas. Se le olvidaron los limones, así que corrió a la tienda. Cuando su mamá llegó del trabajo, encontró la mesa lista y le dio un abrazo muy fuerte.",
cue_5_p1:"¿Qué quería preparar Mateo?",
cue_5_p2:"¿Quién le ayudó a cortar las frutas?",
cue_5_p3:"¿Qué se le olvidó?",
cue_5_p4:"¿Por qué corrió a la tienda?",
cue_5_p5:"¿Por qué la mamá le dio un abrazo?",
cue_6:"Sofía miraba el cielo con su telescopio. Esa noche vio la luna llena y un planeta con anillos. De pronto, una estrella fugaz cruzó el cielo. Sofía cerró los ojos y pidió un deseo: ser astronauta. Al día siguiente dibujó un cohete y lo pegó en la pared de su cuarto.",
cue_6_p1:"¿Con qué miraba Sofía el cielo?",
cue_6_p2:"¿Cómo estaba la luna?",
cue_6_p3:"¿Qué dibujó Sofía al día siguiente?",
cue_6_p4:"¿Por qué Sofía cerró los ojos?",
cue_6_p5:"¿Por qué dibujó un cohete?",
cue_7:"Daniel plantó una semilla de girasol en una maceta. Todos los días le ponía un poco de agua y la dejaba junto a la ventana, donde entraba el sol. Una semana después salió una hojita verde. Al mes, el girasol ya era más alto que Daniel. Su hermana le tomó una foto para mostrarla en la escuela.",
cue_7_p1:"¿Qué plantó Daniel?",
cue_7_p2:"¿Dónde dejaba la maceta?",
cue_7_p3:"¿Quién le tomó una foto?",
cue_7_p4:"¿Por qué dejaba la maceta junto a la ventana?",
cue_7_p5:"¿Por qué creció tanto el girasol?",
cue_8:"Valentina y Nico jugaban con una cometa en el parque. El viento soplaba fuerte y la cometa subió muy alto. De repente, el hilo se enredó en un árbol. Nico quería jalar con fuerza, pero Valentina le dijo que esperaran. El viento cambió y la cometa se soltó sola. Los dos saltaron de alegría.",
cue_8_p1:"¿Con qué jugaban Valentina y Nico?",
cue_8_p2:"¿Dónde se enredó el hilo?",
cue_8_p3:"¿Qué hicieron al final?",
cue_8_p4:"¿Por qué la cometa subió tan alto?",
cue_8_p5:"¿Por qué fue bueno esperar?",
cue_9:"En la clase de Lucas, la maestra leía un cuento sobre un dinosaurio. Lucas quería hablar, pero levantó la mano y esperó su turno. Cuando la maestra le dio la palabra, Lucas contó que había visto un dinosaurio gigante en el museo. Todos aplaudieron y la maestra le puso una estrella en el cuaderno.",
cue_9_p1:"¿Sobre qué era el cuento?",
cue_9_p2:"¿Qué hizo Lucas antes de hablar?",
cue_9_p3:"¿Dónde vio Lucas el dinosaurio?",
cue_9_p4:"¿Por qué la maestra le dio la palabra?",
cue_9_p5:"¿Por qué le pusieron una estrella?",
cue_10:"Paula fue a la playa con su familia. En la arena encontró un cangrejo que caminaba de lado. Su papá le explicó que el cangrejo vive cerca del mar. Paula lo miró un rato y luego lo dejó ir junto a las olas. Después hizo un castillo de arena con una bandera.",
cue_10_p1:"¿A dónde fue Paula?",
cue_10_p2:"¿Cómo caminaba el cangrejo?",
cue_10_p3:"¿Qué hizo Paula después?",
cue_10_p4:"¿Por qué Paula dejó ir al cangrejo junto a las olas?",
cue_10_p5:"¿Por qué el papá le explicó sobre el cangrejo?",
cue_11:"Samuel escuchó una sirena en la calle. Era una ambulancia que iba muy rápido. Los carros se movieron a un lado para dejarla pasar. La mamá de Samuel le explicó que la ambulancia lleva a las personas enfermas al hospital. Samuel dijo que de grande quiere manejar una ambulancia para ayudar a la gente.",
cue_11_p1:"¿Qué escuchó Samuel?",
cue_11_p2:"¿Qué hicieron los carros?",
cue_11_p3:"¿A dónde lleva la ambulancia a las personas enfermas?",
cue_11_p4:"¿Por qué los carros se movieron a un lado?",
cue_11_p5:"¿Por qué Samuel quiere manejar una ambulancia?",
cue_12:"La abuela de Emilio hace pan los domingos. Emilio mezcla la harina con agua y la abuela amasa. Mientras el pan se cocina en el horno, la casa huele delicioso. Emilio espera sin abrir el horno, porque la abuela le enseñó que si lo abre, el pan no crece. Al final comen pan caliente con chocolate.",
cue_12_p1:"¿Qué día hace pan la abuela?",
cue_12_p2:"¿Qué mezcla Emilio?",
cue_12_p3:"¿Con qué comen el pan?",
cue_12_p4:"¿Por qué Emilio no abre el horno?",
cue_12_p5:"¿Por qué la casa huele delicioso?",
cue_13:"Ana y su papá subieron a una montaña muy alta. Hacía frío, así que Ana llevaba gorro y guantes. Desde arriba vieron un volcán con nieve en la punta. Ana estaba cansada, y su papá le dijo que descansaran un poco y tomaran agua. Después siguieron caminando y llegaron a una laguna azul.",
cue_13_p1:"¿A dónde subieron Ana y su papá?",
cue_13_p2:"¿Qué tenía el volcán en la punta?",
cue_13_p3:"¿A dónde llegaron al final?",
cue_13_p4:"¿Por qué Ana llevaba gorro y guantes?",
cue_13_p5:"¿Por qué descansaron un poco?",
cue_14:"Rosa armó un robot con cajas de cartón. Le puso dos botones como ojos y una tapa como nariz. Cuando lo terminó, el robot no se movía. Rosa se puso triste, pero su hermano le dijo que podían jugar a que el robot hablaba. Rosa le puso una voz chistosa al robot y jugaron toda la tarde.",
cue_14_p1:"¿Con qué armó Rosa el robot?",
cue_14_p2:"¿Qué usó para los ojos?",
cue_14_p3:"¿Quién jugó con Rosa?",
cue_14_p4:"¿Por qué Rosa se puso triste?",
cue_14_p5:"¿Por qué jugaron toda la tarde?",
cue_15:"Gabriel encontró un pollito mojado debajo de la lluvia. Lo envolvió en una toalla y lo puso cerca de una lámpara para que se calentara. Al rato, el pollito empezó a piar y a caminar. Gabriel buscó a la gallina por todo el patio y la encontró detrás de la casa. El pollito corrió hacia su mamá.",
cue_15_p1:"¿Qué encontró Gabriel?",
cue_15_p2:"¿Con qué lo envolvió?",
cue_15_p3:"¿Dónde estaba la gallina?",
cue_15_p4:"¿Por qué lo puso cerca de la lámpara?",
cue_15_p5:"¿Por qué el pollito corrió?",
gen_primera_vez:'Hola, soy Brotito. Soy una semillita y voy a crecer contigo. Cada vez que juegues, yo creceré un poquito. ¡Empecemos!',
gen_hola_01:'¡Hola! Soy Brotito. Qué alegría verte.',gen_hola_02:'¡Volviste! Te estaba esperando.',gen_hola_04:'¡Hola otra vez! Hoy vamos a crecer juntos.',
fb_bien_01:'¡Muy bien!',fb_bien_02:'¡Eso es!',fb_bien_03:'¡Lo lograste!',fb_bien_04:'¡Excelente!',fb_bien_05:'¡Sí, correcto!',fb_bien_06:'¡Qué bien lo hiciste!',fb_bien_07:'¡Bravo!',fb_bien_08:'¡Genial!',fb_bien_09:'¡Perfecto!',fb_bien_10:'¡Así se hace!',
fb_racha_3:'¡Tres seguidas! Estás en racha.',fb_racha_5:'¡Cinco seguidas! ¡Imparable!',fb_esfuerzo_02:'Estás trabajando muy bien.',fb_mitad:'¡Ya vamos por la mitad!',fb_ultima:'¡Esta es la última!',
gen_practica:'Primero vamos a practicar.',fb_ayuda_01:'Te ayudo: esta es la correcta. ¡Ahora ya la conoces!',fb_ayuda_02:'No pasa nada. Mira, era esta.',gen_ahora_de_verdad:'¡Muy bien! Ahora vamos de verdad.',
fin_leccion_01:'¡Terminaste la lección!',fin_leccion_02:'¡Lección completa! Qué orgulloso estoy de ti.',fin_leccion_03:'¡Listo! Lo hiciste genial.',est_3:'¡Ganaste tres estrellas! ¡Wow!',
crece_1_brote:'¡Mira! Salí de la tierra. ¡Ya soy un brote!',crece_2_plantita:'¡Me crecieron hojitas nuevas! Ahora soy una plantita.',crece_3_capullo:'¡Tengo un capullo! Algo bonito va a pasar.',crece_4_flor:'¡Florecí! Gracias por ayudarme a crecer.',
premio_cerca:'¡Ya casi llegas a tu premio! Solo faltan unas estrellas.',premio_ganado:'¡Llenaste la barra de estrellas! Ganaste tu premio. ¡Corre a contarle a papá o a mamá!',
adulto_mision:'Llama a un adulto: hay una misión para jugar juntos en casa.',dia_completo_01:'¡Terminaste las actividades de hoy!',
ev_bienvenida:'Hoy vamos a jugar unos juegos para conocerte. Algunos son fáciles y otros difíciles. No importa si algo te cuesta: todos los juegos sirven para aprender.',
ev_dia2:'Hoy jugaremos con letras y sonidos. ¡Abre bien las orejas!',ev_dia3:'Hoy es el día de leer. ¡Vamos a descubrir palabras!',ev_dia4:'Hoy vamos a entrenar los ojos y la memoria. ¡Atento!',
ev_fin_total:'¡Terminaste todos los juegos! Ahora ya te conozco mucho mejor. Llama a papá o a mamá para que vean lo que lograste.',
ev_let_intro:'Vas a escuchar el sonido de una letra. Toca la letra que suena así.',ev_let_ejemplo:'Mira, escucha: aaa. ¿Cuál suena aaa? ¡Esta! La a. Ahora tú.',ins_letra:'Toca la letra que suena...',
ev_son_intro:'Ahora vamos a jugar con los sonidos de las palabras.',ins_palmadas:'Escucha la palabra y toca cuántas palmadas tiene...',ev_son_palmadas_ejemplo:'Por ejemplo, luna: lu... na. ¡Dos palmadas! Ahora tú.',
ins_rima:'Toca el dibujo que termina igual que...',ev_son_rima_ejemplo:'Por ejemplo, gato y pato terminan igual: gaaato, paaato. ¡Riman!',
ins_inicial:'Toca el dibujo que empieza con el sonido...',ev_son_inicial_ejemplo:'Por ejemplo, mmmano empieza con mmm.',
ins_quitar:'Escucha bien y toca la respuesta correcta.',ev_son_quitar_ejemplo:'Por ejemplo: si a casa le quito ca, queda sa.',
ev_son_quitar_1:'Si a pelota le quito pe, ¿qué queda?',ev_son_quitar_2:'Si a camisa le quito ca, ¿qué queda?',ev_son_quitar_3:'Si a tomate le quito te, ¿qué queda?',
ins_unir:'Escucha estos sonidos, júntalos y toca el dibujo...',ev_son_unir_ejemplo:'Por ejemplo: p... a... n. ¡Pan! Ahora tú.',
ev_ran_intro:'Vamos a decir colores en voz alta. Primero repítelos conmigo.',ev_ran_listo:'Ahora toca empezar y di todos los colores sin parar, fila por fila, lo más rápido que puedas. Cuando termines, toca el botón terminé.',ev_ran_fin:'¡Qué rápido! Muy bien.',
ev_lee_intro:'Lee la palabra con tus ojitos y toca su dibujo. Tienes un minuto. ¡Lee todas las que puedas!',ev_lee_ejemplo:'Por ejemplo, aquí dice sol. Toco el sol. Ahora tú.',ev_tiempo:'¡Se acabó el tiempo!',
ev_mag_intro:'Estas son palabras mágicas de un planeta lejano. No significan nada. Escucha la palabra y toca cómo se escribe.',ev_mag_ejemplo:'Por ejemplo: lato. ¿Cuál dice lato? ¡Esta!',ins_magica:'Toca la palabra mágica...',
ev_frase_intro:'Lee la frase con tus ojitos. Le falta una palabra. Toca la palabra que hace que la frase tenga sentido.',ev_frase_ejemplo:'Por ejemplo: el perro come un... hueso. ¡El perro come un hueso!',
ev_est_intro:'Cuando veas una estrella, ¡tócala rápido! Pero si ves una nube, no toques nada.',ev_est_practica:'Practiquemos un poquito.',ev_est_freno:'¡Ups, era una nube! Frena tu dedito.',ev_est_real:'Ahora va de verdad. Ya no te voy a ayudar. ¡Concéntrate!',
ev_hoja_intro:'Busca todas las hojas verdes y tócalas. Solo las hojas verdes. ¡No toques las otras figuras!',ev_hoja_tip:'Busca como cuando lees: de izquierda a derecha, fila por fila.',
ev_num_intro:'Voy a decir unos números. Escucha bien y tócalos en el mismo orden.',ev_num_ejemplo:'Por ejemplo: tres... siete. Toco el tres y luego el siete.',ev_num_reves:'¡Ahora es más difícil! Toca los números al revés, empezando por el último.',ev_num_reves_ejemplo:'Por ejemplo: dos... cinco. Al revés es cinco y luego dos.',ev_num_mas:'¡Muy bien! Ahora con un número más.'};
const FON={a:'aaa',e:'eee',i:'iii',o:'ooo',u:'uuu',m:'mmm',p:'p',s:'sss',l:'lll',t:'t',n:'nnn',d:'d',r:'r',f:'fff',b:'b',ch:'ch',g:'g',j:'jjj',k:'k'};
const LETX={a:['a','avión'],e:['e','elefante'],i:['i','iguana'],o:['o','oso'],u:['u','uva'],m:['mmm','mano'],s:['sss','sol'],l:['ele','luna'],f:['fff','foca'],n:['ene','nube'],p:['pe','pato'],t:['te','tomate'],d:['de','dedo'],b:['be','barco'],c:['ca','casa'],qu:['que','queso'],r:['erre suave','pera'],rr:['rrr','perro'],g:['ga','gato'],j:['jota','jirafa'],ch:['che','chocolate'],nn:['eñe','piña'],ll:['elle','llave'],y:['ye','yoyo'],h:['La hache no suena','helado']};
const LK={k:'c','ñ':'nn',y:'ll'};const letK=x=>LK[x]||x;const letC=x=>'let_'+letK(x);
const LEXW={a:'avion',o:'oso',u:'uva',m:'mano',s:'sol',l:'luna',n:'nube',p:'pato',t:'tomate',b:'barco',c:'casa',qu:'queso',r:'pera',rr:'perro',g:'gato',ch:'chocolate',nn:'pina',ll:'llave',h:'helado',e:'elefante'};
const notEx=(x,pool)=>pool.filter(w=>w!==LEXW[letK(x)]);
const NUMS=['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'];
const SEG={oso:'o. s. o.',mano:'m. a. n. o.',mono:'m. o. n. o.',sol:'s. o. l.',luna:'l. u. n. a.'};
const SEP={tigre:"ti, gre.",cerdo:"cer, do.",pollo:"po, llo.",ballena:"ba, lle, na.",pulpo:"pul, po.",abeja:"a, be, ja.",loro:"lo, ro.",zorro:"zo, rro.",lobo:"lo, bo.",oveja:"o, ve, ja.",jirafa:"ji, ra, fa.",gallina:"ga, lli, na.",sopa:"so, pa.",limon:"li, món.",coco:"co, co.",galleta:"ga, lle, ta.",torta:"tor, ta.",zanahoria:"za, na, ho, ria.",papa:"pa, pa.",cereza:"ce, re, za.",mango:"man, go.",carro:"ca, rro.",moto:"mo, to.",planeta:"pla, ne, ta.",montana:"mon, ta, ña.",ola:"o, la.",girasol:"gi, ra, sol.",tambor:"tam, bor.",robot:"ro, bot.",dado:"da, do.",guitarra:"gui, ta, rra.",cometa:"co, me, ta.",sol:'sol',luna:'lu. na.',casa:'ca. sa.',mariposa:'ma. ri. po. sa.'};
const txt=c=>{if(AUD[c])return AUD[c];const [k,...r]=c.split('_'),v=r.join('_');
  if(k==='fon')return FON[v]||v;if(k==='let'&&LETX[v])return v==='h'?'La hache no suena, como en helado.':LETX[v][0]+', de '+LETX[v][1]+'.';if(k==='num')return NUMS[+v];if(k==='seg')return SEG[v]||v;
  if(k==='pal')return v.endsWith('_sep')?(SEP[v.slice(0,-4)]||v.slice(0,-4)):(PIC[v]?PIC[v][1]:v);
  if(k==='col'||k==='opt'||k==='pse')return v;return c};
let VOICE=null;const pickVoice=()=>{try{const vs=speechSynthesis.getVoices();VOICE=vs.find(v=>/es[-_](EC|419|MX|US|CO|PE)/i.test(v.lang))||vs.find(v=>/^es/i.test(v.lang))||null}catch(e){}};
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
let tok=0,curAudio=null;
function stopAudio(){tok++;try{if(curAudio){curAudio.pause();curAudio=null}}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function sayP(t,rate){return new Promise(res=>{let ok=false;const fin=()=>{if(!ok){ok=true;res()}};try{const u=new SpeechSynthesisUtterance(t);u.lang=VOICE?VOICE.lang:'es-ES';if(VOICE)u.voice=VOICE;u.rate=rate;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u)}catch(e){}setTimeout(fin,900+t.length*75)})}
const SEGF={oso:'o s o',mano:'m a n o',mono:'m o n o',sol:'s o l',luna:'l u n a'};
function playOne(code,my){return new Promise(res=>{if(my!==tok)return res();if(code.startsWith('seg_')&&SEGF[code.slice(4)]){(async()=>{for(const p of SEGF[code.slice(4)].split(' ')){if(my!==tok)break;await playOne('fon_'+p,my);await new Promise(r=>setTimeout(r,380))}res()})();return}const t=txt(code),rate=/^(fon|seg|num|pse|opt|pal)_/.test(code)?.7:.9;let ok=false;const fin=()=>{if(!ok){ok=true;res()}};
  try{const a=new Audio('audio/'+code+'.mp3');curAudio=a;if(S&&S.prog&&pf('speech')){a.preservesPitch=true;a.playbackRate=.9}a.onended=fin;a.onerror=()=>{if(my===tok)sayP(t,rate).then(fin);else fin()};const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{if(!ok&&my===tok)sayP(t,rate).then(fin)})}catch(e){sayP(t,rate).then(fin)}})}
async function play(codes,gap=250){stopAudio();const my=tok;for(const c of [].concat(codes)){if(my!==tok)return;await playOne(c,my);await new Promise(r=>setTimeout(r,gap))}}
const praise=()=>play(pick(['fb_bien_01','fb_bien_02','fb_bien_03','fb_bien_04','fb_bien_05','fb_bien_06','fb_bien_07','fb_bien_08','fb_bien_09','fb_bien_10']));
let AC=null;
function tone(ok=true){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;(ok?[660,880]:[330,262]).forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.09);g.gain.exponentialRampToValueAtTime(ok?.16:.08,t+i*.09+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.09+.25);o.connect(g).connect(AC.destination);o.start(t+i*.09);o.stop(t+i*.09+.3)})}catch(e){}}
function fanfare(){if(pf('calm'))return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;[523,659,784,1047].forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.12);g.gain.exponentialRampToValueAtTime(.16,t+i*.12+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.12+.4);o.connect(g).connect(AC.destination);o.start(t+i*.12);o.stop(t+i*.12+.45)})}catch(e){}}
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(){if(RM||pf('calm'))return;const c=$('#confetti'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=['#8fd9b3','#2f9e6e','#f5b83d','#ff9f7a','#9fd0f6','#cdbcff'];
  const P=Array.from({length:120},()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,r:Math.random()*7+4,c:pick(cols),a:Math.random()*6}));let f=0;
  const step=()=>{x.clearRect(0,0,c.width,c.height);for(const p of P){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.a+=.15;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()}if(++f<120)requestAnimationFrame(step);else x.clearRect(0,0,c.width,c.height)};step()}

/* ---------- art ---------- */
const STAGES=['Semilla','Brote','Plantita','Capullo','Flor','Arbusto florido','Árbol con frutos','Árbol de estrellas'];
const stage=()=>{const d=LESS.filter(l=>S.done[l.id]).length;const ev=Math.min(4,Math.floor(d/3));const ps=S.prog?S.prog.sessions:0;return Math.max(ev,ps>=30?7:ps>=15?6:ps>=5?5:0)};
function MASCOT(sz=96,st=stage()){const L=10+st*9,top=62-L;let lv='';
  for(let k=0;k<=Math.min(st,2);k++){const y=62-L*(k+1)/(Math.min(st,2)+1.4),s=1-k*.12;lv+=`<path d="M50 ${y}c-6-9-16-12-24-10 2 9 12 13 24 10z" fill="#5cc28f" style="transform-origin:50px ${y}px;transform:scale(${s})"/><path d="M50 ${y}c6-9 16-12 24-10-2 9-12 13-24 10z" fill="#8fd9b3" style="transform-origin:50px ${y}px;transform:scale(${s})"/>`}
  const fl=st>=3?`<g transform="translate(50 ${top})">${[0,72,144,216,288].map(a=>`<ellipse rx="${st>=4?8:5}" ry="${st>=4?5:3.5}" cx="${st>=4?8:5}" fill="${st>=4?'#ff9fb8':'#ffc2d1'}" transform="rotate(${a})"/>`).join('')}<circle r="${st>=4?5.5:3.5}" fill="#f5b83d"/></g>`:'';
  const extra=(st>=5?`<circle cx="27" cy="${top+14}" r="4" fill="#ff9fb8"/><circle cx="73" cy="${top+14}" r="4" fill="#ff9fb8"/>`:'')+(st>=6?`<circle cx="33" cy="${top+26}" r="4.5" fill="#ff7a45"/><circle cx="67" cy="${top+26}" r="4.5" fill="#ff7a45"/>`:'')+(st>=7?`<path transform="translate(41 ${top-22}) scale(.38)" d="${STARP}" fill="#f5b83d"/>`:'');
  const seed=st===0?`<ellipse cx="50" cy="${top+2}" rx="5" ry="7" fill="#c98a4b"/>`:'';
  return `<svg width="${sz}" height="${sz*1.33}" viewBox="0 -18 100 133" aria-hidden="true"><path d="M50 62V${top+4}" stroke="#2f9e6e" stroke-width="4" stroke-linecap="round"/>${lv}${seed}${fl}${extra}<ellipse cx="50" cy="84" rx="34" ry="29" fill="#ffd8a8"/><ellipse cx="50" cy="88" rx="34" ry="25" fill="#ffc98a"/><ellipse cx="40" cy="68" rx="10" ry="6" fill="#fff3e0" opacity=".7"/><circle cx="38" cy="81" r="6" fill="#173a30"/><circle cx="62" cy="81" r="6" fill="#173a30"/><circle cx="40" cy="79" r="2" fill="#fff"/><circle cx="64" cy="79" r="2" fill="#fff"/><circle cx="28" cy="91" r="5" fill="#ff9f7a" opacity=".55"/><circle cx="72" cy="91" r="5" fill="#ff9f7a" opacity=".55"/><path d="M42 93q8 8 16 0" stroke="#173a30" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`}
const STARP='M24 4l6 13 14 1-11 9 4 14-13-8-13 8 4-14L4 18l14-1z';
const starSvg=(on=true)=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${STARP}" fill="${on?'#f5b83d':'none'}" stroke="${on?'#cf8f12':'#c3d2cb'}" stroke-width="3" stroke-linejoin="round"/></svg>`;
const GIFT='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="10" width="18" height="11" rx="2" fill="#f07c55"/><rect x="2" y="7" width="20" height="4" rx="1.5" fill="#ff9f7a"/><path d="M12 7v14" stroke="#fff" stroke-width="2"/><path d="M12 7c-2-4-6-4-6-1s4 1 6 1c2 0 6 2 6-1s-4-3-6 1z" fill="none" stroke="#c75a37" stroke-width="1.6"/></svg>';
const IC={
 eye:'<path d="M3 24s8-12 21-12 21 12 21 12-8 12-21 12S3 24 3 24z" fill="#fff"/><circle cx="24" cy="24" r="7" fill="#173a30"/><circle cx="26" cy="22" r="2" fill="#fff"/>',
 bolt:'<path d="M27 4 10 27h12l-3 17 19-25H26z" fill="#fff"/>',
 home:'<path d="M6 22 24 7l18 15v19H30V30H18v11H6z" fill="#fff"/>',
 aa:'<text x="24" y="34" text-anchor="middle" font-family="Baloo 2,Nunito" font-weight="800" font-size="28" fill="#fff">Aa</text>',
 wave:'<rect x="6" y="18" width="5" height="12" rx="2.5" fill="#fff"/><rect x="15" y="10" width="5" height="28" rx="2.5" fill="#fff"/><rect x="24" y="14" width="5" height="20" rx="2.5" fill="#fff"/><rect x="33" y="6" width="5" height="36" rx="2.5" fill="#fff"/>',
 dots:'<circle cx="14" cy="16" r="7" fill="#ff8b8b"/><circle cx="34" cy="16" r="7" fill="#fff3a0"/><circle cx="14" cy="34" r="7" fill="#b8f0c8"/><circle cx="34" cy="34" r="7" fill="#fff"/>',
 book:'<path d="M5 10c7-2 13-1 19 3v28c-6-4-12-5-19-3zM43 10c-7-2-13-1-19 3v28c6-4 12-5 19-3z" fill="#fff"/>',
 spark:'<path d="M24 4l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" fill="#fff"/>',
 tale:'<rect x="9" y="6" width="30" height="36" rx="4" fill="#fff"/><path d="M15 15h18M15 22h18M15 29h12" stroke="#f07c55" stroke-width="3" stroke-linecap="round"/>',
 star:`<path d="${STARP}" fill="#fff"/>`,
 hunt:'<circle cx="20" cy="20" r="11" fill="none" stroke="#fff" stroke-width="5"/><path d="M28 28l12 12" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
 num:'<text x="24" y="34" text-anchor="middle" font-family="Baloo 2,Nunito" font-weight="800" font-size="24" fill="#fff">123</text>',
 tro:'<path d="M14 6h20v8a10 10 0 0 1-20 0z" fill="#fff"/><path d="M14 9H6c0 7 4 10 9 10M34 9h8c0 7-4 10-9 10" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M20 26h8v8h6v6H14v-6h6z" fill="#fff"/>',
 lock:'<rect x="12" y="21" width="24" height="19" rx="4" fill="currentColor" opacity=".5"/><path d="M17 21v-5a7 7 0 0 1 14 0v5" stroke="currentColor" stroke-width="4" fill="none" opacity=".5"/>'};
const ico=k=>`<svg viewBox="0 0 48 48" aria-hidden="true">${IC[k]}</svg>`;
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
/* picture bank: code -> [emoji, word] */
const PIC={leon:["🦁", "león"],tigre:["🐯", "tigre"],cerdo:["🐷", "cerdo"],pollo:["🐥", "pollo"],ballena:["🐋", "ballena"],delfin:["🐬", "delfín"],pulpo:["🐙", "pulpo"],abeja:["🐝", "abeja"],loro:["🦜", "loro"],buho:["🦉", "búho"],zorro:["🦊", "zorro"],lobo:["🐺", "lobo"],oveja:["🐑", "oveja"],jirafa:["🦒", "jirafa"],cangrejo:["🦀", "cangrejo"],gallina:["🐔", "gallina"],ardilla:["🐿️", "ardilla"],pinguino:["🐧", "pingüino"],dinosaurio:["🦕", "dinosaurio"],arroz:["🍚", "arroz"],sopa:["🍲", "sopa"],limon:["🍋", "limón"],sandia:["🍉", "sandía"],coco:["🥥", "coco"],galleta:["🍪", "galleta"],torta:["🎂", "torta"],maiz:["🌽", "maíz"],zanahoria:["🥕", "zanahoria"],papa:["🥔", "papa"],cereza:["🍒", "cereza"],mango:["🥭", "mango"],carro:["🚗", "carro"],bus:["🚌", "bus"],moto:["🛵", "moto"],camion:["🚚", "camión"],tractor:["🚜", "tractor"],helicoptero:["🚁", "helicóptero"],planeta:["🪐", "planeta"],ambulancia:["🚑", "ambulancia"],volcan:["🌋", "volcán"],montana:["⛰️", "montaña"],ola:["🌊", "ola"],cactus:["🌵", "cactus"],hongo:["🍄", "hongo"],lluvia:["🌧️", "lluvia"],nieve:["❄️", "nieve"],arcoiris:["🌈", "arcoíris"],girasol:["🌻", "girasol"],tambor:["🥁", "tambor"],robot:["🤖", "robot"],dado:["🎲", "dado"],guitarra:["🎸", "guitarra"],cometa:["🪁", "cometa"],trompeta:["🎺", "trompeta"],sol:['☀️','sol'],pan:['🍞','pan'],pez:['🐟','pez'],flor:['🌸','flor'],tren:['🚂','tren'],pie:['🦶','pie'],luz:['💡','luz'],casa:['🏠','casa'],luna:['🌙','luna'],pato:['🦆','pato'],gato:['🐱','gato'],perro:['🐶','perro'],mano:['✋','mano'],oso:['🐻','oso'],uva:['🍇','uva'],pera:['🍐','pera'],pina:['🍍','piña'],fresa:['🍓','fresa'],nube:['☁️','nube'],taza:['☕','taza'],vaca:['🐄','vaca'],mono:['🐒','mono'],sapo:['🐸','sapo'],queso:['🧀','queso'],hueso:['🦴','hueso'],leche:['🥛','leche'],huevo:['🥚','huevo'],cama:['🛏️','cama'],ojo:['👁️','ojo'],boca:['👄','boca'],globo:['🎈','globo'],barco:['⛵','barco'],libro:['📖','libro'],llave:['🔑','llave'],silla:['🪑','silla'],gorro:['🧢','gorro'],rosa:['🌹','rosa'],hoja:['🍃','hoja'],lapiz:['✏️','lápiz'],raton:['🐭','ratón'],avion:['✈️','avión'],arbol:['🌳','árbol'],pelota:['⚽','pelota'],tomate:['🍅','tomate'],zapato:['👟','zapato'],conejo:['🐰','conejo'],tortuga:['🐢','tortuga'],camisa:['👕','camisa'],helado:['🍦','helado'],regalo:['🎁','regalo'],caballo:['🐴','caballo'],manzana:['🍎','manzana'],cohete:['🚀','cohete'],platano:['🍌','plátano'],corazon:['❤️','corazón'],campana:['🔔','campana'],estrella:['⭐','estrella'],caracol:['🐌','caracol'],mariposa:['🦋','mariposa'],bicicleta:['🚲','bicicleta'],elefante:['🐘','elefante'],chocolate:['🍫','chocolate']};
const READ=['sol','pan','pez','oso','uva','casa','luna','pato','gato','mano','taza','vaca','sapo','pera','nube','mono','tren','flor','perro','queso','huevo','cama','globo','barco','libro','llave','silla','hoja','raton','arbol','pelota','tomate','zapato','conejo','helado','regalo','caballo','manzana','tortuga','camisa','cohete','estrella','caracol','mariposa','elefante','bicicleta','chocolate'];

/* ---------- parent content ---------- */
const L4=['Nada','Un poco','Bastante','Mucho'];
const SNAP=[
['No presta atención a los detalles o comete errores por descuido.','Revisar detalles exige atención sostenida y memoria de trabajo, que a esta edad aún están madurando. Si leer le cuesta, también se le escapan detalles: gasta su energía en descifrar.'],
['Le cuesta mantener la atención en tareas o juegos.','La atención sostenida se entrena como un músculo: tareas cortas, metas claras y premios inmediatos. Bloques de 5 a 10 minutos funcionan mejor que tareas largas.'],
['Parece no escuchar cuando se le habla directamente.','Muchos niños se desconectan cuando la información es larga. Ayuda mirarlo, decir su nombre y dar una sola instrucción a la vez. Si pasa mucho, conviene revisar también su audición.'],
['No sigue las instrucciones hasta el final y deja tareas sin terminar.','Terminar exige planificar y recordar el objetivo. Dividir la tarea en pasos visibles y celebrar cada paso le da al cerebro pequeñas recompensas que lo mantienen enfocado.'],
['Le cuesta organizar sus tareas y actividades.','La organización madura hasta la adolescencia. Rutinas fijas y listas con dibujos le prestan esa organización desde afuera mientras su cerebro la desarrolla.'],
['Evita o le disgustan las tareas que exigen esfuerzo mental.','Los niños evitan lo que les hace sentir torpes. Si leer le cuesta, evitarlo es una forma de protegerse. Empezar fácil y subir poco a poco le devuelve la confianza.'],
['Pierde cosas que necesita (lápices, cuadernos, juguetes).','Perder cosas tiene que ver con la memoria de trabajo. Un lugar fijo para cada objeto y una revisión rápida antes de salir lo reducen mucho.'],
['Se distrae con cualquier ruido o movimiento.','Su cerebro todavía filtra mal los estímulos que compiten. Un espacio de trabajo sin pantallas ni ruido de fondo mejora su rendimiento de inmediato.'],
['Es olvidadizo en sus actividades diarias.','Los recordatorios visuales (tablas con dibujos, alarmas) compensan una memoria de trabajo que aún está creciendo.'],
['Mueve en exceso manos o pies, o se retuerce en el asiento.','Moverse le ayuda a mantenerse alerta. Pausas activas cortas cada 10 a 15 minutos suelen mejorar su concentración.'],
['Se levanta cuando debe permanecer sentado.','Quedarse sentado exige autocontrol. Darle tareas con movimiento permitido (repartir hojas, traer materiales) canaliza esa energía sin castigarla.'],
['Corre o trepa en situaciones en que no corresponde.','A esta edad la necesidad de movimiento es alta. El ejercicio diario al aire libre ayuda a regularla y mejora el sueño.'],
['Le cuesta jugar o hacer actividades tranquilamente.','Bajar el ritmo también se aprende: juegos de "estatua", respirar lento y turnos cortos entrenan el freno.'],
['Está siempre "en marcha", como si tuviera un motor.','Algunos niños tienen un nivel de activación más alto. Dormir lo suficiente y tener rutinas predecibles bajan esa aceleración.'],
['Habla en exceso.','Hablar mucho a veces es pensar en voz alta. Una señal acordada para esperar (mano en el pecho) le ayuda sin apagar su entusiasmo.'],
['Responde antes de que terminen de hacerle la pregunta.','Responder antes de tiempo es impulsividad: el freno llega tarde. Los juegos de "espera la señal" entrenan justamente ese freno.'],
['Le cuesta esperar su turno.','Esperar es difícil cuando el freno interno está madurando. Turnos cortos y un elogio inmediato cuando logra esperar lo fortalecen.'],
['Interrumpe o se mete en conversaciones o juegos de otros.','Interrumpir suele ser miedo a olvidar lo que quiere decir. Enseñarle a "guardar la idea" (apretar el puño, dibujarla) le ayuda a esperar. En clase esto se vive como "molestar".']];
const HIST=[
['h1','¿Algún familiar cercano (padres, hermanos, tíos) tuvo dificultades para aprender a leer?',['Sí','No','No sé'],0,'La dificultad lectora tiene un componente familiar importante. No es un destino: con práctica temprana de sonidos y lectura, la mayoría de niños avanza mucho.'],
['h2','¿{n} empezó a hablar tarde o tuvo problemas para pronunciar?',['Sí','No','No sé'],0,'El lenguaje oral es la base de la lectura. Si le costó pronunciar, puede necesitar más juegos con los sonidos de las palabras antes de que leer sea fácil.'],
['h3','¿Le revisaron la vista en el último año?',['Sí','No','No sé'],1,'Una visión borrosa hace que leer canse y que el niño parezca distraído. Es lo primero que conviene descartar con un examen visual.'],
['h4','¿Duerme 9 horas o más la mayoría de noches?',['Sí','No','No sé'],1,'Dormir poco produce síntomas muy parecidos a la falta de atención. Entre los 6 y 12 años se recomiendan de 9 a 12 horas de sueño.'],
['h5','¿Usa pantallas (TV, celular, tablet) más de 2 horas al día?',['Sí','No','No sé'],0,'Los videos rápidos acostumbran al cerebro a estímulos intensos, y leer parece aburrido en comparación. Cambiar parte de ese tiempo por práctica guiada y corta ayuda.'],
['i0','¿Se frustra al leer o dice cosas como "no puedo"?',L4,2,'La frustración repetida apaga la motivación. Por eso el programa empieza fácil y celebra cada logro: el cerebro aprende mejor cuando se siente capaz.'],
['i1','¿En la escuela les han dicho que se distrae o molesta en clase?',L4,2,'Cuando una tarea es demasiado difícil, muchos niños buscan otra cosa que hacer: conversar, moverse o molestar. Al mejorar la lectura, estas conductas suelen bajar.']];
const avgS=(a,b)=>{const v=[];for(let i=a;i<b;i++){const x=S.p['s'+i];if(typeof x==='number')v.push(x)}return v.length?{m:v.reduce((s,x)=>s+x,0)/v.length,c:v.filter(x=>x>=2).length}:null};
const risk=h=>h[3]===2?S.p[h[0]]>=2:S.p[h[0]]===h[3];

/* ---------- stage ---------- */
let stopFn=null;
const prog=f=>{$('#pb').style.width=Math.round(Math.min(1,f)*100)+'%'};
const show=h=>{$('#sb').innerHTML=`<div class="slide">${h}</div>`;$('#sb').scrollTop=0};
function closeStage(){if(stopFn)stopFn();stopFn=null;stopAudio();$('#stage').classList.remove('on');$('#sb').innerHTML='';document.body.style.overflow='';route()}
$('#sx').onclick=closeStage;
const sPill=()=>{$('#sstar').innerHTML=starSvg()+S.stars};
const chain=(fns,end)=>{let i=0;const nx=()=>i<fns.length?fns[i++](nx):end();nx()};
const listenBtn=id=>`<button class="btn sun listen" id="${id}" aria-label="Escuchar otra vez">${SPK}</button>`;

function parentQs(items){return done=>{let i=0;const next=()=>{
  if(i>=items.length)return done(null);prog(i/items.length);const it=items[i];
  show(`<p style="margin:0;color:var(--muted);font-weight:800">Pregunta ${i+1} de ${items.length}</p><div class="qcard glass"><h2>${esc(fx(it.q))}</h2></div><div class="opts">${it.o.map((l,j)=>`<button class="op glass${S.p[it.k]===j?' sel':''}" data-j="${j}">${it.o.length===4?`<span class="dots">${[1,2,3].map(n=>`<span style="height:${n*7}px" class="${S.p[it.k]===j&&j>=n?'on':''}"></span>`).join('')}</span>`:''}${esc(l)}</button>`).join('')}</div><div id="whybox" style="width:100%;display:flex;flex-direction:column;align-items:center;gap:14px"></div>${i>0?'<button class="btn soft" id="back">Anterior</button>':''}`);
  if($('#back'))$('#back').onclick=()=>{i--;next()};
  for(const b of $$('.op'))b.onclick=()=>{const j=+b.dataset.j;S.p[it.k]=j;save();for(const o of $$('.op'))o.classList.toggle('sel',o===b);
    b.querySelectorAll('.dots span').forEach((d,n)=>d.classList.toggle('on',j>=n+1));
    const w=it.why(j);if(!w){tone(true);setTimeout(()=>{i++;next()},380);return}
    $('#whybox').innerHTML=`<div class="why glass"><div>${MASCOT(56)}</div><div><b>¿Por qué pasa esto?</b>${esc(w)}</div></div><button class="btn" id="cont">Continuar</button>`;
    $('#cont').onclick=()=>{i++;next()};$('#cont').scrollIntoView({behavior:RM?'auto':'smooth',block:'end'})}};next()}}
const snapItems=(a,b)=>SNAP.slice(a,b).map((x,n)=>({k:'s'+(a+n),q:x[0],o:L4,why:v=>v>=2?x[1]:null}));
const histItems=HIST.map(h=>({k:h[0],q:h[1],o:h[2],why:v=>(h[3]===2?v>=2:v===h[3])?h[4]:null}));

/* generic multiple-choice runner for the child's games
   item: {prompt:[codes], replay:[codes], head:html, opts:[{html,cls,code?}], ans:index, intro?:[codes]} */
function mc(items,{onAnswer,twoStep=false,noProg=false,adapt=false}={},done){let i=0,ok=0,streak=0;const log=[];let rpt=null;
  const P=adapt&&S.prog?{gentle:pf('gentle'),wait:pf('wait'),memory:pf('memory')}:{};
  const next=()=>{clearTimeout(rpt);if(!noProg)prog(i/items.length);if(i>=items.length)return done({ok,n:items.length,log});
    const it=adapt&&S.prog?trimOpts(items[i]):items[i];let chosen=-1,locked=false,first=true,ready=!P.wait,warned=false;
    show(`${it.head||''}<div class="row" style="justify-content:center">${listenBtn('ls')}</div><div class="choices">${it.opts.map((o,j)=>`<button class="ch ${o.cls}${ready?'':' waiting'}" data-j="${j}">${o.html}</button>`).join('')}</div>${twoStep?'<button class="btn" id="conf" disabled>Esta es</button>':''}`);
    const arm=()=>{if(locked)return;ready=true;$$('.ch').forEach(b=>b.classList.remove('waiting'));clearTimeout(rpt);if(P.memory)rpt=setTimeout(()=>{if(!locked)play(it.replay||it.prompt)},9000)};
    const ask=()=>play(it.prompt).then(()=>setTimeout(arm,P.wait?250:0));ask();$('#ls').onclick=()=>play(it.replay||it.prompt);
    const answer=j=>{if(locked)return;clearTimeout(rpt);stopAudio();const r=j===it.ans;const btns=$$('.ch');
      if(first){log.push(r);if(r){ok++;streak++}else streak=0;if(onAnswer)onAnswer(r)}
      if(!r&&first&&P.gentle){first=false;btns[j].classList.add('wrong','gone');tone(false);chosen=-1;if(twoStep)$('#conf').disabled=true;
        play(['fb_otra_vez'].concat(it.replay&&it.replay.length?it.replay:it.prompt));return}
      locked=true;btns[j].classList.add(r?'right':'wrong');tone(r);
      const after=()=>{i++;next()};
      if(!r){btns[it.ans].classList.add('right');const co=it.opts[it.ans];const say=['fb_ayuda_02'].concat(co.code?[co.code]:(it.replay&&it.replay.length?it.replay:[]));
        const t0=Date.now();play(say).then(()=>setTimeout(after,Math.max(400,1800-(Date.now()-t0))));return}
      if(!first){praise().then(()=>setTimeout(after,100));return}
      if(streak===3||streak===5)play(streak===3?'fb_racha_3':'fb_racha_5').then(()=>setTimeout(after,150));
      else if(Math.random()<.35)praise().then(()=>setTimeout(after,100));
      else setTimeout(after,650)};
    for(const b of $$('.ch'))b.onclick=()=>{if(!ready){if(!warned){warned=true;b.animate&&!pf('calm')&&b.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:260});play(['fb_espera']).then(()=>play(it.prompt)).then(()=>setTimeout(arm,250))}return}
      const j=+b.dataset.j;const o=it.opts[j];
      if(twoStep){chosen=j;$$('.ch').forEach(x=>x.classList.toggle('sel',x===b));if(o.code)play(o.code);$('#conf').disabled=false}else answer(j)};
    if(twoStep)$('#conf').onclick=()=>{if(chosen>=0)answer(chosen)}};
  next()}
const intro=(L,codes,extra='')=>new Promise(res=>{show(`<div class="mascot">${MASCOT(110)}</div><h2>${esc(L.n)}</h2>${extra}<div class="row" style="justify-content:center">${listenBtn('il')}<button class="btn sun" id="go" style="min-height:64px;font-size:20px">¡Empezar!</button></div>`);
  play(codes);$('#il').onclick=()=>play(codes);$('#go').onclick=()=>{stopAudio();res()}});
const picOpt=w=>({html:PIC[w][0],cls:'pic',code:'pal_'+w,w});

/* ---------- the child's nine games ---------- */
const LET=['a','e','i','o','u','m','p','s','l','t','n','d','r','f','b','ch'];
const LETALL=[...LET,'g','j','c','ñ'];
async function tLetters(done){await intro(LESS[3],['ev_let_intro','ev_let_ejemplo']);
  const items=LET.map(x=>{const opts=shuffle([x,...shuffle(LETALL.filter(y=>y!==x&&!(x==='c'&&y==='ch'))).slice(0,3)]);return{prompt:['ins_letra',letC(x)],replay:[letC(x)],opts:opts.map(o=>({html:o,cls:'letter'})),ans:opts.indexOf(x),x}});
  mc(items,{},r=>done({ok:r.ok,n:r.n,miss:items.filter((it,k)=>!r.log[k]).map(it=>it.x)}))}
const CFSPEC=[
 {g:'syl',intro:['ins_palmadas','ev_son_palmadas_ejemplo'],items:[['sol',1],['casa',2],['mariposa',4]].map(([w,a])=>({prompt:['ins_palmadas','pal_'+w],replay:['pal_'+w],head:`<div class="target glass">${PIC[w][0]}</div>`,opts:[1,2,3,4,5].map(n=>({html:String(n),cls:'letter'})),ans:a-1}))},
 {g:'rima',intro:['ev_son_rima_ejemplo'],items:[['gato','pato',['flor','uva']],['queso','hueso',['luna','tren']],['casa','taza',['perro','oso']]]},
 {g:'ini',intro:['ev_son_inicial_ejemplo'],items:[['s','sapo',['luna','gato']],['m','mono',['gato','uva']],['p','pera',['sol','oso']]]},
 {g:'omi',intro:['ins_quitar','ev_son_quitar_ejemplo'],items:[[1,'lota',['pelo','peta']],[2,'misa',['cami','casa']],[3,'toma',['mate','tote']]]},
 {g:'unir',intro:['ev_son_unir_ejemplo'],items:[['mano',['luna','pez']],['oso',['uva','ojo']],['mono',['sapo','gato']]]}];
const CFN={syl:'contar sílabas',rima:'reconocer rimas',ini:'oír el primer sonido',omi:'quitar una sílaba',unir:'unir sonidos'};
function buildCF(){const out=[];for(const p of CFSPEC){let list;
  if(p.g==='syl')list=p.items;
  else if(p.g==='rima')list=p.items.map(([w,a,d])=>{const o=shuffle([a,...d]);return{prompt:['ins_rima','pal_'+w],replay:['pal_'+w],head:`<div class="target glass">${PIC[w][0]}</div>`,opts:o.map(picOpt),ans:o.indexOf(a)}});
  else if(p.g==='ini')list=p.items.map(([f,a,d])=>{const o=shuffle([a,...d]);return{prompt:['ins_inicial',letC(f)],replay:[letC(f)],opts:o.map(picOpt),ans:o.indexOf(a)}});
  else if(p.g==='omi')list=p.items.map(([q,a,d])=>{const o=shuffle([a,...d]);return{prompt:['ev_son_quitar_'+q],opts:o.map((x,k)=>({html:`${SPK}<span>${k+1}</span>`,cls:'aud',code:'opt_'+x})),ans:o.indexOf(a),two:true}});
  else list=p.items.map(([a,d])=>{const o=shuffle([a,...d]);return{prompt:['ins_unir','seg_'+a],replay:['seg_'+a],opts:o.map(picOpt),ans:o.indexOf(a)}});
  list.forEach((it,k)=>{it.g=p.g;if(k===0)it.prompt=[...p.intro,...it.prompt.filter(c=>!p.intro.includes(c))]});out.push(...list)}return out}
async function tCF(done){await intro(LESS[4],['ev_son_intro']);const items=buildCF();const by={};for(const k in CFN)by[k]=[0,0];let i=0;
  const runOne=()=>{if(i>=items.length){const ok=Object.values(by).reduce((a,b)=>a+b[0],0);return done({ok,n:items.length,by})}
    const it=items[i];prog(i/items.length);mc([it],{twoStep:!!it.two,noProg:true},r=>{by[it.g][1]++;by[it.g][0]+=r.ok;i++;prog(i/items.length);runOne()})};runOne()}
const COL=[['rojo','#e0473f'],['azul','#2e66d1'],['verde','#2c9b48'],['amarillo','#f2c318'],['negro','#1b1b1b']];
async function tRAN(done){const seq=[];while(seq.length<40){const c=Math.floor(Math.random()*5);if(seq[seq.length-1]!==c)seq.push(c)}
  show(`<div class="mascot">${MASCOT(100)}</div><h2>Colores rápidos</h2><div class="ran glass" style="grid-template-columns:repeat(5,1fr);width:min(100%,420px)">${COL.map((c,k)=>`<i id="c${k}" style="background:${c[1]};transition:transform .2s"></i>`).join('')}</div><div class="row" style="justify-content:center">${listenBtn('il')}<button class="btn sun" id="go" disabled style="min-height:64px;font-size:20px">Empezar</button></div>`);
  const demo=async()=>{stopAudio();const my=tok;await playOne('ev_ran_intro',my);for(let k=0;k<5;k++){if(my!==tok)return;const el=$('#c'+k);if(el)el.style.transform='scale(1.25)';await playOne('col_'+COL[k][0],my);await new Promise(r=>setTimeout(r,700));if(el)el.style.transform=''}await playOne('ev_ran_listo',my);const g=$('#go');if(g)g.disabled=false};
  demo();$('#il').onclick=demo;setTimeout(()=>{const g=$('#go');if(g)g.disabled=false},9000);
  $('#go').onclick=()=>{stopAudio();const t0=performance.now();prog(.3);
    show(`<div class="ran glass">${seq.map(c=>`<i style="background:${COL[c][1]}"></i>`).join('')}</div><button class="btn" id="fin" style="min-height:64px;font-size:20px">¡Terminé!</button>`);
    $('#fin').onclick=()=>{const s=+((performance.now()-t0)/1000).toFixed(1);play('ev_ran_fin');done({s})}}}
async function tRead(done){await intro(LESS[6],['ev_lee_intro','ev_lee_ejemplo'],`<div class="row" style="justify-content:center"><div class="target glass" style="font-size:44px">sol</div><div class="ch pic" style="min-height:90px;width:110px">☀️</div></div>`);
  const t0=performance.now();let i=0,ok=0,err=0,timer=null,over=false;
  const finish=()=>{if(over)return;over=true;clearInterval(timer);stopFn=null;const s=Math.min(60,(performance.now()-t0)/1000);play('ev_tiempo');done({wcpm:Math.round(ok*60/Math.max(s,10)),ok,err,s:Math.round(s)})};
  const next=()=>{if(over)return;if(i>=READ.length)return finish();const w=READ[i];const o=shuffle([w,...shuffle(READ.filter(x=>x!==w)).slice(0,3)]);
    show(`<div class="timerline"><span id="tm">60</span> s</div><div class="target glass">${PIC[w][1]}</div><div class="choices">${o.map(x=>`<button class="ch pic" data-w="${x}">${PIC[x][0]}</button>`).join('')}</div>`);
    for(const b of $$('.ch'))b.onclick=()=>{if(b.parentElement.dataset.lock)return;b.parentElement.dataset.lock=1;const r=b.dataset.w===w;if(r)ok++;else err++;b.classList.add(r?'right':'wrong');tone(r);i++;if(r)setTimeout(next,250);else{const c=$(`.ch[data-w="${w}"]`);if(c)c.classList.add('right');play(['fb_ayuda_02','pal_'+w]).then(()=>setTimeout(next,300))}}};
  timer=setInterval(()=>{const r=60-(performance.now()-t0)/1000;prog(1-r/60);const tm=$('#tm');if(tm)tm.textContent=Math.max(0,Math.ceil(r));if(r<=0)finish()},250);
  stopFn=()=>clearInterval(timer);next()}
const PSE=['lato','mipe','sura','fole','nedo','tasi','pulo','rame','bisa','gote','nalo','pefu'];
const SIM={b:'d',d:'b',p:'b',m:'n',n:'m',l:'r',r:'l',t:'d',s:'f',f:'s',g:'j'};
const variants=w=>{const swap=w.slice(2)+w.slice(0,2);const c=w[0];const sim=(SIM[c]||'l')+w.slice(1);const vow=w.slice(0,-1)+({a:'o',o:'a',e:'i',i:'e',u:'o'}[w.slice(-1)]||'a');return [...new Set([swap,sim,vow])].filter(x=>x!==w&&!PSE.includes(x)).slice(0,2)};
async function tPse(done){await intro(LESS[7],['ev_mag_intro','ev_mag_ejemplo']);const t0=performance.now();
  const items=PSE.map((w,k)=>{const o=shuffle([w,...variants(w)]);return{prompt:k===0?['ins_magica','pse_'+w]:['pse_'+w],replay:['pse_'+w],opts:o.map(x=>({html:x,cls:'word'})),ans:o.indexOf(w)}});
  mc(items,{},r=>done({ok:r.ok,n:r.n,s:Math.round((performance.now()-t0)/1000)}))}
const SENT=[['El perro come un','.','hueso',['cama','cielo']],['Mi mamá toma café en una','.','taza',['luna','pera']],['El pez vive en el','.','agua',['árbol','libro']],['De noche salen la luna y las','.','estrellas',['sillas','uvas']],['Me lavo las manos con agua y','.','jabón',['sol','tren']],['El pájaro tiene dos','.','alas',['ruedas','mesas']],['Cuando llueve uso un','.','paraguas',['helado','globo']],['Para dormir me acuesto en la','.','cama',['taza','nube']],['La vaca nos da','.','leche',['piedras','lápices']],['Si hace frío, me pongo un','.','abrigo',['barco','queso']],["El gato duerme en su", ".", "cama", ["nube", "sopa"]],["Con la escoba barremos el", ".", "piso", ["cielo", "queso"]],["El sol sale por la", ".", "mañana", ["mesa", "pelota"]],["Me pongo los zapatos en los", ".", "pies", ["ojos", "oídos"]],["Para escribir uso un", ".", "lápiz", ["plátano", "zapato"]],["La abeja hace", ".", "miel", ["pan", "ruido"]],["En el invierno hace mucho", ".", "frío", ["jugo", "pan"]],["El bombero apaga el", ".", "fuego", ["libro", "helado"]],["Con los ojos podemos", ".", "ver", ["comer", "saltar"]],["El tren va sobre los", ".", "rieles", ["árboles", "platos"]],["Para cortar el papel uso unas", ".", "tijeras", ["naranjas", "medias"]],["La gallina pone", ".", "huevos", ["zapatos", "piedras"]],["Cuando tengo sed tomo", ".", "agua", ["arena", "sal"]],["El conejo come", ".", "zanahorias", ["piedras", "sillas"]],["Por la noche me cepillo los", ".", "dientes", ["zapatos", "libros"]],["El doctor nos cura cuando estamos", ".", "enfermos", ["felices", "dormidos"]],["En la playa hay mucha", ".", "arena", ["nieve", "leche"]],["El pájaro hace su nido en el", ".", "árbol", ["río", "plato"]],["Abro la puerta con la", ".", "llave", ["cuchara", "pelota"]],["La vaca vive en la", ".", "granja", ["nube", "cocina"]],["Para ver de noche prendo la", ".", "luz", ["sopa", "mesa"]],["El pez nada en el", ".", "agua", ["cielo", "fuego"]],["Los niños juegan en el", ".", "parque", ["horno", "techo"]],["El perro mueve la", ".", "cola", ["mesa", "luna"]],["El helado es frío y", ".", "dulce", ["caliente", "duro"]],["Mi abuela me lee un", ".", "cuento", ["zapato", "carro"]],["El avión vuela por el", ".", "cielo", ["mar", "suelo"]],["Me lavo los dientes con pasta y", ".", "cepillo", ["tenedor", "globo"]],["En mi cumpleaños soplo las", ".", "velas", ["ruedas", "hojas"]],["Las plantas necesitan agua y", ".", "sol", ["ruido", "papel"]]];
async function tSent(done){await intro(LESS[8],['ev_frase_intro','ev_frase_ejemplo']);const t0=performance.now(),LIM=120;let i=0,ok=0,timer=null,over=false;
  const finish=()=>{if(over)return;over=true;clearInterval(timer);stopFn=null;done({ok,n:SENT.length,s:Math.round(Math.min(LIM,(performance.now()-t0)/1000))})};
  const next=()=>{if(over)return;if(i>=SENT.length)return finish();const [a,b,w,d]=SENT[i];const o=shuffle([w,...d]);
    show(`<div class="timerline"><span id="tm">${LIM}</span> s</div><div class="sent glass">${esc(a)} <b>&nbsp;</b>${esc(b)}</div><div class="choices">${o.map(x=>`<button class="ch word" data-w="${esc(x)}">${esc(x)}</button>`).join('')}</div>`);
    for(const btn of $$('.ch'))btn.onclick=()=>{if(btn.parentElement.dataset.lock)return;btn.parentElement.dataset.lock=1;const r=btn.dataset.w===w;if(r)ok++;btn.classList.add(r?'right':'wrong');tone(r);i++;if(r)setTimeout(next,300);else{for(const c of $$('.ch'))if(c.dataset.w===w)c.classList.add('right');play('fb_ayuda_02').then(()=>setTimeout(next,900))}}};
  timer=setInterval(()=>{const r=LIM-(performance.now()-t0)/1000;const tm=$('#tm');if(tm)tm.textContent=Math.max(0,Math.ceil(r));if(r<=0)finish()},250);
  stopFn=()=>clearInterval(timer);next()}
const STAR='<svg viewBox="0 0 100 100" width="72%"><path d="M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30L7 37l30-3z" fill="#f5b83d" stroke="#cf8f12" stroke-width="3" stroke-linejoin="round"/><ellipse cx="38" cy="38" rx="8" ry="5" fill="#fff6c9" opacity=".85"/></svg>';
const CLOUD='<svg viewBox="0 0 100 100" width="74%"><path d="M26 72h50a16 16 0 0 0 0-32 22 22 0 0 0-42-6 18 18 0 0 0-8 38z" fill="#9db4c7" stroke="#6b8296" stroke-width="3"/><path d="M34 80l-4 10M50 80l-4 10M66 80l-4 10" stroke="#2e66d1" stroke-width="4" stroke-linecap="round"/></svg>';
async function tGNG(done){await intro(LESS[9],['ev_est_intro'],`<div class="row" style="justify-content:center;gap:24px"><div class="glass" style="width:120px;padding:10px">${STAR}<p style="margin:0"><b>¡Toca!</b></p></div><div class="glass" style="width:120px;padding:10px">${CLOUD}<p style="margin:0"><b>No toques</b></p></div></div>`);
  const run=(nGo,nNo,practice,end)=>{const seq=shuffle([...Array(nGo).fill(1),...Array(nNo).fill(0)]);
    let k=-1,t0=0,resp=false,to1,to2;const R={om:0,com:0,rts:[]};
    show(`<p style="margin:0;font-weight:800">${practice?'Práctica':'¡A jugar!'}</p><div class="gng glass" id="pad" role="button" aria-label="Tocar"></div>`);
    const pad=$('#pad');
    const next=()=>{if(k>=0&&seq[k]&&!resp)R.om++;pad.classList.remove('ok','bad');k++;
      if(k>=seq.length){stopFn=null;return end(R)}if(!practice)prog(k/seq.length);
      resp=false;pad.innerHTML=seq[k]?STAR:CLOUD;t0=performance.now();
      to1=setTimeout(()=>{pad.innerHTML=''},800);to2=setTimeout(next,1400+Math.random()*500)};
    pad.onpointerdown=e=>{e.preventDefault();if(k<0||resp||k>=seq.length)return;resp=true;
      if(seq[k]){R.rts.push(performance.now()-t0);if(practice){pad.classList.add('ok');tone(true)}}else{R.com++;if(practice){pad.classList.add('bad');tone(false);play('ev_est_freno')}}};
    stopFn=()=>{clearTimeout(to1);clearTimeout(to2)};setTimeout(next,1200)};
  play('ev_est_practica');
  run(5,3,true,()=>{show(`<div class="mascot">${MASCOT(110)}</div><h2>¡Muy bien!</h2><button class="btn sun" id="go2" style="min-height:64px;font-size:20px">¡Vamos!</button>`);play('ev_est_real');
    $('#go2').onclick=()=>{stopAudio();run(30,10,false,R=>{const m=R.rts.length?R.rts.reduce((a,b)=>a+b)/R.rts.length:0;const sd=R.rts.length>1?Math.sqrt(R.rts.reduce((a,b)=>a+(b-m)**2,0)/(R.rts.length-1)):0;
      done({om:Math.round(R.om/30*100),com:Math.round(R.com/10*100),rt:Math.round(m),cv:m?+(sd/m).toFixed(2):0})})}})}
const SH={leaf:c=>`<svg viewBox="0 0 40 40"><path d="M7 33C7 15 19 6 34 6c0 17-11 27-27 27z" fill="${c}"/><path d="M8 32 25 15" stroke="rgba(0,0,0,.25)" stroke-width="2"/></svg>`,
 drop:c=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="${c}"/></svg>`,
 flower:c=>`<svg viewBox="0 0 40 40">${[0,72,144,216,288].map(a=>`<ellipse cx="20" cy="11" rx="6" ry="8" fill="${c}" transform="rotate(${a} 20 20)"/>`).join('')}<circle cx="20" cy="20" r="5" fill="#f5b83d"/></svg>`};
async function tHunt(done){const T=12,n=48;const items=shuffle([...Array(T).fill('t'),...Array(n-T).fill(0).map((_,i)=>['y','d','f'][i%3])]);
  const draw=t=>t==='t'?SH.leaf('#2f9e6e'):t==='y'?SH.leaf('#f2c318'):t==='d'?SH.drop('#2f9e6e'):SH.flower('#ff9fb8');
  await intro(LESS[10],['ev_hoja_intro','ev_hoja_tip'],`<div class="row" style="justify-content:center"><div class="glass" style="width:100px;padding:12px">${draw('t')}<p style="margin:0"><b>¡Esta sí!</b></p></div><div class="glass" style="width:100px;padding:12px;opacity:.8">${draw('y')}<p style="margin:0">No</p></div><div class="glass" style="width:100px;padding:12px;opacity:.8">${draw('d')}<p style="margin:0">No</p></div></div>`);
  const t0=performance.now();let hit=0,fa=0,timer=null,over=false;
  show(`<div class="row" style="justify-content:center"><span class="timer" id="tm">45</span><button class="btn soft" id="fin">¡Terminé!</button></div><div class="hunt glass">${items.map((t,i)=>`<button data-i="${i}" aria-label="figura">${draw(t)}</button>`).join('')}</div>`);
  const fin=()=>{if(over)return;over=true;clearInterval(timer);stopFn=null;done({hit,T,fa,s:Math.round(Math.min(45,(performance.now()-t0)/1000))})};
  timer=setInterval(()=>{const r=45-(performance.now()-t0)/1000;prog(1-r/45);const tm=$('#tm');if(tm)tm.textContent=Math.max(0,Math.ceil(r));if(r<=0)fin()},250);
  stopFn=()=>clearInterval(timer);$('#fin').onclick=fin;
  for(const b of $$('.hunt button'))b.onclick=()=>{if(b.classList.contains('hit'))return;b.classList.add('hit');if(items[+b.dataset.i]==='t'){hit++;tone(true);if(hit===T)setTimeout(fin,400)}else{fa++}}}
async function tDig(done){let dir='f',len=2,tr=0,pass=0,seq=[];const best={f:0,b:0};
  const mk=()=>{seq=[];while(seq.length<len){const d=1+Math.floor(Math.random()*9);if(!seq.includes(d))seq.push(d)}};
  await intro(LESS[11],['ev_num_intro','ev_num_ejemplo']);
  const ask=async()=>{const ans=dir==='f'?seq:[...seq].reverse();prog((dir==='f'?0:.5)+Math.min(.45,(len-2)*.08));let typed=[];
    show(`<p style="margin:0;font-weight:800">${dir==='f'?'En orden':'Al revés'} · ${len} números</p><div class="mascot">${MASCOT(80)}</div><div class="typed glass" id="ty" style="padding:6px 20px;min-width:200px">&nbsp;</div><div class="keypad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="btn" data-n="${n}" disabled>${n}</button>`).join('')}</div>`);
    stopAudio();const my=tok;await new Promise(r=>setTimeout(r,500));for(const d of seq){if(my!==tok)return;await playOne('num_'+d,my);await new Promise(r=>setTimeout(r,550))}
    if(my!==tok)return;$$('[data-n]').forEach(b=>b.disabled=false);
    for(const b of $$('[data-n]'))b.onclick=()=>{typed.push(+b.dataset.n);$('#ty').textContent=typed.join(' ');tone(true);
      if(typed.length===len){$$('[data-n]').forEach(x=>x.disabled=true);const r=typed.join()===ans.join();tone(r);if(r)setTimeout(()=>mark(r),400);else{$('#ty').innerHTML=`Era: <span style="color:var(--hope)">${ans.join(' ')}</span>`;play('fb_ayuda_02').then(()=>setTimeout(()=>mark(r),1200))}}}};
  const mark=r=>{if(r){pass++;best[dir]=len}tr++;
    if(tr<2){mk();return ask()}
    if(pass>0&&len<(dir==='f'?8:6)){len++;tr=0;pass=0;mk();return play('ev_num_mas').then(ask)}
    if(dir==='f'){dir='b';len=2;tr=0;pass=0;mk();
      show(`<div class="mascot">${MASCOT(110)}</div><h2>¡Ahora al revés!</h2><div class="row" style="justify-content:center">${listenBtn('il')}<button class="btn sun" id="go" style="min-height:64px;font-size:20px">¡Empezar!</button></div>`);
      play(['ev_num_reves','ev_num_reves_ejemplo']);$('#il').onclick=()=>play(['ev_num_reves','ev_num_reves_ejemplo']);$('#go').onclick=()=>{stopAudio();ask()};return}
    done({f:best.f,b:best.b})};
  mk();ask()}

/* ---------- guidance for parents ---------- */
const pct=r=>Math.round(r.ok/r.n*100);
const MISSION={
 p1:'Esta semana, da instrucciones de un solo paso y míralo a los ojos al darlas. Observa si cambia algo.',
 p2:'Agrega una pausa activa de 2 minutos (saltar, estirarse) cada vez que haga tareas.',
 p3:'Elijan juntos una rutina de sueño: misma hora de acostarse y sin pantallas una hora antes.',
 k1:'Cacería de letras: en la cena, cada uno busca algo que empiece con una letra que le costó. Gana quien encuentre más.',
 k2:'Palmadas con nombres: en el auto o caminando, digan los nombres de la familia aplaudiendo cada sílaba.',
 k3:'Carrera de nombres: digan rápido 5 cosas que ven por la ventana. Deja que gane algunas veces.',
 k4:'Lectura compartida antes de dormir: tú lees una página y {n} lee una línea. Terminen siempre con algo que le guste.',
 k5:'Inventen juntos 3 palabras locas, escríbanlas en un papel y que te las lea.',
 k6:'Después de leer un cuento, pregúntale "¿qué crees que pasa después?". Imaginar el final entrena la comprensión.',
 k7:'Jueguen a "Simón dice": solo se mueve si dices "Simón dice". Entrena el mismo freno que el juego de las estrellas.',
 k8:'Esconde 5 cucharas en una habitación y dale un minuto para encontrarlas.',
 k9:'En la tienda, dile 3 cosas que hay que comprar y pídele que te las recuerde.'};
const INS={
 p1:()=>{const a=avgS(0,9);if(!a)return'';return(a.m>=1.78||a.c>=6)?`Marcaron ${a.c} de 9 señales de atención como frecuentes. No es falta de voluntad ni de crianza: son funciones del cerebro que maduran a distinto ritmo en cada niño y se pueden entrenar.`:a.m>=1.2?'Hay algunas señales de distracción, en parte esperables a esta edad. Observen si aparecen sobre todo al leer o hacer tareas: eso sugiere que lo difícil es la lectura y no la atención.':'En casa, la atención se ve dentro de lo esperado. Si en clase se distrae, puede que la lectura le esté costando más que la atención en sí.'},
 p2:()=>{const a=avgS(9,18);if(!a)return'';return(a.m>=1.44||a.c>=6)?`Marcaron ${a.c} de 9 señales de inquietud o impulsividad como frecuentes. El "freno" del cerebro madura con el tiempo y se fortalece con juegos de espera, rutinas y refuerzo inmediato.`:a.m>=1?'Hay algo de inquietud, común a esta edad. Pausas activas y ejercicio diario suelen ayudar mucho.':'El movimiento y el autocontrol se ven dentro de lo esperado para su edad.'},
 p3:()=>{const r=HIST.filter(risk);return r.length?`Detectamos ${r.length} factor${r.length>1?'es':''} que puede${r.length>1?'n':''} influir en la lectura o la atención. Varios se pueden mejorar desde casa, y conocerlos ayuda al especialista a no confundir causas.`:'No aparecen factores de riesgo importantes en su historia. Buena noticia.'},
 k1:r=>pct(r)>=92?'Reconoce casi todos los sonidos de las letras. La base está lista: ahora el reto es leer más rápido.':`Todavía no reconoce el sonido de: ${r.miss.join(', ')}. Sin esta base, leer se vuelve adivinar, y adivinar cansa y distrae. Las letras se aprenden rápido con práctica corta y diaria.`,
 k2:r=>{const w=Object.entries(r.by).filter(x=>x[1][1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])[0];return pct(r)>=80?'Juega muy bien con los sonidos de las palabras, la habilidad que más predice el éxito al leer.':`Le cuesta sobre todo ${CFN[w[0]]}. Jugar con los sonidos es la base de la lectura: si no "oye" las piezas de una palabra, no puede unirlas con las letras. Esta habilidad mejora mucho con juegos orales diarios.`},
 k3:r=>r.s<=50?'Nombra rápido: su cerebro conecta bien lo que ve con su nombre.':`Tardó ${r.s} segundos. Conectar rápido lo que ve con su nombre está muy ligado a la velocidad de lectura: si ese camino es lento, leer le exige más esfuerzo y se cansa antes.`,
 k4:r=>r.wcpm>=20?`Reconoció ${r.wcpm} palabras por minuto leyendo en silencio, un buen ritmo.`:`Reconoció ${r.wcpm} palabras por minuto leyendo en silencio${r.err?`, con ${r.err} confusiones`:''}. Cuando reconocer palabras cuesta tanto, entender un texto se vuelve muy difícil, y es natural que pierda el interés en clase.`,
 k5:r=>r.ok>=10?'Une bien letras y sonidos incluso en palabras que nunca vio: decodifica de verdad.':`Acertó ${r.ok} de ${r.n} palabras mágicas. Como no se pueden adivinar ni memorizar, muestran que la unión de letras y sonidos todavía no es automática.`,
 k6:r=>r.ok>=8?'Comprende bien lo que lee en frases cortas.':`Completó bien ${r.ok} de ${r.n} frases en 2 minutos. Si lee lento, la comprensión cae porque gasta su energía en descifrar; si lee bien pero no entiende, hay que trabajar vocabulario y atención.`,
 k7:r=>r.com>40?`Tocó ${r.com}% de las nubes: le cuesta frenar un impulso. Eso explica conductas como interrumpir o responder antes de tiempo, y se entrena con juegos de "espera la señal".`:r.om>20?`Dejó pasar ${r.om}% de las estrellas: su atención se desconecta por momentos. Las misiones cortas con premio ayudan a sostenerla.`:'Buen freno y buena atención en este juego.',
 k8:r=>r.hit>=11&&r.fa<=1?'Encontró casi todas las hojas sin confundirse: buena atención visual.':r.fa>3?`Tocó ${r.fa} figuras equivocadas: actúa antes de comprobar. Es impulsividad, y se entrena con juegos de "mira dos veces".`:`Encontró ${r.hit} de ${r.T} hojas. Su búsqueda visual aún es desordenada; buscar de izquierda a derecha, como al leer, le ayuda.`,
 k9:r=>r.f>=5&&r.b>=3?'Su memoria de trabajo está dentro de lo esperado.':`Recordó ${r.f} números en orden y ${r.b} al revés. La memoria de trabajo es como una mesa pequeña: si se llena, se le caen las instrucciones. Denle una instrucción a la vez.`};

/* ---------- lessons ---------- */
const UNITS=[[1,'Día 1 · Para papá y mamá','3 lecciones · 7 min · las responden los papás'],[2,'Día 2 · Letras y sonidos','3 juegos · 10 min'],[3,'Día 3 · ¡A leer!','3 juegos · 10 min'],[4,'Día 4 · Atención y memoria','3 juegos · 10 min']];
const LESS=[
 {id:'p1',u:1,n:'Atención',ic:'eye',run:parentQs(snapItems(0,9))},
 {id:'p2',u:1,n:'Movimiento',ic:'bolt',run:parentQs(snapItems(9,18))},
 {id:'p3',u:1,n:'Su historia',ic:'home',run:parentQs(histItems)},
 {id:'k1',u:2,n:'Letras y sonidos',ic:'aa',run:tLetters},
 {id:'k2',u:2,n:'Juego de sonidos',ic:'wave',run:tCF},
 {id:'k3',u:2,n:'Colores rápidos',ic:'dots',run:tRAN},
 {id:'k4',u:3,n:'Leer palabras',ic:'book',run:tRead},
 {id:'k5',u:3,n:'Palabras mágicas',ic:'spark',run:tPse},
 {id:'k6',u:3,n:'Completa la frase',ic:'tale',run:tSent},
 {id:'k7',u:4,n:'Atrapa estrellas',ic:'star',run:tGNG},
 {id:'k8',u:4,n:'Busca las hojas',ic:'hunt',run:tHunt},
 {id:'k9',u:4,n:'Memoria de números',ic:'num',run:tDig}];
const isOpen=L=>{const i=LESS.indexOf(L);return i===0||i===3||!!S.done[LESS[i-1].id]};
const kid=L=>L.id[0]==='k';

function openLesson(L){$('#stage').classList.add('on');document.body.style.overflow='hidden';sPill();prog(0);stopFn=null;
  const go=()=>L.run(res=>{const st0=stage(),s0=S.stars,first=!S.done[L.id];if(res)S.r[L.id]=Object.assign(res,{date:new Date().toLocaleDateString('es-EC')});S.done[L.id]=1;save();finish(L,first,st0,s0)});
  const firstOfUnit=kid(L)&&LESS.filter(x=>x.u===L.u)[0]===L&&!S.done[L.id];
  if(L.id==='k1'&&!S.done.k1){show(`<div class="mascot">${MASCOT(130)}</div><h2>¡Hola, ${esc(N())}!</h2><div class="row" style="justify-content:center">${listenBtn('il')}<button class="btn sun" id="go0" style="min-height:64px;font-size:20px">¡Vamos!</button></div>`);play(['gen_primera_vez','ev_bienvenida']);$('#il').onclick=()=>play(['gen_primera_vez','ev_bienvenida']);$('#go0').onclick=()=>{stopAudio();go()}}
  else if(firstOfUnit){show(`<div class="mascot">${MASCOT(130)}</div><h2>${esc(UNITS[L.u-1][1])}</h2><div class="row" style="justify-content:center">${listenBtn('il')}<button class="btn sun" id="go0" style="min-height:64px;font-size:20px">¡Vamos!</button></div>`);const c=['gen_hola_02','ev_dia'+L.u];play(c);$('#il').onclick=()=>play(c);$('#go0').onclick=()=>{stopAudio();go()}}
  else go()}

function finish(L,first,st0,s0){prog(1);const steps=[];
  if(kid(L))steps.push(nx=>{const got=first?3:0;S.stars+=got;S.lstars[L.id]=3;save();sPill();fanfare();confetti();
    show(`<div class="stars">${[1,2,3].map(()=>starSvg(true)).join('')}</div><h2>${got?'¡Ganaste 3 estrellas!':'¡Bien hecho otra vez!'}</h2><p style="margin:0">Llevas ${S.stars} estrellas. ${S.stars<P1?`Te faltan ${P1-S.stars} para el primer premio.`:S.stars<P2?`Te faltan ${P2-S.stars} para el gran premio.`:'¡Llenaste la barra!'}</p><button class="btn" id="c">Continuar</button>`);
    play(got?[pick(['fin_leccion_01','fin_leccion_02','fin_leccion_03']),'est_3']:[pick(['fin_leccion_01','fin_leccion_03'])]);$('#c').onclick=()=>{stopAudio();nx()}});
  if(stage()>st0)steps.push(nx=>{fanfare();confetti();show(`<div class="grow">${MASCOT(170)}</div><h2>¡Brotito creció!</h2><p style="margin:0">Ahora es <b>${STAGES[stage()]}</b>.</p><button class="btn" id="c">Continuar</button>`);play(['','crece_1_brote','crece_2_plantita','crece_3_capullo','crece_4_flor'][stage()]);$('#c').onclick=()=>{stopAudio();nx()}});
  for(const [t,pz,lbl] of [[P1,S.kid.pz1,'primer premio'],[P2,S.kid.pz2,'gran premio']])if(s0<t&&S.stars>=t)steps.push(nx=>{fanfare();confetti();show(`<div class="grow" style="width:150px">${GIFT}</div><h2>¡${esc(N())} ganó su ${lbl}!</h2><div class="parent glass"><p style="font:800 24px 'Baloo 2';margin:0">${esc(pz||'Un premio especial que elijan juntos')}</p><p>Papás: entréguenlo pronto, idealmente hoy. El premio funciona mejor cuando llega cerca del esfuerzo.</p></div><button class="btn sun" id="c">¡Genial!</button>`);play('premio_ganado');$('#c').onclick=()=>{stopAudio();nx()}});
  if(!kid(L))steps.push(nx=>{confetti();tone(true);show(`<div class="mascot">${MASCOT(110)}</div><h2>¡Lección completa!</h2><div class="parent glass"><h3>Lo que nos dicen sus respuestas</h3><p>${esc(INS[L.id]())}</p><p class="mission"><b>Misión en casa:</b> ${esc(fx(MISSION[L.id]))}</p></div><button class="btn" id="c">Continuar</button>`);$('#c').onclick=nx});
  const unitDone=LESS.filter(x=>x.u===L.u).every(x=>S.done[x.id]);
  if(first&&unitDone&&L.u>1)steps.push(nx=>{show(`<div class="mascot">${MASCOT(120)}</div><h2>${L.u<4?`¡Día ${L.u} completado!`:'¡Terminaste todos los juegos!'}</h2><p style="margin:0;max-width:44ch">${L.u<4?'Mañana seguimos. Con la mente descansada juegas mejor.':'Llama a papá o a mamá para que vean lo que lograste.'}</p><div class="parent glass"><b>Para papá y mamá</b><p>En el Rincón de papás tienen lo que vimos en cada juego y una misión para hacer en casa.</p></div><button class="btn" id="c">Volver al camino</button>`);play(L.u<4?['dia_completo_01','adulto_mision']:['ev_fin_total']);$('#c').onclick=()=>{stopAudio();nx()}});
  chain(steps,closeStage)}

/* ---------- home ---------- */
const W=[0,1,0,-1];
function renderHome(){
  if(!S.kid){location.hash='perfil';return}
  const st=stage(),w=Math.min(100,S.stars/P2*100);
  $('#hero').innerHTML=`<div class="mascot">${MASCOT(120)}</div><div><h1>Hola, soy Brotito</h1><p>Hoy soy <span class="stage-name">${STAGES[st]}</span>. Cada lección me hace crecer, y cada juego de ${esc(N())} llena su barra de estrellas.</p>
   <div class="starbar"><i style="width:${w}%"></i>${[[P1,S.kid.pz1],[P2,S.kid.pz2]].map(([t])=>`<div class="pz${S.stars>=t?' got':''}" style="left:${t/P2*100-(t===P2?4:0)}%">${t}<span>${GIFT}</span></div>`).join('')}</div>
   <p class="prizes">${S.stars} de ${P2} estrellas · Premios: ${esc(S.kid.pz1||'por elegir')} y ${esc(S.kid.pz2||'por elegir')}</p></div>`;
  const firstOpen=LESS.find(l=>isOpen(l)&&!S.done[l.id]);let idx=0;
  const node=l=>{const ok=isOpen(l),d=S.done[l.id],cur=l===firstOpen,i=idx++;
    return `<button class="node u${l.u}${ok?'':' lock'}${d?' done':''}${cur?' cur':''}" data-l="${l.id}" style="transform:translateX(${W[i%4]*70}px)">${cur?'<span class="start">Empezar</span>':''}<span class="leaf">${ico(ok?l.ic:'lock')}</span>${esc(l.n)}${kid(l)&&d?`<span class="st">${[1,2,3].map(()=>starSvg(true)).join('')}</span>`:''}</button>`};
  const repOk=S.done.p1&&S.done.p2&&LESS.filter(l=>kid(l)&&S.done[l.id]).length>=4;
  $('#path').innerHTML=(repOk?programPanel()+'<h2 style="margin-top:30px">Evaluación inicial</h2>':'')+UNITS.map(([u,t,d])=>`<div class="unit glass"><h3 style="margin:0">${t}</h3><small>${d}</small></div><div class="path">${LESS.filter(l=>l.u===u).map(node).join('')}</div>`).join('')+
   `<div class="path"><button class="node fin${repOk?'':' lock'}" id="rep"><span class="leaf">${ico(repOk?'tro':'lock')}</span>Informe de ${esc(N())}</button></div>${repOk?'':'<p style="text-align:center;color:var(--muted)">El informe se abre con el Día 1 completo (al menos atención y movimiento) y 4 juegos de '+esc(N())+'.</p>'}`;
  for(const b of $$('.node[data-l]'))b.onclick=()=>{const L=LESS.find(x=>x.id===b.dataset.l);if(isOpen(L))openLesson(L)};
  $('#rep').onclick=()=>{if(repOk)location.hash='informe'};if($('#sess'))$('#sess').onclick=openSession;if($('#plan'))$('#plan').onclick=()=>{location.hash='plan'};
  const ms=LESS.filter(l=>S.done[l.id]);
  $('#corner').innerHTML=`<h2>Rincón de papás</h2><p style="color:var(--muted);margin-top:0">${esc(N())} juega solo y la app califica sola. Aquí ven lo que mostró cada juego y una misión corta para hacer en casa.</p>
   ${ms.length?ms.map(l=>{const ins=kid(l)?(S.r[l.id]?INS[l.id](S.r[l.id]):''):INS[l.id]();return `<div class="mis"><button class="chk${S.mis[l.id]?' on':''}" data-m="${l.id}" aria-label="Marcar misión como hecha">${S.mis[l.id]?'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>':''}</button><div><small>${esc(l.n)}</small>${ins?`<p class="insight">${esc(ins)}</p>`:''}<b>Misión:</b> ${esc(fx(MISSION[l.id]))}</div></div>`}).join(''):'<p><b>Completen la primera lección para ver los primeros resultados y misiones.</b></p>'}
   <p style="margin:14px 0 0"><b>Premio de la semana:</b> ${esc(S.kid.pzw||'aún no lo eligen')}. <a href="#perfil" style="color:var(--ink)">Cambiar</a></p>
   <details class="tips" style="margin-top:12px"><summary>Cómo acompañar sin ayudar <span aria-hidden="true">+</span></summary><ul>
   <li>Usen la tablet con buen volumen o audífonos, en un lugar tranquilo y sin hermanos cerca.</li><li>Quédense cerca, pero no le digan las respuestas: los juegos miden lo que sabe hacer solo.</li><li>Si se frustra, paren y sigan otro día; un día por bloque es lo ideal.</li><li>Elogien el esfuerzo ("trabajaste muy concentrado"), no la inteligencia ("qué listo").</li><li>Cumplan los premios que prometieron. Esa confianza es la base del programa.</li></ul></details>`;
  for(const b of $$('[data-m]'))b.onclick=()=>{S.mis[b.dataset.m]=!S.mis[b.dataset.m];save();if(S.mis[b.dataset.m])tone(true);renderHome()}}

/* ---------- setup ---------- */
function renderSetup(){const k=S.kid||{name:'',age:7,pz1:'',pz2:''};
  $('#setup').innerHTML=`<div class="hero glass" style="grid-template-columns:1fr;justify-items:center;text-align:center"><div class="mascot">${MASCOT(120,0)}</div><h1>${S.kid?'Ajustes':'Bienvenidos a Emanú'}</h1><p style="max-width:52ch">${S.kid?'Cambien el nombre o los premios cuando quieran.':'Emanú significa "aprendo contigo". En 4 días cortos conoceremos cómo lee y se concentra su hijo o hija: ustedes responden unas preguntas y luego juega solo, guiado por la voz de Brotito.'}</p>
   <form class="form" id="f"><label>Nombre del niño o niña<input name="name" required maxlength="30" value="${esc(k.name)}" placeholder="Ej.: Joaquín"></label>
   <label>Edad<select name="age">${[6,7,8,9].map(a=>`<option${+k.age===a?' selected':''}>${a}</option>`).join('')}</select><small>La evaluación está pensada para 6 a 9 años; las referencias son para 7.</small></label>
   <label>Primer premio (a las ${P1} estrellas)<input name="pz1" maxlength="60" value="${esc(k.pz1)}" placeholder="Ej.: ir al parque juntos"></label>
   <label>Gran premio (a las ${P2} estrellas)<input name="pz2" maxlength="60" value="${esc(k.pz2)}" placeholder="Ej.: elegir la película del sábado"></label>
   <label>Premio de la semana en el programa (meta de 15 estrellas)<input name="pzw" maxlength="60" value="${esc(k.pzw||'')}" placeholder="Ej.: elegir el postre del domingo"></label>
   <small>Consejo: premios de tiempo juntos motivan tanto como los objetos y refuerzan el vínculo.</small>
   <button class="btn sun" type="submit">${S.kid?'Guardar':'Empezar'}</button></form>${S.kid?'<p style="margin-top:18px"><a href="revision.html" style="color:var(--ink);font-weight:800">Revisar los audios de la app</a></p>':''}</div>`;
  $('#f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);const name=String(d.get('name')||'').trim();if(!name)return;
    S.kid={name,age:+d.get('age'),pz1:String(d.get('pz1')||'').trim(),pz2:String(d.get('pz2')||'').trim(),pzw:String(d.get('pzw')||'').trim()};save();location.hash='';route()}}
$('#cfg').onclick=()=>{location.hash='perfil'};

/* ---------- report ---------- */
function cards(){const r=S.r,C=[];const pI=avgS(0,9),pH=avgS(9,18);
  const na=(t,g)=>({g,t,l:'na',v:'—',u:'pendiente',p:''});
  const add=(id,g,t,fn)=>C.push(r[id]?Object.assign({g,t,p:INS[id](r[id])},fn(r[id])):na(t,g));
  C.push(pI?{g:'a',t:'Atención en casa',v:pI.m.toFixed(2),u:'de 3',l:(pI.m>=1.78||pI.c>=6)?'bad':pI.m>=1.2?'warn':'ok',p:`${pI.c} de 9 señales frecuentes (SNAP-IV, corte 1,78).`}:na('Atención en casa','a'));
  C.push(pH?{g:'a',t:'Inquietud e impulsividad',v:pH.m.toFixed(2),u:'de 3',l:(pH.m>=1.44||pH.c>=6)?'bad':pH.m>=1?'warn':'ok',p:`${pH.c} de 9 señales frecuentes (SNAP-IV, corte 1,44).`}:na('Inquietud e impulsividad','a'));
  add('k7','a','Atrapa estrellas',x=>({v:x.com+'%',u:`impulsos · ${x.om}% despistes`,l:(x.com>40||x.om>20)?'bad':(x.com>25||x.om>10)?'warn':'ok'}));
  add('k8','a','Busca las hojas',x=>({v:`${x.hit}/${x.T}`,u:`${x.fa} errores`,l:(x.hit<9||x.fa>3)?'bad':(x.hit<11||x.fa>1)?'warn':'ok'}));
  add('k9','a','Memoria de números',x=>({v:`${x.f} / ${x.b}`,u:'en orden / al revés',l:(x.f<4||x.b<2)?'bad':(x.f<5||x.b<3)?'warn':'ok'}));
  add('k1','l','Letras y sonidos',x=>({v:pct(x)+'%',u:`${x.ok} de ${x.n}`,l:pct(x)<80?'bad':pct(x)<92?'warn':'ok'}));
  add('k2','l','Juego de sonidos',x=>({v:pct(x)+'%',u:`${x.ok} de ${x.n}`,l:pct(x)<65?'bad':pct(x)<80?'warn':'ok'}));
  add('k3','l','Colores rápidos',x=>({v:x.s+' s',u:'40 colores',l:x.s>65?'bad':x.s>50?'warn':'ok'}));
  add('k4','l','Leer palabras',x=>({v:x.wcpm,u:'palabras por minuto',l:x.wcpm<12?'bad':x.wcpm<20?'warn':'ok'}));
  add('k5','l','Palabras mágicas',x=>({v:`${x.ok}/${x.n}`,u:`en ${x.s} s`,l:x.ok<7?'bad':x.ok<10?'warn':'ok'}));
  add('k6','l','Completa la frase',x=>({v:`${x.ok}/${x.n}`,u:'en 2 minutos',l:x.ok<5?'bad':x.ok<8?'warn':'ok'}));
  return C}
function renderReport(){const C=cards(),A=C.filter(c=>c.g==='a'),Lr=C.filter(c=>c.g==='l');const bad=a=>a.filter(c=>c.l==='bad').length,warn=a=>a.filter(c=>c.l==='warn').length;
  const rb=bad(Lr),ab=bad(A),n=esc(N());let h,b;
  if(rb>=2&&ab>=2){h='Señales en lectura y en atención';b='Aparecen dificultades en las dos áreas, algo frecuente. Cada una se trabaja distinto, por eso conviene que un especialista las evalúe juntas.'}
  else if(rb>=2){h='Lo principal está en la lectura';b='El patrón apunta a que leer le exige mucho esfuerzo. Cuando leer cuesta tanto, muchos niños se desconectan o se ponen inquietos en clase: la distracción puede ser consecuencia, no la causa.'}
  else if(ab>=2){h='Lo principal está en la atención';b='La lectura base está más firme que la atención y el autocontrol. Vale la pena consultar a un especialista en atención infantil.'}
  else if(rb+ab+warn(C)>=2){h='Algunas áreas para reforzar';b='No hay un patrón marcado, pero sí habilidades que mejoran con práctica diaria.'}
  else{h=`${N()} va bien en lo evaluado`;b='No aparecen señales importantes. La práctica diaria lo ayudará a mantener y subir su nivel.'}
  const risks=HIST.filter(risk),focus=C.filter(c=>c.l==='bad'||c.l==='warn').map(c=>c.t);
  const card=c=>`<div class="rc glass ${c.l}"><span class="tag">${{ok:'Bien',warn:'Reforzar',bad:'Prioridad',na:'Pendiente'}[c.l]}</span><h3>${esc(c.t)}</h3><div class="v">${esc(c.v)} <small style="font:700 14px Nunito;color:var(--muted)">${esc(c.u)}</small></div>${c.p?`<p>${esc(c.p)}</p>`:''}</div>`;
  $('#report').innerHTML=`<p><a href="#" style="color:var(--ink);font-weight:800">Volver al camino</a></p>
  <div class="verdict glass"><div class="mascot">${MASCOT(110)}</div><div><h1 style="font-size:clamp(28px,5vw,40px)">${esc(h)}</h1><p style="margin:0">${esc(b)}</p></div></div>
  <h2>Lectura</h2><div class="cards">${Lr.map(card).join('')}</div>
  <h2>Atención, autocontrol y memoria</h2><div class="cards">${A.map(card).join('')}</div>
  ${risks.length?`<div class="sect glass"><h3>Factores a tener en cuenta</h3><ul>${risks.map(x=>`<li><b>${esc(fx(x[1]))}</b> ${esc(x[4])}</li>`).join('')}</ul></div>`:''}
  <div class="sect glass"><h3>El programa de ${n}</h3><p>El programa avanza por niveles y alterna entre áreas según estos resultados. Empezará enfocándose en: <b>${esc(focus.length?focus.join(', '):'mantener y subir su nivel en todas las áreas')}</b>.</p><ul>
   <li><b>10 a 15 minutos al día</b>, guiado por la voz de Brotito.</li>
   <li><b>Sube de nivel</b> cuando domina un paso, y repasa con ejercicios más fáciles cuando algo le cuesta.</li>
   <li><b>Brotito sigue creciendo</b> y los premios reales continúan, con metas semanales.</li>
   <li><b>Minievaluación cada 15 sesiones</b> y unas preguntas para ustedes, para ajustar el plan.</li></ul>
   <p style="color:var(--muted)">El programa complementa, no reemplaza, una evaluación profesional.</p></div>
  <div class="sect glass"><h3>Siguiente paso recomendado</h3><ul>
   ${S.p.h3!==0?'<li>Revisar la vista (y si pueden, la audición) antes de todo.</li>':''}
   <li>Llevar este resumen a un neuropediatra o psicólogo infantil y a un psicopedagogo. Para hablar de TDAH, las señales deben verse en casa y en la escuela por al menos 6 meses; pregunten a la profesora si ella ve lo mismo.</li>
   <li>Las metas son orientativas para 7 años: úsenlas como punto de partida para medir el avance.</li></ul></div>
  <div class="row"><button class="btn" id="cp">Copiar resumen para el especialista</button><span id="cpm"></span><span style="flex:1"></span><button class="btn soft" id="rst">Borrar datos</button></div>`;
  $('#cp').onclick=async()=>{const t=`Evaluación inicial de ${N()} (${S.kid.age} años), ${new Date().toLocaleDateString('es-EC')}\n${h}. ${b}\n\n`+C.map(c=>`- ${c.t}: ${c.v} ${c.u} [${{ok:'bien',warn:'reforzar',bad:'prioridad',na:'pendiente'}[c.l]}]`).join('\n')+(risks.length?'\n\nFactores: '+risks.map(x=>fx(x[1])).join(' | '):'')+'\n\nInstrumentos: SNAP-IV 18 ítems (padres); tareas autoadministradas en tablet: sonido-letra, conciencia fonológica, nombrado rápido de colores, lectura silenciosa palabra-dibujo (1 min), pseudopalabras (escucha y elige), completar frases (2 min), go/no-go, búsqueda visual, dígitos directos e inversos. Tamizaje, no diagnóstico.';
    try{await navigator.clipboard.writeText(t);$('#cpm').textContent='Copiado.'}catch(e){$('#cpm').textContent='Este navegador no permitió copiar.'}};
  $('#rst').onclick=e=>{const btn=e.currentTarget;if(btn.dataset.c){S=blank();save();location.hash='perfil';route()}else{btn.dataset.c=1;btn.textContent='Toca otra vez para borrar todo';btn.classList.remove('soft');btn.classList.add('no')}}}

/* ================= PROGRAMA PROGRESIVO ================= */
Object.assign(AUD,{
ins_unir_silabas:'Escucha las partes, júntalas y toca el dibujo...',ins_final:'Toca el dibujo que termina con el sonido...',ins_cambiar:'Escucha bien: vamos a cambiar un sonido.',
ins_letra_dibujo:'Mira la letra y toca el dibujo que empieza con su sonido.',ins_silaba:'Toca la sílaba...',ins_lee_dibujo:'Lee la palabra con tus ojitos y toca su dibujo.',
ins_lee_lista:'Lee la lista en voz alta, lo más rápido que puedas sin equivocarte. Toca terminé al acabar.',ins_lee_otra_vez:'¡Otra vez! Cada vez que la lees, la lees más rápido.',ins_record:'¡Nuevo récord! Leíste más rápido que la vez pasada.',
ins_escucha_frase:'Escucha la frase y toca el dibujo que corresponde.',ins_lee_frase:'Lee la frase y toca el dibujo que corresponde.',ins_completa:'Lee la frase y toca la palabra que falta.',
ins_cuento:'Escucha el cuento con atención. Después te haré unas preguntas.',ins_estrellas:'Toca las estrellas, no toques las nubes.',ins_cambio_regla:'¡Cambio de reglas! Ahora toca las nubes y no las estrellas.',
ins_escucha_clave:'Voy a decir muchas palabras. Toca la pantalla solo cuando escuches la palabra...',ins_numeros:'Escucha los números y tócalos en el mismo orden.',ins_colores:'Mira en qué orden se encienden los colores y repítelo.',
ins_numeros_reves:'Escucha los números y tócalos al revés.',ins_ordenes:'Escucha toda la instrucción antes de tocar. Después hazla en el mismo orden.',
nivel_sube_01:'¡Subiste de nivel! Ahora los retos serán un poquito más difíciles.',nivel_sube_02:'¡Nuevo nivel desbloqueado! Eres cada vez más fuerte.',nivel_repaso:'Hoy vamos a repasar para que te salga aún mejor.',nivel_maximo:'¡Llegaste al nivel más alto! Eres un campeón.',
dia_completo_02:'¡Misión del día cumplida!',racha_dias_3:'¡Tres días seguidos jugando! Así se crece.',racha_dias_7:'¡Una semana completa! Brotito está feliz.',
gen_adios_01:'¡Gracias por jugar conmigo! Nos vemos mañana.',gen_adios_02:'¡Hoy creciste mucho! Descansa y mañana seguimos.',crece_regar:'Cada actividad que haces es como agua para mí.',crece_5_arbol:'¡Ahora soy un árbol fuerte! Crecimos juntos.',
adulto_preguntas:'Hoy papá o mamá tienen que responder unas preguntitas. ¡Llámalos!',
cam_1:'Si en pato cambio la p por la g, ¿qué dibujo es?',cam_2:'Si en casa cambio la c por la t, ¿qué dibujo es?',cam_3:'Si en cama cambio la c por la r, ¿qué dibujo es?',
ord_1:'Toca el sol y después la luna.',ord_2:'Toca el perro y después el gato.',ord_3:'Toca la casa, después el árbol y al final la flor.',ord_4:'Toca el pez, después la uva y al final el tren.',ord_5:'Primero toca la estrella, después el sol, y al final la luna.',ord_6:'Antes de tocar el gato, toca el perro.',
adi_1:'Es amarillo y brilla en el cielo de día.',adi_2:'Tiene cuatro patas, dice guau y mueve la cola.',adi_3:'Es frío, dulce y se derrite si hace calor.',adi_4:'Vive en el agua, tiene aletas y nada todo el día.',adi_5:'Sirve para abrir la puerta de la casa.',adi_6:'Sale de noche y a veces está redonda.',adi_7:'Tiene dos ruedas y pedales para pasear.',adi_8:'Lleva su casa en la espalda y camina muy lento.',adi_9:'Es roja, pequeña y tiene semillas por fuera.',adi_10:'Vuela muy alto y lleva gente de viaje.',adi_11:'Tiene alas de colores y antes era un gusano.',adi_12:'Se pone en los pies para caminar.',
cue_1:'Tomás tiene un perro que se llama Lolo. Lolo es pequeño y de color café. Un día, Lolo se escapó al parque. Tomás lo buscó debajo de los árboles y lo encontró jugando con una pelota roja. Los dos regresaron felices a casa.',
cue_2:'Ana sembró una semilla en una maceta. Todos los días le ponía agua y la dejaba al sol. Después de una semana salió un brote verde. Ana estaba tan contenta que le puso un nombre: Brotito.',
cue_3:'Era el cumpleaños de Pedro. Su abuela le trajo un regalo grande envuelto en papel azul. Pedro lo abrió con cuidado y encontró una bicicleta roja. Esa tarde aprendió a andar sin rueditas, aunque se cayó dos veces.',
cue_1_p1:'¿Cómo se llama el perro?',cue_1_p2:'¿A dónde se escapó Lolo?',cue_1_p3:'¿Con qué estaba jugando?',cue_1_p4:'¿Por qué regresaron felices?',cue_1_p5:'¿Qué crees que hará Tomás para que Lolo no se escape otra vez?',
cue_2_p1:'¿Qué sembró Ana?',cue_2_p2:'¿Qué le ponía todos los días?',cue_2_p3:'¿Qué nombre le puso al brote?',cue_2_p4:'¿Por qué creció la semilla?',cue_2_p5:'¿Qué crees que pasará si Ana sigue cuidándola?',
cue_3_p1:'¿Quién le trajo el regalo a Pedro?',cue_3_p2:'¿De qué color era la bicicleta?',cue_3_p3:'¿Cuántas veces se cayó?',cue_3_p4:'¿Cómo crees que se sintió Pedro al aprender?',cue_3_p5:'¿Qué nos enseña Pedro cuando se cae y sigue intentando?'});
Object.assign(FON,{rr:'rrr',nn:'ñ',y:'y',ch:'ch'});

Object.assign(PIC,{rama:['🌿','rama'],jirafa:['🦒','jirafa']});
const SYL={ballena:3,abeja:3,oveja:3,jirafa:3,cangrejo:3,gallina:3,ardilla:3,pinguino:3,dinosaurio:4,sandia:3,galleta:3,zanahoria:4,cereza:3,bus:1,helicoptero:5,planeta:3,ambulancia:4,montana:3,arcoiris:4,girasol:3,guitarra:3,cometa:3,trompeta:3,sol:1,pan:1,pez:1,flor:1,tren:1,pie:1,luz:1,pelota:3,tomate:3,zapato:3,conejo:3,tortuga:3,camisa:3,helado:3,regalo:3,caballo:3,manzana:3,cohete:3,platano:3,corazon:3,campana:3,estrella:3,caracol:3,jirafa:3,mariposa:4,bicicleta:4,elefante:4,chocolate:4};
for(const k in PIC)if(!SYL[k])SYL[k]=2;
const SEPW=['sol','pan','pez','casa','luna','pato','mano','oso','uva','taza','cama','pelota','tomate','zapato','conejo','mariposa','elefante',"tigre","cerdo","pollo","ballena","pulpo","abeja","loro","zorro","lobo","oveja","jirafa","gallina","sopa","limon","coco","galleta","torta","zanahoria","papa","cereza","mango","carro","moto","planeta","montana","ola","girasol","tambor","robot","dado","guitarra","cometa"];
for(const w of SEPW)SEP[w]=SEP[w]||w;
const firstSound=w=>{const s=PIC[w][1].normalize('NFD').replace(/[̀-ͯ]/g,'');if(s.startsWith('ch'))return'ch';if(s.startsWith('ll'))return'y';if(s.startsWith('qu'))return'k';const c=s[0];if(c==='h')return null;if(c==='r')return'rr';if(c==='c')return'k';if(c==='z')return's';if(c==='v')return'b';return c};
const lastSound=w=>{const s=PIC[w][1].normalize('NFD').replace(/[̀-ͯ]/g,'');const c=s.slice(-1);return c==='z'?'s':c};
const RIMAS=[['gato','pato','zapato'],['queso','hueso'],['casa','taza'],['raton','corazon','avion'],['sol','caracol'],['tomate','chocolate'],['cama','rama']];
const ADI=[['sol'],['perro'],['helado'],['pez'],['llave'],['luna'],['bicicleta'],['caracol'],['fresa'],['avion'],['mariposa'],['zapato'],["gato"],["vaca"],["pato"],["leon"],["elefante"],["abeja"],["pulpo"],["tortuga"],["jirafa"],["buho"],["platano"],["sandia"],["limon"],["pan"],["huevo"],["torta"],["zanahoria"],["maiz"],["carro"],["helicoptero"],["barco"],["tren"],["bus"],["estrella"],["nube"],["arcoiris"],["arbol"],["volcan"],["pelota"],["tambor"],["guitarra"],["libro"],["cama"]];
const CUE={1:[['Lolo','Tomás','Pedro'],['Al parque','A la escuela','Al mar'],['Una pelota','Un globo','Un libro'],['Porque Tomás encontró a Lolo','Porque llovió','Porque comieron helado'],['Cerrar bien la puerta','Comprar un gato','Ir a la playa']],
 2:[['Una semilla','Una flor','Un árbol'],['Agua','Leche','Jugo'],['Brotito','Lolo','Ana'],['Porque la cuidó con agua y sol','Porque la pintó','Porque la guardó en un cajón'],['Crecerá y tendrá flores','Se volverá piedra','Se irá volando']],
 3:[['Su abuela','Su papá','Su maestra'],['Roja','Azul','Verde'],['Dos','Una','Cinco'],['Feliz y orgulloso','Aburrido','Enojado'],['Que si te caes, te levantas y sigues','Que no hay que intentar','Que las bicicletas son malas']],4:[["A la granja de su abuelo", "A la escuela", "A la playa"], ["Blanca", "Negra", "Café"], ["Pasto", "Leche", "Pan"], ["Porque tenía miedo del perro", "Porque tenía frío", "Porque quería dormir"], ["Porque Martina fue amable con ella", "Porque Martina le gritó", "Porque la oveja estaba perdida"]],5:[["Una ensalada de frutas", "Una sopa", "Una torta"], ["Su papá", "Su abuela", "Su hermana"], ["Los limones", "Las uvas", "El mango"], ["Porque se le olvidaron los limones", "Porque quería un helado", "Porque estaba lloviendo"], ["Porque Mateo le preparó una sorpresa", "Porque Mateo rompió un plato", "Porque Mateo se fue a dormir"]],6:[["Con un telescopio", "Con unas gafas", "Con una linterna"], ["Llena", "Escondida", "Roja"], ["Un cohete", "Un perro", "Una casa"], ["Porque iba a pedir un deseo", "Porque tenía sueño", "Porque le dolían"], ["Porque quiere ser astronauta", "Porque se lo pidió la maestra", "Porque no tenía papel"]],7:[["Una semilla de girasol", "Un árbol", "Una papa"], ["Junto a la ventana", "Debajo de la cama", "En el baño"], ["Su hermana", "Su perro", "Su abuelo"], ["Para que le diera el sol", "Para que no se mojara", "Para esconderla"], ["Porque Daniel lo cuidó todos los días", "Porque llovió una vez", "Porque lo pintó de amarillo"]],8:[["Con una cometa", "Con una pelota", "Con un robot"], ["En un árbol", "En una casa", "En un carro"], ["Saltaron de alegría", "Lloraron", "Se fueron a dormir"], ["Porque el viento soplaba fuerte", "Porque era muy pesada", "Porque Nico la lanzó"], ["Porque la cometa se soltó sin romperse", "Porque llegó la noche", "Porque se cansaron"]],9:[["Sobre un dinosaurio", "Sobre un gato", "Sobre el mar"], ["Levantó la mano y esperó", "Gritó muy fuerte", "Se salió de la clase"], ["En el museo", "En el parque", "En la televisión"], ["Porque esperó su turno", "Porque interrumpió", "Porque estaba dormido"], ["Porque esperó y compartió lo que sabía", "Porque llegó tarde", "Porque perdió el cuaderno"]],10:[["A la playa", "A la montaña", "Al cine"], ["De lado", "Saltando", "Hacia atrás"], ["Un castillo de arena", "Un dibujo", "Una sopa"], ["Porque el cangrejo vive cerca del mar", "Porque la mordió", "Porque era feo"], ["Para que Paula supiera dónde vive", "Para asustarla", "Para comprarlo"]],11:[["Una sirena", "Una canción", "Un perro"], ["Se movieron a un lado", "Se pararon en la mitad", "Pitaron fuerte"], ["Al hospital", "A la escuela", "Al parque"], ["Para dejar pasar a la ambulancia", "Porque estaba lloviendo", "Porque se acabó la calle"], ["Para ayudar a la gente", "Para ir muy rápido", "Para hacer ruido"]],12:[["Los domingos", "Los lunes", "Todos los días"], ["La harina con agua", "El azúcar con sal", "La leche con jugo"], ["Con chocolate", "Con sopa", "Con helado"], ["Porque el pan no crecería", "Porque está dormido", "Porque no alcanza"], ["Porque el pan se está cocinando", "Porque hay flores", "Porque llovió"]],13:[["A una montaña", "A un barco", "A un edificio"], ["Nieve", "Flores", "Una casa"], ["A una laguna azul", "A la playa", "A la escuela"], ["Porque hacía frío", "Porque llovía", "Porque era su cumpleaños"], ["Porque Ana estaba cansada", "Porque era de noche", "Porque se perdieron"]],14:[["Con cajas de cartón", "Con piedras", "Con hojas"], ["Dos botones", "Dos uvas", "Dos monedas"], ["Su hermano", "Su maestra", "Su gato"], ["Porque el robot no se movía", "Porque se rompió la mesa", "Porque perdió un zapato"], ["Porque se divirtieron imaginando", "Porque estaba lloviendo", "Porque no tenían tarea"]],15:[["Un pollito", "Un gato", "Una pelota"], ["Con una toalla", "Con una hoja", "Con un periódico"], ["Detrás de la casa", "En el techo", "En la tienda"], ["Para que se calentara", "Para que durmiera", "Para verlo mejor"], ["Porque vio a su mamá", "Porque tenía miedo de Gabriel", "Porque quería jugar"]]};
SENT.push(['El sol sale de','.','día',['noche','agua']],['Uso el lápiz para','.','escribir',['nadar','dormir']],['El gato dice','.','miau',['guau','muu']],['Mi abuela me lee un','.','cuento',['zapato','plato']],['Las flores necesitan agua y','.','sol',['zapatos','sillas']],['Antes de comer me lavo las','.','manos',['orejas','sillas']]);
const PSE3=['dimola','sacupe','lerafo','tumesi','bolito','alpe','ermo','ilsa','ontu','urpa'],PSE4=['plina','drefo','clamo','grusa','frepi','blado','trosi','glema','prute','crafo'];
const TRAB=['flor','tren','globo','libro','fresa','platano','bicicleta','estrella'];
const LV=[['a','e','i','o','u'],['m','s','l','f','n'],['p','t','d','b','c'],['r','rr','g','j','ch','ñ','ll'],['qu','h']];
const FONOF={c:'k',qu:'k','ñ':'nn',ll:'y',rr:'rr',r:'r'};
const AREAS=[
 {id:'A1',n:'Sonidos',ic:'wave',u:'u2',lv:['Palmadas y sílabas','Rimas','Sonido inicial','Sonido final','Unir y cambiar sonidos']},
 {id:'A2',n:'Letras',ic:'aa',u:'u2',lv:['Vocales','m, s, l, f, n','p, t, d, b, c','r, rr, g, j, ch, ñ, ll','qu y h muda']},
 {id:'A3',n:'Lectura',ic:'book',u:'u3',lv:['Sílabas','Palabras cortas','Palabras largas','Sílabas trabadas','Lectura rápida']},
 {id:'A4',n:'Comprensión',ic:'tale',u:'u3',lv:['Adivinanzas escuchadas','Adivinanzas leídas','Completa la frase','Cuentos: qué pasó','Cuentos: por qué']},
 {id:'A5',n:'Atención',ic:'star',u:'u4',lv:['Estrellas lentas','Estrellas rápidas','Cambio de reglas','Busca y encuentra','Palabra clave']},
 {id:'A6',n:'Memoria',ic:'num',u:'u4',lv:['2 y 3 números','4 y 5 números','Secuencia de colores','Números al revés','Instrucciones largas']}];
const NOPT=r=>r?2:3;

/* ---- area status from the evaluation, weights, setup ---- */
function areaStatus(){const C=cards(),by={};for(const c of C)by[c.t]=c.l;const worst=(...ks)=>{const ls=ks.map(k=>by[k]).filter(l=>l&&l!=='na');return ls.includes('bad')?'bad':ls.includes('warn')?'warn':ls.length?'ok':'na'};
 return{A1:worst('Juego de sonidos'),A2:worst('Letras y sonidos'),A3:worst('Leer palabras','Palabras mágicas','Colores rápidos'),A4:worst('Completa la frase'),A5:worst('Atrapa estrellas','Busca las hojas','Atención en casa','Inquietud e impulsividad'),A6:worst('Memoria de números')}}
function initProg(){if(S.prog)return;const st=areaStatus(),areas={};for(const a of AREAS)areas[a.id]={lvl:st[a.id]==='ok'?2:1,hist:[],rep:false};
 S.prog={areas,status:st,sessions:0,days:[],gstars:0,goal:15,concern:null,checkAt:7,today:null};save()}
const W8={bad:3,warn:2,ok:1,na:2};
const weight=id=>{const p=S.prog;let w=W8[p.status[id]]||2;const c=p.concern;if(c==='lectura'&&(id==='A3'||id==='A4'||id==='A1'))w+=1;if(c==='atencion'&&(id==='A5'||id==='A6'))w+=1;if(c==='conducta'&&id==='A5')w+=1;if(pf('memory')&&id==='A6')w+=1;if(pf('speech')&&id==='A1')w+=1;if(pf('family')&&(id==='A1'||id==='A2'))w+=1;if((pf('school')||pf('wait'))&&id==='A5')w+=1;if(p.areas[id].lvl===5&&p.areas[id].hist.slice(-2).every(h=>h.lvl===5&&h.acc>=.8))w=Math.max(1,w-1);return w};
function planSession(){const ids=AREAS.map(a=>a.id),pickW=pool=>{const tot=pool.reduce((s,id)=>s+weight(id),0);let r=Math.random()*tot;for(const id of pool){r-=weight(id);if(r<=0)return id}return pool[0]};
 const plan=[];let pool=[...ids];for(let k=0;k<2;k++){const id=pickW(pool);plan.push(id);pool=pool.filter(x=>x!==id)}
 const strong=pool.filter(x=>x!=='A5').sort((a,b)=>weight(a)-weight(b))[0];plan.push(strong);
 plan.push(plan.includes('A5')?(plan.includes('A6')?pool.find(x=>!plan.includes(x)):'A6'):'A5');if(nActs()===3)plan.splice(pf('gentle')?1:2,1);if(pf('gentle')){plan.splice(plan.indexOf(strong),1);plan.unshift(strong)}return plan.filter(Boolean)}
const todayStr=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
function streakDays(){const ds=[...new Set(S.prog.days)].sort();if(!ds.length)return 0;let n=1;for(let i=ds.length-1;i>0;i--){const a=new Date(ds[i]+'T12:00'),b=new Date(ds[i-1]+'T12:00');if(Math.round((a-b)/864e5)===1)n++;else break}
 const last=new Date(ds[ds.length-1]+'T12:00'),now=new Date(todayStr()+'T12:00');return Math.round((now-last)/864e5)<=1?n:0}

/* ---- activity generators: return mc items ---- */
const pics=(ans,pool,k)=>{const o=shuffle([ans,...shuffle(pool.filter(x=>x!==ans)).slice(0,k-1)]);return{opts:o.map(picOpt),ans:o.indexOf(ans)}};
const words=(ans,pool,k)=>{const o=shuffle([ans,...shuffle(pool.filter(x=>x!==ans)).slice(0,k-1)]);return{opts:o.map(x=>({html:esc(x),cls:'word'})),ans:o.indexOf(ans)}};
const ALLW=Object.keys(PIC);
function genA1(l,r){const k=NOPT(r),out=[];
 for(let i=0;i<8;i++){
  if(l===1){if(i%2){const w=pickI(SEPW);out.push({prompt:['ins_unir_silabas','pal_'+w+'_sep'],replay:['pal_'+w+'_sep'],...pics(w,ALLW,k)})}
   else{const w=pickI(ALLW.filter(x=>SYL[x]<=4));out.push({prompt:['ins_palmadas','pal_'+w],replay:['pal_'+w],head:`<div class="target glass">${PIC[w][0]}</div>`,opts:[1,2,3,4].slice(0,r?3:4).map(n=>({html:String(n),cls:'letter'})),ans:Math.min(SYL[w],r?3:4)-1})}}
  else if(l===2){const g=pick(RIMAS),[w,a]=shuffle(g);const others=RIMAS.filter(x=>x!==g).flat();out.push({prompt:['ins_rima','pal_'+w],replay:['pal_'+w],head:`<div class="target glass">${PIC[w][0]}</div>`,...pics(a,others.concat([a]),k)})}
  else if(l===3){const w=pickI(ALLW.filter(x=>firstSound(x)&&x!==LEXW[letK(firstSound(x))]));const f=firstSound(w);const pool=notEx(f,ALLW.filter(x=>firstSound(x)&&firstSound(x)!==f));const sim=pf('speech')&&SIM[f]?pool.filter(x=>firstSound(x)===SIM[f]):[];const o=shuffle([w,...(sim.length?[pick(sim)]:[]),...shuffle(pool.filter(x=>!sim.includes(x))).slice(0,k-1-(sim.length?1:0))]);out.push({prompt:['ins_inicial',letC(f)],replay:[letC(f)],opts:o.map(picOpt),ans:o.indexOf(w)})}
  else if(l===4){const FINC=['sol','pan','pez','flor','tren','luz','raton','avion','arbol','lapiz','corazon','caracol'];const w=pick(FINC.filter(x=>x!==LEXW[letK(lastSound(x))])),f=lastSound(w);const pool=notEx(f,ALLW.filter(x=>lastSound(x)!==f));out.push({prompt:['ins_final',letC(f)],replay:[letC(f)],...pics(w,pool.concat([w]),k)})}
  else{if(i%3===2){const c=pick([[1,'gato'],[2,'taza'],[3,'rama']]);out.push({prompt:['ins_cambiar','cam_'+c[0]],replay:['cam_'+c[0]],...pics(c[1],ALLW,k)})}
   else{const w=pick(Object.keys(SEG));out.push({prompt:['ins_unir','seg_'+w],replay:['seg_'+w],...pics(w,ALLW,k)})}}}
 return out}
function genA2(l,r){const k=r?2:4,set=LV[l-1],pool=LV.slice(0,l).flat(),out=[];
 for(let i=0;i<8;i++){const x=pick(set);const byLetter=ALLW.filter(w=>PIC[w][1].startsWith(x)&&!(x==='c'&&PIC[w][1].startsWith('ch')));
  if(i%2&&byLetter.length){const w=pickI(byLetter);const others=ALLW.filter(y=>!PIC[y][1].startsWith(x[0]));out.push({prompt:['ins_letra_dibujo'],head:`<div class="target glass">${x}</div>`,...pics(w,others.concat([w]),Math.min(k,3))})}
  else if(x!=='h'){const o=shuffle([x,...shuffle((pool.length>3?pool:LETALL).filter(y=>y!==x&&(FONOF[y]||y)!==(FONOF[x]||x))).slice(0,k-1)]);out.push({prompt:['ins_letra',letC(x)],replay:[letC(x)],opts:o.map(y=>({html:y,cls:'letter'})),ans:o.indexOf(x)})}
  else{const w=pick(byLetter);out.push({prompt:['ins_letra_dibujo'],head:`<div class="target glass">h</div>`,...pics(w,ALLW.filter(y=>!PIC[y][1].startsWith('h')).concat([w]),3)})}}
 return out}
function genA3(l,r){const k=NOPT(r)+1,out=[];
 for(let i=0;i<8;i++){
  if(l===1){const c=pick(['m','p','s','l','t','n']),v=pick(['a','e','i','o','u']),syl=c+v;const opts=new Set([syl]);while(opts.size<k)opts.add(pick(['m','p','s','l','t','n'])+pick(['a','e','i','o','u']));const o=shuffle([...opts]);out.push({prompt:['ins_silaba','sil_'+syl],replay:['sil_'+syl],opts:o.map(x=>({html:x,cls:'letter'})),ans:o.indexOf(syl)})}
  else if(l===2||l===3||l===4){if(l>2&&i%2){const P=l===3?PSE3:PSE4,w=pick(P);out.push({prompt:['ins_magica','pse_'+w],replay:['pse_'+w],...words(w,P,k-1)})}
   else{const pool=l===2?ALLW.filter(x=>SYL[x]<=2):l===3?ALLW.filter(x=>SYL[x]>=3):TRAB;const w=pickI(pool);out.push({prompt:i===0?['ins_lee_dibujo']:[],head:`<div class="target glass">${PIC[w][1]}</div>`,...pics(w,ALLW,k)})}}}
 return out}
const CUET={1:'animales',2:'naturaleza',3:'juguetes',4:'animales',5:'comida',6:'espacio',7:'naturaleza',8:'juguetes',9:'escuela',10:'animales',11:'espacio',12:'comida',13:'naturaleza',14:'juguetes',15:'animales'};
function pickStory(){const p=S.prog||{};const recent=p.cues||[];const all=Object.keys(CUE).map(Number);let pool=all.filter(n=>!recent.includes(n));if(!pool.length)pool=all;
 const fav=pool.filter(n=>(p.int||[]).includes(CUET[n]));const n=fav.length&&Math.random()<.6?pick(fav):pick(pool);if(S.prog){p.cues=[n].concat(recent).slice(0,6)}return n}
function genA4(l,r){const k=NOPT(r),out=[];
 if(l<=2){for(const i of shuffle([...ADI.keys()]).slice(0,6)){const a=ADI[i][0];out.push({prompt:l===1?(out.length?['adi_'+(i+1)]:['ins_escucha_frase','adi_'+(i+1)]):(out.length?[]:['ins_lee_frase']),replay:l===1?['adi_'+(i+1)]:['ins_lee_frase'],head:l===2?`<div class="sent glass">${esc(AUD['adi_'+(i+1)])}</div>`:'',...pics(a,ALLW,k)})}return out}
 if(l===3){for(const s of shuffle(SENT).slice(0,8)){const [a,b,w,d]=s;const o=shuffle([w,...d.slice(0,k-1)]);out.push({prompt:out.length?[]:['ins_completa'],head:`<div class="sent glass">${esc(a)} <b>&nbsp;</b>${esc(b)}</div>`,opts:o.map(x=>({html:esc(x),cls:'word'})),ans:o.indexOf(w)})}return out}
 const n=pickStory(),qs=l===4?[0,1,2]:[3,4];
 qs.forEach((q,j)=>{const op=CUE[n][q];const o=shuffle(op.slice(0,k));out.push({prompt:j===0?['ins_cuento','cue_'+n,'cue_'+n+'_p'+(q+1)]:['cue_'+n+'_p'+(q+1)],replay:['cue_'+n+'_p'+(q+1)],head:j===0?`<div class="sent glass" style="font-size:20px;text-align:left">${esc(AUD['cue_'+n])}</div>`:'',opts:o.map(x=>({html:esc(x),cls:'word'})),ans:o.indexOf(op[0])})});
 return out}

/* attention and memory activities (custom runners returning accuracy 0..1) */
function actGNG(l,done){const fast=l>=2,shift=l===3;const sh=pf('short')&&(PG().sessions||0)<14;const seq=shuffle([...Array(sh?13:18).fill(1),...Array(sh?6:8).fill(0)]);let k=-1,resp=false,to1,to2,ok=0,rule=1;
 show(`<p style="margin:0;font-weight:800" id="rl">Toca las estrellas</p><div class="gng glass" id="pad" role="button" aria-label="Tocar"></div>`);const pad=$('#pad');
 const next=()=>{if(k>=0){const tgt=seq[k]===rule;if(tgt===resp)ok++}k++;prog(k/seq.length);
  if(shift&&k===Math.round(seq.length/2)){rule=0;$('#rl').textContent='¡Ahora toca las nubes!';play('ins_cambio_regla');setTimeout(cont,2600);return}cont()};
 const cont=()=>{if(k>=seq.length){stopFn=null;return done(ok/seq.length)}resp=false;pad.innerHTML=seq[k]?STAR:CLOUD;to1=setTimeout(()=>{pad.innerHTML=''},fast?600:1000);to2=setTimeout(next,(fast?1100:1700)+Math.random()*400)};
 pad.onpointerdown=e=>{e.preventDefault();if(k<0||resp||k>=seq.length)return;resp=true;tone(seq[k]===rule)};
 stopFn=()=>{clearTimeout(to1);clearTimeout(to2)};play('ins_estrellas').then(()=>{if(k<0)next()})}
function actHunt(l,done){const T=15,n=60;const items=shuffle([...Array(T).fill('t'),...Array(n-T).fill(0).map((_,i)=>['y','d','f','g'][i%4])]);
 const draw=t=>t==='t'?SH.leaf('#2f9e6e'):t==='y'?SH.leaf('#f2c318'):t==='d'?SH.drop('#2f9e6e'):t==='g'?SH.leaf('#5aa9e6'):SH.flower('#ff9fb8');
 const t0=performance.now();let hit=0,fa=0,over=false;
 show(`<div class="row" style="justify-content:center"><span class="timer" id="tm">50</span><button class="btn soft" id="fin">¡Terminé!</button></div><div class="hunt glass" style="grid-template-columns:repeat(10,minmax(0,1fr))">${items.map((t,i)=>`<button data-i="${i}" aria-label="figura">${draw(t)}</button>`).join('')}</div>`);
 const fin=()=>{if(over)return;over=true;clearInterval(tm);stopFn=null;done(Math.max(0,(hit-fa)/T))};
 const tm=setInterval(()=>{const r=50-(performance.now()-t0)/1000;prog(1-r/50);const e=$('#tm');if(e)e.textContent=Math.max(0,Math.ceil(r));if(r<=0)fin()},250);
 stopFn=()=>clearInterval(tm);$('#fin').onclick=fin;play('ev_hoja_intro');
 for(const b of $$('.hunt button'))b.onclick=()=>{if(b.classList.contains('hit'))return;b.classList.add('hit');if(items[+b.dataset.i]==='t'){hit++;tone(true);if(hit===T)setTimeout(fin,400)}else fa++}}
async function actKey(l,done){const target=pickI(['gato','sol','casa','luna','perro','pato','oso','pez','tren','flor']);const seq=shuffle([...Array(5).fill(target),...shuffle(ALLW.filter(x=>x!==target&&SYL[x]<=2)).slice(0,15)]);let ok=0,resp=false;
 show(`<p style="margin:0;font-weight:800">Toca solo cuando oigas</p><div class="target glass">${PIC[target][0]}</div><div class="gng glass" id="pad" role="button" aria-label="Tocar" style="aspect-ratio:2/1"></div>`);
 const pad=$('#pad');pad.onpointerdown=e=>{e.preventDefault();if(resp)return;resp=true;pad.classList.add('ok');setTimeout(()=>pad.classList.remove('ok'),200)};
 stopAudio();const my=tok;await playOne('ins_escucha_clave',my);await playOne('pal_'+target,my);await new Promise(r=>setTimeout(r,800));
 for(let i=0;i<seq.length;i++){if(my!==tok)return;resp=false;prog(i/seq.length);await playOne('pal_'+seq[i],my);await new Promise(r=>setTimeout(r,1300));if((seq[i]===target)===resp)ok++}
 done(ok/seq.length)}
async function actDigits(l,done){const rev=l===4,lens=l===1?[2,2,3,3,3,3]:l===2?[4,4,4,5,5,5]:[2,2,3,3,4,4];let ok=0;
 for(let t=0;t<lens.length;t++){const len=lens[t];const seq=[];while(seq.length<len){const d=1+Math.floor(Math.random()*9);if(!seq.includes(d))seq.push(d)}const ans=rev?[...seq].reverse():seq;prog(t/lens.length);
  const r=await new Promise(res=>{let typed=[];show(`<p style="margin:0;font-weight:800">${rev?'Al revés':'En orden'} · ${len} números</p><div class="typed glass" id="ty" style="padding:6px 20px;min-width:200px">&nbsp;</div><div class="keypad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="btn" data-n="${n}" disabled>${n}</button>`).join('')}</div>`);
   (async()=>{stopAudio();const my=tok;if(t===0)await playOne(rev?'ins_numeros_reves':'ins_numeros',my);await new Promise(r=>setTimeout(r,400));for(const d of seq){if(my!==tok)return;await playOne('num_'+d,my);await new Promise(r=>setTimeout(r,550))}
    $$('[data-n]').forEach(b=>b.disabled=false);for(const b of $$('[data-n]'))b.onclick=()=>{typed.push(+b.dataset.n);$('#ty').textContent=typed.join(' ');if(typed.length===len){$$('[data-n]').forEach(x=>x.disabled=true);const good=typed.join()===ans.join();tone(good);if(good)setTimeout(()=>res(good),500);else{$('#ty').innerHTML=`Era: <span style="color:var(--hope)">${ans.join(' ')}</span>`;play('fb_ayuda_02').then(()=>setTimeout(()=>res(good),1200))}}}})()});
  if(r)ok++}
 done(ok/lens.length)}
async function actSimon(l,done){const C=['#e0473f','#2e66d1','#2c9b48','#f2c318'];const lens=[3,3,4,4,5,5];let ok=0;
 for(let t=0;t<lens.length;t++){const seq=Array.from({length:lens[t]},()=>Math.floor(Math.random()*4));prog(t/lens.length);
  const r=await new Promise(res=>{let typed=[];show(`<p style="margin:0;font-weight:800">Mira y repite</p><div class="keypad" style="grid-template-columns:repeat(2,120px)">${C.map((c,i)=>`<button class="btn" data-c="${i}" disabled style="height:120px;background:${c};box-shadow:0 5px 0 rgba(0,0,0,.25);opacity:.55"></button>`).join('')}</div>`);
   (async()=>{stopAudio();const my=tok;if(t===0)await playOne('ins_colores',my);await new Promise(r=>setTimeout(r,500));for(const c of seq){if(my!==tok)return;const b=$(`[data-c="${c}"]`);if(!b)return;b.style.opacity=1;tone(true);await new Promise(r=>setTimeout(r,600));b.style.opacity=.55;await new Promise(r=>setTimeout(r,250))}
    $$('[data-c]').forEach(b=>{b.disabled=false;b.style.opacity=.85});for(const b of $$('[data-c]'))b.onclick=()=>{typed.push(+b.dataset.c);b.style.opacity=1;setTimeout(()=>b.style.opacity=.85,150);if(typed.length===seq.length){$$('[data-c]').forEach(x=>x.disabled=true);const good=typed.join()===seq.join();tone(good);if(good)setTimeout(()=>res(good),500);else(async()=>{await play('fb_ayuda_02');for(const c of seq){const b=$(`[data-c="${c}"]`);if(!b)return;b.style.opacity=1;b.style.transform='scale(1.08)';await new Promise(r=>setTimeout(r,550));b.style.opacity=.55;b.style.transform='';await new Promise(r=>setTimeout(r,200))}res(good)})()}}})()});
  if(r)ok++}
 done(ok/lens.length)}
async function actOrders(l,done){const ORD=[[1,['sol','luna']],[2,['perro','gato']],[3,['casa','arbol','flor']],[4,['pez','uva','tren']],[5,['estrella','sol','luna']],[6,['perro','gato']]];let ok=0;
 for(let t=0;t<ORD.length;t++){const [id,ans]=ORD[t];const grid=[...ans,...shuffle(ALLW.filter(x=>!ans.includes(x))).slice(0,6-ans.length)];prog(t/ORD.length);
  const r=await new Promise(res=>{let typed=[];show(`${listenBtn('ls')}<div class="choices">${shuffle(grid).map(w=>`<button class="ch pic" data-w="${w}">${PIC[w][0]}</button>`).join('')}</div>`);
   const say=()=>play(t===0?['ins_ordenes','ord_'+id]:['ord_'+id]);say();$('#ls').onclick=say;
   for(const b of $$('.ch'))b.onclick=()=>{if(b.classList.contains('sel'))return;b.classList.add('sel');typed.push(b.dataset.w);if(typed.length===ans.length){const good=typed.join()===ans.join();tone(good);if(good)setTimeout(()=>res(good),500);else{$$('.ch').forEach(c=>{c.classList.remove('sel');const k=ans.indexOf(c.dataset.w);if(k>=0){c.classList.add('right');c.insertAdjacentHTML('beforeend',`<b style="font:800 22px Baloo 2">${k+1}</b>`)}else c.classList.add('wrong')});play(['fb_ayuda_02','ord_'+id]).then(()=>setTimeout(()=>res(good),600))}}}});
  if(r)ok++}
 done(ok/ORD.length)}
async function actFluency(l,done){const list=shuffle(ALLW.filter(x=>SYL[x]<=3)).slice(0,12).map(x=>PIC[x][1]);const times=[];
 for(let round=0;round<3;round++){prog(round/3);const s=await new Promise(res=>{show(`<p style="margin:0;font-weight:800">Lectura ${round+1} de 3${times.length?` · antes: ${times[times.length-1]} s`:''}</p><div class="words glass" style="grid-template-columns:repeat(4,minmax(0,1fr))">${list.map(w=>`<span class="w" style="cursor:default">${esc(w)}</span>`).join('')}</div><button class="btn sun" id="go" style="min-height:64px;font-size:20px">Empezar</button>`);
   play(round===0?'ins_lee_lista':'ins_lee_otra_vez');$('#go').onclick=()=>{stopAudio();const t0=performance.now();$('#go').outerHTML='<button class="btn" id="fin" style="min-height:64px;font-size:20px">¡Terminé!</button>';$('#fin').onclick=()=>res(Math.round((performance.now()-t0)/1000))}});
  if(times.length&&s<Math.min(...times)){await play('ins_record')}times.push(s)}
 S.prog.flu=(S.prog.flu||[]).concat([{d:todayStr(),t:times}]);done(times[2]<times[0]?1:.7)}

function runArea(id,done){const p=S.prog.areas[id],l=p.lvl,r=p.rep,A=AREAS.find(a=>a.id===id);
 const fin=acc=>done(acc);
 show(`<div class="mascot">${MASCOT(100)}</div><h2>${esc(A.n)}</h2><p style="margin:0;font-weight:800;color:var(--muted)">Nivel ${l}: ${esc(A.lv[l-1])}</p><button class="btn sun" id="go" style="min-height:64px;font-size:20px">¡Empezar!</button>`);
 if(r)play('nivel_repaso');
 $('#go').onclick=()=>{stopAudio();
  if(id==='A5')return l<=3?actGNG(l,fin):l===4?actHunt(l,fin):actKey(l,fin);
  if(id==='A6')return l===3?actSimon(l,fin):l===5?actOrders(l,fin):actDigits(l,fin);
  if(id==='A3'&&l===5)return actFluency(l,fin);
  const items=(id==='A1'?genA1(l,r):id==='A2'?genA2(l,r):id==='A3'?genA3(l,r):genA4(l,r)).slice(0,nItems());
  mc(items,{adapt:true,twoStep:pf('check')},res=>fin(res.ok/res.n))}}

/* ---- personalisation: every parent answer changes how the games are built ---- */
const INT=[{id:'animales',n:'Animales',e:'🐶',w:['perro','gato','pato','oso','pez','vaca','mono','sapo','conejo','tortuga','caballo','elefante','mariposa','raton','caracol',"leon","tigre","cerdo","pollo","ballena","delfin","pulpo","abeja","loro","buho","zorro","lobo","oveja","jirafa","cangrejo","gallina","ardilla","pinguino","dinosaurio"]},
 {id:'comida',n:'Comida',e:'🍓',w:['pan','uva','pera','pina','fresa','queso','leche','huevo','manzana','platano','helado','chocolate','tomate',"arroz","sopa","limon","sandia","coco","galleta","torta","maiz","zanahoria","papa","cereza","mango"]},
 {id:'espacio',n:'Espacio y vehículos',e:'🚀',w:['sol','luna','estrella','cohete','avion','barco','tren','bicicleta',"carro","bus","moto","camion","tractor","helicoptero","planeta","ambulancia"]},
 {id:'naturaleza',n:'Plantas y naturaleza',e:'🌳',w:['flor','arbol','hoja','rosa','nube','caracol','mariposa',"volcan","montana","ola","cactus","hongo","lluvia","nieve","arcoiris","girasol"]},
 {id:'juguetes',n:'Juegos y juguetes',e:'🎈',w:['pelota','globo','regalo','campana','libro','lapiz',"tambor","robot","dado","guitarra","cometa","trompeta"]}];
const MOM=[['manana','En la mañana'],['mediodia','Después del almuerzo'],['tarde','En la tarde'],['noche','En la noche']];
const pa=k=>S.p[k],hi=k=>typeof S.p[k]==='number'&&S.p[k]>=2,PG=()=>S.prog||{};
const RULES=[
 {id:'gentle',n:'Empezar fácil y ayudar al fallar',d:'Cada sesión abre con lo que ya domina, hay menos opciones en pantalla y, si se equivoca, puede intentar otra vez antes de ver la respuesta. Si una actividad le cuesta mucho, baja de nivel sin decírselo.',
  src:()=>[hi('i0')&&'se frustra al leer',hi('s5')&&'evita las tareas que exigen esfuerzo']},
 {id:'short',n:'Sesiones cortas que crecen',d:'Empieza con 3 juegos de 5 rondas. Cada semana suma una ronda, y desde la cuarta semana un juego más, hasta la sesión completa.',
  src:()=>[hi('s1')&&'le cuesta mantener la atención',pa('h4')===1&&'duerme menos de 9 horas',PG().mom==='noche'&&'practica en la noche']},
 {id:'calm',n:'Modo calma',d:'Sin confeti, sin fanfarria ni animaciones, y como máximo 3 opciones en pantalla.',
  src:()=>[hi('s7')&&'se distrae con cualquier ruido o movimiento',pa('h5')===0&&'usa pantallas más de 2 horas al día',PG().mom==='noche'&&'practica en la noche']},
 {id:'wait',n:'Esperar la señal',d:'Las opciones se activan cuando termina la pregunta; si toca antes, Brotito le pide esperar. Además salen más juegos de estrellas y nubes, que entrenan el freno.',
  src:()=>[hi('s15')&&'responde antes de que terminen la pregunta',hi('s16')&&'le cuesta esperar su turno',hi('s17')&&'interrumpe conversaciones o juegos']},
 {id:'move',n:'Pausas activas',d:'Entre juego y juego, Brotito propone 20 segundos de movimiento: saltar como rana, estirarse como árbol, marchar o respirar.',
  src:()=>{const n=[9,10,11,12,13].filter(i=>hi('s'+i)).length;return[n>=2&&`se mueve mucho (${n} de 5 señales de movimiento)`]}},
 {id:'memory',n:'Memoria e instrucciones',d:'Salen más juegos de memoria y de seguir instrucciones, y si no responde en unos segundos, la pregunta se repite sola.',
  src:()=>[hi('s2')&&'parece no escuchar cuando le hablan',hi('s3')&&'deja tareas sin terminar',hi('s8')&&'es olvidadizo']},
 {id:'check',n:'Mirar dos veces',d:'En sonidos, letras, lectura y comprensión primero elige y después confirma con el botón "Esta es", para frenar los errores por apuro.',
  src:()=>[hi('s0')&&'comete errores por descuido']},
 {id:'speech',n:'Más juegos de sonidos',d:'El área Sonidos sale más seguido, con opciones de sonidos parecidos (p y b, t y d, m y n) y el audio un poco más lento.',
  src:()=>[pa('h2')===0&&'empezó a hablar tarde o le costó pronunciar']},
 {id:'family',n:'Más repaso antes de subir',d:'Sonidos y Letras salen más seguido, y en Sonidos, Letras y Lectura necesita 3 sesiones buenas seguidas, no 2, para subir de nivel.',
  src:()=>[pa('h1')===0&&'un familiar cercano tuvo dificultad para leer']},
 {id:'vision',n:'Letras grandes',d:'Letras, palabras y frases se ven más grandes. Igual conviene un control de la vista.',
  src:()=>[pa('h3')===1&&'no le han revisado la vista en el último año']},
 {id:'school',n:'Más control de impulsos',d:'El área Atención (estrellas, nubes, cambio de reglas) sale más seguido.',
  src:()=>[hi('i1')&&'en la escuela dicen que se distrae o molesta']}];
const rWhy=r=>r.src().filter(Boolean);
function pf(id){const ov=PG().ov&&PG().ov[id];if(ov===true||ov===false)return ov;const r=RULES.find(x=>x.id===id);return !!r&&rWhy(r).length>0}
const activeRules=()=>RULES.filter(r=>pf(r.id)).map(r=>r.id);
function applyLook(){document.body.classList.toggle('calm',pf('calm'));document.body.classList.toggle('lg',pf('vision'))}
(()=>{const st=document.createElement('style');st.textContent=`body.calm *,body.calm *::before,body.calm *::after{animation:none!important;transition:none!important}
body.lg .ch.letter{font-size:clamp(70px,13vw,104px)}body.lg .ch.word{font-size:clamp(30px,5.6vw,44px)}body.lg .target{font-size:clamp(40px,8vw,64px)}body.lg .sent{font-size:1.3em}body.lg .words .w{font-size:1.3em}
.ch.waiting{opacity:.55}.ch.gone{opacity:.25;pointer-events:none}
.chips{display:flex;flex-wrap:wrap;gap:10px}.chip{font:800 17px Nunito;color:var(--ink);padding:10px 16px;border-radius:99px;border:2px solid var(--grim);background:var(--gfill);cursor:pointer;min-height:48px}
.chip.sel{border-color:var(--hope);background:light-dark(rgba(47,158,110,.16),rgba(47,158,110,.28))}
.rule{padding:14px 16px;margin:10px 0;border-radius:18px}.rule h3{margin:0 0 4px}.rule p{margin:.3em 0}.rule .rwhy{font-weight:700}
.rule.off{opacity:.72}.pause-emoji{font-size:96px;line-height:1}`;document.head.appendChild(st)})();
// interest-weighted pick of a word
const pickI=arr=>{const sel=(PG().int||[]).flatMap(id=>(INT.find(t=>t.id===id)||{w:[]}).w);if(!sel.length)return pick(arr);const fav=arr.filter(w=>sel.includes(w));return fav.length&&Math.random()<.65?pick(fav):pick(arr)};
// session size
const nActs=()=>pf('short')&&(PG().sessions||0)<21?3:4;
const nItems=()=>pf('short')?Math.min(8,5+Math.floor((PG().sessions||0)/7)):8;
// options on screen: at most 3 when calm or gentle
function trimOpts(it){if(!(pf('calm')||pf('gentle'))||it.opts.length<=3||it._trim)return it;const right=it.opts[it.ans];const o=shuffle([right,...shuffle(it.opts.filter((_,j)=>j!==it.ans)).slice(0,2)]);return Object.assign({},it,{opts:o,ans:o.indexOf(right),_trim:1})}
// pause between games
const PAUSES=[['🐸','Salta cinco veces, como una rana','pausa_1'],['🌳','Estírate muy alto, como un árbol','pausa_2'],['🥁','Marcha en tu lugar, subiendo las rodillas','pausa_3'],['🌬️','Gira los brazos, como un molino de viento','pausa_4'],['🌸','Respira hondo, como si olieras una flor','pausa_5']];
function activePause(n,next){const [e,t,c]=PAUSES[n%PAUSES.length];let left=20,iv=null,done=false;const go=()=>{if(done)return;done=true;clearInterval(iv);stopFn=null;stopAudio();play('pausa_fin');setTimeout(next,1400)};
 show(`<div class="pause-emoji" aria-hidden="true">${e}</div><h2>¡Pausa activa!</h2><p style="margin:0;font-weight:800;font-size:20px">${esc(t)}</p><span class="timer" id="pt">20</span><button class="btn sun" id="pg">¡Listo!</button>`);
 play(n===0?['pausa_intro',c]:[c]);iv=setInterval(()=>{left--;const el=$('#pt');if(el)el.textContent=left;if(left<=0)go()},1000);stopFn=()=>clearInterval(iv);$('#pg').onclick=go}

/* ---- daily session ---- */
function openSession(){if(!S.prog)initProg();const p=S.prog;
 if(p.sessions>=p.checkAt)return openCheckin();
 const plan=planSession();$('#stage').classList.add('on');document.body.style.overflow='hidden';sPill();prog(0);
 const st0=stage(),g0=p.gstars,res=[];let i=0;
 const intro=()=>{show(`<div class="mascot">${MASCOT(130)}</div><h2>Misión de hoy</h2><div class="row" style="justify-content:center;gap:10px">${plan.map(id=>{const A=AREAS.find(a=>a.id===id);return `<div class="node ${A.u}" style="width:110px;margin:0;cursor:default"><span class="leaf" style="width:66px;height:66px">${ico(A.ic)}</span>${esc(A.n)}</div>`}).join('')}</div><button class="btn sun" id="go" style="min-height:64px;font-size:20px">¡Vamos!</button>`);
  play(pick(['gen_hola_01','gen_hola_02','gen_hola_04']));$('#go').onclick=()=>{stopAudio();step()}};
 let np=0;const step=()=>{if(i>=plan.length)return finishSession(plan,res,st0,g0);if(i>0&&pf('move')&&!step.paused){step.paused=true;return activePause(np++,step)}step.paused=false;const id=plan[i];
  runArea(id,acc=>{const a=p.areas[id];a.hist.push({lvl:a.lvl,acc:+acc.toFixed(2),d:todayStr()});const need=pf('family')&&['A1','A2','A3'].includes(id)?3:2;const last=a.hist.slice(-need);let up=false;
   if(last.length===need&&last.every(h=>h.lvl===a.lvl&&h.acc>=.8)&&a.lvl<5){a.lvl++;a.rep=false;up=true}else{const l2=a.hist.slice(-2);a.rep=l2.length===2&&l2.every(h=>h.lvl===a.lvl&&h.acc<.5);if(pf('gentle')&&acc<.5){a.rep=true;if(acc<.35&&a.lvl>1)a.lvl--}}
   const got=1+(acc>=.8?1:0);S.stars+=got;p.gstars+=got;save();sPill();res.push({id,acc,up,got});i++;
   const A=AREAS.find(x=>x.id===id);fanfare();if(up)confetti();
   show(`<div class="stars">${[1,2].map(n=>starSvg(n<=got)).join('')}</div><h2>${up?'¡Subiste de nivel!':acc>=.8?'¡Excelente!':acc>=.5?'¡Muy bien!':'¡Buen esfuerzo!'}</h2><p style="margin:0">${esc(A.n)} · ${Math.round(acc*100)}% de aciertos${up?` · ahora nivel ${a.lvl}: ${esc(A.lv[a.lvl-1])}`:''}</p><button class="btn" id="c">${i<plan.length?'Siguiente':'Terminar'}</button>`);
   play(up?(a.lvl===5?'nivel_maximo':pick(['nivel_sube_01','nivel_sube_02'])):acc>=.8?'est_2':pick(['fb_esfuerzo_02','fb_bien_04','fb_bien_08']));
   $('#c').onclick=()=>{stopAudio();step()}})};
 intro()}
AUD.est_2='¡Ganaste dos estrellas!';for(const c of ['m','p','s','l','t','n'])for(const v of 'aeiou')AUD['sil_'+c+v]=c+v;
function finishSession(plan,res,st0,g0){const p=S.prog;const t=todayStr();const firstToday=p.today!==t;p.sessions++;p.days.push(t);p.today=t;save();
 const steps=[],sd=streakDays();
 steps.push(nx=>{confetti();fanfare();show(`<div class="mascot">${MASCOT(140)}</div><h2>¡Misión del día cumplida!</h2><p style="margin:0">${sd>1?`Llevas ${sd} días seguidos. `:''}Hoy ganaste ${res.reduce((s,r)=>s+r.got,0)} estrellas.</p><button class="btn" id="c">Continuar</button>`);
  play(sd===3?['dia_completo_02','racha_dias_3']:sd===7?['dia_completo_02','racha_dias_7']:['dia_completo_02']);$('#c').onclick=()=>{stopAudio();nx()}});
 if(stage()>st0)steps.push(nx=>{fanfare();confetti();show(`<div class="grow">${MASCOT(170)}</div><h2>¡Brotito creció!</h2><p style="margin:0">Ahora es <b>${STAGES[stage()]}</b>.</p><button class="btn" id="c">Continuar</button>`);play(stage()>=6?'crece_5_arbol':'crece_regar');$('#c').onclick=()=>{stopAudio();nx()}});
 if(g0<p.goal&&p.gstars>=p.goal)steps.push(nx=>{fanfare();confetti();show(`<div class="grow" style="width:150px">${GIFT}</div><h2>¡${esc(N())} ganó el premio de la semana!</h2><div class="parent glass"><p style="font:800 24px 'Baloo 2';margin:0">${esc(S.kid.pzw||'Un premio especial que elijan juntos')}</p><p>Papás: entréguenlo pronto y elijan el próximo premio en el Rincón de papás.</p></div><button class="btn sun" id="c">¡Genial!</button>`);play('premio_ganado');p.gstars=0;save();$('#c').onclick=()=>{stopAudio();nx()}});
 steps.push(nx=>{show(`<div class="mascot">${MASCOT(120)}</div><h2>¡Hasta mañana!</h2><button class="btn" id="c">Volver</button>`);play(pick(['gen_adios_01','gen_adios_02']));$('#c').onclick=()=>{stopAudio();nx()}});
 chain(steps,closeStage)}

/* ---- weekly parent check-in ---- */
function openCheckin(){const p=S.prog;const base=Math.floor(p.sessions/7)%6*3;const items=[0,1,2].map(j=>{const i=(base+j*6+j)%18;return{k:'s'+i,q:SNAP[i][0],o:L4,why:v=>v>=2?SNAP[i][1]:null}});
 $('#stage').classList.add('on');document.body.style.overflow='hidden';prog(0);
 show(`<div class="mascot">${MASCOT(120)}</div><h2>Control semanal para papá y mamá</h2><p style="margin:0;max-width:46ch">Tres preguntas rápidas sobre esta semana y una sobre lo que más les preocupa. Con esto ajustamos el plan de ${esc(N())}.</p><button class="btn sun" id="go">Responder (1 minuto)</button>`);
 play('adulto_preguntas');
 $('#go').onclick=()=>{stopAudio();const before=activeRules();parentQs(items)(()=>{prog(.8);
  show(`<div class="qcard glass"><h2>¿Qué les preocupa más esta semana?</h2></div><div class="opts">${[['lectura','La lectura'],['atencion','La atención y la memoria'],['conducta','La conducta en clase'],['nada','Nada en especial']].map(([k,l])=>`<button class="op glass" data-c="${k}">${l}</button>`).join('')}</div>`);
  for(const b of $$('[data-c]'))b.onclick=()=>{p.concern=b.dataset.c==='nada'?null:b.dataset.c;p.checkAt=p.sessions+7;const pI=avgS(0,9),pH=avgS(9,18);
   if(pI&&pH){const att=(pI.m>=1.78||pH.m>=1.44)?'bad':(pI.m>=1.2||pH.m>=1)?'warn':'ok';const O={ok:0,na:1,warn:1,bad:2};if(O[att]>O[p.status.A5])p.status.A5=att}
   save();applyLook();const after=activeRules(),add=after.filter(x=>!before.includes(x)),rem=before.filter(x=>!after.includes(x)),nm=id=>RULES.find(r=>r.id===id).n;confetti();tone(true);show(`<div class="mascot">${MASCOT(120)}</div><h2>¡Gracias!</h2><p style="margin:0;max-width:44ch">${p.concern?'Esta semana el programa dará más práctica a lo que les preocupa.':'El programa sigue el plan según los resultados.'}</p>${add.length||rem.length?`<div class="parent glass"><h3>Cambios en el plan</h3>${add.length?`<p>Activamos: ${esc(add.map(nm).join(', '))}.</p>`:''}${rem.length?`<p>Ya no hace falta: ${esc(rem.map(nm).join(', '))}. ¡Buena señal!</p>`:''}</div>`:''}<button class="btn" id="c">Volver</button>`);$('#c').onclick=closeStage}})}}


/* ---- "El plan de ...": parents see why each adjustment is on, and can change it ---- */
function renderPlan(){if(!S.prog)initProg();const p=S.prog;p.ov=p.ov||{};applyLook();
 const status=r=>{const ov=p.ov[r.id],auto=rWhy(r).length>0,act=pf(r.id);return{act,label:act?(ov===true?'Activado por ustedes':'Activado por Emanú'):(ov===false?'Apagado por ustedes':'Apagado'),ov,auto}};
 const rules=[...RULES].sort((a,b)=>pf(b.id)-pf(a.id));
 $('#report').innerHTML=`<div class="hero glass" style="grid-template-columns:1fr"><div class="row" style="gap:16px;align-items:center"><div class="mascot">${MASCOT(90)}</div><div><h1 style="margin:0">El plan de ${esc(N())}</h1><p style="margin:.4em 0 0;max-width:56ch">Emanú arma cada sesión con lo que ustedes nos contaron. Aquí ven qué cambiamos y por qué, y pueden ajustar cualquier cosa.</p></div></div></div>
 <div class="sect glass"><h2 style="margin-top:0">¿Qué le gusta a ${esc(N())}?</h2><p style="margin-top:0;color:var(--muted)">Usaremos más palabras y dibujos de estos temas en sonidos, letras y lectura. Pueden elegir varios.</p>
  <div class="chips">${INT.map(t=>`<button class="chip${(p.int||[]).includes(t.id)?' sel':''}" data-int="${t.id}" aria-pressed="${(p.int||[]).includes(t.id)}"><span aria-hidden="true">${t.e}</span> ${esc(t.n)}</button>`).join('')}</div></div>
 <div class="sect glass"><h2 style="margin-top:0">¿Cuándo practica?</h2><div class="chips">${MOM.map(([k,l])=>`<button class="chip${p.mom===k?' sel':''}" data-mom="${k}" aria-pressed="${p.mom===k}">${esc(l)}</button>`).join('')}</div>
  <p style="margin-bottom:0;color:var(--muted)">${p.mom==='noche'?'En la noche el cansancio baja la atención: activamos sesiones cortas y modo calma. Si pueden, prueben antes de la cena.':'Lo ideal es a la misma hora cada día, lejos de pantallas y con la barriga llena.'}</p></div>
 <div class="sect glass"><h2 style="margin-top:0">Ajustes de los juegos</h2><p style="margin-top:0;color:var(--muted)">${activeRules().length} de ${RULES.length} activos. Se recalculan solos con cada control semanal.</p>
  ${rules.map(r=>{const st=status(r),w=rWhy(r);return `<div class="rule glass${st.act?'':' off'}"><div class="row" style="justify-content:space-between;gap:10px"><h3>${esc(r.n)}</h3><span class="tag">${st.label}</span></div>
   <p class="rwhy">${w.length?`Porque nos dijeron que ${esc(w.join(', ').replace(/, ([^,]*)$/,' y $1'))}.`:'Sus respuestas no lo pidieron.'}</p><p>${esc(r.d)}</p>
   <div class="row" style="gap:10px"><button class="btn ${st.act?'soft':''}" data-tg="${r.id}">${st.act?'Apagar':'Activar'}</button>${st.ov===true||st.ov===false?`<button class="btn soft" data-auto="${r.id}">Que decida Emanú</button>`:''}</div></div>`}).join('')}</div>
 <div class="sect glass"><h2 style="margin-top:0">¿Cambió algo en casa?</h2><p style="margin-top:0">Pueden volver a responder las preguntas cuando quieran; el plan se ajusta al instante.</p>
  <div class="row" style="gap:10px">${['p1','p2','p3'].map(id=>{const L=LESS.find(x=>x.id===id);return `<button class="btn soft" data-les="${id}">${esc(L.n)}</button>`}).join('')}</div></div>
 <p style="text-align:center"><button class="btn sun" id="pback">Volver</button></p>`;
 for(const b of $$('[data-int]'))b.onclick=()=>{const id=b.dataset.int;p.int=p.int||[];p.int=p.int.includes(id)?p.int.filter(x=>x!==id):p.int.concat([id]);save();renderPlan()};
 for(const b of $$('[data-mom]'))b.onclick=()=>{p.mom=b.dataset.mom;save();renderPlan()};
 for(const b of $$('[data-tg]'))b.onclick=()=>{const id=b.dataset.tg;p.ov[id]=!pf(id);save();tone(true);renderPlan()};
 for(const b of $$('[data-auto]'))b.onclick=()=>{delete p.ov[b.dataset.auto];save();renderPlan()};
 for(const b of $$('[data-les]'))b.onclick=()=>{openLesson(LESS.find(x=>x.id===b.dataset.les))};
 $('#pback').onclick=()=>{location.hash=''}}

/* ---- program panel on home ---- */
function programPanel(){if(!S.prog)initProg();const p=S.prog,t=todayStr(),doneToday=p.today===t,sd=streakDays(),checkDue=p.sessions>=p.checkAt;
 return `<div class="sect glass" style="margin-top:0"><div class="row" style="justify-content:space-between"><h2 style="margin:0">El programa de ${esc(N())}</h2><span class="pill">${sd} día${sd===1?'':'s'} seguido${sd===1?'':'s'}</span></div>
 <p style="color:var(--muted);margin:.4em 0 8px">Sesión ${p.sessions+1} · unos ${nActs()*3} minutos · ${nActs()} actividades de ${nItems()} rondas, elegidas según su avance y sus respuestas.</p>${(()=>{const a=activeRules();return `<div class="chips" style="margin:0 0 10px">${a.slice(0,4).map(id=>`<span class="tag" style="margin:0">${esc(RULES.find(r=>r.id===id).n)}</span>`).join('')}${a.length>4?`<span class="tag" style="margin:0">+${a.length-4}</span>`:''}</div><button class="btn soft" id="plan" style="width:100%;margin-bottom:12px">${p.int&&p.int.length?`Ver el plan de ${esc(N())}`:`Cuéntennos qué le gusta a ${esc(N())}`}</button>`})()}
 <button class="btn ${doneToday?'soft':'sun'}" id="sess" style="width:100%;min-height:64px;font-size:20px">${checkDue?'Control semanal para papá y mamá':doneToday?'Hacer otra sesión hoy':'Empezar la misión de hoy'}</button>
 <p style="margin:16px 0 4px;font-weight:800">Meta de la semana: ${Math.min(p.gstars,p.goal)} de ${p.goal} estrellas${S.kid.pzw?` · premio: ${esc(S.kid.pzw)}`:''}</p><div class="starbar" style="margin:4px 0 14px"><i style="width:${Math.min(100,p.gstars/p.goal*100)}%"></i></div>
 <div class="cards" style="margin:0">${AREAS.map(A=>{const a=p.areas[A.id];const st=p.status[A.id];return `<div class="rc glass ${st==='bad'?'bad':st==='warn'?'warn':'ok'}" style="padding:12px 14px"><div class="row" style="justify-content:space-between"><b>${esc(A.n)}</b><span class="tag">${{bad:'Prioridad',warn:'Reforzar',ok:'Bien',na:'Por medir'}[st]}</span></div><div class="row" style="gap:5px;margin:8px 0 4px">${[1,2,3,4,5].map(n=>`<span style="width:22%;max-width:34px;height:10px;border-radius:5px;background:${n<=a.lvl?'var(--hope)':'light-dark(rgba(23,58,48,.12),rgba(255,255,255,.12))'}"></span>`).join('')}</div><p style="margin:0">Nivel ${a.lvl}: ${esc(A.lv[a.lvl-1])}${a.rep?' · repasando':''}</p></div>`}).join('')}</div></div>`}

function route(){let v=location.hash.slice(1);if(!S.kid)v='perfil';
  $('#setup').classList.toggle('on',v==='perfil');$('#report').classList.toggle('on',v==='informe'||v==='plan');$('#home').classList.toggle('off',v==='perfil'||v==='informe'||v==='plan');
  if(S.kid)applyLook();if(v==='perfil')renderSetup();else if(v==='informe')renderReport();else if(v==='plan')renderPlan();else renderHome();
  $('#brand').innerHTML=S.kid?`Emanú <small style="font:700 14px Nunito;color:var(--muted)">· ${esc(N())}</small>`:'Emanú';$('#starpill').innerHTML=starSvg()+S.stars;
  window.scrollTo(0,0)}
window.addEventListener('hashchange',route);
route();
if(/[?&]test\b/.test(location.search))window.__E={txt,letC,SEG,genA1,genA2,genA3,genA4,LEXW,get S(){return S},planSession,AREAS,pf,activeRules,nActs,nItems,RULES,weight,runArea,activePause,openSession};
}
