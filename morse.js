// Сигнал повторяется циклом. На телефонах звук запускается после первого касания.
const message = "N0CTURNE404";
const code = {A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."};
let ctx, started=false;
function sleep(ms){return new Promise(r=>setTimeout(r,ms))}
async function tone(ms){const osc=ctx.createOscillator(),gain=ctx.createGain();osc.frequency.value=620;gain.gain.value=.045;osc.connect(gain);gain.connect(ctx.destination);osc.start();await sleep(ms);osc.stop()}
async function play(){while(started){for(const ch of message){if(!started)return;if(ch===" "){await sleep(700);continue}for(const s of code[ch]){await tone(s==="."?100:300);await sleep(100)}await sleep(250)}await sleep(900)}}
async function begin(){if(started)return;started=true;ctx=new (window.AudioContext||window.webkitAudioContext)();await ctx.resume();document.getElementById("hint").textContent="СИГНАЛ ПЕРЕДАЁТСЯ";play()}
document.addEventListener("pointerdown",begin,{once:true});
