const styles = {
  white: ['白字淡入','适合留住一句唱词的呼吸感。整句随起音出现，给尾音留足时间。剪映里可以继续调字形和引号。','“把晚风唱给你听”'],
  serif: ['留白宋体','适合安静、字少的段落。放宽字距，用直角引号收住句子。正式包装可配小字英文，检查两行是否都在安全区内。','「把晚风唱给你听」'],
  hand: ['暖双色手写','适合亲近的现场感。奶油黄主字与浅粉偏移制造手写层次。原包还提供独立的无声爱心素材轨，可以在剪映中定位。','把晚风唱给你听'],
  red: ['红白叠字','适合重拍明确的短词组。深红底字与小白字同帧进入。制作时按实唱的逐字锚点落字，留出歌手的脸和弹奏手势。','把晚风　唱给你听']
};
const lyric=document.querySelector('.lyric');
const buttons=[...document.querySelectorAll('.switches button')];
let active='white';
function preview(key) {
  active=key;
  const [title,description,sample]=styles[key];
  for(const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.style===key));
  document.querySelector('#style-name').textContent=title;
  document.querySelector('#style-note').textContent=description;
  const replacement=lyric.cloneNode(false);
  replacement.className='lyric '+key;replacement.textContent=sample;
  document.querySelector('.lyric').replaceWith(replacement);
}
for(const button of buttons) button.addEventListener('click',()=>preview(button.dataset.style));
document.querySelector('.replay').addEventListener('click',()=>preview(active));
