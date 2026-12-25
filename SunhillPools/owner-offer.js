(function () {
  "use strict";
  const email = "jirehcreationsllc@gmail.com";
  const budgets = new Set(["$500–$750","$750–$1,500","$1,500+","Let's discuss"]);
  const careOptions = new Set(["One-time project","Interested in discussing optional ongoing care","Undecided"]);
  function makeOffer({business, budget, custom, care, notes}) {
    if (!business || !careOptions.has(care)) throw new Error("Choose a website-care preference.");
    let budgetText;
    if (budget === "custom") {
      const n = Number(custom);
      if (!Number.isFinite(n) || n < 1 || n > 100000 || Math.abs(n*100-Math.round(n*100)) > 1e-7) throw new Error("Enter a suggested amount between $1 and $100,000.");
      budgetText = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
    } else {
      if (!budgets.has(budget)) throw new Error("Choose a budget or suggest your own price.");
      budgetText = budget;
    }
    const subject = business+" — website proposal";
    const body = "Hello Jireh Creations,\n\nI’m interested in discussing the independent website concept for "+business+".\n\nSuggested project budget (USD): "+budgetText+"\nWebsite care: "+care+(notes.trim()?"\nNotes: "+notes.trim():"")+"\n\nPlease let me know what scope could fit this budget and the next steps. This is a nonbinding enquiry.\n";
    return {subject,body,mailto:"mailto:"+email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body),gmail:"https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(email)+"&su="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body)};
  }
  if (typeof module !== "undefined" && module.exports) module.exports={makeOffer};
  if (typeof document === "undefined") return;
  const form = document.querySelector("#owner-offer-form");
  if (!form) return;
  const picker = form.querySelector("#offer-budget"), custom = form.querySelector("#offer-custom"), customField = form.querySelector("#offer-custom-field"), result = form.querySelector("#offer-result"), draft = form.querySelector("#offer-draft"), mail = form.querySelector("#offer-mail"), gmail = form.querySelector("#offer-gmail"), copy = form.querySelector("#offer-copy"), feedback=form.querySelector("#offer-feedback");
  function sync(){
    const selected=picker.value==="custom"; customField.hidden=!selected; custom.required=selected; custom.disabled=!selected;
    if (!selected) custom.value="";
  }
  function reset(){result.hidden=true;mail.removeAttribute("href");gmail.removeAttribute("href");feedback.textContent="";}
  form.addEventListener("input",reset);
  picker.addEventListener("change",()=>{sync();reset();if(picker.value==="custom")custom.focus();});
  form.addEventListener("submit",e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    let offer;
    try{offer=makeOffer({business:form.dataset.business,budget:picker.value,custom:custom.value,care:form.querySelector("[name=offer-care]:checked")?.value,notes:form.querySelector("#offer-notes").value});}
    catch(err){feedback.textContent=err.message;result.hidden=false;draft.value="";return;}
    draft.value="To: "+email+"\nSubject: "+offer.subject+"\n\n"+offer.body;
    mail.href=offer.mailto;gmail.href=offer.gmail;result.hidden=false;feedback.textContent="Draft prepared. Nothing has been sent.";result.focus();
  });
  copy.addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText(draft.value);feedback.textContent="Draft copied.";}
    catch(e){draft.focus();draft.select();feedback.textContent="Text selected. Use your device’s Copy command.";}
  });
  sync();
})();
