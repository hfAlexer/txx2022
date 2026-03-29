var ddahtml=`DDALine 算法代码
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

}`

var bresenhamhtml=`Bresenham画线算法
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
`

var midlinehtml=`中点画线算法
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
`

var midcirclehtml=`中点画圆算法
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
`

var pt2polyhtml=`//poly是点的数组，将这些点画成多边形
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
`

var convexhtml=`//判断多边形凹凸性算法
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
`
var clockwisehtml=`
/*求叉积*p0p1Xp0p2* >0顺时针*/
function Norm(p0, p1, p2) {
	return (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p2[0] - p0[0]) * (p1[1] - p0[1]);
}
`
var scanlinehtml=`
//扫描线填充算法
function scanPolyFillproc() {
	if (pt.length < 3) {
		alert("需要先生成3个以上不共线的点数据")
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


// drawpoly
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
`

var rayhtml=`
/////////////////////ray method////////

function rayproc() {
	if (!divWork || pt.length < 4) {
		alert("先准备4个以上点数据，最后1个为测试点，前n-1个为测试多边形")
		return
	}
	var poly = [];
	var checkpt;
	cnt = pt.length;
	for (i = 0; i < cnt - 1; i++) { //前n-1个点为多边形，最后一个点为测试点
		poly.push([pt[i][0], pt[i][1]]);
	}
	drawPoly(poly, "#ff0000", 1)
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

function SolveX(x, line) {
	x0 = line[0], y0 = line[1], x1 = line[2], y1 = line[3];
	k = (y1 - y0) / (x1 - x0);
	y = k * (x - x0) + y0;
	return y;
}
`
var arclengthhtml=`
////////////////arc method//////////////
function arcproc() {
	if (!divWork || pt.length < 4) {
		alert("先准备4个以上点数据，最后1个为测试点，前n-1个为测试多边形")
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

		drawPoly(poly, "#ff0000");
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
function drawAxis(parentdiv, ox, oy, color) {
	divAxisX = createCommonDiv(parentdiv, "divAxisX", parentdiv.width, 1, 0, oy, color);
	divAxisY = createCommonDiv(parentdiv, "divAxisY", 1, parentdiv.height, ox, 0, color);
}

function moveAxis(nx, ny) {
	divAxisX.position(0, ny);
	divAxisY.position(nx, 0);
}
`
var cosuhtml=`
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
`

var suhoghtml=`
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
`
var arglinehtml=`//参数直线方程
function arglineProc() {
	if(pt.length!=2){
		alert("需要先准备2个点数据")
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
			xoySetPixel(int(px), int(py), "#ff0000", 1)
		}
	}
}
`

var argcirhtml=`//参数方程圆
function argcirProc() {
	if(pt.length!=2){
		alert("需要先准备2个点数据")
		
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
			xoySetPixel(P1[0] + px, P1[1] + py, "#ff0000", 1)
			xoySetPixel(P1[0] - px, P1[1] + py, "#ff0000", 1)
			xoySetPixel(P1[0] + px, P1[1] - py, "#ff0000", 1)
			xoySetPixel(P1[0] - px, P1[1] - py, "#ff0000", 1)
		}
	}
}

`

var chazhicurvehtml=`
//n阶多项式曲线
function PolynomialProc() {
    if(pt.length<=1){
		alert("需要先准备2个以上点，插值曲线就是找到一个曲线方程经过这些点")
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
			xoySetPixel(x, int(y), "#ff0000", 1)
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

`

var linefithtml=`
//线性回归
function huiguiProc() {
	if(pt.length<2){
		alert("需要先生成2个以上点数据")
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

`
var curvevecthtml=`
/////////////
function curveVectProc() {
	if(!curve || !divWork){
		alert("本功能需要与‘插值曲线’配合使用，先生成插值曲线，鼠标在曲线上点击，求得该点的切矢量、位置矢量和法矢量")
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

//计算表达式的值 使用了第三方包math.js
function calcExpr(expr, val) {
	f = math.parse(expr)
	exprobj = math.simplify(f)
	val = exprobj.evaluate({
		x: val
	})
	return val;
}
`

var deCasteljauhtml=`
/////////deCasteljau
t = 0;

function deCasteljauproc() {
	n = pt.length;
	if (n < 3){
		alert("deCasteljau用于快速构建高阶Bezier曲线，需要先生成3个以上点数据")
		return
	}
	for (t = 0; t <= 1; t = t + 0.001) {
		res = deCasteljau(pt, t);
		xoySetPixel(int(res[0][0]), int(res[0][1]), "#ff0000", 1)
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

`
var sansehtml=`
function sanseProc() {
	if (divWork == null){
		alert("需要先生成画布")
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
}

function drawSingleColorBlock(x0, y0, w, h, r, g, b) {
	fill(color(r, g, b));
	rect(oX + x0, oY - y0, w, h);
}

`

var hslhtml=`//利用P5实现，严格说不算算法
function hslModelProc() {
	if (divWork == null){
		alert("需要先生成画布")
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
`

var rgbhtml=`
function RGBModelProc() {
	if (divWork == null){
		alert("需要先生成画布")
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
`

 var rgbbrighthtml=`
 function BrightnessProc() {
 	if (divWork == null){
 		alert("需要先生成画布")
 		return;
 	} 
 	drawSingleColorBlock(-500, 350, 100, 300, 255, 0, 0)
 	drawSingleColorBlock(-500 + 120, 350, 100, 300, 0, 255, 0)
 	drawSingleColorBlock(-500 + 2 * 120, 350, 100, 300, 0, 0, 255)
 }
 function drawSingleColorBlock(x0, y0, w, h, r, g, b) {
 	fill(color(r, g, b));
 	rect(oX + x0, oY - y0, w, h);
 }
`

var rgbcubehtml=`
function RGB3DCubeProc() {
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
`

var lighthtml=`
function LightProc() {
	if (divWork == null){
		alert("需要先生成画布")
		showCode(rgbcubehtml)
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
`

var win2viewhtml=`
function win2viewProc() {
	if (rectpt.length != 2) {
		alert("需要先用‘生成裁剪矩形点’生成视图区矩形")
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
`

var geotranshtml=`
function geotransProc() {
	
	ptcnt = pt.length;
	if (ptcnt < 1){
		alert("先准备1个以上数据点和3X3变换矩阵数据")
		return;
	} 
	pt1 = []
	thita = 60
	cos = Math.cos(thita * 3.1415 / 180)
	sin = Math.sin(thita * 3.1415 / 180)
	TM = Matrix2D
	for (i = 0; i < ptcnt; i++) {
		X = [pt[i][0], pt[i][1], 1]
		TX = math.transpose(X)
		X1 = math.multiply(TM, TX)
		//xoySetPixel(X1[0],X1[1],"#00ff00",5)
		pt1.push([X1[0], X1[1]])
	}
	drawPoly(pt, "#ff0000", 3);
	drawPoly(pt1, "#00ff00", 3);

}
`
var geomultihtml=`
//复合几何变换
function geomultitransProc(){
	if(pt.length<2){
		alert("在画布上先生成2个以上数据点，其中前n-1个点构建几何体,让其绕着最后1个点旋转，每次点击该按钮旋转10°")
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
`

var wireframehtml=`
function wireframeproc() {
	if (divWork == null){
		alert("需要先生成画布")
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
`

var facehtml=`
function faceModelproc() {
	if (divWork == null){
		alert("需要先生成画布")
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
`

var solidhtml=`
function solidModelproc() {
	if (divWork == null){
		alert("需要先生成画布")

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
`

var planehtml=`
function PlaneRelationproc() {
	if (divWork == null){
		alert("需要先生成画布")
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
	div2.style("background", "#000080f0");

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
`