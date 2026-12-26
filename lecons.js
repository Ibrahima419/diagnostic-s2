const LE={
calc:{
idee:'Calculer dans ℝ, c’est savoir **ce que chaque écriture veut dire** : une puissance compte des multiplications, une racine carrée retrouve le côté d’un carré.',
blocs:[
{t:'Des poupées russes de nombres',fig:'ens',p:[
 'Les ensembles de nombres sont rangés les uns dans les autres, comme des poupées russes. ℕ contient les entiers naturels 0, 1, 2… ℤ y ajoute les entiers négatifs. 𝔻 contient les décimaux, qui s’écrivent avec un nombre fini de chiffres après la virgule.',
 'ℚ contient toutes les fractions. {{1//3}} = 0,333… est rationnel, mais pas décimal : ses chiffres ne s’arrêtent jamais. Enfin, ℝ ajoute les nombres qu’aucune fraction n’atteint, comme √2 ou π. Ce sont les **irrationnels**.']},
{t:'Une puissance compte des multiplications',w:'puiss',p:[
 '2^{5}, c’est 2 × 2 × 2 × 2 × 2 : on multiplie 5 fois le nombre 2. Toutes les règles en découlent. Par exemple, 2^{3} × 2^{2}, c’est 3 facteurs suivis de 2 facteurs, soit 5 facteurs : on ajoute les exposants.',
 'Pourquoi 2^{0} = 1 et 2^{−1} = {{1//2}} ? Regarde l’escalier : chaque pas vers la droite multiplie par 2, chaque pas vers la gauche divise par 2. En partant de 2^{1} = 2 et en reculant d’un pas à chaque fois, on tombe sur 1, puis sur 0,5 et sur 0,25 : ce sont {{1//2}} et {{1//4}}.'],
 ol:['a^{m} × a^{n} = a^{m+n} : on met bout à bout m facteurs et n facteurs.','{{a^{m}//a^{n}}} = a^{m−n} : chaque facteur du bas en simplifie un du haut.','(a^{m})^{n} = a^{mn} : n paquets de m facteurs.','(−a)^{n} : les signes moins vont par paires. Avec un nombre pair de facteurs, le résultat est positif ; impair, il est négatif.']},
{t:'Les identités remarquables se voient',w:'ident',p:[
 'Un carré de côté a + b se découpe en quatre morceaux : un carré a², un carré b², et deux rectangles ab. Son aire vaut donc a² + 2ab + b². Oublier le 2ab, c’est oublier les deux rectangles.',
 'Les autres identités viennent du même développement : (a − b)(a + b) = a² − ab + ab − b² = a² − b². Au cube, (a + b)³ = a³ + 3a²b + 3ab² + b³ : un cube de côté a + b se découpe en 8 blocs. Pour factoriser, on lit les formules de droite à gauche, par exemple a³ − b³ = (a − b)(a² + ab + b²).']},
{t:'La racine carrée retrouve le côté',fig:'champ',p:[
 'Un champ carré a une aire de 49 m². Quelle est la longueur de son côté ? Il faut trouver le nombre qui, multiplié par lui-même, donne 49. C’est 7, car 7 × 7 = 49. On écrit √49 = 7.',
 'La racine carrée « défait » le carré, comme la soustraction défait l’addition : 7 au carré donne 49, et la racine de 49 redonne 7. Ainsi (√a)² = a pour tout a ≥ 0.']},
{t:'Manipule : l’aire et le côté',w:'carre',p:[
 'Fais varier l’aire du carré et regarde son côté. Quand l’aire est un carré parfait (1, 4, 9, 16, 25…), le côté tombe juste. Sinon, la racine est un nombre à virgule qui ne s’arrête jamais, comme √2 ≈ 1,414…']},
{t:'Pourquoi une racine n’est jamais négative',p:[
 'Un côté est une longueur : il ne peut pas être négatif. Par convention, √a désigne donc toujours le nombre **positif ou nul** dont le carré vaut a.',
 'C’est aussi pour cela que √a n’existe pas quand a < 0 : aucun réel multiplié par lui-même ne donne un résultat négatif.'],
 ol:['(−3)² = 9 et 3² = 9 : deux nombres ont le même carré.','Mais √9 ne peut désigner qu’un seul nombre : on choisit le positif, 3.','Donc √((−3)²) = √9 = 3, qui est |−3|. En général, √(a²) = |a|, et pas a.','Pour résoudre x² = 9, on n’oublie pas la solution négative : x = 3 ou x = −3.']},
{t:'Pourquoi √(a + b) n’est pas √a + √b',fig:'pytha',p:[
 'Prends un carré de 9 m², de côté 3, et un carré de 16 m², de côté 4. Leurs aires réunies font 25 m². Or le carré de 25 m² a un côté de 5, pas de 3 + 4 = 7.',
 'Ajouter des aires n’ajoute pas les côtés. C’est exactement le théorème de Pythagore : 3² + 4² = 5².',
 'En revanche, la racine passe dans un produit et dans un quotient : √(ab) = √a × √b, car (√a × √b)² = a × b. Ainsi √50 = √(25 × 2) = 5√2, et √50 − √18 = 5√2 − 3√2 = 2√2 : 5 mangues moins 3 mangues font 2 mangues, et ici la « mangue », c’est √2.']},
{t:'Chasser la racine du dénominateur',p:[
 'Diviser par √5 − 2 n’est pas pratique. L’astuce : multiplier en haut et en bas par la **quantité conjuguée** √5 + 2. La fraction ne change pas, puisqu’on la multiplie par 1 déguisé en {{√5 + 2//√5 + 2}}.',
 'Au dénominateur, l’identité (a − b)(a + b) = a² − b² fait disparaître les racines : (√5 − 2)(√5 + 2) = 5 − 4 = 1. Donc {{1//√5 − 2}} = √5 + 2.']},
{t:'Écrire les très grands et les très petits nombres',p:[
 'La distance de la Terre au Soleil vaut environ 150 000 000 km. En notation scientifique : 1,5 × 10^{8} km. On garde un seul chiffre non nul avant la virgule, et la puissance de 10 compte les rangs de décalage de la virgule.',
 'Pour les petits nombres, l’exposant est négatif : la taille d’un atome, environ 0,000 000 000 1 m, s’écrit 1 × 10^{−10} m. La règle a^{m} × a^{n} = a^{m+n} permet ensuite de calculer vite : (2 × 10^{3}) × (4 × 10^{5}) = 8 × 10^{8}.']}],
lecture:{t:'Lire les écritures',rows:[
 ['a^{n}','a × a × … × a, avec n facteurs','a^{0} = 1 et a^{−n} = {{1//a^{n}}}, pour a ≠ 0'],
 ['−a^{2}','−(a × a) : on calcule la puissance avant le signe','à ne pas confondre avec (−a)^{2}'],
 ['√a','le nombre positif ou nul dont le carré vaut a','existe seulement si a ≥ 0'],
 ['√(a²)','la valeur absolue de a','vaut a si a ≥ 0, et −a si a < 0'],
 ['a × 10^{p}','la notation scientifique','1 ≤ a < 10 et p entier relatif']]},
guide:{enonce:'Écrire {{2//√5 − 1}} sans racine au dénominateur.',etapes:[
 ['Repérer la quantité conjuguée de √5 − 1 : c’est √5 + 1.','On change seulement le signe du milieu.'],
 ['Multiplier en haut et en bas : {{2(√5 + 1)//(√5 − 1)(√5 + 1)}}.','Multiplier en haut et en bas par le même nombre ne change pas la fraction.'],
 ['Au dénominateur : (√5)² − 1² = 5 − 1 = 4.','C’est l’identité (a − b)(a + b) = a² − b² : les racines disparaissent.'],
 ['{{2(√5 + 1)//4}} = {{√5 + 1//2}}.','On simplifie par 2. Contrôle à la calculatrice : les deux écritures valent environ 1,618.']]},
piege:'On ne transforme jamais √(a + b) en √a + √b, ni (a + b)² en a² + b². Au moindre doute, teste avec des nombres simples : √(9 + 16) = 5, alors que √9 + √16 = 7.',
verif:[
 {q:'√(36 + 64) est égal à :',ok:'10',no:['14','100'],ex:'Pas de raccourci : 36 + 64 = 100, et √100 = 10. √36 + √64 = 14 serait faux.'},
 {q:'Si x = −7, √(x²) vaut :',ok:'7',no:['−7','49'],ex:'x² = 49, et une racine n’est jamais négative : √49 = 7, c’est-à-dire |x|.'},
 {q:'5^{0} vaut :',ok:'1',no:['0','5'],ex:'Un pas à gauche de 5^{1} = 5 divise par 5 : 5^{0} = 1. C’est vrai pour tout nombre non nul.'},
 {q:'(3 + 2)² est égal à :',ok:'25',no:['13','10'],ex:'(3 + 2)² = 5² = 25. Avec l’identité : 9 + 2 × 3 × 2 + 4 = 25. Le 13 oublie les deux rectangles 2ab = 12.'}]
},

vabs:{
idee:'La valeur absolue mesure une **distance** : |x − a| est l’écart entre x et a sur la droite des réels, quel que soit le sens.',
blocs:[
{t:'Une distance n’a pas de signe',w:'droite',p:[
 'Tu habites à 3 km de l’école, à l’est ou à l’ouest : dans les deux cas, la distance vaut 3. Sur la droite des réels, |x| est la distance entre x et 0 : |3| = 3 et |−3| = 3.',
 'D’où la définition par cas : |x| = x si x ≥ 0, et |x| = −x si x < 0. Ce signe moins ne rend pas le résultat négatif : si x = −5, alors −x = 5.',
 'Plus généralement, |x − a| est la distance entre x et a. Déplace les points pour le voir.']},
{t:'Résoudre en lisant la droite',fig:'abs3',p:[
 'Pas besoin de longs calculs : il suffit de traduire en distance. Pour r > 0, |x − a| = r veut dire « x est exactement à r de a » : deux points, a − r et a + r.',
 '|x − a| ≤ r veut dire « au plus à r de a » : tout le segment [a − r ; a + r]. Et |x − a| ≥ r veut dire « au moins à r de a » : tout ce qui est à l’extérieur.',
 'Une distance n’est jamais négative : |x − 2| = −1 n’a aucune solution.'],
 ol:['|x + 3| = |x − (−3)| : un plus cache un moins, c’est la distance à −3.','|a| = |b| veut dire que a et b sont à la même distance de 0 : a = b ou a = −b.','|ab| = |a| × |b|, et |a + b| ≤ |a| + |b| : faire un pas a puis un pas b ne t’éloigne jamais de 0 de plus que |a| + |b|.']},
{t:'Les intervalles, des morceaux de droite',w:'inter',p:[
 'Un intervalle est un morceau de la droite des réels. Un crochet tourné vers le nombre l’inclut : [2 ; 5]. Tourné vers l’extérieur, il l’exclut : ]2 ; 5[. Du côté de l’infini, le crochet est toujours ouvert, car on n’atteint jamais l’infini.',
 'L’intervalle [a ; b] a un centre, son milieu {{a + b//2}}, et un rayon, sa demi-longueur {{b − a//2}}. C’est le lien avec la valeur absolue : x ∈ [a ; b] équivaut à |x − centre| ≤ rayon.',
 'L’intersection I ∩ J est la partie commune (« et »). La réunion I ∪ J rassemble tout ce qui est dans l’un ou dans l’autre (« ou »). Déplace les bornes pour le voir.']},
{t:'Multiplier par un négatif, c’est passer dans un miroir',fig:'miroir',p:[
 'Ajouter le même nombre des deux côtés décale tout, sans rien changer à l’ordre : si a < b, alors a + 5 < b + 5. Multiplier par un nombre positif étire la droite, sans changer l’ordre non plus.',
 'Mais multiplier par −1 retourne la droite autour de 0, comme un miroir : 2 < 5 devient −2 > −5. L’ordre s’inverse. C’est pourquoi multiplier ou diviser par un nombre négatif **change le sens** de l’inégalité.',
 'Pour des nombres positifs 0 < a < b, élever au carré garde l’ordre (a² < b²), mais passer à l’inverse le renverse ({{1//a}} > {{1//b}}) : partager un gâteau entre plus de personnes donne des parts plus petites.']},
{t:'Encadrer : le pire et le meilleur cas',w:'enc',p:[
 'On sait que 2 ≤ x ≤ 3 et 1 ≤ y ≤ 4. Pour encadrer x + y, on prend le plus petit cas, 2 + 1 = 3, et le plus grand, 3 + 4 = 7 : 3 ≤ x + y ≤ 7. On additionne membre à membre.',
 'Pour x − y, attention : on ne soustrait pas les encadrements. On encadre d’abord −y : −4 ≤ −y ≤ −1, car l’ordre s’inverse. Puis on additionne : −2 ≤ x − y ≤ 2. Le plus petit x − y s’obtient avec x petit et y grand.',
 'Pour x × y, comme tout est positif, on multiplie membre à membre : 2 ≤ xy ≤ 12. Bouge x et y : le résultat ne sort jamais de sa bande.']},
{t:'Zoomer sur un nombre : les valeurs approchées',fig:'zoom',p:[
 '√2 a une infinité de chiffres après la virgule. On ne peut que l’approcher, en zoomant sur la droite : 1 ≤ √2 ≤ 2, puis 1,4 ≤ √2 ≤ 1,5, puis 1,41 ≤ √2 ≤ 1,42…',
 'Dans 1,41 ≤ √2 ≤ 1,42, 1,41 est la valeur approchée **par défaut** à 10^{−2} près (en dessous), et 1,42 la valeur **par excès** (au-dessus). Plus généralement, a est une valeur approchée de x à ε près si |x − a| ≤ ε.',
 'La partie entière E(x) est le plus grand entier inférieur ou égal à x : E(3,7) = 3. Attention aux négatifs : E(−2,4) = −3, car −2 est plus grand que −2,4.']}],
lecture:{t:'Lire les écritures',rows:[
 ['|x|','la distance entre x et 0','x si x ≥ 0, −x si x < 0'],
 ['|x − a| ≤ r','x est à une distance au plus r de a','a − r ≤ x ≤ a + r, soit x ∈ [a − r ; a + r]'],
 ['|x − a| ≥ r','x est à une distance au moins r de a','x ≤ a − r ou x ≥ a + r'],
 [']a ; b]','les réels x tels que a < x ≤ b','a est exclu, b est inclus'],
 ['I ∩ J','les réels qui sont dans I et dans J','peut être vide : on note ∅'],
 ['E(x)','le plus grand entier inférieur ou égal à x','E(x) ≤ x < E(x) + 1']]},
guide:{enonce:'Résoudre |x + 3| ≤ 2, puis donner le centre et le rayon de l’ensemble des solutions.',etapes:[
 ['Écrire x + 3 = x − (−3) : |x + 3| est la distance entre x et −3.','Un signe plus cache un moins : on fait apparaître le point de départ.'],
 ['x est à 2 au plus de −3 : −3 − 2 ≤ x ≤ −3 + 2.','On part de −3 et on fait 2 pas de chaque côté.'],
 ['S = [−5 ; −1].','Les crochets sont fermés car l’inégalité est large (≤).'],
 ['Centre : {{−5 + (−1)//2}} = −3. Rayon : {{−1 − (−5)//2}} = 2.','On retrouve bien le point de départ −3 et la distance 2 : la réponse est cohérente.']]},
piege:'Multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité : on ne l’oublie jamais, en particulier pour encadrer x − y ou {{1//x}}. Et on ne soustrait jamais deux encadrements membre à membre.',
verif:[
 {q:'|x − 1| < 2 signifie que x est :',ok:'à moins de 2 unités de 1',no:['à moins de 1 unité de 2','plus grand que 2'],ex:'|x − 1| est la distance entre x et 1 : x est dans ]−1 ; 3[.'},
 {q:'L’équation |x + 4| = −2 a :',ok:'aucune solution',no:['deux solutions, −6 et −2','une solution, −2'],ex:'Une distance n’est jamais négative : aucun réel ne convient.'},
 {q:'Si 1 ≤ x ≤ 3 et 2 ≤ y ≤ 5, alors x − y est compris entre :',ok:'−4 et 1',no:['−1 et −2','−1 et 2'],ex:'On encadre −y : −5 ≤ −y ≤ −2. Puis on additionne : 1 − 5 ≤ x − y ≤ 3 − 2.'},
 {q:'Le centre et le rayon de [−1 ; 7] sont :',ok:'centre 3, rayon 4',no:['centre 4, rayon 3','centre 3, rayon 8'],ex:'Centre : {{−1 + 7//2}} = 3. Rayon : {{7 − (−1)//2}} = 4. Donc x ∈ [−1 ; 7] équivaut à |x − 3| ≤ 4.'}]
},

eq2:{
idee:'Résoudre ax² + bx + c = 0, c’est chercher **où la parabole coupe l’axe des abscisses**. Le discriminant Δ dit d’avance combien de fois elle le coupe.',
blocs:[
{t:'Une équation, c’est une question posée à une courbe',w:'parab',p:[
 'La courbe de f(x) = ax² + bx + c est une parabole. Les solutions de f(x) = 0 sont les abscisses des points où elle coupe l’axe horizontal. Il peut y en avoir deux, une seule si elle touche l’axe, ou aucune si elle passe entièrement au-dessus ou en dessous.',
 'Joue avec a, b et c. Observe le signe de Δ au moment où la parabole décolle de l’axe : c’est exactement quand Δ devient négatif.']},
{t:'D’où vient Δ ? On complète le carré',p:[
 'L’idée est de faire apparaître une identité remarquable pour se ramener à « un carré égal à un nombre ». Voici la méthode sur l’exemple x² + 6x + 5 = 0.'],
 ol:['x² + 6x est le début de (x + 3)² = x² + 6x + 9.','Donc x² + 6x + 5 = (x + 3)² − 9 + 5 = (x + 3)² − 4.','(x + 3)² = 4 donne x + 3 = 2 ou x + 3 = −2, soit x = −1 ou x = −5.','En général, ax² + bx + c = a[(x + {{b//2a}})² − {{Δ//4a²}}], avec Δ = b² − 4ac. Un carré n’est jamais négatif : si Δ < 0, il n’y a pas de solution.']},
{t:'Le signe se lit sur la courbe',p:[
 'Si a > 0, la parabole est tournée vers le haut, comme un sourire : elle est positive loin des racines, et négative seulement entre elles. Si a < 0, c’est l’inverse.',
 'D’où la règle : le trinôme a le signe de a, sauf entre les racines. Pour résoudre une inéquation, on calcule les racines, puis on lit le signe.']},
{t:'Somme et produit : le contrôle express',p:[
 'Si x_{1} et x_{2} sont les racines, alors ax² + bx + c = a(x − x_{1})(x − x_{2}). En développant, on trouve x_{1} + x_{2} = −{{b//a}} et x_{1} × x_{2} = {{c//a}}.',
 'C’est un outil de vérification très rapide. Pour x² − 5x + 6 = 0, on cherche deux nombres de somme 5 et de produit 6 : ce sont 2 et 3.']}],
lecture:{t:'Lire les écritures',rows:[
 ['Δ = b² − 4ac','le discriminant','on le calcule en premier'],
 ['Δ > 0','la parabole coupe l’axe en deux points','deux racines x_{1} et x_{2}'],
 ['Δ = 0','elle touche l’axe en son sommet','une racine double, −{{b//2a}}'],
 ['Δ < 0','elle ne touche jamais l’axe','pas de racine réelle, signe de a partout']]},
guide:{enonce:'Résoudre 2x² − x − 1 < 0.',etapes:[
 ['Identifier a = 2, b = −1 et c = −1.','Attention au signe de b : il fait partie du coefficient.'],
 ['Δ = (−1)² − 4 × 2 × (−1) = 1 + 8 = 9.','Δ > 0 : la parabole coupe l’axe en deux points.'],
 ['x_{1} = {{1 − 3//4}} = −{{1//2}} et x_{2} = {{1 + 3//4}} = 1.','√Δ = 3. Contrôle : la somme vaut {{1//2}} = −{{b//a}} et le produit −{{1//2}} = {{c//a}}.'],
 ['a = 2 > 0 : le trinôme est négatif entre les racines. S = ]−{{1//2}} ; 1[.','L’inégalité est stricte : les racines sont exclues, les crochets sont ouverts.']]},
piege:'Ne divise jamais par x sans vérifier que x ≠ 0 : dans x² = 3x, on perdrait la solution 0. On factorise plutôt : x(x − 3) = 0, donc x = 0 ou x = 3.',
verif:[
 {q:'Si Δ < 0 et a > 0, alors ax² + bx + c est :',ok:'toujours positif',no:['toujours négatif','nul en un point'],ex:'La parabole est tournée vers le haut et ne touche pas l’axe : elle reste au-dessus.'},
 {q:'x² − 4x + 4 = 0 a pour solution :',ok:'2 seulement',no:['2 et −2','aucune'],ex:'Δ = 16 − 16 = 0 : la racine double vaut −{{b//2a}} = 2. On reconnaît (x − 2)² = 0.'},
 {q:'Deux nombres ont pour somme 7 et pour produit 10. Ce sont les racines de :',ok:'x² − 7x + 10',no:['x² + 7x + 10','x² − 10x + 7'],ex:'Les racines de x² − Sx + P sont les nombres de somme S et de produit P. Ici, ce sont 2 et 5.'}]
},

poly:{
idee:'Un polynôme se **factorise comme un nombre se décompose** : connaître une racine a, c’est trouver un facteur (x − a).',
blocs:[
{t:'Une racine, c’est un zéro de la courbe',w:'racine',p:[
 'a est racine de P quand P(a) = 0 : la courbe de P passe par le point (a ; 0). Pars à la chasse : déplace x et cherche les valeurs qui annulent P(x) = x³ − 2x² − 5x + 6.',
 'On commence toujours par tester les petits entiers : 0, 1, −1, 2, −2… Pour un polynôme à coefficients entiers dont le premier coefficient vaut 1, une racine entière divise forcément le terme constant, ici 6.']},
{t:'Pourquoi une racine donne un facteur',p:[
 'Pense à 12 : comme 3 divise 12, on écrit 12 = 3 × 4. Pour un polynôme, c’est pareil : si P(a) = 0, alors (x − a) divise P, et P(x) = (x − a) × Q(x).',
 'Le degré se partage comme dans un produit : 3 = 1 + 2. Q est donc de degré 2, et on sait l’étudier avec le discriminant.']},
{t:'Trouver Q avec le tableau de Horner',fig:'horner',p:[
 'La méthode de Horner trouve Q sans poser la division. On écrit les coefficients de P sur une ligne. On descend le premier, puis on répète : multiplier par a, ajouter au coefficient suivant.',
 'Le dernier nombre est le reste, P(a). S’il vaut 0, a est bien racine, et les nombres précédents sont les coefficients de Q.'],
 ol:['Coefficients de P : 1, −2, −5, 6. On teste a = 1.','On descend 1. Puis 1 × 1 = 1, et −2 + 1 = −1.','−1 × 1 = −1, et −5 + (−1) = −6. Puis −6 × 1 = −6, et 6 + (−6) = 0.','Le reste est nul : Q(x) = x² − x − 6, et P(x) = (x − 1)(x − 3)(x + 2).']},
{t:'Les fractions rationnelles : d’abord les valeurs interdites',p:[
 'Une fraction rationnelle est un quotient de deux polynômes, comme {{x² − 9//x² − 3x}}. On ne divise jamais par 0 : on cherche d’abord les valeurs qui annulent le dénominateur. Ici, x(x − 3) = 0 donne x = 0 ou x = 3, qui sont interdites.',
 'Ensuite seulement, on simplifie en factorisant en haut et en bas : {{(x − 3)(x + 3)//x(x − 3)}} = {{x + 3//x}}, pour x ≠ 0 et x ≠ 3.']}],
lecture:{t:'Lire les écritures',rows:[
 ['deg P','le plus grand exposant de x de coefficient non nul','deg(PQ) = deg P + deg Q'],
 ['P(a) = 0','a est une racine de P','la courbe passe par (a ; 0)'],
 ['P(x) = (x − a)Q(x)','P est factorisable par x − a','deg Q = deg P − 1'],
 ['valeur interdite','une valeur qui annule le dénominateur','on l’exclut avant de simplifier']]},
guide:{enonce:'Factoriser P(x) = x³ + x² − 4x − 4.',etapes:[
 ['Tester les petits entiers : P(1) = −6, mais P(−1) = −1 + 1 + 4 − 4 = 0.','−1 est racine : P se factorise par x − (−1) = x + 1.'],
 ['Horner avec a = −1 : 1 ; 1 − 1 = 0 ; −4 + 0 = −4 ; −4 + 4 = 0.','À chaque colonne, on multiplie par −1 et on ajoute. Le reste nul confirme la racine.'],
 ['Q(x) = x² + 0x − 4 = x² − 4.','Les nombres obtenus avant le reste sont les coefficients de Q.'],
 ['x² − 4 = (x − 2)(x + 2), donc P(x) = (x + 1)(x − 2)(x + 2).','Ici, une identité remarquable suffit. Sinon, on calcule le discriminant de Q.']]},
piege:'On simplifie des facteurs, jamais des termes : dans {{x + 3//x}}, on ne peut pas barrer les x. Et on donne les valeurs interdites avant de simplifier.',
verif:[
 {q:'P(2) = 0. On peut alors écrire :',ok:'P(x) = (x − 2)Q(x)',no:['P(x) = (x + 2)Q(x)','P(x) = 2Q(x)'],ex:'x − 2 s’annule en x = 2 : c’est ce facteur qui apparaît.'},
 {q:'P est de degré 4 et P(x) = (x − 1)Q(x). Le degré de Q est :',ok:'3',no:['4','5'],ex:'Les degrés s’additionnent : 1 + 3 = 4.'},
 {q:'Les valeurs interdites de {{x + 1//x² − 4}} sont :',ok:'2 et −2',no:['−1','4'],ex:'On annule le dénominateur : x² = 4 donne x = 2 ou x = −2.'}]
},

fonc:{
idee:'Une fonction est une **machine** : on lui donne un nombre x, elle rend un seul nombre f(x). Sa courbe est l’album photo de tous ses résultats.',
blocs:[
{t:'La machine et sa courbe',w:'machine',p:[
 'À chaque entrée x, la machine associe une seule sortie f(x), l’image de x. Le point M(x ; f(x)) se place sur la courbe. Choisis une fonction et fais varier x.',
 'Certaines machines se bloquent : {{1//x}} ne peut pas diviser par 0, et √x n’accepte pas les nombres négatifs. L’ensemble des x acceptés est l’**ensemble de définition** D_{f}.']},
{t:'Paire ou impaire : la courbe a un miroir',p:[
 'Regarde le point rouge M′, d’abscisse −x. Pour x², M et M′ sont à la même hauteur : f(−x) = f(x). La courbe est symétrique par rapport à l’axe des ordonnées, et f est **paire**.',
 'Pour x³ ou {{1//x}}, M′ est à la hauteur opposée : f(−x) = −f(x). La courbe est symétrique par rapport à l’origine, et f est **impaire**. Pour 2x − 1, aucune symétrie : la fonction n’est ni paire ni impaire, et c’est le cas le plus courant.'],
 ol:['Vérifier d’abord que D_{f} est symétrique : si x est dans D_{f}, −x aussi. √x échoue dès cette étape.','Calculer f(−x) en remplaçant x par (−x), avec des parenthèses.','Comparer le résultat à f(x) et à −f(x).']},
{t:'Croissante, décroissante : le sens de la marche',p:[
 'Parcours la courbe de gauche à droite, comme une route. Si elle monte, la fonction est croissante : quand x augmente, f(x) augmente aussi, et l’ordre est conservé.',
 'Si elle descend, la fonction est décroissante et l’ordre est inversé. La fonction carré descend sur ]−∞ ; 0], puis monte sur [0 ; +∞[ : −3 < −1, mais 9 > 1.']},
{t:'Les fonctions de référence',w:'refs',p:[
 'Six courbes reviennent sans cesse : la droite d’une fonction affine, la parabole de x², l’hyperbole de {{1//x}}, la demi-parabole de √x, le V de |x| et la courbe de x³. Les connaître par cœur, c’est savoir lire la plupart des autres.',
 'Choisis une fonction : sa courbe se trace et son **tableau de variation** se remplit. Une flèche qui monte veut dire croissante, une flèche qui descend, décroissante. Une double barre marque une valeur interdite.']}],
lecture:{t:'Lire les écritures',rows:[
 ['f(x)','l’image de x par f','une seule image pour chaque x'],
 ['D_{f}','les x pour lesquels f(x) existe','pas de division par 0, pas de racine d’un négatif'],
 ['f(−x) = f(x)','f est paire','courbe symétrique par rapport à l’axe des ordonnées'],
 ['f(−x) = −f(x)','f est impaire','courbe symétrique par rapport à l’origine'],
 ['x ↦ ax + b','une fonction affine : sa courbe est une droite','croissante si a > 0, décroissante si a < 0']]},
guide:{enonce:'Étudier la parité de f(x) = {{x//x² + 1}}.',etapes:[
 ['D_{f} = ℝ, car x² + 1 n’est jamais nul.','ℝ est symétrique par rapport à 0 : on peut continuer.'],
 ['f(−x) = {{−x//(−x)² + 1}} = {{−x//x² + 1}}.','On remplace chaque x par (−x), et (−x)² = x².'],
 ['{{−x//x² + 1}} = −f(x).','On reconnaît l’opposé de f(x).'],
 ['f est impaire : sa courbe est symétrique par rapport à l’origine.','On conclut avec la définition, puis avec l’interprétation graphique.']]},
piege:'Avant tout calcul, vérifie que D_{f} est symétrique : f(x) = x² définie sur [−1 ; 2] n’est pas paire. Et une fonction peut n’être ni paire ni impaire.',
verif:[
 {q:'f(x) = x² + 1 est :',ok:'paire',no:['impaire','ni paire ni impaire'],ex:'f(−x) = (−x)² + 1 = x² + 1 = f(x), pour tout réel x.'},
 {q:'L’ensemble de définition de f(x) = {{1//x − 3}} est :',ok:'ℝ privé de 3',no:['ℝ','[3 ; +∞['],ex:'Le dénominateur ne doit pas s’annuler : x ≠ 3.'},
 {q:'f est décroissante sur I, et a < b dans I. Alors :',ok:'f(a) ≥ f(b)',no:['f(a) ≤ f(b)','f(a) = f(b)'],ex:'Une fonction décroissante inverse l’ordre.'},
 {q:'La fonction x ↦ {{1//x}} est :',ok:'décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[',no:['décroissante sur ℝ*','croissante sur ]0 ; +∞['],ex:'Chaque branche descend, mais on ne peut pas réunir les deux intervalles : −1 < 1 et pourtant {{1//−1}} < {{1//1}}.'}]
},

vect:{
idee:'Un vecteur est un **déplacement** : une direction, un sens et une longueur. Le barycentre est le **point d’équilibre** de deux points chargés de poids.',
blocs:[
{t:'Un vecteur, c’est un trajet',fig:'chasles',p:[
 '[[AB]] décrit le déplacement qui mène de A à B. Deux flèches de même direction, de même sens et de même longueur représentent le même vecteur, où qu’elles soient dessinées.',
 'La relation de Chasles dit une évidence : aller de A à B, puis de B à C, revient à aller de A à C. [[AB]] + [[BC]] = [[AC]].']},
{t:'Les coordonnées : combien de pas à droite, combien en haut',p:[
 'Dans un repère, [[AB]](x_{B} − x_{A} ; y_{B} − y_{A}) : c’est l’arrivée moins le départ. De A(1 ; 2) à B(4 ; 6), on fait 3 pas à droite et 4 pas vers le haut : [[AB]](3 ; 4).',
 'En repère orthonormé, la longueur se calcule avec Pythagore : AB = √(3² + 4²) = 5.',
 'Deux vecteurs sont colinéaires quand l’un est un multiple de l’autre. Leurs coordonnées sont alors proportionnelles, ce qui s’écrit xy′ − x′y = 0.']},
{t:'Le barycentre, c’est une balançoire',w:'bary',p:[
 'Pose un poids a en A et un poids b en B, sur une barre. Le point d’appui qui équilibre la barre est le barycentre G : a[[GA]] + b[[GB]] = [[0]]. Plus un poids est lourd, plus G s’en rapproche.',
 'Change les coefficients. Avec un coefficient négatif, G sort du segment. Et si a + b = 0, aucun point ne convient : le barycentre n’existe pas.']},
{t:'Une droite, c’est une équation',w:'eqdroite',p:[
 'Tous les points M(x ; y) d’une droite vérifient une même relation ax + by + c = 0 : c’est une **équation cartésienne** de la droite. Inversement, si a et b ne sont pas nuls tous les deux, les points qui vérifient cette relation forment une droite.',
 'Le vecteur [[u]](−b ; a) est un **vecteur directeur** : il donne la direction de la droite. Si b ≠ 0, on peut isoler y et obtenir la **forme réduite** y = mx + p, où m est la pente et p l’ordonnée à l’origine.'],
 ol:['Pour la droite qui passe par A et qui est dirigée par [[u]] : M(x ; y) est sur la droite si et seulement si [[AM]] et [[u]] sont colinéaires.','On écrit det([[AM]] ; [[u]]) = 0 avec les coordonnées : on obtient directement une équation ax + by + c = 0.','Deux droites sont parallèles si et seulement si leurs vecteurs directeurs sont colinéaires.']},
{t:'Le déterminant mesure une aire',w:'det',p:[
 'det([[u]] ; [[v]]) = xy′ − x′y n’est pas une formule tombée du ciel : sa valeur absolue est l’aire du parallélogramme construit sur [[u]] et [[v]].',
 'Quand les deux vecteurs ont la même direction, le parallélogramme s’aplatit et son aire devient nulle. Voilà pourquoi « det = 0 » veut dire « colinéaires ». Règle [[v]] jusqu’à aplatir la figure.']},
{t:'Une droite coupe le plan en deux',w:'region',p:[
 'La droite x + y = 4 sépare le plan en deux **demi-plans** : d’un côté x + y < 4, de l’autre x + y > 4. Résoudre l’inéquation x + y ≤ 4, c’est trouver le bon côté.',
 'Pour un **système** d’inéquations, on fait de même pour chacune et on garde la zone commune : c’est le **régionnement du plan**. Active les contraintes une à une et déplace le point P.'],
 ol:['Tracer la droite associée à chaque inéquation, en remplaçant ≤ ou ≥ par =.','Choisir un point test qui n’est pas sur la droite, souvent O(0 ; 0), et remplacer x et y par ses coordonnées.','Si l’inéquation est vraie, le point test est du bon côté. Sinon, c’est l’autre côté.','Hachurer le côté qui ne convient pas. La zone restée blanche est l’ensemble des solutions.']}],
lecture:{t:'Lire les écritures',rows:[
 ['[[AB]]','le déplacement de A vers B','coordonnées (x_{B} − x_{A} ; y_{B} − y_{A})'],
 ['[[AB]] + [[BC]] = [[AC]]','la relation de Chasles','les trajets s’enchaînent'],
 ['xy′ − x′y = 0','[[u]] et [[v]] sont colinéaires','coordonnées proportionnelles'],
 ['a[[GA]] + b[[GB]] = [[0]]','G est le barycentre de (A, a) et (B, b)','il existe si a + b ≠ 0'],
 ['ax + by + c = 0','une équation cartésienne de droite','vecteur directeur (−b ; a)'],
 ['y = mx + p','la forme réduite','m : pente, p : ordonnée à l’origine'],
 ['det([[u]] ; [[v]]) = xy′ − x′y','l’aire du parallélogramme, au signe près','nul si et seulement si colinéaires']]},
guide:{enonce:'A(1 ; 2) et B(5 ; −2). Placer G, barycentre de (A, 3) et (B, 1).',etapes:[
 ['a + b = 3 + 1 = 4 ≠ 0 : G existe.','On vérifie toujours l’existence en premier.'],
 ['[[AG]] = {{b//a + b}} [[AB]] = {{1//4}} [[AB]].','G est trois fois plus près de A que de B : A est le plus lourd.'],
 ['[[AB]](4 ; −4), donc [[AG]](1 ; −1).','On prend le quart de chaque coordonnée.'],
 ['G(1 + 1 ; 2 − 1), soit G(2 ; 1).','Contrôle : x_{G} = {{3 × 1 + 1 × 5//4}} = 2 et y_{G} = {{3 × 2 + 1 × (−2)//4}} = 1.']]},
piege:'G est plus près du point qui a le plus grand coefficient, quand les deux coefficients sont positifs. Et on n’oublie pas de vérifier que a + b ≠ 0.',
verif:[
 {q:'[[AB]] + [[BC]] + [[CA]] est égal à :',ok:'[[0]]',no:['[[AC]]','2[[AB]]'],ex:'On part de A et on revient en A : le déplacement total est nul.'},
 {q:'G est le barycentre de (A, 1) et (B, 1). C’est :',ok:'le milieu de [AB]',no:['le point B','un point hors du segment'],ex:'Deux poids égaux : la balançoire s’équilibre au milieu.'},
 {q:'Le barycentre de (A, 2) et (B, −2) :',ok:'n’existe pas',no:['est le milieu de [AB]','est le point A'],ex:'2 + (−2) = 0 : aucun point G ne vérifie la relation.'},
 {q:'Un vecteur directeur de la droite 2x − 3y + 6 = 0 est :',ok:'[[u]](3 ; 2)',no:['[[u]](2 ; −3)','[[u]](−3 ; 6)'],ex:'Pour ax + by + c = 0, on prend (−b ; a), soit (3 ; 2). Le couple (2 ; −3), ce sont a et b eux-mêmes : il n’est pas directeur.'},
 {q:'O(0 ; 0) vérifie x + y ≤ 4. Les solutions de l’inéquation sont donc :',ok:'du côté de O par rapport à la droite x + y = 4',no:['de l’autre côté de O','uniquement sur la droite'],ex:'0 + 0 = 0 ≤ 4 : O est solution, donc tout son demi-plan aussi. On hachure l’autre côté.'}]
},

trig2:{
idee:'Le cosinus et le sinus d’un angle sont les **coordonnées d’un point qui tourne** sur un cercle de rayon 1.',
blocs:[
{t:'Du triangle rectangle au cercle',w:'cercle',p:[
 'Dans un triangle rectangle, cos x = adjacent / hypoténuse et sin x = opposé / hypoténuse. Prends une hypoténuse de longueur 1 : le cosinus devient la longueur du côté adjacent, et le sinus celle du côté opposé.',
 'Place ce triangle dans un cercle de rayon 1 : le point M a pour coordonnées (cos x ; sin x). Fais tourner M pour voir le cosinus et le sinus changer, et même devenir négatifs.']},
{t:'cos² + sin² = 1, c’est Pythagore',p:[
 'Le triangle formé par O, M et le projeté de M sur l’axe horizontal est rectangle. Ses côtés mesurent |cos x| et |sin x|, et son hypoténuse vaut 1.',
 'Par Pythagore, cos²x + sin²x = 1. Si on connaît l’un, on retrouve l’autre. En divisant par cos²x, on obtient aussi 1 + tan²x = {{1//cos²x}}.']},
{t:'Le radian : mesurer un angle avec une ficelle',p:[
 'Enroule une ficelle de longueur 1 sur le cercle de rayon 1 : l’angle obtenu mesure 1 radian. Le tour complet mesure 2π, car c’est la longueur du cercle de rayon 1.',
 'Donc 360° = 2π rad, c’est-à-dire 180° = π rad. Pour convertir, on fait une règle de trois : 60° = {{60//180}}π = {{π//3}} rad.']},
{t:'Les valeurs à connaître, sans les apprendre par cœur',p:[
 'À {{π//4}} (45°), le triangle est isocèle : cos = sin, et 2cos² = 1 donne {{√2//2}}. À {{π//3}} (60°), le triangle formé par O, M et le point (1 ; 0) est équilatéral : M est au-dessus du milieu, donc cos {{π//3}} = {{1//2}}, puis sin {{π//3}} = {{√3//2}} par Pythagore.']},
{t:'L’angle inscrit vaut la moitié de l’angle au centre',w:'inscrit',p:[
 'Un **angle inscrit** a son sommet M sur le cercle, et ses côtés passent par deux points A et B du cercle. L’**angle au centre** AOB intercepte le même arc AB.',
 'Déplace M : l’angle inscrit ne bouge pas, il vaut toujours la moitié de l’angle au centre. Conséquence : deux angles inscrits qui interceptent le même arc sont égaux. Si [AB] est un diamètre, l’angle au centre vaut 180°, donc l’angle inscrit vaut 90° : on retrouve le triangle rectangle inscrit dans un demi-cercle.']},
{t:'Les relations métriques du triangle rectangle',w:'metrique',p:[
 'Dans le triangle ABC rectangle en A, trace la hauteur [AH]. Elle découpe le grand triangle en deux petits triangles rectangles **semblables** au grand : ils ont les mêmes angles.',
 'Des triangles semblables ont des côtés proportionnels. Dans HBA et ABC, {{BH//BA}} = {{BA//BC}}, d’où AB² = BH × BC. De même, AC² = CH × BC et AH² = HB × HC. Enfin, l’aire du triangle calculée de deux façons donne AB × AC = BC × AH.']}],
lecture:{t:'Lire les écritures',rows:[
 ['cos x','l’abscisse du point M sur le cercle de rayon 1','entre −1 et 1'],
 ['sin x','l’ordonnée du point M','entre −1 et 1'],
 ['π rad','un demi-tour','180°'],
 ['cos²x + sin²x = 1','Pythagore dans le cercle','vrai pour tout x'],
 ['AB² = BH × BC','une relation métrique, ABC rectangle en A','H : pied de la hauteur issue de A'],
 ['AH² = HB × HC','la hauteur et les deux morceaux de l’hypoténuse','même triangle']]},
guide:{enonce:'x est aigu et cos x = {{12//13}}. Calculer sin x et tan x.',etapes:[
 ['sin²x = 1 − cos²x = 1 − {{144//169}} = {{25//169}}.','On part de cos²x + sin²x = 1.'],
 ['x est aigu, donc sin x > 0 : sin x = {{5//13}}.','Deux nombres ont pour carré {{25//169}} : on garde le positif.'],
 ['tan x = {{sin x//cos x}} = {{5//13}} × {{13//12}} = {{5//12}}.','Diviser par une fraction, c’est multiplier par son inverse.'],
 ['Contrôle : 5² + 12² = 25 + 144 = 169 = 13².','Le triangle (5 ; 12 ; 13) est bien rectangle : les valeurs sont cohérentes.']]},
piege:'Vérifie le mode de la calculatrice, degré ou radian : en mode radian, cos 60 ne donne pas 0,5.',
verif:[
 {q:'Le point M du cercle associé à {{π//2}} a pour coordonnées :',ok:'(0 ; 1)',no:['(1 ; 0)','(0 ; −1)'],ex:'Un quart de tour vers le haut : cos {{π//2}} = 0 et sin {{π//2}} = 1.'},
 {q:'135° en radians vaut :',ok:'{{3π//4}}',no:['{{3π//2}}','{{2π//3}}'],ex:'{{135//180}}π = {{3//4}}π.'},
 {q:'Si cos x = 0,6 et si x est aigu, sin x vaut :',ok:'0,8',no:['0,4','0,64'],ex:'sin²x = 1 − 0,36 = 0,64, et sin x > 0 : sin x = 0,8.'},
 {q:'Un angle au centre mesure 110°. Un angle inscrit qui intercepte le même arc mesure :',ok:'55°',no:['110°','220°'],ex:'L’angle inscrit vaut la moitié de l’angle au centre : 110 ÷ 2 = 55°.'},
 {q:'ABC est rectangle en A et H est le pied de la hauteur. BH = 4 et HC = 9. AH vaut :',ok:'6',no:['36','6,5'],ex:'AH² = HB × HC = 4 × 9 = 36, donc AH = 6.'}]
},

ps:{
idee:'Le produit scalaire mesure **à quel point deux vecteurs vont dans le même sens** : c’est la longueur de l’un multipliée par l’ombre de l’autre sur lui.',
blocs:[
{t:'L’ombre d’un vecteur',w:'pscal',p:[
 'Éclaire [[v]] avec une lampe placée au-dessus de la droite qui porte [[u]] : son ombre sur cette droite est son projeté orthogonal. Le produit scalaire vaut ‖[[u]]‖ × la longueur de l’ombre, comptée positivement si l’ombre va dans le sens de [[u]], négativement sinon.',
 'Comme l’ombre mesure ‖[[v]]‖ × cos θ, on retrouve [[u]]·[[v]] = ‖[[u]]‖ × ‖[[v]]‖ × cos θ. Fais tourner [[v]] et observe le signe.']},
{t:'Trois formules pour trois situations',p:[
 'On choisit la formule selon ce que l’on connaît. Avec les longueurs et l’angle : ‖[[u]]‖ × ‖[[v]]‖ × cos θ. Avec un projeté orthogonal visible sur la figure : [[AB]]·[[AC]] = [[AB]]·[[AH]]. Avec des coordonnées en repère orthonormé : xx′ + yy′.'],
 ol:['[[u]](3 ; 4) et [[v]](−4 ; 3) : 3 × (−4) + 4 × 3 = 0.','Le produit est nul : l’ombre de [[v]] sur [[u]] est réduite à un point.','Les deux vecteurs sont donc orthogonaux.']},
{t:'Al-Kashi : Pythagore pour tous les triangles',p:[
 'En écrivant [[BC]] = [[AC]] − [[AB]] et en développant le carré scalaire, on obtient BC² = AB² + AC² − 2 AB × AC × cos A.',
 'Si l’angle A est droit, cos A = 0 et on retrouve Pythagore. Le terme en cos A est la correction quand le triangle n’est pas rectangle.']}],
lecture:{t:'Lire les écritures',rows:[
 ['[[u]]·[[v]]','un nombre, pas un vecteur','positif, nul ou négatif'],
 ['[[u]]·[[v]] = 0','les vecteurs sont orthogonaux','l’ombre est réduite à un point'],
 ['[[u]]·[[u]] = ‖[[u]]‖²','le carré scalaire','toujours positif ou nul'],
 ['xx′ + yy′','le produit scalaire avec les coordonnées','seulement en repère orthonormé']]},
guide:{enonce:'Dans le triangle ABC, AB = 5, AC = 8 et l’angle A mesure 60°. Calculer BC.',etapes:[
 ['On connaît deux côtés et l’angle entre eux : on utilise Al-Kashi.','C’est le cas où Pythagore ne suffit pas.'],
 ['BC² = 5² + 8² − 2 × 5 × 8 × cos 60°.','On remplace avec les données.'],
 ['BC² = 25 + 64 − 80 × {{1//2}} = 49.','cos 60° = {{1//2}}.'],
 ['BC = 7.','Une longueur est positive : on garde la racine positive.']]},
piege:'Le produit scalaire est un nombre, pas un vecteur : on n’écrit jamais de flèche sur le résultat.',
verif:[
 {q:'Si l’angle entre [[u]] et [[v]] est obtus, [[u]]·[[v]] est :',ok:'négatif',no:['positif','nul'],ex:'Le cosinus d’un angle obtus est négatif : l’ombre part dans le sens opposé.'},
 {q:'[[u]](2 ; −1) et [[v]](1 ; 2) sont :',ok:'orthogonaux',no:['colinéaires','de même sens'],ex:'2 × 1 + (−1) × 2 = 0.'},
 {q:'‖[[u]]‖ = 3, ‖[[v]]‖ = 4 et l’angle vaut 0°. Alors [[u]]·[[v]] vaut :',ok:'12',no:['7','0'],ex:'cos 0 = 1 : le produit vaut 3 × 4 = 12, sa plus grande valeur possible.'}]
},

trans:{
idee:'Une transformation **déplace chaque point du plan** selon une règle. Certaines gardent les longueurs, d’autres agrandissent ou retournent la figure.',
blocs:[
{t:'Quatre façons de bouger une figure',w:'trans',p:[
 'La translation fait glisser la figure sans la tourner. La rotation la fait tourner autour d’un centre. La symétrie axiale la retourne, comme un miroir. L’homothétie l’agrandit ou la réduit depuis un centre, comme un projecteur.',
 'Choisis une transformation et regarde ce que devient la lettre F. Elle n’a aucune symétrie : on voit tout de suite si elle a été retournée.']},
{t:'Ce qui est conservé',p:[
 'Translation, rotation et symétrie conservent les distances : ce sont des isométries. La figure image est superposable à la figure de départ.',
 'L’homothétie de rapport k multiplie les longueurs par |k| et les aires par k². Pourquoi k² ? Une aire, c’est une longueur fois une longueur, et chacune est multipliée par |k|.'],
 ol:['Rapport 2 : un carré de côté 1 devient un carré de côté 2.','Son aire passe de 1 à 4 = 2².','Rapport −1 : c’est la symétrie de centre Ω, c’est-à-dire une rotation d’un demi-tour.']},
{t:'Un rapport négatif : de l’autre côté du centre',p:[
 'Si k > 0, M′ est du même côté que M par rapport au centre Ω. Si k < 0, il est de l’autre côté : la figure est renversée, la tête en bas. Mets k = −1 puis k = −2 dans l’expérience pour le voir.']},
{t:'Le théorème de Thalès, c’est une homothétie',w:'thales',p:[
 'Dans un triangle ABC, place M sur (AB) et N sur (AC), avec (MN) parallèle à (BC). Le petit triangle AMN est une réduction du grand : c’est son image par l’homothétie de centre A et de rapport k.',
 'Une homothétie multiplie toutes les longueurs par |k|. D’où le **théorème de Thalès** : {{AM//AB}} = {{AN//AC}} = {{MN//BC}}. Avec k négatif, on obtient la configuration « papillon ».'],
 ol:['**Thalès** : si (MN) ∥ (BC), les trois rapports sont égaux. Il sert à calculer une longueur.','**Réciproque** : si {{AM//AB}} = {{AN//AC}} et si les points A, M, B et A, N, C sont dans le même ordre, alors (MN) ∥ (BC). Elle sert à prouver un parallélisme.','**Contraposée** : si les deux rapports sont différents, les droites ne sont pas parallèles.']}],
lecture:{t:'Lire les écritures',rows:[
 ['[[MM′]] = [[u]]','translation de vecteur [[u]]','tous les points bougent de la même façon'],
 ['[[ΩM′]] = k[[ΩM]]','homothétie de centre Ω et de rapport k','longueurs × |k|, aires × k²'],
 ['ΩM′ = ΩM','rotation de centre Ω','avec l’angle ([[ΩM]], [[ΩM′]]) égal à θ'],
 ['(d) médiatrice de [MM′]','symétrie d’axe (d)','elle retourne la figure'],
 ['{{AM//AB}} = {{AN//AC}} = {{MN//BC}}','le théorème de Thalès','si (MN) ∥ (BC)']]},
guide:{enonce:'Un triangle d’aire 6 cm² subit une homothétie de rapport −{{1//2}}. Quelle est l’aire de l’image ? Où est-elle placée ?',etapes:[
 ['Les aires sont multipliées par k² = (−{{1//2}})² = {{1//4}}.','Le carré efface le signe moins.'],
 ['L’aire de l’image vaut 6 × {{1//4}} = 1,5 cm².','La figure est réduite de moitié dans chaque direction.'],
 ['k < 0 : l’image est de l’autre côté du centre Ω.','Chaque point M′ est sur la droite (ΩM), du côté opposé à M.'],
 ['Les longueurs sont divisées par 2 et les angles sont conservés.','Une homothétie conserve la forme : l’image a la même forme que le triangle.']]},
piege:'Un rapport négatif place M et M′ de part et d’autre du centre. Et les aires sont multipliées par k², pas par k.',
verif:[
 {q:'Quelle transformation retourne la lettre F, comme dans un miroir ?',ok:'la symétrie axiale',no:['la rotation','la translation'],ex:'Une rotation tourne la figure sans la retourner. Seule la symétrie axiale l’inverse.'},
 {q:'Une homothétie de rapport 3 multiplie les aires par :',ok:'9',no:['3','6'],ex:'Les aires sont multipliées par k² = 9.'},
 {q:'Une translation conserve :',ok:'les longueurs et l’orientation',no:['seulement les angles','rien du tout'],ex:'La figure glisse sans tourner : elle est superposable à la figure de départ.'},
 {q:'(MN) ∥ (BC), AM = 3, AB = 5 et BC = 10. MN vaut :',ok:'6',no:['{{50//3}}','8'],ex:'{{MN//BC}} = {{AM//AB}} = {{3//5}}, donc MN = {{3//5}} × 10 = 6.'}]
},

esp:{
idee:'Dans l’espace, on raisonne **plan par plan** : chaque face d’un solide est un plan où la géométrie plane s’applique.',
blocs:[
{t:'Deux droites qui ne se coupent pas',fig:'cube',p:[
 'Dans le plan, deux droites qui ne se coupent pas sont parallèles. Dans l’espace, il existe une troisième possibilité : elles peuvent ne pas être dans un même plan. On dit qu’elles sont non coplanaires.',
 'Regarde le cube : (AB) et (HG) sont parallèles, et toutes deux dans le plan ABGH. (AB) et (BF) sont sécantes en B. Mais (AB) et (CG) ne se coupent pas et ne sont pas parallèles.']},
{t:'Le théorème du toit',fig:'toit',p:[
 'Imagine un toit à deux pans. Sur chaque pan, on trace une droite, et ces deux droites sont parallèles. Le faîte du toit, c’est-à-dire l’intersection des deux pans, est alors parallèle à ces deux droites.',
 'C’est le théorème du toit : si deux plans sécants contiennent deux droites parallèles, leur droite d’intersection est parallèle à ces droites.']},
{t:'Orthogonal à un plan : il faut deux témoins',p:[
 'Une droite est orthogonale à un plan si elle est orthogonale à **deux droites sécantes** de ce plan. Une seule ne suffit pas : un crayon peut être orthogonal à une règle posée sur la table tout en étant penché.',
 'Elle est alors orthogonale à toutes les droites du plan. C’est pour cela que l’arête (AE) d’un cube est orthogonale à la diagonale (AC) de la face du bas.']},
{t:'Pourquoi un tiers pour la pyramide ?',w:'vol',p:[
 'Le volume d’un prisme vaut aire de base × hauteur. Une pyramide de même base et de même hauteur en occupe exactement le tiers : il faut trois pyramides pleines de sable pour remplir le pavé.',
 'Un cube se découpe d’ailleurs en trois pyramides identiques. Change la base et la hauteur pour comparer les volumes.']}],
lecture:{t:'Lire les écritures',rows:[
 ['(d) ∥ (d′)','droites parallèles','coplanaires et sans point commun, ou confondues'],
 ['non coplanaires','aucun plan ne contient les deux droites','elles ne se coupent pas et ne sont pas parallèles'],
 ['(d) ⊥ P','la droite est orthogonale au plan','orthogonale à deux droites sécantes de P'],
 ['V = {{1//3}} × B × h','volume d’une pyramide ou d’un cône','B : aire de la base, h : hauteur']]},
guide:{enonce:'Un cône a un rayon de base de 3 cm et une hauteur de 4 cm. Calculer son volume.',etapes:[
 ['Aire de la base : B = π × 3² = 9π cm².','La base est un disque de rayon 3.'],
 ['V = {{1//3}} × B × h = {{1//3}} × 9π × 4.','Un cône se calcule comme une pyramide : le tiers du cylindre.'],
 ['V = 12π cm³ ≈ 37,7 cm³.','On donne la valeur exacte, puis une valeur approchée.'],
 ['Contrôle : le cylindre de même base et de même hauteur vaut 36π cm³, trois fois plus.','Le résultat est cohérent.']]},
piege:'Dans l’espace, deux droites qui ne se coupent pas ne sont pas forcément parallèles : elles peuvent être non coplanaires.',
verif:[
 {q:'Deux droites de l’espace sans point commun sont :',ok:'parallèles ou non coplanaires',no:['toujours parallèles','toujours sécantes'],ex:'Dans l’espace, il y a une troisième possibilité : les deux droites peuvent ne pas être dans un même plan.'},
 {q:'Pour qu’une droite soit orthogonale à un plan, il suffit qu’elle soit orthogonale à :',ok:'deux droites sécantes du plan',no:['une droite du plan','deux droites parallèles du plan'],ex:'Il faut deux directions différentes du plan.'},
 {q:'Une pyramide et un prisme ont même base et même hauteur. Le volume de la pyramide est :',ok:'le tiers de celui du prisme',no:['la moitié de celui du prisme','égal à celui du prisme'],ex:'V = {{1//3}} × B × h pour la pyramide, contre B × h pour le prisme.'}]
},

stat:{
idee:'La moyenne dit **où se trouve le centre** d’une série. L’écart-type dit **à quel point les valeurs s’en écartent**.',
blocs:[
{t:'Même moyenne, classes très différentes',w:'stat',p:[
 'Deux classes ont 11 de moyenne. Dans la première, tout le monde a entre 10 et 12. Dans la seconde, certains ont 3 et d’autres 19. La moyenne est la même, mais les classes ne se ressemblent pas du tout.',
 'Fais varier l’étalement des notes : la moyenne ne bouge pas, mais l’écart-type grandit. C’est lui qui mesure la dispersion.']},
{t:'La variance : la moyenne des écarts au carré',p:[
 'On voudrait faire la moyenne des écarts à la moyenne. Problème : les écarts positifs et négatifs s’annulent, et leur somme vaut toujours 0. On les élève donc au carré avant d’en faire la moyenne : c’est la variance V.',
 'La variance est en « points au carré ». Pour revenir à l’unité des notes, on prend sa racine : c’est l’écart-type σ = √V.'],
 ol:['Notes 8, 10, 12, 14 : la moyenne vaut 11.','Écarts à 11 : −3, −1, 1, 3. Leur somme est nulle.','Carrés : 9, 1, 1, 9. Leur moyenne est V = {{20//4}} = 5.','σ = √5 ≈ 2,24 : en général, une note s’écarte d’environ 2 points de la moyenne.']},
{t:'La médiane ne se laisse pas impressionner',p:[
 'La médiane coupe la série rangée en deux moitiés de même effectif. Si le meilleur élève passe de 15 à 20, la moyenne augmente, mais la médiane ne bouge pas : elle ne dépend que du milieu de la série.',
 'Pour un effectif pair, on prend en général le milieu des deux valeurs centrales. Et on range toujours la série avant de chercher la médiane.']}],
lecture:{t:'Lire les écritures',rows:[
 ['x̄','la moyenne','somme des n_{i}x_{i} divisée par N'],
 ['Me','la médiane','autant de valeurs en dessous qu’au-dessus'],
 ['V','la variance','moyenne des carrés des écarts à x̄'],
 ['σ = √V','l’écart-type','dans la même unité que les valeurs']]},
guide:{enonce:'Notes : 9, 11, 11, 13, 16. Calculer la moyenne, la médiane et l’écart-type.',etapes:[
 ['Moyenne : (9 + 11 + 11 + 13 + 16) / 5 = 60 / 5 = 12.','On additionne tout, puis on divise par l’effectif.'],
 ['Médiane : la série est rangée, et la 3ᵉ valeur sur 5 est 11.','Deux notes en dessous, deux au-dessus.'],
 ['Écarts à 12 : −3, −1, −1, 1, 4. Carrés : 9, 1, 1, 1, 16.','Contrôle : la somme des écarts vaut bien 0.'],
 ['V = {{28//5}} = 5,6, et σ = √5,6 ≈ 2,37.','Le 16 tire la moyenne vers le haut, mais pas la médiane.']]},
piege:'Range toujours la série dans l’ordre avant de chercher la médiane.',
verif:[
 {q:'Si toutes les notes d’une classe valent 12, l’écart-type vaut :',ok:'0',no:['12','1'],ex:'Aucune note ne s’écarte de la moyenne : il n’y a aucune dispersion.'},
 {q:'On ajoute 2 points à chaque note. L’écart-type :',ok:'ne change pas',no:['augmente de 2','double'],ex:'Toute la série glisse de 2 points : la moyenne augmente de 2, mais les écarts à la moyenne restent les mêmes.'},
 {q:'La médiane de 3, 7, 8, 12, 20 est :',ok:'8',no:['10','12'],ex:'La série est rangée : la 3ᵉ valeur sur 5 est 8. La moyenne, elle, vaut 10.'}]
},
eq1:{
idee:'Résoudre une équation, c’est chercher où deux courbes se croisent. **Élever au carré** ou **changer d’inconnue** simplifie le calcul, à condition de vérifier qu’on n’a rien ajouté ni perdu.',
blocs:[
{t:'Élever au carré peut inventer des solutions',w:'irra',p:[
 'Pour se débarrasser d’une racine, on élève les deux membres au carré. Mais deux nombres opposés ont le même carré : 2² = (−2)² = 4. Élever au carré, c’est donc mélanger l’équation A = B avec l’équation A = −B.',
 'Compare les deux dessins. L’équation √(x + 6) = x a une seule solution. Après élévation au carré, x + 6 = x² en a deux : la solution −2 est un **intrus**, ajouté par le calcul.'],
 ol:['√A = B équivaut à B ≥ 0 et A = B² : la condition B ≥ 0 chasse les intrus.','√A ≤ B équivaut à A ≥ 0, B ≥ 0 et A ≤ B².','√A ≥ B : si B < 0, il suffit que A ≥ 0. Si B ≥ 0, on élève au carré : A ≥ B².']},
{t:'Changer d’inconnue : l’équation bicarrée',fig:'bicar',p:[
 'x⁴ − 5x² + 4 = 0 fait peur, car elle est de degré 4. Mais x⁴ = (x²)² : en posant X = x², elle devient X² − 5X + 4 = 0, une équation du second degré.',
 'On trouve X = 1 ou X = 4. On revient ensuite à x : x² = 1 donne x = −1 ou 1, et x² = 4 donne x = −2 ou 2. Une valeur de X négative serait rejetée, car un carré n’est jamais négatif.']},
{t:'Deux nombres dont on connaît la somme et le produit',p:[
 'Si x et y ont pour somme S et pour produit P, alors (X − x)(X − y) = X² − (x + y)X + xy = X² − SX + P. Ce trinôme s’annule en x et en y : ce sont ses deux racines.',
 'Exemple : deux nombres de somme 7 et de produit 12 sont les racines de X² − 7X + 12 = 0, c’est-à-dire 3 et 4. Si le discriminant est négatif, aucun couple de réels ne convient.']},
{t:'Le pivot de Gauss : un escalier de zéros',fig:'pivot',p:[
 'Un système de trois équations à trois inconnues se résout en faisant apparaître des zéros. On garde la première ligne, et on s’en sert pour éliminer x des deux autres. On élimine ensuite y de la troisième.',
 'Le système devient **triangulaire** : la dernière ligne ne contient plus que z. On la résout, puis on remonte l’escalier en remplaçant à chaque marche.']}],
lecture:{t:'Lire les écritures',rows:[
 ['√A = B','B ≥ 0 et A = B²','la condition B ≥ 0 est indispensable'],
 ['X = x²','on change d’inconnue','on garde seulement les X ≥ 0'],
 ['X² − SX + P = 0','ses racines ont pour somme S et pour produit P','pour retrouver deux nombres'],
 ['L_{2} ← L_{2} − 2L_{1}','on remplace la ligne 2 par la ligne 2 moins deux fois la ligne 1','le système garde les mêmes solutions']]},
guide:{enonce:'Résoudre √(x + 2) = x − 4.',etapes:[
 ['Condition : x − 4 ≥ 0, donc x ≥ 4.','Une racine carrée est positive : le membre de droite doit l’être aussi.'],
 ['On élève au carré : x + 2 = (x − 4)² = x² − 8x + 16.','Avec la condition, les deux équations sont équivalentes.'],
 ['x² − 9x + 14 = 0 : Δ = 81 − 56 = 25, donc x = 2 ou x = 7.','C’est une équation du second degré classique.'],
 ['2 est rejeté, car 2 < 4. 7 convient : √9 = 3 = 7 − 4.','On applique la condition, puis on vérifie. S = {7}.']]},
piege:'Après avoir élevé au carré, garde toujours la condition B ≥ 0, ou vérifie chaque solution dans l’équation de départ. Pour une équation bicarrée, n’oublie pas de revenir à x : X = 4 donne deux solutions, −2 et 2.',
verif:[
 {q:'Combien de solutions a l’équation √(x + 2) = x ?',ok:'une seule : x = 2',no:['deux : −1 et 2','aucune'],ex:'x + 2 = x² donne −1 et 2, mais il faut x ≥ 0. Seul 2 convient, car √4 = 2.'},
 {q:'x⁴ − 3x² − 4 = 0. En posant X = x², on trouve X = 4 ou X = −1. Les solutions en x sont :',ok:'−2 et 2',no:['−2 ; −1 ; 1 ; 2','4 et −1'],ex:'X = −1 est rejeté, car un carré n’est jamais négatif. x² = 4 donne x = −2 ou x = 2.'},
 {q:'Deux nombres ont pour somme 5 et pour produit 6. Ce sont :',ok:'2 et 3',no:['1 et 6','−2 et −3'],ex:'Ce sont les racines de X² − 5X + 6 = 0, soit 2 et 3.'},
 {q:'La dernière ligne d’un système triangulaire est 2z = 4. On commence par :',ok:'trouver z = 2, puis remonter',no:['refaire le pivot','calculer x en premier'],ex:'La dernière ligne ne contient que z : on la résout, puis on remplace dans les lignes du dessus.'}]
},

fg1:{
idee:'Les fonctions se branchent comme une **chaîne de machines**, et une courbe se déplace en bloc quand on modifie la formule. Les symétries d’une courbe se vérifient par le calcul.',
blocs:[
{t:'La composée : deux machines à la suite',w:'compo',p:[
 '(g∘f)(x) = g(f(x)) : on applique d’abord f, puis g au résultat. On lit de droite à gauche, comme l’ordre des machines sur la chaîne.',
 'Compare les deux chaînes : en général, elles ne donnent pas le même résultat. Une chaîne se bloque si une machine reçoit un nombre qu’elle refuse : (g∘f)(x) existe seulement si x est dans D_{f} **et** f(x) est dans D_{g}.']},
{t:'Déplacer une courbe sans la déformer',w:'transl',p:[
 'Remplacer x par x − a décale la courbe de a vers la droite. Pourquoi vers la droite ? Pour que f(x − 2) prenne la valeur f(0), il faut x = 2 : tout arrive 2 unités plus tard.',
 'Ajouter b à f(x) monte chaque point de b. La courbe de x ↦ f(x − a) + b est donc l’image de celle de f par la **translation de vecteur** (a ; b).']},
{t:'Axe et centre de symétrie',fig:'symfg',p:[
 'La droite x = a est un axe de symétrie si deux points placés à égale distance de a, en a − h et en a + h, sont à la même hauteur. Avec x = a − h, on a 2a − x = a + h : la condition s’écrit f(2a − x) = f(x).',
 'Le point I(a ; b) est un centre de symétrie si les hauteurs de deux points symétriques ont pour moyenne b : {{f(2a − x) + f(x)//2}} = b, c’est-à-dire f(2a − x) + f(x) = 2b.']},
{t:'Bijection : chaque sortie a une seule entrée',p:[
 'f est une bijection de I sur J si chaque nombre y de J est atteint une seule fois : l’équation f(x) = y a exactement une solution dans I.',
 'Sur le dessin, chaque droite horizontale d’ordonnée y dans J coupe la courbe en un seul point. La fonction carré n’est pas une bijection de ℝ sur [0 ; +∞[ : 4 est atteint en −2 et en 2. Sur [0 ; +∞[, elle le devient.']}],
lecture:{t:'Lire les écritures',rows:[
 ['g∘f','« g rond f » : f d’abord, puis g','l’ordre compte'],
 ['f(x − a) + b','courbe de f translatée de (a ; b)','x − a : vers la droite si a > 0'],
 ['f(2a − x) = f(x)','la droite x = a est un axe de symétrie','2a − x est le symétrique de x par rapport à a'],
 ['f(2a − x) + f(x) = 2b','I(a ; b) est un centre de symétrie','b est la moyenne des deux hauteurs']]},
guide:{enonce:'Montrer que I(1 ; 2) est centre de symétrie de la courbe de f(x) = {{2x − 1//x − 1}}.',etapes:[
 ['D_{f} = ℝ privé de 1. Si x ≠ 1, alors 2 − x ≠ 1.','2a − x doit rester dans D_{f}, avec a = 1.'],
 ['f(2 − x) = {{2(2 − x) − 1//(2 − x) − 1}} = {{3 − 2x//1 − x}} = {{2x − 3//x − 1}}.','On remplace x par 2 − x, puis on change les signes en haut et en bas.'],
 ['f(2 − x) + f(x) = {{2x − 3 + 2x − 1//x − 1}} = {{4(x − 1)//x − 1}} = 4.','Même dénominateur : on additionne les numérateurs.'],
 ['4 = 2 × 2 : I(1 ; 2) est centre de symétrie.','C’est la condition f(2a − x) + f(x) = 2b, avec b = 2.']]},
piege:'(g∘f)(x) et (f∘g)(x) sont en général différents. Et f(x − 3) décale la courbe de 3 vers la droite, pas vers la gauche.',
verif:[
 {q:'f(x) = 2x et g(x) = x + 3. (f∘g)(x) est égal à :',ok:'2x + 6',no:['2x + 3','2x² + 3'],ex:'On applique g d’abord : x + 3. Puis f : 2(x + 3) = 2x + 6.'},
 {q:'La courbe de x ↦ (x + 1)² − 4 est celle de x ↦ x² translatée de :',ok:'(−1 ; −4)',no:['(1 ; −4)','(−4 ; −1)'],ex:'(x + 1)² = (x − (−1))², donc a = −1 et b = −4.'},
 {q:'f(4 − x) = f(x) pour tout x de D_{f}. La courbe admet :',ok:'l’axe de symétrie x = 2',no:['l’axe de symétrie x = 4','le centre de symétrie (2 ; 0)'],ex:'2a − x = 4 − x donne a = 2.'},
 {q:'La fonction carré est une bijection de :',ok:'[0 ; +∞[ sur [0 ; +∞[',no:['ℝ sur ℝ','ℝ sur [0 ; +∞['],ex:'Sur ℝ, 4 a deux antécédents, −2 et 2. Sur [0 ; +∞[, chaque y ≥ 0 a un seul antécédent : √y.'}]
},

bar1:{
idee:'Le barycentre est le **point d’équilibre** de plusieurs points lestés de poids. Plus un poids est grand, plus il attire ce point.',
blocs:[
{t:'Un point d’équilibre',w:'bary3',p:[
 'Pose des masses a, b et c aux sommets d’un triangle en carton. Le point où il tient en équilibre sur la pointe d’un crayon est le barycentre G : a[[GA]] + b[[GB]] + c[[GC]] = [[0]].',
 'Fais varier les poids. Avec trois poids égaux, G est le centre de gravité du triangle. Si un poids grossit, G se rapproche du sommet correspondant. Si la somme des poids est nulle, l’équilibre est impossible : il n’y a pas de barycentre.']},
{t:'Regrouper les points deux par deux',p:[
 'On peut remplacer B et C par leur barycentre partiel I, à condition de lui donner la somme des poids b + c, qui doit être non nulle. C’est comme poser les deux masses au même endroit : l’équilibre ne change pas.',
 'G est alors le barycentre de (A, a) et (I, b + c) : il est sur la droite (AI). C’est la propriété d’**associativité**, et c’est le moyen le plus simple de construire G.'],
 ol:['Choisir deux points dont la somme des coefficients n’est pas nulle.','Construire leur barycentre partiel I, affecté de la somme de leurs coefficients.','Placer G sur la droite qui joint I au troisième point.']},
{t:'Réduire une somme de vecteurs',p:[
 'Pour tout point M, a[[MA]] + b[[MB]] + c[[MC]] = (a + b + c)[[MG]]. On le prouve avec la relation de Chasles : on écrit [[MA]] = [[MG]] + [[GA]], et de même pour B et C. Les termes en [[GA]], [[GB]] et [[GC]] disparaissent, car leur somme pondérée est nulle.',
 'Une somme de trois vecteurs devient un seul vecteur. C’est la clé des lignes de niveau.']},
{t:'Lignes de niveau',fig:'niveau',p:[
 'On cherche l’ensemble des points M qui vérifient une condition. Si MA = MB, M est à égale distance de A et de B : c’est la **médiatrice** de [AB].',
 'Si ‖[[MA]] + [[MB]]‖ = 4, on réduit : [[MA]] + [[MB]] = 2[[MI]], où I est le milieu de [AB]. La condition devient 2MI = 4, soit MI = 2 : c’est le **cercle** de centre I et de rayon 2.']}],
lecture:{t:'Lire les écritures',rows:[
 ['a[[GA]] + b[[GB]] + c[[GC]] = [[0]]','G est le barycentre de (A, a), (B, b), (C, c)','existe si a + b + c ≠ 0'],
 ['(A, 1), (B, 1), (C, 1)','isobarycentre','le centre de gravité du triangle'],
 ['a[[MA]] + b[[MB]] + c[[MC]]','se réduit à (a + b + c)[[MG]]','vrai pour tout point M'],
 ['MG = r','cercle de centre G et de rayon r','une ligne de niveau']]},
guide:{enonce:'ABC est un triangle. Construire G, barycentre de (A, 2), (B, 1), (C, 1).',etapes:[
 ['2 + 1 + 1 = 4 ≠ 0 : G existe.','On vérifie toujours la somme des coefficients.'],
 ['B et C ont le même poids : leur barycentre partiel est I, le milieu de [BC], affecté du poids 2.','b + c = 2 n’est pas nul : on peut regrouper.'],
 ['G est le barycentre de (A, 2) et (I, 2) : c’est le milieu de [AI].','Deux poids égaux s’équilibrent au milieu.'],
 ['On trace la médiane issue de A, et on place G en son milieu.','La construction se fait à la règle seule.']]},
piege:'Avant d’écrire « G barycentre », vérifie que la somme des coefficients n’est pas nulle. Quand tu regroupes deux points, donne au point partiel la **somme** de leurs coefficients.',
verif:[
 {q:'G est le barycentre de (A, 3) et (B, 1). G est :',ok:'plus près de A',no:['plus près de B','le milieu de [AB]'],ex:'Le plus gros poids attire G : AG = {{1//4}}AB.'},
 {q:'Le barycentre de (A, 1), (B, 1), (C, −2) :',ok:'n’existe pas',no:['est le milieu de [AB]','est le point C'],ex:'1 + 1 − 2 = 0 : la somme des coefficients est nulle.'},
 {q:'I est le milieu de [AB]. 3[[MA]] + 3[[MB]] est égal à :',ok:'6[[MI]]',no:['3[[MI]]','[[0]]'],ex:'I est le barycentre de (A, 3) et (B, 3), et 3 + 3 = 6.'},
 {q:'L’ensemble des points M tels que MA = MB est :',ok:'la médiatrice de [AB]',no:['le cercle de diamètre [AB]','la droite (AB)'],ex:'M est à égale distance de A et de B.'}]
},

ang1:{
idee:'Tout se lit sur le **cercle trigonométrique** : un angle devient un point, et les formules deviennent des symétries.',
blocs:[
{t:'Un angle a une infinité de mesures',p:[
 'Faire un tour complet ramène au même point : x et x + 2π désignent le même point du cercle. Un angle orienté a donc une infinité de mesures, qui diffèrent de multiples de 2π.',
 'Pour s’y retrouver, on choisit la **mesure principale**, celle qui est dans ]−π ; π]. Exemple : {{17π//4}} = 4π + {{π//4}}, soit deux tours plus un huitième de tour. Sa mesure principale est {{π//4}}.']},
{t:'Les angles associés sont des symétries',w:'assoc',p:[
 'Pas besoin d’apprendre les formules par cœur : il suffit de placer les deux points. Le point de −x est le reflet de celui de x dans l’axe des abscisses : même cosinus, sinus opposé.',
 'Choisis une relation et fais tourner x. Pour π − x, le miroir est l’axe des ordonnées. Pour π + x, c’est un demi-tour autour de O. Pour {{π//2}} − x, c’est la droite y = x, qui échange cosinus et sinus.']},
{t:'Additionner deux angles',p:[
 'cos(a + b) n’est pas cos a + cos b. Avec a = b = {{π//2}}, cos π = −1, alors que cos a + cos b = 0. La bonne formule est cos(a + b) = cos a cos b − sin a sin b.',
 'En prenant b = a, on obtient les formules de **duplication** : cos 2a = cos²a − sin²a et sin 2a = 2 sin a cos a. Comme cos²a + sin²a = 1, cos 2a s’écrit aussi 2cos²a − 1 ou 1 − 2sin²a.']},
{t:'Résoudre cos x = k ou sin x = k',w:'eqtrig',p:[
 'cos x est l’abscisse du point. Résoudre cos x = {{1//2}}, c’est chercher les points du cercle d’abscisse {{1//2}} : la droite verticale d’abscisse {{1//2}} en coupe deux, en {{π//3}} et en −{{π//3}}.',
 'Pour sin x = k, on trace la droite horizontale d’ordonnée k. Les deux points sont symétriques par rapport à l’axe des ordonnées : a et π − a. On ajoute 2kπ, car chaque point a une infinité de mesures.']}],
lecture:{t:'Lire les écritures',rows:[
 ['x + 2kπ','le même point du cercle, avec k ∈ ℤ','un tour = 2π'],
 [']−π ; π]','l’intervalle de la mesure principale','on ajoute ou on retranche des tours'],
 ['cos(−x) = cos x','symétrie par rapport à l’axe des abscisses','et sin(−x) = −sin x'],
 ['cos 2x = 2cos²x − 1','formule de duplication','vient de cos(a + b) avec b = a']]},
guide:{enonce:'Résoudre dans ]−π ; π] l’équation cos 2x = {{1//2}}.',etapes:[
 ['{{1//2}} = cos {{π//3}}, donc cos 2x = cos {{π//3}}.','On écrit le nombre comme le cosinus d’un angle connu.'],
 ['2x = {{π//3}} + 2kπ ou 2x = −{{π//3}} + 2kπ, avec k ∈ ℤ.','Deux points du cercle ont pour abscisse {{1//2}}.'],
 ['x = {{π//6}} + kπ ou x = −{{π//6}} + kπ.','On divise tout par 2, y compris 2kπ, qui devient kπ.'],
 ['Dans ]−π ; π] : x = −{{5π//6}}, −{{π//6}}, {{π//6}} ou {{5π//6}}.','On essaie k = −1, 0 et 1, et on garde les valeurs de l’intervalle.']]},
piege:'cos(a + b) n’est pas cos a + cos b. Dans les équations, divise aussi 2kπ : 2x = a + 2kπ donne x = {{a//2}} + kπ, d’où quatre solutions sur un tour.',
verif:[
 {q:'La mesure principale de {{7π//3}} est :',ok:'{{π//3}}',no:['{{7π//3}}','−{{π//3}}'],ex:'{{7π//3}} = 2π + {{π//3}}, et {{π//3}} est dans ]−π ; π].'},
 {q:'sin(π − x) est égal à :',ok:'sin x',no:['−sin x','cos x'],ex:'Les deux points sont symétriques par rapport à l’axe des ordonnées : ils ont la même ordonnée.'},
 {q:'sin 2x est égal à :',ok:'2 sin x cos x',no:['2 sin x','sin²x − cos²x'],ex:'sin(x + x) = sin x cos x + cos x sin x = 2 sin x cos x.'},
 {q:'Dans ]−π ; π], les solutions de cos x = 0 sont :',ok:'−{{π//2}} et {{π//2}}',no:['0 et π','{{π//2}} seulement'],ex:'Les points d’abscisse 0 sont en haut et en bas du cercle.'}]
},

lim1:{
idee:'Une limite dit **vers quoi s’approche** f(x) quand x s’approche d’une valeur ou part vers l’infini, même là où l’on ne peut pas calculer f.',
blocs:[
{t:'Vers l’infini : le terme le plus fort gagne',w:'infini',p:[
 'Prends x = 1000 dans {{3x² − x//x² + 5}}. Au numérateur, 3x² vaut 3 000 000 et −x vaut −1000 : il ne pèse presque rien. Au dénominateur, 5 est ridicule face à 1 000 000.',
 'Quand x devient très grand, seuls les termes de plus haut degré comptent. Le quotient se comporte comme {{3x²//x²}} = 3 : la limite en +∞ est 3. La courbe se rapproche de la droite y = 3, une **asymptote horizontale**.']},
{t:'Vers une valeur interdite : le trou dans la courbe',w:'trou',p:[
 'g(x) = {{x² − 4//x − 2}} n’est pas définie en 2 : on obtient {{0//0}}. Mais pour x ≠ 2, on peut simplifier : x² − 4 = (x − 2)(x + 2), donc g(x) = x + 2.',
 'La courbe est la droite y = x + 2, trouée au point (2 ; 4). Quand x s’approche de 2, g(x) s’approche de 4 : la limite existe, même si g(2) n’existe pas. Voilà pourquoi {{0//0}} est une **forme indéterminée** : il faut transformer l’expression pour conclure.']},
{t:'Diviser par presque zéro',p:[
 '{{1//0,1}} = 10, {{1//0,01}} = 100, {{1//0,001}} = 1000 : plus le dénominateur est petit, plus le quotient est grand. Quand x tend vers 3 par la droite, x − 3 est un petit nombre positif, et {{1//x − 3}} tend vers +∞.',
 'Par la gauche, x − 3 est un petit nombre négatif, et le quotient tend vers −∞. La droite x = 3 est une **asymptote verticale** : la courbe la longe sans jamais la toucher.']},
{t:'Continuité : tracer sans lever le crayon',p:[
 'f est continue en a si la limite de f en a est f(a) : la courbe arrive exactement au point (a ; f(a)), sans saut ni trou.',
 'Les polynômes, les fractions rationnelles sur leur ensemble de définition, √x et |x| sont continues. La fonction g du trou n’est pas définie en 2 ; en posant g(2) = 4, on bouche le trou.']},
{t:'Le théorème des valeurs intermédiaires',w:'tvi',p:[
 'Tu montes une colline de 20 m à 80 m d’altitude, sans te téléporter. À un moment, tu es forcément passé par 50 m. C’est l’idée du **théorème des valeurs intermédiaires** : une fonction continue sur [a ; b] prend toutes les valeurs comprises entre f(a) et f(b).',
 'Autrement dit, pour tout k entre f(a) et f(b), l’équation f(x) = k a **au moins une** solution dans [a ; b]. Si de plus f est strictement monotone, cette solution est **unique**. Essaie les trois fonctions : la dernière fait un saut, et le théorème ne marche plus.'],
 ol:['Vérifier que f est continue sur [a ; b].','Calculer f(a) et f(b), et vérifier que k est compris entre les deux.','Si f est strictement monotone sur [a ; b], conclure : l’équation f(x) = k a une unique solution α.','Encadrer α en calculant f en quelques points : si f(1,2) < k < f(1,3) et f croissante, alors 1,2 < α < 1,3.']},
{t:'Boucher un trou : le prolongement par continuité',p:[
 'Reprends g(x) = {{x² − 4//x − 2}} : elle n’est pas définie en 2, mais sa limite en 2 vaut 4. On définit une nouvelle fonction G, égale à g partout, avec en plus G(2) = 4.',
 'G est continue en 2 : on a bouché le trou. G est le **prolongement par continuité** de g en 2. Ce n’est possible que si la limite existe et est finie : {{1//x − 3}} ne se prolonge pas en 3, car elle part vers l’infini.']}],
lecture:{t:'Lire les écritures',rows:[
 ['f(x) → 3 quand x → +∞','f(x) s’approche de 3 quand x devient très grand','asymptote horizontale y = 3'],
 ['x → 3^{+}','x tend vers 3 en restant plus grand que 3','x → 3^{−} : en restant plus petit'],
 ['{{0//0}}, {{∞//∞}}, ∞ − ∞, 0 × ∞','formes indéterminées','on factorise, on simplifie ou on utilise le conjugué'],
 ['limite de f en a = f(a)','f est continue en a','pas de saut ni de trou'],
 ['f continue sur [a ; b], k entre f(a) et f(b)','f(x) = k a au moins une solution dans [a ; b]','une seule si f est strictement monotone']]},
guide:{enonce:'Calculer la limite en 1 de {{x² + x − 2//x − 1}}.',etapes:[
 ['En x = 1 : le numérateur vaut 1 + 1 − 2 = 0, et le dénominateur 0.','On obtient {{0//0}} : forme indéterminée, il faut transformer.'],
 ['1 est racine du numérateur, donc on factorise par x − 1 : x² + x − 2 = (x − 1)(x + 2).','Une racine connue donne un facteur, comme au chapitre des polynômes.'],
 ['Pour x ≠ 1 : {{(x − 1)(x + 2)//x − 1}} = x + 2.','On simplifie : x − 1 n’est pas nul tant que x ≠ 1.'],
 ['Quand x tend vers 1, x + 2 tend vers 3. La limite vaut 3.','La courbe est une droite trouée au point (1 ; 3).']]},
piege:'{{0//0}} ne vaut ni 0 ni 1, et ∞ − ∞ ne vaut pas 0 : ce sont des formes indéterminées. Factorise ou simplifie avant de conclure.',
verif:[
 {q:'La limite en +∞ de {{2x + 1//x − 3}} est :',ok:'2',no:['+∞','−{{1//3}}'],ex:'Quotient des termes de plus haut degré : {{2x//x}} = 2.'},
 {q:'La limite en −∞ de x³ − 100x² est :',ok:'−∞',no:['+∞','0'],ex:'Un polynôme a la limite de son terme de plus haut degré : x³ tend vers −∞.'},
 {q:'Quand x tend vers 0 par valeurs négatives, {{1//x}} tend vers :',ok:'−∞',no:['+∞','0'],ex:'On divise 1 par un nombre négatif de plus en plus proche de 0.'},
 {q:'Quand x tend vers 3, {{x² − 9//x − 3}} tend vers :',ok:'6',no:['0','on ne peut pas savoir'],ex:'x² − 9 = (x − 3)(x + 3), donc le quotient vaut x + 3 pour x ≠ 3.'},
 {q:'f est continue et strictement croissante sur [0 ; 2], avec f(0) = −1 et f(2) = 3. L’équation f(x) = 0 :',ok:'a une solution unique dans [0 ; 2]',no:['n’a pas de solution','a au moins deux solutions'],ex:'0 est entre −1 et 3 : au moins une solution par le théorème, et une seule car f est strictement croissante.'},
 {q:'g(x) = {{x² − 1//x − 1}} se prolonge par continuité en 1 en posant g(1) égal à :',ok:'2',no:['0','1'],ex:'Pour x ≠ 1, g(x) = x + 1, qui tend vers 2 quand x tend vers 1.'}]
},

deriv:{
idee:'Le nombre dérivé, c’est la **pente** de la courbe en un point : la vitesse à laquelle f(x) change quand x bouge un tout petit peu.',
blocs:[
{t:'De la sécante à la tangente',w:'secante',p:[
 'Prends deux points de la courbe de x² : A d’abscisse 1 et M d’abscisse 1 + h. La pente de la droite (AM) vaut {{f(1 + h) − f(1)//h}} = {{2h + h²//h}} = 2 + h.',
 'Rapproche M de A, en faisant tendre h vers 0. La sécante pivote et se stabilise sur une droite de pente 2 : la **tangente** en A. Ce nombre 2 est le nombre dérivé f′(1).']},
{t:'Pourquoi la dérivée de x² est 2x',fig:'carredx',p:[
 'Agrandis un carré de côté x d’une petite longueur h. Son aire gagne deux bandes x × h, plus un minuscule carré h × h. Le gain vaut 2xh + h².',
 'Divisé par h, il reste 2x + h, qui tend vers 2x. Quand le côté augmente un peu, l’aire augmente environ 2x fois plus vite : (x²)′ = 2x.']},
{t:'Le signe de la dérivée donne le sens de variation',w:'pente',p:[
 'Quand la tangente monte, la fonction croît : f′(x) > 0. Quand elle descend, la fonction décroît : f′(x) < 0. Promène le point sur la courbe de f(x) = x³ − 3x.',
 'En x = −1 et en x = 1, la tangente est horizontale : f′ s’annule. Comme f′ change de signe, la courbe fait demi-tour, avec un maximum en −1 et un minimum en 1. Le tableau de variation se lit sur le signe de f′(x) = 3x² − 3 = 3(x − 1)(x + 1).']},
{t:'Les formules à connaître',p:[
 'On ne repasse pas par la limite à chaque fois : on utilise des formules. Les plus utiles sont (x^{n})′ = nx^{n−1}, ({{1//x}})′ = −{{1//x²}} et (√x)′ = {{1//2√x}}.',
 'Pour un produit, (uv)′ = u′v + uv′ : quand les deux côtés d’un rectangle grandissent, l’aire gagne deux bandes, comme pour le carré. La dérivée d’un produit n’est donc pas le produit des dérivées.'],
 ol:['(u + v)′ = u′ + v′ et (ku)′ = ku′.','(uv)′ = u′v + uv′.','({{u//v}})′ = {{u′v − uv′//v²}}, là où v ne s’annule pas.']},
{t:'Dérivable ou pas : le coin et la falaise',fig:'coin',p:[
 'f est **dérivable** en a quand le taux {{f(a + h) − f(a)//h}} a une limite finie quand h tend vers 0. Ce n’est pas toujours le cas.',
 'Pour |x| en 0, le taux vaut −1 à gauche et +1 à droite : deux pentes différentes, la courbe fait un coin. Pour √x en 0, le taux vaut {{1//√h}}, qui part vers +∞ : la tangente est verticale. Dans les deux cas, f est continue en 0, mais pas dérivable.']},
{t:'L’équation de la tangente',p:[
 'La tangente en A(a ; f(a)) passe par A et a pour pente f′(a). Or une droite de pente m qui passe par A a pour équation y = m(x − a) + f(a). D’où la formule à retenir : **y = f′(a)(x − a) + f(a)**.',
 'Exemple : pour f(x) = x² en a = 1, f(1) = 1 et f′(1) = 2. La tangente est y = 2(x − 1) + 1, soit y = 2x − 1.']},
{t:'Étudier une fonction de A à Z',w:'etude',p:[
 'Au devoir, « étudier une fonction » veut toujours dire la même chose, dans le même ordre, et chaque étape sert à la suivante. Avance pas à pas, puis essaie la deuxième fonction, qui a des asymptotes.'],
 ol:['Ensemble de définition.','Limites aux bornes de l’ensemble de définition, et asymptotes éventuelles.','Dérivée, factorisée si possible.','Signe de la dérivée.','Tableau de variation, avec les valeurs des extremums.','Courbe : asymptotes, extremums, tangentes utiles, puis le tracé.']}],
lecture:{t:'Lire les écritures',rows:[
 ['f′(a)','le nombre dérivé de f en a','la pente de la tangente au point d’abscisse a'],
 ['{{f(a + h) − f(a)//h}}','le taux d’accroissement entre a et a + h','la pente de la sécante'],
 ['y = f′(a)(x − a) + f(a)','l’équation de la tangente','elle passe par (a ; f(a))'],
 ['f′ > 0 sur I','f est strictement croissante sur I','f′ < 0 : strictement décroissante'],
 ['y = f′(a)(x − a) + f(a)','l’équation de la tangente au point d’abscisse a','pente f′(a)']]},
guide:{enonce:'Étudier les variations de f(x) = x³ − 3x + 1 sur ℝ.',etapes:[
 ['f′(x) = 3x² − 3.','On dérive terme à terme : (x³)′ = 3x², (−3x)′ = −3, et la constante disparaît.'],
 ['f′(x) = 3(x² − 1) = 3(x − 1)(x + 1).','On factorise pour étudier le signe.'],
 ['f′(x) > 0 si x < −1 ou x > 1, et f′(x) < 0 entre −1 et 1.','Un trinôme a le signe de a = 3 à l’extérieur de ses racines.'],
 ['f croît jusqu’à f(−1) = 3, décroît jusqu’à f(1) = −1, puis croît.','Le maximum local vaut 3, le minimum local vaut −1.']]},
piege:'(uv)′ n’est pas u′v′. Et le signe de f′ donne les **variations** de f, pas le signe de f : une fonction peut être croissante et négative.',
verif:[
 {q:'La dérivée de f(x) = 5x² − 2x + 7 est :',ok:'10x − 2',no:['10x + 5','5x − 2'],ex:'(5x²)′ = 10x, (−2x)′ = −2, et la dérivée de 7 est 0.'},
 {q:'f(2) = 3 et f′(2) = −1. La tangente au point d’abscisse 2 est :',ok:'y = −x + 5',no:['y = −x + 3','y = 3x − 1'],ex:'y = −1 × (x − 2) + 3 = −x + 5.'},
 {q:'La dérivée de (x + 1)(x − 1) est :',ok:'2x',no:['1','x² − 1'],ex:'(uv)′ = 1 × (x − 1) + (x + 1) × 1 = 2x. On le retrouve en développant : x² − 1 a pour dérivée 2x.'},
 {q:'f′(x) < 0 sur [0 ; 4]. Sur cet intervalle, f est :',ok:'strictement décroissante',no:['négative','strictement croissante'],ex:'Le signe de f′ donne les variations de f, pas son signe.'},
 {q:'f(x) = x² − 3x. L’équation de la tangente au point d’abscisse 2 est :',ok:'y = x − 4',no:['y = x − 2','y = −2x + 2'],ex:'f(2) = −2 et f′(x) = 2x − 3, donc f′(2) = 1. y = 1 × (x − 2) − 2 = x − 4.'},
 {q:'En 0, la fonction x ↦ |x| est :',ok:'continue mais pas dérivable',no:['dérivable, de nombre dérivé 0','ni continue ni dérivable'],ex:'La courbe ne saute pas, mais elle fait un coin : pente −1 à gauche, +1 à droite.'}]
},

mvt:{
idee:'Un mouvement n’existe que **par rapport à quelque chose** : le référentiel. Ensuite, on le décrit par sa trajectoire et par sa vitesse.',
blocs:[
{t:'Bouger ou ne pas bouger ? Ça dépend de qui regarde',w:'refer',p:[
 'Assis dans un car sur la route de Thiès, tu es immobile par rapport à ton siège. Pour quelqu’un au bord de la route, tu passes à 80 km/h. Les deux ont raison : chacun décrit le mouvement depuis son propre **référentiel**.',
 'Change de référentiel. Pour la route, c’est le car qui avance. Pour le car, ce sont les arbres qui reculent. Avant de dire « ça bouge », il faut toujours dire par rapport à quoi.']},
{t:'Trajectoire et vitesse sur une chronophotographie',w:'chrono',p:[
 'On photographie un objet à intervalles de temps égaux, ici toutes les 40 ms. L’ensemble des positions dessine la **trajectoire**. L’écart entre deux points, divisé par la durée τ, donne la vitesse.',
 'Des points également espacés sur une droite : mouvement rectiligne uniforme. De plus en plus espacés : l’objet accélère. Également espacés sur un cercle : mouvement circulaire uniforme, où la valeur de la vitesse est constante, mais pas sa direction.']},
{t:'Vitesse moyenne et conversions',p:[
 'La vitesse moyenne est la distance parcourue divisée par la durée : v = {{d//t}}. Un car qui fait 90 km en 1 h 30 min roule en moyenne à {{90//1,5}} = 60 km/h.',
 'Pour passer en mètres par seconde, on divise par 3,6, car 1 km/h = {{1 000 m//3 600 s}}. Ainsi 72 km/h = 20 m/s. Dans les formules de physique, on utilise toujours les m/s.'],
 ol:['km/h → m/s : diviser par 3,6.','m/s → km/h : multiplier par 3,6.','Les durées en secondes : 1 h 30 min = 5 400 s.']},
{t:'Le mouvement circulaire uniforme',p:[
 'Un point qui tourne régulièrement sur un cercle de rayon R balaie le même angle chaque seconde : c’est la **vitesse angulaire** ω, en rad/s. Sa vitesse sur le cercle vaut v = Rω.',
 'Il fait un tour, soit 2π radians, en une **période** T = {{2π//ω}}. La **fréquence** N = {{1//T}} compte les tours par seconde. Le vecteur vitesse reste tangent au cercle : il tourne avec le point.']}],
lecture:{t:'Lire les formules',rows:[
 ['v = {{d//t}}','la vitesse moyenne','en m/s, avec d en m et t en s'],
 ['x = v t + x_{0}','l’équation horaire du mouvement rectiligne uniforme','x_{0} : la position à t = 0'],
 ['v = R ω','la vitesse d’un point qui tourne','ω en rad/s, R en m'],
 ['T = {{2π//ω}} ; N = {{1//T}}','la période et la fréquence','T en s, N en tours par seconde (Hz)']]},
guide:{enonce:'Une roue de rayon 30 cm fait 2 tours par seconde. Calculer sa période, sa vitesse angulaire et la vitesse d’un point de la jante.',etapes:[
 ['N = 2 tours/s, donc T = {{1//N}} = 0,5 s.','La période est la durée d’un tour.'],
 ['ω = {{2π//T}} = 4π ≈ 12,6 rad/s.','Un tour vaut 2π radians.'],
 ['v = R ω = 0,30 × 12,6 ≈ 3,8 m/s.','Le rayon doit être en mètres : 30 cm = 0,30 m.'],
 ['Le vecteur vitesse est tangent à la roue, de valeur constante 3,8 m/s.','Mouvement circulaire uniforme : la valeur est constante, la direction change.']]},
piege:'Précise toujours le référentiel avant de parler de mouvement. Et convertis : les km/h et les cm n’entrent pas dans les formules.',
verif:[
 {q:'36 km/h correspond à :',ok:'10 m/s',no:['129,6 m/s','3,6 m/s'],ex:'36 / 3,6 = 10.'},
 {q:'Vu depuis un car qui roule, un arbre au bord de la route est :',ok:'en mouvement',no:['immobile','impossible à décrire'],ex:'Dans le référentiel du car, le paysage défile vers l’arrière.'},
 {q:'Sur une chronophotographie, les points sont alignés et de plus en plus espacés. Le mouvement est :',ok:'rectiligne accéléré',no:['rectiligne uniforme','circulaire uniforme'],ex:'Même durée entre deux points, mais une distance plus grande : la vitesse augmente.'},
 {q:'Une roue fait un tour en 0,5 s. Sa fréquence est :',ok:'2 tours par seconde',no:['0,5 tour par seconde','π tours par seconde'],ex:'N = 1 / T = 1 / 0,5 = 2.'}]
},

forc:{
idee:'Une force est une **action** qui peut déformer un objet ou changer son mouvement. On la dessine par une flèche, et les forces vont toujours par paires.',
blocs:[
{t:'Une force, c’est une flèche',p:[
 'Pousser une charrette, tirer une corde, l’aimant qui attire un clou : ce sont des actions mécaniques. On les modélise par une **force**, dessinée comme un vecteur : un point d’application, une direction, un sens et une valeur en newtons (N).',
 'Certaines forces agissent au contact : la main, le support, le fil. D’autres agissent à distance, sans toucher : le poids, la force d’un aimant ou celle d’une charge électrique.']},
{t:'Masse et poids : deux grandeurs différentes',w:'poids',p:[
 'La **masse** mesure la quantité de matière. Elle se mesure avec une balance, en kilogrammes, et elle est la même partout. Le **poids** est la force d’attraction de la planète : P = m g, en newtons, mesuré avec un dynamomètre.',
 'Emmène l’objet sur la Lune : g y vaut 1,6 N/kg au lieu de 9,8. Le ressort du dynamomètre s’allonge 6 fois moins, mais la balance reste équilibrée, car elle compare deux masses soumises au même g.']},
{t:'Les forces vont par paires',fig:'recip',p:[
 'Un livre posé sur une table appuie sur elle. En retour, la table pousse le livre vers le haut. Ces deux forces ont la même droite d’action, la même valeur et des sens opposés : c’est le **principe des actions réciproques**.',
 'Attention : elles s’exercent sur deux objets différents, l’une sur la table, l’autre sur le livre. Elles ne s’annulent donc pas entre elles.']},
{t:'Le ressort, un capteur de force',p:[
 'Plus on tire sur un ressort, plus il s’allonge. L’expérience montre que sa tension est proportionnelle à l’allongement : T = k x, où k est la **raideur** en N/m et x l’allongement en mètres.',
 'C’est le principe du dynamomètre : on lit une force en mesurant un allongement. Un ressort de raideur 50 N/m qui s’allonge de 4 cm exerce une tension de 50 × 0,04 = 2 N.']}],
lecture:{t:'Lire les formules',rows:[
 ['P = m g','le poids','P en N, m en kg, g en N/kg (9,8 sur Terre)'],
 ['ρ = {{m//V}}','la masse volumique','en kg/m³ ou en g/cm³'],
 ['T = k x','la tension d’un ressort','k en N/m, x en m'],
 ['[[F]]_{A/B} = −[[F]]_{B/A}','les actions réciproques','deux forces sur deux objets différents']]},
guide:{enonce:'Un ressort de raideur 40 N/m porte un objet de 200 g immobile (g = 10 N/kg). Calculer son allongement.',etapes:[
 ['P = m g = 0,200 × 10 = 2 N.','La masse est d’abord convertie en kilogrammes.'],
 ['L’objet est immobile : la tension du ressort compense le poids, T = 2 N.','Deux forces opposées de même valeur.'],
 ['x = {{T//k}} = {{2//40}} = 0,05 m.','On isole x dans T = k x.'],
 ['L’allongement vaut 5 cm.','On revient à une unité parlante.']]},
piege:'En physique, ne dis pas « je pèse 60 kilos » : 60 kg est ta masse, et ton poids vaut environ 600 N. Convertis aussi les grammes en kilogrammes et les centimètres en mètres.',
verif:[
 {q:'Le poids d’un objet de 2 kg sur la Lune (g = 1,6 N/kg) est :',ok:'3,2 N',no:['2 kg','19,6 N'],ex:'P = m g = 2 × 1,6 = 3,2 N.'},
 {q:'Pour mesurer une masse, on utilise :',ok:'une balance',no:['un dynamomètre','un ressort et une règle'],ex:'Le dynamomètre mesure une force, comme le poids.'},
 {q:'Un ressort de raideur 100 N/m s’allonge de 3 cm. Sa tension vaut :',ok:'3 N',no:['300 N','0,03 N'],ex:'T = k x = 100 × 0,03 = 3 N.'},
 {q:'La Terre attire la Lune. La Lune attire la Terre avec une force :',ok:'de même valeur',no:['beaucoup plus faible','nulle'],ex:'Actions réciproques : même valeur, sens opposés.'}]
},

equi:{
idee:'Un objet immobile n’est pas un objet sans forces : c’est un objet où **toutes les forces se compensent**. Mises bout à bout, elles forment une boucle fermée.',
blocs:[
{t:'Deux forces : un bras de fer à égalité',p:[
 'Une lampe pend au bout d’un fil. Le poids la tire vers le bas, le fil la tire vers le haut. Elle reste immobile parce que les deux forces ont la même droite d’action, la même valeur et des sens opposés : [[P]] + [[T]] = [[0]].',
 'C’est comme un bras de fer à égalité : chacun tire fort, mais personne ne gagne.']},
{t:'Trois forces : un triangle fermé',w:'plan',p:[
 'Un bloc est retenu sur un plan incliné par un câble. Trois forces agissent : le poids [[P]], la réaction [[R]] du support, perpendiculaire au plan quand il n’y a pas de frottement, et la tension [[T]] du câble.',
 'Mets les trois flèches bout à bout : à l’équilibre, la dernière revient au point de départ. Le triangle est fermé, donc [[P]] + [[R]] + [[T]] = [[0]]. Change la pente : le triangle se déforme, mais il reste fermé.']},
{t:'Les droites d’action se croisent en un point',fig:'lustre',p:[
 'Un lustre est suspendu par deux câbles. Prolonge les droites d’action des trois forces : elles se coupent en un même point. Les forces sont **concourantes**, et elles sont dans un même plan.',
 'C’est une condition nécessaire : si les droites ne se coupaient pas en un même point, les forces feraient tourner l’objet.']},
{t:'La méthode : projeter sur deux axes',p:[
 'On choisit un axe le long du plan incliné et un axe perpendiculaire. Chaque force se projette : le poids donne −mg sin α le long du plan et −mg cos α perpendiculairement.',
 'Le long du plan : T − mg sin α = 0, donc T = mg sin α. Perpendiculairement : R − mg cos α = 0, donc R = mg cos α. Vérifie avec α = 0 : sur un plan horizontal, T = 0 et R = mg.'],
 ol:['Préciser le système étudié et le référentiel.','Faire le bilan des forces et les représenter.','Écrire la condition d’équilibre : la somme vectorielle est nulle.','Projeter sur deux axes bien choisis, puis résoudre.']}],
lecture:{t:'Lire les formules',rows:[
 ['[[P]] + [[R]] + [[T]] = [[0]]','la condition d’équilibre','les trois flèches forment un triangle fermé'],
 ['T = mg sin α','la tension d’un câble parallèle au plan','nulle si α = 0'],
 ['R = mg cos α','la réaction d’un plan sans frottement','égale à mg si α = 0'],
 ['forces concourantes','des droites d’action qui se coupent en un même point','pour trois forces non parallèles']]},
guide:{enonce:'Un solide de 5 kg est retenu sur un plan incliné à 30°, sans frottement, par un câble parallèle au plan (g = 10 N/kg). Calculer T et R.',etapes:[
 ['Système : le solide. Forces : [[P]], [[R]] et [[T]].','Le bilan des forces passe avant tout calcul.'],
 ['Équilibre : [[P]] + [[R]] + [[T]] = [[0]].','Le solide est immobile dans le référentiel terrestre.'],
 ['Le long du plan : T = mg sin 30° = 50 × 0,5 = 25 N.','On projette sur l’axe parallèle au plan.'],
 ['Perpendiculairement : R = mg cos 30° = 50 × 0,866 ≈ 43,3 N.','R est plus petit que le poids : le plan ne porte qu’une partie du poids.']]},
piege:'Sinus ou cosinus ? Teste avec α = 0 : sur un plan horizontal, le câble ne retient rien, donc T doit être nul. C’est T qui contient sin α.',
verif:[
 {q:'Un objet est immobile. On peut en conclure que :',ok:'les forces qu’il subit se compensent',no:['il ne subit aucune force','son poids est nul'],ex:'Immobile ne veut pas dire sans forces : la somme des forces est nulle.'},
 {q:'Sur un plan incliné à 30° sans frottement, un câble parallèle au plan retient 6 kg (g = 10 N/kg). T vaut :',ok:'30 N',no:['60 N','52 N'],ex:'T = mg sin 30° = 60 × 0,5 = 30 N.'},
 {q:'Si la pente augmente, la tension du câble :',ok:'augmente',no:['diminue','ne change pas'],ex:'T = mg sin α, et sin α augmente quand α va de 0° à 90°.'},
 {q:'Trois forces non parallèles maintiennent un objet en équilibre. Leurs droites d’action :',ok:'se coupent en un même point',no:['sont parallèles','sont perpendiculaires'],ex:'Elles sont concourantes, sinon l’objet tournerait.'}]
},

mom:{
idee:'Pour faire tourner un objet, la force ne suffit pas : **l’endroit où elle agit** compte autant. Le moment mesure cet effet de rotation.',
blocs:[
{t:'La balançoire à bascule',w:'levier',p:[
 'Un grand frère et un petit frère sur une balançoire à bascule : pour s’équilibrer, le plus lourd s’assoit plus près de l’axe. L’effet de rotation dépend de la force et de sa distance à l’axe : c’est le **moment** M = F × d.',
 'À gauche, 30 N agissent à 40 cm de l’axe, soit un moment de 12 N·m. Règle la force et la distance à droite. La barre est en équilibre quand les deux moments sont égaux : c’est le **théorème des moments**.']},
{t:'Le bras de levier',fig:'bras',p:[
 'd n’est pas toujours la longueur de la clé : c’est la distance entre l’axe et la **droite d’action** de la force, mesurée perpendiculairement. Si on tire de biais sur une clé, d diminue et la force fait moins tourner.',
 'Si la droite d’action passe par l’axe, d = 0 : la force ne fait pas tourner, même très grande. Essaie d’ouvrir une porte en poussant vers les gonds !']},
{t:'Le couple : deux forces qui font tourner',p:[
 'Pour tourner un volant, on pousse d’un côté et on tire de l’autre : deux forces parallèles, de sens contraires et de même valeur. Leur somme est nulle, donc le volant ne se déplace pas, mais il tourne.',
 'Ce système s’appelle un **couple**. Son moment vaut F × d, où d est la distance entre les deux droites d’action.']},
{t:'Le théorème des moments',p:[
 'On choisit un sens de rotation positif. Une force qui fait tourner dans ce sens a un moment positif, sinon son moment est négatif.',
 'Un solide mobile autour d’un axe fixe est en équilibre si la somme algébrique des moments est nulle. La somme des forces doit aussi être nulle : c’est l’axe qui fournit la force qui manque.'],
 ol:['Choisir le sens positif de rotation.','Trouver le bras de levier de chaque force.','Écrire que la somme algébrique des moments est nulle.','Résoudre pour trouver l’inconnue.']}],
lecture:{t:'Lire les formules',rows:[
 ['M = F × d','le moment d’une force','en N·m, avec F en N et d en m'],
 ['d','le bras de levier','la distance de l’axe à la droite d’action'],
 ['ΣM = 0','le théorème des moments','l’équilibre de rotation'],
 ['M = F × d, pour un couple','le moment d’un couple','d : la distance entre les deux droites d’action']]},
guide:{enonce:'Une barre de poids négligeable tourne autour d’un axe O. À gauche, un poids de 40 N agit à 30 cm de O. À quelle distance de O, à droite, faut-il placer un poids de 60 N pour l’équilibre ?',etapes:[
 ['M_{1} = 40 × 0,30 = 12 N·m, dans un sens.','On convertit les centimètres en mètres.'],
 ['M_{2} = 60 × d, dans l’autre sens.','Le poids de droite fait tourner en sens inverse.'],
 ['Théorème des moments : 12 − 60 d = 0.','La somme algébrique des moments est nulle.'],
 ['d = {{12//60}} = 0,20 m, soit 20 cm.','Le poids le plus lourd est le plus près de l’axe.']]},
piege:'Le bras de levier est la distance **perpendiculaire** entre l’axe et la droite d’action. Quand la force est oblique, ce n’est pas la distance au point d’application.',
verif:[
 {q:'Une force de 20 N agit avec un bras de levier de 0,5 m. Son moment vaut :',ok:'10 N·m',no:['40 N·m','20,5 N·m'],ex:'M = F × d = 20 × 0,5.'},
 {q:'Pour desserrer un écrou très serré, on prend une clé plus longue, car :',ok:'le bras de levier augmente',no:['le poids de la clé aide','le moment devient nul'],ex:'Pour un même moment, un plus grand d demande une plus petite force.'},
 {q:'Une force dont la droite d’action passe par l’axe :',ok:'a un moment nul',no:['a un moment maximal','fait tourner le solide plus vite'],ex:'Son bras de levier est nul.'},
 {q:'Un couple de deux forces de 15 N, dont les droites d’action sont distantes de 0,4 m, a un moment de :',ok:'6 N·m',no:['37,5 N·m','30 N·m'],ex:'M = F × d = 15 × 0,4.'}]
},

elec:{
idee:'Le courant, ce sont des charges qui **circulent** ; la tension, c’est ce qui les **pousse**. On mesure l’un en série, l’autre en dérivation.',
blocs:[
{t:'Électrisation : frotter, c’est déplacer des électrons',w:'electrise',p:[
 'Frotte une règle en plastique sur tes cheveux : elle attire de petits morceaux de papier. Elle est **électrisée**. Le frottement a arraché des électrons à un corps pour les donner à l’autre : celui qui en a en trop est chargé négativement, celui qui en manque est chargé positivement.',
 'Deux corps chargés de même signe se repoussent ; de signes contraires, ils s’attirent. Un corps neutre est attiré lui aussi, car ses charges se séparent à l’approche. Dans un **conducteur**, comme un métal, des électrons circulent librement : c’est leur mouvement qui fait le courant. Dans un **isolant**, comme le verre ou le plastique, ils restent en place.']},
{t:'Rien ne se perd au carrefour',w:'noeud',p:[
 'Le courant se partage aux nœuds comme les voitures à un carrefour : tout ce qui arrive repart, ni plus ni moins. C’est la **loi des nœuds** : I = I_{1} + I_{2}.',
 'Change les lampes. Chaque branche prend sa part, mais la somme reste égale au courant principal. Les deux lampes sont en dérivation : elles ont la même tension à leurs bornes.']},
{t:'L’intensité compte les charges',p:[
 'L’intensité est la quantité de charge qui traverse une section du fil chaque seconde : I = {{Q//t}}, en ampères. 1 A, c’est 1 coulomb par seconde, soit environ 6 × 10^{18} électrons par seconde.',
 'Par convention, le courant sort par la borne + du générateur et revient par la borne −. Les électrons, chargés négativement, circulent en sens inverse : ce sens a été fixé avant qu’on connaisse les électrons.']},
{t:'Les tensions s’ajoutent comme des marches',fig:'tensions',p:[
 'La tension entre deux points se mesure avec un voltmètre branché en dérivation. Dans un circuit en série, les tensions s’ajoutent : U_{AC} = U_{AB} + U_{BC}.',
 'Imagine un escalier : descendre de A à C, c’est descendre de A à B, puis de B à C. La tension de la pile se partage entre les dipôles en série.']},
{t:'Brancher les appareils de mesure',p:[
 'L’ampèremètre compte ce qui passe : il doit être traversé par le courant, donc branché **en série**. Sa résistance est très faible : branché en dérivation, il ferait un court-circuit et pourrait griller.',
 'Le voltmètre compare deux points : il se branche **en dérivation**, entre ces deux points. Le courant entre par la borne V ou mA et ressort par la borne COM.']}],
lecture:{t:'Lire les formules',rows:[
 ['I = {{Q//t}}','l’intensité','I en A, Q en C, t en s'],
 ['I = I_{1} + I_{2}','la loi des nœuds','ce qui arrive à un nœud en repart'],
 ['U_{AC} = U_{AB} + U_{BC}','la loi d’additivité des tensions','pour des dipôles en série'],
 ['U_{AB} = V_{A} − V_{B}','la tension est une différence de potentiel','U_{BA} = −U_{AB}']]},
guide:{enonce:'Un générateur de 6 V débite 0,9 A dans deux lampes en dérivation. L’ampèremètre de la première branche affiche 0,6 A. Trouver l’intensité dans la seconde lampe et la tension à ses bornes.',etapes:[
 ['Loi des nœuds : 0,9 = 0,6 + I_{2}.','Tout ce qui arrive au nœud repart dans les deux branches.'],
 ['I_{2} = 0,9 − 0,6 = 0,3 A.','La seconde lampe reçoit le reste du courant.'],
 ['Les deux lampes sont en dérivation aux bornes du générateur.','Des dipôles en dérivation sont branchés entre les deux mêmes nœuds.'],
 ['U_{2} = 6 V.','En dérivation, la tension ne se partage pas : c’est l’intensité qui se partage.']]},
piege:'En dérivation, c’est l’intensité qui se partage et la tension qui reste la même. En série, c’est l’inverse : même intensité partout, et les tensions s’ajoutent.',
verif:[
 {q:'Une charge de 30 C traverse une lampe en 1 minute. L’intensité est :',ok:'0,5 A',no:['30 A','1 800 A'],ex:'I = Q / t = 30 / 60 = 0,5 A.'},
 {q:'Trois branches partent d’un nœud avec 0,2 A, 0,3 A et 0,1 A. Le courant qui arrive au nœud vaut :',ok:'0,6 A',no:['0,3 A','0,2 A'],ex:'Loi des nœuds : 0,2 + 0,3 + 0,1 = 0,6.'},
 {q:'Deux lampes sont en dérivation sur une pile de 4,5 V. La tension aux bornes de chacune est :',ok:'4,5 V',no:['2,25 V','9 V'],ex:'Des dipôles en dérivation ont la même tension.'},
 {q:'L’ampèremètre se branche :',ok:'en série',no:['en dérivation','à la place du générateur'],ex:'Il doit être traversé par le courant qu’il mesure.'},
 {q:'Une baguette frottée est chargée positivement. Elle a :',ok:'perdu des électrons',no:['gagné des protons','gagné des électrons'],ex:'Seuls les électrons se déplacent : les protons restent dans les noyaux. Il manque des électrons, d’où la charge positive.'}]
},

opt:{
idee:'La lumière va **tout droit** tant que le milieu ne change pas. À la frontière entre deux milieux, elle rebondit ou change de direction.',
blocs:[
{t:'Tout droit, et très vite',fig:'eclipse',p:[
 'Dans l’air, dans l’eau ou dans le vide, la lumière se propage en ligne droite : on le voit avec un faisceau laser dans la fumée. Un obstacle opaque l’arrête et crée une **ombre**.',
 'Les éclipses en sont la preuve à grande échelle. Quand la Lune passe entre le Soleil et la Terre, son ombre tombe sur la Terre : c’est une éclipse de Soleil. Dans le vide, la lumière va à 3 × 10⁸ m/s : elle met environ 8 min 20 s pour venir du Soleil.']},
{t:'Le miroir : l’angle de départ égale l’angle d’arrivée',p:[
 'Comme une balle qui rebondit sur un mur, un rayon qui frappe un miroir repart symétriquement par rapport à la **normale**, la droite perpendiculaire au miroir. L’angle de réflexion est égal à l’angle d’incidence : r = i.',
 'Les angles se mesurent toujours à partir de la normale, pas à partir de la surface. Un rayon qui fait 35° avec le miroir fait 90° − 35° = 55° avec la normale.']},
{t:'La réfraction : la lumière change de direction',w:'snell',p:[
 'Plonge une paille dans un verre d’eau : elle paraît cassée. La lumière qui passe de l’eau à l’air change de direction à la surface : c’est la **réfraction**. Chaque milieu a un indice n, qui dit combien la lumière y est ralentie : n = 1 pour l’air, 1,33 pour l’eau, 1,5 pour le verre.',
 'Fais varier l’angle d’incidence. En entrant dans un milieu plus réfringent, le rayon se rapproche de la normale. La loi de Snell-Descartes le dit en chiffres : n_{1} sin i_{1} = n_{2} sin i_{2}.']},
{t:'Quand la lumière ne peut plus sortir',p:[
 'Inverse le sens : le rayon part du verre vers l’air. Il s’écarte de la normale, et au-delà d’un certain angle, sin i_{2} devrait dépasser 1. C’est impossible : la lumière est entièrement réfléchie.',
 'Cette **réflexion totale** guide la lumière dans les fibres optiques, qui transportent Internet sous les océans. C’est aussi elle qui fait briller les diamants.']}],
lecture:{t:'Lire les formules',rows:[
 ['c = 3 × 10⁸ m/s','la vitesse de la lumière dans le vide','environ 300 000 km par seconde'],
 ['i = r','la loi de la réflexion','angles mesurés depuis la normale'],
 ['n_{1} sin i_{1} = n_{2} sin i_{2}','la loi de Snell-Descartes','n est sans unité, et n ≥ 1'],
 ['n_{2} > n_{1}','un milieu plus réfringent','le rayon se rapproche de la normale']]},
guide:{enonce:'Un rayon passe de l’air dans le verre (n = 1,5) avec un angle d’incidence de 40°. Calculer l’angle de réfraction.',etapes:[
 ['n_{1} sin i_{1} = n_{2} sin i_{2}, avec n_{1} = 1 et n_{2} = 1,5.','On écrit la loi avant de remplacer.'],
 ['sin i_{2} = {{1 × sin 40°//1,5}} = {{0,643//1,5}} ≈ 0,429.','On isole sin i_{2}.'],
 ['i_{2} ≈ 25,4°.','On utilise la touche sin⁻¹ de la calculatrice, en mode degrés.'],
 ['25,4° < 40° : le rayon se rapproche de la normale.','C’est cohérent : le verre est plus réfringent que l’air.']]},
piege:'Les angles se mesurent depuis la normale. Si l’énoncé donne l’angle avec la surface, retranche-le de 90°. Et vérifie que ta calculatrice est en degrés.',
verif:[
 {q:'Un rayon arrive sur un miroir avec un angle d’incidence de 25°. L’angle de réflexion est :',ok:'25°',no:['65°','50°'],ex:'Loi de la réflexion : r = i.'},
 {q:'En passant de l’air dans l’eau, un rayon oblique :',ok:'se rapproche de la normale',no:['s’écarte de la normale','ne change pas de direction'],ex:'L’eau est plus réfringente que l’air : n₂ > n₁, donc i₂ < i₁.'},
 {q:'Un rayon arrive perpendiculairement à la surface de l’eau (i₁ = 0°). Il :',ok:'n’est pas dévié',no:['est dévié de 33°','est totalement réfléchi'],ex:'sin i₂ = 0, donc i₂ = 0°.'},
 {q:'Une éclipse de Lune se produit quand :',ok:'la Terre est entre le Soleil et la Lune',no:['la Lune est entre le Soleil et la Terre','le Soleil est entre la Terre et la Lune'],ex:'La Lune passe alors dans l’ombre de la Terre.'}]
},

trav:{
idee:'Une force **travaille** quand son point d’application se déplace. Le travail mesure l’énergie qu’elle apporte ou qu’elle retire.',
blocs:[
{t:'Seule la partie utile de la force travaille',w:'travail',p:[
 'Tire une caisse avec une corde inclinée. Une partie de ta force la fait avancer, l’autre la soulève un peu. Seule la partie parallèle au déplacement, F cos α, travaille.',
 'Le travail vaut W = F × AB × cos α, en joules. Fais tourner la force : W est positif quand elle aide le mouvement (travail **moteur**), nul quand elle est perpendiculaire, négatif quand elle freine (travail **résistant**).']},
{t:'Le travail du poids ne dépend que de la hauteur',fig:'chemin',p:[
 'Descendre un escalier ou glisser sur un toboggan, du même point A au même point B : le poids fait le même travail. Sur chaque marche horizontale, il est perpendiculaire au déplacement et ne travaille pas. Seule la descente compte.',
 'W([[P]]) = mg(z_{A} − z_{B}). Il est positif quand l’objet descend, négatif quand il monte. Une force dont le travail ne dépend pas du chemin est dite **conservative**.']},
{t:'La puissance : travailler vite ou lentement',p:[
 'Monter un sac de ciment à l’étage demande le même travail, que tu montes vite ou lentement. Ce qui change, c’est la **puissance** : le travail fourni chaque seconde, P = {{W//t}}, en watts.',
 'Pour une force appliquée à un objet qui va à la vitesse v, la puissance instantanée vaut P = [[F]]·[[v]] = F v cos α. Un moteur puissant fournit le même travail en moins de temps.']}],
lecture:{t:'Lire les formules',rows:[
 ['W = F × AB × cos α','le travail d’une force constante','en joules ; α est l’angle entre [[F]] et [[AB]]'],
 ['W > 0 ; W < 0 ; W = 0','moteur ; résistant ; nul','nul si la force est perpendiculaire au déplacement'],
 ['W([[P]]) = mg(z_{A} − z_{B})','le travail du poids','il ne dépend pas du chemin suivi'],
 ['P = {{W//t}}','la puissance moyenne','en watts : 1 W = 1 J/s']]},
guide:{enonce:'Un ouvrier tire une brouette sur 15 m avec une force de 200 N inclinée de 30° sur l’horizontale, en 25 s. Calculer le travail de cette force, puis sa puissance moyenne.',etapes:[
 ['W = F × AB × cos α = 200 × 15 × cos 30°.','On identifie la force, le déplacement et l’angle entre eux.'],
 ['W = 3 000 × 0,866 ≈ 2 600 J.','W > 0 : la force est motrice.'],
 ['P = {{W//t}} = {{2 600//25}} ≈ 104 W.','La puissance est le travail divisé par la durée.'],
 ['Seuls F cos α ≈ 173 N font avancer la brouette.','Le reste de la force tire vers le haut.']]},
piege:'α est l’angle entre la force et le déplacement, pas l’angle avec la verticale. Et quand un objet monte, le travail de son poids est négatif.',
verif:[
 {q:'Une force de 80 N, parallèle au déplacement et de même sens, déplace un objet de 5 m. Son travail est :',ok:'400 J',no:['16 J','0 J'],ex:'cos 0° = 1, donc W = 80 × 5.'},
 {q:'Une valise roule sur un sol horizontal. Le travail de son poids est :',ok:'nul',no:['positif','négatif'],ex:'Le poids est perpendiculaire au déplacement.'},
 {q:'Un objet de 2 kg descend de 4 m (g = 10 N/kg). Le travail de son poids est :',ok:'+80 J',no:['−80 J','8 J'],ex:'W = mg(z_{A} − z_{B}) = 2 × 10 × 4.'},
 {q:'Deux moteurs soulèvent la même charge à la même hauteur, l’un en 10 s, l’autre en 20 s. Le plus puissant est :',ok:'celui qui met 10 s',no:['celui qui met 20 s','aucun, ils sont égaux'],ex:'Même travail en moins de temps : la puissance est plus grande.'}]
},

ec:{
idee:'L’énergie cinétique est l’énergie du **mouvement**. Elle grandit comme le carré de la vitesse : c’est pour cela que les accidents à grande vitesse sont si graves.',
blocs:[
{t:'Vitesse double, énergie quadruple',w:'freinage',p:[
 'E_{c} = {{1//2}} m v². La vitesse est au carré : à 100 km/h, une voiture a 4 fois plus d’énergie qu’à 50 km/h, et pas seulement 2 fois plus.',
 'Pour s’arrêter, les freins doivent faire disparaître toute cette énergie. Avec une force de freinage constante, la distance de freinage est proportionnelle à E_{c}. Fais varier la vitesse et regarde la distance grandir.']},
{t:'Le théorème de l’énergie cinétique',p:[
 'Chaque force qui travaille ajoute ou retire de l’énergie cinétique. Le bilan s’écrit : ΔE_{c} = E_{c}(B) − E_{c}(A) = ΣW([[F]]), la somme des travaux de toutes les forces entre A et B.',
 'Une force motrice accélère, une force résistante freine, une force perpendiculaire ne change pas la vitesse. Ce théorème vaut dans un référentiel galiléen, comme le référentiel terrestre pour des mouvements courts.'],
 ol:['Préciser le système et le référentiel.','Faire le bilan des forces.','Calculer le travail de chaque force entre A et B.','Écrire ΔE_{c} = ΣW et résoudre.']},
{t:'La chute libre en une ligne',p:[
 'Une bille lâchée sans vitesse tombe d’une hauteur h. Seul le poids travaille : W = mgh. Le théorème donne {{1//2}}mv² − 0 = mgh, donc v = √(2gh).',
 'La masse a disparu du résultat : sans frottement, une bille de plomb et une bille de verre arrivent au sol à la même vitesse. Galilée l’avait compris il y a quatre siècles.']},
{t:'Et quand ça tourne ?',p:[
 'Une roue qui tourne sur place a une énergie cinétique, même si son centre ne bouge pas. On l’écrit E_{c} = {{1//2}} J_{Δ} ω², où ω est la vitesse angulaire.',
 'J_{Δ}, le moment d’inertie, joue le rôle de la masse : il est d’autant plus grand que la matière est loin de l’axe. Pour un anneau de masse m et de rayon R, J_{Δ} = mR².']}],
lecture:{t:'Lire les formules',rows:[
 ['E_{c} = {{1//2}} m v²','l’énergie cinétique de translation','en J, avec m en kg et v en m/s'],
 ['E_{c} = {{1//2}} J_{Δ} ω²','l’énergie cinétique de rotation','J_{Δ} en kg·m², ω en rad/s'],
 ['ΔE_{c} = ΣW','le théorème de l’énergie cinétique','dans un référentiel galiléen'],
 ['v = √(2gh)','la vitesse après une chute h sans frottement','elle ne dépend pas de la masse']]},
guide:{enonce:'Une voiture de 800 kg roule à 54 km/h. Elle freine et s’arrête en 30 m sur une route horizontale. Calculer la force de freinage, supposée constante.',etapes:[
 ['v = {{54//3,6}} = 15 m/s.','On convertit avant tout calcul.'],
 ['E_{c} = {{1//2}} × 800 × 15² = 90 000 J.','C’est l’énergie initiale ; à l’arrêt, E_{c} = 0.'],
 ['Théorème : 0 − 90 000 = −f × 30.','Le poids et la réaction ne travaillent pas sur une route horizontale ; le freinage est résistant.'],
 ['f = {{90 000//30}} = 3 000 N.','On isole f.']]},
piege:'Convertis la vitesse en m/s, et n’oublie pas le carré : à une vitesse 2 fois plus grande, il faut 4 fois plus de distance pour s’arrêter.',
verif:[
 {q:'Un objet de 2 kg va à 3 m/s. Son énergie cinétique est :',ok:'9 J',no:['3 J','18 J'],ex:'E_{c} = 0,5 × 2 × 3² = 9 J.'},
 {q:'Une voiture passe de 50 km/h à 100 km/h. Sa distance de freinage est multipliée par :',ok:'4',no:['2','8'],ex:'Elle est proportionnelle à E_{c}, donc à v².'},
 {q:'Un objet tombe de 20 m sans frottement et sans vitesse initiale (g = 10 N/kg). Sa vitesse à l’arrivée est :',ok:'20 m/s',no:['200 m/s','400 m/s'],ex:'v = √(2 × 10 × 20) = √400 = 20 m/s.'},
 {q:'Une force perpendiculaire au déplacement :',ok:'ne modifie pas l’énergie cinétique',no:['augmente l’énergie cinétique','diminue l’énergie cinétique'],ex:'Son travail est nul.'}]
},

ep:{
idee:'L’énergie potentielle est de l’énergie **en réserve**, due à la position. Sans frottement, elle s’échange avec l’énergie cinétique, et leur somme ne change pas.',
blocs:[
{t:'Le pendule échange ses énergies',w:'pendule',p:[
 'En haut, le pendule s’arrête un instant : toute son énergie est potentielle. En bas, il va le plus vite : toute son énergie est cinétique. Entre les deux, l’une se transforme en l’autre.',
 'Sans frottement, la somme E_{m} = E_{c} + E_{p} reste constante : la barre verte ne bouge pas. Ajoute des frottements : E_{m} diminue à chaque aller-retour, et l’énergie perdue chauffe l’air et l’axe.']},
{t:'L’énergie potentielle de pesanteur',p:[
 'Monter un seau d’eau sur le toit demande du travail. Cette énergie n’est pas perdue : elle est stockée dans la position du seau. S’il tombe, elle redevient du mouvement.',
 'E_{pp} = m g z, où z est l’altitude sur un axe vertical orienté vers le haut, comptée à partir d’un niveau de référence choisi. Changer de référence change la valeur de E_{pp}, mais pas ses variations.']},
{t:'L’énergie potentielle élastique',p:[
 'Un ressort comprimé ou étiré stocke aussi de l’énergie : c’est elle qui propulse la pierre d’un lance-pierre. E_{pe} = {{1//2}} k x², avec k la raideur et x l’allongement en mètres.',
 'Le carré compte encore : un ressort deux fois plus comprimé stocke quatre fois plus d’énergie.']},
{t:'Conserver ou perdre l’énergie mécanique',p:[
 'Sans frottement, E_{m} se conserve : on peut calculer une vitesse à partir d’une hauteur, sans connaître la forme du trajet. Un toboggan de 5 m de haut donne v = √(2 × 10 × 5) = 10 m/s en bas, qu’il soit droit ou en spirale.',
 'Avec des frottements, ΔE_{m} = W([[f]]) < 0. L’énergie n’est pas détruite : elle devient de la chaleur.']}],
lecture:{t:'Lire les formules',rows:[
 ['E_{pp} = m g z','l’énergie potentielle de pesanteur','z vers le haut, depuis la référence'],
 ['E_{pe} = {{1//2}} k x²','l’énergie potentielle élastique','k en N/m, x en m'],
 ['E_{m} = E_{c} + E_{p}','l’énergie mécanique','en joules'],
 ['ΔE_{m} = W([[f]])','la variation due aux frottements','négative : l’énergie devient chaleur']]},
guide:{enonce:'Un enfant de 25 kg part du repos en haut d’un toboggan de 4 m de haut. Il arrive en bas à 8 m/s (g = 10 N/kg). Quelle énergie a été perdue en frottements ?',etapes:[
 ['En haut : E_{m} = E_{c} + E_{p} = 0 + 25 × 10 × 4 = 1 000 J.','Référence en bas du toboggan, départ sans vitesse.'],
 ['En bas : E_{m} = {{1//2}} × 25 × 8² + 0 = 800 J.','En bas, z = 0, donc E_{p} = 0.'],
 ['ΔE_{m} = 800 − 1 000 = −200 J.','E_{m} a diminué : il y a eu des frottements.'],
 ['200 J ont été transformés en chaleur.','Sans frottement, il serait arrivé à √(2 × 10 × 4) ≈ 8,9 m/s.']]},
piege:'Précise toujours la référence des énergies potentielles. Et vérifie l’orientation de l’axe : dans E_{pp} = m g z, z augmente vers le haut.',
verif:[
 {q:'Un objet de 3 kg est à 2 m au-dessus de la référence (g = 10 N/kg). Son énergie potentielle de pesanteur vaut :',ok:'60 J',no:['6 J','30 J'],ex:'E_{pp} = 3 × 10 × 2 = 60 J.'},
 {q:'Au point le plus bas d’un pendule sans frottement :',ok:'l’énergie cinétique est maximale',no:['l’énergie mécanique est maximale','la vitesse est nulle'],ex:'Toute l’énergie potentielle s’est transformée en énergie cinétique ; l’énergie mécanique, elle, est constante.'},
 {q:'On comprime deux fois plus un ressort. Son énergie élastique est multipliée par :',ok:'4',no:['2','8'],ex:'E_{pe} = ½ k x² est proportionnelle à x².'},
 {q:'Avec des frottements, l’énergie mécanique d’un objet :',ok:'diminue',no:['reste constante','augmente'],ex:'Les frottements transforment une partie de l’énergie en chaleur.'}]
},

calo:{
idee:'La chaleur est de l’énergie qui **passe du chaud vers le froid**. On la mesure par ce qu’elle produit : une élévation de température ou un changement d’état.',
blocs:[
{t:'Le mélange trouve un compromis',w:'melange',p:[
 'Verse de l’eau chaude dans de l’eau froide : l’eau chaude cède de la chaleur, l’eau froide en reçoit, jusqu’à ce que les deux aient la même température. Dans un récipient isolé, rien ne s’échappe : la chaleur cédée est égale à la chaleur reçue.',
 'Fais varier les masses et les températures. Avec deux masses égales, la température finale est la moyenne des deux. Sinon, la plus grande masse tire la température finale vers la sienne.']},
{t:'Combien de chaleur pour chauffer ?',p:[
 'Chauffer 2 kg d’eau demande deux fois plus d’énergie que 1 kg. Chauffer de 40 °C demande deux fois plus que de 20 °C. Et l’eau demande plus d’énergie que le fer pour la même élévation : chaque matière a sa **capacité thermique massique** c.',
 'Q = m c (θ_{f} − θ_{i}). Pour l’eau, c ≈ 4 180 J·kg⁻¹·K⁻¹ : il faut 4 180 J pour chauffer 1 kg d’eau de 1 °C. C’est beaucoup, et c’est pour cela que l’océan adoucit le climat de Dakar.']},
{t:'Le palier : de la chaleur qui ne chauffe pas',fig:'palier',p:[
 'Chauffe de la glace à −20 °C. Sa température monte jusqu’à 0 °C, puis reste bloquée tant qu’il reste de la glace. La chaleur reçue sert à défaire la glace, pas à la réchauffer : c’est un **palier** de changement d’état.',
 'Q = m L, où L est la chaleur latente : 334 kJ par kilogramme pour faire fondre la glace, 2 260 kJ par kilogramme pour vaporiser l’eau. La transpiration rafraîchit, car l’eau qui s’évapore emporte beaucoup de chaleur.']},
{t:'Le calorimètre et la méthode des mélanges',p:[
 'Un calorimètre est un récipient isolé, comme une bouteille thermos. On y mélange des corps à des températures différentes, et on écrit que la somme de toutes les chaleurs échangées est nulle : Q_{1} + Q_{2} + … = 0.',
 'Le calorimètre se réchauffe lui aussi : on en tient compte avec sa capacité thermique C, en J/K. Il échange Q = C (θ_{f} − θ_{i}).']}],
lecture:{t:'Lire les formules',rows:[
 ['Q = m c (θ_{f} − θ_{i})','la chaleur pour changer la température','Q en J, m en kg, c en J·kg⁻¹·K⁻¹'],
 ['Q = m L','la chaleur pour changer d’état','à température constante'],
 ['Q > 0 ; Q < 0','le corps reçoit ; le corps cède','le signe donne le sens de l’échange'],
 ['ΣQ = 0','un système isolé','la méthode des mélanges']]},
guide:{enonce:'On verse 300 g d’eau à 80 °C dans 200 g d’eau à 20 °C, dans un calorimètre de capacité thermique négligeable. Calculer la température finale.',etapes:[
 ['Q_{1} = 0,300 × c × (θ_{f} − 80) et Q_{2} = 0,200 × c × (θ_{f} − 20).','On écrit la chaleur échangée par chaque eau, avec la même inconnue θ_{f}.'],
 ['Q_{1} + Q_{2} = 0.','Le calorimètre est isolé, et sa capacité est négligeable.'],
 ['0,3 (θ_{f} − 80) + 0,2 (θ_{f} − 20) = 0, donc 0,5 θ_{f} = 24 + 4.','c se simplifie, car c’est la même eau.'],
 ['θ_{f} = {{28//0,5}} = 56 °C.','C’est plus près de 80 °C, car l’eau chaude est la plus abondante.']]},
piege:'Écris toujours θ_{f} − θ_{i}, la température finale moins l’initiale : le signe de Q en découle. Et n’oublie pas le calorimètre quand sa capacité thermique est donnée.',
verif:[
 {q:'Pour chauffer 2 kg d’eau de 10 °C (c = 4 180 J·kg⁻¹·K⁻¹), il faut :',ok:'83 600 J',no:['8 360 J','41 800 J'],ex:'Q = 2 × 4 180 × 10.'},
 {q:'On mélange 100 g d’eau à 20 °C et 100 g d’eau à 50 °C, sans perte. La température finale est :',ok:'35 °C',no:['70 °C','30 °C'],ex:'Les masses sont égales : c’est la moyenne de 20 et 50.'},
 {q:'Pendant l’ébullition de l’eau pure, sous pression constante, sa température :',ok:'reste constante',no:['augmente','diminue'],ex:'La chaleur reçue sert au changement d’état.'},
 {q:'Un morceau de fer chaud plongé dans de l’eau froide :',ok:'cède de la chaleur : Q < 0',no:['reçoit de la chaleur : Q > 0','n’échange rien'],ex:'La chaleur passe du chaud vers le froid.'}]
},

cham:{
idee:'Deux charges s’attirent ou se repoussent **sans se toucher**. Le champ électrique décrit cette influence en chaque point de l’espace.',
blocs:[
{t:'Attraction, répulsion et distance',w:'coulomb',p:[
 'Frotte une règle en plastique sur tes cheveux : elle attire des petits morceaux de papier. Les charges de signes contraires s’attirent, celles de même signe se repoussent.',
 'La force est donnée par la **loi de Coulomb** : F = k {{|q q′|//d²}}. Elle diminue vite avec la distance : divise d par 2, et la force est multipliée par 4. Les deux charges subissent des forces de même valeur et de sens opposés.']},
{t:'Le champ : une carte des forces',fig:'lignes',p:[
 'Une charge q crée autour d’elle un **champ électrostatique** [[E]]. Toute charge q′ placée en un point subit alors la force [[F]] = q′[[E]]. Le champ existe même s’il n’y a pas de charge pour le ressentir, comme le relief existe même sans randonneur.',
 'Le champ d’une charge positive s’en éloigne, celui d’une charge négative se dirige vers elle. Entre deux plaques parallèles chargées, il est le même partout : il est **uniforme**, dirigé de la plaque + vers la plaque −, et vaut E = {{U//d}}.']},
{t:'Le signe de la charge décide du sens',p:[
 '[[F]] = q[[E]] : si q est positive, la force a le sens du champ. Si q est négative, comme pour un électron, la force est de sens contraire.',
 'Entre deux plaques, un proton est donc poussé vers la plaque −, et un électron vers la plaque +. C’est ainsi que les anciens téléviseurs à tube déviaient les électrons pour dessiner l’image.']}],
lecture:{t:'Lire les formules',rows:[
 ['F = k {{|q q′|//d²}}','la loi de Coulomb','k = 9 × 10⁹ SI, q en C, d en m'],
 ['[[F]] = q[[E]]','la force subie par une charge dans un champ','E en V/m, ou en N/C'],
 ['E = k {{|q|//d²}}','le champ d’une charge ponctuelle','il s’éloigne de la charge si q > 0'],
 ['E = {{U//d}}','le champ uniforme entre deux plaques','de la plaque + vers la plaque −']]},
guide:{enonce:'Deux plaques distantes de 5 cm sont soumises à une tension de 1 000 V. Calculer le champ, puis la force subie par un électron (e = 1,6 × 10^{−19} C).',etapes:[
 ['E = {{U//d}} = {{1 000//0,05}} = 20 000 V/m.','La distance est en mètres.'],
 ['F = |q| E = 1,6 × 10^{−19} × 2 × 10⁴ = 3,2 × 10^{−15} N.','On calcule la valeur avec |q|.'],
 ['L’électron est négatif : [[F]] est de sens contraire à [[E]].','Il est attiré par la plaque +.'],
 ['Son poids, environ 9 × 10^{−30} N, est négligeable.','m g = 9,1 × 10^{−31} × 10 : la force électrique domine largement.']]},
piege:'Dans la loi de Coulomb, la distance est au carré et en mètres. Et pour une charge négative, la force est opposée au champ.',
verif:[
 {q:'Deux charges positives :',ok:'se repoussent',no:['s’attirent','n’agissent pas l’une sur l’autre'],ex:'Des charges de même signe se repoussent.'},
 {q:'On divise par 3 la distance entre deux charges. La force est :',ok:'multipliée par 9',no:['multipliée par 3','divisée par 9'],ex:'F est proportionnelle à 1/d².'},
 {q:'Entre deux plaques chargées, le champ est dirigé :',ok:'de la plaque + vers la plaque −',no:['de la plaque − vers la plaque +','parallèlement aux plaques'],ex:'C’est le sens de la force sur une charge positive.'},
 {q:'Une tension de 600 V entre deux plaques distantes de 3 cm crée un champ de :',ok:'20 000 V/m',no:['200 V/m','18 V/m'],ex:'E = U / d = 600 / 0,03.'}]
},

tfe:{
idee:'Une tension, c’est une **différence d’altitude électrique**. Une charge qui la franchit gagne ou perd de l’énergie, comme une bille qui descend une pente.',
blocs:[
{t:'Le potentiel, une altitude électrique',fig:'potentiel',p:[
 'Une bille roule spontanément vers le bas. De même, une charge positive va spontanément des potentiels élevés vers les potentiels bas, dans le sens du champ : le champ est dirigé vers les potentiels décroissants.',
 'Un électron, négatif, fait l’inverse : il remonte vers les potentiels élevés. C’est pour cela qu’il est attiré par la plaque +.']},
{t:'Le travail ne dépend que du départ et de l’arrivée',p:[
 'Comme le poids, la force électrostatique est conservative : son travail de A à B ne dépend pas du chemin suivi. W_{AB} = q(V_{A} − V_{B}) = q U_{AB}.',
 'Dans un champ uniforme, U_{AB} = [[E]]·[[AB]] = E × AB × cos α. Seul le déplacement parallèle au champ compte, comme seule la descente compte pour le poids.']},
{t:'Accélérer une particule',w:'accel',p:[
 'Entre deux plaques, une particule chargée partie du repos est accélérée. Toute l’énergie gagnée devient cinétique : {{1//2}} m v² = |q| U.',
 'Choisis la particule et la tension. Sous 100 V, un électron gagne 100 eV : l’**électronvolt** est l’énergie gagnée par une charge e sous 1 V, soit 1,6 × 10^{−19} J. Un proton gagne la même énergie, mais il est 1 836 fois plus lourd : il va beaucoup moins vite.']},
{t:'L’énergie potentielle électrostatique',p:[
 'Une charge q placée en un point de potentiel V possède l’énergie potentielle E_{p} = q V, à une constante près. Le travail de la force est l’opposé de la variation de cette énergie : W_{AB} = E_{p}(A) − E_{p}(B).',
 'Si aucune autre force ne travaille, l’énergie totale se conserve : E_{c} + qV reste constante. Ce que la charge perd en énergie potentielle, elle le gagne en énergie cinétique.']}],
lecture:{t:'Lire les formules',rows:[
 ['W_{AB} = q U_{AB}','le travail de la force électrostatique','il ne dépend pas du chemin'],
 ['U_{AB} = V_{A} − V_{B}','la tension entre A et B','en volts'],
 ['E_{p} = q V','l’énergie potentielle électrostatique','définie à une constante près'],
 ['1 eV = 1,6 × 10^{−19} J','l’électronvolt','l’énergie d’une charge e sous 1 V']]},
guide:{enonce:'Un proton (m = 1,67 × 10^{−27} kg, q = 1,6 × 10^{−19} C) part du repos et est accéléré sous 1 000 V. Calculer son énergie cinétique, puis sa vitesse.',etapes:[
 ['W = q U = 1,6 × 10^{−19} × 1 000 = 1,6 × 10^{−16} J.','Seule la force électrostatique travaille : le poids est négligeable.'],
 ['Théorème de l’énergie cinétique : E_{c} = W = 1,6 × 10^{−16} J, soit 1 000 eV.','Il part du repos.'],
 ['v = √({{2 E_{c}//m}}) = √({{3,2 × 10^{−16}//1,67 × 10^{−27}}}).','On isole v dans E_{c} = {{1//2}} m v².'],
 ['v ≈ 4,4 × 10⁵ m/s.','C’est 440 km par seconde, mais bien moins qu’un électron sous la même tension.']]},
piege:'Garde le signe de q. Pour un électron, q = −e : il va spontanément vers les potentiels élevés, et W = q U_{AB} change de signe avec q.',
verif:[
 {q:'Une charge de +3 µC va de A à B, avec U_{AB} = 50 V. Le travail de la force électrostatique est :',ok:'1,5 × 10⁻⁴ J',no:['−1,5 × 10⁻⁴ J','150 J'],ex:'W = q U_{AB} = 3 × 10⁻⁶ × 50.'},
 {q:'Un électron accéléré depuis le repos sous 500 V gagne une énergie de :',ok:'500 eV',no:['1 eV','0,5 eV'],ex:'E_{c} = |q| U = e × 500 V = 500 eV.'},
 {q:'Le champ électrique est dirigé vers :',ok:'les potentiels décroissants',no:['les potentiels croissants','les charges positives'],ex:'Une charge positive descend les potentiels, dans le sens du champ.'},
 {q:'Le travail de la force électrostatique entre A et B :',ok:'ne dépend pas du chemin suivi',no:['est plus grand sur un chemin plus long','est toujours nul'],ex:'La force électrostatique est conservative : seul compte V_{A} − V_{B}.'}]
},

mel:{
idee:'Presque tout ce qui t’entoure est un **mélange**. Pour séparer ses constituants, on exploite ce qui les rend différents : leur taille, leur densité, leur température d’ébullition.',
blocs:[
{t:'Le verre de bissap',p:[
 'Le jus de bissap est limpide : on n’y voit qu’une seule phase. Pourtant il contient de l’eau, du sucre, des pigments rouges… C’est un **mélange homogène**.',
 'Une eau boueuse, une vinaigrette, du riz dans l’eau : là, on distingue les constituants à l’œil nu. Ce sont des **mélanges hétérogènes**.']},
{t:'Manipule : choisis la bonne méthode',w:'separer',p:[
 'Chaque méthode exploite une différence entre les constituants. Essaie les trois méthodes sur chaque mélange : certaines marchent, d’autres ratent, et le rater est aussi instructif.']},
{t:'Pourquoi chaque méthode marche',ol:[
 '**Décantation** : on laisse reposer, le constituant le plus dense descend. Elle sépare deux liquides qui ne se mélangent pas, ou un solide lourd d’un liquide.',
 '**Filtration** : le papier filtre est percé de trous minuscules. Les grains solides, trop gros, restent dessus ; le liquide passe. Elle sépare un solide d’un liquide.',
 '**Distillation** : on chauffe. Le constituant qui bout le plus bas s’évapore le premier, puis se condense dans le réfrigérant. Elle seule sépare un mélange homogène comme l’eau salée.']},
{t:'Manipule : la carte d’identité d’un corps pur',w:'ebullition',p:[
 'Un **corps pur** ne contient qu’une seule espèce chimique. Il a des constantes fixes : sous la pression normale, l’eau pure fond à 0 °C et bout à 100 °C, toujours.',
 'Chauffe les deux béchers et compare les deux courbes.']},
{t:'Corps pur simple ou composé',p:[
 'Un corps pur **simple** est formé d’un seul élément : le dioxygène O_{2}, le fer Fe, le diazote N_{2}.',
 'Un corps pur **composé** est formé de plusieurs éléments, toujours dans les mêmes proportions : l’eau H_{2}O, le dioxyde de carbone CO_{2}, le sel NaCl. L’électrolyse casse l’eau en dihydrogène et en dioxygène : c’est la preuve qu’elle est composée.']}],
lecture:{t:'Lire les mots du chapitre',rows:[
 ['mélange homogène','une seule phase visible','eau salée, air, bissap'],
 ['mélange hétérogène','plusieurs phases visibles','eau + huile, eau boueuse'],
 ['corps pur','une seule espèce chimique','températures de fusion et d’ébullition fixes'],
 ['palier','température constante pendant un changement d’état','la signature d’un corps pur']]},
guide:{enonce:'On veut récupérer de l’eau pure et du sel à partir d’une eau salée boueuse. Propose un protocole.',etapes:[
 ['On filtre d’abord.','La boue est un solide en suspension : le filtre la retient. Le filtrat est limpide, mais encore salé.'],
 ['On distille le filtrat.','Le sel est dissous : seule une méthode qui exploite l’ébullition peut le séparer de l’eau.'],
 ['L’eau pure coule dans le tube, le sel reste dans le ballon.','L’eau bout à 100 °C, le sel ne s’évapore pas.'],
 ['On vérifie la pureté de l’eau : elle doit bouillir à 100 °C, avec un palier.','Un palier de température prouve qu’on a un corps pur.']]},
piege:'Limpide ne veut pas dire pur : l’eau minérale et l’eau salée sont des mélanges homogènes. Seules les constantes physiques, comme le palier d’ébullition, prouvent qu’un corps est pur.',
verif:[
 {q:'Pour séparer le sable de l’eau, la méthode la plus simple est :',ok:'la filtration',no:['la distillation','l’ébullition'],ex:'Le sable est un solide non dissous : le papier filtre le retient.'},
 {q:'L’air est :',ok:'un mélange homogène',no:['un corps pur simple','un mélange hétérogène'],ex:'Diazote, dioxygène, argon… on ne distingue pas ses constituants.'},
 {q:'Le dioxygène O_{2} est :',ok:'un corps pur simple',no:['un corps pur composé','un mélange'],ex:'Une seule espèce, formée d’un seul élément : l’oxygène.'},
 {q:'Pendant l’ébullition d’une eau salée, la température :',ok:'continue de monter',no:['reste à 100 °C','descend'],ex:'Un mélange n’a pas de palier : l’eau qui s’évapore rend la solution plus salée, et sa température d’ébullition monte.'}]
},
atom:{
idee:'Un atome, c’est un **noyau** minuscule entouré d’**électrons**. Tout le comportement chimique d’un élément se lit dans une seule chose : la façon dont ses électrons sont rangés.',
blocs:[
{t:'Une bille au milieu du stade',p:[
 'Si le noyau d’un atome avait la taille d’une bille posée au centre d’un stade de football, les électrons tourneraient au niveau des tribunes. Entre les deux : du vide. L’atome est presque entièrement vide !',
 'Le noyau contient des **protons**, de charge +, et des **neutrons**, neutres. Les **électrons**, de charge −, tournent autour. Un atome a autant d’électrons que de protons : il est électriquement neutre.']},
{t:'Lire la carte d’identité du noyau',fig:'noyau',p:[
 'Le symbole ^{A}_{Z}X résume tout. **Z**, le numéro atomique, compte les protons. **A**, le nombre de nucléons, compte protons et neutrons. Il y a donc N = A − Z neutrons.',
 'C’est Z qui fait l’élément : tout atome à 17 protons est du chlore. Le chlore 35 et le chlore 37 ont tous deux 17 protons, mais 18 ou 20 neutrons : ce sont des **isotopes**.']},
{t:'Manipule : remplis les couches',w:'atome',p:[
 'Les électrons se rangent sur des couches : K (2 places), L (8 places), puis M (8 places pour les 18 premiers éléments). On remplit K, puis L, puis M.',
 'Fais varier Z et observe la dernière couche occupée, la **couche externe**. Ses électrons, appelés **électrons de valence**, décident de tout. Puis forme l’ion.']},
{t:'Pourquoi le tableau est rangé ainsi',ol:[
 'La **période**, la ligne du tableau, est le nombre de couches occupées : le sodium K²L⁸M¹ est dans la 3^{e} période.',
 'La **colonne** est le nombre d’électrons externes : le sodium en a 1, il est dans la colonne I. Les éléments d’une même colonne ont le même nombre d’électrons externes, donc des propriétés chimiques semblables : ils forment une **famille**.',
 'Les gaz rares (hélium, néon, argon) ont leur couche externe pleine : ils sont très stables et ne réagissent presque pas.']},
{t:'Pourquoi les atomes deviennent des ions',p:[
 'Les atomes « envient » les gaz rares. Le sodium a 1 électron externe : le perdre est facile, il devient Na^{+}, avec la structure du néon. Le chlore en a 7 : il lui en manque 1, il le gagne et devient Cl^{−}, comme l’argon.',
 'Un ion n’a gagné ou perdu que des électrons. Son noyau n’a pas changé : Na^{+} a toujours 11 protons.']}],
lecture:{t:'Lire les notations',rows:[
 ['^{A}_{Z}X','le noyau de l’élément X','Z protons et A − Z neutrons'],
 ['K²L⁸M¹','la répartition des électrons','2 sur K, 8 sur L, 1 sur M'],
 ['période','nombre de couches occupées','la ligne du tableau'],
 ['Mg^{2+}','ion qui a perdu 2 électrons','12 protons, 10 électrons']]},
guide:{enonce:'Le noyau de l’aluminium s’écrit ^{27}_{13}Al. Donne la composition de l’atome, sa structure électronique, sa place dans le tableau et l’ion qu’il forme.',etapes:[
 ['13 protons, 27 − 13 = 14 neutrons et 13 électrons.','Z compte les protons ; l’atome est neutre.'],
 ['K²L⁸M³.','On remplit K (2), puis L (8) : il reste 3 électrons pour M.'],
 ['3^{e} période, colonne III.','Trois couches occupées, trois électrons externes.'],
 ['Il forme l’ion Al^{3+}.','En perdant 3 électrons, il prend la structure K²L⁸ du néon.']]},
piege:'Un cation a **perdu** des électrons : Na^{+} a moins d’électrons que Na, pas plus de protons. Le signe + vient d’un manque d’électrons.',
verif:[
 {q:'Le noyau ^{23}_{11}Na contient :',ok:'11 protons et 12 neutrons',no:['23 protons et 11 neutrons','11 protons et 23 neutrons'],ex:'Z = 11 protons et N = 23 − 11 = 12 neutrons.'},
 {q:'L’oxygène (Z = 8) a pour structure électronique :',ok:'K²L⁶',no:['K²L⁸','K⁸'],ex:'2 électrons sur K, les 6 autres sur L.'},
 {q:'Le magnésium (K²L⁸M²) forme l’ion :',ok:'Mg^{2+}',no:['Mg^{2−}','Mg^{6−}'],ex:'Perdre 2 électrons est plus facile que d’en gagner 6 : il prend la structure du néon.'},
 {q:'Le chlore 35 et le chlore 37 sont :',ok:'des isotopes',no:['deux éléments différents','des ions'],ex:'Même Z = 17, mais 18 et 20 neutrons.'}]
},
liai:{
idee:'Les atomes s’associent pour atteindre la stabilité des gaz rares : 8 électrons externes, ou 2 pour l’hydrogène. Ils y arrivent en **partageant** des électrons ou en les **échangeant**.',
blocs:[
{t:'Partager pour être plus fort',p:[
 'Deux amis ont chacun une moitié de pain. Ils les assemblent en un sandwich qu’ils partagent : chacun profite du pain entier. C’est l’idée de la **liaison covalente** : deux atomes mettent chacun un électron en commun, et la paire formée, le **doublet**, appartient aux deux.']},
{t:'Manipule : construis des molécules',w:'lewis',p:[
 'Choisis une molécule et rapproche les atomes. Les points bleus sont les électrons externes qui vont se partager. Les paires rouges restent sur leur atome : ce sont les **doublets non liants**.',
 'Compte autour de chaque atome : chaque trait et chaque doublet non liant valent 2 électrons.']},
{t:'Pourquoi H fait 1 liaison et C en fait 4',ol:[
 'L’hydrogène a 1 électron : il lui en manque 1 pour le duet. Il fait **1 liaison**.',
 'L’oxygène a 6 électrons externes : il lui en manque 2. Il fait **2 liaisons** et garde 2 doublets non liants.',
 'L’azote en a 5 : **3 liaisons** et 1 doublet non liant. Le carbone en a 4 : **4 liaisons**, aucun doublet non liant.',
 'Le nombre de liaisons d’un atome est donc le nombre d’électrons qui lui manquent pour en avoir 8 (2 pour H).']},
{t:'Doubles et triples liaisons',p:[
 'Dans CO_{2}, le carbone doit faire 4 liaisons et chaque oxygène 2. La seule solution : O=C=O, deux **doubles liaisons**. Dans N_{2}, chaque azote doit faire 3 liaisons : ils partagent trois doublets, une **triple liaison** N≡N.']},
{t:'Électronégativité : qui tire le plus fort sur le doublet ?',w:'polar',p:[
 'Dans H_{2}, les deux atomes sont identiques : ils tirent sur le doublet avec la même force, et il reste au milieu. Dans HCl, le chlore attire le doublet plus fort que l’hydrogène. Cette aptitude s’appelle l’**électronégativité**, notée χ. Dans le tableau, elle augmente vers la droite et vers le haut : le fluor est le plus électronégatif.',
 'Le doublet se décale vers l’atome le plus électronégatif, qui porte une charge partielle δ− ; l’autre porte δ+. La liaison est **polarisée**. Si l’écart devient très grand, comme entre Na et Cl, un atome garde tout le doublet : la liaison devient ionique.']},
{t:'Manipule : la liaison ionique',w:'ionique',p:[
 'Entre un métal et un non-métal, le partage serait trop inégal : le métal **donne** ses électrons. On obtient des ions de signes contraires, qui s’attirent. Le solide formé est neutre : il faut autant de charges + que de charges −.']}],
lecture:{t:'Lire les formules',rows:[
 ['H−H','une liaison simple : un doublet partagé','2 électrons'],
 ['O=C=O','deux doubles liaisons','le carbone a bien ses 4 liaisons'],
 ['N≡N','une triple liaison','trois doublets partagés'],
 ['MgCl_{2}','un ion Mg^{2+} pour deux ions Cl^{−}','des proportions, pas une molécule']]},
guide:{enonce:'Établis le schéma de Lewis de l’ammoniac NH_{3}.',etapes:[
 ['N : Z = 7, K²L⁵, 5 électrons externes. H : 1 électron.','On part toujours des électrons externes.'],
 ['N doit faire 8 − 5 = 3 liaisons, chaque H en fait 1.','Il manque 3 électrons à N et 1 à chaque H.'],
 ['N au centre, lié aux 3 H par 3 liaisons simples.','L’atome qui fait le plus de liaisons se place au centre.'],
 ['Il reste 5 − 3 = 2 électrons sur N : 1 doublet non liant.','Autour de N : 3 doublets liants + 1 non liant = 8 électrons.']]},
piege:'Dans un schéma de Lewis, n’oublie pas les doublets non liants : sans eux, l’oxygène de l’eau n’aurait que 4 électrons autour de lui.',
verif:[
 {q:'Le nombre de liaisons covalentes que forme habituellement l’azote est :',ok:'3',no:['5','1'],ex:'5 électrons externes : il lui en manque 3 pour l’octet.'},
 {q:'Dans N_{2}, les deux atomes sont liés par :',ok:'une triple liaison',no:['une liaison simple','une liaison ionique'],ex:'Chaque N doit faire 3 liaisons : ils partagent 3 doublets.'},
 {q:'Le composé formé par Ca^{2+} et Cl^{−} a pour formule :',ok:'CaCl_{2}',no:['Ca_{2}Cl','CaCl'],ex:'+2 + 2 × (−1) = 0.'},
 {q:'Dans CH_{4}, le carbone porte :',ok:'4 doublets liants et aucun non liant',no:['2 doublets liants et 2 non liants','4 doublets non liants'],ex:'Ses 4 électrons externes sont tous engagés dans des liaisons avec H.'},
 {q:'Dans la liaison O–H, la charge partielle δ− est portée par :',ok:'l’oxygène',no:['l’hydrogène','aucun des deux atomes'],ex:'L’oxygène (χ = 3,44) est bien plus électronégatif que l’hydrogène (χ = 2,20) : il attire le doublet vers lui.'}]
},
reac:{
idee:'Dans une réaction chimique, rien ne se perd et rien ne se crée : les **atomes** se séparent et se réassemblent autrement. L’équation-bilan est le compte exact de ce réarrangement.',
blocs:[
{t:'Le jeu de construction',p:[
 'Avec les mêmes briques, on peut démonter une maison et construire une voiture : on n’a ajouté aucune brique, on n’en a jeté aucune. Une réaction chimique fait pareil avec les atomes : les molécules changent, les atomes restent.',
 'C’est pour cela que la **masse totale se conserve** : Lavoisier l’a montré en pesant avant et après la réaction.']},
{t:'Manipule : équilibre, puis fais réagir',w:'equil',p:[
 'Ajuste les nombres devant chaque formule jusqu’à avoir autant d’atomes de chaque sorte des deux côtés. Puis fais réagir et suis les atomes un par un.']},
{t:'Pourquoi on ne touche pas aux formules',ol:[
 'La formule dit **ce qu’est** la molécule : H_{2}O, c’est de l’eau. H_{2}O_{2}, c’est une autre substance, l’eau oxygénée.',
 'Le coefficient dit **combien** il y a de molécules : 2 H_{2}O, ce sont deux molécules d’eau.',
 'Équilibrer, c’est donc choisir combien de molécules de chaque sorte réagissent, sans jamais changer leur nature.']},
{t:'L’équation est une recette',p:[
 '2 H_{2} + O_{2} → 2 H_{2}O se lit : 2 molécules de dihydrogène réagissent avec 1 molécule de dioxygène. En paquets : 2 mol avec 1 mol. Les coefficients donnent les **proportions**.',
 'D’où le bilan molaire, pour les quantités qui réagissent : {{n(H_{2})//2}} = {{n(O_{2})//1}} = {{n(H_{2}O)//2}}.']},
{t:'Manipule : qui manque le premier ?',w:'limitant',p:[
 'Pour un thiéboudienne, s’il te reste du riz mais plus de poisson, tu ne peux plus faire de plat : le poisson est **limitant**. En chimie, le réactif limitant est celui qui est épuisé le premier. Compare les rapports n / coefficient : le plus petit désigne le limitant.']}],
lecture:{t:'Lire une équation',rows:[
 ['2 H_{2}O','deux molécules d’eau','2 devant est un coefficient, le petit 2 fait partie de la formule'],
 ['→','se transforme en','réactifs à gauche, produits à droite'],
 ['{{n//a}}','quantité divisée par son coefficient','on compare ces rapports'],
 ['réactif limitant','celui qui est épuisé en premier','il fixe la quantité de produit']]},
guide:{enonce:'On brûle 0,2 mol de méthane dans 0,3 mol de dioxygène : CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O. Quel est le réactif limitant ? Quelle quantité d’eau obtient-on ?',etapes:[
 ['{{n(CH_{4})//1}} = 0,2 et {{n(O_{2})//2}} = 0,15.','On divise chaque quantité par son coefficient.'],
 ['Le plus petit rapport est 0,15 : O_{2} est limitant.','Le dioxygène sera épuisé avant le méthane.'],
 ['Il réagit 0,15 mol de CH_{4} : il en reste 0,05 mol.','Pour 2 mol de O_{2}, il faut 1 mol de CH_{4}.'],
 ['n(H_{2}O) = 2 × 0,15 = 0,3 mol.','Le coefficient de l’eau est 2.']]},
piege:'Pour trouver le limitant, compare n / coefficient, jamais les quantités seules ni les masses : 0,3 mol de O_{2} paraît plus que 0,2 mol de CH_{4}, et pourtant c’est O_{2} qui manque.',
verif:[
 {q:'N_{2} + a H_{2} → 2 NH_{3}. Le coefficient a vaut :',ok:'3',no:['2','6'],ex:'À droite, 2 × 3 = 6 atomes H, donc 3 H₂.'},
 {q:'Pour équilibrer une équation, on peut modifier :',ok:'les coefficients seulement',no:['les indices des formules','les coefficients et les indices'],ex:'Changer un indice changerait la substance.'},
 {q:'2 H_{2} + O_{2} → 2 H_{2}O, avec 3 mol de H_{2} et 2 mol de O_{2}. Le réactif limitant est :',ok:'H_{2}',no:['O_{2}','aucun des deux'],ex:'3 / 2 = 1,5 et 2 / 1 = 2 : le plus petit rapport est celui de H₂.'}]
},
sol:{
idee:'Une solution, c’est un **soluté** dissous dans un **solvant**. Sa concentration dit combien de soluté il y a par litre, et son pH dit si elle est acide ou basique.',
blocs:[
{t:'Le sucre dans le café Touba',p:[
 'Deux cuillères de sucre dans une petite tasse, ou deux cuillères dans un grand bol : le café de la tasse est plus sucré. Même quantité de sucre, volume plus petit : la **concentration** est plus grande.',
 'C’est exactement C = {{n//V}} : la quantité de soluté divisée par le volume de solution, en mol/L. Avec la masse, on parle de concentration massique C_{m} = {{m//V}}, en g/L.']},
{t:'Pourquoi C_{m} = C × M',p:[
 'Chaque mole de soluté pèse M grammes. S’il y a C moles par litre, il y a C × M grammes par litre. Une solution de sel NaCl à 0,1 mol/L contient 0,1 × 58,5 = 5,85 g de sel par litre.']},
{t:'Manipule : dilue une solution',w:'dilution',p:[
 'Diluer, c’est ajouter du solvant. On prélève un volume V_{i} de solution mère, on le verse dans une fiole jaugée, puis on complète avec de l’eau jusqu’au trait de jauge.',
 'Observe les points blancs : ce sont les particules de soluté. L’eau ajoutée ne les fait pas disparaître.']},
{t:'Pourquoi C_{i}V_{i} = C_{f}V_{f}',ol:[
 'La quantité de soluté prélevée est n = C_{i} × V_{i}.',
 'L’eau ajoutée n’apporte aucun soluté : on retrouve la même quantité dans la fiole, n = C_{f} × V_{f}.',
 'Donc C_{i}V_{i} = C_{f}V_{f}. Si le volume est multiplié par 5, la concentration est divisée par 5.']},
{t:'Acide, neutre ou basique',p:[
 'Le **pH** mesure l’acidité, de 0 à 14. À 25 °C : pH < 7, acide (jus de citron, vinaigre) ; pH = 7, neutre (eau pure) ; pH > 7, basique (eau de Javel, savon).',
 'Le **BBT** est un indicateur coloré : jaune en milieu acide, vert en milieu neutre, bleu en milieu basique. Une solution acide est riche en ions H_{3}O^{+}, une solution basique en ions OH^{−}.']},
{t:'Manipule : verse la soude goutte à goutte',w:'bbt',p:[
 'Le bécher contient 20 mL d’acide chlorhydrique à 0,1 mol/L et quelques gouttes de BBT. Verse la soude et observe la couleur et la courbe. Les ions OH^{−} versés détruisent les ions H_{3}O^{+} : H_{3}O^{+} + OH^{−} → 2 H_{2}O.',
 'À l’**équivalence**, on a versé exactement autant d’ions OH^{−} qu’il y avait d’ions H_{3}O^{+} : C_{a}V_{a} = C_{b}V_{bE}. C’est ainsi qu’on mesure une concentration inconnue : c’est un **dosage**.']}],
lecture:{t:'Lire les formules',rows:[
 ['C = {{n//V}}','concentration molaire','en mol/L, avec V en litres'],
 ['C_{m} = C × M','concentration massique','en g/L'],
 ['C_{i}V_{i} = C_{f}V_{f}','le soluté se conserve pendant une dilution','V_{i} et V_{f} dans la même unité'],
 ['C_{a}V_{a} = C_{b}V_{bE}','relation à l’équivalence','acide fort et base forte, une seule acidité']]},
guide:{enonce:'On veut préparer 250 mL de solution à 0,02 mol/L à partir d’une solution mère à 0,1 mol/L. Quel volume faut-il prélever, et comment faire ?',etapes:[
 ['V_{i} = {{C_{f}V_{f}//C_{i}}} = {{0,02 × 250//0,1}} = 50 mL.','On isole V_{i} dans C_{i}V_{i} = C_{f}V_{f}.'],
 ['On prélève 50 mL avec une pipette jaugée.','La pipette jaugée mesure un volume précis.'],
 ['On les verse dans une fiole jaugée de 250 mL et on complète avec de l’eau distillée jusqu’au trait de jauge.','Le volume final doit être exactement 250 mL.'],
 ['On bouche et on agite.','Pour obtenir une solution homogène.']]},
piege:'Dans C = n / V, le volume est celui de la **solution**, et il s’exprime en **litres** : 250 mL = 0,25 L.',
verif:[
 {q:'On dissout 0,5 mol de sucre pour obtenir 2 L de solution. La concentration est :',ok:'0,25 mol/L',no:['1 mol/L','4 mol/L'],ex:'C = 0,5 / 2.'},
 {q:'On dilue une solution 5 fois. Sa concentration est :',ok:'divisée par 5',no:['multipliée par 5','inchangée'],ex:'Même quantité de soluté dans un volume 5 fois plus grand.'},
 {q:'Une solution de pH = 11, avec du BBT, est :',ok:'bleue',no:['jaune','verte'],ex:'pH > 7 : milieu basique, le BBT est bleu.'},
 {q:'À l’équivalence d’un dosage de HCl par la soude :',ok:'n(H_{3}O^{+}) initial = n(OH^{−}) versé',no:['le pH vaut 14','le BBT est jaune'],ex:'Les deux réactifs ont été mélangés dans les proportions de l’équation.'}]
},
orga:{
idee:'La chimie organique est la chimie du **carbone**. Avec ses 4 liaisons, il forme des chaînes, des branches et des cycles : des millions de molécules, du sucre au plastique.',
blocs:[
{t:'D’où vient le mot « organique » ?',p:[
 'On croyait autrefois que ces molécules ne pouvaient être fabriquées que par les êtres vivants : sucre de canne, huile d’arachide, coton… En 1828, Wöhler fabrique de l’urée au laboratoire et la frontière tombe. Aujourd’hui, la chimie organique étudie tous les **composés du carbone**, sauf quelques composés simples comme CO, CO_{2} et les carbonates.',
 'Une expérience simple : chauffe du sucre jusqu’à ce qu’il noircisse. Le résidu noir, c’est du carbone.']},
{t:'Le carbone a quatre mains',fig:'tetra',p:[
 'Le carbone a 4 électrons externes : il forme **4 liaisons**, toujours. Ces liaisons pointent vers les sommets d’un tétraèdre, à 109,5° les unes des autres.',
 'Il peut se lier à lui-même : c’est ce qui permet les longues chaînes. Les autres atomes suivent leurs propres règles : H fait 1 liaison, O en fait 2, N en fait 3.']},
{t:'Manipule : mêmes atomes, autre molécule',w:'isomeres',p:[
 'Des **isomères** ont la même formule brute, mais des enchaînements différents. Fais défiler les isomères et regarde les atomes se réarranger.']},
{t:'Trouver la formule d’un composé',ol:[
 'On brûle un échantillon : tout le carbone part en CO_{2}, tout l’hydrogène en H_{2}O. En pesant ces produits, on obtient les pourcentages massiques %C, %H et %O.',
 'Pour C_{x}H_{y}O_{z} de masse molaire M : {{12x//%C}} = {{y//%H}} = {{16z//%O}} = {{M//100}}. Chaque élément pèse, dans la molécule, la part qui correspond à son pourcentage.',
 'Pour un gaz, on trouve M avec sa densité par rapport à l’air : M = 29 d, car une mole d’air pèse environ 29 g.']}],
lecture:{t:'Lire les formules',rows:[
 ['C_{4}H_{10}','formule brute : quels atomes, et combien','ne dit pas comment ils sont liés'],
 ['CH_{3}−CH_{2}−CH_{3}','formule semi-développée','montre l’enchaînement des carbones'],
 ['d','densité d’un gaz par rapport à l’air','M = 29 d'],
 ['isomères','même formule brute, formules développées différentes','propriétés différentes']]},
guide:{enonce:'Un composé C_{x}H_{y}O_{z} a une densité de vapeur d = 1,59. L’analyse donne %C = 52,2 et %H = 13,0. Trouve sa formule brute.',etapes:[
 ['M = 29 × 1,59 ≈ 46 g/mol.','La densité donne la masse molaire.'],
 ['%O = 100 − 52,2 − 13,0 = 34,8.','Les trois pourcentages font 100.'],
 ['x = {{46 × 52,2//1200}} ≈ 2 ; y = {{46 × 13,0//100}} ≈ 6 ; z = {{46 × 34,8//1600}} ≈ 1.','On isole chaque inconnue dans l’égalité des rapports.'],
 ['Formule brute : C_{2}H_{6}O.','Vérification : 2 × 12 + 6 + 16 = 46.']]},
piege:'Après une combustion, tout le carbone est dans le CO_{2} et tout l’hydrogène dans l’eau. L’oxygène, lui, vient en partie du dioxygène de l’air : on trouve donc %O par différence.',
verif:[
 {q:'Dans une molécule organique, un atome de carbone forme :',ok:'4 liaisons',no:['2 liaisons','6 liaisons'],ex:'4 électrons externes : il lui en manque 4 pour l’octet.'},
 {q:'Le butane et le méthylpropane sont :',ok:'des isomères',no:['la même molécule','des isotopes'],ex:'Même formule C₄H₁₀, enchaînements différents.'},
 {q:'Un gaz a une masse molaire de 58 g/mol. Sa densité par rapport à l’air vaut :',ok:'2',no:['29','0,5'],ex:'d = M / 29 = 58 / 29.'},
 {q:'Parmi ces composés, lequel n’est pas organique ?',ok:'CO_{2}',no:['CH_{4}','C_{2}H_{6}O'],ex:'CO₂ fait partie des exceptions : on le range en chimie minérale.'}]
},
alca:{
idee:'Les alcanes sont les hydrocarbures les plus simples : des chaînes de carbones reliés par des liaisons simples, entourées d’hydrogènes. Ce sont nos combustibles : le gaz de la bouteille, l’essence, le gasoil.',
blocs:[
{t:'La bouteille de gaz de la cuisine',p:[
 'Le gaz de la bouteille qui fait bouillir le thé ou cuire le riz, c’est surtout du **butane** C_{4}H_{10}, avec du propane. Le gaz naturel, c’est du **méthane** CH_{4}. L’essence et le gasoil sont des mélanges d’alcanes plus longs.']},
{t:'Manipule : construis la chaîne, puis brûle-la',w:'alcane',p:[
 'Ajoute des carbones et observe la formule. Puis brûle la molécule : regarde où finissent chaque carbone et chaque hydrogène.']},
{t:'Pourquoi C_{n}H_{2n+2}',ol:[
 'Chaque carbone a 4 liaisons. Un carbone à l’intérieur de la chaîne en utilise 2 pour ses voisins : il porte 2 H.',
 'Les deux carbones des bouts n’ont qu’un voisin carbone : ils portent 3 H, soit 1 H de plus chacun.',
 'Total : 2n hydrogènes, plus 2 pour les deux bouts, d’où C_{n}H_{2n+2}. On dit qu’un alcane est **saturé** : il ne peut pas porter plus d’H.']},
{t:'Nommer un alcane ramifié',ol:[
 'On cherche la **chaîne la plus longue**, même si elle fait des coudes : elle donne le nom de base (butane, pentane…).',
 'Les branches sont des groupes **alkyles** : méthyl CH_{3}−, éthyl C_{2}H_{5}−.',
 'On numérote la chaîne du côté qui donne aux branches les **plus petits numéros**. Exemple : CH_{3}−CH(CH_{3})−CH_{2}−CH_{3} est le 2-méthylbutane.']},
{t:'Manipule : la substitution par le chlore',w:'chloration',p:[
 'À la lumière, le dichlore réagit avec le méthane. Allume la lumière plusieurs fois et observe ce qui arrive aux atomes d’hydrogène.']},
{t:'D’où viennent les alcanes : le pétrole',w:'colonne',p:[
 'Le pétrole brut est un mélange de centaines d’hydrocarbures, surtout des alcanes. Pour en tirer le gaz, l’essence ou le gazole, on le sépare dans une **colonne de distillation fractionnée**, comme celle de la raffinerie de Mbao, près de Dakar.',
 'Plus une chaîne carbonée est longue, plus sa température d’ébullition est élevée. En bas de la colonne il fait chaud, en haut il fait froid : chaque fraction se condense à la hauteur où la température descend sous sa température d’ébullition. Les fractions lourdes sont ensuite **craquées** : on casse les longues molécules en plus petites, par exemple C_{10}H_{22} → C_{8}H_{18} + C_{2}H_{4}.']}],
lecture:{t:'Lire les formules',rows:[
 ['C_{n}H_{2n+2}','formule générale des alcanes','n = nombre de carbones'],
 ['CH_{3}−','groupe méthyl','une branche à 1 carbone'],
 ['2-méthylbutane','branche méthyl sur le carbone 2 d’une chaîne de 4','les numéros les plus petits'],
 ['substitution','un atome en remplace un autre','CH_{4} + Cl_{2} → CH_{3}Cl + HCl']]},
guide:{enonce:'Écris l’équation de la combustion complète du butane, puis calcule le volume de dioxygène nécessaire pour brûler 1 mol de butane (V_{m} = 24 L/mol).',etapes:[
 ['C_{4}H_{10} + a O_{2} → 4 CO_{2} + 5 H_{2}O.','4 carbones donnent 4 CO₂ ; 10 hydrogènes donnent 5 H₂O.'],
 ['À droite : 4 × 2 + 5 = 13 atomes O, donc a = {{13//2}}.','On compte les O, puis on divise par 2, car le dioxygène est O₂.'],
 ['En nombres entiers : 2 C_{4}H_{10} + 13 O_{2} → 8 CO_{2} + 10 H_{2}O.','On multiplie tout par 2.'],
 ['Pour 1 mol de butane : 6,5 mol de O_{2}, soit 6,5 × 24 = 156 L.','Le bilan molaire suit les coefficients.']]},
piege:'La chaîne principale n’est pas toujours écrite en ligne droite : CH_{3}−CH(CH_{3})−CH_{3} contient 3 carbones en ligne et une branche. Cherche toujours le chemin le plus long.',
verif:[
 {q:'L’alcane à 3 carbones s’appelle :',ok:'le propane',no:['le butane','l’éthane'],ex:'Méthane 1, éthane 2, propane 3, butane 4.'},
 {q:'La combustion complète d’un alcane produit :',ok:'du dioxyde de carbone et de l’eau',no:['du carbone et du dihydrogène','seulement du monoxyde de carbone'],ex:'Tout C finit en CO₂, tout H en H₂O.'},
 {q:'Un alcane a pour masse molaire 44 g/mol. C’est :',ok:'le propane C_{3}H_{8}',no:['le butane C_{4}H_{10}','l’éthane C_{2}H_{6}'],ex:'14n + 2 = 44 donne n = 3.'},
 {q:'Dans CH_{2}Cl_{2}, combien d’atomes H du méthane ont été remplacés ?',ok:'2',no:['1','4'],ex:'Deux substitutions successives : CH₄ → CH₃Cl → CH₂Cl₂.'},
 {q:'Dans la colonne de distillation, l’essence se condense plus haut que le gazole parce que :',ok:'ses molécules sont plus courtes et bouillent plus bas',no:['elle est plus lourde','elle est plus chaude'],ex:'Les chaînes courtes ont une température d’ébullition plus basse : elles restent gazeuses plus longtemps et montent plus haut, là où il fait plus froid.'}]
},
insa:{
idee:'Les alcènes et les alcynes ont une liaison double ou triple entre deux carbones. Cette liaison multiple est une **porte ouverte** : elle peut s’ouvrir pour accrocher de nouveaux atomes.',
blocs:[
{t:'Moins d’hydrogènes',p:[
 'L’éthylène CH_{2}=CH_{2} a 2 H de moins que l’éthane : la double liaison occupe deux liaisons de chaque carbone, il reste moins de place pour les H. Alcènes : C_{n}H_{2n}. Alcynes, avec une triple liaison : C_{n}H_{2n−2}, comme l’acétylène HC≡CH des soudeurs.',
 'L’éthylène est aussi une hormone végétale : c’est lui qui fait mûrir les mangues et les bananes. Une mangue mûre posée près de mangues vertes accélère leur mûrissement.']},
{t:'Manipule : l’addition',w:'addition',p:[
 'Choisis un alcène et un réactif, puis lance l’addition. Regarde la double liaison : l’une de ses deux liaisons s’ouvre et sert à fixer les deux nouveaux atomes.']},
{t:'Pourquoi l’addition, et la règle de Markovnikov',ol:[
 'Une double liaison est faite d’une liaison solide et d’une liaison plus fragile. C’est la fragile qui casse : chacun des deux carbones gagne une place libre.',
 'Avec H_{2}, Cl_{2}, HCl ou H_{2}O, chaque morceau du réactif prend une place : c’est une **addition**. Rien ne part, et le produit est saturé.',
 'Si l’alcène n’est pas symétrique, comme le propène, l’hydrogène se fixe surtout sur le carbone de la double liaison qui porte déjà le plus d’hydrogènes : c’est la **règle de Markovnikov**.']},
{t:'Z ou E : la double liaison ne tourne pas',fig:'ze',p:[
 'Autour d’une liaison simple, les atomes tournent librement. Autour d’une double liaison, c’est impossible : la molécule est bloquée. Dans le but-2-ène, les deux CH_{3} peuvent être du même côté (**Z**) ou de part et d’autre (**E**) : ce sont deux molécules différentes.',
 'Cette isomérie n’existe que si chaque carbone de la double liaison porte deux groupes différents. Le but-1-ène CH_{2}=CH−CH_{2}−CH_{3} n’en a pas : son premier carbone porte deux H.']},
{t:'Manipule : du gaz au plastique',w:'polymere',p:[
 'Les sachets plastiques et les bidons sont en **polyéthylène** : des milliers de molécules d’éthylène accrochées les unes aux autres par addition. C’est une **polymérisation**.']}],
lecture:{t:'Lire les formules',rows:[
 ['C_{n}H_{2n}','alcènes à une double liaison','2 H de moins que l’alcane'],
 ['C_{n}H_{2n−2}','alcynes à une triple liaison','4 H de moins que l’alcane'],
 ['but-2-ène','la double liaison part du carbone 2','CH_{3}−CH=CH−CH_{3}'],
 ['−(CH_{2}−CH_{2})_{n}−','le motif du polyéthylène, répété n fois','n est très grand']]},
guide:{enonce:'On fait réagir de l’eau sur le propène, en milieu acide. Quel produit obtient-on surtout ?',etapes:[
 ['CH_{2}=CH−CH_{3} + H_{2}O → ?','On repère la double liaison, entre C1 et C2.'],
 ['L’eau se coupe en H et OH, qui se fixent sur C1 et C2.','C’est une addition : un morceau de chaque côté.'],
 ['H va sur C1 (CH_{2}, le plus hydrogéné), OH sur C2.','Règle de Markovnikov.'],
 ['Produit majoritaire : CH_{3}−CHOH−CH_{3}, le propan-2-ol.','Le propan-1-ol se forme aussi, mais en petite quantité.']]},
piege:'C_{n}H_{2n} est aussi la formule des cyclanes, comme le cyclohexane C_{6}H_{12} : la formule brute seule ne prouve pas qu’il y a une double liaison. Un alcène décolore l’eau de brome, un cyclane non.',
verif:[
 {q:'La formule brute de l’éthylène est :',ok:'C_{2}H_{4}',no:['C_{2}H_{6}','C_{2}H_{2}'],ex:'Alcène à 2 carbones : 2 × 2 = 4 H.'},
 {q:'L’addition de H_{2} sur l’éthylène donne :',ok:'de l’éthane',no:['de l’éthanol','de l’acétylène'],ex:'La double liaison s’ouvre et chaque carbone reçoit un H : CH₃−CH₃.'},
 {q:'Le but-1-ène présente-t-il une isomérie Z/E ?',ok:'non, son carbone 1 porte deux H',no:['oui, comme le but-2-ène','oui, car il a une double liaison'],ex:'Il faut deux groupes différents sur chaque carbone de la double liaison.'},
 {q:'La polymérisation de l’éthylène est :',ok:'une suite d’additions',no:['une suite de substitutions','une combustion'],ex:'Chaque double liaison s’ouvre pour s’accrocher à la molécule voisine.'}]
},
benz:{
idee:'Le benzène est un hexagone parfait de six carbones. Ses électrons sont partagés par tout le cycle, ce qui le rend si stable qu’il préfère **remplacer** ses hydrogènes plutôt que d’ouvrir ses liaisons.',
blocs:[
{t:'Le rêve de Kekulé',p:[
 'En 1865, le chimiste Kekulé cherchait comment six carbones et six hydrogènes pouvaient former une molécule. Il raconte avoir rêvé d’un serpent qui se mord la queue : un **cycle** ! Le benzène est un hexagone plan dont chaque carbone porte un H.']},
{t:'Manipule : la molécule et ses réactions',w:'benzene',p:[
 'Commence par « La molécule » : regarde les doubles liaisons hésiter entre deux positions. Puis lance les réactions et compare ce qui arrive au cercle.']},
{t:'Pourquoi le benzène est si stable',ol:[
 'Si le benzène avait trois doubles liaisons fixes, il aurait trois liaisons courtes et trois longues. Les mesures montrent six liaisons **identiques**.',
 'Les électrons des « doubles liaisons » ne sont pas sur des liaisons précises : ils sont **délocalisés** sur tout le cycle. On dessine un cercle dans l’hexagone.',
 'Ce partage stabilise beaucoup la molécule. Une addition casserait le cercle : le benzène la refuse autant que possible et préfère la **substitution**, qui garde le cycle intact.']},
{t:'Les dérivés du benzène',p:[
 'En remplaçant un H, on obtient des composés dits **aromatiques** : le chlorobenzène C_{6}H_{5}−Cl, le nitrobenzène C_{6}H_{5}−NO_{2}, le toluène C_{6}H_{5}−CH_{3}. Ils servent à fabriquer des colorants, des médicaments, des plastiques.',
 'Attention : le benzène est **toxique et cancérogène**. On ne le manipule pas au lycée.']}],
lecture:{t:'Lire les formules',rows:[
 ['C_{6}H_{6}','formule brute du benzène','6 C et 6 H'],
 ['C_{6}H_{5}−','groupe phényle','le cycle qui a perdu un H'],
 ['C_{6}H_{5}Cl','chlorobenzène','obtenu par substitution'],
 ['C_{6}H_{12}','cyclohexane','obtenu par addition de 3 H_{2}']]},
guide:{enonce:'On fait réagir 15,6 g de benzène avec du dichlore, en présence de FeCl_{3}. Quelle masse de chlorobenzène peut-on obtenir au maximum ? (C = 12, H = 1, Cl = 35,5 g/mol)',etapes:[
 ['C_{6}H_{6} + Cl_{2} → C_{6}H_{5}Cl + HCl.','C’est une substitution : un Cl remplace un H.'],
 ['M(C_{6}H_{6}) = 78 g/mol, donc n = {{15,6//78}} = 0,2 mol.','n = m / M.'],
 ['Les coefficients sont égaux : on obtient 0,2 mol de C_{6}H_{5}Cl.','1 mol de benzène donne 1 mol de chlorobenzène.'],
 ['M(C_{6}H_{5}Cl) = 72 + 5 + 35,5 = 112,5 g/mol, d’où m = 0,2 × 112,5 = 22,5 g.','m = n × M.']]},
piege:'Le benzène a une formule très insaturée, C_{6}H_{6}, mais il ne se comporte pas comme un alcène : il fait surtout des **substitutions**. L’addition est possible, mais difficile.',
verif:[
 {q:'La molécule de benzène est :',ok:'plane, en forme d’hexagone',no:['une chaîne linéaire','un tétraèdre'],ex:'Six carbones en cycle, tous dans le même plan.'},
 {q:'C_{6}H_{6} + Cl_{2} → C_{6}H_{5}Cl + HCl est :',ok:'une substitution',no:['une addition','une polymérisation'],ex:'Un Cl prend la place d’un H, et HCl part.'},
 {q:'Le benzène fait plutôt des substitutions, car :',ok:'son cycle d’électrons partagés est très stable',no:['il n’a pas d’hydrogène','il est saturé'],ex:'Une substitution conserve le cycle, une addition le détruit.'}]
},
oxy:{
idee:'Ajoute un atome d’oxygène à une chaîne carbonée et tout change : l’odeur, le goût, la réactivité. Selon sa place, on obtient un **alcool**, un **aldéhyde**, une **cétone**, un **acide** ou un **ester**.',
blocs:[
{t:'Une famille de parfums',p:[
 'L’alcool de la pharmacie (éthanol), le vinaigre (acide éthanoïque), le dissolvant à ongles (propanone, une cétone), l’odeur de banane mûre (un ester) : ce sont tous des composés oxygénés. Ils diffèrent par leur **groupe caractéristique**, l’endroit où se trouve l’oxygène.']},
{t:'Les groupes caractéristiques',ol:[
 '**Alcool** R−OH : le groupe OH est porté par un carbone qui n’a que des liaisons simples. Nom en **-ol** : éthanol.',
 '**Aldéhyde** R−CHO : le groupe C=O est au bout de la chaîne. Nom en **-al** : éthanal.',
 '**Cétone** R−CO−R′ : le groupe C=O est au milieu, entre deux carbones. Nom en **-one** : propanone.',
 '**Acide carboxylique** R−COOH : C=O et OH sur le même carbone. Nom en acide …**oïque** : acide éthanoïque.']},
{t:'La classe d’un alcool',fig:'classe',p:[
 'On regarde le carbone qui porte le groupe OH et on compte ses voisins carbones : un seul, l’alcool est **primaire** ; deux, **secondaire** ; trois, **tertiaire**.',
 'La classe décide de ce que donne l’oxydation : un alcool primaire donne un aldéhyde, puis un acide ; un secondaire donne une cétone ; un tertiaire ne s’oxyde pas.']},
{t:'Manipule : identifie le flacon',w:'tests',p:[
 'Le chimiste reconnaît une famille grâce à des **tests** : un réactif qui change de couleur, ou forme un précipité, avec elle seulement. Fais les trois tests sur chaque flacon.']},
{t:'Pourquoi deux tests pour C=O',ol:[
 'La **2,4-DNPH** réagit avec le groupe C=O des aldéhydes et des cétones : précipité jaune orangé.',
 'La **liqueur de Fehling**, bleue, contient des ions Cu^{2+}. Un aldéhyde, facile à oxyder, leur cède des électrons : à chaud, il se forme un précipité rouge brique. Une cétone ne s’oxyde pas : la liqueur reste bleue.',
 'Donc : DNPH positive et Fehling positive, c’est un aldéhyde ; DNPH positive et Fehling négative, c’est une cétone.']},
{t:'Manipule : fabrique un ester',w:'ester',p:[
 'Un acide et un alcool, chauffés avec quelques gouttes d’acide sulfurique, donnent un ester et de l’eau : c’est l’**estérification**. Les esters sont souvent très parfumés : l’éthanoate de pentyle sent la banane.']}],
lecture:{t:'Lire les groupes',rows:[
 ['R−OH','alcool','nom en -ol'],
 ['R−CHO','aldéhyde','nom en -al, C=O au bout'],
 ['R−CO−R′','cétone','nom en -one, C=O au milieu'],
 ['R−COO−R′','ester','…oate de …yle']]},
guide:{enonce:'Un composé A de formule C_{3}H_{6}O donne un précipité jaune avec la 2,4-DNPH, mais ne réagit pas avec la liqueur de Fehling. Identifie A.',etapes:[
 ['DNPH positive : A possède un groupe C=O.','A est un aldéhyde ou une cétone.'],
 ['Fehling négative : A n’est pas un aldéhyde.','Seuls les aldéhydes réduisent la liqueur de Fehling.'],
 ['A est une cétone à 3 carbones : CH_{3}−CO−CH_{3}.','Avec 3 carbones, le C=O ne peut être au milieu que d’une seule façon.'],
 ['A est la propanone, ou acétone.','Nom en -one.']]},
piege:'Le carbone du groupe caractéristique compte dans la chaîne : CH_{3}−CHO a 2 carbones, c’est l’**éthanal**, pas le méthanal.',
verif:[
 {q:'CH_{3}−CH_{2}−CHO s’appelle :',ok:'le propanal',no:['le propanol','la propanone'],ex:'3 carbones, groupe CHO au bout : suffixe -al.'},
 {q:'Un alcool tertiaire :',ok:'a son carbone fonctionnel lié à 3 carbones',no:['possède 3 groupes OH','a 3 atomes de carbone'],ex:'La classe compte les voisins carbones du carbone qui porte OH.'},
 {q:'La liqueur de Fehling donne un précipité rouge brique avec :',ok:'un aldéhyde',no:['une cétone','un alcool'],ex:'L’aldéhyde s’oxyde en réduisant les ions Cu²⁺.'},
 {q:'L’estérification est une réaction :',ok:'lente et limitée',no:['rapide et totale','qui libère du dihydrogène'],ex:'Elle s’arrête vers 67 % avec un alcool primaire, car l’ester et l’eau réagissent en sens inverse.'}]
},
redox:{
idee:'Une oxydoréduction est un **transfert d’électrons** : une espèce en cède, une autre les capte. La rouille, la pile de la télécommande, le cuivre qui se dépose sur un clou : c’est toujours le même échange.',
blocs:[
{t:'Manipule : le clou dans la solution bleue',w:'clou',p:[
 'Choisis un métal et une solution. Avant de plonger, prédis ce qui va se passer. Puis observe le métal, la couleur de la solution, et surtout la loupe : les petites boules jaunes sont des électrons.']},
{t:'Pourquoi on dit « oxydé » et « réduit »',ol:[
 'Le fer **perd** 2 électrons : Fe → Fe^{2+} + 2 e^{−}. Perdre des électrons, c’est subir une **oxydation**. Le fer est le **réducteur** : il a donné des électrons.',
 'Les ions Cu^{2+} **gagnent** 2 électrons : Cu^{2+} + 2 e^{−} → Cu. Gagner des électrons, c’est subir une **réduction**. Cu^{2+} est l’**oxydant** : il a pris des électrons.',
 'Les deux vont toujours ensemble : un électron cédé est forcément capté. D’où le nom d’**oxydoréduction**.']},
{t:'Les couples oxydant-réducteur',p:[
 'Cu^{2+} et Cu se transforment l’un en l’autre en gagnant ou en perdant 2 électrons : ils forment un **couple**, noté Cu^{2+}/Cu, de demi-équation Cu^{2+} + 2 e^{−} ⇌ Cu. On écrit toujours l’oxydant en premier.',
 'Les métaux se classent par pouvoir réducteur : le zinc cède ses électrons plus facilement que le fer, qui les cède plus facilement que le cuivre, puis l’argent. Un métal réagit avec les ions d’un métal **moins** réducteur que lui.']},
{t:'Classer les couples : la règle du gamma',w:'gamma',p:[
 'Les expériences du clou permettent de **classer** les couples : on écrit les oxydants à gauche et les réducteurs à droite, du plus fort oxydant en haut au plus fort réducteur en bas. Le couple H_{3}O^{+}/H_{2}, celui des acides, sert de repère. Les valeurs E°, en volts, chiffrent ce classement.',
 'Une réaction se fait spontanément entre l’oxydant d’un couple et le réducteur d’un couple **situé plus bas**. Relie-les : le trait descend de gauche à droite. Les produits sont les deux autres membres des couples ; en les reliant à leur tour, le tracé complet rappelle la lettre grecque γ, d’où le nom de « règle du gamma ». Les métaux situés sous H_{2} (plomb, fer, zinc, aluminium) sont attaqués par les acides, avec un dégagement de dihydrogène ; le cuivre et l’argent ne le sont pas.'],
 ol:['Placer les deux couples dans la classification.','Repérer l’oxydant le plus fort, en haut à gauche, et le réducteur le plus fort, en bas à droite : ce sont eux qui réagissent.','Écrire les deux demi-équations, puis les combiner pour que tous les électrons cédés soient captés.']},
{t:'Manipule : équilibre les électrons',w:'demi',p:[
 'Pour écrire le bilan, il faut que tous les électrons cédés soient captés. Multiplie chaque demi-équation jusqu’à ce que les deux nombres soient égaux.']},
{t:'Manipule : la rouille, une oxydation lente',w:'rouille',p:[
 'La rouille est une oxydoréduction : le fer cède ses électrons au dioxygène de l’air. Fais passer le temps et compare les quatre tubes. Au bord de la mer, à Dakar ou à Saint-Louis, l’air salé fait rouiller les grilles beaucoup plus vite.']}],
lecture:{t:'Lire les notations',rows:[
 ['Ox + n e^{−} ⇌ Red','demi-équation d’un couple','l’oxydant gagne les électrons'],
 ['oxydation','perte d’électrons','subie par le réducteur'],
 ['réduction','gain d’électrons','subie par l’oxydant'],
 ['Fe + Cu^{2+} → Fe^{2+} + Cu','bilan d’oxydoréduction','les électrons n’y apparaissent pas']]},
guide:{enonce:'On plonge une lame d’aluminium dans une solution de sulfate de cuivre. Écris les demi-équations, puis le bilan.',etapes:[
 ['Oxydation : Al → Al^{3+} + 3 e^{−}.','L’aluminium, plus réducteur que le cuivre, cède ses électrons.'],
 ['Réduction : Cu^{2+} + 2 e^{−} → Cu.','Les ions cuivre captent les électrons et se déposent.'],
 ['On multiplie la première par 2 et la seconde par 3 : 6 électrons cédés, 6 captés.','6 est le plus petit multiple commun de 3 et de 2.'],
 ['Bilan : 2 Al + 3 Cu^{2+} → 2 Al^{3+} + 3 Cu.','On additionne : les 6 électrons s’annulent.']]},
piege:'L’oxydant est **réduit** et le réducteur est **oxydé** : ne confonds pas le rôle d’une espèce, ce qu’elle fait à l’autre, et ce qu’elle subit.',
verif:[
 {q:'Dans Cu^{2+} + 2 e^{−} → Cu, l’ion cuivre :',ok:'est réduit',no:['est oxydé','perd des électrons'],ex:'Il gagne des électrons : c’est une réduction.'},
 {q:'On plonge un fil de cuivre dans une solution d’ions Zn^{2+}. Il se passe :',ok:'rien',no:['un dépôt de zinc','un dépôt de cuivre'],ex:'Le cuivre est moins réducteur que le zinc : il ne peut pas lui céder d’électrons.'},
 {q:'Pour combiner Al → Al^{3+} + 3 e^{−} et Ag^{+} + e^{−} → Ag, on multiplie la seconde par :',ok:'3',no:['2','6'],ex:'Al cède 3 électrons : il faut 3 ions Ag⁺ pour les capter.'},
 {q:'La rouille se forme surtout :',ok:'avec de l’eau et du dioxygène',no:['dans l’air sec','dans l’eau sans air'],ex:'Il faut les deux : l’eau, et l’oxydant O₂.'},
 {q:'Le zinc est situé sous le fer dans la classification. Un clou de fer plongé dans une solution d’ions Zn^{2+} :',ok:'ne réagit pas',no:['se couvre de zinc','dégage du dihydrogène'],ex:'L’oxydant Zn^{2+} est sous le réducteur Fe : le trait monte, il n’y a pas de réaction. C’est le zinc qui réagirait avec les ions Fe^{2+}.'}]
},
dip:{
idee:'Une résistance **freine** le courant. Pour faire passer le même courant à travers un frein plus fort, il faut **pousser plus fort** : cette poussée, c’est la tension.',
blocs:[
{t:'Imagine un château d’eau',fig:'eau',p:[
 'Le château d’eau du quartier est en hauteur. Plus il est haut, plus l’eau arrive avec force au robinet : c’est la **tension U**, la poussée qui fait circuler. La quantité d’eau qui passe chaque seconde, le débit, c’est l’**intensité I**. Un tuyau étroit qui gêne le passage, c’est la **résistance R**.',
 'Dans un fil, ce ne sont pas des gouttes qui circulent mais des électrons, et la pile joue le rôle du château d’eau. Cette image aide à comprendre, mais l’électricité n’est pas de l’eau : ne la pousse pas trop loin.']},
{t:'Manipule le circuit',w:'ohm',p:[
 'Règle la tension de la pile et la valeur de la résistance. Regarde la vitesse des électrons et ce qu’affiche l’ampèremètre. Essaie de doubler U, puis de doubler R : que devient I ?']},
{t:'Pourquoi U = R × I',ol:[
 'Au laboratoire, on branche un conducteur ohmique et on mesure U et I plusieurs fois, en changeant la tension de la pile.',
 'On place les points (I ; U) sur un graphique : ils sont alignés sur une droite qui passe par l’origine.',
 'Une droite qui passe par l’origine traduit une proportionnalité : U = R × I, où R est le coefficient directeur de la droite.',
 'R ne dépend pas de la tension appliquée : c’est une caractéristique du composant, sa résistance, mesurée en ohms (Ω).'],
 p:['C’est une loi **expérimentale** : Georg Ohm l’a établie en 1827 à partir de mesures, pas par une démonstration. Elle ne vaut que pour les conducteurs ohmiques : pour une lampe, les points ne sont pas alignés.']},
{t:'Et la pile, dans tout ça ?',p:[
 'Une vraie pile n’est pas parfaite : elle a sa propre petite résistance, la résistance interne r. Quand elle débite un courant I, elle perd r × I volts à l’intérieur d’elle-même.',
 'Voilà pourquoi U = E − r I. E est la tension de la pile quand elle ne débite rien, et U baisse quand le courant augmente. C’est ce que tu observes quand une lampe faiblit au démarrage d’un moteur branché sur la même batterie.',
 'Dans un circuit avec une seule résistance R, toute la poussée E sert à faire passer le courant à travers r puis R : E = (R + r) I, d’où I = {{E//R + r}}. C’est la loi de Pouillet.']},
{t:'La diode : un sens interdit pour le courant',w:'diode',p:[
 'Une **diode** ne laisse passer le courant que dans un sens, le sens passant : de la pointe du triangle vers la barre de son symbole. Dans l’autre sens, elle est bloquée : I = 0.',
 'Même dans le sens passant, il faut dépasser une petite tension, la **tension de seuil**, environ 0,6 V pour une diode au silicium. Sa caractéristique n’est pas une droite : la diode n’obéit pas à la loi d’Ohm. On s’en sert pour protéger un appareil d’une pile mise à l’envers. Une **DEL**, diode électroluminescente, fonctionne de la même façon, mais elle s’allume.']},
{t:'L’effet Joule : quand le courant chauffe',w:'joule',p:[
 'Les électrons qui traversent une résistance cèdent de l’énergie aux atomes du métal, qui s’agitent davantage : la résistance chauffe. Toute l’énergie électrique qu’elle reçoit devient de la chaleur : c’est l’**effet Joule**.',
 'La puissance reçue vaut P = U × I ; comme U = R × I, P = R × I². L’énergie reçue pendant une durée t vaut W = P × t, en joules si t est en secondes. Le fer à repasser, le chauffe-eau et la bouilloire en profitent ; les fils électriques, eux, en souffrent quand le courant est trop fort.']}],
lecture:{t:'Lire la formule',rows:[
 ['U','la tension, la « poussée »','en volts (V), mesurée au voltmètre en dérivation'],
 ['I','l’intensité, le « débit » d’électrons','en ampères (A), mesurée à l’ampèremètre en série'],
 ['R','la résistance, le « frein »','en ohms (Ω)'],
 ['U = R I','si I double, U double','on en tire aussi I = {{U//R}} et R = {{U//I}}'],
 ['P = R × I²','la puissance dissipée par effet Joule','en watts (W)'],
 ['W = P × t','l’énergie reçue pendant la durée t','en joules (J), t en secondes']]},
guide:{enonce:'Une pile (E = 4,5 V, r = 1 Ω) alimente un conducteur ohmique de 8 Ω. Calculer l’intensité, puis la tension aux bornes de la pile.',etapes:[
 ['La résistance totale du circuit vaut R + r = 8 + 1 = 9 Ω.','Le courant traverse les deux freins, l’un après l’autre.'],
 ['I = {{E//R + r}} = {{4,5//9}} = 0,5 A.','C’est la loi de Pouillet.'],
 ['U = E − r I = 4,5 − 1 × 0,5 = 4 V.','La pile perd 0,5 V à l’intérieur d’elle-même.'],
 ['Vérification : U = R I = 8 × 0,5 = 4 V.','La tension aux bornes de la pile est aussi celle aux bornes de la résistance : les deux calculs concordent.']]},
piege:'Les unités d’abord : 250 mA = 0,25 A et 2 kΩ = 2 000 Ω. Avec U = 6 V et R = 2 kΩ, I = 6 / 2 000 = 0,003 A, soit 3 mA et pas 3 A.',
verif:[
 {q:'Avec la même pile, on remplace une résistance de 50 Ω par une de 100 Ω. L’intensité :',ok:'est divisée par 2',no:['double','ne change pas'],ex:'I = U / R : si le frein double, le débit est divisé par deux.'},
 {q:'Un conducteur ohmique traversé par 0,2 A a 4 V à ses bornes. Sa résistance vaut :',ok:'20 Ω',no:['0,8 Ω','0,05 Ω'],ex:'R = U / I = 4 / 0,2 = 20 Ω.'},
 {q:'Pourquoi la tension aux bornes d’une pile baisse-t-elle quand elle débite beaucoup ?',ok:'Elle perd r × I volts dans sa résistance interne',no:['Ses électrons s’épuisent d’un coup','Sa force électromotrice E augmente'],ex:'U = E − r I : plus I est grand, plus la perte r I est grande.'},
 {q:'Dans une résistance, on double l’intensité. La puissance dissipée par effet Joule est :',ok:'multipliée par 4',no:['multipliée par 2','inchangée'],ex:'P = R × I² : si I double, I² est multiplié par 4.'},
 {q:'Une diode branchée dans le sens bloquant laisse passer :',ok:'aucun courant',no:['du courant dès que la tension dépasse 0,6 V','la moitié du courant'],ex:'Dans le sens bloquant, I = 0. La tension de seuil de 0,6 V ne concerne que le sens passant.'}]
},

mole:{
idee:'La mole est un **paquet** : au lieu de compter les atomes un par un, les chimistes les comptent par paquets de 6,02 × 10²³.',
blocs:[
{t:'Imagine le marché',fig:'oeufs',p:[
 'Au marché, on n’achète pas les œufs un par un mais par plateau de 30. Le riz, on ne compte pas ses grains : on le pèse. Les chimistes font pareil avec les atomes, mais leurs paquets sont gigantesques, car les atomes sont minuscules.',
 'Ce paquet s’appelle une **mole**. Il contient N_{A} = 6,02 × 10²³ entités (atomes, molécules ou ions) : c’est le nombre d’Avogadro.']},
{t:'Un nombre vraiment énorme',p:[
 '6,02 × 10²³, c’est 602 000 milliards de milliards. Si tu comptais un atome par seconde sans jamais t’arrêter, il te faudrait environ 19 millions de milliards d’années pour compter une seule mole, soit plus d’un million de fois l’âge de l’Univers.',
 'Pourtant, une mole d’eau tient dans le creux de la main : 18 g, à peine plus d’une cuillère à soupe.']},
{t:'Manipule : peser pour compter',w:'mole',p:[
 'Choisis une substance et une masse. Le site calcule combien de paquets, donc combien de moles, tu as, et combien d’entités cela représente.']},
{t:'Pourquoi n = m / M',ol:[
 'La masse molaire M est la masse d’un paquet : M(H_{2}O) = 2 × 1 + 16 = 18 g/mol. Un paquet de molécules d’eau pèse 18 g.',
 'Avec 36 g d’eau, la question est : combien de fois 18 g dans 36 g ? Réponse : 36 / 18 = 2 paquets.',
 'C’est exactement n = {{m//M}} : la masse totale divisée par la masse d’un paquet. Comme au marché : 90 œufs, c’est 90 / 30 = 3 plateaux.']},
{t:'Et les gaz ?',p:[
 'Pour un gaz, mesurer un volume est plus simple que le peser. Bonne nouvelle : à 0 °C et sous 1 atm, une mole de **n’importe quel** gaz occupe le même volume, V_{m} = 22,4 L, soit un peu plus de 11 bouteilles de 2 L.',
 'Donc n = {{V//V_{m}}}. Cette formule ne vaut que pour les gaz, jamais pour un liquide ou un solide.']}],
lecture:{t:'Lire les formules',rows:[
 ['n','la quantité de matière, le nombre de paquets','en moles (mol)'],
 ['m','la masse de l’échantillon','en grammes (g)'],
 ['M','la masse d’un paquet, la masse molaire','en g/mol : la somme des masses des atomes'],
 ['N = n × N_{A}','le nombre d’entités','un nombre, sans unité']]},
guide:{enonce:'Combien de moles et de molécules y a-t-il dans 11 g de dioxyde de carbone CO_{2} (C = 12, O = 16 g/mol) ? Quel volume occupe ce gaz dans les conditions normales ?',etapes:[
 ['M(CO_{2}) = 12 + 2 × 16 = 44 g/mol.','Un atome de carbone et deux atomes d’oxygène.'],
 ['n = {{m//M}} = {{11//44}} = 0,25 mol.','11 g, c’est un quart de paquet.'],
 ['N = 0,25 × 6,02 × 10²³ ≈ 1,5 × 10²³ molécules.','Un quart du nombre d’Avogadro.'],
 ['V = n × V_{m} = 0,25 × 22,4 = 5,6 L.','C’est un gaz : on a le droit d’utiliser le volume molaire.']]},
piege:'La mole compte des entités, pas des grammes : 1 mol de fer pèse 56 g et 1 mol d’eau pèse 18 g, mais les deux contiennent le même nombre d’entités.',
verif:[
 {q:'Une mole de fer et une mole d’eau ont :',ok:'le même nombre d’entités',no:['la même masse','le même volume'],ex:'Une mole, c’est toujours 6,02 × 10²³ entités. Leurs masses diffèrent : 56 g et 18 g.'},
 {q:'54 g d’eau (M = 18 g/mol) représentent :',ok:'3 mol',no:['0,33 mol','972 mol'],ex:'54 / 18 = 3 paquets de 18 g.'},
 {q:'La formule n = V / V_{m} s’utilise pour :',ok:'un gaz seulement',no:['l’eau liquide','tous les corps'],ex:'Le volume molaire est le même pour tous les gaz, mais pas pour les liquides ni les solides.'}]
},
suit:{
idee:'Une suite, c’est une **liste de nombres qui se construit pas à pas** : chaque terme se déduit du précédent, ou d’une formule en n. Les deux suites les plus simples ajoutent toujours la même chose, ou multiplient toujours par le même nombre.',
blocs:[
{t:'La tirelire et la rumeur',p:[
 'Awa met 500 F dans sa tirelire le premier jour, puis 200 F chaque jour : 500, 700, 900, 1100… On **ajoute** toujours 200 : c’est une suite **arithmétique** de raison 200.',
 'Une rumeur : une personne la raconte à 2 autres, qui la racontent chacune à 2 autres… 1, 2, 4, 8, 16… On **multiplie** toujours par 2 : c’est une suite **géométrique** de raison 2. Elle paraît lente au début, mais elle finit par dépasser n’importe quelle suite arithmétique.']},
{t:'Manipule : ajouter ou multiplier',w:'suite',p:[
 'Choisis le type de suite, le premier terme et la raison. Les termes s’empilent comme des barres. Une suite arithmétique monte ou descend en escalier régulier : ses points sont alignés. Une suite géométrique accélère, ou s’écrase vers 0 quand la raison est comprise entre −1 et 1.']},
{t:'Pourquoi u_{n} = u_{0} + nr et u_{n} = u_{0} × q^{n}',ol:[
 'Pour aller de u_{0} à u_{n}, on fait n pas.',
 'Arithmétique : chaque pas ajoute r, donc n pas ajoutent n × r. D’où u_{n} = u_{0} + nr.',
 'Géométrique : chaque pas multiplie par q, donc n pas multiplient par q × q × … × q = q^{n}. D’où u_{n} = u_{0} × q^{n}.',
 'Même idée entre deux termes quelconques : u_{n} = u_{p} + (n − p)r, et v_{n} = v_{p} × q^{n−p}.']},
{t:'L’astuce du jeune Gauss',w:'gauss',p:[
 'Pour calculer 1 + 2 + … + n, empile les termes en escalier, puis pose dessus le même escalier retourné. Les deux forment un rectangle de n colonnes et de n + 1 lignes : 2S = n(n + 1), donc S = {{n(n + 1)//2}}.',
 'La même idée marche pour toute suite arithmétique : somme = nombre de termes × {{premier + dernier//2}}.']},
{t:'Monter ou descendre',p:[
 'Pour savoir si une suite monte ou descend, on étudie le signe de u_{n+1} − u_{n}. Positif pour tout n : la suite est croissante. Négatif : décroissante.',
 'Pour une suite arithmétique, cette différence vaut r : le signe de r décide. Pour une suite géométrique à termes positifs, on compare q à 1 : si q > 1 elle croît, si 0 < q < 1 elle décroît et tend vers 0.']}],
lecture:{t:'Lire les écritures',rows:[
 ['u_{n}','le terme de rang n','on commence souvent à n = 0'],
 ['u_{n+1} = u_{n} + r','suite arithmétique de raison r','on ajoute r'],
 ['u_{n+1} = q × u_{n}','suite géométrique de raison q','on multiplie par q'],
 ['{{n(n + 1)//2}}','1 + 2 + … + n','l’astuce de Gauss']]},
guide:{enonce:'Une population de 2000 bactéries augmente de 10 % par heure. Combien y en a-t-il au bout de 5 heures ?',etapes:[
 ['Augmenter de 10 %, c’est multiplier par 1 + {{10//100}} = 1,1.','Un pourcentage d’augmentation se traduit par un coefficient multiplicateur.'],
 ['On note u_{n} le nombre de bactéries au bout de n heures : u_{n+1} = 1,1 u_{n} et u_{0} = 2000.','On reconnaît une suite géométrique de raison 1,1.'],
 ['u_{5} = 2000 × 1,1^{5}.','Formule u_{n} = u_{0} × q^{n}.'],
 ['1,1^{5} ≈ 1,61, donc u_{5} ≈ 3221 bactéries.','Contrôle : cinq hausses de 10 % font plus que 50 %, car chacune s’applique à une population déjà augmentée.']]},
piege:'Augmenter 5 fois de 10 % ne fait pas +50 % : on multiplie par 1,1^{5} ≈ 1,61, soit +61 %. Chaque hausse s’applique à une quantité déjà augmentée.',
verif:[
 {q:'u_{0} = 7 et u_{n+1} = u_{n} − 3. La suite est :',ok:'arithmétique de raison −3',no:['géométrique de raison −3','arithmétique de raison 7'],ex:'On ajoute −3 à chaque pas : c’est une suite arithmétique décroissante.'},
 {q:'v_{n} = 5 × 3^{n}. Le quotient {{v_{n+1}//v_{n}}} vaut :',ok:'3',no:['5','15'],ex:'{{5 × 3^{n+1}//5 × 3^{n}}} = 3 : suite géométrique de raison 3.'},
 {q:'La somme 2 + 4 + 6 + … + 20 vaut :',ok:'110',no:['200','100'],ex:'10 termes, le premier vaut 2 et le dernier 20 : 10 × {{2 + 20//2}} = 110.'}]
},

denb:{
idee:'Dénombrer, c’est **compter sans tout écrire**. Deux questions suffisent pour choisir la bonne formule : l’ordre compte-t-il ? Peut-on répéter un élément ?',
blocs:[
{t:'Le menu du restaurant',fig:'arbre',p:[
 'Un restaurant propose 2 entrées, 3 plats et 2 desserts. Combien de menus différents ? Pour chaque entrée, on a 3 plats, et pour chaque plat, 2 desserts : 2 × 3 × 2 = 12 menus.',
 'C’est le **principe multiplicatif** : quand un choix se fait en plusieurs étapes, on multiplie les nombres de possibilités. L’arbre le montre : chaque branche se divise en autant de branches que de possibilités.']},
{t:'Manipule : l’ordre compte-t-il ? Peut-on répéter ?',w:'denb',p:[
 'On tire p lettres parmi A, B, C, D, E. Choisis la façon de tirer et regarde la liste complète des résultats se construire. Compare les trois nombres pour p = 2 : 25, 20 et 10. Pourquoi 20 est-il le double de 10 ?']},
{t:'Pourquoi on divise par p!',ol:[
 'Un arrangement est un tirage où l’ordre compte : AB et BA sont différents. Il y en a A_{n}^{p} = n × (n − 1) × … × (n − p + 1) : n choix pour le premier, un de moins pour chaque suivant.',
 'Une combinaison oublie l’ordre : {A ; B} est un seul groupe.',
 'Chaque groupe de p éléments peut être rangé de p! façons : il apparaît donc p! fois parmi les arrangements.',
 'Il y a ainsi p! fois moins de combinaisons : C_{n}^{p} = {{A_{n}^{p}//p!}}.']},
{t:'Le triangle de Pascal',fig:'pascal',p:[
 'Pour choisir p élèves parmi n, pense à un élève précis, Moussa. Soit il est choisi, et il reste p − 1 élèves à choisir parmi les n − 1 autres ; soit il ne l’est pas, et il faut en choisir p parmi les n − 1 autres. D’où C_{n}^{p} = C_{n−1}^{p−1} + C_{n−1}^{p}.',
 'Dans le triangle, chaque nombre est la somme des deux nombres situés au-dessus de lui, et la ligne n donne les C_{n}^{p}. Chaque ligne est symétrique : C_{n}^{p} = C_{n}^{n−p}, car choisir les p élèves qu’on prend, c’est choisir les n − p qu’on laisse.']}],
lecture:{t:'Lire les écritures',rows:[
 ['n^{p}','p-listes : l’ordre compte, répétitions permises','code, mot de passe'],
 ['A_{n}^{p} = {{n!//(n − p)!}}','arrangements : l’ordre compte, sans répétition','podium, tiercé'],
 ['n!','permutations : ranger n objets','n! = A_{n}^{n}'],
 ['C_{n}^{p} = {{n!//p!(n − p)!}}','combinaisons : sans ordre','équipe, main de cartes']]},
guide:{enonce:'Un club de 12 membres élit un président, un trésorier et un secrétaire, puis forme une équipe de 4 joueurs parmi les 9 autres membres. Combien de possibilités en tout ?',etapes:[
 ['Bureau : les postes sont différents, l’ordre compte. A_{12}^{3} = 12 × 11 × 10 = 1320.','Trois postes distincts : c’est un arrangement.'],
 ['Équipe : 4 joueurs parmi 9, sans ordre. C_{9}^{4} = {{9 × 8 × 7 × 6//4 × 3 × 2 × 1}} = 126.','Dans une équipe, personne n’a de rôle particulier.'],
 ['On enchaîne les deux choix : 1320 × 126.','Principe multiplicatif : chaque bureau peut aller avec chaque équipe.'],
 ['1320 × 126 = 166 320 possibilités.','Deux formules suffisent, même si le résultat est grand.']]},
piege:'Ne divise pas par p! quand l’ordre compte. Pose-toi la question : « si j’échange deux éléments, est-ce que j’obtiens un résultat différent ? » Si oui, l’ordre compte.',
verif:[
 {q:'Le nombre d’équipes de 5 joueurs choisis parmi 7 vaut :',ok:'21',no:['2520','35'],ex:'C_{7}^{5} = C_{7}^{2} = {{7 × 6//2}} = 21.'},
 {q:'Un cadenas a un code de 3 chiffres de 0 à 9. Le nombre de codes est :',ok:'1000',no:['720','120'],ex:'L’ordre compte et on peut répéter un chiffre : 10³ = 1000.'},
 {q:'C_{5}^{2} vaut :',ok:'10',no:['20','25'],ex:'C_{5}^{2} = {{5 × 4//2}} = 10. 20, c’est A_{5}^{2}, où l’ordre compte.'}]
},

cerc:{
idee:'Le produit scalaire transforme la géométrie en calcul : un angle droit devient « xx′ + yy′ = 0 », un cercle devient une équation. Une question de figure se règle alors en une ligne de calcul.',
blocs:[
{t:'Un angle droit, c’est un produit nul',p:[
 'Dans un repère orthonormé, [[u]] · [[v]] = xx′ + yy′. Comme [[u]] · [[v]] = ‖[[u]]‖ × ‖[[v]]‖ × cos θ, il est nul exactement quand l’angle est droit : [[u]] ⊥ [[v]] ⇔ xx′ + yy′ = 0.',
 'Pour vérifier qu’un triangle est rectangle, plus besoin de rapporteur : on calcule un produit scalaire.']},
{t:'Le cercle, c’est Pythagore',fig:'cercpy',p:[
 'M(x ; y) est sur le cercle de centre Ω(a ; b) et de rayon r quand ΩM = r, c’est-à-dire ΩM² = r². Le vecteur [[ΩM]] a pour coordonnées (x − a ; y − b), et Pythagore donne :',
 '**(x − a)² + (y − b)² = r²**. C’est le théorème de Pythagore dans le petit triangle rectangle formé par Ω, M et le coin du rectangle.']},
{t:'Manipule : cercle, point ou rien ?',w:'cercq',p:[
 'Une équation x² + y² − 2ax − 2by + c = 0 ne donne pas toujours un cercle. On complète les carrés : (x − a)² + (y − b)² = a² + b² − c. Si le membre de droite est positif, c’est le carré du rayon ; s’il est nul, il ne reste qu’un point ; s’il est négatif, aucun point, car une somme de carrés n’est jamais négative.',
 'Fais varier c et regarde le cercle rétrécir jusqu’à disparaître.']},
{t:'Voir un angle droit dans un cercle',p:[
 'Si [AB] est un diamètre, tout point M du cercle voit [AB] sous un angle droit : [[MA]] · [[MB]] = 0. Pourquoi ? Avec Ω, le milieu de [AB], [[MA]] · [[MB]] = ([[MΩ]] + [[ΩA]]) · ([[MΩ]] − [[ΩA]]) = MΩ² − ΩA².',
 'Ce résultat est nul exactement quand MΩ = ΩA, c’est-à-dire quand M est sur le cercle de diamètre [AB].']},
{t:'Vecteur normal et distance à une droite',p:[
 'Pour la droite ax + by + c = 0, le vecteur [[n]](a ; b) est **normal** : il est perpendiculaire au vecteur directeur (−b ; a), car a(−b) + ba = 0.',
 'La distance d’un point M_{0}(x_{0} ; y_{0}) à la droite vaut d = {{|ax_{0} + by_{0} + c|//√(a² + b²)}}. Une droite est tangente à un cercle exactement quand la distance du centre à la droite vaut le rayon.']}],
lecture:{t:'Lire les écritures',rows:[
 ['xx′ + yy′','[[u]] · [[v]] en repère orthonormé','nul si les vecteurs sont orthogonaux'],
 ['(x − a)² + (y − b)² = r²','le cercle de centre (a ; b) et de rayon r','r², pas r'],
 ['[[MA]] · [[MB]] = 0','M est sur le cercle de diamètre [AB]','angle droit en M'],
 ['{{|ax_{0} + by_{0} + c|//√(a² + b²)}}','la distance d’un point à une droite','vecteur normal (a ; b)']]},
guide:{enonce:'Déterminer l’ensemble des points M(x ; y) tels que x² + y² − 6x + 2y + 6 = 0.',etapes:[
 ['x² − 6x = (x − 3)² − 9.','On complète le carré : la moitié de −6 est −3.'],
 ['y² + 2y = (y + 1)² − 1.','Même méthode : la moitié de 2 est 1.'],
 ['L’équation devient (x − 3)² − 9 + (y + 1)² − 1 + 6 = 0, soit (x − 3)² + (y + 1)² = 4.','On regroupe les constantes de l’autre côté.'],
 ['4 > 0 : c’est le cercle de centre Ω(3 ; −1) et de rayon 2.','Contrôle : le point (5 ; −1) donne 25 + 1 − 30 − 2 + 6 = 0, il est bien sur la courbe.']]},
piege:'Après avoir complété les carrés, ne conclus pas trop vite « cercle » : regarde le signe du membre de droite. Une somme de carrés égale à un nombre négatif n’a aucune solution.',
verif:[
 {q:'Le cercle de centre (−2 ; 0) et de rayon 3 a pour équation :',ok:'(x + 2)² + y² = 9',no:['(x − 2)² + y² = 9','(x + 2)² + y² = 3'],ex:'x − (−2) = x + 2, et le membre de droite vaut r² = 9.'},
 {q:'[[u]](2 ; 5) et [[v]](−5 ; 2) sont :',ok:'orthogonaux',no:['colinéaires','de même direction'],ex:'2 × (−5) + 5 × 2 = 0 : le produit scalaire est nul.'},
 {q:'L’équation x² + y² = −4 représente :',ok:'l’ensemble vide',no:['un cercle de rayon 2','le point O'],ex:'Une somme de deux carrés ne peut pas être négative.'}]
},

eel:{
idee:'Dans un circuit, l’énergie électrique **change de forme** : le générateur la fournit, les récepteurs la transforment en mouvement, en lumière ou en chaleur. Rien ne se perd : ce qui n’est pas utile part en chaleur.',
blocs:[
{t:'Ce que mesure le compteur',p:[
 'Le compteur électrique de la maison ne compte ni des volts ni des ampères, mais des **kilowattheures**. Un appareil de puissance P qui fonctionne pendant une durée t consomme l’énergie W = P × t. Un ventilateur de 50 W allumé 10 heures consomme 500 Wh, soit 0,5 kWh.',
 'En joules : 1 kWh = 1000 W × 3600 s = 3,6 × 10⁶ J. Le kilowattheure est simplement une unité plus pratique pour l’électricité de la maison.']},
{t:'Manipule : où part l’énergie ?',w:'bilan',p:[
 'Une batterie alimente un moteur qui soulève une charge. Alourdis la charge : le moteur ralentit, sa force contre-électromotrice baisse et le courant augmente. Les barres montrent où part chaque watt : chaleur dans la batterie, chaleur dans le moteur, travail utile.',
 'Bloque le moteur : il ne tourne plus, sa force contre-électromotrice disparaît, et toute l’énergie part en chaleur.']},
{t:'Pourquoi U = E′ + r′I pour un moteur',ol:[
 'Un moteur qui tourne produit lui-même une tension qui s’oppose au courant, comme une pile branchée à l’envers : c’est sa **force contre-électromotrice** E′.',
 'Il faut donc lui appliquer E′ pour qu’il tourne, plus r′I pour vaincre la résistance de ses bobinages : U = E′ + r′I.',
 'En multipliant par I : UI = E′I + r′I². La puissance reçue se partage entre la puissance utile E′I et les pertes par effet Joule r′I².']},
{t:'Le bilan du circuit complet',p:[
 'Le générateur fournit EI, en perd rI², et transmet UI au reste du circuit. Le moteur en transforme E′I en travail mécanique et perd r′I². Une résistance R en série transforme RI² en chaleur.',
 'Tout s’équilibre : EI = rI² + E′I + r′I² + RI². En divisant par I, on retrouve la loi de Pouillet généralisée : I = {{E − E′//r + r′ + R}}.']}],
lecture:{t:'Lire les formules',rows:[
 ['P = U × I','puissance électrique reçue par un dipôle','en watts (W)'],
 ['U = E − rI','tension aux bornes d’un générateur','E : force électromotrice'],
 ['U = E′ + r′I','tension aux bornes d’un moteur','E′ : force contre-électromotrice'],
 ['η = {{P_{utile}//P_{reçue}}}','rendement','toujours inférieur à 1']]},
guide:{enonce:'Une batterie (E = 12 V, r = 0,5 Ω) alimente un moteur (E′ = 10 V, r′ = 1,5 Ω). Calculer I, la puissance utile du moteur et le rendement global.',etapes:[
 ['I = {{E − E′//r + r′}} = {{12 − 10//0,5 + 1,5}} = 1 A.','Loi de Pouillet généralisée, sans résistance extérieure.'],
 ['Puissance utile du moteur : E′I = 10 × 1 = 10 W.','C’est la seule part transformée en travail mécanique.'],
 ['Puissance fournie par la batterie : EI = 12 × 1 = 12 W.','Le reste, 2 W, part en chaleur : rI² + r′I² = 0,5 + 1,5 = 2 W.'],
 ['Rendement global : η = {{10//12}} ≈ 83 %.','Contrôle : 10 + 2 = 12 W, le bilan est complet.']]},
piege:'Ne confonds pas E, la force électromotrice du générateur, qui fait circuler le courant, et E′, celle du moteur, qui s’y oppose : dans la loi de Pouillet généralisée, E′ se soustrait.',
verif:[
 {q:'Un appareil de 2000 W fonctionne pendant 30 min. Il consomme :',ok:'1 kWh',no:['60 kWh','1000 kWh'],ex:'2 kW × 0,5 h = 1 kWh.'},
 {q:'Un moteur reçoit UI = 24 W et perd r′I² = 4 W. Sa puissance utile vaut :',ok:'20 W',no:['28 W','6 W'],ex:'Puissance utile = puissance reçue − pertes = 24 − 4 = 20 W.'},
 {q:'On bloque un moteur en marche. Le courant :',ok:'augmente, car E′ devient nulle',no:['s’annule','ne change pas'],ex:'Sans rotation, plus de force contre-électromotrice : I = {{E//r + r′}}, plus grand. Le moteur chauffe.'}]
},

cond:{
idee:'Un condensateur est un **réservoir de charges** : on le remplit en le branchant sur une pile, il garde son énergie, puis il la rend d’un coup. Le flash d’un appareil photo fonctionne ainsi.',
blocs:[
{t:'Deux plaques face à face',p:[
 'Un condensateur, ce sont deux armatures métalliques séparées par un isolant : de l’air, ou une feuille de plastique. Aucun courant ne peut traverser l’isolant.',
 'Branché sur une pile, il se charge : la pile arrache des électrons à une armature et les pousse sur l’autre, à travers le circuit. Une armature porte alors +q, l’autre −q. Le courant s’arrête quand la tension du condensateur égale celle de la pile.']},
{t:'Manipule : charger, puis décharger',w:'cond',p:[
 'Charge le condensateur : les électrons quittent une armature et s’accumulent sur l’autre, et la tension monte de moins en moins vite. Puis décharge-le dans la lampe : il rend ses charges, et la lampe s’allume brièvement.',
 'Change la capacité ou la tension, et compare la charge q et l’énergie stockée.']},
{t:'Pourquoi q = C U',ol:[
 'Plus on pousse fort, plus on entasse de charges : l’expérience montre que q est proportionnelle à U.',
 'Le coefficient s’appelle la **capacité** C : q = C × U. Elle se mesure en farads (F). Un farad est énorme : on parle plutôt de microfarads (µF).',
 'Pour un condensateur plan, C = {{εS//e}} : de grandes armatures (S grand) très proches (e petit) stockent plus. C’est pourquoi on enroule de longues bandes métalliques séparées par un film très fin.']},
{t:'L’énergie stockée',p:[
 'Charger un condensateur demande de plus en plus d’effort : chaque nouvel électron est repoussé par ceux qui sont déjà entassés. L’énergie totale stockée vaut W = {{1//2}} C U².',
 'Le {{1//2}} vient de là : la tension monte de 0 à U pendant la charge, et en moyenne les charges ont été poussées sous {{U//2}}. W = q × {{U//2}} = {{1//2}} C U².']},
{t:'Associer des condensateurs',p:[
 'En parallèle, c’est comme agrandir les armatures : C = C_{1} + C_{2}. En série, c’est comme éloigner les armatures : {{1//C}} = {{1//C_{1}}} + {{1//C_{2}}}, et la capacité diminue. C’est l’inverse des résistances.']}],
lecture:{t:'Lire les formules',rows:[
 ['q = C U','la charge d’une armature','q en C, C en F, U en V'],
 ['W = {{1//2}} C U²','l’énergie stockée','en joules'],
 ['C = {{εS//e}}','la capacité d’un condensateur plan','S en m², e en m'],
 ['1 µF','10⁻⁶ F','l’unité courante']]},
guide:{enonce:'Un flash utilise un condensateur de 200 µF chargé sous 300 V. L’éclair dure 1 ms. Calculer la charge, l’énergie et la puissance moyenne de l’éclair.',etapes:[
 ['q = CU = 200 × 10⁻⁶ × 300 = 6 × 10⁻² C.','On convertit les µF en farads.'],
 ['W = {{1//2}} C U² = {{1//2}} × 200 × 10⁻⁶ × 300² = 9 J.','Attention au carré : 300² = 90 000.'],
 ['P = {{W//t}} = {{9//10⁻³}} = 9000 W.','Une puissance moyenne, c’est une énergie divisée par une durée.'],
 ['9 J seulement, mais libérés en 1 ms : 9 kW pendant l’éclair.','C’est tout l’intérêt du condensateur : rendre vite une énergie stockée lentement.']]},
piege:'Pense aux unités : 47 µF = 47 × 10⁻⁶ F. Une erreur d’un facteur 10⁶ sur C donne des énergies absurdes.',
verif:[
 {q:'q = 6 × 10⁻⁴ C sous U = 12 V. La capacité vaut :',ok:'50 µF',no:['72 µF','2 × 10⁴ F'],ex:'C = {{q//U}} = {{6 × 10⁻⁴//12}} = 5 × 10⁻⁵ F = 50 µF.'},
 {q:'Le courant traverse-t-il l’isolant d’un condensateur ?',ok:'non : les charges s’accumulent sur les armatures',no:['oui, comme dans un fil','oui, mais seulement pendant la décharge'],ex:'Le courant circule dans le circuit extérieur pendant la charge et la décharge, jamais à travers l’isolant.'},
 {q:'Deux condensateurs de 10 µF en série équivalent à :',ok:'5 µF',no:['20 µF','10 µF'],ex:'{{1//C}} = {{1//10}} + {{1//10}} = {{1//5}}.'}]
},

aop:{
idee:'L’amplificateur opérationnel **compare** ses deux entrées et ajuste sa sortie jusqu’à les rendre égales. Avec deux résistances, on lui fait multiplier une tension par le nombre que l’on veut.',
blocs:[
{t:'Le composant qui veut l’égalité',p:[
 'Un AOP a deux entrées, E^{+} et E^{−}, et une sortie S. Il amplifie énormément la différence V^{+} − V^{−} : un millionième de volt suffit à faire basculer sa sortie. Son énergie vient de son alimentation, souvent ±15 V.',
 'Si on relie la sortie à l’entrée E^{−} par une résistance, l’AOP se corrige lui-même : dès que V^{−} dépasse V^{+}, la sortie baisse, et inversement. Il se stabilise quand V^{+} = V^{−} : c’est le **régime linéaire**.']},
{t:'Manipule : trois montages',w:'aop',p:[
 'Choisis un montage, puis règle u_{e} et R_{2}. La caractéristique u_{s}(u_{e}) est une droite tant que la sortie reste sous U_{sat} : au-delà, l’AOP sature et la courbe devient un palier.']},
{t:'Pourquoi u_{s} = −{{R_{2}//R_{1}}} u_{e} pour l’inverseur',ol:[
 'E^{+} est relié à la masse : V^{+} = 0. En régime linéaire, V^{−} = V^{+} = 0.',
 'Le courant dans R_{1} vaut i = {{u_{e} − 0//R_{1}}} = {{u_{e}//R_{1}}}.',
 'Aucun courant n’entre dans l’AOP : tout ce courant traverse R_{2}. La tension aux bornes de R_{2} vaut 0 − u_{s} = R_{2} i.',
 'D’où u_{s} = −R_{2} × {{u_{e}//R_{1}}} = −{{R_{2}//R_{1}}} u_{e}. Le signe moins veut dire que la sortie est de signe opposé à l’entrée.']},
{t:'La saturation : l’AOP n’invente pas d’énergie',p:[
 'La sortie ne peut pas dépasser la tension d’alimentation : elle plafonne à +U_{sat} ou −U_{sat}, un peu moins de 15 V. Si le calcul donne une valeur plus grande, l’AOP est saturé et la formule ne s’applique plus.',
 'Sans boucle de retour, l’AOP sert de **comparateur** : sa sortie vaut +U_{sat} si V^{+} > V^{−}, et −U_{sat} sinon.']}],
lecture:{t:'Lire les écritures',rows:[
 ['i^{+} = i^{−} = 0','AOP idéal','toujours'],
 ['V^{+} = V^{−}','régime linéaire','avec une boucle de retour sur E^{−}'],
 ['u_{s} = −{{R_{2}//R_{1}}} u_{e}','montage inverseur','amplification négative'],
 ['u_{s} = (1 + {{R_{2}//R_{1}}}) u_{e}','montage non inverseur','amplification supérieure ou égale à 1']]},
guide:{enonce:'Montage non inverseur : R_{1} = 10 kΩ, R_{2} = 22 kΩ et U_{sat} = 14 V. Calculer u_{s} pour u_{e} = 2 V, puis pour u_{e} = 5 V.',etapes:[
 ['A = 1 + {{R_{2}//R_{1}}} = 1 + 2,2 = 3,2.','La formule du non inverseur.'],
 ['u_{e} = 2 V : u_{s} = 3,2 × 2 = 6,4 V.','6,4 V < 14 V : le régime linéaire est valable.'],
 ['u_{e} = 5 V : le calcul donne 3,2 × 5 = 16 V.','On compare toujours le résultat à U_{sat}.'],
 ['16 V > 14 V : l’AOP sature, et u_{s} = 14 V.','La formule ne vaut qu’en régime linéaire.']]},
piege:'Avant d’écrire V^{+} = V^{−}, vérifie que le montage a une boucle de retour sur E^{−}. Et contrôle à la fin que |u_{s}| < U_{sat}.',
verif:[
 {q:'Montage inverseur avec R_{1} = R_{2}. Pour u_{e} = 3 V, u_{s} vaut :',ok:'−3 V',no:['3 V','6 V'],ex:'u_{s} = −{{R_{2}//R_{1}}} u_{e} = −1 × 3 = −3 V.'},
 {q:'En régime linéaire, un AOP idéal vérifie :',ok:'V^{+} = V^{−}',no:['V^{+} = u_{s}','u_{s} = 0'],ex:'C’est l’égalité que l’AOP atteint grâce à la boucle de retour.'},
 {q:'Le calcul donne u_{s} = 25 V alors que U_{sat} = 14 V. En réalité :',ok:'u_{s} = 14 V',no:['u_{s} = 25 V','u_{s} = 0 V'],ex:'La sortie plafonne à U_{sat} : l’AOP est saturé.'}]
},

lent:{
idee:'Une lentille **dévie la lumière** pour former des images. Trois rayons faciles à tracer suffisent pour trouver l’image de n’importe quel objet, et une formule permet de la calculer.',
blocs:[
{t:'Brûler une feuille avec le soleil',p:[
 'Une loupe tenue au soleil concentre la lumière en un petit point brillant qui peut brûler une feuille : c’est le **foyer image** F′. Sa distance à la lentille est la **distance focale** f′.',
 'Une lentille à bords minces est **convergente** : elle rassemble les rayons. Une lentille à bords épais est **divergente** : elle les écarte. Plus la lentille est bombée, plus f′ est petite et plus sa **vergence** C = {{1//f′}} est grande.']},
{t:'Manipule : déplace l’objet',w:'lentille',p:[
 'Déplace l’objet et change la focale. Trois rayons se tracent : celui qui passe par le centre n’est pas dévié, celui qui arrive parallèle à l’axe ressort par F′, celui qui passe par F ressort parallèle. L’image est là où ils se croisent.',
 'Rapproche l’objet du foyer : l’image s’éloigne et grandit. Passe entre F et la lentille : les rayons ne se croisent plus derrière, l’image devient virtuelle. C’est la loupe.']},
{t:'Pourquoi la relation de conjugaison',ol:[
 'Les triangles OAB et OA′B′ sont semblables, grâce au rayon qui passe par O : {{A′B′//AB}} = {{OA′//OA}}.',
 'Les triangles F′OI et F′A′B′ le sont aussi, grâce au rayon qui passe par F′ : {{A′B′//OI}} = {{F′A′//OF′}}, avec OI = AB.',
 'On égale les deux rapports, on remplace F′A′ par OA′ − OF′, puis on divise par OA′ : on obtient {{1//OA′}} − {{1//OA}} = {{1//OF′}}.']},
{t:'Réelle ou virtuelle ?',p:[
 'Une image est **réelle** quand les rayons se croisent vraiment : on peut la recueillir sur un écran, comme au cinéma. Avec une seule lentille convergente, elle est alors renversée.',
 'Une image est **virtuelle** quand seuls les prolongements des rayons se croisent : on ne la voit qu’en regardant à travers la lentille. C’est le cas de la loupe, qui donne une image droite et agrandie.']}],
lecture:{t:'Lire les formules',rows:[
 ['{{1//OA′}} − {{1//OA}} = {{1//OF′}}','la relation de conjugaison','mesures algébriques'],
 ['γ = {{OA′//OA}}','le grandissement','γ < 0 : image renversée'],
 ['C = {{1//f′}}','la vergence','en dioptries, f′ en mètres']]},
guide:{enonce:'Une lentille convergente a une vergence de 8 δ. Un objet AB de 2 cm est placé à 20 cm devant elle. Position, nature et taille de l’image ?',etapes:[
 ['f′ = {{1//8}} = 0,125 m = 12,5 cm ; OA = −20 cm.','On convertit et on met le signe : l’objet est devant la lentille.'],
 ['{{1//OA′}} = {{1//12,5}} + {{1//−20}} = 0,08 − 0,05 = 0,03, donc OA′ ≈ 33,3 cm.','On isole {{1//OA′}} dans la relation de conjugaison.'],
 ['γ = {{OA′//OA}} = {{33,3//−20}} ≈ −1,67.','Grandissement négatif : image renversée.'],
 ['A′B′ = γ × AB ≈ −3,3 cm : image réelle, renversée, agrandie, à 33 cm derrière la lentille.','Cohérent : l’objet est entre F et 2F, l’image est plus loin et plus grande.']]},
piege:'Dans la relation de conjugaison, OA est négatif pour un objet réel placé devant la lentille. Mets toujours les signes avant de calculer.',
verif:[
 {q:'Une lentille de distance focale 25 cm a une vergence de :',ok:'4 δ',no:['25 δ','0,04 δ'],ex:'C = {{1//0,25}} = 4 δ.'},
 {q:'Un rayon qui passe par le centre optique d’une lentille :',ok:'n’est pas dévié',no:['ressort par F′','ressort parallèle à l’axe'],ex:'Au centre, la lentille se comporte comme une lame très fine à faces parallèles.'},
 {q:'L’image donnée par une loupe est :',ok:'virtuelle, droite et agrandie',no:['réelle et renversée','réelle, droite et réduite'],ex:'L’objet est entre F et O : les rayons divergent après la lentille.'}]
},

pile:{
idee:'Une pile, c’est une **oxydoréduction à distance** : au lieu de plonger le zinc dans la solution de cuivre, on sépare les deux, et les électrons sont obligés de passer par un fil. Ce courant fait marcher la lampe.',
blocs:[
{t:'Du clou à la pile',p:[
 'Quand on plonge du zinc dans une solution de sulfate de cuivre, les électrons passent directement du zinc aux ions Cu²⁺ : la solution chauffe un peu, mais aucun courant utilisable n’est produit.',
 'Séparons les deux : le zinc dans une solution de Zn²⁺, le cuivre dans une solution de Cu²⁺. Relions les lames par un fil et les solutions par un **pont salin**. Les électrons ne peuvent plus sauter directement : ils prennent le fil. Voilà un courant électrique.']},
{t:'Manipule : construis une pile',w:'pile',p:[
 'Choisis deux métaux. Le plus réducteur devient le pôle − : il s’use. L’autre devient le pôle + : il grossit. Observe les électrons dans le fil, les ions dans le pont salin, et la tension affichée par le voltmètre. Fais ensuite fonctionner la pile une heure.']},
{t:'Pourquoi E = E°(+) − E°(−)',ol:[
 'On ne peut pas mesurer le potentiel d’un seul couple : un voltmètre mesure toujours une différence entre deux points.',
 'On choisit donc une référence, l’électrode standard à hydrogène, de potentiel 0 V par convention. Le E° d’un couple est la f.é.m. de la pile qu’il forme avec cette électrode.',
 'Pour une pile formée de deux couples quelconques, la f.é.m. est la différence de leurs potentiels : E = E°(+) − E°(−). Le pôle + est le couple de plus grand E°.']},
{t:'Prévoir une réaction avec les E°',p:[
 'Le classement des couples par leur E° est celui de la règle du gamma, mais chiffré : l’oxydant le plus fort a le plus grand E°, le réducteur le plus fort a le plus petit.',
 'Une réaction se fait spontanément entre l’oxydant du couple de plus grand E° et le réducteur du couple de plus petit E°. Plus l’écart est grand, plus la pile formée a une f.é.m. élevée.']}],
lecture:{t:'Lire les écritures',rows:[
 ['Zn | Zn²⁺ || Cu²⁺ | Cu','le schéma de la pile Daniell','pôle − à gauche'],
 ['E = E°(+) − E°(−)','la f.é.m. de la pile','en volts'],
 ['E° = 0 V','le couple H_{3}O^{+}/H_{2}','la référence']]},
guide:{enonce:'On réalise une pile avec une lame de fer dans une solution de Fe²⁺ et une lame d’argent dans une solution de Ag⁺. E°(Fe²⁺/Fe) = −0,44 V et E°(Ag⁺/Ag) = 0,80 V. Polarité, réactions aux électrodes, bilan et f.é.m. ?',etapes:[
 ['Le fer a le plus petit E° : c’est le pôle −. L’argent est le pôle +.','Le réducteur le plus fort s’oxyde.'],
 ['Pôle − : Fe → Fe²⁺ + 2 e⁻. Pôle + : Ag⁺ + e⁻ → Ag.','Oxydation au pôle −, réduction au pôle +.'],
 ['Bilan : Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag.','On multiplie la demi-équation de l’argent par 2 pour équilibrer les électrons.'],
 ['E = 0,80 − (−0,44) = 1,24 V.','La f.é.m. est toujours positive : E°(+) − E°(−).']]},
piege:'Pour équilibrer le bilan, on multiplie les demi-équations, mais jamais les E° : la f.é.m. reste E°(+) − E°(−).',
verif:[
 {q:'Dans une pile, les électrons circulent dans le fil :',ok:'du pôle − vers le pôle +',no:['du pôle + vers le pôle −','à travers le pont salin'],ex:'Ils sont libérés par l’oxydation au pôle − et captés par la réduction au pôle +.'},
 {q:'E°(Cu²⁺/Cu) = 0,34 V et E°(Ag⁺/Ag) = 0,80 V. La f.é.m. de la pile cuivre-argent vaut :',ok:'0,46 V',no:['1,14 V','−0,46 V'],ex:'0,80 − 0,34 = 0,46 V.'},
 {q:'Au pôle + d’une pile se produit :',ok:'une réduction',no:['une oxydation','une libération d’électrons'],ex:'L’oxydant du couple de plus grand E° y capte les électrons.'}]
},

elys:{
idee:'Une électrolyse, c’est une **pile que l’on fait marcher à l’envers** : un générateur pousse les électrons dans le sens contraire de la réaction naturelle, et force une transformation qui ne se ferait pas toute seule.',
blocs:[
{t:'Forcer la nature',p:[
 'Une solution de chlorure de cuivre reste bleue indéfiniment : les ions Cu²⁺ et Cl⁻ ne réagissent pas entre eux. C’est l’inverse qui est naturel : le cuivre et le dichlore réagissent spontanément pour former ces ions.',
 'Plonge deux électrodes de graphite dans la solution et relie-les à un générateur. Du cuivre se dépose sur l’une, du dichlore se dégage sur l’autre : le générateur a forcé la réaction inverse de la réaction naturelle, Cu²⁺ + 2 Cl⁻ → Cu + Cl_{2}.']},
{t:'Manipule : l’électrolyse du chlorure de cuivre',w:'electrolyse',p:[
 'Règle l’intensité et fais passer le courant. Les ions Cu²⁺ migrent vers la cathode et s’y déposent ; les ions Cl⁻ migrent vers l’anode et y forment des bulles de dichlore. Le compteur calcule la masse de cuivre déposée.']},
{t:'Pourquoi m = {{M I t//n F}}',ol:[
 'Le générateur fait passer la quantité d’électricité Q = I × t, en coulombs.',
 'Une mole d’électrons porte une charge de 96 500 C : c’est le **faraday** F. La quantité de matière d’électrons est donc n(e⁻) = {{Q//F}}.',
 'Chaque ion Cu²⁺ consomme 2 électrons : n(Cu) = {{n(e⁻)//2}}. Pour un ion M^{n+}, on divise par n.',
 'La masse déposée vaut m = n × M, d’où m = {{M × I × t//n × F}}.']},
{t:'L’électrolyse dans l’industrie',p:[
 'On recouvre des objets d’une fine couche de métal (cuivrage, chromage, argenture) en les plaçant à la cathode. On purifie le cuivre en mettant du cuivre impur à l’anode : il s’y dissout, puis se redépose pur à la cathode.',
 'L’aluminium, le dichlore et la soude sont fabriqués par électrolyse. Cette industrie consomme énormément d’électricité : les usines d’aluminium s’installent près des barrages hydroélectriques.']}],
lecture:{t:'Lire les écritures',rows:[
 ['anode','l’électrode où a lieu l’oxydation','reliée au + du générateur'],
 ['cathode','l’électrode où a lieu la réduction','reliée au − du générateur'],
 ['Q = I t','la quantité d’électricité','en coulombs'],
 ['F = 96 500 C/mol','la charge d’une mole d’électrons','le faraday']]},
guide:{enonce:'On veut déposer 1,27 g de cuivre sur un objet par électrolyse d’une solution de Cu²⁺, avec un courant de 2 A. Combien de temps faut-il ? M(Cu) = 63,5 g/mol.',etapes:[
 ['n(Cu) = {{1,27//63,5}} = 0,02 mol.','On passe de la masse à la quantité de matière.'],
 ['Cu²⁺ + 2 e⁻ → Cu : n(e⁻) = 2 × 0,02 = 0,04 mol.','Deux électrons par atome de cuivre déposé.'],
 ['Q = n(e⁻) × F = 0,04 × 96 500 = 3860 C.','Le faraday convertit les moles d’électrons en coulombs.'],
 ['t = {{Q//I}} = {{3860//2}} = 1930 s, soit environ 32 min.','Contrôle avec la formule : m = {{63,5 × 2 × 1930//2 × 96 500}} = 1,27 g.']]},
piege:'N’oublie pas le nombre d’électrons échangés : un ion Cu²⁺ en consomme 2, un ion Ag⁺ un seul. À courant et durée égaux, on dépose deux fois plus de moles d’argent que de cuivre.',
verif:[
 {q:'Dans une électrolyse, la cathode est reliée :',ok:'au pôle − du générateur',no:['au pôle + du générateur','au pont salin'],ex:'Le générateur y envoie les électrons, qui réduisent les cations.'},
 {q:'Le faraday F = 96 500 C/mol représente :',ok:'la charge d’une mole d’électrons',no:['la masse d’une mole de cuivre','l’intensité d’une électrolyse'],ex:'F = N_{A} × e = 6,02 × 10²³ × 1,6 × 10⁻¹⁹ ≈ 96 500 C/mol.'},
 {q:'À intensité et durée égales, on dépose plus de moles :',ok:'d’argent (Ag⁺) que de cuivre (Cu²⁺)',no:['de cuivre que d’argent','autant des deux'],ex:'Ag⁺ ne consomme qu’un électron, Cu²⁺ en consomme deux.'}]
},

vsec:{
idee:'L’oxydoréduction n’a pas besoin de solution : à haute température, un réducteur **arrache l’oxygène** d’un oxyde métallique. C’est ainsi qu’on obtient le fer, le cuivre ou le zinc à partir de leurs minerais.',
blocs:[
{t:'Du minerai au métal',p:[
 'Dans la nature, la plupart des métaux sont combinés à l’oxygène : le minerai de fer, c’est surtout de l’oxyde Fe_{2}O_{3}, comme la rouille. Pour récupérer le métal, il faut lui arracher son oxygène.',
 'On utilise un corps plus avide d’oxygène que le métal : le carbone, le monoxyde de carbone ou l’aluminium. L’oxyde est **réduit**, il perd son oxygène ; le réducteur est **oxydé**, il le gagne.']},
{t:'Manipule : l’aluminothermie',w:'thermite',p:[
 'Mélange de l’oxyde de fer et de la poudre d’aluminium, puis allume. La réaction est si violente qu’elle fait fondre le fer : on s’en sert pour souder les rails de chemin de fer. Regarde les atomes d’oxygène changer de partenaire.']},
{t:'Le nombre d’oxydation, une charge fictive',ol:[
 'Dans les oxydes, on fait comme si chaque atome d’oxygène avait pris 2 électrons : son nombre d’oxydation vaut −II. L’hydrogène vaut +I, et un corps simple vaut 0.',
 'La somme des n.o. d’un édifice vaut sa charge. Dans Fe_{2}O_{3} : 2x + 3 × (−II) = 0, donc le fer est à +III.',
 'Quand un n.o. **augmente**, l’élément est oxydé ; quand il **diminue**, il est réduit. Dans l’aluminothermie, Fe passe de +III à 0 (réduit) et Al de 0 à +III (oxydé).',
 'Les variations se compensent : 2 × (−3) pour le fer, 2 × (+3) pour l’aluminium. C’est une façon d’équilibrer les équations.']},
{t:'Le haut fourneau',fig:'fourneau',p:[
 'Dans un haut fourneau, on verse par le haut du minerai de fer et du coke, c’est-à-dire du carbone. En bas, on souffle de l’air chaud : le coke brûle et donne du monoxyde de carbone CO.',
 'En remontant, CO réduit l’oxyde de fer : Fe_{2}O_{3} + 3 CO → 2 Fe + 3 CO_{2}. Le fer fondu coule au fond et sort par le bas : c’est la fonte, que l’on transforme ensuite en acier.']}],
lecture:{t:'Lire les écritures',rows:[
 ['n.o.(O) = −II','l’oxygène dans un oxyde','sauf dans O_{2}'],
 ['le n.o. augmente','oxydation','le réducteur s’oxyde'],
 ['le n.o. diminue','réduction','l’oxydant se réduit'],
 ['Fe_{2}O_{3} + 2 Al → 2 Fe + Al_{2}O_{3}','l’aluminothermie','très exothermique']]},
guide:{enonce:'Équilibrer la réduction de l’oxyde magnétique Fe_{3}O_{4} par le monoxyde de carbone : Fe_{3}O_{4} + CO → Fe + CO_{2}.',etapes:[
 ['Dans Fe_{3}O_{4}, 3x = 8, soit x = +{{8//3}} en moyenne. Le carbone passe de +II dans CO à +IV dans CO_{2}.','On calcule les n.o. avant et après.'],
 ['Fer : 3 atomes passent de +{{8//3}} à 0, soit une variation totale de −8. Carbone : +2 par atome.','On compte la variation totale pour chaque élément.'],
 ['Il faut 4 CO pour compenser −8 : Fe_{3}O_{4} + 4 CO → 3 Fe + 4 CO_{2}.','Les augmentations et les diminutions doivent se compenser.'],
 ['Contrôle : O : 4 + 4 = 8 = 4 × 2 ; Fe : 3 = 3 ; C : 4 = 4.','On vérifie toujours la conservation des éléments.']]},
piege:'Le nombre d’oxydation s’écrit en chiffres romains, et peut même être fractionnaire en moyenne, comme dans Fe_{3}O_{4}. Ce n’est pas une vraie charge : un oxyde solide ne contient pas forcément d’ions isolés.',
verif:[
 {q:'Dans CO_{2}, le n.o. du carbone vaut :',ok:'+IV',no:['+II','−IV'],ex:'x + 2 × (−II) = 0, donc x = +IV.'},
 {q:'Dans Fe_{2}O_{3} + 3 CO → 2 Fe + 3 CO_{2}, l’oxydant est :',ok:'Fe_{2}O_{3}',no:['CO','Fe'],ex:'Le fer passe de +III à 0 : son n.o. diminue, Fe_{2}O_{3} est réduit, c’est donc l’oxydant.'},
 {q:'Pourquoi peut-on souder des rails par aluminothermie ?',ok:'la réaction dégage assez de chaleur pour obtenir du fer liquide',no:['l’aluminium colle le fer','la réaction se fait à froid'],ex:'La réaction est très exothermique : on dépasse 2000 °C.'}]
}
};
