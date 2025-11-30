let MSERVICE;
let kitty1, kitty2, kitty3;
let starry1;
let starSize = 0;
let kitty1Size = 0;
let kitty2Size = 0;
let kitty3Size = 0;
let fft;
let amp;
let angle1 = 0;
let angle2 = 0;
let hue = 0;

function preload() {
  
  kitty1 = loadImage("dancekittey.gif");
  kitty2 = loadImage("punchkittey.gif");
  kitty3 = loadImage("bopkittey.gif");
  starry1 = loadImage("star.png");
  MSERVICE = loadSound('standchance.mp3');
 
}

function setup() {
  createCanvas(400, 400);
  colorMode(HSB, 360, 100, 100); 
  noStroke();
  angleMode(DEGREES);
  imageMode(CENTER);

  fft=new p5.FFT();
  amp = new p5.Amplitude();
 
}

function draw() {
  background(hue, 40, 100);
  hue += 0.3; 
  if (hue > 360) {
    hue = 0;
  }

   fft.analyze();
   level=amp.getLevel(); 
   
   let treble = fft.getEnergy('treble');
   let bass = fft.getEnergy("bass");     
   let mid = fft.getEnergy("mid");      

  kitty1Size = map(level, 0, 1, 10, 200);
  starSize = map(bass, 0, 250, 10, 90);
  kitty2Size = map(treble, 0, 1, 0, 1);
  kitty3Size = map(mid, 0, 1, 0, 1);
  

 // images
   push();
   translate(200, 180);
   image(kitty1, 0, 0, 150, kitty1Size * 2);
   pop();

    push();
    translate(90, 300);
    rotate(angle1);
    angle1 += 0.4;
    image(starry1, 0, 0, starSize * 2, starSize * 2);
    pop();
    
    push();
    translate(310, 90);
    rotate(angle2);
    angle2 -= 0.4;
    image(starry1, 0, 0, starSize * 2, starSize * 2);
    pop();


    push();
    tint(255, 0.37);
    scale(.7);
    image(kitty2, 90, 90, kitty2Size + 0.5, kitty2Size);
    pop();

    push()
    tint(255, 0.38);
    scale(0.3)
    image(kitty3, 1050, 1140, 450, kitty3Size * 2);
    pop()

}

function mousePressed() {
    if (MSERVICE.isPlaying()) {
    MSERVICE.pause();
    isPlaying = false;
  } else {
    MSERVICE.play();
    isPlaying = true;
  }
}