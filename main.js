const menuToggle=document.querySelector(".menu-toggle");
const navLinks=document.querySelector(".nav-links");
if(menuToggle&&navLinks){menuToggle.addEventListener("click",()=>{const isOpen=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",isOpen);});}
const currentPage=location.pathname.split("/").pop()||"index.html";
document.querySelectorAll(".nav-links a").forEach(link=>{if(link.getAttribute("href")===currentPage){link.classList.add("active");}});
const yearElement=document.getElementById("year");
if(yearElement){yearElement.textContent=new Date().getFullYear();}
const contactForm=document.getElementById("contact-form");
if(contactForm){contactForm.addEventListener("submit",event=>{event.preventDefault();const name=document.getElementById("name");const email=document.getElementById("email");const message=document.getElementById("message");const status=document.getElementById("form-status");const errors={name:name.value.trim()?"":"Please enter your name.",email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())?"":"Please enter a valid email address.",message:message.value.trim()?"":"Please enter a message."};let isValid=true;Object.entries(errors).forEach(([field,errorMessage])=>{const errorElement=document.querySelector(`[data-error-for="${field}"]`);errorElement.textContent=errorMessage;if(errorMessage){isValid=false;}});if(!isValid){status.textContent="";return;}status.textContent="Thank you! Your message has been validated.";contactForm.reset();});}