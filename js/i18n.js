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
{c:'fr',n:'Français',s:'FR',h:'fr'},
{c:'ko',n:'한국어',s:'KO',h:'ko'}];
const ORDER=['en','zh','es','hi','ja','fr','ko'];
const RAW=`Home|Home|主页|Inicio|होम|ホーム|Accueil|홈
About|About|关于|Acerca de|परिचय|自己紹介|À propos|소개
Education|Education|教育背景|Educación|शिक्षा|学歴|Formation|학력
Experience|Experience|工作经历|Experiencia|अनुभव|職歴|Expérience|경력
Katalog|Catalog|目录|Catálogo|कैटलॉग|カタログ|Catalogue|카탈로그
Hard Skill|Hard Skills|专业技能|Habilidades técnicas|तकनीकी कौशल|ハードスキル|Compétences techniques|하드 스킬
Portfolio|Portfolio|作品集|Portafolio|पोर्टफोलियो|ポートフォリオ|Portfolio|포트폴리오
Gallery|Gallery|相册|Galería|गैलरी|ギャラリー|Galerie|갤러리
Contact|Contact|联系|Contacto|संपर्क|お問い合わせ|Contact|연락처
Koleksi|Collection|收藏|Colección|संग्रह|コレクション|Collection|컬렉션
Projects|Projects|项目|Proyectos|प्रोजेक्ट|プロジェクト|Projets|프로젝트
Certificates|Certificates|证书|Certificados|प्रमाणपत्र|資格・証明書|Certificats|자격증
Awards|Awards|奖项|Premios|पुरस्कार|受賞歴|Récompenses|수상
Cari menu|Search menu|搜索菜单|Buscar en el menú|मेनू खोजें|メニューを検索|Rechercher dans le menu|메뉴 검색
Menu tidak ditemukan. Coba kata kunci lain.|No menu found. Try another keyword.|未找到菜单，请尝试其他关键词。|No se encontró el menú. Prueba con otra palabra clave.|मेनू नहीं मिला। कोई दूसरा शब्द आज़माएँ।|メニューが見つかりません。別のキーワードをお試しください。|Menu introuvable. Essayez un autre mot-clé.|메뉴를 찾을 수 없습니다. 다른 키워드를 입력해 보세요.
Warna|Color|颜色|Color|रंग|カラー|Couleur|색상
Lihat CV|View CV|查看简历|Ver CV|सीवी देखें|CVを見る|Voir le CV|이력서 보기
Bagikan|Share|分享|Compartir|शेयर करें|共有|Partager|공유
Atur|Settings|设置|Ajustes|सेटिंग|設定|Réglages|설정
Animasi halus|Smooth animation|流畅动画|Animación suave|स्मूद एनिमेशन|スムーズなアニメーション|Animation fluide|부드러운 애니메이션
Efek blur kaca|Glass blur effect|玻璃模糊效果|Efecto de vidrio esmerilado|ग्लास ब्लर इफ़ेक्ट|ガラスのぼかし効果|Effet de flou verre|유리 블러 효과
Bahasa|Language|语言|Idioma|भाषा|言語|Langue|언어
Pilih bahasa|Choose language|选择语言|Elegir idioma|भाषा चुनें|言語を選択|Choisir la langue|언어 선택
Login Admin|Admin Login|管理员登录|Acceso de administrador|एडमिन लॉगिन|管理者ログイン|Connexion admin|관리자 로그인
Login Untuk Manage|Sign in to manage|登录以进行管理|Inicia sesión para gestionar|मैनेज करने के लिए लॉगिन करें|ログインして管理|Connectez-vous pour gérer|로그인하여 관리
Masuk|Sign in|登录|Entrar|लॉगिन|ログイン|Se connecter|로그인
Link disalin|Link copied|链接已复制|Enlace copiado|लिंक कॉपी हो गया|リンクをコピーしました|Lien copié|링크가 복사되었습니다
Tidak bisa menyalin link|Couldn’t copy the link|无法复制链接|No se pudo copiar el enlace|लिंक कॉपी नहीं हो सका|リンクをコピーできません|Impossible de copier le lien|링크를 복사할 수 없습니다
Tidak Diputar|Not Playing|未在播放|Sin reproducir|कुछ नहीं चल रहा|再生していません|Aucune lecture|재생 중 아님
Pilih lagu di pemutar|Choose a song in the player|请在播放器中选择歌曲|Elige una canción en el reproductor|प्लेयर में गाना चुनें|プレーヤーで曲を選んでください|Choisissez un titre dans le lecteur|플레이어에서 곡을 선택하세요
Audio belum tersedia|Audio not available yet|音频暂不可用|Audio aún no disponible|ऑडियो अभी उपलब्ध नहीं है|音声はまだ利用できません|Audio pas encore disponible|오디오를 아직 사용할 수 없습니다
Buka menu|Open menu|打开菜单|Abrir menú|मेनू खोलें|メニューを開く|Ouvrir le menu|메뉴 열기
Tutup menu|Close menu|关闭菜单|Cerrar menú|मेनू बंद करें|メニューを閉じる|Fermer le menu|메뉴 닫기
Menu navigasi|Navigation menu|导航菜单|Menú de navegación|नेविगेशन मेनू|ナビゲーションメニュー|Menu de navigation|내비게이션 메뉴
Pemutar musik|Music player|音乐播放器|Reproductor de música|म्यूज़िक प्लेयर|ミュージックプレーヤー|Lecteur de musique|음악 플레이어
Sebelumnya|Previous|上一个|Anterior|पिछला|前へ|Précédent|이전
Berikutnya|Next|下一个|Siguiente|अगला|次へ|Suivant|다음
Putar|Play|播放|Reproducir|चलाएँ|再生|Lecture|재생
Jeda|Pause|暂停|Pausa|रोकें|一時停止|Pause|일시정지
Posisi lagu|Song position|播放进度|Posición de la canción|गाने की स्थिति|再生位置|Position du morceau|곡 위치
Foto profil|Profile photo|头像|Foto de perfil|प्रोफ़ाइल फ़ोटो|プロフィール写真|Photo de profil|프로필 사진
Tutup|Close|关闭|Cerrar|बंद करें|閉じる|Fermer|닫기
WELCOME TO MY PORTFOLIO|WELCOME TO MY PORTFOLIO|欢迎来到我的作品集|BIENVENIDO A MI PORTAFOLIO|मेरे पोर्टफोलियो में आपका स्वागत है|ポートフォリオへようこそ|BIENVENUE SUR MON PORTFOLIO|내 포트폴리오에 오신 것을 환영합니다
SCROLL ↓|SCROLL ↓|向下滚动 ↓|DESLIZA ↓|स्क्रॉल करें ↓|スクロール ↓|DÉFILER ↓|스크롤 ↓
PORTOFOLIO|PORTFOLIO|作品集|PORTAFOLIO|पोर्टफोलियो|ポートフォリオ|PORTFOLIO|포트폴리오
About Me|About Me|关于我|Sobre mí|मेरे बारे में|私について|À propos de moi|소개
Portofolio|Portfolio|作品集|Portafolio|पोर्टफोलियो|ポートフォリオ|Portfolio|포트폴리오
Hi, I’m|Hi, I’m|你好，我是|Hola, soy|नमस्ते, मैं|こんにちは、私は|Bonjour, je suis|안녕하세요, 저는
📄 View CV|📄 View CV|📄 查看简历|📄 Ver CV|📄 सीवी देखें|📄 CVを見る|📄 Voir le CV|📄 이력서 보기
</> View Projects|</> View Projects|</> 查看项目|</> Ver proyectos|</> प्रोजेक्ट देखें|</> プロジェクトを見る|</> Voir les projets|</> 프로젝트 보기
</> Projects|</> Projects|</> 项目|</> Proyectos|</> प्रोजेक्ट|</> プロジェクト|</> Projets|</> 프로젝트
🎓 Certificates|🎓 Certificates|🎓 证书|🎓 Certificados|🎓 प्रमाणपत्र|🎓 資格・証明書|🎓 Certificats|🎓 자격증
🏆 Awards|🏆 Awards|🏆 奖项|🏆 Premios|🏆 पुरस्कार|🏆 受賞歴|🏆 Récompenses|🏆 수상
Penguasaan teknologi dan tools yang saya gunakan|Mastery of the technologies and tools I use|我所使用的技术与工具的掌握程度|Dominio de las tecnologías y herramientas que uso|मैं जिन तकनीकों और टूल्स का उपयोग करता हूँ उन पर पकड़|私が使う技術とツールの習熟度|Maîtrise des technologies et des outils que j’utilise|제가 사용하는 기술과 도구에 대한 숙련도
✉️ Kirim Pesan|✉️ Send a Message|✉️ 发送消息|✉️ Enviar un mensaje|✉️ संदेश भेजें|✉️ メッセージを送る|✉️ Envoyer un message|✉️ 메시지 보내기
➤ Kirim Pesan|➤ Send Message|➤ 发送消息|➤ Enviar mensaje|➤ संदेश भेजें|➤ メッセージを送信|➤ Envoyer le message|➤ 메시지 보내기
💬 Tulis Komentar|💬 Write a Comment|💬 写评论|💬 Escribir un comentario|💬 टिप्पणी लिखें|💬 コメントを書く|💬 Écrire un commentaire|💬 댓글 쓰기
💬 Komentar|💬 Comments|💬 评论|💬 Comentarios|💬 टिप्पणियाँ|💬 コメント|💬 Commentaires|💬 댓글
➤ Kirim Komentar|➤ Post Comment|➤ 发表评论|➤ Publicar comentario|➤ टिप्पणी भेजें|➤ コメントを投稿|➤ Publier le commentaire|➤ 댓글 등록
Nama|Name|姓名|Nombre|नाम|名前|Nom|이름
Email|Email|邮箱|Correo electrónico|ईमेल|メール|E-mail|이메일
Pesan|Message|留言|Mensaje|संदेश|メッセージ|Message|메시지
Komentar|Comment|评论|Comentario|टिप्पणी|コメント|Commentaire|댓글
Nama Anda|Your name|您的姓名|Tu nombre|आपका नाम|お名前|Votre nom|이름
Email Anda|Your email|您的邮箱|Tu correo electrónico|आपका ईमेल|メールアドレス|Votre e-mail|이메일
Ada yang mau didiskusikan? Langsung kirim pesan aja ya...|Something to discuss? Just send a message...|有想聊的事吗？直接发消息给我吧...|¿Algo de lo que quieras hablar? Envía un mensaje...|कुछ बात करनी है? बस संदेश भेज दीजिए...|相談したいことはありますか？お気軽にメッセージをどうぞ...|Un sujet à discuter ? Envoyez-moi simplement un message...|논의하고 싶은 내용이 있으신가요? 편하게 메시지를 보내 주세요...
Masukkan nama kamu|Enter your name|请输入你的姓名|Escribe tu nombre|अपना नाम लिखें|名前を入力してください|Saisissez votre nom|이름을 입력하세요
Tulis komentar kamu di sini...|Write your comment here...|在这里写下你的评论...|Escribe tu comentario aquí...|अपनी टिप्पणी यहाँ लिखें...|ここにコメントを書いてください...|Écrivez votre commentaire ici...|여기에 댓글을 작성하세요...
Find Me|Find Me|找到我|Encuéntrame|मुझे खोजें|SNSで探す|Retrouvez-moi|SNS에서 만나요
Memuat foto…|Loading photo…|正在加载照片…|Cargando foto…|फ़ोटो लोड हो रही है…|写真を読み込み中…|Chargement de la photo…|사진 불러오는 중…
Memuat gambar…|Loading image…|正在加载图片…|Cargando imagen…|तस्वीर लोड हो रही है…|画像を読み込み中…|Chargement de l’image…|이미지 불러오는 중…
Pesan terkirim, terima kasih!|Message sent, thank you!|消息已发送，谢谢！|¡Mensaje enviado, gracias!|संदेश भेज दिया गया, धन्यवाद!|メッセージを送信しました。ありがとうございます！|Message envoyé, merci !|메시지가 전송되었습니다. 감사합니다!
Gagal mengirim, coba lagi.|Failed to send, please try again.|发送失败，请重试。|No se pudo enviar, inténtalo de nuevo.|भेजने में विफल, कृपया फिर कोशिश करें।|送信に失敗しました。もう一度お試しください。|Échec de l’envoi, veuillez réessayer.|전송하지 못했습니다. 다시 시도해 주세요.
Belum ada komentar. Jadilah yang pertama!|No comments yet. Be the first!|还没有评论，来做第一个吧！|Aún no hay comentarios. ¡Sé el primero!|अभी कोई टिप्पणी नहीं। पहले बनें!|まだコメントがありません。最初のコメントをどうぞ！|Pas encore de commentaires. Soyez le premier !|아직 댓글이 없습니다. 첫 번째로 남겨 보세요!
Memuat komentar...|Loading comments...|正在加载评论...|Cargando comentarios...|टिप्पणियाँ लोड हो रही हैं...|コメントを読み込み中...|Chargement des commentaires...|댓글 불러오는 중...
Komentar terkirim.|Comment sent.|评论已发送。|Comentario enviado.|टिप्पणी भेज दी गई।|コメントを送信しました。|Commentaire envoyé.|댓글이 등록되었습니다.
Isi nama dan komentar dulu ya.|Please enter your name and comment first.|请先填写姓名和评论。|Escribe primero tu nombre y comentario.|पहले अपना नाम और टिप्पणी लिखें।|先に名前とコメントを入力してください。|Veuillez d’abord saisir votre nom et votre commentaire.|이름과 댓글을 먼저 입력해 주세요.
Mengirim...|Sending...|发送中...|Enviando...|भेजा जा रहा है...|送信中...|Envoi...|전송 중...
Gagal mengirim. Cek koneksi internet lalu coba lagi.|Failed to send. Check your internet connection and try again.|发送失败，请检查网络后重试。|No se pudo enviar. Revisa tu conexión a internet e inténtalo de nuevo.|भेजने में विफल। इंटरनेट कनेक्शन जाँचकर फिर कोशिश करें।|送信に失敗しました。ネット接続を確認してもう一度お試しください。|Échec de l’envoi. Vérifiez votre connexion internet et réessayez.|전송하지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.
Menghubungkan|Connecting|连接中|Conectando|कनेक्ट हो रहा है|接続中|Connexion|연결 중
Menyambung ulang|Reconnecting|正在重新连接|Reconectando|दोबारा कनेक्ट हो रहा है|再接続中|Reconnexion|다시 연결 중
Offline|Offline|离线|Sin conexión|ऑफ़लाइन|オフライン|Hors ligne|오프라인
Sedang menghubungkan ke database...|Connecting to the database...|正在连接数据库...|Conectando con la base de datos...|डेटाबेस से कनेक्ट हो रहा है...|データベースに接続中...|Connexion à la base de données...|데이터베이스에 연결하는 중...
Terhubung. Komentar baru muncul langsung.|Connected. New comments appear instantly.|已连接，新评论会即时显示。|Conectado. Los comentarios nuevos aparecen al instante.|कनेक्ट हो गया। नई टिप्पणियाँ तुरंत दिखती हैं।|接続しました。新しいコメントはすぐに表示されます。|Connecté. Les nouveaux commentaires apparaissent instantanément.|연결되었습니다. 새 댓글이 바로 표시됩니다.
Tidak terhubung. Mencoba lagi otomatis.|Not connected. Retrying automatically.|未连接，正在自动重试。|Sin conexión. Reintentando automáticamente.|कनेक्ट नहीं है। अपने-आप फिर कोशिश हो रही है।|未接続です。自動的に再試行しています。|Non connecté. Nouvelle tentative automatique.|연결되지 않았습니다. 자동으로 다시 시도합니다.
Browser ini belum mendukung komentar live.|This browser doesn’t support live comments yet.|此浏览器暂不支持实时评论。|Este navegador aún no admite comentarios en vivo.|यह ब्राउज़र अभी लाइव टिप्पणियाँ सपोर्ट नहीं करता।|このブラウザはまだライブコメントに対応していません。|Ce navigateur ne prend pas encore en charge les commentaires en direct.|이 브라우저는 아직 실시간 댓글을 지원하지 않습니다.
Music|Music|音乐|Música|संगीत|ミュージック|Musique|음악
Playlist|Playlist|播放列表|Lista de reproducción|प्लेलिस्ट|プレイリスト|Playlist|플레이리스트
Playlist pilihan|Featured playlist|精选播放列表|Lista destacada|चुनिंदा प्लेलिस्ट|おすすめプレイリスト|Playlist sélection|추천 플레이리스트
Acak|Shuffle|随机播放|Aleatorio|शफ़ल|シャッフル|Aléatoire|셔플
Ulangi|Repeat|循环播放|Repetir|दोहराएँ|リピート|Répéter|반복
Bisukan|Mute|静音|Silenciar|म्यूट|ミュート|Couper le son|음소거
Volume|Volume|音量|Volumen|वॉल्यूम|音量|Volume|볼륨
Daftar pasar|Market list|行情列表|Lista de mercados|बाज़ार सूची|マーケット一覧|Liste des marchés|시장 목록
Jenis chart|Chart type|图表类型|Tipo de gráfico|चार्ट प्रकार|チャートの種類|Type de graphique|차트 유형
Coba lagi|Try again|重试|Reintentar|फिर कोशिश करें|再試行|Réessayer|다시 시도
Coba lagi sebentar.|Please try again shortly.|请稍后再试。|Inténtalo de nuevo en un momento.|थोड़ी देर बाद फिर कोशिश करें।|しばらくしてからもう一度お試しください。|Réessayez dans un instant.|잠시 후 다시 시도해 주세요.
Data belum bisa dimuat|Data can’t be loaded yet|暂时无法加载数据|Aún no se pueden cargar los datos|डेटा अभी लोड नहीं हो सका|データをまだ読み込めません|Impossible de charger les données|아직 데이터를 불러올 수 없습니다
Terlalu banyak permintaan. Tunggu sebentar.|Too many requests. Please wait a moment.|请求过多，请稍候。|Demasiadas solicitudes. Espera un momento.|बहुत ज़्यादा अनुरोध। कृपया थोड़ा रुकें।|リクエストが多すぎます。しばらくお待ちください。|Trop de requêtes. Veuillez patienter.|요청이 너무 많습니다. 잠시만 기다려 주세요.
Emas (PAXG)|Gold (PAXG)|黄金 (PAXG)|Oro (PAXG)|सोना (PAXG)|金 (PAXG)|Or (PAXG)|금 (PAXG)
Cari produk|Search products|搜索产品|Buscar productos|प्रोडक्ट खोजें|製品を検索|Rechercher un produit|제품 검색
Cari project atau produk|Search projects or products|搜索项目或产品|Buscar proyectos o productos|प्रोजेक्ट या प्रोडक्ट खोजें|プロジェクトまたは製品を検索|Rechercher un projet ou un produit|프로젝트 또는 제품 검색
Explorer project|Project explorer|项目浏览器|Explorador de proyectos|प्रोजेक्ट एक्सप्लोरर|プロジェクトエクスプローラー|Explorateur de projets|프로젝트 탐색기
Kembali ke website|Back to website|返回网站|Volver al sitio web|वेबसाइट पर वापस जाएँ|ウェブサイトに戻る|Retour au site|웹사이트로 돌아가기
Produk lain|Other products|其他产品|Otros productos|अन्य प्रोडक्ट|その他の製品|Autres produits|다른 제품
Tampilan daftar|List view|列表视图|Vista de lista|सूची दृश्य|リスト表示|Vue en liste|목록 보기
Tampilan grid|Grid view|网格视图|Vista de cuadrícula|ग्रिड दृश्य|グリッド表示|Vue en grille|그리드 보기
Tampilan|View|视图|Vista|दृश्य|表示|Affichage|보기
Aplikasi Projects|Projects app|项目应用|Aplicación de proyectos|प्रोजेक्ट ऐप|プロジェクトアプリ|Application de projets|프로젝트 앱
Belum ada produk|No products yet|暂无产品|Aún no hay productos|अभी कोई प्रोडक्ट नहीं|製品はまだありません|Aucun produit pour l’instant|아직 제품이 없습니다
Berjalan|Running|运行中|En ejecución|चालू|稼働中|En cours|진행 중
Dokumentasi|Documentation|文档|Documentación|दस्तावेज़ीकरण|ドキュメント|Documentation|문서
Hubungi|Contact us|联系我们|Contactar|संपर्क करें|連絡する|Nous contacter|문의하기
Kategori|Category|分类|Categoría|श्रेणी|カテゴリ|Catégorie|카테고리
Konsep|Concept|概念|Concepto|कॉन्सेप्ट|コンセプト|Concept|콘셉트
Lainnya|More|更多|Más|और|その他|Plus|더보기
Lihat detail|View details|查看详情|Ver detalles|विवरण देखें|詳細を見る|Voir les détails|자세히 보기
Live Demo|Live Demo|在线演示|Demo en vivo|लाइव डेमो|ライブデモ|Démo en direct|라이브 데모
Order|Order|订购|Pedir|ऑर्डर करें|注文する|Commander|주문
Peran|Role|角色|Rol|भूमिका|役割|Rôle|역할
Produk tidak ditemukan|Product not found|未找到产品|Producto no encontrado|प्रोडक्ट नहीं मिला|製品が見つかりません|Produit introuvable|제품을 찾을 수 없습니다
Produk|Products|产品|Productos|प्रोडक्ट|製品|Produits|제품
Project tidak ditemukan|Project not found|未找到项目|Proyecto no encontrado|प्रोजेक्ट नहीं मिला|プロジェクトが見つかりません|Projet introuvable|프로젝트를 찾을 수 없습니다
Project|Project|项目|Proyecto|प्रोजेक्ट|プロジェクト|Projet|프로젝트
Breadcrumb|Breadcrumb|面包屑导航|Ruta de navegación|ब्रेडक्रंब|パンくずリスト|Fil d’Ariane|탐색 경로
Buka folder {0}|Open {0} folder|打开{0}文件夹|Abrir carpeta {0}|{0} फ़ोल्डर खोलें|{0}フォルダを開く|Ouvrir le dossier {0}|{0} 폴더 열기
Lihat semua {0}|View all {0}|查看全部{0}|Ver todo en {0}|सभी {0} देखें|{0}をすべて見る|Voir tout : {0}|{0} 전체 보기
Skills|Skills|技能|Habilidades|कौशल|スキル|Compétences|스킬
Lulusan|Graduate|毕业生|Egresado|स्नातक|卒業|Diplômé|졸업
Mahasiswa|Student|大学生|Estudiante universitario|छात्र|大学生|Étudiant|재학
Selesai|Completed|已完成|Completado|पूर्ण|完了|Terminé|완료
Baru|New|新|Nuevo|नया|新着|Nouveau|신규
Daring|Online|线上|En línea|ऑनलाइन|オンライン|En ligne|온라인
Komunitas|Community|社区|Comunidad|कम्युनिटी|コミュニティ|Communauté|커뮤니티
Pemateri|Speaker|主讲人|Ponente|वक्ता|登壇者|Intervenant|발표자
Finalis|Finalist|决赛选手|Finalista|फ़ाइनलिस्ट|ファイナリスト|Finaliste|결선 진출자
Gratis|Free|免费|Gratis|मुफ़्त|無料|Gratuit|무료
Lisensi|License|许可证|Licencia|लाइसेंस|ライセンス|Licence|라이선스
Pribadi|Personal|个人|Personal|निजी|個人|Personnel|개인
Sangat Baik|Very Good|非常好|Muy bueno|बहुत अच्छा|とても良い|Très bien|매우 우수
Nilai A|Grade A|A 等|Nota A|ग्रेड A|評価A|Note A|A 학점
Layanan|Services|服务|Servicios|सेवाएँ|サービス|Services|서비스
Paket|Packages|套餐|Paquetes|पैकेज|パッケージ|Forfaits|패키지
Semua|All|全部|Todos|सभी|すべて|Tous|전체
{0} item|{0} items|{0} 项|{0} elementos|{0} आइटम|{0}件|{0} éléments|{0}개 항목
{0} lagu|{0} songs|{0} 首歌曲|{0} canciones|{0} गाने|{0}曲|{0} titres|{0}곡
Tertinggi 24j|24h High|24小时最高|Máx. 24 h|24 घंटे का उच्च|24時間高値|Plus haut 24 h|24시간 최고가
Terendah 24j|24h Low|24小时最低|Mín. 24 h|24 घंटे का निम्न|24時間安値|Plus bas 24 h|24시간 최저가
Volume 24j|24h Volume|24小时成交量|Volumen 24 h|24 घंटे का वॉल्यूम|24時間出来高|Volume 24 h|24시간 거래량
Terakhir / 24j|Last / 24h|最新 / 24小时|Último / 24 h|ताज़ा / 24 घंटे|直近 / 24時間|Dernier / 24 h|최근 / 24시간
Data: Binance Spot, harga real-time lewat WebSocket. Waktu WIB. Bukan saran investasi.|Data: Binance Spot, real-time prices via WebSocket. Times in WIB. Not investment advice.|数据：Binance 现货，通过 WebSocket 提供实时价格。时间为 WIB。不构成投资建议。|Datos: Binance Spot, precios en tiempo real por WebSocket. Hora WIB. No es asesoría de inversión.|डेटा: Binance Spot, WebSocket से रियल-टाइम कीमतें। समय WIB में। यह निवेश सलाह नहीं है।|データ：Binance Spot、WebSocketによるリアルタイム価格。時刻はWIB。投資助言ではありません。|Données : Binance Spot, prix en temps réel via WebSocket. Heure WIB. Ce n’est pas un conseil en investissement.|데이터: Binance Spot, WebSocket 기반 실시간 가격. 시간은 WIB 기준. 투자 조언이 아닙니다.
PAXG adalah token yang dijamin 1 troy ounce emas fisik per token. Harganya mengikuti emas, tapi bukan angka spot XAU/USD yang persis sama.|PAXG is a token backed by 1 troy ounce of physical gold per token. Its price follows gold, but it isn’t exactly the XAU/USD spot figure.|PAXG 是每枚代币对应 1 金衡盎司实物黄金的代币。其价格跟随黄金，但与 XAU/USD 现货价格并不完全相同。|PAXG es un token respaldado por 1 onza troy de oro físico por token. Su precio sigue al oro, pero no es exactamente el precio spot XAU/USD.|PAXG एक टोकन है जिसके हर टोकन के पीछे 1 ट्रॉय औंस भौतिक सोना है। इसकी कीमत सोने के साथ चलती है, पर यह ठीक XAU/USD स्पॉट जैसी नहीं है।|PAXGは1トークンにつき物理的な金1トロイオンスの裏付けがあるトークンです。価格は金に連動しますが、XAU/USDのスポット価格と完全に同じではありません。|PAXG est un jeton adossé à 1 once troy d’or physique par jeton. Son prix suit celui de l’or, mais ce n’est pas exactement le cours spot XAU/USD.|PAXG는 토큰 1개당 실물 금 1트로이온스로 뒷받침되는 토큰입니다. 가격은 금 시세를 따르지만 XAU/USD 현물 가격과 정확히 같지는 않습니다.
Periksa koneksi internet, atau Binance diblokir di jaringan ini.|Check your internet connection, or Binance may be blocked on this network.|请检查网络连接，或者此网络可能屏蔽了 Binance。|Revisa tu conexión a internet, o puede que Binance esté bloqueado en esta red.|इंटरनेट कनेक्शन जाँचें, या इस नेटवर्क पर Binance ब्लॉक हो सकता है।|インターネット接続を確認してください。このネットワークではBinanceがブロックされている可能性があります。|Vérifiez votre connexion internet, ou Binance est peut-être bloqué sur ce réseau.|인터넷 연결을 확인하세요. 또는 이 네트워크에서 Binance가 차단되었을 수 있습니다.
Pustaka chart gagal dimuat. Periksa koneksi internet.|The chart library failed to load. Check your internet connection.|图表库加载失败，请检查网络连接。|No se pudo cargar la biblioteca de gráficos. Revisa tu conexión a internet.|चार्ट लाइब्रेरी लोड नहीं हो सकी। इंटरनेट कनेक्शन जाँचें।|チャートライブラリを読み込めませんでした。インターネット接続を確認してください。|Impossible de charger la bibliothèque de graphiques. Vérifiez votre connexion internet.|차트 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인하세요.
Nama Perusahaan {0}|Company Name {0}|公司名称 {0}|Nombre de la empresa {0}|कंपनी का नाम {0}|会社名 {0}|Nom de l’entreprise {0}|회사명 {0}
Kota · Bidang Kerja|City · Field of Work|城市 · 工作领域|Ciudad · Área de trabajo|शहर · कार्य क्षेत्र|都市 · 職種分野|Ville · Domaine d’activité|도시 · 업무 분야
{0}. All Rights Reserved.|{0}. All Rights Reserved.|{0}。版权所有。|{0}. Todos los derechos reservados.|{0}। सर्वाधिकार सुरक्षित।|{0}。無断転載を禁じます。|{0}. Tous droits réservés.|{0}. All Rights Reserved.`;
const DICT=Object.create(null);
RAW.split('\n').forEach(line=>{const p=line.split('|');const e=Object.create(null);ORDER.forEach((c,i)=>{if(p[i+1])e[c]=p[i+1]});DICT[p[0]]=e});
const PAT=[
[/^Buka folder (.+)$/,'Buka folder {0}',true],
[/^Lihat semua (.+)$/,'Lihat semua {0}',true],
[/^(©\s*\d{4}\s.+?)\.?\s*All Rights Reserved\.?$/,'{0}. All Rights Reserved.',false],
[/^(\d+) item$/,'{0} item',false],
[/^(\d+) lagu$/,'{0} lagu',false],
[/^Nama Perusahaan (\d+)$/,'Nama Perusahaan {0}',false]];
const SKIP='.gs-root,script,style,textarea,#bio';
const AUTO_SKIP='.gs-root,#own,#market,#music,#nm,#hrole,#skills-chart,.fm,.tl .hd b,.cl,[data-i18n-skip]';
const GT={en:'en',zh:'zh-CN',es:'es',hi:'hi',ja:'ja',fr:'fr',ko:'ko'};
const QUE=[],QSET=new Set(),FAILED=new Set();
let inflight=0,refresh=0,fails=0;
const ATTRS=['placeholder','aria-label','title'];
const TXT=new WeakMap(),ATT=new WeakMap(),SPL=new WeakMap(),HOOKS=[];
const valid=c=>LANGS.some(l=>l.c===c);
const load=()=>{try{const v=JSON.parse(localStorage.getItem(STORE));return valid(v)?v:'id'}catch(e){return'id'}};
const save=c=>{try{localStorage.setItem(STORE,JSON.stringify(c))}catch(e){}};
let lang=load(),mo=null;
const ckey=c=>'gs-tr:'+c;
const loadCache=c=>{try{const v=JSON.parse(localStorage.getItem(ckey(c)));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(e){return{}}};
const saveCache=(c,o)=>{try{localStorage.setItem(ckey(c),JSON.stringify(o))}catch(e){}};
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const seed=c=>{const o=loadCache(c),w=window.SITE&&window.SITE.i18n&&window.SITE.i18n[c];if(w&&typeof w==='object')Object.keys(w).forEach(k=>{if(typeof w[k]==='string'&&w[k])o[k]=w[k]});return o};
let CACHE=seed(lang);
function t(s){
if(lang==='id')return s;
const e=DICT[s];
return e&&e[lang]?e[lang]:s}
function worth(s){
if(s.length<8||s.length>800||!/\s/.test(s))return false;
if(!/[A-Za-zÀ-ÿ]{3}/.test(s))return false;
return !/^(https?:|www\.|[#\/])|\S+@\S+\.\S+/.test(s)}
async function remote(s,l){
const code=GT[l];
const one=async url=>{
const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),9000);
try{const r=await fetch(url,{signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer'});return r.ok?await r.json():null}
catch(e){return null}
finally{clearTimeout(tm)}};
const g=await one('https://translate.googleapis.com/translate_a/single?client=gtx&sl=id&dt=t&tl='+code+'&q='+encodeURIComponent(s));
if(g&&Array.isArray(g[0])){const o=g[0].map(x=>x&&x[0]||'').join('').trim();if(o)return o}
const m=await one('https://api.mymemory.translated.net/get?langpair='+encodeURIComponent('id|'+code)+'&q='+encodeURIComponent(s));
const o=m&&m.responseData&&m.responseData.translatedText;
return o&&+m.responseStatus===200&&!/MYMEMORY WARNING|INVALID|QUERY LENGTH/i.test(o)?o:null}
const cfg=()=>{const c=window.OWNER_CFG&&window.OWNER_CFG.supabase;return c&&c.url&&c.anonKey?{u:String(c.url).replace(/\/+$/,''),k:c.anonKey}:null};
const bkey=c=>'gs-tb:'+c;
const BFRESH=10*60*1000;
const fresh=c=>{try{return Date.now()-(+localStorage.getItem(bkey(c))||0)<BFRESH}catch(e){return false}};
const stamp=c=>{try{localStorage.setItem(bkey(c),String(Date.now()))}catch(e){}};
function merge(c,o){
const cur=loadCache(c);let ch=false;
Object.keys(o).forEach(k=>{const v=o[k];if(typeof v!=='string'||!v)return;if(cur[k]!==v){cur[k]=v;ch=true}if(c===lang&&!has(CACHE,k))CACHE[k]=v});
if(ch)saveCache(c,cur)}
async function pullBundle(c){
const g=cfg();
if(!g||!GT[c])return false;
const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),6000);
try{
const r=await fetch(g.u+'/rest/v1/rpc/get_translations',{method:'POST',signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json',Accept:'application/json',apikey:g.k},body:JSON.stringify({p_lang:c})});
const o=r.ok?await r.json():null;
if(o&&typeof o==='object'&&!Array.isArray(o)){merge(c,o);stamp(c);return true}
return false}
catch(e){return false}
finally{clearTimeout(tm)}}
async function callFn(l,texts){
const g=cfg();
if(!g)return null;
const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),30000);
try{
const r=await fetch(g.u+'/functions/v1/translate',{method:'POST',signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json',apikey:g.k},body:JSON.stringify({lang:l,texts})});
return r.ok?await r.json():null}
catch(e){return null}
finally{clearTimeout(tm)}}
const BQ=new Map();
function translate(s,l){
return new Promise(res=>{
let b=BQ.get(l);
if(!b){b={items:[],tm:0};BQ.set(l,b)}
b.items.push({s,res});
if(b.items.length>=30)flush(l);
else if(!b.tm)b.tm=setTimeout(()=>flush(l),40)})}
async function flush(l){
const b=BQ.get(l);
if(!b||!b.items.length)return;
clearTimeout(b.tm);
BQ.delete(l);
const items=b.items,r=await callFn(l,items.map(x=>x.s)),tr=r&&r.tr&&typeof r.tr==='object'?r.tr:{},rest=[];
items.forEach(x=>{const v=tr[x.s];if(typeof v==='string'&&v)x.res(v);else rest.push(x)});
let i=0;
const w=async()=>{while(i<rest.length){const x=rest[i++];let v=null;try{v=await remote(x.s,l)}catch(e){}x.res(v)}};
await Promise.all([w(),w(),w()])}
function schedule(){
if(refresh)return;
refresh=setTimeout(()=>{refresh=0;apply()},400)}
function pump(){
while(inflight<30&&QUE.length){
const s=QUE.shift(),l=lang;
inflight++;
translate(s,l).then(r=>{
inflight--;
QSET.delete(s);
if(!r){FAILED.add(l+'\u0001'+s);if(++fails>=6){QUE.length=0;QSET.clear()}}
else if(l===lang){fails=0;CACHE[s]=r;saveCache(l,CACHE);schedule()}
else{const o=loadCache(l);o[s]=r;saveCache(l,o)}
pump()})}}
function enqueue(s){
if(fails>=6||QSET.has(s)||FAILED.has(lang+'\u0001'+s))return;
QSET.add(s);
QUE.push(s);
pump()}
function auto(core,el){
if(!GT[lang]||!worth(core))return null;
if(el&&el.closest&&el.closest(AUTO_SKIP))return null;
if(has(CACHE,core))return CACHE[core]===core?null:CACHE[core];
enqueue(core);
return null}
let OWN=null;
function ownData(){
if(OWN)return OWN;
const u=window.OWN_UI;
if(!u||!Array.isArray(u.list))return null;
const dict={};
String(u.raw||'').split('\n').forEach(line=>{
const p=line.split('|');
if(p.length<2||!p[0])return;
const o={};
ORDER.forEach((c,i)=>{if(p[i+1])o[c]=p[i+1]});
dict[p[0]]=o});
OWN={set:new Set(u.list),dict};
return OWN}
function ownLookup(core,el){
if(lang==='id'||el.closest('[data-i18n-skip]'))return null;
const d=ownData();
if(!d)return null;
const e=d.dict[core];
if(e&&e[lang])return e[lang];
const f=DICT[core];
if(f&&f[lang]&&f[lang]!==core)return f[lang];
if(!GT[lang]||!d.set.has(core))return null;
if(has(CACHE,core))return CACHE[core]===core?null:CACHE[core];
enqueue(core);
return null}
function lookup(core,el){
if(lang==='id')return null;
if(el&&el.closest&&el.closest('#own'))return ownLookup(core,el);
const e=DICT[core];
if(e&&e[lang]&&e[lang]!==core)return e[lang];
for(let i=0;i<PAT.length;i++){
const m=PAT[i][0].exec(core);
if(!m)continue;
const tp=DICT[PAT[i][1]];
if(!tp||!tp[lang])continue;
return tp[lang].replace('{0}',PAT[i][2]?t(m[1]):m[1])}
return auto(core,el)}
function conv(s,el){
const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s);
if(!m[2])return null;
const r=lookup(m[2],el);
return r===null?null:m[1]+r+m[3]}
function skip(n){
const e=n.nodeType===1?n:n.parentElement;
if(!e)return true;
if(e.closest(SKIP))return true;
return !!e.closest('.cl')&&!e.closest('.cm0')}
function text(n){
let r=TXT.get(n);
if(!r||n.data!==r.t){
const v=conv(n.data,n.parentElement);
if(v===null||skip(n))return;
TXT.set(n,{o:n.data,t:v});
n.data=v;
return}
const v=conv(r.o,n.parentElement),nt=v===null?r.o:v;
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
const v=conv(cur,el);
if(v===null||skip(el))continue;
if(!m){m={};ATT.set(el,m)}
m[a]={o:cur,t:v};
el.setAttribute(a,v);
continue}
const v=conv(r.o,el),nt=v===null?r.o:v;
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
const v=lookup(r.o,el),nt=v===null?r.o:v;
if(cur!==nt)build(el,nt);
r.t=nt}
bio()}
function bio(){
const el=document.getElementById('bio');
if(!el)return;
let r=SPL.get(el);
const cur=el.textContent;
if(!r||cur!==r.t){r={o:cur.replace(/\s+/g,' ').trim(),t:cur};SPL.set(el,r)}
const v=lookup(r.o,el),nt=v===null?r.o:v;
if(cur.replace(/\s+/g,' ').trim()!==nt){
el.textContent='';
nt.split(' ').forEach((w,i,a)=>{
const sp=document.createElement('span');
sp.className='wd';
sp.style.setProperty('--k',i);
sp.textContent=w;
el.appendChild(sp);
if(i<a.length-1)el.appendChild(document.createTextNode(' '))})}
r.t=el.textContent}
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
let sw=0;
function set(c){
if(!valid(c))return;
const me=++sw;
lang=c;
save(c);
CACHE=seed(c);
QUE.length=0;
QSET.clear();
let done=false;
const fin=()=>{
if(done||me!==sw)return;
done=true;
apply();
HOOKS.slice().forEach(fn=>{try{fn(c)}catch(e){}});
document.dispatchEvent(new CustomEvent('lang-change',{detail:c}))};
if(c==='id'||!GT[c]||fresh(c)){
fin();
if(c!=='id'&&GT[c])pullBundle(c).then(ok=>{if(ok&&c===lang)schedule()});
return}
const tm=setTimeout(fin,1200);
pullBundle(c).then(ok=>{
clearTimeout(tm);
if(me!==sw)return;
if(done){if(ok&&c===lang)schedule()}else fin()})}
function on(fn){
HOOKS.push(fn);
return()=>{const i=HOOKS.indexOf(fn);if(i>-1)HOOKS.splice(i,1)}}
function name(c){const l=LANGS.filter(x=>x.c===c)[0];return l?l.n:c}
const FLAG={id:'<rect width="60" height="20" fill="#e70011"/><rect y="20" width="60" height="20" fill="#fff"/>',en:'<rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#c8102e" stroke-width="8"/>',zh:'<rect width="60" height="40" fill="#de2910"/><polygon points="10.00,4.00 11.35,8.15 15.71,8.15 12.18,10.71 13.53,14.85 10.00,12.29 6.47,14.85 7.82,10.71 4.29,8.15 8.65,8.15" fill="#ffde00"/><polygon points="18.29,5.03 19.24,3.93 18.49,2.69 19.83,3.26 20.78,2.16 20.66,3.61 21.99,4.18 20.58,4.50 20.45,5.95 19.70,4.70" fill="#ffde00"/><polygon points="22.02,8.28 23.32,7.64 23.12,6.20 24.13,7.25 25.44,6.61 24.76,7.89 25.77,8.93 24.34,8.69 23.66,9.97 23.45,8.53" fill="#ffde00"/><polygon points="22.08,13.45 23.53,13.40 23.93,12.00 24.43,13.37 25.88,13.31 24.73,14.21 25.23,15.57 24.03,14.76 22.88,15.66 23.28,14.26" fill="#ffde00"/><polygon points="18.44,16.75 19.80,17.26 20.71,16.13 20.64,17.58 22.00,18.09 20.60,18.48 20.53,19.93 19.73,18.71 18.33,19.10 19.24,17.96" fill="#ffde00"/>',es:'<rect width="60" height="40" fill="#c60b1e"/><rect y="10" width="60" height="20" fill="#ffc400"/>',hi:'<rect width="60" height="13.34" fill="#ff9933"/><rect y="13.33" width="60" height="13.34" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#138808"/><circle cx="30" cy="20" r="5.2" fill="none" stroke="#000080" stroke-width="1"/><circle cx="30" cy="20" r="1" fill="#000080"/><line x1="31.00" y1="20.00" x2="35.20" y2="20.00" stroke="#000080" stroke-width=".45"/><line x1="30.97" y1="20.26" x2="35.02" y2="21.35" stroke="#000080" stroke-width=".45"/><line x1="30.87" y1="20.50" x2="34.50" y2="22.60" stroke="#000080" stroke-width=".45"/><line x1="30.71" y1="20.71" x2="33.68" y2="23.68" stroke="#000080" stroke-width=".45"/><line x1="30.50" y1="20.87" x2="32.60" y2="24.50" stroke="#000080" stroke-width=".45"/><line x1="30.26" y1="20.97" x2="31.35" y2="25.02" stroke="#000080" stroke-width=".45"/><line x1="30.00" y1="21.00" x2="30.00" y2="25.20" stroke="#000080" stroke-width=".45"/><line x1="29.74" y1="20.97" x2="28.65" y2="25.02" stroke="#000080" stroke-width=".45"/><line x1="29.50" y1="20.87" x2="27.40" y2="24.50" stroke="#000080" stroke-width=".45"/><line x1="29.29" y1="20.71" x2="26.32" y2="23.68" stroke="#000080" stroke-width=".45"/><line x1="29.13" y1="20.50" x2="25.50" y2="22.60" stroke="#000080" stroke-width=".45"/><line x1="29.03" y1="20.26" x2="24.98" y2="21.35" stroke="#000080" stroke-width=".45"/><line x1="29.00" y1="20.00" x2="24.80" y2="20.00" stroke="#000080" stroke-width=".45"/><line x1="29.03" y1="19.74" x2="24.98" y2="18.65" stroke="#000080" stroke-width=".45"/><line x1="29.13" y1="19.50" x2="25.50" y2="17.40" stroke="#000080" stroke-width=".45"/><line x1="29.29" y1="19.29" x2="26.32" y2="16.32" stroke="#000080" stroke-width=".45"/><line x1="29.50" y1="19.13" x2="27.40" y2="15.50" stroke="#000080" stroke-width=".45"/><line x1="29.74" y1="19.03" x2="28.65" y2="14.98" stroke="#000080" stroke-width=".45"/><line x1="30.00" y1="19.00" x2="30.00" y2="14.80" stroke="#000080" stroke-width=".45"/><line x1="30.26" y1="19.03" x2="31.35" y2="14.98" stroke="#000080" stroke-width=".45"/><line x1="30.50" y1="19.13" x2="32.60" y2="15.50" stroke="#000080" stroke-width=".45"/><line x1="30.71" y1="19.29" x2="33.68" y2="16.32" stroke="#000080" stroke-width=".45"/><line x1="30.87" y1="19.50" x2="34.50" y2="17.40" stroke="#000080" stroke-width=".45"/><line x1="30.97" y1="19.74" x2="35.02" y2="18.65" stroke="#000080" stroke-width=".45"/>',ja:'<rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="12" fill="#bc002d"/>',fr:'<rect width="20" height="40" fill="#0055a4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ef4135"/>',ko:'<rect width="60" height="40" fill="#fff"/><path d="M22 20a8 8 0 0 1 16 0z" fill="#cd2e3a"/><path d="M22 20a8 8 0 0 0 16 0z" fill="#0047a0"/><circle cx="26" cy="20" r="4" fill="#cd2e3a"/><circle cx="34" cy="20" r="4" fill="#0047a0"/><path d="M22 20a4 4 0 0 1 8 0z" fill="#cd2e3a"/><path d="M30 20a4 4 0 0 0 8 0z" fill="#0047a0"/><g transform="rotate(-56 30 20) translate(30 1.2)"><rect x="-5" y="0" width="10" height="1.8" fill="#000"/><rect x="-5" y="3" width="10" height="1.8" fill="#000"/><rect x="-5" y="6" width="10" height="1.8" fill="#000"/></g><g transform="rotate(56 30 20) translate(30 1.2)"><rect x="-5" y="0" width="4.2" height="1.8" fill="#000"/><rect x="0.8" y="0" width="4.2" height="1.8" fill="#000"/><rect x="-5" y="3" width="10" height="1.8" fill="#000"/><rect x="-5" y="6" width="4.2" height="1.8" fill="#000"/><rect x="0.8" y="6" width="4.2" height="1.8" fill="#000"/></g><g transform="rotate(-124 30 20) translate(30 1.2)"><rect x="-5" y="0" width="10" height="1.8" fill="#000"/><rect x="-5" y="3" width="4.2" height="1.8" fill="#000"/><rect x="0.8" y="3" width="4.2" height="1.8" fill="#000"/><rect x="-5" y="6" width="10" height="1.8" fill="#000"/></g><g transform="rotate(124 30 20) translate(30 1.2)"><rect x="-5" y="0" width="4.2" height="1.8" fill="#000"/><rect x="0.8" y="0" width="4.2" height="1.8" fill="#000"/><rect x="-5" y="3" width="4.2" height="1.8" fill="#000"/><rect x="0.8" y="3" width="4.2" height="1.8" fill="#000"/><rect x="-5" y="6" width="4.2" height="1.8" fill="#000"/><rect x="0.8" y="6" width="4.2" height="1.8" fill="#000"/></g>'};
const flag=c=>FLAG[c]?'<svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">'+FLAG[c]+'</svg>':'';
window.I18N={langs:LANGS,flag,t,set,on,name,worth,translate,codes:ORDER.slice(),known:x=>!!DICT[x],get lang(){return lang}};
mo=new MutationObserver(onMut);
mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
if(lang!=='id'){apply();if(GT[lang]&&!fresh(lang))pullBundle(lang).then(ok=>{if(ok)schedule()})}
else document.documentElement.lang='id'
})();
