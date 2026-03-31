// Soal 1
const judul = document.querySelector('.main-article > h1');

 
judul.style.color = '#3b82f6';
console.log('Warna judul berhasil diubah.');


// Soal 2 ()
const artikel = document.querySelector('.main-article');


const innerTextJudul = document.querySelector('h1');

Judul.addEventListener('click', function() {
  artikel.classList.toggle('highlight');
});


// Soal 3 ()
const input = document.querySelector('#filter-kategori');
const items = document.querySelectorAll('.sidebar-widget li');


input.addEventListener('input', function() {
  const keyword = input.value.toLowerCase();
  items.forEach(function(item) {
    const teks = item.innerText.toLowerCase();
    if (teks = keyword) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }  
  });
});



// Soal B2
document.querySelectorAll(".main-article p")

// Soal B3