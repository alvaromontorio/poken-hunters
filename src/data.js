/* Poken Hunters — original expedition design. See CREDITS.md. */
globalThis.H = globalThis.H || {};
Object.assign(H, {
  VERSION:'2.0.1', SIZE:2304,
  starters:[25,4,7,1,133,447],
  types:{normal:['Normal','#b2a68a'],fire:['Fuego','#f18a54'],water:['Agua','#6eb9ee'],grass:['Planta','#97c674'],electric:['Eléctrico','#efcf62'],poison:['Veneno','#bb89d1'],flying:['Volador','#b2bdec'],bug:['Bicho','#b0c66b'],ground:['Tierra','#d4b07e'],rock:['Roca','#b7ae83'],psychic:['Psíquico','#ed91b1'],ghost:['Fantasma','#a293d1'],ice:['Hielo','#91d9db'],dragon:['Dragón','#9d9ae8'],dark:['Siniestro','#a89c96'],steel:['Acero','#a9c4c7'],fighting:['Lucha','#dc9a83'],fairy:['Hada','#efb7d3']},
  moves:{electric:['Impactrueno','Tormenta eléctrica','Descargas que saltan entre objetivos.'],fire:['Ascuas','Supernova','Bolas de fuego con daño de área.'],water:['Pistola Agua','Marea creciente','Un abanico de tres proyectiles.'],grass:['Hoja Afilada','Jardín salvaje','Hojas perforantes que buscan a su presa.'],fighting:['Esfera Aural','Pulso de aura','Proyectiles rápidos y penetrantes.'],normal:['Rapidez','Deseo estelar','Estrellas que persiguen a los enemigos.'],psychic:['Psicorrayo','Onda mental','Energía psíquica que atraviesa objetivos.'],ghost:['Bola Sombra','Noche eterna','Orbes explosivos de energía oscura.'],ice:['Nieve Polvo','Cero absoluto','Cristales que ralentizan al enemigo.']},
  biomes:[
    {id:'verdant',name:'Bosque Alba',eyebrow:'01 / EL PRIMER RASTRO',tag:'BOSQUE',desc:'Entre hojas antiguas, algo ha despertado.',difficulty:'Explorador',color:'#bdcf7a',ground:'#759460',dark:'#294d3e',light:'#b8cc83',water:'#588c88',accent:'#e4c56f',boss:3,bossName:'Venusaur ancestral',weather:'Brisa · hojas al viento',enemies:[10,16,19,23,43,48,69,114,152,179,252],rare:[1,7,12,25,54,60,79,123,129,130,133,143,147,151,158,172,183,470],reward:150},
    {id:'ember',name:'Caldera Carmesí',eyebrow:'02 / BAJO LAS CENIZAS',tag:'VOLCÁN',desc:'Sigue las brasas hasta el corazón de la caldera.',difficulty:'Veterano',color:'#e8ac75',ground:'#876955',dark:'#4d3837',light:'#b89973',water:'#e27c47',accent:'#ffb368',boss:6,bossName:'Charizard de la caldera',weather:'Ceniza · erupciones',enemies:[27,37,58,66,74,77,95,104,111,155,246,304],rare:[4,255,359,371,248],reward:220},
    {id:'astral',name:'Santuario Lunar',eyebrow:'03 / EL ÚLTIMO ECO',tag:'SANTUARIO',desc:'Una señal imposible al otro lado de la niebla.',difficulty:'Élite',color:'#b8b2e0',ground:'#747f99',dark:'#343e62',light:'#a6b4c8',water:'#717bb5',accent:'#d9c1fb',boss:150,bossName:'Mewtwo, guardián del eco',weather:'Niebla · polvo estelar',enemies:[39,41,52,63,79,81,92,93,120,183,200,215,280,302,333,403],rare:[54,94,131,148,149,196,197,258,447,448,471,384],reward:320}
  ],
  evolutions:{1:[2,3],4:[5,6],7:[8,9],25:[26],147:[148,149],246:[248],447:[448],92:[93,94]},
  upgrades:[
    {id:'power',icon:'swords',name:'Entrenamiento',desc:'+8% de daño por nivel',cost:65,max:5},
    {id:'vitality',icon:'heart',name:'Provisiones',desc:'+15 PS por nivel',cost:55,max:5},
    {id:'research',icon:'ball',name:'Investigación',desc:'+1 Poké Ball y +2% shiny por nivel',cost:60,max:5}
  ],
  boons:[
    {id:'power',icon:'swords',name:'Instinto cazador',desc:'+22% de daño en todos tus ataques.',color:'#e8ac75'},
    {id:'haste',icon:'bolt',name:'Ritmo salvaje',desc:'Atacas un 16% más rápido.',color:'#efcf62'},
    {id:'vitality',icon:'heart',name:'Segundo aliento',desc:'+25 PS máximos y recuperas 35 PS.',color:'#efb7b0'},
    {id:'speed',icon:'wind',name:'Pasos de viento',desc:'+12% de velocidad de movimiento.',color:'#a8d8d0'},
    {id:'multishot',icon:'spark',name:'Eco elemental',desc:'Un proyectil extra. El rayo salta a otro objetivo.',color:'#b8b2e0'},
    {id:'magnet',icon:'compass',name:'Ojo de explorador',desc:'+60% de alcance al recoger experiencia.',color:'#bdcf7a'},
    {id:'crit',icon:'target',name:'Punto débil',desc:'+15% de probabilidad de golpe crítico (×1,8).',color:'#f4c38b'},
    {id:'regen',icon:'leaf',name:'Raíces de vida',desc:'Recuperas 1,5 PS cada segundo.',color:'#99c88b'}
  ]
});
const dexIndex=new Map(globalThis.HUNTERS_DEX.map(p=>[p.dex,p]));
H.dex = id => dexIndex.get(Number(id));
H.type = id => H.dex(id)?.types[0] || 'normal';
H.move = id => H.moves[H.type(id)] || H.moves.normal;
H.color = id => H.types[H.type(id)]?.[1] || '#f4d17a';
