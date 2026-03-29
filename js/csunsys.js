class CSunSys {//demo from internet, rewrap in class by zyh
	constructor() {
		//this.starPos=[];//stars 
		
		this.x0 = 0;
		this.y0 = 0;
		this.z0 = 0; //初始化太阳坐标
		this.x1 = 0;
		this.y1 = 0;
		this.z1 = 0; //初始化地球坐标
		this.x2 = 0;
		this.y2 = 0;
		this.z2 = 0; //初始化月球坐标
		this.xsx=0;//水星
		this.ysx=0;
		this.zsx=0;
		this.xjx=0;//金星
		this.yjx=0;
		this.zjx=0;
		this.xhx=0;//火星
		this.yhx=0;
		this.zhx=0;
		this.xmx=0;//木星
		this.ymx=0;
		this.zmx=0;
		
		this.revolutionAngle = 20; // 公转角度
		this.rotationAngle = 0; // 自转角度
		this.revolutionRadius = 300; //公转半径
		this.selfRotatePeriod={sun:25,mercury:7,venus:243,earth:1,mars:1,jupiter:0.4,saturn:0.42,uranus:0.7,neptune:0.65}
		this.revolutePeriod={sun:0,mercury:88,venus:224,earth:365,mars:1.9*365,jupiter:11.8*365,saturn:29.5*365,uranus:84*365,neptune:165*365}
		this.starsRadius={sun:109,mercury:0.4,venus:1,earth:1,mars:0.5,jupiter:11,saturn:9.5,uranus:4,neptune:3.88}
		this.orbitRadius={sun:0,mercury:0.38,venus:0.72,earth:1,mars:1.52,jupiter:5.2,saturn:9.54,uranus:19.2,neptune:30}
		// this.sun;
		// this.earth
		// this.moon; //加载贴图
		this.stars = []; // 繁星
		this.camX;
		this.camY;
		this.camZ = 700; // 视口照相机位置
		this.starinSky();
	}
	starinSky(){
		//创造繁星
		for (let i = 0; i < 300; i++) {
		  this.stars.push({
		    x: 0,
		    y: 0,
		    offset: Math.random() * 360,
		    orbit: (Math.random() + 0.01) * max(width, height),
		    radius: Math.random() * 2,
		    vx: Math.floor(Math.random() * 10) - 5,
		    vy: Math.floor(Math.random() * 10) - 5,
		  });
		}
	}
	loopSunSysRender(){
		background(0);
		//ambientLight(150)
		this.setLight();
		this.drawSun();
		this.drawMercury();
		this.drawVenus();
		this.drawEarth();
		this.drawMars();
		this.drawMoon();
		this.drawJupiter();
		//this.drawStars();
		// 照相机位置
		this.camX = 100 //(mouseX - width / 2) / 10;
		this.camY = 100 //(mouseY - height / 2) / 10;
		camera(this.camX, this.camY-1000 , this.camZ+1000, 0, 0, 0, 0, 1, 0);
		noStroke();
		this.rotationAngle += 0.01;
	}
	drawSun() {
	  push();
	  translate(this.x0, this.x0, this.z0);
	  //fill(0, 255, 255);
	  texture(sun);
	  pointLight(255, 255, 255, 0, 0, 100000);
	  //ambientLight(300)
	  
	  rotateY(this.rotationAngle / 5);
	  sphere(200,50,50);
	  pop();
	  // 地球轨道
	  push();
	  translate(this.x0, this.x0, this.z0);
	  rotateX((PI / 180) * 90);
	  //fill(240);
	  torus(800, 0.2, 100);  //earth 轨道
	  torus(300, 0.2, 100);  
	  torus(500, 0.2, 100);  
	  torus(1200, 0.2, 100);
	  torus(1500, 0.2, 100);
	  pop();
	}
	drawMercury() {//水星
	  this.xsx = this.x0 + 300 * cos(this.revolutionAngle*365/87);
	  this.zsx = this.z0 + 300 * sin(this.revolutionAngle*365/87);
	  push();
	  translate(this.xsx, this.ysx, this.zsx);
	  rotateY(this.rotationAngle);
	  texture(mercury);
	  sphere(20);
	  pop();
	  
	}
	drawVenus() {//水星
	  this.xjx = this.x0 + 500 * cos(this.revolutionAngle*365/224);
	  this.zjx = this.z0 + 500 * sin(this.revolutionAngle*365/224);
	  push();
	  translate(this.xjx, this.yjx, this.zjx);
	  rotateY(this.rotationAngle);
	  texture(venus);
	  sphere(40);
	  pop();
	  
	}
	drawEarth() {
	  this.x1 = this.x0 + 800 * cos(this.revolutionAngle);
	  this.z1 = this.z0 + 800 * sin(this.revolutionAngle);
	  push();
	  translate(this.x1, this.y1, this.z1);
	  rotateY(this.rotationAngle);
	  texture(earth);
	  sphere(40);
	  pop();
	  // 月球轨道
	  push();
	  translate(this.x1, this.y1, this.z1);
	  rotateX((PI / 180) * 90);
	  //fill(240);
	  torus(60, 0.7, 240);
	  pop();
	  this.revolutionAngle += 0.002;
	}
	drawMoon() {
	  this.x2 = this.x1 + 60 * cos(this.revolutionAngle * 5);
	  this.z2 = this.z1 + 60 * sin(this.revolutionAngle * 5);
	  push();
	  translate(this.x2, this.y2, this.z2);
	  rotateY(-this.rotationAngle);
	  texture(moon);
	  sphere(10);
	  pop();
	}
	drawJupiter() {//木星
	  this.xmx = this.x0 + 1500 * cos(this.revolutionAngle/2);
	  this.zmx = this.z0 + 1500 * sin(this.revolutionAngle/2);
	  push();
	  translate(this.xmx, this.ymx, this.zmx);
	  rotateY(this.rotationAngle);
	  texture(jupiter);
	  sphere(40*2);
	  pop();
	  
	}
	drawMars() {//火星
	  this.xhx = this.x0 + 1200 * cos(this.revolutionAngle*365/686);
	  this.zhx = this.z0 + 1200 * sin(this.revolutionAngle*365/686);
	  push();
	  translate(this.xhx, this.yhx, this.zhx);
	  rotateY(this.rotationAngle);
	  texture(mars);
	  sphere(40);
	  pop();
	  
	}
	drawStars() {
	  colorMode(RGB, 255, 255, 255, 1);
	  for (let i = 0; i < this.stars.length; i++) {
	    let s = this.stars[i];
	    push();
	    translate(s.x - width / 2, s.y - height / 3, -1000);
	    sphere(5);
	    pop();
	  }
	  this.update();
	}
	update() {
	  let originX = width / 2;
	  let originY = height / 2;
	  for (let i = 0; i < this.stars.length; i++) {
	    let s = this.stars[i];
	    let rad = (frameCount * (1 / (s.orbit * 2 + s.offset)) + s.offset) % TAU;
	    s.x = originX + cos(rad) * (s.orbit * 2);
	    s.y = originY + sin(rad) * s.orbit;
	  }
	}
	setLight() {
	  pointLight(255,255,255,0,0,0,5000);
	  
	  //let dirX = -(mouseX - width / 2);
	  //let dirY = -(mouseY - height / 2);
	  ambientLight(50);
	  //directionalLight(255, 255, 255, dirX, dirY, -250);
	}
	// loadImg() {
	// 	var img=createImg('assets/sun.png', 'sun',successload);
	// 	img.parent(divWork);
	// 	img.position(100, 100)
	// 	img.id("img");
	// 	img.hide();
	// 	function successload(){
	// 		var p5obj=select("#img")
	// 		var width=p5obj.elt.width;
	// 		var height=p5obj.elt.height;
	// 		//alert(width+","+height)
	// 		var clr=g_cvs.getPixel(100,100)
	// 		var clr=g_cvs.getPixel(105,105)
	// 	}
	// }
	// soundPlay(){
	//   if (sound.isPlaying()) {
	//     sound.pause();
	//   } else {
	//     sound.play();
	//   }
	// }
}
