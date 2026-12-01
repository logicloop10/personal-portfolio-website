const menuButton=document.querySelector(".menu");
const links=document.querySelector(".links");
menuButton.addEventListener("click",()=>{const open=links.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".links a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("name").value.trim();
 const email=document.getElementById("email").value.trim();
 const message=document.getElementById("message").value.trim();
 const output=document.getElementById("formMessage");
 output.className="";
 if(!name||!email||!message){output.textContent="Please complete all fields.";output.classList.add("error");return;}
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){output.textContent="Please enter a valid email address.";output.classList.add("error");return;}
 output.textContent=`Thanks, ${name}! Your details passed validation. This demo does not send the message yet.`;
 output.classList.add("success");e.target.reset();
});