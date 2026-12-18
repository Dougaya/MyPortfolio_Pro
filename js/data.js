/**
 * ============================================================================
 * FICHIER DE CONTENU CENTRALISÉ — PORTFOLIO MOHAMED DOUGAYA TOURÉ
 * ============================================================================
 * Modifiez uniquement ce fichier pour mettre à jour vos textes, projets,
 * compétences, formations ou liens (en français et en anglais).
 */

window.PORTFOLIO_DATA = {
  /**
   * Paramètres généraux, chemins de fichiers et liens externes.
   * Placez votre photo dans "assets/photo.jpg" et votre CV dans "assets/CV.pdf".
   */
  config: {
    name: "Mohamed Dougaya TOURÉ",
    shortName: "Dougaya",
    initials: "MDT",
    email: "mohameddougaya@gmail.com",

    // Chemins des fichiers locaux (placeholders à remplacer dans le dossier /assets)
photoPath: "assets/image_port-Picsart-BackgroundRemover.png",
    photoFallback: "assets/avatar-placeholder.svg",
    cvPath: "assets/CV.pdf",
    cvDownloadName: "CV_Mohamed_Dougaya_TOURE.pdf",

    // Formulaire de contact :
    // Collez votre URL Formspree (ex: "https://formspree.io/f/xxxxxxxx")
    // ou laissez "" pour utiliser le client mail (mailto:).
    formspreeEndpoint: "https://formspree.io/f/mljnwwag",

    // Icônes technologiques affichées sous les boutons du Hero
    techStrip: [
      { id: "python", label: "Python", icon: "assets/icons/tech/python.svg" },
      { id: "sql", label: "SQL", icon: "assets/icons/tech/sql-try.svg" },
      { id: "r", label: "R", icon: "assets/icons/tech/r.svg" },
      { id: "excel", label: "Excel", icon: "assets/icons/tech/excel2.svg" },
      { id: "powerbi", label: "Power BI", icon: "assets/icons/tech/powerbi.svg" },
      { id: "git", label: "Git", icon: "assets/icons/tech/git.svg" },
      { id: "scikit-learn", label: "Scikit-Learn", icon: "assets/icons/tech/scikit-learn.svg" },
      { id: "machine-learning", label: "Machine Learning", icon: "assets/icons/tech/machine-learning.svg" },
      { id: "nlp", label: "NLP", icon: "assets/icons/tech/nlp.svg" },
      { id: "opencv", label: "OpenCV", icon: "assets/icons/tech/opencv.svg" },
      { id: "nextjs", label: "Next.js", icon: "assets/icons/tech/nextjs.svg" },
      { id: "jupyter", label: "Jupyter", icon: "assets/icons/tech/jupyter.svg" }
    ],

    // Liens sociaux et profils
    links: {
      github: "https://github.com/Dougaya",
      huggingface: "https://huggingface.co/Dougaya",
      kaggle: "https://www.kaggle.com/mohameddougayatour",
      whatsapp: "https://wa.me/224629874211",
      linkedin: "https://www.linkedin.com/in/mohameddougaya/"
    }
  },

  /**
   * Contenu en Français (langue par défaut)
   */
  fr: {
    meta: {
      title: "Mohamed Dougaya TOURÉ — Data Analyst & Data Scientist",
      description:
        "Portfolio de Mohamed Dougaya TOURÉ : Mathématicien, Data Analyst, Data Scientist et Ingénieur Machine Learning à Conakry, Guinée. Projets en Data Science, Machine Learning et IA."
    },
    nav: {
      about: "À propos",
      experience: "Expérience",
      projects: "Projets",
      catalog: "Catalogue",
      skills: "Compétences",
      education: "Formation",
      languages: "Langues",
      contact: "Contact",
      cta: "Me contacter",
      themeToggleLabel: "Changer le thème (clair / sombre)",
      langToggleLabel: "Passer le site en anglais",
      menuOpenLabel: "Ouvrir le menu",
      menuCloseLabel: "Fermer le menu"
    },
    hero: {
      statusBadge: "Mathématiques Appliquées · Data & IA",
      greetingPrefix: "Bonjour, je suis",
      title: "Mathématicien – Data Analyst – Data Scientist – Ingénieur Machine Learning",
      tagline: "« Je conçois des solutions en Data et en Intelligence Artificielle pour répondre à des problèmes concrets. »",
      location: "Conakry, Guinée",
      primaryButton: "Voir mes projets",
      cvButton: "Télécharger mon CV",
      techLabel: "Langages de programmation, technologies et outils clés",
      codeCardTitle: "profil_data.py",
      codeLines: [
        { type: "comment", text: "# Profil Data & IA" },
        { type: "keyval", key: "nom", val: '"Mohamed Dougaya TOURÉ"' },
        { type: "keyval", key: "formation", val: '"Licence Maths Appliquées"' },
        { type: "keyval", key: "localisation", val: '"Conakry, Guinée"' },
        { type: "keyval", key: "stack", val: '["Python", "ML", "FastAPI", "OCR"]' },
        { type: "keyval", key: "passion", val: '"DATA & IA"' }
      ],
      photoAlt: "Photo de profil de Mohamed Dougaya TOURÉ",
      cvMissingAlert:
        "Le fichier CV (assets/CV.pdf) n'a pas encore été ajouté. Vous pouvez me le demander directement par email ou via le formulaire de contact."
    },
    about: {
      eyebrow: "À propos",
      heading: "Data Analyst, Data Scientist et Ingénieur IA",
      paragraphs: [
        "Je suis Data Analyst, Data Scientist et Ingénieur IA, avec une formation en mathématiques appliquées à l'UGANC. Lors de mon stage chez Orange Guinée, j'ai travaillé sur des sujets concrets comme la vérification d'identité, l'OCR et l'entraînement de modèles capables de reconnaître l'intention d'un client en Poular, Soussou et Malinké.",
        "J'aime partir d'un problème réel, analyser les données et construire une solution utile. Je travaille avec Python, SQL, Excel et Power BI pour nettoyer les données, créer des analyses et présenter des résultats clairs, puis avec le Machine Learning et les API pour aller jusqu'à la mise en pratique."
      ],
      ctaButton: "Voir mon parcours",
      highlights: [
        {
          value: "Orange",
          label: "Stagiaire Data Scientist / Ingénieur IA — Orange Summer Challenge (projet classé 2ᵉ)",
          icon: "ai"
        },
        {
          value: "15+",
          label: "Modèles d'IA déployés sur Hugging Face : vision, NLP, traduction, audio",
          icon: "sparkles"
        },
        {
          value: "3",
          label: "Projets Data Analysis · Churn MTN Nigeria · E-commerce · Enquête étudiants",
          icon: "chart"
        },
        {
          value: "UGANC 2026",
          label: "Licence en Mathématiques Appliquées",
          icon: "cap"
        }
      ]
    },
    experience: {
      eyebrow: "Parcours professionnel",
      heading: "Expérience",
      items: [
        {
          role: "Stagiaire Data Scientist / Ingénieur IA",
          company: "Orange Summer Challenge, Orange Guinée",
          period: "07/2026 – 10/2026",
          location: "Conakry, Guinée",
          highlights: [
            "Participé au développement de N'ma SIM, kiosque self-service de vente de SIM (projet classé 2ᵉ du challenge) : pipeline de vérification d'identité (KYC) avec extraction OCR des pièces d'identité et contrôles de validité des données.",
            "Préparé et structuré les jeux de données audio (soussou, poular, malinké) pour l'entraînement des modèles de reconnaissance vocale.",
            "Développé des API REST (FastAPI) et rédigé la documentation complète du système."
          ]
        },
        {
          role: "Data Analyst & Data Scientist",
          company: "Projets personnels et réalisations indépendantes",
          period: "2025 – aujourd'hui",
          location: "Conakry, Guinée",
          highlights: [
            "Réalisé plus de 10 projets de Data Analysis sur des données de churn, d'e-commerce et d'enquêtes, de la préparation des données jusqu'à l'interprétation des résultats.",
            "Utilisé Python, SQL, Excel et Power BI pour nettoyer les données, construire des indicateurs et présenter des analyses faciles à comprendre.",
            "Entraîné et déployé plus de 20 modèles d'IA sur Hugging Face, Streamlit Community Cloud et d'autres plateformes, notamment en vision par ordinateur et en NLP."
          ]
        }
      ]
    },
    projects: {
      eyebrow: "Réalisations sélectionnées",
      heading: "Projets récents",
      intro: "Une sélection de projets concrets en Data Analysis, Machine Learning et Intelligence Artificielle.",
      showMore: "Voir plus de projets",
      showLess: "Masquer les autres projets",
      viewLinkLabel: "Voir le projet",
      requestDetailsLabel: "Détails sur demande",
      items: [
        {
          number: "01",
          visual: "nmasim",
          title: "N'ma SIM : kiosque self-service de vente de SIM",
          period: "07/2026 – 10/2026",
          description:
            "Projet classé 2ᵉ du Orange Summer Challenge : vérification d'identité (KYC) avec OCR et jeux de données audio en soussou, poular et malinké.",
          tags: ["KYC", "OCR", "FastAPI", "Orange Guinée"],
          link: "https://huggingface.co/spaces/Dougaya/KYC-Guinea",
          linkLabel: "Voir la démo KYC"
        },
        {
          number: "02",
          visual: "huggingface",
          image: "assets/projects/huggingface.jpg",
          title: "Modèles d'IA sur Hugging Face",
          period: "06/2025 – présent",
          description:
            "Plus de 15 modèles déployés : vision, NLP, traduction multilingue, transcription audio.",
          tags: ["Hugging Face", "Vision", "NLP", "Traduction multilingue", "Transcription audio"],
          link: "https://huggingface.co/Dougaya",
          linkLabel: "Voir sur Hugging Face"
        },
        {
          number: "03",
          visual: "excel-bi",
          image: "assets/projects/excel.jpg",
          title: "Analyses de données sous Excel",
          period: "05/2026",
          description:
            "Études de cas sur l'attrition client (churn) MTN Nigeria et les données e-commerce : nettoyage et analyse exploratoire.",
          tags: ["Excel", "Nettoyage de données", "Analyse exploratoire", "Churn"],
          link: "",
          linkLabel: ""
        },
        {
          number: "04",
          visual: "survey",
          image: "assets/projects/student-survey-statistics.svg",
          title: "Collecte de données sur le quotidien des étudiants",
          period: "06/2026",
          description:
            "Projet académique mené à la Faculté des Sciences de l'UGANC : conception d'enquête et collecte structurée via KoboCollect.",
          tags: ["KoboCollect", "Collecte de données", "Analyse exploratoire", "UGANC"],
          link: "",
          linkLabel: ""
        },
        {
          number: "05",
          visual: "ml-chart",
          image: "assets/projects/knn-car-classification.svg",
          title: "Classification de voitures avec KNN",
          period: "07/2026",
          description:
            "Développement d'un modèle de Machine Learning permettant de classifier des véhicules (neufs ou d'occasion) à partir de leurs caractéristiques. Résultats : 78 % d'accuracy avec K = 23 (optimisation GridSearchCV).",
          tags: ["Python", "Scikit-learn", "KNN", "Machine Learning", "GridSearchCV"],
          link: "https://github.com/Dougaya/NoteBook_Project_ML_by_Dougaya/blob/main/classification-knn-cars/Copie_de_Clas_KNN_on_Car_Data.ipynb",
          linkLabel: "Voir le notebook"
        },
      ]
    },
    /**
     * Tous les projets, classés par type puis par secteur.
     * Pour en ajouter un : copiez un objet dans items du secteur concerné.
     * Déposez la miniature dans assets/projects/ et renseignez image
     * (jpg, png ou webp). Un secteur dont items est vide n'est pas affiché.
     */
    catalog: {
      eyebrow: "Portfolio complet",
      heading: "Projets",
      intro: "Découvrez une sélection de projets en Data Analysis, Machine Learning et Intelligence Artificielle, réalisés autour de problématiques concrètes.",
      filterAll: "Tous",
      filtersLabel: "Filtrer les projets par type",
      showMore: "Voir plus de projets",
      showLess: "Voir moins",
      emptyType: "Aucun projet dans cette catégorie pour le moment.",
      types: [
        {
          id: "data-science",
          name: "Data Science et IA",
          sectors: [
            {
              name: "Banque",
              items: []
            },
            {
              name: "Télécom",
              items: []
            },
            {
              name: "Intelligence artificielle",
              items: [
                {
                  title: "Projets IA sur Hugging Face",
                  visual: "huggingface",
                  image: "assets/projects/huggingface.jpg",
                  period: "06/2025 – présent",
                  description: "Découvrir les différents Spaces Hugging Face et leurs démonstrations IA.",
                  tags: ["Hugging Face", "17 Spaces"],
                  link: "https://huggingface.co/Dougaya/spaces",
                  linkLabel: "Voir les Spaces"
                },
                {
                  title: "Classification de voitures avec KNN",
                  visual: "ml-chart",
                  image: "assets/projects/knn-car-classification.svg",
                  period: "07/2026",
                  description:
                    "Développement d'un modèle de Machine Learning permettant de classifier des véhicules (neufs ou d'occasion) à partir de leurs caractéristiques. Résultats : 78 % d'accuracy avec K = 23 (optimisation GridSearchCV).",
                  tags: ["Python", "Scikit-learn", "KNN", "Machine Learning", "GridSearchCV"],
                  link: "https://github.com/Dougaya/NoteBook_Project_ML_by_Dougaya/blob/main/classification-knn-cars/Copie_de_Clas_KNN_on_Car_Data.ipynb",
                  linkLabel: "Voir le notebook"
                }
              ]
            },
            {
              name: "Hugging Face Spaces",
              items: [
                {
                  title: "N'ma SIM KYC",
                  visual: "nmasim",
                  period: "2025",
                  description: "Vérification d'identité par dépôt de la pièce d'identité et d'un selfie.",
                  tags: ["KYC", "OCR", "Identité"],
                  link: "https://huggingface.co/spaces/Dougaya/KYC-Guinea",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "BagTrack",
                  visual: "huggingface",
                  period: "2025",
                  description: "Détection et suivi d'objets avec YOLOv8 et DeepSORT.",
                  tags: ["YOLOv8", "DeepSORT", "Computer Vision"],
                  link: "https://huggingface.co/spaces/Dougaya/BagTrack",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "YOLOv8 Object Detection",
                  visual: "huggingface",
                  period: "2025",
                  description: "Détection d'objets sur des images et des vidéos avec YOLOv8.",
                  tags: ["YOLOv8", "Détection d'objets"],
                  link: "https://huggingface.co/spaces/Dougaya/YOLOv8_Object_Detection",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Traduction Multilingue",
                  visual: "huggingface",
                  period: "2025",
                  description: "Traduction rapide de textes avec des modèles d'IA pré-entraînés.",
                  tags: ["NLP", "Traduction", "Multilingue"],
                  link: "https://huggingface.co/spaces/Dougaya/Traduction_Multilingue",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Text Transcription",
                  visual: "huggingface",
                  period: "2025",
                  description: "Transcription d'enregistrements audio et de la voix captée au microphone.",
                  tags: ["Audio", "Transcription", "Speech-to-Text"],
                  link: "https://huggingface.co/spaces/Dougaya/Audio_Transcription",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Segmentation Objets Avec YOLOv8",
                  visual: "huggingface",
                  period: "2025",
                  description: "Segmentation d'objets sur des images et des vidéos avec YOLOv8.",
                  tags: ["YOLOv8", "Segmentation", "Computer Vision"],
                  link: "https://huggingface.co/spaces/Dougaya/Segmentation_objets_avec_YOLOv8",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Génération d'images",
                  visual: "huggingface",
                  period: "2025",
                  description: "Génération d'images à partir d'une description écrite.",
                  tags: ["Génération d'images", "IA générative"],
                  link: "https://huggingface.co/spaces/Dougaya/GENERATION_IMAGE",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Description automatique d'images",
                  visual: "huggingface",
                  period: "2025",
                  description: "Génération automatique de descriptions d'images en français et en anglais.",
                  tags: ["Image Captioning", "Vision", "Multilingue"],
                  link: "https://huggingface.co/spaces/Dougaya/Description_Automatique_d_Images_avec_IA",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Texte Traduction EN-FR / FR-EN",
                  visual: "huggingface",
                  period: "2025",
                  description: "Traduction de textes du français vers l'anglais et de l'anglais vers le français.",
                  tags: ["NLP", "Traduction", "Anglais", "Français"],
                  link: "https://huggingface.co/spaces/Dougaya/Texte_Traduction_EN-FR__FR-EN",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Résumeur de texte",
                  visual: "huggingface",
                  period: "2025",
                  description: "Résumé automatique d'un texte à l'aide de différents modèles.",
                  tags: ["NLP", "Résumé automatique"],
                  link: "https://huggingface.co/spaces/Dougaya/Resumer_un_texte",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Vérification de sentiments",
                  visual: "huggingface",
                  period: "2025",
                  description: "Analyse du sentiment exprimé dans des tweets en français.",
                  tags: ["NLP", "Sentiment Analysis", "Français"],
                  link: "https://huggingface.co/spaces/Dougaya/Verification_Sentiments",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Classificateur CIFAR-10",
                  visual: "huggingface",
                  period: "2025",
                  description: "Classification d'images avec CNN sur CIFAR-10 (10 catégories). Résultat : 77 % d'accuracy sur les données de test. Technologies : Python, TensorFlow/Keras, Gradio.",
                  tags: ["Classification", "CIFAR-10", "Computer Vision"],
                  link: "https://github.com/Dougaya/NoteBook_Project_ML_by_Dougaya/tree/main/Image_classification_using_cnn_cifar10_Dataset",
                  linkLabel: "Voir Notebook",
                  link2: "https://huggingface.co/spaces/Dougaya/Classificateur_CIFAR-10",
                  linkLabel2: "Voir Space"
                },
                {
                  title: "Verification Souscrire Ou Pas",
                  visual: "huggingface",
                  period: "2025",
                  description: "Prédiction de la probabilité qu'un client souscrive à une offre à partir de ses données.",
                  tags: ["Machine Learning", "Classification", "Prédiction"],
                  link: "https://huggingface.co/spaces/Dougaya/verification_souscrire_ou_pas",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Chatbot Blague",
                  visual: "huggingface",
                  period: "2025",
                  description: "Chatbot humoristique capable de générer des blagues.",
                  tags: ["Chatbot", "Génération de texte"],
                  link: "https://huggingface.co/spaces/Dougaya/CHATBOT_BLAGUE",
                  linkLabel: "Ouvrir le Space"
                },
                {
                  title: "Text to Speech",
                  visual: "huggingface",
                  period: "2025",
                  description: "Conversion de texte en parole dans plusieurs langues.",
                  tags: ["Text-to-Speech", "Audio", "Multilingue"],
                  link: "https://github.com/Dougaya/NoteBook_Project_ML_by_Dougaya/tree/main/Text_to_Speech_CF",
                  linkLabel: "Voir Notebook",
                  link2: "https://huggingface.co/spaces/Dougaya/TEXT_TO_SPEEAK",
                  linkLabel2: "Voir Space"
                },
                {
                  title: "Prix voiture - prédiction",
                  visual: "huggingface",
                  period: "2025",
                  description: "Prédiction du prix de vente d'une voiture à partir de ses caractéristiques.",
                  tags: ["Machine Learning", "Régression", "Prédiction"],
                  link: "https://huggingface.co/spaces/Dougaya/prix_voiture-prediction",
                  linkLabel: "Ouvrir le Space"
                },
              ]
            }
          ]
        },
        {
          id: "data-analysis",
          name: "Analyse de données",
          sectors: [
            {
              name: "Télécom",
              items: [
                {
                  title: "Attrition client MTN Nigeria",
                  visual: "excel-bi",
                  image: "assets/projects/mtn-churn-statistics.svg",
                  period: "05/2026",
                  description:
                    "Étude de cas sur le churn des clients MTN Nigeria : nettoyage des données et analyse exploratoire sous Excel.",
                  tags: ["Excel", "Nettoyage de données", "Analyse exploratoire", "Churn"],
                  link: "",
                  linkLabel: ""
                }
              ]
            },
            {
              name: "Banque",
              items: []
            },
            {
              name: "Commerce",
              items: [
                {
                  title: "Analyse e-commerce",
                  visual: "excel-bi",
                  image: "assets/projects/ecommerce-statistics.svg",
                  period: "05/2026",
                  description:
                    "Étude de cas sur des données e-commerce : nettoyage et analyse exploratoire sous Excel.",
                  tags: ["Excel", "Nettoyage de données", "Analyse exploratoire", "E-commerce"],
                  link: "",
                  linkLabel: ""
                }
              ]
            },
            {
              name: "Éducation",
              items: [
                {
                  title: "Collecte de données sur le quotidien des étudiants",
                  visual: "survey",
                  image: "assets/projects/student-survey-statistics.svg",
                  period: "06/2026",
                  description:
                    "Projet académique mené à la Faculté des Sciences de l'UGANC : conception d'enquête et collecte structurée via KoboCollect.",
                  tags: ["KoboCollect", "Collecte de données", "Analyse exploratoire", "UGANC"],
                  link: "",
                  linkLabel: ""
                }
              ]
            }
          ]
        }
      ]
    },
    skills: {
      eyebrow: "Compétences techniques",
      heading: "Domaines, méthodes & outils",
      categories: [
        {
          name: "Data Analysis & Business Intelligence",
          icon: "analytics",
          items: [
            "Nettoyage et préparation des données",
            "Analyse exploratoire (EDA)",
            "Statistiques descriptives et inférentielles",
            "Indicateurs et interprétation des résultats",
            "Excel : formules, tableaux croisés et analyses",
            "Power BI : rapports et visualisation",
            "Python : Pandas et NumPy",
            "SQL : sélection, jointures et agrégations",
            "KoboCollect : conception et collecte d'enquêtes"
          ]
        },
        {
          name: "Machine Learning & Data Science",
          icon: "ml",
          items: [
            "Préparation des jeux de données",
            "Feature engineering",
            "Classification et régression",
            "Prédiction du churn et de la souscription",
            "Random Forest et XGBoost",
            "Scikit-learn",
            "Évaluation et comparaison de modèles",
            "Analyse des résultats et des erreurs"
          ]
        },
        {
          name: "Computer Vision & OCR",
          icon: "ai",
          items: [
            "Détection d'objets avec YOLOv8",
            "Segmentation d'objets",
            "Suivi d'objets avec DeepSORT",
            "Classification d'images (CIFAR-10)",
            "OCR avec PP-OCR et EasyOCR",
            "OpenCV",
            "Description automatique d'images",
            "Projet N'ma SIM KYC : vérification d'identité et extraction OCR"
          ]
        },
        {
          name: "NLP, audio & IA générative",
          icon: "ai",
          items: [
            "Analyse de sentiments",
            "Résumé automatique de textes",
            "Traduction français-anglais et multilingue",
            "Transcription audio et speech-to-text",
            "Text-to-speech",
            "Reconnaissance d'intention en Poular, Soussou et Malinké",
            "Génération d'images et de texte",
            "Hugging Face Transformers"
          ]
        },
        {
          name: "Mathématiques appliquées",
          icon: "math",
          items: [
            "Algèbre linéaire et espaces vectoriels : vecteurs, matrices et systèmes linéaires",
            "Algorithmique",
            "Calcul numérique",
            "Probabilités et variables aléatoires",
            "Statistiques descriptives et inférentielles",
            "Régression et corrélation",
            "Optimisation et fonctions objectif",
            "Raisonnement logique et résolution de problèmes"
          ]
        },
        {
          name: "API, déploiement & outils",
          icon: "code",
          items: [
            "FastAPI et conception d'API REST",
            "Intégration de modèles dans une application",
            "Déploiement sur Hugging Face Spaces",
            "Déploiement sur Streamlit Community Cloud",
            "SQLite",
            "React et Next.js",
            "Git et GitHub",
            "Jupyter, Google Colab et Kaggle",
            "VS Code"
          ]
        }
      ]
    },
    education: {
      eyebrow: "Parcours académique & certifications",
      heading: "Formation et certifications",
      items: [
        {
          title: "Google Data Analytics",
          institution: "Certification professionnelle",
          period: "En cours d'obtention",
          detail: "Parcours de formation certifiant en analyse de données.",
          status: "in-progress"
        },
        {
          title: "1000TechLeaders Édition 2 (Data Science & IA)",
          institution: "Nimba Hub Academy",
          period: "09/2026",
          detail: "Programme intensif en Data Science et Intelligence Artificielle.",
          status: "completed"
        },
        {
          title: "Licence en Mathématiques Appliquées",
          institution: "UGANC (Université Gamal Abdel Nasser de Conakry)",
          period: "2023 – 2026",
          detail: "Diplôme en cours de délivrance.",
          status: "completed"
        },
        {
          title: "Certificat d'IA niveau intermédiaire",
          institution: "Orange Digital Center Conakry",
          period: "07/2025",
          detail: "Formation pratique en intelligence artificielle.",
          status: "completed"
        },
        {
          title: "Baccalauréat Sciences Mathématiques",
          institution: "Lycée Amilcar Cabral, Mamou",
          period: "2023",
          detail: "Mention Assez Bien.",
          status: "completed"
        }
      ]
    },
    languages: {
      eyebrow: "Communication",
      heading: "Langues",
      items: [
        { name: "Français", level: "Courant" },
        { name: "Anglais", level: "Intermédiaire" }
      ]
    },
    contact: {
      eyebrow: "Échangeons ensemble",
      heading: "Contact",
      intro:
        "Une question sur mon parcours, mes projets en Data & IA ou une opportunité académique ou professionnelle ? Écrivez-moi directement par email ou via le formulaire ci-contre.",
      emailLabel: "Email",
      copyEmailLabel: "Copier",
      copiedFeedback: "Email copié dans le presse-papiers !",
      copyErrorFeedback: "Impossible de copier l’email. Vous pouvez le sélectionner et le copier manuellement.",
      locationLabel: "Localisation",
      profilesLabel: "Suivez mes travaux",
      form: {
        nameLabel: "Nom complet",
        namePlaceholder: "Votre nom ou institution",
        emailLabel: "Votre email",
        emailPlaceholder: "nom@institution.com",
        subjectLabel: "Objet",
        subjectPlaceholder: "Échange à propos de votre profil Data & IA",
        messageLabel: "Message",
        messagePlaceholder: "Écrivez votre message...",
        submitButton: "Envoyer le message",
        sendingButton: "Envoi en cours...",
        successMessage: "Merci ! Votre message a bien été envoyé.",
        mailtoNotice:
          "Votre client de messagerie va s'ouvrir pour envoyer le message à mohameddougaya@gmail.com.",
        errorMessage:
          "Une erreur s'est produite lors de l'envoi. Vous pouvez m'écrire directement à mohameddougaya@gmail.com."
      }
    },
    footer: {
      copyright: "© 2026 Mohamed Dougaya TOURÉ. Tous droits réservés.",
      backToTop: "Haut de page"
    }
  },

  /**
   * English content (switchable via FR / EN button)
   */
  en: {
    meta: {
      title: "Mohamed Dougaya TOURÉ — Data Analyst & Data Scientist",
      description:
        "Portfolio of Mohamed Dougaya TOURÉ: Mathematician, Data Analyst, Data Scientist, and Machine Learning Engineer based in Conakry, Guinea. Projects in Data Science, Machine Learning, and AI."
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      catalog: "Catalog",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
      contact: "Contact",
      cta: "Get in touch",
      themeToggleLabel: "Toggle light / dark theme",
      langToggleLabel: "Switch language to French",
      menuOpenLabel: "Open navigation menu",
      menuCloseLabel: "Close navigation menu"
    },
    hero: {
      statusBadge: "Applied Mathematics · Data & AI",
      greetingPrefix: "Hi, I'm",
      title: "Mathematician – Data Analyst – Data Scientist – Machine Learning Engineer",
      tagline: "“I build Data and Artificial Intelligence solutions to solve practical problems.”",
      location: "Conakry, Guinea",
      primaryButton: "View My Work",
      cvButton: "Download CV",
      techLabel: "Programming languages, technologies & key tools",
      codeCardTitle: "data_profile.py",
      codeLines: [
        { type: "comment", text: "# Data & AI Profile" },
        { type: "keyval", key: "name", val: '"Mohamed Dougaya TOURÉ"' },
        { type: "keyval", key: "degree", val: '"BSc Applied Mathematics"' },
        { type: "keyval", key: "location", val: '"Conakry, Guinea"' },
        { type: "keyval", key: "stack", val: '["Python", "ML", "FastAPI", "OCR"]' },
        { type: "keyval", key: "passion", val: '"DATA & IA"' }
      ],
      photoAlt: "Profile photo of Mohamed Dougaya TOURÉ",
      cvMissingAlert:
        "The resume PDF (assets/CV.pdf) has not been uploaded yet. Please reach out via email or the contact form to request it."
    },
    about: {
      eyebrow: "About Me",
      heading: "Data Analyst, Data Scientist and AI Engineer",
      paragraphs: [
        "I am a Data Analyst, Data Scientist and AI Engineer with a background in Applied Mathematics at UGANC. During my internship at Orange Guinea, I worked on practical topics such as identity verification, OCR, and training models to recognize customer intent in Pular, Susu, and Malinke.",
        "I like starting with a real problem, analyzing the data, and building something useful. I use Python, SQL, Excel, and Power BI to clean data, create analyses, and communicate clear results, then Machine Learning and APIs to turn ideas into practical solutions."
      ],
      ctaButton: "Explore experience",
      highlights: [
        {
          value: "Orange",
          label: "Data Scientist / AI Engineer Intern — Orange Summer Challenge (2nd place project)",
          icon: "ai"
        },
        {
          value: "15+",
          label: "AI models deployed on Hugging Face: vision, NLP, translation, audio",
          icon: "sparkles"
        },
        {
          value: "3",
          label: "Data Analysis projects · MTN Nigeria churn · E-commerce · Student survey",
          icon: "chart"
        },
        {
          value: "UGANC 2026",
          label: "BSc in Applied Mathematics",
          icon: "cap"
        }
      ]
    },
    experience: {
      eyebrow: "Work History",
      heading: "Experience",
      items: [
        {
          role: "Data Scientist / AI Engineer Intern",
          company: "Orange Summer Challenge, Orange Guinea",
          period: "07/2026 – 10/2026",
          location: "Conakry, Guinea",
          highlights: [
            "Contributed to N'ma SIM, a self-service SIM sales kiosk (project ranked 2nd in the challenge): identity verification (KYC) pipeline with OCR extraction from ID documents and data validity checks.",
            "Prepared and structured audio datasets (Susu, Pular, Malinke) used to train speech recognition models.",
            "Built REST APIs (FastAPI) and wrote the full system documentation."
          ]
        },
        {
          role: "Data Analyst & Data Scientist",
          company: "Personal projects and independent work",
          period: "2025 – present",
          location: "Conakry, Guinea",
          highlights: [
            "Completed more than 10 Data Analysis projects using churn, e-commerce, and survey datasets, from data preparation to results interpretation.",
            "Used Python, SQL, Excel, and Power BI to clean data, build indicators, and communicate clear findings.",
            "Trained and deployed more than 20 AI models on Hugging Face, Streamlit Community Cloud, and other platforms, including computer vision and NLP projects."
          ]
        }
      ]
    },
    projects: {
      eyebrow: "Featured Projects",
      heading: "Recent Work",
      intro: "A selection of practical projects in Data Analysis, Machine Learning, and Artificial Intelligence.",
      showMore: "See more projects",
      showLess: "Hide the other projects",
      viewLinkLabel: "View Project",
      requestDetailsLabel: "Details on request",
      items: [
        {
          number: "01",
          visual: "nmasim",
          title: "N'ma SIM: self-service SIM sales kiosk",
          period: "07/2026 – 10/2026",
          description:
            "Project ranked 2nd at the Orange Summer Challenge: identity verification (KYC) with OCR and audio datasets in Susu, Pular and Malinke.",
          tags: ["KYC", "OCR", "FastAPI", "Orange Guinea"],
          link: "https://huggingface.co/spaces/Dougaya/KYC-Guinea",
          linkLabel: "View KYC demo"
        },
        {
          number: "03",
          visual: "excel-bi",
          image: "assets/projects/excel.jpg",
          title: "Data Analysis in Excel",
          period: "05/2026",
          description:
            "MTN Nigeria customer churn and e-commerce datasets: data cleaning and exploratory analysis.",
          tags: ["Excel", "Data Cleaning", "Exploratory Analysis", "Churn"],
          link: "",
          linkLabel: ""
        },
        {
          number: "04",
          visual: "survey",
          image: "assets/projects/student-survey-statistics.svg",
          title: "Student Daily Life Data Collection",
          period: "06/2026",
          description:
            "Academic project at the Faculty of Sciences (UGANC) using KoboCollect for structured survey collection.",
          tags: ["KoboCollect", "Data Collection", "Exploratory Analysis", "UGANC"],
          link: "",
          linkLabel: ""
        },
        {
          number: "05",
          visual: "ml-chart",
          image: "assets/projects/knn-car-classification.svg",
          title: "Car Classification with KNN",
          period: "07/2026",
          description:
            "Development of a Machine Learning model to classify vehicles (new or used) based on their characteristics. Results: 78% accuracy with K = 23 (GridSearchCV optimization).",
          tags: ["Python", "Scikit-learn", "KNN", "Machine Learning", "GridSearchCV"],
          link: "https://github.com/Dougaya/NoteBook_Project_ML_by_Dougaya/blob/main/classification-knn-cars/Copie_de_Clas_KNN_on_Car_Data.ipynb",
          linkLabel: "View Notebook"
        },
      ]
    },
    catalog: {
      eyebrow: "Full portfolio",
      heading: "Projects",
      intro: "Explore a selection of Data Analysis, Machine Learning, and Artificial Intelligence projects built around practical problems.",
      filterAll: "All",
      filtersLabel: "Filter projects by type",
      showMore: "See more projects",
      showLess: "Show less",
      emptyType: "No projects in this category yet.",
      types: [
        {
          id: "data-science",
          name: "Data Science and AI",
          sectors: [
            {
              name: "Banking",
              items: []
            },
            {
              name: "Telecom",
              items: []
            },
            {
              name: "Artificial Intelligence",
              items: [
                {
                  title: "AI Models on Hugging Face",
                  visual: "huggingface",
                  image: "assets/projects/huggingface.jpg",
                  period: "06/2025 – present",
                  description:
                    "Over 15 deployed models spanning computer vision, NLP, multilingual translation, and audio transcription.",
                  tags: ["Hugging Face", "Computer Vision", "NLP", "Multilingual Translation", "Audio Transcription"],
                  link: "https://huggingface.co/Dougaya",
                  linkLabel: "View on Hugging Face"
                },
                {
                  title: "Car Classification with KNN",
                  visual: "ml-chart",
                  image: "assets/projects/knn-car-classification.svg",
                  period: "07/2026",
                  description:
                    "Development of a Machine Learning model to classify vehicles (new or used) based on their characteristics. Results: 78% accuracy with K = 23 (GridSearchCV optimization).",
                  tags: ["Python", "Scikit-learn", "KNN", "Machine Learning", "GridSearchCV"],
                  link: "https://github.com/Dougaya/NoteBook_Project_ML_by_Dougaya/blob/main/classification-knn-cars/Copie_de_Clas_KNN_on_Car_Data.ipynb",
                  linkLabel: "View Notebook"
                }
              ]
            },
            {
              name: "Hugging Face Spaces",
              items: [
                {
                  title: "N'ma SIM KYC",
                  visual: "nmasim",
                  period: "2025",
                  description: "Identity verification by submitting an identity document and a selfie.",
                  tags: ["KYC", "OCR", "Identity"],
                  link: "https://huggingface.co/spaces/Dougaya/KYC-Guinea",
                  linkLabel: "Open Space"
                },
                {
                  title: "BagTrack",
                  visual: "huggingface",
                  period: "2025",
                  description: "Object detection and tracking with YOLOv8 and DeepSORT.",
                  tags: ["YOLOv8", "DeepSORT", "Computer Vision"],
                  link: "https://huggingface.co/spaces/Dougaya/BagTrack",
                  linkLabel: "Open Space"
                },
                {
                  title: "YOLOv8 Object Detection",
                  visual: "huggingface",
                  period: "2025",
                  description: "Object detection on images and videos with YOLOv8.",
                  tags: ["YOLOv8", "Object Detection"],
                  link: "https://huggingface.co/spaces/Dougaya/YOLOv8_Object_Detection",
                  linkLabel: "Open Space"
                },
                {
                  title: "Multilingual Translation",
                  visual: "huggingface",
                  period: "2025",
                  description: "Fast text translation using pretrained AI models.",
                  tags: ["NLP", "Translation", "Multilingual"],
                  link: "https://huggingface.co/spaces/Dougaya/Traduction_Multilingue",
                  linkLabel: "Open Space"
                },
                {
                  title: "Text Transcription",
                  visual: "huggingface",
                  period: "2025",
                  description: "Transcription of audio recordings and live microphone input.",
                  tags: ["Audio", "Transcription", "Speech-to-Text"],
                  link: "https://huggingface.co/spaces/Dougaya/Audio_Transcription",
                  linkLabel: "Open Space"
                },
                {
                  title: "Object Segmentation with YOLOv8",
                  visual: "huggingface",
                  period: "2025",
                  description: "Object segmentation on images and videos with YOLOv8.",
                  tags: ["YOLOv8", "Segmentation", "Computer Vision"],
                  link: "https://huggingface.co/spaces/Dougaya/Segmentation_objets_avec_YOLOv8",
                  linkLabel: "Open Space"
                },
                {
                  title: "Image Generation",
                  visual: "huggingface",
                  period: "2025",
                  description: "Generate images from a written prompt.",
                  tags: ["Image Generation", "Generative AI"],
                  link: "https://huggingface.co/spaces/Dougaya/GENERATION_IMAGE",
                  linkLabel: "Open Space"
                },
                {
                  title: "Automatic Image Description",
                  visual: "huggingface",
                  period: "2025",
                  description: "Automatically generate image descriptions in French and English.",
                  tags: ["Image Captioning", "Vision", "Multilingual"],
                  link: "https://huggingface.co/spaces/Dougaya/Description_Automatique_d_Images_avec_IA",
                  linkLabel: "Open Space"
                },
                {
                  title: "Text Translation EN-FR / FR-EN",
                  visual: "huggingface",
                  period: "2025",
                  description: "Translate text from French to English and from English to French.",
                  tags: ["NLP", "Translation", "English", "French"],
                  link: "https://huggingface.co/spaces/Dougaya/Texte_Traduction_EN-FR__FR-EN",
                  linkLabel: "Open Space"
                },
                {
                  title: "Text Summarizer",
                  visual: "huggingface",
                  period: "2025",
                  description: "Automatically summarize text using different models.",
                  tags: ["NLP", "Text Summarization"],
                  link: "https://huggingface.co/spaces/Dougaya/Resumer_un_texte",
                  linkLabel: "Open Space"
                },
                {
                  title: "Sentiment Analysis",
                  visual: "huggingface",
                  period: "2025",
                  description: "Analyze sentiment in French-language tweets.",
                  tags: ["NLP", "Sentiment Analysis", "French"],
                  link: "https://huggingface.co/spaces/Dougaya/Verification_Sentiments",
                  linkLabel: "Open Space"
                },
                {
                  title: "CIFAR-10 Classifier",
                  visual: "huggingface",
                  period: "2025",
                  description: "Image classification with CNN on CIFAR-10 (10 categories). Result: 77% accuracy on test data. Technologies: Python, TensorFlow/Keras, Gradio.",
                  tags: ["Classification", "CIFAR-10", "Computer Vision"],
                  link: "https://github.com/Dougaya/NoteBook_Project_ML_by_Dougaya/tree/main/Image_classification_using_cnn_cifar10_Dataset",
                  linkLabel: "View Notebook",
                  link2: "https://huggingface.co/spaces/Dougaya/Classificateur_CIFAR-10",
                  linkLabel2: "View Space"
                },
                {
                  title: "Subscription Prediction",
                  visual: "huggingface",
                  period: "2025",
                  description: "Predict the likelihood that a customer will subscribe using customer data.",
                  tags: ["Machine Learning", "Classification", "Prediction"],
                  link: "https://huggingface.co/spaces/Dougaya/verification_souscrire_ou_pas",
                  linkLabel: "Open Space"
                },
                {
                  title: "Joke Chatbot",
                  visual: "huggingface",
                  period: "2025",
                  description: "A humorous chatbot that generates jokes.",
                  tags: ["Chatbot", "Text Generation"],
                  link: "https://huggingface.co/spaces/Dougaya/CHATBOT_BLAGUE",
                  linkLabel: "Open Space"
                },
                {
                  title: "Text to Speech",
                  visual: "huggingface",
                  period: "2025",
                  description: "Convert text to speech in several languages.",
                  tags: ["Text-to-Speech", "Audio", "Multilingual"],
                  link: "https://github.com/Dougaya/NoteBook_Project_ML_by_Dougaya/tree/main/Text_to_Speech_CF",
                  linkLabel: "View Notebook",
                  link2: "https://huggingface.co/spaces/Dougaya/TEXT_TO_SPEEAK",
                  linkLabel2: "View Space"
                },
                {
                  title: "Car Price Prediction",
                  visual: "huggingface",
                  period: "2025",
                  description: "Predict a car's selling price from its characteristics.",
                  tags: ["Machine Learning", "Regression", "Prediction"],
                  link: "https://huggingface.co/spaces/Dougaya/prix_voiture-prediction",
                  linkLabel: "Open Space"
                },
              ]
            }
          ]
        },
        {
          id: "data-analysis",
          name: "Data Analysis",
          sectors: [
            {
              name: "Telecom",
              items: [
                {
                  title: "MTN Nigeria Customer Churn",
                  visual: "excel-bi",
                  image: "assets/projects/mtn-churn-statistics.svg",
                  period: "05/2026",
                  description:
                    "Case study on MTN Nigeria customer churn: data cleaning and exploratory analysis in Excel.",
                  tags: ["Excel", "Data Cleaning", "Exploratory Analysis", "Churn"],
                  link: "",
                  linkLabel: ""
                }
              ]
            },
            {
              name: "Banking",
              items: []
            },
            {
              name: "Commerce",
              items: [
                {
                  title: "E-commerce Analysis",
                  visual: "excel-bi",
                  image: "assets/projects/ecommerce-statistics.svg",
                  period: "05/2026",
                  description:
                    "Case study on e-commerce data: cleaning and exploratory analysis in Excel.",
                  tags: ["Excel", "Data Cleaning", "Exploratory Analysis", "E-commerce"],
                  link: "",
                  linkLabel: ""
                }
              ]
            },
            {
              name: "Education",
              items: [
                {
                  title: "Student Daily Life Data Collection",
                  visual: "survey",
                  image: "assets/projects/student-survey-statistics.svg",
                  period: "06/2026",
                  description:
                    "Academic project at the Faculty of Sciences (UGANC) using KoboCollect for structured survey collection.",
                  tags: ["KoboCollect", "Data Collection", "Exploratory Analysis", "UGANC"],
                  link: "",
                  linkLabel: ""
                }
              ]
            }
          ]
        }
      ]
    },
    skills: {
      eyebrow: "Technical Skills",
      heading: "Areas, methods & tools",
      categories: [
        {
          name: "Data Analysis & Business Intelligence",
          icon: "analytics",
          items: [
            "Data cleaning and preparation",
            "Exploratory Data Analysis (EDA)",
            "Descriptive and inferential statistics",
            "KPIs and results interpretation",
            "Excel: formulas, pivot tables and analysis",
            "Power BI: reports and visualization",
            "Python: Pandas and NumPy",
            "SQL: selection, joins and aggregations",
            "KoboCollect: survey design and data collection"
          ]
        },
        {
          name: "Machine Learning & Data Science",
          icon: "ml",
          items: [
            "Dataset preparation",
            "Feature engineering",
            "Classification and regression",
            "Churn and subscription prediction",
            "Random Forest and XGBoost",
            "Scikit-learn",
            "Model evaluation and comparison",
            "Results and error analysis"
          ]
        },
        {
          name: "Computer Vision & OCR",
          icon: "ai",
          items: [
            "Object detection with YOLOv8",
            "Object segmentation",
            "Object tracking with DeepSORT",
            "Image classification (CIFAR-10)",
            "OCR with PP-OCR and EasyOCR",
            "OpenCV",
            "Automatic image description",
            "N'ma SIM KYC project: identity verification and OCR extraction"
          ]
        },
        {
          name: "NLP, audio & Generative AI",
          icon: "ai",
          items: [
            "Sentiment analysis",
            "Automatic text summarization",
            "French-English and multilingual translation",
            "Audio transcription and speech-to-text",
            "Text-to-speech",
            "Intent recognition in Pular, Susu and Malinke",
            "Image and text generation",
            "Hugging Face Transformers"
          ]
        },
        {
          name: "Applied Mathematics",
          icon: "math",
          items: [
            "Linear algebra and vector spaces: vectors, matrices, and linear systems",
            "Algorithms and algorithmic thinking",
            "Numerical computation",
            "Probability and random variables",
            "Descriptive and inferential statistics",
            "Regression and correlation",
            "Optimization and objective functions",
            "Logical reasoning and problem solving"
          ]
        },
        {
          name: "APIs, deployment & tools",
          icon: "code",
          items: [
            "FastAPI and REST API design",
            "Model integration into applications",
            "Deployment on Hugging Face Spaces",
            "Deployment on Streamlit Community Cloud",
            "SQLite",
            "React and Next.js",
            "Git and GitHub",
            "Jupyter, Google Colab and Kaggle",
            "VS Code"
          ]
        }
      ]
    },
    education: {
      eyebrow: "Academic Background & Credentials",
      heading: "Education & Certifications",
      items: [
        {
          title: "Google Data Analytics",
          institution: "Professional Certificate",
          period: "In progress",
          detail: "Professional certificate program in data analytics.",
          status: "in-progress"
        },
        {
          title: "1000TechLeaders Edition 2 (Data Science & AI)",
          institution: "Nimba Hub Academy",
          period: "09/2026",
          detail: "Intensive training program in Data Science and Artificial Intelligence.",
          status: "completed"
        },
        {
          title: "Bachelor's Degree in Applied Mathematics",
          institution: "UGANC (Gamal Abdel Nasser University of Conakry)",
          period: "2023 – 2026",
          detail: "Degree currently being issued.",
          status: "completed"
        },
        {
          title: "Intermediate AI Certificate",
          institution: "Orange Digital Center Conakry",
          period: "07/2025",
          detail: "Applied Artificial Intelligence certification.",
          status: "completed"
        },
        {
          title: "Baccalaureate in Mathematical Sciences",
          institution: "Lycée Amilcar Cabral, Mamou",
          period: "2023",
          detail: "Honors (Mention Assez Bien).",
          status: "completed"
        }
      ]
    },
    languages: {
      eyebrow: "Communication",
      heading: "Languages",
      items: [
        { name: "French", level: "Fluent" },
        { name: "English", level: "Intermediate" }
      ]
    },
    contact: {
      eyebrow: "Let's work together",
      heading: "Contact",
      intro:
        "Questions about my academic background, Data & AI projects, or academic and professional opportunities? Email me directly or send a message using the form.",
      emailLabel: "Email",
      copyEmailLabel: "Copy",
      copiedFeedback: "Email copied to clipboard!",
      copyErrorFeedback: "Could not copy the email. Please select and copy it manually.",
      locationLabel: "Location",
      profilesLabel: "Follow me",
      form: {
        nameLabel: "Full name",
        namePlaceholder: "Your name or institution",
        emailLabel: "Your email",
        emailPlaceholder: "name@institution.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "Inquiry regarding your Data & AI profile",
        messageLabel: "Message",
        messagePlaceholder: "Write your message...",
        submitButton: "Send message",
        sendingButton: "Sending...",
        successMessage: "Thank you! Your message has been sent.",
        mailtoNotice:
          "Your email app will open to send the message to mohameddougaya@gmail.com.",
        errorMessage:
          "Something went wrong while sending. Please email me directly at mohameddougaya@gmail.com."
      }
    },
    footer: {
      copyright: "© 2026 Mohamed Dougaya TOURÉ. All rights reserved.",
      backToTop: "Back to top"
    }
  }
};
