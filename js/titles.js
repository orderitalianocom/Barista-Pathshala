// Every title: English on top, Bangla underneath. Runs after bangla.js.
(()=>{
 const both={
"কফি কী?":["What is Coffee?","কফি কী?"],
"কফির ইতিহাস":["History of Coffee","কফির ইতিহাস"],
"কফি কীভাবে তৈরি হয়?":["How is Coffee Made?","কফি কীভাবে তৈরি হয়?"],
"Coffee Cherry কী?":["What is a Coffee Cherry?","কফি চেরি কী?"],
"Coffee Plant সম্পর্কে ধারণা":["About the Coffee Plant","কফি গাছ সম্পর্কে ধারণা"],
"চার ধরনের কফির পার্থক্য":["Differences Between the Four Coffee Types","চার ধরনের কফির পার্থক্য"],
"Processing-এর কারণে কফির স্বাদের পরিবর্তন":["How Processing Changes Coffee Flavour","প্রসেসিং-এর কারণে কফির স্বাদের পরিবর্তন"],
"Roast Level অনুযায়ী স্বাদের পার্থক্য":["Flavour by Roast Level","রোস্ট লেভেল অনুযায়ী স্বাদের পার্থক্য"],
"Espresso Machine কী?":["What is an Espresso Machine?","এসপ্রেসো মেশিন কী?"],
"Machine চালু ও বন্ধ করার নিয়ম":["Starting and Shutting Down the Machine","মেশিন চালু ও বন্ধ করার নিয়ম"],
"Coffee Grinder কী?":["What is a Coffee Grinder?","কফি গ্রাইন্ডার কী?"],
"Grinder কীভাবে কাজ করে?":["How Does a Grinder Work?","গ্রাইন্ডার কীভাবে কাজ করে?"],
"Espresso কী?":["What is Espresso?","এসপ্রেসো কী?"],
"Espresso কীভাবে তৈরি হয়?":["How is Espresso Made?","এসপ্রেসো কীভাবে তৈরি হয়?"],
"Crema কী?":["What is Crema?","ক্রেমা কী?"],
"Coffee Calibration কী?":["What is Coffee Calibration?","কফি ক্যালিব্রেশন কী?"],
"Channeling কী?":["What is Channeling?","চ্যানেলিং কী?"],
"ভালো Espresso চেনার উপায়":["How to Recognise a Good Espresso","ভালো এসপ্রেসো চেনার উপায়"],
"প্রতিদিন Espresso Quality Check":["Daily Espresso Quality Check","প্রতিদিন এসপ্রেসোর মান যাচাই"],
"দুধ কেন ফোম হয় (Protein, Fat, Lactose-এর ভূমিকা)":["Why Milk Foams (Protein, Fat, Lactose)","দুধ কেন ফোম হয় (প্রোটিন, ফ্যাট, ল্যাকটোজের ভূমিকা)"],
"দুধের ধরন: Whole, Low Fat, Skimmed, Lactose-Free, Soy, Almond, Oat":["Milk Types: Whole, Low Fat, Skimmed, Lactose-Free, Soy, Almond, Oat","দুধের ধরন: হোল, লো ফ্যাট, স্কিমড, ল্যাকটোজ-ফ্রি, সয়া, আমন্ড, ওট"],
"কোন দুধে ফোম কেমন হয়":["How Different Milks Foam","কোন দুধে ফোম কেমন হয়"],
"Milk Allergy ও নিরাপত্তা":["Milk Allergy and Safety","মিল্ক অ্যালার্জি ও নিরাপত্তা"],
"Steam Wand ও Milk Pitcher-এর ব্যবহার (পরিষ্কার করা সহ)":["Using and Cleaning the Steam Wand and Milk Pitcher","স্টিম ওয়ান্ড ও মিল্ক পিচারের ব্যবহার (পরিষ্কার করা সহ)"],
"দুধ স্টিম করার ধাপ: Stretching, Texturing, Swirling":["Steaming Steps: Stretching, Texturing, Swirling","দুধ স্টিম করার ধাপ: স্ট্রেচিং, টেক্সচারিং, সোয়ার্লিং"],
"Microfoam, Texture ও Temperature":["Microfoam, Texture and Temperature","মাইক্রোফোম, টেক্সচার ও তাপমাত্রা"],
"সাধারণ ভুল ও সমাধান":["Common Mistakes and Fixes","সাধারণ ভুল ও সমাধান"],
"Ratio কী?":["What is a Ratio?","রেশিও কী?"],
"Ratio কেন দরকার?":["Why Do We Need a Ratio?","রেশিও কেন দরকার?"],
"Ratio কীভাবে বের করবে?":["How to Work Out a Ratio","রেশিও কীভাবে বের করবে?"],
"পানি কত লাগবে?":["How Much Water?","পানি কত লাগবে?"],
"Coffee কত লাগবে?":["How Much Coffee?","কফি কত লাগবে?"],
"Iced ও Cold Brew Ratio":["Iced and Cold Brew Ratio","আইসড ও কোল্ড ব্রু রেশিও"],
"Ratio বদলালে কী হয়?":["What Happens When the Ratio Changes?","রেশিও বদলালে কী হয়?"],
"নিজে Practice করো":["Practise It Yourself","নিজে অনুশীলন করো"],
"Espresso তৈরি":["Making Espresso","এসপ্রেসো তৈরি"],
"Cappuccino তৈরি":["Making a Cappuccino","ক্যাপুচিনো তৈরি"],
"Latte তৈরি":["Making a Latte","লাতে তৈরি"],
"Iced Coffee তৈরি":["Making Iced Coffee","আইসড কফি তৈরি"],
"Espresso বেশি তিতা হলে কী করবে?":["What if the Espresso is Too Bitter?","এসপ্রেসো বেশি তিতা হলে কী করবে?"],
"Espresso বেশি টক হলে কী করবে?":["What if the Espresso is Too Sour?","এসপ্রেসো বেশি টক হলে কী করবে?"],
"Milk Foam বেশি হলে কী করবে?":["What if There is Too Much Milk Foam?","মিল্ক ফোম বেশি হলে কী করবে?"],
"Coffee Extraction ধীর হলে কী করবে?":["What if Extraction is Too Slow?","কফি এক্সট্রাকশন ধীর হলে কী করবে?"],
"Latte Art ঠিক না হলে কী করবে?":["What if the Latte Art Goes Wrong?","লাতে আর্ট ঠিক না হলে কী করবে?"]
 };
 const add=()=>{
  const style=document.createElement("style");
  style.textContent=".title-stack{display:block;flex:1;min-width:0;text-align:inherit}";
  document.head.appendChild(style);
  document.querySelectorAll(".chapter-name,.topics a,.topics li>span,.section-head h2,main h1,main h2,main h3").forEach(el=>{
   if(el.querySelector(".title-stack")||!el.firstChild)return;
   const pair=both[el.firstChild.textContent.trim()];
   let sub=el.querySelector(".bn-sub");
   if(!pair&&!sub)return;
   const box=document.createElement("span");box.className="title-stack";
   if(pair){
    sub=document.createElement("span");sub.className="bn-sub";sub.lang="bn";sub.textContent=pair[1];
    el.textContent="";box.append(pair[0],sub);
   }else box.append(...el.childNodes);
   el.appendChild(box);
  });
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
})();
