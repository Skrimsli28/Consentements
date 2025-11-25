// Définition des badges disponibles
const badges = {
    instinct: { icon: "🦉", name: "Instinct Protecteur", description: "Tu écoutes ton instinct pour te protéger" },
    courage: { icon: "🦁", name: "Courage", description: "Tu oses t'exprimer même dans les situations difficiles" },
    communication: { icon: "💬", name: "Communication Claire", description: "Tu sais exprimer tes limites avec respect" },
    compromis: { icon: "🤝", name: "Compromis Sain", description: "Tu trouves des solutions qui respectent tes limites" },
    coeur_fort: { icon: "💪", name: "Coeur Fort", description: "Tu ne te laisses pas manipuler par la culpabilite" },
    prudence: { icon: "🛡️", name: "Prudence", description: "Tu prends soin de ta securite" },
    sagesse: { icon: "🌟", name: "Sagesse", description: "Tu demandes conseil quand c'est necessaire" },
    solidarite: { icon: "🤗", name: "Solidarite", description: "Tu defends le droit des autres au consentement" },
    respect_soi: { icon: "✨", name: "Respect de Soi", description: "Tu places ton bien-etre en priorite" },
    authenticite: { icon: "🎭", name: "Authenticite", description: "Tu restes fidele a tes valeurs" }
};

// Ressources d'aide
const ressources = {
    urgence: [
        { nom: "SOS Viols Femmes Informations", numero: "0 800 05 95 95", details: "Appel gratuit et anonyme" },
        { nom: "Fil Sante Jeunes", numero: "0 800 235 236", details: "Pour les 12-25 ans, 7j/7" },
        { nom: "3919 - Violence Femmes Info", numero: "3919", details: "Appel gratuit" }
    ],
    sites: [
        { nom: "Jeunes Violence Ecoute", url: "jeunesviolencesecoute.fr" },
        { nom: "Stop Cybersexisme", url: "stopcybersexisme.com" },
        { nom: "Consentement.info", url: "consentement.info" }
    ]
};

// Scenarios pour chaque personnage
const scenarios = {
    lea: {
        name: "Lea",
        avatar: "👧",
        age: "16 ans",
        description: "Lyceenne creative qui apprend a s'affirmer",
        scenarios: [
            {
                title: "La fete chez Tom",
                text: "Tu es a une fete chez Tom. Un ami que tu connais peu te propose de monter a l'etage pour discuter au calme. Tu n'es pas a l'aise avec cette idee.",
                choices: [
                    { text: "Refuser poliment et rester avec tes amis", feedback: { icon: "✅", text: "Excellent choix ! Tu as ecoute ton instinct. Il est toujours OK de refuser une invitation qui te met mal a l'aise. Ton confort et ta securite passent avant tout.", message: "Tu as le droit de dire non, et tu n'as pas besoin de te justifier." }, badge: "instinct" },
                    { text: "Accepter meme si tu n'es pas a l'aise pour ne pas le vexer", feedback: { icon: "⚠️", text: "Tu peux comprendre que tu voulais etre gentille, mais tes propres limites sont importantes. Si quelqu'un se vexe parce que tu poses tes limites, c'est leur probleme, pas le tien.", message: "Rappel important : Ton bien-etre est plus important que de faire plaisir aux autres." }, badge: null },
                    { text: "Proposer de discuter ici avec d'autres personnes autour", feedback: { icon: "✅", text: "Super compromis ! Tu montres que tu es ouverte a echanger, mais dans un cadre ou tu te sens en securite. C'est une excellente facon de communiquer tes limites.", message: "Poser tes conditions est une forme de respect envers toi-meme." }, badge: "compromis" }
                ]
            },
            {
                title: "Le partage de photos",
                text: "Ton copain te demande d'envoyer des photos de toi en maillot de bain. Il dit que c'est juste pour lui et que si tu l'aimais vraiment, tu le ferais.",
                choices: [
                    { text: "Refuser clairement - l'amour ne se prouve pas comme ca", feedback: { icon: "✅", text: "Parfait ! Tu as raison : l'amour ne se prouve pas en faisant quelque chose qui te met mal a l'aise. Quelqu'un qui t'aime vraiment respectera ton refus sans te faire culpabiliser.", message: "L'amour veritable respecte tes limites, toujours." }, badge: "coeur_fort" },
                    { text: "Accepter pour lui faire plaisir meme si ca te gene", feedback: { icon: "❌", text: "Attention ! Utiliser la culpabilite pour obtenir quelque chose est une forme de manipulation. Tu ne dois JAMAIS faire quelque chose qui te met mal a l'aise.", message: "Important : Une relation saine ne demande jamais de preuves qui t'embarrassent." }, badge: null },
                    { text: "Expliquer que tu n'es pas a l'aise et proposer autre chose", feedback: { icon: "✅", text: "Excellent ! Tu communiques tes limites tout en maintenant la relation. Observer comment il reagit a ton refus t'en dira beaucoup sur lui.", message: "La communication honnete de tes limites renforce les vraies relations." }, badge: "communication" }
                ]
            },
            {
                title: "Le cours de theatre",
                text: "En cours de theatre, le prof te demande de jouer une scene qui implique un contact physique rapproche avec un partenaire. Tu n'es pas confortable avec ca.",
                choices: [
                    { text: "En parler au prof et demander a adapter la scene", feedback: { icon: "✅", text: "Bravo ! C'est mature et courageux de parler de tes limites avec un adulte responsable. Un bon professeur comprendra et trouvera une solution respectueuse.", message: "Exprimer tes limites, meme a un adulte ou une autorite, est ton droit." }, badge: "courage" },
                    { text: "Faire la scene sans rien dire pour avoir une bonne note", feedback: { icon: "⚠️", text: "Ta note est importante, mais ton bien-etre l'est encore plus. Aucune note ne vaut le fait de t'obliger a faire quelque chose qui te met mal a l'aise.", message: "Tes limites physiques doivent toujours etre respectees, meme dans un contexte scolaire." }, badge: null },
                    { text: "Demander a jouer avec quelqu'un avec qui tu es plus a l'aise", feedback: { icon: "✅", text: "Bonne idee ! Tu cherches une solution qui te permet de participer tout en respectant ton niveau de confort. C'est une excellente competence de negociation.", message: "Trouver des compromis qui respectent tes limites, c'est intelligent et sain." }, badge: "compromis" }
                ]
            },
            {
                title: "Les reseaux sociaux",
                text: "Une personne que tu ne connais pas bien te bombarde de messages et de compliments sur Instagram. Elle veut absolument te rencontrer en prive. Tes amis disent que c'est juste quelqu'un de gentil.",
                choices: [
                    { text: "Bloquer cette personne - ton instinct te dit que c'est bizarre", feedback: { icon: "✅", text: "Tres sage ! Ecouter ton instinct est crucial. Quelqu'un que tu ne connais pas qui insiste pour te voir seul est un signal d'alarme legitime. Ta securite passe avant d'etre gentille.", message: "Ton instinct est la pour te proteger. Fais-lui confiance !" }, badge: "instinct" },
                    { text: "Accepter de le/la rencontrer avec des amis dans un lieu public", feedback: { icon: "✅", text: "C'est une approche prudente ! Si tu veux faire connaissance, le faire en groupe dans un lieu public est la bonne facon. Tu prends soin de ta securite tout en restant ouverte.", message: "Etre prudent en ligne n'est pas de la mefiance, c'est du bon sens." }, badge: "prudence" },
                    { text: "Accepter meme si ca te semble etrange, pour ne pas paraitre mefiante", feedback: { icon: "❌", text: "Attention ! Il vaut TOUJOURS mieux paraitre mefiante que de mettre ta securite en danger. Les personnes bien intentionnees comprendront ta prudence.", message: "Ta securite est plus importante que l'opinion des autres sur toi." }, badge: null }
                ]
            },
            {
                title: "Le groupe d'amies toxiques",
                text: "Tes amies font souvent des commentaires sur ton poids et ta facon de t'habiller. Elles disent que c'est pour t'aider mais ca te fait te sentir mal dans ta peau.",
                choices: [
                    { text: "Leur dire clairement que leurs commentaires te blessent", feedback: { icon: "✅", text: "Bravo pour ton courage ! De vraies amies respecteront tes sentiments. Si elles continuent, c'est qu'elles ne sont peut-etre pas les bonnes personnes pour toi.", message: "Tu merites des amies qui te valorisent, pas qui te rabaissent." }, badge: "courage" },
                    { text: "Ignorer et essayer de changer pour leur plaire", feedback: { icon: "⚠️", text: "L'amitie ne devrait pas exiger que tu changes qui tu es. Tu es parfaite comme tu es ! Changer pour plaire aux autres erode ton estime de toi-meme.", message: "Ne change jamais pour plaire aux autres. Change pour toi, si TU le veux." }, badge: null },
                    { text: "Prendre de la distance et chercher de nouvelles amitiés", feedback: { icon: "✅", text: "Excellent choix de te proteger ! S'eloigner de relations toxiques est un acte d'amour envers toi-meme. Tu merites d'etre entouree de personnes qui te font du bien.", message: "Proteger ton estime de toi en t'eloignant des personnes toxiques est courageux." }, badge: "respect_soi" }
                ]
            },
            {
                title: "Le rendez-vous surprise",
                text: "Ton copain a organise une soiree surprise chez lui quand ses parents sont absents. Tu pensais aller au cinema avec d'autres amis. Il insiste pour que tu restes.",
                choices: [
                    { text: "Partir si tu n'es pas a l'aise avec cette situation", feedback: { icon: "✅", text: "Parfait ! Changer les plans sans ton accord pour te mettre dans une situation ou tu te sens piegee n'est pas respectueux. Tu as le droit de partir.", message: "Les surprises doivent etre agreables, pas te mettre en situation inconfortable." }, badge: "instinct" },
                    { text: "Rester pour ne pas gacher sa surprise", feedback: { icon: "❌", text: "Ton confort est plus important qu'une surprise. Quelqu'un qui te respecte ne creerait pas une situation ou tu te sens obligee de rester.", message: "Une vraie surprise respecte tes limites et ton confort." }, badge: null },
                    { text: "Expliquer que tu preferes respecter le plan initial", feedback: { icon: "✅", text: "Excellent ! Tu communiques clairement tes preferences. Sa reaction a ce refus te montrera s'il respecte vraiment tes choix.", message: "Communiquer tes preferences est toujours la bonne approche." }, badge: "communication" }
                ]
            },
            {
                title: "Le commentaire deplace du prof",
                text: "Ton professeur fait souvent des remarques sur ton apparence devant toute la classe. Il dit que c'est des compliments mais ca te met mal a l'aise.",
                choices: [
                    { text: "En parler a un adulte de confiance ou a la direction", feedback: { icon: "✅", text: "Absolument la bonne decision ! Un enseignant ne devrait jamais faire de commentaires sur l'apparence physique des eleves. C'est inapproprie et doit etre signale.", message: "Les commentaires sur ton apparence de la part d'un enseignant sont inappropries." }, badge: "courage" },
                    { text: "Accepter car c'est juste des compliments", feedback: { icon: "⚠️", text: "Si ca te met mal a l'aise, ce ne sont pas des compliments. Un enseignant a une position d'autorite et ne devrait pas faire ce genre de remarques.", message: "Ton malaise est legitime et doit etre pris au serieux." }, badge: null },
                    { text: "Lui demander directement d'arreter ces commentaires", feedback: { icon: "✅", text: "Courageux ! Exprimer directement ton malaise est une approche valide. Si ca continue apres, il faudra en parler a la direction.", message: "Tu as le droit d'exprimer tes limites, meme a un enseignant." }, badge: "communication" }
                ]
            },
            {
                title: "Le secret partage",
                text: "Tu as confie un secret intime a ton amie proche. Elle menace maintenant de le raconter a tout le monde si tu ne lui pretes pas de l'argent.",
                choices: [
                    { text: "Refuser et expliquer que c'est du chantage", feedback: { icon: "✅", text: "Excellent ! C'est exactement ce que c'est : du chantage. Cette personne n'est pas ton amie. Le chantage est inacceptable et peut etre illegal.", message: "Le chantage n'est jamais acceptable, meme de la part d'une amie." }, badge: "courage" },
                    { text: "Ceder pour proteger ton secret", feedback: { icon: "❌", text: "Ceder au chantage ne l'arretera pas, elle continuera a te manipuler. Tu dois en parler a un adulte de confiance immediatement.", message: "Le chantage ne s'arrete jamais si on y cede. Il faut demander de l'aide." }, badge: null },
                    { text: "En parler immediatement a un adulte de confiance", feedback: { icon: "✅", text: "PARFAIT ! Le chantage est serieux et necessite l'aide d'un adulte. Tu te proteges et tu fais ce qu'il faut.", message: "Le chantage doit toujours etre signale a un adulte de confiance." }, badge: "sagesse" }
                ]
            },
            {
                title: "La pression pour boire",
                text: "A une soiree, tes amis insistent pour que tu boives de l'alcool. Ils se moquent de toi en disant que tu es coincee et pas fun.",
                choices: [
                    { text: "Refuser fermement - tu n'as pas a justifier ton choix", feedback: { icon: "✅", text: "Parfait ! Tu n'as jamais a boire si tu ne le veux pas. Les vrais amis respectent tes choix sans te juger ou se moquer.", message: "Ton choix de ne pas boire est respectable et n'a pas besoin d'etre justifie." }, badge: "authenticite" },
                    { text: "Boire pour ne pas etre exclue du groupe", feedback: { icon: "❌", text: "L'acceptation qui necessite que tu trahisses tes propres limites n'en vaut pas la peine. Tu as le droit de dire non a l'alcool, toujours.", message: "Si l'amitie depend de boire de l'alcool, ce ne sont pas de vrais amis." }, badge: null },
                    { text: "Proposer une alternative et rester fidele a toi-meme", feedback: { icon: "✅", text: "Super ! Tu peux t'amuser sans alcool. Proposer une alternative montre que tu veux participer a ta facon.", message: "Tu peux faire la fete et t'amuser sans compromettre tes valeurs." }, badge: "respect_soi" }
                ]
            },
            {
                title: "L'ex qui insiste",
                text: "Ton ex continue de t'envoyer des messages tous les jours malgre tes demandes repetees d'arreter. Il/Elle dit qu'il/elle a le droit de te parler.",
                choices: [
                    { text: "Bloquer definitivement et documenter les messages", feedback: { icon: "✅", text: "Excellente decision ! Personne n'a le droit de te contacter si tu ne le veux pas. C'est du harcelement. Garde les preuves au cas ou.", message: "Tu as le droit absolu de couper contact avec quelqu'un, meme un ex." }, badge: "prudence" },
                    { text: "Continuer a repondre pour eviter qu'il/elle s'ennerve", feedback: { icon: "❌", text: "Repondre ne fera qu'encourager ce comportement. Tu n'es pas responsable de ses emotions. C'est du harcelement et tu dois te proteger.", message: "Tu n'as pas a gerer les emotions de ton ex par obligation." }, badge: null },
                    { text: "En parler a tes parents et possiblement a la police", feedback: { icon: "✅", text: "Tres sage ! Si le harcelement continue apres tes refus clairs, c'est un probleme serieux qui peut necessiter une intervention legale.", message: "Le harcelement par un ex est pris au serieux par la loi." }, badge: "sagesse" }
                ]
            },
            {
                title: "Le defi dangereux sur les reseaux",
                text: "Un challenge viral circule sur TikTok et tes amis te mettent au defi de le faire. Le defi comporte des risques physiques evidents.",
                choices: [
                    { text: "Refuser - ta securite passe avant les likes", feedback: { icon: "✅", text: "Parfait ! Les challenges viraux peuvent etre extremement dangereux. Aucun nombre de likes ne vaut ta sante ou ta securite.", message: "Ta securite est infiniment plus importante que la popularite en ligne." }, badge: "instinct" },
                    { text: "Le faire pour ne pas paraitre lache", feedback: { icon: "❌", text: "Etre prudent n'est PAS etre lache. C'est etre intelligent. Beaucoup de personnes ont ete gravement blessees par ces challenges.", message: "Le courage, c'est resister a la pression dangereuse, pas y ceder." }, badge: null },
                    { text: "Expliquer les risques et encourager tes amis a ne pas le faire", feedback: { icon: "✅", text: "Excellent leadership ! En eduquant tes amis sur les dangers, tu les proteges aussi. C'est une vraie forme de courage et de solidarite.", message: "Proteger tes amis des dangers montre ton vrai courage." }, badge: "solidarite" }
                ]
            },
            {
                title: "La jalousie excessive",
                text: "Ton copain/ta copine verifie constamment ton telephone, tes vetements, et s'ennerve si tu parles a d'autres personnes. Il/Elle dit que c'est parce qu'il/elle t'aime trop.",
                choices: [
                    { text: "Poser des limites claires - c'est du controle, pas de l'amour", feedback: { icon: "✅", text: "EXCELLENT ! Le controle n'est PAS de l'amour. L'amour sain inclut la confiance et le respect de ton autonomie. Ce sont des signes de relation toxique.", message: "La jalousie excessive est un drapeau rouge majeur dans une relation." }, badge: "courage" },
                    { text: "Accepter car c'est la preuve qu'il/elle t'aime", feedback: { icon: "❌", text: "ATTENTION ! Ce n'est PAS de l'amour. C'est de la possessivite et du controle. Ce comportement s'empire avec le temps et mene a l'isolement.", message: "L'amour veritable fait confiance. Le controle est un signe d'abus." }, badge: null },
                    { text: "Rompre - ce sont les signes d'une relation abusive", feedback: { icon: "✅", text: "Tres courageux ! Reconnaitre les signes d'une relation toxique/abusive tot te protege. Tu merites une relation basee sur la confiance.", message: "Quitter une relation toxique est un acte d'amour envers toi-meme." }, badge: "respect_soi" }
                ]
            },
            {
                title: "Le travail de groupe injuste",
                text: "Dans ton groupe de travail scolaire, les autres te laissent tout faire seule pendant qu'ils discutent. Quand tu protestes, ils disent que tu es la meilleure et que ca ne te prend pas de temps.",
                choices: [
                    { text: "Refuser de tout faire et exiger une repartition equitable", feedback: { icon: "✅", text: "Parfait ! C'est un travail de GROUPE. Te flatter pour t'exploiter est une forme de manipulation. Tu as droit a une contribution egale de chacun.", message: "Ne pas te respecter dans un groupe, c'est te preparer a te faire exploiter toute ta vie." }, badge: "respect_soi" },
                    { text: "Tout faire seule pour avoir une bonne note", feedback: { icon: "⚠️", text: "Tu te surcharges et tu permets aux autres de ne pas apprendre. En plus, cela etablit un schema ou on peut profiter de toi. Ta sante mentale compte.", message: "Te sacrifier pour les autres ne leur rend pas service et t'epuise." }, badge: null },
                    { text: "En parler au professeur pour avoir de l'aide", feedback: { icon: "✅", text: "Tres sage ! Demander l'intervention d'un adulte n'est pas rapporter, c'est obtenir de l'aide pour une situation injuste. Le prof doit savoir.", message: "Demander de l'aide pour une situation injuste est toujours approprie." }, badge: "sagesse" }
                ]
            },
            {
                title: "Le mensonge pour sortir",
                text: "Tes parents te demandent ou tu vas ce soir. Tes amis te poussent a mentir pour aller a une fete non surveillee. Tu hesite entre honnete et pression sociale.",
                choices: [
                    { text: "Dire la verite a tes parents sur tes plans", feedback: { icon: "✅", text: "Excellent choix ! L'honnete construit la confiance. Si tes parents disent non, c'est peut-etre qu'ils detectent des risques que tu ne vois pas.", message: "La confiance que tu construis avec tes parents par l'honnete est precieuse." }, badge: "authenticite" },
                    { text: "Mentir pour pouvoir y aller", feedback: { icon: "❌", text: "Mentir brise la confiance et te met en danger : si quelque chose arrive, personne ne sait ou tu es reellement. Ce n'est pas un risque a prendre.", message: "Mentir sur ta localisation te met en danger reel en cas de probleme." }, badge: null },
                    { text: "Negocier honnement avec tes parents (horaire, contact, etc.)", feedback: { icon: "✅", text: "Super approche mature ! Negocier montre que tu comprends leurs inquietudes et que tu veux trouver une solution. C'est ainsi qu'on gagne en liberte.", message: "La negociation honnete est le chemin vers plus d'autonomie." }, badge: "communication" }
                ]
            }
        ]
    },
    malik: {
        name: "Malik",
        avatar: "👦",
        age: "17 ans",
        description: "Sportif sensible qui decouvre ses limites",
        scenarios: [
            {
                title: "La pression du groupe",
                text: "Apres l'entrainement, tes coequipiers se moquent d'un joueur qui a refuse d'aller en soiree. Ils disent qu'il n'est pas cool et te demandent ce que tu en penses.",
                choices: [
                    { text: "Defendre le joueur - chacun a le droit de refuser", feedback: { icon: "✅", text: "Courageux et respectueux ! Tu montres que tu comprends l'importance du consentement. Respecter le choix des autres, meme s'il est different du tien, c'est une vraie force.", message: "Defendre le droit des autres a dire non renforce une culture de respect." }, badge: "solidarite" },
                    { text: "Rire avec eux pour ne pas etre exclue du groupe", feedback: { icon: "⚠️", text: "On comprend que tu veuilles etre accepte, mais se moquer de quelqu'un qui pose ses limites perpetue une culture toxique. Ton integration ne devrait pas se faire au detriment du respect des autres.", message: "L'acceptation au prix du respect des autres n'est pas une vraie amitie." }, badge: null },
                    { text: "Changer de sujet sans juger personne", feedback: { icon: "✅", text: "Bonne approche ! Tu choisis de ne pas participer a la moquerie sans creer de conflit. C'est une facon de montrer ton desaccord par tes actes.", message: "Ne pas alimenter les commentaires negatifs est deja une forme de respect." }, badge: "compromis" }
                ]
            },
            {
                title: "La demande insistante",
                text: "Une fille de ta classe t'envoie des messages tous les jours pour sortir avec toi. Tu as refuse poliment plusieurs fois, mais elle continue d'insister. Tes amis te disent que tu devrais lui donner sa chance.",
                choices: [
                    { text: "Etre plus clair sur ton refus - non c'est non", feedback: { icon: "✅", text: "Parfait ! Tu as le droit de refuser et ton non doit etre respecte. L'insistance apres un refus n'est pas romantique, c'est un non-respect de tes limites.", message: "Ton non est complet et n'a pas besoin d'etre justifie ou repete." }, badge: "respect_soi" },
                    { text: "Accepter un rendez-vous pour arreter son insistance", feedback: { icon: "❌", text: "Non ! Accepter par epuisement ou pression n'est PAS un vrai consentement. Tu as le droit de refuser sans te justifier, et elle doit respecter ta decision.", message: "Le harcelement n'est jamais acceptable, meme quand c'est fait par une fille." }, badge: null },
                    { text: "Bloquer ses messages si elle ne respecte pas ton refus", feedback: { icon: "✅", text: "C'est ton droit ! Si quelqu'un ne respecte pas tes limites apres que tu les aies clairement exprimees, te proteger en bloquant est legitime et sain.", message: "Proteger tes limites en prenant distance est un acte de respect envers toi-meme." }, badge: "prudence" }
                ]
            },
            {
                title: "Le vestiaire",
                text: "Dans les vestiaires, un coequipier plus age fait souvent des blagues a caractere sexuel qui te mettent mal a l'aise. Les autres rient, mais toi tu ne trouves pas ca drole.",
                choices: [
                    { text: "Lui dire que ces blagues te mettent mal a l'aise", feedback: { icon: "✅", text: "Excellent courage ! Exprimer ton inconfort est important. Beaucoup de personnes font ces blagues sans realiser qu'elles derangent. Ton feedback peut changer le comportement.", message: "Tu as le droit de ne pas rire a des blagues qui te derangent." }, badge: "courage" },
                    { text: "Rire pour faire partie du groupe meme si tu es mal a l'aise", feedback: { icon: "⚠️", text: "Faire semblant de trouver ca drole alors que ca te gene sacrifie ton bien-etre pour l'acceptation. L'humour ne devrait jamais mettre les gens mal a l'aise.", message: "L'humour qui rend mal a l'aise n'est pas de l'humour, c'est du harcelement." }, badge: null },
                    { text: "En parler a l'entraineur ou un adulte de confiance", feedback: { icon: "✅", text: "Tres mature ! Parler a un adulte responsable quand tu es face a un comportement inapproprie n'est pas rapporter, c'est prendre soin de toi et potentiellement d'autres.", message: "Demander de l'aide a un adulte de confiance est un signe de force, pas de faiblesse." }, badge: "sagesse" }
                ]
            },
            {
                title: "La pression physique",
                text: "Ta copine veut aller plus loin physiquement dans votre relation, mais tu ne te sens pas pret. Elle dit que c'est bizarre qu'un garcon ne veuille pas.",
                choices: [
                    { text: "Expliquer que tu as le droit d'avoir tes propres limites", feedback: { icon: "✅", text: "Absolument ! Les garcons aussi ont le droit de dire non et d'avoir des limites. Les stereotypes sur ce que veulent les garcons sont faux et toxiques. Ton consentement compte autant.", message: "Le consentement n'a pas de genre. Les garcons peuvent dire non aussi." }, badge: "authenticite" },
                    { text: "Accepter pour prouver que tu es un vrai mec", feedback: { icon: "❌", text: "Non ! Etre un vrai mec signifie respecter tes propres limites et emotions. Les stereotypes qui disent que les garcons doivent toujours vouloir sont dangereux et faux.", message: "La vraie masculinite, c'est d'etre authentique avec tes sentiments et tes limites." }, badge: null },
                    { text: "Lui dire que vous devez tous les deux etre prets", feedback: { icon: "✅", text: "Parfait ! Tu rappelles un principe fondamental : le consentement doit etre mutuel. Une relation saine respecte le rythme de chacun.", message: "Dans une relation equilibree, les deux personnes avancent au rythme du plus lent." }, badge: "communication" }
                ]
            },
            {
                title: "Le coach trop proche",
                text: "Ton coach te propose souvent des seances privees gratuites et te touche plus que necessaire pendant les exercices. Ca te met mal a l'aise mais c'est un bon coach.",
                choices: [
                    { text: "Refuser les seances privees et garder la distance", feedback: { icon: "✅", text: "Excellente decision ! Un bon coach comprendra et respectera tes limites. Les contacts physiques non necessaires sont inappropries.", message: "Ton confort physique est plus important que l'opinion d'un coach." }, badge: "prudence" },
                    { text: "Accepter pour progresser dans ton sport", feedback: { icon: "❌", text: "ATTENTION ! Un adulte en position d'autorite qui depasse les limites physiques est un signal d'alarme majeur. Aucune progression sportive ne vaut le fait d'etre mal a l'aise.", message: "Les contacts physiques inappropries d'un adulte doivent etre signales." }, badge: null },
                    { text: "En parler a tes parents ou a la direction du club", feedback: { icon: "✅", text: "Bravo pour ton courage ! C'est exactement ce qu'il faut faire. Tu te proteges et tu proteges potentiellement d'autres jeunes.", message: "Signaler un comportement inapproprie d'un adulte est toujours la bonne chose a faire." }, badge: "courage" }
                ]
            }
        ]
    },
    sofia: {
        name: "Sofia",
        avatar: "👩",
        age: "18 ans",
        description: "Etudiante passionnee qui construit sa confiance",
        scenarios: [
            {
                title: "Le professeur insistant",
                text: "Ton professeur particulier te propose souvent de prolonger les cours gratuitement et fait des compliments sur ton apparence. Il te demande ton numero personnel.",
                choices: [
                    { text: "Refuser le numero personnel et garder la communication professionnelle", feedback: { icon: "✅", text: "Tres bien ! Garder des limites professionnelles est sain. Un bon professeur comprendra et respectera tes limites. Les compliments sur l'apparence sont inappropries.", message: "Les relations professeur-eleve ont des limites qui doivent etre respectees." }, badge: "prudence" },
                    { text: "Accepter pour ne pas le vexer et risquer de perdre ses cours", feedback: { icon: "❌", text: "Attention signal d'alarme ! Un professeur ne devrait jamais te faire sentir obligee d'accepter des demandes personnelles. S'il se vexe ou menace de ne plus te donner cours, c'est du chantage.", message: "Personne ne devrait utiliser une position d'autorite pour obtenir des faveurs personnelles." }, badge: null },
                    { text: "En parler a tes parents ou un adulte de confiance", feedback: { icon: "✅", text: "Excellent reflexe ! Quand un adulte en position d'autorite a des comportements inappropries, en parler a un autre adulte de confiance est la meilleure chose a faire.", message: "Proteger tes limites, c'est demander de l'aide quand quelqu'un les depasse." }, badge: "sagesse" }
                ]
            },
            {
                title: "La soiree alcoolisee",
                text: "A une soiree etudiante, quelqu'un que tu trouves attirant te propose de boire plusieurs verres. Tu sens que tu commences a perdre le controle. Cette personne te propose de t'accompagner dans une chambre.",
                choices: [
                    { text: "Refuser et demander a une amie de confiance de rester avec toi", feedback: { icon: "✅", text: "Tres sage ! Quand tu n'es pas en plein controle de tes capacites, tu ne peux pas donner un vrai consentement. Une amie qui te protege dans ces moments est une vraie amie.", message: "Le consentement necessite d'etre en pleine possession de ses moyens." }, badge: "prudence" },
                    { text: "Accepter meme si tu n'es pas sure de ce que tu veux", feedback: { icon: "❌", text: "STOP ! Si tu n'es pas sure, la reponse est NON. L'alcool affecte ton jugement et une personne respectueuse n'essaierait jamais de profiter de cet etat.", message: "Important : On ne peut pas consentir quand on est sous influence d'alcool ou de drogues." }, badge: null },
                    { text: "Arreter de boire et prendre l'air pour reflechir clairement", feedback: { icon: "✅", text: "Parfait ! Tu prends soin de toi en te donnant le temps et la clarte d'esprit necessaires pour prendre une decision. Quelqu'un qui t'apprecie vraiment attendra.", message: "Prendre du temps pour etre sure de ce que tu veux est toujours la bonne decision." }, badge: "respect_soi" }
                ]
            },
            {
                title: "Le stage en entreprise",
                text: "Pendant ton stage, un collegue te fait souvent des remarques sur ta tenue et trouve des excuses pour te toucher l'epaule ou le bras. Tu ne veux pas faire d'histoires.",
                choices: [
                    { text: "Documenter les incidents et en parler aux ressources humaines", feedback: { icon: "✅", text: "Tres professionnel et courageux ! Le harcelement au travail est inacceptable. Documenter et rapporter protege non seulement toi, mais aussi les autres. Tes etudes ne valent pas le fait d'endurer du harcelement.", message: "Le harcelement professionnel doit etre rapporte. Ce n'est pas toi qui crées des problemes." }, badge: "courage" },
                    { text: "Ignorer pour ne pas mettre en danger ton stage", feedback: { icon: "⚠️", text: "On comprend ta peur, mais le harcelement ne s'arrete generalement pas tout seul. Tu as le droit d'avoir un environnement de travail respectueux.", message: "Aucun stage ou emploi ne vaut le fait de subir du harcelement." }, badge: null },
                    { text: "Dire fermement a cette personne d'arreter ces comportements", feedback: { icon: "✅", text: "Courageux ! Poser clairement tes limites est la premiere etape. Beaucoup de situations s'arretent la. Si ca continue apres, tu auras aussi la preuve que tu as clairement exprime ton refus.", message: "Exprimer fermement tes limites professionnelles est ton droit absolu." }, badge: "communication" }
                ]
            },
            {
                title: "La relation en ligne",
                text: "Tu discutes depuis des mois avec quelqu'un en ligne qui dit avoir ton age. Cette personne devient insistante pour voir des photos de toi et connaitre ton adresse.",
                choices: [
                    { text: "Arreter la conversation et bloquer cette personne", feedback: { icon: "✅", text: "Excellente decision ! Ces comportements sont des signaux d'alarme majeurs. Les personnes honnetes respectent tes limites. L'insistance pour des photos et ton adresse sont des tactiques de predateurs.", message: "Les relations saines ne forcent jamais. L'insistance est un signal d'alarme." }, badge: "instinct" },
                    { text: "Envoyer quelques photos pour maintenir la relation", feedback: { icon: "❌", text: "DANGER ! N'envoie JAMAIS de photos personnelles a quelqu'un que tu ne connais pas en personne. Ces photos peuvent etre utilisees pour du chantage ou partagees.", message: "Ne partage jamais d'informations personnelles ou de photos intimes en ligne." }, badge: null },
                    { text: "En parler a un adulte de confiance avant de faire quoi que ce soit", feedback: { icon: "✅", text: "Tres intelligent ! Un adulte de confiance peut t'aider a evaluer la situation objectivement. Souvent, ils ont l'experience pour reconnaitre les comportements dangereux que tu ne vois peut-etre pas.", message: "Demander conseil pour les relations en ligne n'est pas immature, c'est prudent." }, badge: "sagesse" }
                ]
            },
            {
                title: "Le coloc envahissant",
                text: "Ton coloc entre souvent dans ta chambre sans frapper et fait des commentaires sur ta vie privee. Il dit que c'est normal entre colocataires mais tu te sens epiee.",
                choices: [
                    { text: "Poser des regles claires : toujours frapper, respecter l'intimite", feedback: { icon: "✅", text: "Parfait ! Etablir des regles de cohabitation claires est essentiel. Ton intimite doit etre respectee, meme en colocation.", message: "Tu as droit a ton espace prive et ton intimite, meme en colocation." }, badge: "communication" },
                    { text: "Accepter car c'est comme ca en colocation", feedback: { icon: "⚠️", text: "Non ! Ce n'est PAS normal. Chacun a droit a son intimite et son espace prive, meme en colocation. Ne pas frapper avant d'entrer est un manque de respect basique.", message: "Le respect de l'intimite est un droit, pas un luxe, meme en colocation." }, badge: null },
                    { text: "Chercher une autre colocation si ca ne s'ameliore pas", feedback: { icon: "✅", text: "Excellent ! Si quelqu'un ne respecte pas tes limites apres que tu les aies clairement exprimees, partir est une forme de respect envers toi-meme.", message: "Changer d'environnement pour proteger ton bien-etre est courageux." }, badge: "respect_soi" }
                ]
            }
        ]
    },
    alex: {
        name: "Alex",
        avatar: "🧑",
        age: "15 ans",
        description: "Ado creati qui decouvre son identite",
        scenarios: [
            {
                title: "Les questions indiscretes",
                text: "Des camarades de classe te posent sans cesse des questions sur ton identite de genre et ta vie intime. Tu ne te sens pas a l'aise d'en parler avec eux.",
                choices: [
                    { text: "Dire clairement que ta vie privee ne les regarde pas", feedback: { icon: "✅", text: "Parfait ! Tu as le droit de garder ta vie privee pour toi. Personne n'a le droit de t'obliger a parler de sujets intimes.", message: "Ta vie privee t'appartient. Tu n'as pas a te justifier." }, badge: "respect_soi" },
                    { text: "Repondre pour ne pas paraitre bizarre ou fermee", feedback: { icon: "⚠️", text: "Tu n'es pas obligee de partager des informations personnelles pour etre acceptee. Les gens qui te respectent comprendront tes limites.", message: "L'acceptation ne devrait jamais necessiter que tu reveles ce que tu veux garder prive." }, badge: null },
                    { text: "Expliquer que tu partageras si et quand tu es prete", feedback: { icon: "✅", text: "Excellente communication ! Tu poses tes limites tout en restant ouverte a partager a ton rythme. C'est une approche mature et saine.", message: "Tu decides quand et avec qui tu partages des informations personnelles." }, badge: "communication" }
                ]
            },
            {
                title: "Le toucher non desire",
                text: "Une amie touche souvent tes cheveux ou ton bras sans demander. Quand tu montres que ca te gene, elle dit que tu exageres et que c'est juste affectueux.",
                choices: [
                    { text: "Repeter fermement que tu n'aimes pas etre touchee sans permission", feedback: { icon: "✅", text: "Bravo ! Tes limites physiques doivent etre respectees. Ce n'est pas de l'exageration, c'est ton droit fondamental. Une vraie amie respectera ton confort.", message: "Personne n'a le droit de toucher ton corps sans ton consentement, meme par affection." }, badge: "courage" },
                    { text: "Laisser faire pour ne pas creer de tension", feedback: { icon: "❌", text: "Non ! Ton confort physique est plus important que d'eviter les tensions. Quelqu'un qui minimise ton inconfort (tu exageres) ne respecte pas tes limites.", message: "Tes limites physiques ne sont jamais de l'exageration. Elles sont valides." }, badge: null },
                    { text: "Prendre physiquement de la distance et limiter les interactions", feedback: { icon: "✅", text: "Excellente strategie ! Si quelqu'un ne respecte pas tes limites verbales, prendre de la distance physique est legitime et necessaire.", message: "Te proteger en t'eloignant de quelqu'un qui ne respecte pas tes limites est sain." }, badge: "prudence" }
                ]
            },
            {
                title: "Le coming-out force",
                text: "Tu confies un secret sur ton orientation a une amie qui menace de le reveler aux autres si tu ne fais pas ce qu'elle veut.",
                choices: [
                    { text: "Refuser et expliquer que c'est du chantage, une forme d'abus", feedback: { icon: "✅", text: "Absolument ! C'est exactement ce que c'est : du chantage. Cette personne n'est PAS ton amie. Une vraie amie ne menacerait jamais de reveler tes secrets.", message: "Le chantage n'est JAMAIS acceptable. C'est une forme grave de manipulation." }, badge: "courage" },
                    { text: "Ceder pour eviter d'etre exposee", feedback: { icon: "❌", text: "C'est comprehensible d'avoir peur, mais ceder au chantage ne l'arretera pas. Cette personne continuera a te manipuler. Tu dois en parler a un adulte de confiance immediatement.", message: "Le chantage est illegal et doit etre signale, peu importe la menace." }, badge: null },
                    { text: "En parler immediatement a un adulte de confiance ou un conseiller", feedback: { icon: "✅", text: "PARFAIT ! C'est exactement ce qu'il faut faire. Le chantage est serieux et necessite l'intervention d'un adulte. Tu te proteges et tu arretes un comportement toxique.", message: "Le chantage doit toujours etre signale. Tu as le droit d'etre protegee." }, badge: "sagesse" }
                ]
            },
            {
                title: "Le groupe d'exclusion",
                text: "Tu rejoins un groupe en ligne LGBTQ+ ou certains membres te critiquent parce que tu n'es pas assez dans ta demarche ou que tu passes trop pour ton genre assigne.",
                choices: [
                    { text: "Quitter ce groupe toxique et chercher des espaces plus bienveillants", feedback: { icon: "✅", text: "Excellente decision ! Meme dans les communautes LGBTQ+, il peut y avoir de la toxicite. Tu merites un espace ou tu es acceptee tel que tu es, sans jugement.", message: "Tu n'as pas a prouver ton identite a qui que ce soit. Tu es valide tel que tu es." }, badge: "respect_soi" },
                    { text: "Essayer de changer pour correspondre a leurs attentes", feedback: { icon: "⚠️", text: "Non ! Ton identite est valide telle qu'elle est. Tu n'as pas a changer pour correspondre aux attentes de qui que ce soit, meme dans ta propre communaute.", message: "Il n'y a pas de bonne facon d'etre LGBTQ+. Ton experience est unique et valide." }, badge: null },
                    { text: "Repondre calmement que chaque parcours est unique et valide", feedback: { icon: "✅", text: "Bravo pour ta maturite ! Eduquer les autres sur la diversite des experiences peut aider, tout en posant tes limites. Si ca ne marche pas, partir reste une option.", message: "Ta facon de vivre ton identite n'appartient qu'a toi. Tu n'as pas a te justifier." }, badge: "communication" }
                ]
            },
            {
                title: "La famille intrusive",
                text: "Lors d'un repas de famille, des proches te posent des questions insistantes sur ta vie amoureuse et font des remarques sur ton apparence. Tu te sens mal a l'aise.",
                choices: [
                    { text: "Dire poliment mais fermement que tu preferes ne pas en parler", feedback: { icon: "✅", text: "Tres bien ! Meme en famille, tu as droit a tes limites et ta vie privee. Poser ces limites respectueusement mais fermement est mature.", message: "La famille ne donne pas un droit automatique a ta vie privee." }, badge: "communication" },
                    { text: "Repondre a tout pour eviter le conflit familial", feedback: { icon: "⚠️", text: "Sacrifier ton confort pour eviter le conflit cree du ressentiment. Tu as le droit de poser des limites, meme avec la famille.", message: "La paix familiale ne devrait pas se faire au prix de ton bien-etre." }, badge: null },
                    { text: "Quitter la table si le respect n'est pas au rendez-vous", feedback: { icon: "✅", text: "Courageux ! Partir quand tes limites ne sont pas respectees est un acte de respect envers toi-meme. Tu montres que ton bien-etre est prioritaire.", message: "Te retirer d'une situation inconfortable est toujours ton droit." }, badge: "respect_soi" }
                ]
            }
        ]
    },
    emma: {
        name: "Emma",
        avatar: "👧",
        age: "17 ans",
        description: "Lyceenne engagee qui apprend a se proteger",
        scenarios: [
            {
                title: "Le cyberharcèlement",
                text: "Tu as partage une opinion sur les reseaux sociaux et tu recois maintenant des messages haineux et des menaces. Certains te disent de faire avec car c'est normal sur internet.",
                choices: [
                    { text: "Bloquer, signaler et sauvegarder les preuves", feedback: { icon: "✅", text: "Parfait ! Le cyberharcèlement est un delit. Documenter et signaler est la bonne approche. Ce n'est PAS normal et tu ne dois pas le tolerer.", message: "Le cyberharcèlement n'est jamais normal ou acceptable. Tu as le droit d'etre protegee." }, badge: "prudence" },
                    { text: "Supprimer ton compte pour que ca s'arrete", feedback: { icon: "⚠️", text: "On comprend que tu veuilles fuir, mais ce sont les harceleurs qui devraient partir, pas toi. Tu as le droit d'exister en ligne sans harcelement.", message: "Tu ne devrais jamais avoir a te cacher a cause de harceleurs. Signale-les." }, badge: null },
                    { text: "En parler a tes parents et possiblement porter plainte", feedback: { icon: "✅", text: "Excellent reflexe ! Le cyberharcèlement est serieux et peut necessiter une action legale. Impliquer des adultes et les autorites si necessaire est courageux.", message: "Les menaces en ligne sont des crimes reels qui meritent des consequences reelles." }, badge: "sagesse" }
                ]
            },
            {
                title: "L'ami qui se dit amoureux",
                text: "Ton meilleur ami te revele qu'il est amoureux de toi. Tu ne ressens pas la meme chose. Il dit qu'il ne peut plus etre ton ami si tu refuses de lui donner sa chance.",
                choices: [
                    { text: "Etre honnete : tu ne peux pas forcer tes sentiments", feedback: { icon: "✅", text: "Parfait ! Tu ne peux pas et ne dois pas forcer des sentiments romantiques. S'il ne peut pas respecter ton refus et rester ami, c'est qu'il ne te respectait pas vraiment.", message: "Une vraie amitie respecte tes sentiments, meme s'ils sont differents des siens." }, badge: "authenticite" },
                    { text: "Accepter une relation pour ne pas perdre l'amitie", feedback: { icon: "❌", text: "NON ! Entrer dans une relation par peur de perdre quelqu'un n'est PAS du consentement. Une relation doit etre vouluе par les deux, pas acceptee par obligation.", message: "Une relation par obligation ou peur n'est pas une vraie relation." }, badge: null },
                    { text: "Prendre de la distance pour que chacun puisse avancer", feedback: { icon: "✅", text: "Mature et sain ! Parfois, de la distance est necessaire pour que chacun puisse gerer ses emotions. C'est du respect mutuel.", message: "Prendre de la distance temporaire peut etre la chose la plus respectueuse a faire." }, badge: "sagesse" }
                ]
            },
            {
                title: "Le commentaire raciste deguise",
                text: "Lors d'une soiree, quelqu'un fait un commentaire sur ton apparence lie a ta couleur de peau, pretendant que c'est un compliment. Tu te sens mal a l'aise.",
                choices: [
                    { text: "Expliquer pourquoi ce commentaire est inapproprie", feedback: { icon: "✅", text: "Courageux et educatif ! Pointer les microagressions aide a eduquer et a poser tes limites. Tu n'as pas a accepter des commentaires qui te mettent mal a l'aise.", message: "Les commentaires sur ton apparence bases sur ta race ne sont pas des compliments." }, badge: "courage" },
                    { text: "Ignorer et partir, c'est trop fatigant d'expliquer", feedback: { icon: "✅", text: "C'est aussi une reponse valide ! Tu n'es pas obligee d'eduquer tout le monde. Proteger ton energie emotionnelle en t'eloignant est legitime.", message: "Tu n'as pas a eduquer les gens sur le racisme si ca te coute emotionnellement." }, badge: "respect_soi" },
                    { text: "Rire pour ne pas creer de malaise dans le groupe", feedback: { icon: "⚠️", text: "Ton confort est plus important que le confort des autres. Rire a des commentaires racistes, meme par politesse, valide ce comportement et te blesse.", message: "Tu n'as jamais a rire de commentaires qui te blessent pour mettre les autres a l'aise." }, badge: null }
                ]
            },
            {
                title: "La demande d'images intimes",
                text: "Quelqu'un avec qui tu discutes depuis quelques semaines te demande d'envoyer des photos intimes, promettant que personne d'autre ne les verra jamais.",
                choices: [
                    { text: "Refuser categoriquement - les promesses ne garantissent rien", feedback: { icon: "✅", text: "PARFAIT ! Une fois envoyees, tu n'as plus aucun controle sur ces images. Elles peuvent etre partagees, utilisees pour du chantage, ou rester en ligne pour toujours.", message: "N'envoie JAMAIS d'images intimes, peu importe les promesses. Tu ne peux pas les recuperer." }, badge: "prudence" },
                    { text: "Envoyer parce que tu fais confiance a cette personne", feedback: { icon: "❌", text: "DANGER ! Meme avec de la confiance, les choses changent. Ces images peuvent etre partagees lors d'une rupture, un piratage, ou par malveillance. C'est un risque enorme.", message: "La confiance ne protege pas contre le partage non consenti d'images intimes." }, badge: null },
                    { text: "Bloquer cette personne - quelqu'un qui respecte ne demanderait pas ca", feedback: { icon: "✅", text: "Excellent jugement ! Demander des images intimes, surtout tot dans une relation, est un signal d'alarme. Quelqu'un qui te respecte n'insisterait pas.", message: "Demander des images intimes est souvent un signal d'alarme de manipulation." }, badge: "instinct" }
                ]
            },
            {
                title: "Le petit ami controlant",
                text: "Ton copain verifie souvent ton telephone, veut toujours savoir ou tu es et avec qui. Il dit que c'est parce qu'il t'aime et que tu devrais comprendre.",
                choices: [
                    { text: "Poser des limites claires : c'est du controle, pas de l'amour", feedback: { icon: "✅", text: "PARFAIT ! Le controle n'est PAS de l'amour. L'amour sain inclut la confiance et le respect de la vie privee. Ce comportement est un signal d'alarme majeur.", message: "Le controle et la jalousie excessive ne sont pas des preuves d'amour, mais de possessivite." }, badge: "courage" },
                    { text: "Accepter et lui donner acces a tout pour prouver ta fidelite", feedback: { icon: "❌", text: "ATTENTION ! C'est le debut d'une relation abusive. Tu as droit a ta vie privee. Lui donner acces a tout ne fera qu'empirer son comportement controlant.", message: "Dans une relation saine, tu n'as pas a prouver ta fidelite en sacrifiant ta vie privee." }, badge: null },
                    { text: "Rompre - ce sont les signes d'une relation toxique", feedback: { icon: "✅", text: "Tres courageux ! Reconnaitre les signes d'une relation toxique tot et en sortir protege ton bien-etre futur. Tu merites mieux que le controle et la mefiance.", message: "Quitter une relation toxique est un acte d'amour envers toi-meme." }, badge: "respect_soi" }
                ]
            }
        ]
    }
};

console.log('✅ Scenarios charges avec succes!');
