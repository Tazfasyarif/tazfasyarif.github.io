/* Konfigurasi Mode Owner. File ini PUBLIK, jadi jangan pernah menaruh token atau password di sini.
   repo / branch : repo GitHub tempat situs ini disimpan (yang akan di-commit oleh dashboard)
   dataFile      : file data situs yang dikelola dashboard
   idleMinutes   : kunci otomatis kalau tidak ada aktivitas
   supabase      : { url, anonKey, table? } (table default 'site_content' = data situs, Tahap 8b; bucket default 'media' = penyimpanan foto dan lagu, Tahap 8c) project Supabase untuk gerbang login email + sandi (Tahap 8a). Hanya kunci publishable (sb_publishable_...) yang boleh di sini, JANGAN pernah service_role/secret. null = login pakai token GitHub saja.
   firebase      : tidak dipakai (komentar punya konfigurasi sendiri di comments.js). */
window.OWNER_CFG={repo:'Tazfasyarif/tazfasyarif.github.io',branch:'main',dataFile:'site-data.js',idleMinutes:30,firebase:null,supabase:{url:'https://yyexlediwsjahflbifwm.supabase.co',anonKey:'sb_publishable_LThvKT91AXJ6nOVkwoHqaA_QEJVK3Kr',table:'site_content',bucket:'media'}  /* requireGithub:true = minta token GitHub lagi sebagai langkah 2 (mode lama) */};
