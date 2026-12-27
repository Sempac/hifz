// Interface en arabe (2.6) : les textes français sont traduits à l'affichage, sans toucher au code de l'application.
// Choix dans ⚙ ; par défaut selon la langue de l'appareil. Le mushaf et le texte coranique ne sont pas concernés.
(() => {
  let lang = null;
  try { lang = localStorage.getItem('hifzLang'); } catch { /* stockage bloqué */ }
  lang ||= (navigator.language || '').startsWith('ar') ? 'ar' : 'fr';

  // sélecteur dans les deux panneaux de réglages
  for (const sheet of document.querySelectorAll('#settings .sheet-body, #learn-settings .sheet-body')) {
    const label = document.createElement('label');
    label.className = 'set-row';
    label.innerHTML = '<span>🌐 Langue / اللغة</span><select aria-label="Langue / اللغة"><option value="fr">Français</option><option value="ar">العربية</option></select>';
    label.setAttribute('data-noi18n', '');
    const sel = label.querySelector('select');
    sel.value = lang;
    sel.addEventListener('change', () => { try { localStorage.setItem('hifzLang', sel.value); } catch { /* rien */ } location.reload(); });
    sheet.querySelector('h2').after(label);
  }
  if (lang !== 'ar') return;

  const D = {
 "Hifz": "حفظ",
 "🔤 Lettres": "🔤 الحروف",
 "🧪 Labo": "🧪 المختبر",
 "Réglages": "الإعدادات",
 "📲 Installer Hifz comme une application": "📲 ثبّت «حفظ» كتطبيق",
 "(sans la barre du navigateur)": "(بدون شريط المتصفح)",
 "Installer": "تثبيت",
 "Sourates": "السور",
 "Pages": "الصفحات",
 "Hizb": "الأحزاب",
 "À revoir": "للمراجعة",
 "Favoris": "المفضلة",
 "Rechercher une sourate (nom ou numéro)": "ابحث عن سورة (الاسم أو الرقم)",
 "Pages du mushaf de Médine (1 à 604)": "صفحات مصحف المدينة (من 1 إلى 604)",
 "De la page": "من الصفحة",
 "à la page": "إلى الصفحة",
 "📖 Lire / Écouter": "📖 قراءة / استماع",
 "🧠 Hifz": "🧠 حفظ",
 "Lire / Écouter": "قراءة / استماع",
 "60 hizb (2 par juz), chacun divisé en 4 quarts": "60 حزبًا (حزبان في كل جزء)، وكل حزب أربعة أرباع",
 "Partie": "القسم",
 "Hizb entier": "الحزب كاملًا",
 "1er quart": "الربع الأول",
 "2e quart": "الربع الثاني",
 "3e quart": "الربع الثالث",
 "4e quart": "الربع الرابع",
 "Les mots que vous avez signalés avec ✗. Un mot sort de la liste après 3 récitations justes de suite, ou avec ✕.": "الكلمات التي علّمتها بـ ✗. تخرج الكلمة من القائمة بعد 3 تلاوات صحيحة متتالية، أو بالضغط على ✕.",
 "🧠 Hifz sur ces versets": "🧠 احفظ هذه الآيات",
 "Vos pages et versets favoris (touchez ☆ à côté du numéro de page, en bas, pour choisir la page ou un de ses versets).": "صفحاتك وآياتك المفضلة (المس ☆ بجانب رقم الصفحة في الأسفل لاختيار الصفحة أو إحدى آياتها).",
 "🔄 Synchroniser avec mes autres appareils": "🔄 مزامنة مع أجهزتي الأخرى",
 "✅ Valider la synchro": "✅ تأكيد المزامنة",
 "Copie manuelle (secours)": "نسخ يدوي (للطوارئ)",
 "📤 Copier mes données": "📤 انسخ بياناتي",
 "Colle ici le texte copié sur l'autre appareil": "الصق هنا النص المنسوخ من الجهاز الآخر",
 "📥 Importer": "📥 استيراد",
 "Du verset": "من الآية",
 "au verset": "إلى الآية",
 "Annuler": "إلغاء",
 "▶ Lire ce verset": "▶ استمع إلى هذه الآية",
 "🌐 Traduction et explication": "🌐 الترجمة والتفسير",
 "Ou lire d'ici jusqu'à…": "أو استمع من هنا إلى…",
 "un verset précis :": "آية محددة:",
 "Sourate": "السورة",
 "Verset": "الآية",
 "Le verset de fin doit être après le début.": "يجب أن تكون آية النهاية بعد البداية.",
 "Choisir en touchant le verset de fin": "اختر بلمس آية النهاية",
 "◀ Verset précédent": "◀ الآية السابقة",
 "Verset suivant ▶": "الآية التالية ▶",
 "Fermer": "إغلاق",
 "Autres récitateurs": "قرّاء آخرون",
 "Rechercher un récitateur": "ابحث عن قارئ",
 "Versets de cette page :": "آيات هذه الصفحة:",
 "Arrêter": "إيقاف",
 "Avancement de l'écoute": "تقدّم الاستماع",
 "Retour": "رجوع",
 "Écouter": "استمع",
 "Passer en mode Hifz": "الانتقال إلى وضع الحفظ",
 "Passer en mode Lire / Écouter": "الانتقال إلى وضع القراءة / الاستماع",
 "Suivant ▶": "التالي ▶",
 "■ Arrêter": "■ إيقاف",
 "Écouter et apprendre": "استمع وتعلّم",
 "Récitateur": "القارئ",
 "Al-Husary (enseignement)": "الحصري (المعلّم)",
 "Al-Husary": "الحصري",
 "Al-Minshawi": "المنشاوي",
 "Al-Afasy": "العفاسي",
 "Saad Al-Ghamdi": "سعد الغامدي",
 "🎙 Ma récitation": "🎙 تلاوتي",
 "🔍 Autres récitateurs…": "🔍 قرّاء آخرون…",
 "Répétitions par verset": "تكرار كل آية",
 "Touchez un verset dans la page pour l'écouter ; ▶ en bas à gauche écoute tout : ⏸ met en pause, ⏹ arrête, et toucher la barre d'avancement fait aller à un verset.": "المس آية في الصفحة للاستماع إليها؛ زر ▶ أسفل اليسار يشغّل الكل: ⏸ إيقاف مؤقت، ⏹ إيقاف، ولمس شريط التقدّم ينقلك إلى آية.",
 "⏺ Enregistrer ma récitation": "⏺ سجّل تلاوتي",
 "🌙 Mushaf sombre (lecture la nuit)": "🌙 مصحف داكن (للقراءة ليلًا)",
 "🎨 Couleurs du tajwid (avec la légende sous la page)": "🎨 ألوان التجويد (مع مفتاح الألوان تحت الصفحة)",
 "≡ Affichage texte": "≡ عرض نصي",
 "📖 Affichage livre": "📖 عرض المصحف",
 "La reconnaissance du téléphone n'est pas disponible dans ce navigateur : dans ⚙, choisissez « Serveur Hifz » pour la reconnaissance.": "التعرّف الصوتي في الهاتف غير متاح في هذا المتصفح: من ⚙ اختر «خادم حفظ».",
 "Signaler une faute": "الإبلاغ عن خطأ",
 "Valider le mot": "اعتماد الكلمة",
 "correct": "صحيح",
 "erreur / oubli": "خطأ / نسيان",
 "non entendu": "غير مسموعة",
 "avec indice / reprise": "بتلميح / إعادة",
 "Micro": "الميكروفون",
 "🧠 Réciter cette page": "🧠 سمّع هذه الصفحة",
 "↺ Recommencer": "↺ ابدأ من جديد",
 "💡 Indice (mot suivant)": "💡 تلميح (الكلمة التالية)",
 "✓ : le mot est juste (le micro s'est trompé), il est validé et retenu. ✗ : vraie faute, le mot va dans « À revoir ». Ces deux boutons se déplacent au doigt.": "✓: الكلمة صحيحة (أخطأ الميكروفون) فتُعتمد وتُحفظ. ✗: خطأ حقيقي فتُضاف إلى «للمراجعة». يمكن تحريك الزرين بالإصبع.",
 "Niveau de correction": "مستوى التصحيح",
 "Stricte": "صارم",
 "Normale": "عادي",
 "Souple": "مرن",
 "Stricte : chaque mot doit être bien entendu, un « و » non entendu ou une lettre proche (ح/ه, ص/س…) fait reprendre le mot. Normale : un mot que le micro n'a pas capté est marqué « non entendu » au lieu d'une faute. Souple : le micro a droit à plus d'erreurs, et le « و » perdu en début de phrase ou une lettre proche sont acceptés.": "صارم: يجب أن تُسمع كل كلمة جيدًا، وأي «و» غير مسموعة أو حرف متقارب (ح/ه، ص/س…) يستوجب الإعادة. عادي: الكلمة التي لم يلتقطها الميكروفون تُعلَّم «غير مسموعة» لا خطأ. مرن: يُتسامح أكثر مع الميكروفون، وتُقبل «و» الساقطة أول الجملة أو الحرف المتقارب.",
 "🎙 Reconnaissance": "🎙 التعرّف الصوتي",
 "Reconnaissance": "التعرّف الصوتي",
 "Téléphone (Google / Apple)": "الهاتف (Google / Apple)",
 "Serveur Hifz (avec voyelles)": "خادم حفظ (مع الحركات)",
 "Adresse du serveur": "عنوان الخادم",
 "Tester": "اختبار",
 "Jeton GitHub (démarrage depuis le téléphone)": "رمز GitHub (للتشغيل من الهاتف)",
 "Jeton GitHub": "رمز GitHub",
 "🚀 Démarrer le serveur": "🚀 شغّل الخادم",
 "Avec le jeton, appuyer sur 🎤 démarre le serveur s'il est arrêté (2 à 3 minutes), puis le micro s'ouvre tout seul. Le jeton reste dans ce téléphone.": "مع الرمز، الضغط على 🎤 يشغّل الخادم إن كان متوقفًا (2 إلى 3 دقائق) ثم يُفتح الميكروفون تلقائيًا. يبقى الرمز في هذا الهاتف.",
 "🚀 Démarrer le serveur dès l'ouverture de l'application": "🚀 شغّل الخادم عند فتح التطبيق",
 "Il chauffe pendant que vous choisissez la sourate : moins d'attente au micro. S'il ne sert pas, il s'arrête tout seul après 20 minutes (quota Kaggle).": "يستعد الخادم أثناء اختيارك للسورة فيقلّ الانتظار. وإن لم يُستعمل توقف تلقائيًا بعد 20 دقيقة (حصة Kaggle).",
 "✂️ Découper ce qui est entendu selon le texte attendu": "✂️ تقطيع المسموع حسب النص المنتظر",
 "Le serveur coupe parfois un mot en deux, ou en colle deux : les mots entendus sont recoupés lettre par lettre selon les mots attendus. Décochez pour revenir à l'ancienne façon.": "قد يقسم الخادم كلمة أو يدمج كلمتين: يُعاد تقطيع المسموع حرفًا حرفًا حسب الكلمات المنتظرة. ألغِ التحديد للرجوع إلى الطريقة القديمة.",
 "🔍 Loupe sur la ligne en cours": "🔍 تكبير السطر الحالي",
 "Loupe": "المكبّر",
 "Désactivée": "معطّل",
 "🔁 Rappel sur erreur : reprendre au mot faux, puis l'entendre prononcé": "🔁 التنبيه عند الخطأ: العودة إلى الكلمة ثم سماع نطقها",
 "⏸ Signes d'arrêt": "⏸ علامات الوقف",
 "Signes d'arrêt": "علامات الوقف",
 "Aucun": "لا شيء",
 "Fins de verset": "رؤوس الآي",
 "Fins de verset + ۘ et ۗ": "رؤوس الآي + ۘ و ۗ",
 "Tous les arrêts permis (+ ۚ)": "كل الوقوف الجائزة (+ ۚ)",
 "✓ ✗ Boutons « valider » et « faute » sur l'écran (sinon : appui long sur un mot)": "✓ ✗ زرّا «اعتماد» و«خطأ» على الشاشة (وإلا: اضغط مطوّلًا على الكلمة)",
 "📏 Vérifier les aḥkām (bêta, serveur Hifz) : madd devant une hamza assez longs, remarque en fin de verset et dans le bilan": "📏 فحص الأحكام (تجريبي، خادم حفظ): طول المدّ قبل الهمزة، مع ملاحظة آخر الآية وفي الحصيلة",
 "🚨 Signal d'erreur": "🚨 إشارة الخطأ",
 "Signal d'erreur": "إشارة الخطأ",
 "💡⌚ Écran rouge + bip de montre (0,1 s, effacé du son envoyé)": "💡⌚ شاشة حمراء + صفير ساعة (0.1 ث)",
 "💡🔈 Écran rouge + « tic » de 0,04 s (micro pas coupé)": "💡🔈 شاشة حمراء + «تك» قصيرة (دون قطع الميكروفون)",
 "💡 Écran rouge seul (on redit le mot tout de suite)": "💡 شاشة حمراء فقط (أعد الكلمة فورًا)",
 "🔔 Bip sonore": "🔔 صفير",
 "Signaux avant la prononciation": "إشارات قبل النطق",
 "Aucun (prononciation tout de suite)": "لا شيء (النطق فورًا)",
 "1 signal, puis la prononciation": "إشارة واحدة ثم النطق",
 "2 signaux, puis la prononciation": "إشارتان ثم النطق",
 "📱 Écoute par phrase (à essayer sur iPhone si l'application tarde à suivre)": "📱 الاستماع جملةً جملة (جرّبه على iPhone إن تأخر التطبيق)",
 "⏱ Afficher l'attente entre deux réponses du micro": "⏱ إظهار مدة الانتظار بين ردّين للميكروفون",
 "🛠 Journal du micro (diagnostic)": "🛠 سجل الميكروفون (للتشخيص)",
 "⬇ Télécharger le Coran pour lire hors ligne": "⬇ نزّل المصحف للقراءة بدون إنترنت",
 "🎤 À vous": "🎤 دورك",
 "🔊 Récitateur": "🔊 القارئ",
 "Suivant ➜": "التالي ➜",
 "🧪 Labo voyelles": "🧪 مختبر الحركات",
 "Test du modèle Whisper (Tarteel) qui tourne dans le téléphone et écrit les voyelles. Premier chargement : environ 100 Mo (de préférence en Wi-Fi), ensuite gardé dans le téléphone.": "تجربة نموذج Whisper (ترتيل) الذي يعمل داخل الهاتف ويكتب الحركات. التحميل الأول نحو 100 ميغا (يُفضّل Wi-Fi) ثم يبقى في الهاتف.",
 "Calcul": "المعالجة",
 "Calcul : automatique": "المعالجة: تلقائية",
 "Calcul : carte graphique (WebGPU)": "المعالجة: بطاقة الرسوم (WebGPU)",
 "Calcul : processeur (WASM)": "المعالجة: المعالج (WASM)",
 "⬇ Charger le modèle": "⬇ حمّل النموذج",
 "Enregistrer": "تسجيل",
 "Chargez d'abord le modèle.": "حمّل النموذج أولًا.",
 "Ce que le modèle a compris": "ما فهمه النموذج",
 "Comparaison avec le texte": "المقارنة مع النص",
 "Page suivante": "الصفحة التالية",
 "Page précédente": "الصفحة السابقة",
 "Aucun favori.": "لا توجد مفضلة.",
 "Aucun mot à revoir.": "لا توجد كلمات للمراجعة.",
 "Retirer": "إزالة",
 "⏹ Arrêter": "⏹ إيقاف",
 "Terminer ✔": "إنهاء ✔",
 "Environ 80 Mo, à faire en Wi-Fi. Les pages déjà vues sont déjà gardées.": "نحو 80 ميغا، يُفضّل عبر Wi-Fi. الصفحات التي شاهدتها محفوظة سلفًا.",
 "Ferme puis rouvre l’application une fois, puis recommence.": "أغلق التطبيق ثم افتحه مرة واحدة وأعد المحاولة.",
 "(indisponible sur cet appareil)": "(غير متاح على هذا الجهاز)",
 "la fin de la page": "آخر الصفحة",
 "la fin du ¼ de hizb": "آخر ربع الحزب",
 "la fin du ½ hizb": "آخر نصف الحزب",
 "la fin du hizb": "آخر الحزب",
 "la fin de la sourate": "آخر السورة",
 "Français": "الفرنسية",
 "English": "الإنجليزية",
 "Tafsir (EN)": "تفسير (إنجليزي)",
 "Choisis au moins une langue ci-dessus.": "اختر لغة واحدة على الأقل.",
 "Indisponible (connexion ?)": "غير متاح (تحقق من الاتصال)",
 "Le verset de fin doit être après le début : touche-en un autre": "يجب أن تكون آية النهاية بعد البداية: المس آية أخرى",
 "Récitation introuvable (réseau ?).": "تعذّر تحميل التلاوة (تحقق من الشبكة).",
 "Accès au micro refusé.": "رُفض الوصول إلى الميكروفون.",
 "Impossible d'enregistrer dans le téléphone (stockage plein ou bloqué).": "تعذّر الحفظ في الهاتف (الذاكرة ممتلئة أو محظورة).",
 "Récitation enregistrée. « Ma récitation » est sélectionnée : touchez ▶ Écouter.": "حُفظت التلاوة واختيرت «تلاوتي»: المس ▶.",
 "⏸ Fin du verset": "⏸ آخر الآية",
 "⏸ ۘ Arrêt obligatoire": "⏸ ۘ وقف لازم",
 "⏸ ۗ Arrêt préférable": "⏸ ۗ الوقف أولى",
 "⏸ ۚ Arrêt permis": "⏸ ۚ وقف جائز",
 "🚀 Démarrage du serveur Hifz (2 à 3 minutes)… le micro s'ouvrira tout seul.": "🚀 جارٍ تشغيل خادم حفظ (2 إلى 3 دقائق)… سيُفتح الميكروفون تلقائيًا.",
 "Le serveur ne démarre pas : réessayez, ou lancez « Démarrer Hifz » sur le PC.": "لم يشتغل الخادم: أعد المحاولة أو شغّله من الحاسوب.",
 "✅ Serveur prêt : récitez.": "✅ الخادم جاهز: ابدأ التلاوة.",
 "Le serveur Hifz est arrêté : lancez « Démarrer Hifz » sur le PC (2 à 3 minutes), puis réessayez.": "خادم حفظ متوقف: شغّله من الحاسوب ثم أعد المحاولة.",
 "Le serveur Hifz est arrêté : lancez « Démarrer Hifz » sur le PC, puis réessayez.": "خادم حفظ متوقف: شغّله من الحاسوب ثم أعد المحاولة.",
 "Serveur Hifz injoignable : il démarre peut-être encore, réessayez dans une minute (ou repassez sur « Téléphone » dans ⚙).": "تعذّر الاتصال بالخادم: ربما ما زال يشتغل، أعد المحاولة بعد دقيقة (أو اختر «الهاتف» من ⚙).",
 "Serveur Hifz injoignable : il démarre peut-être encore, réessayez dans une minute.": "تعذّر الاتصال بالخادم: ربما ما زال يشتغل، أعد المحاولة بعد دقيقة.",
 "⏸ Je n'entends plus de récitation (conversation, télé…) : rien n'est compté. Touchez 🎤 pour reprendre.": "⏸ لم أعد أسمع تلاوة: لا يُحتسب شيء. المس 🎤 للمتابعة.",
 "⏪ Revenez au mot faux.": "⏪ ارجع إلى الكلمة الخاطئة.",
 "⏪ Revenez au mot faux : reprenez au début du verset.": "⏪ ارجع إلى الكلمة الخاطئة: أعد من أول الآية.",
 "⏪ Revenez au mot faux : reprenez après": "⏪ ارجع إلى الكلمة الخاطئة: أعد بعد",
 "🔤 Prononciation : vous avez dit": "🔤 النطق: قلتَ",
 "au lieu de": "بدل",
 "après": "بعد",
 "au début du verset": "في أول الآية",
 "🔁 Vous avez dit": "🔁 قلتَ",
 "mais ce n'est pas le mot qui vient": "وليست هي الكلمة التالية",
 "(mot ajouté ou remplacé).": "(كلمة زائدة أو مُبدلة).",
 "⏭ Un mot a été sauté": "⏭ سقطت كلمة",
 "(rien n'a été entendu à sa place).": "(لم يُسمع شيء مكانها).",
 "🔔 Prononciation. Reprenez ce mot.": "🔔 خطأ في النطق. أعد الكلمة.",
 "🔔 Mot sauté : reprenez à l'endroit indiqué.": "🔔 سقطت كلمة: أعد من الموضع المبيّن.",
 "➕ Mot en trop :": "➕ كلمة زائدة:",
 "ajouté à tort. Reprenez sans lui.": "زيدت خطأً. أعد بدونها.",
 "Reprenez à cet endroit.": "أعد من هنا.",
 "🔊 Écoutez le mot": "🔊 استمع إلى الكلمة",
 "ajouté à tort. Le mot attendu :": "زيدت خطأً. الكلمة المنتظرة:",
 "Écoutez, puis reprenez ce mot.": "استمع ثم أعد الكلمة.",
 "⏭ Mot sauté :": "⏭ كلمة ساقطة:",
 "🎯 Répéter ce mot jusqu'au vert": "🎯 كرّر الكلمة حتى تصير خضراء",
 "oublié": "منسية",
 "autre mot": "كلمة أخرى",
 "mot en trop avant": "كلمة زائدة قبلها",
 "montré après une hésitation": "أُظهرت بعد تردّد",
 "mal prononcé": "خطأ في النطق",
 "🔤 Lettres à travailler": "🔤 حروف تحتاج إلى تدريب",
 "Prononcées autrement que par les récitateurs : écoutez (🔊) le mot, puis répétez-le en soignant la lettre.": "نُطقت بخلاف نطق القرّاء: استمع (🔊) إلى الكلمة ثم أعدها مع العناية بالحرف.",
 "dite comme": "نُطق كـ",
 "🎤 Réciter à nouveau ces versets": "🎤 أعد تلاوة هذه الآيات",
 "❌ Trompé": "❌ أخطاء",
 "Un autre mot dit à la place, ou un mot en trop : réciter ces versets encore.": "كلمة أخرى مكانها أو كلمة زائدة: أعد تلاوة هذه الآيات.",
 "🕳 Oublié": "🕳 منسيّ",
 "Mots oubliés ou montrés après une hésitation : réciter ces versets encore.": "كلمات منسية أو أُظهرت بعد تردّد: أعد تلاوة هذه الآيات.",
 "🗣 Mal prononcé": "🗣 خطأ في النطق",
 "Écoutez (🔊) puis répétez le mot.": "استمع (🔊) ثم أعد الكلمة.",
 "🎙 Mal entendus par le micro": "🎙 لم يلتقطها الميكروفون جيدًا",
 "Vous les avez touchés pour les valider : ils comptent justes.": "لمستها لاعتمادها: تُحسب صحيحة.",
 "🎤 Réviser ces versets": "🎤 راجع هذه الآيات",
 "Trompé": "أخطاء",
 "Oublié": "منسيّ",
 "Prononciation": "النطق",
 "Lettres": "الحروف",
 "Touchez le bouton Partager (le carré avec une flèche vers le haut), puis « Sur l'écran d'accueil ». Ouvrez ensuite Hifz depuis sa nouvelle icône.": "المس زر المشاركة (مربع فيه سهم إلى الأعلى) ثم «إضافة إلى الشاشة الرئيسية». وافتح بعدها «حفظ» من أيقونته الجديدة.",
 "Menu ⋮ du navigateur → « Installer l'application » (ou « Ajouter à l'écran d'accueil »). Ouvrez ensuite Hifz depuis sa nouvelle icône.": "من قائمة ⋮ في المتصفح ← «تثبيت التطبيق» (أو «إضافة إلى الشاشة الرئيسية»). وافتح بعدها «حفظ» من أيقونته الجديدة.",
 "texte non reconnu": "نص غير معروف",
 "✅ Importé, rechargement…": "✅ تم الاستيراد، إعادة التحميل…",
 "Appuie longuement sur le texte pour le copier.": "اضغط مطوّلًا على النص لنسخه.",
 "Pages favorites": "الصفحات المفضلة",
 "Versets favoris": "الآيات المفضلة",
 "Mots à revoir": "كلمات للمراجعة",
 "Mots appris": "كلمات متعلَّمة",
 "Confusions apprises": "التباسات متعلَّمة",
 "Lettres à travailler": "حروف للتدريب",
 "⏳ Comparaison en cours…": "⏳ جارٍ المقارنة…",
 "✅ Déjà synchronisé : cet appareil et le partage sont identiques.": "✅ متزامن: هذا الجهاز والنسخة المشتركة متطابقان.",
 "⬆ À envoyer": "⬆ للإرسال",
 "(seulement sur cet appareil)": "(في هذا الجهاز فقط)",
 "⬇ À recevoir": "⬇ للاستقبال",
 "(seulement sur l'autre appareil)": "(في الجهاز الآخر فقط)",
 "Vérifie les différences puis valide.": "راجع الفروق ثم أكّد.",
 "✅ Synchronisé, rechargement…": "✅ تمت المزامنة، إعادة التحميل…",
 "🔊 Un peu moins fort, ou éloignez le téléphone": "🔊 اخفض صوتك قليلًا أو أبعد الهاتف",
 "🔉 Je vous entends mal : récitez un peu plus fort, ou rapprochez le téléphone": "🔉 لا أسمعك جيدًا: ارفع صوتك أو قرّب الهاتف",
 "Test en cours…": "جارٍ الاختبار…",
 "❌ L’adresse doit commencer par wss://": "❌ يجب أن يبدأ العنوان بـ wss://",
 "❌ Pas de réponse du serveur (adresse, réseau ou serveur éteint ?)": "❌ لا ردّ من الخادم",
 "❌ Adresse invalide": "❌ عنوان غير صالح",
 "✅ Serveur joignable": "✅ الخادم متصل",
 "❌ Serveur injoignable (adresse, réseau ou serveur éteint ?)": "❌ تعذّر الاتصال بالخادم",
 "✅ Le serveur est déjà en marche.": "✅ الخادم يعمل.",
 "Collez d'abord le jeton GitHub ci-dessus.": "الصق رمز GitHub أعلاه أولًا.",
 "🚀 Démarrage demandé (2 à 3 minutes)…": "🚀 طُلب التشغيل (2 إلى 3 دقائق)…",
 "✅ Serveur prêt.": "✅ الخادم جاهز.",
 "❌ Le serveur ne démarre pas.": "❌ لم يشتغل الخادم.",
 "Choisissez une lettre à travailler (en premier : celles que vos récitations ont signalées).": "اختر حرفًا للتدريب (أولًا ما أظهرته تلاواتك).",
 "🔊 Écoutez le récitateur, puis 🎤 répétez le mot.": "🔊 استمع إلى القارئ ثم 🎤 أعد الكلمة.",
 "↩ Revenir au verset": "↩ العودة إلى الآية",
 "🔊 Écoutez le récitateur, puis répétez le mot, plusieurs fois si besoin : le micro se relance seul. Au vert, retour au verset.": "🔊 استمع ثم أعد الكلمة مرات عند الحاجة: يُعاد فتح الميكروفون تلقائيًا، وعند الأخضر تعود إلى الآية.",
 "↩ Reprenez au mot travaillé.": "↩ أعد من الكلمة التي تدربت عليها.",
 "🎤 Je vous écoute : dites le mot…": "🎤 أنا أسمعك: انطق الكلمة…",
 "Je n'ai rien entendu : réessayez, un peu plus fort.": "لم أسمع شيئًا: أعد بصوت أعلى.",
 "⏳ Comparaison avec le récitateur…": "⏳ المقارنة مع القارئ…",
 "Vous": "أنت",
 "↩ Retour au verset…": "↩ العودة إلى الآية…",
 "Touchez 🎤 pour réessayer, ou ↩ pour revenir au verset.": "المس 🎤 للمحاولة أو ↩ للعودة.",
 "Chargement de la bibliothèque…": "جارٍ تحميل المكتبة…",
 "Accès au micro refusé": "رُفض الوصول إلى الميكروفون",
 "⏺ Enregistrement… touchez 🎤 quand vous avez fini le verset.": "⏺ جارٍ التسجيل… المس 🎤 عند انتهاء الآية.",
 "Analyse en cours…": "جارٍ التحليل…",
 "(rien entendu)": "(لم يُسمع شيء)",
 "Touchez 🎤 pour recommencer.": "المس 🎤 للإعادة."
};
  const R = [["(\\d+) versets\\b", "$1 آية"], ["Toute la sourate \\(versets 1 à (\\d+)\\)", "السورة كاملة (الآيات 1 – $1)"], ["^De (.+?) à (.+?) · ", "من $1 إلى $2 · "], ["Pages (\\d+)–(\\d+)", "الصفحات $1–$2"], ["Favoris · page (\\d+)", "المفضلة · صفحة $1"], ["Page (\\d+) entière", "الصفحة $1 كاملة"], ["\\bPage (\\d+)", "صفحة $1"], ["Hizb (\\d+)", "الحزب $1"], ["\\(juz (\\d+)\\)", "(الجزء $1)"], ["1er quart", "الربع الأول"], ["2e quart", "الربع الثاني"], ["3e quart", "الربع الثالث"], ["4e quart", "الربع الرابع"], ["Lire jusqu'à", "استمع إلى"], ["Touche le verset de fin \\(après le verset (.+?)\\)", "المس آية النهاية (بعد الآية $1)"], ["Verset (.+?) pas encore enregistré avec votre voix\\.", "الآية $1 لم تُسجَّل بصوتك بعد."], ["⏺ (.+?) : récitez puis touchez Suivant", "⏺ $1: اتلُ ثم المس «التالي»"], ["Téléchargement… (\\d+) % \\((\\d+) / 604 pages\\)", "جارٍ التنزيل… $1% ($2 / 604 صفحة)"], ["✓ Coran complet téléchargé \\((.+?)\\)\\. Lecture possible sans internet\\.", "✓ نُزّل المصحف كاملًا ($1). القراءة ممكنة بدون إنترنت."], ["Arrêté à (\\d+) / 604 pages\\. Appuie de nouveau pour reprendre\\.", "توقف عند $1 / 604 صفحة. اضغط للمتابعة."], ["Terminé, mais (\\d+) fichier\\(s\\) manquent \\(connexion \\?\\)\\. Appuie de nouveau pour compléter\\.", "انتهى لكن ينقص $1 ملف. اضغط لإكماله."], ["Retenu : « (.*?) » sera accepté pour « (.*?) »\\.", "حُفظ: سيُقبل «$1» مكان «$2»."], ["Appris : (.*) sera accepté la prochaine fois\\.", "تعلّمت: سيُقبل $1 في المرة القادمة."], ["« ([^»]*) » pour « ([^»]*) »", "«$1» مكان «$2»"], ["🔴 « (.*?) » marqué faux, ajouté à « À revoir »\\.", "🔴 «$1» خطأ، أضيفت إلى «للمراجعة»."], ["🟢 « (.*?) » validé\\.", "🟢 «$1» اعتُمدت."], ["🚩 « (.*?) » ajouté à « À revoir »\\.", "🚩 «$1» أضيفت إلى «للمراجعة»."], ["🔔 Mot en trop : « (.*?) »", "🔔 كلمة زائدة: «$1»"], ["🔔 Autre mot entendu : « (.*?) »", "🔔 سُمعت كلمة أخرى: «$1»"], ["Démarrage impossible \\((.*?)\\)( : vérifiez le jeton GitHub dans ⚙)?\\.", "تعذّر التشغيل ($1)."], ["📖 « (.*?) » vient de (.+?) :", "📖 «$1» من $2:"], ["^Attendu · ", "المنتظر · "], ["Vous avez dit « (.*?) » · vient de ", "قلتَ «$1» · من "], ["🎯 M'entraîner sur (.+?) \\(comparé au récitateur\\)", "🎯 تدرّب على $1 (مقارنة بالقارئ)"], ["\\(entendu «", "(سُمع «"], ["· retrouvé après le bip", "· استُدركت بعد التنبيه"], ["· mot montré", "· أُظهرت الكلمة"], ["· (oublié|autre mot|mot en trop avant|montré après une hésitation|mal prononcé)", null], ["⏸ Micro arrêté au mot (\\d+) sur (\\d+) : bilan des mots déjà récités\\. 🎤 pour reprendre\\.", "⏸ توقف الميكروفون عند الكلمة $1 من $2: حصيلة ما تلوته. 🎤 للمتابعة."], ["✅ (\\d+) mot\\(s\\) juste\\(s\\) du premier coup", "✅ $1 كلمة صحيحة من أول مرة"], ["🎉 (\\d+) mot\\(s\\) sorti\\(s\\) de « À revoir »", "🎉 $1 كلمة خرجت من «للمراجعة»"], ["🚩 À revoir : (\\d+) mot\\(s\\)", "🚩 للمراجعة: $1 كلمة"], ["^(❌ Trompé|🕳 Oublié|🗣 Mal prononcé|🎙 Mal entendus par le micro) : (\\d+)", null], ["(\\d+)/(\\d+) juste\\b", "$1/$2 صحيحة"], ["🚀 Démarrage… (\\d+) s", "🚀 جارٍ التشغيل… $1 ث"], ["(\\d+) min (\\d\\d) s\\b", "$1 د $2 ث"], ["^(\\d+) s$", "$1 ث"], ["🐢 Un peu plus lentement, pour que je saisisse chaque mot \\((.*?) mot/s\\)", "🐢 أبطئ قليلًا لألتقط كل كلمة ($1 كلمة/ث)"], ["✅ Copié\\.", "✅ نُسخ."], ["\\((\\d+) favoris, (\\d+) mots à revoir\\)", "($1 مفضلة، $2 للمراجعة)"], ["à ne pas confondre avec", "لا تخلطه مع"], ["Mot (\\d+) / (\\d+) · validés : (\\d+)", "الكلمة $1 / $2 · المعتمدة: $3"], ["🎉 Série terminée : (\\d+) mot\\(s\\) validé\\(s\\) sur (\\d+)\\.", "🎉 انتهت السلسلة: $1 من $2."], ["Essai (\\d+)", "المحاولة $1"], ["^Version ", "الإصدار "]];
  const key = (s) => s.replace(/\s+/g, ' ').replace(/’/g, "'").trim();
  const dict = new Map(Object.entries(D).map(([k, v]) => [key(k), v]));
  const rules = R.map(([re, to]) => [new RegExp(re, re.startsWith('^') ? '' : 'g'), to]);
  let names = null;

  function tr(s) {
    const k = key(s);
    if (!k || !/[A-Za-zÀ-ÿ]/.test(k)) return s;
    let out = dict.get(k);
    if (out === undefined) {
      out = k;
      for (const [re, to] of rules) {
        out = to === null
          ? out.replace(re, (m, a, b) => (b !== undefined && typeof b === 'string' ? `${dict.get(a) || a}: ${b}` : `· ${dict.get(a) || a}`))
          : out.replace(re, to);
      }
      // noms de sourates en lettres latines -> arabe
      if (!names && typeof QURAN !== 'undefined' && QURAN.length) {
        names = QURAN.map((q) => [q.en, q.name]).sort((x, y) => y[0].length - x[0].length);
      }
      for (const [en, ar] of names || []) if (out.includes(en)) out = out.split(en).join(ar);
      if (out === k) return s;
    }
    return s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0];
  }

  const ATTRS = ['placeholder', 'aria-label', 'title'];
  const SKIP = 'script, style, pre, textarea, [data-noi18n], .mbook, .lens, #recite-text, #learn-text';
  function walk(node) {
    if (node.nodeType === 3) {
      if (node.parentElement && !node.parentElement.closest(SKIP)) {
        const v = tr(node.nodeValue);
        if (v !== node.nodeValue) node.nodeValue = v;
      }
      return;
    }
    if (node.nodeType !== 1) return;
    for (const a of ATTRS) {
      const v = node.getAttribute(a);
      if (v && !node.closest('[data-noi18n]')) { const t = tr(v); if (t !== v) node.setAttribute(a, t); }
    }
    if (node.matches(SKIP)) return;
    node.childNodes.forEach(walk);
  }

  document.documentElement.lang = 'ar';
  document.documentElement.classList.add('ar-ui');
  // sens de droite à gauche sur les menus seulement : le livre, la loupe et la barre d'écoute gardent leur géométrie
  document.querySelectorAll('#view-home, .sheet-body, .notice, .talk, #view-drill, #view-labo, .rec-bar, .end-banner, .legend')
    .forEach((el) => { el.dir = 'rtl'; });
  walk(document.body);
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'childList') m.addedNodes.forEach(walk);
      else if (m.type === 'characterData') walk(m.target);
      else walk(m.target);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
})();
