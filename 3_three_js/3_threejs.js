document.addEventListener('DOMContentLoaded', function(event) {
    window.requestAnimationFrame = (function() {
        return window.requestAnimationFrame;
    })();

    function animateScene() {
        requestAnimationFrame(animateScene);

        if(Key.isDown(Key.n)){cube.rotation.z += 0.05}
        if(Key.isDown(Key.m)){cube.rotation.z -= 0.05}
        if(Key.isDown(Key.k)){cube.rotation.y += 0.05}
        if(Key.isDown(Key.j)){cube.rotation.y -= 0.05}
        if(Key.isDown(Key.i)){cube.rotation.x += 0.05}
        if(Key.isDown(Key.u)){cube.rotation.x -= 0.05}
        
        if(Key.isDown(Key.w)){camera.position.z -= 0.5}
        if(Key.isDown(Key.s)){camera.position.z += 0.5}
        if(Key.isDown(Key.q)){camera.position.y -= 0.5}
        if(Key.isDown(Key.e)){camera.position.y += 0.5}
        if(Key.isDown(Key.a)){camera.position.x -= 0.5}
        if(Key.isDown(Key.d)){camera.position.x += 0.5}

        if(Key.isDown(Key.arrowLeft)){camera.rotation.y += 0.05}
        if(Key.isDown(Key.arrowRight)){camera.rotation.y -= 0.05}
        if(Key.isDown(Key.arrowUp)){camera.rotation.x += 0.05}
        if(Key.isDown(Key.arrowDown)){camera.rotation.x -= 0.05}

        renderScene();
    }

    function createCube() {
        var cubeMaterials = [
            new THREE.MeshBasicMaterial({color:0x2173fd}),
            new THREE.MeshBasicMaterial({color:0xd5d918}),
            new THREE.MeshBasicMaterial({color:0xd2dbeb}),
            new THREE.MeshBasicMaterial({color:0xa3a3c6}),
            new THREE.MeshBasicMaterial({color:0xfe6b9f}),
            new THREE.MeshDepthMaterial({color:0x856af9})
        ];

        var cubeMaterial = new THREE.MeshFaceMaterial(cubeMaterials);
        var cubeGeometry = new THREE.CubeGeometry(2, 2, 2);

        cube = new THREE.Mesh(cubeGeometry, cubeMaterial);

        return cube;
    }

    function startScene(cube) {
        document.getElementById("canvas").style.width = window.innerWidth;
        document.getElementById("canvas").style.height = window.innerHeight;
        var canvas = document.getElementById('canvas');
        canvas.style.width = window.innerWidth;  canvas.style.height = window.innerHeight;
        render = new THREE.WebGLRenderer();

        render.setClearColor(0x9999F9, 1);

        var canvasWidth = canvas.getAttribute('width');
        var canvasHeight = canvas.getAttribute('height');
        render.setSize(canvasWidth, canvasHeight);

        canvas.appendChild(render.domElement);

        scene = new THREE.Scene();
        var aspect = canvasWidth / canvasHeight;

        camera = new THREE.PerspectiveCamera(60, aspect);
        camera.position.set(0, 0, 0);
        camera.lookAt(scene.position);
        scene.add(camera);

        cube.position.set(0, 0, -7.0);
        scene.add(cube);
    }

    function renderScene() {
        render.render(scene, camera);
    }

    var cube = createCube();
    startScene(cube);
    
    animateScene();
    renderScene();
    
});
