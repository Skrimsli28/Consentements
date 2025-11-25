// Gestionnaire principal du jeu avec toutes les fonctionnalités
class GameEnhanced {
    constructor() {
        this.currentCharacter = null;
        this.currentScenarioIndex = 0;
        this.totalScenarios = 0;
        this.responses = [];
        this.earnedBadges = new Set();
        this.allChoices = [];
        this.loadSaveData();
    }

    // Sauvegarde et chargement
    saveGame() {
        const saveData = {
            earnedBadges: Array.from(this.earnedBadges),
            completedCharacters: this.completedCharacters || [],
            timestamp: Date.now()
        };
        localStorage.setItem('choixRespect_save', JSON.stringify(saveData));
    }

    loadSaveData() {
        const saved = localStorage.getItem('choixRespect_save');
        if (saved) {
            const data = JSON.parse(saved);
            this.earnedBadges = new Set(data.earnedBadges || []);
            this.completedCharacters = data.completedCharacters || [];
        } else {
            this.completedCharacters = [];
        }
    }

    // Afficher l'écran de sélection de personnage
    showCharacterSelection() {
        audioManager.playPageTransition();
        this.hideAllScreens();
        document.getElementById('character-selection').classList.add('active');
        this.updateCharacterCards();
    }

    // Mettre à jour les cartes de personnages avec progression
    updateCharacterCards() {
        const container = document.querySelector('.character-grid');
        if (!container) return;
        
        container.innerHTML = '';
        
        for (let charId in scenarios) {
            const char = scenarios[charId];
            const isCompleted = this.completedCharacters.includes(charId);
            
            const card = document.createElement('div');
            card.className = 'character-card' + (isCompleted ? ' completed' : '');
            card.onclick = () => this.selectCharacter(charId);
            
            card.innerHTML = `
                <div class="character-avatar">${char.avatar}</div>
                <h3>${char.name}, ${char.age}</h3>
                <p>${char.description}</p>
                ${isCompleted ? '<div class="completion-badge">✓ Terminé</div>' : ''}
                <button class="btn-secondary">Jouer avec ${char.name}</button>
            `;
            
            container.appendChild(card);
        }
    }

    // Sélectionner un personnage et commencer le jeu
    selectCharacter(characterId) {
        audioManager.playPageTransition();
        this.currentCharacter = scenarios[characterId];
        this.currentScenarioIndex = 0;
        this.totalScenarios = this.currentCharacter.scenarios.length;
        this.responses = [];
        this.allChoices = [];
        
        this.hideAllScreens();
        document.getElementById('game-screen').classList.add('active');
        
        this.updateCharacterInfo();
        this.loadScenario();
        
        setTimeout(() => audioManager.playScenarioStart(), 300);
    }

    // Mettre à jour les informations du personnage dans l'en-tête
    updateCharacterInfo() {
        const characterName = document.getElementById('current-character-name');
        characterName.textContent = `${this.currentCharacter.avatar} ${this.currentCharacter.name}`;
        
        this.updateProgress();
    }

    // Mettre à jour la barre de progression
    updateProgress() {
        const progress = ((this.currentScenarioIndex + 1) / this.totalScenarios) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        document.getElementById('scenario-progress').textContent = 
            `Scénario ${this.currentScenarioIndex + 1}/${this.totalScenarios}`;
    }

    // Charger un scénario
    loadScenario() {
        const scenario = this.currentCharacter.scenarios[this.currentScenarioIndex];
        
        document.getElementById('scenario-title').textContent = scenario.title;
        document.getElementById('scenario-text').innerHTML = `<p>${scenario.text}</p>`;
        
        // Cacher le feedback
        document.getElementById('feedback-container').classList.add('hidden');
        
        // Charger les choix
        this.loadChoices(scenario.choices);
        
        // Son de nouveau scénario si ce n'est pas le premier
        if (this.currentScenarioIndex > 0) {
            audioManager.playScenarioStart();
        }
    }

    // Charger les choix pour le scénario actuel
    loadChoices(choices) {
        const container = document.getElementById('choices-container');
        container.innerHTML = '';
        container.style.display = 'flex';
        
        choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            button.onclick = () => this.selectChoice(index);
            container.appendChild(button);
        });
    }

    // Gérer la sélection d'un choix
    selectChoice(choiceIndex) {
        const scenario = this.currentCharacter.scenarios[this.currentScenarioIndex];
        const choice = scenario.choices[choiceIndex];
        
        // Jouer le son approprié selon le feedback
        if (choice.feedback.icon === '✅') {
            audioManager.playPositiveChoice();
        } else if (choice.feedback.icon === '❌') {
            audioManager.playNegativeChoice();
        } else {
            audioManager.playNeutralChoice();
        }
        
        // Enregistrer la réponse
        this.responses.push({
            scenario: scenario.title,
            choice: choice.text,
            feedback: choice.feedback,
            badge: choice.badge
        });
        
        // Enregistrer tous les choix pour statistiques
        this.allChoices.push({
            scenario: scenario.title,
            choiceIndex: choiceIndex,
            totalChoices: scenario.choices.length
        });
        
        // Ajouter le badge si gagné
        if (choice.badge) {
            this.earnedBadges.add(choice.badge);
            this.saveGame();
        }
        
        // Cacher les choix
        document.getElementById('choices-container').style.display = 'none';
        
        // Afficher le feedback
        this.showFeedback(choice.feedback, choice.badge);
        
        // Son de badge si gagné
        if (choice.badge) {
            setTimeout(() => audioManager.playBadgeEarned(), 500);
        }
    }

    // Afficher le feedback pour un choix
    showFeedback(feedback, badgeKey) {
        let feedbackHTML = `<p>${feedback.text}</p><strong>${feedback.message}</strong>`;
        
        // Ajouter l'affichage du badge si gagné
        if (badgeKey && badges[badgeKey]) {
            const badge = badges[badgeKey];
            feedbackHTML += `
                <div class="badge-earned">
                    <div class="badge-icon">${badge.icon}</div>
                    <div class="badge-info">
                        <div class="badge-name">Badge gagné : ${badge.name}</div>
                        <div class="badge-desc">${badge.description}</div>
                    </div>
                </div>
            `;
        }
        
        document.getElementById('feedback-icon').textContent = feedback.icon;
        document.getElementById('feedback-text').innerHTML = feedbackHTML;
        
        document.getElementById('feedback-container').classList.remove('hidden');
    }

    // Passer au scénario suivant
    nextScenario() {
        this.currentScenarioIndex++;
        
        if (this.currentScenarioIndex < this.totalScenarios) {
            // Il reste des scénarios
            document.getElementById('choices-container').style.display = 'flex';
            this.updateProgress();
            this.loadScenario();
        } else {
            // Tous les scénarios sont terminés
            // Marquer le personnage comme complété
            const charId = Object.keys(scenarios).find(id => scenarios[id] === this.currentCharacter);
            if (charId && !this.completedCharacters.includes(charId)) {
                this.completedCharacters.push(charId);
                this.saveGame();
            }
            this.showEndScreen();
        }
    }

    // Afficher l'écran de fin
    showEndScreen() {
        audioManager.playCompletionFanfare();
        this.hideAllScreens();
        document.getElementById('end-screen').classList.add('active');
        
        // Afficher le nom du personnage
        document.getElementById('end-character-name').innerHTML = 
            `Tu as terminé l'histoire de ${this.currentCharacter.avatar} ${this.currentCharacter.name}`;
        
        // Créer le résumé avec badges
        let summaryHTML = '<h3>📊 Résumé de ton parcours</h3>';
        
        let badgesEarned = 0;
        this.responses.forEach((response, index) => {
            if (response.badge) badgesEarned++;
            
            const badgeDisplay = response.badge && badges[response.badge] 
                ? `<span class="mini-badge" title="${badges[response.badge].name}">${badges[response.badge].icon}</span>` 
                : '';
            
            summaryHTML += `
                <div class="response-summary">
                    <strong>Scénario ${index + 1} : ${response.scenario}</strong>
                    <div>${response.feedback.icon} ${response.choice} ${badgeDisplay}</div>
                </div>
            `;
        });
        
        // Statistiques
        summaryHTML += `
            <div class="stats-box">
                <h3>📈 Tes statistiques</h3>
                <div class="stat-item">
                    <span class="stat-label">Badges gagnés dans cette partie :</span>
                    <span class="stat-value">${badgesEarned}/${this.responses.length}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Total de badges débloqués :</span>
                    <span class="stat-value">${this.earnedBadges.size}/${Object.keys(badges).length}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Personnages complétés :</span>
                    <span class="stat-value">${this.completedCharacters.length}/${Object.keys(scenarios).length}</span>
                </div>
            </div>
        `;
        
        // Collection de badges
        if (this.earnedBadges.size > 0) {
            summaryHTML += '<div class="badges-collection"><h3>🏆 Ta collection de badges</h3><div class="badges-grid">';
            
            for (let badgeKey in badges) {
                const badge = badges[badgeKey];
                const earned = this.earnedBadges.has(badgeKey);
                summaryHTML += `
                    <div class="badge-display ${earned ? 'earned' : 'locked'}">
                        <div class="badge-icon-large">${earned ? badge.icon : '🔒'}</div>
                        <div class="badge-name-small">${badge.name}</div>
                    </div>
                `;
            }
            
            summaryHTML += '</div></div>';
        }
        
        // Message final encourageant
        summaryHTML += `
            <div style="margin-top: 20px; padding: 15px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
            color: white; border-radius: 10px; text-align: center; font-weight: bold;">
            🎉 Félicitations ! Tu as exploré des situations importantes sur le consentement et l'estime de soi. 
            Continue à respecter tes limites et celles des autres ! 💪
            </div>
        `;
        
        document.getElementById('end-summary').innerHTML = summaryHTML;
    }

    // Afficher le mode quiz
    showQuiz() {
        audioManager.playPageTransition();
        this.hideAllScreens();
        document.getElementById('quiz-screen').classList.add('active');
        this.startQuiz();
    }

    // Démarrer le quiz
    startQuiz() {
        const quizQuestions = [
            {
                question: "Le consentement doit être :",
                choices: [
                    "Donné une seule fois pour toutes les situations futures",
                    "Implicite si on est en couple",
                    "Libre, éclairé, et peut être retiré à tout moment",
                    "Donné seulement pour les situations importantes"
                ],
                correctIndex: 2,
                explanation: "Le consentement doit toujours être libre (sans pression), éclairé (en connaissance de cause) et peut être retiré à tout moment. Même en couple, le consentement doit être renouvelé."
            },
            {
                question: "Si quelqu'un insiste après que tu as dit non, c'est :",
                choices: [
                    "De la persévérance romantique",
                    "Du harcèlement et un non-respect de tes limites",
                    "Normal, il/elle veut juste te convaincre",
                    "Flatteur, ça montre qu'il/elle tient à toi"
                ],
                correctIndex: 1,
                explanation: "Insister après un refus est du harcèlement, pas de la romance. Un \"non\" doit toujours être respecté immédiatement, sans insistance."
            },
            {
                question: "Envoyer des photos intimes à quelqu'un en ligne :",
                choices: [
                    "Comporte toujours des risques que tu ne peux pas contrôler",
                    "Est sans risque si la personne promet de ne pas les partager",
                    "Est acceptable dans une relation de confiance",
                    "Est obligatoire si tu veux montrer ton amour"
                ],
                correctIndex: 0,
                explanation: "Une fois envoyées, tu perds tout contrôle sur ces images. Elles peuvent être partagées, piratées ou utilisées pour du chantage. Les promesses ne garantissent rien."
            },
            {
                question: "Si un adulte en position d'autorité (prof, coach) te fait des demandes personnelles inappropriées, tu dois :",
                choices: [
                    "Ignorer et espérer que ça s'arrête",
                    "Accepter pour ne pas avoir de problèmes",
                    "Te sentir coupable d'avoir provoqué cette situation",
                    "En parler immédiatement à un autre adulte de confiance"
                ],
                correctIndex: 3,
                explanation: "Un adulte qui abuse de sa position d'autorité commet une faute grave. Tu dois en parler immédiatement à un autre adulte de confiance. Ce n'est JAMAIS de ta faute."
            },
            {
                question: "L'estime de soi, c'est :",
                choices: [
                    "Reconnaître sa valeur et respecter ses propres limites",
                    "Penser qu'on est meilleur que les autres",
                    "Ne jamais dire non pour être aimé des autres",
                    "Changer pour plaire à tout le monde"
                ],
                correctIndex: 0,
                explanation: "L'estime de soi, c'est reconnaître ta propre valeur, respecter tes limites et prendre soin de ton bien-être. Ce n'est ni de l'arrogance ni de la soumission aux autres."
            },
            {
                question: "Tu peux retirer ton consentement :",
                choices: [
                    "Seulement si tu as une bonne raison",
                    "Jamais une fois que tu as dit oui",
                    "À tout moment, même en plein milieu d'une activité",
                    "Seulement avant que quelque chose commence"
                ],
                correctIndex: 2,
                explanation: "Le consentement peut TOUJOURS être retiré, à n'importe quel moment, sans justification. Si tu changes d'avis ou te sens mal à l'aise, tu as le droit d'arrêter."
            },
            {
                question: "Quelqu'un qui t'aime vraiment va :",
                choices: [
                    "Insister jusqu'à ce que tu acceptes",
                    "Te demander de prouver ton amour en franchissant tes limites",
                    "Être vexé si tu refuses quelque chose",
                    "Respecter tes limites sans te faire culpabiliser"
                ],
                correctIndex: 3,
                explanation: "L'amour véritable respecte les limites. Utiliser la culpabilité ('si tu m'aimais...') ou l'insistance pour obtenir quelque chose n'est pas de l'amour, c'est de la manipulation."
            },
            {
                question: "Si tu es sous l'influence d'alcool ou de drogues :",
                choices: [
                    "Tu ne peux pas donner de consentement valide",
                    "Tu peux quand même donner un consentement valide",
                    "C'est de ta faute si quelque chose t'arrive",
                    "Ça ne change rien à ta capacité de décision"
                ],
                correctIndex: 0,
                explanation: "Sous influence, tu ne peux pas donner de consentement valide. Ta capacité de jugement est altérée. Quelqu'un qui profite de cet état commet un abus."
            }
        ];
        
        let currentQuestion = 0;
        let score = 0;
        
        const displayQuestion = () => {
            if (currentQuestion >= quizQuestions.length) {
                // Fin du quiz
                const percentage = (score / quizQuestions.length) * 100;
                let message = '';
                let badge = '';
                
                if (percentage === 100) {
                    message = "🎉 Parfait ! Tu as tout compris sur le consentement et l'estime de soi !";
                    badge = "expert";
                } else if (percentage >= 75) {
                    message = "👏 Excellent ! Tu as une très bonne compréhension de ces sujets importants.";
                } else if (percentage >= 50) {
                    message = "✅ Bien ! Continue d'apprendre et de réfléchir à ces questions.";
                } else {
                    message = "💡 N'hésite pas à rejouer le jeu pour mieux comprendre ces concepts importants.";
                }
                
                document.getElementById('quiz-content').innerHTML = `
                    <div class="quiz-result">
                        <h2>Résultat du Quiz</h2>
                        <div class="score-display">${score}/${quizQuestions.length}</div>
                        <p>${message}</p>
                        <div class="button-group">
                            <button onclick="game.showQuiz()" class="btn-secondary">Recommencer le quiz</button>
                            <button onclick="game.restart()" class="btn-primary">Retour à l'accueil</button>
                        </div>
                    </div>
                `;
                return;
            }
            
            const q = quizQuestions[currentQuestion];
            let html = `
                <div class="quiz-question">
                    <div class="quiz-progress">Question ${currentQuestion + 1}/${quizQuestions.length}</div>
                    <h3>${q.question}</h3>
                    <div class="quiz-choices">
            `;
            
            q.choices.forEach((choice, index) => {
                html += `<button class="choice-btn quiz-choice" onclick="game.answerQuiz(${currentQuestion}, ${index}, ${q.correctIndex})">${choice}</button>`;
            });
            
            html += `</div></div>`;
            document.getElementById('quiz-content').innerHTML = html;
        };
        
        this.answerQuiz = (questionIndex, chosenIndex, correctIndex) => {
            const q = quizQuestions[questionIndex];
            const isCorrect = chosenIndex === correctIndex;
            if (isCorrect) {
                score++;
                audioManager.playQuizCorrect();
            } else {
                audioManager.playQuizIncorrect();
            }
            
            const resultHTML = `
                <div class="quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}">
                    <div class="feedback-icon">${isCorrect ? '✅' : '❌'}</div>
                    <h3>${isCorrect ? 'Correct !' : 'Pas tout à fait...'}</h3>
                    <p><strong>Explication :</strong> ${q.explanation}</p>
                    <button onclick="nextQuizQuestion()" class="btn-primary">Question suivante</button>
                </div>
            `;
            
            document.getElementById('quiz-content').innerHTML = resultHTML;
        };
        
        window.nextQuizQuestion = () => {
            currentQuestion++;
            displayQuestion();
        };
        
        displayQuestion();
    }

    // Afficher les ressources
    showResources() {
        audioManager.playPageTransition();
        this.hideAllScreens();
        document.getElementById('resources-screen').classList.add('active');
    }

    // Cacher tous les écrans
    hideAllScreens() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
    }

    // Recommencer le jeu depuis le début
    restart() {
        audioManager.playPageTransition();
        this.currentCharacter = null;
        this.currentScenarioIndex = 0;
        this.responses = [];
        
        this.hideAllScreens();
        document.getElementById('welcome-screen').classList.add('active');
    }
}

// Initialiser le jeu
const game = new GameEnhanced();
