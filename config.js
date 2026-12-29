/* ===== ALL THE WRITTEN DETAILS ARE HERE. Edit the text between the quotes. ===== */
const CONFIG={
  groom:"Mohit", bride:"Simita",
  hashtag:"#SIMIkaमोह",
  dates:"18th – 19th January 2027",

  temple:["Waheguru Ji Ka Khalsa","Waheguru Ji Ki Fateh"],
  templeLine:"With the blessings of Waheguru, our celebrations begin",

  countdown:{to:"2027-01-19T17:00:00+05:30", title:"Counting down to forever", done:"The celebrations have begun!"},

  godNames:["|| Waheguru Ji ||","|| Satnam Sakhi ||","|| Shri Ganeshaya Namah ||"],
  shloka:["Vakratunda Mahakaya","Suryakoti Samaprabha |","Nirvighnam Kuru Me Deva","Sarva Karyeshu Sarvada ||"],
  shlokaMeaning:"O Lord Ganesha, radiant as a million suns, may all we begin be free of obstacles, always.",

  inviteTop:"We cordially invite you to the wedding celebrations of",
  brideParents:["D/o Mrs. Rekha Mohanlal Sadhwani","& Mr. Mohanlal Kaniyalal Sadhwani","(Surat)"],
  groomParents:["S/o Mrs. Harsha Deepak Lulla","& Mr. Deepak Udhavdas Lulla"],

  venue:"Orbit 99",
  mapUrl:"https://maps.google.com/?ftid=0x395fd11c8df24aa3:0xe499cfc21ad4cc95",          // paste the Google Maps link of the venue here: the MAP buttons then appear

  /* photo = the first picture on that page, more = the pictures that follow it
     (head = how far down the picture the top of the head is, at = where that goes on the page;
     a picture without head is a cut-out, placed in front of the painted mandap),
     mins = length used for the calendar entry */
  events:[
    {title:"Carnival", line:"Games, giggles & a whole lot of colour", day:"Monday", dd:"18", month:"January 2027", time:"12:30 PM", start:"2027-01-18T12:30:00+05:30", mins:180, theme:"Pastel Hues", photo:"images/carnival5.jpg", head:.13, at:.245, more:[{photo:"images/carnival6.jpg", head:.227, at:.25}], note:"Before the vows, come be children with us again. Laugh loudly, play freely, and help us begin with joy.", fx:"pastel"},
    {title:"Sangeet", line:"DJ Gala Night", day:"Monday", dd:"18", month:"January 2027", time:"7:30 PM", start:"2027-01-18T19:30:00+05:30", mins:240, theme:"Glitz & Glam", photo:"images/sangeet5.jpg", head:.235, at:.25, more:[{photo:"images/sangeet6.jpg", head:.215, at:.255}], note:"Every song tonight carries a piece of our story. Come sing it, dance it, and keep the night awake with us.", fx:"gold", night:true},
    {title:"Dikh", line:"Wrapped in his family's blessings, a son becomes a groom.", day:"Tuesday", dd:"19", month:"January 2027", time:"1:00 PM", start:"2027-01-19T13:00:00+05:30", mins:60, theme:"", photo:"images/dikh5.jpg", head:.17, at:.215, more:[{photo:"images/baraat6.jpg", head:.137, at:.215, fade:.13},{photo:"images/dikh7.jpg", head:.213, at:.215, fade:.185}], note:"", fx:"ivory"},
    {title:"Baraat", line:"Come dance with the groom", day:"Tuesday", dd:"19", month:"January 2027", time:"3:00 PM", start:"2027-01-19T15:00:00+05:30", mins:120, theme:"Traditional Royal Glam", photo:"images/baraat4.jpg", head:.18, at:.24, more:[{photo:"images/baraat5.jpg", head:.185, at:.25}], note:"With dhol in the air and family all around, he walks towards the one his heart already chose.", fx:"marigold", night:true},
    {title:"Wedlock", line:"Two hands, one promise", day:"Tuesday", dd:"19", month:"January 2027", time:"5:00 PM", after:"Followed by Reception", start:"2027-01-19T17:00:00+05:30", mins:240, theme:"", photo:"images/hastmelap.webp", more:[{photo:"images/wedlock2.jpg", head:.262, at:.25},{photo:"images/wedlock3.webp", fit:{w:1.08,h:.43,b:.665}}], note:"Her hand in his, and all of you around us. This is the moment we will remember all our lives.", fx:"rose", night:true}
  ],

  blessingsTitle:"With the blessings of",
  blessings:[
    ["Late Smt. Hardevi Udhavdas Lulla","Late Shri Udhavdas Vishandas Lulla"]
  ],
  rsvpTitle:"RSVP",
  rsvp:["Jay Khodiyar Imitation"], rsvpCity:"(Vadodara)",
  specialTitle:"Special invite from",
  special:["Dipen Kumar Mulani","Manisha Mulani","Little Princess Saanvi Mulani"],
  awaiting:"Awaiting your gracious presence",
  families:"Lulla & Sadhwani Family",

  credit:{top:"Created by", logo:"images/3085.webp", name:"3085 by Siya Kachhwani", phone:"+91 98798 10568", email:"3085.siyak@gmail.com"},

  music:"images/song.m4a"   // Mangal Rang; if this file is missing, a soft built-in melody plays
};
