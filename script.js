const intro=document.getElementById('intro'), memory=document.getElementById('memory');
document.getElementById('open').addEventListener('click',()=>{intro.classList.add('hide');memory.classList.remove('hide')});
const portrait=document.getElementById('portrait');
const source=document.getElementById('sourcePhoto');
const canvas=document.getElementById('asciiCanvas');
const ctx=canvas.getContext('2d');
const chars="@%#*+=-:. ";
function makeAscii(){
  if(!source.complete || !source.naturalWidth){return}
  const cols=Math.min(105,Math.max(58,Math.floor(window.innerWidth/7)));
  const rows=Math.round(cols*source.naturalHeight/source.naturalWidth*0.48);
  canvas.width=cols*8; canvas.height=rows*13;
  const off=document.createElement('canvas');off.width=cols;off.height=rows;
  const o=off.getContext('2d',{willReadFrequently:true});
  o.drawImage(source,0,0,cols,rows);
  const data=o.getImageData(0,0,cols,rows).data;
  ctx.fillStyle="#08070d";ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.font="13px monospace";ctx.textBaseline="top";
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const k=(y*cols+x)*4, r=data[k],g=data[k+1],b=data[k+2];
    const lum=(0.299*r+0.587*g+0.114*b)/255;
    const ch=chars[Math.min(chars.length-1,Math.floor((1-lum)*(chars.length-1)))];
    const tint=Math.round(185+lum*65);
    ctx.fillStyle=`rgb(${tint},${Math.round(tint*.82)},${Math.round(tint*.91)})`;
    ctx.fillText(ch,x*8,y*13);
  }
}
source.addEventListener('load',makeAscii);
if(source.complete)makeAscii();
window.addEventListener('resize',makeAscii);
function sparkle(x,y){for(let i=0;i<18;i++){const p=document.createElement('span');p.className='particle';p.textContent=['♡','♥','✦','✨','🌸'][i%5];p.style.left=x+'px';p.style.top=y+'px';p.style.setProperty('--x',(Math.random()*220-110)+'px');document.body.appendChild(p);setTimeout(()=>p.remove(),1400)}}
portrait.addEventListener('click',()=>{portrait.classList.remove('magic');void portrait.offsetWidth;portrait.classList.add('magic');sparkle(innerWidth/2,innerHeight/2)});
document.getElementById('love').addEventListener('click',()=>{sparkle(innerWidth/2,innerHeight*.75);const t=document.getElementById('toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1700)});
