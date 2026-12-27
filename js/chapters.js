// Chapter and topic list shown on the home page
const curriculum=[
 {title:"Coffee Fundamentals",bn:"কফির প্রাথমিক জ্ঞান",chapters:[
  {name:"Introduction to Coffee",page:"chapter-1.html",topics:["কফি কী?","কফির ইতিহাস","কফি কীভাবে তৈরি হয়?","Coffee Cherry কী?","Coffee Plant সম্পর্কে ধারণা"]},
  {name:"Types of Coffee Beans",page:"chapter-2.html",topics:["Arabica Coffee","Robusta Coffee","Liberica Coffee","Excelsa Coffee","চার ধরনের কফির পার্থক্য"]},
  {name:"Coffee Processing",page:"chapter-3.html",topics:["Washed Process","Natural Process","Honey Process","Anaerobic Process","Processing-এর কারণে কফির স্বাদের পরিবর্তন"]},
  {name:"Coffee Roasting",page:"chapter-4.html",topics:["Green Coffee Beans","Light Roast","Medium Roast","Dark Roast","Roasting Process","Roast Level অনুযায়ী স্বাদের পার্থক্য"]},
  {name:"Coffee Taste & Aroma",page:"chapter-5.html",topics:["Acidity","Sweetness","Bitterness","Body","Aroma","Aftertaste","Coffee Cupping"]}
 ]},
 {title:"Coffee Equipment",bn:"কফি তৈরির যন্ত্রপাতি পরিচিতি ও ব্যবহার",chapters:[
  {name:"Barista Tools পরিচিতি",page:"chapter-6.html",topics:["Espresso Machine","Coffee Grinder","Portafilter","Tamper","Distributor","Dosing Cup","Milk Pitcher","Knock Box","Digital Scale","Thermometer","Cleaning Brush","WDT Tool","Dosing Funnel","Tamping Mat","Puck Screen","Bottomless Portafilter","Shot Glass","Latte Art Pen","Pitcher Rinser","Group Head Brush","Blind Filter Basket","Barista Cleaning Cloth","Espresso Cleaning Detergent","Grinder Cleaning Brush","Digital Timer","Measuring Jigger","Cupping Spoon"]},
  {name:"Espresso Machine",page:"chapter-7.html",topics:["Espresso Machine কী?","Group Head","Portafilter Basket","Steam Wand","Boiler","Pressure Gauge","Hot Water Outlet","Machine চালু ও বন্ধ করার নিয়ম","Machine Cleaning"]},
  {name:"Coffee Grinder",page:"chapter-8.html",topics:["Coffee Grinder কী?","Grinder কীভাবে কাজ করে?","Burr Grinder","Blade Grinder","Fine Grinding","Medium Grinding","Coarse Grinding","Grind Size Adjustment","Grinder Calibration"]}
 ]},
 {title:"Espresso Mastery",bn:"সবচেয়ে গুরুত্বপূর্ণ পর্ব",chapters:[
  {name:"Espresso Basics",page:"chapter-9.html",topics:["Espresso কী?","Espresso কীভাবে তৈরি হয়?","Single Shot","Double Shot","Espresso Dose","Espresso Yield","Extraction Time","Crema কী?","Brew Ratio"]},
  {name:"Espresso Preparation",page:"chapter-10.html",topics:["Coffee Grinding","Dosing","Distribution","Tamping","Portafilter Locking","Espresso Extraction","Shot Timing","Espresso Serving"]},
  {name:"Espresso Calibration",page:"chapter-11.html",topics:["Coffee Calibration কী?","Grind Size Adjustment","Dose Adjustment","Yield Adjustment","Extraction Time Control","Under Extraction","Over Extraction","Balanced Extraction","Brew Ratio Adjustment"]},
  {name:"Espresso Quality Control",page:"chapter-12.html",topics:["Espresso Taste Testing","Espresso Consistency","Channeling কী?","Uneven Extraction","Espresso Troubleshooting","ভালো Espresso চেনার উপায়","প্রতিদিন Espresso Quality Check"]}
 ]},
 {title:"Milk Science & Steaming",bn:"দুধের বিজ্ঞান ও স্টিমিং",chapters:[
  {name:"Milk Science & Steaming",page:"chapter-13.html",topics:["দুধ কেন ফোম হয় (Protein, Fat, Lactose-এর ভূমিকা)","দুধের ধরন: Whole, Low Fat, Skimmed, Lactose-Free, Soy, Almond, Oat","কোন দুধে ফোম কেমন হয়","Milk Allergy ও নিরাপত্তা","Steam Wand ও Milk Pitcher-এর ব্যবহার (পরিষ্কার করা সহ)","দুধ স্টিম করার ধাপ: Stretching, Texturing, Swirling","Microfoam, Texture ও Temperature","সাধারণ ভুল ও সমাধান"]}
 ]},
 {title:"Coffee Recipes",bn:"কফি ও পানীয়ের রেসিপি",chapters:[
  {name:"Coffee Ratio",page:"chapter-ratio.html",topics:["Ratio কী?","Ratio কেন দরকার?","Ratio কীভাবে বের করবে?","পানি কত লাগবে?","Coffee কত লাগবে?","Espresso Brew Ratio","Filter Coffee Ratio","Iced ও Cold Brew Ratio","Ratio বদলালে কী হয়?","নিজে Practice করো"]},
  {name:"Hot Coffee Recipes",page:"chapter-14.html",topics:["V60","Espresso","Espresso Macchiato","Café Latte","Cappuccino","Spanish Latte","Flat White","Cortado","Americano","Lungo","Mocha","White Mocha","Hot Chocolate","Red Eye","Black Eye","Coffee of the Day","Arabic Coffee","French Press Coffee","Turkish Coffee"]},
  {name:"Cold Coffee Recipes",page:"chapter-15.html",topics:["Iced V60","Iced Latte","Iced Spanish Latte","Iced Americano","Iced Shaken White Mocha","Iced White Mocha","Iced Mocha","Chocolate Frappé","Caramel Frappé","Mocha Frappé","Iced Red Eye","Iced Black Eye","Cold Brew"]},
  {name:"Mojito Recipes",page:"chapter-16.html",topics:["Classic Mojito","Strawberry Mojito","Blackberry Mojito","Blueberry Mojito","Raspberry Mojito","Passion Fruit Mojito"]}
 ]},
 {title:"Practical Training & Final Assessment",bn:"হাতে-কলমে প্রশিক্ষণ ও চূড়ান্ত মূল্যায়ন",chapters:[
  {name: "Practical Training", page: "chapter-17.html", topics: ["Espresso তৈরি", "Cappuccino তৈরি", "Latte তৈরি", "Latte Art Practice", "Iced Coffee তৈরি", "Grinder Calibration"]},
  {name: "Troubleshooting", page: "chapter-18.html", topics: ["Espresso বেশি তিতা হলে কী করবে?", "Espresso বেশি টক হলে কী করবে?", "Milk Foam বেশি হলে কী করবে?", "Coffee Extraction ধীর হলে কী করবে?", "Latte Art ঠিক না হলে কী করবে?"]},
  {name: "Final Barista Examination", page: "chapter-19.html", topics: ["Written Test", "Coffee Knowledge Test", "Espresso Practical Test", "Milk Steaming Test", "Latte Art Test", "Speed & Accuracy Test"]}
 ]}
];

// Preload: after the home page has loaded, fetch every chapter's images into the browser cache
window.addEventListener("load", async () => {
  if (navigator.connection && navigator.connection.saveData) return; // respect Data Saver
  for (const chapter of curriculum.flatMap(part => part.chapters)) {
    if (!chapter.page) continue;
    try {
      const res = await fetch(chapter.page);
      if (!res.ok) continue;
      const doc = new DOMParser().parseFromString(await res.text(), "text/html");
      doc.querySelectorAll("img[src]").forEach(img => { new Image().src = img.getAttribute("src"); });
    } catch (e) {}
  }
});
