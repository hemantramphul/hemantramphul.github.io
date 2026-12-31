// All portfolio content, in English and French. Edit this file to update the site.
// Keep current-employer bullets generic; tools and technologies belong in `skills`.

export type Lang = "en" | "fr";

export const SITE = {
  name: "Hemant Ramphul",
  url: "https://hemantramphul.github.io",
  email: "hemantramphul@gmail.com",
  phone: "+33 7 49 92 22 40",
  position: "44.62°N 0.77°W",
  github: "https://github.com/hemantramphul/",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/hemantramphul/" },
    { label: "GitHub", url: "https://github.com/hemantramphul" },
    { label: "Medium", url: "https://medium.com/@hemant.ramphul" },
    { label: "Stack Overflow", url: "https://stackoverflow.com/users/3537318/hemant-ramphul" },
  ],
  cv: {
    en: "/resources/en/en_CV-Hemant%20Ramphul.pdf",
    fr: "/resources/fr/fr_CV-Hemant%20Ramphul.pdf",
  },
} as const;

export const UI = {
  en: {
    meta: {
      title: "Hemant Ramphul · Embedded Systems, AI & Robotics Engineer",
      description:
        "Software engineer with 15+ years of experience building intelligent software for drones (UAVs) and ground robots (UGVs): edge AI, computer vision, real-time video, telemetry and 3D visualisation.",
    },
    role: "Software Engineer · Embedded Systems, Artificial Intelligence & Robotics",
    scanTitle: "LiDAR scan · confined space",
    live: "Live",
    rPts: "Points",
    rPos: "Position",
    rExp: "Experience",
    rExpV: "15+ yrs",
    nav: {
      about: "About",
      vision: "Vision demo",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      publications: "Publications",
      education: "Education",
      contact: "Contact",
    },
    sec: {
      about: "About",
      vision: "Vision demo",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      publications: "Publications & certifications",
      education: "Education",
      contact: "Contact",
    },
    themeLabel: "Switch between light and dark theme",
    langLabel: "Language",
    cv: "Download CV",
    contactBtn: "Contact me",
    visionLead:
      "Object detection running entirely in your browser. Try it on my photo, your own image or your webcam: nothing leaves your device.",
    runSample: "Run on sample photo",
    upload: "Upload an image",
    camStart: "Use webcam",
    camStop: "Stop webcam",
    dropHint: "You can also drop or paste an image onto the frame.",
    mModel: "Model",
    mTime: "Inference",
    mObjects: "Objects",
    projAll: "All projects on GitHub",
    githubLink: "GitHub",
    liveDemo: "Live demo",
    article: "Article",
    feed: "Feed",
    viewerLabel: "Projects",
    prevProject: "Previous project",
    nextProject: "Next project",
    imageOf: "Image {n} of {total}",
    pubsTitle: "Publications",
    certsTitle: "Certifications",
    coursesLabel: "Courses",
    achievementsLabel: "Achievements",
    skillSearch: "Search skills: ROS, Docker, YOLO…",
    skillSearchLabel: "Search skills",
    skillTry: "Try:",
    contactLead: "Happy to talk about embedded AI, robotics and computer-vision work.",
    email: "Email",
    phone: "Phone",
    base: "Based in",
    baseValue: "33114, Le Barp, Bordeaux",
    licence: "Driving licence B",
    copy: "Copy",
    // Strings the browser scripts need (vision demo status, copy feedback).
    client: {
      copied: "Copied",
      copy: "Copy",
      camStart: "Use webcam",
      camStop: "Stop webcam",
      sampleCaption: "Sample: my profile photo",
      yourImage: "Your image",
      webcam: "Webcam",
      skillMatches: "{n} matches",
      skillMatch1: "1 match",
      skillNone: "No skill matches “{q}”. Try another term.",
      st: {
        idle: "Ready. The model loads when this section comes into view.",
        loading: "Loading the model (about 18 MB, first time only)…",
        detecting: "Detecting objects…",
        done: "Done. Each box shows a detected object and its confidence.",
        none: "No objects found above 40% confidence. Try another image.",
        error: "The model couldn’t load. Check your connection, then press Run again.",
        badfile: "That file isn’t an image. Try a JPG, PNG or WebP.",
        camLive: "Live detection from your camera. Nothing is recorded or uploaded.",
        camDenied: "Camera access was blocked. Allow it in your browser settings, or upload an image instead.",
        camUnsupported: "This browser can’t open a camera here. Upload an image instead.",
      },
    },
  },
  fr: {
    meta: {
      title: "Hemant Ramphul · Ingénieur systèmes embarqués, IA & robotique",
      description:
        "Ingénieur logiciel avec plus de 15 ans d’expérience : logiciels intelligents pour drones (UAV) et robots terrestres (UGV), IA embarquée, vision par ordinateur, vidéo temps réel, télémétrie et visualisation 3D.",
    },
    role: "Ingénieur logiciel · Systèmes embarqués, intelligence artificielle & robotique",
    scanTitle: "Scan LiDAR · espace confiné",
    live: "Direct",
    rPts: "Points",
    rPos: "Position",
    rExp: "Expérience",
    rExpV: "15+ ans",
    nav: {
      about: "À propos",
      vision: "Démo vision",
      experience: "Expérience",
      projects: "Projets",
      skills: "Compétences",
      publications: "Publications",
      education: "Formation",
      contact: "Contact",
    },
    sec: {
      about: "À propos",
      vision: "Démo vision",
      experience: "Expérience",
      projects: "Projets",
      skills: "Compétences",
      publications: "Publications & certifications",
      education: "Formation",
      contact: "Contact",
    },
    themeLabel: "Basculer entre thème clair et sombre",
    langLabel: "Langue",
    cv: "Télécharger le CV",
    contactBtn: "Me contacter",
    visionLead:
      "Détection d’objets exécutée entièrement dans votre navigateur. Essayez-la sur ma photo, votre propre image ou votre webcam : rien ne quitte votre appareil.",
    runSample: "Analyser la photo exemple",
    upload: "Importer une image",
    camStart: "Utiliser la webcam",
    camStop: "Arrêter la webcam",
    dropHint: "Vous pouvez aussi déposer ou coller une image sur le cadre.",
    mModel: "Modèle",
    mTime: "Inférence",
    mObjects: "Objets",
    projAll: "Tous les projets sur GitHub",
    githubLink: "GitHub",
    liveDemo: "Démo en ligne",
    article: "Article",
    feed: "Flux",
    viewerLabel: "Projets",
    prevProject: "Projet précédent",
    nextProject: "Projet suivant",
    imageOf: "Image {n} sur {total}",
    pubsTitle: "Publications",
    certsTitle: "Certifications",
    coursesLabel: "Cours",
    achievementsLabel: "Réalisations",
    skillSearch: "Rechercher une compétence : ROS, Docker, YOLO…",
    skillSearchLabel: "Rechercher une compétence",
    skillTry: "Essayez :",
    contactLead: "Disponible pour échanger sur l’IA embarquée, la robotique et la vision par ordinateur.",
    email: "E-mail",
    phone: "Téléphone",
    base: "Basé à",
    baseValue: "33114, Le Barp, Bordeaux",
    licence: "Permis B",
    copy: "Copier",
    client: {
      copied: "Copié",
      copy: "Copier",
      camStart: "Utiliser la webcam",
      camStop: "Arrêter la webcam",
      sampleCaption: "Exemple : ma photo de profil",
      yourImage: "Votre image",
      webcam: "Webcam",
      skillMatches: "{n} résultats",
      skillMatch1: "1 résultat",
      skillNone: "Aucune compétence ne correspond à « {q} ». Essayez un autre terme.",
      st: {
        idle: "Prêt. Le modèle se charge quand cette section apparaît.",
        loading: "Chargement du modèle (environ 18 Mo, la première fois seulement)…",
        detecting: "Détection des objets…",
        done: "Terminé. Chaque cadre indique un objet détecté et sa confiance.",
        none: "Aucun objet trouvé au-dessus de 40 % de confiance. Essayez une autre image.",
        error: "Le modèle n’a pas pu se charger. Vérifiez votre connexion, puis relancez l’analyse.",
        badfile: "Ce fichier n’est pas une image. Essayez un JPG, PNG ou WebP.",
        camLive: "Détection en direct depuis votre caméra. Rien n’est enregistré ni envoyé.",
        camDenied: "L’accès à la caméra a été refusé. Autorisez-le dans les réglages du navigateur, ou importez une image.",
        camUnsupported: "Ce navigateur ne peut pas ouvrir de caméra ici. Importez plutôt une image.",
      },
    },
  },
} as const;

export interface Job {
  role: string;
  org: string;
  url: string;
  place: string;
  when: string;
  points: string[];
}
export interface Project {
  name: string;
  /** Label for the viewer's channel tab. */
  short: string;
  desc: string;
  /** File in src/assets/projects/; projects without one get a drawn illustration. */
  image?: string;
  alt: string;
  /** Extra screenshots, shown as thumbnails on the main image. "contain" shows the whole image (charts). */
  gallery?: { image: string; alt: string; fit?: "contain" }[];
  tags: string[];
  repo: string;
  live?: string;
  article?: string;
}
export interface LinkItem {
  title: string;
  meta: string;
  url?: string;
}
export interface Degree {
  when: string;
  title: string;
  school: string;
  field?: string;
  grade: string;
  courses: string;
  achievements: string;
}

const PUBLICATIONS: LinkItem[] = [
  {
    title: "Fine-Tuning Hugging Face Pre-Trained BERT Model with Custom Dataset for Toxic Comment Classification",
    meta: "ResearchGate · 2024",
    url: "https://www.researchgate.net/publication/381107633_Fine-Tuning_Hugging_Face_Pre-Trained_BERT_Model_with_Custom_Dataset_for_Toxic_Comment_Classification",
  },
  {
    title: "Multi-label Classification Model Using an Artificial Neural Network on the CSE-CIC-IDS2018 Dataset",
    meta: "ResearchGate · 2024",
    url: "https://www.researchgate.net/publication/381107452_Multi-label_classification_model_using_an_Artificial_Neural_Network_on_the_CSE-CIC-IDS2018_Dataset",
  },
];

const TEXT_EXTRACTION_ARTICLE =
  "https://medium.com/@hemant.ramphul/integrating-yolo11-and-tesseract-ocr-for-object-detection-and-text-recognition-eaee68c2dcc9";
const MS_TRANSCRIPT = "https://learn.microsoft.com/en-us/users/hemantramphul-5613/transcript/v2z96t5318oo0mn";
const ATC_TRANSCRIPT = "https://androidatc.com/_transcript.php?action=public&u=mMbbxeDj28WfoJmlza7L39DS0GCToJ0%3D";

export const CONTENT: Record<
  Lang,
  {
    about: string;
    facts: [string, string][];
    jobs: Job[];
    projects: Project[];
    skills: [string, string][];
    pubs: LinkItem[];
    certs: LinkItem[];
    edu: Degree[];
  }
> = {
  en: {
    about:
      "With over 15 years of professional experience, I’m a software engineer with deep expertise in .NET and full-stack development, now focused on embedded systems, AI and robotics. I design and develop intelligent software for drones (UAVs) and ground robots (UGVs): real-time connectivity, video streaming, telemetry and 3D visualisation. I also build AI solutions for industrial inspection, from image analysis to the automated detection of structural anomalies.",
    facts: [
      ["Experience", "15+ years, Mauritius & France"],
      ["Degree", "Master’s in AI & Robotics, Distinction"],
      ["Base", "33114, Le Barp, Bordeaux"],
      ["Languages", "French, English, Mauritian Creole"],
    ],
    jobs: [
      {
        role: "Embedded Systems, AI & Robotics Engineer",
        org: "Lynxdrone",
        url: "https://lynxdrone.fr/",
        place: "Canéjan, France",
        when: "Sept 2024 – Present",
        points: [
          "Software tools for inspection robots and drones: connectivity, supervision and exploitation of field data.",
          "Integration of real-time video, telemetry and 3D visualisation for on-site operation monitoring.",
          "AI solutions for inspection: image analysis and automated detection of structural anomalies.",
        ],
      },
      {
        role: "Senior Software Engineer",
        org: "Fulll",
        url: "https://www.fulll.fr/",
        place: "Quatre Bornes, Mauritius",
        when: "Jan 2024 – Aug 2024",
        points: [
          "Developed and optimised OCR algorithms to improve the accuracy of document data extraction.",
          "Node.js / TypeScript backend and cross-platform mobile apps in React Native.",
          "Maintained web and mobile interfaces, took part in code reviews and worked closely with the product team.",
        ],
      },
      {
        role: "Senior Software Engineer",
        org: "Cegid",
        url: "https://www.cegid.com/fr/",
        place: "Quatre Bornes, Mauritius",
        when: "Aug 2011 – Dec 2023",
        points: [
          "Requirements analysis, estimation and feature development in Agile/Scrum teams (C#, .NET, SQL Server).",
          "ASP.NET web applications (C#, Telerik UI) and Xamarin mobile apps connected to Cegid products.",
          "Performance optimisation, bug fixing and application of secure-coding best practices.",
          "Technical support for the team: code reviews, liaison with the architecture team and technical documentation.",
        ],
      },
      {
        role: "PHP Developer",
        org: "Web Companies",
        url: "https://web-companies.com/",
        place: "Port Louis, Mauritius",
        when: "Feb 2011 – Aug 2011",
        points: [
          "Developed and maintained dynamic websites and applications in PHP, improving site performance and user engagement.",
          "Worked with front-end developers to integrate user-facing elements with server-side functionality.",
          "Contributed to database management and server maintenance, improving system efficiency and reducing downtime.",
        ],
      },
      {
        role: "PHP / Drupal Developer",
        org: "Esokia",
        url: "https://esokia.com/fr",
        place: "Quatre Bornes, Mauritius",
        when: "Aug 2010 – Jan 2011",
        points: [
          "Built and maintained Drupal websites with PHP, improving site scalability and performance.",
          "Developed custom Drupal modules and themes to meet client requirements.",
          "Configured content types, views, taxonomies and user roles.",
          "Integrated third-party modules and built responsive templates with HTML, CSS and JavaScript.",
          "Followed team coding standards and documented custom modules.",
        ],
      },
    ],
    projects: [
      {
        name: "YOLOv12 on Jetson Orin Nano",
        short: "Jetson YOLOv12",
        desc: "Real-time Ultralytics YOLOv12 detection on a Jetson Orin Nano with a MIPI CSI camera (IMX477), through a pure GStreamer pipeline.",
        tags: ["Python", "YOLOv12", "TensorRT", "GStreamer"],
        repo: "YOLOv12-Detection-on-Jetson-Orin-Nano",
        image: "jetson.webp",
        alt: "YOLOv12 on a Jetson Orin Nano detecting a person, a phone, scissors, a chair, a screen and a keyboard in a live camera feed",
      },
      {
        name: "Crack segmentation",
        short: "Crack segmentation",
        desc: "A YOLOv11 instance-segmentation model trained on a custom dataset to detect and localise cracks.",
        tags: ["Python", "YOLOv11-seg", "Vision"],
        repo: "yolov11_instance_segmentation",
        alt: "Illustration of a concrete crack outlined by a segmentation mask and a bounding box",
      },
      {
        name: "Ramz Detector",
        short: "Ramz Detector",
        desc: "YOLO26 object detection on photos or a live webcam, shipped as a ready-to-run Docker image. No Python setup or GPU needed.",
        tags: ["YOLO26", "PyTorch", "Docker"],
        repo: "ramz-detector",
        image: "ramz-detector-jardin.webp",
        alt: "Ramz Detector finding nine people and a bench in a park",
        gallery: [
          {
            image: "ramz-detector-green-flight-challenge.webp",
            alt: "Ramz Detector finding six people at an outdoor NASA event",
          },
        ],
      },
      {
        name: "Ramz PDF Studio",
        short: "Ramz PDF Studio",
        desc: "Privacy-first PDF toolkit that runs entirely in the browser: annotate, sign, fill, merge, split, and summarise PDFs with an LLM.",
        tags: ["JavaScript", "Hugging Face", "LLM"],
        repo: "ramzstudio",
        live: "https://hemantramphul.github.io/ramzstudio/",
        image: "ramz-pdf-studio.webp",
        alt: "Ramz PDF Studio home screen listing its PDF tools",
      },
      {
        name: "Text Extraction with YOLO11 & OCR",
        short: "Text extraction",
        desc: "Combines YOLO11 object detection with Tesseract OCR to locate text regions in images and read them.",
        tags: ["Python", "YOLO11", "Tesseract", "OCR"],
        repo: "Text-Extraction-with-YOLOv11-and-OCR",
        article: TEXT_EXTRACTION_ARTICLE,
        image: "text-extraction-pred.webp",
        alt: "YOLO11 predictions on validation invoices, boxing fields such as products, totals, tax and client details",
      },
      {
        name: "Sound source localisation",
        short: "Sound localisation",
        desc: "Tracks a sound source with a microphone array on Arduino using time difference of arrival (TDOA), in 2- and 4-mic setups.",
        tags: ["C++", "Arduino", "TDOA"],
        repo: "Localization-and-tracking-of-moving-targets-by-microphones",
        image: "tdoa.webp",
        alt: "Four-microphone test rig on an Arduino, next to a laptop running the TDOA code",
      },
    ],
    skills: [
      ["Programming", "Python, C/C++, C#, TypeScript, JavaScript, SQL, Dart"],
      ["Vision & deep learning", "PyTorch, TensorFlow, Keras, OpenCV, YOLO (v8, v11, v12, YOLO26), U-Net, OCR (Tesseract)"],
      ["Edge AI", "NVIDIA Jetson, TensorRT, ONNX, Docker, Linux"],
      ["Robotics & 3D", "ROS, Foxglove (custom extensions), LiDAR point clouds (Open3D, PCL), Three.js"],
      ["Video & telemetry", "WebRTC, RTSP, GStreamer, FFmpeg, MQTT, WebSocket"],
      ["NLP & LLMs", "Hugging Face Transformers (BERT), local LLMs (Ollama, DeepSeek-R1), document summarisation"],
      ["Applications", "Desktop (Tauri, Electron), mobile (Flutter, React Native), web (React), Flask, Node.js, .NET"],
      ["Data & tooling", "SQL Server, MySQL, MongoDB, SQLite, Git, Azure DevOps, CI/CD, Agile/Scrum"],
    ],
    pubs: PUBLICATIONS,
    certs: [
      { title: "Machine Learning with Python: Foundations", meta: "January 2024" },
      { title: "Google Cloud: Introduction to Large Language Models", meta: "November 2023 · Credential ID RAATE4QTWBJ4" },
      { title: "IBM Mobile Application Developer Mastery Award", meta: "January 2017 · Credential ID 4020-1484-2148-1057" },
      { title: "MCSA: Web Applications", meta: "September 26, 2016 · Certification no. 16CA6F-A34EAF", url: MS_TRANSCRIPT },
      { title: "Microsoft Certified Solutions Developer: Web Applications", meta: "Microsoft Learn transcript", url: MS_TRANSCRIPT },
      { title: "Microsoft Specialist: Programming in HTML5 with JavaScript and CSS3", meta: "March 27, 2014 · Certification no. YBAADA-C6AF61" },
      { title: "Microsoft Certified Professional", meta: "March 27, 2014 · Certification no. B3EK6B-E170CD" },
      { title: "Microsoft Certified Professional Developer: ASP.NET Developer 3.5", meta: "July 16, 2013 · Certification no. 4B77F2-DFQ620" },
      { title: "Android ATC Certified Application Developer", meta: "Android ATC transcript", url: ATC_TRANSCRIPT },
    ],
    edu: [
      {
        when: "Nov 2021 – Dec 2024",
        title: "Master’s in Artificial Intelligence & Robotics (M2)",
        school: "Université de Limoges & Université des Mascareignes",
        grade: "Distinction (15.9/20)",
        courses:
          "Distributed Systems, Information Retrieval, Database Systems, Machine Learning, Modern Networking Concepts, Design and Analysis of Algorithms, Algorithms for Modern Computing, Project Development & Wireless Networks Security.",
        achievements:
          "Collaborated on advanced projects in robotics and AI, such as structural analysis using predictive maintenance and image segmentation for defect detection. Applied TensorFlow, PyTorch, OpenCV and MATLAB to AI and robotics problems.",
      },
      {
        when: "Aug 2015 – Dec 2016",
        title: "BSc (Hons) Software Engineering",
        school: "Université de Limoges & Université des Mascareignes",
        grade: "GPA 4.0 · First-Class Honours",
        courses:
          "Web Programming, Database Systems, Software Engineering, Object-Oriented Programming, .NET Programming, Operating Systems and Software Testing.",
        achievements:
          "Designed and led workshops on software engineering and database management, well received by peers. Developed web applications showcasing modern UI/UX principles and database integration.",
      },
      {
        when: "Aug 2008 – Dec 2010",
        title: "Diploma in Information Systems",
        school: "Swami Dayanand Institute of Management & Université des Mascareignes",
        field: "Specialisation in Software Development",
        grade: "GPA 3.7 · Good",
        courses: "Java, C#, VB.NET, PHP, SQL and software development lifecycle principles.",
        achievements:
          "Built dynamic applications backed by relational databases. Led academic projects focused on real-world applications, recognised for innovative solutions.",
      },
    ],
  },
  fr: {
    about:
      "Fort de plus de 15 ans d’expérience professionnelle, je suis ingénieur logiciel avec une solide expertise en .NET et en développement full-stack, aujourd’hui orienté vers les systèmes embarqués, l’IA et la robotique. Je conçois et développe des logiciels intelligents pour drones (UAV) et robots terrestres (UGV) : connectivité temps réel, streaming vidéo, télémétrie et visualisation 3D. Je crée aussi des solutions d’IA pour l’inspection industrielle, de l’analyse d’images à la détection automatisée d’anomalies structurelles.",
    facts: [
      ["Expérience", "15+ ans, Maurice et France"],
      ["Diplôme", "Master IA & Robotique, mention Bien"],
      ["Base", "33114, Le Barp, Bordeaux"],
      ["Langues", "Français, anglais, créole mauricien"],
    ],
    jobs: [
      {
        role: "Ingénieur en systèmes embarqués, IA et robotique",
        org: "Lynxdrone",
        url: "https://lynxdrone.fr/",
        place: "Canéjan, France",
        when: "sept. 2024 – présent",
        points: [
          "Outils logiciels pour robots et drones d’inspection : connectivité, supervision et exploitation des données terrain.",
          "Intégration de la vidéo temps réel, de la télémétrie et de la visualisation 3D pour le suivi des interventions.",
          "Solutions d’IA pour l’inspection : analyse d’images et détection automatisée d’anomalies structurelles.",
        ],
      },
      {
        role: "Ingénieur logiciel senior",
        org: "Fulll",
        url: "https://www.fulll.fr/",
        place: "Quatre Bornes, Maurice",
        when: "janv. 2024 – août 2024",
        points: [
          "Développement et optimisation d’algorithmes OCR pour améliorer la précision de l’extraction de données.",
          "Backend Node.js / TypeScript et applications mobiles multiplateformes en React Native.",
          "Maintenance des interfaces web et mobile, revues de code et collaboration étroite avec l’équipe produit.",
        ],
      },
      {
        role: "Ingénieur logiciel senior",
        org: "Cegid",
        url: "https://www.cegid.com/fr/",
        place: "Quatre Bornes, Maurice",
        when: "août 2011 – déc. 2023",
        points: [
          "Analyse des besoins, estimation et développement de fonctionnalités en équipe Agile/Scrum (C#, .NET, SQL Server).",
          "Applications web ASP.NET (C#, Telerik UI) et applications mobiles Xamarin connectées aux solutions Cegid.",
          "Optimisation des performances, correction de bugs et application des bonnes pratiques de sécurité.",
          "Accompagnement technique de l’équipe : revues de code, liaison avec l’architecture et documentation technique.",
        ],
      },
      {
        role: "Développeur PHP",
        org: "Web Companies",
        url: "https://web-companies.com/",
        place: "Port Louis, Maurice",
        when: "févr. 2011 – août 2011",
        points: [
          "Développement et maintenance de sites web et d’applications dynamiques en PHP, améliorant les performances des sites et l’engagement des utilisateurs.",
          "Collaboration avec les développeurs front-end pour intégrer les éléments d’interface aux fonctionnalités côté serveur.",
          "Contribution à la gestion des bases de données et à la maintenance des serveurs, améliorant l’efficacité du système et réduisant les temps d’arrêt.",
        ],
      },
      {
        role: "Développeur PHP / Drupal",
        org: "Esokia",
        url: "https://esokia.com/fr",
        place: "Quatre Bornes, Maurice",
        when: "août 2010 – janv. 2011",
        points: [
          "Création et maintenance de sites web sous Drupal avec PHP, améliorant l’évolutivité et les performances des sites.",
          "Développement de modules et thèmes Drupal sur mesure pour répondre aux besoins des clients.",
          "Configuration des types de contenu, des vues, des taxonomies et des rôles utilisateurs.",
          "Intégration de modules tiers et création de gabarits responsives en HTML, CSS et JavaScript.",
          "Respect des standards de code de l’équipe et documentation des modules sur mesure.",
        ],
      },
    ],
    projects: [
      {
        name: "YOLOv12 sur Jetson Orin Nano",
        short: "Jetson YOLOv12",
        desc: "Détection Ultralytics YOLOv12 en temps réel sur Jetson Orin Nano avec une caméra MIPI CSI (IMX477), via un pipeline GStreamer pur.",
        tags: ["Python", "YOLOv12", "TensorRT", "GStreamer"],
        repo: "YOLOv12-Detection-on-Jetson-Orin-Nano",
        image: "jetson.webp",
        alt: "YOLOv12 sur un Jetson Orin Nano détectant une personne, un téléphone, des ciseaux, une chaise, un écran et un clavier dans un flux caméra en direct",
      },
      {
        name: "Segmentation de fissures",
        short: "Fissures",
        desc: "Modèle de segmentation d’instances YOLOv11 entraîné sur un jeu de données personnalisé pour détecter et localiser des fissures.",
        tags: ["Python", "YOLOv11-seg", "Vision"],
        repo: "yolov11_instance_segmentation",
        alt: "Illustration d’une fissure dans du béton, délimitée par un masque de segmentation et un cadre",
      },
      {
        name: "Ramz Detector",
        short: "Ramz Detector",
        desc: "Détection d’objets YOLO26 sur photo ou webcam, livrée en image Docker prête à l’emploi, sans installation Python ni GPU.",
        tags: ["YOLO26", "PyTorch", "Docker"],
        repo: "ramz-detector",
        image: "ramz-detector-jardin.webp",
        alt: "Ramz Detector détectant neuf personnes et un banc dans un parc",
        gallery: [
          {
            image: "ramz-detector-green-flight-challenge.webp",
            alt: "Ramz Detector détectant six personnes lors d’un événement de la NASA en extérieur",
          },
        ],
      },
      {
        name: "Ramz PDF Studio",
        short: "Ramz PDF Studio",
        desc: "Boîte à outils PDF 100 % navigateur : annoter, signer, remplir, fusionner, découper et résumer des PDF par LLM.",
        tags: ["JavaScript", "Hugging Face", "LLM"],
        repo: "ramzstudio",
        live: "https://hemantramphul.github.io/ramzstudio/",
        image: "ramz-pdf-studio.webp",
        alt: "Écran d’accueil de Ramz PDF Studio présentant ses outils PDF",
      },
      {
        name: "Extraction de texte avec YOLO11 et OCR",
        short: "Extraction de texte",
        desc: "Combine la détection d’objets YOLO11 et l’OCR Tesseract pour localiser puis lire les zones de texte dans les images.",
        tags: ["Python", "YOLO11", "Tesseract", "OCR"],
        repo: "Text-Extraction-with-YOLOv11-and-OCR",
        article: TEXT_EXTRACTION_ARTICLE,
        image: "text-extraction-pred.webp",
        alt: "Prédictions YOLO11 sur des factures de validation, encadrant des champs comme les produits, totaux, taxes et coordonnées client",
      },
      {
        name: "Localisation de sources sonores",
        short: "Localisation sonore",
        desc: "Suivi d’une source sonore avec un réseau de microphones sur Arduino par différence de temps d’arrivée (TDOA), en configurations 2 et 4 micros.",
        tags: ["C++", "Arduino", "TDOA"],
        repo: "Localization-and-tracking-of-moving-targets-by-microphones",
        image: "tdoa.webp",
        alt: "Banc de test à quatre microphones sur Arduino, à côté d’un ordinateur exécutant le code TDOA",
      },
    ],
    skills: [
      ["Langages", "Python, C/C++, C#, TypeScript, JavaScript, SQL, Dart"],
      ["Vision & deep learning", "PyTorch, TensorFlow, Keras, OpenCV, YOLO (v8, v11, v12, YOLO26), U-Net, OCR (Tesseract)"],
      ["IA embarquée", "NVIDIA Jetson, TensorRT, ONNX, Docker, Linux"],
      ["Robotique & 3D", "ROS, Foxglove (extensions sur mesure), nuages de points LiDAR (Open3D, PCL), Three.js"],
      ["Vidéo & télémétrie", "WebRTC, RTSP, GStreamer, FFmpeg, MQTT, WebSocket"],
      ["NLP & LLM", "Hugging Face Transformers (BERT), LLM locaux (Ollama, DeepSeek-R1), résumé de documents"],
      ["Applications", "Desktop (Tauri, Electron), mobile (Flutter, React Native), web (React), Flask, Node.js, .NET"],
      ["Données & outils", "SQL Server, MySQL, MongoDB, SQLite, Git, Azure DevOps, CI/CD, Agile/Scrum"],
    ],
    pubs: PUBLICATIONS,
    certs: [
      { title: "Machine Learning with Python: Foundations", meta: "janvier 2024" },
      { title: "Google Cloud : Introduction to Large Language Models", meta: "novembre 2023 · Identifiant RAATE4QTWBJ4" },
      { title: "IBM Mobile Application Developer Mastery Award", meta: "janvier 2017 · Identifiant 4020-1484-2148-1057" },
      { title: "MCSA : Web Applications", meta: "26 septembre 2016 · N° de certification 16CA6F-A34EAF", url: MS_TRANSCRIPT },
      { title: "Microsoft Certified Solutions Developer : Web Applications", meta: "Relevé Microsoft Learn", url: MS_TRANSCRIPT },
      { title: "Microsoft Specialist : Programming in HTML5 with JavaScript and CSS3", meta: "27 mars 2014 · N° de certification YBAADA-C6AF61" },
      { title: "Microsoft Certified Professional", meta: "27 mars 2014 · N° de certification B3EK6B-E170CD" },
      { title: "Microsoft Certified Professional Developer : ASP.NET Developer 3.5", meta: "16 juillet 2013 · N° de certification 4B77F2-DFQ620" },
      { title: "Android ATC Certified Application Developer", meta: "Relevé Android ATC", url: ATC_TRANSCRIPT },
    ],
    edu: [
      {
        when: "nov. 2021 – déc. 2024",
        title: "Master en Intelligence Artificielle et Robotique (M2)",
        school: "Université de Limoges & Université des Mascareignes",
        grade: "mention Bien (15,9/20)",
        courses:
          "Systèmes distribués, Recherche d’information, Systèmes de bases de données, Apprentissage automatique, Concepts de réseaux modernes, Conception et analyse d’algorithmes, Algorithmes pour l’informatique moderne, Développement de projet & Sécurité des réseaux sans fil.",
        achievements:
          "Collaboration sur des projets avancés en robotique et en IA, tels que l’analyse structurelle par maintenance prédictive et la segmentation d’images pour la détection de défauts. Maîtrise d’outils et de frameworks tels que TensorFlow, PyTorch, OpenCV et MATLAB pour des applications d’IA et de robotique.",
      },
      {
        when: "août 2015 – déc. 2016",
        title: "Licence en Génie Logiciel",
        school: "Université de Limoges & Université des Mascareignes",
        grade: "Moyenne : 4,0 · mention Très Bien",
        courses:
          "Programmation web, Systèmes de bases de données, Génie logiciel, Programmation orientée objet, Programmation .NET, Systèmes d’exploitation et Tests logiciels.",
        achievements:
          "Conception et animation d’ateliers sur le génie logiciel et la gestion de bases de données, salués par les pairs. Développement d’applications web mettant en valeur des principes UI/UX modernes et l’intégration de bases de données.",
      },
      {
        when: "août 2008 – déc. 2010",
        title: "Diplôme en Systèmes d’Information",
        school: "Swami Dayanand Institute of Management & Université des Mascareignes",
        field: "Spécialisation en développement logiciel",
        grade: "Moyenne : 3,7 · mention Bien",
        courses: "Java, C#, VB.NET, PHP, SQL et principes du cycle de vie du développement logiciel.",
        achievements:
          "Maîtrise de la création d’applications dynamiques et du travail avec des bases de données relationnelles. Pilotage de projets académiques axés sur des applications concrètes, distingués pour leurs solutions innovantes.",
      },
    ],
  },
};
