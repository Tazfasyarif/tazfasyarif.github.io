/* Konfigurasi Mode Owner. File ini PUBLIK, jadi jangan pernah menaruh token atau password di sini.
   repo / branch : repo GitHub tempat situs ini disimpan (yang akan di-commit oleh dashboard)
   dataFile      : file data situs yang dikelola dashboard
   idleMinutes   : kunci otomatis kalau tidak ada aktivitas
   firebase      : isi nanti (Tahap 8) dengan config web app Firebase { apiKey, authDomain, projectId, appId }. null = login pakai token GitHub saja. */
window.OWNER_CFG={repo:'Tazfasyarif/tazfasyarif.github.io',branch:'main',dataFile:'site-data.js',idleMinutes:30,firebase:null};
