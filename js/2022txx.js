/**
 * Created by youhua zhang  on 2022/4/25
 * 此程序仅供大家学习之用，不宜用作其他目的，不要发布至互联网
 * 每个函数、算法都是根据自己的理解编写，不保证完全正确，有错误的地方请予反馈
 * 有些函数和变量来自dom.min.js（第三方js包），如windowWidth,mousePressed,mouseMoved,createCanvas等等
 */


var LeftW = 150,
	TitleH = 100;
var workW = 1200,
	workH = 800;
var FooterH = 35;
var defaultcvs, divWork, oX, oY, nX, nY;
var divAxisX, divAxisY;
var divLeft, divTitle, divFootHint;
var divpanel1,divpanelmatrix;
var Matrix2D=[],lastMatrix2D=[[1,0,0],[0,1,0],[0,0,1]]

var div3DWork;

var gptIframe;

var zyurl = "./images/";
var pt = [];
var rectpt = []; //格式[[x,y],[x,y],[x,y]....]所有数据均采用此统一格式

var startx = 0,
	starty = 0; //记录mousePress位置
var drawptflag = 0;

var curve = {
	expr: "",
	xmin: 0,
	xmax: 0
} //用于保存曲线

//color model
var sliderR, sliderG, sliderB;
var imgflower, imgbird;

//几何变换
var multigeoinit=0
var ptn_1=[]
var xf,yf;
var deg=0,theta=0;;
const { cos,sin,transpose, multiply} = math

//代码显示
var textAreacode=null;
var showcodeflag=0;

var g_sunsys=null,g_curEvtObj=null;
var sun,earth,moon,mercury,venus,mars,jupiter,sound;

function preload() {
	imgflower = loadImage("./images/flower.jpg");
	imgbird = loadImage("./images/bird.jpg");
	sun = loadImage("./images/sun.png");
	earth = loadImage("./images/earth.png");
	moon = loadImage("./images/moon.png");
	mercury=loadImage("./images/mercury.png");
	venus=loadImage("./images/venus.png");
	mars=loadImage("./images/mars.png");
	jupiter=loadImage("./images/jupiter.png");
}

function main() {
	noLoop();
	dispUI();
}

function dispUI() {
	var deltaH = 40,
		h0 = 20;
	divBack = createCommonDiv(null, "divBack", windowWidth, windowHeight, 0, 0, "url(" + zyurl + "marble.jpg)");
	divTitle = createCommonDiv(divBack, "divTitle", windowWidth, TitleH, 0, 0, "url(" + zyurl + "timg.gif)");
	//divTitle = createCommonDiv(divBack, "divTitle", windowWidth, TitleH, 0, 0, "url(" + zyurl + "raise.gif)");
	//titlestyl="height: 100px; width:100%; background:url('drop.gif') no-repeat center; background-size: cover;"
	//divTitle=createDivWithStyle(divBack, "divTitle", titlestyl, displayWidth, TitleH, 0, 0)
    
	
	
	divLabel = createCommonDiv(divTitle, "divLabel", windowWidth, 100, 0, 0, "#0000a000");
	var styl = {
		font: "微软雅黑",
		fontsize: "44px",
		fontcolor: "#f0f000",
		fontbold: "700"
	};
	var styl1 = {
		font: "微软雅黑",
		fontsize: "16px",
		fontcolor: "#f0f00000",
		fontbold: "700"
	};
	lblTitle = createLabel(divLabel, "lblTitle", styl, 380, -25, "有趣的计算机图形学实验（计算机图形学配套实验线上演示）");
	lblTitle.mousePressed(lblfunc)
    //debugger
	divFooter = createCommonDiv(divBack, "divFooter", windowWidth, FooterH, 0, windowHeight - FooterH, "#2000a000");
	divFooter.mouseOver(divfootermouseover)
	divFooter.mouseOut(divfootermouseout)
	startpos=(divFooter.width-20*16)/2
	lblFooter = createLabel(divFooter, "lblTitle", styl1, startpos, -8, "软件编写：安徽农业大学张友华@安徽省北斗精准农业信息工程实验室");
	lblFooter.mousePressed(openAieLab)
	//
	var btnlen = 140,leftpos=5;
	divLeft = createCommonDiv(divBack, "divLeft", LeftW, divBack.height - divTitle.height, 0, TitleH, "#393D49");
	var styl0 = {
		fontsize: "15px",
		bkcolor: "#ddd020",
	};
	var styl1 = {
		fontsize: "15px",
		bkcolor: "#f0fff0",
	};
	var btn0 = createBtn(divLeft, "btn0", styl0, btnlen, 30, leftpos, h0, "新画布");
	btn0.mousePressed(prepareCanvas);

	var btn1 = createBtn(divLeft, "btn1", styl0, btnlen, 30, leftpos, h0 + 40, "数据准备");
	btn1.mousePressed(dataprepareproc);

	h1 = h0 + 20
	var btn2 = createBtn(divLeft, "btn2", styl1, btnlen, 30, leftpos, h1 + 80, "Chp2:扫描转换");
	btn2.mousePressed(Rasterizeproc);


	var btn3 = createBtn(divLeft, "btn3", styl1, btnlen, 30, leftpos, btn2.y + btn2.height + 10, "Chp2:多边形处理");
	btn3.mousePressed(Polyproc);

	
	var btn4 = createBtn(divLeft, "btn4", styl1, btnlen, 30, leftpos, btn3.y + btn3.height + 10, "Chp3:2D造型技术");
	btn4.mousePressed(model2Dproc);

	var btn5 = createBtn(divLeft, "btn5", styl1, btnlen, 30, leftpos, btn4.y + btn4.height + 10, "Chp4:颜色与光照");
	btn5.mousePressed(colorModelproc);

	var btn6 = createBtn(divLeft, "btn6", styl1, btnlen, 30, leftpos, btn5.y + btn5.height + 10, "附录:几何变换");
	btn6.mousePressed(geotransproc);

	var btn7 = createBtn(divLeft, "btn7", styl1, btnlen, 30, leftpos, btn6.y + btn6.height + 10, "Chp5:WebGL");
	btn7.mousePressed(model3Dproc);
	
	var styl2 = {font: "微软雅黑",fontsize: "14px",fontcolor: "#f0f0f0",fontbold: "700"};
	createLabel(divLeft, "lblspan", styl2, leftpos, btn7.y + btn7.height + 10, "有趣实例:")
	
	var btn8 = createBtn(divLeft, "btn8", styl1, btnlen, 30, leftpos, btn7.y + btn7.height + 50, "图形递归生成");
	btn8.mousePressed(btn8proc);
	
	var btn9 = createBtn(divLeft, "btn9", styl1, btnlen, 30, leftpos, btn8.y + btn8.height + 50, "三维太阳系");
	btn9.mousePressed(btn9proc);
	
	// var btn8 = createBtn(divLeft, "btn8", styl1, btnlen, 30, 10, btn7.y + btn7.height + 50, "GPT test");
	// btn8.mousePressed(chatgpt);
	
	getStarted()
	//dispCounter()
	
}
function btn9proc(){
	g_curEvtObj=this.elt.innerText
	initScene()
	g_sunsys=new CSunSys();
	//g_sunsys.soundPlay()
	loop();
}

function mouseWheel(event) {
  if (event.deltaY > 0) {
    g_sunsys.camZ += 100; 
  } else {
    g_sunsys.camZ -= 100;
  }
}

function btn8proc(){
	if (divWork == null){
		alert("需要先生成画布")
		//if(showcodeflag) showCode(sansehtml)
		return;
	} 
	var gengraph = new CGenGraph();
	gengraph.recursiveTree(600, 685, 80, -Math.PI / 2, 12, 12);
	// var btncss = "font-size:14px;background-color:#ddd020;font-family:微软雅黑"
	// this.style(btncss)
}
// function chatgpt(){
// 	if (gptIframe) {
// 	    gptIframe.remove();
// 	    gptIframe = null;
// 	    return;
// 	}
// 	gptIframe = createElement("iframe");
// 	gptIframe.attribute("src", 'https://qingtu.cn/writer');
// 	gptIframe.size(divWork.width, divWork.height);
	
// 	gptIframe.parent(divWork);
// 	gptIframe.position(0, 0);
// }
function lblfunc(){
	//ripple()
}
// function ripple(){
// 	var $el = $('body');
// 	$el.ripples({
// 		        resolution: 512,
// 		        dropRadius: 20, //px
// 		        perturbance: 0.04,
// 		    });
// }

function openAieLab(){
	window.open("http://www.aielab.net","_blank")
}
function divfootermouseover() {
	divFooter.style('background-color', '#0000ffb0');
	lblFooter.style('color', "#f0f000ff")
	lblcounter.style('color', "#f0f0f0ff")
	// divFooter.show()
}

function divfootermouseout() {
	// divFooter.hide()
	divFooter.style('background-color', '#2000ff00');
	lblFooter.style('color', "#f0f00000")
	lblcounter.style('color', "#f0f00000")
}

function dispCounter(){
	var styl1 = {
		font: "微软雅黑",
		fontsize: "11px",
		fontcolor: "#f0f0f000"   //"#f0f00000",
	};
	let url = 'http://txxapi.aielab.net/index/getcounter';
	let postData ={};
	httpPost(url,'JSON',postData, function(result) {  
	    lblcounter = createLabel(divFooter, "lblcounter", styl1, windowWidth-120, 0, "访问统计量："+result);  
	});
}

function getStarted() {

	prepare3DCanvas();
	var scene = new THREE.Scene();
	var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000);
	camera.position.set(0, 0, 300);
	camera.lookAt(scene.position);
	var renderer = new THREE.WebGLRenderer();
	renderer.setSize(div3DWork.width, div3DWork.height);
	renderer.setClearColor(0x000000, 1);
	div3DWork.elt.appendChild(renderer.domElement);

	var materials = [];
	var imgs = ["txxleaf.jpg", "txxcm.jpg", "txxleaf90.jpg", "txxleaf90.jpg", "txxfm.jpg", "txxbm.jpg"]
	//var imgs = ["右.png", "左.png", "上.png", "下.png", "前.png", "后.png"]
	for (var i = 0; i < 6; i++) {
		materials.push(new THREE.MeshBasicMaterial({
			map: THREE.ImageUtils.loadTexture('./images/' + imgs[i])
		}));
	}
	mesh = new THREE.Mesh(new THREE.BoxGeometry(100, 220, 8), new THREE.MeshFaceMaterial(materials));
	//mesh = new THREE.Mesh(new THREE.BoxGeometry(80, 140, 60), new THREE.MeshFaceMaterial(materials));


	scene.add(mesh);
	// var point = new THREE.PointLight(0xff0000);
	// point.position.set(0, 0, 100);
	// scene.add(point);
	function render() {
		renderer.render(scene, camera);
		requestAnimationFrame(render);
	}
	render();
	var controls = new THREE.OrbitControls(camera, renderer.domElement);
	preface();
	
}

function showCode(code){
	if(textAreacode!=null){
		textAreacode.remove()
		textAreacode=null
	}
	textAreacode = createElement("textArea","");
	textAreacode.parent(div3DWork)
	textAreacode.size(div3DWork.width, div3DWork.height)
	textAreacode.position(0,0)
	textAreacode.style('font-family', '微软雅黑');
	textAreacode.style('font-size', '16px');
	textAreacode.style('color', '#0000ff');
	textAreacode.html(code)
}

function preface(){
	divzhici = createCommonDiv(div3DWork, "divzhici", 350, div3DWork.height, 0, 0, "#00808080");
	divzhici.style('font-family', '微软雅黑');
	divzhici.style('font-size', '16px');
	divzhici.style('color', '#ffffff');
	html=`<h1 align="center">前言</h1>`
	html=html+`<p>&nbsp&nbsp&nbsp&nbsp本实验来自于清华大学出版社孙家广 胡事民编著的《计算机图形学基础教程》(第2版)</p>`
	html=html+`<p>&nbsp&nbsp&nbsp&nbsp4年前，国栋主任让我承担计科专业本科生选修课《计算机图形学》及其实验，那时我已经教了10年的物流工程类课程，满脑子都是供应链、物流信息之类的概念，因此颇感压力。首先是教材选择，清华大学出版社出版的孙家广院士、胡事民教授的《计算机图形学基础教程》(第2版)，在高校广泛采用，比较适合32学时的教学。`
	html=html+`其次是教材配套的实验，课本采用的是C语言，环境的搭建和使用门槛相对比较麻烦，我最后一次使用MFC已有10年了，基本上不太喜欢C这类的语言了。ES5以后，我相信今后的计算环境的主流是浏览器，因此我给学生建议用JS来做其中的实验，毕竟Web对信息传播具有天然的优势，JS语法类似于C，只是其中与DOM纠缠在一起，有些不适。</p>`
	html=html+`<p>&nbsp&nbsp&nbsp&nbspJohn Resig的ProcessingJS的发布，给我的启示是JavaScript可以同C等语言一样的方式编写Application。于是4年前逐步尝试用JS给学生示范其中的讲课内容的实验部分，以引起他们的兴趣。</p>`
	html=html+`<p>&nbsp&nbsp&nbsp&nbsp2021年开始，我把JS写的一些实验集中起来，租了一个云服务器，发布出来供学生们参考。基本上是即兴所为，因此问题颇多，仅供参考而已。</p>`
	html=html+`<a href='http://jsxx.ahau.edu.cn/ch/jsxx_show.html?zgh=1995051'><img src="./images/zyhqrcode.png" width="100" heigth="100" align="left"></a>`
	divzhici.html(html)
	
	divsoft = createCommonDiv(div3DWork, "divzhici", 350, div3DWork.height, div3DWork.width-350, 0, "#00808080");
	divsoft.style('font-family', '微软雅黑');
	divsoft.style('font-size', '16px');
	divsoft.style('color', '#ffffff');
	html=`<h1 align="center">使用说明</h1>`
	html=html+`<p>&nbsp&nbsp&nbsp&nbsp“新画布”生成新的场景，之前的数据全部清零，相当于系统Reset，所有的操作必须先有画布;“数据准备”是在场景中使用鼠标点击获得实验数据，主要包括点数据集和矩形区域，以备后面画线和裁剪的数据需要，因此必须事先准备。</p>`
	html=html+`<p>&nbsp&nbsp&nbsp&nbsp当系统出现问题，建议重新刷新浏览器。</p>`
	html=html+`<p>&nbsp&nbsp&nbsp&nbsp本系统建议在1920x1080分辨率下使用（没有考虑自适应问题，只是我的电脑分辨率碰巧是这个^-^），使用现代浏览器。</p>`
	html=html+`<p>&nbsp&nbsp&nbsp&nbsp感谢p5js、threejs、echartsjs、mathjs等多个开源系统的支持。</p>`
	divsoft.html(html)
}

function Rasterizeproc() {
	if (divpanel1 == null) {
		var styl1 = {
			fontsize: "12px",
			bkcolor: "#50f7f0"
		};
		divpanel1 = createCommonDiv(divLeft, "divpanel1", divLeft.width - 35, 230, divLeft.width, this.y, "#0000ffa0");
		pnlbtn0 = createBtn(divpanel1, "pnlbtn0", styl1, 110, 30, 3, 5, "DDA画线");
		pnlbtn0.mousePressed(ddaproc);
		pnlbtn1 = createBtn(divpanel1, "pnlbtn1", styl1, 110, 30, 3, 5 + 30, "Bresenham画线");
		pnlbtn1.mousePressed(Bresenhamproc);
		pnlbtn2 = createBtn(divpanel1, "pnlbtn2", styl1, 110, 30, 3, 5 + 60, "中点画线");
		pnlbtn2.mousePressed(midproc);
		pnlbtn3 = createBtn(divpanel1, "pnlbtn3", styl1, 110, 30, 3, 5 + 90, "中点法画圆");
		pnlbtn3.mousePressed(MidCircleproc);

		pnlbtn6 = createBtn(divpanel1, "pnlbtn6", styl1, 110, 30, 3, divpanel1.height - 35, "退出");
		pnlbtn6.mousePressed(panelexitproc);
	}
}

function geotransproc() {
	if (divpanel1 == null) {
		var styl1 = {
			fontsize: "12px",
			bkcolor: "#50f7f0"
		};
		divpanel1 = createCommonDiv(divLeft, "divpanel1", divLeft.width - 35, 230, divLeft.width, this.y, "#0000ffa0");
		pnlbtn0 = createBtn(divpanel1, "pnlbtn0", styl1, 110, 30, 3, 5, "窗口2视图");
		pnlbtn0.mousePressed(win2viewProc);
		pnlbtn1 = createBtn(divpanel1, "pnlbtn1", styl1, 110, 30, 3, 5 + 30, "2D基本几何变换");
		pnlbtn1.mousePressed(geotransProc);
		pnlbtn2 = createBtn(divpanel1, "pnlbtn2", styl1, 110, 30, 3, 5 + 60, "2D复合几何变换");
		pnlbtn2.mousePressed(geomultitransProc);
		// pnlbtn3 = createBtn(divpanel1, "pnlbtn3", styl1, 110, 30, 3, 5 + 90, "RGB亮度对照");
		// pnlbtn3.mousePressed(BrightnessProc);
		// pnlbtn4 = createBtn(divpanel1, "pnlbtn4", styl1, 110, 30, 3, 5 + 120, "3D颜色立方体");
		// pnlbtn4.mousePressed(RGB3DCubeProc);
		// pnlbtn5 = createBtn(divpanel1, "pnlbtn5", styl1, 110, 30, 3, 5 + 150, "光照模型");
		// pnlbtn5.mousePressed(LightProc);


		pnlbtn6 = createBtn(divpanel1, "pnlbtn6", styl1, 110, 30, 3, divpanel1.height - 35, "退出");
		pnlbtn6.mousePressed(panelexitproc);
	}
}

//复合几何变换
function geomultitransProc(){
	if(pt.length<2){
		alert("在画布上先生成2个以上数据点，其中前n-1个点构建几何体,让其绕着最后1个点旋转，每次点击该按钮旋转10°")
		if(showcodeflag) showCode(geomultihtml)
		return
	}
	ptnew=[]
	if(multigeoinit==0){
		for(i=0;i<pt.length-1;i++){
			ptn_1.push(pt[i])
		}
		xf=pt[pt.length-1][0]
		yf=pt[pt.length-1][1]
		
		multigeoinit=1
		drawPoly(ptn_1, "#ff0000", 3);
		xoySetPixel(xf,yf,"#00ff00",5)
	}
	T=[[1,0,xf],[0,1,yf],[0,0,1]]
	R=[[cos(theta),-sin(theta),0],[sin(theta),cos(theta),0],[0,0,1]]
	TN=[[1,0,-xf],[0,1,-yf],[0,0,1]] 
	TR=multiply(T,R)
	TM=multiply(TR,TN)
	for(i=0;i<ptn_1.length;i++){
		X=[ptn_1[i][0], ptn_1[i][1], 1]
		TX = math.transpose(X)
		X1 = math.multiply(TM, TX)
		ptnew.push([X1[0], X1[1]])
	}
	drawPoly(ptnew, "#ff0000", 3);
	ptnew.length=0;
	deg=deg+10
	theta=deg*3.1415/180;
}

function geotransProc() {
	
	ptcnt = pt.length;
	if (ptcnt < 1){
		alert("先准备1个以上数据点和3X3变换矩阵数据")
		if(showcodeflag) showCode(geotranshtml)
		return;
	} 
	pt1 = []
	//thita = 60
	//cos = Math.cos(thita * 3.1415 / 180)
	//sin = Math.sin(thita * 3.1415 / 180)
	TM = Matrix2D
	for (i = 0; i < ptcnt; i++) {
		X = [pt[i][0], pt[i][1], 1]
		TX = math.transpose(X)
		X1 = math.multiply(TM, TX)
		//xoySetPixel(X1[0],X1[1],"#00ff00",5)
		pt1.push([X1[0], X1[1]])
	}
	if(ptcnt==1){
		xoySetPixel(pt[0][0],pt[0][1], "#ffff00", 5)
		xoySetPixel(pt1[0][0],pt1[0][1], "#00ff00", 5)
	}else{
		drawPoly(pt, "#ffff00", 5);
		drawPoly(pt1, "#00ff00", 5);
	}


}

function win2viewProc() {
	if (rectpt.length != 2) {
		alert("需要先用‘生成裁剪矩形点’生成视图区矩形")
		if(showcodeflag) showCode(win2viewhtml)
		return
	}
	wxl = (oX - imgbird.width) / 2;
	wyt = (oY - imgbird.height) / 2;
	ww = imgbird.width;
	wh = imgbird.height;
	//alert(xl+","+yt)
	showImage(imgbird, wxl, wyt);

	//xoy wxl,wyt
	wxl = wxl - oX;
	wyt = oY - wyt;
	//xoySetPixel(wxl,wyt,"#ff0000",5)

	
	vxl = rectpt[0][0] < rectpt[1][0] ? rectpt[0][0] : rectpt[1][0];
	vyt = rectpt[0][1] > rectpt[1][1] ? rectpt[0][1] : rectpt[1][1];

	vw = Math.abs(rectpt[1][0] - rectpt[0][0]) + 1;
	vh = Math.abs(rectpt[0][1] - rectpt[1][1]) + 1;

	a = vw / ww;
	b = vxl - a * wxl;
	c = vh / wh;
	d = vyt - c * wyt;
	for (i = 0; i < vw; i++) {
		for (j = 0; j < vh; j++) {
			xv = vxl + i;
			yv = vyt - j;
			xw = (xv - b) / a;
			yw = (yv - d) / c;
			clr = xoyGetPixel(int(xw), int(yw))
			xoySetPixel(xv, yv, clr, 1)
		}
	}

}

function prepareCanvas() {
	noLoop();
	var bkcolor = "#000000";
	var posx, posy;
	if (div3DWork) {
		div3DWork.remove();
	}
	if (divWork) {
		divWork.remove();
	}
	posx = (windowWidth - LeftW - workW) / 2;
	posy = (windowHeight - TitleH - workH) / 2;
	divWork = createCommonDiv(divBack, "divWork", workW, workH, LeftW + posx, TitleH + posy, "#00000000"); //居中
	divWork.mouseMoved(mousemoveproc);


	oX = int(divWork.width / 2);
	oY = int(divWork.height / 2);

	divHint = createCommonDiv(divWork, "divHint", 80, 20, divWork.width - 80, 0, "#ff00f000");
	divHint.style('color', "#ffffff");
	divHint.style('font-size', '16px');

	divRgbHint = createCommonDiv(divWork, "divRgbHint", 400, 20, 0, 0, "#ff00f000");
	divRgbHint.style('color', "#ffffff");
	divRgbHint.style('font-size', '16px');

	divFootHint = createCommonDiv(divWork, "divFootHint", divWork.width, 20, 0, divWork.height - 20, "#ff00f000");
	divFootHint.style('color', "#ffffff");
	divFootHint.style('font-size', '12px');

	noCanvas();
	defaultcvs = createCanvas(workW, workH);
	background(bkcolor);
	defaultcvs.parent(divWork);
	drawAxis(divWork, oX, oY, "#00ffff80");
	initdata();

}
function initdata(){
	pt.length = 0; //初始化pt[]
	rectpt.length = 0;
	ptn_1.length=0;
	
    theta=0;
	deg=0;
	multigeoinit=0
}

function colorModelproc() {
	if (divpanel1 == null) {
		var styl1 = {
			fontsize: "12px",
			bkcolor: "#50f7f0"
		};
		divpanel1 = createCommonDiv(divLeft, "divpanel1", divLeft.width - 35, 230, divLeft.width, this.y, "#0000ffa0");
		pnlbtn0 = createBtn(divpanel1, "pnlbtn0", styl1, 110, 30, 3, 5, "三色学说");
		pnlbtn0.mousePressed(sanseProc);
		pnlbtn1 = createBtn(divpanel1, "pnlbtn1", styl1, 110, 30, 3, 5 + 30, "HSL模型");
		pnlbtn1.mousePressed(hslModelProc);
		pnlbtn2 = createBtn(divpanel1, "pnlbtn2", styl1, 110, 30, 3, 5 + 60, "RGB模型");
		pnlbtn2.mousePressed(RGBModelProc);
		pnlbtn3 = createBtn(divpanel1, "pnlbtn3", styl1, 110, 30, 3, 5 + 90, "RGB亮度对照");
		pnlbtn3.mousePressed(BrightnessProc);
		pnlbtn4 = createBtn(divpanel1, "pnlbtn4", styl1, 110, 30, 3, 5 + 120, "3D颜色立方体");
		pnlbtn4.mousePressed(RGB3DCubeProc);
		pnlbtn5 = createBtn(divpanel1, "pnlbtn5", styl1, 110, 30, 3, 5 + 150, "光照模型");
		pnlbtn5.mousePressed(LightProc);


		pnlbtn6 = createBtn(divpanel1, "pnlbtn6", styl1, 110, 30, 3, divpanel1.height - 35, "退出");
		pnlbtn6.mousePressed(panelexitproc);
	}
}

function LightProc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(lighthtml)
		return;
	} 
	prepare3DCanvas();
	var scene = new THREE.Scene();
	var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000);
	camera.position.set(200, 400, 500);
	camera.lookAt(scene.position);
	var renderer = new THREE.WebGLRenderer();
	renderer.setSize(div3DWork.width, div3DWork.height);
	renderer.setClearColor(0x000000, 1);
	div3DWork.elt.appendChild(renderer.domElement);

	var matFloor = new THREE.MeshPhongMaterial();
	var matBox = new THREE.MeshPhongMaterial({
		color: 0xaa0000
	});

	var geoFloor = new THREE.BoxGeometry(200, 1, 200);
	var geoBox = new THREE.BoxGeometry(3, 3, 3);

	var mshFloor = new THREE.Mesh(geoFloor, matFloor);
	var mshBox = new THREE.Mesh(geoBox, matBox);

	var ambient = new THREE.AmbientLight(0x808080);

	var spotLight1 = createSpotlight(0xFFfF00);
	// var spotLight2 = createSpotlight( 0x00FF7F );
	// var spotLight3 = createSpotlight( 0x7F00FF );
	var DirectLight1 = new THREE.DirectionalLight(0x0000ff, 2); //添加了一个绿色的平行光

	var lightHelper1, lightHelper2, lightHelper3;

	function init() {

		renderer.shadowMap.enabled = true;
		renderer.shadowMap.type = THREE.PCFSoftShadowMap;

		renderer.gammaInput = true;
		renderer.gammaOutput = true;

		camera.position.set(46, 22, -21);

		spotLight1.position.set(5, 20, 5);
		// spotLight2.position.set( 0, 40, 35 );
		// spotLight3.position.set( - 15, 40, 45 );
		DirectLight1.position.set(15, 20, -10);

		lightHelper1 = new THREE.SpotLightHelper(spotLight1);
		lightHelper2 = new THREE.DirectionalLightHelper(DirectLight1, 2, 0x00ff00);
		// lightHelper3 = new THREE.SpotLightHelper( spotLight3 );

		matFloor.color.set(0x404040);

		mshFloor.receiveShadow = true;
		mshFloor.position.set(0, -0.05, 0);

		mshBox.castShadow = true;
		mshBox.receiveShadow = true;
		mshBox.position.set(0, 5, 0);

		scene.add(mshFloor);
		scene.add(mshBox);
		scene.add(ambient);
		// scene.add( spotLight1, spotLight2, spotLight3 );
		// scene.add( lightHelper1, lightHelper2, lightHelper3 );
		scene.add(spotLight1);
		scene.add(lightHelper1);

		scene.add(DirectLight1);
		scene.add(lightHelper2);
	}

	function createSpotlight(color) {

		var newObj = new THREE.SpotLight(color, 2);

		newObj.castShadow = true;
		newObj.angle = 0.3;
		newObj.penumbra = 0.2;
		newObj.decay = 2;
		newObj.distance = 50;

		newObj.shadow.mapSize.width = 1024;
		newObj.shadow.mapSize.height = 1024;

		return newObj;

	}


	function render() {


		renderer.render(scene, camera);

		requestAnimationFrame(render);

	}

	init();
	render();
	var controls = new THREE.OrbitControls(camera, renderer.domElement);

}

function BrightnessProc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(rgbbrighthtml)
		return;
	} 
	drawSingleColorBlock(-500, 350, 100, 300, 255, 0, 0)
	drawSingleColorBlock(-500 + 120, 350, 100, 300, 0, 255, 0)
	drawSingleColorBlock(-500 + 2 * 120, 350, 100, 300, 0, 0, 255)
}

function RGB3DCubeProc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(rgbcubehtml)
		return;
	} 
	prepare3DCanvas();
	var scene = new THREE.Scene();
	var camera = new THREE.PerspectiveCamera(45, width / height, 5, 3500);
	camera.position.set(0, 0, 2750);
	camera.lookAt(scene.position);
	var renderer = new THREE.WebGLRenderer();
	renderer.setSize(div3DWork.width, div3DWork.height);
	renderer.setClearColor(0x000000, 1);
	div3DWork.elt.appendChild(renderer.domElement);

	const particles = 1000000;

	const geometry = new THREE.BufferGeometry();

	const positions = [];
	const colors = [];

	const color = new THREE.Color();

	const n = 1000,
		n2 = n / 2; // particles spread in the cube

	for (let i = 0; i < particles; i++) {

		// positions

		const x = Math.random() * n - n2;
		const y = Math.random() * n - n2;
		const z = Math.random() * n - n2;

		positions.push(x, y, z);

		// colors

		const vx = (x / n) + 0.5;
		const vy = (y / n) + 0.5;
		const vz = (z / n) + 0.5;

		color.setRGB(vx, vy, vz);

		colors.push(color.r, color.g, color.b);

	}

	geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
	geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

	geometry.computeBoundingSphere();

	//

	const material = new THREE.PointsMaterial({
		size: 1,
		vertexColors: true
	});

	points = new THREE.Points(geometry, material);

	scene.add(points);

	function render() {
		renderer.render(scene, camera);


		requestAnimationFrame(render);
	}
	render();
	var controls = new THREE.OrbitControls(camera, renderer.domElement);
}

function RGBModelProc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(rgbhtml)
		return;
	} 
	drawRGBBlock(-400, -320, 256);

	//三原色
	initmergecir(400, 400);
	drawRedCircle(200, 300 - 60, 100);
	drawGreenCircle(200 - 52, 200 - 60, 100);
	drawBlueCircle(200 + 52, 200 - 60, 100);
	//image
	showImage(imgflower, oX, 0);
	showImage(imgbird, oX, oY);
	var styl1 = {
		fontsize: "16px",
		bkcolor: "#50f7f0"
	};
	rhbtn = createBtn(divWork, "rhbtn", styl1, 150, 40, oX + imgbird.width + 5, oY + 10, "图像融合");
	rhbtn.parent(divWork);
	//rhbtn.position(oX+imgbird.width+5, oY);
	rhbtn.mousePressed(mergeIt);
	graybtn = createBtn(divWork, "graybtn", styl1, 150, 40, oX + imgbird.width + 5, oY + 60, "灰度化");
	graybtn.parent(divWork);
	//graybtn.position(oX+imgbird.width+5, oY+40);
	graybtn.mousePressed(grayIt);

}

function initmergecir(w, h) {
	mergecir = createImage(w, h);
	mergecir.loadPixels();
	for (j = 0; j < h; j++) {
		for (i = 0; i < w; i++) {
			setImgColor(mergecir, i, j, 0, 0, 0, 255);
		}
	}
	mergecir.updatePixels();
	image(mergecir, 0, 0, mergecir.width, mergecir.height);
}

function drawRedCircle(x0, y0, r) {
	var w = 2 * r,
		clr;
	for (var j = 0; j < w; j++) {
		for (var i = 0; i < w; i++) {
			if (judgeInCircle(r, r, r, i, j)) {
				clr = getImgColor(mergecir, x0 - r + i, y0 - r + j);
				setImgColor(mergecir, x0 - r + i, y0 - r + j, 255 + clr[0], 0 + clr[1], 0 + clr[2], 255);
			}
		}
	}
	mergecir.updatePixels();
	image(mergecir, 100 + 0, 0, mergecir.width, mergecir.height);
}

function drawGreenCircle(x0, y0, r) {
	var w = 2 * r,
		clr;
	for (var j = 0; j < w; j++) {
		for (var i = 0; i < w; i++) {
			if (judgeInCircle(r, r, r, i, j)) {
				clr = getImgColor(mergecir, x0 - r + i, y0 - r + j);
				setImgColor(mergecir, x0 - r + i, y0 - r + j, 0 + clr[0], 255 + clr[1], 0 + clr[2], 255);
			}
		}
	}
	mergecir.updatePixels();
	image(mergecir, 100 + 0, 0, mergecir.width, mergecir.height);
}


function drawBlueCircle(x0, y0, r) {
	var w = 2 * r,
		clr;
	for (var j = 0; j < w; j++) {
		for (var i = 0; i < w; i++) {
			if (judgeInCircle(r, r, r, i, j)) {
				clr = getImgColor(mergecir, x0 - r + i, y0 - r + j);
				setImgColor(mergecir, x0 - r + i, y0 - r + j, 0 + clr[0], 0 + clr[1], 255 + clr[2], 255);
			}
		}
	}
	mergecir.updatePixels();
	image(mergecir, 100 + 0, 0, mergecir.width, mergecir.height);
}

function judgeInCircle(x0, y0, r, x, y) {
	if ((x0 - x) * (x0 - x) + (y0 - y) * (y0 - y) <= r * r) return true;
	return false;
}

function clearme() {
	//background(0);
	initmergecir(400, 400);
}
//image proc
function showImage(img, posx, posy) {
	image(img, posx, posy, img.width, img.height);
}

function getImgColor(img, x, y) {
	w = img.width;
	index = (x + y * w) * 4;
	red = img.pixels[index];
	green = img.pixels[index + 1];
	blue = img.pixels[index + 2];
	alpha = img.pixels[index + 3];
	return [red, green, blue, alpha];
}

var a = 0;
var rvsflag = 0;

function mergeIt() {
	var clr1, clr2, r, g, b;
	if (rvsflag == 0) {
		a = a + 0.05;
		if (a >= 1) rvsflag = 1;
	}
	if (rvsflag == 1) {
		a = a - 0.05;
		if (a <= 0) rvsflag = 0;
	}
	var img1 = imgflower;
	var img2 = imgbird;
	img1.loadPixels();
	img2.loadPixels();
	var w1 = img1.width;
	var h1 = img1.height;
	var w2 = img2.width;
	var h2 = img2.height;
	var img3 = createImage(w2, h1);
	img3.loadPixels();
	for (var i = 0; i < w2; i++) {
		for (var j = 0; j < h1; j++) {
			clr1 = getImgColor(img1, i, j);
			clr2 = getImgColor(img2, i, j);
			r = clr1[0] * a + clr2[0] * (1 - a);
			g = clr1[1] * a + clr2[1] * (1 - a);
			b = clr1[2] * a + clr2[2] * (1 - a);
			setImgColor(img3, i, j, r, g, b, 255);
		}
	}
	img3.updatePixels();
	image(img3, oX, oY, img3.width, img3.height);
}

function grayIt() {
	var img = imgbird;
	var clr, gray;
	img.loadPixels();
	w = img.width;
	h = img.height;
	var imggray = createImage(w, h);
	imggray.loadPixels();
	for (var i = 0; i < w; i++) {
		for (var j = 0; j < h; j++) {
			clr = getImgColor(img, i, j);
			gray = clr[0] * 0.3 + clr[1] * 0.6 + clr[2] * 0.1;
			setImgColor(imggray, i, j, gray, gray, gray, 255);
		}
	}
	imggray.updatePixels();
	image(imggray, oX, oY, imggray.width, imggray.height);
}

function setImgColor(img, x, y, red, green, blue, alpha) {
	w = img.width;
	index = (x + y * w) * 4;
	img.pixels[index] = red;
	img.pixels[index + 1] = green;
	img.pixels[index + 2] = blue;
	img.pixels[index + 3] = alpha;
}

function drawRGBBlock(xl, yt, w) {
	var r, g, b;
	var x, y;
	var color;
	for (var x = 0, r = 0; r < 256; r++, x++) {
		for (var y = 0, g = 0; g < 256; g++, y++) {
			color = rgb2color(r, g, 0);
			xoySetPixel(xl + x, yt + y, color);
		}
	}
}

function hslModelProc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(hslhtml)
		return;
	} 
	drawHslPlate(300, -200, 150); //xoy坐标系
}

function drawHslPlate(x0, y0, radius) {
	saturation = 100;
	luminance = 100;
	colorMode(HSB, 360, 100, 100, 1)
	for (var i = 0; i < 360; i++) {
		var degree = i;
		var radian = Math.PI * degree / 180;
		var x = radius * Math.cos(radian);
		var y = radius * Math.sin(radian);
		strokeWeight(3);
		stroke(degree, saturation, luminance);
		line(oX + x0, oY - y0, oX + x + x0, oY + y - y0);
	}
}

function sanseProc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(sansehtml)
		return;
	} 
	loop();
	colorMode(RGB, 255)
	sliderR = createSlider(0, 255, 0);
	sliderR.position(oX + 200, 10);
	sliderR.style('width', '200px');
	sliderR.parent(divWork);

	//sliderR.mousePressed(SliderRProc)

	sliderG = createSlider(0, 255, 0);
	sliderG.position(oX + 200, 30);
	sliderG.style('width', '200px');
	sliderG.parent(divWork);
	//sliderG.mousePressed(SliderGProc)

	sliderB = createSlider(0, 255, 0);
	sliderB.position(oX + 200, 50);
	sliderB.style('width', '200px');
	sliderB.parent(divWork);
	//sliderB.mousePressed(SliderBProc)
}
//P5内置函数，与loop()配合使用
function draw() {
	if (sliderR != null && sliderG != null && sliderB != null) {
		R = sliderR.value();
		G = sliderG.value();
		B = sliderB.value();
		drawSingleColorBlock(180, 300, 255, 255, R, G, B)
	}
	if(g_curEvtObj=='三维太阳系') g_sunsys.loopSunSysRender()
}

function drawSingleColorBlock(x0, y0, w, h, r, g, b) {
	fill(color(r, g, b));
	rect(oX + x0, oY - y0, w, h);
}

function model2Dproc() {
	//prepare3DCanvas();

	if (divpanel1 == null) {
		var styl1 = {
			fontsize: "12px",
			bkcolor: "#50f7f0"
		};
		divpanel1 = createCommonDiv(divLeft, "divpanel1", divLeft.width - 35, 230, divLeft.width, this.y, "#0000ffa0");
		pnlbtn0 = createBtn(divpanel1, "pnlbtn0", styl1, 110, 30, 3, 5, "参数方程直线");
		pnlbtn0.mousePressed(arglineProc);
		pnlbtn1 = createBtn(divpanel1, "pnlbtn1", styl1, 110, 30, 3, 5 + 30, "参数方程圆");
		pnlbtn1.mousePressed(argcirProc);
		pnlbtn2 = createBtn(divpanel1, "pnlbtn2", styl1, 110, 30, 3, 5 + 60, "插值曲线");
		pnlbtn2.mousePressed(PolynomialProc);
		pnlbtn3 = createBtn(divpanel1, "pnlbtn3", styl1, 110, 30, 3, 5 + 90, "线性拟合");
		pnlbtn3.mousePressed(huiguiProc);
		pnlbtn4 = createBtn(divpanel1, "pnlbtn4", styl1, 110, 30, 3, 5 + 120, "曲线矢量");
		pnlbtn4.mousePressed(curveVectProc);
		pnlbtn5 = createBtn(divpanel1, "pnlbtn5", styl1, 110, 30, 3, 5 + 150, "Bezier曲线");
		pnlbtn5.mousePressed(bezierproc);
		pnlbtn6 = createBtn(divpanel1, "pnlbtn6", styl1, 110, 30, 3, 5 + 150, "deCasteljau");
		pnlbtn6.mousePressed(deCasteljauproc);

		pnlbtn6 = createBtn(divpanel1, "pnlbtn6", styl1, 110, 30, 3, divpanel1.height - 35, "退出");
		pnlbtn6.mousePressed(panelexitproc);
	}
}
//线性回归
function huiguiProc() {
	if(pt.length<2){
		alert("需要先生成2个以上点数据")
		if(showcodeflag) showCode(linefithtml)
		return
	}
	n = pt.length
	mx = 0;
	my = 0;
	xy = 0
	x2 = 0;
	minx = 9999, miny = 9999, maxx = -9999, maxy = -9999
	for (i = 0; i < n; i++) {
		mx = mx + pt[i][0];
		my = my + pt[i][1];
		xy = xy + pt[i][0] * pt[i][1]
		x2 = x2 + pt[i][0] * pt[i][0];
		if (minx > pt[i][0]) minx = pt[i][0];
		if (miny > pt[i][1]) miny = pt[i][1];
		if (maxx < pt[i][0]) maxx = pt[i][0];
		if (maxy < pt[i][1]) maxy = pt[i][1];
	}
	mx = mx / n;
	my = my / n;
	a = (xy - n * mx * my) / (x2 - n * mx * mx)
	b = my - a * mx;
	//y=a*x+b
	maxl = (maxx - minx) >= (maxy - miny) ? maxx - minx : maxy - miny;
	for (x = minx; x < maxx; x++) {
		y = int(a * x + b);
		xoySetPixel(x, y, "#ffff00", 1)
	}

}
/////////deCasteljau
t = 0;

function deCasteljauproc() {
	n = pt.length;
	if (n < 3){
		alert("deCasteljau用于快速构建高阶Bezier曲线，需要先生成3个以上点数据")
		if(showcodeflag) showCode(deCasteljauhtml)
		return
	}
	for (t = 0; t <= 1; t = t + 0.001) {
		res = deCasteljau(pt, t);
		xoySetPixel(int(res[0][0]), int(res[0][1]), "#00ff00", 1)
	}
}

function deCasteljau(pt, t) {
	curp = [];
	nextp = [];
	curp = [...pt]
	while (1) {
		n = curp.length;
		if (n == 1) break;
		k = 0;
		for (i = 0; i < n - 1; i++) {
			xi = curp[i][0] * (1 - t) + curp[i + 1][0] * t;
			yi = curp[i][1] * (1 - t) + curp[i + 1][1] * t;
			nextp.push([xi, yi])
		}
		if (nextp.length == 1) {
			return nextp;
		}
		if (nextp.length > 1) {
			curp = [...nextp];
			nextp.length = 0;
		}
	}
}

//////////Bezier 2,3阶///////

function bezierproc() {

	if (pt.length == 2) { //1阶Bezier
		det = Math.abs(pt[1][0] - pt[0][0]) > Math.abs(pt[1][1] - pt[0][1]) ? Math.abs(pt[1][0] - pt[0][0]) : Math.abs(
			pt[1][1] - pt[0][1]);
		step = 1 / det;
		bezier1({
			x: pt[0][0],
			y: pt[0][1]
		}, {
			x: pt[1][0],
			y: pt[1][1]
		}, t);
		t = t + step;
		if (t > 1) t = 0;
	}
	if (pt.length == 3) { //2阶Bezier
		//restoreCvs();
		det = Math.abs(pt[2][0] - pt[0][0]) > Math.abs(pt[2][1] - pt[0][1]) ? Math.abs(pt[2][0] - pt[0][0]) : Math.abs(
			pt[2][1] - pt[0][1]);
		step = 1 / det;
		bezier2({
			x: pt[0][0],
			y: pt[0][1]
		}, {
			x: pt[1][0],
			y: pt[1][1]
		}, {
			x: pt[2][0],
			y: pt[2][1]
		}, t);
		t = t + step;
		if (t > 1) t = 0;
	}


}

function bezier1(p0, p1, t) {
	var p = {
		x: 0,
		y: 0
	};

	p.x = p0.x + (p1.x - p0.x) * t;
	p.y = p0.y + (p1.y - p0.y) * t;
	xoySetPixel(p.x, p.y, "#00ff00", 3);
}

function bezier2(p0, p1, p2, t) {
	var p11 = {
			x: 0,
			y: 0
		},
		p12 = {
			x: 0,
			y: 0
		};
	var p = {
		x: 0,
		y: 0
	};

	p11.x = p0.x + (p1.x - p0.x) * t;
	p11.y = p0.y + (p1.y - p0.y) * t;
	p12.x = p1.x + (p2.x - p1.x) * t;
	p12.y = p1.y + (p2.y - p1.y) * t;
	p.x = p11.x + (p12.x - p11.x) * t;
	p.y = p11.y + (p12.y - p11.y) * t;

	xoySetPixel(p.x, p.y, "#00ff00", 1);
}
/////////////
function curveVectProc() {
	if(!curve || !divWork){
		alert("本功能需要与‘插值曲线’配合使用，先生成插值曲线，鼠标在曲线上点击，求得该点的切矢量、位置矢量和法矢量")
		if(showcodeflag) showCode(curvevecthtml)
		return
	}
	divWork.mouseClicked(mouseClickedvectptproc)
}

function mouseClickedvectptproc() {
	x = mouseX - oX;
	//y=oY-mouseY;
	y = calcExpr(curve.expr, x)
	//xoySetPixel(x,y,"#ff0000",5)
	p0 = [0, 0];
	p1 = [x, y];
	xoyDrawArrowLine(p0, p1, "#00ff00") //位置向量

	dx = math.derivative(curve.expr, 'x') //符号求导
	dexpstr = dx.toString();
	k = calcExpr(dexpstr, x) //x点的导数
	R = 40; // 矢量长度
	k1 = Math.sqrt(1 + k * k);
	x0 = R / k1;
	y0 = R * k / k1;
	dp0 = [x, y]
	dp1 = [x + x0, y + y0];
	xoyDrawArrowLine(dp0, dp1, "#ffff00") //切向量

	k = -1 / k;
	k1 = Math.sqrt(1 + k * k);
	x0 = R / k1;
	y0 = R * k / k1;
	dp0 = [x, y]
	dp1 = [x + x0, y + y0];
	xoyDrawArrowLine(dp0, dp1, "#ffffff") //法向量

}
//n阶多项式曲线
function PolynomialProc() {
    if(pt.length<=1){
		alert("需要先准备2个以上点，插值曲线就是找到一个曲线方程经过这些点")
		if(showcodeflag) showCode(chazhicurvehtml)
		return 
	}
	if (pt.length > 1) {
		n = pt.length;
		A = [];
		Y = [];

		for (k = 0; k < n; k++) {
			xl = [];
			for (i = 0; i < n; i++) {
				xx = Math.pow(pt[k][0], n - i - 1)
				xl.push(xx)
			}
			A.push(xl)
			Y.push(pt[k][1])
		}
		IA = math.inv(A)
		TY = math.transpose(Y)
		X = math.multiply(IA, TY)
		for (x = pt[0][0]; x < pt[n - 1][0]; x++) {
			y = 0;
			for (i = 0; i < n; i++) {
				y = y + X[i] * Math.pow(x, n - i - 1)
			}
			xoySetPixel(x, int(y), "#00ff00", 1)
		}
		str1 = ComposeExpress(X);
		divFootHint.html("曲线方程为：y=" + str1);

		curve.expr = str1;
		curve.xmin = pt[0][0];
		curve.xmax = pt[n - 1][0];
	}
}

function ComposeExpress(X) {
	n = X.length;
	str1 = ""
	cof = ""
	for (i = 0; i < n; i++) {
		pow = (n - 1 - i);
		if (pow == 1) strpow = "x"
		if (pow == 0) strpow = ""
		if (pow > 1) strpow = "x^" + (n - 1 - i).toString()


		if (X[i] > 0) cof = "+" + X[i].toString()
		if (i == 0) cof = X[i].toString() //第1项不需要显示“+”
		if (X[i] < 0) cof = X[i].toString()

		str1 = str1 + cof + strpow
	}
	return str1
}

//计算表达式的值 使用了第三方包math.js
function calcExpr(expr, val) {
	f = math.parse(expr)
	exprobj = math.simplify(f)
	val = exprobj.evaluate({
		x: val
	})
	return val;
}



function argcirProc() {
	if(pt.length!=2){
		alert("需要先准备2个点数据")
		if(showcodeflag) showCode(argcirhtml)
		return;
	}
	if (pt.length == 2) {
		P1 = pt[0];
		P2 = pt[1];
		r = Math.sqrt((P1[0] - P2[0]) * (P1[0] - P2[0]) + (P1[1] - P2[1]) * (P1[1] - P2[1]))
		//P=P1+(P2-P1)*t

		dt = 1 / r;
		for (t = 0; t < 1; t = t + dt) {
			px = int((1 - t * t) / (1 + t * t) * r);
			py = int((2 * t) / (1 + t * t) * r);
			xoySetPixel(P1[0] + px, P1[1] + py, "#00ff00", 1)
			xoySetPixel(P1[0] - px, P1[1] + py, "#00ff00", 1)
			xoySetPixel(P1[0] + px, P1[1] - py, "#00ff00", 1)
			xoySetPixel(P1[0] - px, P1[1] - py, "#00ff00", 1)
		}
	}
}

function arglineProc() {
	if(pt.length!=2){
		alert("需要先准备2个点数据")
		if(showcodeflag) showCode(arglinehtml)
		return;
	}
	if (pt.length == 2) {
		P1 = pt[0];
		P2 = pt[1];
		//P=P1+(P2-P1)*t
		dx = Math.abs(P2[0] - P1[0]);
		dy = Math.abs(P2[1] - P1[1]);
		maxd = (dx > dy) ? dx : dy;
		dt = 1 / maxd;
		for (t = 0; t < 1; t = t + dt) {
			px = P1[0] + (P2[0] - P1[0]) * t;
			py = P1[1] + (P2[1] - P1[1]) * t;
			xoySetPixel(int(px), int(py), "#00ff00", 1)
		}
	}
}
function initDivWork(){
	if(divWork) divWork.remove()
	var posx = (windowWidth - LeftW - workW) / 2;
	var posy = (windowHeight - TitleH - workH) / 2;
	divWork = createCommonDiv(divBack, "div3DWork", workW, workH, LeftW + posx, TitleH + posy, "#002020d0");
}
function initScene(){
	initDivWork()
	initCanvas(divWork, divWork.width, divWork.height, "#008080", "3D")
	
}
function initCanvas(parentele,w,h,bkcolor,mode="2D"){
		var defaultcvs;
		noCanvas();
		if(mode=="3D"){
			defaultcvs = createCanvas(w, h, WEBGL);
		}else{
			defaultcvs = createCanvas(w, h);
		}
		background(bkcolor);
		defaultcvs.parent(parentele);
}

function prepare3DCanvas() {
	if (div3DWork) {
		div3DWork.remove();
	}
	if (divWork) {
		divWork.remove();
	}
	posx = (windowWidth - LeftW - workW) / 2;
	posy = (windowHeight - TitleH - workH) / 2;
	div3DWork = createCommonDiv(divBack, "div3DWork", workW, workH, LeftW + posx, TitleH + posy, "#002020d0"); //居中
	pt.length = 0; //初始化pt[]
	rectpt.length = 0;
}

function PlaneRelationproc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(planehtml)
		return;
	} 
	prepare3DCanvas();

	scene = new THREE.Scene();

	var renderer = new THREE.CSS3DRenderer();
	renderer.setSize(div3DWork.width, div3DWork.height);
	div3DWork.elt.appendChild(renderer.domElement);

	camera = new THREE.PerspectiveCamera(45, div3DWork.width, div3DWork.height, 1, 1000);
	camera.position.set(0, 0, 200);

	var div1 = createDiv();
	div1.size(100, 100);
	div1.style("background", "#ff000080");
	var div2 = createDiv();
	div2.size(80, 100);
	div2.style("background", "#00008080");

	// var styl1 = {
	// 	fontsize: "15px",
	// 	bkcolor: "#f0fff0",
	// };
	// Btntest=createBtn(div2, "btntest", styl1, 60, 30, 10, 20, "登录");
	// Btntest.mousePressed(Btntestproc);


	const obj1 = new THREE.CSS3DObject(div1.elt);
	const obj2 = new THREE.CSS3DObject(div2.elt);
	obj2.position.z = 20;
	obj2.position.x = 30;
	obj2.rotation.x = 3.1415 / 4;

	scene.add(obj1);
	scene.add(obj2);

	function render() {
		renderer.render(scene, camera);

		requestAnimationFrame(render);
	}
	render();
	var controls = new THREE.OrbitControls(camera, renderer.domElement);

}

function Btntestproc() {
	alert("hello");
}

function model3Dproc() {
	pt.length = 0;
	rectpt.length = 0;
	if (divpanel1 == null) {
		var styl1 = {
			fontsize: "12px",
			bkcolor: "#50f7f0"
		};
		divpanel1 = createCommonDiv(divLeft, "divpanel1", divLeft.width - 35, 180, divLeft.width, this.y, "#0000ffa0");
		pnlbtn0 = createBtn(divpanel1, "pnlbtn0", styl1, 110, 30, 3, 5, "线框模型");
		pnlbtn0.mousePressed(wireframeproc);
		pnlbtn1 = createBtn(divpanel1, "pnlbtn1", styl1, 110, 30, 3, 5 + 30, "曲面模型");
		pnlbtn1.mousePressed(faceModelproc);
		pnlbtn2 = createBtn(divpanel1, "pnlbtn2", styl1, 110, 30, 3, 5 + 60, "实体模型");
		pnlbtn2.mousePressed(solidModelproc);
		pnlbtn3 = createBtn(divpanel1, "pnlbtn3", styl1, 110, 30, 3, 5 + 90, "面遮挡关系");
		pnlbtn3.mousePressed(PlaneRelationproc)


		pnlbtnexit = createBtn(divpanel1, "pnlbtnexit", styl1, 110, 30, 3, divpanel1.height - 35, "退出");
		pnlbtnexit.mousePressed(panelexitproc);
	}
}

function solidModelproc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(solidhtml)
		return;
	} 
	prepare3DCanvas();
	var scene = new THREE.Scene();
	var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000);
	camera.position.set(400, 400, 600);
	camera.lookAt(scene.position);
	var renderer = new THREE.WebGLRenderer();
	renderer.setSize(div3DWork.width, div3DWork.height);
	renderer.setClearColor(0x000000, 1);
	div3DWork.elt.appendChild(renderer.domElement);

	var materials = [];
	var imgs = ["111.jpg", "112.jpg", "113.jpg", "114.jpg", "115.jpg", "116.jpg"]
	for (var i = 0; i < 6; i++) {
		materials.push(new THREE.MeshBasicMaterial({
			map: THREE.ImageUtils.loadTexture('./images/' + imgs[i])
		}));
	}
	mesh = new THREE.Mesh(new THREE.BoxGeometry(200, 200, 200), new THREE.MeshFaceMaterial(materials));


	scene.add(mesh);
	// var point = new THREE.PointLight(0xff0000);
	// point.position.set(500, 200, 300);
	// scene.add(point);
	function render() {
		renderer.render(scene, camera);
		requestAnimationFrame(render);
	}
	render();
	var controls = new THREE.OrbitControls(camera, renderer.domElement);
}
// function faceModelproc() {
// 	prepare3DCanvas();
// 	var scene = new THREE.Scene();
// 	var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
// 	camera.position.set(200, 400, 500);
// 	camera.lookAt(scene.position);
// 	var renderer = new THREE.WebGLRenderer();
// 	renderer.setSize(div3DWork.width, div3DWork.height);
// 	renderer.setClearColor(0x000000, 1);
// 	div3DWork.elt.appendChild(renderer.domElement);

// 	var vertices = [
// 		[1, 0, 1],
// 		[1, 0, -1],
// 		[-1, 0, -1],
// 		[-1, 0, 1],
// 		[0, 1, 0]
// 	];

// 	var faces = [
// 		[0, 1, 2, 3],
// 		[0, 1, 4],
// 		[1, 2, 4],
// 		[2, 3, 4],
// 		[3, 0, 4]
// 	];
// 	radius = 40;
// 	details = 0;
// 	geom=new THREE.PolyhedronGeometry(vertices, faces, radius, details);
// 	poly3dMesh = createMesh(geom);
// 	scene.add(poly3dMesh);
// 	function render() {
// 		renderer.render(scene, camera);


// 		requestAnimationFrame(render);
// 	}
// 	render();
// 	var controls = new THREE.OrbitControls(camera, renderer.domElement);

// }


// function createMesh(geom) {

// 	// assign two materials
// 	var meshMaterial = new THREE.MeshNormalMaterial();
// 	meshMaterial.side = THREE.DoubleSide;
// 	var wireFrameMat = new THREE.MeshBasicMaterial();
// 	wireFrameMat.wireframe = true;

// 	// create a multimaterial
// 	var mesh=THREE.SceneUtils.createMultiMaterialObject(geom, [meshMaterial, wireFrameMat]);

// 	return mesh;
// }

function wireframeproc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(wireframehtml)
		return;
	} 
	prepare3DCanvas();
	var scene = new THREE.Scene();
	var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
	camera.position.set(200, 400, 500);
	camera.lookAt(scene.position);
	var renderer = new THREE.WebGLRenderer();
	renderer.setSize(div3DWork.width, div3DWork.height);
	renderer.setClearColor(0x000000, 1);
	div3DWork.elt.appendChild(renderer.domElement);

	var sphereGeometry = new THREE.SphereGeometry(40, 20, 20);
	var sphereMaterial = new THREE.MeshBasicMaterial({
		color: 0x7777ff,
		wireframe: true
	});
	var sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
	// position the sphere
	sphereMesh.position.x = 20;
	scene.add(sphereMesh);

	var cubeGeometry = new THREE.BoxGeometry(40, 40, 40);
	var cubeMaterial = new THREE.MeshBasicMaterial({
		color: 0xff0000,
		wireframe: true
	});
	var cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
	cubeMesh.position.x = -140;
	scene.add(cubeMesh);

	function render() {
		renderer.render(scene, camera);
		sphereMesh.rotateY(0.003);
		cubeMesh.rotateY(-0.003);
		requestAnimationFrame(render);
	}
	render();
	var controls = new THREE.OrbitControls(camera, renderer.domElement);
}

function faceModelproc() {
	if (divWork == null){
		alert("需要先生成画布")
		if(showcodeflag) showCode(facehtml)
		return;
	} 
	prepare3DCanvas();

	var material = new THREE.MeshLambertMaterial({
		color: 0x0049ae
	});
	var material2 = new THREE.MeshLambertMaterial({
		color: 0x0049ae,
		opacity: 0.6, //透明度设置
		transparent: true //是否开启透明度效果
	})
	var material3 = new THREE.MeshPhongMaterial({
		color: 0x0049ae,
		specular: 0x4488ee,
		shininess: 10
	})
	var scene = new THREE.Scene();
	var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
	camera.position.set(200, 400, 500);
	camera.lookAt(scene.position);
	var renderer = new THREE.WebGLRenderer();
	renderer.setSize(div3DWork.width, div3DWork.height);
	renderer.setClearColor(0x000000, 1);
	div3DWork.elt.appendChild(renderer.domElement);
	var helper = new THREE.AxisHelper(300);
	scene.add(helper);

	//正八面体
	var octahedron1 = new THREE.OctahedronGeometry(100);
	var mesh1 = new THREE.Mesh(octahedron1, material3);
	var octahedron2 = new THREE.OctahedronGeometry(100);
	var mesh2 = new THREE.Mesh(octahedron2, material3);
	mesh2.translateY(200);
	scene.add(mesh1);
	scene.add(mesh2);
	var point = new THREE.PointLight(0xffffff);
	point.position.set(500, 200, 300);
	scene.add(point);
	var ambient = new THREE.AmbientLight(0x444444);
	scene.add(ambient);

	function render() {
		renderer.render(scene, camera);
		mesh1.rotateY(0.03);
		mesh2.rotateY(-0.03);
		requestAnimationFrame(render);
	}
	render();
	var controls = new THREE.OrbitControls(camera, renderer.domElement);
}

function dataprepareproc() {
	// //divWork.mouseClicked(divWorkClick);
	// drawptflag = 1 - drawptflag;
	// if (drawptflag == 1) {
	// 	this.style('background-color', '#d06060');
	// 	//pt.length=0;
	// 	divWork.mouseClicked(divWorkClick);
	// }
	// if (drawptflag == 0) {
	// 	this.style('background-color', '#f0fff0');
	// 	divWork.mouseClicked();//取消事件绑定
	// }
	//pt.length = 0;
	//rectpt.length = 0;
	if (divpanel1 == null) {
		var styl1 = {
			fontsize: "12px",
			bkcolor: "#50f7f0"
		};
		divpanel1 = createCommonDiv(divLeft, "divpanel1", divLeft.width - 35, 180, divLeft.width, this.y, "#0000ffa0");
		pnlbtn0 = createBtn(divpanel1, "pnlbtn0", styl1, 110, 30, 3, 5, "生成点数据");
		pnlbtn0.mousePressed(genFreePtProc);
		pnlbtn1 = createBtn(divpanel1, "pnlbtn1", styl1, 110, 30, 3, 5 + 30, "生成裁剪矩形点");
		pnlbtn1.mousePressed(genRectPtProc);
		pnlbtn2 = createBtn(divpanel1, "pnlbtn2", styl1, 110, 30, 3, 5 + 60, "3X3矩阵(2D变换)");
		pnlbtn2.mousePressed(Matrix3X3Proc);
		
		pnlbtnexit = createBtn(divpanel1, "pnlbtnexit", styl1, 110, 30, 3, divpanel1.height - 35, "退出");
		pnlbtnexit.mousePressed(panelexitproc);
	}
}

function Matrix3X3Proc(){
	if(divpanelmatrix==null){
		divpanelmatrix = createCommonDiv(divBack, "divpanelmatrix", 200, 400, windowWidth-250-20, 135, "#0050ffd0");
		for(i=0;i<3;i++){
			for(j=0;j<3;j++){
				divtemp=createCommonDiv(divpanelmatrix, "divnum"+String(i*3+j), 50, 20, 10+60*j, 10+45*i, "#ffffff90");
				divtemp.html(String(lastMatrix2D[i][j]))
				
				divtemp.attribute("contenteditable","true") //diV的innerHTML可编辑 
				divtemp.attribute("align","center")
				divtemp.style('font-size', "14px");
				divtemp.style('color', "#000000");
			}
		}
		var styl1 = {
			fontsize: "14px",
			bkcolor: "#d0d000"
		};
		matbtn = createBtn(divpanelmatrix, "matbtn", styl1, 170, 30, 10, 140, "获取矩阵数据");
		matbtn.mousePressed(mat2dread)
		
	}
}
function mat2dread(){
	Matrix2D.length=0;
	row1=[],row2=[],row3=[]
	row1.push(parseFloat(divnum0.innerText))
	row1.push(parseFloat(divnum1.innerText))
	row1.push(parseFloat(divnum2.innerText))
	Matrix2D.push(row1)

	row2.push(parseFloat(divnum3.innerText))
	row2.push(parseFloat(divnum4.innerText))
	row2.push(parseFloat(divnum5.innerText))
	Matrix2D.push(row2)

	row3.push(parseFloat(divnum6.innerText))
	row3.push(parseFloat(divnum7.innerText))
	row3.push(parseFloat(divnum8.innerText))
	Matrix2D.push(row3)
    for(i=0;i<3;i++){
		for(j=0;j<3;j++){
			lastMatrix2D[i][j]=Matrix2D[i][j];
		}
	}
	divpanelmatrix.remove()
	divpanelmatrix=null;
}
function mousemoveproc() {
	dispHint();
}


function dispHint() {
	var x = mouseX;
	var y = mouseY;
	x = x - oX;
	y = oY - y;
	divHint.html("" + int(x) + "," + int(y));
	var clr;
	clr = xoyGetPixel(x, y);
	hslobj = rgb2hsl(clr[0], clr[1], clr[2])
	var str = "rgb:[" + clr[0] + "," + clr[1] + "," + clr[2] + "]";
	var hslstr = "hsl:[" + hslobj.h + "," + hslobj.s + "," + hslobj.l + "]";
	divRgbHint.html(str + "---" + hslstr);
}
//Pt in Poly detect

// function InsidePressedproc() {
// 	// if (divpanel1 == null) {
// 	// 	var styl1 = {
// 	// 		fontsize: "14px",
// 	// 		bkcolor: "#50f7f0"
// 	// 	};
// 	// 	divpanel1 = createCommonDiv(divLeft, "divpanel1", divLeft.width - 35, 120, divLeft.width, this.y, "#0000ffa0");
// 	// 	pnlbtn0 = createBtn(divpanel1, "pnlbtn0", styl1, 100, 30, 7, 5, "射线法");
// 	// 	pnlbtn0.mousePressed(rayproc);
// 	// 	pnlbtn1 = createBtn(divpanel1, "pnlbtn1", styl1, 100, 30, 7, 5 + 40, "弧长法");
// 	// 	pnlbtn1.mousePressed(arcproc);
// 	// 	pnlbtn2 = createBtn(divpanel1, "pnlbtn2", styl1, 100, 30, 7, divpanel1.height-35, "退出");
// 	// 	pnlbtn2.mousePressed(panelexitproc);
// 	// }

// }
////////////////arc method//////////////
function arcproc() {
	if (!divWork || pt.length < 4) {
		alert("先准备4个以上点数据，最后1个为测试点，前n-1个为测试多边形")
		if(showcodeflag) showCode(arclengthhtml)
		return
	}
	var checkpt; //p0;
	cnt = pt.length;
	if (cnt >= 4) {
		checkpt = pt[cnt - 1];
		pt.length = pt.length - 1;

		var poly = []; //new Array();
		for (var i = 0; i < pt.length; i++) {
			poly.push([pt[i][0], pt[i][1]]);
		}

		drawPoly(poly, "#00ff00");
		xoySetPixel(checkpt[0], checkpt[1], "#00ff00", 5);
		nX = checkpt[0];
		nY = checkpt[1];
		var divbiaozhu = select("#biaozhup" + cnt);
		divbiaozhu.html("checkP");
		pt.push(pt[0]);
		moveAxis(oX + nX, oY - nY);
		var dx = nX,
			dy = nY;
		for (var i = 0; i < pt.length - 1; i++) {
			pt[i][0] = pt[i][0] - dx;
			pt[i][1] = pt[i][1] - dy;
		}
		oX = oX + nX;
		oY = oY - nY;
		//btn1.style('background-color', '#f0f0f0');
		//divWork.mouseClicked();//unregister event

		judgePtinXOY(pt);

	}
}

function judgePtinXOY(poly) {
	var xoy = [];
	var cnt = poly.length;
	for (var i = 0; i < cnt - 1; i++) {
		if (poly[i][0] >= 0 && poly[i][1] >= 0) xoy.push(1);
		if (poly[i][0] < 0 && poly[i][1] >= 0) xoy.push(2);
		if (poly[i][0] < 0 && poly[i][1] < 0) xoy.push(3);
		if (poly[i][0] >= 0 && poly[i][1] < 0) xoy.push(4);
		var divbz = select("#biaozhup" + (i + 1));
		divbz.html("p" + (i + 1) + ":" + xoy[i]);
	}
	var sum = 0;
	var PI = 3.14,
		PI2 = 1.57;
	xoy.push(xoy[0]);
	for (var i = 0; i < xoy.length - 1; i++) {
		if (xoy[i] == 1 && xoy[i + 1] == 1) sum += 0;
		if (xoy[i] == 1 && xoy[i + 1] == 2) sum += PI2;
		if (xoy[i] == 1 && xoy[i + 1] == 3) sum += -PI;
		if (xoy[i] == 1 && xoy[i + 1] == 4) sum += -PI2;
		if (xoy[i] == 2 && xoy[i + 1] == 1) sum += -PI2;
		if (xoy[i] == 2 && xoy[i + 1] == 2) sum += 0;
		if (xoy[i] == 2 && xoy[i + 1] == 3) sum += PI2;
		if (xoy[i] == 2 && xoy[i + 1] == 4) sum += -PI;
		if (xoy[i] == 3 && xoy[i + 1] == 1) sum += -PI;
		if (xoy[i] == 3 && xoy[i + 1] == 2) sum += -PI2;
		if (xoy[i] == 3 && xoy[i + 1] == 3) sum += 0;
		if (xoy[i] == 3 && xoy[i + 1] == 4) sum += PI2;
		if (xoy[i] == 4 && xoy[i + 1] == 1) sum += PI2;
		if (xoy[i] == 4 && xoy[i + 1] == 2) sum += -PI;
		if (xoy[i] == 4 && xoy[i + 1] == 3) sum += -PI2;
		if (xoy[i] == 4 && xoy[i + 1] == 4) sum += 0;
	}
	var res;
	if (Math.abs(sum) < 0.1) res = "在多边形外面";
	if (Math.abs(sum) < 6.3 && Math.abs(sum) > 6) res = "在多边形里面";
	divFootHint.html("多边形象限代数和为" + sum + ", checkP" + res);
	//alert("多边形象限代数和为" + sum + ", p0" + res);

}

/////////////////////ray method////////

function rayproc() {
	if (!divWork || pt.length < 4) {
		alert("先准备4个以上点数据，最后1个为测试点，前n-1个为测试多边形")
		if(showcodeflag) showCode(rayhtml)
		return
	}
	var poly = [];
	var checkpt;
	cnt = pt.length;
	for (i = 0; i < cnt - 1; i++) { //前n-1个点为多边形，最后一个点为测试点
		poly.push([pt[i][0], pt[i][1]]);
	}
	drawPoly(poly, "#00ff00", 1)
	checkpt = pt[cnt - 1]
	xoySetPixel(checkpt[0], checkpt[1], "#ffff00", 6)
	var divbiaozhu = select("#biaozhup" + cnt);
	divbiaozhu.html("checkP");

	var linelist = [];
	for (i = 0; i < poly.length - 1; i++) {
		linelist.push([poly[i][0], poly[i][1], poly[i + 1][0], poly[i + 1][1]])
	}
	linelist.push([poly[poly.length - 1][0], poly[poly.length - 1][1], poly[0][0], poly[0][1]])
	linecnt = linelist.length

	var restline = []; //去除两侧的线
	for (i = 0; i < linecnt; i++) {
		if (IsOneSide(checkpt[0], linelist[i]) == false) {
			restline.push(linelist[i]);
		}
	}
	var crossY = []
	cnt = restline.length;
	for (i = 0; i < cnt; i++) {
		y = SolveX(checkpt[0], restline[i])
		if (y <= checkpt[1]) {
			crossY.push(y)
		}
	}
	cnt = crossY.length;
	for (i = 0; i < cnt; i++) {
		xoySetPixel(checkpt[0], crossY[i], "#00ff00", 5)
	}
	BresenhamLine(checkpt[0], checkpt[1], checkpt[0], -divWork.height / 2 + 20, "#ffff00", 1);
	if (cnt % 2 != 0) {
		//alert("有"+cnt+"个点，为奇数，判别在内")
		divFootHint.html("有" + cnt + "个交点，为奇数，检查点判别在多边形内部");
	} else {
		//alert("有"+cnt+"个点，为偶数，判别在外")
		divFootHint.html("有" + cnt + "个交点，为偶数，检查点判别在多边形外部");
	}
}


function IsOneSide(x, line) {
	x0 = line[0], y0 = line[1], x1 = line[2], y1 = line[3];
	if (x0 > x && x1 > x) return true;
	if (x0 < x && x1 < x) return true;
	return false;
}

function panelexitproc() {
	divpanel1.remove();
	divpanel1 = null;
	if(textAreacode){
		textAreacode.remove();
	}
	textAreacode=null;
	if(divpanelmatrix){
		divpanelmatrix.remove();
	}
	divpanelmatrix = null;
	divWork.mouseClicked()
	sliderR = null;
	sliderG = null;
	sliderB = null;
	noLoop();
}
// // //////////////////////Sutherland_Hodgman//////////////////
function SuHodgproc() {
	if(rectpt.length<2||pt.length<2){
		alert("必须先准备2个以上点数据，生成2个裁剪矩形点")
		if(showcodeflag) showCode(suhoghtml)
		return
	}
	var poly = []; //new Array();
	for (var i = 0; i < pt.length; i++) {
		poly.push([pt[i][0], pt[i][1]]);
	}

	var clipRect = []; //new Array();
	if (rectpt.length == 2) {
		clipRect.push([rectpt[0][0], rectpt[0][1]]);
		clipRect.push([rectpt[0][0], rectpt[1][1]]);
		clipRect.push([rectpt[1][0], rectpt[1][1]]);
		clipRect.push([rectpt[1][0], rectpt[0][1]]);
	} else {
		clipRect.push([320, 0]);
		clipRect.push([320, 240]);
		clipRect.push([40, 240]);
		clipRect.push([40, 0]);
	}
	drawPoly(poly, "#00ff00");
	drawPoly(clipRect, "#ffff00");
	Sutherland_Hodgman(poly, clipRect);
	//drawPoly(result, "#00ff00", 3);
}

//polygon,clipRect数据格式均为[[x0,y0],[x1,y1],[x2,y2].....] zyh
function Sutherland_Hodgman(poly, clipRect) {
	var prept, curpt; //前一个点，当前点
	var cnt; //poly点数
	var S, P;
	var newpoly;
	cnt = poly.length;
	prept = poly[cnt - 1];
	curpt = poly[0];
	for (i = 0; i < clipRect.length; i++) {

		if (i == (clipRect.length - 1))
			clipline = [clipRect[i], clipRect[0]]
		else
			clipline = [clipRect[i], clipRect[i + 1]]

		newpoly = edgeClip(poly, clipline);

		poly = newpoly;
	}
	drawPoly(poly, "#00ff00", 3)
}

function edgeClip(poly, clipline) {
	cnt = poly.length;
	var S, P //构建S、P向量
	var newpoly = [];
	S = poly[cnt - 1];
	for (j = 0; j < cnt; j++) {
		P = poly[j];
		flagS = IsInside(S, clipline);
		flagP = IsInside(P, clipline);
		if (flagS == true && flagP == true) {
			newpoly.push(P)
		}
		if (flagS == false && flagP == false) {

		}
		if (flagS == true && flagP == false) {
			Pxy = Solve([S, P], clipline)
			newpoly.push(Pxy)
		}
		if (flagS == false && flagP == true) {
			Pxy = Solve([S, P], clipline)
			newpoly.push(Pxy);
			newpoly.push(P);
		}
		S = P
	}
	return newpoly;
}


function IsInside(pt, line) { //line:[x,y]
	ret = AxB(pt, line[0], line[1]);
	return ret >= 0 ? true : false;
}

function AxB(p0, p1, p2) {
	val = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p2[0] - p0[0]) * (p1[1] - p0[1]);
	return val;
}

function Solve(line0, line1) {
	var x0, y0, x1, y1;
	x00 = line0[0][0];
	y00 = line0[0][1];
	x01 = line0[1][0];
	y01 = line0[1][1];
	x10 = line1[0][0];
	y10 = line1[0][1];
	x11 = line1[1][0];
	y11 = line1[1][1];
	var fm = (y01 - y00) * (x11 - x10) - (x00 - x01) * (y10 - y11); //分母
	if (fm == 0) {
		return false;
	}
	// 线段所在直线的交点坐标 (x , y)
	var x = ((x01 - x00) * (x11 - x10) * (y10 - y00) + (y01 - y00) * (x11 - x10) * x00 - (y11 - y10) * (x01 - x00) *
		x10) / fm;
	var y = -((y01 - y00) * (y11 - y10) * (x10 - x00) + (x01 - x00) * (y11 - y10) * y00 - (x11 - x10) * (y01 - y00) *
		y10) / fm;
	return [x, y];
}

function SolveX(x, line) {
	x0 = line[0], y0 = line[1], x1 = line[2], y1 = line[3];
	k = (y1 - y0) / (x1 - x0);
	y = k * (x - x0) + y0;
	return y;
}
//Cohen-Sutherland
function CohenSutherlandproc() {
	if(rectpt.length<2||pt.length<2){
		alert("必须先准备2个以上点数据，生成2个裁剪矩形点")
		if(showcodeflag) showCode(cosuhtml)
		return
	}
	stroke(255);

	var XL, XR, YB, YT;

	if (rectpt.length == 2) {
		XL = rectpt[0][0];
		XR = rectpt[1][0];
		YB = rectpt[1][1];
		YT = rectpt[0][1];
	} else {
		return
	}
	noFill();
	//alert(oX+" "+oY);
	drawClipRect(XL, YB, XR, YT, "#00ff00");

	drawClipLines(pt, "#ffff00");

	for (i = 0; i < pt.length - 1; i++) {
		CoSuClip(pt[i][0], pt[i][1], pt[i + 1][0], pt[i + 1][1], XL, XR, YB, YT);
	}
	CoSuClip(pt[i][0], pt[i][1], pt[0][0], pt[0][1], XL, XR, YB, YT);
}

function drawClipLines(pt, color) {
	for (i = 0; i < pt.length - 1; i++) {
		xoyLine(pt[i][0], pt[i][1], pt[i + 1][0], pt[i + 1][1], "#ffff00");
	}
	xoyLine(pt[i][0], pt[i][1], pt[0][0], pt[0][1], "#ffff00");
}

function drawClipRect(XL, YB, XR, YT, color) {
	xoyRect(XL, YB, XR, YT, color);
}

function xoyRect(x0, y0, x1, y1, color) {
	stroke(color);
	strokeWeight(1);
	rect(oX + x0, oY - y0, x1 - x0 + 1, y0 - y1 + 1);
}

function xoyLine(x0, y0, x1, y1, color) {
	stroke(color);
	line(oX + x0, oY - y0, oX + x1, oY - y1);
}

function encode4(x, y, XL, XR, YB, YT) { //p(x,y)落在那个区的编码
	const LT = 1,
		RT = 2,
		BT = 4,
		TP = 8;
	var c = 0;
	if (x < XL) c |= LT;
	if (x > XR) c |= RT;
	if (y < YB) c |= BT;
	if (y > YT) c |= TP;
	return c;
}

function CoSuClip(x1, y1, x2, y2, XL, XR, YB, YT) {
	var code1, code2, code;
	const LT = 1,
		RT = 2,
		BT = 4,
		TP = 8;
	code1 = encode4(x1, y1, XL, XR, YB, YT);
	code2 = encode4(x2, y2, XL, XR, YB, YT);

	while (code1 != 0 || code2 != 0) {

		if ((code1 & code2) != 0) { //两端点在裁剪框外同侧，弃之 
			return;
		}
		if (code1 != 0) {
			code = code1;
		} else {
			code = code2;
		}
		if ((LT & code) != 0) {
			x = XL;
			y = y1 + (y2 - y1) * (XL - x1) / (x2 - x1);
		} else if ((RT & code) != 0) {
			x = XR;
			y = y1 + (y2 - y1) * (XR - x1) / (x2 - x1);
		} else if ((BT & code) != 0) {
			y = YB;
			x = x1 + (x2 - x1) * (YB - y1) / (y2 - y1);
		} else if ((TP & code) != 0) {
			y = YT;
			x = x1 + (x2 - x1) * (YT - y1) / (y2 - y1);
		}

		if (code == code1) {
			x1 = x;
			y1 = y;
			code1 = encode4(x, y, XL, XR, YB, YT);
		} else {
			x2 = x;
			y2 = y;
			code2 = encode4(x, y, XL, XR, YB, YT);
		}
	}

	strokeWeight(5);
	xoyLine(x1, y1, x2, y2, "#0000ff");

}

//扫描线填充算法
function scanPolyFillproc() {
	if (pt.length < 3) {
		alert("需要先生成3个以上不共线的点数据")
		if(showcodeflag) showCode(scanlinehtml)
		return
	}
	var ymin, ymax;
	var rct = calcRect(pt);
	var lines = [];
	ymin = rct[1];
	ymax = rct[3];

	var cnt = pt.length;
	for (var i = 0; i < cnt - 1; i++) {
		lines.push([pt[i][0], pt[i][1], pt[i + 1][0], pt[i + 1][1]]);
	}
	lines.push([pt[cnt - 1][0], pt[cnt - 1][1], pt[0][0], pt[0][1]]);

	var xroot = [],
		xr;
	lncnt = lines.length;
	for (var y = ymin; y < ymax; y++) {
		for (var i = 0; i < lncnt; i++) {
			if (judgeCross(lines[i], y)) {
				xr = getXRoot(lines[i], y);
				xroot.push(Math.round(xr));
			}
		}
		xroot.sort(function(a, b) {
			return a - b
		}); //数值数组通过比值函数升序排列，改为 return b-a则为降序
		if (xroot.length >= 3 && xroot.length % 2 == 1) {
			xroot = distinct(xroot);
		}
		var segcnt = int(xroot.length / 2);
		for (var i = 0; i < segcnt; i++) {
			BresenhamLine(xroot[i * segcnt], y, xroot[i * segcnt + 1], y, "#80000080");
		}
		xroot.length = 0;
	}
}
//数组去重
function distinct(arr) {
	return Array.from(new Set(arr))
}


// //zyh
function drawPoly(poly, color, size) {
	pcnt = poly.length;
	p0 = poly[0];
	for (var i = 1; i < pcnt; i++) {
		p1 = poly[i];
		BresenhamLine(p0[0], p0[1], p1[0], p1[1], color, size);
		p0 = p1;
	}
	p1 = poly[0];
	BresenhamLine(p0[0], p0[1], p1[0], p1[1], color, size);
}

function calcRect(poly) {
	cnt = poly.length;
	xmin = 10000, xmax = -10000, ymin = 10000, ymax = -10000;
	for (i = 0; i < cnt; i++) {
		x = poly[i][0];
		y = poly[i][1];
		if (x < xmin) {
			xmin = x;
		}
		if (y < ymin) {
			ymin = y;
		}
		if (x >= xmax) {
			xmax = x;
		}
		if (y >= ymax) {
			ymax = y;
		}
	}
	//console.log(cnt);
	return [xmin, ymin, xmax, ymax];
}

function drawRect(x0, y0, x1, y1, color) {
	var poly = [
		[x0, y0],
		[x0, y1],
		[x1, y1],
		[x1, y0]
	];
	drawPoly(poly, color);
}

//ln=[{x：x0,y:y0},{x：x0,y:y0}]
function getXRoot(ln, y) {
	x0 = ln[0], y0 = ln[1];
	x1 = ln[2], y1 = ln[3];
	if (x1 == x0) {
		return x0;
	}
	k = (y1 - y0) / (x1 - x0);
	b = y0 - k * x0;
	x = (y - b) / k;
	return x;
}

function judgeCross(myln, lny) {
	p0y = myln[1];
	p1y = myln[3];
	if ((p0y - lny) * (p1y - lny) <= 0) {
		return true;
	}
	return false;
}

function Polyproc() {
	if (divpanel1 == null) {
		var styl1 = {
			fontsize: "12px",
			bkcolor: "#50f7f0"
		};
		divpanel1 = createCommonDiv(divLeft, "divpanel1", divLeft.width - 35, 300, divLeft.width, this.y, "#0000ffa0");
		pnlbtn0 = createBtn(divpanel1, "pnlbtn0", styl1, 110, 30, 3, 5, "点集->多边形");
		pnlbtn0.mousePressed(Pts2PolyProc);
		pnlbtn1 = createBtn(divpanel1, "pnlbtn1", styl1, 110, 30, 3, 5 + 30, "凹凸性判断");
		pnlbtn1.mousePressed(ConvexProc);
		pnlbtn2 = createBtn(divpanel1, "pnlbtn2", styl1, 110, 30, 3, 5 + 60, "转向判断");
		pnlbtn2.mousePressed(clockwiseProc);
		pnlbtn3 = createBtn(divpanel1, "pnlbtn3", styl1, 110, 30, 3, 5 + 90, "扫描线填充");
		pnlbtn3.mousePressed(scanPolyFillproc);
		pnlbtn4 = createBtn(divpanel1, "pnlbtn4", styl1, 110, 30, 3, 5 + 120, "射线法判别");
		pnlbtn4.mousePressed(rayproc);
		pnlbtn5 = createBtn(divpanel1, "pnlbtn5", styl1, 110, 30, 3, 5 + 150, "弧长法判别");
		pnlbtn5.mousePressed(arcproc);
		pnlbtn6 = createBtn(divpanel1, "pnlbtn6", styl1, 110, 30, 3, 5 + 180, "Co-Su裁剪");
		pnlbtn6.mousePressed(CohenSutherlandproc);
		pnlbtn7 = createBtn(divpanel1, "pnlbtn7", styl1, 110, 30, 3, 5 + 210, "Su-Hodg裁剪");
		pnlbtn7.mousePressed(SuHodgproc);

		pnlbtnexit = createBtn(divpanel1, "pnlbtnexit", styl1, 110, 30, 3, divpanel1.height - 35, "退出");
		pnlbtnexit.mousePressed(panelexitproc);
	}
}

function clockwiseProc() {
	if (pt.length < 3) {
		alert("需要先生成3个以上不共线的点数据")
		if(showcodeflag) showCode(clockwisehtml)
		return
	}
	for (i = 0; i < pt.length - 1; i++) {
		xoyDrawArrowLine(pt[i], pt[i + 1], "#00ff00");
	}
	xoyDrawArrowLine(pt[pt.length - 1], pt[0], "#00ff00");

	p0 = pt[0];
	p1 = pt[1];
	p2 = pt[2];
	ret = Norm(p0, p1, p2)
	if (ret < 0) {
		alert("顺时针")
	}
	if (ret >= 0) {
		alert("逆时针")
	}
}

function ConvexProc() {
	if (pt.length < 3) {
		alert("需要先生成3个以上不共线的点数据")
		if(showcodeflag) showCode(convexhtml)
		return
	}
	ret = isConvex(pt)
	if (ret == 1) {
		alert("凸多边形")
	}
	if (ret == -1) {
		alert("凹多边形")
	}
	if (ret == 0) {
		alert("Cave多边形")
	}
}

/*求叉积*p0p1Xp0p2* >0顺时针*/
function Norm(p0, p1, p2) {
	return (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p2[0] - p0[0]) * (p1[1] - p0[1]);
}

function isConvex(pts) {
	var j, k, chaji;
	var flag = 0;
	var ptcnt = pts.length;
	for (var i = 0; i < ptcnt; i++) {
		j = (i + 1) % ptcnt;
		k = (i + 2) % ptcnt;
		chaji = (pt[j][0] - pt[i][0]) * (pt[k][1] - pt[j][1])-(pt[j][1] - pt[i][1]) * (pt[k][0] - pt[j][0]);
		if (chaji < 0) {
			flag |= 1;
		} else if (chaji > 0) {
			flag |= 2;
		}
		if (flag == 3) {
			return -1; //凹
		}
	}
	if (flag != 0) {
		return 1; //凸CONVEX
	} else {
		return 0;
	}
}

function Pts2PolyProc() {
	if(pt.length<3){
		alert("需要先生成3个以上的点数据")
		if(showcodeflag) showCode(pt2polyhtml)
		return 
	}
	Pts2Poly(pt, "#00ff00", 1)
}

function Pts2Poly(pts, color, size) {
	var cnt;
	var r;
	var rndcolor;
	cnt = pts.length;
	divHint.html("共" + cnt + "个点");

	var poly = [];
	for (var i = 0; i < pt.length; i++) {
		poly.push([pt[i][0], pt[i][1]]);
	}

	drawPoly(poly, color, size);
	//var rct = calcRect(pt);
	//drawRect(rct[0], rct[1], rct[2], rct[3], "#00ff00");
}

function xoyDrawArrowLine(p0, p1, color) {
	x0 = p0[0] + oX;
	y0 = oY - p0[1];
	x1 = p1[0] + oX;
	y1 = oY - p1[1];
	drawArrowLine([x0, y0], [x1, y1], color);
}



function ddaproc() {

	var cnt;
	var rndcolor;
	cnt = pt.length;
	if (cnt < 2) {
		alert("需要先生成2个以上的点数据")
		if(showcodeflag) showCode(ddahtml)
		return;
	}
	divHint.html("共" + cnt + "个点");
	for (var i = 0; i < cnt - 1; i++) {
		color = "#00ff00"; //rndColor();
		DDALine(pt[i][0], pt[i][1], pt[i + 1][0], pt[i + 1][1], color, 1);
	}
}

function midproc() {
	var cnt;
	var rndcolor;
	cnt = pt.length;
	if (cnt < 2) {
		alert("需要先生成2个以上的点数据")
		if(showcodeflag) showCode(midlinehtml)
		return;
	}
	divHint.html("共" + cnt + "个点");
	for (var i = 0; i < cnt - 1; i++) {
		//rndcolor = rndColor();
		MidLine(pt[i][0], pt[i][1], pt[i + 1][0], pt[i + 1][1], "#00ff00");
	}
}

function MidCircleproc() {

	var cnt;
	var rndcolor;
	cnt = pt.length;
	if (cnt < 2) {
		alert("需要先生成2个以上的点数据，其中前1个点作为圆心，当前点与前1个点之间距离为半径")
		if(showcodeflag) showCode(midcirclehtml)
		return;
	}
	divHint.html("共" + cnt + "个点");
	for (var i = 0; i < cnt - 1; i++) {
		color = "#00ff00"; //rndColor();
		//DDALine(pt[i].x, pt[i].y, pt[i + 1].x, pt[i + 1].y, color,2);
		//MidLine(pt[i].x, pt[i].y, pt[i + 1].x, pt[i + 1].y, color,1);
		//BresenhamLine(pt[i].x, pt[i].y, pt[i + 1].x, pt[i + 1].y, color,6);
		r = Math.sqrt((pt[i][0] - pt[i + 1][0]) * (pt[i][0] - pt[i + 1][0]) + (pt[i][1] - pt[i + 1][1]) * (pt[i][1] -
			pt[i + 1][1]));
		r = int(r);
		MidCircle(pt[i][0], pt[i][1], r, color, 1);
	}
}

function Bresenhamproc() {

	var cnt;
	var rndcolor;
	cnt = pt.length;
	if (cnt < 2) {
		alert("需要先生成2个以上的点数据")
		if(showcodeflag) showCode(bresenhamhtml)
		return;
	}
	divHint.html("共" + cnt + "个点");
	for (var i = 0; i < cnt - 1; i++) {
		color = "#00ff00"; //rndColor();
		//DDALine(pt[i].x, pt[i].y, pt[i + 1].x, pt[i + 1].y, color,2);
		//MidLine(pt[i].x, pt[i].y, pt[i + 1].x, pt[i + 1].y, color,1);
		BresenhamLine(pt[i][0], pt[i][1], pt[i + 1][0], pt[i + 1][1], color, 1);
		// r = Math.sqrt((pt[i].x - pt[i + 1].x) * (pt[i].x - pt[i + 1].x) + (pt[i].y - pt[i + 1].y) * (pt[i].y - pt[i + 1].y));
		// r = int(r);
		// MidCircle(pt[i].x, pt[i].y, r, color,1);
	}
}

function genFreePtProc() {
	this.style('background-color', '#d06060');
	pnlbtn1.style('background-color', "#50f7f0")
	divWork.mouseClicked(divWorkfreeptclickproc);
}

function genRectPtProc() {
	pnlbtn0.style('background-color', "#50f7f0")
	this.style('background-color', '#d06060');
	divWork.mouseClicked(divWorkrectclickproc);
}

function divWorkfreeptclickproc() {
	xy = [int(mouseX - oX), int(oY - mouseY)];
	pt.push(xy);
	xoySetPixel(xy[0], xy[1], "#00ff00", 5);
	biaozhu("p" + (pt.length), xy[0] + 3, xy[1] - 3);
}

function divWorkrectclickproc() {
	xy = [int(mouseX - oX), int(oY - mouseY)];
	if (rectpt.length >= 2) {
		alert("矩形只需要2个点")
		return
	}
	rectpt.push(xy);
	xoySetPixel(xy[0], xy[1], "#ffff00", 5);
	biaozhu("clip" + (rectpt.length), xy[0] + 3, xy[1] - 3);
	if (rectpt.length == 2) {
		var poly1 = [];
		poly1.push([rectpt[0][0], rectpt[0][1]])
		poly1.push([rectpt[0][0], rectpt[1][1]])
		poly1.push([rectpt[1][0], rectpt[1][1]])
		poly1.push([rectpt[1][0], rectpt[0][1]])
		drawPoly(poly1, "#ffff00", 1);
	}

}

// function genRectPtproc(){
// 	// var obj = {
// 	// 	x: int(mouseX - oX),
// 	// 	y: int(oY - mouseY)
// 	// };
// 	xy=[int(mouseX - oX),int(oY - mouseY)];
// 	if(rect.length>2){
// 		alert("矩形只需要2个点")
// 		return
// 	}
// 	rect.push(xy);
// 	xoySetPixel(xy[0], xy[1],"#ff0000", 5);
// 	biaozhu("p" + (rect.length), xy[0] + 3, xy[1] - 3);
// }

function biaozhu(label, x, y) {
	var biaozhu = createCommonDiv(divWork, "biaozhu" + label, 20, 16, x + oX, oY - y, "#ff00f000");
	biaozhu.style('color', "#ffffff");
	biaozhu.style('font-size', '10px');
	biaozhu.html(label);
}

//
function DDALine(x0, y0, x1, y1, color, size) {

	var dx = x1 - x0;
	var dy = y1 - y0;
	var k, x, y, xs, ys, xe, ye, xx, yy;
	if (Math.abs(dx) > Math.abs(dy)) {
		k = dy / dx;
		if (x1 > x0) {
			xs = x0;
			xe = x1;
			y = y0;
			for (x = xs; x <= xe; x++) {
				yy = int(y + 0.5);
				xoySetPixel(x, yy, color, size);
				y = y + k;
			}
		}
		if (x0 > x1) {
			xs = x1;
			xe = x0;
			y = y1;
			for (x = xs; x <= xe; x++) {
				yy = int(y + 0.5);
				xoySetPixel(x, yy, color, size);
				y = y + k;
			}
		}
	}

	if (Math.abs(dy) > Math.abs(dx)) {
		k = dx / dy;
		if (y1 > y0) {
			ys = y0;
			ye = y1;
			x = x0;
			for (y = ys; y <= ye; y++) {
				xx = int(x + 0.5);
				xoySetPixel(xx, y, color, size);
				x = x + k;
			}
		}
		if (y0 > y1) {
			ys = y1;
			ye = y0;
			x = x1;
			for (y = ys; y <= ye; y++) {
				xx = int(x + 0.5);
				xoySetPixel(xx, y, color, size);
				x = x + k;
			}
		}
	}

}

function MidLine(x0, y0, x1, y1, color, size) {
	var dx;
	var dy;
	var tmpx, tmpy;
	if (x0 > x1) { //交换，让第一个点的x比第二个点x始终小，从而最终变换到k>0 && k<=1这种模式
		tmpx = x1;
		tmpy = y1;
		x1 = x0;
		y1 = y0;
		x0 = tmpx;
		y0 = tmpy;
	}

	dx = x1 - x0;
	dy = y1 - y0;
	var flag = dx * dy;
	if (flag < 0) {
		x0 = -x0;
		y0 = y0;
		x1 = -x1;
		y1 = y1;
		if (x0 > x1) { //交换，让第一个点的x比第二个点x始终小，从而最终变换到k>0 && k<=1这种模式
			tmpx = x1;
			tmpy = y1;
			x1 = x0;
			y1 = y0;
			x0 = tmpx;
			y0 = tmpy;
		}
	}
	var pt;
	if ((Math.abs(dx) > Math.abs(dy)) && (x1 > x0)) {
		pt = MidLinek1data(x0, y0, x1, y1);
		if (flag < 0) {
			for (var i = 0; i < pt.length; i++) xoySetPixel(-pt[i][0], pt[i][1], color, size);
		}
		if (flag > 0) {
			for (var i = 0; i < pt.length; i++) xoySetPixel(pt[i][0], pt[i][1], color, size);
		}
	}
	if ((Math.abs(dy) > Math.abs(dx)) && (x1 > x0)) {
		xn0 = y0;
		yn0 = x0;
		xn1 = y1;
		yn1 = x1;
		pt = MidLinek1data(xn0, yn0, xn1, yn1);
		if (flag < 0) {
			for (var i = 0; i < pt.length; i++) xoySetPixel(-pt[i][1], pt[i][0], color, size);
		}
		if (flag > 0) {
			for (var i = 0; i < pt.length; i++) xoySetPixel(pt[i][1], pt[i][0], color, size);
		}

	}
}

function MidLinek1data(x0, y0, x1, y1) {
	var a = y0 - y1;
	var b = x1 - x0;
	var pt = [];
	d = 2 * a + b;
	d1 = 2 * a;
	d2 = 2 * (a + b);
	x = x0;
	y = y0;
	//xoySetPixel(x, y, color);
	pt.push([x, y]);
	while (x < x1) {
		if (d < 0) {
			x++;
			y++;
			d += d2;
		} else {
			x++;
			d += d1;
		}
		//xoySetPixel(x, y, color);
		pt.push([x, y]);
	}
	return pt;
}

function BresenhamLine(x0, y0, x1, y1, color, size) {
	var dx;
	var dy;
	var tmpx, tmpy;
	if (x0 == x1) { //垂直线
		if (y0 > y1)
			for (var i = y1; i < y0; i++) xoySetPixel(x0, i, color, size);
		if (y0 < y1)
			for (var i = y0; i < y1; i++) xoySetPixel(x0, i, color, size);
		return;
	}
	if (y0 == y1) { //水平线
		if (x0 > x1)
			for (var i = x1; i < x0; i++) xoySetPixel(i, y0, color, size);
		if (x0 < x1)
			for (var i = x0; i < x1; i++) xoySetPixel(i, y0, color, size);
		return;
	}

	if (x0 > x1) { //交换，让第一个点的x比第二个点x始终小，从而最终变换到k>0 && k<=1这种模式
		tmpx = x1;
		tmpy = y1;
		x1 = x0;
		y1 = y0;
		x0 = tmpx;
		y0 = tmpy;
	}

	dx = x1 - x0;
	dy = y1 - y0;
	var flag = dx * dy;
	if (flag < 0) {
		x0 = -x0;
		y0 = y0;
		x1 = -x1;
		y1 = y1;
		if (x0 > x1) { //交换，让第一个点的x比第二个点x始终小，从而最终变换到k>0 && k<=1这种模式
			tmpx = x1;
			tmpy = y1;
			x1 = x0;
			y1 = y0;
			x0 = tmpx;
			y0 = tmpy;
		}
	}
	var pt;
	if ((Math.abs(dx) > Math.abs(dy)) && (x1 > x0)) {
		pt = Bresenhamk1data(x0, y0, x1, y1);
		if (flag < 0) {
			for (var i = 0; i < pt.length; i++) xoySetPixel(-pt[i][0], pt[i][1], color, size);
		}
		if (flag > 0) {
			for (var i = 0; i < pt.length; i++) xoySetPixel(pt[i][0], pt[i][1], color, size);
		}
	}
	if ((Math.abs(dy) > Math.abs(dx)) && (x1 > x0)) {
		xn0 = y0;
		yn0 = x0;
		xn1 = y1;
		yn1 = x1;
		pt = Bresenhamk1data(xn0, yn0, xn1, yn1);
		if (flag < 0) {
			for (var i = 0; i < pt.length; i++) xoySetPixel(-pt[i][1], pt[i][0], color, size);
		}
		if (flag > 0) {
			for (var i = 0; i < pt.length; i++) xoySetPixel(pt[i][1], pt[i][0], color, size);
		}
	}
}

function Bresenhamk1data(x0, y0, x1, y1) {
	var dx, dy;
	var pt = [];
	dx = x1 - x0;
	dy = y1 - y0;
	e = -dx;
	x = x0;
	y = y0;
	for (i = 0; i <= dx; i++) {
		//xoySetPixel(x, y, color);
		pt.push([x, y]);
		x++;
		e = e + 2 * dy;
		if (e >= 0) {
			y++;
			e = e - 2 * dx;
		}
	}
	return pt;
}

function MidCircle(x0, y0, r, color, size) {
	var pt, x, y;
	pt = MidCircledata(r);
	for (var i = 0; i < pt.length; i++) {
		x = pt[i][0];
		y = pt[i][1];
		xoySetPixel(x + x0, y + y0, color, size);
		xoySetPixel(y + x0, x + y0, color, size);
		xoySetPixel(-x + x0, y + y0, color, size);
		xoySetPixel(y + x0, -x + y0, color, size);
		xoySetPixel(x + x0, -y + y0, color, size);
		xoySetPixel(-y + x0, x + y0, color, size);
		xoySetPixel(-x + x0, -y + y0, color, size);
		xoySetPixel(-y + x0, -x + y0, color, size);
	}
}

function MidCircledata(r) {
	var pt = [];
	var x = 0;
	var y = r;
	var d = 3 - 2 * r;
	pt.push([x, y]);
	while (x <= y) {
		if (d < 0) {
			d += 2 * x + 3;
		} else {
			d += 2 * (x - y) + 5;
			y--;
		}
		x++;
		pt.push([x, y]);
	}
	return pt;
}

function xoySetPixel(x, y, color, size) {
	setPixel(x + oX, oY - y, color, size);
}

function xoyGetPixel(x, y) {
	var clr;
	clr = get(x + oX, oY - y);
	return [clr[0], clr[1], clr[2], clr[3]];
}


function rndColor() {
	var r, g, b, clr;
	r = int(Math.random() * 255);
	g = int(Math.random() * 255);
	b = int(Math.random() * 255);
	clr = "rgb(" + r + "," + g + "," + b + ")";
	return clr;
}
