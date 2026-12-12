(function(){
'use strict';
const STORE='gs-lang';
const LANGS=[
{c:'id',n:'Bahasa Indonesia',s:'ID',h:'id'},
{c:'en',n:'English',s:'EN',h:'en'},
{c:'zh',n:'中文',s:'ZH',h:'zh-Hans'},
{c:'es',n:'Español',s:'ES',h:'es'},
{c:'hi',n:'हिन्दी',s:'HI',h:'hi'},
{c:'ja',n:'日本語',s:'JA',h:'ja'},
{c:'fr',n:'Français',s:'FR',h:'fr'}];
const ORDER=['en','zh','es','hi','ja','fr'];
const RAW=`Home|Home|主页|Inicio|होम|ホーム|Accueil
About|About|关于|Acerca de|परिचय|自己紹介|À propos
Education|Education|教育背景|Educación|शिक्षा|学歴|Formation
Experience|Experience|工作经历|Experiencia|अनुभव|職歴|Expérience
Katalog|Catalog|目录|Catálogo|कैटलॉग|カタログ|Catalogue
Hard Skill|Hard Skills|专业技能|Habilidades técnicas|तकनीकी कौशल|ハードスキル|Compétences techniques
Portfolio|Portfolio|作品集|Portafolio|पोर्टफोलियो|ポートフォリオ|Portfolio
Gallery|Gallery|相册|Galería|गैलरी|ギャラリー|Galerie
Contact|Contact|联系|Contacto|संपर्क|お問い合わせ|Contact
Koleksi|Collection|收藏|Colección|संग्रह|コレクション|Collection
Projects|Projects|项目|Proyectos|प्रोजेक्ट|プロジェクト|Projets
Certificates|Certificates|证书|Certificados|प्रमाणपत्र|資格・証明書|Certificats
Awards|Awards|奖项|Premios|पुरस्कार|受賞歴|Récompenses
Cari menu|Search menu|搜索菜单|Buscar en el menú|मेनू खोजें|メニューを検索|Rechercher dans le menu
Menu tidak ditemukan. Coba kata kunci lain.|No menu found. Try another keyword.|未找到菜单，请尝试其他关键词。|No se encontró el menú. Prueba con otra palabra clave.|मेनू नहीं मिला। कोई दूसरा शब्द आज़माएँ।|メニューが見つかりません。別のキーワードをお試しください。|Menu introuvable. Essayez un autre mot-clé.
Warna|Color|颜色|Color|रंग|カラー|Couleur
Lihat CV|View CV|查看简历|Ver CV|सीवी देखें|CVを見る|Voir le CV
Bagikan|Share|分享|Compartir|शेयर करें|共有|Partager
Atur|Settings|设置|Ajustes|सेटिंग|設定|Réglages
Animasi halus|Smooth animation|流畅动画|Animación suave|स्मूद एनिमेशन|スムーズなアニメーション|Animation fluide
Efek blur kaca|Glass blur effect|玻璃模糊效果|Efecto de vidrio esmerilado|ग्लास ब्लर इफ़ेक्ट|ガラスのぼかし効果|Effet de flou verre
Bahasa|Language|语言|Idioma|भाषा|言語|Langue
Pilih bahasa|Choose language|选择语言|Elegir idioma|भाषा चुनें|言語を選択|Choisir la langue
Login Admin|Admin Login|管理员登录|Acceso de administrador|एडमिन लॉगिन|管理者ログイン|Connexion admin
Login Untuk Manage|Sign in to manage|登录以进行管理|Inicia sesión para gestionar|मैनेज करने के लिए लॉगिन करें|ログインして管理|Connectez-vous pour gérer
Masuk|Sign in|登录|Entrar|लॉगिन|ログイン|Se connecter
Link disalin|Link copied|链接已复制|Enlace copiado|लिंक कॉपी हो गया|リンクをコピーしました|Lien copié
Tidak bisa menyalin link|Couldn’t copy the link|无法复制链接|No se pudo copiar el enlace|लिंक कॉपी नहीं हो सका|リンクをコピーできません|Impossible de copier le lien
Tidak Diputar|Not Playing|未在播放|Sin reproducir|कुछ नहीं चल रहा|再生していません|Aucune lecture
Pilih lagu di pemutar|Choose a song in the player|请在播放器中选择歌曲|Elige una canción en el reproductor|प्लेयर में गाना चुनें|プレーヤーで曲を選んでください|Choisissez un titre dans le lecteur
Audio belum tersedia|Audio not available yet|音频暂不可用|Audio aún no disponible|ऑडियो अभी उपलब्ध नहीं है|音声はまだ利用できません|Audio pas encore disponible
Buka menu|Open menu|打开菜单|Abrir menú|मेनू खोलें|メニューを開く|Ouvrir le menu
Tutup menu|Close menu|关闭菜单|Cerrar menú|मेनू बंद करें|メニューを閉じる|Fermer le menu
Menu navigasi|Navigation menu|导航菜单|Menú de navegación|नेविगेशन मेनू|ナビゲーションメニュー|Menu de navigation
Pemutar musik|Music player|音乐播放器|Reproductor de música|म्यूज़िक प्लेयर|ミュージックプレーヤー|Lecteur de musique
Sebelumnya|Previous|上一个|Anterior|पिछला|前へ|Précédent
Berikutnya|Next|下一个|Siguiente|अगला|次へ|Suivant
Putar|Play|播放|Reproducir|चलाएँ|再生|Lecture
Jeda|Pause|暂停|Pausa|रोकें|一時停止|Pause
Posisi lagu|Song position|播放进度|Posición de la canción|गाने की स्थिति|再生位置|Position du morceau
Foto profil|Profile photo|头像|Foto de perfil|प्रोफ़ाइल फ़ोटो|プロフィール写真|Photo de profil
Tutup|Close|关闭|Cerrar|बंद करें|閉じる|Fermer
WELCOME TO MY PORTFOLIO|WELCOME TO MY PORTFOLIO|欢迎来到我的作品集|BIENVENIDO A MI PORTAFOLIO|मेरे पोर्टफोलियो में आपका स्वागत है|ポートフォリオへようこそ|BIENVENUE SUR MON PORTFOLIO
SCROLL ↓|SCROLL ↓|向下滚动 ↓|DESLIZA ↓|स्क्रॉल करें ↓|スクロール ↓|DÉFILER ↓
PORTOFOLIO|PORTFOLIO|作品集|PORTAFOLIO|पोर्टफोलियो|ポートフォリオ|PORTFOLIO
About Me|About Me|关于我|Sobre mí|मेरे बारे में|私について|À propos de moi
Portofolio|Portfolio|作品集|Portafolio|पोर्टफोलियो|ポートフォリオ|Portfolio
Hi, I’m|Hi, I’m|你好，我是|Hola, soy|नमस्ते, मैं|こんにちは、私は|Bonjour, je suis
📄 View CV|📄 View CV|📄 查看简历|📄 Ver CV|📄 सीवी देखें|📄 CVを見る|📄 Voir le CV
</> View Projects|</> View Projects|</> 查看项目|</> Ver proyectos|</> प्रोजेक्ट देखें|</> プロジェクトを見る|</> Voir les projets
</> Projects|</> Projects|</> 项目|</> Proyectos|</> प्रोजेक्ट|</> プロジェクト|</> Projets
🎓 Certificates|🎓 Certificates|🎓 证书|🎓 Certificados|🎓 प्रमाणपत्र|🎓 資格・証明書|🎓 Certificats
🏆 Awards|🏆 Awards|🏆 奖项|🏆 Premios|🏆 पुरस्कार|🏆 受賞歴|🏆 Récompenses
Penguasaan teknologi dan tools yang saya gunakan|Mastery of the technologies and tools I use|我所使用的技术与工具的掌握程度|Dominio de las tecnologías y herramientas que uso|मैं जिन तकनीकों और टूल्स का उपयोग करता हूँ उन पर पकड़|私が使う技術とツールの習熟度|Maîtrise des technologies et des outils que j’utilise
✉️ Kirim Pesan|✉️ Send a Message|✉️ 发送消息|✉️ Enviar un mensaje|✉️ संदेश भेजें|✉️ メッセージを送る|✉️ Envoyer un message
➤ Kirim Pesan|➤ Send Message|➤ 发送消息|➤ Enviar mensaje|➤ संदेश भेजें|➤ メッセージを送信|➤ Envoyer le message
💬 Tulis Komentar|💬 Write a Comment|💬 写评论|💬 Escribir un comentario|💬 टिप्पणी लिखें|💬 コメントを書く|💬 Écrire un commentaire
💬 Komentar|💬 Comments|💬 评论|💬 Comentarios|💬 टिप्पणियाँ|💬 コメント|💬 Commentaires
➤ Kirim Komentar|➤ Post Comment|➤ 发表评论|➤ Publicar comentario|➤ टिप्पणी भेजें|➤ コメントを投稿|➤ Publier le commentaire
Nama|Name|姓名|Nombre|नाम|名前|Nom
Email|Email|邮箱|Correo electrónico|ईमेल|メール|E-mail
Pesan|Message|留言|Mensaje|संदेश|メッセージ|Message
Komentar|Comment|评论|Comentario|टिप्पणी|コメント|Commentaire
Nama Anda|Your name|您的姓名|Tu nombre|आपका नाम|お名前|Votre nom
Email Anda|Your email|您的邮箱|Tu correo electrónico|आपका ईमेल|メールアドレス|Votre e-mail
Ada yang mau didiskusikan? Langsung kirim pesan aja ya...|Something to discuss? Just send a message...|有想聊的事吗？直接发消息给我吧...|¿Algo de lo que quieras hablar? Envía un mensaje...|कुछ बात करनी है? बस संदेश भेज दीजिए...|相談したいことはありますか？お気軽にメッセージをどうぞ...|Un sujet à discuter ? Envoyez-moi simplement un message...
Masukkan nama kamu|Enter your name|请输入你的姓名|Escribe tu nombre|अपना नाम लिखें|名前を入力してください|Saisissez votre nom
Tulis komentar kamu di sini...|Write your comment here...|在这里写下你的评论...|Escribe tu comentario aquí...|अपनी टिप्पणी यहाँ लिखें...|ここにコメントを書いてください...|Écrivez votre commentaire ici...
Find Me|Find Me|找到我|Encuéntrame|मुझे खोजें|SNSで探す|Retrouvez-moi
Memuat foto…|Loading photo…|正在加载照片…|Cargando foto…|फ़ोटो लोड हो रही है…|写真を読み込み中…|Chargement de la photo…
Memuat gambar…|Loading image…|正在加载图片…|Cargando imagen…|तस्वीर लोड हो रही है…|画像を読み込み中…|Chargement de l’image…
Pesan terkirim, terima kasih!|Message sent, thank you!|消息已发送，谢谢！|¡Mensaje enviado, gracias!|संदेश भेज दिया गया, धन्यवाद!|メッセージを送信しました。ありがとうございます！|Message envoyé, merci !
Gagal mengirim, coba lagi.|Failed to send, please try again.|发送失败，请重试。|No se pudo enviar, inténtalo de nuevo.|भेजने में विफल, कृपया फिर कोशिश करें।|送信に失敗しました。もう一度お試しください。|Échec de l’envoi, veuillez réessayer.
Belum ada komentar. Jadilah yang pertama!|No comments yet. Be the first!|还没有评论，来做第一个吧！|Aún no hay comentarios. ¡Sé el primero!|अभी कोई टिप्पणी नहीं। पहले बनें!|まだコメントがありません。最初のコメントをどうぞ！|Pas encore de commentaires. Soyez le premier !
Memuat komentar...|Loading comments...|正在加载评论...|Cargando comentarios...|टिप्पणियाँ लोड हो रही हैं...|コメントを読み込み中...|Chargement des commentaires...
Komentar terkirim.|Comment sent.|评论已发送。|Comentario enviado.|टिप्पणी भेज दी गई।|コメントを送信しました。|Commentaire envoyé.
Isi nama dan komentar dulu ya.|Please enter your name and comment first.|请先填写姓名和评论。|Escribe primero tu nombre y comentario.|पहले अपना नाम और टिप्पणी लिखें।|先に名前とコメントを入力してください。|Veuillez d’abord saisir votre nom et votre commentaire.
Mengirim...|Sending...|发送中...|Enviando...|भेजा जा रहा है...|送信中...|Envoi...
Gagal mengirim. Cek koneksi internet lalu coba lagi.|Failed to send. Check your internet connection and try again.|发送失败，请检查网络后重试。|No se pudo enviar. Revisa tu conexión a internet e inténtalo de nuevo.|भेजने में विफल। इंटरनेट कनेक्शन जाँचकर फिर कोशिश करें।|送信に失敗しました。ネット接続を確認してもう一度お試しください。|Échec de l’envoi. Vérifiez votre connexion internet et réessayez.
Menghubungkan|Connecting|连接中|Conectando|कनेक्ट हो रहा है|接続中|Connexion
Menyambung ulang|Reconnecting|正在重新连接|Reconectando|दोबारा कनेक्ट हो रहा है|再接続中|Reconnexion
Offline|Offline|离线|Sin conexión|ऑफ़लाइन|オフライン|Hors ligne
Sedang menghubungkan ke database...|Connecting to the database...|正在连接数据库...|Conectando con la base de datos...|डेटाबेस से कनेक्ट हो रहा है...|データベースに接続中...|Connexion à la base de données...
Terhubung. Komentar baru muncul langsung.|Connected. New comments appear instantly.|已连接，新评论会即时显示。|Conectado. Los comentarios nuevos aparecen al instante.|कनेक्ट हो गया। नई टिप्पणियाँ तुरंत दिखती हैं।|接続しました。新しいコメントはすぐに表示されます。|Connecté. Les nouveaux commentaires apparaissent instantanément.
Tidak terhubung. Mencoba lagi otomatis.|Not connected. Retrying automatically.|未连接，正在自动重试。|Sin conexión. Reintentando automáticamente.|कनेक्ट नहीं है। अपने-आप फिर कोशिश हो रही है।|未接続です。自動的に再試行しています。|Non connecté. Nouvelle tentative automatique.
Browser ini belum mendukung komentar live.|This browser doesn’t support live comments yet.|此浏览器暂不支持实时评论。|Este navegador aún no admite comentarios en vivo.|यह ब्राउज़र अभी लाइव टिप्पणियाँ सपोर्ट नहीं करता।|このブラウザはまだライブコメントに対応していません。|Ce navigateur ne prend pas encore en charge les commentaires en direct.
Music|Music|音乐|Música|संगीत|ミュージック|Musique
Playlist|Playlist|播放列表|Lista de reproducción|प्लेलिस्ट|プレイリスト|Playlist
Playlist pilihan|Featured playlist|精选播放列表|Lista destacada|चुनिंदा प्लेलिस्ट|おすすめプレイリスト|Playlist sélection
Acak|Shuffle|随机播放|Aleatorio|शफ़ल|シャッフル|Aléatoire
Ulangi|Repeat|循环播放|Repetir|दोहराएँ|リピート|Répéter
Bisukan|Mute|静音|Silenciar|म्यूट|ミュート|Couper le son
Volume|Volume|音量|Volumen|वॉल्यूम|音量|Volume
Daftar pasar|Market list|行情列表|Lista de mercados|बाज़ार सूची|マーケット一覧|Liste des marchés
Jenis chart|Chart type|图表类型|Tipo de gráfico|चार्ट प्रकार|チャートの種類|Type de graphique
Coba lagi|Try again|重试|Reintentar|फिर कोशिश करें|再試行|Réessayer
Coba lagi sebentar.|Please try again shortly.|请稍后再试。|Inténtalo de nuevo en un momento.|थोड़ी देर बाद फिर कोशिश करें।|しばらくしてからもう一度お試しください。|Réessayez dans un instant.
Data belum bisa dimuat|Data can’t be loaded yet|暂时无法加载数据|Aún no se pueden cargar los datos|डेटा अभी लोड नहीं हो सका|データをまだ読み込めません|Impossible de charger les données
Terlalu banyak permintaan. Tunggu sebentar.|Too many requests. Please wait a moment.|请求过多，请稍候。|Demasiadas solicitudes. Espera un momento.|बहुत ज़्यादा अनुरोध। कृपया थोड़ा रुकें।|リクエストが多すぎます。しばらくお待ちください。|Trop de requêtes. Veuillez patienter.
Emas (PAXG)|Gold (PAXG)|黄金 (PAXG)|Oro (PAXG)|सोना (PAXG)|金 (PAXG)|Or (PAXG)
Cari produk|Search products|搜索产品|Buscar productos|प्रोडक्ट खोजें|製品を検索|Rechercher un produit
Cari project atau produk|Search projects or products|搜索项目或产品|Buscar proyectos o productos|प्रोजेक्ट या प्रोडक्ट खोजें|プロジェクトまたは製品を検索|Rechercher un projet ou un produit
Explorer project|Project explorer|项目浏览器|Explorador de proyectos|प्रोजेक्ट एक्सप्लोरर|プロジェクトエクスプローラー|Explorateur de projets
Kembali ke website|Back to website|返回网站|Volver al sitio web|वेबसाइट पर वापस जाएँ|ウェブサイトに戻る|Retour au site
Produk lain|Other products|其他产品|Otros productos|अन्य प्रोडक्ट|その他の製品|Autres produits
Tampilan daftar|List view|列表视图|Vista de lista|सूची दृश्य|リスト表示|Vue en liste
Tampilan grid|Grid view|网格视图|Vista de cuadrícula|ग्रिड दृश्य|グリッド表示|Vue en grille
Tampilan|View|视图|Vista|दृश्य|表示|Affichage
Aplikasi Projects|Projects app|项目应用|Aplicación de proyectos|प्रोजेक्ट ऐप|プロジェクトアプリ|Application de projets
Belum ada produk|No products yet|暂无产品|Aún no hay productos|अभी कोई प्रोडक्ट नहीं|製品はまだありません|Aucun produit pour l’instant
Berjalan|Running|运行中|En ejecución|चालू|稼働中|En cours
Dokumentasi|Documentation|文档|Documentación|दस्तावेज़ीकरण|ドキュメント|Documentation
Hubungi|Contact us|联系我们|Contactar|संपर्क करें|連絡する|Nous contacter
Kategori|Category|分类|Categoría|श्रेणी|カテゴリ|Catégorie
Konsep|Concept|概念|Concepto|कॉन्सेप्ट|コンセプト|Concept
Lainnya|More|更多|Más|और|その他|Plus
Lihat detail|View details|查看详情|Ver detalles|विवरण देखें|詳細を見る|Voir les détails
Live Demo|Live Demo|在线演示|Demo en vivo|लाइव डेमो|ライブデモ|Démo en direct
Order|Order|订购|Pedir|ऑर्डर करें|注文する|Commander
Peran|Role|角色|Rol|भूमिका|役割|Rôle
Produk tidak ditemukan|Product not found|未找到产品|Producto no encontrado|प्रोडक्ट नहीं मिला|製品が見つかりません|Produit introuvable
Produk|Products|产品|Productos|प्रोडक्ट|製品|Produits
Project tidak ditemukan|Project not found|未找到项目|Proyecto no encontrado|प्रोजेक्ट नहीं मिला|プロジェクトが見つかりません|Projet introuvable
Project|Project|项目|Proyecto|प्रोजेक्ट|プロジェクト|Projet
Breadcrumb|Breadcrumb|面包屑导航|Ruta de navegación|ब्रेडक्रंब|パンくずリスト|Fil d’Ariane
Buka folder {0}|Open {0} folder|打开{0}文件夹|Abrir carpeta {0}|{0} फ़ोल्डर खोलें|{0}フォルダを開く|Ouvrir le dossier {0}
Lihat semua {0}|View all {0}|查看全部{0}|Ver todo en {0}|सभी {0} देखें|{0}をすべて見る|Voir tout : {0}
{0}. All Rights Reserved.|{0}. All Rights Reserved.|{0}。版权所有。|{0}. Todos los derechos reservados.|{0}। सर्वाधिकार सुरक्षित।|{0}。無断転載を禁じます。|{0}. Tous droits réservés.`;
const DICT=Object.create(null);
RAW.split('\n').forEach(line=>{const p=line.split('|');const e=Object.create(null);ORDER.forEach((c,i)=>{if(p[i+1])e[c]=p[i+1]});DICT[p[0]]=e});
const PAT=[
[/^Buka folder (.+)$/,'Buka folder {0}',true],
[/^Lihat semua (.+)$/,'Lihat semua {0}',true],
[/^(©\s*\d{4}\s.+?)\.?\s*All Rights Reserved\.?$/,'{0}. All Rights Reserved.',false]];
const SKIP='.gs-root,script,style,textarea,#own,#skills-chart,#catalog,.pc,.tl,.chip,.fm,.pk,.lb figcaption';
const ATTRS=['placeholder','aria-label','title'];
const TXT=new WeakMap(),ATT=new WeakMap(),SPL=new WeakMap(),HOOKS=[];
const valid=c=>LANGS.some(l=>l.c===c);
const load=()=>{try{const v=JSON.parse(localStorage.getItem(STORE));return valid(v)?v:'id'}catch(e){return'id'}};
const save=c=>{try{localStorage.setItem(STORE,JSON.stringify(c))}catch(e){}};
let lang=load(),mo=null;
function t(s){
if(lang==='id')return s;
const e=DICT[s];
return e&&e[lang]?e[lang]:s}
function lookup(core){
if(lang==='id')return null;
const e=DICT[core];
if(e&&e[lang]&&e[lang]!==core)return e[lang];
for(let i=0;i<PAT.length;i++){
const m=PAT[i][0].exec(core);
if(!m)continue;
const tp=DICT[PAT[i][1]];
if(!tp||!tp[lang])continue;
return tp[lang].replace('{0}',PAT[i][2]?t(m[1]):m[1])}
return null}
function conv(s){
const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s);
if(!m[2])return null;
const r=lookup(m[2]);
return r===null?null:m[1]+r+m[3]}
function skip(n){
const e=n.nodeType===1?n:n.parentElement;
if(!e)return true;
if(e.closest(SKIP))return true;
return !!e.closest('.cl')&&!e.closest('.cm0')}
function text(n){
let r=TXT.get(n);
if(!r||n.data!==r.t){
const v=conv(n.data);
if(v===null||skip(n))return;
TXT.set(n,{o:n.data,t:v});
n.data=v;
return}
const v=conv(r.o),nt=v===null?r.o:v;
if(n.data!==nt)n.data=nt;
r.t=nt}
function attrs(el){
let m=ATT.get(el);
for(let i=0;i<ATTRS.length;i++){
const a=ATTRS[i];
if(!el.hasAttribute(a))continue;
const cur=el.getAttribute(a);
let r=m&&m[a];
if(!r||cur!==r.t){
const v=conv(cur);
if(v===null||skip(el))continue;
if(!m){m={};ATT.set(el,m)}
m[a]={o:cur,t:v};
el.setAttribute(a,v);
continue}
const v=conv(r.o),nt=v===null?r.o:v;
if(cur!==nt)el.setAttribute(a,nt);
r.t=nt}}
function walk(root){
if(root.nodeType===3){text(root);return}
if(root.nodeType!==1)return;
attrs(root);
const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,null);
let n;
while((n=w.nextNode())){if(n.nodeType===3)text(n);else attrs(n)}}
function build(el,s){
el.setAttribute('aria-label',s);
el.textContent='';
let k=0;
s.split(' ').forEach((w,wi,a)=>{
const sp=document.createElement('span');
sp.className='w';
sp.setAttribute('aria-hidden','true');
Array.from(w).forEach(ch=>{
const c=document.createElement('span');
c.className='c';
c.style.setProperty('--k',k++);
c.textContent=ch;
sp.appendChild(c)});
el.appendChild(sp);
if(wi<a.length-1){el.appendChild(document.createTextNode(' '));k++}})}
function heads(){
const list=document.querySelectorAll('h2.t.sp,#hh>span.sp');
for(let i=0;i<list.length;i++){
const el=list[i];
let r=SPL.get(el);
const cur=el.getAttribute('aria-label');
if(!r||cur!==r.t){
if(!cur)continue;
r={o:cur,t:cur};
SPL.set(el,r)}
const v=lookup(r.o),nt=v===null?r.o:v;
if(cur!==nt)build(el,nt);
r.t=nt}}
const TITLE_RX=(()=>{
const all=['Portofolio'];
ORDER.forEach(c=>{const v=DICT.Portofolio[c];if(v&&all.indexOf(v)<0)all.push(v)});
return new RegExp('\\|\\s*('+all.join('|')+')$')})();
function title(){
const cur=document.title,nt=cur.replace(TITLE_RX,'| '+t('Portofolio'));
if(nt!==cur)document.title=nt}
function apply(){
if(mo)mo.takeRecords();
walk(document.body);
heads();
title();
document.documentElement.lang=LANGS.filter(l=>l.c===lang)[0].h;
if(mo)mo.takeRecords()}
function onMut(list){
if(lang!=='id'){
for(let i=0;i<list.length;i++){
const m=list[i];
if(m.type==='childList'){
if(m.target.nodeName==='TITLE'){title();continue}
for(let j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}
else if(m.type==='characterData'){
if(m.target.parentNode&&m.target.parentNode.nodeName==='TITLE')title();
else text(m.target)}
else if(m.type==='attributes')attrs(m.target)}
heads()}
mo.takeRecords()}
function set(c){
if(!valid(c))return;
lang=c;
save(c);
apply();
HOOKS.slice().forEach(fn=>{try{fn(c)}catch(e){}});
document.dispatchEvent(new CustomEvent('lang-change',{detail:c}))}
function on(fn){
HOOKS.push(fn);
return()=>{const i=HOOKS.indexOf(fn);if(i>-1)HOOKS.splice(i,1)}}
function name(c){const l=LANGS.filter(x=>x.c===c)[0];return l?l.n:c}
window.I18N={langs:LANGS,t,set,on,name,get lang(){return lang}};
mo=new MutationObserver(onMut);
mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
if(lang!=='id')apply();
else document.documentElement.lang='id'
})();
