(function(){
  "use strict";

  var QS = [
    {id:"resident", sect:"Basics", title:"Are you a resident individual filing your own return?", note:"This tool covers resident individuals. Non-residents, HUFs, firms, LLPs and companies use different forms.", opts:[
      {v:"yes", t:"Yes, resident individual", s:"Most freelancers filing in India"},
      {v:"nri", t:"No, I am a non-resident", s:"NRI, OCI or recently moved"},
      {v:"entity", t:"No, I file as an HUF, firm, LLP or company", s:"ITR-5 or ITR-6 applies"}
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
    {id:"cash", sect:"Money", title:"How much of that came in cash?", note:"Cash means physical currency. A cheque or bank draft that is not account-payee is also treated as cash for this test.", opts:[
      {v:"under5", t:"Under 5% (almost all digital)"},
      {v:"over5", t:"5% or more, including bearer cheques"}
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
    {id:"disqualifiers", sect:"Filing", title:"Do any of these apply to you?", note:"Director in a company, unlisted equity shares, deferred ESOP tax, agricultural income above ₹5,000, or total income above ₹50 lakh.", opts:[
      {v:"yes", t:"Yes, at least one"},
      {v:"no", t:"No"}
    ]},
    {id:"expenses", sect:"Money", title:"Do you want to claim actual business expenses?", note:"Laptop, internet, software, coworking, a portion of rent. 44ADA ignores expenses and taxes 50% of receipts instead.", opts:[
      {v:"actual", t:"Yes, my expenses are large", s:"Rent, equipment, subscriptions, subcontractors"},
      {v:"presumptive", t:"No, simplicity is better", s:"Take the 50% deemed profit"},
      {v:"unsure", t:"Not sure", s:"Show me both"}
    ]},
    {id:"gstReg", sect:"GST", title:"What is your GST status?", note:"Selling through an e-commerce operator can make registration compulsory regardless of turnover.", opts:[
      {v:"registered", t:"Already registered", s:"I file GST returns"},
      {v:"not", t:"Not registered", s:"Indian clients only, below the threshold"},
      {v:"ecommerce", t:"I sell through an e-commerce operator", s:"Amazon, Flipkart, a marketplace"},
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

    // Out of scope: not a resident individual
    if (a.resident !== "yes") {
      var why = a.resident === "nri"
        ? "A non-resident, or someone who returned recently, usually files ITR-2 or ITR-3. The foreign-asset rules apply too."
        : "An HUF, firm, LLP or company files ITR-5 or ITR-6. ITR-4 is only for individuals.";
      return {cards:[
        {k:"Out of scope", tone:"amber", h:"This one is outside the tool", p: why + " Use the result below as a checklist, then talk to a CA before you file."},
        {k:"Next step", tone:"green", h:"Get the form confirmed", p:"Everything else here assumes a resident individual. Your form, your schedules and whether you need an audit all depend on the entity and on your residency."}
      ], docs:["PAN and Aadhaar","Constitutional, partnership or incorporation documents","Bank statements for the year","All invoices and receipts","Form 26AS and AIS"]};
    }

    var r = lakh(a.receipts);
    var cashOk = a.cash === "under5";
    var adaLimit = cashOk ? 75 : 50;
    var eligibleProf = (a.profession === "it" || a.profession === "licensed" || a.profession === "technical");
    var adaLimit2 = cashOk ? 300 : 200;
    var adLimitCr = cashOk ? "3" : "2";
    var ada = eligibleProf && r <= adaLimit;
    var ad = !eligibleProf && r <= adaLimit2;
    var presumptive = ada || ad;
    var foreignAssets = a.foreignAssets === "yes";
    var blocked = a.disqualifiers === "yes";
    var itr4 = presumptive && !foreignAssets && a.otherIncome !== "yes" && !blocked;
    var gst = r > 20 || a.gstReg === "ecommerce";

    // GST
    if (a.gstReg === "registered") {
      out.push({k:"GST", tone:"green", h:"You are already registered", p:"Nothing to decide here. File even in months with no sales, because a missing nil return creates a fee and can block the next one." + (a.foreign === "yes" ? " Keep your LUT current for the year so exports stay zero-rated." : "")});
    } else if (gst) {
      var gstWhy = a.gstReg === "ecommerce"
        ? "Selling through an e-commerce operator can force registration even below ₹20 lakh. Check which notified exceptions apply to your platform before you assume you are covered."
        : "Your receipts are past the ₹20 lakh services threshold. Register before you raise the next invoice, not after.";
      out.push({k:"GST", tone:"green", h:"Registration is mandatory", p: gstWhy + " If you also export services, file a LUT so you can bill foreign clients without charging IGST."});
    } else {
      out.push({k:"GST", tone:"green", h:"Registration is not mandatory", p:"You are under the ₹20 lakh services threshold. Register voluntarily only if you carry real input GST, or if B2B clients insist on a GST invoice before they pay you."});
    }

    // Exports
    if (a.foreign === "yes") {
      if (a.gstReg === "registered") {
        out.push({k:"Exports", tone:"green", h:"File a LUT before the next foreign invoice", p:"Export of services is zero-rated. A Letter of Undertaking lets you bill without IGST, so you keep the money instead of paying it first and waiting for a refund."});
      } else if (gst) {
        out.push({k:"Exports", tone:"amber", h:"Register first, then file the LUT", p:"Above the threshold, registration is not optional. Once you have the number, a LUT lets you invoice foreign clients without IGST."});
      } else {
        out.push({k:"Exports", tone:"green", h:"Under the threshold: keep the FIRA/FIRC", p:"No GST below the threshold, but keep the bank remittance advice and the contract for every foreign client. Those are the first two documents anyone asks to see."});
      }
    }

    // Income tax scheme
    if (ada) {
      out.push({k:"Income tax scheme", tone:"green", h:"44ADA fits your situation", p:"Declare half of gross receipts as income and skip both the books and the audit. Your ceiling is ₹" + adaLimit + " lakh because your cash receipts are " + (cashOk?"within 5%":"5% or more") + " of the total."});
    } else if (ad) {
      out.push({k:"Income tax scheme", tone:"green", h:"Section 44AD fits you", p:"44ADA is a list of professions and yours is not on it. Treated as business income, 44AD lets you declare 6% of digital receipts or 8% of cash as profit, with a ceiling of ₹" + adLimitCr + " crore. Declare below that minimum in any year and you are locked out of 44AD for the next five."});
    } else if (!eligibleProf) {
      out.push({k:"Income tax scheme", tone:"amber", h:"Neither presumptive section covers you at this turnover", p:"Your work is outside the 44ADA profession list, and receipts are past the 44AD ceiling of ₹" + adLimitCr + " crore. That means regular books and ITR-3. Get the classification and the audit question reviewed before you start keeping books, because the format matters."});
    } else {
      out.push({k:"Income tax scheme", tone:"amber", h:"44ADA is out at this level", p:"Gross receipts are past the ₹" + adaLimit + " lakh ceiling, and that ceiling already accounts for your cash share. You are on regular books and ITR-3, with a possible audit above the turnover threshold. Worth hiring help this year rather than next."});
    }

    // Expenses vs deemed profit
    if (a.expenses === "actual" && ada) {
      out.push({k:"Compare before you choose", tone:"amber", h:"Your expenses might beat the deemed profit", p:"44ADA taxes half your receipts whether you spend it or not. If real expenses are clearly above 50%, regular books can produce a lower taxable income. Run both numbers before you opt in."});
    }

    // ITR form
    if (itr4) {
      out.push({k:"ITR form", tone:"green", h:"File ITR-4 (Sugam)", p:"Presumptive scheme, no foreign assets, no short-term or large gains, no crypto, no other disqualifier. ITR-4 is the short one, and it is available as long as total income stays under ₹50 lakh."});
    } else {
      var whyItr = [];
      if (!presumptive) whyItr.push("you are not on a presumptive scheme");
      if (foreignAssets) whyItr.push("you hold foreign assets that need Schedule FA");
      if (a.otherIncome === "yes") whyItr.push("you have short-term gains, gains above ₹1.25 lakh, crypto or another special income");
      if (blocked) whyItr.push("one of the ITR-4 exclusions applies to you");
      out.push({k:"ITR form", tone:"amber", h:"File ITR-3", p:"Because " + (whyItr.join("; ") || "your situation needs the full business schedule") + ". Longer form, more schedules, and the right one for you."});
    }

    // Advance tax
    if (ada) {
      out.push({k:"Advance tax", tone:"amber", h:"One instalment, 15 March", p:"On 44ADA the whole advance tax is generally due in a single payment by 15 March. No June, September or December dates. Clients should be deducting TDS under 194J, so reconcile 26AS and AIS before you file."});
    } else {
      out.push({k:"Advance tax", tone:"amber", h:"Four instalments once liability crosses ₹10,000", p:"15 June 15%, 15 September 45%, 15 December 75%, 15 March 100%. Clients should be deducting TDS under 194J, so reconcile 26AS and AIS before you file."});
    }

    // Red flags
    if (eligibleProf && r > adaLimit) {
      out.push({k:"Watch out", tone:"red", h:"Past the 44ADA ceiling", p:"Above ₹75 lakh, or ₹50 lakh where cash is over 5%, 44ADA stops applying. That means regular books, ITR-3, and probably an audit. Worth paying someone this year rather than filing it yourself."});
    }
    if (foreignAssets) {
      out.push({k:"Watch out", tone:"red", h:"Foreign assets have to be disclosed", p:"A Payoneer, Wise or PayPal balance, foreign shares or ESOPs can pull Schedule FA into your return. Non-disclosure is treated seriously under the Black Money Act. This is not a section to skim."});
    }
    if (a.otherIncome === "yes") {
      out.push({k:"Watch out", tone:"red", h:"Gains and crypto need their own schedules", p:"ITR-4 allows long-term gains under 112A up to ₹1.25 lakh. Anything past that, short-term gains included, plus crypto, needs ITR-3. Keep the broker statement and the exchange reports."});
    }
    if (blocked) {
      out.push({k:"Watch out", tone:"red", h:"ITR-4 is closed to you", p:"A directorship, unlisted shares, deferred ESOP tax, agricultural income above ₹5,000 or total income above ₹50 lakh puts you outside ITR-4. File ITR-3 and have the relevant schedule checked."});
    }

    // Documents
    var docs = ["PAN and Aadhaar","Bank statements for the full year","All invoices raised (month-wise)","Expense proofs: laptop, internet, software, coworking","Form 26AS and AIS from the e-filing portal","TDS certificates (Form 16A) from clients"];
    if (a.foreign === "yes") docs.push("FIRA/FIRC or bank remittance advice for foreign payments");
    if (gst) docs.push("GST registration certificate and monthly/quarterly returns");
    if (gst && a.foreign === "yes") docs.push("LUT acknowledgement for the financial year");
    if (a.otherIncome === "yes") docs.push("Broker capital-gains statement and crypto reports");
    if (foreignAssets) docs.push("Foreign account statements and Schedule FA details");
    if (blocked) docs.push("Directorship, unlisted-share, ESOP or agricultural-income details as applicable");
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
        msg.textContent = "Could not save that. Try again in a moment.";
      }
    });
  }

  render();
})();
