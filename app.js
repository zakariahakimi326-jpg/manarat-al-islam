const $=s=>document.querySelector(s);
const modal=$("#modal"), form=$("#regForm");
function openModal(course){modal.hidden=false;if(course)$("#courseSelect").value=course;document.body.style.overflow="hidden"}
function closeModal(){modal.hidden=true;document.body.style.overflow=""}
document.querySelectorAll("[data-enroll]").forEach(b=>b.addEventListener("click",()=>openModal()));
document.querySelectorAll("[data-course]").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.course)));
$("#closeModal").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
$("#menuBtn").addEventListener("click",()=>$("#nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));
$("#year").textContent=new Date().getFullYear();
form.addEventListener("submit",e=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(form).entries());
 data.createdAt=new Date().toISOString();
 const entries=JSON.parse(localStorage.getItem("manaratRequests")||"[]");
 entries.push(data);localStorage.setItem("manaratRequests",JSON.stringify(entries));
 $("#formMsg").textContent="درخواست در همین مرورگر ذخیره شد. توجه: این نسخه آزمایشی است و درخواست هنوز به مدیر ارسال نمی‌شود.";
 form.reset();
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
