(function(){
  "use strict";

  // ===== SELLER CONFIG =====
  var CONFIG = {
    upiId: "",                       // e.g. "piyush@okhdfcbank"
    payee: "Piyush Makhija",
    email: "hello@example.com"
  };

  var $ = function(id){ return document.getElementById(id); };
  if (!$("buyBtn")) return;

  $("buyBtn").onclick = function(){
    try { if (window.freepi && freepi.db) freepi.db.collection("events").add({name:"buy_click", page:"toolkit", value:"499"}); } catch(e) {}
    var box = $("buyBox");
    box.style.display = "block";
    box.scrollIntoView({behavior:"smooth", block:"center"});
    if ($("oName")) $("oName").focus();
  };

  if ($("orderForm")) {
    $("orderForm").addEventListener("submit", async function(e){
      e.preventDefault();
      var f = e.target;
      var data = Object.fromEntries(new FormData(f));
      data.product = "freelancer-tax-toolkit";
      data.price = "499";
      window.__order = data;
      f.style.display = "none";

      if (CONFIG.upiId) {
        $("upiId").textContent = CONFIG.upiId;
        var tn = encodeURIComponent("Freelancer Tax Toolkit");
        $("upiBtn").href = "upi://pay?pa=" + encodeURIComponent(CONFIG.upiId) +
          "&pn=" + encodeURIComponent(CONFIG.payee || "Freelancer Tax Toolkit") +
          "&am=499&cu=INR&tn=" + tn;
        $("stepPay").style.display = "block";
        $("stepPay").scrollIntoView({behavior:"smooth", block:"center"});
      } else {
        try {
          if (window.freepi && freepi.db) {
            data.status = "manual_request";
            await freepi.db.collection("orders").add(data);
          }
          $("orderOk").classList.add("on");
        } catch (err) {
          f.style.display = "block";
          alert("Could not submit. Please email " + CONFIG.email + ".");
        }
      }
    });
  }

  if ($("copyUpi")) {
    $("copyUpi").onclick = function(){
      if (!CONFIG.upiId) return;
      if (navigator.clipboard) navigator.clipboard.writeText(CONFIG.upiId);
      this.textContent = "Copied";
      var b = this;
      setTimeout(function(){ b.textContent = "Copy"; }, 1500);
    };
  }

  if ($("utrForm")) {
    $("utrForm").addEventListener("submit", async function(e){
      e.preventDefault();
      var f = e.target;
      f.querySelector("button").disabled = true;
      var data = window.__order || {};
      data.utr = f.utr.value.trim();
      data.status = "utr_submitted";
      try {
        if (window.freepi && freepi.db) {
          await freepi.db.collection("orders").add(data);
        }
        $("stepPay").style.display = "none";
        $("stepDone").style.display = "block";
        $("stepDone").scrollIntoView({behavior:"smooth", block:"center"});
      } catch (err) {
        f.querySelector("button").disabled = false;
        alert("Could not save the UTR. Please email " + CONFIG.email + " with your transaction ID.");
      }
    });
  }

  var CSV = "Date,Vendor,Category,Description,Amount,GST,Payment method,Receipt,Business use %\n" +
    "2026-04-02,Example Software,Software,Annual design tool subscription,11800,1800,Card,receipts/2026-04-02-software.pdf,100\n" +
    "2026-04-05,Example ISP,Internet,Monthly broadband,999,152,UPI,receipts/2026-04-05-isp.pdf,80\n" +
    "2026-04-10,Example Coworking,Coworking,Hot desk for April,7000,1260,Bank,receipts/2026-04-10-cowork.pdf,100\n";

  if ($("copyCsv")) {
    $("copyCsv").onclick = function(){
      var b = this;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(CSV).then(function(){
          b.textContent = "Copied — paste into a new sheet";
          setTimeout(function(){ b.textContent = "Copy the expense tracker (paste into Sheets)"; }, 2500);
        });
      }
    };
  }
})();
