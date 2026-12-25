// Повторяющийся сигнал N0CTURNE404 — 11 символов.
const message="N0CTURNE404";
const code={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."};
let ctx,started=false;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function tone(ms){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=620;g.gain.value=.045;o.connect(g);g.connect(ctx.destination);o.start();await sleep(ms);o.stop()}
async function play(){while(started){for(const ch of message){if(!started)return;for(const s of code[ch]){await tone(s==="."?100:300);await sleep(100)}await sleep(250)}await sleep(900)}}
async function begin(){if(started)return;started=true;ctx=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume();document.getElementById("hint").textContent="СИГНАЛ ПЕРЕДАЁТСЯ";play()}
document.addEventListener("pointerdown",begin,{once:true});