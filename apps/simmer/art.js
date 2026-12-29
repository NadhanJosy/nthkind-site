// Pen and wash drawings, shared between the still life and dish labels.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(d,f='none',w=1)=>`<path d="${d}" fill="${f}" stroke-width="${w}"/>`
const g=(content,transform)=>`<g transform="${transform}">${content}</g>`
const leaf=(t,c='#81a14d')=>g(path('M0 0Q-19-19-1-43C3-36 24-21 0 0Z',c,1.5)+path('M0 5Q3-17-1-37M1-9L-6-19M1-15L7-24M0-21L-5-29')+repeat(6,i=>path('M2 '+(-4-i*2)+'l5 -7','none',.5)),t)
const carrot=path('M5-11Q-3-14-13-13L-21-9L-18-17L-29-14L-28-20L-38-22L-32-25L-44-32L-32-31L-33-36L-24-30L-17-31L-15-24L-10-27L-4-18L3-17L6-8','#73934c',1.5)+path('M6-3Q-22-25-40-29M-5-14L-12-23M-15-20L-24-17')+
 path('M6-5L-9-4L-20-10L-21-7L-31-10L-30-6L-44-10L-41-5L-50-4L-42 2L-44 6L-31 5L-32 8L-18 5L-11 0L8 1','#8fae59',1.5)+path('M5-2L-41-2M-25-2l-5 5M-14-2l-6-3')+
 path('M7-11C14-27 54-17 78-13Q99-11 129-8Q145-4 171-4Q181-3 170 1C143 6 129 3 112 9Q80 14 48 17Q31 21 16 19Q3 17 7-11Z','#f58c36',1.8)+
 path('M7 1Q9 13 22 13L131 4L62 15L24 19Q7 20 7 1','#dd6126',0)+path('M16-10Q27-21 79-10Q50-12 16-7','#ffc967',0)+
 path('M18-14q-6 3-5 13M35-17l-4 9M31-14l-2 4M18 17l1-9M47 16l2-11M51 11l1-3M68-14l-3 5M82 11l1-7M106-9l-3 7M139 3v-4M40-3l3-1M61 8l1-3M124 6v-4')+
 repeat(17,i=>path('M'+(10+i*2)+' '+(9+Math.min(8,i*1.5))+'l2 -'+(i%5+2),'none',.7))
const tomato=path('M-4-27C-26-43-50-11-38 13C-28 35-13 32 0 35Q19 37 27 27C54 12 42-34 16-28L4-25Z','#ee5c38',2)+path('M-39-2Q-28 41 23 27Q15 39-8 33Q-38 28-39-2','#c83c25',0)+path('M-29-9Q-27-22-14-20Q-23-17-25-9Z','#ffb379',0)+path('M-7-17Q-32-16-33 2M12-18Q39-18 32 12M22 27q8-7 7-10M-19 26l-8-10')+
 repeat(16,i=>path('M'+(i*3-25)+' '+(31-(i-9)**2*.1)+'l-4 -'+(3+i%4),'none',.65))+
 path('M-5-24L-25-30L-12-30L-20-38L-3-31L7-37L4-29L26-32L13-25L23-20Q9-22 6-21L5-11L-3-20Q-10-23-22-17Z','#749043',1.5)+path('M-2-23L-8-44L-4-45L1-25','#87964b',1.4)
const garlic=path('M-3-39L4-39Q2-23 9-18C33-12 34 19 17 21L4 26L-6 24Q-31 24-29 4Q-27-10-15-14Q-6-16-3-39Z','#fff2d2',1.8)+path('M0-30C1-13-24-4-11 22M3-22C8-17 23 8 10 23M-18 20Q-27 7-10-16M17 20Q26 8 15-7M-4 18q-6-10 2-27M-5 25l-5 4M3 26v4M-1 25l-1 4M7 26l5 2')+repeat(10,i=>path('M'+(i*2-10)+' 23l-2 -'+(i%4+3),'none',.65))
const sprig=path('M0 0Q20-61 67-83','none',1.7)+repeat(7,i=>g(path('M0 0q-12-12 0-23Q3-11 0 0Q7-10 22-8Q13 1 0 0','#72904a',1.2),`translate(${i*7+2} ${-6-i*14+i*i*.55}) rotate(${i*6})`))
const shadow=repeat(8,i=>path('M'+(33+i*6)+' '+(132+i*1.5)+'l'+(210-i*15)+' -'+(i%3+1),'none',.55))
const pic=(vb,content)=>`<svg aria-hidden="true" viewBox="${vb}" class="pen" fill="none" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`
export const garden=pic('0 0 328 156',shadow+g(sprig,'translate(129 107) rotate(-15)')+leaf('translate(76 93) rotate(-58) scale(1.4)')+leaf('translate(84 89) rotate(-22) scale(1.42)','#739548')+g(carrot,'translate(122 83) rotate(-14) scale(.99)')+g(carrot,'translate(128 107) rotate(6) scale(1.06)')+g(tomato,'translate(86 98) rotate(-14) scale(1.1)')+g(garlic,'translate(157 119) rotate(16) scale(.96)')+g(sprig,'translate(200 108) rotate(26) scale(.86)')+path('M29 117l-6-4 2 5ZM206 140l8-4-2 4ZM255 86l4-4v4Z','#63803f'))
const potato=path('M-23-7Q-20-19-2-17Q17-22 23-5Q29 10 12 15Q-4 21-20 11Q-26 4-23-7Z','#efb553',2)+path('M-18-3Q-15-15 4-13L-8-9Z','#ffdc84',0)+path('M-5-5l2-1M12-9l2 2M10 3l3-1M-14 3l2 1M-6 9l3 1M20-1l-2 4','none',2)+repeat(8,i=>path(`M${i*3-12} 14l-4 -${i%4+2}`))
const beans=repeat(5,i=>g(path('M-39-2q30 10 76 0l4-4-1 6q-8 13-70 9l-14-6Z',i%2?'#759743':'#9bbf5c',2)+path('M-31 2Q0 10 32 2M-7 5h3M14 4h5'),`translate(0 ${i*8-17}) rotate(${i%3*12-40})`))
const chicken=path('M-37 15C-40-13-22-30 4-27Q31-26 34-5Q52 9 33 22Q7 35-24 28Q-37 27-37 15Z','#dc8035',2.6)+path('M-28-4Q-17-30 11-21L-4-18Q-17-16-28-4Z','#ffc660',0)+path('M-11 7Q-3-16 19-2L34-13Q43-13 39-7L24 6Q20 23-2 21Q-13 20-11 7Z','#f1993d',2)+path('M32-13L36-21Q34-31 42-28L45-25Q55-22 46-17L39-9Z','#fff2d2',2)+path('M-33 1Q-50-7-43-14Q-39-18-31-6M-33 2Q-16-8-18 7Q-15 22-28 17L-31 11M-5 6Q2-6 12-1M-4-13l3 1M10-17l3 3M20-13h1','none',2)+repeat(11,i=>path(`M${i*4-18} 26l-4 -${i%3+2}`))
const pot=path('M-34-5H34L29 23Q27 31 16 31H-16Q-27 31-29 23ZM-37-11Q-34-25 0-25Q34-25 37-11Z','#df7953',3)+path('M-9-25v-7H9v7M-32 7h-11v-7h8M32 7h11v-7h-8M-22 4l3 16','none',3)
const bowl=path('M-38-4H38Q36 26 14 30H-14Q-36 26-38-4Z','#7fb0c4',2.6)+path('M-34-5Q-30-24-10-24Q0-33 14-25Q32-24 34-5Z','#fff6dc',2.2)+path('M-31 6Q-26 22-12 26Q-24 16-26 2Z','#a9d0de',0)+path('M-20-13l5-3M-8-18l5 2M4-22l5-2M14-14l5 2M-2-10l6-1M24-11l4 2M-12-9l3 1M-10 30v4h20v-4','none',1.8)+g(leaf('rotate(-35)'),'translate(4 -20) scale(.45)')
const fish=path('M-34 2Q-14-22 14-14Q24-10 32 0L46-13Q44 2 47 15L32 5Q20 19-4 19Q-24 17-34 2Z','#f19a7e',2.4)+path('M-14 12Q8 20 30 4Q14 9-14 12Z','#ffd9c4',0)+path('M-16-11Q-9 1-15 14M-5-15l6-10Q12-23 14-14M-2-4q5 4 0 9M8-6q5 5 0 10M18-5q4 4 0 8M37-2l5-3M37 4l5 4','none',2)+path('M-24-1h.2','none',4.5)
const bread=path('M-38 6Q-44-16-20-17Q0-26 22-18Q44-16 38 6Q38 19 26 20H-26Q-38 19-38 6Z','#dd9a4c',2.6)+path('M-31-4Q-26-15-10-14Q6-20 22-13Q6-14-8-9Q-22-9-31-4Z','#ffd38a',0)+path('M-19-14Q-12-6-15 3M-3-17Q4-8 1 2M14-17Q21-9 18 1','none',2.4)+repeat(9,i=>path(`M${i*6-24} 20l-3 -${i%3+3}`))
const meat=path('M-36 4Q-38-20-10-23Q22-27 34-8Q42 10 24 20Q0 28-22 21Q-34 17-36 4Z','#a9553c',2.6)+path('M-22 8Q-24-8-4-10Q18-11 20 2Q18 13-2 14Q-18 15-22 8Z','#f2a08d',2)+path('M-13 5Q-8-4 6-4M-28-7Q-22-17-6-19','none',2)+path('M-4 6q6-4 12-2M-30 12l-4 6M28 14l6 3M31-15l5-4','none',1.6)
const broccoli=path('M-8 4Q-7 22-13 31H12Q5 20 9 4Z','#a9c873',2.4)+path('M-30 8Q-44-2-32-13Q-32-28-16-26Q-4-38 9-28Q26-32 28-16Q42-8 31 6Q22 14 10 8Q0 16-10 8Q-22 16-30 8Z','#6d9a48',2.6)+path('M-24-12q4-7 10-4M-4-20q6-6 11 0M12-10q6-6 11 0M-14-2q5-6 10 0M4 0q5-5 9 0','none',2)+path('M-2 12v14M4 12l2 12','none',1.4)
export const arts={chicken,meat,fish,bowl,bread,broccoli,potato:g(potato,'translate(-15 -10) rotate(-27)')+g(potato,'translate(14 11) rotate(-19)')+g(leaf('rotate(-60)'),'translate(29 -12) scale(.65)'),carrot:g(carrot,'translate(-21 15) rotate(-35) scale(.43)')+g(carrot,'translate(-26 0) rotate(-38) scale(.39)'),beans,tomato,garlic:g(garlic,'scale(1.3)'),pot,leaf:leaf('translate(7 30) rotate(-42) scale(1.6)')+leaf('translate(8 28) rotate(27) scale(1.45)')}
export const art=k=>pic('-52 -50 104 100',arts[k]||pot)

const rules=[[/sauce|gravy|soup|curry|stew|chil+i|casserole/,'pot'],[/chicken|turkey|duck|goose|hen\b/,'chicken'],[/bread|naan|roll|yorkshire|pie\b|pudding|lasagne|toast|pizza|cake/,'bread'],
 [/potato|mash|chips|fries|wedges/,'potato'],[/carrot|parsnip|squash/,'carrot'],[/bean|peas?\b|asparagus|corn/,'beans'],[/broccoli|cauli|sprout|cabbage/,'broccoli'],
 [/salmon|fish|cod\b|prawn|trout|tuna|haddock|bass\b/,'fish'],[/rice|couscous|quinoa|pasta|noodle|risotto|spaghetti|dal\b|stir/,'bowl'],[/beef|steak|lamb|pork|ham\b|gammon|sausage|pigs|meat|ribs/,'meat'],
 [/garlic|onion|stuffing/,'garlic'],[/tomato|veg|salad|pepper/,'tomato'],[/spinach|greens|kale|herb|leaf|leek/,'leaf']]
export const pickArt=name=>(rules.find(([r])=>r.test(name.toLowerCase()))||[0,'pot'])[1]
export const artNames={chicken:'Bird',meat:'Meat',fish:'Fish',potato:'Potatoes',carrot:'Carrots',beans:'Beans',broccoli:'Broccoli',tomato:'Tomato',garlic:'Garlic',leaf:'Leaves',bowl:'Bowl',bread:'Bread',pot:'Pot'}
