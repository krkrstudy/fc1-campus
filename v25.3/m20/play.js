
scene.add(students)
{
 const r=seeded4(28721),pos13=[],c13=[],uv13=[]
 const leaf=tex5('落叶13',128,128,(g,W,H)=>{
   g.fillStyle='#f3d690';g.beginPath();g.moveTo(63,4);g.bezierCurveTo(10,71,34,98,64,114);g.bezierCurveTo(103,108,106,65,63,4);g.fill()
   g.strokeStyle='#663b2f';g.lineWidth=2;g.beginPath();g.moveTo(65,125);g.lineTo(59,39);g.stroke()
   for(let j=0;j<4;j++){g.strokeStyle='#ad6439';g.beginPath();g.moveTo(39,45+j*11);g.lineTo(62,57+j*11);g.lineTo(90,46+j*11);g.stroke()}
 },true)
 for(const [x,z,w,d,y,n] of [[1,78,24,20,.025,230],[21,-65,13,16,.035,104],[-53,-70,6,20,.031,92],[62,-40,31,5,.031,184],[2,-68,13,12,.04,120]]){
  for(let i=0;i<n;i++){
   let X=x+(r()-.5)*w,Z=z+(r()-.5)*d,L=.08+r()*.133,a=r()*tau,t=.4+r()*.55
   for(const [u,v] of [[0,0],[0,1],[1,0],[1,0],[0,1],[1,1]]){
    pos13.push(X+((u-.5)*cos(a)+(v-.5)*sin(a))*L,y+.012*u,Z+((v-.5)*cos(a)-(u-.5)*sin(a))*L)
    c13.push(t,.41+r()*.26,.081);uv13.push(u,v)
   }
  }
 }
 const g=new T.BufferGeometry()
 for(const [id,arr,s] of [['position',pos13,3],['color',c13,3],['uv',uv13,2]])g.addAttribute(id,new T.Float32BufferAttribute(arr,s))
 g.computeVertexNormals()
 const q=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:T.VertexColors,map:leaf.map,alphaTest:.46,side:T.DoubleSide}))
 q.receiveShadow=true;summer.add(q)
}

for(const b of buildings5){
 b.root.updateMatrixWorld(true)
 b.root.traverse(o=>{o.matrixAutoUpdate=false})
 b.root.updateMatrixWorld=function(){}
}
const stops5=[]
function pin5(name,x,z,tx,tz,base=0,ty=1.53,fly=false){
 stops5.push({name,x,z,tx,tz,base,ty,fly})
}
function pinLocal5(name,b,f,x,z,tx,tz,y=1.54){
 const h=b.base+b.H*(f-1),a=b.world(x,z),t=b.world(tx,tz)
 pin5(name,...a,...t,h,h+y)
}
function doorStop5(g,n){
 let m=classes5.find(m=>m.num===n&&m.grade===g)
 pinLocal5(m.label+' · 班牌',m.b,m.f,m.x+m.face*(m.u+1.73),(threshold19(m)-1.64)*m.face,m.x+m.face*(m.u+.58),m.face*threshold19(m),1.944)
}
pin5('启凤楼 · 正门',0,-60.5,0,-87,0,12.85)
pinLocal5('启凤楼 · 大厅',Q5,1,0,7.29,0,-2.5)
pinLocal5('高一 · 双侧走廊',Q5,1,-2,-.177,-16.19,.64,1.45)
pinLocal5('一年一班 · 教室',Q5,1,-4.143,4.709,-10.72,4.7,1.493)
pinLocal5('致远楼 · 倒计时',Z5,1,-.087,-4.142,.09,-7.6,3.109)
pinLocal5('学生食堂',A5,1,.03,20,-3,-10,1.45)
pinLocal5('大礼堂 · 双球场',A5,2,9.66,18,-2.65,-16,3.1)
pinLocal5('思齐楼 · 走廊',M5,1,-1.03,.14,-13,.15,1.54)
pin5('惠然堂 · 正门',35.9,-55.6,47,-61.7,0,5.34)
pin5('东区 · 鸟瞰',31,-20,75,-69,55.4,0,true)
doorStop5(2,8);doorStop5(3,15)
pin5('致远楼 · 正门',68.5,-71.76,68.5,-87,0,7.39)
pin5('体育馆 · 正门',-73,-34.1,-79,-41.25,0,6.23)
pin5('静姝阁',-58.24,-94.36,-74.6,-100.1,0,5.66)
pin5('思齐楼',93.8,-99.72,98,-99.72,0,5.05)
pin5('洲慎居',92.4,-57.92,98,-57.92,0,4.76)
pin5('教师食堂',94.06,-65.6,86,-65.6,0,2)
pin5('祈福树',19.81,-64.01,21,-68,0,1.89)
pin5('荷花池',-30.67,-50.57,-31.72,-56.6,0,.83)
pin5('棂星门',0,-35,0,-52,0,3.9)
pin5('魁星楼',78,-23.5,103,-23.5,0,5.23)
pin5('操场',-15,44,4,-24,0,1.84)
pin5('乒乓球区',tableCourt43.x,tableCourt43.rows[0]+3.45,tableCourt43.x,tableCourt43.z,0,.84)
pin5('孔子像',20.8,-53.75,20.8,-60.32,0,2.667)
pin5('银杏道',42.48,-41.8,63.22,-38.94,0,1.98)
pinLocal5('高二 · 双侧走廊',Q5,1,2,.272,20,.3)
pinLocal5('教师食堂 · 室内',T5,1,0,12.67,0,-4.6)
pin5('正门',-5.46,85.98,1.74,66,0,6.373)
pin5('小卖部',0,-109.5,0,-118,0,2)

pinLocal5('男生宿舍 · 101',M5,1,M5.rooms[0].find(m=>m.num===101).x,1.42,M5.rooms[0].find(m=>m.num===101).x,6.45,1.19)
pinLocal5('致远楼 · 六层图书馆',Z5,6,-9.96,.08,-9.96,4.1)
pin5('荷花池 · 近看花蕊',-29.95,-53.452,-30.07,-54.089,-.25,1.02,true);
pin5('南侧铁门',60,69.5,60,60,0,1.902)
pin5('启凤楼 · 北门',-4.41,-114.4,1.1,-100,0,3.42)
pin5('启凤楼 · 连体附楼',4.5,-133,26,-102,11.3,10.56,true)
pin5('西侧石板路',-53,-80,-53,-111,0,1.5)
pin5('东侧石板路',44.74,-78,44.74,-111,0,1.54)
pinLocal5('教室 · 窗前',Q5,4,-6.48,5.609,-9.7,10.4,1.32)
pinLocal5('一楼 · 后门通道',Q5,1,2.81,.43,2.81,-12,1.52)
pin5('西弯 · 绿色护网',-97.1,3.3,-87,19,0,1.35)
pin5('校园 · 航拍',24,112,-3,-43,108,2,true)
pinLocal5('启凤楼 · 大理石楼梯',Q5,1,-.91,-.63,-.91,-6.9,2.38)
pinLocal5('二楼 · 双场全景',A5,2,-11.4,18.1,1.4,-4,1.48)
pinLocal5('教室 · 后排靠窗',Q5,3,-4.26,5.62,-10.46,4.55,1.53)
pin5('塑胶跑道',-49,45.2,-2,45.2,0,.85)
pin5('操场 · 东侧',76.2,49,-5,6,24,3,true)
pin5('魁星楼 · 八角窗',83.48,-33,90,-29.04,0,1.97)
for(let [B,N,nm] of [[F35,409,'女生寝室 · 洲慎居'],[M5,310,'男生寝室 · 思齐楼'],[F15,304,'女生寝室 · 静姝阁'],[F25,407,'女生寝室 · 惠然堂']]){
 const f=Math.floor(N/100),m=B.rooms[f-1].find(q=>q.num===N)
 pinLocal5(nm,B,f,m.x,1.46,m.x,6.58,1.264)
 if(B===F15)pinLocal5(B.name+' · 高一寝室窗前',B,f,m.x,B.d/2-1.15,m.x+.64,B.d/2+5.8,1.44)
 else pinLocal5(B.name+' · 封闭阳台',B,f,m.x,B.d/2+.556,m.x+1.5,B.d/2+6.38,.91)
}
const bedcam7=F35.rooms[3].find(q=>q.num===409)
pinLocal5('白漆铁床 · 蓝格床单',F35,4,bedcam7.x-.198,2.417,bedcam7.x+.933,4.314,1.18)
pinLocal5('寝室 · 门口储物柜',F35,4,bedcam7.x,3.777,bedcam7.x,1.6,1.312)
pinLocal5('寝室 · 柜门与编号',F35,4,bedcam7.x-.506,1.894,bedcam7.x+.961,1.89,1.181)
pinLocal5('寝室 · 阳台门',F35,4,bedcam7.x,4.388,bedcam7.x,6.85,1.42)
pin5('北院 · 俯瞰',0,-75,.01,-94,120,0,true)
pinLocal5('一年一班 · 班牌',Q5,1,-7.62,-.59,-9.417,1.187,2.11)
pin5('操场 · 西侧',-89,25.06,-91,1.374,0,1.46)
pinLocal5('体育馆 · 场边',A5,2,3.2,7.8,-12.4,-1.9,2.32)
pin5('正门 · 牌匾',-10.6,76.7,-1,66,0,7.19)
pin5('魁星楼 · 院内',91.1,-26.87,103,-23.5,0,5.95)
pin5('南侧铁门 · 校内',60,51.75,60,60,0,1.825)
pin5('全校 · 南侧上空',12,147,6,-23,141,.28,true)
pin5('足球 · 中圈',0,9.4,0,-8,.088,1)
pinLocal5('篮球 · 南场罚球线',A5,2,6.5,9.549,11.05,9.549,2.74)
pinLocal5('百日誓师 · 舞台前',A5,2,0,-11.43,0,-21.3,4.08)
pin5('荷塘长椅',-33.33,-49.69,-33.40,-48.52,.028,.56)
const arts14=classes5.find(m=>m.grade===3&&m.num===16)
pinLocal5('三年十六班 · 文科',arts14.b,arts14.f,arts14.x+arts14.face*(arts14.w*.5-.285),arts14.face*(arts14.b.cH+arts14.d*.5),arts14.x-arts14.face*2,arts14.face*(arts14.b.cH+arts14.d*.5))
pinLocal5('致远楼 · 挑空大厅',Z5,1,.08,7.361,0,1.69,3.886)
pinLocal5('致远楼 · 二楼回廊',Z5,2,2.013,5.64,-1.19,2.02,.09)
pinLocal5('致远楼 · 水晶吊灯',Z5,1,-1.48,6.78,.25,3.2,4.26)
pinLocal5('致远楼 · 平台俯瞰',Z5,2,-.77,1.18,.54,6.27,-.82)
pin5('航拍 · 凤城一中',7,131,2,-39,96,2.2,true)
pin5('小花园与荷花池',-9,-10,-10,-60,42,.12,true)
pin5('体育馆 · 白色屋顶',-49,-8,-79,-62,46,7,true)
pin5('垃圾站',93.09,-33.46,102,-33.61,0,1.58)
pin5('魁星楼东 · 砖广场',129.8,-15.27,111,-22.9,0,3.43)
pin5('篮球场东 · 白漆垃圾箱',97.08,15.07,V21.bx,7,0,1.01)
pin5('运动场 · 篮球区',80,35,63,6,44,0,true)
pin5('惠然堂 · 门廊',35.4,-58.84,47.73,-61.7,0,3.5)
pinLocal5('启凤楼 · 西侧龙虎榜',Q5,2,-2.781,4.115,-3.629,4.115,1.756)
pinLocal5('启凤楼 · 二楼环廊',Q5,2,2.54,6.321,-1.93,3.317,.543)
pinLocal5('启凤楼 · 东侧龙虎榜',Q5,2,2.781,4.115,3.623,4.115,1.756)
pinLocal5('体育馆 · 羽毛球场',A5,2,-7.347,-16.11,1.32,-8.48,.192)
pinLocal5('一年一班 · 后排桌面',Q5,1,-4.058,4.387,-4.941,4.39,.973)
pinLocal5('一年一班 · 窗边帆船',Q5,1,-8.59,5.618,-10.34,7.472,1.96)
pinLocal5('一年一班 · 班级荣誉',Q5,1,-5.43,3.833,-7.532,1.66,1.728)
pinLocal5('启凤楼 · 中央楼梯与双通道',Q5,1,0,3.591,0,-4.38,1.526)
pinLocal5('致远楼 · 中央楼梯与双通道',Z5,1,0,3.71,0,-5.454,1.51)
pinLocal5('启凤楼 · 东翼连廊',Q5,1,pass19,1.182,pass19,-12.38,1.837)
pinLocal5('东翼 · 教室走廊',Q5,1,23.97,-11.631,39.736,-14.36,1.621)
pinLocal5('东翼 · 二年五班',Q5,1,32.4-3.213,-16.623,35.79,-16.723,1.594)
for(let m of rooms19.filter(m=>m.kind==='water'))pinLocal5('水房 · '+m.f+' 楼',Q5,m.f,m.x-.108,-14.621,m.x,-19.16,1.242)
pinLocal5('启凤楼 · 七层封闭门',Q5,6,0,.79,0,-1.74,1.36)
for(let m of rooms19.filter(m=>m.kind==='office'))pinLocal5(m.label+' · '+m.f+' 楼',Q5,m.f,m.x+2.342,-11.357,m.x+1.294,-13.81,1.742)
pinLocal5('教研室 · 6 楼',Q5,6,-18.91,.012,-18.91,-3.8)
pinLocal5('一年一班 · 窗间墙',Q5,1,-7.471,1.992,-7.41,7.694,1.166)
pinLocal5('一年一班 · 班牌',Q5,1,-7.237,-.825,-9.518,1.655,1.937)
pinLocal5('印刷室 · 双速印机',Q5,1,printRoom19.x,-2.936,printRoom19.x,-6.264,1.139)
pinLocal5('教导主任室 · 蓝色工位',Q5,1,39.754,-14.348,40.728,-16.327,1.089)
pinLocal5('教导主任室 · 办公电脑',Q5,1,39.693,-15.812,37.669,-15.282,.974)
pinLocal5('寝室 · 靠门一侧的被蒙',F35,4,bedcam7.x+.125,3.068,bedcam7.x+1.112,4.564,.79)
pinLocal5('启凤楼 · 西侧后门',Q5,1,-passage19(Q5),-.029,-passage19(Q5),-10,1.36)
pinLocal5('致远楼 · 东侧后门',Z5,1,passage19(Z5),-.029,passage19(Z5),-10,1.36)
pinLocal5('启凤楼 · 右侧电梯',Q5,1,lift20.x+.376,.908,lift20.x,-2.17,1.369)
pinLocal5('启凤楼 · 西端洗手间',Q5,1,-(Q5.w-Q5.sw)*.5,2.339,-Q5.w*.5+3.634,3.476,1.254)
pinLocal5('致远楼 · 东侧女卫生间',Z5,2,(Z5.w-Z5.sw)*.5,-.784,(Z5.w-Z5.sw)*.5,2.11,1.639)
pinLocal5('启凤楼 · 六层候梯阅览区',Q5,6,8.336,-4.89,8.24,-7.01,1.041)
pinLocal5('图书馆 · 校本书架',Z5,6,-8.78,2.606,-7.965,5.184,1.194)
pinLocal5('一年一班 · 卫生角',Q5,1,-6.498,2.017,-4.074,2.068,1.052)
pin5('启凤楼前 · 雪人',-.38,-67.46,-.461,-71.051,.028,.371)
pin5('启凤楼前 · 初雪合影',-1.892,-72.872,-1.92,-79,.028,2.321)
pinLocal5('启凤楼 · 六楼以西',Q5,6,-41.976,.009,-43.211,.717,1.319)
pin5('乒乓球区 · 桃花',67.61,-43.08,70.95,-45.33,.028,3.44)
pin5('荷塘 · 立叶与花苞',-32.43,-66.46,-31.987,-58.049,.028,1.457)
pin5('魁星楼 · 六角花窗',86.71,-26.93,89,-28.38,.028,1.394)
pin5('垃圾站 · 投放口',102.31,-33.6,105.1,-33.6,.056,1.234)
pinLocal5('启凤楼 · 中央楼梯',Q5,1,0,1.394,0,-5.93,2.236)
pinLocal5('致远楼 · 中央楼梯',Z5,1,0,1.258,0,-5.22,2.192)
pinLocal5('启凤楼 · 镜前',Q5,1,-Q5.w/2+Q5.sw-1.275,Q5.cH+1.663,-Q5.w/2+Q5.sw-.2,Q5.cH+1.663,1.607)
pin5('乒乓球 · 对练',74,-50.132,74,-52.1,.028,.975)
pin5('乒乓球区 · 飞盘架',75.58,-49.21,76.73,-49.73,.028,.83)
pinLocal5('体育馆 · 排球网架',A5,2,1.54,-9.31,.12,-9.99,1.24)
pin5('魁星楼 · 晒被子',80.88,-24.65,82.2,-24.65,.028)
pin5('小卖部 · 亲情电话',13.56,-122,12.16,-122,.028)
pin5('教师食堂 · 亲情电话',91.69,-65.6,90.29,-65.6,.028)
pin5('门卫房 · 蓝色车棚',-14.3,56.27,-14.3,60.48,.028)
const {arches:archPin,gymFront:hallPin,zhiyuanSteps:{bell:bellPin}}=campusLayout
pin5('棂星门 · 小拱桥',archPin.x,archPin.z+archPin.halfDepth+.25,archPin.x,archPin.z-.105,.028)
pin5('升旗台',21.91,-19.62,21.91,-24,.088,3.94)
pinLocal5('学生食堂 · 汽水窗口',A5,1,-5.95,20.27,-5.95,22.31)
pinLocal5('启凤楼 · 二楼玻璃连廊',Q5,2,Q5.w/2-2.38,0,Q5.w/2+campusLayout.bridge.w,0,.911)
pinLocal5('启凤楼 · 一楼东门',Q5,1,Q5.w/2-2.27,0,Q5.w/2+.5,0)
pinLocal5('启凤楼 · 一楼西门',Q5,1,-Q5.w/2+2.27,0,-Q5.w/2-.5,0)
pin5('体育馆 · 前厅',hallPin.x-2,hallPin.z-3.27,A5.x,A5.z+A5.d/2,A5.base)
pinLocal5('静姝阁 · 一楼宿管室',F15,1,.08,4.82,-1.62,3.64,1.37)
pin5('魁星楼 · 后花园',105.24,-29.28,109.02,-23.5,.028,1.33)
pin5('致远楼 · 钟与花坛',bellPin.x+1.54,bellPin.z+1.6,bellPin.x,bellPin.z,.028,.897)
pin5('惠然堂 · 蓝玻璃',65.66,-75.12,61.1,-80.95,.028,5.33)
pin5('连廊下 · 仓库',44.89,-89.747,44.77,-93.5,.028,2.08)
pinLocal5('致远楼 · 东侧男卫生间',Z5,1,20.74,-.996,20.74,1.6,1.973)
pinLocal5('致远楼 · 六层阅览室',Z5,6,8.83,-2.646,7.458,-5.006,1.3)
pinLocal5('启凤楼 · 惜时楼梯转角',Q5,1,0,-4.41,0,-7.6,3.31)
pinLocal5('体育馆 · 高窗与吊灯',A5,2,-2,-7.12,1,17.78,5.06)
pinLocal5('学生食堂 · 圆凳餐桌',A5,1,4.02,3.16,8.79,-3.3,1.049)
const routes5=[],plan5=$('plan')
function draw5(){
 const g=plan5.getContext('2d'),X=x=>448+x*3.45,Y=z=>482+z*3.45
 function rect(x,z,w,d,color){g.fillStyle=color;g.fillRect(X(x-w/2),Y(z-d/2),w*3.45,d*3.45)}
 function label(t,x,z,c='#143e35',size=21,rot=0){
  g.save();g.translate(X(x),Y(z));g.rotate(rot)
  g.textAlign='center';g.textBaseline='middle';g.font='600 '+size+'px "PingFang SC",sans-serif';g.fillStyle=c;g.fillText(t,0,1);g.restore()
 }
 function dot(x,z,r,c){g.beginPath();g.arc(X(x),Y(z),r,0,tau);g.fillStyle=c;g.fill()}
 function link(i,x,z){routes5.push([i,X(x),Y(z)])}
 routes5.length=0
 g.fillStyle='#d7e4cf';g.fillRect(0,0,910,770)
 rect(3,-62,208,39,'#f6f1df');rect(0,0,12,163,'#ebe7d9');rect(92.6,-70,6,76,'#aaafa6');rect(39.76,-62.8,5.87,34.2,'#eee9da')
 rect(5.5,9.5,219,113,'#8d9392')
 rect(32.4,-106,21.8,12,'#356267')
 label('附楼',32.4,-106,'#fff',17);link(35,32.4,-106)
 link(36,-53,-92);link(37,44.74,-88);link(34,0,-103)
 rect(-53,-95,3.4,33,'#fff8dc');rect(-26.5,-110,53,3.1,'#fff8dc')
 rect(44.74,-96,2.16,38,'#fff8dc');rect(33.3,-115,25,2.1,'#fff8dc');rect(21,-112,2.3,7.2,'#fff8dc');rect(11,-110,20,3,'#fff8dc')
 rect(0,-108,4.2,17,'#fff8dc');rect(0,-122,24,10,'#9f7d56')
 rect(100,-23.5,22,14.72,'#faf5e6')
 rect(89,-23.5,3,4,'#aea79c');link(47,89,-30)
 rect(60,63,12,6,'#cac5b6');rect(60,60,9,.84,'#1b5636')
 label('南侧铁门',60,70,'#19473c',20);link(33,60,67)
 label('小卖部',0,-122,'#fff',17);link(29,0,-122)
 for(let [s,c,w] of [[39,'#bd715b',30],[33.5,'#ad5c46',3]]){
  g.beginPath();g.arc(X(-50),Y(7),s*3.45,pi*.5,pi*1.5);g.arc(X(50),Y(7),s*3.45,-pi*.5,pi*.5);g.closePath()
  g.strokeStyle=g.fillStyle=c;g.lineWidth=w;g.fill();g.stroke()
 }
 rect(0,7,100,65,'#508d60');g.strokeStyle='#fff9';g.lineWidth=2;g.strokeRect(X(-47),Y(-23),94*3.45,60*3.45)
 for(let s of [-1,1])for(let x of [57.85,72.12]){rect(s*x,7,13.95,25.75,'#628568');dot(s*x,7,6,'#ad5c46');for(let d of [-1,1])rect(s*x,7+9.69*d,4.1,4.86,'#ad5c46');g.strokeRect(X(s*x-6),Y(-5),42,82)}
 g.beginPath();g.arc(X(-50),Y(7),44.68*3.45,pi*.5,pi*1.5);g.strokeStyle='#115c4a';g.lineWidth=4;g.stroke()
 for(let x of tableCourt43.cols)for(let z of tableCourt43.rows)rect(x,z,1.55,2.8,'#245985')
 label('田径场',0,7,'#fff',27);link(22,0,7)
 for(let b of buildings5){
  if(b===K20)continue
  let w=b.s?b.d:b.w,d=b.s?b.w:b.d
  rect(b.x+1,b.z+1,w,d,'#b3bcae');rect(b.x,b.z,w,d,b.kind==='school'?'#23575a':b.kind==='dorm'?'#537b6b':'#826447')
  label(b.name,b.x,b.z-(b===Q5?2.94:0),'#fff',b===T5?15:22,b===T5?0:b.s?-pi*.5:0)
  let i=[0,12,15,16,8,14,17,13][buildings5.indexOf(b)];link(i,b.x,b.z)
 }
 for(let j=0;j<7;j++)dot(48+6.35*j,-38.94,8,'#e2a733')
 const poly18=(pts,c)=>{g.beginPath();for(let [x,z] of pts)g.lineTo(X(x),Y(z));g.closePath();g.fillStyle=c;g.fill()}
 poly18(pond18.edge.map(([u,v])=>[u+pond18.x,v+pond18.z]),'#91cdd5')
 label('荷花池',-32,-58,'#0a5058',19);link(19,-32,-58)
 poly18([[-95.5,-48],[-62.5,-48],[-63.35,-46.68],[-94.65,-36.23],[-95.5,-38.7]],'#826447')
 rect(45.55,-61.7,5.35,8.56,'#96afa4');link(84,45.55,-61.7)
 rect(102,-33.6,11,5,'#886853');label('垃圾站',101,-33.6,'#fff',12);link(80,102,-33.6)
 rect(121.5,-19.78,21.8,30.1,'#dec1a7');dot(122,-21,24,'#c88e79');label('广场',122,-21,'#402b27',16);link(81,122,-21)
 for(let z of V21.bins)rect(V21.bx,z,3.25,2.04,'#f8f7f5')
 link(82,V21.bx,7)
 rect(0,-53,19,6,'#823f31');label('棂星门',0,-47,'#833d26',20);link(20,0,-53)
 for(let [i,x,z] of [[18,21,-68],[21,103,-23.5],[23,tableCourt43.x,tableCourt43.z],[28,0,69]]){
  if(i===23){
   rect(x,z,26.1,9.6,'#f6f1df');label('乒乓球区',x,z,'#21514c',17)
  }else{
   dot(x,z,6,'#ae4838');label(stops5[i].name,x,z+5.3,'#2b5549',18)
  }
  link(i,x,z)
 }
 rect(18.58,56.4,18.25,9.2,'#ce9784');label('单杠',18.58,56.4,'#552b21',14);link(pinCard23+4,18.58,56.4)
 rect(2.19,54.46,11.61,1.36,'#ab2418');link(pinCard23+3,2.19,54.46)
 dot(-83.17,-95.1,6,'#2272a4');label('饭卡',-89.4,-95.1,'#1b5373',13);link(pinCard23,-83.17,-95.1)
 dot(p.x,p.z,10,'#fff');dot(p.x,p.z,7,'#e94e2d')
 g.save();g.translate(X(p.x),Y(p.z));g.rotate(yaw5);g.scale(.74,.74);g.fillStyle='#ed4623';g.beginPath();g.moveTo(-8,-16);g.lineTo(8,-16);g.lineTo(0,-27);g.fill();g.restore()
}
plan5.onclick=e=>{
 const r=plan5.getBoundingClientRect(),x=(e.clientX-r.left)*910/r.width,y=(e.clientY-r.top)*770/r.height
 let i=routes5.slice().sort((a,b)=>Math.hypot(a[1]-x,a[2]-y)-Math.hypot(b[1]-x,b[2]-y))[0]
 if(i&&Math.hypot(i[1]-x,i[2]-y)<122)warp5(i[0])
}
const pinCard23=stops5.length
pin5('食堂北门 · 饭卡充值',north23.machineX,north23.machineZ-1.73,north23.machineX,north23.machineZ,.028,1.37)
pin5('静姝阁 · 食堂侧门',-79,-96.57,-79,-92,.028,1.51)
pinLocal5('启凤楼 · 三楼自习教室',Q5,3,-2.47,-.81,-2.63,1.575,1.48)
pin5('校门 · 核心价值观',1.79,61.33,2.05,52,.028,1.08)
pin5('单杠 · 六角砖场地',16.145,56.95,16.145,54.897,.064,1.57)
pin5('体育馆 · 门前台阶',-77.1,-35.3,-79,-42,.028,1.48)
pinLocal5('启凤楼 · 勤学侧梯',Q5,1,-42.444,-4.88,-41.61,-7.77,3.253)
pin5('魁星楼 · 赭金飞檐',92.31,-20.72,103,-23.5,.028,6.72)
pin5('跑道 · 回望校门',2.7,39.47,1,66,.028,2.75)
pinLocal5('启凤楼 · 三楼自习教室后排',Q5,3,3.028,2.62,-2.7,5.6,1.34)
const featured22=[...stops5.slice(pinCard23).map((_,i)=>pinCard23+i),156,157,158,152,153,31,103,121,154,155,151,123]
const order22=stops5.map((s,i)=>i)
$('points').innerHTML=[...order22.slice(0,10),...featured22,...order22.slice(10).filter(i=>!featured22.includes(i))].map(i=>'<button data-i="'+i+'">'+(i<10?'<kbd>'+(i+1)%10+'</kbd>':'')+stops5[i].name+'</button>').join('')
$('points').onclick=e=>{const btn=e.target.closest('button');if(btn)warp5(Number(btn.dataset.i))}
// The dialog content is also replaced by readers, editors and games without reopening the panel.
const campusUI=(()=>{
 const dialog=$('dialog14'),veil=$('veil14'),body=$('body14'),sport=$('sport14')
 const modes={chalk:'.chalkSheet20',bulletin:'.bulletin20',reader:'.reader20',shelf:'.shelf20',
  mail:'.mailPage20',pad:'.padEditor20',desktop:'.desktop19',wide:'.atlas20,.mailPage20',post:'.postPreview20,.lineSheet20'}
 function layout(){
  for(const key in modes)dialog.classList.toggle('dialog--'+key,!veil.hidden&&!!dialog.querySelector(modes[key]))
 }
 function typing(){
  const f=document.activeElement
  veil.classList.toggle('state-typing',!veil.hidden&&!!f&&veil.contains(f)&&(f.tagName==='TEXTAREA'||f.tagName==='INPUT'&&f.type!=='range'))
 }
 function sync(){
  const panel=!$('panel').hidden,blocked=panel||!veil.hidden,flags=document.body.classList
  flags.toggle('state-panel-open',panel)
  flags.toggle('state-markers-open',!!$('markers19')&&!$('markers19').hidden)
  flags.toggle('state-overlay-open',blocked||!$('tip').hidden)
  flags.toggle('state-focus-blocked',blocked)
  flags.toggle('state-glider',sport.classList.contains('glider20'))
  flags.toggle('state-sport-open',!sport.hidden)
  typing()
 }
 if(window.MutationObserver){
  const watch=new MutationObserver(sync)
  for(const id of ['panel','tip','veil14','sport14'])watch.observe($(id),{attributes:true,attributeFilter:id==='sport14'?['hidden','class']:['hidden']})
  // Ignore changes to counters, progress labels and other text-only updates.
  const change=new MutationObserver(records=>{
   for(const r of records){
    if(r.type==='attributes'||Array.prototype.some.call(r.addedNodes,n=>n.nodeType===1)||Array.prototype.some.call(r.removedNodes,n=>n.nodeType===1)){layout();break}
   }
  })
  change.observe(body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})
  change.observe(veil,{attributes:true,attributeFilter:['hidden']})
 }
 document.addEventListener('focusin',typing)
 document.addEventListener('focusout',()=>Promise.resolve().then(typing))
 sync();layout()
 return {sync,layout,markers(m){if(window.MutationObserver)new MutationObserver(sync).observe(m,{attributes:true,attributeFilter:['hidden']});sync()}}
})()
const frameStats25=(()=>{
 const out=$('performance25')
 let start=0,count=0
 out.hidden=!window.fcRoute20?.details
 function toggle(){out.hidden=!out.hidden;start=count=0;out.textContent='正在统计画面…'}
 function sample(time){
  if(out.hidden)return
  if(!start||time-start>2500){start=time;count=0;return}
  count++
  if(time-start<800)return
  const info=renderer.info,r=info.render,stats=window.campusResources?.stats()
  out.textContent=Math.round(count*1000/(time-start))+' FPS  ·  '+canvas.width+' × '+canvas.height+
   '  ·  '+r.calls+' 次绘制  ·  '+Math.round(r.triangles/1000)+'k 三角形'+
   (stats?'\n纹理 '+stats.textures+'  ·  画布约 '+Math.round(stats.canvasBytes/1048576)+' MB  ·  渲染目标 '+stats.targets:'')
  start=time;count=0
 }
 return {toggle,sample,active:()=>!out.hidden}
})()

function clean5(h){hud5=h;document.body.classList.toggle('clean',!h)}
function menu5(show=true){
 $('panel').hidden=!show;$('tip').hidden=true;keys5.clear();grip5=null;release5()
 campusUI.sync();if(show){draw5();clean5(true)}
}
function warp5(i){
 strideX19=strideZ19=0
 window.life14?.leave()
 const s=stops5[i];menu5(false)
 if(s.fly&&!fly5)bookmark5=[p.clone(),yaw5,pitch5,feet4.floor]
 fly5=!!s.fly;p.set(s.x,s.base,s.z);feet4.floor=s.base
 if(!fly5)resetJump4()
 yaw5=Math.atan2(s.tx-p.x,p.z-s.tz);pitch5=Math.atan2(s.ty-p.y-1.6,Math.hypot(s.tx-p.x,s.tz-p.z))
 eye5=p.y+1.6;blur5=0;camera5(0)
}
function takeoff5(){
 window.life14?.leave()
 if(!fly5)bookmark5=[p.clone(),yaw5,pitch5,feet4.floor]
 else if(bookmark5){p.copy(bookmark5[0]);yaw5=bookmark5[1];pitch5=bookmark5[2];feet4.floor=bookmark5[3];resetJump4();eye5=p.y+1.6}
 fly5=!fly5;menu5(false);blur5=0;camera5(0)
}
$('places').onclick=()=>menu5();$('close').onclick=()=>menu5(false)
$('panel').onclick=e=>{if(e.target===$('panel'))menu5(false)}
$('hideUI').onclick=()=>clean5(false)
$('help').onclick=()=>{menu5(false);$('tip').hidden=false}
$('ok').onclick=()=>menu5(false)
$('snow').onclick=()=>{wintertime=!wintertime;summer.visible=!wintertime;winter.visible=wintertime;renderer.shadowMap.needsUpdate=true;$('snow').textContent=wintertime?'冬雪':'盛夏';weather(sunset)}
$('light').onclick=()=>{targetLight=1-targetLight;$('light').textContent=targetLight?'黄昏':'午后'}
$('flight').onclick=takeoff5
const paused5=()=>window.life14?.busy()||!$('panel').hidden||!$('tip').hidden
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||window.life14?.key(e))return
 if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
 if(!e.repeat){
  if(e.code==='Escape'){menu5(false);clean5(true);return}
  if(e.code==='KeyM'){menu5($('panel').hidden);return}
  if(/^Digit[0-9]$/.test(e.code)){warp5((Number(e.code[5])+9)%10);return}
  if(paused5())return
  if(e.code==='KeyH')clean5(!hud5)
  if(e.code==='KeyF')takeoff5()
  if(e.code==='Space'&&!fly5)leap4()
 }
 if(!paused5())keys5.add(e.code)
})
addEventListener('keyup',e=>keys5.delete(e.code))
addEventListener('blur',()=>{keys5.clear();grip5=null;release5()})
// Use the visual viewport for text input only. Safari can pan it without
// resizing the layout viewport. Keep the WebGL buffer stable behind a keyboard.
function kbd24(){
 const v=window.visualViewport
 const s=document.documentElement.style
 s.setProperty('--keyboard24',(v?.height||innerHeight)+'px')
 s.setProperty('--offset24',(v?.offsetTop||0)+'px')
}
kbd24()
window.visualViewport?.addEventListener('resize',kbd24)
window.visualViewport?.addEventListener('scroll',kbd24)
const fingers24={run:null,jump:null,shot:null}
let orientation24=innerWidth>innerHeight
function release5(){
 pad5=null;joyX5=joyY5=0;running5=false;keys5.delete('TouchUp')
 fingers24.run=fingers24.jump=null
 $('pad').firstElementChild.style.transform=''
 $('sprint').classList.remove('held24')
 if(fingers24.shot!=null){fingers24.shot=null;$('shoot14').onpointercancel?.()}
}
function interrupt24(){
 keys5.clear();release5();grip5=null;feet4.queue=0
}
function viewport24(){
 interrupt24()
 kbd24()
 // Wait for the browser's chrome and safe-area insets to settle.
 requestAnimationFrame(()=>{resize();kbd24()})
 clearTimeout(viewport24.pending)
 viewport24.pending=setTimeout(()=>{resize();kbd24()},245)
}
for(const ev of ['orientationchange','pageshow'])addEventListener(ev,viewport24)
document.addEventListener('fullscreenchange',viewport24)
addEventListener('resize',()=>{
 kbd24()
 const now=innerWidth>innerHeight
 if(now!==orientation24){orientation24=now;viewport24()}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt24()})
function gripMove5(e){
 const d=grip5
 if(d?.id===e.pointerId){
  let dx=e.clientX-d.x,dy=e.clientY-d.y
  if(d.touch&&!d.drag){
   if(Math.hypot(dx,dy)<8)return
   d.drag=true
  }
  const tune20=window.life14?.lensStep20?.()||(d.touch?clamp(3.4/Math.max(innerWidth,innerHeight),.0035,.006):.005)
  yaw5+=dx*tune20;pitch5=clamp(pitch5-dy*tune20*.8,-1.515,1.51)
  d.x=e.clientX;d.y=e.clientY;d.dist+=Math.hypot(dx,dy)
 }
 if(pad5?.id===e.pointerId){
  const x=e.clientX-pad5.x,y=e.clientY-pad5.y,t=Math.hypot(x,y)
  const strength=clamp((t/pad5.travel-.113)/.887,0,1)/Math.max(.01,t)
  joyX5=x*strength;joyY5=y*strength
  $('pad').firstElementChild.style.transform='translate('+joyX5*pad5.travel+'px,'+joyY5*pad5.travel+'px)'
 }
}
canvas.onpointerdown=e=>{
 if(paused5()||grip5||e.button!==0)return
 canvas.setPointerCapture?.(e.pointerId)
 grip5={x:e.clientX,y:e.clientY,id:e.pointerId,dist:0,touch:e.pointerType==='touch',drag:false}
}
canvas.oncontextmenu=e=>e.preventDefault()
$('pad').onpointerdown=e=>{
 if(paused5()||pad5)return
 const el=$('pad'),r=el.getBoundingClientRect()
 el.setPointerCapture?.(e.pointerId)
 pad5={id:e.pointerId,travel:Math.max(20,(r.width-el.firstElementChild.offsetWidth)*.5-2),x:r.left+r.width/2,y:r.top+r.height/2}
 gripMove5(e)
}
$('jump').onpointerdown=e=>{
 if(paused5()||fingers24.jump!=null)return
 fingers24.jump=e.pointerId;$('jump').setPointerCapture?.(e.pointerId)
 if(!fly5)leap4();else keys5.add('TouchUp')
}
$('sprint').onpointerdown=e=>{
 if(paused5()||fingers24.run!=null)return
 fingers24.run=e.pointerId;running5=true
 $('sprint').setPointerCapture?.(e.pointerId);$('sprint').classList.add('held24')
}
function lift24(e){
 const id=e.pointerId
 if(id===grip5?.id){if(e.type==='pointerup'&&!hud5&&!E15.photo&&grip5.dist<5)clean5(true);grip5=null}
 if(id===pad5?.id){pad5=null;joyX5=joyY5=0;$('pad').firstElementChild.style.transform=''}
 if(id===fingers24.run){running5=false;fingers24.run=null;$('sprint').classList.remove('held24')}
 if(id===fingers24.jump){fingers24.jump=null;keys5.delete('TouchUp')}
 if(id===fingers24.shot){fingers24.shot=null;$('shoot14').onpointercancel?.()}
}
addEventListener('pointermove',gripMove5)
for(const evt of ['pointerup','pointercancel','lostpointercapture'])addEventListener(evt,lift24)
function camera5(dt){
 const adj=(fly5||!feet4.ground||!dt)?1:1-Math.exp(-dt*22)
 eye5+=(p.y+1.6-eye5)*adj
 cam.position.set(p.x,eye5,p.z);cam.lookAt(vec(p.x+sin(yaw5),eye5+Math.tan(pitch5),p.z-cos(yaw5)))
 window.life14?.view(dt);tapView23();sky.position.copy(cam.position);visibility5();slideDorm7();ambience6.phase.value=sunset;ambience6.ice.value=wintertime?1:0;ambience6.full.value=window.low4?0:1;ambience6.windTime.value=clock
 const near=fly5?clamp((cam.position.y-8)*.035,.19,3.2):inside5?(inside5.kind==="dorm"&&Math.abs(inside5.local(p.x,p.z)[1])>inside5.d*.5-.43?.248:.103):.19,fov=innerWidth<innerHeight?83:fly5?55:inside5?62:58
 if(cam.near!==near||cam.fov!==fov){cam.near=near;cam.fov=fov;cam.updateProjectionMatrix()}
 window.life14?.frame15(dt);
 if((blur5-=dt)<=0){
  const b=inside5
  let main=fly5?'校园鸟瞰':'凤城一中',sub=fly5?'自由飞行  /  F 返回':'窗边的时光　 /　V25.3'
  if(b&&!fly5){
   const f=clamp(Math.round((feet4.floor-b.base)/b.H)+1,1,b.n),[x,z]=b.local(p.x,p.z)
   const m=bathAt20(b,f-1,x,z)||b.rooms[f-1]?.find(m=>inRoom19(m,x,z))
   main=b.name+'　'+f+' 楼'
   sub=b.kind==='dorm'&&Math.abs(z)>b.d/2?'阳台':b===A5?f===1?'学生食堂':'大礼堂  /  篮球场':b===T5?'教师餐厅':b===K20?'左侧食品与饮料　/　右侧教材与文具':m?(m.kind==='bed'?m.label+' 宿舍':m.label)+(m.sub?'  ·  '+m.sub:''):b===Q5&&f<6?x<-b.mid?'高一学年':x>b.mid?'高二学年':'中央大厅':b===Z5?(f===6?'图书馆 · 阅览室':'高三学年'):f===6?'会议室与办公室':'宿舍走廊'
  }else if(!fly5){
   let t=stops5.filter(t=>!t.fly&&t.base<.01).sort((a,b)=>Math.hypot(p.x-a.x,p.z-a.z)-Math.hypot(p.x-b.x,p.z-b.z))[0]
   if(Math.hypot(t.x-p.x,t.z-p.z)<10){sub=main+'　 /　V25.3';main=t.name}
  }
  $('loc').textContent=main;$('sub').textContent=sub;$('flight').textContent=fly5?'回到地面':'自由飞行'
  $('hint').textContent=window.life14?.sportHint20?.()||(fly5?'WASD 飞行　·　空格升高　·　C 降低　·　F 返回':inside5?(inside5===F15?'高一寝室　·　E 寝室活动　·　M 地图':inside5.kind==='dorm'?'WASD 行走　·　靠近玻璃门自动开启　·　M 地图':'Q 对准操作　·　E 房间菜单　·　楼梯左上右下　·　M 地图'):'WASD 行走　·　拖动转向　·　Shift 快走　·　空格跳跃')
  blur5=.14
 }
}
var strideX19=0,strideZ19=0
// ~30 Hz normal, ~20 Hz in recovery mode. Ignore background/preview gaps,
// and recover gradually after a longer run of good frames.
const pace23={elapsed:0,n:0,late:0,clear:0,wait:0}
function clearPace23(){
 Object.assign(pace23,{elapsed:0,n:0,late:0,clear:0,wait:0})
}
function mobileFrame23(dt){
 const a=pace23,safe=FCStart20.safe
 if(!Number.isFinite(dt)||dt<=0||dt>.32||document.hidden||FCStart20.preview){
  clearPace23();return
 }
 if(a.wait>0){a.wait-=dt;return}
 a.elapsed+=Math.min(.12,dt);a.n++
 if(dt>(safe?.061:.043))a.late++
 if(a.elapsed<1.64||a.n<16)return
 const avg=a.elapsed/a.n,late=a.late/a.n
 a.elapsed=a.n=a.late=0
 const ok=avg<(safe?.052:.0365)&&late<.1
 a.clear=ok?a.clear+1:0
 const delta=avg>(safe?.067:.05)||late>.65?-.12:avg>(safe?.056:.0405)&&late>.21?-.065:a.clear>=3?.05:0
 if(!delta)return
 const next=clamp(Math.round((autoScale15+delta)*100)/100,safe?.73:.66,1)
 a.clear=0
 if(next===autoScale15)return
 autoScale15=next;a.wait=delta<0?.47:1.56;resize()
}
function loop5(time){
 const folio=$('arrival211')
 if(loop5.primed24&&!folio.hidden&&!folio.classList.contains('leaving')){
  prev5=time;requestAnimationFrame(loop5);return
 }

 if(FCStart20.failed())return
 if(FCStart20.preview){prev5=time;requestAnimationFrame(loop5);return}
 if(time-prev5<(FCStart20.safe?39:31)){requestAnimationFrame(loop5);return}
 const elapsed=(time-prev5)*.001
 let dt=clamp(elapsed,0,.063);prev5=time;clock+=dt
 if(window.paceEnabled23?.()&&!paused5())mobileFrame23(elapsed)
 else if(pace23.n||pace23.clear)clearPace23()
 if(!paused5()){
  let key=(...k)=>k.some(x=>keys5.has(x))?1:0
  const h=key('KeyD')-key('KeyA')+joyX5,v=key('KeyW','ArrowUp')-key('KeyS','ArrowDown')-joyY5
  yaw5+=dt*1.72*(key('ArrowRight','KeyX')-key('ArrowLeft','KeyZ'))
  const speed=(running5||key('ShiftLeft','ShiftRight')?(fly5?27:inside5?4.46:7.65):fly5?11:inside5?2.29:3.53)/Math.max(Math.hypot(h,v),1)
  let vx=speed*(cos(yaw5)*h+sin(yaw5)*v),vz=speed*(sin(yaw5)*h-cos(yaw5)*v)
  if(E15.play||window.life14?.resting()){}else if(fly5){
   p.x=clamp(p.x+vx*dt,-175,175);p.z=clamp(p.z+vz*dt,-193,151)
   p.y=clamp(p.y+dt*speed*(key('Space','TouchUp')-key('KeyC')+(mobile?sin(pitch5)*v:0)),0,148)
  }else{
   const response=1-Math.exp(-dt*(h||v?17:30))
   strideX19+=(vx-strideX19)*response;strideZ19+=(vz-strideZ19)*response
   if(Math.abs(strideX19)<.009)strideX19=0
   if(Math.abs(strideZ19)<.009)strideZ19=0
   easeDoor19(dt,strideX19,strideZ19)
   stride4(dt,strideX19,strideZ19)
  }
 }
 slideEntry8(p.x,p.z)
 if(Math.hypot(p.x-courtX,p.z-courtZ)<6.02)courtTarget=1
 if(courtOpening<courtTarget)setCourtyard(Math.min(1,courtOpening+dt*1.4))
 updateLing42(dt);slideQF41();wind4.value=clock
 if(sunset!==targetLight){sunset+=clamp(targetLight-sunset,-dt*.49,dt*.49);weather(sunset)}
 loop5.primed24=true;window.life14?.tick(dt);camera5(dt);update13();window.life14?.after(dt)
 snow.visible=false;if(wintertime&&snow.visible){
  snow.position.set(cam.position.x,Math.max(0,cam.position.y-23),cam.position.z)
  for(let i=1;i<snowArray.length;i+=3){snowArray[i]-=dt*(1.4+.7*sin(i));if(snowArray[i]<0)snowArray[i]+=36}
  particles.attributes.position.needsUpdate=true
 }
 if(campus.visible){

  gardenWind43()
  if(!inside5||inside5===Q5&&clock%0.55<dt)reflect4(time)
 }
 frame6();frameStats25.sample(time);FCStart20.ready('campus');fcLotus20();window.life14?.nextWarm20();requestAnimationFrame(loop5)
}
function enterView7(){
 const hit=/^#view=(\d{1,3})$/.exec(location.hash)
 const stop=hit?Number(hit[1]):28
 warp5(stops5[stop]?stop:28)
}
addEventListener('hashchange',enterView7);enterView7();slideEntry8(p.x,p.z);
window.life14=(()=>{
const KEY='fc1.preview25.life.v20', by=id=>document.getElementById(id+'14')
const body=by('body'),veil=by('veil')
let locked=false,toastTimer=0,modalClose=null,seat=null,near=null,transport=null
let saved=true
const init=()=>({version:14,cash:100,pocket23:20,bag:{语文:1,数学:1,英语:1,矿泉水:1},writing:{},books:{},lockers:{},effects:{},exam:[],imports:[],minutes:15*60+10,auto:false,bells:true,days:1,basket:0,goals:0,energy:75,point:null,issued:{}})
let S=init()
try{
 // On the main site, inherit an existing campus save without writing to the previous version.
 const raw=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('fc1.preview25.life.v19')||localStorage.getItem('fc1.preview25.life.v18')||localStorage.getItem('fc1.preview25.life.v17')||localStorage.getItem('fc1.preview25.life.v16')||localStorage.getItem('fc1.preview25.life.v15')||localStorage.getItem('fc1.preview25.life.v14')||
  localStorage.getItem('fc1.life.v20')||localStorage.getItem('fc1.life.v19')||localStorage.getItem('fc1.life.v18')||localStorage.getItem('fc1.life.v17')||localStorage.getItem('fc1.life.v16')||localStorage.getItem('fc1.life.v15')||localStorage.getItem('fc1.life.v14'))
 if(raw&&raw.version===14)S={...S,...raw}
}catch{saved=false}
// Rebase the optional manual bookmark once. No change to grades, inventory, notebook keys or task flags.
function relocate22(state){
 if(state.campus22)return
 state.campus22=true
 if(!Array.isArray(state.point)||state.point.length!==5||!state.point.every(Number.isFinite))return
 const [x,y,z,a,t]=state.point,old=feet4.floor
 let h=y
 if(x>43.49&&x<46.01&&Math.abs(z+92)<1.45&&y>2.56&&y<4.6)h=linkHeight211()
 else if(x>=46&&x<=91&&z>=-100.2&&z<=-82.23)h+=Z5.base-.087
 else if(x>=-43.5&&x<=43.5&&z>=-112&&z<=-81&&y>Q5.base+Q5.H*5+.33){
  const stop=stops5[x< -41.2?127:z< -100?103:31]
  state.point=[stop.x,stop.base,stop.z,Math.atan2(stop.tx-stop.x,stop.z-stop.tz),-.045]
  return
 }else return
 try{
  feet4.floor=h
  const newY=height4(x,z)
  if(isFinite(newY)&&Math.abs(newY-h)<.44)state.point=[x,newY,z,a,t]
  else{
   const floor=clamp(Math.round((h-Z5.base)/Z5.H),0,Z5.n-1)
   state.point=[Z5.x,Z5.base+floor*Z5.H,Z5.z,0,-.045]
  }
 }finally{feet4.floor=old}
}
relocate22(S)
// A previously saved position on an empty landing may now be inside a desk.
// Keep valid bookmarks intact, and move only obstructed ones to the same floor.
function relocate23(state){
 if(state.campus23)return
 state.campus23=true
 if(!Array.isArray(state.point)||state.point.length!==5||!state.point.every(Number.isFinite))return
 const [x,y,z,a,t]=state.point,old=feet4.floor
 try{
  feet4.floor=y
  const h=height4(x,z)
  if(isFinite(h)&&Math.abs(h-y)<.24)return
  const m=study23.find(q=>Math.abs(y-q.b.base-(q.f-1)*q.b.H)<.41&&Math.abs(x-q.b.x)<q.b.mid&&z-q.b.z>1.28&&z-q.b.z<8.21)
  if(m){state.point=[m.b.x+m.u,m.b.base+(m.f-1)*m.b.H,m.b.z+.19,pi,-.06];return}
  if(y>1.05)return
  let target
  if(z>51.27&&z<61.23&&x>=-50.47&&x<=27.94)target=stops5[pinCard23+(x>9.35?4:3)]
  if(z< -92.65&&z> -95.65&&Math.abs(x+83.17)<2.28)target=stops5[pinCard23]
  if(z> -46.86&&z< -33.92&&Math.abs(x+79)<14.71&&frontFloor23(x,z)!=null)target=stops5[pinCard23+5]
  if(target)state.point=[target.x,target.base,target.z,Math.atan2(target.tx-target.x,target.z-target.tz),-.038]
 }finally{feet4.floor=old}
}
relocate23(S)
if(!Number.isSafeInteger(S.pocket23)||S.pocket23<0)S.pocket23=0
// Static dormitory references before 静姝阁 keep their old indices.
if(S.dormLayout212!==true){
 const start=dorms5.findIndex(m=>m.b===F15),i=S.profile16?.dorm
 if(Number.isInteger(i)&&i>=start){
  const n=i-start
  S.profile16.dorm=start+clamp(Math.floor(n/20)-1,0,2)*20+n%20
 }
 S.dormLayout212=true
}
const names=['语文','数学','英语','物理','化学','生物','政治','历史','地理']
const clockText=()=>String(Math.floor(S.minutes/60)).padStart(2,'0')+':'+String(Math.floor(S.minutes%60)).padStart(2,'0')
const stamp=()=> '第 '+S.days+' 天　'+clockText()
const rooms=new Map([...classrooms23,...dorms5].map(m=>[m.id13,m]))
const notify=(s,t=2350)=>{
 by('status').textContent=s;by('status').hidden=false
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>by('status').hidden=true,t)
}
function store(progress=''){
 try{localStorage.setItem(KEY,JSON.stringify({...S,duty20:S.duty20?{...S.duty20,gear:-1,home:null,wet:false}:undefined}));saved=true;if(progress)notify(progress)}
 catch{saved=false;notify('浏览器存储不可用或已满，本次修改仅在当前页面有效。',4900)}
}
const eventBus=new EventTarget()
function emit(type,id,value){
 const e={version:1,type,id,value}
 eventBus.dispatchEvent(new CustomEvent('change',{detail:e}))
 // Never forward private text, answer sheets, imports or inventory.
 if(transport&&['room','sport','posture'].includes(type)){try{transport(e)}catch{notify('同步未成功，已保留本地进度')}}
}
function node(tag,label,host=body,cls=''){
 const n=document.createElement(tag);if(cls)n.className=cls
 if(label!=null)n.textContent=label;host.appendChild(n);return n
}
function p14(t,cls=''){return node('p',t,body,cls)}
function row(){return node('div',null,body,'row')}
function button(t,fn,sub='',cls='',host=body){
 const b=node('button',null,host,cls);node('span',t,b);if(sub)node('em',sub,b)
 b.type='button';b.onclick=()=>fn();return b
}
const main=(t,fn,sub='',host=body)=>button(t,fn,sub,'primary',host)
function releaseInput(){
 strideX19=strideZ19=0;keys5.clear();release5();grip5=null;feet4.queue=0
}
function panel(title,kicker=stamp()){
 stopShop20(true)
 stopDining20(true)
 cancelLeaf20()
 closeWest20()
 untie20()
 finishDoor20()
 stopChalk20()
 finishPond20()
 menu5(false);releaseInput();by('status').hidden=true;veil.hidden=false
 by('kicker').textContent=kicker;by('title').textContent=title
 body.replaceChildren();campusUI.sync();campusUI.layout();by('dialog').scrollTop=0;modalClose=null;by('close').focus({preventScroll:true})
}
function close(){
 if(modalClose){const fn=modalClose;modalClose=null;fn();return}
 veil.hidden=true;body.replaceChildren();campusUI.sync();campusUI.layout();releaseInput()
}
function editor(title,kicker,key,limit,example,style,commit){
 const label19=key.includes('.desk.')?'放回信封':'保存到本机'
 panel(title,kicker)
 let area=node('textarea',null,body,style);area.placeholder=example;area.maxLength=limit;area.value=S.writing[key]||''
 const stat=p14('');(area.oninput=()=>stat.textContent=area.value.length+' / '+limit+'　只保存在当前浏览器')()
 main(style==='note'?label19:'写好并保存',()=>{
  let v=area.value.trim()
  if(!v)return notify('先写点内容，或点下方清除原文')
  if(style!=='note'&&v.split('\n').length>4)return notify('最多写四行')
  snd15(style==='chalk'?'chalk':'page');S.writing[key]=v;commit(v);store('已保存');close()
 })
 if(S.writing[key])button('清除原文',()=>{
  panel('确认清除这段文字？','清除后无法恢复')
  main('确认清除',()=>{delete S.writing[key];commit('');store('已清除');close()})
  button('返回',()=>editor(title,kicker,key,limit,example,style,commit))
 })
 if(!mobile)area.focus()
}
function bookCount(k,delta){S.bag[k]=(S.bag[k]||0)+delta;if(!S.bag[k])delete S.bag[k]}
function pose(x,z,y,yaw,pitch,kind,label,extra={}){
 let origin=seat?.origin||{yaw:yaw5,pitch:pitch5}
 beginPose16(kind,x,y,z,extra);seat={origin,x,z,y,yaw,kind,label,...extra};yaw5=yaw;pitch5=pitch
 releaseInput();close();emit('posture',seat.id||kind,kind);after(1)
}
function stand(instant=false){
 if(serving20.run?.meal)stopDining20(true)
 if(!seat)return
 const prev20=seat
 endTyping20()
 yaw5=seat.origin.yaw;pitch5=seat.origin.pitch;seat=null;releaseInput()
 exitPose16(prev20,instant===true);emit('posture','self','stand');after(1)
}
function view(dt){
 if(!seat){actorView16(dt);if(pool20.action)pondView20(dt);if(glide20)gliderLens20(dt);return}
 cam.position.set(seat.x,seat.y,seat.z);cam.lookAt(vec(seat.x+sin(yaw5),seat.y+Math.tan(pitch5),seat.z-cos(yaw5)));actorView16(dt)
}
function seated(m,d){
 let [x,z]=world(m,d.x+.315,d.z)
 pose(x,z,level(m)+1.212,-m.face*pi/2,-.112,'chair',deskName(d),{m,d,id:deskKey(m,d)})
}
function world(m,x,z){return m.b.world(m.x+x*m.face,(threshold19(m)+z)*m.face)}
const level=m=>m.b.base+(m.f-1)*m.b.H
const deskKey=(m,d)=>m.id13+'.desk.'+(d.i+1)
const deskName=d=>d.special?'讲桌旁 · '+(d.side<0?'哼将':'哈将'):(d.row+1)+' 排 '+(d.col+1)+' 座'
function location14(){
 const b=inside5,f=b?Math.round((feet4.floor-b.base)/b.H)+1:0
 return {b,f,m:seat?.m||here13()}
}
let audioCtx
function unlock(){
 try{if(!audioCtx&&(S.bells||S.amb15))audioCtx=new (window.AudioContext||window.webkitAudioContext)()
 if(audioCtx?.state==='suspended')audioCtx.resume().catch(()=>{})}catch{}
}
function bell(){
 if(!audioCtx||audioCtx.state!=='running'||!S.bells)return
 // Damped mechanical bell with inharmonic overtones, no recorded audio.
 for(let i=0;i<10;i++)for(let j of [1,1.62,2.39,3.313]){
  const tone=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime+i*.127
  tone.frequency.value=829*j+Math.random()*3
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.024/j,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+.64/j)
  tone.connect(g);g.connect(audioCtx.destination);tone.start(t);tone.stop(t+.7)
 }
}
let lastMinute=-1,nightTarget=0
const bells={450:'早读',480:'上课',525:'下课',535:'上课',580:'课间操',610:'上课',655:'下课',665:'上课',710:'午餐',810:'下午上课',855:'下课',865:'上课',910:'下课',920:'上课',965:'放学',1110:'晚自习',1260:'晚自习结束'}
const ease=(a,b,x)=>{const s=clamp((x-a)/(b-a),0,1);return s*s*(3-2*s)}
function setTime(t,instant=false){
 if(t>=1440){const days=Math.floor(t/1440);S.days+=days;S.pocket23+=20*days;t%=1440}
 S.minutes=t
 const h=t/60
 nightTarget=1-ease(5.1,6.6,h)+ease(18.65,19.8,h)
 targetLight=Math.max(1-ease(6.1,8,h),ease(16.05,18.18,h))
 if(instant){ambientNight13.value=nightTarget;sunset=targetLight;weather(sunset);lake4.dirty=true}
 by('time').textContent=clockText()
 $('light').textContent=h<5.6||h>=19.5?'夜晚':h>=17?'晚霞':h<11?'早晨':'午后'
}
function dayPanel(){
 panel('校园时钟',stamp())
 p14('任选一个时刻驻留，或让时间自然流动。自动模式下，现实一秒对应校园一分钟。')
 const r=row()
 for(const [n,t] of [['晨光',430],['午后',810],['晚霞',1102],['夜晚',1210]]){
  button(n,()=>{S.auto=false;setTime(t,true);store();close()},'',n===$('light').textContent?'primary':'',r)
 }
 presets15();const time=node('input');time.type='time';time.value=clockText();time.onchange=()=>{
  if(!time.value)return;let [h,m]=time.value.split(':').map(Number);S.auto=false;setTime(h*60+m,true);store();dayPanel()
 }
 button('时间流动',()=>{S.auto=!S.auto;store();dayPanel()},S.auto?'自动 · 点击暂停':'固定 · 点击开启')
 button('校园铃声',()=>{S.bells=!S.bells;unlock();if(S.bells)bell();store();dayPanel()},S.bells?'开':'关')
 if(S.bells)button('试听电铃',()=>{unlock();bell()})
 p14('07:30 早读 · 08:00 上课 · 11:50 午餐\n13:30 下午课 · 18:30 晚自习 · 21:00 下晚自习')
}
function dayTick(dt){
 if(west20)return
 if(S.auto&&!paused5()){
  S.minutes+=dt
  if(Math.floor(S.minutes)!==lastMinute){
   setTime(S.minutes);lastMinute=Math.floor(S.minutes)
   if(bells[lastMinute]){bell();notify(clockText()+'　'+bells[lastMinute])}
   if(lastMinute%10===0)store()
  }
 }
 ambientNight13.value+=clamp(nightTarget-ambientNight13.value,-dt,dt)
}

// Printed props and boards get persistent object IDs, independent of Three.js UUIDs.
const baseBoard=new WeakMap(), sharedMat=new Map(), lockers=new Map()
const unique=(id,get)=>{if(!sharedMat.has(id))sharedMat.set(id,get());return sharedMat.get(id)}
function painted(w,h,draw,alpha=false){
 const sheet=document.createElement('canvas')
 const live=(w===748||w===640||w===1620||w===768&&h===426||w===512&&h===512)
 const scale=live?1:Math.max(w,h)>400&&FCStart20.safe?.25:Math.max(w,h)>=192?.5:1
 sheet.width=Math.round(w*scale);sheet.height=Math.round(h*scale)
 const ctx=sheet.getContext('2d')
 if(!ctx)throw Error('绘图内存不足')
 ctx.scale(sheet.width/w,sheet.height/h);draw(ctx,w,h)
 const t=new T.CanvasTexture(sheet);t.anisotropy=1
 if((sheet.width&(sheet.width-1))||(sheet.height&(sheet.height-1))){t.generateMipmaps=false;t.minFilter=T.LinearFilter}
 return new T.MeshBasicMaterial({map:t,transparent:alpha,side:T.DoubleSide,alphaTest:.02})
}
function replaceTexture(q,mat){
 if(!baseBoard.has(q))baseBoard.set(q,q.material)
 if(q.material!==baseBoard.get(q)){q.material.map?.dispose();q.material.dispose()}
 q.material=mat||baseBoard.get(q);markPaper20(q)
}
function lines14(a,text,W,H,sz,font,color,rand){
 if(rand&&W===1092){while(sz>22&&text.split('\n').reduce((n,l)=>n+Math.max(1,Math.ceil(Array.from(l).length/Math.floor(W/sz))),0)*sz*1.45>H)sz--}
 const rows=text.split('\n').flatMap(s=>{
  let ret=[],line=''
  for(let c of s){if([...line].length>=Math.floor(W/sz)){ret.push(line);line=''}line+=c}
  return [...ret,line]
 })
 const height=Math.min(sz,H/(1.45*rows.length))
 a.textAlign='center';a.textBaseline='middle';a.font='600 '+height+'px '+font
 rows.forEach((s,j)=>{
  const y=(j-(rows.length-1)/2)*height*1.35
  if(!rand){a.fillStyle=color;a.fillText(s,0,y,W);return}
  let x=-a.measureText(s).width*.5
  for(const word of s){
   const width=a.measureText(word).width;a.save();a.translate(x+width*.5,y+(rand()-.5)*height*.07);a.rotate((rand()-.5)*.09)
   a.fillStyle=color;a.globalAlpha=.85+.15*rand();a.fillText(word,0,0);a.globalAlpha=.19;a.fillText(word,1,-1);a.restore();x+=width
  }
 })
}
const kai='"Kaiti SC","STKaiti","KaiTi","Songti SC","FangSong",serif'
function chalk14(text){
 return painted(2048,512,(a,w,h)=>{
  let r=seeded4(111)
  const g=a.createLinearGradient(0,0,w,h);g.addColorStop(0,'#284b44');g.addColorStop(.38,'#36594d');g.addColorStop(1,'#1b3f37')
  a.fillStyle=g;a.fillRect(0,0,w,h)
  for(let i=0;i<500;i++){
   let x=r()*w,y=r()*h
   a.strokeStyle='#d6dccc08';a.lineWidth=r()*35;a.beginPath();a.moveTo(x,y);a.lineTo(x+250*r(),y+r()*24);a.stroke()
  }
  a.save();a.translate(w/2,h/2);lines14(a,text,1810,460,118,kai,'#ffffff',r);a.restore()
  for(let i=0;i<71000;i++){a.fillStyle=i%3?'#25423a4e':'#ffffff17';a.fillRect(r()*w,r()*h,1.8,1.6)}
  grain5(a,w,h,r,18)
 })
}
function writeBoard(q,key,label){
 if(av20?.m?.id13===key)stopProject20()
 const room20=rooms.get(key)
 if(room20?.kind==='class')return personalBoard20(room20)
 editor(label,'白粉笔　 /　最多四行',key,90,'在这里留下你的板书','chalk',s=>{inkRehearsal20(q,null,!s,()=>replaceTexture(q,s?chalk14(s):null))})
}
function marker14(){
 const art=unique('env',()=>painted(512,320,(a,w,h)=>{
  a.fillStyle='#e2ce9e';a.fillRect(0,0,w,h);a.fillStyle='#f4dfb7';a.fillRect(4,4,w-8,h-8)
  a.fillStyle='#bf9a66';a.beginPath();a.moveTo(0,0);a.lineTo(256,215);a.lineTo(512,0);a.fill()
  a.fillStyle='#ffebc2';a.beginPath();a.moveTo(0,0);a.lineTo(256,202);a.lineTo(512,0);a.fill()
  ink5(a,'写 给 二 十 年 后 的 自 己',256,59,25,'#846039',435,kai,600)
  for(const r of [38,32,29]){a.fillStyle=r===32?'#f6c782':'#af3f2d';a.beginPath();a.arc(256,198,r,0,tau);a.fill()}
  ink5(a,'信',256,198,28,'#ffe8bc',50,kai,600);grain5(a,w,h,seeded4(267),16)
 }))
 const sheet=unique('exam',()=>painted(512,1024,(a,w,h)=>{
  a.fillStyle='#f6f1e2';a.fillRect(0,0,w,h);ink5(a,'凤城一中   模拟试卷',w/2,60,36,'#363735')
  ink5(a,'姓名 __________    班级 __________    分数 ______',w/2,121,17,'#47494a')
  a.fillStyle='#676861';for(let i=0;i<10;i++){a.fillRect(39,175+i*83,423,2)
   ink5(a,(i+1)+'．       [ A ]       [ B ]       [ C ]       [ D ]',212,216+i*83,17,'#424448')}
 }))
 for(const m of classrooms23){
  m.model.traverse(o=>{if(o.material?.name==='粉笔 · 函数图象')m.front14=o})
  stackBooks20(m)
  const pack=group5(m.model)
  const papers=m.papers14=group5(m.model)
  const pane=m.pane13
  for(const t of m.panes19||[]){
   const handle=t.handle=new T.Mesh(unitBox,unique('rail',()=>new T.MeshBasicMaterial({color:0xf0efea})))
   handle.scale.set(.04,1.86,.048);handle.position.set(t.x,1.844,m.d-.186);m.frame13.add(handle)
  }
  for(const d of m.seats13){
   const env=face5(pack,d.x+.137,.838,d.z-d.side*.119,.169,.104,art,pi/2,-pi/2);env.name=deskKey(m,d)
   d.seal=new T.Mesh(waxMesh20,wax20())
   d.seal.rotation.set(-pi/2,pi/2,0,'YXZ')
   d.seal.position.set(d.x+.149,.839,d.z-d.side*.119);pack.add(d.seal)
   markPaper20(d.seal)
   d.seal.visible=!!S.writing[env.name]
   env.visible=d.seal.visible||d.i%11===3||!!S.post20?.[env.name]
   d.envelope20=env
   if(S.post20?.[env.name])postmarkDesk20(m,d)
   face5(papers,d.x-.006,.858,d.z-d.side*.071,.203,.208,sheet,pi/2,-pi/2)
   applyBook(m,d)
  }
  printPaper(m,S.issued[m.id13])
  sync13(pack);sync13(papers)
  setupRoom20(m)
 }
 for(const b of [Q5,Z5])for(const s of wings5){
  let k=b.id+'.hall.'+s;if(S.writing[k])replaceTexture(b.boards14[s],chalk14(S.writing[k]))
 }
 for(const m of rooms.values()){
  if(S.effects[m.id13])Object.assign(m.effects13,S.effects[m.id13])
  apply13(m);updatePane(m)
 }
 for(const m of dorms5)furnish(m)
 A5.levels[1].traverse(o=>{if(o.name==='主席台主屏')stage14=o})
 if(S.writing.pledge)pledge(S.writing.pledge)
 wish(S.writing.wish)
}
function updatePane(m){
 syncFittings20(m)
 for(let t of m.panes19||[])if(t.handle){
  if(t.sash20){shiftSash20(m,t,m.effects13.vent?1:0);continue}
  t.handle.position.x=t.x+(m.effects13.vent?t.side*t.w*.25:0);sync13(t.handle)
 }
}
function applyBook(m,d){
 const book=S.books[deskKey(m,d)]
 if(d.book){m.model.remove(d.book);d.book=null}
 if(!book)return
 const t=d.stack20?.position,spot=t||{x:d.x-.036,y:.802,z:d.z+d.side*.148}
 let g=d.book=group5(m.model,spot.x,spot.y+.024,spot.z,d.stack20?d.stack20.rotation.y-pi/2:0)
 const shell=new T.Mesh(unitBox,unique('pages',()=>new T.MeshBasicMaterial({color:0xe8debe})))
 shell.scale.set(.266,.034,.199);g.add(shell)
 for(let j of [-1,1])face5(g,0,.0188*j,0,.205,.271,materialBook20(book),pi/2,-pi/2)
 g.traverse(markPaper20)
 sync13(g)
}
function furnish(m){
 const solid=unique('cupboard',()=>new T.MeshBasicMaterial({vertexColors:T.VertexColors,color:0xbbb9ad}))
 const shell=prefab5('cabinet14'+m.b.id,g=>{
  for(const s of wings5){
   let x=s*(m.w/2-.501)
   box(x+s*.365,1.086,.568,.05,2.133,.838,0x968e80)
   for(const z of [.154,.574,.982])box(x+s*.17,1.086,z,.411,2.12,.023,0xd9d6c9)
   for(let y of [.098,1.091,2.098])box(x+s*.17,y,.568,.415,.036,.842,0xd8d4cd)
  }
 })
 shell.traverse(o=>{if(o.material===vcol5)o.material=solid});m.model.add(shell);sync13(shell)
 for(const s of wings5)for(let j=0;j<2;j++)for(let k=0;k<2;k++){
   const y=.589+.997*k,z=.371+.407*j,n=1+j+k*2+(s<0?4:0),key=m.id13+'.locker.'+n
   const x=s*(m.w/2-.558)
   const door=group5(m.model,x,y,z-.194)
   const panel=prefab5('lock14'+n,g=>{
    box(0,0,.194,.036,.978,.391,0xf3f1e6);box(-s*.022,0,.194,.01,.917,.352,0xfbfaef)
    for(let i=0;i<4;i++)box(-s*.029,.303-.017*i,.194,.01,.007,.154,0x87918b)
    box(-s*.045,.054,.307,.035,.094,.024,0x717469);box(-s*.045,-.031,.307,.026,.033,.029,0x524d44)
    text5(g,String(n),-s*.031,.39,.082,.067,.071,'#a23528','#e7e5db',-s*pi/2)
   })
   panel.traverse(o=>{if(o.material===vcol5)o.material=solid});door.add(panel)
   const item=new T.Mesh(unitBox,unique('inside',()=>new T.MeshBasicMaterial({color:0x354d63})))
   item.position.set(x+s*.21,y-.38,z);item.scale.set(.256,.183,.28);m.model.add(item);sync13(item)
   lockers.set(key,{door,item,m,s,n});syncLocker(key)
 }
}
function syncLocker(key){
 const {door,item,s}=lockers.get(key),data=S.lockers[key]
 door.rotation.y=data?.open?-s*1.48:0;item.visible=!!data?.item;sync13(door)
}
let stage14,prayer14
function pledge(str){
 if(!stage14)return
 replaceTexture(stage14,str?painted(2048,512,(a,w,h)=>{
  let g=a.createLinearGradient(0,0,0,h);g.addColorStop(0,'#801728');g.addColorStop(.53,'#ba2925');g.addColorStop(1,'#791921')
  a.fillStyle=g;a.fillRect(0,0,w,h);a.strokeStyle='#ebc27f';a.lineWidth=5;a.strokeRect(19,19,w-38,h-38)
  ink5(a,'凤 城 一 中    /    百 日 誓 师',1024,96,55,'#ffe3a7',1640,kai)
  a.save();a.translate(1024,296);lines14(a,str,1790,293,124,kai,'#fff4ce');a.restore()
 }):null)
}
function wish(str){
 if(!prayer14)buildBells20()
 replaceTexture(prayer14,painted(512,1024,(a,w,h)=>{
  drawTablet20(a,w,h,str)
 }))
}

// First field is the prompt, followed by the answer and three distractors.
// Option positions are permuted on each new paper.
const pool=Object.fromEntries(names.map(n=>[n,[]]))
function addQ(subject,q,a,b,c,d,why=''){
 const options=[a,b,c,d].map(String)
 if(!q||new Set(options).size!==4)throw Error('选项重复 '+q)
 pool[subject].push({subject,q,options,answer:0,why})
}
function groupQ(s,text){for(const line of text.trim().split('\n'))addQ(s,...line.trim().split('|'))}
groupQ('语文',`
“锲而不舍”中“锲”的读音是|qiè|qì|qī|qiē
“戛然而止”中“戛”读作|jiá|gá|jiā|gè
“参差不齐”的“参差”读作|cēn cī|cān chā|shēn cī|cēn chā
哪一项没有错别字？|再接再厉|迫不急待|一愁莫展|走头无路
哪一项书写正确？|融会贯通|默守成规|名列前矛|谈笑风声
“同窗三载”中“载”的意思是|年|车|记载|装载
“白发三千丈”主要运用了什么修辞？|夸张|借代|反问|反复
“月亮悄悄爬上树梢”主要运用了什么修辞？|拟人|排比|双关|设问
“难道这件事不值得纪念吗？”属于|反问|设问|陈述|祈使
“以小人之心，度君子之腹”中的“度”读作|duó|dù|dǔ|duō
“学而时习之”的“之”指|学过的内容|同学|老师|时间
“吾日三省吾身”的“日”作什么解释？|每天|太阳|白天|过去
下列与《史记》相关的作者是|司马迁|司马光|班固|欧阳修
下列哪一部是编年体通史？|资治通鉴|史记|汉书|三国志
下列哪首诗出自杜甫？|登高|将进酒|锦瑟|山居秋暝
“山重水复疑无路”的下一句是|柳暗花明又一村|轻舟已过万重山|江入大荒流|千树万树梨花开
哪一项属于词牌名？|念奴娇|岳阳楼记|劝学|师说
下面哪个成语多用于自谦？|抛砖引玉|出类拔萃|德高望重|高屋建瓴
“既然决定了，就坚持下去”是何种复句？|因果|并列|转折|选择
哪一项是动宾短语？|翻开书本|校园生活|书声琅琅|认真复习`)
groupQ('英语',`
By the time we arrived, the class ___ already begun.|had|has|will have|is
I have lived here ___ 2020.|since|for|in|during
Neither of the two keys ___ the door.|fits|fitting|fit to|have fitted
If I ___ you, I would try once more.|were|am|will be|have been
The desk ___ I bought yesterday is made of wood.|which|who|where|whose
The girl ___ bag is blue is my classmate.|whose|that|whom|which
The students look forward to ___ the museum.|visiting|visit|visited|have visited
This story is worth ___.|reading|to read|read|being read by
She speaks English more ___ than I do.|fluently|fluent|fluency|fluencies
It was ___ interesting class that nobody wanted to leave.|such an|so an|such a|so much
Hardly had he sat down ___ the bell rang.|when|than|then|as if
Not until noon ___ the result.|did we learn|we learned|we did learn|had learned we
The news ___ our team won made us proud.|that|what|whose|whether or not
The books must ___ before Friday.|be returned|returning|returned|be return
He apologized ___ being late.|for|to|at|of
___ the rain, they finished the game.|Despite|Although|Because|Even though
There is little water left, ___?|is there|isn’t there|is it|does it
Please let me know as soon as he ___.|arrives|will arrive|arrive|arriving
Choose the closest meaning of “reliable”.|dependable|impatient|unusual|careless
Choose the opposite of “ancient”.|modern|historic|remote|former`)
groupQ('数学',`
函数 y = x² 的定义域是哪一个集合？|实数集|正实数集|负实数集|整数集
sin 30° 的值为|1/2|1|0|√3/2
cos 60° 的值为|1/2|0|1|√2/2
log₂ 32 的值是|5|4|16|6
复数 i 的平方为|−1|1|i|−i
函数 y = 1/x 在其定义域上属于|奇函数|偶函数|既奇又偶|非奇非偶
一枚均匀硬币投掷两次，恰有一次正面的概率为|1/2|1/4|3/4|1
从 5 人中选两人，不分顺序，共多少种选法？|10|20|15|25
向量 (2,3) 与 (3,−2) 的数量积为|0|6|−1|12
半径为 3 的球的体积为|36π|27π|12π|9π
函数 f(x) = x³ 的导函数为|3x²|x²|3x|x⁴/4
直线 y = −2x + 3 的斜率为|−2|2|3|−3`)
groupQ('物理',`
理想自由落体运动忽略什么力？|空气阻力|重力|万有引力|地球引力
物体所受合外力为零时，保持不变的物理量是|速度矢量|位置|位移|路程
匀速圆周运动中保持不变的是|速率|速度方向|向心加速度方向|合力方向
力与位移垂直时，这个力所做的功为|零|正值|负值|最大正功
电场强度的国际单位可写为|N/C|J/s|C/s|W/A
下列哪个量是标量？|动能|加速度|动量|位移
速度变为原来的 3 倍，质量不变，动能变为原来的几倍？|9|3|6|1
同种均匀导线长度加倍、面积不变，电阻如何变化？|变为两倍|不变|变为一半|变为四倍
折射时，光由空气斜射入水中，折射角与入射角相比|更小|更大|相等|必为零
波速不变，频率增大为两倍，波长变为|原来的一半|两倍|四倍|不变
改变动量的物理量等于合外力的什么量？|冲量|功|功率|力矩
在真空中传播速度相同的是|红光和紫光|声波和光波|声波和水波|声波和微波`)
groupQ('化学',`
元素种类由原子核内什么数目决定？|质子数|中子数|核子总数|最外层电子数
同位素的共同点是什么？|质子数相同|中子数相同|质量数相同|相对原子质量相同
下列属于非电解质的是|乙醇|氯化钠|氢氧化钠|硫酸
下列属于离子化合物的是|NaCl|CO₂|H₂O|CH₄
氧化反应中元素的化合价怎样变化？|升高|降低|不变|一定变为零
水分子的空间构型是|V 形|直线形|正四面体|平面三角形
甲烷分子的空间构型为|正四面体|V 形|直线形|平面正方形
常温下，中性水溶液的 pH 约为|7|1|10|14
下列物质中属于单质的是|O₂|NaCl|H₂O|空气
碳酸钙中碳元素的化合价是|+4|+2|−4|0
下列哪个是物质的量的单位？|mol|g|L|K
氧原子的原子序数是|8|6|16|12
与钠位于同一主族的是|钾|镁|铝|氯
金刚石与石墨互为|同素异形体|同位素|同分异构体|同系物
下列属于混合物的是|空气|纯水|干冰|氧气
标准状况下，1 mol 理想气体体积约为|22.4 L|1 L|11.2 L|44.8 L
催化剂对平衡常数的影响是|不改变|增大|减小|变为零
下列物质能形成分子间氢键的是|水|氦气|甲烷|氢气
下列哪种离子使溶液呈蓝色？|水合铜离子|钠离子|钾离子|钙离子
1 mol 水分子含多少 mol 氢原子？|2|1|3|4`)
groupQ('生物',`
细胞膜的基本骨架是|磷脂双分子层|肽链|纤维素|核酸
真核细胞有氧呼吸的主要场所是|线粒体|高尔基体|液泡|核仁
植物光合作用的主要细胞器是|叶绿体|线粒体|中心体|核糖体
细胞中合成蛋白质的场所是|核糖体|溶酶体|中心体|液泡
DNA 中与腺嘌呤配对的碱基是|胸腺嘧啶|尿嘧啶|胞嘧啶|鸟嘌呤
蛋白质的基本组成单位是|氨基酸|葡萄糖|核苷酸|脂肪酸
DNA 的基本组成单位是|脱氧核苷酸|核糖核苷酸|氨基酸|多糖
下列属于植物多糖的是|纤维素|乳糖|麦芽糖|蔗糖
有丝分裂时染色体形态最易观察的时期是|中期|前期|后期|末期
生态系统中能量流动的特点是|单向流动、逐级递减|循环往复|逐级递增|双向流动
食物链的起点通常是|生产者|初级消费者|次级消费者|分解者
自然选择直接作用于个体的|表型|基因库|染色体数目|物种总数
减数第一次分裂后期主要发生|同源染色体分离|DNA 复制|细胞核消失|姐妹染色单体分离
孟德尔研究遗传规律使用的经典植物是|豌豆|水稻|小麦|向日葵
光合作用释放的氧气来自|水|二氧化碳|葡萄糖|叶绿素
细胞内主要的直接能源物质是|ATP|淀粉|糖原|脂肪
在一个池塘中所有同种鲫鱼构成一个|种群|群落|生态系统|生物圈
植物根尖吸收水分的主要区域是|成熟区|分生区|根冠|伸长区
哺乳动物成熟红细胞运输氧气主要依靠|血红蛋白|抗体|胰岛素|胶原蛋白
人体内环境的主要成分包括血浆、淋巴和|组织液|消化液|尿液|细胞内液`)
groupQ('政治',`
商品的两种基本属性是|使用价值与价值|价格与利润|供给与需求|成本与价格
在马克思主义政治经济学中，商品价值量由什么决定？|社会必要劳动时间|个别劳动时间|购买者人数|商店面积
货币为商品标价时执行什么职能？|价值尺度|支付手段|贮藏手段|流通手段
其他条件不变，商品需求上升通常使均衡价格|上升|下降|归零|必然不变
其他条件不变，商品供给增加通常使均衡价格|下降|上升|翻倍|无限大
生产中自然资源有限体现了资源的|稀缺性|无限性|排他性必然消失|不可替代性
财政支出用于建设公共图书馆主要体现|提供公共服务|追求企业收益|限制阅读|降低劳动生产率
按劳分配以什么为尺度？|劳动的数量和质量|个人年龄|家庭人口|存款多少
哲学中，物质的唯一特性是|客观实在性|静止性|可见性|不可分性
辩证唯物主义认为，实践是认识的|来源|唯一形式|终点|主观假设
实践是检验认识真理性的什么？|唯一标准|次要条件|外在形式|主观依据
“因地制宜”体现了哪一方法？|具体问题具体分析|一切照搬|只看局部|否定差异
“水滴石穿”体现了哪一哲学道理？|量变是质变的必要准备|量变必然立刻导致质变|静止是绝对的|事物彼此孤立
“牵牛要牵牛鼻子”强调应抓住|主要矛盾|所有次要矛盾|一切偶然因素|表面现象
“金无足赤，人无完人”启示我们|全面地看问题|只看到缺点|只看到优点|忽视矛盾
矛盾的两个基本属性是|同一性与斗争性|偶然与必然|现象与本质|原因与结果
“纸上得来终觉浅”启示我们重视|实践|空想|教条|主观推测
唯物辩证法认为发展的实质是|新事物产生、旧事物灭亡|简单重复|位置移动|数量减少
继承传统文化应坚持|取其精华、去其糟粕|全部否定|照单全收|拒绝创新
“和而不同”启示我们对待文化差异要|尊重多样性|排斥多样性|消除所有差异|停止交流`)
groupQ('历史',`
中国历史上第一个统一的多民族封建国家是|秦朝|西周|东汉|唐朝
秦朝在地方推行的主要行政制度是|郡县制|行省制|分封制|世卿世禄制
派张骞出使西域的皇帝是|汉武帝|汉文帝|秦始皇|唐太宗
“贞观之治”对应哪位君主？|唐太宗|汉高祖|唐玄宗|宋太祖
科举制度开始形成于|隋朝|汉朝|宋朝|元朝
行省制度在全国大规模推行于|元朝|秦朝|西汉|隋朝
明代郑和下西洋的船队首次出发于哪一世纪？|15 世纪|13 世纪|16 世纪|18 世纪
鸦片战争开始于哪一年？|1840 年|1856 年|1894 年|1911 年
甲午中日战争爆发于|1894 年|1842 年|1900 年|1919 年
辛亥革命爆发于|1911 年|1898 年|1921 年|1937 年
五四运动爆发于|1919 年|1911 年|1927 年|1949 年
中国共产党第一次全国代表大会开幕地点是|上海|北京|广州|武汉
中华人民共和国成立于哪一年？|1949 年|1945 年|1956 年|1978 年
中国恢复在联合国的合法席位是在|1971 年|1949 年|1964 年|1979 年
文艺复兴首先兴起于|意大利|英国|德国|俄国
第一次工业革命最早开始于|英国|美国|法国|日本
美国《独立宣言》发表于|1776 年|1789 年|1689 年|1861 年
法国大革命开始于|1789 年|1640 年|1815 年|1871 年
第一次世界大战结束于|1918 年|1914 年|1929 年|1939 年
联合国成立于|1945 年|1919 年|1949 年|1955 年`)
groupQ('地理',`
地球自转方向是|自西向东|自东向西|自南向北|自北向南
昼夜交替主要由什么造成？|地球自转|地球公转|月球公转|太阳活动
春分日太阳直射哪条纬线？|赤道|北回归线|南回归线|北极圈
北半球夏至日太阳直射|北回归线|赤道|南回归线|北极圈
东经 120° 与东经 90° 的地方时相差|2 小时|1 小时|3 小时|4 小时
地球上纬线长度最大的是|赤道|北纬 30°|南纬 45°|北极圈
同一幅等高线图中，等高线越密说明|坡度越陡|坡度越缓|海拔一定越高|地势一定越低
比例尺 1∶100000 的地图上 1 厘米代表实地|1 千米|10 千米|100 米|100 千米
地中海气候夏季的特点是|炎热干燥|高温多雨|温和多雨|寒冷干燥
温带海洋性气候的典型特征是|全年温和湿润|夏雨冬干|全年酷热|终年严寒
北半球水平运动的空气受地转偏向力作用向哪偏？|右|左|上|下
水循环中，海洋水汽进入陆地主要依靠|水汽输送|下渗|地下径流|地表径流
三角洲主要是何种作用形成的？|流水堆积|冰川侵蚀|风力侵蚀|岩浆活动
沙丘主要由哪种外力作用形成？|风力堆积|流水侵蚀|冰川侵蚀|地壳抬升
花岗岩属于|岩浆岩|沉积岩|变质岩|化石
长江最终注入|东海|黄海|渤海|南海
黄河中游流经的典型高原是|黄土高原|青藏高原|云贵高原|内蒙古高原
中国东北平原主要位于哪种气候区？|温带季风气候区|地中海气候区|热带雨林气候区|热带沙漠气候区
我国西北内陆降水少的主要原因是|深居内陆、海洋水汽难以到达|纬度太低|距海近|河湖密集
我国人口地理分界线通常指|黑河—腾冲线|秦岭—淮河线|长城|南北回归线`)
for(let i=1;i<=12;i++){
 const a=i+1,b=2*i+1
 addQ('数学','等差数列首项为 '+i+'，公差为 '+a+'，第 6 项为多少？',i+5*a,i+4*a,i+6*a,i+3*a,'第 n 项为首项加上 (n−1) 倍公差。')
 addQ('数学','函数 f(x) = x² − '+(2*a)+'x + '+b+' 的对称轴是？','x = '+a,'x = '+2*a,'x = −'+a,'x = '+(a+1),'对称轴为 x = −b/(2a)。')
 addQ('物理','质量为 '+a+' kg 的物体受到 '+(a*b)+' N 的合外力，加速度大小是多少 m/s²？',b,b+1,b-1,b+2,'由牛顿第二定律 a = F/m。')
 addQ('物理','电阻为 '+a+' Ω 的导体两端电压为 '+(a*i)+' V，电流是多少 A？',i,i+1,i+3,i+5,'由欧姆定律 I = U/R。')
}

const subjects=m=>names.slice(0,3).concat(m.sub==='历政地'?names.slice(6):names.slice(3,6))
const countQ=()=>Object.values(pool).reduce((sum,a)=>sum+a.length,0)
function shuffled(a){
 let b=a.slice()
 for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
 return b
}
function validate14(arr){
 if(!Array.isArray(arr)||!arr.length||arr.length>500)throw Error('请导入含 1 至 500 道题的 JSON 数组')
 return arr.map((v,i)=>{
  const subject=v?.subject,q=v?.q||v?.question,options=v?.options
  const answer=typeof v?.answer==='string'?'ABCD'.indexOf(v.answer.toUpperCase()):v?.answer
  if(!names.includes(subject)||typeof q!=='string'||!q.trim()||q.length>480||!Array.isArray(options)||options.length!==4||options.some(x=>typeof x!=='string'||!x.trim()||x.length>160)||new Set(options).size!==4||!Number.isInteger(answer)||answer<0||answer>3)throw Error('第 '+(i+1)+' 题的科目、题干、四个选项或答案格式有误')
  return {q,subject,options,answer,why:typeof v.why==='string'?v.why.slice(0,360):''}
 })
}
function importPanel(next){
 panel('导入题库','本地文件　 /　JSON')
 p14('选择文件或粘贴 JSON 数组。答案用 A 至 D，科目用九科中文名称。导入后替换上次导入的题目，保留内置题。')
 let f=node('input');f.type='file';f.accept='.json,application/json'
 let a=node('textarea');a.placeholder='[{"subject":"数学","q":"3² 等于多少？","options":["3","6","9","12"],"answer":"C","why":"3 × 3 = 9"}]'
 f.onchange=async()=>{try{const item=f.files[0];if(!item)return;if(item.size>1200000)throw Error('文件需小于 1.2 MB');a.value=await item.text()}catch(e){notify(e.message)}}
 main('校验并导入',()=>{
  try{let items=validate14(JSON.parse(a.value));S.imports=items;next();store('已导入 '+items.length+' 题')}
  catch(e){notify(e instanceof SyntaxError?'JSON 格式有误':e.message)}
 })
 button('返回',next)
}
function generate(m,subject,custom=false){
 let allowed=subjects(m)
 if(subject&&!allowed.includes(subject))throw Error('科目不属于本班')
 const ids=subject?[subject]:allowed
 const sheet=ids.flatMap(k=>shuffled([...(custom?[]:pool[k]),...S.imports.filter(q=>q.subject===k)]).slice(0,subject?10:2))
 return shuffled(sheet).map(q=>{
  const order=shuffled([0,1,2,3])
  return {...q,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer)}
 })
}
// 全国Ⅱ卷数学。保留原始数学条件，重排题干和选项，填空转为四选一。
// https://kmath.cn/math/papername.aspx?paperid=2557
// https://www.cnblogs.com/wanghai0666/p/20610727
function exam211(){
 return [
  ['计算复数 (1−3i)²。',['−8+6i','−8−6i','8+6i','8−6i'],1,'展开后为 1−6i+9i²，代入 i²=−1。'],
  ['在 0、1、3、6、9 中，哪些数满足 √x=x？',['0 和 1','3 和 6','0、1 和 9','0、3 和 9'],0,'x≥0。平方后 x(x−1)=0，两个根均满足原式。'],
  ['向量 a、b 的和长为 1，差长为 √3。求 a·b。',['1/2','1/3','−1/3','−1/2'],3,'两式平方再相减，4a·b=1−3。'],
  ['双曲线 x²/a²−y²/b²=1（a,b>0）经过 (1,0) 和 (√7/2,3)，求其渐近线。',['y=±3√2x','y=±2√3x','y=±(√3/6)x','y=±(√2/6)x'],1,'代入两点得 a²=1、b²=12，所以渐近线斜率为 ±2√3。'],
  ['棱台高 √3。两个底面都是有 60° 角的菱形，边长分别为 2、3。体积是多少？',['19/12','19/6','19/4','19/2'],3,'底面积为边长平方乘 sin 60°。体积为 √3/3 × (4+6+9) × √3/2。'],
  ['八人平分到 A、B 两组。甲和乙要搭档，丙和丁要分开，有几种安排？',['10','12','16','24'],2,'甲乙选组有 2 种。丙丁选一人加入，另从剩下四人选一人，得 2×2×4=16。'],
  ['α 在第二象限，3 sin(2α) cos α=8 sin α cos(2α)。求 (1+sin α)/(2−cos α)。',['3/4','3/5','1/2','5/12'],2,'消去 sin α，得 cos²α=4/5。取 cos α=−2/√5，sin α=1/√5。'],
  ['偶函数 f 满足 f(x)+f(x−2)=0，在 [3/2,3] 上 f(x)=x²+ax+b。求 (a,b)。',['(−2,−3)','(−2,3)','(−4,−3)','(−4,3)'],3,'由对称性 f(2+t)=f(2−t)，所以 a=−4。又 f(1)=−f(−1)=0，故 f(3)=0，得 b=3。'],
  ['填空改选 · 等差数列的首项是 −1，第四项是 5，前六项之和为多少？',['18','21','24','30'],2,'公差 (5+1)/3=2，第六项为 9，首尾配对得到 (−1+9)×3=24。'],
  ['填空改选 · 使 2^x + 2^(2−x)−m 有两个不同零点的 m 满足什么条件？',['m>4','m≥4','0<m<4','m>2'],0,'令 t=2^x>0，t+4/t 在 t=2 处取得最小值 4，两侧分别严格递减、递增。']
 ].map(([q,options,answer,why])=>({q,subject:'数学',options,answer,why}))
}
function admission211(first){
 const root=$('arrival211'),open=$('open211'),paper=$('paper211'),enter=$('enter211'),name=$('name24')
 if(location.hash.startsWith('#view=')){campus211.letter=false;return}
 const quick=matchMedia('(prefers-reduced-motion: reduce)').matches
 const rest=Array.from(document.body.children).filter(x=>x!==root&&x.id!=='load'&&!x.inert&&x.tagName!=='SCRIPT')
 rest.forEach(x=>x.inert=true)
 root.hidden=false
 name.value=(!first&&A16.style.name!=='一中校友')?A16.style.name:''
 name.onfocus=()=>{root.classList.add('writing24');kbd24()}
 name.onblur=()=>{root.classList.remove('writing24');kbd24()}
 name.onkeydown=e=>{
  if(e.isComposing||e.keyCode===229)return
  if(e.key==='Enter'||e.key==='Escape'){e.preventDefault();name.blur();enter.focus({preventScroll:true})}
 }
 open.focus({preventScroll:true})
 open.onclick=()=>{
  if(open.disabled)return
  open.disabled=true;root.classList.add('opening24')
  setTimeout(()=>{
   open.hidden=true;paper.hidden=false;paper.focus({preventScroll:true})
  },quick?0:890)
 }
 enter.onclick=()=>{
  if(enter.disabled||paper.hidden)return
  const chosen=name.value.trim().slice(0,14)
  name.blur();enter.disabled=true;root.classList.add('leaving')
  if(chosen&&chosen!==A16.style.name){
   A16.style.name=chosen
   if(!first){S.profile16.name=chosen;store()}
  }
  setTimeout(()=>{
   root.hidden=true;campus211.letter=false;releaseInput()
   rest.forEach(x=>x.inert=false)
   if(first)editor16(true)
  },quick?0:615)
 }
}
let phone211=null
function call211(d){
 if(!d||dist(d.x,d.z)>2.72||seat||sports.kind||withTray20()||withBasket20())return notify('请空手走近电话机')
 if(duty20().gear!==-1)return notify('请先把值日工具放回去')
 panel('写给家人的话',d.place+'东侧　/　亲情电话')
 veil.classList.add('call211')
 const box=node('textarea',null,body,'note')
 box.maxLength=350;box.placeholder='喂，妈，是我。今天学校里……'
 box.setAttribute('aria-label','写给家人的话')
 p14('只在本次模拟通话中显示，挂断后清除。')
 const r=row(),say=main('对着听筒说',()=>{
  if(!box.value.trim()){box.focus();return}
  box.blur();box.readOnly=true
  say.disabled=true;say.children[0].textContent='通话中…'
  phone211.talk=clock+clamp(box.value.length*.28,2.4,22)
  by('title').textContent='家里接起了电话'
 },'',r)
 button('挂断',close,'','',r)
 const grip=d.cradle.clone();grip.name='听筒 · 手持'
 scene.add(grip);d.cradle.visible=false
 phone211={d,grip,start:clock,talk:0}
 p.set(d.x+.937,.028,d.z-.218);feet4.floor=p.y
 A16.last.copy(p);strideX19=strideZ19=0
 A16.yaw=yaw5=-pi*.5;pitch5=-.11;play16('打电话',0)
 modalClose=()=>{hang211();close()}
}
function hang211(){
 if(!phone211)return
 const {d,grip}=phone211
 scene.remove(grip);d.cradle.visible=true
 cord211(d,vec(d.x+.22,1.36,d.z+.154))
 phone211=null;A16.action='';modalClose=null;veil.classList.remove('call211')
}
function receiver211(g){
 const {d,start,grip,talk}=phone211,r=g.rig16,t=clock-start
 const u=ease16(t/.31),k=ease16((t-.24)/.68)
 r.head.rotation.z-=.114*k
 r.head.rotation.y-=.11*k
 if(talk>clock)r.head.rotation.x+=.042*sin(6*t)
 g.updateMatrixWorld(true)
 const home=vec(d.x+.261,1.456,d.z+.154)
 const ear=r.head.localToWorld(vec(.167,.066,-.051))
 const hand=home.clone().lerp(ear,k);hand.y+=.071*sin(pi*k)
 grip.position.copy(hand);grip.quaternion.copy(g.quaternion)
 grip.rotateX(.398*k);grip.rotateZ(-.094*k)
 const target=g.worldToLocal(hand.clone())
 reach20(g,1,target,u)
 cord211(d,grip.localToWorld(vec(-.027,-.116,0)))
}
function drinks211(){
 panel('汽水窗口','学生食堂　/　饭卡 ¥ '+S.cash)
 if(S.cash<5)button('饭卡充值',()=>meal23())
 for(let [name,cost,gain] of [['橘子味汽水',3,9],['苹果味汽水',3,9],['花生露',4,13]]){
  button(name,()=>{
   if(S.cash<cost)return notify('饭卡余额不足，请在食堂北门充值')
   S.cash-=cost;S.energy=Math.min(100,S.energy+gain)
   close();play16('喝水',2.16);store(name+'　·　体力 '+S.energy+'　·　余额 ¥ '+S.cash)
  },'¥ '+cost+'　·　体力 +'+gain)
 }
}
function dry211(){
 if(!A16.style.boarding)return notify('仅住宿生可用，可在学生证中设置住宿方式')
 panel('魁星楼西侧 · 晒被子',dorms5[A16.style.dorm].label+'寝室　/　'+stamp())
 const out=S.airing211===true
 main(out?'收被子':'晒被子',()=>{
  S.airing211=!out;campus211.quilt.visible=!out
  close();play16('伸懒腰',1.65);store(out?'把被子收回了寝室':'被子挂好了，记得回来收。')
 })
}
// S.cash remains the original stored value accepted by all existing readers.
function nearReader23(){
 return !fly5&&!seat&&feet4.floor<1&&p.z<north23.machineZ&&dist(north23.machineX,north23.machineZ)<2.16
}
function cardView23(){
 const c=node('div',null,body)
 c.style.cssText='position:relative;box-sizing:border-box;margin:6px auto 16px;padding:16px 21px;width:min(100%,294px);background:linear-gradient(122deg,#fff,#f9fbfa 64%,#e9f1f1);border:1px solid #ccd7d4;border-radius:13px;color:#224949;box-shadow:0 5px 14px #18353221;overflow:hidden;text-align:left'
 node('div','凤 城 一 中　　　学 生 饭 卡',c).style.cssText='font-size:13px;font-weight:700'
 node('div','¥ '+S.cash.toFixed(2),c).style.cssText='font:600 31px Georgia,serif;padding:15px 0 9px'
 node('div','校园卡余额',c).style.cssText='font-size:12px;color:#4b696a'
 node('div','',c).style.cssText='position:absolute;right:21px;bottom:18px;height:20px;width:71px;background:repeating-linear-gradient(to right,#31484c 0 2px,transparent 2px 4px,#31484c 4px 5px,transparent 5px 8px)'
}
function meal23(amount=0){
 const here=nearReader23()
 panel(here?'饭卡充值处':'我的饭卡','零钱　¥ '+S.pocket23+'　/　'+clockText())
 cardView23()
 if(!here){
  p14('学生食堂北门，静姝阁对面。每天的 20 元补贴放在零钱里，可在蓝顶小屋刷卡转入饭卡。')
  main('去充值亭',()=>warp5(pinCard23))
  return
 }
 if(!amount){
  p14('选择存入金额。食堂、汽水窗口和小卖部共用这张白色饭卡。')
  const line=row()
  for(const v of [5,10,20])button('¥ '+v,()=>meal23(v),'','',line).disabled=S.pocket23<v
  if(S.pocket23>0)button('全部存入',()=>meal23(S.pocket23),'¥ '+S.pocket23)
  else p14('零钱已用完，明天再来吧。')
  button('去食堂',()=>warp5(5))
  return
 }
 let used=false
 main('刷卡存入 ¥ '+amount,()=>{
  if(used||!nearReader23()||!Number.isSafeInteger(amount)||amount<=0||amount>S.pocket23)return
  if(clock-north23.tap<1.4)return notify('请等读卡器亮起提示灯')
  used=true;S.pocket23-=amount;S.cash+=amount
  north23.tap=clock;close();play16('收好物品',1.39)
  store('刷卡成功　+¥ '+amount+'　·　饭卡余额 ¥ '+S.cash)
  traySound20()
 },'存入后余额 ¥ '+(S.cash+amount))
 button('重选金额',()=>meal23())
}
// The three rungs use the same anchors as the poles in brickCourt23.
// Approach on foot, then drive the torso from the bar and solve both arms in
// model space. The collision capsule stays on a valid landing point.
let chin24=null
function nearBar24(){
 if(seat||fly5||inside5||sports.kind||!feet4.ground||feet4.floor>.14||p.z<52||p.z>57.35)return
 let best,r=2.42
 for(const b of V21.bars24){
  const d=dist(b.x,b.z)
  if(d<r&&Math.abs(p.x-b.x)<1.19){best=b;r=d}
 }
 return best
}
function mount24(b){
 if(chin24||!b||!nearBar24()||dist(b.x,b.z)>2.45||Math.abs(p.x-b.x)>1.19||paused5()||!hud5||A16.back||E15.photo||film.play)return
 const sign=p.z>=b.z?1:-1,goal=vec(b.x,.064,b.z+sign*.264)
 const walk=clamp(p.distanceTo(goal)/2.4,.16,1.02)
 releaseInput();resetActor16()
 chin24={b,sign,orbit:yaw5,pitch:pitch5,goal,walk,start:p.clone(),yaw:sign>0?0:pi,t:0,count:0,lift:0,pull:null,down:null,queued:false}
 document.body.classList.add('onBar24')
 play16('抓杠',0);after(1)
}
function pull24(){
 const q=chin24
 if(!q||q.down!=null||q.pull!=null)return
 if(q.t<q.walk+.5){q.queued=true;return}
 q.pull=0;play16('引体向上',0);after(1)
}
function drop24(){
 const q=chin24
 if(!q||q.down!=null)return
 if(q.t<q.walk+.44){stopBar24();return}
 q.down=0;q.last=q.lift;q.pull=null;play16('落地',0);after(1)
}
function stopBar24(){
 const q=chin24
 if(!q)return
 chin24=null;document.body.classList.remove('onBar24')
 const rig=A16.model.rig16
 for(const [i,limb] of rig.data.limbs.entries())rig.joints[i].elbow.geometry=limb.forearm
 rig.feet20=null;A16.action='';A16.last.copy(p);releaseInput()
 emit('posture','self','站立');timer=0
}
function stepBar24(dt){
 const q=chin24
 if(!q)return
 q.t+=dt
 if(q.t<q.walk+dt){
  p.copy(q.start).lerp(q.goal,ease16(q.t/q.walk));feet4.floor=p.y
 }
 if(q.down!=null){
  q.down+=dt
  q.lift=q.last*(1-ease16(q.down/.29))
  if(q.down>=.72){stopBar24();notify('本组完成 '+q.count+' 次引体向上');after(1)}
  return
 }
 if(q.t<q.walk+.5)return
 if(q.queued){q.queued=false;pull24()}
 if(q.pull!=null){
  q.pull+=dt
  q.lift=ease16(q.pull/.62)*(1-ease16((q.pull-.78)/.78))
  if(q.pull>=1.56){
   q.count++;q.pull=null;q.lift=0;play16('悬挂',0);after(1)
  }
 }else if(A16.action!=='悬挂'){play16('悬挂',0);after(1)}
}
// A small, shared grip mesh per arm. Bend only the palm and fingers around
// the 48 mm bar. Keep the neutral forearm and the student's other gestures intact.
function gripBar24(g,i,k){
 const r=g.rig16,{arm,elbow}=r.joints[i],hand=r.data.limbs[i]
 const shape=hand.bar24??=hand.forearm.clone(),src=hand.forearm.attributes.position,dst=shape.attributes.position
 const iq=arm.quaternion.clone().multiply(elbow.quaternion).inverse()
 const v=vec(0,0,0)
 for(let j=hand.firstHand;j<dst.count;j++){
  const x=src.getX(j),y=src.getY(j),z=src.getZ(j),u=clamp((-y-.285)/.134,0,1)
  const f=ease16((-y-.266)/.056)*k,theta=-1.08+u*3.61,rad=.037+x*(i?1:-1)*.57
  v.set(z,rad*sin(theta),rad*cos(theta)).applyQuaternion(iq)
  dst.setXYZ(j,x+(v.x-x)*f,y+(v.y-.351-y)*f,z+(v.z-z)*f)
 }
 dst.needsUpdate=true;elbow.geometry=shape
}
function hangPose24(g,base){
 const q=chin24,{b,sign,walk,t,lift}=q,u=t-walk,d=q.down??0,r=g.rig16,h=g.scale.y
 const jump=ease16((u-.068)/.349),release=ease16((d-.175)/.32)
 const k=jump*(1-release),grip=ease16((u+.134)/.556)*(1-ease16((d-.13)/.365))
 const sway=.028*sin(3.18*u)*(1-lift)
 const crouch=.092*sin(pi*clamp((u+.072)/.31,0,1))+.121*sin(pi*clamp((d-.377)/.339,0,1))
 const shoulder=1.377,reach=.618+.003*sin(2.6*u)-.549*lift
 const rise=b.y-(shoulder+reach)*h-base.y
 const y=rise*k-crouch
 const yaw=turn16(A16.yaw,q.yaw,ease16((u+.24)/.238))
 g.rotation.y=-yaw
 g.position.y=base.y+y
 g.position.z=base.z+(b.z+sign*(.124+.077*lift+sway)-base.z)*k
 r.head.rotation.x+=(.242-.127*lift)*grip
 r.body.rotation.x+=.032*lift-.28*crouch
 r.pack.rotation.x=-.043*k*sin(u*3.18)
 // Fold the knees enough to clear the paving even for the tallest avatar on the low rung.
 const fold=Math.acos(clamp(1-(Math.max(0,-y)+.057*k)/(.842*h),.08,1))
 for(let i=0;i<2;i++){
  const {arm,leg,calf,foot}=r.joints[i],side=i?1:-1
  const tilt=.163*k+.04*k*sin(3.18*u-.58)+side*.021*k
  leg.rotation.x+=fold-tilt;calf.rotation.x-=2*fold
  foot.rotation.x+=fold+tilt-.35*k
  if(grip>0){
   const goal=vec(side*.295,(b.y-g.position.y)/h,-(g.position.z-b.z)*sign/g.scale.z)
   arm.position.y+=(shoulder-arm.position.y)*grip
   reach20(g,i,goal,grip)
   if(grip>.5)gripBar24(g,i,(grip-.5)*2)
  }
 }
}
function barLens24(){
 const q=chin24,{b,sign}=q,t=ease16(q.t/.47)*(1-ease16(((q.down??0)-.33)/.39))
 const old=cam.quaternion.clone(),angle=.53+clamp(yaw5-q.orbit,-.82,.82)
 const distance=innerWidth<innerHeight?2.57:2.99
 cam.position.lerp(vec(b.x+sign*distance*sin(angle),1.34+clamp(pitch5-q.pitch,-.49,.65),b.z-sign*distance*cos(angle)),t)
 cam.lookAt(vec(b.x,b.y*.56+.167*q.lift,b.z))
 cam.quaternion.slerp(old,1-t)
}
function nearby211(){
 const bar=nearBar24();if(bar)return ['单杠 · 抓杠',()=>mount24(bar)]
 if(nearReader23())return ['白色饭卡 · 刷卡存钱',()=>meal23()]
 if(seat||fly5)return
 const d=campus211.phones.find(d=>p.x>d.x&&dist(d.x,d.z)<2.564)
 if(d)return [d.place+' · 打电话',()=>call211(d)]
 if(Math.abs(p.x-82.2)<2.14&&Math.abs(p.z+23.5)<7.13)return [S.airing211?'收被子':'晒被子',dry211]
 if(feet4.floor<1&&dist(-84.95,-48.55)<2.64&&p.z< -48.65)return ['汽水窗口',drinks211]
}


function examPanel(m,d){
 const back=()=>examPanel(m,d)
 panel('模拟考试',m.label+'　/　'+(m.sub==='历政地'?'文科':'理科')+'　/　'+deskName(d))
 main('2026 辽宁高考 · 数学',()=>issue(m,d,'全国Ⅱ卷'),'真题选练 · 10 题，含解析')
 if(S.pending?.desk===deskKey(m,d))main('继续答卷',resumePaper,S.pending.picks.filter(i=>i>=0).length+' / '+S.pending.qs.length)
 else if(S.pending)p14('有未交的试卷。可在书包中返回原座位，或另开一卷。')
 if(S.issued[m.id13]?.qs&&S.pending?.desk!==deskKey(m,d))main('答这张试卷',()=>readPaper(m,d),S.issued[m.id13].title)
 p14('本班考 '+subjects(m).join('、')+'。开考时每张桌子都会收到试卷，点击试卷可答题。支持暂离与续答。')
 main('六科综合卷',()=>issue(m,d,null),'每科 2 道')
 const r=row()
 for(let s of subjects(m))button(s,()=>issue(m,d,s),'','',r)
 if(S.imports.some(q=>subjects(m).includes(q.subject)))button('只用导入题',()=>issue(m,d,null,true),'按本班科目筛选')
 button('导入本地题库',()=>importPanel(back),'内置 '+countQ()+' · 已导入 '+S.imports.length)
 if(S.issued[m.id13])button('收起全班试卷',()=>{delete S.issued[m.id13];printPaper(m,null);store();close()})
}
function issue(m,d,s,only=false,agreed=false){
 if(S.pending&&!agreed){
  panel('另开一份试卷？','上一份未交的答卷将被替换')
  main('确认重新开考',()=>issue(m,d,s,only,true));button('返回',()=>examPanel(m,d));return
 }
 const qs=s==="全国Ⅱ卷"?exam211():generate(m,s,only)
 if(!qs.length)return notify('本班暂无匹配题目')
 const test=S.issued[m.id13]={qs,title:s==='全国Ⅱ卷'?'2026 辽宁高考 · 数学Ⅱ · 选练':m.label+' · '+(s||'综合卷')}
 printPaper(m,test);S.pending=null;readPaper(m,d,true)
}
function answerPanel(){
 const a=S.pending;if(!a)return;play16('答题',0)
 const {at,qs,picks}=a,q=qs[at]
 panel(q.subject+'　'+(at+1)+' / '+qs.length,a.title+'　·　已完成 '+picks.filter(i=>i>=0).length+' 题')
 const bar=node('div',null,body,'bar');node('i',null,bar).style.width=100*(at+1)/qs.length+'%'
 node('h3',q.q)
 q.options.forEach((v,i)=>button('ABCD'[i]+'　'+v,()=>{picks[at]=i;store();answerPanel()},picks[at]===i?'已选':'',picks[at]===i?'primary':''))
 const r=row()
 button('上一题',()=>{a.at--;store();answerPanel()},'','',r).disabled=!at
 if(at+1<qs.length)main('下一题',()=>{a.at++;store();answerPanel()},'',r)
 else main('交卷',()=>submit(false),'',r)
 button('暂离',()=>{play16('放书',1.4);close();store('进度已保留，可从书包继续')},'','',r)
}
function submit(force){
 const a=S.pending,miss=a.picks.indexOf(-1)
 if(!force&&miss>=0){
  panel('还有题目没作答','空题不计分')
  main('回到未答题',()=>{a.at=miss;answerPanel()});button('直接交卷',()=>submit(true));return
 }
 const right=a.qs.filter((q,i)=>q.answer===a.picks[i]).length
 let result={...a,right,total:a.qs.length,when:stamp()}
 S.pending=null;S.exam.unshift(result);S.exam.length=Math.min(12,S.exam.length);store();review(result)
}
function review(r){play16('读书',3)
 const score=Math.round(r.right/r.total*100)
 panel(score+' 分　·　答对 '+r.right+' / '+r.total,r.title+'　/　'+r.when)
 p14('错题回看')
 r.qs.forEach((q,i)=>{
  const j=r.picks[i];if(j===q.answer)return
  node('h3',q.q);p14('你的答案　'+(j<0?'未作答':q.options[j])+'\n正确答案　'+q.options[q.answer]+(q.why?'\n'+q.why:''))
 })
 if(r.right===r.total)p14('全对！')
 main('回到校园',close)
}
function resumePaper(){
 const a=S.pending,m=rooms.get(a.room)
 goRoom(m)
 seated(m,m.seats13[a.i]);answerPanel()
}
// Each class has its own printed paper. The UI can re-open that exact set and order
// at any desk. One active local candidate, independent previous attempts.
function printPaper(m,test){
 if(m.art14){m.art14.map.dispose();m.art14.dispose();m.art14=null}
 m.papers14.visible=!!test
 if(!test?.qs)return
 const art=m.art14=painted(512,1024,(a,w,h)=>{
  a.fillStyle='#fffcef';a.fillRect(0,0,w,h)
  const dark='#333832',font='"Songti SC",serif'
  ink5(a,'凤城一中　'+test.title,w/2,43,26,dark,450,font,700)
  ink5(a,'姓名 __________　　 学号 __________　　 分数 ______',w/2,91,16,dark)
  a.fillStyle='#4c4d47';a.fillRect(21,117,w-42,2)
  test.qs.forEach((q,i)=>{
   const y=145+i*72
   a.font='19px '+font;a.fillStyle=dark;a.textAlign='left'
   a.fillText((i+1)+'. '+q.q,22,y,w-44)
   q.options.forEach((x,k)=>a.fillText('ABCD'[k]+'. '+x,28+k*118,y+28,107))
  })
 })
 markPaper20({material:art});for(let o of m.papers14.children)o.material=art
}
function readPaper(m,d,confirmed=false){
 let test=S.issued[m.id13]
 if(!test?.qs)return examPanel(m,d)
 if(S.pending?.desk===deskKey(m,d))return resumePaper()
 if(S.pending&&!confirmed){
  panel('换一张桌子答题？','当前未交的答卷将被替换')
  main('在这里开始',()=>readPaper(m,d,true));button('返回原来的试卷',resumePaper);return
 }
 const {qs,title}=test
 S.pending={desk:deskKey(m,d),room:m.id13,i:d.i,title,qs,picks:qs.map(()=>-1),at:0}
 seated(m,d);store();answerPanel()
}

// A truncated icosahedron. Each pentagonal and hexagonal panel is inflated
// separately, with a dark recessed edge between neighbouring panels.
function soccerMesh(r){
 const src=new T.IcosahedronBufferGeometry(1,0)
 const P=src.attributes.position,faces=[],corners=new Map(),positions=[],colors=[]
 for(let i=0;i<P.count;i+=3){
  let tri=[0,1,2].map(j=>vec().fromBufferAttribute(P,i+j))
  let hex=[]
  for(let j=0;j<3;j++){
   const a=tri[j],b=tri[(j+1)%3]
   for(let [v,t] of [[a,b],[b,a]]){
    const id=v.toArray().join(','),other=t.toArray().join(',')
    if(!corners.has(id))corners.set(id,{v,edges:new Map()})
    const q=v.clone().lerp(t,1/3).normalize()
    corners.get(id).edges.set(other,q)
    hex.push(q)
   }
  }
  faces.push(hex)
 }
 for(let {v,edges} of corners.values()){
  const poly=[...edges.values()],dir=poly[0].clone().addScaledVector(v,-v.dot(poly[0])).normalize(),ort=vec().crossVectors(v,dir)
  const angle=t=>Math.atan2(t.dot(ort),t.dot(dir))
  faces.push(poly.sort((a,b)=>angle(a)-angle(b)))
 }
 function paint(a,c){
  positions.push(a.x,a.y,a.z);colors.push(...c)
 }
 for(const face of faces){
  const center=face.reduce((a,b)=>a.add(b),vec()).normalize()
  const tone=face.length===5?[.103,.136,.157]:[1,.98,.934]
  function corner(k,u){
   return center.clone().lerp(face[k%face.length],u).normalize().multiplyScalar(r*(1-.029*u*u*u*u))
  }
  for(let i=0;i<face.length;i++)for(let j=0;j<6;j++){
   const s=[0,.2,.46,.74,.912,.962,1],a=corner(i,s[j]),b=corner(i+1,s[j]),c=corner(i,s[j+1]),d=corner(i+1,s[j+1])
   const color=j===5?[.13,.146,.14]:tone
   for(let v of j?[a,c,d,a,d,b]:[a,c,d])paint(v,color)
  }
 }
 const g=new T.BufferGeometry()
 g.addAttribute('position',new T.Float32BufferAttribute(positions,3));g.addAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
 return new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:T.VertexColors,side:T.DoubleSide}))
}

const BASKET=A5.base+A5.H
const goals=[-1,1].flatMap(s=>[-1,1].map(k=>vec(A5.x+s*12.29*.899,BASKET-.054+3.08*.91,A5.z+(k<0?-3.2:9)*1.061)))
const soccerFloor=.092
const sports={kind:'',held:false,charge:null,power:0,air:0,vel:vec(),hit:false,next:0}
// Co-ordinates on the playing surface: x across, z toward the near player.
let rally212=null
const kit212={},titles212={ping:'乒乓球',volley:'排球',badminton:'羽毛球',disc:'飞盘'}
function orb212(...args){add(cache.orb212??=new T.SphereBufferGeometry(1,22,16),...args)}
function prepareGames212(){
 const gear=group5(campus,76.74,.032,-49.81)
 gear.name='飞盘架'
 batch5(gear,()=>{
  for(let x of [-.565,.565]){
   box(x,.466,0,.053,.94,.055,0x344e54)
   box(x,.061,0,.063,.067,.531,0x344e54)
  }
  for(let y of [.373,.733])box(0,y,0,1.246,.055,.436,0x9d6845)
  for(let [i,color] of [0xf2b339,0x07948f,0xf9e8ce].entries()){
   for(let j=0;j<4;j++)cyl(.36*(i-1),.792+j*.039,0,.154,.16,.038,color,28)
   cyl(.36*(i-1),.932,0,.078,.079,.013,0xedf1e4,26)
  }
  for(let x of [-.32,.32]){
   orb212(x,.526,.014,.103,.106,.104,0xe8dec8)
   box(x,.527,.012,.23,.013,.017,0x17534b)
  }
  text5(gear,'飞 盘    ·    自 取',0,.645,.234,1.116,.159,'#fff6d7','#185450')
 },true)
 wall(76.74,-49.81,1.184,.492)
 const rack=group5(A5.root,0,A5.H,-9.682)
 rack.name='共用球场 · 收网车'
 A5.barriers.push([-.946,-10.23,.946,-9.111,1])
 batch5(rack,()=>{
  box(0,.22,0,1.321,.156,.476,0x2d4b51)
  for(const side of wings5){
   box(.619*side,.793,0,.054,1.052,.056,0x748687)
   cyl(.486*side,.124,0,.109,.108,.066,0x272a30,15,0,pi/2)
   rod5(-.61,.633+side*.154,0,.61,.633+side*.154,0,.116,side<0?0x1e4755:0xc87232,14)
  }
  for(const s of [0,pi])text5(rack,'羽毛球   /   排 球',0,1.126,.066*cos(s),1.23,.268,'#fff2d6','#26586a',s)
 })
 // Building transforms were frozen at startup, so update late additions explicitly.
 sync13(rack)
 for(const [kind,h] of [['volley',2.32],['badminton',1.55]]){
  const net=kit212[kind+'Net']=group5(A5.root,0,A5.H,-13.591)
  net.visible=false;net.name=titles212[kind]+'网'
  const depth=kind==='volley'?.938:.737,c=kind==='volley'?0xd16c39:0x1f7b69
  batch5(net,()=>{
   for(const s of wings5){
    cyl(0,.092,3.245*s,.139,.158,.184,0x4f5857,16)
    cyl(0,h*.5,3.245*s,.032,.048,h+.09,c,12)
    box(0,h-depth*.5,3.17*s,.064,depth,.044,c)
   }
   for(let i=0;i<12;i++)box(0,h-depth*i/11,0,.012,.016,6.36,0x424a49)
   for(let i=-35;i<=35;i++)box(0,h-depth*.5,i*.09,.007,depth,.009,0x354447)
   box(0,h,0,.025,.063,6.47,0xfffaed)
   box(0,h-depth,0,.019,.036,6.44,c)
  })
  net.traverse(o=>{if(o.isMesh)o.material=kit212.cord??=new T.MeshBasicMaterial({vertexColors:T.VertexColors})})
  sync13(net)
 }
}
function setNet212(k){
 campus211.netMode=k
 for(const name of ['volley','badminton'])kit212[name+'Net'].visible=name===k
}
function netPanel212(){
 const mode=campus211.netMode
 panel('体育馆 · 共用球场',mode?titles212[mode]+'网已展开':'二楼　/　绿场')
 for(const k of ['volley','badminton']){
  const t=titles212[k]
  if(mode===k)main('打'+t,()=>startGame212(k),'和同学对练 · 先得 5 分')
  else button('展开'+t+'网',()=>{
   if(Math.abs(p.x+79)<.29&&Math.abs(p.z+83.591)<3.6)return notify('请先让开球网中线')
   setNet212(k);netPanel212()
  },(mode?'自动收起'+titles212[mode]+'网　·　':'')+(k==='volley'?'网高 2.32 米':'网高 1.55 米'))
 }
 if(mode)button('收起球网',()=>{setNet212(null);close();notify('场地已收好')})
 p14('A / D 或摇杆左右移动，来球进入击球区时按 J 或点击球。')
}
function discPanel212(){
 panel('飞盘练习','乒乓球区　/　五次投掷')
 p14('对准远处的圆环，左右移动调整方向。按住 J 或投掷按钮蓄力，在绿区松开。')
 main('拿一只飞盘',()=>startGame212('disc'),'最佳成绩　'+(S.bestDisc212||0)+' / 5')
}
function tablePanel212(x,z){
 panel('乒乓球','第 '+(tableCourt43.rows.indexOf(z)*5+tableCourt43.cols.indexOf(x)+1)+' 台　/　五分制')
 p14('按 J 发球。用 A / D 或摇杆跟球移动，球在己方台面弹起后，按 J 或点挥拍回击。')
 main('拿起球拍',()=>startGame212('ping',x,z),'先得 5 分获胜')
}
function nearGame212(){
 if(dist(76.74,-49.81)<2.049)return ['飞盘架 · 练习投掷',discPanel212]
 if(feet4.floor>BASKET-.17&&Math.abs(p.x+79)<7.46&&Math.abs(p.z+83.591)<5.374)
  return ['共用球场 · 羽毛球 / 排球',netPanel212]
 if(p.z< -48.57&&p.z> -59.95&&p.x>60&&p.x<88){
  const nearest=a=>a.reduce((d,h)=>Math.abs(h[0]-h[1])<Math.abs(d[0]-d[1])?h:d)[0]
  const x=nearest(tableCourt43.cols.map(x=>[x,p.x])),z=nearest(tableCourt43.rows.map(z=>[z,p.z]))
  if(dist(x,z)<2.79)return ['打乒乓球',()=>tablePanel212(x,z)]
 }
}
function matchPanel212(){
 const a=rally212
 if(!a)return
 panel(a.title,a.disc?'命中 '+a.left+' / '+a.attempts:'你　'+a.left+'　比　'+a.right+'　同学')
 if(a.finished)p14(a.disc?'五次投掷结束。':a.left>a.right?'这局你赢了！':'这局同学领先，再来一局吧。')
 else main('继续练习',close)
 if(a.finished)modalClose=()=>{close();sportStop();after(1)}
 button('重新开始',()=>startGame212(a.kind,a.x,a.z))
 if(a.gym)button('换网',()=>{sportStop();netPanel212()})
 button('结束运动',()=>{close();sportStop();after(1)})
}
function piece212(id){
 const o=prefab5('球具212.'+id,()=>{
  if(id==='disc'){
   cyl(0,0,0,.148,.154,.036,0xea7434,32)
   cyl(0,.019,0,.128,.128,.009,0xffb027,32)
   cyl(0,.026,0,.081,.082,.009,0xfff0c1,28)
  }else if(id==='target'){
   add(cache.hoop212??=new T.TorusBufferGeometry(.769,.041,9,54),0,0,0,1,1,1,0xf59738)
   for(let x of [-.767,.767])box(x,-.889,0,.042,1.801,.045,0x254c56)
  }else if(id==='volley'){
   orb212(0,0,0,.116,.116,.116,0xf4ca34)
   const band=cache.stripes212??=new T.TorusBufferGeometry(.106,.012,6,32)
   for(let i=0;i<3;i++)add(band,0,0,0,1,1,1,i===1?0xf4f4ef:0x2473ba,0,i*pi/3)
  }else if(id==='badminton'){
   orb212(0,0,0,.031,.034,.031,0xe6ce92)
   for(let i=0;i<11;i++)rod5(0,.018,0,.062*sin(i*.571),.134,.062*cos(i*.571),.012,0xfffdec,5)
   cyl(0,.099,0,.051,.048,.017,0xf5f5f1,12)
  }else if(id==='ping')orb212(0,0,0,.042,.042,.042,0xffb327)
  else if(id==='bat'){
   box(0,0,-.055,.033,.042,.185,0xc18c5c)
   orb212(0,.013,-.236,.104,.103,.017,0xd53429)
   orb212(0,.013,-.242,.107,.106,.009,0x382722)
  }else{
   box(0,0,-.044,.033,.035,.216,0x134b4c)
   rod5(0,0,-.119,0,.19,-.323,.009,0xe8edda)
   add(cache.racket212??=new T.TorusBufferGeometry(.14,.013,7,30),0,.316,-.36,1,1.19,1,0x16788f)
   for(let j=-3;j<=3;j++){
    const v=j*.033,w=Math.sqrt(.139*.139-v*v)
    box(v,.316,-.36,.004,2.25*w,.005,0xeef1e7)
    box(0,.316+1.15*v,-.36,2*w,.004,.004,0xeff5f2)
   }
  }
 })
 o.visible=true;scene.add(o);return o
}
function courtPoint212(a,u,y,v){
 return a.gym?vec(a.x-v,a.base+y,a.z+u):a.disc?vec(a.x-u,a.base+y,a.z-v):vec(a.x+u,a.base+y,a.z+v)
}
function startGame212(kind,x,z){
 if(withTray20()||withBasket20()||duty20().gear>=0)return notify('请先把手上的东西收好')
 const disc=kind==='disc',ping=kind==='ping',gym=!disc&&!ping
 stand(true);close();sportStop();releaseInput()
 if(gym){x=-79;z=-83.591;setNet212(kind)}
 if(disc){x=76.74;z=-48.195}
 const a=rally212={kind,title:titles212[kind],disc,ping,gym,x,z,base:gym?BASKET:.028,
  yaw:gym?pi/2:disc?pi:0,u:0,cpu:0,left:0,right:0,hits:0,attempts:0,phase:'ready',time:0,
  back:gym?5.29:disc?0:1.972,span:gym?2.69:disc?3.16:.858,reach:gym?1.09:.681,
  touch:-10,rivalHit:-10,pending:0,ball:piece212(kind),shade:shadow14.scale.clone(),opacity:dotShadow.opacity,origin:p.clone(),viewYaw:yaw5,viewPitch:pitch5}
 if(!disc){
  const npc=a.npc=makeHero16({...default16(),hair:5,uniform:0,height:172,bag:false})
  npc.name='球场 · 陪练同学';npc.rig16.props.victory.visible=false
  npc.rotation.y=pi-a.yaw;scene.add(npc)
  if(ping||kind==='badminton'){
   a.bat=piece212(ping?'bat':'racket');a.other=piece212(ping?'bat':'racket')
  }
 }else{
  a.goal=piece212('target');placeRing212(a)
 }
 p.copy(courtPoint212(a,0,0,a.back));feet4.floor=a.base;feet4.ground=true;feet4.vy=0
 yaw5=A16.yaw=a.yaw;pitch5=-.091;A16.last.copy(p);A16.action=''
 sports.kind=kind;sports.held=true;sports.charge=null
 document.body.classList.add('playing20')
 by('shoot').hidden=by('sport').hidden=shadow14.visible=false
 by('aim').hidden=by('ball').hidden=true
 by('sport').classList.remove('court20','inPractice20','run20')
 matchTick212(0);after(1)
}
function endGame212(){
 const a=rally212
 for(const part of [a.ball,a.goal,a.bat,a.other])if(part)scene.remove(part)
 if(a.npc)disposeHero16(a.npc)
 yaw5=a.viewYaw;pitch5=a.viewPitch
 shadow14.scale.copy(a.shade);dotShadow.opacity=a.opacity
 // Leave on the current side of the net, including after a map jump.
 if(dist(a.x,a.z)<8.1){
  const foot=height4(a.origin.x,a.origin.z)
  if(isFinite(foot)&&Math.abs(foot-a.base)<.22){
   p.copy(a.origin);feet4.floor=p.y=foot
  }
 }
 A16.last.copy(p);sports.held=false;rally212=null
}
function placeRing212(a){
 a.mark=[0,1.2,-1.23,1.89,-.8][a.attempts]
 a.goal.position.copy(courtPoint212(a,a.mark,1.72,-10.8))
}
function strike212(){
 const a=rally212
 if(!a||paused5()||a.phase==='point'||a.finished)return
 if(a.phase==='ready'){
  if(a.disc){a.charge??=a.time;return}
  a.hits=0;hitBall212(a,true);return
 }
 if(a.phase==='in')a.pending=.252
}
function releaseDisc212(force){
 const a=rally212
 if(!a?.disc||a.charge==null||paused5())return
 const power=force??clamp(.15+.85*(a.time-a.charge)/.99,.03,1)
 a.charge=null;a.phase='out';a.touch=a.time;a.attempts++
 a.pos=vec(a.u+.164,1.217,-.364)
 a.vel=vec(-.167,1.065+1.69*power,-(6.91+10.41*power))
 a.bank=(power-.64)*.33
}
function hitBall212(a,player){
 const dir=player?-1:1
 const x=player?a.u:a.cpu
 if(player)a.touch=a.time
 else a.rivalHit=a.time
 a.hits++;a.bounced=false;a.pending=0
 a.phase=player?'out':'in'
 const r=a.gym?4.783:1.445,isServe=a.hits===1
 const y=a.ping?1.182:a.kind==='volley'?1.884:1.641
 // Pick a landing spot, solve the vertical launch speed under gravity.
 // Table rallies have a separate rebound before the return window.
 const limit=a.gym?2.377:.619
 const aim=player?clamp(x*1.36+limit*.48*sin(a.hits*2.17),-limit,limit):
  limit*sin(2.318*a.hits+1.41*a.left+2.92*a.right)
 const start=isServe?x+.211:clamp(a.pos.x,x-.5,x+.5)
 const h=isServe?y:clamp(a.pos.y,y-.19,y+.17)
 const time=a.ping?.529:a.kind==='volley'?1.372:1.176
 const endY=a.ping?.944:y
 const endZ=a.ping?.794:r
 const travel=time*(2*r)/(r+endZ)
 a.pos=vec(start,h,-dir*r)
 a.vel=vec((aim-start)/travel,(endY-h)/time+4.905*time,dir*(endZ+r)/time)
 a.aim=aim
}
function point212(a,won,label){
 a.phase='point';a.delay=1.25;a.pending=0
 if(won)a.left++;else a.right++
 a.msg=label
 if(a.disc){
  S.bestDisc212=Math.max(S.bestDisc212||0,a.left);store()
 }
 a.finished=a.disc?a.attempts===5:Math.max(a.left,a.right)>=5
 a.ball.visible=false
}
function playable212(a){
 if(a.phase!=='in')return false
 const v=a.pos
 return Math.abs(v.x-a.u)<a.reach&&(
  a.ping?a.bounced&&v.z>1.058&&v.z<1.944&&v.y>.829:
  v.z>3.977&&v.z<5.521&&v.y>1.003&&v.y<2.643)
}
function physics212(a,dt){
 const q=a.pos,v=a.vel,incoming=a.phase==='in',old=q.clone()
 if(a.disc){
  // Lift falls with airspeed, bank curves the flight.
  v.z*=Math.exp(-.258*dt);v.x+=a.bank*5.62*dt
  v.y+=(.031*v.z*v.z-9.81-.35*v.y)*dt
 }else v.y-=9.81*dt
 q.addScaledVector(v,dt)
 if(a.disc){
  if(q.z<=-10.8){
   const d=Math.hypot(q.x-a.mark,q.y-1.72)
   point212(a,d<.701,d<.701?'穿过圆环！':Math.abs(q.x-a.mark)>.7?'左右偏了':q.y<1.72?'稍微多蓄一点力':'下次早点松手')
  }else if(q.y<.05)point212(a,false,'飞盘提前落地了')
  return
 }
 const top=a.ping?1.122:a.kind==='volley'?2.32:1.55
 if(old.z*q.z<=0&&q.y<top+(a.ping?.041:.102)){point212(a,incoming,'触网');return}
 if(a.ping&&!a.bounced&&q.y<=.944&&v.y<0){
  if(Math.abs(q.z)>1.372||Math.abs(q.x)>.761){point212(a,incoming,'出界');return}
  a.bounced=true;q.y=.944;v.y*=-.827
 }
 if(incoming){
  if(a.pending>0&&playable212(a)){hitBall212(a,true);return}
  if(q.z>(a.ping?1.965:5.625)||q.y<.211)point212(a,false,'没接住 · 对方得分')
 }else{
  const rate=a.gym?2.31:.952
  a.cpu+=clamp(a.aim-a.cpu,-rate*dt,rate*dt)
  if(q.z<-(a.ping?1.445:4.783)){
   const stretched=Math.abs(a.cpu-q.x)
   if(stretched>(a.gym?.932:.454)||a.hits>=7&&Math.abs(q.x)>.58*a.span)point212(a,true,'落点漂亮 · 得一分')
   else hitBall212(a,false)
  }
 }
}
function matchTick212(dt){
 const a=rally212
 if(!a)return
 if(fly5||dist(a.x,a.z)>8){sportStop();return}
 a.time+=dt
 if(a.phase==='point'){
  if((a.delay-=dt)<0){
   if(a.finished){matchPanel212();return}
   a.phase='ready';if(a.disc)placeRing212(a)
  }
 }
 const axis=clamp((keys5.has('KeyD')?1:0)-(keys5.has('KeyA')?1:0)+joyX5,-1,1)
 const speed=a.ping?1.72:3.866
 a.u=clamp(a.u+speed*dt*axis,-a.span,a.span)
 yaw5=A16.yaw=a.yaw
 p.copy(courtPoint212(a,a.u,0,a.back))
 if(a.phase==='ready')a.pos=vec(a.u+.211,1.24,a.back-.45)
 for(let t=dt;t>0&&['in','out'].includes(a.phase);t-=.009){
  a.pending=Math.max(0,a.pending-.009)
  physics212(a,Math.min(t,.009))
 }
 if(a.npc){
  const g=a.npc
  g.position.copy(courtPoint212(a,a.cpu,0,-a.back))
  g.animate(clock,Math.abs(a.aim-a.cpu)>.1&&a.phase==='out',false,1.27)
  playerHit212(g,true)
 }
 a.ball.visible=shadow14.visible=a.phase!=='point'
 const b=a.ball.position.copy(courtPoint212(a,a.pos.x,a.pos.y,a.pos.z))
 if(a.disc){a.ball.rotation.y+=dt*23;a.ball.rotation.z=a.bank||0}
 else if(a.kind==='badminton'&&a.vel)a.ball.quaternion.setFromUnitVectors(vec(0,1,0),vec(a.vel.z,-a.vel.y,-a.vel.x).normalize())
 else a.ball.rotation.x+=dt*6.7
 const table=a.ping&&Math.abs(a.pos.z)<1.375&&Math.abs(a.pos.x)<.75
 shadow14.position.set(b.x,a.base+(table?.89:.039),b.z)
 shadow14.scale.setScalar(a.ping?.19:.43)
 dotShadow.opacity=.51
 const live=playable212(a)
 by('sc').textContent=a.title+'　'+(a.disc?'命中 '+a.left+'　'+a.attempts+'/5':a.left+' : '+a.right+'　·　'+a.hits+' 拍')
 by('shoot').textContent=a.disc?'蓄力投掷':a.phase==='ready'?'发球':a.ping?'挥拍':a.kind==='volley'?'接球':'回击'
 by('coach').textContent=a.phase==='point'?a.msg:a.disc?'左右对准圆环，按住 J 在绿区松手':a.phase==='ready'?'按 J 或点发球':live?'现在接球！':a.phase==='out'?'观察对面的落点':a.pos.x<a.u-.42?'向左移动 ←':a.pos.x>a.u+.42?'向右移动 →':'准备回击'
 const power=a.disc?(a.charge==null?0:clamp((a.time-a.charge)/.99,0,1)):live?.682:a.phase==='in'?.33:.059
 by('power').style.width=power*100+'%'
}
function playerHit212(g,other=false){
 const a=rally212,r=g.rig16
 r.pack.visible=false
 const age=a.time-(other?a.rivalHit:a.touch),f=clamp(age/.475,0,1),swing=sin(f*pi)
 const net=a.kind==='volley',disc=a.disc
 r.body.rotation.x-=.082+swing*.124
 r.head.rotation.y+=clamp((other?-1:1)*(a.pos.x-(other?a.cpu:a.u))*.366,-.57,.57)
 if(net){
  for(const i of [0,1])reach20(g,i,vec((i?1:-1)*.121,1.351+.494*swing,-.479+.151*swing),.981)
  g.position.y+=.238*swing
 }else{
  const wind=disc&&a.charge!=null?.411:0
  reach20(g,1,vec(.352-.412*swing+wind,1.193+.131*swing,-.284-.261*swing+wind),.972)
  if(!disc){
   g.updateMatrixWorld(true)
   const tool=other?a.other:a.bat
   tool.position.copy(r.joints[1].elbow.localToWorld(vec(0,-.344,0)))
   tool.quaternion.copy(g.quaternion);tool.rotateY(-.64+1.253*swing)
  }
 }
}
function gameCamera212(){
 const a=rally212,wide=innerWidth>innerHeight
 const z=a.gym?(wide?9.59:12.75):a.ping?(wide?3.698:4.768):wide?3.8:5.36
 // Raised three-quarter view keeps the net and both baselines in frame.
 cam.position.copy(courtPoint212(a,(wide?.799:.41)+a.u*.383,a.gym?3.20:a.ping?2.525:2.234,z))
 cam.lookAt(courtPoint212(a,a.u*.314,a.gym?1.43:a.ping?.927:1.24,a.disc?-5.5:0))
}
const onPitch=(x,z)=>Math.hypot(Math.max(0,Math.abs(x)-50),z-7)<43.28

function sportProps(kind){
 let ball=kind==='foot',r=ball?.116:.125
 let g=new T.Group()
 if(ball){
  g.add(soccerMesh(r))
 }else{
  const tex=genTex4(256,(a,w)=>{
   a.fillStyle='#d4692b';a.fillRect(0,0,w,w)
   for(let x=0;x<w;x+=5)for(let y=0;y<w;y+=5){a.fillStyle='#96411f';a.beginPath();a.arc(x,y,1.33,0,tau);a.fill()}
  })
  g.add(new T.Mesh(new T.SphereBufferGeometry(r,36,24),new T.MeshLambertMaterial({map:tex,emissive:0x411a07})))
  const mat=new T.MeshBasicMaterial({color:0x382926})
  for(const [x,y,z,off] of [[0,0,0,0],[pi/2,0,0,0],[0,pi/2,0,0],[0,0,0,.075],[0,0,0,-.075]]){
   let q=new T.Mesh(new T.TorusBufferGeometry(Math.sqrt(r*r-off*off),.002,6,48),mat)
   q.position.z=off;q.rotation.set(x,y,z);g.add(q)
  }
 }
 g.visible=false;scene.add(g);return g
}
const balls14={foot:sportProps('foot'),basket:sportProps('basket')}
const dotShadow=painted(128,128,(a,w)=>{
 const g=a.createRadialGradient(64,64,4,64,64,63);g.addColorStop(0,'#09110cf7');g.addColorStop(1,'#141b1c00')
 a.fillStyle=g;a.fillRect(0,0,w,w)
},true)
dotShadow.depthWrite=false
const shadow14=face5(scene,0,0,0,.57,.57,dotShadow,0,-pi/2);shadow14.visible=false
function sportStop(){
 if(rally212)endGame212()
 stopMotion20()
 for(let a of Object.values(balls14))a.visible=false
 shadow14.visible=false;sports.kind='';sports.charge=null;by('shoot').hidden=by('sport').hidden=by('aim').hidden=true
}
function hoop(){
 let best=-Infinity,result
 for(let q of goals){
  const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||.01
  let score=(dx*sin(yaw5)-dz*cos(yaw5))/d-d*.007
  if(score>best){best=score;result=q}
 }
 return result
}
function sportStart(kind){
 if(kind==='basket')setNet212(null)
 stand();close();sportStop()
 const foot=kind==='foot'
 if(foot&&!onPitch(p.x,p.z))warp5(68)
 if(!foot&&(inside5!==A5||feet4.floor<BASKET-.15))warp5(69)
 if(!foot&&Math.abs(p.z-A5.z)>16.5)warp5(69)
 Object.assign(sports,{kind,held:true,air:0,charge:null,power:0,hit:false,next:0})
 startMotion20(kind)
 balls14[kind].visible=shadow14.visible=true
 if(foot){pitch5=-.348;if(dist(0,9.4)<3)yaw5=Math.atan2(48,p.z-7)}
 else{const t=hoop();yaw5=Math.atan2(t.x-p.x,p.z-t.z);pitch5=Math.atan2(t.y-p.y-1.6,Math.hypot(t.x-p.x,t.z-p.z))}
 by('shoot').hidden=by('sport').hidden=by('aim').hidden=false
 sports.motion20.yaw=A16.yaw=yaw5
 by('shoot').textContent=foot?'蓄力踢球':'蓄力投篮'
 notify(foot?'带球跑动，按住 J 或右侧按钮，松开踢球':'对准篮筐，蓄力条到绿色区松手',3100)
 by('sport').classList.toggle('court20',!foot);sportTick(.001);after(1)
}
function startCharge(){
 if(rally212){strike212();return}
 if(glide20)return chargeGlide20()
 if(sports.held&&sports.kind&&!paused5()&&sports.charge===null){
  sports.charge=clock
  saveGather20()
 }
}
function shoot(force){
 if(rally212){if(rally212.disc)releaseDisc212();return}
 if(glide20)return launchGlide20(force)
 if(sports.charge===null&&force==null)return
 const k=sports.kind
 if(!k||!sports.held||paused5()){sports.charge=null;return}
 queueShot20(force)
}
function fieldBound(b,v){
 const left=clamp(b.x,-50,50),a=b.x-left,c=b.z-7,d=Math.hypot(a,c)
 if(d>43.16){
  b.x=left+a/d*43.16;b.z=7+c/d*43.16
  const dot=Math.max(0,(a*v.x+c*v.z)/d)
  v.x-=1.65*dot*a/d;v.z-=1.65*dot*c/d
 }
}
function sportTick(dt){
 if(rally212){if(!paused5())matchTick212(dt);return}
 const t=sports,k=t.kind
 if(!k||paused5())return
 const foot=k==='foot'
 if(fly5||foot&&!onPitch(p.x,p.z)||!foot&&(inside5!==A5||feet4.floor<BASKET-.15)){
  sportStop();notify('已离开球场');return
 }
 const obj=balls14[k],b=obj.position,base=foot?soccerFloor:BASKET
 advanceBall20(t,k,obj,dt)
 shadow14.position.set(b.x,base+.017,b.z);dotShadow.opacity=clamp(.42/(b.y-base+.41),.065,.74)
 t.power=t.charge==null?(t.motion20?.shot?.amp||0):clamp((clock-t.charge)*1.13,0,1)
 by('power').style.width=t.power*100+'%'
 if(!practice20)by('sc').textContent=foot?'足球　·　'+S.goals+' 球':'篮球　·　'+S.basket+' 分'
 if(!practice20)by('coach').textContent=t.motion20?.shot?(foot?'射门':'起跳'):!t.held?'跑近拾球　·　R 召回':foot?'带球移动　·　按住 J 松开踢球　·　抬头挑射':'瞄准篮筐　·　按住 J 绿区松开'
 const recallBtn=by('ball'),shot=t.motion20?.shot
 recallBtn.hidden=!!(shot||t.charge!=null||practice20?.done)
 const label=!t.held?'召回球':practice20?(foot?(practice20.step===6?'瞄准球门':'找标志门'):'面向篮筐'):foot?'找球门':'面向篮筐'
 if(recallBtn.textContent!==label)recallBtn.textContent=label
 practiceTick20(dt)

}
by('ball').onclick=()=>{
 if(!sports.kind||sports.motion20?.shot)return
 if(sports.kind==='foot'&&practice20?.step<6)pointPractice20()
 else recall()
}
by('shoot').onpointerdown=e=>{
 if(paused5()||fingers24.shot!=null)return
 e.preventDefault();fingers24.shot=e.pointerId;by('shoot').setPointerCapture?.(e.pointerId);startCharge()
}
by('shoot').onpointerup=e=>{if(e.pointerId===fingers24.shot){fingers24.shot=null;shoot()}}
by('shoot').onpointercancel=()=>{if(rally212)rally212.charge=null;if(glide20)glide20.charge=null;sports.charge=null}
addEventListener('keyup',e=>{if(e.code==='KeyJ')shoot()})
addEventListener('blur',()=>{if(rally212)rally212.charge=null;if(glide20)glide20.charge=null;sports.charge=null})

function goRoom(m){
 leave();menu5(false)
 fly5=false
 let [x,z]=world(m,m.kind==='bed'?0:m.w/2-.285,m.kind==='bed'?.49:m.d/2)
 p.set(x,level(m),z);feet4.floor=p.y;yaw5=m.kind==='bed'?Math.atan2(m.b.s*m.face,-m.b.c*m.face):-m.face*pi/2;pitch5=-.09
 resetJump4();eye5=p.y+1.6;camera5(0)
}
function deskPanel(m,d){
 const busy20=seat?.d===d&&!!activeStudy20
 const id=deskKey(m,d),same=seat?.id===id
 panel(deskName(d),m.b.name+'　/　'+m.label+'　/　课桌')
 main(same?'起身':'坐到这把椅子上',()=>{if(same){stand();close()}else seated(m,d)})
 button('手写随记',()=>{if(!same)seated(m,d);editPage20(deskSubject20(m,d))},'在这张课桌上写画')
 if(S.grading20?.to===m.id13&&S.grading20.index===d.i)markTrack20(m)
 const slip=S.marked20?.find(a=>a.to===m.id13&&a.index===d.i)
 if(slip)button(slip.taken?'查看批阅记录':'收回批改的作业',()=>reviewSlip20(slip,!slip.taken),slip.subject+' · '+slip.seal)
 button('致二十年后的自己',()=>letter(m,d),S.post20?.[id]?'已盖时间邮戳':S.writing[id]?'拆信 · 续写':'打开信封')
 button('模拟考试',()=>examPanel(m,d),S.pending?.desk===id?'继续答卷':S.issued[m.id13]?'查看试卷':'发放试卷')
 if(!S.books[id]&&d.title20)button('翻阅桌上样书',()=>{if(!same)seated(m,d);reader20(d.title20,null,m)},d.title20+' · 不占书包')
 if(S.books[id])button('阅读教材',()=>{if(!same)seated(m,d);reader20(S.books[id],null,m)},S.books[id]+' · 章节与书签')
 if(S.books[id])button('翻开《'+S.books[id]+'》',()=>{if(!same)seated(m,d);study19(S.books[id])},'练习与笔记')
 if(S.books[id])button('收回《'+S.books[id]+'》',()=>{bookCount(S.books[id],1);S.carry19=S.books[id];delete S.books[id];applyBook(m,d);store();close()})
 else button('放一本书',()=>{
  panel('选择课本',m.label+'　/　'+deskName(d))
  const list=names.filter(k=>S.bag[k])
  if(!list.length){
   p14('书包里还没有课本。可以向老师借，也可以去小卖部买。')
   button('去办公室借书',()=>warp5(114))
   button('去小卖部',()=>warp5(29))
   if(Object.keys(S.books).length||Object.values(S.lockers).some(o=>names.includes(o?.item)))button('教材去向',bookList19)
  }
  for(const k of list)button(k,()=>{bookCount(k,-1);if(S.carry19===k)S.carry19=null;S.books[id]=k;progress19(2);applyBook(m,d);play16('放书',1.7);close();store('已放在桌上，可点击收回')},S.bag[k]+' 本')
  button('返回课桌',()=>deskPanel(m,d))
 },'从书包取出')
 button('换座位',()=>seatPanel(m),'全班 44 座')
 if(same){
  if(busy20)main('收好桌面',()=>putStudy20(),'恢复课本和信封')
  button('课桌自习',()=>studyPanel20(m,d),'读课本 · 抄板书 · 看信')
 }
 if(same)button('趴桌休息',()=>{play16('趴桌',0);close()});button('教室设施',()=>classPanel(m,d),'门窗 · 灯 · 黑板')
}
function seatPanel(m){
 panel('挑一个座位',m.label+'　/　面向黑板')
 p14('前方是讲台。左侧靠窗，右侧靠走廊。')
 const eggs=row()
 for(const d of m.seats13.slice(42))button(deskName(d),()=>deskPanel(m,d),S.writing[deskKey(m,d)]?'有信件':'彩蛋座位','',eggs)
 const host=node('div',null,body,'seats')
 for(const d of m.seats13.slice(0,42)){
  const id=deskKey(m,d)
  button(String(d.i+1)+(S.writing[id]?' ✉':''),()=>deskPanel(m,d),'',seat?.id===id?'primary':'',host)
 }
}
function setEffect(m,k,v){
 if(av20?.m===m&&av20.dim&&['lamp','drape'].includes(k))return notify('演示正在遮光，先在投影菜单恢复教室灯光')
 if(k==='vent'&&m.effects13.drape&&v)return notify('请先拉开窗帘')
 if(k==='open'&&m.kind==='class'&&tryDoor20(m,v))return
 if(k==='open'&&!v){
  const [x,z]=m.b.local(p.x,p.z)
  if(Math.abs(z*m.face-threshold19(m))<.352&&Math.abs((x-m.x)*m.face-m.u)<.88)return notify('向里或向外走一步，再关门')
 }
 play16(k==='lamp'?'开灯':'推门',1.3);snd15(k);changeRoom19(m,k,v);emit('room',m.id13,{...m.effects13});store()
}
function classPanel(m,d){
 const s=m.effects13
 panel(m.label,m.b.name+'　/　'+m.f+' 楼　/　'+(m.sub==='历政地'?'文科班':'理科班'))
 if(S.grading20?.to===m.id13)markTrack20(m)
 distribute19(m)
 main('课桌与座位',()=>deskPanel(m,d),seat?.id===deskKey(m,d)?'已就座':deskName(d))
 button('模拟考试',()=>examPanel(m,d),subjects(m).join(' · '))
 button('写黑板',()=>writeBoard(m.front14,m.id13,'教室黑板'),'白粉笔')
 button('课堂板书',()=>lessonMenu20(m),unit20(m).name+' · '+unit20(m).entry[0])
 button('窗边绿植',()=>gardenMenu20(m),gardenSeeds20[m.garden20.t][0]+' · '+growthLabel20(m))
 if(av20?.m===m&&av20.on)main('管理投影',()=>projectMenu20(m),'换页 · 关闭')
 else button('教室投影',()=>projectMenu20(m),S.deck20?.id===m.id13?'打开已备课件':'吊装投影仪')
 button('卫生角',()=>cleanPanel20(m),'扫地 · 擦墙 · 拖地')
 if(!seat)button('亲手操作',()=>fittingPanel20(m,d),'去开灯 · 拉窗帘 · 推窗')
 button('班级板报',()=>bulletinMenu20(m),theme20(m)[0])
 button('致二十年后的自己',()=>letter(m,d),deskName(d))
 const a=row()
 for(const [key,on,off] of [['open','关门','开门'],['vent','关窗','开窗'],['lamp','关灯','开灯'],['drape','拉开窗帘','合上窗帘']]){
  button(s[key]?on:off,()=>{setEffect(m,key,!s[key]);close()},'','',a)
 }
 button('全班座位表',()=>seatPanel(m),'44 座')
 homework19(m)
}
function bedInfo(m,n){
 const a=lodgings7(m.b,m),s=n<4?-1:1,j=Math.floor(n%4/2),upper=n%2
 return {x:s*a.X,z:1.007+a.L*.5+j*(a.L+.038),upper,y:upper?1.69:.423,label:(s>0?'左':'右')+(j?'内侧':'外侧')+(upper?'上铺':'下铺')}
}
function bunk(m,n){
 const a=bedInfo(m,n),[x,z]=world(m,a.x,a.z)
 const gaze=a.upper?pointYaw20(m,0,1,0,0):pointYaw20(m,a.x,a.z,0,a.z)
 pose(x,z,level(m)+a.y+.646,gaze,-.19,'bunk',a.label,{m,n,id:m.id13+'.bed.'+n})
}
function bedPanel(m,n){
 const a=bedInfo(m,n)
 panel(a.label,m.b.name+'　/　'+m.label+'　/　'+clockText())
 main(seat?.kind==='bunk'&&seat.n===n?'回到地面':'上床休息',()=>{if(seat?.kind==='bunk'&&seat.n===n){stand();close()}else bunk(m,n)})
 button(a.upper?'换到下铺':'换到上铺',()=>bunk(m,n^1))
 const night=S.minutes<360||S.minutes>=1080
 button('睡觉 · '+(night?'夜间休息':'午休'),()=>sleep(m,n,night),night?'睡到 06:30':'休息 45 分钟')
 button(night?'改为小睡 45 分钟':'睡到早上 06:30',()=>sleep(m,n,!night))
}
function sleepFade20(night){
 locked=true
 const cover=node('div',null,document.body)
 cover.style.cssText='position:fixed;inset:0;background:#0a1e2afc;display:grid;place-items:center;font:24px "Kaiti SC",serif;letter-spacing:.2em;z-index:24;transition:opacity .36s;opacity:0'
 cover.textContent=night?'晚安，明早见。':'午后的校园，安静了一会儿。'
 requestAnimationFrame(()=>cover.style.opacity='1')
 setTimeout(()=>{
  const t=night?(S.minutes<390?390:1830):S.minutes+45
  setTime(t,true);S.energy=night?100:Math.min(100,S.energy+28);store()
  play16('醒来',1.6);cover.textContent=clockText()+'　醒来啦'
  setTimeout(()=>{cover.style.opacity='0';locked=false;setTimeout(()=>cover.remove(),400)},630)
 },820)
}
function lockerPanel(m,n){
 const key=m.id13+'.locker.'+n,info=S.lockers[key]??={open:false}
 const action=()=>{play16('开柜',1.35);snd15('open');syncLocker(key);store();close()}
 panel('储物柜 '+n+' 号',m.b.name+'　/　'+m.label+'　/　'+(n>4?'右侧':'左侧'))
 main(info.open?'关上柜门':'打开柜门',()=>{info.open=!info.open;action()},info.item||'空柜')
 if(info.open){
  if(info.item)button('取出 '+info.item,()=>{bookCount(info.item,1);if(names.includes(info.item)){S.carry19=info.item;S.stow19=false}delete info.item;action()})
  else{p14('选择要存放的物品');const r=row();for(const k in S.bag)button(k,()=>{bookCount(k,-1);info.item=k;action()},'','',r)}
 }
}
function dormPanel(m){
 panel(m.label+' 寝室',m.b.name+'　/　'+stamp())
 node('h3','白漆铁床');const r=row()
 for(let j of [4,5,6,7,0,1,2,3])button(bedInfo(m,j).label,()=>bedPanel(m,j),'','',r)
 node('h3','门口储物柜');const l=row()
 for(let i=1;i<=8;i++)button(i+' 号柜',()=>lockerPanel(m,i),'','',l)
 button(m.effects13.lamp?'关灯':'开灯',()=>{setEffect(m,'lamp',!m.effects13.lamp);close()})
}
const products={'矿泉水':[2,6],'酸奶':[4,12],'面包':[5,18],'苹果':[3,10],'三明治':[8,25]}
function purchase(k,c,energy){
 if(S.cash<c)return notify('校园卡余额不足。请去食堂北门刷卡充值。')
 play16(energy?'吃饭':'收好物品',2.8);S.cash-=c
 if(energy)S.energy=Math.min(100,S.energy+energy)
 else bookCount(k,1)
 store(energy?'已用餐 · 体力 '+S.energy:'已放进书包 · '+k);close()
}
function ceremony(){
 panel('百日誓师','体育馆二楼　/　大礼堂')
 p14('为最后一百天写下一句口号。确认后会出现在主席台大屏上。')
 if(S.writing.pledge)p14('“'+S.writing.pledge+'”')
 main('写下我的口号',()=>editor('我的誓师口号','百日誓师　/　主席台大屏','pledge',32,'长风破浪，未来可期。','',v=>{
  pledge(v);if(v){warp5(70);play16('宣誓',5);bell()}
 }))
 button('站到舞台前',()=>warp5(70))
}
function prayer(){
 editor('挂一张祈福牌','小花园　/　祈福树','wish',28,'愿来日相逢，仍是少年。','',s=>{
  wish(s)
  if(s)tie20()
 })
 if(S.writing.wish)button('轻碰风铃',()=>{close();tie20()},'再读一次愿望')
 button('挑选绳结',ribbonMenu20,cordNames20[S.ribbon20||0])
}
function bag(){
 if(glide20)stowPlane20()
 panel('我的书包','校园卡　¥ '+S.cash+'　/　体力 '+S.energy+'　/　'+clockText())
 cafeBag20()
 shopBag20()
 if(S.pending)main('继续模拟考试',resumePaper,S.pending.title)
 if(S.deck20){const c=rooms.get(S.deck20.id);button('携带课件',()=>{if(c!==here13())goRoom(c);projectMenu20(c)},c.label+' · '+S.deck20.s+' · '+course20[S.deck20.s][S.deck20.n][0])}
 track19()
 markTrack20()
 if(S.run19)homework19(null)
 if(bundle19()||S.stow19&&(S.run19||S.grading20?.seal||S.job19?.state==='bag'||S.bag[S.carry19]))button(S.stow19?'拿在手里':'收进书包',()=>{S.stow19=!S.stow19;store();close()},bundle19()||'教材与印件')
 if(S.hot19)button('保温杯 · 喝水',drink19,S.hot19+' / 3　·　体力 +5')
 button('教学楼索引',()=>directory19(0),'办公室 · 印刷室 · 班级')
 button('自然笔记',gardenBook20,'窗边绿植 · 四种书签')
 if(isSnow20()||duty20().gear>=0||Object.keys(duty20().done).length)button('值日工具与记录',()=>dutyLog20(),toolName20())
 button('手写随记',pages20,'笔袋与画纸　·　'+Object.keys(S.pads20||{}).length+' 页')
 button('课堂笔记',notebook20,(S.notes20?.length||0)+' 条摘录 · 我的书签')
 button('我的课表',()=>timetable19(myClass16(A16.style)),'随堂练习')
 if(S.writing.goal19)button('修改本周目标',()=>editor('本周目标','学生发展处','goal19',96,'写一句目标','note',()=>{}))

 button('折一架纸飞机',gliderDesk20,flightText20())
 button('课后拾光',()=>cardBook20(),pinCount20()+' / 6　·　校园明信片')
 button('一中足迹',journal19,(S.stamps19?.length||0)+' / 7')
 if(S.writing.goal19)p14('本周目标　·　'+S.writing.goal19)
 if(Object.keys(S.books).length||Object.values(S.lockers).some(o=>names.includes(o?.item))||names.some(k=>S.bag[k]||S.loans19?.[k]))
  button('教材去向',bookList19,Object.keys(S.loans19||{}).length?'待归还 · '+Object.keys(S.loans19).join('、'):'查看存放位置')
 button('我的班级和寝室',return16);const items=Object.entries(S.bag)
 if(!items.length)p14('书包空了，去小卖部逛逛吧。')
 for(const [k,n] of items)if(!snackItem25(k))button(k+'　× '+n,()=>{
  if(products[k]){play16([0,1,2,6].includes(stationeryIndex20(k))?'喝水':'吃东西',2.5);S.energy=Math.min(100,S.energy+products[k][1]);bookCount(k,-1);bag();store('体力 '+S.energy)}
  else if(stockKind20(stationeryIndex20(k))===1)writingItem20(k)
  else if(here13()?.kind==='class')seatPanel(here13())
  else traceBook19(k)
 },products[k]?([0,1,2,6].includes(stationeryIndex20(k))?'喝掉':'食用'):names.includes(k)?'课本':'文具')
 const letters=Object.keys(S.writing).filter(x=>x.includes('.desk.'))
 if(letters.length)button('二十年后的信',()=>{
  panel('我的信封','按课桌分别保存')
  for(const k of letters){
   const [id,n]=k.split('.desk.'),m=rooms.get(id),d=m.seats13[+n-1]
   button(m.label+'　'+deskName(d),()=>letter(m,d),S.post20?.[k]?openDate20(S.post20[k])+' · 已盖戳':'打开')
  }
 },letters.length+' 封')
 if(S.exam.length)button('模拟考记录',()=>{
  panel('最近的答卷','保留最近 12 份')
  for(let e of S.exam)button(e.title,()=>review(e),e.right+' / '+e.total+'　'+e.when)
 },S.exam.length+' 份')
 button('调整时间和铃声',dayPanel);button('四季、天气与声音',envPanel15)
 button('保存当前位置',()=>{
  if(fly5||seat||faucet19||!feet4.ground)return notify('请先站到地面上再保存位置')
  S.point=inCar20()||lift20.lock?[lift20.x,Q5.base+Q5.H*(Math.round(lift20.pos)-1),lift20.z+1,pi,-.02]:[p.x,p.y,p.z,yaw5,pitch5];store('已记录当前位置');close()
 },'下次可从书包返回')
 if(S.point)button('回到存档地点',()=>{
  const old=feet4.floor
  feet4.floor=S.point[1]
  const y=height4(S.point[0],S.point[2])
  feet4.floor=old
  if(!isFinite(y)||Math.abs(y-S.point[1])>.42)return notify('旧位置已调整，请在地图中重新选一处落点')

  leave();fly5=false;p.set(...S.point.slice(0,3));feet4.floor=p.y;yaw5=S.point[3];pitch5=S.point[4]
  resetJump4();eye5=p.y+1.6;camera5(0)
 })
 button('导出本地存档',()=>{
  const a=node('a',null,body)
  a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='FC1-V25.3-'+Date.now()+'.json';a.click()
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2400)
 },'包含个人信件')
 button('恢复备份',restorePanel)
 p14(saved?'活动自动存到当前浏览器。清除浏览器数据或移动游戏文件可能导致存档不可见，建议先导出。':'当前浏览器无法保存，请在关闭前导出备份。')
}
function restorePanel(){
 panel('恢复本地存档','支持 V14 至 V25 的个人存档')
 p14('导入会替换当前进度和信件。先在书包里导出一份备份。')
 const f=node('input');f.type='file';f.accept='.json'
 main('确认替换并重新进入',async()=>{
  try{
   const a=f.files[0];if(!a||a.size>3500000)throw Error()
   const d=JSON.parse(await a.text())
   if(!validSave(d))throw Error()
   localStorage.setItem(KEY,JSON.stringify(d));reloading=true;location.reload()
  }catch{notify('请选择有效的校园存档，或检查浏览器存储空间')}
 })
 button('返回',bag)
}

const outsideSeats=[...bench18]
for(let [u,z] of [[57.8,-72.67],[64.94,-77.18]])outsideSeats.push([68.5+(u-61)*45/29.64,z,pi,1.49,'致远楼长椅'])

const dist=(x,z)=>Math.hypot(x-p.x,z-p.z)
const iso17=t=>new Date(t*86400000).toISOString().slice(0,10)
const day17=s=>Date.parse(s+'T00:00:00Z')/86400000
function valid17(a){
 return a&&Number.isInteger(a.start)&&Number.isInteger(a.target)&&a.target-a.start<=999&&a.start>=day17('1877-01-01')&&a.target<=day17('2120-12-31')&&a.target>=a.start&&Number.isInteger(a.at)
}
function exam17(){
 let t=S.count17
 if(!valid17(t)){
  const target=day17(((S.profile16?.finish>=1878&&S.profile16.finish<=2119)?S.profile16.finish:2026)+'-06-07')
  t=S.count17={start:target-100,target,at:S.days}
 }
 let day=Math.min(t.target,t.start+Math.max(0,S.days-t.at))
 return {day,end:t.target,left:t.target-day}
}
function update17(){
 let {left}=exam17()
 if(Z5.last17===left||!Z5.timer17)return
 Z5.last17=left
 const m=Z5.timer17.material,t=m.map,g=t.image.getContext('2d'),w=t.image.width,h=t.image.height
 g.save();g.setTransform(1,0,0,1,0,0);g.shadowBlur=0
 const red=g.createRadialGradient(w/2,h/2,23,w/2,h/2,447)
 red.addColorStop(0,left<=1?'#c1281e':'#751117');red.addColorStop(1,'#300b11')
 g.fillStyle=red;g.fillRect(0,0,w,h)
 g.shadowColor='#ff4a13';g.shadowBlur=15
 if(left<=1){
  ink5(g,'金 榜 题 名',w/2,100,57,'#fff2bc',w-75)
  ink5(g,'马到成功',w/2,287,166,'#ffdf78',w-52,'"Kaiti SC","STKaiti",serif',900)
  ink5(g,left?'明 日 高 考':'今 日 高 考',w/2,437,45,'#fff4ca',w-40)
 }else{
  ink5(g,'距 离 高 考',w/2,134,85,'#ffebaa',w-60)
  ink5(g,left+' 天',w/2,335,177,'#fff2ba',w-80,'"PingFang SC",sans-serif',750)
 }
 g.shadowBlur=0;g.fillStyle='#4002073b'
 for(let y=0;y<h;y+=6)g.fillRect(0,y,w,1.07)
 g.restore();t.needsUpdate=true
}
function countdownPanel17(){
 const {day,end}=exam17()
 panel('高考倒计时','致远楼　 /　楼梯平台')
 const desc=p14('','count17')
 function field(text,t){
  const lab=node('label',text,row()),e=node('input',null,lab)
  e.type='date';e.value=iso17(t);e.min='1877-01-01';e.max='2120-12-31';e.style.marginLeft='1em'
  e.oninput=preview
  return e
 }
 let from=field('校园日期',day),until=field('高考日期',end)
 function values(){return {start:day17(from.value),target:day17(until.value),at:S.days}}
 function preview(){
  const v=values(),n=v.target-v.start
  desc.textContent=valid17(v)?(n===1?'高考前一天 · 马到成功':n===0?'高考当天 · 马到成功':'距离高考还有 '+n+' 天'):'请填写有效日期，间隔为 0 至 999 天。'
 }
 function apply(){
  if(!valid17(values())){preview();return}
  S.count17=values();update17();store();close();notify(desc.textContent)
 }
 const r=row()
 for(let n of [100,30,10,1,0])button(n===1?'高考前一天':n===0?'高考当天':n+' 天',()=>{
  if(!Number.isInteger(day17(until.value)))until.value=iso17(end)
  from.value=iso17(day17(until.value)-n);apply()
 },'','',r)
 p14('选择快捷日期直接更新牌子。也可以编辑两个日期后保存，每过一个校园日自动减一天。')
 main('保存日期',apply)
 preview()
}


function openRank18(s,i){
 const {title,rows,subjects}=report18(s,i)
 panel('龙虎榜　·　'+title,'启凤楼二楼　/　'+(s<0?'西墙':'东墙')+'　/　模拟成绩')
 const nav=row()
 button('上一张',()=>openRank18(s,(i+5)%6),'','',nav)
 button('下一张',()=>openRank18(s,(i+1)%6),'','',nav)
 button(s<0?'看高二榜':'看高一榜',()=>openRank18(-s,i),'','',nav)
 const list=row()
 for(let n=0;n<6;n++)button(reportNames18[n],()=>openRank18(s,n),'',i===n?'primary':'',list)
 const rec=S.exam?.[0]
 if(rec)button('查看我的最近一次答卷',()=>review(rec),rec.title+' · '+rec.right+' / '+rec.total)
 p14('以下均为模拟成绩。点击任意科目可按该科排序，点击总分可恢复总榜。')
 const sheet=node('div')
 sheet.style.cssText='overflow:auto;max-height:42vh;border-radius:9px;border:1px solid #ded6c3'
 function sort(key){
  sheet.replaceChildren();sheet.scrollTop=0
  const table=node('table',null,sheet)
  table.style.cssText='width:100%;min-width:414px;border-collapse:collapse;font-size:13px;text-align:center;font-variant-numeric:tabular-nums;color:#493126;background:#fff8eb'
  const header=node('tr',null,table)
  header.style.cssText='position:sticky;top:0;background:#802e24;color:#fff7e0'
  ;['名次','学号',...subjects,'总分'].forEach((v,k)=>{
   const head=node('th',null,header)
   if(k<2){head.textContent=v;return}
   const b=button(v+(key===k-2?' ↓':''),()=>sort(k-2),'','',head)
   b.style.cssText='display:block;width:100%;min-width:0;min-height:33px;background:transparent;border:none;color:'+(key===k-2?'#ffdd92':'white')+';padding:4px 1px;font-size:13px;text-align:center'
  })
  const value=q=>key===6?q.total:q.scores[key]
  let ordered=rows.slice().sort((a,b)=>value(b)-value(a)),place=1
  ordered.forEach((q,k)=>{
   if(k&&value(ordered[k-1])!==value(q))place=k+1
   const tr=node('tr',null,table)
   if(!(k%2))tr.style.background='#f4e8ce'
   if(place<4)tr.style.color='#af3624'
   for(let n of [place,q.tag,...q.scores,q.total])node('td',String(n),tr).style.padding='6px 1px'
  })
 }
 sort(6)
 main('回到回廊',close)
}

// Indoor activity controllers. All state lives in the local single-player save.
const tween19=new Map()
function changeRoom19(m,k,v){
 const old={door:m.door13.rotation.y,blind:m.shade13.children[0].scale.x,pane:m.panes19[0].w*(1-(m.panes19[0].shift20||0)*.5),progress:0}
 m.effects13[k]=v;S.effects[m.id13]={...m.effects13,...(av20?.m===m&&av20.dim?av20.restore:{})};apply13(m)
 tween19.set(m,old);frameRoom19(m,old,0)
}
function frameRoom19(m,old,t){
 const u=t*t*(3-2*t),st=m.effects13
 const mix=(a,b)=>a+(b-a)*u
 m.door13.rotation.y=mix(old.door,st.open?(m.kind==='class'?-pi:pi):0);sync13(m.door13)
 for(let a of m.shade13.children){a.scale.x=mix(old.blind,st.drape?m.w*.5-.068:.696);sync13(a)}
 for(const t of m.panes19){
  if(t.sash20){shiftSash20(m,t,mix(2-2*old.pane/t.w,st.vent?1:0));continue}
  t.o.scale.x=mix(old.pane,t.w*(st.vent?.5:1))
  t.o.position.x=t.x+t.side*(t.w-t.o.scale.x)*.5
  if(t.handle){t.handle.position.x=t.o.position.x;sync13(t.handle)}sync13(t.o)
 }
 actualShade20(m)
}
function arrive19(m){
 if(m.kind==='class'){goRoom(m);return}
 leave();menu5(false);fly5=false
 const [x,z]=world(m,0,.926)
 p.set(x,level(m),z);feet4.floor=p.y;resetJump4()
 yaw5=m.face<0?0:pi;pitch5=-.06;eye5=p.y+1.6;camera5(0)
}
function directory19(group=2){
 const list=group===0?[Q5,Z5].flatMap(b=>b.rooms.flat().filter(m=>m.service19||m.kind==='water')):classes5.filter(m=>m.grade===group)
 panel('教学楼索引','选择房间直接前往　/　'+list.length+' 间')
 const buttons=row()
 for(let [j,name] of ['处室与水房','高一','高二','高三'].entries())button(name,()=>directory19(j),'',group===j?'primary':'',buttons)
 for(let m of list)button(m.label,()=>arrive19(m),m.b.name+(m.front19?'东翼':'')+' · '+m.f+' 楼'+(m.sub?' · '+m.sub:''))
}
function homework19(m){
 const destination=Q5.rooms.flat().find(q=>q.service19&&q.label==='教务主任处')
 if(S.run19){
  if(m===destination){
   let target=classes5.find(c=>c.id13===S.run19)
   main('交回作业',()=>{
    progress19(5);S.run19=null;S.runDay19=S.days;S.deliveries19=(S.deliveries19||0)+1
    close();play16('放书',1.41);snd15('page');store('已送达教务主任处　·　累计 '+S.deliveries19+' 次')
   },target?.label||'课代表')
  }else button('送作业到教务主任处',()=>arrive19(destination),'启凤楼东翼 · 3 楼　 /　到达后按 E')
 }else if(m?.kind==='class'&&S.runDay19!==S.days){
  button('当一次课代表',()=>{S.run19=m.id13;S.stow19=false;close();play16('读书',1.32);snd15('page');store('带上全班作业，去启凤楼东翼 3 楼教务主任处。书包里可以查看路线。',5200)},'替'+m.label+'送作业')
 }else if(m?.kind==='class')p14('今天的作业已送达　·　累计 '+S.deliveries19+' 次')
}
function office19(m){
 panel(m.label,m.b.name+(m.front19?'东翼':'')+'　/　'+m.f+' 楼')
 homework19(m)
 main('使用办公电脑',()=>{
  const list=targets().filter(o=>o.kind==='screen')
  if(seat?.m===m&&seat.work20!=null)pc19(m,seat.work20);else if(list.length)list[0].fn();else pc19(m)
 },'组卷、备忘录与班级索引')
 if(S.grading20)markTrack20()
 if(typeDesk20&&typeDesk20.m===m)button('结束打字',()=>{endTyping20();close()})
 const idx=staffIndex20(m)
 if(penTray20?.m===m&&penTray20.goal)main('查看抽屉',()=>penBox20(m,penTray20.i),'红笔与评语章')
 else button('拉开文具抽屉',()=>pull20(m,idx),(idx+1)+' 号工位')

 button('从办公室借书',()=>checkout19(m),'教材架')
 if(m.label==='学生发展处'||m.label==='政教处'){
  button('写下本周目标',()=>editor('本周目标','学生发展处　/　本机保存','goal19',96,'这周想完成的一件事','note',()=>{}),S.writing.goal19||'留给自己')
  if(S.writing.goal19)button('完成目标',()=>{S.lastGoal19=S.writing.goal19;delete S.writing.goal19;store();office19(m)})
  if(S.lastGoal19)p14('上次完成　'+S.lastGoal19)
 }
 button('查看学习记录',()=>{
  panel('学习记录','本地模拟考　/　'+stamp())
  const cls=myClass16(A16.style)
  p14(cls.label+'　'+subjects(cls).join(' · '))
  if(!S.exam.length)p14('还没有提交的试卷')
  for(let e of S.exam)button(e.title,()=>review(e),e.right+' / '+e.total+'　'+e.when)
  main('回班练习',()=>{arrive19(cls);examPanel(cls,cls.seats13[A16.style.desk])})
 })
 button('给自己留一张便签',()=>editor(m.label,'办公室备忘　/　本机保存','memo19.'+m.id13,128,'在这里写下要办的事','note',()=>{}),S.writing['memo19.'+m.id13]||'本地保存')
 button('教学楼索引',()=>directory19(0),'处室 · 班级 · 水房')
 button('坐到办公桌旁',()=>{close();sitNear('office')})
}
let faucet19=null
function drink19(){
 if(!S.hot19)return notify('先到启凤楼东翼的水房接水')
 S.hot19--;S.energy=Math.min(100,S.energy+5)
 close();play16('喝水',2.16);store('喝了温水　·　体力 '+S.energy+'　·　还剩 '+S.hot19+' 杯')
}
function waterPanel19(m){
 panel('水房','启凤楼东翼　 /　'+m.f+' 楼')
 if(duty20().gear===2){
  const d=duty20(),c=rooms.get(d.home)
  if(d.wet&&c)main('返回教室',()=>goRoom(c),c.label+'　/　拖把已湿')
  button('涮拖把',()=>wetMop20(m),'低位冷水池',d.wet?'':'primary')
 }
 gardenWater20(m)
 main('接热水',()=>beginWater19(m,false),'保温杯　'+(S.hot19||0)+' / 3')
 button('洗手',()=>beginWater19(m,true),'两边都有洗手台')
 if(S.hot19)button('喝水',drink19,'恢复 5 点体力')
 button('教学楼索引',()=>directory19(0))
}
function beginWater19(m,sink,index){
 if(faucet19||here13()!==m)return
 if(!sink&&S.hot19>=3)return notify('保温杯已经装满了')
 close();releaseInput()
 const [u,v]=m.b.local(p.x,p.z),X=(u-m.x)*m.face,Z=v*m.face-threshold19(m)
 const side=index?.s||(X<0?-1:1)
 const x=sink?side*2.839:index?.x??side*.991,z=sink?index?.z||2.951:5.461
 const [tx,tz]=world(m,sink?side*2.293:x,sink?z:4.956)
 const [midX,midZ]=world(m,clamp(X,-2.021,2.021),clamp(Z,1.19,4.587))
 const stage=group5(m.frame13,x,sink?1.035:1.127,z)
 const stream=part16(stage,0,sink?.057:.258,0,.018,sink?.129:.118,.018,0xb0e1f0,true)
 if(!sink){
  part16(stage,0,.101,0,.123,.199,.123,0x496880,true)
  part16(stage,0,.2,0,.128,.013,.128,0xe7eeed,true)
  part16(stage,0,.209,0,.107,.009,.107,0x91b7c4,true)
  for(let y of [.05,.164])part16(stage,-.079,y,0,.067,.015,.019,0x436578)
  part16(stage,-.107,.109,0,.014,.129,.019,0x436578)
 }
 const at=vec(tx,p.y,tz)
 const yaw=sink?-side*pi/2:0
 stage.visible=false;sync13(stage)
 faucet19={m,stage,stream,sink,path:[vec(midX,p.y,midZ),at],yaw,t:0}
 notify('走向'+(sink?'洗手台':'热水机')+'　·　Esc 取消')
}
function stopWater19(done=false){
 const a=faucet19;if(!a)return
 faucet19=null;a.stage.parent.remove(a.stage)
 if(!done){A16.action='';return}
 if(a.sink){S.wash19=stamp();store('洗好手了　·　'+clockText())}
 else{progress19(0);S.hot19=Math.min(3,(S.hot19||0)+1);store('接好了热水　·　保温杯 '+S.hot19+' / 3　·　按 B 饮用')}
}
function fixtures19(dt){
 fixtureTick20(dt)
 tickHandle20(dt)
 for(let [m,v] of tween19){
  v.progress=Math.min(1,v.progress+dt/.5)
  frameRoom19(m,v,v.progress)
  if(v.progress===1)tween19.delete(m)
 }
 const a=faucet19;if(!a||paused5())return
 if(here13()!==a.m){stopWater19();return}
 if(a.path.length){
  let dst=a.path[0],len=dst.distanceTo(p),step=Math.min(len,dt*2.24)
  const q=p.clone().lerp(dst,len>0?step/len:1)
  if(!isFinite(height4(q.x,q.z))){stopWater19();notify('请从中间过道靠近');return}
  p.copy(q)
  if(len-step<.007)a.path.shift()
  return
 }
 if(a.t===0){play16(a.sink?'洗手':'接热水',2.1);a.stage.visible=true}
 a.t+=dt
 A16.yaw=turn16(A16.yaw,a.yaw,1-Math.exp(-dt*14))
 yaw5=turn16(yaw5,a.yaw,1-Math.exp(-dt*9));pitch5+=(-.48-pitch5)*(1-Math.exp(-dt*8))
 a.stream.scale.x=a.stream.scale.z=.018+.004*sin(a.t*36)
 a.stream.visible=a.t>.28&&a.t<1.91;sync13(a.stream)
 if(a.t>=2.04)stopWater19(true)
}


// Local copy desk. A queued job is an immutable snapshot of the generated questions.
const printTarget19=()=>classes5.find(c=>c.id13===S.job19?.to)
function progress19(code){
 if(!Array.isArray(S.stamps19))S.stamps19=[]
 if(!S.stamps19.includes(code))S.stamps19.push(code)
}
function journal19(){
 panel('一中足迹','个人手册　·　累计完成 '+(S.stamps19?.length||0)+' / 7')
 button('课后拾光',()=>cardBook20(),pinCount20()+' / 6　·　校园明信片')
 for(const [name,sub] of [['接一杯热水','启凤楼每层东翼都有水房'],['借一本课本','去办公室，打开工作台'],['把课本放到课桌','在座位上从书包取出课本'],['完成一次速印','组卷后到启凤楼一层西侧印刷室'],['把试卷发给全班','回到对应教室，发给 44 个座位'],['当一次课代表','从教室送作业到教务主任处'],['写给未来的自己','在任意座位写一封信']].entries()){
  p14((S.stamps19?.includes(name)?'✓　':'○　')+sub[0]+'　 ·　'+sub[1])
 }
 if(S.job19)track19()
 button('按房间查找',()=>directory19(0))
}
function track19(){
 const m=printTarget19(),job=S.job19
 if(!m)return
 if(job.state==='ready')main('前往印刷室',()=>arrive19(printRoom19),job.title+'　·　待印')
 else if(job.state==='tray')main('去取卷',()=>arrive19(printRoom19),'印刷室 · 出纸托盘')
 else if(job.state==='bag')main('带试卷回班',()=>arrive19(m),m.label+' · 44 份　/　按 E 分发')
}
function checkout19(m){
 panel('教材架',m.label+'　/　每科可借一本')
 if(!S.loans19)S.loans19={}
 const catalog=node('div',null,body,'shelf20')
 for(let k of names){
  const loan=S.loans19[k]
  const tile=button((loan?'归还':'借阅')+'《'+k+'》',()=>{
   if(loan&&!S.bag[k])return traceBook19(k)
   bookCount(k,loan?-1:1)
   S.sources20??={}
   if(loan){delete S.sources20[k];delete S.loans19[k];if(S.carry19===k)S.carry19=null}else{S.loans19[k]=m.label;S.sources20[k]=m.id13;S.stow19=false;S.carry19=k;progress19(1)}
   close();snd15('page');play16(loan?'放书':'收好物品',1.15)
   store(loan?'已归还《'+k+'》':'《'+k+'》已放入书包　·　在教室按 E 选择课桌')
  },loan?!S.bag[k]?'查看存放位置':'借自'+loan:'在架','',catalog)
  bookThumbnail20(k,tile)
 }
 button('回自己的座位',()=>{const c=myClass16(A16.style);arrive19(c);seated(c,c.seats13[A16.style.desk])})
}
const symbols19=[
 'M3 4h7v16H3z M10 5h5v15h-5M16 6l4-1 3 14-4 1zM5 8h3m4 0h1',
 'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM9 17h6M17 11h1',
 'M4 4h16v16H4zM4 9h16M10 9v11M4 14h16M7 2v4M17 2v4',
 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 'M4 5h16v14H4zM8 5V3M16 5V3M8 11l3 3 5-5',
 'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4M5 16l3 3',
 'M12 3v9M7 6a8 8 0 1 0 10 0',
 'M3 21h18M5 17V9h3v8zm6 0V3h3v14zm6 0v-5h3v5z'
]
function icon19(parent,i){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path')
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true')
 p.setAttribute('d',symbols19[i]);svg.appendChild(p);parent.prepend(svg)
}
function timetable19(m){
 const sub=subjects(m)
 const day20=(S.days-1)%5
 panel('我的课表',m.label+'　/　周'+cn5(day20+1)+'　'+clockText()+'  '+periodNote20(m))
 const periods=periodTimes20.map(timeLabel20)
 const table=node('div',null,body,'week19')
 for(let d of ['节次','一','二','三','四','五'])node('strong',d,table)
 for(let [j,v] of periods.entries()){
  node('strong',v,table)
  for(let k=0;k<5;k++){
   let s=schoolSubject20(m,k,j)
   button(s,()=>{
    if(s==='体育'){warp5(69);return}
    arrive19(m);seated(m,m.seats13[A16.style.desk])
    if(s==='自习')classPanel(m,seat.d)
    else lessonMenu20(m,unit20(m,s,k,j))
   },'',k===day20&&j===period20()?'primary':'',table)
  }
 }
 p14('选课回座位看本节板书。体育课前往二楼球场。')
}
function study19(s,q=null,ans=null){
 const t=q||shuffled([...pool[s],...S.imports.filter(q=>q.subject===s)])[0]
 if(!t)return
 play16('读书',4)
 panel(s+'随堂练习','自习　/　单题练习不计入模拟考')
 node('h3',t.q)
 for(let [j,text] of t.options.entries()){
  const b=button('ABCD'[j]+'　'+text,()=>study19(s,t,j),ans===null?'':t.answer===j?'正确答案':ans===j?'你的选择':'',ans!==null&&j===t.answer?'primary':'')
  if(ans!==null)b.disabled=true
 }
 if(ans!==null){
  p14((ans===t.answer?'答对了':'再想一想')+(t.why?'\n'+t.why:''))
  main('下一题',()=>study19(s))
 }
 button('看教材与例题',()=>reader20(s),'带插图的课程手册')
 button('读书笔记',()=>editor(s+'笔记','读书页　/　本地保存','study19.'+s,420,'写下记住的公式或一句话','note',()=>{}),S.writing['study19.'+s]?.slice(0,30)||'记下要点')
}
function wrong19(m){
 const qs=[],seen=new Set()
 for(let r of S.exam)for(let [i,q] of r.qs.entries()){
  if(r.picks[i]===q.answer||!subjects(m).includes(q.subject)||seen.has(q.q))continue
  seen.add(q.q);qs.push(q)
 }
 if(!qs.length)return notify('最近 12 份答卷中没有适合本班的错题')
 S.job19={state:'ready',to:m.id13,title:m.label+' · 错题重练',qs:qs.slice(0,12)}
 store();preview19()
}
function desktop19(m,i,k,on){
 const desk=node('div',null,body,'desktop19')
 function app(t,fn,h,j){
  const b=button(t,fn,h,'',desk)
  icon19(b,j);return b
 }
 if(on){
  const c=myClass16(A16.style)
  app('课本借还',()=>checkout19(m),'九科教材',0)
  app('试卷中心',()=>prepare19(c),S.job19?'查看印件':'组卷与速印',1)
  app('我的课表',()=>timetable19(c),c.label,2)
  app('班级索引',()=>directory19(),'三学年 · 60 班',3)
  app('个人手册',journal19,'足迹与任务',4)
  app('批改作业',()=>assignment20(m,i),'当一回小老师',7)
  app('备课便签',()=>staffPost20(m,i),'带到工位上',5)
  app('教室投影',()=>previewLesson20(m,i,c),'选课和演示',2)
  app('写备忘录',()=>editor('工作台备忘','本机保存','pc19.'+k,460,'写下今天的学习任务','note',()=>{}),S.writing['pc19.'+k]?'查看备忘':'本机',5)
 }else{
  desk.classList.add('off19')
  node('span','显示器已关闭',desk)
 }
 const dock=node('div',null,body,'dock19')
 if(on)button('在电脑上打字',()=>keyboard20(m,i),'','',dock)
 const power=button(on?'关机':'开机',()=>{
  S.power19[k]=!on;m.monitors19[i].material=pcSkin19(!on)
  store();pc19(m,i)
 },'','',dock)
 icon19(power,6)
 node('span',on?S.job19?.title||'教学服务已就绪':'待机',dock)
 node('strong',clockText(),dock)
}


function pc19(m,i=0){
 const screen=m.monitors19?.[i],k=m.id13+'-'+i
 S.power19??={}
 const on=S.power19[k]!==false
 panel('教师工作台',m.label+'  /  '+(i+1)+' 号机　·　'+clockText())
 desktop19(m,i,k,on)
}
function prepare19(m){
 if(S.job19&&printTarget19()){
  panel('印件管理',S.job19.title+'　/　44 份')
  track19()
  button('预览题目',preview19)
  button('取消这份印件',()=>{
   panel('取消印件？','这会清除本次待印或未发放的卷子')
   main('保留印件',()=>prepare19(m))
   button('确认取消',()=>{delete S.job19;store();tray19();prepare19(m)})
  });return
 }
 panel('组卷',m.label+'　/　全班 44 份')
 const r=row(),year=node('select',null,r),num=node('select',null,r)
 for(let i=1;i<=3;i++)year.add(new Option('高'+cn5(i),i))
 for(let i=1;i<=20;i++)num.add(new Option(cn5(i)+'班',i))
 year.value=m.grade;num.value=m.num
 year.onchange=num.onchange=()=>prepare19(classes5.find(c=>c.grade==+year.value&&c.num==+num.value))
 p14(m.sub+'　·　按班级分科')
 function send(s,only=false){
  const qs=generate(m,s,only)
  if(!qs.length)return notify('没有适合本班的题目')
  S.job19={state:'ready',to:m.id13,title:m.label+' · '+(s||'综合卷'),qs}
  store();preview19()
 }
 main('六科综合卷',()=>send(null),'每科 2 题')
 if(S.exam.length)button('打印错题重练卷',()=>wrong19(m),'从近 12 份答卷中筛选本班科目')
 for(const s of subjects(m))button(s+'卷',()=>send(s))
 if(S.imports.some(q=>subjects(m).includes(q.subject)))button('只用导入题',()=>send(null,true))
 button('导入本地题库',()=>importPanel(()=>prepare19(m)))
}
function preview19(){
 const job=S.job19
 panel(job.title,'印件预览　·　'+job.qs.length+' 题　/　44 份')
 if(here13()===printRoom19)main('回到速印机',()=>printer19())
 else track19()
 for(let [i,q] of job.qs.entries()){
  p14((i+1)+'. '+q.q);p14(q.options.map((v,j)=>'ABCD'[j]+'. '+v).join('　'))
 }
}
function tray19(){
 for(let [i,s] of printRoom19.trays19.entries())s.visible=S.job19?.state==='tray'&&i===(S.job19.machine||0)
}
function printer19(i=S.job19?.machine??0){
 const job=S.job19
 if(!job||!printTarget19())return prepare19(myClass16(A16.style))
 panel('印刷室',job.title+'　·　'+job.qs.length+' 题')
 if(job.state==='ready')main('印 44 份',()=>{
  job.machine=i;job.state='tray';tray19()
  const sheet=printRoom19.trays19[i]
  sheet.position.z=3.989;sync13(sheet)
  printRoom19.slide19=sheet
  close();snd15('page');play16('推门',1.23);progress19(3)
  store('试卷已印好　·　点击托盘或按 E 取卷')
 },'速印机 '+(i+1))
 else if(job.state==='tray'&&i!==job.machine)main('查看 '+(job.machine+1)+' 号机的托盘',()=>printer19(job.machine),'试卷在另一台速印机上')
 else if(job.state==='tray')main('取走试卷',()=>{
  job.state='bag';S.stow19=false;tray19();close();play16('收好物品',1.4);store('书包中已有 44 份试卷　·　按 B 回到'+printTarget19().label)
 })
 else track19()
 button('预览题目',preview19)
 button('管理印件',()=>prepare19(myClass16(A16.style)))
}
function distribute19(m){
 const job=S.job19
 if(!job||job.state!=='bag'||printTarget19()!==m)return
 main('分发 44 份试卷',()=>{
  if(S.pending?.room===m.id13)return notify('本班还有未交的答卷，请先完成')
  const give=()=>{
   const exam={title:job.title,qs:job.qs}
   S.issued[m.id13]=exam;printPaper(m,exam);delete S.job19;progress19(4)
   close();snd15('page');play16('放书',1.42);store('试卷已放到每一张课桌上　·　点击试卷开始答题')
  }
  if(!S.issued[m.id13])return give()
  panel('替换桌上的试卷？',m.label)
  main('保留原来的卷子',close);button('确认换卷',give)
 },job.title)
}


const focus19=node('div',null,document.body);focus19.id='focus19';focus19.hidden=true
const prompt19=node('span','',focus19)
const small19=new Set(['preview20','tray20','rocker20','string20','letter','paper','shelf','screen','door','locker','threshold','bed','wash','chair','water'])
function kindHidden20(room,obj){return obj.kind==='window'&&room?.effects13?.drape}
function aim19(x=innerWidth*.5,y=innerHeight*.5){
 if(fly5||sports.kind||faucet19)return null
 cam.updateMatrixWorld()
 const origin=cam.position,dir=vec(x/innerWidth*2-1,1-y/innerHeight*2,.5).unproject(cam).sub(origin).normalize()
 const ray=new T.Ray(origin,dir),box=new T.Box3(),hit=vec(),dim=vec(),center=vec()
 let score=Infinity,target=null
 const room=location14().m
 for(let obj of targets()){
  if(behindPanel19(room,obj)||kindHidden20(room,obj))continue
  const {w,h,d,kind,r}=obj
  if(kind==='threshold'&&r>2.65)continue
  center.set(obj.x,obj.y,obj.z)
  box.setFromCenterAndSize(center,dim.set(w,h,d))
  const exact=ray.intersectBox(box,hit)
  if(!exact){
   if(!small19.has(kind))continue
   const pad=Math.min(.127,(mobile?.046:.027)*Math.max(1,r))
   box.expandByScalar(pad)
   if(!ray.intersectBox(box,hit))continue
  }
  const dist=hit.distanceTo(origin)
  if(dist<.082)continue
  const cost=dist+(exact?0:.163)+(kind==='letter'||kind==='paper'||kind==='shelf'?-.087:0)
  if(cost<score){score=cost;target=obj}
 }
 return target
}
function updateAim19(){
 focus19.hidden=true
 if(chin24)return
 if(!hud5||paused5()||!veil.hidden||fly5||sports.kind||faucet19||chore20||latched20||fitUse20||shopping20.run||serving20.run||lift20.lock||film.photo||film.play||E15.photo||pool20.action||glide20)return
 const q=aim19()
 if(!q||q.r>(q.kind==='board'?8:4.87))return
 focus19.style.top=(q.kind==='mirror20'||q.kind==='countdown')?'69%':''
 prompt19.textContent=(mobile?'点击 · ':'Q　')+q.title
 focus19.hidden=false
}
focus19.addEventListener('click',e=>{e.stopPropagation();aim19()?.fn()})


// Take one camera-space snapshot on demand. No mesh picking loop or HUD cost while closed.
const markers19=node('div',null,document.body)
markers19.id='markers19';markers19.hidden=true;campusUI.markers(markers19)
const inspect19=button('看物件',showMarkers19,'','',document.body)
inspect19.id='inspect19'
inspect19.prepend(Object.assign(document.createElement('kbd'),{textContent:'L'}))
inspect19.hidden=true
function hideMarkers19(){
 if(markers19.hidden)return
 markers19.hidden=true;markers19.replaceChildren()
 releaseInput();timer=0
}
function markerKey19(e){
 if(markers19.hidden)return false
 if(!e.repeat){
  if(e.code==='Escape'||e.code==='KeyL')hideMarkers19()
  else if(e.code==='KeyE'){hideMarkers19();choose()[1]()}
  else if(/^(Digit|Numpad)[1-9]$/.test(e.code))markers19.querySelectorAll('.pin19')[Number(e.code.slice(-1))-1]?.click()
 }
 return true
}
function canInspect19(){
 return hud5&&!locked&&!fly5&&!film.photo&&!film.play&&!sports.kind&&!faucet19&&!chore20&&!fitUse20&&!serving20.run&&!shopping20.run&&!latched20&&!lift20.lock&&!paused5()
}
// Test sight lines against cubicle dividers so the back of a panel is not a monitor.
function behindPanel19(m,o){
 if(m?.kind!=='office'||!['screen','shelf','drawer20','post20','stamp20'].includes(o.kind))return false
 const room=(x,z)=>{
  const [u,v]=m.b.local(x,z)
  return [(u-m.x)*m.face,v*m.face-threshold19(m)]
 }
 const [x,z]=room(o.x,o.z),[cx,cz]=room(cam.position.x,cam.position.z)
 for(let j=0;j<=3;j++){
  const slab=deskRow20(j)-.795
  if((slab-z)*(slab-cz)>=0)continue
  const t=(slab-z)/(cz-z)
  if(Math.abs(Math.abs(x+(cx-x)*t)-deskBank20(m))<.611&&o.y+(cam.position.y-o.y)*t<level(m)+1.515)return true
 }
 return false
}
function showMarkers19(){
 if(!canInspect19())return
 const W=innerWidth,H=innerHeight,compact=W<650||H<465
 const index=new Map(),pins=[],at=vec()
 cam.updateMatrixWorld()
 const {m}=location14()
 const state=m?.effects13
 for(const o of targets()){
  if(o.kind==='window'&&state?.drape||behindPanel19(m,o))continue
  const v=at.set(o.x,o.y,o.z).project(cam)
  if(v.z< -1||v.z>1||Math.abs(v.x)>.985||Math.abs(v.y)>.944)continue
  const x=W*(1+v.x)/2,y=H*(1-v.y)/2
  const type=o.kind==='threshold'?'door':o.kind
  const rank=({shelf:1,letter:1,paper:1,screen:1,desk:2,chair:3,bed:2,locker:1,board:2,press:1})[type]||4
  const cost=o.r*.21+v.x*v.x+v.y*v.y*.66
  const key=['bed','screen','press','rank18','door'].includes(type)?type+o.title:type
  if(!index.has(key)||cost<index.get(key).cost)index.set(key,{o,type,x,y,cost,rank})
 }
 releaseInput()
 markers19.hidden=false;focus19.hidden=true
 const actions=({lamp:state?.lamp?'关灯':'开灯',curtain:state?.drape?'拉开窗帘':'合上窗帘',window:state?.vent?'关窗':'开窗',letter:'打开信封',paper:'看试卷',board:'课堂板书',shelf:'借课本',office:'坐下'})
 const counts={}
 const dock=node('div',null,markers19,'tools19')
 const title=node('span','',dock)
 button(m?'房间菜单':'附近活动',()=>{hideMarkers19();choose()[1]()},'','',dock)
 const back=button('返回',hideMarkers19,'','',dock)
 back.focus({preventScroll:true})
 for(const {o,x,y,type} of [...index.values()].sort((a,b)=>a.rank-b.rank||a.cost-b.cost)){
  if(pins.length>=(compact?5:8))break
  if((counts[type]||0)>=(type==='bed'?4:2))continue
  let caption=actions[type]||o.title
  if(type==='shelf'&&o.title.startsWith('阅读'))caption=o.title
  if(type==='desk')caption='课桌 · '+o.title
  if(type==='chair')caption='坐下'
  if(type==='door'&&m?.kind==='class')caption=state.open?'关门':'开门'
  const pin=button(caption,()=>{if(!markers19.hidden){hideMarkers19();o.fn()}},'','pin19',markers19)
  pin.dataset.kind=type
  pin.prepend(Object.assign(document.createElement('b'),{textContent:pins.length+1}))
  pin.title=o.title
  const w=pin.offsetWidth/2,h=pin.offsetHeight/2
  let rect=null
  const dx=x<W*.5?1:-1
  for(const [sx,sy] of [[0,-1],[0,1],[dx,0],[-dx,0],[dx,-1],[-dx,-1],[dx,1],[-dx,1],[0,-2],[0,2],[dx,-2],[dx,2]]){
   const u=clamp(x+sx*(w+25),w+10,W-10-w),v=clamp(y+sy*(h+27),h+11,H-78-h)
   if(Math.abs(x-u)<w+6&&Math.abs(v-y)<h+6)continue
   if(pins.some(r=>Math.abs(u-r.u)<w+r.w+9&&Math.abs(v-r.v)<h+r.h+9||Math.abs(u-r.x)<w+7&&Math.abs(v-r.y)<h+7||Math.abs(x-r.u)<r.w+7&&Math.abs(y-r.v)<r.h+7))continue
   rect={u,v,w,h,x,y};break
  }
  if(!rect){pin.remove();continue}
  pins.push(rect);counts[type]=(counts[type]||0)+1
  const {u,v}=rect
  pin.style.left=u+'px';pin.style.top=v+'px'
  const line=node('i',null,markers19,'leader19')
  line.style.cssText='left:'+x+'px;top:'+y+'px;width:'+Math.hypot(u-x,v-y)+'px;transform:rotate('+Math.atan2(v-y,u-x)+'rad)'
 }
 title.textContent=pins.length?(compact?'点选物件':'点选标签或按数字键'):(compact?'换个角度':'视野内没有物件，走近些再看')
 markers19.onclick=e=>{if(e.target===markers19)hideMarkers19()}
}
addEventListener('resize',()=>{
 if(markers19.hidden)return
 hideMarkers19();showMarkers19()
})

// Borrowed and purchased copies of a given title are interchangeable.
// Only look up real inventory locations, never grant another book on lookup.
function findCopies19(k){
 const result=[]
 for(const [id,title] of Object.entries(S.books)){
  if(k!==title)continue
  const [key,number]=id.split('.desk.'),m=rooms.get(key),desk=m?.seats13?.[+number-1]
  if(!desk)continue
  result.push({label:m.b.name+' · '+m.label,sub:deskName(desk),go(){
   goRoom(m);seated(m,desk);deskPanel(m,desk)
  }})
 }
 for(const [id,info] of Object.entries(S.lockers)){
  if(k!==info?.item)continue
  const [key,number]=id.split('.locker.'),m=rooms.get(key)
  if(m?.kind!=='bed'||!(/^[1-8]$/).test(number))continue
  result.push({label:m.b.name+' · '+m.label,sub:number+' 号柜',go(){
   goRoom(m);lockerPanel(m,+number)
  }})
 }
 return result
}
function traceBook19(k){
 const count=S.bag[k]||0,loan=S.loans19?.[k],copies=findCopies19(k)
 panel('《'+k+'》',loan?'借自'+loan+'　 /　待归还':'我的教材')
 if(count){
  main('带到我的座位',()=>{
   S.carry19=k;S.stow19=false;store()
   const m=myClass16(A16.style),d=m.seats13[A16.style.desk]
   goRoom(m);seated(m,d);deskPanel(m,d)
  },'书包里有 '+count+' 本')
  if(here13()?.kind==='class'){
   const m=here13()
   button('放在本班课桌',()=>seatPanel(m),m.label)
  }
  if(loan)button('回借阅处还书',()=>{
   const m=sourceShelf20(k)
   if(m){arrive19(m);checkout19(m)}else warp5(114)
  },'每科归还一本')
 }
 if(copies.length){
  node('h3','存放位置')
  for(const q of copies)button(q.label,q.go,q.sub+'　›')
  p14('选择一个位置，到现场取回。')
 }else if(!count)p14('没有找到这本教材。')
 button('返回书包',bag)
}
function bookList19(){
 panel('教材去向','书包、课桌与寝室储物柜')
 for(const k of names){
  const count=S.bag[k]||0,placed=findCopies19(k).length
  if(!count&&!placed&&!S.loans19?.[k])continue
  button('《'+k+'》',()=>traceBook19(k),[S.loans19?.[k]?'待归还':'',count?'随身 '+count+' 本':'',placed?'存放 '+placed+' 本':''].filter(Boolean).join(' · '))
 }
 button('返回书包',bag)
}

const liftFloor20=['大厅 · 印刷室 · 教导主任室','龙虎榜 · 学生发展处','教务主任处','政教处','年级办公室','会议室 · 教研室 · 西窗']
function inCar20(){
 const L=lift20
 return !fly5&&Math.abs(p.x-L.x)<1.27&&p.z<=L.z+.026&&p.z>L.z-2.69
}
function liftNear20(){
 const L=lift20
 return L.lock||inCar20()||Math.abs(p.x-L.x)<1.796&&p.z>=L.z-.068&&p.z<L.z+2.942
}
function liftTitle20(f){
 const L=lift20
 return L.lock?L.message:inCar20()?'电梯 · 选择楼层':L.floor===f&&L.open>.9?'电梯已到 · 进轿厢':'客梯 · 呼梯与选层'
}
function liftTargets20(add,f){
 const L=lift20,h=Q5.base+Q5.H*(f-1)
 if(L.lock)return
 if(inCar20()){
  for(const [i,o] of L.buttons.entries()){
   const v=o.position
   add((i+1)+' 楼 · '+liftFloor20[i],L.x+v.x,h+v.y,L.z+v.z,.134,.14,.097,()=>ride20(f,i+1,false),'floor20',3.9)
  }
  add('走出电梯',L.x,h+1.026,L.z-.13,1.35,2.072,.2,()=>ride20(f,f,true),'out20',3.5)
  add('楼层导览',L.x+.934,h+1.456,L.z-.22,.37,.82,.11,()=>liftMenu20(f),'index20',4.2)
 }else if(p.z>L.z-.064&&Math.abs(p.x-L.x)<3.45&&p.z<L.z+3.415){
  add('呼叫电梯',L.x+1.144,h+1.178,L.z+.151,.314,.573,.173,()=>ride20(f,0,false),'call20',3.48)
  add('电梯 · 选择楼层',L.x,h+1.122,L.z,1.724,2.258,.342,()=>liftMenu20(f),'lift20',3.52)
  add('楼层导览',L.x+2.41,h+1.502,L.z+.141,.797,1.343,.144,()=>liftMenu20(f),'index20',4.4)
 }
}
function liftMenu20(f){
 const L=lift20
 if(L.lock)return notify(L.message+'　·　Esc 停靠最近楼层')
 const inside=inCar20(),at=L.floor===f&&L.open>.92
 panel('启凤楼 · 客梯',f+' 楼　/　'+(inside?'轿厢内':at?'门已开启':'电梯停在 '+L.floor+' 楼'))
 const list=node('div',null,body,'liftList20')
 for(let i=Q5.n;i>=1;i--){
  const selected=i===f,tag=selected?'在此层':''
  let b=button(i+' 楼',()=>ride20(f,i,true),liftFloor20[i-1],selected?'primary':'',list)
  if(selected)node('span',inside?'出梯':'当前楼层',b)
  if(!inside&&selected)b.disabled=true
 }
 if(f===Q5.n&&!inside)button('六楼以西',westWindow20,'走廊尽头 · 拍落日')
 if(!inside)button(at?'走进电梯':'只呼梯，自己走进去',()=>ride20(f,at?-1:0,false),'也可直接点楼层乘梯')
 else button('留在轿厢',close,'走向门外即可离开')
}
function showCar20(L,dir=''){
 const n=clamp(Math.round(L.pos),1,Q5.n)
 if(dir+n!==L.screenKey){
  L.screenKey=dir+n
  for(let screen of L.screens)screen.material=levelPlate20(n,dir)
 }
 L.car.position.y=(L.pos-1)*Q5.H;sync13(L.car)
 for(let i=0;i<L.land.length;i++)for(const [k,o] of L.land[i].entries()){
  const x=(k?1:-1)*(.335+(L.floor===i+1?L.open*.685:0))
  if(x!==o.position.x){o.position.x=x;sync13(o)}
 }
 for(const [j,o] of L.cab.entries()){o.position.x=(j?1:-1)*(.335+L.open*.685);sync13(o)}
 for(let [i,btn] of L.buttons.entries()){
  if(!btn.userData.base20)btn.userData.base20=btn.material
  btn.material=L.lock&&L.stop===i+1?tex5('亮灯20'+i,128,128,(a,w,h)=>{
   a.fillStyle='#f0c366';a.fillRect(0,0,w,h);ink5(a,String(i+1),64,63,89,'#132b33')
  }):btn.userData.base20
 }
}
function cancelLift20(manual=false){
 const L=lift20
 if(!L.lock&&!manual)return
 const f=clamp(Math.round(L.aboard?L.pos:L.origin||L.floor),1,Q5.n)
 if(L.aboard||inCar20()||manual){
  p.set(L.x,Q5.base+Q5.H*(f-1),L.z+.877);yaw5=pi;pitch5=-.024;eye5=p.y+1.6
 }
 L.lock=false;L.aboard=false;L.phase='idle';L.floor=L.stop=L.pos=f;L.open=1;L.delay=4.6;L.queue=[]
 feet4.floor=p.y;releaseInput();resetJump4();showCar20(L)
 if(manual)notify('已停在 '+f+' 楼')
}
function ride20(f,target,autoLeave){
 const L=lift20
 if(L.lock||!liftNear20()&&dist(L.x,L.z)>3.522||f<1||f>Q5.n||target>Q5.n||target< -1||seat)return
 if(!feet4.ground)return notify('站稳后再乘梯')
 close();releaseInput();hideMarkers19()
 L.lock=true;L.origin=f;L.stop=target>0?target:f;L.aboard=inCar20();L.queue=[]
 const push=(phase,time,message,start,frame,done)=>L.queue.push({phase,time,message,start,frame,done})
 function walk(x,z,yaw,msg,time){
  let X,Z,a,b
  push('walk',time,msg,()=>{X=p.x;Z=p.z;a=yaw5;b=pitch5},t=>{
   p.x=X+(x-X)*t;p.z=Z+(z-Z)*t
   yaw5=turn16(a,yaw,t);pitch5=b+((z<L.z?.055:-.035)-b)*t
  })
 }
 function doors(open){
  let from
  push(open?'opening':'closing',.665,open?'开门中':'关门中',()=>{
   from=L.open;fx15(284,121,.45,.039,0,true)
  },t=>{L.open=from+((open?1:0)-from)*t;showCar20(L)})
 }
 function travel(dest,withPlayer){
  const src=withPlayer?f:L.floor,dir=dest>src?'↑':'↓'
  push('travel',.874+Math.abs(dest-src)*.516,withPlayer?dir+' 前往 '+dest+' 楼':'呼梯中 · '+dest+' 楼',()=>{
   fx15(134,57,.56,.055,0,true)
  },t=>{
   L.pos=src+(dest-src)*t;showCar20(L,dir)
   if(withPlayer){
    p.y=feet4.floor=Q5.base+(L.pos-1)*Q5.H;eye5=p.y+1.6
    L.message=dir+' '+Math.round(L.pos)+' 楼  /  '+dest+' 楼'
   }
  },()=>{
   L.floor=L.pos=dest;showCar20(L)
   fx15(983,953,.428,.081,0,true);fx15(1941,1910,.242,.018,.007,true)
  })
 }
 if(!L.aboard){
  const dz=L.z+.854
  if(p.z<L.z+.408)walk(p.x,dz,0,'退至候梯线',.39)
  walk(L.x,dz,0,'向电梯靠近',Math.max(.149,Math.hypot(L.x-p.x,dz-p.z)/1.82))
  if(L.floor!==f){
   if(L.open>0)doors(false)
   travel(f,false)
  }
  if(L.floor!==f||L.open<.999)doors(true)
  if(target){
   walk(L.x,L.z-1.868,0,'走进电梯',1.211)
   push('turn',.62,'转向楼层键',()=>{L.aboard=true},t=>{
    yaw5=-Math.PI*t;pitch5=-.035+.064*t
   })
  }
 }else if(target>0){
  walk(L.x,L.z-1.868,pi,'请站稳',Math.max(.216,Math.hypot(L.x-p.x,L.z-1.868-p.z)/1.91))
 }
 if(target>0&&target!==f){
  doors(false);travel(target,true);doors(true)
 }
 if(autoLeave&&target>0)walk(L.x,L.z+1.072,pi,'走出电梯',1.308)
 push('finish',.003,'抵达',null,null,()=>{
  L.phase='idle';L.lock=false;L.aboard=false;L.delay=5.25;L.queue=[]
  showCar20(L);feet4.floor=p.y;resetJump4()
  if(target===-1)return liftMenu20(f)
  if(target===0)return notify('电梯已到　·　走进去按 E 选层')
  S.lift20=(Number(S.lift20)||0)+Number(f!==target)
  store('启凤楼　'+target+' 楼 · '+liftFloor20[target-1]+(inCar20()?'　/　W 走出轿厢':''))
 })
 showCar20(L)
}
function driveLift20(dt){
 const L=lift20
 if(!L.lock){
  if(!L.open||inCar20()||Math.abs(p.z-L.z)<.531&&Math.abs(p.x-L.x)<1.29||!veil.hidden)return
  if((L.delay-=dt)>0)return
  L.open=Math.max(0,L.open-dt*1.52);showCar20(L)
  return
 }
 if(!veil.hidden||!$('panel').hidden||!$('tip').hidden)return
 const q=L.queue[0]
 if(q.elapsed==null){q.elapsed=0;L.phase=q.phase;L.message=q.message;q.start?.()}
 q.elapsed+=dt;q.frame?.(ease16(q.elapsed/q.time))
 if(q.elapsed>=q.time-1e-7){L.queue.shift();q.done?.()}
}


let washing20=null,hygiene20='clean',recentBath20=null
const movingWC20=new Set()
function bathLocal20(m){
 const [x,z]=m.b.local(p.x,p.z)
 return {x:x-m.x,r:z-threshold19(m)}
}
function nearStall20(m){
 const {x,r}=bathLocal20(m)
 return r>3.278?m.locks[clamp(Math.round(x*3/m.w)+1,0,2)]:null
}
function bathTitle20(m){
 const l=nearStall20(m)
 return washing20?'停止'+washing20.name:l?l.locked?'隔间 · 已锁门':'隔间 '+(l.j+1)+' · 门锁与冲水':m.label+' · 洗手台'
}
function bathTargets20(m,loc){
 if(washing20)return
 const {x,r}=bathLocal20(m),W=m.w/2
 if(r<3.28){
  for(let [i,z] of [1.109,2.207].entries())loc('洗手台 '+(i+1),W-.436,.985,z,.632,.647,.689,()=>washAction20(m,'洗手',i),'basin20')
  loc('洗手液',W-.46,1.02,1.653,.209,.346,.217,()=>washAction20(m,'取洗手液'),'soap20')
  loc('烘手机',-W+.212,1.253,1.76,.372,.527,.434,()=>washAction20(m,'烘手'),'dryer20')
  loc('镜前整理',W-.182,1.648,1.661,.127,1.017,2.082,()=>washAction20(m,'照镜子'),'mirror20')
 }else for(let l of m.locks){
  if(r>4.4&&Math.abs(x-l.x)>m.w/6)continue
  if(r<=4.692)loc((l.to?'关闭':'打开')+'隔间 '+(l.j+1),l.x,1.091,4.46,.86,1.81,.166,()=>toggleStall20(l),'stall20')
  else{
   loc(l.locked?'解锁开门':'关门上锁',l.x-.293,1.141,4.482,.349,.389,.191,()=>lockStall20(l),'lock20')
   loc('冲水',l.x,1.186,5.956,.51,.473,.474,()=>flush20(l),'flush20')
  }
 }
}
function bathMenu20(m){
 if(washing20){endWash20(false);return}
 if(m!==here13()){
  panel(m.label,m.b.name+'　/　'+m.f+' 楼')
  main('进入洗手区',()=>arrive19(m),'洗手台 · 镜子 · 烘手机')
  return
 }
 const {r}=bathLocal20(m),l=nearStall20(m)
 panel(m.label,m.b.name+'　/　'+m.f+' 楼　/　'+(!l?'洗手区':'隔间区'))
 if(!l){
  const prim=hygiene20==='wet'?'烘手':hygiene20==='soap'?'洗手':'取洗手液'
  const items=[['取洗手液','按压皂液瓶'],['洗手',hygiene20==='soap'?'搓洗后冲净泡沫':'打开水龙头冲洗'],['烘手','感应烘手机'],['照镜子','看看今天的发型和校服']]
  for(const [k,h] of items)button(k,()=>washAction20(m,k),h,k===prim?'primary':'')
  button('整理发型和着装',()=>{close();editor16(false)},'打开人物衣柜')
  if(S.wash19)p14('最近一次洗手　'+S.wash19)
  p14('从隔墙右侧绕进去可以打开隔间。')
 }else if(r>4.734){
  main(l.locked?'解锁开门':'关门上锁',()=>lockStall20(l),'第 '+(l.j+1)+' 间')
  button('按键冲水',()=>flush20(l))
  if(l.to===0&&!l.locked)button('打开隔间',()=>toggleStall20(l))
 }else{
  for(let q of m.locks)button((q.to?'关闭':'打开')+'隔间 '+(q.j+1),()=>toggleStall20(q),q.locked?'已上锁':q.to?'门已打开':'空闲',q===l?'primary':'')
 }
}
function bolt20(l,on){
 l.locked=on
 l.chip.material=on?tex5('红锁20',256,128,(a,w,h)=>{
  a.fillStyle='#ac4334';a.fillRect(0,0,w,h);ink5(a,'使用中',128,65,64)
 }):l.free
 l.bolt.position.x=on?-.82:-.753;sync13(l.bolt)
}
function toggleStall20(l){
 close()
 if(here13()!==l.m||l.locked)return notify('门已上锁，请从里面解锁')
 const {x,r}=bathLocal20(l.m)
 if(Math.abs(x-l.x)<.761&&r>4.215&&r<4.741)return notify('向前或向后走一步，给门留出位置')
 l.to=l.to?0:1;movingWC20.add(l);play16('推门',.622);snd15('open')
}
function lockStall20(l){
 close()
 const {x,r}=bathLocal20(l.m)
 if(r<4.77||Math.abs(x-l.x)>mWidth20(l))return notify('请先走进隔间')
 const on=!l.locked;bolt20(l,on);l.to=on?0:1;movingWC20.add(l)
 play16('推门',.66);snd15('lamp');notify(on?'已上锁　·　按 E 解锁':'门锁已打开')
}
const mWidth20=l=>l.m.w/6
function flush20(l){
 close()
 if(here13()!==l.m||nearStall20(l.m)!==l||bathLocal20(l.m).r<4.7)return
 if(clock<(l.ready||0))return notify('正在补水')
 l.ready=clock+2.85;play16('开灯',.749)
 snd15('lamp');fx15(780,240,.91,.082,.075);fx15(1540,540,1.25,.052,.441)
 hygiene20='used';notify('冲水完成　·　出门记得洗手')
}
function washAction20(m,name,i=0){
 if(washing20||here13()!==m)return
 const {r,x}=bathLocal20(m)
 if(r>2.804)return notify('先绕到洗手台这一边')
 if(name==='烘手'&&hygiene20!=='wet')return notify('先洗好手，再按烘手')
 const W=m.w/2,hot=name==='烘手',mirror=name==='照镜子'
 const u=hot?-.928:mirror?W-1.275:W-1.074
 const z=hot?1.757:name==='洗手'?(i?2.207:1.109):1.663
 const trail=[]
 for(let [a,b] of [[0,r],[0,z],[u,z]]){
  const [X,Z]=world(m,a,b);trail.push(vec(X,level(m),Z))
 }
 releaseInput();close()
 washing20={m,name,trail,age:0,yaw:hot?-pi/2:pi/2,tilt:mirror?.014:hot?-.593:-.742,total:hot?2.025:mirror?.46:name==='洗手'?2.71:1.096}
 m.tap.position.z=z
 notify(name+'　·　Esc 取消')
}
function endWash20(complete){
 const a=washing20
 if(!a)return
 washing20=null;a.m.tap.visible=false;A16.action=''
 if(!complete)return
 switch(a.name){
  case '烘手':
   hygiene20='clean';S.dried20=stamp();store('手已烘干');break
  case '洗手':
   S.wash19=stamp()
   if(hygiene20==='soap')S.soap20=S.days
   hygiene20='wet';store('洗好手了　·　可以去烘手了');break
  case '取洗手液':
   hygiene20='soap';notify('取到了洗手液　·　打开水龙头冲洗');break
  case '照镜子':
   A16.third=false;A16.yaw=yaw5=pi/2;pitch5=.014
   notify('镜前整理　·　按 E 调整发型和着装');return
 }
 pitch5=-.12
}
function resetBath20(){
 endWash20(false)
 if(!recentBath20)return
 for(let l of recentBath20.locks){bolt20(l,false);l.to=0;movingWC20.add(l)}
 recentBath20=null
}
function updateBath20(dt){
 for(const l of movingWC20){
  l.t=clamp(l.t+dt*(l.to?1:-1)*2.346,0,1)
  l.leaf.rotation.y=ease16(l.t)*pi*.49;sync13(l.leaf)
  if(l.t===l.to)movingWC20.delete(l)
 }
 const q=here13()
 if(q!==recentBath20&&recentBath20)resetBath20()
 if(q?.kind==='bath')recentBath20=q
 const a=washing20
 if(!a||paused5())return
 if(a.m!==q){endWash20(false);return}
 if(a.trail.length){
  const end=a.trail[0],d=p.distanceTo(end)
  const v=p.clone().lerp(end,Math.min(1,dt*2.33/Math.max(.0001,d)))
  if(!isFinite(height4(v.x,v.z))){endWash20(false);return notify('请在洗手台前靠近一些')}
  p.copy(v);if(p.distanceTo(end)<.001)a.trail.shift()
  return
 }
 yaw5=turn16(yaw5,a.yaw,1-Math.exp(-dt*14));pitch5+=(a.tilt-pitch5)*(1-Math.exp(-dt*12))
 if(!a.age){
  if(a.name!=='照镜子')play16(a.name==='取洗手液'?'开灯':'洗手',a.total)
  if(a.name==='洗手'){
   a.m.tap.visible=true;sync13(a.m.tap);fx15(2683,2133,2.34,.067,.217)
  }else if(a.name==='烘手')fx15(119,258,1.822,.082,.102,true)
  else if(a.name!=='照镜子')snd15('lamp')
 }
 a.age+=dt
 if(a.age>=a.total)endWash20(true)
}

const course20={"语文":[["从景物写起","用景物的变化表现时间和心情","午后，窗框的影子慢慢爬过一页纸。","哪一个字让影子动了起来？","“爬”让无形的时间有了缓慢、可见的动作。","window"],["散文里的线索","反复出现的物件可以串起几段记忆","校门口一张车票，抽屉里一张车票。","第二张车票可以承担什么作用？","它可以呼应开头，也可以让回忆回到眼前。","ticket"],["论证与反例","先指出观点的范围，再判断例子是否有效","“早到的同学都在晨读。”","怎样用一个例子反驳这句话？","只要找到一位早到却没有晨读的同学，就能否定“都”。","logic"],["诗歌中的动静","静景和声音并置，读出环境的层次","廊下只余风，纸角轻轻响。","为什么有声音反而显得安静？","细小的翻纸声可以听清，衬托出周围的安静。","leaf"],["记叙的视角","叙述者能知道什么，决定读者看到什么","我只看见他收起了信，没看清落款。","“我”能确定信是谁写的吗？","不能。第一人称的见闻有限，未知部分也留下了悬念。","letter"],["句式与节奏","长句铺展场景，短句改变阅读速度","云压过楼顶，风掀起球网。哨响了。","把最后三字独立成句有何效果？","让声音突然出现，节奏一收，注意力便转到了赛场。","wave"],["词语的分寸","同义词的语气和使用场合并不完全相同","请把“公布”与“透露”放进校报导语。","正式发布成绩时宜用哪一个？","“公布”强调面向公众正式发布，更合适。","book"],["比喻与通感","辨认词语原属哪一种感官经验","下课铃像一串明亮的水珠。","这句话调动了哪两种感觉？","用明亮、成串的视觉形象去描写听到的铃声。","bell"],["古诗中的方位","沿着视线还原远近和高低的转换","白日依山尽，黄河入海流。","上句的视线落在哪里？","王之涣《登鹳雀楼》从远处的山与落日写起。","mountain"],["议论文的分论点","各段从不同角度支持同一中心","阅读可以打开眼界，也可以训练表达。","还能从哪一面补充论述？","可以举批注和辨析的例子，讨论阅读如何培养思考。","logic"]],"数学":[["二次函数的顶点","配方后读出对称轴与最小值","y = x² − 2x − 3 = (x − 1)² − 4","函数图象与 x 轴交于哪两点？","令 y = 0 得 x = −1 或 3，交点为 (−1, 0)、(3, 0)。","curve"],["集合的交与并","交集取共有元素，并集取全部元素","A = {1, 2, 4}     B = {2, 3, 4}","A ∩ B 中有几个元素？","2 和 4 同时属于两集合，交集有两个元素。","venn"],["正弦函数的周期","y = sin(ωx) 的最小正周期为 2π 除以 ω 的绝对值（ω ≠ 0）","y = sin(2x)    一个周期内有一峰一谷","它的最小正周期是多少？","令 2T = 2π，得到 T = π。","sine"],["等差数列","通项由首项与公差决定","a₁ = 3，d = 2，aₙ = 2n + 1","前十项的和是多少？","末项为 21，首尾平均为 12，乘以 10 得 120。","sequence"],["直线与斜率","斜率刻画纵坐标增量与横坐标增量之比","A (1, 2)，B (4, 8)    k = (8−2)/(4−1)","这条直线经过原点吗？","k = 2，代入 A 得 y = 2x，经过原点。","line"],["相互独立事件","两件事同时发生的概率等于各自概率的乘积","独立抛一枚均匀硬币两次","恰好有一次正面朝上的概率？","等可能的四种结果中，正反、反正两种符合，概率为 1/2。","tree"],["指数与对数","底数为正且不为 1，真数必须为正","2³ = 8   ⇔   log₂ 8 = 3","log₂ 32 等于多少？","因为 2⁵ = 32，所以结果为 5。","exponential"],["向量的数量积","夹角为直角时，非零向量的数量积为零","a = (1, 2)     b = (2, −1)","a 与 b 的夹角是多少？","两向量都非零，数量积 1×2 + 2×(−1) = 0，所以夹角为 90°。","vector"],["导数与切线","某点处的导数是该点处切线的斜率","f(x) = x²    f′(x) = 2x","x = 2 处的切线方程是什么？","切点 (2, 4)，斜率 4，故 y − 4 = 4(x − 2)。","tangent"],["古典概型","有限个等可能结果中，计数即可求概率","掷一枚均匀的六面骰子","点数大于 4 的概率是多少？","5 和 6 符合条件，概率是 2/6，也就是 1/3。","dice"]],"英语":[["定语从句","用关系词把补充信息接到先行词之后","The boy who won the race is my friend.","which 可以直接替换 who 吗？","这里修饰人，关系代词在从句中作主语，可用 who 或 that。","book"],["现在完成时","从过去开始，一直持续到现在","I have lived here since 2021.","把起点换成一段时间用哪个介词？","用 for 引出时长，例如 for three years。","timeline"],["非谓语动词","现在分词可表示与主句同时发生的主动动作","Walking home, I saw the moon rise.","是谁在步行？","Walking 的逻辑主语是 I，与主句主语一致。","moon"],["被动语态","把动作的承受者放在句首","We planted a tree last spring.","用 A tree 作主语改写。","A tree was planted last spring. 时间是过去，主语为单数。","leaf"],["校园问路","用地标和方位说明路线","Turn right. The lift is beside the stairs.","beside 在这里表示什么？","在……旁边。也可以用 next to 表示同样的位置关系。","route"],["条件状语从句","一般条件句中，从句用现在时表示将来","If it rains, we will read in the library.","为什么不用 will rain？","条件从句通常用一般现在时，主句用一般将来时。","cloud"],["比较级","比较两个对象时注意基准和比较的范围","Our classroom is brighter than theirs.","theirs 代替的是什么？","这里的 theirs 是名词性物主代词，指 their classroom。","window"],["书信与祝愿","用简洁的祝福结束一封写给朋友的信","I hope your dreams come true.","写一句给未来自己的祝福。","例如 May you always stay curious. 这里的 May 表达祝愿。","letter"],["强调句","It is / was … that … 可突出时间和地点","It was at noon that we met.","这句话强调了什么？","强调时间 at noon。去掉强调结构后为 We met at noon.","bell"],["词义与语境","同一个词也能以不同的词性出现","Please book a seat near the window.","book 在句中是什么词性？","动词，意为预订。名词 book 则常指书。","ticket"]],"物理":[["位移与路程","位移只由初位置与末位置决定","沿操场绕一圈回到起点","位移大小和路程相等吗？","位移为零，路程等于一圈的长度。","track"],["匀变速直线运动","速度时间图象的斜率表示加速度","v₀ = 2 m/s    a = 1 m/s²","4 秒末速度是多少？","v = v₀ + at，代入得到 6 m/s。","vt"],["平抛运动","忽略阻力，水平匀速与竖直自由落体合成","水平初速度 3 m/s，飞行时间为 2 s","水平位移是多少？","水平方向速度不变，x = 3 × 2 = 6 m。","throw"],["力的合成","相互垂直的两个分力构成直角三角形","F₁ = 3 N    F₂ = 4 N    夹角为 90°","合力的大小是多少？","由勾股定理，合力的大小为 5 N。","forces"],["动能的变化","物体的动能与速率的平方成正比","Eₖ = mv² / 2","质量不变，速率变成两倍呢？","变为原来的四倍。增加的部分是原动能的三倍。","curve0"],["电阻的串联","串联电路的电流处处相等","R₁ = 2 Ω    R₂ = 4 Ω    U = 12 V","两个电阻串联时电流多大？","总电阻 6 Ω，由欧姆定律得 I = 2 A。","circuit"],["反射定律","入射角和反射角都以法线为参照","入射光线与镜面成 30°","反射角是多少？","入射角为 60°，反射角也为 60°。","light"],["机械波","波速等于波长和频率的乘积","λ = 0.8 m    f = 5 Hz","传播 12 米需要多久？","波速为 4 m/s，所用时间为 3 s。","sine"],["向心加速度","匀速圆周运动的速度方向时刻变化","a = v² / r","线速度不变，半径加倍会怎样？","在线速度大小保持不变时，向心加速度减半。","circle"]],"化学":[["物质的量","相同物质的质量与物质的量成正比","n = m / M    M(H₂O) = 18 g/mol","36 g 水的物质的量是多少？","用质量除以摩尔质量，得到 2 mol。","water"],["元素周期表","周期序数对应基态原子的电子层数","钠的原子序数为 11，电子分层为 2、8、1","钠位于第几周期？","三个电子层，所以位于第三周期。","atom"],["离子方程式","反应前后原子种类、数目和总电荷都守恒","H⁺ + OH⁻ → H₂O","等量的两种离子结合后带电吗？","氢离子和氢氧根离子按 1 比 1 生成电中性的水分子。","water"],["氧化与还原","结合化合价变化判断电子的得失","Fe²⁺ → Fe³⁺ + e⁻","这个过程属于氧化还是还原？","失去一个电子，铁的化合价升高，属于氧化。","electron"],["分子结构","二氧化碳分子中三个原子在一条直线上","O = C = O","两个碳氧键的夹角是多少？","直线形分子的键角是 180°。","co2"],["同位素","同种元素的原子具有相同的质子数","碳 12 和碳 14 的质子数都等于 6","两者的中子数相差多少？","质量数减去质子数，分别得到 6 与 8，相差 2。","isotope"],["化学平衡","正逆反应仍在进行，速率相等且不为零","密闭体系中某可逆反应达到平衡","各物质的浓度一定相等吗？","浓度保持不变，并不要求彼此相等。","balance"],["物质的分类","从组成入手区分单质、化合物与混合物","氧气、蒸馏水、空气","其中哪一种是混合物？","空气含多种成分。氧气是单质，纯水是化合物。","venn"],["电解质","化合物在水溶液中或熔融时能否电离","NaCl → Na⁺ + Cl⁻","氯化钠晶体中的离子能自由移动吗？","晶体中离子位置相对固定，熔融后才能自由移动。","salt"]],"生物":[["细胞的边界","细胞膜将细胞与外界环境分隔开","磷脂双分子层构成细胞膜的基本支架","所有物质都可以自由通过吗？","细胞膜具有选择透过性，物质的进出受到调节。","membrane"],["绿色植物的叶片","叶绿体中的色素可以吸收光能","叶绿素主要吸收红光与蓝紫光","叶片为何常呈绿色？","绿色光被吸收得较少，较多地反射或透射出去。","leaf"],["食物链","箭头由被取食者指向取食者","草 → 蚱蜢 → 青蛙","青蛙属于第几营养级？","草为第一营养级，蚱蜢和青蛙依次是第二和第三营养级。","chain"],["遗传信息的载体","双链 DNA 中的碱基互补配对","A 与 T 配对，G 与 C 配对","若 A 占 30%，G 占多少？","T 也占 30%，剩下的 40% 由 G 和 C 平分，G 占 20%。","dna"],["群落的垂直结构","植物在垂直方向上的配置形成分层","林冠下依次可见灌木和草本植物","影响森林中植物分层的主要因素是什么？","光照随高度变化，植物对光照的需求也有差别。","forest"],["生态系统中的能量","能量沿食物链流动时逐级递减","上一营养级同化 100 份能量","若传递效率为 15%，下一级同化多少？","下一级从这一营养级同化 15 份能量。","chain"],["物质的跨膜运输","被动运输顺浓度梯度进行","氧气由高浓度一侧向低浓度一侧扩散","自由扩散需要消耗细胞能量吗？","自由扩散依靠分子本身的运动，不需细胞额外供能。","membrane"],["细胞的分工","不同细胞器承担不同的功能","核糖体是合成蛋白质的场所","原核细胞也有核糖体吗？","有。原核细胞没有由核膜包被的细胞核，但有核糖体。","cell"],["种群的概念","同一地点、同一时期、同一种生物的全部个体","校园池塘里所有的鱼","它们一定是同一个种群吗？","未必。池塘里可能生活着多种鱼，种群限定同一物种。","pond"]],"政治":[["价值与使用价值","商品能够满足某种需要的属性是使用价值","一本用于出售的笔记本可以记录知识","“可以记录知识”体现哪种属性？","体现使用价值，描述了这种物品能满足的具体需要。","book"],["实践与认识","实践是认识的来源，认识能反作用于实践","实地测量跑道，再根据结果修改校园图","哪一步可以检验新图是否准确？","回到操场核对图上的距离和位置，在实践中检验认识。","track"],["整体与部分","关注部分之间的联系与相互配合","接力赛既看个人速度，也看交接棒","训练为什么需要安排交接练习？","优化各部分的配合，能够改进整体表现。","chain"],["文化的传承","文化在传承中发展，也在发展中传承","把老校舍的故事制作成数字展览","这件事在哪一方面体现创新？","用新的传播形式呈现已有记忆，使更多人能够参与。","gate"],["具体问题具体分析","同一目标可以根据实际条件选择不同路径","两个班决定各自安排不同的复习进度","制定计划前要了解什么？","先了解具体学情和学习困难，再选择适合的节奏。","logic"],["公共生活中的协商","表达诉求也要倾听不同理由","图书角延长开放时间需要安排值日","如何兼顾更多同学的意愿？","征集需求、讨论可行的轮班表，并试行后再听取反馈。","letter"]],"历史":[["史料与证据","史料的价值和所研究的问题密切相关","老照片、校刊、毕业生的口述","研究旧校门的外观先参考什么？","优先找当时的清晰影像，再用文字和不同角度的照片互证。","gate"],["时间轴上的顺序","先定大致年代，再标注事件间隔","秦统一六国，西汉建立，东汉建立","三者中哪一件最早？","秦统一六国在公元前 221 年，早于汉朝的建立。","timeline"],["丝绸之路","交通路线也连接了技术与文化的传播","从长安过河西走廊通向西域","可以从哪些实物寻找交流的证据？","钱币、织物、器物都可能提供线索，还要结合出土背景。","route"],["科举与教育","隋唐以来，考试选官逐步发展","从家世门第到注重考试成绩","科举对读书人意味着什么？","增加了通过学习与考试获得入仕机会的途径，也影响了教育内容。","book"],["工业革命与交通","蒸汽动力推动了运输方式的变化","蒸汽机车牵引列车，铁路沿线城镇发展","时间成本怎样影响城市间的联系？","行程缩短后，人员和商品可以更频繁地往来。","train"],["地图中的历史","地图上的边界和名称要放回相应的时代","把两张年代不同的城区图叠放","比较前首先要核实哪些信息？","先核对年代、比例尺、方向和图例，避免把制图差异当成变迁。","map"]],"地理":[["等高线与坡度","同图、相同等高距时，线越密坡度越大","两地高差相同，水平距离一长一短","哪一段坡度较大？","高差相同时，水平距离越短，坡度越大。","contour"],["地图比例尺","图上距离与实际距离要先统一单位","比例尺 1∶10 000   图上量得 3 厘米","实际距离有多少米？","3 厘米对应 30 000 厘米，也就是 300 米。","map"],["昼夜交替","地球自转使各地依次经历白昼和黑夜","阳光在同一时刻只能照亮地球的一半左右","昼夜交替的平均周期约有多久？","约一个太阳日，平均为 24 小时。","globe"],["水循环","海水蒸发后，水汽随大气运动到达陆地","水汽输送 → 降水 → 地表径流","河水流入海洋属于哪个环节？","地表径流把陆地上的一部分水输送回海洋。","cloud"],["河流的弯道","一般情况下，凹岸受侵蚀，凸岸易堆积","沿河观察一处弯曲的河道","哪一侧更容易形成沙洲？","弯道内侧的凸岸水流较缓，泥沙容易堆积。","river"],["地方时的换算","同一时刻，经度每相差 15°，地方时相差一小时","东经 120° 地方时为正午","东经 105° 的地方时是几点？","向西差 15°，比东经 120° 早一个小时，地方时为 11 时。","globe"]]}
// Original chalk illustrations for each lesson. Coordinates are in a 640×306 panel.
function diagram20(a,k,r){
 a.save()
 a.lineJoin=a.lineCap='round'
 const W='#ecf0d9',Y='#f6d68e',P='#ffb5a6',B='#a4dcf2',G='#bfdd91'
 function line(svg,color=W,size=3.2,fill=null){
  const p=new Path2D(svg)
  if(fill){a.fillStyle=fill;a.fill(p)}
  a.strokeStyle=color;a.lineWidth=size
  a.save();a.globalAlpha=.86;a.stroke(p);a.translate(1.4*r(),1.6*r());a.globalAlpha=.49;a.stroke(p);a.restore()
 }
 function arc(x,y,u,v,c=W){a.beginPath();a.ellipse(x,y,u,v,0,0,tau);a.strokeStyle=c;a.lineWidth=3.4;a.stroke()}
 function dot(x,y,c=W,n=6){a.fillStyle=c;a.beginPath();a.arc(x,y,n,0,tau);a.fill()}
 function txt(t,x,y,c=W,s=26,max=260){ink5(a,t,x,y,s,c,max,kai,500)}
 function axes(x=121,y=239,yName='y',xName='x'){
  line('M40 '+y+'H589m-18 -8l18 8l-18 8 M'+x+' 272V24m-9 17l9 -17l9 17',W,2.7)
  txt(xName,607,y+11);txt(yName,x-25,34);txt('O',x-22,y+21)
 }
 function wave(cx,y,col,start=0,len=470,flip=1){
  let s=''
  for(let j=start;j<start+len;j+=2)s+=(s?'L':'M')+(cx+j)+' '+(y-flip*88*sin(j*pi/112.5)+r()*1.7)
  line(s,col,4)
 }
 if(k==='curve'||k==='tangent'||k==='curve0'){
  const t=k==='curve'
  axes(t?246:231,t?109:241,k==='curve0'?'Eₖ':'y',k==='curve0'?'v':'x')
  if(t){
   line('M106 34Q320 434 534 34',Y,4)
   line('M320 65v12m0 10v12m0 10v12m0 10v12m0 10v12m0 10v12m0 10v12m0 10v13',B)
   dot(320,234,P);txt('(1, −4)',392,254,P);txt('1',339,94);dot(151,109);dot(489,109)
  }else if(k==='tangent'){
   line('M66 66Q231 416 396 66',Y,4)
   line('M229 275L436 57',B);dot(313.5,197.25,P);txt('(2, 4)',402,205,P)
  }else line('M231 241Q387 243 543 30',Y,4)
 }else if(k==='line'||k==='vt'||k==='exponential'){
  const v=k==='vt';axes(113,243,v?'v':'y',v?'t':'x')
  if(k==='exponential'){line('M42 224C228 218 371 209 425 164 Q501 117 512 28',Y,4);txt('2ˣ',477,66,Y)}
  else {
   line(v?'M113 194L532 42':'M113 243L530 34',Y,4)
   if(v){txt('2',86,193,P);line('M390 95V194H113',B,2);txt('4',393,267)}
   else{dot(209,195);dot(497,51);txt('A',213,161);txt('B',498,28);line('M209 195H497V51',B);txt('Δx',357,216);txt('Δy',529,131)}
  }
 }else if(k==='sine'){
  axes(94,151);wave(94,151,Y);txt('T',204,234,B);line('M94 260H319 M104 250L94 260L104 270 M309 250L319 260L309 270',B)
 }else if(k==='vector'||k==='forces'){
  if(k==='forces'){
   line('M155 245V61m-10 16l10 -16l10 16 M155 245H482m-20 -10l20 10l-20 10',W)
   line('M155 245L482 61m-21 0h21l-10 19',Y,4)
   line('M155 61H482V245',B,2);txt('3 N',111,155);txt('4 N',324,269);txt('F',341,113,Y)
  }else{
   axes(201,186);line('M201 186L272 44m-16 10l16 -10v18',Y,4);line('M201 186L381 276m-9 -14l9 14h-19',B,4)
   txt('a',306,55,Y);txt('b',407,254,B)
  }
 }else if(k==='venn'){
  arc(247,148,146,113,B);arc(391,148,146,113,Y)
  txt('A',134,39,B,31);txt('B',506,39,Y,31)
  for(let [x,y,t] of [[182,143,'1'],[320,105,'2'],[316,179,'4'],[453,148,'3']])txt(t,x,y,W,33)
 }else if(k==='throw'){
  line('M70 66H159V248H590 M158 66H301m-17 -8l17 8l-17 8',W);line('M158 66Q378 66 530 248',Y,4)
  dot(158,66);dot(356,106,Y);dot(530,248,P);txt('v₀',238,34);txt('x',347,273,Y)
 }else if(k==='light'){
  line('M56 249H566 M314 249V37 M76 113L314 249L552 113 M191 166l16 20h-23 M428 190l22 -19l-24 -2',W)
  line('M205 187Q234 123 314 125 Q393 124 416 191',Y);txt('i',252,116,Y,33);txt('r',379,116,Y,33)
  for(let i=0;i<18;i++)line('M'+(71+29*i)+' 250l-12 14',W,2)
 }else if(k==='circuit'){
  line('M99 83H188V59H289V83H347V59H454V83H521V228H337 M303 228H99V83 M303 188V268 M337 204V251 M188 83V107H289V83 M347 83V107H454V83',Y)
  txt('R₁',238,31);txt('R₂',402,31);txt('12 V',321,154,B,35)
 }else if(k==='sequence'){
  axes(92,246,'aₙ','n')
  for(let i=1;i<=8;i++){dot(92+i*57,246-(i*2+1)*11,Y,7);txt(''+i,92+i*57,270)}
 }else if(k==='tree'||k==='logic'){
  line('M121 146L268 79M121 146L268 216 M317 79L470 42 M317 79L470 119 M317 216L470 177M317 216L470 261',W)
  const t=k==='tree'?['起点','Ⅰ','Ⅱ','A','B','C','D']:['论点','依据','检验','事实','道理','举例','反例']
  for(let [i,[x,y]] of [[0,[81,146]],[1,[291,79]],[2,[291,216]],[3,[513,43]],[4,[513,119]],[5,[513,177]],[6,[513,261]]])txt(t[i],x,y,i<3?Y:B,28)
 }else if(k==='atom'||k==='electron'){
  for(let i=1;i<4;i++)arc(320,144,47*i,42*i,i===3?B:W)
  dot(320,144,P,16)
  for(let j=0;j<8;j++)dot(320+94*cos(j*pi/4),144+84*sin(j*pi/4),Y,7)
  for(let i of [-1,1])dot(320+i*47,144,Y)
  dot(461,144,Y,8);txt('e⁻',501,123,Y,34)
 }else if(k==='co2'||k==='water'){
  if(k==='co2'){
   for(let x of [168,320,472]){arc(x,145,43,43);txt(x===320?'C':'O',x,145,x===320?Y:P,50)}
   line('M211 137H277M211 153H277M363 137H429M363 153H429',W,4)
  }else{
   line('M187 196L320 94L453 196',W,5);for(const x of [158,483]){arc(x,218,35,35,B);txt('H',x,218,B,35)}
   dot(320,94,'#375b4e',52);arc(320,94,52,52,P);txt('O',320,94,P,51)
  }
 }else if(k==='salt'){
  for(let j=0;j<3;j++)for(let i=0;i<6;i++){const c=(i+j)%2,x=123+78*i,y=54+83*j;arc(x,y,c?33:28,c?33:28,c?B:Y);txt(c?'Cl⁻':'Na⁺',x,y,c?B:Y,21)}
 }else if(k==='membrane'){
  for(let i=0;i<13;i++)for(let s of wings5){
   let x=73+41*i,y=147+s*68+14*sin(i*.68)
   arc(x,y,16,15,Y)
   for(let k of wings5)line('M'+(x+k*6)+' '+(y-15*s)+'l-3 '+(-20*s)+'l9 '+(-23*s),W,2)
  }
  line('M183 64Q141 115 192 219 Q228 262 246 201 L232 91Q234 54 183 64Z',P,3,'#455e52')
 }else if(k==='dna'||k==='wave'){
  wave(78,152,B)
  if(k==='dna'){
   wave(78,152,Y,0,470,-1)
   for(let i=12;i<462;i+=15){let y=84*sin(i*pi/112.5);line('M'+(78+i)+' '+(152-y)+'v'+(2*y),W,2)}
  }else{line('M71 264H563 M79 49H542',W,2);txt('节奏',564,90,Y)}
 }else if(k==='globe'||k==='cell'||k==='circle'){
  arc(320,151,125,125)
  if(k==='globe'){arc(320,151,56,125,B);arc(320,151,125,31,Y);line('M320 6V292 M172 152H469',W,2);txt('N',352,24);txt('S',352,281)}
  else if(k==='cell'){
   arc(286,170,53,41,P);arc(286,170,12,15,Y)
   for(let i=0;i<22;i++)dot(350+64*cos(i*1.87),114+44*sin(i),B,3)
   line('M286 170L515 223',Y);txt('细胞核',531,254)
  }else{line('M441 148H320m14 -9l-14 9l14 9 M445 148V41m-9 14l9 -14l9 14',Y,4);txt('a',369,123);txt('v',469,65)}
 }else if(k==='track'){
  line('M212 53H441A101 101 0 0 1 441 255H212A101 101 0 0 1 212 53Z',P,6)
  line('M212 76H441A78 78 0 0 1 441 232H212A78 78 0 0 1 212 76Z')
  line('M211 39V97 M283 65H387l-21 -7m21 7l-21 8',Y,3)
  txt('起点',207,18,Y);txt('1 圈',322,151,W,39)
 }else if(k==='isotope'){
  for(const s of wings5){
   const x=321+s*151
   arc(x,127,92,92,B);txt(s<0?'¹²C':'¹⁴C',x,128,Y,48)
   txt('6 p    '+(s<0?6:8)+' n',x,256,W,32)
  }
 }else if(k==='forest'){
  line('M54 259H572',W)
  for(let i of [3,1,4,0,2]){
   const x=110+i*101,h=[179,84,172,75,153][i]
   line('M'+x+' 257v-'+h,Y);arc(x,249-h,68,52,G)
  }
 }else if(k==='leaf'||k==='chain'||k==='pond'){
  line('M131 238Q77 69 407 42L519 34Q460 229 312 220Q249 219 201 197',G,4)
  line('M94 269Q178 203 445 78M190 207L214 121M237 184L310 200M294 150L310 85M333 133L414 153',W,3)
  for(let j=0;j<3;j++)arc(459,240,51+j*40,8+j*10,B)
 }else if(k==='river'||k==='contour'||k==='mountain'||k==='cloud'){
  if(k==='contour'){for(let i=0;i<5;i++){arc(345-i*26,147+i*7,57+i*46,29+i*22,W);txt(''+(500-i*100),336-i*26+62+i*46,125+i*7,Y,16)}}
  else {
   line('M38 221L179 102L247 169L348 58L420 142L480 96L588 222M238 180L306 226M130 145L178 158L200 128M309 100L338 102L355 80L380 94',W)
   line('M71 241H267Q466 218 377 191Q333 175 482 164 M92 268H313Q522 244 422 201Q366 184 482 164',B)
   arc(115,64,30,30,Y)
   if(k==='cloud')line('M426 49Q419 20 469 31Q481 3 515 22Q575 11 567 51Z M450 60l-9 13M484 60l-9 13M519 60l-9 13',B)
  }
 }else if(k==='gate'||k==='window'||k==='moon'){
  line('M131 245H528 M178 245V64H482V245 M178 116H482M265 65V243M395 65V243 M193 86H212 M455 86H474',W,5)
  if(k==='gate'){line('M123 112L168 26H484L538 112 M275 75H381',P,5);txt('凤城一中',326,92,Y,21)}
  else {arc(344,161,29,29,Y);line('M84 209Q93 187 123 207L153 185L175 201M272 205Q328 171 389 203 M438 198Q471 186 533 205',G)}
 }else if(k==='route'||k==='timeline'||k==='map'||k==='train'){
  line('M72 157H553l-19 -10m19 10l-19 10',Y,4)
  for(let i=0;i<4;i++){
   let x=103+i*128
   dot(x,157,W,8);line('M'+x+' 151v-29',W);txt(['A','B','C','D'][i],x,98,B,34)
  }
  if(k==='route'||k==='map'){line('M354 151V57H478 M38 227H296V192H524',B,2);txt('N ↑',564,56)}
 }else if(k==='letter'||k==='ticket'){
  line('M151 44H493V246H151Z M151 44L322 184L493 44 M151 246L280 151 M493 246L366 151',W,4)
  dot(322,178,P,22);txt('信',322,176,W,23)
 }else if(k==='bell'){
  arc(319,145,109,109);line('M319 63V145L386 183 M201 230l-33 25 M436 230l33 25',Y,5)
  for(let j=0;j<12;j++)dot(319+97*cos(j*pi/6),145+97*sin(j*pi/6),B,4)
 }else if(k==='balance'){
  line('M81 100H517l-17 -13M538 159H102l17 13',B,4);txt('正反应',312,71);txt('逆反应',312,208,Y)
 }else if(k==='dice'){
  line('M243 33H449V241H243Z',W,5)
  for(let x of [301,395])for(let y of [96,176])dot(x,y,Y,14)
  dot(348,136,Y,14)
 }else{
  line('M99 57Q238 27 319 87Q414 25 546 57V249Q427 217 319 269Q223 225 99 249Z M319 87V269',W,4)
  for(let i=0;i<5;i++)line('M138 '+(93+28*i)+'q74 -7 136 12 M357 '+(102+28*i)+'q65 -19 147 -14',i===1?Y:B,3)
 }
 a.restore()
}

const chalkInk20=['#f4f1df','#fbe195','#a8ddef','#ffb7a2','#c5e396']
const BG20=new Map()
const dust20=new Map()
// A dry erase film and a sparse chalk veil. Reuse their tiles, vary the phase
// with the lesson and keep full-size lettering rather than downsizing the board.
function dustChalk20(a,r,powder=false){
 if(!dust20.has(powder)){
  const tile=document.createElement('canvas'),w=tile.width=431,h=tile.height=249
  const c=tile.getContext('2d',{willReadFrequently:true})
  const rng=seeded4(powder?60655:81990)
  const img=c.createImageData(w,h),u=new Uint32Array(img.data.buffer)
  if(powder){
   // Irregular edges break up straight digital brushstrokes.
   for(let i=0;i<1591;i++){
    const k=(rng()*(w*(h-3)-5))|0,col=i%4?0x00374524:0x00edf9f4
    const alpha=(i%4?61:17)*(.66+.49*rng())|0
    u[k]=u[k+1]=(alpha<<24)|col
    u[k+w]=u[k+w+1]=((alpha*.63|0)<<24)|col
    if(rng()<.27)u[k+2]=((alpha*.36|0)<<24)|col
   }
  }else for(let i=0;i<u.length;i++){
   const v=rng()-.5
   u[i]=v>0?(Math.round(v*41)<<24)|0x00ffffff:Math.round(-v*100)<<24
  }
  c.putImageData(img,0,0);dust20.set(powder,tile)
 }
 const t=dust20.get(powder)
 a.save()
 a.translate(-Math.floor(t.width*r()),-Math.floor(t.height*r()))
 for(let v=0;v<512+t.height;v+=t.height)for(let u=0;u<2048+t.width;u+=t.width)a.drawImage(t,u,v)
 a.restore()
}
function boardBase20(a,variant=0){
 if(!BG20.has(variant)){
  const canvas=document.createElement('canvas'),w=canvas.width=2048,h=canvas.height=512
  const d=canvas.getContext('2d',{willReadFrequently:true}),r=seeded4(113+variant)
  const fill=d.createLinearGradient(0,0,w,h)
  const palette=[
   ['#1e403b','#385a50','#2f544b','#1d3a35'],
   ['#1a3941','#365354','#2a4b4e','#1e393b'],
   ['#183a2c','#3e5e4d','#294d3d','#1b392d']
  ][variant]
  palette.forEach((c,i)=>fill.addColorStop(i/3,c))
  d.fillStyle=fill;d.fillRect(0,0,w,h)
  for(let j=0;j<590;j++){
   const x=r()*w,y=r()*h,z=r()*257
   d.strokeStyle=j%2?'#f5f4dc08':'#c7d7bb08';d.lineWidth=3+r()*36;d.lineCap='round'
   d.beginPath();d.moveTo(x-90,y);d.bezierCurveTo(x+26,y-29,x+z*.6,y+18,x+z,y-10);d.stroke()
  }
  const shade=d.createLinearGradient(0,0,0,512)
  for(const [n,c] of [[0,'#1018106b'],[.068,'#0409140a'],[.7,'#00000000'],[1,'#0b131260']])shade.addColorStop(n,c)
  d.fillStyle=shade;d.fillRect(0,0,w,h)
  dustChalk20(d,r);BG20.set(variant,canvas)
 }
 a.drawImage(BG20.get(variant),0,0)
}
function chalkBrush20(a,r){
 const text=(t,x,y,H,c=0,width=1830,align='left')=>{
  a.save()
  a.fillStyle=typeof c==='number'?chalkInk20[c]:c
  a.font='550 '+H+'px '+kai;a.textAlign='left';a.textBaseline='middle'
  const parts=Array.from(t),lens=parts.map(q=>a.measureText(q).width+H*.047)
  let w=lens.reduce((p,n)=>p+n,0)
  if(align==='center')x-=Math.min(w,width)*.5
  a.translate(x,y);a.scale(Math.min(1,width/Math.max(1,w)),.916)
  let px=0
  for(let j=0;j<parts.length;j++){
   a.save();a.translate(px,(r()-.5)*H*.064);a.rotate((r()-.5)*.082)
   a.globalAlpha=.866+r()*.132;a.fillText(parts[j],0,0)
   a.globalAlpha=.255;a.fillText(parts[j],1.3,.87);a.restore();px+=lens[j]
  }
  a.restore()
 }
 const line=(x,y,X,Y,c=0,w=2.8)=>{
  a.save();a.strokeStyle=chalkInk20[c];a.lineWidth=w;a.lineCap='round'
  let n=Math.hypot(X-x,Y-y)/8
  for(let i=0;i<2;i++){
   a.beginPath();a.moveTo(x,y)
   for(let j=1;j<n;j++)a.lineTo(x+(X-x)*j/n+r()*2,y+(Y-y)*j/n+r()*2)
   a.lineTo(X,Y);a.globalAlpha=i?.19:.89;a.stroke()
  }
  a.restore()
 }
 return {text,line}
}
function drawNotes20(a,strokes){
 for(let arr of strokes||[]){
  a.lineWidth=4.8;a.lineCap=a.lineJoin='round';a.strokeStyle='#fffef0ee'
  a.beginPath();a.moveTo(arr[0],arr[1]);a.lineTo(arr[0]+.16,arr[1]+.15)
  for(let i=2;i<arr.length;i+=2)a.lineTo(arr[i],arr[i+1])
  a.stroke()
 }
}
function lessonDrawing20(a,m,u,note=true,personal=true){
 const id=m.num+m.grade*23,index=u.index,sel=u.name,entry=u.entry
 const [title,summary,ex,question,answer,key]=entry
 const r=seeded4(495+id*31+index),{text,line}=chalkBrush20(a,r)
 boardBase20(a,(m.grade+m.num+2)%3)
 if(personal&&S.writing[m.id13]){
  a.save();a.translate(595,259);lines14(a,S.writing[m.id13],1092,426,109,kai,'#fffeee',r);a.restore()
 }else{
  // The physical vertical strip crosses the texture around x=1210.
  text(sel,62,72,43,2,131)
  text(title,237,72,58,1,899)
  line(56,115,1147,111,0,2)
  text('◎',62,177,39,2);text(summary,130,176,43,0,1001)
  text('例',65,270,44,1)
  text(ex,132,267,46,0,998)
  line(129,306,Math.min(1121,167+ex.length*37),302,1,2.1)
  text('想一想',64,376,36,3,152)
  text(question,224,377,44,0,908)
  text('课堂随记',67,462,31,2)
  text('第 '+(index+1)+' 讲',301,461,31,0,175)
  const next20=schoolSubject20(m,(S.days-1)%5,period20())
  text(next20==='体育'?'体育课 · 二楼球场':next20==='自习'?'自习 · 整理笔记':'值日组     '+cn5((m.num+S.days+3)%7+1)+' 组',846,461,29,4,296)
 }
 {
  text(m.label,1279,56,42,1,308)
  text(m.sub,1646,56,30,2,158);text('练习  '+(index+1),1841,56,30,0,155)
  line(1279,93,1970,88,0,2.2)
  a.save();a.translate(1288,105);a.scale(1.067,1.106);diagram20(a,key,r);a.restore()
  text(['把思路写在旁边','别忘了检查答案','想一想，再落笔','整理今天的笔记','留一个问题给明天'][id%5],1631,462,29,1,628,'center')
 }
 if(note)drawNotes20(a,S.chalk20?.[m.id13])
 dustChalk20(a,r,true)
}
function chalkSheet20(m,u,personal=true,note=true){
 const s=document.createElement('canvas');s.width=2048;s.height=512
 lessonDrawing20(s.getContext('2d'),m,u,note,personal);s.className='chalkSheet20'
 s.setAttribute('aria-label',m.label+' · '+u.name+' · '+u.entry[0]);return s
}
const seasonsBoard20=[
 ['窗外正好','趁午后的光还在，给远方写封信。','letter','信封藏在课桌上'],
 ['乘风破浪','每一圈，都把终点写成了新的起点。','track','去操场试一次带球'],
 ['池畔来信','水面映着一扇窗，窗里也有人在看风景。','pond','去荷花池找长椅'],
 ['有问有答','先把疑问收进本子，再把答案讲给同桌。','book','读完一章，记一句话'],
 ['青春留影','从白色校门出发，拍下一路经过的光。','gate','找一找正门的校名'],
 ['星空放映','最后一排的窗子，框住一整片黄昏。','moon','把时间调到晚霞'],
 ['去山的那边','朝日光走去，山脊会慢慢显出颜色。','mountain','寻找远处的山'],
 ['绿意值日','一把小扫帚，让一间屋子亮起来。','leaf','教室后面有卫生角'],
 ['下课铃声','课间十分钟，留一点时间听窗外。','bell','试试给自己接杯水']
]
const theme20=m=>seasonsBoard20[(m.num-1+3*(m.grade-1))%seasonsBoard20.length]
function backPaper20(m){
 const [title,blurb,sketch,prompt]=theme20(m),id=seasonsBoard20.indexOf(theme20(m))
 return tex5('班级板报'+id,1024,384,(a)=>{
  const r=seeded4(id*51+482),{text,line}=chalkBrush20(a,r)
  a.save();a.scale(.5,.75);boardBase20(a,(id+1)%3);a.restore()
  line(29,32,998,30,2);line(27,354,995,351,2)
  a.save();a.translate(452,38);a.scale(.863,.92);diagram20(a,sketch,r);a.restore()
  text('黑 板 报',61,79,26,4)
  text(title,61,148,72,1,366)
  text(blurb,59,224,27,0,477)
  text('课间  ·  '+prompt,59,303,27,3,433)
  // A folded-paper emblem, also seen on each collectible.
  a.translate(924,304);a.rotate(-.21)
  line(0,0,61,-24,1,2);line(61,-24,30,22,1,2);line(30,22,13,5,1,2);line(13,5,0,0,1,2)
  line(13,5,61,-24,1,2);line(21,13,61,-24,1,2)
 })
}
let clockFace20=null,clockStamp20=-1,clockBase20=null
function hands20(){
 const v=Math.floor(S.minutes||0)
 if(clockStamp20===v||!clockBase20)return
 clockStamp20=v
 const a=clockFace20.map.image.getContext('2d')
 a.clearRect(0,0,512,512);a.drawImage(clockBase20,0,0,512,512)
 a.lineCap='round'
 for(let [angle,w,len,col] of [[v*tau/720,16,115,'#292e2d'],[v*tau/60,10,178,'#202d31'],[((v*17+8)%60)*tau/60,4,182,'#be492a']]){
  a.save();a.translate(256,256);a.rotate(angle)
  a.strokeStyle=col;a.lineWidth=w;a.beginPath();a.moveTo(0,28);a.lineTo(0,-len);a.stroke();a.restore()
 }
 a.fillStyle='#b23c28';a.beginPath();a.arc(256,256,12,0,tau);a.fill()
 clockFace20.map.needsUpdate=true
}


const periodTimes20=[480,535,610,665,810,865,920,1110]
function period20(){return Math.max(0,periodTimes20.filter(t=>S.minutes>=t).length-1)}
function scheduled20(m,k,j){
 const ss=subjects(m),arts=m.sub==='历政地'
 const first=arts?3+(m.num-16+(m.grade-1))%3:(m.num-1+2*(m.grade-1))%6
 return ss[(first+1+j+[0,2,5,1,4][k%5])%ss.length]
}
function unit20(m,selected=null,k=(S.days-1)%5,j=period20(),ignore=false){
 const pin=ignore||selected?null:S.lesson20?.[m.id13]
 if(!selected&&!pin)while(j>0&&j>=6&&!subjects(m).includes(schoolSubject20(m,k,j)))j--
 const name=selected||pin?.[0]||scheduled20(m,k,j)
 const chapters=course20[name]
 let index=pin?.[1]
 if(index==null){
  let n=0
  for(let q of classes5){
   if(q===m)break
   if(scheduled20(q,k,j)===name)n++
  }
  index=(n+Math.floor((S.days-1)/5)+k+(j+1)%6)%chapters.length
 }
 return {name,index,entry:chapters[index]}
}
function validLessons20(d,plain){
 if(!d)return false
 if(d.lesson20!=null&&(!plain(d.lesson20)||!Object.entries(d.lesson20).every(([id,t])=>{
  const m=rooms.get(id)
  return m?.kind==='class'&&Array.isArray(t)&&t.length===2&&subjects(m).includes(t[0])&&Number.isInteger(t[1])&&!!course20[t[0]][t[1]]
 })))return false
 if(d.chalk20!=null&&(!plain(d.chalk20)||!Object.entries(d.chalk20).every(([id,t])=>
  rooms.get(id)?.kind==='class'&&Array.isArray(t)&&t.length<=128&&t.every(line=>Array.isArray(line)&&line.length>=2&&line.length<=3072&&line.length%2===0&&line.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=(i%2?512:2048)))&&t.reduce((s,l)=>s+l.length,0)<=14700)))return false
 if(d.notes20!=null&&(!Array.isArray(d.notes20)||d.notes20.length>75||!d.notes20.every(t=>typeof t==='string'&&t.length<32)))return false
 return true
}
const boardCache20=new Map()
function setupRoom20(m){
 classHardware20(m)
 const sign=theme20(m)
 m.front14.name=m.label+' · 教学黑板'
 baseBoard.set(m.front14,m.front14.material)
 m.model.traverse(o=>{
  if(o.material?.name==='圆形挂钟'){
   if(!clockFace20){
    clockBase20=o.material.map.image;clockFace20=painted(512,512,()=>{},true);hands20()
   }
   o.material=clockFace20
  }
 })
 m.bulletin20=face5(m.model,m.w/2-.192,1.69,m.d*.5,3.678,1.205,backPaper20(m),-pi/2)
 m.bulletin20.name=m.label+' · '+sign[0]
 setupStyle20(m);sync13(m.model)
}
function setBoard20(m,force=false){
 const u=unit20(m),key=u.name+'|'+u.index+'|'+S.days+'|'+period20()
 if(!force&&boardCache20.get(m)===key&&campusResources.touch(m))return
 boardCache20.delete(m)
 replaceTexture(m.front14,painted(2048,512,a=>lessonDrawing20(a,m,u)))
 boardCache20.set(m,key)
 const paintedBoard=m.front14.material
 campusResources.keep(m,'board',()=>{
  if(m.front14.material===paintedBoard)replaceTexture(m.front14,null)
  boardCache20.delete(m)
 })
 while(boardCache20.size>(mobile?3:6)){
  const old=boardCache20.keys().next().value
  campusResources.release(old)
 }
}
let lastRoom20=null,lastPeriod20=''
function prepareRoom20(){
 scheduleScreens20()
 heroColor20()
 refineLight20()
 if(!inside5||inside5.kind!=='school'||fly5)return
 const m=here13()
 if(m?.kind==='class'){
  hands20()
  m.detailTable20?.()
  const t=S.days+'.'+period20()
  if(lastRoom20!==m||t!==lastPeriod20||!boardCache20.has(m)){
   lastRoom20=m;lastPeriod20=t;setBoard20(m)
  }else campusResources.touch(m)
 }else{
  // Include the room presently seen through an open doorway.
  const b=inside5,[x,z]=b.local(p.x,p.z)
  const rooms=b.rooms[Math.round((feet4.floor-b.base)/b.H)]||[]
  for(const c of rooms){
   if(c.kind!=='class'||!c.effects13.open)continue
   const dz=threshold19(c)-c.face*z
   if(dz>=0&&dz<2.98&&Math.abs(x-(c.x+c.face*c.u))<1.683){
    if(!campusResources.touch(c))setBoard20(c)
    break
   }
  }
 }
}
function personalBoard20(m){
 editor('教室黑板','白粉笔　/　最多四行　/　'+m.label,m.id13,90,'在这里留下你的板书','chalk',s=>{
  inkRehearsal20(m.front14,m,!s,()=>setBoard20(m,true))
 })
 button('查看课堂板书',()=>lessonMenu20(m),'写字后课文仍会保留')
 button('自由手写',()=>handBoard20(m),'笔迹可撤销')
}
function handBoard20(m){
 const u=unit20(m)
 panel('自由手写',m.label+'　/　在黑板上用鼠标或手指画线')
 const base=chalkSheet20(m,u,true,false),c=node('canvas',null,body,'chalkSheet20 chalkPad20'),a=c.getContext('2d')
 c.width=2048;c.height=512;c.setAttribute('aria-label','白粉笔书写板')
 const paths=(S.chalk20?.[m.id13]||[]).map(t=>t.slice())
 let current=null,pts=paths.reduce((n,l)=>n+l.length,0)
 function paint(){a.drawImage(base,0,0);drawNotes20(a,paths)}
 function point(e){
  const b=c.getBoundingClientRect()
  const x=Math.round(clamp((e.clientX-b.left)*2048/b.width,0,2048))
  const y=Math.round(clamp((e.clientY-b.top)*512/b.height,0,512))
  if(!current||current.length>=3072||pts>=14700)return
  if(current.length&&Math.hypot(current[current.length-2]-x,current[current.length-1]-y)<3)return
  current.push(x,y);pts+=2;drawNotes20(a,[current.slice(-4)])
 }
 c.onpointerdown=e=>{
  if(!e.isPrimary||e.button>0)return
  if(paths.length>=128||pts>=14700)return notify('板面已满，先撤销几笔')
  c.setPointerCapture?.(e.pointerId);current=[];paths.push(current);point(e);snd15('chalk')
 }
 c.onpointermove=e=>{if(current&&e.isPrimary)point(e)}
 c.onlostpointercapture=c.onpointercancel=c.onpointerup=()=>{current=null}
 const r=row()
 button('撤销一笔',()=>{if(paths.length){pts-=paths.pop().length;paint()}},'','',r)
 button('清空手写层',()=>{paths.length=0;pts=0;paint()},'','',r)
 main('保存笔迹',()=>{
  S.chalk20??={}
  if(paths.length)S.chalk20[m.id13]=paths;else delete S.chalk20[m.id13]
  if(!S.writing[m.id13]&&paths.length){S.lesson20??={};S.lesson20[m.id13]=[u.name,u.index]}
  close();inkRehearsal20(m.front14,m,!paths.length,()=>setBoard20(m,true));store('已保存本班白粉笔笔迹')
 },'',r)
 paint()
 p14('手写层保存在本机。保存时会固定当前课程，切换板书时笔迹会保留。')
}
function chooseLesson20(m,s){
 panel('更换板书',m.label+'　/　'+m.sub+'　/　分科课程')
 const rr=row()
 for(let name of subjects(m))button(name,()=>chooseLesson20(m,name),'',name===s?'primary':'',rr)
 for(const [index,entry] of course20[s].entries()){
  button(entry[0],()=>lessonMenu20(m,{name:s,index,entry}),'第 '+(index+1)+' 讲')
 }
}
function pinLesson20(m,u=null){
 S.lesson20??={}
 if(u)S.lesson20[m.id13]=[u.name,u.index]
 else delete S.lesson20[m.id13]
 setBoard20(m,true)
 store(u?'已固定到本班黑板':'已跟随课表')
 lessonMenu20(m)
}
const noteId20=u=>u.name+'/'+u.index
function noteLesson20(u){
 S.notes20??=[]
 const id=noteId20(u)
 if(!S.notes20.includes(id))S.notes20.push(id)
 snd15('page');store('已摘录到书包 · 课堂笔记')
}
function lessonMenu20(m,view=null,answer=false){
 const u=view||unit20(m)
 const {name,index,entry}=u
 const head=view?'板书预览':S.lesson20?.[m.id13]?'本班固定板书':periodNote20(m)+' · 随课表更新'
 panel(entry[0],m.label+'　/　'+name+'　/　'+head)
 const sheet=chalkSheet20(m,u,false,!view&&!S.writing[m.id13])
 body.append(sheet)
 const mobileRead=node('div',null,body,'chalkRead20')
 node('p',entry[1],mobileRead);node('p',entry[2],mobileRead)
 if(S.writing[m.id13]){
  p14('黑板正展示你写的粉笔字，清除原文后会显示课堂板书。')
 }
 button('2026 辽宁高考 · 数学',()=>issue(m,seat?.m===m&&seat.d?seat.d:m.seats13[A16.style.desk],'全国Ⅱ卷'),'全国Ⅱ卷 · 到座位上答题')
 const details=node('div',null,body,'lessonSummary20')
 node('strong','想一想',details)
 node('span',entry[3],details)
 if(answer)node('p',entry[4],details)
 const row1=row()
 main(answer?'收起解答':'查看解答',()=>lessonMenu20(m,view,!answer),'',row1)
 button('摘录到笔记',()=>noteLesson20(u),'','',row1)
 if(typeof reader20==='function')button('翻开课本',()=>reader20(name,index,m),'','',row1)
 const row2=row()
 if(view)main('固定这一课',()=>pinLesson20(m,u),'',row2)
 else if(S.lesson20?.[m.id13])button('恢复课表',()=>pinLesson20(m),'','',row2)
 else button('固定这一课',()=>pinLesson20(m,u),'','',row2)
 button('切换课程',()=>chooseLesson20(m,name),'','',row2)
 button('写黑板',()=>personalBoard20(m),'','',row2)
 button('自由手写',()=>handBoard20(m),'','',row2)
 button('投影这一讲',()=>projectMenu20(m,null,u),'','',row2)
}
function bulletinMenu20(m){
 const [title,line,k,prompt]=theme20(m)
 panel(title,m.label+'　/　后墙板报')
 const c=node('canvas',null,body,'bulletin20')
 c.width=1024;c.height=384;c.getContext('2d').drawImage(m.bulletin20.material.map.image,0,0,c.width,c.height)
 p14(line)
 main('课间小事',()=>{
  const id=seasonsBoard20.indexOf(theme20(m))
  if(id===0)return letter(m,nearestDesk(m))
  if(id===3)return lessonMenu20(m)
  if(id===5){close();S.auto=false;setTime(1102,true);store('一起看晚霞')}
  else if(id===7&&typeof cleanPanel20==='function')cleanPanel20(m)
  else warp5([3,68,19,3,0,3,9,3,97+(m.f-1)%7][id])
 },prompt)
 button('查看本班记录',()=>classRecord20(m),'班级荣誉 · 值日 · 考试')
 const target=(m.num-1+2*(m.grade-1))%6
 button('板报角的纸飞机',()=>cardBook20(target),'线索　·　'+pinStory20[target].clue)
 button('给班级留一句话',()=>editor('班级寄语',m.label+'　/　本地保存','board20.'+m.id13,68,'一句话送给这个班','note',()=>writeRear20(m)),S.writing['board20.'+m.id13]||'写在板报上')
 if(S.writing['board20.'+m.id13])p14(S.writing['board20.'+m.id13])
}


// Each class combines two different prints, a club, a timetable and a noticeboard.
const homeroom20=[
 ['年少有为','乘风破浪','早读时光','书'],
 ['脚下有路','心中有光','田径社','跑'],
 ['一池清风','十里荷香','自然笔记','荷'],
 ['多问一次','多想一步','科学小组','思'],
 ['千里之行','始于足下','校园摄影','影'],
 ['抬头看星','低头读书','天文小组','星'],
 ['向山而行','向远方去','地理小组','山'],
 ['一草一木','向光而生','绿植小组','叶'],
 ['轻声入室','静心读书','广播站','声'],
 ['惜时如金','日有所进','数学小组','数'],
 ['春风有信','纸短情长','文学社','信'],
 ['一笔一画','写好今天','书法小组','墨']
]
const classNo20=m=>(m.grade-1)*20+m.num-1
const timeLabel20=v=>String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0')
function schoolSubject20(m,k,j){return j===7?'自习':j===6&&k%2===0?'体育':scheduled20(m,k,j)}
function periodNote20(m){
 const j=period20(),now=S.minutes
 const sub=schoolSubject20(m,(S.days-1)%5,j)
 if(now<480)return now<450?'课前':'早读'
 if(j===7)return now<1260?'晚自习':'已下课'
 if(now<periodTimes20[j]+45)return sub+'课'
 return ['课间','课间操','课间','午休','课间','课间','放学'][j]
}
function skyCard20(i){
 const [title,line,club]=homeroom20[i]
 return tex5('classPoster20'+i,512,1024,(a,W,H)=>{
  const r=seeded4(5927+i)
  const p=[['#80c9c7','#275356','#11474a','#de7d51'],['#d6aa84','#b96843','#72323c','#345c66'],['#8db7c4','#346773','#183748','#e4a14b'],['#8eab8d','#577c67','#304d4b','#d38761']][i%4]
  const grad=a.createLinearGradient(0,44,73,648)
  grad.addColorStop(0,'#fbf1d8');grad.addColorStop(1,p[0])
  a.fillStyle=grad;a.fillRect(0,0,W,H)
  function circle(x,y,R,col){a.fillStyle=col;a.beginPath();a.arc(x,y,R,0,tau);a.fill()}
  circle(150,370,87,p[3])
  for(let k=0;k<3;k++){
   a.beginPath();a.moveTo(-20,1024)
   for(let v=0;v<=31;v++)a.lineTo(v*18,473+k*75+Math.sin(v*(.26+.02*k)+i*2.6+k*5.6)*68+(i%3===1?18*r():6*r()))
   a.lineTo(561,993);a.lineTo(0,H);a.fillStyle=p[k];a.fill()
  }
  if(i===5||i===11||i===6){
   a.save();a.beginPath();a.rect(0,699,512,282);a.clip()
   for(let f=0;f<45;f++)circle(r()*W,612+r()*391,r()*2+1,'#f7e5ca')
   a.restore()
  }else if(i===2||i===7){
   for(let t=0;t<8;t++){
    const x=51+r()*405,y=722+r()*190
    a.fillStyle=t%2?'#fbf7be5a':'#b9d59b';a.beginPath();a.ellipse(x,y,79,21,.065,0,tau);a.fill()
    if(t%3)continue
    for(let k=-2;k<3;k++){
     a.fillStyle=k%2?'#f1a896':'#ffd7be'
     a.beginPath();a.ellipse(x+k*10,y-25,13,32,.461*k,0,tau);a.fill()
    }
   }
  }else if(i===1||i===4){
   for(let j=0;j<4;j++){
    a.strokeStyle='#efdcbc';a.lineWidth=4;a.beginPath()
    a.moveTo(1,-j*28+1012);a.bezierCurveTo(630,877-32*j,457,724-14*j,258,722);a.stroke()
   }
  }else{
   for(let k=0;k<4;k++){
    const x=77+91*k,y=701+r()*177
    a.save();a.translate(x,y);a.rotate(r()*.39)
    a.fillStyle='#ffe7ae';a.fill(new Path2D('M -48 27 L 56 -39 L -8 46 L -12 24 Z'))
    a.fillStyle='#bb9e67';a.fill(new Path2D('M -12 24 L 56 -39 L -39 21 Z'));a.restore()
   }
  }
  for(const [x,t,y] of [[412,title,111],[325,line,191]])for(const [j,c] of [...t].entries())ink5(a,c,x,y+j*86,74,p[2],76,kai,700)
  for(let k=0;k<4;k++){
   let x=65+46*k,y=226-37*k+r()*35
   a.save();a.translate(x,y);a.scale(.9,.9);a.strokeStyle=p[1];a.lineWidth=4;a.beginPath();a.moveTo(-18,-4);a.quadraticCurveTo(-7,-9,1,3);a.quadraticCurveTo(7,-5,20,-8);a.stroke();a.restore()
  }
  a.strokeStyle='#fff5decc';a.lineWidth=3;a.strokeRect(18,18,W-36,H-36)
  ink5(a,club,140,960,32,'#ffebca',225,kai,700);grain5(a,W,H,r,17)
 })
}
function sidePrint20(i){
 const [title,line,club,badge]=homeroom20[i]
 return tex5('classPrint20'+i,1024,256,(a,W,H)=>{
  const dark=['#345468','#823d39','#2b655c','#88522d'][i%4]
  a.fillStyle=dark;a.fillRect(91,42,369,98);a.fillStyle='#ffe5ac';a.fillRect(54,154,311,8)
  ink5(a,title,273,93,71,'#fff4d4',340,kai,800)
  ink5(a,line,670,175,84,dark,369,kai,900)
  a.beginPath();a.arc(911,83,61,0,tau);a.fillStyle='#b44738';a.fill()
  a.strokeStyle='#ffdfa7';a.lineWidth=3;a.beginPath();a.arc(911,83,54,0,tau);a.stroke()
  ink5(a,badge,911,85,64,'#ffefd1',84,kai,900)
  ink5(a,club,262,205,48,dark,284,kai,600)
 },true)
}
function notePrint20(i){
 return tex5('classStrip20'+i,256,768,a=>{
  for(let [t,x] of [[homeroom20[i][0],172],[homeroom20[i][1],70]])[...t].forEach((c,j)=>ink5(a,c,x,96+171*j,87,'#424f50',98,kai,600))
 },true)
}
function tableArt20(m){
 const key='班级课程表20'+m.id13,draw=(a,W,H)=>{
  a.fillStyle='#fbf5e4';a.fillRect(0,0,W,H);a.fillStyle='#30594c';a.fillRect(0,0,W,84)
  ink5(a,m.label+'   /   课程表',256,43,36,'#fff6e5',466)
  for(let [j,c] of ['节次','周一','周二','周三','周四','周五'].entries())ink5(a,c,52+82*j,111,24,'#32594c',72)
  for(let j=0;j<8;j++){
   const y=134+j*45
   a.fillStyle=j%2?'#f0ebd6':'#e2eadd';a.fillRect(13,y,486,44)
   for(let k=-1;k<5;k++)ink5(a,k===-1?timeLabel20(periodTimes20[j]):schoolSubject20(m,k,j),52+(k+1)*82,y+24,k<0?19:25,'#264638',70)
  }
 }
 const material=tex5(key,512,512,draw)
 m.detailTable20=()=>campusResources.timetable(key,material.map,draw)
 return material
}
function writeRear20(m){
 const panel=m.bulletin20,text=S.writing['board20.'+m.id13]
 const old=panel.material
 if(panel.personal20){old.map.dispose();old.dispose()}
 panel.personal20=!!text
 if(!text){panel.material=backPaper20(m);markPaper20(panel);return}
 panel.material=painted(1536,512,(a,W,H)=>{
  a.drawImage(backPaper20(m).map.image,0,0,W,H)
  a.fillStyle='#223f38f5';a.fillRect(671,65,816,386)
  a.strokeStyle='#f4eece87';a.lineWidth=2.7;a.strokeRect(679,73,800,370)
  const r=seeded4(1581),{text:draw}=chalkBrush20(a,r)
  draw(m.label+'  /  寄语',718,121,35,1,679)
  a.translate(1085,275);lines14(a,text,706,236,50,kai,'#fffdef',r)
 });markPaper20(panel)
}
function setupStyle20(m){
 const id=classNo20(m),banner=id%12,slogan=id===0?0:1+Math.floor(id/4)%11
 m.club20=homeroom20[banner][2]
 paintScreen20(m)
 m.model.traverse(o=>{
  if(o.name==='今天也要加油鸭'&&banner)o.material=skyCard20(banner)
  if(o.material?.name==='教室 · 窗边标语'&&banner)o.material=notePrint20(banner)
  if(o.name==='年少有为 · 乘风破浪'&&slogan)o.material=sidePrint20(slogan)
 })
 const chart=face5(m.model,1.935,1.523,.117,.635,.548,tableArt20(m))
 chart.name='本班课表'
 writeRear20(m)
 if(typeof classGarden20==='function')classGarden20(m)
}
function paintScreen20(m){
 const q=m.display20,tex=q.material.map,ctx=tex.image.getContext('2d')
 const k=(S.days-1)%5,j=period20(),now=schoolSubject20(m,k,j)
 const dark=m.sub==='历政地'?'#774539':'#1e5060',light='#f5f3df'
 ctx.fillStyle=dark;ctx.fillRect(0,0,512,320);ctx.fillStyle=light;ctx.fillRect(202,8,301,304)
 ink5(ctx,clockText(),101,69,51,'#fff6dc',184)
 ink5(ctx,m.label,101,149,30,'#f3ebcd',178)
 ink5(ctx,m.sub,101,202,30,'#ebefdd',178)
 ink5(ctx,'周'+cn5(k+1)+' · '+periodNote20(m),101,271,24,'#c7dadc',184)
 for(let i=0;i<8;i++){
  let y=17+i*36
  const active=j===i
  ctx.fillStyle=active?'#dbbb78':i%2?'#dbe2d5':'#edeedb';ctx.fillRect(210,y,284,35)
  ink5(ctx,timeLabel20(periodTimes20[i]),290,y+18,24,dark,134)
  ink5(ctx,active?now:schoolSubject20(m,k,i),411,y+18,27,dark,146)
 }
 tex.needsUpdate=true
}
function scheduleScreens20(){
 const b=inside5
 if(!b||b.kind!=='school'||fly5)return
 const f=Math.round((feet4.floor-b.base)/b.H)
 const k=Math.floor(S.minutes)+S.days*1440
 for(let m of b.rooms[f]||[]){
  if(!m.display20||m.displayKey20===k)continue
  const [x,z]=world(m,m.display20.position.x,-.17)
  if(Math.abs(z-p.z)>4||Math.abs(x-p.x)>10)continue
  m.displayKey20=k;paintScreen20(m)
 }
}
function hallwayDisplay20(m,add){
 if(!m.display20)return
 const [x,z]=world(m,m.display20.position.x,-.179),[u,v]=m.b.local(p.x,p.z)
 if(v*m.face>=threshold19(m))return
 add(m.label+' · 今日课表',x,level(m)+1.425,z,.654,.469,.064,()=>timetable19(m),'today20',2.26)
}
function classRecord20(m){
 const total=(S.marked20||[]).filter(a=>a.to===m.id13).length
 const count=[1,2,4].filter(x=>duty20().done[m.id13]&x).length
 panel(m.label+' · 班级记录',m.club20+'　/　'+m.b.name+'　/　'+m.f+' 楼')
 p14('今日值日　'+count+' / 3　　收到批阅作业　'+total+' 份')
 button('看看本周课表',()=>timetable19(m),m.sub)
 if(total)button('领回作业',()=>{panel('批阅作业',m.label);for(let t of S.marked20)if(t.to===m.id13)button(deskName(m.seats13[t.index]),()=>reviewSlip20(t,!t.taken),t.subject+' · '+t.seal)})
 button('到卫生角',()=>cleanPanel20(m),'取用清洁工具')
 if(typeof gardenMenu20==='function')button('照料窗边绿植',()=>gardenMenu20(m))
 button('看班级板报',()=>bulletinMenu20(m))
}

// Local axes of the shelf. Faces the classroom (-x); +x runs toward the window.
const gardenSeeds20=[
 ['矮向日葵','向光','数一数花盘边缘的舌状花。','把今天的太阳夹进书里。','#e7a33a','#733d21',0xc28049],
 ['波斯菊','迎风','侧着看花序，花瓣顶端有小缺口。','下课风一吹，窗台就有春天。','#df788d','#9b455b',0x457771],
 ['小番茄','夏日','黄色小花和青果会同时出现在枝条上。','第一颗红果，留给今天的值日生。','#cd4430','#723628',0xb2543a],
 ['草莓','初甜','红色表面上那些小点，才是它的果实。','春天的第一口甜，是等来的。','#c73851','#932c4a',0xb7865b]
]
function classPlant20(t,phase){
 return prefab5('窗边盆栽20.'+t+'.'+phase,()=>{
  const rng=seeded4(179+t*349),stalk=0x517e40
  const ellipse=(x,y,z,a,b,d,c,ry=0,rx=0,rz=0,detail=0)=>add(balls[detail],x,y,z,a,b,d,c,ry,rx,rz)
  const color=[0x688938,0x4b7e46,0x5d9636,0x39744a][t]
  function leaf(x,y,z,rot,length,lift,i){
   const v=vec(sin(rot),0,cos(rot)),d=length*.51,c=i%2?color:0x84a747,w=length*(t===1?.113:t===2?.275:.421)
   const X=x+v.x*d,Y=y+d*lift,Z=z+v.z*d
   rod5(x,y,z,X,Y,Z,.0038,stalk,5)
   ellipse(X,Y,Z,w,.0082,d,c,rot,-Math.atan(lift),.26*sin(i*2.33),1)
   const tip=vec(x+v.x*length*.941,y+.005+length*.946*lift,z+v.z*length*.941)
   rod5(x,y+.008,z,tip.x,tip.y,tip.z,.0016,0xadc667,4)
   if(t===1||t===2)for(let s of wings5){
    let r=rot+s*.727
    ellipse(X+sin(r)*d*.431,Y+.009,Z+cos(r)*d*.431,w*.724,.0067,d*.61,c,r,-.25)
   }
  }
  function bloom(x,y,z,r,n,petals,core,angle){
   for(let i=0;i<n;i++){
    let u=tau*i/n+angle
    ellipse(x+r*.66*sin(u),y+r*.66*cos(u),z-.006+rng()*.006,r*(n>10?.178:.35),r*.462,.0093,petals[i%2],0,.16,-u,1)
   }
   ellipse(x,y,z,r*.455,r*.451,.014,core,0,0,0,1)
   for(let j=0;j<15;j++){
    let u=j*2.399,v=r*.376*Math.sqrt(j/15)
    ellipse(x+sin(u)*v,y+cos(u)*v,z+.012,r*.071,r*.072,.005,j%3?0xe6b13c:0xd08618)
   }
  }
  const h=([.477,.329,.409,.152][t])*(phase===0?.43:phase===1?.76:1)
  let n=phase?8:4
  for(let i=0;i<n;i++){
   let v=i/n,h0=v*h,h1=(v+1/n)*h,x=.019*sin(v*4),X=.019*sin((v+1/n)*4)
   rod5(x,h0,0,X,h1,0,t===1?.0047:.0072,stalk,7)
   const u=i*2.4+.48*t,l=(.139+.041*rng())*(1-.316*v)*(phase?.94:.72)
   leaf(x,h1,0,u,l,t===3?.245:.389-.219*v,i)
  }
  if(!phase)return
  const stems=t===0?1:t===3?3:4
  for(let i=0;i<stems;i++){
   const top=i===0,u=2.42*i+1.94,y0=top?h:h*(.399+i*.092),x=top?-.0143:.146*cos(u)
   let z=top?.044:.051+.104*sin(u)
   const y=t===3?.118+.047*cos(u):top?h+.035:h*(.544+i*.118)
   const open=phase>=3||phase===2&&top||t>=2&&phase===2
   rod5(top?-.014:.011,y0,0,x,y,z,.0048,stalk,6)
   if(!open){
    ellipse(x,y,z,.026,.033,.019,0x90ab47,0,0,0,1)
    ellipse(x,y+.014,z,.019,.025,.019,t===0?0xf7c939:0xeb9fa8,0,0,0,1)
    continue
   }
   if(t===0||t===1){
    bloom(x,y,z,t===0?.12:top?.076:.06,t===0?18:8,t===0?[0xffcf37,0xf5b721]:[0xe36b90,0xf797a9],t===0?0x684024:0xf7ba45,u)
   }else if((phase===2&&i%2===0)||(phase===3&&i===1)){
    bloom(x,y,z,.037,5,t===2?[0xf7be35,0xf3d350]:[0xfff7df,0xfff9ee],0xf2ab31,u)
   }else{
    const ripe=phase===3&&i!==2,b=t===2?.04:.033
    const red=ripe?(t===2?0xe55230:0xce2846):0xa9c94e
    const Y=y-.035
    ellipse(x,Y,z,b,t===2?b:.041,b,red,0,0,0,1)
    if(t===3){
     ellipse(x,Y-.022,z,.024,.034,.024,red,0,0,0,1)
     for(let j=0;j<24;j++){
      const v=2.4*j,k=1-2*j/24,d=Math.sqrt(1-k*k)*b
      ellipse(x+sin(v)*d,Y+k*.04,z+cos(v)*d,.0023,.0045,.0021,0xffd883)
     }
    }
    for(let a=0;a<5;a++)ellipse(x,y,z,.011,.005,.029,0x5a893a,a*1.256)
   }
  }
 })
}
function gardenShelf20(t){
 return prefab5('小花架20.'+t,g=>{
  for(let s of wings5)for(let j of wings5){
   box(.264*s,.389,.141*j,.041,.753,.041,0x6f4832)
   box(.264*s,.056,.141*j,.047,.091,.047,0x53433b)
  }
  for(let y of [.239,.741])for(let k=-2;k<=2;k++)box(0,y,k*.078,.644,.038,.074,[0x98643c,0xac794c,0xb78551,0xb57c43,0x9b6a40][k+2])
  for(let i=0;i<4;i++)box(-.115,.279+i*.041,.035,.292,.035,.216,[0x3b776e,0xae6543,0xe4cfad,0x6d9954][i],.074*sin(i*2))
  cyl(.182,.327,-.013,.082,.081,.136,0x85916b,18)
  const c=gardenSeeds20[t][6]
  cyl(0,.784,.006,.171,.166,.045,0x82593d,28)
  cyl(0,.793,.006,.161,.158,.038,0x693e2c,28)
  cyl(0,.905,0,.152,.115,.209,c,28)
  for(let y of [.833,.878,.977])cyl(0,y,0,.119+(y-.793)*.202,.119+(y-.793)*.202,.008,0xd9bf8c,28)
  cyl(0,1.003,0,.162,.161,.031,c,32)
  cyl(0,1.017,0,.147,.149,.009,0x533826,30)
  for(let k=0;k<34;k++){
   const u=2.4*k,d=.138*Math.sqrt(k/35)
   add(balls[0],sin(u)*d,1.021,cos(u)*d,.012,.009,.015,[0x583e2c,0x795340,0x765c44,0x4c382b][k%4])
  }
  box(0,.702,.186,.406,.124,.016,0x97734b)
  text5(g,gardenSeeds20[t][0],0,.702,.196,.382,.103,'#fff2d4','#395a49')
 })
}
function classGarden20(m){
 const t=(classNo20(m)+m.grade-1)%4
 const root=group5(m.model,m.w*.5-.324,.005,m.d-.665,-pi*.5)
 root.name=m.label+' · '+gardenSeeds20[t][0]
 root.add(gardenShelf20(t))
 m.garden20={root,t}
 renewPlant20(m)
}
function renewPlant20(m){
 const {root,t,plant}=m.garden20
 const n=S.flowers20?.[m.id13]?.stage||0
 if(plant)root.remove(plant)
 const leaf=m.garden20.plant=fix5(root,classPlant20(t,n),0,1.023,0)
 leaf.name=gardenSeeds20[t][0]+' · '+n
 sync13(root)
}

function validGardens20(d,plain){
 if(!d)return false
 const dict=d.flowers20
 if(d.can20!=null&&(!Number.isInteger(d.can20)||d.can20<0||d.can20>3))return false
 if(d.window20!=null&&rooms.get(d.window20)?.kind!=='class')return false
 if(dict==null)return true
 return plain(dict)&&Object.entries(dict).every(([k,a])=>rooms.get(k)?.kind==='class'&&plain(a)&&
  Number.isInteger(a.stage)&&a.stage>0&&a.stage<4&&Number.isInteger(a.last)&&a.last>=1&&a.last<=d.days&&
  (a.pressed==null||typeof a.pressed==='boolean'&&a.stage===3))
}
function growthLabel20(m){
 const i=S.flowers20?.[m.id13]?.stage||0,s=m.garden20.t
 return ['幼苗','舒叶',s>=2?'坐果':'初花',s>=2?'成熟':'盛开'][i]
}
function gardenMenu20(m){
 const a=S.flowers20?.[m.id13],i=a?.stage||0,t=m.garden20.t,entry=gardenSeeds20[t]
 const today=a?.last===S.days,tag='leaf20.'+m.id13
 panel(m.label+'的'+entry[0],'窗边观察　/　'+growthLabel20(m)+'　/　水壶 '+(S.can20||0)+' 份')
 const panel20=node('div',null,body,'sprout20')
 gardenStamp20(t,panel20,i===3)
 const note=node('div',null,panel20)
 node('strong',i===3?entry[3]:today?'今天浇过水了。':'给它一点水，看看有什么变化。',note)
 node('p',i>=2?entry[2]:'每个校园日可以浇一次水，照料三天后收一张植物书签。',note)
 if(i<3&&!today&&S.can20)main('给'+entry[0]+'浇水',()=>tend20(m),'走到窗边')
 if(i===3&&!a.pressed)main('夹进自然笔记',()=>{
  a.pressed=true;snd15('page');store('收到了「'+entry[1]+'」植物书签')
  gardenBook20()
 },'领取「'+entry[1]+'」书签')
 if((S.can20||0)<3&&i!==3&&!today)button('去水房装水',()=>{
  S.window20=m.id13;store();warp5(97+Math.min(6,m.f-1));notify('到了东翼水房　·　按 E 装一壶凉水')
 },'东翼 '+m.f+' 楼 · 用凉水')
 button('写观察记录',()=>editor('窗边观察',m.label+' · '+entry[0]+'　/　'+stamp(),tag,720,'今天，它长出了……','note',()=>{}),S.writing[tag]?.slice(0,25)||'记下它的变化')
 if(S.writing[tag])p14(S.writing[tag])
 button('走近看看',()=>visitPot20(m),'到窗边观察')
 button('回到教室活动',()=>classPanel(m,nearestDesk(m)))
 button('翻看自然笔记',()=>gardenBook20(),'书签与窗台观察')
 if(a)p14('上次浇水在第 '+a.last+' 天。'+(i===3?'把它留在这里，随时回来看。':'不用担心忘记，它会等你回来。'))
}
function gardenBook20(){
 const list=classes5.filter(m=>S.flowers20?.[m.id13]||S.writing['leaf20.'+m.id13])
 const stamps=new Set(list.filter(m=>S.flowers20?.[m.id13]?.pressed).map(m=>m.garden20.t))
 panel('自然笔记','窗台　/　'+stamps.size+' 款书签　/　水壶 '+(S.can20||0)+' 份')
 const t=node('div',null,body,'greenBook20')
 for(let i=0;i<4;i++){
  const first=list.find(m=>m.garden20.t===i)||classes5.find(m=>m.garden20.t===i)
  const go=button(stamps.has(i)?gardenSeeds20[i][1]:gardenSeeds20[i][0],()=>goRoom(first),first.label,'',t)
  gardenStamp20(i,go,stamps.has(i))
 }
 p14(stamps.size===4?'四张书签合起来，是教室窗边的一整年。':'选一张书签前往教室，在窗边找到花架。')
 if(S.window20)button('回去照料',()=>goRoom(rooms.get(S.window20)),rooms.get(S.window20).label)
 for(const m of list){
  const a=S.flowers20?.[m.id13],n=S.writing['leaf20.'+m.id13]
  button(m.label+'  /  '+gardenSeeds20[m.garden20.t][0],()=>{goRoom(m);gardenMenu20(m)},growthLabel20(m)+(a?.last===S.days?' · 已浇水':''))
  if(n)p14(n)
 }
 button('回到书包',bag)
}
function visitPot20(m){
 const x=m.w*.5-1.23,z=m.d-.524
 startChore20(m,'seePlant',-1,x,z,pointYaw20(m,x,z,m.w*.5-.32,m.d-.665),-.257,.697)
}
function tend20(m){
 const n=S.flowers20?.[m.id13]
 if(!S.can20||n?.last===S.days||n?.stage===3)return gardenMenu20(m)
 const x=m.w*.5-1.119,z=m.d-.525
 startChore20(m,'plant',-1,x,z,pointYaw20(m,x,z,m.w*.5-.32,m.d-.665),-.655,2.774)
}
function fillCan20(m){
 if(S.can20===3)return notify('水壶已经装满')
 startChore20(m,'fillCan',-1,-2.248,2.951,pointYaw20(m,-2.248,2.951,-2.89,2.951),-.864,2.474)
}
function gardenWater20(m){
 const c=rooms.get(S.window20)
 if(S.can20&&c)main('带水回'+c.label,()=>goRoom(c),'窗边绿植')
 if(S.can20!==3)button('装一壶凉水',()=>fillCan20(m),'浇花用 · '+(S.can20||0)+' / 3',c&&!S.can20?'primary':'')
}
function finishPlant20(a){
 if(a.kind==='fillCan'){
  S.can20=3
  return '装好一壶凉水了　·　可浇三盆花'
 }
 const m=a.m
 if(a.kind==='seePlant'){pitch5=-.287;return gardenSeeds20[m.garden20.t][0]+'　·　'+growthLabel20(m)}
 S.flowers20??={}
 const q=S.flowers20[m.id13]??={stage:0,last:-1}
 if(S.can20&&q.stage<3&&q.last!==S.days){
  S.can20--;q.stage++;q.last=S.days
  if(S.window20===m.id13)delete S.window20
  renewPlant20(m)
 }
 return q.stage===3?'长大啦　·　再看一次窗台，夹一张书签':'浇好水了　·　'+growthLabel20(m)+'　/　明天再来看'
}
function gardenStamp20(t,parent,ready){
 const c=node('canvas',null,parent,'flower20')
 c.width=296;c.height=434
 const a=c.getContext('2d'),e=gardenSeeds20[t]
 const r=seeded4(683+t*53)
 a.fillStyle='#f6f1dc';a.fillRect(0,0,296,434)
 const draw=(path,col)=>{
  a.beginPath();a.fillStyle=col;a.fill(new Path2D(path))
 }
 const leaf=(x,y,w,h,ang,col)=>{
  a.beginPath();a.ellipse(x,y,w,h,ang,0,tau);a.fillStyle=col;a.fill()
 }
 a.strokeStyle='#b78d60';a.lineWidth=3;a.strokeRect(13,13,270,408)
 a.lineWidth=6;a.strokeStyle='#456e54'
 a.beginPath();a.moveTo(118,354);a.bezierCurveTo(197,234,104,211,152,131);a.stroke()
 draw('M144 277 Q68 288 51 205 Q128 211 144 277','#487450')
 draw('M151 231 Q181 156 247 182 Q219 241 151 231','#8a994f')
 const p=t>1
 a.save();a.translate(155,p?125:118)
 if(p){
  for(let i=0;i<3;i++){
   let x=35-37*i,y=i===2?8:i===1?-30:5
   const col=i%2?e[5]:e[4]
   leaf(x,y,39,40,0,col)
   if(t===3)leaf(x,y+22,31,34,0,col)
   leaf(x+15,y-12,8,14,-.53,'#ffc3a1')
   for(let u=0;u<9;u++)leaf(x+r()*46-23,y+7+r()*30,2.18,3.72,.01,'#f4c16b')
   for(let j=0;j<5;j++)leaf(x,y-32,24,7,j*tau/5,'#5f8b4a')
  }
 }else{
  const n=t?8:17
  for(let i=0;i<n;i++){
   const u=i*tau/n
   leaf(sin(u)*56,cos(u)*56,t?26:12,t?31:34,-u,i%2?e[4]:t?'#ee9eaf':'#fac850')
  }
  leaf(0,0,32,32,0,t?'#de904b':e[5])
  for(let k=0;k<45;k++)leaf(sin(k*2.4)*4.5*Math.sqrt(k),cos(k*2.4)*4.5*Math.sqrt(k),2.7,2.7,0,'#e6af5d')
 }
 a.restore()
 ink5(a,e[1],217,357,34,'#884a33',109,kai,600)
 grain5(a,296,434,r,15)
 if(!ready)c.classList.add('sketch20')
 c.setAttribute('aria-label',e[0]+(ready?' · 已收集':' · 观察中'))
 if(parent.tagName==='BUTTON')parent.prepend(c)
}

function validBooks20(d,plain){
 if(!d)return false
 if(d.sources20!=null&&(!plain(d.sources20)||!Object.entries(d.sources20).every(([k,id])=>names.includes(k)&&d.loans19?.[k]&&typeof id==='string'&&id.length<92)))return false
 if(d.loans19!=null&&(!plain(d.loans19)||!Object.values(d.loans19).every(t=>typeof t==='string'&&t.length<64)))return false
 for(let key of ['lastPage20','tabs20']){
  const t=d[key]
  if(t!=null&&(!plain(t)||!Object.entries(t).every(([k,v])=>names.includes(k)&&Number.isInteger(v)&&!!course20[k][v])))return false
 }
 return true
}
function stackBooks20(m){
 const subjectsHere=subjects(m),R=seeded4(m.grade*3281+m.num*37)
 m.model.traverse(o=>{
  if(o.name.startsWith('练习册20.'))m.seats13[+o.name.slice(6)].openPage20=o
  if(o.name!=='讲义封面20')return
  const d=m.seats13.reduce((a,d)=>{
   const dis=d=>(d.x-o.position.x)**2+(d.z-o.position.z)**2
   return dis(d)<dis(a)?d:a
  })
  d.stack20=o
  d.title20=subjectsHere[(Math.floor(R()*6)+m.num+d.col)%6]
  o.material=materialBook20(d.title20);o.name='桌上课本 · '+d.title20
 })
}
function bookThumbnail20(s,host){
 const c=document.createElement('canvas');c.className='bookCover20'
 c.width=384;c.height=526
 c.getContext('2d').drawImage(materialBook20(s).map.image,0,0,c.width,c.height)
 c.setAttribute('aria-label','《'+s+'》 · 校本选读')
 host.prepend(c)
 return c
}
function noteList20(title,list){
 if(!list.length)return
 node('h3',title)
 for(let [s,i] of list){
  const t=course20[s]?.[i]
  if(t)button(t[0],()=>reader20(s,i),s+' · 第 '+(i+1)+' 讲')
 }
}
function notebook20(){
 panel('课堂笔记','书包　/　书签与摘录保存在本机')
 button('我的手写页',pages20,Object.keys(S.pads20||{}).length+' / 9　·　画图、打字、导出')
 const logger=(S.notes20||[]).map(t=>t.split('/')).reverse()
 const pages=Object.entries(S.lastPage20||{})
 const tabs=Object.entries(S.tabs20||{})
 if(!logger.length&&!pages.length&&!tabs.length)p14('从黑板摘录一节课，或在书里夹一枚书签，都会出现在这里。')
 main('翻阅学习手册',()=>catalog20(null,names.filter(t=>S.bag[t])),'书包里的教材')
 noteList20('书签',tabs)
 noteList20('按最近摘录排序',logger)
 noteList20('上次读到',pages)
 for(let s of names)if(S.writing['study19.'+s])button(s+'笔记',()=>studyNote20(s),S.writing['study19.'+s].slice(0,29))
 button('返回书包',bag)
}
function studyNote20(s){
 editor(s+'笔记','随手写　/　只保存在本机','study19.'+s,420,'记下一个公式、一句喜欢的话或还没想明白的问题','note',()=>{})
}
function catalog20(m,available=names){
 panel('校本选读',(m?.label||'我的书包')+'　/　选一本书 · 阅读示例与练习')
 const g=node('div',null,body,'shelf20')
 for(const s of available){
  const tab=S.tabs20?.[s],recent=S.lastPage20?.[s],no=tab??recent??0
  let btn=button(s,()=>reader20(s,no,m),tab!=null?'书签 · 第 '+(tab+1)+' 讲':recent!=null?'上次 · 第 '+(recent+1)+' 讲':course20[s].length+' 讲','',g)
  bookThumbnail20(s,btn)
 }
 if(!available.length)p14('书包里没有课本。可以从办公室或图书馆借一本。')
 if(m&&['library','office','lift'].includes(m.kind))button('借阅与归还',()=>checkout19(m),m.label)
 else button('去图书馆',()=>warp5(123),'致远楼六楼')
}
function tableOfContents20(s,m){
 panel(s+' · 校本选读','目 录　/　'+course20[s].length+' 讲')
 for(const [j,entry] of course20[s].entries())button((j+1)+'　'+entry[0],()=>reader20(s,j,m),S.tabs20?.[s]===j?'已夹书签':S.notes20?.includes(s+'/'+j)?'已摘录':'')
 button('回到书架',()=>catalog20(m,m?.kind==='class'?subjects(m):m?names:names.filter(t=>S.bag[t])))
}
function reader20(s,which=null,m=null,reveal=false,turn=0){
 if(!names.includes(s))return
 const book=course20[s],i=clamp(Number(which??S.tabs20?.[s]??S.lastPage20?.[s]??0),0,book.length-1)
 if(!Number.isInteger(i))return
 S.lastPage20??={};S.tabs20??={}
 const [heading,summary,example,q,answer,key]=book[i]
 S.lastPage20[s]=i;if(seat?.d)seat.reader20=s;store()
 play16('读书',5);panel('第 '+(i+1)+' 讲　'+heading,s+'    /    凤城一中 · 校本选读')
 const open=node('div',null,body,'reader20'),l=node('div',null,open,'readerLeft20')
 open.style.setProperty('--bookInk',disciplines20[names.indexOf(s)][2])
 bookThumbnail20(s,l)
 const article=node('article',null,open,turn?'turn20':'')
 if(turn<0)article.style.setProperty('--start','14deg')
 const top=node('div',null,article,'pageHeader20')
 node('strong',s+'   /   课堂随记',top)
 const active=S.tabs20[s]===i
 const flag=button(active?'取下书签':'夹书签',()=>{
  if(active)delete S.tabs20[s];else S.tabs20[s]=i
  reader20(s,i,m,reveal)
 },'',active?'primary':'',top)
 flag.setAttribute('aria-pressed',active)
 node('p',summary,article,'studyText20')
 node('blockquote',example,article)
 const diagram=node('canvas',null,article,'lessonFigure20')
 diagram.width=640;diagram.height=306
 const ctx=diagram.getContext('2d');ctx.fillStyle='#2c514a';ctx.fillRect(0,0,640,306);diagram20(ctx,key,seeded4(591))
 node('strong','想一想　'+q,article)
 if(reveal)node('p',answer,article,'answer20')
 button(reveal?'收起答案':'核对答案',()=>reader20(s,i,m,!reveal),'','',article)
 const bar=node('div',null,body,'leafBar20')
 const flip=v=>{snd15('page');reader20(s,i+v,m,false,v)}
 button('上一页',()=>flip(-1),'','',bar).disabled=!i
 button('目录',()=>tableOfContents20(s,m),'','',bar)
 node('strong',(i+1)+' / '+book.length,bar)
 button('下一页',()=>flip(1),'','',bar).disabled=i===book.length-1
 const commands=row()
 const noteId=s+'/'+i
 if(seat?.m?.kind==='class'&&seat.d)button('在课桌上读',()=>studyDetail20('读书',s),'[ ] 翻页','',commands)
 button(S.notes20?.includes(noteId)?'已摘录 · 查看笔记':'摘录这一页',()=>{
  if(S.notes20?.includes(noteId))return notebook20()
  noteLesson20({name:s,index:i})
  reader20(s,i,m,reveal)
 },'','',commands)
 button('写笔记',()=>studyNote20(s),'','',commands)
 if(!m||m.kind!=='class'||subjects(m).includes(s))main('随堂练习',()=>study19(s),'',commands)
}
function libraryTargets20(m,loc){
 if(m.kind==='library')leafLocs20(m,loc)
 if(m.kind==='library'){
  for(let j=0;j<3;j++){
   const start=3*j
   for(let k=0;k<3;k++){
    const s=names[start+k]
    loc('翻阅《'+s+'》',-1.33+1.76*j,1.389,2.21+1.32*k,.48,2.02,1.287,()=>reader20(s,null,m),'books20')
   }
  }
 }else{
  loc('桌上的书',-.867,.795,5.056,1.916,.195,1.11,()=>catalog20(m),'books20')
  for(let side of wings5)for(let i=0;i<3;i++){
   const x=side*3.055,z=side<0?2.355+i*1.106:3.718+i*.755
   loc('窗边座位 '+(i+1+(side>0?3:0)),x,.528,z,.619,.654,.669,()=>sitRead20(m,x,z,side),'nook20')
  }
 }
}
function sitRead20(m,x,z,s){
 const [X,Z]=world(m,x,z)
 pose(X,Z,level(m)+1.267,s*pi*.5,-.16,'chair','候梯阅览区',{m})
 play16('读书',7)
}
function library20(m){
 panel(m.label,m.b.name+'　/　'+m.f+' 楼　/　阅读时光')
 main('在这里读书',()=>catalog20(m),'九科校本选读')
 button('借阅与归还',()=>checkout19(m),'可带去教室')
 button('课堂笔记',notebook20)
 if(m.kind==='library'){
  button('银杏书签',()=>leavesMenu20(m),S.pins20?.[2]?'翻开藏书票':leafCount20()+' / 4　·　压在书里的秋天')
  const row20=row()
  for(let j=0;j<3;j++)button(['阅览桌 1','阅览桌 2','阅览桌 3'][j],()=>sitAtShelf20(m,j),'坐下','',row20)
 }
 if(m.kind==='lift'&&!seat)button('找一个靠窗座位',()=>sitRead20(m,3.055,5.228,1),'坐下读书')
 if(seat)button('起身',()=>{close();stand()})
}

function sourceShelf20(k){
 const options=[Q5,Z5].flatMap(b=>b.rooms.flat()).filter(m=>m.label===S.loans19?.[k]&&['office','lift','library'].includes(m.kind))
 return options.find(m=>m.id13===S.sources20?.[k])||options[0]
}

function drawerRig20(m){
 const W=deskBank20(m),frames=[]
 for(let s of wings5)for(let j=0;j<3;j++){
  const tray=prefab5('文具抽屉2020',g=>{
   box(-.173,.538,0,.359,.025,.414,0x7a8480)
   for(let k of wings5)box(-.173,.592,k*.201,.356,.119,.014,0xa9b8b7)
   box(-.361,.591,0,.015,.118,.418,0x89928e)
   box(0,.617,0,.032,.198,.445,0xd1dad5)
   box(.018,.631,0,.023,.047,.155,0x808d8f)
   box(.036,.638,0,.02,.016,.161,0x41505c)
   rod5(.017,.667,.171,.027,.667,.171,.018,0x909c9a,10)
   box(.028,.667,.171,.004,.019,.006,0x394144)
   box(-.173,.56,.088,.202,.024,.134,0xf4dfac,.041)
   box(-.173,.576,.088,.192,.01,.13,0xffefc5,-.077)
   for(let i=0;i<4;i++){
    rod5(-.275,.563,-.142+i*.035,-.122,.563,-.151+i*.035,.009,[0xb43731,0x283552,0x235a74,0xf4b641][i])
    rod5(-.266,.563,-.141+i*.035,-.24,.563,-.145+i*.035,.0095,0xbcc9c2)
   }
   cyl(-.076,.577,-.085,.04,.04,.041,0x863e37,13)
   cyl(-.076,.607,-.085,.019,.031,.027,0x5a2821,13)
   cyl(-.076,.628,-.085,.018,.016,.031,0xbb644f,13)
  })
  const z=deskRow20(j)+s*.498
  fix5(m.model,tray,(W-.471)*s,0,z,s>0?pi:0)
  tray.name='文具抽屉 '+frames.length
  frames.push(tray)
 }
 m.pen20=frames
 const label=text5(m.model,m.label,m.u,2.378,.158,.938,.247,'#ffefc8','#244658')
 label.rotation.y=0;sync13(m.model)
}
function staffIndex20(m){
 if(seat?.m===m&&Number.isInteger(seat.work20))return seat.work20
 let best=Infinity,n=0
 for(let i=0;i<6;i++){
  const gap=dist(...world(m,(i<3?-1:1)*(deskBank20(m)-.844),deskRow20(i%3)))
  if(gap<best){best=gap;n=i}
 }
 return n
}
function staffTargets20(m,loc){
 const W=deskBank20(m)
 loc('借阅书柜',0,.539,m.d-.539,1.938,1.023,.425,()=>checkout19(m),'shelf')
 for(let i=0;i<6;i++){
  let s=i<3?-1:1,j=i%3,x=s*W,z=deskRow20(j)
  loc('电脑 · '+(i+1)+' 号机',x+s*.084,1.158,z,.16,.456,.642,()=>pc19(m,i),'screen')
  loc('借取课本',x+s*.174,.907,z+s*.529,.37,.22,.241,()=>checkout19(m),'shelf')
  loc('备课便签',x-s*.354,.83,z-s*.525,.255,.051,.21,()=>staffPost20(m,i),'post20')
  loc((trayOpen20(m,i)?'收好':'拉开')+'文具抽屉',m.pen20[i].position.x,.617,m.pen20[i].position.z,.117,.203,.445,()=>pull20(m,i),'drawer20')
  if(trayOpen20(m,i))loc('红笔和印章',x-s*.687,.595,z+s*.423,.263,.143,.202,()=>penBox20(m,i),'stamp20')
 }
}
let penTray20=null
function trayOpen20(m,i){return penTray20?.m===m&&penTray20.i===i&&penTray20.goal===1}
function pull20(m,i){
 close()
 if(!m||here13()!==m||!m.pen20?.[i])return
 if(!penTray20||penTray20.m!==m||penTray20.i!==i){
  hideDrawer20();penTray20={m,i,t:0,goal:1}
 }else penTray20.goal=1-penTray20.goal
 fx15(317,124,.149,.05,.12)
 if(penTray20.goal)notify('抽屉里有红笔和评语章　·　按 E 查看')
}
function hideDrawer20(){
 const a=penTray20
 if(!a)return
 const q=a.m.pen20[a.i]
 q.position.x=(a.i<3?-1:1)*(deskBank20(a.m)-.471);sync13(q)
 penTray20=null
}
function motionStaff20(dt){
 const here=here13();memoRoom20(here?.kind==='office'?here:null);typeTick20()
 const a=penTray20
 if(!a)return
 if(here13()!==a.m)return hideDrawer20()
 if(a.t===a.goal)return
 a.t=clamp(a.t+dt*(a.goal?2.39:-2.88),0,1)
 const q=a.m.pen20[a.i]
 q.position.x=(a.i<3?-1:1)*(deskBank20(a.m)-.471-.31*ease16(a.t));sync13(q)
 if(!a.t)hideDrawer20()
}
function staffPost20(m,i){
 editor('备课便签',(i+1)+' 号工位　/　'+m.label,'staff20.'+m.id13+'-'+i,126,'准备下次教研活动，在这里记下教学想法','note',()=>updateNotes20(m,i,true))
}
function penBox20(m,i){
 panel('文具抽屉',m.label+'　/　'+(i+1)+' 号工位')
 main('拿红笔批改作业',()=>assignment20(m,i),'值日小老师')
 button('写一张备课便签',()=>staffPost20(m,i))
 button('使用电脑',()=>pc19(m,i))
 button('收好抽屉',()=>pull20(m,i))
}
function staffSeat20(m,i){
 const s=i<3?-1:1,[X,Z]=world(m,s*(deskBank20(m)-.844),deskRow20(i%3))
 pose(X,Z,level(m)+1.247,s*m.face*pi/2,-.218,'chair','办公室座椅',{m,work20:i})
}


// A self-contained practice packet. No student's name, actual marks or imported questions.
const seals20=['继续加油','认真订正','思路清楚','再接再厉']
function validGrading20(d,plain,question){
 function valid(a){
  const c=rooms.get(a?.to)
  if(!plain(a)||c?.kind!=='class'||!subjects(c).includes(a.subject)||!Number.isInteger(a.index)||!c.seats13[a.index])return false
  const list=(k,fn)=>Array.isArray(a[k])&&a[k].length===4&&a[k].every(fn)
  return list('qs',q=>question(q)&&q.subject===a.subject)&&list('sample',i=>Number.isInteger(i)&&i>=0&&i<4)&&list('marks',i=>i===-1||i===0||i===1)&&
   typeof a.comment==='string'&&a.comment.length<=58&&typeof a.stamp==='string'&&a.stamp.length<64&&(!a.seal||seals20.includes(a.seal)&&a.qs.every((q,j)=>a.marks[j]===+(q.answer===a.sample[j])))
 }
 return (!d.grading20||valid(d.grading20))&&(!d.marked20||Array.isArray(d.marked20)&&d.marked20.length<=12&&d.marked20.every(a=>valid(a)&&a.seal))&&
 (d.assisted20==null||Number.isSafeInteger(d.assisted20)&&d.assisted20>=0)
}
function restoreGrading20(){
 const plain=v=>v&&typeof v==='object'&&!Array.isArray(v)
 if(!validGrading20(S,plain,v=>plain(v)&&Array.isArray(v.options)&&v.options.length===4&&Number.isInteger(v.answer)&&v.answer>=0&&v.answer<4)){
  delete S.grading20;delete S.marked20;delete S.assisted20;return
 }
 refreshReturns20()
}
function newGrading20(c,s){
 if(S.grading20||!subjects(c).includes(s))return
 const qs=shuffled(pool[s]).slice(0,4).map(q=>{
  const order=shuffled([0,1,2,3])
  return {...q,options:order.map(i=>q.options[i]),answer:order.indexOf(q.answer)}
 })
 const wrong=shuffled([0,1,2,3]).slice(0,1+Math.floor(Math.random()*3))
 const sample=qs.map((q,i)=>wrong.includes(i)?(1+Math.floor(Math.random()*3)+q.answer)%4:q.answer)
 S.grading20={to:c.id13,subject:s,index:(S.assisted20||0)%44,qs,sample,marks:[-1,-1,-1,-1],comment:'',stamp:stamp()}
 snd15('page');store();markSession20()
}
function assignment20(office,i=0,c=myClass16(A16.style)){
 const task=S.grading20
 if(task)return task.seal?reviewSlip20(task):markSession20()
 panel('值日小老师',office.label+'　/　'+(i+1)+' 号工位　/　已送回 '+(S.assisted20||0)+' 份')
 p14('桌上留着一份练习。核对四道题，写下评语，盖好章，再送回原座位。')
 const r=row(),year=node('select',null,r),num=node('select',null,r)
 year.setAttribute('aria-label','年级');num.setAttribute('aria-label','班级')
 for(let i=1;i<=3;i++)year.add(new Option('高'+cn5(i),i))
 for(let i=1;i<=20;i++)num.add(new Option(cn5(i)+'班',i))
 year.value=c.grade;num.value=c.num
 year.onchange=num.onchange=()=>assignment20(office,i,classes5.find(m=>m.grade===+year.value&&m.num===+num.value))
 const choices=node('div',null,body,'markSubjects20')
 for(const s of subjects(c)){
  const b=button(s,()=>newGrading20(c,s),'批阅练习','',choices)
  bookThumbnail20(s,b)
 }
 p14(c.label+'　/　'+(c.sub==='历政地'?'文':'理')+'科班　·　作答由本机模拟，不使用考试记录。')
 if(S.marked20?.length)button('已送回的作业',historyGrades20)
 button('返回电脑',()=>pc19(office,i))
}
function markSession20(which=-1,hint=''){
 const t=S.grading20
 if(!t)return
 if(t.seal)return reviewSlip20(t)
 const c=rooms.get(t.to),desk=c.seats13[t.index],sum=t.marks.filter(j=>j>=0).length
 let i=which<0?t.marks.indexOf(-1):which
 if(i<0)i=3
 panel(t.subject+' · 红笔批阅',c.label+'　/　'+deskName(desk)+'　/　'+sum+' 道已阅')
 const strip=node('div',null,body,'markStrip20')
 for(let j=0;j<4;j++){
  const v=t.marks[j]
  const q=button('第 '+(j+1)+' 题',()=>markSession20(j),['未批','×','✓'][v+1],i===j?'primary':'',strip)
  q.setAttribute('aria-current',String(i===j))
 }
 const entry=t.qs[i],choice=t.sample[i],judged=t.marks[i]>=0
 const page=node('article',null,body,'redSheet20')
 node('small','凤城一中　　课堂练习　 /　 模拟答卷',page)
 node('strong',(i+1)+'．'+entry.q,page)
 for(let k=0;k<4;k++)node('span','ABCD'[k]+'　'+entry.options[k],page,k===choice?'picked20':'')
 node('p','所选答案　　'+ 'ABCD'[choice],page)
 if(judged)node('b',t.marks[i]?'✓':'×',page,'redMark20')
 if(hint)p14(hint,'nudge20')
 const tray=row()
 const mark=n=>{
  t.marks[i]=n;snd15('chalk');store()
  let next=t.marks.indexOf(-1)
  markSession20(next<0?i:next)
 }
 button('✓　答对了',()=>mark(1),'','markBtn20',tray)
 button('×　需订正',()=>mark(0),'','markBtn20',tray)
 if(sum===4)main('复核并盖章',checkMarks20,'确认每一道的判断')
 button('查看参考答案',()=>markSession20(i,'参考答案　'+ 'ABCD'[entry.answer]+'　'+entry.options[entry.answer]+(entry.why?'。'+entry.why:'')))
 button('收进书包',()=>{close();store('红笔批注已保存　·　按 B 可继续')})
 button('撤下练习',()=>{
  panel('撤下这份练习？','未盖章的批注会被清除')
  main('继续批阅',()=>markSession20(i));button('确认撤下',()=>{delete S.grading20;store();close()})
 })
}
function checkMarks20(){
 const t=S.grading20
 if(!t||t.seal)return
 const index=t.qs.findIndex((q,j)=>t.marks[j]!==+(q.answer===t.sample[j]))
 if(index!==-1)return markSession20(index,'这道题还要再看一遍。核对原题和所选答案后，重新画上红笔记号。')
 panel('给一条鼓励','四题复核完成　/　作答正确 '+t.marks.filter(Boolean).length+' 题')
 const field=node('textarea',null,body,'teacherComment20')
 field.maxLength=58;field.value=t.comment;field.placeholder='想对这份作业的主人说点什么？'
 field.onchange=()=>{t.comment=field.value.slice(0,58);store()}
 const row1=row()
 for(const text of ['认真读题，再想一步。','订正之后，会比昨天更好。','把思路写出来，别怕慢。'])button(text,()=>{field.value=text;field.onchange()},'','',row1)
 const seals=node('div',null,body,'sealTray20')
 for(const label of seals20)button(label,()=>{
  t.comment=(field.value.trim()||label+'！').slice(0,58);t.stamp=stamp()
  t.seal=label;S.stow19=false;store();fx15(274,131,.119,.127);play16('写字',1.738)
  reviewSlip20(t)
 },'','seal20',seals)
 button('重新检查',()=>markSession20(0))
}
function reviewSlip20(t,collect=false){
 const m=rooms.get(t.to),d=m.seats13[t.index]
 panel(t.subject+' · 已批阅',m.label+'　/　'+deskName(d)+'　/　'+t.stamp)
 const page=node('article',null,body,'redSheet20')
 node('strong','课堂练习　 /　 '+t.marks.filter(Boolean).length+' 题答对',page)
 for(let i=0;i<4;i++)node('span',(i+1)+'　'+t.qs[i].q+'　　'+t.qs[i].options[t.sample[i]]+'　'+(t.marks[i]?'✓':'×'),page)
 node('p',t.comment,page,'comment20')
 node('b',t.seal,page,'redStamp20')
 if(t===S.grading20)markTrack20(m)
 else if(collect)button('收进批阅记录',()=>{t.taken=true;refreshReturns20();store('本子已收回');close()})
 button('订正这份作业',()=>correct20(t,0),'再做一遍需订正的题')
}
function correct20(t,i,answer=null){
 while(i<4&&t.marks[i])i++
 if(i>=4){
  panel('订正完成',t.subject+'　/　'+rooms.get(t.to).label)
  t.corrected=true;store()
  p14(t.comment);main('返回作业',()=>reviewSlip20(t));return
 }
 const q=t.qs[i]
 panel(t.subject+' · 订正','原题 '+(i+1)+'　/　作答选了 '+ 'ABCD'[t.sample[i]])
 node('h3',q.q)
 for(const [j,opt] of q.options.entries())button('ABCD'[j]+'　'+opt,()=>correct20(t,i,j),answer===j?answer===q.answer?'正确':'再试一次':'',answer===j?'primary':'')
 if(answer===q.answer){
  if(q.why)p14(q.why)
  main('下一题',()=>correct20(t,i+1))
 }
 button('回到批注',()=>reviewSlip20(t))
}
function historyGrades20(){
 panel('批阅记录','累计送回 '+(S.assisted20||0)+' 份　/　保留最近 12 份')
 for(const t of S.marked20||[])button(rooms.get(t.to).label+' · '+t.subject,()=>reviewSlip20(t),t.seal+'　'+(t.corrected?'已订正 · ':'')+t.stamp)
}
function markTrack20(m=null){
 const t=S.grading20
 if(!t){
  if(S.marked20?.length)button('批阅记录',historyGrades20,'累计送回 '+S.assisted20+' 份')
  return
 }
 const c=rooms.get(t.to),d=c.seats13[t.index]
 if(!t.seal)return main('继续批阅',()=>markSession20(),c.label+' · '+t.subject)
 const at=here13()===c
 if(!at)return main('送回'+c.label,()=>{goRoom(c);notify('按 E 把作业放回'+deskName(d))},t.subject+'　/　'+deskName(d))
 main('把作业放回'+deskName(d),()=>{
  if(here13()!==c||t!==S.grading20)return
  S.marked20=[t,...(S.marked20||[])].slice(0,12)
  S.assisted20=(S.assisted20||0)+1;delete S.grading20
  refreshReturns20();close();seated(c,d);pitch5=-.859;play16('放书',1.621);snd15('page');store('批阅完成　·　桌上的红笔作业可以订正')
 },c.label+' · '+t.subject)
}
function markedArt20(t){
 return tex5('redbook.'+t.seal,256,384,(a,W,H)=>{
  a.fillStyle='#f7edcf';a.fillRect(0,0,W,H)
  a.fillStyle='#3f7672';a.fillRect(0,0,14,H);a.fillRect(0,39,W,3)
  ink5(a,'课 堂 练 习',131,23,22,'#2b4045',197,'serif')
  for(let j=0;j<11;j++){
   a.fillStyle='#73908d';a.fillRect(28,79+j*25,204,1)
   a.fillStyle='#626469';a.fillRect(39,70+j*25,53+(j*93%84),2)
   a.fillRect(38,74+j*25,74+(j*93%96),2)
  }
  a.translate(147,265);a.rotate(-.195);a.strokeStyle='#bb352e';a.lineWidth=4;a.strokeRect(-86,-32,172,64)
  ink5(a,t.seal,0,2,36,'#c23428',154,'"Kaiti SC",serif',700)
 })
}
const markedDesks20=new Set()
function refreshReturns20(){
 for(let d of markedDesks20)d.graded20.visible=false
 for(const t of (S.marked20||[]).slice().reverse()){
  if(t.taken)continue
  const m=rooms.get(t.to),d=m.seats13[t.index]
  if(!d.graded20){
   const g=group5(m.model,d.x-.024,.848,d.z-d.side*.125,pi/2)
   const sheet=new T.Mesh(unitBox,unique('gradedPaper20',()=>new T.MeshLambertMaterial({color:0xe3dac7})))
   sheet.scale.set(.151,.014,.194);g.add(sheet)
   g.art=face5(g,0,.008,0,.149,.19,markedArt20(t),0,-pi/2)
   d.graded20=g;sync13(g)
  }
  markedDesks20.add(d);d.graded20.art.material=markedArt20(t);d.graded20.visible=true
 }
}
function previewLesson20(m,i,c){
 if(typeof projectMenu20==='function')projectMenu20(c,{m,i})
 else catalog20(c,subjects(c))
}


// One mobile lesson deck. The motor, fabric and counterweight are actual meshes in the classroom.
let av20=null
function validDeck20(d){
 const q=d?.deck20
 if(q==null)return true
 const c=rooms.get(q.id)
 return c?.kind==='class'&&subjects(c).includes(q.s)&&Number.isInteger(q.n)&&!!course20[q.s][q.n]&&Number.isInteger(q.page)&&q.page>=0&&q.page<4
}
function installAV20(m){
 const x=-m.w/2,Z=m.d/2
 const unit=prefab5('教学幕20',g=>{
  pad20(.446,2.347,0,.131,.082,3.622,0x424c4d,.022)
  for(let z of [-1.757,1.757]){
   box(.287,2.349,z,.274,.073,.041,0x8c948a)
   box(.445,2.341,z,.141,.097,.057,0xc4c6bb)
  }
  // Ceiling bracket and short-throw optics keep the desks free.
  box(1.429,2.862,0,.057,.167,.037,0xb0b3a9)
  box(.774,2.927,0,1.413,.042,.038,0xbdc0b2)
  pad20(1.427,2.746,0,.274,.083,.29,0xe2e4db,.036)
  for(let i=0;i<8;i++)box(1.567,2.739,.014+i*.012,.007,.028,.004,0x485361)
  rod5(1.299,2.728,-.076,1.255,2.702,-.076,.048,0x484b4a,16)
  rod5(1.274,2.707,-.076,1.246,2.691,-.076,.036,0x8fa8b1,18)
 })
 fix5(m.model,unit,x,0,Z)
 // The projector image faces the class; clamp the crop while the motor is rolling.
 sync13(m.model)
}
function deckUnit20(m){
 if(S.deck20?.id===m.id13){
  const {s,n}=S.deck20
  return {name:s,index:n,entry:course20[s][n]}
 }
 return unit20(m)
}
function saveDeck20(m,u,page=0){
 if(!subjects(m).includes(u.name)||!course20[u.name][u.index])return
 S.deck20={id:m.id13,s:u.name,n:u.index,page};store()
}
const wordCuts20=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'word'}):null
// Prefer a clause or a word boundary. Count real glyph widths, including units and
// English ligatures. Balance the lines so the last one never hangs by one character.
function slideLines20(a,text){
 a.font='600 54px "Kaiti SC",serif'
 const ch=Array.from(text),N=ch.length,W=741
 if(a.measureText(text).width<=W)return [text]
 let cols=[0],breaks=new Set()
 if(wordCuts20)for(let w of wordCuts20.segment(text))breaks.add(w.index)
 for(let t of ch)cols.push(cols.at(-1)+a.measureText(t).width)
 let dp=Array(N+1).fill(Infinity),prev=[]
 dp[0]=0
 for(let i=1;i<=N;i++){
  if(i<N&&(/^[，。：；、！？”’）….,?!%°²³₂)\]}〉》]/u.test(ch[i])||/[“‘〈《（(]/u.test(ch[i-1])||/[a-zA-Z0-9.]/.test(ch[i-1])&&/[a-zA-Z0-9]/.test(ch[i])))continue
  for(let j=i-1;j>=0;j--){
   if(!Number.isFinite(dp[j]))continue
   const width=cols[i]-cols[j]
   if(width>W+2)break
   const C=text.slice(j,i).trim()
   if(!C)continue
   const edge=(!j||/[，。？！；,：、]/.test(ch[j-1]))?0:/\s/.test(ch[j-1]+ch[j])?.04:breaks.has(j)?.115:.6
   const cost=dp[j]+.675+(1-width/W)**2+edge+(C.length<3?2:0)
   if(cost<dp[i]){dp[i]=cost;prev[i]=j}
  }
 }
 const out=[]
 for(let i=N;i>0;){const j=prev[i]??0;out.unshift(ch.slice(j,i).join('').trim());i=j}
 return out
}
function slideDrawing20(a,m,u,n){
 const [name,core,example,question,answer,sketch]=u.entry
 const dark='#153d4d',paper='#fff6de',rule='#d7a554'
 a.save()
 a.scale(a.canvas.width/1620,a.canvas.height/670)
 const bg=a.createLinearGradient(0,0,1443,385)
 bg.addColorStop(0,'#fff8e8');bg.addColorStop(1,'#e2ebe0')
 a.fillStyle=bg;a.fillRect(0,0,1620,670)
 a.fillStyle=dark;a.fillRect(859,0,761,670)
 a.fillStyle='#265865';a.fillRect(0,0,13,670)
 a.fillStyle=rule;a.fillRect(59,51,29,29)
 ink5(a,u.name+'    /    '+['课堂导入','例题与观察','独立思考','课堂小结'][n],290,65,39,'#527275',355,'sans-serif',600)
 a.fillStyle=dark;a.textAlign='left';a.font='bold 78px "Songti SC",serif';a.fillText(name,53,169,762)
 a.fillStyle='#8cac9b';a.fillRect(59,225,733,3)
 a.fillStyle=rule;a.fillRect(59,225,141,6)
 const rows=slideLines20(a,[core,example,question,answer][n])
 const gap=Math.min(77,256/rows.length)
 a.fillStyle='#162f42';a.textAlign='left';a.font='600 '+Math.min(54,gap*.795)+'px "Kaiti SC",serif'
 rows.forEach((v,j)=>a.fillText(v,59,297+j*gap,741))
 ink5(a,'凤城一中   ·   '+m.label,248,601,31,'#547570',358)
 a.fillStyle='#36606b';a.fillRect(918,101,635,372)
 ink5(a,'课堂图解',1058,58,33,paper,241)
 ink5(a,'0'+(n+1)+'   /   04',1458,58,31,'#ebbe75',218)
 a.save();a.translate(929,122);a.scale(.966,1.064)
 diagram20(a,sketch,seeded4(413+u.index));a.restore()
 ink5(a,['试着举个例子','这条规律还能用在哪儿？','先想一想，再翻页','试着用自己的话讲一遍'][n],1261,543,37,paper,530)
 for(let i=0;i<4;i++){a.fillStyle=i<=n?'#f5c279':'#59878a';a.fillRect(957+145*i,612,133,8)}
 a.restore()
}
function redraw20(){
 const a=av20
 if(!a)return
 const t=a.img.map,c=t.image.getContext('2d')
 slideDrawing20(c,a.m,a.u,a.page)
 t.needsUpdate=true
}
function nextPage20(step){
 if(!av20?.on)return
 av20.page=(av20.page+4+step)%4
 saveDeck20(av20.m,av20.u,av20.page)
 redraw20();snd15('page');notify(av20.u.entry[0]+'　·　'+(av20.page+1)+' / 4')
}
function dim20(should){
 const a=av20
 if(!a||a.dim===should)return
 const m=a.m
 a.dim=should
 if(should)a.restore={lamp:m.effects13.lamp,drape:m.effects13.drape}
 const goal=should?{lamp:false,drape:true}:a.restore
 // Apply temporarily. Opening a door while screening cannot persist this lighting override.
 const old={door:m.door13.rotation.y,blind:m.shade13.children[0].scale.x,pane:m.panes19[0].w*(1-(m.panes19[0].shift20||0)*.5),progress:0}
 Object.assign(m.effects13,goal);apply13(m)
 tween19.set(m,old);frameRoom19(m,old,0)
}
function openProject20(m,u,page=0,dim=true){
 if(here13()!==m)goRoom(m)
 close()
 if(av20&&av20.m!==m)stopProject20(true)
 if(!av20){
  const g=group5(m.model,-m.w*.5+.479,2.313,m.d*.5)
  const img=painted(1620,670,()=>{});img.luminous20=true;img.map.generateMipmaps=false
  img.map.minFilter=T.LinearFilter
  const face=face5(g,.013,-.7,0,3.463,1.431,img,pi/2)
  const roller=prefab5('投影下边杆20',()=>{
   rod5(0,0,-1.768,0,0,1.768,.019,0x333737,10)
   for(let z of [-1.762,1.762])box(0,0,z,.052,.043,.032,0xc3cdc7)
  })
  g.add(roller)
  const cloth=new T.Mesh(unitBox,unique('curtainProj20',()=>new T.MeshLambertMaterial({color:0x333f40})))
  g.add(cloth)
  av20={g,face,img,roller,cloth,m,t:.004,dim:false}
 }
 Object.assign(av20,{u,page,on:true})
 dim20(dim);tickProject20(0);saveDeck20(m,u,page);redraw20()
 fx15(117,153,.492,.037);notify('幕布正在展开　·　按 [ 和 ] 翻页，点幕布也能翻页',3900)
}
function stopProject20(now=false){
 if(!av20)return
 dim20(false);av20.on=false
 if(now){
  const {g,img,m}=av20
  m.model.remove(g);img.map.dispose();img.dispose();av20=null
 }else fx15(151,109,.466,.037)
}
function tickProject20(dt){
 const a=av20
 if(!a)return
 if(a.m!==here13())return stopProject20(true)
 if(a.t===1&&a.on)return
 a.t=clamp(a.t+(a.on?.761:-.886)*dt,0,1)
 const k=ease16(a.t)
 if(!k&&!a.on)return stopProject20(true)
 a.roller.position.y=-1.461*k
 a.face.scale.y=1.431*k
 a.face.position.y=-.7155*k-.006
 a.img.map.repeat.y=k
 a.img.map.offset.y=1-k
 a.cloth.position.y=-.733*k;a.cloth.scale.set(.014,1.459*k,3.524)
 sync13(a.g)
}
function projectMenu20(m,office=null,view=null){
 const a=av20?.m===m?av20:null
 const u=view||(a?.u??deckUnit20(m))
 let shown=a?.on&&u.name===a.u.name&&u.index===a.u.index
 let page=shown?a.page:view?0:S.deck20?.id===m.id13?S.deck20.page:0
 panel(office?'准备课件':'教室投影',m.label+'　/　'+u.name+'　/　'+(page+1)+' 页，共 4 页')
 if(office){
  const r=row(),y=node('select',null,r),b=node('select',null,r)
  y.setAttribute('aria-label','年级');b.setAttribute('aria-label','班级')
  for(let i=1;i<=3;i++)y.add(new Option('高'+cn5(i),i))
  for(let i=1;i<=20;i++)b.add(new Option(cn5(i)+'班',i))
  y.value=m.grade;b.value=m.num
  y.onchange=b.onchange=()=>projectMenu20(classes5.find(q=>q.grade===+y.value&&q.num===+b.value),office)
 }
 const c=node('canvas',null,body,'proj20');c.width=1620;c.height=670;c.style.cssText='display:block;width:100%;border-radius:5px'
 c.setAttribute('aria-label',u.name+' '+u.entry[0])
 slideDrawing20(c.getContext('2d'),m,u,page)
 const r=row()
 if(office){
  main('带到教室',()=>{saveDeck20(m,u,page);goRoom(m);notify('已连接教室投影　·　按 E 选择教室投影')},m.label,r)
  button('保存到书包',()=>{saveDeck20(m,u,page);store('课件已备好');close()},'','',r)
 }else if(!shown){
  main('降幕并遮光',()=>openProject20(m,u,page,true),'暂时关灯、合帘',r)
  button('原光线放映',()=>openProject20(m,u,page,false),'','',r)
 }else{
  for(let n of [-1,1])button(n===-1?'上一页':'下一页',()=>{close();nextPage20(n)},'','',r)
  button(a.dim?'恢复灯光':'关灯合帘',()=>{dim20(!a.dim);close()},'','',r)
  main('收起幕布',()=>{close();stopProject20()},'',r)
 }
 button('更换课件',()=>deckSearch20(m,office,u.name),u.entry[0])
 if(!view||u.name!==unit20(m).name||unit20(m).index!==u.index)button('用本班板书内容',()=>projectMenu20(m,office,unit20(m)),unit20(m).entry[0])
 button('摘录到笔记',()=>noteLesson20(u),u.name+' · '+u.entry[0])
 if(office)button('返回电脑',()=>pc19(office.m,office.i))
 else p14('放映中，点击幕布或按左右方括号翻页。收幕或离开教室后，灯光和窗帘自动复原。')
}
function deckSearch20(m,office,s){
 panel('选择课件',m.label+'　/　'+m.sub+'　/　每讲四页')
 const r=row()
 for(let n of subjects(m))button(n,()=>deckSearch20(m,office,n),'',n===s?'primary':'',r)
 for(const [index,entry] of course20[s].entries())button(entry[0],()=>projectMenu20(m,office,{name:s,index,entry}),'第 '+(index+1)+' 讲')
}

// Personal memo handwriting is painted only while this room is in view. Reuse six canvases.
let noteRoom20=null
function updateNotes20(m,i,force=false){
 const text=S.writing['staff20.'+m.id13+'-'+i]||''
 const note=m.notes20?.[i]
 if(note&&note.visible&&!text)note.visible=false
 if(!text||note?.visible&&noteRoom20===m&&!force)return
 const mat=tex5('penCard20.'+i,256,256,()=>{})
 const img=mat.map.image,c=img.getContext('2d')
 c.fillStyle='#fff3bd';c.fillRect(0,0,256,256)
 ink5(c,'· 备 课 ·',128,26,19,'#905735',203)
 for(let j=0;j<7;j++){
  c.fillStyle='#cbbd8c';c.fillRect(19,65+28*j,216,1.2)
  c.fillStyle='#2c4856';c.textAlign='left';c.font='21px "Kaiti SC",serif';c.fillText(Array.from(text.replace(/\s/g,' ')).slice(j*10,(j+1)*10).join(''),23,54+j*28,212)
 }
 mat.map.needsUpdate=true
 if(note)note.visible=true
 else{
  m.notes20??=[]
  const s=i<3?-1:1
  const x=s*(deskBank20(m)-.354),z=deskRow20(i%3)-.525*s
  m.notes20[i]=face5(m.model,x,.8259,z,.196,.244,mat,-s*pi/2+.052,-pi/2);sync13(m.notes20[i])
 }
}
function memoRoom20(m){
 if(m===noteRoom20)return
 if(noteRoom20?.notes20)for(const n of noteRoom20.notes20)if(n)n.visible=false
 noteRoom20=m?.kind==='office'?m:null
 if(noteRoom20)for(let i=0;i<6;i++)updateNotes20(m,i)
}
let typeDesk20=null
function keyboard20(m,i){
 if(S.power19?.[m.id13+'-'+i]===false)return notify('先按电源打开电脑')
 if(!seat||seat.m!==m||seat.work20!==i)staffSeat20(m,i)
 else close()
 hideDrawer20();endTyping20()
 const msg=S.writing['pc19.'+m.id13+'-'+i]||S.writing['staff20.'+m.id13+'-'+i]||'今天的教研安排\n第一节  听课，记下同学们的提问\n第二节  和备课组一起讨论板书\n午休前  批改作业，归还课本'
 const txt=Array.from(msg)
 typeDesk20={m,i,txt,at:clock,prev:-1}
 yaw5=seat.yaw;pitch5=-.219
 play16('打字',0)
 notify('正在工位打字　·　按 E 打开菜单，起身结束')
}
function endTyping20(){
 const a=typeDesk20
 if(!a)return
 a.m.monitors19[a.i].material=pcSkin19(S.power19?.[a.m.id13+'-'+a.i]!==false)
 typeDesk20=null
 if(A16.action==='打字')A16.action=''
}
function typeTick20(){
 const a=typeDesk20
 if(!a)return
 if(!seat||seat.m!==a.m||seat.work20!==a.i||S.power19?.[a.m.id13+'-'+a.i]===false||A16.action!=='打字')return endTyping20()
 const age=clock-a.at
 if(age<1)return
 const n=Math.min(a.txt.length,Math.floor((age-1)*7))
 if(n===a.prev)return
 a.prev=n
 const mat=tex5('键盘备忘20',768,480,()=>{}),c=mat.map.image.getContext('2d')
 a.m.monitors19[a.i].material=mat
 c.fillStyle='#edece3';c.fillRect(0,0,768,480)
 c.fillStyle='#254f60';c.fillRect(0,0,768,63)
 ink5(c,'教师工作台　 /　 备课文档',187,33,25,'#f7fbf3',343)
 ink5(c,a.m.label,642,33,22,'#f4e4bc',203)
 c.fillStyle='#fffffc';c.fillRect(77,86,609,371)
 let lines=['']
 for(const t of a.txt.slice(0,n)){
  if(t==='\n'||Array.from(lines[lines.length-1]).length>=19)lines.push('')
  if(t!=='\n')lines[lines.length-1]+=t
 }
 const rows=lines.slice(-8)
 c.textAlign='left';c.fillStyle='#203746';c.font='500 26px "PingFang SC",sans-serif'
 for(let j=0;j<rows.length;j++)c.fillText(rows[j],115,131+j*39,538)
 c.fillStyle='#2b795f';c.fillRect(116+Math.min(536,c.measureText(rows[rows.length-1]).width),114+39*(rows.length-1),3,30)
 mat.map.needsUpdate=true
 if(n===a.txt.length&&a.txt.length>0){a.end=clock;store()}
 else if(n%2&&A16.firstShown&&!paused5())fx15(344+n%3*7,171,.044,.012)
}
function typingPose20(g,t,strength){
 const r=g.rig16,fade=strength*ease16((t-.64)/.54)
 const stop=typeDesk20?.end
 const rest=stop?ease16((clock-stop)/.7):0
 const active=fade*(1-rest),read=sin(t*1.43)
 const mouse=ease16((sin(.97*t+.72)+.4)*1.36)*.63*rest
 const tilt=.117+.022*read
 r.body.rotation.x-=tilt*fade
 r.head.rotation.x+=fade*(.067-.299*ease16(sin(2.044*t)*.74)+.024*cos(3.18*t))
 r.head.rotation.y+=.049*fade*sin(t*1.144)
 for(let j=0;j<2;j++){
  const side=j*2-1,{arm}=r.joints[j]
  arm.position.z-=.045*fade
  const tap=active*Math.pow(Math.max(0,sin(21.94*t+j*pi)),2)
  const x=side*.102-.027+sin(t*3.5+side)*.039*active+(j?.30*mouse:0)
  const y=(.878+.003*side-.009*tap-.037)/g.scale.y
  const z=(-.474+active*.026*sin(7.633*t+side*.36))/g.scale.z
  reach20(g,j,vec(x/g.scale.x,y,z),fade)
  // Supinate the forearm around its own axis. The watch face and the nails should point up.
  const elbow=r.joints[j].elbow
  const dir=vec(0,1,0).applyQuaternion(elbow.quaternion).applyQuaternion(arm.quaternion)
  const outward=vec(.055,side,.03)
  outward.addScaledVector(dir,-outward.dot(dir)).normalize()
  const rot=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(outward,dir,outward.clone().cross(dir)))
  const local=arm.quaternion.clone().inverse().multiply(rot)
  elbow.quaternion.slerp(local,fade)
 }
}


// Use the same clearance tests as WASD, including open doors and the raised dais.
// Check direct line first. If blocked, search inside this room and pull the path taut.
function roomWalk20(m,x,z,start=p){
 const [bx,bz]=world(m,x,z)
 const height=(x,z)=>{
  const [X,Z]=m.b.local(x,z)
  if(Math.abs(X-m.x)>m.w/2-.211||Z*m.face<threshold19(m)+.304||Z*m.face>threshold19(m)+m.d-.213)return Infinity
  return height4(x,z)
 }
 const vector=(x,z)=>vec(x,height(x,z),z)
 const goal=vector(bx,bz)
 if(!isFinite(goal.y))return null
 const valid=(u,v)=>{
  if(m.kind==='class'&&!clearClassLine20(m,u,v))return false
  const n=Math.max(1,Math.ceil(Math.hypot(u.x-v.x,u.z-v.z)/.034))
  let y=u.y
  for(let j=1;j<=n;j++){
   const t=j/n,Y=height(u.x+(v.x-u.x)*t,u.z+(v.z-u.z)*t)
   if(!isFinite(Y)||Math.abs(Y-y)>.271)return false
   y=Y
  }
  return true
 }
 let origin=start.clone(),prefix=[]
 const [x0,z0]=m.b.local(start.x,start.z)
 const X=(x0-m.x)*m.face,Z=z0*m.face-threshold19(m)
 if(Z<.305||!Number.isFinite(height(start.x,start.z))){
  const entrance=vector(...world(m,m.u,.467))
  if(!isFinite(entrance.y)||Math.abs(X-m.u)>.69||Z>.47)return null
  prefix=[entrance];origin=entrance
 }
 if(valid(origin,goal))return prefix.concat(goal)
 const pitch=.073,cols=Math.ceil((m.w-.413)/pitch),rows=Math.ceil((m.d-.515)/pitch)
 const size=cols*rows,data=new Array(size),back=new Int32Array(size).fill(-2),queue=new Int32Array(size)
 const at=n=>{
  if(data[n]===undefined){
   const u=-m.w*.5+.223+n%cols*pitch,v=.332+Math.floor(n/cols)*pitch
   data[n]=vector(...world(m,u,v))
  }
  return data[n]
 }
 let len=0,head=0,tail=-1
 const c=Math.round((X+m.w*.5-.223)/pitch),r=Math.round((Z-.332)/pitch)
 for(let j=Math.max(0,r-3);j<Math.min(rows,r+4);j++)for(let i=Math.max(0,c-3);i<Math.min(cols,c+4);i++){
  const n=j*cols+i
  if(isFinite(at(n).y)&&valid(origin,at(n))){back[n]=-1;queue[len++]=n}
 }
 while(head<len){
  const n=queue[head++],x=n%cols,v=at(n)
  if(v.distanceTo(goal)<.187&&valid(v,goal)){tail=n;break}
  for(let d of [-1,1,cols,-cols]){
   if(d===-1&&!x||d===1&&x===cols-1)continue
   const j=n+d
   if(j<0||j>=size||back[j]!==-2||!isFinite(at(j).y)||Math.abs(v.y-at(j).y)>.274)continue
   back[j]=n;queue[len++]=j
  }
 }
 if(tail<0)return null
 const raw=[goal]
 for(let i=tail;i>=0;i=back[i])raw.push(at(i))
 const path=prefix.slice()
 while(raw.length){
  let j=0
  while(j<raw.length&&!valid(origin,raw[j]))j++
  if(j===raw.length)return null
  origin=raw[j];path.push(origin);raw.length=j
 }
 return path
}
function goStep20(route,dt,pace=2.24){
 if(!route?.length)return true
 const q=route[0],left=Math.hypot(q.x-p.x,q.z-p.z)
 const ratio=Math.min(1,dt*pace/Math.max(.00001,left))
 const x=p.x+(q.x-p.x)*ratio,z=p.z+(q.z-p.z)*ratio,y=height4(x,z)
 if(!isFinite(y)||Math.abs(y-feet4.floor)>.286)return null
 p.set(x,y,z);feet4.floor=y;feet4.ground=true
 if(ratio>=1)route.shift()
 return !route.length
}
function pointYaw20(m,x,z,X,Z){
 const a=world(m,x,z),b=world(m,X,Z)
 return Math.atan2(b[0]-a[0],a[1]-b[1])
}
function reach20(g,j,goal,w=1){
 const r=g.rig16,{arm,elbow}=r.joints[j],s=2*j-1
 const v=goal.clone().sub(arm.position),d=clamp(v.length(),.078,.653)
 const aim=v.normalize(),pole=vec(.434*s,-1,.303)
 pole.addScaledVector(aim,-aim.dot(pole)).normalize()
 const a=(.304*.304-.351*.351+d*d)/(2*d)
 const u=aim.clone().multiplyScalar(a).addScaledVector(pole,Math.sqrt(Math.max(0,.304*.304-a*a)))
 const rot=new T.Quaternion().setFromUnitVectors(vec(0,-1,0),u.clone().normalize())
 const local=aim.multiplyScalar(d).sub(u).normalize().applyQuaternion(rot.clone().inverse())
 arm.quaternion.slerp(rot,w)
 elbow.quaternion.slerp(new T.Quaternion().setFromUnitVectors(vec(0,-1,0),local),w)
}


const janitor20=['扫帚','抹布','拖把','雪铲']
function dutyTool20(id){
 return prefab5('打扫用品20.'+id,g=>{
  if(id===1){
   for(let i=0;i<9;i++){
    const x=(i-4)*.025
    box(x,.002+.009*cos(i*.867),0,.029,.024,.168,[0x57a6a7,0x80bcb3,0x4c9a94][i%3])
    for(let j of wings5)box(x,.017+.009*cos(i*.867),j*.063,.026,.003,.012,0xf3f4df)
   }
   return
  }
  const color=[0x276851,0,0x2b6488,0xcd5927][id]
  cyl(0,.767,0,.014,.014,1.365,id===3?0xb78c59:0xb6bcb8,12)
  for(let y of [.211,1.277,1.436])cyl(0,y,0,.021,.021,y<1?.126:.067,color,12)
  if(id===0){
   for(let j=-15;j<=15;j++){
    const d=j*.0087
    rod5(d*.86,.115,.001,d*1.12,.006+.008*Math.sin(j*1.934),-.019,.0091,j%4?0x8eac76:0x63916e,5)
    rod5(d*.87,.111,.001,d*1.12,.009,.026,.0087,0x426948,5)
   }
   box(0,.139,0,.281,.055,.072,color)
   box(0,.139,.037,.151,.024,.005,0xfaf2d5)
  }else if(id===2){
   box(0,.119,0,.26,.053,.081,color)
   for(let j=-13;j<=13;j++)for(let k of wings5){
    const d=j*.0095,y=.042+.018*cos(j)
    rod5(d,.111,k*.012,d*1.21,y,k*.041,.012,j%3?0xc5c6b6:0x9baba4,6)
    rod5(d*1.21,y,k*.041,d*1.267,.014,k*(.072+.018*sin(j)),.013,0xb8bcae,5)
   }
  }else{
   box(0,.147,0,.431,.236,.036,color,-0,.429)
   box(0,.034,-.071,.44,.039,.031,0x617782)
   for(let x of [-.161,-.079,.079,.161])rod5(x,.047,-.089,x,.233,-.007,.011,0x9d3d1f)
   for(let s of wings5)rod5(0,1.273,0,.091*s,1.468,0,.017,color)
   rod5(-.091,1.467,0,.091,1.467,0,.018,0x2b4341)
  }
 })
}
function dutyCorner20(m){
 const x=m.w*.5-.28,G=group5(m.model,x,.017,.479,-pi*.5)
 G.name=m.label+' · 卫生角'
 G.add(prefab5('卫生角木架20',g=>{
  box(0,1.126,-.119,.706,.083,.091,0xb58b60)
  for(let u of [-.275,0,.275]){
   box(u,1.107,-.058,.021,.083,.062,0x505e61)
   box(u,1.133,-.032,.034,.039,.021,0x7a817a)
  }
  box(0,1.729,-.133,.736,.271,.029,0x8f7656)
  text5(g,'卫  生  角',0,1.732,-.113,.694,.239,'#f2eedc','#356356')
  box(0,.031,-.011,.701,.038,.314,0x647b78)
  box(0,.048,-.011,.677,.009,.299,0x879690)
  for(let y of [.172,.238,.328])box(0,y,-.063,.214,.013,.02,0xc2cabb)
  for(let k of wings5)box(k*.106,.22,-.063,.023,.319,.016,0x87948f)
  cyl(.032,.147,.052,.123,.094,.206,0x378173,18)
  cyl(.032,.251,.052,.126,.127,.014,0x57a397,18)
  cyl(.032,.26,.052,.112,.11,.006,0x214a47,18)
  for(let j=0;j<10;j++){
   const pt=i=>[.032+.122*cos(pi*i/10),.21+.118*sin(pi*i/10),.052]
   rod5(...pt(j),...pt(j+1),.006,0xacc0bf,6)
  }
  contact19(g,0,.01,.77,.34)
 }))
 m.tools20=[0,1,2].map((k,i)=>{
  const q=dutyTool20(k);q.name=janitor20[k]
  if(k===1){q.position.set(0,1.023,-.007);q.rotation.x=pi/2}
  else q.position.set((i-1)*.219,.045,.005)
  G.add(q);return q
 })
 sync13(G)
 const A=-m.w/2
 const dust=group5(m.model,A+2.148,.021,.456)
 dust.add(prefab5('纸屑20',g=>{
  const r=seeded4(128)
  for(let i=0;i<16;i++){
   let x=(r()-.5)*.555,z=(r()-.5)*.265
   box(x,.005+r()*.008,z,.015+.052*r(),.006,.015+r()*.031,[0xdfd5b8,0x64625a,0x487b75,0xca994d,0xebe8dc][i%5],r()*pi,.06,r()*.15)
  }
  box(-.046,.022,.054,.079,.016,.049,0xf0edda,.52,.2)
  box(-.088,.029,.069,.035,.016,.049,0xf5ece0,.52,-.15,-.47)
 }))
 const wall=group5(m.model,A+m.w-1.418,.912,.102)
 const stain=tex5('课桌印20',256,128,(a,w,h)=>{
  const r=seeded4(192)
  for(let j=0;j<37;j++){
   a.strokeStyle=j%2?'#65523d45':'#6956425e';a.lineWidth=.5+r()*3
   let x=13+r()*192,y=19+r()*83
   a.beginPath();a.moveTo(x,y);a.lineTo(x+r()*46,y-r()*15);a.stroke()
  }
 },true)
 stain.depthWrite=false;face5(wall,0,0,0,.536,.257,stain)
 const floor=group5(m.model,A+2.336,.021,2.241)
 const sole=tex5('脚印20',256,128,(a,w,h)=>{
  const r=seeded4(355)
  for(let i=0;i<2;i++){
   a.save();a.translate(73+i*115,38+i*52);a.rotate(.072*(i?1:-1))
   a.fillStyle='#59472e7a'
   for(let j=0;j<8;j++)a.fillRect(-47+7.8*j,-17+3*cos(.7*j),5,32+r()*6)
   a.fillRect(27,-12,21,26);a.restore()
  }
  for(let i=0;i<141;i++){a.fillStyle='#5e453743';a.fillRect(10+240*r(),8+106*r(),3*r(),4*r())}
 },true)
 sole.depthWrite=false;face5(floor,0,0,0,.553,.279,sole,0,-pi/2)
 m.marks20=[dust,wall,floor]
 m.marks20.forEach(o=>sync13(o))
}
function washMop20(m){
 const q=group5(m.model,0,0,5.516)
 q.name='拖把池 · 冷水'
 q.add(prefab5('低位瓷池20',g=>{
  const c=0xe1e5db
  box(0,.098,0,.788,.184,.823,c)
  for(let k of wings5){
   box(.356*k,.249,0,.087,.325,.798,c)
   box(0,.256,.374*k,.667,.314,.07,c)
   box(.355*k,.418,0,.098,.027,.811,0xb0c2bf)
   box(0,.417,.37*k,.616,.027,.081,0xb0c2bf)
  }
  box(0,.192,0,.622,.017,.677,0x7c938c)
  cyl(0,.201,.113,.064,.063,.015,0x596b69,16)
  box(0,.686,.483,.739,.689,.073,0xbec7c2)
  rod5(0,.366,.42,0,.844,.42,.022,0x889795)
  rod5(0,.844,.42,0,.844,-.074,.023,0xb3b7b8)
  cyl(0,.812,-.074,.027,.021,.087,0xb8bdba,12)
  box(.056,.946,.407,.218,.037,.046,0x2671a8)
  text5(g,'拖把池    冷水',0,.282,-.416,.532,.126,'#fff','#24626c',pi)
  text5(g,'清 洁 用 水',0,1.819,.442,.727,.189,'#faecd6','#24626c',pi)
 }))
 const water=m.jet20=group5(q,0,.511,-.073)
 batch5(water,()=>{
  cyl(0,0,0,.011,.021,.521,0xa0cfdd,10)
  cyl(.008,0,.002,.004,.007,.525,0xdaf2f8,8)
  for(let j=0;j<18;j++)ball(.075*sin(1.8*j),-.252+.023*cos(j),.088*cos(2.1*j),.016,.021,.016,0xd8edeb)
 })
 water.visible=false;sync13(q)
}


let chore20=null,toolProp20=null,dutyDay20=-1
const chores20=['扫地','擦墙','拖地','扫雪'],mess20=['纸屑','墙上的污印','地面鞋印','积雪']
function validDuty20(d,plain){
 const t=d?.duty20
 if(!t)return t==null
 return plain(t)&&Number.isInteger(t.day)&&t.day>=1&&Number.isInteger(t.gear)&&t.gear>=-1&&t.gear<=3&&typeof t.wet==='boolean'&&
 (t.home==null||rooms.get(t.home)?.kind==='class')&&plain(t.done)&&Object.entries(t.done).every(([k,v])=>rooms.get(k)?.kind==='class'&&Number.isInteger(v)&&v>=0&&v<=7)&&
 (t.scarf==null||Number.isInteger(t.scarf)&&t.scarf>=0&&t.scarf<3)&&
 ['lastSnow','snowDays'].every(k=>t[k]==null||Number.isSafeInteger(t[k])&&t[k]>=0)&&
 (t.credit==null||plain(t.credit)&&Object.entries(t.credit).every(([k,v])=>rooms.get(k)?.kind==='class'&&Number.isInteger(v)&&v>0))&&
 Number.isInteger(t.total)&&t.total>=0&&Number.isInteger(t.snow)&&t.snow>=0&&t.snow<=7
}
function duty20(){
 if(!S.duty20)S.duty20={day:S.days,done:{},home:null,gear:-1,wet:false,total:0,snow:0}
 const d=S.duty20
 if(d.day!==S.days){d.day=S.days;d.done={};d.snow=0;if(d.gear===3)d.gear=-1}
 return d
}
function refreshDuty20(m=null){
 const d=duty20();dutyDay20=d.day
 for(const c of m?[m]:classrooms23){
  const mask=d.done[c.id13]||0
  for(let i=0;i<3;i++){
   c.tools20[i].visible=!(d.home===c.id13&&d.gear===i)
   const q=c.marks20[i]
   q.visible=!(mask&(1<<i));q.scale.setScalar(1);sync13(q)
  }
 }
 if(typeof refreshSnow20==='function')refreshSnow20()
}
function setupDuty20(){
 if(!validDuty20(S,v=>v&&typeof v==='object'&&!Array.isArray(v)))delete S.duty20
 // Tools belong to the live session. Clear only the old carry state, including imported V20 saves.
 const d=duty20()
 if(d.gear!==-1||d.wet||d.home!=null){d.gear=-1;d.home=null;d.wet=false;store()}
 for(const c of classrooms23)dutyCorner20(c)
 for(const m of rooms19)if(m.kind==='water')washMop20(m)
 refreshDuty20()
}
function toolName20(){
 const d=duty20()
 return d.gear===-1?'空手':janitor20[d.gear]+(d.gear===2?d.wet?' · 已涮湿':' · 干':'')
}
function cleanPanel20(m){
 const d=duty20(),mask=d.done[m.id13]||0,done=[1,2,4].filter(v=>mask&v).length
 panel('值日生 · 卫生角',m.label+'　/　今日 '+done+' 项完成　/　手中　'+toolName20())
 if(done===3)p14('今天的教室已经收拾好了。')
 for(let i=0;i<3;i++){
  const inHand=d.gear===i,finish=mask&(1<<i)
  const name=inHand?(i===2&&!d.wet?'去水房涮拖把':chores20[i]):'取'+janitor20[i]
  const sub=(finish?'✓ 今日已完成':'清理'+mess20[i])+(inHand?'':'　·　'+chores20[i])
  button(name,()=>toolChoice20(m,i),sub,inHand?'primary':'')
 }
 if(d.gear!==-1)button('放回工具',()=>reachRack20(m,-1),toolName20())
 if(mask===7)button('再练一次值日',()=>{delete d.done[m.id13];refreshDuty20(m);store();cleanPanel20(m)},'重新摆放今天的清洁任务')
 button('其他教室活动',()=>classPanel(m,nearestDesk(m)),'课桌 · 黑板 · 课程表')
 button('查看值日记录',()=>dutyLog20(m),'本日与累计')
 if(seat)p14('开始后会先起身。')
}
function dutyLog20(m=null){
 const d=duty20()
 panel('值日记录','第 '+S.days+' 天　/　累计完成 '+d.total+' 次教室值日')
 if(d.home&&rooms.has(d.home))main('回到'+rooms.get(d.home).label,()=>goRoom(rooms.get(d.home)),toolName20())
 for(const [k,mask] of Object.entries(d.done)){
  const c=rooms.get(k)
  if(c)button(c.label,()=>goRoom(c),chores20.slice(0,3).map((t,i)=>(mask&(1<<i)?'✓ ':'· ')+t).join('　'))
 }
 if(!Object.keys(d.done).length)p14('今天还没开始值日。去任一教室后排的卫生角，取一件工具。')
 if(d.gear===2&&!d.wet)button('去水房涮拖把',()=>waterTrip20(rooms.get(d.home)||m))
 if(typeof snowDiary20==='function')snowDiary20()
 if(d.gear>=0)button('归还手里的工具',()=>{d.gear=-1;d.home=null;d.wet=false;refreshDuty20();close();store('工具已放回原处')},'放回原来的工具架')
 if(m)button('回到卫生角',()=>cleanPanel20(m))
}
function dutyTargets20(m,loc){
 const d=duty20()
 const x=m.w/2-.294
 for(let i=0;i<3;i++){
  if(m.tools20[i].visible)loc('取'+janitor20[i],x,i===1?1.032:.787,.475+(i-1)*.221,.246,i===1?.311:1.377,.184,()=>reachRack20(m,i),'gear'+i)
  const q=m.marks20[i]
  if(q.visible){
   let at=q.position
   loc(d.gear===i?chores20[i]:'清理'+mess20[i],at.x,at.y,at.z,.59,i===1?.31:.113,i===1?.089:.32,()=>toolChoice20(m,i),'dirt'+i)
  }
 }
 loc('卫生角',x,1.724,.479,.157,.428,.753,()=>cleanPanel20(m),'duty')
}
function toolChoice20(m,i){
 const d=duty20()
 if(d.gear!==i)return reachRack20(m,i)
 if(i===2&&!d.wet)return waterTrip20(m)
 if(d.done[m.id13]&(1<<i))return notify('这一处已经打扫干净了')
 const x=-m.w*.5
 const [a,b,tx,tz]=[[x+2.944,.449,x+2.148,.452],[m.w/2-1.418,.528,m.w/2-1.418,.117],[x+3.093,2.233,x+2.336,2.238]][i]
 startChore20(m,'clear',i,a,b,pointYaw20(m,a,b,tx,tz),i===1?-1.178:-1.151,2.848)
}
function reachRack20(m,i){
 const d=duty20()
 let x=m.w*.5-1.021,z=.449
 startChore20(m,'take',i,x,z,pointYaw20(m,x,z,m.w/2-.26,.496),-.527,.932)
}
function waterTrip20(m){
 const d=duty20()
 if(d.gear!==2)return notify('先到卫生角取拖把')
 d.home=d.home||m?.id13;store()
 warp5(97+clamp((m||rooms.get(d.home))?.f-1||0,0,6))
 notify('到了东翼水房　·　按 E 选择涮拖把，或点低处的冷水池',4200)
}
function wetMop20(m){
 if(duty20().gear!==2)return notify('从教室卫生角取一把拖把再来')
 startChore20(m,'water',2,0,4.707,pointYaw20(m,0,4.707,0,5.515),-1.097,2.752)
}
function startChore20(m,kind,i,x,z,yaw,pitch,time){
 if(chore20||fly5||!feet4.ground||faucet19||washing20||lift20.lock)return
 if(m&&m!==here13())return notify('请先进入房间')
 const path=roomWalk20(m,x,z)
 if(!path)return notify('过道被挡住了，请往过道中间走一步')
 stand();close();releaseInput()
 const name=gardenTask20[kind]?.[0]||(kind==='take'?i===-1?'归还工具':'取'+janitor20[i]:kind==='water'?'涮拖把':chores20[i])
 chore20={m,kind,i,name,path,yaw,pitch,time,t:0,progress:0,sound:0,camPitch:pitch5}
 notify('走向'+(gardenTask20[kind]?.[1]||(kind==='take'?'卫生角':kind==='water'?'拖把池':mess20[i]))+'　·　Esc 取消')
}
function stopChore20(complete=false){
 const a=chore20
 if(!a)return
 const d=duty20(),{i,m,kind}=a
 chore20=null;A16.action='';pitch5=clamp(a.camPitch??-.08,-.46,.33)
 if(wateringRig20)wateringRig20.visible=false
 if(m?.jet20)m.jet20.visible=false
 if(!complete){refreshDuty20();return}
 let msg=''
 if(gardenTask20[kind])msg=finishPlant20(a)
 else if(kind==='take'){
  d.gear=i;d.home=i===-1?null:m.id13;d.wet=false
  msg=i===-1?'已归还工具':'拿到了'+janitor20[i]+'　·　按 E '+(i===2?'去水房涮湿':chores20[i])
 }else if(kind==='water'){
  d.wet=true;msg='拖把已涮湿　·　按 E 选择返回教室'
 }else if(kind==='snow'){
  msg=clearedSnow20(a)
 }else if(kind==='clear'){
  const old=d.done[m.id13]||0
  d.done[m.id13]=old|(1<<i)
  if(i===2)d.wet=false
  msg=chores20[i]+'完成　·　去卫生角换下一件工具'
  if(d.done[m.id13]===7&&old!==7){
   if(!d.credit||d.credit[m.id13]!==S.days){
    d.credit??={};d.credit[m.id13]=S.days;d.total++
   }
   msg='值日完成　·　'+m.label+'收拾得干干净净'
  }
 }
 refreshDuty20();store(msg)
}
function updateChore20(dt){
 if(dutyDay20!==S.days)refreshDuty20()
 const a=chore20
 if(!a||paused5()||A16.back)return
 if(a.m&&a.m!==here13()||a.kind==='snow'&&!isSnow20()){stopChore20();return}
 if(a.path.length){
  const q=a.path[0],look=Math.atan2(q.x-p.x,p.z-q.z)
  yaw5=turn16(yaw5,look,1-Math.exp(-6.1*dt))
  pitch5+=(-.392-pitch5)*(1-Math.exp(-5.5*dt))
  if(goStep20(a.path,dt,Math.min(2.139,1.163+a.path.length*.357))===null){
   stopChore20();return notify('前方暂时无法通过，已停止行走')
  }
  return
 }
 yaw5=turn16(yaw5,a.yaw,1-Math.exp(-12*dt));pitch5+=(a.pitch-pitch5)*(1-Math.exp(-10*dt))
 A16.yaw=turn16(A16.yaw,a.yaw,1-Math.exp(-dt*14))
 if(!a.t){
  play16(a.name,a.time+.76)
  if(a.kind==='water'){a.m.jet20.visible=true;sync13(a.m.jet20);fx15(1620,2200,1.929,.087,.433)}
  if(a.kind==='take')snd15('page')
  if(gardenTask20[a.kind]&&a.kind!=='seePlant')fx15(1512,2080,1.313,.047,.388)
 }
 a.t+=dt;a.progress=clamp((a.t-.31)/a.time,0,1)
 if(a.kind==='clear'){
  const q=a.m.marks20[a.i]
  q.scale.setScalar(1-.99*ease16(a.progress*1.087));sync13(q)
 }
 if(a.kind==='snow')evolveSnow20(a)
 if((a.kind==='clear'||a.kind==='snow')&&a.progress>a.sound){
  fx15(a.i===3?1456:2041,a.i===3?403:938,.293,.052);a.sound+=.181
 }
 if(a.t>=a.time+.38)stopChore20(true)
}


// Solve both palms against the same moving shaft. Tools retain their real size at any height.
function dutyMotion20(g,state,dt){
 const a=chore20,d=duty20(),r=g.rig16,doing=!!a&&a.t>0
 const working=doing&&(a.kind==='clear'||a.kind==='water'||a.kind==='snow'),take=doing&&a.kind==='take'
 const i=take&&a.progress>.52?a.i:d.gear,scale=g.scale.y
 const show=!withTray20()&&!withBasket20()&&i>=0&&!seat&&!sports.kind&&!faucet19&&!washing20&&!lift20.lock&&!A16.editor&&
 (working||take||['走路','跑步','上楼','下楼','站立','跳跃'].includes(state))
 if(toolProp20)toolProp20.visible=false
 if(doing&&gardenTask20[a.kind])return handleCan20(g,a)
 if(!show&&!take)return
 const k=doing?ease16(a.t/.42)*(1-ease16((a.progress-.816)/.184)):0
 const v=doing?sin(tau*2.7*a.progress):0,u=doing?cos(tau*2.7*a.progress):1
 const lean=k*(take?.139:i===1?.16:.206+.041*v)
 r.body.rotation.x-=lean
 r.head.rotation.x-=lean*.246
 for(const j of r.joints){j.arm.position.z-=lean*.46;j.arm.position.y-=lean*.127}
 if(!show){
  if(take)reach20(g,1,vec(.108,.999,-.573),k)
  return
 }
 if(!toolProp20||toolProp20.toolID!==i){
  if(toolProp20)scene.remove(toolProp20)
  toolProp20=dutyTool20(i);toolProp20.toolID=i;scene.add(toolProp20)
 }
 const prop=toolProp20
 prop.visible=true
 const amp=working?k:0,idle=1-amp
 const moving=r.speed20()>.27,step=sin(r.phase19()*tau)
 const x=.281+Math.min(.029,r.speed20()*.006)*step
 const bottom=vec(x*idle,.098+Math.min(.137,.027*r.speed20())*idle,-.172*idle)
 const surface=doing&&a.kind==='water'?.232:.027
 bottom.y=bottom.y*idle+surface*amp
 if(i===1){
  bottom.set(.285+(moving?.062*step:0),.806*scale,-.214)
  if(working)bottom.lerp(vec(.193*v,.934+.085*sin(tau*5.4*a.progress),-.396),k)
  else if(take)bottom.lerp(vec(.104,.996,-.54),k)
  reach20(g,1,vec(bottom.x,bottom.y/scale,bottom.z+.032),1)
  prop.rotation.set(pi/2-.22*idle,-A16.yaw,.23*step*idle,'YXZ')
 }else{
  if(working){
   if(a.kind==='water'){
    bottom.x+=amp*(.121*v)
    bottom.y+=amp*(.084+.083*u)
    bottom.z-=amp*(.781+.093*u)
   }else if(i===0){bottom.x+=amp*(.133*v);bottom.z-=amp*(.741+.192*u)}
   else if(i===2){bottom.x+=amp*.063*u;bottom.z-=amp*(.771+.235*v)}
   else{bottom.x+=amp*.421*v;bottom.z-=amp*(.713+.33*u);bottom.y+=Math.max(0,v)*amp*.139}
  }
  const top=vec(.306,.099+1.4*scale,-.246-.057*step)
  if(working)top.lerp(vec(-.121+.098*v,1.473*scale,-.171-.068*u),k)
  if(working&&i===3)top.z-=.082*amp
  if(take)top.lerp(vec(.119,1.49,-.434),k)
  const dir=top.sub(bottom).normalize()
  prop.quaternion.setFromUnitVectors(vec(0,1,0),dir)
  prop.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(vec(0,1,0),-A16.yaw))
  const grip=Y=>{
   const q=bottom.clone().addScaledVector(dir,clamp((Y*scale-bottom.y)/Math.max(.44,dir.y),.57,1.405))
   q.y/=scale;return q
  }
  reach20(g,1,grip(1.06-.084*amp+.021*v),1)
  if(amp>0)reach20(g,0,grip((i===3?1.238:1.308)+.021*u),amp)
 }
 prop.position.copy(g.position).add(bottom.applyAxisAngle(vec(0,1,0),-A16.yaw))
 sync13(prop)
}


// The cleared drifts gradually form a snowman off the walking line on the west side.
let snowField20=null
const iceSpots20=[[-1.414,-70.622],[.171,-71.778],[1.632,-70.74]]
const isSnow20=()=>S.season15===3&&(S.sky15===7||S.sky15===8)
const nearSnow20=()=>dist(-.72,-71.255)<5.26&&p.z> -74.91
const snowCount20=()=>[1,2,4].reduce((a,k)=>a+!!(duty20().snow&k),0)
const snowColors20=[['枣红',0xc73c33,0xffcc78],['湖蓝',0x256b9b,0xe4f5ff],['松绿',0x176458,0xf4c977]]
function setupSnow20(){
 const root=group5(scene),hero=group5(root,-3.028,.03,-72.48,.493)
 root.name='初雪 · 早班值日'
 const spots=[],arms=[],clothes=[],puffs=[],prints=[]
 const melt=seeded4(20341),round=new T.SphereBufferGeometry(1,24,14),flakes=new T.SphereBufferGeometry(1,12,7)
 const snow=0xeaf4ff,white=0xfffef4
 const sphere=(x,y,z,a,b,c,k,l=round)=>add(l,x,y,z,a,b,c,k)
 for(let i=0;i<3;i++){
  const [x,z]=iceSpots20[i],g=group5(root,x,.032,z,.12*(i-1))
  batch5(g,()=>{
   sphere(0,.012,0,.701,.062,.44,0xb4cadd)
   sphere(.014,.032,0,.652,.133,.424,0xdfeefa)
   for(let j=0;j<21;j++){
    const t=melt()*tau,h=.81*Math.sqrt(melt()),e=.089+melt()*.135
    sphere(cos(t)*h*.667,.048,sin(t)*h*.378,e,(1-h)*.149+.044,e*.969,j%3?snow:white,flakes)
   }
   for(let j=0;j<19;j++){
    const t=melt()*tau,h=.674+.407*melt(),e=.019+melt()*.047
    sphere(cos(t)*h*.729,.003,sin(t)*h*.477,e*1.229,e*.562,e,j%2?snow:0xd3eaf6,flakes)
   }
  },true)
  spots.push(g)
  const a=group5(hero)
  batch5(a,()=>{
   if(i===0){
    for(let j=0;j<19;j++){
     const t=melt()*tau,h=.7*Math.sqrt(melt()),e=.074+melt()*.191
     sphere(cos(t)*h,.017,sin(t)*h,e,.048+.108*melt(),e*.919,snow,flakes)
    }
    sphere(0,.281,0,.485,.445,.462,0xe0ecfb)
   }else if(i===1){
    sphere(.008,.817,0,.377,.38,.366,snow)
    for(let j=0;j<3;j++)sphere(.011,.653+.146*j,j===0?.336:j===1?.37:.35,.033,.032,.018,0x344258,flakes)
    for(let s of wings5){
     rod5(.25*s,.806,0,.756*s,1.04+.11*s,-.07,.021,0x79563f,7)
     rod5(.53*s,.905+.054*s,-.041,.621*s,1.094+.101*s,-.035,.016,0x73543e,6)
    }
   }else{
    sphere(0,1.342,.018,.314,.299,.304,white)
    for(let s of wings5){
     sphere(s*.111,1.388,.298,.031,.036,.019,0x263642,flakes)
     sphere(s*.111+.009,1.401,.314,.008,.008,.006,white,flakes)
     sphere(s*.169,1.306,.265,.044,.019,.019,0xedac88,flakes)
    }
    for(let j=-3;j<=3;j++)sphere(j*.035,1.232+j*j*.0044,.3-.00052*j*j,.01,.012,.011,0x354051,flakes)
    rod5(0,1.341,.3,.067,1.321,.505,.036,0xe27c2d,8)
    rod5(.029,1.334,.4,.092,1.317,.568,.017,0xf4a346,8)
   }
  },true)
  arms.push(a)
  const k=group5(hero),[,knit,line]=snowColors20[i]
  batch5(k,()=>{
   cyl(0,1.099,.019,.308,.296,.13,knit,30)
   for(let j=0;j<2;j++)cyl(0,1.055+.071*j,.019,.311,.31,.016,line,30)
   for(let s of wings5){
    box(-.118+.077*s,.977-.049*s,.34,.136,.314+.098*s,.041,knit,-.242,0,-.132*s)
    for(let j=-2;j<=2;j++)box(-.118+.079*s+.025*j,.807-.096*s,.342,.013,.06,.024,line,.0,.0,-.079*s)
   }
   sphere(0,1.562,.016,.294,.241,.306,knit)
   cyl(0,1.529,.017,.296,.306,.084,knit,32)
   for(let j=0;j<38;j++){
    let u=tau*j/38
    rod5(.302*sin(u),1.496,.017+.305*cos(u),.286*sin(u),1.574,.017+.295*cos(u),.013,knit,6)
   }
   cyl(0,1.594,.017,.296,.304,.023,line,32)
   sphere(-.046,1.807,.029,.079,.082,.077,line)
   for(let j=0;j<12;j++)sphere(-.046+.06*sin(j*2.4),1.807+.066*cos(j*2.4),.051,.036,.033,.05,line,flakes)
  },true)
  clothes.push(k)
 }
 const card=group5(hero,.636,0,.297,-.27)
 batch5(card,()=>{
  box(0,.272,0,.046,.544,.049,0x775138)
  box(0,.465,0,.651,.196,.046,0x986340)
  for(let s of wings5)box(0,.464+.091*s,.022,.657,.017,.014,0xb88955)
  sphere(0,.559,0,.326,.021,.037,snow)
 },true)
 const label=face5(card,0,.467,.025,.61,.152,tex5('snowLabel20',512,128,()=>{},true))
 const rack=group5(root,3.211,.033,-72.469,-.32)
 batch5(rack,()=>{
  for(let j of wings5)box(.382*j,.466,0,.056,.926,.058,0x94745d)
  box(0,.806,0,.958,.35,.072,0x447282)
  for(let j of wings5)box(0,.792+j*.153,0,.964,.016,.083,0xcfe2e8)
  sphere(.057,.979,.014,.442,.054,.065,snow)
 },true)
 text5(rack,'雪 天 值 日',0,.799,.041,.807,.237,'#fffaf1','#447282')
 const spade=dutyTool20(3);fix5(rack,spade,.522,0,.19,0);spade.rotation.z=-.258
 const soft=new T.MeshLambertMaterial({color:0xe3efff})
 for(let j=0;j<28;j++){
  const q=new T.Mesh(flakes,soft);root.add(q);q.visible=false;puffs.push(q)
 }
 const stamp=new T.MeshLambertMaterial({color:0x72879e,transparent:true,opacity:.38,depthWrite:false})
 for(let j=0;j<26;j++){
  const q=new T.Mesh(flakes,stamp);root.add(q);q.visible=false;prints.push(q)
 }
 snowField20={root,hero,spots,arms,clothes,card,label,spade,puffs,prints,last:null,index:0,day:-1}
 sync13(root);refreshSnow20()
}
function refreshSnow20(){
 const F=snowField20
 if(!F)return
 const d=duty20(),on=isSnow20()
 F.root.visible=on
 if(d.gear===3&&!on){d.gear=-1;d.home=null}
 if(!on||F.day!==d.day){
  F.last=null;F.day=d.day
  for(const q of F.prints)q.visible=false
 }
 for(const q of F.puffs)q.visible=false
 if(!on)return
 F.spade.visible=d.gear!==3
 let count=snowCount20()
 for(let i=0;i<3;i++){
  F.spots[i].visible=!(d.snow&(1<<i));F.spots[i].scale.setScalar(1)
  F.arms[i].visible=count>i
  F.clothes[i].visible=count===3&&i===(d.scarf??0)
 }
 F.card.visible=count===3
 if(count===3){
  const name=(S.writing.snow20||'初雪').replace(/\s/g,' ').slice(0,14)
  const t=F.label.material.map,c=t.image.getContext('2d')
  c.clearRect(0,0,512,128);ink5(c,name,256,69,83,'#fff6d5',488,'"Kaiti SC","KaiTi",serif',600);t.needsUpdate=true
 }
 sync13(F.root);renderer.shadowMap.needsUpdate=true
}
function footprints20(){
 const F=snowField20
 if(!F?.root.visible||fly5||!feet4.ground||!nearSnow20()||p.y>.065){if(F)F.last=null;return}
 const t=F.last
 if(t&&t.distanceTo(p)<.547)return
 const ang=t?Math.atan2(p.x-t.x,t.z-p.z):yaw5
 F.last=p.clone()
 const side=F.index%2===1?1:-1
 const q=F.prints[F.index++%F.prints.length]
 q.visible=true;q.scale.set(.057,.002,.13);q.rotation.y=-ang+.157*side
 q.position.set(p.x+.102*side*cos(ang),.03103,p.z+.102*side*sin(ang))
 sync13(q)
}
function evolveSnow20(a){
 const v=a.progress,F=snowField20,g=F.spots[a.spot],k=ease16(v)
 g.scale.set(1-k*.777,1-.987*k,1-k*.521);sync13(g)
 for(let j=0;j<F.puffs.length;j++){
  const q=F.puffs[j],t=(j*.129+v*3.8)%1,u=tau*(v-t/3.8)*2.7
  q.visible=v>.042&&v<.971&&t<.849
  if(!q.visible)continue
  q.position.set(g.position.x+.427*sin(u)+.528*t*sin(j*4.5),.076+(.32+.087*sin(j))*sin(t*pi),g.position.z-.349*cos(u)-t*.55)
  q.scale.setScalar((.018+.0087*sin(j*9))*(1-t));sync13(q)
 }
}
function clearedSnow20(a){
 const d=duty20(),old=d.snow
 d.snow|=(1<<a.spot)
 if(d.snow!==7)return '扫干净一块　·　按 E 继续　'+snowCount20()+' / 3'
 d.gear=-1
 if(old!==7&&d.lastSnow!==S.days){d.snowDays=(d.snowDays||0)+1;d.lastSnow=S.days}
 yaw5=Math.atan2(-3.028-p.x,p.z+72.48);a.camPitch=-.198
 return '你堆好了一个雪人　·　按 E 选围巾和写名字'
}
function snowSweep20(i){
 if(!isSnow20()||chore20||fly5||seat||sports.kind||!feet4.ground)return
 const d=duty20()
 if(d.snow&(1<<i))return snowMenu20()
 if(!nearSnow20()||p.y>.064){warp5(125);return notify('到了启凤楼前　·　按 E 扫雪')}
 const [x,z]=iceSpots20[i]
 d.gear=3;d.home=null;d.wet=false
 close();releaseInput();refreshDuty20();store()
 const path=[vec(x,.028,z+.856)]
 chore20={kind:'snow',spot:i,i:3,name:'扫雪',path,yaw:0,pitch:-1.106,time:2.397,t:0,progress:0,sound:0,camPitch:pitch5}
 notify('挥动雪铲　·　Esc 取消')
}
function snowMenu20(){
 const d=duty20(),k=snowCount20()
 panel('启凤楼前的初雪',stamp()+'　/　路面积雪已清理 '+k+' / 3')
 if(k===3){
  p14('从第一团雪，到鼻尖的胡萝卜。我们给它留个名字吧。')
  const host=row()
  for(let [j,[name]] of snowColors20.entries())button(name+'围巾',()=>{d.scarf=j;refreshSnow20();store('围巾换好了');close()},j===(d.scarf||0)?'已戴上':'',j===(d.scarf||0)?'primary':'',host)
  button('给雪人写名字',()=>editor('雪人的名牌','最多 12 个字　/　名牌将立在雪人旁边','snow20',12,'初雪','note',refreshSnow20),S.writing.snow20||'初雪')
  main('和雪人合影',snowPhoto20,'打开相机 · 拖动构图，回车拍照')
  button('再堆一次',()=>{d.snow=0;refreshSnow20();store();snowMenu20()},'只重新铺雪，不重复计数')
 }else{
  p14('扫净台阶前的三片积雪。清出来的雪会堆到路边。')
  for(let j=0;j<3;j++)if(!(d.snow&(1<<j)))button('扫'+['西侧','正中','东侧'][j]+'的雪',()=>snowSweep20(j),'拿起雪铲　·　可按 Esc 停下')
  if(d.gear>=0&&d.gear!==3)p14('拿雪铲时会把手中的清洁工具放回卫生角。')
 }
 if(d.gear===3)button('归还雪铲',()=>{d.gear=-1;refreshSnow20();store();close()})
}
function snowTargets20(add){
 let F=snowField20
 for(let i=0;i<3;i++)if(F.spots[i].visible){
  const [x,z]=iceSpots20[i]
  add('扫'+['西侧','正中','东侧'][i]+'的雪',x,.131,z,1.319,.232,.721,()=>snowSweep20(i),'snow',6.12)
 }
 add('雪天值日',3.211,.806,-72.469,1.17,1.252,.441,snowMenu20,'snowWork',3.97)
 if(snowCount20()>0)add('雪人',-3.028,.838,-72.48,.967,1.761,.896,snowMenu20,'snowman',4.3)
}
function snowDiary20(){
 if(isSnow20())button('去启凤楼前扫雪',()=>warp5(125),'雪人　·　'+snowCount20()+' / 3　　累计 '+(duty20().snowDays||0)+' 天')
 else if(duty20().snowDays)p14('一起堆雪人　·　'+duty20().snowDays+' 天')
}
let snowAlbum20=null
function snowPhoto20(){
 close();warp5(126)
 snowAlbum20={third:A16.third,zoom:A16.distance,lens:by15('f').value}
 A16.third=true;A16.distance=3.739;by15('f').value=innerWidth>innerHeight?'26':'41'
 yaw5=-.145;pitch5=.109;A16.last.copy(p);A16.elapsed=1/60;A16.yaw=yaw5+pi;A16.oldYaw20=A16.yaw;play16('比耶',6)
 toggle15(true)
}
function leaveSnowPhoto20(){
 if(!snowAlbum20)return
 A16.third=snowAlbum20.third;A16.distance=snowAlbum20.zoom;by15('f').value=snowAlbum20.lens
 snowAlbum20=null;A16.action=''
 yaw5=-1.116;pitch5=-.306
}

const gardenTask20={seePlant:['看花','窗台'],plant:['浇水','窗台'],fillCan:['装水','洗手台']}
let wateringRig20
function makeCan20(){
 const group=group5(scene)
 const pot=group.can=prefab5('蓝色小花洒',()=>{
  cyl(0,-.033,0,.105,.109,.187,0x2e7885,24)
  cyl(0,-.122,0,.111,.112,.017,0x255458,24)
  cyl(0,.066,0,.109,.108,.012,0x7db9af,24)
  cyl(0,.073,0,.095,.095,.005,0x2d535c,24)
  cyl(0,.075,0,.082,.083,.004,0x75989c,24)
  for(let a=0;a<10;a++){
   const p=(a-5)*pi/10,q=p+pi/10
   rod5(0,-.003+.076*sin(p),.094+.085*cos(p),0,-.003+.076*sin(q),.094+.085*cos(q),.014,0x1f565e,9)
   rod5(.108*sin(p),.016+.127*cos(p),0,.108*sin(q),.016+.127*cos(q),0,.013,0xc89151,9)
  }
  rod5(0,-.082,-.067,0,.071,-.324,.022,0x32777a,14)
  rod5(0,.064,-.316,0,.08,-.336,.034,0x255458,14)
  rod5(0,.073,-.33,0,.078,-.35,.034,0xf0b965,14)
  for(let j of wings5){
   box(j*.106,-.037,0,.005,.029,.048,0xffe4b9)
   box(j*.106,-.037,0,.007,.021,.015,0x338b73)
  }
 })
 group.add(pot)
 group.drops=Array.from({length:6},()=>part16(group,0,0,0,.004,.251,.005,0xafe2ec,true))
 return group
}
function handleCan20(g,a){
 if(a.kind==='seePlant')return
 const root=wateringRig20||(wateringRig20=makeCan20())
 const r=g.rig16,pot=root.can,fill=a.kind==='fillCan'
 const k=ease16(a.t/.58)*(1-ease16((a.progress-.813)/.187)),w=ease16((a.progress-.13)/.21)*(1-ease16((a.progress-.659)/.193))
 const scale=g.scale.y,dir=-A16.yaw
 root.visible=k>.001;root.rotation.y=dir
 root.position.copy(g.position)
 pot.rotation.set(fill?0:-.713*w,fill?0:.629*k,0,'YXZ')
 const kx=fill?0:.038*sin(tau*a.progress*2)
 pot.position.set(.246*(1-k)+kx*k,1.043*scale,-.223)
 pot.position.lerp(fill?vec(0,1.013,-.589):vec(.185+kx,1.074+.188*w,-.467-.043*w),k)
 const lean=.214*k
 r.body.rotation.x-=lean;r.head.rotation.x-=.067*k
 for(const q of r.joints){q.arm.position.z-=lean*.433;q.arm.position.y-=lean*.231}
 const hand=(i,v)=>{
  const q=v.applyQuaternion(pot.quaternion).add(pot.position);q.y/=scale
  reach20(g,i,q,k)
 }
 hand(0,vec(-.084,.094,-.011));hand(1,vec(.024,-.006,.181))
 const spout=vec(0,.078,-.35).applyQuaternion(pot.quaternion).add(pot.position)
 for(const [j,v] of root.drops.entries()){
  v.visible=w>.62
  if(!v.visible)continue
  const delta=a.t*11+j*1.047
  const t=fill?vec(.008*cos(delta),1.163,-.594):spout.clone()
  const b=fill?vec(.011*sin(delta),pot.position.y+.077,-.591):vec(kx+.027*cos(delta),1.031,-.821+.049*sin(delta))
  const chord=b.clone().sub(t),thick=fill?.007:.0047
  v.position.copy(t).lerp(b,.507)
  v.quaternion.setFromUnitVectors(vec(0,1,0),chord.clone().normalize())
  v.scale.set(thick,chord.length(),thick)
 }
 sync13(root)
}

// Model the koi from elliptical sections, not a screen-space card. The time
// varying mesh displaces the caudal peduncle and the fins in a travelling wave.
const pool20={x:-31.13,z:-54.204,shoal:[],rt:null,since:-50,action:null,tick:-1,touched:0}
const nearPond20=()=>dist(pool20.x,pool20.z+2.921)<3.252&&pondEdge18(p.x,p.z)<3.386
function carpSkin20(index){
 const v=[],c=[],tri=[],seed=seeded4(435+index*25)
 function vertex(x,y,z,col,light=1){
  v.push(x,y,z);c.push((col>>16&255)*light/255,(col>>8&255)*light/255,(col&255)*light/255)
  return v.length/3-1
 }
 function quad(a,b,c,d){tri.push(a,b,d,b,c,d)}
 const palette=[[0xfff5dd,0xdb411b,0x403436],[0xe77917,0xffc546,0xd46c0a],[0xfcf8df,0xea4527,0xd4452b],[0x35342a,0xf6e3b5,0xe25128],[0xebb738,0xffd969,0xd46316],[0xfff6df,0xeb300c,0x392a26]][index%6]
 const spots=Array.from({length:8},(_,i)=>[i?.32-seed()*.574:.312,(seed()-.5)*.171,.037+seed()*.117,i>4?2:1])
 const n=28,rows=58
 for(let i=0;i<=rows;i++){
  const f=i/rows,x=.454-.765*f
  const width=Math.pow(sin(pi*Math.pow(f,.633)),.604)*(.108-.055*f)+.012*ease16((f-.698)/.291)+.014*(1-ease16(f/.057))
  for(let j=0;j<n;j++){
   const t=tau*j/n,up=cos(t),z=sin(t)*width,y=up*width*1.156
   let col=palette[0]
   for(const [u,w,r,k] of spots)if((x-u)**2+((z-w)*1.435)**2<r*r&&up>-.45)col=palette[k]
   const glint=(j+i)%2?.97:1.039
   const v0=vertex(x,y,z,col,glint*(.638+.371*up+.086*seed()))
   if(i){let q=j===n-1?v0-n+1:v0+1;quad(v0-n,q-n,q,v0)}
  }
 }
 for(let side of [-1,1]){
  function fan(root,edge,col){
   const start=vertex(...root,col,.786)
   for(let [j,p] of edge.entries()){
    const q=vertex(...p,col,.92+.076*(j%2))
    if(j)tri.push(start,q-1,q)
   }
  }
  const fins=palette[0]===0x35342a?0x948576:0xf7c996
  fan([-.253,0,0],Array.from({length:12},(_,j)=>{
   const q=j/11
   return [-.316-.19*q,.004,.006*side+side*(.052*q+.057*q*q)]
  }).concat([[-.458,0,.024*side],[-.431,0,0]]),fins)
  fan([.122,-.033,.049*side],[[.104,-.048,.116*side],[.071,-.047,.145*side],[.012,-.04,.166*side],[-.026,-.04,.153*side],[-.062,-.037,.092*side],[-.046,-.035,.046*side]],fins)
  fan([-.123,-.029,.021*side],[[-.148,-.038,.092*side],[-.178,-.037,.095*side],[-.214,-.038,.085*side],[-.20,-.031,.023*side]],fins)
  for(let k=0;k<3;k++){
   const x=.331-.004*k,z=side*(.061+.003*k),y=.036+.003*k,r=[.018,.012,.0041][k]
   const start=vertex(x,y+.009,z,k===1?0x211c1c:0xfff9c6)
   for(let j=0;j<=12;j++){
    const a=tau*j/12,i=vertex(x+cos(a)*r,y,z+sin(a)*r,k===1?0x282024:0xf9e9ba)
    if(j)tri.push(start,i-1,i)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.addAttribute('position',new T.Float32BufferAttribute(v,3));g.addAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(tri)
 g.computeBoundingSphere();g.boundingSphere.radius+=.2
 return g
}
function setupKoi20(){
 const F=pool20
 F.scene=new T.Scene()
 F.cam=new T.OrthographicCamera(-3,3,3,-3,.05,6)
 F.cam.position.set(F.x,2,F.z);F.cam.up.set(0,0,-1);F.cam.lookAt(vec(F.x,0,F.z));F.cam.updateMatrixWorld()
 const shadowTex=painted(128,128,g=>{
  const r=g.createRadialGradient(64,64,2,64,64,64)
  r.addColorStop(0,'#142a28bb');r.addColorStop(.5,'#10262665');r.addColorStop(1,'#0d191a00')
  g.fillStyle=r;g.fillRect(0,0,128,128)
 },true)
 for(let i=0;i<6;i++){
  const f={i,x:F.x+cos(i*1.03)*1.679,z:F.z+sin(i*1.03)*1.306,yaw:i*1.03+pi*.5,speed:.31,phase:i*1.52,agile:.55+.03*i,scale:[.597,.432,.528,.667,.521,.409][i]}
  const mat=new T.ShaderMaterial({
   uniforms:{beat:{value:f.phase},power:{value:.6},depth:{value:1}},side:T.DoubleSide,
   vertexShader:`attribute vec3 color;
    varying vec3 hue;
    uniform float beat,power;
    void main(){
     vec3 v=position;
     float k=.43-v.x;
     v.z+=pow(max(k,0.),2.06)*(.127+.109*power)*sin(beat-k*6.21)+.018*sin(beat-k*3.26);
     v.y+=.018*power*sin(beat*.528-v.x*5.)*k;
     hue=color;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
    }`,
   fragmentShader:`varying vec3 hue;uniform float depth;
    void main(){gl_FragColor=vec4(mix(vec3(.105,.252,.226),hue,depth),1.);}`
  })
  f.o=new T.Mesh(carpSkin20(i),mat);f.o.scale.setScalar(f.scale);F.scene.add(f.o)
  f.shadow=face5(F.scene,0,-.817,0,f.scale*1.071,f.scale*.398,shadowTex,0,-pi*.5)
  F.shoal.push(f)
 }
}
function waterPass20(){
 const F=pool20,L=lake4.surface?.material.uniforms
 if(!L)return
 const distance=Math.hypot(cam.position.x-F.x,cam.position.z-F.z)
 L.koiFull20.value=0
 if(wintertime||distance>23.1||cam.position.y>19||!F.scene)return
 if(!F.rt){
  const n=mobile||window.low4?512:1024
  F.rt=campusResources.target(n,n,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,stencilBuffer:false})
  F.rt.texture.generateMipmaps=false
  L.koi20.value=F.rt.texture
  const rt=F.rt
  campusResources.keep(rt,'target',()=>{
   L.koi20.value=null;L.koiFull20.value=0;F.rt=null;F.tick=-1;rt.dispose()
  })
 }else campusResources.touch(F.rt)
 L.koiFull20.value=1-ease16((distance-12.33)/10.64)
 if(clock-F.tick<(mode13<=1?.064:.029)&&clock>=F.tick)return
 F.tick=clock
 const old=renderer.getClearColor().clone(),alpha=renderer.getClearAlpha(),target=renderer.getRenderTarget()
 try{renderer.setClearColor(0x183c3c,0);renderer.render(F.scene,F.cam,F.rt,true)}
 finally{renderer.setClearColor(old,alpha);renderer.setRenderTarget(target)}
}
function swim20(dt){
 const F=pool20,age=clock-F.since
 const attraction=ease16(age/.684)*(1-ease16((age-9.34)/7.25))
 let touched=0
 for(const f of F.shoal){
  const t=f.i*1.026+clock*(.166+.0121*f.i)
  const v=t*.611+sin(.277*clock+f.i)*.683,r=.249+.074*f.i
  const x=F.x+1.966*cos(t)+.249*sin(v),z=F.z+1.446*sin(t)+.212*cos(1.16*v)
  const X=x+((F.waveX||F.x)+cos(v)*r-x)*attraction,Z=z+((F.waveZ||F.z)+sin(v)*r-z)*attraction
  let dx=X-f.x,dz=Z-f.z
  for(const q of F.shoal)if(q!==f){
   const u=f.x-q.x,w=f.z-q.z,d=Math.hypot(u,w)
   if(d<.36){const k=3.51*(.36-d)/Math.max(.017,d);dx+=u*k;dz+=w*k}
  }
  const dist=Math.hypot(dx,dz),a=Math.atan2(dz,dx),near=pondEdge18(f.x,f.z)
  const edge=ease16((.898+near)/.471)
  if(edge>0)dx+=5.3*edge*(F.x-f.x),dz+=5.3*edge*(F.z-f.z)
  const target=dist<.181&&edge===0?f.yaw:Math.atan2(dz,dx)
  const turn=Math.atan2(sin(target-f.yaw),cos(target-f.yaw))
  const limit=dt*(1.864+attraction*1.227+edge*1.973)
  f.yaw+=clamp(turn,-limit,limit)
  const cruise=.135+Math.min(.319,dist*.317)+.579*attraction*ease16((dist-.282)/1.125)
  f.speed+=(cruise*(1-.51*ease16(Math.abs(turn)/1.07))-f.speed)*(1-Math.exp(-dt*2.681))
  f.x=clamp(f.x+dt*f.speed*cos(f.yaw),F.x-2.51,F.x+2.51)
  f.z=clamp(f.z+dt*f.speed*sin(f.yaw),F.z-2.467,F.z+2.165)
  const m=f.o.material.uniforms
  f.phase+=dt*(4.173+f.speed*6.72)
  m.beat.value=f.phase;m.power.value=f.speed
  m.depth.value=.887+.066*sin(f.phase*.47)+.046*attraction
  f.o.position.set(f.x,.011*f.i+.005*sin(f.phase),f.z);f.o.rotation.y=-f.yaw
  f.shadow.position.set(f.x+.072,-.814+.011*f.i,f.z-.046);f.shadow.rotation.set(-pi/2,-f.yaw,0,'YXZ')
  if(Math.hypot(f.x-F.waveX,f.z-F.waveZ)<.793)touched++
 }
 F.touched=touched
}
function pondMenu20(){
 const frozen=wintertime
 panel('荷花池 · '+(frozen?'冰窗花':'寻锦鲤'),'课间片刻　/　南岸石栏')
 p14(frozen?'冰上落了薄薄一层霜。点在不同位置，画出六瓣对称的冰花。':'荷叶在水面留下一片阴影。轻点一下水面，停一停，看有几尾鱼游过来。')
 main(frozen?'画冰花':'俯身看鱼',startPond20,'点画面或按 E　·　退出用 Esc 或「离开池边」')
 if(frozen&&S.frost20?.length)button('重新画一幅',()=>{S.frost20=[];store();makeFrost20();startPond20()})
 if(typeof cardBook20==='function')button('课后拾光',()=>cardBook20(0),'翻开纪念册')
 button('返回岸上',close)
}
function startPond20(){
 close();releaseInput();hideMarkers19()
 const F=pool20
 F.action={ice:wintertime,count:wintertime?(S.frost20?.length||0):0,t:0,got:false,before:cam.position.clone(),rot:cam.quaternion.clone(),yaw:yaw5,pitch:pitch5}
 if(wintertime)makeFrost20()
 F.since=-50;F.touched=0;F.waveX=F.waveZ=undefined;F.tick=-1
 F.action.yawA=A16.yaw
 lake4.dirty=true
 after(1)
}
function finishPond20(){
 const a=pool20.action
 if(!a)return
 yaw5=a.yaw;pitch5=a.pitch;A16.yaw=a.yawA
 const hero=A16.model
 if(hero)hero.visible=true
 pool20.action=null
 releaseInput();timer=0;lake4.dirty=true
}
function pondView20(){
 const F=pool20,a=F.action,ice=a.ice
 const center=vec(F.x,ice?.413:.318,F.z+(ice?1.003:.851))
 let eye=ice?vec(F.x-.09,2.713,F.z+1.711):vec(F.x-.298,1.69,F.z+2.488)
 if(innerWidth<innerHeight){eye.y+=ice?.45:.37}
 cam.position.copy(eye)
 cam.lookAt(center)
 const k=ease16(a.t/.673)
 cam.position.lerp(a.before,1-k);cam.quaternion.slerp(a.rot,1-k)
 A16.model.visible=false;A16.shadow.visible=false
}
function makeFrost20(){
 const F=pool20
 if(!F.snow){
  const mat=painted(512,512,()=>{},true)
  F.snow=face5(winter,F.x,.417,F.z+1.003,2.45,2.45,mat,0,-pi*.5)
  F.snow.name='冰上的六角窗花';sync13(F.snow)
 }
 const m=F.snow.material,c=m.map.image.getContext('2d')
 c.clearRect(0,0,512,512)
 c.save();c.translate(256,256)
 const shade=c.createRadialGradient(0,0,65,0,0,249)
 shade.addColorStop(0,'#5d97b5ae');shade.addColorStop(.69,'#5592aba0');shade.addColorStop(1,'#618fa100')
 c.fillStyle=shade;c.fillRect(-256,-256,512,512)
 c.lineCap=c.lineJoin='round'
 for(let i=0;i<6;i++){
  c.strokeStyle='#e5fcff68';c.lineWidth=2.4;c.beginPath();c.moveTo(0,0);c.lineTo(213,0);c.stroke()
  for(const item of S.frost20||[]){
   let x=(item>>8)-128,y=(item&255)-128,r=Math.hypot(x,y)*1.863
   c.save();c.rotate(Math.atan2(y,x))
   const reach=22+19*sin(item)
   for(const [w,color] of [[10,'#cff6ff40'],[3.4,'#f6ffffd9'],[1,'#fff']]){
    c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(Math.max(0,r-reach*1.07),0);c.lineTo(r,0)
    for(let j of [-1,1])for(let k=0;k<3;k++){const u=r-reach*(k+1)/4;c.moveTo(u,0);c.lineTo(u+reach*.375,j*reach*.323)}
    c.stroke()
   }
   c.fillStyle='#fff';c.beginPath();c.arc(r,0,2.29,0,tau);c.fill()
   c.restore()
  }
  c.rotate(pi/3)
 }
 c.restore();m.map.needsUpdate=true
}
function tapPool20(x,y){
 const F=pool20,a=F.action
 if(!a||a.t<.425||a.last!=null&&a.t-a.last<.168)return
 a.last=a.t
 const rand=a.count*2.236+.376
 let dx=cos(rand)*(.661+.293*sin(1.39*rand)),dz=sin(rand)*.656
 if(x!=null&&y!=null){
  const area=canvas.getBoundingClientRect()
  const ray=vec((x-area.left)/area.width*2-1,1-(y-area.top)/area.height*2,.032).unproject(cam).sub(cam.position).normalize()
  const where=cam.position.clone().addScaledVector(ray,((a.ice?.414:.315)-cam.position.y)/Math.min(-.012,ray.y))
  dx=where.x-F.x;dz=where.z-F.z-(a.ice?1.003:.789)
 }
 if(a.ice){
  const k=clamp(111/Math.max(.01,Math.hypot(dx,dz)*112),0,1)
  const u=Math.round(128+k*dx*112),w=Math.round(128+k*dz*112)
  S.frost20??=[]
  if(S.frost20.length>=28)S.frost20.shift()
  S.frost20.push(u*256+w)
  makeFrost20();fx15(1752,805,.178,.034,.028,true)
  a.count=S.frost20.length;store()
 }else{
  F.waveX=F.x+clamp(dx,-1.876,1.91)
  F.waveZ=F.z+clamp(dz+.789,-1.856,1.878)
  F.since=clock;lake4.surface.material.uniforms.wave20.value.set(F.waveX,F.waveZ,clock)
  fx15(381,819,.163,.078,.182)
  fx15(1418,552,.177,.052,.296,true)
  a.count++
 }
}
function tickKoi20(dt){
 const F=pool20,a=F.action
 if(a){
  if(a.ice!==wintertime||fly5||!nearPond20()||seat||sports.kind||joyX5||joyY5)return finishPond20()
  a.t+=dt
  if(a.count>0&&!a.got&&(a.ice?a.count>=3:F.touched>=3)){
   a.got=true
   if(typeof recordPin20==='function')recordPin20(0,a.ice?'冰窗花':'锦鲤')
   else notify(a.ice?'冰花盛开了':'三尾锦鲤聚在一起了')
  }
 }
 if(!F.snow&&S.frost20?.length&&wintertime&&nearPond20())makeFrost20()
 if(!wintertime&&(a||dist(F.x,F.z)<27||fly5&&Math.hypot(cam.position.x-F.x,cam.position.z-F.z)<27))swim20(Math.min(dt,.063))
}

// A shared vertex pass for paper, chalk, posters and locker doors. Rooms can share
// one material while the blinds or lights on opposite sides of a corridor differ.
const paperMaterials20=new WeakSet(),paperRooms20=new Set()
const lampFields20=Array.from({length:8},()=>new T.Vector4(0,0,-1,-1))
const heatFields20=lampFields20.map(()=>new T.Vector4())
const pageLight20={a20:{value:lampFields20},b20:{value:heatFields20},sun20:{value:new T.Vector4()}}
function paperShader20(sh,ctx){
 Object.assign(sh.uniforms,pageLight20)
 sh.vertexShader='uniform vec4 a20[8],b20[8],sun20;varying vec3 dye20;\n'+sh.vertexShader.replace('#include <project_vertex>',`
   vec2 place20=(modelMatrix*vec4(transformed,1.)).xz;
   dye20=vec3(1.);
   for(int j20=0;j20<8;j20++){
    vec4 d20=a20[j20],r20=b20[j20];
    vec2 p20=place20-d20.xy;
    if(all(lessThan(abs(p20),d20.zw))){
     float w20=clamp(.5+.5*dot(r20.xy,p20),.0,1.);
     vec3 sky20=mix(vec3(.957,.971,1.),vec3(1.04,.808,.67),sun20.y);
     vec3 daylight20=sky20*(.548+.27*w20+.166*w20*w20)*r20.z;
     vec3 night20=vec3(.186,.215,.278)*(.81+.34*w20);
     vec3 overhead20=r20.w*vec3(1.,.98,.932)*(.295+.26*sun20.x);
     dye20=mix(daylight20,night20,sun20.x)+overhead20;
    }
   }
   #include <project_vertex>`)
 sh.fragmentShader='varying vec3 dye20;\n'+sh.fragmentShader.replace('#include <tonemapping_fragment>','gl_FragColor.rgb *= dye20;\n#include <tonemapping_fragment>')
}
function markPaper20(o){
 let mat=o.material
 if(!mat?.isMeshBasicMaterial||paperMaterials20.has(mat)||mat===daylight5||mat===cache.off13||mat.luminous20||mat===glass5)return
 paperMaterials20.add(mat);mat.campusBound20=true
 const old=mat.onBeforeCompile
 mat.onBeforeCompile=function(sh,ctx){old.call(this,sh,ctx);paperShader20(sh,ctx)}
 mat.onBeforeCompile.toString=()=>old.toString()+'__paper20'
 mat.needsUpdate=true
}
function refineLight20(){
 const b=inside5
 let i=0
 if(b&&(b.kind==='school'||b.kind==='dorm')){
  const f=Math.round((cam.position.y-b.base-1.58)/b.H)
  pageLight20.sun20.value.set(ambientNight13.value,ambience6.phase.value,0,0)
  for(const m of b.rooms[f]||[]){
   if(!m.effects13||!m.model.visible||!m.shade13||i===lampFields20.length)continue
   if(!paperRooms20.has(m)){
    paperRooms20.add(m)
    m.model.traverse(markPaper20)
   }
   const shade=field20(m).shade13.value
   const [x,z]=world(m,0,m.d/2)
   const a=b.c!==0,u=m.d*.5,v=m.w*.5
   lampFields20[i].set(x,z,(a?v:u)+.014,(a?u:v)+.014)
   heatFields20[i].set(b.s*m.face/u,b.c*m.face/u,(1-.59*shade)*(.88+.12*(m.sun15?.value.w||0)),+m.effects13.lamp)
   i++
  }
 }
 while(i<lampFields20.length)lampFields20[i++].set(0,0,-1,-1)
}

// Soft fill and elongated highlights across real lock tangents. There is no second
// silhouette pass. The preview and world use the same model and working colour space.
const coat20={value:new T.Vector3(1,1,1)}
function heroColor20(){
 const m=here13(),k=coat20.value
 if(!m?.effects13){k.set(1,1,1);return}
 if(m.kind==="bath"){k.set(1.055,1.042,1.022);return}
 const lamp=m.effects13.lamp,drape=field20(m).shade13.value,N=ambientNight13.value,day=1-N,t=ambience6.phase.value
 const sky=(.74-.416*drape)*day,fill=(.259+.48*N)*lamp
 k.set(sky*(1+.109*t)+N*.216+fill,sky*(1+.175*t)+N*.261+fill*(1+.094*N),sky*(1+.18*t)+N*.345+fill*(1+.172*N))
}
function studentLight20(sh){
 sh.uniforms.c20=coat20
 sh.uniforms.pupil20=pupil20
 sh.vertexShader='uniform vec4 pupil20;attribute vec4 strand20;varying vec4 thread20;varying vec3 axis20,object20;varying float person20;\n'+sh.vertexShader.replace('#include <project_vertex>',`
  if(strand20.w < -2.7)transformed.z+=sign(position.x)*pupil20.z*.39;
  axis20=normalize(normalMatrix*normal);
  object20=position;
  vec3 world20=(modelMatrix*vec4(transformed,1.)).xyz;
  person20=step(4.,length(world20.xz));
  thread20=vec4(normalize(mat3(modelViewMatrix)*strand20.xyz+vec3(.0000001)),strand20.w);
  #include <project_vertex>`)
 sh.fragmentShader='uniform vec4 pupil20;uniform vec3 c20;varying vec4 thread20;varying vec3 axis20,object20;varying float person20;\n'+sh.fragmentShader.replace('* getShadowMask();','* mix(.52+.48*getShadowMask(),.85,step(.5,-thread20.w));').replace('#include <tonemapping_fragment>',`
  if(thread20.w < -2.7){
    vec2 pos20=object20.xy+pupil20.zw;
    float W20=mix(.0178,.0181,step(.008,pupil20.y));
    float along20=(abs(pos20.x)-.04)/W20;
    float lens20=pow(max(0.,1.-along20*along20),.72);
    float center20=-.0008+.0013*along20-(.00235*lens20+.00037)*(1.-pupil20.x);
    if(abs(pos20.y-center20)>pupil20.y*lens20*pupil20.x+.00008)discard;
  }
  vec3 base20=gl_FragColor.rgb;
  vec3 n20=normalize(axis20);
  float fall20=1.-smoothstep(.16,.87,n20.z);
  vec3 key20=normalize(vec3(-.48,.65,.69));
  if(thread20.w>.05){
    float comb20=dot(thread20.xyz,key20);
    float band20=exp(-32.*comb20*comb20);
    float baseRim20=max(dot(n20,key20),.0);
    float shell20=thread20.w*(.26+.74*baseRim20);
    base20*=vec3(.866,.883,.822);
    base20+=vec3(.087,.077,.078)*band20*shell20;
    base20+=vec3(.031,.041,.049)*fall20*shell20;
  }else{
    float isSkin20=step(.18,vColor.r-vColor.b)*step(.27,vColor.g);
    float isCloth20=max(step(.5,min(vColor.b,vColor.g)),smoothstep(.07,.42,vColor.b-vColor.r))*(1.-isSkin20);
    float rim20=pow(max(.0,1.-abs(n20.z)),2.24);
    base20+=vec3(.061,.033,.024)*rim20*isSkin20;
    base20+=vec3(.023,.022,.028)*rim20*isCloth20;
    vec3 weave20=sin(2193.*object20);
    base20*=1.+isCloth20*.0075*(weave20.x+weave20.y+weave20.z);
    base20+=vec3(.031,.023,.012)*isSkin20*max(0.,dot(n20,key20));
  }
  if(thread20.w < -.7 && thread20.w > -1.3){
    float side20=1.-smoothstep(.02,.93,abs(n20.z));
    float lit20=dot(n20,key20);
    vec3 smooth20=mix(base20,vColor*vec3(1.036,.998,.984),.243);
    base20=smooth20*(.958+.05*lit20)+vec3(.052,.022,.021)*side20;
  }
  gl_FragColor.rgb=base20*mix(vec3(1.),c20,person20);
  #include <tonemapping_fragment>`)
}

// During automatic approaches the target can change direction at the next aisle.
// Move the first-person eye along the shorter arc, including interrupted transfers.
function guideEye20(a,dt,active,first,tele){
 const hold=a.sight20
 if(!first||tele||!hold||!dt||dt>.18){
  a.sight20=first?{q:cam.quaternion.clone(),p:cam.position.clone(),returning:0}:null
  return
 }
 hold.returning=active?.69:Math.max(0,hold.returning-dt)
 if(hold.returning>0){
  const d=hold.p.distanceTo(cam.position)
  if(d<1.8){
   const arc=2*Math.acos(clamp(Math.abs(hold.q.dot(cam.quaternion)),0,1))
   // Stop filtering small adjustments as soon as manual control resumes.
   const cap=active?3.8:4.78
   const turn=arc<.00001?1:Math.min(1,cap*dt/arc,1-Math.exp(-dt*(active?15:30)))
   cam.quaternion.copy(hold.q.slerp(cam.quaternion,turn))
   cam.position.copy(hold.p.lerp(cam.position,Math.min(1-Math.exp(-dt*23),dt*3.9/Math.max(d,.0001))))
  }
 }
 hold.q.copy(cam.quaternion);hold.p.copy(cam.position)
}
function pillowHair20(r,lie,dt){
 const tail=r.tail
 if(!tail)return
 const j=r.look20.hair
 if(j===3){tail.scale.z=1-.119*lie;tail.rotation.z-=.142*lie;return}
 // Ponytails lie to one side instead of stabbing through the pillow.
 const weight=clamp(lie*1.35,0,1)
 const gain=1-Math.exp(-dt*16)
 const x=(j===6?.43:j===4?.842:.484)*weight
 r.restAngle20=(r.restAngle20||0)+(x-(r.restAngle20||0))*gain
 const v=r.restAngle20
 tail.scale.z=1-.66*v
 tail.rotation.z-=v*(j===6?.115:.87)
 tail.rotation.y+=v*(j===6?0:.572)
 tail.rotation.x+=v*(j===6?.53:1.05)
}

// One reusable workspace. Printing new content updates the two canvases and does
// not add one WebGL texture for every textbook page, student, or private letter.
let activeStudy20=null,deskStage20=null
function deskSubject20(m,d){
 return seat?.reader20||S.books[deskKey(m,d)]||d.title20||unit20(m).name
}
function studyPanel20(m,d){
 const b=deskSubject20(m,d),r=activeStudy20
 panel(m.label+' · 课桌自习',deskName(d)+(r?'    /    '+r.label:''))
 if(r?.pad20){
  main('再写一遍',()=>replayPad20(r.pad20),r.pad20+'手写页')
  button('继续编辑',()=>editPage20(r.pad20),'使用笔袋里的文具')
 }
 if(r?.mode==='拆信'){
  const line=row()
  if(r.sheets20>1){
   button('前一页',()=>{close();stepLetter20(-1)},'','',line)
   button('后一页',()=>{close();stepLetter20(1)},'','',line)
  }
  button('放大阅读',()=>readMail20(m,d,r.sheet20||0),'','',line)
 }
 if(r?.mode==='读书'){
  p14(r.subject+'  ·  '+course20[r.subject][r.index][0]+'　'+(r.index+1)+' / '+course20[r.subject].length)
  const line=row()
  button('上一讲',()=>{close();stepReader20(-1)},'','',line)
  button('下一讲',()=>{close();stepReader20(1)},'','',line)
  button('放大阅读',()=>reader20(r.subject,r.index,m),'笔记 · 书签')
 }else main('在课桌上读《'+b+'》',()=>studyDetail20('读书',b),'按 [ 和 ] 翻页')
 if(r)button('收好桌面',()=>putStudy20(),'放回物品')
 const u=unit20(m)
 button('手写随记',()=>editPage20(b),b+' · '+(S.pads20?.[b]?.title||'画图或打字'))
 button('抄课堂随记',()=>studyDetail20('写字'),u.entry[0])
 if(S.writing[deskKey(m,d)])button('拆开我的信',()=>studyDetail20('拆信'),'在手上读')
 button('致二十年后的自己',()=>letter(m,d),S.writing[deskKey(m,d)]?'看全文 · 续写':'打开信封')
 button('趴桌休息',()=>studyDetail20('趴桌'),'按 E 结束')
 button('其他课桌操作',()=>deskPanel(m,d),'放书 · 考试 · 换座位')
 button('起身',()=>{stand();close()})
}
function studyDetail20(mode,s){
 if(seat)delete seat.padPlay20
 if(activeStudy20?.pad20)resetStudy20()
 if(!seat?.d)return
 if(s)seat.reader20=s
 close();yaw5=seat.yaw
 seat.readPitch20??=pitch5
 if(mode==='拆信'&&activeStudy20?.mode==='拆信'){activeStudy20.sheet20=0;activeStudy20.print=-1}
 pitch5=mode==='读书'?-.478:mode==='拆信'?-.471:mode==='趴桌'?-.162:-.887
 play16(mode,0)
 notify(({读书:'按 [ ] 翻页',写字:'跟着黑板整理一页随记',拆信:'二十年后的我，见字如面 · 按 [ ] 翻信纸',趴桌:'歇一会儿'})[mode]+'　·　E 课桌自习')
}
function putStudy20(){
 if(seat)delete seat.padPlay20
 if(seat?.d){pitch5=seat.readPitch20??-.112;delete seat.readPitch20}
 play16('',0);resetStudy20();close()
}
function stepReader20(step){
 const t=activeStudy20
 if(t?.mode!=='读书')return
 const {subject:s}=t
 const list=course20[s],n=(t.index+list.length+step)%list.length
 S.lastPage20??={};S.lastPage20[s]=n;store()
 t.prevSheet=t.index;t.index=n;t.flip=step;t.at=clock
 snd15('page')
 notify(s+'　'+list[n][0]+'　·　'+(n+1)+' / '+list.length)
}
function buildStage20(){
 const anchor=new T.Group();anchor.name='课桌上的一页';scene.add(anchor)
 const root=group5(anchor),pages=[],covers=[]
 for(let i=0;i<2;i++){
  const sign=i*2-1
  const hinge=group5(root),w=.178,h=.244
  const sheet=painted(640,877,()=>{})
  const leaf=part16(hinge,sign*w*.5,0,-.004,w,h,.008,0xebe0c9)
  const back=face5(hinge,sign*w*.5,0,-.009,w+.004,h+.005,materialBook20('语文'),pi)
  const face=face5(hinge,sign*w*.5,0,.00032,w,h,sheet)
  markPaper20(face)
  for(let k=0;k<3;k++)part16(hinge,sign*w*.5,-.1217,-.002-k*.002,w,.00056,.00052,0xd2bf9d)
  pages.push({sheet,hinge,face,back,sign})
 }
 const single=group5(anchor),article=painted(748,1024,()=>{})
 part16(single,0,0,-.001,.209,.286,.0019,0xefe8d3)
 markPaper20(face5(single,0,0,.00021,.209,.286,article))
 const pen=group5(anchor)
 part16(pen,0,.072,0,.009,.118,.009,0x263e56,true)
 part16(pen,0,.015,0,.0096,.011,.0096,0x8e9498,true)
 part16(pen,0,.006,0,.0042,.011,.0042,0x232832,true)
 part16(pen,0,.114,.006,.0028,.034,.0027,0xdec691)
 part16(pen,0,.135,0,.007,.009,.007,0x9ba3a4,true)
 const turn=leafPair20(root)
 return {anchor,root,pages,turn,single,article,pen}
}
function makeLivePage20(c,u,page,total,num){
 const {name,index,entry}=u,[title,abstract,example,q,answer,key]=entry
 const dark='#23405b',ink='#1d303b',accent='#9b4e36',cream='#f6f1df',green='#205449'
 const b=c.createLinearGradient(0,0,640,4)
 if(page){b.addColorStop(0,'#cec5ad');b.addColorStop(.087,'#fcf7e9');b.addColorStop(1,'#f6f1df')}
 else{b.addColorStop(0,'#fdf6e6');b.addColorStop(.91,'#faf2df');b.addColorStop(1,'#cac3ab')}
 c.fillStyle=b;c.fillRect(0,0,640,877)
 const label=(s,x,y,size,color=ink,w=547,font='"Songti SC",serif')=>{
  c.font='600 '+size+'px '+font;c.fillStyle=color;c.textAlign='left';c.textBaseline='middle';c.fillText(s,x,y,w)
 }
 label(page?'随堂思考':'凤城一中 · '+name,51,58,24,dark)
 ink5(c,'第 '+(index+1)+' 讲',523,57,23,dark,118)
 c.fillStyle='#d1c7b3';c.fillRect(51,94,535,3)
 const paragraph=(str,y,width,sz,clr)=>{
  let lines=slideLines20(c,str)
  for(let s of lines){label(s,53,y,sz,clr,width);y+=sz*1.43}
  return y
 }
 if(page){
  label('01   想一想',51,162,34,accent)
  let hi=paragraph(q,233,536,35,ink)
  label('02   分析',51,Math.max(381,hi+14),34,accent)
  paragraph(answer,Math.max(451,hi+81),536,31,dark)
  for(let i=0;i<3;i++){c.fillStyle='#e4dbc5';c.fillRect(52,670+45*i,532,1.8)}
  label('在页边写下你的新发现。',53,642,25,'#547468')
 }else{
  label(title,51,168,53,dark)
  let v=paragraph(abstract,252,539,35,ink)
  label('例',52,Math.max(369,v+11),32,accent)
  paragraph(example,Math.max(417,v+54),537,30,green)
  c.save();c.translate(52,554);c.fillStyle=green;c.fillRect(0,0,534,241);c.translate(14,2);c.scale(.8,.767);diagram20(c,key,seeded4(97+index));c.restore()
 }
 c.fillStyle='#d1c7b3';c.fillRect(50,819,536,1.5)
 ink5(c,String(index*2+page+1).padStart(2,'0'),320,847,23,dark,93)
}
function handPaper20(sheet,t){
 const a=sheet.map.image.getContext('2d'),W=a.canvas.width,H=a.canvas.height
 const type=t.mode
 const unit=t.unit,red=type==='拆信',ink=red?'#7e3436':'#1b3649'
 const [title,note,example,q,answer]=unit.entry
 const body=red?S.writing[deskKey(t.m,t.d)]||'二十年后的我，你好。':note+'。\n'+example+'\n'+q+'\n'+answer
 if(red){
  const paper=mailPages20(body),k=deskKey(t.m,t.d)
  t.sheets20=paper.length;t.sheet20=clamp(t.sheet20||0,0,t.sheets20-1)
  t.lines=paper[t.sheet20];t.chars=t.lines.join('').length
  t.label='拆信 · '+(t.sheet20+1)+'/'+t.sheets20
  writePage20(a,paper,t.sheet20,t.m,t.d,S.post20?.[k])
  sheet.map.needsUpdate=true;return
 }
 a.fillStyle=red?'#fff6e1':'#fcfbf1';a.fillRect(0,0,W,H)
 a.fillStyle=red?'#ad5248':'#34645c';a.fillRect(56,68,19,59)
 a.textAlign='left';a.textBaseline='middle';a.font='bold 41px '+kai;a.fillText(red?'写给二十年后的自己':unit.name+' · '+title,100,99,W-157)
 for(let j=0;j<14;j++){a.fillStyle=red?'#daa793':'#b6c6c9';a.fillRect(56,175+j*58,W-112,2)}
 const rows=[]
 for(let s of body.split('\n')){
  const l=Array.from(s)
  if(!l.length)rows.push('')
  while(l.length)rows.push(l.splice(0,17).join(''))
 }
 t.lines=rows.slice(0,13);t.chars=t.lines.join('').length
 if(rows.length>13)t.lines[12]=t.lines[12].slice(0,15)+'…'
 if(type==='答题'&&t.m.art14){
  a.drawImage(t.m.art14.map.image,0,0,W,H)
 }
 sheet.map.needsUpdate=true
}
function studyInk20(sheet,t,pencil){
 const dt=clock-t.at
 const answer=t.mode==='答题'
 const pace=answer?.603:4.73
 let j=0,n=0,k=0,q=dt,arch=0,moving=true
 const spans=answer?Array(11).fill(1):t.lines.map(v=>v.length)
 while(j<spans.length){
  const L=spans[j],hold=L/pace
  if(q<=hold){n=q*pace;break}
  if(j===spans.length-1){
   n=L;moving=false;break
  }
  if(q<=hold+.571){
   const u=ease16((q-hold)/.571)
   arch=sin(pi*u)
   n=L;k+=u;break
  }
  q-=hold+.571;j++
 }
 const pos=clamp(Math.floor(n)+spans.slice(0,j).reduce((a,b)=>a+b,0),0,t.chars)
 const a=sheet.map.image.getContext('2d')
 if(t.mode!=='答题'&&Math.floor(pos)>(t.ink??0)){
  const drawn=Math.floor(pos)
  a.font='34px '+kai;a.fillStyle='#213e59'
  let n=0
  for(let [j,line] of t.lines.entries())for(let [i,c] of Array.from(line).entries()){
   if(n>=t.ink&&n<drawn){
    a.save();a.translate(63+36.4*i,207+58*j+2.38*sin(i*1.3+j))
    a.rotate(.05*sin(i*2.3));a.fillText(c,0,0,36);a.restore()
   }
   n++
  }
  t.ink=drawn;sheet.map.needsUpdate=true
 }
 const line=j+k
 const lift=moving?(1-arch):0
 const offset=answer?(3.2+4.53*(j%3))*(1-k)+(3.2+4.53*((j+1)%3))*k:n*(1-k)
 pencil.position.set(.209*((66+offset*36.4)/748-.5)+.003*sin(53*clock)*lift,.797+.0013*sin(87*clock)*lift+.033*arch,-.318+.286*((208+line*58)/1024-.5)+.0032*cos(42*clock)*lift)
 if(!moving){
  const lift=ease16((q-spans[j]/pace)/.681)
  pencil.position.lerp(vec(.057,.839,-.218),lift)
 }
 pencil.rotation.set(.208+.022*sin(16*clock),.011,-.312+.066*cos(31*clock))
}
function resetStudy20(){
 const t=activeStudy20
 if(!t)return
 t.m.area20.value.z=0
 const d=t.d
 for(const o of [d.openPage20,d.stack20,d.book,d.envelope20,t.m.papers14.children[d.i],d.slip20])if(o)o.visible=true
 d.seal.visible=!!S.writing[deskKey(t.m,d)]
 d.envelope20.visible=d.seal.visible||d.i%11===3||!!S.post20?.[d.envelope20.name]
 if(t.mode==='拆信'){
  const a=deskStage20.article.map.image.getContext('2d')
  a.clearRect(0,0,748,1024);deskStage20.article.map.needsUpdate=true
 }
 activeStudy20=null
 deskStage20.anchor.visible=false
}
function studyStage20(mode,sitting){
 const want=seat?.m?.kind==='class'&&seat.d&&sitting>.793&&['读书','拆信','写字','答题','趴桌'].includes(mode)
 if(!want){resetStudy20();return null}
 const {m,d}=seat,subject=deskSubject20(m,d),index=S.lastPage20?.[subject]??0
 if(!activeStudy20||activeStudy20.d!==d||activeStudy20.mode!==mode||activeStudy20.subject!==subject){
  resetStudy20()
  deskStage20??=buildStage20()
  activeStudy20={mode,pad20:mode==='写字'?seat.padPlay20:null,label:mode==='写字'?'课堂随记':mode,m,d,at:clock,subject,index,unit:unit20(m),ink:0}
  if(mode==='拆信'&&seat.mailStart20!=null){activeStudy20.sheet20=seat.mailStart20;delete seat.mailStart20}
  m.area20.value.set(d.x,d.z,1)
  const mark=m.papers14.children[d.i]
  for(const o of [d.openPage20,d.stack20,d.book,d.envelope20,d.seal,mark,d.slip20])if(o)o.visible=false
 }
 const stage=deskStage20,t=activeStudy20
 const {anchor,root,pages,turn,single,article,pen}=stage
 anchor.position.set(seat.x-.01*sin(seat.yaw),level(m),seat.z+.01*cos(seat.yaw))
 anchor.rotation.y=-seat.yaw
 anchor.visible=true
 root.visible=mode==='读书';single.visible=mode==='写字'||mode==='答题'||mode==='拆信';pen.visible=mode==='答题'||mode==='写字'
 if(t.print!==t.index){
  if(root.visible){
   printLeaf20(stage,t)
  }else if(t.pad20)padStart20(article,t)
  else if(single.visible)handPaper20(article,t)
  t.print=t.index
 }
 if(pen.visible){
  single.position.set(0,.795,-.318);single.rotation.set(-pi/2,0,0)
  if(t.pad20)padReplayInk20(article,t,pen)
  else{
   if(stage.barrel20)padPenColor20(pen,0)
   studyInk20(article,t,pen)
  }
 }
 const dt=clock-t.at
 if(root.visible)shapeLeaf20(stage,t,clamp(dt/.682,0,1))
 return t
}
function studyShow20(g,state,sit,dt){
 if(!activeStudy20)return
 const rig=g.rig16,s=deskStage20
 for(let k of ['book','letter','pen'])rig.props[k].visible=false
 sync13(s.anchor)
}

// Two-bone reach with a selectable elbow height. Both bone lengths are constant.
// The elbow lies on a circle. Its preferred bend is projected onto that circle,
// and constrained only if the forearm would descend into the desktop.
function deskReach20(g,i,goal,pole,floor,w=1,twist=0,len=.321,meal=0){
 const {arm,elbow}=g.rig16.joints[i],side=2*i-1
 let end=goal.clone().divide(g.scale),d=end.sub(arm.position)
 const D=clamp(d.length(),.097,.304+len-.0001)
 d.normalize()
 const axial=(.304**2-len**2+D**2)/(2*D)
 const center=arm.position.clone().addScaledVector(d,axial)
 const R=Math.sqrt(Math.max(0,.304**2-axial**2))
 const tangent=pole.clone().divide(g.scale).sub(center)
 tangent.addScaledVector(d,-tangent.dot(d)).normalize()
 // An unconstrained nearest-angle solution can send a right elbow through
 // the torso. Search the circle for the closest reachable, supported bend.
 if(floor>.78&&R>.0001){
  const ortho=vec().crossVectors(d,tangent).normalize()
  let best=Infinity,angle=0
  const sx=g.scale.x,sy=g.scale.y,sz=g.scale.z
  const samples=meal>0?158:56
  for(let k=0;k<samples;k++){
   const step=k*tau/samples,u=R*cos(step),v=R*sin(step)
   const x=(center.x+u*tangent.x+v*ortho.x)*sx
   const y=(center.y+u*tangent.y+v*ortho.y)*sy
   const z=(center.z+u*tangent.z+v*ortho.z)*sz
   const gap=meal>0?Math.hypot(Math.max(0,y-.805),Math.max(0,.327+z)):0
   const elevation=meal>0?Math.max(0,.082-gap):Math.max(0,floor-y)
   const last=meal>0?arm.warm20:null
   const continuity=last?(x-last.x)**2+(y-last.y)**2+(z-last.z)**2:0
   const cost=(1.73+5.8*meal)*(x-pole.x)**2+(1.12+9*meal)*(y-pole.y)**2+1.98*(z-pole.z)**2+
      32*Math.max(0,.164-side*x)**2+4*Math.max(0,side*x-.346)**2+
      46*Math.max(0,y-arm.position.y*sy+.008)**2+23*Math.max(0,y-.953)**2+
      (meal>0?425:128)*elevation**2+6*Math.max(0,z-.066)**2+continuity*3.33
   if(cost<best){angle=step;best=cost}
  }
  tangent.multiplyScalar(cos(angle)).addScaledVector(ortho,sin(angle))
 }
 const E=center.addScaledVector(tangent,R)
 if(meal>0)(arm.warm20??=vec()).copy(E).multiply(g.scale)
 else arm.warm20=null
 const upper=E.clone().sub(arm.position).normalize()
 const lower=arm.position.clone().addScaledVector(d,D).sub(E).normalize()
 const Q=new T.Quaternion().setFromUnitVectors(vec(0,-1,0),upper)
 const Q2=new T.Quaternion().setFromUnitVectors(vec(0,-1,0),lower.applyQuaternion(Q.clone().inverse()))
 if(twist?.isVector3){
  const orient=Q.clone().multiply(Q2)
  const old=vec(-side,0,0).applyQuaternion(orient)
  const line=vec(0,-1,0).applyQuaternion(orient)
  const target=twist.clone().addScaledVector(line,-line.dot(twist)).normalize()
  const angle=Math.atan2(vec().crossVectors(old,target).dot(line),old.dot(target))
  Q2.multiply(new T.Quaternion().setFromAxisAngle(vec(0,-1,0),angle))
 }else if(twist)Q2.multiply(new T.Quaternion().setFromAxisAngle(vec(0,1,0),twist*side))
 arm.quaternion.slerp(Q,w);elbow.quaternion.slerp(Q2,w)
}
function studyPose20(g,state,t,sit,dt){
 for(const j of g.rig16.joints)j.page20=null
 const active=studyStage20(state,sit),r=g.rig16,sy=g.scale.y
 if(!active){
  if(seat?.d&&sit>.563&&(state==='坐下'||state==='走向座位')){
   for(let i=0;i<2;i++){
    const side=2*i-1
    deskReach20(g,i,vec(.084*side,.626,-.156),vec(.277*side,.573,.005),.42,ease16((sit-.56)/.44),-.32)
   }
  }
  return
 }
 const {body,head,joints}=r,stage=deskStage20
 const near=state==='读书'||state==='拆信',rest=state==='趴桌'
 const amp=.013*sin(2.136*clock)
 const lean=rest?Math.acos(clamp((.452+.037*(sy-1))/(.564*sy),.49,.98)):near?.099+amp:.193+amp-.023*sin(t*1.39)
 body.position.z+=rest?.026:.022
 body.rotation.set(-lean,.015*sin(t*2.6),rest?.04:0,'YXZ')
 head.rotation.set(rest?lean-1.51:near?-.274+amp:-.391-.025*cos(t*2.62),rest?-.986:.039*sin(t*2.18),rest?-.121:amp,'YXZ')
 for(let [i,{arm}] of joints.entries()){
  const side=2*i-1
  arm.position.copy(vec(side*(rest?.182:.191),rest?.463:.448,rest?.055:.019).applyQuaternion(body.quaternion).add(body.position))
  if(rest){arm.position.y+=.041;arm.position.z+=.052}
  else{arm.position.y+=.028;arm.position.z+=.038}
 }
 if(near){
  const reading=state==='读书',book=reading?stage.root:stage.single
  const open=reading&&stage.turn.visible
  const u=open?clamp((clock-active.at)/.682,0,1):1
  const h=.978+.293*(sy-1)+.0049*sin(1.83*t)
  book.position.set(.006*sin(t*2.05),h,-.416+.007*cos(t*2.21))
  book.rotation.set((reading?-.592:-.496)+.026*sin(3.41*t),.019*cos(t*2.311),amp)
  if(!reading&&active.turnMail20!=null){
   const fold=sin(pi*clamp((clock-active.turnMail20)/.45,0,1))
   book.rotation.y+=active.turnSide20*.286*fold
   book.position.y+=.022*fold
  }
  for(let wing of stage.pages)wing.hinge.rotation.y=-wing.sign*(.091+.032*sin(1.847*t))
  for(let i=0;i<2;i++){
   const w=open?(2*i-1)===active.flip?u:-u:0
   reachPage20(g,i,book,reading,w)
  }
 }else if(rest){
  for(let i=0;i<2;i++){
   const side=2*i-1,{arm,elbow}=joints[i]
   const h=.883+.006*side
   const drop=clamp((h/g.scale.y-arm.position.y)/.304,-.87,.87)
   const end=vec(side*.258,0,i?-.328:-.46).divide(g.scale)
   const diff=end.sub(arm.position);diff.y=0
   diff.normalize().multiplyScalar(Math.sqrt(1-drop*drop));diff.y=drop
   arm.quaternion.setFromUnitVectors(vec(0,-1,0),diff)
   const E=arm.position.clone().addScaledVector(diff,.304)
   const hand=vec(-side*.096,h-.013,i?-.329:-.466).divide(g.scale)
   const Q=vec(0,-1,0),target=hand.sub(E).normalize().applyQuaternion(arm.quaternion.clone().inverse())
   elbow.quaternion.setFromUnitVectors(Q,target)
   elbow.rotateY(-side*1.124)
  }
 }else{
  if(clock-active.at<=.162)handwriting20(g,stage,t)
 }
}

// Clip-free lower spine. The hips stay on the seat and the upper spine can flex
// forward. Move the front of the jacket around the rounded desktop edge.
function waist20(g,sit){
 const r=g.rig16,o=r.body,p=o.geometry.attributes.position
 const working=seat?.d||A16.back?.prev?.d
 const weight=working?ease16((sit-.216)/.529):0
 if(!weight){
  if(r.fitted20){p.array.set(r.flat20);p.needsUpdate=true;r.fitted20=false}
  return
 }
 r.flat20??=p.array.slice()
 r.fitted20=true
 const V=r.flat20,a=g.scale.y,b=g.scale.z
 o.updateMatrix()
 const M=o.matrix.elements,P=p.array
 const zLimit=-.08/b
 for(let i=0;i<p.count*3;i+=3){
  const X=V[i],Y=V[i+1],Z=V[i+2]
  P[i]=X;P[i+1]=Y;P[i+2]=Z
  if(Z>.153||Y>.561)continue
  const y=(M[1]*X+M[5]*Y+M[9]*Z+M[13])*a
  const z=M[2]*X+M[6]*Y+M[10]*Z+M[14]
  const gap=zLimit-z
  if(y>.847||gap<-.021)continue
  const over=Math.max(0,gap+.016)*ease16((y-.419)/.179)*weight
  const top=(.826-y)/a,overTop=ease16((y-.628)/.169)*ease16((over-.064)/.136)
  const DZ=over*(1-overTop)*(1-ease16((y-.791)/.054))
  // A smooth transition from the lap (behind the edge) to the chest (above it).
  const DY=Math.max(0,top)*overTop*weight
  const push=Math.max(0,over-DZ)*(1-ease16((y+DY*a-.791)/.035))
  P[i]+=M[1]*DY+M[2]*(DZ+push)
  P[i+1]+=M[5]*DY+M[6]*(DZ+push)
  P[i+2]+=M[9]*DY+M[10]*(DZ+push)
 }
 p.needsUpdate=true
}

// Reuse the player's route / radius checks, with a short straight approach in the halls.
let chalkActor20=null
function planInk20(q,m){
 const center=q.getWorldPosition(vec()),rot=q.getWorldQuaternion(new T.Quaternion())
 const normal=vec(0,0,1).applyQuaternion(rot),across=vec(1,0,0).applyQuaternion(rot)
 const yaw=Math.atan2(-normal.x,normal.z)
 for(let offset of (m?[-1.006,-1.27,-.848,-1.46,1.258,1.436]:[0,-.56,.56,-1.197,1.21])){
  const spot=center.clone().addScaledVector(across,offset)
  const dest=spot.clone().addScaledVector(across,-.19).addScaledVector(normal,.528)
  dest.y=height4(dest.x,dest.z)
  if(!Number.isFinite(dest.y))continue
  let route=null
  if(m){
   const [x,z]=m.b.local(dest.x,dest.z)
   route=roomWalk20(m,(x-m.x)*m.face,z*m.face-threshold19(m))
  }else{
   const n=Math.ceil(dest.distanceTo(p)/.04)
   if(n>212)return null
   let can=true
   for(let i=1;i<n;i++){
    const v=dest.clone().lerp(p,i/n),h=height4(v.x,v.z)
    if(!Number.isFinite(h)||Math.abs(h-dest.y)>.174){can=false;break}
   }
   if(can)route=[dest]
  }
  if(route)return {spot,route,yaw,across,normal}
 }
 return null
}
function stopChalk20(){
 const a=chalkActor20
 if(!a)return
 chalkActor20=null
 if(a.panel){a.q.remove(a.panel);a.panel.material.map.dispose();a.panel.material.dispose()}
 const props=A16?.model?.rig16?.props
 if(props){props.chalk.visible=false;props.eraser20.visible=false}
 if(A16.action==='写黑板'){A16.action='';A16.duration=0}
}
// Find the most legible changed patch within the wrist's reach. No image data
// leaves the page. The original chalk strokes and any handwriting stay intact.
function pinInk20(a){
 const {q,spot,normal,across,prev,mat}=a
 const w=q.scale.x,h=q.scale.y,center=q.getWorldPosition(vec())
 const high=clamp(p.y+1.45*A16.model.scale.y-center.y,-h*.5+.31,h*.5-.31)
 const mid=spot.clone().sub(center).dot(across)
 const sample=image=>{
  const c=document.createElement('canvas');c.width=192;c.height=192
  const ctx=c.getContext('2d',{willReadFrequently:true})
  const ox=(.5+(mid-.256)/w)*image.width,oy=(.5-(high+.256)/h)*image.height
  ctx.drawImage(image,ox,oy,image.width*.512/w,image.height*.512/h,0,0,192,192)
  return {c,data:ctx.getImageData(0,0,192,192).data}
 }
 const prior=!a.clear&&a.m?BG20.get((a.m.grade+a.m.num+2)%3):prev
 const old=sample(prior||prev),now=sample(mat.map.image)
 let best=0,x=96,y=96
 for(let j=38;j<=150;j+=7)for(let i=52;i<=138;i+=7){
  let score=0
  for(let v=j-32;v<j+32;v+=2)for(let u=i-36;u<i+36;u+=2){
   const idx=(192*v+u)*4+1
   score+=Math.max(0,(a.clear?-1:1)*(now.data[idx]-old.data[idx])-25)
  }
  score/=1+.00007*((j-96)**2+(i-96)**2)
  if(score>best){best=score;x=i;y=j}
 }
 const cx=mid+(x-96)*.512/192,cy=high-(y-96)*.512/192
 a.pin=center.clone().addScaledVector(across,cx).addScaledVector(normal,.002)
 a.pin.y+=cy
 if(best<80)return
 const paper=painted(128,128,(g,W,H)=>{
  if(a.clear||a.m)g.drawImage(old.c,x-42,y-42,84,84,0,0,W,H)
  else{g.fillStyle='#27443d';g.fillRect(0,0,W,H)}
  const grad=g.createRadialGradient(64,64,28,64,64,64)
  grad.addColorStop(0,'#fff');grad.addColorStop(1,'#fff0')
  g.globalCompositeOperation='destination-in';g.fillStyle=grad;g.fillRect(0,0,128,128)
 },true)
 a.panel=face5(q,cx/w,cy/h,.0017,.224/w,.224/h,paper)
 a.panel.renderOrder=2;markPaper20(a.panel);sync13(a.panel)
 a.ink=paper.map.image.getContext('2d')
 a.ink.globalCompositeOperation='destination-out'
 a.ink.lineWidth=a.clear?73:33;a.ink.lineJoin=a.ink.lineCap='round'
}
function traceInk20(a,k){
 const v=a.clear?3:6,progress=k*v
 const s=.5-.5*cos(pi*progress),j=clamp(.5*(progress-Math.floor(progress))-.244,-.2,.2)
 const x=clamp(s+.038*sin(progress*13),0,1),y=clamp((Math.floor(progress)+.5+j+.123*sin(progress*9))/v,0,1)
 a.tip=a.pin.clone().addScaledVector(a.across,(x-.5)*.204)
 a.tip.y-=(y-.5)*.217
 if(!a.ink||a.last===k)return
 const ctx=a.ink
 ctx.beginPath();ctx.moveTo(...(a.from||[0,0]));ctx.lineTo(x*128,y*128);ctx.stroke()
 a.last=k;a.from=[x*128,y*128];a.panel.material.map.needsUpdate=true
 if(k>.988)a.panel.visible=false
}
function tickBoard20(dt){
 const a=chalkActor20
 if(!a||paused5()||A16.back)return
 if(a.q.material!==a.mat||a.m&&a.m!==here13()||seat||fly5||sports.kind||!feet4.ground||Math.abs(strideX19)+Math.abs(strideZ19)>.05)return stopChalk20()
 if(a.route.length){
  const q=a.route[0],dir=Math.atan2(q.x-p.x,p.z-q.z),d=Math.hypot(q.x-p.x,p.z-q.z)
  yaw5=turn16(yaw5,a.route.length===1?turn16(dir,a.yaw,ease16(1-d/.774)):dir,1-Math.exp(-6.37*dt))
  pitch5+=(-.269-pitch5)*(1-Math.exp(-6*dt))
  if(goStep20(a.route,dt,Math.min(2.18,1.01+2.1*d))===null)stopChalk20()
  return
 }
 a.wait+=dt
 yaw5=turn16(yaw5,a.yaw,1-Math.exp(-11*dt));pitch5+=(-.136-pitch5)*(1-Math.exp(-9.2*dt))
 A16.yaw=turn16(A16.yaw,a.yaw,1-Math.exp(-14*dt))
 if(a.wait<.201)return
 if(a.t===0){pinInk20(a);play16('写黑板',3.68)}
 a.t+=dt
 const k=clamp((a.t-.529)/(a.clear?1.394:2.218),0,1)
 a.alpha=ease16(a.t/.506)*(1-ease16((a.t-(a.clear?1.93:2.75))/.483))
 traceInk20(a,k)
 if(k>a.beat){a.beat+=a.clear?.351:.179;snd15('chalk')}
 if(a.t>(a.clear?2.44:3.27))stopChalk20()
}
// Position and orient the stick in the elbow frame after skeleton blending.
function chalkArm20(g,state){
 const a=chalkActor20,r=g.rig16
 if(!a.tip||state!=='写黑板')return
 const clear=a.clear,tool=clear?r.props.eraser20:r.props.chalk
 r.props.chalk.visible=!clear;tool.visible=true
 const inv=g.quaternion.clone().inverse()
 const goal=a.tip.clone().sub(g.position).applyQuaternion(inv).divide(g.scale)
 const grip=goal.clone().add(vec(.012,-.012,clear?.099:.087))
 const {arm,elbow}=r.joints[1]
 const pinch=clear?vec(-.018,-.357,0):vec(-.028,-.356,-.027)
 const offset=pinch.clone().add(vec(0,.351,0))
 reach20(g,1,grip,a.alpha)
 if(a.alpha>.98)for(let i=0;i<2;i++){
  reach20(g,1,grip.clone().sub(offset.clone().applyQuaternion(elbow.quaternion).applyQuaternion(arm.quaternion)),a.alpha)
 }
 const invArm=arm.quaternion.clone().multiply(elbow.quaternion).inverse()
 tool.position.copy(pinch)
 tool.quaternion.copy(invArm).multiply(new T.Quaternion().setFromUnitVectors(vec(0,-1,0),goal.clone().sub(grip).normalize()))
 if(clear)tool.quaternion.multiply(new T.Quaternion().setFromAxisAngle(vec(0,1,0),-.052+.1*sin(a.t*6)))
 tool.scale.set(1,clear?1.213:1.069,1)
 r.head.rotation.y-=.163*a.alpha
 r.head.rotation.x+=clamp((goal.y-1.501)*.692,-.174,.109)*a.alpha
}


// Blend adjacent phalanges across the crease. In the rest frame x points
// away from the body and a positive curl closes a finger towards the palm.
function fingerRig20(limb){
 const org=limb.originals19,rig=limb.digits20.map(n=>n-limb.start19)
 const links=[]
 for(let j=0;j<4;j++){
  const l=[.071,.078,.0718,.057][j],a=l*.447,b=l*.716
  const first=rig[j+1],end=rig[j+2],weight=new Float32Array(end-first)
  for(let k=first;k<end;k++){
   const h=-org[k*3+1]-.338
   weight[k-first]=h<0?-ease16(-h/.013):ease16((h-a+.005)/.01)+ease16((h-b+.004)/.008)
  }
  links.push({first,end,weight,l,a,b})
 }
 return {links,thumb:rig[1],pose:new Float64Array(9)}
}
function flexHand20(hand,i,state,t,dt,power){
 const right=i===1,s=right?1:-1
 const hold=phone211&&right|| (fitUse20?.grip>.01?fitUse20.hand===i&&!fitUse20.wall:right&&['喝水','吃饭','吃东西','挂祈福牌','开柜','推门','开灯','收好物品','接热水'].includes(state))
 const nib=!!seat?.d&&(state==='写字'||state==='答题'),pencil=right&&['写黑板','写字','答题'].includes(state)&&!(state==='写黑板'&&chalkActor20?.clear)
 const tool=!seat&&duty20().gear>=0&&(right||!!chore20)
 const peace=right&&state==='比耶',wave=right&&state==='挥手',book=state==='读书'||state==='拆信'
 const typing=state==='打字'&&typeDesk20&&!typeDesk20.end
 const washed=state==='洗手'||state==='趴桌'||state==='举手'
 const ball=['持球','运球','投篮'].includes(state)
 const data=hand.art20??=fingerRig20(hand),pose=data.pose,change=1-Math.exp(-20*dt)
 let dirty=false
 const set=(k,target)=>{
  const delta=target-pose[k]
  if(Math.abs(delta)>.0013)dirty=true
  pose[k]+=delta*(Math.abs(delta)<.0014?1:change)
 }
 for(let j=0;j<4;j++){
  const tap=typing?.198+.23*Math.pow(Math.max(0,sin(t*14.63+i*pi+j*1.585)),4):0
  const cr=shopping20.run
  const curl=withBasket20()&&(i===0||cr?.t>.33)?(i===0?.869:cr?.pay?.29:.647+j*.054):withTray20()?(serving20.run?.meal&&i===1?.927:.708+j*.045):fitUse20?.wall&&i===fitUse20.hand&&fitUse20.grip>.05?(j===0?.026:.817):fitUse20?.grip>.065&&i===fitUse20.hand?.242+fitUse20.grip*(fitUse20.sash?.623:.546):peace?(j<2?.034:.989):wave?.042:nib?(right?[.489,.842,.826,.967][j]:.075+.013*j):pencil?[.549,.742,.832,.843][j]:typing?tap:ball?.156+j*.022:
   book?(activeStudy20?.mode==='拆信'?.329:.272)+j*.013:tool?.797:washed?.069:hold?.568+j*.061:state==='写黑板'?.57:.135+.033*j+power*.258
  const spread=peace&&j<2?(j===0?-.224:.204):(j-1.5)*(wave?.113:ball?.129:washed?.043:typing?.059:.006)
  set(j,curl);set(j+4,spread)
 }
 set(8,withBasket20()&&(!i||shopping20.run?.t>.33)?.69:withTray20()?.771:nib?(right?1.054:.13):pencil?.978:book?.313:hold||tool?.796:peace?.938:wave||ball?.074:.243+power*.247)
 if(!dirty&&state===hand.pose19&&!hand.shaped20)return
 hand.pose19=state
 const pos=hand.forearm.attributes.position,nor=hand.forearm.attributes.normal
 const v=pos.array,n=nor.array,O=hand.originals19,N=hand.restNormal20,start=hand.start19*3
 const palm=hand.shaped20
 if(palm){v.set(hand.palm20,hand.firstHand*3);n.set(hand.dorsal20,hand.firstHand*3);hand.shaped20=false}
 // Oppose the thumb rather than scaling the whole hand when taking a tool.
 for(let id=0;id<data.thumb;id++){
  const k=3*id,m=start+k
  const pinch=pose[8]*ease16((-O[k+1]-.292)/.061)
  const angle=.477*pinch,c=cos(angle),d=sin(angle),z=O[k+2]+.031,y=O[k+1]+.301
  v[m]=O[k]-s*pinch*.002;v[m+1]=-.301+y*c+z*d;v[m+2]=-.031+z*c-y*d
  n[m]=N[k];n[m+1]=N[k+1]*c+N[k+2]*d;n[m+2]=N[k+2]*c-N[k+1]*d
 }
 for(let j=0;j<4;j++){
  const {first,end,a,b,weight}=data.links[j],q=pose[j]
  const spread=pose[j+4],sw=sin(spread),cw=cos(spread)
  const angle=q*(book?.491:.888),second=angle+1.33*q,last=second+.804*q
  const si=[sin(angle),sin(second),sin(last)],co=[cos(angle),cos(second),cos(last)]
  const cx=[0,-a*si[0],-a*si[0]-(b-a)*si[1]],cy=[0,-a*co[0],-a*co[0]-(b-a)*co[1]],root=[0,a,b],z0=(j-1.5)*.019
  for(let id=first;id<end;id++){
   const k=id*3,m=k+start,link=weight[id-first],e=Math.max(0,link|0),f=Math.min(e+1,2),blend=Math.max(0,link-e),damp=1+Math.min(link,0)
   const x=O[k]*s,y=O[k+1]+.338,z=O[k+2]-z0
   const u=co[e]*(1-blend)+co[f]*blend,w=si[e]*(1-blend)+si[f]*blend
   const X=x*u+y*w+(cx[e]+root[e]*si[e])*(1-blend)+(cx[f]+root[f]*si[f])*blend
   const Y=-x*w+y*u+(cy[e]+root[e]*co[e])*(1-blend)+(cy[f]+root[f]*co[f])*blend
   v[m]=s*(x+(X-x)*damp);v[m+1]=O[k+1]+(Y*cw+z*sw-y)*damp;v[m+2]=O[k+2]+(z*(cw-1)-Y*sw)*damp
   const A=N[k],B=N[k+1],C=N[k+2],P=A*u+s*B*w,R=B*u-s*A*w
   n[m]=A+(P-A)*damp;n[m+1]=B+(R*cw+C*sw-B)*damp;n[m+2]=C+(C*(cw-1)-R*sw)*damp
  }
 }
 for(const v of [pos,nor]){
  v.updateRange.offset=palm?hand.firstHand*3:start;v.updateRange.count=v.array.length-v.updateRange.offset;v.needsUpdate=true
 }
}


// Close-range use pulls a real classroom leaf. Remote classroom controls keep
// working while seated or in the back row. The save changes only at contact.
let latched20=null
function tryDoor20(m,v){
 if(latched20||m.effects13.open===v)return true
 if(inside5!==m.b||Math.abs(feet4.floor-level(m))>.241||seat||A16.back||fly5||chore20||!feet4.ground||sports.kind||tween19.has(m))return false
 const [U,V]=m.b.local(p.x,p.z),x=(U-m.x)*m.face,z=V*m.face-threshold19(m)
 const inside=z>.001
 if(Math.abs(x-m.u)>.887&&Math.abs(x-m.u-1.059)>.778||z< -1.612||z>1.42)return false
 if(inside&&!v&&z>.35)return false
 if(inside&&!v){notify('往教室里走一步，再合上门');return true}
 const L=m.door-.043,hinge=m.u+m.door*.5,d=v?1:-1
 const source=hinge-d*(L-.184)
 const sx=source+(inside?-.079:.173*d),sz=inside?.354:-.668
 const vector=(x,z)=>{const [X,Z]=world(m,x,z);return vec(X,level(m),Z)}
 const valid=(a,b)=>{
  const n=Math.ceil(a.distanceTo(b)/.018)
  if(n>185)return false
  for(let i=1;i<=n;i++){
   const q=a.clone().lerp(b,i/n),h=height4(q.x,q.z)
   if(!Number.isFinite(h)||Math.abs(h-level(m))>.198)return false
  }
  return n>=0
 }
 const dst=vector(sx,sz),via=vector(x,sz)
 let path=null
 if(inside)path=roomWalk20(m,sx,sz)
 else if(valid(p,dst))path=[dst]
 else if(valid(p,via)&&valid(via,dst))path=[via,dst]
 if(!path){
  if(!inside&&z> -1.506&&Math.abs(x-hinge)<L+.237){notify('站到走廊一侧再试试');return true}
  return false
 }
 // Remain outside the full swept sector while the door finishes rotating.
 const shift=t=>{
  const a=clamp(t,0,1)
  if(inside)return dst
  const swing=ease16(Math.min(a*2.17,1)),relax=ease16((a-.627)/.373)
  return vector(sx+(m.u-sx)*ease16(a),sz-(L-.191)*swing+.689*relax)
 }
 if(!inside){
  let last=dst
  for(let k=1;k<=24;k++){
   const next=shift(k/24)
   if(!valid(last,next)){notify('门外暂时没有空位');return true}
   last=next
  }
 }
 stopChalk20()
 latched20={m,v,path,shift,inside,t:0,side:inside?1:-d,committed:false,aim:pointYaw20(m,sx,sz,sx,-.183),grip:0}
 releaseInput()
 return true
}
function finishDoor20(){
 const a=latched20
 if(!a)return
 if(a.m.lever20){a.m.lever20.rotation.z=0;sync13(a.m.lever20)}
 if(a.committed){a.m.door13.rotation.y=a.v?-pi:0;sync13(a.m.door13)}
 if(A16.action==='推门')A16.action=''
 latched20=null
}
function tickHandle20(dt){
 const a=latched20
 if(!a||paused5())return
 const {m,v,path}=a
 if(inside5!==m.b||seat||fly5)return finishDoor20()
 const turn=(dir,pitch,rate)=>{
  yaw5=turn16(yaw5,dir,1-Math.exp(-dt*rate));pitch5+=(pitch-pitch5)*(1-Math.exp(-dt*rate))
 }
 if(path.length){
  const q=path[0],phi=Math.atan2(q.x-p.x,p.z-q.z)
  turn(turn16(phi,a.aim,ease16(1-q.distanceTo(p)/.609)),-.334,7.02)
  if(goStep20(path,dt,1.935)===null)return finishDoor20()
  return
 }
 if(!a.t)play16('推门',1.989)
 a.t+=dt
 const k=clamp((a.t-.411)/1.038,0,1)
 const t=ease16(k)
 if(k>0&&!a.committed){
  snd15('open')
  // Finish any previous curtain movement, then keep the hinge driven by this action.
  a.committed=true;changeRoom19(m,'open',v);tween19.delete(m)
  emit('room',m.id13,{...m.effects13});store()
 }
 if(a.committed){
  m.door13.rotation.y=-pi*(v?t:1-t);sync13(m.door13)
  if(!a.inside){
   const foot=a.shift(k)
   p.copy(foot);feet4.floor=foot.y;feet4.ground=true
  }
 }
 const press=ease16((a.t-.283)/.119)*(1-ease16((a.t-.541)/.178))
 m.lever20.rotation.z=m.kind==='class'?0:-.32*press;sync13(m.lever20)
 const point=m.lever20.localToWorld(m.kind==='class'?vec(0,.099,a.side*.108):vec(.079,.004,a.side*.089))
 a.point=point
 a.grip=ease16((a.t-.061)/.321)*(1-ease16((k-(a.inside?.061:.254))/(a.inside?.163:.207)))
 const direct=Math.atan2(point.x-p.x,p.z-point.z)
 const final=pointYaw20(m,m.u,-.69,m.u,1.6)
 const aim=turn16(turn16(a.aim,direct,.19),a.inside?a.aim:final,ease16((k-.292)/.534))
 turn(aim,-.469+.331*ease16((k-.249)/.724),10.8)
 A16.yaw=turn16(A16.yaw,aim,1-Math.exp(-14*dt))
 if(k===1)finishDoor20()
}
function latchArm20(g,state){
 const a=latched20
 if(!a?.point||!a.grip)return
 const r=g.rig16,q=a.point.clone().sub(g.position).applyQuaternion(g.quaternion.clone().inverse()).divide(g.scale)
 const side=a.inside||a.v?1:0
 const v=r.joints[side].arm
 const dip=clamp((v.position.y-q.y-.242)*.769,0,.226)*a.grip
 r.body.rotation.x-=dip;r.head.rotation.x-=a.grip*.249-dip*.788
 for(const j of r.joints){j.arm.position.y-=dip*.243;j.arm.position.z-=dip*.426}
 q.z+=.029;q.y+=.025
 reach20(g,side,q,a.grip)
}

const pinStory20=[
 {title:'池中有信',short:'荷花池',clue:'水中会有第二栋教学楼。',where:'荷花池南岸',line:'荷叶挨着荷叶，涟漪把窗户折成了信。',detail:'按 E 俯身看鱼，轻点水面，等三尾鱼游近。冬天在冰上点出三朵霜花也可以。',stop:19,ink:'#245d55'},
 {title:'风的回音',short:'祈福树',clue:'红绳尽头，风路过时会动。',where:'小花园的祈福树',line:'那年写在木牌上的话，只有风和树知道。',detail:'寻找挂着丝带的风铃，留下一句愿望，亲手把它系在树枝上。',stop:18,ink:'#a74632'},
 {title:'夹在书里',short:'图书馆',clue:'合上的书里，也有一整个秋天。',where:'图书馆的阅览桌',line:'借来的书要归还，读过的下午可以留下。',detail:'在阅览桌找出四枚银杏叶，按页码复原手写的短诗，盖下藏书章。',stop:123,ink:'#9a4d29'},
 {title:'越过白线',short:'操场',clue:'一张折了两次的草稿纸也有翅膀。',where:'操场中圈',line:'那天最远的一架纸飞机，刚好飞过了下课铃。',detail:'在操场折一架纸飞机，调整角度和力度，迎着风越过第一条距离线。',stop:68,ink:'#21588a'},
 {title:'晚霞自习',short:'启凤楼',clue:'去离云最近的那层楼，等天边变成橘色。',where:'启凤楼六层西窗',line:'太阳落山的时间，正好够写完最后一道题。',detail:'从启凤楼一层右手边坐电梯到六层，到西窗把落日装进取景框。',stop:119,ink:'#824255'},
 {title:'二十年后',short:'教室',clue:'课桌上的信封，收件人和寄件人同名。',where:'自己的班级',line:'等你读到这里，再说一次今天过得怎么样。',detail:'在任意教室选一张课桌，写给二十年后的自己，给信封盖时间邮戳。信始终留在本地。',stop:3,ink:'#284868'}
]
function validPins20(d,plain){
 if(d?.pins20!=null&&(!plain(d.pins20)||Object.entries(d.pins20).some(([k,s])=>
  !/^[0-5]$/.test(k)||!plain(s)||typeof s.kind!=='string'||s.kind.length>24||
  !Number.isInteger(s.day)||s.day<0||!Number.isInteger(s.minute)||s.minute<0||s.minute>=1440)))return false
 if(d?.grad20!=null&&(typeof d.grad20!=='boolean'||d.grad20&&Object.keys(d?.pins20||{}).length!==6))return false
 if(d?.badge20!=null&&(!Number.isInteger(d.badge20)||!d.pins20?.[d.badge20]))return false
 if(d?.mail20!=null&&(!Array.isArray(d.mail20)||d.mail20.length>6||d.mail20.some(t=>typeof t!=='string'||t.length>90)))return false
 return true
}
function pinCount20(){return Object.keys(S.pins20||{}).length}
function recordPin20(i,kind,minute=S.minutes){
 if(S.pins20?.[i])return false
 S.pins20??={}
 S.pins20[i]={day:S.days,minute:Math.floor(minute)%1440,kind}
 const all=pinCount20()===6
 store(all?'六张纪念卡集齐了 · 在书包查看毕业纪念章':'收到了「'+pinStory20[i].title+'」　·　按 B 查看课后拾光')
 snd15('page')
 return true
}
function nextSite20(i){
 if(i===3)return gliderDesk20()
 if(i===5)return goRoom(myClass16(A16.style)||classes5[0])
 if(i===4&&typeof westWindow20==='function')return westWindow20()
 warp5(pinStory20[i].stop)
}
function cardBook20(i=null,back=false,turn=false){
 const count=pinCount20(),info=pinStory20[i],s=S.pins20?.[i]
 const stats='校园明信片　/　'+count+' 张　·　共六张'
 if(!info){
  panel('课后拾光',stats)
  const rack=node('div',null,body,'atlas20')
  pinStory20.forEach(({title,short,clue},id)=>{
   const got=S.pins20?.[id]
   const b=button('0'+(id+1)+'　'+(got?title:short),()=>cardBook20(id),got?'第 '+got.day+' 天　·　'+timeLabel20(got.minute):clue,'',rack)
   b.prepend(postcard20(id,474,!got))
  })
  if(count===6)giftRack20()
  else p14('可以从任意一条线索开始。每张都有一枚徽章，集齐六张后可以领毕业章。')
  return
 }
 panel(info.title,(s?'第 '+s.day+' 天　·　'+timeLabel20(s.minute):'待发现')+'　/　'+info.where)
 const mount=node('div',null,body,'mailPage20')
 const c=postcard20(i,1260,!s,back)
 if(turn)c.classList.add('turn')
 if(s){c.classList.add('note');c.onclick=()=>cardBook20(i,!back,true)}
 mount.append(c)
 if(!s){
  p14(info.clue)
  button('看地点与提示',()=>{panel(info.where,stats);p14(info.detail);main('前往附近',()=>nextSite20(i));button('回到卡册',()=>cardBook20())},'想自己寻找的话，可以先跳过')
 }else{
  const line=row()
  main(back?'看正面':'翻到背面',()=>cardBook20(i,!back,true),'',line)
  button('写一行纪念',()=>notePin20(i),'','',line)
  button('保存明信片',()=>printCard20(i,back),'','',line)
  button('再去看看',()=>nextSite20(i),info.where)
  chooseBrooch20(i)
 }
 const line=row()
 button('上一张',()=>cardBook20((i+5)%6),'','',line)
 button('全部明信片',()=>cardBook20(),'','',line)
 button('下一张',()=>cardBook20((i+1)%6),'','',line)
}
function notePin20(i){
 panel('写在背面',pinStory20[i].title+'　/　只保存在本机')
 const field=node('textarea',null,body,'note')
 field.maxLength=90;field.placeholder='记住今天的一件小事……';field.value=S.mail20?.[i]||''
 main('收回卡册',()=>{
  S.mail20??=Array(6).fill('')
  while(S.mail20.length<6)S.mail20.push('')
  S.mail20[i]=field.value.trim().replace(/\s+/g,' ')
  store();cardBook20(i,true)
 })
 button('返回',()=>cardBook20(i,true))
 if(!mobile)field.focus()
}
function printCard20(i,back){
 const c=postcard20(i,2160,false,back)
 c.toBlob(blob=>{if(blob)export15(blob,'_拾光_'+pinStory20[i].title+(back?'_背面':'')+'.png')})
}

// Six original linocut-style campus prints. Draw at the requested resolution
// for the album, the reverse, and the 2160 × 1440 local export.
function postcard20(i,width=1080,hint=false,back=false){
 const info=pinStory20[i],mark=info.ink,entry=S.pins20?.[i]
 const c=document.createElement('canvas'),a=c.getContext('2d')
 c.width=width;c.height=width*2/3
 c.setAttribute('aria-label',info.title+' · '+(hint?'线索':back?'背面':'正面'))
 const r=seeded4(1003+i*13)
 a.scale(width/1080,width/1080)
 const paper='#f8f1dc',ink='#203f3c'
 function rect(x,y,w,h,k){a.fillStyle=k;a.fillRect(x,y,w,h)}
 function txt(t,x,y,size,col=ink,font=kai,weight=600,align='left',w=1028){
  a.fillStyle=col;a.textAlign=align;a.textBaseline='middle';a.font=weight+' '+size+'px '+font;a.fillText(t,x,y,w)
 }
 function polygon(color,p){
  a.fillStyle=color;a.beginPath();a.moveTo(...p[0]);for(let j=1;j<p.length;j++)a.lineTo(...p[j]);a.closePath();a.fill()
 }
 function stroke(color,w,p){
  a.lineJoin=a.lineCap='round';a.strokeStyle=color;a.lineWidth=w;a.beginPath();a.moveTo(...p[0])
  for(let j=1;j<p.length;j++)a.lineTo(...p[j]);a.stroke()
 }
 function oval(x,y,u,v,k,t=0,start=0,span=tau){a.fillStyle=k;a.beginPath();a.ellipse(x,y,u,v,t,start,start+span);a.fill()}
 function grad(list,y=0,h=571){const g=a.createLinearGradient(0,y,0,h);list.forEach((b,k)=>g.addColorStop(k/(list.length-1),b));return g}
 function cloud(x,y,size,col){
  for(let j=0;j<18;j++){
   const n=r()*2-1
   oval(x+size*n,y+r()*7*size/70,size*(.17+r()*.28),size*(.071+.211*(1-Math.abs(n)))*(.35+r()*.81),col)
  }
 }
 function hills(y,k,h=132){
  let p=[[0,590],[0,y]]
  const base=r()*10
  for(let x=0;x<=1080;x+=8)p.push([x,y-h*(.43+.23*cos(x*.018+base)+.108*cos(x*.035+2)+.113*sin(x*.011+base)+r()*.103)])
  polygon(k,p.concat([[1080,590]]))
 }
 function branch(x,y,u,v,w,palette){
  stroke(palette[0],w,[[x,y],[x+u*.44,y+v*.276],[x+u*.69,y+v*.71],[x+u,y+v]])
  for(let i=0;i<11;i++){
   const px=x+u*(.21+r()*.82),py=y+v*(px-x)/u,s=42+r()*59
   stroke(palette[0],w*.28,[[px,py],[px+s,py+.57*s]])
   for(let j=0;j<29;j++){
    const t=tau*r(),q=Math.sqrt(r())*s
    oval(px+q*cos(t),py+q*.76*sin(t),11+r()*27,4+r()*9,palette[1+Math.floor(r()*(palette.length-1))],t+.5)
   }
  }
 }
 function plane(x,y,scale,ang,col){
  a.save();a.translate(x,y);a.rotate(ang);a.scale(scale,scale)
  polygon(col,[[-120,-64],[184,-14],[-22,-1]])
  polygon('#cfb69b',[[-22,-1],[184,-14],[-45,52]])
  polygon('#887561',[[-45,52],[-21,14],[61,5]])
  polygon(col,[[-21,14],[184,-14],[-2,71]])
  a.restore()
 }
 function water(){
  rect(0,0,1080,600,grad(['#a5c9c0','#4b9893','#0f5059','#1a4249']))
  for(let i=0;i<290;i++){
   let y=40+r()*514,x=r()*1051
   stroke(i%5?'#7ed6ba4f':'#e9f4cb66',1+r()*5,[[x,y],[x+32*r(),y-1],[x+120*r(),y+1]])
  }
  function fish(x,y,ang,scale,col){
   a.save();a.translate(x,y);a.rotate(ang);a.scale(scale,scale)
   polygon('#d0daba',[[-30,0],[-84,-31],[-71,-1],[-90,28]])
   oval(0,0,54,18,col);oval(17,0,36,21,col)
   for(let s of [-1,1]){
    oval(2,17*s,17,7,'#ffdab5',-.56*s)
    oval(35,13*s,3,3,'#402920')
   }
   oval(30,1,14,16,'#dd4e23');oval(-7,-6,15,12,'#ee6926');oval(-26,10,11,5,'#de5c23')
   a.restore()
  }
  for(let q of [[410,210,-.64,.91],[578,269,-2.63,1.319],[412,354,-.71,.794],[711,174,2.74,.81]])fish(...q,'#f8e9cc')
  for(let j=0;j<4;j++){
   a.strokeStyle=j%2?'#e4edd595':'#bedfc7';a.lineWidth=j%2?1:3;a.beginPath();a.ellipse(514,189,81+j*46,43+j*23,0,j*.363,j*.363+4.95);a.stroke()
  }
  for(let j=0;j<22;j++){
   const x=j<11?r()*262:770+r()*308,y=73+r()*529,b=44+93*r(),t=r()*pi
   const fill=['#1f6951','#98af55','#49884d','#61964e','#366948'][j%5]
   oval(x,y+14,b,b*.76,'#183e4159',0,t,.94*tau)
   oval(x,y,b,b*.736,fill,0,t,.943*tau)
   for(let k=0;k<=12;k++){
    const d=t+tau*.936*k/12
    stroke('#c0cd7a95',1.6,[[x,y],[x+.41*b*cos(d+.098),y+.308*b*sin(d+.098)],[x+.92*b*cos(d),y+.673*b*sin(d)]])
   }
  }
  for(let [x,y,s] of [[193,351,1.14],[821,196,.835],[942,437,.43]]){
   stroke('#60804a',6,[[x,y],[x+41*s,y+162*s]])
   for(let j=0;j<18;j++){
    const ang=(j-8.5)*.185,h=s*(49+r()*35)
    oval(x+sin(ang)*h*.75,y-cos(ang)*h*.69,h*.75,h*.225,['#bf5664','#de7379','#ffb9a1','#fff1cf'][j%4],ang-pi*.5)
   }
   oval(x,y,19*s,10*s,'#ffd36b')
  }
 }
 function chime(){
  rect(0,0,1080,610,grad(['#9cc6b9','#f6db9d','#fff5c3']))
  oval(366,294,201,201,'#fff5ca')
  hills(516,'#b7c096',154);hills(568,'#528476',116)
  branch(-81,236,677,-198,20,['#3a5444','#2d6654','#396548','#62954d','#8ca94f','#abbf5f'])
  branch(1154,274,-581,-269,19,['#463d2c','#4c5b32','#528647','#b2b652','#8b9d46'])
  for(let j of [-1,0,1]){
   const X=539+j*182,Y=184+j*j*49
   stroke('#87382a',3,[[X,7],[X,Y+72]])
   for(let k=0;k<4;k++)oval(X-5+k*4,Y-47-k*6,10,11,'#a6422c')
   a.save();a.translate(X,Y);a.rotate(j*.096+.053);a.scale(j?.75:1,j?.75:1)
   a.beginPath();a.moveTo(-86,64);a.bezierCurveTo(-51,13,-87,-64,0,-59);a.bezierCurveTo(79,-69,54,19,85,64)
   a.fillStyle='#314836';a.fill();oval(0,64,87,12,'#1d352c');oval(0,73,14,14,'#ce8e4b')
   for(let j=0;j<9;j++)oval(-52+13*j,22,4,4,'#bba657')
   stroke('#78522b',2,[[0,77],[0,139]])
   a.translate(0,129);a.rotate(.21+.246*j)
   rect(-28,0,56,207,'#bf4431');rect(-24,4,48,198,'#a83b26')
   Array.from(['平安','如愿','从容'][j+1]).forEach((t,k)=>txt(t,0,50+k*52,35,paper,kai,500,'center'))
   a.restore()
  }
  for(let k=0;k<32;k++)oval(76+r()*944,144+430*r(),5+12*r(),3+r()*3,k%2?'#bc7837':'#c4b13d',r()*pi)
 }
 function shelves(){
  rect(0,0,1080,580,grad(['#8db2a0','#eed091','#e3a24f']))
  oval(705,218,212,212,'#ffecb4');hills(441,'#c58a4b',88)
  branch(1052,16,-353,209,14,['#8c5528','#b36527','#e5ae2c','#ffe18c'])
  for(let x of [200,442,706,963])rect(x,20,18,436,'#80502c')
  rect(59,271,966,14,'#6e4226');rect(5,396,1080,238,'#6e422e')
  for(let i=0;i<8;i++){
   const x=38+i*52,y=69+(i*1742%129),col=['#504437','#365e52','#a83826','#2c454a','#8b592e'][i%5]
   rect(x,y,47,404-y,col);rect(x+3,y+3,41,3,'#dcb373')
   rect(x+5,y+36,37,102,'#f5dba2');rect(x+5,358,37,6,'#dcb373')
   Array.from(['数 学','语 文','物 理','化 学','英 语','地 理','历 史','生 物'][i]).forEach((t,k)=>txt(t,x+23,y+58+k*28,23,col,kai,600,'center'))
  }
  polygon('#462d21',[[164,424],[708,366],[927,507],[592,591],[126,544]])
  for(let k=0;k<5;k++){
   a.save();a.translate(0,-k*4)
   polygon(k===4?'#edd8b3':'#c9a979',[[241,427],[445,401],[542,442],[615,398],[879,374],[991,513],[659,557],[554,548],[243,574]])
   a.restore()
  }
  for(let j=0;j<8;j++)stroke('#ad8261',3,[[306+j,422+14*j],[502+4*j,411+j*13]])
  for(const [x,y,s] of [[741,480,1],[594,220,.63],[917,285,.76],[491,389,.47],[838,91,.59]]){
   a.save();a.translate(x,y);a.scale(s,s);a.rotate(.32)
   stroke('#b8852d',4,[[0,30],[12,-50]])
   for(let k=-18;k<19;k++)oval(11+sin(k*.084)*31,-20-28*cos(k*.084),42,10,k%2?'#da9c23':'#e3ad33',k*.084-pi*.5)
   a.restore()
  }
 }
 function sky(i){
  const night=i===4
  rect(0,0,1080,603,grad(night?['#324e73','#cd786d','#ffb575','#ffedb3']:['#2b76a6','#9edce0','#fbf3c2']))
  if(night)oval(664,296,79,79,'#fff1b9')
  for(let k=0;k<7;k++)cloud(48+r()*1000,50+249*r(),62+92*r(),night?'#ef9e77':'#fff5dc')
  hills(444,night?'#a66c6d':'#73a9a4',103)
  hills(473,night?'#5c5869':'#376862',91)
  for(let j=0;j<24;j++){
   const x=j*45,y=416-r()*42
   rect(x,y,45,93,night?'#3b4150':'#e4d4b6')
   for(let k=0;k<3;k++)for(let w=0;w<3;w++){
    rect(x+6+w*12,y+11+k*18,7,9,night&&r()>.47?'#ffcd7b':night?'#282f43':'#3d5857')
   }
  }
  rect(0,468,1080,155,night?'#244344':'#5b955e')
  for(let j=0;j<36;j++)oval(23+31*j,469,15+r()*11,18+r()*28,night?'#252e41':'#245b4b')
  for(let k=0;k<6;k++){
   a.beginPath();a.ellipse(563,636,606-23*k,155-9*k,0,pi,tau)
   a.strokeStyle=k%2?'#da714f':'#bb583b';a.lineWidth=21;a.stroke()
   a.strokeStyle='#ffe1a6';a.lineWidth=1.7;a.stroke()
  }
  if(night){
   for(let x of [38,274,886,1011]){
    rect(x,27,23,567,'#39394a');rect(x+20,39,4,542,'#8f5c59')
   }
   rect(18,135,1045,11,'#39394a')
   for(let k=0;k<7;k++){
    const x=354+r()*450,y=145+r()*99,t=11+r()*11
    stroke('#4a3943',3,[[x-t,y],[x-.36*t,y+2],[x,y+7],[x+5,y-1],[x+t,y-5]])
   }
   for(let i=0;i<12;i++)oval(164+44*cos(i*1.25),370+16*i,61,16,i%2?'#383946':'#2b3439',i%2?.57:-.67)
   polygon('#643e39',[[129,487],[219,487],[208,553],[141,553]])
  }else{
   a.strokeStyle='#fcf0d9';a.lineWidth=3.3;a.setLineDash([14,12])
   a.beginPath();a.moveTo(37,311);a.bezierCurveTo(580,525,526,246,391,248)
   a.bezierCurveTo(219,250,214,522,631,265);a.stroke();a.setLineDash([])
   plane(708,202,1.45,-.32,'#fff9df')
   plane(204,128,.442,-.39,'#f1b34f')
  }
 }
 function letter(){
  rect(0,0,1080,590,'#223e43')
  for(let j=0;j<179;j++){
   const x=1080*r(),y=345*r()
   stroke('#a0bcb01b',r()*12,[[x,y],[x+121*r(),y-28*r()]])
  }
  txt('二 十 年 后 的 我',534,112,56,'#fff2d5',kai,500,'center')
  stroke('#ebc85b',3,[[235,156],[515,154],[849,157]])
  rect(32,251,1015,15,'#98623b');rect(34,269,1011,343,'#946343')
  for(let j=0;j<65;j++)stroke('#d5a36346',2,[[36,268+5*j],[409,268+5*j+7*r()],[1051,269+5*j]])
  for(let j=0;j<4;j++){
   rect(17,404-36*j,248-9*j,39,['#406561','#243f4b','#a64930','#29434c'][j])
   rect(47,411-36*j,202-8*j,21,j%2?'#eadab6':'#cead77')
  }
  a.save();a.translate(538,373);a.rotate(-.124)
  rect(-250,-133,520,314,'#50311fb5');rect(-250,-145,515,310,'#efc787')
  polygon('#cd9b5f',[[-250,-145],[24,93],[265,-145]])
  polygon('#ffe1aa',[[-250,165],[-7,-18],[265,165]])
  polygon('#feeac0',[[-250,-145],[16,40],[265,-145]])
  oval(13,37,43,43,'#ad402c');oval(13,37,34,34,'#c35339')
  txt('一',13,37,39,paper,kai,600,'center');a.restore()
  a.save();a.translate(809,456);a.rotate(-1.12)
  rect(27,-10,245,18,'#1f4b3e');rect(29,-5,242,3,'#6b9678')
  polygon('#f2cd8a',[[0,0],[27,-10],[27,10]]);polygon('#282323',[[0,0],[8,-3],[8,3]])
  rect(254,-10,15,20,'#c49651');rect(268,-10,29,20,'#8f4831');a.restore()
 }
 function stamp(x,y,k,s){
  a.save();a.translate(x,y);a.rotate(-.165);a.scale(s,s)
  a.lineWidth=3.4;a.strokeStyle=k
  for(let n of [68,58]){a.beginPath();a.arc(0,0,n,0,tau);a.stroke()}
  rect(-58,-14,116,2,k);rect(-58,16,116,2,k)
  txt('凤 城',0,-34,19,k,kai,600,'center')
  txt('一 中',0,36,19,k,kai,600,'center')
  txt('FC · 0'+(i+1),0,1,20,k,'serif',700,'center')
  a.restore()
 }
 rect(0,0,1080,720,paper)
 if(back){
  for(let j=0;j<6;j++){a.lineWidth=2;a.strokeStyle=mark;a.strokeRect(55+j*52,52,39,46)}
  txt('凤 城 一 中　·　课 后 拾 光',55,146,23,mark)
  rect(711,49,1.5,604,'#b5a783')
  for(let y=259;y<=614;y+=66)rect(55,y,600,1.45,'#c3b28c')
  const message=S.mail20?.[i]||info.line
  const words=Array.from(message)
  for(let j=0;j<6&&words.length;j++){
   let n=15
   while(n<19&&words[n]&&/[。，、！？；：。”’》】）…]/u.test(words[n]))n++
   if(n>=words.length-1)n=words.length
   if(words.length>n&&/[《“‘【（]/.test(words[n-1]))n--
   if(j===5)n=words.length
   txt(words.splice(0,n).join(''),61,228+j*66,35,'#253a45',kai,500,'left',583)
  }
  rect(866,62,139,158,mark)
  for(let j=0;j<=10;j++){for(let k of [0,1])oval(866+13.9*j,62+158*k,4,4,paper)}
  for(let j=0;j<=12;j++){for(let k of [0,1])oval(866+139*k,62+j*158/12,4,4,paper)}
  plane(923,139,.321,-.54,paper);txt('拾  光',937,189,19,paper,kai,500,'center')
  stamp(842,222,'#9e402fc0',1.031)
  txt('第 '+(entry?.day||1)+' 天',755,399,31,mark)
  txt(timeLabel20(entry?.minute||0),755,452,41,mark,'serif')
  txt(info.where,755,575,28,mark,kai,600,'left',273);rect(753,605,276,2,mark)
 }else{
  a.save();a.beginPath();a.rect(35,33,1010,534);a.clip()
  ;[water,chime,shelves,sky,sky,letter][i](i)
  if(hint){
   rect(0,0,1080,600,'#efe7cef6')
   for(let y=62;y<570;y+=42)for(let x=68;x<1042;x+=42)oval(x,y,2,2,'#aea4827a')
   a.save();a.translate(530,293);a.rotate(-.12);a.scale(2,2);stamp(0,0,mark,.94);a.restore()
  }
  a.restore()
  txt(hint?info.short:info.title,43,630,57,mark)
  txt(hint?info.clue:info.line,48,680,23,mark,kai,500)
  txt('凤 城 一 中　 /　 课 后 拾 光',745,643,21,mark,kai,600,'right')
  if(hint)plane(901,641,.474,-.197,mark)
  else stamp(946,626,'#a44331de',.967)
 }
 if(width>520)grain5(a,c.width,c.height,r,16)
 return c
}

// One physical tablet moves from the hands to the lower cord. The two small bells
// share a gust but swing and settle at slightly different frequencies.
const bell20={x:20.235,z:-66.414,mid:1.507,alpha:-.415,chimes:[],run:null,hit:-50}
const cordNames20=['朱砂','天青','杏黄']
const ribbonHues20=[['#a92520','#c63624','#ffe2a5'],['#154f53','#216467','#f2e5b8'],['#bf6934','#de9c46','#fff1ca']]
function buildBells20(){
 const b=bell20,o=b.root=group5(scene,b.x,0,b.z,b.alpha)
 const plate=b.plate=group5(o,0,b.mid,0)
 b.cord=group5(o,0,2.844,0)
 const sphere=new T.SphereBufferGeometry(1,16,8)
 batch5(b.cord,()=>{
  cyl(0,-.495,0,.006,.006,.99,0xa22b23)
  for(let k=0;k<3;k++)cyl(0,-.949-.014*k,0,.016,.015,.012,k%2?0xb73c28:0xf8bf58)
 })
 batch5(plate,()=>{
  box(0,0,-.009,.342,.602,.024,0x5a251e)
  for(let j of [-1,1])box(j*.169,0,-.004,.012,.613,.033,0xa86b32)
  for(let s of [-1,1]){
   box(0,.302*s,-.004,.351,.012,.033,0xc58743)
   box(.048*s,.329,0,.009,.115,.011,0xb13023,0,0,s*1.099)
   for(let k of [-1,1])add(sphere,k*.136,s*.278,.012,.007,.007,.006,0xd9b061)
  }
  for(let k=0;k<4;k++){
   const x=k%2?1:-1,y=k<2?1:-1
   box(x*.022,.367+y*.022,0,.014,.066,.015,k%2?0xd64235:0xb42316,0,0,-x*y*.805)
  }
  add(sphere,0,.368,.002,.019,.019,.02,0xf3c26a)
  for(let j=0;j<4;j++)cyl(0,-.315-j*.027,0,.013,.015,.032,j%2?0xde4133:0xeeb450)
 })
 b.fringe=group5(plate,0,-.411,0)
 batch5(b.fringe,()=>{
  for(let k=-4;k<=4;k++)box(.0048*k,-.073,.005*cos(k),.006,.14+.017*cos(k),.006,k%2?0xbf2521:0xf64832,0,0,.039*k)
 })
 prayer14=face5(plate,0,0,.008,.327,.589,unique('wish14',()=>new T.MeshBasicMaterial({color:0xaa261a})))
 for(let j of [-1,1]){
  const q=group5(o,j*.54,2.847,-.072)
  const h=group5(q,0,-.571,0)
  batch5(q,()=>{cyl(0,-.282,0,.004,.006,.578,0xcb3527)})
  batch5(h,()=>{
   for(let k=0;k<6;k++)cyl(0,.012*k,0,.015,.016,.013,k%2?0xcf402a:0xf3d782)
   add(sphere,0,0,0,.018,.026,.019,0xb77725)
   for(let [y,t,base,hue] of [[-.042,.017,.066,0x8f8248],[-.065,.066,.082,0x5c6543],[-.088,.082,.086,0x3f6454],[-.111,.086,.09,0x32594f],[-.134,.09,.103,0x405b4e],[-.157,.103,.127,0x2c423d],[-.179,.129,.13,0xb08d54]]){
    cyl(0,y,0,t,base,.024,hue,28)
   }
   for(let i=0;i<13;i++)add(sphere,.09*cos(i*tau/13),-.119,.09*sin(i*tau/13),.006,.006,.006,0xe7ca7e)
   cyl(0,-.231,0,.004,.004,.145,0xb05a29)
   add(sphere,0,-.206,0,.022,.026,.022,0xc68747)
  })
  const tail=group5(h,0,-.287,0)
  batch5(tail,()=>{
   box(0,-.18,0,.088,.36,.008,0xab2e21);box(0,-.175,.004,.076,.337,.004,0xde5940)
   for(let y of [-.018,-.33])box(0,y,.009,.08,.011,.003,0xe9b654)
  })
  const tag=painted(128,512,(a,W,H)=>{
   for(const [k,t] of [...(j>0?'从容':'平安')].entries())ink5(a,t,W/2,123+212*k,95,'#ffe6a6',121,kai)
  },true)
  face5(tail,0,-.167,.011,.071,.265,tag)
  b.chimes.push({q,h,tail})
 }
 sync13(o)
}
function drawTablet20(a,w,h,str){
 const [dark,red,light]=ribbonHues20[S.ribbon20||0]
 const r=seeded4(88)
 a.fillStyle=dark;a.fillRect(0,0,w,h)
 for(let j=0;j<113;j++){
  const x=r()*w
  a.fillStyle=red;a.globalAlpha=.36*r();a.fillRect(x,0,1+r()*6,h)
 }
 a.globalAlpha=1
 for(let d of [17,31]){
  a.strokeStyle=light;a.lineWidth=d===17?5:2;a.strokeRect(d,d,w-d*2,h-d*2)
  for(let x of [d,w-d])for(let y of [d,h-d]){
   a.beginPath();a.arc(x,y,18,0,tau);a.fillStyle=dark;a.fill();a.stroke()
  }
 }
 ink5(a,'凤 城 一 中',256,107,38,light,376,kai)
 a.save();a.translate(256,503)
 const arr=Array.from(str||'祈福')
 if(arr.length<5&&arr.every(q=>q!=='\n'))arr.forEach((t,j)=>ink5(a,t,0,(j-(arr.length-1)*.5)*(arr.length>3?149:184),arr.length>3?117:144,'#fff4cc',394,kai))
 else lines14(a,str,401,659,63,kai,'#fff4cc',r)
 a.restore()
 ink5(a,'心 想 事 成',256,930,38,light,300,kai)
 grain5(a,w,h,r,15)
}
function ribbonMenu20(){
 panel('挑选绳结','祈福树　/　木牌配色')
 const group=row()
 cordNames20.forEach((name,j)=>{
  const el=button(name,()=>{S.ribbon20=j;wish(S.writing.wish);store();prayer()},'','',group)
  el.style.background=ribbonHues20[j][0];el.style.color=ribbonHues20[j][2]
 })
 button('返回',prayer)
}
function tie20(){
 const b=bell20,dx=b.x+sin(b.alpha)*.521,dz=b.z+cos(b.alpha)*.521
 const y=height4(dx,dz)
 const target=vec(dx,y,dz)
 if(seat)stand()
 const route=()=>{const n=Math.ceil(target.distanceTo(p)/.022)
  if(n>469)return null
  let prev=p.y
  for(let j=1;j<=n;j++){
   const pt=p.clone().lerp(target,j/n),h=height4(pt.x,pt.z)
   if(!isFinite(h)||Math.abs(h-prev)>.224)return null
   prev=h
  }
  return [target]
 }
 let path=route()
 if(!path&&!inside5&&!fly5){
  const mid=vec(19.81,.028,-64.01),n=Math.ceil(mid.distanceTo(p)/.03)
  if(n<342&&Array.from({length:n},(_,i)=>p.clone().lerp(mid,(i+1)/n)).every(q=>Number.isFinite(height4(q.x,q.z))))path=[mid,target]
 }
 if(!path)return notify('愿望已留下。在树南边再靠近一点，就能亲手系好。')
 b.run={path,t:0,k:0}
 b.plate.visible=false;b.cord.visible=true
 releaseInput()
}
function untie20(){
 const b=bell20
 if(!b.run)return
 b.run=null;b.plate.visible=true;b.plate.position.set(0,b.mid,0);b.plate.rotation.set(0,0,0);sync13(b.root)
 if(A16.action==='挂祈福牌')A16.action=''
}
function tickBells20(dt){
 const b=bell20,u=b.run
 if(!u&&dist(b.x,b.z)>36||!b.root)return
 const wind=sin(clock*1.681)+.246*sin(clock*4.34)
 const hit=clock-b.hit,impulse=hit<0?0:Math.exp(-.767*hit)
 b.fringe.rotation.z=.182*wind+.444*impulse*sin(9.36*hit)
 b.chimes.forEach(({q,h,tail},i)=>{
  const t=clock+i*.491
  q.rotation.z=.022*sin(2.188*t)+impulse*.175*sin(5.972*hit+i)
  h.rotation.z=.047*sin(3.079*t)
  tail.rotation.x=.153*cos(2.43*t)+.384*impulse*sin(8.813*t)
  tail.rotation.z=.253*sin(t*2.291)+.24*impulse*cos(9.*t)
 })
 if(!u){b.plate.rotation.y=.075*wind+.19*impulse*sin(6.514*hit);b.plate.rotation.z=.018*wind;sync13(b.root);return}
 if(paused5()||A16.back)return
 if(seat||fly5||inside5||joyX5||joyY5||sports.kind)return untie20()
 const turn=1-Math.exp(-dt*9.73)
 if(u.path.length){
  const q=u.path[0],d=q.distanceTo(p)
  yaw5=turn16(yaw5,turn16(Math.atan2(q.x-p.x,p.z-q.z),-b.alpha,ease16(1-d/.767)),turn)
  pitch5+=(-.16-pitch5)*turn
  if(goStep20(u.path,dt,Math.min(2.149,1.019+d*2))===null)untie20()
 }else if(u.retreat){
  const aim=Math.atan2(b.x-p.x,p.z-b.z)
  A16.yaw=turn16(A16.yaw,aim,turn);yaw5=turn16(yaw5,aim,turn)
  pitch5+=(Math.atan2(b.mid-p.y-1.578*A16.model.scale.y,Math.hypot(p.x-b.x,p.z-b.z))-pitch5)*turn
  const done=goStep20(u.retreat,dt,1.23)
  if(done!==false)untie20()
 }else{
  if(!u.t){play16('挂祈福牌',3.04);b.plate.visible=true}
  u.t+=dt
  A16.yaw=turn16(A16.yaw,-b.alpha,turn);yaw5=turn16(yaw5,-b.alpha,turn)
  const lift=ease16((u.t-.216)/1.063),height=A16.model.scale.y
  const mid=b.mid+(1.023*height+.048-b.mid)*(1-lift)
  b.plate.position.set(.026*sin(u.t*2.07)*(1-lift),mid,.181*(1-lift))
  b.plate.rotation.set((1-lift)*.38,.074*sin(u.t*4.12)*(1-lift),.056*sin(u.t*5.56)*(1-lift))
  u.k=ease16(u.t/.322)*(1-ease16((u.t-2.063)/.598))
  pitch5+=(Math.atan2(mid-1.578*height-p.y,.55)-pitch5)*turn
  if(u.t>1.492&&!u.bell){
   u.bell=true;b.hit=clock
   const volume=.051
   for(let hz of [1889,3287,4910])fx15(hz,hz*.997,.485,volume*1889/hz,.051)
  }
  if(u.t>2.704){
   recordPin20(1,'树下')
   A16.action='';u.retreat=[vec(b.x+sin(b.alpha)*1.355,p.y,b.z+cos(b.alpha)*1.355)]
  }
 }
 sync13(b.root)
}
function tiePose20(g,state){
 const b=bell20,u=b.run
 if(!u.t||!u.k||state!=='挂祈福牌')return
 const inv=g.quaternion.clone().inverse()
 g.rig16.props.wish.visible=false
 for(let j of [0,1]){
  const slide=j?ease16((u.t-1.025)/.471)*(1-ease16((u.t-1.798)/.318)):0
  const target=b.plate.localToWorld(vec((2*j-1)*(.157-.074*slide),-.087+j*.097+.117*slide,.052))
  const grip=target.sub(g.position).applyQuaternion(inv).divide(g.scale)
  reach20(g,j,grip,u.k)
 }
 g.rig16.head.rotation.x=(pitch5+.021)*.54
}
function aimTie20(g){
 // Keep both lower corners of the plaque inside the portrait camera gate.
 const b=bell20,t=b.run.t,k=ease16(t/.356)*(1-ease16((t-2.35)/.43))
 cam.position.y+=g.scale.y*1.59-1.6
 cam.position.x+=sin(yaw5)*.049*k;cam.position.z-=cos(yaw5)*.049*k
 cam.lookAt(vec(b.x,b.plate.position.y,b.z))
}

// The game uses x along the pitch, z towards the south. For the paper glider
// we integrate speed and flight-path angle relative to the surrounding air.
let glide20=null,airfield20=null
const startZ20=9.4
function flightText20(){
 const best=S.flight20?.best||0
 return best?'操场 · 个人最远 '+best.toFixed(1)+' 米':'操场 · 三种折法'
}
function validFlights20(d,plain){
 const q=d?.flight20
 if(q==null)return true
 return plain(q)&&Number.isInteger(q.count)&&q.count>=0&&Number.isFinite(q.best)&&q.best>=0&&q.best<90&&[0,1,2].includes(q.type)&&Number.isInteger(q.angle)&&q.angle>=-7&&q.angle<=32&&Array.isArray(q.stars)&&q.stars.length===3&&q.stars.every(n=>Number.isFinite(n)&&n>=0&&n<90)
}
function flightLog20(){
 if(!S.flight20)S.flight20={best:0,type:0,count:0,angle:11,stars:[0,0,0]}
 return S.flight20
}
function breezeField20(){
 const s=S.sky15,d=S.days,a=s===0?.51:s>4?1.09:.79
 return {u:.413*sin(.717*d+.41*s),v:a*cos(1.328*d+s+.013*S.minutes)}
}
function gliderDesk20(i=null,angle=null){
 if(glide20)stowPlane20()
 const log=flightLog20(),wind=breezeField20()
 i??=log.type;angle??=log.angle
 panel('折一架纸飞机','放学后　/　操场中圈　/　第 '+(log.count+1)+' 次试飞')
 const grid=node('div',null,body,'hangar20')
 folds20.forEach(({name,sub},j)=>{
  const b=button(name,()=>gliderDesk20(j,angle),sub+(log.stars[j]?' · '+log.stars[j].toFixed(1)+' m':''),i===j?'primary':'',grid)
  b.setAttribute('aria-pressed',String(i===j));foldArt20(b,j)
 })
 const row=node('label',null,body,'trim20')
 node('strong','出手仰角',row)
 const input=node('input',null,row),output=node('span',angle+'°',row)
 input.type='range';input.min=-7;input.max=32;input.step=1;input.value=angle
 input.oninput=()=>{angle=+input.value;output.textContent=angle+'°'}
 p14('捏住机身，按住 J 或右下角的按钮蓄力，松开起飞。可以左右转身瞄准，越过 8 米白线就能收集纪念卡。')
 const air=(wind.v>0?'向右':'向左')+' '+Math.abs(wind.v).toFixed(1)+' m/s'
 main('去操场试飞',()=>{Object.assign(log,{type:i,angle});startGlide20(i,angle,wind)},'侧风 '+air)
 if(log.count)p14('试飞 '+log.count+' 次　·　最远 '+log.best.toFixed(1)+' 米')
 if(S.pins20?.[3])button('看操场明信片',()=>cardBook20(3))
}
function buildField20(){
 const root=group5(scene),range=group5(root)
 const planes=folds20.map((v,i)=>gliderModel20(i))
 for(const q of planes){root.add(q);q.visible=false}
 batch5(range,()=>{
  for(let u=0;u<=40;u+=4)for(let side of [-1,1]){
   const z=startZ20+side*6
   box(u,.112,z,.227,.052,.227,0xe17632)
   cyl(u,.238,z,.018,.094,.249,0xe46a21,10)
   cyl(u,.213,z,.057,.075,.046,0xffedcf,10)
  }
  for(let x of [8,16,24,32,40]){
   box(x,.106,startZ20,.067,.008,12,0xfef5df)
   for(let side of [-1,1]){
    box(x+.035,.481,startZ20+side*6.624,.071,.594,.997,0x11463e)
    for(let j of [-1,1])box(x+.034,.211,startZ20+side*6.624+j*.309,.053,.376,.076,0xe5b873)
   }
  }
  for(let j=0;j<38;j++)box(j+.512,.105,startZ20,.394,.008,.036,0xffedb9)
 },true)
 for(let x of [8,16,24,32,40]){
  const paint=painted(256,128,(a,w,h)=>{
   a.fillStyle=x===8?'#b64f2f':'#1e584e';a.fillRect(0,0,w,h)
   ink5(a,x+' m',128,67,72,'#fffce1',229,'serif',600)
  })
  for(let s of [-1,1])face5(range,x-.008,.481,startZ20+s*6.624,.968,.569,paint,-pi/2)
 }
 const shade=dotShadow.clone(),shadow=face5(root,0,.115,startZ20,.54,.294,shade,0,-pi/2)
 const trace=new T.BufferGeometry()
 trace.addAttribute('position',new T.BufferAttribute(new Float32Array(288),3))
 const mat=new T.LineBasicMaterial({color:0xfff1bb,transparent:true,opacity:.34,depthWrite:false})
 const trail=new T.Line(trace,mat);trail.frustumCulled=false;root.add(trail)
 const flag=group5(root)
 batch5(flag,()=>{
  cyl(0,.37,0,.009,.013,.702,0xf2e9cc,9)
  box(.137,.684,.01,.304,.162,.011,0xcc4d2f)
  cyl(0,.128,0,.037,.104,.174,0xfaf1d6,12)
 })
 root.name='纸飞机 · 午后试飞线';root.visible=false;sync13(root)
 return {root,range,planes,shadow,trail,flag}
}
function startGlide20(i,deg,wind){
 warp5(68);close()
 const site=airfield20??=buildField20(),plane=site.planes[i]
 site.root.visible=true;plane.visible=true
 glide20={stage:'ready',i,plane,wind,pitch:deg*pi/180,time:0,power:0,charge:null,saved:0,prevThird:A16.third,beforeYaw:yaw5,beforePitch:pitch5}
 readyGlide20()
 by('shoot').hidden=by('sport').hidden=by('aim').hidden=false
 by('sport').classList.add('glider20')
 notify('左右瞄准，按住 J 蓄力，松手投出　·　R 重来',2600)
 store();after(1)
}
function readyGlide20(){
 const t=glide20,site=airfield20
 if(!t)return
 releaseInput()
 t.stage='ready';t.charge=null;t.saved=t.time=t.power=t.lean=0
 t.distance=0;t.shots=[];t.trailAge=0;t.path=null;t.down=0
 A16.third=true;A16.yaw=yaw5=pi/2;pitch5=-.09
 A16.action='';t.plane.visible=true
 site.flag.visible=site.shadow.visible=site.trail.visible=false
 by('shoot').textContent='蓄力试飞';by('aim').hidden=false;by('shoot').hidden=false
 after(1)
}
function chargeGlide20(){
 const t=glide20
 if(!t||paused5())return
 if(t.stage==='down'){readyGlide20();return}
 if(t.stage==='ready'&&t.charge==null)t.charge=clock
}
function launchGlide20(force){
 const t=glide20
 if(!t||t.stage!=='ready'||paused5()||t.charge==null&&force==null)return
 t.saved=force??clamp((clock-t.charge)*1.035,.03,1)
 t.beforeCast=t.power;t.stage='casting';t.time=0;t.charge=null;t.yaw=yaw5
 by('shoot').hidden=by('aim').hidden=true
 play16('纸飞机',.986);fx15(1070,486,.126,.043,.157,true)
}
function glideAir20(q,dt){
 const paper=folds20[q.i],speed=Math.max(1,q.speed),theta=q.theta
 // As the nose comes up, the stabilising folds reduce the angle of attack.
 const cl=paper.lift*clamp(1-1.123*theta,.224,2.233)
 const d=paper.drag*(1+.659*theta*theta)+.0017*Math.abs(q.bank)
 const dSpeed=-9.81*sin(theta)-d*speed*speed
 const dTheta=(speed*speed*cl*cos(q.bank)-9.81*cos(theta))/speed
 q.speed=clamp(speed+dSpeed*dt,1,14.7)
 q.theta=clamp(theta+dTheta*dt,-1.37,1.127)
 q.elapsed+=dt
 const bend=.061*sin(q.elapsed*4.96)+.082*sin(q.elapsed*1.758+.293)+.062*q.wind.v
 q.bank+=(bend-q.bank)*(1-Math.exp(-dt*6.715))
 q.beta+=dt*.344*q.bank
 const vx=q.speed*cos(q.theta),gust=.93+.154*sin(q.elapsed*2.039)
 q.pos.x+=dt*(vx*cos(q.beta)+q.wind.u)
 q.pos.z+=dt*(vx*sin(q.beta)+q.wind.v*gust)
 q.pos.y+=dt*q.speed*sin(q.theta)
}
function trackGlide20(t){
 const q=t.path,pose=t.plane
 pose.position.copy(q.pos);pose.rotation.set(-q.bank,-q.beta,q.theta,'YXZ');sync13(pose)
 const {shadow,trail}=airfield20
 shadow.visible=true;shadow.position.set(q.pos.x,.118,q.pos.z)
 shadow.material.opacity=.483/(.54+Math.max(.03,q.pos.y-.088));sync13(shadow)
 if(t.trailAge<=q.elapsed){
  t.trailAge=q.elapsed+.028
  t.shots.unshift(q.pos.x,q.pos.y,q.pos.z)
  t.shots.length=Math.min(54,t.shots.length)
  const g=trail.geometry
  g.attributes.position.array.set(t.shots);g.attributes.position.needsUpdate=true
  g.setDrawRange(0,t.shots.length/3)
  trail.visible=t.shots.length>6;sync13(trail)
 }
}
function downPlane20(t){
 const {trail,flag}=airfield20
 const q=t.path,log=flightLog20(),d=Math.max(0,q.pos.x),valid=d>=8&&Math.abs(q.pos.z-startZ20)<6
 q.pos.y=.146;q.bank=q.theta=0;trackGlide20(t);trail.visible=false
 flag.visible=true;flag.position.set(q.pos.x,.069,q.pos.z-.413);sync13(flag)
 t.stage='down';t.down=0;t.distance=d;t.newBest=d>log.best
 t.star=valid
 log.count++;log.best=Math.max(log.best,d);log.stars[t.i]=Math.max(log.stars[t.i],d)
 by('shoot').textContent='重新试飞';by('shoot').hidden=false
 if(!valid||!recordPin20(3,'操场'))store(valid?'飞过白线了　·　'+d.toFixed(1)+' 米':d<8?'试试多蓄一点力，让纸飞机飞过第一条白线':'飞出了边锥，试着向场地中间调整方向')
 after(1)
}
// Release from the fingertips after posing the arm at the exact release
// phase. Use a fixed integrator for the flight and carry any residual time.
function tossPaper20(t){
 t.stage='flight';t.tickDebt=0
 t.path={i:t.i,pos:t.plane.position.clone(),speed:4.073+t.saved*6.59,theta:t.pitch,beta:t.yaw-pi/2,elapsed:0,bank:0,wind:t.wind}
 fx15(1183,239,.219,.041,.222,true)
 advancePaper20(t,Math.max(0,t.time-.382))
}
function advancePaper20(t,dt){
 const q=t.path,h=1/240
 t.tickDebt+=dt
 while(t.tickDebt>=h-1e-10){
  const previous=q.pos.clone()
  glideAir20(q,h)
  t.tickDebt-=h
  if(q.pos.y<=.139||q.pos.x>41.85||q.elapsed>8){
   if(q.pos.y<=.139&&previous.y>q.pos.y)q.pos.lerp(previous,(.139-q.pos.y)/(previous.y-q.pos.y))
   downPlane20(t);break
  }
 }
 t.distance=q.pos.x
 if(t.stage==='flight')trackGlide20(t)
}
function paperFlight20(dt){
 const t=glide20
 if(!t||paused5())return
 if(fly5||!onPitch(p.x,p.z))return stowPlane20()
 t.time+=dt
 const phase=t.stage
 if(phase==='ready'){
  yaw5=clamp(yaw5+dt*(joyX5+(keys5.has('KeyD')?1:0)-(keys5.has('KeyA')?1:0))*.386,pi/2-.275,pi/2+.275)
  pitch5=clamp(pitch5,-.273,.058)
  A16.yaw=turn16(A16.yaw,yaw5,1-Math.exp(-dt*14))
  t.power=t.charge==null?0:clamp((clock-t.charge)*1.035,0,1)
 }else{
  yaw5=t.yaw
  if(phase==='casting')A16.yaw=turn16(A16.yaw,yaw5,1-Math.exp(-dt*16))
  if(phase==='flight')advancePaper20(t,dt)
  if(t.stage==='down')t.down+=dt
 }
 const label=folds20[t.i].name,d=t.distance.toFixed(1)
 const r=t.stage==='ready'||t.stage==='casting'
 by('sc').textContent=label+'　·　'+(r?'仰角 '+Math.round(t.pitch*180/pi)+'°':d+' 米')
 by('coach').textContent=r?'转向瞄准　·　按住 J，松开起飞':t.stage==='flight'?'白线 8 m　·　留意风向':(t.newBest?'新纪录　·　':'')+'R 再试　·　Esc 收起'
 by('power').style.width=100*(t.stage==='ready'?t.power:t.saved)+'%'
}
function gliderLens20(dt){
 const t=glide20,q=t.path
 const dir=vec(sin(yaw5),0,-cos(yaw5)),side=vec(cos(yaw5),0,sin(yaw5))
 const loc=p.clone().addScaledVector(dir,-2.032).addScaledVector(side,1.076)
 loc.y+=1.564
 const aim=p.clone().addScaledVector(dir,3.061).addScaledVector(side,.62);aim.y+=1.439
 let blend=0
 if(q){
  blend=ease16(q.elapsed/.484)
  const k=ease16(t.down/.787),offset=vec(-1.468+.595*k,.492+.137*k,1.163-.514*k)
  const focus=q.pos.clone().add(vec(.664*(1-k),-.047,-.034))
  const eye=q.pos.clone().add(offset)
  eye.y=Math.max(.756,eye.y)
  loc.lerp(eye,blend);aim.lerp(focus,blend)
 }
 if(t.stage==='ready'||t.stage==='casting'){
  const keep=t.stage==='ready'?1:1-ease16(t.time/.333)
  aim.y+=pitch5*2.7*keep
  loc.y+=clamp(-pitch5*.35,-.173,.232)*keep
 }
 cam.position.copy(loc);cam.lookAt(aim)
 A16.model.visible=A16.model.rig16.head.visible=A16.model.rig16.body.visible=true
 A16.model.rig16.pack.visible=!!A16.style.bag
}
function gliderAction20(){
 if(glide20.stage==='ready')return gliderDesk20()
 if(glide20.stage==='down')return readyGlide20()
 stowPlane20()
}
function gliderKey20(e){
 if(['KeyJ','KeyE','KeyQ','KeyR','Space','Escape'].includes(e.code)){
  if(e.repeat)return true
  if(e.code==='KeyJ')chargeGlide20()
  else if(e.code==='KeyR')readyGlide20()
  else if(e.code==='KeyE'||e.code==='KeyQ')gliderAction20()
  else if(e.code==='Escape')stowPlane20()
  return true
 }
 if(['KeyM','KeyB','KeyT','KeyP','KeyF','KeyU','KeyG','KeyI'].includes(e.code)||e.code.startsWith('Digit'))stowPlane20()
 if(e.code==='KeyV'||e.code==='KeyL')return true
 return false
}
function stowPlane20(){
 if(!glide20)return
 const t=glide20
 glide20=null
 airfield20.root.visible=false
 airfield20.planes.forEach(o=>o.visible=false)
 by('sport').classList.remove('glider20')
 by('shoot').hidden=by('sport').hidden=by('aim').hidden=true
 yaw5=t.beforeYaw;pitch5=t.beforePitch
 A16.action='';A16.third=t.prevThird
 releaseInput();timer=0
}

const folds20=[
 {name:'白鸽',sub:'宽翼 · 好上手',color:0xf5f1d5,seam:0xe4563d,wing:.126,nose:.187,tail:.126,lift:.264,drag:.044},
 {name:'雨燕',sub:'窄翼 · 适合远投',color:0xc1e1ef,seam:0x244e83,wing:.09,nose:.223,tail:.137,lift:.178,drag:.0238},
 {name:'小满',sub:'燕尾 · 滞空久',color:0xfbd493,seam:0xc55c2e,wing:.144,nose:.151,tail:.145,lift:.304,drag:.053}
]
function gliderModel20(i){
 const {color,seam,wing:w,nose:n,tail:l}=folds20[i]
 const v=[],c=[]
 function triangle(a,b,d,k,f=1){
  for(let p of [a,b,d]){v.push(...p);c.push((k>>16&255)*f/255,(k>>8&255)*f/255,(k&255)*f/255)}
 }
 for(let s of [-1,1]){
  const a=[n,.013,0],b=[-l,-.002,.009*s],c=[-l,-.044,.002*s],d=[i===2?-l*1.183:-l*.774,.029,w*s],e=[i===1?.084:.024,.021,w*.599*s]
  triangle(a,c,b,color,.733);triangle(a,b,d,color,.91);triangle(a,d,e,color)
  triangle(c,b,[-l*.49,-.009,.017*s],color,.77)
  const point=(u,v,k=0)=>[n+(-l-n)*u,.013+(-.015)*u+.031*v+k,s*(u*.009+w*v)]
  triangle(point(.12,0,.0006),point(.86,.028,.001),point(.81,.089,.0019),seam,.828)
  triangle(a,[d[0],d[1]+.001,d[2]],[d[0]+.027,d[1]+.002,d[2]*.94],seam)
  for(let j=0;j<3;j++){
   let x=.57+j*.073
   triangle(point(x,.18,.002),point(x+.048,.178,.002),point(x+.021,.254,.002),seam,.946)
  }
 }
 const shape=new T.BufferGeometry()
 shape.addAttribute('position',new T.Float32BufferAttribute(v,3));shape.addAttribute('color',new T.Float32BufferAttribute(c,3))
 shape.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:T.VertexColors,emissive:0x34352b})
 const o=new T.Mesh(shape,mat)
 o.name=folds20[i].name+' · 折纸';o.castShadow=true;return o
}
function foldArt20(el,i){
 const canvas=document.createElement('canvas')
 el.prepend(canvas)
 canvas.width=306;canvas.height=208
 const a=canvas.getContext('2d'),{wing,color,seam,nose,tail}=folds20[i]
 const hex=k=>'#'+k.toString(16).padStart(6,'0')
 a.fillStyle=['#c1dacb','#b3cbc8','#cbdbc4'][i];a.fillRect(0,0,306,208)
 a.strokeStyle='#fbf8e280';a.lineWidth=1
 for(let x=0;x<308;x+=26){a.beginPath();a.moveTo(x,0);a.lineTo(x,209);a.stroke()}
 for(let y=0;y<208;y+=26){a.beginPath();a.moveTo(0,y);a.lineTo(307,y);a.stroke()}
 const poly=(color,...points)=>{a.fillStyle=color;a.beginPath();for(let p of points)a.lineTo(...p);a.closePath();a.fill()}
 a.translate(132,113);a.rotate(-.261)
 const x=588*nose,t=-588*tail,w=627*wing
 poly('#4a6c573b',[x,10],[t+8,24],[t+39,w+21])
 poly(hex(color),[x,0],[t,-w],[t+11,5])
 poly('#867965',[x,0],[t+11,5],[t+17,29])
 poly(hex(seam),[x,0],[t+17,29],[t+40,20])
 poly(hex(color),[x,0],[t+28,15],[t+(i===2?17:35),w])
 poly(hex(seam),[x,0],[t+19,-7],[t+19,-16])
 poly('#fff9e54a',[x,0],[t+66,41],[t+36,w])
}
function foldPose20(g){
 const t=glide20
 const follow=t.stage==='flight'
 if(t.stage==='down'||follow&&t.time>.937)return
 const r=g.rig16,cast=t.stage!=='ready'
 const w=follow?1-ease16((t.time-.382)/.555):1
 const s=clamp(t.time/.382,0,1),load=cast?t.beforeCast+(t.saved-t.beforeCast)*ease16(s/.185):t.power
 const go=cast?ease16((s-.138)/.862):0,pull=(.264+.704*load)*(1-go)
 const angle=t.pitch
 const dir=vec(.249+.071*pull,1.247+.17*pull,-.438+.741*pull)
 if(cast)dir.lerp(vec(.193,1.459+.412*angle,-.596),go)
 if(follow)dir.lerp(vec(-.046,1.122,-.462),ease16((t.time-.382)/.414))
 r.body.rotation.y-=(.329*pull-.384*go)*w
 r.body.rotation.x+=(.072*pull-.208*go)*w
 r.head.rotation.y+=r.body.rotation.y*.84*w
 r.head.rotation.x+=.24*angle*w
 const shoulder=r.joints[1].arm
 shoulder.position.z+=(.084*pull-.083*go)*w
 const bend=cast?ease16(1-s):1
 r.joints[0].arm.rotation.x+=(.488*bend-.278*go)*w
 r.joints[0].arm.rotation.z-=(.251+.249*go)*w
 reach20(g,1,dir,w)
 if(follow)return
 const {arm,elbow}=r.joints[1]
 const tip=vec(-.018,-.349,-.023).applyQuaternion(elbow.quaternion).add(elbow.position).applyQuaternion(arm.quaternion).add(arm.position)
 const plane=t.plane
 plane.position.copy(tip.multiply(g.scale).applyQuaternion(g.quaternion).add(g.position))
 plane.position.y+=.044;plane.position.x+=.034
 plane.rotation.set(.069*pull,.5*pi-yaw5,angle,'YXZ')
 sync13(plane)
 if(cast&&t.time>=.382)tossPaper20(t)
}

// The time in the finder belongs to the shot. Never overwrite S, its
// bell schedule, or an ongoing weather front to display the preview.
const twilight20=[['金边',1084],['橘红',1102],['归山',1118]]
let west20=null,westPrint20=null
function westWindow20(){
 warp5(127)
 notify('西窗的小相机　·　按 E 或点窗台')
}
function nearWest20(){
 return !fly5&&!seat&&inside5===Q5&&Math.abs(feet4.floor-Q5.base-Q5.H*5)<.18&&Math.abs(p.z+92)<1.164&&p.x< -41.24
}
function westMenu20(){
 panel('六楼以西','启凤楼　/　西窗　·　摄影社')
 p14('窗台上留着一部相机。把太阳移进左上方的圆圈，试着等山尖亮起来。')
 main('举起相机',()=>openWest20(1),'暂借一场晴朗的晚霞，收起时回到现在')
 const r=row()
 for(let [i,[name,time]] of twilight20.entries())button(name,()=>openWest20(i),timeLabel20(time),'',r)
 if(westPrint20)button('回看上张照片',()=>westAlbum20(westPrint20),'本次游戏')
 if(S.pins20?.[4])button('看晚霞明信片',()=>cardBook20(4))
}
function frameSize20(t){
 const w=innerWidth,h=innerHeight,ratio=w<h?.75:16/9,small=w<=650||h<=490
 const height=Math.max(1,Math.min((w-(small?20:54))/ratio,h-(w<h&&w<=650?162:small?96:132)))
 t.height=height;t.width=height*ratio;t.ratio=ratio;t.short=w<h
 t.mat.style.width=t.width+'px';t.mat.style.height=height+'px'
 let d=Math.max(height*.133,32)
 t.tol=d*.55;t.ring.style.width=t.ring.style.height=d+'px'
 t.w=w;t.h=h
}
function sunVector20(t){
 const h=twilight20[t.hour][1]/60,ang=(h-12.15)*.219
 return vec(-sin(ang),Math.max(.085,cos(ang)*(film.season===3?.61:.99)),.627+.092*cos(ang)).normalize()
}
function alignWest20(){
 const t=west20
 if(!t)return
 const sol=sunVector20(t),yaw=Math.atan2(sol.x,-sol.z)
 const tilt=Math.tan(t.vfov*pi/360)/3,h=Math.asin(sol.y)
 const u=Math.atan(tilt*t.ratio/cos(h))
 yaw5=yaw+u;pitch5=Math.atan2(Math.tan(h),cos(u))-Math.atan(tilt)
}
function westWorld20(){
 const t=west20
 if(!t)return
 film.time=twilight20[t.hour][1]/60
 sunset=targetLight=ease(16.05,18.18,film.time)
 ambientNight13.value=ease(18.65,19.8,film.time)
 for(let k of Object.keys(t.air))film[k]=0
 if(t.lastStamp===t.hour+10*t.short)return
 t.lastStamp=t.hour+10*t.short
 t.tag.textContent=twilight20[t.hour][0]+'　/　'+timeLabel20(twilight20[t.hour][1])+'　·　'+(t.short?'3 ∶ 4':'16 ∶ 9')
}
function positionWest20(){
 cam.position.set(-42.974,Q5.base+Q5.H*5+1.574,-91.826)
 cam.lookAt(vec(sin(yaw5),Math.tan(pitch5),-cos(yaw5)).add(cam.position))
 cam.updateMatrixWorld(true)
 sky.position.copy(cam.position)
}
function westView20(dt){
 const t=west20
 if(!t)return
 if(t.w!==innerWidth||t.h!==innerHeight)frameSize20(t)
 if(dt>0){
  const h=n=>+keys5.has(n)
  yaw5+=dt*.29*(h('KeyD')-h('KeyA'))
  pitch5+=dt*.24*(h('KeyW')-h('KeyS'))
 }
 pitch5=clamp(pitch5,-.177,.362)
 yaw5=clamp(yaw5,-2.438,-1.689)
 cam.fov=360/pi*Math.atan(Math.tan(t.vfov*pi/360)*innerHeight/t.height)
 cam.updateProjectionMatrix()
 positionWest20()
 const q=sunVector20(t).add(cam.position).project(cam)
 const dx=q.x*innerWidth/2+t.width/6,dy=q.y*innerHeight/2-t.height/6
 t.distance=Math.hypot(dx,dy);t.ready=t.distance<t.tol
 t.mat.classList.toggle('ready',t.ready)
 const h=Math.abs(dx)>Math.abs(dy)?dx>0?'向右 →':'← 向左':dy>0?'向上 ↑':'↓ 向下'
 const guide=t.ready?'对准了　·　按快门留住晚霞':'拖动画面，让太阳入圈　'+h
 if(guide!==t.guide.textContent)t.guide.textContent=guide
 if(A16.model)A16.model.visible=false
 if(A16.shadow)A16.shadow.visible=false
}
function newShutter20(el,title,act,cls=''){
 const b=node('button',title,el,cls);b.type='button';b.onclick=()=>act()
 return b
}
function openWest20(hour){
 if(!nearWest20()||west20||film.photo||film.play)return
 close();releaseInput()
 const element=node('section',null,document.body);element.id='WestFinder20'
 element.setAttribute('aria-label','落日取景框')
 const mat=node('div',null,element,'mat'),ring=node('div',null,mat,'target'),tag=node('div',null,mat,'tag')
 const top=node('div',null,element,'dock'),bottom=node('div',null,element,'dock bottom')
 node('strong','六 楼 以 西',top)
 const guide=node('span','',top,'guide')
 guide.setAttribute('aria-live','polite')
 newShutter20(top,'收起',closeWest20)
 newShutter20(bottom,'换时刻',()=>{west20.hour=(west20.hour+1)%3;westWorld20()})
 newShutter20(bottom,'对准',alignWest20)
 newShutter20(bottom,'快门',()=>snapWest20(),'snap20')
 const zoom=newShutter20(bottom,'焦距 ×1',()=>{
  const t=west20;t.zoom=(t.zoom+1)%3;t.vfov=[35,25,18][t.zoom];zoom.textContent='焦距 ×'+[1,1.4,2][t.zoom]
 })
 const air={}
 for(let k of ['cover','wet','rain','flakes','fog'])air[k]=film[k]
 const t=west20={element,mat,ring,guide,tag,air,hud:hud5,old:film.time,next:film.next-clock,night:ambientNight13.value,from:sunset,target:targetLight,
  yaw:yaw5,pitch:pitch5,zoom:0,vfov:35,hour}
 document.body.classList.add('west20')
 clean5(false)
 frameSize20(t);westWorld20()
 yaw5=-2.145;pitch5=.036
 westView20(0)
}
function closeWest20(){
 const t=west20
 if(!t)return
 west20=null
 t.element.remove();document.body.classList.remove('west20')
 yaw5=t.yaw;pitch5=t.pitch;clean5(t.hud);releaseInput()
 Object.assign(film,t.air);film.time=t.old;film.next=clock+t.next
 ambientNight13.value=t.night;sunset=t.from;targetLight=t.target
 weather(sunset);lake4.dirty=true;renderer.shadowMap.needsUpdate=true
 resize();camera5(0);update13();timer=0
}
function westAlbum20(image){
 panel('六楼以西','摄影社　/　'+image.time+'　·　'+image.width+' × '+image.height)
 const img=node('img',null,body,'printWest20')
 img.src=image.url;img.alt='刚刚在走廊西窗拍下的晚霞与远山'
 const r=row()
 main('保存照片',()=>export15(image.blob,'_西窗_'+image.time.replace(':','')+'.png'),'本机 PNG',r)
 button('再拍一张',()=>openWest20(image.hour),'', '',r)
 if(!image.star)p14('这张照片也可以保存。想收集晚霞明信片，试着用「对准」将太阳放进圆圈。')
 else button('晚霞自习',()=>cardBook20(4),'收进课后拾光')
}
async function snapWest20(){
 const t=west20
 if(!t||t.busy)return
 t.busy=true;releaseInput()
 westWorld20();westView20(0);tickWorld15()
 const w=t.short?1536:2560,h=t.short?2048:1440
 const scale=Math.min(1,renderer.capabilities.maxTextureSize/Math.max(w,h),renderer.getContext().getParameter(renderer.getContext().MAX_RENDERBUFFER_SIZE)/Math.max(w,h))
 const width=Math.round(w*scale),height=Math.round(h*scale),fov=cam.fov,aspect=cam.aspect
 const star=t.ready,hour=t.hour,time=timeLabel20(twilight20[hour][1])
 let data
 try{
  renderer.setPixelRatio(1);renderer.setSize(width,height,false)
  cam.aspect=width/height;cam.fov=t.vfov;cam.updateProjectionMatrix()
  frame6()
  data=new Promise(res=>canvas.toBlob(res,'image/png'))
  fx15(543,194,.065,.061,.101,true)
  node('div',null,t.element,'blink')
 }catch(e){console.warn('西窗相机',e)}
 finally{
  resize();cam.aspect=aspect;cam.fov=fov;cam.updateProjectionMatrix()
  frame6()
 }
 const blob=data&&await data
 if(t!==west20)return
 if(!blob){t.guide.textContent='设备忙，请稍后再试';t.busy=false;return}
 if(westPrint20)URL.revokeObjectURL(westPrint20.url)
 westPrint20={url:URL.createObjectURL(blob),blob,width,height,hour,time,star}
 closeWest20()
 if(star)recordPin20(4,twilight20[hour][0],twilight20[hour][1])
 westAlbum20(westPrint20)
 return westPrint20
}
function westKey20(e){
 if(e.code==='Escape')closeWest20()
 if(!west20||west20.busy)return true
 const map={ArrowRight:'KeyD',ArrowLeft:'KeyA',ArrowDown:'KeyS',ArrowUp:'KeyW'}
 if(map[e.code]||['KeyD','KeyA','KeyW','KeyS'].includes(e.code)){
  e.preventDefault();keys5.add(map[e.code]||e.code);return true
 }
 if(e.repeat)return true
 if((e.code==='Enter'||e.code==='Space')&&e.target instanceof HTMLButtonElement&&west20.element.contains(e.target))return true
 if(['Space','Enter','KeyE','KeyQ'].includes(e.code)){e.preventDefault();snapWest20()}
 if(e.code==='KeyR')alignWest20()
 if(e.code==='BracketLeft'||e.code==='BracketRight'){
  west20.hour=(west20.hour+(e.code==='BracketLeft'?2:1))%3;westWorld20()
 }
 return true
}
window.addEventListener('keyup',e=>{
 if(west20)keys5.delete(({ArrowLeft:'KeyA',ArrowRight:'KeyD',ArrowUp:'KeyW',ArrowDown:'KeyS'})[e.code])
})

const specialStamps20=[
 {n:'荷池',c:'#155c53',tag:'荷塘初夏',scene:0},
 {n:'山影',c:'#a14536',tag:'六楼晚霞',scene:4},
 {n:'纸鸢',c:'#205387',tag:'操场的风',scene:3}
]
function datePaper20(){
 const d=new Date()
 return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
}
function openDate20(q){
 if(!q)return ''
 const [y,m,d]=q.date.split('-').map(Number),year=y+20
 return year+'.'+String(m).padStart(2,'0')+'.'+String(Math.min(d,new Date(year,m,0).getDate())).padStart(2,'0')
}
function postInk20(a,x,y,R,k){
 const tone=specialStamps20[k.type]
 a.save();a.translate(x,y);a.rotate(-.163);a.scale(R/111,R/111)
 a.strokeStyle=tone.c;a.fillStyle=tone.c;a.globalAlpha=.86;a.lineWidth=4
 for(let r of [106,99]){
  a.beginPath();a.arc(0,0,r,0,tau);a.stroke()
 }
 for(let s of [-1,1]){
  a.lineWidth=2;a.beginPath();a.moveTo(-94,s*26);a.lineTo(94,s*26);a.stroke()
 }
 ink5(a,'凤 城 一 中',0,-55,26,tone.c,148,kai,700)
 ink5(a,k.date.replaceAll('-','.'),0,-1,28,tone.c,171,'serif',700)
 ink5(a,'时 间 邮 局',0,56,23,tone.c,135,kai,700)
 a.restore()
}
function stampWaves20(a,x,y,R,theme){
 a.save();a.translate(x,y);a.scale(R/100,R/100)
 a.strokeStyle=theme;a.lineWidth=2.5
 for(let i=-2;i<=2;i++){
  a.beginPath()
  for(let v=-1;v<182;v++)a.lineTo(v,11.7*i+5.4*cos(v*.089))
  a.stroke()
 }
 a.restore()
}
function stampTile20(i){
 const s=specialStamps20[i]
 if(s.image)return s.image
 const c=s.image=document.createElement('canvas'),a=c.getContext('2d')
 c.width=360;c.height=306
 a.fillStyle='#fdfaf0';a.fillRect(0,0,360,306)
 a.globalCompositeOperation='destination-out'
 for(let j=0;j<2;j++){
  for(let x=9;x<360;x+=18){a.beginPath();a.arc(x,j*306,4.6,0,tau);a.fill()}
  for(let y=9;y<306;y+=18){a.beginPath();a.arc(j*360,y,4.6,0,tau);a.fill()}
 }
 a.globalCompositeOperation='source-over'
 const art=postcard20(s.scene,630)
 a.drawImage(art,1,3,627,337,16,18,328,210)
 a.strokeStyle=s.c;a.lineWidth=2;a.strokeRect(15,16,330,275)
 ink5(a,s.tag,119,261,31,s.c,179,kai,600)
 ink5(a,'20',303,261,43,s.c,59,'serif',700)
 return c
}
function drawEnvelope20(a,k,large=true,sealed=true){
 const W=a.canvas.width,H=a.canvas.height,s=specialStamps20[k.type],t=s.c
 a.save();a.scale(W/1120,H/640)
 a.fillStyle='#ede1c3';a.fillRect(0,0,1120,640)
 for(let i=-1;i<30;i++)for(let y of [0,620]){
  a.fillStyle=i%2?'#b25546':'#32607b';a.beginPath()
  for(let [u,v] of [[-5,0],[15,0],[30,20],[10,20]])a.lineTo(i*40+u,y+v)
  a.closePath();a.fill()
 }
 a.strokeStyle='#ac8f68';a.lineWidth=1.5
 a.strokeRect(15,33,1090,573)
 a.drawImage(stampTile20(k.type),837,63,214,182)
 for(let j=0;j<6;j++){
  let x=74+j*60
  a.lineWidth=3;a.strokeStyle='#a84734';a.strokeRect(x,81,49,54)
  ink5(a,'二十年后开启'[j],x+24.5,108,33,'#923f2d',43,kai,600)
 }
 a.fillStyle='#ad9873'
 a.fillRect(102,378,868,2);a.fillRect(102,487,868,2)
 ink5(a,'二十年后的我  收',520,318,73,'#303f47',731,kai,600)
 ink5(a,'从今天，寄往  '+openDate20(k),544,444,38,'#64513c',724,kai)
 ink5(a,'凤 城 一 中    ·    校 园 纪 念',308,563,29,t,502,kai,600)
 ink5(a,'第 '+k.day+' 天　'+timeLabel20(k.minute),882,562,29,'#785f43',347,'serif',500)
 if(sealed){
  a.globalAlpha=.66
  stampWaves20(a,829,173,102,t);a.globalAlpha=1
  postInk20(a,732,168,113,k)
  a.save();a.translate(997,472);a.rotate(.17)
  const r=seeded4(727)
  a.fillStyle='#85402e'
  a.beginPath()
  for(let u=0;u<tau;u+=.116){
   const l=63+1.88*sin(7*u+.27)+r()*2.5
   a.lineTo(cos(u)*l,sin(u)*l)
  }
  a.closePath();a.fill()
  for(let [c,r] of [['#ad4833',59],['#cc7148',49],['#a93725',43]]){
   a.fillStyle=c;a.beginPath();a.arc(.3,-2,r,0,tau);a.fill()
  }
  ink5(a,'信',0,-1,44,'#f4c779',67,kai,600)
  a.restore()
 }
 a.restore()
 if(large)grain5(a,W,H,seeded4(k.minute+117),9)
}
function mailPages20(text){
 // Bound by the existing 1500-character limit. Preserve newlines and keep
 // punctuation with the previous line, including emoji and paired marks.
 const stage=mailPages20.stage??=document.createElement('canvas').getContext('2d')
 stage.font='34px '+kai
 const seg=globalThis.Intl?.Segmenter?(mailPages20.segs??=new Intl.Segmenter('zh',{granularity:'grapheme'})):null
 const pages=[[]]
 const push=row=>{if(pages.at(-1).length===13)pages.push([]);pages.at(-1).push(row)}
 const marks='，。；？！、：）】》」…’”！？:;,.)!?'
 for(let s of text.split(/\r?\n/)){
  let run='',w=0
  for(let part of seg?seg.segment(s):s){
   const ch=part.segment??part,size=stage.measureText(ch).width
   if(w+size>596&&run&&!marks.includes(ch)){push(run);run=ch;w=size}
   else{w+=size;run+=ch}
   if(w>633){push(run);w=0;run=''}
  }
  if(run||!s)push(run)
 }
 return pages
}
function writePage20(a,pages,j,m,d,k=null){
 const W=a.canvas.width,H=a.canvas.height
 a.save();a.scale(W/748,H/1024)
 a.fillStyle='#fff7e4';a.fillRect(0,0,748,1024)
 const style=k?specialStamps20[k.type].c:'#9f4736'
 a.fillStyle=style;a.fillRect(58,61,14,46)
 a.textAlign='left';a.textBaseline='middle';a.font='bold 39px '+kai
 a.fillText('致二十年后的自己',92,85,487)
 if(k)a.drawImage(stampTile20(k.type),594,43,101,85)
 a.font='23px '+kai;a.fillStyle='#856856';a.fillText(m.label+'   '+deskName(d)+(k?'    ·    '+k.date.replaceAll('-','.'):'    ·    校园信笺'),59,143,630)
 for(let n=0;n<14;n++){a.fillStyle='#d8b99d';a.fillRect(58,176+n*56.7,632,1.4)}
 a.fillStyle='#51332c';a.font='34px '+kai
 pages[j].forEach((s,n)=>a.fillText(s,63,206+n*56.7,623))
 a.fillStyle='#825e45';a.font='23px '+kai
 a.fillText(k?'愿你在 '+openDate20(k)+' 读到这封信':'凤城一中  ·  校园纪念',61,960,518)
 a.textAlign='right';a.fillText((j+1)+' / '+pages.length,687,960)
 a.restore()
}

const draftMail20=new Map()
function validPost20(s,plain){
 if(s?.post20==null)return true
 if(!plain(s.post20)||!plain(s.writing))return false
 return Object.entries(s.post20).every(([id,k])=>{
  const [r,n]=id.split('.desk.'),m=rooms.get(r),q=m?.seats13?.[+n-1]
  if(!plain(k)||!q||deskKey(m,q)!==id||typeof s.writing[id]!=='string'||!s.writing[id].trim())return false
  if(typeof k.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(k.date))return false
  const [y,month,d]=k.date.split('-').map(Number),date=new Date(y,month-1,d)
  return date.getFullYear()===y&&date.getMonth()===month-1&&date.getDate()===d&&
   Number.isInteger(k.minute)&&k.minute>=0&&k.minute<1440&&Number.isInteger(k.day)&&k.day>=0&&[0,1,2].includes(k.type)
 })
}
function postmarkDesk20(m,d){
 const env=d.envelope20,k=S.post20?.[env.name]
 if(!env.userData.mail20)env.userData.mail20=env.material
 // No text, names, or dates in shared materials, even when recording photos.
 env.material=k?unique('time.seal20.'+k.type,()=>painted(672,416,(a,w,h)=>{
  const style=specialStamps20[k.type]
  a.fillStyle='#eadac0';a.fillRect(0,0,w,h)
  for(let i=-1;i<26;i++)for(let y of [0,401]){
   a.fillStyle=i%2?'#b65042':'#39698f';a.beginPath()
   a.moveTo(28*i,y);a.lineTo(28*i+11,y);a.lineTo(28*i+22,y+15);a.lineTo(28*i+11,y+15);a.fill()
  }
  a.drawImage(stampTile20(k.type),493,29,147,122)
  ink5(a,'二十年后的自己  收',323,233,46,'#463631',538,kai,600)
  a.fillStyle='#a2764e';a.fillRect(66,278,535,3)
  ink5(a,'凤城一中 · 时间邮局',266,334,33,style.c,387,kai,600)
  stampWaves20(a,455,102,77,style.c)
  a.strokeStyle=style.c;a.lineWidth=5;a.beginPath();a.arc(419,102,64,0,tau);a.stroke()
  ink5(a,'贰拾',419,102,40,style.c,104,kai,700)
  for(let r of [38,32,29]){a.fillStyle=r===32?'#f6c782':'#af3f2d';a.beginPath();a.arc(562,326,r,0,tau);a.fill()}
  ink5(a,'信',563,326,32,'#fff3c8',53,kai,700)
  grain5(a,w,h,seeded4(43),13)
 })):env.userData.mail20
 markPaper20(env)
 d.seal.position.set(d.x+(k?.166:.149),.839,d.z-d.side*.119-(k?.057:0))
 sync13(d.seal)
 d.seal.visible=!!S.writing[env.name]&&!(activeStudy20?.d===d)
 env.visible=(d.seal.visible||d.i%11===3||!!S.post20?.[env.name])&&activeStudy20?.d!==d
}
function envelopeArt20(k,sealed=false,width=1120){
 const c=document.createElement('canvas');c.width=width;c.height=Math.round(width*4/7)
 drawEnvelope20(c.getContext('2d'),k,true,sealed)
 c.setAttribute('aria-label',specialStamps20[k.type].tag+'邮票 · '+openDate20(k)+' 开启')
 return c
}
function stepLetter20(step){
 const t=activeStudy20
 if(t?.mode!=='拆信'||t.sheets20<2)return
 t.sheet20=(t.sheet20+t.sheets20+step)%t.sheets20
 t.print=-1;t.turnMail20=clock;t.turnSide20=Math.sign(step)
 snd15('page');timer=0
}
function readMail20(m,d,j=0){
 const id=deskKey(m,d),k=S.post20?.[id],pages=mailPages20(S.writing[id])
 j=clamp(j,0,pages.length-1)
 panel('致二十年后的自己',m.label+' · '+deskName(d)+'　/　信纸 '+(j+1)+' / '+pages.length)
 const c=node('canvas',null,body,'lineSheet20')
 c.width=1496;c.height=2048;writePage20(c.getContext('2d'),pages,j,m,d,k)
 c.setAttribute('aria-label',pages[j].join(''))
 const r=row()
 if(j>0)button('前一页',()=>readMail20(m,d,j-1),'','',r)
 if(j<pages.length-1)button('后一页',()=>readMail20(m,d,j+1),'','',r)
 button('保存此页',()=>c.toBlob(blob=>export15(blob,'_时间邮局_信纸'+(j+1)+'.png')),'PNG','',r)
 if(seat?.m===m&&seat?.d===d)main('拿在手上读',()=>{
  studyDetail20('拆信')
  if(activeStudy20?.mode==='拆信'){activeStudy20.sheet20=j;activeStudy20.print=-1}
  else seat.mailStart20=j
 },'按 [ ] 翻页')
 button('收回信封',()=>letter(m,d))
}
function letter(m,d,edit=false,fresh=false){
 const id=deskKey(m,d),k=S.post20?.[id],text=S.writing[id]||''
 const where=m.label+' · '+deskName(d)
 if(seat?.d===d&&activeStudy20)putStudy20()
 if(k&&!edit){
  panel('二十年后的我，收',where+'　/　'+openDate20(k)+' 启')
  const c=envelopeArt20(k,true,1456)
  c.className='postPreview20'+(fresh?' postNew20':'')
  body.append(c)
  main('打开信纸',()=>readMail20(m,d),'随时可读 · 保留邮戳')
  const r=row()
  button('拆封续写',()=>letter(m,d,true),'保存更改才会拆封','',r)
  button('保存信封',()=>c.toBlob(blob=>export15(blob,'_时间邮局_信封.png')),'PNG','',r)
  if(S.pins20?.[5])button('查看纪念卡',()=>cardBook20(5),specialStamps20[k.type].tag)
  return
 }
 panel('致二十年后的自己',where+'　/　'+(new Date().getFullYear()+20)+' 年')
 const field=node('textarea',null,body,'note airmail20')
 field.maxLength=1500;field.placeholder='二十年后的我，见字如面……';field.spellcheck=false
 field.value=draftMail20.get(id)??text
 const count=p14('')
 const stats=()=>count.textContent=field.value.length+' / 1500　·　只保存在这台设备的浏览器里'
 field.oninput=()=>{draftMail20.set(id,field.value);stats()}
 stats()
 const clean=()=>{
  const s=field.value.trim()
  if(!s)return notify('先写一句想对未来说的话')
  return s.slice(0,1500)
 }
 main('放回信封',()=>{
  const s=clean()
  if(!s)return
  if(k&&s===text){draftMail20.delete(id);close();return}
  saveLetter20(m,d,s);close()
 },k?'修改后需重新盖戳':'保存到课桌，稍后可续写')
 button('选邮票盖戳',()=>{
  const s=clean();if(!s)return
  draftMail20.set(id,s);stampLetter20(m,d,s,k?.type??0)
 },'封存这一刻 · 一张纪念卡')
 const r=row()
 if(text)button('读已存的信',()=>readMail20(m,d),'','',r)
 if(text||draftMail20.has(id))button('清除原文',()=>{
  panel('确定清除这封信？',where)
  p14('这张课桌上的信、邮戳和临时草稿将一起移除，清除后无法恢复。')
  main('确认清除',()=>{saveLetter20(m,d,'');close()})
  button('返回',()=>letter(m,d,true))
 },'','',r)
 if(!mobile)field.focus()
}
function stampLetter20(m,d,s,type){
 const k={date:datePaper20(),minute:Math.floor(S.minutes)%1440,day:S.days,type}
 panel('时间邮局',m.label+' · '+deskName(d)+'　/　选一枚邮票')
 const c=envelopeArt20(k);c.className='postPreview20';body.append(c)
 const r=node('div',null,body,'chooseStamp20')
 for(const [i,t] of specialStamps20.entries()){
  const b=button(t.tag,()=>stampLetter20(m,d,s,i),'',i===type?'primary':'',r)
  b.setAttribute('aria-pressed',String(i===type))
  const art=node('canvas',null,b);art.width=180;art.height=153
  art.getContext('2d').drawImage(stampTile20(i),0,0,180,153);b.prepend(art)
 }
 main('盖时间邮戳',()=>{
  saveLetter20(m,d,s,k);letter(m,d,false,true)
 },'写给 '+openDate20(k)+' 的自己')
 button('返回续写',()=>letter(m,d,true),'不会发出邮件或安排投递')
}
function saveLetter20(m,d,s,k=null){
 const id=deskKey(m,d)
 draftMail20.delete(id)
 if(s)S.writing[id]=s;else delete S.writing[id]
 if(k){S.post20??={};S.post20[id]=k}
 else if(S.post20)delete S.post20[id]
 postmarkDesk20(m,d)
 if(s)progress19(6)
 if(!k||!recordPin20(5,specialStamps20[k.type].tag))store(k?'盖好邮戳，信已放回课桌':s?'信已放回课桌':'已清除')
 if(k)fx15(292,96,.082,.093)
 snd15('page')
 if(location14().m===m)play16(s?'拆信':'站立',s?3.41:1.3)
}

const waxMesh20=(()=>{
 // Four softened concentric ridges. Keep just one indexed geometry for
 // all desks and vary only the placement of the seal on the folded flap.
 const v=[],u=[],ix=[],n=42
 const section=[[0,.0025],[.56,.0026],[.658,.0036],[.72,.0037],[.793,.0026],[.923,.0022],[1,.00096],[.944,-.001]]
 for(let [j,[r,z]] of section.entries())for(let k=0;k<=n;k++){
  const a=tau*k/n,R=r*(1+.041*sin(a*6)+.019*cos(a*11)),x=cos(a),y=sin(a)
  v.push(.0137*R*x,.0137*R*y,z)
  u.push(.5+.496*r*x,.5+.496*r*y)
  if(j&&k){const b=v.length/3-1;ix.push(b-n-2,b-1,b,b-n-2,b,b-n-1)}
 }
 const geo=new T.BufferGeometry()
 geo.addAttribute('position',new T.Float32BufferAttribute(v,3));geo.addAttribute('uv',new T.Float32BufferAttribute(u,2));geo.setIndex(ix)
 geo.computeVertexNormals()
 return geo
})()
function wax20(){
 return unique('waxSeal20',()=>painted(256,256,a=>{
  const bg=a.createRadialGradient(98,82,0,129,128,125)
  for(let [at,col] of [[0,'#b0392b'],[.57,'#a22f1e'],[.68,'#db9874'],[.739,'#802717'],[.88,'#cb563c'],[1,'#652418']])bg.addColorStop(at,col)
  a.fillStyle=bg;a.fillRect(0,0,256,256)
  ink5(a,'信',128,126,113,'#ffd29a',126,kai,700)
 }))
}
const medallions20=[]
function enamel20(i){
 if(medallions20[i])return medallions20[i]
 const c=document.createElement('canvas'),a=c.getContext('2d'),gold='#ffe3a0',sky='#193e49'
 c.width=c.height=512;c.setAttribute('aria-label',i===6?'毕业章':pinStory20[i].title+'纪念章')
 function disk(radius,fill){a.fillStyle=fill;a.beginPath();a.arc(256,256,radius,0,tau);a.fill()}
 disk(256,'#85512e');disk(251,'#f9d98b');disk(243,'#ba7b43');disk(238,sky);disk(186,gold)
 if(i===6){
  disk(179,'#a64432')
  for(let x of [-95,-34,34,95]){
   a.save();a.translate(256+x,153+(Math.abs(x)>40?63:0))
   a.fillStyle=gold;a.fillRect(-8,0,16,151-(Math.abs(x)>40?63:0));a.fillRect(-11,0,22,9)
   a.restore()
  }
  for(let j of [-1,0,1]){
   const y=j===0?186:238,x=256+65*j
   a.fillStyle=gold;a.beginPath()
   a.moveTo(x-39,y+3);a.lineTo(x-23,y-14);a.lineTo(x+23,y-14);a.lineTo(x+39,y+3);a.closePath();a.fill()
   a.fillRect(x-28,y+18,56,7);a.fillRect(x-31,y+28,62,13)
  }
  a.fillRect(127,300,258,9)
  a.beginPath();a.arc(256,268,19,pi,tau);a.fill()
  a.fillRect(231,272,50,5)
  ink5(a,'毕 业 纪 念',256,349,41,gold,227,kai,700)
  ink5(a,'1877',256,394,23,gold,88,'serif',700)
 }else{
  disk(181,'#f8efd8')
  a.save();a.beginPath();a.arc(256,256,178,0,tau);a.clip()
  const front=postcard20(i,750)
  a.drawImage(front,126,3,491,369,31,83,465,286)
  a.fillStyle=pinStory20[i].ink;a.fillRect(44,317,422,124)
  ink5(a,pinStory20[i].title,256,359,42,'#fff4d7',231,kai,700)
  a.restore()
 }
 for(let j=0;j<6;j++){
  a.save();a.translate(256,256);a.rotate(pi/2+pi*j/5)
  a.translate(0,-211);a.beginPath()
  for(let k=0;k<10;k++){const r=k%2?6:15;a.lineTo(r*sin(k*pi/5),-r*cos(k*pi/5))}
  a.closePath();a.fillStyle=gold;a.fill();a.restore()
 }
 for(let [j,ch] of Array.from('凤城一中').entries()){
  a.save();a.translate(256,256);a.rotate((j-1.5)*.321)
  ink5(a,ch,0,-210,43,gold,48,kai,600);a.restore()
 }
 const gl=a.createLinearGradient(53,72,437,423)
 gl.addColorStop(.04,'#fff6c921');gl.addColorStop(.42,'#ffecc905')
 gl.addColorStop(.53,'#fffde732');gl.addColorStop(.66,'#fff7c000')
 disk(252,gl)
 return medallions20[i]=c
}
function keepsakeButton20(i,label,hint,fn){
 const b=button(label,fn,hint,'pinButton20')
 const tile=node('canvas',null,b);tile.width=tile.height=128;tile.style.cssText='width:48px;height:48px;filter:drop-shadow(0 1px 1px #20383a48);flex:none'
 tile.getContext('2d').drawImage(enamel20(i),0,0,128,128)
 b.insertBefore(tile,b.children[1])
}
function giftRack20(){
 keepsakeButton20(6,S.grad20?'收好毕业章':'佩戴毕业章','六张纪念卡 · '+(A16.style.bag?'书包挂件':'校服胸针'),()=>{
  S.grad20=!S.grad20;close()
  store(S.grad20?'戴上毕业纪念章　·　按 V 看看，按 U 转身欣赏':'已收好纪念章')
 })
}
function chooseBrooch20(i){
 const worn=S.badge20===i
 keepsakeButton20(i,worn?'取下纪念徽章':'别上纪念徽章',worn?'正在佩戴':A16.style.bag?'别在书包前袋':'别在校服胸口',()=>{
  if(worn)delete S.badge20;else S.badge20=i
  close();store(worn?'已取下徽章':'戴上了「'+pinStory20[i].title+'」纪念徽章')
 })
}
const badgeMeshes20={},badgeGold20=new T.MeshPhongMaterial({color:0xd39942,emissive:0x43301a,specular:0xe7a440,shininess:29})
function medallion20(i=6){
 if(badgeMeshes20[i])return badgeMeshes20[i].clone()
 const g=new T.Group()
 const metal=new T.Mesh(new T.CylinderBufferGeometry(.042,.041,.0063,40),badgeGold20)
 metal.rotation.x=pi*.5;g.add(metal)
 const tex=new T.CanvasTexture(enamel20(i));tex.anisotropy=4
 const en=new T.Mesh(new T.CircleBufferGeometry(.0408,48),new T.MeshPhongMaterial({map:tex,emissiveMap:tex,emissive:0x646464,specular:0x594d37,shininess:61}))
 en.position.z=.00326;g.add(en)
 g.name=i===6?'毕业纪念章':pinStory20[i].title+' · 徽章'
 badgeMeshes20[i]=g
 return g.clone()
}
function assemblePins20(r){
 const clip=group5(r.pack,-.071,1.065-.923,.352)
 const clasp=prefab5('fob20',g=>{
  for(let i=0;i<5;i++){
   let q=new T.Mesh(new T.TorusBufferGeometry(.008,.0019,7,16),badgeGold20)
   q.position.set(0,-i*.0118,.002)
   q.rotation.y=i%2?.891:.06;g.add(q)
  }
  box(0,-.053,.001,.014,.009,.008,0xf0bf62)
 })
 const tassel=prefab5('tassel20',g=>{
  for(let i=-5;i<=5;i++){
   const x=.00169*i
   rod5(x*.38,.002,0,x,-.032-.004*cos(i*.8),.002*sin(i),.00156,i%2?0x971617:0xd44626,6)
  }
  cyl(0,-.003,0,.006,.008,.007,0xf2c564,10)
  cyl(0,.006,0,.004,.003,.019,0xaf3936,7)
 })
 clip.add(clasp);const grad=medallion20();clip.add(grad);grad.position.y=-.095
 clip.add(tassel);tassel.position.y=-.146
 const art=group5(r.pack,.066,1.002-.923,.343)
 const collar=group5(r.body,.092,.358,-.144,pi-.31)
 const small=medallion20()
 collar.add(small);small.scale.setScalar(.716)
 const spare=group5(r.body,.09,.28,-.162,pi-.238);spare.scale.setScalar(.566)
 art.scale.setScalar(.904)
 return {clip,art,collar,small,spare,tassel,grad,angle:0,index:-1}
}
function wearPin20(g,t,dt,speed,state){
 const r=g.rig16
 if(!r.emblems20&&!S.grad20&&S.badge20==null)return
 const pins=r.emblems20??=assemblePins20(r)
 const {clip,art,collar,spare}=pins,bag=r.look20.bag
 if(pins.index!==S.badge20){
  for(const o of [art,spare]){
   while(o.children.length)o.remove(o.children[0])
   if(S.badge20!=null)o.add(medallion20(S.badge20))
  }
  pins.index=S.badge20
 }
 clip.visible=!!S.grad20&&bag
 art.visible=S.badge20!=null&&bag
 collar.visible=!!S.grad20&&!bag
 spare.visible=S.badge20!=null&&!bag
 spare.position.y=S.grad20?.274:.358
 collar.position.z=r.look20.uniform===0?-.134:-.141
 spare.position.z=collar.position.z-(S.grad20?.017:0)
 if(!clip.visible)return
 const strength=clamp(speed/5,0,1),phase=r.phase19()*tau
 const pos=.056*sin(t*2.351)+.207*sin(phase-.716)*strength-.376*r.body.rotation.z
 pins.angle+=(pos-pins.angle)*(1-Math.exp(-dt*13))
 clip.rotation.set(-.047-.194*strength*(.5+.5*cos(phase*2)),-.058+.146*sin(phase+.6)*strength,pins.angle,'ZXY')
 pins.tassel.rotation.z=.092*sin(t*2.711)+.372*sin(phase-.816)*strength
}

// The leaf protrudes at the exact bay that also opens the corresponding reader.
const leafSites20=[
 {s:6,side:-1,y:1.174,n:59,text:'我们把秋天放回书里。'},
 {s:0,side:1,y:1.523,n:12,text:'风从走廊翻开一页，'},
 {s:5,side:-1,y:1.19,n:43,text:'下课铃越过最后一排，'},
 {s:8,side:1,y:1.51,n:26,text:'银杏的影子停在窗边。'}
]
const leafCount20=()=>leafSites20.filter((_,i)=>(S.pressLeaf20||0)&(1<<i)).length
let leafTrip20=null
function gingko20(g,x,y,scale,angle,ink){
 g.save();g.translate(x,y);g.scale(scale,scale);g.rotate(angle)
 g.lineCap='round';g.strokeStyle=ink;g.lineWidth=3.21
 g.beginPath();g.moveTo(0,4);g.quadraticCurveTo(14,40,1,68);g.stroke()
 for(let i=-61;i<=61;i++){
  const angle=i*.021,r=76+3.677*sin(i*3.19)+3*sin(i*.23)-21*Math.exp(-Math.abs(i)*.344)
  g.lineWidth=i%3?5.13:3.4
  g.strokeStyle=i%3===0?'#da9d32':i%3===1?'#f6be30':ink
  g.beginPath();g.moveTo(0,7);g.quadraticCurveTo(25*sin(angle),-31,Math.sin(angle)*r,6-Math.cos(angle)*r)
  g.stroke()
 }
 g.restore()
}
function leafArt20(a,W,H,found,order,seal=false){
 const ink='#425545',gold='#c1985d',r=seeded4(1894)
 a.save();a.scale(W/1080,H/630)
 a.fillStyle='#79553c';a.fillRect(0,0,1080,630)
 a.fillStyle='#274842';a.fillRect(19,17,1042,596)
 const paper=a.createLinearGradient(40,0,1038,0)
 for(let [u,c] of [[0,'#e2cf9f'],[.05,'#fdf2d9'],[.393,'#f9efd1'],[.5,'#beac83'],[.539,'#f9ecc5'],[.895,'#fffae9'],[1,'#e5cfa3']])paper.addColorStop(u,c)
 a.fillStyle=paper;a.fillRect(37,31,1005,568)
 ink5(a,'拾 叶 册',286,107,48,ink,411,kai,600)
 ink5(a,'凤 城 一 中     /     六 层 书 架',288,161,22,'#785e3e',440,kai)
 ink5(a,'秋 日 四 行',789,118,39,'#954736',340,kai)
 for(let i=0;i<4;i++){
  const x=177+i%2*208,y=288+165*Math.floor(i/2),col=found&1<<i
  if(col){
   gingko20(a,x,y,.895,(i%2?1:-1)*.27,i%2?'#e2a238':'#dfa324')
   a.fillStyle='#c8b995c9';a.fillRect(x+(i%2?-38:2),y+19,41,19)
  }else{
   a.beginPath();a.arc(x,y-15,48,0,tau);a.strokeStyle='#c9ba9a';a.lineWidth=1.8;a.stroke()
   ink5(a,'？',x+4,y-11,39,'#ac9269',72,kai)
  }
  ink5(a,col?('第 '+leafSites20[i].n+' 页'):names[leafSites20[i].s],x,y+73,24,ink,185,kai)
  const step=order[i]
  a.fillStyle='#9687648f';a.fillRect(606,257+i*76,361,1.41)
  if(step!=null)ink5(a,leafSites20[step].text,785,218+i*76,32,ink,376,kai,500)
 }
 if(seal){
  a.save();a.translate(935,527);a.rotate(-.128)
  a.strokeStyle='#b03d2c';a.lineWidth=3.7;a.strokeRect(-50,-48,100,96)
  a.lineWidth=1.5;a.strokeRect(-44,-42,88,84)
  ;[...'一中藏书'].forEach((t,k)=>ink5(a,t,k%2?21:-21,k>1?19:-19,33,'#ad4133',37,kai,700))
  a.restore()
 }
 a.restore();grain5(a,W,H,r,15)
}
function leafLoc20(j){
 const {s,side,y}=leafSites20[j]
 return {x:-1.33+1.76*Math.floor(s/3)+side*.276,y,z:2.31+s%3*1.32}
}
function buildLeaves20(){
 const artwork=painted(256,256,a=>{gingko20(a,125,143,1.53,.122,'#ffdd46')},true)
 for(let m of Z5.rooms[5].filter(q=>q.kind==='library')){
  m.tokens20=leafSites20.map(({side},i)=>{
   const {x,y,z}=leafLoc20(i)
   const q=face5(m.model,x,y,z,.211,.231,artwork,side*pi*.5)
   q.name='银杏叶 · '+names[leafSites20[i].s];q.rotation.z=i%2?.23:-.357;q.visible=false;sync13(q)
   return q
  })
  m.openBook20=face5(m.model,-3.177,.824,3.461,.365,.248,leafPressArt20(),pi/2,-pi/2)
  m.openBook20.name='阅览桌 · 拾叶册';sync13(m.openBook20)
 }
 updateLeafScene20()
}
function leafPressArt20(){
 const seal=!!S.pins20?.[2]
 return tex5('拾叶册'+(S.pressLeaf20||0)+seal,512,256,(a,w,h)=>leafArt20(a,w,h,S.pressLeaf20||0,seal?[1,3,2,0]:[],seal))
}
function updateLeafScene20(){
 for(const m of Z5.rooms[5]){
  if(!m.tokens20)continue
  m.tokens20.forEach((o,j)=>o.visible=!((S.pressLeaf20||0)&1<<j))
  m.openBook20.material=leafPressArt20();markPaper20(m.openBook20)
 }
}
function sitAtShelf20(m,j){
 const [x,z]=world(m,-2.482,[2.224,3.461,4.68][j])
 pose(x,z,level(m)+1.224,pointYaw20(m,0,0,-1,0),-.361,'chair',m.label+' · 阅览桌 '+(j+1),{m,leaf20:j})
 play16('读书',7.8)
}
function leafLocs20(m,loc){
 for(let j=0;j<3;j++){
  const z=[2.224,3.461,4.68][j]
  loc('阅览桌 '+(j+1),-2.487,.47,z,.535,.789,.501,()=>sitAtShelf20(m,j),'nook20')
 }
 loc('桌上的拾叶册',-3.176,.821,3.461,.31,.12,.461,()=>leavesMenu20(m),'press20')
 for(let j=0;j<4;j++)if(!(S.pressLeaf20&1<<j)){
  const t=leafSites20[j],{x,y,z}=leafLoc20(j)
  loc('取下银杏叶 · '+names[t.s],x,y,z,.138,.327,.379,()=>findLeaf20(m,j),'leaf20')
 }
}
function findLeaf20(m,j){
 if(leafTrip20||here13()!==m||S.pressLeaf20&1<<j)return
 if(seat)stand()
 const {x,y,z}=leafLoc20(j),{side}=leafSites20[j]
 const sx=x+side*.48,sz=z-side*.136
 const path=roomWalk20(m,sx,sz)
 if(!path)return notify('先靠近书架，避开桌椅再试')
 close();releaseInput()
 const target=m.tokens20[j].getWorldPosition(vec())
 leafTrip20={m,j,path,target,yaw:pointYaw20(m,sx,sz,x,sz),pitch:Math.atan2(y-1.59*A16.model.scale.y,.5),t:0,k:0}
}
function cancelLeaf20(){
 if(!leafTrip20)return
 const {m,j}=leafTrip20,o=m.tokens20[j]
 o.scale.set(.211,.231,1);sync13(o)
 if(A16.action==='摘书签')A16.action=''
 leafTrip20=null
}
function tickLeaf20(dt){
 const a=leafTrip20
 if(!a||A16.back||paused5())return
 if(here13()!==a.m||joyX5||joyY5||seat)return cancelLeaf20()
 if(a.path.length){
  const q=a.path[0],d=q.distanceTo(p)
  yaw5=turn16(yaw5,Math.atan2(q.x-p.x,p.z-q.z),1-Math.exp(-7.3*dt))
  pitch5+=(-.21-pitch5)*(1-Math.exp(-6*dt))
  if(goStep20(a.path,dt,Math.min(2.24,.967+3.43*d))===null)cancelLeaf20()
  return
 }
 if(!a.t)play16('摘书签',1.69)
 a.t+=dt
 const ease=1-Math.exp(-dt*11.41)
 yaw5=turn16(yaw5,a.yaw,ease);A16.yaw=turn16(A16.yaw,a.yaw,ease)
 pitch5+=(a.pitch-pitch5)*ease
 a.k=ease16((a.t-.208)/.49)*(1-ease16((a.t-1.11)/.448))
 const t=a.m.tokens20[a.j],k=1-.997*ease16((a.t-.827)/.304)
 t.scale.set(.211*k,.231*k,1);sync13(t)
 if(a.t>1.51){
  const {m,j}=a
  cancelLeaf20()
  S.pressLeaf20=(S.pressLeaf20||0)|1<<j
  updateLeafScene20();snd15('page');store('找到第 '+leafSites20[j].n+' 页的银杏叶')
  leavesMenu20(m)
 }
}
function leafPose20(g){
 const a=leafTrip20
 if(!a.k)return
 const p=a.target.clone().sub(g.position).applyQuaternion(g.quaternion.clone().inverse()).divide(g.scale)
 p.z+=.033+.234*ease16((a.t-.87)/.277)
 reach20(g,1,p,a.k)
}
function leavesMenu20(m,order=[]){
 const n=leafCount20(),seal=!!S.pins20?.[2]
 if(seal)order=[1,3,2,0]
 panel('压在书里的秋天',m.label+'　/　银杏书签 '+n+' / 4')
 const c=node('canvas',null,body,'pressed20');c.width=1080;c.height=630
 leafArt20(c.getContext('2d'),1080,630,S.pressLeaf20||0,order,seal)
 if(n<4){
  p14('四枚金色的叶子各夹着一句诗。在书架旁对准叶子按 Q，或选一行提示走过去。')
  for(let i=0;i<4;i++){
   const t=leafSites20[i]
   if(!(S.pressLeaf20&1<<i))button('去找'+names[t.s]+'架',()=>findLeaf20(m,i),'0'+(1+Math.floor(t.s/3))+' 号架 · 第 '+(1+t.s%3)+' 格')
  }
 }else if(!seal&&order.length<4){
  p14('按页码从小到大，把四行诗放回去。')
  const h=node('div',null,body,'verse20')
  for(let j of [2,0,3,1])if(!order.includes(j)){
   const t=leafSites20[j]
   button('第 '+t.n+' 页',()=>leavesMenu20(m,order.concat(j)),t.text,'',h)
  }
 }else if(!seal){
  const good=order.every((k,j)=>j===0||leafSites20[k].n>leafSites20[order[j-1]].n)
  if(good)main('盖下藏书章',()=>{
   recordPin20(2,'拾叶册');updateLeafScene20();leavesMenu20(m)
  })
  else p14('页码顺序有点乱。试试从第 12 页开始。')
 }else main('查看图书馆明信片',()=>cardBook20(2))
 const actions=row()
 if(order.length&&!seal){
  button('取出上一句',()=>leavesMenu20(m,order.slice(0,-1)),'','',actions)
  button('重新排',()=>leavesMenu20(m),'','',actions)
 }
 button('回到书架',()=>library20(m),'','',actions)
}

// All ball paths and hand targets use the same world-space metres.
// Moving a lens never changes where a player touches, kicks, or releases a ball.
function startMotion20(kind){
 document.body.classList.add('playing20')
 const t=sports
 t.motion20={
  last:p.clone(),yaw:yaw5,side:1,speed:0,pace:0,cross:0,local:vec(.13,.2,-.428),
  prev:null,shot:null,gather:null,follow:null,trace:0,meter:0,debt:0,roll:0,
  touch:0,settled:false,flight:0,streak:0,board:null,sound:clock
 }
 t.vel.set(0,0,0)
 A16.action='';A16.duration=0
}
function stopMotion20(){
 document.body.classList.remove('playing20')
 by('ball').hidden=true
 settlePractice20()
 if(!sports.motion20)return
 sports.motion20=null;sports.held=false;sports.next=0;sports.hit=false
 if(A16.action==='投篮'||A16.action==='踢球')A16.action=''
 const spot=by('aim')
 spot.style.removeProperty('left');spot.style.removeProperty('top');spot.style.removeProperty('box-shadow')
 spot.classList.remove('target20')
}
function playerVector20(x,y,z,a=yaw5){
 return vec(p.x+x*cos(a)-z*sin(a),p.y+y,p.z+x*sin(a)+z*cos(a))
}
function relativeBall20(b,a=yaw5){
 const x=b.x-p.x,z=b.z-p.z
 return vec(x*cos(a)+z*sin(a),b.y-p.y,-x*sin(a)+z*cos(a))
}
function sizeAthlete20(){
 return A16.model?.scale.y||1
}
function saveGather20(){
 const m=sports.motion20
 if(!m||!m.settled)return
 const local=relativeBall20(balls14[sports.kind].position,m.yaw)
 m.gather={local,start:clock};m.cross=null
}
function retrieve20(t,manual){
 const m=t.motion20
 t.held=true;t.charge=null;t.next=0;t.air=0;t.hit=false
 if(!m)return
 if(m.fired&&!t.hit&&!m.scored)m.streak=0
 m.fired=m.scored=false
 const b=balls14[t.kind].position
 m.yaw=yaw5;m.shot=null;m.follow=null;m.gather=null;m.roll=0
 m.debt=0;m.pace=0;m.cross=0;m.bounce=false
 if(t.kind==='basket'&&dist(b.x,b.z)<1.3&&!manual){
  m.catch20={from:b.clone(),time:0}
 }else m.catch20=null
 m.last.copy(p);m.settled=false
 m.cross=null
 if(A16.action==='投篮'||A16.action==='踢球')A16.action=''
 t.vel.set(0,0,0)
}
function queueShot20(force){
 const t=sports,m=t.motion20
 if(!m||m.shot)return
 const foot=t.kind==='foot',b=balls14[t.kind].position
 const local=relativeBall20(b,yaw5),amp=clamp(force??((clock-t.charge)*1.13),0,1)
 const sy=sizeAthlete20()
 const goal=foot?null:hoop()
 if(!startAttempt20(foot,goal)){t.charge=null;return}
 // Aim once: subsequent camera movement follows the play without steering the shot.
 const release=foot?.205:.298
 const shot=m.shot={amp,time:0,yaw:yaw5,pitch:pitch5,from:local,release,goal,sy,foot,
  grounded:feet4.ground,side:m.side,hold:clamp((clock-(t.charge??clock))/.264,0,1)}
 if(!foot&&local.y<sy*.687)shot.release+=.046
 m.follow=shot;m.catch20=null;m.gather=null
 t.held=false;t.charge=null;t.air=0;t.hit=false;t.next=0;m.debt=0
 play16(foot?'踢球':'投篮',foot?.784:1.057)
}
function gatherPoint20(sy,side=1){
 return vec(.047*side,1.248*sy,-.391*sy)
}
function jumpLoad20(shot){
 const u=shot.time/shot.release
 const flex=ease16(u/.41)*(1-ease16((u-.41)/.416))
 const r=clamp((shot.time-shot.release*.675)/.394,0,1)
 const spring=4*r*(1-r)
 const cushion=sin(pi*clamp((shot.time-shot.release*.675-.394)/.249,0,1))
 return {load:.092*flex+.074*cushion,lift:shot.grounded?(.104+.065*shot.amp)*spring:0}
}
function throwingPoint20(shot){
 const {amp,release,from,foot,sy,side}=shot
 const u=clamp(shot.time/release,0,1)
 if(foot){
  const v=ease16(u/.91)
  return from.clone().lerp(vec(.141*side,soccerFloor+.116-p.y,-.491*sy),v)
 }
 const hold=gatherPoint20(sy,side)
 const rise=ease16((u-.311)/.689)
 const local=from.clone().lerp(hold,ease16(u/.498))
 const force=jumpLoad20(shot)
 local.lerp(vec(.046*side,1.898*sy,-.394*sy),rise)
 local.y+=force.lift-.085*force.load
 local.z+=.072*sy*sin(pi*rise)
 return local
}
function throwNow20(m,t){
 const s=m.shot,{amp,goal:q,foot,yaw,pitch}=s
 const b=balls14[t.kind].position,v=t.vel
 if(foot){
  const speed=6+amp*23,loft=clamp(pitch+.34,0,.72)
  v.set(sin(yaw)*speed,1.32*amp+speed*loft,-cos(yaw)*speed)
  snd15('kick',b)
 }else{
  const dx=q.x-b.x,dz=q.z-b.z,h=Math.hypot(dx,dz)
  const target=Math.atan2(dx,-dz)
  const delta=Math.atan2(sin(yaw-target),cos(yaw-target)),turn=Math.abs(delta)
  const aim=target+delta*clamp(.076+ease16((turn-.101)/.133)*.924,.076,1)
  const e=amp-.65,factor=1+Math.sign(e)*Math.max(0,Math.abs(e)-.056)*.847
  const time=.66+.059*h+.027*Math.sqrt(h)
  const speed=h*factor/time
  v.set(sin(aim)*speed,(q.y-b.y+4.905*time*time)/time,-cos(aim)*speed)
  snd15('page',b)
  s.prediction=time
 }
 m.flight=0;m.shot=null;m.fired=true;m.scored=false
 s.origin=b.clone();s.velocity=v.clone()
}
function dribbleBall20(m,t,dt){
 const sy=sizeAthlete20()
 if(t.charge!=null){
  const from=m.gather?.local||m.local
  return from.clone().lerp(gatherPoint20(sy,m.side),ease16((clock-t.charge)/.255))
 }
 const was=m.pace
 const power=clamp(m.speed/5.8,0,1)
 m.pace+=dt*(1.618+.409*power+.033*sin(clock*.71))
 const r=(m.pace+.5)%1
 const H=4*r*(1-r)
 const y=.125+H*((1.077-.234*power)*sy-.125)
 if(m.cross){
  if(m.pace>=m.cross.at&&!m.cross.flipped){m.cross.flipped=true;m.side*=-1}
  if(m.pace>=m.cross.at+.45)m.cross=null
 }
 const side=m.cross?m.cross.start*(1-2*ease16((m.pace-m.cross.at+.45)/.9)):m.side
 const x=(.356+.068*power+.043*(1-H))*side
 const z=-.342-.147*power+.044*sin(m.pace*tau)
 if(Math.floor(was+.5)!==Math.floor(m.pace+.5)&&m.sound<clock){
  m.sound=clock+.23
  snd15('bounce')
 }
 m.height=H
 return vec(x,y,z)
}
function dribbleFoot20(m,t,dt){
 const r=A16.model?.rig16,sy=sizeAthlete20()
 const phase=(r?.phase19?.()||0)+(r?.cadence20?.()||1)*dt
 const speed=Math.min(8,r?.speed20?.()??m.speed)
 const travel=ease16(m.speed/.88),run=ease16((speed-2.7)/3.4)
 const stance=.449-.083*ease16((speed-2.55)/1.73)-.119*run
 const stride=Math.min(sy*(.442+.052*run),.5*speed*stance/(r?.cadence20?.()||1))
 const pulse=.5-.5*cos(phase*2*tau)
 const strideTip=(.183*sy+.118+stride)+pulse*(.079+.112*run)
 const depth=.437*sy*(1-travel)+strideTip*travel
 const side=.185*(1-travel)+.111*cos(phase*tau)*travel
 m.touch=pulse
 return vec(side,soccerFloor+.116-p.y,-depth)
}
function rolling20(obj,b,m,travel){
 const dir=vec(b.z-travel.z,0,travel.x-b.x),length=dir.length()
 if(length>.000001&&length<1.42)obj.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(dir.normalize(),length/.116))
}
function advanceBall20(t,k,obj,dt){
 const m=t.motion20,b=obj.position,foot=k==='foot'
 if(!m||dt<=0)return
 const start=b.clone()
 const d=Math.hypot(m.last.x-p.x,m.last.z-p.z),h=dt
 const speed=clamp(d/dt,0,8)
 m.speed+=(speed-m.speed)*(1-Math.exp(-dt*13));m.last.copy(p)
 if(d>1.4){m.speed=0;m.settled=false}
 if(m.follow)m.follow.time+=dt
 if(m.shot){
  const s=m.shot;m.yaw=s.yaw
  const q=throwingPoint20(s);m.local.copy(q)
  b.copy(playerVector20(q.x,q.y,q.z,m.yaw))
  if(foot)fieldBound(b,vec())
  if(s.time+1e-8<s.release){
   if(foot)rolling20(obj,b,m,start)
   return
  }
  dt=Math.max(0,s.time-s.release)
  throwNow20(m,t)
 }
 if(t.held){
  m.yaw=turn16(m.yaw,yaw5,1-Math.exp(-dt*22))
  const local=foot?dribbleFoot20(m,t,dt):dribbleBall20(m,t,dt)
  if(foot&&m.settled)m.local.lerp(local,1-Math.exp(-dt*33))
  else m.local.copy(local)
  b.copy(playerVector20(m.local.x,m.local.y,m.local.z,m.yaw))
  if(m.catch20){
   const q=m.catch20
   q.time+=dt;b.lerp(q.from,1-ease16(q.time/.244))
   if(q.time>=.244)m.catch20=null
  }
  if(foot)fieldBound(b,vec())
  else obj.rotation.x+=dt*.74
  m.settled=true
 }else{
  const step=1/240
  m.debt+=dt
  while(m.debt>=step-1e-10&&!t.held){
   flight(step,k);m.debt-=step;m.flight+=step
  }
  if(!foot){obj.rotation.z+=dt*5;obj.rotation.x-=dt*3}
 }
 if(foot&&m.settled)rolling20(obj,b,m,start)
 if(m.follow&&(m.follow.time>(foot?.83:1.08)))m.follow=null
}

// The plant foot, moving boot, and ball are solved in the same local frame.
function stanceLeg20(g,j,x,y,z,pitch,toe,weight=1){
 const r=g.rig16,q=r.joints[j],scale=g.scale
 const dx=x/scale.x-q.leg.position.x,h=q.leg.position.y-y/scale.y
 const d=Math.hypot(h,dx),L=clamp(Math.hypot(d,z/scale.z),.165,.8419)
 const knee=-Math.acos(clamp((L**2-.436**2-.406**2)/(.872*.406),-1,1))
 const alpha=Math.atan2(-.406*sin(knee),.436+.406*cos(knee))
 const hip=new T.Quaternion().setFromEuler(new T.Euler(Math.atan2(-z/scale.z,d)+alpha,0,Math.atan2(dx,h),'ZXY'))
 const shin=new T.Quaternion().setFromEuler(new T.Euler(knee,0,0))
 const ankle=hip.clone().multiply(shin).inverse().multiply(new T.Quaternion().setFromEuler(new T.Euler(pitch,toe,0,'YXZ')))
 q.leg.quaternion.slerp(hip,weight);q.calf.quaternion.slerp(shin,weight);q.foot.quaternion.slerp(ankle,weight)
}
function loadAthlete20(r,amount){
 r.body.position.y-=amount
 for(let {leg,arm} of r.joints){leg.position.y-=amount;arm.position.y-=amount}
}
function sportFeet20(g,state,dt,m){
 const r=g.rig16,shot=m.follow,sy=g.scale.y
 const pace=r.phase19(),run=ease16((m.speed-1.2)/4)
 if(shot){
  const t=shot.time,u=t/shot.release,wind=sin(pi*clamp(u/.936,0,1)),drive=ease16((u-.452)/.548)
  const follow=ease16((t-.205)/.146),reach=sin(pi*clamp((t-.205)/.463,0,1))
  const settle=ease16(t/.105)*(1-ease16((t-.407)/.319)),hit=ease16((t-.029)/.119)
  const load=(.039+.037*wind+.061*drive)*settle
  loadAthlete20(r,load)
  r.body.rotation.y+=(.276*wind-.427*drive)*settle
  r.body.rotation.x+=(-.163*wind+.078*drive)*settle
  r.body.rotation.z+=.104*settle;r.head.rotation.x-=.235*settle
  for(let [j,{arm,elbow}] of r.joints.entries()){
   const s=2*j-1,spread=(j?.681:.852)*settle
   arm.rotation.z+=s*spread
   arm.rotation.x+=s*(.732*wind-.718*drive)*settle
   elbow.rotation.x+=.381*settle
  }
  stanceLeg20(g,0,-.124*g.scale.x,.082*sy,-.038*sy,.011,.099,settle)
  const high=.084+.148*wind+.046*drive+.233*reach*shot.amp
  const kick=.268*wind-.218*drive-.299*follow*shot.amp
  const pitch=-.657*wind+.067*drive+.23*reach
  stanceLeg20(g,1,.142*g.scale.x,high*sy,kick*sy,pitch,-.076-.252*wind,settle)
  return
 }
 if(sports.held){
  r.head.rotation.x-=.142-.048*run+.035*sin(tau*pace)
  r.body.rotation.x-=.059-.021*run
  const rest=1-ease16(r.speed20()/1.27)
  if(rest>.004){
   loadAthlete20(r,.058*rest)
   stanceLeg20(g,0,-.112*g.scale.x,.082*sy,.071*sy,0,.158,rest)
   stanceLeg20(g,1,.139*g.scale.x,.082*sy,-.136*sy,.012,-.111,rest)
   r.body.rotation.y+=.158*rest
  }
  r.joints[0].arm.rotation.z-=.129+.062*run
  r.joints[1].arm.rotation.z+=.157+.066*run
 }
}
function courtArms20(g,state,dt,m){
 const r=g.rig16,sy=g.scale.y,s=sports,shot=m.follow
 if(!shot&&!s.held)return
 const collect=shot?Math.max(shot.hold,ease16(shot.time/(shot.release*.442))):s.charge==null?0:ease16((clock-s.charge)/.236)
 const rise=shot?ease16((shot.time/shot.release-.311)/.689):0
 const spent=shot?Math.max(0,shot.time-shot.release):0
 const release=ease16(spent/.173)
 const easeOut=1-ease16((spent-.222)/.418)
 const control=shot?ease16(shot.time/.096):1
 const S=shot?jumpLoad20(shot):null
 const low=shot?S.load:collect*.067+(1-collect)*(.038+.047*(1-(m.height||0)))
 const still=shot?1:1-ease16(Math.max(0,r.speed20()-.25)/1.16)
 loadAthlete20(r,low*sy*still)
 const lift=S?.lift||0;g.position.y+=lift
 const drop=still*easeOut
 r.body.rotation.x+=(-.129+.157*rise)*easeOut
 r.body.rotation.y+=.074*(1-collect)*easeOut
 r.head.rotation.x+=(.052+.101*collect+.123*rise)*easeOut
 for(let j=0;j<2;j++){
  const side=j*2-1
  const toe=S?.lift>.025?-.146:0
  stanceLeg20(g,j,side*.137*g.scale.x,.082*sy,-.067*side*sy,toe,-side*.111,drop)
 }
 // Start at the ball centre and offset along the contact normal to the palm.
 const point=shot&&spent>0?relativeBall20(shot.origin,A16.yaw):relativeBall20(balls14.basket.position,A16.yaw)
 point.y-=lift
 for(let j=0;j<2;j++){
  const side=j*2-1,guide=side!==m.side
  const joint=r.joints[j]
  const support=guide?collect:1
  if(support<.996&&guide){
   joint.arm.rotation.z-=.31*(1-collect)
   joint.arm.rotation.x+=(.327-.075*sin(tau*r.phase19()))*(1-collect)
   joint.elbow.rotation.x+=.419*(1-collect)
  }
  if(!support)continue
  const k=support*easeOut
  const target=vec(.194*side,.444,-.012).applyQuaternion(r.body.quaternion).add(r.body.position)
  joint.arm.position.lerp(target,control*k)
  const inward=vec(-side,-.032,.099).lerp(guide?vec(-side,.36,-.126):vec(-side*.273,.638,-.712),rise).normalize()
  if(!guide&&collect<1)inward.lerp(vec(-.081*side,-1,-.229).normalize(),1-collect).normalize()
  const grip=point.clone().addScaledVector(inward,-.139)
  if(collect<1&&!guide){
   const cushion=.847*sy
   grip.y=Math.max(grip.y,cushion+(1-(m.height||0))*.013)
   grip.z=clamp(grip.z,-.47*sy,-.263)
  }
  if(spent>0){
   const arc=sin(pi*Math.min(1,spent/.396))
   const follow=vec((guide?.166:.112)*side*sy,(guide?1.714:1.883)*sy-.16*release+.058*arc,-.412*sy-.095*arc)
   grip.lerp(follow,release)
  }
  const pole=vec(.358*side*sy,(1.045+.153*rise)*sy,-.21*sy-.118*rise)
  deskReach20(g,j,grip,pole,0,k,inward,.324)
 }
}
function athletePose20(g,state,dt){
 const s=sports,m=s.motion20
 if(!m||fly5||seat)return
 if(s.kind==='basket')courtArms20(g,state,dt,m)
 else sportFeet20(g,state,dt,m)
}

function gameLens20(dt){
 const m=sports.motion20,a=A16,foot=sports.kind==='foot'
 if(!m||!a.model)return
 const side=vec(cos(yaw5),0,sin(yaw5)),dir=vec(sin(yaw5),0,-cos(yaw5)),pose=cam.position
 const first=a.firstShown
 if(first&&foot){
  const lift=m.shot?0:!sports.held?ease16(sports.air/.311):0
  m.scope=(m.scope||0)+(lift-(m.scope||0))*(1-Math.exp(-dt*11))
  const aim=clamp(pitch5-.402+.321*m.scope,-1.45,.84)
  pose.addScaledVector(dir,-.012)
  cam.lookAt(pose.clone().addScaledVector(dir,1).add(vec(0,Math.tan(aim),0)))
  a.model.rig16.body.visible=false
  cam.fov=innerWidth<innerHeight?94:87;cam.updateProjectionMatrix()
 }else if(first){
  cam.fov=innerWidth<innerHeight?86:71;cam.updateProjectionMatrix()
  const jump=m.follow?jumpLoad20(m.follow):null
  if(jump)pose.y+=.317*(jump.lift-jump.load)
 }else{
  // Shoulder camera. Preserve the existing obstruction solver's distance,
  // but lift and offset the eye so the player's head never covers the hoop.
  const scale=Math.min(a.zoom19/2.05,1)
  const offset=(foot?.522:.698)*scale
  const limit=foot?1:clamp((14.57-Math.abs(pose.x-A5.x))/.825,0,1)
  const slip=offset*limit
  pose.addScaledVector(side,slip)
  if(!foot)pose.y+=.327*scale
  const aY=foot?clamp(pitch5-.081,-1.093,.45):clamp(pitch5*.914-.069,-.92,.589)
  const focus=p.clone().addScaledVector(dir,foot?6:7)
  focus.y+=1.49+(foot?6:7)*Math.tan(aY)
  if(foot)focus.y+=.601
  cam.lookAt(focus)
 }
 cam.updateMatrixWorld(true);sky.position.copy(cam.position)
 const indicator=by('aim')
 if(!foot){
  const q=hoop(),d=Math.hypot(q.x-p.x,q.z-p.z)
  const along=Math.max(1,d)
  const pos=p.clone().addScaledVector(dir,along)
  pos.y+=1.6+Math.tan(pitch5)*along;pos.project(cam)
  const visible=pos.z<1&&Math.abs(pos.x)<.987&&Math.abs(pos.y)<.97
  indicator.hidden=!visible||!sports.held
  const q0=q.clone().project(cam)
  indicator.classList.toggle('target20',visible&&Math.abs(q0.x-pos.x)<.066&&Math.abs(q0.y-pos.y)<.113)
  if(visible){
   indicator.style.left=(.5+.5*pos.x)*100+'%'
   indicator.style.top=(.5-.5*pos.y)*100+'%'
  }
 }else indicator.hidden=true
}

function pulseNet20(index,y,z,amp){
 const p=cordPulse20.nets[index]
 if(p)p.value.set(clock,y,z,amp)
}
function onTarget20(t,b,q){
 const foot=t.kind==='foot',m=t.motion20
 t.hit=true;t.next=clock+(foot?1.337:1.13)
 m.streak++;m.hit=q;m.scored=true
 if(m.follow)m.follow.scored=true
 if(foot){
  S.goals++
  notify('进球！　累计 '+S.goals+' 球')
  emit('sport','field','goal')
 }else{
  S.basket+=2
  notify((m.streak>1?m.streak+' 连中':'投中')+'　+2 分')
  emit('sport','gym','basket')
 }
 challengeScore20(foot,q)
 store()
}
function spring20(b,v,center,reach,retention){
 const d=b.distanceTo(center)
 if(d>=reach||d<.000001)return false
 const n=b.clone().sub(center).multiplyScalar(1/d)
 const speed=n.dot(v)
 b.addScaledVector(n,reach-d)
 if(speed>=0)return false
 v.addScaledVector(n,-(1+retention)*speed)
 return true
}
function woodwork20(t,b,v,last){
 fieldBound(b,v)
 for(const s of [-1,1]){
  const front=s*b.x-48,horizontal=Math.abs(b.z-7)
  if(front<-.31||front>2.23)continue
  if(!t.hit&&front>=0&&s*last.x<48&&horizontal<3.57&&b.y<2.36){
   onTarget20(t,b,s)
   v.multiplyScalar(.427);v.x=s*Math.max(2.18,s*v.x)
  }
  if(Math.abs(front)<.201){
   for(let i of [-1,1]){
    if(spring20(b,v,vec(48*s,clamp(b.y,0,2.55),7+3.75*i),.196,.62))snd15('kick',b)
   }
   if(spring20(b,v,vec(48*s,2.55,clamp(b.z,3.25,10.75)),.196,.643))snd15('kick',b)
  }
  const net=1.162+.411*cos(clamp((b.y-.079)/2.464,0,1)*pi*.5)
  if(t.hit){
   if(front>net&&s*v.x>0){
    b.x=s*(48+net);pulseNet20(s<0?4:5,b.y,b.z-7,s*clamp(Math.abs(v.x)*.139,.376,1.7))
    v.x*=-.283;v.y*=.406;v.z*=.519
   }
   if(horizontal>3.606){b.z=7+Math.sign(b.z-7)*3.606;v.z*=-.295}
   if(b.y>2.392){b.y=2.392;v.y=-Math.abs(v.y)*.423}
  }else if(front>0&&horizontal<3.887&&b.y<2.684){
   if(s*last.x>48+net+.114&&front<=net+.144){b.x=s*(48+net+.145);v.x=Math.abs(v.x)*.28*s}
   if(last.y>=2.663){b.y=2.664;v.y=Math.abs(v.y)*.342}
   if(Math.abs(last.z-7)>=3.861&&front<net+.142){b.z=7+Math.sign(last.z-7)*3.88;v.z*=-.363}
  }
 }
}
function hitHoop20(t,b,v,last){
 for(let [i,q] of goals.entries()){
  const x=b.x-q.x,z=b.z-q.z,d=Math.hypot(x,z),sign=Math.sign(q.x-A5.x)
  if(d>1.6)continue
  if(!t.hit&&v.y<0&&last.y>=q.y&&b.y<q.y){
   const at=(last.y-q.y)/(last.y-b.y)
   const X=last.x-q.x+(b.x-last.x)*at,Z=last.z-q.z+(b.z-last.z)*at
   if(Math.hypot(X/.232,Z/.274)<.61){
    onTarget20(t,b,q);pulseNet20(i,b.y,b.z,1)
    v.x*=.137;v.z*=.137;v.y*=.758
   }
  }
  if(t.hit&&t.motion20.hit===q&&b.y>q.y-.414){
   v.x-=x*.232;v.z-=z*.232
   continue
  }
  if(d<.434&&Math.abs(b.y-q.y)<.164){
   const theta=Math.atan2(z/.274,x/.232)
   const rim=vec(q.x+.232*cos(theta),q.y,q.z+.274*sin(theta))
   if(spring20(b,v,rim,.141,.517)&&clock-t.motion20.sound>.114){
    t.motion20.sound=clock;snd15('bounce',b)
    pulseNet20(i,b.y,b.z,.336)
   }
  }
  // Test both sides of the glass, including a bank shot from either baseline.
  if(x*sign>.116&&x*sign<.53&&Math.abs(z)<1.12&&b.y>q.y-.331&&b.y<q.y+1.143){
   const board=vec(q.x+sign*.324,clamp(b.y,q.y-.163,q.y+.941),q.z+clamp(z,-.974,.974))
   if(spring20(b,v,board,.158,.721)){
    v.y*=.917;v.z*=.884;snd15('bounce',b)
   }
  }
 }
 for(const axis of ['x','z']){
  const limit=axis==='x'?15.92:20.95,d=b[axis]-A5[axis]
  if(Math.abs(d)>limit){
   b[axis]=A5[axis]+Math.sign(d)*limit
   v[axis]*=-.71
  }
 }
 if(b.y>BASKET+8.453){b.y=BASKET+8.453;v.y=-Math.abs(v.y)*.574}
}
function flight(h,k){
 const t=sports,b=balls14[k].position,v=t.vel,foot=k==='foot',floor=foot?soccerFloor+.116:BASKET+.125
 const last=b.clone();t.air+=h
 b.addScaledVector(v,h);b.y-=4.905*h*h;v.y-=9.81*h
 if(b.y<=floor){
  if(v.y<-1.8)snd15(foot?'kick':'bounce',b)
  b.y=floor;v.y=Math.abs(v.y)*(foot?.43:.723)
  if(v.y<.61)v.y=0
  const friction=Math.exp(-h*(foot?1.21:.91));v.x*=friction;v.z*=friction
 }
 if(foot)woodwork20(t,b,v,last);else hitHoop20(t,b,v,last)
 if((!t.hit&&t.air>.36&&Math.hypot(b.x-p.x,b.z-p.z)<1.21&&b.y<floor+1.22)||
    (t.next&&clock>=t.next)||(!foot&&t.air>4.8)||t.air>12)retrieve20(t,false)
}

let practice20=null
function validPractice20(d,plain){
 const s=d?.sport20
 if(s==null)return true
 if(!plain(s))return false
 if(!['field','court','goals','baskets','attempts','fewest'].every(k=>Number.isSafeInteger(s[k])&&s[k]>=0))return false
 return Number.isFinite(s.fastest)&&s.fastest>=0&&s.fewest<=s.attempts&&s.attempts>=s.baskets&&s.court*5<=s.baskets&&s.goals>=s.field
}
function practiceData20(){
 return S.sport20??={field:0,court:0,goals:0,baskets:0,attempts:0,fewest:0,fastest:0}
}
function swapHand20(){
 const m=sports.motion20
 if(!m||sports.kind!=='basket'||m.cross)return
 if(sports.charge!=null||!sports.held)return notify('回到运球姿势后再换手')
 m.cross={at:Math.floor(m.pace+.985)+.5,start:m.side,flipped:false}
 notify(m.side>0?'换到左手':'换到右手')
}
function practiceMenu20(){
 const foot=sports.kind==='foot',r=practice20
 if(r){
  if(r.done)button('查看本轮成绩',()=>endCard20(r))
  else{
   button('看练习进度',()=>{panel(foot?'带球绕桩':'五点投篮','进行中');practiceCard20(r);button('继续练习',close);button('返回',sportsPanel)})
   if(foot)button('返回上一个标记',resetStation20,'保留这一轮的用时')
   else button('回到当前投篮点',resetStation20,'面向本轮篮筐')
  }
  button('重新练习',()=>beginChallenge20(foot,r.direction))
  button('回到自由活动',()=>{settlePractice20();close();recall()},'保留累计进球')
 }else{
  const best=S.sport20
  button(foot?'带球绕桩':'五点投篮',()=>setupRound20(foot),foot?best?.fastest?'最快 '+best.fastest.toFixed(1)+' 秒':'过六道标志门 · 射门':best?.fewest?'最好成绩 '+best.fewest+' 次出手':'篮下到外线 · 五次命中')
 }
 if(!foot)button('换手运球',()=>{close();swapHand20()},'K · 左右手切换')
}
function setupRound20(foot){
 const k=practiceData20()
 panel(foot?'带球绕桩':'五点投篮',foot?'操场　/　个人练习':'体育馆　/　个人练习')
 if(foot){
  p14('从第一步开始计时，依次带球穿过 6 对橙色标志锥，再将球踢进前方球门。漏了一道可以回身补过。')
  main('向东门出发',()=>beginChallenge20(true,1),'从跑道西侧往东跑')
  button('向西门出发',()=>beginChallenge20(true,-1),'从跑道东侧往西跑')
  if(k.field)p14('完成 '+k.field+' 轮　·　最快 '+k.fastest.toFixed(1)+' 秒')
 }else{
  p14('依次走进五个亮起的圆环，朝同一个篮筐投中五球。脚踩圈内时可按 R 召回篮球并自动面筐，按住 J，蓄力到绿色区再松开。')
  const hot=hoop()
  for(let [j,q] of goals.entries()){
   const n=(q.z<A5.z?'北场':'南场')+' · '+(q.x<A5.x?'西篮筐':'东篮筐')
   button(n,()=>beginChallenge20(false,j),q===hot?'当前面向':'',q===hot?'primary':'')
  }
  if(k.court)p14('完成 '+k.court+' 轮　·　最少出手 '+k.fewest+' 次')
 }
 button('返回球场',sportsPanel)
}
function beginChallenge20(foot,direction){
 const sites=[],q=foot?null:goals[direction]
 if(foot){
  const z=[1.552,-2.423,2.923,-2.587,2.312,-.991]
  for(let j=0;j<6;j++)sites.push(vec((-25+12.1*j)*direction,soccerFloor,7+z[j]*direction))
 }else{
  const s=Math.sign(q.x-A5.x)
  for(let [dx,dz] of [[2.082,4.475],[4.581,2.661],[5.402,0],[5.203,-3.09],[2.142,-5.108]])sites.push(vec(q.x-s*dx,BASKET+.003,q.z+dz*s))
 }
 warp5(foot?68:69)
 sportStart(foot?'foot':'basket')
 const r=practice20={foot,sites,goal:q,direction,step:0,time:0,active:false,done:false,attempt:0,valid:false,finish:0,station:false}
 const h=by('sport')
 h.classList.add('inPractice20')
 const score=r.scale=node('div',null,h,'score20')
 for(let j=0;j<sites.length+(foot?1:0);j++)node('i',null,score)
 marksPractice20(r)
 resetStation20()
 if(foot)notify('开始走动时计时　·　依次穿过橙色标志门')
 else notify('脚站在圆环里　·　每投中一球换一个位置')
}
function practiceAim20(r){
 const j=r.step
 if(!r.foot)return r.goal
 return j<6?r.sites[j]:vec(r.direction*48,soccerFloor+.116,7)
}
function resetStation20(){
 const r=practice20
 if(!r||r.done)return
 close();releaseInput()
 let s=r.sites[r.step]
 if(r.foot){
  s=r.step>0?r.sites[r.step-1]:vec(-34*r.direction,soccerFloor,7)
  p.set(s.x,soccerFloor-.004,s.z)
 }else p.set(s.x,BASKET,s.z)
 const h=height4(p.x,p.z)
 if(Number.isFinite(h))p.y=h
 feet4.floor=p.y;resetJump4();eye5=p.y+1.6
 retrieve20(sports,true);pointPractice20(true)
 sports.motion20.yaw=A16.yaw=yaw5
 if(r.foot)r.previous=null
 camera5(0);sportTick(.001)
}
function pointPractice20(force=false){
 const r=practice20
 if(!r||r.done)return
 const target=practiceAim20(r),pos=r.sites[r.step]
 if(!r.foot&&!force&&pos&&dist(pos.x,pos.z)>1.06)return
 const d=dist(target.x,target.z)
 yaw5=Math.atan2(target.x-p.x,p.z-target.z)
 pitch5=r.foot?-.342:Math.atan2(target.y-p.y-1.6,d)
}
function settlePractice20(){
 const r=practice20
 if(!r)return
 practice20=null
 training20.group.visible=false
 r.scale.remove()
 by('sport').classList.remove('inPractice20','run20')
}
function startAttempt20(foot,goal){
 const r=practice20
 if(!r)return true
 if(r.done)return false
 const site=r.sites[r.step]
 if(foot){
  if(r.step<6){notify('先带球穿过 '+(r.step+1)+' 号标志门');return false}
  if(r.direction*p.x<32.5){notify('回到 6 号门前方再射门');return false}
 }else{
  if(!site||dist(site.x,site.z)>1.073){notify('先走到第 '+(r.step+1)+' 个圆环');return false}
  if(goal!==r.goal){notify('请对准本轮篮筐，按 R 可以面筐');return false}
  practiceData20().attempts++
 }
 r.attempt++;r.valid=true
 return true
}
function challengeScore20(foot,q){
 const r=practice20
 if(!r||r.done||r.foot!==foot||!r.valid)return
 const state=practiceData20()
 r.valid=false
 if(foot){
  if(q!==r.direction||r.step!==6)return
  state.goals++
 }else{
  if(q!==r.goal)return
  state.baskets++
 }
 r.step++
 if(foot||r.step===5){
  r.done=true
  r.best=foot?!state.fastest||r.time<state.fastest:!state.fewest||r.attempt<state.fewest
  if(foot){state.field++;if(r.best)state.fastest=Math.max(.001,r.time)}
  else{state.court++;if(r.best)state.fewest=r.attempt}
 }
}
function pointHint20(x,z){
 const a=Math.atan2(x-p.x,p.z-z)-yaw5
 const d=Math.atan2(sin(a),cos(a))
 return Math.abs(d)<.221?'↑ 前方':Math.abs(d)>2.41?'↶ 身后':d>0?'右侧 →':'← 左侧'
}
function practiceTick20(dt){
 const r=practice20
 if(!r)return
 const t=sports,b=balls14[t.kind].position
 const sc=by('sc'),hint=by('coach')
 const hit=r.step>=r.sites.length||r.done
 by('sport').classList.toggle('run20',r.foot&&!hit)
 if(!r.done){
  if(!r.active&&(t.motion20.speed>.077||r.attempt>0))r.active=true
  if(r.active)r.time+=dt
  const station=r.sites[r.step]
  if(r.foot){
   if(station&&r.previous&&t.held){
    const old=r.previous.x-station.x,now=b.x-station.x
    if(old*now<=0&&Math.abs(old-now)>.00005&&r.previous.distanceTo(b)<1.51){
     const z=r.previous.z+old/(old-now)*(b.z-r.previous.z)
     if(Math.abs(z-station.z)<1.95){
      r.step++
      fx15(586,423,.069,.028)
      notify(r.step===6?'六道门已通过　·　向前方踢球！':'通过 '+r.step+' 号门')
     }
    }
   }
   r.previous=b.clone()
   const q=practiceAim20(r)
   sc.textContent='带球绕桩　'+r.step+' / 6　·　'+r.time.toFixed(1)+' 秒'
   hint.textContent=r.step<6?(r.step+1)+' 号门　'+pointHint20(q.x,q.z)+'　'+dist(q.x,q.z).toFixed(1)+' 米':
    !t.held?'等待落点　·　R 召回':'向'+(r.direction>0?'东':'西')+'门射门 · 按住 J，松开踢球'
  }else{
   const d=dist(station.x,station.z)
   const on=d<=1.073
   sc.textContent='五点投篮　'+r.step+' / 5　·　出手 '+r.attempt+' 次'
   hint.textContent=on?!t.held?'等待落点　·　R 召回':'站稳了　·　蓄力到绿区松手':
     (r.step+1)+' 号点　'+pointHint20(station.x,station.z)+'　'+d.toFixed(1)+' 米'
   if(!r.station&&on&&t.held&&r.step>0)notify('进入 '+(r.step+1)+' 号点　·　按 R 面向篮筐')
   r.station=on
  }
 }else{
  r.finish+=dt
  sc.textContent=r.best?'个人新纪录':'本轮完成'
  hint.textContent=r.foot?r.time.toFixed(1)+' 秒 · 进球！':r.attempt+' 次出手 · 五点完成'
  if(!r.presented&&r.finish>.923){r.presented=true;endCard20(r)}
 }
 positionMarks20(r)
 for(let [i,mark] of Array.from(r.scale.children).entries())mark.className=i<r.step?'pass':i===r.step?'on':''
}
function practiceCard20(r){
 const h=node('div',null,body,'practiceCard20'),s=practiceData20()
 const cell=(title,value)=>{
  const d=node('div',null,h);node('small',title,d);node('strong',value,d)
 }
 if(r.foot){
  cell('通过标志门',Math.min(6,r.step)+' / 6')
  cell('本轮用时',r.time.toFixed(1)+' 秒')
  cell('已完成',s.field+' 轮')
  cell('个人最快',s.fastest?s.fastest.toFixed(1)+' 秒':'—')
 }else{
  cell('命中点位',r.step+' / 5')
  cell('出手次数',r.attempt+' 次')
  cell('本轮命中率',r.attempt?Math.round(r.step*100/r.attempt)+'%':'—')
  cell('最少出手',s.fewest?s.fewest+' 次':'—')
 }
}
function endCard20(r){
 if(!r||practice20!==r)return
 panel(r.foot?'带球绕桩':'五点投篮',r.best?'个人新纪录　·　已完成':'本轮完成')
 practiceCard20(r)
 main('再练一轮',()=>beginChallenge20(r.foot,r.direction))
 button('回到自由活动',()=>{settlePractice20();close();recall()})
 button('结束运动',()=>{sportStop();close()})
}

let training20=null
function fieldMarker20(j,foot){
 const g=group5(training20.group),ringMat=new T.MeshBasicMaterial({color:0xffd46b,transparent:true,opacity:.734,depthWrite:false,side:T.DoubleSide})
 const ring=new T.Mesh(new T.RingBufferGeometry(foot?.572:.968,foot?.682:1.073,48),ringMat)
 ring.rotation.x=-pi/2;ring.position.y=.025;g.add(ring)
 const disk=painted(256,256,(a,w,h)=>{
  a.beginPath();a.fillStyle='#144936';a.arc(128,128,123,0,tau);a.fill();a.strokeStyle='#fef9d2';a.lineWidth=9;a.stroke()
  ink5(a,String(j+1).padStart(2,'0'),128,138,117,'#fff2cf',190,'serif',700)
 },true)
 const flag=group5(g,0,foot?.904:.78,0)
 face5(flag,0,0,0,foot?.684:.443,foot?.684:.443,disk)
 const halo=group5(g,0,.036,0)
 const plane=face5(halo,0,0,0,foot?.599:.743,foot?.599:.743,disk,0,-pi/2)
 if(foot){
  const poles=prefab5('绕桩栅门20',o=>{
   for(let s of [-1,1]){
    const z=s*2.095
    box(0,.025,z,.411,.045,.442,0x553f38)
    box(0,.057,z,.374,.05,.404,0xe26726)
    cyl(0,.327,z,.053,.181,.509,0xf0792f,14)
    cyl(0,.224,z,.136,.159,.081,0xfff3d7,14)
    cyl(0,.393,z,.092,.111,.068,0xfff3d7,14)
    cyl(0,.584,z,.054,.057,.022,0xb54616,14)
    cyl(0,.879,z,.015,.015,.629,0xfcf8d5,9)
    box(.003,1.081,z+s*.173,.013,.221,.336,0xe45033)
   }
   for(let k=-6;k<=6;k++)box(0,.019,k*.286,.088,.011,.153,0xffebba)
  })
  g.add(poles)
 }
 const focus=group5(g)
 batch5(focus,()=>{
  for(let i=0;i<12;i++){
   const a=tau*(i+.5)/12
   box(cos(a)*1.206,.017,sin(a)*1.206,.151,.022,.044,0xffe3a0,-a)
  }
 })
 return {g,ringMat,ring,flag,focus,halo,plane}
}
function marksPractice20(run){
 if(!training20)training20={group:group5(scene),ball:[],foot:[]}
 const tr=training20
 tr.group.visible=true
 const markers=run.foot?tr.foot:tr.ball
 for(let old of [...tr.foot,...tr.ball])old.g.visible=false
 while(markers.length<run.sites.length)markers.push(fieldMarker20(markers.length,run.foot))
 for(let [j,s] of run.sites.entries()){
  const group=markers[j].g
  group.visible=true;group.position.copy(s)
 }
 sync13(tr.group);run.markers=markers
}
function positionMarks20(run){
 for(let j=0;j<run.sites.length;j++){
  const pin=run.markers[j],here=j===run.step,later=j>run.step
  const d=dist(pin.g.position.x,pin.g.position.z),v=.58+.087*sin(clock*4)
  pin.halo.rotation.y=Math.atan2(p.x-pin.g.position.x,p.z-pin.g.position.z)
  pin.ringMat.color.set(here?0xffc656:later?0xe5f9f5:0x2e9660)
  pin.ringMat.opacity=here?.841:later?.53:.34
  pin.focus.visible=here
  pin.flag.visible=here&&d>2.15
  pin.plane.visible=here||later
  if(pin.flag.visible){
   pin.flag.rotation.y=pin.halo.rotation.y
   pin.flag.position.y=(run.foot?.736:.279)+v
   pin.flag.scale.setScalar(clamp(d*.097,.787,1.953))
  }
  sync13(pin.g)
 }
}

// Match the forearm to the wrist first. A second deformation bends the palm
// about that joint. The watch and the sleeve stay fixed to the forearm.
function reachPage20(g,i,book,reading,turn){
 const side=i*2-1,scale=1+.705*(g.scale.y-1)
 const width=reading?.178:.1045
 const hinge=reading?deskStage20.pages[i].hinge:null
 const F=book.quaternion.clone()
 if(hinge)F.multiply(hinge.quaternion)
 const moving=turn>0?deskStage20.turn.edge20:null
 const lift=turn<0?sin(pi*ease16((-turn-.538)/.462)):0
 const grab=moving?1-ease16((turn-.453)/.464):0
 const tilt=.322+lift*.06,across=.369-.032*grab
 const d=vec(side*cos(across)*cos(tilt),-sin(tilt),sin(across)*cos(tilt))
 const x=vec(sin(across),0,-side*cos(across))
 const z=vec().crossVectors(x,d)
 const normal=vec(-side*.193,.059,.994).applyQuaternion(F)
 const wrist=vec(side*(width+.0684*scale+.039*lift),-.087-.013*lift,.0063*scale-(reading?.005:.0019)+.006*lift)
 const aim=wrist.applyQuaternion(F)
 if(grab){
  const angle=Math.min(.843,moving.angle)
  const y=sin(pi*turn)
  const lift=vec(moving.x+side*.067*scale*cos(angle),moving.y-.043+.021*y,moving.z+.067*scale*sin(angle)+.004)
  aim.lerp(lift.applyQuaternion(book.quaternion),grab)
  const q=book.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(vec(0,1,0),-side*angle))
  F.slerp(q,grab);normal.lerp(vec(-side*.202,.059,.973).applyQuaternion(q),grab)
 }
 aim.add(book.position)
 const palm=new T.Matrix4().makeBasis(x,d,z)
 const q=F.multiply(new T.Quaternion().setFromRotationMatrix(palm))
 const j=g.rig16.joints[i]
 j.page20={q,scale,aim}
 deskReach20(g,i,aim,vec(side*.283,.847,-.086),.864,1,normal,.266)
}
function wristBlend20(g,i){
 const {arm,elbow,page20:info}=g.rig16.joints[i]
 const hand=g.rig16.data.limbs[i]
 if(!info||elbow.geometry!==hand.forearm)return
 const {scale,aim,q}=info
 const orient=arm.quaternion.clone().multiply(elbow.quaternion).inverse()
 const offset=elbow.position.clone().applyQuaternion(arm.quaternion).add(arm.position)
 const goal=aim.clone().divide(g.scale).sub(offset).applyQuaternion(orient)
 const y0=.266
 const drift=goal.distanceTo(vec(0,-y0,0))
 const take=(info.take??1)*(1-ease16((drift-.022)/.186))
 if(take<.001)return
 goal.lerp(vec(0,-y0,0),clamp(1-.021/drift,0,1))
 const M=new T.Matrix4().makeRotationFromQuaternion(orient)
 M.multiply(new T.Matrix4().makeScale(scale/g.scale.x,scale/g.scale.y,scale/g.scale.z))
 M.multiply(new T.Matrix4().makeRotationFromQuaternion(q))
 const N=new T.Matrix3().getNormalMatrix(M)
 const pos=hand.forearm.attributes.position,nor=hand.forearm.attributes.normal
 const V=pos.array,D=nor.array,P=vec(),p=vec(),start=hand.firstHand*3
 for(let k=start;k<V.length;k+=3){
  P.fromArray(V,k)
  const influence=take*ease16((-P.y-.253)/.047)
  p.copy(P);p.y+=y0;p.applyMatrix4(M).add(goal)
  P.lerp(p,influence).toArray(V,k)
  P.fromArray(D,k);p.copy(P).applyMatrix3(N)
  P.lerp(p,influence).normalize().toArray(D,k)
 }
 for(const attr of [pos,nor]){attr.updateRange.offset=start;attr.updateRange.count=V.length-start;attr.needsUpdate=true}
 hand.shaped20=true
}


// Two separately printed surfaces, indexed from the spine on either side.
// The reverse side is printed upright, never seen through a mirrored UV.
function leafPair20(root){
 const g=group5(root),col=26,row=14
 g.front20=[];g.col=col;g.row=row
 for(let i=0;i<2;i++){
  const geom=new T.PlaneBufferGeometry(.178,.244,col,row)
  geom.addAttribute('color',new T.BufferAttribute(new Float32Array((col+1)*(row+1)*3),3))
  const mat=painted(640,877,()=>{})
  mat.vertexColors=T.VertexColors;mat.side=T.FrontSide
  const sheet=new T.Mesh(geom,mat)
  sheet.frustumCulled=false
  sheet.name=i?'翻动 · 下一页':'翻动 · 上一页'
  markPaper20(sheet);g.front20.push(sheet);g.add(sheet)
 }
 g.visible=false
 return g
}
function printLeaf20(stage,t){
 const {subject:s,index,prevSheet,flip}=t
 const from=flip===1?1:0,to=1-from
 const unit=j=>({name:s,index:j,entry:course20[s][j]})
 const print=(mat,i,n)=>{
  makeLivePage20(mat.map.image.getContext('2d'),unit(i),n)
  mat.map.needsUpdate=true
 }
 for(let [i,wing] of stage.pages.entries()){
  print(wing.sheet,flip&&i===to?prevSheet:index,i)
  wing.back.material=materialBook20(s);markPaper20(wing.back)
 }
 if(!flip)return
 print(stage.turn.front20[0].material,prevSheet,from)
 print(stage.turn.front20[1].material,index,to)
 t.targetPage=to
}
function shapeLeaf20(stage,t,k){
 const {pages,turn}=stage,{col,row,front20}=turn
 const wing=t.flip>0?1:0
 if(k>=1||!t.flip){
  if(t.targetPage!=null){
   const mat=pages[t.targetPage].sheet
   mat.map.image.getContext('2d').drawImage(front20[1].material.map.image,0,0)
   mat.map.needsUpdate=true
   t.targetPage=null
  }
  turn.visible=false;turn.edge20=null
  return
 }
 turn.visible=true
 const d=t.flip,open=ease16(k)
 const a0=Math.abs(pages[wing].hinge.rotation.y),a1=Math.abs(pages[1-wing].hinge.rotation.y)
 const tilt=a0+.006+(pi-a0-a1-.012)*open
 const swell=sin(pi*open)
 for(let i=0;i<2;i++){
  const geo=front20[i].geometry.attributes,xyz=geo.position,C=geo.color
  for(let y=0;y<=row;y++){
   const v=y/row
   for(let x=0;x<=col;x++){
    const u=x/col,n=y*(col+1)+(i===wing?col-x:x),l=u*.178
    const curl=tilt+(.213*(v-.322)+.222*(1-u))*swell
    const k=.0095*u*u*v*v*swell
    const X=d*l*cos(curl),Y=.244*(.5-v)+k
    const Z=.0018+l*sin(curl)+.013*sin(pi*u)*swell
    const shade=1-swell*(.037+.088*(i?1-u:u)+.041*sin(pi*u))
    xyz.setXYZ(n,X,Y,Z)
    C.setXYZ(n,shade,shade,shade-.008*swell)
    if(i===0&&x===col&&y===9)turn.edge20={x:X,y:Y,z:Z,angle:curl}
   }
  }
  xyz.needsUpdate=C.needsUpdate=true
 }
}


const pupil20={value:new T.Vector4(1,.00844,0,0)}
function eyelid20(r,dt,t,tired,down,state){
 const period=t+.167*sin(t*1.452)+.249*sin(t*.569)
 // Fast closure, slow release and one short double blink in a longer cycle.
 const cycle=((period%17.761)+17.761)%17.761
 let flick=0
 for(let when of [.19,3.809,8.715,9.101,13.898]){
  const f=cycle-when
  if(f>=0&&f<.249)flick=Math.max(flick,ease16(f/.078)*(1-ease16((f-.098)/.151)))
 }
 const fine=down?.901:state==='跑步'?.941:r.look20.smile===1?.97:.994
 const width=r.look20.gender?.0181:.0178,h=r.look20.gender?.00844:.00732
 const target=tired?.002:fine*(1-flick)
 const prev=r.aperture20??1,lid=prev+(target-prev)*(1-Math.exp(-Math.max(.001,dt)*(tired?12:113)))
 r.aperture20=lid
 r.iris.visible=lid>.085
 pupil20.value.set(lid,h,r.iris.position.x,r.iris.position.y)
 const p=r.eyes.geometry.attributes.position
 if(Math.abs(lid-(r.lastAperture20??2))<.00072)return
 r.lastAperture20=lid
 const xyz=r.lidRest20??=p.array.slice(),C=r.eyes.geometry.attributes.color
 for(let j=0;j<p.count;j++){
  const x=xyz[3*j],y=xyz[3*j+1]
  const t=clamp((Math.abs(x)-.04)/width,-1,1),base=-.0008+.0013*t,u=Math.pow(1-t*t,.72)
  // Keep the thickness of the lash stroke as the two arcs meet.
  const half=h*u,stroke=C.getX(j)<.85
  let delta=y-base
  if(!stroke)delta=clamp(delta,-half,half)
  else if(delta>0)delta=half
  else delta=-half
  p.setY(j,y-(delta+.00235*u+.00037)*(1-lid))
 }
 p.needsUpdate=true
}


// Smooth one-sided contact, with a short exponential release after a turn.
// The fixed end of each chain is the hair tie. The tips follow the motion
// with a small delay and ride over the collar, the bag and its handle.
function softStop20(v,k=.021){
 return v<-k?0:v>k?v:(v+k)*(v+k)/(4*k)
}
function buildSilk20(tail,j){
 const attr=tail.geometry.attributes.position,P=attr.array.slice(),n=P.length
 const cols=j===3?0:j===6?2:1,bands=12,groups=cols*(bands+1)
 const t=new Uint8Array(n/3),w=new Float32Array(n/3),links=[]
 const D=j===2?.389:j===6?.331:.377
 for(let i=0;i<groups;i++)links.push({point:vec(),mass:0,z:0,x:0,y:0})
 for(let k=0;cols&&k<n;k+=3){
  const h=clamp(-P[k+1]/D*bands,0,bands-.0002)
  const i=(h|0)+(cols===2&&P[k]>0?bands+1:0)
  const r=h-(h|0)
  t[k/3]=i;w[k/3]=r
  for(let a=0;a<=1;a++){
   const f=a?r:1-r,g=links[i+a]
   g.mass+=f;g.point.x+=P[k]*f;g.point.y+=P[k+1]*f;g.point.z+=P[k+2]*f
  }
 }
 for(let i=0;i<links.length;i++){
  const q=links[i]
  if(q.mass>0)q.point.divideScalar(q.mass)
  else q.point.copy(links[i-1].point)
 }
 if(tail.geometry.boundingSphere)tail.geometry.boundingSphere.radius+=.22
 return {attr,P,t,w,bands,links,cols}
}
function hairContact20(g,dt,lay=0){
 const r=g.rig16,o=r.tail
 if(!o)return
 const j=r.look20.hair,a=r.silk20??=buildSilk20(o,j)
 const {attr,P,t,w,links,bands}=a,V=attr.array
 // Work in bag-local space. Changes of height, width or shoulder pitch then
 // have no effect on the contact surface.
 r.head.updateMatrix();o.updateMatrix();r.pack.updateMatrix()
 const mx=new T.Matrix4().getInverse(r.pack.matrix).multiply(r.head.matrix).multiply(o.matrix)
 const inv=new T.Matrix4().getInverse(mx).elements,M=mx.elements
 const gain=1-Math.exp(-dt*6.18)
 a.bag=r.pack.visible?1:(a.bag||0)*(1-gain)
 const bag=a.bag,up=1-ease16((lay-.11)/.501)
 if(j!==3){
  for(let i=0;i<links.length;i++){
   const q=links[i],b=(i%(bands+1))/bands
   const p=q.point.clone().applyMatrix4(mx),h=p.y+.923,x=Math.abs(p.x)
   const n=ease16((1.548-h)/.108)
   const strut=j===6?.053:.042
   const shoulder=.045+.062*n
   const beyond=Math.max(0,1-.814*ease16((x-.176)/.048))
   const rim=.119+.089*ease16((1.661-h)/.223)+.073*ease16((1.531-h)/.233)
   const cloth=shoulder+strut
   const arched=cloth+bag*softStop20(rim+strut-cloth,.051)*beyond
   const twin=j===6
   const depth=twin?.079+.066*n:arched
   const push=softStop20(depth-p.z,.043)*ease16(b/(twin?.435:.528))*up
   const move=twin?ease16(b/.421)*up*softStop20(.129+.061*bag+.046*ease16((1.51-h)/.182)-x,.039):0
   q.z=push>q.z?push:q.z+(push-q.z)*gain
   q.x=move>q.x?move:q.x+(move-q.x)*gain
  }
  // Spread a local displacement up and down the lock. The tip can never
  // take all the correction or it will kink at the top of the rucksack.
  for(let start=0;start<links.length;start+=bands+1)for(let key of ['x','z']){
   const reach=j===6?.017:.0159
   for(let b=bands-1;b>0;b--){
    const q=links[start+b]
    q[key]=Math.max(q[key],links[start+b+1][key]-reach)
   }
   for(let b=1;b<=bands;b++){
    const q=links[start+b]
    q[key]=Math.min(q[key],b*reach*1.56)
   }
   for(let k=0;k<4;k++){
    let before=links[start][key]
    for(let b=1;b<=bands;b++){
     const q=links[start+b],after=links[start+Math.min(b+1,bands)][key]
     const m=q[key];q[key]=(m*2+before+after)*.25;before=m
    }
   }
  }
  for(let i=0;i<links.length;i++){
   const q=links[i]
   q.y=.119*(q.x+q.z)+.302*(q.z*q.z+q.x*q.x)
  }
 }
 const elbow=1.428+.019*bag
 for(let k=0,i=0;k<P.length;k+=3,i++){
  let dx=0,dy=0,dz=0
  const X=P[k],Y=P[k+1],Z=P[k+2]
  const h=M[1]*X+M[5]*Y+M[9]*Z+M[13]+.923
  if(j===3){
   if(h>1.521){V[k]=X;V[k+1]=Y;V[k+2]=Z;continue}
   const x=Math.abs(M[0]*X+M[4]*Y+M[8]*Z+M[12])
   const z=M[2]*X+M[6]*Y+M[10]*Z+M[14]
   const s=ease16((.137-Math.abs(z))/.025)
   const handle=bag*ease16((.101-x)/.038)
   const crown=elbow-.086*(1-s)-.043*Math.abs(z)+.062*(h-1.43)
   dy=up*(softStop20(crown-h,.038)+.005*s)
   dz=-softStop20(z-.151,.017)*handle*ease16((1.493-h)/.063)
  }else{
   const ix=t[i],u=w[i],A=links[ix],B=links[ix+1]
   dy=A.y+(B.y-A.y)*u;dz=A.z+(B.z-A.z)*u
   if(j===6)dx=Math.sign(X)*(A.x+(B.x-A.x)*u)
   if(h<1.477){
    const x=Math.abs(M[0]*X+M[4]*Y+M[8]*Z+M[12])
    const z=M[2]*X+M[6]*Y+M[10]*Z+M[14]
    if(j===6){
     const along=(X>0?1:-1)
     dx=along*(A.x+(B.x-A.x)*u+softStop20(.192-(x+A.x+(B.x-A.x)*u),.021)*bag*up*ease16((1.481-h)/.043))
    }
    const min=.083+.015*bag+bag*(.081+.103*ease16((1.435-h)/.098))*(1-ease16((x+Math.abs(dx)-.166)/.025))
    dz+=softStop20(min-z-dz,.024)*ease16((1.477-h)/.039)*up
   }
  }
  V[k]=X+inv[0]*dx+inv[4]*dy+inv[8]*dz
  V[k+1]=Y+inv[1]*dx+inv[5]*dy+inv[9]*dz
  V[k+2]=Z+inv[2]*dx+inv[6]*dy+inv[10]*dz
 }
 const bed=A16.bed20
 if(lay>.1&&bed?.lie){
  // Follow the mattress through both the climb and the reverse movement.
  g.updateMatrix();r.body.updateMatrix()
  const x=g.matrix.clone().multiply(r.body.matrix).multiply(r.head.matrix).multiply(o.matrix)
  const A=x.elements,B=new T.Matrix4().getInverse(x).elements
  const contact=ease16((lay-.1)/.63),ceiling=bed.mat+.005
  for(let k=0;k<V.length;k+=3){
   const y=A[1]*V[k]+A[5]*V[k+1]+A[9]*V[k+2]+A[13]
   if(y>ceiling+.023)continue
   const d=softStop20(ceiling-y,.022)*contact
   V[k]+=B[4]*d+(j===6?Math.sign(P[k]):1)*.497*d
   V[k+1]+=B[5]*d-.119*d
   V[k+2]+=B[6]*d
  }
 }
 attr.needsUpdate=true
}


// One reusable, two-sided cotton quilt. The stitched rim rolls over instead
// of ending at a single infinitely thin edge.
function quiltMesh20(){
 const U=44,V=72,columns=U+1,N=columns*(V+1),positions=[],uv=[],index=[],perimeter=[]
 for(let y=0;y<=V;y++)for(let x=0;x<=U;x++){
  const i=y*columns+x
  uv.push(x/U,1-y/V);positions.push(x/U-.5,0,y/V-.5)
  if(y&&x)index.push(i-columns-1,i-1,i,i-columns-1,i,i-columns)
 }
 for(let i=0;i<U;i++)perimeter.push(i)
 for(let i=0;i<V;i++)perimeter.push(columns*i+U)
 for(let i=U;i>0;i--)perimeter.push(V*columns+i)
 for(let i=V;i>0;i--)perimeter.push(columns*i)
 const n=perimeter.length
 for(let j=0;j<3;j++){
  for(let i=0;i<n;i++){
   const id=perimeter[i],next=(i+1)%n
   const a=j?N+(j-1)*n+i:id,b=j?N+(j-1)*n+next:perimeter[next]
   const c=N+j*n+i,d=N+j*n+next
   positions.push(positions[3*id],0,positions[3*id+2])
   uv.push(uv[2*id],uv[2*id+1])
   index.push(a,b,c,c,b,d)
  }
 }
 const g=new T.BufferGeometry()
 g.addAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.addAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index)
 const mat=painted(768,1344,(a,W,H)=>{
  let state=37
  const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  a.fillStyle='#7d8964';a.fillRect(0,0,W,H)
  // The cotton stitching follows the fill channels and two perimeter hems.
  a.strokeStyle='#44552d4d';a.lineWidth=2.8
  for(let s of [-1,1])for(let n=-9;n<=9;n++){
   const y=n*213
   for(let k=0;k<2;k++){
    a.beginPath();a.setLineDash([6,3]);a.moveTo(0,y+k*2)
    a.lineTo(W,y+W*.86*s+k*2);a.lineWidth=k?.92:1.53
    a.strokeStyle=k?'#e3e3c36b':'#4258377e';a.stroke()
   }
  }
  a.setLineDash([])
  const top=H*.152
  const hem=a.createLinearGradient(0,top-14,0,top+19)
  hem.addColorStop(0,'#4a583100');hem.addColorStop(.486,'#3b451ab0');hem.addColorStop(1,'#36452100')
  a.fillStyle=hem;a.fillRect(0,top-14,W,33)
  a.fillStyle='#eee9da';a.fillRect(0,0,W,top)
  for(let y of [19,top-16,top-12,H-14]){
   a.lineWidth=1.43;a.setLineDash([5,2])
   a.strokeStyle=y>top?'#414d32':'#a69d88'
   a.beginPath();a.moveTo(0,y);a.lineTo(W,y);a.stroke()
  }
  a.lineWidth=2;a.strokeStyle='#72684778';a.strokeRect(12,3,W-24,H-12)
  for(let i=0;i<43000;i++){
   a.fillStyle=rand()>.5?'#fff9df24':'#251b091b'
   const dir=rand()>.533
   a.fillRect(rand()*W,rand()*H,dir?3:1,dir?1:3)
  }
 })
 const o=new T.Mesh(g,new T.MeshLambertMaterial({map:mat.map,side:T.DoubleSide,emissive:0x454543,emissiveMap:mat.map}))
 mat.dispose()
 o.name='寝室 · 棉被与白翻边'
 o.frustumCulled=false;o.receiveShadow=false
 o.fill20={U,V,N,perimeter,src:new Float32Array(N),smooth:new Float32Array(N),tmp:new Float32Array(N)}
 scene.add(o)
 return o
}

// Rasterize the resting torso, arms and feet into a reusable height grid.
// Propagating slope bounds first keeps the cloth from spanning empty corners.
function bedShape20(g,q){
 const {U,V,N,src,smooth,tmp}=q.fill20,W=U+1
 src.fill(.011)
 g.updateMatrixWorld(true)
 const r=g.rig16,pt=vec(),inv=new T.Matrix4().getInverse(q.matrixWorld)
 for(const part of [r.body,...r.joints.flatMap(j=>[j.arm,j.elbow,j.leg,j.calf,j.foot])]){
  const mx=inv.clone().multiply(part.matrixWorld)
  const p=part.geometry.attributes.position
  for(let k=0;k<p.count;k+=1){
   pt.fromBufferAttribute(p,k).applyMatrix4(mx)
   if(pt.y<.005||pt.y>.435||Math.abs(pt.x)>.501||Math.abs(pt.z)>.524)continue
   const h=pt.y+.032,x=clamp(Math.floor((pt.x+.5)*U),0,U-1),z=clamp(Math.floor((pt.z+.5)*V),0,V-1)
   for(let i of [x+z*W,x+1+z*W,x+(z+1)*W,x+1+(z+1)*W])src[i]=Math.max(src[i],h)
  }
 }
 smooth.set(src)
 // Two forward and backward passes approximate the steepest allowed fold.
 for(let i=0;i<N;i++){
  if(i%W)smooth[i]=Math.max(smooth[i],smooth[i-1]-.031)
  if(i>=W)smooth[i]=Math.max(smooth[i],smooth[i-W]-.026)
 }
 for(let i=N-1;i>=0;i--){
  if(i%W<U)smooth[i]=Math.max(smooth[i],smooth[i+1]-.031)
  if(i+W<N)smooth[i]=Math.max(smooth[i],smooth[i+W]-.026)
 }
 for(let n=0;n<16;n++){
  for(let i=0;i<N;i++){
   const L=i%W?i-1:i,R=i%W<U?i+1:i
   tmp[i]=.5*smooth[i]+.25*(smooth[L]+smooth[R])
  }
  for(let i=0;i<N;i++){
   const F=i>=W?i-W:i,B=i<N-W?i+W:i
   smooth[i]=Math.max(src[i]-.001,.5*tmp[i]+.25*(tmp[F]+tmp[B]))
  }
 }
}
function fillQuilt20(a,g,f){
 if(!f?.mask||!a.cover?.visible)return
 const q=a.cover,t=bedInfo(f.s.m,f.s.n),m=f.s.m
 const {U,V,N,smooth,perimeter}=q.fill20
 const len=f.slot.L*.5-.031+.427*(1-Math.min(1,g.scale.y))+.515*g.scale.y
 const u=ease16((f.lie-.327)/.635)
 const drape=.331+(len-.331)*u
 const [x,z]=world(m,t.x,t.z-f.slot.L*.5+.057+drape*.5)
 q.position.set(x,f.mat+.006+.012*(1-u),z)
 q.scale.set(f.slot.W*.953,1+.0062*u*sin(clock*2.521),drape)
 sync13(q)
 const ID=f.s.id
 const awake=f.lie<.531
 if(a.drapeKey20===u&&ID===q.fill20.key&&(awake||q.fill20.steady===3))return
 if(awake||ID!==q.fill20.key)q.fill20.steady=0
 if(!awake){bedShape20(g,q);q.fill20.steady=(q.fill20.steady||0)+1}
 const b=q.geometry.attributes.position
 for(let i=0;i<N;i++){
  const X=i%(U+1)/U*2-1,Z=Math.floor(i/(U+1))/V
  const hem=1-ease16((Z-.128)/.034)
  const edge=ease16((Math.abs(X)-.645)/.316)
  const tuft=sin(X*5.6+Z*3.3)*sin(X*8.1-Z*21.1)
  const ripple=.0072*sin(X*11+8*Z)+.0041*sin(X*14-32*Z)+.0041*cos(24*X+Z*6)+.0045*tuft
  const tip=ease16((Z-.798)/.19)
  const dummy=.244+.04*cos(Z*4.46)+.048*sin(8*Z)
  const start=.014+dummy*(1-.95*edge)*(1-.455*tip)
  const end=awake?start:smooth[i]
  const thickness=start+(end-start)*ease16((f.lie-.531)/.218)
  const edgeLine=.0073*Math.exp(-Math.pow((Z-.141)/.018,2))
  const full=Math.max(.012,awake?0:q.fill20.src[i]-.009,thickness+ripple+hem*.005+edgeLine)
  const fold=(.194+.008*sin(X*10))*(1-ease16((Math.abs(X)-.716)/.28))*(1-ease16((Z-.787)/.21))*(.068+.932*ease16(Z/.155))
  const mid=.0027*sin(7*X+1.92)*hem
  b.setXYZ(i,X*.5+.007*sin(17*Z+.56*X)*edge*u,.007*(1-u)+fold*(1-u)+full*u,Z-.5+mid)
 }
 const n=perimeter.length
 for(let j=0;j<3;j++)for(let i=0;i<n;i++){
  const p=perimeter[i],k=N+j*n+i
  const X=b.getX(p),Y=b.getY(p),Z=b.getZ(p)
  const r=[.0047,.0053,.0001][j]
  const depth=[.004,.013,.024][j]
  b.setXYZ(k,X*(1+2*r),Math.max(-.004,Y-depth),Z*(1+2*r*.67))
 }
 b.needsUpdate=true;q.geometry.computeVertexNormals()
 q.fill20.key=ID;a.drapeKey20=u
}


// Interior trim is separate from the baked shell. Each moving sash keeps its
// width. The outer sash and transom remain stationary throughout a slide.
function classHardware20(m){
 const f=m.frame13,warm=0xf0ecdf,edge=0xc3c6c3,silver=0xb0b9be
 const x=m.u+.831
 const plate=group5(f,x,1.325,.127)
 plate.name='灯光 · 门旁开关'
 const shell=prefab5('教室 · 白瓷面板20',()=>{
  box(0,0,-.016,.126,.138,.024,0xaca191)
  box(0,0,-.004,.12,.132,.025,warm)
  box(0,.001,.009,.088,.093,.007,0x74746b)
  for(let s of [-1,1]){
   box(.05*s,0,.009,.007,.009,.002,0xb9b6ad)
   box(.05*s,0,.011,.005,.001,.001,0x8d877d)
  }
 })
 plate.add(shell)
 const rocker=prefab5('教室 · 照明翘板20',()=>{
  box(0,0,0,.082,.087,.015,0xfdfbf2)
  box(0,.021,.009,.038,.006,.002,0x506865)
  box(0,-.03,.009,.052,.002,.002,0xc5c9c2)
 })
 fix5(plate,rocker,0,.001,.016)
 const led=part16(rocker,0,.021,.0107,.033,.0035,.0017,0xc8f7c4)
 const cordX=-.243
 const cord=group5(f,cordX,2.833,m.d-.437)
 cord.name='窗帘 · 拉绳'
 const c=prefab5('窗帘 · 控制盒20',()=>{
  box(0,.026,.046,.136,.127,.082,0xe5dec9)
  box(0,.009,0,.111,.086,.036,0xf2efe6)
  box(0,-.032,-.002,.082,.01,.022,0x978570)
  box(0,.014,.109,.024,.093,.089,0xb0b4b1)
 })
 cord.add(c)
 const knot=prefab5('窗帘 · 竹节拉坠20',()=>{
  cyl(0,.073,0,.01,.013,.032,0x8e6d48,13)
  cyl(0,.044,0,.013,.019,.029,0xd9ac6b,13)
  cyl(0,.008,0,.019,.016,.043,0xb27b43,13)
  cyl(0,-.015,0,.016,.019,.014,0xaa7239,13)
  cyl(0,-.04,0,.019,.015,.039,0xc89557,13)
  cyl(0,-.065,0,.015,.011,.011,0x876442,13)
  for(let j=0;j<3;j++)cyl(0,.031+j*.006,0,.02,.02,.002,0x976137,11)
 })
 const strings=prefab5('窗帘 · 并绳20',()=>{
  for(const i of [-1,1]){
   rod5(.021*i,0,0,.011*i,-.82,0,.0039,0xe8dbb5,7)
   rod5(.011*i,-.82,0,.002*i,-1,0,.0038,0xd4bd90,7)
  }
 })
 cord.add(strings);cord.add(knot)
 m.hardware20={plate,rocker,led,x,cordX,cord,knot,strings}
 if(!cache.on20){
  cache.on20=new T.MeshBasicMaterial({color:0xffcc72})
  cache.off20=new T.MeshBasicMaterial({color:0x95d943})
 }
 for(let t of m.panes19){
  const w=Math.min(.638,t.w*.36),s=t.side,b=group5(f,t.x+s*t.w*.5,0,m.d-.221)
  t.hinge211=b;t.span211=w
  // Fixed upper light and outer half of the window.
  face5(f,t.x,2.542,m.d-.087,t.w-.049,.472,t.o.material,pi)
  t.o.scale.set(t.w-w,1.346,1);t.o.position.y=1.577
  t.o.position.x=t.x-s*w*.5;sync13(t.o)
  const grille=prefab5('纱窗横栏211.'+w+'.'+s,()=>{
   for(const j of [0,1]){
    box(-s*j*w,1.576,.117,.044,1.36,.046,0xebe7db)
    for(let y of [1.072,2.081])cyl(0,y,.003,.018,.018,.125,0xafbab6,9)
   }
   for(let j=1;j<=7;j++)box(-s*w*.5,.905+1.35*j/8,.134,w,.014,.023,0x344b4a)
  })
  fix5(f,grille,b.position.x,0,b.position.z)
  const o=t.sash20=group5(b)
  face5(o,0,1.579,.051,w-.042,1.338,t.o.material,pi)
  o.name=s>0?'后窗内开扇':'前窗内开扇'
  const edgeX=t.railX20=-s*(w*.5-.064)
  const frame=prefab5('内开深绿铝框211.'+w+'.'+s,()=>{
   for(let side of [-1,1]){
    const u=(w*.5-.017)*side
    box(u,1.575,.019,.043,1.367,.026,0x26413d)
    box(u,1.575,.005,.036,1.364,.024,0x163932)
    box(u-side*.024,1.579,.031,.007,1.341,.011,0x535e60)
   }
   for(let y of [.919,2.239]){
    box(0,y,.012,w,.045,.039,0x163932)
    box(0,y-.019,.006,w,.006,.032,0xbabbba)
   }
   for(let y of [1.26,1.434]){
    box(edgeX,y,-.029,.029,.034,.072,silver)
    box(edgeX,y+.015,-.031,.03,.003,.069,0xe6ebef)
   }
   box(edgeX,1.349,-.007,.046,.281,.016,0xa8b3b9)
   box(edgeX,1.349,-.015,.032,.257,.014,0x8f9799)
   for(let y of [1.232,1.466])box(edgeX,y,-.023,.009,.009,.006,0xe3e4da)
   cyl(edgeX,1.347,-.059,.013,.013,.189,0xbec7c6,12)
   cyl(edgeX,1.347,-.059,.0136,.0136,.128,0x536e70,12)
  })
  o.add(frame)
  t.handle.scale.set(.033,1.348,.033)
  t.handle.position.set(edgeX,1.579,.019)
  o.add(t.handle)
  shiftSash20(m,t,m.effects13.vent?1:0)
 }
 syncFittings20(m,0,0)
 sync13(f)
}
function shiftSash20(m,t,v){
 if(!t.sash20)return
 t.shift20=v
 t.sash20.position.set(-t.side*t.span211*.5,0,0)
 t.hinge211.rotation.y=-t.side*1.39626*v
 sync13(t.hinge211)
 sync13(t.sash20);sync13(t.o)
}
function syncFittings20(m,pull=0,press=0){
 const f=m.hardware20
 if(!f)return
 f.rocker.rotation.x=(m.effects13.lamp?-.11:.11)*(1-.39*press)
 f.led.material=m.effects13.lamp?cache.on20:cache.off20
 const length=1.402+pull*.266
 f.strings.scale.y=length-.062
 f.knot.position.y=-length
 sync13(f.rocker);sync13(f.cord)
}


// Click a fixture to walk to it. The classroom panel can also operate it
// directly from a seat. Commit only after a hand reaches the physical control.
let fitUse20=null
function actionFitting20(k,v){
 return k==='drape'?v?'合上窗帘':'拉开窗帘':k==='vent'?v?'向内开窗':'关上窗户':v?'开灯':'关灯'
}
function planFitting20(m,k,v,t){
 const F=m.hardware20,wall=k==='lamp',sash=k==='vent'
 const sign=wall?1:sash?t.side*(v?1:-1):-1
 const travel=sash?sign*(t.span211-.064)*.826:0
 const x=wall?F.x:sash?t.hinge211.position.x-t.side*(t.span211-.064)*(v?1:.174):F.cordX
 const y=wall?1.325+(v?-.018:.018):sash?1.348:1.432
 const z=wall?.153:m.d-(sash?.277:.437)
 const at=(u,w)=>{const [X,Z]=world(m,u,w);return vec(X,level(m),Z)}
 const delta=wall?-.177:sash?-.423*t.side:.399
 const facing=wall?-1:1
 const hand=wall?1:sash?(sign>0?0:1):1
 // Follow the latch along the aisle, leaving clearance for the inward arc
 // and validate its whole route before bringing the player to the latch.
 for(const dist of (wall?[.541,.491,.457]:sash?[.542,.502,.464]:[.571,.551,.502,.481])){
  const pz=wall?dist:m.d-dist
  for(const add of [0,.036,-.053,.089,-.112]){
   const px=x+delta+add,start=at(px,pz),end=at(px+travel,pz)
   let valid=true
   for(let i=0;i<=(sash?52:0);i++){
    const pt=start.clone().lerp(end,i/52)
    const h=height4(pt.x,pt.z)
    if(!Number.isFinite(h)||Math.abs(h-level(m))>.149){valid=false;break}
   }
   if(!valid)continue
   const route=roomWalk20(m,px,pz)
   if(!route)continue
   const point=at(x,z);point.y+=y
   const face=pointYaw20(m,px,pz,px,pz+facing)
   const aim=pointYaw20(m,px,pz,x,z)
   const yaw=turn16(face,aim,wall?.168:sash?.117:.59)
   const focus=turn16(face,aim,wall?.614:sash?.692:.91)
   return {m,k,v,t,wall,sash,start,end,point,yaw,focus,route,hand,
    grip:0,time:0,duration:wall?.338:sash?1.332:.945,committed:false,name:actionFitting20(k,v)}
  }
 }
 return null
}
function useFitting20(m,k,t){
 const v=!m.effects13[k]
 if(fitUse20)return
 if(av20?.m===m&&av20.dim&&k!=='vent')return notify('先在投影菜单恢复教室灯光')
 if(k==='vent'&&m.effects13.drape)return notify('窗帘合着，先拉一下窗边的绳坠')
 if(seat||A16.back||here13()!==m||fly5||!feet4.ground||A16.approach){setEffect(m,k,v);return}
 if(latched20||chore20||tween19.has(m))return notify('稍等一下，当前动作还没结束')
 const plan=planFitting20(m,k,v,t)
 if(!plan){setEffect(m,k,v);return}
 releaseInput();stopChalk20()
 fitUse20=plan
 if(plan.route.length>1)notify('走到'+(plan.wall?'开关':plan.sash?'窗户':'窗帘')+'旁　·　移动可取消')
}
function fittingPanel20(m,d){
 panel('亲手操作',m.label+'　/　教室')
 const f=m.effects13
 p14('沿过道走到实物旁操作。按移动键或点一下画面，可以中途停下。')
 for(let k of ['lamp','drape'])button(actionFitting20(k,!f[k]),()=>{close();useFitting20(m,k)},k==='lamp'?'门边 · 墙上开关':'窗边 · 竹节拉坠')
 for(let t of m.panes19)button((t.side<0?'前窗':'后窗')+' · '+actionFitting20('vent',!f.vent),()=>{close();useFitting20(m,'vent',t)},f.drape?'先拉开窗帘':'两扇窗向教室内开启')
 button('返回教室',()=>classPanel(m,d))
}
function stopFitting20(silent=false){
 const a=fitUse20
 if(!a)return
 fitUse20=null
 const {m,wall,k}=a
 if(a.committed){
  apply13(m);updatePane(m)
  if(!silent)notify(wall?(a.v?'灯已开启':'灯已关闭'):k==='vent'?(a.v?'开窗通风':'窗户已关好'):(a.v?'窗帘已合上':'窗帘已拉开'))
 }
 syncFittings20(m)
 if(['推门','开灯'].includes(A16.action))A16.action=''
}
function fixtureTick20(dt){
 const a=fitUse20
 if(!a||paused5())return
 const {m,route,point,k,v,wall,sash,start,end,focus,yaw,duration}=a
 if(inside5!==m.b||seat||fly5)return stopFitting20(true)
 function turn(aim,angle,rate){
  const w=1-Math.exp(-rate*dt)
  yaw5=turn16(yaw5,aim,w);pitch5+=(angle-pitch5)*w
 }
 if(route.length){
  const to=route[0],phi=Math.atan2(to.x-p.x,p.z-to.z)
  turn(turn16(phi,focus,ease16(1-start.distanceTo(p)/.871)),-.249,8.127)
  if(goStep20(route,dt,2.06)===null)stopFitting20(true)
  return
 }
 if(!a.time)play16(wall?'开灯':'推门',duration+1.316)
 a.time+=dt
 const h=a.time,T=clamp((h-.531)/duration,0,1),f=ease16(T)
 a.grip=ease16((h-.079)/.395)*(1-ease16((T-(wall?.43:sash?.946:.568))/.266))
 if(T>=1)a.grip*=1-ease16((h-.531-duration)/.279)
 if(!a.committed&&h>=.531){
  a.committed=true;changeRoom19(m,k,v);a.motion=tween19.get(m)
  tween19.delete(m);emit('room',m.id13,{...m.effects13});store();snd15(k,point)
 }
 if(a.committed){
  if(!wall)frameRoom19(m,a.motion,T)
  if(sash){p.copy(start).lerp(end,f);feet4.floor=p.y;feet4.ground=true}
 }
 const pull=k==='drape'?ease16(T/.406)*(1-ease16((T-.517)/.483)):0
 syncFittings20(m,pull,wall?sin(T*pi):0)
 a.target=point.clone().addScaledVector(end.clone().sub(start),f)
 if(sash){
  a.target.copy(a.t.sash20.localToWorld(vec(a.t.railX20,1.349,-.059)))
 }
 a.target.y-=.266*pull
 const dy=a.target.y-p.y-1.588
 turn(focus,clamp(Math.atan2(dy,dist(point.x+p.x-start.x,point.z+p.z-start.z)),-.971,.328),10.41)
 A16.yaw=turn16(A16.yaw,yaw,1-Math.exp(-dt*14.86))
 if(h>duration+.957)stopFitting20()
}
function fittingPose20(g){
 const a=fitUse20
 if(!a?.target||!a.grip)return
 const {target,wall,hand,grip}=a
 const q=target.clone().sub(g.position).applyQuaternion(g.quaternion.clone().inverse())
 const r=g.rig16,s=2*hand-1
 const low=clamp((1.4*g.scale.y-q.y)*.71,-.061,.264)*grip
 r.body.rotation.x-=low
 r.head.rotation.x+=low*.394-grip*.126
 for(let j of r.joints){j.arm.position.z-=low*.459;j.arm.position.y-=low*.141}
 const offset=vec(.243*s,1.083*g.scale.y,-.112)
 // Put an actual grip, or the pad of the index finger, on the control.
 // Keep the four fingers on the far side of the rail. The thumb stays on
 // the near side and the watch on the forearm.
 const scale=1+.43*(g.scale.y-1)
 const angle=wall?.116*s:clamp(1.132*(s*.252-q.x),-.407,.407)
 const x=vec(cos(angle),0,-sin(angle)),y=vec(sin(angle),0,cos(angle)),z=vec(0,-1,0)
 const Q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
 const pinch=wall?vec(-s*.005,-.143,-.033):vec(-s*(a.sash?.026:.031),-.071,.001)
 const aim=q.clone().sub(pinch.applyQuaternion(Q).multiplyScalar(scale))
 const normal=x.clone().multiplyScalar(-s)
 const j=r.joints[hand]
 j.page20={q:Q,scale,aim,take:grip}
 deskReach20(g,hand,aim,offset,0,grip,normal,.266)
}


// The guest can enter between table rows, or approach either side of the long
// serving counter. Build a visibility graph once in each refectory's own axes.
function cafeFloor20(b){
 if(b.hallMap20)return b.hallMap20
 const w=b.w/2-.273,d=b.d/2
 const blocks=b.barriers.filter(v=>v[4]===0).map(v=>v.slice(0,4))
 blocks.push([-w,d-.541,-b.opening+.189,d+b.portal+.31],[b.opening-.189,d-.541,w,d+b.portal+.31])
 for(let r of staircases5)if(r.b===b)blocks.push([r.x-r.sw/2-.031,-r.start-r.depth-.225,r.x+r.sw/2+.031,-r.start+.012])
 function free(x,z){
  if(x<-w||x>w||z< -d+.346||z>d+b.portal+.279)return false
  for(const a of blocks)if(x>a[0]&&z>a[1]&&x<a[2]&&z<a[3])return false
  return true
 }
 const pt=(u,v)=>{const [x,z]=b.world(u,v);return vec(x,b.base,z)}
 function clear(a,c){
  const [x,z]=a,dx=c[0]-x,dz=c[1]-z
  for(const v of blocks){
   let lo=0,hi=1
   if(Math.abs(dx)<1.e-8){if(x<=v[0]||x>=v[2])continue}
   else {
    const q=(v[0]-x)/dx,r=(v[2]-x)/dx
    lo=Math.max(0,Math.min(q,r));hi=Math.min(1,Math.max(q,r))
    if(lo>=hi)continue
   }
   if(Math.abs(dz)<1.e-8){if(z<=v[1]||z>=v[3])continue}
   else{
    const q=(v[1]-z)/dz,r=(v[3]-z)/dz
    lo=Math.max(lo,Math.min(q,r));hi=Math.min(hi,Math.max(q,r))
   }
   if(lo<hi)return false
  }
  return true
 }
 const vertices=[]
 for(const v of blocks)for(const i of [0,1])for(const j of [0,1]){
  const x=v[i*2]+(2*i-1)*.107,z=v[j*2+1]+(2*j-1)*.107
  if(free(x,z))vertices.push([x,z])
 }
 const edges=vertices.map(()=>[])
 const length=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1])
 for(let i=0;i<vertices.length;i++)for(let j=0;j<i;j++){
  const a=vertices[i],c=vertices[j]
  if(!clear(a,c))continue
  const L=length(a,c)
  edges[i].push([j,L]);edges[j].push([i,L])
 }
 function route(x,z,from=p){
  const start=b.local(from.x,from.z),end=[x,z]
  if(!free(x,z)||!free(...start))return null
  if(clear(start,end))return [pt(x,z)]
  const n=vertices.length
  const prev=new Int16Array(n).fill(-1),best=new Float64Array(n).fill(Infinity),open=new Set()
  const h=vertices.map(v=>length(v,end))
  let cost=Infinity,q=-1
  for(let j=0;j<n;j++)if(clear(start,vertices[j])){best[j]=length(start,vertices[j]);open.add(j)}
  while(open.size){
   let j,score=cost
   for(const k of open)if(best[k]+h[k]<score){j=k;score=best[k]+h[k]}
   if(j==null)break
   open.delete(j)
   if(clear(vertices[j],end)){q=j;cost=score;break}
   for(const [k,L] of edges[j]){
    const value=best[j]+L
    if(value+.0001<best[k]){prev[k]=j;best[k]=value;open.add(k)}
   }
  }
  if(q<0)return null
  const path=[pt(x,z)]
  while(q>=0){path.unshift(pt(...vertices[q]));q=prev[q]}
  return path
 }
 return b.hallMap20={free,pt,clear,route,vertices,blocks}
}
function cafeChair20(b,t,s,j){
 const [u,v]=b.tables14[t]
 const cx=u+.812*s,cz=v+.795*j,[x,z]=b.world(cx,cz)
 return {b,x,z,cx,cz,t,s,j,yaw:-b.a-s*pi/2}
}
function cafeWalk20(box){
 const {b,s,cx,cz}=box
 const nav=cafeFloor20(b)
 // Leave the character's collision reference on the aisle, even when seated.
 // On standing up this is also the point where manual walking resumes.
 for(let u of [.508,.421,.373,.283]){
  const path=nav.route(cx+u*s,cz)
  if(path)return path
 }
 return null
}
function cafeSit20(box){
 const {x,z,b,yaw}=box
 const path=cafeWalk20(box)
 if(!path){notify('请从餐厅的过道靠近座位');return false}
 pose(x,z,b.base+1.235,yaw,-.543,'chair','食堂座位',{cafe20:box,path20:path})
 return true
}
function cafeFind20(b,prefer=0){
 const floor=cafeFloor20(b)
 const [x,z]=b.local(p.x,p.z)
 const candidates=[]
 for(let [t,[u,v]] of b.tables14.entries())for(let s of [-1,1])for(let j of [0,-1,1]){
  const C=cafeChair20(b,t,s,j)
  // Costs quoted in metres. Aisle-side, oriented towards the room.
  const score=Math.hypot(C.cx+s*.468-x,C.cz-z)
    + (prefer===1?Math.abs(b.w*.5-u)*2.9:prefer===2?Math.abs(b.d*.5-v)*2.4:0)
  candidates.push({C,score})
 }
 candidates.sort((x,z)=>x.score-z.score)
 for(let {C} of candidates)if(cafeWalk20(C))return cafeSit20(C)
 notify('先从楼梯旁来到餐厅一楼，再找座位')
}
function cafeCounter20(b,j){
 const R=b===A5?11:6,L=(b.d-5.78)/R
 return {b,j,R,u:b===A5?-12.804:-2.41,v:-b.d/2+2.86+L*(j+.5),L,returns:j===R-1}
}

// Dishes remain available at all hours in free play. The order of the
// suggestions changes with the campus clock, not the operating system clock.
const menuMeal20=[
 ['小米粥和鸡蛋',4,16,'热粥　·　早餐','小米粥 / 卤蛋 / 拌黄瓜','#98592e'],
 ['西红柿鸡蛋面',7,29,'面食　·　现煮','番茄汤面 / 鸡蛋 / 小青菜','#a54128'],
 ['土豆牛肉盖饭',12,45,'盖饭　·　热菜','红烧牛肉 / 土豆 / 米饭','#226158'],
 ['两荤一素套餐',15,54,'套餐　·　自选','鸡块 / 里脊 / 油菜 / 米饭','#286075'],
 ['香菇青菜包',6,24,'蒸点　·　早晚','香菇青菜包 / 豆浆 / 咸菜','#466033'],
 ['餐具回收',0,0,'用餐后　·　请送还','空盘叠放 / 汤匙入筐','#225451']
]
function plateIndex20(q){return q.returns?5:(q.R===11?([2,0,4,1,3,2,3,4,1,0][q.j]):[2,3,1,4,0][q.j])}
const allCounters20=b=>Array.from({length:cafeCounter20(b,0).R},(_,j)=>cafeCounter20(b,j))
function signPlate20(q){
 const i=plateIndex20(q)
 const [name,price,h,title,recipe,color]=menuMeal20[i]
 return unique('service20.'+q.R+'.'+q.j,()=>painted(768,174,(a,w,h)=>{
  a.fillStyle=color;a.fillRect(0,0,w,h)
  a.fillStyle='#fff4d9';a.fillRect(5,5,w-10,h-10)
  a.fillStyle=color;a.fillRect(5,5,148,h-10)
  ink5(a,String(q.j+1).padStart(2,'0'),78,71,89,'#fff5da',111,'Arial',700)
  ink5(a,q.returns?'还 盘 处':'取 餐 口',78,133,24,'#fde7bb',111)
  ink5(a,name,384,72,59,color,406,undefined,700)
  ink5(a,recipe,384,137,23,'#624e36',391)
  a.fillStyle=color;a.fillRect(600,17,3,h-34)
  if(q.returns){
   for(let r=0;r<3;r++){
    a.lineWidth=6;a.strokeStyle=color;a.beginPath()
    a.moveTo(626,79+r*23);a.lineTo(644,97+r*23);a.lineTo(713,97+r*23);a.lineTo(732,79+r*23);a.stroke()
   }
   ink5(a,'感谢配合',679,46,25,color,126)
  }else{
   ink5(a,'¥ '+price,681,77,55,color,137,'Arial',700)
   ink5(a,'每 份',682,128,22,'#624e36')
  }
 }))
}
function cafeHeader20(b,color,text,w){
 return unique('餐厅20.'+text,()=>painted(w,142,(a,w,h)=>{
  a.fillStyle=color;a.fillRect(0,0,w,h)
  a.strokeStyle='#eedba7';a.lineWidth=1.72;a.strokeRect(6,6,w-12,h-12)
  ink5(a,text,w*.5,h*.515,80,'#fffdf0',w-48,undefined,600)
 }))
}
function cafeFixture20(q){
 const {b,u,v,L}=q,i=plateIndex20(q),ret=q.returns
 const o=b.service20
 const g=group5(o,u,0,v)
 g.name=(q.j+1)+' 号窗口 · '+menuMeal20[i][0]
 const shape=prefab5('serviceBox20.'+q.R+'.'+ret,()=>{
  const base=0x365452,bright=0xcfdcd6
  box(.16,2.905,0,.082,.793,L-.104,base)
  for(let s of wings5){
   box(.187,2.904+s*.373,0,.083,.048,L-.09,0xb0bab2)
   box(.148,3.339,s*(L*.5-.223),.217,.08,.041,0x50605e)
  }
  box(.241,.732,0,.091,.13,L-.046,0x306253)
  const spot=ret?.96:0
  box(.714,1.009,spot,.424,.053,.623,0x8f9fa3)
  box(.714,1.039,spot,.422,.006,.62,0x576e70)
  for(let v of [-1,1])rod5(.864,.984,spot+v*.251,.247,.736,spot+v*.251,.016,0x8a989a)
  for(let s of wings5)box(.286,.732+s*.057,0,.008,.009,L-.049,0xeece7d)
  box(.333,2.255,0,.177,.065,L-.079,base)
  box(.339,2.216,0,.129,.021,L-.083,0xf9ebca)
  box(.335,1.427,-L*.401,.068,.819,.068,0x798584)
  box(.339,1.767,-L*.38,.119,.319,.494,0x304347)
  box(.401,1.766,-L*.38,.012,.271,.439,0xb3c3bf)
  // Terminal and reader at each serving window.
  box(.661,1.14,-L*.38,.143,.234,.124,base)
  box(.675,1.023,-L*.38,.16,.021,.163,0x293832)
  box(.741,1.166,-L*.38,.026,.114,.101,0x172422)
  box(.754,1.198,-L*.38,.004,.014,.078,0x8cd56a)
  for(let j of [-1,0,1])box(.754,1.149,-L*.38+j*.027,.006,.024,.021,0xd7dacf)
  if(ret){
   for(let t of [-1,0,1]){
    const z=t*.603
    box(.234,1.031,z,.47,.052,.581,0x335552)
    for(let c=0;c<5+2*t;c++){
     box(.238,1.07+c*.023,z,.347,.027,.457,c%2?0xa7b2b1:0xd8ddde)
     box(.238,1.085+c*.023,z,.306,.005,.404,0x819596)
    }
    for(let j of [-1,1])rod5(.416,1.052,z+j*.243,.416,1.274,z+j*.243,.013,bright)
   }
  }
 })
 g.add(shape)
 face5(g,.205,2.902,0,Math.min(3.245,L-.154),.684,signPlate20(q),pi/2)
 const sign=unique('serviceLabel20.'+i,()=>painted(256,133,(a,w,h)=>{
  a.fillStyle='#213635';a.fillRect(0,0,w,h)
  ink5(a,ret?'分类归还':menuMeal20[i][3],w*.5,42,33,'#f0f3db',231)
  ink5(a,ret?'碗盘 / 汤匙':'饭卡　¥ '+menuMeal20[i][1],w*.5,99,39,'#ffda86',232)
 }))
 face5(g,.411,1.766,-L*.38,.437,.239,sign,pi/2)
}
function serviceHall20(){
 for(let b of [A5,T5]){
  const o=b.service20=group5(b.levels[0]),gym=b===A5
  for(let q of allCounters20(b))cafeFixture20(q)
  const back=group5(o,0,0,-b.d/2+.249)
  const size=gym?10.545:5.138
  batch5(back,()=>{
   box(0,gym?3.164:2.523,0,size+.122,gym?.953:.926,.068,0xd1bb90)
   if(gym){
    const end=b.w/2-.303
    for(const s of wings5){
     const mid=s*(end+1.416)/2
     box(mid,1.12,0,end-1.416,.054,.063,0x766147)
     box(mid,.552,-.016,end-1.416,1.094,.053,0xb3cbbf)
    }
   }else{
    box(0,1.12,0,b.w-.548,.054,.063,0x766147)
    box(0,.552,-.016,b.w-.61,1.094,.053,0xb3cbbf)
   }
  })
  face5(back,0,gym?3.164:2.524,.04,size,gym?.886:.852,cafeHeader20(b,'#a9402a',gym?'谁 知 盘 中 餐　　粒 粒 皆 辛 苦':'一粥一饭　当思来处不易',gym?1280:844))
  if(gym){
   for(let [j,w] of [[16.753,'取 餐 区　←'],[10.73,'用 餐 区　→'],[-5.13,'光 盘 行 动']]){
    const g=group5(o,-4.781,2.901,j)
    const col=j>0?0x27554f:0x93392c
    batch5(g,()=>{
     box(0,0,0,3.64,.642,.081,col)
     for(let s of [-1,1])rod5(s*1.563,.29,0,s*1.563,1.149,0,.012,0x444d49)
    })
    face5(g,0,0,.046,3.54,.579,cafeHeader20(b,j>0?'#285546':'#913528',w,804))
    face5(g,0,0,-.046,3.54,.579,cafeHeader20(b,'#285546',j>0?'出 口　↑':'餐 具 回 收　→',804),pi)
   }
  }
  o.name='取餐与回收 · '+b.name;sync13(o)
 }
}

// Small surfaces have their own enamel glaze. No environment map or external
// texture. Soft bands imitate the rows of lights above the canteen tables.
function glazeMeal20(o,steel=false,rough=false){
 const key='meal.glaze20.'+(steel?'steel':rough?'food':'china')
 const mat=unique(key,()=>new T.ShaderMaterial({
  vertexColors:T.VertexColors,side:T.DoubleSide,
  uniforms:{sun:ambientNight13,phase:ambience6.phase},
  vertexShader:`varying vec3 dye,N,V;void main(){
    vec4 q=modelMatrix*vec4(position,1.);
    dye=color;N=normalize(mat3(modelMatrix)*normal);V=cameraPosition-q.xyz;
    gl_Position=projectionMatrix*viewMatrix*q;
  }`,
  fragmentShader:`varying vec3 dye,N,V;uniform float sun,phase;
  void main(){
   vec3 n=normalize(N),v=normalize(V);
   if(!gl_FrontFacing)n=-n;
   float ndv=max(.0,dot(n,v));
   vec3 R=reflect(-v,n);
   float rim=pow(1.-ndv,3.);
   float high=pow(max(.0,dot(R,normalize(vec3(.44,.9,-.52)))),${rough?'17.':'74.'});
   vec3 L=mix(vec3(1.,.981,.917),vec3(1.,.856,.729),phase*.57);
   L=mix(L,vec3(.867,.889,.93),.9*sun);
   float crossbar=smoothstep(.91,.976,sin(R.x*11.57+2.739))*(.5+.5*R.y);
   vec3 m=dye*L*(.597+.36*max(.0,dot(n,normalize(vec3(-.41,.85,.33))))+.081*ndv);
   m+=vec3(.99,.974,.939)*(rim*${rough?'.027':'.126'}+high*${rough?'.083':'.375'});
   ${steel?'m=m*(.89+.106*cos(R.z*8.18)*sin(R.x*6.93))+.218*crossbar+.088*rim;':rough?'':'m+=.063*crossbar;'}
   gl_FragColor=vec4(m,1.);
  }`
 }))
 o.traverse(q=>{if(q.isMesh&&!q.material.map)q.material=mat})
 return o
}
function ringMeal20(x,y,z,width,depth,r,c,t=1){
 // A rim with a constant round cross-section. Cache each radius ratio.
 const k='meal.rim.'+(r/width).toFixed(4)
 const torus=cache[k]??=new T.TorusBufferGeometry(1,r/width,6,46)
 add(torus,x,y,z,width,depth,width*t,c,0,pi/2)
}
function roundDish20(x,y,z,a,b,H,R,col){
 const w=a*.5-R,d=b*.5-R
 box(x,y,z,a,H,b-2*R,col)
 for(let t of [-1,1]){
  box(x,y,z+(d+.5*R)*t,2*w,H,R,col)
  for(let s of [-1,1])cyl(x+w*s,y,z+d*t,R,R,H*.996,col,24)
 }
}
function crockery20(g){
 // Rim at height 82 mm, milk white glaze with two fine blue transfer lines.
 const line=[[0,.013],[.054,.013],[.055,.008],[.061,.008],[.063,.017],[.081,.034],[.091,.052],[.097,.076],[.0972,.08],[.095,.081],[.093,.08],[.091,.075],[.086,.055],[.074,.037],[.06,.025],[.041,.021],[0,.021]]
 const lathe=cache.bowl20??=new T.LatheBufferGeometry(line.map(([r,y])=>new T.Vector2(r,y)),56)
 add(lathe,0,0,0,1,1,1,0xfbfbf1)
 ringMeal20(0,.08,0,.095,.095,.00207,0x2b6f86)
 ringMeal20(0,.071,0,.096,.096,.0011,0x4f919f)
 ringMeal20(0,.076,0,.0915,.0915,.00083,0x298195)
 ringMeal20(0,.0225,0,.046,.046,.00137,0x518a9c)
 for(let j=0;j<24;j++){
  const a=j*tau/24
  box(.094*cos(a),.064,.094*sin(a),.0007,.0034,.0084,j%2?0x3c9396:0x24677c,-a,.278,0)
 }
 shade5(g,0,.007,0,.229,.209,.769)
}
function tray20(){
 const o=new T.Group()
 o.name='食堂 · 不锈钢托盘'
 const base=prefab5('装饭20.托盘',()=>{
  roundDish20(0,.001,0,.452,.314,.004,.026,0x87969e)
  roundDish20(0,.0042,0,.449,.311,.003,.026,0xb4c2c8)
  for(let side of [-1,1]){
   const h=.017
   box(.222*side,.011,0,.006,h,.264,0x94a6af)
   box(0,.011,.154*side,.399,h,.006,0x82959e)
   rod5(.224*side,.019,-.131,.224*side,.019,.131,.0038,0xeff2f3,10)
   rod5(-.2,.019,.154*side,.2,.019,.154*side,.0038,0xe7eef0,10)
   for(let sign of [-1,1]){
    for(let r=0;r<9;r++){
     const t=r*pi/18,k=t+pi/18
     const p=a=>[(.2+.024*cos(a))*side,(.131+.024*sin(a))*sign]
     const [x,z]=p(t),[X,Z]=p(k)
     rod5(x,.019,z,X,.019,Z,.0038,0xe6eff0,7)
     box(.5*(x+X),.011,.5*(z+Z),.0056,h,.006,0x94a6af,(-t-.086)*side*sign)
    }
   }
  }
  for(let side of [-1,1]){
   roundDish20(.217*side,.018,0,.041,.144,.011,.012,0x314f51)
   roundDish20(.218*side,.023,0,.036,.138,.008,.012,0x39736d)
   for(let k=-4;k<=4;k++)box(.221*side,.027,0+k*.012,.026,.0012,.0018,0x80a6a3)
  }
 })
 o.add(glazeMeal20(base,true))
 const bowl=glazeMeal20(prefab5('装饭20.主碗',crockery20))
 fix5(o,bowl,-.089,0,-.023)
 for(let s of [-1,1]){
  const china=bowl.clone()
  china.scale.set(.646,.69,.646)
  fix5(o,china,.083,.002,s*.071-.004)
 }
 const sticks=prefab5('装饭20.竹筷',()=>{
  box(-.126,.013,.118,.023,.014,.056,0x436757,-.095)
  for(let i of [-1,1]){
   const z=.12+.0071*i
   rod5(-.192,.0198,z,.019,.021,z+.004,.0039,0xbf8950,10)
   rod5(-.193,.02,z,-.157,.02,z+.0003,.0046,0x7c3022,10)
   for(let j of [0,.005])rod5(-.168+j,.0198,z,-.166+j,.0199,z,.0049,0xecc467,10)
  }
 })
 o.add(sticks)
 const shadow=group5(o)
 shade5(shadow,0,-.006,0,.686,.512,.58)
 return {o,shadow}
}
function spoon20(){
 return glazeMeal20(prefab5('装饭20.汤匙',()=>{
  const line=[[0,0],[.019,.002],[.027,.006],[.031,.011],[.032,.017],[.0313,.018],[.0296,.017],[.026,.009],[.02,.005],[0,.002]]
  const g=cache.spoon20??=new T.LatheBufferGeometry(line.map(v=>new T.Vector2(...v)),32)
  add(g,0,0,0,.746,1,1,0xdde4e8)
  rod5(0,.015,.028,0,.027,.073,.005,0xd2e0e3,9)
  rod5(0,.027,.071,0,.033,.161,.0066,0xe6e9e9,12)
  ball(0,.032,.164,.009,.005,.014,0xe4e6e4,1)
  box(0,.038,.144,.006,.001,.027,0x839499,0,-.064)
 }),true)
}

// Everything in a portion shares a draw, including the rice grains. The
// ingredients have different types of silhouettes at eye level and from above.
function kitchen20(i,part){
 const model=prefab5('午餐20.'+i+'.'+part,()=>{
  const rand=seeded4(2837+i*794+part*72)
  const gold=0xe8a132,tomato=0xcd4929,egg=0xfff4d7,green=0x689638
  function spread(x,y,z,w,c,diam=.004,color=0xfbefc4){
   for(let j=0;j<c;j++){
    const a=tau*rand(),d=w*Math.sqrt(rand()),r=diam*(.536+rand()*.612)
    add(balls[0],x+d*cos(a),y+.0011*rand(),z+d*sin(a),r,r*.52,r*.624,color,tau*rand())
   }
  }
  function scallion(x,y,z,w,n){
   for(let j=0;j<n;j++){
    const a=rand()*tau,d=Math.sqrt(rand())*w
    box(x+d*cos(a),y+rand()*.002,z+d*sin(a),.0036,.0021,.009,j%2?0x408431:0x97bb56,rand()*pi,0,rand()*.096)
   }
  }
  function dome(x,y,z,w,h,d,color){
   const g=cache.roundFood20??=new T.SphereBufferGeometry(1,21,11)
   add(g,x,y,z,w,h,d,color)
  }
  function soyEgg(x,y,z){
   dome(x,y,z,.022,.015,.029,0xe6c69f)
   dome(x,y+.009,z,.021,.007,.028,egg)
   dome(x,y+.012,z+.002,.014,.008,.015,0xef9619)
   spread(x,y+.02,z+.002,.008,9,.0021,0xf2b12c)
  }
  function bao(x,y,z){
   dome(x,y,z,.038,.029,.037,0xeed3a4)
   for(let j=0;j<14;j++){
    const a=tau*j/14
    add(balls[1],x+.015*cos(a),y+.015,z+.015*sin(a),.021,.015,.0087,0xffe5ba,-a-.27,0,-.737)
   }
   cyl(x,y+.032,z,.007,.01,.009,0xd8af75,14)
   ringMeal20(x,y+.036,z,.008,.008,.0039,0xf0d6a6)
  }
  function greens(x,y,z,n,w){
   for(let j=0;j<n;j++){
    const a=rand()*tau,d=rand()*w
    const u=x+d*cos(a),v=z+d*sin(a)
    const X=u+.025*cos(a),Z=v+.025*sin(a)
    rod5(u,y,v,X,y+.008,Z,.00561,j%2?0xd8dc79:0xb6bf67)
    add(balls[1],X,y+.011+rand()*.009,Z,.016,.0058,.0115,[0x457024,0x5c8024,0x79a93b][j%3],a,.153,.493)
   }
  }
  function braise(x,y,z,n,size,style=0){
   for(let j=0;j<n;j++){
    const angle=j*2.3998,rad=size*Math.sqrt(j/n)
    const X=x+rad*Math.sin(angle),Y=y+.001*rand()+(1-rad/size)*.017,Z=z+rad*Math.cos(angle)
    const c=style===1?[0xc87e3c,0x954526,0xd38c46,0xa45127]:
     style===2?[tomato,gold,0xef5d2d,0xfbe685]:[0xae622e,0xcc8836,0x914626,0xe0ae57]
    const a=rand()*.44
    box(X,Y,Z,.019+rand()*.009,.014,.016+rand()*.006,c[j%4],angle,a,.124)
    if(j%2===0){
     const t=angle+.43
     rod5(X-.009*cos(t),Y+.008,Z+.008*sin(t),X+.009*cos(t),Y+.007,Z-.008*sin(t),.0016,0xe1a750)
    }
   }
   scallion(x,y+.022,z,size*.72,7)
  }
  if(part>=2){
   const higher=part===2,h=higher?.067:.046,R=higher?.087:.076
   if(i===4){
    bao(higher?-.039:.039,.059,higher?.018:-.018)
   }else{
    const c=[0xe5aa30,0xd16b29,0xe7dabc,0xeeead8][i]
    cyl(0,h-.012,0,R,R-.014,.023,c,44)
    if(i===0){
     spread(0,h,0,R-.002,270,.0031,0xffd15b)
     spread(0,h+.0003,0,R-.003,67,.0031,0xffed9a)
     for(let j=0;j<4;j++)add(balls[1],.053*cos(j*1.62),h,.056*sin(j*1.62),.011,.006,.008,0xa6381e,j*2.316)
    }else if(i===1){
     for(let n=0;n<13;n++){
      const point=t=>{
       const angle=t*5.125+n*.502
       const v=R*(.79-.441*t+.039*sin(t*19+n))
       return [v*cos(angle),h+.002*n/8+.003*cos(t*tau*3+n*1.656),v*sin(angle)]
      }
      for(let j=0;j<18;j++)rod5(...point(j/18),...point((j+1)/18),.0027,n%2?0xf4d699:0xffe0a6,5)
     }
     braise(.021,h+.009,.019,9,.038,2)
     greens(-.026,h+.006,-.026,6,.006)
    }else{
     spread(0,h,0,R-.002,223,.0046,0xfff4d9)
     spread(0,h+.001,0,R-.002,84,.005,0xfffced)
     if(i===2)braise(.011,h+.014,-.016,20,.057)
     if(i===3)braise(-.024,h+.011,.019,13,.048,1)
     greens(.027,h+.007,.031,5,.006)
    }
   }
  }else if(part===0){
   cyl(0,.03,0,.048,.039,.019,0xc4b485,24)
   if(i===0||i===1){soyEgg(-.019,.042,.005);soyEgg(.02,.041,-.009)}
   else if(i===2)braise(0,.048,0,14,.042)
   else if(i===3)braise(0,.048,0,14,.042,1)
   else cyl(0,.041,0,.057,.049,.015,0xf8eac4,37)
  }else if(part===1){
   cyl(0,.03,0,.049,.041,.019,0x86a434,24)
   if(i===4||i===0){
    for(let j=0;j<15;j++){
     const X=.028*sin(j*3.88),Z=.025*cos(j*1.6)
     const v=j*.716
     box(X,.041+j*.0011,Z,.036,.01,.013,green,v)
     box(X,.047+j*.0011,Z,.034,.002,.01,0xcecd68,v)
    }
    spread(0,.065,0,.035,18,.0021,0xffe3ad)
   }else{
    greens(0,.043,0,26,.012)
    braise(0,.048,0,5,.025,2)
   }
  }
 })
 return glazeMeal20(model,false,true)
}
function warmSteam20(){
 const m=unique('饭香20',()=>new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{time:ambience6.windTime},
  vertexShader:`varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 at;uniform float time;
  void main(){
   float v=at.y,u=at.x,alpha=0.;
   for(int i=0;i<3;i++){
    float lane=float(i),seed=lane*12.12;
    float q=v*4.63-time*2.38+seed;
    float center=.28+.199*lane+.047*sin(q)+v*.089*cos(q*.78+seed);
    float d=(u-center)/(.021+.066*v);
    float a=(.14+.12*sin(q*1.88+lane))*exp(-d*d);
    alpha+=a;
   }
   alpha*=smoothstep(.0,.16,v)*(1.-smoothstep(.18,.96,v));
   gl_FragColor=vec4(1.,.968,.918,alpha*.599);
  }`
 }))
 const root=new T.Group()
 face5(root,0,.206,0,.206,.279,m)
 face5(root,0,.199,0,.206,.257,m,pi*.5)
 return root
}
function plate20(index){
 const {o,shadow}=tray20()
 const food=[]
 for(let j=0;j<4;j++){
  const a=kitchen20(index,j)
  if(j<2)fix5(o,a,.083,0,j?.067:-.075)
  else fix5(o,a,-.089,0,-.023)
  food.push(a)
 }
 const steam=fix5(o,warmSteam20(),-.089,0,-.023)
 const spoon=fix5(o,spoon20(),.17,.007,-.081)
 spoon.rotation.y=.084
 const taste=prefab5('尝味20.'+index,()=>{
  ball(0,.013,-.004,.019,.009,.022,[0xffce72,0xe06229,0xd78835,0xfaf0cc,0xf0d8b3][index],1)
  for(let j=0;j<11;j++)ball(.011*sin(j*2.03),.02,.014*cos(j*1.38),.004,.002,.003,j%3?0xffe8bf:0x74ac44)
 })
 spoon.add(taste);taste.visible=false
 return {o,food,steam,spoon,taste,shadow,index}
}
function portions20(q,n,t=0){
 q.food.forEach((o,j)=>o.visible=j>=n)
 q.steam.visible=n<4
 // The last layer is below the top of the main dish.
 if(q.index!==4)q.food[3].visible=n===3
}

function orderCounter20(q){
 const z=q.v+(q.returns?.96:0)
 return {u:q.u+1.146,v:z,spot:cafeFloor20(q.b).pt(q.u+.731,z).add(vec(0,1.049,0))}
}
function chooseCounter20(b,i,choice=null){
 if(serving20.run||hallFor20()!==b)return
 const tray=S.tray20,ret=i===5
 if(ret?tray?.n!==4:tray||S.cash<menuMeal20[i][1])return canteen(b)
 const graph=cafeFloor20(b),[u,v]=b.local(p.x,p.z)
 const counters=(choice?[choice]:allCounters20(b).filter(a=>plateIndex20(a)===i))
  .map(q=>({q,...orderCounter20(q)})).sort((a,c)=>Math.hypot(a.u-u,a.v-v)-Math.hypot(c.u-u,c.v-v))
 for(const c of counters){
  const path=graph.route(c.u,c.v)
  if(!path)continue
  stand();close()
  releaseInput()
  serving20.run={...c,b,path,ret,t:0,name:ret?'归还餐具':'去 '+(c.q.j+1)+' 号窗口',i:ret?tray.i:i,turn:-pi*.5-b.a}
  pitch5=clamp(pitch5,-.441,.189)
  notify(ret?'走向餐具回收处':'走向 '+(c.q.j+1)+' 号窗口　·　途中移动可取消')
  return
 }
 notify('从楼梯或门口往餐厅里走几步再试')
}
function traySound20(h=.19){
 fx15(2300,1420,.076,h,0,true)
 fx15(1627,1107,.131,h*.67,.046,true)
 fx15(517,266,.057,h*.91,.027)
}
function stopDining20(quiet=false){
 const a=serving20.run
 if(!a)return
 serving20.run=null
 if(!quiet)notify(a.meal?'先歇一会，吃饭进度已保存':a.ret?'还端着空盘，可以稍后归还':a.paid?'已取餐，找一个座位坐下吧':'已取消，校园卡未扣费')
 releaseInput()
}
function plateKey20(e){
 if(!serving20.run||!veil.hidden)return false
 if(e.code==='KeyV')return false
 if(!e.repeat&&['Escape','Space','KeyE','KeyQ','KeyW','KeyA','KeyS','KeyD','KeyB','KeyT','KeyF','KeyM','KeyU','KeyG','KeyP','KeyI','KeyL'].includes(e.code)){
  stopDining20()
  return !['KeyB','KeyT','KeyF','KeyM','KeyU','KeyG','KeyP','KeyI','KeyL'].includes(e.code)
 }
 return true
}
function takeSpoon20(all){
 if(serving20.run||!seat?.cafe20||!S.tray20||S.tray20.n>=4)return
 close();releaseInput()
 const a=seat.cafe20,m=S.tray20
 serving20.run={b:a.b,meal:true,more:all,name:'吃饭',i:m.i,chair:a,part:m.n,t:0}
}
function tickDining20(dt){
 const a=serving20.run
 if(!a||paused5())return
 if(hallFor20()!==a.b||A16.editor||film.play||film.photo)return stopDining20(true)
 if(!a.meal&&seat||a.meal&&seat?.cafe20!==a.chair)return stopDining20(true)
 if(A16.back||A16.approach)return
 const turn=(yaw,pitch,t=8.42)=>{
  const w=1-Math.exp(-dt*t)
  yaw5=turn16(yaw5,yaw,w);pitch5+=(pitch-pitch5)*w
 }
 if(a.meal){
  const meal=S.tray20
  if(!meal||meal.i!==a.i)return stopDining20(true)
  a.t+=dt
  turn(a.chair.yaw,-.636+Math.sin(pi*clamp((a.t-.372)/1.59,0,1))*.187,5.52)
  if(a.t>.568&&!a.sound){a.sound=true;traySound20(.061)}
  if(a.t>1.164&&!a.done){
   a.done=true
   const energy=menuMeal20[a.i][2]
   if(meal.n===a.part&&meal.n<4){
    const v=Math.floor((meal.n+1)*energy/4)-Math.floor(meal.n*energy/4)
    meal.n++;S.energy=Math.min(100,S.energy+v);store()
   }
  }
  if(a.t>2.147){
   if(a.more&&meal.n<4){
    a.t-=2.147;a.part=meal.n;a.done=false;a.sound=false
   }else{
    stopDining20(true)
    notify((meal.n===4?'吃完啦，去还餐盘吧':'尝了一口　·　'+meal.n+' / 4')+'　·　体力 '+S.energy)
   }
  }
  return
 }
 if(a.path.length){
  const dst=a.path[0]
  turn(Math.atan2(dst.x-p.x,p.z-dst.z),-.211)
  const result=goStep20(a.path,dt,a.ret?2.237:2.522)
  if(result==null){stopDining20(true);notify('过道有遮挡，换个位置再试')}
  return
 }
 a.t+=dt
 A16.yaw=turn16(A16.yaw,a.turn,1-Math.exp(-14*dt))
 turn(a.turn,-.726)
 const i=a.i,dish=menuMeal20[i]
 if(!a.paid&&a.t>=.842){
  a.paid=true
  if(a.ret){
   if(S.tray20?.n!==4)return stopDining20(true)
  }else{
   if(S.tray20||S.cash<dish[1])return stopDining20()
   S.cash-=dish[1];S.tray20={i,n:0,h:a.b.id}
   store()
  }
  traySound20()
 }
 if(a.t>=1.471){
  stopDining20(true)
  if(a.ret&&S.tray20?.n===4){
   plateData20()[i]=Math.min(99999,plateData20()[i]+1)
   delete S.tray20
   store('餐具已归还　·　'+dish[0]+' 光盘章 × '+S.plates20[i])
  }else if(!a.ret)notify('已端起'+dish[0]+'　·　按 E 找座位，或点击餐桌旁的凳子')
  pitch5=-.352
 }
}
function withTray20(){
 const a=serving20.run
 return !!(hallFor20()&&(S.tray20||a?.t>0)&&!A16.editor&&!sports.kind)
}
function mealRestore20(){
 if(!validMeal20(S,t=>t&&typeof t==='object'&&!Array.isArray(t))){
  delete S.tray20;delete S.plates20
 }
}


const serving20={run:null,shown:null,art:new Map(),lastSeat:null,rigid:null}
const hallFor20=()=>inside5?.tables14&&Math.abs(feet4.floor-inside5.base)<.194&&!fly5?inside5:null
function validMeal20(d,plain){
 const tray=d?.tray20,record=d?.plates20
 if(tray!=null&&(!plain(tray)||!Number.isInteger(tray.i)||tray.i<0||tray.i>=5||!Number.isInteger(tray.n)||tray.n<0||tray.n>4||!['gym','staff'].includes(tray.h)))return false
 if(record!=null&&(!Array.isArray(record)||record.length!==5||!record.every(v=>Number.isSafeInteger(v)&&v>=0&&v<=99999)))return false
 return true
}
function plateSummary20(b){
 const tray=S.tray20
 if(!tray)return '食堂 · 去取餐或找座位'
 if(!b)return tray.n===4?'归还餐盘':'回食堂继续吃'
 return tray.n===4?'空盘 · 送回回收处':seat?.cafe20?'尝一口 · '+menuMeal20[tray.i][0]:'端着餐盘 · 找座位'
}
function plateData20(){
 return S.plates20??=[0,0,0,0,0]
}
function dinerTile20(meal,b){
 const [name,c,h,tag,recipe,color]=menuMeal20[meal.i],n=meal.n
 const box=node('div',null,body,'plateCard20')
 const top=node('div',null,box,'line20')
 node('strong',name,top)
 node('span',n===4?'已吃完':n===0?'刚出锅':'已吃 '+n+' / 4',top)
 node('p',n===4?'吃饱啦。把用过的餐具送回窗口，就能盖一枚光盘章。':recipe,box)
 const bar=node('div',null,box,'bars20')
 for(let i=0;i<4;i++)node('i',null,bar,i<n?'done20':'')
 node('small',n===4?'回收处　/　'+(b===A5?'11':'06')+' 号窗口':'本餐共可恢复 '+h+' 点体力，已结算 '+Math.floor(n*h/4)+' 点。',box)
}
function tasteBook20(){
 const list=plateData20(),total=list.reduce((a,b)=>a+b,0),m=list.filter(v=>v>0).length
 panel('食堂的味道','光盘记录　/　尝过 '+m+' 种　·　共 '+total+' 餐')
 const g=node('div',null,body,'mealDiary20')
 for(let [i,c] of list.entries()){
  const [name,price,h,type,recipe,color]=menuMeal20[i]
  const item=node('div',null,g,'mealRow20')
  const desc=node('div',null,item)
  node('strong',name,desc);node('p',recipe,desc)
  node('span',c?'光盘 × '+c:'未品尝',item,c?'served20':'')
 }
 if(m===5)p14('五种味道集齐了。窗边最后一张桌子，留给慢慢吃饭的你。')
 else p14('在食堂选「去窗口端餐」，吃完后归还餐盘，就能留下这一餐的记录。')
 const b=hallFor20()
 if(b)main('回到食堂',()=>canteen(b))
 else{
  main('去学生食堂',()=>warp5(5))
  button('去教师食堂',()=>warp5(27))
 }
}
function canteen(b){
 if(serving20.run)return stopDining20()
 const tray=S.tray20,title=b===T5?'教师食堂':'学生食堂'
 panel(title,'饭卡　¥ '+S.cash+'　/　体力 '+S.energy)
 if(tray){
  dinerTile20(tray,b)
  if(tray.n===4)main('送回餐盘',()=>chooseCounter20(b,5),'自动走到回收处')
  else if(seat?.cafe20){
   main('慢慢吃完',()=>takeSpoon20(true),'吃到最后一口，随时可以停下')
   button('尝一口',()=>takeSpoon20(false),'一口一口来')
  }else{
   main('找最近的座位',()=>cafeFind20(b),'或直接点一张空凳')
   const r=row()
   button('去窗边',()=>cafeFind20(b,1),'','',r)
   button('坐在门边',()=>cafeFind20(b,2),'','',r)
  }
 }else{
  if(b===A5)button('汽水窗口',drinks211,'橘子味汽水、苹果味汽水、花生露')
  main('去窗口端餐',()=>windowOrder20(b),'选餐、取餐、落座，吃完后归还餐具')
  const host=node('div',null,body,'tableShort20')
  node('h3','快捷用餐',host)
  const g=node('div',null,host,'shortMenu20')
  for(let i=0;i<5;i++){
   const [name,c,h]=menuMeal20[i]
   button(name,()=>purchase(name,c,h),'¥ '+c+'　·　体力 +'+h,'',g)
  }
  if(!seat)button('找最近的座位',()=>cafeFind20(b))
 }
 if(seat)button(tray?'端盘起身':'起身',()=>{stand();close()})
 button('食堂的味道',tasteBook20,'光盘章　'+plateData20().filter(n=>n).length+' / 5')
}
function windowOrder20(b,q=null){
 if(S.tray20)return canteen(b)
 const k=q?plateIndex20(q):-1
 panel(q?(q.j+1)+' 号窗口':'今天吃点什么','饭卡　¥ '+S.cash+'　/　'+clockText())
 const breakfast=S.minutes<10*60,order=breakfast?[0,4,1,2,3]:[2,3,1,0,4]
 const g=node('div',null,body,'mealOrder20')
 for(let i of order){
  if(q&&i!==k)continue
  const [name,c,h,tag,ingredients,color]=menuMeal20[i]
  const b0=button(name,()=>chooseCounter20(b,i,q),ingredients,'plate20',g)
  const end=node('span','¥ '+c,b0,'cash20')
  b0.prepend(mealPreview20(i))
  b0.style.setProperty('--food',color)
  const label=node('small','体力 +'+h,end)
  b0.disabled=S.cash<c
 }
 if(q&&k===5)p14('这里回收用完的餐具。要买饭，可以到旁边的窗口。')
 else p14('选好后会走到窗口，端起餐盘才扣款。途中可以用移动键或轻点画面停下。')
 if(S.cash<15)button('饭卡充值',()=>meal23(),'静姝阁对面 · 食堂北门')
 if(q)button('看其他窗口',()=>windowOrder20(b))
 else button('返回食堂',()=>canteen(b))
}
function cafeBag20(){
 button('白色饭卡',()=>meal23(),'余额 ¥ '+S.cash+'　/　零钱 ¥ '+S.pocket23)
 if(S.tray20){
  const t=S.tray20
  button(plateSummary20(null),()=>{
   const b=hallFor20()
   if(b)canteen(b)
   else{warp5(t.h==='gym'?5:27);canteen(t.h==='gym'?A5:T5)}
  },menuMeal20[t.i][0]+' · '+t.n+' / 4')
 }
 if(S.plates20?.some(v=>v))button('光盘记录',tasteBook20,S.plates20.filter(n=>n).length+' 种餐食')
}
function serviceTargets20(add,b){
 if(seat?.cafe20&&S.tray20){
  const c=seat.cafe20,[x,z]=b.world(c.cx-c.s*.537,c.cz)
  add('餐盘',x,b.base+.897,z,.459,.139,.452,()=>canteen(b),'tray20',2.5)
 }
 for(let q of allCounters20(b)){
  const i=plateIndex20(q),[x,z]=b.world(q.u+.196,q.v)
  const w=q.L-.09
  add((q.j+1)+' 号 · '+menuMeal20[i][0],x,b.base+1.725,z,b.c?1:w,3.093,b.c?w:1,()=>{
   if(q.returns&&S.tray20?.n===4)chooseCounter20(b,5,q)
   else windowOrder20(b,q)
  },'cafeWindow20',6.91)
 }
}

// A single world-space tray follows the hands while walking, then the table
// while sitting down. Spoon and fingers are solved in the player's unscaled frame.
function dinnerStage20(){
 const s=serving20,a=s.run,meal=S.tray20
 if(s.shown)s.shown.o.visible=false
 s.shown=null
 if(!withTray20()||film.play||fly5)return null
 const i=meal?.i??a.i
 if(!s.art.has(i)){
  const item=plate20(i)
  s.art.set(i,item);scene.add(item.o)
 }
 const q=s.shown=s.art.get(i)
 q.o.visible=true
 portions20(q,a?.meal&&a.t>.571?Math.min(4,a.part+1):meal?.n||0)
 q.taste.visible=false
 q.spoon.position.set(.17,.007,-.081)
 q.spoon.rotation.set(0,.084,0,'YXZ')
 return q
}
function mouth20(g){
 const r=g.rig16
 if(!r.mouth20){
  const attr=r.data.lips20.attributes.position
  let best=Infinity,q=vec()
  for(let i=0;i<attr.count;i++){
   const y=attr.getY(i)
   const d=Math.abs(attr.getX(i))+.54*Math.abs(y-.0497)
   if(d<best){best=d;q.fromBufferAttribute(attr,i)}
  }
  r.mouth20=q
 }
 const v=r.mouth20.clone()
 // The face is articulated below the jacket. A global head height would
 // miss short students and would not follow the last few degrees of nod.
 v.applyQuaternion(r.head.quaternion).add(r.head.position)
 return v.applyQuaternion(r.body.quaternion).add(r.body.position).multiply(g.scale)
}
function bite20(g,q,a,carry){
 const tm=a.t,j=a.part
 const phase=(start,duration)=>ease16((tm-start)/duration)
 const reach=phase(.011,.292)*(1-phase(1.897,.244))
 const scoop=phase(.317,.252)*(1-phase(1.085,.116))
 const raise=phase(.591,.567)*(1-phase(1.324,.571))
 const lift=phase(.281,.081)*(1-phase(1.808,.111))
 const lip=mouth20(g)
 const home=vec(.17,.007,-.081)
 const src=j<2?vec(.083,.052,j?.067:-.074):vec(-.065,j===2?.084:.063,-.037)
 const toMouth=lip.clone().sub(carry).add(vec(.003,-.021,-.032))
 const pos=home.clone().lerp(src,scoop).lerp(toMouth,raise)
 const travel=Math.max(0,sin(pi*phase(.3,.26)))
 const arc=Math.max(0,sin(pi*phase(.604,.57))),back=Math.max(0,sin(pi*phase(1.321,.573)))
 pos.y+=.048*lift*(1-scoop)*(1-raise)+travel*.049+.052*arc+.069*back
 pos.x+=.053*arc+.043*back
 pos.z+=(.036*arc+.029*back)
 q.spoon.position.copy(pos)
 const angle=.084* (1-lift)+lift*(.834+.118*scoop+.37*raise)
 q.spoon.rotation.set(-.073*scoop+.429*raise,angle,.054*raise,'YXZ')
 q.taste.visible=tm>.57&&tm<1.163
 const point=vec(0,.031,.121).applyQuaternion(q.spoon.quaternion).add(pos).add(carry)
 q.scoop20={reach,raise,lip,point,tip:pos.clone().add(carry).add(vec(0,.019,0))}
 return {point,reach,raise}
}
function dinnerHands20(g,i,anchor,w,table,spoon=0,mouth=0){
 const j=g.rig16.joints[i],s=2*i-1
 const ang=s*(.228-.941*spoon)
 const scale=1+.442*(g.scale.y-1)
 const Q=new T.Quaternion().setFromEuler(new T.Euler(1.571,ang,.31*s-.92*spoon,'YXZ'))
 if(mouth>.001){
  const y=vec(.896,-.463,.123).normalize(),x=vec(-.102,-.471,-.884)
  const z=vec().crossVectors(x,y).normalize()
  x.crossVectors(y,z)
  Q.slerp(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z)),mouth)
 }
 const center=vec(-s*(.023-.002*spoon),-.069,-.005*spoon)
 const aim=anchor.clone().sub(center.applyQuaternion(Q).multiplyScalar(scale))
 const pole=vec(s*(.336+.082*spoon),table?.861-.154*mouth:1.069*g.scale.y,-.043-.086*spoon+.069*mouth)
 const normal=vec(-s,0,0).applyQuaternion(Q)
 j.page20={q:Q,scale,aim,take:w}
 deskReach20(g,i,aim,pole,table?.852:0,w,normal,.266,table?.006+.994*mouth:0)
 wristBlend20(g,i)
}
function diningPose20(g,sit,dt){
 const q=dinnerStage20()
 if(!q)return
 const a=serving20.run,r=g.rig16,H=g.scale.y
 const table=seat?.cafe20??A16.back?.prev?.cafe20
 const set=table?ease16((sit-.169)/.796):0
 const meal=a?.meal&&table&&!A16.approach&&a.t>0
 const station=a&&!a.meal&&!a.path.length&&a.t>0
 const phase=station?ease16((a.t-.283)/.507):0
 const take=station?(a.ret?1-ease16((a.t-.842)/.42):phase):1
 const put=station?(a.ret?phase:1-ease16((a.t-.819)/.54)):0
 const carried=vec(0,.996+.739*(H-1),-.344)
 const grip=station?put:0
 const toLip=meal?ease16((a.t-.605)/.482)*(1-ease16((a.t-1.317)/.506)):0
 const chew=meal?sin(a.t*24)*ease16((a.t-1.283)/.147)*(1-ease16((a.t-1.917)/.215)):0
 const bend=.084*grip+.061*set+(meal?.145*toLip+.037*chew:0)
 r.body.rotation.x-=bend
 r.head.rotation.x-=.103*set+.133*grip-.154*toLip-.031*chew
 r.head.rotation.y+=.033*toLip
 for(let j of r.joints){
  j.arm.position.z-=.449*sin(bend)
  j.arm.position.y-=.449*(1-cos(bend))
 }
 const inv=g.quaternion.clone().inverse()
 const local=pt=>pt.clone().sub(g.position).applyQuaternion(inv)
 const yaw=table?.yaw??A16.yaw
 const fixed=new T.Quaternion().setFromAxisAngle(vec(0,1,0),-yaw)
 const h=q.o
 h.quaternion.copy(g.quaternion)
 if(set>0){
  h.quaternion.slerp(fixed,set)
  const tgt=vec(table.x,table.b.base+.839,table.z).add(vec(0,0,-.553).applyQuaternion(fixed))
  const rest=local(tgt)
  const raise=sin(pi*set)
  carried.lerp(rest,set);carried.y+=.068*raise
 }else if(station){
  h.quaternion.slerp(new T.Quaternion().setFromAxisAngle(vec(0,1,0),-a.turn),put)
  carried.lerp(local(a.spot),put)
  carried.y+=.062*sin(pi*put)
 }else{
  const v=ease16(r.speed20()/1.364)
  carried.y+=.009*sin(r.phase19()*tau*2)*v
  carried.x+=.013*cos(r.phase19()*tau)*v
  h.rotation.z+=.019*sin(r.phase19()*tau)*v
 }
 h.position.copy(carried).applyQuaternion(g.quaternion).add(g.position)
 q.shadow.visible=set>.996||station&&put>.996
 let right
 q.scoop20=null
 if(meal)right=bite20(g,q,a,carried)
 const rotate=inv.multiply(h.quaternion)
 q.contacts20=[]
 for(let i=0;i<2;i++){
  const anchor=vec((2*i-1)*.222,.019,.027).applyQuaternion(rotate).add(carried)
  const spoon=right&&i===1?right.reach:0
  if(spoon){
   anchor.lerp(right.point,spoon)
   anchor.y+=.069*sin(pi*spoon)
   anchor.z+=.042*sin(pi*spoon)
  }
  q.contacts20.push(anchor.clone().applyQuaternion(g.quaternion).add(g.position))
  dinnerHands20(g,i,anchor,take,set>.878,spoon,spoon?right.raise:0)
 }
 q.touch20=take;q.carried20=carried;q.shift20=set
}
function eatLens20(cam,g){
 if(!seat?.cafe20||A16.approach||!S.tray20)return
 const a=serving20.run,h=g.scale.y,d=serving20.shown?.scoop20
 const down=d?.raise||0
 const up=clamp(1.237+.548*(h-1)-.064*down,1.176,1.359)
 const ahead=.086+.036*down,side=-.049-.033*down
 cam.position.set(g.position.x+sin(A16.yaw)*ahead+cos(A16.yaw)*side,g.position.y+up,g.position.z-cos(A16.yaw)*ahead+sin(A16.yaw)*side)
 const pitch=clamp(pitch5-.056-.61*(h-1)-.127*down,-1.45,1.36)
 cam.lookAt(cam.position.clone().add(vec(sin(yaw5),Math.tan(pitch),-cos(yaw5))))
}

// Render tiny product studies with the same geometry as the held item.
// Shared readback surface. Never create extra renderers or a network request.
const previews20=new Map()
function smallStudy20(id,source,view,width=232,height=161){
 if(previews20.has(id))return previews20.get(id)
 const n=document.createElement('canvas');n.width=width;n.height=height;n.ariaHidden=true
 const c=n.getContext('2d'),w=new T.Scene()
 const eye=new T.OrthographicCamera(-.5,.5,.5*height/width,-.5*height/width,.01,6)
 const rt=campusResources.target(width,height,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,stencilBuffer:false,format:T.RGBAFormat})
 const prior=renderer.getRenderTarget(),clear=renderer.getClearColor().clone(),alpha=renderer.getClearAlpha()
 const ori=renderer.shadowMap.needsUpdate
 try{
  const item=source()
  w.add(item);w.add(new T.HemisphereLight(0xfffcf6,0xffe0cb,.97))
  const sun=new T.DirectionalLight(0xfff8ea,.67);sun.position.set(2,3,1);w.add(sun)
  view(item,eye)
  eye.updateProjectionMatrix();eye.updateMatrixWorld()
  renderer.shadowMap.needsUpdate=false
  renderer.setClearColor(0x000000,0);renderer.render(w,eye,rt,true)
  const raw=new Uint8Array(width*height*4)
  renderer.readRenderTargetPixels(rt,0,0,width,height,raw)
  const data=c.createImageData(width,height),s=width*4
  for(let j=0;j<height;j++)data.data.set(raw.subarray(j*s,(j+1)*s),s*(height-j-1))
  c.putImageData(data,0,0)
 }finally{
  renderer.setRenderTarget(prior);renderer.setClearColor(clear,alpha)
  renderer.shadowMap.needsUpdate=ori
  rt.dispose()
 }
 previews20.set(id,n)
 return n
}
function mealPreview20(i){
 return smallStudy20('plate.'+i,()=>{
  const {o,steam,shadow}=plate20(i)
  steam.visible=shadow.visible=false
  return o
 },(item,eye)=>{
  eye.position.set(.388,1.161,1.038)
  eye.lookAt(vec(0,.046,0));eye.zoom=1.75
 })
}

const kiosk20={areas:[],sills:[],wall:[],root:null,frame:null}
function shelfRect20(x,z,w,d,h,label,pad=.233){
 const rect=[x-w/2-pad,z-d/2-pad,x+w/2+pad,z+d/2+pad,0,h]
 K20.barriers.push(rect)
 const a={x,z,w,d,h,label,rect}
 kiosk20.areas.push(a)
 return a
}
function cornerShop20(o){
 const shelf=0x205347,brass=0xdcc083,bg=0xefe9d4,trim=0xe3d6ac
 const glass=glass13()
 for(let s of [-1,1]){
  const g=group5(o,s*1.212,0,5.067,s*1.338)
  batch5(g,()=>{
   for(let x of [0,-1.14*s])box(x,1.312,0,.064,2.625,.112,0x9fa99e)
   for(let y of [.103,1.044,2.579])box(-.572*s,y,0,1.129,y===.103?.16:.077,.122,shelf)
   for(let t of [-1,1]){
    rod5(-s*.953,.913,t*.128,-s*.953,1.486,t*.128,.02,brass,12)
    for(let y of [.984,1.412])rod5(-s*.953,y,t*.13,-s*.953,y,0,.017,0x8b6e42,10)
   }
  })
  for(let y of [.594,1.81])face5(g,-s*.568,y,0,1.117,y<1?.836:1.478,glass)
  text5(g,'拉',-.957*s,1.59,.013,.128,.106,'#fff','#225443',0)
  text5(g,'推',-.957*s,1.59,-.013,.128,.106,'#fff','#225443',pi)
 }
 batch5(o,()=>{
  box(0,-.043,0,23.784,.086,9.747,0xb7b8ac)
  box(0,3.998,0,23.834,.123,9.761,bg)
  for(let j=-6;j<=6;j++){
   box(j*1.79,3.917,0,.018,.021,9.85,0xbdbdb0)
   if(j%2===0)for(let z of [-3.164,0,3.108])ceiling5(o,j*1.76,z,1.774,3.765)
  }
  for(let z=-4.48;z<4.8;z+=1.49)box(0,3.915,z,23.832,.014,.021,0xb9b9ae)
  for(let s of [-1,1]){
   const z=s*4.812
   const w=s>0?10.613:23.763
   for(let x of s>0?[-6.544,6.544]:[0]){
    box(x,1.924,z,w,3.834,.117,bg)
    box(x,.62,z-s*.073,w,1.193,.042,0xa6c6b0)
    box(x,.112,z-s*.112,w,.207,.075,shelf)
    box(x,1.229,z-s*.113,w,.056,.065,trim)
    box(x,3.411,z-s*.138,w,.354,.17,shelf)
    box(x,3.235,z-s*.205,w,.039,.048,brass)
   }
   box(s*11.777,1.955,0,.126,3.935,9.711,0xc9d7c9)
   box(s*11.638,3.389,0,.193,.321,9.516,shelf)
   box(s*1.242,1.356,4.869,.107,2.687,.512,0x737b6b)
   box(s*1.194,1.358,4.795,.053,2.678,.368,0xbcc7b9)
  }
  box(0,3.301,4.776,2.61,1.236,.186,bg)
  box(0,2.689,4.83,2.484,.105,.439,shelf)
  box(0,3.31,4.644,2.562,.377,.106,shelf)
 })
}
function kioskFloor20(g){
 const map=painted(1536,640,(a,w,h)=>{
  const rnd=seeded4(10072)
  a.fillStyle='#a29e89';a.fillRect(0,0,w,h)
  for(let z=0;z<10;z++)for(let x=0;x<24;x++){
   const rim=z===0||z===9||x===0||x===23
   const stripe=rim||(z===7&&x!==11&&x!==12)
   a.fillStyle=stripe?'#6c9989':'#ebe5ce'
   a.fillRect(x*64+.38,z*64+.42,63.32,63.33)
   a.fillStyle='rgba(65,57,41,'+(rnd()*.057)+')';a.fillRect(x*64,z*64,64,64)
   for(let k=0;k<50;k++){
    a.fillStyle=k%2?'#6b625f30':'#ffffff59'
    a.fillRect(x*64+62*rnd(),z*64+63*rnd(),rnd()*2,rnd()+.32)
   }
  }
  for(let j=0;j<12;j++){
   const x=64+128*j,y=j%2?204:460
   const f=a.createRadialGradient(x,y,1,x,y,155)
   f.addColorStop(0,'#ffffff2e');f.addColorStop(1,'#ffffff00')
   a.fillStyle=f;a.fillRect(x-156,y-156,312,312)
  }
  for(let j=0;j<4;j++){
   a.save();a.translate(j===1?w:0,j===3?h:0);a.rotate([pi/2,pi/2,0,0][j])
   let d=a.createLinearGradient(0,0,0,j===1||j===2?61:-61)
   d.addColorStop(0,'#34221879');d.addColorStop(1,'#3c251700')
   a.fillStyle=d;a.fillRect(0,-65,j<2?h:w,130)
   a.restore()
  }
  grain5(a,w,h,rnd,7)
 })
 face5(g,0,.0008,.018,23.6,9.759,map,0,-pi*.5)
}
function marketSign20(g,x,y,z,angle,w,h,text,color='#226155',small=''){
 const board=unique('小卖部20.'+text+'.'+small,()=>painted(576,156,(a,w,h)=>{
  a.fillStyle=color;a.fillRect(0,0,w,h)
  a.lineWidth=2;a.strokeStyle='#f6d591';a.strokeRect(6,6,w-12,h-12)
  for(let x of [19,w-19])for(let y of [19,h-19]){
   a.fillStyle='#ece3c2';a.beginPath();a.arc(x,y,3,0,tau);a.fill()
  }
  ink5(a,text,w/2,small?58:82,small?55:72,'#fffce9',501,undefined,600)
  if(small)ink5(a,small,w/2,116,31,'#fbdeb8',507)
 }))
 face5(g,x,y,z,w,h,board,angle)
}
function marketWay20(g){
 const board=(x,y,z,L,name,col,sub)=>{
  const w=L
  const sign=group5(g,x,y,z)
  sign.name=name
  batch5(sign,()=>{
   box(0,0,0,w+.03,w*.269+.039,.093,0x33463c)
   for(let s of [-1,1])rod5(w*.399*s,.213,0,w*.399*s,3.962-y,0,.008,0x574a3e)
  })
  marketSign20(sign,0,0,.048,0,w,w*.269,name,col,sub)
  marketSign20(sign,0,0,-.048,pi,w,w*.269,name,col,sub)
 }
 board(0,2.825,-1.39,2.713,'自 助 结 账','#216459','请使用校园卡')
 for(let i of [-1,1])board(i*4.972,2.841,2.321,2.493,i<0?'食 品 饮 料':'教 材 文 具',i<0?'#a44e2d':'#30576f',i<0?'面包 · 现做小吃 · 热水':'课本 · 笔记本 · 文具')
 marketSign20(g,0,3.312,4.581,pi,1.393,.331,'出 口')
 marketSign20(g,0,3.205,-4.58,0,3.831,.75,'一 中 小 卖 部','#255444')
}
function payDesk20(g){
 const green=0x27675f,trim=0xe3bd84,black=0x25383c
 const x=0,z=-2.114
 const o=group5(g,x,0,z)
 o.name='自助结账区'
 batch5(o,()=>{
  box(0,.449,0,3.718,.898,.792,green)
  box(0,.096,.391,3.766,.163,.101,0x263d3b)
  for(let i=-25;i<=25;i++)box(i*.072,.491,.408,.031,.596,.032,0x31786c)
  for(let y of [.188,.82])box(0,y,.423,3.764,.032,.05,trim)
  box(0,.863,0,3.809,.042,.928,0x82482c)
  box(0,.917,0,3.878,.07,.987,0xce915b)
  box(0,.944,0,3.883,.041,.989,0xeec488)
  box(0,.972,0,1.412,.012,.84,0x3f5a4f)
  box(0,1.015,-.176,.406,.067,.282,black)
  box(0,1.198,-.182,.094,.365,.097,0x48605e)
  box(0,1.404,-.13,.801,.474,.082,black,0,-.097)
  box(0,1.169,-.107,.723,.013,.047,0xb3bbb3)
  box(.346,1.175,-.091,.019,.004,.018,0x96e873)
  box(.521,1.015,.248,.178,.068,.263,black)
  box(.521,1.068,.248,.159,.077,.335,0x687d78,0,.32)
  box(.521,1.101,.257,.13,.024,.303,0x233c37,0,.32)
  for(let j=-1;j<=1;j++)for(let k=0;k<4;k++)box(.521+j*.034,1.108-k*.009,.296+k*.027,.027,.013,.022,k===3?0x7eaf9d:0xdde9db,0,.32)
  box(.521,1.139,.192,.093,.008,.067,0x7ec8b8,0,.32)
  // Receipt printer and a roll of paper.
  box(-.542,1.08,-.169,.237,.196,.283,0xe9e5d9)
  box(-.542,1.177,-.12,.165,.012,.027,black)
  box(-.542,1.217,-.113,.14,.096,.004,0xf9f4e7,0,.21)
  for(let j=0;j<6;j++)box(-.552,1.199+j*.01,-.114+.002*j,.092+.009*sin(j),.002,.004,0x646454,0,.21)
  box(-.542,1.123,-.029,.236,.039,.019,0x4c635e)
  // Red beam along the glass barcode pad.
  box(0,.987,.142,.36,.018,.243,0xa7aca8)
  box(0,.998,.142,.316,.007,.204,0x172b32)
  box(0,1.003,.139,.306,.003,.006,0xcc4538)
  for(let s of [-1,1]){
   const x=1.272*s
   box(x,.968,.012,.865,.017,.759,0x62907d)
   for(let n=-6;n<=6;n++)box(x+.06*n,.978,.012,.002,.003,.756,0x43695d)
  }
  shade5(o,0,.007,0,5.338,1.893,.59)
 })
 const sign=painted(768,426,(a,w,h)=>{
  a.fillStyle='#173e38';a.fillRect(0,0,w,h)
  ink5(a,'一 中 小 卖 部',w/2,108,63,'#f7dfad')
  ink5(a,'欢迎光临',w/2,240,102,'#ecf4dd')
  ink5(a,'选好商品后，在这里结账',w/2,360,32,'#c2e2d8')
 })
 kiosk20.screen=face5(o,0,1.408,-.084,.747,.415,sign,0,-.097)
 marketSign20(o,0,.507,.433,0,1.321,.356,'校 园 卡 自 助 机','#225347')
 shelfRect20(x,z,3.851,.998,1.72,'收银台')
}
// Shop floor coordinates are shared by the physical counter, the route planner
// and the interaction targets. +u runs north along the west wall, +v faces east.
const snackCounter25={front:-10.36,back:-11.703,south:3.477,north:-3.273}
const snackStations25={}
const snackRig25={}
function snackPoint25(u,y,v){
 const [x,z]=K20.world(snackCounter25.front+v,-u)
 return vec(x,K20.base+y,z)
}
for(const [id,kind,z,w] of [['egg','鸡蛋果',2.45,1.8],['noodle','烤冷面',.65,1.8],['bucket','热水桶',-1.21,1.52],['machine','热水机',-2.58,1.16]]){
 const food=id==='egg'||id==='noodle'
 const x=snackCounter25.front-.084,y=food?1.46:1.231
 snackStations25[id]={id,kind,x,y,z,standX:snackCounter25.front+(food?.426:.369),standZ:z+(food?.181:.094),
  yaw:-pi/2,w:.219,h:food?1.684:1.18,d:w,target:snackPoint25(-z,y,-.084)}
}
function snackRoute25(id,from=p){
 const q=snackStations25[id]
 return q?cafeFloor20(K20).route(q.standX,q.standZ,from):null
}
function snackCup25(id){
 const q=snackStations25[id]
 if(!q||!['bucket','machine'].includes(id))return null
 return id==='bucket'?snackPoint25(-q.z-.177,.932,-.161):snackPoint25(-q.z-.073,.984,-.171)
}
function snackHand25(id){
 const q=snackStations25[id]
 if(!q)return null
 if(id==='bucket'){
  const o=snackRig25.ladle
  if(o)return snackPoint25(o.position.x-.123*sin(o.rotation.z),o.position.y+.123*cos(o.rotation.z),o.position.z+.257)
 }
 if(id==='machine')return snackPoint25(-q.z+.098,1.439,(snackRig25.button?.position.z??-.115)+.021)
 return snackPoint25(-q.z,1.065,-.134)
}
// All moving nodes remain attached to the shop, including while it is culled.
// Phase 0 or 1 parks the ladle and closes the valve. No per-frame allocations.
function setSnackScene25(id,phase=0,hideCup=false){
 const a=snackRig25
 if(!a.ladle)return
 const t=clamp(phase,0,1)
 const ramp=(v,w)=>{const x=clamp((t-v)/(w-v),0,1);return x*x*(3-2*x)}
 const jug=id==='bucket',tap=id==='machine'
 const lift=jug?ramp(.14,.34)-ramp(.72,.90):0
 const move=jug?ramp(.25,.44)-ramp(.66,.84):0
 const pour=jug?ramp(.421,.502)-ramp(.612,.683):0
 const press=tap?ramp(.175,.305)-ramp(.746,.822):0
 a.ladle.position.set(-snackStations25.bucket.z+.127-.226*move,1.186+.181*lift,-.322+.161*move)
 a.ladle.rotation.z=1.108*pour
 a.ladleWater.visible=jug&&t>.184&&t<.584
 a.button.position.z=-.115-.018*press
 a.indicator.visible=press>.35
 a.machineCup.visible=!(tap&&hideCup)
 a.bucketCup.visible=!(jug&&hideCup)
 const stream=jug?pour:press
 a.stream.visible=stream>.381
 if(a.stream.visible){
  const q=jug?snackStations25.bucket:snackStations25.machine
  const top=jug?a.ladle.position.y-.046:1.316
  const bottom=(jug?.932:.984)+(hideCup?.081:.162)
  a.stream.position.set(-q.z-(jug?.177:.073),(top+bottom)/2,jug?-.161:-.171)
  a.stream.scale.set(stream,top-bottom,stream)
  sync13(a.stream)
 }
 sync13(a.ladle);sync13(a.button)
}
// Counter and hand models use the same four prototypes. Coordinates below are
// millimetres relative to the grip, converted once when writing the buffers.
function buildSnack25(kind){
 const egg=kind==='鸡蛋果',cold=kind==='烤冷面',sealed=kind==='泡面'
 if(!egg&&!cold&&!sealed&&kind!=='泡好的面')throw new RangeError('未知窗口食品 '+kind)
 const kit=buildSnack25.kit??={models:new Map()}
 if(kit.models.has(kind))return kit.models.get(kind).clone()
 const {sin,cos,PI}=Math,turn=PI*2
 const rand=seeded4(20250312),white=0xffffff
 // A single shared 512² atlas contains cup, paper bowl, lid and seared batter.
 if(!kit.food){
  const c=document.createElement('canvas')
  c.width=c.height=512
  const g=c.getContext('2d'),r=seeded4(4542)
  const fill=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
  function spot(x,y,rx,ry,color,angle=0){
   g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,angle,0,turn);g.fill()
  }
  function print(text,x,y,size,color,width){
   g.font='bold '+size+'px "PingFang SC","Hiragino Sans GB","Heiti SC","Microsoft YaHei",sans-serif'
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.fillText(text,x,y,width)
  }
  fill(0,0,512,512,'#fff')
  const red=g.createLinearGradient(0,0,0,135)
  red.addColorStop(0,'#982919');red.addColorStop(.4,'#ed441e');red.addColorStop(1,'#a11c16')
  fill(0,0,512,136,red)
  function brand(x,y){
   spot(x,y-23,37,12,'#641d18')
   print('凤一小厨',x,y-22,14,'#ffdc8c',58)
   g.save();g.translate(x,y);g.rotate(-.07)
   print('红烧牛肉面',1,10,35,'#802120',158)
   print('红烧牛肉面',0,7,35,'#ffdc71',158)
   print('浓 汤 · 劲 道',0,35,13,'#fff5da',108)
   g.restore()
  }
  for(let y of [8,115,120,123])fill(0,y,512,2,'#ffca57')
  for(let i=0;i<3;i++)brand(256*i,58)
  for(let x of [128,384]){
   fill(x-30,21,60,78,'#ffd794')
   for(let j=0;j<9;j++)fill(x-25,26+j*5,49-r()*12,2,'#97452a')
   for(let j=0;j<18;j++)fill(x-25+j*2.8,76,1+r(),18,'#54201c')
  }
  fill(0,136,512,120,'#fff1d4')
  for(let y of [140,148,238,241,248])fill(0,y,512,y%10?2:5,'#b7371d')
  for(let j=0;j<17;j++){
   const x=j*32
   if(Math.abs(x-256)<85)continue
   spot(x,194,11,11,'#c04023');spot(x,194,8,8,'#fff3d1')
   spot(x,194,4,4,'#c04023')
  }
  print('烤冷面',256,189,41,'#a32c18',146)
  print('现 做  ·  趁 热 吃',256,222,15,'#94452c',120)
  spot(128,384,127,127,'#ad2416')
  spot(128,384,120,120,'#ffd16e')
  spot(128,384,116,116,'#c5361d')
  for(let j=0;j<5;j++){
   g.beginPath()
   for(let k=0;k<=150;k++)g.lineTo(53+k,446+4*j+5*sin(k*.15+j*.38))
   g.strokeStyle='#f7ae51';g.lineWidth=2;g.stroke()
  }
  brand(128,380)
  print('揭 盖 处 ▼',128,480,12,'#fff1bd',84)
  fill(256,256,256,256,'#efb761')
  g.save();g.beginPath();g.rect(256,256,256,256);g.clip()
  for(let i=0;i<145;i++){
   const x=256+r()*256,y=256+r()*256,w=3+14*r(),a=turn*r()
   spot(x,y,w,w*.61,i%2?'#fff2a971':'#a14e1d60',a)
   for(let j=0;j<8;j++)spot(x+12*r()-6,y+7*r()-3,1+3*r(),1+4*r(),i%2?'#ffe29670':'#943d1d4d',a)
  }
  for(let i=0;i<33;i++)spot(256+r()*256,256+r()*256,1+r()*3,.9+2*r(),i%2?"#526435":"#82923e",r()*PI)
  for(let i=0;i<710;i++)spot(256+r()*256,256+r()*256,.7+r(),.4+1.7*r(),i%10?'#77371669':'#49611e',r()*PI)
  g.restore()
  const map=new T.CanvasTexture(c)
  kit.food=new T.MeshPhongMaterial({map,vertexColors:T.VertexColors,side:T.DoubleSide,specular:0x282116,shininess:24})
 }
 const group=new T.Group()
 group.name=kind;group.userData.baseY=egg ? .1 : cold ? .04 : .0575
 // Opaque ingredients share one indexed mesh. Split out only the flexible
 // transparent wrapper and the skewer, which can move independently.
 let pos=[],rgb=[],indices=[],uv=[]
 function surface(cols,rows,sample){
  const start=pos.length/3
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const [x,y,z,color,u=232,v=488]=sample(i/cols,j/rows,i,j)
   pos.push(x*.001,y*.001,z*.001)
   rgb.push(color>>16,(color>>8)&255,color&255);uv.push(u/512,1-v/512)
   if(i&&j){
    const p=start+j*(cols+1)+i
    indices.push(p-cols-2,p-cols-1,p-1,p-1,p-cols-1,p)
   }
  }
 }
 function finish(name,material=kit.food){
  const geo=new T.BufferGeometry()
  const attr=(geo.setAttribute||geo.addAttribute).bind(geo)
  attr('position',new T.Float32BufferAttribute(pos,3))
  attr('color',new T.BufferAttribute(new Uint8Array(rgb),3,true))
  attr('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere()
  const mesh=new T.Mesh(geo,material);mesh.name=name;group.add(mesh)
  pos=[];rgb=[];indices=[];uv=[]
  return mesh
 }
 function revolve(profile,n=32){
  surface(n,profile.length-1,(u,v,i,j)=>{
   const a=(u-.5)*turn,[r,y,color,row]=profile[j]
   return [r*sin(a),y,r*cos(a),color,row===undefined?undefined:2+508*u,row]
  })
 }
 // Flattened spheres for sliced sausage, peppers, egg, oil droplets and seeds.
 function slice(x,y,z,w,h,d,color,a=0,n=6){
  surface(n,4,(u,v)=>{
   const t=(v-.5)*PI,b=u*turn,q=w*sin(b)*cos(t),s=d*cos(b)*cos(t)
   return [x+q*cos(a)-s*sin(a),y+h*sin(t),z+q*sin(a)+s*cos(a),color]
  })
 }
 function herb(x,y,z,a,color){
  surface(2,1,(u,v)=>{
   const q=(u-.5)*8,s=(v-.5)*3.7
   return [x+q*cos(a)-s*sin(a),y+1.8*sin(u*PI)+s*.45,z+q*sin(a)+s*cos(a),color]
  })
 }
 // Curved strands use a frame with its up axis in the plane of the cup.
 function strand(path,r,color,sides=5){
  surface(sides,path.length-1,(u,v,i,j)=>{
   const [x,y,z]=path[j],a=path[Math.max(0,j-1)],b=path[Math.min(path.length-1,j+1)]
   const t=Math.atan2(b[2]-a[2],b[0]-a[0]),h=turn*u
   return [x-sin(t)*cos(h)*r,y+sin(h)*r,z+cos(t)*cos(h)*r,color]
  })
 }
 if(egg){
  // One overlapping sheet, raised lacy edge, crisp centre and torn lettuce.
  surface(38,6,(u,v)=>{
   const a=turn*(u*1.13-.09),R=39+6*u+v*4+1.2*sin(3*a+7*v)+2.3*sin(PI*v)*cos(4*a+3*v)
   return [R*sin(a),-95+v*(184+3*sin(4*a)+1.6*sin(9*a)),R*.81*cos(a),white,258+252*u,510-252*v]
  })
  surface(38,2,(u,v)=>{
   const a=turn*(u*1.13-.09),R=43+6*u+1.2*sin(3*a+7)-v*4
   return [R*sin(a),89+3*sin(4*a)+1.6*sin(9*a)+1.4*sin(PI*v),R*.81*cos(a),v===1?0xb16527:0xffda80]
  })
  surface(30,1,(u,v)=>[44*sin(turn*u)*v,-96+v,35*cos(turn*u)*v,0xc28031])
  surface(4,10,(u,v)=>{
   const a=.25+u*.07,R=45+4*v+1.2*sin(3*a+7*v)+2.3*sin(PI*v)*cos(4*a+3*v)+1.3*sin(PI*u)
   return [R*sin(a),-95+184*v,R*.81*cos(a),u>.7?0xb76b26:0xffdc82]
  })
  slice(0,80,0,42,8,33,0x923b13,0,14)
  slice(11,90,7,14,10,13,0xbc4125,0,12)
  slice(11,98,7,11,3,10,0xee8465,0,12)
  for(let i=0;i<9;i++){
   const t=i*2.4,r=20+rand()*9
   surface(8,3,(u,v)=>{
    const a=t+(u-.5)*1.37,d=r+v*(9+4*cos(17*u+i))
    return [d*sin(a),79+v*(22+6*sin(i+3*u)+3*sin(19*u)),d*.8*cos(a),[0x416125,0x75a029,0x9abd3f,0xc7dc61][Math.round(v*3)]]
   })
  }
  for(let i=0;i<4;i++)surface(6,1,(u,v)=>{
   const x=31*u-25
   return [x,84+v*(24+3*sin(15*u+i)+6*cos(i)),i*5-13+3*sin(u*7)+v*(i-2)*3,v?0xf3ac3b:0x9a4414]
  })
  for(let i=0;i<15;i++)herb(rand()*27-22,93,rand()*29-9,i*2,0x5d7c23)
  finish('葱香鸡蛋饼 · 生菜薄脆')
  // The sleeve is pinched at the base, pleated, then flares open. Both
  // handles loop back into the rim, leaving the top part of the roll exposed.
  const plastic=kit.film??=new T.MeshPhongMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
   opacity:.31,vertexColors:T.VertexColors,shininess:72,specular:0xffffff})
  surface(48,8,(u,v,i,j)=>{
   const a=turn*u,fold=sin(16*a+3*v)+.54*cos(7*a-6*v)
   const R=[16,52,55,53,52,57,55,61,62][j]+fold*(2+v)
   return [R*sin(a),-100+v*(153+7*sin(5*a)+5*cos(3*a)),R*.81*cos(a),j===8||fold>.74?white:fold<-.63?0x929ca6:0xd0e1ef]
  })
  for(const k of [-1,1])surface(18,3,(u,v)=>{
   const a=u*PI
   return [k*(52+13*sin(a)+2*sin(11*a)*v),42-(48+13*v)*sin(a),23*cos(a)+(v-.5)*14*cos(a),v>.5?0xdaedf5:white]
  })
  finish('透明提袋',plastic)
 }else if(cold){
  revolve([[0,-40,0xc4946c],[49,-40,0xf9e4b8],[51,-37,0xf2cda3]])
  revolve([[51,-37,white,253],[73.3,35,white,138]])
  revolve([[73,34,0xf0bc82],[75,36,0xfff7d9],[75,39,0xfff8e4],[73,40,white],[70,38,0xfff5df],[66,23,0xd59553],[0,23,0x882315]])
  // Rolled sheets cut across the grain, chilli oil and scattered coriander.
  function piece(x,y,z,a){
   surface(21,2,(u,v)=>{
    const t=u*turn*1.46,r=5.8+u*7,q=sin(t)*r,s=(v-.5)*24+1.2*cos(3*t)
    return [x+q*cos(a)-s*sin(a),y+r*.79*cos(t),z+q*sin(a)+s*cos(a),v===1||v===0?0xfab747:u<.6?0x9a2912:0xd45816]
   })
  }
  const rolls=[]
  for(let i=0;i<13;i++){
   const a=i*2.4,r=52*Math.sqrt((i+1)/13)
   const xyz=[r*sin(a),34+5*cos(i),r*cos(a)]
   rolls.push(xyz);piece(...xyz,i*1.29)
  }
  for(let j=0;j<6;j++){
   const a=j*2.4,r=25+j*5,x=r*cos(a),z=r*sin(a)
   slice(x,43,z,9,3,12,0xb03019,a,9);slice(x,45,z,7,1.9,10,0xe8844a,a,9)
  }
  for(let j=0;j<51;j++){
   const t=j*2.4,d=rand()*6,[x,y,z]=rolls[j%rolls.length]
   herb(x+d*cos(t),y+7.2,z+d*sin(t),j,[0x86a838,0x487c21,0xffd875,0xb62611,0xffc68b][j%5])
  }
  finish('烤冷面 · 纸碗')
  piece(0,0,0,.43)
  slice(0,0,0,5.2,4.3,12.8,0xc0441f,.43,8)
  herb(-3,10,1,.64,0x42912a)
  surface(7,4,(u,v,i,j)=>{
   const y=[-7,6,122,124,124][j],r=[0,1.7,2.1,1.7,0][j]
   return [r*sin(u*turn),y,r*cos(u*turn),j<2?0xb44916:0xe9bf75]
  })
  const stick=finish('竹签')
  stick.position.set(.012,.049,.007);stick.rotation.set(-.22,0,-.44)
 }else{
  revolve([[0,-57.5,0xc6b598],[52,-57.5,0xfff9df],[54,-54,white],[54,-51,0xcbbb97]])
  revolve([[54,-51,white,133],[69,51,white,2]])
  revolve([[69,51,0xe6cf9f],[72.5,52,0xffedbd],[72.5,55,0xfff6d2],[71,56,white],[67,55,0xfaf4df],[66,53,0xe3cca9],[64,34,0xd3a777],[0,34,0xcf5c11]])
  if(sealed){
   surface(40,2,(u,v)=>{
    const a=turn*u,x=sin(a)*(1-v),z=cos(a)*(1-v)
    return [72*x,57.5-.9*v,72*z,white,128+124*x,384+124*z]
   })
   surface(4,1,(u,v)=>[(u-.5)*(21+11*v),55+2*v,80-12*v,0xffcf4d])
   finish('红烧牛肉面 · 密封盖')
  }else{
   const strands=[]
   for(let i=0;i<11;i++){
    const z=(i-5)*9.3,w=Math.sqrt(54*54-z*z),path=[]
    for(let j=0;j<25;j++){
     const a=j*(.91+.13*sin(i))+i*2.18
     path.push([w*(2*j/24-1),37+2.6*sin(a)+3*cos(i+j*.42),z+4.6*cos(a)+3*sin(i+.38*j)])
    }
    strands.push(path);strand(path,2.1,i%2?0xffce54:0xffdf82,4)
   }
   for(let i=0;i<6;i++){
    const a=i*2.4,r=14+i*6
    slice(r*sin(a),40,r*cos(a),9,4,7,i%2?0x953119:0xb04719,a)
   }
   for(let i=0;i<13;i++){
    const a=i*2.4,r=55+rand()*5
    slice(r*sin(a),34.1,r*cos(a),1+rand()*3,.45,1+rand()*3,0xfe9422,a,5)
   }
   for(let i=0;i<50;i++){
    const a=i*2.4,[x,y,z]=strands[i%strands.length][2+Math.floor(rand()*21)]
    herb(x,Math.max(34,y+.7),z,a,[0x5f952e,0xff731c,0xb4c744,0xffeda8][i%4])
   }
   finish('红烧牛肉面 · 热汤与面条')
  }
 }
 kit.models.set(kind,group)
 return group.clone()
}

function buildSnackScene25(o){
 const zone=snackCounter25,a=snackRig25
 const g=group5(o,zone.front,0,0,pi/2)
 g.name='一中小卖部 · 现做窗口和热水区'
 const y=.932
 const area=shelfRect20((zone.front+zone.back)/2,(zone.north+zone.south)/2,zone.front-zone.back,zone.south-zone.north,2.83,'现做小吃和自助热水')
 K20.hallMap20=null
 if(Array.isArray(S.point)&&S.point.length===5&&S.point.every(Number.isFinite)){
  const [x,h,z,yaw,pitch]=S.point,[u,v]=K20.local(x,z),r=area.rect
  if(Math.abs(h-K20.base)<.27&&u>r[0]&&u<r[2]&&v>r[1]&&v<r[3]){
   const [X,Z]=K20.world(zone.front+.48,v)
   S.point=[X,K20.base,Z,yaw,pitch]
  }
 }
 const green=0x285951,dark=0x283937,light=0xeee5ce,trim=0xe0ba76,red=0xae4228
 const steel=0xacb9b8,chrome=0xdfe6de,shadow=0x697878,black=0x2d3332
 // Tile backsplash, joinery, sliding service sashes and warm task lights.
 batch5(g,()=>{
  box(-.102,1.489,-1.255,6.748,2.965,.107,0xd6d7c9)
  for(let i=-11;i<=11;i++)box(i*.286-.10,1.699,-1.197,.009,1.72,.009,0xa8b2a3)
  for(let j=0;j<9;j++)box(-.102,.896+j*.201,-1.197,6.743,.008,.009,0xb3b8ab)
  box(-.102,.431,-.581,6.731,.844,1.071,green)
  box(-.102,.058,-.55,6.742,.111,1.034,dark)
  for(let i=0;i<12;i++){
   const u=-3.16+i*.555
   box(u,.467,-.034,.518,.623,.029,0x35695f)
   box(u,.467,-.014,.471,.558,.011,green)
   box(u,.677,-.002,.155,.018,.013,trim)
  }
  box(-.102,.858,-.599,6.75,.084,1.182,shadow)
  box(-.102,.91,-.598,6.75,.044,1.199,chrome)
  box(-.102,.891,.005,6.748,.036,.014,steel)
  for(const u of [-3.429,-1.55,.329,3.22]){
   box(u,1.666,-.26,.064,1.48,.074,shadow)
   box(u,1.666,-.219,.018,1.48,.016,chrome)
  }
  for(const u of [-3.429,.329,3.22])box(u,1.652,-.765,.073,1.437,.937,0xd3d7c7)
  box(-.102,2.657,-.588,6.746,.557,1.275,green)
  box(-.102,2.331,-.624,6.749,.102,1.231,shadow)
  for(const h of [2.387,2.916])box(-.102,h,.052,6.748,.028,.042,trim)
  for(const u of [-2.46,-.643,1.122,2.561]){
   box(u,2.276,-.446,1.221,.055,.206,steel)
   box(u,2.241,-.444,1.126,.023,.131,0xfff2c6)
  }
  for(let i=0;i<18;i++){
   const u=-3.25+i*.37
   box(u,2.966,-.496,.365,.062,1.038,i%2?0xe1c890:0x9d412a)
  }
  box(-1.55,2.018,-1.03,3.623,.201,.338,steel)
  box(-1.55,1.903,-.991,3.527,.039,.315,shadow)
  for(let i=-13;i<=13;i++)box(-1.55+i*.125,2.037,-.851,.057,.102,.015,shadow)
  for(const u of [-2.45,-.65]){
   box(u,1.021,-.784,1.251,.171,.724,shadow)
   box(u,1.029,-.411,1.247,.143,.024,steel)
   for(const k of [-1,1]){
    rod5(u+k*.486,1.012,-.419,u+k*.486,1.012,-.366,.044,black,12)
    rod5(u+k*.486,1.035,-.361,u+k*.486,1.046,-.361,.009,trim)
   }
   box(u,.943,-.142,.415,.019,.233,0x926243)
   box(u,.954,-.142,.381,.006,.201,0xf2dfbb)
  }
  // Round crepe iron, a folded edge, an egg and a T-shaped spreader.
  cyl(-2.45,1.124,-.786,.344,.353,.043,black,32)
  cyl(-2.45,1.15,-.786,.294,.293,.009,0xe6b65f,32)
  cyl(-2.48,1.16,-.801,.115,.119,.012,0xffe6a4,20)
  cyl(-2.49,1.177,-.792,.052,.059,.031,0xef9329,14)
  rod5(-2.266,1.174,-.94,-2.248,1.174,-.688,.012,0x996335)
  rod5(-2.255,1.182,-.817,-1.981,1.227,-.874,.011,0xc99959)
  // Flat griddle, noodle sheet with scallions and a broad scraper.
  box(-.65,1.13,-.793,1.12,.053,.617,black)
  box(-.728,1.162,-.81,.444,.012,.338,0xbf7136,.08)
  for(let i=-4;i<=4;i++)box(-.728+i*.042,1.172,-.81,.019,.012,.305,0xdd944d,.08)
  for(let j=0;j<19;j++)box(-.72+sin(j*1.6)*.162,1.182,-.813+cos(j*3.5)*.138,.024,.014,.013,j%3?0x4d8639:0xc44c27,j)
  box(-.321,1.174,-.767,.137,.015,.171,steel,.3)
  rod5(-.309,1.184,-.724,-.202,1.294,-.471,.021,0x80452d)
  for(let i=0;i<4;i++){
   const u=-1.769+i*.136
   cyl(u,1.045,-.853,.049,.052,.214,[0xad3720,0xefc14b,0x86381d,0x94723b][i])
   cyl(u,1.163,-.853,.012,.045,.046,light)
   cyl(u,1.204,-.853,.01,.011,.047,red)
  }
  box(-3.183,1.02,-.692,.207,.158,.21,0xac7944)
  for(let j=0;j<10;j++)rod5(-3.211+(j%4)*.023,1.078,-.718+.026*Math.floor(j/4),-3.226+(j%4)*.04,1.221+.023*sin(j),-.718+.026*Math.floor(j/4),.007,0xe1bf88)
 })
 for(const [id,col] of [['egg','#a03b23'],['noodle','#a03b23']]){
  const q=snackStations25[id],u=-q.z
  marketSign20(g,u,2.648,.057,0,1.754,.473,q.kind,col,id==='egg'?'现摊现做    ¥ 5':'铁板现烤    ¥ 6')
  const sample=buildSnack25(q.kind)
  sample.position.set(u,.958+sample.userData.baseY,-.141)
  g.add(sample)
 }
 marketSign20(g,1.811,2.648,.057,0,2.73,.473,'自 助 热 水','#1b5349','免费接水   ·   当心烫手')
 // A small rack beside the serving windows. The packet itself is the same
 // model used by the player's inventory preview.
 batch5(g,()=>{
  box(-1.55,.978,-.135,.623,.081,.213,0x754432)
  box(-1.55,1.022,-.135,.628,.011,.219,trim)
 })
 for(let k=-1;k<=1;k++){
  const sample=buildSnack25('泡面')
  sample.position.set(-1.55+k*.183,1.029+sample.userData.baseY,-.124)
  g.add(sample)
 }
 text5(g,'桶装泡面  ¥ 4',-1.55,.981,-.024,.507,.079,'#fff0ba','#863923')
 shade5(g,-.102,.004,-.274,7.94,1.764,.49)
 buildHotWater25(g,a)
 setSnackScene25()
}
function buildHotWater25(g,a){
 const steel=0xb1bcb9,silver=0xe3e9e4,edge=0x697676,dark=0x273b3c,red=0xac3128,teal=0x2c6969
 const bucket=-snackStations25.bucket.z,machine=-snackStations25.machine.z
 const steelRim=(u,y,v,r,t,color)=>{
  for(let i=0;i<20;i++){
   const b=tau*i/20,c=tau*(i+1)/20
   rod5(u+r*cos(b),y,v+r*sin(b),u+r*cos(c),y,v+r*sin(c),t,color,6)
  }
 }
 batch5(g,()=>{
  const u=bucket+.127,v=-.322
  // Enamel hot-water bucket with a rolled rim, two bail fittings and a lid.
  cyl(u,1.077,v,.237,.221,.277,0xebebe0,24)
  cyl(u,.951,v,.231,.231,.036,teal,24)
  cyl(u,1.19,v,.24,.24,.022,teal,24)
  cyl(u,1.209,v,.241,.238,.019,edge,24)
  cyl(u,1.219,v,.225,.225,.005,0x82b7c4,24)
  steelRim(u,1.221,v,.235,.009,silver)
  for(let s of [-1,1]){
   box(u+s*.24,1.13,v,.026,.066,.055,edge)
   rod5(u+s*.24,1.127,v,u+s*.194,1.081,v-.185,.009,steel)
   rod5(u+s*.194,1.081,v-.185,u+s*.109,1.073,v-.247,.009,steel)
  }
  rod5(u-.109,1.073,v-.247,u+.109,1.073,v-.247,.016,teal)
  cyl(u-.272,.946,-.865,.234,.232,.027,steel,22)
  cyl(u-.272,.969,-.865,.179,.224,.023,silver,22)
  rod5(u-.318,1.021,-.865,u-.226,1.021,-.865,.015,dark)
  for(let s of [-1,1])cyl(u-.272+.046*s,.998,-.865,.01,.01,.046,dark)
  for(let i=0;i<3;i++){
   const x=.613+.119*i
   cyl(x,1.023,-.418,.047,.037,.168,0xf7e9ce,12)
   for(let j=0;j<=4;j++)cyl(x,1.107+.012*j,-.418,.048,.049,.008,silver,12)
  }
  // Brushed stainless electric water boiler with a recessed nozzle and a drip grid.
  const x=machine-.073
  box(machine,1.345,-.593,.884,.812,.529,steel)
  box(machine,1.765,-.593,.912,.037,.569,silver)
  box(machine,1.222,-.318,.738,.522,.028,edge)
  box(machine,1.224,-.294,.691,.433,.027,dark)
  box(machine,1.526,-.223,.882,.351,.148,steel)
  box(machine,1.521,-.142,.814,.302,.015,teal)
  box(machine,1.586,-.129,.439,.099,.022,dark)
  box(machine,1.431,-.136,.398,.116,.029,silver)
  box(machine,.948,-.209,.829,.035,.332,edge)
  for(let i=-11;i<=11;i++)box(machine+.034*i,.974,-.209,.019,.02,.301,silver)
  for(let k=0;k<6;k++)box(machine+.323,1.583-.031*k,-.13,.112,.013,.016,dark)
  cyl(x,1.34,-.171,.038,.03,.051,silver,14)
  rod5(machine+.098,1.439,-.148,machine+.098,1.439,-.131,.056,dark,16)
  rod5(machine-.103,1.439,-.146,machine-.103,1.439,-.118,.035,0x7cbea1,16)
  for(let s of [-1,1]){
   box(machine+s*.415,1.175,-.303,.053,.399,.108,silver)
   box(machine+s*.399,.938,-.589,.053,.046,.263,dark)
  }
  for(let i=0;i<3;i++)box(machine+.478,1.267+i*.106,-.63,.061,.053,.401,edge)
 })
 text5(g,'热 水',bucket+.127,1.078,-.083,.153,.067,'#bb352b','#f5eddb')
 text5(g,'98 °C',machine,1.589,-.116,.234,.069,'#ebd79d','#172f2d')
 text5(g,'当 心 烫 手',machine,1.235,-.279,.359,.075,'#ffe1ad','#7d3322')
 for(const [u,label] of [[bucket,'热水桶  ·  舀水'],[machine,'热水机  ·  按键接水']]){
  boxPlate25(g,u,label)
 }
 a.button=group5(g,machine+.098,1.439,-.115)
 a.button.name='红色出水键'
 batch5(a.button,()=>{
  rod5(0,0,-.021,0,0,.021,.043,red,18)
  box(0,0,.022,.019,.009,.002,silver)
 })
 a.indicator=group5(g,machine-.103,1.439,-.113)
 batch5(a.indicator,()=>rod5(0,0,0,0,0,.008,.031,0xbaff62,12))
 a.ladle=group5(g)
 a.ladle.name='不锈钢水勺'
 batch5(a.ladle,()=>{
  cyl(0,-.018,0,.076,.045,.046,steel,16)
  steelRim(0,.006,0,.074,.006,silver)
  rod5(0,0,.056,0,.123,.23,.012,edge)
  rod5(0,.123,.21,0,.123,.324,.021,0x8c492f,12)
  rod5(0,.123,.208,0,.123,.215,.022,steel,12)
 })
 a.ladleWater=group5(a.ladle)
 batch5(a.ladleWater,()=>cyl(0,.006,0,.069,.069,.004,0x8bc8d8,16))
 a.stream=group5(g)
 a.stream.name='热水'
 batch5(a.stream,()=>{
  cyl(0,0,0,.011,.008,1,0x9eccdb,9)
  cyl(.005,0,.008,.003,.002,1,0xe2f3f1,6)
 })
 for(const id of ['bucket','machine']){
  const p=snackCup25(id)
  const cup=a[id+'Cup']=group5(g,K20.z-p.z,p.y-K20.base,p.x-K20.x-snackCounter25.front)
  cup.name='保温杯'
  batch5(cup,()=>{
   cyl(0,.092,0,.044,.042,.182,id==='bucket'?0xc98854:teal,16)
   cyl(0,.011,0,.043,.043,.019,edge,14)
   cyl(0,.174,0,.044,.044,.024,silver,16)
   cyl(0,.188,0,.04,.04,.005,dark,16)
   for(const h of [.138,.151])cyl(0,h,0,.045,.045,.005,silver,16)
   cyl(-.128,.014,0,.049,.05,.026,silver,16)
   cyl(-.128,.029,0,.042,.043,.005,dark,16)
  })
 }
}
function boxPlate25(g,x,label){
 batch5(g,()=>box(x,.755,.008,1.047,.211,.029,0xd7bf8d))
 text5(g,label,x,.755,.024,1.014,.189,'#fdf6d2','#224b46')
}

function buildShop20(){
 const b=K20,o=kiosk20.root=group5(b.root)
 b.levels.push(o)
 cornerShop20(o);kioskFloor20(o);marketWay20(o);payDesk20(o)
 const packages=new T.Group()
 shopIslands20(o,packages)
 pantry20(o,packages);shopWalls20(o);buildSnackScene25(o)
 o.add(packStock20(packages))
 o.traverse(item=>{if(item.material===vcol5)item.material=joinery6(b,false)})
 sync13(o)
}

const goods20=[
 // item, price, recovery, printed line, ground, ink, width, height, depth
 ['矿泉水',2,6,'山泉水','#d2eff3','#185777',.075,.214,.075],
 ['酸奶',4,12,'原味发酵乳','#fffce9','#2c5f8e',.068,.132,.064],
 ['鲜牛奶',4,13,'清晨牧场','#faf8ee','#387269',.066,.143,.061],
 ['面包',5,18,'麦香吐司','#ffd896','#82472b',.113,.148,.073],
 ['三明治',8,25,'鸡蛋生菜','#c5d890','#365236',.131,.135,.066],
 ['苹果',3,10,'果园直送','#b83b2d','#fff5c9',.088,.085,.089],
 ['蜜桃果茶',5,11,'蜜桃乌龙','#f6c5a9','#883b25',.072,.203,.072],
 ['海苔脆片',5,15,'一片海苔','#133d3a','#f3d98a',.122,.193,.067],
 ['苏打饼干',4,13,'咸香芝麻','#c4462f','#ffec9b',.128,.164,.063],
 ['横线本',3,0,'读书摘记','#edecdc','#4c706c',.159,.216,.014],
 ['方格本',3,0,'课堂练习','#bbd5da','#2f5065',.159,.216,.014],
 ['便签纸',2,0,'随手一记','#fce098','#9e5b23',.089,.089,.014],
 ['黑色水笔',2,0,'日常书写','#303e45','#fff6d3',.017,.151,.016],
 ['蓝色水笔',2,0,'重点笔记','#274671','#cce3ff',.017,.151,.016],
 ['红色水笔',2,0,'错题订正','#b5352a','#ffe4cf',.017,.151,.016],
 ['铅笔',1,0,'素描与草稿','#e8ba49','#674426',.01,.174,.01],
 ['橡皮',1,0,'擦去笔迹','#f0ede4','#34434d',.046,.029,.018],
 ['直尺',2,0,'辅助画线','#a7cfcd','#164552',.187,.034,.004],
 ...names.map((k,i)=>[k,6,0,'课堂笔记 · 第 '+(i+1)+' 种','#fff','#163937',.204,.275,.026])
]
const numFood20=9,stationeryIndex20=k=>goods20.findIndex(v=>v[0]===k)
function groceryBrand20(i){
 if(i>=18)return materialBook20(goods20[i][0])
 return unique('货品20.'+i,()=>painted(216,288,(a,w,h)=>{
  const [k,,,tip,bg,ink]=goods20[i]
  const dot=(x,y,r,color)=>{a.fillStyle=color;a.beginPath();a.arc(x,y,r,0,tau);a.fill()}
  a.fillStyle=bg;a.fillRect(0,0,w,h)
  if(i>=9){
   a.fillStyle='#ffffff5a';a.fillRect(18,16,180,238)
   a.strokeStyle=ink;a.lineWidth=1.64;a.strokeRect(17,15,182,242)
   a.fillStyle=ink;a.fillRect(0,0,9,h)
   a.globalAlpha=.417;a.lineWidth=.9
   for(let y=111;y<226;y+=14){
    a.beginPath();a.moveTo(29,y);a.lineTo(187,y);a.stroke()
   }
   if(i===10)for(let x=30;x<194;x+=14){
    a.beginPath();a.moveTo(x,111);a.lineTo(x,223);a.stroke()
   }
   a.globalAlpha=1
   ink5(a,k,108,62,38,ink,142,kai,700)
   ink5(a,'凤 城 一 中',108,239,19,ink,152)
   return
  }
  dot(108,246,139,ink+'23')
  a.fillStyle=ink;a.fillRect(0,0,w,37)
  ink5(a,'一 中  ·  课 间',108,21,20,bg,182)
  ink5(a,k,108,86,45,ink,196,kai,800)
  if(i===0||i===1||i===2){
   for(let j=0;j<2;j++){
    a.fillStyle=j?ink:'#8abeb9'
    a.beginPath();a.moveTo(0,208)
    for(let x=0;x<=216;x+=2)a.lineTo(x,(j?187:167)+19*cos(x*.031+j*2)+8*sin(x*.069))
    a.lineTo(218,223);a.lineTo(0,223);a.fill()
   }
   dot(158,145,21,'#f3c15a')
   if(i>0){
    dot(94,182,28,'#fffdf1');dot(105,189,18,ink);dot(116,166,9,ink)
   }
  }else if(i===6||i===5){
   dot(88,172,42,'#fd885d');dot(129,173,43,'#ffaa7a')
   dot(74,155,14,'#ffce83')
   a.beginPath();a.ellipse(131,129,33,13,-.56,0,tau);a.fillStyle='#487243';a.fill()
  }else{
   a.save();a.translate(108,172);a.rotate(-.31)
   for(let j=0;j<3;j++){
    a.fillStyle=['#9b5222','#d79941','#ffe189'][j];a.fillRect(-54+j*7,-31-j*8,97,77)
    a.strokeStyle=ink;a.lineWidth=2;a.strokeRect(-54+j*7,-31-j*8,97,77)
    if(j===2)for(let x=0;x<4;x++)for(let y=0;y<3;y++)dot(-27+x*21,-29+y*21,3.4,i===7?'#354d27':'#d09144')
   }
   a.restore()
  }
  ink5(a,tip,108,254,24,ink,179)
  a.fillStyle=ink;for(let j=0;j<29;j++)a.fillRect(4+j*7.3,275,3,11)
 }))
}
function shelfSticker20(i){
 return unique('价格20.'+i,()=>painted(302,94,(a,w,h)=>{
  const [k,c]=goods20[i]
  a.fillStyle='#fffbe6';a.fillRect(0,0,w,h)
  a.fillStyle='#cf913c';a.fillRect(0,0,7,h)
  ink5(a,k,93,38,37,'#233935',151,undefined,600)
  const r=seeded4(609+i)
  for(let j=0;j<33;j++){
   a.fillStyle='#50493a';a.fillRect(21+j*4.61,69,1+2*r(),14)
  }
  ink5(a,'¥'+c,235,51,52,'#b9301d',103,'Arial',700)
 }))
}
// Measures in real metres. The same package meshes are used on the shelf,
// in hand, at the register and on a classroom desk.
function productShape20(i,rich=false){
 const [name,,,text,bg,col,w,h,d]=goods20[i],m=parseInt(bg.slice(1),16),ink=parseInt(col.slice(1),16)
 const shape=prefab5('货形20.'+i+'.'+rich,o=>{
  const n=rich?24:9
  if(i===0||i===6){
   const body=i===0?0x9bcdd7:0xd99952
   cyl(0,h*.368,0,w*.477,w*.471,h*.726,body,n)
   cyl(0,h*.79,0,.017,w*.481,h*.127,body,n)
   cyl(0,h*.864,0,.016,.016,h*.066,0xe1efe1,n)
   cyl(0,h*.94,0,.018,.018,h*.121,i===0?0x2a85b5:0x86a93d,n)
   cyl(0,h*.381,0,w*.496,w*.49,h*.403,m,n)
   for(let y of (rich?[.05,.09,.13,.16,.618,.656,.695]:[.096,.68]))cyl(0,h*y,0,w*.493,w*.481,.004,i===0?0xd5edea:0xf2c274,n)
   if(rich)for(let j=0;j<18;j++)cyl(.018*cos(j*tau/18),h*.948,.018*sin(j*tau/18),.00095,.00088,.013,i===0?0x5aaec9:0xbecf77,6)
   face5(o,0,h*.382,d*.5,.054,h*.399,groceryBrand20(i))
  }else if(i<3){
   box(0,h*.397,0,w,h*.794,d,m)
   for(let s of [-1,1])box(0,h*.87,s*d*.236,w,.003,d*.597,m,0,s*.633)
   box(0,h*.975,0,w,.014,.006,ink)
   face5(o,0,h*.399,d*.5+.0008,w-.001,h*.799,groceryBrand20(i))
  }else if(i===5){
   const geo=rich?(cache.apple20??=new T.SphereBufferGeometry(1,25,14)):balls[1]
   add(geo,0,.038,0,.043,.038,.043,0xba4324)
   if(rich){
    for(let j=0;j<5;j++)add(balls[1],.016*cos(j*tau/5),.058,.016*sin(j*tau/5),.02,.019,.022,j%2?0xcd4528:0xc2401d)
   }
   rod5(0,.074,0,.006,.091,.006,.0021,0x66361a)
   add(balls[1],-.011,.084,0,.017,.002,.008,0x617936,.131,0,.085)
  }else if(i<9){
   box(0,h*.5,0,w*.937,h*.919,d,m)
   for(let s of [-1,1]){
    box(s*(w*.476),h*.5,.001,.009,h*.88,d*.816,m)
    box(0,h*(.5+s*.477),0,w,h*.049,d*.306,ink)
   }
   face5(o,0,h*.5,d*.5+.0009,w*.94,h*.925,groceryBrand20(i))
   if(rich)for(let j=0;j<31;j++)box((j-15)*w/32,h*.975,d*.158,.001,.006,.001,m)
  }else if(i>=18||i<12){
   box(0,h*.5,0,w*.98,h*.982,d-.002,0xf5f0d8)
   for(let s of [-1,1])box(0,h*.5,s*(d-.001)*.5,w,h,.001,i<12?m:0x34536a)
   box(-w*.496,h*.5,0,.005,h,d,i<12?ink:0x31545c)
   face5(o,0,h*.5,d*.5+.0006,w,h,groceryBrand20(i))
  }else if(i<16){
   cyl(0,h*.555,0,w*.429,w*.445,h*.863,i===15?m:0xe4e7e8,i===15?6:n)
   cyl(0,h*.792,0,w*.489,w*.489,h*.35,m,n)
   cyl(0,h*.992,0,w*.377,w*.377,.005,ink,n)
   cyl(0,h*.064,0,w*.419,.0009,h*.116,i===15?0xe3b079:0x65797f,7)
   cyl(0,.003,0,.0015,.0007,.005,0x253131,6)
   if(i!==15)box(0,h*.756,w*.591,.004,h*.305,.003,m)
  }else if(i===16){
   box(0,h*.5,0,w,h,d,0xefe5d3);box(0,h*.5,0,w*.668,h+.001,d+.002,0x3a7082)
   for(let y of [-1,1])box(0,h*(.5+y*.324),d*.5+.001,.03,.0021,.0011,0xd5964f)
  }else{
   box(0,h*.5,0,w,h,d,m)
   for(let j=0;j<=(rich?90:18);j++){
    const f=rich?j%5?1:2:2
    box(.18*j/(rich?90:18)-.09,h-.003*f,.0025,.001,.006*f,.001,ink)
   }
  }
 })
 shape.name=name
 return shape
}
function storePreview20(i){
 return smallStudy20('sundry20.'+i,()=>productShape20(i,true),(item,eye)=>{
  const [,,,,,,w,h,d]=goods20[i]
  eye.position.set(.64,.673,1.92);eye.lookAt(vec(0,h*.5,0))
  eye.zoom=.902/Math.max(w+.279*d,h+.302*d)
 },186,186)
}

// Consecutive packages share a material. Collapse their little quads and
// their solids once, at shelf construction, and discard the intermediate tree.
function packStock20(o){
 const list=new Map(),V=vec(),N=new T.Matrix3()
 o.updateMatrixWorld(true)
 o.traverse(q=>{
  if(!q.isMesh)return
  const m=q.material
  if(!list.has(m))list.set(m,{parts:[],size:0})
  const a=list.get(m),g=q.geometry
  a.parts.push(q);a.size+=g.index?g.index.count:g.attributes.position.count
 })
 const rack=new T.Group()
 for(const [mat,b] of list){
  const g=new T.BufferGeometry()
  const geom=b.parts[0].geometry.attributes
  for(const k of ['position','normal','uv','color']){
   if(!geom[k])continue
   const size=k==='uv'?2:3
   let data=new Float32Array(b.size*size),at=0
   for(const item of b.parts){
    const q=item.geometry,p=q.attributes[k],ix=q.index
    if(!p)continue
    let n=ix?ix.count:p.count
    if(k==='normal')N.getNormalMatrix(item.matrixWorld)
    if(k==='position'&&item.pickLane20){
     const lane=item.pickLane20
     ;(lane.slices??=[]).push({g,at,n:n*3})
    }
    for(let j=0;j<n;j++){
     const v=ix?ix.array[j]:j
     if(k==='position')V.fromBufferAttribute(p,v).applyMatrix4(item.matrixWorld).toArray(data,at)
     else if(k==='normal')V.fromBufferAttribute(p,v).applyMatrix3(N).normalize().toArray(data,at)
     else{
      data[at]=p.getX(v);data[at+1]=p.getY(v)
      if(size===3)data[at+2]=p.getZ(v)
     }
     at+=size
    }
   }
   g.addAttribute(k,new T.BufferAttribute(data,size))
  }
  rack.add(new T.Mesh(g,mat))
 }
 return rack
}

const stallColors20=[0xb85336,0x32628a,0x235e54]
const productHue20=i=>parseInt(goods20[i][4].slice(1),16)
function shopIslands20(o,packages){
 const rnd=seeded4(2329),wood=0xd2a162,trim=0xe5c287
 for(let side of [-1,1])for(let row of [-1,1]){
  const x=5.91*side,z=1.413*row,cat=side<0?0:row>0?1:2
  const sign=stallColors20[cat],label=side<0?(row>0?'面包和饮品':'零食和水果'):row>0?'书写文具':'学科教材'
  const g=group5(o,x,0,z)
  const a=shelfRect20(x,z,5.398,.825,1.612,label)
  g.name=label
  batch5(g,()=>{
   box(0,.093,0,5.232,.184,.728,0x4b4741)
   box(0,.193,0,5.367,.102,.779,wood)
   box(0,.894,0,5.374,1.378,.026,0x967454)
   for(let x of [-2.664,-.89,.89,2.664]){
    box(x,.881,0,.046,1.422,.796,trim)
    for(let y=.33;y<1.46;y+=.11)for(let s of [-1,1])box(x,y,s*.401,.015,.044,.008,0x6c593f)
   }
   for(let y of [.228,.676,1.124,1.566]){
    box(0,y,0,5.348,.038,.811,trim)
    for(let t of [-1,1]){
     box(0,y-.015,t*.408,5.34,.094,.017,sign)
     box(0,y+.028,t*.408,5.34,.013,.026,0xf6dbb5)
    }
   }
   for(let s of [-1,1]){
    box(s*2.689,.899,0,.029,1.41,.831,sign)
    box(s*2.707,1.117,0,.009,.79,.714,0xffebca)
    for(let k of [-1,1])box(s*2.704,.345+k*.029,0,.008,.016,.78,trim)
    shopPoster20(g,s*2.716,1.117,0,s*pi/2,.682,.742,cat,side<0&&row<0)
   }
   shade5(g,0,.003,0,8.357,1.693,.67)
   for(let x of [-1.95,-.7,.7,1.95])shade5(g,x,.002,0,2.876,1.569,.58)
  })
  for(let t of [-1,1])for(let bay=-1;bay<=1;bay++)for(let level=0;level<3;level++){
   const i=cat*9+(1+bay)*3+(2-level)
   const px=x+bay*1.78,y=.248+.448*level,pz=z+t*.342,h=goods20[i][7]
   const section=group5(packages,px,y,pz,t<0?pi:0)
   const lane={a,i,x:px,y,z:pz,t,cat,w:1.717,h:.421,openZ:z+t*.425}
   kiosk20.sills.push(lane)
   face5(section,0,-.032,.077,.309,.092,shelfSticker20(i))
   const count=i>=18?5:i>=16?6:i>=12?14:i>=9?6:i===0||i===6?8:10
   const step=i>=18?.279:i>=16?.233:i>=12?.101:i>=9?.239:i===0||i===6?.191:.15
   const m=productHue20(i)
   const offset=i>=12&&i<=15?.046:i===16||i===17?.069:i>=9?.004:0
   const bundle=(j,w)=>{
    box(j,.068,-.187,w,.134,.251,0x9d774f)
    box(j,.145,-.184,w,.018,.246,0xc39867)
   }
   batch5(section,()=>{
    if(i<9){
     for(let j of [-1,0,1]){
      bundle(j*.536,.523)
      box(j*.536,.076,-.068,.307,.048,.023,m)
     }
     if(i===5)for(let j=0;j<8;j++){
      const u=(j-3.5)*.188
      add(balls[1],u,.184,-.142,.069,.05,.067,j%2?0xb1422d:0xdb512d)
     }
    }else if(i>=12&&i<=17){
     for(let j=-1;j<=1;j++){
      const u=j*.535
      bundle(u,.501)
      box(u,.198,-.162,.481,.096,.212,m)
      box(u,.264,-.162,.481,.029,.217,m)
      box(u,.226,-.054,.099,.041,.011,0xf7eac9)
      box(u,.04,-.01,.528,.076,.143,0xd2a06b)
      for(let k=0;k<3;k++)box(u+k*.026,.038,.064,.009,.045,.006,0x684837)
     }
    }else{
     const n=i>=18?14:20
     for(let j=0;j<n;j++){
      const dx=(j-(n-1)*.5)*(1.643/n)
      const color=i>=18?[0x326f7b,0xa64035,0xcb8639,0x38734c][(i+j)%4]:m
      box(dx,h*.521,-.153,1.58/n,h,.167,color)
      box(dx,h+.003,-.146,1.45/n,.011,.152,0xe9dec7)
      for(let n of [.32,.75])box(dx,h*n,-.069,1.32/(i>=18?14:20),.012,.005,0xffe9bc)
     }
    }
   })
   const mid=count>>1
   for(let j=0;j<count;j++){
    const u=(j-(count-1)*.5)*step
    if(j!==mid&&rnd()<.105)continue
    const shape=productShape20(i)
    const pz=i>=12&&i<=17?.031:0
    fix5(section,shape,u+.008*(rnd()-.5),offset,pz+.016*(rnd()-.5),(rnd()-.5)*.156)
    if(i>=9)shape.rotation.x=-.137
    if(i>=12&&i<16)shape.rotation.z=.25*(rnd()-.5)
    if(j===mid){
     shape.traverse(q=>{if(q.isMesh)q.pickLane20=lane})
     lane.fx=px+t*shape.position.x
     lane.fz=lane.z+t*shape.position.z
     lane.fy=y+offset+goods20[i][7]*.54
    }
   }
  }
 }
}
function shopPoster20(parent,x,y,z,angle,w,h,cat,sub=false){
 const mat=unique('货柜海报20.'+cat+'.'+sub,()=>painted(330,370,(a,W,H)=>{
  const col=['#ac432d','#1d5c84','#29635a'][cat]
  a.fillStyle='#fff2d8';a.fillRect(0,0,W,H)
  ink5(a,sub?'来点甜的':cat===0?'课间十分钟':cat===1?'落笔生花':'今天读哪本',W/2,53,42,col,302,kai,700)
  a.fillStyle=['#efbf66','#80babf','#d6b254'][cat]
  a.beginPath();a.arc(165,194,97,0,tau);a.fill()
  const index=sub?6:[3,10,18][cat]
  a.save();a.translate(167,196);a.rotate(-.223)
  a.fillStyle='#50382859';a.fillRect(-43,-62,115,151)
  a.drawImage(groceryBrand20(index).map.image,-54,-71,108,142)
  a.restore();a.fillStyle=col;a.fillRect(0,312,W,58)
  ink5(a,['食品 · 饮料','文具 · 笔记本','高中 · 全九科'][cat],W/2,341,29,'#fff9e0')
 }))
 face5(parent,x,y,z,w,h,mat,angle)
}

// The back wall is the cold cabinet and the school's open textbook display.
function pantry20(o,pack){
 const chrome=0xc5d0c7,frame=0x223934
 const wall=group5(o,-6.427,0,-4.249)
 const cool=shelfRect20(-6.427,-4.249,6.262,.791,2.572,'冷藏区')
 const stock=group5(pack,-6.427,0,-4.249)
 const pane=unique('冷柜20',()=>painted(158,499,(a,w,h)=>{
  const f=a.createLinearGradient(0,0,w,h)
  for(const [k,v] of [[0,.146],[.32,.109],[.34,.22],[.44,.23],[.441,.077],[.79,.079],[.811,.171],[.84,.168],[.851,.047],[1,.13]])
   f.addColorStop(k,'rgba(161,246,252,'+v+')')
  a.fillStyle=f;a.fillRect(0,0,w,h)
 },true))
 pane.depthWrite=false
 batch5(wall,()=>{
  box(0,1.282,-.319,6.22,2.564,.157,0x497d84)
  box(0,.181,0,6.24,.341,.78,frame)
  box(0,2.38,0,6.24,.323,.78,0xf4eee3)
  for(let i=0;i<4;i++){
   const x=(i-1.5)*1.545
   box(x,.163,.392,1.517,.227,.02,0x334b51)
   box(x+.435,.17,.407,.348,.181,.018,0x18222c)
   for(let j=-11;j<13;j++)box(x-.22+j*.037,.162,.413,.014,.147,.011,0x1e292b)
   for(let s of [-1,1]){
    const u=x+s*.751
    box(u,1.284,0,.059,1.885,.757,chrome)
    box(u,1.284,.374,.075,1.915,.062,frame)
    box(u-s*.059,1.284,.061,.029,1.842,.039,0xc6f7eb)
    const mid=x+s*.375
    if(s>0){
     face5(wall,mid,1.275,.363,.717,1.807,pane)
     box(mid,1.281,.41,.026,1.794,.038,0xa5c7ba)
     rod5(x+s*.091,.861,.464,x+s*.091,1.391,.464,.018,0xdce5df)
     for(let y of [.882,1.37])box(x+s*.091,y,.42,.028,.034,.098,chrome)
    }
   }
   box(x,1.286,.373,.054,1.937,.062,frame)
   for(let j=0;j<6;j++){
    let y=.365+.363*j
    box(x,y,0,1.518,.023,.591,0xc8dad9)
    box(x,y,.301,1.522,.069,.034,0xaccac7)
    box(x,y+.019,.323,1.522,.014,.014,0xe7fbeb)
   }
   const sku=[0,6,1,2][i]
   for(let j=0;j<5;j++){
    const y=.381+.363*j,k=j===1?(i<2?6:2):j===3?(i<2?0:1):sku
    const color=[0x89c2c4,0x5c97bf,0x66957f][k]||0xea9569
    for(let q=-6;q<=6;q++){
     const u=x+q*.108,h=goods20[k][7]
     box(u,y+h*.411,-.091,.091,h*.813,.194,color)
     box(u,y+h*.466,.013,.084,h*.624,.023,0xd7e9de)
     if(q&&q!==-3&&!(q===3&&j===1)){
      const lite=k>0&&k<3
      box(u,y+h*.434,.212,.078,h*.865,.074,lite?0xfaf3dc:color)
      box(u,y+h*.943,.212,.046,.024,.043,lite?color:0x9fc656)
      face5(stock,u,y+h*.427,.251,.075,h*.807,groceryBrand20(k))
     }
    }
    face5(stock,x-.442,y-.019,.325,.185,.058,shelfSticker20(k))
    const lane={a:cool,x:x-6.427,y,z:-3.981,t:1,cat:0,i:k,w:1.436,h:.354,openZ:-3.872,fx:x-6.751,fy:y+goods20[k][7]*.54,fz:-4.037,cold:true,column:i}
    kiosk20.sills.push(lane)
    const here=fix5(stock,productShape20(k),x-.324,y,.212)
    here.traverse(p=>{if(p.isMesh)p.pickLane20=lane})
   }
   marketSign20(wall,x,2.383,.401,0,1.503,.288,goods20[sku][0],i<2?'#285870':'#22655d')
   text5(wall,'4 °C',x+.431,.173,.421,.214,.077,'#96fff4','#102628')
  }
  for(let y of [.348,2.216])box(0,y,.367,6.224,.081,.087,frame)
  shade5(wall,0,.003,.126,9.873,2.22,.603)
 })
 kiosk20.sliders=[]
 for(let i=0;i<4;i++){
  const door=group5(wall,0,0,0),x=(i-1.5)*1.545
  face5(door,x-.375,1.275,.372,.717,1.807,pane)
  batch5(door,()=>{
   box(x-.375,1.281,.41,.026,1.794,.038,0xa5c7ba)
   rod5(x-.091,.861,.464,x-.091,1.391,.464,.018,0xdce5df)
   for(let y of [.882,1.37])box(x-.091,y,.42,.028,.034,.098,chrome)
   box(x-.719,1.271,.373,.024,1.783,.026,0x284340)
  })
  kiosk20.sliders.push(door)
 }
 const right=group5(o,6.33,0,-4.295)
 const shelves=shelfRect20(6.33,-4.295,6.617,.552,2.5,'教材试读')
 batch5(right,()=>{
  box(0,1.232,-.24,6.571,2.455,.104,0x774932)
  box(0,.34,.031,6.575,.672,.464,0x61442e)
  for(let j=0;j<9;j++){
   const u=(j-4)*.727
   box(u,.359,.261,.709,.582,.031,0xb88050)
   box(u,.406,.288,.152,.031,.035,0x543d2c)
   box(u,.191,.28,.27,.092,.016,0xe0c188)
   const i=j+18
   fix5(pack,productShape20(i),6.33+u,.706,-4.159).rotation.x=-.157
   for(let l=-1;l<=1;l++)for(let t of [-1,1]){
    const x=u+t*(.221+l*.067)
    box(x,.839,.048,.064,.245+.009*l,.247,[0x568787,0xebd8ac,0xa6482f][l+1])
    box(x,.927,.173,.052,.031,.008,0xedd4a4)
   }
   const f=group5(right,u,1.633,0)
   face5(f,0,0,.131,.632,.848,materialBook20(names[j]))
   text5(f,'点此试读',0,-.497,.236,.477,.128,'#fff4d8','#4f3525')
   kiosk20.wall.push({i,x:u+6.33,z:-4.122})
  }
  for(let i=0;i<=9;i++)box((i-4.5)*.727,1.489,.024,.026,1.65,.452,0xddaa6d)
  for(let y of [.671,1.027,2.148,2.485])box(0,y,.03,6.641,.061,.51,0xf6c58c)
  box(0,2.315,.074,6.617,.305,.411,0x734629)
  for(let j=-1;j<=1;j++)marketSign20(right,2.184*j,2.318,.281,0,1.971,.276,['语 数 外','理 化 生','政 史 地'][j+1],'#724324')
  shade5(right,0,.004,.179,10.166,2.113,.615)
 })
}
function shopWalls20(o){
 // Small chalk posters and wooden advertising rails.
 const poster=(n,title,sub,art,fg,bg)=>{
  const m=unique('店铺墙报20'+n,()=>painted(462,650,(a,w,h)=>{
   a.fillStyle=bg;a.fillRect(0,0,w,h)
   a.strokeStyle=fg;a.lineWidth=2;a.strokeRect(11,11,440,628)
   ink5(a,'凤 城 一 中    /    小 卖 部',231,61,23,fg,368)
   ink5(a,title,231,142,65,fg,383,kai,700)
   for(let i=-1;i<=1;i++){
    a.save();a.translate(231+i*98,354+Math.abs(i)*25);a.rotate(.226*i)
    a.fillStyle='#1733382e';a.fillRect(-67,-93,158,209)
    a.drawImage(groceryBrand20(art+(i+1)%3).map.image,-77,-104,153,204)
    a.restore()
   }
   ink5(a,sub,231,546,32,fg,397,undefined,600)
   ink5(a,'·    F C  1    ·',231,609,20,fg,368)
   grain5(a,w,h,seeded4(26+n),11)
  }))
  return m
 }
 const ads=[
  ['课间加餐','给肚子留一点空位',3,'#873c2a','#f2cb85'],
  ['记下一笔','把今天的灵感装进书包',9,'#245e58','#d4ede0'],
  ['刚好到站','歇一会，再出发',0,'#225878','#d4ecf6'],
  ['纸上远行','试读区 · 书柜前翻一翻',18,'#793c25','#ffe1ab']
 ].map((v,i)=>poster(i,...v))
 for(let s of [-1,1]){
  const front=group5(o,s*6.416,0,4.544,pi)
  const side=group5(o,s*11.493,0,0,-s*pi*.5)
  if(s<0){side.position.set(-11.442,1.696,-1.85);side.scale.set(.216,.216,1)}
  batch5(front,()=>{
   for(let j=-1;j<=1;j++){
    const x=j*2.74
    box(x,2.041,.005,1.085,1.502,.065,0x7e6140)
    face5(front,x,2.041,.042,1.021,1.443,ads[s<0?j===0?0:2:j===0?3:1])
    for(let t of [-1,1])rod5(x+t*.383,2.76,0,x+t*.324,3.333,0,.008,0xb7ab8d)
   }
  })
  batch5(side,()=>{
   box(0,1.523,-.038,6.992,2.277,.141,0xba8245)
   box(0,1.534,.038,6.884,2.147,.049,0x24433a)
   for(let j=-2;j<=2;j++)face5(side,j*1.286,1.51,.069,1.104,1.558,ads[(j+2+(s===1?1:0))%4])
   for(let j of [-1,1])box(0,1.514+j*1.125,.074,7,.039,.069,0xe0bb72)
  })
 }
}

// One local basket. Prices come from the shelf at the moment of payment,
// never from JSON. A pending reach is transient and cannot be charged twice.
const shopping20={run:null,cart:null,ticket:null,screen:'',home:0,stamp:0}
const shopCategories20=['食品饮料','文具','教材']
for(const [name,c,n] of goods20.slice(0,numFood20))products[name]=[c,n]
const basketLimit20=6
const basket20=()=>(S.basketItems20||[])
const basketCost20=(list=basket20())=>list.reduce((a,i)=>a+goods20[i][1],0)
const stockKind20=i=>i>=18?2:i>=9?1:0
const productName20=i=>i>=18?'《'+goods20[i][0]+'》':goods20[i][0]
const basketText20=()=>basket20().length+' 件　/　¥ '+basketCost20()
function validShop20(d,plain){
 const indices=k=>Array.isArray(k)&&k.length<=basketLimit20&&k.every(i=>Number.isInteger(i)&&i>=0&&i<goods20.length)
 if(d?.basketItems20!=null&&!indices(d.basketItems20))return false
 const q=d?.ticket20
 if(q!=null&&(!plain(q)||!indices(q.items)||!q.items.length||![q.n,q.balance,q.day,q.time].every(v=>Number.isSafeInteger(v)&&v>=0)||!q.n||q.time>=1440))return false
 if(!plain(d?.bag)||!Object.entries(d.bag).every(([k,v])=>(stationeryIndex20(k)>=0||snackItem25(k))&&Number.isSafeInteger(v)&&v>=0))return false
 return true
}
function latest20(){
 const q=S.ticket20
 if(!q)return
 panel('一中小卖部','校园卡小票　/　最近一笔自助消费')
 const bill=node('article',null,body,'bill20')
 const stamp='第 '+q.day+' 天　'+String(Math.floor(q.time/60)).padStart(2,'0')+'∶'+String(q.time%60).padStart(2,'0')
 node('small',stamp+'　　№ '+String(q.n).padStart(5,'0'),bill)
 const line=(a,b,bold=false)=>{
  const r=node('div',null,bill,bold?'sum20':'')
  node('span',a,r);node('strong',b,r)
 }
 for(const i of new Set(q.items)){
  const count=q.items.filter(v=>i===v).length
  line(productName20(i)+'　× '+count,'¥ '+(count*goods20[i][1]))
 }
 line('共 '+q.items.length+' 件　合计','¥ '+basketCost20(q.items),true)
 line('当时卡内余额','¥ '+q.balance)
 const code=node('canvas',null,bill)
 code.width=336;code.height=38
 const g=code.getContext('2d'),rnd=seeded4(q.n+q.day*24+q.time)
 g.fillStyle='#43483b'
 for(let k=0;k<96;k++)g.fillRect(k*3.5,0,.72+rnd()*2.3,38)
 node('small',['窗外的云，今天像一本打开的书。','课间十分钟，记得抬头看一看。','书包里的苹果，留给下个课间。','小卖部西墙有热水桶和热水机。','试读书柜在小卖部右手边。','回教室时，顺手浇一浇窗边的绿植。'][q.n%6],bill)
 main('查看书包',bag)
 if(inside5===K20){
  button('继续逛逛',()=>shop20(shopping20.home))
  button('走到店门外',exitShop20)
 }
}
// Hot snacks are paid at the window. They never enter the unpaid self-service basket.
const snacks25={
 '鸡蛋果':{cost:5,energy:26,pack:'塑料袋装',id:'egg'},
 '烤冷面':{cost:6,energy:28,pack:'小纸碗装',id:'noodle'},
 '泡面':{cost:4,energy:0,pack:'桶装 · 需要热水',id:'noodle'},
 '泡好的面':{energy:24,pack:'热腾腾的桶面'}
}
const snackItem25=k=>Object.prototype.hasOwnProperty.call(snacks25,k)
const snackWater25=id=>id==='bucket'||id==='machine'
const snackModels25=new Map()
let bite25=null,servingCup25=null
function snackMenu25(id='egg'){
 const q=snackStations25[id],water=snackWater25(id),atShop=inside5===K20
 panel(water?q.kind:'现做小吃','一中小卖部　/　饭卡 ¥ '+S.cash+'　/　热水 '+(S.hot19||0)+' 杯')
 if(water){
  const action=id==='bucket'?'拿勺舀水':'按开关接水'
  main(action,()=>orderSnack25(id),'免费　·　保温杯 '+(S.hot19||0)+' / 3')
  if(S.bag['泡面'])button('直接给泡面接水',()=>orderSnack25(id,'泡面'),action+'　·　消耗 1 桶泡面')
  else button('去买桶装泡面',()=>snackMenu25('noodle'),'窗口有售　·　¥ 4')
  if(S.hot19)button('喝一口热水',drink19,'体力 +5')
  button(id==='bucket'?'换用热水机':'换用热水桶',()=>snackMenu25(id==='bucket'?'machine':'bucket'))
 }else{
  const list=id==='noodle'?['烤冷面','鸡蛋果','泡面']:['鸡蛋果','烤冷面','泡面']
  const grid=node('div',null,body,'shopGrid20 snackGrid25')
  for(const [i,k] of list.entries()){
   const meal=snacks25[k]
   const card=button(k+'　¥ '+meal.cost,()=>orderSnack25(meal.id,k),meal.pack,'stock20',grid)
   const image=smallStudy20('snack.'+k,()=>buildSnack25(k),(item,eye)=>{
    eye.position.set(.42,k==='烤冷面'?1.32:.83,1.81);eye.lookAt(vec(0,k==='鸡蛋果'?.012:k==='泡面'?0:.018,0))
    eye.zoom=k==='鸡蛋果'?3.78:4.65
   },192,192)
   card.prepend(image)
  }
  p14('到窗口取餐时扣款。可以趁热吃，也可以放进书包。')
  const r=row()
  button('热水桶',()=>snackMenu25('bucket'),'勺子舀水','',r)
  button('热水机',()=>snackMenu25('machine'),'按键接水','',r)
 }
 if(S.bag['泡面']&&S.hot19)button('用保温杯泡面',()=>prepareSnack25(),'消耗 1 杯热水')
 if(S.bag['泡好的面'])button('吃泡好的面',()=>eatSnack25('泡好的面'),'体力 +24')
 button(atShop?'继续逛货架':'返回小卖部',()=>shop20(0,!atShop))
}
function snackInBag25(k){
 const meal=snacks25[k]
 if(!S.bag[k]||!meal)return bag()
 panel(k+'　× '+S.bag[k],'我的书包　/　'+meal.pack)
 if(k==='泡面'){
  if(S.hot19)main('用保温杯泡面',prepareSnack25,'消耗 1 杯热水　·　还有 '+S.hot19+' 杯')
  else p14('到小卖部接水，或使用教学楼水房的热水。')
  for(const [id,label] of [['bucket','去热水桶舀水泡面'],['machine','去热水机接水泡面']]){
   button(label,()=>orderSnack25(id,'泡面'),'小卖部　·　免费热水')
  }
 }else main('趁热吃',()=>eatSnack25(k),'体力 +'+meal.energy)
 button('放回书包',close)
}
function eatSnack25(k){
 const meal=snacks25[k]
 if(!meal?.energy||!(S.bag[k]>0)||veil.hidden)return
 bookCount(k,-1);S.energy=Math.min(100,S.energy+meal.energy)
 close();play16('吃东西',3.4)
 bite25={kind:k,at:clock}
 store('吃了'+k+'　·　体力 '+S.energy)
}
function prepareSnack25(){
 if(veil.hidden||!(S.hot19>0)||!(S.bag['泡面']>0))return
 S.hot19--;bookCount('泡面',-1);bookCount('泡好的面',1)
 store('泡面已泡好　·　还剩 '+S.hot19+' 杯热水')
 snackInBag25('泡好的面')
}
function orderSnack25(id,item=null){
 if(shopping20.run||!snackStations25[id])return
 const water=snackWater25(id)
 if(water){
  if(item&&!(S.bag['泡面']>0))return notify('先买一桶泡面吧')
  if(!item&&S.hot19>=3)return notify('保温杯已满，可以直接用杯里的热水泡面。')
 }else if(!snacks25[item]?.cost||S.cash<snacks25[item].cost)return notify('饭卡余额不足，请到食堂北门充值。')
 if(inside5!==K20)return enterShop20(false,{id,item})
 const q=snackStations25[id],path=snackRoute25(id)
 if(!path)return notify('请往过道中央走一步再试。')
 const name=water?(id==='machine'?'按开关接水':'拿勺舀水')+(item?'泡面':''):'买'+item
 startShop20({name,path,snack:id,item,target:q.yaw,duration:water?2.65:1.68})
}
function clearSnack25(){
 setSnackScene25()
 if(servingCup25)servingCup25.visible=false
}
function serveSnack25(a){
 if(!a||shopping20.run!==a||a.done||inside5!==K20||a.path.length||a.t<a.duration)return false
 const water=snackWater25(a.snack),k=a.item
 if(water){
  if(k){
   if(!(S.bag['泡面']>0))return false
   bookCount('泡面',-1);bookCount('泡好的面',1)
  }else{
   if(S.hot19>=3)return false
   S.hot19=(S.hot19||0)+1;progress19(0)
  }
 }else{
  const meal=snacks25[k]
  if(!meal?.cost||S.cash<meal.cost)return false
  S.cash-=meal.cost;bookCount(k,1)
 }
 a.done=true
 fx15(water?648:1240,water?442:1235,.13,.05)
 store(water?(k?'泡面已泡好':'保温杯　'+S.hot19+' / 3'):'已付 ¥ '+snacks25[k].cost+'　·　饭卡余额 ¥ '+S.cash)
 return true
}
function tickSnack25(a,turn){
 const phase=clamp(a.t/a.duration,0,1),water=snackWater25(a.snack)
 turn(a.target,water?-.48:-.28)
 setSnackScene25(a.snack,phase,water&&!!a.item)
 if(water&&a.item){
  if(!servingCup25){servingCup25=buildSnack25('泡好的面');scene.add(servingCup25)}
  servingCup25.visible=true
  servingCup25.position.copy(snackCup25(a.snack))
  servingCup25.position.y+=servingCup25.userData.baseY
  sync13(servingCup25)
 }
 if(phase>=1){
  if(a.snack==='machine'&&innerHeight>innerWidth){
   // Frame the control above the cup in a narrow first-person portrait view.
   const point=snackHand25(a.snack)
   yaw5=Math.atan2(point.x-p.x,p.z-point.z)
  }
  const ok=serveSnack25(a)
  stopShop20(true)
  if(!ok)return notify('物品或余额有变化，请重新选择。')
  if(!a.item)return snackMenu25(a.snack)
  snackInBag25(water?'泡好的面':a.item)
 }
}
function snackPose25(g,state){
 const r=g.rig16,a=shopping20.run
 if(a?.snack&&!a.path.length&&a.t>0){
  const t=clamp(a.t/a.duration,0,1)
  const reach=ease16(t/.17)*(1-ease16((t-.82)/.18))
  const goal=snackHand25(a.snack).sub(g.position).applyQuaternion(g.quaternion.clone().inverse()).divide(g.scale)
  reach20(g,1,goal,reach)
  r.head.rotation.x-=.19*reach
 }
 if(!bite25)return
 const k=bite25.kind,age=clock-bite25.at
 if(age>=3.4||A16.action!=='吃东西'){
  const old=snackModels25.get(k)
  if(old)old.visible=false
  bite25=null
  return
 }
 let model=snackModels25.get(k)
 if(!model){model=buildSnack25(k);snackModels25.set(k,model)}
 const prop=r.props.food
 for(const item of snackModels25.values())item.visible=false
 model.visible=prop.visible&&state==='吃东西'
 if(!model.visible)return
 prop.visible=false
 if(model.parent!==prop.parent)prop.parent.add(model)
 const joint=r.joints[1]
 const raise=.5-.5*cos(age*4.1)
 const aim=vec(.181-.124*raise,1.155+.285*raise,-.368+.121*raise)
 reach20(g,1,aim,1)
 model.position.copy(prop.position)
 // Counterrotate the elbow so the paper bowl remains upright between bites.
 model.quaternion.copy(joint.arm.quaternion).multiply(joint.elbow.quaternion).inverse()
 model.rotateX((k==='鸡蛋果'?-.37:.09)*raise)
}

function shopBag20(){
 for(const k of Object.keys(snacks25))if(S.bag[k]>0)button(k+'　× '+S.bag[k],()=>snackInBag25(k),k==='泡面'?'接水泡面':snacks25[k].pack+' · 食用')
 if(basket20().length)button('暂放在小卖部的购物篮',()=>cart20(),basketText20()+' · 未结账')
 if(S.ticket20)button('小卖部购物小票',latest20,'第 '+S.ticket20.day+' 天　·　¥ '+basketCost20(S.ticket20.items))
}
function shelfPlace20(){
 const [x,z]=K20.local(p.x,p.z)
 if(Math.abs(x)<2.551)return z<-.331?-1:shopping20.home
 return x<0?0:z<.013?2:1
}
function shop(){
 if(inside5===K20){
  const tab=shelfPlace20()
  if(tab<0)return cart20()
  return shop20(tab)
 }
 shop20(0,true)
}
function shop20(tab=0,quick=false){
 const dist=inside5===K20
 if(dist)quick=false
 shopping20.home=tab
 panel(quick?'一中小卖部':shopCategories20[tab],'校园卡　¥ '+S.cash+'　/　'+(quick?'门口快购':'店内自选'))
 if(quick){
  main('走进小卖部',enterShop20,basket20().length?'有 '+basket20().length+' 件商品待结账':'进店挑选　·　查看教材')
  p14('点下方商品可直接扣款，放进书包。')
 }else{
  if(basket20().length)main('查看购物篮',()=>cart20(),basketText20())
  else p14('点商品走到货架前，也可以直接对准实物按 Q。付过款的物品才能带走。')
 }
 button('现做小吃与热水',()=>snackMenu25(),'鸡蛋果 · 烤冷面 · 桶装泡面','primary')
 const tabs=node('div',null,body,'storeTabs20')
 for(let [j,name] of shopCategories20.entries()){
  const b=button(name,()=>shop20(j,quick),'',tab===j?'current20':'',tabs)
  b.setAttribute('aria-pressed',tab===j)
 }
 const g=node('div',null,body,'shopGrid20')
 for(let i=tab*9;i<(tab+1)*9;i++){
  const [name,c,n,t,bg,col]=goods20[i]
  const count=basket20().filter(id=>id===i).length
  const card=button(name,()=>quick?purchase(name,c):productPanel20(i),('¥ '+c)+(count&&!quick?'　篮中 '+count:'')+(n&&!count?' · +'+n:''),'stock20',g)
  card.prepend(storePreview20(i))
  card.setAttribute('aria-label',name+' '+c+' 元'+(n?' 恢复体力 '+n:''))
  card.style.setProperty('--tag',i>=18?'#e1ece8':bg)
  if(count&&!quick)card.classList.add('has20')
 }
 if(quick&&basket20().length)button('查看购物篮',()=>cart20(),basketText20())
 if(S.ticket20)button('上次的小票',latest20)
 if(dist)button('走到店门外',exitShop20,'暂存未结账的物品')
}
function productPanel20(i,slot=null){
 const [name,c,n,t]=goods20[i],cat=stockKind20(i)
 shopping20.home=cat
 panel(productName20(i),'小卖部　/　'+(slot?.cold?'冷藏柜':shopCategories20[cat])+'　/　校园卡 ¥ '+S.cash)
 const plate=node('div',null,body,'product20')
 plate.appendChild(storePreview20(i))
 const cap=node('div',null,plate)
 node('strong','¥ '+c,cap)
 node('p',cat===0?t+'　·　体力 +'+n:cat===1?t+'　·　在课桌上用':course20[name].length+' 讲，内含例题和随堂练习。',cap)
 node('small','已买 '+(S.bag[name]||0)+' 件　·　待结账 '+basket20().filter(k=>i===k).length+' 件',cap)
 if(basket20().length<basketLimit20)main('拿到购物篮',()=>pickGoods20(i,slot),'加入后合计 ¥ '+(basketCost20()+c))
 else p14('篮子里已有六件商品。可以先去结账，或移走暂时用不到的物品。')
 if(cat===2)button('试读'+productName20(i),()=>reader20(name),'看一讲，再决定')
 if(basket20().length)button('查看购物篮',()=>cart20(),basketText20())
 button('接着挑',()=>shop20(cat))
}
function cart20(){
 const items=basket20(),total=basketCost20(),local=inside5===K20
 panel('购物篮','校园卡　¥ '+S.cash+'　/　'+items.length+' 件　/　合计 ¥ '+total)
 if(items.length){
  const list=node('div',null,body,'cart20')
  for(const i of new Set(items)){
   const count=items.filter(j=>j===i).length
   const row=node('div',null,list)
   row.appendChild(storePreview20(i))
   const desc=node('div',null,row)
   node('strong',productName20(i),desc);node('small','¥ '+goods20[i][1]+' × '+count,desc)
   button('减一件',()=>{
    const a=basket20().slice();a.splice(a.indexOf(i),1)
    S.basketItems20=a;store();cart20()
   },'','',row)
  }
  if(!local)main('回小卖部结账',()=>enterShop20(true),'保留购物篮')
  else if(S.cash>=total)main('去收银台刷卡',payBill20,'支付 ¥ '+total+'　/　余额 ¥ '+(S.cash-total))
  else p14('还差 '+(total-S.cash)+' 元。可在书包里打开白色饭卡，前往食堂北门充值。')
  p14('结账前可以随时停下，挑好的商品会为你留在小卖部。')
 }else p14('购物篮还是空的。试读架在右侧墙边，食品和饮料在左手边。')
 if(local){
  button('现做小吃与热水',()=>snackMenu25(),'鸡蛋果 · 烤冷面 · 桶装泡面')
  button('接着挑',()=>shop20(shopping20.home))
  button('走到门外',exitShop20)
 }else if(!items.length)main('去小卖部',enterShop20)
 if(S.ticket20)button('上次的小票',latest20)
}
function interactiveShelf20(add){
 if(shopping20.run)return
 const [u,v]=K20.local(p.x,p.z),map=cafeFloor20(K20)
 for(const q of Object.values(snackStations25)){
  if(Math.abs(u-q.x)>4.45||Math.abs(v-q.z)>3.62||!map.clear([u,v],[q.standX,q.standZ]))continue
  const a=q.target,label=snackWater25(q.id)?q.kind+(q.id==='bucket'?' · 舀水':' · 按开关'):q.kind+'窗口'
  add(label,a.x,a.y,a.z,q.w,q.h,q.d,()=>snackMenu25(q.id),'snack25',4.45)
 }
 for(const q of kiosk20.sills){
  if((v-q.openZ)*q.t<.029||Math.abs(u-q.x)>4.4||Math.abs(v-q.openZ)>3.39)continue
  if(!map.clear([u,v],[q.x,q.openZ+q.t*.268]))continue
  const name=productName20(q.i)+'　¥ '+goods20[q.i][1]
  add(name,q.x,K20.base+q.y+q.h*.412,K20.z+q.openZ,q.w,q.h,.13,()=>productPanel20(q.i,q),'stock20',4.43)
 }
 if(v< -1.63)for(const q of kiosk20.wall)add('试读 '+productName20(q.i),q.x,K20.base+1.564,K20.z+q.z,.698,1.143,.208,()=>showSampler20(q.i),'preview20',3.29)
 if(v>-2.301)add('自助结账',0,K20.base+.825,K20.z-1.714,3.848,1.617,.859,()=>cart20(),'till20',4.861)
 if(v>1.52)add('走出小卖部',0,K20.base+1.492,K20.z+4.938,2.352,2.732,.198,exitShop20,'exit20',4.08)
}
function showSampler20(i){
 panel('教材试读','一中小卖部　/　'+goods20[i][0]+'　/　书架')
 const k=goods20[i][0]
 main('打开'+productName20(i),()=>reader20(k),'从上次读到的地方开始')
 for(const [j,c] of course20[k].entries())button('第 '+(j+1)+' 讲　'+c[0],()=>reader20(k,j),'','')
 button('放入购物篮',()=>pickGoods20(i),'每本 6 元')
}

function restoredShop20(){
 if(!validShop20(S,v=>v&&typeof v==='object'&&!Array.isArray(v))){
  delete S.basketItems20;delete S.ticket20
  if(!S.bag||typeof S.bag!=='object'||Array.isArray(S.bag))S.bag={}
  for(const k of Object.keys(S.bag))if((stationeryIndex20(k)<0&&!snackItem25(k))||!Number.isSafeInteger(S.bag[k])||S.bag[k]<=0)delete S.bag[k]
 }
}
function startShop20(a){
 if(shopping20.run)return
 stand();close();releaseInput()
 shopping20.run=Object.assign({t:0},a)
 notify(a.name+'　·　按 E 或移动可以停下')
}
function enterShop20(pay=false,snackNext=null){
 if(shopping20.run)return
 if(inside5===K20)return pay?payBill20():shop()
 if(fly5||Math.abs(p.x)>.682||p.z< -117||p.z> -106.4||inside5)warp5(29)
 const path=[vec(0,K20.base,-117.708),vec(0,K20.base,-119.803)]
 if(p.z> -115.243)path.unshift(vec(.025,0,-115.243))
 startShop20({path,name:'走进小卖部',enter:true,settle:pay,snackNext})
}
function exitShop20(){
 if(shopping20.run||inside5!==K20)return
 const path=cafeFloor20(K20).route(0,5.02)
 if(!path)return notify('往过道里走一步再试')
 path.push(vec(0,.068,-113.895))
 startShop20({path,name:'走出小卖部',out:true})
}
function buyRoute20(slot){
 const map=cafeFloor20(K20)
 const target=slot.t>0?0:pi,t=slot.t
 const low=clamp((1.091-slot.fy)*1.5,0,1)
 const dz=(slot.cold?.348:.401)+low*(slot.cold?.098:.083)
 const x=slot.fx-t*.189,z=slot.openZ+t*dz
 const path=map.route(x,z)
 if(!path)return null
 let length=0,prev=p
 for(const q of path){length+=prev.distanceTo(q);prev=q}
 return {slot,path,length,target,x,z}
}
function pickGoods20(i,slot=null){
 if(shopping20.run||inside5!==K20||!goods20[i])return
 if(basket20().length>=basketLimit20)return cart20()
 // The top shelf of a refrigerator shows spare stock. Serve from the
 // same chilled column at a reachable height, even for a short student.
 const pool=kiosk20.sills.filter(q=>q.i===i&&(!q.cold||q.fy<1.451))
 const chosen=slot?.cold&&slot.fy>1.45?(pool.filter(q=>q.cold&&q.column===slot.column)[0]||pool.find(q=>q.cold)):slot
 const opt=(chosen?[chosen]:pool).map(buyRoute20).filter(Boolean).sort((a,b)=>a.length-b.length)
 if(!opt.length)return notify('请站在货架间的过道上再试')
 const q=opt[0]
 refill20(q.slot)
 startShop20({...q,name:'拿取'+productName20(i),i})
}
function payBill20(){
 if(shopping20.run||inside5!==K20)return
 const list=basket20()
 if(!list.length||S.cash<basketCost20())return cart20()
 const path=cafeFloor20(K20).route(.312,-1.328)
 if(!path)return notify('从门口走进店里几步再试')
 startShop20({path,name:'自助刷卡结账',pay:list.slice(),target:0})
}
function stopShop20(quiet=false){
 const a=shopping20.run
 if(!a)return
 shopping20.run=null
 if(a.snack){
  clearSnack25();releaseInput()
  if(!quiet)notify(snackWater25(a.snack)?'已停下，水和泡面都没有消耗。':'已取消取餐，饭卡未扣费。')
  return
 }
 if(a.slot?.cold)glidePane20(a.slot,0)
 if(!a.done&&a.slot)refill20(a.slot)
 const q=shopping20.cart
 if(q){if(q.part)q.part.visible=false;q.card.visible=false}
 if(!quiet){
  const text=a.done?(a.pay?'已结账，购物小票在书包里':'已放入购物篮'):a.pay?'已取消结账，校园卡未扣费':a.enter||a.out?'已停下':'已经放回货架'
  notify(text)
 }
 releaseInput()
}
function shopKey20(e){
 if(!shopping20.run||!veil.hidden)return false
 if(e.code==='KeyV')return false
 if(e.repeat)return true
 if(/^Key[WASDEQBTFMUGPIL]|Escape|Space|Arrow/.test(e.code)){
  stopShop20()
  return !/^Key[BTFMUGPIL]/.test(e.code)
 }
 return true
}
function swipe20(a){
 if(a.done||!a.pay||shopping20.run!==a||inside5!==K20)return false
 const items=basket20(),total=basketCost20(items)
 if(items.length!==a.pay.length||items.some((i,j)=>i!==a.pay[j])||!items.length||S.cash<total)return false
 a.done=true
 S.cash-=total
 for(const i of items)bookCount(goods20[i][0],1)
 S.ticket20={items,day:S.days,time:Math.floor(S.minutes),balance:S.cash,n:Math.min(999999,(S.ticket20?.n||0)+1)}
 delete S.basketItems20
 fx15(1240,1235,.157,.083)
 store('刷卡成功　·　¥ '+total+'　·　已放进书包')
 return true
}
function saleScreen20(){
 const a=shopping20.run
 let state=a?.done&&a.pay?'paid':basket20().length?'select':'hello'
 const k=state+':'+basket20().join('-')+'|'+S.cash
 if(shopping20.screen===k||!kiosk20.screen)return
 shopping20.screen=k
 const map=kiosk20.screen.material.map,a2=map.image.getContext('2d')
 const w=map.image.width,h=map.image.height
 a2.fillStyle=state==='paid'?'#18514f':'#163933';a2.fillRect(0,0,w,h)
 ink5(a2,'一 中 小 卖 部',w/2,81,54,'#e3c38b')
 const paid=state==='paid',hello=state==='hello'
 const label=paid?'刷卡成功':hello?'欢迎光临':'¥ '+basketCost20()
 ink5(a2,label,w/2,214,118,'#fffce0',680,undefined,600)
 ink5(a2,paid?'卡内余额　¥ '+S.cash:hello?'选好商品后，在这里结账':'购物篮　'+basket20().length+' 件　　请使用校园卡',w/2,351,42,'#c2e2d8')
 map.needsUpdate=true
}
function tickShop20(dt){
 const a=shopping20.run
 if(inside5===K20)saleScreen20()
 else refill20()
 if(!a||paused5())return
 if((inside5!==K20&&!a.enter&&!a.out)||A16.editor||film.play||film.photo||fly5||seat||joyX5||joyY5)return stopShop20(true)
 if(A16.back||A16.approach)return
 const turn=(yaw,pitch,rate=7.628)=>{
  const w=1-Math.exp(-dt*rate)
  yaw5=turn16(yaw5,yaw,w);pitch5+=(pitch-pitch5)*w
 }
 if(a.path.length){
  const dst=a.path[0]
  if(Math.hypot(dst.x-p.x,dst.z-p.z)>.04)turn(Math.atan2(dst.x-p.x,p.z-dst.z),-.178)
  if(goStep20(a.path,dt,2.614)==null){
   stopShop20(true);notify('前面有遮挡，请回到过道上')
  }
  return
 }
 if(a.enter||a.out){
  stopShop20(true)
  if(a.enter){
   if(a.snackNext)orderSnack25(a.snackNext.id,a.snackNext.item)
   else if(a.settle)payBill20()
   else notify('左边食品，右边文具和教材。按 E 选购，或直接点货架上的物品。',4350)
  }else if(basket20().length)notify('购物篮暂存在店里，可以从书包返回。')
  return
 }
 a.t+=dt
 A16.yaw=turn16(A16.yaw,a.target,1-Math.exp(-14*dt))
 if(a.snack)return tickSnack25(a,turn)
 const down=a.pay?-.565:Math.atan2(a.slot.fy-1.536,.622)
 turn(a.target,clamp(down,-.929,-.129))
 if(a.pay){
  if(a.t>.978&&!a.done&&!swipe20(a)){stopShop20(true);cart20();return}
  if(a.t>=1.746){
   stopShop20(true);latest20()
  }
 }else{
  if(a.t>.604&&!a.sound){
   a.sound=true;liftPack20(a.slot)
   fx15(2190,763,.139,.076,0,true)
  }
  if(a.t>=1.354&&!a.done){
   if(basket20().length>=basketLimit20)return stopShop20()
   a.done=true
   S.basketItems20=[...basket20(),a.i]
   fx15(367,283,.101,.064,0,true)
   store(productName20(a.i)+' 已放入篮中　·　'+basketText20()+'　·　按 E 查看')
  }
  if(a.t>=1.648){stopShop20(true);pitch5=-.319}
 }
}

// Shelf merchandise is batched by material. Collapse just the selected
// package's triangles while it is in the player's hand. Retain its exact
// original vertices for cancellation, restocking, and another visit.
const depleted20=new Set()
function liftPack20(s){
 if(!s.slices||depleted20.has(s))return
 depleted20.add(s)
 for(const q of s.slices){
  const arr=q.g.attributes.position
  q.saved=arr.array.slice(q.at,q.at+q.n)
  arr.array.fill(0,q.at,q.at+q.n)
  arr.needsUpdate=true
 }
}
function refill20(s=null){
 if(!depleted20.size)return
 for(const lane of s?[s]:depleted20){
  if(!depleted20.delete(lane))continue
  for(const q of lane.slices){
   const arr=q.g.attributes.position
   arr.array.set(q.saved,q.at);arr.needsUpdate=true;q.saved=null
  }
 }
}
function glidePane20(slot,k){
 const q=kiosk20.sliders[slot.column]
 if(!q)return
 q.position.x=.689*k;q.position.z=.147*ease16(k/.187);sync13(q)
}
function openBasket20(){
 const o=prefab5('购物篮20',h=>{
  const dark=0x15544c,bright=0x318679,warm=0xeda649
  box(0,.009,0,.26,.018,.35,dark)
  for(let s of [-1,1]){
   for(let j=-8;j<=8;j++)box(s*.133,.079,j*.021,.009,.152,.009,bright)
   for(let j=-6;j<=6;j++)box(j*.021,.079,s*.171,.009,.152,.009,bright)
   for(let y of [.027,.065,.104,.148]){
    box(s*.133,y,0,.012,.016,.353,y>.13?warm:dark)
    box(0,y,s*.171,.276,.016,.012,y>.13?warm:dark)
   }
   box(s*.134,.111,0,.011,.068,.171,dark)
   box(s*.134,.162,0,.022,.016,.371,bright)
   box(0,.162,s*.176,.287,.016,.024,bright)
   box(0,.098,s*.179,.1,.065,.018,bright)
   // Hinged handles join in a single warm-coloured grip.
   rod5(0,.148,s*.18,0,.324,s*.077,.009,0x294d46)
   rod5(0,.324,s*.077,0,.336,s*.051,.009,0x294d46)
   box(0,.151,s*.182,.046,.034,.02,warm)
   text5(h,'凤城一中',s*.142,.111,0,.149,.057,'#e0efe7','#155449',s*pi/2)
  }
  rod5(0,.335,-.057,0,.335,.057,.014,warm,12)
 })
 const card=prefab5('校园卡20',h=>{
  box(0,0,0,.086,.002,.054,0xffffff)
  const mat=unique('校园支付20',()=>painted(258,162,(a,w,h)=>{
   a.fillStyle='#ffffff';a.fillRect(0,0,w,h)
   a.fillStyle='#146051';a.fillRect(0,0,w,49)
   ink5(a,'凤 城 一 中',83,25,24,'#fffad9',133,undefined,700)
   ink5(a,'饭 卡',137,91,34,'#195048',134)
   for(let j=0;j<38;j++)a.fillRect(22+j*5.6,126,j%3?2:4,19)
   a.fillStyle='#d9ad37';a.fillRect(17,67,38,32)
  }))
  face5(h,0,.0013,0,.086,.054,mat,0,-pi/2)
 })
 const products=group5(o)
 scene.add(o);scene.add(card);o.visible=false;card.visible=false
 return {o,card,products,key:'',part:null}
}
function fillBasket20(q,items){
 const k=items.join()
 if(q.key===k)return
 q.key=k
 while(q.products.children.length)q.products.remove(q.products.children[0])
 // Reserve the flat bottom for books and rulers, the six spaces above
 // for the smaller parcels. No book spine goes through the central handle.
 let base=.017,j=0
 const flat=i=>i>=17||i>=9&&i<=11
 for(const i of items.filter(flat)){
  const t=productShape20(i),[,,,,,,w,h,d]=goods20[i]
  fix5(q.products,t,0,base+d/2,h/2,0)
  t.rotation.x=-pi/2;base+=d+.001
 }
 for(const i of items.filter(i=>!flat(i))){
  const t=productShape20(i)
  const s=j%2?1:-1
  fix5(q.products,t,s*.063,base,(Math.floor(j/2)-1)*.105,j*.016)
  t.rotation.z=.031*sin(2*j)
  j++
 }
}
function hideBasket20(){
 if(!shopping20.cart)return
 const q=shopping20.cart
 q.o.visible=q.card.visible=false
 if(q.part)q.part.visible=false
}
function withBasket20(){
 return !!(inside5===K20&&!A16.editor&&!fly5&&!film.play&&(basket20().length||shopping20.run?.pay||shopping20.run?.slot))
}
// Bend through hips, knees and ankles. Do not translate the complete model
// down through the floor to reach the bottom shelf.
function squat20(g,depth,weight,reach){
 const r=g.rig16,H=g.scale.y
 const drop=depth*weight
 const hinge=(.129+.636*depth)*weight+.056*reach
 r.body.rotation.x-=hinge
 r.body.position.y-=.483*drop
 r.body.position.z+=.152*drop
 r.head.rotation.x-=weight*.107-.284*drop
 const tilt=sin(hinge)
 for(const [i,q] of r.joints.entries()){
  const {arm,leg,calf,foot}=q
  leg.position.y-=.483*drop
  leg.position.z+=.152*drop
  arm.position.z+=.152*drop-.447*tilt
  arm.position.y-=.483*drop+.447*(1-cos(hinge))
  const d=leg.position.y-.0815,z=leg.position.z
  const L=clamp(Math.hypot(d,z),.095,.84198)
  const sh=-Math.acos(clamp((L*L-.436**2-.406**2)/(.872*.406),-1,1))
  const thigh=Math.atan2(z,d)+Math.atan2(-.406*sin(sh),.436+.406*cos(sh))
  const w=ease16(drop/.027)
  leg.rotation.x+=(thigh-leg.rotation.x)*w
  calf.rotation.x+=(sh-calf.rotation.x)*w
  foot.rotation.x+=(-thigh-sh-foot.rotation.x)*w
  leg.rotation.y+=w*((i*2-1)*.202-leg.rotation.y)
 }
 r.shopLean20=(.483*drop+.578*(1-cos(hinge)))*H
}
function basketGrip20(g,i,anchor,w,depth,pay=false){
 const j=g.rig16.joints[i],side=2*i-1
 const s=1+.442*(g.scale.y-1)
 const fore=i===1
 const Q=new T.Quaternion().setFromEuler(fore?new T.Euler(1.605-.384*depth,pay?.12:.574,pay?-.926:.243,'YXZ'):new T.Euler(.19,-.069,-.198,'YXZ'))
 const center=vec(-side*.022,-.069,-.009)
 const aim=anchor.clone().sub(center.applyQuaternion(Q).multiplyScalar(s))
 const elbow=fore?vec(.397,.851*g.scale.y-.551*depth,.021):vec(-.42,1.076*g.scale.y-.4*depth,.164)
 const normal=vec(-side,0,0).applyQuaternion(Q)
 j.page20={q:Q,scale:s,aim,take:w}
 deskReach20(g,i,aim,elbow,0,w,normal,.266)
 wristBlend20(g,i)
}
function shopPose20(g,dt){
 const a=shopping20.run,r=g.rig16
 r.shopLean20=0
 if(!withBasket20()){hideBasket20();return}
 const q=shopping20.cart??=openBasket20()
 const fixed=!!(a&&a.t>0&&!a.path.length)
 const tm=fixed?a.t:0,s=a?.slot,pay=!!a?.pay
 const k=(t,h)=>ease16((tm-t)/h)
 const grasp=k(.122,.468)*(1-k(pay?1.339:1.361,pay?.389:.276))
 const raise=k(.064,.469)*(1-k(.762,.437))
 const move=pay?k(.184,.634)*(1-k(1.147,.477)):k(.637,.668)
 const depth=s?clamp((1.076*g.scale.y-s.fy)*1.49,0,1):0
 const deg=pay?move:raise
 squat20(g,depth,deg,grasp)
 const H=g.scale.y,v=ease16(r.speed20()/1.5),cycle=r.phase19()*tau
 q.o.visible=true
 q.card.visible=pay&&grasp>.053
 if(q.part)q.part.visible=false
 const contents=pay?a.pay:basket20()
 fillBasket20(q,contents)
 const hook=vec(-.389+.023*v*sin(cycle),.576+.836*(H-1)-.269*depth*deg+.013*v*sin(cycle*2),-.087+.059*cos(cycle)*v-.086*grasp)
 const toWorld=v=>v.clone().applyQuaternion(g.quaternion).add(g.position)
 const local=v=>v.clone().sub(g.position).applyQuaternion(g.quaternion.clone().inverse())
 const offer=pay?0:k(.811,.475)*(1-k(1.356,.277))
 hook.z-=.167*(pay?0:k(.802,.317)*(1-k(1.46,.17)))
 hook.x+=.222*(pay?0:k(.956,.308)*(1-k(1.368,.201)))
 hook.y+=.339*offer
 q.o.quaternion.copy(g.quaternion)
 q.o.rotateX(.104*sin(cycle-.4)*v);q.o.rotateY(.097+.078*cos(cycle)*v)
 q.o.position.copy(toWorld(hook))
 const at=vec(0,.334,0).applyQuaternion(q.o.quaternion).add(q.o.position)
 basketGrip20(g,0,local(at),1,depth*deg)
 q.bail20=at
 if(!fixed||!s&&!pay)return
 let pos
 if(pay){
  const home=vec(.249,1.002*H,-.236)
  const target=local(vec(.521,K20.base+1.176,K20.z-1.874))
  pos=home.lerp(target,move);pos.y+=.169*sin(pi*move)
  q.card.quaternion.copy(g.quaternion)
  q.card.rotateX(.36*move);q.card.rotateY(.13*(1-move))
  q.card.position.copy(toWorld(pos))
  pos.x+=.031
 }else{
  if(s.cold)glidePane20(s,k(.029,.365)*(1-k(1.19,.423)))
  const start=local(vec(s.fx,K20.base+s.fy,K20.z+s.fz)),h=goods20[s.i][7]
  const leave=k(.612,.292)
  const place=hook.clone().add(vec(.075,.133+h*.438,.016))
  const bridge=vec(.113,1.061*H,-.292)
  const safe=start.clone()
  safe.z+=s.cold?.283:.163;safe.y+=.04
  pos=start.clone().lerp(safe,leave)
  const f=k(.778,.288),end=k(1.019,.321)
  pos.lerp(bridge,f);pos.lerp(place,end)
  pos.y+=.067*sin(pi*f)+.083*sin(pi*end)
  if(a.sound&&!a.done){
   if(!q.part||q.part.key20!==s.i){
    if(q.part)scene.remove(q.part)
    q.part=productShape20(s.i,true)
    q.part.key20=s.i;scene.add(q.part)
   }
   q.part.visible=true;q.part.quaternion.copy(g.quaternion)
   q.part.position.copy(toWorld(pos.clone().add(vec(0,-h*.54,0))))
  }
  pos.x+=.377*goods20[s.i][6]
  pos.z+=.427*goods20[s.i][8]+.011*raise
  pos.y+=.277*Math.min(.172,h)*depth*raise
 }
 q.right20=toWorld(pos)
 basketGrip20(g,1,pos,grasp,depth*deg,pay)
}
function storeLens20(cam,g){
 const q=shopping20.run
 if(!q||q.t<=0)return
 cam.position.y-=g.rig16.shopLean20||0
 const v=q.pay?.111:-.056
 const dx=v*ease16(q.t/.418)*(1-ease16((q.t-1.211)/.422))
 cam.position.x+=cos(A16.yaw)*dx;cam.position.z+=sin(A16.yaw)*dx
 const d=q.pay?.089:.398
 const gain=ease16(q.t/.49)*(1-ease16((q.t-.833)/.566))
 const target=cam.position.clone().add(vec(sin(yaw5+gain*d),Math.tan(pitch5),-cos(yaw5+gain*d)))
 if(!q.pay){
  const center=shopping20.cart?.right20
  if(center){
   const follow=ease16((q.t-.83)/.336)*(1-ease16((q.t-1.345)/.288))
   const dir=center.clone().sub(cam.position).normalize()
   target.lerp(dir.multiplyScalar(1.39).add(cam.position),follow*.904)
  }
 }
 cam.lookAt(target)
}

// Offline notebook. One bounded vector page per subject instead of nine
// raster screenshots in localStorage. Erasers remove ink, not paper ruling.
const sketchW20=748,sketchH20=1024,maxLines20=160,maxTips20=3600
const padColors20=['#424242','#17222c','#225bb0','#bb3934','#62676e','#64776d']
const padNames20=['白纸','横线本','方格本','便签纸']
const penNames20=['细黑笔','黑色水笔','蓝色水笔','红色水笔','铅笔','橡皮']
const inkWidths20=[2.28,3.53,3.52,3.53,2.7,35]
const padName20=i=>i?'文具 · '+padNames20[i]:'普通白纸'
const emptyPage20=()=>({paper:0,day:S.days,title:'',text:'',ink:[]})
const countTips20=l=>l.reduce((a,n)=>a+(n.length-1)/2,0)
function validPad20(d,plain){
 if(d?.pads20==null)return true
 const pages=d.pads20
 if(!plain(pages))return false
 return Object.entries(pages).every(([k,v])=>names.includes(k)&&plain(v)&&Number.isInteger(v.paper)&&v.paper>=0&&v.paper<=3&&Number.isSafeInteger(v.day)&&v.day>0&&typeof v.title==='string'&&v.title.length<=22&&typeof v.text==='string'&&v.text.length<=220&&Array.isArray(v.ink)&&v.ink.length<=maxLines20&&v.ink.every(row=>
  Array.isArray(row)&&row.length>=3&&row.length%2&&row.length<=maxTips20*2+1&&row.every((n,j)=>Number.isInteger(n)&&n>=0&&n<=(j?j%2?sketchW20:sketchH20:5))
 )&&countTips20(v.ink)<=maxTips20)
}
function recoverPad20(){
 if(!validPad20(S,v=>v&&typeof v==='object'&&!Array.isArray(v)))delete S.pads20
}
function noteCanvas20(){
 return Object.assign(document.createElement('canvas'),{width:sketchW20,height:sketchH20})
}
function padLine20(a,x,y,X,Y,ink,weight){
 a.strokeStyle=ink;a.lineWidth=weight;a.beginPath();a.moveTo(x,y);a.lineTo(X,Y);a.stroke()
}
function padBase20(a,s,page){
 const W=748,H=1024,blank=page.paper===0,sticky=page.paper===3,grid=page.paper===2
 const dark=grid?'#2c6067':sticky?'#994f25':'#23665d'
 a.save()
 a.fillStyle=sticky?'#ffec9c':grid?'#f5faf7':'#fffcf0';a.fillRect(0,0,W,H)
 const edge=a.createLinearGradient(0,0,55,0)
 edge.addColorStop(0,'#9d7e5248');edge.addColorStop(1,'#fff3ca00')
 a.fillStyle=edge;a.fillRect(0,0,55,H)
 if(sticky){
  a.fillStyle='#eec55f6b';a.fillRect(0,0,W,91)
  a.fillStyle='#eabb4b';a.beginPath();a.moveTo(W-86,H);a.lineTo(W-86,H-86);a.lineTo(W,H-86);a.fill()
  a.fillStyle='#f6d179';a.beginPath();a.moveTo(W-86,H);a.lineTo(W,H-86);a.lineTo(W,H);a.fill()
 }
 if(!blank&&!sticky){
  for(let y=159;y<=979;y+=grid?27:54)padLine20(a,31,y,718,y,grid?'#b2cbd1':'#aac3c7',1.21)
  if(grid)for(let x=38;x<727;x+=27)padLine20(a,x,159,x,969,'#a5cbd1',1.19)
  else padLine20(a,84,125,84,973,'#e5aaa1',1.83)
 }
 ink5(a,'凤 城 一 中   /   '+s,164,54,25,dark,246,undefined,600)
 ink5(a,'第 '+page.day+' 天',620,54,24,dark,157)
 ink5(a,page.title||s+'随记',W/2,107,39,'#283e3b',614,kai,700)
 padLine20(a,33,145,716,145,dark,2.5)
 if(!sticky)ink5(a,String(names.indexOf(s)+1).padStart(2,'0'),374,999,19,'#667674')
 a.textBaseline='middle';a.textAlign='left';a.font='32px '+kai;a.fillStyle='#203a52'
 let x=blank||grid||sticky?49:97,y=193
 for(const ch of Array.from(page.text)){
  const w=a.measureText(ch).width
  if(ch==='\n'||x+w>695){x=blank||grid||sticky?49:97;y+=54;if(ch==='\n')continue}
  if(y>951)break
  a.fillText(ch,x,y);x+=w
 }
 a.restore()
 return y
}
function inkPath20(ctx,row,n=row.length,end=null){
 const kind=row[0]
 ctx.save()
 ctx.lineCap='round';ctx.lineJoin='round'
 ctx.globalCompositeOperation=kind===5?'destination-out':'source-over'
 ctx.globalAlpha=kind===4?.677:1
 ctx.lineWidth=inkWidths20[kind]
 ctx.strokeStyle=ctx.fillStyle=padColors20[kind]
 if(n===3&&!end){
  ctx.beginPath();ctx.arc(row[1],row[2],ctx.lineWidth*.5,0,tau);ctx.fill()
 }else{
  ctx.beginPath();ctx.moveTo(row[1],row[2])
  for(let i=3;i<n;i+=2)ctx.lineTo(row[i],row[i+1])
  if(end)ctx.lineTo(end.x,end.y)
  ctx.stroke()
 }
 ctx.restore()
}
function noteSheet20(s,page){
 const paper=noteCanvas20(),ink=noteCanvas20(),a=paper.getContext('2d',{willReadFrequently:true}),g=ink.getContext('2d',{willReadFrequently:true})
 const head=()=>padBase20(a,s,page)
 function update(){
  g.clearRect(0,0,748,1024)
  for(const row of page.ink)inkPath20(g,row)
 }
 function draw(canvas,draft=null,rule=false){
  const h=canvas.getContext('2d')
  h.drawImage(paper,0,0);h.drawImage(ink,0,0)
  if(draft){
   h.save()
   if(draft[0]===5){
    h.clearRect(0,0,748,1024);h.drawImage(ink,0,0)
    inkPath20(h,draft)
    h.globalCompositeOperation='destination-over';h.drawImage(paper,0,0)
    h.restore()
    h.save();h.strokeStyle='#47605f';h.lineWidth=1.87
    h.beginPath();h.arc(draft.at(-2),draft.at(-1),17.5,0,tau);h.stroke()
   }else{
    inkPath20(h,draft)
    if(rule&&draft.length>=5){
     h.translate(draft[1],draft[2]);h.rotate(Math.atan2(draft[4]-draft[2],draft[3]-draft[1]))
     h.fillStyle='#64aeae35';h.fillRect(-80,6,1200,62)
     for(let j=-7;j<111;j++)padLine20(h,j*10,6,j*10,j%5?16:31,'#3c7e80',1.1)
    }
   }
   h.restore()
  }
 }
 head();update()
 return {paper,ink,a,g,head,update,draw}
}
function sendSheet20(s,canvas){
 const link=document.createElement('a')
 link.href=canvas.toDataURL('image/png')
 link.download='凤城一中_'+s+'_第'+S.days+'天.png'
 link.click()
}
function itemAvailable20(id){return !!S.bag[goods20[id]?.[0]]}
function writingItem20(name){
 const i=stationeryIndex20(name)
 const t=seat?.d?deskSubject20(seat.m,seat.d):null
 if(i<9||i>=18)return
 if(t)editPage20(t,i)
 else pages20(i)
}
function pages20(item=-1){
 const has=!!seat?.d
 panel('我的手写页',(item>=9?goods20[item][0]+'　/　':'')+'九科各一页　/　保存在本机')
 const tabs=node('div',null,body,'padBooks20')
 for(const [i,s] of names.entries()){
  const page=S.pads20?.[s]
  const b=button(s,()=>editPage20(s,item),page?page.title||'第 '+page.day+' 天':'还没动笔',page?'written20':'',tabs)
  b.style.setProperty('--book',disciplines20[i][2])
  if(page){
   const surface=noteSheet20(s,page),pv=noteCanvas20()
   surface.draw(pv);b.prepend(pv)
  }else{
   const c=node('i',null,b);b.prepend(c)
  }
 }
 if(has)button('回到课桌',()=>studyPanel20(seat.m,seat.d))
 button('书签与摘录',notebook20)
}
function pageChoice20(){
 const m=seat?.m||here13()
 const s=seat?.d?deskSubject20(seat.m,seat.d):m?.kind==='class'?unit20(m).name:'语文'
 return names.includes(s)?s:'语文'
}

function editPage20(s=pageChoice20(),item=-1){
 if(!names.includes(s))return pages20()
 const old=S.pads20?.[s],page=old||emptyPage20()
 let tool=item>=12&&item<=16&&itemAvailable20(item)?item-11:0
 const isPad=item>=9&&item<=11&&itemAvailable20(item)
 if(isPad)page.paper=item-8
 let ruler=item===17&&itemAvailable20(17),gridStep=false,dirty=false,undo=[],redo=[],tip=null,pointer=null
 if(tool===5&&!page.ink.length)tool=0
 panel(s+'随记','手写页　/　'+(seat?.d?seat.m.label+' · '+deskName(seat.d):'我的书包'))
 const g=node('div',null,body,'padEditor20')
 const left=node('section',null,g,'padPaper20'),tools=node('section',null,g,'padTools20')
 const paper=noteCanvas20()
 paper.setAttribute('aria-label',s+'笔记绘图区，可用手指、鼠标或触笔')
 paper.tabIndex=0
 const status=node('small','',left,'padInfo20')
 left.prepend(paper)
 const surface=noteSheet20(s,page)
 const render=()=>surface.draw(paper,tip,ruler)
 const line=node('div',null,tools,'padAct20')
 const undoBtn=button('撤销',()=>history(-1),'','',line)
 const redoBtn=button('重做',()=>history(1),'','',line)
 const clearBtn=button('清空笔迹',()=>{
  if(page.ink.length)commit({before:page.ink,after:[]})
 },'','',line)
 const palette=node('div',null,tools,'case20')
 const inks=[]
 for(let i=0;i<=5;i++){
  if(i&&!itemAvailable20(11+i))continue
  const b=button(penNames20[i],()=>{
   tool=i;if(i===5)ruler=false;refresh()
  },'','',palette)
  inks.push([i,b])
  b.style.setProperty('--ink',padColors20[i])
 }
 const place=node('div',null,tools,'paperTools20')
 const rule=itemAvailable20(17)?button('直尺',()=>{ruler=!ruler;if(ruler&&tool===5)tool=0;refresh()},'','',place):null
 const grid=button('吸附方格',()=>{gridStep=!gridStep;refresh()},'','',place)
 const sheets=node('div',null,tools,'sheetBtns20')
 const choices=[]
 for(let i=0;i<4;i++){
  if(i&&page.paper!==i&&!itemAvailable20(i+8))continue
  choices.push([i,button(padNames20[i],()=>{
   if(!i||itemAvailable20(i+8)){
    page.paper=i;savePage();surface.head();refresh()
   }else notify('先从储物柜取回'+padNames20[i])
  },'','',sheets)])
 }
 const name=node('input',null,tools)
 name.type='text';name.maxLength=22;name.value=page.title
 name.setAttribute('aria-label','随记标题');name.placeholder='页标题 · 选填'
 const area=node('textarea',null,tools)
 area.value=page.text;area.maxLength=220;area.placeholder='也可以打字，再用笔圈画重点'
 area.setAttribute('aria-label','随记正文')
 const textChange=()=>{
  const old=page.text
  page.title=name.value.slice(0,22);page.text=area.value.slice(0,220)
  if(surface.head()>951){
   page.text=old;area.value=old;notify('内容会超出这一页，试着少换几行')
  }
  savePage();surface.head();refresh()
 }
 name.oninput=area.oninput=e=>{if(!e.isComposing)textChange()}
 name.oncompositionend=area.oncompositionend=textChange
 const d=seat?.d
 if(d)main('在课桌上重写一遍',()=>{if(seat?.d===d){savePage();replayPad20(s)}},'回放刚才的笔迹',tools)
 else{
  const m=here13()
  if(m?.kind==='class')main('坐下重写一遍',()=>{
   savePage();seated(m,nearestDesk(m));if(seat?.d)replayPad20(s)
  },'到最近的座位',tools)
 }
 if(inks.length<6||choices.length<4||!rule)node('small','去小卖部可以补充纸笔、橡皮和直尺。',tools,'padHint20')
 const nav=node('div',null,tools,'sheetNav20')
 button('换一科',()=>pages20(),'','',nav)
 button('保存为图片',()=>sendSheet20(s,paper),'','',nav)
 button('收好',()=>close(),'','primary',nav)
 function savePage(){
  dirty=true;page.day=S.days
  S.pads20??={};S.pads20[s]=page
  store()
 }
 function refresh(){
  const size=countTips20(page.ink)
  status.textContent=(paper.clientWidth<290?'':penNames20[tool]+(ruler?' · 直尺':'')+'　/　')+page.ink.length+' 笔　/　'+(dirty||old?saved?'已保存':'仅本页有效':'落笔自动保存')
  status.title=size+' / '+maxTips20+' 采样点'
  undoBtn.disabled=!page.ink.length&&!undo.length
  redoBtn.disabled=!redo.length
  clearBtn.disabled=!page.ink.length
  for(const [i,b] of inks)b.setAttribute('aria-pressed',i===tool)
  for(const [i,b] of choices)b.setAttribute('aria-pressed',page.paper===i)
  if(rule)rule.setAttribute('aria-pressed',ruler)
  grid.hidden=page.paper!==2||!ruler
  grid.setAttribute('aria-pressed',gridStep)
  place.hidden=!rule&&grid.hidden
  render()
 }
 function commit(op){
  undo.push(op);if(undo.length>24)undo.shift()
  redo.length=0
  page.ink=op.after;surface.update();savePage();surface.head();refresh()
 }
 function history(dir){
  if(pointer!=null)return
  if(dir<0&&!undo.length&&page.ink.length)undo.push({before:page.ink.slice(0,-1),after:page.ink})
  const from=dir<0?undo:redo,to=dir<0?redo:undo
  if(!from.length)return
  const op=from.pop();to.push(op)
  page.ink=dir<0?op.before:op.after
  surface.update();savePage();refresh()
 }
 function draw(e){
  const r=paper.getBoundingClientRect()
  let x=(e.clientX-r.left)*748/r.width,y=(e.clientY-r.top)*1024/r.height
  if(ruler&&gridStep&&page.paper===2){
   x=38+Math.round((x-38)/27)*27
   y=159+Math.round((y-159)/27)*27
  }
  x=Math.round(clamp(x,1,747));y=Math.round(clamp(y,1,1023))
  if(tip.length>1&&ruler)tip.splice(3,2)
  if(tip.length>1&&Math.hypot(x-tip.at(-2),y-tip.at(-1))<3.23)return
  if(countTips20(page.ink)+(tip.length-1)/2>=maxTips20)return
  // Drop redundant samples on straight segments. Keep endpoints exact.
  if(!ruler&&tip.length>=5){
   const i=tip.length-4,a=tip[i],b=tip[i+1],m=tip[i+2],n=tip[i+3]
   const dx=x-a,dy=y-b
   if((x-m)*(m-a)+(y-n)*(n-b)>=0&&Math.abs((m-a)*dy-(n-b)*dx)<.691*Math.hypot(dx,dy))tip.splice(-2)
  }
  tip.push(x,y)
 }
 paper.onpointerdown=e=>{
  if(pointer!=null||e.button>0)return
  if(page.ink.length>=maxLines20||countTips20(page.ink)>=maxTips20)return notify('这一页写满了。可以先保存为图片，再清空笔迹。')
  e.preventDefault();paper.focus({preventScroll:true})
  pointer=e.pointerId
  if(paper.hasPointerCapture&&e.isTrusted)paper.setPointerCapture(pointer)
  tip=[tool];draw(e);render()
 }
 paper.onpointermove=e=>{
  if(e.pointerId!==pointer)return
  e.preventDefault()
  for(const event of (e.getCoalescedEvents?.()||[]))draw(event)
  draw(e);render()
 }
 const end=e=>{
  if(e.pointerId!==pointer)return
  if(e.type==='pointerup')draw(e)
  pointer=null
  const mark=tip;tip=null
  if(mark.length>=3)commit({before:page.ink,after:page.ink.concat([mark])})
  else refresh()
 }
 paper.onpointerup=paper.onpointercancel=paper.onlostpointercapture=end
 paper.onkeydown=e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
   e.preventDefault();e.stopPropagation()
   history(e.shiftKey?1:-1)
  }
 }
 if(isPad)savePage()
 refresh()
}

// A lift, transit and lowering between strokes keep the nib clear of the
// page. Calibrate speed by total length so a long drawing remains watchable.
function replayPad20(s){
 if(!names.includes(s)||!seat?.d||!S.pads20?.[s])return
 const base=seat.readPitch20??pitch5
 resetStudy20();close()
 seat.padPlay20=s;seat.readPitch20=base
 yaw5=seat.yaw;pitch5=-.875
 play16('写字',0)
 notify(s+'随记　·　按 E 可以重看或换一科')
}
function padStart20(sheet,t){
 const page=S.pads20[t.pad20]
 const board=noteSheet20(t.pad20,page)
 board.g.clearRect(0,0,748,1024)
 let at=0,prev={x:65,y:201}
 const plan=[]
 for(const row of page.ink){
  const x=row[1],y=row[2]
  const travel=Math.hypot(x-prev.x,y-prev.y)
  const step={row,to:x,ty:y,prev,at,hold:at+.124+travel*.00047,edges:[]}
  at=step.hold
  for(let i=3;i<row.length;i+=2){
   const l=Math.hypot(row[i]-row[i-2],row[i+1]-row[i-1])
   const time=Math.max(.001,l/(row[0]===5?888:629))
   step.edges.push({i,at,time})
   at+=time
  }
  prev={x:row.at(-2),y:row.at(-1)}
  at+=.045
  step.end=at;plan.push(step)
 }
 board.draw(sheet.map.image);sheet.map.needsUpdate=true
 t.art20={page,board,plan,finish:at,head:0,speed:clamp(at/39,1,4),lastInk:-1}
 t.label=t.pad20+'手写页'
}
function padPenColor20(tip,i){
 const art=deskStage20
 if(!art.barrel20){
  const body=tip.children[0]
  body.material=body.material.clone()
  art.barrel20=body;art.slot20=tip.children.slice()
  art.rubber20=group5(tip)
  part16(art.rubber20,0,.019,0,.023,.038,.013,0xeee9d9)
  part16(art.rubber20,0,.036,0,.024,.027,.014,0x337178)
  part16(art.rubber20,0,.044,0,.025,.003,.015,0xd6b65f)
 }
 if(art.color20===i)return
 art.color20=i
 art.barrel20.material.color.setHex([0x263e56,0x131b25,0x1643ad,0xc3372f,0xeab142,0x263e56][i]??0x263e56)
 art.rubber20.visible=i===5
 art.slot20.forEach(o=>o.visible=i!==5)
}
function padReplayInk20(sheet,t,pen){
 const a=t.art20,dt=(clock-t.at)*a.speed
 let tip=a.plan[a.head],px=.031,py=.884,pz=-.244,rise=0,u=0,v=0,ink=0
 while(tip&&tip.end<dt){
  inkPath20(a.board.g,tip.row)
  a.head++
  tip=a.plan[a.head]
  a.lastInk=-1
 }
 const render=dt-a.lastInk>.038*a.speed||a.lastInk===-1
 if(tip){
  const {row}=tip
  ink=row[0]
  const j=tip.edges.find(v=>v.at+v.time>dt)
  if(dt<=tip.hold){
   const q=ease16((dt-tip.at)/(tip.hold-tip.at))
   u=tip.prev.x+(tip.to-tip.prev.x)*q;v=tip.prev.y+(tip.ty-tip.prev.y)*q
   rise=sin(pi*q)*.029
   if(render)a.board.draw(sheet.map.image)
  }else{
   const i=j?.i??row.length
   if(j){
    const k=clamp((dt-j.at)/j.time,0,1)
    u=row[i-2]+(row[i]-row[i-2])*k
    v=row[i-1]+(row[i+1]-row[i-1])*k
   }else{u=row.at(-2);v=row.at(-1)}
   if(render){
    const live=(a.draft??=noteCanvas20()),g=live.getContext('2d')
    g.clearRect(0,0,748,1024);g.drawImage(a.board.ink,0,0)
    inkPath20(g,row,i,j?{x:u,y:v}:null)
    const view=sheet.map.image.getContext('2d')
    view.drawImage(a.board.paper,0,0);view.drawImage(live,0,0)
   }
  }
 }else{
  if(render&&a.lastInk<0){a.board.update();a.board.draw(sheet.map.image)}
  const last=a.plan.at(-1)?.row
  u=last?.at(-2)??426;v=last?.at(-1)??589
 }
 if(render&&(tip||a.lastInk<0)){sheet.map.needsUpdate=true;a.lastInk=dt}
 padPenColor20(pen,ink)
 pen.position.set(.209*(u/748-.5),.796+rise,-.318+.286*(v/1024-.5))
 if(!tip)pen.position.lerp(vec(.069,.856,-.263),ease16((dt-a.finish)/.698))
 pen.rotation.set(.179+.021*sin(clock*17),.019,-.347+.034*cos(clock*14))
}

// Hand coordinates are relative to the wrist joint. Align the barrel with
// the space between the pads of the index finger, thumb and middle finger.
// A small change in wrist angle never pulls the nib away from the paper.
const penBase20=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(
 vec(.335178,.818416,-.466745),vec(.773544,.043761,.632229),vec(.537852,-.572957,-.618414)))
function handwriting20(g,s,t){
 const hand=g.rig16.joints[1],scale=1+.37*(g.scale.y-1)
 s.pen.scale.set(scale*1.108,scale,scale*1.108)
 const inv=g.quaternion.clone().inverse(),shift=inv.clone().multiply(s.anchor.quaternion)
 const theta=.037*sin(5.68*t)+.27*s.pen.position.x
 const angled=new T.Quaternion().setFromAxisAngle(vec(0,1,0),theta)
 const tip=vec(-.11463,-.058328,-.047141).multiplyScalar(scale)
 const Q=shift.clone().multiply(angled)
 const anchor=s.pen.position.clone().applyQuaternion(s.anchor.quaternion).add(s.anchor.position)
 const local=anchor.sub(g.position).applyQuaternion(inv)
 const aim=local.sub(tip.applyQuaternion(Q))
 const q=Q.multiply(penBase20)
 const normal=vec(-1,0,0).applyQuaternion(q)
 const pole=vec(.28+s.pen.position.x*.252,.898,.056)
 hand.page20={scale,aim,q}
 deskReach20(g,1,aim,pole,.895,1,normal,.266)
 const axis=vec(.322,.868,.378).normalize().applyQuaternion(angled)
 s.pen.quaternion.setFromUnitVectors(vec(0,1,0),axis)
 const r=g.rig16.joints[0]
 const z=.222+.042*cos(1.54*t)
 const Y=vec(-.227,.166,.961).normalize()
 const Z=vec().crossVectors(vec(.02,-1,0),Y).normalize()
 const X=vec().crossVectors(Y,Z)
 const palm=shift.clone().multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z)))
 const wrist=vec(-.129,.8525+.0009*sin(1.65*t),-z-.015).applyQuaternion(shift)
 const orient=vec(1,0,0).applyQuaternion(palm)
 r.page20={q:palm,scale,aim:wrist}
 deskReach20(g,0,wrist,vec(-.248,.895,-.061),.895,1,orient,.266)
}

// Share a few shader variants and large atlases before the first trip inside.
// No player controls, timers, room flags or camera poses change here.
const waiting20={queue:null,posted:false,delay:3,done:false}
function* resources20(){
 const prep=new T.Scene()
 prep.fog=scene.fog
 // Do not reparent any lights or furniture in the game graph.
 prep.children.push(sun,ambient,hemisphere,bounce)
 const warmed=new Set(),maps=new Set()
 function* texture(t){
  if(!t||maps.has(t)||!t.image?.width||!t.version||renderer.properties.get(t).__webglInit)return
  maps.add(t)
  renderer.setTexture2D(t,0)
  yield '纹理 '+t.image.width+'×'+t.image.height
 }
 function* sample(group){
  const v=[]
  group.traverse(q=>{if(q.isMesh&&q.material&&!Array.isArray(q.material))v.push(q)})
  for(const mesh of v){
   const mat=mesh.material
   if(warmed.has(mat)||renderer.properties.get(mat).program)continue
   warmed.add(mat)
   // A representative per variant. No unbounded scan of all sixty classrooms.
   const key=mat.isShaderMaterial?mat.vertexShader+' '+mat.fragmentShader+' '+JSON.stringify(mat.defines):
    [mat.type,mat.side,mat.vertexColors,!!mat.map,mat.alphaTest,mesh.receiveShadow,mat.onBeforeCompile.toString()].join('/')
   if(warmed.has(key))continue
   warmed.add(key)
   const probe=new T.Mesh(mesh.geometry,mat)
   probe.receiveShadow=mesh.receiveShadow
   prep.children.push(probe)
   try{renderer.compile(prep,cam)}finally{prep.children.pop()}
   yield mat.name||mat.type
  }
 }
 const primary=myClass16(A16.style)||classes5[0]
 const dorm=dorms5[A16.style.dorm]||dorms5[0]
 for(const room of [primary,dorm]){
  const key=base13(room)
  for(const t of [atlas15[key],atlas15[key+'i'],paints6.get('map'+key)])yield* texture(t)
  if(room.kind==='class'&&!boardCache20.has(room)){
   setBoard20(room)
   yield '课文'
   yield* texture(room.front14.material.map)
   room.model.traverse(markPaper20)
   paperRooms20.add(room)
  }
  yield* sample(room.frame13)
 }
 yield* sample(A5.levels[1])
 yield* sample(K20.root)
}
function idleWarm20(deadline){
 const s=waiting20
 s.posted=false
 if(document.hidden||s.done||deadline.timeRemaining()<3||renderer.getContext().isContextLost())return
 try{
  s.queue??=resources20()
  if(s.queue.next().done){s.done=true;s.queue=null}
 }catch{ // Startup remains usable even if an optional warm-up is unavailable.
  s.done=true;s.queue=null
 }
}
function nextWarm20(){
 const s=waiting20
 if(mobile||s.done||s.posted||!window.requestIdleCallback||E15.photo||E15.play)return
 if(s.delay>0){s.delay--;return}
 if((keys5.size||Math.abs(strideX19)+Math.abs(strideZ19)>.015)&&!A16.editor)return
 s.posted=true;requestIdleCallback(idleWarm20)
}

function inStation21(){return p.x>97.57&&p.x<106.25&&Math.abs(p.z+33.6)<1.88}
function atBin21(){return V21.bins.some(z=>Math.abs(p.x-V21.bx)<3.1&&Math.abs(p.z-z)<2.393)}
function waste21(){
 if(!inStation21()&&!atBin21())return notify('走近白漆垃圾箱，或从卷帘门走进垃圾站')
 const count=Number.isSafeInteger(S.bags21)?S.bags21:0
 if(inStation21()){
  panel('垃圾站','校园值日　·　累计投放 '+count+' 袋')
  main('扔垃圾',()=>{
   if(!inStation21()||clock-V21.drop<1)return
   close()
   if(p.x<102.8){yaw5=Math.atan2(105.1-p.x,p.z+33.6);pitch5=-.09}
   toss21();S.bags21=count+1;S.carry21=false
   store('已倒好垃圾　·　累计 '+S.bags21+' 袋')
  },S.carry21?'把篮球场收来的垃圾放进投放口':'把站内待处理的一袋垃圾投入收集箱')
 }else{
  panel('篮球场边 · 白漆垃圾箱','校园值日　·　累计投放 '+count+' 袋')
  main('扔垃圾',()=>{
   if(!atBin21()||clock-V21.drop<1)return
   const Z=V21.bins.reduce((a,z)=>Math.abs(z-p.z)<Math.abs(a-p.z)?z:a)
   toss21({x:p.x,z:p.z,Z});S.bags21=count+1;S.carry21=false
   close();store('已投入垃圾箱　·　累计 '+S.bags21+' 袋')
  },'直接投入身边的垃圾箱')
  if(!S.carry21)button('收起一袋垃圾',()=>{S.carry21=true;close();store('已拎起垃圾袋　·　沿路向北走到垃圾站')},'沿东侧板油路向北走，进入垃圾站后投放')
  button('前往垃圾站',()=>{close();warp5(80)},'从正面卷帘门进入')
 }
}
function targets(){
 if(chin24)return []
 const {m,b,f}=location14(),a=[]
 function add(title,x,y,z,w,h,d,fn,kind,range=7){
  const r=dist(x,z)
  if(r<range)a.push({title,x,y,z,w,h,d,fn,kind,r})
 }
 if(fly5)return a
 if(!seat&&!sports.kind){
  if(!b){
   for(const b of V21.bars24)if(Math.abs(p.x-b.x)<1.19)add('抓杠',b.x,b.y,b.z,1.94,.35,.217,()=>mount24(b),'bar24',2.42)
   for(const x of tableCourt43.cols)for(const z of tableCourt43.rows)add('打乒乓球',x,.785,z,1.66,.921,2.81,()=>tablePanel212(x,z),'ping212',3.48)
   add('飞盘架',76.74,.663,-49.81,1.43,1.02,.65,discPanel212,'disc212',2.67)
  }else if(b===A5&&f===2)add('共用球网',-79,BASKET+1.18,-79.68,1.632,2.041,1.14,netPanel212,'net212',5.21)
 }
 if(nearReader23())add('刷卡存钱',north23.machineX,1.406,north23.machineZ,.94,1.16,.62,()=>meal23(),'reader23',2.4)
 if(!b&&!seat){
  for(const d of campus211.phones)add('亲情电话',d.x+.21,1.46,d.z,.511,1.05,.837,()=>call211(d),'phone211',2.7)
  for(let i=-3;i<=3;i++)add(S.airing211?'收被子':'晒被子',82.2,1.674,-23.5+i*2.306,.36,1.33,2.29,dry211,'dry211',2.75)
  if(inStation21())add('扔垃圾',105.1,1.15,-33.6,2.02,1.833,2.925,waste21,'waste21',8.1)
  for(const z of V21.bins)add('白漆垃圾箱',V21.bx,1,z,3.245,1.887,2.013,waste21,'waste21',3.99)
 }
 if(b===A5&&f===1&&!seat)add('汽水窗口',-84.95,1.33,-48.07,3.35,2.51,.89,drinks211,'soda211',4.32)
 if(!m&&b===Q5&&f===Q5.n)add('西窗 · 小相机',-43.128,Q5.base+5*Q5.H+1.493,-91.846,.5,1.852,2.72,westMenu20,'west',2.09)
 if(b===Q5&&!seat)liftTargets20(add,f)
 if(!m&&b?.bath20&&b.bath20[f-1])for(const m of b.bath20[f-1]){if(!m)continue;let [x,z]=world(m,0,0);if(p.z<z)add(m.label,x,level(m)+1.486,z,1.27,2.02,.25,()=>bathMenu20(m),'bathdoor',2.35)}
 if(m){
  const h=level(m)
  function loc(title,x,y,z,w,H,d,fn,kind){
   const pt=world(m,x,z)
   add(title,pt[0],h+y,pt[1],m.b.c?w:d,H,m.b.c?d:w,fn,kind,10)
  }
  if(m.kind==='bath')bathTargets20(m,loc)
  if(m.kind==='class'){
   dutyTargets20(m,loc)
   for(const d of m.seats13){
    const {x,z,side}=d,n=deskName(d)
    loc('信封',x+.137,.848,z-side*.119,.122,.034,.176,()=>letter(m,d),'letter')
    if(d.graded20?.visible)loc('批改的作业',d.graded20.position.x,d.graded20.position.y,d.graded20.position.z,.221,.043,.174,()=>deskPanel(m,d),'marked20')
   if(S.books[deskKey(m,d)])loc('阅读《'+S.books[deskKey(m,d)]+'》',d.book.position.x,d.book.position.y+.022,d.book.position.z,.267,.036,.205,()=>{seated(m,d);reader20(S.books[deskKey(m,d)],null,m)},'shelf')
   else if(d.stack20&&!m.papers14.visible){
    const {x:u,y:v,z:w}=d.stack20.position
    loc('桌上样书 · '+d.title20,u,v,w,.253,.036,.188,()=>{seated(m,d);reader20(d.title20,null,m)},'shelf')
   }
   if(m.papers14.visible)loc('试卷',x-.006,.867,z-side*.071,.208,.02,.21,()=>readPaper(m,d),'paper')
    loc(n,x,.725,z,.434,.21,.624,()=>deskPanel(m,d),'desk')
    loc('坐下 · '+n,x+.34,.541,z,.297,.53,.434,()=>seated(m,d),'chair')
   }
   loc('讲桌 · 投影',-m.w*.5+1.025,.92,m.d*.5,.6,.42,1.27,()=>projectMenu20(m),'lectern20')
   if(av20?.m===m&&av20.on)loc('投影 · 下一页',-m.w*.5+.531,1.639,m.d*.5,.14,1.394,3.469,()=>nextPage20(1),'slide20')
   loc('教室黑板',-m.w/2+.32,1.62,m.d/2,.136,1.43,4.79,()=>lessonMenu20(m),'board')
   loc('窗边绿植',m.w*.5-.313,1.071,m.d-.665,.49,1.21,.659,()=>gardenMenu20(m),'pot20')
   loc('墙上的课表',1.935,1.523,.12,.64,.558,.103,()=>timetable19(m),'schedule20')
   loc('班级荣誉',1.014,2.012,.129,.785,1.31,.119,()=>classRecord20(m),'ribbon20')
   loc('班级板报',m.w*.5-.19,1.69,m.d*.5,.14,1.236,3.716,()=>bulletinMenu20(m),'bulletin20')
   const fx=(k,t)=>k==='open'?setEffect(m,k,!m.effects13[k]):useFitting20(m,k,t)
   for(let s of wings5){
    let w=m.effects13.drape?m.w*.5:.79
    loc('窗帘',s*(m.w*.5-w/2),1.75,m.d-.296,w,2.33,.176,()=>fx('drape'),'curtain')
   }
   const h20=m.hardware20
   loc('门边开关',h20.x,1.325,.151,.259,.282,.131,()=>fx('lamp'),'rocker20')
   loc('窗帘拉绳',h20.cordX,1.797,m.d-.437,.24,1.147,.136,()=>fx('drape'),'string20')
   for(let t of m.panes19)loc('窗户',t.x,1.81,m.d-.192,t.w,1.94,.159,()=>fx('vent',t),'window')
   loc('教室门',m.u+(m.effects13.open?1.054:0),1.08,-.183,1.08,2.1,.2,()=>fx('open'),'door')
   for(let x of [-1,0,1])for(let z of [1.09,3.12,5.154])loc('灯',x*m.w*.314,m.b.H-.39,z,1.48,.24,.32,()=>fx('lamp'),'lamp')
  }else if(m.kind==='bed'){
   for(let i=0;i<8;i++){
    let t=bedInfo(m,i)
    loc(t.label,t.x,t.y+.171,t.z,lodgings7(m.b,m).W,.83,lodgings7(m.b,m).L,()=>bedPanel(m,i),'bed')
    let s=i<4?1:-1
    loc((i+1)+' 号柜',s*(m.w/2-.353),.59+(i%4>1?.997:0),.371+.407*(i%2),.54,.97,.397,()=>lockerPanel(m,i+1),'locker')
   }
  }else if(m.kind==='water'){
   loc('涮拖把',0,.574,5.429,.836,1.2,.715,()=>wetMop20(m),'cold20')
   for(let s of wings5){
    for(let z of [1.84,2.951,4.062])loc('洗手',s*3,1.139,z,.896,1.042,1.03,()=>beginWater19(m,true,{s,z}),'wash')
    for(let u of [-.429,.429]){
     let x=s*1.42+u
     loc('接热水',x,1.347,5.604,.915,1.37,.73,()=>beginWater19(m,false,{x}),'water')
    }
   }
  }else if(m.kind==='library'||m.kind==='lift'){
   libraryTargets20(m,loc)

  }else if(m.kind==='press'){
   for(let s of wings5)loc((S.job19?.state==='tray'&&S.job19.machine===(s>0?1:0)?'取卷 · ':'速印机 · ')+(s>0?2:1)+' 号机',s*1.64,.986,4.358,1.928,1.596,1.731,()=>printer19(s>0?1:0),'press')
  }else if(['meeting','office'].includes(m.kind)){
   if(m.kind==='office')staffTargets20(m,loc)
   for(let s of wings5)for(let j=0;j<3;j++){
    const x=s*((m.kind==='meeting'?1.289:deskBank20(m)-.844)),z=m.kind==='office'?deskRow20(j):1.734+j*1.59,[X,Z]=world(m,x,z)
    loc('坐下',x,.6,z,.51,.82,.53,()=>m.kind==='office'?staffSeat20(m,(s>0?3:0)+j):pose(X,Z,h+1.24,-s*m.face*pi/2,-.09,'chair','会议室座椅',{m}),'office')
   }
  }
 }
 if(b===Q5&&f===2&&!m&&Math.abs(p.x)<3.8&&p.z>-92.54)for(let s of wings5)for(let i=0;i<6;i++){
  const z=2.196+.961*i
  add('龙虎榜 · '+report18(s,i).title,3.62*s,Q5.base+Q5.H+1.71,Q5.z+z,.12,1.436,.914,()=>openRank18(s,i),'rank18',9.81)
 }
 if(b===Z5&&!m&&f<=2)add('高考倒计时',Z5.x,Z5.base+2.91,Z5.z-7.48,2.51,1.97,.26,countdownPanel17,'countdown',11)
 if(b&&b.kind==='school'){
  for(let q of b.rooms[f-1]||[])if(q.kind==='class'){
   if(m)continue
   hallwayDisplay20(q,add)
   let [x,z]=world(q,q.u,0)
   if(Math.abs((b.local(p.x,p.z)[1]*q.face)-threshold19(q))>2.412)continue
   if(q.effects13.open){
    const [X,Z]=world(q,q.u+1.052,-.183)
    add('关闭 '+q.label+' 的门',X,level(q)+1.043,Z,1.04,2.102,.192,()=>setEffect(q,'open',false),'door',3.66)
   }
   if(!q.effects13.open)add(q.effects13.open?'关闭 '+q.label+' 的门':'打开 '+q.label+' 的门',x,level(q)+1,z,1.47,2.12,.5,()=>setEffect(q,'open',!q.effects13.open),'threshold',2.6)
  }
  if(f===1&&!m)for(let s of wings5){
   let [x,z]=b.world(s*(b.mid-.24),4.83),q=b.boards14[s],name=(s<0?'西侧':'东侧')+'黑板'
   add(name,x,b.base+1.56,z,.16,1.67,b===Q5?4.65:3.87,()=>writeBoard(q,b.id+'.hall.'+s,name),'hall',9)
  }
 }
 if(b===K20)interactiveShelf20(add)
 if(b?.tables14&&f===1){
  serviceTargets20(add,b)
  for(let [t,[u,v]] of b.tables14.entries())for(let s of wings5)for(let j=-1;j<=1;j++){
   let [x,z]=b.world(u+.812*s,v+.795*j)
   add('食堂座位',x,b.base+.48,z,.48,.47,.48,()=>cafeSit20(cafeChair20(b,t,s,j)),'cafe',6)
  }
 }
 if(!b){
  if(nearPond20())add(wintertime?'荷花池 · 冰窗花':'荷花池 · 寻锦鲤',-31.13,.386,-52.56,4.56,.99,2.8,pondMenu20,'pond20',5.9)
  if(isSnow20()&&!seat)snowTargets20(add)
  for(let [x,z,yaw,Y,name] of outsideSeats)add(name,x,.53,z,2.35,.67,1.84,()=>pose(x,z,Y,yaw,-.084,'bench',name),'bench',4.3)
  add('祈福牌',21,1.92,-68,4.2,4.1,3.68,prayer,'wish',8.7)
  add('一中小卖部',0,1.6,-117,24,3.99,1.44,shop,'shop',16.1)
 }
 if(b===A5&&f===2)for(let s of wings5)for(let u of [-15,-3,3,15]){
  let x=A5.x+.899*16.15*s,z=A5.z+u*1.061
  add('场边长椅',x,BASKET+.52,z,.786,.73,3.82,()=>pose(x,z,BASKET+1.26,-s*pi/2,-.09,'bench','场边长椅'),'sideline',5)
 }
 if(b===A5&&f===2)add('百日誓师',-79,BASKET+4,-91,12,5,.8,ceremony,'pledge',44)
 return a.sort((x,y)=>x.r-y.r)
}
function sitNear(kind){const t=targets().find(o=>o.kind===kind);if(t)t.fn();else notify('请再靠近座椅一些')}
function nearestDesk(m){
 if(seat?.d&&seat.m===m)return seat.d
 return m.seats13.slice().sort((a,b)=>dist(...world(m,a.x,a.z))-dist(...world(m,b.x,b.z)))[0]
}
function choose(){
 if(chin24){
  const q=chin24,label=q.down!=null?'落地':q.pull!=null?'引体中':q.queued?'准备上拉':'引体向上'
  return [label+'　'+q.count+' 次',pull24]
 }
 if(shopping20.run)return ['停下 · '+shopping20.run.name,()=>stopShop20()]
 if(serving20.run)return ['停下 · '+serving20.run.name,()=>stopDining20()]
 if(glide20)return [glide20.stage==='down'?'再飞一次':glide20.stage==='ready'?'更换折法':'结束试飞',gliderAction20]
 if(pool20.action)return [pool20.action.ice?'点出冰花 · '+pool20.action.count+' 瓣':'轻点池水 · '+pool20.touched+' 尾靠近',tapPool20]
 const {m,b,f}=location14()
 if(leafTrip20)return ['停止寻找书签',cancelLeaf20]
 if(activeStudy20&&seat?.d)return ['课桌自习 · '+activeStudy20.label,()=>studyPanel20(seat.m,seat.d)]
 if(fitUse20)return ['停止 · '+fitUse20.name,()=>stopFitting20(true)]
 if(latched20)return [latched20.t>0?'门扇转动中':'正在走到门边',finishDoor20]
 if(chore20)return ['停止'+chore20.name,()=>stopChore20()]
 if(faucet19)return ['停止用水',()=>stopWater19()]
 if(rally212)return ['比赛暂停 · '+rally212.title,matchPanel212]
 if(sports.kind)return ['球场操作',sportsPanel]
 if(!seat&&!fly5){
  const nearby=nearGame212()
  if(nearby)return nearby
 }
 if(fly5)return ['返回地面',takeoff5]
 const special=nearby211();if(special)return special
 if(!b&&!seat&&inStation21())return ['垃圾站 · 扔垃圾',waste21]
 if(!b&&!seat&&atBin21())return ['白漆垃圾箱 · 扔垃圾',waste21]
 if(!b&&!seat&&isSnow20()&&nearSnow20())return [duty20().snow===7?'启凤楼前 · 雪人':'扫雪 · '+snowCount20()+' / 3',snowMenu20]
 if(!b&&!seat&&nearPond20())return [wintertime?'荷花池 · 冰窗花':'荷花池 · 寻锦鲤',pondMenu20]
 if(nearWest20()&&(sin(yaw5)<-.36||p.x< -42.28))return ['六楼以西 · 相机',westMenu20]
 if(!seat&&b===Q5&&liftNear20())return [liftTitle20(f),()=>liftMenu20(f)]
 if(b===Q5&&f===2&&!m&&Math.abs(p.x)<3.8&&p.z>-92.54){
  const s=p.x<0?-1:1,i=clamp(Math.round((p.z-Q5.z-2.196)/.961),0,5)
  return ['龙虎榜 · '+report18(s,i).title,()=>openRank18(s,i)]
 }
 if(b===Z5&&!m&&f<=2&&Math.abs(p.x-b.x)<1.405&&p.z<Z5.z+2.24)return ['高考倒计时',countdownPanel17]
 if(m?.kind==='bath')return [bathTitle20(m),()=>bathMenu20(m)]
 if(m?.kind==='library'||m?.kind==='lift')return [m.label+' · 阅览与借书',()=>library20(m)]
 if(m?.kind==='water'&&S.window20)return [S.can20?'带水回教室':'装一壶凉水',()=>waterPanel19(m)]
 if(m?.kind==='water'&&duty20().gear===2)return [duty20().wet?'涮好拖把 · 返回教室':'水房 · 涮拖把',()=>waterPanel19(m)]
 if(m?.kind==='water')return ['接水与洗手',()=>waterPanel19(m)]
 if(m?.kind==='press')return ['印刷室 · 速印机',()=>printer19()]
 if(m?.kind==='office')return [m.label+' · 电脑与课本',()=>office19(m)]
 if(m?.kind==='class'&&S.window20===m.id13&&S.can20&&!seat)return ['给窗边绿植浇水',()=>gardenMenu20(m)]
 if(m?.kind==='class'&&!seat&&duty20().gear>=0&&duty20().gear<3){
  const d=duty20(),i=d.gear,mask=d.done[m.id13]||0
  if(!(mask&(1<<i)))return [i===2&&!d.wet?'值日 · 去水房涮湿拖把':'值日 · '+chores20[i],()=>toolChoice20(m,i)]
  return ['值日 · 归还工具或换工具',()=>cleanPanel20(m)]
 }
 if(m?.kind==='class')return [m.label+' · 课桌',()=>classPanel(m,nearestDesk(m))]
 if(b===F15&&f===1)return ['静姝阁 · 一楼',()=>{
  panel('静姝阁','高一女生宿舍　/　一楼')
  p14('进门左手边是宿管室，右手边是黑板。走廊两侧的空房间里存放着旧桌椅。')
  p14('二至四楼为寝室，走廊两端可以上楼。')
 }]
 if(m?.kind==='bed')return ['寝室 · '+m.label,()=>dormPanel(m)]
 if(b===K20){
  const [x,z]=K20.local(p.x,p.z)
  for(const q of Object.values(snackStations25)){
   if(Math.abs(x-q.standX)<1.05&&Math.abs(z-q.z)<q.d*.5)return [q.kind+(snackWater25(q.id)?' · 接水':'窗口'),()=>snackMenu25(q.id)]
  }
 }
 if(b===K20)return [shelfPlace20()===-1?'自助结账 · '+basketText20():'小卖部 · '+(basket20().length?'篮中 '+basket20().length+' 件':'逛逛货架'),shop]
 if(b===A5&&f===2)return ['篮球与百日誓师',gymPanel]
 if(b?.tables14&&f===1)return [plateSummary20(b),()=>canteen(b)]
 if(b){
  const a=targets()
  if(a.length)return [a[0].kind==='hall'?'大厅黑板':a[0].title,()=>{
   if(a.length===1||a[0].kind==='office')a[0].fn()
   else{panel('附近的设施',b.name+'　/　'+f+' 楼');for(const q of a)button(q.title,()=>{close();q.fn()})}
  }]
 }
 if(!b){
  const list=targets()
  if(list.length)return [list[0].title,()=>{
   if(list.length===1)list[0].fn()
   else{panel('花园','附近的活动');for(let q of list)button(q.title,()=>{close();q.fn()})}
  }]
  if(onPitch(p.x,p.z))return ['踢足球',()=>sportStart('foot')]
 }
 return ['校园生活',home]
}
function home(){
 panel('想去哪里？','凤城一中　/　'+stamp())
 for(const [t,j,sub] of [
  ['一年一班',3,'考试、写信、黑板'],['三年十六班',72,'文科卷'],['启凤楼大厅',1,'两侧板报'],['洲慎居 409',48,'休息、储物'],
  ['体育馆二楼',69,'篮球'],['大礼堂',70,'百日誓师'],['操场中圈',68,'踢足球'],['小花园',18,'祈福树'],['小卖部',29,'购物'],['学生食堂',5,'用餐'],['荷花池',71,'坐下看晚霞']
 ])button(t,()=>warp5(j),sub)
}
function gymPanel(){
 panel('二楼大礼堂','体育馆　/　双球场')
 main('打篮球',()=>sportStart('basket'),'两块场地 · 4 个篮筐')
 button('羽毛球与排球',netPanel212,'共用绿场 · 换网或练习')
 if(targets().some(o=>o.kind==='sideline'))button('坐在场边',()=>sitNear('sideline'))
 button('百日誓师',ceremony,'在大屏留下口号')
 p14('拖动瞄准篮筐。按住 J 或投篮按钮，进绿区时松开，投中加 2 分。R 召回。')
}
function recall(){
 if(rally212){matchPanel212();return}
 const t=sports
 if(!t.kind||t.motion20?.shot)return
 const held=t.held
 if(practice20&&t.kind==='foot'&&practice20.step<6&&held)return pointPractice20()
 if(!held)retrieve20(t,true)
 if(practice20)pointPractice20(true)
 else if(held){
  const foot=t.kind==='foot',q=foot?vec((Math.abs(p.x)>2?p.x>0:sin(yaw5)>0)?48:-48,soccerFloor+.116,7):hoop()
  yaw5=Math.atan2(q.x-p.x,p.z-q.z)
  pitch5=foot?-.344:Math.atan2(q.y-p.y-1.6,dist(q.x,q.z))
 }
}
function sportsPanel(){
 sports.charge=null
 panel(sports.kind==='foot'?'足球场':'篮球场','运动　/　'+stamp())
 p14(sports.kind==='foot'?'用 WASD 或摇杆带球。朝两个白色球门移动，按住 J 蓄力，松开踢出。压低视角踢地滚球，抬头挑射。球会被外圈弹回。':'靠近任一篮筐，拖动瞄准。按住 J 或投篮按钮，蓄力条进入绿区后松手。')
 main('继续运动',close);button('召回球',()=>{recall();close()},'R')
 practiceMenu20()
 if(sports.kind==='foot')button('折一架纸飞机',gliderDesk20,flightText20())
 button('结束运动',()=>{sportStop();close()})
}
function clickWorld(x,y){
 if(chin24)return pull24()
 if(shopping20.run)return stopShop20()
 if(serving20.run)return stopDining20()
 if(west20)return
 if(glide20&&!paused5()){if(glide20.stage==='down')readyGlide20();return}
 if(pool20.action)return tapPool20(x,y)
 if(chore20){stopChore20();return}
 if(E15.photo){aim15(x,y);return}if(latched20)return finishDoor20();if(fitUse20)return stopFitting20(true);if(paused5()||fly5||!hud5)return
 if(rally212){strike212();if(rally212?.disc)releaseDisc212(.69);return}
 if(sports.kind){if(!sports.held&&!sports.motion20?.shot)recall();return}
 if(faucet19)return
 const t=aim19(x,y)
 if(t)t.fn()
 else if(location14().m)choose()[1]()
 else if(inside5===A5||inside5===K20||inside5?.tables14)choose()[1]()

}
let timer=0
function after(dt){
 if((timer-=dt)>0)return;timer=.125
 updateAim19()
 inspect19.hidden=!canInspect19()
 const [n]=choose()
 if(n!==near){near=n;by('near').replaceChildren();node('kbd','E',by('near'));node('span',n,by('near'))}
 by('exit').hidden=!chin24&&!seat&&!sports.kind&&!pool20.action&&!glide20
 by('exit').textContent=chin24?'松手':glide20?'收好飞机':pool20.action?'离开池边':sports.kind?'结束运动':seat?.kind==='bunk'?'下床':'起身'
}
function leave(){
 stopBar24()
 hang211()
 stopShop20(true);hideBasket20();refill20()
 if(serving20.shown)serving20.shown.o.visible=false
 stopDining20(true)
 stopFitting20(true)
 cancelLeaf20()
 closeWest20()
 stowPlane20()
 untie20()
 finishDoor20()
 stopChalk20()
 resetStudy20()
 finishPond20()
 stopChore20()
 endTyping20()
 stopProject20(true)
 hideDrawer20()
 resetBath20()
 cancelLift20()
 hideMarkers19();stopWater19();resetActor16();stand(true);sportStop();modalClose=null;close();timer=0
}
function key(e){
 if(chin24){
  if(e.code==='Space')e.preventDefault()
  if(!e.repeat){
   if(['Space','KeyE','KeyJ','KeyQ'].includes(e.code))pull24()
   if(e.code==='Escape')drop24()
  }
  return true
 }
 if(phone211){if(e.key==='Escape'&&!e.isComposing)close();return true}
 if(campus211.letter)return true
 if(shopKey20(e))return true
 if(plateKey20(e))return true
 if(fitUse20){
  if(e.repeat)return true
  const cancel=['KeyW','KeyA','KeyS','KeyD','KeyE','KeyQ','Escape','Space','KeyM','KeyP','KeyF','KeyL','KeyB','KeyU','KeyI','KeyG','KeyT']
  if(!cancel.includes(e.code))return true
  stopFitting20(true)
  if(['KeyE','KeyQ','Escape'].includes(e.code))return true
 }
 if(leafTrip20){if(!e.repeat)cancelLeaf20();return true}
 if(west20)return westKey20(e)
 if(glide20&&gliderKey20(e))return true
 if(bell20.run&&['KeyW','KeyS','KeyA','KeyD','KeyE','KeyQ','Escape','Space'].includes(e.code)){untie20();if(e.code==='Escape')return true}
 if(latched20&&['KeyQ','KeyE','KeyB','KeyM','KeyL','Space','Escape','KeyT'].includes(e.code)){if(e.code==='Escape')finishDoor20();return true}
 if(chalkActor20&&['Escape','Space','KeyE','KeyQ','KeyW','KeyA','KeyS','KeyD','KeyM','KeyT','KeyB','KeyC'].includes(e.code)){stopChalk20();if(e.code==='Escape')return true}
 if(pool20.action){
  if(['KeyE','Space','KeyQ'].includes(e.code)&&!e.repeat)tapPool20()
  if(['Escape','KeyW','KeyA','KeyS','KeyD'].includes(e.code)){finishPond20();return true}
  if(['KeyB','KeyM','KeyT','KeyF'].includes(e.code))finishPond20()
  else return true
 }
 if(chore20){if(['Escape','KeyE','KeyQ','KeyW','KeyA','KeyS','KeyD','KeyM'].includes(e.code))stopChore20();return true}
 if(washing20&&e.code==='Escape'){endWash20(false);return true}
 if(lift20.lock){if(e.code==='Escape')cancelLift20(true);return true}
 if(locked||markerKey19(e))return true
 if(faucet19&&e.code==='Escape'){stopWater19();return true}
 if(key16(e)||key15(e))return true
 if(!veil.hidden){
  if(e.key==='Escape'&&!e.isComposing){e.preventDefault();close()}return true
 }
 if(paused5())return false
 if(e.repeat&&['KeyB','KeyE','KeyR','KeyJ','KeyT'].includes(e.code))return true
 switch(e.code){
  case 'KeyL':if(!e.repeat)showMarkers19();return true
  case 'BracketLeft':case 'BracketRight':
   if(activeStudy20?.mode==='拆信'&&!e.repeat){stepLetter20(e.code==='BracketLeft'?-1:1);return true}
   if(activeStudy20?.mode==='读书'&&!e.repeat){stepReader20(e.code==='BracketLeft'?-1:1);return true}
   if(av20&&av20.on){if(!e.repeat)nextPage20(e.code==='BracketLeft'?-1:1);return true}
   break
  case 'KeyQ':if(!e.repeat&&!E15.photo&&!fly5&&!sports.kind&&!faucet19){const obj=aim19();if(obj)obj.fn();else choose()[1]()}return true
  case 'KeyB':bag();return true
  case 'KeyE':choose()[1]();return true
  case 'KeyT':dayPanel();return true
  case 'KeyK':if(sports.kind==='basket'&&!e.repeat){swapHand20();return true}break
  case 'KeyR':if(sports.kind&&!sports.motion20?.shot)recall();return true
  case 'KeyJ':startCharge();return true
  case 'Escape':if(seat||sports.kind){stand();sportStop();return true}break
  case 'Space':if(seat){e.preventDefault();stand();return true}break
 }
 return false
}
function validSave(d){
 if(d?.pocket23!=null&&(!Number.isSafeInteger(d.pocket23)||d.pocket23<0))return false
 const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
 const question=q=>plain(q)&&names.includes(q.subject)&&Array.isArray(q.options)&&q.options.length===4&&q.options.every(x=>typeof x==='string')&&typeof q.q==='string'&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4
 const validExam=q=>plain(q)&&Array.isArray(q.qs)&&q.qs.length&&q.qs.every(question)&&Array.isArray(q.picks)&&q.picks.length===q.qs.length&&q.picks.every(i=>Number.isInteger(i)&&i>=-1&&i<4)&&Number.isInteger(q.at)&&q.at>=0&&q.at<q.qs.length&&rooms.get(q.room)?.seats13?.[q.i]
 if(d?.frost20!=null&&(!Array.isArray(d.frost20)||d.frost20.length>28||!d.frost20.every(n=>Number.isInteger(n)&&n>=0&&n<=65535)))return false
 if(!validPad20(d,plain))return false
 if(!validShop20(d,plain))return false
 if(!validMeal20(d,plain))return false
 if(!validPost20(d,plain))return false
 if(!validPins20(d,plain))return false
 if(d?.ribbon20!=null&&(!Number.isInteger(d.ribbon20)||!cordNames20[d.ribbon20]))return false
 if(!validPractice20(d,plain))return false
 if(!validFlights20(d,plain))return false
 if(d?.pressLeaf20!=null&&(!Number.isInteger(d.pressLeaf20)||d.pressLeaf20<0||d.pressLeaf20>15))return false
 if(!validGardens20(d,plain))return false
 if(!validDeck20(d))return false
 if(!validGrading20(d,plain,question))return false
 if(!validLessons20(d,plain))return false
 if(!validDuty20(d,plain))return false
 if(!validBooks20(d,plain))return false
 if(d?.job19!=null){
  let j=d.job19,m=classes5.find(c=>c.id13===j?.to)
  if(!m||typeof j.title!=='string'||!['tray','bag','ready'].includes(j.state)||!Array.isArray(j.qs)||!j.qs.length||j.qs.length>12||!j.qs.every(q=>question(q)&&subjects(m).includes(q.subject))||(j.state==='tray'&&![0,1].includes(j.machine)))return false
 }
 if(d?.hot19!=null&&(!Number.isInteger(d.hot19)||d.hot19<0||d.hot19>3))return false
 if(d?.stamps19!=null&&(!Array.isArray(d.stamps19)||!d.stamps19.every(j=>Number.isInteger(j)&&j>=0&&j<=6)))return false
 if(d?.loans19!=null&&(!plain(d.loans19)||!Object.keys(d.loans19).every(k=>names.includes(k))))return false
 if(d?.power19!=null&&(!plain(d.power19)||!Object.values(d.power19).every(x=>typeof x==='boolean')))return false
 return d?.version===14&&['bag','effects','writing','lockers','books','issued'].every(k=>plain(d[k]))&&['cash','minutes','days','energy','goals','basket'].every(k=>Number.isFinite(d[k]))&&d.minutes>=0&&d.minutes<1440&&
 Array.isArray(d.imports)&&d.imports.every(question)&&Array.isArray(d.exam)&&d.exam.every(validExam)&&(!d.pending||validExam(d.pending))&&
 Object.entries(d.writing).every(([k,v])=>typeof v==='string'&&v.length<=1500&&(!k.includes('.desk.')||rooms.get(k.split('.desk.')[0])?.seats13?.[+k.split('.desk.')[1]-1]))&&Object.values(d.books).every(s=>names.includes(s))&&Object.values(d.issued).every(s=>s===true||Array.isArray(s?.qs)&&s.qs.length<=12&&s.qs.every(question))&&
 (!d.point||Array.isArray(d.point)&&d.point.length===5&&d.point.every(Number.isFinite))&&Object.values(d.effects).every(o=>plain(o)&&Object.values(o).every(v=>typeof v==='boolean'))
}
let reloading=false
by('near').onclick=()=>choose()[1]()
by('exit').onclick=()=>{if(chin24)drop24();else if(glide20)stowPlane20();else if(pool20.action)finishPond20();else if(sports.kind)sportStop();else stand();after(1)}
by('close').onclick=close;veil.onclick=e=>{if(e.target===veil)close()}
by('time').onclick=dayPanel;by('bag').onclick=bag
$('light').onclick=dayPanel
for(const [name,i] of [['教室',3],['寝室',48],['卫生角',124],['中央楼梯',92],['电梯',119],['洗手间',120],['图书馆',123],['西窗',127],['理科卷',3],['文科卷',72],['足球',68],['篮球',69],['百日誓师',70],['印刷室',113],['电脑',114],['东翼',94],['水房',97],['教导主任室',104],['龙虎榜',85],['羽毛球场',88],['校园航拍',77],['砖广场',81],['倒计时',4],['高三大厅',73],['祈福树',18],['小卖部',29]]){
 button(name,()=>{warp5(i);if(name.endsWith('卷')){let m=here13();examPanel(m,nearestDesk(m))}},'','',by('links'))
}
addEventListener('pointerup',e=>{
 if(grip5?.id===e.pointerId&&!grip5.drag&&grip5.dist<6&&Math.hypot(e.clientX-grip5.x,e.clientY-grip5.y)<(grip5.touch?8:6)&&e.button===0)clickWorld(e.clientX,e.clientY)
},true)
for(let evt of ['pointerdown','keydown'])addEventListener(evt,unlock,{capture:true,once:true})
addEventListener('pagehide',()=>{if(!reloading)store()})
document.addEventListener('visibilitychange',()=>{
 clearPace23();prev5=performance.now()
 if(document.hidden){releaseInput();if(!reloading)store()}
})
// Synthetic environmental effects. All audio is local and starts on a gesture.
const sound15={last:p.clone(),dist:0,at:0,hit:0,next:1,thunder:0,tracks:[],market:0}
function initAudio15(){
 const c=audioCtx,A=sound15
 if(!c||c.state!=='running'||A.master)return
 A.master=c.createGain();A.master.gain.value=.0001;A.master.connect(c.destination)
 A.echo=c.createConvolver();A.rev=c.createGain()
 let buf=c.createBuffer(1,c.sampleRate*.73|0,c.sampleRate)
 let ch=buf.getChannelData(0)
 for(let i=0;i<ch.length;i++)ch[i]=(Math.random()*2-1)*(1-i/ch.length)**3
 A.echo.buffer=buf;A.echo.connect(A.rev);A.rev.connect(A.master)
 A.noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate)
 ch=A.noise.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1
 for(let f of [320,3100,6800,1270]){
  let s=c.createBufferSource(),filter=c.createBiquadFilter(),g=c.createGain()
  s.buffer=A.noise;s.loop=true;filter.type='bandpass';filter.frequency.value=f;filter.Q.value=f===6800?20:.77
  g.gain.value=0;s.connect(filter);filter.connect(g);g.connect(A.master);s.start()
  A.tracks.push(g)
 }
}
function fx15(freq,end,dur,level,delay=0,pure=false,pan=0){
 let A=sound15,c=audioCtx;if(!A.master||!S.amb15||c.state!=='running')return
 let t=c.currentTime+delay,g=c.createGain(),s,send
 if(pure){send=s=c.createOscillator();s.type='sine'}
 else{
  s=c.createBufferSource();s.buffer=A.noise;send=c.createBiquadFilter();send.type='bandpass';send.Q.value=.72;s.connect(send)
 }
 send.frequency.setValueAtTime(freq,t);send.frequency.exponentialRampToValueAtTime(end,t+dur)
 let dest=g
 if(pan&&c.createStereoPanner){dest=c.createStereoPanner();dest.pan.value=clamp(pan,-1,1);g.connect(dest)}
 g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(level,t+Math.min(.021,dur*.18));g.gain.exponentialRampToValueAtTime(.00001,t+dur)
 send.connect(g);dest.connect(A.master);dest.connect(A.echo);s.start(t);s.stop(t+dur+.02)
}
function snd15(k,pos){
 const a=pos?Math.min(1,2/Math.max(.1,p.distanceTo(pos))):1
 const pan=pos?((pos.x-p.x)*cos(yaw5)+(pos.z-p.z)*sin(yaw5))*.17:0
 if(k==='bounce'||k==='kick'){fx15(k==='bounce'?174:110,53,.254,.18*a,0,true,pan);fx15(620,134,.14,.49*a,0,false,pan)}
 if(k==='page'||k==='drape'||k==='vent')for(let i=0;i<4;i++)fx15(980+i*236,3660,.22,.11,i*(k==='page'?.034:.098))
 if(k==='chalk')for(let i=0;i<6;i++)fx15(3750,1200+Math.random()*2610,.083,.12,i*.069)
 if(k==='lamp'||k==='open'){fx15(2330,120,.08,.44);if(k==='open')fx15(214,87,.217,.163,.17,true)}
}
function audioTick15(dt){
 initAudio15()
 const A=sound15,c=audioCtx
 if(!A.master)return
 const m=here13(),o=inside5?.19+.48*(m?.light20?.rail20.value.x||0):1
 const active=S.amb15&&!document.hidden
 A.master.gain.setTargetAtTime(active?S.vol15*.73:0,c.currentTime,.08)
 if(!active)return
 const vals=[(.032+.09*E15.cover)*(.68+.27*sin(clock*.85))*o,(.009+.235*E15.rain)*o,S.season15===1?o*.028*(1+sin(7*clock))*(1-ambientNight13.value):0,inside5===A5&&feet4.floor<A5.H?.061:.0]
 A.tracks.forEach((g,i)=>g.gain.setTargetAtTime(vals[i],c.currentTime,.34))
 A.rev.gain.setTargetAtTime(inside5?(m?.15:.52):.026,c.currentTime,.18)
 const dx=A.last.x-p.x,dz=A.last.z-p.z,r=Math.hypot(dx,dz);A.last.copy(p)
 const walking=!paused5()&&feet4.ground&&!seat&&!fly5&&r>.0005&&r<.66&&dt>.0001
 if(!walking||!S.steps17)A.dist=0
 else{
  const speed=r/dt,run=speed>4.65
  const foot=A16.hit20
  if(foot!==A.stroke20&&clock-foot<.12&&clock>A.at){
   A.stroke20=foot;A.dist=0;A.at=clock+(run?.153:.19)
   const snow=S.season15===3,grass=!inside5&&onPitch(p.x,p.z)
   const f=(inside5?725:grass?414:snow?1140:625)*(.89+Math.random()*.2)
   const g=S.steps17*(run?.89:.71)*(inside5?.79:1)*(.91+.12*Math.random())
   A.side=-(A.side||1)
   fx15(f,122,.108,.127*g,0,false,A.side*.11)
   fx15(108,56,.086,.021*g,0,true)
   fx15(f*1.8,f*.83,.083,.039*g,.039,false,A.side*.14)
  }
 }

 if(A.next<clock){
  A.next=clock+3+Math.random()*7
  if(!E15.flakes&&E15.cover<.63&&ambientNight13.value<.34){
   const pan=2*Math.random()-1,f=1950+Math.random()*680
   fx15(f,3980,.182,o*.043,0,true,pan);fx15(3490,f,.13,o*.036,.14,true,pan)
  }
  if(inside5===A5&&feet4.floor<A5.H){fx15(820,770,.23,.047,0,true,.52);fx15(1830,1630,.42,.028,.09,true,.52)}
 }
 if(A.thunder<clock&&E15.rain>.81){A.thunder=clock+11+Math.random()*18;fx15(220,49,2.94,.87*o);fx15(650,92,1.69,.64*o,.32)}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&sound15.master)sound15.master.gain.setTargetAtTime(0,audioCtx.currentTime,.045)})

const skies15=['晴天','多云','阴天','小雨','大雨','雨后','晨雾','小雪','大雪'],seasons15=['春日','盛夏','金秋','冬雪']
const levels15=[[0,0,0,0,0],[.46,0,0,0,0],[.89,0,0,.13,0],[.75,.38,.61,.17,0],[.958,1,.93,.37,0],[.28,0,1,.063,0],[.52,0,.28,1,0],[.62,0,0,.28,.42],[.9,0,0,.68,1]]
const film=E15,by15=id=>$(id+'15')
function start15(){
 setup15()
 for(let [k,v] of Object.entries({season15:1,sky15:0,cycle15:false,adapt15:true,amb15:true,vol15:.45}))if(typeof S[k]!==typeof v)S[k]=v
 if(!Number.isFinite(S.steps17))S.steps17=.26
 S.steps17=clamp(S.steps17,0,1)
 if(!skies15[S.sky15])S.sky15=0
 if(!seasons15[S.season15])S.season15=1
 film.points=[];film.next=clock+95;film.ticks=0;film.sum=0
 $('env15').onclick=envPanel15;$('snow').onclick=envPanel15;$('film15').onclick=()=>toggle15(true)
 select15(true);film.time=S.minutes/60
}
function select15(immediate=false){
 const s=S.season15,w=S.sky15
 if(film.season!==s){renderer.shadowMap.needsUpdate=true;lake4.dirty=true}
 film.season=s;film.wx=w;wintertime=s===3;summer.visible=!wintertime;winter.visible=wintertime
 $('env15').textContent=skies15[w];$('snow').textContent=seasons15[s]
 if(immediate)blend15(1)
 refreshSnow20()
}
function blend15(t){
 const a=levels15[film.wx]
 ;['cover','rain','wet','fog','flakes'].forEach((k,i)=>film[k]+=(a[i]-film[k])*t)
}
function option15(host,name,current,fn){
 const b=button(name,fn,'',current?'primary active':'',host)
 b.setAttribute('aria-pressed',String(!!current))
}
function envPanel15(){
 panel('校园四季',stamp()+'　/　'+seasons15[film.season]+' · '+skies15[film.wx])
 const r=row()
 seasons15.forEach((s,i)=>option15(r,s,i===film.season,()=>{
  S.season15=i;if(i!==3&&S.sky15>=7)S.sky15=0
  if(i===3)S.sky15=7
  select15();store();envPanel15()
 }))
 const grid=node('div',null,body,'row opt15')
 skies15.forEach((s,i)=>option15(grid,s,i===S.sky15,()=>{
  S.sky15=i;if(i>=7)S.season15=3
  if(i>=3&&i<=5&&S.season15===3)S.season15=2
  S.cycle15=false;select15();store();close()
 }))
 if(isSnow20())snowDiary20()
 const pair=row()
 for(let [n,k] of [['天气变化','cycle15'],['环境音效','amb15'],['自动调节分辨率','adapt15']]){
  button(n+'　'+(S[k]?'开':'关'),()=>{S[k]=!S[k];film.next=clock+95;unlock();if(k==='adapt15'){clearPace23();autoScale15=1;resize()}store();envPanel15()},'',S[k]?'primary':'',pair)
 }
 const slider=node('input');slider.type='range';slider.min=0;slider.max=100;slider.value=S.vol15*100;slider.setAttribute('aria-label','环境音量')
 slider.oninput=()=>S.vol15=+slider.value/100;slider.onchange=()=>store()
 p14('环境音量　·　校园电铃在时钟中单独调整')
 const steps=node('input');steps.type='range';steps.min=0;steps.max=100;steps.value=Math.round(S.steps17*100);steps.setAttribute('aria-label','脚步音量')
 const tag=p14('');steps.oninput=()=>{S.steps17=+steps.value/100;tag.textContent='脚步音量　·　'+(+steps.value?steps.value+'%':'静音')};steps.onchange=()=>store();steps.oninput()
 button('时间与铃声',dayPanel,clockText())
 main('回到校园',close)
}
function presets15(){
 const r=node('div',null,body,'row opt15')
 for(let [n,t] of [['黎明',300],['日出',390],['早读',480],['正午',720],['金色夕阳',1050],['蓝调',1170],['晚自习',1260],['深夜',1380]]){
  button(n,()=>{S.auto=false;setTime(t,true);store();close()},'','',r)
 }
 button('季节、天气与环境音',envPanel15,skies15[film.wx])
}
function advance15(dt){
 if(west20){westWorld20();return}
 film.time=S.minutes/60
 if(S.cycle15&&clock>film.next){
  let order=S.season15===3?[0,1,2,7,8,6]:[0,1,2,3,4,5,6]
  S.sky15=order[(order.indexOf(film.wx)+1)%order.length];select15();store();film.next=clock+95
 }
 blend15(1-Math.exp(-dt*2.61))
 audioTick15(dt)
 let indoor=inside5&&!fly5
 let target=(indoor?.081:.009)+(indoor&&here13()?.effects13.lamp===false?.053:0)
 const tone=climate15.tone15.value;tone.x+=(target-tone.x)*(1-Math.exp(-dt*2.5))

}
const lensValue=()=>climate15.film15.value
function paintLens15(){
 const v=lensValue()
 by15('mm').textContent=by15('f').value+' mm'
 by15('depth').textContent=by15('d').value==='0'?'关闭':v.y.toFixed(1)+' m'
 by15('ev').textContent=(+by15('b').value/10).toFixed(1)+' EV'
 by15('dur').textContent=by15('len').value+' 秒'
 by15('info').textContent=film.play?'正在播放路线':film.points.length+' 个机位　·　点击画面对焦'
 by15('run').textContent=film.play?'停止':'播放'
 by15('drone').textContent=fly5?'回到地面':'无人机'
 by15('rec').textContent=film.rec?'停止录像':'开始录像'
 by15('rec').classList.toggle('red',!!film.rec)
}
function frame15(dt){
 if(film.play||fly5)hideBasket20()
 if((film.play||fly5)&&serving20.shown)serving20.shown.o.visible=false
 cordPulse20.now.value=clock
 if(sports.kind&&!rally212&&!film.photo&&!film.play)gameLens20(dt)
 if(west20)return westView20(dt)
 if(film.play){
  const u=film.play,t=clamp((clock-u.start)/u.length,0,1),s=t*t*(3-2*t)*(film.points.length-1),i=Math.min(Math.floor(s),film.points.length-2)
  let a=film.points[i],b=film.points[i+1],q=s-i
  if(film.points.length===2)cam.position.copy(a.p).lerp(b.p,q);else cam.position.copy(u.path.getPoint(t*t*(3-2*t)));T.Quaternion.slerp(a.q,b.q,cam.quaternion,q)
  cam.fov=a.fov+(b.fov-a.fov)*q;lensValue().lerpVectors(a.look,b.look,q);cam.updateProjectionMatrix()
  sky.position.copy(cam.position);visibility5()
  if(t>=1)stopRoute15()
 }else if(film.photo){
  cam.fov=360/pi*Math.atan(18/(+by15('f').value*cam.aspect));cam.updateProjectionMatrix()
  let v=lensValue();v.x=by15('b').value/10;v.z=+by15('d').value;v.w=by15('grade').selectedIndex
 }
}
function stopRoute15(){
 const auto=film.play?.record;film.play=false
 if(auto&&film.rec)record15();paintLens15()
}
function toggle15(on){
 if(!on)leaveSnowPhoto20()
 if(on){menu5(false);sportStop();close();film.prevHUD=hud5;clean5(false)}
 else{stopRoute15();if(film.rec)record15();clean5(film.prevHUD??true);by15('grid').hidden=true;lensValue().set(0,4,0,0)}
 document.body.classList.toggle('photo15',on);film.photo=on;by15('camera').hidden=!on
 if(on)paintLens15()
}
function key15(e){
 if(!veil.hidden)return false
 if(e.code==='KeyP'){if(!e.repeat)toggle15(!film.photo);return true}
 if(film.photo){
  if(e.code==='Escape'){if(film.play)stopRoute15();else toggle15(false);return true}
  if(e.code==='Enter'){if(!e.repeat)saveShot15();return true}
  if(e.code==='KeyF'){if(!e.repeat){takeoff5();paintLens15()}return true}
  return !['KeyW','KeyA','KeyS','KeyD','KeyC','Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','ShiftLeft','ShiftRight'].includes(e.code)
 }
 if(e.code==='KeyG'){if(!e.repeat)envPanel15();return true}
 return false
}
function aim15(x,y){
 if(film.play)return
 cam.updateMatrixWorld()
 let ray=new T.Raycaster();ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam)
 const meshes=[]
 scene.traverseVisible(o=>{if(o.isMesh&&o!==sky&&!o.material?.transparent&&o.geometry.attributes?.position)meshes.push(o)})
 const hit=ray.intersectObjects(meshes,false)[0]
 lensValue().y=hit?clamp(-hit.point.clone().applyMatrix4(cam.matrixWorldInverse).z,.12,380):160
 if(!+by15('d').value)by15('d').value=6
 let marker=by15('dot');marker.style.left=x+'px';marker.style.top=y+'px';marker.hidden=false
 clearTimeout(film.dotTimer);film.dotTimer=setTimeout(()=>marker.hidden=true,794);paintLens15()
}
function export15(blob,name){
 if(!blob)return notify('保存失败，请降低分辨率')
 let a=node('a',null,document.body);a.href=URL.createObjectURL(blob);a.download='凤城一中_'+Date.now()+name;a.click()
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},9000)
}
function saveShot15(exporter=export15){
 if(film.rec)return notify('请结束录像后再拍照')
 const w=[1920,2560,3840][by15('res').selectedIndex],h=w*9/16,old=cam.aspect
 try{
  if(w>renderer.capabilities.maxTextureSize)throw Error()
  renderer.setPixelRatio(1);renderer.setSize(w,h,false);cam.aspect=w/h;frame15(0);cam.updateProjectionMatrix()
  lake4.dirty=true;reflect4(performance.now());frame6()
  canvas.toBlob(data=>exporter(data,'_'+w+'.png'),'image/png')
 }catch{notify('当前设备不支持此尺寸，请降低分辨率')}
 finally{resize();cam.aspect=old;frame15(0);cam.updateProjectionMatrix();lake4.dirty=true}
}
function record15(exporter=export15){
 if(film.rec){film.rec.stop();film.rec=null;paintLens15();return}
 if(!window.MediaRecorder||!canvas.captureStream){notify('此浏览器不支持画布录制');return false}
 let stream
 try{
  const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/mp4','video/webm'].find(x=>MediaRecorder.isTypeSupported(x))
  stream=canvas.captureStream(30)
  const r=new MediaRecorder(stream,{mimeType:mime||'',videoBitsPerSecond:16000000}),chunks=[]
  r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
  r.onstop=()=>{for(let t of stream.getTracks())t.stop();if(chunks.length)exporter(new Blob(chunks,{type:r.mimeType}),r.mimeType.includes('mp4')?'.mp4':'.webm');else notify('没有录到画面')}
  r.start(500);film.rec=r;paintLens15();return true
 }catch{if(stream)for(let t of stream.getTracks())t.stop();notify('启动失败，请使用支持录制的浏览器');return false}
}
function run15(rec){
 if(film.play){stopRoute15();return}
 if(film.points.length<2)return notify('至少添加两个不同的机位')
 if(rec&&!film.rec&&!record15())return
 film.play={path:new T.CatmullRomCurve3(film.points.map(o=>o.p)),length:+by15('len').value,start:clock,record:rec};paintLens15()
}
by15('mini').onclick=()=>{let s=by15('camera').querySelector('section');s.hidden=!s.hidden;by15('mini').textContent=s.hidden?'＋':'−'}
by15('end').onclick=()=>toggle15(false);by15('still').onclick=()=>saveShot15()
by15('thirds').onclick=()=>by15('grid').hidden=!by15('grid').hidden
by15('drone').onclick=()=>{takeoff5();paintLens15()}
by15('add').onclick=()=>{if(!film.play){film.points.push({p:cam.position.clone(),q:cam.quaternion.clone(),fov:cam.fov,look:lensValue().clone()});paintLens15()}}
by15('undo').onclick=()=>{if(!film.play){film.points.pop();paintLens15()}}
by15('run').onclick=()=>run15(false);by15('rec').onclick=()=>record15();by15('movie').onclick=()=>run15(true)
for(let id of ['len','f','d','b','grade'])by15(id).oninput=paintLens15

// A single animated duvet replaces just the occupied bed's folded quilt.
function cover16(target){
 const a=A16
 let id=target?.id
 if(id===a.sleepID)return
 if(a.cover){
  a.cover.visible=false
  for(let [q,source] of a.masked){q.geometry.dispose();q.geometry=source}
 }
 a.sleepID=id
 if(!target)return
 a.masked=[]
 const {m,n}=target,t=bedInfo(m,n),slot=lodgings7(m.b,m),sg=-1
 for(let [q] of m.draw13){
  if(!['军绿折被','白色被盖'].includes(q.name))continue
  const source=q.geometry,centers=source.attributes.position,index=source.index.array,indices=[]
  for(let i=0;i<index.length;i+=3){
   let j=index[i],h=centers.getY(j)
   if(Math.abs(centers.getX(j)-t.x)<slot.W*.54&&Math.abs(centers.getZ(j)-t.z)<slot.L*.5&&h>t.y&&h<t.y+.63)continue
   indices.push(index[i],index[i+1],index[i+2])
  }
  const clone=source.clone();clone.setIndex(indices);q.geometry=clone;a.masked.push([q,source])
 }
 if(!a.cover)a.cover=quiltMesh20()
 const [x,z]=world(m,t.x,t.z+sg*.177)
 a.cover.visible=true;a.cover.position.set(x,level(m)+t.y+.148,z);a.cover.scale.set(slot.W*.969,1,slot.L-.468)
 a.cover.rotation.y=Math.atan2(m.face*m.b.s*sg,m.face*m.b.c*sg)
}

// Articulation extends the existing metre-based two-segment leg solver.
const A16={third:false,yaw:0,last:p.clone(),distance:3.31,elapsed:0,action:'',start:-10,duration:0,show:'站立',turn:0,init:false,style:null,approach:null,back:null,looking:false,tilt:0,shadowAt:-1,zone:null}
const ease16=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
const turn16=(a,b,t)=>a+Math.atan2(sin(b-a),cos(b-a))*t
const propMat16=new Map()
function part16(parent,x,y,z,w,h,d,color,cylinder=false){
 const key=color+'-'+cylinder
 if(!propMat16.has(key))propMat16.set(key,new T.MeshLambertMaterial({color}))
 const q=new T.Mesh(cylinder?rod16:unitBox,propMat16.get(key))
 q.position.set(x,y,z);q.scale.set(w,h,d);parent.add(q);return q
}
const rod16=new T.CylinderBufferGeometry(.5,.5,1,16)
let patch16
function makeHero16(a){
 const g=window.studentModel(T,a.hair,true,a)
 const r=g.rig16
 const tall=a.height/178
 const wide=[.889,1,1.109][a.build]*(a.gender?.94:1)*(1)
 g.scale.set(wide*(.67+tall*.33),tall,.89+.11*wide)
 r.look20=a; const invWidth=(a.gender?1.02:1.0)*(.32+.68*tall/g.scale.x)
 r.head.scale.set(invWidth*[.971,1.006,1.047][a.face],1.014,1.026*(.43+.57*tall/g.scale.z))
 if(!patch16){
  const logo=new T.Texture(document.querySelector('.brand img'));logo.needsUpdate=true
  patch16=new T.MeshBasicMaterial({map:logo,transparent:true,alphaTest:.3,side:T.DoubleSide})
 }
 const crest=new T.Mesh(new T.PlaneBufferGeometry(.071,.071),patch16)
 crest.position.set(-.084,.356,-.13);crest.rotation.y=pi+.274;r.body.add(crest)
 r.pack.visible=a.bag
 const props=r.props={}
 const victory=props.victory=group5(r.joints[1].elbow,0,-.357,0)
 for(let sign of [-1,1]){
  const finger=part16(victory,sign*.019,-.043,0,.015,.096,.016,[0xf2ba90,0xffd0ad,0xecb58d,0xf5c4a4][a.skin],true)
  finger.rotation.z=sign*.29
 }
 for(const k of ['book','letter','cup','food','chalk','pen','wish','shopping','bag']){
  let f=props[k]=group5(r.body,0,.183,-.403);f.visible=false
 }
 for(let s of [-1,1]){
  const leaf=group5(props.book,s*.077,0,0,s*.17)
  part16(leaf,0,0,-.003,.157,.195,.019,0x224461)
  part16(leaf,0,0,.012,.151,.189,.012,0xfff1cb)
  for(let i=0;i<9;i++)part16(leaf,0,.072-i*.016,.019,i%3?.114:.084,.002,.001,0x967e67)
 }
 props.book.rotation.x=-1.02
 part16(props.letter,0,0,0,.235,.175,.005,0xfdeaca)
 for(let i=0;i<7;i++)part16(props.letter,-.007,.052-i*.016,.003,i===0?.09:.158,.003,.001,0xb18469)
 props.letter.rotation.x=-.87
 for(let k of ['cup','food','chalk','pen','wish','shopping']){
  let q=props[k];r.body.remove(q);r.joints[1].elbow.add(q);q.position.set(-.014,-.337,-.037)
 }
 part16(props.cup,0,0,0,.071,.19,.071,0x5a90aa,true)
 part16(props.cup,0,.1,0,.072,.021,.072,0xc2e6ea,true);props.cup.rotation.x=-2.19
 part16(props.food,0,0,0,.074,.057,.104,0xe3ab62)
 part16(props.shopping,0,-.158,0,.19,.214,.119,0xeddda6)
 part16(props.shopping,0,-.046,0,.019,.078,.036,0xf6e6ba)
 part16(props.pen,0,0,0,.01,.155,.01,0x182c41,true);props.pen.rotation.x=-1.18
 part16(props.chalk,0,-.04,0,.012,.088,.012,0xffffff,true)
 const sponge20=props.eraser20=group5(r.joints[1].elbow,0,-.351,0);sponge20.visible=false
 part16(sponge20,0,-.068,0,.132,.028,.068,0x405050);part16(sponge20,0,-.037,0,.128,.035,.066,0xbe8a51)
 part16(props.wish,0,-.084,0,.104,.18,.01,0xc2291e);props.wish.rotation.x=-2.
 r.parts=[r.body,r.head,...r.joints.flatMap(o=>[o.arm,o.elbow,o.leg,o.calf,o.foot])]
 r.old=r.parts.map(o=>[o.position.clone(),o.quaternion.clone()])
 r.crest=crest
 g.traverse(q=>{if(q.isMesh){q.castShadow=true;q.receiveShadow=true}})
 // Keep the player's face readable in shade, retaining soft direct shadows.
 for(const q of [r.head,r.body,r.pack,r.eyes,r.iris,r.tail,r.lips,r.brows,r.fringe,...r.parts].filter(Boolean)){
  if(!A16.fabric){A16.fabric=q.material.clone();A16.fabric.emissive.set(0x0b090c);A16.fabric.onBeforeCompile=studentLight20}
  q.material=A16.fabric
 }
 return g
}
function disposeHero16(g){
 if(!g)return
 g.parent?.remove(g)
 if(g.rig16.pair20)scene.remove(g.rig16.pair20)
 let d=g.rig16.data
 for(let x of [d.eye19,d.iris19,d.tail19,d.lips20,d.brows20,d.fringe20,d.head,d.body,d.tag,d.pack,g.rig16.crest.geometry,...d.limbs.flatMap(a=>[a.upperLeg,a.lowerLeg,a.shoe,a.sock20,a.arm,a.forearm,a.fist,a.bar24])])x?.dispose()
}
function register16(profile){
 const a=A16;disposeHero16(a.model);a.model=makeHero16(profile)
 a.style=profile;a.hit20=-20;scene.add(a.model)
 if(!a.shadow){
  const mat=painted(128,128,(c,w)=>{
   let z=c.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,'#140e0b9e');z.addColorStop(.52,'#241a1044');z.addColorStop(1,'#28221500');c.fillStyle=z;c.fillRect(0,0,w,w)
  },true)
  mat.depthWrite=false;a.shadow=face5(scene,0,0,0,.92,.49,mat,0,-pi/2)
 }
 a.yaw=yaw5;a.last.copy(p);a.elapsed=0;a.zone=null;a.approach=null
 renderer.shadowMap.needsUpdate=true
}
function play16(name,duration=2.8){
 let a=A16
 if(!a.init)return
 a.action=name;a.duration=duration;a.start=clock
 emit('posture','self',name||'站立')
}
function resetActor16(){
 const a=A16;cover16(null);a.bed20=null;a.action='';a.approach=null;a.back=null;a.zone=null;a.elapsed=0;a.floor=undefined;a.turn=0
}
// The saved position is always on a walkable tile. Only the last sidestep goes beyond
// the navigation radius into the seat. The reverse animation finishes on that tile.
function staging20(m,x,z,d,n){
 const [ax,az]=m.b.local(x,z),u=(ax-m.x)*m.face,v=az*m.face-threshold19(m)
 if(m.kind==='class'&&d){
  if(d.special)return [[d.x+.678,d.z],[d.x+.33,d.z+d.side*.656]]
  const z=d.z+d.side*(d.col===0||d.col===5?.538:.631)
  return [[d.x+.311,z],[d.x+.237,z]]
 }
 if(m.kind==='office'){
  const X=Math.sign(u)*Math.max(.018,deskBank20(m)-1.341)
  return [[X,v],[X-.061*Math.sign(u),v]]
 }
 if(m.kind==='library')return [[-1.995,v],[-1.979,v-.12]]
 if(m.kind==='meeting')return [[Math.sign(u)*1.858,v]]
 if(m.kind==='lift')return [[Math.sign(u)*2.411,v],[Math.sign(u)*2.146,v]]
 if(m.kind==='bed'){
  const info=bedInfo(m,n),left=Math.sign(info.x),slot=lodgings7(m.b,m)
  const ladderZ=info.z+(n%4<2?-1:1)*(slot.L*.5-.288)
  return [[left*(slot.X-slot.W*.5-.398),info.upper?Math.min(ladderZ,m.d-.536):info.z+.068]]
 }
 return []
}
function planSeat20(m,x,z,d,n){
 if(!m)return null
 for(let [i,j] of staging20(m,x,z,d,n)){
  const path=roomWalk20(m,i,j)
  if(path)return path
 }
 return null
}
// Bed animation uses the pelvis as pivot. Heights are the rail, mattress and
// rung coordinates from dorm7, expressed in metres, independent of avatar height.
function bunkFrame20(s,k,lie,from,entryYaw,exit=false){
 const {m,n}=s,b=bedInfo(m,n),slot=lodgings7(m.b,m),upper=!!b.upper
 const sy=A16.style.height/178,h=level(m),sign=Math.sign(b.x)
 const [ax,az]=m.b.local(from.x,from.z)
 const x0=(ax-m.x)*m.face,z0=az*m.face-threshold19(m)
 const lz=b.z+(n%4<2?-1:1)*(slot.L*.5-.288)
 const lx=sign*(slot.X-slot.W/2-.028)
 const toward=pointYaw20(m,0,b.z,b.x,b.z)
 const forward=pointYaw20(m,0,1,0,0)
 const room=toward+pi
 const alpha=(a,z)=>ease16((k-a)/(z-a))
 const lift=upper?clamp((k-.121)/.532,0,1):0
 const cross=upper?alpha(.638,.867):alpha(.144,.89)
 const transfer=upper?alpha(.801,.997):cross
 const sit=upper?alpha(.531,.912):alpha(.341,.968)
 let x,z,y,yaw
 const lerp=(a,b,u)=>a+(b-a)*u
 if(upper){
  const u=alpha(0,.176),drift=.021*Math.sin(4*pi*lift)*Math.sin(pi*lift)
  const hipHeight=lerp(.923*sy,b.y+.275,lift-.013*sin(8*pi*lift))
  x=lerp(lerp(x0,lx-.299*sign,u),b.x,cross)
  z=lerp(lerp(z0,lz,u)+drift,b.z+.273,transfer)
  y=hipHeight-.031*sin(5*pi*lift)**2+.099*4*cross*(1-cross)
  yaw=turn16(entryYaw,toward,alpha(0,.176))
  yaw=turn16(yaw,forward,alpha(.776,1))
 }else{
  x=lerp(x0,b.x-.219*sign,cross)
  z=lerp(z0,b.z+.07,cross)
  y=lerp(.923*sy,b.y+.275,sit)
  yaw=turn16(entryYaw,room,alpha(.04,.769))
 }
 const hLie=b.y+.283
 x=lerp(x,b.x,ease16((lie-.24)*1.68))
 z=lerp(z,b.z+.026+.427*(1-Math.min(sy,1)),lie)
 y=lerp(y,hLie,lie)
 yaw=turn16(yaw,forward,ease16((lie-.204)/.482))
 const [wx,wz]=world(m,x,z)
 const hip=vec(wx,y+h,wz)
 const cameraH=hip.y+.638*sy*(1-lie)+.098*lie
 return {s,upper,k,lie,sit,hip,yaw,lift,cross,transfer,cameraH,exit,toward,room,lx,lz,sign,
  climb:upper?alpha(.043,.211)*(1-alpha(.64,.843)):0,
  mask:k>.676||lie>.01,
  mat:b.y+.125+h,slot}
}

// For climbing, lower limbs share discrete supports. An unweighted foot
// leaves only after its partner has arrived on the previous rung.
function ladderFoot20(q,h,dz,yaw,weight){
 const L=clamp(Math.hypot(h,dz),.088,.84198)
 const knee=-Math.acos(clamp((L*L-.436**2-.406**2)/(.872*.406),-1,1))
 const alpha=Math.atan2(-.406*sin(knee),.436+.406*cos(knee))
 const hip=new T.Quaternion().setFromEuler(new T.Euler(Math.atan2(dz,h)+alpha,0,0))
 const shin=new T.Quaternion().setFromEuler(new T.Euler(knee,0,0))
 const ankle=hip.clone().multiply(shin).inverse().multiply(new T.Quaternion().setFromEuler(new T.Euler(0,yaw,0)))
 q.leg.quaternion.slerp(hip,weight)
 q.calf.quaternion.slerp(shin,weight)
 q.foot.quaternion.slerp(ankle,weight)
}
function bedPosture20(g,f,dt){
 const r=g.rig16,sy=g.scale.y
 const {upper,lie,cross,lift,k,sit,climb}=f
 const sitWeight=sit*(1-lie),onRung=lift*5.21
 const loadY=.923-r.joints[0].leg.position.y
 r.body.position.y+=loadY
 const lean=(upper?.168:.104)*sitWeight+.202*climb+.135*sin(pi*cross)
 // Support the neck on the pillow rather than rotating the head through the mattress.
 const rest=ease16((lie-.41)/.59)
 r.body.rotation.x=-lean-.197*rest
 r.head.rotation.x=lean*.45-.163*climb+.02*sin(clock*1.5)*sitWeight+.035*rest
 r.head.rotation.y+=.129*lie
 for(const [i,j] of r.joints.entries()){
  const {arm,elbow,leg,calf,foot}=j,side=i*2-1
  arm.position.y+=loadY-.462*(1-cos(lean))
  arm.position.z-=sin(lean+.197*rest)*.462
  leg.position.y=.923
  if(upper){
   let support=0,clear=0
   for(let q=1+i;q<=5;q+=2){
    const w=clamp((onRung-q+.959)/1.04,0,1)
    const v=ease16(w)
    support+=(.247+.267*(q-1)-support)*v
    clear+=sin(pi*w)
   }
   if(climb>.001){
    const h=(f.hip.y-level(f.s.m)-support-.016-.083*sy-.046*clear)/sy
    ladderFoot20(j,h,.212-.095*clear,-side*.023,climb)
    const u=(onRung+i*.961+.443)*.5
    const v=Math.floor(u)+ease16((u%1-.45)/.55)
    const top=clamp(1.336+.534*v-.232*i,1.091,2.109)
    const free=sin(pi*clamp((u%1-.45)/.55,0,1))
    const height=Math.min(top,f.hip.y-level(f.s.m)+.711*sy)
    const [px,pz]=world(f.s.m,f.lx,f.lz+f.sign*side*.236)
    const hand=vec(px,height+level(f.s.m),pz).sub(g.position)
    hand.applyQuaternion(g.quaternion.clone().inverse())
    hand.x/=g.scale.x;hand.y/=sy;hand.z=hand.z/g.scale.z+.031+.083*free
    reach20(g,i,hand,climb)
   }
   const over=ease16((k-.61-.045*i)/.223)*(1-sitWeight)
   if(over>0&&lie<.01){
    leg.rotation.x+=(2.091-leg.rotation.x)*over
    calf.rotation.x+=(-1.946-calf.rotation.x)*over
   }
   const cushion=ease16((k-.682)/.26)*sitWeight
   if(cushion>.001){
    const angle=2.384+side*.096,knee=-1.429-side*.078
    leg.rotation.x+=(angle-leg.rotation.x)*cushion
    leg.rotation.z=side*.067*cushion
    calf.rotation.x+=(knee-calf.rotation.x)*cushion
    foot.rotation.x+=(-.26-foot.rotation.x)*cushion
   }
  }else if(sitWeight>0){
   ladderFoot20(j,(f.hip.y-level(f.s.m))/sy-.083,.413+side*.036,-side*.042,ease16(sitWeight))
  }
  if(sitWeight>.004){
   const hand=upper?vec(.131*side,1.212+.011*side,-.389):vec(.144*side,1.013,-.368+.021*side)
   reach20(g,i,hand,sitWeight*(upper?f.transfer:1))
  }
  if(lie>.001){
   const release=ease16((lie-.56)/.44),tuck=upper?1:ease16(lie/.194)
   const angle=(1-lie)*pi*.5+.699*(1-release)-.025
   leg.rotation.x+=(angle-leg.rotation.x)*tuck
   leg.rotation.z+=(-side*.017-leg.rotation.z)*tuck
   calf.rotation.x+=(-.056-1.334*(1-release)-calf.rotation.x)*tuck
   foot.rotation.x+=(.255-foot.rotation.x)*lie
   arm.rotation.x+=(-.015-arm.rotation.x)*lie;arm.rotation.z+=(-.087*side-arm.rotation.z)*lie
   elbow.rotation.x+=(.115-elbow.rotation.x)*lie
  }
 }
}
function placeBedActor20(a,g,f){
 if(!f)return
 const sy=Math.min(a.style.height/178,1.011+(1-f.sit)*.076)
 g.scale.y=sy
 g.position.copy(f.hip).sub(vec(0,.923*sy,0).applyQuaternion(g.quaternion))
}
function spreadQuilt20(a,f){
 if(!f||!f.mask){cover16(null);return}
 cover16(f.s)
}
// Reuse the player's own trainers, so the pair under the bed matches their outfit.
function nightShoes20(g,f){
 const r=g.rig16
 const onBed=f&&(f.lie>0||f.k>(f.upper?.066:.324))
 for(let [i,q] of r.joints.entries()){
  const data=r.data.limbs[i]
  q.foot.geometry=onBed?data.sock20:data.shoe
 }
 if(!onBed){if(r.pair20)r.pair20.visible=false;return}
 if(!r.pair20){
  const pair=r.pair20=group5(scene)
  for(let j=0;j<2;j++){
   const mesh=new T.Mesh(r.data.limbs[j].shoe,r.joints[j].foot.material)
   pair.add(mesh)
   mesh.rotation.y=(j*2-1)*.098
   mesh.position.set(.159*(j-.5),.101,.017*j)
  }
 }
 const pair=r.pair20
 const {m,n}=f.s,b=bedInfo(m,n)
 const [x,z]=world(m,b.x-.344*f.sign,f.upper?f.lz-.288*Math.sign(f.lz-b.z):b.z-.423)
 pair.visible=true;pair.position.set(x,level(m),z);pair.rotation.y=-f.room;sync13(pair)
}
function sleepyTick20(){
 if(seat?.kind!=='bunk'||seat.doze20==null||A16.approach||A16.back||paused5())return
 if(A16.action!=='睡觉'){play16('睡觉',0);return}
 if(seat.tilt20<.999)return
 const night=seat.doze20
 delete seat.doze20
 sleepFade20(night)
}
function sleep(m,n,night){
 if(!seat||seat.m!==m||seat.n!==n||seat.kind!=='bunk')bunk(m,n)
 else close()
 seat.doze20=night
 notify((night?'夜间休息':'午休')+'　·　躺好后入睡，空格可取消')
}


function exitPose16(prev,instant=false){
 const a=A16,old=a.approach
 a.action='';a.approach=null
 if(!a.init||instant||a.elapsed===0){a.back=null;return}
 if(old?.path?.length)return
 const delta=a.model.position.distanceTo(p)
 if(!prev||delta>3.72)return
 const bunk=prev.kind==='bunk'
 a.back={from:a.model.position.clone(),start:clock,yaw:a.yaw,prev,fromSit:old?.sit??1,
  total:bunk?Math.max(.22,(a.bed20?.k??1)*(prev.n%2?2.517:1.03))+(a.bed20?.lie||0)*.846:.723,
  bunk:bunk?a.bed20:null,tilt:a.bed20?.lie||0}
 play16('起身',a.back.total)
}
function beginPose16(kind,x,y,z,extra){
 const a=A16
 if(!a.init)return
 a.action=''
 const prev=seat
 if(prev&&prev.kind===kind&&Math.hypot(prev.x-x,prev.y-y,prev.z-z)<.028){
  if(a.action==='睡觉')a.action=''
  return
 }
 if(prev){exitPose16(prev);a.action=''}
 if(extra.path20)return prepareSeat20(kind,extra,extra.path20,yaw5)
 const m=extra.m
 const path=planSeat20(m,x,z,extra.d,extra.n)
 let start=p.clone()
 if(!m&&Math.hypot(x-p.x,z-p.z)>1.62){
  // Seats in open areas keep the user on the accessible side of the bench.
  const target=vec(x,p.y,z),near=target.clone().lerp(p,Math.min(1,.739/Math.max(.01,target.distanceTo(p))))
  let safe=true
  const N=Math.ceil(start.distanceTo(near)*18)
  for(let i=0;i<=N;i++){
   const q=start.clone().lerp(near,i/N)
   if(!(Math.abs(height4(q.x,q.z)-q.y)<.235)){safe=false;break}
  }
  if(safe)return prepareSeat20(kind,extra,[near],yaw5)
 }
 prepareSeat20(kind,extra,path,yaw5)
}
function prepareSeat20(kind,extra,path,angle){
 const a=A16
 const isBunk=kind==='bunk',upper=isBunk&&extra.n%2
 const offset=path?path[path.length-1].clone():p.clone()
 a.approach={
  path:path||[],from:offset,start:clock,yaw:a.yaw,seatAngle:angle,
  total:upper?2.53:isBunk?1.172:extra.m?.kind==='class'?.818:.786,
  direct:!path,sit:0
 }
 strideX19=strideZ19=0
}
function walkToSeat20(a,dt){
 const track=a.approach
 if(!track||!seat||a.back)return false
 const path=track.path
 if(!path.length)return false
 const next=path[0],r=next.distanceTo(p)
 const angle=Math.atan2(next.x-p.x,p.z-next.z)
 if(r>.006)track.yaw=turn16(track.yaw,angle,1-Math.exp(-dt*12))
 const pace=path.length===1?clamp(.916+r*4.4,.949,2.31):clamp(1.159+r*4.8,1.473,2.31)
 let result=goStep20(path,dt,pace)
 if(result===null){
  path.length=0
  stand();notify('过道走不通，先到座位旁再试试')
  return false
 }
 track.start=clock
 if(a.action)a.start+=dt
 if(typeDesk20)typeDesk20.at+=dt
 return true
}
function seatedFeet20(g,sitting,lying){
 if(A16.bed20||sitting<=.002||lying>.01||seat?.kind==='bunk'||A16.back?.prev?.kind==='bunk')return
 const r=g.rig16,scale=g.scale.y
 const m=seat?.m||A16.back?.prev?.m
 const ground=m?level(m):feet4.floor
 const offset=(ground-g.position.y)/scale
 const load=ease16(sitting/.88)
 for(let [i,{leg,calf,foot}] of r.joints.entries()){
  const h=Math.max(.14,leg.position.y-.083-offset),k=i*2-1
  const dx=k*.013
  const lateral=Math.hypot(h,dx),dz=.366+k*.041
  const L=clamp(Math.hypot(lateral,dz),.072,.84196)
  const knee=-Math.acos(clamp((L*L-.436**2-.406**2)/(.872*.406),-1,1))
  const alpha=Math.atan2(-.406*sin(knee),.436+.406*cos(knee))
  const hip=new T.Quaternion().setFromEuler(new T.Euler(Math.atan2(dz,lateral)+alpha,0,Math.atan2(dx,h),'ZXY'))
  const shin=new T.Quaternion().setFromEuler(new T.Euler(knee,0,0))
  const ankle=hip.clone().multiply(shin).inverse().multiply(new T.Quaternion().setFromEuler(new T.Euler(0,-k*.072,0)))
  leg.quaternion.slerp(hip,load);calf.quaternion.slerp(shin,load);foot.quaternion.slerp(ankle,load)
 }
}
function inkRehearsal20(q,m,clear,paint){
 stopChalk20()
 const prev=q.material.map.image
 paint()
 if(seat)stand()
 if(fly5||!A16.init||!inside5||!feet4.ground)return
 const match=planInk20(q,m)
 if(!match)return
 const {route,yaw,across,normal,spot}=match
 chalkActor20={q,m,clear,prev,mat:q.material,route,yaw,across,normal,spot,t:0,k:0,wait:0,panel:null,beat:0}
 releaseInput()
}
// Local object on the skeleton. Filter out items that have been put away or delivered.
function bundle19(){
 if(S.stow19)return ''
 if(S.job19?.state==='bag')return '试卷'
 if(S.grading20?.seal)return '批过的作业'
 if(S.run19)return '作业'
 if(S.carry19&&S.bag[S.carry19]&&names.includes(S.carry19))return S.carry19
 return ''
}
function carry19(g,state,dt){
 const r=g.rig16,kind=bundle19()
 let show=!withTray20()&&!withBasket20()&&!!kind&&!chore20&&duty20().gear<0&&!seat&&!sports.kind&&!faucet19&&feet4.ground&&['走路','跑步','上楼','下楼','站立'].includes(state)
 if(!show&&!r.carry19)return
 if(!r.carry19){
  const stack=r.carry19=group5(r.body)
  stack.name='手中教材与印件'
  r.pages19=part16(stack,0,0,0,.269,.052,.341,0xf4efd9)
  part16(stack,0,-.028,0,.278,.005,.346,0x2c577b)
  for(let j=0;j<5;j++)part16(stack,0,(j-2)*.009,0,.271,.0008,.342,0xb9b4a3)
  r.cover19=face5(stack,0,.028,0,.274,.345,pcSkin19(false),0,-pi/2)
  r.cover19.rotation.z=pi
 }
 const stack=r.carry19
 r.carryMix19=(r.carryMix19||0)+((show?1:0)-(r.carryMix19||0))*(1-Math.exp(-dt*14))
 stack.visible=r.carryMix19>.09&&!!kind&&!seat&&!withTray20()&&!withBasket20()
 if(!stack.visible)return
 if(r.carryKey19!==kind){
  r.carryKey19=kind
  if(kind==='批过的作业')r.cover19.material=markedArt20(S.grading20)
  else
  r.cover19.material=names.includes(kind)?materialBook20(kind):tex5('carry'+kind,256,512,(a,W,H)=>{
   const plain=['试卷','作业'].includes(kind)
   a.fillStyle='#faf4de';a.fillRect(0,0,W,H)
   if(!plain){
    a.fillStyle=['#a23c34','#235152','#366394','#7f5532','#487790','#557550','#a74b38','#835937','#426271'][names.indexOf(kind)]
    a.fillRect(0,187,W,H-187)
    ink5(a,kind,128,95,63,'#353736',180)
    ink5(a,'凤 城 一 中',128,244,24,'#fff',204)
    ink5(a,'课 堂 笔 记',128,413,18,'#fff')
   }else{
    ink5(a,'凤城一中  ·  '+kind,128,40,27,'#244152',206)
    ink5(a,'姓名 _______     班级 _______',128,84,14,'#384c4c',212)
    a.fillStyle='#596465'
    for(let i=0;i<11;i++){
     a.fillRect(21,109+i*34,199-i%4*13,1.6)
     if(kind==='试卷')ink5(a,'A ____    B ____    C ____    D ____',128,126+i*34,11,'#384c4c',210)
    }
   }
  })
 }
 const k=r.carryMix19
 stack.position.set(0,.156-.139*(1-k),-.375+.071*(1-k))
 stack.rotation.x=.267
 stack.rotation.z=.019*sin(clock*3.35)
 for(let i=0;i<2;i++){
  const {arm,elbow}=r.joints[i],s=i*2-1
  let hand=vec(s*.145,-.019,-.009).applyMatrix4((stack.updateMatrix(),stack.matrix)).applyMatrix4((r.body.updateMatrix(),r.body.matrix))
  const vec19=hand.sub(arm.position),L=clamp(vec19.length(),.118,.646)
  let dir=vec19.clone().normalize(),pole=vec(s*.404,-1,.179)
  pole.addScaledVector(dir,-dir.dot(pole)).normalize()
  const d=(.304*.304-.351*.351+L*L)/(2*L)
  const upper=dir.clone().multiplyScalar(d).addScaledVector(pole,Math.sqrt(Math.max(0,.304*.304-d*d)))
  const orient=new T.Quaternion().setFromUnitVectors(vec(0,-1,0),upper.clone().normalize())
  const distal=vec19.sub(upper).normalize().applyQuaternion(orient.clone().inverse())
  arm.quaternion.slerp(orient,k)
  elbow.quaternion.slerp(new T.Quaternion().setFromUnitVectors(vec(0,-1,0),distal),k)
 }
}


function expression19(g,t,dt,speed,state){
 if(g.rig16?.pack)wearPin20(g,t,dt,speed,state)
 const r=g.rig16,phase=r.phase19()*tau
 if(!r.eyes)return
 const tired=state==='睡觉'||state==='趴桌'||state==='躺草坪'
 const lookDown=!!serving20.run?.meal||state==='答题'||state==='写字'||state==='打字'||state==='读书'||state==='拆信'
 const spark=state==='比耶'||state==='挥手'||state==='鼓掌'||state==='拍照'
 const smile=chin24?.lift>0?.062-.57*chin24.lift:state==='打电话'?.42+.14*sin(t*3):spark?1:tired?-.22:lookDown||r.look20.smile===2?-.54:r.look20.smile===1?.82:.08+.13*sin(t*1.71)
 const gain=1-Math.exp(-dt*9)
 r.smile20=(r.smile20??smile)+(smile-(r.smile20??smile))*gain
 if(r.lips){
  const speaking=state==='打电话'&&phone211?.talk>clock
  const v=speaking?.0025*(.58+.42*sin(21*t)):.00015*sin(t*2.8)
  r.lips.position.y+=(-v-r.lips.position.y)*gain
 }
 if(r.lips){
  const array=r.data.lips20.attributes.position
  r.restMouth20??=array.array.slice()
  if(Math.abs((r.lastMouth20??-4)-r.smile20)>.001){
   r.lastMouth20=r.smile20
   for(let j=0;j<array.count;j++){
    let x=r.restMouth20[3*j],weight=clamp(Math.abs(x)/.022,0,1),lift=r.smile20*weight*weight
    array.setXYZ(j,x*(1+r.smile20*.094),r.restMouth20[3*j+1]+.0058*lift,r.restMouth20[3*j+2]-.0006*lift)
   }
   array.needsUpdate=true
  }
  r.brows.position.y=(tired?-.0024:lookDown?-.0014:r.smile20*.0019+.0007*sin(t*2.11))
  r.brows.rotation.z=.012*sin(t*1.94)+.017*r.smile20
 }
 const gazeX=clamp(.00128*sin(t*1.96)+.00038*cos(t*5.13)+(r.gaze20||0),-.0036,.0036)
 r.iris.position.x+=(gazeX-r.iris.position.x)*(1-Math.exp(-dt*17))
 const focusY=chin24?.00154:lookDown?-.00112:.00029*sin(t*1.52)
 r.iris.position.y+=(focusY-r.iris.position.y)*(1-Math.exp(-dt*15));r.iris.position.z=-.0002
 eyelid20(r,dt,t,tired,lookDown,state)
 const power=clamp(speed*.42,0,1)
 if(r.tail){
  const desired=(r.look20.hair===4?-.063:-.047)-.132*power*(.737+sin(phase*2-.64))+.017*sin(2.89*t)
  let h=Math.min(.06,dt)
  r.osc20??=r.tail.rotation.x
  r.swingV20=(r.swingV20||0)*Math.exp(-h*12)+(desired-r.osc20)*h*151
  r.osc20=clamp(r.osc20+r.swingV20*h,-.372,.216);r.tail.rotation.x=r.osc20
  r.tail.rotation.z=(.034*sin(2.53*t)+power*.237*sin(phase-.8))*(r.look20.hair===6?.302:1)
  r.tail.rotation.y=power*.157*cos(phase-.43)
  if(r.look20.hair===3){
   r.tail.rotation.x=clamp(-.017-.27*r.head.rotation.x-.113*(r.osc20-.037),-.114,.125)
   r.tail.rotation.z*=.124
   r.tail.rotation.y*=.119
  }
 }
 if(r.fringe){
  const inertia=Math.min(dt,.048),goal=.006+.012*sin(t*1.802)+.045*power*sin(phase*2-.35)+clamp((power-(r.prevP211??power))*.26,-.073,.073)
  r.prevP211=power
  r.fringeV211=((r.fringeV211||0)+(goal-r.fringe.rotation.x)*inertia*287)*Math.exp(-15*inertia)
  r.fringe.rotation.x+=r.fringeV211*inertia
  r.fringe.rotation.z=.012*sin(t*2.24)+.043*power*sin(phase-.17)
 }
 if(state==='站立'||state==='预览'){
  const tilt=.019*sin(1.24*t)+.008*cos(2.858*t)
  r.head.rotation.z+=tilt;r.head.rotation.x+=.017*sin(1.6*t)
  for(let [i,j] of r.joints.entries()){
   j.arm.rotation.z+=(2*i-1)*.021*sin(2.601*t+.23)
   j.elbow.rotation.x+=.025*cos(2.193*t+i)
  }
 }
 for(let i=0;i<2;i++)if(r.joints[i].elbow.geometry===r.data.limbs[i].forearm)flexHand20(r.data.limbs[i],i,state,t,dt,power)
}

function actionPose16(g,state,t,amt,sitting,lying,dt,walking){
 const r=g.rig16,{head,body,joints,props}=r,osc=sin(t*6.2),v=sin(t*12),c=cos(t*6.2),sg=g.scale.y
 for(const q of Object.values(props))q.visible=false
 const seatLower=A16.bed20?0:.923-.507/sg
 const was=seatLower*sitting
 if(sitting){
  body.position.y-=was;body.rotation.x-=.043*sitting
  for(const {arm,leg,calf,foot,elbow} of joints){
   arm.position.y-=was;leg.position.y-=was
   leg.rotation.x+=sitting*(1.51-leg.rotation.x)
   calf.rotation.x+=sitting*(-1.51-calf.rotation.x);foot.rotation.x*=1-sitting
   arm.rotation.x+=sitting*(.25-arm.rotation.x);elbow.rotation.x+=sitting*(1.14-elbow.rotation.x)
  }
 }
 const setArm=(j,x,e,z=.08,y=0,twist=0)=>{
  let {arm,elbow}=joints[j],s=2*j-1
  arm.rotation.set(x,y*s,z*s,'YXZ');elbow.rotation.set(e,0,s*twist)
 }
 const pair=(x,e,z=.08,y=0,twist=0)=>{for(let j=0;j<2;j++)setArm(j,x,e,z,y,twist)}
 function bend(k){
  body.rotation.x-=k
  for(let {arm} of joints){arm.position.z-=sin(k)*.45;arm.position.y-=(1-cos(k))*.45}
 }
 function deskArms(rest){
  for(let i=0;i<2;i++){
   const side=2*i-1,{arm,elbow}=joints[i]
   const v=arm.position
   const target=rest?vec(side*.276,.862/sg,-.31):vec(side*.288,.849/sg,-.304)
   const aim=target.sub(v).normalize()
   const joint=v.clone().addScaledVector(aim,.304)
   const hand=rest?vec(-side*.042,(.88+.031*i)/sg,-.38):vec(side*.018+(i?.032*osc:0),(i?.882:.842)/sg,-.496+(i?.034*c:0))
   arm.quaternion.setFromUnitVectors(vec(0,-1,0),aim)
   elbow.quaternion.setFromUnitVectors(vec(0,-1,0),hand.sub(joint).normalize().applyQuaternion(arm.quaternion.clone().inverse()))
  }
 }
 if(A16.bed20){bedPosture20(g,A16.bed20,dt)
 }else if(lying>.65){
  pair(0,.18,.08)
  for(let {leg,calf,foot} of joints){leg.rotation.x=.026;calf.rotation.x=-.11;foot.rotation.x=.15}
  head.rotation.x=.09;head.rotation.y=.21
 }else if(!seat&&!feet4.ground){
  pair(-.54,.86,.64);bend(.16)
  for(let j=0;j<2;j++){let q=joints[j];q.leg.rotation.x=j?.99:.46;q.calf.rotation.x=-1.26;q.foot.rotation.x=.224}
 }else if(['上楼','下楼','爬上铺'].includes(state)){
  for(let j=0;j<2;j++){
   const q=joints[j],phase=(2*j-1)*Math.sin(state==='爬上铺'?t*10.4:r.phase19()*tau-.31)
   q.leg.rotation.x+=Math.max(0,phase)*.49;q.calf.rotation.x-=Math.max(0,phase)*.44
   if(state==='爬上铺')setArm(j,1.59+.54*phase,.68,.09)
  }
  bend(.11)
 }else if(state==='挥手'){setArm(1,.98+.18*c,1.87,.92+.28*osc);head.rotation.z=-.12}
 else if(state==='比耶'){setArm(1,.81,1.72,.39);head.rotation.z=.14}
 else if(state==='敬礼'){setArm(1,.48,1.87,1.11,.99,.15)}
 else if(state==='宣誓'){setArm(1,.73,1.78,.43);head.rotation.x=.07}
 else if(state==='鼓掌'){pair(.81,1.19,.01,.266+.092*osc,-.091)}
 else if(state==='拥抱'){pair(1.43,.37,.96-.44*ease16(t),.14,-.39)}
 else if(state==='伸懒腰'){pair(2.83,.15,.39,.12);bend(-.073);head.rotation.x=.11}
 else if(state==='读书'||state==='拆信'){
  pair(.523,1.32,.03,.12,-.10);head.rotation.x=-.415;bend(.053)
  let prop=state==='读书'?props.book:props.letter;prop.visible=true;prop.position.set(0,.282+.008*osc,-.47)
 }else if(state==='答题'||state==='写字'){
  bend(.24);head.rotation.x=-.361;setArm(0,.26,1.38,.15,.27)
  setArm(1,.21+.057*osc,1.19+.08*v,.06,.32+.08*c,-.11);if(sitting>.9)deskArms(false);props.pen.visible=true
 }else if(state==='趴桌'){
  bend(.729);head.rotation.y=.69;head.rotation.x=-.58;deskArms(true)
 }else if(state==='举手')setArm(1,2.75,.29,.16)
 else if(state==='写黑板'||state==='挂祈福牌'){
  setArm(1,1.26+.21*osc,.67+.15*c,.08+.12*v,.19+.17*sin(4*t))
  props[state==='写黑板'?'chalk':'wish'].visible=true;head.rotation.x=.13+.07*osc
 }else if(state==='洗手'){
  bend(.219);head.rotation.x=-.41
  for(let i=0;i<2;i++)setArm(i,.431+.092*sin(t*9+i*pi),1.021+.116*cos(t*9+i*pi),-.135,.468,-.092)
 }else if(state==='接热水'){
  bend(.136);head.rotation.x=-.287
  setArm(1,.934+.071*osc,.712,.052,.296)
  setArm(0,.677,.887,.083,.333)
 }else if(sports.kind&&['运球','带球','踢球','投篮','持球'].includes(state)){
  // Contacts are solved after the feet have been planted.
  head.rotation.x+=.014
 }else if(state==='运球'){
  const lift=Math.abs(cos(clock*5.8))
  setArm(1,.19+.52*lift,.16+.51*lift,.094);bend(.109)
 }else if(state==='持球'||state==='投篮'){
  let h=state==='持球'?0:ease16(t/.31)
  pair(1.24+h*1.21,1.12*(1-h)+.14,.04,.28,-.048);head.rotation.x=.22
  if(h)body.rotation.x=-.065
 }else if(state==='踢球'){
  let q=joints[1];q.leg.rotation.x=-.55+1.73*ease16(t/.28);q.calf.rotation.x=-.46+.33*ease16(t/.33)
  pair(-.59,.62,.73);bend(-.07)
 }else if(state==='带球'){
  joints[1].leg.rotation.y=.13;head.rotation.x=-.19
 }else if(state==='喝水'||state==='吃饭'||state==='吃东西'){
  let a=state==='喝水'?.98:.46+.48*Math.cos(4.49*t)
  setArm(1,.35+.67*a,1.41+1.095*a,.22,.62,-.096);head.rotation.x=.16*a
  props[state==='喝水'?'cup':'food'].visible=true
 }else if(state==='开柜'||state==='推门'||state==='开灯')setArm(fitUse20?.hand??(latched20&&!latched20.v?0:1),.89+.61*sin(t*2.7),.44,.21)
 else if(state==='收好物品'){props.shopping.visible=true;setArm(1,.28,.54,.29)}
 else if(state==='放书'){props.book.visible=true;props.book.position.set(0,.134,-.469);pair(.53,.62,.08,.15);bend(.17)}
 else if(state==='整理床铺'){bend(.71);pair(.31+.17*osc,.53,.21,.22)}
 else if(state==='背书包'){pair(-.11,2.44,.29,.22)}
 else if(state==='鞠躬'){bend(.71*sin(pi*clamp(t/2.3,0,1)))}
 else if(state==='看天空'){head.rotation.x=.64;body.rotation.x=.104}
 else if(state==='醒来'){pair(2.36,.43,.29);head.rotation.x=.18}
 else if(state==='抱臂'){pair(.46,1.84,.38,.86,-.498)}
 if(state==='比耶')props.victory.visible=false
 if(state==='宣誓')joints[1].elbow.geometry=r.data.limbs[1].fist
 if(state==='洗手'||state==='接热水'){
  const wash=state==='洗手',reach=ease16(t/.33)*(1-ease16((t-1.76)/.33))
  for(let i=0;i<2;i++){
   const side=2*i-1,{arm,elbow}=joints[i]
   let goal=wash?vec(side*.028+.04*sin(8*t),1.047+side*.023+.017*sin(8*t),-.531+side*.052*cos(8*t)):vec(side*.083,1.241,-.504)
   goal.divide(g.scale)
   const offset=goal.sub(arm.position),dist=clamp(offset.length(),.118,.644),dir=offset.normalize()
   const sideDir=vec(.48*side,-1,.167)
   sideDir.addScaledVector(dir,-dir.dot(sideDir)).normalize()
   const len=(.304**2-.344**2+dist**2)/(2*dist)
   const upper=dir.clone().multiplyScalar(len).addScaledVector(sideDir,Math.sqrt(Math.max(0,.304**2-len*len)))
   const aq=new T.Quaternion().setFromUnitVectors(vec(0,-1,0),upper.clone().normalize())
   const lower=offset.sub(upper).normalize().applyQuaternion(aq.clone().inverse())
   arm.quaternion.slerp(aq,reach);elbow.quaternion.slerp(new T.Quaternion().setFromUnitVectors(vec(0,-1,0),lower),reach)
  }
 }
 seatedFeet20(g,sitting,lying)
 studyPose20(g,state,t,sitting,dt)
 if(seat?.work20!=null&&state==='打字')typingPose20(g,t,sitting)
 const moving19=state==='跑步'||state==='走路'||state==='带球'||state==='上楼'||state==='下楼'
 if(r.prev19!==state){r.prev19=state;r.changed19=clock}
 const response19=(moving19?36:19)*(1-.46*(1-ease16((clock-r.changed19)/.18)))
 const smoothing=dt<=0||A16.elapsed<.04||A16.bed20?.lie>.001?1:1-Math.exp(-dt*response19)
 r.parts.forEach((o,i)=>{
  let [v,q]=r.old[i];o.position.lerp(v,1-smoothing);o.quaternion.slerp(q,1-smoothing);v.copy(o.position);q.copy(o.quaternion)
 })
}
function clearDistance16(origin,dir,d,b,m){
 let last=0,limit=origin.y
 for(let i=.068;i<d+.069;i+=.068){
  let l=Math.min(i,d),X=origin.x+l*dir.x,Y=origin.y+l*dir.y,Z=origin.z+l*dir.z
  if(Y<.195)break
  if(b){
   const [x,z]=b.local(X,Z),floor=b.base+Math.max(0,Math.round((limit-b.base-1.15)/b.H))*b.H
   if(b===K20&&b.barriers.some(a=>Y<b.base+a[5]+.1&&x>a[0]+.05&&x<a[2]-.05&&z>a[1]+.05&&z<a[3]-.05))break
   if(b===Q5&&m?.kind==='lift'&&x<lift20.x+1.56&&z> -4.42)break
   if(b.kind==='school'&&!m&&z<-b.cH+.162){
    const [startX,startZ]=b.local(origin.x,origin.z)
    const fromLane=Math.abs(startX)>core19(b)/2&&Math.abs(startX)<b.mid
    if(Math.abs(x)<b.mid&&(
       fromLane&&Math.abs(x)<core19(b)/2+.135||
       !fromLane&&Math.abs(x)>core19(b)/2-.11||
       startZ> -b.cH&&z< -b.cH-.07
    ))break
    if(b===Q5&&Math.abs(startX-pass19)<1.508&&startZ> -8&&Math.abs(x-pass19)>1.34&&z> -8)break
   }
   const annex=b===Q5&&x>wingLeft19+.22&&x<wingRight19-.22&&z< -7.61&&z> -19.624
   if(Math.abs(x)>b.w*.5-.212||!annex&&Math.abs(z)>b.d*.5-.223||Y<floor+.186||Y>floor+(b===A5?2:1)*b.H-.33)break
   if(m&&m.b===b){
    if(Math.abs(x-m.x)>m.w/2-.172||z*m.face<threshold19(m)+.17||z*m.face>threshold19(m)+m.d-.2)break
    if(m.kind==='bed'&&!seat&&!A16.bed20&&Math.abs(x-m.x)>m.w/2-.961&&Math.abs(z)-b.cH>.892)break
    if(m.kind==='bed'&&Math.abs(x-m.x)>m.w/2-.74&&Math.abs(z)-b.cH<1.116)break
   }else if(!m&&annex&&z< -13.37)break
   else if(!m&&!(b===Q5&&x>wingLeft19&&x<wingRight19&&z< -1.2)&&Math.abs(z)>b.cH-.21&&Math.abs(x)>b.mid-.18&&Math.abs(x)<b.w*.5-(b.sw||0)&&b.rooms.length)break
  }else if(l>.15&&(height4(X,Z)+.28>Y||geom5(X,Z)))break
  last=l
 }
 return Math.max(0,last-.1)
}
// Reduce drifting during stance by retaining the point of contact in world space.
// Animated feet use the actual tops of treads while the camera follows the continuous ramp.
function surface20(x,z,ground){
 const b=inside5
 if(!b)return ground
 const [u,v]=b.local(x,z)
 for(const flight of staircases5){
  if(flight.b!==b)continue
  const dx=u-flight.x,L=-v-flight.start
  if(Math.abs(dx)>=flight.sw*.5||L<0||L>flight.depth-.06)continue
  const f=clamp(L/flight.run,0,1),step=b.H/(flight.count*2)
  const returning=flight.split?Math.abs(dx)>flight.sw*.19:dx>0
  const floor=Math.round((ground-b.base)/b.H-(returning?1-f*.5:f*.5))
  if(floor<0||floor>=b.n-1)break
  const tread=returning?2*flight.count-Math.floor(f*flight.count):Math.min(flight.count,1+Math.floor(f*flight.count))
  return b.base+floor*b.H+tread*step+.01
 }
 if(b.kind==='school'&&Math.abs(u)>b.mid&&Math.abs(v)>b.cH&&A16.model.visible){
  const y=height4(x,z)
  if(Number.isFinite(y)&&Math.abs(y-ground)<.233)return y
 }
 return ground
}
function locomotion20(g,state,vel,dt,tele,age){
 const r=g.rig16,a=A16,c=cos(a.yaw),s=sin(a.yaw)
 const moving=(!seat&&!a.back&&!a.approach||state==='走路'&&a.approach)&&!a.editor&&feet4.ground&&state!=='踢球'&&state!=='躺草坪'&&state!=='投篮'
 const speed=r.speed20(),phase=r.phase19(),scale=g.scale.y
 const fade=dt>0?1-Math.exp(-dt*16):1
 const land=land24(feet4)
 if(!moving||tele){
  r.feet20=null;r.hip20=0;r.drive20=0;r.oldSpeed20=0;r.curve24=0;r.lag20=0
  if(!feet4.ground&&!seat&&!a.back){
   const k=clamp(feet4.vy/6,-1,1),brace=ease16(-feet4.vy/4.8)*(1-ease16((p.y-feet4.floor)/.66))
   r.body.rotation.x-=.092+.046*k
   for(let j of r.joints){j.arm.rotation.z+=Math.sign(j.leg.position.x)*.238*(1-Math.abs(k));j.calf.rotation.x+=.51*(1-k)*.5-.22*brace;j.leg.rotation.x+=.118*brace;j.arm.rotation.z+=Math.sign(j.leg.position.x)*.18*brace}
  }
  return
 }
 const power=ease16(speed/.76),run=ease16((speed-2.7)/3.4)
 const target=power>.01||land||Math.abs(a.bend20)>.2?1:0
 r.drive20=(r.drive20||0)+(target-(r.drive20||0))*fade
 if(!target&&r.drive20<.005){
  r.lag20=0;r.curve24=0
  r.gaze20=0
  if(r.pack)r.pack.rotation.x=0
  r.feet20=null;r.hip20=0;r.oldSpeed20=0
  return
 }
 r.feet20??=[{},{}]
 const vz=dt>0?vel.z/dt:0,vx=dt>0?vel.x/dt:0
 const travel=Math.hypot(vx,vz)
 const stair=(state==='上楼'||state==='下楼')||Math.abs(vel.y)>.003
 const cadence=r.cadence20(),frequency=1/cadence
 const stance=.449-.083*ease16((speed-2.55)/1.73)-.119*run
 const stride=Math.min(scale*(.442+.052*run),.5*speed*stance*frequency)
 const impulse=dt>0?clamp((speed-(r.oldSpeed20??speed))/(dt*30),-.34,.34):0
 r.oldSpeed20=speed
 r.lag20=(r.lag20||0)+(impulse-(r.lag20||0))*fade
 const ground=feet4.floor
 const sx=g.scale.x,sz=g.scale.z
 // Let the eyes lead a change of course while the torso, straps and ponytail follow.
 const steering=clamp(a.bend20||0,-3.5,3.5)
 r.curve24=(r.curve24||0)+(steering-(r.curve24||0))*(1-Math.exp(-dt*11))
 const yawFactor=r.curve24
 const lean=Math.min(.13,.029*speed)*yawFactor*.24
 const drop=.084*land+.025*Math.max(0,-r.lag20)*power
 r.body.rotation.z-=lean
 r.body.rotation.x-=r.lag20*.27+.064*land
 r.head.rotation.y-=.049*steering+.019*yawFactor
 r.head.rotation.x+=.126*r.lag20-.043*land
 r.head.rotation.z+=.43*lean
 r.gaze20=-steering*.00075
 if(r.tail)r.tail.rotation.y+=yawFactor*(r.look20.hair===3?.026:.087)
 if(r.pack.visible)r.pack.rotation.x=(.017+.022*run)*power*sin(tau*phase*2-1.4)-r.lag20*.112+.087*land
 if(power>.01&&!a.action&&!sports.kind&&!r.carry19?.visible){
  for(let k=0;k<2;k++){
   const j=r.joints[k],side=k===1?1:-1
   // Follow the tilt of the shoulder rather than twisting the entire arm around the world axis.
   j.arm.position.lerp(vec(.203*side,.447,-.004).applyQuaternion(r.body.quaternion).add(r.body.position),power)
   j.elbow.rotation.x+=power*(.056+.038*sin(phase*tau+side*1.54))
   j.arm.rotation.z+=(.028+.057*run)*side*power
  }
 }
 const hips=r.joints[0].leg.position.y
 let ceiling=hips-drop
 const heading=travel>.16?Math.atan2(vx,-vz):a.yaw
 const sh=sin(heading),ch=cos(heading)
 for(let j=0;j<2;j++){
  const foot=r.feet20[j],side=j*2-1,cycle=(phase+(j?0:.5))%1
  const {leg}=r.joints[j],support=cycle<=stance
  const q=support?cycle/stance:(cycle-stance)/(1-stance)
  const flightTime=frequency*(1-stance),swingLen=speed*flightTime
  const reachX=stride*(2*ease16(q)-1)+swingLen*(ease16(q)-q)
  const overflow=Math.max(0,Math.abs(reachX)-stride)
  const limit=(.111-.046*run)*scale
  const span=support?stride*(1-2*q):Math.sign(reachX)*(Math.min(stride,Math.abs(reachX))+limit*Math.tanh(overflow/limit))
  const sideDist=side*(.101+.008*(1-power))*sx
  let x=g.position.x+c*sideDist+sh*span,z=g.position.z+s*sideDist-ch*span
  const offset=side*.017*(support?0:sin(pi*q))*power
  x+=c*offset;z+=s*offset
  let y=surface20(x,z,ground)
  const contact=support&&!foot.contact
  if(contact||foot.x===undefined){
   foot.x=x;foot.z=z;foot.y=y;foot.yaw=a.yaw
   if(contact&&travel>.29)a.hit20=clock
  }
  foot.contact=support
  if(support){
   const error=Math.hypot(foot.x-x,foot.z-z)
   const release=ease16((error-.047)/.214)
   const lock=power*(1-release)
   x+=(foot.x-x)*lock;z+=(foot.z-z)*lock
   y+=(foot.y-y)*lock
   if(release>.91){foot.x=x;foot.z=z;foot.y=y;foot.yaw=a.yaw}
  }else{
   const k=(1-ease16(q*3.2))*power
   const dx=foot.x-x,dz=foot.z-z
   const d=Math.hypot(dx,dz)
   if(d<.11){x+=dx*k*.6;z+=dz*k*.6}
  }
  const wave=support?0:sin(pi*q)
  const pitch=power*(support?.068*(1-ease16(6.6*q))-.12*ease16((q-.942)/.058):-.12-.302*sin(2*pi*q)+.188*ease16(q))
  const lift=power*wave**1.85*(.092+.195*run+(stair?.151:0))*(1+.21*(support?0:cos(pi*q)))
  const localX=(c*(x-g.position.x)+s*(z-g.position.z))/sx
  const localZ=(-s*(x-g.position.x)+c*(z-g.position.z))/sz
  const ankleY=.0815+(y-g.position.y)/scale+lift+Math.max(.065*sin(pitch),-.181*sin(pitch))
  const dx=localX-leg.position.x,dz=localZ-leg.position.z
  const chord=Math.min(.603,Math.hypot(dx,dz))
  const reach=Math.sqrt(.8365**2-chord**2)+ankleY
  const blend=clamp(.5+.5*(reach-ceiling)/.051,0,1)
  ceiling=reach+(ceiling-reach)*blend-.051*blend*(1-blend)
  foot.target={dx,dz,ankleY,pitch,side,twist:support?clamp(a.yaw-foot.yaw,-.39,.39)*power:0}
 }
 const descent=clamp(ceiling-hips,-.191,0)
 const delta=Math.min(descent,(r.hip20||0)+(descent-(r.hip20||0))*(1-Math.exp(-dt*19)))
 r.hip20=delta
 const w=land>0||power>.54?1:r.drive20
 r.body.position.y+=delta*w
 for(let [j,joint] of r.joints.entries()){
  const {leg,calf,foot,arm}=joint
  leg.position.y+=delta*w;arm.position.y+=delta*w
  const {dx,dz,ankleY,pitch,side,twist}=r.feet20[j].target
  const h=leg.position.y-ankleY,lateral=Math.hypot(h,dx)
  const L=clamp(Math.hypot(lateral,dz),.098,.84196)
  const footState=r.feet20[j]
  let knee=-Math.acos(clamp((L*L-.436**2-.406**2)/(.872*.406),-1,1))
  if(!footState.contact&&footState.bend!=null&&dt>0&&speed>3.8){
   const easeOut=1-ease16(((phase+(j?0:.5))%1-.5)/.24)
   knee+=Math.max(0,(footState.bend-dt*20)-knee)*easeOut
  }
  footState.bend=knee
  const alpha=Math.atan2(-.406*sin(knee),.436+.406*cos(knee))
  const slope=Math.atan2(dx,h)
  const hip=new T.Quaternion().setFromEuler(new T.Euler(Math.atan2(-dz,lateral)+alpha,0,slope,'ZXY'))
  const shin=new T.Quaternion().setFromEuler(new T.Euler(knee,0,0))
  const ankle=hip.clone().multiply(shin).inverse().multiply(new T.Quaternion().setFromEuler(new T.Euler(pitch,twist-side*.047,0,'YXZ')))
  leg.quaternion.slerp(hip,w);calf.quaternion.slerp(shin,w);foot.quaternion.slerp(ankle,w)
 }
}

function actorView16(dt){
 const a=A16,g=a.model
 if(!a.init||!g)return
 const approachWalk20=walkToSeat20(a,dt)
 const vel=p.clone().sub(a.last),walk=Math.hypot(vel.x,vel.z)
 const tele=walk>1.49||a.elapsed===0
 let speed=dt>0&&!tele?clamp(walk/dt,0,8):0
 if(dt>0){a.last.copy(p);a.elapsed+=dt}
 if(g.rig16.pair20&&(fly5||film.play||a.editor))g.rig16.pair20.visible=false
 if(fly5||film.play||a.editor){resetStudy20();g.visible=false;a.shadow.visible=false;return}
 const base=!!seat?vec(seat.x,seat.y-1.21,seat.z):p.clone()
 const b=geom5(base.x,base.z)?.b,m=seat?.m||b?.rooms[Math.max(0,Math.round((feet4.floor-b.base)/b.H))]?.find(r=>{
  let [x,z]=b.local(base.x,base.z);return inRoom19(r,x,z)
 })
 if(tele)a.yaw=yaw5
 if(!approachWalk20&&speed>.1&&!sports.kind&&!latched20?.t&&!fitUse20?.time&&!bell20.run?.retreat){a.yaw=turn16(a.yaw,Math.atan2(vel.x,-vel.z),1-Math.exp(-dt*13));if(a.duration===0||a.action==='读书')a.action=''}
 if(!seat&&!a.back&&(!a.third||sports.kind)&&!chalkActor20)a.yaw=sports.motion20?.shot?.yaw??yaw5
 let age=clock-a.start
 if(a.duration&&age>a.duration)a.action=''
 let state=a.action||(sports.kind==='basket'&&sports.held?(sports.charge==null?'运球':'持球'):sports.kind==='foot'&&sports.held?'带球':speed>.25?(Math.abs(vel.y)>.003&&feet4.ground?vel.y>0?'上楼':'下楼':speed>4.15?'跑步':'走路'):'站立')
 let sit=0,lie=0,scale=g.scale.y
 const approach=a.approach
 let baseView20=false,dirView20=yaw5,viewY20
 let bedFrame20=null
 if(a.back){
  const back=a.back,legTime=clamp((clock-back.start)/back.total,0,1),k=ease16(legTime)
  if(approach){approach.start=clock;approach.yaw=turn16(back.yaw,yaw5,k)}
  if(a.action&&seat)a.start+=dt
  if(k<1){
   base.copy(p).lerp(back.from,1-ease16((legTime-.18)/.82))
   sit=back.fromSit*(1-ease16(legTime/.82))
   speed=0
   a.yaw=turn16(back.yaw,yaw5,k)
   state='起身'
   baseView20=true;dirView20=turn16(back.yaw,yaw5,k)
   if(back.bunk){
    const hold=.846*back.tilt/back.total
    const tilt=hold>0?back.tilt*(1-ease16(legTime/hold)):0
    const v=back.bunk.k*(1-clamp((legTime-hold)/(1-hold),0,1))
    bedFrame20=bunkFrame20(back.prev,v,tilt,p,yaw5,true)
    state=bedFrame20.upper?'下床':'起身'
   }
  }else{a.back=null;base.copy(p);baseView20=true;dirView20=a.yaw}
 }else if(approachWalk20){
  state='走路';base.copy(p);a.yaw=approach.yaw
  baseView20=true;dirView20=turn16(approach.yaw,yaw5,.29)
 }else if(seat){
  const k=approach?clamp((clock-approach.start)/approach.total,0,1):1
  if(approach&&k<1){
   const amt=ease16((k-.076)/.769)
   let from=approach.from
   base.lerp(from,1-amt);speed=k<.76?Math.min(1.345,(1-k)*1.326):0
   baseView20=true;dirView20=turn16(approach.yaw,yaw5,ease16(k/.838))
   state=seat.kind==='bunk'?(seat.n%2?'爬上铺':'上床'):'走向座位'
  }
  if(!approach||k>=1)a.approach=null
  a.yaw=turn16(approach?.yaw??seat.yaw,seat.yaw,ease16(k/.723))
  sit=ease16((k-.394)/.606)
  if(approach)approach.sit=sit
  if(seat.kind==='bunk'){
   const tilt=seat.tilt20||0
   const want=state==='睡觉'&&k===1&&!approachWalk20
   seat.tilt20=clamp(tilt+dt*(want?1.169:-1.194),0,1)
   bedFrame20=bunkFrame20(seat,k,ease16(seat.tilt20),p,approach?.yaw??seat.yaw)
   if(k===1&&!a.action)state='坐床'
  }else{
   if(m?.kind==='class')base.y=level(m)
   if(k===1&&!a.action)state='坐下'
  }
 }
 a.bed20=bedFrame20
 if(bedFrame20){
  const f=bedFrame20
  a.yaw=f.yaw;lie=f.lie;sit=f.sit*(1-lie);speed=0
  base.copy(f.hip);base.y-=.923*scale
  baseView20=true;viewY20=f.cameraH
  const goal=turn16(f.s.yaw,yaw5,1-f.lie)
  dirView20=f.exit?f.yaw:turn16(f.yaw,goal,ease16((f.k-.794)/.206)*(1-f.lie))
 }
 if(state==='躺草坪'){lie=ease16(age/.64);base.y+=.16*lie}
 if(!feet4.ground&&!seat)state='跳跃'

 a.show=state
 const omega=dt>.0001&&!tele?Math.atan2(sin(a.yaw-(a.oldYaw20??a.yaw)),cos(a.yaw-(a.oldYaw20??a.yaw)))/dt:0
 a.oldYaw20=a.yaw
 a.bend20=tele?0:(a.bend20||0)+(clamp(omega,-4,4)-(a.bend20||0))*(1-Math.exp(-dt*9))
 if(seat?.m?.kind==='class'&&!a.back){base.x-=sin(a.yaw)*.01*sit;base.z+=cos(a.yaw)*.01*sit}
 // The collision hull steps up immediately. Let the pelvis follow the shoe for a fraction of a stride.
 if(!tele&&feet4.ground&&(!seat||approachWalk20)&&!a.back&&m?.kind==='class'&&lie===0&&dt>0&&Math.abs(vel.y)<.302){
  a.riser20=((a.riser20||0)-vel.y)*Math.exp(-15.4*dt)
  if(Math.abs(a.riser20)<.00045)a.riser20=0
  base.y+=a.riser20
 }else a.riser20=0
 g.position.copy(base);g.rotation.set(lie*pi/2,-a.yaw,0,'YXZ')
 g.scale.y=a.style.height/178
 spreadQuilt20(a,bedFrame20)
 if(lie){g.position.z-=.90*g.scale.y*lie*cos(a.yaw);g.position.x+=.90*g.scale.y*lie*sin(a.yaw)}
 nightShoes20(g,bedFrame20)
 placeBedActor20(a,g,bedFrame20)
 g.animate(clock,speed>.085,false,speed)
 g.rig16.pack.visible=a.style.bag&&(!seat||approachWalk20)&&!a.back&&lie<.1
 actionPose16(g,state,Math.max(0,age),1,sit,lie,dt,speed>.24)
 if(activeStudy20&&deskStage20?.pen.visible&&clock-activeStudy20.at>.162){
  handwriting20(g,deskStage20,Math.max(0,age))
  const r=g.rig16
  for(const j of [2,3,7,8])r.old[j][1].copy(r.parts[j].quaternion)
 }
 if(latched20)latchArm20(g,state)
 if(chalkActor20)chalkArm20(g,state)
 if(glide20)foldPose20(g)
 if(leafTrip20)leafPose20(g)
 if(bell20.run)tiePose20(g,state)
 expression19(g,clock,dt,speed,state)
 for(let i=0;i<2;i++)wristBlend20(g,i)
 studyShow20(g,state,sit,dt)
 waist20(g,sit)
 pillowHair20(g.rig16,lie,dt)
 carry19(g,state,dt)
 locomotion20(g,state,vel,dt,tele,age)

 if(fitUse20?.grip){fittingPose20(g);wristBlend20(g,fitUse20.hand)}
 dutyMotion20(g,state,dt)

 diningPose20(g,sit,dt)

 shopPose20(g,dt)
 snackPose25(g,state)
 if(rally212)playerHit212(g)
 else if(sports.kind)athletePose20(g,state,dt)
 if(g.rig16.tail)hairContact20(g,dt,lie)
 if(bedFrame20?.mask)fillQuilt20(a,g,bedFrame20)
 let lift=state==='投篮'&&!sports.kind?.17*Math.sin(pi*clamp(age/.64,0,1)):0
 g.position.y+=lift
 g.visible=true
 if(phone211)receiver211(g)
 if(chin24)hangPose24(g,base)
 const shadow=a.shadow;shadow.visible=(!seat||approachWalk20)&&lie<.2
 shadow.position.set(base.x,feet4.floor+.017,base.z)
 shadow.material.opacity=.61/(1+Math.max(0,base.y-feet4.floor)*1.8)
 let first=!a.third||a.firstAim||!!faucet19||chore20?.m?.kind==='water'||lift20.lock||inCar20()
 if(b?.kind==='school'&&Math.abs(base.x-b.x)>b.w/2-b.sw&&base.z>b.z+b.cH-.32)first=true
 if(!seat&&m&&['press','office','water'].includes(m.kind)&&a.distance>2.9)first=true
 if(!seat&&!chore20&&m?.kind==="class"&&Math.abs(base.x-m.b.x-m.x)<m.w*.43&&a.distance>2.9)first=true
 if(b===Q5&&base.z< -92.5&&Math.abs(base.x-pass19)<1.57&&base.z> -100.1&&a.distance>2.9)first=true
 if(b===Q5&&Math.abs(base.x)<3.83&&base.y<Q5.base+2*Q5.H&&base.z>Q5.z+.17)first=true
 if(b===Z5&&Math.abs(base.x-Z5.x)<2.8&&base.y<Z5.base+Z5.H*2)first=true
 if(!bedFrame20&&m?.kind==="bed"&&a.distance>2.9&&Math.abs(base.y-level(m))<.05&&!seat&&Math.abs(m.b.local(base.x,base.z)[1])<3.17)first=true
 if(b===K20&&a.distance>2.88&&!film.photo)first=true
 if(!first){
  const h=bedFrame20?bedFrame20.hip.y+.228*(1-lie)+.051*lie:base.y+1.19*scale-.31*sit-.91*lie
  const look=vec(base.x,h,base.z),ang=clamp(pitch5-.195,-1.22,.69),dir=vec(-sin(yaw5)*cos(ang),-sin(ang),cos(yaw5)*cos(ang))
  if(film.photo&&snowAlbum20&&dist(-1.892,-72.872)<.15){look.x-=.537;look.y=1.013}
  let d=clearDistance16(look,dir,a.distance,b,m)
  if(bedFrame20&&m){
   const side=bedFrame20.sign
   let vx=-side*m.face*m.b.c,vz=side*m.face*m.b.s
   const shift=clamp(Math.atan2(sin(yaw5-bedFrame20.s.yaw),cos(yaw5-bedFrame20.s.yaw)),-.63,.63)
   const a16=Math.atan2(vx,vz)+shift
   dir.set(sin(a16),clamp(-pitch5*.6+(lie>.3?.26:0),-.16,.32),cos(a16)).normalize()
   d=clearDistance16(look,dir,Math.min(a.distance,m.w-.79),b,m)
  }
  if(!b&&d<Math.min(.91*a.distance,1.18))d=0
  if(a.zone!==b||tele||a.force19!==seat||!isFinite(a.zoom19)){a.zone=b;a.zoom19=d;a.force19=seat}
  a.zoom19=d<a.zoom19?d:a.zoom19+(d-a.zoom19)*(1-Math.exp(-dt*7.5))
  d=a.zoom19
  if(d<(a.firstShown?.963:.854))first=true
  else{
   cam.position.copy(look).addScaledVector(dir,d)
   cam.lookAt(look)
  }
 }
 if(first){
  if(bell20.run?.t>0){aimTie20(g)}else
 if(baseView20){
   const q=base.y+1.595*scale
   const h=viewY20??(q+(1.21-1.595*scale)*sit)
   cam.position.set(base.x+.118*sin(dirView20)*(1-sit),h,base.z-.118*cos(dirView20)*(1-sit))
  }else if(!seat){
   const headY=1.595*scale
   cam.position.y+=headY-1.60+clamp(speed*.0017,0,.009)*sin(g.rig16.phase19()*tau*2)
   const dip=chore20?ease16(chore20.t/.53)*(1-ease16((chore20.progress-.81)/.19)):0
   const pour20=chore20?.kind==='plant'?dip:0
   const ahead=.128+.067*dip-.167*pour20
   if(pour20){
    cam.position.x-=.132*pour20*cos(yaw5)
    cam.position.z-=.132*pour20*sin(yaw5)
    cam.position.y+=(.113+Math.max(0,1-scale)*1.126)*pour20
   }
   cam.position.x+=sin(yaw5)*ahead;cam.position.z-=cos(yaw5)*ahead;cam.position.y-=dip*.074
  }
  if(bedFrame20){
   const f=bedFrame20
   cam.position.copy(f.hip).add(vec(0,.661*g.scale.y,-.118*lie).applyQuaternion(g.quaternion))
   cam.position.x+=.077*sin(dirView20)*(1-lie)
   cam.position.z-=.077*cos(dirView20)*(1-lie)
   const up=pitch5+(1.395-pitch5)*lie
   cam.lookAt(cam.position.clone().add(vec(sin(dirView20)*cos(up),sin(up),-cos(dirView20)*cos(up))))
  }else if(lie>.12){cam.position.y=base.y+.39;cam.lookAt(cam.position.clone().add(vec(.04,1,-.06)))}
  else if(state==='趴桌'&&activeStudy20){
   cam.position.set(base.x+.31*sin(a.yaw),base.y+.993,base.z-.31*cos(a.yaw))
   cam.lookAt(cam.position.clone().add(vec(sin(a.yaw+.912),-.271,-cos(a.yaw+.912))))
  }else if(activeStudy20){
   const h=.507+.719*g.scale.y,pt=activeStudy20.mode==='写字'||activeStudy20.mode==='答题'
   const lean=pt?.124:.067,aim=pt?-.948:-.584
   cam.position.set(base.x+lean*sin(a.yaw),base.y+h,base.z-lean*cos(a.yaw))
   let pitch=clamp(pitch5+(pt?-.154:0)-.84*(g.scale.y-1),-1.473,1.432)
   cam.lookAt(cam.position.clone().add(vec(sin(yaw5),Math.tan(pitch),-cos(yaw5))))
  }
  else cam.lookAt(cam.position.clone().add(vec(sin(dirView20),Math.tan(pitch5),-cos(dirView20))))
 }
 if(first&&withTray20())eatLens20(cam,g)
 if(first&&withBasket20()&&!shopping20.run?.snack)storeLens20(cam,g)
 if(shopping20.run?.snack&&shopping20.run.t>0){
  const a=shopping20.run,q=snackStations25[a.snack],side=q.z<-2?1:-1
  first=false
  cam.position.set(K20.x+q.standX+.52,K20.base+1.64,K20.z+q.standZ+side*1.04)
  cam.lookAt(vec(q.target.x+.259,K20.base+1.213,q.target.z))
 }
 if(phone211){
  first=false
  const d=phone211.d,portrait=innerWidth<innerHeight
  cam.position.set(d.x+.52,1.67,d.z-2.042)
  cam.lookAt(vec(d.x+(portrait?.63:1.027),portrait?1.012:1.34,d.z))
 }
 if(rally212){first=false;gameCamera212()}
 if(chin24){first=false;barLens24()}
 g.rig16.head.visible=!first
 g.rig16.body.visible=!(first&&(pitch5<-.524||withBasket20()||withTray20()||bell20.run?.t||chore20?.t>0||activeStudy20))
 if(first)g.rig16.pack.visible=false
 if(first&&!withTray20()&&(baseView20||activeStudy20?.mode==='趴桌'))g.visible=false
 guideEye20(a,dt,!!(baseView20||approach||a.back||bedFrame20||fitUse20),first,tele)
 a.firstShown=first
 if(deskStage20)deskStage20.anchor.visible=!!activeStudy20&&(!first||!baseView20)
 if(mode13>0&&clock>a.shadowAt&&(!inside5||sports.kind)){
  renderer.shadowMap.needsUpdate=true;a.shadowAt=clock+(autoScale15<.86?.52:mode13===3?.142:.245)
 }
}


const default16=()=>({boarding:true,name:'一中校友',year:2023,finish:2026,gender:0,hair:0,tint20:0,smile:0,skin:1,build:1,face:1,brow:0,uniform:1,glasses:false,watch:true,bag:true,bagColor:1,shoe:0,height:174,grade:1,num:1,desk:32,dorm:0,bed:1,locker:1})
const options16={gender:1,hair:8,tint20:2,smile:2,skin:3,build:2,face:2,brow:1,uniform:1,bagColor:3,shoe:1,height:195,grade:3,num:20,desk:43,dorm:dorms5.length-1,bed:7,locker:8,year:2110,finish:2119}
function cleanProfile16(value){
 const a=default16()
 for(let [key,max] of Object.entries(options16))if(Number.isInteger(value?.[key]))a[key]=clamp(value[key],({height:150,grade:1,num:1,locker:1,year:1877,finish:1878})[key]||0,max)
 for(let k of ['glasses','watch','bag','boarding'])if(typeof value?.[k]==='boolean')a[k]=value[k]
 if(typeof value?.name==='string'&&value.name.trim())a.name=value.name.trim().slice(0,14)
 a.finish=Math.max(a.finish,a.year+1)
 return a
}
function publicLook16(value){
 const {gender,hair,tint20,smile,skin,build,face,brow,uniform,glasses,watch,bag,bagColor,shoe,height}=value
 return {gender,hair,tint20,smile,skin,build,face,brow,uniform,glasses,watch,bag,bagColor,shoe,height}
}
const myClass16=a=>classes5.find(m=>m.grade===a.grade&&m.num===a.num)
function idLine16(a){
 const m=myClass16(a),q=dorms5[a.dorm]
 return m.label+' · '+deskName(m.seats13[a.desk])+(a.boarding?'　'+q.b.name+' '+q.num+' · '+bedInfo(q,a.bed).label:'　走读')
}
function return16(){
 const a=A16.style,m=myClass16(a),d=m.seats13[a.desk],q=dorms5[a.dorm]
 panel(a.name+'的校园',a.year+' 入学　 /　'+a.finish+' 届')
 p14(idLine16(a))
 main('回到我的座位',()=>{goRoom(m);seated(m,d)},m.b.name+' · '+m.label)
 button('写给二十年后的自己',()=>{goRoom(m);seated(m,d);letter(m,d)},deskName(d))
 button('回寝室',()=>{goRoom(q);dormPanel(q)},q.b.name+' · '+q.num)
 button('我的床铺',()=>{goRoom(q);bedPanel(q,a.bed)},bedInfo(q,a.bed).label)
 button('储物柜',()=>{goRoom(q);lockerPanel(q,a.locker)},a.locker+' 号')
 button('修改人物资料',()=>editor16(false))
}
async function full24(){
 close()
 const doc=document,host=doc.documentElement
 if(doc.fullscreenElement||doc.webkitFullscreenElement){
  const exit=doc.exitFullscreen||doc.webkitExitFullscreen
  if(exit){try{await exit.call(doc)}catch{}}
  return
 }
 let wide=innerWidth>innerHeight
 try{
  const begin=host.requestFullscreen||host.webkitRequestFullscreen
  if(!begin)throw Error()
  await begin.call(host)
  if(!wide&&window.screen?.orientation?.lock)await screen.orientation.lock('landscape')
 }catch{}
 if(innerWidth<=innerHeight)notify('请关闭系统竖排锁定，再将手机横过来。',3600)
 else if(!(doc.fullscreenElement||doc.webkitFullscreenElement))notify('已使用横屏布局。可收起浏览器工具栏扩大画面。',3600)
}
function more24(){
 panel('更多','重返凤一　/　校园菜单')
 const g=node('div',null,body,'menu24')
 for(const [key,label] of [['id16','学生证'],['act16','动作'],['cam16','切换视角'],['time14','校园时间'],['env15','天气与季节'],['flight',$('flight').textContent||'自由飞行'],['hideUI','隐藏界面'],['help','操作帮助']]){
  button(label,()=>{close();$(key).click()},'','',g)
 }
 const quality=button('画质 · '+$('quality').textContent,()=>{
  $('quality').click();quality.firstElementChild.textContent='画质 · '+$('quality').textContent
 },'','',g)
 button(frameStats25.active()?'关闭性能监测':'性能监测',()=>{frameStats25.toggle();close()},'','',g)
 button(document.fullscreenElement||document.webkitFullscreenElement?'退出全屏':innerWidth>innerHeight?'全屏游玩':'横屏游玩',()=>{close();full24()},'','',g)
 p14('点击画质切换档位。隐藏界面后，轻点画面或按 H 恢复。')
}
$('more24').onclick=more24
function editor16(first){
 if(film.photo||A16.editor)return
 const a={...A16.style}
 A16.editor=true;panel(first?'欢迎回到凤城一中':'我的学生证','凤城一中　 /　校园档案　·　V25.3')
 veil.classList.add('profile16')
 const frame=node('div',null,body,'photo16'),form=node('section',null,body,'form16'),foot=node('footer',null,body,'submit16')
 let label=node('span','',foot)
 let logo=node('img',null,frame);logo.src=document.querySelector('.brand img').src
 node('small','左右拖动旋转　·　点右上角看面部',frame)
FCStart20.preview=true
canvas.style.opacity='0'
let world=new T.Scene(),camera=new T.PerspectiveCamera(31,1,.018,12)
world.background=new T.Color(0xe0ede4)
const cv=document.createElement('canvas'),ctxPreview=cv.getContext('2d')
frame.append(cv)
const display={
 setSize(w,h){renderer.setPixelRatio(1);renderer.setSize(w,h,false);cv.width=w;cv.height=h},
 render(world,camera){renderer.render(world,camera);ctxPreview.drawImage(canvas,0,0,cv.width,cv.height);FCStart20.ready('profile')},
 dispose(){FCStart20.preview=false;canvas.style.opacity='';resize();cv.width=cv.height=1}
}

 world.add(new T.AmbientLight(0xfff7f3,.61))
 const key=new T.DirectionalLight(0xffefd6,.55);key.position.set(-2,3,-3);world.add(key)
 const rim=new T.DirectionalLight(0xe8f8ff,.38);rim.position.set(1,2,3);world.add(rim)
 const pad=new T.Mesh(new T.CylinderBufferGeometry(.51,.537,.047,55),new T.MeshLambertMaterial({color:0xd1e2cd}))
 pad.position.y=-.027;world.add(pad)
 let angle=pi+.18,closeup=false,man,dirty=true,id,w=0,h=0,drag=null
 const closer=button('看面部',()=>{closeup=!closeup;closer.textContent=closeup?'看全身':'看面部'},'','',frame)
 cv.onpointerdown=e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId)}
 cv.onpointermove=e=>{if(drag!=null){angle+=.016*(e.clientX-drag);drag=e.clientX}}
 cv.onpointerup=cv.onpointercancel=()=>drag=null
 cv.onwheel=e=>{e.preventDefault();closeup=e.deltaY<0;closer.textContent=closeup?'看全身':'看面部'}
 const render=()=>{
  if(!A16.editor||FCStart20.failed())return
  let W=frame.clientWidth,H=frame.clientHeight
  if(W&&H){
   if(W!==w||H!==h){w=W;h=H;camera.aspect=w/h;camera.updateProjectionMatrix();display.setSize(w,h,false)}
   if(dirty){disposeHero16(man);man=makeHero16(a);world.add(man);dirty=false}
   const sway=performance.now()*.001,focus=closeup?a.height/178*1.556:a.height/200
   camera.position.set(0,focus+(closeup?.012:.086),Math.max(1,.63/camera.aspect)*(closeup?.872:4.08))
   camera.lookAt(vec(0,focus,0));man.rotation.y=angle
   man.animate(sway,false,false);expression19(man,sway,.016,0,"预览");hairContact20(man,.016);display.render(world,camera)
 }else FCStart20.ready('profile')
 id=requestAnimationFrame(render)
 }
 function done(save){
  if(save){
   a.name=nameInput.value.trim()||'一中校友';a.year=+yearInput.value;a.finish=+finishInput.value
   if(a.year<1877||a.finish<=a.year||a.finish>2119||!Number.isInteger(a.year)||!Number.isInteger(a.finish)||a.year>2110)return notify('请检查入学和毕业年份')
   S.profile16=cleanProfile16(a);register16(S.profile16);store();A16.yaw=yaw5
  }
  A16.editor=false;cancelAnimationFrame(id);disposeHero16(man);pad.geometry.dispose();pad.material.dispose()
  display.dispose();FCStart20.enter();veil.classList.remove('profile16');modalClose=null;close()
  if(save)notify(a.name+'，欢迎回来。左手摇杆移动，右手滑动转向。',3820)
 }
 modalClose=()=>done(false)
 main(first?'进入校园':'保存资料',()=>done(true),'',foot)
 const title=s=>node('h3',s,form),line=()=>node('div',null,form,'row')
 function input(host,name,k,type='text'){
  let lab=node('label',name,host),el=node('input',null,lab);el.type=type;el.value=a[k]
  el.maxLength=14;el.oninput=()=>{a[k]=type==='number'?+el.value:el.value}
  if(type==='number'){el.min=1877;el.max=2119;el.style.width='78px'}
  return el
 }
 let nameInput=input(line(),'昵称','name'),years=line();years.style.marginTop='8px'
 let yearInput=input(years,'入学','year','number'),finishInput=input(years,'毕业','finish','number')
 yearInput.onchange=()=>{finishInput.value=+yearInput.value+3}
 const redraw=()=>{label.textContent=idLine16(a);dirty=true}
 function chooseLook(s,k,values,change=null){
  title(s);let r=line()
  function fill(){r.replaceChildren();values.forEach((v,i)=>option15(r,v,a[k]===i,()=>{a[k]=i;change?.(i);redraw();fill()}))}
  fill();return fill
 }
 let hairButtons
 chooseLook('角色','gender',['男生','女生'],i=>{a.hair=i?2:0;hairButtons()})
 chooseLook('校服','uniform',['夏季短袖','春秋外套'])
 hairButtons=chooseLook('发型','hair',['短发','寸头','高马尾','侧分齐肩发','编发低马尾','偏分短发','低双马尾','蓬松中分','丸子头'])
 let heightText=title('身高　'+a.height+' cm'),slider=node('input',null,form)
 slider.type='range';slider.min=150;slider.max=195;slider.value=a.height;slider.setAttribute('aria-label','身高')
 slider.oninput=()=>{a.height=+slider.value;heightText.textContent='身高　'+a.height+' cm';redraw()}
 chooseLook('体型','build',['清瘦','匀称','健壮'])
 chooseLook('脸型','face',['窄脸','标准','圆脸']);chooseLook('眉形','brow',['自然','英气'])
 chooseLook('发色','tint20',['自然黑','墨黑','深栗'])
 chooseLook('神态','smile',['放松','微笑','专注'])
 chooseLook('肤色','skin',['暖杏','浅杏','蜜色','自然'])
 title('随身物品')
 let acc=line()
 function accessories(){acc.replaceChildren();for(let [k,v] of [['watch','手表'],['glasses','眼镜'],['bag','书包']])option15(acc,v,a[k],()=>{a[k]=!a[k];accessories();redraw()})}
 accessories()
 chooseLook('书包颜色','bagColor',['焦糖','藏蓝','炭灰','酒红'])
 chooseLook('运动鞋','shoe',['白色','深色'])
 function select(host,k,choices){
  const menu=node('select',null,host)
  menu.setAttribute('aria-label',({desk:'座位',dorm:'寝室',bed:'床位',locker:'储物柜',grade:'年级',num:'班级'})[k])
  for(let [v,n] of choices){let o=node('option',n,menu);o.value=v}
  menu.value=a[k];menu.onchange=()=>{a[k]=+menu.value;label.textContent=idLine16(a)}
 }
 const list=(n,fn,j=0)=>Array.from({length:n},(_,i)=>[i+j,fn(i+j)])
 title('我的班级与座位')
 const classroom=line()
 select(classroom,'grade',list(3,k=>'高'+cn5(k),1));select(classroom,'num',list(20,k=>k+' 班',1));select(classroom,'desk',list(44,i=>deskName(classes5[0].seats13[i])))
 title('住宿方式')
 const lodging=node('select',null,line());lodging.setAttribute('aria-label','住宿方式')
 for(let name of ['住宿生','走读生'])node('option',name,lodging)
 lodging.selectedIndex=a.boarding?0:1
 lodging.onchange=()=>{a.boarding=lodging.selectedIndex===0;label.textContent=idLine16(a)}
 title('我的寝室与柜号')
 select(line(),'dorm',dorms5.map((m,i)=>[i,m.b.name+' · '+m.num+' 室']))
 const bedroom=line();bedroom.style.marginTop='8px'
 select(bedroom,'bed',list(8,i=>bedInfo(dorms5[0],i).label));select(bedroom,'locker',list(8,i=>i+' 号储物柜',1))
 node('p','资料仅保存在本机。进入校园后，可在书包里回到座位或寝室。',form,'st16')
 redraw();render()
}
const menuPoses16=['挥手','比耶','敬礼','鼓掌','宣誓','拥抱','鞠躬','伸懒腰','抱臂','看天空','背书包','举手','读书','拆信','写字','喝水','吃东西','整理床铺']
function actions16(){
 panel('校园动作',A16.style.name+'　 /　'+A16.show)
 let list=node('div',null,body,'pose16')
 for(let n of menuPoses16){
  button(n,()=>{play16(n,['读书','抱臂','看天空'].includes(n)?0:n==='鞠躬'?2.31:3.67);close()},'','',list)
 }
 if(!inside5&&onPitch(p.x,p.z))button('躺草坪',()=>{stand();sportStop();A16.third=false;play16('躺草坪',0);pitch5=1.25;close()})
 if(seat?.m?.kind==='class')button('趴桌',()=>{play16('趴桌',0);close()})
 if(seat?.kind==='bunk')button('躺下',()=>{play16('睡觉',0);close()})
 button(A16.style.bag?'放下书包':'背上书包',()=>{A16.style.bag=!A16.style.bag;S.profile16=A16.style;store();play16('背书包',1.77);close()})
 button('我的座位和床铺',return16)
 button('拍正面照',()=>{A16.third=true;yaw5=A16.yaw+pi;pitch5=-.016;close();toggle15(true)})
 main('收起动作',()=>{if(A16.action==='躺草坪')pitch5=-.09;play16('',0);close()})
}
function camera16(){
 A16.third=!A16.third;S.third16=A16.third;store()
 if(!sports.kind){yaw5=A16.yaw;pitch5=-.06}A16.turn=0
 notify(A16.third?(mobile?'第三人称　·　拖动环绕':'第三人称　·　拖动环绕，滚轮拉近'):'第一人称　·　低头查看校服')
}
function key16(e){
 if(A16.editor)return false
 if(!veil.hidden||!$('panel').hidden||!$('tip').hidden)return false
 if(e.code==='Escape'&&A16.action&&!film.photo&&!sports.kind&&!seat){if(A16.action==='躺草坪')pitch5=-.09;A16.action='';return true}
 if(e.code==='KeyV'){if(!e.repeat)camera16();return true}
 if(film.photo)return false
 if(e.code==='KeyU'){if(!e.repeat)editor16(false);return true}
 if(e.code==='KeyI'){if(!e.repeat)actions16();return true}
 return false
}
function init16(){
 prepareGames212()
 campus211.quilt.visible=S.airing211===true
 const a=A16,first=!S.profile16
 a.localId=S.localId16||('fc-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2))
 S.localId16=a.localId
 a.third=typeof S.third16==='boolean'?S.third16:true
 if(S.profile16)S.profile16=cleanProfile16(S.profile16);register16(S.profile16||default16());a.init=true
 $('cam16').onclick=camera16;$('act16').onclick=actions16;$('id16').onclick=()=>editor16(false)
 canvas.addEventListener('wheel',e=>{
  if(!a.third||paused5()||fly5||chin24)return
  e.preventDefault();a.distance=clamp(a.distance+e.deltaY*.0036,1.06,6.5)
 },{passive:false})
 admission211(first)
}

for(let m of [Q5,Z5].flatMap(b=>b.rooms.flat()))if(m.monitors19)drawerRig20(m)
for(let m of [Q5,Z5].flatMap(b=>b.rooms.flat()))if(m.monitors19)for(let [i,pc] of m.monitors19.entries())pc.material=pcSkin19(S.power19?.[m.id13+'-'+i]!==false)
tray19()
for(const c of classrooms23)installAV20(c);if(!validDeck20(S))delete S.deck20;
restoreGrading20();
recoverPad20()
restoredShop20()
mealRestore20()
buildShop20()
serviceHall20()
marker14();setupDuty20();
window.paceEnabled23=()=>S.adapt15&&!film.photo&&!film.play;setupKoi20();buildLeaves20();setTime(S.minutes,true);start15();setupSnow20();init16();update17();after(1)
if(!saved)notify('本机浏览器存储不可用，关闭前请导出书包里的存档。',5500)
window.FC1Campus=Object.freeze({
 version:1,events:eventBus,connect(send){transport=typeof send==='function'?send:null},
 player(){
 const a=A16,pt=seat?vec(seat.x,seat.y-1.21,seat.z):p
 return {x:pt.x,y:pt.y,z:pt.z,yaw:a.yaw,pitch:pitch5,action:fly5?'飞行':a.show,room:seat?.m?.id13||here13()?.id13||null,occupancy:seat?.id||null,startedAt:a.start,look:publicLook16(a.style),localId:a.localId}
},
 version16:2,
 pair(other,pose='拥抱'){
  if(!other||pose!=='拥抱'||seat||sports.kind||!Number.isFinite(other.x)||!Number.isFinite(other.z)||Math.hypot(other.x-p.x,other.z-p.z)>1.2)return false
  A16.yaw=Math.atan2(other.x-p.x,p.z-other.z);play16('拥抱',2.75);return true
 },

 receive(msg){
  let m=rooms.get(msg?.id)
  if(!m||msg.type!=='room'||!msg.value)return false
  for(let k of ['open','lamp','drape','vent'])if(typeof msg.value[k]==='boolean')m.effects13[k]=msg.value[k]
  apply13(m);updatePane(m);return true
 }
})
return {frame15,after,shiftSash20,syncFittings20,sportHint20(){
 if(chin24)return 'E / 空格 引体向上　·　拖动转动视角　·　Esc 松手'
 if(glide20)return 'J 蓄力投掷　·　R 回到起点　·　Esc 收好飞机'
 if(rally212)return 'A / D 横移　·　J '+(rally212.disc?'蓄力投掷':'挥拍或接球')+'　·　E 暂停　·　Esc 结束'
 if(!sports.kind)return ''
 const tip=sports.kind==='foot'?'J 射门':'J 投篮　·　K 换手'
 return 'E 球场　·　'+tip+'　·　R 召回或转向　·　Esc 结束'
},nextWarm20,lensStep20:()=>west20?west20.vfov*.01745/west20.height:0,prepareRoom20,waterPass20,avatar20:()=>A16.model,busy:()=>campus211.letter||locked||!veil.hidden||!markers19.hidden,key,leave,resting:()=>!!chin24||!!rally212||!!seat||!!A16.back||!!pool20.action||!!glide20||!!west20||!!sports.motion20?.shot||!!bell20.run||!!leafTrip20||!!faucet19||lift20.lock||!!washing20||!!chore20||!!chalkActor20||!!latched20||!!fitUse20||!!serving20.run||!!shopping20.run,view,tick(dt){
 stepBar24(dt)
 paperFlight20(dt)
 tickLeaf20(dt)
 tickShop20(dt)
 tickDining20(dt)
 tickBells20(dt)
 tickKoi20(dt)
 tickProject20(dt)

 motionStaff20(dt)

 tickBoard20(dt)
 updateChore20(dt)
 footprints20()

 fixtures19(dt)
 updateBath20(dt)
 driveLift20(dt)
 if(printRoom19.slide19){
  let q=printRoom19.slide19
  q.position.z=Math.max(3.626,q.position.z-dt*.361);sync13(q)
  if(q.position.z===3.626)printRoom19.slide19=null
 }
 dayTick(dt);sportTick(dt);advance15(dt);if(S.count17&&Z5.day17!==S.days){Z5.day17=S.days;update17()}
 sleepyTick20()
 if(!paused5()&&!fly5&&!seat&&(keys5.size||joyX5||joyY5)&&clock%18<dt&&S.energy>0)S.energy--
}}


})();
requestAnimationFrame(loop5)
