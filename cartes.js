/* LES CARTES. Une carte par ligne. Pour en ajouter, ajoute une ligne dans le bon thème.
   Mot interdit : « mot à faire deviner|interdit|interdit|interdit|interdit ». */
const T=[
{k:'mime',n:'Mime',c:'#a8421c',q:`Un videur qui refuse son ex
Quelqu'un qui cherche ses clés à 4 h du matin
Un DJ qui se prend trop au sérieux
Un manchot qui commande au bar
Un touriste avec un coup de soleil
Quelqu'un qui marche sur un Lego
Un serveur avec un plateau trop chargé
Une mamie qui poste une story
Un chat qui juge tout le monde
Quelqu'un qui fait semblant d'être sobre
Un karaoké qui tourne mal
Un gardien de but qui prend un but ridicule
Un dimanche avec la gueule de bois
Quelqu'un qui a envie de faire pipi dans la file
Un bébé qui goûte un citron
Le tonton qui danse au mariage
Un selfie raté
Un cowboy au supermarché
Quelqu'un qui monte un meuble en kit
Une poule qui traverse la route
Un robot amoureux
Un prof d'aérobic des années 80
Quelqu'un qui découvre une araignée dans la douche
Un vampire chez le dentiste
Un surfeur qui rate sa vague
Quelqu'un qui mange une raclette trop chaude
Un ninja maladroit
Un pigeon qui drague
Quelqu'un qui envoie un message à la mauvaise personne
Un catcheur qui entre sur le ring
Un magicien qui rate son tour
Une star qui fuit les paparazzis
Quelqu'un coincé dans un pull
Un kangourou qui fait ses courses
Un gars qui porte un canapé tout seul
Un zombie à la salle de sport
Quelqu'un qui débouche le champagne dans l'œil du voisin
Un arbitre insulté par tout le stade
Une plante qu'on oublie d'arroser
Un homard dans une casserole
Quelqu'un qui n'a plus que 1 % de batterie
Un astronaute qui a le hoquet
Le premier cours de ski
Un chien qui voit passer un écureuil
Un entretien d'embauche catastrophique`},
{k:'mouton',n:'Mouton Mouton',c:'#54585f',q:`Un animal de la ferme
Une marque de bière
Un truc qu'on perd en soirée
Un alcool fort
Une insulte gentille
Un aliment qu'on mange à 4 h du matin
Un prénom de vieux
Une excuse pour ne pas venir
Un chanteur français
Un truc qui pue
Une ville de fêtards
Un sport chiant à regarder
Un film qu'on a tous vu
Un légume que personne n'aime
Un mot pour dire « ivre »
Un cocktail
Une garniture de pizza
Un super-héros
Un métier où on ment beaucoup
Un truc qu'on trouve dans un frigo d'étudiant
Une danse ridicule
Un fromage
Une destination de vacances
Un cadeau pourri
Un truc qu'on fait en cachette
Une couleur de voiture
Un bruit insupportable
Un jeu de société
Un personnage de dessin animé
Un truc qu'on trouve sous un lit
Une appli de téléphone
Une phobie
Un dessert de mamie
Une marque de voiture
Un truc qu'on dit à son ex
Un objet qui se trouve dans un bar
Une chose qui tache
Un humoriste français
Un plat d'hiver
Une raison d'arriver en retard
Un truc qu'on regrette le lendemain
Un biscuit apéro
Un pays où il fait froid
Un instrument de musique`},
{k:'cinq',n:'5 secondes',c:'#2b5876',q:`3 excuses pour ne pas payer sa tournée
3 marques de bière
3 choses qu'on ne dit pas à sa belle-mère
3 façons de dire qu'on est ivre
3 trucs qu'on trouve par terre après une soirée
3 prénoms qui finissent en « ette »
3 sports avec un ballon
3 cocktails
3 choses interdites au boulot
3 fromages
3 raisons de quitter une soirée
3 animaux qui font peur
3 rappeurs français
3 aliments qui donnent mauvaise haleine
3 mots qui riment avec « bouteille »
3 trucs qu'on fait aux toilettes à part l'évidence
3 films avec un requin, un dinosaure ou un zombie
3 choses qui collent
3 villes au bord de la mer
3 mensonges qu'on dit à ses parents
3 trucs qu'on emmène en festival
3 marques de chips ou de gâteaux apéro
3 insultes de cour de récré
3 choses plus chères que prévu
3 métiers en uniforme
3 raisons d'appeler son ex
3 desserts au chocolat
3 choses qu'on trouve dans un kebab
3 personnes célèbres qui portent une moustache
3 trucs qu'on fait quand on s'ennuie en réunion
3 pays qui commencent par la lettre B
3 bruits d'animaux, en les imitant
3 émissions de télé nulles mais qu'on regarde
3 trucs qu'on achète et qu'on n'utilise jamais
3 parties du corps qui commencent par la lettre C
3 surnoms de couple gênants
3 choses qu'on fait seulement en vacances
3 alcools qu'on ne veut plus jamais boire
3 super-pouvoirs inutiles
3 raisons de se faire virer d'un bar
3 chansons de fin de soirée
3 choses qu'on cache quand des invités arrivent`},
{k:'mytho',n:'Mytho',c:'#5b2f63',q:`La fois où tu t'es fait virer de quelque part
Ton pire râteau
La chose la plus bizarre que tu aies mangée
Une rencontre avec quelqu'un de connu
Ta plus grosse honte à l'école
Un truc que tu as cassé sans jamais l'avouer
La pire coupe de cheveux de ta vie
Une fois où tu t'es perdu
Un mensonge énorme qui a marché
Ton pire rendez-vous
Une nuit passée dans un endroit improbable
Le pire cadeau que tu aies reçu
Une fois où tu as eu vraiment peur
Un talent caché
Une embrouille avec un voisin
Ta pire gueule de bois
Un truc que tu as volé, même minuscule
Une blessure ridicule
La fois où tu t'es trompé de personne
Un message envoyé au mauvais destinataire
Ton pire job
Une aventure en vacances
Une chute devant tout le monde
Un objet trouvé dans la rue
Une fois où tu as pleuré pour rien
Un truc que ta famille raconte encore sur toi
Une phobie bizarre
Une chose achetée puis regrettée
Un fou rire au pire moment
Une fois où tu as fait semblant de comprendre
Un animal et toi, ça s'est mal passé
Ton surnom le plus gênant
Une bêtise d'enfant
Une fois où tu as été coincé quelque part
Un déguisement raté
Un concours ou un jeu que tu as gagné
Une embrouille dans les transports
Une catastrophe en cuisine
Un mariage qui a dérapé
Quelque chose que tu as fait par amour
Une soirée où tu as disparu`},
{k:'balance',n:'Balance ton pote',c:'#872843',q:`Qui finirait en garde à vue en vacances ?
Qui s'endort en premier en soirée ?
Qui oublie toujours son portefeuille ?
Qui pourrait se marier à Las Vegas ?
Qui ment le mieux ?
Qui survivrait le moins longtemps à une attaque de zombies ?
Qui envoie des messages à son ex à 3 h du matin ?
Qui danse le plus mal ?
Qui serait capable de manger n'importe quoi pour 50 euros ?
Qui passe le plus de temps dans la salle de bain ?
Qui pourrait rejoindre une secte par politesse ?
Qui pleure devant les dessins animés ?
Qui finirait à la télé-réalité ?
Qui est le plus radin ?
Qui drague le plus lourdement ?
Qui arrive toujours en retard ?
Qui perdrait son téléphone ce soir ?
Qui raconte dix fois la même histoire ?
Qui ferait le pire colocataire ?
Qui se croit sobre alors que non ?
Qui serait le premier éliminé de Koh-Lanta ?
Qui parle le plus fort au restaurant ?
Qui pourrait devenir riche par accident ?
Qui ronfle le plus fort ?
Qui stalke le plus sur les réseaux ?
Qui dit « j'arrive » en étant encore sous la douche ?
Qui serait le pire chirurgien ?
Qui aurait un compte secret gênant ?
Qui adopterait douze chats ?
Qui se ferait arnaquer par un faux prince ?
Qui finirait la soirée en chaussettes dans la rue ?
Qui a le rire le plus reconnaissable ?
Qui trahirait le groupe pour une pizza ?
Qui ferait le meilleur méchant de film ?
Qui se bat avec les distributeurs automatiques ?
Qui boude le plus longtemps ?
Qui tomberait amoureux en vacances en deux jours ?
Qui pourrait oublier son propre anniversaire ?
Qui ferait le pire discours de mariage ?
Qui lancerait un karaoké sans qu'on lui demande ?
Qui serait le plus perdu sans GPS ?`},
{k:'interdit',n:'Mot interdit',c:'#7a2a20',q:`Bière|Pression|Boire|Mousse|Houblon
Barman|Cocktail|Servir|Bar|Verre
Gueule de bois|Lendemain|Tête|Alcool|Mal
Karaoké|Chanter|Micro|Paroles|Chanson
Kebab|Viande|Frites|Sauce|Pain
Videur|Boîte|Entrée|Porte|Musclé
Tequila|Citron|Sel|Mexique|Shot
Ex|Rupture|Ancien|Couple|Copain
Selfie|Photo|Téléphone|Soi|Perche
Camping|Tente|Dormir|Vacances|Caravane
Belle-mère|Femme|Mari|Famille|Maman
Apéro|Boire|Chips|Amis|Avant
Boîte de nuit|Danser|Musique|DJ|Soir
Raclette|Fromage|Fondre|Patate|Hiver
Moustache|Poil|Nez|Barbe|Raser
Pétanque|Boule|Cochonnet|Sud|Lancer
Mariage|Robe|Église|Bague|Couple
Zombie|Mort|Cerveau|Vivant|Mordre
Uber|Voiture|Chauffeur|Taxi|Application
Râteau|Draguer|Jardin|Refus|Non
Coup de soleil|Rouge|Plage|Crème|Peau
Tatouage|Encre|Peau|Aiguille|Dessin
Ronfler|Dormir|Bruit|Nuit|Nez
Jacuzzi|Eau|Bulles|Chaud|Bain
Licorne|Corne|Cheval|Magie|Arc-en-ciel
Tire-bouchon|Vin|Bouteille|Ouvrir|Bouchon
Bowling|Quille|Boule|Strike|Piste
Père Noël|Cadeau|Barbe|Rouge|Renne
Impôts|Payer|Argent|État|Déclaration
Trottinette|Rouler|Électrique|Roue|Ville
Poker|Carte|Bluff|Jeu|Jeton
Belge|Frite|Pays|Bruxelles|Accent
Chaussette|Pied|Chaussure|Paire|Sentir
Fantôme|Drap|Peur|Hanté|Mort
Voisin|Bruit|Maison|Côté|Immeuble
Barbecue|Saucisse|Feu|Été|Charbon
Toilettes|Pipi|Papier|Chasse|Assis
Influenceur|Instagram|Abonné|Placement|Vidéo
Hoquet|Bruit|Boire|Peur|Gorge
Perruque|Cheveux|Chauve|Tête|Faux
Champagne|Bulles|Fête|Bouchon|Nouvel An`},
{k:'langue',n:'Langue de bois',c:'#6e5426',q:`Les chaussettes de l'archiduchesse sont-elles sèches ou archi-sèches ?
Un chasseur sachant chasser doit savoir chasser sans son chien
Trois tortues trottaient sur trois toits très étroits
Seize chaises sèchent sous seize sapins
Je veux et j'exige d'exquises excuses
Si six scies scient six cyprès, six cents scies scient six cents cyprès
Didon dîna, dit-on, du dos d'un dodu dindon
Ton thé t'a-t-il ôté ta toux ?
Poisson sans boisson est poison
Fruits frais, fruits frits, fruits cuits, fruits crus
Cinq chiens chassent six chats
Un dragon gradé dégrade un gradé dragon
Tas de riz, tas de rats, tas de riz tentant, tas de rats tentés
La grosse cloche sonne
Trois gros rats gris dans trois gros trous ronds
Suis-je bien chez ce cher Serge ?
Ces six saucissons-ci sont si secs
Kiki était cocotte, et Coco concasseur de cacao
Le fisc fixe exprès chaque taxe fixe excessive
Papier, panier, piano, panier, papier, piano
Bouche bée, Babette boit ses bonnes bières brunes bien brassées
Chez Sacha, six shots secs sèchent sa soif sans soucis
Prescrire un sherry sec à Cherif sèchement
Le barman barbu barbote un baril de bourbon
Six siphons soufflent, cinq chopes chauffent
Je choisis ce cher whisky sec chez Suzie
Quatre coqs coquets croquaient quatre croquantes coquilles
Pruneau cru, pruneau cuit, pruneau cru, pruneau cuit
Un plein plat de blé, un plein plat de blé plat
Rhum, Rome, rame, rhum, rame, Rome
Trois petites truites cuites, trois petites truites crues
Son chat chante sa chanson sans ses chaussons
Le cognac de Jacques craque quand Jacques claque Marc
Gros gras grand grain d'orge, quand te dégrossiras-tu ?
Ce serveur sert ces verres verts vers ces vers verts
Des blancs pains, des bancs peints, des bains pleins
Zazie causait avec sa cousine en cousant
Treize fraises fraîches, seize fraises froissées
Mon mètre mesure un mètre moins mille millimètres
Un ange qui songeait à changer son visage se trouva changé
La mousse mousse, le mousse tousse, la rousse pouffe`},
{k:'chante',n:'Chante-le',c:'#2f5e3c',q:`Amour
Soleil
Nuit
Danser
Cœur
Paris
Pluie
Mer
Femme
Vie
Ciel
Partir
Fête
Ami
Pleurer
Été
Rêve
Enfant
Feu
Temps
Bateau
Maman
Étoile
Monde
Bleu
Rouge
Noir
Route
Demain
Argent
Boire
Vent
Main
Yeux
Seul
Maison
Oiseau
Fou
Jour
Musique
Téléphone
Fleur
Alcool
Lune
Liberté`}];
T.forEach(t=>t.q=t.q.split('\n').map(l=>l.replace(/« /g,'«\u00a0').replace(/ ([»?:!%])/g,'\u00a0$1').split('|')));
const GAGES=["Parle avec un accent choisi par le groupe jusqu'au prochain duel","Danse 20 secondes sans musique","Imite une personne du groupe jusqu'à ce qu'on la reconnaisse","Chante le refrain d'une chanson choisie par le groupe","Fais 10 squats en comptant dans une autre langue","Raconte ta pire honte en une minute","Fais le serveur : ressers les boissons du groupe, eau comprise","Parle de toi à la troisième personne jusqu'au prochain duel","Fais un compliment sincère à chaque joueur","Tiens en équilibre sur un pied jusqu'à la fin du prochain tour de roue","Présente la météo comme à la télé pendant 30 secondes","Imite un animal choisi par ton voisin de gauche","Vends ton objet le plus proche au groupe en 30 secondes","Mime un film jusqu'à ce qu'il soit trouvé","Laisse ton voisin de droite te coiffer","Interdiction de dire oui ou non jusqu'au prochain duel","Fais ton plus beau défilé de mode","Raconte une blague : si personne ne rit, raconte-en une autre","Échange un vêtement ou un accessoire avec quelqu'un","Fais un discours de remerciement comme aux Oscars","Commente les gestes du groupe comme un match de foot pendant 30 secondes","Parle en chuchotant jusqu'au prochain duel","Fais une photo de groupe avec la pose de ton choix","Récite l'alphabet à l'envers le plus loin possible"];
const MINIS=["Fais une grimace et tiens-la 10 secondes","Dis « les chaussettes de l'archiduchesse » trois fois très vite","Fais un tour sur toi-même en applaudissant","Imite un klaxon","Bois un grand verre d'eau","Fais rire quelqu'un en 15 secondes","Tape dans la main de tout le monde","Imite ton visage de dessin animé","Fais un clin d'œil à chaque joueur","Cite cinq fruits en cinq secondes"];

/* ROUE DES GAGES (boutique, 4 étoiles), version sans boire : une case de la roue = une liste. {X} = un autre joueur au hasard. */
const SOFT={
verite:["Quelle est la chose la plus bête que tu aies faite pour plaire à quelqu'un ?","Quel est ton plus gros mensonge à quelqu'un présent ce soir ?","De qui as-tu été amoureux en secret ?","Quel est ton pire défaut en couple ?","Quelle est la dernière chose que tu as cherchée sur Internet ?","Qui ici t'a le plus énervé cette année ?","Quel est le secret que ta famille ne connaît pas ?","As-tu déjà fait semblant d'être malade ? Raconte la meilleure fois","Quelle est ta plus grosse dépense débile ?","Quelle est la dernière fois où tu as pleuré, et pourquoi ?","Qu'est-ce que tu as déjà volé, même minuscule ?","Quelle opinion n'oses-tu jamais dire en public ?","As-tu déjà lu les messages de quelqu'un en cachette ?","Quel message regrettes-tu le plus d'avoir envoyé ?","Quelle est ta plus grosse honte devant un crush ?","Qu'est-ce que les gens croient sur toi, alors que c'est faux ?","Quel cadeau as-tu fait semblant d'aimer ?","Quelle est ta pire habitude quand tu es seul ?","As-tu déjà balancé quelqu'un pour te sauver ?","Quelle est la dernière chose que tu as cachée à tes parents ?"],
malaise:["Regarde {X} dans les yeux et dis ce que tu as pensé à votre première rencontre","Classe tout le monde ici du plus au moins fiable","Si tu devais échanger ta vie avec quelqu'un ici, ce serait qui, et pourquoi pas les autres ?","Qui ici ne devrait jamais avoir d'enfants ?","Tu dois virer une personne du groupe : qui, et avec quel motif officiel ?","Donne une note sur 10 à la tenue de chacun ce soir","Qui ici s'habille le moins bien ? Donne-lui un conseil","Avec qui ici ne partirais-tu jamais en vacances ?","Quelle habitude de {X} te rend fou ?","Qui ici ment le plus sur sa vie ?","Qui dans la pièce a le plus changé, en mal ?","Lis à {X} l'éloge funèbre que tu écrirais, en 30 secondes","Dis à {X} un truc que tu n'as jamais osé lui dire","Qui ici appellerais-tu en dernier en cas de galère ?","Quel couple ici ou ailleurs ne tiendra pas, selon toi ?","À qui ici prêterais-tu de l'argent sans jamais le revoir ?","Quelle est la pire idée que {X} ait jamais eue ?","Si {X} était un plat, ce serait lequel ? Justifie","Garde le silence en fixant {X} pendant 20 secondes, sans rire","Qui ici serait insupportable en étant célèbre ?"],
choix:["Tu préfères : revivre ta pire honte chaque lundi, ou que {X} raconte ta vie à un inconnu chaque semaine ?","Tu préfères : ne plus jamais avoir de téléphone, ou ne plus jamais avoir de fromage ?","Tu préfères : que tes parents lisent tous tes messages, ou que ton patron les lise ?","Tu préfères : chanter tout ce que tu dis, ou danser dès que tu entends de la musique ?","Tu préfères : sentir la raclette à vie, ou avoir toujours les pieds mouillés ?","Tu préfères : savoir quand tu vas mourir, ou savoir comment ?","Tu préfères : vivre un an avec {X}, ou un an sans parler à personne ?","Tu préfères : rire à tous les enterrements, ou pleurer à tous les mariages ?","Tu préfères : être célèbre pour une vidéo gênante, ou rester inconnu à vie ?","Tu préfères : avoir la coupe de tes 14 ans, ou les vêtements de tes 14 ans ?","Tu préfères : dire toujours la vérité, ou ne plus jamais pouvoir répondre non ?","Tu préfères : oublier tous tes ex, ou qu'ils t'oublient tous ?"],
tel:["Montre la photo la plus moche de toi dans ton téléphone","Montre ton temps d'écran d'hier","Montre la dernière photo que tu as prise","Montre les 3 derniers emojis que tu as utilisés et invente une histoire avec","Appelle quelqu'un et chante-lui joyeux anniversaire","Envoie « j'ai pensé à toi aujourd'hui » à la personne de ton choix","Montre ton plus vieux selfie","Mets la chanson la plus honteuse de ta playlist","Laisse {X} choisir ta photo de profil pour ce soir","Fais lire à voix haute ta dernière recherche par {X}"],
duo:["Fais une déclaration d'amour à {X}, un genou à terre","Danse un slow avec {X} pendant 30 secondes","Échange un vêtement ou un accessoire avec {X} jusqu'à la fin du jeu","Imite {X} jusqu'à ton prochain tour","Fais un bras de fer avec {X} : le perdant refait un gage","Fais un selfie très sérieux avec {X}","Sois le majordome de {X} pendant 10 minutes","Fais rire {X} en 20 secondes, sinon refais un gage","Laisse {X} te coiffer comme il veut","Rejoue ta première rencontre avec {X}, en version film romantique"],
groupe:["Le groupe te pose une question : tu réponds sans mentir","Le groupe choisit ton accent jusqu'à ton prochain tour","Le groupe te donne un surnom à garder toute la soirée","Le groupe choisit une personne à qui tu fais 3 compliments","Chacun te donne un mot : fais une phrase avec tous les mots","Le groupe choisit un mot : tu n'as plus le droit de le dire de la soirée","Le groupe choisit un personnage : présente-toi comme lui","Chacun dit ta plus grande qualité, et tu ne peux pas répondre","Le groupe te juge : plaide coupable ou innocent d'avoir plombé l'ambiance","Le groupe choisit une chanson : tu l'interprètes comme aux funérailles"]};
Object.values(SOFT).forEach(l=>l.forEach((x,i)=>l[i]=x.replace(/« /g,'«\u00a0').replace(/ ([»?:!%])/g,'\u00a0$1')));
