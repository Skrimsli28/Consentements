// Scénarios supplémentaires pour Emma (10 scénarios additionnels)

const emmaAdditionalScenarios = [
    {
        title: "Le commentaire raciste du professeur",
        text: "Ton professeur fait un \"compliment\" sur ton intelligence en disant qu'il est \"surpris qu'une personne comme toi\" réussisse si bien. Le sous-entendu raciste est clair.",
        choices: [
            {
                text: "Le confronter immédiatement sur le racisme de son commentaire",
                feedback: {
                    icon: "✅",
                    text: "Bravo pour ton courage ! Nommer le racisme quand on le voit, même venant d'une autorité, est crucial. Son commentaire est inacceptable.",
                    message: "Le racisme déguisé en compliment reste du racisme. Il doit être nommé."
                },
                badge: "courage"
            },
            {
                text: "Ne rien dire pour ne pas créer de problèmes avec un professeur",
                feedback: {
                    icon: "⚠️",
                    text: "Ton silence ne te protège pas, il perpétue son comportement. Tu as le droit de signaler le racisme, même (surtout) quand il vient d'un prof.",
                    message: "Tolérer le racisme d'un enseignant l'encourage à continuer."
                },
                badge: null
            },
            {
                text: "Le signaler à la direction avec des témoins si possible",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Signaler officiellement crée une trace et protège les autres élèves. Les enseignants racistes doivent être tenus responsables.",
                    message: "Signaler le racisme d'un enseignant protège tous les élèves racisés."
                },
                badge: "solidarite"
            }
        ]
    },
    {
        title: "Le contrôle d'identité abusif",
        text: "Tu te fais arrêter pour un contrôle d'identité agressif alors que tu rentres simplement chez toi. Tes amis blancs qui étaient avec toi ne sont pas contrôlés.",
        choices: [
            {
                text: "Rester calme, documenter (vidéo si possible) et noter les badges",
                feedback: {
                    icon: "✅",
                    text: "Très important ! Rester calme te protège. Documenter te donne des preuves pour un éventuel recours. Note les numéros de badge.",
                    message: "Face à un contrôle, reste calme et documente tout pour te protéger."
                },
                badge: "prudence"
            },
            {
                text: "Protester véhémentement sur place",
                feedback: {
                    icon: "⚠️",
                    text: "Même si ta colère est légitime, l'escalade peut te mettre en danger. Reste calme, documente, et porte plainte après en toute sécurité.",
                    message: "Ta sécurité immédiate passe avant. Proteste de façon sûre après coup."
                },
                badge: null
            },
            {
                text: "Porter plainte et contacter une association contre les violences policières",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Les associations peuvent t'aider à porter plainte efficacement. Le profilage racial doit être combattu légalement.",
                    message: "Le profilage racial est illégal. Des associations peuvent t'aider à agir."
                },
                badge: "courage"
            }
        ]
    },
    {
        title: "L'appropriation culturelle à l'école",
        text: "Pour une fête déguisée, plusieurs élèves portent des déguisements qui caricaturent ta culture de façon offensante. L'administration trouve ça \"festif\".",
        choices: [
            {
                text: "Expliquer en quoi c'est de l'appropriation culturelle offensante",
                feedback: {
                    icon: "✅",
                    text: "Important ! Éduquer sur l'appropriation culturelle vs l'appréciation culturelle est un pas vers plus de respect. Merci d'avoir le courage d'expliquer.",
                    message: "Éduquer sur l'appropriation culturelle aide à prévenir les offenses futures."
                },
                badge: "courage"
            },
            {
                text: "Ne rien dire pour ne pas être vue comme \"trop sensible\"",
                feedback: {
                    icon: "⚠️",
                    text: "Tu n'es pas \"trop sensible\", tu as raison d'être offensée. L'appropriation culturelle réduit ta culture à un costume. Tu as le droit de le dire.",
                    message: "Être offensé·e par l'appropriation culturelle n'est pas être sensible, c'est légitime."
                },
                badge: null
            },
            {
                text: "Organiser une présentation éducative sur ta culture pour l'école",
                feedback: {
                    icon: "✅",
                    text: "Approche constructive excellente ! Transformer l'offense en opportunité d'éducation est puissant. Tu crées du changement positif.",
                    message: "L'éducation culturelle authentique combat les stéréotypes et l'appropriation."
                },
                badge: "solidarite"
            }
        ]
    },
    {
        title: "La discrimination au logement",
        text: "Tu visites des appartements mais dès que les propriétaires te voient, ils disent soudainement que c'est \"déjà loué\". Tu suspectes de la discrimination raciale.",
        choices: [
            {
                text: "Documenter chaque refus et contacter une association anti-discrimination",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! La discrimination au logement est illégale. Documenter crée un dossier. Les associations peuvent t'aider à agir légalement.",
                    message: "La discrimination au logement est illégale et doit être combattue."
                },
                badge: "courage"
            },
            {
                text: "Continuer à chercher sans rien dire",
                feedback: {
                    icon: "⚠️",
                    text: "Tu as le droit de signaler. Laisser faire la discrimination la perpétue. Des lois te protègent - utilise-les.",
                    message: "Signaler la discrimination protège tes droits et ceux des autres."
                },
                badge: null
            },
            {
                text: "Faire appel à quelqu'un de blanc pour visiter à ta place (testing)",
                feedback: {
                    icon: "✅",
                    text: "Stratégique ! Le testing (faire visiter par quelqu'un d'autre) crée des preuves solides de discrimination. C'est même utilisé légalement pour prouver le racisme.",
                    message: "Le testing est une méthode légale pour prouver la discrimination."
                },
                badge: "prudence"
            }
        ]
    },
    {
        title: "Le tokenisme au travail",
        text: "Dans ton stage, on te met toujours en avant pour les photos et la communication \"diversité\", mais tes idées ne sont jamais écoutées en réunion.",
        choices: [
            {
                text: "En parler ouvertement - tu ne veux pas être une vitrine",
                feedback: {
                    icon: "✅",
                    text: "Parfait ! Le tokenisme utilise ta présence pour l'image sans te donner de voix réelle. C'est du racisme déguisé en inclusion. Tu as raison de le nommer.",
                    message: "Le tokenisme n'est pas de l'inclusion, c'est de l'exploitation."
                },
                badge: "courage"
            },
            {
                text: "Accepter car \"au moins tu es visible\"",
                feedback: {
                    icon: "⚠️",
                    text: "La visibilité sans pouvoir ni voix n'est que de la décoration. Tu mérites d'être écoutée et valorisée pour tes compétences, pas ton image.",
                    message: "Tu mérites d'être valorisée pour tes compétences, pas comme symbole."
                },
                badge: null
            },
            {
                text: "Documenter et en parler aux RH",
                feedback: {
                    icon: "✅",
                    text: "Très professionnel ! Les RH doivent être au courant que leur \"diversité\" est superficielle. Documenter te protège si la situation empire.",
                    message: "Les RH ont la responsabilité de créer une vraie inclusion, pas juste une apparence."
                },
                badge: "communication"
            }
        ]
    },
    {
        title: "Le micro-agression quotidienne",
        text: "Quelqu'un touche constamment tes cheveux sans permission en disant qu'ils sont \"tellement exotiques\". Quand tu protestes, on te dit que tu \"exagères\".",
        choices: [
            {
                text: "Établir fermement tes limites physiques",
                feedback: {
                    icon: "✅",
                    text: "ABSOLUMENT ! Ton corps n'est pas un zoo tactile. Toucher les cheveux sans permission est une violation de ton espace personnel. Sois ferme.",
                    message: "Personne n'a le droit de toucher ton corps sans ton consentement explicite."
                },
                badge: "respect_soi"
            },
            {
                text: "Laisser faire pour \"garder la paix\"",
                feedback: {
                    icon: "❌",
                    text: "Laisser faire ne garde pas la paix, ça normalise le non-respect de ton corps. Tes limites physiques ne sont jamais négociables.",
                    message: "\"Garder la paix\" au prix de ton intégrité corporelle n'en vaut jamais la peine."
                },
                badge: null
            },
            {
                text: "Expliquer pourquoi c'est une micro-agression raciste",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Éduquer sur les micro-agressions peut créer de la prise de conscience. Traiter quelqu'un d'\"exotique\" est déshumanisant.",
                    message: "Les micro-agressions quotidiennes s'accumulent. Tu as le droit de les nommer."
                },
                badge: "communication"
            }
        ]
    },
    {
        title: "La relation interraciale jugée",
        text: "Tu es en couple avec quelqu'un d'une autre origine. Des membres de ta propre communauté critiquent ton choix, disant que tu \"trahis\" ta culture.",
        choices: [
            {
                text: "Affirmer que ton choix amoureux t'appartient",
                feedback: {
                    icon: "✅",
                    text: "Absolument ! Ton cœur n'a pas à obéir aux pressions communautaires. L'amour authentique transcende les frontières culturelles.",
                    message: "Tes choix amoureux n'appartiennent qu'à toi, pas à ta communauté."
                },
                badge: "authenticite"
            },
            {
                text: "Rompre pour satisfaire ta communauté",
                feedback: {
                    icon: "❌",
                    text: "Sacrifier ton bonheur pour satisfaire des attentes communautaires mène au ressentiment. Tu as le droit d'aimer qui tu veux.",
                    message: "Ton bonheur n'est pas négociable pour satisfaire les attentes des autres."
                },
                badge: null
            },
            {
                text: "Éduquer sur l'importance de l'amour au-delà des origines",
                feedback: {
                    icon: "✅",
                    text: "Belle approche ! Ouvrir le dialogue peut transformer les mentalités. L'amour interracial enrichit les cultures plutôt que de les trahir.",
                    message: "Les relations interculturelles enrichissent et unissent, elles ne trahissent pas."
                },
                badge: "communication"
            }
        ]
    },
    {
        title: "La police appelée sans raison",
        text: "Tu étudies dans un parc public. Quelqu'un appelle la police en disant que tu as l'air \"suspect\". La police arrive et te questionne agressivement.",
        choices: [
            {
                text: "Rester extrêmement calme, montrer ton ID étudiant et demander les badges",
                feedback: {
                    icon: "✅",
                    text: "Crucial ! Dans ces situations dangereuses, rester calme te protège. Montre ta coopération tout en notant les détails pour une plainte éventuelle.",
                    message: "Face à un profilage racial avec la police, la priorité est ta sécurité immédiate."
                },
                badge: "prudence"
            },
            {
                text: "Exprimer ta colère face à cette injustice évidente",
                feedback: {
                    icon: "⚠️",
                    text: "Ta colère est légitime, mais face à la police, l'escalade te met en danger. Reste calme maintenant, agis légalement après.",
                    message: "La sécurité d'abord, la justice après. Tu peux agir légalement une fois en sécurité."
                },
                badge: null
            },
            {
                text: "Filmer l'interaction et porter plainte pour discrimination",
                feedback: {
                    icon: "✅",
                    text: "Excellent si tu peux le faire en sécurité ! Filmer crée des preuves indéniables. Le profilage racial doit être documenté et combattu.",
                    message: "Documenter le profilage racial est puissant pour créer du changement."
                },
                badge: "courage"
            }
        ]
    },
    {
        title: "L'amie blanche qui ne comprend pas",
        text: "Ton amie blanche minimise constamment tes expériences de racisme, disant que tu es \"trop sensible\" et que \"ce n'est plus comme avant\".",
        choices: [
            {
                text: "Lui expliquer une dernière fois, puis prendre distance si elle ne comprend pas",
                feedback: {
                    icon: "✅",
                    text: "Sage ! Tu ne peux pas forcer quelqu'un à comprendre ton vécu. Après avoir expliqué, te protéger en prenant distance est sain.",
                    message: "Tu n'as pas à épuiser ton énergie à convaincre quelqu'un de la réalité de ton oppression."
                },
                badge: "respect_soi"
            },
            {
                text: "Arrêter de lui parler de tes expériences",
                feedback: {
                    icon: "⚠️",
                    text: "Te censurer pour garder une amie qui ne te valide pas est épuisant. Une vraie amie écoute et croit ton vécu. Tu mérites mieux.",
                    message: "Une amitié où tu dois cacher une part fondamentale de ton expérience n'est pas complète."
                },
                badge: null
            },
            {
                text: "Lui partager des ressources éducatives sur le racisme systémique",
                feedback: {
                    icon: "✅",
                    text: "Constructif ! Si tu as l'énergie, partager des ressources lui permet de s'éduquer sans que ce soit uniquement ton travail. Sa réaction te dira beaucoup.",
                    message: "Fournir des ressources partage la charge de l'éducation antiraciste."
                },
                badge: "communication"
            }
        ]
    },
    {
        title: "Le harcèlement raciste en ligne coordonné",
        text: "Suite à un post où tu parles de racisme, tu reçois des centaines de messages haineux, des menaces et des insultes racistes. C'est coordonné et accablant.",
        choices: [
            {
                text: "Tout bloquer/signaler et prendre une pause des réseaux sociaux",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Ta santé mentale passe avant. Les raids racistes sont traumatisants. Protège-toi, bloque, signale et prends soin de toi.",
                    message: "Face à un harcèlement coordonné, te protéger est la priorité absolue."
                },
                badge: "respect_soi"
            },
            {
                text: "Répondre à chacun pour te défendre",
                feedback: {
                    icon: "❌",
                    text: "Ne nourris pas les trolls ! Répondre donne de l'attention et t'épuise. Ils ne veulent pas de dialogue. Bloque, signale, protège-toi.",
                    message: "Les harceleurs racistes ne cherchent pas le dialogue. Ne gaspille pas ton énergie."
                },
                badge: null
            },
            {
                text: "Documenter tout et porter plainte pour cyberharcèlement raciste",
                feedback: {
                    icon: "✅",
                    text: "Puissant ! Le cyberharcèlement raciste coordonné est illégal. Documenter et porter plainte peut avoir des conséquences légales réelles.",
                    message: "Le cyberharcèlement raciste est un délit. La loi peut te protéger."
                },
                badge: "courage"
            }
        ]
    }
];

// Ajouter les scénarios supplémentaires pour Emma
if (scenarios.emma) {
    scenarios.emma.scenarios.push(...emmaAdditionalScenarios);
}

console.log('Scénarios étendus pour Emma ajoutés : ' + emmaAdditionalScenarios.length);
console.log('Tous les personnages ont maintenant 15 scénarios !');
