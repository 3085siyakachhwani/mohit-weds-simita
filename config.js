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

  /* Every event is a set of slides on one shared background (bg).
     The slides before the last describe the event (big = the event name appears on it, say = the words);
     the LAST slide always shows the date, time, venue and theme by itself.
     w = width of the cut-out compared with the screen, top = where the head begins, side = "left"/"right" if the picture is cut there.
     mins = length used for the calendar entry */
  events:[
    {title:"Carnival", day:"Monday", dd:"18", month:"January 2027", time:"12:30 PM", start:"2027-01-18T12:30:00+05:30", mins:180, theme:"Pastel Hues", fx:"pastel", bg:"images/bg-carnival.jpg", slides:[
      {photo:"images/carnival-1.webp", w:1.06, top:.13, side:"right", big:true, line:"Games, giggles & a whole lot of colour", say:"Before the vows, come be children with us again. Laugh loudly, play freely, and help us begin with joy."},
      {photo:"images/carnival-2.webp", w:1.06, top:.118}]},
    {title:"Sangeet", day:"Monday", dd:"18", month:"January 2027", time:"7:30 PM", start:"2027-01-18T19:30:00+05:30", mins:240, theme:"Glitz & Glam", fx:"gold", night:true, bg:"images/bg-sangeet.jpg", slides:[
      {photo:"images/sangeet-1.webp", w:1.05, top:.14, side:"left", big:true, line:"DJ Gala Night", say:"Every song tonight carries a piece of our story. Come sing it, dance it, and keep the night awake with us."},
      {photo:"images/sangeet-2.webp", w:.78, top:.065}]},
    {title:"Dikh", day:"Tuesday", dd:"19", month:"January 2027", time:"1:00 PM", start:"2027-01-19T13:00:00+05:30", mins:60, theme:"", fx:"ivory", bg:"images/bg-dikh.jpg", slides:[
      {photo:"images/dikh-1.webp", w:.76, top:.09, big:true, line:"Wrapped in his family's blessings, a son becomes a groom."},
      {photo:"images/dikh-2.webp", w:.98, top:.1, side:"right", say:"As the saafa is tied, every prayer, every smile and every happy tear is for him."},
      {photo:"images/dikh-3.webp", w:.66, top:.065}]},
    {title:"Baraat", day:"Tuesday", dd:"19", month:"January 2027", time:"3:00 PM", start:"2027-01-19T15:00:00+05:30", mins:120, theme:"Traditional Royal Glam", fx:"marigold", night:true, bg:"images/bg-baraatis.jpg", slides:[
      {photo:"images/baraat-1.webp", w:.95, top:.07, big:true, line:"Come dance with the groom", say:"With dhol in the air and family all around, he walks towards the one his heart already chose."},
      {photo:"images/baraat-2.webp", w:.82, top:.065, side:"right"}]},
    {title:"Wedlock", day:"Tuesday", dd:"19", month:"January 2027", time:"5:00 PM", after:"Followed by Reception", start:"2027-01-19T17:00:00+05:30", mins:240, theme:"", fx:"rose", night:true, bg:"images/wc-hast.jpg", slides:[
      {photo:"images/hastmelap.webp", w:1.24, top:.25, big:true, line:"Two hands, one promise", say:"The moment two hearts, and two families, become one."},
      {photo:"images/wedlock-2.webp", w:1.12, top:.25, say:"Her hand in his, and all of you around us. This is the moment we will remember all our lives."},
      {photo:"images/wedlock3.webp", w:1.02, top:.075}]}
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
