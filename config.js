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

  /* photo = the cut-out picture on that page,
     mins = length used for the calendar entry */
  events:[
    {title:"Carnival", line:"Games, giggles & a whole lot of colour", day:"Monday", dd:"18", month:"January 2027", time:"12:30 PM", start:"2027-01-18T12:30:00+05:30", mins:180, theme:"Pastel Hues", photo:"images/carnival5.jpg", head:.13, at:.245, note:"Before the vows, come be children with us again. Laugh loudly, play freely, and help us begin with joy.", fx:"pastel"},
    {title:"Sangeet", line:"DJ Gala Night", day:"Monday", dd:"18", month:"January 2027", time:"7:30 PM", start:"2027-01-18T19:30:00+05:30", mins:240, theme:"Glitz & Glam", photo:"images/sangeet5.jpg", head:.235, at:.25, note:"Every song tonight carries a piece of our story. Come sing it, dance it, and keep the night awake with us.", fx:"gold", night:true},
    {title:"Dikh", line:"Wrapped in his family's blessings, a son becomes a groom.", day:"Tuesday", dd:"19", month:"January 2027", time:"2:00 PM", start:"2027-01-19T14:00:00+05:30", mins:60, theme:"", photo:"images/dikh4.jpg", head:.262, at:.215, left:true, note:"", fx:"ivory"},
    {title:"Baraat", line:"Come dance with the groom", day:"Tuesday", dd:"19", month:"January 2027", time:"3:00 PM", start:"2027-01-19T15:00:00+05:30", mins:120, theme:"Traditional Royal Glam", photo:"images/baraat4.jpg", head:.18, at:.24, note:"With dhol in the air and family all around, he walks towards the one his heart already chose.", fx:"marigold", night:true},
    {title:"Hastmelap", line:"Two hands, one promise", day:"Tuesday", dd:"19", month:"January 2027", time:"5:00 PM", after:"Followed by Reception", start:"2027-01-19T17:00:00+05:30", mins:240, theme:"", photo:"images/hastmelap.webp", note:"Her hand in his, and all of you around us. This is the moment we will remember all our lives.", fx:"rose", night:true}
  ],

  blessingsTitle:"With the blessings of",
  blessings:[
    ["Late Smt. Hardevi Udhavdas Lulla","Late Shri Udhavdas Vishandas Lulla"],
    ["Late Smt. Meeraben Kaniyalal Sadhwani","Late Shri Kaniyalal Anandram Sadhwani"]
  ],
  rsvpTitle:"RSVP",
  rsvp:["Saraswati Engineering and Developers","Jay Khodiar Imitation"], rsvpCity:"(Vadodara)",
  specialTitle:"Special invite from",
  special:["Dipen Kumar Mulani","Manisha Mulani","Little Princess Sanvi Mulani"],
  awaiting:"Awaiting your gracious presence",
  families:"Lulla & Sadhwani Families",

  credit:{top:"Created by", logo:"images/3085.webp", name:"3085 by Siya Kachhwani", phone:"+91 98798 10568", email:"3085.siyak@gmail.com"},

  music:"images/song.m4a"   // Mangal Rang; if this file is missing, a soft built-in melody plays
};
