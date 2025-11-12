function setup() {
  createCanvas(1000, 1000);
  
}




/// have Background and colors change depending on time - will have to move funtions to before background creation///
function draw() {  
 
//geting and setting up dates as funtions to call //  
let Day = day ();
  
// CHANGE THIS LINE TO Month = (?); TO CHANGE TIME///
let Month = month ();
let Year = year ();

let Hour = hour ();
let Minute = minute ();
let Second = second ();
    
  
  
/// drawing background LAST WORKED ON SECTION REASON ITS NOT LOADING /// 
let Month_color_R = [0,155,255,60,155,255,255,255,235,200,255,190,0];
let Month_color_G = [0,155,0,255,0,155,0,255,53,200,150,200,9];
let Month_color_B = [0,255,140,60,155,0,0,0,170,200,0,0,155];




background (Month_color_R[Month],Month_color_G[Month],Month_color_B[Month]);




/// Formating Date And Time For Clock ///  
let myDay = Day
let formattedDay = nf(myDay, 2);

let myMonth = Month
let formattedMonth = nf(myMonth, 2);

  
let myHour = Hour 
let formattedHour = nf(myHour, 2);

let myMinute = Minute 
let formattedMinute = nf(myMinute, 2);
  

let mySecond = Second 
let formattedSecond = nf(mySecond, 2);
  

/// Text Fromating ///
textStyle (BOLD);
textSize (50);
fill (255,255,255);

text ('CLOCK',145,60);

  // display date ///
textSize (60);

fill (0,220,0);
text ( [formattedMonth],40,125);
  
fill (220,0,0);
text ([formattedDay],137,125);

fill (10,10,255);
text ( [Year],230,125);



// display time //
fill (230,230,0)
text ([formattedHour],70,180);
text ([formattedMinute],166,180);
text ([formattedSecond],270,180);

fill (210,210,255)
text ( '/     /',111,125);
text (':     :',140, 175)  
  
///  Moon Phase Stuff  ///
fill (0,0,0)
ellipse (100,45,60,60); 
  
///   6 Circles Inital Draw    ///
fill (0,0,0);
strokeWeight = (0);
ellipse (100,900,80,80);
ellipse (260,900,80,80);
ellipse (420,900,80,80);
ellipse (580,900,80,80);
ellipse (740,900,80,80);
ellipse (900,900,80,80);
  
  
/// Colored Circle Draw ///
/// array stores locations for colored circle ///
let Array1 = [100,260,420,580,740,900];
  
let CL = (-100)  

if (Second > -1) {CL = Array1[0]}
if (Second > 9) {CL = Array1[1]}
if (Second > 19) {CL = Array1[2]}
if (Second > 29) {CL = Array1[3]}
if (Second > 39) {CL = Array1[4]}
if (Second > 49) {CL = Array1[5]}

let CR2 = Month_color_R 
let CG2 = Month_color_G 
let CB2 = Month_color_B 

let CR3 = CR2 + 50
let CG3 = CG2 + 50
let CB3 = CB2 + 50
let CC1 = [255,255,255]; 
if (Second > 30) {let CC1 = [random (0,255),random (0,255), random (0,255)]} 

noStroke ();
fill (CC1)
ellipse ([CL],900,156,156);
  
// Resets Watch When Hour Changes //
  
  
/// Creates Scene ///
  

rect (0,200,1000,600);

let textdisplay = ['Error','January','Febuary','March','April','May','June','July','August','September','October','November','December']; 

textSize (100)
fill (255,255,255)
let Monthdisplay = textdisplay[Month]
text (Monthdisplay,470,130)
strokeWeight = (0);  
  

}