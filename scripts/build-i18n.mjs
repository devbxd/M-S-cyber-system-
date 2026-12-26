// French and Arabic pages: /fr, /ar and their service pages, plus hreflang links,
// a language switcher on the English pages and the extra sitemap entries.
// Run through build-seo.mjs (it imports this file at the end).
import fs from "node:fs";
import vm from "node:vm";

const SITE = "https://mscybersystem.site";
const BRAND = "M&S Cyber Systems";
const WA = "https://wa.me/96171335614";
const PHONE = "+961 71 335 614";
const IMG = "/assets/work/";
const SLUGS = ["management-systems", "online-stores", "ai-integration", "security-hosting", "video-motion-design"];
const ICONS = {
  "management-systems": ["#2563eb", '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'],
  "online-stores": ["#e8461e", '<path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/>'],
  "ai-integration": ["#10b981", '<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 12h4"/>'],
  "security-hosting": ["#7c3aed", '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>'],
  "video-motion-design": ["#f59e0b", '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3V9Z"/>'],
};

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync("js/data.js", "utf8"), ctx);
const P = ctx.window.PROJECTS;
const bySlug = Object.fromEntries(P.map((p) => [p.slug, p]));
const RELATED = {
  "management-systems": P.filter((p) => p.tier === 1).map((p) => p.slug),
  "online-stores": P.filter((p) => p.tier === 2 || p.slug === "poudre").map((p) => p.slug),
  "ai-integration": P.filter((p) => /\bAI\b/.test(JSON.stringify(p))).map((p) => p.slug),
  "security-hosting": P.filter((p) => p.tier === 1).map((p) => p.slug),
  "video-motion-design": ["white-sky"],
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const LOGO = '<svg viewBox="0 0 512 512" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"><path d="M256 161c-95 0-95 105-60 175M256 191c-65 0-65 80-35 135M256 221c-35 0-35 55-12 90M256 161c95 0 95 105 60 175M256 191c65 0 65 80 35 135"/></svg>';

// ---------------------------------------------------------------- texts
const T = {
  fr: {
    dir: "ltr",
    og: "fr_FR",
    nav: { work: "Réalisations", services: "Services", about: "À propos", contact: "Contact" },
    home: {
      title: `Logiciels de gestion et sites e-commerce au Liban | ${BRAND}`,
      desc: "M&S Cyber Systems, à Beyrouth, crée des logiciels de gestion, des boutiques en ligne avec tableau de bord, de l'AI et un hébergement sécurisé pour les entreprises au Liban et au Koweït.",
      eyebrow: "Beyrouth · Liban et Koweït",
      h1: "Je crée les logiciels qui font tourner les entreprises.",
      lede: "Je suis Boudy Hajj, fondateur de M&S Cyber Systems à Beyrouth. Je conçois, développe et sécurise des logiciels de gestion et des boutiques en ligne pour des entreprises au Liban et au Koweït.",
      ctaWork: "Voir mes réalisations",
      ctaWa: "Écrire sur WhatsApp",
      stats: [["13", "Systèmes, boutiques et sites livrés"], ["6", "Agences de voyage utilisent mon logiciel de facturation chaque jour"], ["3 300+", "Produits gérés dans le système Poudre"], ["EN · AR", "Chaque système en anglais et en arabe"]],
      servicesTitle: "Ce que je développe",
      servicesText: "De la base de données au dernier écran, puis l'hébergement et le suivi après le lancement.",
      featuredTitle: "Des systèmes utilisés au quotidien",
      allWork: "Toutes les réalisations",
      viewProject: "Voir le projet",
      aboutTitle: "21 ans, fondateur, et c'est moi qui développe.",
      about: [
        "Formé en cybersécurité et en conception web, j'ai créé M&S Cyber Systems pour développer ce dont les entreprises ont vraiment besoin : le système derrière le comptoir, pas seulement le site vitrine.",
        "Compagnie aérienne, agences de voyage, organisateurs de Hajj, beauté, mode, optique et dentaire. Chaque système est construit autour de la façon dont l'équipe travaille vraiment, et je reste présent après le lancement.",
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        ["Que développe M&S Cyber Systems ?", "Des logiciels de gestion (facturation, opérations, logistique), des boutiques en ligne avec leur propre tableau de bord, des fonctionnalités d'AI et un hébergement sécurisé, pour des entreprises au Liban et au Koweït."],
        ["Où est basé M&S Cyber Systems ?", "À Beyrouth, au Liban. Les clients sont au Liban et au Koweït, et les systèmes gèrent le dollar et le dinar koweïtien."],
        ["Les systèmes existent-ils en arabe ?", "Oui. Chaque système est livré en anglais et en arabe."],
        ["Qui est derrière M&S Cyber Systems ?", "Boudy Hajj, fondateur, formé en cybersécurité et en conception web. Il conçoit, développe et maintient chaque système."],
        ["Comment démarrer un projet ?", `Envoyez un message WhatsApp au ${PHONE} en expliquant ce dont votre équipe a besoin. La réponse arrive en général le jour même.`],
      ],
      contactTitle: "Un projet en tête ?",
      contactText: "Dites-moi ce dont votre équipe a besoin. Je réponds en général le jour même.",
      lines: {
        "white-sky": "Vols, hôtels et visas entre Koweït City et le Liban.",
        mea: "Chaque membre d'équipage à l'heure : les trajets entre domicile, hôtel et aéroport de Beyrouth, planifiés par l'AI et suivis en direct.",
        invoicing: "Le système sur lequel six agences de voyage font tourner leur activité : devis, factures, billets, hôtels, visas et paiements.",
        poudre: "Toute une boutique dans un seul système : site, back-office, caisse et stock. Remplace WordPress et WooCommerce.",
        manasik: "Chaque pèlerin, vol, chambre, bus et paiement d'une campagne de Hajj, au même endroit.",
        "passport-desk": "Scanner un passeport, vérifier les données et exporter directement vers Excel.",
      },
    },
    labels: { included: "Ce qui est inclus", questions: "Questions", projects: "Projets", builtWith: "réalisés avec ce service", others: "Autres services", need: "Besoin de ce service ?", contactText: "Dites-moi ce dont votre équipe a besoin. Je réponds en général le jour même.", allContact: "Tous les contacts", servicesCrumb: "Services" },
    services: {
      "management-systems": {
        name: "Logiciels de gestion",
        card: "Facturation, opérations, logistique, personnel et clients, sur le web, sur ordinateur et sur téléphone.",
        title: `Logiciel de gestion sur mesure au Liban et au Koweït | ${BRAND}`,
        h1: "Logiciels de gestion sur mesure pour les entreprises au Liban et au Koweït",
        desc: "Facturation, opérations, logistique, personnel et clients : un logiciel construit autour de la façon dont votre équipe travaille. Web, ordinateur et téléphone, en anglais et en arabe.",
        intro: [
          "Un logiciel de gestion, c'est l'outil que votre équipe utilise chaque jour derrière le comptoir : devis et factures, réservations, stock, personnel, clients et rapports. Les logiciels tout faits correspondent rarement à la façon dont une entreprise travaille au Liban ou au Koweït, avec deux devises, deux langues et ses propres habitudes.",
          "Je conçois et développe ces systèmes de la base de données jusqu'au dernier écran, puis je les héberge et les maintiens après le lancement. Six agences de voyage font tourner toute leur activité sur M&S Agency Invoicing chaque jour, et Middle East Airlines évalue un système de transport des équipages construit de la même façon.",
        ],
        points: ["Facturation, devis, reçus, avoirs et relevés, en KWD et en USD", "Opérations : réservations, voyages, visas, personnel, chambres, bus, logistique", "Chaque entreprise a son espace privé, sa marque et sa numérotation", "Fonctionne dans le navigateur, en application Windows et sur téléphone", "Interfaces en anglais et en arabe", "Rapports par période et export Excel"],
        faq: [["Le logiciel peut-il s'adapter à la façon dont mon entreprise travaille déjà ?", "Oui. Chaque système est construit autour du vrai fonctionnement de votre équipe, puis ajusté après les premières semaines d'utilisation."], ["Fonctionne-t-il en arabe et avec plusieurs devises ?", "Oui. Les systèmes sont livrés en anglais et en arabe, et les factures, paiements et rapports peuvent être en KWD et en USD."], ["Qui l'héberge et que se passe-t-il après le lancement ?", "M&S Cyber Systems héberge le système, fait les sauvegardes, le surveille et continue de le maintenir après le lancement."]],
      },
      "online-stores": {
        name: "Boutiques en ligne",
        card: "Des boutiques avec leur propre tableau de bord : produits, stock, commandes, livraison et WhatsApp.",
        title: `Création de site e-commerce au Liban avec tableau de bord | ${BRAND}`,
        h1: "Création de boutiques en ligne avec leur propre tableau de bord",
        desc: "Des sites e-commerce que le propriétaire gère seul : produits, stock, commandes, livraison et WhatsApp dans un seul tableau de bord. Conçus pour les commerces au Liban.",
        intro: [
          "Une boutique en ligne, ce n'est que la moitié du travail. L'autre moitié, c'est le tableau de bord derrière : ajouter des produits, suivre le stock, confirmer les commandes, préparer les livraisons et répondre aux clients sur WhatsApp.",
          "Chaque boutique que je crée a son propre tableau de bord : le propriétaire gère son commerce sans appeler un développeur. Des marques de mode, d'optique, de beauté, de spiritueux et de prêt-à-porter au Liban vendent déjà ainsi, et Poudre Beauty a transféré plus de 3 300 produits de WordPress et WooCommerce vers un seul système qui gère aussi la caisse de sa boutique.",
        ],
        points: ["Une boutique rapide, conçue pour la marque, sur téléphone et ordinateur", "Tableau de bord pour les produits, catégories, stock et prix", "Commandes, paiement à la livraison et suivi des livraisons", "Contact WhatsApp intégré", "Caisse en option, avec le même stock que le site", "Migration depuis WordPress / WooCommerce"],
        faq: [["Puis-je gérer la boutique moi-même ?", "Oui. Chaque boutique a un tableau de bord pour ajouter des produits, changer les prix, suivre le stock et gérer les commandes sans connaissances techniques."], ["Pouvez-vous transférer ma boutique WooCommerce ?", "Oui. Les produits, catégories et l'historique des commandes peuvent être transférés, comme pour les 3 300+ produits de Poudre Beauty."], ["Le paiement à la livraison et les commandes WhatsApp sont-ils possibles ?", "Oui. Le paiement à la livraison et le contact WhatsApp sont inclus dans les boutiques conçues pour le Liban."]],
      },
      "ai-integration": {
        name: "Intégration AI",
        card: "Des assistants qui connaissent vos chiffres, la planification de trajets, la lecture de documents et des vidéos.",
        title: `AI pour les entreprises au Liban : assistants et automatisation | ${BRAND}`,
        h1: "L'AI intégrée aux logiciels de votre entreprise",
        desc: "Des assistants AI qui connaissent vos chiffres, la planification de trajets, la lecture de documents et des vidéos promotionnelles, intégrés aux outils que votre équipe utilise déjà.",
        intro: [
          "L'AI est utile quand elle se trouve dans les outils que l'équipe utilise déjà et qu'elle travaille sur les données de l'entreprise. C'est ainsi que je l'ajoute : comme une fonctionnalité du système, pas comme un chatbot à part.",
          "Dans M&S Agency Invoicing, l'assistant M&S AI répond aux questions sur les factures impayées, le chiffre du mois ou les passeports qui expirent bientôt, et crée des vidéos promotionnelles prêtes à publier en arabe ou en anglais. Dans le système de transport des équipages de MEA, un planificateur AI regroupe les membres d'équipage qui habitent près les uns des autres et réduit la distance parcourue.",
        ],
        points: ["Des assistants qui répondent sur les données de votre entreprise", "Planification de trajets et d'horaires", "Lecture de documents et saisie automatique", "Vidéos promotionnelles avec voix off et sous-titres, en arabe ou en anglais", "L'AI lit seulement les données du compte et ne modifie rien seule"],
        faq: [["L'AI voit-elle les données d'autres entreprises ?", "Non. L'assistant voit seulement les données du compte dans lequel il fonctionne."], ["Peut-on ajouter l'AI à un système existant ?", "Souvent oui, si le système peut partager ses données via une API. La première étape est de regarder ce que le système permet déjà."]],
      },
      "security-hosting": {
        name: "Sécurité et hébergement",
        card: "Comptes privés, sauvegardes, surveillance et maintenance après le lancement.",
        title: `Sécurité, hébergement et maintenance de logiciels au Liban | ${BRAND}`,
        h1: "Sécurité, hébergement et maintenance",
        desc: "Comptes privés, sauvegardes, surveillance et maintenance après le lancement, par un fondateur formé en cybersécurité. Pour les entreprises au Liban et au Koweït.",
        intro: [
          "Un système vaut ce qu'il vaut le jour où il tombe en panne. Chaque projet que je livre est hébergé, sauvegardé et surveillé, et je reste présent après le lancement pour corriger, mettre à jour et améliorer.",
          "La sécurité passe en premier dans la façon dont les systèmes sont construits : un compte privé pour chaque employé, des accès par rôle, des QR codes anti-fraude sur les factures, et des données clients jamais visibles sur les captures publiques.",
        ],
        points: ["Hébergement et configuration du nom de domaine", "Sauvegardes quotidiennes et surveillance", "Comptes privés et permissions par rôle", "QR codes anti-fraude sur les factures", "Mises à jour et maintenance après le lancement"],
        faq: [["Assurez-vous la maintenance après le lancement ?", "Oui. L'hébergement, les sauvegardes, la surveillance et les corrections continuent après le lancement."], ["Quelle est votre formation en sécurité ?", "Boudy Hajj est diplômé en cybersécurité et en conception web, et construit chaque système avec des comptes privés, des rôles et des sauvegardes dès le premier jour."]],
      },
      "video-motion-design": {
        name: "Vidéo et motion design",
        card: "Films publicitaires, motion design, animation 3D, montage et sound design.",
        title: `Film publicitaire et motion design au Liban et au Koweït | ${BRAND}`,
        h1: "Films publicitaires et motion design pour les entreprises au Liban et au Koweït",
        desc: "Films publicitaires, motion design et animation 3D pour votre marque : histoire, montage, titres, sound design et versions pour votre site et vos réseaux.",
        intro: [
          "Un bon film dit qui vous êtes en une minute. J'écris l'histoire avec vous, puis je m'occupe du montage, du motion design, de l'animation 3D, des titres et du son, jusqu'au film prêt à publier.",
          "Le film ci-dessous a été réalisé pour White Sky Travel et M&S Travel Agency, une entreprise familiale présente au Liban, au Koweït et à Sydney. Il mélange des images de banque vidéo choisies avec soin, un globe en 3D, des trajets animés et un vrai travail sur le son.",
        ],
        points: ["Histoire et storyboard, validés par vous avant la production", "Montage, couleurs et titres animés", "Motion design et animation 3D", "Sound design et musique sous licence", "Vos logos, vos couleurs et vos contacts", "Fichiers prêts pour votre site et vos réseaux sociaux"],
        faq: [["Dois-je filmer quelque chose moi-même ?", "Non. Un film peut être construit avec des images sous licence, de la 3D et du motion design. Si vous avez vos propres photos ou vidéos, on peut aussi les utiliser."], ["Le film peut-il aller sur mon site ?", "Oui. Je peux préparer une version légère pour le haut de votre site, avec le film complet à un clic."], ["Comment commencer ?", "Dites-moi ce que les gens doivent retenir. Vous recevez d'abord l'histoire écrite, et la production commence quand vous la validez."]],
      },
    },
  },

  ar: {
    dir: "rtl",
    og: "ar_LB",
    nav: { work: "أعمالنا", services: "الخدمات", about: "من نحن", contact: "تواصل" },
    home: {
      title: `برمجة أنظمة إدارة ومتاجر إلكترونية في لبنان | ${BRAND}`,
      desc: "تصمم M&S Cyber Systems في بيروت أنظمة إدارة ومتاجر إلكترونية مع لوحة تحكم وحلول الذكاء الاصطناعي واستضافة آمنة للشركات في لبنان والكويت، باللغتين العربية والإنجليزية.",
      eyebrow: "بيروت · لبنان والكويت",
      h1: "أبني البرامج التي تدير بها الشركات أعمالها.",
      lede: "أنا بودي حاج، مؤسس M&S Cyber Systems في بيروت. أصمم وأبرمج وأؤمّن أنظمة الإدارة والمتاجر الإلكترونية للشركات في لبنان والكويت.",
      ctaWork: "شاهد أعمالي",
      ctaWa: "راسلني على واتساب",
      stats: [["13", "نظاماً ومتجراً وموقعاً تم تسليمها"], ["6", "وكالات سفر تستخدم نظام الفواتير يومياً"], ["+3,300", "منتج تتم إدارته في نظام Poudre"], ["AR · EN", "كل نظام بالعربية والإنجليزية"]],
      servicesTitle: "ماذا أبني",
      servicesText: "من قاعدة البيانات حتى آخر شاشة، ثم الاستضافة والمتابعة بعد الإطلاق.",
      featuredTitle: "أنظمة تُستخدم كل يوم",
      allWork: "كل الأعمال",
      viewProject: "عرض المشروع",
      aboutTitle: "عمري 21 عاماً، مؤسس، وأنا من يبرمج.",
      about: [
        "درست الأمن السيبراني وتصميم المواقع، ثم أسست M&S Cyber Systems لأبني ما تحتاجه الشركات فعلاً: النظام الذي يعمل خلف الكاونتر، وليس الموقع الإلكتروني فقط.",
        "شركة طيران، وكالات سفر، منظمو حج، تجميل، أزياء، بصريات وطب أسنان. كل نظام يُبنى حول طريقة عمل الفريق الحقيقية، وأبقى إلى جانبكم بعد الإطلاق.",
      ],
      faqTitle: "أسئلة شائعة",
      faq: [
        ["ماذا تبني M&S Cyber Systems؟", "أنظمة إدارة (فواتير، عمليات، لوجستيات)، ومتاجر إلكترونية مع لوحة تحكم خاصة بها، وميزات الذكاء الاصطناعي واستضافة آمنة، للشركات في لبنان والكويت."],
        ["أين يقع مقر M&S Cyber Systems؟", "في بيروت، لبنان. العملاء في لبنان والكويت، والأنظمة تدعم الدولار والدينار الكويتي."],
        ["هل الأنظمة متوفرة باللغة العربية؟", "نعم. كل نظام يُسلَّم بالعربية والإنجليزية."],
        ["من يقف وراء M&S Cyber Systems؟", "بودي حاج، المؤسس، درس الأمن السيبراني وتصميم المواقع. يصمم ويبرمج ويصون كل نظام بنفسه."],
        ["كيف أبدأ مشروعاً؟", `أرسل رسالة على واتساب إلى ${PHONE} واشرح ما يحتاجه فريقك. يصل الرد عادةً في اليوم نفسه.`],
      ],
      contactTitle: "لديك مشروع؟",
      contactText: "أخبرني بما يحتاجه فريقك. أرد عادةً في اليوم نفسه.",
      lines: {
        "white-sky": "رحلات وفنادق وتأشيرات بين مدينة الكويت ولبنان.",
        mea: "كل فرد من الطاقم في موعده: رحلات النقل بين المنزل والفندق ومطار بيروت، يخطط لها الذكاء الاصطناعي وتُتابع مباشرة.",
        invoicing: "النظام الذي تدير عليه ست وكالات سفر أعمالها: عروض أسعار، فواتير، تذاكر، فنادق، تأشيرات ودفعات.",
        poudre: "متجر كامل في نظام واحد: الموقع، لوحة الإدارة، نقطة البيع والمخزون. بديل عن WordPress وWooCommerce.",
        manasik: "كل حاج ورحلة وغرفة وحافلة ودفعة في حملة الحج، في مكان واحد.",
        "passport-desk": "امسح جواز السفر، تحقق من البيانات، وصدّرها مباشرة إلى Excel.",
      },
    },
    labels: { included: "ماذا تتضمن الخدمة", questions: "أسئلة", projects: "مشاريع", builtWith: "تم تنفيذها بهذه الخدمة", others: "خدمات أخرى", need: "هل تحتاج هذه الخدمة؟", contactText: "أخبرني بما يحتاجه فريقك. أرد عادةً في اليوم نفسه.", allContact: "كل طرق التواصل", servicesCrumb: "الخدمات" },
    services: {
      "management-systems": {
        name: "أنظمة الإدارة",
        card: "فواتير، عمليات، لوجستيات، موظفون وعملاء، على الويب والكمبيوتر والهاتف.",
        title: `برمجة أنظمة إدارة مخصصة في لبنان والكويت | ${BRAND}`,
        h1: "أنظمة إدارة مخصصة للشركات في لبنان والكويت",
        desc: "فواتير، عمليات، لوجستيات، موظفون وعملاء: نظام يُبنى حول طريقة عمل فريقك. على الويب والكمبيوتر والهاتف، بالعربية والإنجليزية.",
        intro: [
          "نظام الإدارة هو البرنامج الذي يستخدمه فريقك كل يوم خلف الكاونتر: عروض الأسعار والفواتير، الحجوزات، المخزون، الموظفون، العملاء والتقارير. نادراً ما تناسب البرامج الجاهزة طريقة عمل الشركات في لبنان والكويت، مع عملتين ولغتين وأسلوب عمل خاص.",
          "أصمم هذه الأنظمة وأبرمجها من قاعدة البيانات حتى آخر شاشة، ثم أستضيفها وأصونها بعد الإطلاق. ست وكالات سفر تدير أعمالها كلها على M&S Agency Invoicing يومياً، وطيران الشرق الأوسط يقيّم نظاماً لنقل الطواقم بُني بالطريقة نفسها.",
        ],
        points: ["فواتير وعروض أسعار وإيصالات وإشعارات دائنة وكشوف حساب بالدينار الكويتي والدولار", "العمليات: حجوزات، رحلات، تأشيرات، موظفون، غرف، حافلات، لوجستيات", "لكل شركة مساحة خاصة وهوية وترقيم خاص بها", "يعمل في المتصفح وكتطبيق على Windows وعلى الهاتف", "واجهات بالعربية والإنجليزية", "تقارير حسب الفترة وتصدير إلى Excel"],
        faq: [["هل يمكن تكييف النظام مع طريقة عمل شركتي الحالية؟", "نعم. يُبنى كل نظام حول طريقة عمل فريقك الفعلية، ثم يُعدَّل بعد الأسابيع الأولى من الاستخدام."], ["هل يعمل بالعربية وبأكثر من عملة؟", "نعم. تُسلَّم الأنظمة بالعربية والإنجليزية، ويمكن إدارة الفواتير والدفعات والتقارير بالدينار الكويتي والدولار."], ["من يستضيف النظام وماذا بعد الإطلاق؟", "تستضيف M&S Cyber Systems النظام وتأخذ النسخ الاحتياطية وتراقبه وتستمر في صيانته بعد الإطلاق."]],
      },
      "online-stores": {
        name: "المتاجر الإلكترونية",
        card: "متاجر مع لوحة تحكم خاصة بها: منتجات، مخزون، طلبات، توصيل وواتساب.",
        title: `تصميم متجر إلكتروني في لبنان مع لوحة تحكم | ${BRAND}`,
        h1: "متاجر إلكترونية مع لوحة تحكم خاصة بها",
        desc: "مواقع تجارة إلكترونية يديرها صاحبها بنفسه: المنتجات والمخزون والطلبات والتوصيل وواتساب في لوحة تحكم واحدة. مصممة للمتاجر في لبنان.",
        intro: [
          "المتجر الإلكتروني نصف العمل فقط. النصف الآخر هو لوحة التحكم خلفه: إضافة المنتجات، متابعة المخزون، تأكيد الطلبات، تجهيز التوصيل والرد على العملاء عبر واتساب.",
          "كل متجر أبنيه يأتي مع لوحة تحكم خاصة به، فيدير صاحبه متجره دون الحاجة إلى مبرمج. علامات أزياء وبصريات وتجميل ومشروبات فاخرة وملابس جاهزة في لبنان تبيع بهذه الطريقة، ونقلت Poudre Beauty أكثر من 3,300 منتج من WordPress وWooCommerce إلى نظام واحد يدير أيضاً نقطة البيع في متجرها.",
        ],
        points: ["متجر سريع مصمم للعلامة التجارية على الهاتف والكمبيوتر", "لوحة تحكم للمنتجات والفئات والمخزون والأسعار", "الطلبات والدفع عند الاستلام ومتابعة التوصيل", "تواصل عبر واتساب مدمج", "نقطة بيع اختيارية تشارك المخزون نفسه مع الموقع", "نقل المتجر من WordPress / WooCommerce"],
        faq: [["هل أستطيع إدارة المتجر بنفسي؟", "نعم. لكل متجر لوحة تحكم لإضافة المنتجات وتغيير الأسعار ومتابعة المخزون وإدارة الطلبات دون أي معرفة تقنية."], ["هل يمكنكم نقل متجري من WooCommerce؟", "نعم. يمكن نقل المنتجات والفئات وسجل الطلبات، كما حصل مع أكثر من 3,300 منتج لـPoudre Beauty."], ["هل يدعم الدفع عند الاستلام والطلب عبر واتساب؟", "نعم. الدفع عند الاستلام والتواصل عبر واتساب متوفران في المتاجر المصممة للبنان."]],
      },
      "ai-integration": {
        name: "الذكاء الاصطناعي",
        card: "مساعدون يعرفون أرقامك، تخطيط المسارات، قراءة المستندات وإنتاج الفيديوهات.",
        title: `حلول الذكاء الاصطناعي للشركات في لبنان: مساعدون وأتمتة | ${BRAND}`,
        h1: "دمج الذكاء الاصطناعي في برامج شركتك",
        desc: "مساعدو الذكاء الاصطناعي يعرفون أرقامك، تخطيط المسارات، قراءة المستندات وفيديوهات ترويجية، مدمجة في الأدوات التي يستخدمها فريقك.",
        intro: [
          "يكون الذكاء الاصطناعي مفيداً عندما يكون داخل الأدوات التي يستخدمها الفريق ويعمل على بيانات الشركة نفسها. هكذا أضيفه: كميزة في النظام، وليس كروبوت محادثة منفصل.",
          "في M&S Agency Invoicing يجيب مساعد M&S AI عن الفواتير غير المدفوعة وإيرادات الشهر وجوازات السفر التي ستنتهي قريباً، وينتج فيديوهات ترويجية جاهزة للنشر بالعربية أو الإنجليزية. وفي نظام نقل طواقم MEA يجمع مخطط ذكاء اصطناعي أفراد الطاقم الذين يسكنون بالقرب من بعضهم ويقلل المسافة المقطوعة.",
        ],
        points: ["مساعدون يجيبون عن بيانات شركتك", "تخطيط المسارات والمواعيد", "قراءة المستندات وتعبئة النظام تلقائياً", "فيديوهات ترويجية مع تعليق صوتي وترجمة بالعربية أو الإنجليزية", "الذكاء الاصطناعي يقرأ بيانات الحساب فقط ولا يغيّر شيئاً من تلقاء نفسه"],
        faq: [["هل يرى الذكاء الاصطناعي بيانات شركات أخرى؟", "لا. يرى المساعد بيانات الحساب الذي يعمل فيه فقط."], ["هل يمكن إضافة الذكاء الاصطناعي إلى نظام موجود؟", "غالباً نعم، إذا كان النظام يستطيع مشاركة بياناته عبر API. الخطوة الأولى هي دراسة ما يتيحه النظام حالياً."]],
      },
      "security-hosting": {
        name: "الأمان والاستضافة",
        card: "حسابات خاصة، نسخ احتياطية، مراقبة وصيانة بعد الإطلاق.",
        title: `الأمان والاستضافة وصيانة الأنظمة في لبنان | ${BRAND}`,
        h1: "الأمان والاستضافة والصيانة",
        desc: "حسابات خاصة، نسخ احتياطية، مراقبة وصيانة بعد الإطلاق، من مؤسس درس الأمن السيبراني. للشركات في لبنان والكويت.",
        intro: [
          "قيمة النظام تظهر يوم يتوقف عن العمل. كل مشروع أسلّمه مستضاف ومحفوظ احتياطياً ومراقَب، وأبقى بعد الإطلاق للإصلاح والتحديث والتطوير.",
          "الأمان أولاً في طريقة بناء الأنظمة: حساب خاص لكل موظف، صلاحيات حسب الدور، رموز QR ضد التزوير على الفواتير، وبيانات العملاء لا تظهر أبداً في الصور العامة.",
        ],
        points: ["الاستضافة وإعداد النطاق", "نسخ احتياطية يومية ومراقبة", "حسابات خاصة وصلاحيات حسب الدور", "رموز QR ضد التزوير على الفواتير", "تحديثات وصيانة بعد الإطلاق"],
        faq: [["هل تقومون بالصيانة بعد الإطلاق؟", "نعم. تستمر الاستضافة والنسخ الاحتياطية والمراقبة والإصلاحات بعد الإطلاق."], ["ما هي خبرتكم في الأمان؟", "يحمل بودي حاج دبلوماً في الأمن السيبراني وتصميم المواقع، ويبني كل نظام بحسابات خاصة وصلاحيات ونسخ احتياطية منذ اليوم الأول."]],
      },
      "video-motion-design": {
        name: "الفيديو والموشن ديزاين",
        card: "أفلام إعلانية، موشن ديزاين، رسوم ثلاثية الأبعاد، مونتاج وتصميم صوتي.",
        title: `أفلام إعلانية وموشن ديزاين في لبنان والكويت | ${BRAND}`,
        h1: "أفلام إعلانية وموشن ديزاين للشركات في لبنان والكويت",
        desc: "أفلام إعلانية وموشن ديزاين ورسوم ثلاثية الأبعاد لعلامتك: القصة، المونتاج، العناوين، التصميم الصوتي ونسخ لموقعك ولوسائل التواصل.",
        intro: [
          "الفيلم الجيد يعرّف الناس بك في دقيقة. أكتب القصة معك، ثم أتولى المونتاج والموشن ديزاين والرسوم ثلاثية الأبعاد والعناوين والصوت حتى يصبح الفيلم جاهزاً للنشر.",
          "الفيلم أدناه أُنجز لصالح White Sky Travel و M&S Travel Agency، وهي شركة عائلية لها مكاتب في لبنان والكويت وسيدني. يجمع بين لقطات جاهزة مختارة بعناية وكرة أرضية ثلاثية الأبعاد ومسارات متحركة وتصميم صوتي.",
        ],
        points: ["القصة والستوري بورد بموافقتك قبل بدء الإنتاج", "المونتاج والألوان والعناوين المتحركة", "موشن ديزاين ورسوم ثلاثية الأبعاد", "تصميم صوتي وموسيقى مرخّصة", "شعاراتك وألوانك ومعلومات التواصل", "ملفات جاهزة لموقعك ولوسائل التواصل"],
        faq: [["هل عليّ أن أصوّر شيئاً بنفسي؟", "لا. يمكن بناء الفيلم من لقطات مرخّصة ورسوم ثلاثية الأبعاد وموشن ديزاين. وإذا كانت لديك صور أو فيديوهات خاصة بك فيمكن استخدامها أيضاً."], ["هل يمكن وضع الفيلم على موقعي؟", "نعم. يمكنني تجهيز نسخة خفيفة لأعلى موقعك، مع الفيلم الكامل بنقرة واحدة."], ["كيف نبدأ؟", "أخبرني بما تريد أن يتذكره الناس. تصلك القصة مكتوبة أولاً، ويبدأ الإنتاج بعد موافقتك."]],
      },
    },
  },
};

// ---------------------------------------------------------------- shared pieces
const ORG_ID = `${SITE}/#org`;
const alt = (paths) =>
  [["en", paths.en], ["fr", paths.fr], ["ar", paths.ar], ["x-default", paths.en]]
    .map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${p}">`)
    .join("\n");

function head(L, { title, desc, path, paths, ld }) {
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
${alt(paths)}
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(BRAND)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/assets/work/dash-msia.jpg">
<meta property="og:locale" content="${T[L].og}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&family=IBM+Plex+Sans:wght@400;500;600${L === "ar" ? "&family=IBM+Plex+Sans+Arabic:wght@400;500;600" : ""}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": ld })}</script>
</head>`;
}

const switcher = (paths, current) =>
  `<span class="lang-switch">${[["en", "EN"], ["fr", "FR"], ["ar", "ع"]]
    .map(([l, label]) => (l === current ? `<b>${label}</b>` : `<a href="${paths[l]}" hreflang="${l}" lang="${l}">${label}</a>`))
    .join("")}</span>`;

const nav = (L, paths) => `<nav class="nav">
  <div class="container nav-in">
    <a href="/${L}/" class="brand">
      <span class="brand-logo">${LOGO}</span>
      <span>Boudy Hajj<small>M&amp;S Cyber Systems</small></span>
    </a>
    <div class="nav-links">
      <a href="/work">${T[L].nav.work}</a>
      <a href="/${L}/#services">${T[L].nav.services}</a>
      <a href="/${L}/#about">${T[L].nav.about}</a>
      ${switcher(paths, L)}
      <a class="btn sm" href="/${L}/#contact">${T[L].nav.contact}</a>
    </div>
  </div>
</nav>`;

const footer = (L) => `<footer class="footer">
  <div class="container footer-in">
    <span>© ${new Date().getFullYear()} M&amp;S Cyber Systems · ${L === "ar" ? "بيروت، لبنان" : "Beyrouth, Liban"}</span>
    <span>${SLUGS.map((s) => `<a href="/${L}/services/${s}">${esc(T[L].services[s].name)}</a>`).join(" · ")}</span>
    <span><a href="${WA}" target="_blank" rel="noopener">WhatsApp</a> · <a href="/${L}/#contact">${T[L].nav.contact}</a></span>
  </div>
</footer>`;

const doc = (L, h, paths, body) => `<!doctype html>
<html lang="${L === "ar" ? "ar" : "fr"}" dir="${T[L].dir}">
${h}
<body>

${nav(L, paths)}

${body}

${footer(L)}

<script src="/js/main.js"></script>
<script src="/js/track.js" defer></script>
</body>
</html>
`;

const filmPlayer = (label, credit) => `<figure class="film" data-film>
      <div class="film-frame">
        <video muted loop playsinline preload="none" poster="/assets/film/film-loop.jpg" data-loop="/assets/film/film-loop.mp4" data-full="/assets/film/film.mp4"></video>
        <button type="button" class="film-play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg><span>${esc(label)}</span></button>
        <button type="button" class="film-pause" aria-label="Pause"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="i-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/><path class="i-play" d="M8 5v14l11-7z"/></svg></button>
      </div>
      <figcaption>${credit}</figcaption>
    </figure>`;
const FILM_TEXT = {
  fr: { eyebrow: "Vidéo et motion design", h2: "Je fais aussi des films", p: "Films publicitaires, motion design et animation 3D, de l'histoire au son final.", more: "Voir le service", play: "Regarder avec le son", credit: 'Film pour White Sky Travel et M&amp;S Travel Agency, 1 min 29. Musique : « Clear Skies » de <a href="https://www.scottbuckley.com.au" target="_blank" rel="noopener">Scott Buckley</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, adaptée.' },
  ar: { eyebrow: "الفيديو والموشن ديزاين", h2: "أصنع الأفلام أيضاً", p: "أفلام إعلانية وموشن ديزاين ورسوم ثلاثية الأبعاد، من القصة إلى الصوت النهائي.", more: "شاهد الخدمة", play: "شاهد مع الصوت", credit: 'فيلم لصالح <bdi>White Sky Travel</bdi> و <bdi>M&amp;S Travel Agency</bdi>. الموسيقى: <bdi>“Clear Skies”</bdi>، <bdi><a href="https://www.scottbuckley.com.au" target="_blank" rel="noopener">Scott Buckley</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></bdi>، مع تعديل.' },
};
const faqBlock = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`;
const faqLd = (items) => ({ "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });

function card(L, p, line) {
  const cover = p.shots.find((s) => s.src === p.cover) || p.shots[0];
  return `<a class="card rv" href="/work/${p.slug}" style="--c:${p.color}">
            <div class="card-media"><img src="${IMG}${cover.src}.jpg" alt="${esc(p.name)}" loading="lazy" width="1440" height="900"></div>
            <div class="card-body">
              <div class="card-top"><h3>${esc(p.name)}</h3><span class="sector">${esc(p.sector)}</span></div>
              <p>${esc(line ?? p.line)}</p>
              <span class="card-more">${T[L].home.viewProject} ${ARROW}</span>
            </div>
          </a>`;
}

const cta = (L, heading, text) => `<div class="cta">
      <div><h2>${esc(heading)}</h2><p>${esc(text)}</p></div>
      <div class="cta-actions">
        <a class="btn" href="${WA}" target="_blank" rel="noopener">WhatsApp ${PHONE}</a>
        <a class="btn ghost" href="/work">${T[L].home.ctaWork}</a>
      </div>
    </div>`;

// ---------------------------------------------------------------- build
const extraUrls = [];
for (const L of ["fr", "ar"]) {
  const t = T[L];
  const H = t.home;
  fs.mkdirSync(`${L}/services`, { recursive: true });

  // home
  const homePaths = { en: "/", fr: "/fr/", ar: "/ar/" };
  const featured = P.filter((p) => p.tier === 1);
  const homeBody = `<main>
  <section class="section" style="padding-bottom:24px">
    <div class="container">
      <header class="page-head" style="padding-top:0">
        <span class="eyebrow">${esc(H.eyebrow)}</span>
        <h1>${esc(H.h1)}</h1>
        <p>${esc(H.lede)}</p>
        <div class="hero-cta" style="margin-top:28px">
          <a class="btn" href="/work">${esc(H.ctaWork)} ${ARROW}</a>
          <a class="btn light" href="${WA}" target="_blank" rel="noopener">${esc(H.ctaWa)}</a>
        </div>
      </header>
      <div class="stats">${H.stats.map(([v, l]) => `<div class="stat rv"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
    </div>
  </section>

  <section class="section" id="film" style="padding-top:0">
    <div class="container">
      <div class="head"><div><span class="eyebrow">${FILM_TEXT[L].eyebrow}</span><h2>${FILM_TEXT[L].h2}</h2></div><p>${FILM_TEXT[L].p} <a class="link" href="/${L}/services/video-motion-design">${FILM_TEXT[L].more}</a></p></div>
      ${filmPlayer(FILM_TEXT[L].play, FILM_TEXT[L].credit)}
    </div>
  </section>

  <section class="section soft" id="services">
    <div class="container">
      <div class="head"><div><span class="eyebrow">${t.nav.services}</span><h2>${esc(H.servicesTitle)}</h2></div><p>${esc(H.servicesText)}</p></div>
      <div class="services">${SLUGS.map((s) => {
        const [color, icon] = ICONS[s];
        return `<div class="service rv" style="--c:${color}">
          <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></div>
          <h4><a href="/${L}/services/${s}">${esc(t.services[s].name)}</a></h4><p>${esc(t.services[s].card)}</p>
        </div>`;
      }).join("")}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="head"><div><span class="eyebrow">${t.nav.work}</span><h2>${esc(H.featuredTitle)}</h2></div><a class="link" href="/work">${esc(H.allWork)}</a></div>
      <div class="grid t2">${featured.map((p) => card(L, p, H.lines[p.slug])).join("")}</div>
    </div>
  </section>

  <section class="section soft" id="about">
    <div class="container">
      <div class="head"><div><span class="eyebrow">${t.nav.about}</span><h2>${esc(H.aboutTitle)}</h2></div></div>
      <div style="max-width:46em">${H.about.map((x) => `<p style="color:var(--muted);font-size:18px;margin-bottom:14px">${esc(x)}</p>`).join("")}</div>
    </div>
  </section>

  <section class="section" id="faq">
    <div class="container">
      <div class="head"><div><span class="eyebrow">FAQ</span><h2>${esc(H.faqTitle)}</h2></div></div>
      ${faqBlock(H.faq)}
    </div>
  </section>

  <section class="section" id="contact" style="padding-top:0">
    <div class="container">${cta(L, H.contactTitle, H.contactText)}</div>
  </section>
</main>`;
  const homeLd = [
    { "@type": "ProfessionalService", "@id": ORG_ID, name: BRAND, url: `${SITE}/${L}/`, areaServed: [{ "@type": "Country", name: "Lebanon" }, { "@type": "Country", name: "Kuwait" }], address: { "@type": "PostalAddress", addressLocality: "Beirut", addressCountry: "LB" }, telephone: PHONE.replace(/\s/g, ""), knowsLanguage: ["en", "ar", "fr"] },
    { "@type": "WebPage", name: H.title, url: `${SITE}/${L}/`, inLanguage: L, isPartOf: { "@id": `${SITE}/#site` }, about: { "@id": ORG_ID } },
    faqLd(H.faq),
  ];
  fs.writeFileSync(`${L}/index.html`, doc(L, head(L, { title: H.title, desc: H.desc, path: `/${L}/`, paths: homePaths, ld: homeLd }), homePaths, homeBody));
  extraUrls.push([`/${L}/`, "0.9"]);

  // services
  for (const s of SLUGS) {
    const S = t.services[s];
    const paths = { en: `/services/${s}`, fr: `/fr/services/${s}`, ar: `/ar/services/${s}` };
    const projects = RELATED[s].map((x) => bySlug[x]);
    const others = SLUGS.filter((x) => x !== s);
    const body = `<main class="container">
  <header class="page-head">
    <span class="eyebrow">${esc(t.labels.servicesCrumb)} · ${esc(S.name)}</span>
    <h1>${esc(S.h1)}</h1>
    ${S.intro.map((x) => `<p>${esc(x)}</p>`).join("\n    ")}
  </header>

  ${s === "video-motion-design" ? filmPlayer(FILM_TEXT[L].play, FILM_TEXT[L].credit) : ""}

  <section class="proj-body" style="margin-top:8px">
    <div><h2>${esc(t.labels.included)}</h2><ul class="checks">${S.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div><h2>${esc(t.labels.questions)}</h2>${faqBlock(S.faq)}</div>
  </section>

  <section class="tier">
    <div class="tier-head"><h2>${esc(t.labels.projects)}</h2><span class="muted">${projects.length} ${esc(t.labels.builtWith)}</span></div>
    <div class="grid t2">${projects.map((p) => card(L, p, H.lines[p.slug])).join("")}</div>
  </section>

  <section class="section" style="padding-left:0;padding-right:0">
    ${cta(L, t.labels.need, t.labels.contactText)}
  </section>

  <p class="muted" style="margin:32px 0 64px">${esc(t.labels.others)} : ${others.map((x) => `<a class="link" href="/${L}/services/${x}">${esc(t.services[x].name)}</a>`).join(" · ")}</p>
</main>`;
    const ld = [
      { "@type": "Service", name: S.name, serviceType: S.name, description: S.desc, inLanguage: L, url: `${SITE}/${L}/services/${s}`, provider: { "@id": ORG_ID }, areaServed: [{ "@type": "Country", name: "Lebanon" }, { "@type": "Country", name: "Kuwait" }] },
      faqLd(S.faq),
      { "@type": "BreadcrumbList", itemListElement: [[BRAND, `/${L}/`], [t.labels.servicesCrumb, `/${L}/#services`], [S.name, `/${L}/services/${s}`]].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + p })) },
    ];
    fs.writeFileSync(`${L}/services/${s}.html`, doc(L, head(L, { title: S.title, desc: S.desc, path: `/${L}/services/${s}`, paths, ld }), paths, body));
    extraUrls.push([`/${L}/services/${s}`, "0.8"]);
  }
}

// ---------------------------------------------------------------- English pages: hreflang + switcher
function patchEnglish(file, paths, contactHref) {
  let html = fs.readFileSync(file, "utf8");
  if (!html.includes('rel="alternate" hreflang="fr"')) {
    html = html.replace(/(<link rel="canonical"[^>]*>)/, `$1\n${alt(paths)}`);
  }
  const btn = `<a class="btn sm" href="${contactHref}">Contact</a>`;
  html = html.replace(/<span class="lang-switch">[\s\S]*?<\/span><\/span>\s*|<span class="lang-switch">(?:<b>[^<]*<\/b>|<a [^>]*>[^<]*<\/a>)*<\/span>\s*/, ""); // regenerate the switcher every run
  if (html.includes(btn)) {
    html = html.replace(btn, `${switcher(paths, "en")}\n      ${btn}`);
  }
  fs.writeFileSync(file, html);
}
patchEnglish("index.html", { en: "/", fr: "/fr/", ar: "/ar/" }, "#contact");
for (const s of SLUGS) patchEnglish(`services/${s}.html`, { en: `/services/${s}`, fr: `/fr/services/${s}`, ar: `/ar/services/${s}` }, "/#contact");

// ---------------------------------------------------------------- sitemap
const today = new Date().toISOString().slice(0, 10);
let sm = fs.readFileSync("sitemap.xml", "utf8").replace(/\s*<url><loc>[^<]*\/(fr|ar)(\/[^<]*)?<\/loc>.*?<\/url>/g, "");
sm = sm.replace("</urlset>", `${extraUrls.map(([u, pr]) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join("\n")}\n</urlset>`);
fs.writeFileSync("sitemap.xml", sm);

console.log(`Built ${extraUrls.length} French and Arabic pages.`);
