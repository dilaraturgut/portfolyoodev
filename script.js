
const temaButonu = document.getElementById('temaButonu');

temaButonu.addEventListener('click', () => {
    document.body.classList.toggle('koyu'); 
});


const filtreButonlar = document.querySelectorAll('#filtreler button');
const projeler = document.querySelectorAll('.proje');

filtreButonlar.forEach(btn => {
  btn.addEventListener('click', () => {
 const filtre = btn.textContent.toLowerCase(); 

  projeler.forEach(proje => {
            const tur = proje.getAttribute('data-tur').toLowerCase();
    if(filtre === 'hepsi' || tur === filtre) {
         proje.style.display = 'block';
   } else {
                proje.style.display = 'none';
   }
   });
  });
});