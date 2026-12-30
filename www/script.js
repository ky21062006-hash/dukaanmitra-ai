const $ = (id) => document.getElementById(id);
const translations = {
  en:{welcome:"Make your business day easier.",subtitle:"One simple place for customer messages, product notes and fresh ideas.",quick:"What would you like to do?",assistant:"AI Assistant",assistantSub:"Create a useful first draft. Review it before sharing.",create:"✦ Create draft",voice:"🎙 Speak instead",save:"Save workspace",saved:"Workspace saved in this browser.",empty:"Choose a task, add a few details, then select “Create draft”.",review:"Please review names, prices, dates and promises before sharing.",ideas:"Business ideas",ideasSub:"Practical prompts to help you think about your customers.",catalog:"Product list",catalogSub:"Add sample products to help create clearer descriptions.",task:"What do you need?",details:"Tell us a little about it",business:"Business name",type:"Business type",products:"Sample products",tools:"AI tools",time:"Your time",local:"Demo data stays in this browser only.",add:"Add item",copy:"Copy text",read:"🔊 Read aloud",copied:"Copied!",noSpeech:"Voice input is not available in this browser. Try Chrome.",listEmpty:"No products added yet."},
  hi:{welcome:"अपने बिज़नेस का दिन आसान बनाएं।",subtitle:"Customer messages, product details और नए ideas — सब एक जगह।",quick:"आज आप क्या करना चाहते हैं?",assistant:"AI सहायक",assistantSub:"पहला draft बनाएं और share करने से पहले जाँचें।",create:"✦ Draft बनाएं",voice:"🎙 बोलकर बताएं",save:"Workspace सेव करें",saved:"Workspace इस browser में सेव हो गया।",empty:"काम चुनें, कुछ जानकारी लिखें और Draft बनाएं दबाएं।",review:"Share करने से पहले नाम, कीमत, तारीख और वादे जाँच लें।",ideas:"बिज़नेस Ideas",ideasSub:"अपने customers की जरूरत समझने के लिए उपयोगी सुझाव।",catalog:"Product सूची",catalogSub:"बेहतर descriptions बनाने के लिए sample products जोड़ें।",task:"आपको क्या चाहिए?",details:"थोड़ी जानकारी बताएं",business:"बिज़नेस का नाम",type:"बिज़नेस का प्रकार",products:"Sample products",tools:"AI tools",time:"आपका समय",local:"Demo data केवल इसी browser में रहता है।",add:"जोड़ें",copy:"Copy करें",read:"🔊 सुनें",copied:"Copy हो गया!",noSpeech:"इस browser में voice input उपलब्ध नहीं है। Chrome आज़माएं।",listEmpty:"अभी कोई product नहीं जोड़ा गया।"},
  mr:{welcome:"तुमचा व्यवसायाचा दिवस सोपा करा.",subtitle:"ग्राहकांचे संदेश, उत्पादनांची माहिती आणि नवीन कल्पना — एकाच ठिकाणी.",quick:"आज तुम्हाला काय करायचे आहे?",assistant:"AI सहाय्यक",assistantSub:"पहिला मसुदा तयार करा. शेअर करण्यापूर्वी तपासा.",create:"✦ मसुदा तयार करा",voice:"🎙 बोलून सांगा",save:"Workspace जतन करा",saved:"Workspace या browser मध्ये जतन झाले.",empty:"काम निवडा, थोडी माहिती लिहा आणि मसुदा तयार करा.",review:"शेअर करण्यापूर्वी नावे, किंमती, तारखा आणि आश्वासने तपासा.",ideas:"व्यवसाय कल्पना",ideasSub:"ग्राहकांच्या गरजा समजण्यासाठी उपयुक्त सूचना.",catalog:"उत्पादन यादी",catalogSub:"वर्णन तयार करण्यासाठी नमुना उत्पादने जोडा.",task:"तुम्हाला काय हवे आहे?",details:"थोडी माहिती द्या",business:"व्यवसायाचे नाव",type:"व्यवसायाचा प्रकार",products:"नमुना उत्पादने",tools:"AI साधने",time:"तुमचा वेळ",local:"Demo माहिती फक्त या browser मध्ये राहते.",add:"जोडा",copy:"कॉपी करा",read:"🔊 ऐका",copied:"कॉपी झाले!",noSpeech:"या browser मध्ये voice input उपलब्ध नाही. Chrome वापरून पाहा.",listEmpty:"अजून उत्पादन जोडलेले नाही."}
};
let currentLang = "en";
let products = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem("dm-products") || "null");
    return Array.isArray(saved) ? saved : [{name:"Cotton shirt",price:"499"},{name:"Notebook",price:"60"},{name:"Homemade snack box",price:"150"}];
  } catch (e) {
    return [{name:"Cotton shirt",price:"499"},{name:"Notebook",price:"60"},{name:"Homemade snack box",price:"150"}];
  }
})();
function saveProducts(){
  try { localStorage.setItem("dm-products", JSON.stringify(products)); }
  catch (e) { console.warn("Product list could not be saved in this browser."); }
}
let lastDraft = "";
const lang = () => translations[currentLang];
const getText = (id, fallback) => $(id)?.value?.trim() || fallback;

function setLanguage(value){
  currentLang=value;
  const t=lang();
  $("welcomeTitle").textContent=t.welcome;$("welcomeSubtitle").textContent=t.subtitle;
  $("quickTitle").textContent=t.quick;$("assistantTitle").textContent=t.assistant;$("assistantSubtitle").textContent=t.assistantSub;
  $("generateBtn").textContent=t.create;$("voiceBtn").textContent=t.voice;$("saveProfile").textContent=t.save;
  $("resultOutput").textContent=t.empty;$("resultOutput").classList.add("empty-result");
  $("reviewNote").textContent=t.review;$("ideasTitle").textContent=t.ideas;$("ideasSubtitle").textContent=t.ideasSub;
  $("catalogTitle").textContent=t.catalog;$("catalogSubtitle").textContent=t.catalogSub;
  $("taskLabel").textContent=t.task;$("detailsLabel").textContent=t.details;$("businessNameLabel").textContent=t.business;$("businessTypeLabel").textContent=t.type;
  $("stat1Label").textContent=t.tools;$("stat2Label").textContent=t.products;$("stat3Label").textContent=t.time;
  $("localNote").textContent=t.local;$("addProduct").textContent=t.add;$("copyBtn").textContent=t.copy;$("speakBtn").textContent=t.read;
  $("details").placeholder=currentLang==="hi"?"उदाहरण: रविवार तक सभी cotton shirts पर 10% छूट।":currentLang==="mr"?"उदाहरण: रविवारपर्यंत सर्व cotton shirts वर 10% सूट.":"Example: 10% off cotton shirts until Sunday.";
  renderIdeas();renderProducts();
}
function showView(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active-view"));
  $(name+"View").classList.add("active-view");
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll(".action-card").forEach(b=>b.addEventListener("click",()=>{showView("assistant");$("toolType").value=b.dataset.action;}));
$("languageSelect").addEventListener("change",e=>setLanguage(e.target.value));
$("saveProfile").addEventListener("click",()=>{const data={name:$("businessName").value.trim(),type:$("businessType").value};localStorage.setItem("dm-profile",JSON.stringify(data));$("localNote").textContent=lang().saved;});
try{const saved=JSON.parse(localStorage.getItem("dm-profile")||"null");if(saved){$("businessName").value=saved.name||"";$("businessType").value=saved.type||"General store";}}catch(e){}

function makeDraft(task, details){
  const business=$("businessName").value.trim()||"our business";
  const type=$("businessType").value;
  const d=details||"your latest products and services";
  if(currentLang==="hi"){
    if(task==="message")return `नमस्ते! 🙏\\n${business} में आपका स्वागत है।\\n\\n${d}\\n\\nअधिक जानकारी के लिए हमें संदेश भेजें या दुकान पर आएँ।\\nधन्यवाद!`;
    if(task==="reply")return `नमस्ते! आपके संदेश के लिए धन्यवाद।\\n\\n${d}\\n\\nहम आपकी सहायता करने की कोशिश करेंगे। कृपया कोई जरूरी जानकारी हो तो बताएं।\\nधन्यवाद — ${business}`;
    if(task==="product")return `🌟 ${d}\\n\\n${business} में उपलब्ध।\\n• साफ और आसान product details\\n• कीमत/उपलब्धता की पुष्टि दुकान से करें\\n\\nआज ही जानकारी लें!`;
    return `आपके ${type} के लिए 3 छोटे ideas:\\n1. ग्राहकों से पूछें कि उन्हें कौन-सा product या service चाहिए।\\n2. एक साफ weekly offer बनाएं और उसकी शर्तें लिखें।\\n3. बार-बार पूछे जाने वाले सवालों के जवाब तैयार रखें।\\n\\nपहले एक idea आज़माएं और feedback लें।`;
  }
  if(currentLang==="mr"){
    if(task==="message")return `नमस्कार! 🙏\\n${business} मध्ये आपले स्वागत आहे.\\n\\n${d}\\n\\nअधिक माहितीसाठी आम्हाला संदेश पाठवा किंवा दुकानाला भेट द्या.\\nधन्यवाद!`;
    if(task==="reply")return `नमस्कार! तुमच्या संदेशाबद्दल धन्यवाद.\\n\\n${d}\\n\\nआम्ही तुम्हाला मदत करण्याचा प्रयत्न करू. आणखी माहिती असल्यास कळवा.\\nधन्यवाद — ${business}`;
    if(task==="product")return `🌟 ${d}\\n\\n${business} येथे उपलब्ध.\\n• सोपी उत्पादन माहिती\\n• किंमत आणि उपलब्धता दुकानात तपासा\\n\\nआजच माहिती घ्या!`;
    return `तुमच्या ${type} साठी 3 कल्पना:\\n1. ग्राहकांना कोणते उत्पादन किंवा सेवा हवी आहे ते विचारा.\\n2. स्पष्ट अटींसह एक साप्ताहिक ऑफर तयार करा.\\n3. वारंवार विचारल्या जाणाऱ्या प्रश्नांची उत्तरे तयार ठेवा.\\n\\nएक कल्पना वापरून अभिप्राय घ्या.`;
  }
  if(task==="message")return `Hello! 👋\\nWelcome to ${business}.\\n\\n${d}\\n\\nMessage us or visit our store for more details. Thank you for supporting our business!`;
  if(task==="reply")return `Hello, thank you for reaching out to ${business}.\\n\\n${d}\\n\\nWe’ll be happy to help. Please share any additional details we may need. Thank you!`;
  if(task==="product")return `✨ ${d}\\n\\nAvailable at ${business}.\\n• Clear product information\\n• Please confirm current price and availability with the business.\\n\\nContact us to know more!`;
  return `3 practical ideas for your ${type}:\\n1. Ask customers which product or service they would like to see next.\\n2. Create one clear weekly offer with visible terms and dates.\\n3. Keep short, helpful answers ready for common customer questions.\\n\\nTry one idea, then ask customers for feedback.`;
}
$("generateBtn").addEventListener("click",()=>{const details=$("details").value.trim();if(!details&&$("toolType").value!=="idea"){$("details").focus();$("details").placeholder="Please add a few details first.";return;}lastDraft=makeDraft($("toolType").value,details);$("resultOutput").textContent=lastDraft;$("resultOutput").classList.remove("empty-result");$("resultTitle").textContent=currentLang==="hi"?"आपका Draft तैयार है":currentLang==="mr"?"तुमचा मसुदा तयार आहे":"Your draft is ready";$("copyBtn").disabled=false;$("speakBtn").disabled=false;});
$("copyBtn").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(lastDraft);$("copyBtn").textContent=lang().copied;setTimeout(()=>$("copyBtn").textContent=lang().copy,1600);}catch(e){alert("Copy is not available. Select the draft text and copy it manually.");}});
$("speakBtn").addEventListener("click",()=>{if(!("speechSynthesis"in window))return;const utter=new SpeechSynthesisUtterance(lastDraft);utter.lang=currentLang==="hi"?"hi-IN":currentLang==="mr"?"mr-IN":"en-IN";speechSynthesis.cancel();speechSynthesis.speak(utter);});
$("voiceBtn").addEventListener("click",()=>{const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SpeechRecognition){$("voiceStatus").textContent=lang().noSpeech;return;}const recognition=new SpeechRecognition();recognition.lang=currentLang==="hi"?"hi-IN":currentLang==="mr"?"mr-IN":"en-IN";recognition.interimResults=false;recognition.onstart=()=>$("voiceStatus").textContent="Listening…";recognition.onresult=e=>{$("details").value=e.results[0][0].transcript;$("voiceStatus").textContent="Voice captured. Review the text.";};recognition.onerror=()=>$("voiceStatus").textContent="Could not capture voice. Please type instead.";recognition.onend=()=>{};recognition.start();});
function renderProducts(){const body=$("productTable");body.innerHTML="";products.forEach((p,i)=>{const tr=document.createElement("tr");const name=document.createElement("td");name.textContent=p.name;const price=document.createElement("td");price.textContent=p.price?`₹${p.price}`:"—";const action=document.createElement("td");const del=document.createElement("button");del.textContent="Remove";del.addEventListener("click",()=>{products.splice(i,1);saveProducts();renderProducts();});action.append(del);tr.append(name,price,action);body.append(tr);});$("productCount").textContent=products.length;if(!products.length){const tr=document.createElement("tr");const td=document.createElement("td");td.colSpan=3;td.textContent=lang().listEmpty;tr.append(td);body.append(tr);}}
$("addProduct").addEventListener("click",()=>{const name=$("productName").value.trim(),price=$("productPrice").value.trim();if(!name){$("productName").focus();return;}products.push({name,price});saveProducts();$("productName").value="";$("productPrice").value="";renderProducts();});
const ideaData=[
 ["💬","Ask one useful question","Ask three customers what would make their shopping or service experience easier."],
 ["📦","Make product details clear","Add simple names, accurate prices and availability information to your product list."],
 ["🎯","Try a small offer","Test one limited, honest offer and clearly mention its dates and conditions."],
 ["⭐","Invite feedback","Ask customers what went well and what could be improved. Do not pressure them for reviews."],
 ["🧾","Keep a daily note","Write down common customer requests and products people ask about."],
 ["🤝","Build repeat trust","Share helpful updates only with people who have agreed to receive them."]
];
function renderIdeas(){const grid=$("ideasGrid");grid.innerHTML="";ideaData.forEach(([icon,title,desc])=>{const card=document.createElement("article");card.className="idea-card";const i=document.createElement("div");i.className="idea-icon";i.textContent=icon;const h=document.createElement("h3");const p=document.createElement("p");if(currentLang==="hi"){h.textContent=["एक उपयोगी सवाल पूछें","Product की जानकारी साफ रखें","एक छोटा offer आज़माएं","Feedback मांगें","रोज़ की notes रखें","भरोसा बनाएं"][ideaData.findIndex(x=>x[1]===title)];p.textContent=["तीन customers से पूछें कि shopping या service को और आसान कैसे बनाया जा सकता है।","Product के सही नाम, कीमत और उपलब्धता लिखें।","एक सीमित और ईमानदार offer आज़माएं और उसकी शर्तें साफ बताएं।","Customers से पूछें क्या अच्छा रहा और क्या बेहतर हो सकता है।","Customers की आम requests और पूछे गए products लिखें।","Updates केवल उन्हीं लोगों को भेजें जिन्होंने सहमति दी है।"][ideaData.findIndex(x=>x[1]===title)];}else if(currentLang==="mr"){h.textContent=["एक उपयुक्त प्रश्न विचारा","उत्पादनाची माहिती स्पष्ट ठेवा","एक छोटी ऑफर वापरून पाहा","अभिप्राय विचारा","दररोज नोंद ठेवा","विश्वास निर्माण करा"][ideaData.findIndex(x=>x[1]===title)];p.textContent=desc;}else{h.textContent=title;p.textContent=desc;}card.append(i,h,p);grid.append(card);});}
renderProducts();renderIdeas();setLanguage("en");

// Local-only profile demo: no server account or public identity lookup.
let profilePhotoData = "";
function initialsFor(name){
  const parts=(name||"").trim().split(/\s+/).filter(Boolean);
  if(!parts.length) return "DM";
  return parts.slice(0,2).map(x=>x[0].toUpperCase()).join("");
}
function paintProfile(){
  const name=$("profileName").value.trim();
  const initials=initialsFor(name);
  $("topProfileName").textContent=name||"My profile";
  $("topAvatar").innerHTML="";
  $("profilePhotoPreview").innerHTML="";
  if(profilePhotoData){
    const a=document.createElement("img");a.src=profilePhotoData;a.alt="Your profile photo";
    const b=document.createElement("img");b.src=profilePhotoData;b.alt="Profile preview";
    $("topAvatar").append(a);$("profilePhotoPreview").append(b);
  }else{
    $("topAvatar").textContent=initials;
    $("profilePhotoPreview").textContent=initials;
  }
}
function loadUserProfile(){
  try{
    const p=JSON.parse(localStorage.getItem("dm-user-profile")||"null");
    if(p){$("profileName").value=p.name||"";profilePhotoData=p.photo||"";}
  }catch(e){}
  paintProfile();
}
$("profileTrigger").addEventListener("click",()=>{
  $("profileModal").classList.add("open");
  $("profileModal").setAttribute("aria-hidden","false");
  $("profileMessage").textContent="";
});
function closeProfileModal(){
  $("profileModal").classList.remove("open");
  $("profileModal").setAttribute("aria-hidden","true");
}
$("closeProfile").addEventListener("click",closeProfileModal);
$("profileModal").addEventListener("click",e=>{if(e.target===$("profileModal"))closeProfileModal();});
$("profilePhoto").addEventListener("change",e=>{
  const file=e.target.files&&e.target.files[0];
  if(!file)return;
  if(!file.type.startsWith("image/")){$("profileMessage").textContent="Please choose an image file.";return;}
  if(file.size>2*1024*1024){$("profileMessage").textContent="Please choose an image smaller than 2 MB.";e.target.value="";return;}
  const reader=new FileReader();
  reader.onload=()=>{profilePhotoData=String(reader.result||"");paintProfile();$("profileMessage").textContent="Photo selected. Save profile to keep it in this browser.";};
  reader.readAsDataURL(file);
});
$("clearProfilePhoto").addEventListener("click",()=>{profilePhotoData="";$("profilePhoto").value="";paintProfile();});
$("saveUserProfile").addEventListener("click",()=>{
  const name=$("profileName").value.trim();
  if(!name){$("profileMessage").textContent="Please enter your name.";return;}
  try{
    localStorage.setItem("dm-user-profile",JSON.stringify({name,photo:profilePhotoData}));
    paintProfile();$("profileMessage").textContent="Profile saved on this device.";
  }catch(e){$("profileMessage").textContent="Could not save. Try a smaller photo or remove it.";}
});
loadUserProfile();
