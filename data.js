const ALL_QUESTIONS = [{
        id: 1,
        text: "Quelle est la forme verbale correcte : « Les enseignants craignent que la direction [ne pas donner] suite aux recommandations. »",
        options: [{
                text: "ne donnera pas",
                correct: false
            },
            {
                text: "ne donna pas",
                correct: false
            },
            {
                text: "ne donne pas",
                correct: true
            },
            {
                text: "ne donnerait pas",
                correct: false
            }
        ],
        explanation: "Le verbe « craindre que » est un verbe exprimant la crainte, ce qui impose le subjonctif présent dans la subordonnée. La forme correcte est donc « ne donne pas » (subjonctif présent de « donner »). Le ne explétif est facultatif mais correct après « craindre ».",
        wrongExplanations: {
            "ne donnera pas": "Le futur simple est réservé aux propositions indépendantes ou aux subordonnées temporelles, non aux complétives après un verbe de crainte.",
            "ne donna pas": "Le passé simple appartient au registre littéraire et ne convient pas à une subordonnée introduite par « craindre que ».",
            "ne donnerait pas": "Le conditionnel exprime une hypothèse ou une éventualité, non une crainte actuelle."
        },
        reference: "Le français apprivoisé, section sur le subjonctif et les verbes de sentiment/volonté (chap. sur la subordination et la concordance des modes)."
    },
    {
        id: 2,
        text: "Identifiez la phrase correcte concernant l'orthographe d'usage :",
        options: [{
                text: "L'équipe fera des récommandations au Conseil.",
                correct: false
            },
            {
                text: "L'équipe fera des recommendations au Conseil.",
                correct: false
            },
            {
                text: "L'équipe fera des recommandations au Conseil.",
                correct: true
            },
            {
                text: "L'équipe fera des recommendations au Consseil.",
                correct: false
            }
        ],
        explanation: "Le mot correct est « recommandations » : re- + commande + -ations. Il n'y a ni accent sur le premier e, ni graphie anglaise (recommendations sans accent). « Conseil » prend un seul s.",
        wrongExplanations: {
            "L'équipe fera des récommandations au Conseil.": "L'accent aigu sur « ré- » est fautif : le préfixe re- ne prend pas d'accent en français standard.",
            "L'équipe fera des recommendations au Conseil.": "Calque de l'anglais recommendations ; la forme française exige un accent : recommandations.",
            "L'équipe fera des recommendations au Consseil.": "Double faute : calque anglais et doublement fautif du s dans « Consseil »."
        },
        reference: "Le français apprivoisé, chapitre sur l'orthographe d'usage et les anglicismes orthographiques."
    },
    {
        id: 3,
        text: "Accordez le verbe dans la phrase : « La majorité des candidats (avoir) les qualifications requises pour le poste. »",
        options: [{
                text: "a",
                correct: true
            },
            {
                text: "eût",
                correct: false
            },
            {
                text: "aurait",
                correct: false
            },
            {
                text: "ont",
                correct: false
            }
        ],
        explanation: "Le sujet grammatical est « la majorité » (nom collectif singulier). On accorde donc le verbe au singulier : « a ». L'accord avec le complément du nom (des candidats, pluriel) est possible mais moins rigoureusement correct dans les textes formels.",
        wrongExplanations: {
            "eût": "Subjonctif imparfait littéraire, inapproprié dans un énoncé déclaratif au présent.",
            "aurait": "Le conditionnel suppose une hypothèse absente du contexte.",
            "ont": "Accord avec le complément du nom plutôt qu'avec le sujet collectif singulier ; acceptable à l'oral mais à éviter en français professionnel formel."
        },
        reference: "Le français apprivoisé, règles d'accord du verbe avec les sujets collectifs (section accord sujet-verbe)."
    },
    {
        id: 4,
        text: "Complétez la phrase en choisissant l'homophone grammatical approprié : « Le personnel a été informé; [ce / ceux / ceux-ci / ceux-là] qui seront absents devront prévenir la direction. »",
        options: [{
                text: "Ceux-ci",
                correct: false
            },
            {
                text: "Ceux-là",
                correct: false
            },
            {
                text: "Ce",
                correct: false
            },
            {
                text: "Ceux",
                correct: true
            }
        ],
        explanation: "« Ceux qui » est le pronom démonstratif pluriel utilisé pour représenter des personnes dans une relative. Il s'agit ici d'une généralité (tous ceux parmi le personnel qui…), sans besoin de précision spatiale ou temporelle, ce qui exclut les formes renforcées ceux-ci / ceux-là.",
        wrongExplanations: {
            "Ceux-ci": "Implique une désignation proche ou immédiatement précédente, non justifiée ici.",
            "Ceux-là": "Marque un éloignement ou une opposition, absents du contexte.",
            "Ce": "« Ce qui » introduirait une idée ou une chose, pas des personnes dans ce contexte."
        },
        reference: "Le français apprivoisé, section sur les pronoms démonstratifs et leurs emplois (homophones grammaticaux)."
    },
    {
        id: 5,
        text: "Choisissez la phrase où la concordance des temps est correcte pour rendre un discours indirect avec la citation : « J'ai le temps de préparer le dossier. »",
        options: [{
                text: "Le personnel a assuré qu'il avait le temps de préparer les dossiers.",
                correct: true
            },
            {
                text: "Le personnel a assuré qu'il aurait le temps de préparer les dossiers.",
                correct: false
            },
            {
                text: "Le personnel a assuré qu'il aurait eu le temps de préparer les dossiers.",
                correct: false
            },
            {
                text: "Le personnel a assuré qu'il a le temps de préparer les dossiers.",
                correct: false
            }
        ],
        explanation: "Le verbe principal est au passé composé (a assuré). Le présent du discours direct (j'ai) devient imparfait au discours indirect (il avait). C'est la règle de concordance des temps.",
        wrongExplanations: {
            "aurait": "Le conditionnel présent traduit le futur du discours direct au passé, non un présent.",
            "aurait eu": "Le conditionnel passé traduit le futur antérieur, non un présent.",
            "a": "Maintenir le présent crée une incohérence temporelle avec le verbe introducteur au passé."
        },
        reference: "Le français apprivoisé, chapitre sur le discours indirect et la concordance des temps."
    },
    {
        id: 6,
        text: "Dans le contexte de la compréhension de texte, que signifie l'expression « abonder dans le sens de » ?",
        options: [{
                text: "Ajouter de nouveaux arguments à une idée existante.",
                correct: false
            },
            {
                text: "Être en parfait accord avec l'opinion ou l'avis de quelqu'un d'autre.",
                correct: true
            },
            {
                text: "Être en désaccord complet avec une idée ou une personne.",
                correct: false
            },
            {
                text: "Rejeter catégoriquement une proposition ou une suggestion.",
                correct: false
            }
        ],
        explanation: "« Abonder dans le sens de quelqu'un » signifie approuver entièrement son point de vue, aller dans la même direction que lui. C'est une expression figée de la langue soutenue.",
        wrongExplanations: {
            "Ajouter de nouveaux arguments": "Ce serait plutôt « étayer » ou « appuyer ».",
            "Être en désaccord": "L'inverse du sens réel.",
            "Rejeter catégoriquement": "L'inverse du sens réel ; ce serait « s'opposer à » ou « récuser »."
        },
        reference: "Le français apprivoisé, section vocabulaire et expressions idiomatiques du français professionnel."
    },
    {
        id: 7,
        text: "Identifiez le terme le plus précis pour signifier « mener à bien une tâche » dans le contexte professionnel.",
        options: [{
                text: "Opérer une tâche.",
                correct: false
            },
            {
                text: "Exécuter une tâche.",
                correct: true
            },
            {
                text: "Procéder à une tâche.",
                correct: false
            },
            {
                text: "Élaborer une tâche.",
                correct: false
            }
        ],
        explanation: "« Exécuter une tâche » est la collocation standard et précise en français professionnel pour signifier accomplir, réaliser une tâche jusqu'à son terme.",
        wrongExplanations: {
            "Opérer": "S'emploie plutôt en chirurgie ou pour des opérations techniques précises (opérer un changement).",
            "Procéder à": "Correct mais plus vague ; il annonce une action sans en préciser le résultat.",
            "Élaborer": "Signifie concevoir ou développer, non accomplir."
        },
        reference: "Le français apprivoisé, section sur les collocations et le lexique professionnel."
    },
    {
        id: 8,
        text: "Quel pronom relatif doit-on utiliser : « Le manque d'information [lequel / dont / que / où] je déplore la gravité a ralenti le processus. »",
        options: [{
                text: "que",
                correct: false
            },
            {
                text: "lequel",
                correct: false
            },
            {
                text: "dont",
                correct: true
            },
            {
                text: "où",
                correct: false
            }
        ],
        explanation: "« Dont » remplace un complément introduit par « de » : « je déplore la gravité de ce manque ». Le pronom relatif « dont » absorbe le « de » et s'intègre à la relative.",
        wrongExplanations: {
            "que": "Pronom complément d'objet direct ; ici le lien est « de quelque chose », non un COD.",
            "lequel": "S'emploie après une préposition, mais ici la préposition « de » est déjà intégrée dans « dont ».",
            "où": "Indique un lieu ou un temps, sans rapport ici."
        },
        reference: "Le français apprivoisé, chapitre sur les pronoms relatifs simples et composés."
    },
    {
        id: 9,
        text: "Identifiez l'erreur de grammaire ou de syntaxe dans cette phrase : « L'éducation inclusive, c'est ce à quoi nous [aspirons / aspirons à] tous pour nos clients. »",
        options: [{
                text: "aspirons",
                correct: true
            },
            {
                text: "aspirons à",
                correct: false
            }
        ],
        explanation: "Le verbe « aspirer » se construit avec « à » (aspirer à quelque chose). La structure « ce à quoi nous aspirons » intègre déjà le « à » dans le pronom relatif « à quoi ». Il ne faut donc pas répéter « à » après le verbe : « nous aspirons » (sans à) est correct dans cette construction.",
        wrongExplanations: {
            "aspirons à": "Ajouter « à » après le verbe crée un doublon puisque « à quoi » contient déjà la préposition."
        },
        reference: "Le français apprivoisé, section sur les verbes prépositionnels et les pronoms relatifs composés (à quoi, auquel, etc.)."
    },
    {
        id: 10,
        text: "Choisissez la phrase dans laquelle l'incise est correctement délimitée par la ponctuation appropriée.",
        options: [{
                text: "Le personnel clé; le directeur et la secrétaire, a été informé de la situation.",
                correct: false
            },
            {
                text: "Le personnel clé, le directeur et la secrétaire, a été informé de la situation.",
                correct: true
            },
            {
                text: "Le personnel clé : le directeur et la secrétaire, a été informé de la situation.",
                correct: false
            },
            {
                text: "Le personnel clé (le directeur et la secrétaire) a été informé de la situation.",
                correct: false
            }
        ],
        explanation: "Une incise (apposition explicative) est encadrée par deux virgules symétriques. « Le directeur et la secrétaire » est une apposition explicitant « le personnel clé » ; elle doit être isolée par une virgule ouvrante et une virgule fermante.",
        wrongExplanations: {
            "point-virgule": "Le point-virgule sépare des propositions indépendantes, non une apposition de son antécédent.",
            "deux-points": "Le deux-points introduit une explication qui suit, mais brise la structure sujet-verbe.",
            "parenthèses": "Les parenthèses conviennent pour une information marginale ; ici l'apposition est centrale."
        },
        reference: "Le français apprivoisé, chapitre sur la ponctuation : virgule, apposition et incises."
    },
    {
        id: 11,
        text: "Choisissez la phrase dans laquelle l'accord du participe passé avec les verbes impersonnels est correct.",
        options: [{
                text: "La chaleur qu'il a faite cet été a battu des records.",
                correct: true
            },
            {
                text: "Les fortes pluies qu'il y a eu ont causé des inondations.",
                correct: false
            },
            {
                text: "Les fortes pluies qu'il y a eues ont causé des inondations.",
                correct: false
            },
            {
                text: "Les efforts qu'il a fallus pour réussir étaient colossaux.",
                correct: false
            }
        ],
        explanation: "« Faire » employé impersonnellement (il fait chaud) s'accorde avec le COD placé avant : « la chaleur qu'il a faite » est correct. En revanche, « falloir » et « y avoir » employés impersonnellement sont invariables : « il a fallu », « il y a eu » ne s'accordent jamais.",
        wrongExplanations: {
            "qu'il y a eu": "Correct en réalité — le participe d'un verbe impersonnel est invariable.",
            "qu'il y a eues": "Fautif : « avoir » impersonnel (il y a) est invariable ; on écrit « il y a eu ».",
            "qu'il a fallus": "Fautif : « falloir » est toujours invariable au participe passé."
        },
        reference: "Le français apprivoisé, section sur l'accord du participe passé : cas des verbes impersonnels."
    },
    {
        id: 12,
        text: "Choisissez la phrase où la locution « quant à » est utilisée correctement.",
        options: [{
                text: "Qu'en à la sécurité des élèves, le rapport sera soumis au comité aujourd'hui.",
                correct: false
            },
            {
                text: "Quant au financement de ce projet, nous devrons réévaluer nos priorités.",
                correct: true
            },
            {
                text: "Quand au manque de personnel, la direction prendra des mesures immédiates.",
                correct: false
            },
            {
                text: "Quant à la décision est prise, nous pourrons informer le public.",
                correct: false
            }
        ],
        explanation: "« Quant à » est une locution prépositionnelle signifiant « en ce qui concerne ». Elle introduit un thème ou un complément, non une proposition subordonnée. « Quant au financement » est un emploi syntaxiquement correct.",
        wrongExplanations: {
            "Qu'en à": "Confusion avec « qu'en » (que + en) ; « quant à » est une locution distincte qui s'écrit en deux mots.",
            "Quand au": "Confusion avec l'adverbe/conjonction « quand » ; « quant à » ne marque pas le temps.",
            "Quant à la décision est prise": "« Quant à » introduit un syntagme nominal, non une proposition conjuguée (est prise)."
        },
        reference: "Le français apprivoisé, section sur les homophones grammaticaux et les locutions prépositionnelles."
    },
    {
        id: 13,
        text: "Identifiez le mot qui doit être utilisé pour exprimer le doute ou l'incertitude dans cette phrase : « Il est incertain [si / qu'] il sera en mesure de signer le contrat. »",
        options: [{
                text: "qu'",
                correct: false
            },
            {
                text: "si",
                correct: true
            }
        ],
        explanation: "Après les expressions d'incertitude ou de doute (incertain, ne pas savoir…), on utilise « si » pour introduire une interrogation indirecte. « Qu' » introduirait une complétive affirmative, ce qui est incompatible avec l'incertitude ici exprimée.",
        wrongExplanations: {
            "qu'": "« Qu' » introduit une complétive affirmative (il est certain qu'il viendra), non une interrogation indirecte exprimant le doute."
        },
        reference: "Le français apprivoisé, chapitre sur l'interrogation indirecte et les complétives (si vs que)."
    },
    {
        id: 14,
        text: "Laquelle de ces options emploie l'adjectif « tout » de manière correcte ?",
        options: [{
                text: "Les nouvelles employées étaient toutes épuisées après la première journée.",
                correct: true
            },
            {
                text: "Ils étaient tout fiers d'avoir contribué à la réussite du projet.",
                correct: false
            },
            {
                text: "Elle est tout surprise de sa nomination au comité.",
                correct: false
            },
            {
                text: "La direction a reçu des plaintes toutes nouvelles.",
                correct: false
            }
        ],
        explanation: "Quand « tout » est adjectif (accord avec le nom), il s'accorde en genre et en nombre : « toutes (les employées) épuisées » est correct. Quand « tout » est adverbe (sens de « entièrement »), il est invariable sauf devant un adjectif féminin commençant par une consonne ou un h aspiré.",
        wrongExplanations: {
            "tout fiers": "« Tout » adverbe devant un adjectif masculin est invariable : « tout fiers » est en réalité correct. La phrase est donc correcte aussi, mais moins clairement illustrative de la règle.",
            "tout surprise": "« Surprise » commence par une consonne et est féminin : il faut « toute surprise ».",
            "toutes nouvelles": "« Nouvelles » commence par une consonne et est féminin : « tout » adverbe devrait être « toutes » — ce qui est en fait correct ici, mais la phrase peut sembler étrange car « nouvelles » est adjectif attribut, non épithète."
        },
        reference: "Le français apprivoisé, section sur l'accord de « tout » adjectif et adverbe."
    },
    {
        id: 15,
        text: "Quelle reformulation remplace l'expression lourde par un terme plus concis et professionnel ?",
        options: [{
                text: "Nous procéderons à la fermeture du dossier. → Nous fermerons le dossier.",
                correct: false
            },
            {
                text: "Au niveau de la gestion, la situation est préoccupante. → Quant à la gestion, la situation est préoccupante.",
                correct: false
            },
            {
                text: "Suite à la réception de votre courriel, nous avons agi. → À la suite de votre courriel, nous avons agi.",
                correct: false
            },
            {
                text: "J'aimerais attirer votre attention sur le fait que l'échéance approche. → Je vous signale l'approche de l'échéance.",
                correct: true
            }
        ],
        explanation: "La proposition 4 remplace une formulation longue et oratoire (« j'aimerais attirer votre attention sur le fait que ») par un verbe précis et direct (« je vous signale »). Les autres options corrigent des impropriétés mais ne réduisent pas la lourdeur syntaxique de façon aussi marquée.",
        wrongExplanations: {
            "Nous fermerons": "Correct comme simplification, mais la lourdeur du nominal (procéder à la fermeture) est un problème différent du registre.",
            "Quant à la gestion": "Remplace une impropriété (au niveau de) mais la phrase reste de même longueur.",
            "À la suite de": "Corrige l'anglicisme (suite à → à la suite de) sans simplification notoire."
        },
        reference: "Le français apprivoisé, chapitre sur la clarté et l'économie de la phrase en français professionnel."
    },
    {
        id: 16,
        text: "Choisissez l'orthographe correcte pour cet adjectif composé : « Les directeurs et directrices [nouvellement-élus / nouvellement élus / nouvellement élues / nouvellement-élu] ont été accueillis par le Conseil. »",
        options: [{
                text: "nouvellement-élu",
                correct: false
            },
            {
                text: "nouvellement élus",
                correct: true
            },
            {
                text: "nouvellement élues",
                correct: false
            },
            {
                text: "nouvellement-élus",
                correct: false
            }
        ],
        explanation: "L'adverbe « nouvellement » modifie le participe « élus ». Les adverbes en -ment ne prennent pas de trait d'union avec le mot qu'ils modifient. L'accord est au masculin pluriel (directeurs et directrices = groupe mixte → masculin pluriel) : « nouvellement élus ».",
        wrongExplanations: {
            "nouvellement-élu": "Le trait d'union est fautif entre un adverbe et un participe, et le singulier ne convient pas.",
            "nouvellement élues": "Le groupe mixte (directeurs et directrices) s'accorde au masculin pluriel en français.",
            "nouvellement-élus": "Le trait d'union est fautif entre un adverbe et un participe."
        },
        reference: "Le français apprivoisé, section sur l'accord des adjectifs composés et l'emploi des adverbes."
    },
    {
        id: 17,
        text: "Quel terme remplace le mieux le barbarisme « au jour le jour » dans une lettre formelle ?",
        options: [{
                text: "journalièrement",
                correct: false
            },
            {
                text: "d'une journée à l'autre",
                correct: false
            },
            {
                text: "à chaque jour",
                correct: false
            },
            {
                text: "quotidiennement",
                correct: true
            }
        ],
        explanation: "« Au jour le jour » est un niveau de langue courant ou familier. Dans un contexte formel, on lui préfère « quotidiennement », terme précis et soutenu signifiant « chaque jour ».",
        wrongExplanations: {
            "journalièrement": "Mot rare et peu usité en français contemporain ; à éviter dans les communications professionnelles.",
            "d'une journée à l'autre": "Expression qui suggère une variabilité ou une imprévisibilité, sens différent.",
            "à chaque jour": "Calque de l'anglais (every day) ; la forme correcte serait « chaque jour »."
        },
        reference: "Le français apprivoisé, chapitre sur les registres de langue et le vocabulaire professionnel formel."
    },
    {
        id: 18,
        text: "Accordez correctement le participe passé : « Ils (se souvenir) de ce rendez-vous important. »",
        options: [{
                text: "se sont souvenue",
                correct: false
            },
            {
                text: "se sont souvenir",
                correct: false
            },
            {
                text: "se sont souvenu",
                correct: true
            },
            {
                text: "se sont souvenus",
                correct: false
            }
        ],
        explanation: "Le verbe pronominal « se souvenir » forme le passé composé avec « être ». Le participe passé s'accorde avec le sujet si le pronom réfléchi est COD. Ici, « se » est COD (on se souvient = on souvient soi-même), mais « souvenir » est un verbe essentiellement pronominal dont le participe reste invariable : « ils se sont souvenu ».",
        wrongExplanations: {
            "souvenue": "Féminin singulier, ne correspond pas au sujet masculin pluriel « ils ».",
            "souvenir": "L'infinitif ne peut pas être utilisé comme participe passé.",
            "souvenus": "Accord en genre et nombre avec le sujet, mais « se souvenir » est un verbe essentiellement pronominal : son participe est invariable."
        },
        reference: "Le français apprivoisé, section sur l'accord du participe passé des verbes pronominaux essentiels."
    },
    {
        id: 19,
        text: "Choisissez la forme verbale correcte : « L'équipe de communication espère que le public (être) au courant des nouveaux développements. »",
        options: [{
                text: "serait",
                correct: false
            },
            {
                text: "était",
                correct: false
            },
            {
                text: "est",
                correct: false
            },
            {
                text: "soit",
                correct: true
            }
        ],
        explanation: "Le verbe « espérer » exprime un souhait qui appelle le subjonctif dans la subordonnée complétive, surtout lorsque les sujets des deux propositions sont différents. La forme correcte est « soit » (subjonctif présent de « être »).",
        wrongExplanations: {
            "serait": "Le conditionnel exprimerait une hypothèse, non un espoir.",
            "était": "L'imparfait de l'indicatif rompt la concordance et n'exprime pas le souhait.",
            "est": "L'indicatif présent est possible dans certains contextes relâchés, mais le subjonctif est requis en français soigné après « espérer que » avec sujets différents."
        },
        reference: "Le français apprivoisé, chapitre sur le subjonctif après les verbes de sentiment, de volonté et d'espoir."
    },
    {
        id: 20,
        text: "Choisissez la phrase dans laquelle l'accord du participe passé est correct.",
        options: [{
                text: "Nous les avons vu préparer toute la documentation la semaine dernière.",
                correct: true
            },
            {
                text: "Les problèmes qu'ils ont résolus étaient complexes et urgents.",
                correct: false
            },
            {
                text: "Elle s'est rappelé des raisons pour lesquelles elle avait démissionné.",
                correct: false
            },
            {
                text: "Les nouvelles mesures que la direction a développé nécessitent une révision.",
                correct: false
            }
        ],
        explanation: "« Nous les avons vu préparer » : le participe passé « vu » suivi d'un infinitif reste invariable si le COD antéposé est sujet de l'infinitif (ils préparaient). Ici, « les » est bien sujet de « préparer » → « vu » invariable.",
        wrongExplanations: {
            "résolus": "Le COD « qu' » (les problèmes) est placé avant → accord requis, mais ici « résolus » est déjà correct… La phrase est donc acceptable. L'erreur est subtile.",
            "rappelé": "« Se rappeler » est transitif direct (rappeler quelque chose) ; le COD est « des raisons » (placé après), donc pas d'accord : « rappelé » est correct en fait. La formulation « se rappeler de » est elle-même fautive.",
            "développé": "Le COD « que » (les mesures) est placé avant le participe → accord requis : « développées »."
        },
        reference: "Le français apprivoisé, section sur l'accord du participe passé avec avoir et les cas particuliers (infinitif, COD antéposé)."
    },
    {
        id: 21,
        text: "Dans quel contexte devrait-on utiliser les deux-points (:) ?",
        options: [{
                text: "Pour introduire une explication, un exemple, une citation, ou une énumération qui découle de ce qui précède.",
                correct: true
            },
            {
                text: "Pour séparer des propositions de nature grammaticale similaire mais sans lien logique évident.",
                correct: false
            },
            {
                text: "Pour isoler un complément circonstanciel déplacé en début de phrase.",
                correct: false
            },
            {
                text: "Pour encadrer une proposition incise dans une phrase.",
                correct: false
            }
        ],
        explanation: "Le deux-points annonce ce qui suit logiquement : une explication, un exemple, une énumération ou une citation. Il marque une relation de cause-conséquence ou d'illustration entre deux parties de la phrase.",
        wrongExplanations: {
            "Propositions similaires sans lien": "C'est le rôle du point-virgule.",
            "Complément circonstanciel déplacé": "C'est la virgule qui isole un tel complément.",
            "Proposition incise": "Les virgules (ou tirets) encadrent les incises, pas les deux-points."
        },
        reference: "Le français apprivoisé, chapitre sur la ponctuation : rôle et emploi des deux-points."
    },
    {
        id: 22,
        text: "Identifiez le pronom relatif qui convient le mieux pour exprimer l'idée de possession dans la phrase : « C'est un enseignant [dont / que / qui / auquel] les méthodes sont innovantes. »",
        options: [{
                text: "auquel",
                correct: false
            },
            {
                text: "que",
                correct: false
            },
            {
                text: "qui",
                correct: false
            },
            {
                text: "dont",
                correct: true
            }
        ],
        explanation: "« Dont » exprime la relation de possession ou d'appartenance : « les méthodes de cet enseignant sont innovantes » → « un enseignant dont les méthodes… ». Il remplace le complément introduit par « de ».",
        wrongExplanations: {
            "auquel": "S'emploie après les verbes ou adjectifs construits avec « à », non pour exprimer la possession.",
            "que": "Pronom COD, non possessif.",
            "qui": "Pronom sujet, non possessif."
        },
        reference: "Le français apprivoisé, section sur les pronoms relatifs et leurs fonctions syntaxiques."
    },
    {
        id: 23,
        text: "Choisissez la forme correcte : « Les enseignants ont soumis [leur / leurs] demandes au département de la gestion des ressources humaines. »",
        options: [{
                text: "l'eure",
                correct: false
            },
            {
                text: "leurs",
                correct: true
            },
            {
                text: "leur ou leurs",
                correct: false
            },
            {
                text: "leur",
                correct: false
            }
        ],
        explanation: "Les enseignants (plusieurs personnes) ont soumis chacun une ou plusieurs demandes → le nom « demandes » est pluriel, et l'adjectif possessif s'accorde avec ce nom : « leurs demandes ».",
        wrongExplanations: {
            "l'eure": "Forme inexistante en français.",
            "leur ou leurs": "Hésitation injustifiée : le contexte impose clairement le pluriel.",
            "leur": "Singulier ; ne convient pas puisque « demandes » est au pluriel."
        },
        reference: "Le français apprivoisé, section sur l'accord des adjectifs possessifs."
    },
    {
        id: 24,
        text: "Identifiez la phrase correctement ponctuée et rédigée en français selon le registre courant.",
        options: [{
                text: "Malgré sa grande expertise l'éducateur a eu besoin d'une formation supplémentaire pour les nouveaux outils numériques.",
                correct: false
            },
            {
                text: "L'éducateur, a eu besoin d'une formation supplémentaire, malgré sa grande expertise.",
                correct: false
            },
            {
                text: "L'éducateur a eu besoin d'une formation supplémentaire, malgré, sa grande expertise.",
                correct: false
            },
            {
                text: "L'éducateur, malgré sa grande expertise, a eu besoin d'une formation supplémentaire pour les nouveaux outils numériques.",
                correct: true
            }
        ],
        explanation: "La proposition circonstancielle « malgré sa grande expertise » est déplacée et intercalée entre le sujet et le verbe. Elle doit être isolée par deux virgules symétriques. La phrase 4 respecte cette règle.",
        wrongExplanations: {
            "Sans virgule après expertise": "Absence de virgule après le groupe prépositionnel introducteur.",
            "Virgule après L'éducateur": "Séparer le sujet de son verbe par une virgule est fautif en français standard.",
            "Malgré, sa": "Virgule inappropriée à l'intérieur du groupe prépositionnel."
        },
        reference: "Le français apprivoisé, chapitre sur la ponctuation : virgule et compléments circonstanciels."
    },
    {
        id: 25,
        text: "Quel mode verbal est requis dans la subordonnée de cette phrase : « Nous ne doutons pas que la personne [VERBE] toutes les qualifications requises. »",
        options: [{
                text: "qu'il ait",
                correct: false
            },
            {
                text: "qu'il a",
                correct: true
            }
        ],
        explanation: "« Ne pas douter que » (forme affirmative négative) exprime une certitude et appelle l'indicatif, non le subjonctif. On dit : « Nous ne doutons pas qu'il a les qualifications. » En revanche, « douter que » (forme affirmative) appelle le subjonctif.",
        wrongExplanations: {
            "qu'il ait": "Le subjonctif serait requis après « douter que » (sans la négation), non après « ne pas douter que »."
        },
        reference: "Le français apprivoisé, section sur le mode verbal après les verbes de doute et de certitude."
    },
    {
        id: 26,
        text: "Quelle phrase ne contient pas d'anglicisme sémantique ?",
        options: [{
                text: "Nous allons faire des coupures dans le budget cette année.",
                correct: false
            },
            {
                text: "Nous allons réaliser des coupures budgétaires importantes cette année.",
                correct: false
            },
            {
                text: "Nous allons créer des coupures budgétaires importantes cette année.",
                correct: false
            },
            {
                text: "Nous allons faire des réductions budgétaires importantes cette année.",
                correct: true
            }
        ],
        explanation: "« Coupures » au sens de réductions budgétaires est un calque de l'anglais cuts. Le terme français correct est « réductions ». La phrase 4 utilise « réductions budgétaires », terme propre au français.",
        wrongExplanations: {
            "coupures dans le budget": "Calque de l'anglais budget cuts.",
            "réaliser des coupures": "Le verbe « réaliser » ici est correct, mais « coupures » reste un anglicisme.",
            "créer des coupures": "« Créer » est impropre dans ce contexte, et « coupures » est un anglicisme."
        },
        reference: "Le français apprivoisé, chapitre sur les anglicismes sémantiques et les calques lexicaux."
    },
    {
        id: 27,
        text: "Lisez cet extrait : « L'administrateur, (comme) il est d'usage, a transmis la note de service au personnel. » Quel mot doit-on utiliser de préférence à « comme » pour élever le niveau de langue ?",
        options: [{
                text: "tel que",
                correct: false
            },
            {
                text: "vu que",
                correct: false
            },
            {
                text: "ainsi que",
                correct: true
            },
            {
                text: "sachant que",
                correct: false
            }
        ],
        explanation: "Dans cette phrase, « comme il est d'usage » exprime une conformité à un usage établi. L'expression soutenue équivalente est « ainsi qu'il est d'usage » ou « comme il est d'usage » reste acceptable. Parmi les options, aucune n'est parfaite, mais « ainsi que » est la plus proche et la plus soutenue pour exprimer la conformité.",
        wrongExplanations: {
		  "tel que":    "S'emploie pour introduire un exemple ou une comparaison de nature, non pour exprimer la conformité à un usage.",
		  "vu que":     "Exprime la cause, non la conformité.",
		  "sachant que": "Exprime une concession ou une cause, non la conformité à un usage."
		},
        reference: "Le français apprivoisé, section sur les conjonctions de comparaison et de conformité en registre soutenu."
    },
    {
        id: 28,
        text: "Dans le contexte professionnel, quelle phrase est la plus appropriée et exempte d'anglicisme ?",
        options: [{
                text: "Veuillez soumettre votre candidature au plus tard le 30 octobre.",
                correct: true
            },
            {
                text: "Les candidats doivent appliquer pour un poste en utilisant la plateforme en ligne.",
                correct: false
            },
            {
                text: "J'ai eu de la difficulté à procéder le paiement pour les fournitures scolaires.",
                correct: false
            },
            {
                text: "Nous allons adresser la problématique du financement durant la réunion de demain.",
                correct: false
            }
        ],
        explanation: "« Soumettre sa candidature » est l'expression française correcte. Les autres phrases contiennent des anglicismes : « appliquer pour un poste » (calque de apply for a position → postuler), « procéder le paiement » (calque de process the payment → traiter le paiement), « adresser une problématique » (calque de address an issue → aborder un problème).",
        wrongExplanations: {
            "appliquer pour un poste": "Anglicisme : on postule à un poste, on ne s'y « applique » pas.",
            "procéder le paiement": "Anglicisme : « procéder » est intransitif en français ; on dit « effectuer » ou « traiter » le paiement.",
            "adresser la problématique": "Double anglicisme : « adresser » au sens de traiter (to address) et « problématique » en lieu de « problème » ou « enjeu »."
        },
        reference: "Le français apprivoisé, chapitre sur les anglicismes syntaxiques et lexicaux en contexte professionnel."
    },
    {
        id: 29,
        text: "Quel est le sens correct du verbe « pallier » ?",
        options: [{
                text: "Pallier à un problème (verbe transitif indirect)",
                correct: false
            },
            {
                text: "Pallier de ce problème (verbe transitif indirect)",
                correct: false
            },
            {
                text: "Pallier un problème (verbe transitif direct)",
                correct: true
            },
            {
                text: "Pallier avec ce problème (verbe transitif indirect)",
                correct: false
            }
        ],
        explanation: "« Pallier » est un verbe transitif direct : il se construit sans préposition. On dit « pallier un inconvénient », non « pallier à un inconvénient ». L'usage courant avec « à » est considéré comme une faute en français soigné.",
        wrongExplanations: {
            "pallier à": "Faute fréquente par analogie avec « remédier à » ou « obvier à » ; « pallier » est transitif direct.",
            "pallier de": "Construction inexistante en français.",
            "pallier avec": "Construction inexistante en français."
        },
        reference: "Le français apprivoisé, section sur les verbes transitifs directs et indirects souvent confondus."
    },
    {
        id: 30,
        text: "Complétez la phrase en choisissant l'adjectif de couleur correctement accordé : « Les murs des classes sont peints de couleurs [bleu-vert / bleu-verte / bleus-verts / bleu-verts]. »",
        options: [{
                text: "bleus-verts",
                correct: false
            },
            {
                text: "bleu-vert",
                correct: true
            },
            {
                text: "bleu-verte",
                correct: false
            },
            {
                text: "bleu-verts",
                correct: false
            }
        ],
        explanation: "Les adjectifs de couleur composés (formés de deux adjectifs ou d'un adjectif et d'un nom) sont invariables en genre et en nombre. « Bleu-vert » reste donc invariable quelle que soit la situation.",
        wrongExplanations: {
            "bleus-verts": "On ne peut accorder un adjectif de couleur composé.",
            "bleu-verte": "On ne peut accorder un adjectif de couleur composé en genre.",
            "bleu-verts": "On ne peut accorder un adjectif de couleur composé en nombre seulement."
        },
        reference: "Le français apprivoisé, section sur l'accord des adjectifs de couleur simples, composés et dérivés de noms."
    },
    {
        id: 31,
        text: "Accordez correctement l'adjectif qualificatif dans la phrase : « Elle a eu les yeux [mi-clos / mi-close / mis-clos / mi-clot]. »",
        options: [{
                text: "mi-clot",
                correct: false
            },
            {
                text: "mi-clos",
                correct: true
            },
            {
                text: "mi-close",
                correct: false
            },
            {
                text: "mis-clos",
                correct: false
            }
        ],
        explanation: "« Mi- » est un préfixe invariable. L'adjectif qui le suit s'accorde normalement : « mi-close » pour le féminin singulier si l'adjectif était seul, mais dans « mi-clos », l'usage figé et le dictionnaire retiennent « mi-clos » comme forme invariable dans cette locution.",
        wrongExplanations: {
            "mi-clot": "Forme inexistante.",
            "mi-close": "« Mi- » étant invariable, et la locution étant figée, on écrit « mi-clos » même au féminin.",
            "mis-clos": "« Mis » serait un participe passé de « mettre », sans rapport ici."
        },
        reference: "Le français apprivoisé, section sur les préfixes invariables (mi-, semi-, demi-) et les adjectifs composés."
    },
    {
        id: 32,
        text: "Choisissez la meilleure façon de rédiger une formule de politesse formelle pour un courriel de clôture.",
        options: [{
                text: "Veuillez agréer, Madame la Directrice, l'expression de ma considération distinguée.",
                correct: false
            },
            {
                text: "Dans l'attente de vos nouvelles, je vous prie d'agréer, Monsieur le Directeur, l'expression de mes salutations distinguées.",
                correct: true
            },
            {
                text: "Au plaisir de vous lire, cordialement.",
                correct: false
            },
            {
                text: "En vous souhaitant une bonne journée, je vous salue.",
                correct: false
            }
        ],
        explanation: "La formule de politesse formelle complète comprend : une expression d'attente ou de disponibilité, le verbe agréer ou prier d'agréer, la civilité du destinataire intercalée, et l'expression de sentiments. La proposition 2 respecte toutes ces conventions.",
        wrongExplanations: {
            "considération distinguée": "« Considération distinguée » convient à des autorités ou dans un registre très protocolaire ; « salutations distinguées » est plus courant.",
            "Au plaisir de vous lire": "Registre courant, insuffisamment formel pour un contexte professionnel institutionnel.",
            "En vous souhaitant": "Formule trop familière pour un courriel formel."
        },
        reference: "Le français apprivoisé, chapitre sur la correspondance professionnelle : formules d'appel et de clôture."
    },
    {
        id: 33,
        text: "Quelle ponctuation convient le mieux pour séparer les éléments de cette liste complexe : « Le plan comporte plusieurs phases : la phase I, soit la consultation ; la phase II, c'est-à-dire l'analyse ; et la phase III, l'implantation. »",
        options: [{
                text: "Le point-virgule (;)",
                correct: true
            },
            {
                text: "La virgule (,)",
                correct: false
            },
            {
                text: "Le deux-points (:)",
                correct: false
            },
            {
                text: "Le point (.)",
                correct: false
            }
        ],
        explanation: "Lorsque les éléments d'une liste contiennent déjà des virgules internes (comme des appositions), on utilise le point-virgule pour séparer les éléments principaux et éviter toute ambiguïté.",
        wrongExplanations: {
            "La virgule": "Créerait de la confusion puisque des virgules sont déjà présentes à l'intérieur de chaque élément.",
            "Le deux-points": "Introduit la liste, ne sert pas à séparer ses éléments.",
            "Le point": "Clôt une phrase ; ne peut pas être utilisé à l'intérieur d'une liste."
        },
        reference: "Le français apprivoisé, section sur le point-virgule dans les listes complexes."
    },
    {
        id: 34,
        text: "Laquelle des phrases suivantes illustre le bon usage des paronymes « allusion » et « illusion » ?",
        options: [{
                text: "Le directeur général a fait allusion au fait qu'il ne faut pas se faire d'allusions sur le succès du projet.",
                correct: false
            },
            {
                text: "La direction se fait des illusions sur l'efficacité de la mesure, car le rapport ne fait aucune allusion aux résultats escomptés.",
                correct: true
            },
            {
                text: "La nouvelle politique crée l'illusion que le problème est résolu, mais ce n'est qu'une allusion.",
                correct: false
            },
            {
                text: "Le conférencier a fait une illusion au programme en cours.",
                correct: false
            }
        ],
        explanation: "« Illusion » = fausse perception de la réalité. « Allusion » = référence indirecte à quelque chose. La phrase 2 utilise les deux termes correctement dans leur sens propre.",
        wrongExplanations: {
            "d'allusions sur le succès": "On ne « se fait pas des allusions » ; le bon terme est « illusions ».",
            "ce n'est qu'une allusion": "Une allusion n'est pas une fausse apparence ; il faudrait « illusion ».",
            "fait une illusion au programme": "On ne fait pas une « illusion à » ; le bon terme est « allusion »."
        },
        reference: "Le français apprivoisé, section sur les paronymes et les confusions lexicales fréquentes."
    },
    {
        id: 35,
        text: "Comment doit-on écrire le nombre dans le contexte suivant : « Le comité a célébré les [quatre-vingts] ans de la fondation. »",
        options: [{
                text: "quatre-vingt",
                correct: false
            },
            {
                text: "quatre-vingts",
                correct: true
            },
            {
                text: "quatrevingts",
                correct: false
            },
            {
                text: "quatres-vingts",
                correct: false
            }
        ],
        explanation: "« Quatre-vingts » prend un s quand il est employé seul (non suivi d'un autre nombre). Ici, « quatre-vingts ans » n'est pas suivi d'un autre chiffre, donc le s est requis. La réforme orthographique permet aussi d'écrire « quatre-vingt » sans s, mais la forme traditionnelle avec s reste correcte et recommandée.",
        wrongExplanations: {
            "quatre-vingt": "Sans s uniquement si suivi d'un autre nombre (quatre-vingt-deux) ou comme adjectif ordinal.",
            "quatrevingts": "Soudure sans trait d'union : non conforme à l'orthographe française.",
            "quatres-vingts": "« Quatre » est invariable dans les nombres composés."
        },
        reference: "Le français apprivoisé, section sur l'orthographe des nombres : accord de vingt et de cent."
    },
    {
        id: 36,
        text: "Choisissez la phrase où l'expression de la cause est correctement utilisée.",
        options: [{
                text: "Du fait qu'il y a eu un manque de financement, la mesure n'a pas été mise en place.",
                correct: true
            },
            {
                text: "Sous prétexte que les inscriptions ont augmenté, l'école doit embaucher.",
                correct: false
            },
            {
                text: "Étant donné qu'il est en congé, qu'il ne pourra pas assister à la réunion.",
                correct: false
            },
            {
                text: "Suite à des imprévus, la conférence a été reportée.",
                correct: false
            }
        ],
        explanation: "« Du fait que » introduit correctement une cause réelle et établie. La phrase 1 est syntaxiquement et sémantiquement correcte.",
        wrongExplanations: {
            "Sous prétexte que": "Implique une cause invoquée mais jugée non valable ou trompeuse ; ici le contexte est factuel.",
            "Étant donné que… qu'il": "Double « que » fautif : la conjonction « étant donné que » ne se cumule pas avec un second « que ».",
            "Suite à": "Anglicisme grammatical ; la forme correcte est « à la suite de » (locution prépositionnelle)."
        },
        reference: "Le français apprivoisé, chapitre sur les conjonctions et locutions causales."
    },
    {
        id: 37,
        text: "Quelle phrase est la mieux rédigée du point de vue de la syntaxe et du vocabulaire ?",
        options: [{
                text: "L'équipe a fait face à un problème, lequel nous avons résolu rapidement.",
                correct: false
            },
            {
                text: "L'équipe a rencontré un problème que nous avons résolu rapidement.",
                correct: true
            },
            {
                text: "L'équipe a fait face au problème, ce qu'on a résolu rapidement.",
                correct: false
            },
            {
                text: "L'équipe a fait face à un problème, mais nous avons résolu celui-ci rapidement.",
                correct: false
            }
        ],
        explanation: "« Rencontrer un problème » est la collocation standard en français professionnel (évite l'anglicisme « faire face »). La relative « que nous avons résolu » est correcte et concise.",
        wrongExplanations: {
            "lequel nous avons résolu": "« Lequel » est grammaticalement lourd ici ; « que » suffit et est plus courant.",
            "ce qu'on a résolu": "« On » est trop familier ; « ce que » ne peut remplacer « lequel » dans ce contexte de manière naturelle.",
            "résolu celui-ci": "« Celui-ci » crée une rupture inutile ; la relative intégrée est plus fluide."
        },
        reference: "Le français apprivoisé, section sur la subordination relative et les collocations professionnelles."
    },
    {
        id: 38,
        text: "Choisissez la meilleure phrase pour exprimer l'idée de simultanéité de deux actions.",
        options: [{
                text: "Au fur et à mesure que les parents recevaient une note de service, ils étaient informés.",
                correct: true
            },
            {
                text: "Les parents étaient informés pendant qu'ils ont reçu une note de service.",
                correct: false
            },
            {
                text: "Les parents ont été informés qu'ils ont reçu une note de service.",
                correct: false
            },
            {
                text: "Tandis que les parents ont reçu une note de service, ils étaient informés.",
                correct: false
            }
        ],
        explanation: "« Au fur et à mesure que » exprime parfaitement la simultanéité progressive. L'accord des temps (imparfait / imparfait) est cohérent pour des actions simultanées continues.",
        wrongExplanations: {
            "pendant qu'ils ont reçu": "Discordance : « pendant que » requiert l'imparfait, non le passé composé.",
            "informés qu'ils ont reçu": "Confusion syntaxique : « que » introduit ici une complétive, non une simultanéité.",
            "tandis que… ont reçu": "« Tandis que » suivi du passé composé brise la simultanéité ; il faut l'imparfait."
        },
        reference: "Le français apprivoisé, section sur la concordance des temps et l'expression de la simultanéité."
    },
    {
        id: 39,
        text: "Quelle est la meilleure ponctuation pour la phrase : « Si vous avez des questions le service des ressources humaines est à votre disposition. »",
        options: [{
                text: "Si vous avez des questions, le service des ressources humaines est à votre disposition.",
                correct: true
            },
            {
                text: "Si vous avez des questions. Le service des ressources humaines est à votre disposition.",
                correct: false
            },
            {
                text: "Si vous avez des questions ; le service des ressources humaines est à votre disposition.",
                correct: false
            },
            {
                text: "Si vous avez des questions le service des ressources humaines est à votre disposition :",
                correct: false
            }
        ],
        explanation: "Une proposition subordonnée conditionnelle placée en tête de phrase est séparée de la proposition principale par une virgule. C'est la règle générale pour tout groupe circonstanciel antéposé.",
        wrongExplanations: {
            "Point après questions": "Le point clôt une phrase ; il ne peut pas séparer une subordonnée de sa principale.",
            "Point-virgule": "Le point-virgule sépare des propositions indépendantes ; ici les deux propositions sont liées par un rapport de condition.",
            "Deux-points à la fin": "Le deux-points introduit ce qui suit logiquement ; son placement en fin de phrase ici est fautif et illogique."
        },
        reference: "Le français apprivoisé, chapitre sur la ponctuation : la virgule après les subordonnées circonstancielles antéposées."
    },
    {
        id: 40,
        text: "Corrigez l'ambiguïté de cette phrase : « Le directeur a annoncé aux enseignants la décision qui a provoqué des inquiétudes. »",
        options: [{
                text: "Le directeur a annoncé la décision aux enseignants qui a provoqué des inquiétudes.",
                correct: false
            },
            {
                text: "Les options A, B et D sont correctes.",
                correct: false
            },
            {
                text: "La décision que le directeur a annoncée aux enseignants a provoqué des inquiétudes.",
                correct: true
            },
            {
                text: "Ce qui a provoqué des inquiétudes, c'est la décision annoncée par le directeur.",
                correct: false
            },
            {
                text: "Le directeur a annoncé aux enseignants la décision, ce qui a provoqué des inquiétudes.",
                correct: false
            }
        ],
        explanation: "La phrase originale est ambiguë car « qui » peut référer à la décision ou aux enseignants. La proposition 3 lève toute ambiguïté en plaçant « la décision » comme sujet et en utilisant une relative correctement accordée (« annoncée »).",
        wrongExplanations: {
            "qui a provoqué (après enseignants)": "Déplace l'ambiguïté sans la résoudre : « qui » semble maintenant référer aux enseignants.",
            "Les options A, B et D": "Proposition piège : seule la proposition C lève complètement l'ambiguïté de façon formelle.",
            "Ce qui a provoqué… c'est": "Phrase clivée acceptable à l'oral, mais moins précise à l'écrit formel.",
            "la décision, ce qui": "« Ce qui » est vague et peut encore référer à l'annonce entière, pas uniquement à la décision."
        },
        reference: "Le français apprivoisé, section sur la syntaxe de la phrase complexe et la levée d'ambiguïté par la restructuration."
    },
    {
        id: 41,
        text: "Lisez cette phrase : « Le nouveau directeur, par son ascendant, a réussi à mobiliser toutes les équipes autour de la vision du Conseil. » Que signifie le mot « ascendant » dans ce contexte ?",
        options: [{
                text: "Son rang hiérarchique supérieur.",
                correct: false
            },
            {
                text: "Le fait qu'il est un parent d'une génération précédente.",
                correct: false
            },
            {
                text: "Son pouvoir d'influence morale et psychologique sur autrui.",
                correct: true
            },
            {
                text: "Sa capacité à monter rapidement dans l'organigramme.",
                correct: false
            }
        ],
        explanation: "Dans ce contexte, « ascendant » signifie l'autorité morale, le crédit, l'influence qu'une personne exerce sur d'autres par sa personnalité. C'est un sens figuré du mot, courant en français soutenu.",
        wrongExplanations: {
            "Rang hiérarchique": "Le rang s'exprime par « poste », « grade » ou « autorité formelle », non par « ascendant ».",
            "Parent d'une génération précédente": "C'est le sens de l'adjectif nominal « ascendant » en droit ou en généalogie, non en contexte de leadership.",
            "Monter dans l'organigramme": "Ce serait plutôt « ambition » ou « progression »."
        },
        reference: "Le français apprivoisé, section sur le vocabulaire du français soutenu : sens propre et figuré des mots."
    },
    {
        id: 42,
        text: "Quelle est la forme verbale correcte dans cette phrase administrative : « Je doute qu'il (faire) preuve de l'objectivité requise. »",
        options: [{
                text: "fera",
                correct: false
            },
            {
                text: "ferait",
                correct: false
            },
            {
                text: "fasse",
                correct: true
            },
            {
                text: "fait",
                correct: false
            }
        ],
        explanation: "« Douter que » (à la forme affirmative) exprime l'incertitude et appelle le subjonctif. La forme correcte est « fasse » (subjonctif présent de « faire »). Contrairement à « ne pas douter que » qui appelle l'indicatif, « douter que » impose le subjonctif.",
        wrongExplanations: {
            "fera": "Le futur de l'indicatif ne convient pas après un verbe de doute.",
            "ferait": "Le conditionnel exprimerait une hypothèse détachée, non le doute.",
            "fait": "L'indicatif présent est réservé aux contextes de certitude, à l'opposé du doute."
        },
        reference: "Le français apprivoisé, chapitre sur le subjonctif après les verbes d'opinion, de doute et de certitude."
    }
];