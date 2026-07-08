class Tface {
    constructor(x1,y1,z1,x2,y2,z2,x3,y3,z3,color){
        this.pnts = [x1,y1,z1,x2,y2,z2,x3,y3,z3]
        this.tgls = [0,1,2];
    }
    get points(){return this.pnts;}
    get triangles(){return this.tgls;}
    get color(){return this.c;}
    get moddedtgls(){return this.tgls;}
    get distance(){
        return Math.max(Math.sqrt((x1*x1)+(y1*y1)+(z1*z1)),Math.sqrt((x2*x2)+(y2*y2)+(z2*z2)),Math.sqrt((x3*x3)+(y3*y3)+(z3*z3)))
    }
}



    let trias = [];
    for(var i=0;i<boxes.length;i++){
        for(var j=0;j<boxes[i].moddedtgls.length;j+=3){
            trias.push(new Tface((boxes[i].points[boxes[i].moddedtgls[j]]*3),(boxes[i].points[boxes[i].moddedtgls[j]]*3)+1,(boxes[i].points[boxes[i].moddedtgls[j]]*3)+2,(boxes[i].points[boxes[i].moddedtgls[j+1]]*3),(boxes[i].points[boxes[i].moddedtgls[j+1]]*3)+1,(boxes[i].points[boxes[i].moddedtgls[j+1]]*3)+2,(boxes[i].points[boxes[i].moddedtgls[j+2]]*3),(boxes[i].points[boxes[i].moddedtgls[j+2]]*3)+1,(boxes[i].points[boxes[i].moddedtgls[j+2]]*3)+2))
        }
    }
    
    let ordered = [];
    for(var i=0;i<trias.length;i++){
        ordered.push(trias[i].distance);
    }
    //triasdist is a clone of ordered at this point
    let triasdist = [];
    for(var i=0;i<ordered.length;i++){
        triasdist.push(ordered[i]);
    }
    //ordered sorts numerically
    ordered.sort(function(a, b) {
        return a - b;
    });
    //WELL THAT TOOK LONG ENOUGH
    //THIS MAKES THE Z-INDEXING WORK I HAVE NO IDEA HOW WHAT THE HECK
    ordered.reverse();
    //UPDATE: I don't know what my code is doing anymore
    //now triasdist is still in the order of trias
    //but ordered is sorted by distance
    //sort things
    let ordtrias = [];
    for(var i=0;i<ordered.length;i++){
        for(var j=0;j<ordered.length;j++){
            if(ordered[i]==triasdist[j]&&!ordtrias.includes(j)){//double value protection
                ordtrias.push(j);
                break;
            }
        }
    }
    let moddedtrias = [];
    //sets the moddedtrias list to trias but in the order of ordtrias
    for(var i=0;i<ordered.length;i++){
        moddedtrias.push(trias[ordtrias[i]]);
    }
    numTrisVisible = 0;
    //draws the trias, the further in the list the closer to the camera it has to be
    // document.getElementById("tes").textContent = box0.getZ
    for(var i=0;i<stars.length;i++){
        draw(stars[i].points, stars[i].moddedtgls, mat, stars[i].color, stars[i]);
    }
    for(var i=0;i<ordered.length;i++){
        draw(moddedtrias[i].points, moddedtrias[i].moddedtgls, mat, moddedtrias[i].color, moddedtrias[i]);
    }
    //stick drawing, keeps stick from clipping
    for(var i=0;i<wplaynorot.length;i++){
        var sweapon=Math.sin(0), cweapon=Math.cos(0);
        draw(wplaynorot[i].points, wplaynorot[i].tgls, [0,0,0], wplaynorot[i].color, wplaynorot[i]);
    }