
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if(menuToggle){ menuToggle.addEventListener('click', ()=> mainNav.classList.toggle('open')); }
document.querySelectorAll('.nav a').forEach(link=>{ link.addEventListener('click', ()=> mainNav.classList.remove('open')); });

const form = document.getElementById('quoteForm');
const emailBtn = document.getElementById('emailBtn');
const whatsappBtn = document.getElementById('whatsappBtn');

function buildMessage(){
  const data = new FormData(form);
  return `Request for Quotation

Company: ${data.get('company') || ''}
Contact Person: ${data.get('person') || ''}
Phone: ${data.get('phone') || ''}
Email: ${data.get('email') || ''}
Service Required: ${data.get('service') || ''}
Location: ${data.get('location') || ''}

Requirement Details:
${data.get('details') || ''}`;
}
if(emailBtn){ emailBtn.addEventListener('click', ()=> {
  const subject = encodeURIComponent('Request for Quotation - Ben Yamani Website');
  const body = encodeURIComponent(buildMessage());
  window.location.href = `mailto:yamani@benyamani.com?subject=${subject}&body=${body}`;
});}
if(whatsappBtn){ whatsappBtn.addEventListener('click', ()=> {
  const text = encodeURIComponent(buildMessage());
  window.open(`https://wa.me/967773311662?text=${text}`, '_blank');
});}

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
document.querySelectorAll('.gallery-item').forEach(item=>{
  item.addEventListener('click', (e)=>{
    e.preventDefault();
    lightboxImage.src = item.getAttribute('href');
    lightbox.classList.add('active');
  });
});
if(lightboxClose){ lightboxClose.addEventListener('click', ()=> lightbox.classList.remove('active')); }
if(lightbox){ lightbox.addEventListener('click', (e)=> { if(e.target === lightbox) lightbox.classList.remove('active'); }); }
