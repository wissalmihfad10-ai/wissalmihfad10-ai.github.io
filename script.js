const RAW  = "https://raw.githubusercontent.com/wissalmihfad10-ai/Portfolio-PowerBI/main/";
const BLOB = "https://github.com/wissalmihfad10-ai/Portfolio-PowerBI/blob/main/";
const TREE = "https://github.com/wissalmihfad10-ai/Portfolio-PowerBI/tree/main/";

const PROJECTS = {
  1: {
    folder: "Projet-1-B-Finances",
    tag: "Projet 1 · Crédit immobilier",
    title: "B-Finances",
    subtitle: "Dashboard d'analyse de crédits immobiliers",
    intro: "Dashboard Power BI de pilotage de l'activité de prêts immobiliers d'une banque régionale bretonne : suivi des demandes, performance des agences et analyse des risques.",
    note: `Projet d'apprentissage basé sur le cas d'étude « Crédit Breton » du cours OpenClassrooms <a href="https://openclassrooms.com/fr/courses/7110891-realisez-des-dashboards-avec-power-bi" target="_blank" rel="noopener">« Réalisez des dashboards avec Power BI »</a>. Le jeu de données et le cas d'usage proviennent de ce cours.`,
    techKpis: [
      ["5", "feuilles Excel sources"], ["200", "demandes de prêt (table de faits)"], ["8", "colonnes dans la table de faits"],
      ["5", "pages de rapport (dont 2 de drill-through)"], ["7", "mesures DAX"], ["6", "agences comparées"]
    ],
    context: "La direction disposait de rapports macroéconomiques figés d'un côté et de registres de dossiers de l'autre, sans lien entre les deux. Le dashboard répond à trois objectifs :",
    objectives: [
      ["Transparence", "visualiser les volumes et descendre jusqu'au profil de chaque emprunteur (drill-through)."],
      ["Performance commerciale", "comparer les 6 agences (Brest, Lorient, Morlaix, Quimper, Rennes, Saint-Brieuc)."],
      ["Maîtrise des risques", "surveiller la politique d'octroi par âge, profession et situation familiale."]
    ],
    problem: "Comment centraliser, auditer et piloter dynamiquement l'activité de prêts immobiliers sur l'ensemble du réseau régional pour concilier croissance commerciale, transparence opérationnelle et maîtrise rigoureuse des risques de crédit ?",
    results: [
      ["92", "clients"], ["17 M€", "prêtés (2018 à 2021)"], ["77 %", "taux d'acceptation"],
      ["14 %", "taux de vigilance"], ["3 M€", "montant en risque"]
    ],
    done: [
      ["Power Query", "Nettoyage des données, fusion de la table Apport dans la table de faits (jointure externe gauche)."],
      ["Modèle en étoile", "1 table de faits (Demandes de prêt), 3 dimensions (Agences, Clients, Calendrier) et une table dédiée aux mesures."],
      ["7 mesures DAX", "Nombre de demandes, montant prêté, taux d'acceptation, montant en risque, taux de vigilance, montant moyen et demandes moyennes par agence (CALCULATE, DIVIDE, AVERAGEX, ALL)."],
      ["Colonnes calculées", "Score emprunteur (âge, régularité des revenus, taux d'endettement > 35 %), niveau de risque, tranches d'âge."],
      ["Rapport de 5 pages", "3 pages d'analyse, navigation par boutons, filtres dynamiques et 2 pages de drill-through."]
    ],
    pages: [
      ["Page 1 : Accueil", "page1-Accueil.png"],
      ["Page 2 : Demandes de prêt", "page2-demandes-de-pret.png"],
      ["Page 3 : Performance des agences", "page3-performance-agence.png"],
      ["Page 4 : Analyse des risques", "page4-analyse-des-risques.png"]
    ],
    findingsTitle: "Principaux constats",
    findings: [
      ["Sélectivité inégale selon les agences", "Quimper accorde 64,7 % des dossiers contre 81,5 % à Rennes."],
      ["Risque par agence", "Brest affiche 20 % de dossiers à risque élevé, contre 9 % à Quimper."],
      ["Risque par âge", "La tranche des 50 ans concentre le plus d'encours à risque (1,1 M€)."],
      ["Risque par profession", "60 % de refus pour les artisans et commerçants, contre 100 % d'accords pour les cadres."],
      ["Segment intérim", "Taux de vigilance de 67 %, mais sur un échantillon très réduit (2 clients)."]
    ],
    recoTitle: "Recommandations formulées",
    reco: [
      "Renforcer les exigences de garantie et d'assurance sur les tranches d'âge à fort risque.",
      "Harmoniser les règles d'octroi entre agences.",
      "Revoir la grille de scoring pour les indépendants et l'intérim (apport personnel majoré)."
    ],
    files: [
      ["Rapport détaillé (PDF)", "BFinancesDoc.pdf"],
      ["Rapport Power BI (.pbix)", "RapportBFinances.pbix"],
      ["Données (Excel)", "DataCB.xlsx"]
    ],
    tools: "Power BI Desktop · DAX · Power Query · Excel"
  },

  2: {
    folder: "Projet-2-GlobalTech",
    tag: "Projet 2 · Support client",
    title: "GlobalTech",
    subtitle: "Dashboard de performance du support client",
    intro: "Dashboard Power BI de pilotage du service support : volume et priorité des tickets, performance des équipes et analyse du comportement des clients (2020 à 2021).",
    note: `Projet d'apprentissage réalisé pour consolider mes compétences Power BI. Les données proviennent du jeu de données public <a href="https://kaggle.com/datasets/suraj520/customer-support-ticket-dataset" target="_blank" rel="noopener">Customer Support Ticket Dataset</a> (Kaggle). Le cas d'usage GlobalTech, le modèle de données, les mesures DAX, les pages du rapport et l'analyse sont mon travail.`,
    techKpis: [
      ["3", "fichiers CSV sources"], ["8 469", "tickets (table de faits)"], ["14", "colonnes dans la table de faits"],
      ["3", "pages de rapport"], ["9", "mesures DAX"], ["42", "produits suivis"]
    ],
    context: "La direction manquait de visibilité sur l'efficacité du support : les données de tickets restaient cloisonnées ou exploitées de façon statique. Le dashboard répond à trois besoins :",
    objectives: [
      ["Pilotage global", "suivre les volumes et anticiper les pics d'activité."],
      ["Performance opérationnelle", "mesurer les délais, le taux de résolution et la satisfaction par équipe et par niveau d'ancienneté."],
      ["Comportement client", "analyser la satisfaction et la récurrence selon l'âge, le genre, le produit et la priorité."]
    ],
    problem: "Comment centraliser et analyser dynamiquement le cycle de vie des tickets d'assistance pour concilier optimisation de la charge opérationnelle des agents, respect des objectifs de résolution et amélioration continue de la satisfaction client ?",
    results: [
      ["7 898", "clients uniques"], ["33 %", "résolution (objectif 50 %)"], ["3,0 / 5", "satisfaction moyenne"],
      ["12 h", "délai moyen de 1re réponse"], ["6 %", "récurrence client"]
    ],
    done: [
      ["Power Query", "Connexion et préparation des tables sources (tickets, clients, agents)."],
      ["Modèle en étoile", "1 table de faits (Tickets), 4 dimensions (Clients, Agents, Calendrier, RefPriorités) et une table dédiée aux mesures."],
      ["9 mesures DAX", "Total tickets, tickets résolus, taux de résolution, tickets par agent, délai de réponse moyen, satisfaction moyenne, clients uniques, taux de récurrence et objectif de résolution (CALCULATE, DIVIDE, AVERAGEX, FILTER, variables)."],
      ["Colonnes calculées", "Tranche d'âge des clients et table de référence pour trier logiquement les priorités."],
      ["Rapport de 3 pages", "Filtres, boutons de réinitialisation et filtrage croisé."]
    ],
    pages: [
      ["Page 1 : Vue d'ensemble", "page1-vue-densemble.png"],
      ["Page 2 : Performance équipe", "page2-performance-equipe.png"],
      ["Page 3 : Analyse client", "page3-analyse-client.png"]
    ],
    findingsTitle: "Principaux constats",
    findings: [
      ["Résolution sous l'objectif", "33 % de tickets clôturés contre 50 % visés, ce qui indique un point de blocage dans le traitement."],
      ["Produits les plus sollicités", "Le Canon EOS (240 tickets) et la GoPro Hero (228) génèrent le plus de demandes."],
      ["Canaux équilibrés", "Email, téléphone, chat et réseaux sociaux représentent chacun environ 25 % des contacts."],
      ["Satisfaction très homogène", "Les notes des agents s'étalent entre 3,01 et 3,04, ce qui suggère que les leviers sont surtout dans les processus plutôt que chez les individus."],
      ["Effet de l'âge", "Le volume passe de 351 tickets (18-25 ans) à 846 (55 ans et plus), avec une satisfaction légèrement plus basse chez les plus de 55 ans (2,96)."]
    ],
    recoTitle: "Recommandations formulées",
    reco: [
      "Auditer le processus de clôture des tickets pour réduire l'écart avec l'objectif de 50 %.",
      "Revoir les conditions de remboursement, source d'insatisfaction sur certains produits.",
      "Créer un protocole d'assistance renforcé pour les clients seniors (guides pas-à-pas, documentation simplifiée)."
    ],
    files: [
      ["Rapport d'analyse (PDF)", "GlobalTechDoc.pdf"],
      ["Rapport Power BI (.pbix)", "RapportGlobalTech.pbix"],
      ["Tickets de support (CSV)", "customer_support_tickets.csv"],
      ["Clients (CSV)", "DimClients.csv"],
      ["Agents (CSV)", "DimAgents.csv"]
    ],
    tools: "Power BI Desktop · DAX · Power Query"
  },

  3: {
    folder: "Projet-3-BioSphere",
    tag: "Projet 3 · Commercial & logistique",
    title: "BioSphere Analytics",
    subtitle: "Dashboard de pilotage commercial et logistique",
    intro: "Dashboard Power BI de suivi d'une activité internationale de distribution de produits botaniques (E-commerce et Retail) : performance commerciale, supply chain et portefeuille clients (2023 à 2024).",
    note: `Projet d'apprentissage réalisé pour consolider mes compétences Power BI. Le jeu de données d'entraînement provient du cours LinkedIn Learning <a href="https://www.linkedin.com/learning/l-essentiel-de-power-bi-2024" target="_blank" rel="noopener">« L'essentiel de Power BI »</a>.`,
    techKpis: [
      ["4", "feuilles Excel sources"], ["522", "lignes de commandes (table de faits)"], ["70", "produits dans le catalogue"],
      ["4", "pages de rapport"], ["10", "mesures DAX"], ["2", "relations de dates (active et inactive)"]
    ],
    context: "La direction souhaitait sortir des rapports statiques Excel pour disposer d'un pilotage centralisé et interactif. Le dashboard s'articule autour de trois piliers :",
    objectives: [
      ["Performance commerciale", "suivre le chiffre d'affaires, la saisonnalité et la contribution des familles de produits."],
      ["Performance supply chain", "mesurer les volumes expédiés, le nombre de commandes et la répartition entre fournisseurs."],
      ["Portefeuille clients", "suivre l'activité, le panier moyen et la répartition géographique du chiffre d'affaires."]
    ],
    problem: "Comment centraliser, unifier et analyser dynamiquement l'écosystème de données pour piloter la croissance commerciale, optimiser les flux logistiques internationaux et maximiser la valeur du portefeuille clients ?",
    results: [
      ["75 095 €", "chiffre d'affaires"], ["1 536", "unités vendues"], ["20", "fournisseurs"],
      ["188 / 200", "clients actifs"], ["399 €", "panier moyen par client"]
    ],
    done: [
      ["Power Query", "Normalisation des types, nettoyage de la casse et des espaces, masquage des clés techniques dans la vue rapport."],
      ["Modèle en étoile", "1 table de faits (ventes 2023-2024), 4 dimensions (Clients, Produits, Fournisseurs, Calendrier) et une table dédiée aux mesures."],
      ["Gestion des dates", "Table Calendrier avec deux relations vers la table de faits : l'une active (date de commande), l'autre inactive (date de livraison)."],
      ["10 mesures DAX", "CA, quantité vendue, nombre de commandes, clients actifs, clients enregistrés, moyenne mensuelle, panier moyen par client, panier min, panier max et écart de panier (SUMX, AVERAGEX, MAXX, MINX, DISTINCTCOUNT, KEEPFILTERS)."],
      ["Rapport de 4 pages", "Accueil de navigation, 3 pages d'analyse, filtres par pays et par année, interactions croisées paramétrées."]
    ],
    pages: [
      ["Page 1 : Accueil", "page1-accueil.png"],
      ["Page 2 : Performance commerciale", "page2-performance-commerciale.png"],
      ["Page 3 : Performance supply chain", "page3-performance-supply-chain.png"],
      ["Page 4 : Analyse du portefeuille clients", "page4-analyse-du-portefeuille-clients.png"]
    ],
    findingsTitle: "Principaux constats",
    findings: [
      ["Concentration géographique", "La Chine génère 48 376 € sur 75 095 € de chiffre d'affaires, soit près des deux tiers."],
      ["Familles les plus rentables", "Les Fabaceae (7 466 €) et les Asteraceae (6 660 €) arrivent en tête du chiffre d'affaires."],
      ["Fournisseurs répartis", "Le premier fournisseur représente environ 10 % des unités (148 sur 1 536), sans dépendance marquée."],
      ["Clientèle active", "188 clients actifs sur 200 inscrits, soit un faible nombre de comptes dormants."],
      ["Paniers très hétérogènes", "Un écart de 1 317 € entre le plus petit et le plus gros panier, signe d'une coexistence de petites commandes (E-commerce) et de gros volumes (Retail)."]
    ],
    recoTitle: "Perspectives d'évolution",
    reco: [
      "Intégrer les coûts d'achat et de transport pour analyser la marge brute par produit et par pays.",
      "Ajouter des alertes visuelles (rouge/vert) sur les volumes fournisseurs.",
      "Ajouter une prévision de la saisonnalité à partir de l'historique."
    ],
    files: [
      ["Rapport de projet (PDF)", "BioSphereAnalyticsDoc.pdf"],
      ["Rapport Power BI (.pbix)", "RapportBioSphere.pbix"],
      ["Données de ventes (Excel)", "04_01_ventes.xlsx"]
    ],
    tools: "Power BI Desktop · DAX · Power Query · Excel"
  }
};

function renderProject() {
  const root = document.getElementById("projet");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  let id = parseInt(params.get("p"), 10);
  if (!PROJECTS[id]) id = 1;
  const p = PROJECTS[id];
  const prev = id === 1 ? 3 : id - 1;
  const next = id === 3 ? 1 : id + 1;

  document.title = p.title + " | Wissal Mihfad";

  root.innerHTML = `
    <a class="back" href="index.html#projects">← Tous les projets</a>

    <header class="p-head">
      <span class="tag">${p.tag}</span>
      <h1>${p.title}</h1>
      <p class="p-sub">${p.subtitle}</p>
      <p class="lead">${p.intro}</p>
      <div class="note">${p.note}</div>
    </header>

    <section class="p-sec">
      <h2>Chiffres clés du projet</h2>
      <div class="kpis">
        ${p.techKpis.map(k => `<div class="kpi"><strong>${k[0]}</strong><span>${k[1]}</span></div>`).join("")}
      </div>
    </section>

    <section class="p-sec">
      <h2>Contexte et objectifs</h2>
      <p>${p.context}</p>
      <ol class="objectives">
        ${p.objectives.map(o => `<li><strong>${o[0]}</strong> : ${o[1]}</li>`).join("")}
      </ol>
      <h3>Problématique métier</h3>
      <blockquote>${p.problem}</blockquote>
    </section>

    <section class="p-sec">
      <h2>Ce que j'ai réalisé</h2>
      <div class="done">
        ${p.done.map(d => `<div class="done-card"><h3>${d[0]}</h3><p>${d[1]}</p></div>`).join("")}
      </div>
    </section>

    <section class="p-sec">
      <h2>Aperçu du dashboard</h2>
      <p class="section-sub">Clique sur une capture pour l'ouvrir en grand.</p>
      <div class="gallery">
        ${p.pages.map(pg => `
          <figure>
            <figcaption>${pg[0]}</figcaption>
            <a href="${RAW}${p.folder}/Images/${pg[1]}" target="_blank" rel="noopener">
              <img src="${RAW}${p.folder}/Images/${pg[1]}" alt="${pg[0]}" loading="lazy">
            </a>
          </figure>`).join("")}
      </div>
    </section>

    <section class="p-sec">
      <h2>Résultats de l'analyse</h2>
      <div class="kpis light">
        ${p.results.map(k => `<div class="kpi"><strong>${k[0]}</strong><span>${k[1]}</span></div>`).join("")}
      </div>
    </section>

    <section class="p-sec">
      <h2>${p.findingsTitle}</h2>
      <ul class="findings">
        ${p.findings.map(f => `<li><strong>${f[0]}</strong><span>${f[1]}</span></li>`).join("")}
      </ul>
    </section>

    <section class="p-sec">
      <h2>${p.recoTitle}</h2>
      <ol class="reco">
        ${p.reco.map(r => `<li>${r}</li>`).join("")}
      </ol>
    </section>

    <section class="p-sec">
      <h2>Fichiers et documentation</h2>
      <div class="files">
        ${p.files.map(f => `<a class="btn outline" href="${BLOB}${p.folder}/${f[1]}" target="_blank" rel="noopener">${f[0]}</a>`).join("")}
        <a class="btn dark" href="${TREE}${p.folder}" target="_blank" rel="noopener">Dossier complet sur GitHub</a>
      </div>
      <p class="tools"><strong>Outils :</strong> ${p.tools}</p>
    </section>

    <nav class="p-nav">
      <a href="projet.html?p=${prev}">← ${PROJECTS[prev].title}</a>
      <a href="projet.html?p=${next}">${PROJECTS[next].title} →</a>
    </nav>
  `;
}

renderProject();
