//thank you to /u/ivanhoe90 on reddit for initial 3d demo, 
//thats probably where any useful comments came from
//----------------------------------------------------------------------
//-------------------------IMPORTANT FUNCTIONS:-------------------------
//Creating a cube: box(x, y, z, width, height, depth, color)
//  x, y, z: The coordinate of the center of the desired box.
//  width, height, depth: respective dimensions of the desired box.
//  color: color of the box. can be any format (rgb, rgba, hex)
//Setting camera angle: setCamAngle(angle)
//  angle: desired angle
//Moving camera by angle: changeCamAngle(angle)
//  angle: how far to move camera
//Setting camera position: setCamPos(x, y, z)
//  x, y, z: coordinates of desired camera location
//Moving camera position: changeCamPos(x, y, z)
//  x, y, z: how far to move camera in x, y, and z
//----------------------------------------------------------------------
//default rendering
let strokeit = false;//questionable variable name
let fillit = true;
//default player fov: 600 is about normal
let fov = 600;
//default player movement speed (note: per frame)
let playerSpeed = 0.05;
//Where should the player spawn (default is triple 0)
let playerXspawn = 0, playerYspawn = 0, playerZspawn = 0;
let pi = Math.PI;
let t = pi*2;
let forward, back, left, right;
// ___________________________________________________________________________________
//|              THE FUNCTIONS LISTED ABOVE ARE BELOW THIS                            |
//|                stuff to use in another doc                                        |
//|___________________________________________________________________________________|
//It is NOT necessary to run this function. There ARE default values, this is for changing it from another file.
function initialize(px,py,pz,pa,ps,pf,s,f){
    setCamPos(px,py,pz);
    playerXspawn = px;
    playerYspawn = py;
    playerZspawn = pz;
    setCamAngle(pa);
    playerSpeed = ps;
    fov = pf;
    strokeit = s;
    fillit = f;
}
function changeCamPos(x,y,z){
    //move the camera by a specific distance
    let xchange = x-playerX, zchange = z-playerZ;
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<24;j+=3){
            boxes[i].pnts[j]+=xchange;
        }
        for(var j=2;j<24;j+=3){
            boxes[i].pnts[j]+=zchange;
        }
    }
    playerX += x;
    playerY += y;
    playerZ += z;
}
function setCamPos(x,y,z){
    //set camera position
    let xchange = x-playerX, zchange = z-playerZ;
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<24;j+=3){
            boxes[i].pnts[j]+=xchange;
        }
        for(var j=2;j<24;j+=3){
            boxes[i].pnts[j]+=zchange;
        }
    }
    //so this made this function work and i just stumbled on it
    //my best guess is that i forgot how my code worked and that this makes it work
    playerX = x;
    //there's no way this will stay working ha ha
    playerY = y;
    playerZ = z;
}
function setCamAngle(a){
    t = a*(pi/180);
}
function changeCamAngle(a){
    t += a*(pi/180);
}
//All boxes made go to here
let boxes = [];
//all boxes made with corporeal set to true go to here as well.
let contact = [];
class box {
    constructor(centerx, centery, centerz, width, height, depth, color, corporeal){
        this.x = centerx*-1; this.y = centery*-1; this.z = centerz*-1;
        this.w = width; this.h = height; this.d = depth; this.c = color;
        this.pnts = [this.x-(this.w/2),this.y-(this.h/2),this.z-(this.d/2),this.x+(this.w/2),this.y-(this.h/2),this.z-(this.d/2),
                     this.x+(this.w/2),this.y-(this.h/2),this.z+(this.d/2),this.x-(this.w/2),this.y-(this.h/2),this.z+(this.d/2),
                     this.x-(this.w/2),this.y+(this.h/2),this.z-(this.d/2),this.x+(this.w/2),this.y+(this.h/2),this.z-(this.d/2),
                     this.x+(this.w/2),this.y+(this.h/2),this.z+(this.d/2),this.x-(this.w/2),this.y+(this.h/2),this.z+(this.d/2)];
        this.tgls = [0,1,2,  2,3,0,  4,5,6,  6,7,4,  0,1,4,  1,4,5,  1,2,5,  2,5,6,  2,3,6,  3,6,7,  3,0,7,  0,7,4];
        if(corporeal){contact.push(this);}
        boxes.push(this);
    }
    set angle(angle){this.angle = angle}
    get points(){return this.pnts;}
    get moddedtrngls() {//all i'm trying to do is make the faces right
        let out = [];
        let campos = [playerX, playerY, playerZ];
        //distance of every point from the camera
        let dis = [Math.abs(campos[0]-this.pnts[0]),Math.abs(campos[1]-this.pnts[1]),Math.abs(campos[2]-this.pnts[2]),
                   Math.abs(campos[0]-this.pnts[3]),Math.abs(campos[1]-this.pnts[4]),Math.abs(campos[2]-this.pnts[5]),
                   Math.abs(campos[0]-this.pnts[6]),Math.abs(campos[1]-this.pnts[7]),Math.abs(campos[2]-this.pnts[8]),
                   Math.abs(campos[0]-this.pnts[9]),Math.abs(campos[1]-this.pnts[10]),Math.abs(campos[2]-this.pnts[11]),
                   Math.abs(campos[0]-this.pnts[12]),Math.abs(campos[1]-this.pnts[13]),Math.abs(campos[2]-this.pnts[14]),
                   Math.abs(campos[0]-this.pnts[15]),Math.abs(campos[1]-this.pnts[16]),Math.abs(campos[2]-this.pnts[17]),
                   Math.abs(campos[0]-this.pnts[18]),Math.abs(campos[1]-this.pnts[19]),Math.abs(campos[2]-this.pnts[20]),
                   Math.abs(campos[0]-this.pnts[21]),Math.abs(campos[1]-this.pnts[22]),Math.abs(campos[2]-this.pnts[23])];
        dis = [(dis[0]+dis[1]+dis[2])/3,
               (dis[3]+dis[4]+dis[5])/3,
               (dis[6]+dis[7]+dis[8])/3,
               (dis[9]+dis[10]+dis[11])/3,
               (dis[12]+dis[13]+dis[14])/3,
               (dis[15]+dis[16]+dis[17])/3,
               (dis[18]+dis[19]+dis[20])/3,
               (dis[21]+dis[22]+dis[23])/3];

        dis = [(dis[0]+dis[1]+dis[2])/3,
               (dis[2]+dis[3]+dis[0])/3,
               (dis[4]+dis[5]+dis[6])/3,
               (dis[6]+dis[7]+dis[4])/3,
               (dis[0]+dis[1]+dis[4])/3,
               (dis[1]+dis[4]+dis[5])/3,
               (dis[1]+dis[2]+dis[5])/3,
               (dis[2]+dis[5]+dis[6])/3,//oh my
               (dis[2]+dis[3]+dis[6])/3,//this is horrible
               (dis[3]+dis[6]+dis[7])/3,//hahahahahaha
               (dis[3]+dis[0]+dis[7])/3,//I love it
               (dis[0]+dis[7]+dis[4])/3];
        //sets the temp list to the dis list
        let temp = [dis[0],dis[1],dis[2],dis[3],dis[4],dis[5],dis[6],dis[7],dis[8],dis[9],dis[10],dis[11]];
        temp.sort(function(a, b) {
            return a - b;
        });
        let ohno = [];
        for(var i=0;i<12;i++){
            for(var j=0;j<12;j++){
                if(temp[i]==dis[j]&&!ohno.includes(j)){//haha i don't know
                    ohno.push(j);
                    break;
                }  
            }
        }
        let okreally = [];//wow so many very informative names already
        for(var i=0;i<ohno.length;i++){
            okreally.push(this.tgls[(ohno[i]*3)],this.tgls[(ohno[i]*3)+1],this.tgls[(ohno[i]*3)+2]);
        }
        //the best part of this is that it doesn't entirely work...
        return okreally;
    }
    get color(){
        return this.c;
    }
    get distance(){
        this.dista = Math.sqrt((((this.x*-1) - playerX)*((this.x*-1) - playerX))+
                               (((this.y*-1) - playerY)*((this.y*-1) - playerY))+
                               (((this.z*-1) - playerZ)*((this.z*-1) - playerZ)));
        return this.dista;
    }
}
//this might be confusing seeing above, but this is initializing the
//player coordinates. The coordinates are later set to the spawn area
//with the setCamPos function.
let playerX = 0, playerY = 0, playerZ = 0;
var cnv = document.getElementById("cnv"), ctx = cnv.getContext("2d");
cnv.width = window.innerWidth;  cnv.height = window.innerHeight;
let lasttimeupdate = Date.now();
let timedifference;
//this is here when the game would start to set the inital points
setCamPos(playerXspawn, playerYspawn, playerZspawn);
update();
function update() {
    cnv.width = window.innerWidth;  cnv.height = window.innerHeight;
    if(Key.isDown(Key.rotateLeft)){t-=0.07;}
    if(Key.isDown(Key.rotateRight)){t+=0.07;}
    if(Key.isDown(Key.up)||Key.isDown(Key.up2)){playerY+=playerSpeed;}
    if(Key.isDown(Key.down)||Key.isDown(Key.down2)){playerY-=playerSpeed;}
    if(Key.isDown(Key.fovUp)||Key.isDown(Key.fu2)){fov+=10;}
    if(Key.isDown(Key.fovDown)||Key.isDown(Key.fd2)){fov-=10;}//reverse of what you'd think
    if(Key.isDown(Key.forward)){forward=true;}else{forward=false;}
    if(Key.isDown(Key.backward)){back=true;}else{back=false;}
    if(Key.isDown(Key.left)||Key.isDown(Key.left2)){left=true;}else{left=false;}
    if(Key.isDown(Key.right)||Key.isDown(Key.right2)){right=true;}else{right=false;}
    var s=Math.sin(t), c=Math.cos(t);
    let move = movementXZ(left,right,forward,back,(t*(180/pi)),playerSpeed);
    playerX += move[0]; playerZ += move[1];
    console.log(Key.pressed);
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<24;j+=3){
            boxes[i].pnts[j]+=move[0];
        }
        for(var j=2;j<24;j+=3){
            boxes[i].pnts[j]+=move[1];
        }
    }
    //1a, 1c, 3a & 3c: keep, sine and cosine (no idea why)
    //3d: basically 3rd person camera distance
    //3b: vertical fov maybe?
    //2b: stretches height of box
    //2d: height of box (negative box up, positive box down)
    //1b, 2a & 2c: skew box (keep at 0)
    //1d: move box left/right
    //       1 a b  c d 2 a b c  d      3 a b c d
    var mat = [c,0,-s,0,  0,1,0,playerY,  s,-0.1,c,0];
    ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
    // let imageData = ctx.getImageData(0,0,window.innerWidth,window.innerHeight);
    //ordered clones boxes
    let ordered = [];
    for(var i=0;i<boxes.length;i++){
        ordered.push(boxes[i].distance);
    }
    //This did not fix this
  //  ordered.reverse();
    //so keeping it is bad practice
    //but why did it work then not work?
    //boxesdist is a clone of ordered at this point
    let boxesdist = [];
    for(var i=0;i<ordered.length;i++){
        boxesdist.push(ordered[i]);
    }
    //ordered sorts numerically
    ordered.sort(function(a, b) {
        return a - b;
    });
    //HOLY CRAP
    //WHAT THE HELL HOW DID THIS WORK???
    //THIS MAKES THE Z-INDEXING WORK I HAVE NO IDEA HOW WHAT THE HECK
    ordered.reverse();
    //UPDATE: I don't know what my code is doing anymore
    //now boxesdist is still in the order of boxes
    //but ordered is sorted by distance
    //sort things
    let ordboxes = [];
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<boxes.length;j++){
            if(ordered[i]==boxesdist[j]&&!ordboxes.includes(j)){//double value protection
                ordboxes.push(j);
                break;
            }
        }
    }//this has to be so inefficent
    let moddedboxes = [];
    //sets the moddedboxes list to boxes but in the order of ordboxes
    for(var i=0;i<boxes.length;i++){
        moddedboxes.push(boxes[ordboxes[i]]);
    }
    //draws the boxes, the further in the list the closer to the camera it has to be
    for(var i=0;i<boxes.length;i++){
        draw(moddedboxes[i].points, moddedboxes[i].moddedtrngls, mat, moddedboxes[i].color);
    }
    //set coo text to coordinates
    document.getElementById("coo").textContent = "X: "+Math.floor(playerX*100)/100+" Y: "+Math.floor(playerY*100)/100+" Z: "+Math.floor(playerZ*100)/100;
    //Frame counter, i think its something with delta time?
    timedifference = (Date.now() - lasttimeupdate);
    //console.log(temptime);
    var framerate = Math.floor(1000/(timedifference));
    document.getElementById("fps").textContent = framerate;
    lasttimeupdate = Date.now();
    window.requestAnimationFrame(update);
}
function draw(ps, ts, m, C) {
    for(var i=0; i<ts.length; i+=3) {
        var p0 = ts[i]*3, p1 = ts[i+1]*3, p2=ts[i+2]*3;
        var a = vertexShader(ps[p0], ps[p0+1], ps[p0+2], m);
        var b = vertexShader(ps[p1], ps[p1+1], ps[p1+2], m);
        var c = vertexShader(ps[p2], ps[p2+1], ps[p2+2], m);
        fragmentShader(a,b,c, C);
    }
}

function vertexShader(x,y,z, m) {
    var x0 = m[0]*x+m[1]*y+m[ 2]*z+m[ 3];
    var y0 = m[4]*x+m[5]*y+m[ 6]*z+m[ 7];
    var z0 = m[8]*x+m[9]*y+m[10]*z+m[11];
    return [x0,y0,z0];
}

// you can make a Z-buffer, sampling from texture, phong shading... 
//...not that i know how to do that. i don't even know what phong shading is. (ok i looked it up its just fancy shading) 
function fragmentShader(a,b,c, C) { 
    var mz=Math.min(a[2],b[2],c[2]);  if(mz<0.05) { return; }
    var sna = fov;//fov
    var rec = (window.innerWidth/2);//where camera is x axis
    var kne = (window.innerHeight/2);//where camera is y axis (currently both of these are centered)
    var x0=rec+sna*a[0]/a[2], y0=kne+sna*a[1]/a[2];  
    var x1=rec+sna*b[0]/b[2], y1=kne+sna*b[1]/b[2]; 
    var x2=rec+sna*c[0]/c[2], y2=kne+sna*c[1]/c[2];
    // we should loop through all pixels of a 2D triangle ...
    // but we just stroke its outline
    ctx.beginPath();
    ctx.moveTo(x0,y0);  ctx.lineTo(x1,y1);  ctx.lineTo(x2,y2);  ctx.lineTo(x0,y0);
    ctx.fillStyle = C;
    if(fillit){
        ctx.fill();
    }
    if(strokeit){
        ctx.strokeStyle = "#000000"
    }else{
        ctx.strokeStyle = C;
    }
    ctx.stroke();
}
function contains(list, thing){
    for(var i=0;i<list.length;i++){
        if(list[i]==thing){
            return i;
        }
        return false;
    }
}
//TODO: rework this to just return the list based on the angle input
function movementXZ(l,r,u,d,angle,speed){
    returnlist = [0,0];
    if(!l&&!r&&!u&&!d){return [0,0];}
    //if((l&&r&&!u&&!d)||(u&&d&&!l&&!r)){return [0,0];}
    //invert angle
    angle=(angle+180+(180-2*angle))%360;
    //THE BLOODY THING'S IN RADIANS
    let mz = Math.sin(angle*(pi/180))*speed;//this outputs the z motion I think
    let mx = Math.cos(angle*(pi/180))*speed;//should be the x motion
    if(u){returnlist[0] += mz; returnlist[1] += mx*-1;}
    if(d){returnlist[0] += mz*-1; returnlist[1] += mx;}
    if(l){returnlist[0] += mx; returnlist[1] += mz;}
    if(r){returnlist[0] += mx*-1; returnlist[1] += mz*-1;}
    if(d&&u&&r){returnlist = returnlist[0] += mx*-1; returnlist[1] += mz*-1;}
    if(d&&u&&l){returnlist = returnlist[0] += mx; returnlist[1] += mz;}
    return returnlist;
}