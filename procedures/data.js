/* Procédures marketing Contech Bâtiment — contenu de la page (les étapes, liens et vidéos).
   Mini-balisage : **gras** et [texte](cléDeLien ou https://…). */
var SP='https://groupecontex.sharepoint.com';
function dossier(p){return SP+'/sites/GroupeContex/Shared%20Documents/Forms/AllItems.aspx?id='+encodeURIComponent('/sites/GroupeContex/Shared Documents/Contech Bâtiment/'+p);}
function xl(id){return SP+'/:x:/r/sites/GroupeContex/_layouts/15/Doc.aspx?sourcedoc=%7B'+id+'%7D&action=default';}
function wd(id){return SP+'/:w:/r/sites/GroupeContex/_layouts/15/Doc.aspx?sourcedoc=%7B'+id+'%7D&action=default';}
var L={
  guide:wd('d4a747b0-d5f6-4f0d-97ec-b56003c71640'),
  tb:xl('4fc8ff60-6fb5-4c58-9b74-301fee419aa6'), plan:xl('8c64b7e0-52d4-432a-b083-b1f1069cad84'), suivi:wd('f02f917b-b57f-4106-a3b7-8638f0a067e5'),
  visuels:dossier('Marketing/2026/05_VISUELS'), gabarits:dossier('Marketing/2026/05_VISUELS/GABARITS'), sop:dossier('Marketing/2026/00_PROCÉDURES (SOP)'),
  vdossier:dossier('Marketing/2026/00_PROCÉDURES (SOP)/Vidéos'), polices:dossier('Marketing/Branding/1- Nouvelle image de marque'), logos:dossier('Marketing/Branding/00 - Logo/PNG'),
  plansCours:dossier('Formations/02-Formations en entreprise/Formations (Word-PDF)'), photos:dossier('Marketing/Site Contech.ca/REFONTE 2025-2026/Photos formateurs'),
  infoExpos:dossier('Expos contech/2026/COMMUNICATION - MARKETING/06 - INFOLETTRES'), visuelsExpos:dossier('Expos contech/2026/COMMUNICATION - MARKETING/04 - VISUELS'),
  charte:SP+'/sites/GroupeContex/Shared%20Documents/Groupe%20Contex/CHARTE%20GRAPHIQUE/Contech%20B%C3%A2timent%20-%20Charte%20Graphique.pdf',
  utm:'https://docs.google.com/spreadsheets/d/1Gz5wY5RMPDAda09mtd3Xeu0DVTRX2H03Y1kwmE3T_jo/edit', di:'https://app.dialoginsight.com',
  ads:'https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=2957431290951167&business_id=1750725825158361',
  aud:'https://adsmanager.facebook.com/adsmanager/audiences?act=2957431290951167&business_id=1750725825158361',
  planner:'https://business.facebook.com/latest/content_calendar?business_id=1750725825158361', li:'https://www.linkedin.com/company/442129/admin/dashboard/',
  cm:'https://www.linkedin.com/campaignmanager/accounts/557099721/campaigns', shop:'https://admin.shopify.com/store/groupe-contech/products',
  em:'https://app.eventmaker.io', gads:'https://ads.google.com', asana:'https://app.asana.com', basecamp:'https://launchpad.37signals.com',
  experts:'https://contech.qc.ca/pages/experts', site:'https://contech.qc.ca',
  pix:'https://admin.shopify.com/store/groupe-contech/settings/customer_events', sig:'https://www.linkedin.com/campaignmanager/accounts/557099721/signals', audLi:'https://www.linkedin.com/campaignmanager/accounts/557099721/audiences',
  kit:'../kit/', attest:dossier('Expos contech/2026/ATTESTATIONS 2026'), photosExpos:dossier('Expos contech/2026/PHOTOS VIDÉOS'),
  spMkt:dossier('Marketing/2026'), spMkt27:dossier('Marketing/2027'), spPlan:dossier('Marketing/2026/01_PLAN MARKETING'), spBrand:dossier('Marketing/Branding'), spBanque:dossier('Marketing/Banque images'), spForm:dossier('Formations'), spWork:dossier('Formations/01-Gabarit et processus'), spExpo:dossier('Expos contech/2026'), spLog:dossier('Expos contech/2026/LOGISTIQUE'), spCom:dossier('Expos contech/2026/COMMUNICATION - MARKETING'), hub:'../', zoom:'https://zoom.us', illuxi:'https://www.illuxi.com', zeendoc:'https://www.zeendoc.com',
  insMtl:'https://montreal.expocontech.ca/registration/697b1e2e41451e597e730494', insQc:'https://quebec.expocontech.ca/registration/697b1f424b62e82cf65baec1'
};

var SOPS=[
{id:'sop-01',n:'SOP-01',t:'Infolettre Hebdo Formations',theme:'Infolettres',v:['01','02','03'],
 fiche:['Promouvoir les formations des semaines à venir','Chaque semaine, sans exception (même la semaine d’une Expo)','Dialog Insight','Lita ou Lyana'],
 ouvrir:[['Tableau de bord A2026','tb'],['Dialog Insight','di'],['Photos des formateurs','photos'],['Nomenclature UTM','utm']],
 parts:[
  ['Choisir les formations',['Ouvrir le [Tableau de bord A2026](tb), onglet A2026.','Garder les formations des **3 prochaines semaines**.','Écarter celles au statut **ANNULÉ** ou **Reportée** : elles ne vont jamais dans l’infolettre.','**5 inscrits ou moins** = pas encore confirmée. Demander à Lyana sur Teams si elle est maintenue avant de la mettre.','Noter la liste finale (3 à 6 formations) : titre complet, date, heures, formateur.']],
  ['Dupliquer l’envoi de la semaine passée',['Ouvrir [Dialog Insight](di) › Courriels › liste des envois.','Trouver le dernier « Hebdo Formations – [date] ».','Cliquer **Dupliquer** **une seule fois**, puis attendre la fin du chargement (recliquer crée des doublons).','Renommer la copie « Hebdo Formations – [date de l’envoi] ».','Vérifier : type **Bulletin Formation**, expéditeur **Formations Contech Bâtiment**.']],
  ['Mettre à jour le contenu',['Changer l’objet et le texte d’aperçu (une phrase sur la formation la plus importante).','Dans chaque carte : **titre complet**, date, heures, UEC, formateur et sa photo ([dossier des photos](photos) ou [page des experts](experts)).','Supprimer les cartes des formations qui ne sont plus dans la liste.','Garder la même mise en page et les mêmes boutons orange « Inscrivez-vous ».','Pour **quoi choisir et quoi écrire** (objet, aperçu, texte des cartes) : voir **SOP-28**.']],
  ['Mettre les liens UTM',['Copier l’adresse de la fiche sur [contech.qc.ca](site).','Ajouter : ?utm_source=newsletter&utm_medium=email&utm_campaign=hebdo_JJ_MM_AA&utm_content=formationJJMMAA-[nom-court]','Coller ce lien sur l’image, le titre **et** le bouton de la carte.','Inscrire le lien dans la [nomenclature UTM](utm), onglet « Formations Contech 2026 ».']],
  ['Vérifier, tester, programmer',['**Aperçu** : vérifier chaque date, heure et nom, aussi en version mobile.','Cliquer sur **chaque** lien : il doit ouvrir la bonne formation.','Envoyer un **test à soi-même seulement**, l’ouvrir dans Outlook et tout revérifier.','Envoyer le test à Lita ou Lyana et attendre leur OK.','Vérifier qu’aucun autre Hebdo n’est déjà programmé pour la même semaine.','Programmer (habituellement le mardi, 8 h 30).','Le lendemain : envoi › **Statistiques** › noter ouvertures et clics pour le lundi (SOP-13).']]
 ],
 extra:'<b>Formats des images :</b> bannière vedette 1800 × 600 · bandeau 1800 × 300 · photo de rangée 200 × 200 · bandeau carré 400 × 400.',
 pieges:'cliquer « Dupliquer » deux fois ; programmer sans test ; laisser une formation annulée ; oublier les UTM ; photo du formateur pas à jour.'},

{id:'sop-28',n:'SOP-28',t:'Écrire l’Hebdo Formations (choisir et rédiger)',theme:'Infolettres',v:[],
 fiche:['Choisir les formations et écrire les textes de l’Hebdo, même sans Lyana','Chaque semaine : sélection le mercredi, test le jeudi, envoi le mardi suivant','Tableau de bord A2026, fiches contech.qc.ca, Dialog Insight','Lita (Lyana quand elle est là)'],
 ouvrir:[['Tableau de bord A2026','tb'],['Dialog Insight','di'],['Page des experts','experts'],['Photos des formateurs','photos']],
 parts:[
  ['Comment ça marche d’habitude (avec Lyana)',['Lyana demande sur Teams **« ta sélection pour l’infolettre de formations du mardi »**. On lui propose la liste, elle confirme.','C’est elle qui décide si une formation faible est **maintenue, remplacée ou annulée** (ex. 8 oct. : Bâtir des stratégies remplacée par Art de négocier Niv 1).','On monte l’envoi, on envoie le **[TEST]** à Lyana et Lita le mercredi ou jeudi, avec : « Si vous avez des ajustements, j’aimerais les avoir d’ici vendredi ».','Leurs retours habituels : **trop long**, mauvaise bannière, photo du formateur pas au bon format, lien ou UTM manquant.','**Sans Lyana** : on fait les mêmes étapes, et c’est **Lita** qui approuve. Toute question « est-ce qu’on la maintient? » va à Lita.']],
  ['Choisir les formations',['Ouvrir le [Tableau de bord A2026](tb) : garder les formations des **3 prochaines semaines**. Écarter **ANNULÉ** et **Reportée**.','**3 à 6 formations**, pas plus. Au-delà, personne ne lit le bas.','Choisir **la vedette** (bannière du haut) : la formation confirmée qui a **le plus besoin d’inscrits**, ou une date spéciale (nouveau formateur, formation qui revient rarement).','**5 inscrits ou moins** : la mettre seulement si Lita confirme qu’elle est maintenue.','Les cartes en dessous : **en ordre de date**. Une formation ajoutée en remplacement va **après toutes les autres** (consigne de Lyana).','Si plusieurs formations touchent le même public (ex. architectes, entrepreneurs RBQ), les regrouper : ça donne l’angle de l’objet.']],
  ['Ce qu’on met dans chaque carte',['**Titre complet** de la formation, en majuscules, exactement comme sur la fiche.','Ligne d’infos en Helvetica 12 noir : **date | heures | En ligne | Reconnue RBQ** (la reconnaissance seulement si la fiche la mentionne).','**Formateur** : nom + titres comme sur la [page des experts](experts) (ex. « arch., architecte associé Leclerc Architectes »).','**Une seule phrase de bénéfice** (25 à 35 mots) qui commence par un verbe : Découvrez, Apprenez, Bâtissez, Maîtrisez. Jamais la description complète de la fiche.','Photo du formateur au format carré de rangée (pas ronde), colonnes **image 1/3, texte 2/3** (sélectionner les deux colonnes › Condition d’affichage).','Bouton **JE M’INSCRIS!** avec le lien UTM (SOP-01).','En bas, toujours les 3 boutons **Formations en entreprise · Experts · Reconnaissance** (fichier « Visuels divers - Hebdo formations »).']],
  ['Écrire l’objet et l’aperçu',['**Objet** (60 caractères ou moins si possible) : choisir une des 3 formules qui ont marché (exemples ci-dessous).','Formule **Les sujets + la promesse** : « 🔒 Contrôle d’accès, communication, estimation, devis : des formations pour bien préparer vos projets »','Formule **Le moment + le nombre** : « Les dernières formations de 2026 : 6 formations en décembre »','Formule **L’urgence** (fin de session, places limitées) : « Dernière chance avant les fêtes : 4 formations en ligne »','**Aperçu** (texte sous l’objet) : complète l’objet, ne le répète pas. Ex. « Serge Lalancette vous outille le 3 novembre, et trois autres formations en ligne à ne pas manquer d’ici là. »','**Intro** (1 ou 2 phrases max) au-dessus des cartes : « Il reste 4 formations en ligne avant la pause des fêtes. C’est le moment de… »']],
  ['Le ton',['On dit **« vous »**. Phrases courtes, concrètes, sans superlatifs (« incroyable », « unique »).','On parle du **résultat pour le participant** (ce qu’il saura faire lundi matin), pas de Contech.','Un seul emoji au maximum, dans l’objet.','Faits seulement de la **fiche produit** et du **Tableau de bord** : date, heures, prix, reconnaissance. En cas de doute, on enlève.','Relire à voix haute : si une carte dépasse 4 lignes sur mobile, on coupe.']],
  ['Avant d’envoyer le test',['Chaque carte : titre, date, heures, formateur = identiques à la fiche contech.qc.ca.','La bannière vedette montre **la formation** (titre, date, heures, formateur), pas seulement la thématique, et son lien est le bon.','Tout le texte en noir, taille 12 à partir de la date.','Test à soi-même d’abord, puis à **Lita** (et Lyana si elle est là) avec la date limite de retour.','Le jour de l’envoi : vérifier qu’aucune formation n’a été annulée entre-temps.']]
 ],
 extra:'<b>Gabarit d’une carte (à copier) :</b><br>TITRE COMPLET DE LA FORMATION<br>[jour] [mois] | 8 h 30 à 16 h 30 | En ligne | Reconnue RBQ<br>[Prénom Nom], [titres comme sur la page des experts]<br>[Verbe] [ce que la personne saura faire], [comment : atelier, cas concrets, outils]. (25 à 35 mots)<br>JE M’INSCRIS!',
 pieges:'copier la description complète de la fiche ; mettre une formation non confirmée ; bannière de thématique au lieu de la formation ; objet qui répète l’aperçu ; oublier les 3 boutons du bas.'},

{id:'sop-02',n:'SOP-02',t:'Publications réseaux sociaux',theme:'Réseaux sociaux',v:['04','05'],
 fiche:['Garder une présence constante et pousser les formations','Une par jour en semaine ; Facebook la fin de semaine','Meta Business Suite, page LinkedIn','Aucune (Patrick vérifie LinkedIn)'],
 ouvrir:[['Tableau de bord A2026','tb'],['Plan marketing 2026','plan'],['Dossier 05_VISUELS','visuels'],['Plans de cours','plansCours'],['Planificateur Meta','planner'],['Page LinkedIn','li']],
 parts:[
  ['Préparer la publication',['Dans le [Tableau de bord A2026](tb), choisir une formation des 3 prochaines semaines avec **peu d’inscrits**.','Ouvrir son plan de cours ([plans de cours](plansCours)) et y prendre 3 objectifs. Ne rien inventer.','Prendre son visuel dans [05_VISUELS](visuels) › dossier du mois (sinon : SOP-10).','Écrire dans cet ordre : une question d’accroche · une phrase qui nomme le formateur · trois lignes « ✅ objectif » · « 📅 date · en ligne · durée · UEC » · « Inscrivez-vous dès maintenant 👉 » + lien.','Lien : fiche + ?utm_source=facebook&utm_medium=social&utm_campaign=formations_[mois]_[année]&utm_content=[nom-court] (linkedin pour LinkedIn).','Relire : aucune faute, bonne date, bon formateur.']],
  ['Programmer sur Facebook',['Ouvrir le [planificateur Meta](planner) › **Créer une publication**.','Coller le texte et ajouter le visuel.','Identifier le formateur et sa compagnie avec @.','Vérifier que **« Partager en story » est désactivé**.','Flèche à côté de Publier › **Programmer** › date à **12 h 00**.','Plus de 29 jours d’avance : brouillon + rappel Outlook.']],
  ['Programmer sur LinkedIn',['Ouvrir la [page LinkedIn](li) en vue admin › **Créer** › Commencer une publication.','Coller le texte (lien UTM « linkedin ») et ajouter le visuel.','Identifier le formateur et sa compagnie avec @.','**Icône horloge** › date à **8 h 30** › Suivant › Programmer.']],
  ['Noter',['Inscrire la publication dans le [Plan marketing 2026](plan) (SOP-03).']]
 ],
 pieges:'fait inventé ; même formation deux jours de suite ; publication Facebook le soir ; oublier un des deux réseaux.'},

{id:'sop-03',n:'SOP-03',t:'Plan marketing 2026 et liens UTM',theme:'Suivi',v:['06'],
 fiche:['Garder une trace de chaque publication, pub et lien','À chaque publication ou pub','Excel (SharePoint), Google Sheet UTM','Aucune'],
 ouvrir:[['Plan marketing 2026','plan'],['Nomenclature UTM','utm']],
 parts:[
  ['Inscrire une publication',['Ouvrir le [Plan marketing 2026](plan) : on écrit directement, ça s’enregistre seul.','Onglet **Publications RS**.','Trouver la date, clic droit sur le numéro de ligne en dessous › **Insérer**.','Remplir : date, sujet, texte Facebook, texte LinkedIn, lien du visuel (SharePoint : clic droit › Copier le lien).','Pub ou créatif : onglet **Liens créatifs**, même méthode.']],
  ['Construire un lien UTM',['Copier l’adresse de la page.','Ajouter ?utm_source=…&utm_medium=…&utm_campaign=…&utm_content=… selon le tableau ci-dessous. utm_content = nom court, sans espace ni accent.','Coller le lien dans le navigateur : il doit ouvrir la bonne page.','L’inscrire dans la [nomenclature UTM](utm).']]
 ],
 table:[['Canal','utm_source','utm_medium','utm_campaign'],['Infolettre','newsletter','email','hebdo_JJ_MM_AA'],['Facebook','facebook','social','formations_[mois]_[année]'],['LinkedIn','linkedin','social','formations_[mois]_[année]'],['Pub Meta','facebook','paid_social','formations_[mois]_[année]'],['Pub LinkedIn','linkedin','paid_social','expo_[ville]_[année] ou formations_…']]},

{id:'sop-04',n:'SOP-04',t:'Publicités Meta (Facebook et Instagram)',theme:'Pubs',v:['08','09','10','11'],
 fiche:['Générer des achats de formations à un coût raisonnable','Une campagne active en tout temps ; coup d’œil chaque jour','Meta Ads Manager','Lita (budget)'],
 ouvrir:[['Ads Manager','ads'],['Audiences Meta','aud'],['Dossier 05_VISUELS','visuels'],['Tableau de bord A2026','tb']],
 table:[['Période','Meta','LinkedIn','Google (interne)'],['Décembre 2026','1 000 $ max.','—','—'],['Janvier et février 2027','1 000 $ / mois','300 $ / mois','1 000 $ / mois']],
 parts:[
  ['Vérification du matin (5 minutes)',['Ouvrir [Ads Manager](ads), période **Hier**.','Colonne **Diffusion** : tout doit être « Active ». Une pub refusée : cliquer et lire la raison.','**Montant dépensé** et **Achats** : 7 jours de dépense sans achat = mettre la pub en pause.','Colonne **Fin** : une campagne finit dans 7 jours ou moins ? Préparer la suivante.']],
  ['Nouvelle campagne (dupliquer)',['Cocher la dernière campagne de formations qui a bien marché › **Dupliquer** › Campagne d’origine.','Renommer « Formations [MOIS][AA] - [angle] (achat) ». Objectif **Ventes**, optimisé sur l’**achat**.','Ensemble de pubs : **budget quotidien** et **dates**. Budget × jours ≤ total approuvé.','Prospection : Québec, intérêts construction, architecture, génie, gestion immobilière. Reciblage : « ATC - 30j » inclus, « Purchase - 30j » exclu.','Visuel **carré 1080 × 1080** pour chaque pub.','Titre « [Formation] · [date] », bouton **S’inscrire**, lien avec utm_medium=paid_social.']],
  ['Fermer toutes les options automatiques (chaque pub)',['**Multi-advertiser ads** : décocher.','**Personalized destinations** › Product browsing : Off.','**Website summaries** : décocher « Selling points ».','**Format display options** › Carousel : décocher « Show products ».','**Interactive experiences** : tout décocher.','**Enhancements** : tout à Off, « Prompts and responses » à Off.']],
  ['Publier',['**Preview to publish** › relire lien, dates, budget, options.','**Publish**.','Le lendemain : Diffusion « Active » et dépense commencée.','Inscrire la campagne dans le [Plan marketing 2026](plan), onglet Liens créatifs.']],
  ['Formation annulée',['Dans [Ads Manager](ads), chercher un mot du titre de la formation.','Mettre en pause tout ce qui apparaît (campagne, ensemble, pub).','Le jour même, passer la fiche Shopify en brouillon (SOP-07).']]
 ],
 pieges:'la fenêtre Meta qui propose d’augmenter le budget : fermer sans appliquer. Jamais plus de +20 % de budget d’un coup. Jamais au-dessus du budget approuvé.'},

{id:'sop-05',n:'SOP-05',t:'Publicités LinkedIn',theme:'Pubs',v:['12'],
 fiche:['Recibler les visiteurs du site et booster les publications','Selon les campagnes','LinkedIn Campaign Manager','Lita'],
 ouvrir:[['Campaign Manager','cm']],
 parts:[['Étapes',['**Règle de la direction** : reciblage seulement (visiteurs du site, 90 jours) et boost des publications. Jamais d’audience froide.','Ouvrir [Campaign Manager](cm) (compte 557099721) › groupe de campagnes › **Créer** › Campagne.','Audience : reciblage des visiteurs du site (90 jours).','Budget à vie : il ne peut pas descendre sous « dépensé + 10 $ par jour restant ». Pour arrêter : pause.','Lien : ?utm_source=linkedin&utm_medium=paid_social&utm_campaign=…&utm_content=…','Changer un visuel : créer une nouvelle pub (Add media › Upload › Select), puis mettre l’ancienne en pause.']]]},

{id:'sop-06',n:'SOP-06',t:'Google Ads (agence Hamak)',theme:'Pubs',v:[],
 fiche:['Recherche et Display','Suivi mensuel','Google Ads','Lita'],
 parts:[['Étapes',['Ouvrir [Google Ads](gads) avec le compte Google « marketing » de Contech.','Campagnes de Hamak : **ne rien modifier**.','Campagnes internes : préfixe « OUCH » et étiquette « Interne ».','Ce qu’on envoie à Hamak est validé par Lita, puis envoyé en pièce jointe ou WeTransfer (jamais un lien SharePoint interne).']]]},

{id:'sop-07',n:'SOP-07',t:'Fiches de formations dans Shopify',theme:'Shopify',v:['13','14'],
 fiche:['Une fiche à jour pour chaque séance','À chaque nouvelle date ou annulation','Shopify (groupe-contech)','Lyana Wu'],
 ouvrir:[['Shopify – produits','shop'],['Tableau de bord A2026','tb'],['Plans de cours','plansCours']],
 parts:[
  ['Nouvelle séance',['Ouvrir [Shopify – produits](shop) et une fiche de la même formation.','**Plus d’actions** › **Dupliquer**.','Titre « AAAA-MM-JJ***Titre » (ex. 2027-01-15***Murs-rideaux).','Changer date, prix, formateur, image et description (plan de cours).','Garder les pastilles de niveau (Fondamentaux, Expertise, Excellence).','**Inventaire = nombre de places.**','Statut **Brouillon** jusqu’à l’OK de Lyana, puis **Actif**.']],
  ['Formation annulée',['Ouvrir la fiche dans [Shopify](shop).','Statut › **Brouillon** › Enregistrer.','Mettre ses pubs en pause (SOP-04).']]
 ],
 extra:'<b>À savoir :</b> la colonne « Inventory » = places restantes. On la vérifie avant d’écrire « Dernières places ». Tout changement au thème se fait sur une copie, jamais sur le thème publié.'},

{id:'sop-08',n:'SOP-08',t:'Courriels des Expos',theme:'Expos',v:[],
 fiche:['Faire inscrire les visiteurs, puis les faire venir','Selon le calendrier des envois (juin à novembre)','Dialog Insight','Lita'],
 ouvrir:[['Infolettres Expos','infoExpos'],['Visuels Expos','visuelsExpos'],['Dialog Insight','di']],
 parts:[['Étapes',['Ouvrir « Planification Infolettres Expos » dans le [dossier des infolettres Expos](infoExpos) : il dit quel envoi part quel jour.','Dans [Dialog Insight](di), dupliquer l’envoi Expo précédent (une seule fois).','Garder la structure : bannières des conférences cliquables, bouton orange « Je m’inscris gratuitement », bloc « Un collègue devrait être là? ».','Chaque bouton mène au formulaire de la bonne ville ([Montréal](insMtl) ou [Québec](insQc)), avec UTM.','Visuels de conférences : demande à Alexane (SOP-16), avec les photos des conférenciers et les logos officiels.','Test à soi-même › OK de Lita › programmation à 8 h 30.']]],
 extra:'<b>En saison :</b> chaque semaine, inscriptions par ville comparées à l’an dernier à la même date (visiteurs seulement), envoyées à Patrick avec Lita et Lyana en copie.'},

{id:'sop-09',n:'SOP-09',t:'Eventmaker (Expos)',theme:'Expos',v:[],
 ouvrir:[['Eventmaker','em']],
 parts:[['Étapes',['Questions des exposants : boîte expos.contech@groupecontex.ca.','Tests de courriels : seulement à soi-même. Jamais de fiche participant pour un test.','Un exposant demande ses leads : [Eventmaker](em) › **Leads** › fiche de l’exposant › **Télécharger la liste des contacts**.','Le lien arrive dans votre boîte (valide 7 jours) : le transférer à la personne qui l’a demandé.','Ne pas transférer le courriel « Vos leads » : son bouton envoie toujours au contact principal.']]],
 extra:'En 2027, Eventmaker est remplacé par Swapcard : ces étapes seront adaptées.'},

{id:'sop-10',n:'SOP-10',t:'Visuels et gabarits',theme:'Visuels',v:['07'],
 ouvrir:[['Gabarits','gabarits'],['05_VISUELS','visuels'],['Photos des formateurs','photos'],['Logos PNG','logos'],['Polices','polices'],['Charte graphique','charte']],
 parts:[['Étapes',['Partir d’un visuel déjà publié du même type ([05_VISUELS](visuels) › dossier du mois).','Polices : PP Neue Machina Inktrap (titres) et Helvetica (texte), dans le [dossier des polices](polices). Aucune autre.','Couleurs : jaune #E8990F, noir #000000, crème #F7F3ED ; secondaires #86B8CE, #86A397, #5B618A, #EF798A, #B9314F.','Logo : seulement les PNG officiels du [dossier des logos](logos).','Style Formations : fond crème quadrillé, **titre complet** en vedette (mot clé en jaune), illustration du sujet, date, heures, UEC, photo du formateur.','Formats : publication 1080 × 1350 · pub Meta 1080 × 1080 · story/reel 1080 × 1920 · LinkedIn 1200 × 628.','Nommer « [date] - [formation] - [format] » et déposer dans [05_VISUELS](visuels) › dossier du mois.','Noter le lien dans le [Plan marketing 2026](plan).']]],
 pieges:'mauvaise police, texte qui touche un bord, fait qui ne vient pas du plan de cours, photo pas à jour, nom de compagnie écrit en texte alors qu’un logo existe.'},

{id:'sop-11',n:'SOP-11',t:'Rencontre Hebdo Formations (lundi)',theme:'Suivi',v:[],
 fiche:['Rendre compte du marketing des formations','Chaque lundi 10 h 30 (Teams)','Ads Manager, Dialog Insight, Shopify','—'],
 parts:[['Étapes',['Participants : Lyana Wu, Ping Sun, Sunny Melissa Gabriel (Lita et Patrick au besoin).','Avant 10 h, préparer les chiffres (SOP-13).','Présenter les chiffres, puis les actions de la semaine.','Chaque chiffre vient d’une source qu’on peut montrer. S’il peut être faux, le dire.','Après : chaque demande devient une tâche [Asana](asana), fermée avec un commentaire une fois faite.']]]},

{id:'sop-12',n:'SOP-12',t:'Demandes techniques (pixels, site, formulaires)',theme:'Technique',v:['17'],
 ouvrir:[['Basecamp','basecamp']],
 parts:[['Étapes',['[Basecamp](basecamp) › compte « Événements Les Affaires ».','Projet **Support et Amélioration continue** › tableau **Demandes / Requests**.','**Add a card** dans la colonne Triage.','Écrire : la page (lien), le problème, le résultat attendu ; joindre une capture.','Assigner à Jean-Sébastien Marceau et Axel › enregistrer.','Pas le projet Eventmaker pour ces demandes.']]]},

{id:'sop-13',n:'SOP-13',t:'Chiffres de la semaine',theme:'Suivi',v:['03','15','16'],
 fiche:['Chiffres à jour pour la rencontre et la direction','Chaque lundi avant 10 h','Ads Manager, Dialog Insight, Shopify','Lita'],
 table:[['Chiffre','Où','Comment'],['Ventes et places restantes','[Shopify](shop)','Commandes de la semaine ; Inventory = places'],['Pubs : dépense, achats','[Ads Manager](ads)','« 7 derniers jours », Montant dépensé et Achats'],['Infolettre : ouvertures, clics','[Dialog Insight](di)','Dernier envoi › Statistiques'],['Expos : inscrits par ville','[Eventmaker](em)','Visiteurs seulement, vs l’an dernier même date'],['Actions de la semaine','[Plan marketing](plan), [Asana](asana)','Fait et prévu']],
 parts:[['Étapes',['Relever chaque chiffre à sa source (tableau).','Vérifier deux fois. Un chiffre incertain : l’écrire clairement.','Mettre à jour le [Suivi hebdo Marketing](suivi).','Formations et Expos toujours séparés : ne jamais additionner leurs chiffres.']]]},

{id:'sop-14',n:'SOP-14',t:'Gérer ses tâches dans Asana',theme:'Suivi',v:['18'],
 ouvrir:[['Asana','asana']],
 parts:[['Étapes',['Chaque demande reçue (rencontre, Teams) devient une tâche dans [Asana](asana).','Le matin : **My tasks**. Les tâches en rouge sont en retard : les régler en premier.','Travail d’équipe : ouvrir le projet › vue **Liste** (qui fait quoi) ou **Calendar** (la semaine).','Nouvelle tâche : **Create** › Task › titre qui commence par un verbe, responsable, projet, **date d’échéance**.','Mentionner quelqu’un avec @ seulement si on a besoin de cette personne.','Une fois fait et vérifié : un commentaire court (ce qui a été fait + lien du fichier), puis **Mark complete**.']]],
 pieges:'taguer des gens pour rien ; fermer une tâche sans commentaire.'},
{id:'sop-15',n:'SOP-15',t:'Installer un tag sur le site (ex. LinkedIn Insight Tag)',theme:'Technique',v:['19'],
 ouvrir:[['Customer events Shopify','pix'],['LinkedIn Signals manager','sig'],['Audiences LinkedIn','audLi']],
 parts:[['Avant de commencer',['Un tag ramasse des données sur le site : **aviser Guillaume Marcoux** (données et plateformes) de ce qu’on ajoute et pourquoi.','Si on a les accès et que ça allège le travail de l’équipe, on peut le faire soi-même plutôt que d’attendre l’équipe de dev.']],
  ['Étapes',['[LinkedIn Campaign Manager](sig) › Measure › Signals manager › **Insight Tag** : noter le numéro du tag (Contech : **10080412**).','[Shopify › Settings › Customer events](pix) › **Add custom pixel** › nom clair (ex. « LinkedIn Insight Tag ») › Add pixel.','Permission : **Required**, cocher **Marketing** seulement (consentement, Loi 25).','Coller le code adapté pour Shopify (chargé à chaque page vue) › **Save** › **Connect** › confirmer.','Vérifier : le pixel apparaît « Web » actif dans la liste Customer events.','[Audiences LinkedIn](audLi) › Create audience › Retargeting › **Website** › URL qui commence par https://contech.qc.ca › 90 jours. Prêt en ±48 h.']]],
 pieges:'ajouter un tag sans aviser Guillaume ; cocher Analytics ou « Not required » (pas de consentement) ; installer le même tag deux fois.'},
{id:'sop-16',n:'SOP-16',t:'Faire une demande au graphiste',theme:'Visuels',v:[],
 fiche:['Obtenir un visuel juste du premier coup','Pour un visuel principal, une campagne ou une conférence Expo','Courriel ou Teams, Asana','Lita'],
 ouvrir:[['Kit de marque','kit'],['Photos des formateurs','photos'],['Logos PNG','logos'],['05_VISUELS','visuels'],['04 - VISUELS (Expos)','visuelsExpos']],
 parts:[
  ['Qui fait quoi',['**Alexane Ngo Hagbe**, graphiste : visuels principaux, campagnes (ex. Vendredi fou), visuels de conférences des Expos, kit de marque.','Publications et infolettres courantes : on les monte soi-même à partir des gabarits (SOP-10).','Faire appel à un graphiste externe : seulement avec l’accord de Lita.']],
  ['Écrire le brief (un seul message, une seule demande)',['Le but : ce que le visuel doit faire (ex. « faire inscrire des ingénieurs avant le 31 mars »).','Le texte **final et validé**, mot pour mot (titre complet, date, heures, UEC, salle, noms).','Les formats exacts (ex. 1080 × 1350, 1080 × 1920, 1500 × 675).','Les éléments : photos des personnes, logos officiels en PNG, lien vers le [kit de marque](kit) et un visuel de référence.','La date de remise souhaitée, en laissant au moins 2 jours ouvrables.']],
  ['Joindre les fichiers',['Mettre les liens SharePoint des fichiers dans le message.','Trouver soi-même les fichiers ([photos](photos), [logos](logos)) pour qu’elle n’ait rien à chercher.']],
  ['Recevoir et ranger',['Vérifier : orthographe, dates, noms, logos, formats, zones sûres en 9:16.','Les corrections : une seule liste claire, dans un seul message.','Ranger la **dernière version seulement** : Formations dans [05_VISUELS](visuels) › mois ; Expos dans [04 - VISUELS](visuelsExpos) › sous-dossier du sujet.','Créer ou fermer la tâche [Asana](asana) avec le lien du fichier.']]
 ],
 pieges:'texte pas encore validé (il faudra tout refaire) ; plusieurs demandes dans des messages séparés ; fichiers à aller chercher soi-même ; délai d’une journée.'},

{id:'sop-17',n:'SOP-17',t:'Répondre à une demande (collègue ou client)',theme:'Suivi',v:[],
 fiche:['Que chaque demande ait une réponse claire, une seule fois','Dès qu’une demande arrive (Teams, courriel, rencontre)','Outlook, Teams, Asana','Selon le sujet (voir Qui contacter)'],
 ouvrir:[['Asana','asana']],
 parts:[['Étapes',['Vérifier d’abord si quelqu’un a déjà répondu (fil Teams, courriel, Asana) : ne jamais répondre en double.','Si la réponse demande du travail : créer la tâche [Asana](asana) (SOP-14) et donner un délai à la personne.','En copie seulement pour information (Cc) : rien à répondre, sauf si une question vous est posée.','Une question de client relayée par un collègue : lui remettre la **réponse prête à envoyer** (« voici la réponse pour le client »).','Trouver soi-même les fichiers et les liens à joindre, et vérifier que chaque lien s’ouvre avec un compte Groupe Contex.','Ton cordial et professionnel, phrases courtes, une demande par message.','Après 17 h ou la fin de semaine : programmer l’envoi pour 8 h 30 un jour de semaine.']]],
 pieges:'répondre deux fois ; répondre à un courriel où l’on est seulement en copie ; lien qui ne s’ouvre pas ; message envoyé le soir.'},

{id:'sop-18',n:'SOP-18',t:'Faire valider un livrable',theme:'Suivi',v:[],
 fiche:['Que rien ne sorte du marketing sans validation','Avant toute diffusion hors du marketing (direction, partenaires, public)','Courriel, Teams','Lita, puis Patrick'],
 parts:[['Étapes',['Le [Circuit de validation des envois](spPlan) dit qui valide quoi et quand envoyer le test.','Ordre : **Lita d’abord**, puis Patrick. Rien ne part ailleurs avant le OK de Lita.','Envoyer un livrable **fini et vérifié** (zéro coquille, liens testés), pas un brouillon.','Le message dit : ce que c’est, pourquoi, ce qu’on attend (approuver, choisir une option, commenter) et la date limite.','Prévoir les questions qu’on va vous poser et y répondre d’avance (source des chiffres, coût, ce qui change par rapport à avant).','Pour la direction : ajouter quelques lignes prêtes à copier pour qu’ils puissent relayer l’information.','Les commentaires reçus : les appliquer dans le **même** fichier (modifier sur place, jamais un nouveau fichier ni un nouvel envoi).','Noter la décision dans la tâche [Asana](asana).']]],
 pieges:'envoyer à Patrick avant Lita ; envoyer une deuxième version dans un nouveau fichier ; chiffre sans source.'},

{id:'sop-19',n:'SOP-19',t:'Ranger et partager un fichier',theme:'Suivi',v:[],
 fiche:['Que tout le monde retrouve le bon fichier, à jour','Chaque fois qu’un fichier est créé ou reçu','SharePoint','—'],
 ouvrir:[['05_VISUELS','visuels'],['Dossier des procédures','sop'],['Plan marketing 2026','plan']],
 parts:[['Étapes',['Trouver le bon dossier avec la carte de la SOP-25.','Nommer « [date] - [sujet] - [format] ». Garder la dernière version seulement dans le dossier de travail.','Un fichier partagé se **modifie sur place**. Ne jamais faire « Remplacer » ni renvoyer une copie.','Partager avec le lien « Personnes de Groupe Contex », puis l’ouvrir pour vérifier qu’il mène au bon endroit.','Partenaires externes : pièce jointe ou WeTransfer, jamais un lien interne.','Ajouter le lien dans le [Plan marketing 2026](plan) quand c’est un créatif ou une publication.']]],
 pieges:'deux versions du même fichier ; lien « personnes spécifiques » que personne ne peut ouvrir ; « Remplacer » sur un document partagé ; enregistrements de rencontres déposés sur SharePoint.'},

{id:'sop-20',n:'SOP-20',t:'Attestations de présence aux conférences (Expos)',theme:'Expos',v:[],
 fiche:['Remettre à chaque participant l’attestation de ses conférences','Après chaque Expo','Eventmaker, Excel des présences','Lyana'],
 ouvrir:[['Dossier ATTESTATIONS 2026','attest'],['Eventmaker','em']],
 parts:[['Étapes',['Exporter les présences par conférence depuis [Eventmaker](em) (lectures de badges à l’entrée des salles).','Monter le fichier « Présences conférences » dans le [dossier ATTESTATIONS](attest) : onglets Mode d’emploi, Résumé, À vérifier, Toutes les présences.','Signaler les cas à vérifier (scan hors de l’horaire, mauvaise salle) dans l’onglet **À vérifier**.','Lyana décide de chaque cas (ex. transférer vers la bonne conférence). Ses décisions sont notées dans les colonnes Attestation, Vérifié par et Commentaire.','L’équipe Formations (Ping, Sunny) fait les transferts dans Eventmaker.','Générer les attestations, puis envoyer un **test** à Ping et Sunny avant l’envoi.','Après leur OK : envoi final aux participants, puis noter la date dans la tâche [Asana](asana).']]],
 pieges:'envoyer avant que les transferts soient faits ; attestation pour une conférence où la personne n’était pas ; oublier les personnes inscrites à deux conférences en même temps.'},

{id:'sop-21',n:'SOP-21',t:'Capsules vidéo et reels',theme:'Visuels',v:[],
 fiche:['Montrer les formateurs et les Expos en vidéo','Une capsule ou un reel par formation à pousser','Montage vidéo, Meta, LinkedIn','Lita pour une nouvelle série'],
 ouvrir:[['Kit de marque','kit'],['Photos et vidéos Expos','photosExpos'],['05_VISUELS','visuels']],
 parts:[
  ['Reel de formation (environ 10 s)',['Format 9:16, 1080 × 1920, zones sûres : rien d’important dans les 250 px du haut ni les 340 px du bas.','Style du [kit de marque](kit) : quadrillé crème, titre complet en Neue Machina, mot-clé orange, illustration du sujet, date, heures, UEC, photo du formateur.','Faits seulement de la fiche produit et du plan de cours.']],
  ['Capsule avec un formateur ou un visiteur',['Tourner à l’Expo, en Zoom, ou avec des questions envoyées que la personne filme elle-même.','Afficher la question à l’écran avant chaque réponse ; sous-titres à côté de la personne, jamais sur le visage.','Images de l’Expo concernée seulement ([photos et vidéos](photosExpos)), jamais d’une autre année.','Finir par un appel à l’action (s’inscrire, prochaine Expo).']],
  ['Publier',['Exporter en SDR (pas en HDR) pour que l’orange reste exact.','Montrer la vidéo avant de la programmer.','Texte du post : remercier et nommer les personnes, taguer la personne et sa compagnie, lien UTM (SOP-03).','Ranger la vidéo dans [05_VISUELS](visuels) et la noter dans le Plan marketing 2026.']]
 ],
 pieges:'texte dans les zones cachées par l’application ; même musique d’une vidéo à l’autre ; photo d’une autre année ; personne pas taguée.'},

{id:'sop-22',n:'SOP-22',t:'Bilan ou rapport à la direction',theme:'Suivi',v:[],
 fiche:['Présenter les résultats et les recommandations','Après une Expo, une campagne ou en fin d’année','Word ou page de rapport, tableaux de bord','Lita, puis Patrick'],
 parts:[['Étapes',['Structure demandée par Lita : comparaison avec l’an dernier → actions de l’année → ce qui a bien fonctionné → ce qui a moins bien fonctionné → recommandations → planification de l’année suivante.','En haut de la première page : le résultat, la cause, l’argent et la décision demandée.','Chaque chiffre a sa source et se compare à la même base que l’an dernier. Un chiffre incertain est marqué « à vérifier ».','Séparer ce qui dépend de nous et ce qui dépend du marché.','Recommandations en options : coût, effort et comment on mesure le succès.','Formations et Expos dans des sections séparées.','Validation : SOP-18.']]],
 pieges:'chiffres pas comparables d’une année à l’autre ; mélanger Formations et Expos ; recommandations sans coût.'},

{id:'sop-23',n:'SOP-23',t:'Accès aux plateformes (arrivée ou départ)',theme:'Technique',v:[],
 fiche:['Qu’une personne puisse travailler dès son arrivée, et que rien ne reste ouvert après un départ','À l’arrivée ou au départ d’une personne au marketing','Toutes les plateformes','Lita'],
 parts:[['Étapes',['Liste des accès du poste : SharePoint, Teams, Asana, Dialog Insight, Meta Business Suite et Ads Manager, page et Campaign Manager LinkedIn, Shopify, Eventmaker, Google Ads (compte marketing), Basecamp.','Demander les accès à Lita ; pour Shopify et les données, à Guillaume Marcoux.','À l’arrivée : lire les SOP 01 à 04, puis les tâches récurrentes de cette page.','Au départ : remettre la liste des tâches en cours (Asana à jour), les fichiers rangés (SOP-19) et les campagnes actives avec leurs dates de fin.','Faire retirer les accès personnels ; les comptes partagés de l’équipe restent.']]],
 pieges:'campagne qui continue sans responsable ; fichiers restés dans un OneDrive personnel.'},

{id:'sop-24',n:'SOP-24',t:'Demander un budget de publicité',theme:'Pubs',v:[],
 fiche:['Avoir un budget approuvé avant de dépenser','Avant chaque nouvelle campagne ou période','Teams ou courriel','Lita'],
 ouvrir:[['Ads Manager','ads']],
 parts:[['Étapes',['Préparer : la période, les plateformes (Meta, LinkedIn, Google), le montant par mois et ce qu’on veut obtenir (inscriptions).','Donner le résultat de la période précédente (dépensé, inscriptions, coût par inscription) avec la source.','Envoyer à Lita et attendre son OK écrit.','Noter le montant approuvé : on ne le dépasse jamais.','Préparer la campagne suivante 7 jours avant la fin de la courante, pour qu’il y ait toujours une campagne active.']]],
 pieges:'dépenser avant l’approbation ; laisser une période sans campagne ; dépasser le montant approuvé.'}
,
{id:'sop-25',n:'SOP-25',t:'Où ranger quoi dans SharePoint',theme:'Suivi',v:[],
 fiche:['Retrouver n’importe quel fichier en moins d’une minute','Chaque fois qu’on cherche, crée ou reçoit un fichier','SharePoint (Groupe Contex › Documents › Contech Bâtiment)','—'],
 ouvrir:[['Marketing 2026','spMkt'],['Formations','spForm'],['Expos 2026','spExpo'],['Branding','spBrand']],
 parts:[
  ['Marketing › 2026 (le travail de l’année)',['**00_PROCÉDURES (SOP)** : le guide Word et les vidéos.','**01_PLAN MARKETING** : Plan marketing 2026, Calendrier éditorial, Circuit de validation des envois, Suivi hebdo Marketing, rencontres hebdo, études de marché.','**02_LANCEMENT PROGRAMMATION**, **03_FORMATIONS QUÉBEC**, **04_PARTENARIATS**, **06_VENDREDI FOU** : un dossier par projet.','**05_VISUELS** : un dossier par mois, plus GABARITS, KIT FORMATIONS et SIGNATURES.','**_DÉPÔT À TRIER** : dépôt temporaire seulement, à vider chaque semaine.','L’année suivante : même structure dans [Marketing › 2027](spMkt27).']],
  ['Marketing (ce qui sert toutes les années)',['**Branding** : 00 - Logo (PNG officiels), 1- Nouvelle image de marque (charte, polices), Kit de marque - éléments à télécharger.','**Banque images** : 01 - Bâtiment, 02 - Expo, 03 - Formations.','**Site Contech.ca** › REFONTE 2025-2026 › **Photos formateurs**.','**Photos équipe**, **Banque musique**, **Contrats partenariats**.']],
  ['Formations',['**Tableau de bord A2026 / P2027** : statut, dates et inscrits de chaque formation.','**01-Gabarit et processus** : le [Workflow Formations](spWork) (qui fait quoi avant, pendant et après une formation).','**02-Formations en entreprise**, **03-Présentiel**, **04-SAC** (service à la clientèle).','**05-Marketing** : archives des années passées (visuels, infolettres, logos partenaires).']],
  ['Expos contech › 2026',['**COMMUNICATION - MARKETING** : 01 Plan média · 02 Concept · 03 Kit com · 04 Visuels · 05 Sources · 06 Infolettres · 09 Commanditaires jour J.','**LOGISTIQUE** : un dossier par ville (QC, MTL) et EXPOS - GLOBAL ; fichier logistique des exposants.','**CONTENU ET PARTENARIATS** : conventions d’échange, logos et photos des conférenciers, programmation.','**ATTESTATIONS 2026**, **EVENTMAKER**, **KITS MÉDIA**, **PHOTOS VIDÉOS** (par ville), **CONTRATS DE VENTE**.']],
  ['Règles',['Un fichier = un seul endroit. On partage le lien, on ne fait pas de copie (pas de « (1) » ni de « – Copie »).','Nom : « [date] - [sujet] - [format] ».','Dernière version seulement dans le dossier de travail ; les anciennes vont dans un sous-dossier _Archives.','Un fichier partagé se modifie sur place (SOP-19).','Les enregistrements et transcriptions de rencontres ne vont jamais sur SharePoint.']]
 ],
 pieges:'laisser des fichiers dans _DÉPÔT À TRIER ; créer une copie au lieu de partager le lien ; ranger dans le OneDrive personnel ; mélanger Formations et Expos.'},

{id:'sop-26',n:'SOP-26',t:'Les logiciels de l’équipe',theme:'Suivi',v:[],
 fiche:['Savoir quel outil sert à quoi, qui s’en occupe et où est la procédure','À l’arrivée et chaque fois qu’on hésite sur l’outil','—','Accès : Lita (Shopify et données : Guillaume Marcoux)'],
 parts:[
  ['Travailler ensemble',['**Teams et Outlook** : messages, courriels, calendrier des formations.','**Asana** : toutes les demandes et tâches (SOP-14).','**SharePoint** : tous les fichiers (SOP-25).','**[Système d’opération marketing](hub)** : chiffres, plans, kit de marque et ces procédures.']],
  ['Formations',['**Shopify** : la boutique et les fiches de formations (SOP-07).','**Dialog Insight** : infolettres et base des inscrits (SOP-01).','**Illuxi** : plateforme des formations en ligne (rappels, matériel, sondages, attestations), gérée par l’équipe Formations.','**Zoom** et **Sli.do** : formations en direct, répétitions techniques, quiz.','**Google Forms** : sondages aux participants.']],
  ['Expos',['**Eventmaker** : inscriptions, badges, check-in, leads, attestations (SOP-09, SOP-20). Remplacé par **Swapcard** pour 2027.','**Dialog Insight** : infolettres Expos (SOP-08).']],
  ['Publicité et réseaux sociaux',['**Meta Business Suite et Ads Manager** : publications et pubs Facebook et Instagram (SOP-02, SOP-04).','**LinkedIn** (page et Campaign Manager) : publications et pubs (SOP-02, SOP-05).','**Google Ads** : campagnes de l’agence Hamak, à ne pas toucher (SOP-06).','**Google Sheets « UTM »** et **Bitly** : liens suivis (SOP-03).','**GA4 et Google Tag Manager** : mesure du site, avec Guillaume Marcoux (SOP-15).']],
  ['Autres',['**Basecamp** : demandes à l’équipe web externe (SOP-12).','**Zeendoc** : factures des formateurs (Lyana, approbation de Patrick).','**Canva** : gabarits déjà existants de l’équipe seulement ; les nouveaux visuels suivent le kit de marque (SOP-10, SOP-16).','**Ubity** (téléphonie) et **VPN FortiClient** : configurés par les TI.']]
 ],
 pieges:'utiliser un outil personnel pour un fichier de l’équipe ; partager un accès ou un mot de passe ; modifier les campagnes de Hamak.'},
{id:'sop-27',n:'SOP-27',t:'Le Context Hub (système d’opération marketing)',theme:'Suivi',v:['s01','s02','s03','s04','s05','s06','s07','s08','s09','s10'],
 fiche:['Voir tous les chiffres marketing au même endroit et décider vite','Chaque matin, et avant chaque rencontre','[Système d’opération marketing](hub)','Personne : lecture seule, toujours à jour'],
 ouvrir:[['Système d’opération marketing','hub']],
 parts:[
  ['Lire le tableau',['Ouvrir le [Système d’opération marketing](hub). En haut : **les formations en vente**, classées de la plus vendue à la moins vendue.','Juste en dessous : **les chiffres en ce moment**, comparés à 2025 à pareille date. Vert = en avance, rouge = en retard.','Chaque section a un bouton **▶ Voir l’explication** qui joue seulement son passage de la vidéo.','Chaque titre a un **?** qui explique le chiffre et donne le lien vers sa source.']],
  ['Vérifier un chiffre',['Sous chaque titre : la **source** et l’heure du relevé.','**Auto** = mis à jour tout seul (Shopify aux 15 min, Dialog Insight aux 30 min).','**Manuel** = relevé à la main (pubs, réseaux sociaux, formations) : la date est écrite à côté.','Pour vérifier, cliquer sur le lien de la source et comparer avec la même période (vidéo SOM 9).']],
  ['Garder le tableau à jour',['Les chiffres **manuels** se relèvent chaque lundi avant la rencontre (vidéo SOM 10).','Si un chiffre automatique ne bouge plus depuis une journée, aviser Ouchylon : c’est souvent une clé d’accès expirée.','Ne jamais copier un chiffre du tableau dans un rapport sans regarder la date du relevé.']]
 ],
 pieges:'présenter un chiffre manuel sans sa date ; comparer deux périodes différentes ; confondre Formations et Expos.'}
];

var CAL=[['Chaque jour (lun.-ven.)','Coup d’œil à [Ads Manager](ads) : dépense et résultats','sop-04'],['Chaque jour (lun.-ven.)','Une publication LinkedIn (8 h 30) et Facebook (12 h), programmées d’avance','sop-02'],['Fin de semaine','Facebook seulement, programmé d’avance','sop-02'],['Lundi avant 10 h','Chiffres à jour pour la rencontre','sop-13'],['Lundi 10 h 30','Rencontre Hebdo Formations (Teams)','sop-11'],['Lundi ou mardi','Monter, tester et programmer l’Hebdo Formations — sans exception','sop-01'],['Formation annulée','Pubs en pause + fiche Shopify en brouillon','sop-04'],['Le 20 du mois','Programmer les publications du mois suivant','sop-02'],['7 jours avant la fin d’une campagne','Préparer la suivante','sop-04'],['Juin à novembre','Expos : courriels, pubs, exposants, jour J','sop-08'],['Après chaque Expo','Attestations des conférences','sop-20'],['Après une Expo ou en fin d’année','Bilan à la direction','sop-22'],['Avant chaque période de pubs','Budget approuvé par Lita','sop-24']];

var VIGIL=['**Tests** : seulement à soi-même.','**Doublons** : ne jamais dupliquer, envoyer ou programmer deux fois.','**Horaires** : rien aux collègues le soir ni la fin de semaine ; programmer à 8 h 30 un jour de semaine.','**Budget** : jamais au-dessus du montant approuvé.','**Hamak** : ne rien toucher dans leurs campagnes Google Ads.','**Partenaires externes** : pièce jointe ou WeTransfer, jamais un lien SharePoint interne.','**Exactitude** : aucune reconnaissance (RBQ, CMMTQ, CMEQ, OAQ, OIQ) qui n’est pas sur la fiche ou le plan de cours.'];

var CONTACTS=[['Lita Joab-Carlyle','Cheffe marketing','Budgets, priorités, validation, accès'],['Patrick Rouillard','Directeur général','Rapports Expos, posts LinkedIn'],['Lyana Wu','Cheffe de projet','Formations confirmées, Shopify, infolettres'],['Ping Sun, Sunny Melissa Gabriel','Équipe Formations','Rencontre du lundi'],['Kareen Hall','Ventes Expos','Exposants'],['Alexane Ngo Hagbe','Graphiste','Visuels, conférences Expos, kit de marque'],['Guillaume Marcoux','Données et plateformes','Accès Shopify, API, GA4'],['Jean-Sébastien Marceau, Axel','Développement externe','Pixels, GTM, formulaires (Basecamp)'],['Agence Hamak','Agence externe','Google Ads']];
