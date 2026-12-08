(function(){
  "use strict";

  var QS = [
    {id:"resident", sect:"Basics", title:"Are you a resident individual in India?", note:"This tool is built for resident individuals filing their own return.", opts:[
      {v:"yes", t:"Yes, resident individual", s:"Most freelancers filing in India"},
      {v:"no", t:"No / not sure", s:"NRI, OCI or recently moved"}
    ]},
    {id:"profession", sect:"Your work", title:"Which best describes what you do?", note:"Section 44ADA covers a fixed list of professions. This matters more than your income.", opts:[
      {v:"it", t:"Software / IT services", s:"Development, DevOps, data, IT consulting"},
      {v:"licensed", t:"Doctor, lawyer, CA, CS, architect or engineer", s:"A recognised professional qualification"},
      {v:"technical", t:"Technical consultant", s:"Engineering or technical advisory"},
      {v:"creative", t:"Designer, writer, marketer or creator", s:"Not a listed 44ADA profession"},
      {v:"other", t:"Something else", s:"Trading, reselling, mixed work"}
    ]},
    {id:"receipts", sect:"Money", title:"What were your gross freelance receipts last year?", note:"Total invoiced, before expenses and before TDS. Include foreign clients converted to INR.", opts:[
      {v:"under20", t:"Under ₹20 lakh"},
      {v:"20_50", t:"₹20–50 lakh"},
      {v:"50_75", t:"₹50–75 lakh"},
      {v:"over75", t:"Above ₹75 lakh"}
    ]},
    {id:"cash", sect:"Money", title:"How much of that came in cash?", note:"Cash means physical currency, not UPI or bank transfer. This decides your 44ADA ceiling.", opts:[
      {v:"under5", t:"Under 5% (almost all digital)"},
      {v:"over5", t:"5% or more in cash"}
    ]},
    {id:"foreign", sect:"Clients", title:"Do you have foreign clients paying in a foreign currency?", note:"Upwork, direct US/EU clients, or any invoice billed in USD, EUR, GBP.", opts:[
      {v:"yes", t:"Yes"},
      {v:"no", t:"No, Indian clients only"}
    ]},
    {id:"foreignAssets", sect:"Clients", title:"Do you hold any foreign assets or foreign income?", note:"For example a Payoneer, Wise or PayPal balance abroad, foreign shares or ESOPs, or a foreign bank account.", opts:[
      {v:"yes", t:"Yes"},
      {v:"no", t:"No"}
    ]},
    {id:"otherIncome", sect:"Money", title:"Do you have any of these in the same year?", note:"Short-term capital gains, long-term gains above ₹1.25 lakh, crypto, more than two house properties, lottery or gambling income.", opts:[
      {v:"yes", t:"Yes, at least one"},
      {v:"no", t:"No"}
    ]},
    {id:"expenses", sect:"Money", title:"Do you want to claim actual business expenses?", note:"Laptop, internet, software, coworking, a portion of rent. 44ADA ignores expenses and taxes 50% of receipts instead.", opts:[
      {v:"actual", t:"Yes, my expenses are large", s:"Rent, equipment, subscriptions, subcontractors"},
      {v:"presumptive", t:"No, simplicity is better", s:"Take the 50% deemed profit"},
      {v:"unsure", t:"Not sure", s:"Show me both"}
    ]},
    {id:"gstReg", sect:"GST", title:"Are you already registered for GST?", note:"Even below the threshold, some freelancers register voluntarily.", opts:[
      {v:"yes", t:"Yes"},
      {v:"no", t:"No"},
      {v:"unsure", t:"Not sure"}
    ]}
  ];

  var a = {}, step = 0;
  var $ = function(id){ return document.getElementById(id); };
  if (!$("quiz")) return;

  function lakh(v){ return {under20:15, "20_50":35, "50_75":60, over75:90}[v] || 0; }

  function render(){
    var q = QS[step];
    $("qstep").textContent = "Question " + (step+1) + " of " + QS.length;
    $("qsect").textContent = q.sect;
    $("qtitle").textContent = q.title;
    $("qnote").textContent = q.note;
    $("bar").style.width = ((step)/QS.length*100) + "%";
    var box = $("opts"); box.innerHTML = "";
    q.opts.forEach(function(o){
      var b = document.createElement("button");
      b.type = "button"; b.className = "opt" + (a[q.id]===o.v ? " sel" : "");
      b.innerHTML = '<span class="tick">'+(a[q.id]===o.v?'✓':'')+'</span><span><b>'+o.t+'</b>'+(o.s?'<small>'+o.s+'</small>':'')+'</span>';
      b.onclick = function(){ a[q.id]=o.v; render(); };
      box.appendChild(b);
    });
    $("next").disabled = !a[q.id];
    $("next").textContent = step === QS.length-1 ? "See my result" : "Next";
    $("back").style.visibility = step===0 ? "hidden" : "visible";
  }

  function compute(){
    var out = [];
    var r = lakh(a.receipts);
    var gst = r > 20;
    var cashOk = a.cash === "under5";
    var eligibleProf = (a.profession === "it" || a.profession === "licensed" || a.profession === "technical");
    var adaLimit = cashOk ? 75 : 50;
    var ada = eligibleProf && r <= adaLimit;
    var foreignAssets = a.foreignAssets === "yes";
    var itr4 = ada && !foreignAssets && a.otherIncome !== "yes";

    if (a.resident === "no") {
      out.push({k:"Special case", tone:"amber", h:"This tool does not cover non-residents", p:"A non-resident or recently returned individual usually needs ITR-2 or ITR-3, and the foreign-asset rules apply. Use this result only as a checklist, then speak to a CA."});
    }
    if (gst) {
      out.push({k:"GST", tone:"green", h:"Registration is mandatory", p:"Your receipts are above the ₹20 lakh services threshold. Register before your next invoice. If you export services, file a LUT so you can invoice foreign clients without charging IGST."});
    } else {
      out.push({k:"GST", tone:"green", h:"Registration is not mandatory", p:"You are below the ₹20 lakh services threshold. Register voluntarily only if you have significant input costs, or B2B clients who insist on a GST invoice for input credit."});
    }
    if (a.foreign === "yes") {
      out.push({k:"Exports", tone: gst?"green":"amber", h: gst?"File a LUT before your next foreign invoice":"Keep FIRA/FIRC for every foreign payment", p: gst ? "Export of services is zero-rated. A Letter of Undertaking lets you bill without IGST, so you do not have to pay first and claim a refund." : "Below the GST threshold you do not charge GST, but keep bank remittance advice (FIRA/FIRC) and the contract for each foreign client. These are the first documents a CA or the department asks for."});
    }

    if (a.resident === "no") {
      /* flagged above */
    } else if (ada) {
      out.push({k:"Income tax scheme", tone:"green", h:"Section 44ADA presumptive taxation fits you", p:"Declare 50% of gross receipts as income. With receipts up to ₹" + (cashOk?"75":"50") + " lakh, you do not need to maintain books or get an audit. Your ceiling is ₹" + adaLimit + " lakh because your cash receipts are " + (cashOk?"within 5%":"5% or more") + "."});
    } else if (!eligibleProf) {
      out.push({k:"Income tax scheme", tone:"amber", h:"44ADA does not formally cover your profession", p:"44ADA applies to a fixed list: legal, medical, engineering, architecture, accountancy, technical consultancy, interior decoration, authorised representative, film artist, company secretary and information technology. If your work is treated as a business rather than a profession, section 44AD may apply instead. Confirm the classification with a CA before choosing."});
    } else {
      out.push({k:"Income tax scheme", tone:"amber", h:"44ADA is not available at your receipts level", p:"Your gross receipts exceed the ₹" + adaLimit + " lakh ceiling for 44ADA (the ceiling depends on your cash share). You will need regular books of accounts and ITR-3, and an audit may apply above the turnover threshold. Get a CA involved this year."});
    }

    if (a.resident === "no") {
      out.push({k:"ITR form", tone:"amber", h:"Likely ITR-2 or ITR-3", p:"Residency and foreign-asset rules decide this. Do not file ITR-4 as a non-resident without advice."});
    } else if (itr4) {
      out.push({k:"ITR form", tone:"green", h:"File ITR-4 (Sugam)", p:"You are using presumptive taxation, have no foreign assets, and no short-term gains, larger gains or crypto. ITR-4 is the shorter form — assuming total income is within ₹50 lakh and you are not a director or a holder of unlisted shares."});
    } else {
      var why = [];
      if (!ada) why.push("your scheme is not 44ADA");
      if (foreignAssets) why.push("you hold foreign assets (Schedule FA)");
      if (a.otherIncome === "yes") why.push("you have short-term gains, gains above the ₹1.25 lakh limit, crypto or another special income");
      out.push({k:"ITR form", tone:"amber", h:"File ITR-3", p:"ITR-3 is required because " + (why.join("; ") || "your situation needs the full business schedule") + ". This form is longer, but it is the correct one."});
    }

    out.push({k:"Advance tax", tone:"amber", h:"Pay by 15 March if you are on 44ADA", p:"Presumptive taxpayers (44ADA/44AD) generally pay the whole advance tax in one instalment by 15 March. Everyone else pays four: 15 June 15%, 15 September 45%, 15 December 75%, 15 March 100%. Clients should deduct TDS under section 194J; reconcile it against Form 26AS and AIS before you file."});

    if (r > 75) {
      out.push({k:"Watch out", tone:"red", h:"Above ₹75 lakh, the presumptive route closes", p:"You need regular books, ITR-3, and likely an audit. This is the year to hire a CA rather than file yourself."});
    }
    if (foreignAssets) {
      out.push({k:"Watch out", tone:"red", h:"Foreign assets must be disclosed", p:"A Payoneer, Wise or PayPal balance abroad, foreign shares or ESOPs can trigger Schedule FA in ITR-3. Non-disclosure is treated seriously under the Black Money Act. Do not skip this."});
    }
    if (a.otherIncome === "yes") {
      out.push({k:"Watch out", tone:"red", h:"Short-term gains, larger gains and crypto need their own schedules", p:"ITR-4 allows only long-term gains under section 112A up to ₹1.25 lakh. Anything beyond that, including short-term gains and crypto, needs ITR-3. Keep broker statements and exchange reports."});
    }

    var docs = ["PAN and Aadhaar","Bank statements for the full year","All invoices raised (month-wise)","Expense proofs: laptop, internet, software, coworking","Form 26AS and AIS from the e-filing portal","TDS certificates (Form 16A) from clients"];
    if (a.foreign === "yes") docs.push("FIRA/FIRC or bank remittance advice for foreign payments");
    if (gst) docs.push("GST registration certificate and monthly/quarterly returns");
    if (gst && a.foreign === "yes") docs.push("LUT acknowledgement for the financial year");
    if (a.otherIncome === "yes") docs.push("Broker capital-gains statement and crypto reports");
    if (foreignAssets) docs.push("Foreign account statements and Schedule FA details");
    docs.push("Advance tax challans, if any");
    return {cards: out, docs: docs};
  }

  function showResult(){
    $("quiz").style.display = "none";
    $("result").classList.add("on");
    var d = compute();
    var v = $("verdict"); v.innerHTML = "";
    d.cards.forEach(function(c){
      var el = document.createElement("div");
      el.className = "vcard " + c.tone;
      el.innerHTML = '<div class="tag">'+c.k+'</div><h3>'+c.h+'</h3><p>'+c.p+'</p>';
      v.appendChild(el);
    });
    var dl = $("docs"); dl.innerHTML = "";
    d.docs.forEach(function(x){ var li=document.createElement("li"); li.textContent=x; dl.appendChild(li); });
    $("rSub").textContent = "Based on " + QS.length + " answers · " + new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
    $("bar").style.width = "100%";
    window.scrollTo({top: 0, behavior: "smooth"});
    try { if (window.freepi && freepi.db) freepi.db.collection("events").add({name:"check_complete", page:"checker", value:""}); } catch(e) {}
  }

  $("next").onclick = function(){
    if (!a[QS[step].id]) return;
    if (step === QS.length-1) { showResult(); return; }
    step++; render();
  };
  $("back").onclick = function(){ if (step>0){ step--; render(); } };
  $("restart").onclick = function(){
    a={}; step=0; $("result").classList.remove("on"); $("quiz").style.display="block"; render();
    window.scrollTo({top:0,behavior:"smooth"});
  };

  if ($("emailForm")) {
    $("emailForm").addEventListener("submit", async function(e){
      e.preventDefault();
      var f = e.target, email = f.email.value.trim();
      var msg = $("emailMsg");
      msg.textContent = "Saving…";
      try {
        if (window.freepi && freepi.db) {
          await freepi.db.collection("leads").add({email:email, source:"checker", answers:JSON.stringify(a), page:"result"});
        }
        msg.textContent = "Saved.";
        if ($("emailDone")) $("emailDone").style.display = "block";
        f.reset();
      } catch (err) {
        msg.textContent = "Could not save that. Email hello@example.com and I'll send it manually.";
      }
    });
  }

  render();
})();
