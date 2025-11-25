// Scénarios supplémentaires pour Malik, Sofia, Alex et Emma (10 scénarios additionnels pour chacun)

const malikAdditionalScenarios = [
    {
        title: "Le bizutage au club",
        text: "Les anciens du club sportif organisent un \"bizutage\" pour les nouveaux. Ils disent que c'est \"la tradition\" et que tout le monde le fait. Les épreuves incluent des humiliations publiques.",
        choices: [
            {
                text: "Refuser de participer - les traditions toxiques doivent changer",
                feedback: {
                    icon: "✅",
                    text: "PARFAIT ! Le bizutage est illégal et dangereux, qu'il soit \"traditionnel\" ou non. Tu as le courage de briser un cycle toxique.",
                    message: "Les vraies traditions honorent, elles n'humilient pas."
                },
                badge: "courage"
            },
            {
                text: "Participer pour être accepté par l'équipe",
                feedback: {
                    icon: "❌",
                    text: "Le bizutage est illégal et psychologiquement dommageable. L'acceptation obtenue par l'humiliation n'est pas du respect. Signale ces pratiques.",
                    message: "Aucune équipe ne vaut qu'on subisse des humiliations."
                },
                badge: null
            },
            {
                text: "Signaler à la direction et encourager d'autres à refuser",
                feedback: {
                    icon: "✅",
                    text: "Excellent leadership ! En signalant et en encourageant d'autres à refuser, tu protèges tout le monde. C'est du vrai courage.",
                    message: "Changer une culture toxique demande du courage, mais tu protèges les futurs membres."
                },
                badge: "solidarite"
            }
        ]
    },
    {
        title: "La rumeur sur un coéquipier",
        text: "Une rumeur circule sur l'orientation sexuelle d'un coéquipier. Certains joueurs commencent à l'éviter ou à faire des blagues déplacées. On te demande ton avis.",
        choices: [
            {
                text: "Défendre ton coéquipier et dénoncer l'homophobie",
                feedback: {
                    icon: "✅",
                    text: "Bravo pour ton courage ! L'homophobie n'a pas sa place nulle part. Défendre les autres contre la discrimination est un vrai signe de caractère.",
                    message: "Rester silencieux face à la discrimination, c'est être complice."
                },
                badge: "solidarite"
            },
            {
                text: "Ne rien dire pour rester neutre",
                feedback: {
                    icon: "⚠️",
                    text: "La neutralité face à l'intimidation aide l'agresseur, pas la victime. Ton silence est interprété comme un accord. C'est le moment de te positionner.",
                    message: "Face à l'injustice, la neutralité aide toujours l'oppresseur."
                },
                badge: null
            },
            {
                text: "Participer aux blagues pour ne pas être exclu",
                feedback: {
                    icon: "❌",
                    text: "Participer à l'homophobie pour être accepté sacrifie tes valeurs et blesse quelqu'un. Ce n'est jamais acceptable.",
                    message: "L'acceptation qui demande de blesser les autres n'en vaut jamais la peine."
                },
                badge: null
            }
        ]
    },
    {
        title: "Le dopage proposé",
        text: "Un coéquipier plus âgé te propose des \"compléments\" pour améliorer tes performances. Il dit que \"tout le monde le fait\" et que tu as besoin d'un \"coup de pouce\" pour progresser.",
        choices: [
            {
                text: "Refuser catégoriquement - ta santé n'est pas négociable",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Le dopage met ta santé en danger et est illégal. Les vrais champions gagnent par le travail, pas par les substances.",
                    message: "Ta santé et ton intégrité valent plus que n'importe quelle victoire."
                },
                badge: "authenticite"
            },
            {
                text: "Accepter pour améliorer tes performances",
                feedback: {
                    icon: "❌",
                    text: "DANGER ! Le dopage a des effets secondaires graves et peut ruiner ta santé. C'est aussi illégal et peut détruire ta carrière sportive.",
                    message: "Les substances améliorant la performance sont dangereuses et illégales."
                },
                badge: null
            },
            {
                text: "Refuser et signaler à l'entraîneur",
                feedback: {
                    icon: "✅",
                    text: "Très courageux ! En signalant, tu te protèges et tu protèges les autres. Le dopage dans le sport doit être combattu.",
                    message: "Signaler le dopage protège tous les athlètes."
                },
                badge: "courage"
            }
        ]
    },
    {
        title: "Le groupe qui exclut",
        text: "Tes amis ont créé un groupe de discussion privé et excluent délibérément un garçon de votre bande. Ils disent qu'il est \"trop bizarre\" et te demandent de ne plus lui parler.",
        choices: [
            {
                text: "Refuser de l'exclure et continuer à lui parler",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! Exclure quelqu'un délibérément est une forme de harcèlement. Tu montres que ta loyauté ne se achète pas par la cruauté envers d'autres.",
                    message: "La vraie amitié ne demande jamais d'exclure ou de blesser quelqu'un."
                },
                badge: "solidarite"
            },
            {
                text: "Suivre le groupe pour rester accepté",
                feedback: {
                    icon: "❌",
                    text: "L'exclusion sociale est une forme de harcèlement qui cause des dommages réels. En y participant, tu deviens complice de cette cruauté.",
                    message: "Participer à l'exclusion sociale est une forme de harcèlement."
                },
                badge: null
            },
            {
                text: "Confronter tes amis sur leur comportement",
                feedback: {
                    icon: "✅",
                    text: "Très courageux ! Confronter tes amis sur un comportement toxique peut changer la dynamique. Tu montres du leadership moral.",
                    message: "Confronter ses amis sur un comportement toxique est un signe de maturité."
                },
                badge: "courage"
            }
        ]
    },
    {
        title: "Le harcèlement en ligne d'un adversaire",
        text: "Après un match tendu, tes coéquipiers créent un compte fake pour harceler un joueur de l'équipe adverse sur les réseaux. Ils trouvent ça drôle et te montrent les messages.",
        choices: [
            {
                text: "Leur dire d'arrêter - c'est du cyberharcèlement",
                feedback: {
                    icon: "✅",
                    text: "Parfait ! Le cyberharcèlement est un délit qui peut avoir des conséquences graves. Ce n'est jamais drôle et peut sérieusement blesser quelqu'un.",
                    message: "Le cyberharcèlement n'est jamais une blague. C'est un délit."
                },
                badge: "courage"
            },
            {
                text: "Rire avec eux pour ne pas être leur prochaine cible",
                feedback: {
                    icon: "❌",
                    text: "Participer par peur fait de toi un complice. Le harcèlement en ligne peut avoir des conséquences tragiques. Tu dois le signaler.",
                    message: "La peur ne justifie jamais de participer au harcèlement."
                },
                badge: null
            },
            {
                text: "Signaler le compte et en parler à un adulte",
                feedback: {
                    icon: "✅",
                    text: "Excellent réflexe ! Le cyberharcèlement doit être signalé. Tu protèges la victime et tu arrêtes un comportement illégal.",
                    message: "Signaler le cyberharcèlement peut littéralement sauver une vie."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "La compétition malsaine",
        text: "Un ami d'enfance est devenu obsessionnellement compétitif avec toi, au point de saboter tes efforts et de répandre des rumeurs pour te déstabiliser avant les matchs.",
        choices: [
            {
                text: "Confronter directement et poser des limites claires",
                feedback: {
                    icon: "✅",
                    text: "Excellent ! La compétition saine pousse à s'améliorer mutuellement. Le sabotage et les rumeurs dépassent largement les limites acceptables.",
                    message: "La vraie compétition élève les deux personnes, elle ne sabote pas."
                },
                badge: "communication"
            },
            {
                text: "Répondre en le sabotant aussi",
                feedback: {
                    icon: "❌",
                    text: "Répondre au toxique par le toxique ne fait qu'empirer la situation. Tu deviens ce que tu combats. Choisis le chemin honorable.",
                    message: "Répondre à la toxicité par la toxicité ne résout rien."
                },
                badge: null
            },
            {
                text: "Prendre de la distance de cette amitié devenue toxique",
                feedback: {
                    icon: "✅",
                    text: "Sage décision ! Certaines amitiés deviennent toxiques avec le temps. Te protéger en prenant distance est sain et nécessaire.",
                    message: "Reconnaître qu'une amitié est devenue toxique et s'éloigner est mature."
                },
                badge: "respect_soi"
            }
        ]
    },
    {
        title: "L'entraîneur qui pousse trop loin",
        text: "Ton entraîneur te pousse à t'entraîner malgré une blessure douloureuse. Il dit que \"la douleur est temporaire\" et que tu \"abandonnes\" si tu arrêtes.",
        choices: [
            {
                text: "Refuser et consulter un médecin",
                feedback: {
                    icon: "✅",
                    text: "PARFAIT ! Pousser à travers une blessure peut causer des dommages permanents. Ta santé à long terme est plus importante qu'un match.",
                    message: "Ignorer une blessure par fierté peut ruiner ton corps pour toujours."
                },
                badge: "prudence"
            },
            {
                text: "Continuer malgré la douleur pour prouver ta détermination",
                feedback: {
                    icon: "❌",
                    text: "DANGER ! Aggraver une blessure peut mettre fin à ta carrière sportive. Un bon entraîneur protège ses athlètes, il ne les met pas en danger.",
                    message: "La vraie force, c'est savoir quand s'arrêter pour protéger son corps."
                },
                badge: null
            },
            {
                text: "En parler à tes parents et changer d'entraîneur si nécessaire",
                feedback: {
                    icon: "✅",
                    text: "Très sage ! Un entraîneur qui met ta santé en danger n'est pas un bon entraîneur. Tes parents peuvent t'aider à trouver quelqu'un de mieux.",
                    message: "Un bon entraîneur place toujours la santé de l'athlète en priorité."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "Le mensconge sur l'âge",
        text: "Pour entrer dans une boîte de nuit avec tes amis plus âgés, ils te suggèrent de mentir sur ton âge. Ils ont même un faux document d'identité à te prêter.",
        choices: [
            {
                text: "Refuser - utiliser un faux document est illégal",
                feedback: {
                    icon: "✅",
                    text: "Excellent jugement ! Utiliser une fausse identité est un délit qui peut avoir des conséquences légales sérieuses. Ce n'est pas un risque à prendre.",
                    message: "Utiliser un faux document d'identité est un crime avec des conséquences réelles."
                },
                badge: "prudence"
            },
            {
                text: "Accepter pour ne pas manquer la soirée",
                feedback: {
                    icon: "❌",
                    text: "C'est un DÉLIT. Si tu te fais prendre, tu auras un casier judiciaire. Aucune soirée ne vaut ce risque pour ton avenir.",
                    message: "Un casier judiciaire peut affecter ton avenir pendant des années."
                },
                badge: null
            },
            {
                text: "Proposer une alternative adaptée à ton âge",
                feedback: {
                    icon: "✅",
                    text: "Mature ! Il existe plein d'options pour s'amuser sans enfreindre la loi. Tu montres que tu peux t'amuser tout en respectant les règles.",
                    message: "On peut s'amuser et socialiser sans enfreindre la loi."
                },
                badge: "authenticite"
            }
        ]
    },
    {
        title: "Le proche qui emprunte sans rendre",
        text: "Ton meilleur ami te \"emprunte\" régulièrement de l'argent, des vêtements, du matériel, mais ne rend jamais rien. Quand tu demandes, il se fâche et te traite d'avare.",
        choices: [
            {
                text: "Poser des limites claires - l'amitié n'est pas unidirectionnelle",
                feedback: {
                    icon: "✅",
                    text: "Parfait ! L'amitié implique le respect mutuel. Profiter de ta générosité puis t'insulter quand tu poses des limites n'est pas de l'amitié.",
                    message: "L'amitié vraie respecte les limites et n'exploite pas la générosité."
                },
                badge: "respect_soi"
            },
            {
                text: "Continuer à prêter pour préserver l'amitié",
                feedback: {
                    icon: "⚠️",
                    text: "Tu te fais exploiter. Une amitié où une personne prend toujours et l'autre donne toujours n'est pas équilibrée ni saine.",
                    message: "Se laisser exploiter ne préserve pas l'amitié, ça l'empoisonne."
                },
                badge: null
            },
            {
                text: "Arrêter de prêter et réévaluer cette amitié",
                feedback: {
                    icon: "✅",
                    text: "Sage décision ! Sa réaction à tes limites te montre la vraie nature de cette relation. Tu mérites mieux qu'une amitié basée sur l'exploitation.",
                    message: "Comment quelqu'un réagit à tes limites révèle ses vraies intentions."
                },
                badge: "sagesse"
            }
        ]
    },
    {
        title: "Le témoin de violence",
        text: "À une fête, tu vois un garçon pousser violemment sa copine contre un mur lors d'une dispute. Elle a l'air effrayée. Personne d'autre ne semble intervenir.",
        choices: [
            {
                text: "Intervenir immédiatement et demander si elle va bien",
                feedback: {
                    icon: "✅",
                    text: "Très courageux ! La violence domestique prospère dans le silence. Intervenir peut lui sauver la vie et lui montrer que ce n'est pas normal.",
                    message: "Intervenir face à la violence peut sauver une vie."
                },
                badge: "courage"
            },
            {
                text: "Ne rien faire, ce sont \"leurs affaires de couple\"",
                feedback: {
                    icon: "❌",
                    text: "La violence n'est JAMAIS une \"affaire de couple\". C'est un crime. Ton inaction laisse quelqu'un en danger. Interviens ou appelle à l'aide.",
                    message: "La violence domestique n'est pas une affaire privée, c'est un crime."
                },
                badge: null
            },
            {
                text: "Alerter discrètement un adulte ou appeler les secours",
                feedback: {
                    icon: "✅",
                    text: "Excellent réflexe ! Si intervenir directement semble dangereux, alerter des adultes ou les autorités est la bonne chose à faire.",
                    message: "Demander de l'aide professionnelle pour une situation violente est toujours approprié."
                },
                badge: "sagesse"
            }
        ]
    }
];

// Ajouter les scénarios supplémentaires à Malik
if (scenarios.malik) {
    scenarios.malik.scenarios.push(...malikAdditionalScenarios);
}

// À cause de la longueur, je continue dans un deuxième temps pour les autres personnages
console.log('Scénarios étendus pour Malik ajoutés : ' + malikAdditionalScenarios.length);
