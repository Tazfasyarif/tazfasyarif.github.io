/* =====================================================================
   DATA PROJECT & PRODUK  (edit file ini saja untuk update isi app Projects)
   ---------------------------------------------------------------------
   Struktur: APPDATA.projects = [ project, project, ... ]
   Setiap project punya  products: [ produk, produk, ... ]  (produk ada DI DALAM project)

   PROJECT
     id        slug unik, huruf kecil tanpa spasi (dipakai di URL: #/projects/<id>)
     t         judul
     cat       kategori (jadi tombol filter otomatis)
     status    'Selesai' | 'Berjalan' | 'Konsep'
     year      tahun, mis. '2026'
     role      peran kamu di project ini
     d         deskripsi singkat (tampil di kartu)
     long      penjelasan panjang (tampil di halaman detail). Kosong = pakai d
     img       foto cover, mis. 'img/projects/toko.jpg'. Kosong = cover gradient otomatis
     c         ['#warna1','#warna2'] untuk cover gradient kalau belum ada foto
     tags      ['HTML','CSS',...]  teknologi / stack
     features  ['Fitur utama 1', ...]
     links     { demo:'', repo:'', docs:'', contact:'' }  (isi URL https://..., kosong = tombol tidak muncul)
     products  [ ...produk ]

   PRODUK (di dalam project)
     id        slug unik DI DALAM project itu
     t         nama produk
     badge     label kecil, mis. 'v1.0' / 'Baru' / 'Beta'
     price     harga / 'Gratis' / '' (kosong = tidak tampil)
     status    opsional, sama seperti project
     d         deskripsi singkat (kartu)
     long      penjelasan panjang (halaman detail)
     img       foto utama;  gallery: ['img/a.jpg','img/b.jpg'] untuk foto tambahan
     features  ['Fitur 1', ...]
     specs     [['Label','Isi'], ['Platform','Telegram'], ...]
     links     { demo:'', repo:'', docs:'', contact:'', buy:'', download:'' }
   ===================================================================== */
window.APPDATA={
meta:{title:'Projects',subtitle:'Kumpulan project dan produk yang saya bangun. Pilih project untuk melihat produk di dalamnya.'},
projects:[

/* ---------- CONTOH LENGKAP: semua field terisi, jadikan patokan ---------- */
{id:'contoh-lengkap',t:'Contoh Project Lengkap',cat:'Website',status:'Selesai',year:'2026',role:'Full-stack Developer',
 d:'Contoh project dengan semua field terisi: cover, fitur, tech stack, link, dan beberapa produk di dalamnya.',
 long:'Ini penjelasan panjang project. Ceritakan latar belakang, masalah yang diselesaikan, cara kerjanya, dan hasil akhirnya. Teks ini tampil di halaman detail project. Ganti dengan ceritamu sendiri.',
 img:'',c:['#4c82ff','#7650ee'],
 tags:['HTML','CSS','JavaScript','Node.js','MongoDB'],
 features:['Dashboard admin untuk kelola konten','Login aman dan sistem role','Notifikasi otomatis ke Telegram','Responsif di HP dan desktop'],
 links:{demo:'',repo:'',docs:'',contact:''},
 products:[
  {id:'produk-satu',t:'Produk Satu',badge:'v1.0',price:'Gratis',status:'Selesai',
   d:'Deskripsi singkat produk satu: fungsi utama dan manfaatnya.',
   long:'Penjelasan panjang produk satu. Jelaskan cara pakai, siapa targetnya, dan apa yang membedakannya.',
   img:'',gallery:[],
   features:['Fitur utama pertama','Fitur utama kedua','Fitur utama ketiga'],
   specs:[['Platform','Web'],['Bahasa','JavaScript'],['Lisensi','Pribadi'],['Update terakhir','Desember 2026']],
   links:{demo:'',repo:'',docs:'',contact:'',buy:'',download:''}},
  {id:'produk-dua',t:'Produk Dua',badge:'Beta',price:'',status:'Berjalan',
   d:'Deskripsi singkat produk dua yang masih dalam pengembangan.',
   long:'',img:'',gallery:[],features:['Fitur A','Fitur B'],specs:[['Platform','Telegram']],links:{}},
  {id:'produk-tiga',t:'Produk Tiga',badge:'Baru',price:'Rp 0',status:'Konsep',
   d:'Deskripsi singkat produk tiga yang masih berupa konsep.',long:'',img:'',gallery:[],features:[],specs:[],links:{}}
 ]},

/* ---------- TEMPLATE KOSONG: tinggal ganti judul, deskripsi, dan produknya ---------- */
{id:'project-2',t:'Nama Project 2',cat:'Bot',status:'Berjalan',year:'2026',role:'Developer',
 d:'Deskripsi singkat project 2: apa masalahnya dan apa hasilnya.',long:'',img:'',c:['#2dd4a3','#0f9e76'],
 tags:['Python','Telegram','MongoDB'],features:[],links:{},
 products:[
  {id:'produk-2a',t:'Nama Produk 2A',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}},
  {id:'produk-2b',t:'Nama Produk 2B',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}},
  {id:'produk-2c',t:'Nama Produk 2C',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}}
 ]},

{id:'project-3',t:'Nama Project 3',cat:'Automation',status:'Selesai',year:'2026',role:'Developer',
 d:'Deskripsi singkat project 3: apa masalahnya dan apa hasilnya.',long:'',img:'',c:['#ff8a5c','#e8583a'],
 tags:['Node.js','WhatsApp','PM2'],features:[],links:{},
 products:[
  {id:'produk-3a',t:'Nama Produk 3A',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}},
  {id:'produk-3b',t:'Nama Produk 3B',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}}
 ]},

{id:'project-4',t:'Nama Project 4',cat:'Website',status:'Berjalan',year:'2026',role:'Developer',
 d:'Deskripsi singkat project 4: apa masalahnya dan apa hasilnya.',long:'',img:'',c:['#9a7bff','#6a4de0'],
 tags:['HTML','CSS','JS'],features:[],links:{},
 products:[
  {id:'produk-4a',t:'Nama Produk 4A',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}},
  {id:'produk-4b',t:'Nama Produk 4B',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}},
  {id:'produk-4c',t:'Nama Produk 4C',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}}
 ]},

{id:'project-5',t:'Nama Project 5',cat:'Desain',status:'Selesai',year:'2025',role:'Designer',
 d:'Deskripsi singkat project 5: apa masalahnya dan apa hasilnya.',long:'',img:'',c:['#f472b6','#c026d3'],
 tags:['Figma','Photoshop'],features:[],links:{},
 products:[
  {id:'produk-5a',t:'Nama Produk 5A',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}},
  {id:'produk-5b',t:'Nama Produk 5B',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}}
 ]},

{id:'project-6',t:'Nama Project 6',cat:'Tools',status:'Konsep',year:'2026',role:'Developer',
 d:'Deskripsi singkat project 6: apa masalahnya dan apa hasilnya.',long:'',img:'',c:['#fbbf24','#d97706'],
 tags:['Linux','VPS','Bash'],features:[],links:{},
 products:[
  {id:'produk-6a',t:'Nama Produk 6A',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}},
  {id:'produk-6b',t:'Nama Produk 6B',badge:'',price:'',d:'Deskripsi singkat produk.',long:'',img:'',gallery:[],features:[],specs:[],links:{}}
 ]}

]};
