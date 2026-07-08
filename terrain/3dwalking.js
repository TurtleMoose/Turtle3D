//TERRAIN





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
//default player fov: 600 is about normal for a 647px high screen, which this was made on.
let fov = 647*(window.innerHeight/647);
//default player movement speed (per frame)
let playerSpeedFinal = 0.1;
//helps with sprint or crouch, changing speed, etc
let playerSpeedCurrent = 0.1;
//used for gliding stops/starts
let glideSpeedMod = 0.007;
let sprintMod = 2;
let camRotSpeed = 0.05;
//background color
let backgroundColor = "#FFFFFF";
//Where should the player spawn (default is triple 0)
let playerXspawn = 0, playerYspawn = 0, playerZspawn = 0;
//unfinished/experimental up/down camera rotation
let udlook = 0;
//pi goofy things
let pi = Math.PI;
let t = pi*2;
let siT=0,fiT=0;
let maxframerate=31;
let stickattack = [true, 0, false, 6, 6];
let paused = true;
let zbuffer = [];
function mousePos(event) {
    Mouse.x = event.clientX;
    Mouse.y = event.clientY;
}
// ___________________________________________________________________________________
//|              THE FUNCTIONS LISTED ABOVE ARE BELOW THIS                            |
//|                stuff to use in another doc                                        |
//|___________________________________________________________________________________|
//It is NOT necessary to run this function. There ARE default values, this is for changing it from another file.
function initialize(px,py,pz,pa,ps,sm,cs,pf,b,mr,s,f,udl){
    setCamPos(px,py,pz);
    playerXspawn = px;
    playerYspawn = py;
    playerZspawn = pz;
    setCamAngle(pa);
    camRotSpeed = cs;
    playerSpeedFinal = ps;
    sprintMod = sm;
    fov = pf*(window.innerHeight/647);
    backgroundColor = b;
    maxframerate=mr
    strokeit = s;
    fillit = f;
    udlook = udl;
}
function changeCamPos(x,y,z){
    //move the camera by a specific distance
    let xchange = x-playerX, zchange = z-playerZ;
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<boxes[i].pnts.length;j+=3){
            boxes[i].pnts[j]+=xchange;
        }
        for(var j=2;j<boxes[i].pnts.length;j+=3){
            boxes[i].pnts[j]+=zchange;
        }
    }
    playerX += x;
    playerY += y;
    playerZ += z;
}
function setCamPos(x,y,z){
    //set camera position
    let xchange = x-playerX, ychange = y-playerY, zchange = z-playerZ;
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<boxes[i].pnts.length;j+=3){
            boxes[i].pnts[j]+=xchange;
        }
        for(var j=2;j<boxes[i].pnts.length;j+=3){
            boxes[i].pnts[j]+=zchange;
        }
        //  boxes[i].y+=ychange;
    }
    for(var i=0;i<withplayer.length;i++){
        for(var j=0;j<boxes[i].pnts.length;j+=3){
            withplayer[i].pnts[j]-=xchange;
        }
        for(var j=2;j<boxes[i].pnts.length;j+=3){
            withplayer[i].pnts[j]-=zchange;
        }
    }
    for(var i=0;i<withplayer.length;i++){
        for(var j=0;j<boxes[i].pnts.length;j+=3){
            wplaynorot[i].pnts[j]+=xchange;
        }
        for(var j=2;j<boxes[i].pnts.length;j+=3){
            wplaynorot[i].pnts[j]+=zchange;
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
function changeBackgroundColor(c){
    backgroundColor = c;
}
function setFOV(f){
    fov = f;
}
//All boxes made go to here
let boxes = [];
//all boxes made with corporeal set to true go to here as well.
let contact = [];
let withplayer = [];
let wplaynorot = [];

class terrain {
    constructor(startx, starty, startz, width, height, depth, dim, color){
        this.x = startx*-1; this.y = starty*-1; this.z = startz*-1;
        this.w = width; this.h = height; this.d = depth; this.c = color;
        this.dim = dim;
        this.pnts = [];
        this.tgls = [];
        for(var i=0;i<=this.w;i++){
            for(var j=0;j<=this.d;j++){
                this.pnts.push(this.x+(i*this.dim),this.y-Math.random(),this.z+(j*this.dim));
            }
        }
        let ext = 0;
        for(var i=0;i<this.w*this.d;i++){
            if(i%this.d-ext==0&&i!=0){ext++;i++;/*this.tgls.push(i,i+1,i+depth+1)*/}
            this.tgls.push(i,i+1,i+this.d+1);
        }
        //screw me sideways as to why I need three loops for this, two would be 
        //normal but I just can't make the second triangles work without another loop
        let tl = this.tgls.length/3
        for(var i=tl;i<ext+tl;i++){
            this.tgls.push(i+ext,i+1+ext,i+this.d+1+ext,i+this.d+2+ext,i+1+ext,i+this.d+1+ext)
        }
        ext=0;
        for(var i=0;i<this.w*this.d;i++){
            if(i%this.d-ext==0&&i!=0){ext++;i++;/*this.tgls.push(i,i+1,i+depth+1)*/}
            this.tgls.push(i+this.d+2,i+1,i+this.d+1);
        }
        boxes.push(this);
    }
    get points(){return this.pnts;}

    get moddedtgls(){
        return this.tgls;
        testset("")
        test(this.tgls+"<br>"+this.pnts+"<br>")
        let ordered = [];
        for(var i=0;i<this.tgls.length/3;i++){
            // ordered.push(Math.max((Math.sqrt((this.pnts[this.tgls[i+0]+0]*this.pnts[this.tgls[i+0]+0])+((this.pnts[this.tgls[i+0]+1]-(playerY*-1))*(this.pnts[this.tgls[i+0]+1])-(playerY*-1))+(this.pnts[this.tgls[i+0]+2]*this.pnts[this.tgls[i+0]+2]))),(Math.sqrt((this.pnts[this.tgls[i+1]+0]*this.pnts[this.tgls[i+1]+0])+((this.pnts[this.tgls[i+1]+1]-(playerY*-1))*(this.pnts[this.tgls[i+1]+1])-(playerY*-1))+(this.pnts[this.tgls[i+1]+2]*this.pnts[this.tgls[i+1]+2]))),(Math.sqrt((this.pnts[this.tgls[i+2]+0]*this.pnts[this.tgls[i+2]+0])+((this.pnts[this.tgls[i+2]+1]-(playerY*-1))*(this.pnts[this.tgls[i+2]+1])-(playerY*-1))+(this.pnts[this.tgls[i+2]+2]*this.pnts[this.tgls[i+2]+2])))))
            ordered.push(((Math.sqrt((this.pnts[this.tgls[i+0]+0]*this.pnts[this.tgls[i+0]+0])+((this.pnts[this.tgls[i+0]+1]-(playerY*-1))*(this.pnts[this.tgls[i+0]+1])-(playerY*-1))+(this.pnts[this.tgls[i+0]+2]*this.pnts[this.tgls[i+0]+2])))+(Math.sqrt((this.pnts[this.tgls[i+1]+0]*this.pnts[this.tgls[i+1]+0])+((this.pnts[this.tgls[i+1]+1]-(playerY*-1))*(this.pnts[this.tgls[i+1]+1])-(playerY*-1))+(this.pnts[this.tgls[i+1]+2]*this.pnts[this.tgls[i+1]+2])))+(Math.sqrt((this.pnts[this.tgls[i+2]+0]*this.pnts[this.tgls[i+2]+0])+((this.pnts[this.tgls[i+2]+1]-(playerY*-1))*(this.pnts[this.tgls[i+2]+1])-(playerY*-1))+(this.pnts[this.tgls[i+2]+2]*this.pnts[this.tgls[i+2]+2]))))/3);//the distance of each thing
        }
        test(ordered+"<br>")
        //boxesdist is a clone of ordered at this point
        let boxesdist = [];
        for(var i=0;i<ordered.length;i++){
            boxesdist.push(ordered[i]);

        }
        test(boxesdist+"<br>")
        //ordered sorts numerically
        ordered.sort(function(a, b) {
            return a - b;
        });
        test(ordered+"<br>")
        //reverses as the largest values are currently at the end and should be at the start
        ordered.reverse();
        test(ordered+"<br>")
        let ordboxes = [];
        for(var i=0;i<ordered.length;i++){
            for(var j=0;j<ordered.length;j++){
                if(ordered[i]==boxesdist[j]&&!ordboxes.includes(j)){//double value protection
                    ordboxes.push(j);
                    break;
                }
            }
        }
        test(ordboxes+"<br>")
        let modtgls = [];
        //sets the moddedboxes list to boxes but in the order of ordboxes
        for(var i=0;i<ordboxes.length;i++){
            modtgls.push(this.tgls[ordboxes[i]*3],this.tgls[ordboxes[i]*3+1],this.tgls[ordboxes[i]*3+2]);
        }
        test(modtgls+"<br>")
        testset("")
        //TODO: find if this is neccasary (probably not)
        return modtgls;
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



class box {
    constructor(centerx, centery, centerz, width, height, depth, rotXY, rotYZ, rotXZ, color, corporeal, withtheplayer){
        this.x = centerx*-1; this.y = centery*-1; this.z = centerz*-1;
        this.w = width; this.h = height; this.d = depth; this.c = color;
        this.pnts = [this.x-(this.w/2),this.y-(this.h/2),this.z-(this.d/2),this.x+(this.w/2),this.y-(this.h/2),this.z-(this.d/2),
                     this.x+(this.w/2),this.y-(this.h/2),this.z+(this.d/2),this.x-(this.w/2),this.y-(this.h/2),this.z+(this.d/2),
                     this.x-(this.w/2),this.y+(this.h/2),this.z-(this.d/2),this.x+(this.w/2),this.y+(this.h/2),this.z-(this.d/2),
                     this.x+(this.w/2),this.y+(this.h/2),this.z+(this.d/2),this.x-(this.w/2),this.y+(this.h/2),this.z+(this.d/2)];
        this.tgls = [0,1,2,  2,3,0,  4,5,6,  6,7,4,  0,1,4,  1,4,5,  1,2,5,  2,5,6,  2,3,6,  3,6,7,  3,0,7,  0,7,4];
        this.rXY = rotXY; this.rYZ = rotYZ; this.rXZ = rotXZ; this.rotateXY = rotXY; this.rotateYZ = rotYZ; this.rotateXZ = rotXZ;
        if(corporeal){contact.push(this);} if(withtheplayer==0){boxes.push(this);}else if(withtheplayer==1){withplayer.push(this);boxes.push(this);}else if(withtheplayer==2){wplaynorot.push(this);this.x=0;this.y=0;this.z=0;}else if(withtheplayer==3){withplayer.push(this);wplaynorot.push(this);this.x=0;this.y=0;this.z=0;}
    }
    get points(){return this.pnts;}
    get color(){
        return this.c;
    }
    get moddedtgls(){
        let moddedtgs = [];
        if(playerY>(this.y+(this.h/2))*-1){
            //top face
            moddedtgs.push(0,1,2, 2,3,0);
        }else if(playerY<(this.y-(this.h/2))*-1){
            //bottom face
            moddedtgs.push(4,5,6, 6,7,4);
        }
        if(playerX>(this.x-(this.w/2))*-1){
            //side face
            moddedtgs.push(3,0,7, 0,7,4);
        }else if(playerX<(this.x+(this.w/2))*-1){
            //also side face
            moddedtgs.push(1,2,5, 2,5,6);
        }
        if(playerZ>(this.z-(this.d/2))*-1){
            //back? face
            moddedtgs.push(0,1,4, 1,4,5);
        }else if(playerZ<(this.z+(this.d/2))*-1){
            //front? face
            moddedtgs.push(2,3,6, 3,6,7);
        }

        return moddedtgs;
    }
    get distance(){
        this.dista = Math.sqrt((((this.x*-1) - playerX)*((this.x*-1) - playerX))+
                               (((this.y*-1) - playerY)*((this.y*-1) - playerY))+
                               (((this.z*-1) - playerZ)*((this.z*-1) - playerZ)));
        return this.dista;
    }
    set rotateXY(setrot){
        this.rXY = setrot*(pi/180);
        for(var i=0;i<this.pnts.length;i+=3){
            let xdist = this.pnts[i+0]-this.x;
            let zdist = this.pnts[i+1]-this.y;
            this.pnts[i+0] = ((Math.cos(this.rXY)*xdist)-(Math.sin(this.rXY)*zdist))+this.x;
            this.pnts[i+1] = ((Math.cos(this.rXY)*zdist)+(Math.sin(this.rXY)*xdist))+this.y;
            //    document.getElementById("fps").innerHTML += xdist+" "+zdist+" "+this.pnts[i]+" "+this.pnts[i+2]+"<br>"
        }
    }
    set rotateXZ(setrot){
        this.rXZ = setrot*(pi/180);
        for(var i=0;i<this.pnts.length;i+=3){
            let xdist = this.pnts[i+0]-this.x;
            let zdist = this.pnts[i+2]-this.z;
            this.pnts[i+0] = ((Math.cos(this.rXZ)*xdist)-(Math.sin(this.rXZ)*zdist))+this.x;
            this.pnts[i+2] = ((Math.cos(this.rXZ)*zdist)+(Math.sin(this.rXZ)*xdist))+this.z;
            //    document.getElementById("fps").innerHTML += xdist+" "+zdist+" "+this.pnts[i]+" "+this.pnts[i+2]+"<br>"
        }
    }
    set rotateYZ(setrot){
        this.rYZ = setrot*(pi/180);
        for(var i=0;i<this.pnts.length;i+=3){
            let xdist = this.pnts[i+2]-this.z;
            let zdist = this.pnts[i+1]-this.y;
            this.pnts[i+2] = ((Math.cos(this.rYZ)*xdist)-(Math.sin(this.rYZ)*zdist))+this.z;
            this.pnts[i+1] = ((Math.cos(this.rYZ)*zdist)+(Math.sin(this.rYZ)*xdist))+this.y;
            //    document.getElementById("fps").innerHTML += xdist+" "+zdist+" "+this.pnts[i]+" "+this.pnts[i+2]+"<br>"
        }
    }
    get getX(){
        return this.x;
    }
    get getY(){
        return this.y;
    }
    get getZ(){
        return this.z;
    }
}
class model {
    constructor(x, y, z, triangles, points, color, withtheplayer){
        this.x = x; this.y = y; this.z = z;
        this.tgls = triangles; this.pnts = points; this.c = color;
        if(withtheplayer==0){boxes.push(this);}else if(withtheplayer==1){withplayer.push(this);boxes.push(this);}else if(withtheplayer==2){wplaynorot.push(this);this.x=0;this.y=0;this.z=0;}else if(withtheplayer==3){withplayer.push(this);wplaynorot.push(this);this.x=0;this.y=0;this.z=0;}
    }
    get points(){return this.pnts;}
    get color(){
        return this.c;
    }
    get moddedtgls(){
        return this.tgls;
    }
    get distance(){
        this.dista = Math.sqrt((((this.x*-1) - playerX)*((this.x*-1) - playerX))+
                               (((this.y*-1) - playerY)*((this.y*-1) - playerY))+
                               (((this.z*-1) - playerZ)*((this.z*-1) - playerZ)));
        return this.dista;
    }
    set rotateXY(setrot){
        this.rXY = setrot*(pi/180);
        for(var i=0;i<this.pnts.length;i+=3){
            let xdist = this.pnts[i+0]-this.x;
            let zdist = this.pnts[i+1]-this.y;
            this.pnts[i+0] = ((Math.cos(this.rXY)*xdist)-(Math.sin(this.rXY)*zdist))+this.x;
            this.pnts[i+1] = ((Math.cos(this.rXY)*zdist)+(Math.sin(this.rXY)*xdist))+this.y;
            //    document.getElementById("fps").innerHTML += xdist+" "+zdist+" "+this.pnts[i]+" "+this.pnts[i+2]+"<br>"
        }
    }
    set rotateXZ(setrot){
        this.rXZ = setrot*(pi/180);
        for(var i=0;i<this.pnts.length;i+=3){
            let xdist = this.pnts[i+0]-(this.x-playerX);
            let zdist = this.pnts[i+2]-(this.z-playerZ);
            this.pnts[i+0] = ((Math.cos(this.rXZ)*xdist)-(Math.sin(this.rXZ)*zdist))+(this.x-playerX);
            this.pnts[i+2] = ((Math.cos(this.rXZ)*zdist)+(Math.sin(this.rXZ)*xdist))+(this.z-playerZ);
              //  document.getElementById("tes").innerHTML += this.x
        }
    }
    set rotateYZ(setrot){
        this.rYZ = setrot*(pi/180);
        for(var i=0;i<this.pnts.length;i+=3){
            let xdist = this.pnts[i+2]-this.z;
            let zdist = this.pnts[i+1]-this.y;
            this.pnts[i+2] = ((Math.cos(this.rYZ)*xdist)-(Math.sin(this.rYZ)*zdist))+this.z;
            this.pnts[i+1] = ((Math.cos(this.rYZ)*zdist)+(Math.sin(this.rYZ)*xdist))+this.y;
            //    document.getElementById("fps").innerHTML += xdist+" "+zdist+" "+this.pnts[i]+" "+this.pnts[i+2]+"<br>"
        }
    }
    get getX(){
        return this.x;
    }
    get getY(){
        return this.y;
    }
    get getZ(){
        return this.z;
    }
}
//some things
let forward, back, left, right;
//this might be confusing seeing above, but this is initializing the
//player coordinates. The coordinates are later set to the spawn area
//with the setCamPos function.
let playerX = 0, playerY = 0, playerZ = 0;
let rotUp = false, rotDown = false;
let vertAngle = pi*2
var cnv = document.getElementById("cnv"), ctx = cnv.getContext("2d");
cnv.width = window.innerWidth;  cnv.height = window.innerHeight;
let lasttimeupdate = Date.now();
let timedifference;
//this is here when the game would start to set the inital points
setCamPos(playerXspawn, playerYspawn, playerZspawn);
update();
//function to make a mass of smaller boxes, for whatever reason
function massBox(firstx, firsty, firstz, xdim, ydim, zdim, xval, yval, zval, rotaXY, rotaYZ, rotaXZ, bcolor, corp, sep){
    let xangle = 1; let yangle = 1; let zangle = 1;
    if(rotaXZ!=0){xangle = Math.cos(rotaXZ*(pi/180));}
    if(rotaYZ!=0){yangle = Math.sin(rotaYZ*(pi/180));}
    if(rotaXY!=0){zangle = Math.sin(rotaXY*(pi/180));}
    for(var x=0;x<xval;x++){
        for(var y=0;y<yval;y++){
            for(var z=0;z<zval;z++){
                new box(firstx+(xdim*x*xangle),firsty+(ydim*y*yangle),firstz+(zdim*z*zangle),xdim,ydim,zdim,rotaXY,rotaYZ,rotaXZ,bcolor,corp,sep);
            }
        }
    }
}
function massBox2c(firstx, firsty, firstz, xdim, ydim, zdim, xval, yval, zval, rotaXY, rotaYZ, rotaXZ, bcolor, colorlen, corp, sep){
    let xangle = 1; let yangle = 1; let zangle = 1;
    let i = 0; 
    if(rotaXZ!=0){xangle = Math.cos(rotaXZ*(pi/180));}
    if(rotaYZ!=0){yangle = Math.sin(rotaYZ*(pi/180));}
    if(rotaXY!=0){zangle = Math.sin(rotaXY*(pi/180));}
    for(var x=0;x<xval;x++){
        for(var y=0;y<yval;y++){
            for(var z=0;z<zval;z++){
                new box(firstx+(xdim*x*xangle),firsty+(ydim*y*yangle),firstz+(zdim*z*zangle),xdim,ydim,zdim,rotaXY,rotaYZ,rotaXZ,bcolor[i%colorlen],corp,sep);
                i++;
            }
        }
    }
}
let zcount = 0;
function update() {
    // test(Mouse.x+" "+Mouse.y)
    document.getElementById("p").style.opacity=0;
    cnv.width = window.innerWidth;  cnv.height = window.innerHeight;
    if(Key.isDown(Key.rotateLeft)){t-=camRotSpeed;}//for(var i=0;i<wplaynorot.length;i++){wplaynorot[i].rotateXZ = 5;}}
    if(Key.isDown(Key.rotateRight)){t+=camRotSpeed;}//for(var i=0;i<wplaynorot.length;i++){wplaynorot[i].rotateXZ = -5;}}
    if(Key.isDown(Key.rotateUp)&&!udlook){vertAngle+=camRotSpeed;}
    if(Key.isDown(Key.rotateDown)&&!udlook){vertAngle-=camRotSpeed;}
    if(Key.isDown(Key.r)){playerY+=playerSpeedCurrent;for(var i=0;i<withplayer.length;i++){for(var j=1;j<boxes[i].pnts.length;j+=3){withplayer[i].pnts[j]-=playerSpeedCurrent;}withplayer[i].y-=playerSpeedCurrent;}}
    if(Key.isDown(Key.f)){playerY-=playerSpeedCurrent;for(var i=0;i<withplayer.length;i++){for(var j=1;j<boxes[i].pnts.length;j+=3){withplayer[i].pnts[j]+=playerSpeedCurrent;}withplayer[i].y+=playerSpeedCurrent;}}
    if(Key.isDown(Key.sprint)){playerSpeedCurrent = playerSpeedFinal*sprintMod}else{playerSpeedCurrent = playerSpeedFinal}
    //TODO: Add crouch
    if(Key.isDown(Key.crouch)){}

    if(Key.isDown(Key.fovUp)){fov+=10;}
    if(Key.isDown(Key.fovDown)){fov-=10;}//reverse of what you'd think
    if(Key.isDown(Key.forward)){forward=true;}else{forward=false;}
    if(Key.isDown(Key.backward)){back=true;}else{back=false;}
    if(Key.isDown(Key.left)){left=true;}else{left=false;}
    if(Key.isDown(Key.right)){right=true;}else{right=false;}

    if(Key.isDown(Key.f2)){jitter(0.5)}
    if(Key.isDown(Key.f3)){shatter();}
    if(Key.isDown(Key.u)){for(var i=0;i<boxes.length;i++){boxes[i].rotateXY = 11;}}
    if(Key.isDown(Key.i)){for(var i=0;i<boxes.length;i++){boxes[i].rotateXY = -11;}}
    if(Key.isDown(Key.j)){for(var i=0;i<boxes.length;i++){boxes[i].rotateXZ = 5;}}
    if(Key.isDown(Key.k)){for(var i=0;i<boxes.length;i++){boxes[i].rotateXZ = -5;}}
    if(Key.isDown(Key.n)){for(var i=0;i<boxes.length;i++){boxes[i].rotateYZ = 11;}}
    if(Key.isDown(Key.m)){for(var i=0;i<boxes.length;i++){boxes[i].rotateYZ = -11;}}

    if((Key.isDown(Key.leftBracket)||Key.isDown(Key.leftSquare))&&!siT){strokeit=!strokeit;siT=true;}
    if((Key.isDown(Key.rightBracket)||Key.isDown(Key.rightSquare))&&!fiT){fillit=!fillit;fiT=true;}
    if(!(Key.isDown(Key.leftBracket)||Key.isDown(Key.leftSquare))&&siT){siT=false;}
    if(!(Key.isDown(Key.rightBracket)||Key.isDown(Key.rightSquare))&&fiT){fiT=false;}

    let move = movementXZ(left,right,forward,back,(t*(180/pi)),playerSpeedCurrent);
    //TODO: add collision
    playerX += move[0]; playerZ += move[1];
    console.log(Key.pressed);
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<boxes[i].pnts.length;j+=3){
            boxes[i].pnts[j]+=move[0];
        }
        for(var j=2;j<boxes[i].pnts.length;j+=3){
            boxes[i].pnts[j]+=move[1];
        }
    }
    for(var i=0;i<withplayer.length;i++){
        for(var j=0;j<boxes[i].pnts.length;j+=3){
            withplayer[i].pnts[j]-=move[0];
        }
        for(var j=2;j<boxes[i].pnts.length;j+=3){
            withplayer[i].pnts[j]-=move[1];
        }
        withplayer[i].x-=move[0];
        withplayer[i].z-=move[1];
    }
    for(var i=0;i<wplaynorot.length;i++){
        for(var j=0;j<boxes[i].pnts.length;j+=3){
            wplaynorot[i].pnts[j]+=move[0];
        }
        for(var j=2;j<boxes[i].pnts.length;j+=3){
            wplaynorot[i].pnts[j]+=move[1];
        }
        wplaynorot[i].x = 0;
        wplaynorot[i].z = 0;
    }
    //weapon I guess? for now it's just the stick
    //TODO: make this able to be whatever box object
    // if(stickattack[0]){
    //     if(Mouse.left){
    //         stickattack[0] = false;
    //         stickattack[1] = 1;
    //         stickattack[2] = false;
    //     }
    // }else if(stickattack[1]!=0){
    //     if(stickattack[1]<stickattack[4]&&!stickattack[2]){
    //         stick.rotateYZ = stickattack[3];
    //         stickattack[1]++;
    //     }else if(stickattack[1]>0&&stickattack[2]){
    //         stick.rotateYZ = -stickattack[3];
    //         stickattack[1]--;
    //     }else{
    //         stickattack[1]--;
    //         stickattack[2] = true;
    //     }
    // }
    // if(!stickattack[0]&&stickattack[1]==0){
    //     stickattack[0] = true;
    // }
    var s=Math.sin(t), c=Math.cos(t);
    let vertSine = Math.sin(vertAngle);
    let vertCos = Math.cos(vertAngle);
    //1a, 1c, 3a & 3c: keep, sine and cosine (no idea why)
    //3d: basically 3rd person camera distance
    //3b: vertical fov maybe?
    //2b: stretches height of box
    //2d: height of box (negative box up, positive box down)
    //1b, 2a & 2c: skew box (keep at 0)
    //1d: move box left/right (keep 0)
    //       1 a b  c d 2 a b c d       3 a b c d
    // var mat = [c,0,-s,0,  0,1,(vertAngle-(window.innerHeight/2))/1000,playerY,  s,(vertAngle-(window.innerHeight/2))/-1000,c,0 ,0];
    var mat = [c,0,-s,0,  0,1,1.4*vertSine,playerY,  s,0,c,0];
    ctx.clearRect(0, 0, cnv.width, cnv.height);
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0,0,window.innerWidth,window.innerHeight)
    // let imageData = ctx.getImageData(0,0,window.innerWidth,window.innerHeight);
    //ordered clones boxes
    let ordered = [];
    for(var i=0;i<boxes.length;i++){
        ordered.push(boxes[i].distance);
    }
    //boxesdist is a clone of ordered at this point
    let boxesdist = [];
    for(var i=0;i<ordered.length;i++){
        boxesdist.push(ordered[i]);
    }
    //ordered sorts numerically
    ordered.sort(function(a, b) {
        return a - b;
    });
    //WELL THAT TOOK LONG ENOUGH
    //THIS MAKES THE Z-INDEXING WORK I HAVE NO IDEA HOW WHAT THE HECK
    ordered.reverse();
    //UPDATE: I don't know what my code is doing anymore
    //now boxesdist is still in the order of boxes
    //but ordered is sorted by distance
    //sort things
    let ordboxes = [];
    for(var i=0;i<ordered.length;i++){
        for(var j=0;j<ordered.length;j++){
            if(ordered[i]==boxesdist[j]&&!ordboxes.includes(j)){//double value protection
                ordboxes.push(j);
                break;
            }
        }
    }
    let moddedboxes = [];
    //sets the moddedboxes list to boxes but in the order of ordboxes
    for(var i=0;i<ordered.length;i++){
        moddedboxes.push(boxes[ordboxes[i]]);
    }
    zbuffer = [];
    for(var i=0;i<cnv.height;i++){
        zbuffer[i] = new Array(cnv.width).fill(Number.MAX_VALUE)
    }
    //draws the boxes, the further in the list the closer to the camera it has to be
    for(var i=0;i<ordered.length;i++){
        draw(moddedboxes[i].points, moddedboxes[i].moddedtgls, mat, moddedboxes[i].color, moddedboxes[i]);//[0,1,2, 5,1,2, 1,0,5, 0,2,5]
    }
    //stick drawing, keeps stick from clipping
    // for(var i=0;i<wplaynorot.length;i++){
    //     var sweapon=Math.sin(0), cweapon=Math.cos(0);
    //     draw(wplaynorot[i].points, wplaynorot[i].tgls, [cweapon,0,-sweapon,0,  0,1,0,playerY,  sweapon,0,cweapon,0, 1], wplaynorot[i].color, wplaynorot[i]);
    // }
    //set coo text to coordinates
    document.getElementById("coo").innerHTML = "X: "+Math.floor(playerX*100)/100+" Y: "+Math.floor(playerY*100)/100+" Z: "+Math.floor(playerZ*100)/100+"<br>Angle: "+t*(180/pi)+"<br>FOV: "+fov;
    // ctx.drawImage(cnv, 0.5, 0.5);
    if(!document.hasFocus()/*||document.pointerLockElement==null*/){paused = true;}
    if(!paused){
        window.requestAnimationFrame(update);
    }else{
        pause();
    }
    frames();
}
let pausedelay = false;
function pause(){
    document.getElementById("p").style.opacity=1;
    frames();
    if(Key.isUp(Key.escape)){pausedelay = true;}
    if(Key.isDown(Key.backtick)&&pausedelay){
        paused = false;
        pausedelay = false;
        togglePointerLock();
        window.requestAnimationFrame(update());
    }else{
        window.requestAnimationFrame(pause());
    }
}
function frames(){
    //Frame counter, i think its something with delta time?
    timedifference = (Date.now() - lasttimeupdate);
    var realfr = Math.floor(1000/timedifference);
    while(timedifference<(1000/maxframerate)){timedifference = (Date.now() - lasttimeupdate);}
    lasttimeupdate = Date.now();
    //console.log(temptime);
    var framerate = Math.floor(1000/(timedifference));
    document.getElementById("fps").textContent = "Visible: "+framerate+" / Max: "+maxframerate+" / Actual: "+realfr;
}
function draw(ps, ts, m, C, box) {
    for(var i=0; i<ts.length; i+=3) {
        var p0 = ts[i]*3, p1 = ts[i+1]*3, p2=ts[i+2]*3;
        var a = vertexShader(ps[p0], ps[p0+1], ps[p0+2], m);
        var b = vertexShader(ps[p1], ps[p1+1], ps[p1+2], m);
        var c = vertexShader(ps[p2], ps[p2+1], ps[p2+2], m);
        fragmentShader(a,b,c, C, box, m);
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
function fragmentShader(a,b,c, C, box, m) { 
    var mz=Math.min(a[2],b[2],c[2]);  if(mz<0.01) { return; }
    var rec = (window.innerWidth/2);//where camera is x axis
    var kne = (window.innerHeight/2);
    if(!m[12]){
        // kne = vertAngle//(window.innerHeight/2);//where camera is y axis (currently both of these are centered)
    }
    var x0=rec+fov*a[0]/a[2], y0=kne+fov*a[1]/a[2];  
    var x1=rec+fov*b[0]/b[2], y1=kne+fov*b[1]/b[2]; 
    var x2=rec+fov*c[0]/c[2], y2=kne+fov*c[1]/c[2];
    // if((x0<0&&x1<0&&x2<0)||(x0>window.innerWidth&&x1>window.innerWidth&&x2>window.innerWidth)){
    //     return;
    // }
    // if((y0<0&&y1<0&&y2<0)||(y0>window.innerHeight&&y1>window.innerHeight&&y2>window.innerHeight)){
    //     return;
    // }
    // we should loop through all pixels of a 2D triangle ...
    // but we just stroke its outline
    ctx.beginPath();
    ctx.moveTo(x0,y0);  ctx.lineTo(x1,y1);  ctx.lineTo(x2,y2);  ctx.lineTo(x0,y0);

    // for(var i=Math.min(x0,x1,x2);i<Math.max(x0,x1,x2);i++){
    //     for(var j=Math.min(y0,y1,y2);j<Math.max(y0,y1,y2);j++){
    //         // if(ctx.isPointInPath(i,j)){
    //             // let zAtPoint = Math.random()*100;
    //             // if(zAtPoint<zbuffer[i][j]/*[0]*/){
    //             //     zbuffer[i][j]/*[0]*/ = zAtPoint;
    //             // }
    //         // }
    //     }   
    // }
    //REMOVE FOR ACTUAL
    if(strokeit){
        ctx.strokeStyle = "#000000"
        // ctx.stroke();
    }else if(C.substring(0,4)=="rgba"&&C.substring(C.lastIndexOf(",")+1,C.indexOf(")"))!=1 ){
        //transparency, so just don't
    }else{
        ctx.strokeStyle = C;
        // ctx.stroke();
    }
    //ctx.stroke();


    let lightdist = 20;
    let ldminus = 4;
    let good = ((Math.sqrt((a[0]*a[0])+(a[1]*a[1])+(a[2]*a[2])))+(Math.sqrt((b[0]*b[0])+(b[1]*b[1])+(b[2]*b[2])))+(Math.sqrt((c[0]*c[0])+(c[1]*c[1])+(c[2]*c[2]))))/3;
    if(false){
        ctx.fillStyle = C;
        ctx.strokeStyle = C;
    }else if(C=="rgb(0,150,0)"&&good>lightdist){
        ctx.fillStyle = C;  
        ctx.strokeStyle = C;
    }else if(C=="rgb(0,150,0)"&&good<=lightdist){
        ctx.fillStyle = "rgb(0,"+(255-good*(105/lightdist))+",0)";
        ctx.strokeStyle = "rgb(0,"+(255-good*(105/lightdist))+",0)";
    }else{
        ctx.fillStyle = "rgb(100,0,0)";
    }
    if(strokeit){
        ctx.strokeStyle = "#000000"
    }else if(C.substring(0,4)=="rgba"&&C.substring(C.lastIndexOf(",")+1,C.indexOf(")"))!=1 ){
        //transparency, so just don't
    }
    ctx.stroke();



    //at mouse position
    if(ctx.isPointInPath(Mouse.x,Mouse.y)&&Mouse.left){
        test(box.color);
    }
    //center of screen
    // if(ctx.isPointInPath(window.innerWidth/2,window.innerHeight/2)){
    //     test(box.color);
    // }
    // test(Mouse.x+" "+Mouse.y)
    if(fillit){
        ctx.fill();
    }
    ctx.closePath();
}
function shatter(){
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<boxes[i].pnts.length;j+=3){
            let thedist = Math.sqrt((((boxes[i].pnts[j+0]*-1) - playerX)*((boxes[i].pnts[j+0]*-1) - playerX))+
                                    (((boxes[i].pnts[j+1]*-1) - playerY)*((boxes[i].pnts[j+1]*-1) - playerY))+
                                    (((boxes[i].pnts[j+2]*-1) - playerZ)*((boxes[i].pnts[j+2]*-1) - playerZ)));
            let mz = Math.sin((t*(180/pi))*(pi/180))*thedist;
            let mx = Math.cos((t*(180/pi))*(pi/180))*thedist;
            let xzdis = Math.sqrt((mx*mx)+(mz*mz));
            vertAngle += camRotSpeed;
            let xmove = 0;
            let ymove = Math.sin((vertAngle*(180/pi))*(pi/180))*xzdis;
            let zmove = Math.cos((vertAngle*(180/pi))*(pi/180))*xzdis;
            boxes[i].pnts[j+0]+=xmove;//e q u a l   s p a c e s
            boxes[i].pnts[j+1]+=ymove;
            boxes[i].pnts[j+2]-=zmove;
        }
    }
}
function jitter(dist){
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<boxes[i].pnts.length;j+=3){
            let thedist = Math.sqrt((((boxes[i].pnts[j+0]*-1) - playerX)*((boxes[i].pnts[j+0]*-1) - playerX))+
                                    (((boxes[i].pnts[j+1]*-1) - playerY)*((boxes[i].pnts[j+1]*-1) - playerY))+
                                    (((boxes[i].pnts[j+2]*-1) - playerZ)*((boxes[i].pnts[j+2]*-1) - playerZ)));
            let mz = Math.sin((t*(180/pi))*(pi/180))*camRotSpeed*dist;
            let mx = Math.cos((t*(180/pi))*(pi/180))*camRotSpeed*dist;
            let xzdis = Math.sqrt((mx*mx)+(mz*mz));
            vertAngle += camRotSpeed;
            let xmove = 0;
            let ymove = Math.sin((vertAngle*(180/pi))*(pi/180))*xzdis;
            let zmove = Math.cos((vertAngle*(180/pi))*(pi/180))*xzdis;
            boxes[i].pnts[j+0]+=xmove;//e q u a l   s p a c e s
            boxes[i].pnts[j+1]+=ymove;
            boxes[i].pnts[j+2]-=zmove;
        }
    }
}
//TODO: rework this to just return the list based on the angle input (use for future camera pitch)
function movementXZ(l,r,u,d,angle,speed){
    returnlist = [0,0];
    if(!l&&!r&&!u&&!d){return [0,0];}
    //if((l&&r&&!u&&!d)||(u&&d&&!l&&!r)){return [0,0];}
    //invert angle
    angle=(angle+180+(180-2*angle))%360;
    //THE BLOODY THING'S IN RADIANS
    let mz = Math.sin(angle*(pi/180))*speed;//this outputs the z motion I think
    let mx = Math.cos(angle*(pi/180))*speed;//should be the x motion
    if(u&&!d){returnlist[0] += mz; returnlist[1] += mx*-1;}
    if(d&&!u){returnlist[0] += mz*-1; returnlist[1] += mx;}
    if(l&&!r){returnlist[0] += mx; returnlist[1] += mz;}
    if(r&&!l){returnlist[0] += mx*-1; returnlist[1] += mz*-1;}
    //if(d&&u&&r){returnlist = returnlist[0] += mx*-1; returnlist[1] += mz*-1;}
    //if(d&&u&&l){returnlist = returnlist[0] += mx; returnlist[1] += mz;}
    return returnlist;
}
//sets to default when resizing
function resizeFOV(){
    fov = 647*(window.innerHeight/647);
}
//testing utility function
function test(text){
    document.getElementById("tes").innerHTML += text;
}
function testset(text){
    document.getElementById("tes").innerHTML = text;
}
