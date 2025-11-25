// Scénarios supplémentaires pour Sofia (10 scénarios additionnels)

const sofiaAdditionalScenarios = [
    {
        title: "Le flirt insistant en soirée étudiante",
        text: "En soirée, quelqu'un que tu trouves attirant te drague lourdement. Après plusieurs refus polis, il/elle continue à te toucher le bras, se coller à toi et minimise tes refus.",
        choices: [
            {
                text: "Être très directe et ferme - \"Non c'est non, arrête\"",
                feedback: {
                    icon: "✅",
                    text: "PARFAIT ! Quelqu'un qui ignore tes refus polis ne mérite pas la politesse. Être directe et ferme est nécessaire et totalement approprié.",
                    message: "Tu n'as jamais à rester polie face à quelqu'un qui ne respecte pas tes refus."
                },
                badge: "courage"
            },
            {
                text: "Rester polie malgré ton inconfort",
                feedback: {
                    icon: "❌",
                    text: "Cette personne ignore délibérément tes signaux. Rester polie ne fera qu'encourager ce comportement. Sois ferme ou demande de l'aide.",
                    message: "La politesse n'est pas due à quelqu'un qui ne respecte pas tes limites."
                },
                badge: null
            },
            {
                text: "Demander de l'aide à des amis ou à la sécurité",
                feedback: {
                    icon: "✅",
                    text: "Excellente stratégie ! Si quelqu'un ne respecte pas tes refus, demander de l'aide est intelligent et nécessaire. C'est du harcèlement.",
                    message: "Demander de l'aide face au harcèlement est toujours la bonne décision."
                },
                badge: "prudence"
            }
        ]
    },
    {
        title: "Le colocataire qui ramène des inconnus",
        text: "Ton colocataire ramène régulièrement des inconnus à l'appartement la nuit sans te prévenir. Tu ne te sens pas en sécurité, mais il/elle dit que tu \"exagères\".",
        choices: [
            {
                text: "Établir des règles claires de colocation",
                feedback: {
                    icon: "✅",
                    text: "Parfait ! Ton sentiment de sécurité chez toi n'est PAS négociable. Des règles de colocation doivent être établies et respectées.",
                    message: "Tu as le droit absolu de te sentir en sécurité chez toi."
                },
                badge: "communication"
            },
            {
                text: "Ne rien dire pour éviter les conflits",
                feedback: {
                    icon: "⚠️",
                    text: "Ton sentiment de sécurité chez toi est fondamental. Rester silencieuse ne fera qu'empirer la situation. Parle ou cherche une autre colocation.",
                    message: "Se sentir unsafe chez soi n'est pas vivable. Tes limites doivent être respectées."
                },
                badge: null
            },
            {
                text: "Chercher une autre colocation si aucun accord n'est possible",
                feedback: {
                    icon: "✅",
                    text: "Sage décision ! Si ton colocataire refuse de respecter ton besoin de sécurité, partir est la meilleure option pour ton bien-être.",
                    message: "Choisir un environnement où tu te sens en sécurité est toujours prioritaire."
                },
                badge: "respect_soi"
            }
        ]
    },
    {
        title: "Le professeur qui fait du favoritisme",
        text: "Un professeur te propose des \"sessions privées\" pour améliorer tes notes. Ses messages deviennent de plus en plus personnels et moins professionnels.",
        choices: [
            {
                text: "Refuser et garder uniquement les échanges officiels",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Un enseignant doit maintenir des limites professionnelles strictes. Les messages personnels sont un signal d'alarme.",
                    message: "Les relations professeur-élève doivent rester strictement professionnelles."
                },
                badge: "prudence"
            },
            {
                text: "Accepter pour ne pas affecter tes notes",
                feedback: {
                    icon: "❌",
                    text: "ATTENTION ! Utiliser les notes comme pression est un abus de pouvoir. Signale ce comportement immédiatement à l'administration.",
                    message: "Un professeur qui conditionne tes notes à des faveurs personnelles abuse de son pouvoir."
                },
                badge: null
            },
            {
                text: "Documenter les messages et signaler à l'administration",
                feedback: {
                    icon: "✅",
                    text: "PARFAIT ! C'est exactement ce qu'il faut faire. Tu te protèges et tu protèges potentiellement d'autres étudiantes. C'est courageux.",
                    message: "Signaler un abus de pouvoir académique protège tout le monde."
                },
                badge: "courage"
            }
        ]
    },
    {
        title: "Le groupe de projet toxique",
        text: "Dans ton groupe de projet universitaire, un membre masculin coupe systématiquement la parole aux filles, s'attribue leurs idées et les condescend.",
        choices: [
            {
                text: "Le confronter directement sur son comportement sexiste",
                feedback: {
                    icon: "✅",
                    text: "Bravo ! Nommer le sexisme quand on le voit est important. Beaucoup de gens ne réalisent pas leurs comportements jusqu'à ce qu'on le leur dise.",
                    message: "Appeler le sexisme par son nom est le premier pas vers le changement."
                },
                badge: "courage"
            },
            {
                text: "Laisser faire pour terminer le projet sans conflit",
                feedback: {
                    icon: "⚠️",
                    text: "Accepter le sexisme pour éviter le conflit perpétue ce comportement. Tu mérites d'être entendue et créditée pour ton travail.",
                    message: "Tolérer le sexisme ne fait qu'encourager ce comportement."
                },
                badge: null
            },
            {
                text: "En parler au professeur responsable du projet",
                feedback: {
                    icon: "✅",
                    text: "Excellente approche ! Le professeur doit être au courant pour évaluer équitablement et potentiellement intervenir. C'est ton droit.",
                    message: "Les professeurs doivent savoir si la dynamique de groupe est dysfonctionnelle."
                },
                badge: "communication"
            }
        ]
    },
    {
        title: "Le harcèlement de rue",
        text: "En rentrant de cours, un homme te suit en faisant des commentaires sur ton corps. Tu accélères mais il continue à te suivre sur plusieurs rues.",
        choices: [
            {
                text: "Entrer dans un commerce et demander de l'aide",
                feedback: {
                    icon: "✅",
                    text: "Excellente réaction de sécurité ! Les commerces sont des lieux sûrs où demander de l'aide. Ta sécurité passe avant tout.",
                    message: "Chercher un lieu sûr et demander de l'aide est toujours la bonne décision."
                },
                badge: "prudence"
            },
            {
                text: "L'ignorer et espérer qu'il arrête",
                feedback: {
                    icon: "⚠️",
                    text: "Quelqu'un qui te suit sur plusieurs rues ne va pas simplement arrêter. C'est du harcèlement inquiétant. Entre quelque part et appelle quelqu'un.",
                    message: "Le harcèlement de rue qui persiste est une menace réelle."
                },
                badge: null
            },
            {
                text: "Appeler une personne de confiance et décrire ta localisation",
                feedback: {
                    icon: "✅",
                    text: "Très intelligent ! Avoir quelqu'un au téléphone qui sait où tu es est une excellente mesure de sécurité. N'hésite pas à appeler le 17 si nécessaire.",
                    message: "Appeler quelqu'un pendant un harcèlement te protège et crée un témoin."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "L'opportunité professionnelle ambiguë",
        text: "Lors d'un événement networking, un homme influent dans ton domaine te propose un \"dîner privé\" pour \"discuter d'opportunités de carrière\". Le contexte te semble ambigu.",
        choices: [
            {
                text: "Proposer un café dans un lieu public à la place",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Un vrai professionnel comprendra et acceptera. Proposer un contexte professionnel clair protège tes limites.",
                    message: "Les opportunités professionnelles légitimes n'exigent pas d'intimité."
                },
                badge: "compromis"
            },
            {
                text: "Accepter le dîner pour ne pas manquer l'opportunité",
                feedback: {
                    icon: "⚠️",
                    text: "Si quelqu'un mélange le professionnel et le personnel dès le début, c'est un signal d'alarme. Observe comment il réagit à une proposition plus professionnelle.",
                    message: "Les vraies opportunités professionnelles respectent les limites."
                },
                badge: null
            },
            {
                text: "Demander à rencontrer dans son bureau pendant les heures de travail",
                feedback: {
                    icon: "✅",
                    text: "Parfait ! C'est la proposition la plus professionnelle. Sa réaction à cette suggestion te dira beaucoup sur ses vraies intentions.",
                    message: "Un contexte professionnel clair protège contre les situations ambiguës."
                },
                badge: "prudence"
            }
        ]
    },
    {
        title: "Le revenge porn menacé",
        text: "Ton ex menace de partager des photos intimes de toi si tu ne reviens pas avec lui. Il dit que tu as \"détruit sa vie\" en partant.",
        choices: [
            {
                text: "Refuser, documenter les menaces et contacter immédiatement la police",
                feedback: {
                    icon: "✅",
                    text: "PARFAIT ! C'est du chantage et de la menace de revenge porn - deux crimes graves. La police prend ça très au sérieux. Agis vite.",
                    message: "Le revenge porn et le chantage sont des crimes graves. Contacte immédiatement la police."
                },
                badge: "courage"
            },
            {
                text: "Céder à ses demandes par peur",
                feedback: {
                    icon: "❌",
                    text: "NE CÈDE PAS au chantage ! Ça ne s'arrêtera jamais. C'est un CRIME. Va immédiatement à la police avec les preuves. Tu n'es pas seule.",
                    message: "Céder au chantage ne l'arrête jamais. C'est un crime qui doit être signalé."
                },
                badge: null
            },
            {
                text: "En parler à tes parents/amis proches ET à la police",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Tu as besoin de soutien ET d'action légale. C'est un crime sérieux. Ton entourage et la police peuvent te protéger.",
                    message: "Face au revenge porn, tu as besoin à la fois de soutien émotionnel et d'action légale."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "La drogue à une fête",
        text: "À une fête, tu remarques que quelqu'un a mis quelque chose dans le verre d'une fille qui ne l'a pas vu. Elle s'apprête à boire.",
        choices: [
            {
                text: "Intervenir immédiatement et l'empêcher de boire",
                feedback: {
                    icon: "✅",
                    text: "HÉROÏQUE ! Tu viens potentiellement de lui sauver la vie ou de prévenir une agression. C'est exactement ce qu'il faut faire.",
                    message: "Intervenir quand tu vois quelqu'un droguer un verre peut sauver une vie."
                },
                badge: "courage"
            },
            {
                text: "Ne rien faire, ce ne sont pas tes affaires",
                feedback: {
                    icon: "❌",
                    text: "Quelqu'un est en danger d'être droguée et potentiellement agressée. Ton inaction la met en danger mortel. INTERVIENS immédiatement.",
                    message: "Face à une tentative d'empoisonnement/agression, le silence est complice."
                },
                badge: null
            },
            {
                text: "Alerter la sécurité et identifier la personne",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Alerter la sécurité ET protéger la victime est parfait. Cette personne doit être arrêtée avant de blesser quelqu'un.",
                    message: "Alerter la sécurité face à une tentative de drogue est crucial."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "Le propriétaire envahissant",
        text: "Ton propriétaire entre dans ton appartement sans prévenir \"pour vérifier des choses\". Parfois il reste longtemps et fait des commentaires sur ta vie privée.",
        choices: [
            {
                text: "Lui rappeler ses obligations légales - il doit prévenir 24h avant",
                feedback: {
                    icon: "✅",
                    text: "Parfait ! La loi est claire : un propriétaire doit prévenir 24h à l'avance sauf urgence. C'est ton domicile privé et c'est illégal de sa part.",
                    message: "Un propriétaire n'a pas le droit d'entrer sans préavis. C'est la loi."
                },
                badge: "communication"
            },
            {
                text: "Laisser faire pour ne pas avoir de problèmes",
                feedback: {
                    icon: "⚠️",
                    text: "C'est illégal et violant. Si tu le laisses faire, ça va empirer. Rappelle-lui la loi écrite et change les serrures si nécessaire.",
                    message: "Tolérer la violation de ton domicile ne fera qu'encourager ce comportement."
                },
                badge: null
            },
            {
                text: "Documenter les intrusions et contacter une association de locataires",
                feedback: {
                    icon: "✅",
                    text: "Très sage ! Les associations de locataires peuvent t'aider à faire respecter tes droits. Documente tout pour avoir des preuves.",
                    message: "Les associations de locataires existent pour protéger tes droits."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "Le date qui tourne mal",
        text: "À un premier rendez-vous, la personne boit beaucoup, devient insistante physiquement et refuse que tu partes. Tu te sens piégée au restaurant.",
        choices: [
            {
                text: "Partir immédiatement, inventer une urgence si nécessaire",
                feedback: {
                    icon: "✅",
                    text: "PARFAIT ! Quand tu te sens en danger ou piégée, partir est toujours la priorité. Tu ne dois rien à cette personne.",
                    message: "Tu as toujours le droit de partir d'un rendez-vous, à tout moment, sans justification."
                },
                badge: "instinct"
            },
            {
                text: "Rester par politesse jusqu'à la fin du repas",
                feedback: {
                    icon: "❌",
                    text: "DANGER ! Quelqu'un qui te piège et refuse de te laisser partir est dangereux. Pars immédiatement, demande de l'aide au personnel si nécessaire.",
                    message: "La politesse ne vaut jamais le risque pour ta sécurité."
                },
                badge: null
            },
            {
                text: "Demander discrètement de l'aide au personnel du restaurant",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Le personnel de restaurant est souvent formé pour ces situations. Ils peuvent t'aider à partir en sécurité.",
                    message: "Le personnel de restaurant peut t'aider discrètement à quitter une situation inconfortable."
                },
                badge: "prudence"
            }
        ]
    }
];

// Scénarios supplémentaires pour Alex (10 scénarios additionnels)

const alexAdditionalScenarios = [
    {
        title: "Le deadname répété",
        text: "Malgré tes demandes répétées, un enseignant continue d'utiliser ton ancien prénom (deadname) en classe. Il dit qu'il \"oublie toujours\".",
        choices: [
            {
                text: "En parler à la direction - c'est du non-respect délibéré",
                feedback: {
                    icon: "✅",
                    text: "Absolument ! Après plusieurs rappels, c'est clairement délibéré. C'est du non-respect et potentiellement du harcèlement. La direction doit intervenir.",
                    message: "Utiliser délibérément le deadname de quelqu'un est une forme de harcèlement."
                },
                badge: "courage"
            },
            {
                text: "Laisser tomber pour éviter les conflits",
                feedback: {
                    icon: "⚠️",
                    text: "Ton identité et ton prénom méritent d'être respectés. C'est une question de dignité basique. Ne laisse pas quelqu'un te manquer de respect délibérément.",
                    message: "Respecter l'identité de quelqu'un, c'est respecter son humanité."
                },
                badge: null
            },
            {
                text: "Le corriger à chaque fois publiquement et fermement",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Maintenir tes limites publiquement montre que ce n'est pas acceptable. Tu éduques aussi les autres élèves sur le respect.",
                    message: "Corriger publiquement le non-respect t'affirme et éduque les autres."
                },
                badge: "respect_soi"
            }
        ]
    },
    {
        title: "L'outing forcé en famille",
        text: "Un membre de ta famille proche menace de révéler ton identité de genre ou ton orientation à toute la famille si tu ne changes pas de comportement.",
        choices: [
            {
                text: "Refuser le chantage et en parler à un adulte de confiance",
                feedback: {
                    icon: "✅",
                    text: "PARFAIT ! C'est du chantage, qui est inacceptable même en famille. Parler à un adulte de confiance peut te protéger.",
                    message: "Le chantage familial n'est pas de l'amour, c'est de l'abus."
                },
                badge: "courage"
            },
            {
                text: "Céder pour éviter l'outing",
                feedback: {
                    icon: "❌",
                    text: "Céder au chantage ne l'arrêtera pas. Tu as le droit de contrôler ton propre coming out. Demande de l'aide à des adultes de confiance ou des associations.",
                    message: "Personne n'a le droit de décider pour toi quand et comment tu partages ton identité."
                },
                badge: null
            },
            {
                text: "Prendre les devants et faire ton coming out à tes conditions",
                feedback: {
                    icon: "✅",
                    text: "Courageux ! Reprendre le contrôle de ton narratif est puissant. Fais-le avec le soutien de personnes qui t'acceptent et à ton rythme.",
                    message: "Ton coming out t'appartient. Personne ne peut te le voler."
                },
                badge: "authenticite"
            }
        ]
    },
    {
        title: "Le vestiaire inconfortable",
        text: "À la piscine scolaire, tu dois utiliser un vestiaire qui ne correspond pas à ton identité de genre. Cela te met profondément mal à l'aise mais l'école refuse d'accommoder.",
        choices: [
            {
                text: "Demander à tes parents de contacter l'école formellement",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Les écoles ont l'obligation légale d'accommoder les élèves trans. Tes parents peuvent faire pression et citer les lois anti-discrimination.",
                    message: "Tu as le droit légal à des accommodations pour ton identité de genre."
                },
                badge: "sagesse"
            },
            {
                text: "Endurer en silence pour ne pas faire de vagues",
                feedback: {
                    icon: "⚠️",
                    text: "Tu ne devrais pas avoir à endurer une situation qui viole ta dignité. C'est discriminatoire. Demande de l'aide pour faire valoir tes droits.",
                    message: "Tolérer la discrimination ne la fait pas disparaître, elle l'encourage."
                },
                badge: null
            },
            {
                text: "Contacter une association LGBTQ+ pour avoir du soutien juridique",
                feedback: {
                    icon: "✅",
                    text: "Très intelligent ! Les associations LGBTQ+ ont l'expérience et les ressources juridiques pour t'aider. Tu n'es pas seul·e.",
                    message: "Les associations LGBTQ+ peuvent t'aider à faire respecter tes droits."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "La thérapie de conversion suggérée",
        text: "Un membre de ta famille suggère une \"thérapie\" pour \"corriger\" ton orientation ou identité de genre. Il dit que c'est \"pour ton bien\".",
        choices: [
            {
                text: "Refuser catégoriquement - les thérapies de conversion sont illégales et dangereuses",
                feedback: {
                    icon: "✅",
                    text: "ABSOLUMENT ! Les thérapies de conversion sont illégales dans de nombreux pays car elles sont psychologiquement dévastatrices. Tu n'as rien à \"corriger\".",
                    message: "Les thérapies de conversion sont de la torture psychologique. Elles sont illégales."
                },
                badge: "respect_soi"
            },
            {
                text: "Y aller pour faire plaisir à ta famille",
                feedback: {
                    icon: "❌",
                    text: "NON ! Les thérapies de conversion causent des traumatismes graves, dépressions et pensées suicidaires. Tu es parfait·e comme tu es. Demande de l'aide.",
                    message: "Ton identité n'est pas quelque chose à corriger. Tu es valide tel·le que tu es."
                },
                badge: null
            },
            {
                text: "Contacter une ligne d'aide LGBTQ+ immédiatement",
                feedback: {
                    icon: "✅",
                    text: "PARFAIT ! Les lignes d'aide peuvent te conseiller, te protéger et t'orienter vers des ressources. Tu as besoin de soutien maintenant.",
                    message: "Face à une menace de thérapie de conversion, demande de l'aide immédiatement."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "Le harcèlement dans les toilettes",
        text: "Tu utilises les toilettes correspondant à ton identité de genre et d'autres élèves te harcèlent, prennent des photos et menacent de les partager.",
        choices: [
            {
                text: "Signaler immédiatement à l'administration - c'est du harcèlement grave",
                feedback: {
                    icon: "✅",
                    text: "ABSOLUMENT ! C'est du harcèlement, de la violation de vie privée et potentiellement illégal. L'école doit agir immédiatement pour te protéger.",
                    message: "Le harcèlement dans les toilettes est une violation grave qui doit être signalée."
                },
                badge: "courage"
            },
            {
                text: "Arrêter d'utiliser ces toilettes pour éviter les problèmes",
                feedback: {
                    icon: "⚠️",
                    text: "Tu as le DROIT d'utiliser les toilettes correspondant à ton identité. Ce sont eux qui doivent arrêter, pas toi. Signale ce harcèlement.",
                    message: "Tu ne dois jamais céder face au harcèlement. Tes droits doivent être protégés."
                },
                badge: null
            },
            {
                text: "Documenter tout et contacter une association de défense des droits LGBTQ+",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Documenter crée des preuves. Les associations peuvent t'aider à faire respecter tes droits et à tenir l'école responsable.",
                    message: "Documenter le harcèlement et chercher de l'aide juridique te protège."
                },
                badge: "prudence"
            }
        ]
    },
    {
        title: "Le refus de soins médicaux",
        text: "Un médecin refuse de te traiter et fait des commentaires déplacés sur ton identité de genre. Il dit qu'il \"ne comprend pas ces choses-là\".",
        choices: [
            {
                text: "Partir et signaler ce médecin à l'ordre des médecins",
                feedback: {
                    icon: "✅",
                    text: "PARFAIT ! Refuser des soins en raison de l'identité de genre est de la discrimination médicale et viole le code de déontologie. Il doit être signalé.",
                    message: "Les médecins n'ont pas le droit de refuser des soins en raison de ton identité."
                },
                badge: "courage"
            },
            {
                text: "Accepter ses commentaires pour être soigné·e",
                feedback: {
                    icon: "⚠️",
                    text: "Tu mérites des soins respectueux. Un médecin qui te discrimine ne te donnera pas de bons soins. Trouve un médecin compétent et respectueux.",
                    message: "Tu mérites des soins médicaux respectueux. Ne tolère pas la discrimination."
                },
                badge: null
            },
            {
                text: "Trouver un médecin formé aux questions LGBTQ+",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Il existe des médecins formés et respectueux. Tu mérites des soins de qualité dans un environnement respectueux.",
                    message: "Tu as le droit à des soins médicaux compétents et respectueux de ton identité."
                },
                badge: "respect_soi"
            }
        ]
    },
    {
        title: "Le questionnaire invasif",
        text: "Des camarades de classe te posent constamment des questions intrusives sur ton corps, tes opérations, ta vie intime. Ils disent qu'ils sont \"juste curieux\".",
        choices: [
            {
                text: "Poser tes limites - ta vie privée n'est pas un cours d'éducation",
                feedback: {
                    icon: "✅",
                    text: "Parfait ! Tu n'es pas Google et tu n'as pas à éduquer tout le monde. Tes limites sur ta vie privée sont légitimes.",
                    message: "Tu n'as aucune obligation d'éduquer les autres sur des aspects intimes de ta vie."
                },
                badge: "respect_soi"
            },
            {
                text: "Répondre à toutes les questions pour les éduquer",
                feedback: {
                    icon: "⚠️",
                    text: "C'est gentil de vouloir éduquer, mais tu n'es pas obligé·e. Si ça te met mal à l'aise, tu peux dire non. Tes limites sont valides.",
                    message: "Éduquer est un choix, pas une obligation. Tes limites passent avant."
                },
                badge: null
            },
            {
                text: "Les rediriger vers des ressources éducatives en ligne",
                feedback: {
                    icon: "✅",
                    text: "Excellent compromis ! Tu montres une volonté d'aider tout en préservant ta vie privée. C'est une approche mature et saine.",
                    message: "Rediriger vers des ressources préserve ta vie privée tout en aidant."
                },
                badge: "communication"
            }
        ]
    },
    {
        title: "L'exclusion des espaces genrés",
        text: "À une soirée, il y a des activités \"filles\" et \"garçons\" séparées. L'organisateur·ice ne sait pas où te placer et suggère que tu ne participes pas.",
        choices: [
            {
                text: "Exprimer que c'est discriminatoire et participer où tu te sens à l'aise",
                feedback: {
                    icon: "✅",
                    text: "Absolument ! Les activités genrées binaires sont dépassées et excluantes. Tu as le droit de participer où tu te sens bien.",
                    message: "Tu as le droit d'exister dans les espaces qui correspondent à ton identité."
                },
                badge: "courage"
            },
            {
                text: "Partir de la soirée sans rien dire",
                feedback: {
                    icon: "⚠️",
                    text: "Partir te protège émotionnellement, mais exprimer le problème pourrait éduquer l'organisateur pour les prochaines fois. Ton choix est valide quand même.",
                    message: "Te protéger est valide, mais exprimer le problème peut créer du changement."
                },
                badge: null
            },
            {
                text: "Suggérer des activités non-genrées pour tout le monde",
                feedback: {
                    icon: "✅",
                    text: "Excellent! Tu proposes une solution inclusive qui bénéficie à tout le monde, pas juste toi. C'est du leadership positif.",
                    message: "Proposer l'inclusivité bénéficie à tout le monde, pas seulement aux personnes trans/non-binaires."
                },
                badge: "solidarite"
            }
        ]
    },
    {
        title: "Le parent qui refuse les pronoms",
        text: "Un de tes parents refuse catégoriquement d'utiliser tes pronoms corrects. Il/Elle dit que c'est \"une mode\" et que tu \"vas revenir à la raison\".",
        choices: [
            {
                text: "Établir une conséquence - limiter le contact tant que tes pronoms ne sont pas respectés",
                feedback: {
                    icon: "✅",
                    text: "Courageux ! Établir des conséquences pour le non-respect est sain. Ton identité n'est pas négociable, même avec tes parents.",
                    message: "Tu as le droit de te protéger, même si ça signifie prendre distance de ta famille."
                },
                badge: "respect_soi"
            },
            {
                text: "Continuer à espérer qu'il/elle change avec le temps",
                feedback: {
                    icon: "⚠️",
                    text: "L'espoir est bien, mais sans conséquences, certains parents ne changent jamais. Tu mérites le respect maintenant, pas \"un jour peut-être\".",
                    message: "Tu mérites le respect aujourd'hui, pas dans un futur hypothétique."
                },
                badge: null
            },
            {
                text: "Trouver une thérapie familiale avec un thérapeute formé aux questions LGBTQ+",
                feedback: {
                    icon: "✅",
                    text: "Excellente approche ! Un thérapeute formé peut aider à éduquer ta famille et faciliter la communication. C'est très mature de ta part.",
                    message: "La thérapie familiale avec un pro formé LGBTQ+ peut reconstruire les ponts."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "Le rejet par les ami·e·s d'enfance",
        text: "Après ton coming out, tes ami·e·s d'enfance deviennent distant·e·s et finissent par t'exclure. Ils/Elles disent que tu as \"changé\" et qu'ils/elles ne te reconnaissent plus.",
        choices: [
            {
                text: "Accepter la perte et chercher de nouvelles amitiés authentiques",
                feedback: {
                    icon: "✅",
                    text: "Douloureux mais sage. Les ami·e·s qui ne t'acceptent pas authentiquement ne sont pas de vrai·e·s ami·e·s. Tu mérites des personnes qui t'aiment tel·le que tu es.",
                    message: "Les vraies amitiés survivent et s'épanouissent dans l'authenticité."
                },
                badge: "respect_soi"
            },
            {
                text: "Cacher à nouveau ton identité pour les récupérer",
                feedback: {
                    icon: "❌",
                    text: "NON ! Te cacher pour être accepté·e te détruit de l'intérieur. Tu mérites des ami·e·s qui t'aiment pour qui tu es vraiment.",
                    message: "L'acceptation conditionnelle n'est pas de l'amitié. Tu mérites mieux."
                },
                badge: null
            },
            {
                text: "Leur laisser du temps tout en construisant de nouvelles connexions",
                feedback: {
                    icon: "✅",
                    text: "Équilibré et mature. Certaines personnes ont besoin de temps. Pendant ce temps, tu continues à vivre authentiquement et à créer de nouvelles connexions.",
                    message: "Laisser une porte ouverte tout en avançant est un bon compromis."
                },
                badge: "sagesse"
            }
        ]
    }
];

// Ajouter les scénarios supplémentaires
if (scenarios.sofia) {
    scenarios.sofia.scenarios.push(...sofiaAdditionalScenarios);
}
if (scenarios.alex) {
    scenarios.alex.scenarios.push(...alexAdditionalScenarios);
}

console.log('Scénarios étendus pour Sofia et Alex ajoutés');
