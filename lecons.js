const LE={
calc:{
idee:'Calculer dans ℝ, c’est savoir **ce que chaque écriture veut dire** : une puissance compte des multiplications, une racine carrée retrouve le côté d’un carré.',
blocs:[
{t:'Des poupées russes de nombres',fig:'ens',p:[
 'Les ensembles de nombres sont rangés les uns dans les autres, comme des poupées russes. ℕ contient les entiers naturels 0, 1, 2… ℤ y ajoute les entiers négatifs. 𝔻 contient les décimaux, qui s’écrivent avec un nombre fini de chiffres après la virgule.',
 'ℚ contient toutes les fractions. {{1//3}} = 0,333… est rationnel, mais pas décimal : ses chiffres ne s’arrêtent jamais. Enfin, ℝ ajoute les nombres qu’aucune fraction n’atteint, comme √2 ou π. Ce sont les **irrationnels**.']},
{t:'Une puissance compte des multiplications',w:'puiss',p:[
 '2^{5}, c’est 2 × 2 × 2 × 2 × 2 : on multiplie 5 fois le nombre 2. Toutes les règles en découlent. Par exemple, 2^{3} × 2^{2}, c’est 3 facteurs suivis de 2 facteurs, soit 5 facteurs : on ajoute les exposants.',
 'Pourquoi 2^{0} = 1 et 2^{−1} = {{1//2}} ? Regarde l’escalier : chaque pas vers la droite multiplie par 2, chaque pas vers la gauche divise par 2. En partant de 2^{1} = 2 et en reculant d’un pas à chaque fois, on tombe sur 1, puis sur 0,5 et sur 0,25 : ce sont {{1//2}} et {{1//4}}.'],ol:[
 'a^{m} × a^{n} = a^{m+n} : on met bout à bout m facteurs et n facteurs.',
 '{{a^{m}//a^{n}}} = a^{m−n} : chaque facteur du bas en simplifie un du haut.',
 '(a^{m})^{n} = a^{mn} : n paquets de m facteurs.',
 '(−a)^{n} : les signes moins vont par paires. Avec un nombre pair de facteurs, le résultat est positif ; impair, il est négatif.']},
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
 'C’est aussi pour cela que √a n’existe pas quand a < 0 : aucun réel multiplié par lui-même ne donne un résultat négatif.'],ol:[
 '(−3)² = 9 et 3² = 9 : deux nombres ont le même carré.',
 'Mais √9 ne peut désigner qu’un seul nombre : on choisit le positif, 3.',
 'Donc √((−3)²) = √9 = 3, qui est |−3|. En général, √(a²) = |a|, et pas a.',
 'Pour résoudre x² = 9, on n’oublie pas la solution négative : x = 3 ou x = −3.']},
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
 {q:'Parmi ces nombres, lequel est rationnel mais pas décimal ?',ok:'{{1//3}}',no:[['0,25','0,25 = {{1//4}} s’écrit avec un nombre fini de chiffres après la virgule : il est décimal.'],['√2','√2 n’est pas rationnel du tout : aucune fraction ne vaut √2.'],['−5','−5 est un entier relatif, donc aussi un décimal.']],ex:'{{1//3}} = 0,333… est une fraction, donc un rationnel. Mais ses chiffres ne s’arrêtent jamais : il n’est pas décimal.'},
 {q:'2^{3} × 2^{4} est égal à :',ok:'2^{7}',no:[['2^{12}','Tu as multiplié les exposants. On les multiplie seulement pour une puissance de puissance, comme (2^{3})^{4}.'],['4^{7}','On ne multiplie pas les bases : un produit de puissances de 2 reste une puissance de 2.'],['4^{12}','Deux erreurs à la fois : les bases et les exposants ont été multipliés.']],ex:'3 facteurs 2, puis 4 facteurs 2 : cela fait 7 facteurs 2. Pour un produit, on ajoute les exposants.'},
 {q:'−3^{2} est égal à :',p:1,ok:'−9',no:[['9','Tu as calculé (−3)^{2}. Sans parenthèses, la puissance se calcule avant le signe moins.'],['−6','3^{2} n’est pas 3 × 2 : c’est 3 × 3.'],['6','Deux erreurs : le carré a été confondu avec un double, et le signe a été perdu.']],ex:'−3^{2} = −(3 × 3) = −9. Seul le 3 est au carré. Pour élever −3 au carré, il faut écrire (−3)^{2} = 9.'},
 {q:'10^{−3} est égal à :',ok:'0,001',no:[['−1 000','Un exposant négatif ne rend pas le nombre négatif : il veut dire « inverse ».'],['−0,001','Une puissance de 10 est toujours positive.'],['0,000 1','Compte les rangs : 10^{−3} = {{1//1 000}}, la virgule recule de 3 rangs, pas de 4.']],ex:'10^{−3} = {{1//10^{3}}} = {{1//1 000}} = 0,001. Chaque pas vers la gauche dans l’escalier divise par 10.'},
 {q:'Pour a ≠ 0, {{a^{5}//a^{2}}} est égal à :',ok:'a^{3}',no:[['a^{7}','Tu as ajouté les exposants. Pour un quotient, on les soustrait.'],['a^{10}','On ne multiplie pas les exposants ici.'],['a^{2,5}','On ne divise pas les exposants : on les soustrait.']],ex:'Chacun des 2 facteurs du bas simplifie un facteur du haut : il reste 5 − 2 = 3 facteurs a.'},
 {q:'(−2)^{5} est égal à :',ok:'−32',no:[['32','5 est impair : un signe moins reste sans partenaire, le résultat est négatif.'],['−10','(−2)^{5} n’est pas (−2) × 5 : c’est (−2) × (−2) × (−2) × (−2) × (−2).'],['10','Puissance confondue avec un produit, et signe perdu.']],ex:'Les signes moins vont par paires : 4 d’entre eux donnent +, le 5^{e} reste. Et 2^{5} = 32. Donc (−2)^{5} = −32.'},
 {q:'(x − 3)^{2} est égal à :',p:1,ok:'x^{2} − 6x + 9',no:[['x^{2} − 9','Tu as oublié le double produit : −2 × x × 3 = −6x. Ce sont les deux rectangles du dessin.'],['x^{2} + 9','Le double produit −6x a disparu.'],['x^{2} − 6x − 9','(−3)^{2} = +9 : le dernier terme d’un carré est toujours positif.']],ex:'(a − b)^{2} = a^{2} − 2ab + b^{2}, avec a = x et b = 3 : x^{2} − 6x + 9. Contrôle avec x = 5 : (5 − 3)^{2} = 4 et 25 − 30 + 9 = 4.'},
 {q:'Une factorisation de 4x^{2} − 25 est :',ok:'(2x − 5)(2x + 5)',no:[['(2x − 5)^{2}','(2x − 5)^{2} = 4x^{2} − 20x + 25 : il y a un double produit en trop.'],['(4x − 5)(4x + 5)','(4x)^{2} = 16x^{2}, pas 4x^{2}. Il faut a = 2x.'],['(2x − 25)(2x + 25)','25 = 5^{2}, donc b = 5, pas 25.']],ex:'On reconnaît a^{2} − b^{2} avec a = 2x et b = 5. Donc 4x^{2} − 25 = (2x − 5)(2x + 5).'},
 {q:'Pour tout réel x, √(x^{2}) est égal à :',p:1,ok:'|x|',no:[['x','Faux dès que x est négatif : pour x = −4, √16 = 4, pas −4.'],['−x','Faux dès que x est positif : pour x = 4, √16 = 4, pas −4.'],['x^{2}','La racine défait le carré : on ne retombe pas sur x^{2}.']],ex:'Une racine n’est jamais négative. √(x^{2}) est le nombre positif dont le carré vaut x^{2} : c’est |x|.'},
 {q:'√50 s’écrit aussi :',ok:'5√2',no:[['25√2','On prend la racine de 25 : √50 = √25 × √2 = 5√2.'],['2√5','2√5 = √20, pas √50.'],['10√5','(10√5)^{2} = 500, pas 50.']],ex:'50 = 25 × 2, et 25 est un carré parfait. Comme √(ab) = √a × √b : √50 = 5√2.'},
 {q:'√50 − √18 est égal à :',p:1,ok:'2√2',no:[['√32','La racine ne passe pas dans une différence : √50 − √18 ≠ √(50 − 18).'],['8√2','Tu as ajouté au lieu de soustraire : 5√2 + 3√2 = 8√2.'],['2','On garde √2 : 5 mangues moins 3 mangues font 2 mangues, ici 2√2.']],ex:'√50 = 5√2 et √18 = 3√2. Donc √50 − √18 = 5√2 − 3√2 = 2√2.'},
 {q:'{{1//√3 − 1}} est égal à :',ok:'{{√3 + 1//2}}',no:[['√3 + 1','Le dénominateur ne vaut pas 1 : (√3)^{2} − 1^{2} = 3 − 1 = 2.'],['{{√3 − 1//2}}','On multiplie par la quantité conjuguée √3 + 1 : c’est elle qui passe au numérateur.'],['√3 − 1','Inverser un nombre ne revient pas à le recopier.']],ex:'On multiplie en haut et en bas par √3 + 1 : {{√3 + 1//(√3 − 1)(√3 + 1)}} = {{√3 + 1//3 − 1}} = {{√3 + 1//2}}.'},
 {q:'0,000 52 en notation scientifique s’écrit :',ok:'5,2 × 10^{−4}',no:[['52 × 10^{−5}','C’est bien égal, mais ce n’est pas la notation scientifique : il faut un seul chiffre non nul avant la virgule.'],['5,2 × 10^{4}','Un nombre plus petit que 1 a un exposant négatif.'],['5,2 × 10^{−3}','Compte les rangs : la virgule avance de 4 rangs pour arriver après le 5.']],ex:'On écrit a × 10^{p} avec 1 ≤ a < 10. Ici a = 5,2 et la virgule s’est déplacée de 4 rangs vers la droite : p = −4.'},
 {q:'(2 × 10^{3}) × (3 × 10^{−5}) est égal à :',ok:'6 × 10^{−2}',no:[['6 × 10^{−15}','Les exposants s’ajoutent, ils ne se multiplient pas.'],['5 × 10^{−2}','2 × 3 = 6, pas 2 + 3.'],['6 × 10^{8}','Attention au signe : 3 + (−5) = −2.']],ex:'On multiplie les nombres entre eux, puis les puissances de 10 : 2 × 3 = 6 et 10^{3} × 10^{−5} = 10^{−2}.'}],
exos:[
 {t:'Puissances',e:'Écrire chaque nombre sous la forme d’une puissance de 2, puis donner sa valeur.',q:['A = (2^{3})^{2} × 2^{−4}','B = {{2^{5} × 4//8^{2}}}'],ind:'Commence par écrire 4 et 8 comme des puissances de 2.',cor:[['A = 2^{6} × 2^{−4}','Puissance de puissance : on multiplie les exposants, 3 × 2 = 6.'],['A = 2^{6 + (−4)} = 2^{2} = 4','Produit : on ajoute les exposants.'],['4 = 2^{2} et 8^{2} = (2^{3})^{2} = 2^{6}','Tout écrire avec la même base avant de calculer.'],['B = {{2^{5} × 2^{2}//2^{6}}} = {{2^{7}//2^{6}}} = 2^{1} = 2','En haut on ajoute les exposants, puis on soustrait celui du bas.']],pi:'8^{2} n’est pas 2^{8} : 8^{2} = 64 et 2^{8} = 256. Passe toujours par 8 = 2^{3}.'},
 {t:'Racines carrées',e:'On pose A = √12 + √27 − √48 et B = (2 − √3)(2 + √3).',q:['1. Écrire A sous la forme a√3, avec a entier.','2. Calculer B.','3. En déduire l’écriture de {{1//2 − √3}} sans racine au dénominateur.'],ind:'12, 27 et 48 sont des multiples de 3 : cherche à chaque fois le plus grand carré parfait caché dedans.',cor:[['√12 = √(4 × 3) = 2√3 ; √27 = √(9 × 3) = 3√3 ; √48 = √(16 × 3) = 4√3','On sort le carré parfait de la racine.'],['A = 2√3 + 3√3 − 4√3 = √3','Comme pour des mangues : 2 + 3 − 4 = 1, il reste 1 fois √3.'],['B = 2^{2} − (√3)^{2} = 4 − 3 = 1','Identité (a − b)(a + b) = a^{2} − b^{2}.'],['{{1//2 − √3}} = {{2 + √3//(2 − √3)(2 + √3)}} = {{2 + √3//1}} = 2 + √3','On multiplie en haut et en bas par la quantité conjuguée, et B donne le dénominateur.']],pi:'√12 + √27 n’est pas √39. On simplifie chaque racine séparément, puis on regroupe les √3.'},
 {t:'Identités remarquables',e:'Sans calculatrice.',q:['1. Développer (2x − 3)^{2} et (x + 1)^{3}.','2. Factoriser E = (x + 2)^{2} − 9 et F = x^{3} − 8.','3. Calculer 101^{2} et 99 × 101 de tête.'],ind:'Pour E, ne développe pas : repère la forme a^{2} − b^{2}. Pour F, 8 = 2^{3}.',cor:[['(2x − 3)^{2} = 4x^{2} − 12x + 9','a = 2x, b = 3 : a^{2} = 4x^{2}, 2ab = 12x, b^{2} = 9.'],['(x + 1)^{3} = x^{3} + 3x^{2} + 3x + 1','Formule a^{3} + 3a^{2}b + 3ab^{2} + b^{3} avec a = x et b = 1.'],['E = (x + 2)^{2} − 3^{2} = (x + 2 − 3)(x + 2 + 3) = (x − 1)(x + 5)','a = x + 2 et b = 3. Les parenthèses gardent a entier.'],['F = x^{3} − 2^{3} = (x − 2)(x^{2} + 2x + 4)','Formule a^{3} − b^{3} = (a − b)(a^{2} + ab + b^{2}). Vérifie en redéveloppant.'],['101^{2} = (100 + 1)^{2} = 10 000 + 200 + 1 = 10 201','On choisit un découpage facile : 100 + 1.'],['99 × 101 = (100 − 1)(100 + 1) = 10 000 − 1 = 9 999','Identité a^{2} − b^{2}.']],pi:'Pour factoriser E, ne développe pas (x + 2)^{2} : tu perdrais la forme a^{2} − b^{2}. Garde x + 2 en bloc.'}]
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
 'Une distance n’est jamais négative : |x − 2| = −1 n’a aucune solution.'],ol:[
 '|x + 3| = |x − (−3)| : un plus cache un moins, c’est la distance à −3.',
 '|a| = |b| veut dire que a et b sont à la même distance de 0 : a = b ou a = −b.',
 '|ab| = |a| × |b|, et |a + b| ≤ |a| + |b| : faire un pas a puis un pas b ne t’éloigne jamais de 0 de plus que |a| + |b|.']},
{t:'Trois cas qui reviennent souvent',ol:[
 'Avec un coefficient : |2x − 3| ≤ 5 équivaut à −5 ≤ 2x − 3 ≤ 5, soit −2 ≤ 2x ≤ 8, donc −1 ≤ x ≤ 4. Solution : [−1 ; 4].',
 'Deux valeurs absolues égales : |x − 1| = |x + 3| veut dire que x est à la même distance de 1 et de −3. C’est leur milieu : x = −1. Contrôle : |−2| = |2|.',
 'Une somme de valeurs absolues : pour f(x) = |x − 2| + |x + 1|, on enlève les barres sur chaque intervalle. Si x < −1, f(x) = −2x + 1. Si −1 ≤ x ≤ 2, f(x) = 3. Si x > 2, f(x) = 2x − 1.',
 'Résoudre f(x) = 5 : à gauche, −2x + 1 = 5 donne x = −2, qui est bien inférieur à −1. Au milieu, 3 ≠ 5. À droite, 2x − 1 = 5 donne x = 3, qui est bien supérieur à 2. Solutions : −2 et 3.',
 'Toujours vérifier que la solution trouvée appartient à l’intervalle où l’on a calculé.']},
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
 {q:'|−7| est égal à :',ok:'7',no:[['−7','Une valeur absolue est une distance : elle n’est jamais négative.'],['±7','|−7| est un seul nombre : la distance entre −7 et 0.'],['49','Tu as élevé au carré. |−7| est une distance, pas un carré.']],ex:'|−7| est la distance entre −7 et 0 sur la droite : 7 unités.'},
 {q:'Si x < 0, alors |x| est égal à :',p:1,ok:'−x',no:[['x','Pour x = −5, |x| = 5 alors que x = −5 : c’est faux.'],['−|x|','−|x| est toujours négatif ou nul, alors qu’une valeur absolue est positive.'],['x²','Pour x = −5, x² = 25 alors que |x| = 5.']],ex:'Si x est négatif, −x est positif : pour x = −5, −x = 5 = |x|. Ce signe moins rend le résultat positif.'},
 {q:'|x − 4| représente :',ok:'la distance entre x et 4',no:[['la distance entre x et −4','C’est |x + 4|, car x + 4 = x − (−4).'],['le nombre x − 4','x − 4 peut être négatif, une distance non : pour x = 1, x − 4 = −3 mais |x − 4| = 3.'],['la distance entre x et 0, moins 4','Cela s’écrit |x| − 4 : pour x = −1, |x − 4| = 5 mais |x| − 4 = −3.']],ex:'|x − a| est toujours l’écart entre x et a sur la droite des réels.'},
 {q:'Les solutions de |x − 3| = 5 sont :',ok:'−2 et 8',no:[['8 seulement','Il y a deux points à 5 unités de 3 : un à droite (8), un à gauche (−2).'],['−8 et 8','On part de 3, pas de 0 : 3 − 5 et 3 + 5.'],['2 et 8','3 − 5 = −2, pas 2.']],ex:'x est à 5 unités de 3 : x = 3 − 5 = −2 ou x = 3 + 5 = 8.'},
 {q:'L’équation |x + 2| = −3 a pour solutions :',p:1,ok:'aucune',no:[['−5 et 1','Ces valeurs donnent |x + 2| = 3, pas −3.'],['−5 seulement','|−5 + 2| = |−3| = 3, pas −3.'],['1 seulement','|1 + 2| = 3, pas −3.']],ex:'Une distance n’est jamais négative : aucune valeur de x ne donne −3. S = ∅.'},
 {q:'|x − 1| ≤ 3 équivaut à :',ok:'x ∈ [−2 ; 4]',no:[['x ∈ ]−∞ ; −2] ∪ [4 ; +∞[','C’est |x − 1| ≥ 3 : les points à au moins 3 unités de 1.'],['x ∈ [−3 ; 3]','Le centre est 1, pas 0 : [1 − 3 ; 1 + 3].'],['x ∈ ]−2 ; 4[','≤ garde les bornes : −2 et 4 sont exactement à 3 de 1, ils conviennent.']],ex:'x est au plus à 3 de 1 : 1 − 3 ≤ x ≤ 1 + 3.'},
 {q:'L’intervalle [−1 ; 7] a pour centre et pour rayon :',ok:'centre 3, rayon 4',no:[['centre 4, rayon 3','Inversés. Le centre est le milieu, {{−1 + 7//2}} = 3. Le rayon est la demi-longueur, {{7 − (−1)//2}} = 4.'],['centre 3, rayon 8','8 est la longueur de l’intervalle. Le rayon en est la moitié.'],['centre 4, rayon 4','Le centre est {{−1 + 7//2}} = 3 : attention au signe de −1.']],ex:'Centre {{a + b//2}} = 3 et rayon {{b − a//2}} = 4 : x ∈ [−1 ; 7] équivaut à |x − 3| ≤ 4.'},
 {q:'[1 ; 5] ∩ [3 ; 8] est égal à :',ok:'[3 ; 5]',no:[['[1 ; 8]','C’est la réunion : tout ce qui est dans l’un ou dans l’autre.'],['∅','Les deux intervalles se chevauchent entre 3 et 5.'],[']3 ; 5[','3 et 5 appartiennent aux deux intervalles : les crochets restent fermés.']],ex:'L’intersection est la partie commune : de 3 à 5, bornes comprises.'},
 {q:'On sait que x > 2. On en déduit :',p:1,ok:'−3x < −6',no:[['−3x > −6','Le sens n’a pas changé. Multiplier par un nombre négatif inverse l’ordre.'],['−3x > 6','Le signe moins a disparu : −3 × 2 = −6, et le sens doit changer.'],['−3x ≥ −6','Le sens n’a pas changé, et l’inégalité stricte est devenue large.']],ex:'On multiplie par −3 < 0 : le sens change. −3x < −3 × 2, soit −3x < −6.'},
 {q:'On sait que 2 ≤ x ≤ 3 et 1 ≤ y ≤ 4. Un encadrement de x − y est :',p:1,ok:'−2 ≤ x − y ≤ 2',no:[['3 ≤ x − y ≤ 7','C’est l’encadrement de x + y.'],['1 ≤ x − y ≤ −1','Soustraire membre à membre donne 2 − 1 = 1 et 3 − 4 = −1 : un encadrement impossible, la méthode est fausse.'],['−1 ≤ x − y ≤ 2','Le plus petit x − y vient de x le plus petit (2) et de y le plus grand (4) : 2 − 4 = −2.']],ex:'On encadre −y : −4 ≤ −y ≤ −1, car l’ordre s’inverse. Puis on additionne : 2 − 4 ≤ x − y ≤ 3 − 1.'},
 {q:'Si 0 < a < b, alors :',ok:'{{1//a}} > {{1//b}}',no:[['{{1//a}} < {{1//b}}','Passer à l’inverse renverse l’ordre des nombres positifs : 2 < 4, mais {{1//2}} > {{1//4}}.'],['a² > b²','Pour des nombres positifs, le carré garde l’ordre : a² < b².'],['−a < −b','Multiplier par −1 inverse l’ordre : −a > −b.']],ex:'Plus on partage un gâteau entre de personnes, plus les parts sont petites : l’inverse renverse l’ordre des positifs.'},
 {q:'E(−2,4), la partie entière de −2,4, vaut :',p:1,ok:'−3',no:[['−2','−2 est plus grand que −2,4 : il ne convient pas. E(x) est le plus grand entier inférieur ou égal à x.'],['2','La partie entière d’un nombre négatif est négative.'],['−2,4','E(x) est toujours un entier.']],ex:'Sur la droite, −3 est le premier entier à gauche de −2,4 : E(−2,4) = −3, car −3 ≤ −2,4 < −2.'},
 {q:'On sait que 1,41 ≤ √2 ≤ 1,42. Le nombre 1,41 est :',ok:'une valeur approchée par défaut à 10^{−2} près',no:[['une valeur approchée par excès à 10^{−2} près','Par excès, c’est la borne du dessus : 1,42.'],['la valeur exacte de √2','1,41² = 1,988 1, pas 2.'],['une valeur approchée par défaut à 10^{−3} près','L’encadrement a une amplitude de 0,01 = 10^{−2}, pas 10^{−3}.']],ex:'1,41 est en dessous de √2 (par défaut), et l’écart est au plus 0,01 = 10^{−2}.'}],
exos:[
 {t:'Équations et inéquations',e:'Résoudre en traduisant chaque écriture en distance.',q:['1. |x − 2| = 3','2. |x + 1| < 4','3. |2x − 6| ≥ 2'],ind:'|x + 1| = |x − (−1)| : c’est la distance à −1. Pour |2x − 6|, mets 2 en facteur.',cor:[['|x − 2| = 3 ⇔ x = −1 ou x = 5','Les points à 3 unités de 2 : 2 − 3 et 2 + 3.'],['|x + 1| < 4 ⇔ −5 < x < 3, soit S = ]−5 ; 3[','Distance à −1 strictement inférieure à 4 : les bornes −1 − 4 et −1 + 4 sont exclues.'],['|2x − 6| = |2(x − 3)| = 2|x − 3|','|ab| = |a| × |b|, et |2| = 2.'],['2|x − 3| ≥ 2 ⇔ |x − 3| ≥ 1','On divise par 2, qui est positif : le sens ne change pas.'],['S = ]−∞ ; 2] ∪ [4 ; +∞[','Les points à au moins 1 de 3 : à gauche de 2 ou à droite de 4.']],pi:'|x + 1| n’est pas la distance à 1 : c’est la distance à −1.'},
 {t:'Intervalles',e:'On donne I = [−2 ; 5[ et J = ]1 ; 7].',q:['1. Déterminer I ∩ J et I ∪ J.','2. Donner le centre et le rayon de I ∩ J.','3. Écrire la condition x ∈ I ∩ J avec une valeur absolue.'],ind:'Dessine I et J sur une même droite, l’un au-dessus de l’autre.',cor:[['I ∩ J = ]1 ; 5[','Partie commune : de 1, exclu car exclu de J, à 5, exclu car exclu de I.'],['I ∪ J = [−2 ; 7]','Tout ce qui est dans l’un ou l’autre : −2 est dans I, 7 est dans J, et 5 est dans J.'],['Centre {{1 + 5//2}} = 3, rayon {{5 − 1//2}} = 2','Le centre est le milieu, le rayon la demi-longueur.'],['x ∈ ]1 ; 5[ ⇔ |x − 3| < 2','Bornes exclues : l’inégalité est stricte.']],pi:'Une borne exclue d’un seul intervalle est exclue de l’intersection, mais elle est dans la réunion si l’autre intervalle la contient.'},
 {t:'Encadrements',e:'On sait que 1 ≤ x ≤ 2 et 3 ≤ y ≤ 5.',q:['Encadrer x + y, x − y, xy et {{x//y}}.'],ind:'Pour une différence ou un quotient, encadre d’abord −y ou {{1//y}}.',cor:[['4 ≤ x + y ≤ 7','On additionne membre à membre.'],['−5 ≤ −y ≤ −3','Multiplier par −1 inverse l’ordre.'],['−4 ≤ x − y ≤ −1','x − y = x + (−y) : on additionne 1 + (−5) et 2 + (−3).'],['3 ≤ xy ≤ 10','Tous les nombres sont positifs : on peut multiplier membre à membre.'],['{{1//5}} ≤ {{1//y}} ≤ {{1//3}}','Pour des positifs, passer à l’inverse renverse l’ordre.'],['{{1//5}} ≤ {{x//y}} ≤ {{2//3}}','{{x//y}} = x × {{1//y}} : produit d’encadrements de nombres positifs.']],pi:'Diviser membre à membre donnerait {{1//3}} ≤ {{x//y}} ≤ {{2//5}} : faux, car pour x = 1 et y = 5, {{x//y}} = {{1//5}}.'}]
},

eq2:{
idee:'Résoudre ax² + bx + c = 0, c’est chercher **où la parabole coupe l’axe des abscisses**. Le discriminant Δ dit d’avance combien de fois elle le coupe.',
blocs:[
{t:'Une équation, c’est une question posée à une courbe',w:'parab',p:[
 'La courbe de f(x) = ax² + bx + c est une parabole. Les solutions de f(x) = 0 sont les abscisses des points où elle coupe l’axe horizontal. Il peut y en avoir deux, une seule si elle touche l’axe, ou aucune si elle passe entièrement au-dessus ou en dessous.',
 'Joue avec a, b et c. Observe le signe de Δ au moment où la parabole décolle de l’axe : c’est exactement quand Δ devient négatif.']},
{t:'D’où vient Δ ? On complète le carré',p:[
 'L’idée est de faire apparaître une identité remarquable pour se ramener à « un carré égal à un nombre ». Voici la méthode sur l’exemple x² + 6x + 5 = 0.'],ol:[
 'x² + 6x est le début de (x + 3)² = x² + 6x + 9.',
 'Donc x² + 6x + 5 = (x + 3)² − 9 + 5 = (x + 3)² − 4.',
 '(x + 3)² = 4 donne x + 3 = 2 ou x + 3 = −2, soit x = −1 ou x = −5.',
 'En général, ax² + bx + c = a[(x + {{b//2a}})² − {{Δ//4a²}}], avec Δ = b² − 4ac. Un carré n’est jamais négatif : si Δ < 0, il n’y a pas de solution.']},
{t:'La méthode complète, sur un exemple',ol:[
 'Résoudre 2x² − 3x − 2 = 0. On identifie a = 2, b = −3, c = −2.',
 'Δ = (−3)² − 4 × 2 × (−2) = 9 + 16 = 25 > 0 : deux racines.',
 'x_{1} = {{3 − 5//4}} = −{{1//2}} et x_{2} = {{3 + 5//4}} = 2.',
 'Factorisation : 2(x + {{1//2}})(x − 2) = (2x + 1)(x − 2).',
 'Δ = 0 : x² − 6x + 9 = 0 a la racine double 3, car x² − 6x + 9 = (x − 3)². Δ < 0 : x² + x + 1 = 0, avec Δ = −3, n’a pas de solution réelle.']},
{t:'Sans Δ, c’est souvent plus rapide',p:[
 'Si b = 0 : 2x² − 8 = 0 donne x² = 4, soit x = 2 ou x = −2. Si c = 0 : 3x² − 5x = 0 se factorise en x(3x − 5) = 0, soit x = 0 ou x = {{5//3}}. Si l’on reconnaît une identité remarquable, comme 4x² − 12x + 9 = (2x − 3)², on conclut directement.',
 'Le discriminant marche toujours, mais il n’est pas toujours le plus court. Repère d’abord la forme de l’équation.']},
{t:'Le signe se lit sur la courbe',p:[
 'Si a > 0, la parabole est tournée vers le haut, comme un sourire : elle est positive loin des racines, et négative seulement entre elles. Si a < 0, c’est l’inverse.',
 'D’où la règle : le trinôme a le signe de a, sauf entre les racines. Pour résoudre une inéquation, on calcule les racines, puis on lit le signe.']},
{t:'Résoudre une inéquation pas à pas',ol:[
 'Résoudre −x² + x + 6 ≥ 0.',
 'Δ = 1 + 24 = 25 : racines {{−1 − 5//−2}} = 3 et {{−1 + 5//−2}} = −2.',
 'a = −1 < 0 : le trinôme est négatif à l’extérieur des racines, positif entre elles.',
 'Tableau de signes : − sur ]−∞ ; −2[, 0 en −2, + sur ]−2 ; 3[, 0 en 3, − sur ]3 ; +∞[.',
 'L’inégalité est large : on inclut les racines. S = [−2 ; 3]. Avec > 0, on aurait S = ]−2 ; 3[.']},
{t:'La forme canonique et le sommet',p:[
 'Tout trinôme s’écrit a(x − α)² + β, avec α = −{{b//2a}} et β = f(α). C’est la **forme canonique**. La parabole a pour sommet S(α ; β) et pour axe de symétrie la droite x = α.',
 'Si a > 0, β est le minimum de f ; si a < 0, c’est son maximum. Exemple : f(x) = x² − 4x + 1. α = 2, β = f(2) = −3, donc f(x) = (x − 2)² − 3 : le minimum vaut −3, atteint en x = 2.']},
{t:'Somme et produit : le contrôle express',p:[
 'Si x_{1} et x_{2} sont les racines, alors ax² + bx + c = a(x − x_{1})(x − x_{2}). En développant, on trouve x_{1} + x_{2} = −{{b//a}} et x_{1} × x_{2} = {{c//a}}.',
 'C’est un outil de vérification très rapide. Pour x² − 5x + 6 = 0, on cherche deux nombres de somme 5 et de produit 6 : ce sont 2 et 3.']},
{t:'Équations qui se ramènent au second degré',ol:[
 'Équation bicarrée : x⁴ − 5x² + 4 = 0. On pose X = x², d’où X² − 5X + 4 = 0, soit X = 1 ou X = 4.',
 'On revient à x : x² = 1 ou x² = 4, soit x ∈ {−2 ; −1 ; 1 ; 2}. Une valeur de X négative ne donnerait aucune solution.',
 'Deux nombres de somme S et de produit P sont les solutions de X² − SX + P = 0. Somme 10, produit 21 : X² − 10X + 21 = 0 donne 3 et 7.',
 'Problème : un rectangle a un périmètre de 20 m et une aire de 21 m². Ses côtés ont pour somme 10 et pour produit 21 : ils mesurent 3 m et 7 m.']}],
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
 {q:'Le discriminant de 2x² − 3x − 2 vaut :',ok:'25',no:[['−7','−4ac = −4 × 2 × (−2) = +16, pas −16 : Δ = 9 + 16.'],['7','(−3)² = 9, pas −9 : un carré est positif.'],['17','−4ac = 16, pas 8 : on multiplie par 4.']],ex:'a = 2, b = −3, c = −2 : Δ = (−3)² − 4 × 2 × (−2) = 9 + 16 = 25.'},
 {q:'Les solutions de x² − 5x + 6 = 0 sont :',ok:'2 et 3',no:[['−2 et −3','La somme des racines vaut −{{b//a}} = 5 : elles sont positives.'],['1 et 6','Leur produit vaut bien 6, mais leur somme vaut 7, pas 5.'],['−1 et 6','Leur produit vaut −6, pas 6.']],ex:'On cherche deux nombres de somme 5 et de produit 6 : 2 et 3. Contrôle : Δ = 25 − 24 = 1, x = {{5 ± 1//2}}.'},
 {q:'Les solutions de x² = 3x sont :',p:1,ok:'0 et 3',no:[['3 seulement','Diviser par x fait perdre la solution x = 0. On factorise : x(x − 3) = 0.'],['0 seulement','Le produit x(x − 3) est nul aussi pour x = 3.'],['−√3 et √3','x² = 3x n’est pas x² = 3.']],ex:'x² − 3x = 0, soit x(x − 3) = 0 : un produit est nul si l’un des facteurs est nul.'},
 {q:'Si Δ = 0, l’équation ax² + bx + c = 0 :',ok:'a une seule solution, −{{b//2a}}',no:[['n’a pas de solution','C’est le cas Δ < 0. Pour Δ = 0, la parabole touche l’axe en un point.'],['a deux solutions opposées','Avec Δ = 0, √Δ = 0 : les deux formules donnent le même nombre.'],['a une seule solution, 0','La racine double vaut −{{b//2a}}, qui n’est pas 0 en général.']],ex:'Les deux racines {{−b ± √Δ//2a}} se confondent en −{{b//2a}} : la parabole touche l’axe en son sommet.'},
 {q:'Combien de solutions a l’équation x² + x + 1 = 0 ?',ok:'aucune',no:[['deux','Δ = 1 − 4 = −3 < 0.'],['une','Δ ne vaut pas 0 : il vaut −3.'],['une infinité','Une équation du second degré a au plus deux solutions.']],ex:'Δ = 1² − 4 × 1 × 1 = −3 < 0 : la parabole reste au-dessus de l’axe, aucune racine réelle.'},
 {q:'Les racines de −x² + 4x − 3 sont 1 et 3. Ce trinôme est positif :',p:1,ok:'entre 1 et 3',no:[['à l’extérieur de [1 ; 3]','Ce serait vrai si a > 0. Ici a = −1 : le trinôme est négatif à l’extérieur des racines.'],['pour tout réel x','Il s’annule en 1 et en 3 et change de signe.'],['jamais','Pour x = 2 : −4 + 8 − 3 = 1 > 0.']],ex:'a = −1 < 0, la parabole est tournée vers le bas. Le trinôme a le signe de a à l’extérieur des racines, le signe contraire entre elles.'},
 {q:'3x² − 6x + 2 = 0 a deux racines. Leur somme S et leur produit P valent :',ok:'S = 2 et P = {{2//3}}',no:[['S = −2 et P = {{2//3}}','S = −{{b//a}} = −{{−6//3}} = 2 : les deux signes moins se compensent.'],['S = 6 et P = 2','On divise par a = 3.'],['S = 2 et P = −{{2//3}}','P = {{c//a}}, sans signe moins.']],ex:'S = −{{b//a}} = {{6//3}} = 2 et P = {{c//a}} = {{2//3}}. Δ = 36 − 24 = 12 > 0 : les racines existent.'},
 {q:'1 est racine de 2x² + x − 3. L’autre racine est :',ok:'−{{3//2}}',no:[['3','P = {{c//a}} = −{{3//2}} : comme 1 × x_{2} = −{{3//2}}, x_{2} = −{{3//2}}.'],['−3','Il faut diviser par a = 2 : P = {{c//a}}.'],['{{3//2}}','Le produit des racines est négatif : elles sont de signes contraires.']],ex:'Le produit des racines vaut {{c//a}} = −{{3//2}}. Avec x_{1} = 1, on trouve x_{2} = −{{3//2}}.'},
 {q:'Les racines de x² − x − 6 sont 3 et −2. Sa forme factorisée est :',ok:'(x − 3)(x + 2)',no:[['(x + 3)(x − 2)','Développe : x² + x − 6. Le facteur d’une racine r est x − r.'],['(x − 3)(x − 2)','Son développement donne x² − 5x + 6.'],['x(x − 1) − 6','C’est seulement une réécriture : ce n’est pas un produit de facteurs.']],ex:'a(x − x_{1})(x − x_{2}) avec a = 1 : (x − 3)(x − (−2)) = (x − 3)(x + 2).'},
 {q:'L’ensemble des solutions de x² − 4 < 0 est :',p:1,ok:']−2 ; 2[',no:[[']−∞ ; 2[','La racine −2 est oubliée : pour x = −3, x² − 4 = 5 > 0.'],[']−∞ ; −2[ ∪ ]2 ; +∞[','C’est là que x² − 4 > 0 : le signe de a = 1 est à l’extérieur des racines.'],['[−2 ; 2]','Inégalité stricte : en −2 et en 2, le trinôme vaut 0, et 0 < 0 est faux.']],ex:'Racines −2 et 2. a = 1 > 0 : le trinôme est négatif entre les racines, bornes exclues.'},
 {q:'x² + 6x + 5 s’écrit aussi :',ok:'(x + 3)² − 4',no:[['(x + 3)² + 5','(x + 3)² = x² + 6x + 9 : il faut retirer 9, puis ajouter 5.'],['(x + 6)² − 31','On prend la moitié de 6 : (x + 3)².'],['(x − 3)² − 4','(x − 3)² donne −6x, pas +6x.']],ex:'x² + 6x est le début de (x + 3)² = x² + 6x + 9. Donc x² + 6x + 5 = (x + 3)² − 9 + 5 = (x + 3)² − 4.'},
 {q:'L’équation x² + 2x + m = 0 a deux solutions quand :',ok:'m < 1',no:[['m > 1','Δ = 4 − 4m. Pour m > 1, Δ < 0 : aucune solution.'],['m = 1','Δ = 0 : une seule solution.'],['m est quelconque','Pour m = 2, Δ = 4 − 8 < 0 : aucune solution.']],ex:'Δ = 2² − 4 × 1 × m = 4 − 4m > 0 ⇔ m < 1.'},
 {q:'Pour résoudre (x − 1)(x + 2) = 4, il faut :',p:1,ok:'se ramener à x² + x − 6 = 0',no:[['écrire x − 1 = 4 ou x + 2 = 4','La règle du produit nul ne marche que pour « = 0 ». Pour x = 5 : 4 × 7 = 28 ≠ 4.'],['écrire x − 1 = 0 ou x + 2 = 0','Ces valeurs rendent le produit nul, pas égal à 4.'],['diviser les deux membres par x − 1','On ne divise pas par une expression qui peut être nulle.']],ex:'x² + x − 2 = 4, soit x² + x − 6 = 0 : Δ = 25, x = 2 ou x = −3. Contrôle : 1 × 4 = 4.'}],
exos:[
 {t:'Équations',e:'Résoudre dans ℝ.',q:['1. 2x² − 3x − 2 = 0','2. 9x² − 6x + 1 = 0','3. x² + x + 3 = 0'],ind:'Calcule Δ d’abord. Pour la 2, reconnais une identité remarquable.',cor:[['Δ = 9 + 16 = 25 = 5²','a = 2, b = −3, c = −2 : −4ac = +16.'],['x_{1} = {{3 − 5//4}} = −{{1//2}} et x_{2} = {{3 + 5//4}} = 2','x = {{−b ± √Δ//2a}}, avec −b = 3 et 2a = 4.'],['9x² − 6x + 1 = (3x − 1)², donc x = {{1//3}}','Δ = 36 − 36 = 0 : racine double −{{b//2a}} = {{6//18}} = {{1//3}}.'],['x² + x + 3 : Δ = 1 − 12 = −11 < 0','Aucune solution réelle : S = ∅.']],pi:'−b est l’opposé de b : avec b = −3, −b = +3.'},
 {t:'Inéquation',e:'Résoudre −x² + x + 6 ≥ 0.',q:['1. Calculer les racines du trinôme.','2. Donner son signe selon x.','3. En déduire l’ensemble des solutions.'],ind:'Les racines sont des entiers. Regarde le signe de a.',cor:[['Δ = 1 + 24 = 25','a = −1, b = 1, c = 6 : −4ac = +24.'],['x_{1} = {{−1 − 5//−2}} = 3 et x_{2} = {{−1 + 5//−2}} = −2','Attention : 2a = −2, le dénominateur est négatif.'],['Négatif avant −2, positif entre −2 et 3, négatif après 3','Le trinôme a le signe de a, négatif, à l’extérieur des racines.'],['S = [−2 ; 3]','On garde la zone où il est positif ou nul, bornes comprises.']],pi:'Avec a < 0, le trinôme est positif entre les racines, pas à l’extérieur.'},
 {t:'Somme et produit',q:['1. Trouver deux nombres dont la somme vaut 7 et le produit 10.','2. Un rectangle a une aire de 12 m² et un périmètre de 14 m. Trouver ses dimensions.'],ind:'Deux nombres de somme S et de produit P sont les solutions de X² − SX + P = 0.',cor:[['Les nombres sont solutions de X² − 7X + 10 = 0','On remplace S par 7 et P par 10.'],['Δ = 49 − 40 = 9 : X = 2 ou X = 5','Contrôle : 2 + 5 = 7 et 2 × 5 = 10.'],['L + ℓ = 7 et L × ℓ = 12','Le périmètre vaut 2(L + ℓ) = 14.'],['X² − 7X + 12 = 0 : X = 3 ou X = 4','Δ = 49 − 48 = 1. Le rectangle mesure 4 m sur 3 m.']],pi:'Le périmètre n’est pas L + ℓ mais 2(L + ℓ) : ici la somme vaut 7, pas 14.'}]
},

poly:{
idee:'Un polynôme se **factorise comme un nombre se décompose** : connaître une racine a, c’est trouver un facteur (x − a).',
blocs:[
{t:'Le vocabulaire des polynômes',p:[
 'Un **polynôme** est une somme de termes de la forme a x^{n}, appelés monômes : P(x) = 3x⁴ − 2x + 1. Son **degré** est le plus grand exposant dont le coefficient n’est pas nul, ici 4. Le coefficient de ce terme, ici 3, est le **coefficient dominant**, et le nombre sans x, ici 1, est le **terme constant**.',
 'Deux polynômes sont égaux si et seulement s’ils ont les mêmes coefficients, terme à terme. C’est la base de la méthode par **identification** : pour trouver des coefficients inconnus, on développe et on égale les coefficients de x³, de x², de x et les termes constants.']},
{t:'Une racine, c’est un zéro de la courbe',w:'racine',p:[
 'a est racine de P quand P(a) = 0 : la courbe de P passe par le point (a ; 0). Pars à la chasse : déplace x et cherche les valeurs qui annulent P(x) = x³ − 2x² − 5x + 6.',
 'On commence toujours par tester les petits entiers : 0, 1, −1, 2, −2… Pour un polynôme à coefficients entiers dont le premier coefficient vaut 1, une racine entière divise forcément le terme constant, ici 6.']},
{t:'Pourquoi une racine donne un facteur',p:[
 'Pense à 12 : comme 3 divise 12, on écrit 12 = 3 × 4. Pour un polynôme, c’est pareil : si P(a) = 0, alors (x − a) divise P, et P(x) = (x − a) × Q(x).',
 'Le degré se partage comme dans un produit : 3 = 1 + 2. Q est donc de degré 2, et on sait l’étudier avec le discriminant.']},
{t:'Trouver Q par identification',ol:[
 'P(x) = x³ − 2x² − 5x + 6, et P(1) = 1 − 2 − 5 + 6 = 0 : 1 est racine.',
 'On cherche Q de degré 2 : P(x) = (x − 1)(ax² + bx + c).',
 'On développe : ax³ + (b − a)x² + (c − b)x − c.',
 'On identifie : a = 1 ; b − a = −2, donc b = −1 ; c − b = −5, donc c = −6 ; et −c = 6 le confirme.',
 'Q(x) = x² − x − 6, de discriminant 25 : racines 3 et −2. Finalement, P(x) = (x − 1)(x − 3)(x + 2).']},
{t:'La division posée',p:[
 'On peut aussi diviser P par x − 1 comme on divise des nombres. On divise le terme de plus haut degré : x³ divisé par x donne x². On multiplie x − 1 par x², soit x³ − x², et on soustrait : il reste −x² − 5x + 6.',
 'On recommence : −x² divisé par x donne −x ; on soustrait −x² + x, il reste −6x + 6. Enfin, −6x divisé par x donne −6 ; on soustrait −6x + 6, il reste 0. Le quotient est x² − x − 6 et le reste est nul, ce qui confirme que 1 est racine.']},
{t:'Trouver Q avec le tableau de Horner',fig:'horner',p:[
 'La méthode de Horner trouve Q sans poser la division. On écrit les coefficients de P sur une ligne. On descend le premier, puis on répète : multiplier par a, ajouter au coefficient suivant.',
 'Le dernier nombre est le reste, P(a). S’il vaut 0, a est bien racine, et les nombres précédents sont les coefficients de Q.'],ol:[
 'Coefficients de P : 1, −2, −5, 6. On teste a = 1.',
 'On descend 1. Puis 1 × 1 = 1, et −2 + 1 = −1.',
 '−1 × 1 = −1, et −5 + (−1) = −6. Puis −6 × 1 = −6, et 6 + (−6) = 0.',
 'Le reste est nul : Q(x) = x² − x − 6, et P(x) = (x − 1)(x − 3)(x + 2).']},
{t:'Le signe d’un polynôme factorisé',p:[
 'Une fois P factorisé, son signe se lit dans un **tableau de signes** : une ligne par facteur, et la règle des signes d’un produit.'],ol:[
 'P(x) = (x − 1)(x − 3)(x + 2). Les facteurs s’annulent en 1, 3 et −2. On range : −2 < 1 < 3.',
 'x + 2 est négatif avant −2, positif après. x − 1 change de signe en 1, x − 3 en 3.',
 'Produit : − sur ]−∞ ; −2[, + sur ]−2 ; 1[, − sur ]1 ; 3[, + sur ]3 ; +∞[.',
 'Donc P(x) > 0 sur ]−2 ; 1[ ∪ ]3 ; +∞[.']},
{t:'Les fractions rationnelles : d’abord les valeurs interdites',p:[
 'Une fraction rationnelle est un quotient de deux polynômes, comme {{x² − 9//x² − 3x}}. On ne divise jamais par 0 : on cherche d’abord les valeurs qui annulent le dénominateur. Ici, x(x − 3) = 0 donne x = 0 ou x = 3, qui sont interdites.',
 'Ensuite seulement, on simplifie en factorisant en haut et en bas : {{(x − 3)(x + 3)//x(x − 3)}} = {{x + 3//x}}, pour x ≠ 0 et x ≠ 3.']},
{t:'Calculer avec des fractions rationnelles',ol:[
 'Additionner : {{1//x − 1}} + {{2//x + 1}} = {{(x + 1) + 2(x − 1)//(x − 1)(x + 1)}} = {{3x − 1//x² − 1}}, pour x ≠ 1 et x ≠ −1.',
 'Résoudre une équation : on écrit d’abord les valeurs interdites, puis on simplifie.',
 '{{x² − 9//x² − 3x}} = 2 : valeurs interdites 0 et 3. Pour les autres x, l’équation s’écrit {{x + 3//x}} = 2, soit x + 3 = 2x et x = 3.',
 'Mais 3 est une valeur interdite : l’équation n’a aucune solution. Sans la première étape, on aurait donné une fausse réponse.',
 'Pour une inéquation, on ne multiplie pas par le dénominateur, dont le signe varie : on étudie le signe du quotient dans un tableau.']}],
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
 {q:'Le degré de P(x) = 3x⁴ − x² + 7 est :',ok:'4',no:[['3','Le degré est le plus grand exposant, pas le premier coefficient.'],['7','7 est le terme constant.'],['2','x² n’est pas le terme de plus haut degré : il y a 3x⁴.']],ex:'Le plus grand exposant dont le coefficient n’est pas nul est 4.'},
 {q:'Le degré de (x² + 1)(2x³ − x) est :',ok:'5',no:[['6','Dans un produit, les degrés s’ajoutent : 2 + 3. Ils ne se multiplient pas.'],['3','C’est le degré du second facteur seulement.'],['4','Le terme de plus haut degré est x² × 2x³ = 2x⁵.']],ex:'Le terme dominant est x² × 2x³ = 2x⁵ : deg = 2 + 3 = 5.'},
 {q:'Lequel de ces nombres est racine de P(x) = x³ − 3x² + 4 ?',ok:'−1',no:[['1','P(1) = 1 − 3 + 4 = 2 ≠ 0.'],['4','P(4) = 64 − 48 + 4 = 20 ≠ 0.'],['−4','−4 divise bien 4, mais P(−4) = −64 − 48 + 4 = −108 ≠ 0.']],ex:'P(−1) = −1 − 3 + 4 = 0 : −1 est racine. On teste toujours en remplaçant.'},
 {q:'Si P(3) = 0, alors on peut écrire :',p:1,ok:'P(x) = (x − 3)Q(x)',no:[['P(x) = (x + 3)Q(x)','La racine 3 donne le facteur x − 3, qui s’annule pour x = 3.'],['P(x) = 3Q(x)','Le facteur est un polynôme de degré 1, x − 3, pas un nombre.'],['P(x) = x(x − 3)','Rien ne dit que 0 est aussi racine, ni que le reste vaut x.']],ex:'Une racine a donne toujours le facteur x − a, qui vaut 0 en x = a.'},
 {q:'P est de degré 3 et P(x) = (x − 2)Q(x). Le degré de Q est :',ok:'2',no:[['3','Les degrés s’ajoutent : 1 + deg Q = 3.'],['1','1 + 1 = 2, pas 3.'],['4','Q a un degré plus petit que P.']],ex:'deg P = deg(x − 2) + deg Q, soit 3 = 1 + deg Q : deg Q = 2.'},
 {q:'Le tableau de Horner de P(x) = 2x³ − 3x² − x + 2 pour a = 1 donne la ligne 2 ; −1 ; −2 ; 0. On en déduit :',ok:'P(x) = (x − 1)(2x² − x − 2)',no:[['P(x) = (x + 1)(2x² − x − 2)','On a testé a = 1 : le facteur est x − 1.'],['P(x) = (x − 1)(−x² − 2x)','Le premier nombre, 2, est le coefficient de x² : Q(x) = 2x² − x − 2.'],['1 n’est pas racine de P','Le dernier nombre est le reste P(1) = 0 : 1 est racine.']],ex:'Le reste vaut 0, donc 1 est racine. Les nombres 2, −1, −2 sont les coefficients de Q.'},
 {q:'x³ − 1 = (x − 1)(x² + bx + c). Par identification :',ok:'b = 1 et c = 1',no:[['b = −1 et c = 1','En développant, le coefficient de x² vaut b − 1. Il doit être nul : b = 1.'],['b = 0 et c = 1','Il resterait −x² : or x³ − 1 n’a pas de terme en x².'],['b = 1 et c = −1','Le terme constant vaut −c. Il doit valoir −1 : c = 1.']],ex:'(x − 1)(x² + bx + c) = x³ + (b − 1)x² + (c − b)x − c. On identifie : b − 1 = 0, c − b = 0, −c = −1.'},
 {q:'La factorisation complète de x³ − x est :',ok:'x(x − 1)(x + 1)',no:[['x(x² − 1)','C’est un début : x² − 1 se factorise encore en (x − 1)(x + 1).'],['(x − 1)(x + 1)','Le facteur x est perdu : ce produit vaut x² − 1.'],['x(x − 1)²','x(x − 1)² = x³ − 2x² + x.']],ex:'x³ − x = x(x² − 1) = x(x − 1)(x + 1), avec a² − b².'},
 {q:'Les valeurs interdites de {{x + 1//x² − 4}} sont :',p:1,ok:'−2 et 2',no:[['2 seulement','x² = 4 a deux solutions : 2 et −2.'],['−1','−1 annule le numérateur : la fraction vaut 0, ce n’est pas interdit.'],['4','On résout x² − 4 = 0, pas x = 4.']],ex:'On interdit ce qui annule le dénominateur : x² − 4 = (x − 2)(x + 2) = 0.'},
 {q:'Pour x ≠ 0, {{x + 3//x}} est égal à :',p:1,ok:'1 + {{3//x}}',no:[['3','On ne barre pas les x : ce sont des termes, pas des facteurs. Pour x = 1, la fraction vaut 4.'],['x + 3','On ne peut pas faire disparaître le dénominateur.'],['{{3//x}}','Il manque {{x//x}} = 1.']],ex:'{{x + 3//x}} = {{x//x}} + {{3//x}} = 1 + {{3//x}}. On ne simplifie que des facteurs communs.'},
 {q:'Pour x ≠ 0 et x ≠ 3, {{x² − 9//x² − 3x}} est égal à :',ok:'{{x + 3//x}}',no:[['{{x − 3//x}}','x² − 9 = (x − 3)(x + 3) : c’est x − 3 qui se simplifie, il reste x + 3.'],['{{9//3x}}','On ne simplifie pas les x² terme à terme.'],['{{x + 3//x − 3}}','x² − 3x = x(x − 3) : après simplification, il reste x en bas.']],ex:'{{(x − 3)(x + 3)//x(x − 3)}} = {{x + 3//x}} : on factorise en haut et en bas, puis on simplifie le facteur commun.'},
 {q:'Pour P(x) = x³ + 2x² − x − 2, les racines entières sont à chercher parmi :',ok:'±1 et ±2',no:[['±1, ±2 et ±3','3 ne divise pas le terme constant −2.'],['0 seulement','P(0) = −2 ≠ 0.'],['les diviseurs de 2, le coefficient de x²','On regarde le terme constant, ici −2.']],ex:'Le premier coefficient vaut 1 : une racine entière divise le terme constant −2. Ici, 1, −1 et −2 sont racines.'}],
exos:[
 {t:'Factoriser un polynôme de degré 3',e:'P(x) = x³ − 4x² + x + 6.',q:['1. Vérifier que −1 est racine de P.','2. Trouver Q tel que P(x) = (x + 1)Q(x).','3. Factoriser complètement P, puis résoudre P(x) = 0.'],ind:'La racine −1 donne le facteur x + 1. Dans Horner, on multiplie par −1.',cor:[['P(−1) = −1 − 4 − 1 + 6 = 0','(−1)³ = −1 et (−1)² = 1 : attention aux signes.'],['Horner avec a = −1 : 1 ; −5 ; 6 ; 0','1 × (−1) − 4 = −5, puis −5 × (−1) + 1 = 6, puis 6 × (−1) + 6 = 0.'],['Q(x) = x² − 5x + 6','Les trois premiers nombres sont les coefficients de Q, de degré 2.'],['Q(x) = (x − 2)(x − 3)','Δ = 25 − 24 = 1 : racines 2 et 3. Contrôle : somme 5, produit 6.'],['P(x) = (x + 1)(x − 2)(x − 3) et S = {−1 ; 2 ; 3}','Un produit est nul si l’un de ses facteurs est nul.']],pi:'La racine −1 donne le facteur x − (−1) = x + 1, pas x − 1.'},
 {t:'Par identification',e:'On veut écrire x³ + 2x² − 5x − 6 = (x − 2)(ax² + bx + c).',q:['1. Vérifier que 2 est racine.','2. Développer (x − 2)(ax² + bx + c) et identifier a, b et c.','3. Factoriser complètement.'],ind:'Deux polynômes sont égaux quand leurs coefficients de même degré sont égaux.',cor:[['8 + 8 − 10 − 6 = 0','2 est racine : le facteur x − 2 existe.'],['ax³ + (b − 2a)x² + (c − 2b)x − 2c','On regroupe les termes de même degré.'],['a = 1, puis b − 2 = 2 donc b = 4','Coefficients de x³, puis de x².'],['c − 8 = −5 donc c = 3','Coefficients de x. Contrôle avec la constante : −2c = −6.'],['x³ + 2x² − 5x − 6 = (x − 2)(x + 1)(x + 3)','x² + 4x + 3 a pour racines −1 et −3 : somme −4, produit 3.']],pi:'La dernière égalité, celle des constantes, sert de contrôle : si elle ne colle pas, une erreur s’est glissée.'},
 {t:'Fraction rationnelle',e:'F(x) = {{x² − 1//x² + x}}.',q:['1. Donner les valeurs interdites.','2. Simplifier F(x).','3. Résoudre F(x) = 0.'],ind:'Factorise en haut et en bas avant de simplifier.',cor:[['x² + x = x(x + 1) : valeurs interdites 0 et −1','On cherche ce qui annule le dénominateur.'],['F(x) = {{(x − 1)(x + 1)//x(x + 1)}}','Identité a² − b² au numérateur.'],['F(x) = {{x − 1//x}}, pour x ≠ 0 et x ≠ −1','On simplifie le facteur commun x + 1. Les valeurs interdites restent interdites.'],['F(x) = 0 ⇔ x − 1 = 0 ⇔ x = 1','Une fraction est nulle quand son numérateur est nul. 1 n’est pas interdite : S = {1}.']],pi:'−1 annule le numérateur de départ, mais c’est une valeur interdite : ce n’est pas une solution.'}]
},

fonc:{
idee:'Une fonction est une **machine** : on lui donne un nombre x, elle rend un seul nombre f(x). Sa courbe est l’album photo de tous ses résultats.',
blocs:[
{t:'La machine et sa courbe',w:'machine',p:[
 'À chaque entrée x, la machine associe une seule sortie f(x), l’image de x. Le point M(x ; f(x)) se place sur la courbe. Choisis une fonction et fais varier x.',
 'Certaines machines se bloquent : {{1//x}} ne peut pas diviser par 0, et √x n’accepte pas les nombres négatifs. L’ensemble des x acceptés est l’**ensemble de définition** D_{f}.']},
{t:'Trouver un ensemble de définition',ol:[
 'f(x) = {{1//x − 2}} : il faut x − 2 ≠ 0. D_{f} = ℝ ∖ {2} = ]−∞ ; 2[ ∪ ]2 ; +∞[.',
 'g(x) = √(3 − x) : il faut 3 − x ≥ 0, soit x ≤ 3. D_{g} = ]−∞ ; 3].',
 'h(x) = {{√x//x − 1}} : il faut x ≥ 0 et x ≠ 1. D_{h} = [0 ; 1[ ∪ ]1 ; +∞[.',
 'k(x) = {{1//x² − 4}} : x² − 4 = 0 pour x = 2 ou x = −2. D_{k} = ℝ ∖ {−2 ; 2}.',
 'Un polynôme, comme 3x² − x + 5, est défini sur ℝ tout entier.']},
{t:'Paire ou impaire : la courbe a un miroir',p:[
 'Regarde le point rouge M′, d’abscisse −x. Pour x², M et M′ sont à la même hauteur : f(−x) = f(x). La courbe est symétrique par rapport à l’axe des ordonnées, et f est **paire**.',
 'Pour x³ ou {{1//x}}, M′ est à la hauteur opposée : f(−x) = −f(x). La courbe est symétrique par rapport à l’origine, et f est **impaire**. Pour 2x − 1, aucune symétrie : la fonction n’est ni paire ni impaire, et c’est le cas le plus courant.'],ol:[
 'Vérifier d’abord que D_{f} est symétrique : si x est dans D_{f}, −x aussi. √x échoue dès cette étape.',
 'Calculer f(−x) en remplaçant x par (−x), avec des parenthèses.',
 'Comparer le résultat à f(x) et à −f(x).']},
{t:'Démontrer une parité',ol:[
 'Vérifier que D_{f} est symétrique par rapport à 0 : si x est dans D_{f}, −x doit y être aussi.',
 'Calculer f(−x) et le comparer à f(x) et à −f(x).',
 'f(x) = x² − 3 : f(−x) = (−x)² − 3 = x² − 3 = f(x). f est paire.',
 'g(x) = x³ − x : g(−x) = −x³ + x = −g(x). g est impaire.',
 'h(x) = x² + x : h(1) = 2 et h(−1) = 0. Ni h(−1) = h(1), ni h(−1) = −h(1) : un seul contre-exemple suffit pour dire que h n’est ni paire ni impaire.',
 '√x n’est ni paire ni impaire : son ensemble de définition [0 ; +∞[ n’est pas symétrique.']},
{t:'Croissante, décroissante : le sens de la marche',p:[
 'Parcours la courbe de gauche à droite, comme une route. Si elle monte, la fonction est croissante : quand x augmente, f(x) augmente aussi, et l’ordre est conservé.',
 'Si elle descend, la fonction est décroissante et l’ordre est inversé. La fonction carré descend sur ]−∞ ; 0], puis monte sur [0 ; +∞[ : −3 < −1, mais 9 > 1.']},
{t:'Comparer, et trouver des extremums',p:[
 'Le sens de variation permet de comparer sans calculer. La fonction carré est croissante sur [0 ; +∞[ : 1,2 < 1,3 donne 1,2² < 1,3². La fonction inverse est décroissante sur ]0 ; +∞[ : 3 < 5 donne {{1//3}} > {{1//5}}.',
 'f admet un **maximum** M en a si f(x) ≤ f(a) = M pour tout x de D_{f}, et un **minimum** m en b si f(x) ≥ f(b) = m. La fonction carré a un minimum, 0, atteint en 0 ; elle n’a pas de maximum. Sur un tableau de variation, un extremum se lit au changement de sens d’une flèche.']},
{t:'Les fonctions de référence',w:'refs',p:[
 'Six courbes reviennent sans cesse : la droite d’une fonction affine, la parabole de x², l’hyperbole de {{1//x}}, la demi-parabole de √x, le V de |x| et la courbe de x³. Les connaître par cœur, c’est savoir lire la plupart des autres.',
 'Choisis une fonction : sa courbe se trace et son **tableau de variation** se remplit. Une flèche qui monte veut dire croissante, une flèche qui descend, décroissante. Une double barre marque une valeur interdite.']},
{t:'Des courbes déduites des courbes de référence',ol:[
 'x ↦ f(x) + b : la courbe de f est translatée de b vers le haut, ou vers le bas si b < 0. La courbe de x² + 2 est la parabole remontée de 2.',
 'x ↦ f(x − a) : translation de a vers la droite. La courbe de (x − 3)² est la parabole décalée de 3 vers la droite, de sommet (3 ; 0).',
 'x ↦ f(x − a) + b : translation de vecteur (a ; b). La courbe de (x − 1)² − 4 est la parabole de sommet (1 ; −4).',
 'x ↦ −f(x) : symétrie par rapport à l’axe des abscisses.',
 'x ↦ |f(x)| : la partie de la courbe située sous l’axe des abscisses est remontée par symétrie, le reste ne bouge pas.']}],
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
 {q:'L’ensemble de définition de f(x) = {{1//x − 2}} est :',ok:']−∞ ; 2[ ∪ ]2 ; +∞[',no:[['ℝ','Pour x = 2, on diviserait par 0.'],[']2 ; +∞[','x = 0 ou x = −5 conviennent aussi : seul 2 est interdit.'],[']−∞ ; −2[ ∪ ]−2 ; +∞[','C’est x − 2 qui ne doit pas s’annuler : x ≠ 2.']],ex:'Seul x = 2 annule le dénominateur : on retire 2 de ℝ.'},
 {q:'L’ensemble de définition de g(x) = √(x + 3) est :',ok:'[−3 ; +∞[',no:[[']−3 ; +∞[','√0 = 0 existe : −3 est inclus.'],[']−∞ ; −3]','Il faut x + 3 ≥ 0, donc x ≥ −3.'],['[3 ; +∞[','x + 3 ≥ 0 donne x ≥ −3, pas x ≥ 3.']],ex:'Sous la racine, il faut un nombre positif ou nul : x + 3 ≥ 0 ⇔ x ≥ −3.'},
 {q:'Pour f(x) = x² − 3x, l’image de −2 est :',ok:'10',no:[['−2','−3 × (−2) = +6 : on obtient 4 + 6.'],['2','(−2)² = 4, pas −4 : un carré est positif.'],['−10','Deux erreurs de signe : (−2)² = 4 et −3 × (−2) = 6.']],ex:'f(−2) = (−2)² − 3 × (−2) = 4 + 6 = 10. Mets toujours des parenthèses autour d’un nombre négatif.'},
 {q:'Les antécédents de 9 par la fonction carré sont :',p:1,ok:'−3 et 3',no:[['81','81 est l’image de 9. On cherche les x tels que x² = 9.'],['3 seulement','(−3)² = 9 aussi.'],['4,5','x² n’est pas 2x.']],ex:'x² = 9 ⇔ x = 3 ou x = −3 : la parabole coupe la droite y = 9 en deux points.'},
 {q:'Sur un ensemble D_{f} symétrique, f est paire quand, pour tout x de D_{f} :',ok:'f(−x) = f(x)',no:[['f(−x) = −f(x)','C’est la définition d’une fonction impaire.'],['f(x) ≥ 0','Paire ne veut pas dire positive : x² − 5 est paire et prend des valeurs négatives.'],['f(0) = 0','x² + 1 est paire et f(0) = 1.']],ex:'Paire : la courbe est symétrique par rapport à l’axe des ordonnées, M(x ; f(x)) et M′(−x ; f(x)) sont à la même hauteur.'},
 {q:'La fonction f(x) = x² définie sur [−1 ; 2] est :',p:1,ok:'ni paire ni impaire',no:[['paire','D_{f} n’est pas symétrique : 2 est dedans, −2 non.'],['impaire','D_{f} n’est pas symétrique, et de toute façon (−x)² = x², pas −x².'],['paire et impaire','Seule la fonction nulle est à la fois paire et impaire.']],ex:'On vérifie d’abord que D_{f} est symétrique. Ici, f(−2) n’existe pas : on s’arrête.'},
 {q:'La fonction f(x) = x³ + x, définie sur ℝ, est :',ok:'impaire',no:[['paire','f(−x) = −x³ − x = −f(x), pas f(x).'],['ni paire ni impaire','Calcule f(−x) : (−x)³ + (−x) = −(x³ + x).'],['on ne peut pas savoir','Il suffit de calculer f(−x) et de comparer.']],ex:'f(−x) = (−x)³ + (−x) = −x³ − x = −f(x) : la courbe est symétrique par rapport à l’origine.'},
 {q:'La fonction f(x) = x² + x, définie sur ℝ, est :',p:1,ok:'ni paire ni impaire',no:[['paire, car x² est paire','f(−1) = 0 et f(1) = 2 : f(−1) ≠ f(1).'],['impaire','f(−1) = 0, alors que −f(1) = −2.'],['paire et impaire','f n’est pas la fonction nulle.']],ex:'Un seul contre-exemple suffit : f(−1) = 0 n’est égal ni à f(1) = 2, ni à −f(1) = −2.'},
 {q:'f est croissante sur I. Pour a < b dans I :',ok:'f(a) ≤ f(b)',no:[['f(a) ≥ f(b)','C’est la définition de décroissante.'],['f(a) = f(b)','Ce serait une fonction constante.'],['a ≤ f(a)','On compare les images entre elles, pas un nombre et son image.']],ex:'Croissante : quand x augmente, f(x) augmente aussi. L’ordre est conservé.'},
 {q:'On sait que −3 < −1. Laquelle de ces inégalités est vraie ?',p:1,ok:'(−3)² > (−1)²',no:[['(−3)² < (−1)²','La fonction carré est décroissante sur ]−∞ ; 0] : elle renverse l’ordre. 9 > 1.'],['{{1//−3}} < {{1//−1}}','{{1//−3}} ≈ −0,33 et {{1//−1}} = −1 : −0,33 > −1.'],['|−3| < |−1|','|−3| = 3 et |−1| = 1 : 3 > 1.']],ex:'Sur ]−∞ ; 0], la fonction carré descend : le plus petit nombre a le plus grand carré.'},
 {q:'Sur ]0 ; +∞[, la fonction x ↦ {{1//x}} est :',ok:'décroissante',no:[['croissante','{{1//2}} > {{1//4}} alors que 2 < 4 : l’ordre est renversé.'],['croissante puis décroissante','Sa courbe descend sans arrêt sur ]0 ; +∞['],['paire','La fonction inverse est impaire : {{1//−x}} = −{{1//x}}.']],ex:'Plus x est grand, plus {{1//x}} est petit : l’hyperbole descend.'},
 {q:'La courbe de x ↦ |x| est :',ok:'un V',no:[['une parabole','C’est la courbe de x². Celle de |x| est formée de deux demi-droites.'],['une hyperbole','C’est la courbe de {{1//x}}.'],['une droite','Pour x < 0, |x| = −x : la courbe repart vers le haut.']],ex:'|x| = x pour x ≥ 0 et −x pour x < 0 : deux demi-droites qui se rejoignent en O, symétriques par rapport à l’axe des ordonnées.'},
 {q:'La fonction x ↦ √x est :',ok:'croissante sur [0 ; +∞[',no:[['décroissante sur [0 ; +∞[','√1 = 1 < √4 = 2 : elle monte.'],['croissante sur ℝ','Elle n’est pas définie pour x < 0.'],['paire','Son ensemble de définition [0 ; +∞[ n’est pas symétrique.']],ex:'Plus x est grand, plus √x est grand, mais de plus en plus lentement : c’est une demi-parabole couchée.'}],
exos:[
 {t:'Ensembles de définition',e:'Déterminer l’ensemble de définition de chaque fonction.',q:['f(x) = {{3//x + 4}}','g(x) = √(6 − 2x)','h(x) = {{√x//x − 1}}'],ind:'Deux blocages possibles : un dénominateur nul, un nombre négatif sous une racine.',cor:[['f : x + 4 ≠ 0, donc D_{f} = ]−∞ ; −4[ ∪ ]−4 ; +∞[','Seul −4 annule le dénominateur.'],['g : 6 − 2x ≥ 0 ⇔ x ≤ 3, donc D_{g} = ]−∞ ; 3]','On divise par −2 : le sens change. 3 est inclus car √0 existe.'],['h : x ≥ 0 et x ≠ 1','Deux conditions à la fois : la racine et le dénominateur.'],['D_{h} = [0 ; 1[ ∪ ]1 ; +∞[','On retire 1 de [0 ; +∞[.']],pi:'Pour 6 − 2x ≥ 0, diviser par −2 change le sens : x ≤ 3, pas x ≥ 3.'},
 {t:'Parité',e:'Étudier la parité de chaque fonction, définie sur ℝ.',q:['f(x) = 3x⁴ − x²','g(x) = x³ − 2x','h(x) = x² + 2x'],ind:'Remplace x par (−x), avec des parenthèses, puis compare à f(x) et à −f(x).',cor:[['ℝ est symétrique','Si x est réel, −x aussi : on peut calculer f(−x).'],['f(−x) = 3(−x)⁴ − (−x)² = 3x⁴ − x² = f(x) : f est paire','Une puissance paire efface le signe moins.'],['g(−x) = −x³ + 2x = −g(x) : g est impaire','Une puissance impaire garde le signe moins.'],['h(−1) = −1 et h(1) = 3','h(−1) n’est égal ni à h(1), ni à −h(1) : h n’est ni paire ni impaire.']],pi:'Pour montrer qu’une fonction n’est ni paire ni impaire, un seul contre-exemple chiffré suffit.'},
 {t:'Comparer avec le sens de variation',e:'Comparer sans calculatrice, en justifiant.',q:['1. (2,7)² et (3,1)²','2. {{1//−0,5}} et {{1//−0,2}}','3. √17 et 4'],ind:'Repère la fonction de référence et l’intervalle où se trouvent les deux nombres.',cor:[['0 < 2,7 < 3,1, donc (2,7)² < (3,1)²','La fonction carré est croissante sur [0 ; +∞[ : elle garde l’ordre.'],['−0,5 < −0,2 < 0, donc {{1//−0,5}} > {{1//−0,2}}','La fonction inverse est décroissante sur ]−∞ ; 0[ : elle renverse l’ordre. Contrôle : −2 > −5.'],['17 > 16, donc √17 > √16 = 4','La fonction racine est croissante sur [0 ; +∞[.']],pi:'Avant d’appliquer une règle, regarde le signe des nombres : sur ]−∞ ; 0], la fonction carré renverse l’ordre.'}]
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
{t:'Milieu, alignement et parallélogramme',ol:[
 'Milieu I de [AB] : x_{I} = {{x_{A} + x_{B}//2}} et y_{I} = {{y_{A} + y_{B}//2}}.',
 'Trois points alignés : A(1 ; 2), B(3 ; 5) et C(7 ; 11). [[AB]](2 ; 3) et [[AC]](6 ; 9) : 2 × 9 − 6 × 3 = 0. Les vecteurs sont colinéaires, donc A, B et C sont alignés.',
 'Parallélogramme : ABCD est un parallélogramme si [[AB]] = [[DC]]. Avec A(0 ; 0), B(4 ; 1) et C(5 ; 3), on cherche D : [[DC]] = [[AB]] donne D(1 ; 2).',
 'Contrôle : les diagonales [AC] et [BD] ont le même milieu, (2,5 ; 1,5).']},
{t:'Le barycentre, c’est une balançoire',w:'bary',p:[
 'Pose un poids a en A et un poids b en B, sur une barre. Le point d’appui qui équilibre la barre est le barycentre G : a[[GA]] + b[[GB]] = [[0]]. Plus un poids est lourd, plus G s’en rapproche.',
 'Change les coefficients. Avec un coefficient négatif, G sort du segment. Et si a + b = 0, aucun point ne convient : le barycentre n’existe pas.']},
{t:'Une droite, c’est une équation',w:'eqdroite',p:[
 'Tous les points M(x ; y) d’une droite vérifient une même relation ax + by + c = 0 : c’est une **équation cartésienne** de la droite. Inversement, si a et b ne sont pas nuls tous les deux, les points qui vérifient cette relation forment une droite.',
 'Le vecteur [[u]](−b ; a) est un **vecteur directeur** : il donne la direction de la droite. Si b ≠ 0, on peut isoler y et obtenir la **forme réduite** y = mx + p, où m est la pente et p l’ordonnée à l’origine.'],ol:[
 'Pour la droite qui passe par A et qui est dirigée par [[u]] : M(x ; y) est sur la droite si et seulement si [[AM]] et [[u]] sont colinéaires.',
 'On écrit det([[AM]] ; [[u]]) = 0 avec les coordonnées : on obtient directement une équation ax + by + c = 0.',
 'Deux droites sont parallèles si et seulement si leurs vecteurs directeurs sont colinéaires.']},
{t:'Le déterminant mesure une aire',w:'det',p:[
 'det([[u]] ; [[v]]) = xy′ − x′y n’est pas une formule tombée du ciel : sa valeur absolue est l’aire du parallélogramme construit sur [[u]] et [[v]].',
 'Quand les deux vecteurs ont la même direction, le parallélogramme s’aplatit et son aire devient nulle. Voilà pourquoi « det = 0 » veut dire « colinéaires ». Règle [[v]] jusqu’à aplatir la figure.']},
{t:'Une droite coupe le plan en deux',w:'region',p:[
 'La droite x + y = 4 sépare le plan en deux **demi-plans** : d’un côté x + y < 4, de l’autre x + y > 4. Résoudre l’inéquation x + y ≤ 4, c’est trouver le bon côté.',
 'Pour un **système** d’inéquations, on fait de même pour chacune et on garde la zone commune : c’est le **régionnement du plan**. Active les contraintes une à une et déplace le point P.'],ol:[
 'Tracer la droite associée à chaque inéquation, en remplaçant ≤ ou ≥ par =.',
 'Choisir un point test qui n’est pas sur la droite, souvent O(0 ; 0), et remplacer x et y par ses coordonnées.',
 'Si l’inéquation est vraie, le point test est du bon côté. Sinon, c’est l’autre côté.',
 'Hachurer le côté qui ne convient pas. La zone restée blanche est l’ensemble des solutions.']}],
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
 {q:'[[AB]] + [[BC]] est égal à :',ok:'[[AC]]',no:[['[[CA]]','Le trajet va de A vers C, pas de C vers A.'],['[[BB]]','Le point du milieu disparaît, on garde le départ et l’arrivée.'],['[[0]]','Le trajet A → B → C n’est pas un aller-retour.']],ex:'Relation de Chasles : aller de A à B, puis de B à C, revient à aller de A à C.'},
 {q:'[[AB]] − [[AC]] est égal à :',p:1,ok:'[[CB]]',no:[['[[BC]]','Ordre inversé. −[[AC]] = [[CA]], puis Chasles : [[CA]] + [[AB]] = [[CB]].'],['[[0]]','Ce n’est nul que si B et C sont confondus.'],['[[BA]] + [[CA]]','Cette somme vaut −[[AB]] − [[AC]].']],ex:'Soustraire un vecteur, c’est ajouter son opposé : [[AB]] − [[AC]] = [[CA]] + [[AB]] = [[CB]].'},
 {q:'A(2 ; −1) et B(5 ; 3). Les coordonnées de [[AB]] sont :',ok:'(3 ; 4)',no:[['(−3 ; −4)','C’est [[BA]]. Pour [[AB]], on fait arrivée moins départ : B − A.'],['(7 ; 2)','On soustrait les coordonnées, on ne les ajoute pas.'],['(3 ; 2)','3 − (−1) = 4 : attention au signe moins.']],ex:'[[AB]](x_{B} − x_{A} ; y_{B} − y_{A}) = (5 − 2 ; 3 − (−1)) = (3 ; 4).'},
 {q:'Dans un repère orthonormé, [[AB]](3 ; 4). La longueur AB vaut :',ok:'5',no:[['7','On n’ajoute pas les coordonnées : AB = √(3² + 4²).'],['25','25 = AB² : il faut encore prendre la racine.'],['√7','√(3 + 4) n’est pas la formule : on additionne les carrés.']],ex:'Pythagore : AB = √(3² + 4²) = √25 = 5.'},
 {q:'A(2 ; −1) et B(4 ; 5). Le milieu I de [AB] a pour coordonnées :',ok:'(3 ; 2)',no:[['(1 ; 3)','C’est la moitié de [[AB]], pas le milieu : il faut ajouter les coordonnées de A.'],['(6 ; 4)','Il faut diviser la somme par 2.'],['(3 ; 3)','{{−1 + 5//2}} = 2, pas 3.']],ex:'x_{I} = {{2 + 4//2}} = 3 et y_{I} = {{−1 + 5//2}} = 2.'},
 {q:'[[u]](2 ; −3) et [[v]](−4 ; k) sont colinéaires pour :',ok:'k = 6',no:[['k = −6','xy′ − x′y = 2k − (−4)(−3) = 2k − 12. Pour k = −6, on trouve −24 ≠ 0.'],['k = 3','[[v]] = −2[[u]] : k = −2 × (−3) = 6.'],['aucune valeur de k','Il suffit que 2k − 12 = 0.']],ex:'2k − (−4) × (−3) = 0 ⇔ 2k − 12 = 0 ⇔ k = 6. Contrôle : [[v]] = −2[[u]].'},
 {q:'det([[u]] ; [[v]]) = 0 signifie que [[u]] et [[v]] sont :',p:1,ok:'colinéaires',no:[['orthogonaux','Un déterminant nul aplatit le parallélogramme : même direction, pas angle droit.'],['égaux','[[u]] et 2[[u]] ont un déterminant nul sans être égaux.'],['tous les deux nuls','(1 ; 2) et (2 ; 4) donnent 1 × 4 − 2 × 2 = 0.']],ex:'|det| est l’aire du parallélogramme construit sur [[u]] et [[v]]. Elle est nulle quand les vecteurs ont la même direction.'},
 {q:'G est le barycentre de (A, 3) et (B, 1). Alors :',ok:'[[AG]] = {{1//4}} [[AB]]',no:[['[[AG]] = {{3//4}} [[AB]]','Le plus gros poids est en A : G est plus près de A. C’est {{b//a + b}} qui intervient.'],['[[AG]] = {{1//3}} [[AB]]','On divise par la somme des coefficients, 3 + 1 = 4.'],['G est le milieu de [AB]','Il faudrait deux coefficients égaux.']],ex:'[[AG]] = {{b//a + b}} [[AB]] = {{1//4}} [[AB]] : G est au quart du segment, du côté de A.'},
 {q:'Le barycentre de (A, 2) et (B, −2) :',p:1,ok:'n’existe pas',no:[['est le milieu de [AB]','Le milieu correspond à deux coefficients égaux, comme (A, 2) et (B, 2).'],['est le point A','2[[GA]] − 2[[GB]] = 2[[BA]] : ce vecteur ne dépend pas de G et n’est jamais nul.'],['est sur (AB), hors du segment','Un coefficient négatif envoie G hors du segment, mais ici la somme est nulle : aucun point ne convient.']],ex:'La somme des coefficients vaut 2 + (−2) = 0 : le barycentre n’existe pas.'},
 {q:'Un vecteur directeur de la droite 2x − 3y + 1 = 0 est :',ok:'(3 ; 2)',no:[['(2 ; −3)','Ce sont a et b. Le vecteur directeur est (−b ; a).'],['(−3 ; 2)','Avec b = −3, −b = 3 : on obtient (3 ; 2).'],['(1 ; 3)','Un vecteur directeur (x ; y) vérifie 2x − 3y = 0. Ici, 2 − 9 ≠ 0.']],ex:'Pour ax + by + c = 0, [[u]](−b ; a) est directeur : (−(−3) ; 2) = (3 ; 2).'},
 {q:'La droite d’équation y = −2x + 5 passe par le point :',ok:'(1 ; 3)',no:[['(3 ; 1)','Pour x = 3, y = −1. Ne confonds pas abscisse et ordonnée.'],['(0 ; −2)','Pour x = 0, y = 5 : c’est l’ordonnée à l’origine.'],['(2 ; 9)','−2 × 2 + 5 = 1, pas 9.']],ex:'On remplace x par 1 : y = −2 + 5 = 3. Le point (1 ; 3) est bien sur la droite.'},
 {q:'Le demi-plan des solutions de x + 2y ≤ 4 :',ok:'contient O(0 ; 0)',no:[['ne contient pas O','Avec O : 0 + 2 × 0 = 0 ≤ 4, l’inégalité est vraie.'],['est la droite x + 2y = 4','La droite n’est que la frontière : les solutions forment tout un demi-plan.'],['est au-dessus de la droite','O est sous la droite x + 2y = 4, qui passe par (0 ; 2), et O convient.']],ex:'Point test O : 0 ≤ 4 est vrai, donc O est du bon côté. On hachure l’autre côté.'},
 {q:'Les droites 2x − y + 3 = 0 et −4x + 2y + 1 = 0 sont :',ok:'parallèles',no:[['sécantes','Leurs vecteurs directeurs (1 ; 2) et (−2 ; −4) sont colinéaires.'],['confondues','En multipliant la première par −2, on obtient −4x + 2y − 6 = 0, pas −4x + 2y + 1 = 0.'],['perpendiculaires','Des vecteurs directeurs colinéaires donnent des droites parallèles.']],ex:'Vecteurs directeurs (−b ; a) : (1 ; 2) et (−2 ; −4) = −2(1 ; 2). Colinéaires, mais les droites sont distinctes.'}],
exos:[
 {t:'Coordonnées et longueurs',e:'Repère orthonormé : A(−1 ; 2), B(3 ; 4), C(5 ; 0).',q:['1. Calculer les coordonnées de [[AB]], [[BC]] et [[AC]].','2. Calculer AB, BC et AC.','3. Quelle est la nature du triangle ABC ?'],ind:'Compare AB² + BC² et AC².',cor:[['[[AB]](4 ; 2), [[BC]](2 ; −4), [[AC]](6 ; −2)','Arrivée moins départ : 3 − (−1) = 4, 4 − 2 = 2, etc.'],['AB = √(16 + 4) = √20 et BC = √(4 + 16) = √20','Pythagore sur les coordonnées.'],['AC = √(36 + 4) = √40','AC² = 40.'],['AB = BC et AB² + BC² = 20 + 20 = 40 = AC²','Réciproque du théorème de Pythagore.'],['ABC est rectangle isocèle en B','Les deux côtés égaux encadrent l’angle droit.']],pi:'L’angle droit est opposé au plus grand côté : [AC] est l’hypoténuse, donc l’angle droit est en B.'},
 {t:'Barycentre',e:'A(1 ; 2) et B(7 ; −1). G est le barycentre de (A, 2) et (B, 1).',q:['1. Exprimer [[AG]] en fonction de [[AB]].','2. Calculer les coordonnées de G.','3. Vérifier avec x_{G} = {{a x_{A} + b x_{B}//a + b}}.'],ind:'C’est le coefficient de B qui se met au numérateur : [[AG]] = {{b//a + b}} [[AB]].',cor:[['a + b = 3 ≠ 0 : G existe','On vérifie toujours la somme des coefficients.'],['[[AG]] = {{1//3}} [[AB]]','{{b//a + b}} = {{1//3}} : G est plus près de A, qui a le plus gros poids.'],['[[AB]](6 ; −3), donc [[AG]](2 ; −1)','On prend le tiers de chaque coordonnée.'],['G(1 + 2 ; 2 − 1) = G(3 ; 1)','On part de A et on applique [[AG]].'],['x_{G} = {{2 × 1 + 1 × 7//3}} = 3 et y_{G} = {{2 × 2 + 1 × (−1)//3}} = 1','Même résultat : le calcul est confirmé.']],pi:'Avec {{2//3}} [[AB]], tu placerais G près de B : c’est l’erreur classique.'},
 {t:'Équation de droite et régionnement',e:'A(1 ; 1) et B(3 ; 5).',q:['1. Donner une équation cartésienne de la droite (AB).','2. Donner sa forme réduite.','3. Le point O est-il dans le demi-plan 2x − y − 1 ≤ 0 ?'],ind:'M(x ; y) est sur (AB) quand det([[AM]] ; [[AB]]) = 0.',cor:[['[[AB]](2 ; 4) et [[AM]](x − 1 ; y − 1)','Deux vecteurs qui doivent être colinéaires.'],['(x − 1) × 4 − 2 × (y − 1) = 0','det = xy′ − x′y.'],['4x − 2y − 2 = 0, soit 2x − y − 1 = 0','On simplifie par 2. Contrôle : A donne 2 − 1 − 1 = 0, B donne 6 − 5 − 1 = 0.'],['y = 2x − 1','On isole y : pente 2, ordonnée à l’origine −1.'],['Pour O : 2 × 0 − 0 − 1 = −1 ≤ 0','O est dans le demi-plan.']],pi:'Vérifie toujours ton équation avec les deux points : une erreur de signe se voit tout de suite.'}]
},

trig2:{
idee:'Le cosinus et le sinus d’un angle sont les **coordonnées d’un point qui tourne** sur un cercle de rayon 1.',
blocs:[
{t:'Du triangle rectangle au cercle',w:'cercle',p:[
 'Dans un triangle rectangle, cos x = adjacent / hypoténuse et sin x = opposé / hypoténuse. Prends une hypoténuse de longueur 1 : le cosinus devient la longueur du côté adjacent, et le sinus celle du côté opposé.',
 'Place ce triangle dans un cercle de rayon 1 : le point M a pour coordonnées (cos x ; sin x). Fais tourner M pour voir le cosinus et le sinus changer, et même devenir négatifs.']},
{t:'Calculer dans un triangle rectangle',ol:[
 'Une échelle de 5 m s’appuie contre un mur et fait 60° avec le sol.',
 'La hauteur atteinte est le côté opposé à l’angle : h = 5 × sin 60° ≈ 4,33 m.',
 'La distance du pied au mur est le côté adjacent : d = 5 × cos 60° = 2,5 m.',
 'Pour trouver un angle, on utilise la touche inverse : si tan x = {{3//4}}, alors x ≈ 36,9°.',
 'Vérifie toujours le mode de la calculatrice : degrés ou radians.']},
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
 'Des triangles semblables ont des côtés proportionnels. Dans HBA et ABC, {{BH//BA}} = {{BA//BC}}, d’où AB² = BH × BC. De même, AC² = CH × BC et AH² = HB × HC. Enfin, l’aire du triangle calculée de deux façons donne AB × AC = BC × AH.']},
{t:'Les relations métriques sur un exemple',ol:[
 'ABC est rectangle en A, BC = 10 et BH = 3,6, où H est le pied de la hauteur issue de A.',
 'AB² = BH × BC = 36, donc AB = 6.',
 'HC = 10 − 3,6 = 6,4, donc AC² = CH × BC = 64 et AC = 8.',
 'AH² = HB × HC = 3,6 × 6,4 = 23,04, donc AH = 4,8.',
 'Contrôle : AB × AC = 48 et AH × BC = 48. Les deux calculent le double de l’aire du triangle.']},
{t:'L’aire d’un triangle avec un sinus',p:[
 'Dans un triangle quelconque ABC, la hauteur issue de C mesure AC × sin A. L’aire vaut donc S = {{1//2}} AB × AC × sin A : il suffit de connaître deux côtés et l’angle qu’ils forment.',
 'Exemple : AB = 6, AC = 4 et A = 30°. S = {{1//2}} × 6 × 4 × {{1//2}} = 6. Si A = 90°, sin A = 1 et on retrouve l’aire d’un triangle rectangle, {{1//2}} AB × AC.']}],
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
 {q:'150° en radians, c’est :',ok:'{{5π//6}}',no:[['{{6π//5}}','150° = {{150//180}}π = {{5//6}}π : la fraction est à l’envers.'],['{{5π//3}}','{{5π//3}} = 300°.'],['150π','On multiplie par {{π//180}}, pas par π.']],ex:'180° = π rad, donc 150° = {{150//180}}π = {{5π//6}}.'},
 {q:'{{3π//4}} rad, c’est en degrés :',ok:'135°',no:[['45°','C’est {{π//4}}. Ici il y en a trois fois plus.'],['270°','π = 180°, donc {{3π//4}} = {{3 × 180//4}} = 135°.'],['240°','240° = {{4π//3}}.']],ex:'On remplace π par 180° : {{3 × 180//4}} = 135°.'},
 {q:'ABC est rectangle en A. sin B est égal à :',ok:'{{AC//BC}}',no:[['{{AB//BC}}','C’est cos B : [AB] est le côté adjacent à l’angle B.'],['{{AC//AB}}','C’est tan B : opposé sur adjacent.'],['{{BC//AC}}','L’hypoténuse se met au dénominateur : un sinus est inférieur à 1.']],ex:'sin = côté opposé / hypoténuse. Le côté opposé à B est [AC], l’hypoténuse est [BC].'},
 {q:'cos {{π//3}} vaut :',ok:'{{1//2}}',no:[['{{√3//2}}','C’est sin {{π//3}}, ou cos {{π//6}}.'],['{{√2//2}}','C’est la valeur pour {{π//4}}.'],['{{π//3}}','Le cosinus d’un angle n’est pas l’angle lui-même.']],ex:'À {{π//3}}, le triangle O, M, (1 ; 0) est équilatéral : M est au-dessus du milieu, d’abscisse {{1//2}}.'},
 {q:'sin {{π//6}} vaut :',p:1,ok:'{{1//2}}',no:[['{{√3//2}}','C’est cos {{π//6}}. Le sinus prend les mêmes valeurs dans l’ordre inverse.'],['{{1//6}}','sin {{π//6}} n’est pas {{1//6}} : on ne divise pas.'],['{{√6//2}}','Cette valeur dépasse 1 : c’est impossible pour un sinus.']],ex:'sin {{π//6}} = cos {{π//3}} = {{1//2}} : {{π//6}} et {{π//3}} sont complémentaires.'},
 {q:'x est aigu et cos x = 0,6. Alors sin x vaut :',p:1,ok:'0,8',no:[['0,4','sin x n’est pas 1 − cos x : c’est sin²x qui vaut 1 − cos²x.'],['0,64','0,64 = sin²x : il faut encore prendre la racine.'],['−0,8','x est aigu : son sinus est positif.']],ex:'sin²x = 1 − 0,36 = 0,64, et x aigu donne sin x = 0,8.'},
 {q:'Pour tout x, (cos x + sin x)² est égal à :',ok:'1 + 2 sin x cos x',no:[['1','Le double produit a disparu : (a + b)² = a² + 2ab + b².'],['2','Pour x = 0, (1 + 0)² = 1, pas 2.'],['cos²x − sin²x','C’est le produit (cos x + sin x)(cos x − sin x).']],ex:'(cos x + sin x)² = cos²x + 2 sin x cos x + sin²x, et cos²x + sin²x = 1.'},
 {q:'tan x est égal à :',ok:'{{sin x//cos x}}',no:[['{{cos x//sin x}}','C’est l’inverse de tan x.'],['sin x × cos x','tan = opposé / adjacent : c’est un quotient.'],['sin x − cos x','tan x est un quotient, pas une différence.']],ex:'tan = {{opposé//adjacent}} = {{opposé/hypoténuse//adjacent/hypoténuse}} = {{sin x//cos x}}.'},
 {q:'x est aigu et cos x = {{12//13}}. Alors 1 + tan²x vaut :',ok:'{{169//144}}',no:[['{{144//169}}','1 + tan²x = {{1//cos²x}} : on prend l’inverse de cos²x.'],['{{13//12}}','Il faut élever au carré : cos²x = {{144//169}}.'],['{{25//144}}','C’est tan²x seul, sans le 1.']],ex:'1 + tan²x = {{1//cos²x}} = {{169//144}}. Contrôle : sin x = {{5//13}}, tan x = {{5//12}}, 1 + {{25//144}} = {{169//144}}.'},
 {q:'L’angle au centre AOB mesure 100°. Un angle inscrit AMB qui intercepte le même arc mesure :',ok:'50°',no:[['100°','L’angle inscrit vaut la moitié de l’angle au centre.'],['200°','C’est l’inverse : l’angle au centre est le double de l’angle inscrit.'],['80°','80° = 180° − 100° : ce n’est pas la règle.']],ex:'Angle inscrit = {{1//2}} × angle au centre = 50°. Il ne dépend pas de la position de M sur l’arc.'},
 {q:'ABC est inscrit dans un cercle de diamètre [BC]. L’angle BAC mesure :',p:1,ok:'90°',no:[['180°','L’angle au centre BOC est plat, 180° : l’angle inscrit en vaut la moitié.'],['60°','Rien n’impose un triangle équilatéral.'],['45°','Le triangle n’est pas forcément isocèle.']],ex:'L’angle inscrit qui intercepte un demi-cercle vaut {{180°//2}} = 90° : le triangle est rectangle en A.'},
 {q:'ABC est rectangle en A, H est le pied de la hauteur. BH = 4 et BC = 9. AB vaut :',ok:'6',no:[['36','36 = AB² : il faut encore prendre la racine.'],['√13','On multiplie, on n’additionne pas : AB² = BH × BC.'],['5','5 = BC − BH = HC : c’est une autre longueur.']],ex:'AB² = BH × BC = 4 × 9 = 36, donc AB = 6.'},
 {q:'Dans ce même triangle, HB = 4 et HC = 5. AH vaut :',ok:'2√5',no:[['20','AH² = 20 : il faut encore prendre la racine.'],['3','On multiplie : AH² = HB × HC, pas HB + HC = 9.'],['√5','AH² = 4 × 5 = 20, et √20 = 2√5.']],ex:'AH² = HB × HC = 20, donc AH = √20 = 2√5.'}],
exos:[
 {t:'Sinus, cosinus, tangente',e:'x est un angle aigu tel que sin x = {{3//5}}.',q:['1. Calculer cos x.','2. Calculer tan x.','3. Vérifier que 1 + tan²x = {{1//cos²x}}.'],ind:'Pars de cos²x + sin²x = 1.',cor:[['cos²x = 1 − {{9//25}} = {{16//25}}','cos²x + sin²x = 1.'],['cos x = {{4//5}}','x est aigu : son cosinus est positif.'],['tan x = {{3//5}} × {{5//4}} = {{3//4}}','Diviser par {{4//5}}, c’est multiplier par {{5//4}}.'],['1 + {{9//16}} = {{25//16}} et {{1//cos²x}} = {{25//16}}','Les deux membres sont égaux.']],pi:'cos x n’est pas 1 − sin x : c’est cos²x qui vaut 1 − sin²x.'},
 {t:'Radians et cercle trigonométrique',q:['1. Convertir en radians : 30°, 135°, 270°.','2. Convertir en degrés : {{π//5}} et {{7π//6}}.','3. Donner les coordonnées du point M du cercle trigonométrique associé à {{2π//3}}.'],ind:'180° = π rad : une règle de trois suffit.',cor:[['30° = {{π//6}}, 135° = {{3π//4}}, 270° = {{3π//2}}','On multiplie par {{π//180}} : {{30//180}} = {{1//6}}, {{135//180}} = {{3//4}}, {{270//180}} = {{3//2}}.'],['{{π//5}} = 36° et {{7π//6}} = 210°','On remplace π par 180° : {{180//5}} = 36 et {{7 × 180//6}} = 210.'],['{{2π//3}} = 120° = 180° − 60°','M est le symétrique du point associé à {{π//3}} par rapport à l’axe des ordonnées.'],['M(−{{1//2}} ; {{√3//2}})','Même ordonnée que pour {{π//3}}, abscisse opposée.']],pi:'Sur le cercle, un cosinus peut être négatif : entre 90° et 180°, le point est à gauche de l’axe des ordonnées.'},
 {t:'Relations métriques',e:'ABC est rectangle en A, AB = 6 et AC = 8. H est le pied de la hauteur issue de A.',q:['1. Calculer BC.','2. Calculer AH.','3. Calculer BH et CH.'],ind:'Calcule l’aire du triangle de deux façons.',cor:[['BC² = 36 + 64 = 100, donc BC = 10','Théorème de Pythagore.'],['AB × AC = BC × AH, donc AH = {{48//10}} = 4,8','L’aire vaut {{AB × AC//2}} et aussi {{BC × AH//2}}.'],['AB² = BH × BC, donc BH = {{36//10}} = 3,6','Relation métrique.'],['CH = 10 − 3,6 = 6,4','Contrôle : AC² = CH × BC = 64.'],['AH² = 3,6 × 6,4 = 23,04 = 4,8²','Tout est cohérent.']],pi:'Dans AB² = BH × BC, c’est la projection du côté [AB] sur l’hypoténuse, BH, qui intervient, pas CH.'}]
},

ps:{
idee:'Le produit scalaire mesure **à quel point deux vecteurs vont dans le même sens** : c’est la longueur de l’un multipliée par l’ombre de l’autre sur lui.',
blocs:[
{t:'L’ombre d’un vecteur',w:'pscal',p:[
 'Éclaire [[v]] avec une lampe placée au-dessus de la droite qui porte [[u]] : son ombre sur cette droite est son projeté orthogonal. Le produit scalaire vaut ‖[[u]]‖ × la longueur de l’ombre, comptée positivement si l’ombre va dans le sens de [[u]], négativement sinon.',
 'Comme l’ombre mesure ‖[[v]]‖ × cos θ, on retrouve [[u]]·[[v]] = ‖[[u]]‖ × ‖[[v]]‖ × cos θ. Fais tourner [[v]] et observe le signe.']},
{t:'Les règles de calcul',ol:[
 'Symétrie : [[u]]·[[v]] = [[v]]·[[u]].',
 'Distributivité : [[u]]·([[v]] + [[w]]) = [[u]]·[[v]] + [[u]]·[[w]], et (k[[u]])·[[v]] = k([[u]]·[[v]]).',
 'Carré scalaire : [[u]]·[[u]] = ‖[[u]]‖², toujours positif ou nul. On le note aussi [[u]]².',
 'Identités remarquables : ‖[[u]] + [[v]]‖² = ‖[[u]]‖² + 2[[u]]·[[v]] + ‖[[v]]‖² et ([[u]] + [[v]])·([[u]] − [[v]]) = ‖[[u]]‖² − ‖[[v]]‖².',
 'On en tire une quatrième formule, avec les normes seules : [[u]]·[[v]] = {{1//2}}(‖[[u]] + [[v]]‖² − ‖[[u]]‖² − ‖[[v]]‖²).']},
{t:'Trois formules pour trois situations',p:[
 'On choisit la formule selon ce que l’on connaît. Avec les longueurs et l’angle : ‖[[u]]‖ × ‖[[v]]‖ × cos θ. Avec un projeté orthogonal visible sur la figure : [[AB]]·[[AC]] = [[AB]]·[[AH]]. Avec des coordonnées en repère orthonormé : xx′ + yy′.'],ol:[
 '[[u]](3 ; 4) et [[v]](−4 ; 3) : 3 × (−4) + 4 × 3 = 0.',
 'Le produit est nul : l’ombre de [[v]] sur [[u]] est réduite à un point.',
 'Les deux vecteurs sont donc orthogonaux.']},
{t:'S’entraîner sur des figures simples',ol:[
 'Carré ABCD de côté 4 : le projeté de C sur (AB) est B, donc [[AB]]·[[AC]] = [[AB]]·[[AB]] = 16.',
 'Triangle équilatéral de côté 6 : [[AB]]·[[AC]] = 6 × 6 × cos 60° = 18.',
 'Rectangle ABCD avec AB = 5 et AD = 3 : [[AB]]·[[AD]] = 0, car les côtés sont perpendiculaires.',
 'Dans le même rectangle, [[AB]]·[[CD]] = −25 : les vecteurs sont de sens contraires, l’angle vaut 180°.',
 'Avec des coordonnées : [[u]](2 ; −1) et [[v]](3 ; 4) donnent [[u]]·[[v]] = 6 − 4 = 2, ‖[[u]]‖ = √5 et ‖[[v]]‖ = 5, donc cos θ = {{2//5√5}} ≈ 0,18 et θ ≈ 80°.']},
{t:'Droites et cercles',p:[
 'Un vecteur [[n]] est **normal** à une droite s’il est orthogonal à son vecteur directeur. La droite passant par A(x_{A} ; y_{A}), de vecteur normal [[n]](a ; b), est l’ensemble des points M tels que [[AM]]·[[n]] = 0, soit a(x − x_{A}) + b(y − y_{A}) = 0. Exemple : A(1 ; 2) et [[n]](3 ; −1) donnent 3x − y − 1 = 0.',
 'Réciproquement, la droite ax + by + c = 0 a pour vecteur normal [[n]](a ; b). La distance d’un point M_{0}(x_{0} ; y_{0}) à cette droite vaut {{|ax_{0} + by_{0} + c|//√(a² + b²)}}.',
 'Le cercle de diamètre [AB] est l’ensemble des points M tels que [[MA]]·[[MB]] = 0 : on retrouve que l’angle inscrit dans un demi-cercle est droit.']},
{t:'Al-Kashi : Pythagore pour tous les triangles',p:[
 'En écrivant [[BC]] = [[AC]] − [[AB]] et en développant le carré scalaire, on obtient BC² = AB² + AC² − 2 AB × AC × cos A.',
 'Si l’angle A est droit, cos A = 0 et on retrouve Pythagore. Le terme en cos A est la correction quand le triangle n’est pas rectangle.']},
{t:'Al-Kashi pour trouver un angle',p:[
 'La formule sert aussi dans l’autre sens : connaissant les trois côtés, on trouve les angles. cos A = {{AB² + AC² − BC²//2 AB × AC}}.'],ol:[
 'Triangle avec BC = 7, AC = 5 et AB = 8.',
 'cos A = {{8² + 5² − 7²//2 × 8 × 5}} = {{64 + 25 − 49//80}} = {{40//80}} = 0,5.',
 'Donc A = 60°.',
 'Si cos A est négatif, l’angle A est obtus : le côté opposé est plus long que ne le dirait Pythagore.']},
{t:'Le théorème de la médiane',p:[
 'Si I est le milieu de [BC], on a AB² + AC² = 2 AI² + {{BC²//2}}. On l’obtient en écrivant [[AB]] = [[AI]] + [[IB]] et [[AC]] = [[AI]] + [[IC]], avec [[IC]] = −[[IB]], puis en développant les carrés scalaires.',
 'Exemple : AB = 6, AC = 8 et BC = 10. 36 + 64 = 2 AI² + 50, donc AI² = 25 et AI = 5. Le triangle est rectangle en A, et la médiane issue de l’angle droit mesure bien la moitié de l’hypoténuse.']}],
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
 {q:'‖[[u]]‖ = 3, ‖[[v]]‖ = 4 et l’angle entre eux mesure 60°. [[u]]·[[v]] vaut :',ok:'6',no:[['12','Il manque cos 60° = {{1//2}}.'],['6√3','La formule utilise le cosinus de l’angle, pas son sinus.'],['7','On multiplie les normes, on ne les ajoute pas.']],ex:'[[u]]·[[v]] = 3 × 4 × cos 60° = 12 × {{1//2}} = 6.'},
 {q:'En repère orthonormé, [[u]](2 ; −1) et [[v]](3 ; 4). [[u]]·[[v]] vaut :',ok:'2',no:[['10','(−1) × 4 = −4 : 6 − 4 = 2.'],['(6 ; −4)','Le produit scalaire est un nombre, pas un vecteur.'],['−2','6 + (−4) = 2, pas −2.']],ex:'xx′ + yy′ = 2 × 3 + (−1) × 4 = 6 − 4 = 2.'},
 {q:'[[u]](3 ; k) et [[v]](2 ; −6) sont orthogonaux pour :',ok:'k = 1',no:[['k = −1','6 − 6k = 0 ⇔ k = 1.'],['k = −9','C’est la condition de colinéarité : 3 × (−6) − 2k = 0.'],['k = 9','Pour k = 9 : 6 − 54 ≠ 0.']],ex:'[[u]]·[[v]] = 3 × 2 + k × (−6) = 6 − 6k = 0 ⇔ k = 1.'},
 {q:'Si [[u]]·[[v]] = 0, alors [[u]] et [[v]] :',p:1,ok:'sont orthogonaux',no:[['sont colinéaires','Colinéaires, c’est un déterminant nul. Un produit scalaire nul, c’est un angle droit.'],['sont tous les deux nuls','(1 ; 0) et (0 ; 1) ne sont pas nuls, et leur produit scalaire vaut 0.'],['sont opposés','Alors [[u]]·[[v]] = −‖[[u]]‖², qui n’est pas nul.']],ex:'L’ombre de [[v]] sur la droite de [[u]] est réduite à un point : les deux vecteurs font un angle droit.'},
 {q:'L’angle entre [[u]] et [[v]] est obtus. [[u]]·[[v]] est :',ok:'négatif',no:[['positif','cos θ < 0 quand θ est obtus.'],['nul','Nul seulement pour un angle droit.'],['égal à ‖[[u]]‖ × ‖[[v]]‖','Seulement si θ = 0.']],ex:'[[u]]·[[v]] = ‖[[u]]‖ × ‖[[v]]‖ × cos θ, et le cosinus d’un angle obtus est négatif.'},
 {q:'ABCD est un carré de côté 4. [[AB]]·[[AC]] vaut :',ok:'16',no:[['16√2','Le projeté de C sur (AB) est B : [[AB]]·[[AC]] = [[AB]]·[[AB]] = AB².'],['32','AC = 4√2, mais il faut multiplier par cos 45° : 4 × 4√2 × {{√2//2}} = 16.'],['0','[[AB]] et [[AC]] font un angle de 45°, pas 90°.']],ex:'Le projeté orthogonal de C sur (AB) est B : [[AB]]·[[AC]] = AB² = 16.'},
 {q:'A, B et H sont alignés, AB = 5, AH = 2, et H est du côté opposé à B par rapport à A. [[AB]]·[[AH]] vaut :',p:1,ok:'−10',no:[['10','[[AB]] et [[AH]] sont de sens contraires : le produit est négatif.'],['3','On multiplie les longueurs, on ne les soustrait pas.'],['0','Les vecteurs sont colinéaires, pas orthogonaux.']],ex:'Vecteurs colinéaires de sens contraires : [[AB]]·[[AH]] = −AB × AH = −10.'},
 {q:'[[u]]·[[u]] est égal à :',ok:'‖[[u]]‖²',no:[['0','Seul le vecteur nul a un carré scalaire nul.'],['‖[[u]]‖','L’angle vaut 0 et cos 0 = 1 : ‖[[u]]‖ × ‖[[u]]‖ = ‖[[u]]‖².'],['2‖[[u]]‖','On multiplie, on n’additionne pas.']],ex:'Le carré scalaire d’un vecteur est le carré de sa norme : [[AB]]·[[AB]] = AB².'},
 {q:'AB = 3, AC = 5 et l’angle A mesure 60°. BC² vaut :',ok:'19',no:[['34','C’est Pythagore : il manque − 2 × 3 × 5 × cos 60° = −15.'],['4','Tu as pris cos 60° = 1 : 34 − 30.'],['49','Ce serait le résultat avec un angle de 120°, où cos A = −{{1//2}}.']],ex:'Al-Kashi : BC² = 9 + 25 − 2 × 3 × 5 × {{1//2}} = 34 − 15 = 19.'},
 {q:'Dans BC² = AB² + AC² − 2 AB × AC × cos A, l’angle A est :',p:1,ok:'l’angle opposé au côté [BC]',no:[['l’angle en B','C’est l’angle compris entre [AB] et [AC] qui intervient : son sommet est A.'],['n’importe quel angle du triangle','Seul l’angle opposé au côté calculé convient.'],['forcément un angle droit','Si A est droit, on retrouve Pythagore. Mais la formule marche pour tout angle.']],ex:'On calcule le côté [BC] avec les deux autres côtés et l’angle qu’ils forment, en A.'},
 {q:'‖[[u]] + [[v]]‖² est égal à :',ok:'‖[[u]]‖² + 2[[u]]·[[v]] + ‖[[v]]‖²',no:[['‖[[u]]‖² + ‖[[v]]‖²','Le double produit 2[[u]]·[[v]] a disparu. Il n’est nul que pour des vecteurs orthogonaux.'],['(‖[[u]]‖ + ‖[[v]]‖)²','Vrai seulement si [[u]] et [[v]] ont même direction et même sens.'],['‖[[u]]‖² − 2[[u]]·[[v]] + ‖[[v]]‖²','C’est ‖[[u]] − [[v]]‖².']],ex:'Le produit scalaire se développe comme un produit de nombres : (a + b)² = a² + 2ab + b².'},
 {q:'En repère orthonormé, A(1 ; 2), B(3 ; 1) et C(2 ; 4). [[AB]]·[[AC]] vaut :',ok:'0',no:[['4','(−1) × 2 = −2 : on trouve 2 − 2 = 0.'],['(2 ; −2)','Le produit scalaire est un nombre.'],['5','On n’utilise pas les normes ici, mais xx′ + yy′.']],ex:'[[AB]](2 ; −1) et [[AC]](1 ; 2) : 2 × 1 + (−1) × 2 = 0. Le triangle ABC est rectangle en A.'}],
exos:[
 {t:'Avec les coordonnées',e:'Repère orthonormé : A(−1 ; 1), B(3 ; 3), C(1 ; −3).',q:['1. Calculer [[AB]]·[[AC]].','2. En déduire la nature du triangle ABC.','3. Calculer son aire.'],ind:'Un produit scalaire nul révèle un angle droit.',cor:[['[[AB]](4 ; 2) et [[AC]](2 ; −4)','Arrivée moins départ.'],['[[AB]]·[[AC]] = 4 × 2 + 2 × (−4) = 0','xx′ + yy′.'],['ABC est rectangle en A','Produit scalaire nul : (AB) ⊥ (AC).'],['AB = AC = √20 : il est aussi isocèle','√(16 + 4) = √(4 + 16).'],['Aire = {{AB × AC//2}} = {{20//2}} = 10','Les côtés de l’angle droit servent de base et de hauteur.']],pi:'L’angle droit est en A, le point commun aux deux vecteurs.'},
 {t:'Al-Kashi',e:'Dans le triangle ABC, AB = 4, AC = 6 et BC = 2√7.',q:['1. Calculer cos A.','2. En déduire la mesure de l’angle A.','3. Calculer [[AB]]·[[AC]].'],ind:'Remplace les longueurs dans Al-Kashi, puis isole cos A.',cor:[['BC² = AB² + AC² − 2 AB × AC × cos A','Al-Kashi, avec l’angle A opposé à [BC].'],['28 = 16 + 36 − 48 cos A','(2√7)² = 4 × 7 = 28.'],['48 cos A = 24, donc cos A = {{1//2}}','On isole cos A.'],['A = 60°','cos 60° = {{1//2}}.'],['[[AB]]·[[AC]] = 4 × 6 × {{1//2}} = 12','‖[[u]]‖ × ‖[[v]]‖ × cos θ.']],pi:'(2√7)² = 4 × 7 = 28, pas 2 × 7 = 14.'},
 {t:'Projeté orthogonal',e:'ABC est un triangle avec AB = 6. Le projeté orthogonal H de C sur (AB) est sur [AB], avec AH = 2.',q:['1. Calculer [[AB]]·[[AC]].','2. Calculer [[BA]]·[[BC]].'],ind:'Projette C sur la droite qui porte le premier vecteur.',cor:[['[[AB]]·[[AC]] = [[AB]]·[[AH]]','On remplace C par son projeté H sur (AB).'],['[[AB]]·[[AH]] = 6 × 2 = 12','H est sur [AB] : [[AB]] et [[AH]] ont le même sens.'],['[[BA]]·[[BC]] = [[BA]]·[[BH]], avec BH = 6 − 2 = 4','Le projeté de C sur (AB) est encore H.'],['[[BA]]·[[BH]] = 6 × 4 = 24','[[BA]] et [[BH]] ont le même sens.']],pi:'Si le projeté tombe de l’autre côté, le produit scalaire devient négatif : regarde toujours le sens des vecteurs.'}]
},

trans:{
idee:'Une transformation **déplace chaque point du plan** selon une règle. Certaines gardent les longueurs, d’autres agrandissent ou retournent la figure.',
blocs:[
{t:'Quatre façons de bouger une figure',w:'trans',p:[
 'La translation fait glisser la figure sans la tourner. La rotation la fait tourner autour d’un centre. La symétrie axiale la retourne, comme un miroir. L’homothétie l’agrandit ou la réduit depuis un centre, comme un projecteur.',
 'Choisis une transformation et regarde ce que devient la lettre F. Elle n’a aucune symétrie : on voit tout de suite si elle a été retournée.']},
{t:'Construire l’image d’un point',ol:[
 'Translation de vecteur [[u]] : on reporte [[u]] à partir de M. MM′ a la longueur, la direction et le sens de [[u]].',
 'Homothétie de centre Ω et de rapport k : M′ est sur la droite (ΩM), à la distance |k| × ΩM de Ω, du côté de M si k > 0, de l’autre côté si k < 0.',
 'Rotation de centre Ω et d’angle θ : au compas, M′ est sur le cercle de centre Ω passant par M ; au rapporteur, l’angle MΩM′ vaut θ, dans le sens indiqué.',
 'Symétrie d’axe (d) : on trace la perpendiculaire à (d) passant par M, et M′ est de l’autre côté, à la même distance de (d).']},
{t:'Ce qui est conservé',p:[
 'Translation, rotation et symétrie conservent les distances : ce sont des isométries. La figure image est superposable à la figure de départ.',
 'L’homothétie de rapport k multiplie les longueurs par |k| et les aires par k². Pourquoi k² ? Une aire, c’est une longueur fois une longueur, et chacune est multipliée par |k|.'],ol:[
 'Rapport 2 : un carré de côté 1 devient un carré de côté 2.',
 'Son aire passe de 1 à 4 = 2².',
 'Rapport −1 : c’est la symétrie de centre Ω, c’est-à-dire une rotation d’un demi-tour.']},
{t:'Images de droites, de segments et de cercles',p:[
 'Toutes ces transformations conservent l’alignement, les milieux et les angles géométriques. L’image d’un segment est un segment, celle d’une droite est une droite, celle d’un cercle est un cercle.',
 'Une translation et une homothétie transforment une droite en une droite parallèle. Le cercle de centre O et de rayon r a pour image, par une isométrie, le cercle de centre O′ et de même rayon, et par une homothétie de rapport k, le cercle de centre O′ et de rayon |k| × r. Par exemple, l’homothétie de rapport −3 transforme un cercle de rayon 2 en un cercle de rayon 6.']},
{t:'Un rapport négatif : de l’autre côté du centre',p:[
 'Si k > 0, M′ est du même côté que M par rapport au centre Ω. Si k < 0, il est de l’autre côté : la figure est renversée, la tête en bas. Mets k = −1 puis k = −2 dans l’expérience pour le voir.']},
{t:'Avec des coordonnées',ol:[
 'Translation de vecteur [[u]](a ; b) : x′ = x + a et y′ = y + b.',
 'Homothétie de centre O et de rapport k : x′ = kx et y′ = ky. De centre Ω(x_{0} ; y_{0}) : x′ − x_{0} = k(x − x_{0}), et de même pour y.',
 'Symétrie de centre O, qui est aussi la rotation de centre O et d’angle π : x′ = −x et y′ = −y.',
 'Symétrie d’axe (Ox) : x′ = x et y′ = −y. Rotation de centre O et d’angle {{π//2}} : x′ = −y et y′ = x.',
 'Exemple : A(2 ; 1) a pour image A′(−1 ; 2) par la rotation de centre O et d’angle {{π//2}}. Contrôle : OA = OA′ = √5 et [[OA]]·[[OA′]] = −2 + 2 = 0.']},
{t:'Enchaîner deux transformations',p:[
 'Deux symétries d’axes parallèles, à la distance d l’un de l’autre, donnent une translation de longueur 2d, perpendiculaire aux axes. Deux symétries d’axes sécants en O, qui font un angle α, donnent une rotation de centre O et d’angle 2α.',
 'Deux homothéties de même centre, de rapports k et k′, donnent une homothétie de rapport k × k′. Enchaîner les rapports 2 puis −{{1//2}} donne le rapport −1 : une symétrie centrale.']},
{t:'Le théorème de Thalès, c’est une homothétie',w:'thales',p:[
 'Dans un triangle ABC, place M sur (AB) et N sur (AC), avec (MN) parallèle à (BC). Le petit triangle AMN est une réduction du grand : c’est son image par l’homothétie de centre A et de rapport k.',
 'Une homothétie multiplie toutes les longueurs par |k|. D’où le **théorème de Thalès** : {{AM//AB}} = {{AN//AC}} = {{MN//BC}}. Avec k négatif, on obtient la configuration « papillon ».'],ol:[
 '**Thalès** : si (MN) ∥ (BC), les trois rapports sont égaux. Il sert à calculer une longueur.',
 '**Réciproque** : si {{AM//AB}} = {{AN//AC}} et si les points A, M, B et A, N, C sont dans le même ordre, alors (MN) ∥ (BC). Elle sert à prouver un parallélisme.',
 '**Contraposée** : si les deux rapports sont différents, les droites ne sont pas parallèles.']},
{t:'Thalès dans les deux sens',ol:[
 'Si M ∈ (AB), N ∈ (AC) et (MN) ∥ (BC), alors {{AM//AB}} = {{AN//AC}} = {{MN//BC}}.',
 'Exemple : AB = 6, AM = 2 et BC = 9. Le rapport vaut {{2//6}} = {{1//3}}, donc MN = {{9//3}} = 3.',
 'Réciproque : si A, M, B et A, N, C sont alignés dans le même ordre et si {{AM//AB}} = {{AN//AC}}, alors (MN) ∥ (BC).',
 'Exemple : AM = 3, AB = 5, AN = 4,2 et AC = 7. {{3//5}} = 0,6 et {{4,2//7}} = 0,6 : les droites sont parallèles.',
 'Si les rapports sont différents, les droites ne sont pas parallèles : c’est la contraposée.']}],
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
 {q:'La translation de vecteur [[u]] transforme M en M′. Alors :',ok:'[[MM′]] = [[u]]',no:[['[[M′M]] = [[u]]','Le vecteur [[u]] va de M vers son image M′, pas l’inverse.'],['M′ = M','Sauf si [[u]] = [[0]], M′ est distinct de M.'],['[[OM′]] = [[u]]','Ce n’est pas depuis l’origine : c’est M qui glisse de [[u]].']],ex:'Translater M de [[u]], c’est le faire glisser selon [[u]] : [[MM′]] = [[u]].'},
 {q:'L’homothétie de centre Ω et de rapport 3 transforme M en M′. Alors :',ok:'[[ΩM′]] = 3[[ΩM]]',no:[['[[ΩM]] = 3[[ΩM′]]','L’image est trois fois plus loin du centre, pas trois fois plus près.'],['[[MM′]] = 3[[ΩM]]','[[MM′]] = [[ΩM′]] − [[ΩM]] = 2[[ΩM]].'],['ΩM′ = ΩM + 3','On multiplie la distance au centre par 3, on n’ajoute pas 3.']],ex:'[[ΩM′]] = k[[ΩM]] : M′ est sur la demi-droite [ΩM), trois fois plus loin.'},
 {q:'Une homothétie de rapport 3 transforme un triangle d’aire 5 cm² en un triangle d’aire :',p:1,ok:'45 cm²',no:[['15 cm²','Les longueurs sont multipliées par 3, mais les aires par 3² = 9.'],['8 cm²','On multiplie, on n’ajoute pas.'],['125 cm²','On multiplie l’aire par k² = 9 : on ne prend pas 5³.']],ex:'Une aire, c’est une longueur fois une longueur : chacune est multipliée par 3. Aire × 9 = 45 cm².'},
 {q:'Une homothétie de rapport −2 :',ok:'double les longueurs et renverse la figure',no:[['réduit les longueurs de moitié, sans renverser','|−2| = 2 : les longueurs doublent. Et k < 0 renverse la figure.'],['n’existe pas, car un rapport est positif','Un rapport peut être négatif : seul k = 0 est exclu.'],['conserve les distances et renverse la figure','Elle multiplie les longueurs par |k| = 2.']],ex:'k < 0 : M′ est de l’autre côté de Ω, et les longueurs sont multipliées par |k| = 2.'},
 {q:'L’homothétie de centre Ω et de rapport −1 est :',ok:'la symétrie de centre Ω',no:[['l’identité, qui ne bouge rien','C’est le rapport 1 qui laisse tout fixe. Le rapport −1 envoie M de l’autre côté de Ω.'],['une symétrie d’axe passant par Ω','Elle retourne autour d’un point, pas autour d’une droite.'],['une translation de vecteur [[ΩM]]','Le centre Ω reste fixe, ce qui n’arrive jamais pour une translation non nulle.']],ex:'[[ΩM′]] = −[[ΩM]] : Ω est le milieu de [MM′]. C’est aussi la rotation d’un demi-tour.'},
 {q:'Laquelle de ces transformations ne conserve pas les distances ?',ok:'une homothétie de rapport 2',no:[['une rotation d’angle 90°','Une rotation fait tourner la figure sans la déformer.'],['une translation de vecteur [[u]]','Une translation fait glisser la figure sans la déformer.'],['une symétrie d’axe (d)','Un miroir ne change pas les longueurs.']],ex:'Translations, rotations et symétries sont des isométries. L’homothétie de rapport 2 double les longueurs.'},
 {q:'La rotation de centre O et d’angle 90°, dans le sens direct, transforme A(1 ; 0) en :',ok:'(0 ; 1)',no:[['(0 ; −1)','C’est un quart de tour dans le sens des aiguilles d’une montre, d’angle −90°.'],['(−1 ; 0)','C’est un demi-tour, d’angle 180°.'],['(1 ; 1)','OA′ doit rester égal à OA = 1, or O est à √2 de (1 ; 1).']],ex:'Le sens direct est le sens contraire des aiguilles d’une montre : A part vers le haut.'},
 {q:'M′ est le symétrique de M par rapport à la droite (d). Alors :',ok:'(d) est la médiatrice de [MM′]',no:[['(d) passe par M et par M′','Sauf si M est sur (d), M n’est pas sur l’axe.'],['M′ est sur (d), à la verticale de M','M′ est de l’autre côté de (d), à la même distance.'],['(d) est parallèle à (MM′)','(MM′) est perpendiculaire à (d).']],ex:'L’axe coupe [MM′] en son milieu, à angle droit.'},
 {q:'M ∈ [AB], N ∈ [AC] et (MN) ∥ (BC), avec AM = 2, AB = 6 et BC = 9. MN vaut :',ok:'3',no:[['6','{{AM//AB}} = {{1//3}}, donc MN = {{9//3}} = 3.'],['27','Le rapport est {{AM//AB}}, pas {{AB//AM}} : le petit triangle est plus petit.'],['7','On n’ajoute ni ne soustrait des longueurs : on utilise des rapports.']],ex:'Thalès : {{MN//BC}} = {{AM//AB}} = {{1//3}}, donc MN = 3.'},
 {q:'M ∈ [AB] et N ∈ [AC], avec AM = 3, AB = 9, AN = 2 et NC = 4. Les droites (MN) et (BC) sont :',p:1,ok:'parallèles',no:[['sécantes, car {{AN//NC}} ≠ {{AM//AB}}','On compare {{AN//AC}}, avec AC = 2 + 4 = 6, pas {{AN//NC}}.'],['impossibles à comparer','Les points sont dans le même ordre et les rapports sont égaux : la réciproque s’applique.'],['perpendiculaires','Thalès parle de parallélisme, et les rapports sont égaux.']],ex:'{{AM//AB}} = {{3//9}} = {{1//3}} et {{AN//AC}} = {{2//6}} = {{1//3}} : par la réciproque de Thalès, (MN) ∥ (BC).'},
 {q:'Pour appliquer la réciproque de Thalès, il faut aussi vérifier que :',ok:'les points sont dans le même ordre',no:[['le triangle ABC est rectangle','Thalès marche dans tous les triangles.'],['MN est égal à BC','Les longueurs sont différentes : seuls les rapports sont égaux.'],['M est le milieu du côté [AB]','C’est un cas particulier, pas une condition.']],ex:'A, M, B et A, N, C doivent être dans le même ordre : sinon, des rapports égaux ne suffisent pas.'},
 {q:'AMN est l’image de ABC par l’homothétie de centre A et de rapport {{1//3}}. L’aire de ABC vaut 18. L’aire de AMN vaut :',p:1,ok:'2',no:[['6','On multiplie par k² = {{1//9}}, pas par {{1//3}}.'],['54','Le rapport {{1//3}} réduit la figure.'],['162','On multiplie par {{1//9}}, pas par 9.']],ex:'Aire × k² = 18 × {{1//9}} = 2.'}],
exos:[
 {t:'Homothétie et aires',e:'Un carré a un côté de 2 cm. On lui applique l’homothétie de centre Ω et de rapport −{{3//2}}.',q:['1. Quelle est la longueur du côté de l’image ?','2. Comparer les aires.','3. Où se trouve l’image par rapport au centre ?'],ind:'Longueurs × |k|, aires × k².',cor:[['Côté : {{3//2}} × 2 = 3 cm','Les longueurs sont multipliées par |k| = {{3//2}}.'],['Aire de départ 4 cm², aire de l’image 9 cm²','Contrôle : 4 × k² = 4 × {{9//4}} = 9.'],['k < 0 : l’image est de l’autre côté de Ω, renversée','[[ΩM′]] = −{{3//2}}[[ΩM]] : M et M′ sont de part et d’autre de Ω.']],pi:'Les aires ne sont pas multipliées par |k| mais par k² : 4 × {{3//2}} = 6 est faux.'},
 {t:'Thalès',e:'Dans le triangle ABC, M ∈ [AB] et N ∈ [AC], avec (MN) ∥ (BC). AM = 4, AB = 10, AN = 3 et BC = 15.',q:['1. Calculer AC.','2. Calculer MN.','3. Calculer NC.'],ind:'Écris les trois rapports égaux, puis fais des produits en croix.',cor:[['{{AM//AB}} = {{AN//AC}} = {{MN//BC}}','(MN) ∥ (BC) : théorème de Thalès.'],['{{4//10}} = {{3//AC}}, donc AC = {{30//4}} = 7,5','Produit en croix.'],['{{4//10}} = {{MN//15}}, donc MN = 6','Le rapport de réduction vaut 0,4.'],['NC = 7,5 − 3 = 4,5','N est sur [AC].']],pi:'Le rapport est {{AM//AB}}, pas {{AM//MB}} : on compare toujours au côté entier du grand triangle.'},
 {t:'Réciproque de Thalès',e:'A, M, B sont alignés dans cet ordre, ainsi que A, N, C. AM = 2,4, AB = 6, AN = 2 et AC = 5.',q:['1. Calculer {{AM//AB}} et {{AN//AC}}.','2. Les droites (MN) et (BC) sont-elles parallèles ?'],ind:'Calcule les deux rapports séparément, puis compare.',cor:[['{{AM//AB}} = {{2,4//6}} = 0,4','Premier rapport.'],['{{AN//AC}} = {{2//5}} = 0,4','Les deux rapports sont égaux.'],['Les points sont dans le même ordre','A, M, B et A, N, C.'],['Donc (MN) ∥ (BC)','Réciproque du théorème de Thalès.']],pi:'Si les rapports étaient différents, les droites ne seraient pas parallèles : c’est la contraposée de Thalès.'}]
},

esp:{
idee:'Dans l’espace, on raisonne **plan par plan** : chaque face d’un solide est un plan où la géométrie plane s’applique.',
blocs:[
{t:'Les règles de base de l’espace',ol:[
 'Par deux points distincts passe une seule droite.',
 'Par trois points non alignés passe un seul plan. C’est pourquoi un tabouret à trois pieds ne boite jamais.',
 'Si deux points d’une droite sont dans un plan, toute la droite est dans ce plan.',
 'Deux plans distincts qui ont un point commun se coupent selon une droite.',
 'Un plan est déterminé par trois points non alignés, par une droite et un point extérieur à elle, par deux droites sécantes ou par deux droites strictement parallèles.']},
{t:'Deux droites qui ne se coupent pas',fig:'cube',p:[
 'Dans le plan, deux droites qui ne se coupent pas sont parallèles. Dans l’espace, il existe une troisième possibilité : elles peuvent ne pas être dans un même plan. On dit qu’elles sont non coplanaires.',
 'Regarde le cube : (AB) et (HG) sont parallèles, et toutes deux dans le plan ABGH. (AB) et (BF) sont sécantes en B. Mais (AB) et (CG) ne se coupent pas et ne sont pas parallèles.']},
{t:'Droite et plan, plan et plan',p:[
 'Une droite et un plan peuvent être dans trois situations : la droite est **incluse** dans le plan, elle lui est **strictement parallèle** et ne le touche jamais, ou elle le **coupe** en un seul point. Dans le cube ABCDEFGH, (EF) est incluse dans le plan EFGH, parallèle au plan ABCD, et coupe le plan ADHE en E.',
 'Deux plans sont **parallèles**, confondus ou sans point commun, ou **sécants** selon une droite. Les faces ABCD et EFGH du cube sont parallèles ; les faces ABCD et ABFE se coupent selon (AB).']},
{t:'Le théorème du toit',fig:'toit',p:[
 'Imagine un toit à deux pans. Sur chaque pan, on trace une droite, et ces deux droites sont parallèles. Le faîte du toit, c’est-à-dire l’intersection des deux pans, est alors parallèle à ces deux droites.',
 'C’est le théorème du toit : si deux plans sécants contiennent deux droites parallèles, leur droite d’intersection est parallèle à ces droites.']},
{t:'Montrer un parallélisme',ol:[
 'Une droite est parallèle à un plan si elle est parallèle à une droite de ce plan. (EF) est parallèle à (AB), contenue dans le plan ABCD : donc (EF) est parallèle au plan ABCD.',
 'Deux plans sont parallèles si l’un contient deux droites sécantes parallèles à l’autre.',
 'Si deux plans parallèles sont coupés par un troisième plan, les deux droites d’intersection sont parallèles.',
 'Application aux sections du cube : un plan coupe chaque face selon un segment, et deux faces parallèles sont coupées selon des segments parallèles. On construit la section face par face, en utilisant ce parallélisme.']},
{t:'Orthogonal à un plan : il faut deux témoins',p:[
 'Une droite est orthogonale à un plan si elle est orthogonale à **deux droites sécantes** de ce plan. Une seule ne suffit pas : un crayon peut être orthogonal à une règle posée sur la table tout en étant penché.',
 'Elle est alors orthogonale à toutes les droites du plan. C’est pour cela que l’arête (AE) d’un cube est orthogonale à la diagonale (AC) de la face du bas.']},
{t:'Pourquoi un tiers pour la pyramide ?',w:'vol',p:[
 'Le volume d’un prisme vaut aire de base × hauteur. Une pyramide de même base et de même hauteur en occupe exactement le tiers : il faut trois pyramides pleines de sable pour remplir le pavé.',
 'Un cube se découpe d’ailleurs en trois pyramides identiques. Change la base et la hauteur pour comparer les volumes.']},
{t:'Les volumes et aires à connaître',ol:[
 'Cube d’arête a : V = a³. Pavé : V = L × ℓ × h.',
 'Cylindre de rayon r et de hauteur h : V = π r² h.',
 'Cône : V = {{1//3}} π r² h. Pyramide : V = {{1//3}} × aire de base × h.',
 'Boule de rayon r : V = {{4//3}} π r³. Sphère : aire 4π r². Pour r = 3 cm : V = 36π ≈ 113 cm³ et aire = 36π ≈ 113 cm².',
 'Agrandissement de rapport k : les longueurs sont multipliées par k, les aires par k², les volumes par k³. Doubler les dimensions d’une boîte multiplie son volume par 8.']}],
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
 {q:'Dans l’espace, deux droites qui ne se coupent pas sont :',ok:'parallèles ou non coplanaires',no:[['toujours parallèles','Dans un cube, (AB) et (CG) ne se coupent pas et ne sont pas parallèles.'],['toujours non coplanaires','Deux arêtes opposées d’une face sont parallèles.'],['perpendiculaires','Deux droites perpendiculaires se coupent.']],ex:'Dans le plan, il n’y a que le parallélisme. Dans l’espace s’ajoute un troisième cas : deux droites qui ne sont dans aucun plan commun.'},
 {q:'Dans le cube ABCDEFGH (ABCD en bas, EFGH en haut, (AE) verticale), (AB) et (HG) sont :',ok:'parallèles',no:[['non coplanaires','Elles sont toutes les deux dans le plan ABGH.'],['sécantes','Ce sont deux côtés opposés du rectangle ABGH : elles ne se coupent pas.'],['orthogonales','(AB) et (HG) ont la même direction.']],ex:'ABGH est un rectangle qui traverse le cube : (AB) et (HG) en sont deux côtés opposés.'},
 {q:'Dans ce cube, (AB) et (CG) sont :',p:1,ok:'non coplanaires',no:[['parallèles','(CG) est verticale, (AB) horizontale : elles n’ont pas la même direction.'],['sécantes','(CG) passe par C, qui n’est pas sur (AB), et elle monte à la verticale.'],['dans la face ABCD','G n’est pas dans la face ABCD.']],ex:'Elles ne se coupent pas et ne sont pas parallèles : aucun plan ne les contient toutes les deux.'},
 {q:'Une droite est orthogonale à un plan dès qu’elle est orthogonale à :',p:1,ok:'deux droites sécantes de ce plan',no:[['une droite de ce plan','Un crayon peut être orthogonal à une règle posée sur la table tout en étant penché.'],['deux droites parallèles de ce plan','Deux droites parallèles n’indiquent qu’une seule direction.'],['une droite d’un autre plan','Cela ne dit rien du plan considéré.']],ex:'Il faut deux témoins qui se coupent : la droite est alors orthogonale à toutes les droites du plan.'},
 {q:'(AE) est orthogonale au plan (ABC). Elle est donc orthogonale :',ok:'à toutes les droites de ce plan',no:[['seulement à (AB) et à (AD)','Orthogonale au plan, elle l’est à toutes ses droites, même (BD).'],['seulement aux droites qui passent par A','Orthogonal ne veut pas dire sécant : (AE) est orthogonale à (BC).'],['à aucune droite de ce plan','C’est la définition même : elle est orthogonale à toutes.']],ex:'Dans l’espace, deux droites peuvent être orthogonales sans se couper, comme (AE) et (BC).'},
 {q:'Deux plans P et Q se coupent selon Δ. (d) ⊂ P et (d′) ⊂ Q sont parallèles. Alors :',ok:'Δ est parallèle à (d) et à (d′)',no:[['Δ est perpendiculaire à (d)','Le faîte du toit est parallèle aux droites tracées sur les pans.'],['P et Q sont parallèles','Ils sont sécants, selon Δ.'],['on ne peut rien dire de Δ','C’est exactement ce que dit le théorème du toit.']],ex:'Théorème du toit : l’intersection des deux pans est parallèle aux deux droites parallèles.'},
 {q:'Un plan P est parallèle à un plan Q s’il contient :',p:1,ok:'deux droites sécantes parallèles à Q',no:[['une droite parallèle à Q','Une seule ne suffit pas : P pourrait couper Q le long d’une droite parallèle à celle-ci.'],['deux droites parallèles entre elles et à Q','Deux droites parallèles ne donnent qu’une direction.'],['une droite orthogonale à Q','Alors P serait perpendiculaire à Q.']],ex:'Deux directions qui se coupent fixent un plan : si elles sont parallèles à Q, P est parallèle à Q.'},
 {q:'Le volume d’un cylindre de rayon 2 cm et de hauteur 5 cm vaut :',ok:'20π cm³',no:[['10π cm³','L’aire de base vaut π × 2² = 4π, pas 2π.'],['{{20π//3}} cm³','Le tiers, c’est pour le cône.'],['20 cm³','Il manque π : l’aire d’un disque vaut πr².']],ex:'V = aire de base × hauteur = π × 2² × 5 = 20π cm³.'},
 {q:'Une pyramide a une base carrée de côté 3 cm et une hauteur de 4 cm. Son volume vaut :',ok:'12 cm³',no:[['36 cm³','C’est le volume du pavé de même base et de même hauteur. La pyramide en occupe le tiers.'],['4 cm³','L’aire de base vaut 3² = 9, pas 3.'],['18 cm³','Pour une pyramide, on divise par 3, pas par 2.']],ex:'V = {{1//3}} × 9 × 4 = 12 cm³.'},
 {q:'Un cône a un rayon de base de 3 cm et une hauteur de 5 cm. Son volume vaut :',ok:'15π cm³',no:[['45π cm³','C’est le volume du cylindre : il manque le tiers.'],['5π cm³','π × 3² = 9π, pas 3π.'],['30π cm³','On prend {{1//3}} du cylindre, pas {{2//3}}.']],ex:'V = {{1//3}} × π × 3² × 5 = 15π cm³.'},
 {q:'On double toutes les dimensions d’un cube. Son volume est multiplié par :',p:1,ok:'8',no:[['2','Les longueurs sont multipliées par 2, mais un volume est le produit de trois longueurs.'],['4','4 = 2² : c’est le facteur des aires.'],['6','Un cube a 6 faces, mais ce n’est pas le facteur.']],ex:'Volume × 2³ = 8 : par exemple, un cube d’arête 1 a pour volume 1, un cube d’arête 2 a pour volume 8.'},
 {q:'Dans le cube, la droite (EG) et le plan (ABC) sont :',ok:'parallèles',no:[['sécants','(EG) est dans la face du dessus, toujours à la même hauteur.'],['perpendiculaires','(EG) est horizontale, comme le plan (ABC).'],['confondus','E et G sont en haut, pas dans le plan du bas.']],ex:'(EG) est parallèle à (AC), qui est dans le plan (ABC) : elle est donc parallèle à ce plan.'}],
exos:[
 {t:'Positions relatives dans un cube',e:'ABCDEFGH est un cube : ABCD en bas, EFGH en haut, (AE) verticale.',q:['1. Donner la position relative de (AB) et (DC), de (AB) et (FG), de (EH) et (BC).','2. Justifier que (AE) est orthogonale au plan (ABC).','3. En déduire que (AE) ⊥ (BD).'],ind:'Pour l’orthogonalité à un plan, cherche deux droites sécantes de ce plan.',cor:[['(AB) ∥ (DC)','Côtés opposés du carré ABCD.'],['(AB) et (FG) sont non coplanaires','(FG) est parallèle à (BC) : elle n’a pas la direction de (AB) et elle ne la coupe pas.'],['(EH) ∥ (BC)','(EH) ∥ (AD) et (AD) ∥ (BC).'],['(AE) ⊥ (AB) et (AE) ⊥ (AD)','Les faces sont des carrés.'],['(AB) et (AD) se coupent en A dans (ABC) : (AE) ⊥ (ABC)','Deux droites sécantes du plan suffisent.'],['(BD) ⊂ (ABC), donc (AE) ⊥ (BD)','Une droite orthogonale à un plan l’est à toutes ses droites.']],pi:'(AE) et (BD) ne se coupent pas, et pourtant elles sont orthogonales : dans l’espace, orthogonal ne veut pas dire sécant.'},
 {t:'Volumes',e:'Une boîte est un cylindre de rayon 3 cm et de hauteur 10 cm. On y place un cône de même base et de même hauteur.',q:['1. Calculer le volume du cylindre.','2. Calculer le volume du cône.','3. Quel volume reste-t-il autour du cône ? Donner une valeur approchée au cm³.'],ind:'Le cône a la même base et la même hauteur que le cylindre.',cor:[['V_{cylindre} = π × 3² × 10 = 90π cm³','Aire de base × hauteur.'],['V_{cône} = {{1//3}} × 90π = 30π cm³','Même base, même hauteur : le cône occupe le tiers.'],['V_{reste} = 90π − 30π = 60π cm³','On garde π jusqu’au bout pour rester exact.'],['60π ≈ 188 cm³','On arrondit seulement à la fin.']],pi:'Arrondir π trop tôt fausse le résultat : garde les valeurs exactes jusqu’à la dernière ligne.'},
 {t:'Pyramide dans un cube',e:'ABCDEFGH est un cube d’arête 6 cm. On considère la pyramide de sommet E et de base ABCD.',q:['1. Quelle est sa hauteur ?','2. Calculer son volume.','3. Quelle fraction du cube occupe-t-elle ?'],ind:'La hauteur est la distance du sommet au plan de la base, mesurée perpendiculairement à ce plan.',cor:[['La hauteur est [AE], de longueur 6 cm','(AE) est orthogonale au plan de la base (ABC).'],['V = {{1//3}} × 36 × 6 = 72 cm³','Aire de base 6² = 36.'],['V_{cube} = 6³ = 216 cm³, et {{72//216}} = {{1//3}}','Trois pyramides de ce type remplissent le cube.']],pi:'La hauteur ne tombe pas forcément au centre de la base : ici, le sommet E est au-dessus du coin A.'}]
},

stat:{
idee:'La moyenne dit **où se trouve le centre** d’une série. L’écart-type dit **à quel point les valeurs s’en écartent**.',
blocs:[
{t:'Le vocabulaire',p:[
 'On étudie une **population**, par exemple les 40 élèves d’une classe. Chaque élève est un **individu**. On observe sur chacun un **caractère** : la note en maths, la taille, ou le quartier d’habitation. Un caractère est **quantitatif** s’il se mesure par un nombre, **qualitatif** sinon. Un caractère quantitatif est **discret** s’il prend des valeurs isolées, comme le nombre de frères, et **continu** s’il peut prendre toutes les valeurs d’un intervalle, comme la taille : on regroupe alors les valeurs en **classes**.',
 'L’**effectif** n_{i} d’une valeur est le nombre d’individus qui la prennent ; l’effectif total est N. La **fréquence** f_{i} = {{n_{i}//N}} est la proportion d’individus, entre 0 et 1 : la somme des fréquences vaut 1. Les **effectifs cumulés croissants** comptent les individus dont la valeur est inférieure ou égale à x_{i}.']},
{t:'Même moyenne, classes très différentes',w:'stat',p:[
 'Deux classes ont 11 de moyenne. Dans la première, tout le monde a entre 10 et 12. Dans la seconde, certains ont 3 et d’autres 19. La moyenne est la même, mais les classes ne se ressemblent pas du tout.',
 'Fais varier l’étalement des notes : la moyenne ne bouge pas, mais l’écart-type grandit. C’est lui qui mesure la dispersion.']},
{t:'Calculer une moyenne pondérée',ol:[
 'Notes x_{i} : 8, 10, 12, 15, avec les effectifs n_{i} : 3, 5, 8, 4. N = 20.',
 'Somme des n_{i}x_{i} : 24 + 50 + 96 + 60 = 230. Moyenne : x̄ = {{230//20}} = 11,5.',
 'Avec les fréquences : x̄ = f_{1}x_{1} + f_{2}x_{2} + … Ici, 0,15 × 8 + 0,25 × 10 + 0,4 × 12 + 0,2 × 15 = 11,5.',
 'Pour des classes, on remplace chaque classe par son centre. Tailles [150 ; 160[, [160 ; 170[, [170 ; 180[, d’effectifs 4, 10 et 6 : x̄ = {{4 × 155 + 10 × 165 + 6 × 175//20}} = {{3 320//20}} = 166 cm.',
 'Le résultat avec des classes est une estimation : on ne connaît pas les tailles exactes.']},
{t:'La variance : la moyenne des écarts au carré',p:[
 'On voudrait faire la moyenne des écarts à la moyenne. Problème : les écarts positifs et négatifs s’annulent, et leur somme vaut toujours 0. On les élève donc au carré avant d’en faire la moyenne : c’est la variance V.',
 'La variance est en « points au carré ». Pour revenir à l’unité des notes, on prend sa racine : c’est l’écart-type σ = √V.'],ol:[
 'Notes 8, 10, 12, 14 : la moyenne vaut 11.',
 'Écarts à 11 : −3, −1, 1, 3. Leur somme est nulle.',
 'Carrés : 9, 1, 1, 9. Leur moyenne est V = {{20//4}} = 5.',
 'σ = √5 ≈ 2,24 : en général, une note s’écarte d’environ 2 points de la moyenne.']},
{t:'Une autre formule pour la variance',p:[
 'Développer les carrés donne une formule souvent plus rapide : V = {{n_{1}x_{1}² + n_{2}x_{2}² + … + n_{p}x_{p}²//N}} − x̄². C’est la moyenne des carrés moins le carré de la moyenne.'],ol:[
 'Notes 8, 10, 12, 14 : moyenne 11.',
 'Carrés : 64, 100, 144, 196. Leur moyenne : {{504//4}} = 126.',
 'V = 126 − 11² = 126 − 121 = 5, comme avec les écarts.',
 'σ = √5 ≈ 2,24 points. Une variance n’est jamais négative : si tu trouves V < 0, il y a une erreur de calcul.']},
{t:'La médiane ne se laisse pas impressionner',p:[
 'La médiane coupe la série rangée en deux moitiés de même effectif. Si le meilleur élève passe de 15 à 20, la moyenne augmente, mais la médiane ne bouge pas : elle ne dépend que du milieu de la série.',
 'Pour un effectif pair, on prend en général le milieu des deux valeurs centrales. Et on range toujours la série avant de chercher la médiane.']},
{t:'Quartiles et diagramme en boîte',p:[
 'Le **premier quartile** Q_{1} est la plus petite valeur de la série ordonnée telle qu’au moins 25 % des valeurs lui soient inférieures ou égales. Le **troisième quartile** Q_{3} est défini de même avec 75 %. Entre Q_{1} et Q_{3} se trouve la moitié centrale de la série ; l’**écart interquartile** Q_{3} − Q_{1} mesure sa dispersion, sans être gêné par les valeurs extrêmes.',
 'Le **diagramme en boîte** résume tout : une boîte de Q_{1} à Q_{3}, coupée par la médiane, et deux moustaches jusqu’au minimum et au maximum. Pour un caractère continu, on lit la médiane sur la courbe des effectifs cumulés croissants : c’est l’abscisse du point d’ordonnée {{N//2}}.']}],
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
 {q:'Les notes 6, 10 et 14 ont pour coefficients 1, 2 et 1. La moyenne vaut :',ok:'10',no:[['40','40 est la somme des n_{i}x_{i} : il faut la diviser par l’effectif total.'],['{{40//3}}','On divise par la somme des coefficients, 1 + 2 + 1 = 4, pas par le nombre de notes.'],['30','Les coefficients ont été oubliés : 6 + 10 + 14 = 30.']],ex:'{{1 × 6 + 2 × 10 + 1 × 14//1 + 2 + 1}} = {{40//4}} = 10.'},
 {q:'La médiane de la série 7, 3, 12, 9, 5 vaut :',p:1,ok:'7',no:[['12','On range d’abord la série : 3, 5, 7, 9, 12.'],['7,2','C’est la moyenne, {{36//5}}, pas la médiane.'],['9','Rangée, la série est 3, 5, 7, 9, 12 : la valeur du milieu est 7.']],ex:'5 valeurs rangées : la 3e, 7, en laisse deux de chaque côté.'},
 {q:'La médiane de la série rangée 4, 6, 9, 11, 13, 20 vaut :',ok:'10',no:[['9','L’effectif est pair : on prend le milieu des deux valeurs centrales, 9 et 11.'],['10,5','C’est la moyenne, {{63//6}} = 10,5.'],['11','Il y a deux valeurs centrales, 9 et 11.']],ex:'Effectif pair : médiane = {{9 + 11//2}} = 10.'},
 {q:'Dans une classe, la meilleure note passe de 15 à 20. Alors :',ok:'la moyenne augmente, la médiane ne change pas',no:[['la moyenne et la médiane augmentent','La médiane ne dépend que du milieu de la série rangée.'],['rien ne change','La somme des notes augmente, donc la moyenne aussi.'],['la médiane augmente, la moyenne ne change pas','C’est l’inverse.']],ex:'La médiane ne se laisse pas impressionner par une valeur extrême, la moyenne si.'},
 {q:'La variance d’une série, c’est :',ok:'la moyenne des carrés des écarts à la moyenne',no:[['la moyenne des écarts à la moyenne','Cette moyenne vaut toujours 0 : les écarts positifs et négatifs s’annulent.'],['l’écart entre la plus grande et la plus petite valeur','C’est l’étendue.'],['la racine carrée de l’écart-type','C’est l’inverse : σ = √V.']],ex:'On élève les écarts au carré pour qu’ils ne s’annulent plus, puis on en fait la moyenne.'},
 {q:'Notes 8, 10, 12, 14 : la moyenne vaut 11 et la variance 5. L’écart-type vaut :',p:1,ok:'√5 ≈ 2,24',no:[['25','On prend la racine de V, pas son carré.'],['2,5','√5 ≈ 2,24, pas 5 ÷ 2.'],['5','5 est la variance, en points au carré.']],ex:'σ = √V = √5 ≈ 2,24 : une note s’écarte en général d’environ 2 points de la moyenne.'},
 {q:'Des notes sont exprimées en points. Leur variance s’exprime en :',ok:'points au carré',no:[['points','C’est l’écart-type qui s’exprime en points.'],['pourcentage','La variance n’est pas une proportion.'],['points divisés par l’effectif','On divise bien par l’effectif, mais ce n’est pas une unité.']],ex:'On fait la moyenne de carrés d’écarts : l’unité est élevée au carré. D’où σ = √V pour revenir aux points.'},
 {q:'Série A : 10, 10, 10. Série B : 5, 10, 15. Laquelle a le plus grand écart-type ?',ok:'la série B',no:[['la série A','Les notes de A sont toutes égales : son écart-type vaut 0.'],['elles ont le même','Même moyenne, 10, mais B est bien plus étalée.'],['on ne peut pas savoir sans calcul','Pas besoin de calcul : B est plus dispersée.']],ex:'Même moyenne, dispersions différentes : c’est l’écart-type qui fait la différence.'},
 {q:'La variance V est aussi égale à :',ok:'la moyenne des carrés moins le carré de la moyenne',no:[['le carré de la moyenne moins la moyenne des carrés','C’est l’opposé : V serait négative.'],['la moyenne des carrés','Il faut retirer le carré de la moyenne.'],['le carré de la moyenne','Pour 10, 10, 10, cela donnerait 100, alors que V = 0.']],ex:'Pour 8, 10, 12, 14 : moyenne des carrés {{64 + 100 + 144 + 196//4}} = 126, moins 11² = 121 : V = 5.'},
 {q:'Pour une série regroupée en classes comme [10 ; 14[, on calcule la moyenne avec :',ok:'les centres des classes',no:[['la borne inférieure de chaque classe','On sous-estimerait la moyenne. On prend le milieu, 12 pour [10 ; 14[.'],['la largeur des classes','La largeur ne dit rien des valeurs.'],['les effectifs seulement','Il faut aussi une valeur qui représente chaque classe.']],ex:'Chaque classe est représentée par son centre {{a + b//2}}, que l’on pondère par l’effectif.'},
 {q:'La note 10 apparaît 3 fois et la note 14 une fois. La moyenne vaut :',ok:'11',no:[['12','On ne fait pas la moyenne de 10 et de 14 : la note 10 compte 3 fois.'],['44','C’est la somme 3 × 10 + 14 : il faut diviser par N = 4.'],['22','On divise par l’effectif total, 4, pas par 2.']],ex:'{{3 × 10 + 1 × 14//4}} = {{44//4}} = 11.'},
 {q:'On ajoute 2 points à toutes les notes. Alors :',p:1,ok:'la moyenne augmente de 2, l’écart-type ne change pas',no:[['la moyenne et l’écart-type augmentent de 2','Les écarts à la moyenne ne changent pas : toute la série glisse de 2.'],['la moyenne ne change pas','Chaque note augmente de 2 : la moyenne aussi.'],['l’écart-type double','C’est en multipliant les notes par 2 qu’on double l’écart-type.']],ex:'Toutes les notes et la moyenne glissent ensemble : les écarts, donc la dispersion, restent les mêmes.'}],
exos:[
 {t:'Moyenne, médiane, écart-type',e:'Notes d’un groupe : 6, 8, 10, 10, 16.',q:['1. Calculer la moyenne.','2. Donner la médiane.','3. Calculer la variance et l’écart-type.'],ind:'Calcule les écarts à la moyenne et vérifie que leur somme est nulle.',cor:[['Moyenne : {{6 + 8 + 10 + 10 + 16//5}} = {{50//5}} = 10','Somme des notes divisée par l’effectif.'],['Médiane : 10','Série rangée de 5 valeurs : la 3e est au milieu.'],['Écarts : −4, −2, 0, 0, 6','Chaque note moins 10. Leur somme est nulle : c’est un contrôle.'],['V = {{16 + 4 + 0 + 0 + 36//5}} = {{56//5}} = 11,2','Moyenne des carrés des écarts.'],['σ = √11,2 ≈ 3,35','En points : une note s’écarte en général d’environ 3 points de la moyenne.']],pi:'La somme des écarts à la moyenne vaut toujours 0 : si tu ne trouves pas 0, il y a une erreur.'},
 {t:'Série en classes',e:'Temps de trajet de 20 élèves, en minutes : 4 élèves dans [0 ; 10[, 10 dans [10 ; 20[, 6 dans [20 ; 30[.',q:['1. Donner le centre de chaque classe.','2. Calculer le temps moyen.','3. Dans quelle classe se trouve la médiane ?'],ind:'Remplace chaque classe par son centre.',cor:[['Centres : 5, 15 et 25','Le milieu de [a ; b[ est {{a + b//2}}.'],['4 × 5 + 10 × 15 + 6 × 25 = 20 + 150 + 150 = 320','On pondère chaque centre par son effectif.'],['Moyenne : {{320//20}} = 16 min','On divise par l’effectif total.'],['Effectifs cumulés : 4, 14, 20','Les 10e et 11e valeurs sont dans la deuxième classe.'],['La médiane est dans [10 ; 20[','La moitié de l’effectif, 10, est atteinte dans cette classe.']],pi:'On divise par l’effectif total, 20, pas par le nombre de classes, 3.'},
 {t:'Comparer deux séries',e:'Awa a eu 11, 12 et 13. Moussa a eu 4, 12 et 20.',q:['1. Calculer les deux moyennes.','2. Calculer les deux écarts-types.','3. Quelles notes sont les plus régulières ?'],ind:'Même moyenne : c’est l’écart-type qui fait la différence.',cor:[['Les deux moyennes valent 12','{{36//3}} = 12 dans les deux cas.'],['Awa : V = {{1 + 0 + 1//3}} = {{2//3}}, σ ≈ 0,82','Écarts −1, 0 et 1.'],['Moussa : V = {{64 + 0 + 64//3}} = {{128//3}}, σ ≈ 6,53','Écarts −8, 0 et 8.'],['Les notes d’Awa sont les plus régulières','Même moyenne, mais un écart-type bien plus petit.']],pi:'Une même moyenne ne veut pas dire des résultats semblables : regarde toujours la dispersion.'}]
},
eq1:{
idee:'Résoudre une équation, c’est chercher où deux courbes se croisent. **Élever au carré** ou **changer d’inconnue** simplifie le calcul, à condition de vérifier qu’on n’a rien ajouté ni perdu.',
blocs:[
{t:'Élever au carré peut inventer des solutions',w:'irra',p:[
 'Pour se débarrasser d’une racine, on élève les deux membres au carré. Mais deux nombres opposés ont le même carré : 2² = (−2)² = 4. Élever au carré, c’est donc mélanger l’équation A = B avec l’équation A = −B.',
 'Compare les deux dessins. L’équation √(x + 6) = x a une seule solution. Après élévation au carré, x + 6 = x² en a deux : la solution −2 est un **intrus**, ajouté par le calcul.'],ol:[
 '√A = B équivaut à B ≥ 0 et A = B² : la condition B ≥ 0 chasse les intrus.',
 '√A ≤ B équivaut à A ≥ 0, B ≥ 0 et A ≤ B².',
 '√A ≥ B : si B < 0, il suffit que A ≥ 0. Si B ≥ 0, on élève au carré : A ≥ B².']},
{t:'La méthode sûre pour √A = B',ol:[
 'Résoudre √(x + 6) = x. On écrit les conditions : x + 6 ≥ 0 pour que la racine existe, et x ≥ 0, car une racine est positive.',
 'On élève au carré : x + 6 = x², soit x² − x − 6 = 0.',
 'Δ = 25 : x = 3 ou x = −2.',
 'On garde seulement les solutions qui vérifient x ≥ 0 : S = {3}.',
 'Vérification : √(3 + 6) = 3. Avec x = −2, on aurait √4 = 2 ≠ −2 : c’était une solution inventée par le carré.']},
{t:'Inéquations avec une racine',ol:[
 '√(x + 1) ≤ x − 1. Conditions : x + 1 ≥ 0 et x − 1 ≥ 0, soit x ≥ 1. On peut alors élever au carré : x + 1 ≤ x² − 2x + 1.',
 'x² − 3x ≥ 0, soit x(x − 3) ≥ 0 : x ≤ 0 ou x ≥ 3. Avec x ≥ 1 : S = [3 ; +∞[.',
 '√(x + 1) ≥ x − 1. Premier cas, x − 1 < 0 : l’inégalité est vraie dès que la racine existe, soit −1 ≤ x < 1.',
 'Second cas, x ≥ 1 : on élève au carré, x² − 3x ≤ 0, soit 1 ≤ x ≤ 3.',
 'Réunion des deux cas : S = [−1 ; 3].']},
{t:'Changer d’inconnue : l’équation bicarrée',fig:'bicar',p:[
 'x⁴ − 5x² + 4 = 0 fait peur, car elle est de degré 4. Mais x⁴ = (x²)² : en posant X = x², elle devient X² − 5X + 4 = 0, une équation du second degré.',
 'On trouve X = 1 ou X = 4. On revient ensuite à x : x² = 1 donne x = −1 ou 1, et x² = 4 donne x = −2 ou 2. Une valeur de X négative serait rejetée, car un carré n’est jamais négatif.']},
{t:'Deux nombres dont on connaît la somme et le produit',p:[
 'Si x et y ont pour somme S et pour produit P, alors (X − x)(X − y) = X² − (x + y)X + xy = X² − SX + P. Ce trinôme s’annule en x et en y : ce sont ses deux racines.',
 'Exemple : deux nombres de somme 7 et de produit 12 sont les racines de X² − 7X + 12 = 0, c’est-à-dire 3 et 4. Si le discriminant est négatif, aucun couple de réels ne convient.']},
{t:'Systèmes de deux équations',p:[
 'Pour un système ax + by = c et a′x + b′y = c′, on calcule le **déterminant** D = ab′ − a′b. Si D ≠ 0, il y a une solution unique : x = {{cb′ − c′b//D}} et y = {{ac′ − a′c//D}}. Si D = 0, il n’y a aucune solution ou une infinité.'],ol:[
 '2x + 3y = 8 et x − y = −1.',
 'D = 2 × (−1) − 1 × 3 = −5.',
 'x = {{8 × (−1) − (−1) × 3//−5}} = {{−5//−5}} = 1 et y = {{2 × (−1) − 1 × 8//−5}} = {{−10//−5}} = 2.',
 'Vérification : 2 + 6 = 8 et 1 − 2 = −1. On peut aussi procéder par substitution : x = y − 1, puis on remplace dans la première équation.']},
{t:'Le pivot de Gauss : un escalier de zéros',fig:'pivot',p:[
 'Un système de trois équations à trois inconnues se résout en faisant apparaître des zéros. On garde la première ligne, et on s’en sert pour éliminer x des deux autres. On élimine ensuite y de la troisième.',
 'Le système devient **triangulaire** : la dernière ligne ne contient plus que z. On la résout, puis on remonte l’escalier en remplaçant à chaque marche.']},
{t:'Le pivot de Gauss, sur un exemple',ol:[
 'x + y + z = 6 (L_{1}) ; 2x − y + z = 3 (L_{2}) ; x + 2y − z = 2 (L_{3}).',
 'On élimine x : L_{2} − 2L_{1} donne −3y − z = −9 ; L_{3} − L_{1} donne y − 2z = −4.',
 'On élimine y : 3 × (y − 2z) + (−3y − z) = 3 × (−4) + (−9), soit −7z = −21 et z = 3.',
 'On remonte : y − 6 = −4, donc y = 2 ; puis x = 6 − 2 − 3 = 1.',
 'Vérification dans L_{2} : 2 − 2 + 3 = 3. Si une ligne devient 0 = 5, le système n’a pas de solution ; si elle devient 0 = 0, il en a une infinité.']}],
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
 {q:'Pour résoudre √(x + 6) = x, on écrit :',p:1,ok:'x ≥ 0 et x + 6 = x²',no:[['x + 6 = x², sans condition','Élever au carré ajoute les solutions de √(x + 6) = −x : x = −2 serait un intrus.'],['x ≥ 0 et x + 6 = x','On élève les deux membres au carré : x² à droite.'],['x ≥ 0 et √x + √6 = x','La racine ne se coupe pas sur une somme.']],ex:'√A = B équivaut à B ≥ 0 et A = B² : la condition chasse les solutions ajoutées par le carré.'},
 {q:'Les solutions de √(x + 6) = x sont :',p:1,ok:'3',no:[['−2 et 3','−2 donne √4 = 2 ≠ −2 : la condition x ≥ 0 le rejette.'],['−2','√(−2 + 6) = 2, et 2 ≠ −2.'],['aucune','3 convient : √9 = 3.']],ex:'x² − x − 6 = 0 donne x = 3 ou x = −2. Seul 3 vérifie x ≥ 0.'},
 {q:'L’équation √(x − 1) = −2 a pour solutions :',ok:'aucune',no:[['5','√(5 − 1) = 2, pas −2.'],['−3','x − 1 = −4 < 0 : la racine n’existe pas.'],['5 et −3','Une racine n’est jamais négative.']],ex:'Une racine carrée est toujours positive ou nulle : elle ne peut pas valoir −2.'},
 {q:'√A ≤ B équivaut à :',ok:'A ≥ 0, B ≥ 0 et A ≤ B²',no:[['A ≤ B²','Il faut aussi que la racine existe (A ≥ 0) et que B soit positif.'],['A ≥ 0 et A ≤ B²','Si B < 0, aucune racine n’est inférieure à B : il faut B ≥ 0.'],['B ≥ 0 et A ≤ B²','Il faut A ≥ 0 pour que √A existe.']],ex:'Trois conditions : la racine existe, B est positif, et on peut alors élever au carré sans changer le sens.'},
 {q:'Les solutions de √(x + 3) ≥ −1 sont :',p:1,ok:'x ≥ −3',no:[['x ≥ −2','On n’élève pas au carré quand B < 0 : il suffit que la racine existe.'],['aucune','Une racine est toujours ≥ 0, donc ≥ −1 dès qu’elle existe.'],['tous les réels','Il faut x + 3 ≥ 0 pour que la racine existe.']],ex:'B = −1 < 0 : l’inéquation est vraie dès que √(x + 3) existe, soit x ≥ −3.'},
 {q:'Pour résoudre x⁴ − 5x² + 4 = 0, on pose :',ok:'X = x²',no:[['X = x⁴','On veut une équation du second degré en X : x⁴ = (x²)² = X².'],['X = √x','x⁴ ne s’écrit pas simplement avec √x.'],['X = 2x','(2x)² = 4x², pas x⁴.']],ex:'Avec X = x², l’équation devient X² − 5X + 4 = 0, du second degré.'},
 {q:'L’équation x⁴ − 5x² + 4 = 0 a :',p:1,ok:'4 solutions',no:[['2 solutions, 1 et 4','1 et 4 sont les valeurs de X = x². Chacune donne deux valeurs de x.'],['aucune solution','X = 1 et X = 4 sont positifs : ils donnent des solutions.'],['3 solutions','x² = 1 et x² = 4 donnent ±1 et ±2.']],ex:'X = 1 ou X = 4, puis x² = 1 ou x² = 4 : x ∈ {−2 ; −1 ; 1 ; 2}.'},
 {q:'x⁴ + 3x² − 4 = 0. Avec X = x², on trouve X = 1 ou X = −4. Les solutions en x sont :',ok:'−1 et 1',no:[['−2, −1, 1 et 2','x² = −4 est impossible : un carré n’est jamais négatif.'],['1 et −4','Ce sont les valeurs de X, pas de x.'],['1 seulement','x² = 1 donne aussi x = −1.']],ex:'X = −4 est rejeté. x² = 1 donne x = −1 ou x = 1.'},
 {q:'Deux nombres ont pour somme 1 et pour produit −6. Ce sont :',ok:'3 et −2',no:[['−3 et 2','Leur somme vaut −1, pas 1.'],['2 et 3','Leur produit vaut 6, pas −6.'],['1 et −6','Leur somme vaut −5.']],ex:'Ils sont racines de X² − X − 6 = 0 : Δ = 25, X = 3 ou X = −2.'},
 {q:'Deux réels de somme 2 et de produit 5 :',ok:'n’existent pas',no:[['sont 1 et 1','1 × 1 = 1, pas 5.'],['sont −1 et 3','Leur produit vaut −3.'],['sont 1 + √5 et 1 − √5','Leur produit vaut 1 − 5 = −4.']],ex:'X² − 2X + 5 = 0 a pour discriminant 4 − 20 = −16 < 0 : aucun couple de réels ne convient.'},
 {q:'Le système x + y + z = 6, y + z = 5, z = 3 a pour solution :',ok:'(1 ; 2 ; 3)',no:[['(3 ; 2 ; 1)','On remonte l’escalier : z = 3, puis y = 2, puis x = 1.'],['(1 ; 5 ; 3)','y + z = 5 avec z = 3 donne y = 2.'],['(6 ; 5 ; 3)','Ce sont les seconds membres, pas les inconnues.']],ex:'Système triangulaire : z = 3, y = 5 − 3 = 2, x = 6 − 2 − 3 = 1.'},
 {q:'L1 : x + y + z = 6 et L2 : 2x + y − z = 1. Pour éliminer x de L2, on remplace L2 par :',ok:'L2 − 2L1',no:[['L2 + 2L1','2x + 2x = 4x : x ne disparaît pas.'],['L2 − L1','2x − x = x : il reste un x.'],['2L2 − L1','4x − x = 3x : x reste.']],ex:'2x − 2 × x = 0 : la nouvelle ligne est −y − 3z = −11.'}],
exos:[
 {t:'Équation irrationnelle',e:'Résoudre √(2x + 3) = x.',q:['1. Écrire la condition sur x.','2. Élever au carré et résoudre.','3. Conclure.'],ind:'√A = B équivaut à B ≥ 0 et A = B².',cor:[['x ≥ 0','Une racine est positive : le membre de droite doit l’être aussi.'],['2x + 3 = x², soit x² − 2x − 3 = 0','On élève les deux membres au carré.'],['Δ = 4 + 12 = 16 : x = 3 ou x = −1','x = {{2 ± 4//2}}.'],['−1 ne vérifie pas x ≥ 0 : S = {3}','Contrôle : √9 = 3.']],pi:'Sans la condition x ≥ 0, on garderait −1, alors que √1 = 1 ≠ −1.'},
 {t:'Équation bicarrée',e:'Résoudre 2x⁴ − 7x² − 4 = 0.',q:['1. Poser X = x² et écrire l’équation en X.','2. Résoudre en X.','3. Revenir à x.'],ind:'Après le changement d’inconnue, ne garde que les X positifs.',cor:[['2X² − 7X − 4 = 0, avec X ≥ 0','x⁴ = (x²)² = X².'],['Δ = 49 + 32 = 81 = 9²','a = 2, b = −7, c = −4.'],['X = {{7 + 9//4}} = 4 ou X = {{7 − 9//4}} = −{{1//2}}','X = {{−b ± √Δ//2a}}.'],['X = −{{1//2}} est rejeté','Un carré n’est jamais négatif.'],['x² = 4 : S = {−2 ; 2}','Deux solutions opposées.']],pi:'N’oublie pas la solution négative : x² = 4 donne x = 2 et x = −2.'},
 {t:'Pivot de Gauss',e:'Résoudre le système : x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2.',q:['1. Éliminer x des deux dernières lignes.','2. Éliminer y de la dernière ligne.','3. Remonter le système.'],ind:'Garde la première ligne et sers-t’en pour faire disparaître x des deux autres.',cor:[['L2 ← L2 − 2L1 : −3y − z = −9','On élimine x avec la première ligne.'],['L3 ← L3 − L1 : y − 2z = −4','On élimine x de la troisième ligne.'],['L3 ← 3L3 + L2 : −7z = −21, donc z = 3','3y − 3y = 0 : y disparaît, le système est triangulaire.'],['−3y − 3 = −9, donc y = 2','On remonte l’escalier.'],['x = 6 − 2 − 3 = 1 : S = {(1 ; 2 ; 3)}','Contrôle : 2 − 2 + 3 = 3 et 1 + 4 − 3 = 2.']],pi:'Une erreur de signe dans une combinaison de lignes fausse tout : vérifie la solution dans les trois équations.'}]
},

fg1:{
idee:'Les fonctions se branchent comme une **chaîne de machines**, et une courbe se déplace en bloc quand on modifie la formule. Les symétries d’une courbe se vérifient par le calcul.',
blocs:[
{t:'La composée : deux machines à la suite',w:'compo',p:[
 '(g∘f)(x) = g(f(x)) : on applique d’abord f, puis g au résultat. On lit de droite à gauche, comme l’ordre des machines sur la chaîne.',
 'Compare les deux chaînes : en général, elles ne donnent pas le même résultat. Une chaîne se bloque si une machine reçoit un nombre qu’elle refuse : (g∘f)(x) existe seulement si x est dans D_{f} **et** f(x) est dans D_{g}.']},
{t:'Calculer une composée',ol:[
 'f(x) = x − 3 et g(x) = √x. (g∘f)(x) = g(x − 3) = √(x − 3) : elle existe si x − 3 ≥ 0, soit x ≥ 3.',
 '(f∘g)(x) = f(√x) = √x − 3 : elle existe si x ≥ 0. Les deux composées sont différentes, et leurs ensembles de définition aussi.',
 'f(x) = 2x + 1 et g(x) = x² : (g∘f)(x) = (2x + 1)², alors que (f∘g)(x) = 2x² + 1.',
 'Dans l’autre sens, on décompose : h(x) = √(x² + 1) est g(f(x)), avec f(x) = x² + 1, appliquée d’abord, et g(x) = √x, appliquée ensuite.']},
{t:'Le sens de variation d’une composée',p:[
 'Si f et g ont le même sens de variation, g∘f est croissante ; si elles ont des sens contraires, g∘f est décroissante. Comme pour les signes : deux « décroissantes » font une croissante.',
 'Exemple : h(x) = {{1//x² + 1}} sur [0 ; +∞[. La fonction x ↦ x² + 1 est croissante sur [0 ; +∞[, à valeurs dans [1 ; +∞[, et la fonction inverse est décroissante sur cet intervalle. Donc h est décroissante sur [0 ; +∞[.']},
{t:'Déplacer une courbe sans la déformer',w:'transl',p:[
 'Remplacer x par x − a décale la courbe de a vers la droite. Pourquoi vers la droite ? Pour que f(x − 2) prenne la valeur f(0), il faut x = 2 : tout arrive 2 unités plus tard.',
 'Ajouter b à f(x) monte chaque point de b. La courbe de x ↦ f(x − a) + b est donc l’image de celle de f par la **translation de vecteur** (a ; b).']},
{t:'Axe et centre de symétrie',fig:'symfg',p:[
 'La droite x = a est un axe de symétrie si deux points placés à égale distance de a, en a − h et en a + h, sont à la même hauteur. Avec x = a − h, on a 2a − x = a + h : la condition s’écrit f(2a − x) = f(x).',
 'Le point I(a ; b) est un centre de symétrie si les hauteurs de deux points symétriques ont pour moyenne b : {{f(2a − x) + f(x)//2}} = b, c’est-à-dire f(2a − x) + f(x) = 2b.']},
{t:'Démontrer une symétrie, sur deux exemples',ol:[
 'f(x) = x² − 4x + 1 : on veut montrer que x = 2 est un axe de symétrie. D_{f} = ℝ est symétrique par rapport à 2.',
 'f(4 − x) = (4 − x)² − 4(4 − x) + 1 = 16 − 8x + x² − 16 + 4x + 1 = x² − 4x + 1 = f(x). La droite x = 2 est bien un axe de symétrie.',
 'g(x) = x³ − 3x² + 2 : on veut montrer que I(1 ; 0) est un centre de symétrie. On pose x = 1 + h, et 2 − x = 1 − h.',
 'g(1 + h) = h³ − 3h et g(1 − h) = −h³ + 3h. Leur somme vaut 0 = 2 × 0 : I(1 ; 0) est bien un centre de symétrie.',
 'Poser x = a + h simplifie souvent les calculs : on compare f(a + h) et f(a − h).']},
{t:'Bijection : chaque sortie a une seule entrée',p:[
 'f est une bijection de I sur J si chaque nombre y de J est atteint une seule fois : l’équation f(x) = y a exactement une solution dans I.',
 'Sur le dessin, chaque droite horizontale d’ordonnée y dans J coupe la courbe en un seul point. La fonction carré n’est pas une bijection de ℝ sur [0 ; +∞[ : 4 est atteint en −2 et en 2. Sur [0 ; +∞[, elle le devient.']},
{t:'La fonction réciproque',p:[
 'Si f est une bijection de I sur J, chaque y de J a un seul antécédent x dans I. La fonction qui à y associe x s’appelle la **réciproque** de f, notée f^{−1} : y = f(x) équivaut à x = f^{−1}(y).',
 'Exemple : f(x) = 2x + 3 est une bijection de ℝ sur ℝ. y = 2x + 3 donne x = {{y − 3//2}}, donc f^{−1}(x) = {{x − 3//2}}. La fonction carré, restreinte à [0 ; +∞[, a pour réciproque la fonction racine carrée.',
 'Dans un repère orthonormé, les courbes de f et de f^{−1} sont symétriques par rapport à la droite d’équation y = x : on échange les rôles de x et de y.']}],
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
 {q:'f(x) = x + 1 et g(x) = x². (g∘f)(x) est égal à :',ok:'(x + 1)²',no:[['x² + 1','C’est (f∘g)(x) : on a appliqué g en premier.'],['x³ + x²','C’est le produit g(x) × f(x), pas une composée.'],['x² + x + 1','On remplace x par f(x) dans g : g(x + 1) = (x + 1)².']],ex:'(g∘f)(x) = g(f(x)) : on applique d’abord f, puis g au résultat.'},
 {q:'Avec les mêmes fonctions, (g∘f)(2) vaut :',ok:'9',no:[['5','C’est (f∘g)(2) = 2² + 1.'],['12','C’est g(2) × f(2) = 4 × 3.'],['7','C’est f(2) + g(2) : une composée enchaîne les machines.']],ex:'f(2) = 3, puis g(3) = 9.'},
 {q:'En général, g∘f et f∘g :',p:1,ok:'sont différentes',no:[['sont égales','Avec f(x) = x + 1 et g(x) = x² : (x + 1)² ≠ x² + 1.'],['ont le même ensemble de définition','Avec f(x) = x − 4 et g(x) = √x : √(x − 4) et √x − 4 n’ont pas le même.'],['sont définies sur ℝ','√ bloque les nombres négatifs.']],ex:'L’ordre des machines compte : on lit g∘f de droite à gauche.'},
 {q:'f(x) = x − 4 et g(x) = √x. (g∘f)(x) est défini pour :',p:1,ok:'x ≥ 4',no:[['x ≥ 0','C’est f(x) = x − 4 qui doit être positif, pas x.'],['tout réel x','√(x − 4) bloque pour x < 4.'],['x ≤ 4','x − 4 ≥ 0 donne x ≥ 4.']],ex:'(g∘f)(x) existe si x ∈ D_{f} et f(x) ∈ D_{g} : x − 4 ≥ 0.'},
 {q:'La courbe de x ↦ f(x − 3) + 1 s’obtient à partir de celle de f par la translation de vecteur :',p:1,ok:'(3 ; 1)',no:[['(−3 ; 1)','Remplacer x par x − 3 décale la courbe vers la droite.'],['(1 ; 3)','L’abscisse vient de x − 3, l’ordonnée du + 1.'],['(3 ; −1)','Ajouter 1 fait monter la courbe.']],ex:'f(x − 3) prend la valeur f(0) en x = 3 : tout arrive 3 unités plus tard. Le + 1 monte chaque point.'},
 {q:'x² + 4x + 5 = (x + 2)² + 1. Sa parabole est l’image de y = x² par la translation de vecteur :',ok:'(−2 ; 1)',no:[['(2 ; 1)','(x + 2)² = (x − (−2))² : le décalage se fait vers la gauche.'],['(−2 ; 5)','On lit la forme (x + 2)² + 1, pas le terme 5.'],['(4 ; 5)','On utilise la forme canonique, pas les coefficients.']],ex:'Le sommet passe de (0 ; 0) à (−2 ; 1).'},
 {q:'La droite x = a est un axe de symétrie de la courbe de f si :',ok:'f(2a − x) = f(x)',no:[['f(a − x) = f(x)','Le symétrique de x par rapport à a est 2a − x, pas a − x.'],['f(2a − x) = −f(x)','Cette condition décrit un centre de symétrie de la forme (a ; 0).'],['f(a) = 0','Cela ne dit rien de la symétrie.']],ex:'Deux points à égale distance de a, en x et en 2a − x, doivent être à la même hauteur.'},
 {q:'La courbe de f(x) = x² − 6x + 1 a pour axe de symétrie :',ok:'x = 3',no:[['x = −3','L’axe passe par le sommet, d’abscisse −{{b//2a}} = {{6//2}} = 3.'],['x = 6','On divise par 2a = 2.'],['y = 3','Un axe vertical s’écrit x = a.']],ex:'f(x) = (x − 3)² − 8 : la parabole est symétrique par rapport à la droite x = 3.'},
 {q:'I(a ; b) est centre de symétrie de la courbe de f si :',ok:'f(2a − x) + f(x) = 2b',no:[['f(2a − x) = f(x)','C’est la condition d’un axe de symétrie x = a.'],['f(2a − x) + f(x) = b','La moyenne des deux hauteurs vaut b : leur somme vaut 2b.'],['f(a) = b et f(0) = 0','Ce n’est pas la définition.']],ex:'Les hauteurs de deux points symétriques par rapport à I ont pour moyenne b.'},
 {q:'La courbe de f(x) = {{1//x}} a pour centre de symétrie :',ok:'l’origine O',no:[['le point (1 ; 1)','f(2 − x) + f(x) ne vaut pas 2 : pour x = 3, −1 + {{1//3}} ≠ 2.'],['l’axe des ordonnées','Un centre de symétrie est un point, pas une droite.'],['aucun point','f est impaire : O est centre de symétrie.']],ex:'f(−x) = −f(x) : c’est la condition avec a = 0 et b = 0.'},
 {q:'La fonction carré est une bijection :',ok:'de [0 ; +∞[ sur [0 ; +∞[',no:[['de ℝ sur [0 ; +∞[','4 a deux antécédents, −2 et 2.'],['de ℝ sur ℝ','−1 n’a aucun antécédent.'],['de [0 ; +∞[ sur ℝ','Les nombres négatifs ne sont jamais atteints.']],ex:'Sur [0 ; +∞[, chaque y ≥ 0 a un seul antécédent, √y.'},
 {q:'f est une bijection de I sur J signifie :',ok:'chaque y de J a exactement un antécédent dans I',no:[['chaque x de I a une image','C’est vrai de toute fonction définie sur I.'],['f est croissante sur I','Une bijection peut être décroissante.'],['chaque y de J a au moins un antécédent','Il en faut exactement un : la fonction carré sur ℝ atteint 4 deux fois.']],ex:'Chaque droite horizontale d’ordonnée y dans J coupe la courbe en un seul point.'}],
exos:[
 {t:'Composées',e:'f(x) = 2x − 1 et g(x) = √x.',q:['1. Calculer (g∘f)(5) et (f∘g)(4).','2. Donner (g∘f)(x) et son ensemble de définition.','3. Donner (f∘g)(x).'],ind:'(g∘f)(x) = g(f(x)) : on lit de droite à gauche.',cor:[['(g∘f)(5) = g(9) = 3','On applique f, puis g : f(5) = 9.'],['(f∘g)(4) = f(2) = 3','On applique g, puis f : g(4) = 2.'],['(g∘f)(x) = √(2x − 1)','On remplace x par f(x) dans g.'],['Défini si 2x − 1 ≥ 0, soit x ≥ {{1//2}}','f(x) doit être dans D_{g} = [0 ; +∞[.'],['(f∘g)(x) = 2√x − 1, pour x ≥ 0','On remplace x par √x dans f.']],pi:'Les deux valeurs se ressemblent ici, mais √(2x − 1) et 2√x − 1 sont deux fonctions différentes.'},
 {t:'Axe de symétrie',e:'f(x) = x² − 4x + 7.',q:['1. Écrire f(x) sous la forme (x − a)² + b.','2. Montrer que la droite x = 2 est un axe de symétrie de la courbe.','3. Par quelle translation obtient-on cette courbe à partir de y = x² ?'],ind:'Avec a = 2, il faut vérifier que f(4 − x) = f(x).',cor:[['f(x) = (x − 2)² − 4 + 7 = (x − 2)² + 3','x² − 4x est le début de (x − 2)².'],['f(4 − x) = (4 − x − 2)² + 3 = (2 − x)² + 3','On calcule f(2a − x) avec a = 2.'],['(2 − x)² = (x − 2)², donc f(4 − x) = f(x)','Deux nombres opposés ont le même carré.'],['Translation de vecteur (2 ; 3)','f(x) = g(x − 2) + 3 avec g(x) = x².']],pi:'(x − 2)² décale vers la droite : le vecteur est (2 ; 3), pas (−2 ; 3).'},
 {t:'Centre de symétrie',e:'f(x) = {{x + 1//x − 1}}, définie pour x ≠ 1.',q:['1. Vérifier que D_{f} est symétrique par rapport à 1.','2. Calculer f(2 − x).','3. Montrer que I(1 ; 1) est centre de symétrie de la courbe.'],ind:'Avec a = 1 et b = 1, il faut montrer que f(2 − x) + f(x) = 2.',cor:[['Si x ≠ 1, alors 2 − x ≠ 1','ℝ privé de 1 est symétrique par rapport à 1.'],['f(2 − x) = {{3 − x//1 − x}} = {{x − 3//x − 1}}','On multiplie en haut et en bas par −1.'],['f(2 − x) + f(x) = {{x − 3 + x + 1//x − 1}} = {{2x − 2//x − 1}}','Même dénominateur : on additionne les numérateurs.'],['{{2(x − 1)//x − 1}} = 2','C’est 2b avec b = 1 : I(1 ; 1) est centre de symétrie.']],pi:'Vérifie d’abord l’ensemble de définition : s’il n’est pas symétrique par rapport à a, il n’y a pas de centre de symétrie.'}]
},

bar1:{
idee:'Le barycentre est le **point d’équilibre** de plusieurs points lestés de poids. Plus un poids est grand, plus il attire ce point.',
blocs:[
{t:'D’abord, deux points',p:[
 'Si a + b ≠ 0, le barycentre G de (A, a) et (B, b) vérifie a[[GA]] + b[[GB]] = [[0]]. En introduisant A par Chasles, on obtient [[AG]] = {{b//a + b}}[[AB]] : G est sur la droite (AB), plus près du point le plus lourd.',
 'Exemples : (A, 1) et (B, 3) donnent [[AG]] = {{3//4}}[[AB]]. Avec des poids égaux, G est le milieu de [AB], l’**isobarycentre**. Avec (A, 2) et (B, −1), [[AG]] = −[[AB]] : G est le symétrique de B par rapport à A. Un poids négatif repousse G hors du segment.',
 'Multiplier tous les poids par un même nombre non nul ne change pas le barycentre : (A, 2), (B, 6) donne le même point que (A, 1), (B, 3).']},
{t:'Un point d’équilibre',w:'bary3',p:[
 'Pose des masses a, b et c aux sommets d’un triangle en carton. Le point où il tient en équilibre sur la pointe d’un crayon est le barycentre G : a[[GA]] + b[[GB]] + c[[GC]] = [[0]].',
 'Fais varier les poids. Avec trois poids égaux, G est le centre de gravité du triangle. Si un poids grossit, G se rapproche du sommet correspondant. Si la somme des poids est nulle, l’équilibre est impossible : il n’y a pas de barycentre.']},
{t:'Construire G à partir de A',ol:[
 'G barycentre de (A, 1), (B, 2), (C, 3) : 1 + 2 + 3 = 6 ≠ 0.',
 'On introduit A dans chaque vecteur : [[GA]] + 2([[GA]] + [[AB]]) + 3([[GA]] + [[AC]]) = [[0]].',
 '6[[GA]] + 2[[AB]] + 3[[AC]] = [[0]], donc [[AG]] = {{1//3}}[[AB]] + {{1//2}}[[AC]].',
 'On construit G en partant de A : un tiers de [[AB]], puis la moitié de [[AC]].']},
{t:'Regrouper les points deux par deux',p:[
 'On peut remplacer B et C par leur barycentre partiel I, à condition de lui donner la somme des poids b + c, qui doit être non nulle. C’est comme poser les deux masses au même endroit : l’équilibre ne change pas.',
 'G est alors le barycentre de (A, a) et (I, b + c) : il est sur la droite (AI). C’est la propriété d’**associativité**, et c’est le moyen le plus simple de construire G.'],ol:[
 'Choisir deux points dont la somme des coefficients n’est pas nulle.',
 'Construire leur barycentre partiel I, affecté de la somme de leurs coefficients.',
 'Placer G sur la droite qui joint I au troisième point.']},
{t:'Réduire une somme de vecteurs',p:[
 'Pour tout point M, a[[MA]] + b[[MB]] + c[[MC]] = (a + b + c)[[MG]]. On le prouve avec la relation de Chasles : on écrit [[MA]] = [[MG]] + [[GA]], et de même pour B et C. Les termes en [[GA]], [[GB]] et [[GC]] disparaissent, car leur somme pondérée est nulle.',
 'Une somme de trois vecteurs devient un seul vecteur. C’est la clé des lignes de niveau.']},
{t:'Les coordonnées du barycentre',p:[
 'Dans un repère, G a pour coordonnées les moyennes pondérées de celles des points : x_{G} = {{a x_{A} + b x_{B} + c x_{C}//a + b + c}}, et de même pour y_{G}.',
 'Exemple : A(0 ; 0), B(6 ; 0), C(0 ; 3). Avec les poids 1, 1, 1, G(2 ; 1) : c’est le centre de gravité. Avec les poids 1, 2, 3 : x_{G} = {{0 + 12 + 0//6}} = 2 et y_{G} = {{0 + 0 + 9//6}} = 1,5.']},
{t:'Quand la somme des poids est nulle',p:[
 'Si a + b + c = 0, le barycentre n’existe pas, et le vecteur a[[MA]] + b[[MB]] + c[[MC]] ne dépend plus de M. Pour le calculer, on introduit un point commode, par exemple A.',
 'Exemple : [[MA]] − [[MB]] = [[MA]] + [[BM]] = [[BA]], quel que soit M. Une condition comme ‖[[MA]] − [[MB]]‖ = 3 est donc vraie pour tout M si AB = 3, et pour aucun sinon.']},
{t:'Lignes de niveau',fig:'niveau',p:[
 'On cherche l’ensemble des points M qui vérifient une condition. Si MA = MB, M est à égale distance de A et de B : c’est la **médiatrice** de [AB].',
 'Si ‖[[MA]] + [[MB]]‖ = 4, on réduit : [[MA]] + [[MB]] = 2[[MI]], où I est le milieu de [AB]. La condition devient 2MI = 4, soit MI = 2 : c’est le **cercle** de centre I et de rayon 2.']},
{t:'Lignes de niveau avec des carrés',ol:[
 'Si I est le milieu de [AB], pour tout point M : MA² + MB² = 2MI² + {{AB²//2}}. On le montre en écrivant [[MA]] = [[MI]] + [[IA]] et [[MB]] = [[MI]] − [[IA]], puis en développant.',
 'Exemple : AB = 4 et MA² + MB² = 26. Alors 2MI² + 8 = 26, donc MI = 3 : M décrit le cercle de centre I et de rayon 3.',
 'De même, [[MA]]·[[MB]] = MI² − {{AB²//4}}. La condition [[MA]]·[[MB]] = 0 donne MI = {{AB//2}} : c’est le cercle de diamètre [AB].',
 'Si le calcul donne MI² < 0, l’ensemble est vide ; s’il donne MI = 0, c’est le seul point I.']}],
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
 {q:'G est le barycentre de (A, 1), (B, 1), (C, 1). G est :',ok:'le centre de gravité de ABC',no:[['le centre du cercle circonscrit','Ce point est l’intersection des médiatrices, pas des médianes.'],['le milieu de [AB]','C’est le barycentre de (A, 1) et (B, 1) seulement.'],['le sommet A','Les trois poids sont égaux : aucun sommet n’est favorisé.']],ex:'Trois poids égaux : G est à l’intersection des médianes, aux deux tiers de chacune en partant du sommet.'},
 {q:'Le barycentre de (A, 2), (B, −1), (C, −1) :',p:1,ok:'n’existe pas',no:[['est le point A','2 − 1 − 1 = 0 : aucun point ne convient.'],['est le centre de gravité','Il faudrait trois coefficients égaux.'],['est le milieu de [BC]','(B, −1) et (C, −1) ont bien ce milieu pour barycentre, mais la somme totale est nulle.']],ex:'La somme des coefficients vaut 0 : le barycentre n’existe pas.'},
 {q:'On multiplie tous les coefficients par 5. Le barycentre :',ok:'ne change pas',no:[['est multiplié par 5','Un point ne se multiplie pas : l’équilibre reste le même.'],['se rapproche du point de plus gros poids','Les proportions entre les poids ne changent pas.'],['n’existe plus','La somme est multipliée par 5 : elle reste non nulle.']],ex:'Seules les proportions entre les poids comptent : (A, 1), (B, 2) et (A, 5), (B, 10) donnent le même G.'},
 {q:'G est le barycentre de (A, 2) et (B, 3). Pour tout point M, 2[[MA]] + 3[[MB]] est égal à :',ok:'5[[MG]]',no:[['[[MG]]','On multiplie par la somme des coefficients, 2 + 3.'],['5[[GM]]','5[[GM]] = −5[[MG]] : le sens est inversé.'],['6[[MG]]','On ajoute les coefficients, on ne les multiplie pas : 2 + 3 = 5.']],ex:'Réduction : a[[MA]] + b[[MB]] = (a + b)[[MG]].'},
 {q:'Pour tout point M, [[MA]] − [[MB]] est égal à :',p:1,ok:'[[BA]]',no:[['[[AB]]','[[MA]] − [[MB]] = [[BM]] + [[MA]] = [[BA]].'],['2[[MI]], avec I milieu de [AB]','C’est la réduction de [[MA]] + [[MB]].'],['[[0]]','Seulement si A et B sont confondus.']],ex:'La somme des coefficients, 1 − 1, est nulle : le vecteur ne dépend pas de M.'},
 {q:'G est le barycentre de (A, 2), (B, 1), (C, 1) et I est le milieu de [BC]. G est aussi le barycentre de :',ok:'(A, 2) et (I, 2)',no:[['(A, 2) et (I, 1)','I reçoit la somme des poids de B et de C : 1 + 1 = 2.'],['(A, 1) et (I, 2)','Le poids de A ne change pas.'],['(B, 1) et (C, 1)','A a disparu : ce barycentre est I, pas G.']],ex:'Associativité : on remplace B et C par leur barycentre partiel I, affecté de 1 + 1 = 2.'},
 {q:'Avec les mêmes points, G est :',ok:'le milieu de [AI]',no:[['le point I','A pèse 2 : il attire G vers lui.'],['au tiers de [AI] en partant de A','Les poids de A et de I sont égaux, 2 et 2.'],['le centre de gravité de ABC','Il faudrait trois poids égaux.']],ex:'G est le barycentre de (A, 2) et (I, 2) : deux poids égaux, donc le milieu.'},
 {q:'L’ensemble des points M tels que MA = MB est :',ok:'la médiatrice de [AB]',no:[['le milieu de [AB]','Le milieu est un seul point de cet ensemble.'],['le cercle de diamètre [AB]','C’est l’ensemble des M tels que [[MA]]·[[MB]] = 0.'],['la droite (AB)','Sur (AB), seul le milieu est à égale distance de A et de B.']],ex:'Les points équidistants de A et de B forment la médiatrice de [AB].'},
 {q:'I est le milieu de [AB]. L’ensemble des M tels que ‖[[MA]] + [[MB]]‖ = 6 est :',p:1,ok:'le cercle de centre I et de rayon 3',no:[['le cercle de centre I et de rayon 6','[[MA]] + [[MB]] = 2[[MI]] : 2MI = 6 donne MI = 3.'],['la médiatrice de [AB]','La réduction donne une distance fixe à I : c’est un cercle.'],['le cercle de centre A et de rayon 6','On réduit d’abord la somme : le centre est I.']],ex:'On réduit : ‖2[[MI]]‖ = 6, soit MI = 3.'},
 {q:'G est le barycentre de (A, 2) et (B, 1). L’ensemble des M tels que ‖2[[MA]] + [[MB]]‖ = 3 est :',ok:'le cercle de centre G et de rayon 1',no:[['le cercle de centre G et de rayon 3','2[[MA]] + [[MB]] = 3[[MG]] : 3MG = 3, donc MG = 1.'],['le point G','MG = 1, pas 0.'],['le cercle de centre A et de rayon 1','Le centre est le barycentre G.']],ex:'On remplace la somme par 3[[MG]], puis on passe aux normes.'},
 {q:'A(0 ; 0), B(6 ; 0) et C(0 ; 3). Le barycentre de (A, 1), (B, 1), (C, 1) est :',ok:'(2 ; 1)',no:[['(6 ; 3)','Il faut diviser la somme des coordonnées par la somme des poids, 3.'],['(3 ; 1,5)','On divise par 3, pas par 2.'],['(2 ; 3)','{{0 + 0 + 3//3}} = 1.']],ex:'x_{G} = {{0 + 6 + 0//3}} = 2 et y_{G} = {{0 + 0 + 3//3}} = 1.'},
 {q:'G est le barycentre de (A, a), (B, b), (C, c). x_{G} vaut :',ok:'{{a x_{A} + b x_{B} + c x_{C}//a + b + c}}',no:[['{{x_{A} + x_{B} + x_{C}//3}}','C’est seulement le cas de trois poids égaux.'],['a x_{A} + b x_{B} + c x_{C}','Il faut diviser par la somme des poids.'],['{{a x_{A} + b x_{B} + c x_{C}//3}}','On divise par a + b + c, pas par 3.']],ex:'Les coordonnées de G sont les moyennes pondérées de celles des points.'}],
exos:[
 {t:'Coordonnées et associativité',e:'A(1 ; 2), B(5 ; 0), C(−1 ; −4). G est le barycentre de (A, 2), (B, 1), (C, 1).',q:['1. Calculer les coordonnées de G.','2. I est le milieu de [BC]. Calculer ses coordonnées.','3. Vérifier que G est le milieu de [AI].'],ind:'Divise par la somme des poids, 4.',cor:[['2 + 1 + 1 = 4 ≠ 0','G existe.'],['x_{G} = {{2 × 1 + 5 + (−1)//4}} = {{6//4}} = 1,5','Moyenne pondérée des abscisses.'],['y_{G} = {{2 × 2 + 0 + (−4)//4}} = 0, donc G(1,5 ; 0)','Moyenne pondérée des ordonnées.'],['I({{5 − 1//2}} ; {{0 − 4//2}}) = I(2 ; −2)','Milieu de [BC].'],['Milieu de [AI] : ({{1 + 2//2}} ; {{2 − 2//2}}) = (1,5 ; 0)','C’est G : il est le barycentre de (A, 2) et (I, 2).']],pi:'Multiplie chaque coordonnée par son poids : (A, 2) compte deux fois.'},
 {t:'Réduire et trouver un ensemble',e:'A et B sont deux points avec AB = 6. On cherche l’ensemble E des points M tels que ‖[[MA]] + 2[[MB]]‖ = 6.',q:['1. Placer G, barycentre de (A, 1) et (B, 2).','2. Réduire [[MA]] + 2[[MB]].','3. En déduire E.'],ind:'Remplace la somme de vecteurs par un seul vecteur, [[MG]].',cor:[['[[AG]] = {{2//3}}[[AB]], donc AG = 4','[[AG]] = {{b//a + b}}[[AB]] avec b = 2.'],['[[MA]] + 2[[MB]] = 3[[MG]]','On multiplie par la somme des coefficients, 1 + 2 = 3.'],['3MG = 6, donc MG = 2','On passe aux normes.'],['E est le cercle de centre G et de rayon 2','Tous les points à distance 2 de G.']],pi:'Le rayon n’est pas 6 : on divise par la somme des coefficients, 3.'},
 {t:'Somme des coefficients nulle',e:'ABC est un triangle, I le milieu de [BC]. On pose [[u]] = 2[[MA]] − [[MB]] − [[MC]].',q:['1. Montrer que [[u]] ne dépend pas de M.','2. Exprimer [[u]] à l’aide de A et de I.'],ind:'Fais passer tous les vecteurs par A avec la relation de Chasles.',cor:[['[[MB]] = [[MA]] + [[AB]] et [[MC]] = [[MA]] + [[AC]]','Chasles, en passant par A.'],['[[u]] = 2[[MA]] − [[MA]] − [[AB]] − [[MA]] − [[AC]]','On remplace.'],['[[u]] = −[[AB]] − [[AC]]','Les [[MA]] disparaissent : 2 − 1 − 1 = 0. M n’apparaît plus.'],['[[AB]] + [[AC]] = 2[[AI]], donc [[u]] = 2[[IA]]','I est le milieu de [BC].']],pi:'Quand la somme des coefficients est nulle, il n’y a pas de barycentre : ne cherche pas de point G.'}]
},

ang1:{
idee:'Tout se lit sur le **cercle trigonométrique** : un angle devient un point, et les formules deviennent des symétries.',
blocs:[
{t:'Le radian et le cercle trigonométrique',p:[
 'Le **cercle trigonométrique** a pour rayon 1 et on le parcourt dans le sens inverse des aiguilles d’une montre, le sens direct. Un angle de 1 **radian** intercepte un arc de longueur 1 : le tour complet, de longueur 2π, vaut 2π rad, et π rad = 180°. Ainsi 30° = {{π//6}}, 45° = {{π//4}}, 60° = {{π//3}}, 120° = {{2π//3}}.',
 'Au point M associé à x, cos x est l’abscisse et sin x l’ordonnée. Comme M est sur un cercle de rayon 1, cos²x + sin²x = 1. Et tan x = {{sin x//cos x}}, si cos x ≠ 0.'],ol:[
 'x = 0 : cos = 1, sin = 0.',
 'x = {{π//6}} : cos = {{√3//2}}, sin = {{1//2}}.',
 'x = {{π//4}} : cos = sin = {{√2//2}}.',
 'x = {{π//3}} : cos = {{1//2}}, sin = {{√3//2}}.',
 'x = {{π//2}} : cos = 0, sin = 1.']},
{t:'Un angle a une infinité de mesures',p:[
 'Faire un tour complet ramène au même point : x et x + 2π désignent le même point du cercle. Un angle orienté a donc une infinité de mesures, qui diffèrent de multiples de 2π.',
 'Pour s’y retrouver, on choisit la **mesure principale**, celle qui est dans ]−π ; π]. Exemple : {{17π//4}} = 4π + {{π//4}}, soit deux tours plus un huitième de tour. Sa mesure principale est {{π//4}}.']},
{t:'Trouver la mesure principale',ol:[
 'On estime le nombre de tours en divisant par 2π, puis on retire ou ajoute ce nombre de tours.',
 '{{17π//4}} = {{16π//4}} + {{π//4}} = 4π + {{π//4}} : mesure principale {{π//4}}.',
 '−{{23π//6}} = −4π + {{π//6}}, car 4π = {{24π//6}} : mesure principale {{π//6}}.',
 '{{31π//3}} = 10π + {{π//3}} : mesure principale {{π//3}}.',
 '{{5π//4}} n’est pas dans ]−π ; π] : on retire 2π, ce qui donne −{{3π//4}}.']},
{t:'Angles orientés de vecteurs',p:[
 'L’angle orienté ([[u]], [[v]]) mesure la rotation qui amène la direction de [[u]] sur celle de [[v]], comptée positivement dans le sens direct. Il vérifie la **relation de Chasles** : ([[u]], [[v]]) + ([[v]], [[w]]) = ([[u]], [[w]]), à 2π près.',
 'On en déduit : ([[v]], [[u]]) = −([[u]], [[v]]) et (−[[u]], [[v]]) = ([[u]], [[v]]) + π. Deux vecteurs sont colinéaires si leur angle vaut 0 ou π, à 2π près ; ils sont orthogonaux s’il vaut {{π//2}} ou −{{π//2}}.']},
{t:'Les angles associés sont des symétries',w:'assoc',p:[
 'Pas besoin d’apprendre les formules par cœur : il suffit de placer les deux points. Le point de −x est le reflet de celui de x dans l’axe des abscisses : même cosinus, sinus opposé.',
 'Choisis une relation et fais tourner x. Pour π − x, le miroir est l’axe des ordonnées. Pour π + x, c’est un demi-tour autour de O. Pour {{π//2}} − x, c’est la droite y = x, qui échange cosinus et sinus.']},
{t:'Additionner deux angles',p:[
 'cos(a + b) n’est pas cos a + cos b. Avec a = b = {{π//2}}, cos π = −1, alors que cos a + cos b = 0. La bonne formule est cos(a + b) = cos a cos b − sin a sin b.',
 'En prenant b = a, on obtient les formules de **duplication** : cos 2a = cos²a − sin²a et sin 2a = 2 sin a cos a. Comme cos²a + sin²a = 1, cos 2a s’écrit aussi 2cos²a − 1 ou 1 − 2sin²a.']},
{t:'Formules qui en découlent',ol:[
 'En changeant b en −b : cos(a − b) = cos a cos b + sin a sin b et sin(a − b) = sin a cos b − cos a sin b.',
 'Exemple : cos {{π//12}} = cos({{π//3}} − {{π//4}}) = {{1//2}} × {{√2//2}} + {{√3//2}} × {{√2//2}} = {{√2 + √6//4}} ≈ 0,966.',
 'Linéarisation, tirée de cos 2a : cos²a = {{1 + cos 2a//2}} et sin²a = {{1 − cos 2a//2}}.',
 'Exemple : cos² {{π//8}} = {{1 + cos(π/4)//2}} = {{2 + √2//4}}.']},
{t:'Résoudre cos x = k ou sin x = k',w:'eqtrig',p:[
 'cos x est l’abscisse du point. Résoudre cos x = {{1//2}}, c’est chercher les points du cercle d’abscisse {{1//2}} : la droite verticale d’abscisse {{1//2}} en coupe deux, en {{π//3}} et en −{{π//3}}.',
 'Pour sin x = k, on trace la droite horizontale d’ordonnée k. Les deux points sont symétriques par rapport à l’axe des ordonnées : a et π − a. On ajoute 2kπ, car chaque point a une infinité de mesures.']},
{t:'Résoudre pas à pas',ol:[
 'Résoudre sin x = {{√3//2}} dans ]−π ; π].',
 'On reconnaît une valeur remarquable : {{√3//2}} = sin {{π//3}}.',
 'sin x = sin {{π//3}} donne x = {{π//3}} + 2kπ ou x = π − {{π//3}} + 2kπ = {{2π//3}} + 2kπ.',
 'Dans ]−π ; π], on garde k = 0 : S = { {{π//3}} ; {{2π//3}} }.',
 'On vérifie sur le cercle : deux points d’ordonnée {{√3//2}}, symétriques par rapport à l’axe des ordonnées.']},
{t:'Résoudre une inéquation sur le cercle',p:[
 'Pour résoudre cos x ≥ {{1//2}} dans ]−π ; π], on cherche les points du cercle dont l’abscisse est au moins {{1//2}} : ils sont à droite de la droite verticale d’abscisse {{1//2}}. Cette droite coupe le cercle en −{{π//3}} et {{π//3}}, et l’arc situé à droite va de l’un à l’autre : S = [−{{π//3}} ; {{π//3}}].',
 'Pour sin x < 0, on garde la moitié inférieure du cercle : S = ]−π ; 0[. Faire un dessin évite presque toutes les erreurs.']}],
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
 {q:'La mesure principale de {{17π//4}} est :',ok:'{{π//4}}',no:[['{{17π//4}}','Elle n’est pas dans ]−π ; π] : on retire deux tours, 4π.'],['{{9π//4}}','{{9π//4}} > π : il faut retirer encore 2π.'],['−{{π//4}}','{{17π//4}} − 4π = {{π//4}}, qui est positif.']],ex:'{{17π//4}} = 4π + {{π//4}} : deux tours complets, plus un huitième de tour.'},
 {q:'La mesure principale de {{5π//3}} est :',p:1,ok:'−{{π//3}}',no:[['{{5π//3}}','{{5π//3}} > π : elle n’est pas dans ]−π ; π].'],['{{π//3}}','{{5π//3}} − 2π = −{{π//3}} : le signe compte.'],['{{2π//3}}','{{5π//3}} − π = {{2π//3}}, mais on retire des multiples de 2π, pas de π.']],ex:'{{5π//3}} − 2π = −{{π//3}}, qui est bien dans ]−π ; π].'},
 {q:'cos(−x) est égal à :',ok:'cos x',no:[['−cos x','Le point de −x est le reflet de celui de x dans l’axe des abscisses : même abscisse.'],['sin x','Pour x = 0 : cos 0 = 1, sin 0 = 0.'],['−sin x','C’est sin(−x).']],ex:'Le miroir est l’axe des abscisses : même cosinus, sinus opposé.'},
 {q:'sin(π − x) est égal à :',ok:'sin x',no:[['−sin x','Le miroir est l’axe des ordonnées : même hauteur.'],['cos x','C’est sin({{π//2}} − x).'],['−cos x','C’est cos(π − x).']],ex:'Les points de x et de π − x sont symétriques par rapport à l’axe des ordonnées : même sinus, cosinus opposé.'},
 {q:'cos({{π//2}} − x) est égal à :',ok:'sin x',no:[['cos x','{{π//2}} − x échange les rôles du cosinus et du sinus.'],['−sin x','Pour x = {{π//6}} : cos {{π//3}} = {{1//2}} = sin {{π//6}}, positif.'],['−cos x','Pour x = 0 : cos {{π//2}} = 0, alors que −cos 0 = −1.']],ex:'Les points de x et de {{π//2}} − x sont symétriques par rapport à la droite y = x : abscisse et ordonnée s’échangent.'},
 {q:'cos(a + b) est égal à :',p:1,ok:'cos a cos b − sin a sin b',no:[['cos a + cos b','Avec a = b = {{π//2}} : cos π = −1, mais cos a + cos b = 0.'],['cos a cos b + sin a sin b','C’est cos(a − b).'],['sin a cos b + cos a sin b','C’est sin(a + b).']],ex:'La formule d’addition du cosinus contient un signe moins.'},
 {q:'cos {{π//12}} = cos({{π//3}} − {{π//4}}) vaut :',ok:'{{√6 + √2//4}}',no:[['{{√6 − √2//4}}','C’est sin {{π//12}}. Pour cos(a − b), on ajoute : cos a cos b + sin a sin b.'],['{{1//2}} − {{√2//2}}','cos(a − b) n’est pas cos a − cos b.'],['{{√2//4}}','Il manque le terme sin a sin b = {{√6//4}}.']],ex:'{{1//2}} × {{√2//2}} + {{√3//2}} × {{√2//2}} = {{√2 + √6//4}}.'},
 {q:'sin 2x est égal à :',ok:'2 sin x cos x',no:[['2 sin x','Pour x = {{π//2}} : sin π = 0, mais 2 sin x = 2.'],['sin²x − cos²x','C’est −cos 2x.'],['sin x cos x','Il manque le facteur 2.']],ex:'On prend a = b = x dans sin(a + b) = sin a cos b + cos a sin b.'},
 {q:'cos 2x est égal à :',ok:'1 − 2 sin²x',no:[['2 sin²x − 1','C’est −cos 2x.'],['2 cos x','Pour x = 0 : cos 0 = 1, mais 2 cos 0 = 2.'],['1 − 2 cos²x','C’est −cos 2x. Avec le cosinus, la bonne forme est 2cos²x − 1.']],ex:'cos 2x = cos²x − sin²x, et cos²x = 1 − sin²x donne 1 − 2 sin²x.'},
 {q:'Les solutions de cos x = {{1//2}} sont :',p:1,ok:'{{π//3}} + 2kπ et −{{π//3}} + 2kπ',no:[['{{π//3}} + 2kπ seulement','La droite verticale d’abscisse {{1//2}} coupe le cercle en deux points.'],['{{π//3}} + 2kπ et {{2π//3}} + 2kπ','cos {{2π//3}} = −{{1//2}}. La forme π − a, c’est pour le sinus.'],['{{π//6}} + 2kπ et −{{π//6}} + 2kπ','cos {{π//6}} = {{√3//2}}.']],ex:'cos x = cos a donne x = a + 2kπ ou x = −a + 2kπ (k ∈ ℤ).'},
 {q:'Dans ]−π ; π], les solutions de sin x = {{√2//2}} sont :',ok:'{{π//4}} et {{3π//4}}',no:[['{{π//4}} et −{{π//4}}','sin(−{{π//4}}) = −{{√2//2}}. Pour le sinus, l’autre solution est π − {{π//4}}.'],['{{π//4}} seulement','La droite horizontale d’ordonnée {{√2//2}} coupe le cercle en deux points.'],['{{π//4}} et {{5π//4}}','{{5π//4}} n’est pas dans ]−π ; π], et son sinus vaut −{{√2//2}}.']],ex:'sin x = sin a donne x = a ou x = π − a, à 2kπ près.'},
 {q:'Dans ]−π ; π], l’équation cos x = −1 a pour solutions :',ok:'π',no:[['−π et π','−π n’appartient pas à ]−π ; π] : le crochet est ouvert.'],['0','cos 0 = 1.'],['−{{π//2}}','cos(−{{π//2}}) = 0.']],ex:'Le seul point du cercle d’abscisse −1 est (−1 ; 0), associé à π.'}],
exos:[
 {t:'Formules d’addition',e:'Sans calculatrice.',q:['1. Calculer sin {{7π//12}} en écrivant {{7π//12}} = {{π//3}} + {{π//4}}.','2. Calculer cos {{7π//12}}.'],ind:'Remplace par les valeurs remarquables de {{π//3}} et de {{π//4}}.',cor:[['sin(a + b) = sin a cos b + cos a sin b','Avec a = {{π//3}} et b = {{π//4}}.'],['sin {{7π//12}} = {{√3//2}} × {{√2//2}} + {{1//2}} × {{√2//2}} = {{√6 + √2//4}}','√3 × √2 = √6.'],['cos(a + b) = cos a cos b − sin a sin b','Le signe moins est essentiel.'],['cos {{7π//12}} = {{√2//4}} − {{√6//4}} = {{√2 − √6//4}}','Négatif : normal, {{7π//12}} est entre {{π//2}} et π.']],pi:'sin(a + b) n’est pas sin a + sin b : {{√3//2}} + {{√2//2}} dépasse 1, c’est impossible pour un sinus.'},
 {t:'Duplication',e:'x est dans ]0 ; {{π//2}}[ et cos x = {{3//5}}.',q:['1. Calculer sin x.','2. Calculer sin 2x et cos 2x.'],ind:'Calcule d’abord sin x avec cos²x + sin²x = 1.',cor:[['sin²x = 1 − {{9//25}} = {{16//25}}, et sin x = {{4//5}}','x est dans ]0 ; {{π//2}}[ : son sinus est positif.'],['sin 2x = 2 × {{4//5}} × {{3//5}} = {{24//25}}','sin 2x = 2 sin x cos x.'],['cos 2x = 2 × {{9//25}} − 1 = −{{7//25}}','cos 2x = 2cos²x − 1.'],['Contrôle : ({{24//25}})² + ({{7//25}})² = {{625//625}} = 1','cos² + sin² = 1 reste vrai pour 2x.']],pi:'cos 2x n’est pas 2 cos x : ici 2 × {{3//5}} = {{6//5}} dépasse 1.'},
 {t:'Équation trigonométrique',e:'Résoudre dans ]−π ; π] l’équation sin 2x = {{1//2}}.',q:['1. Écrire {{1//2}} comme le sinus d’un angle connu.','2. Donner toutes les solutions dans ℝ.','3. Garder celles de ]−π ; π].'],ind:'Écris {{1//2}} = sin {{π//6}}, puis utilise sin X = sin a.',cor:[['sin 2x = sin {{π//6}}','{{1//2}} = sin {{π//6}}.'],['2x = {{π//6}} + 2kπ ou 2x = {{5π//6}} + 2kπ','Les deux familles du sinus : a et π − a.'],['x = {{π//12}} + kπ ou x = {{5π//12}} + kπ','On divise tout par 2, y compris 2kπ.'],['S = {−{{11π//12}} ; −{{7π//12}} ; {{π//12}} ; {{5π//12}}}','k = 0 et k = −1 pour chaque famille.']],pi:'En divisant par 2, 2kπ devient kπ : il y a deux fois plus de solutions sur un tour.'}]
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
{t:'Lever une indétermination : trois techniques',ol:[
 'Factoriser par le terme dominant : en +∞, {{x² − x//2x² + 1}} = {{x²(1 − 1/x)//x²(2 + 1/x²)}} tend vers {{1//2}}.',
 '∞ − ∞ : x² − x = x²(1 − {{1//x}}) tend vers +∞ en +∞, car x² l’emporte.',
 'Simplifier un facteur commun : {{x² − 1//x − 1}} = x + 1 pour x ≠ 1, donc la limite en 1 vaut 2.',
 'Quantité conjuguée : {{√(x + 1) − 1//x}} = {{(x + 1) − 1//x(√(x + 1) + 1)}} = {{1//√(x + 1) + 1}}, qui tend vers {{1//2}} en 0.',
 'Une limite à connaître : {{sin x//x}} tend vers 1 quand x tend vers 0.']},
{t:'Trouver toutes les asymptotes, sur un exemple',p:[
 'f(x) = x + 1 + {{1//x − 2}}, définie pour x ≠ 2. Quand x tend vers 2, {{1//x − 2}} tend vers +∞ à droite et vers −∞ à gauche : la droite x = 2 est une **asymptote verticale**.',
 'En +∞ et en −∞, f(x) − (x + 1) = {{1//x − 2}} tend vers 0 : la droite y = x + 1 est une **asymptote oblique**. Le signe de {{1//x − 2}} donne la position : la courbe est au-dessus de l’asymptote pour x > 2, au-dessous pour x < 2.']},
{t:'Continuité : tracer sans lever le crayon',p:[
 'f est continue en a si la limite de f en a est f(a) : la courbe arrive exactement au point (a ; f(a)), sans saut ni trou.',
 'Les polynômes, les fractions rationnelles sur leur ensemble de définition, √x et |x| sont continues. La fonction g du trou n’est pas définie en 2 ; en posant g(2) = 4, on bouche le trou.']},
{t:'Le théorème des valeurs intermédiaires',w:'tvi',p:[
 'Tu montes une colline de 20 m à 80 m d’altitude, sans te téléporter. À un moment, tu es forcément passé par 50 m. C’est l’idée du **théorème des valeurs intermédiaires** : une fonction continue sur [a ; b] prend toutes les valeurs comprises entre f(a) et f(b).',
 'Autrement dit, pour tout k entre f(a) et f(b), l’équation f(x) = k a **au moins une** solution dans [a ; b]. Si de plus f est strictement monotone, cette solution est **unique**. Essaie les trois fonctions : la dernière fait un saut, et le théorème ne marche plus.'],ol:[
 'Vérifier que f est continue sur [a ; b].',
 'Calculer f(a) et f(b), et vérifier que k est compris entre les deux.',
 'Si f est strictement monotone sur [a ; b], conclure : l’équation f(x) = k a une unique solution α.',
 'Encadrer α en calculant f en quelques points : si f(1,2) < k < f(1,3) et f croissante, alors 1,2 < α < 1,3.']},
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
 {q:'La limite en +∞ de 3x³ − 5x² + 1 est :',ok:'+∞',no:[['−∞','Le terme le plus fort est 3x³, qui tend vers +∞.'],['3','Un polynôme non constant ne tend pas vers un nombre en +∞.'],['une forme indéterminée','∞ − ∞ apparaît si on regarde chaque terme, mais le terme de plus haut degré l’emporte.']],ex:'En ±∞, un polynôme a la même limite que son terme de plus haut degré : 3x³ → +∞.'},
 {q:'La limite en +∞ de {{3x² − x//x² + 5}} est :',ok:'3',no:[['+∞','Même degré en haut et en bas : le quotient des termes dominants vaut {{3x²//x²}} = 3.'],['0','Le dénominateur n’est pas de plus haut degré.'],['{{3//5}}','On ne regarde pas les termes constants en +∞.']],ex:'Seuls les termes de plus haut degré comptent : {{3x²//x²}} = 3.'},
 {q:'La limite en +∞ de {{2x + 1//x² − 3}} est :',ok:'0',no:[['2','Le dénominateur est de plus haut degré : {{2x//x²}} = {{2//x}} tend vers 0.'],['+∞','C’est le dénominateur qui grandit le plus vite.'],['−{{1//3}}','On ne remplace pas x par 0 quand x tend vers +∞.']],ex:'{{2x//x²}} = {{2//x}}, qui tend vers 0 : la courbe a pour asymptote y = 0.'},
 {q:'La limite en 2 de {{x² − 4//x − 2}} :',p:1,ok:'vaut 4',no:[['n’existe pas, car on divise par 0','{{0//0}} est une forme indéterminée : on factorise x² − 4 = (x − 2)(x + 2).'],['vaut 0','Le numérateur tend vers 0, mais le dénominateur aussi.'],['vaut +∞','Après simplification, il reste x + 2, qui tend vers 4.']],ex:'Pour x ≠ 2, {{x² − 4//x − 2}} = x + 2 : la limite en 2 vaut 4, même si la fonction n’y est pas définie.'},
 {q:'Quand x tend vers 3 par la droite, {{1//x − 3}} tend vers :',ok:'+∞',no:[['−∞','À droite de 3, x − 3 est un petit nombre positif.'],['0','Diviser par un nombre presque nul donne un quotient très grand.'],['{{1//3}}','On ne remplace pas x − 3 par 3.']],ex:'{{1//0,1}} = 10, {{1//0,01}} = 100… : le quotient grandit sans limite. La droite x = 3 est asymptote.'},
 {q:'Laquelle de ces écritures est une forme indéterminée ?',ok:'∞ − ∞',no:[['∞ + ∞','La somme de deux infinis de même signe est infinie.'],['{{1//∞}}','Cela tend vers 0.'],['∞ × ∞','Le produit est infini.']],ex:'∞ − ∞, 0 × ∞, {{0//0}} et {{∞//∞}} sont les formes indéterminées : il faut transformer l’écriture.'},
 {q:'La limite en +∞ de f vaut 2. La courbe de f a pour asymptote :',ok:'la droite y = 2',no:[['la droite x = 2','x = 2 correspond à une limite infinie quand x tend vers 2.'],['la droite y = 2x','Une asymptote oblique demande que f(x) − (ax + b) tende vers 0.'],['aucune droite','Une limite finie en +∞ donne une asymptote horizontale.']],ex:'Limite finie b en ±∞ : asymptote horizontale y = b.'},
 {q:'f(x) = {{1//x − 3}} + 1. Les asymptotes de sa courbe sont :',ok:'x = 3 et y = 1',no:[['x = −3 et y = 1','Le dénominateur s’annule en 3, pas en −3.'],['x = 3 et y = 0','Le + 1 relève la courbe : en ±∞, f tend vers 1.'],['y = 3 et x = 1','Les rôles sont inversés.']],ex:'Limite infinie en 3 : asymptote verticale x = 3. Limite 1 en ±∞ : asymptote horizontale y = 1.'},
 {q:'f(x) = 2x + 1 + {{1//x}}. En +∞, sa courbe a pour asymptote :',p:1,ok:'y = 2x + 1',no:[['y = 2x','Il faut garder le + 1 : c’est f(x) − (2x + 1) qui tend vers 0.'],['y = 0','f(x) tend vers +∞ : l’asymptote n’est pas horizontale.'],['x = 0','C’est une asymptote verticale, en 0, pas en +∞.']],ex:'f(x) − (2x + 1) = {{1//x}} tend vers 0 : la courbe se rapproche de la droite y = 2x + 1.'},
 {q:'f est continue en a signifie :',ok:'la limite de f en a vaut f(a)',no:[['f est définie en a','Être définie ne suffit pas : la courbe peut faire un saut.'],['f est dérivable en a','|x| est continue en 0 sans y être dérivable.'],['f(a) vaut 0','La valeur de f(a) n’a rien à voir.']],ex:'La courbe arrive exactement au point (a ; f(a)), sans saut ni trou.'},
 {q:'f est continue et strictement croissante sur [0 ; 2], f(0) = −1 et f(2) = 5. L’équation f(x) = 0 :',p:1,ok:'a une unique solution dans [0 ; 2]',no:[['n’a pas de solution','0 est entre −1 et 5 : le théorème des valeurs intermédiaires donne au moins une solution.'],['a deux solutions','f est strictement monotone : elle ne passe qu’une fois par 0.'],['a pour solution x = 1','On sait qu’il y a une solution, pas qu’elle vaut 1.']],ex:'Continue : au moins une solution. Strictement croissante : une seule.'},
 {q:'g(x) = {{x² − 1//x − 1}} se prolonge par continuité en 1 en posant :',ok:'g(1) = 2',no:[['g(1) = 0','Pour x ≠ 1, g(x) = x + 1 : la limite en 1 vaut 2.'],['g(1) = 1','La limite vaut 1 + 1 = 2.'],['rien : c’est impossible','La limite existe et elle est finie : on peut boucher le trou.']],ex:'On bouche le trou de la droite y = x + 1 au point (1 ; 2).'}],
exos:[
 {t:'Limites en l’infini',e:'Calculer les limites en +∞ et en −∞.',q:['f(x) = −2x³ + x − 7','g(x) = {{4x² + 1//2x² − x}}','h(x) = {{x + 3//x² + 1}}'],ind:'Garde seulement les termes de plus haut degré.',cor:[['f se comporte comme −2x³','Terme de plus haut degré.'],['f tend vers −∞ en +∞ et vers +∞ en −∞','x³ a le signe de x, puis on multiplie par −2.'],['g se comporte comme {{4x²//2x²}} = 2 : ses limites valent 2','Même degré en haut et en bas.'],['La courbe de g a pour asymptote y = 2','Limite finie en ±∞.'],['h se comporte comme {{x//x²}} = {{1//x}} : ses limites valent 0','Le dénominateur a le plus haut degré.']],pi:'En −∞, attention au signe : (−10)³ = −1 000, donc −2x³ tend vers +∞.'},
 {t:'Lever une forme 0/0',e:'Calculer la limite en 1 de f(x) = {{x² + 2x − 3//x − 1}} et la limite en 4 de g(x) = {{√x − 2//x − 4}}.',q:['1. Montrer que chaque limite donne {{0//0}}.','2. Calculer la limite de f en 1.','3. Calculer la limite de g en 4.'],ind:'Une valeur qui annule le haut et le bas révèle un facteur commun à simplifier.',cor:[['En 1 : 1 + 2 − 3 = 0 et 1 − 1 = 0. En 4 : √4 − 2 = 0 et 4 − 4 = 0','Forme {{0//0}} : il faut transformer l’écriture.'],['x² + 2x − 3 = (x − 1)(x + 3)','1 est racine, donc x − 1 est un facteur.'],['f(x) = x + 3 pour x ≠ 1 : la limite vaut 4','On simplifie, puis on remplace.'],['x − 4 = (√x − 2)(√x + 2)','a² − b² avec a = √x et b = 2.'],['g(x) = {{1//√x + 2}} : la limite vaut {{1//4}}','√4 + 2 = 4.']],pi:'{{0//0}} ne veut dire ni 0, ni « pas de limite » : c’est une forme indéterminée qu’il faut lever.'},
 {t:'Théorème des valeurs intermédiaires',e:'f(x) = x³ + x − 1 sur [0 ; 1].',q:['1. Justifier que f est continue et strictement croissante sur [0 ; 1].','2. Montrer que f(x) = 0 a une unique solution α dans [0 ; 1].','3. Encadrer α à 0,1 près.'],ind:'Calcule f en 0,1, 0,2, 0,3… jusqu’au changement de signe.',cor:[['f est un polynôme : elle est continue','Les polynômes sont continus sur ℝ.'],['x³ et x sont strictement croissantes, donc leur somme aussi','Ajouter une constante ne change pas le sens de variation.'],['f(0) = −1 < 0 et f(1) = 1 > 0','0 est compris entre f(0) et f(1).'],['Le théorème donne une unique solution α dans [0 ; 1]','Continue et strictement monotone : une seule.'],['f(0,6) ≈ −0,18 et f(0,7) ≈ 0,04, donc 0,6 < α < 0,7','f change de signe entre 0,6 et 0,7.']],pi:'Le théorème seul donne au moins une solution : c’est la stricte monotonie qui garantit qu’elle est unique.'}]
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
 'Pour un produit, (uv)′ = u′v + uv′ : quand les deux côtés d’un rectangle grandissent, l’aire gagne deux bandes, comme pour le carré. La dérivée d’un produit n’est donc pas le produit des dérivées.'],ol:[
 '(u + v)′ = u′ + v′ et (ku)′ = ku′.',
 '(uv)′ = u′v + uv′.',
 '({{u//v}})′ = {{u′v − uv′//v²}}, là où v ne s’annule pas.']},
{t:'Dériver pas à pas',ol:[
 'f(x) = 3x⁴ − 5x² + 2x − 7 : on dérive terme à terme, f′(x) = 12x³ − 10x + 2.',
 'g(x) = (2x + 1)(x² − 3) : produit, avec u = 2x + 1 et v = x² − 3. g′(x) = 2(x² − 3) + (2x + 1) × 2x = 6x² + 2x − 6.',
 'h(x) = {{x + 1//x − 2}} : quotient. h′(x) = {{1 × (x − 2) − (x + 1) × 1//(x − 2)²}} = {{−3//(x − 2)²}}.',
 'Puissance d’une fonction : (u^{n})′ = n u′ u^{n−1}. ((3x − 1)⁵)′ = 5 × 3 × (3x − 1)⁴ = 15(3x − 1)⁴.',
 'Racine d’une fonction : (√u)′ = {{u′//2√u}}. (√(x² + 1))′ = {{2x//2√(x² + 1)}} = {{x//√(x² + 1)}}.']},
{t:'Approcher une fonction par sa tangente',p:[
 'Près de a, la courbe se confond presque avec sa tangente : f(a + h) ≈ f(a) + f′(a) × h, pour h petit. C’est l’**approximation affine**.',
 'Exemple : f(x) = √x, a = 4, h = 0,1. f(4) = 2 et f′(4) = {{1//2√4}} = {{1//4}}, donc √4,1 ≈ 2 + {{0,1//4}} = 2,025. La calculatrice donne 2,024 8… L’erreur est très petite.']},
{t:'Dérivable ou pas : le coin et la falaise',fig:'coin',p:[
 'f est **dérivable** en a quand le taux {{f(a + h) − f(a)//h}} a une limite finie quand h tend vers 0. Ce n’est pas toujours le cas.',
 'Pour |x| en 0, le taux vaut −1 à gauche et +1 à droite : deux pentes différentes, la courbe fait un coin. Pour √x en 0, le taux vaut {{1//√h}}, qui part vers +∞ : la tangente est verticale. Dans les deux cas, f est continue en 0, mais pas dérivable.']},
{t:'L’équation de la tangente',p:[
 'La tangente en A(a ; f(a)) passe par A et a pour pente f′(a). Or une droite de pente m qui passe par A a pour équation y = m(x − a) + f(a). D’où la formule à retenir : **y = f′(a)(x − a) + f(a)**.',
 'Exemple : pour f(x) = x² en a = 1, f(1) = 1 et f′(1) = 2. La tangente est y = 2(x − 1) + 1, soit y = 2x − 1.']},
{t:'Étudier une fonction de A à Z',w:'etude',p:[
 'Au devoir, « étudier une fonction » veut toujours dire la même chose, dans le même ordre, et chaque étape sert à la suivante. Avance pas à pas, puis essaie la deuxième fonction, qui a des asymptotes.'],ol:[
 'Ensemble de définition.',
 'Limites aux bornes de l’ensemble de définition, et asymptotes éventuelles.',
 'Dérivée, factorisée si possible.',
 'Signe de la dérivée.',
 'Tableau de variation, avec les valeurs des extremums.',
 'Courbe : asymptotes, extremums, tangentes utiles, puis le tracé.']},
{t:'Optimiser : le meilleur rectangle',ol:[
 'Avec 20 m de grillage, on veut entourer un enclos rectangulaire d’aire maximale.',
 'Si un côté mesure x, l’autre mesure 10 − x, avec 0 < x < 10. L’aire vaut A(x) = x(10 − x) = 10x − x².',
 'A′(x) = 10 − 2x s’annule en x = 5, positive avant, négative après.',
 'A est maximale en x = 5 : l’enclos est un carré de 5 m de côté, d’aire 25 m².',
 'Méthode générale : exprimer la grandeur à optimiser en fonction d’une seule variable, préciser son intervalle, dériver, étudier le signe, conclure.']}],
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
 {q:'f(x) = x². Le nombre dérivé f′(3) vaut :',ok:'6',no:[['9','C’est f(3). Le nombre dérivé est la pente de la tangente : f′(x) = 2x.'],['3','f′(x) = 2x, donc f′(3) = 2 × 3.'],['2','f′(x) = 2x dépend de x.']],ex:'f′(x) = 2x, donc f′(3) = 6 : en x = 3, la courbe monte avec une pente 6.'},
 {q:'(x⁵)′ est égal à :',ok:'5x⁴',no:[['5x⁵','On baisse l’exposant d’une unité.'],['x⁴','Il manque le facteur 5.'],['4x⁵','L’exposant descend devant : (x^{n})′ = n x^{n−1}.']],ex:'(x^{n})′ = n x^{n−1} avec n = 5.'},
 {q:'({{1//x}})′ est égal à :',ok:'−{{1//x²}}',no:[['{{1//x²}}','Le signe moins est essentiel : {{1//x}} décroît sur ]0 ; +∞[.'],['−{{1//x}}','Le dénominateur est élevé au carré.'],['0','{{1//x}} n’est pas constante.']],ex:'({{1//x}})′ = −{{1//x²}} : toujours négative, ce qui traduit la décroissance.'},
 {q:'(√x)′ est égal à :',ok:'{{1//2√x}}',no:[['{{1//√x}}','Il manque le 2 au dénominateur.'],['2√x','C’est presque l’inverse de la bonne formule.'],['{{√x//2}}','La racine doit être au dénominateur.']],ex:'(√x)′ = {{1//2√x}}, pour x > 0. En 0, la tangente est verticale.'},
 {q:'La dérivée d’un produit uv est :',p:1,ok:'u′v + uv′',no:[['u′v′','Pour x × x = x² : 1 × 1 = 1, alors que (x²)′ = 2x.'],['u′v − uv′','C’est le numérateur de la dérivée d’un quotient.'],['u′ + v′','C’est la dérivée d’une somme.']],ex:'Quand les deux côtés d’un rectangle grandissent, l’aire gagne deux bandes : u′v et uv′.'},
 {q:'f(x) = {{x//x + 1}}. f′(x) est égal à :',ok:'{{1//(x + 1)²}}',no:[['{{−1//(x + 1)²}}','u′v − uv′ = (x + 1) − x = 1 : c’est positif.'],['1','On ne dérive pas le haut et le bas séparément.'],['{{2x + 1//(x + 1)²}}','u′v − uv′ = 1 × (x + 1) − x × 1 : c’est une différence.']],ex:'({{u//v}})′ = {{u′v − uv′//v²}} = {{(x + 1) − x//(x + 1)²}} = {{1//(x + 1)²}}.'},
 {q:'(cos x)′ est égal à :',ok:'−sin x',no:[['sin x','C’est la dérivée de −cos x.'],['−cos x','−cos x est la dérivée seconde de cos x, pas sa dérivée.'],['cos x','C’est la dérivée de sin x.']],ex:'(sin x)′ = cos x et (cos x)′ = −sin x.'},
 {q:'f(x) = x³. La tangente au point d’abscisse 1 a pour équation :',ok:'y = 3x − 2',no:[['y = 3x + 1','y = f′(a)(x − a) + f(a) = 3(x − 1) + 1.'],['y = 3x','La tangente passe par (1 ; 1) : 3 × 1 ≠ 1.'],['y = x³ − 2','Une tangente est une droite.']],ex:'f(1) = 1 et f′(1) = 3 : y = 3(x − 1) + 1 = 3x − 2.'},
 {q:'f(x) = x³ et f′(0) = 0. On peut en conclure que :',p:1,ok:'la tangente en 0 est horizontale',no:[['f a un extremum en 0','f′ s’annule en 0 sans changer de signe : x³ ne fait pas demi-tour.'],['f décroît autour de 0','f′(x) = 3x² ≥ 0 : f est croissante.'],['f n’est pas dérivable en 0','f′(0) existe et vaut 0.']],ex:'Il y a un extremum seulement si f′ s’annule en changeant de signe.'},
 {q:'f′(x) > 0 sur un intervalle I. Alors f est :',p:1,ok:'strictement croissante sur I',no:[['positive sur I','Le signe de f′ donne le sens de variation, pas le signe de f.'],['strictement décroissante sur I','C’est le cas f′ < 0.'],['constante sur I','C’est le cas f′ = 0 sur I.']],ex:'Une tangente qui monte partout : la courbe monte.'},
 {q:'f(x) = x³ − 3x. f admet un maximum local en :',ok:'−1',no:[['1','En 1, f′ passe de − à + : c’est un minimum.'],['0','f′(0) = −3 ≠ 0.'],['√3','√3 annule f, pas f′.']],ex:'f′(x) = 3x² − 3 = 3(x − 1)(x + 1) passe de + à − en −1 : f monte puis descend.'},
 {q:'La fonction x ↦ |x| est en 0 :',ok:'continue mais pas dérivable',no:[['dérivable, avec f′(0) = 0','À gauche, la pente vaut −1, à droite +1 : la courbe fait un coin.'],['ni continue ni dérivable','Sa courbe passe par O sans saut : elle est continue.'],['dérivable, avec f′(0) = 1','La pente à gauche vaut −1.']],ex:'Deux pentes différentes à gauche et à droite : pas de tangente unique, donc pas de nombre dérivé.'}],
exos:[
 {t:'Calculs de dérivées',e:'Calculer f′(x), g′(x) et h′(x).',q:['f(x) = 3x⁴ − 2x² + 5x − 1','g(x) = (2x − 1)√x, pour x > 0','h(x) = {{2x − 3//x + 1}}, pour x ≠ −1'],ind:'Repère la forme : somme, produit ou quotient.',cor:[['f′(x) = 12x³ − 4x + 5','On dérive terme à terme avec (x^{n})′ = n x^{n−1}.'],['g = uv avec u = 2x − 1 et v = √x','u′ = 2 et v′ = {{1//2√x}}.'],['g′(x) = 2√x + {{2x − 1//2√x}} = {{6x − 1//2√x}}','Même dénominateur : 2√x × 2√x = 4x, et 4x + 2x − 1 = 6x − 1.'],['h′(x) = {{2(x + 1) − (2x − 3)//(x + 1)²}}','({{u//v}})′ = {{u′v − uv′//v²}}.'],['h′(x) = {{5//(x + 1)²}}','2x + 2 − 2x + 3 = 5.']],pi:'Dans u′v − uv′, mets des parenthèses : −(2x − 3) donne +3.'},
 {t:'Tangente',e:'f(x) = x² − 3x + 1.',q:['1. Calculer f′(x).','2. Donner l’équation de la tangente au point d’abscisse 2.','3. En quel point la tangente est-elle horizontale ?'],ind:'La pente de la tangente au point d’abscisse a vaut f′(a).',cor:[['f′(x) = 2x − 3','Dérivée d’un polynôme.'],['f(2) = −1 et f′(2) = 1','Les deux nombres nécessaires.'],['y = 1 × (x − 2) − 1, soit y = x − 3','y = f′(a)(x − a) + f(a).'],['Tangente horizontale : f′(x) = 0, soit x = {{3//2}}','Une droite horizontale a une pente nulle.'],['Le point est ({{3//2}} ; −{{5//4}})','f({{3//2}}) = {{9//4}} − {{9//2}} + 1 = −{{5//4}}.']],pi:'N’oublie pas le terme f(a) : la tangente passe par le point de la courbe.'},
 {t:'Étude de fonction',e:'f(x) = x³ − 12x + 3 sur ℝ.',q:['1. Calculer les limites en −∞ et en +∞.','2. Calculer f′(x) et étudier son signe.','3. Dresser le tableau de variation.'],ind:'Factorise f′(x) : 3x² − 12 = 3(x² − 4).',cor:[['f se comporte comme x³ : −∞ en −∞, +∞ en +∞','Terme de plus haut degré.'],['f′(x) = 3x² − 12 = 3(x − 2)(x + 2)','On factorise pour lire le signe.'],['f′ > 0 sur ]−∞ ; −2[ et sur ]2 ; +∞[, f′ < 0 sur ]−2 ; 2[','Trinôme du signe de a = 3 à l’extérieur des racines.'],['f croît jusqu’à f(−2) = 19, décroît jusqu’à f(2) = −13, puis croît','Maximum local 19 en −2, minimum local −13 en 2.']],pi:'Le maximum local n’est pas le maximum de f sur ℝ : f tend vers +∞ en +∞.'}]
},

mvt:{
idee:'Un mouvement n’existe que **par rapport à quelque chose** : le référentiel. Ensuite, on le décrit par sa trajectoire et par sa vitesse.',
blocs:[
{t:'Bouger ou ne pas bouger ? Ça dépend de qui regarde',w:'refer',p:[
 'Assis dans un car sur la route de Thiès, tu es immobile par rapport à ton siège. Pour quelqu’un au bord de la route, tu passes à 80 km/h. Les deux ont raison : chacun décrit le mouvement depuis son propre **référentiel**.',
 'Change de référentiel. Pour la route, c’est le car qui avance. Pour le car, ce sont les arbres qui reculent. Avant de dire « ça bouge », il faut toujours dire par rapport à quoi.']},
{t:'Repérer une position et une date',p:[
 'Un **référentiel** est un objet de référence, muni d’un repère d’espace pour donner les positions et d’une horloge pour donner les dates. Le **référentiel terrestre**, le sol ou la salle de classe, sert pour les mouvements de tous les jours. Le **référentiel géocentrique**, centré sur la Terre et dirigé vers des étoiles lointaines, sert pour la Lune et les satellites. Le **référentiel héliocentrique**, centré sur le Soleil, sert pour les planètes.',
 'La trajectoire dépend du référentiel. La valve d’une roue de vélo décrit un cercle pour le cycliste, mais une suite d’arches, une cycloïde, pour le piéton au bord de la route. Les coordonnées x(t) et y(t) du point en fonction du temps sont ses **équations horaires**.']},
{t:'Trajectoire et vitesse sur une chronophotographie',w:'chrono',p:[
 'On photographie un objet à intervalles de temps égaux, ici toutes les 40 ms. L’ensemble des positions dessine la **trajectoire**. L’écart entre deux points, divisé par la durée τ, donne la vitesse.',
 'Des points également espacés sur une droite : mouvement rectiligne uniforme. De plus en plus espacés : l’objet accélère. Également espacés sur un cercle : mouvement circulaire uniforme, où la valeur de la vitesse est constante, mais pas sa direction.']},
{t:'Le vecteur vitesse',p:[
 'Sur une chronophotographie, la vitesse au point M_{i} s’obtient avec les deux points qui l’encadrent : v_{i} ≈ {{M_{i−1}M_{i+1}//2τ}}. Le vecteur vitesse est tangent à la trajectoire, dans le sens du mouvement.',
 'Exemple : τ = 40 ms et M_{2}M_{4} = 3,2 cm en vraie grandeur. v_{3} = {{0,032//0,080}} = 0,4 m/s. Si l’image est à l’échelle, on convertit d’abord la distance mesurée en distance réelle.']},
{t:'Vitesse moyenne et conversions',p:[
 'La vitesse moyenne est la distance parcourue divisée par la durée : v = {{d//t}}. Un car qui fait 90 km en 1 h 30 min roule en moyenne à {{90//1,5}} = 60 km/h.',
 'Pour passer en mètres par seconde, on divise par 3,6, car 1 km/h = {{1 000 m//3 600 s}}. Ainsi 72 km/h = 20 m/s. Dans les formules de physique, on utilise toujours les m/s.'],ol:[
 'km/h → m/s : diviser par 3,6.',
 'm/s → km/h : multiplier par 3,6.',
 'Les durées en secondes : 1 h 30 min = 5 400 s.']},
{t:'Le mouvement rectiligne uniforme en équation',ol:[
 'Pour un mouvement rectiligne uniforme sur un axe Ox : x(t) = v t + x_{0}, où x_{0} est la position à t = 0.',
 'Le graphique de x en fonction de t est une droite de pente v.',
 'Exemple : à t = 0, une voiture part de Dakar (x = 0) vers Thiès à 60 km/h, et une autre part de Thiès (x = 70 km) vers Dakar à 80 km/h.',
 'x_{1} = 60t et x_{2} = 70 − 80t, avec t en heures. Elles se croisent quand x_{1} = x_{2} : 140t = 70, soit t = 0,5 h.',
 'Elles se croisent à 30 minutes du départ, à 30 km de Dakar.']},
{t:'Le mouvement circulaire uniforme',p:[
 'Un point qui tourne régulièrement sur un cercle de rayon R balaie le même angle chaque seconde : c’est la **vitesse angulaire** ω, en rad/s. Sa vitesse sur le cercle vaut v = Rω.',
 'Il fait un tour, soit 2π radians, en une **période** T = {{2π//ω}}. La **fréquence** N = {{1//T}} compte les tours par seconde. Le vecteur vitesse reste tangent au cercle : il tourne avec le point.']},
{t:'Calculer dans le mouvement circulaire',ol:[
 'Une roue de 0,3 m de rayon tourne à 600 tr/min, soit N = 10 tr/s.',
 'T = {{1//N}} = 0,1 s et ω = 2πN = 20π ≈ 62,8 rad/s.',
 'Un point de la jante va à v = Rω ≈ 0,3 × 62,8 ≈ 18,8 m/s.',
 'La Terre fait un tour en 24 h : ω = {{2π//86 400}} ≈ 7,3 × 10^{−5} rad/s. À l’équateur, R ≈ 6 400 km, donc v ≈ 465 m/s : nous tournons très vite sans le sentir.']}],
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
 {q:'Un passager est assis dans un car qui roule. Il est :',ok:'immobile par rapport au car',no:[['immobile par rapport à la route','Pour la route, il avance avec le car.'],['en mouvement par rapport à son siège','Il ne bouge pas par rapport à son siège.'],['immobile dans tous les référentiels','Un mouvement dépend toujours du référentiel choisi.']],ex:'On ne peut pas dire « il bouge » sans préciser par rapport à quoi : c’est le référentiel.'},
 {q:'Pour étudier le mouvement de la Lune autour de la Terre, on choisit le référentiel :',ok:'géocentrique',no:[['terrestre','Le référentiel terrestre est lié au sol et tourne avec la Terre : il convient aux mouvements courts à la surface.'],['lié à la Lune','Dans ce référentiel, la Lune est immobile.'],['lié à un observateur au sol','C’est le référentiel terrestre, qui tourne avec la Terre.']],ex:'Le référentiel géocentrique a son origine au centre de la Terre et ses axes pointent vers des étoiles lointaines.'},
 {q:'Un car parcourt 90 km en 1 h 30 min. Sa vitesse moyenne vaut :',p:1,ok:'60 km/h',no:[['135 km/h','On divise la distance par la durée : 90 ÷ 1,5.'],['69 km/h','1 h 30 min vaut 1,5 h, pas 1,30 h : les minutes ne sont pas des centièmes d’heure.'],['1 km/h','90 km en 90 min, c’est 1 km par minute, soit 60 km par heure.']],ex:'v = {{d//t}} = {{90 km//1,5 h}} = 60 km/h.'},
 {q:'72 km/h, c’est :',ok:'20 m/s',no:[['259,2 m/s','Pour passer des km/h aux m/s, on divise par 3,6.'],['72 000 m/s','Il faut aussi convertir les heures en secondes.'],['7,2 m/s','On divise par 3,6, pas par 10.']],ex:'1 km/h = {{1 000 m//3 600 s}} : on divise par 3,6. 72 ÷ 3,6 = 20 m/s.'},
 {q:'15 m/s, c’est :',p:1,ok:'54 km/h',no:[['4,17 km/h','Pour passer des m/s aux km/h, on multiplie par 3,6.'],['15 000 km/h','Il faut aussi convertir les secondes en heures.'],['900 km/h','15 × 60 ne tient compte ni des mètres ni des heures.']],ex:'15 × 3,6 = 54 km/h.'},
 {q:'Sur une chronophotographie, les positions sont alignées et de plus en plus espacées. Le mouvement est :',ok:'rectiligne accéléré',no:[['rectiligne uniforme','Uniforme : les points seraient également espacés.'],['rectiligne ralenti','Ralenti : les écarts diminueraient.'],['circulaire uniforme','Les points sont sur une droite, pas sur un cercle.']],ex:'Durées égales entre deux images, distances de plus en plus grandes : la vitesse augmente.'},
 {q:'Un mobile a pour équation horaire x = 3t + 2, en mètres et en secondes. Sa vitesse vaut :',ok:'3 m/s',no:[['2 m/s','2 m est la position à t = 0.'],['5 m/s','On ne fait pas la somme des coefficients.'],['3t m/s','La vitesse est constante : elle ne dépend pas de t.']],ex:'x = vt + x_{0} : v = 3 m/s et x_{0} = 2 m.'},
 {q:'Avec x = 3t + 2, la position à t = 4 s vaut :',ok:'14 m',no:[['12 m','Il faut ajouter la position de départ : 3 × 4 + 2.'],['20 m','On multiplie seulement la vitesse par t, pas (3 + 2).'],['9 m','3 × 4 = 12, pas 3 + 4 = 7.']],ex:'x(4) = 3 × 4 + 2 = 14 m.'},
 {q:'Une roue fait 2 tours par seconde. Sa fréquence et sa période valent :',ok:'N = 2 Hz et T = 0,5 s',no:[['N = 0,5 Hz et T = 2 s','Inversés : N compte les tours par seconde, ici 2.'],['N = 2 Hz et T = 2 s','T = {{1//N}} = 0,5 s.'],['N = 4π Hz et T = 0,5 s','4π rad/s est la vitesse angulaire, pas la fréquence.']],ex:'N = 2 tours par seconde, donc un tour dure T = {{1//2}} s.'},
 {q:'Cette roue a pour vitesse angulaire :',ok:'4π rad/s',no:[['2 rad/s','Un tour vaut 2π rad : ω = 2πN.'],['2π rad/s','C’est la vitesse angulaire pour un tour par seconde.'],['π rad/s','ω = 2π × 2 = 4π.']],ex:'ω = {{2π//T}} = 2πN = 4π ≈ 12,6 rad/s.'},
 {q:'La roue a un rayon de 30 cm et ω = 4π rad/s. Un point de la jante a une vitesse d’environ :',p:1,ok:'3,8 m/s',no:[['377 m/s','Le rayon doit être en mètres : 0,30 m, pas 30.'],['1,2 m/s','v = Rω = 0,30 × 4π, pas 0,30 × 4.'],['0,02 m/s','On multiplie R par ω, on ne divise pas.']],ex:'v = Rω = 0,30 × 4π ≈ 3,8 m/s.'},
 {q:'Dans un mouvement circulaire uniforme, le vecteur vitesse :',p:1,ok:'change de direction à chaque instant',no:[['est constant','Sa valeur est constante, mais sa direction tourne avec le point.'],['est nul','Le point se déplace : sa vitesse n’est pas nulle.'],['est dirigé vers le centre','Il est tangent au cercle.']],ex:'Uniforme veut dire « valeur constante ». Le vecteur, lui, reste tangent au cercle et tourne.'}],
exos:[
 {t:'Vitesse moyenne et conversions',e:'Un élève fait le trajet Dakar–Thiès, 70 km, en 1 h 10 min.',q:['1. Convertir la durée en heures, puis en secondes.','2. Calculer la vitesse moyenne en km/h.','3. Convertir cette vitesse en m/s.'],ind:'10 min = {{10//60}} h.',cor:[['1 h 10 min = 1 + {{10//60}} = {{7//6}} h ≈ 1,17 h','10 min, c’est {{1//6}} d’heure, pas 0,10 h.'],['1 h 10 min = 70 × 60 = 4 200 s','70 minutes de 60 secondes.'],['v = 70 ÷ {{7//6}} = 60 km/h','v = {{d//t}}.'],['v = {{60//3,6}} ≈ 16,7 m/s','Pour passer en m/s, on divise par 3,6.'],['Contrôle : {{70 000 m//4 200 s}} ≈ 16,7 m/s','Même résultat directement en unités SI.']],pi:'1 h 10 min ne vaut pas 1,10 h : les minutes ne sont pas des centièmes d’heure.'},
 {t:'Mouvement rectiligne uniforme',e:'Un cycliste roule à 5 m/s, à vitesse constante, sur une route droite. À t = 0, il est à 100 m du point O.',q:['1. Écrire l’équation horaire x(t).','2. Où est-il à t = 1 min ?','3. À quelle date passe-t-il à x = 1 000 m ?'],ind:'x = vt + x_{0}, où x_{0} est la position à t = 0.',cor:[['x(t) = 5t + 100, avec x en m et t en s','x = vt + x_{0}.'],['t = 60 s : x = 5 × 60 + 100 = 400 m','On convertit en secondes avant de remplacer.'],['5t + 100 = 1 000, donc t = 180 s','On résout l’équation en t.'],['t = 3 min','180 ÷ 60 = 3.']],pi:'Remplacer t par 1 au lieu de 60 donnerait 105 m : les unités doivent être cohérentes, ici le mètre et la seconde.'},
 {t:'Mouvement circulaire uniforme',e:'Dans le référentiel géocentrique, un point de l’équateur fait un tour en 24 h. Rayon de la Terre : R = 6 400 km.',q:['1. Donner la période en secondes.','2. Calculer la vitesse angulaire.','3. Calculer la vitesse du point, en m/s puis en km/h.'],ind:'Mets R en mètres et T en secondes avant de calculer.',cor:[['T = 24 × 3 600 = 86 400 s','Une période s’exprime en secondes.'],['ω = {{2π//86 400}} ≈ 7,27 × 10^{−5} rad/s','Un tour vaut 2π rad.'],['v = Rω = 6,4 × 10^{6} × 7,27 × 10^{−5} ≈ 465 m/s','6 400 km = 6,4 × 10^{6} m.'],['v ≈ 465 × 3,6 ≈ 1 675 km/h','On multiplie par 3,6.']],pi:'Avec R = 6 400 au lieu de 6,4 × 10^{6} m, on trouverait 0,47 m/s au lieu de 465 m/s.'}]
},

forc:{
idee:'Une force est une **action** qui peut déformer un objet ou changer son mouvement. On la dessine par une flèche, et les forces vont toujours par paires.',
blocs:[
{t:'Une force, c’est une flèche',p:[
 'Pousser une charrette, tirer une corde, l’aimant qui attire un clou : ce sont des actions mécaniques. On les modélise par une **force**, dessinée comme un vecteur : un point d’application, une direction, un sens et une valeur en newtons (N).',
 'Certaines forces agissent au contact : la main, le support, le fil. D’autres agissent à distance, sans toucher : le poids, la force d’un aimant ou celle d’une charge électrique.']},
{t:'Représenter une force',ol:[
 'On choisit une échelle, par exemple 1 cm pour 10 N.',
 'Poids d’un objet de 2 kg (g = 10 N/kg) : P = 20 N. On dessine une flèche de 2 cm, verticale, vers le bas, à partir du centre de gravité.',
 'Les forces de contact s’appliquent là où les objets se touchent : réaction d’un support, tension d’un fil, frottement, poussée de la main.',
 'Les forces à distance s’appliquent sans contact : le poids, les forces magnétiques et électriques.',
 'Une force peut être **localisée** en un point, comme la tension d’un fil, ou **répartie** sur une surface, comme la réaction du sol sous une caisse.']},
{t:'Masse et poids : deux grandeurs différentes',w:'poids',p:[
 'La **masse** mesure la quantité de matière. Elle se mesure avec une balance, en kilogrammes, et elle est la même partout. Le **poids** est la force d’attraction de la planète : P = m g, en newtons, mesuré avec un dynamomètre.',
 'Emmène l’objet sur la Lune : g y vaut 1,6 N/kg au lieu de 9,8. Le ressort du dynamomètre s’allonge 6 fois moins, mais la balance reste équilibrée, car elle compare deux masses soumises au même g.']},
{t:'La gravitation universelle',p:[
 'Deux corps de masses m et m′, dont les centres sont à la distance d, s’attirent avec une force F = G {{m m′//d²}}, où G = 6,67 × 10^{−11} SI. Le poids d’un objet est, à très peu près, la force d’attraction que la Terre exerce sur lui : g = G {{M_{T}//R_{T}²}} ≈ 9,8 N/kg.',
 'g diminue avec l’altitude h : g_{h} = g_{0} {{R_{T}²//(R_{T} + h)²}}. À h = R_{T}, soit 6 400 km d’altitude, g est divisé par 4, environ 2,45 N/kg. Il varie aussi un peu avec la latitude : environ 9,78 N/kg à l’équateur et à Dakar, 9,83 N/kg aux pôles.']},
{t:'Les forces vont par paires',fig:'recip',p:[
 'Un livre posé sur une table appuie sur elle. En retour, la table pousse le livre vers le haut. Ces deux forces ont la même droite d’action, la même valeur et des sens opposés : c’est le **principe des actions réciproques**.',
 'Attention : elles s’exercent sur deux objets différents, l’une sur la table, l’autre sur le livre. Elles ne s’annulent donc pas entre elles.']},
{t:'Le ressort, un capteur de force',p:[
 'Plus on tire sur un ressort, plus il s’allonge. L’expérience montre que sa tension est proportionnelle à l’allongement : T = k x, où k est la **raideur** en N/m et x l’allongement en mètres.',
 'C’est le principe du dynamomètre : on lit une force en mesurant un allongement. Un ressort de raideur 50 N/m qui s’allonge de 4 cm exerce une tension de 50 × 0,04 = 2 N.']},
{t:'Étalonner un ressort',ol:[
 'On suspend des masses de 50, 100, 150 et 200 g au ressort et on mesure les allongements : 1, 2, 3 et 4 cm.',
 'À l’équilibre, la tension est égale au poids : T = mg = 0,5 ; 1 ; 1,5 et 2 N, avec g = 10 N/kg.',
 'Le graphique de T en fonction de x est une droite qui passe par l’origine : la tension est proportionnelle à l’allongement.',
 'Sa pente donne la raideur : k = {{2 N//0,04 m}} = 50 N/m.',
 'Si on tire trop, le ressort se déforme pour toujours : il ne revient plus à sa longueur. La loi T = kx ne vaut que dans le domaine d’élasticité.']},
{t:'Masse volumique',p:[
 'La masse volumique ρ = {{m//V}} caractérise une matière. Eau : 1 000 kg/m³, soit 1 g/cm³. Aluminium : 2 700 kg/m³. Fer : 7 800 kg/m³. Pour une même masse, un objet en aluminium est presque trois fois plus volumineux qu’un objet en fer.',
 'Exemple : un bloc de fer de 2 kg a un volume V = {{2//7 800}} ≈ 2,6 × 10^{−4} m³, soit 260 cm³. Le même volume d’eau aurait une masse de 260 g seulement.']}],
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
 {q:'Les quatre caractéristiques d’une force sont :',ok:'point d’application, direction, sens, valeur',no:[['masse, poids, direction, sens','La masse n’est pas une caractéristique d’une force.'],['direction, sens, valeur, durée','Il manque le point d’application, et la durée n’en fait pas partie.'],['vitesse, direction, sens, valeur','La vitesse décrit un mouvement, pas une force.']],ex:'Une force se dessine comme un vecteur : origine au point d’application, avec une direction, un sens et une longueur proportionnelle à la valeur.'},
 {q:'Le poids d’un objet de 500 g sur Terre (g = 10 N/kg) vaut :',p:1,ok:'5 N',no:[['5 000 N','La masse doit être en kg : 0,5 kg.'],['500 N','500 g = 0,5 kg.'],['0,05 N','On multiplie par g, on ne divise pas.']],ex:'P = m g = 0,5 × 10 = 5 N.'},
 {q:'On emporte un objet sur la Lune. Sa masse :',p:1,ok:'ne change pas',no:[['est divisée par 6 environ','C’est son poids qui diminue, car g est plus faible sur la Lune.'],['devient nulle','La quantité de matière reste la même.'],['augmente','La quantité de matière ne dépend pas du lieu.']],ex:'La masse est la quantité de matière : elle est la même partout. Le poids P = m g dépend du lieu.'},
 {q:'Sur la Lune (g = 1,6 N/kg), un objet de 2 kg a un poids de :',ok:'3,2 N',no:[['19,6 N','C’est son poids sur Terre, avec g = 9,8 N/kg.'],['1,25 N','On multiplie m par g : 2 × 1,6.'],['2 kg','Un poids est une force, en newtons, pas en kilogrammes.']],ex:'P = m g = 2 × 1,6 = 3,2 N.'},
 {q:'Le poids d’un objet est :',ok:'vertical, vers le bas, appliqué au centre de gravité',no:[['horizontal, appliqué au centre de gravité','Le poids est toujours vertical.'],['vertical, vers le haut, appliqué au centre de gravité','Il est dirigé vers le centre de la Terre, donc vers le bas.'],['vertical, vers le bas, appliqué au point de contact','C’est la réaction du sol qui s’applique au contact.']],ex:'Le poids est une action à distance de la Terre, dirigée vers son centre.'},
 {q:'Un livre est posé sur une table. La force du livre sur la table et celle de la table sur le livre :',p:1,ok:'ont la même valeur et des sens opposés',no:[['se compensent sur le livre','Elles s’exercent sur deux objets différents : elles ne peuvent pas se compenser.'],['ont des valeurs différentes','Principe des actions réciproques : même valeur.'],['sont de même sens','Elles sont de sens opposés.']],ex:'Si A agit sur B avec [[F]], B agit sur A avec −[[F]]. Ce qui équilibre le livre, c’est son poids et la réaction de la table.'},
 {q:'Laquelle de ces forces agit à distance ?',ok:'l’attraction d’un aimant sur un clou',no:[['la poussée d’une main sur une charrette','Il faut un contact entre la main et la charrette.'],['la tension d’un fil','Le fil touche l’objet.'],['la réaction d’une table','La table touche l’objet posé.']],ex:'L’aimant attire le clou sans le toucher, comme la Terre attire les objets.'},
 {q:'Un ressort de raideur 50 N/m s’allonge de 4 cm. Sa tension vaut :',ok:'2 N',no:[['200 N','L’allongement doit être en mètres : 0,04 m.'],['12,5 N','On multiplie k par x, on ne divise pas.'],['54 N','On ne fait pas 50 + 4.']],ex:'T = k x = 50 × 0,04 = 2 N.'},
 {q:'Un ressort s’allonge de 2 cm sous 1 N. Sous 3 N, il s’allonge de :',ok:'6 cm',no:[['3 cm','L’allongement est proportionnel à la force : 3 fois plus de force, 3 fois plus d’allongement.'],['2 cm','L’allongement dépend de la force.'],['5 cm','On ne fait pas 2 + 3.']],ex:'T = k x : x est proportionnel à T. 3 × 2 cm = 6 cm.'},
 {q:'Un bloc de 270 g a un volume de 100 cm³. Sa masse volumique vaut :',ok:'2,7 g/cm³',no:[['27 000 g/cm³','ρ = {{m//V}} : on divise.'],['0,37 g/cm³','On divise m par V, pas V par m.'],['270 g/cm³','On divise par le volume, 100 cm³.']],ex:'ρ = {{270 g//100 cm³}} = 2,7 g/cm³, soit 2 700 kg/m³.'},
 {q:'Un dynamomètre mesure :',ok:'une force, en newtons',no:[['une masse, en kilogrammes','C’est le rôle d’une balance.'],['une longueur, en mètres','Il mesure un allongement, mais l’affiche comme une force.'],['une masse volumique','Il faudrait aussi connaître le volume.']],ex:'Le ressort du dynamomètre s’allonge proportionnellement à la force : on lit la force en newtons.'},
 {q:'Un objet pèse 49 N sur Terre (g = 9,8 N/kg). Sa masse vaut :',ok:'5 kg',no:[['480 kg','On divise P par g : m = {{P//g}}.'],['49 kg','Un poids en newtons n’est pas une masse en kilogrammes.'],['0,2 kg','{{9,8//49}} est le rapport inverse.']],ex:'m = {{P//g}} = {{49//9,8}} = 5 kg.'}],
exos:[
 {t:'Poids sur la Terre et sur la Lune',e:'Un astronaute équipé a une masse de 120 kg. g_{Terre} = 9,8 N/kg et g_{Lune} = 1,6 N/kg.',q:['1. Calculer son poids sur Terre.','2. Calculer son poids sur la Lune.','3. Que vaut sa masse sur la Lune ?'],ind:'P = m g, avec m en kg et g en N/kg.',cor:[['P_{Terre} = 120 × 9,8 = 1 176 N','P = m g.'],['P_{Lune} = 120 × 1,6 = 192 N','Même masse, g plus faible.'],['Sa masse reste 120 kg','La masse ne dépend pas du lieu.'],['{{1 176//192}} ≈ 6 : il pèse environ 6 fois moins sur la Lune','Le rapport des poids est celui des valeurs de g.']],pi:'Sur la Lune, c’est le poids qui diminue, pas la masse.'},
 {t:'Le ressort',e:'Un ressort de longueur à vide 12 cm et de raideur k = 25 N/m porte un objet de 150 g, immobile. g = 10 N/kg.',q:['1. Faire le bilan des forces sur l’objet.','2. Calculer l’allongement du ressort.','3. Quelle est la longueur du ressort ?'],ind:'À l’équilibre, la tension du ressort compense le poids.',cor:[['Le poids [[P]] vers le bas, la tension [[T]] du ressort vers le haut','Deux forces s’exercent sur l’objet.'],['Objet immobile : T = P = 0,150 × 10 = 1,5 N','Les deux forces se compensent.'],['x = {{T//k}} = {{1,5//25}} = 0,06 m = 6 cm','T = k x, avec x en mètres.'],['Longueur : 12 + 6 = 18 cm','Longueur = longueur à vide + allongement.']],pi:'L’allongement n’est pas la longueur du ressort : il s’ajoute à la longueur à vide.'},
 {t:'Masse volumique',e:'Un cube de 2 cm de côté a une masse de 21,6 g.',q:['1. Calculer son volume.','2. Calculer sa masse volumique en g/cm³, puis en kg/m³.','3. De quel métal s’agit-il ? Aluminium : 2 700 kg/m³ ; fer : 7 860 kg/m³.'],ind:'1 g/cm³ = 1 000 kg/m³.',cor:[['V = 2³ = 8 cm³','Volume d’un cube : côté au cube.'],['ρ = {{21,6//8}} = 2,7 g/cm³','ρ = {{m//V}}.'],['2,7 g/cm³ = 2 700 kg/m³','On multiplie par 1 000.'],['C’est de l’aluminium','La valeur correspond à celle de l’aluminium.']],pi:'Le volume d’un cube de 2 cm de côté vaut 2 × 2 × 2 = 8 cm³, pas 6 cm³.'}]
},

equi:{
idee:'Un objet immobile n’est pas un objet sans forces : c’est un objet où **toutes les forces se compensent**. Mises bout à bout, elles forment une boucle fermée.',
blocs:[
{t:'Deux forces : un bras de fer à égalité',p:[
 'Une lampe pend au bout d’un fil. Le poids la tire vers le bas, le fil la tire vers le haut. Elle reste immobile parce que les deux forces ont la même droite d’action, la même valeur et des sens opposés : [[P]] + [[T]] = [[0]].',
 'C’est comme un bras de fer à égalité : chacun tire fort, mais personne ne gagne.']},
{t:'Les forces que l’on rencontre',ol:[
 'Le **poids** [[P]] : vertical, vers le bas, appliqué au centre de gravité, de valeur mg.',
 'La **réaction d’un support** [[R]] : perpendiculaire au support s’il n’y a pas de frottement. Avec frottement, elle est inclinée vers l’arrière du mouvement possible.',
 'La **tension d’un fil** [[T]] : le long du fil, dirigée vers le point d’attache. Un fil qui passe sur une poulie sans frottement garde la même tension de chaque côté.',
 'La **tension d’un ressort** : le long du ressort, de valeur kx.',
 'Pour faire le bilan, on cherche d’abord le poids, puis tout ce qui touche le système : chaque contact donne une force.']},
{t:'Trois forces : un triangle fermé',w:'plan',p:[
 'Un bloc est retenu sur un plan incliné par un câble. Trois forces agissent : le poids [[P]], la réaction [[R]] du support, perpendiculaire au plan quand il n’y a pas de frottement, et la tension [[T]] du câble.',
 'Mets les trois flèches bout à bout : à l’équilibre, la dernière revient au point de départ. Le triangle est fermé, donc [[P]] + [[R]] + [[T]] = [[0]]. Change la pente : le triangle se déforme, mais il reste fermé.']},
{t:'Les droites d’action se croisent en un point',fig:'lustre',p:[
 'Un lustre est suspendu par deux câbles. Prolonge les droites d’action des trois forces : elles se coupent en un même point. Les forces sont **concourantes**, et elles sont dans un même plan.',
 'C’est une condition nécessaire : si les droites ne se coupaient pas en un même point, les forces feraient tourner l’objet.']},
{t:'Trois forces, une lampe et deux câbles',ol:[
 'Une lampe de poids 20 N est suspendue par deux câbles qui font 30° et 60° avec la verticale.',
 'Horizontalement : T_{1} sin 30° = T_{2} sin 60°, donc T_{1} = √3 T_{2}.',
 'Verticalement : T_{1} cos 30° + T_{2} cos 60° = 20, soit {{3//2}} T_{2} + {{1//2}} T_{2} = 20.',
 'Donc T_{2} = 10 N et T_{1} = 10√3 ≈ 17,3 N.',
 'Le câble le plus proche de la verticale porte la plus grande part du poids. On peut vérifier graphiquement : le triangle des forces, tracé à l’échelle, se ferme.']},
{t:'La méthode : projeter sur deux axes',p:[
 'On choisit un axe le long du plan incliné et un axe perpendiculaire. Chaque force se projette : le poids donne −mg sin α le long du plan et −mg cos α perpendiculairement.',
 'Le long du plan : T − mg sin α = 0, donc T = mg sin α. Perpendiculairement : R − mg cos α = 0, donc R = mg cos α. Vérifie avec α = 0 : sur un plan horizontal, T = 0 et R = mg.'],ol:[
 'Préciser le système étudié et le référentiel.',
 'Faire le bilan des forces et les représenter.',
 'Écrire la condition d’équilibre : la somme vectorielle est nulle.',
 'Projeter sur deux axes bien choisis, puis résoudre.']},
{t:'Équilibre avec frottement',p:[
 'Un bloc de 2 kg reste immobile sur un plan incliné à 20°, sans câble, grâce au frottement. Il ne subit que deux forces : le poids et la réaction du plan. À l’équilibre, la réaction est donc verticale, vers le haut, et vaut R = P = 20 N (g = 10 N/kg).',
 'On la décompose en deux parties : la composante normale, perpendiculaire au plan, R_{N} = mg cos 20° ≈ 18,8 N, et la force de frottement, le long du plan, f = mg sin 20° ≈ 6,8 N. Si l’on augmente la pente, f doit grandir ; au-delà d’un certain angle, le frottement ne suffit plus et le bloc glisse.']}],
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
 {q:'Une lampe pend, immobile, au bout d’un fil. Le poids [[P]] et la tension [[T]] :',ok:'se compensent : [[P]] + [[T]] = [[0]]',no:[['ont le même sens','Le poids tire vers le bas, le fil vers le haut.'],['ont des valeurs différentes','À l’équilibre, elles se compensent : même valeur.'],['n’ont pas la même droite d’action','Sinon, elles feraient tourner la lampe.']],ex:'Deux forces à l’équilibre : même droite d’action, même valeur, sens opposés.'},
 {q:'Un objet de 2 kg est suspendu, immobile, à un fil (g = 10 N/kg). La tension du fil vaut :',ok:'20 N',no:[['2 N','T = P = m g = 2 × 10.'],['0 N','Le fil retient l’objet : il est tendu.'],['10 N','Il faut multiplier g par la masse, 2 kg.']],ex:'À l’équilibre, T = P = 20 N.'},
 {q:'Trois forces non parallèles maintiennent un solide en équilibre. Elles sont :',ok:'coplanaires et concourantes',no:[['parallèles','L’énoncé dit non parallèles. Leurs droites d’action se coupent en un point.'],['de même valeur','Rien n’impose des valeurs égales.'],['perpendiculaires deux à deux','Trois droites d’un même plan ne peuvent pas être perpendiculaires deux à deux.']],ex:'Si leurs droites d’action ne se coupaient pas en un même point, les forces feraient tourner le solide.'},
 {q:'À l’équilibre sous trois forces, les vecteurs mis bout à bout forment :',ok:'un triangle fermé',no:[['une ligne droite','Ce serait le cas de forces parallèles.'],['un triangle ouvert','Un triangle ouvert veut dire une somme non nulle : le solide ne serait pas en équilibre.'],['un carré','Trois vecteurs forment au plus un triangle.']],ex:'La somme est nulle : la dernière flèche revient au point de départ.'},
 {q:'Sur un plan incliné sans frottement, la réaction [[R]] du support est :',p:1,ok:'perpendiculaire au plan',no:[['verticale','Sans frottement, la réaction est perpendiculaire au support, pas à l’horizontale.'],['parallèle au plan','C’est la direction d’un câble parallèle au plan, ou d’un frottement.'],['égale au poids','R = mg cos α, plus petite que le poids.']],ex:'Sans frottement, le support ne peut que repousser l’objet perpendiculairement à sa surface.'},
 {q:'Un solide de 4 kg est retenu sur un plan incliné à 30°, sans frottement, par un câble parallèle au plan (g = 10 N/kg). T vaut :',p:1,ok:'20 N',no:[['34,6 N','C’est R = mg cos α. Le long du plan, c’est sin α qui intervient.'],['40 N','Le câble ne retient pas tout le poids, seulement sa composante le long du plan.'],['4 N','Il faut multiplier par g : P = 40 N.']],ex:'T = mg sin α = 40 × 0,5 = 20 N.'},
 {q:'Pour ce même solide, R vaut environ :',ok:'34,6 N',no:[['20 N','C’est T = mg sin α.'],['40 N','R = mg cos α, plus petit que mg.'],['0 N','Le support pousse le solide : R n’est pas nulle.']],ex:'R = mg cos α = 40 × cos 30° ≈ 34,6 N.'},
 {q:'Si le plan devient horizontal (α = 0), alors :',ok:'T = 0 et R = mg',no:[['T = mg et R = 0','sin 0 = 0 et cos 0 = 1.'],['T = R = mg','sin 0 = 0 : le câble ne sert plus à rien.'],['T = R = 0','Le support porte tout le poids.']],ex:'C’est un bon contrôle des formules : sur une table, le support porte tout le poids et le câble est inutile.'},
 {q:'La première étape de l’étude d’un équilibre est de :',ok:'préciser le système et le référentiel',no:[['projeter sur deux axes','On projette après avoir fait le bilan des forces.'],['calculer la tension','On ne calcule qu’à la fin.'],['écrire T = P','Ce n’est vrai que dans certains cas.']],ex:'Système, bilan des forces, condition d’équilibre, projection : toujours dans cet ordre.'},
 {q:'Sur un axe parallèle au plan incliné, orienté vers le haut du plan, le poids se projette en :',p:1,ok:'−mg sin α',no:[['−mg cos α','C’est la projection sur l’axe perpendiculaire au plan.'],['mg','Le poids n’est pas parallèle au plan.'],['mg sin α','Le poids tire vers le bas du plan : sa projection est négative sur cet axe.']],ex:'Le poids fait l’angle α avec la normale au plan : sa composante le long du plan vaut mg sin α, vers le bas.'},
 {q:'Un lustre est suspendu à deux câbles symétriques. Si les câbles se rapprochent de l’horizontale, leurs tensions :',ok:'augmentent',no:[['diminuent','Plus un câble est couché, moins il aide à porter le poids : il doit tirer plus fort.'],['restent égales à la moitié du poids','Seulement si les câbles sont verticaux.'],['deviennent nulles','Les câbles portent toujours le lustre.']],ex:'Seule la partie verticale des tensions porte le lustre : 2T sin β = P. Si β diminue, T augmente.'},
 {q:'La somme des forces sur un solide est nulle, mais leurs droites d’action ne sont pas concourantes. Le solide :',ok:'peut se mettre à tourner',no:[['reste forcément immobile','Des forces non concourantes produisent un effet de rotation.'],['accélère en ligne droite','La somme des forces est nulle : son centre ne part pas.'],['tombe','La somme des forces est nulle : son centre de gravité n’accélère pas.']],ex:'Somme nulle et forces concourantes : les deux conditions sont nécessaires à l’équilibre.'}],
exos:[
 {t:'Plan incliné',e:'Un solide de 3 kg est maintenu immobile sur un plan incliné de 20° par un câble parallèle au plan. Pas de frottement. g = 10 N/kg.',q:['1. Faire le bilan des forces.','2. Écrire la condition d’équilibre.','3. Calculer T et R.'],ind:'Choisis un axe le long du plan et un axe perpendiculaire au plan.',cor:[['Poids [[P]], réaction [[R]] perpendiculaire au plan, tension [[T]] parallèle au plan','Sans frottement, [[R]] est perpendiculaire au support.'],['[[P]] + [[R]] + [[T]] = [[0]]','Le solide est immobile.'],['Le long du plan : T − mg sin α = 0','Axe parallèle au plan, orienté vers le haut.'],['T = 30 × sin 20° ≈ 10,3 N','mg = 3 × 10 = 30 N.'],['Perpendiculairement : R = mg cos α = 30 × cos 20° ≈ 28,2 N','R − mg cos α = 0.']],pi:'Le long du plan, c’est sin α ; perpendiculairement, c’est cos α. Contrôle avec α = 0 : T = 0 et R = mg.'},
 {t:'Trois forces concourantes',e:'Un anneau est tiré par trois fils dans un plan horizontal. [[F_{1}]] vaut 6 N vers l’est, [[F_{2}]] vaut 8 N vers le nord. L’anneau est immobile.',q:['1. Quelle relation vérifient les trois forces ?','2. Calculer la valeur de [[F_{3}]].','3. Donner sa direction.'],ind:'Mets [[F_{1}]] et [[F_{2}]] bout à bout : [[F_{3}]] ferme le triangle.',cor:[['[[F_{1}]] + [[F_{2}]] + [[F_{3}]] = [[0]]','L’anneau est immobile.'],['[[F_{3}]] = −([[F_{1}]] + [[F_{2}]])','[[F_{3}]] compense la somme des deux autres.'],['F_{3} = √(6² + 8²) = 10 N','[[F_{1}]] et [[F_{2}]] sont perpendiculaires : Pythagore.'],['[[F_{3}]] est dirigée vers le sud-ouest, à environ 53° de l’ouest vers le sud','tan θ = {{8//6}}, d’où θ ≈ 53°.']],pi:'F_{3} ne vaut pas 6 + 8 = 14 N : on additionne des vecteurs, pas des valeurs.'},
 {t:'Lustre et deux câbles',e:'Un lustre de 4 kg est suspendu à deux câbles symétriques, qui font chacun un angle de 30° avec l’horizontale. g = 10 N/kg.',q:['1. Faire le bilan des forces sur le lustre.','2. Projeter la condition d’équilibre sur un axe vertical.','3. Calculer la tension de chaque câble.'],ind:'Seule la partie verticale de chaque tension porte le lustre.',cor:[['Poids [[P]], tensions [[T_{1}]] et [[T_{2}]], de même valeur T','Les câbles sont symétriques.'],['Verticalement : 2T sin 30° − P = 0','Chaque câble tire vers le haut avec T sin 30°.'],['2T × 0,5 = 40, donc T = 40 N','P = 4 × 10 = 40 N.'],['Horizontalement : T cos 30° − T cos 30° = 0','Les composantes horizontales se compensent.']],pi:'Chaque câble ne porte pas la moitié du poids, 20 N : couché à 30°, il doit tirer avec 40 N.'}]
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
{t:'Calculer un bras de levier',ol:[
 'Une clé de 25 cm, une force de 80 N perpendiculaire à la clé : d = 0,25 m, M = 80 × 0,25 = 20 N·m.',
 'Même force, mais qui fait 60° avec la clé : d = 0,25 × sin 60° ≈ 0,22 m, donc M ≈ 17,3 N·m.',
 'Force dirigée le long de la clé, vers l’axe : d = 0, donc M = 0. La force ne fait pas tourner.',
 'En général, M = F × L × sin α, où L est la distance de l’axe au point d’application et α l’angle entre la force et la clé.']},
{t:'Le couple : deux forces qui font tourner',p:[
 'Pour tourner un volant, on pousse d’un côté et on tire de l’autre : deux forces parallèles, de sens contraires et de même valeur. Leur somme est nulle, donc le volant ne se déplace pas, mais il tourne.',
 'Ce système s’appelle un **couple**. Son moment vaut F × d, où d est la distance entre les deux droites d’action.']},
{t:'Le théorème des moments',p:[
 'On choisit un sens de rotation positif. Une force qui fait tourner dans ce sens a un moment positif, sinon son moment est négatif.',
 'Un solide mobile autour d’un axe fixe est en équilibre si la somme algébrique des moments est nulle. La somme des forces doit aussi être nulle : c’est l’axe qui fournit la force qui manque.'],ol:[
 'Choisir le sens positif de rotation.',
 'Trouver le bras de levier de chaque force.',
 'Écrire que la somme algébrique des moments est nulle.',
 'Résoudre pour trouver l’inconnue.']},
{t:'Un exemple complet : la brouette',ol:[
 'La roue est l’axe O. La charge, de poids 600 N, est à 0,4 m de l’axe, horizontalement. Les mains soulèvent les poignées à 1,2 m de l’axe.',
 'Théorème des moments : F × 1,2 = 600 × 0,4, donc F = 200 N. On soulève trois fois moins que le poids de la charge.',
 'La somme des forces est nulle : la roue reçoit du sol une réaction R = 600 − 200 = 400 N.',
 'Le levier multiplie la force : plus le bras de levier de la main est long, moins il faut forcer. Mais la main doit monter de plus haut que la charge, et le travail reste le même.']},
{t:'Une barre qui a un poids',p:[
 'Le poids d’une barre homogène s’applique en son milieu. Une barre de 2 m et de 50 N repose sur un appui placé à 0,5 m de son extrémité gauche. À l’extrémité droite pend une charge de 20 N. Quelle force F faut-il accrocher à l’extrémité gauche pour l’équilibre ?',
 'Le poids de la barre agit en son milieu, à 0,5 m à droite de l’appui : moment 50 × 0,5 = 25 N·m. La charge de 20 N agit à 1,5 m à droite : moment 30 N·m. À gauche, F agit à 0,5 m : F × 0,5 = 25 + 30, donc F = 110 N. Sans le poids de la barre, on trouverait 60 N : presque deux fois moins.']}],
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
 {q:'Une force de 30 N a sa droite d’action à 40 cm de l’axe. Son moment vaut :',p:1,ok:'12 N·m',no:[['1 200 N·m','La distance doit être en mètres : 0,40 m.'],['70 N·m','On multiplie la force par la distance, on n’additionne pas.'],['0,75 N·m','On multiplie, on ne divise pas.']],ex:'M = F × d = 30 × 0,40 = 12 N·m.'},
 {q:'Le bras de levier d’une force est la distance entre l’axe et :',p:1,ok:'la droite d’action de la force',no:[['l’extrémité de la barre','Si on tire de biais, le bras de levier est plus court que la barre.'],['le point d’application de la force','On mesure perpendiculairement à la droite d’action, pas jusqu’au point d’application.'],['le centre de gravité du solide','Le centre de gravité ne sert que pour le moment du poids.']],ex:'d se mesure perpendiculairement à la droite d’action : tirer de biais réduit d.'},
 {q:'Une force dont la droite d’action passe par l’axe :',ok:'ne fait pas tourner le solide',no:[['fait tourner le solide très vite','d = 0, donc M = F × 0 = 0.'],['a un moment égal à F','M = F × d, avec d = 0.'],['n’existe pas','Elle existe, mais son moment est nul.']],ex:'Pousser une porte vers ses gonds ne l’ouvre pas, même très fort.'},
 {q:'Pour desserrer un écrou avec une clé, il vaut mieux :',ok:'tirer au bout de la clé, perpendiculairement',no:[['tirer près de l’écrou','Le bras de levier serait petit : il faudrait plus de force.'],['tirer dans l’axe de la clé','La droite d’action passerait par l’axe : le moment serait nul.'],['tirer de biais au bout de la clé','Le bras de levier diminue quand on tire de biais.']],ex:'Le moment est maximal quand le bras de levier est le plus grand : au bout, à angle droit.'},
 {q:'Une barre est en équilibre autour de O. À gauche, 50 N agissent à 60 cm de O. Une force de 75 N à droite doit agir à :',ok:'40 cm',no:[['90 cm','Le plus lourd se place plus près de l’axe, pas plus loin.'],['60 cm','Ce serait juste si les deux forces étaient égales.'],['20 cm','75 × 0,20 = 15 N·m, alors qu’il faut 30 N·m.']],ex:'50 × 0,60 = 30 N·m, donc d = {{30//75}} = 0,40 m.'},
 {q:'On a choisi un sens positif de rotation. Une force qui fait tourner dans l’autre sens a un moment :',ok:'négatif',no:[['positif','On compte négativement ce qui tourne dans l’autre sens.'],['nul','Elle fait tourner : son moment n’est pas nul.'],['égal à F','Le moment dépend aussi du bras de levier.']],ex:'Le signe dit le sens de rotation : c’est ce qui permet aux moments de se compenser.'},
 {q:'Un solide mobile autour d’un axe fixe est en équilibre si :',ok:'la somme algébrique des moments est nulle',no:[['toutes les forces sont nulles','Les forces peuvent être grandes : ce sont leurs moments qui se compensent.'],['tous les moments sont positifs','Ils doivent se compenser : certains positifs, d’autres négatifs.'],['toutes les forces ont la même valeur','Une petite force loin de l’axe équilibre une grande force proche.']],ex:'Théorème des moments : ce qui fait tourner dans un sens compense ce qui fait tourner dans l’autre.'},
 {q:'Un couple de forces est formé de deux forces :',p:1,ok:'parallèles, de sens contraires et de même valeur',no:[['parallèles, de même sens et de même valeur','Elles feraient avancer le solide au lieu de le faire tourner sur place.'],['perpendiculaires et de même valeur','Les deux forces d’un couple sont parallèles.'],['opposées et sur la même droite d’action','Elles s’annuleraient complètement, sans effet de rotation.']],ex:'Leur somme est nulle, mais leurs droites d’action sont distinctes : elles font tourner.'},
 {q:'Deux mains tournent un volant de 40 cm de diamètre, chacune avec 15 N. Le moment du couple vaut :',ok:'6 N·m',no:[['3 N·m','d est la distance entre les deux droites d’action, le diamètre : 15 × 0,40.'],['600 N·m','La distance doit être en mètres.'],['0 N·m','La somme des forces est nulle, mais pas leur moment.']],ex:'M = F × d = 15 × 0,40 = 6 N·m.'},
 {q:'La somme des deux forces d’un couple est :',ok:'nulle',no:[['égale à 2F','Les deux forces sont de sens contraires.'],['égale à F × d','C’est le moment du couple, pas la somme des forces.'],['égale à F','Deux forces opposées de même valeur se compensent.']],ex:'C’est pour cela qu’un couple fait tourner sans déplacer : le volant reste en place.'},
 {q:'À l’équilibre d’un solide mobile autour d’un axe, la force exercée par l’axe :',ok:'compense la somme des autres forces',no:[['est toujours nulle','L’axe porte le solide : il exerce une force.'],['a un moment non nul','Elle passe par l’axe : son moment est nul.'],['compense seulement le poids','Elle compense toutes les autres forces, pas seulement le poids.']],ex:'La somme des forces doit être nulle aussi : c’est l’axe qui fournit la force qui manque.'},
 {q:'Un adulte de 800 N et un enfant de 400 N s’équilibrent sur une balançoire à bascule. L’enfant est à 2 m de l’axe. L’adulte est à :',ok:'1 m',no:[['4 m','Le plus lourd s’assoit plus près de l’axe : 800 × d = 400 × 2.'],['2 m','À distances égales, l’adulte ferait basculer la balançoire.'],['0,5 m','800 × 0,5 = 400 N·m, alors qu’il faut 800 N·m.']],ex:'800 × d = 400 × 2 = 800 N·m, donc d = 1 m.'}],
exos:[
 {t:'Théorème des moments',e:'Une barre horizontale de poids négligeable tourne autour d’un axe O. À 50 cm à gauche de O, on suspend une masse de 3 kg. g = 10 N/kg.',q:['1. Calculer le moment du poids de cette masse.','2. À quelle distance à droite de O faut-il suspendre 5 kg pour l’équilibre ?','3. Quelle force l’axe exerce-t-il sur la barre ?'],ind:'Écris que les moments se compensent.',cor:[['M_{1} = 30 × 0,50 = 15 N·m','P = 3 × 10 = 30 N, bras de levier 0,50 m.'],['M_{2} = 50 × d','P = 5 × 10 = 50 N.'],['Sens positif choisi : M_{1} − M_{2} = 0','Les deux poids font tourner en sens contraires.'],['50 d = 15, donc d = 0,30 m = 30 cm','Le plus lourd est plus près de l’axe.'],['L’axe exerce 30 + 50 = 80 N vers le haut','La somme des forces doit aussi être nulle.']],pi:'L’axe ne fait pas tourner, son moment est nul, mais il porte la barre : sa force compense les deux poids.'},
 {t:'Bras de levier',e:'On pousse une porte de 80 cm de large avec une force de 20 N. Elle tourne autour de ses gonds.',q:['1. Calculer le moment quand on pousse au bord, perpendiculairement à la porte.','2. Même force au milieu de la porte : que devient le moment ?','3. Pourquoi est-il impossible d’ouvrir la porte en poussant vers les gonds ?'],ind:'Le bras de levier est la distance entre l’axe et la droite d’action.',cor:[['M = 20 × 0,80 = 16 N·m','Bras de levier : toute la largeur, 0,80 m.'],['M = 20 × 0,40 = 8 N·m','Le bras de levier est divisé par 2, le moment aussi.'],['Vers les gonds, la droite d’action passe par l’axe : d = 0, donc M = 0','La force ne fait pas tourner, même très grande.']],pi:'On ne mesure pas jusqu’au point d’application mais jusqu’à la droite d’action, perpendiculairement.'},
 {t:'Couple',e:'Pour fermer un robinet, deux doigts distants de 3 cm exercent un couple, chacun avec 10 N.',q:['1. Pourquoi le robinet tourne-t-il sans se déplacer ?','2. Calculer le moment du couple.','3. Quelle force suffirait avec une poignée qui écarte les doigts de 6 cm ?'],ind:'Moment d’un couple : F × d.',cor:[['Les deux forces sont opposées : leur somme est nulle','Le robinet ne se déplace pas.'],['Leurs droites d’action sont distinctes : elles font tourner','C’est un couple.'],['M = 10 × 0,03 = 0,3 N·m','d est la distance entre les deux droites d’action.'],['Avec d = 0,06 m : F = {{0,3//0,06}} = 5 N','Doubler la distance divise la force par 2.']],pi:'Pour un couple, d est la distance entre les deux droites d’action, pas la distance de chaque force à l’axe.'}]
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
{t:'Compter les électrons',p:[
 'Toute charge électrique est un multiple de la **charge élémentaire** e = 1,6 × 10^{−19} C. Un électron porte −e, un proton +e. Un corps qui a perdu n électrons porte la charge Q = n × e ; un corps qui en a gagné n porte Q = −n × e.',
 'Pendant une durée t, un courant d’intensité I transporte la charge Q = I × t. Le nombre d’électrons qui ont traversé une section du fil vaut donc n = {{Q//e}} = {{I × t//e}}.'],ol:[
 'Exemple : une lampe est parcourue par I = 0,5 A pendant 1 min.',
 'Q = I × t = 0,5 × 60 = 30 C, avec t en secondes.',
 'n = {{30//1,6 × 10^{−19}}} ≈ 1,9 × 10^{20} électrons.',
 'Un nombre immense : c’est pourquoi on compte en coulombs plutôt qu’en électrons.']},
{t:'Les tensions s’ajoutent comme des marches',fig:'tensions',p:[
 'La tension entre deux points se mesure avec un voltmètre branché en dérivation. Dans un circuit en série, les tensions s’ajoutent : U_{AC} = U_{AB} + U_{BC}.',
 'Imagine un escalier : descendre de A à C, c’est descendre de A à B, puis de B à C. La tension de la pile se partage entre les dipôles en série.']},
{t:'Tension et potentiel',p:[
 'Chaque point d’un circuit a un **potentiel** V, comme chaque marche d’un escalier a une altitude. La tension entre A et B est la différence de potentiel : U_{AB} = V_{A} − V_{B}. On la représente par une flèche qui pointe vers A, le premier point écrit.',
 'Inverser l’ordre des points change le signe : U_{BA} = −U_{AB}. Les deux bouts d’un fil de connexion sont à la même altitude : la tension aux bornes d’un fil est nulle, comme celle d’un interrupteur fermé. Un interrupteur ouvert, lui, peut avoir toute la tension du générateur à ses bornes.',
 'On choisit souvent un point de référence, la **masse**, de potentiel nul. Les autres potentiels se mesurent par rapport à elle.']},
{t:'La loi des mailles',p:[
 'Une **maille** est un chemin fermé du circuit, qui part d’un point et y revient. Faire le tour d’un escalier pour revenir à la même marche, c’est n’avoir ni monté ni descendu au total. De même, la somme des tensions rencontrées le long d’une maille est nulle : U_{AB} + U_{BC} + U_{CA} = (V_{A} − V_{B}) + (V_{B} − V_{C}) + (V_{C} − V_{A}) = 0.'],ol:[
 'Nommer les points de la maille dans l’ordre du parcours : A, B, C… puis revenir au point de départ.',
 'Écrire la somme des tensions dans cet ordre, par exemple U_{AB} + U_{BC} + U_{CA} = 0.',
 'Remplacer chaque tension par sa valeur, avec son signe : si on connaît U_{AB}, alors U_{BA} = −U_{AB}.',
 'Exemple : un générateur impose U_{PN} = 12 V à deux lampes en série, avec U_{PA} = 7 V. En parcourant P, A, N puis P : U_{PA} + U_{AN} + U_{NP} = 0, soit 7 + U_{AN} − 12 = 0, donc U_{AN} = 5 V.']},
{t:'Brancher les appareils de mesure',p:[
 'L’ampèremètre compte ce qui passe : il doit être traversé par le courant, donc branché **en série**. Sa résistance est très faible : branché en dérivation, il ferait un court-circuit et pourrait griller.',
 'Le voltmètre compare deux points : il se branche **en dérivation**, entre ces deux points. Le courant entre par la borne V ou mA et ressort par la borne COM.']},
{t:'Lire un appareil à aiguille',p:[
 'Un multimètre à aiguille possède plusieurs **calibres**. Le calibre est la plus grande valeur que l’appareil peut mesurer dans cette position. On commence toujours par le plus grand calibre, puis on descend pour gagner en précision, sans jamais choisir un calibre plus petit que la valeur mesurée.',
 'L’aiguille s’arrête sur la graduation n d’une échelle qui en compte N. La valeur mesurée s’obtient par proportionnalité : valeur = {{calibre × n//N}}.'],ol:[
 'Exemple : calibre 3 A, échelle de 100 divisions, aiguille sur la division 40.',
 'I = {{3 × 40//100}} = 1,2 A.',
 'Sur le calibre 1 A, l’aiguille sortirait de l’échelle : ce calibre est trop petit pour 1,2 A.']},
{t:'L’oscilloscope : voir une tension',p:[
 'L’oscilloscope trace la tension en fonction du temps. Verticalement, chaque division représente un certain nombre de volts : c’est la **sensibilité verticale**, par exemple 2 V/div. Horizontalement, chaque division représente une durée : c’est la **vitesse de balayage**, par exemple 5 ms/div.',
 'Une tension continue donne un trait horizontal. S’il est 3 divisions au-dessus de la ligne zéro avec 2 V/div, la tension vaut U = 3 × 2 = 6 V. Au-dessous de la ligne zéro, elle serait négative.']},
{t:'Tension continue, tension alternative',p:[
 'Une tension **continue**, comme celle d’une pile, garde toujours le même signe et la même valeur. Une tension **alternative** change de signe au cours du temps. La tension du secteur est **sinusoïdale** : elle se répète à l’identique à chaque **période** T.',
 'La **fréquence** f = {{1//T}}, en hertz (Hz), compte le nombre de périodes par seconde : 50 Hz au Sénégal, soit T = 0,02 s. Sur l’écran, on lit la valeur maximale U_{max} en divisions verticales et la période en divisions horizontales.',
 'Un voltmètre en position alternatif affiche la **valeur efficace** U_{eff} = {{U_{max}//√2}}. Les 220 V du secteur sont une valeur efficace : la tension monte en réalité jusqu’à U_{max} ≈ 311 V.']}],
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
 {q:'Une règle frottée attire des petits morceaux de papier. Pendant le frottement, elle a :',ok:'gagné ou perdu des électrons',no:[['gagné des protons','Les protons restent dans les noyaux : seuls des électrons passent d’un corps à l’autre.'],['créé des charges','Le frottement déplace des charges, il n’en crée pas.'],['perdu des neutrons','Les neutrons n’ont pas de charge et ne quittent pas les noyaux.']],ex:'Le frottement arrache des électrons à un corps et les donne à l’autre : l’un devient négatif, l’autre positif.'},
 {q:'Deux corps chargés négativement :',ok:'se repoussent',no:[['s’attirent','Charges de même signe : répulsion.'],['n’agissent pas l’un sur l’autre','Deux corps chargés agissent toujours l’un sur l’autre.'],['se déchargent à distance','Sans contact, ils gardent leurs charges.']],ex:'Charges de même signe : répulsion. Charges de signes contraires : attraction.'},
 {q:'Une règle chargée attire un petit papier neutre, car :',ok:'les charges du papier se séparent à son approche',no:[['le papier est chargé','Il est neutre au départ.'],['deux corps neutres s’attirent toujours','Deux corps neutres ne s’attirent pas électriquement.'],['le papier est un bon conducteur','Le papier est isolant, mais ses charges se décalent un peu dans les molécules.']],ex:'Les charges de signe contraire se rapprochent de la règle, les autres s’éloignent : l’attraction l’emporte.'},
 {q:'Dans un fil métallique, le courant est dû au déplacement :',ok:'d’électrons libres',no:[['de protons','Les protons sont fixés dans les noyaux.'],['d’ions positifs','Dans un métal, les ions restent en place.'],['d’atomes entiers','Les atomes vibrent sur place, ils ne circulent pas.']],ex:'Un métal est un conducteur : certains électrons y circulent librement.'},
 {q:'À l’extérieur du générateur, le sens conventionnel du courant va :',p:1,ok:'de la borne + vers la borne −',no:[['de la borne − vers la borne +','C’est le sens de déplacement des électrons.'],['dans les deux sens à la fois','En courant continu, le sens est fixe.'],['toujours de gauche à droite','Le sens dépend des bornes, pas du dessin.']],ex:'Ce sens a été fixé avant la découverte des électrons, qui circulent en sens inverse.'},
 {q:'Une charge de 30 C traverse un fil en 1 min. L’intensité vaut :',ok:'0,5 A',no:[['30 A','Il faut diviser par la durée, en secondes.'],['1 800 A','On divise Q par t, on ne multiplie pas.'],['2 A','On divise Q par t, pas t par Q.']],ex:'I = {{Q//t}} = {{30 C//60 s}} = 0,5 A.'},
 {q:'Combien d’électrons portent une charge de −1,6 × 10^{−9} C ? (e = 1,6 × 10^{−19} C)',ok:'10^{10}',no:[['10^{−28}','On divise par e, on ne multiplie pas.'],['10^{28}','{{10^{−9}//10^{−19}}} = 10^{−9 + 19} = 10^{10}.'],['10^{−10}','Un nombre d’électrons est un grand nombre entier.']],ex:'n = {{|Q|//e}} = {{1,6 × 10^{−9}//1,6 × 10^{−19}}} = 10^{10}.'},
 {q:'À un nœud arrivent 2 A et 1,5 A. Un seul fil en repart. Il transporte :',ok:'3,5 A',no:[['0,5 A','Ce qui arrive repart : on additionne.'],['3 A','2 + 1,5 = 3,5.'],['1,75 A','On ne fait pas de moyenne.']],ex:'Loi des nœuds : la somme des intensités qui arrivent égale celle des intensités qui repartent.'},
 {q:'Deux lampes sont en dérivation sur un générateur de 6 V. Chaque lampe a à ses bornes :',p:1,ok:'6 V',no:[['3 V','En dérivation, la tension ne se partage pas : chaque branche a la même tension.'],['12 V','La tension ne s’ajoute pas en dérivation.'],['0 V','Les lampes sont branchées directement sur le générateur.']],ex:'En dérivation, même tension ; c’est l’intensité qui se partage.'},
 {q:'En série, U_{AB} = 4 V et U_{BC} = 5 V. U_{AC} vaut :',ok:'9 V',no:[['1 V','Les tensions s’ajoutent : U_{AC} = U_{AB} + U_{BC}.'],['20 V','On additionne, on ne multiplie pas.'],['−9 V','C’est U_{CA}, pas U_{AC}.']],ex:'Descendre de A à C, c’est descendre de A à B, puis de B à C.'},
 {q:'U_{AB} = 5 V. U_{BA} vaut :',p:1,ok:'−5 V',no:[['5 V','Inverser l’ordre des points change le signe : U_{BA} = V_{B} − V_{A}.'],['0 V','La tension entre A et B n’est pas nulle.'],['10 V','On ne double pas la tension.']],ex:'U_{BA} = V_{B} − V_{A} = −(V_{A} − V_{B}) = −U_{AB}.'},
 {q:'Pour mesurer l’intensité dans une lampe, on branche l’ampèremètre :',ok:'en série avec la lampe',no:[['en dérivation aux bornes de la lampe','Sa résistance est très faible : il ferait un court-circuit.'],['à la place de la lampe','Le courant doit traverser à la fois la lampe et l’appareil.'],['directement entre les bornes du générateur','C’est un court-circuit : l’appareil pourrait griller.']],ex:'L’ampèremètre compte ce qui passe : il doit être traversé par le courant.'},
 {q:'Un ampèremètre à aiguille est sur le calibre 1 A, son échelle a 100 divisions et l’aiguille indique 35. L’intensité vaut :',ok:'0,35 A',no:[['35 A','valeur = {{calibre × n//N}} = {{1 × 35//100}}.'],['3,5 A','On divise par le nombre total de divisions, 100.'],['0,035 A','{{35//100}} = 0,35.']],ex:'I = {{1 A × 35//100}} = 0,35 A.'},
 {q:'Une tension sinusoïdale a une période de 20 ms. Sa fréquence vaut :',ok:'50 Hz',no:[['20 Hz','f = {{1//T}}, avec T en secondes : {{1//0,020}}.'],['0,05 Hz','T = 20 ms = 0,020 s, pas 20 s.'],['500 Hz','{{1//0,020}} = 50.']],ex:'f = {{1//T}} = {{1//0,020 s}} = 50 Hz : c’est la fréquence du secteur au Sénégal.'},
 {q:'Une tension sinusoïdale a pour valeur maximale 311 V. Un voltmètre en position alternatif affiche environ :',ok:'220 V',no:[['440 V','On divise par √2, on ne multiplie pas.'],['155,5 V','On divise par √2 ≈ 1,41, pas par 2.'],['311 V','Le voltmètre affiche la valeur efficace, plus petite que le maximum.']],ex:'U_{eff} = {{U_{max}//√2}} = {{311//1,41}} ≈ 220 V.'}],
exos:[
 {t:'Lois des nœuds et des mailles',e:'Un générateur de 12 V alimente une lampe L_{1} en série avec deux lampes L_{2} et L_{3} montées en dérivation. Le générateur débite 0,8 A, L_{2} est traversée par 0,3 A, et L_{1} a 5 V à ses bornes.',q:['1. Quelle est l’intensité dans L_{1} ?','2. Quelle est l’intensité dans L_{3} ?','3. Quelles sont les tensions aux bornes de L_{2} et de L_{3} ?'],ind:'Repère ce qui est en série (même intensité) et ce qui est en dérivation (même tension).',cor:[['I_{1} = 0,8 A','L_{1} est en série avec le générateur : même intensité.'],['I_{3} = 0,8 − 0,3 = 0,5 A','Loi des nœuds : I = I_{2} + I_{3}.'],['U_{2} = 12 − 5 = 7 V','Loi des mailles : la tension du générateur se partage entre L_{1} et l’ensemble en dérivation.'],['U_{3} = U_{2} = 7 V','L_{2} et L_{3} sont en dérivation : même tension.']],pi:'Dans la partie en dérivation, c’est l’intensité qui se partage, pas la tension.'},
 {t:'Charge et électrons',e:'Une pile débite un courant de 200 mA pendant 2 h. e = 1,6 × 10^{−19} C.',q:['1. Calculer la charge qui a traversé le circuit.','2. Combien d’électrons cela représente-t-il ?'],ind:'Q = I × t, puis n = {{Q//e}}.',cor:[['I = 0,2 A et t = 2 × 3 600 = 7 200 s','Toujours en unités SI : ampères et secondes.'],['Q = I × t = 0,2 × 7 200 = 1 440 C','I = {{Q//t}}, donc Q = I × t.'],['n = {{1 440//1,6 × 10^{−19}}} = 9 × 10^{21} électrons','Chaque électron porte la charge e.']],pi:'Avec t = 2 au lieu de 7 200 s, le résultat serait 3 600 fois trop petit.'},
 {t:'Oscilloscope',e:'Sur l’écran, une tension sinusoïdale monte de 4 divisions au-dessus de la ligne zéro, et une période occupe 5 divisions. Réglages : 5 V/div et 2 ms/div.',q:['1. Calculer la valeur maximale de la tension.','2. Calculer sa période et sa fréquence.','3. Que mesurerait un voltmètre en position alternatif ?'],ind:'Verticalement des volts, horizontalement des millisecondes.',cor:[['U_{max} = 4 × 5 = 20 V','Nombre de divisions × sensibilité verticale.'],['T = 5 × 2 = 10 ms = 0,010 s','Nombre de divisions × vitesse de balayage.'],['f = {{1//0,010}} = 100 Hz','T en secondes.'],['U_{eff} = {{20//√2}} ≈ 14,1 V','Le voltmètre affiche la valeur efficace.']],pi:'Mesure U_{max} depuis la ligne zéro, pas d’un sommet à l’autre : sinon, tu trouves le double.'}]
},

opt:{
idee:'La lumière va **tout droit** tant que le milieu ne change pas. À la frontière entre deux milieux, elle rebondit ou change de direction.',
blocs:[
{t:'Sources, milieux et rayons',p:[
 'Un objet est visible quand de la lumière venue de lui entre dans l’œil. Une **source primaire** produit sa propre lumière : le Soleil, une lampe allumée, une flamme. Un **objet diffusant** renvoie la lumière qu’il reçoit : la Lune, un mur, la page de ce cours.',
 'Un milieu **transparent** laisse passer la lumière et permet de voir nettement à travers : l’air, l’eau, le verre. Un milieu **translucide** la laisse passer, mais on ne voit pas nettement à travers : le verre dépoli, le papier calque. Un milieu **opaque** l’arrête : le bois, le métal.',
 'On représente le trajet de la lumière par un **rayon lumineux**, une droite fléchée dans le sens de propagation. Un **faisceau** est un ensemble de rayons : il peut être parallèle, convergent ou divergent.']},
{t:'Tout droit, et très vite',fig:'eclipse',p:[
 'Dans l’air, dans l’eau ou dans le vide, la lumière se propage en ligne droite : on le voit avec un faisceau laser dans la fumée. Un obstacle opaque l’arrête et crée une **ombre**.',
 'Les éclipses en sont la preuve à grande échelle. Quand la Lune passe entre le Soleil et la Terre, son ombre tombe sur la Terre : c’est une éclipse de Soleil. Dans le vide, la lumière va à 3 × 10⁸ m/s : elle met environ 8 min 20 s pour venir du Soleil.']},
{t:'Ombre, pénombre et chambre noire',p:[
 'Une petite lampe éclaire une balle. La partie de la balle qui n’est pas éclairée est son **ombre propre**. Derrière elle, sur l’écran, la zone qui ne reçoit aucune lumière est l’**ombre portée**. Avec une source étendue, comme un grand tube lumineux, une zone n’est éclairée que par une partie de la source : c’est la **pénombre**, entre l’ombre et la pleine lumière.',
 'La **chambre noire** est une boîte percée d’un petit trou. Les rayons qui passent par le trou forment sur le fond une image renversée de l’objet. Par Thalès, {{hauteur de l’image//hauteur de l’objet}} = {{profondeur de la boîte//distance de l’objet au trou}}. Plus le trou est petit, plus l’image est nette, mais moins elle est lumineuse.']},
{t:'Le miroir : l’angle de départ égale l’angle d’arrivée',p:[
 'Comme une balle qui rebondit sur un mur, un rayon qui frappe un miroir repart symétriquement par rapport à la **normale**, la droite perpendiculaire au miroir. L’angle de réflexion est égal à l’angle d’incidence : r = i.',
 'Les angles se mesurent toujours à partir de la normale, pas à partir de la surface. Un rayon qui fait 35° avec le miroir fait 90° − 35° = 55° avec la normale.']},
{t:'L’image dans un miroir plan',p:[
 'Regarde-toi dans un miroir : ton image semble derrière lui, à la même distance. L’image d’un point A est son **symétrique** A′ par rapport au plan du miroir. Les rayons réfléchis semblent venir de A′, mais aucune lumière n’y passe : l’image est **virtuelle**.',
 'L’image a la même taille que l’objet, mais elle est inversée gauche-droite : lève la main droite, ton image lève la main gauche. Pour tracer le chemin de la lumière, on construit A′, puis on trace les rayons réfléchis comme s’ils partaient de A′.']},
{t:'La réfraction : la lumière change de direction',w:'snell',p:[
 'Plonge une paille dans un verre d’eau : elle paraît cassée. La lumière qui passe de l’eau à l’air change de direction à la surface : c’est la **réfraction**. Chaque milieu a un indice n, qui dit combien la lumière y est ralentie : n = 1 pour l’air, 1,33 pour l’eau, 1,5 pour le verre.',
 'Fais varier l’angle d’incidence. En entrant dans un milieu plus réfringent, le rayon se rapproche de la normale. La loi de Snell-Descartes le dit en chiffres : n_{1} sin i_{1} = n_{2} sin i_{2}.']},
{t:'Quand la lumière ne peut plus sortir',p:[
 'Inverse le sens : le rayon part du verre vers l’air. Il s’écarte de la normale, et au-delà d’un certain angle, sin i_{2} devrait dépasser 1. C’est impossible : la lumière est entièrement réfléchie.',
 'Cette **réflexion totale** guide la lumière dans les fibres optiques, qui transportent Internet sous les océans. C’est aussi elle qui fait briller les diamants.']},
{t:'L’angle limite',p:[
 'Quand la lumière passe d’un milieu plus réfringent vers un milieu moins réfringent (n_{1} > n_{2}), le rayon réfracté s’écarte de la normale. Pour un angle d’incidence particulier, il rase la surface : i_{2} = 90°. Cet angle d’incidence est l’**angle limite** λ. Avec sin 90° = 1, la loi de Snell-Descartes donne sin λ = {{n_{2}//n_{1}}}.'],ol:[
 'Exemple : du verre (n_{1} = 1,5) vers l’air (n_{2} = 1).',
 'sin λ = {{1//1,5}} ≈ 0,667, donc λ ≈ 41,8°.',
 'Si i_{1} < 41,8°, une partie de la lumière sort dans l’air, réfractée.',
 'Si i_{1} > 41,8°, rien ne sort : c’est la réflexion totale.',
 'De l’air vers le verre, il n’y a jamais de réflexion totale : le rayon se rapproche de la normale et trouve toujours un angle de réfraction.']},
{t:'Le prisme décompose la lumière blanche',p:[
 'Un prisme de verre dévie la lumière par deux réfractions successives, à l’entrée puis à la sortie. Avec de la lumière blanche, on obtient sur l’écran un ruban coloré, du rouge au violet : le **spectre** de la lumière blanche. C’est la **dispersion**.',
 'Elle vient de ce que l’indice du verre dépend légèrement de la couleur : le violet est plus dévié que le rouge. La lumière blanche est donc un mélange de couleurs. L’arc-en-ciel est le même phénomène, dans les gouttes de pluie.']}],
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
 {q:'Lequel de ces objets est une source primaire de lumière ?',p:1,ok:'une flamme de bougie',no:[['la Lune','Elle renvoie la lumière du Soleil : c’est un objet diffusant.'],['un miroir','Il renvoie la lumière qu’il reçoit.'],['une feuille blanche','Elle diffuse la lumière qu’elle reçoit.']],ex:'Une source primaire produit sa propre lumière : Soleil, flamme, lampe allumée.'},
 {q:'Un verre dépoli est :',ok:'translucide',no:[['transparent','On ne voit pas nettement à travers.'],['opaque','Il laisse passer de la lumière.'],['une source de lumière','Il ne produit pas de lumière.']],ex:'Translucide : la lumière passe, mais on ne distingue pas nettement les objets derrière.'},
 {q:'Dans un milieu transparent et homogène, la lumière se propage :',ok:'en ligne droite',no:[['en courbe','Elle ne change de direction que si le milieu change.'],['en zigzag','Le faisceau laser dans la fumée est bien droit.'],['instantanément','Elle va très vite, 3 × 10⁸ m/s dans le vide, mais pas infiniment vite.']],ex:'C’est la propagation rectiligne : elle explique les ombres et les éclipses.'},
 {q:'La lumière met 8 min 20 s pour venir du Soleil (c = 3 × 10⁸ m/s). La distance Terre–Soleil vaut environ :',ok:'1,5 × 10^{8} km',no:[['1,5 × 10^{8} m','d = 3 × 10⁸ × 500 = 1,5 × 10^{11} m, soit 1,5 × 10^{8} km.'],['6 × 10^{5} km','C’est la distance parcourue en 2 s : la durée vaut 500 s.'],['500 km','500 est la durée en secondes, pas une distance.']],ex:'t = 8 × 60 + 20 = 500 s, d = c × t = 1,5 × 10^{11} m = 150 millions de km.'},
 {q:'Avec une source étendue, la zone éclairée par une partie seulement de la source s’appelle :',ok:'la pénombre',no:[['l’ombre portée','L’ombre portée ne reçoit aucune lumière.'],['l’ombre propre','C’est la partie non éclairée de l’objet lui-même.'],['le spectre','Le spectre est le ruban coloré donné par un prisme.']],ex:'La pénombre est la zone de transition entre l’ombre et la pleine lumière.'},
 {q:'Dans une chambre noire, l’image d’un objet est :',ok:'renversée',no:[['droite','Les rayons se croisent au trou : le haut de l’objet donne le bas de l’image.'],['virtuelle','Elle se forme réellement sur le fond de la boîte.'],['toujours plus grande que l’objet','Sa taille dépend des distances.']],ex:'La lumière va en ligne droite : les rayons passent tous par le trou et s’y croisent.'},
 {q:'Un rayon fait un angle de 35° avec la surface d’un miroir. L’angle de réflexion vaut :',p:1,ok:'55°',no:[['35°','Les angles se mesurent depuis la normale : 90° − 35° = 55°.'],['70°','On ne double pas l’angle avec le miroir.'],['110°','C’est l’angle entre le rayon incident et le rayon réfléchi : 2 × 55°.']],ex:'i = 90° − 35° = 55°, et r = i = 55°.'},
 {q:'L’image d’un objet dans un miroir plan est :',ok:'virtuelle, symétrique de l’objet',no:[['réelle et renversée','Aucune lumière ne passe derrière le miroir.'],['deux fois plus petite que l’objet','Elle a la même taille que l’objet.'],['sur la surface du miroir','Elle est derrière le miroir, à la même distance que l’objet devant.']],ex:'L’image A′ est le symétrique de A par rapport au miroir : les rayons réfléchis semblent en venir.'},
 {q:'Un rayon passe de l’air dans l’eau, sous incidence oblique. Il :',ok:'se rapproche de la normale',no:[['s’écarte de la normale','L’eau est plus réfringente que l’air : n_{2} > n_{1}.'],['n’est pas dévié','Il n’est pas dévié seulement s’il arrive perpendiculairement à la surface.'],['est entièrement réfléchi','La réflexion totale n’arrive que vers un milieu moins réfringent.']],ex:'n_{1} sin i_{1} = n_{2} sin i_{2} avec n_{2} > n_{1} : sin i_{2} < sin i_{1}, donc i_{2} < i_{1}.'},
 {q:'Un rayon passe de l’air dans du verre (n = 1,5) avec i_{1} = 30°. sin i_{2} vaut :',p:1,ok:'{{1//3}}',no:[['0,75','On divise par n : sin i_{2} = {{0,5//1,5}}.'],['{{1//2}}','C’est sin i_{1}.'],['20','On ne divise pas l’angle par n, mais son sinus.']],ex:'1 × sin 30° = 1,5 × sin i_{2}, donc sin i_{2} = {{0,5//1,5}} = {{1//3}} et i_{2} ≈ 19,5°.'},
 {q:'L’angle limite pour un rayon qui passe du verre (n = 1,5) vers l’air vaut environ :',ok:'42°',no:[['48°','sin λ = {{1//1,5}} ≈ 0,667 donne λ ≈ 41,8°.'],['90°','90° est l’angle de réfraction à la limite, pas l’angle d’incidence.'],['il n’existe pas','Il existe dans ce sens : du plus réfringent vers le moins réfringent.']],ex:'sin λ = {{n_{2}//n_{1}}} = {{1//1,5}}, donc λ ≈ 41,8°.'},
 {q:'La réflexion totale peut se produire quand la lumière passe :',ok:'de l’eau vers l’air',no:[['de l’air vers l’eau','Vers un milieu plus réfringent, le rayon se rapproche de la normale : il sort toujours.'],['de l’air vers le verre','Même raison : l’indice augmente.'],['d’un point à l’autre du vide','Sans changement de milieu, il n’y a ni réfraction ni réflexion totale.']],ex:'Il faut passer d’un milieu plus réfringent vers un milieu moins réfringent, avec un angle supérieur à l’angle limite.'},
 {q:'Un prisme reçoit de la lumière blanche. Sur l’écran, on observe :',ok:'un spectre coloré, du rouge au violet',no:[['une tache blanche déviée','Le prisme dévie chaque couleur différemment : il les sépare.'],['une seule couleur','La lumière blanche contient toutes les couleurs.'],['une ombre','La lumière traverse le prisme.']],ex:'C’est la dispersion : l’indice du verre dépend de la couleur, le violet est plus dévié que le rouge.'}],
exos:[
 {t:'Réfraction',e:'Un rayon passe de l’air dans l’eau (n = 1,33) avec un angle d’incidence de 50°.',q:['1. Écrire la loi de Snell-Descartes.','2. Calculer l’angle de réfraction.','3. De combien le rayon est-il dévié ?'],ind:'Isole sin i_{2}, puis utilise la touche sin^{−1} de la calculatrice.',cor:[['n_{1} sin i_{1} = n_{2} sin i_{2}, avec n_{1} = 1 et n_{2} = 1,33','Air, puis eau.'],['sin i_{2} = {{sin 50°//1,33}} = {{0,766//1,33}} ≈ 0,576','On isole sin i_{2}.'],['i_{2} ≈ 35,2°','Calculatrice réglée en degrés.'],['Déviation : 50° − 35,2° ≈ 14,8°','Le rayon se rapproche de la normale : i_{2} < i_{1}.']],pi:'On ne divise pas l’angle par n : c’est son sinus que l’on divise.'},
 {t:'Angle limite et fibre optique',e:'Dans une fibre optique, le cœur en verre (n_{1} = 1,50) est entouré d’une gaine (n_{2} = 1,40).',q:['1. Pourquoi peut-il y avoir réflexion totale à la surface du cœur ?','2. Calculer l’angle limite.','3. Un rayon arrive sur la gaine avec un angle d’incidence de 75°. Que se passe-t-il ?'],ind:'À l’angle limite, le rayon réfracté rase la surface : i_{2} = 90°.',cor:[['n_{1} > n_{2} : la lumière va vers un milieu moins réfringent','La réflexion totale n’est possible que dans ce sens.'],['sin λ = {{n_{2}//n_{1}}} = {{1,40//1,50}} ≈ 0,933','À la limite, sin i_{2} = sin 90° = 1.'],['λ ≈ 69°','Arcsinus de 0,933.'],['75° > 69° : réflexion totale, le rayon reste dans le cœur','C’est ainsi que la fibre guide la lumière.']],pi:'sin λ = {{n_{2}//n_{1}}}, avec le petit indice au numérateur : l’inverse donnerait un sinus supérieur à 1, impossible.'},
 {t:'Chambre noire',e:'Une chambre noire de 20 cm de profondeur est placée à 10 m d’un arbre de 5 m de haut.',q:['1. Faire un schéma : l’arbre, le trou et l’image.','2. Calculer la hauteur de l’image.','3. Comment l’image est-elle orientée ?'],ind:'Les deux triangles de part et d’autre du trou ont les mêmes angles.',cor:[['Les rayons issus du haut et du bas de l’arbre passent par le trou et s’y croisent','Propagation rectiligne de la lumière.'],['{{h′//h}} = {{d′//d}}, soit {{h′//5}} = {{0,20//10}}','Thalès dans les deux triangles opposés par le sommet au trou.'],['h′ = 5 × {{0,20//10}} = 0,10 m = 10 cm','Toutes les longueurs dans la même unité.'],['L’image est renversée','Le haut de l’arbre donne le bas de l’image.']],pi:'Convertis la profondeur en mètres : avec 20 au lieu de 0,20, l’image mesurerait 10 m.'}]
},

trav:{
idee:'Une force **travaille** quand son point d’application se déplace. Le travail mesure l’énergie qu’elle apporte ou qu’elle retire.',
blocs:[
{t:'Seule la partie utile de la force travaille',w:'travail',p:[
 'Tire une caisse avec une corde inclinée. Une partie de ta force la fait avancer, l’autre la soulève un peu. Seule la partie parallèle au déplacement, F cos α, travaille.',
 'Le travail vaut W = F × AB × cos α, en joules. Fais tourner la force : W est positif quand elle aide le mouvement (travail **moteur**), nul quand elle est perpendiculaire, négatif quand elle freine (travail **résistant**).']},
{t:'Calculer un travail, force par force',p:[
 'Plusieurs forces agissent en même temps sur un objet, et chacune a son propre travail. On les calcule une par une, avec l’angle α entre la force et le déplacement : α = 0 donne cos α = 1, α = 90° donne 0, α = 180° donne −1.'],ol:[
 'Une caisse est tirée sur 20 m par une corde inclinée de 25° sur l’horizontale, avec une force de 150 N. Le frottement du sol vaut 80 N.',
 'Tension : W = 150 × 20 × cos 25° ≈ 2 719 J. Travail moteur.',
 'Frottement : opposé au déplacement, α = 180° : W = 80 × 20 × (−1) = −1 600 J. Travail résistant.',
 'Poids et réaction normale : perpendiculaires au déplacement, α = 90° : W = 0.',
 'Le travail total, 2 719 − 1 600 = 1 119 J, est positif : la caisse gagne de la vitesse.']},
{t:'Les frottements dépendent du chemin',p:[
 'Une force de frottement s’oppose toujours au mouvement : son travail est toujours négatif. Pour une force de frottement constante f, sur une longueur parcourue L, W = −f × L, que le trajet soit droit ou courbe.',
 'Contrairement au poids, ce travail dépend du chemin : un trajet deux fois plus long coûte deux fois plus. Sur un aller-retour, le travail du poids est nul, mais pas celui du frottement : il est négatif à l’aller comme au retour. Le frottement n’est donc pas une force conservative.']},
{t:'Le travail du poids ne dépend que de la hauteur',fig:'chemin',p:[
 'Descendre un escalier ou glisser sur un toboggan, du même point A au même point B : le poids fait le même travail. Sur chaque marche horizontale, il est perpendiculaire au déplacement et ne travaille pas. Seule la descente compte.',
 'W([[P]]) = mg(z_{A} − z_{B}). Il est positif quand l’objet descend, négatif quand il monte. Une force dont le travail ne dépend pas du chemin est dite **conservative**.']},
{t:'Le travail d’une force qui fait tourner',p:[
 'Pour faire tourner un objet autour d’un axe, ce qui compte est le **moment** de la force : M = F × d, où d est la distance de l’axe à la droite d’action de la force, en mètres. Il s’exprime en newtons-mètres (N·m). Un **couple** est un ensemble de forces qui font tourner sans faire avancer, comme les deux mains sur un volant.',
 'Quand le moment M est constant et que l’objet tourne d’un angle θ, le travail vaut W = M × θ, avec θ en **radians**. Un tour vaut 2π rad.'],ol:[
 'Un treuil de rayon r = 10 cm remonte un seau. La corde exerce une force de 200 N, tangente au tambour.',
 'Moment : M = 200 × 0,10 = 20 N·m.',
 'Pour 5 tours, θ = 5 × 2π = 10π rad, d’où W = 20 × 10π ≈ 628 J.',
 'Vérification : la corde enroulée mesure 5 × 2π × 0,10 ≈ 3,14 m, et 200 × 3,14 ≈ 628 J. Les deux calculs donnent le même résultat.']},
{t:'La puissance : travailler vite ou lentement',p:[
 'Monter un sac de ciment à l’étage demande le même travail, que tu montes vite ou lentement. Ce qui change, c’est la **puissance** : le travail fourni chaque seconde, P = {{W//t}}, en watts.',
 'Pour une force appliquée à un objet qui va à la vitesse v, la puissance instantanée vaut P = [[F]]·[[v]] = F v cos α. Un moteur puissant fournit le même travail en moins de temps.']},
{t:'Puissance en rotation et unités',p:[
 'Pour un objet qui tourne à la vitesse angulaire ω, en rad/s, un couple de moment M fournit la puissance P = M × ω. On donne souvent la vitesse de rotation en tours par minute : ω = {{2π × N//60}}, si N est en tr/min. Exemple : un moteur de 15 N·m à 3 000 tr/min tourne à ω = 100π ≈ 314 rad/s et fournit P ≈ 4 700 W.',
 'Les puissances s’expriment en watts (W), en kilowatts (1 kW = 1 000 W) ou en chevaux (1 ch ≈ 736 W). L’énergie consommée se compte souvent en kilowattheures : 1 kWh est l’énergie d’un appareil de 1 kW pendant 1 h, soit 3,6 × 10^{6} J.']},
{t:'Le rendement',p:[
 'Un moteur ne transforme jamais toute l’énergie qu’il reçoit en travail utile : une partie chauffe les pièces et l’air. Le **rendement** compare ce qui sert à ce qui a été reçu : η = {{P_{utile}//P_{reçue}}} = {{W_{utile}//W_{reçu}}}. Il est sans unité et toujours inférieur à 1, soit 100 %.',
 'Exemple : une pompe reçoit 1 500 W et élève 300 L d’eau de 10 m en 1 min. Le travail utile vaut m g h = 300 × 10 × 10 = 30 000 J, soit P_{utile} = {{30 000//60}} = 500 W. Son rendement vaut {{500//1 500}} ≈ 33 %.']}],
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
 {q:'Une force horizontale de 50 N pousse un chariot sur 10 m, dans le sens du déplacement. Son travail vaut :',ok:'500 J',no:[['5 J','W = F × AB : on multiplie, on ne divise pas.'],['60 J','On multiplie la force par le déplacement, on ne les additionne pas.'],['0 J','La force est parallèle au déplacement : son travail est maximal, pas nul.']],ex:'α = 0, cos 0 = 1 : W = 50 × 10 = 500 J.'},
 {q:'Une force de 100 N fait un angle de 30° avec la verticale. Le déplacement est horizontal, de 8 m. Son travail vaut :',p:1,ok:'400 J',no:[['693 J','30° est l’angle avec la verticale : l’angle avec le déplacement vaut 60°.'],['800 J','Seule la partie de la force parallèle au déplacement travaille : il manque cos α.'],['−400 J','La force a une composante dans le sens du mouvement : son travail est moteur.']],ex:'α = 90° − 30° = 60° : W = 100 × 8 × cos 60° = 400 J.'},
 {q:'Une caisse glisse sur un sol horizontal. Le travail de la réaction normale du sol vaut :',ok:'0 J',no:[['un travail positif','La réaction normale est perpendiculaire au déplacement.'],['le même que celui du poids, mais négatif','Le poids aussi est perpendiculaire au déplacement : les deux travaux sont nuls.'],['un travail négatif','C’est le frottement, et non la réaction normale, qui freine la caisse.']],ex:'α = 90°, cos 90° = 0 : une force perpendiculaire au déplacement ne travaille pas.'},
 {q:'Une caisse fait l’aller-retour sur 5 m, avec une force de frottement de 20 N. Le travail total du frottement vaut :',p:1,ok:'−200 J',no:[['0 J','Le frottement s’oppose au mouvement à l’aller comme au retour : les deux travaux sont négatifs.'],['−100 J','Il y a deux trajets de 5 m : la distance parcourue est 10 m.'],['200 J','Une force qui s’oppose au mouvement a un travail résistant, donc négatif.']],ex:'W = −f × L, où L est la longueur parcourue : −20 × 10 = −200 J. Le frottement dépend du chemin.'},
 {q:'Une balle de 0,5 kg monte de z = 1 m à z = 6 m (g = 10 N/kg). Le travail de son poids vaut :',ok:'−25 J',no:[['25 J','La balle monte : le poids s’oppose au mouvement, son travail est négatif.'],['−30 J','Seule la différence d’altitude compte : 6 − 1 = 5 m.'],['0 J','La trajectoire peut être courbe, le poids travaille quand l’altitude change.']],ex:'W = mg(z_{A} − z_{B}) = 0,5 × 10 × (1 − 6) = −25 J.'},
 {q:'Un enfant va de A à B par l’escalier, puis de A à B par le toboggan. Le travail du poids est :',ok:'le même sur les deux trajets',no:[['plus grand sur le trajet le plus long','Le travail du poids ne dépend que de z_{A} − z_{B}.'],['nul sur le trajet courbe','La forme du trajet ne compte pas, seule la différence d’altitude compte.'],['plus grand sur le trajet le plus raide','La pente change la durée, pas le travail du poids.']],ex:'Le poids est une force conservative : son travail ne dépend pas du chemin suivi.'},
 {q:'Un moteur fournit 6 000 J en 2 min. Sa puissance moyenne vaut :',ok:'50 W',no:[['3 000 W','La durée doit être en secondes : 2 min = 120 s.'],['12 000 W','P = {{W//t}} : on divise, on ne multiplie pas.'],['0,02 W','On divise le travail par la durée, pas l’inverse.']],ex:'P = {{6 000//120}} = 50 W.'},
 {q:'Un camion est tiré par une force de 500 N, parallèle à sa vitesse de 72 km/h. La puissance de cette force vaut :',p:1,ok:'10 000 W',no:[['36 000 W','La vitesse doit être en m/s : 72 km/h = 20 m/s.'],['25 W','P = F × v : on multiplie, on ne divise pas.'],['520 W','On multiplie la force par la vitesse, on ne les additionne pas.']],ex:'P = F v cos 0 = 500 × 20 = 10 000 W = 10 kW.'},
 {q:'1 kWh vaut :',ok:'3,6 × 10^{6} J',no:[['1 000 J','1 kW pendant 1 h, soit 1 000 W pendant 3 600 s.'],['3 600 J','C’est l’énergie de 1 W pendant 1 h.'],['60 000 J','1 h = 3 600 s, pas 60 s.']],ex:'1 kWh = 1 000 W × 3 600 s = 3 600 000 J.'},
 {q:'Un treuil exerce un couple de moment 20 N·m et fait 3 tours. Le travail de ce couple vaut environ :',p:1,ok:'377 J',no:[['60 J','L’angle doit être en radians : 3 tours = 6π rad.'],['21 600 J','L’angle doit être en radians, pas en degrés.'],['120 J','Un tour vaut 2π rad : il manque le facteur π.']],ex:'W = M × θ = 20 × 6π ≈ 377 J.'},
 {q:'Un moteur exerce un couple de 10 N·m et tourne à 600 tr/min. Sa puissance vaut environ :',ok:'628 W',no:[['6 000 W','ω doit être en rad/s : 600 tr/min = 10 tr/s = 20π rad/s.'],['100 W','10 tr/s n’est pas 10 rad/s : un tour vaut 2π rad.'],['37 700 W','ω = 2π × 600 est en rad par minute : il faut encore diviser par 60.']],ex:'ω = {{2π × 600//60}} = 20π ≈ 62,8 rad/s, P = M ω ≈ 628 W.'},
 {q:'Un moteur reçoit 2 000 W et fournit 1 500 W de puissance utile. Son rendement vaut :',ok:'75 %',no:[['133 %','On divise la puissance utile par la puissance reçue, pas l’inverse.'],['25 %','25 % est la part perdue, pas le rendement.'],['0,75 %','0,75 = 75 % : il ne faut pas garder les deux.']],ex:'η = {{1 500//2 000}} = 0,75 = 75 %. Un rendement est toujours inférieur à 1.'},
 {q:'Une pierre tourne en cercle au bout d’une ficelle. Le travail de la tension de la ficelle est :',ok:'nul',no:[['moteur','La tension est dirigée vers le centre, perpendiculaire à la vitesse.'],['résistant','La ficelle ne ralentit pas la pierre.'],['égal à T × 2πR à chaque tour','Il faudrait que la force soit parallèle au déplacement.']],ex:'À chaque instant, la tension est perpendiculaire au déplacement : elle ne travaille pas.'}],
exos:[
 {t:'Bilan des travaux',e:'Une caisse de 40 kg est tirée sur 12 m par une corde qui fait 30° avec l’horizontale. La tension de la corde vaut 150 N et la force de frottement 100 N. Le trajet dure 20 s.',q:['1. Faire le bilan des forces.','2. Calculer le travail de chaque force.','3. Calculer la puissance moyenne de la tension de la corde.'],ind:'Pour chaque force, cherche l’angle qu’elle fait avec le déplacement.',cor:[['Poids [[P]], réaction normale [[R]], tension [[T]], frottement [[f]]','Quatre forces agissent sur la caisse.'],['W([[P]]) = 0 et W([[R]]) = 0','Ces forces sont perpendiculaires au déplacement horizontal.'],['W([[T]]) = 150 × 12 × cos 30° ≈ 1 559 J','α = 30° entre la corde et le déplacement.'],['W([[f]]) = −100 × 12 = −1 200 J','Le frottement est opposé au déplacement : α = 180°.'],['P = {{1 559//20}} ≈ 78 W','Puissance moyenne : travail divisé par la durée.']],pi:'Le poids de la caisse ne travaille pas ici : 40 kg ne sert à rien dans le calcul des travaux.'},
 {t:'Le skieur',e:'Un skieur de 70 kg descend une piste de 800 m de long, de l’altitude 1 200 m à l’altitude 950 m. La force de frottement vaut 60 N. g = 10 N/kg.',q:['1. Calculer le travail du poids.','2. Calculer le travail de la force de frottement.','3. Le travail de la réaction de la neige est nul. Pourquoi ?'],ind:'Le poids dépend de la hauteur ; le frottement, de la longueur parcourue.',cor:[['W([[P]]) = 70 × 10 × (1 200 − 950) = 175 000 J','Le skieur descend : travail moteur.'],['W([[f]]) = −60 × 800 = −48 000 J','Le frottement agit tout au long des 800 m.'],['La réaction normale est perpendiculaire à la piste, donc au déplacement','Une force perpendiculaire au déplacement ne travaille pas.']],pi:'Ne mélange pas les distances : 250 m de dénivelé pour le poids, 800 m de piste pour le frottement.'},
 {t:'Le puits',e:'Un seau d’eau de 12 kg est remonté à vitesse constante d’un puits de 15 m de profondeur, en 30 s. La corde s’enroule sur un treuil de rayon 10 cm. g = 10 N/kg.',q:['1. Quelle force la corde exerce-t-elle sur le seau ?','2. Calculer le travail de cette force et celui du poids.','3. Calculer le moment du couple appliqué au treuil et l’angle dont il tourne. Retrouver le travail.','4. Calculer la puissance fournie.'],ind:'Vitesse constante : la somme des forces est nulle.',cor:[['T = P = 12 × 10 = 120 N','Mouvement rectiligne uniforme : [[T]] + [[P]] = [[0]].'],['W([[T]]) = 120 × 15 = 1 800 J et W([[P]]) = −1 800 J','Le seau monte de 15 m.'],['M = T × r = 120 × 0,10 = 12 N·m','Le bras de levier est le rayon du treuil.'],['θ = {{15//0,10}} = 150 rad, donc W = 12 × 150 = 1 800 J','La longueur de corde enroulée vaut r × θ.'],['P = {{1 800//30}} = 60 W','Travail divisé par la durée.']],pi:'Le rayon doit être en mètres : 10 cm = 0,10 m. Avec 10, le moment serait 100 fois trop grand.'}]
},

ec:{
idee:'L’énergie cinétique est l’énergie du **mouvement**. Elle grandit comme le carré de la vitesse : c’est pour cela que les accidents à grande vitesse sont si graves.',
blocs:[
{t:'Vitesse double, énergie quadruple',w:'freinage',p:[
 'E_{c} = {{1//2}} m v². La vitesse est au carré : à 100 km/h, une voiture a 4 fois plus d’énergie qu’à 50 km/h, et pas seulement 2 fois plus.',
 'Pour s’arrêter, les freins doivent faire disparaître toute cette énergie. Avec une force de freinage constante, la distance de freinage est proportionnelle à E_{c}. Fais varier la vitesse et regarde la distance grandir.']},
{t:'Calculer une énergie cinétique',p:[
 'L’énergie cinétique est l’énergie que possède un objet du fait de sa vitesse. Pour un objet en translation, E_{c} = {{1//2}} m v², avec m en kilogrammes, v en mètres par seconde, et E_{c} en joules.',
 'La vitesse se donne souvent en km/h : on divise par 3,6. Une voiture de 1 000 kg à 72 km/h roule à 20 m/s : E_{c} = {{1//2}} × 1 000 × 20² = 200 000 J.',
 'E_{c} dépend du référentiel, car la vitesse en dépend. Un passager assis dans un car a une énergie cinétique nulle dans le référentiel du car, mais pas dans le référentiel terrestre. Il faut toujours préciser le référentiel.']},
{t:'Le théorème de l’énergie cinétique',p:[
 'Chaque force qui travaille ajoute ou retire de l’énergie cinétique. Le bilan s’écrit : ΔE_{c} = E_{c}(B) − E_{c}(A) = ΣW([[F]]), la somme des travaux de toutes les forces entre A et B.',
 'Une force motrice accélère, une force résistante freine, une force perpendiculaire ne change pas la vitesse. Ce théorème vaut dans un référentiel galiléen, comme le référentiel terrestre pour des mouvements courts.'],ol:[
 'Préciser le système et le référentiel.',
 'Faire le bilan des forces.',
 'Calculer le travail de chaque force entre A et B.',
 'Écrire ΔE_{c} = ΣW et résoudre.']},
{t:'Un exemple complet : le plan incliné',p:[
 'Un solide de 2 kg part du repos en haut d’un plan incliné de 30° et de 4 m de long. La force de frottement vaut 2 N, g = 10 N/kg. Quelle est sa vitesse en bas ?'],ol:[
 'Système : le solide. Référentiel : terrestre, supposé galiléen.',
 'Forces : le poids [[P]], la réaction normale [[R]] du plan et la force de frottement [[f]].',
 'Poids : le solide descend de h = 4 × sin 30° = 2 m, donc W([[P]]) = 2 × 10 × 2 = 40 J.',
 'Réaction normale : perpendiculaire au plan, W([[R]]) = 0. Frottement : W([[f]]) = −2 × 4 = −8 J.',
 'Théorème : {{1//2}} × 2 × v² − 0 = 40 + 0 − 8 = 32 J, donc v² = 32 et v ≈ 5,7 m/s.',
 'Sans frottement, on aurait trouvé v = √40 ≈ 6,3 m/s : le frottement a coûté 8 J.']},
{t:'La chute libre en une ligne',p:[
 'Une bille lâchée sans vitesse tombe d’une hauteur h. Seul le poids travaille : W = mgh. Le théorème donne {{1//2}}mv² − 0 = mgh, donc v = √(2gh).',
 'La masse a disparu du résultat : sans frottement, une bille de plomb et une bille de verre arrivent au sol à la même vitesse. Galilée l’avait compris il y a quatre siècles.']},
{t:'Et quand ça tourne ?',p:[
 'Une roue qui tourne sur place a une énergie cinétique, même si son centre ne bouge pas. On l’écrit E_{c} = {{1//2}} J_{Δ} ω², où ω est la vitesse angulaire.',
 'J_{Δ}, le moment d’inertie, joue le rôle de la masse : il est d’autant plus grand que la matière est loin de l’axe. Pour un anneau de masse m et de rayon R, J_{Δ} = mR².']},
{t:'Les moments d’inertie à connaître',p:[
 'Le moment d’inertie J_{Δ} dépend de la masse et de la façon dont elle est répartie autour de l’axe Δ. Pour la même masse, un objet dont la matière est loin de l’axe est plus difficile à mettre en rotation et à arrêter.'],ol:[
 'Anneau ou cylindre creux de rayon R, autour de son axe : J_{Δ} = m R².',
 'Disque ou cylindre plein de rayon R, autour de son axe : J_{Δ} = {{1//2}} m R².',
 'Sphère pleine de rayon R, autour d’un diamètre : J_{Δ} = {{2//5}} m R².',
 'Tige de longueur ℓ, autour d’un axe perpendiculaire passant par son milieu : J_{Δ} = {{1//12}} m ℓ².',
 'Point matériel à la distance r de l’axe : J_{Δ} = m r².']},
{t:'Le théorème pour un objet qui tourne',p:[
 'Le théorème de l’énergie cinétique s’applique aussi en rotation autour d’un axe fixe : ΔE_{c} = ΣW, avec E_{c} = {{1//2}} J_{Δ} ω². Le travail d’un couple de moment M constant vaut M × θ, positif s’il entraîne la rotation et négatif s’il la freine.',
 'Exemple : un disque plein de 2 kg et de rayon 0,1 m tourne à 300 tr/min. J_{Δ} = {{1//2}} × 2 × 0,1² = 0,01 kg·m² et ω = {{2π × 300//60}} = 10π ≈ 31,4 rad/s. Son énergie cinétique vaut {{1//2}} × 0,01 × 31,4² ≈ 4,9 J. Pour l’arrêter, un frein de 0,5 N·m doit agir sur θ = {{4,9//0,5}} ≈ 9,9 rad, soit environ 1,6 tour.']}],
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
 {q:'Une voiture de 1 000 kg roule à 72 km/h. Son énergie cinétique vaut :',p:1,ok:'2 × 10^{5} J',no:[['2,6 × 10^{6} J','La vitesse doit être en m/s : 72 km/h = 20 m/s.'],['10 000 J','La vitesse est au carré : 20² = 400.'],['4 × 10^{5} J','Il manque le facteur {{1//2}}.']],ex:'E_{c} = {{1//2}} × 1 000 × 20² = 200 000 J.'},
 {q:'Si la vitesse d’un objet est multipliée par 3, son énergie cinétique est multipliée par :',ok:'9',no:[['3','La vitesse est au carré dans E_{c}.'],['6','3² = 9, pas 2 × 3.'],['√3','C’est l’inverse : il faudrait multiplier E_{c} par 3 pour multiplier v par √3.']],ex:'E_{c} = {{1//2}} m v² : (3v)² = 9v².'},
 {q:'Deux objets ont la même vitesse ; le premier est deux fois plus lourd. Son énergie cinétique est :',ok:'2 fois plus grande',no:[['4 fois plus grande','Seule la vitesse est au carré : la masse intervient telle quelle.'],['la même','E_{c} dépend de la masse.'],['√2 fois plus grande','E_{c} est proportionnelle à m.']],ex:'E_{c} = {{1//2}} m v² : à vitesse égale, E_{c} est proportionnelle à la masse.'},
 {q:'Un passager est assis dans un car qui roule. Son énergie cinétique :',p:1,ok:'est nulle dans le référentiel du car',no:[['est la même dans tous les référentiels','La vitesse dépend du référentiel, donc E_{c} aussi.'],['est nulle dans le référentiel terrestre','Par rapport à la route, il avance avec le car.'],['ne dépend que de sa masse','Elle dépend aussi de sa vitesse.']],ex:'Immobile dans le car, il a une vitesse nulle dans ce référentiel ; par rapport à la route, il a la vitesse du car.'},
 {q:'Une voiture de 800 kg roulant à 54 km/h s’arrête. Le travail total des forces de freinage vaut :',ok:'−90 000 J',no:[['90 000 J','Les freins retirent de l’énergie : leur travail est négatif.'],['−1 166 400 J','La vitesse doit être en m/s : 54 km/h = 15 m/s.'],['−6 000 J','La vitesse est au carré : 15² = 225.']],ex:'ΔE_{c} = 0 − {{1//2}} × 800 × 15² = −90 000 J = ΣW.'},
 {q:'Un satellite tourne en orbite circulaire. La force qui l’attire est toujours perpendiculaire à sa vitesse. Son énergie cinétique :',ok:'reste constante',no:[['augmente','Une force perpendiculaire au déplacement ne travaille pas.'],['diminue','Aucune force ne fait un travail résistant.'],['est nulle','Le satellite se déplace très vite.']],ex:'ΣW = 0, donc ΔE_{c} = 0 : la vitesse garde la même valeur.'},
 {q:'Une bille tombe sans vitesse initiale d’une hauteur de 20 m, sans frottement (g = 10 N/kg). Elle arrive au sol à :',ok:'20 m/s',no:[['400 m/s','400 est v² : il faut prendre la racine carrée.'],['200 m/s','v = √(2gh) : 2 × 10 × 20 = 400, et √400 = 20.'],['14,1 m/s','Il manque le facteur 2 sous la racine : √(2gh).']],ex:'{{1//2}} m v² = m g h, donc v = √(2 × 10 × 20) = 20 m/s.'},
 {q:'Sans frottement, une bille de plomb et une bille de verre tombent de la même hauteur. Au sol :',p:1,ok:'elles ont la même vitesse',no:[['la bille de plomb va plus vite','La masse se simplifie : v = √(2gh).'],['la bille de verre va plus vite','La vitesse ne dépend pas de la masse.'],['elles ont la même énergie cinétique','Elles ont la même vitesse mais pas la même masse, donc pas la même E_{c}.']],ex:'m disparaît des deux côtés du théorème : v = √(2gh).'},
 {q:'Une balle est lancée verticalement vers le haut à 10 m/s, sans frottement (g = 10 N/kg). Elle monte de :',ok:'5 m',no:[['10 m','h = {{v²//2g}} : il faut diviser par 2g, pas seulement par g.'],['0,5 m','La vitesse est au carré : v² = 100.'],['1 m','h = {{100//20}} = 5 m.']],ex:'Au sommet, v = 0 : 0 − {{1//2}} m v_{0}² = −m g h, donc h = {{v_{0}²//2g}}.'},
 {q:'Un volant de moment d’inertie 0,02 kg·m² tourne à 10 rad/s. Son énergie cinétique vaut :',ok:'1 J',no:[['2 J','Il manque le facteur {{1//2}}.'],['0,1 J','ω est au carré : 10² = 100.'],['0,2 J','{{1//2}} × 0,02 × 100 = 1 J.']],ex:'E_{c} = {{1//2}} J_{Δ} ω² = {{1//2}} × 0,02 × 100 = 1 J.'},
 {q:'Le moment d’inertie d’un disque plein de 2 kg et de rayon 0,1 m, autour de son axe, vaut :',ok:'0,01 kg·m²',no:[['0,02 kg·m²','mR² est le moment d’inertie d’un anneau. Pour un disque plein, J = {{1//2}}mR².'],['0,1 kg·m²','Le rayon est au carré : R² = 0,01.'],['0,005 kg·m²','{{1//2}} × 2 × 0,01 = 0,01.']],ex:'J_{Δ} = {{1//2}} m R² = {{1//2}} × 2 × 0,1² = 0,01 kg·m².'},
 {q:'Une caisse glisse sur un plan incliné avec frottement. Dans le théorème de l’énergie cinétique, on compte :',p:1,ok:'les travaux du poids, de la réaction et du frottement',no:[['seulement le travail du poids','Le frottement travaille aussi : il freine la caisse.'],['seulement les travaux moteurs','Les travaux résistants retirent de l’énergie : on les compte avec leur signe.'],['la somme des forces, sans calculer de travaux','Le théorème relie ΔE_{c} aux travaux, pas aux forces.']],ex:'ΔE_{c} = ΣW : toutes les forces, chacune avec le signe de son travail. Ici, la réaction normale a un travail nul.'},
 {q:'Si on double la vitesse d’une voiture, sa distance de freinage, avec la même force de freinage :',ok:'est multipliée par 4',no:[['est multipliée par 2','La distance est proportionnelle à E_{c}, qui dépend de v².'],['ne change pas','Plus d’énergie à dissiper demande plus de distance.'],['est divisée par 2','Plus vite, il faut plus de distance.']],ex:'f × d = {{1//2}} m v² : d est proportionnelle à v².'}],
exos:[
 {t:'La distance de freinage',e:'Une voiture de 1 200 kg roule à 90 km/h sur une route horizontale. Elle freine avec une force constante de 6 000 N.',q:['1. Calculer son énergie cinétique.','2. Calculer la distance de freinage.','3. Quelle serait cette distance à 45 km/h ?'],ind:'Le travail de la force de freinage fait disparaître toute l’énergie cinétique.',cor:[['v = {{90//3,6}} = 25 m/s, donc E_{c} = {{1//2}} × 1 200 × 25² = 375 000 J','Vitesse en m/s.'],['0 − 375 000 = −6 000 × d','Théorème de l’énergie cinétique : seul le freinage travaille.'],['d = {{375 000//6 000}} = 62,5 m','Poids et réaction sont perpendiculaires au déplacement.'],['À 45 km/h, la vitesse est divisée par 2 : d = {{62,5//4}} ≈ 15,6 m','d est proportionnelle à v².']],pi:'Diviser la vitesse par 2 divise la distance par 4, pas par 2.'},
 {t:'Le plan incliné',e:'Un solide de 2 kg part du repos en haut d’un plan incliné de 30° sur l’horizontale et de 4 m de long. La force de frottement vaut 2 N. g = 10 N/kg.',q:['1. Calculer le travail de chaque force pendant la descente.','2. Calculer la vitesse en bas du plan.','3. Le solide continue sur un sol horizontal, avec le même frottement. Quelle distance parcourt-il avant de s’arrêter ?'],ind:'La hauteur descendue vaut L × sin 30°.',cor:[['W([[P]]) = m g L sin 30° = 2 × 10 × 4 × 0,5 = 40 J','h = 4 × 0,5 = 2 m.'],['W([[f]]) = −2 × 4 = −8 J et W([[R]]) = 0','Le frottement freine, la réaction est perpendiculaire au plan.'],['{{1//2}} × 2 × v² = 40 − 8 = 32, donc v = √32 ≈ 5,7 m/s','ΔE_{c} = ΣW, en partant du repos.'],['0 − 32 = −2 × d, donc d = 16 m','Sur le sol horizontal, seul le frottement travaille.']],pi:'La hauteur n’est pas la longueur du plan : h = L sin α = 2 m, et non 4 m.'},
 {t:'Le volant',e:'Un disque plein de 10 kg et de 20 cm de rayon tourne à 1 200 tr/min autour de son axe.',q:['1. Calculer son moment d’inertie.','2. Calculer sa vitesse angulaire, puis son énergie cinétique.','3. Un couple de freinage constant de 2 N·m l’arrête. Combien de tours fait-il avant de s’arrêter ?'],ind:'Pour la rotation, W = M × θ, avec θ en radians.',cor:[['J_{Δ} = {{1//2}} × 10 × 0,2² = 0,2 kg·m²','Disque plein : J = {{1//2}} m R².'],['ω = {{2π × 1 200//60}} = 40π ≈ 126 rad/s','Un tour vaut 2π rad, une minute 60 s.'],['E_{c} = {{1//2}} × 0,2 × (40π)² ≈ 1 579 J','E_{c} = {{1//2}} J_{Δ} ω².'],['−2 × θ = 0 − 1 579, donc θ ≈ 790 rad','Le travail du couple de freinage est négatif.'],['Nombre de tours : {{790//2π}} ≈ 126 tours','On divise par 2π pour passer des radians aux tours.']],pi:'ω en rad/s : avec 1 200 au lieu de 126, l’énergie serait environ 90 fois trop grande.'}]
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
{t:'Le choix de la référence',p:[
 'La valeur de E_{pp} dépend de l’endroit où l’on place z = 0. Un livre de 2 kg posé sur une table de 0,8 m, avec g = 10 N/kg, a E_{pp} = 2 × 10 × 0,8 = 16 J si la référence est le sol, E_{pp} = 0 si c’est la table, et E_{pp} = 2 × 10 × (−2,2) = −44 J si c’est le plafond, 3 m au-dessus du sol. Une énergie potentielle peut donc être négative.',
 'Si le livre tombe sur le sol, E_{pp} diminue de 16 J dans les trois cas. Seules les variations ont un sens physique : on choisit la référence qui simplifie les calculs, puis on la garde jusqu’au bout.']},
{t:'Travail du poids et énergie potentielle',p:[
 'Le travail du poids entre A et B s’écrit W([[P]]) = m g (z_{A} − z_{B}) = E_{pp}(A) − E_{pp}(B). Autrement dit, W([[P]]) = −ΔE_{pp}.',
 'Quand un objet descend, le poids fait un travail positif et E_{pp} diminue d’autant. Quand il monte, c’est l’inverse : le poids fait un travail négatif et l’énergie potentielle augmente. L’énergie potentielle est une réserve de travail que le poids pourra fournir plus tard.']},
{t:'L’énergie potentielle élastique',p:[
 'Un ressort comprimé ou étiré stocke aussi de l’énergie : c’est elle qui propulse la pierre d’un lance-pierre. E_{pe} = {{1//2}} k x², avec k la raideur et x l’allongement en mètres.',
 'Le carré compte encore : un ressort deux fois plus comprimé stocke quatre fois plus d’énergie.']},
{t:'Conserver ou perdre l’énergie mécanique',p:[
 'Sans frottement, E_{m} se conserve : on peut calculer une vitesse à partir d’une hauteur, sans connaître la forme du trajet. Un toboggan de 5 m de haut donne v = √(2 × 10 × 5) = 10 m/s en bas, qu’il soit droit ou en spirale.',
 'Avec des frottements, ΔE_{m} = W([[f]]) < 0. L’énergie n’est pas détruite : elle devient de la chaleur.']},
{t:'La méthode de la conservation',ol:[
 'Choisir le système et le référentiel.',
 'Faire le bilan des forces. Vérifier que seul le poids, ou la tension d’un ressort, travaille : les forces perpendiculaires au mouvement, comme une réaction sans frottement ou la tension d’un fil de pendule, ne travaillent pas.',
 'Choisir l’état de référence de l’énergie potentielle.',
 'Écrire E_{m} au point de départ A et au point cherché B, puis poser E_{m}(A) = E_{m}(B).',
 'Exemple : un pendule de longueur ℓ = 1 m est lâché sans vitesse à 60° de la verticale. Il descend de h = ℓ(1 − cos 60°) = 0,5 m. En bas, {{1//2}} m v² = m g h donne v = √(2 × 10 × 0,5) ≈ 3,2 m/s.']},
{t:'Le ressort horizontal',p:[
 'Un solide de 0,2 kg est accroché à un ressort horizontal de raideur 20 N/m. On l’écarte de 10 cm, puis on le lâche sans vitesse, sans frottement. Au départ, toute l’énergie est élastique : E_{m} = {{1//2}} × 20 × 0,1² = 0,1 J.',
 'En repassant par la position d’équilibre, le ressort n’est plus déformé : toute l’énergie est cinétique, {{1//2}} × 0,2 × v² = 0,1 J, donc v = 1 m/s. Le solide oscille ensuite entre −10 cm et +10 cm, en échangeant sans cesse énergie élastique et énergie cinétique.']}],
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
 {q:'Un objet de 2 kg est à 5 m au-dessus du sol, pris comme référence (g = 10 N/kg). Son énergie potentielle de pesanteur vaut :',ok:'100 J',no:[['10 J','Il manque g : E_{pp} = m g z.'],['−100 J','z est compté vers le haut depuis le sol : il est positif.'],['20 J','Il manque l’altitude : E_{pp} = m g z.']],ex:'E_{pp} = 2 × 10 × 5 = 100 J.'},
 {q:'Un livre est posé sur une table de 0,8 m. On prend la table comme référence. Son énergie potentielle de pesanteur vaut :',p:1,ok:'0 J',no:[['16 J','C’est la valeur avec le sol comme référence.'],['8 J','z est mesuré depuis la référence : ici z = 0.'],['−16 J','Le livre est au niveau de la référence, ni au-dessus ni au-dessous.']],ex:'Avec la table comme référence, z = 0, donc E_{pp} = 0.'},
 {q:'Changer l’état de référence change :',ok:'la valeur de E_{pp}, pas ses variations',no:[['la valeur de E_{pp} et ses variations','Les variations ne dépendent que de la différence d’altitude.'],['ni la valeur de E_{pp} ni ses variations','La valeur dépend de l’endroit où l’on place z = 0.'],['le travail du poids','Le travail du poids ne dépend que de z_{A} − z_{B}.']],ex:'ΔE_{pp} = m g (z_{B} − z_{A}) : la référence se simplifie.'},
 {q:'Un objet monte. Son énergie potentielle de pesanteur augmente de 50 J. Le travail de son poids vaut :',p:1,ok:'−50 J',no:[['50 J','W([[P]]) = −ΔE_{pp} : quand E_{pp} augmente, le poids fait un travail négatif.'],['0 J','L’altitude change, donc le poids travaille.'],['il dépend du chemin suivi','Le travail du poids ne dépend que des altitudes de départ et d’arrivée.']],ex:'W([[P]]) = E_{pp}(A) − E_{pp}(B) = −ΔE_{pp} = −50 J.'},
 {q:'Un ressort de raideur 100 N/m est allongé de 5 cm. Son énergie potentielle élastique vaut :',p:1,ok:'0,125 J',no:[['1 250 J','x doit être en mètres : 5 cm = 0,05 m.'],['2,5 J','x est au carré dans E_{pe}.'],['0,25 J','Il manque le facteur {{1//2}}.']],ex:'E_{pe} = {{1//2}} × 100 × 0,05² = 0,125 J.'},
 {q:'On comprime un ressort deux fois plus. Son énergie potentielle élastique est multipliée par :',ok:'4',no:[['2','x est au carré dans {{1//2}} k x².'],['8','(2x)² = 4x².'],['1','L’énergie stockée dépend de la compression.']],ex:'E_{pe} est proportionnelle à x².'},
 {q:'Au point le plus haut de sa course, un pendule a :',ok:'une énergie cinétique nulle',no:[['une énergie potentielle nulle','Au plus haut, E_{pp} est maximale.'],['une énergie mécanique nulle','E_{m} = E_{c} + E_{p} vaut alors E_{p}, qui n’est pas nulle.'],['une vitesse maximale','La vitesse est maximale en bas, nulle aux extrémités.']],ex:'Il s’arrête un instant : v = 0, toute l’énergie est potentielle.'},
 {q:'Sans frottement, un enfant part du repos en haut d’un toboggan en spirale de 5 m de haut (g = 10 N/kg). En bas, sa vitesse vaut :',ok:'10 m/s',no:[['elle dépend de la longueur de la spirale','Sans frottement, seule la hauteur compte.'],['100 m/s','100 est v² : il faut prendre la racine carrée.'],['7,1 m/s','Il manque le facteur 2 : v = √(2gh).']],ex:'m g h = {{1//2}} m v², donc v = √(2 × 10 × 5) = 10 m/s.'},
 {q:'Un skieur arrive en bas avec moins d’énergie mécanique qu’en haut. L’énergie manquante :',ok:'est devenue de la chaleur',no:[['a disparu','L’énergie ne disparaît jamais : elle change de forme.'],['est devenue de l’énergie potentielle','En bas, son énergie potentielle a diminué.'],['est restée en haut de la piste','L’énergie appartient au système, pas au lieu.']],ex:'ΔE_{m} = W([[f]]) < 0 : les frottements chauffent la neige, les skis et l’air.'},
 {q:'Un pendule de 1 m est lâché sans vitesse quand le fil fait 60° avec la verticale. En arrivant en bas, il est descendu de :',p:1,ok:'0,5 m',no:[['1 m','Il ne part pas à l’horizontale : h = ℓ(1 − cos θ).'],['0,87 m','h = ℓ(1 − cos θ), pas ℓ sin θ.'],['0,13 m','On utilise cos θ, pas sin θ : 1 − cos 60° = 0,5.']],ex:'h = ℓ − ℓ cos θ = 1 − 0,5 = 0,5 m.'},
 {q:'Une bille de 0,1 kg tombe de 10 m sans vitesse initiale et arrive au sol à 12 m/s (g = 10 N/kg). L’énergie perdue en frottements vaut :',ok:'2,8 J',no:[['7,2 J','C’est l’énergie cinétique à l’arrivée.'],['10 J','C’est l’énergie mécanique au départ.'],['17,2 J','On fait la différence des énergies mécaniques, pas leur somme.']],ex:'E_{m}(départ) = 0,1 × 10 × 10 = 10 J ; E_{m}(arrivée) = {{1//2}} × 0,1 × 12² = 7,2 J. Perte : 2,8 J.'},
 {q:'Un solide de 0,2 kg accroché à un ressort horizontal (k = 20 N/m) est écarté de 10 cm puis lâché, sans frottement. Il repasse par sa position d’équilibre à :',ok:'1 m/s',no:[['100 m/s','x doit être en mètres : 10 cm = 0,1 m.'],['0,71 m/s','Il manque le facteur {{1//2}} dans E_{c}.'],['0 m/s','À l’équilibre, toute l’énergie est cinétique : la vitesse y est maximale.']],ex:'{{1//2}} × 20 × 0,1² = 0,1 J = {{1//2}} × 0,2 × v², donc v = 1 m/s.'}],
exos:[
 {t:'Le lancer vertical',e:'Un ballon de 0,5 kg est lancé verticalement vers le haut à 12 m/s, depuis 1,5 m au-dessus du sol. On néglige les frottements. g = 10 N/kg. Référence : le sol.',q:['1. Calculer son énergie mécanique au départ.','2. Quelle altitude maximale atteint-il ?','3. Avec quelle vitesse touche-t-il le sol ?'],ind:'L’énergie mécanique se conserve : écris-la au départ, puis au point cherché.',cor:[['E_{c} = {{1//2}} × 0,5 × 12² = 36 J et E_{pp} = 0,5 × 10 × 1,5 = 7,5 J','Au départ, il a les deux.'],['E_{m} = 36 + 7,5 = 43,5 J','E_{m} = E_{c} + E_{pp}.'],['Au sommet, v = 0 : 0,5 × 10 × z = 43,5, donc z = 8,7 m','Toute l’énergie est potentielle.'],['Au sol, z = 0 : {{1//2}} × 0,5 × v² = 43,5, donc v = √174 ≈ 13,2 m/s','Toute l’énergie est cinétique.']],pi:'Le ballon part de 1,5 m, pas du sol : sans E_{pp} initiale, tu trouverais 7,2 m au lieu de 8,7 m.'},
 {t:'Le pendule',e:'Un pendule de 0,2 kg, au bout d’un fil de 0,8 m, est lâché sans vitesse quand le fil fait 60° avec la verticale. g = 10 N/kg. On néglige les frottements.',q:['1. De quelle hauteur la masse descend-elle jusqu’au point le plus bas ?','2. Calculer sa vitesse au point le plus bas.','3. Pour quel angle sa vitesse vaut-elle 2 m/s ?'],ind:'La hauteur au-dessus du point le plus bas vaut ℓ(1 − cos θ).',cor:[['h = 0,8 × (1 − cos 60°) = 0,4 m','Position la plus basse prise comme référence.'],['{{1//2}} m v² = m g h, donc v = √(2 × 10 × 0,4) = √8 ≈ 2,8 m/s','Conservation de E_{m}, la masse se simplifie.'],['Pour v = 2 m/s : g(0,4 − z) = {{1//2}} × 4, donc z = 0,2 m','z est la hauteur au-dessus du point le plus bas.'],['0,8(1 − cos θ) = 0,2, donc cos θ = 0,75 et θ ≈ 41°','On retrouve l’angle à partir de la hauteur.']],pi:'La tension du fil ne travaille pas, car elle est perpendiculaire à la trajectoire : E_{m} se conserve.'},
 {t:'Les frottements',e:'Un skieur de 80 kg part sans vitesse de A et arrive en B, 20 m plus bas, à 15 m/s. La piste mesure 100 m. g = 10 N/kg. Référence : B.',q:['1. Calculer son énergie mécanique en A et en B.','2. Calculer le travail des frottements.','3. Calculer la force de frottement, supposée constante.'],ind:'La perte d’énergie mécanique est égale au travail des frottements.',cor:[['E_{m}(A) = 80 × 10 × 20 = 16 000 J','En A, il est immobile : seule E_{pp} compte.'],['E_{m}(B) = {{1//2}} × 80 × 15² = 9 000 J','En B, z = 0 : seule E_{c} compte.'],['W([[f]]) = 9 000 − 16 000 = −7 000 J','ΔE_{m} = W([[f]]).'],['f = {{7 000//100}} = 70 N','W([[f]]) = −f × L, avec L la longueur de la piste.']],pi:'On divise par la longueur de la piste, 100 m, pas par la hauteur, 20 m.'}]
},

calo:{
idee:'La chaleur est de l’énergie qui **passe du chaud vers le froid**. On la mesure par ce qu’elle produit : une élévation de température ou un changement d’état.',
blocs:[
{t:'Chaleur et température, ce n’est pas pareil',p:[
 'La **température** dit à quel point les particules d’un corps s’agitent. Elle se mesure au thermomètre, en degrés Celsius (°C) ou en kelvins (K) : T = θ + 273. Un écart de 1 °C est égal à un écart de 1 K.',
 'La **chaleur**, notée Q, est de l’énergie qui passe d’un corps chaud à un corps froid. Elle se mesure en joules. Un seau d’eau tiède contient beaucoup plus d’énergie thermique qu’une allumette enflammée, même si l’allumette est bien plus chaude.',
 'La chaleur se transmet de trois façons. Par **conduction**, de proche en proche dans la matière : le manche d’une cuillère dans le thé chaud. Par **convection**, grâce au mouvement d’un fluide : l’air chaud monte, l’air froid descend. Par **rayonnement**, même dans le vide : c’est ainsi que la chaleur du Soleil nous arrive.']},
{t:'Le mélange trouve un compromis',w:'melange',p:[
 'Verse de l’eau chaude dans de l’eau froide : l’eau chaude cède de la chaleur, l’eau froide en reçoit, jusqu’à ce que les deux aient la même température. Dans un récipient isolé, rien ne s’échappe : la chaleur cédée est égale à la chaleur reçue.',
 'Fais varier les masses et les températures. Avec deux masses égales, la température finale est la moyenne des deux. Sinon, la plus grande masse tire la température finale vers la sienne.']},
{t:'Combien de chaleur pour chauffer ?',p:[
 'Chauffer 2 kg d’eau demande deux fois plus d’énergie que 1 kg. Chauffer de 40 °C demande deux fois plus que de 20 °C. Et l’eau demande plus d’énergie que le fer pour la même élévation : chaque matière a sa **capacité thermique massique** c.',
 'Q = m c (θ_{f} − θ_{i}). Pour l’eau, c ≈ 4 180 J·kg⁻¹·K⁻¹ : il faut 4 180 J pour chauffer 1 kg d’eau de 1 °C. C’est beaucoup, et c’est pour cela que l’océan adoucit le climat de Dakar.']},
{t:'Capacité thermique massique et capacité thermique',p:[
 'La capacité thermique massique c dépend de la matière. Plus elle est grande, plus il faut d’énergie pour chauffer le corps, et plus il garde longtemps sa chaleur.'],ol:[
 'Eau liquide : 4 180 J·kg⁻¹·K⁻¹. Glace : 2 100. Aluminium : 900. Fer : 450. Cuivre : 385.',
 'Pour un corps donné de masse m, on utilise sa **capacité thermique** C = m c, en J·K⁻¹ : Q = C (θ_{f} − θ_{i}).',
 'Exemple : une casserole en aluminium de 0,5 kg passe de 20 °C à 80 °C. Q = 0,5 × 900 × 60 = 27 000 J.',
 'La même énergie donnée à 0,5 kg d’eau ne la chaufferait que de {{27 000//0,5 × 4 180}} ≈ 13 °C.']},
{t:'Le palier : de la chaleur qui ne chauffe pas',fig:'palier',p:[
 'Chauffe de la glace à −20 °C. Sa température monte jusqu’à 0 °C, puis reste bloquée tant qu’il reste de la glace. La chaleur reçue sert à défaire la glace, pas à la réchauffer : c’est un **palier** de changement d’état.',
 'Q = m L, où L est la chaleur latente : 334 kJ par kilogramme pour faire fondre la glace, 2 260 kJ par kilogramme pour vaporiser l’eau. La transpiration rafraîchit, car l’eau qui s’évapore emporte beaucoup de chaleur.']},
{t:'De la glace froide à l’eau tiède',p:[
 'Pour transformer 100 g de glace à −10 °C en eau à 20 °C, on découpe le trajet en étapes, chacune avec sa formule. Les chaleurs latentes de l’eau valent L_{f} = 334 kJ/kg pour la fusion et L_{v} = 2 260 kJ/kg pour la vaporisation.'],ol:[
 'Chauffer la glace de −10 °C à 0 °C : Q_{1} = 0,1 × 2 100 × 10 = 2 100 J, avec c de la glace.',
 'Fondre la glace à 0 °C : Q_{2} = 0,1 × 334 000 = 33 400 J. La température ne bouge pas.',
 'Chauffer l’eau liquide de 0 °C à 20 °C : Q_{3} = 0,1 × 4 180 × 20 = 8 360 J, avec c de l’eau.',
 'Total : Q = 2 100 + 33 400 + 8 360 = 43 860 J. La fusion en demande à elle seule plus des trois quarts.',
 'Dans l’autre sens, l’eau qui gèle cède de la chaleur : Q = −m L_{f}.']},
{t:'Le calorimètre et la méthode des mélanges',p:[
 'Un calorimètre est un récipient isolé, comme une bouteille thermos. On y mélange des corps à des températures différentes, et on écrit que la somme de toutes les chaleurs échangées est nulle : Q_{1} + Q_{2} + … = 0.',
 'Le calorimètre se réchauffe lui aussi : on en tient compte avec sa capacité thermique C, en J/K. Il échange Q = C (θ_{f} − θ_{i}).']},
{t:'Mesurer la capacité thermique du calorimètre',p:[
 'Le calorimètre absorbe lui aussi de la chaleur. Pour connaître sa capacité thermique C, on fait un premier mélange dont on connaît tout, sauf C.'],ol:[
 'Le calorimètre contient 200 g d’eau à 20 °C. On ajoute 200 g d’eau à 60 °C. L’équilibre s’établit à 38 °C.',
 'L’eau chaude cède : 0,2 × 4 180 × (38 − 60) = −18 392 J.',
 'L’eau froide et le calorimètre reçoivent : (0,2 × 4 180 + C)(38 − 20) = (836 + C) × 18.',
 'Somme nulle : (836 + C) × 18 = 18 392, donc 836 + C ≈ 1 022 et C ≈ 186 J·K⁻¹.',
 'Sans le calorimètre, on aurait trouvé 40 °C : il a absorbé une partie de la chaleur.']},
{t:'Mélanger de l’eau et de la glace',p:[
 'On met 20 g de glace à 0 °C dans 200 g d’eau à 30 °C. Il faut d’abord vérifier que la glace peut fondre entièrement : la fondre demande 0,02 × 334 000 = 6 680 J, et l’eau en refroidissant jusqu’à 0 °C pourrait céder 0,2 × 4 180 × 30 = 25 080 J. C’est assez.',
 'On écrit ensuite la somme des chaleurs : la fusion de la glace, le réchauffement de l’eau de fusion de 0 °C à θ, et le refroidissement de l’eau chaude. 6 680 + 0,02 × 4 180 θ + 0,2 × 4 180 (θ − 30) = 0, d’où 919,6 θ = 18 400 et θ ≈ 20 °C.',
 'Si l’eau ne pouvait pas fournir assez de chaleur, l’équilibre s’établirait à 0 °C, avec de la glace restante.']}],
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
 {q:'Pour chauffer 2 kg d’eau de 20 °C à 70 °C (c = 4 180 J·kg⁻¹·K⁻¹), il faut :',ok:'418 000 J',no:[['8 360 J','Il manque l’élévation de température : 70 − 20 = 50 °C.'],['585 200 J','On multiplie par θ_{f} − θ_{i} = 50, pas par θ_{f} = 70.'],['−418 000 J','L’eau reçoit de la chaleur : Q est positive.']],ex:'Q = m c (θ_{f} − θ_{i}) = 2 × 4 180 × 50 = 418 000 J.'},
 {q:'0,5 kg d’eau refroidit de 80 °C à 30 °C. La chaleur échangée vaut :',p:1,ok:'−104 500 J',no:[['104 500 J','L’eau cède de la chaleur : θ_{f} − θ_{i} = −50, donc Q < 0.'],['−62 700 J','On multiplie par l’écart 30 − 80 = −50, pas par 30.'],['−167 200 J','On multiplie par l’écart, pas par la température initiale.']],ex:'Q = 0,5 × 4 180 × (30 − 80) = −104 500 J : le signe moins indique que l’eau cède de la chaleur.'},
 {q:'Une température passe de 20 °C à 45 °C. Sa variation vaut :',p:1,ok:'25 K',no:[['298 K','On ajoute 273 à une température, jamais à un écart de températures.'],['318 K','318 K est la température finale, pas la variation.'],['−25 K','La température augmente : la variation est positive.']],ex:'Un écart de 1 °C est égal à un écart de 1 K : Δθ = 25 °C = 25 K.'},
 {q:'On fournit la même énergie à 1 kg d’eau (c = 4 180) et à 1 kg de fer (c = 450). La température qui monte le plus est celle :',ok:'du fer',no:[['de l’eau','L’eau a la plus grande capacité thermique : elle chauffe le moins.'],['des deux, de la même façon','À masse égale, Δθ = {{Q//m c}} dépend de c.'],['d’aucun des deux','Toute énergie reçue sans changement d’état fait monter la température.']],ex:'Δθ = {{Q//m c}} : plus c est petite, plus la température monte. Le fer chauffe environ 9 fois plus que l’eau.'},
 {q:'Pendant que la glace fond sous une pression constante, la température du mélange eau-glace :',ok:'reste à 0 °C',no:[['augmente lentement','La chaleur reçue sert à fondre la glace, pas à la réchauffer.'],['diminue','Le mélange reçoit de la chaleur, il ne se refroidit pas.'],['augmente au même rythme qu’avant','Le changement d’état d’un corps pur se fait à température constante.']],ex:'C’est le palier de fusion : la température reste fixe tant qu’il reste de la glace.'},
 {q:'Pour faire fondre 200 g de glace à 0 °C (L = 334 kJ/kg), il faut :',p:1,ok:'66 800 J',no:[['66 800 000 J','La masse doit être en kilogrammes : 200 g = 0,2 kg.'],['836 J','Pendant un changement d’état, on utilise Q = m L, pas m c Δθ.'],['0 J','La température ne change pas, mais la glace reçoit de la chaleur pour fondre.']],ex:'Q = m L = 0,2 × 334 000 = 66 800 J.'},
 {q:'On mélange 1 kg d’eau à 20 °C et 1 kg d’eau à 60 °C, sans pertes. La température finale vaut :',ok:'40 °C',no:[['80 °C','On n’additionne pas des températures.'],['60 °C','L’eau chaude se refroidit en chauffant l’eau froide.'],['30 °C','Avec des masses égales, θ_{f} est la moyenne : {{20 + 60//2}} = 40 °C.']],ex:'m c (θ − 20) + m c (θ − 60) = 0 donne θ = 40 °C.'},
 {q:'On mélange 100 g d’eau à 80 °C et 300 g d’eau à 20 °C, sans pertes. La température finale vaut :',ok:'35 °C',no:[['50 °C','50 °C serait la moyenne simple, valable seulement pour des masses égales.'],['65 °C','Les masses ont été inversées : c’est l’eau froide la plus abondante.'],['100 °C','On n’additionne pas des températures.']],ex:'0,1(θ − 80) + 0,3(θ − 20) = 0, soit 0,4 θ = 14 et θ = 35 °C.'},
 {q:'La capacité thermique d’un calorimètre s’exprime en :',ok:'J·K⁻¹',no:[['J·kg⁻¹·K⁻¹','C’est l’unité de la capacité thermique massique c, par kilogramme.'],['J','Le joule est l’unité de la chaleur Q.'],['K·J⁻¹','C est le nombre de joules par kelvin, pas l’inverse.']],ex:'C = m c : des J·kg⁻¹·K⁻¹ multipliés par des kg donnent des J·K⁻¹.'},
 {q:'Dans un calorimètre parfaitement isolé, on mélange un corps chaud (1) et un corps froid (2). On écrit :',p:1,ok:'Q_{1} + Q_{2} = 0',no:[['Q_{1} = Q_{2}','Q_{1} est négative et Q_{2} positive : on a Q_{1} = −Q_{2}.'],['Q_{1} + Q_{2} > 0','Dans un système isolé, aucune chaleur ne vient de l’extérieur.'],['θ_{1} = θ_{2} dès le départ','Les températures ne deviennent égales qu’à l’équilibre.']],ex:'Ce que le corps chaud cède, le corps froid le reçoit : la somme des chaleurs échangées est nulle.'},
 {q:'La transpiration rafraîchit le corps, car :',ok:'l’eau qui s’évapore prend de la chaleur à la peau',no:[['l’eau de la sueur est froide','La sueur sort à la température du corps.'],['l’évaporation produit de la chaleur','Vaporiser demande de l’énergie : elle est prise à la peau.'],['la sueur bloque les rayons du Soleil','L’effet vient du changement d’état, pas d’un écran.']],ex:'Vaporiser 1 kg d’eau demande 2 260 kJ : cette chaleur est prise au corps.'},
 {q:'La chaleur du Soleil arrive sur Terre par :',ok:'rayonnement',no:[['conduction','La conduction a besoin de matière : entre le Soleil et la Terre, il y a le vide.'],['convection','La convection est un transport par un fluide en mouvement.'],['l’air chaud qui descend du ciel','L’espace est vide : aucun air ne transporte la chaleur.']],ex:'Le rayonnement est le seul transfert thermique qui traverse le vide.'}],
exos:[
 {t:'Mélange dans un calorimètre',e:'Un calorimètre de capacité thermique C = 150 J·K⁻¹ contient 200 g d’eau à 20 °C. On y verse 150 g d’eau à 70 °C. c = 4 180 J·kg⁻¹·K⁻¹.',q:['1. Quels corps cèdent de la chaleur, quels corps en reçoivent ?','2. Calculer la température d’équilibre.','3. Quelle température aurait-on trouvée en négligeant le calorimètre ?'],ind:'Le calorimètre est à 20 °C, comme l’eau qu’il contient.',cor:[['L’eau chaude cède ; l’eau froide et le calorimètre reçoivent','Chacun évolue vers la température d’équilibre θ.'],['0,15 × 4 180 (θ − 70) + (0,2 × 4 180 + 150)(θ − 20) = 0','Somme des chaleurs nulle.'],['627 θ − 43 890 + 986 θ − 19 720 = 0, donc θ = {{63 610//1 613}} ≈ 39,4 °C','On développe, puis on regroupe.'],['Sans calorimètre : θ = {{0,15 × 70 + 0,2 × 20//0,35}} ≈ 41,4 °C','Le calorimètre absorbe une partie de la chaleur.']],pi:'Le calorimètre part à 20 °C : on l’associe à l’eau froide, pas à l’eau chaude.'},
 {t:'Glace dans l’eau',e:'On met 50 g de glace à −10 °C dans 300 g d’eau à 40 °C. Le calorimètre est négligé. c_{eau} = 4 180, c_{glace} = 2 100 J·kg⁻¹·K⁻¹, L_{f} = 334 kJ/kg.',q:['1. Calculer l’énergie nécessaire pour amener la glace à 0 °C et la faire fondre.','2. Vérifier que toute la glace fond.','3. Calculer la température finale.'],ind:'Découpe la transformation de la glace en étapes : chauffer, fondre, chauffer encore.',cor:[['Glace de −10 °C à 0 °C : 0,05 × 2 100 × 10 = 1 050 J','Avec c de la glace.'],['Fusion : 0,05 × 334 000 = 16 700 J, soit 17 750 J en tout','Q = m L.'],['L’eau en refroidissant jusqu’à 0 °C pourrait céder 0,3 × 4 180 × 40 = 50 160 J > 17 750 J : toute la glace fond','Sinon, l’équilibre serait à 0 °C avec de la glace restante.'],['17 750 + 0,05 × 4 180 θ + 0,3 × 4 180 (θ − 40) = 0','L’eau de fusion se réchauffe de 0 °C à θ.'],['1 463 θ = 32 410, donc θ ≈ 22,2 °C','Somme des chaleurs nulle.']],pi:'L’eau issue de la glace doit aussi être réchauffée de 0 °C à θ : sans ce terme, on trouve une température trop élevée.'},
 {t:'La bouilloire',e:'Une bouilloire de 2 000 W chauffe 1,5 L d’eau de 25 °C à 100 °C en 5 min. c = 4 180 J·kg⁻¹·K⁻¹, L_{v} = 2 260 kJ/kg.',q:['1. Calculer la chaleur reçue par l’eau.','2. Calculer l’énergie électrique consommée et le rendement.','3. Quelle énergie faut-il encore pour vaporiser 10 % de cette eau ?'],ind:'1,5 L d’eau a une masse de 1,5 kg.',cor:[['Q = 1,5 × 4 180 × 75 = 470 250 J','Δθ = 100 − 25 = 75 °C.'],['W = 2 000 × 300 = 600 000 J','5 min = 300 s.'],['η = {{470 250//600 000}} ≈ 0,78, soit 78 %','Une partie chauffe la bouilloire et l’air.'],['Q′ = 0,15 × 2 260 000 = 339 000 J','Vaporiser 150 g demande presque autant que chauffer 1,5 kg.']],pi:'La durée doit être en secondes : avec 5, l’énergie serait 60 fois trop petite.'}]
},

cham:{
idee:'Deux charges s’attirent ou se repoussent **sans se toucher**. Le champ électrique décrit cette influence en chaque point de l’espace.',
blocs:[
{t:'Attraction, répulsion et distance',w:'coulomb',p:[
 'Frotte une règle en plastique sur tes cheveux : elle attire des petits morceaux de papier. Les charges de signes contraires s’attirent, celles de même signe se repoussent.',
 'La force est donnée par la **loi de Coulomb** : F = k {{|q q′|//d²}}. Elle diminue vite avec la distance : divise d par 2, et la force est multipliée par 4. Les deux charges subissent des forces de même valeur et de sens opposés.']},
{t:'Calculer avec la loi de Coulomb',p:[
 'Les charges se donnent souvent en microcoulombs (1 µC = 10^{−6} C) ou en nanocoulombs (1 nC = 10^{−9} C), et les distances en centimètres : on convertit tout en unités SI avant de calculer.'],ol:[
 'Exemple : q = 2 µC et q′ = −3 µC sont à 30 cm l’une de l’autre.',
 'F = 9 × 10⁹ × {{2 × 10^{−6} × 3 × 10^{−6}//0,3²}} = {{0,054//0,09}} = 0,6 N.',
 'Les signes sont contraires : c’est une attraction. Chaque charge est attirée vers l’autre avec une force de 0,6 N.',
 'On met les charges en valeur absolue dans la formule ; le signe sert seulement à trouver le sens.']},
{t:'Une force immense à l’échelle de l’atome',p:[
 'Dans l’atome d’hydrogène, le proton attire l’électron par la force électrique, et aussi par la gravitation. La force électrique est environ 10^{39} fois plus grande. Pour les particules, on néglige donc toujours le poids devant les forces électriques.',
 'À notre échelle, on ne la remarque pas, car la matière est presque toujours neutre : les charges positives et négatives se compensent. Il suffit pourtant de séparer quelques électrons, en frottant une règle, pour voir des papiers bondir.']},
{t:'Le champ : une carte des forces',fig:'lignes',p:[
 'Une charge q crée autour d’elle un **champ électrostatique** [[E]]. Toute charge q′ placée en un point subit alors la force [[F]] = q′[[E]]. Le champ existe même s’il n’y a pas de charge pour le ressentir, comme le relief existe même sans randonneur.',
 'Le champ d’une charge positive s’en éloigne, celui d’une charge négative se dirige vers elle. Entre deux plaques parallèles chargées, il est le même partout : il est **uniforme**, dirigé de la plaque + vers la plaque −, et vaut E = {{U//d}}.']},
{t:'Les lignes de champ',p:[
 'Une **ligne de champ** est une courbe tangente au champ en chacun de ses points, orientée dans le sens du champ. Des grains de semoule posés sur de l’huile, autour d’objets chargés, s’alignent le long de ces lignes : on obtient le **spectre** du champ.',
 'Autour d’une charge ponctuelle, les lignes sont des droites issues de la charge : elles en partent si elle est positive, elles y arrivent si elle est négative. Entre deux charges de signes contraires, elles vont de la charge + vers la charge −. Entre deux plaques, elles sont parallèles et également espacées : le champ est uniforme.',
 'Deux lignes de champ ne se croisent jamais, car le champ n’a qu’une direction en chaque point. Là où elles sont serrées, le champ est intense.']},
{t:'Plusieurs charges : les champs s’ajoutent',p:[
 'Quand plusieurs charges agissent, le champ en un point est la somme vectorielle des champs créés par chacune : [[E]] = [[E_{1}]] + [[E_{2}]].'],ol:[
 'Exemple : +4 nC en A et −4 nC en B, avec AB = 20 cm. Au milieu M, chaque charge est à 0,1 m.',
 'Chaque champ vaut E = 9 × 10⁹ × {{4 × 10^{−9}//0,1²}} = 3 600 V/m.',
 'Le champ de A s’éloigne de A : il pointe vers B. Celui de B pointe vers B. Ils ont le même sens.',
 'Le champ total vaut donc 7 200 V/m, dirigé vers B. Avec deux charges positives, les deux champs s’annuleraient en M.']},
{t:'Le signe de la charge décide du sens',p:[
 '[[F]] = q[[E]] : si q est positive, la force a le sens du champ. Si q est négative, comme pour un électron, la force est de sens contraire.',
 'Entre deux plaques, un proton est donc poussé vers la plaque −, et un électron vers la plaque +. C’est ainsi que les anciens téléviseurs à tube déviaient les électrons pour dessiner l’image.']},
{t:'Une particule dans un champ uniforme',p:[
 'Dans un champ uniforme, la force [[F]] = q[[E]] est la même en tout point, comme le poids près du sol. Une particule chargée y a donc un mouvement semblable à celui d’une balle : en ligne droite si elle part dans la direction du champ, en parabole si elle entre perpendiculairement aux lignes de champ.',
 'Son accélération vaut a = {{|q| E//m}}. Pour un électron dans un champ de 10⁴ V/m, a = {{1,6 × 10^{−19} × 10⁴//9,1 × 10^{−31}}} ≈ 1,8 × 10^{15} m/s² : l’électron passe de 0 à plusieurs milliers de kilomètres par seconde en un milliardième de seconde.']}],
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
 {q:'Deux charges de 2 µC et 5 µC sont à 30 cm l’une de l’autre (k = 9 × 10⁹ SI). La force entre elles vaut :',p:1,ok:'1 N',no:[['0,3 N','La distance est au carré : d² = 0,09 m².'],['10^{−4} N','La distance doit être en mètres : 30 cm = 0,3 m.'],['10^{12} N','Les charges doivent être en coulombs : 1 µC = 10^{−6} C.']],ex:'F = 9 × 10⁹ × {{2 × 10^{−6} × 5 × 10^{−6}//0,3²}} = {{0,09//0,09}} = 1 N.'},
 {q:'On divise par 3 la distance entre deux charges. La force est :',ok:'multipliée par 9',no:[['multipliée par 3','La distance est au carré dans la loi de Coulomb.'],['divisée par 9','Plus les charges sont proches, plus la force est grande.'],['multipliée par 6','3² = 9.']],ex:'F est proportionnelle à {{1//d²}} : (d/3)² = d²/9.'},
 {q:'Une charge de 1 µC et une charge de 4 µC se repoussent. La force subie par la petite charge est :',p:1,ok:'de même valeur que celle subie par la grande',no:[['4 fois plus grande','Les deux forces ont la même valeur : le produit q q′ est le même.'],['4 fois plus petite','Chacune subit F = k {{|q q′|//d²}}.'],['dirigée vers la grande charge','Elles se repoussent : la force éloigne la petite charge.']],ex:'Les deux forces sont opposées et de même valeur, comme l’action et la réaction.'},
 {q:'Un électron est placé dans un champ [[E]] dirigé vers la droite. La force qu’il subit est dirigée :',ok:'vers la gauche',no:[['vers la droite','q < 0 : [[F]] = q[[E]] est de sens contraire au champ.'],['perpendiculairement au champ','[[F]] = q[[E]] a la même direction que [[E]].'],['dans aucune direction : elle est nulle','Une charge dans un champ subit toujours une force.']],ex:'Pour une charge négative, la force est opposée au champ.'},
 {q:'Deux plaques distantes de 4 cm sont soumises à 2 000 V. Le champ entre elles vaut :',p:1,ok:'50 000 V/m',no:[['500 V/m','d doit être en mètres : 4 cm = 0,04 m.'],['80 V/m','E = {{U//d}} : on divise, on ne multiplie pas.'],['2 × 10^{−5} V/m','On divise U par d, pas d par U.']],ex:'E = {{2 000//0,04}} = 50 000 V/m.'},
 {q:'Un électron (e = 1,6 × 10^{−19} C) est placé dans un champ de 5 × 10⁴ V/m. La force qu’il subit vaut :',ok:'8 × 10^{−15} N',no:[['3,1 × 10^{23} N','F = |q| × E : on multiplie, on ne divise pas.'],['5 × 10⁴ N','Il manque la charge de l’électron.'],['3,2 × 10^{−24} N','On multiplie e par E, on ne divise pas.']],ex:'F = 1,6 × 10^{−19} × 5 × 10⁴ = 8 × 10^{−15} N.'},
 {q:'Le champ créé par une charge négative est dirigé :',ok:'vers la charge',no:[['en s’éloignant de la charge','C’est le cas d’une charge positive.'],['perpendiculairement aux droites issues de la charge','Le champ d’une charge ponctuelle est radial.'],['toujours vers le haut','Sa direction dépend du point où l’on se place, pas de la verticale.']],ex:'Une charge positive placée près d’elle serait attirée : le champ pointe vers la charge négative.'},
 {q:'Une charge de 1 nC crée, à 10 cm, un champ de :',ok:'900 V/m',no:[['90 V/m','La distance est au carré : d² = 0,01 m².'],['0,09 V/m','La distance doit être en mètres.'],['9 × 10⁹ V/m','Il manque la charge : 1 nC = 10^{−9} C.']],ex:'E = 9 × 10⁹ × {{10^{−9}//0,1²}} = {{9//0,01}} = 900 V/m.'},
 {q:'L’unité V/m est équivalente à :',ok:'N/C',no:[['N·C','[[F]] = q[[E]] : E = {{F//q}}, en newtons par coulomb.'],['C/N','E est une force divisée par une charge, pas l’inverse.'],['V·m','Entre deux plaques, E = {{U//d}} : des volts divisés par des mètres.']],ex:'E = {{F//q}} s’exprime en N/C, et E = {{U//d}} en V/m : les deux unités sont égales.'},
 {q:'Entre deux plaques parallèles chargées, les lignes de champ sont :',ok:'parallèles, de la plaque + vers la plaque −',no:[['parallèles, de la plaque − vers la plaque +','Le champ va du + vers le −, comme la force sur une charge positive.'],['des cercles autour du centre des plaques','Le champ y est uniforme : mêmes direction, sens et valeur partout.'],['plus serrées au centre','Un champ uniforme a des lignes également espacées.']],ex:'Le champ est uniforme : lignes parallèles, perpendiculaires aux plaques, dirigées vers la plaque −.'},
 {q:'Un électron (m = 9,1 × 10^{−31} kg) est dans un champ de 10⁴ V/m. Son poids est :',ok:'négligeable devant la force électrique',no:[['du même ordre que la force électrique','P ≈ 9 × 10^{−30} N et F = 1,6 × 10^{−15} N.'],['plus grand que la force électrique','La force électrique est environ 10^{14} fois plus grande.'],['nul','Le poids est très petit, mais pas nul.']],ex:'F/P ≈ {{1,6 × 10^{−15}//9 × 10^{−30}}} ≈ 2 × 10^{14} : on néglige le poids.'},
 {q:'Deux charges positives identiques sont en A et en B. Au milieu de [AB], le champ total est :',p:1,ok:'nul',no:[['deux fois le champ d’une seule charge','Les deux champs ont même valeur mais des sens opposés.'],['égal au champ d’une seule charge','Les champs s’ajoutent comme des vecteurs.'],['dirigé vers A','Par symétrie, aucun sens n’est privilégié.']],ex:'Chaque charge crée un champ qui s’éloigne d’elle : au milieu, les deux vecteurs s’annulent.'},
 {q:'Entre deux plaques parallèles, un proton va de la plaque + vers la plaque −. La force qu’il subit :',ok:'garde la même valeur',no:[['augmente près de la plaque −','Le champ est uniforme : F = eE partout.'],['diminue en s’éloignant de la plaque +','Le champ ne dépend pas de la position entre les plaques.'],['change de sens au milieu','Le champ a le même sens partout entre les plaques.']],ex:'Dans un champ uniforme, [[F]] = q[[E]] est la même en tout point.'}],
exos:[
 {t:'Trois charges alignées',e:'Une charge q_{A} = +2 µC est en A, une charge q_{B} = −2 µC en B, avec AB = 20 cm. Une charge q_{C} = +1 µC est placée au milieu C de [AB]. k = 9 × 10⁹ SI.',q:['1. Calculer la force exercée par A sur C, et donner son sens.','2. Même question pour la force exercée par B sur C.','3. En déduire la force totale subie par C.'],ind:'Fais un schéma : la charge en A repousse C, celle en B l’attire.',cor:[['F_{A/C} = 9 × 10⁹ × {{2 × 10^{−6} × 10^{−6}//0,1²}} = 1,8 N','AC = 10 cm = 0,1 m.'],['A et C sont positives : la force éloigne C de A, donc elle est dirigée vers B','Répulsion.'],['F_{B/C} = 1,8 N, dirigée vers B','B et C sont de signes contraires : attraction.'],['Les deux forces ont le même sens : F = 1,8 + 1,8 = 3,6 N, vers B','Les forces s’ajoutent comme des vecteurs.']],pi:'Les deux forces ont la même valeur, mais elles ne s’annulent pas : elles ont le même sens.'},
 {t:'L’électron entre deux plaques',e:'Deux plaques sont distantes de 2 cm et soumises à 400 V. Un électron se trouve entre elles. e = 1,6 × 10^{−19} C, m = 9,1 × 10^{−31} kg, g = 10 N/kg.',q:['1. Calculer le champ et préciser son sens.','2. Calculer la force subie par l’électron et son sens.','3. Comparer cette force au poids de l’électron.','4. Calculer son accélération.'],ind:'E = {{U//d}}, puis F = |q| E.',cor:[['E = {{400//0,02}} = 20 000 V/m, de la plaque + vers la plaque −','Champ uniforme.'],['F = 1,6 × 10^{−19} × 20 000 = 3,2 × 10^{−15} N, vers la plaque +','Charge négative : force opposée au champ.'],['P = 9,1 × 10^{−31} × 10 ≈ 9,1 × 10^{−30} N, donc F/P ≈ 3,5 × 10^{14}','Le poids est négligeable.'],['a = {{F//m}} = {{3,2 × 10^{−15}//9,1 × 10^{−31}}} ≈ 3,5 × 10^{15} m/s²','Deuxième loi de Newton, poids négligé.']],pi:'L’électron va vers la plaque +, contre le sens du champ.'},
 {t:'Le pendule électrostatique',e:'Une petite boule de 0,2 g portant une charge de 20 nC est suspendue à un fil. On applique un champ horizontal uniforme de 5 × 10⁴ V/m. g = 10 N/kg.',q:['1. Faire le bilan des forces.','2. Calculer la force électrique et le poids.','3. Calculer l’angle du fil avec la verticale à l’équilibre.','4. Que se passe-t-il si la charge est négative ?'],ind:'À l’équilibre, la somme des trois forces est nulle.',cor:[['Poids [[P]] vertical, force électrique [[F]] horizontale, tension [[T]] du fil','Trois forces à l’équilibre.'],['F = 20 × 10^{−9} × 5 × 10⁴ = 10^{−3} N et P = 2 × 10^{−4} × 10 = 2 × 10^{−3} N','0,2 g = 2 × 10^{−4} kg.'],['tan α = {{F//P}} = 0,5, donc α ≈ 27°','Le fil s’aligne sur la résultante de [[P]] et [[F]].'],['Le fil dévie du même angle, mais du côté opposé','La force électrique change de sens.']],pi:'La masse doit être en kilogrammes : 0,2 g = 2 × 10^{−4} kg, et non 0,2 kg.'}]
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
{t:'Calculer un travail entre deux plaques',p:[
 'La plaque A est reliée à la borne + d’un générateur, la plaque B à la borne −, avec U_{AB} = 500 V. Le champ va de A vers B.'],ol:[
 'Un proton va de A à B : W = e U_{AB} = 1,6 × 10^{−19} × 500 = 8 × 10^{−17} J. Travail moteur : il suit le champ.',
 'Un électron va de B à A : W = (−e) × U_{BA} = (−e) × (−500 V) = 8 × 10^{−17} J. Moteur aussi : il remonte le champ, ce qui est son sens naturel.',
 'Un électron va de A à B : W = (−e) × 500 = −8 × 10^{−17} J. Travail résistant : il est freiné.',
 'Une charge qui se déplace parallèlement aux plaques ne change pas de potentiel : W = 0.']},
{t:'Le potentiel entre deux plaques',p:[
 'Entre deux plaques, le potentiel décroît régulièrement de la plaque + à la plaque −. Si l’on prend la plaque − comme référence (V = 0), un point situé à la distance x de la plaque + a le potentiel V = U − E x.',
 'Exemple : plaques distantes de 5 cm, U = 1 000 V, donc E = 20 000 V/m. À 2 cm de la plaque +, V = 1 000 − 20 000 × 0,02 = 600 V.',
 'Tous les points situés à la même distance des plaques ont le même potentiel : ils forment une **surface équipotentielle**, un plan parallèle aux plaques. Les équipotentielles sont toujours perpendiculaires aux lignes de champ.']},
{t:'Accélérer une particule',w:'accel',p:[
 'Entre deux plaques, une particule chargée partie du repos est accélérée. Toute l’énergie gagnée devient cinétique : {{1//2}} m v² = |q| U.',
 'Choisis la particule et la tension. Sous 100 V, un électron gagne 100 eV : l’**électronvolt** est l’énergie gagnée par une charge e sous 1 V, soit 1,6 × 10^{−19} J. Un proton gagne la même énergie, mais il est 1 836 fois plus lourd : il va beaucoup moins vite.']},
{t:'Le canon à électrons',p:[
 'Dans un canon à électrons, un filament chauffé libère des électrons près de la cathode. Une anode, portée à un potentiel plus élevé, les attire et les accélère. Sous 2 000 V, chaque électron gagne 2 000 eV = 3,2 × 10^{−16} J.'],ol:[
 'Théorème de l’énergie cinétique, poids négligé : {{1//2}} m v² − 0 = e U.',
 'v = √({{2 e U//m}}) = √({{2 × 3,2 × 10^{−16}//9,1 × 10^{−31}}}) ≈ 2,7 × 10^{7} m/s.',
 'Si l’électron arrive avec une vitesse v_{0}, on écrit {{1//2}} m v² − {{1//2}} m v_{0}² = e U.',
 'Si la tension s’oppose à son mouvement, la même relation, avec un travail négatif, permet de calculer la tension qui l’arrête.']},
{t:'L’énergie potentielle électrostatique',p:[
 'Une charge q placée en un point de potentiel V possède l’énergie potentielle E_{p} = q V, à une constante près. Le travail de la force est l’opposé de la variation de cette énergie : W_{AB} = E_{p}(A) − E_{p}(B).',
 'Si aucune autre force ne travaille, l’énergie totale se conserve : E_{c} + qV reste constante. Ce que la charge perd en énergie potentielle, elle le gagne en énergie cinétique.']},
{t:'La méthode en quatre étapes',ol:[
 'Écrire la charge avec son signe : q = +e pour un proton, q = −e pour un électron.',
 'Écrire la tension dans l’ordre du déplacement, de A vers B : U_{AB} = V_{A} − V_{B}. Si l’on connaît U_{BA}, alors U_{AB} = −U_{BA}.',
 'Calculer W_{AB} = q U_{AB}. Son signe dit si la particule est accélérée ou freinée.',
 'Appliquer le théorème de l’énergie cinétique : E_{c}(B) − E_{c}(A) = W_{AB}, puis en déduire la vitesse.']}],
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
 {q:'Une charge de 2 µC va de A à B, avec U_{AB} = 100 V. Le travail de la force électrostatique vaut :',ok:'2 × 10^{−4} J',no:[['200 J','La charge doit être en coulombs : 2 µC = 2 × 10^{−6} C.'],['5 × 10^{7} J','W = q U : on multiplie, on ne divise pas.'],['−2 × 10^{−4} J','q > 0 et U_{AB} > 0 : le travail est positif.']],ex:'W = q U_{AB} = 2 × 10^{−6} × 100 = 2 × 10^{−4} J.'},
 {q:'Un électron va de A à B, avec U_{AB} = 200 V. Le travail de la force électrostatique vaut :',p:1,ok:'−3,2 × 10^{−17} J',no:[['3,2 × 10^{−17} J','Pour un électron, q = −e : le signe change.'],['−200 J','Il faut multiplier par la charge de l’électron.'],['−1,25 × 10^{21} J','W = q U : on multiplie, on ne divise pas.']],ex:'W = q U_{AB} = −1,6 × 10^{−19} × 200 = −3,2 × 10^{−17} J : l’électron va vers les potentiels bas : il est freiné.'},
 {q:'Le travail de la force électrostatique de A à B :',ok:'ne dépend que de V_{A} − V_{B}',no:[['dépend de la longueur du trajet','Comme le poids, cette force est conservative.'],['est toujours positif','Son signe dépend de q et de U_{AB}.'],['est nul si le trajet est courbe','La forme du trajet ne compte pas.']],ex:'W_{AB} = q (V_{A} − V_{B}), quel que soit le chemin.'},
 {q:'Le champ électrostatique est dirigé :',ok:'vers les potentiels décroissants',no:[['vers les potentiels croissants','Une charge positive descend les potentiels, dans le sens du champ.'],['perpendiculairement aux lignes de champ','Le champ est tangent aux lignes de champ.'],['de la plaque − vers la plaque +','Il va de la plaque +, de potentiel élevé, vers la plaque −.']],ex:'Le champ « descend » les potentiels, comme l’eau descend une pente.'},
 {q:'Une charge se déplace perpendiculairement au champ, dans un champ uniforme. Le travail de la force électrostatique est :',ok:'nul',no:[['positif','La force est perpendiculaire au déplacement.'],['négatif','La force ne s’oppose pas au déplacement.'],['égal à q E × d','Seul le déplacement parallèle au champ compte.']],ex:'Le potentiel ne change pas : ce déplacement suit une équipotentielle.'},
 {q:'Dans un champ uniforme de 10⁴ V/m, AB = 3 cm fait un angle de 60° avec [[E]]. U_{AB} vaut :',p:1,ok:'150 V',no:[['300 V','Il manque cos 60° = 0,5.'],['260 V','On utilise cos 60°, pas cos 30°.'],['1,5 × 10^{4} V','La longueur doit être en mètres : 3 cm = 0,03 m.']],ex:'U_{AB} = E × AB × cos α = 10⁴ × 0,03 × 0,5 = 150 V.'},
 {q:'Un électron accéléré sous 500 V à partir du repos gagne une énergie de :',ok:'8 × 10^{−17} J',no:[['500 J','500 eV, et non 500 J : 1 eV = 1,6 × 10^{−19} J.'],['3,1 × 10^{21} J','On multiplie par e, on ne divise pas.'],['−8 × 10^{−17} J','L’électron est accéléré : il gagne de l’énergie.']],ex:'E_{c} = e U = 1,6 × 10^{−19} × 500 = 8 × 10^{−17} J = 500 eV.'},
 {q:'Un électron et un proton sont accélérés sous la même tension. À la sortie :',p:1,ok:'ils ont la même énergie, mais le proton est plus lent',no:[['ils ont la même vitesse','Même énergie, mais le proton est 1 836 fois plus lourd.'],['le proton a plus d’énergie','Ils ont la même charge en valeur : |q| U est le même.'],['le proton est plus rapide','À énergie égale, le plus lourd va le moins vite.']],ex:'{{1//2}} m v² = e U : à énergie égale, v est plus petite si m est plus grande.'},
 {q:'Un électron se trouve en un point de potentiel 100 V. Son énergie potentielle électrostatique vaut :',ok:'−1,6 × 10^{−17} J',no:[['1,6 × 10^{−17} J','q = −e pour un électron : E_{p} = qV est négative.'],['100 J','Il faut multiplier le potentiel par la charge.'],['−100 J','La charge de l’électron vaut −1,6 × 10^{−19} C, pas −1 C.']],ex:'E_{p} = q V = −1,6 × 10^{−19} × 100 = −1,6 × 10^{−17} J.'},
 {q:'Un ion de charge +e passe d’un point de potentiel 300 V à un point de potentiel 100 V, sans autre force. Son énergie cinétique :',ok:'augmente de 200 eV',no:[['diminue de 200 eV','Une charge positive qui va vers les potentiels bas gagne de la vitesse.'],['augmente de 400 eV','On fait la différence des potentiels, pas leur somme.'],['ne change pas','Le potentiel change, donc la force travaille.']],ex:'ΔE_{c} = W = e (300 − 100) = 200 eV.'},
 {q:'Un électron (m = 9,1 × 10^{−31} kg) part du repos et est accéléré sous 100 V. Sa vitesse vaut environ :',p:1,ok:'5,9 × 10^{6} m/s',no:[['3,5 × 10^{13} m/s','C’est v² : il faut prendre la racine carrée.'],['4,2 × 10^{6} m/s','Il manque le facteur 2 : v = √({{2eU//m}}).'],['1,4 × 10^{5} m/s','C’est la vitesse d’un proton, 1 836 fois plus lourd.']],ex:'v = √({{2 × 1,6 × 10^{−19} × 100//9,1 × 10^{−31}}}) ≈ 5,9 × 10^{6} m/s.'},
 {q:'Entre deux plaques, un électron laissé libre se dirige spontanément :',ok:'vers les potentiels élevés',no:[['vers les potentiels bas','C’est le cas d’une charge positive.'],['parallèlement aux plaques','La force est perpendiculaire aux plaques.'],['nulle part : il reste immobile','Une charge dans un champ subit une force.']],ex:'L’électron est attiré par la plaque +, de potentiel le plus élevé.'},
 {q:'Entre deux plaques parallèles, les surfaces équipotentielles sont :',ok:'des plans parallèles aux plaques',no:[['des plans perpendiculaires aux plaques','Les équipotentielles sont perpendiculaires aux lignes de champ, elles-mêmes perpendiculaires aux plaques.'],['des sphères','C’est le cas autour d’une charge ponctuelle.'],['inexistantes','Chaque valeur du potentiel définit une surface.']],ex:'Le potentiel ne dépend que de la distance aux plaques : il est le même sur tout plan parallèle aux plaques.'}],
exos:[
 {t:'Le canon à électrons',e:'Dans un canon à électrons, les électrons partent sans vitesse de la cathode C et sont accélérés vers l’anode A, sous une tension de 2 000 V. e = 1,6 × 10^{−19} C, m = 9,1 × 10^{−31} kg.',q:['1. Laquelle des deux électrodes est au potentiel le plus élevé ? Donner U_{AC}.','2. Calculer le travail de la force électrostatique de C à A.','3. Calculer la vitesse des électrons en A.'],ind:'Un électron va spontanément vers les potentiels élevés.',cor:[['L’anode : U_{AC} = V_{A} − V_{C} = 2 000 V','Elle attire les électrons.'],['W_{CA} = q U_{CA} = (−e)(−2 000) = 3,2 × 10^{−16} J','U_{CA} = −U_{AC}, et q = −e.'],['{{1//2}} m v² = 3,2 × 10^{−16} J','Théorème de l’énergie cinétique, poids négligé.'],['v = √({{2 × 3,2 × 10^{−16}//9,1 × 10^{−31}}}) ≈ 2,7 × 10^{7} m/s','Près d’un dixième de la vitesse de la lumière.']],pi:'Deux signes moins se compensent : q = −e et U_{CA} = −2 000 V donnent un travail positif.'},
 {t:'Potentiels entre deux plaques',e:'Deux plaques P (+) et N (−) sont distantes de 4 cm. U_{PN} = 200 V et V_{N} = 0. M est à 1 cm de P. e = 1,6 × 10^{−19} C.',q:['1. Calculer le champ entre les plaques.','2. Calculer le potentiel en M.','3. Un proton va de M à N. Calculer le travail de la force électrostatique.','4. Le proton se déplace de 2 cm parallèlement aux plaques. Que vaut ce travail ?'],ind:'Le potentiel décroît régulièrement de P vers N.',cor:[['E = {{200//0,04}} = 5 000 V/m','Champ uniforme.'],['V_{M} = V_{P} − E × PM = 200 − 5 000 × 0,01 = 150 V','On descend de 50 V sur 1 cm.'],['W = e (V_{M} − V_{N}) = 1,6 × 10^{−19} × 150 = 2,4 × 10^{−17} J','Proton : q = +e.'],['W = 0','Parallèlement aux plaques, le potentiel ne change pas.']],pi:'V_{M} n’est pas 50 V : 50 V est la chute de potentiel entre P et M, pas le potentiel de M.'},
 {t:'Freiner un électron',e:'Un électron passe en A à 4 × 10⁶ m/s et se dirige vers B, avec U_{AB} = 30 V. e = 1,6 × 10^{−19} C, m = 9,1 × 10^{−31} kg.',q:['1. Calculer son énergie cinétique en A, en joules puis en eV.','2. Calculer le travail de la force électrostatique de A à B.','3. Calculer sa vitesse en B.','4. Quelle tension U_{AB} faudrait-il pour l’arrêter juste en B ?'],ind:'L’électron va vers les potentiels bas : il est freiné.',cor:[['E_{c}(A) = {{1//2}} × 9,1 × 10^{−31} × (4 × 10⁶)² ≈ 7,3 × 10^{−18} J ≈ 45,5 eV','On divise par 1,6 × 10^{−19} pour passer en eV.'],['W = (−e) × 30 = −30 eV ≈ −4,8 × 10^{−18} J','q = −e : travail résistant.'],['E_{c}(B) ≈ 2,5 × 10^{−18} J, donc v ≈ 2,3 × 10^{6} m/s','Théorème de l’énergie cinétique.'],['U_{AB} ≈ 45,5 V','Il faut retirer toute son énergie cinétique, 45,5 eV.']],pi:'Le carré porte sur toute la vitesse : (4 × 10⁶)² = 1,6 × 10^{13}, pas 4 × 10^{12}.'}]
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
{t:'D’autres techniques de séparation',p:[
 'L’**évaporation** et la **cristallisation** récupèrent un solide dissous : dans les marais salants de Kaolack, le soleil évapore l’eau et le sel se dépose. La **centrifugation** accélère la décantation en faisant tourner très vite le tube : c’est ainsi qu’on sépare les constituants du sang.',
 'L’**extraction par solvant** fait passer une espèce d’un liquide à un autre. Le solvant choisi ne doit pas se mélanger au premier liquide, et l’espèce doit y être beaucoup plus soluble. On agite les deux liquides dans une ampoule à décanter, on laisse reposer, puis on sépare les deux phases.',
 'La **chromatographie** sépare des espèces dissoutes, comme les colorants d’une encre. On dépose une goutte sur un papier, que l’on trempe dans un solvant. Chaque espèce migre à sa propre vitesse : on obtient des taches séparées, que l’on compare à des références.']},
{t:'La distillation en détail',p:[
 'Le mélange est chauffé dans un ballon. Les vapeurs montent et passent devant un thermomètre, placé au niveau de la sortie vers le réfrigérant. Dans le réfrigérant, de l’eau froide circule, en entrant par le bas : les vapeurs s’y condensent et le liquide obtenu, le **distillat**, coule dans un récipient.',
 'Le thermomètre indique la température d’ébullition de l’espèce qui distille. Tant qu’elle passe, la température reste presque constante ; quand elle monte, c’est qu’une autre espèce commence à distiller. Avec de l’eau salée, le distillat est de l’eau pure et le sel reste dans le ballon.']},
{t:'Manipule : la carte d’identité d’un corps pur',w:'ebullition',p:[
 'Un **corps pur** ne contient qu’une seule espèce chimique. Il a des constantes fixes : sous la pression normale, l’eau pure fond à 0 °C et bout à 100 °C, toujours.',
 'Chauffe les deux béchers et compare les deux courbes.']},
{t:'Masse volumique et tests d’identification',p:[
 'La **masse volumique** ρ = {{m//V}} est une constante de chaque corps pur. Celle de l’eau vaut 1,00 g/mL, soit 1 000 kg/m³. Pour la mesurer, on pèse un volume connu : 50 mL d’un liquide de masse 39,5 g ont ρ = 0,79 g/mL. La **densité** d’un liquide compare sa masse volumique à celle de l’eau : d = {{ρ//ρ_{eau}}}, sans unité. Un liquide moins dense que l’eau flotte sur elle, s’il ne s’y mélange pas.',
 'Des tests chimiques identifient certaines espèces. Le sulfate de cuivre anhydre, blanc, bleuit en présence d’eau. L’eau de chaux se trouble en présence de dioxyde de carbone. Une bûchette incandescente se rallume dans le dioxygène. Le dihydrogène produit une petite détonation au contact d’une flamme.']},
{t:'Corps pur simple ou composé',p:[
 'Un corps pur **simple** est formé d’un seul élément : le dioxygène O_{2}, le fer Fe, le diazote N_{2}.',
 'Un corps pur **composé** est formé de plusieurs éléments, toujours dans les mêmes proportions : l’eau H_{2}O, le dioxyde de carbone CO_{2}, le sel NaCl. L’électrolyse casse l’eau en dihydrogène et en dioxygène : c’est la preuve qu’elle est composée.']},
{t:'Exprimer la composition d’un mélange',p:[
 'Le **pourcentage massique** d’un constituant est sa masse divisée par la masse totale du mélange. 5 g de sel dans 95 g d’eau donnent 100 g d’eau salée à {{5//100}} = 5 % de sel.',
 'Pour un mélange de gaz, on utilise souvent le pourcentage en volume. L’air sec contient environ 78 % de diazote, 21 % de dioxygène et 1 % d’autres gaz, surtout de l’argon. Dans 1 L d’air, il y a donc environ 0,21 L de dioxygène.']}],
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
 {q:'L’eau salée, parfaitement limpide, est :',p:1,ok:'un mélange homogène',no:[['un corps pur','Limpide ne veut pas dire pur : elle contient de l’eau et du sel.'],['un mélange hétérogène','On ne distingue pas ses constituants à l’œil nu.'],['un corps pur composé','Le sel et l’eau sont deux espèces chimiques différentes.']],ex:'Une seule phase visible, mais deux espèces : c’est un mélange homogène.'},
 {q:'Pour séparer de l’eau et de l’huile, on utilise :',ok:'une ampoule à décanter',no:[['un filtre en papier','Les deux liquides traversent le filtre.'],['un aimant','Ni l’eau ni l’huile ne sont attirées par un aimant.'],['une chromatographie','Elle sépare des traces de colorants, pas des volumes de liquides.']],ex:'Les deux liquides ne se mélangent pas : on laisse reposer, puis on fait couler la phase du bas.'},
 {q:'Pour récupérer de l’eau pure à partir d’eau salée, on utilise :',ok:'la distillation',no:[['la filtration','Le sel dissous traverse le filtre avec l’eau.'],['la décantation','Le sel dissous ne se dépose pas au fond.'],['l’évaporation à l’air libre','On récupère le sel, mais l’eau part dans l’air.']],ex:'On fait bouillir : la vapeur d’eau se condense dans le réfrigérant, le sel reste dans le ballon.'},
 {q:'Pendant l’ébullition de l’eau salée, la température :',p:1,ok:'continue d’augmenter lentement',no:[['reste à 100 °C','Seule l’eau pure présente un palier à 100 °C.'],['reste constante à une autre valeur','Un mélange ne présente pas de palier.'],['diminue','Le mélange reçoit de la chaleur : sa température ne baisse pas.']],ex:'L’absence de palier prouve que le liquide n’est pas un corps pur.'},
 {q:'50 mL d’un liquide ont une masse de 39,5 g. Sa masse volumique vaut :',ok:'0,79 g/mL',no:[['1,27 g/mL','ρ = {{m//V}} : on divise la masse par le volume, pas l’inverse.'],['1 975 g/mL','On divise, on ne multiplie pas.'],['0,79 kg/mL','{{39,5 g//50 mL}} donne des g/mL.']],ex:'ρ = {{39,5//50}} = 0,79 g/mL : c’est la masse volumique de l’éthanol.'},
 {q:'Dans une ampoule à décanter, on met de l’eau (1,00 g/mL) et de l’huile (0,92 g/mL). L’huile se place :',ok:'au-dessus de l’eau',no:[['au-dessous de l’eau','Le liquide le moins dense flotte.'],['mélangée à l’eau','L’huile n’est pas miscible à l’eau.'],['entre deux couches d’eau','Deux liquides non miscibles forment deux couches seulement.']],ex:'La phase la moins dense surnage.'},
 {q:'Lequel de ces corps est un corps pur simple ?',ok:'le dioxygène O_{2}',no:[['l’eau H_{2}O','Elle est formée de deux éléments : c’est un corps pur composé.'],['l’air','L’air est un mélange de gaz.'],['le sel NaCl','Il contient deux éléments, le sodium et le chlore.']],ex:'Un corps pur simple ne contient qu’un seul élément.'},
 {q:'L’électrolyse de l’eau donne du dihydrogène et du dioxygène. Cela prouve que l’eau est :',p:1,ok:'un corps pur composé',no:[['un mélange de dihydrogène et de dioxygène','L’eau n’a aucune des propriétés de ces gaz : ses éléments sont liés chimiquement.'],['un corps pur simple','On l’a décomposée en deux corps différents : elle contient deux éléments.'],['un mélange homogène','L’eau pure a des températures de changement d’état fixes.']],ex:'Un corps pur composé peut être décomposé par une réaction chimique en corps plus simples.'},
 {q:'Pour vérifier qu’un liquide contient de l’eau, on utilise :',ok:'du sulfate de cuivre anhydre, qui bleuit',no:[['de l’eau de chaux, qui se trouble','Ce test détecte le dioxyde de carbone.'],['une flamme, qui produit une détonation','Ce test détecte le dihydrogène.'],['un papier pH','Il mesure l’acidité, pas la présence d’eau.']],ex:'Le sulfate de cuivre anhydre, blanc, devient bleu au contact de l’eau.'},
 {q:'Pour savoir si l’encre d’un feutre contient plusieurs colorants, on fait :',ok:'une chromatographie',no:[['une filtration','Les colorants dissous traversent le filtre.'],['une décantation','Les colorants dissous ne se déposent pas.'],['une pesée','La masse ne dit rien sur le nombre de colorants.']],ex:'Chaque colorant migre à sa propre vitesse avec le solvant : on voit des taches séparées.'},
 {q:'On dissout 5 g de sel dans 95 g d’eau. Le pourcentage massique de sel vaut :',p:1,ok:'5 %',no:[['5,3 %','On divise par la masse totale du mélange, 100 g, pas par la masse d’eau.'],['95 %','95 % est la part d’eau.'],['0,05 %','{{5//100}} = 0,05, soit 5 %.']],ex:'{{5//5 + 95}} = 0,05 = 5 %.'},
 {q:'Dans l’air, le dioxygène représente, en volume, environ :',ok:'21 %',no:[['78 %','C’est la part du diazote.'],['50 %','L’air contient surtout du diazote.'],['1 %','1 % est la part des autres gaz, dont l’argon.']],ex:'L’air : 78 % de diazote, 21 % de dioxygène, 1 % d’autres gaz.'},
 {q:'Pour extraire le diiode d’une solution aqueuse, on choisit un solvant :',ok:'non miscible à l’eau, dans lequel le diiode est très soluble',no:[['miscible à l’eau','On ne pourrait plus séparer les deux phases.'],['dans lequel le diiode est peu soluble','Le diiode resterait dans l’eau.'],['plus dense que l’eau, quelle que soit la solubilité','La densité fixe la place de la phase, pas l’efficacité de l’extraction.']],ex:'Deux conditions : deux phases séparées, et le diiode qui passe dans le solvant.'}],
exos:[
 {t:'Identifier un liquide',e:'Un liquide incolore de 25,0 mL a une masse de 19,7 g. Chauffé, il bout à 78 °C, et sa température reste constante pendant toute l’ébullition. Données : eau (1,00 g/mL ; 100 °C), éthanol (0,79 g/mL ; 78 °C), acétone (0,79 g/mL ; 56 °C), cyclohexane (0,78 g/mL ; 81 °C).',q:['1. Calculer sa masse volumique.','2. Ce liquide est-il un corps pur ? Justifier.','3. L’identifier.'],ind:'Deux mesures valent mieux qu’une : la masse volumique, puis la température d’ébullition.',cor:[['ρ = {{19,7//25,0}} ≈ 0,79 g/mL','Trois liquides possibles : éthanol, acétone, cyclohexane.'],['La température reste constante pendant l’ébullition : c’est un palier','Seul un corps pur présente un palier.'],['θ_{éb} = 78 °C : c’est l’éthanol','L’acétone bout à 56 °C et le cyclohexane à 81 °C.']],pi:'La masse volumique seule ne suffit pas : trois liquides ont presque la même.'},
 {t:'Deux courbes d’échauffement',e:'On chauffe deux liquides incolores, A et B. La température de A monte, puis reste à 100 °C pendant l’ébullition. Celle de B monte, puis continue de monter lentement à partir de 102 °C.',q:['1. Lequel des deux est un corps pur ?','2. Que peut-on dire de B ?','3. À quelle température A gèlerait-il ?'],ind:'Cherche un palier.',cor:[['A, qui présente un palier à 100 °C','Un corps pur change d’état à température fixe.'],['B est un mélange, par exemple de l’eau salée','Pas de palier, et il bout au-dessus de 100 °C.'],['A est de l’eau pure : elle gèle à 0 °C','Sous la pression normale.']],pi:'Les deux liquides sont incolores et limpides : c’est le palier, pas l’aspect, qui permet de conclure.'},
 {t:'Choisir un solvant',e:'On veut extraire le diiode d’une solution aqueuse. Solvants : éthanol (miscible à l’eau, diiode très soluble), cyclohexane (non miscible, densité 0,78, diiode très soluble), dichlorométhane (non miscible, densité 1,33, diiode très soluble).',q:['1. Peut-on utiliser l’éthanol ? Pourquoi ?','2. Où se trouve la phase contenant le diiode avec le cyclohexane ? avec le dichlorométhane ?','3. Décrire les étapes de l’extraction.'],ind:'Deux conditions : non miscible, et diiode plus soluble que dans l’eau.',cor:[['Non : il est miscible à l’eau, on n’aurait qu’une phase','Impossible de séparer.'],['Avec le cyclohexane, la phase organique est au-dessus ; avec le dichlorométhane, au-dessous','La phase la moins dense surnage.'],['Verser la solution et le solvant dans l’ampoule, agiter en dégazant, laisser décanter','Le diiode passe dans le solvant, qui se colore.'],['Ouvrir le robinet pour séparer les deux phases','On récupère la phase colorée.']],pi:'Ne te fie pas au nom « organique » pour placer la phase : seule la densité compte.'}]
},
atom:{
idee:'Un atome, c’est un **noyau** minuscule entouré d’**électrons**. Tout le comportement chimique d’un élément se lit dans une seule chose : la façon dont ses électrons sont rangés.',
blocs:[
{t:'Une bille au milieu du stade',p:[
 'Si le noyau d’un atome avait la taille d’une bille posée au centre d’un stade de football, les électrons tourneraient au niveau des tribunes. Entre les deux : du vide. L’atome est presque entièrement vide !',
 'Le noyau contient des **protons**, de charge +, et des **neutrons**, neutres. Les **électrons**, de charge −, tournent autour. Un atome a autant d’électrons que de protons : il est électriquement neutre.']},
{t:'Masses et charges des particules',ol:[
 'Proton : charge +e, masse 1,67 × 10^{−27} kg.',
 'Neutron : charge nulle, masse presque égale à celle du proton.',
 'Électron : charge −e, masse 9,1 × 10^{−31} kg, environ 1 836 fois plus petite que celle du proton.',
 'La charge élémentaire vaut e = 1,6 × 10^{−19} C.',
 'La masse de l’atome est donc presque entièrement dans son noyau : m ≈ A × 1,67 × 10^{−27} kg. Un atome de carbone 12 a une masse d’environ 2,0 × 10^{−26} kg.',
 'Un atome mesure environ 10^{−10} m, son noyau environ 10^{−15} m : le noyau est 100 000 fois plus petit.']},
{t:'Lire la carte d’identité du noyau',fig:'noyau',p:[
 'Le symbole ^{A}_{Z}X résume tout. **Z**, le numéro atomique, compte les protons. **A**, le nombre de nucléons, compte protons et neutrons. Il y a donc N = A − Z neutrons.',
 'C’est Z qui fait l’élément : tout atome à 17 protons est du chlore. Le chlore 35 et le chlore 37 ont tous deux 17 protons, mais 18 ou 20 neutrons : ce sont des **isotopes**.']},
{t:'L’élément se conserve',p:[
 'Faisons réagir du cuivre métallique avec de l’acide nitrique : il disparaît, et la solution devient bleue, à cause des ions Cu^{2+}. Ajoutons de la soude : un précipité bleu d’hydroxyde de cuivre Cu(OH)_{2} apparaît. Chauffé, il devient de l’oxyde de cuivre noir CuO. Avec du carbone, on retrouve du cuivre métallique.',
 'Le cuivre a changé de forme à chaque étape, mais l’élément cuivre, ses atomes de 29 protons, ne s’est jamais perdu. Au cours d’une réaction chimique, les éléments se conservent : seuls les électrons et les liaisons changent. Chaque élément a un symbole : une majuscule, parfois suivie d’une minuscule, comme Cu, Cl ou Ca.']},
{t:'Manipule : remplis les couches',w:'atome',p:[
 'Les électrons se rangent sur des couches : K (2 places), L (8 places), puis M (8 places pour les 18 premiers éléments). On remplit K, puis L, puis M.',
 'Fais varier Z et observe la dernière couche occupée, la **couche externe**. Ses électrons, appelés **électrons de valence**, décident de tout. Puis forme l’ion.']},
{t:'Écrire une structure électronique',ol:[
 'Compter les électrons : Z pour un atome, Z − n pour un ion de charge +n, Z + n pour un ion de charge −n.',
 'Remplir la couche K (2 électrons au plus), puis L (8), puis M.',
 'Oxygène, Z = 8 : K²L⁶. Il a 6 électrons externes.',
 'Magnésium, Z = 12 : K²L⁸M². Chlore, Z = 17 : K²L⁸M⁷. Argon, Z = 18 : K²L⁸M⁸.',
 'Ion Mg^{2+} : 10 électrons, K²L⁸, comme le néon. Ion Cl^{−} : 18 électrons, K²L⁸M⁸, comme l’argon.']},
{t:'Pourquoi le tableau est rangé ainsi',ol:[
 'La **période**, la ligne du tableau, est le nombre de couches occupées : le sodium K²L⁸M¹ est dans la 3^{e} période.',
 'La **colonne** est le nombre d’électrons externes : le sodium en a 1, il est dans la colonne I. Les éléments d’une même colonne ont le même nombre d’électrons externes, donc des propriétés chimiques semblables : ils forment une **famille**.',
 'Les gaz rares (hélium, néon, argon) ont leur couche externe pleine : ils sont très stables et ne réagissent presque pas.']},
{t:'Les grandes familles',p:[
 'Les **métaux alcalins** (colonne I : lithium, sodium, potassium) ont un seul électron externe. Ils réagissent vivement avec l’eau et forment des ions M^{+}. Les **alcalino-terreux** (colonne II : magnésium, calcium) forment des ions M^{2+}.',
 'Les **halogènes** (colonne VII : fluor, chlore, brome, iode) ont 7 électrons externes : ils captent un électron et forment des ions X^{−}. Les **gaz rares** (colonne VIII : hélium, néon, argon) ont une couche externe complète et ne réagissent presque pas.',
 'Les métaux sont à gauche du tableau : ils perdent facilement des électrons. Les non-métaux sont à droite : ils en gagnent ou en partagent.']},
{t:'Pourquoi les atomes deviennent des ions',p:[
 'Les atomes « envient » les gaz rares. Le sodium a 1 électron externe : le perdre est facile, il devient Na^{+}, avec la structure du néon. Le chlore en a 7 : il lui en manque 1, il le gagne et devient Cl^{−}, comme l’argon.',
 'Un ion n’a gagné ou perdu que des électrons. Son noyau n’a pas changé : Na^{+} a toujours 11 protons.']},
{t:'La charge des ions monoatomiques',ol:[
 'Colonne I : l’atome perd 1 électron, ion +1 : Li^{+}, Na^{+}, K^{+}.',
 'Colonne II : perd 2 électrons, ion +2 : Mg^{2+}, Ca^{2+}. Colonne III : perd 3 électrons, ion +3 : Al^{3+}.',
 'Colonne VI : gagne 2 électrons, ion −2 : O^{2−}, S^{2−}. Colonne VII : gagne 1 électron, ion −1 : F^{−}, Cl^{−}.',
 'Les colonnes IV et VIII ne donnent pas d’ions simples : le carbone partage ses électrons, les gaz rares sont déjà stables.',
 'Contrôle : O^{2−} a 8 protons et 10 électrons, soit une charge 8 − 10 = −2.']}],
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
 {q:'Le noyau ^{23}_{11}Na contient :',ok:'11 protons et 12 neutrons',no:[['23 protons et 11 neutrons','Z = 11 compte les protons, A = 23 compte tous les nucléons.'],['11 protons et 23 neutrons','A compte les protons et les neutrons : N = 23 − 11 = 12.'],['12 protons et 11 neutrons','Z est le nombre de protons.']],ex:'Z = 11 protons, N = A − Z = 12 neutrons.'},
 {q:'L’atome de chlore (Z = 17) a pour structure électronique :',ok:'K²L⁸M⁷',no:[['K²L⁸M⁸','C’est la structure de l’ion Cl^{−} ou de l’argon, avec 18 électrons.'],['K²L⁷M⁸','On remplit la couche L avant de passer à la couche M.'],['K⁸L⁸M¹','La couche K ne contient que 2 électrons au plus.']],ex:'17 électrons : 2 sur K, 8 sur L, 7 sur M.'},
 {q:'^{12}_{6}C et ^{14}_{6}C sont :',p:1,ok:'des isotopes',no:[['deux éléments différents','Ils ont le même Z : c’est le même élément, le carbone.'],['deux ions','Ils sont neutres : ils diffèrent par leurs neutrons, pas par leurs électrons.'],['le même noyau','Ils n’ont pas le même nombre de neutrons : 6 et 8.']],ex:'Même nombre de protons, nombres de neutrons différents.'},
 {q:'L’ion Mg^{2+} (Z = 12) possède :',p:1,ok:'12 protons et 10 électrons',no:[['14 protons et 12 électrons','Un ion ne gagne ni ne perd de protons : le noyau ne change pas.'],['12 protons et 14 électrons','Le signe + indique des électrons en moins.'],['10 protons et 10 électrons','Le noyau garde ses 12 protons.']],ex:'Mg^{2+} a perdu 2 électrons : 12 − 2 = 10.'},
 {q:'L’oxygène (Z = 8) forme en général l’ion :',ok:'O^{2−}',no:[['O^{2+}','Il lui manque 2 électrons pour l’octet : il en gagne, il n’en perd pas.'],['O^{6+}','Perdre 6 électrons demanderait beaucoup trop d’énergie.'],['O^{−}','Il lui en manque 2, pas 1.']],ex:'K²L⁶ : en gagnant 2 électrons, il prend la structure du néon.'},
 {q:'Le soufre (Z = 16) se trouve dans :',ok:'la 3^{e} période et la colonne VI',no:[['la 6^{e} période et la colonne III','La période compte les couches occupées, la colonne les électrons externes.'],['la 2^{e} période et la colonne VI','K²L⁸M⁶ : trois couches occupées.'],['la 3^{e} période et la colonne VIII','Il a 6 électrons externes, pas 8.']],ex:'K²L⁸M⁶ : 3 couches, 6 électrons externes.'},
 {q:'Le lithium, le sodium et le potassium ont des propriétés chimiques voisines, car ils ont :',ok:'le même nombre d’électrons externes',no:[['le même nombre de couches','Ils sont dans des périodes différentes.'],['la même masse','Leurs masses sont très différentes.'],['le même nombre de neutrons','Les neutrons n’interviennent pas dans les réactions chimiques.']],ex:'Ils sont dans la colonne I : un seul électron externe, qu’ils perdent facilement.'},
 {q:'Les gaz rares réagissent très peu, car :',ok:'leur couche externe est pleine',no:[['ils n’ont pas d’électrons','Ils ont des électrons, comme tous les atomes.'],['ils sont très lourds','L’hélium est l’un des atomes les plus légers.'],['ils n’ont pas de noyau','Tous les atomes ont un noyau.']],ex:'Avec un duet ou un octet complet, ils n’ont aucun intérêt à gagner ou perdre des électrons.'},
 {q:'Le rayon d’un atome vaut environ 10^{−10} m, celui de son noyau environ 10^{−15} m. Le noyau est plus petit :',p:1,ok:'100 000 fois',no:[['5 fois','{{10^{−10}//10^{−15}}} = 10^{5}, et non 5.'],['1 000 fois','10^{5} = 100 000.'],['10^{25} fois','On divise les puissances de 10 : les exposants se soustraient.']],ex:'{{10^{−10}//10^{−15}}} = 10^{−10 + 15} = 10^{5}.'},
 {q:'La masse d’un atome est concentrée :',ok:'dans son noyau',no:[['dans ses électrons','Un électron est environ 1 836 fois plus léger qu’un proton.'],['dans le vide qui entoure le noyau','Le vide n’a pas de masse.'],['de façon égale entre noyau et électrons','Plus de 99,9 % de la masse est dans le noyau.']],ex:'Masse de l’atome ≈ A × 1,67 × 10^{−27} kg.'},
 {q:'Un atome de carbone 12 a une masse d’environ (m_{nucléon} = 1,67 × 10^{−27} kg) :',ok:'2,0 × 10^{−26} kg',no:[['1,67 × 10^{−27} kg','C’est la masse d’un seul nucléon.'],['1,0 × 10^{−26} kg','Il faut compter les 12 nucléons, pas seulement les 6 protons.'],['1,1 × 10^{−29} kg','C’est la masse de 12 électrons, négligeable.']],ex:'m ≈ 12 × 1,67 × 10^{−27} ≈ 2,0 × 10^{−26} kg.'},
 {q:'Ce qui caractérise un élément chimique, c’est :',ok:'son nombre de protons Z',no:[['son nombre de neutrons','Des isotopes du même élément ont des nombres de neutrons différents.'],['son nombre d’électrons','Un ion a perdu ou gagné des électrons, mais reste le même élément.'],['sa masse','Des isotopes du même élément n’ont pas la même masse.']],ex:'Tout atome ou ion à 17 protons est du chlore.'},
 {q:'L’aluminium (Z = 13) a combien d’électrons externes ?',ok:'3',no:[['13','13 est le nombre total d’électrons.'],['8','8 est le nombre d’électrons de la couche L.'],['2','2 est le nombre d’électrons de la couche K.']],ex:'K²L⁸M³ : 3 électrons sur la couche externe M.'}],
exos:[
 {t:'L’atome de fer',e:'Le noyau de l’atome de fer s’écrit ^{56}_{26}Fe. m_{nucléon} = 1,67 × 10^{−27} kg.',q:['1. Donner la composition de l’atome.','2. Calculer sa masse approchée.','3. Combien d’atomes y a-t-il dans un clou de fer de 1 g ?','4. Combien d’électrons possède l’ion Fe^{3+} ?'],ind:'La masse des électrons est négligeable.',cor:[['26 protons, 56 − 26 = 30 neutrons et 26 électrons','Atome neutre : autant d’électrons que de protons.'],['m ≈ 56 × 1,67 × 10^{−27} ≈ 9,4 × 10^{−26} kg','On compte les 56 nucléons.'],['N = {{10^{−3}//9,4 × 10^{−26}}} ≈ 1,1 × 10^{22} atomes','1 g = 10^{−3} kg.'],['Fe^{3+} : 26 − 3 = 23 électrons','Il a perdu 3 électrons.']],pi:'Convertis 1 g en kilogrammes avant de diviser par une masse en kilogrammes.'},
 {t:'Identifier un ion',e:'Un ion X^{2−} possède 18 électrons et 16 neutrons.',q:['1. Combien de protons possède-t-il ? Identifier l’élément.','2. Écrire le symbole du noyau.','3. Écrire la structure électronique de l’atome, puis celle de l’ion.','4. Situer l’élément dans le tableau.'],ind:'L’ion a gagné 2 électrons.',cor:[['Z = 18 − 2 = 16 : c’est le soufre S','L’atome neutre a 16 électrons.'],['A = 16 + 16 = 32 : ^{32}_{16}S','A = Z + N.'],['Atome : K²L⁸M⁶. Ion S^{2−} : K²L⁸M⁸','L’ion a la structure de l’argon.'],['3^{e} période, colonne VI','3 couches, 6 électrons externes.']],pi:'Ne prends pas 18 pour Z : 18 est le nombre d’électrons de l’ion, pas de l’atome.'},
 {t:'Familles chimiques',e:'On donne les éléments A (Z = 3), B (Z = 9), C (Z = 11), D (Z = 17) et E (Z = 18).',q:['1. Écrire leurs structures électroniques.','2. Les placer dans le tableau. Lesquels appartiennent à la même famille ?','3. Quel ion chacun forme-t-il ?','4. Quelle est la formule du composé formé par C et D ?'],ind:'La colonne donne le nombre d’électrons externes.',cor:[['A : K²L¹ ; B : K²L⁷ ; C : K²L⁸M¹ ; D : K²L⁸M⁷ ; E : K²L⁸M⁸','On remplit K, puis L, puis M.'],['A et C : colonne I, alcalins. B et D : colonne VII, halogènes. E : colonne VIII, gaz rare','Même colonne, même famille.'],['A^{+}, C^{+}, B^{−}, D^{−} ; E ne forme pas d’ion','Chacun prend la structure du gaz rare le plus proche.'],['C^{+} et D^{−} : formule CD, c’est-à-dire NaCl','Une charge + pour une charge −.']],pi:'E a 8 électrons externes : il est déjà stable et ne forme pas d’ion.'}]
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
{t:'Écrire un schéma de Lewis',ol:[
 'Compter les électrons externes de tous les atomes, puis diviser par 2 : c’est le nombre total de doublets.',
 'Placer les liaisons en respectant les valences habituelles : H 1, O 2, N 3, C 4.',
 'Répartir les doublets restants en doublets non liants, pour compléter les octets.',
 'Vérifier : chaque atome a 8 électrons autour de lui, 2 pour l’hydrogène.',
 'Exemple, l’eau H_{2}O : 1 + 1 + 6 = 8 électrons, soit 4 doublets. Deux liaisons O−H, et les 2 doublets restants sur l’oxygène.',
 'Exemple, le méthane CH_{4} : 4 + 4 = 8 électrons, soit 4 doublets, tous liants.']},
{t:'Doubles et triples liaisons',p:[
 'Dans CO_{2}, le carbone doit faire 4 liaisons et chaque oxygène 2. La seule solution : O=C=O, deux **doubles liaisons**. Dans N_{2}, chaque azote doit faire 3 liaisons : ils partagent trois doublets, une **triple liaison** N≡N.']},
{t:'La forme des molécules',p:[
 'Autour d’un atome, les doublets, liants ou non liants, sont tous chargés négativement : ils se repoussent et s’écartent le plus possible. C’est ce qui fixe la forme de la molécule.',
 'Dans CH_{4}, quatre doublets liants s’écartent vers les sommets d’un tétraèdre : la molécule est **tétraédrique**, avec des angles de 109,5°. Dans NH_{3}, trois liaisons et un doublet non liant : la molécule est **pyramidale**. Dans H_{2}O, deux liaisons et deux doublets non liants : elle est **coudée**, avec un angle d’environ 105°. Dans CO_{2}, les deux doubles liaisons s’opposent : elle est **linéaire**.']},
{t:'Molécule polaire ou non',p:[
 'Une molécule est **polaire** si ses charges partielles ne se compensent pas. L’eau l’est : ses deux liaisons O−H sont polarisées et, comme la molécule est coudée, l’oxygène porte un excès de charge négative d’un côté.',
 'CO_{2} a aussi deux liaisons polarisées, mais elle est linéaire : les deux liaisons tirent en sens opposés avec la même force, et les effets s’annulent. CO_{2} n’est pas polaire. La forme de la molécule compte autant que les liaisons elles-mêmes.']},
{t:'Électronégativité : qui tire le plus fort sur le doublet ?',w:'polar',p:[
 'Dans H_{2}, les deux atomes sont identiques : ils tirent sur le doublet avec la même force, et il reste au milieu. Dans HCl, le chlore attire le doublet plus fort que l’hydrogène. Cette aptitude s’appelle l’**électronégativité**, notée χ. Dans le tableau, elle augmente vers la droite et vers le haut : le fluor est le plus électronégatif.',
 'Le doublet se décale vers l’atome le plus électronégatif, qui porte une charge partielle δ− ; l’autre porte δ+. La liaison est **polarisée**. Si l’écart devient très grand, comme entre Na et Cl, un atome garde tout le doublet : la liaison devient ionique.']},
{t:'Manipule : la liaison ionique',w:'ionique',p:[
 'Entre un métal et un non-métal, le partage serait trop inégal : le métal **donne** ses électrons. On obtient des ions de signes contraires, qui s’attirent. Le solide formé est neutre : il faut autant de charges + que de charges −.']},
{t:'Écrire la formule d’un composé ionique',ol:[
 'Identifier les ions : Al^{3+} et O^{2−}.',
 'Trouver le plus petit nombre de charges qui s’équilibrent : 6 charges +, grâce à 2 ions Al^{3+}, et 6 charges −, grâce à 3 ions O^{2−}.',
 'Écrire la formule, cation d’abord : Al_{2}O_{3}. De même, Na_{2}O, CaCl_{2}, MgO.',
 'Le nom commence par l’anion : chlorure de sodium, oxyde d’aluminium.',
 'Un solide ionique est un empilement régulier d’ions, un cristal. Il ne conduit pas le courant, car ses ions sont bloqués. Fondu ou dissous dans l’eau, il conduit : les ions sont alors libres de se déplacer.']}],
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
 {q:'Dans une molécule, l’atome d’azote (5 électrons externes) forme en général :',ok:'3 liaisons',no:[['5 liaisons','5 est le nombre d’électrons externes ; il lui en manque 3 pour l’octet.'],['1 liaison','Il lui manque 3 électrons, pas 1.'],['4 liaisons','Avec 4 liaisons, il aurait 9 électrons autour de lui.']],ex:'3 liaisons et 1 doublet non liant : 3 × 2 + 2 = 8 électrons.'},
 {q:'Dans la molécule d’eau, l’oxygène porte :',p:1,ok:'2 liaisons et 2 doublets non liants',no:[['2 liaisons et aucun doublet non liant','Il n’aurait que 4 électrons autour de lui.'],['1 liaison et 3 doublets non liants','Il est lié aux deux atomes d’hydrogène.'],['4 liaisons','Il n’y a que deux atomes d’hydrogène autour de lui.']],ex:'2 × 2 + 2 × 2 = 8 électrons : l’octet est respecté.'},
 {q:'Dans CO_{2}, le carbone est lié à chaque oxygène par :',ok:'une double liaison',no:[['une liaison simple','Le carbone n’aurait que 2 liaisons au lieu de 4.'],['une triple liaison','Le carbone aurait 6 liaisons.'],['une liaison ionique','Le carbone et l’oxygène sont deux non-métaux : ils partagent des doublets.']],ex:'O=C=O : 4 liaisons pour le carbone, 2 pour chaque oxygène.'},
 {q:'La molécule de diazote N_{2} contient :',ok:'une triple liaison',no:[['une liaison simple','Chaque azote doit faire 3 liaisons.'],['une double liaison','Chaque azote n’aurait que 2 liaisons.'],['aucune liaison','Les deux atomes partagent trois doublets.']],ex:'N≡N, avec un doublet non liant sur chaque azote.'},
 {q:'La molécule d’éthane C_{2}H_{6} contient au total :',ok:'7 doublets, tous liants',no:[['14 doublets','14 est le nombre d’électrons externes : 7 doublets.'],['7 doublets, dont 1 non liant','Le carbone et l’hydrogène n’ont pas de doublet non liant ici.'],['8 doublets','2 × 4 + 6 × 1 = 14 électrons, soit 7 doublets.']],ex:'6 liaisons C−H et 1 liaison C−C.'},
 {q:'La molécule de méthane CH_{4} est :',p:1,ok:'tétraédrique',no:[['plane, en forme de croix','Le dessin sur la feuille trompe : les quatre liaisons s’écartent dans l’espace.'],['linéaire','Quatre liaisons ne peuvent pas être alignées.'],['pyramidale','C’est la forme de NH_{3}, qui a un doublet non liant.']],ex:'Les 4 doublets se repoussent au maximum : angles de 109,5°.'},
 {q:'La molécule d’eau est coudée, et non linéaire, à cause :',ok:'de ses deux doublets non liants, qui repoussent les liaisons',no:[['de la taille de l’atome d’oxygène','C’est la répulsion des doublets qui fixe la forme.'],['d’une liaison ionique entre H et O','Les liaisons O−H sont covalentes.'],['de ses doubles liaisons','L’eau ne contient que des liaisons simples.']],ex:'Quatre doublets autour de O, dont deux non liants : angle H−O−H d’environ 105°.'},
 {q:'Dans la molécule HCl, le chlore est plus électronégatif. Donc :',ok:'il porte une charge partielle δ−',no:[['il porte une charge −1','La liaison est polarisée, pas ionique : la charge est partielle.'],['l’hydrogène porte δ−','Le doublet se décale vers l’atome le plus électronégatif.'],['la liaison n’est pas polarisée','Les deux atomes sont différents : le doublet est décalé.']],ex:'Le doublet se rapproche du chlore : Cl porte δ−, H porte δ+.'},
 {q:'Dans le tableau périodique, l’électronégativité augmente :',ok:'vers la droite et vers le haut',no:[['vers la gauche et vers le bas','C’est l’inverse : les métaux alcalins, à gauche, sont les moins électronégatifs.'],['vers la droite et vers le bas','Dans une colonne, elle diminue quand on descend.'],['elle est la même pour tous','Elle varie beaucoup : 0,9 pour le sodium, 4,0 pour le fluor.']],ex:'Le fluor, en haut à droite, est le plus électronégatif.'},
 {q:'Entre le sodium et le chlore, la liaison est ionique, car :',ok:'l’écart d’électronégativité est très grand',no:[['ils ont le même nombre d’électrons','Na en a 11, Cl en a 17.'],['le sodium a 7 électrons externes','Il n’en a qu’un, qu’il cède au chlore.'],['ce sont deux non-métaux','Le sodium est un métal.']],ex:'Le chlore attire si fort le doublet qu’il le garde : Na^{+} et Cl^{−}.'},
 {q:'Les ions Al^{3+} et O^{2−} forment un solide de formule :',p:1,ok:'Al_{2}O_{3}',no:[['AlO','3 charges + et 2 charges − : le solide ne serait pas neutre.'],['Al_{3}O_{2}','3 × 3 − 2 × 2 = 5 : pas neutre.'],['AlO_{3}','3 − 3 × 2 = −3 : pas neutre.']],ex:'2 × (+3) + 3 × (−2) = 0.'},
 {q:'Le chlorure de calcium contient des ions Ca^{2+} et Cl^{−}. Sa formule est :',ok:'CaCl_{2}',no:[['CaCl','Une charge −1 ne compense pas une charge +2.'],['Ca_{2}Cl','Ce serait +4 − 1 = +3.'],['CaCl_{3}','Ce serait +2 − 3 = −1.']],ex:'Il faut deux ions Cl^{−} pour un ion Ca^{2+}.'},
 {q:'La molécule CO_{2} a des liaisons polarisées, mais elle n’est pas polaire, car :',ok:'elle est linéaire : les deux effets se compensent',no:[['C et O ont la même électronégativité','L’oxygène est plus électronégatif : les liaisons sont polarisées.'],['elle n’a aucun doublet','Elle a des doublets liants et des doublets non liants.'],['elle est ionique','C’est une molécule, avec des liaisons covalentes.']],ex:'Les deux liaisons tirent en sens opposés avec la même force.'}],
exos:[
 {t:'Le méthanol',e:'Établir le schéma de Lewis du méthanol CH_{4}O, de formule développée CH_{3}−OH.',q:['1. Compter les électrons externes et les doublets.','2. Placer les liaisons.','3. Compléter avec les doublets non liants et vérifier les règles.'],ind:'C fait 4 liaisons, O en fait 2, H en fait 1.',cor:[['4 + 4 × 1 + 6 = 14 électrons, soit 7 doublets','C : 4, H : 1, O : 6.'],['3 liaisons C−H, 1 liaison C−O, 1 liaison O−H : 5 doublets liants','Le carbone a ses 4 liaisons.'],['Il reste 2 doublets : ils sont non liants, sur l’oxygène','O : 2 liaisons + 2 doublets = 8 électrons.'],['Chaque H a son duet, C et O ont leur octet','Vérification finale.']],pi:'Ne mets pas de doublet non liant sur le carbone : il a déjà ses 4 liaisons.'},
 {t:'Doubles et triples liaisons',e:'Établir les schémas de Lewis de l’éthylène C_{2}H_{4} et du cyanure d’hydrogène HCN.',q:['1. Éthylène : compter les doublets et placer les liaisons.','2. HCN : même travail.','3. Quel type de liaison relie C à N ?'],ind:'Si les liaisons simples ne suffisent pas pour respecter l’octet, il faut des liaisons multiples.',cor:[['C_{2}H_{4} : 2 × 4 + 4 = 12 électrons, soit 6 doublets','4 liaisons C−H, il reste 2 doublets.'],['Les 2 doublets restants forment une double liaison C=C : chaque carbone a 4 liaisons','Aucun doublet non liant.'],['HCN : 1 + 4 + 5 = 10 électrons, soit 5 doublets : H−C≡N, avec un doublet non liant sur N','C : 1 + 3 = 4 liaisons ; N : 3 liaisons + 1 doublet.'],['C et N sont reliés par une triple liaison','Trois doublets partagés.']],pi:'Compte toujours les liaisons de chaque atome à la fin : un carbone avec 3 liaisons signale une erreur.'},
 {t:'Polarisation et liaisons ioniques',e:'Électronégativités : Na 0,9 ; H 2,2 ; C 2,6 ; Cl 3,2 ; O 3,4.',q:['1. Classer les liaisons C−H, O−H et Na−Cl selon leur polarité.','2. Indiquer les charges partielles dans O−H.','3. Écrire les formules des solides formés par Mg^{2+} avec O^{2−}, et par Al^{3+} avec Cl^{−}.'],ind:'Calcule l’écart d’électronégativité de chaque liaison.',cor:[['C−H : écart 0,4, liaison très peu polarisée','Les électronégativités sont proches.'],['O−H : écart 1,2, liaison polarisée ; Na−Cl : écart 2,3, liaison ionique','Plus l’écart est grand, plus le doublet est décalé.'],['O porte δ−, H porte δ+','O est plus électronégatif.'],['MgO et AlCl_{3}','+2 − 2 = 0 et +3 − 3 × 1 = 0.']],pi:'Un écart d’électronégativité donne des charges partielles δ, pas des charges entières, sauf quand il est très grand.'}]
},
reac:{
idee:'Dans une réaction chimique, rien ne se perd et rien ne se crée : les **atomes** se séparent et se réassemblent autrement. L’équation-bilan est le compte exact de ce réarrangement.',
blocs:[
{t:'Le jeu de construction',p:[
 'Avec les mêmes briques, on peut démonter une maison et construire une voiture : on n’a ajouté aucune brique, on n’en a jeté aucune. Une réaction chimique fait pareil avec les atomes : les molécules changent, les atomes restent.',
 'C’est pour cela que la **masse totale se conserve** : Lavoisier l’a montré en pesant avant et après la réaction.']},
{t:'Réactifs, produits et indices d’une réaction',p:[
 'Au cours d’une **transformation chimique**, des espèces disparaissent, les **réactifs**, et de nouvelles espèces apparaissent, les **produits**. Un changement de couleur, un dégagement de gaz, un précipité ou une élévation de température en sont souvent les signes.',
 'Le charbon de bois qui brûle dans l’air en est un exemple : le carbone et le dioxygène sont les réactifs, le dioxyde de carbone est le produit, que l’on reconnaît car il trouble l’eau de chaux. À l’inverse, fondre de la glace ou dissoudre du sucre ne crée aucune espèce nouvelle : ce sont des transformations physiques.']},
{t:'Manipule : équilibre, puis fais réagir',w:'equil',p:[
 'Ajuste les nombres devant chaque formule jusqu’à avoir autant d’atomes de chaque sorte des deux côtés. Puis fais réagir et suis les atomes un par un.']},
{t:'Pourquoi on ne touche pas aux formules',ol:[
 'La formule dit **ce qu’est** la molécule : H_{2}O, c’est de l’eau. H_{2}O_{2}, c’est une autre substance, l’eau oxygénée.',
 'Le coefficient dit **combien** il y a de molécules : 2 H_{2}O, ce sont deux molécules d’eau.',
 'Équilibrer, c’est donc choisir combien de molécules de chaque sorte réagissent, sans jamais changer leur nature.']},
{t:'Équilibrer pas à pas',ol:[
 'Exemple : C_{3}H_{8} + O_{2} → CO_{2} + H_{2}O, la combustion du propane.',
 'Carbone : 3 à gauche, donc 3 CO_{2} à droite.',
 'Hydrogène : 8 à gauche, donc 4 H_{2}O à droite.',
 'Oxygène, en dernier : à droite, 3 × 2 + 4 × 1 = 10 atomes, donc 5 O_{2} à gauche. C_{3}H_{8} + 5 O_{2} → 3 CO_{2} + 4 H_{2}O.',
 'Si un coefficient n’est pas entier, on multiplie toute l’équation : C_{2}H_{6} + {{7//2}} O_{2} → 2 CO_{2} + 3 H_{2}O devient 2 C_{2}H_{6} + 7 O_{2} → 4 CO_{2} + 6 H_{2}O.',
 'Avec des ions, on vérifie aussi les charges : Cu^{2+} + 2 OH^{−} → Cu(OH)_{2}, avec +2 − 2 = 0 de chaque côté.']},
{t:'L’équation est une recette',p:[
 '2 H_{2} + O_{2} → 2 H_{2}O se lit : 2 molécules de dihydrogène réagissent avec 1 molécule de dioxygène. En paquets : 2 mol avec 1 mol. Les coefficients donnent les **proportions**.',
 'D’où le bilan molaire, pour les quantités qui réagissent : {{n(H_{2})//2}} = {{n(O_{2})//1}} = {{n(H_{2}O)//2}}.']},
{t:'Des moles aux grammes',p:[
 'On brûle 8 g de méthane : CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O. Quelles masses de dioxygène sont consommées et de produits obtenues ?'],ol:[
 'n(CH_{4}) = {{8//16}} = 0,5 mol.',
 'Bilan molaire : {{n(CH_{4})//1}} = {{n(O_{2})//2}} = {{n(CO_{2})//1}} = {{n(H_{2}O)//2}} = 0,5.',
 'n(O_{2}) = 1 mol, soit 32 g. n(CO_{2}) = 0,5 mol, soit 22 g. n(H_{2}O) = 1 mol, soit 18 g.',
 'Contrôle : 8 + 32 = 40 g de réactifs, 22 + 18 = 40 g de produits. La masse se conserve.']},
{t:'Manipule : qui manque le premier ?',w:'limitant',p:[
 'Pour un thiéboudienne, s’il te reste du riz mais plus de poisson, tu ne peux plus faire de plat : le poisson est **limitant**. En chimie, le réactif limitant est celui qui est épuisé le premier. Compare les rapports n / coefficient : le plus petit désigne le limitant.']},
{t:'Le limitant, sur un exemple',p:[
 'On chauffe 5,6 g de fer avec 4 g de soufre : Fe + S → FeS (Fe = 56, S = 32 g/mol).'],ol:[
 'n(Fe) = {{5,6//56}} = 0,1 mol et n(S) = {{4//32}} = 0,125 mol.',
 'Rapports n/coefficient : 0,1 pour Fe, 0,125 pour S. Le fer est limitant.',
 'On obtient n(FeS) = 0,1 mol, soit 0,1 × 88 = 8,8 g.',
 'Il reste 0,125 − 0,1 = 0,025 mol de soufre, soit 0,8 g.',
 'Contrôle : 5,6 + 4 = 8,8 + 0,8 = 9,6 g. Quand les rapports sont égaux, le mélange est **stœchiométrique** : tous les réactifs disparaissent en même temps.']}],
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
 {q:'Laquelle de ces équations est correctement équilibrée ?',p:1,ok:'2 H_{2} + O_{2} → 2 H_{2}O',no:[['H_{2} + O_{2} → H_{2}O','2 atomes d’oxygène à gauche, 1 seul à droite.'],['H_{2} + O → H_{2}O','Le dioxygène s’écrit O_{2} : on ne change pas les formules.'],['2 H_{2} + O_{2} → H_{4}O_{2}','La formule de l’eau a été modifiée.']],ex:'4 H et 2 O de chaque côté, sans toucher aux formules.'},
 {q:'12 g de carbone brûlent entièrement dans 32 g de dioxygène. On obtient une masse de dioxyde de carbone de :',ok:'44 g',no:[['20 g','La masse se conserve : on additionne les masses des réactifs consommés.'],['384 g','On additionne, on ne multiplie pas.'],['32 g','Les atomes de carbone se retrouvent aussi dans le produit.']],ex:'Loi de Lavoisier : 12 + 32 = 44 g.'},
 {q:'Dans C_{3}H_{8} + … O_{2} → 3 CO_{2} + 4 H_{2}O, le coefficient de O_{2} vaut :',ok:'5',no:[['10','10 est le nombre d’atomes d’oxygène, soit 5 molécules O_{2}.'],['7','On compte les atomes d’oxygène : 3 × 2 + 4 × 1 = 10.'],['3','Il faut 10 atomes d’oxygène à gauche.']],ex:'À droite : 6 + 4 = 10 atomes O, donc 5 O_{2}.'},
 {q:'Dans 3 H_{2}O, le nombre d’atomes d’hydrogène vaut :',ok:'6',no:[['2','Le coefficient 3 multiplie toute la formule.'],['3','Chaque molécule contient 2 atomes d’hydrogène.'],['5','On multiplie, on n’additionne pas : 3 × 2.']],ex:'3 molécules de 2 atomes H : 6.'},
 {q:'2 H_{2} + O_{2} → 2 H_{2}O. 0,6 mol de H_{2} réagissent avec :',ok:'0,3 mol de O_{2}',no:[['1,2 mol de O_{2}','Il faut deux fois moins de O_{2} que de H_{2}.'],['0,6 mol de O_{2}','Les coefficients sont 2 et 1, pas 1 et 1.'],['0,2 mol de O_{2}','{{0,6//2}} = 0,3.']],ex:'{{n(H_{2})//2}} = {{n(O_{2})//1}}, donc n(O_{2}) = 0,3 mol.'},
 {q:'CH_{4} + 2 O_{2} → CO_{2} + 2 H_{2}O. La combustion complète de 0,5 mol de méthane donne une masse d’eau de :',ok:'18 g',no:[['9 g','Le coefficient 2 devant H_{2}O : on obtient 1 mol d’eau.'],['36 g','0,5 mol de CH_{4} donne 2 × 0,5 = 1 mol d’eau, pas 2 mol.'],['1 g','1 est la quantité de matière, en moles.']],ex:'n(H_{2}O) = 2 × 0,5 = 1 mol, m = 1 × 18 = 18 g.'},
 {q:'N_{2} + 3 H_{2} → 2 NH_{3}. On mélange 1 mol de N_{2} et 2 mol de H_{2}. Le réactif limitant est :',p:1,ok:'le dihydrogène',no:[['le diazote, présent en plus petite quantité','On compare n/coefficient : {{1//1}} = 1 et {{2//3}} ≈ 0,67.'],['aucun : le mélange est stœchiométrique','Il faudrait 3 mol de H_{2} pour 1 mol de N_{2}.'],['les deux à la fois','Les rapports n/coefficient sont différents.']],ex:'Le plus petit rapport n/coefficient désigne le limitant : H_{2}.'},
 {q:'Dans le même mélange (1 mol de N_{2}, 2 mol de H_{2}), on obtient au plus :',ok:'1,33 mol de NH_{3}',no:[['2 mol de NH_{3}','C’est ce que donnerait 1 mol de N_{2}, mais N_{2} n’est pas limitant.'],['0,67 mol de NH_{3}','Le coefficient de NH_{3} est 2 : n = {{2//3}} × 2.'],['4 mol de NH_{3}','On part du réactif limitant, H_{2}.']],ex:'{{n(NH_{3})//2}} = {{2//3}}, donc n(NH_{3}) ≈ 1,33 mol.'},
 {q:'Un mélange est dit stœchiométrique quand :',ok:'les réactifs sont dans les proportions de l’équation',no:[['les masses des réactifs sont égales','On compare des moles divisées par les coefficients, pas des masses.'],['les quantités de matière des réactifs sont égales','Elles doivent être proportionnelles aux coefficients, pas égales.'],['il y a plus de produits que de réactifs','Cela ne dit rien des proportions.']],ex:'Les rapports n/coefficient sont égaux : tous les réactifs disparaissent ensemble.'},
 {q:'Fe + S → FeS. On chauffe 5,6 g de fer (0,1 mol) avec 4 g de soufre (0,125 mol). On obtient (FeS : 88 g/mol) :',p:1,ok:'8,8 g de FeS',no:[['9,6 g de FeS','Tout le soufre ne réagit pas : il en reste 0,8 g.'],['11 g de FeS','Le fer est limitant : on calcule à partir de 0,1 mol.'],['4 g de FeS','La masse de soufre n’est pas celle du produit.']],ex:'Fe limitant : 0,1 mol de FeS, soit 8,8 g. Il reste 0,025 mol de soufre, soit 0,8 g.'},
 {q:'Lequel de ces phénomènes est une transformation chimique ?',ok:'la combustion du charbon de bois',no:[['la fusion de la glace','C’est un changement d’état : l’eau reste de l’eau.'],['la dissolution du sucre dans l’eau','Le sucre est toujours là, dispersé.'],['l’évaporation de l’eau','C’est encore un changement d’état.']],ex:'Le charbon et le dioxygène disparaissent, du dioxyde de carbone apparaît.'},
 {q:'Dans Cu^{2+} + … OH^{−} → Cu(OH)_{2}, il faut :',ok:'2 OH^{−}',no:[['1 OH^{−}','Il faut deux groupes OH dans Cu(OH)_{2}.'],['3 OH^{−}','On aurait 3 atomes O à gauche et 2 à droite.'],['4 OH^{−}','Les charges ne seraient plus équilibrées : +2 − 4 = −2.']],ex:'Atomes et charges : +2 + 2 × (−1) = 0, comme Cu(OH)_{2}.'},
 {q:'On équilibre C_{2}H_{6} + O_{2} → CO_{2} + H_{2}O avec les plus petits nombres entiers. Le coefficient de O_{2} est :',ok:'7',no:[['3,5','3,5 n’est pas un entier : on multiplie toute l’équation par 2.'],['14','14 est le nombre d’atomes d’oxygène.'],['5','Il faut 14 atomes O à droite, pour 2 C_{2}H_{6}.']],ex:'2 C_{2}H_{6} + 7 O_{2} → 4 CO_{2} + 6 H_{2}O.'}],
exos:[
 {t:'La combustion du butane',e:'Le butane C_{4}H_{10} brûle dans le dioxygène et donne du dioxyde de carbone et de l’eau. On brûle 11,6 g de butane. C = 12, H = 1, O = 16 g/mol, V_{m} = 22,4 L/mol.',q:['1. Écrire et équilibrer l’équation.','2. Calculer la quantité de butane brûlée.','3. Calculer le volume de dioxygène nécessaire.','4. Calculer les masses de CO_{2} et d’eau formées. Vérifier la conservation de la masse.'],ind:'Équilibre C, puis H, puis O ; si le coefficient de O_{2} n’est pas entier, multiplie tout par 2.',cor:[['2 C_{4}H_{10} + 13 O_{2} → 8 CO_{2} + 10 H_{2}O','À droite : 16 + 10 = 26 atomes O, donc 13 O_{2}.'],['M = 58 g/mol, n = {{11,6//58}} = 0,2 mol','n = {{m//M}}.'],['n(O_{2}) = {{13//2}} × 0,2 = 1,3 mol, V = 1,3 × 22,4 ≈ 29,1 L','Bilan molaire.'],['n(CO_{2}) = 0,8 mol, soit 35,2 g ; n(H_{2}O) = 1 mol, soit 18 g','{{n//coefficient}} = 0,1 pour toutes les espèces.'],['Réactifs : 11,6 + 1,3 × 32 = 53,2 g. Produits : 35,2 + 18 = 53,2 g','La masse se conserve.']],pi:'Divise toujours par le coefficient : 0,2 mol de butane correspond à 0,1 « fois l’équation ».'},
 {t:'Le réactif limitant',e:'L’aluminium brûle dans le dioxygène : 4 Al + 3 O_{2} → 2 Al_{2}O_{3}. On fait réagir 5,4 g d’aluminium avec 3,2 g de dioxygène. Al = 27, O = 16 g/mol.',q:['1. Calculer les quantités de matière initiales.','2. Déterminer le réactif limitant.','3. Calculer la masse d’oxyde formée et la masse du réactif en excès restant.'],ind:'Compare {{n(Al)//4}} et {{n(O_{2})//3}}.',cor:[['n(Al) = {{5,4//27}} = 0,2 mol ; n(O_{2}) = {{3,2//32}} = 0,1 mol','O_{2} : M = 32 g/mol.'],['{{0,2//4}} = 0,05 et {{0,1//3}} ≈ 0,033 : O_{2} est limitant','Le plus petit rapport.'],['n(Al_{2}O_{3}) = {{2//3}} × 0,1 ≈ 0,067 mol, soit 0,067 × 102 ≈ 6,8 g','M(Al_{2}O_{3}) = 2 × 27 + 3 × 16 = 102 g/mol.'],['Al consommé : {{4//3}} × 0,1 ≈ 0,133 mol ; il reste 0,067 mol, soit 1,8 g','Contrôle : 5,4 + 3,2 = 6,8 + 1,8 = 8,6 g.']],pi:'Il y a plus de moles d’aluminium que de dioxygène, mais ce n’est pas ce qui décide : il faut diviser par les coefficients.'},
 {t:'La pureté d’un calcaire',e:'Le calcaire CaCO_{3} réagit avec l’acide chlorhydrique : CaCO_{3} + 2 HCl → CaCl_{2} + CO_{2} + H_{2}O. Un échantillon de 10 g de roche calcaire, avec l’acide en excès, libère 1,68 L de CO_{2} dans les conditions normales. Ca = 40, C = 12, O = 16 g/mol.',q:['1. Calculer la quantité de CO_{2} libérée.','2. En déduire la masse de CaCO_{3} qui a réagi.','3. Calculer le pourcentage de CaCO_{3} dans la roche.'],ind:'L’acide est en excès : c’est le calcaire qui fixe la quantité de CO_{2}.',cor:[['n(CO_{2}) = {{1,68//22,4}} = 0,075 mol','n = {{V//V_{m}}}.'],['n(CaCO_{3}) = n(CO_{2}) = 0,075 mol','Coefficients 1 et 1.'],['M(CaCO_{3}) = 100 g/mol, m = 0,075 × 100 = 7,5 g','m = n × M.'],['Pureté : {{7,5//10}} = 75 %','Le reste de la roche ne libère pas de gaz.']],pi:'Le CO_{2} ne vient que du CaCO_{3} : la roche entière ne fait pas 100 % de calcaire.'}]
},
sol:{
idee:'Une solution, c’est un **soluté** dissous dans un **solvant**. Sa concentration dit combien de soluté il y a par litre, et son pH dit si elle est acide ou basique.',
blocs:[
{t:'Le sucre dans le café Touba',p:[
 'Deux cuillères de sucre dans une petite tasse, ou deux cuillères dans un grand bol : le café de la tasse est plus sucré. Même quantité de sucre, volume plus petit : la **concentration** est plus grande.',
 'C’est exactement C = {{n//V}} : la quantité de soluté divisée par le volume de solution, en mol/L. Avec la masse, on parle de concentration massique C_{m} = {{m//V}}, en g/L.']},
{t:'Solvant, soluté, solution',p:[
 'Une **solution** est obtenue en dissolvant un **soluté** dans un **solvant**. Quand le solvant est l’eau, c’est une **solution aqueuse**. Le soluté peut être un solide, comme le sel, un liquide, comme l’alcool, ou un gaz, comme le dioxyde de carbone des boissons gazeuses.',
 'On ne peut pas dissoudre une quantité illimitée de soluté. Au-delà de la **solubilité**, environ 360 g/L pour le sel à 20 °C, le solide ne se dissout plus et reste au fond : la solution est **saturée**.']},
{t:'Dissoudre un solide ionique',p:[
 'Les molécules d’eau sont polaires. Elles entourent les ions du cristal, les arrachent un à un et restent collées autour d’eux : les ions sont **hydratés**, et on les note (aq). NaCl(s) → Na^{+}(aq) + Cl^{−}(aq).',
 'La solution reste neutre : elle contient autant de charges + que de charges −. Il faut donc lire la formule : une solution de CaCl_{2} à 0,1 mol/L contient 0,1 mol/L d’ions Ca^{2+} et 0,2 mol/L d’ions Cl^{−}, car CaCl_{2} → Ca^{2+} + 2 Cl^{−}.']},
{t:'Pourquoi C_{m} = C × M',p:[
 'Chaque mole de soluté pèse M grammes. S’il y a C moles par litre, il y a C × M grammes par litre. Une solution de sel NaCl à 0,1 mol/L contient 0,1 × 58,5 = 5,85 g de sel par litre.']},
{t:'Préparer une solution par dissolution',ol:[
 'Calculer la masse à peser : m = C × V × M. Pour 100 mL de NaCl à 0,1 mol/L : m = 0,1 × 0,1 × 58,5 ≈ 0,59 g.',
 'Peser le solide dans une coupelle, sur une balance tarée.',
 'L’introduire dans une fiole jaugée de 100 mL avec un entonnoir, puis rincer la coupelle et l’entonnoir à l’eau, dans la fiole.',
 'Remplir la fiole à moitié d’eau, boucher et agiter jusqu’à dissolution complète.',
 'Compléter avec de l’eau jusqu’au trait de jauge, puis boucher et retourner plusieurs fois pour homogénéiser.']},
{t:'Manipule : dilue une solution',w:'dilution',p:[
 'Diluer, c’est ajouter du solvant. On prélève un volume V_{i} de solution mère, on le verse dans une fiole jaugée, puis on complète avec de l’eau jusqu’au trait de jauge.',
 'Observe les points blancs : ce sont les particules de soluté. L’eau ajoutée ne les fait pas disparaître.']},
{t:'Pourquoi C_{i}V_{i} = C_{f}V_{f}',ol:[
 'La quantité de soluté prélevée est n = C_{i} × V_{i}.',
 'L’eau ajoutée n’apporte aucun soluté : on retrouve la même quantité dans la fiole, n = C_{f} × V_{f}.',
 'Donc C_{i}V_{i} = C_{f}V_{f}. Si le volume est multiplié par 5, la concentration est divisée par 5.']},
{t:'Le facteur de dilution et la verrerie',p:[
 'Le **facteur de dilution** F dit combien de fois la solution est moins concentrée : F = {{C_{i}//C_{f}}} = {{V_{f}//V_{i}}}. Pour passer de 0,1 mol/L à 0,02 mol/L, F = 5 : on prélève 20 mL de solution mère pour obtenir 100 mL de solution fille.',
 'La précision vient de la verrerie : une **pipette jaugée** pour prélever V_{i}, une **fiole jaugée** pour fixer V_{f}. Un bécher ou une éprouvette graduée ne sont pas assez précis pour une dilution.']},
{t:'Acide, neutre ou basique',p:[
 'Le **pH** mesure l’acidité, de 0 à 14. À 25 °C : pH < 7, acide (jus de citron, vinaigre) ; pH = 7, neutre (eau pure) ; pH > 7, basique (eau de Javel, savon).',
 'Le **BBT** est un indicateur coloré : jaune en milieu acide, vert en milieu neutre, bleu en milieu basique. Une solution acide est riche en ions H_{3}O^{+}, une solution basique en ions OH^{−}.']},
{t:'Acides et bases au laboratoire',p:[
 'L’acide chlorhydrique est obtenu en dissolvant le chlorure d’hydrogène dans l’eau : HCl + H_{2}O → H_{3}O^{+} + Cl^{−}. La soude est l’hydroxyde de sodium NaOH : dans l’eau, NaOH → Na^{+} + OH^{−}. Plus une solution acide est concentrée, plus son pH est petit ; plus une solution basique est concentrée, plus son pH est grand.',
 'Les acides et les bases concentrés sont corrosifs : on les manipule avec des gants et des lunettes. Pour diluer un acide concentré, on verse toujours l’acide dans l’eau, lentement, jamais l’eau dans l’acide : la chaleur dégagée pourrait faire bouillir l’eau et projeter de l’acide.']},
{t:'Manipule : verse la soude goutte à goutte',w:'bbt',p:[
 'Le bécher contient 20 mL d’acide chlorhydrique à 0,1 mol/L et quelques gouttes de BBT. Verse la soude et observe la couleur et la courbe. Les ions OH^{−} versés détruisent les ions H_{3}O^{+} : H_{3}O^{+} + OH^{−} → 2 H_{2}O.',
 'À l’**équivalence**, on a versé exactement autant d’ions OH^{−} qu’il y avait d’ions H_{3}O^{+} : C_{a}V_{a} = C_{b}V_{bE}. C’est ainsi qu’on mesure une concentration inconnue : c’est un **dosage**.']},
{t:'Exploiter un dosage',ol:[
 'On dose V_{a} = 20 mL d’acide chlorhydrique de concentration inconnue par de la soude à C_{b} = 0,1 mol/L, en présence de BBT.',
 'Avant l’équivalence, il reste des ions H_{3}O^{+} : la solution est jaune. Après, les ions OH^{−} sont en excès : elle devient bleue.',
 'Le virage au vert se produit pour V_{bE} = 15 mL. À ce moment, la solution ne contient plus que des ions Na^{+} et Cl^{−}, et son pH vaut 7.',
 'C_{a} = {{C_{b} V_{bE}//V_{a}}} = {{0,1 × 15//20}} = 0,075 mol/L. Les volumes peuvent rester en mL, car ils sont des deux côtés de l’égalité.']}],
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
 {q:'On dissout 0,2 mol de sel dans de l’eau pour obtenir 500 mL de solution. La concentration vaut :',p:1,ok:'0,4 mol/L',no:[['0,1 mol/L','C = {{n//V}} : on divise par le volume, on ne multiplie pas.'],['4 × 10^{−4} mol/L','Le volume doit être en litres : 500 mL = 0,5 L.'],['2,5 mol/L','C = {{n//V}}, et non {{V//n}}.']],ex:'C = {{0,2//0,5}} = 0,4 mol/L.'},
 {q:'Une solution de sel NaCl (M = 58,5 g/mol) a une concentration de 0,2 mol/L. Sa concentration massique vaut :',ok:'11,7 g/L',no:[['292,5 g/L','C_{m} = C × M : on multiplie, on ne divise pas.'],['0,003 4 g/L','On multiplie C par M.'],['58,7 g/L','On multiplie, on n’additionne pas.']],ex:'C_{m} = 0,2 × 58,5 = 11,7 g/L.'},
 {q:'Pour préparer 250 mL de solution de glucose (M = 180 g/mol) à 0,1 mol/L, il faut peser :',ok:'4,5 g',no:[['4 500 g','Le volume doit être en litres : 0,25 L.'],['18 g','Il faut tenir compte du volume : 18 g, c’est pour 1 L.'],['0,45 g','0,1 × 0,25 × 180 = 4,5.']],ex:'m = C × V × M = 0,1 × 0,25 × 180 = 4,5 g.'},
 {q:'On dilue 10 mL d’une solution à 0,5 mol/L pour obtenir 100 mL. La nouvelle concentration vaut :',ok:'0,05 mol/L',no:[['5 mol/L','Diluer diminue la concentration.'],['0,45 mol/L','Le volume est multiplié par 10 : la concentration est divisée par 10.'],['0,5 mol/L','L’eau ajoutée change la concentration, pas la quantité de soluté.']],ex:'C_{f} = {{0,5 × 10//100}} = 0,05 mol/L.'},
 {q:'Pour prélever précisément 10,0 mL de solution mère, on utilise :',ok:'une pipette jaugée',no:[['un bécher','Ses graduations sont très approximatives.'],['un erlenmeyer','Il sert à mélanger, pas à mesurer un volume.'],['une fiole jaugée de 100 mL','Elle mesure le volume final, pas le prélèvement.']],ex:'La pipette jaugée prélève V_{i} ; la fiole jaugée fixe V_{f}.'},
 {q:'On ajoute beaucoup d’eau à une solution acide. Son pH :',p:1,ok:'augmente et se rapproche de 7',no:[['diminue','La solution devient moins acide : le pH monte.'],['ne change pas','Les ions H_{3}O^{+} sont moins concentrés.'],['devient supérieur à 7','L’eau seule ne rend pas une solution basique.']],ex:'Diluer un acide le rend moins acide, sans jamais le rendre basique.'},
 {q:'On ajoute quelques gouttes de BBT à de l’eau de Javel. La solution devient :',ok:'bleue',no:[['jaune','Le jaune indique un milieu acide.'],['verte','Le vert indique un milieu neutre.'],['incolore','Le BBT est toujours coloré.']],ex:'L’eau de Javel est basique : le BBT y est bleu.'},
 {q:'Une solution de chlorure de calcium CaCl_{2} a une concentration de 0,1 mol/L. La concentration des ions Cl^{−} vaut :',p:1,ok:'0,2 mol/L',no:[['0,1 mol/L','Chaque CaCl_{2} libère deux ions Cl^{−}.'],['0,05 mol/L','On multiplie par 2, on ne divise pas.'],['0,3 mol/L','0,3 mol/L est la concentration totale des ions, Ca^{2+} et Cl^{−} ensemble.']],ex:'CaCl_{2} → Ca^{2+} + 2 Cl^{−} : [Cl^{−}] = 2 × 0,1 = 0,2 mol/L.'},
 {q:'Une solution de soude contient :',ok:'des ions Na^{+} et OH^{−}',no:[['des molécules NaOH','Dans l’eau, la soude se dissocie en ions.'],['des ions H_{3}O^{+} et Cl^{−}','C’est l’acide chlorhydrique.'],['des atomes de sodium','Le sodium y est sous forme d’ions Na^{+}.']],ex:'NaOH(s) → Na^{+}(aq) + OH^{−}(aq).'},
 {q:'On dose 20 mL d’acide chlorhydrique par de la soude à 0,1 mol/L. L’équivalence est atteinte pour 15 mL. La concentration de l’acide vaut :',ok:'0,075 mol/L',no:[['0,133 mol/L','Les volumes ont été inversés : C_{a} = {{C_{b} V_{bE}//V_{a}}}.'],['0,1 mol/L','Les volumes ne sont pas égaux : les concentrations non plus.'],['1,5 mol/L','Il faut encore diviser C_{b}V_{bE} par V_{a}.']],ex:'C_{a} = {{0,1 × 15//20}} = 0,075 mol/L.'},
 {q:'À l’équivalence du dosage de l’acide chlorhydrique par la soude, le BBT est :',ok:'vert',no:[['jaune','Le jaune signale qu’il reste de l’acide.'],['bleu','Le bleu signale un excès de soude.'],['incolore','Le BBT est toujours coloré.']],ex:'À l’équivalence, il ne reste ni H_{3}O^{+} ni OH^{−} en excès : pH = 7, BBT vert.'},
 {q:'Pour diluer un acide concentré, on verse :',p:1,ok:'l’acide dans l’eau, lentement',no:[['l’eau dans l’acide','La chaleur dégagée peut faire bouillir l’eau et projeter de l’acide.'],['les deux d’un coup, très vite','La dilution dégage de la chaleur : il faut aller lentement.'],['l’acide dans un bécher sec, puis on chauffe','Chauffer un acide concentré est dangereux.']],ex:'Avec des gants et des lunettes : toujours l’acide dans l’eau, jamais l’inverse.'},
 {q:'On ajoute du sel dans de l’eau jusqu’à ce qu’une partie reste au fond, malgré l’agitation. La solution est :',ok:'saturée',no:[['diluée','Elle contient au contraire le maximum de sel possible.'],['neutre','Le pH ne dit rien de la quantité de sel dissous.'],['acide','Le sel ne rend pas l’eau acide.']],ex:'La solubilité est la masse maximale qu’on peut dissoudre par litre : environ 360 g/L pour le sel à 20 °C.'}],
exos:[
 {t:'Préparer une solution',e:'On veut préparer 200 mL de solution de sulfate de cuivre CuSO_{4} à 0,05 mol/L. M(CuSO_{4}) = 159,5 g/mol.',q:['1. Calculer la masse à peser.','2. Décrire la préparation.','3. Calculer la concentration massique.'],ind:'m = C × V × M, avec V en litres.',cor:[['m = 0,05 × 0,200 × 159,5 ≈ 1,6 g','n = 0,01 mol.'],['Peser 1,6 g dans une coupelle et l’introduire dans une fiole jaugée de 200 mL avec un entonnoir, en rinçant','Rien ne doit rester dans la coupelle.'],['Remplir à moitié d’eau, agiter pour dissoudre, compléter jusqu’au trait de jauge, puis homogénéiser','Le volume final est celui de la solution.'],['C_{m} = 0,05 × 159,5 ≈ 8,0 g/L','C_{m} = C × M.']],pi:'On complète jusqu’au trait de jauge : on n’ajoute pas 200 mL d’eau au solide.'},
 {t:'Diluer',e:'À partir d’une solution mère d’acide chlorhydrique à 1 mol/L, on veut 100 mL de solution à 0,05 mol/L.',q:['1. Calculer le volume de solution mère à prélever.','2. Calculer le facteur de dilution.','3. Décrire le protocole et la verrerie.'],ind:'C_{i}V_{i} = C_{f}V_{f}.',cor:[['V_{i} = {{0,05 × 100//1}} = 5 mL','V_{i} et V_{f} dans la même unité.'],['F = {{1//0,05}} = 20, et aussi {{100//5}} = 20','La solution est 20 fois moins concentrée.'],['Prélever 5 mL avec une pipette jaugée et les verser dans une fiole jaugée de 100 mL','Gants et lunettes : c’est un acide.'],['Compléter avec de l’eau jusqu’au trait de jauge, puis homogénéiser','L’acide est versé dans l’eau déjà présente, pas l’inverse.']],pi:'Le facteur de dilution est le même pour les volumes et pour les concentrations, mais dans le sens inverse : V augmente, C diminue.'},
 {t:'Doser un acide du commerce',e:'On dilue 100 fois une solution commerciale d’acide chlorhydrique. On dose 10 mL de cette solution diluée par de la soude à 0,05 mol/L, en présence de BBT. L’équivalence est atteinte pour 12 mL.',q:['1. Écrire l’équation de la réaction de dosage.','2. Décrire les changements de couleur.','3. Calculer la concentration de la solution diluée.','4. En déduire celle de la solution commerciale.'],ind:'À l’équivalence : C_{a}V_{a} = C_{b}V_{bE}.',cor:[['H_{3}O^{+} + OH^{−} → 2 H_{2}O','Les ions Na^{+} et Cl^{−} ne réagissent pas.'],['Jaune avant l’équivalence, vert à l’équivalence, bleu après','L’acide est consommé, puis la soude est en excès.'],['C_{a} = {{0,05 × 12//10}} = 0,06 mol/L','Solution diluée.'],['C_{commerce} = 100 × 0,06 = 6 mol/L','La dilution avait divisé la concentration par 100.']],pi:'Ne t’arrête pas à 0,06 mol/L : c’est la solution diluée que tu as dosée, pas celle du commerce.'}]
},
orga:{
idee:'La chimie organique est la chimie du **carbone**. Avec ses 4 liaisons, il forme des chaînes, des branches et des cycles : des millions de molécules, du sucre au plastique.',
blocs:[
{t:'D’où vient le mot « organique » ?',p:[
 'On croyait autrefois que ces molécules ne pouvaient être fabriquées que par les êtres vivants : sucre de canne, huile d’arachide, coton… En 1828, Wöhler fabrique de l’urée au laboratoire et la frontière tombe. Aujourd’hui, la chimie organique étudie tous les **composés du carbone**, sauf quelques composés simples comme CO, CO_{2} et les carbonates.',
 'Une expérience simple : chauffe du sucre jusqu’à ce qu’il noircisse. Le résidu noir, c’est du carbone.']},
{t:'Reconnaître un composé organique',p:[
 'Les composés organiques sont partout : le bois, le coton, l’huile, le sucre, l’essence, les plastiques, les médicaments. On en connaît des millions, parce que le carbone peut former des chaînes de toutes les longueurs et de toutes les formes.',
 'Pour savoir si un composé contient du carbone et de l’hydrogène, on le brûle. Si le gaz formé trouble l’eau de chaux, c’est du dioxyde de carbone : le composé contenait du carbone. Si des gouttelettes apparaissent et bleuissent le sulfate de cuivre anhydre, c’est de l’eau : il contenait de l’hydrogène.']},
{t:'Le carbone a quatre mains',fig:'tetra',p:[
 'Le carbone a 4 électrons externes : il forme **4 liaisons**, toujours. Ces liaisons pointent vers les sommets d’un tétraèdre, à 109,5° les unes des autres.',
 'Il peut se lier à lui-même : c’est ce qui permet les longues chaînes. Les autres atomes suivent leurs propres règles : H fait 1 liaison, O en fait 2, N en fait 3.']},
{t:'Les chaînes carbonées',p:[
 'Les atomes de carbone peuvent s’enchaîner de plusieurs façons. Une chaîne est **linéaire** si les carbones se suivent sans branche, **ramifiée** si un carbone est relié à trois ou quatre autres carbones, **cyclique** si elle se referme sur elle-même.',
 'Une chaîne est **saturée** si elle ne contient que des liaisons simples, **insaturée** si elle contient une double ou une triple liaison. Un **hydrocarbure** ne contient que du carbone et de l’hydrogène : les alcanes, les alcènes, les alcynes et le benzène en sont.']},
{t:'Manipule : mêmes atomes, autre molécule',w:'isomeres',p:[
 'Des **isomères** ont la même formule brute, mais des enchaînements différents. Fais défiler les isomères et regarde les atomes se réarranger.']},
{t:'Les formules d’une molécule',ol:[
 'La **formule brute** donne les atomes et leur nombre : C_{2}H_{6}O.',
 'La **formule développée** montre toutes les liaisons, y compris chaque liaison C−H.',
 'La **formule semi-développée** montre les liaisons entre carbones et avec les autres atomes, mais regroupe les H sur leur carbone : CH_{3}−CH_{2}−OH.',
 'À une même formule brute peuvent correspondre plusieurs molécules : C_{2}H_{6}O est l’éthanol CH_{3}−CH_{2}−OH, liquide qui bout à 78 °C, ou le méthoxyméthane CH_{3}−O−CH_{3}, gaz qui bout à −24 °C.',
 'Ces **isomères** ont des propriétés très différentes : c’est pourquoi un chimiste ne se contente jamais de la formule brute.']},
{t:'Trouver la formule d’un composé',ol:[
 'On brûle un échantillon : tout le carbone part en CO_{2}, tout l’hydrogène en H_{2}O. En pesant ces produits, on obtient les pourcentages massiques %C, %H et %O.',
 'Pour C_{x}H_{y}O_{z} de masse molaire M : {{12x//%C}} = {{y//%H}} = {{16z//%O}} = {{M//100}}. Chaque élément pèse, dans la molécule, la part qui correspond à son pourcentage.',
 'Pour un gaz, on trouve M avec sa densité par rapport à l’air : M = 29 d, car une mole d’air pèse environ 29 g.']},
{t:'Un exemple complet',p:[
 'On brûle 0,58 g d’un hydrocarbure gazeux de densité 2. On recueille 1,76 g de CO_{2} et 0,90 g d’eau.'],ol:[
 'Carbone : 44 g de CO_{2} contiennent 12 g de C, donc m_{C} = 1,76 × {{12//44}} = 0,48 g.',
 'Hydrogène : 18 g d’eau contiennent 2 g de H, donc m_{H} = 0,90 × {{2//18}} = 0,10 g.',
 '0,48 + 0,10 = 0,58 g : c’est toute la masse de l’échantillon, il n’y a pas d’oxygène.',
 'M = 29 × 2 = 58 g/mol. %C = {{0,48//0,58}} ≈ 82,8 %, donc 12x = 0,828 × 58 ≈ 48 et x = 4.',
 'y = 58 − 48 = 10 : le composé est C_{4}H_{10}, le butane ou son isomère, le méthylpropane.']}],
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
 {q:'Lequel de ces composés est un composé organique ?',ok:'l’éthanol C_{2}H_{6}O',no:[['le dioxyde de carbone CO_{2}','Il contient du carbone, mais il fait partie des exceptions minérales.'],['le calcaire CaCO_{3}','Les carbonates sont classés en chimie minérale.'],['le sel NaCl','Il ne contient pas de carbone.']],ex:'Un composé organique contient du carbone, sauf CO, CO_{2}, les carbonates et quelques autres.'},
 {q:'Dans une molécule organique, l’atome de carbone forme toujours :',ok:'4 liaisons',no:[['2 liaisons','C’est le cas de l’oxygène.'],['3 liaisons','C’est le cas de l’azote.'],['autant de liaisons qu’il a de voisins, quel que soit leur nombre','Il en forme toujours 4, en comptant chaque double liaison pour 2.']],ex:'Le carbone a 4 électrons externes : il lui en manque 4 pour l’octet.'},
 {q:'On brûle un composé : le gaz formé trouble l’eau de chaux. On en déduit que le composé contient :',p:1,ok:'du carbone',no:[['de l’oxygène','L’oxygène du CO_{2} peut venir du dioxygène de l’air.'],['de l’hydrogène','L’hydrogène se repère par l’eau formée, avec le sulfate de cuivre anhydre.'],['de l’azote','L’eau de chaux détecte le dioxyde de carbone.']],ex:'Le CO_{2} formé contient le carbone du composé.'},
 {q:'Dans l’analyse d’un composé C_{x}H_{y}O_{z}, on calcule souvent %O par différence, car :',ok:'l’oxygène des produits vient aussi du dioxygène de l’air',no:[['l’oxygène ne brûle pas','Il participe à la combustion.'],['le composé ne contient jamais d’oxygène','Beaucoup de composés organiques en contiennent.'],['l’oxygène ne forme ni CO_{2} ni H_{2}O','Il se trouve dans les deux.']],ex:'%O = 100 − %C − %H : impossible de séparer l’oxygène du composé de celui de l’air.'},
 {q:'Un gaz a une densité de 2 par rapport à l’air. Sa masse molaire vaut :',ok:'58 g/mol',no:[['14,5 g/mol','M = 29 × d, et non {{29//d}}.'],['31 g/mol','On multiplie, on n’additionne pas.'],['2 g/mol','d n’a pas d’unité : il faut multiplier par 29.']],ex:'M = 29 × 2 = 58 g/mol.'},
 {q:'L’éthanol CH_{3}−CH_{2}−OH et le méthoxyméthane CH_{3}−O−CH_{3} sont :',p:1,ok:'des isomères',no:[['la même molécule','Les atomes ne sont pas enchaînés de la même façon.'],['deux alcanes','Ils contiennent de l’oxygène.'],['des isotopes','Les isotopes sont des atomes, pas des molécules.']],ex:'Même formule brute C_{2}H_{6}O, enchaînements différents : l’un est liquide, l’autre gazeux.'},
 {q:'La formule brute de CH_{3}−CH(CH_{3})−CH_{2}−CH_{3} est :',ok:'C_{5}H_{12}',no:[['C_{4}H_{10}','La branche CH_{3} contient un cinquième carbone.'],['C_{5}H_{10}','Compte les H : 3 + 1 + 3 + 2 + 3 = 12.'],['C_{5}H_{11}','Un alcane a toujours un nombre pair d’hydrogènes : C_{n}H_{2n+2}.']],ex:'5 carbones et 12 hydrogènes.'},
 {q:'Le pourcentage massique de carbone dans l’éthanol C_{2}H_{6}O (M = 46 g/mol) vaut :',ok:'52,2 %',no:[['26,1 %','Il y a deux atomes de carbone : 2 × 12 = 24 g.'],['22,2 %','On calcule une proportion de masses, pas d’atomes.'],['47,8 %','47,8 % est la part de l’hydrogène et de l’oxygène.']],ex:'%C = {{24//46}} × 100 ≈ 52,2 %.'},
 {q:'Un hydrocarbure saturé :',ok:'ne contient que des liaisons simples',no:[['contient une double liaison','C’est un hydrocarbure insaturé.'],['contient de l’oxygène','Un hydrocarbure ne contient que du carbone et de l’hydrogène.'],['a forcément une chaîne cyclique','Les alcanes sont saturés et souvent linéaires.']],ex:'Saturé : il porte le maximum possible d’atomes d’hydrogène.'},
 {q:'La combustion d’un composé donne 1,76 g de CO_{2} (M = 44 g/mol). La masse de carbone du composé vaut :',p:1,ok:'0,48 g',no:[['1,76 g','Le CO_{2} contient aussi de l’oxygène.'],['1,28 g','1,28 g est la masse d’oxygène du CO_{2}.'],['0,04 g','0,04 est la quantité de matière de CO_{2}, en moles.']],ex:'m_{C} = 1,76 × {{12//44}} = 0,48 g.'},
 {q:'La même combustion donne 0,90 g d’eau (M = 18 g/mol). La masse d’hydrogène du composé vaut :',ok:'0,10 g',no:[['0,05 g','Chaque molécule d’eau contient 2 atomes d’hydrogène : 2 × 1 = 2 g par mole.'],['0,80 g','0,80 g est la masse d’oxygène de l’eau.'],['0,90 g','L’eau contient aussi de l’oxygène.']],ex:'m_{H} = 0,90 × {{2//18}} = 0,10 g.'},
 {q:'En 1828, la synthèse de l’urée par Wöhler a montré que :',ok:'les composés organiques peuvent être fabriqués au laboratoire',no:[['seuls les êtres vivants fabriquent des composés organiques','C’est l’idée que cette synthèse a fait tomber.'],['l’urée ne contient pas de carbone','Elle en contient : CO(NH_{2})_{2}.'],['les composés organiques sont tous toxiques','Le sucre et les vitamines sont organiques.']],ex:'Depuis, on fabrique des millions de composés organiques : médicaments, plastiques, textiles.'},
 {q:'Combien existe-t-il d’isomères de formule brute C_{4}H_{10} ?',ok:'2',no:[['1','Le carbone central peut porter une branche : méthylpropane.'],['3','Les autres enchaînements reviennent à l’un des deux.'],['4','Tourner ou plier la chaîne ne crée pas un nouvel isomère.']],ex:'Le butane CH_{3}−CH_{2}−CH_{2}−CH_{3} et le méthylpropane CH_{3}−CH(CH_{3})−CH_{3}.'}],
exos:[
 {t:'Analyse d’un hydrocarbure',e:'La combustion complète de 0,58 g d’un hydrocarbure gazeux donne 1,76 g de CO_{2} et 0,90 g d’eau. Sa densité par rapport à l’air vaut 2. C = 12, H = 1, O = 16 g/mol.',q:['1. Calculer les masses de carbone et d’hydrogène.','2. Le composé contient-il de l’oxygène ?','3. Calculer sa masse molaire, puis sa formule brute.','4. Écrire les formules semi-développées de ses isomères.'],ind:'La masse de carbone est celle contenue dans le CO_{2}, la masse d’hydrogène celle contenue dans l’eau.',cor:[['m_{C} = 1,76 × {{12//44}} = 0,48 g et m_{H} = 0,90 × {{2//18}} = 0,10 g','Proportions de C dans CO_{2} et de H dans H_{2}O.'],['0,48 + 0,10 = 0,58 g : tout l’échantillon, donc pas d’oxygène','C’est bien un hydrocarbure.'],['M = 29 × 2 = 58 g/mol ; %C = {{0,48//0,58}} ≈ 82,8 %','d donne M.'],['12x = 0,828 × 58 ≈ 48, donc x = 4 ; y = 58 − 48 = 10 : C_{4}H_{10}','{{12x//%C}} = {{M//100}}.'],['CH_{3}−CH_{2}−CH_{2}−CH_{3} et CH_{3}−CH(CH_{3})−CH_{3}','Le butane et le méthylpropane.']],pi:'m_{H} se calcule avec 2 g d’hydrogène par mole d’eau, pas 1 g.'},
 {t:'Un composé oxygéné',e:'Un composé C_{x}H_{y}O_{z} a une densité de vapeur de 2,07. L’analyse donne %C = 60,0 et %H = 13,3.',q:['1. Calculer sa masse molaire.','2. Calculer %O, puis x, y et z.','3. Écrire trois formules semi-développées possibles.'],ind:'%O se trouve par différence.',cor:[['M = 29 × 2,07 ≈ 60 g/mol','M = 29 d.'],['%O = 100 − 60,0 − 13,3 = 26,7','Par différence.'],['x = {{0,600 × 60//12}} = 3 ; y = 0,133 × 60 ≈ 8 ; z = {{0,267 × 60//16}} ≈ 1 : C_{3}H_{8}O','{{12x//%C}} = {{y//%H}} = {{16z//%O}} = {{M//100}}.'],['CH_{3}−CH_{2}−CH_{2}−OH, CH_{3}−CH(OH)−CH_{3} et CH_{3}−O−CH_{2}−CH_{3}','Trois isomères, avec O lié à C et à H, ou à deux C.']],pi:'N’oublie pas de diviser par 16 pour z : la masse d’un atome d’oxygène n’est pas 1.'},
 {t:'Classer des chaînes',e:'On donne : (a) CH_{3}−CH_{2}−CH_{3} ; (b) CH_{2}=CH−CH_{3} ; (c) CH_{3}−CH(CH_{3})−CH_{3} ; (d) le cyclohexane C_{6}H_{12}, une chaîne fermée de 6 carbones.',q:['1. Donner la formule brute de chaque composé.','2. Classer les chaînes : linéaire, ramifiée ou cyclique ; saturée ou insaturée.','3. Quels composés sont des alcanes ?'],ind:'Saturé : que des liaisons simples.',cor:[['(a) C_{3}H_{8} ; (b) C_{3}H_{6} ; (c) C_{4}H_{10} ; (d) C_{6}H_{12}','On compte carbones et hydrogènes.'],['(a) linéaire saturée ; (b) linéaire insaturée ; (c) ramifiée saturée ; (d) cyclique saturée','La double liaison rend (b) insaturé.'],['(a) et (c) : formule C_{n}H_{2n+2}','Le cyclohexane est saturé, mais c’est un cyclane, pas un alcane.']],pi:'C_{6}H_{12} a la formule d’un alcène, mais le cyclohexane n’a aucune double liaison : la formule brute ne suffit pas.'}]
},
alca:{
idee:'Les alcanes sont les hydrocarbures les plus simples : des chaînes de carbones reliés par des liaisons simples, entourées d’hydrogènes. Ce sont nos combustibles : le gaz de la bouteille, l’essence, le gasoil.',
blocs:[
{t:'La bouteille de gaz de la cuisine',p:[
 'Le gaz de la bouteille qui fait bouillir le thé ou cuire le riz, c’est surtout du **butane** C_{4}H_{10}, avec du propane. Le gaz naturel, c’est du **méthane** CH_{4}. L’essence et le gasoil sont des mélanges d’alcanes plus longs.']},
{t:'Les premiers alcanes',ol:[
 'Méthane CH_{4}, éthane C_{2}H_{6}, propane C_{3}H_{8}, butane C_{4}H_{10}.',
 'Pentane C_{5}H_{12}, hexane C_{6}H_{14}, heptane C_{7}H_{16}, octane C_{8}H_{18}.',
 'À 20 °C, les alcanes de 1 à 4 carbones sont gazeux, ceux de 5 à environ 16 carbones sont liquides, les plus longs sont solides, comme la paraffine des bougies.',
 'Ils sont insolubles dans l’eau et moins denses qu’elle : l’essence répandue flotte sur l’eau.']},
{t:'Manipule : construis la chaîne, puis brûle-la',w:'alcane',p:[
 'Ajoute des carbones et observe la formule. Puis brûle la molécule : regarde où finissent chaque carbone et chaque hydrogène.']},
{t:'Pourquoi C_{n}H_{2n+2}',ol:[
 'Chaque carbone a 4 liaisons. Un carbone à l’intérieur de la chaîne en utilise 2 pour ses voisins : il porte 2 H.',
 'Les deux carbones des bouts n’ont qu’un voisin carbone : ils portent 3 H, soit 1 H de plus chacun.',
 'Total : 2n hydrogènes, plus 2 pour les deux bouts, d’où C_{n}H_{2n+2}. On dit qu’un alcane est **saturé** : il ne peut pas porter plus d’H.']},
{t:'La vraie forme d’une chaîne',p:[
 'Chaque carbone d’un alcane est au centre d’un tétraèdre, avec des angles de 109,5°. Une chaîne « linéaire » n’est donc pas droite : elle fait un zigzag dans l’espace.',
 'Autour de chaque liaison simple C−C, les deux morceaux de la molécule peuvent tourner librement. CH_{3}−CH_{2}−CH_{2}−CH_{3} écrit en ligne ou plié en U est la même molécule : on ne crée pas un isomère en pliant la chaîne sur le papier.']},
{t:'Nommer un alcane ramifié',ol:[
 'On cherche la **chaîne la plus longue**, même si elle fait des coudes : elle donne le nom de base (butane, pentane…).',
 'Les branches sont des groupes **alkyles** : méthyl CH_{3}−, éthyl C_{2}H_{5}−.',
 'On numérote la chaîne du côté qui donne aux branches les **plus petits numéros**. Exemple : CH_{3}−CH(CH_{3})−CH_{2}−CH_{3} est le 2-méthylbutane.']},
{t:'Plusieurs branches, plusieurs isomères',ol:[
 'Si plusieurs branches identiques sont présentes, on l’indique par di-, tri-, tétra-, et chaque branche reçoit son numéro : 2,2-diméthylpropane, 2,3-diméthylbutane.',
 'Si les branches sont différentes, on les cite dans l’ordre alphabétique : 3-éthyl-2-méthylpentane.',
 'C_{5}H_{12} a trois isomères : le pentane, le 2-méthylbutane et le 2,2-diméthylpropane.',
 'Ils bouillent à 36 °C, 28 °C et 9,5 °C : plus une molécule est ramifiée, plus elle est compacte et plus elle bout bas.']},
{t:'Manipule : la substitution par le chlore',w:'chloration',p:[
 'À la lumière, le dichlore réagit avec le méthane. Allume la lumière plusieurs fois et observe ce qui arrive aux atomes d’hydrogène.']},
{t:'La substitution en détail',p:[
 'À la lumière, le dichlore remplace un à un les atomes d’hydrogène du méthane. Chaque étape libère une molécule de chlorure d’hydrogène HCl.'],ol:[
 'CH_{4} + Cl_{2} → CH_{3}Cl + HCl : chlorométhane.',
 'CH_{3}Cl + Cl_{2} → CH_{2}Cl_{2} + HCl : dichlorométhane, un solvant.',
 'CH_{2}Cl_{2} + Cl_{2} → CHCl_{3} + HCl : trichlorométhane, ou chloroforme.',
 'CHCl_{3} + Cl_{2} → CCl_{4} + HCl : tétrachlorométhane.',
 'On obtient en général un mélange de ces produits, que l’on sépare ensuite par distillation.']},
{t:'Combustion complète ou incomplète',p:[
 'Avec assez de dioxygène, un alcane brûle complètement en dioxyde de carbone et en eau, avec une flamme bleue, en libérant beaucoup de chaleur : C_{n}H_{2n+2} + {{3n + 1//2}} O_{2} → n CO_{2} + (n + 1) H_{2}O.',
 'Si le dioxygène manque, la combustion est **incomplète** : la flamme devient jaune et fumeuse, et il se forme du carbone, la suie, et du **monoxyde de carbone** CO. Ce gaz est inodore et très toxique : il empêche le sang de transporter l’oxygène. C’est pourquoi on n’utilise jamais un fourneau à charbon ou un réchaud dans une pièce fermée.']},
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
 {q:'L’alcane à 6 atomes de carbone a pour formule :',ok:'C_{6}H_{14}',no:[['C_{6}H_{12}','C’est la formule d’un alcène ou d’un cyclane.'],['C_{6}H_{6}','C’est le benzène.'],['C_{6}H_{16}','2 × 6 + 2 = 14.']],ex:'C_{n}H_{2n+2} avec n = 6.'},
 {q:'Lequel de ces composés est un alcane ?',ok:'C_{8}H_{18}',no:[['C_{4}H_{8}','2 × 4 + 2 = 10, pas 8.'],['C_{2}H_{2}','C’est l’acétylène, un alcyne.'],['C_{6}H_{6}','C’est le benzène.']],ex:'2 × 8 + 2 = 18 : c’est l’octane.'},
 {q:'CH_{3}−CH(CH_{3})−CH_{2}−CH_{3} se nomme :',ok:'2-méthylbutane',no:[['3-méthylbutane','On numérote du côté qui donne le plus petit numéro à la branche.'],['pentane','Le pentane n’a pas de branche : c’est un isomère.'],['2-méthylpropane','La chaîne principale compte 4 carbones.']],ex:'Chaîne de 4 carbones, méthyl sur le carbone 2.'},
 {q:'CH_{3}−CH(C_{2}H_{5})−CH_{2}−CH_{3} se nomme :',p:1,ok:'3-méthylpentane',no:[['2-éthylbutane','La chaîne la plus longue passe par le groupe éthyl : elle compte 5 carbones.'],['3-éthylbutane','La chaîne principale n’est pas celle qui est écrite en ligne.'],['2-méthylpentane','La branche méthyl est sur le carbone 3, quel que soit le sens.']],ex:'Le chemin le plus long : 5 carbones, avec un méthyl au milieu.'},
 {q:'C(CH_{3})_{4} se nomme :',ok:'2,2-diméthylpropane',no:[['tétraméthylméthane','La chaîne la plus longue compte 3 carbones : c’est un propane.'],['2-diméthylpropane','Chaque branche reçoit son propre numéro : 2,2.'],['pentane','C’est un isomère du pentane, pas le pentane linéaire.']],ex:'Chaîne de 3 carbones, deux méthyls sur le carbone 2.'},
 {q:'La combustion complète de 1 mol de propane C_{3}H_{8} consomme :',ok:'5 mol de O_{2}',no:[['3 mol de O_{2}','Il faut aussi brûler l’hydrogène : 4 H_{2}O.'],['10 mol de O_{2}','10 est le nombre d’atomes d’oxygène, soit 5 molécules.'],['7 mol de O_{2}','{{3n + 1//2}} = {{10//2}} = 5.']],ex:'C_{3}H_{8} + 5 O_{2} → 3 CO_{2} + 4 H_{2}O.'},
 {q:'Un fourneau à charbon dans une chambre fermée est dangereux, car la combustion incomplète produit :',p:1,ok:'du monoxyde de carbone, toxique et inodore',no:[['du dioxyde de carbone seulement','Le CO_{2} se forme quand il y a assez de dioxygène.'],['de l’ozone','La combustion ne produit pas d’ozone.'],['du dihydrogène','Le charbon ne libère pas de dihydrogène en brûlant.']],ex:'Sans assez de dioxygène, il se forme du CO, qui empêche le sang de transporter l’oxygène.'},
 {q:'À la lumière, le méthane réagit avec le dichlore. Le premier produit organique formé est :',p:1,ok:'CH_{3}Cl',no:[['CH_{4}Cl_{2}','Le carbone aurait 6 liaisons : un alcane ne fait pas d’addition.'],['CCl_{4}, directement','CCl_{4} n’apparaît qu’après plusieurs substitutions successives.'],['CH_{2}=CH_{2}','La substitution ne crée pas de double liaison.']],ex:'CH_{4} + Cl_{2} → CH_{3}Cl + HCl : un atome Cl remplace un atome H.'},
 {q:'Les alcanes réagissent par substitution, et non par addition, car :',ok:'ils sont saturés',no:[['ils sont gazeux','Les alcanes liquides réagissent de la même façon.'],['ils contiennent de l’oxygène','Ce sont des hydrocarbures : C et H seulement.'],['leur chaîne est trop longue','Même le méthane, à un carbone, ne fait que des substitutions.']],ex:'Chaque carbone a déjà ses 4 liaisons : pour fixer Cl, il faut retirer un H.'},
 {q:'À 20 °C et sous la pression normale, l’octane C_{8}H_{18} est :',ok:'liquide',no:[['gazeux','Seuls les alcanes de 1 à 4 carbones sont gazeux.'],['solide','Les alcanes ne sont solides qu’au-delà d’environ 17 carbones.'],['gazeux ou liquide selon la quantité','L’état dépend de la température et de la pression, pas de la quantité.']],ex:'L’octane est un constituant de l’essence.'},
 {q:'Dans la colonne de distillation du pétrole, les fractions recueillies tout en haut sont :',ok:'les gaz, aux chaînes les plus courtes',no:[['les fiouls lourds','Ils se condensent en bas, où il fait le plus chaud.'],['le gazole','Il sort au milieu de la colonne.'],['les bitumes','Ils restent au fond de la colonne.']],ex:'Plus la chaîne est courte, plus la température d’ébullition est basse.'},
 {q:'Combien d’isomères le pentane C_{5}H_{12} possède-t-il, en se comptant lui-même ?',p:1,ok:'3',no:[['2','Il faut aussi compter le 2,2-diméthylpropane.'],['4','Le « 3-méthylbutane » est en fait le 2-méthylbutane.'],['5','Plier la chaîne ne crée pas de nouvel isomère.']],ex:'Pentane, 2-méthylbutane et 2,2-diméthylpropane.'},
 {q:'Le craquage des fractions lourdes du pétrole sert à :',ok:'casser les grosses molécules pour obtenir de l’essence et des alcènes',no:[['séparer le pétrole en fractions','C’est le rôle de la distillation fractionnée.'],['allonger les chaînes carbonées','On fait l’inverse : on les coupe.'],['enlever le soufre du pétrole','C’est une autre opération, la désulfuration.']],ex:'C_{10}H_{22} → C_{8}H_{18} + C_{2}H_{4} : un alcane plus court et un alcène.'}],
exos:[
 {t:'Brûler du propane',e:'On brûle 2,2 g de propane C_{3}H_{8}. V_{m} = 24 L/mol. L’air contient 21 % de dioxygène en volume.',q:['1. Écrire l’équation de la combustion complète.','2. Calculer le volume de dioxygène nécessaire.','3. En déduire le volume d’air.','4. Calculer les masses de CO_{2} et d’eau formées.'],ind:'n(C_{3}H_{8}) = {{2,2//44}}.',cor:[['C_{3}H_{8} + 5 O_{2} → 3 CO_{2} + 4 H_{2}O','Équilibre C, puis H, puis O.'],['n = 0,05 mol ; n(O_{2}) = 0,25 mol, soit V = 0,25 × 24 = 6 L','Bilan molaire.'],['V_{air} = {{6//0,21}} ≈ 28,6 L','L’air ne contient que 21 % de dioxygène.'],['n(CO_{2}) = 0,15 mol, soit 6,6 g ; n(H_{2}O) = 0,2 mol, soit 3,6 g','Contrôle : 2,2 + 0,25 × 32 = 10,2 g = 6,6 + 3,6.']],pi:'Le volume d’air est presque 5 fois celui du dioxygène : ne confonds pas les deux.'},
 {t:'Les isomères du pentane',e:'On cherche tous les alcanes de formule C_{5}H_{12}.',q:['1. Écrire leurs formules semi-développées.','2. Les nommer.','3. Leurs températures d’ébullition sont 36 °C, 28 °C et 9,5 °C. Laquelle correspond à quel isomère ?'],ind:'Commence par la chaîne de 5, puis de 4 avec une branche, puis de 3 avec deux branches.',cor:[['CH_{3}−CH_{2}−CH_{2}−CH_{2}−CH_{3}','Chaîne linéaire.'],['CH_{3}−CH(CH_{3})−CH_{2}−CH_{3} et C(CH_{3})_{4}','Une branche, puis deux branches sur le même carbone.'],['Pentane, 2-méthylbutane, 2,2-diméthylpropane','Chaîne la plus longue, plus petits numéros.'],['Pentane 36 °C, 2-méthylbutane 28 °C, 2,2-diméthylpropane 9,5 °C','Plus la molécule est ramifiée, plus elle est compacte, et plus elle bout bas.']],pi:'CH_{3}−CH_{2}−CH(CH_{3})−CH_{3} n’est pas un nouvel isomère : lu dans l’autre sens, c’est le 2-méthylbutane.'},
 {t:'Identifier un alcane',e:'Un alcane A a une masse molaire de 72 g/mol. Sa réaction avec le dichlore, à la lumière, ne donne qu’un seul dérivé monochloré.',q:['1. Trouver sa formule brute.','2. Écrire les isomères possibles.','3. Identifier A.','4. Écrire l’équation de la monochloration.'],ind:'Tous les atomes d’hydrogène de A doivent être équivalents.',cor:[['14n + 2 = 72, donc n = 5 : C_{5}H_{12}','M(C_{n}H_{2n+2}) = 12n + 2n + 2.'],['Pentane, 2-méthylbutane, 2,2-diméthylpropane','Les trois isomères.'],['Seul le 2,2-diméthylpropane a ses 12 H équivalents, sur 4 CH_{3} identiques : c’est A','Le pentane donne 3 dérivés monochlorés, le 2-méthylbutane 4.'],['C(CH_{3})_{4} + Cl_{2} → (CH_{3})_{3}C−CH_{2}Cl + HCl','Substitution d’un H par Cl.']],pi:'Un seul dérivé monochloré signifie que tous les H sont équivalents, pas que la molécule est linéaire.'}]
},
insa:{
idee:'Les alcènes et les alcynes ont une liaison double ou triple entre deux carbones. Cette liaison multiple est une **porte ouverte** : elle peut s’ouvrir pour accrocher de nouveaux atomes.',
blocs:[
{t:'Moins d’hydrogènes',p:[
 'L’éthylène CH_{2}=CH_{2} a 2 H de moins que l’éthane : la double liaison occupe deux liaisons de chaque carbone, il reste moins de place pour les H. Alcènes : C_{n}H_{2n}. Alcynes, avec une triple liaison : C_{n}H_{2n−2}, comme l’acétylène HC≡CH des soudeurs.',
 'L’éthylène est aussi une hormone végétale : c’est lui qui fait mûrir les mangues et les bananes. Une mangue mûre posée près de mangues vertes accélère leur mûrissement.']},
{t:'Nommer alcènes et alcynes',ol:[
 'Chercher la chaîne la plus longue qui contient la double ou la triple liaison.',
 'La numéroter pour donner le plus petit numéro au premier carbone de la liaison multiple.',
 'Remplacer la terminaison -ane par -ène pour un alcène, -yne pour un alcyne, avec le numéro : but-1-ène, but-2-ène, pent-2-yne.',
 'Nommer les branches comme pour les alcanes : CH_{2}=C(CH_{3})−CH_{3} est le 2-méthylpropène.']},
{t:'La forme des molécules',p:[
 'Les deux carbones d’une double liaison et les quatre atomes qui leur sont liés sont dans un même plan, avec des angles d’environ 120° : la molécule d’éthylène est **plane**.',
 'Autour d’une triple liaison, tout est aligné : l’acétylène H−C≡C−H est **linéaire**. Ces molécules insaturées brûlent aussi : la flamme du chalumeau oxyacétylénique, qui brûle l’acétylène dans le dioxygène pur, dépasse 3 000 °C et sert à souder les métaux.']},
{t:'Manipule : l’addition',w:'addition',p:[
 'Choisis un alcène et un réactif, puis lance l’addition. Regarde la double liaison : l’une de ses deux liaisons s’ouvre et sert à fixer les deux nouveaux atomes.']},
{t:'Les quatre additions à connaître',ol:[
 'Hydrogénation, avec un catalyseur comme le nickel : CH_{2}=CH_{2} + H_{2} → CH_{3}−CH_{3}.',
 'Halogénation : CH_{2}=CH_{2} + Br_{2} → CH_{2}Br−CH_{2}Br. L’eau de brome, orangée, se décolore : c’est le test des doubles liaisons.',
 'Hydratation, en milieu acide : CH_{2}=CH_{2} + H_{2}O → CH_{3}−CH_{2}OH. C’est ainsi qu’on fabrique de l’éthanol.',
 'Avec le chlorure d’hydrogène : CH_{2}=CH_{2} + HCl → CH_{3}−CH_{2}Cl.',
 'Un alcyne peut faire deux additions de suite : HC≡CH + H_{2} → CH_{2}=CH_{2}, puis CH_{2}=CH_{2} + H_{2} → CH_{3}−CH_{3}. Avec HCl, l’acétylène donne le chlorure de vinyle CH_{2}=CHCl, d’où l’on tire le PVC.']},
{t:'Pourquoi l’addition, et la règle de Markovnikov',ol:[
 'Une double liaison est faite d’une liaison solide et d’une liaison plus fragile. C’est la fragile qui casse : chacun des deux carbones gagne une place libre.',
 'Avec H_{2}, Cl_{2}, HCl ou H_{2}O, chaque morceau du réactif prend une place : c’est une **addition**. Rien ne part, et le produit est saturé.',
 'Si l’alcène n’est pas symétrique, comme le propène, l’hydrogène se fixe surtout sur le carbone de la double liaison qui porte déjà le plus d’hydrogènes : c’est la **règle de Markovnikov**.']},
{t:'Markovnikov sur un exemple',p:[
 'Le propène CH_{2}=CH−CH_{3} réagit avec le chlorure d’hydrogène. Deux produits sont possibles : CH_{3}−CHCl−CH_{3}, le 2-chloropropane, ou CH_{2}Cl−CH_{2}−CH_{3}, le 1-chloropropane.',
 'Le carbone CH_{2} de la double liaison porte deux hydrogènes, le carbone CH n’en porte qu’un. D’après la règle de Markovnikov, l’hydrogène de HCl se fixe surtout sur CH_{2}, et le chlore sur CH : on obtient surtout le 2-chloropropane. Avec un alcène symétrique, comme le but-2-ène, la question ne se pose pas : les deux côtés donnent le même produit.']},
{t:'Z ou E : la double liaison ne tourne pas',fig:'ze',p:[
 'Autour d’une liaison simple, les atomes tournent librement. Autour d’une double liaison, c’est impossible : la molécule est bloquée. Dans le but-2-ène, les deux CH_{3} peuvent être du même côté (**Z**) ou de part et d’autre (**E**) : ce sont deux molécules différentes.',
 'Cette isomérie n’existe que si chaque carbone de la double liaison porte deux groupes différents. Le but-1-ène CH_{2}=CH−CH_{2}−CH_{3} n’en a pas : son premier carbone porte deux H.']},
{t:'Manipule : du gaz au plastique',w:'polymere',p:[
 'Les sachets plastiques et les bidons sont en **polyéthylène** : des milliers de molécules d’éthylène accrochées les unes aux autres par addition. C’est une **polymérisation**.']},
{t:'Les polymères de tous les jours',ol:[
 'Polyéthylène, à partir de l’éthylène CH_{2}=CH_{2} : sachets, bidons, films.',
 'Polypropylène, à partir du propène CH_{2}=CH−CH_{3} : chaises de jardin, bassines. Son motif est −CH_{2}−CH(CH_{3})−.',
 'PVC, à partir du chlorure de vinyle CH_{2}=CHCl : tuyaux, gaines électriques.',
 'Polystyrène, à partir du styrène : emballages, gobelets.',
 'Le **degré de polymérisation** n est le nombre de motifs : n = {{M_{polymère}//M_{motif}}}. Un polyéthylène de 56 000 g/mol contient {{56 000//28}} = 2 000 motifs.',
 'Ces polymères mettent des siècles à se dégrader dans la nature : c’est pourquoi le Sénégal a interdit les sachets plastiques fins.']}],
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
 {q:'L’alcène à 4 atomes de carbone a pour formule :',ok:'C_{4}H_{8}',no:[['C_{4}H_{10}','C’est le butane, un alcane.'],['C_{4}H_{6}','C’est la formule d’un alcyne.'],['C_{4}H_{4}','2 × 4 = 8.']],ex:'C_{n}H_{2n} avec n = 4.'},
 {q:'CH_{3}−CH=CH−CH_{3} se nomme :',ok:'but-2-ène',no:[['but-1-ène','La double liaison part du carbone 2.'],['butane','La molécule contient une double liaison.'],['but-3-ène','On numérote pour donner le plus petit numéro à la double liaison.']],ex:'Chaîne de 4 carbones, double liaison entre C2 et C3.'},
 {q:'CH_{3}−CH_{2}−CH=CH_{2} se nomme :',p:1,ok:'but-1-ène',no:[['but-3-ène','On numérote du côté le plus proche de la double liaison.'],['but-2-ène','La double liaison est au bout de la chaîne.'],['butane','La molécule contient une double liaison.']],ex:'En numérotant depuis la droite, la double liaison part du carbone 1.'},
 {q:'L’éthylène réagit avec le dihydrogène, avec un catalyseur. On obtient :',ok:'de l’éthane',no:[['du méthane','On ne casse pas la chaîne : on ajoute deux H.'],['de l’éthanol','Il faudrait ajouter de l’eau, pas du dihydrogène.'],['de l’acétylène','L’acétylène a moins d’hydrogènes, pas plus.']],ex:'CH_{2}=CH_{2} + H_{2} → CH_{3}−CH_{3}.'},
 {q:'L’hex-1-ène et le cyclohexane ont la même formule C_{6}H_{12}. Pour les distinguer, on utilise :',p:1,ok:'l’eau de brome, que seul l’alcène décolore',no:[['leur formule brute','Elle est la même.'],['la combustion, qui donne CO_{2} et eau','Les deux donnent les mêmes produits.'],['l’eau de chaux','Elle détecte le CO_{2}, pas une double liaison.']],ex:'Le dibrome s’additionne sur la double liaison ; le cyclohexane, saturé, ne réagit pas.'},
 {q:'Le propène CH_{2}=CH−CH_{3} réagit avec HCl. On obtient surtout :',ok:'le 2-chloropropane',no:[['le 1-chloropropane','Markovnikov : H se fixe sur le carbone le plus hydrogéné, CH_{2}.'],['le 1,2-dichloropropane','Ce serait le produit avec Cl_{2}, pas avec HCl.'],['du propane','Il faudrait du dihydrogène.']],ex:'H sur CH_{2}, Cl sur le CH du milieu : CH_{3}−CHCl−CH_{3}.'},
 {q:'Lequel de ces alcènes présente l’isomérie Z/E ?',p:1,ok:'le but-2-ène',no:[['le propène','Son carbone CH_{2} porte deux H identiques.'],['le but-1-ène','Son premier carbone porte deux H.'],['le 2-méthylpropène','Son carbone 2 porte deux groupes CH_{3} identiques.']],ex:'Chaque carbone de la double liaison du but-2-ène porte un H et un CH_{3}.'},
 {q:'Dans le (Z)-but-2-ène, les deux groupes CH_{3} sont :',ok:'du même côté de la double liaison',no:[['de part et d’autre de la double liaison','C’est l’isomère E.'],['sur le même atome de carbone','Chaque carbone de C=C porte un CH_{3}.'],['libres de tourner autour de la double liaison','La double liaison bloque la rotation.']],ex:'Z, de l’allemand zusammen, ensemble ; E, de entgegen, opposés.'},
 {q:'Le polypropylène est fabriqué à partir du propène CH_{2}=CH−CH_{3}. Son motif est :',ok:'−CH_{2}−CH(CH_{3})−',no:[['−CH_{2}−CH_{2}−CH_{2}−','Seuls les deux carbones de la double liaison entrent dans la chaîne ; CH_{3} reste une branche.'],['−CH=CH−CH_{3}','La double liaison s’ouvre lors de la polymérisation.'],['−CH_{3}−CH_{3}−','Un carbone de CH_{3} ne peut pas faire deux liaisons de plus.']],ex:'Chaque double liaison s’ouvre pour accrocher le monomère à ses voisins.'},
 {q:'Un polyéthylène a une masse molaire de 56 000 g/mol. Le motif −CH_{2}−CH_{2}− pèse 28 g/mol. Son degré de polymérisation vaut :',ok:'2 000',no:[['1,57 × 10^{6}','n = {{M//M_{motif}}} : on divise.'],['0,000 5','On divise M par la masse du motif, pas l’inverse.'],['56 000','C’est la masse molaire, pas le nombre de motifs.']],ex:'n = {{56 000//28}} = 2 000 motifs.'},
 {q:'Pour transformer entièrement 1 mol d’éthyne HC≡CH en éthane, il faut :',ok:'2 mol de H_{2}',no:[['1 mol de H_{2}','1 mol ne donne que de l’éthylène : il reste une double liaison.'],['3 mol de H_{2}','L’éthane C_{2}H_{6} a 4 H de plus que l’éthyne : 2 H_{2}.'],['4 mol de H_{2}','Il manque 4 atomes H, soit 2 molécules de H_{2}.']],ex:'HC≡CH + 2 H_{2} → CH_{3}−CH_{3}.'},
 {q:'La molécule d’éthylène est :',ok:'plane, avec des angles d’environ 120°',no:[['tétraédrique, avec des angles de 109,5°','C’est la forme des carbones des alcanes.'],['linéaire','C’est la forme de l’acétylène.'],['pyramidale','C’est la forme de l’ammoniac.']],ex:'Les 6 atomes de CH_{2}=CH_{2} sont dans un même plan.'},
 {q:'Des mangues vertes mûrissent plus vite dans un sac avec une mangue mûre, car celle-ci libère :',ok:'de l’éthylène',no:[['du méthane','Le méthane ne joue aucun rôle dans le mûrissement.'],['du dioxyde de carbone seulement','Le CO_{2} ralentit plutôt le mûrissement.'],['du dichlore','Les fruits ne produisent pas de dichlore.']],ex:'L’éthylène est une hormone végétale qui déclenche le mûrissement.'}],
exos:[
 {t:'Les alcènes C_{4}H_{8}',e:'On cherche tous les alcènes de formule C_{4}H_{8}.',q:['1. Écrire leurs formules semi-développées et les nommer.','2. Lequel présente l’isomérie Z/E ? Dessiner les deux isomères.','3. Pourquoi le cyclobutane, lui aussi C_{4}H_{8}, n’est-il pas un alcène ?'],ind:'Chaîne de 4 avec la double liaison en 1 ou en 2, puis chaîne de 3 avec une branche.',cor:[['CH_{2}=CH−CH_{2}−CH_{3} : but-1-ène','Double liaison au bout.'],['CH_{3}−CH=CH−CH_{3} : but-2-ène','Double liaison au milieu.'],['CH_{2}=C(CH_{3})−CH_{3} : 2-méthylpropène','Chaîne de 3 avec une branche.'],['Le but-2-ène : (Z), les deux CH_{3} du même côté ; (E), de part et d’autre','Chaque carbone de C=C porte H et CH_{3}.'],['Le cyclobutane n’a que des liaisons simples, avec une chaîne fermée','Même formule brute, pas de double liaison.']],pi:'Le but-1-ène et le 2-méthylpropène n’ont pas d’isomères Z/E : un de leurs carbones porte deux groupes identiques.'},
 {t:'Additions sur l’éthylène',e:'On dispose de 5,6 g d’éthylène C_{2}H_{4}. V_{m} = 24 L/mol.',q:['1. Écrire l’équation de l’hydrogénation et calculer le volume de H_{2} nécessaire.','2. Quelle masse d’éthane obtient-on ?','3. Avec la même quantité d’éthylène, on fait une hydratation. Écrire l’équation et calculer la masse d’éthanol obtenue.'],ind:'n(C_{2}H_{4}) = {{5,6//28}}.',cor:[['CH_{2}=CH_{2} + H_{2} → CH_{3}−CH_{3}','Addition de H_{2}.'],['n = 0,2 mol, donc n(H_{2}) = 0,2 mol, soit 0,2 × 24 = 4,8 L','Coefficients 1 et 1.'],['m(C_{2}H_{6}) = 0,2 × 30 = 6 g','M(C_{2}H_{6}) = 30 g/mol.'],['CH_{2}=CH_{2} + H_{2}O → CH_{3}−CH_{2}OH, m = 0,2 × 46 = 9,2 g','Addition d’eau, en milieu acide.']],pi:'Une addition ne libère aucun autre produit : toute la masse des réactifs se retrouve dans le produit.'},
 {t:'Identifier un alcène',e:'Un alcène A a une masse molaire de 56 g/mol. Il présente l’isomérie Z/E. Son hydratation donne surtout du butan-2-ol CH_{3}−CH(OH)−CH_{2}−CH_{3}.',q:['1. Trouver sa formule brute.','2. Identifier A.','3. Quelle masse de dibrome (M = 160 g/mol) 5,6 g de A peuvent-ils fixer ?'],ind:'M(C_{n}H_{2n}) = 14n.',cor:[['14n = 56, donc n = 4 : C_{4}H_{8}','Alcène à 4 carbones.'],['Le but-1-ène et le but-2-ène donnent tous deux surtout du butan-2-ol','Markovnikov pour le but-1-ène.'],['Seul le but-2-ène présente l’isomérie Z/E : A est le but-2-ène','Le but-1-ène porte deux H sur son premier carbone.'],['n(A) = {{5,6//56}} = 0,1 mol, il fixe 0,1 mol de Br_{2}, soit 16 g','Une double liaison fixe une molécule de Br_{2}.']],pi:'L’hydratation seule ne suffit pas à conclure : deux alcènes donnent le même alcool.'}]
},
benz:{
idee:'Le benzène est un hexagone parfait de six carbones. Ses électrons sont partagés par tout le cycle, ce qui le rend si stable qu’il préfère **remplacer** ses hydrogènes plutôt que d’ouvrir ses liaisons.',
blocs:[
{t:'Le rêve de Kekulé',p:[
 'En 1865, le chimiste Kekulé cherchait comment six carbones et six hydrogènes pouvaient former une molécule. Il raconte avoir rêvé d’un serpent qui se mord la queue : un **cycle** ! Le benzène est un hexagone plan dont chaque carbone porte un H.']},
{t:'La molécule en chiffres',p:[
 'Les six atomes de carbone et les six atomes d’hydrogène sont dans un même plan, avec des angles de 120°. Toutes les liaisons carbone-carbone mesurent 140 pm, entre la liaison simple (154 pm) et la liaison double (134 pm) : elles sont toutes identiques.',
 'Le benzène est un liquide incolore, d’odeur caractéristique, qui bout à 80 °C. Il est insoluble dans l’eau et moins dense qu’elle. Il contient 92 % de carbone en masse : il brûle avec une flamme très fumeuse. Sa combustion complète s’écrit 2 C_{6}H_{6} + 15 O_{2} → 12 CO_{2} + 6 H_{2}O.']},
{t:'La combustion du benzène',p:[
 'Le benzène brûle dans le dioxygène : C_{6}H_{6} + {{15//2}} O_{2} → 6 CO_{2} + 3 H_{2}O. Dans l’air, sa flamme est jaune et très **fumeuse** : la molécule contient beaucoup de carbone pour peu d’hydrogène, et une partie du carbone ne brûle pas. Il se dépose de la suie, du carbone pur.',
 'Comparaison : l’hexane C_{6}H_{14} a 14 H pour 6 C et brûle avec une flamme bien plus claire. Une flamme très fumeuse est un indice d’un composé riche en carbone, comme les composés aromatiques.']},
{t:'Manipule : la molécule et ses réactions',w:'benzene',p:[
 'Commence par « La molécule » : regarde les doubles liaisons hésiter entre deux positions. Puis lance les réactions et compare ce qui arrive au cercle.']},
{t:'Pourquoi le benzène est si stable',ol:[
 'Si le benzène avait trois doubles liaisons fixes, il aurait trois liaisons courtes et trois longues. Les mesures montrent six liaisons **identiques**.',
 'Les électrons des « doubles liaisons » ne sont pas sur des liaisons précises : ils sont **délocalisés** sur tout le cycle. On dessine un cercle dans l’hexagone.',
 'Ce partage stabilise beaucoup la molécule. Une addition casserait le cercle : le benzène la refuse autant que possible et préfère la **substitution**, qui garde le cycle intact.']},
{t:'Les substitutions à connaître',ol:[
 'Halogénation, avec un catalyseur comme FeCl_{3} ou AlCl_{3}, à l’obscurité : C_{6}H_{6} + Cl_{2} → C_{6}H_{5}Cl + HCl. Avec Br_{2}, on obtient de même le bromobenzène.',
 'Nitration, avec un mélange d’acides nitrique et sulfurique concentrés : C_{6}H_{6} + HNO_{3} → C_{6}H_{5}NO_{2} + H_{2}O. Le nitrobenzène sert à fabriquer des colorants.',
 'Alkylation, avec un chloroalcane et AlCl_{3} : C_{6}H_{6} + CH_{3}Cl → C_{6}H_{5}−CH_{3} + HCl. On obtient le toluène.',
 'Une seconde substitution peut se faire en trois positions par rapport à la première : voisine (ortho, 1,2), séparée par un carbone (méta, 1,3) ou opposée (para, 1,4). Il existe donc trois dichlorobenzènes.']},
{t:'Les additions, plus difficiles',p:[
 'L’addition détruit la délocalisation du cycle : elle demande des conditions sévères. Avec du dihydrogène, du nickel, à chaud et sous pression : C_{6}H_{6} + 3 H_{2} → C_{6}H_{12}, le cyclohexane.',
 'Avec du dichlore, sous lumière ultraviolette et sans catalyseur : C_{6}H_{6} + 3 Cl_{2} → C_{6}H_{6}Cl_{6}. Ce produit, l’hexachlorocyclohexane, a été utilisé comme insecticide avant d’être interdit. Le même réactif, Cl_{2}, donne donc une substitution ou une addition selon les conditions : il faut toujours les lire dans l’énoncé.']},
{t:'Calculer avec une réaction du benzène',ol:[
 'On nitre 39 g de benzène. M(C_{6}H_{6}) = 78 g/mol, donc n = {{39//78}} = 0,5 mol.',
 'L’équation C_{6}H_{6} + HNO_{3} → C_{6}H_{5}NO_{2} + H_{2}O montre qu’une mole de benzène donne une mole de nitrobenzène : on attend 0,5 mol.',
 'M(C_{6}H_{5}NO_{2}) = 72 + 5 + 14 + 32 = 123 g/mol. Masse attendue : 0,5 × 123 = 61,5 g.',
 'On n’en récupère que 49,2 g. Le **rendement** vaut {{49,2//61,5}} = 0,80, soit 80 %.',
 'Hydrogénation de ces 0,5 mol : il faut 3 × 0,5 = 1,5 mol de H_{2}, soit 1,5 × 24 = 36 L si le volume molaire vaut 24 L/mol.']},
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
 {q:'La formule brute du benzène est :',ok:'C_{6}H_{6}',no:[['C_{6}H_{12}','C’est le cyclohexane, obtenu par addition de 3 H_{2}.'],['C_{6}H_{14}','C’est l’hexane, un alcane.'],['C_{6}H_{10}','Le benzène a un H par carbone : 6 H.']],ex:'Un hexagone de 6 carbones, chacun portant un H.'},
 {q:'Dans le benzène, les six liaisons carbone-carbone sont :',p:1,ok:'toutes identiques',no:[['trois simples et trois doubles, alternées','Les mesures donnent six longueurs égales : les électrons sont délocalisés.'],['toutes simples','Il faudrait 12 H pour que chaque carbone ait 4 liaisons.'],['toutes doubles','Chaque carbone aurait 5 liaisons.']],ex:'Leur longueur, 140 pm, est intermédiaire entre une liaison simple et une liaison double.'},
 {q:'La molécule de benzène est :',ok:'plane, avec des angles de 120°',no:[['tétraédrique','Ses carbones ne sont pas tétraédriques : chacun n’a que trois voisins.'],['linéaire','C’est un cycle de six atomes.'],['en forme de chaise','C’est la forme du cyclohexane, saturé.']],ex:'Les 12 atomes sont dans un même plan.'},
 {q:'Le benzène réagit avec le dichlore en présence de FeCl_{3}, à l’obscurité. On obtient :',ok:'C_{6}H_{5}Cl et HCl',no:[['C_{6}H_{6}Cl_{2}','Ce serait une addition : le benzène préfère la substitution.'],['C_{6}H_{6}Cl_{6}','Cette addition se fait à la lumière, sans catalyseur.'],['C_{6}H_{12}','C’est le produit de l’hydrogénation.']],ex:'Substitution : un Cl remplace un H, le cycle reste intact.'},
 {q:'La nitration du benzène se fait avec :',ok:'un mélange d’acide nitrique et d’acide sulfurique concentrés',no:[['du dichlore à la lumière','C’est une chloration.'],['du dihydrogène et du nickel','C’est une hydrogénation.'],['de l’eau de brome','Le benzène ne la décolore pas dans les conditions ordinaires.']],ex:'C_{6}H_{6} + HNO_{3} → C_{6}H_{5}NO_{2} + H_{2}O, H_{2}SO_{4} servant de catalyseur.'},
 {q:'Pour transformer 1 mol de benzène en cyclohexane, il faut :',ok:'3 mol de H_{2}',no:[['1 mol de H_{2}','C_{6}H_{12} a 6 H de plus que C_{6}H_{6}.'],['6 mol de H_{2}','6 atomes H, soit 3 molécules H_{2}.'],['2 mol de H_{2}','Il manque 6 H, soit 3 H_{2}.']],ex:'C_{6}H_{6} + 3 H_{2} → C_{6}H_{12}, avec du nickel, à chaud et sous pression.'},
 {q:'Sous une lumière ultraviolette, sans catalyseur, le benzène réagit avec le dichlore. On obtient :',p:1,ok:'C_{6}H_{6}Cl_{6}, par addition',no:[['C_{6}H_{5}Cl, par substitution','La substitution demande un catalyseur comme FeCl_{3}, à l’obscurité.'],['C_{6}H_{12}','Le dichlore n’apporte pas d’hydrogène.'],['rien : le benzène ne réagit jamais par addition','L’addition est difficile, mais possible dans ces conditions.']],ex:'C_{6}H_{6} + 3 Cl_{2} → C_{6}H_{6}Cl_{6} : ce sont les conditions qui décident.'},
 {q:'Malgré sa formule très insaturée, le benzène ne décolore pas l’eau de brome dans les conditions ordinaires, car :',ok:'son cycle délocalisé est très stable',no:[['il ne contient pas de carbone','Il contient 6 atomes de carbone.'],['il est saturé','Il a moins d’H que le cyclohexane : il n’est pas saturé.'],['le brome ne réagit avec aucun hydrocarbure','Le brome réagit avec les alcènes.']],ex:'Une addition détruirait la délocalisation : le benzène l’évite.'},
 {q:'Combien existe-t-il de dichlorobenzènes C_{6}H_{4}Cl_{2} ?',ok:'3',no:[['2','Les deux Cl peuvent être voisins, séparés par un carbone, ou opposés.'],['4','Les autres positions reviennent aux trois premières.'],['6','Le cycle est symétrique : beaucoup de positions sont équivalentes.']],ex:'Les positions 1,2, 1,3 et 1,4, appelées ortho, méta et para.'},
 {q:'Le pourcentage massique de carbone dans le benzène (M = 78 g/mol) vaut :',ok:'92,3 %',no:[['50 %','On compare des masses, pas des nombres d’atomes.'],['85,7 %','C’est la valeur pour CH_{2}, pas pour CH.'],['7,7 %','7,7 % est la part de l’hydrogène.']],ex:'%C = {{6 × 12//78}} × 100 ≈ 92,3 %.'},
 {q:'3,9 g de benzène (M = 78 g/mol) peuvent donner au maximum, par monochloration (C_{6}H_{5}Cl : 112,5 g/mol) :',p:1,ok:'5,6 g de chlorobenzène',no:[['3,9 g de chlorobenzène','On remplace H par Cl : la masse d’une molécule augmente.'],['11,3 g de chlorobenzène','n(C_{6}H_{6}) = 0,05 mol, et non 0,1 mol.'],['1,8 g de chlorobenzène','1,8 g est la masse de chlore fixée.']],ex:'n = {{3,9//78}} = 0,05 mol, m = 0,05 × 112,5 ≈ 5,6 g.'},
 {q:'Au laboratoire du lycée, on ne manipule pas le benzène, car :',ok:'il est toxique et cancérogène',no:[['il est explosif au contact de l’air','Il est inflammable, mais c’est sa toxicité qui l’interdit.'],['il est solide à température ambiante','Il est liquide : il bout à 80 °C.'],['il est trop cher','C’est sa toxicité qui le fait remplacer, par le toluène par exemple.']],ex:'Même ses vapeurs sont dangereuses à long terme.'},
 {q:'Le benzène brûle avec une flamme très fumeuse, car :',ok:'il est très riche en carbone',no:[['il ne contient pas d’hydrogène','Il contient 6 atomes d’hydrogène.'],['il ne brûle pas dans le dioxygène','Il brûle, mais souvent de façon incomplète.'],['il produit du chlore en brûlant','Il ne contient pas de chlore.']],ex:'Avec 92 % de carbone, une partie ne brûle pas complètement et forme de la suie.'}],
exos:[
 {t:'La nitration',e:'On fait réagir 7,8 g de benzène avec de l’acide nitrique en excès, en présence d’acide sulfurique. On obtient 9,84 g de nitrobenzène. C = 12, H = 1, N = 14, O = 16 g/mol.',q:['1. Écrire l’équation de la réaction. De quel type est-elle ?','2. Calculer la masse de nitrobenzène attendue.','3. Calculer le rendement.'],ind:'Le rendement compare la masse obtenue à la masse maximale.',cor:[['C_{6}H_{6} + HNO_{3} → C_{6}H_{5}NO_{2} + H_{2}O : substitution','Le groupe NO_{2} remplace un H.'],['n(C_{6}H_{6}) = {{7,8//78}} = 0,1 mol, donc au plus 0,1 mol de nitrobenzène','L’acide nitrique est en excès : le benzène est limitant.'],['M(C_{6}H_{5}NO_{2}) = 123 g/mol, m_{max} = 12,3 g','72 + 5 + 14 + 32 = 123.'],['η = {{9,84//12,3}} = 0,80, soit 80 %','Une partie du produit est perdue pendant la purification.']],pi:'Le rendement se calcule avec la masse de produit, pas avec la masse de benzène.'},
 {t:'Un hydrocarbure aromatique',e:'Un hydrocarbure aromatique a une densité de vapeur de 3,17 et contient 91,3 % de carbone.',q:['1. Calculer sa masse molaire.','2. Trouver sa formule brute.','3. Il contient un noyau benzénique. Écrire sa formule semi-développée et le nommer.','4. Combien de dérivés monochlorés obtient-on par substitution sur le cycle ?'],ind:'M = 29 d.',cor:[['M = 29 × 3,17 ≈ 92 g/mol','Densité par rapport à l’air.'],['12x = 0,913 × 92 ≈ 84, donc x = 7 ; y = 92 − 84 = 8 : C_{7}H_{8}','{{12x//%C}} = {{M//100}}.'],['C_{6}H_{5}−CH_{3} : le toluène','Un cycle C_{6}H_{5} et un groupe CH_{3}.'],['3 dérivés : le Cl est en position ortho, méta ou para par rapport au CH_{3}','Positions 2, 3 ou 4 du cycle.']],pi:'Ne compte pas les positions 2 et 6 comme différentes : elles sont symétriques par rapport au CH_{3}.'},
 {t:'Substitution ou addition ?',e:'On fait trois expériences avec 0,1 mol de benzène : (a) avec du dichlore et FeCl_{3}, à l’obscurité ; (b) avec du dichlore, sous lumière ultraviolette ; (c) avec du dihydrogène, du nickel, à chaud et sous pression. V_{m} = 24 L/mol, Cl = 35,5 g/mol.',q:['1. Écrire les trois équations et préciser le type de chaque réaction.','2. Dans (b), quel volume de dichlore est consommé ?','3. Dans (b), quelle masse de produit obtient-on ?'],ind:'Les conditions décident entre substitution et addition.',cor:[['(a) C_{6}H_{6} + Cl_{2} → C_{6}H_{5}Cl + HCl : substitution','Le cycle reste intact.'],['(b) C_{6}H_{6} + 3 Cl_{2} → C_{6}H_{6}Cl_{6} : addition','La délocalisation est détruite.'],['(c) C_{6}H_{6} + 3 H_{2} → C_{6}H_{12} : addition','On obtient le cyclohexane.'],['(b) n(Cl_{2}) = 0,3 mol, soit 0,3 × 24 = 7,2 L','Trois Cl_{2} par molécule de benzène.'],['M(C_{6}H_{6}Cl_{6}) = 72 + 6 + 213 = 291 g/mol, m = 29,1 g','0,1 mol de produit.']],pi:'Dans l’addition (b), il ne se forme pas de HCl : tous les atomes de chlore restent sur le cycle.'}]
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
{t:'Nommer pas à pas',ol:[
 'Chercher la chaîne la plus longue qui contient le carbone du groupe caractéristique.',
 'Alcools et cétones : numéroter pour donner le plus petit numéro à ce carbone. Propan-2-ol CH_{3}−CH(OH)−CH_{3}, butan-2-one CH_{3}−CO−CH_{2}−CH_{3}.',
 'Aldéhydes et acides : le carbone du groupe est toujours le carbone 1, on ne l’indique pas. 2-méthylpropanal (CH_{3})_{2}CH−CHO, acide propanoïque CH_{3}−CH_{2}−COOH.',
 'Esters R−COO−R′ : la partie R−CO, qui vient de l’acide, donne « …oate » ; la partie R′, qui vient de l’alcool, donne « …yle ». CH_{3}−COO−CH_{2}−CH_{3} est l’éthanoate d’éthyle.']},
{t:'La classe d’un alcool',fig:'classe',p:[
 'On regarde le carbone qui porte le groupe OH et on compte ses voisins carbones : un seul, l’alcool est **primaire** ; deux, **secondaire** ; trois, **tertiaire**.',
 'La classe décide de ce que donne l’oxydation : un alcool primaire donne un aldéhyde, puis un acide ; un secondaire donne une cétone ; un tertiaire ne s’oxyde pas.']},
{t:'L’oxydation ménagée des alcools',p:[
 'Une oxydation **ménagée** garde la chaîne carbonée intacte, contrairement à une combustion. On utilise le permanganate de potassium acidifié, violet, qui se décolore, ou le dichromate de potassium, orange, qui devient vert.'],ol:[
 'Alcool primaire : CH_{3}−CH_{2}OH donne l’éthanal CH_{3}−CHO, puis, si l’oxydant est en excès, l’acide éthanoïque CH_{3}−COOH.',
 'Alcool secondaire : CH_{3}−CH(OH)−CH_{3} donne la propanone CH_{3}−CO−CH_{3}, et l’oxydation s’arrête là.',
 'Alcool tertiaire : son carbone fonctionnel ne porte pas d’hydrogène, l’oxydation ménagée est impossible. Le permanganate reste violet.',
 'Dans la vie courante : le vin qui tourne au vinaigre est l’éthanol oxydé en acide éthanoïque par des bactéries. Certains alcootests utilisent le dichromate, qui vire au vert en présence d’éthanol.']},
{t:'Manipule : identifie le flacon',w:'tests',p:[
 'Le chimiste reconnaît une famille grâce à des **tests** : un réactif qui change de couleur, ou forme un précipité, avec elle seulement. Fais les trois tests sur chaque flacon.']},
{t:'Pourquoi deux tests pour C=O',ol:[
 'La **2,4-DNPH** réagit avec le groupe C=O des aldéhydes et des cétones : précipité jaune orangé.',
 'La **liqueur de Fehling**, bleue, contient des ions Cu^{2+}. Un aldéhyde, facile à oxyder, leur cède des électrons : à chaud, il se forme un précipité rouge brique. Une cétone ne s’oxyde pas : la liqueur reste bleue.',
 'Donc : DNPH positive et Fehling positive, c’est un aldéhyde ; DNPH positive et Fehling négative, c’est une cétone.']},
{t:'Les acides carboxyliques',p:[
 'Le groupe −COOH rend la molécule acide : en solution, elle libère des ions H_{3}O^{+}. Une solution d’acide carboxylique a un pH inférieur à 7, colore le BBT en jaune et réagit avec les bases.',
 'L’acide éthanoïque CH_{3}−COOH donne au vinaigre son goût, à environ 6 à 8 % en masse. L’acide méthanoïque H−COOH est celui que les fourmis injectent en piquant. L’acide citrique du citron et l’acide lactique du lait caillé sont aussi des acides carboxyliques.']},
{t:'Manipule : fabrique un ester',w:'ester',p:[
 'Un acide et un alcool, chauffés avec quelques gouttes d’acide sulfurique, donnent un ester et de l’eau : c’est l’**estérification**. Les esters sont souvent très parfumés : l’éthanoate de pentyle sent la banane.']},
{t:'Estérification et hydrolyse',p:[
 'L’estérification s’écrit R−COOH + R′−OH ⇌ R−COO−R′ + H_{2}O. Elle est **lente** : il faut chauffer et ajouter un catalyseur, l’acide sulfurique. Elle est **limitée** : avec des quantités égales d’acide et d’alcool primaire, la réaction s’arrête quand 67 % de l’acide a réagi. Le catalyseur fait arriver plus vite à cet équilibre, mais ne le déplace pas.',
 'La réaction inverse, l’**hydrolyse** de l’ester par l’eau, est elle aussi lente et limitée. Avec de la soude à chaud, l’hydrolyse devient totale : c’est la **saponification**, qui transforme les huiles et les graisses, comme le beurre de karité, en savon.']}],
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
 {q:'CH_{3}−CH_{2}−CHO se nomme :',p:1,ok:'propanal',no:[['éthanal','Le carbone du groupe CHO compte dans la chaîne : 3 carbones.'],['propanone','Le groupe C=O est au bout de la chaîne : c’est un aldéhyde, pas une cétone.'],['propan-1-ol','Il n’y a pas de groupe OH.']],ex:'Trois carbones, groupe CHO au bout : propanal.'},
 {q:'Le groupe C=O placé entre deux carbones, comme dans CH_{3}−CO−CH_{3}, caractérise :',ok:'une cétone',no:[['un aldéhyde','Dans un aldéhyde, C=O est au bout de la chaîne, avec un H.'],['un acide carboxylique','Il faudrait un OH sur le même carbone que C=O.'],['un ester','Il faudrait un O entre C=O et la chaîne R′.']],ex:'CH_{3}−CO−CH_{3} est la propanone, ou acétone.'},
 {q:'Le propan-2-ol CH_{3}−CH(OH)−CH_{3} est un alcool :',ok:'secondaire',no:[['primaire','Le carbone qui porte OH est lié à deux carbones.'],['tertiaire','Il faudrait trois carbones liés au carbone fonctionnel.'],['sans classe','Tout alcool a une classe.']],ex:'On compte les carbones voisins du carbone qui porte OH : ici, deux.'},
 {q:'Le 2-méthylpropan-2-ol (CH_{3})_{3}C−OH, mis avec du permanganate acidifié :',p:1,ok:'ne réagit pas',no:[['donne un aldéhyde','Seul un alcool primaire donne un aldéhyde.'],['donne une cétone','Seul un alcool secondaire donne une cétone.'],['donne un acide carboxylique','C’est un alcool tertiaire : son carbone fonctionnel n’a pas de H à perdre.']],ex:'Alcool tertiaire : pas d’oxydation ménagée, le permanganate reste violet.'},
 {q:'L’éthanol est oxydé par un excès de permanganate acidifié. On obtient finalement :',ok:'de l’acide éthanoïque',no:[['de l’éthanal seulement','L’éthanal est un intermédiaire : en excès d’oxydant, il est oxydé à son tour.'],['de la propanone','Une cétone vient d’un alcool secondaire.'],['de l’éthanoate d’éthyle','Un ester se forme par estérification, pas par oxydation.']],ex:'Alcool primaire → aldéhyde → acide carboxylique.'},
 {q:'Un composé donne un précipité jaune avec la 2,4-DNPH et laisse la liqueur de Fehling bleue. C’est :',ok:'une cétone',no:[['un aldéhyde','Un aldéhyde donnerait aussi un précipité rouge brique avec la liqueur de Fehling.'],['un alcool','Un alcool ne réagit pas avec la 2,4-DNPH.'],['un acide carboxylique','La 2,4-DNPH ne réagit pas avec le groupe COOH.']],ex:'DNPH positive : un groupe C=O. Fehling négative : il ne s’oxyde pas facilement.'},
 {q:'Avec un aldéhyde, à chaud, la liqueur de Fehling donne :',ok:'un précipité rouge brique',no:[['un précipité jaune orangé','C’est le test à la 2,4-DNPH.'],['une décoloration','La liqueur passe du bleu au rouge brique, elle ne se décolore pas.'],['un dégagement gazeux','Il ne se forme pas de gaz.']],ex:'Les ions Cu^{2+} sont réduits en oxyde de cuivre Cu_{2}O, rouge brique.'},
 {q:'CH_{3}−COO−CH_{2}−CH_{3} se nomme :',p:1,ok:'éthanoate d’éthyle',no:[['propanoate de méthyle','La partie « …oate » est celle qui porte C=O : ici, CH_{3}−CO, deux carbones.'],['éthanoate de méthyle','La partie alcool est CH_{2}−CH_{3}, deux carbones : éthyle.'],['acide butanoïque','C’est un isomère, mais il porte un groupe COOH.']],ex:'CH_{3}−COO : éthanoate ; −CH_{2}−CH_{3} : éthyle.'},
 {q:'L’estérification est une réaction :',ok:'lente et limitée',no:[['rapide et totale','Même chauffée, elle dure des heures et s’arrête avant la fin.'],['rapide et limitée','Elle est lente sans catalyseur.'],['lente et totale','Elle s’arrête à un équilibre : il reste des réactifs.']],ex:'Avec un alcool primaire et des quantités égales, environ 67 % de l’acide est estérifié.'},
 {q:'L’acide éthanoïque réagit avec le méthanol. On obtient :',ok:'de l’éthanoate de méthyle',no:[['du méthanoate d’éthyle','La partie « …oate » vient de l’acide, ici l’acide éthanoïque.'],['de l’éthanoate d’éthyle','L’alcool est le méthanol : il donne le groupe méthyle.'],['de la propanone','Une estérification donne un ester et de l’eau.']],ex:'CH_{3}−COOH + CH_{3}−OH ⇌ CH_{3}−COO−CH_{3} + H_{2}O.'},
 {q:'L’éthanol CH_{3}−CH_{2}−OH est un alcool primaire, car :',ok:'le carbone qui porte OH n’est lié qu’à un seul carbone',no:[['il n’a qu’un groupe OH','La classe ne dépend pas du nombre de groupes OH.'],['c’est le premier des alcools','Le premier est le méthanol.'],['sa chaîne est linéaire','Un alcool à chaîne linéaire peut être secondaire, comme le propan-2-ol.']],ex:'On regarde les voisins du carbone fonctionnel, pas la forme de la chaîne.'},
 {q:'Combien d’alcools ont pour formule C_{3}H_{8}O ?',ok:'2',no:[['1','Le groupe OH peut être en bout de chaîne ou au milieu.'],['3','CH_{3}−O−CH_{2}−CH_{3} est un isomère, mais pas un alcool : O est entre deux carbones.'],['4','Il n’existe que deux positions différentes pour OH sur une chaîne de 3 carbones.']],ex:'Le propan-1-ol et le propan-2-ol.'},
 {q:'Une solution d’acide éthanoïque colore le BBT en :',ok:'jaune',no:[['bleu','Le bleu indique un milieu basique.'],['vert','Le vert indique un milieu neutre.'],['rouge brique','C’est la couleur du test de Fehling.']],ex:'Les acides carboxyliques donnent des solutions acides : pH < 7.'}],
exos:[
 {t:'Oxyder un alcool',e:'Un alcool A de formule C_{4}H_{10}O est oxydé par le permanganate acidifié. On obtient un composé B qui donne un précipité jaune avec la 2,4-DNPH, mais ne réagit pas avec la liqueur de Fehling.',q:['1. Écrire les formules semi-développées et les classes des quatre alcools C_{4}H_{10}O.','2. Quelle est la famille de B ? Quelle est la classe de A ?','3. Identifier A et B.'],ind:'Une cétone vient d’un alcool secondaire.',cor:[['CH_{3}−CH_{2}−CH_{2}−CH_{2}OH (primaire) ; CH_{3}−CH(OH)−CH_{2}−CH_{3} (secondaire)','Chaîne de 4.'],['(CH_{3})_{2}CH−CH_{2}OH (primaire) ; (CH_{3})_{3}C−OH (tertiaire)','Chaîne ramifiée.'],['B est une cétone : A est un alcool secondaire','DNPH positive, Fehling négative.'],['A : butan-2-ol ; B : butanone CH_{3}−CO−CH_{2}−CH_{3}','Le seul alcool secondaire de la liste.']],pi:'Un alcool tertiaire ne s’oxyde pas : il ne pouvait pas donner B.'},
 {t:'L’estérification',e:'On chauffe 0,5 mol d’acide éthanoïque et 0,5 mol d’éthanol, avec quelques gouttes d’acide sulfurique. À l’équilibre, il reste 0,17 mol d’acide. M(ester) = 88 g/mol.',q:['1. Écrire l’équation et nommer l’ester.','2. Calculer la quantité et la masse d’ester formé.','3. Quel est le rôle de l’acide sulfurique ?','4. Comment obtenir plus d’ester ?'],ind:'L’acide consommé donne autant d’ester.',cor:[['CH_{3}−COOH + CH_{3}−CH_{2}OH ⇌ CH_{3}−COO−CH_{2}−CH_{3} + H_{2}O : éthanoate d’éthyle','Acide + alcool ⇌ ester + eau.'],['n(ester) = 0,5 − 0,17 = 0,33 mol, soit 0,33 × 88 ≈ 29 g','Rendement d’environ 67 %.'],['C’est un catalyseur : il accélère la réaction sans changer la quantité finale d’ester','L’équilibre est atteint plus vite.'],['Mettre un réactif en excès, ou éliminer l’eau au fur et à mesure','On déplace l’équilibre vers l’ester.']],pi:'Le catalyseur ne fait pas passer le rendement à 100 % : il fait seulement arriver plus vite à 67 %.'},
 {t:'Trois flacons',e:'Trois flacons contiennent du propanal, de la propanone et du propan-1-ol, sans étiquette.',q:['1. Écrire la formule semi-développée de chacun.','2. Proposer deux tests pour les identifier.','3. Que donne le propan-1-ol par oxydation ménagée, avec peu, puis avec beaucoup d’oxydant ?'],ind:'Commence par la 2,4-DNPH : elle repère le groupe C=O.',cor:[['CH_{3}−CH_{2}−CHO ; CH_{3}−CO−CH_{3} ; CH_{3}−CH_{2}−CH_{2}OH','Aldéhyde, cétone, alcool.'],['2,4-DNPH : précipité jaune avec le propanal et la propanone, rien avec le propan-1-ol','Le groupe C=O.'],['Liqueur de Fehling à chaud : précipité rouge brique avec le propanal seulement','L’aldéhyde s’oxyde, la cétone non.'],['Peu d’oxydant : propanal ; excès d’oxydant : acide propanoïque CH_{3}−CH_{2}−COOH','Alcool primaire.']],pi:'Le propan-1-ol ne réagit pas avec la 2,4-DNPH : il n’a pas de groupe C=O.'}]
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
{t:'Prouver que la réaction a eu lieu',p:[
 'Les ions métalliques se reconnaissent par la couleur du précipité qu’ils forment avec la soude. Cu^{2+} donne un précipité bleu, Fe^{2+} un précipité vert, Fe^{3+} un précipité couleur rouille, Zn^{2+} et Al^{3+} des précipités blancs.',
 'Après avoir plongé un clou dans une solution bleue de sulfate de cuivre, on observe un dépôt rouge de cuivre sur le clou et une solution qui pâlit. Avec la soude, le filtrat donne un précipité vert : des ions Fe^{2+} sont apparus. Le fer a bien été oxydé et les ions Cu^{2+} réduits.']},
{t:'Les couples oxydant-réducteur',p:[
 'Cu^{2+} et Cu se transforment l’un en l’autre en gagnant ou en perdant 2 électrons : ils forment un **couple**, noté Cu^{2+}/Cu, de demi-équation Cu^{2+} + 2 e^{−} ⇌ Cu. On écrit toujours l’oxydant en premier.',
 'Les métaux se classent par pouvoir réducteur : le zinc cède ses électrons plus facilement que le fer, qui les cède plus facilement que le cuivre, puis l’argent. Un métal réagit avec les ions d’un métal **moins** réducteur que lui.']},
{t:'Écrire une demi-équation',ol:[
 'Écrire l’oxydant à gauche et le réducteur à droite : Ag^{+} … Ag.',
 'Équilibrer les atomes, s’il y a lieu.',
 'Équilibrer les charges avec des électrons, du côté de l’oxydant : Ag^{+} + e^{−} ⇌ Ag.',
 'Autres exemples : Al^{3+} + 3 e^{−} ⇌ Al ; Fe^{3+} + e^{−} ⇌ Fe^{2+}, un couple entre deux ions.',
 'Le couple des acides : 2 H_{3}O^{+} + 2 e^{−} ⇌ H_{2} + 2 H_{2}O. Il explique le dihydrogène qui se dégage quand un métal est attaqué par un acide.']},
{t:'Classer les couples : la règle du gamma',w:'gamma',p:[
 'Les expériences du clou permettent de **classer** les couples : on écrit les oxydants à gauche et les réducteurs à droite, du plus fort oxydant en haut au plus fort réducteur en bas. Le couple H_{3}O^{+}/H_{2}, celui des acides, sert de repère. Les valeurs E°, en volts, chiffrent ce classement.',
 'Une réaction se fait spontanément entre l’oxydant d’un couple et le réducteur d’un couple **situé plus bas**. Relie-les : le trait descend de gauche à droite. Les produits sont les deux autres membres des couples ; en les reliant à leur tour, le tracé complet rappelle la lettre grecque γ, d’où le nom de « règle du gamma ». Les métaux situés sous H_{2} (plomb, fer, zinc, aluminium) sont attaqués par les acides, avec un dégagement de dihydrogène ; le cuivre et l’argent ne le sont pas.'],ol:[
 'Placer les deux couples dans la classification.',
 'Repérer l’oxydant le plus fort, en haut à gauche, et le réducteur le plus fort, en bas à droite : ce sont eux qui réagissent.',
 'Écrire les deux demi-équations, puis les combiner pour que tous les électrons cédés soient captés.']},
{t:'Un exemple de bilan complet',ol:[
 'On plonge du zinc dans de l’acide chlorhydrique. Le zinc est sous H_{2} dans la classification : il est attaqué.',
 'Oxydation : Zn → Zn^{2+} + 2 e^{−}. Réduction : 2 H_{3}O^{+} + 2 e^{−} → H_{2} + 2 H_{2}O.',
 'Les deux demi-équations échangent 2 électrons : on les additionne directement. Zn + 2 H_{3}O^{+} → Zn^{2+} + H_{2} + 2 H_{2}O.',
 'Bilan quantitatif : 0,65 g de zinc, soit 0,01 mol, donne 0,01 mol de dihydrogène, soit 0,24 L si V_{m} = 24 L/mol.',
 'Avec les ions argent, le cuivre cède 2 électrons et chaque Ag^{+} en prend un : Cu + 2 Ag^{+} → Cu^{2+} + 2 Ag. Des aiguilles d’argent poussent sur le fil de cuivre.']},
{t:'Une classification simplifiée',p:[
 'Du plus fort oxydant, en haut, au plus fort réducteur, en bas : Au^{3+}/Au, Ag^{+}/Ag, Cu^{2+}/Cu, H_{3}O^{+}/H_{2}, Pb^{2+}/Pb, Fe^{2+}/Fe, Zn^{2+}/Zn, Al^{3+}/Al.',
 'Plus un métal est bas, plus il cède facilement ses électrons. Plus un ion est haut, plus il les capte facilement. Un métal réagit avec les ions de tous les couples placés au-dessus de lui : le zinc réduit Fe^{2+}, Cu^{2+} et Ag^{+} ; l’argent ne réduit aucun d’eux.']},
{t:'Manipule : équilibre les électrons',w:'demi',p:[
 'Pour écrire le bilan, il faut que tous les électrons cédés soient captés. Multiplie chaque demi-équation jusqu’à ce que les deux nombres soient égaux.']},
{t:'Manipule : la rouille, une oxydation lente',w:'rouille',p:[
 'La rouille est une oxydoréduction : le fer cède ses électrons au dioxygène de l’air. Fais passer le temps et compare les quatre tubes. Au bord de la mer, à Dakar ou à Saint-Louis, l’air salé fait rouiller les grilles beaucoup plus vite.']},
{t:'Se protéger de la corrosion',p:[
 'Pour protéger le fer, on peut l’isoler de l’air et de l’eau : peinture, graisse, film plastique. On peut aussi le recouvrir d’un autre métal : le chrome des robinets, l’étain des boîtes de conserve.',
 'La **galvanisation** recouvre le fer de zinc, comme les tôles des toits. Le zinc, plus réducteur que le fer, s’oxyde à sa place, même si la couche est rayée : il est sacrifié. Sur la coque des bateaux, on fixe de même des blocs de zinc, que l’on remplace quand ils sont rongés.']}],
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
 {q:'Une oxydation est :',ok:'une perte d’électrons',no:[['un gain d’électrons','C’est une réduction.'],['une réaction avec le dioxygène seulement','Beaucoup d’oxydations se font sans dioxygène, comme Fe → Fe^{2+} + 2 e^{−}.'],['une perte de protons','Ce sont des électrons qui sont échangés.']],ex:'Le fer qui devient Fe^{2+} perd 2 électrons : il est oxydé.'},
 {q:'Dans Fe + Cu^{2+} → Fe^{2+} + Cu, l’oxydant est :',p:1,ok:'Cu^{2+}',no:[['Fe','Le fer cède des électrons : c’est le réducteur.'],['Fe^{2+}','Fe^{2+} est un produit : c’est l’oxydant conjugué du fer, formé pendant la réaction.'],['Cu','Cu est le produit de la réduction de Cu^{2+}.']],ex:'Cu^{2+} capte les électrons du fer : c’est l’oxydant, et il est réduit.'},
 {q:'La demi-équation du couple Al^{3+}/Al s’écrit :',ok:'Al^{3+} + 3 e^{−} ⇌ Al',no:[['Al + 3 e^{−} ⇌ Al^{3+}','Les charges ne sont pas équilibrées : 0 − 3 à gauche, +3 à droite.'],['Al^{3+} ⇌ Al + 3 e^{−}','+3 à gauche, −3 à droite : ce n’est pas équilibré.'],['Al^{3+} + e^{−} ⇌ Al','Il faut 3 électrons pour neutraliser la charge +3.']],ex:'L’oxydant gagne des électrons : +3 − 3 = 0, comme Al.'},
 {q:'Le bilan de la réaction entre le cuivre et les ions argent Ag^{+} est :',p:1,ok:'Cu + 2 Ag^{+} → Cu^{2+} + 2 Ag',no:[['Cu + Ag^{+} → Cu^{2+} + Ag','Le cuivre cède 2 électrons, chaque Ag^{+} n’en prend qu’un : il faut 2 Ag^{+}.'],['Cu^{2+} + 2 Ag → Cu + 2 Ag^{+}','C’est le sens inverse, qui ne se fait pas spontanément.'],['Cu + 2 Ag → Cu^{2+} + 2 Ag^{+}','Ce sont les ions Ag^{+} qui réagissent, pas l’argent métal.']],ex:'Cu → Cu^{2+} + 2 e^{−} et 2 × (Ag^{+} + e^{−} → Ag).'},
 {q:'On plonge une lame de cuivre dans une solution de sulfate de fer(II). Il se passe :',ok:'rien',no:[['un dépôt de fer sur le cuivre','Il faudrait que le cuivre soit plus réducteur que le fer.'],['la solution devient bleue','Le cuivre ne s’oxyde pas ici : pas d’ions Cu^{2+}.'],['un dégagement de dihydrogène','Il n’y a pas d’acide dans la solution.']],ex:'Le cuivre est moins réducteur que le fer : il ne peut pas réduire Fe^{2+}.'},
 {q:'Lequel de ces métaux est attaqué par l’acide chlorhydrique, avec un dégagement de dihydrogène ?',ok:'le zinc',no:[['le cuivre','Le couple Cu^{2+}/Cu est au-dessus de H_{3}O^{+}/H_{2}.'],['l’argent','L’argent est encore moins réducteur que le cuivre.'],['l’or','L’or n’est attaqué par aucun acide courant.']],ex:'Le zinc est sous H_{2} dans la classification : il réduit les ions H_{3}O^{+}.'},
 {q:'Pour mettre en évidence le dihydrogène dégagé, on approche une flamme. On observe :',ok:'une légère détonation',no:[['l’eau de chaux qui se trouble','C’est le test du dioxyde de carbone.'],['une bûchette qui se rallume','C’est le test du dioxygène.'],['un précipité vert','C’est le test des ions Fe^{2+}.']],ex:'Le dihydrogène brûle brusquement avec le dioxygène de l’air : il « aboie ».'},
 {q:'Après la réaction d’un clou de fer avec du sulfate de cuivre, on ajoute de la soude à la solution : il se forme un précipité vert. Il prouve la présence :',ok:'d’ions Fe^{2+}',no:[['d’ions Cu^{2+}','Les ions Cu^{2+} donnent un précipité bleu.'],['d’ions Fe^{3+}','Les ions Fe^{3+} donnent un précipité couleur rouille.'],['d’ions Zn^{2+}','Les ions Zn^{2+} donnent un précipité blanc.']],ex:'Fe^{2+} + 2 OH^{−} → Fe(OH)_{2}, vert : le fer a bien été oxydé.'},
 {q:'0,65 g de zinc (M = 65 g/mol) réagit entièrement avec un acide : Zn + 2 H_{3}O^{+} → Zn^{2+} + H_{2} + 2 H_{2}O. Le volume de dihydrogène vaut (V_{m} = 24 L/mol) :',p:1,ok:'0,24 L',no:[['0,48 L','1 Zn donne 1 H_{2}, pas 2 H_{2}.'],['15,6 L','On multiplie V_{m} par la quantité de matière, pas par la masse.'],['0,12 L','n(H_{2}) = n(Zn) = 0,01 mol.']],ex:'n(Zn) = 0,01 mol, n(H_{2}) = 0,01 mol, V = 0,01 × 24 = 0,24 L.'},
 {q:'Dans Al + 3 Ag^{+} → Al^{3+} + 3 Ag, combien d’électrons sont transférés ?',ok:'3',no:[['1','Chaque Ag^{+} prend un électron, et il y en a 3.'],['6','Le seul atome d’aluminium cède 3 électrons.'],['4','Al cède 3 électrons, les 3 Ag^{+} en captent 3.']],ex:'Al → Al^{3+} + 3 e^{−} et 3 × (Ag^{+} + e^{−} → Ag).'},
 {q:'On recouvre le fer d’une couche de zinc pour le protéger de la rouille. Cela marche, car :',ok:'le zinc, plus réducteur, s’oxyde à la place du fer',no:[['le zinc est moins réducteur que le fer','C’est l’inverse : le zinc cède ses électrons plus facilement.'],['le zinc ne s’oxyde jamais','Il s’oxyde, et c’est justement ce qui protège le fer.'],['le zinc rend le fer plus lourd','La masse ne protège pas de la corrosion.']],ex:'C’est la galvanisation : le zinc est sacrifié.'},
 {q:'Parmi Ag^{+}, Cu^{2+}, Fe^{2+} et Zn^{2+}, l’oxydant le plus fort est :',ok:'Ag^{+}',no:[['Zn^{2+}','Le zinc est le plus réducteur : son ion est l’oxydant le plus faible.'],['Fe^{2+}','Fe^{2+} est un oxydant plus faible que Cu^{2+}.'],['Cu^{2+}','Le cuivre réduit les ions Ag^{+} : Ag^{+} est plus oxydant que Cu^{2+}.']],ex:'Plus le métal est faiblement réducteur, plus son ion est fortement oxydant.'},
 {q:'Les grilles rouillent plus vite au bord de la mer, car :',ok:'l’eau salée, riche en ions, accélère la corrosion',no:[['le sel est un métal','Le sel est un composé ionique, pas un métal.'],['l’air y contient moins de dioxygène','L’air y contient autant de dioxygène.'],['le sable protège le fer','Le sable n’a aucun effet protecteur.']],ex:'Les ions dissous facilitent le transfert d’électrons du fer vers le dioxygène.'}],
exos:[
 {t:'Le clou dans le sulfate de cuivre',e:'On plonge 2,8 g de fer dans 100 mL de solution de sulfate de cuivre à 0,2 mol/L. Fe = 56, Cu = 63,5 g/mol.',q:['1. Écrire les demi-équations et le bilan.','2. Calculer les quantités initiales et trouver le réactif limitant.','3. Calculer la masse de cuivre déposé.','4. Quelle est la concentration finale des ions Fe^{2+} ?'],ind:'Compare n(Fe) et n(Cu^{2+}) : coefficients 1 et 1.',cor:[['Fe → Fe^{2+} + 2 e^{−} ; Cu^{2+} + 2 e^{−} → Cu ; bilan Fe + Cu^{2+} → Fe^{2+} + Cu','Deux électrons échangés.'],['n(Fe) = {{2,8//56}} = 0,05 mol ; n(Cu^{2+}) = 0,2 × 0,1 = 0,02 mol : Cu^{2+} limitant','La solution finit par se décolorer.'],['m(Cu) = 0,02 × 63,5 = 1,27 g','Autant de Cu formé que de Cu^{2+} consommé.'],['n(Fe^{2+}) = 0,02 mol, donc [Fe^{2+}] = {{0,02//0,1}} = 0,2 mol/L','Le volume reste 100 mL.']],pi:'Il reste du fer à la fin : 0,03 mol, soit 1,68 g. C’est l’ion cuivre qui s’épuise.'},
 {t:'Classer des couples',e:'Une lame de plomb se recouvre de cuivre dans une solution de Cu^{2+}. Une lame de cuivre ne réagit pas avec une solution de Pb^{2+}. Le plomb est lentement attaqué par l’acide chlorhydrique, avec un dégagement de dihydrogène ; le cuivre ne l’est pas.',q:['1. Écrire le bilan de la première expérience.','2. Classer les couples Cu^{2+}/Cu, Pb^{2+}/Pb et H_{3}O^{+}/H_{2}.','3. Prévoir ce qui se passe avec une lame de plomb dans une solution d’ions Ag^{+}.'],ind:'Le réducteur le plus fort cède ses électrons à l’oxydant d’un couple placé plus haut.',cor:[['Pb + Cu^{2+} → Pb^{2+} + Cu','Le plomb réduit les ions Cu^{2+}.'],['Le plomb est plus réducteur que le cuivre, et plus réducteur que H_{2}','Il réduit Cu^{2+} et H_{3}O^{+}.'],['Le cuivre est moins réducteur que H_{2}','Il ne réduit pas H_{3}O^{+}.'],['De haut en bas : Cu^{2+}/Cu, H_{3}O^{+}/H_{2}, Pb^{2+}/Pb','Oxydant le plus fort en haut.'],['Ag^{+}/Ag est au-dessus de Cu^{2+}/Cu : Pb + 2 Ag^{+} → Pb^{2+} + 2 Ag','Un dépôt d’argent apparaît.']],pi:'Le couple H_{3}O^{+}/H_{2} se place comme les autres : il sert de repère.'},
 {t:'Le zinc et l’acide',e:'On met 1,3 g de zinc dans 50 mL d’acide chlorhydrique à 0,5 mol/L. Zn = 65 g/mol, V_{m} = 24 L/mol.',q:['1. Écrire le bilan de la réaction.','2. Déterminer le réactif limitant.','3. Calculer le volume de dihydrogène dégagé.','4. Calculer la masse de zinc restant.'],ind:'Compare n(Zn) et {{n(H_{3}O^{+})//2}}.',cor:[['Zn + 2 H_{3}O^{+} → Zn^{2+} + H_{2} + 2 H_{2}O','Zn → Zn^{2+} + 2 e^{−} et 2 H_{3}O^{+} + 2 e^{−} → H_{2} + 2 H_{2}O.'],['n(Zn) = 0,02 mol ; n(H_{3}O^{+}) = 0,5 × 0,05 = 0,025 mol','{{0,025//2}} = 0,0125 < 0,02 : l’acide est limitant.'],['n(H_{2}) = 0,0125 mol, V = 0,0125 × 24 = 0,3 L','Un H_{2} pour deux H_{3}O^{+}.'],['Zn consommé : 0,0125 mol ; restant : 0,0075 mol, soit 0,49 g','0,0075 × 65 ≈ 0,49 g.']],pi:'0,025 mol d’acide paraît plus que 0,02 mol de zinc, mais il faut deux ions H_{3}O^{+} par atome de zinc.'}]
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
 'R ne dépend pas de la tension appliquée : c’est une caractéristique du composant, sa résistance, mesurée en ohms (Ω).'],p:[
 'C’est une loi **expérimentale** : Georg Ohm l’a établie en 1827 à partir de mesures, pas par une démonstration. Elle ne vaut que pour les conducteurs ohmiques : pour une lampe, les points ne sont pas alignés.']},
{t:'Associer des résistances',p:[
 'En **série**, le courant traverse les résistances l’une après l’autre : les freins s’ajoutent. La résistance équivalente vaut R = R_{1} + R_{2}, plus grande que chacune.',
 'En **dérivation**, le courant a plusieurs chemins : c’est comme ouvrir une deuxième porte, le passage devient plus facile. Ce sont les inverses qui s’ajoutent : {{1//R}} = {{1//R_{1}}} + {{1//R_{2}}}. R est alors plus petite que la plus petite des deux. Pour deux résistances, cela donne R = {{R_{1} × R_{2}//R_{1} + R_{2}}}.'],ol:[
 'Exemple : R_{1} = 6 Ω et R_{2} = 3 Ω.',
 'En série : R = 6 + 3 = 9 Ω.',
 'En dérivation : {{1//R}} = {{1//6}} + {{1//3}} = {{3//6}}, donc R = 2 Ω.',
 'Contrôle : 2 Ω est bien plus petit que 3 Ω.']},
{t:'Et la pile, dans tout ça ?',p:[
 'Une vraie pile n’est pas parfaite : elle a sa propre petite résistance, la résistance interne r. Quand elle débite un courant I, elle perd r × I volts à l’intérieur d’elle-même.',
 'Voilà pourquoi U = E − r I. E est la tension de la pile quand elle ne débite rien, et U baisse quand le courant augmente. C’est ce que tu observes quand une lampe faiblit au démarrage d’un moteur branché sur la même batterie.',
 'Dans un circuit avec une seule résistance R, toute la poussée E sert à faire passer le courant à travers r puis R : E = (R + r) I, d’où I = {{E//R + r}}. C’est la loi de Pouillet.']},
{t:'La caractéristique d’un générateur',p:[
 'Trace U en fonction de I pour une pile : on obtient une droite qui descend. Elle coupe l’axe des tensions en E, la **force électromotrice** : c’est la tension à vide, quand la pile ne débite pas. Sa pente vaut −r.',
 'Si on relie directement les deux bornes par un fil, U = 0 : c’est le **court-circuit**. L’intensité devient alors I_{cc} = {{E//r}}, très grande quand r est petite. La pile chauffe et s’use très vite : il ne faut jamais le faire.']},
{t:'Associer des piles',p:[
 'Des piles en série, la borne + de l’une reliée à la borne − de la suivante, se comportent comme une seule pile : E = E_{1} + E_{2} et r = r_{1} + r_{2}. C’est le cas des piles d’une lampe torche.',
 'Si une pile est montée à l’envers, sa force électromotrice se retranche au lieu de s’ajouter : E = E_{1} − E_{2}, alors que les résistances internes s’ajoutent toujours.']},
{t:'Le point de fonctionnement',p:[
 'Quand on branche un générateur sur un récepteur, le même courant I les traverse et la même tension U est à leurs bornes. Le couple (I ; U) doit donc vérifier les deux caractéristiques à la fois : c’est le **point de fonctionnement**, à l’intersection des deux courbes.'],ol:[
 'Exemple : une pile (E = 4,5 V, r = 1,5 Ω) est branchée sur R = 7,5 Ω.',
 'Pile : U = 4,5 − 1,5 I. Résistance : U = 7,5 I.',
 'On égale : 7,5 I = 4,5 − 1,5 I, donc 9 I = 4,5 et I = 0,5 A.',
 'U = 7,5 × 0,5 = 3,75 V. C’est aussi la loi de Pouillet : I = {{4,5//7,5 + 1,5}} = 0,5 A.']},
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
 {q:'Un conducteur ohmique de 100 Ω est parcouru par 0,05 A. La tension à ses bornes vaut :',ok:'5 V',no:[['2 000 V','U = R × I, pas {{R//I}}.'],['0,000 5 V','U = R × I = 100 × 0,05.'],['100,05 V','On multiplie, on n’additionne pas.']],ex:'Loi d’Ohm : U = R × I = 100 × 0,05 = 5 V.'},
 {q:'Sous 6 V, un conducteur ohmique de 2 kΩ est parcouru par :',p:1,ok:'3 mA',no:[['3 A','2 kΩ = 2 000 Ω : I = {{6//2 000}} = 0,003 A.'],['12 A','I = {{U//R}}, pas U × R.'],['0,33 A','On divise U par R, pas R par U.']],ex:'I = {{U//R}} = {{6//2 000}} = 0,003 A = 3 mA.'},
 {q:'La caractéristique U = f(I) d’un conducteur ohmique est :',ok:'une droite passant par l’origine',no:[['une droite qui ne passe pas par l’origine','Sans tension, pas de courant : la droite passe par (0 ; 0).'],['une courbe','C’est le cas d’une lampe, pas d’un conducteur ohmique.'],['une droite horizontale','U ne changerait pas quand I change.']],ex:'U = R × I : proportionnalité, donc droite par l’origine de coefficient directeur R.'},
 {q:'R_{1} = 6 Ω et R_{2} = 3 Ω sont en série. La résistance équivalente vaut :',ok:'9 Ω',no:[['2 Ω','C’est le résultat en dérivation.'],['18 Ω','On ajoute, on ne multiplie pas.'],['4,5 Ω','On ne fait pas la moyenne.']],ex:'En série, les résistances s’ajoutent : R = 6 + 3 = 9 Ω.'},
 {q:'Les mêmes résistances sont en dérivation. La résistance équivalente vaut :',p:1,ok:'2 Ω',no:[['9 Ω','C’est la valeur en série. En dérivation, ce sont les inverses qui s’ajoutent.'],['{{1//2}} Ω','{{1//R}} = {{1//2}} : il faut encore reprendre l’inverse, R = 2 Ω.'],['4,5 Ω','En dérivation, R est plus petite que la plus petite des deux.']],ex:'{{1//R}} = {{1//6}} + {{1//3}} = {{1//2}}, donc R = 2 Ω. Ou {{6 × 3//6 + 3}} = 2 Ω.'},
 {q:'Une pile (E = 4,5 V, r = 1 Ω) débite 0,5 A. La tension à ses bornes vaut :',ok:'4 V',no:[['4,5 V','C’est la tension à vide. En débitant, la pile perd r × I = 0,5 V.'],['5 V','La pile perd de la tension, elle n’en gagne pas : U = E − rI.'],['0,5 V','C’est la chute de tension dans la pile, pas U.']],ex:'U = E − rI = 4,5 − 1 × 0,5 = 4 V.'},
 {q:'L’intensité de court-circuit d’une pile (E = 4,5 V, r = 1,5 Ω) vaut :',ok:'3 A',no:[['6,75 A','I_{cc} = {{E//r}}, pas E × r.'],['0 A','En court-circuit, U = 0, mais le courant est maximal.'],['0,33 A','{{r//E}} est le rapport inverse.']],ex:'U = 0 donne E − rI = 0, soit I_{cc} = {{4,5//1,5}} = 3 A.'},
 {q:'Une pile (E = 12 V, r = 2 Ω) alimente une résistance R = 10 Ω. L’intensité vaut :',ok:'1 A',no:[['1,2 A','La résistance interne a été oubliée : I = {{E//R + r}}.'],['6 A','C’est le courant de court-circuit {{E//r}}.'],['2 A','On additionne R et r : 12 ÷ 12.']],ex:'Loi de Pouillet : I = {{12//10 + 2}} = 1 A.'},
 {q:'Le point de fonctionnement d’un circuit formé d’une pile et d’une résistance est :',ok:'l’intersection des deux caractéristiques',no:[['le point où I = 0','C’est le fonctionnement à vide de la pile.'],['le point où U = 0','C’est le court-circuit.'],['le sommet de la caractéristique de la pile','Cette caractéristique est une droite, sans sommet.']],ex:'Les deux dipôles ont la même intensité et la même tension : le point vérifie les deux équations.'},
 {q:'Deux piles de 1,5 V, de résistance interne 0,5 Ω chacune, sont en série dans le même sens. L’ensemble a :',ok:'E = 3 V et r = 1 Ω',no:[['E = 1,5 V et r = 0,5 Ω','En série, les forces électromotrices et les résistances internes s’ajoutent.'],['E = 3 V et r = 0,25 Ω','Les résistances internes s’ajoutent aussi, comme des résistances en série.'],['E = 0 V et r = 1 Ω','Ce serait le cas de deux piles montées en opposition.']],ex:'E = 1,5 + 1,5 = 3 V et r = 0,5 + 0,5 = 1 Ω.'},
 {q:'Une diode au silicium, dans le sens passant, reçoit 0,3 V. Elle :',p:1,ok:'ne laisse pas passer le courant',no:[['laisse passer le courant, car elle est dans le sens passant','Il faut d’abord dépasser la tension de seuil, environ 0,6 V.'],['obéit à la loi d’Ohm','Une diode n’est pas un conducteur ohmique.'],['s’allume','Seule une DEL s’allume, et au-delà de son seuil.']],ex:'En dessous de la tension de seuil, la diode reste bloquée, même dans le sens passant.'},
 {q:'Une résistance de 10 Ω parcourue par 2 A reçoit une puissance de :',ok:'40 W',no:[['20 W','P = R I² : on élève l’intensité au carré.'],['400 W','On élève I au carré, pas le produit R × I.'],['5 W','P = R × I², pas {{R//I}}.']],ex:'P = R I² = 10 × 2² = 40 W, entièrement transformés en chaleur.'},
 {q:'Une bouilloire de 2 000 W fonctionne pendant 3 min. Elle reçoit une énergie de :',ok:'360 000 J',no:[['6 000 J','La durée doit être en secondes : 180 s.'],['667 J','W = P × t, pas {{P//t}}.'],['2 000 J','Il faut multiplier par la durée.']],ex:'W = P × t = 2 000 × 180 = 360 000 J, soit 0,1 kWh.'}],
exos:[
 {t:'Associations de résistances',e:'R_{1} = 4 Ω est en série avec un ensemble formé de R_{2} = 6 Ω et R_{3} = 12 Ω en dérivation. Le tout est alimenté sous 12 V.',q:['1. Calculer la résistance équivalente à R_{2} et R_{3}.','2. Calculer la résistance équivalente du circuit et l’intensité principale.','3. Calculer les intensités dans R_{2} et dans R_{3}.'],ind:'Remplace d’abord les résistances en dérivation par une seule.',cor:[['R_{23} = {{6 × 12//6 + 12}} = {{72//18}} = 4 Ω','Deux résistances en dérivation : {{R_{2}R_{3}//R_{2} + R_{3}}}.'],['R = 4 + 4 = 8 Ω','R_{1} est en série avec R_{23}.'],['I = {{12//8}} = 1,5 A','Loi d’Ohm pour l’ensemble du circuit.'],['U_{23} = 4 × 1,5 = 6 V','Tension aux bornes de la partie en dérivation.'],['I_{2} = {{6//6}} = 1 A et I_{3} = {{6//12}} = 0,5 A','Contrôle : 1 + 0,5 = 1,5 A, loi des nœuds.']],pi:'En dérivation, la résistance équivalente est plus petite que la plus petite : 4 Ω < 6 Ω. Si tu trouves 18 Ω, tu as additionné.'},
 {t:'Pile et point de fonctionnement',e:'Une pile (E = 9 V, r = 1,5 Ω) alimente un conducteur ohmique de 6 Ω.',q:['1. Écrire les équations des deux caractéristiques.','2. Calculer l’intensité et la tension au point de fonctionnement.','3. Quelle puissance la résistance reçoit-elle ?'],ind:'Au point de fonctionnement, les deux équations sont vraies en même temps.',cor:[['Pile : U = 9 − 1,5 I ; résistance : U = 6 I','U = E − rI et U = RI.'],['6 I = 9 − 1,5 I, donc 7,5 I = 9 et I = 1,2 A','Même intensité et même tension pour les deux dipôles.'],['U = 6 × 1,2 = 7,2 V','Contrôle : 9 − 1,5 × 1,2 = 7,2 V.'],['P = R I² = 6 × 1,2² = 8,64 W','Puissance dissipée par effet Joule dans la résistance.']],pi:'U n’est pas E : en débitant, la pile perd r × I = 1,8 V.'},
 {t:'Effet Joule',e:'Un chauffe-eau porte l’indication 220 V – 1 100 W.',q:['1. Calculer l’intensité qui le traverse en fonctionnement normal.','2. Calculer sa résistance.','3. Calculer l’énergie reçue en 2 h, en joules puis en kWh.'],ind:'Les indications donnent U et P en fonctionnement normal.',cor:[['I = {{P//U}} = {{1 100//220}} = 5 A','P = U × I.'],['R = {{U//I}} = {{220//5}} = 44 Ω','Contrôle : R I² = 44 × 25 = 1 100 W.'],['W = 1 100 × 7 200 = 7,92 × 10^{6} J','t en secondes : 2 h = 7 200 s.'],['W = 1,1 kW × 2 h = 2,2 kWh','Le kWh est l’unité de la facture d’électricité.']],pi:'Pour l’énergie en joules, t est en secondes ; en kWh, P est en kW et t en heures.'}]
},

mole:{
idee:'La mole est un **paquet** : au lieu de compter les atomes un par un, les chimistes les comptent par paquets de 6,02 × 10²³.',
blocs:[
{t:'Imagine le marché',fig:'oeufs',p:[
 'Au marché, on n’achète pas les œufs un par un mais par plateau de 30. Le riz, on ne compte pas ses grains : on le pèse. Les chimistes font pareil avec les atomes, mais leurs paquets sont gigantesques, car les atomes sont minuscules.',
 'Ce paquet s’appelle une **mole**. Il contient N_{A} = 6,02 × 10²³ entités (atomes, molécules ou ions) : c’est le nombre d’Avogadro.']},
{t:'Masse molaire atomique et moléculaire',p:[
 'La **masse molaire atomique** d’un élément est la masse d’une mole de ses atomes. On la lit dans le tableau périodique : H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35,5 g/mol.',
 'La **masse molaire moléculaire** est la somme des masses molaires des atomes de la formule, chacune multipliée par son indice. M(CO_{2}) = 12 + 2 × 16 = 44 g/mol. M(C_{6}H_{12}O_{6}) = 6 × 12 + 12 × 1 + 6 × 16 = 180 g/mol. Pour un composé ionique, on fait de même avec sa formule : M(NaCl) = 23 + 35,5 = 58,5 g/mol.']},
{t:'Un nombre vraiment énorme',p:[
 '6,02 × 10²³, c’est 602 000 milliards de milliards. Si tu comptais un atome par seconde sans jamais t’arrêter, il te faudrait environ 19 millions de milliards d’années pour compter une seule mole, soit plus d’un million de fois l’âge de l’Univers.',
 'Pourtant, une mole d’eau tient dans le creux de la main : 18 g, à peine plus d’une cuillère à soupe.']},
{t:'Manipule : peser pour compter',w:'mole',p:[
 'Choisis une substance et une masse. Le site calcule combien de paquets, donc combien de moles, tu as, et combien d’entités cela représente.']},
{t:'Pourquoi n = m / M',ol:[
 'La masse molaire M est la masse d’un paquet : M(H_{2}O) = 2 × 1 + 16 = 18 g/mol. Un paquet de molécules d’eau pèse 18 g.',
 'Avec 36 g d’eau, la question est : combien de fois 18 g dans 36 g ? Réponse : 36 / 18 = 2 paquets.',
 'C’est exactement n = {{m//M}} : la masse totale divisée par la masse d’un paquet. Comme au marché : 90 œufs, c’est 90 / 30 = 3 plateaux.']},
{t:'Les conversions à connaître',ol:[
 'Masse → moles : n = {{m//M}}. 11 g de CO_{2} : n = {{11//44}} = 0,25 mol.',
 'Moles → nombre d’entités : N = n × N_{A}. 0,25 mol, c’est 0,25 × 6,02 × 10^{23} ≈ 1,5 × 10^{23} molécules.',
 'Moles → masse : m = n × M. 0,1 mol de NaCl pèse 0,1 × 58,5 = 5,85 g.',
 'Volume de gaz → moles : n = {{V//V_{m}}}. 4,48 L de gaz, dans les conditions normales, c’est {{4,48//22,4}} = 0,2 mol.',
 'Volume de liquide → moles : d’abord la masse, m = ρ × V, puis n = {{m//M}}. 10 mL d’éthanol (ρ = 0,79 g/mL, M = 46 g/mol) pèsent 7,9 g, soit 0,17 mol.']},
{t:'Et les gaz ?',p:[
 'Pour un gaz, mesurer un volume est plus simple que le peser. Bonne nouvelle : à 0 °C et sous 1 atm, une mole de **n’importe quel** gaz occupe le même volume, V_{m} = 22,4 L, soit un peu plus de 11 bouteilles de 2 L.',
 'Donc n = {{V//V_{m}}}. Cette formule ne vaut que pour les gaz, jamais pour un liquide ou un solide.']},
{t:'Volume molaire et loi d’Avogadro-Ampère',p:[
 'À la même température et sous la même pression, des volumes égaux de gaz différents contiennent le même nombre de molécules : c’est la **loi d’Avogadro-Ampère**. Un litre de dihydrogène contient autant de molécules qu’un litre de dioxyde de carbone, même si ces molécules sont 22 fois plus légères.',
 'Le volume molaire dépend des conditions : 22,4 L/mol à 0 °C sous 1 atm, environ 24 L/mol à 20 °C. L’énoncé précise toujours la valeur à utiliser.']},
{t:'La densité d’un gaz',p:[
 'Un litre d’air pèse 1,29 g dans les conditions normales, soit 29 g pour 22,4 L : tout se passe comme si l’air avait une masse molaire de 29 g/mol. La densité d’un gaz par rapport à l’air vaut donc d = {{M//29}}.',
 'Si d > 1, le gaz est plus lourd que l’air : le dioxyde de carbone (d ≈ 1,5) et le butane (d = 2) s’accumulent au ras du sol. Si d < 1, il monte : l’hélium (d ≈ 0,14) fait s’envoler les ballons.']}],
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
 {q:'La masse molaire de l’acide sulfurique H_{2}SO_{4} vaut (H = 1, S = 32, O = 16 g/mol) :',ok:'98 g/mol',no:[['50 g/mol','L’indice 4 porte sur O : 4 × 16 = 64.'],['97 g/mol','Il y a deux atomes d’hydrogène : 2 × 1.'],['49 g/mol','On additionne les masses de tous les atomes, sans diviser.']],ex:'M = 2 × 1 + 32 + 4 × 16 = 98 g/mol.'},
 {q:'9 g d’eau (M = 18 g/mol) représentent :',ok:'0,5 mol',no:[['162 mol','n = {{m//M}} : on divise, on ne multiplie pas.'],['2 mol','On divise la masse par la masse molaire, pas l’inverse.'],['9 mol','Il faut diviser par la masse d’une mole, 18 g.']],ex:'n = {{9//18}} = 0,5 mol.'},
 {q:'0,5 mol de molécules contiennent :',ok:'3,01 × 10^{23} molécules',no:[['1,2 × 10^{24} molécules','N = n × N_{A} : on multiplie par 0,5, pas par 2.'],['6,02 × 10^{23} molécules','C’est le contenu d’une mole entière.'],['8,3 × 10^{−25} molécules','On multiplie n par N_{A}, on ne divise pas.']],ex:'N = 0,5 × 6,02 × 10^{23} = 3,01 × 10^{23}.'},
 {q:'Dans les conditions normales, 2 mol de gaz occupent :',ok:'44,8 L',no:[['11,2 L','V = n × V_{m} : on multiplie par 2.'],['22,4 L','C’est le volume d’une seule mole.'],['0,089 L','V = n × V_{m}, et non {{n//V_{m}}}.']],ex:'V = 2 × 22,4 = 44,8 L.'},
 {q:'5,6 L de dioxygène, dans les conditions normales, ont une masse de (O = 16 g/mol) :',p:1,ok:'8 g',no:[['179 g','On ne multiplie pas un volume par une masse molaire : d’abord n = {{V//V_{m}}}.'],['4 g','Le dioxygène est O_{2} : M = 32 g/mol.'],['0,25 g','0,25 est la quantité de matière, en moles.']],ex:'n = {{5,6//22,4}} = 0,25 mol, m = 0,25 × 32 = 8 g.'},
 {q:'Peut-on calculer la quantité de matière de 1 L d’eau liquide avec n = {{V//V_{m}}} ?',p:1,ok:'non : V_{m} ne vaut que pour les gaz',no:[['oui : cela donne 0,045 mol','1 L d’eau pèse 1 000 g, soit 55,6 mol : bien plus.'],['oui, mais seulement à 0 °C','À 0 °C, l’eau est liquide ou solide : V_{m} ne s’applique pas.'],['oui, si l’eau est pure','La pureté ne change rien : V_{m} ne concerne que les gaz.']],ex:'Pour un liquide : m = ρ × V, puis n = {{m//M}} = {{1 000//18}} ≈ 55,6 mol.'},
 {q:'Un flacon de dihydrogène et un flacon de dioxyde de carbone ont le même volume, à la même température et à la même pression. Ils contiennent :',ok:'le même nombre de molécules',no:[['plus de molécules de CO_{2}, plus lourdes','Le volume d’un gaz ne dépend pas de la masse de ses molécules.'],['plus de molécules de H_{2}, plus petites','À T et P fixées, une mole de tout gaz occupe le même volume.'],['la même masse de gaz','Même nombre de molécules, mais pas la même masse.']],ex:'Loi d’Avogadro-Ampère : volumes égaux, nombres de molécules égaux.'},
 {q:'Le dioxyde de carbone (M = 44 g/mol) a une densité par rapport à l’air de :',ok:'1,52',no:[['0,66','d = {{M//29}}, et non {{29//M}}.'],['44','On divise la masse molaire par 29.'],['15','On divise, on ne soustrait pas.']],ex:'d = {{44//29}} ≈ 1,52 : plus lourd que l’air, il s’accumule dans les endroits bas.'},
 {q:'Un ballon gonflé à l’hélium (M = 4 g/mol) s’élève, car :',ok:'l’hélium est beaucoup moins dense que l’air',no:[['l’hélium n’a pas de masse','Il a une masse, mais elle est faible : d = {{4//29}} ≈ 0,14.'],['l’hélium est plus chaud que l’air','Le ballon monte même à la température de l’air.'],['le ballon repousse la Terre','C’est la poussée de l’air, plus forte que son poids.']],ex:'d < 1 : le gaz monte dans l’air.'},
 {q:'10 mL d’éthanol liquide (ρ = 0,79 g/mL, M = 46 g/mol) représentent environ :',p:1,ok:'0,17 mol',no:[['0,22 mol','Il faut d’abord la masse : m = ρ × V = 7,9 g.'],['0,45 mol','V_{m} ne s’applique pas à un liquide.'],['363 mol','n = {{m//M}} : on divise la masse par M.']],ex:'m = 0,79 × 10 = 7,9 g, n = {{7,9//46}} ≈ 0,17 mol.'},
 {q:'On a 1 g de dihydrogène (M = 2) et 1 g de dioxygène (M = 32). Le plus de molécules se trouve dans :',ok:'le dihydrogène',no:[['le dioxygène','À masse égale, plus la masse molaire est petite, plus il y a de moles.'],['autant dans les deux','Même masse, mais pas même quantité de matière.'],['on ne peut pas savoir sans le volume','n = {{m//M}} suffit.']],ex:'n(H_{2}) = 0,5 mol, n(O_{2}) ≈ 0,031 mol : 16 fois plus de molécules de H_{2}.'},
 {q:'La masse d’une seule molécule d’eau vaut environ :',ok:'3 × 10^{−23} g',no:[['18 g','18 g est la masse d’une mole, soit 6,02 × 10^{23} molécules.'],['1,1 × 10^{25} g','On divise 18 g par N_{A}, on ne multiplie pas.'],['3 × 10^{−23} kg','{{18 g//6,02 × 10^{23}}} donne des grammes.']],ex:'m = {{18//6,02 × 10^{23}}} ≈ 3 × 10^{−23} g.'},
 {q:'1 mol de fer (56 g) et 1 mol d’eau (18 g) contiennent :',ok:'le même nombre d’entités',no:[['plus d’entités dans le fer, plus lourd','Une mole contient toujours N_{A} entités.'],['plus d’entités dans l’eau','La masse change, pas le nombre.'],['le même volume','Le fer et l’eau n’ont pas la même masse volumique.']],ex:'Une mole, c’est 6,02 × 10^{23} entités, quelle que soit l’espèce.'}],
exos:[
 {t:'Le glucose',e:'Un morceau de sucre contient 9 g de glucose C_{6}H_{12}O_{6}. C = 12, H = 1, O = 16 g/mol.',q:['1. Calculer la masse molaire du glucose.','2. Calculer la quantité de matière de glucose.','3. Combien de molécules contient-il ?','4. Combien d’atomes de carbone ?'],ind:'Chaque molécule contient 6 atomes de carbone.',cor:[['M = 6 × 12 + 12 × 1 + 6 × 16 = 180 g/mol','On multiplie chaque masse atomique par son indice.'],['n = {{9//180}} = 0,05 mol','n = {{m//M}}.'],['N = 0,05 × 6,02 × 10^{23} ≈ 3,0 × 10^{22} molécules','N = n × N_{A}.'],['N_{C} = 6 × 3,0 × 10^{22} ≈ 1,8 × 10^{23} atomes','Six atomes de carbone par molécule.']],pi:'Le nombre d’atomes de carbone n’est pas le nombre de molécules : multiplie par 6.'},
 {t:'La bouteille de gaz',e:'Une bouteille contient 6 kg de butane C_{4}H_{10}. C = 12, H = 1 g/mol, V_{m} = 22,4 L/mol.',q:['1. Calculer la quantité de matière de butane.','2. Quel volume occuperait ce gaz dans les conditions normales ?','3. Calculer sa densité par rapport à l’air. Où s’accumule-t-il en cas de fuite ?'],ind:'Convertis 6 kg en grammes.',cor:[['M = 4 × 12 + 10 = 58 g/mol, n = {{6 000//58}} ≈ 103 mol','6 kg = 6 000 g.'],['V = 103 × 22,4 ≈ 2 300 L, soit 2,3 m³','Dans la bouteille, il est comprimé et liquéfié.'],['d = {{58//29}} = 2','Deux fois plus lourd que l’air.'],['Il s’accumule au ras du sol : il faut aérer par le bas','Un gaz de densité supérieure à 1 descend.']],pi:'La masse doit être en grammes si M est en g/mol : avec 6, tu trouverais 1 000 fois moins.'},
 {t:'Comparer trois métaux',e:'On dispose de 10 g de fer (56 g/mol), 10 g d’aluminium (27 g/mol) et 10 g de cuivre (63,5 g/mol).',q:['1. Calculer la quantité de matière de chaque métal.','2. Quel échantillon contient le plus d’atomes ?','3. Quelle masse de cuivre contient autant d’atomes que les 10 g d’aluminium ?'],ind:'Même masse, mais pas même nombre d’atomes.',cor:[['n(Fe) = {{10//56}} ≈ 0,179 mol ; n(Al) ≈ 0,370 mol ; n(Cu) ≈ 0,157 mol','n = {{m//M}}.'],['L’aluminium, dont les atomes sont les plus légers','Plus de moles, donc plus d’atomes.'],['m(Cu) = 0,370 × 63,5 ≈ 23,5 g','Même nombre d’atomes, donc même quantité de matière.']],pi:'Le plus d’atomes ne va pas avec la plus grande masse molaire, mais avec la plus petite.'}]
},
suit:{
idee:'Une suite, c’est une **liste de nombres qui se construit pas à pas** : chaque terme se déduit du précédent, ou d’une formule en n. Les deux suites les plus simples ajoutent toujours la même chose, ou multiplient toujours par le même nombre.',
blocs:[
{t:'La tirelire et la rumeur',p:[
 'Awa met 500 F dans sa tirelire le premier jour, puis 200 F chaque jour : 500, 700, 900, 1100… On **ajoute** toujours 200 : c’est une suite **arithmétique** de raison 200.',
 'Une rumeur : une personne la raconte à 2 autres, qui la racontent chacune à 2 autres… 1, 2, 4, 8, 16… On **multiplie** toujours par 2 : c’est une suite **géométrique** de raison 2. Elle paraît lente au début, mais elle finit par dépasser n’importe quelle suite arithmétique.']},
{t:'Deux façons de définir une suite',ol:[
 'Formule explicite : u_{n} = 2n + 1. On calcule directement n’importe quel terme : u_{0} = 1, u_{10} = 21.',
 'Relation de récurrence : u_{0} = 3 et u_{n+1} = 2u_{n} − 1. Il faut calculer les termes un par un : u_{1} = 5, u_{2} = 9, u_{3} = 17.',
 'On représente une suite par les points (n ; u_{n}), qui ne sont pas reliés : n ne prend que des valeurs entières.',
 'Attention à la notation : u_{n+1} est le terme suivant, pas u_{n} + 1. Pour u_{n} = n², u_{n+1} = (n + 1)² = n² + 2n + 1.']},
{t:'Manipule : ajouter ou multiplier',w:'suite',p:[
 'Choisis le type de suite, le premier terme et la raison. Les termes s’empilent comme des barres. Une suite arithmétique monte ou descend en escalier régulier : ses points sont alignés. Une suite géométrique accélère, ou s’écrase vers 0 quand la raison est comprise entre −1 et 1.']},
{t:'Pourquoi u_{n} = u_{0} + nr et u_{n} = u_{0} × q^{n}',ol:[
 'Pour aller de u_{0} à u_{n}, on fait n pas.',
 'Arithmétique : chaque pas ajoute r, donc n pas ajoutent n × r. D’où u_{n} = u_{0} + nr.',
 'Géométrique : chaque pas multiplie par q, donc n pas multiplient par q × q × … × q = q^{n}. D’où u_{n} = u_{0} × q^{n}.',
 'Même idée entre deux termes quelconques : u_{n} = u_{p} + (n − p)r, et v_{n} = v_{p} × q^{n−p}.']},
{t:'Reconnaître une suite arithmétique ou géométrique',ol:[
 'Calculer u_{n+1} − u_{n} : si c’est une constante r, la suite est arithmétique de raison r.',
 'Calculer {{u_{n+1}//u_{n}}}, si les termes ne sont pas nuls : si c’est une constante q, la suite est géométrique de raison q.',
 'u_{n} = 3n − 2 : u_{n+1} − u_{n} = 3. Arithmétique de raison 3.',
 'v_{n} = 5 × 2^{n} : {{v_{n+1}//v_{n}}} = 2. Géométrique de raison 2.',
 'w_{n} = n² : w_{0} = 0, w_{1} = 1, w_{2} = 4. Les écarts 1 et 3 diffèrent : pas arithmétique. w_{0} = 0 et w_{1} ≠ 0 : pas géométrique. Trois termes suffisent pour prouver que ce n’est pas le cas.']},
{t:'L’astuce du jeune Gauss',w:'gauss',p:[
 'Pour calculer 1 + 2 + … + n, empile les termes en escalier, puis pose dessus le même escalier retourné. Les deux forment un rectangle de n colonnes et de n + 1 lignes : 2S = n(n + 1), donc S = {{n(n + 1)//2}}.',
 'La même idée marche pour toute suite arithmétique : somme = nombre de termes × {{premier + dernier//2}}.']},
{t:'Somme des termes d’une suite géométrique',p:[
 'Pour q ≠ 1 : u_{0} + u_{1} + … + u_{n} = u_{0} × {{1 − q^{n+1}//1 − q}}. On multiplie la somme S par q : qS = u_{1} + … + u_{n+1}. En soustrayant, presque tout se simplifie : S − qS = u_{0} − u_{n+1}, d’où la formule.',
 'Exemple : 1 + 2 + 4 + … + 2⁹ = {{1 − 2^{10}//1 − 2}} = 1 023. La formule compte n + 1 termes, de u_{0} à u_{n} : pour dix termes, l’exposant est 10. La légende de l’échiquier, avec 1 grain sur la première case et le double sur chaque case suivante, demande 2^{64} − 1 grains, bien plus que toute la récolte mondiale.']},
{t:'Monter ou descendre',p:[
 'Pour savoir si une suite monte ou descend, on étudie le signe de u_{n+1} − u_{n}. Positif pour tout n : la suite est croissante. Négatif : décroissante.',
 'Pour une suite arithmétique, cette différence vaut r : le signe de r décide. Pour une suite géométrique à termes positifs, on compare q à 1 : si q > 1 elle croît, si 0 < q < 1 elle décroît et tend vers 0.']},
{t:'Pourcentages et suites géométriques',p:[
 'Augmenter de t %, c’est multiplier par 1 + {{t//100}} ; diminuer de t %, c’est multiplier par 1 − {{t//100}}. Une hausse de 10 % multiplie par 1,1, une baisse de 20 % par 0,8. Des hausses répétées donnent donc une suite géométrique.',
 'Exemple : 100 000 F placés à 5 % par an, intérêts compris, donnent u_{n} = 100 000 × 1,05^{n}. Après 10 ans : environ 162 889 F. Avec des intérêts simples, de 5 000 F par an sans les réinvestir, on aurait une suite arithmétique : 150 000 F seulement.',
 'Quand n devient très grand, q^{n} devient aussi grand qu’on veut si q > 1, et se rapproche de 0 si 0 < q < 1.']}],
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
 {q:'u_{0} = 500 et u_{n+1} = u_{n} + 200. La suite (u_{n}) est :',ok:'arithmétique de raison 200',no:[['géométrique de raison 200','On ajoute 200 à chaque pas : la suite est arithmétique.'],['arithmétique de raison 500','500 est le premier terme. La raison est ce que l’on ajoute.'],['géométrique de raison 2','On ne multiplie pas : 500, 700, 900…']],ex:'Chaque terme s’obtient en ajoutant le même nombre, 200 : c’est la raison.'},
 {q:'u_{n} = 3 + 2n. u_{10} vaut :',ok:'23',no:[['50','On multiplie la raison par n, puis on ajoute 3 : 3 + 20.'],['25','3 + 2 × 10 = 23 : tu as compté un pas de trop.'],['32','On ne multiplie pas 3 par 10.']],ex:'On remplace n par 10 : u_{10} = 3 + 2 × 10 = 23.'},
 {q:'(u_{n}) est arithmétique de raison 3 et u_{1} = 5. u_{10} vaut :',p:1,ok:'32',no:[['35','De u_{1} à u_{10}, il y a 9 pas, pas 10 : u_{10} = 5 + 9 × 3.'],['30','Il faut partir du premier terme connu : 5 + 9 × 3.'],['15','On ajoute la raison à chaque pas, on ne multiplie pas 5 par 3.']],ex:'u_{n} = u_{p} + (n − p)r : u_{10} = u_{1} + 9 × 3 = 32.'},
 {q:'u_{0} = 3 et u_{n+1} = 2u_{n}. u_{4} vaut :',ok:'48',no:[['24','24 = 3 × 2³, c’est u_{3}. u_{4} = 3 × 2⁴.'],['11','On multiplie par 2 à chaque pas, on n’ajoute pas 2.'],['1 296','On ne calcule pas (3 × 2)⁴ : seul 2 est à la puissance 4.']],ex:'u_{n} = u_{0} × q^{n} = 3 × 2⁴ = 3 × 16 = 48.'},
 {q:'Une population de 2 000 individus augmente de 10 % par an. Après n années, elle vaut :',p:1,ok:'2 000 × 1,1^{n}',no:[['2 000 × 0,1^{n}','Augmenter de 10 %, c’est multiplier par 1 + 0,1 = 1,1.'],['2 000 + 200n','Ce serait une hausse fixe de 200 par an. Une hausse de 10 % grossit chaque année.'],['2 000 × 1,1n','La raison est en exposant : 1,1^{n}.']],ex:'Chaque année, on multiplie par 1,1 : suite géométrique de raison 1,1.'},
 {q:'u_{n} = 5 × 0,8^{n}. La suite est :',ok:'décroissante',no:[['croissante','0 < q = 0,8 < 1 : chaque terme est plus petit que le précédent.'],['constante','q ≠ 1 : les termes changent.'],['arithmétique','On multiplie par 0,8 : elle est géométrique.']],ex:'Termes positifs et 0 < q < 1 : u_{n+1} = 0,8 u_{n} < u_{n}.'},
 {q:'u_{n} = n² − 4n. u_{n+1} − u_{n} est égal à :',ok:'2n − 3',no:[['2n + 1','Il manque −4(n + 1) + 4n = −4.'],['1','On développe (n + 1)² = n² + 2n + 1.'],['−4','Il manque le terme 2n + 1 qui vient du carré.']],ex:'(n + 1)² − 4(n + 1) − n² + 4n = 2n + 1 − 4 = 2n − 3.'},
 {q:'Avec u_{n+1} − u_{n} = 2n − 3, à partir de n = 2, la suite est :',ok:'croissante',no:[['décroissante','Pour n ≥ 2, 2n − 3 ≥ 1 > 0.'],['constante','2n − 3 n’est jamais nul pour un entier n.'],['ni croissante ni décroissante','À partir de n = 2, la différence garde le même signe, positif.']],ex:'Le signe de u_{n+1} − u_{n} donne le sens de variation : ici positif dès n = 2.'},
 {q:'1 + 2 + 3 + … + 100 vaut :',ok:'5 050',no:[['10 100','C’est 2S = 100 × 101 : il faut diviser par 2.'],['5 000','{{100 × 101//2}} = 5 050.'],['4 950','C’est la somme jusqu’à 99.']],ex:'L’astuce de Gauss : {{n(n + 1)//2}} = {{100 × 101//2}} = 5 050.'},
 {q:'La somme 3 + 7 + 11 + … + 43, de raison 4, vaut :',p:1,ok:'253',no:[['230','Il y a 11 termes, pas 10 : {{43 − 3//4}} + 1 = 11.'],['46','C’est premier + dernier : il faut multiplier par le nombre de termes, puis diviser par 2.'],['506','On divise par 2 : 11 × {{46//2}}.']],ex:'Somme = nombre de termes × {{premier + dernier//2}} = 11 × 23 = 253.'},
 {q:'1 + 2 + 4 + … + 2^{9} vaut :',ok:'1 023',no:[['1 024','C’est 2^{10}. La somme vaut {{1 − 2^{10}//1 − 2}} = 2^{10} − 1.'],['512','C’est le dernier terme, 2^{9}.'],['2 047','C’est la somme jusqu’à 2^{10}.']],ex:'10 termes géométriques de raison 2 : {{1 − 2^{10}//1 − 2}} = 1 023.'},
 {q:'Si 0 < q < 1, q^{n} tend vers :',ok:'0',no:[['+∞','Multiplier sans cesse par un nombre plus petit que 1 écrase les termes : 0,5 ; 0,25 ; 0,125…'],['1','q^{n} s’éloigne de 1 : 0,9^{10} ≈ 0,35.'],['q','q^{n} change avec n.']],ex:'Si q > 1, q^{n} tend vers +∞. Si −1 < q < 1, q^{n} tend vers 0.'},
 {q:'La suite définie par u_{0} = 1 et u_{n+1} = u_{n} + 2 est donnée :',ok:'par récurrence',no:[['par une formule explicite','Une formule explicite donne u_{n} directement en fonction de n, comme u_{n} = 1 + 2n.'],['comme suite géométrique','On ajoute 2 : elle est arithmétique.'],['de façon incalculable','On calcule de proche en proche : 1, 3, 5, 7…']],ex:'Chaque terme est calculé à partir du précédent : c’est une relation de récurrence.'}],
exos:[
 {t:'Suite arithmétique',e:'(u_{n}) est arithmétique, u_{3} = 11 et u_{8} = 26.',q:['1. Calculer la raison r et u_{0}.','2. Exprimer u_{n} en fonction de n.','3. Calculer S = u_{0} + u_{1} + … + u_{20}.'],ind:'u_{n} = u_{p} + (n − p)r.',cor:[['u_{8} = u_{3} + 5r, donc 26 = 11 + 5r','De u_{3} à u_{8}, il y a 5 pas.'],['r = 3','15 ÷ 5 = 3.'],['u_{0} = 11 − 3 × 3 = 2','On recule de 3 pas.'],['u_{n} = 2 + 3n','u_{n} = u_{0} + nr.'],['u_{20} = 62 et S = 21 × {{2 + 62//2}} = 672','De u_{0} à u_{20}, il y a 21 termes.']],pi:'De u_{0} à u_{20}, il y a 21 termes, pas 20.'},
 {t:'Un placement',e:'On place 100 000 F à 5 % d’intérêts composés par an. u_{n} est le capital après n années, u_{0} = 100 000.',q:['1. Exprimer u_{n+1} en fonction de u_{n}.','2. En déduire u_{n} en fonction de n.','3. Calculer u_{10}, arrondi au franc.'],ind:'Une hausse de 5 % multiplie par 1,05.',cor:[['u_{n+1} = 1,05 × u_{n}','Ajouter 5 %, c’est multiplier par 1 + {{5//100}}.'],['(u_{n}) est géométrique de raison 1,05','On multiplie toujours par le même nombre.'],['u_{n} = 100 000 × 1,05^{n}','u_{n} = u_{0} × q^{n}.'],['u_{10} = 100 000 × 1,05^{10} ≈ 162 889 F','1,05^{10} ≈ 1,628 9.']],pi:'Les pourcentages ne s’ajoutent pas : 5 % par an pendant 10 ans ne fait pas 50 %, mais environ 63 %.'},
 {t:'Sens de variation et somme',e:'u_{n} = 3 × 2^{n}.',q:['1. Montrer que (u_{n}) est géométrique et donner sa raison.','2. Étudier son sens de variation.','3. Calculer u_{0} + u_{1} + … + u_{9}.'],ind:'Calcule u_{n+1} et compare-le à u_{n}.',cor:[['u_{n+1} = 3 × 2^{n+1} = 2 × u_{n}','Raison q = 2, premier terme u_{0} = 3.'],['Termes positifs et q = 2 > 1 : la suite est croissante','On peut aussi voir que u_{n+1} − u_{n} = u_{n} > 0.'],['Somme = u_{0} × {{1 − q^{10}//1 − q}}','10 termes, de u_{0} à u_{9}.'],['3 × {{1 − 1 024//1 − 2}} = 3 × 1 023 = 3 069','2^{10} = 1 024.']],pi:'De u_{0} à u_{9}, il y a 10 termes : l’exposant de la formule est 10, pas 9.'}]
},

denb:{
idee:'Dénombrer, c’est **compter sans tout écrire**. Deux questions suffisent pour choisir la bonne formule : l’ordre compte-t-il ? Peut-on répéter un élément ?',
blocs:[
{t:'Le menu du restaurant',fig:'arbre',p:[
 'Un restaurant propose 2 entrées, 3 plats et 2 desserts. Combien de menus différents ? Pour chaque entrée, on a 3 plats, et pour chaque plat, 2 desserts : 2 × 3 × 2 = 12 menus.',
 'C’est le **principe multiplicatif** : quand un choix se fait en plusieurs étapes, on multiplie les nombres de possibilités. L’arbre le montre : chaque branche se divise en autant de branches que de possibilités.']},
{t:'Compter avec des ensembles',p:[
 'Si deux cas ne peuvent pas se produire en même temps, on additionne leurs nombres : c’est le **principe additif**. Un élève choisit un livre parmi 5 romans ou 3 BD : 5 + 3 = 8 choix.',
 'Si les cas se chevauchent, on retire ce qui a été compté deux fois : card(A ∪ B) = card(A) + card(B) − card(A ∩ B). Dans une classe de 40 élèves, 25 jouent au football, 18 au basket et 8 aux deux : 25 + 18 − 8 = 35 font au moins un des deux sports, et 5 n’en font aucun.',
 'Pour compter des couples, comme les résultats de deux dés, un tableau à double entrée montre les 6 × 6 = 36 cas.']},
{t:'Manipule : l’ordre compte-t-il ? Peut-on répéter ?',w:'denb',p:[
 'On tire p lettres parmi A, B, C, D, E. Choisis la façon de tirer et regarde la liste complète des résultats se construire. Compare les trois nombres pour p = 2 : 25, 20 et 10. Pourquoi 20 est-il le double de 10 ?']},
{t:'Reconnaître la situation',ol:[
 'Deux questions : l’ordre compte-t-il ? Peut-on répéter un même élément ?',
 'Code de carte à 4 chiffres : ordre et répétitions, 10⁴ = 10 000 codes.',
 'Podium de 3 coureurs parmi 8 : ordre, sans répétition, A_{8}^{3} = 8 × 7 × 6 = 336.',
 'Groupe de 3 élèves parmi 8 : sans ordre, sans répétition, C_{8}^{3} = {{336//6}} = 56.',
 'Ranger 5 livres sur une étagère : toutes les places, toutes différentes, 5! = 120.']},
{t:'Pourquoi on divise par p!',ol:[
 'Un arrangement est un tirage où l’ordre compte : AB et BA sont différents. Il y en a A_{n}^{p} = n × (n − 1) × … × (n − p + 1) : n choix pour le premier, un de moins pour chaque suivant.',
 'Une combinaison oublie l’ordre : {A ; B} est un seul groupe.',
 'Chaque groupe de p éléments peut être rangé de p! façons : il apparaît donc p! fois parmi les arrangements.',
 'Il y a ainsi p! fois moins de combinaisons : C_{n}^{p} = {{A_{n}^{p}//p!}}.']},
{t:'Calculer vite les combinaisons',ol:[
 'C_{n}^{0} = 1, C_{n}^{1} = n, C_{n}^{2} = {{n(n − 1)//2}}.',
 'C_{n}^{p} = C_{n}^{n−p} : choisir les p élus, c’est choisir les n − p exclus. C_{10}^{8} = C_{10}^{2} = 45.',
 'Pour calculer, on simplifie avant de multiplier : C_{10}^{3} = {{10 × 9 × 8//3 × 2 × 1}} = 120.',
 'Nombre de mains de 5 cartes dans un jeu de 32 : C_{32}^{5} = 201 376.']},
{t:'Le triangle de Pascal',fig:'pascal',p:[
 'Pour choisir p élèves parmi n, pense à un élève précis, Moussa. Soit il est choisi, et il reste p − 1 élèves à choisir parmi les n − 1 autres ; soit il ne l’est pas, et il faut en choisir p parmi les n − 1 autres. D’où C_{n}^{p} = C_{n−1}^{p−1} + C_{n−1}^{p}.',
 'Dans le triangle, chaque nombre est la somme des deux nombres situés au-dessus de lui, et la ligne n donne les C_{n}^{p}. Chaque ligne est symétrique : C_{n}^{p} = C_{n}^{n−p}, car choisir les p élèves qu’on prend, c’est choisir les n − p qu’on laisse.']},
{t:'Tirages dans une urne',ol:[
 'Une urne contient 5 boules rouges et 3 noires. On en tire 2 simultanément : C_{8}^{2} = 28 tirages.',
 'Deux rouges : C_{5}^{2} = 10. Une de chaque couleur : 5 × 3 = 15. Deux noires : C_{3}^{2} = 3. Contrôle : 10 + 15 + 3 = 28.',
 'Au moins une noire : on compte le contraire, deux rouges, et on retire : 28 − 10 = 18.',
 'Tirages successifs sans remise, l’ordre comptant : 8 × 7 = 56. Avec remise : 8 × 8 = 64.']},
{t:'La formule du binôme',p:[
 'Les nombres du triangle de Pascal servent aussi à développer : (a + b)^{n} = C_{n}^{0} a^{n} + C_{n}^{1} a^{n−1}b + … + C_{n}^{n} b^{n}. Chaque terme a^{n−p}b^{p} apparaît autant de fois qu’il y a de façons de choisir les p facteurs qui donnent b.',
 'Avec la ligne 1, 3, 3, 1 : (a + b)³ = a³ + 3a²b + 3ab² + b³. Avec la ligne 1, 4, 6, 4, 1 : (x + 1)⁴ = x⁴ + 4x³ + 6x² + 4x + 1.']}],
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
 {q:'Un menu comprend une entrée parmi 3, un plat parmi 4 et un dessert parmi 2. Combien de menus ?',ok:'24',no:[['9','On multiplie les possibilités, on ne les ajoute pas.'],['12','Il manque le choix du dessert : 3 × 4 × 2.'],['36','Il y a 2 desserts, pas 3.']],ex:'Principe multiplicatif : 3 × 4 × 2 = 24. Chaque branche de l’arbre est un menu.'},
 {q:'Combien de codes de 4 chiffres, de 0 à 9, avec répétitions permises ?',ok:'10 000',no:[['5 040','C’est le nombre de codes sans répétition : 10 × 9 × 8 × 7.'],['40','On multiplie 10 quatre fois : 10⁴, pas 10 × 4.'],['210','C’est C_{10}^{4}, quand l’ordre ne compte pas.']],ex:'4 positions, 10 choix pour chacune : 10⁴ = 10 000.'},
 {q:'5! vaut :',ok:'120',no:[['15','5! est un produit : 5 × 4 × 3 × 2 × 1.'],['25','5! n’est pas 5².'],['60','Il manque le facteur 2 : 5 × 4 × 3 = 60.']],ex:'5! = 5 × 4 × 3 × 2 × 1 = 120 : le nombre de façons de ranger 5 objets.'},
 {q:'0! vaut :',p:1,ok:'1',no:[['0','Par convention, 0! = 1 : il y a une seule façon de ranger zéro objet.'],['rien, il n’est pas défini','0! est défini : il vaut 1.'],['−1','Une factorielle n’est jamais négative.']],ex:'0! = 1, ce qui rend les formules vraies dans tous les cas : C_{n}^{0} = {{n!//0! n!}} = 1.'},
 {q:'A_{5}^{2} vaut :',ok:'20',no:[['10','C’est C_{5}^{2}. Dans un arrangement, l’ordre compte : AB ≠ BA.'],['25','C’est 5² : il faudrait autoriser les répétitions.'],['120','C’est 5!.']],ex:'5 choix pour le premier, 4 pour le second : 5 × 4 = 20.'},
 {q:'C_{5}^{2} vaut :',ok:'10',no:[['20','C’est A_{5}^{2} : on divise par 2! = 2 pour oublier l’ordre.'],['5','C’est C_{5}^{1}.'],['25','5² compte les listes ordonnées avec répétition.']],ex:'C_{5}^{2} = {{A_{5}^{2}//2!}} = {{20//2}} = 10 : chaque paire était comptée deux fois.'},
 {q:'On élit un président et un trésorier parmi 10 personnes. Combien de possibilités ?',p:1,ok:'90',no:[['45','Les rôles sont différents : l’ordre compte, c’est A_{10}^{2}.'],['100','Une même personne ne peut pas avoir les deux rôles.'],['20','On multiplie 10 × 9, on n’additionne pas.']],ex:'10 choix pour le président, puis 9 pour le trésorier : 90.'},
 {q:'On choisit 3 élèves parmi 10 pour former une équipe. Combien de possibilités ?',ok:'120',no:[['720','C’est A_{10}^{3}. Dans une équipe, l’ordre ne compte pas : on divise par 3! = 6.'],['1 000','Un élève ne peut pas être choisi deux fois.'],['30','On ne multiplie pas 10 par 3.']],ex:'C_{10}^{3} = {{10 × 9 × 8//3 × 2 × 1}} = 120.'},
 {q:'Combien d’anagrammes a le mot MATHS, dont les 5 lettres sont différentes ?',ok:'120',no:[['25','On range 5 lettres : 5!, pas 5².'],['3 125','5⁵ réutiliserait des lettres.'],['60','5 × 4 × 3 : toutes les lettres n’ont pas été placées.']],ex:'Une anagramme est une permutation des 5 lettres : 5! = 120.'},
 {q:'C_{10}^{8} est égal à :',ok:'C_{10}^{2}',no:[['C_{8}^{10}','On ne peut pas choisir 10 objets parmi 8.'],['C_{10}^{10}','C_{10}^{10} = 1.'],['A_{10}^{8}','A_{10}^{8} est bien plus grand : il tient compte de l’ordre.']],ex:'Choisir les 8 que l’on garde revient à choisir les 2 que l’on laisse : C_{n}^{p} = C_{n}^{n−p} = 45.'},
 {q:'C_{5}^{2} + C_{5}^{3} est égal à :',ok:'C_{6}^{3}',no:[['C_{10}^{5}','On n’ajoute pas les indices : C_{n}^{p−1} + C_{n}^{p} = C_{n+1}^{p}.'],['C_{5}^{5}','C_{5}^{5} = 1, alors que la somme vaut 20.'],['C_{6}^{2}','C_{6}^{2} = 15, alors que la somme vaut 10 + 10 = 20.']],ex:'Triangle de Pascal : C_{5}^{2} + C_{5}^{3} = C_{6}^{3} = 20.'},
 {q:'Combien de mains de 2 cartes peut-on former avec un jeu de 32 cartes ?',p:1,ok:'496',no:[['992','C’est A_{32}^{2}. Une main ne dépend pas de l’ordre : on divise par 2.'],['1 024','32² : on ne peut pas tirer deux fois la même carte.'],['64','On ne fait pas 32 × 2.']],ex:'C_{32}^{2} = {{32 × 31//2}} = 496.'}],
exos:[
 {t:'Avec ou sans ordre',e:'Une classe compte 20 élèves.',q:['1. De combien de façons peut-on élire un délégué et un suppléant ?','2. De combien de façons peut-on choisir 2 élèves pour ranger la salle ?','3. Pourquoi le premier résultat est-il le double du second ?'],ind:'Demande-toi si échanger deux élèves change le résultat.',cor:[['20 × 19 = 380','Les rôles sont différents : l’ordre compte, c’est A_{20}^{2}.'],['C_{20}^{2} = {{20 × 19//2}} = 190','Sans rôle, {Awa ; Moussa} et {Moussa ; Awa} sont le même groupe.'],['Chaque paire donne 2 élections','Awa délégué et Moussa suppléant, ou l’inverse : 2! = 2 ordres.']],pi:'Un même élève ne peut pas être choisi deux fois : 20 × 19, pas 20 × 20.'},
 {t:'Former un comité',e:'Une association compte 10 hommes et 8 femmes. On forme un comité de 4 personnes.',q:['1. Combien de comités possibles ?','2. Combien de comités de 2 hommes et 2 femmes ?','3. Combien de comités avec au moins une femme ?'],ind:'Pour « au moins une », passe par le contraire.',cor:[['C_{18}^{4} = {{18 × 17 × 16 × 15//24}} = 3 060','4 personnes parmi 18, sans ordre.'],['C_{10}^{2} × C_{8}^{2} = 45 × 28 = 1 260','Principe multiplicatif : on choisit les hommes, puis les femmes.'],['Comités sans femme : C_{10}^{4} = 210','Le contraire de « au moins une femme » est « que des hommes ».'],['3 060 − 210 = 2 850','On retire les cas contraires du total.']],pi:'Additionner les cas « 1 femme », « 2 femmes »… marche aussi, mais c’est plus long et on oublie facilement un cas.'},
 {t:'Codes',e:'Un code est formé de 3 lettres de l’alphabet (26 lettres), suivies de 2 chiffres.',q:['1. Combien de codes si les répétitions sont permises ?','2. Combien si les 3 lettres sont différentes et les 2 chiffres aussi ?'],ind:'Un code est une liste ordonnée : l’ordre compte.',cor:[['26³ × 10² = 17 576 × 100 = 1 757 600','n^{p} pour les lettres et pour les chiffres, puis on multiplie.'],['Lettres différentes : 26 × 25 × 24 = 15 600','Un choix de moins à chaque étape.'],['Chiffres différents : 10 × 9 = 90','12 et 21 sont deux codes différents.'],['15 600 × 90 = 1 404 000','Principe multiplicatif.']],pi:'Un code n’est pas une combinaison : ABC et CBA sont deux codes différents, on ne divise pas par 3!.'}]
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
{t:'Écrire l’équation d’un cercle',ol:[
 'Centre Ω(2 ; −1), rayon 3 : (x − 2)² + (y + 1)² = 9. En développant : x² + y² − 4x + 2y − 4 = 0.',
 'Centre Ω et passant par A : le rayon vaut ΩA. Ω(1 ; 1) et A(4 ; 5) donnent r = √(9 + 16) = 5.',
 'Cercle de diamètre [AB], avec A(1 ; 2) et B(5 ; 4) : [[MA]]·[[MB]] = 0 s’écrit (x − 1)(x − 5) + (y − 2)(y − 4) = 0.',
 'Contrôle : le centre est le milieu (3 ; 3) et le rayon vaut {{AB//2}} = √5. En développant, on retrouve (x − 3)² + (y − 3)² = 5.']},
{t:'Manipule : cercle, point ou rien ?',w:'cercq',p:[
 'Une équation x² + y² − 2ax − 2by + c = 0 ne donne pas toujours un cercle. On complète les carrés : (x − a)² + (y − b)² = a² + b² − c. Si le membre de droite est positif, c’est le carré du rayon ; s’il est nul, il ne reste qu’un point ; s’il est négatif, aucun point, car une somme de carrés n’est jamais négative.',
 'Fais varier c et regarde le cercle rétrécir jusqu’à disparaître.']},
{t:'Voir un angle droit dans un cercle',p:[
 'Si [AB] est un diamètre, tout point M du cercle voit [AB] sous un angle droit : [[MA]] · [[MB]] = 0. Pourquoi ? Avec Ω, le milieu de [AB], [[MA]] · [[MB]] = ([[MΩ]] + [[ΩA]]) · ([[MΩ]] − [[ΩA]]) = MΩ² − ΩA².',
 'Ce résultat est nul exactement quand MΩ = ΩA, c’est-à-dire quand M est sur le cercle de diamètre [AB].']},
{t:'Vecteur normal et distance à une droite',p:[
 'Pour la droite ax + by + c = 0, le vecteur [[n]](a ; b) est **normal** : il est perpendiculaire au vecteur directeur (−b ; a), car a(−b) + ba = 0.',
 'La distance d’un point M_{0}(x_{0} ; y_{0}) à la droite vaut d = {{|ax_{0} + by_{0} + c|//√(a² + b²)}}. Une droite est tangente à un cercle exactement quand la distance du centre à la droite vaut le rayon.']},
{t:'La tangente en un point du cercle',p:[
 'La tangente au cercle de centre Ω au point A est la droite qui passe par A, perpendiculaire au rayon [ΩA]. Un point M est sur cette tangente si [[ΩA]]·[[AM]] = 0 : [[ΩA]] est un vecteur normal.'],ol:[
 'Cercle de centre Ω(1 ; 1) passant par A(4 ; 5) : [[ΩA]](3 ; 4).',
 '[[AM]](x − 4 ; y − 5) : 3(x − 4) + 4(y − 5) = 0, soit 3x + 4y − 32 = 0.',
 'Contrôle : la distance de Ω à cette droite vaut {{|3 + 4 − 32|//5}} = 5, égale au rayon.']},
{t:'Une droite et un cercle',p:[
 'Pour savoir si une droite coupe un cercle de centre Ω et de rayon r, on compare la distance d de Ω à la droite au rayon. Si d > r, ils n’ont aucun point commun. Si d = r, la droite est tangente. Si d < r, elle coupe le cercle en deux points.',
 'Exemple : cercle (x − 1)² + (y − 2)² = 4 et droite x + y + 1 = 0. d = {{|1 + 2 + 1|//√2}} = 2√2 ≈ 2,83 > 2 : pas de point commun. Pour trouver les points d’intersection quand d < r, on exprime y en fonction de x dans l’équation de la droite, puis on remplace dans celle du cercle : on obtient une équation du second degré.']}],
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
 {q:'[[u]](3 ; −2) et [[v]](4 ; 6) sont :',ok:'orthogonaux',no:[['colinéaires','3 × 6 − (−2) × 4 = 26 ≠ 0.'],['de même norme','‖[[u]]‖ = √13 et ‖[[v]]‖ = √52.'],['égaux','Leurs coordonnées sont différentes.']],ex:'xx′ + yy′ = 12 − 12 = 0 : les vecteurs sont orthogonaux.'},
 {q:'La norme de [[u]](−3 ; 4) vaut :',ok:'5',no:[['1','On ne fait pas −3 + 4 : ‖[[u]]‖ = √(x² + y²).'],['7','On additionne les carrés, pas les valeurs absolues.'],['25','25 est le carré de la norme.']],ex:'‖[[u]]‖ = √(9 + 16) = 5.'},
 {q:'Le cercle de centre Ω(2 ; −1) et de rayon 3 a pour équation :',p:1,ok:'(x − 2)² + (y + 1)² = 9',no:[['(x + 2)² + (y − 1)² = 9','Signes inversés : on écrit x − a avec a = 2, et y − b avec b = −1.'],['(x − 2)² + (y + 1)² = 3','Le membre de droite est r² = 9.'],['(x − 2)² − (y + 1)² = 9','C’est une somme de carrés : ΩM² = (x − a)² + (y − b)².']],ex:'ΩM² = r² s’écrit (x − 2)² + (y − (−1))² = 3².'},
 {q:'(x + 3)² + (y − 4)² = 25 est l’équation du cercle :',ok:'de centre (−3 ; 4) et de rayon 5',no:[['de centre (3 ; −4) et de rayon 5','x + 3 = x − (−3) : l’abscisse du centre est −3.'],['de centre (−3 ; 4) et de rayon 25','25 est r² : le rayon vaut 5.'],['de centre (3 ; 4) et de rayon 5','L’abscisse du centre est −3.']],ex:'On lit (x − a)² + (y − b)² = r² avec a = −3, b = 4 et r = 5.'},
 {q:'L’équation x² + y² − 4x + 6y + 4 = 0 représente :',ok:'le cercle de centre (2 ; −3) et de rayon 3',no:[['le cercle de centre (−2 ; 3) et de rayon 3','x² − 4x = (x − 2)² − 4 : l’abscisse du centre est 2.'],['le cercle de centre (2 ; −3) et de rayon 2','r² = 4 + 9 − 4 = 9, donc r = 3.'],['l’ensemble vide','a² + b² − c = 9 > 0 : c’est un vrai cercle.']],ex:'(x − 2)² − 4 + (y + 3)² − 9 + 4 = 0, soit (x − 2)² + (y + 3)² = 9.'},
 {q:'L’équation x² + y² − 2x + 4y + 6 = 0 représente :',p:1,ok:'l’ensemble vide',no:[['un cercle de rayon 1','On trouve (x − 1)² + (y + 2)² = −1 : une somme de carrés n’est jamais négative.'],['un seul point','Ce serait le cas si le membre de droite valait 0.'],['un cercle de rayon √6','Il faut compléter les carrés : 1 + 4 − 6 = −1.']],ex:'(x − 1)² + (y + 2)² = 1 + 4 − 6 = −1 < 0 : aucun point ne convient.'},
 {q:'Le cercle de diamètre [AB] est l’ensemble des points M tels que :',ok:'[[MA]] · [[MB]] = 0',no:[['MA = MB','C’est la médiatrice de [AB].'],['[[MA]] + [[MB]] = [[0]]','Seul le milieu de [AB] vérifie cela.'],['[[MA]] · [[MB]] = AB²','Sur ce cercle, l’angle AMB est droit : le produit est nul.']],ex:'Tout point du cercle voit le diamètre [AB] sous un angle droit.'},
 {q:'La droite 3x − 4y + 5 = 0 a pour vecteur normal :',p:1,ok:'(3 ; −4)',no:[['(4 ; 3)','(4 ; 3) = (−b ; a) est un vecteur directeur.'],['(−4 ; 3)','Le vecteur normal est (a ; b) = (3 ; −4).'],['(3 ; 5)','On ne prend pas le terme constant.']],ex:'Pour ax + by + c = 0, [[n]](a ; b) est normal : il est perpendiculaire au vecteur directeur (−b ; a).'},
 {q:'La distance de O(0 ; 0) à la droite 3x − 4y + 5 = 0 vaut :',ok:'1',no:[['5','Il faut diviser par √(3² + 4²) = 5.'],['{{5//7}}','On divise par √(a² + b²), pas par |a| + |b|.'],['−1','Une distance est positive : on prend la valeur absolue.']],ex:'d = {{|3 × 0 − 4 × 0 + 5|//√(9 + 16)}} = {{5//5}} = 1.'},
 {q:'Une droite est tangente à un cercle de centre Ω et de rayon r quand :',ok:'la distance de Ω à la droite vaut r',no:[['elle passe par Ω','Une droite qui passe par le centre coupe le cercle en deux points.'],['la distance de Ω à la droite vaut 0','Elle passe alors par le centre.'],['la distance de Ω à la droite est inférieure à r','Elle coupe alors le cercle en deux points.']],ex:'Distance < r : deux points communs. Distance = r : un seul, la droite est tangente. Distance > r : aucun.'},
 {q:'La tangente au cercle de centre Ω au point A est :',ok:'perpendiculaire à (ΩA)',no:[['parallèle à (ΩA)','Elle est perpendiculaire au rayon au point de contact.'],['la droite (ΩA)','(ΩA) coupe le cercle en deux points.'],['n’importe quelle droite passant par A','Une seule droite passant par A ne recoupe pas le cercle.']],ex:'[[ΩA]] est un vecteur normal à la tangente en A.'},
 {q:'A(1 ; 2) est sur un cercle de centre O(0 ; 0). La tangente en A a pour équation :',ok:'x + 2y − 5 = 0',no:[['2x − y = 0','C’est la droite (OA) elle-même.'],['x + 2y = 0','Elle doit passer par A : 1 + 4 ≠ 0.'],['2x + y − 4 = 0','[[OA]](1 ; 2) doit être normal : les coefficients de x et de y sont 1 et 2.']],ex:'[[OA]](1 ; 2) est normal, d’où x + 2y + c = 0. Elle passe par A : 1 + 4 + c = 0, donc c = −5.'}],
exos:[
 {t:'Reconnaître un cercle',e:'Déterminer l’ensemble des points M(x ; y) tels que x² + y² + 4x − 2y − 4 = 0.',q:['1. Compléter les carrés.','2. Conclure.','3. Le point A(1 ; 1) appartient-il à cet ensemble ?'],ind:'x² + 4x est le début de (x + 2)².',cor:[['x² + 4x = (x + 2)² − 4','On ajoute et on retire 4.'],['y² − 2y = (y − 1)² − 1','Même méthode.'],['(x + 2)² + (y − 1)² = 4 + 1 + 4 = 9','On fait passer les constantes à droite.'],['Cercle de centre Ω(−2 ; 1) et de rayon 3','9 > 0, donc r = √9 = 3.'],['(1 + 2)² + (1 − 1)² = 9 : A est sur le cercle','On remplace x et y par les coordonnées de A.']],pi:'Le centre est (−2 ; 1), pas (2 ; −1) : (x + 2)² = (x − (−2))².'},
 {t:'Distance et tangente',e:'Cercle C de centre Ω(1 ; 2) et de rayon 2. Droite D : 3x + 4y − 1 = 0.',q:['1. Calculer la distance de Ω à D.','2. Quelle est la position de D par rapport à C ?','3. Donner un vecteur normal à D.'],ind:'Compare la distance du centre à la droite avec le rayon.',cor:[['d = {{|3 × 1 + 4 × 2 − 1|//√(3² + 4²)}}','Distance d’un point à une droite.'],['d = {{10//5}} = 2','√25 = 5.'],['d = r : D est tangente à C','Un seul point commun.'],['[[n]](3 ; 4) est normal à D','Pour ax + by + c = 0, [[n]](a ; b).']],pi:'N’oublie pas la valeur absolue au numérateur : une distance n’est jamais négative.'},
 {t:'Cercle de diamètre [AB]',e:'A(−1 ; 0) et B(3 ; 2).',q:['1. Écrire [[MA]] · [[MB]] = 0 avec M(x ; y).','2. En déduire une équation du cercle de diamètre [AB].','3. Vérifier avec son centre et son rayon.'],ind:'M est sur ce cercle quand l’angle AMB est droit.',cor:[['[[MA]](−1 − x ; −y) et [[MB]](3 − x ; 2 − y)','Arrivée moins départ, en partant de M.'],['(−1 − x)(3 − x) + (−y)(2 − y) = 0','xx′ + yy′ = 0.'],['x² + y² − 2x − 2y − 3 = 0','(x + 1)(x − 3) + y(y − 2) = x² − 2x − 3 + y² − 2y.'],['Centre I(1 ; 1), milieu de [AB], et rayon {{√20//2}} = √5','AB² = 16 + 4 = 20, et le rayon est la moitié du diamètre.'],['(x − 1)² + (y − 1)² = 5 redonne x² + y² − 2x − 2y − 3 = 0','Les deux méthodes concordent.']],pi:'Le rayon est la moitié du diamètre : r = {{AB//2}}, pas AB.'}]
},

eel:{
idee:'Dans un circuit, l’énergie électrique **change de forme** : le générateur la fournit, les récepteurs la transforment en mouvement, en lumière ou en chaleur. Rien ne se perd : ce qui n’est pas utile part en chaleur.',
blocs:[
{t:'Ce que mesure le compteur',p:[
 'Le compteur électrique de la maison ne compte ni des volts ni des ampères, mais des **kilowattheures**. Un appareil de puissance P qui fonctionne pendant une durée t consomme l’énergie W = P × t. Un ventilateur de 50 W allumé 10 heures consomme 500 Wh, soit 0,5 kWh.',
 'En joules : 1 kWh = 1000 W × 3600 s = 3,6 × 10⁶ J. Le kilowattheure est simplement une unité plus pratique pour l’électricité de la maison.']},
{t:'Puissance reçue par un dipôle',p:[
 'Un dipôle traversé par un courant I, avec une tension U à ses bornes, reçoit la puissance P = U × I, en watts. Pendant une durée t, il reçoit l’énergie W = U × I × t, en joules si t est en secondes.',
 'Pour un conducteur ohmique, U = R I : P = R I² = {{U²//R}}. Toute cette énergie devient de la chaleur, c’est l’effet Joule. Il est utile dans un fer à repasser ou un chauffe-eau, mais il cause des pertes dans les fils et les moteurs.',
 'Exemple : une lampe marquée 220 V – 60 W est traversée par I = {{60//220}} ≈ 0,27 A. Sa résistance vaut R = {{220²//60}} ≈ 807 Ω.']},
{t:'Le générateur : ce qu’il produit, ce qu’il perd',p:[
 'Une pile ou une batterie transforme de l’énergie chimique en énergie électrique. Elle produit la puissance E I, mais elle en perd r I² dans sa propre résistance interne. Il reste, pour le circuit, U I = E I − r I².',
 'Son rendement vaut η = {{U I//E I}} = {{U//E}}. Exemple : une batterie de 12 V et 0,5 Ω qui débite 2 A produit 24 W, en perd 2 W et en fournit 22 W. Son rendement vaut {{22//24}} ≈ 92 %. Plus elle débite, plus elle perd.']},
{t:'Manipule : où part l’énergie ?',w:'bilan',p:[
 'Une batterie alimente un moteur qui soulève une charge. Alourdis la charge : le moteur ralentit, sa force contre-électromotrice baisse et le courant augmente. Les barres montrent où part chaque watt : chaleur dans la batterie, chaleur dans le moteur, travail utile.',
 'Bloque le moteur : il ne tourne plus, sa force contre-électromotrice disparaît, et toute l’énergie part en chaleur.']},
{t:'Pourquoi U = E′ + r′I pour un moteur',ol:[
 'Un moteur qui tourne produit lui-même une tension qui s’oppose au courant, comme une pile branchée à l’envers : c’est sa **force contre-électromotrice** E′.',
 'Il faut donc lui appliquer E′ pour qu’il tourne, plus r′I pour vaincre la résistance de ses bobinages : U = E′ + r′I.',
 'En multipliant par I : UI = E′I + r′I². La puissance reçue se partage entre la puissance utile E′I et les pertes par effet Joule r′I².']},
{t:'Mesurer E′ et r′',p:[
 'Pour trouver les deux caractéristiques d’un moteur, on fait deux mesures.'],ol:[
 'Moteur bloqué : il ne tourne pas, donc E′ = 0 et U = r′ I. Sous 2 V, il est traversé par 1 A : r′ = 2 Ω.',
 'Moteur en marche : sous 12 V, il est traversé par 1,5 A. E′ = U − r′ I = 12 − 2 × 1,5 = 9 V.',
 'Puissances : il reçoit U I = 18 W, en transforme E′ I = 13,5 W en travail mécanique et perd r′ I² = 4,5 W en chaleur.',
 'Rendement : η = {{E′//U}} = {{9//12}} = 75 %.']},
{t:'L’électrolyseur, un autre récepteur actif',p:[
 'Un électrolyseur, deux électrodes plongées dans une solution, transforme de l’énergie électrique en énergie chimique : il décompose l’eau, dépose un métal ou fabrique du chlore. Comme le moteur, il a une force contre-électromotrice E′ et une résistance r′, et U = E′ + r′ I.',
 'Tant que la tension appliquée reste inférieure à E′, presque aucun courant ne passe. Pour l’électrolyse de l’eau, il faut dépasser environ 1,5 à 2 V. La puissance E′ I sert à la réaction chimique, r′ I² chauffe la solution.']},
{t:'Le bilan du circuit complet',p:[
 'Le générateur fournit EI, en perd rI², et transmet UI au reste du circuit. Le moteur en transforme E′I en travail mécanique et perd r′I². Une résistance R en série transforme RI² en chaleur.',
 'Tout s’équilibre : EI = rI² + E′I + r′I² + RI². En divisant par I, on retrouve la loi de Pouillet généralisée : I = {{E − E′//r + r′ + R}}.']},
{t:'Un exemple complet',p:[
 'Une batterie (E = 24 V, r = 1 Ω) alimente en série un moteur (E′ = 18 V, r′ = 2 Ω) et une résistance R = 3 Ω.'],ol:[
 'Pouillet généralisée : I = {{24 − 18//1 + 2 + 3}} = 1 A.',
 'La batterie produit E I = 24 W et en perd r I² = 1 W.',
 'Le moteur transforme E′ I = 18 W en travail mécanique et perd r′ I² = 2 W. La résistance dissipe R I² = 3 W.',
 'Contrôle : 1 + 18 + 2 + 3 = 24 W. Rien ne se perd, rien ne se crée.',
 'Rendement du moteur : U_{moteur} = 18 + 2 × 1 = 20 V, η = {{18//20}} = 90 %. Rendement de l’ensemble : {{18//24}} = 75 %.']}],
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
 {q:'Un téléviseur de 100 W fonctionne pendant 5 h. Il consomme :',ok:'0,5 kWh',no:[['500 kWh','100 W = 0,1 kW : 0,1 × 5 = 0,5 kWh.'],['20 Wh','W = P × t : on multiplie, on ne divise pas.'],['0,05 kWh','100 × 5 = 500 Wh = 0,5 kWh.']],ex:'W = P × t = 100 W × 5 h = 500 Wh = 0,5 kWh.'},
 {q:'2 kWh valent :',ok:'7,2 × 10^{6} J',no:[['2 000 J','1 kWh = 1 000 W × 3 600 s.'],['7 200 J','Il faut des watts et des secondes : 2 000 W × 3 600 s.'],['120 000 J','1 h = 3 600 s, pas 60 s.']],ex:'2 kWh = 2 × 3,6 × 10^{6} J = 7,2 × 10^{6} J.'},
 {q:'Une résistance de 50 Ω est parcourue par un courant de 2 A. Elle reçoit une puissance de :',ok:'200 W',no:[['100 W','P = R I² : l’intensité est au carré.'],['25 W','P = R I², pas {{R//I}}.'],['0,08 W','P = R I², pas {{I²//R}}.']],ex:'P = 50 × 2² = 200 W, entièrement transformés en chaleur.'},
 {q:'Un radiateur de résistance 44 Ω est branché sous 220 V. Sa puissance vaut :',ok:'1 100 W',no:[['5 W','{{U//R}} = 5 A est l’intensité, pas la puissance.'],['9 680 W','P = {{U²//R}}, pas U × R.'],['48 400 W','Il faut encore diviser U² par R.']],ex:'P = {{U²//R}} = {{220²//44}} = 1 100 W.'},
 {q:'Un générateur (E = 12 V, r = 1 Ω) débite 2 A. La puissance qu’il perd par effet Joule vaut :',ok:'4 W',no:[['2 W','Pertes : r I², avec I au carré.'],['24 W','E I est la puissance totale qu’il produit.'],['20 W','U I est la puissance qu’il fournit au circuit.']],ex:'P_{J} = r I² = 1 × 2² = 4 W. Il produit E I = 24 W et en fournit U I = 20 W.'},
 {q:'Ce générateur (E = 12 V, r = 1 Ω, I = 2 A) a un rendement d’environ :',ok:'83 %',no:[['120 %','η = {{U//E}}, pas {{E//U}}. Un rendement ne dépasse jamais 100 %.'],['17 %','17 % est la part perdue.'],['8,3 %','{{10//12}} ≈ 0,83, soit 83 %.']],ex:'U = 12 − 1 × 2 = 10 V, η = {{U I//E I}} = {{10//12}} ≈ 83 %.'},
 {q:'Un moteur (E′ = 10 V, r′ = 2 Ω) est parcouru par 1 A. La tension à ses bornes vaut :',p:1,ok:'12 V',no:[['8 V','Pour un récepteur, on ajoute r′I : U = E′ + r′I.'],['10 V','Il faut aussi vaincre la résistance des bobinages : r′I = 2 V.'],['2 V','r′I = 2 V n’est qu’une partie de la tension.']],ex:'U = E′ + r′I = 10 + 2 × 1 = 12 V.'},
 {q:'On bloque un moteur en marche. L’intensité qui le traverse :',ok:'augmente fortement',no:[['devient nulle','Le circuit n’est pas coupé : le courant passe toujours.'],['ne change pas','Sa force contre-électromotrice disparaît.'],['diminue','Sans E′ qui s’oppose au courant, il ne reste que les résistances.']],ex:'Bloqué, E′ = 0 : I = {{E//r + r′}}, beaucoup plus grand. Le moteur chauffe et peut griller.'},
 {q:'Un moteur reçoit 60 W et perd 12 W par effet Joule. Son rendement vaut :',ok:'80 %',no:[['20 %','20 % est la part perdue.'],['125 %','On divise l’utile par le reçu : {{48//60}}.'],['48 %','48 W est la puissance utile, pas le rendement.']],ex:'P_{utile} = 60 − 12 = 48 W, η = {{48//60}} = 80 %.'},
 {q:'Un circuit série comprend un générateur (E = 12 V, r = 1 Ω), un moteur (E′ = 6 V, r′ = 2 Ω) et une résistance de 3 Ω. L’intensité vaut :',p:1,ok:'1 A',no:[['2 A','La force contre-électromotrice du moteur a été oubliée.'],['3 A','E′ s’oppose au courant : on la retranche, on ne l’ajoute pas.'],['6 A','Il faut diviser par la somme des résistances, 1 + 2 + 3 = 6 Ω.']],ex:'Pouillet généralisée : I = {{12 − 6//1 + 2 + 3}} = 1 A.'},
 {q:'Dans un moteur, la puissance E′I est :',ok:'transformée en travail mécanique',no:[['perdue en chaleur','Les pertes par chaleur valent r′I².'],['renvoyée au générateur','Le moteur reçoit de l’énergie, il n’en rend pas.'],['nulle quand le moteur tourne','E′ n’existe que si le moteur tourne : c’est bloqué qu’elle s’annule.']],ex:'UI = E′I + r′I² : E′I est la puissance utile, r′I² les pertes.'},
 {q:'Un électrolyseur est :',ok:'un récepteur actif, avec une force contre-électromotrice',no:[['un conducteur ohmique','Il transforme de l’énergie électrique en énergie chimique, pas seulement en chaleur.'],['un générateur','Il reçoit de l’énergie, il n’en fournit pas.'],['un récepteur qui ne transforme pas l’énergie','Il décompose l’eau ou dépose des métaux : il produit de l’énergie chimique.']],ex:'Comme un moteur, il obéit à U = E′ + r′I.'},
 {q:'Un moteur a E′ = 9 V et reçoit une tension de 12 V. Son rendement vaut :',ok:'75 %',no:[['133 %','η = {{E′//U}}, pas {{U//E′}}.'],['25 %','25 % est la part perdue par effet Joule.'],['9 %','{{9//12}} = 0,75.']],ex:'η = {{E′I//UI}} = {{E′//U}} = {{9//12}} = 75 %.'}],
exos:[
 {t:'Bilan d’un circuit',e:'Un générateur (E = 12 V, r = 0,5 Ω), un moteur (E′ = 6 V, r′ = 1 Ω) et un conducteur ohmique de 2,5 Ω sont en série.',q:['1. Calculer l’intensité.','2. Faire le bilan des puissances.','3. Calculer le rendement du moteur et le rendement du circuit.'],ind:'Loi de Pouillet généralisée : E′ se retranche.',cor:[['I = {{12 − 6//0,5 + 1 + 2,5}} = {{6//4}} = 1,5 A','Toutes les résistances en série s’ajoutent.'],['Produite : E I = 18 W. Pertes : r I² ≈ 1,1 W, r′I² = 2,25 W, R I² ≈ 5,6 W. Utile : E′I = 9 W','Contrôle : 1,1 + 2,25 + 5,6 + 9 ≈ 18 W.'],['U_{moteur} = 6 + 1 × 1,5 = 7,5 V, donc η_{moteur} = {{6//7,5}} = 80 %','η = {{E′//U}}.'],['η_{circuit} = {{9//18}} = 50 %','Puissance utile divisée par puissance produite.']],pi:'E′I est la puissance utile ; ne compte pas r′I² dedans.'},
 {t:'Mesurer E′ et r′',e:'On bloque un moteur : sous 3 V, il est traversé par 1,5 A. Débloqué et alimenté sous 12 V, il est traversé par 0,8 A.',q:['1. Calculer r′.','2. Calculer E′.','3. Calculer la puissance utile, les pertes et le rendement en marche.'],ind:'Bloqué, le moteur ne tourne pas : E′ = 0.',cor:[['r′ = {{3//1,5}} = 2 Ω','Bloqué, U = r′I.'],['E′ = 12 − 2 × 0,8 = 10,4 V','En marche, U = E′ + r′I.'],['P_{utile} = 10,4 × 0,8 ≈ 8,3 W et pertes = 2 × 0,8² ≈ 1,3 W','Contrôle : U I = 12 × 0,8 = 9,6 W.'],['η = {{10,4//12}} ≈ 87 %','η = {{E′//U}}.']],pi:'r′ se mesure moteur bloqué, sinon on mélange E′ et r′I.'},
 {t:'La facture',e:'Dans une maison : 4 lampes de 60 W allumées 5 h par jour, un réfrigérateur de 150 W qui tourne 24 h sur 24, et un téléviseur de 100 W allumé 4 h par jour. Le kWh coûte 100 FCFA.',q:['1. Calculer l’énergie consommée en un jour.','2. Calculer l’énergie consommée en 30 jours et son coût.','3. Quel appareil coûte le plus cher ?'],ind:'Travaille en kW et en heures pour obtenir des kWh.',cor:[['Lampes : 4 × 0,06 × 5 = 1,2 kWh','Quatre lampes.'],['Réfrigérateur : 0,15 × 24 = 3,6 kWh. Téléviseur : 0,1 × 4 = 0,4 kWh','Total : 5,2 kWh par jour.'],['En 30 jours : 156 kWh, soit 15 600 FCFA','5,2 × 30 × 100.'],['Le réfrigérateur, avec 3,6 kWh par jour','Peu puissant, mais il fonctionne en continu.']],pi:'Un appareil peu puissant mais toujours allumé peut coûter plus qu’un appareil puissant utilisé un peu.'}]
},

cond:{
idee:'Un condensateur est un **réservoir de charges** : on le remplit en le branchant sur une pile, il garde son énergie, puis il la rend d’un coup. Le flash d’un appareil photo fonctionne ainsi.',
blocs:[
{t:'Deux plaques face à face',p:[
 'Un condensateur, ce sont deux armatures métalliques séparées par un isolant : de l’air, ou une feuille de plastique. Aucun courant ne peut traverser l’isolant.',
 'Branché sur une pile, il se charge : la pile arrache des électrons à une armature et les pousse sur l’autre, à travers le circuit. Une armature porte alors +q, l’autre −q. Le courant s’arrête quand la tension du condensateur égale celle de la pile.']},
{t:'Charge et intensité',p:[
 'Pendant la charge, le courant apporte des charges sur l’armature A par laquelle il entre. L’intensité mesure le débit de charge : i = {{dq//dt}}, où q est la charge de l’armature A.',
 'Si l’on charge avec un courant constant I, à l’aide d’un générateur de courant, la charge augmente régulièrement : q = I × t. La tension U = {{q//C}} = {{I t//C}} monte alors en ligne droite.',
 'Exemple : un condensateur de 100 µF chargé par un courant de 50 µA. Après 10 s, q = 50 × 10^{−6} × 10 = 5 × 10^{−4} C et U = {{5 × 10^{−4}//10^{−4}}} = 5 V.']},
{t:'Manipule : charger, puis décharger',w:'cond',p:[
 'Charge le condensateur : les électrons quittent une armature et s’accumulent sur l’autre, et la tension monte de moins en moins vite. Puis décharge-le dans la lampe : il rend ses charges, et la lampe s’allume brièvement.',
 'Change la capacité ou la tension, et compare la charge q et l’énergie stockée.']},
{t:'Pourquoi q = C U',ol:[
 'Plus on pousse fort, plus on entasse de charges : l’expérience montre que q est proportionnelle à U.',
 'Le coefficient s’appelle la **capacité** C : q = C × U. Elle se mesure en farads (F). Un farad est énorme : on parle plutôt de microfarads (µF).',
 'Pour un condensateur plan, C = {{εS//e}} : de grandes armatures (S grand) très proches (e petit) stockent plus. C’est pourquoi on enroule de longues bandes métalliques séparées par un film très fin.']},
{t:'Calculer une capacité',p:[
 'Dans C = {{εS//e}}, ε = ε_{0} ε_{r} : ε_{0} = 8,85 × 10^{−12} F/m est la permittivité du vide, et ε_{r}, la permittivité relative, dépend de l’isolant : 1 pour l’air, de 2 à 10 pour les plastiques et les céramiques.'],ol:[
 'Deux plaques de 10 cm × 10 cm, soit S = 0,01 m², séparées de 1 mm d’air, soit e = 10^{−3} m.',
 'C = {{8,85 × 10^{−12} × 0,01//10^{−3}}} = 8,85 × 10^{−11} F, soit environ 89 pF.',
 'Avec un isolant de ε_{r} = 5, la capacité est 5 fois plus grande : environ 440 pF.',
 'Le farad est donc une unité énorme. Sur le boîtier d’un condensateur, on lit aussi une tension maximale, comme 63 V : au-delà, l’isolant claque et le condensateur est détruit.']},
{t:'L’énergie stockée',p:[
 'Charger un condensateur demande de plus en plus d’effort : chaque nouvel électron est repoussé par ceux qui sont déjà entassés. L’énergie totale stockée vaut W = {{1//2}} C U².',
 'Le {{1//2}} vient de là : la tension monte de 0 à U pendant la charge, et en moyenne les charges ont été poussées sous {{U//2}}. W = q × {{U//2}} = {{1//2}} C U².']},
{t:'Associer des condensateurs',p:[
 'En parallèle, c’est comme agrandir les armatures : C = C_{1} + C_{2}. En série, c’est comme éloigner les armatures : {{1//C}} = {{1//C_{1}}} + {{1//C_{2}}}, et la capacité diminue. C’est l’inverse des résistances.']},
{t:'Associer : un exemple',p:[
 'C_{1} = 2 µF et C_{2} = 3 µF, sous une tension de 10 V.'],ol:[
 'En parallèle : même tension, 10 V, sur chacun. q_{1} = 20 µC et q_{2} = 30 µC. C = 5 µF porte 50 µC : les charges s’ajoutent.',
 'En série : même charge sur chacun. C = {{2 × 3//2 + 3}} = 1,2 µF, donc q = 1,2 × 10^{−6} × 10 = 12 µC.',
 'U_{1} = {{12//2}} = 6 V et U_{2} = {{12//3}} = 4 V. Les tensions s’ajoutent : 6 + 4 = 10 V.',
 'En série, le plus petit condensateur reçoit la plus grande tension : attention à sa tension maximale.']}],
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
 {q:'Un condensateur de 47 µF est chargé sous 10 V. Sa charge vaut :',p:1,ok:'4,7 × 10^{−4} C',no:[['470 C','C doit être en farads : 47 µF = 47 × 10^{−6} F.'],['4,7 × 10^{−6} C','47 × 10^{−6} × 10 = 470 × 10^{−6} = 4,7 × 10^{−4}.'],['2,1 × 10^{5} C','q = C × U : on multiplie, on ne divise pas.']],ex:'q = C U = 47 × 10^{−6} × 10 = 4,7 × 10^{−4} C.'},
 {q:'Un condensateur de 100 µF est chargé sous 20 V. Son énergie vaut :',ok:'0,02 J',no:[['0,04 J','Il manque le facteur {{1//2}}.'],['0,001 J','La tension est au carré : 20² = 400.'],['20 000 J','C doit être en farads : 100 µF = 10^{−4} F.']],ex:'W = {{1//2}} × 10^{−4} × 20² = 0,02 J.'},
 {q:'On double la tension de charge d’un condensateur. L’énergie stockée est multipliée par :',ok:'4',no:[['2','U est au carré dans {{1//2}} C U².'],['8','(2U)² = 4U².'],['1','Plus de tension, plus de charges, plus d’énergie.']],ex:'W = {{1//2}} C U² est proportionnelle à U². La charge, elle, est multipliée par 2.'},
 {q:'Entre les armatures d’un condensateur, il y a :',ok:'un isolant',no:[['un fil conducteur','Les armatures seraient reliées : le condensateur serait court-circuité.'],['une pile','Le condensateur stocke des charges, il n’en produit pas.'],['un aimant','Il s’agit de charges électriques, pas de magnétisme.']],ex:'L’isolant, le diélectrique, empêche le courant de passer d’une armature à l’autre.'},
 {q:'Un condensateur chargé porte la charge +q sur l’une de ses armatures. Sa charge totale vaut :',p:1,ok:'0',no:[['2q','L’autre armature porte −q : +q − q = 0.'],['q','q est la charge d’une armature, pas la charge totale.'],['q²','Les charges s’ajoutent, elles ne se multiplient pas.']],ex:'Le générateur déplace des électrons d’une armature à l’autre : il n’en crée pas.'},
 {q:'On double la distance entre les armatures d’un condensateur plan. Sa capacité est :',ok:'divisée par 2',no:[['multipliée par 2','C = {{εS//e}} : e est au dénominateur.'],['divisée par 4','e n’est pas au carré.'],['inchangée','C dépend de la géométrie du condensateur.']],ex:'C = {{εS//e}} : la capacité est inversement proportionnelle à e.'},
 {q:'Deux condensateurs de 2 µF et 3 µF sont en parallèle. La capacité équivalente vaut :',ok:'5 µF',no:[['1,2 µF','C’est la valeur en série.'],['6 µF','On ajoute, on ne multiplie pas.'],['2,5 µF','On ne fait pas de moyenne.']],ex:'En parallèle, les capacités s’ajoutent, comme si les armatures s’agrandissaient.'},
 {q:'Les mêmes condensateurs, 2 µF et 3 µF, sont en série. La capacité équivalente vaut :',p:1,ok:'1,2 µF',no:[['5 µF','C’est la valeur en parallèle.'],['0,83 µF','0,83 est {{1//C}} : il faut encore prendre l’inverse.'],['6 µF','En série, C est plus petite que la plus petite.']],ex:'{{1//C}} = {{1//2}} + {{1//3}} = {{5//6}}, donc C = 1,2 µF.'},
 {q:'Un condensateur est branché sur une pile. Une fois chargé, l’intensité dans le circuit est :',ok:'nulle',no:[['maximale','Le courant est maximal au début de la charge, puis il s’annule.'],['constante et non nulle','Aucun courant ne traverse l’isolant en régime permanent.'],['égale à {{U//C}}','Ce rapport n’est pas une intensité.']],ex:'Quand U_{C} égale la tension de la pile, plus rien ne pousse les charges.'},
 {q:'Un condensateur de 2 µF est chargé par un courant constant de 10 µA pendant 20 s. Sa tension vaut :',p:1,ok:'100 V',no:[['0,25 V','q = I × t, et non {{I//t}}.'],['0,01 V','U = {{q//C}}, pas {{C//q}}.'],['4 × 10^{−10} V','U = {{q//C}}, pas q × C.']],ex:'q = 10 × 10^{−6} × 20 = 2 × 10^{−4} C, U = {{2 × 10^{−4}//2 × 10^{−6}}} = 100 V.'},
 {q:'1 nF vaut :',ok:'10^{−9} F',no:[['10^{−6} F','C’est le microfarad.'],['10^{−12} F','C’est le picofarad.'],['10^{9} F','Nano veut dire un milliardième.']],ex:'Milli : 10^{−3}, micro : 10^{−6}, nano : 10^{−9}, pico : 10^{−12}.'},
 {q:'Un condensateur de 100 µF porte une charge de 2 mC. Son énergie vaut :',ok:'0,02 J',no:[['0,04 J','W = {{q²//2C}} : il manque le 2 au dénominateur.'],['10 J','La charge est au carré.'],['2 × 10^{−10} J','On divise q² par 2C, on ne multiplie pas par C.']],ex:'W = {{(2 × 10^{−3})²//2 × 10^{−4}}} = {{4 × 10^{−6}//2 × 10^{−4}}} = 0,02 J.'},
 {q:'Dans W = {{1//2}} C U², le facteur {{1//2}} vient de ce que :',ok:'la tension monte de 0 à U pendant la charge',no:[['la moitié des charges est perdue','Toutes les charges restent sur les armatures.'],['une seule armature est chargée','Les deux armatures portent +q et −q.'],['le condensateur se décharge à moitié','Il reste chargé tant qu’on ne le relie pas à un circuit.']],ex:'En moyenne, les charges ont été poussées sous {{U//2}} : W = q × {{U//2}}.'}],
exos:[
 {t:'Le défibrillateur',e:'Un défibrillateur utilise un condensateur de 150 µF chargé sous 2 000 V. La décharge dure 5 ms.',q:['1. Calculer la charge du condensateur.','2. Calculer l’énergie stockée.','3. Calculer la puissance moyenne de la décharge.'],ind:'Commence par convertir C et la durée en unités SI.',cor:[['q = 150 × 10^{−6} × 2 000 = 0,3 C','q = C U.'],['W = {{1//2}} × 150 × 10^{−6} × 2 000² = 300 J','U au carré : 4 × 10^{6}.'],['P = {{300//5 × 10^{−3}}} = 60 000 W','La décharge est très brève : la puissance est énorme.']],pi:'Le condensateur stocke peu d’énergie, mais il la rend très vite : c’est la durée qui fait la puissance.'},
 {t:'Le condensateur plan',e:'Les armatures d’un condensateur plan ont une surface de 200 cm² et sont séparées par un isolant de 0,1 mm, de permittivité relative ε_{r} = 2,5. ε_{0} = 8,85 × 10^{−12} F/m.',q:['1. Calculer sa capacité.','2. Calculer sa charge sous 50 V.','3. Calculer l’énergie stockée.'],ind:'Convertis S en m² et e en m.',cor:[['S = 200 × 10^{−4} = 0,02 m² et e = 10^{−4} m','1 cm² = 10^{−4} m².'],['C = {{8,85 × 10^{−12} × 2,5 × 0,02//10^{−4}}} ≈ 4,4 × 10^{−9} F = 4,4 nF','C = {{ε_{0} ε_{r} S//e}}.'],['q = 4,4 × 10^{−9} × 50 ≈ 2,2 × 10^{−7} C','q = C U.'],['W = {{1//2}} × 4,4 × 10^{−9} × 50² ≈ 5,5 × 10^{−6} J','Une très petite énergie.']],pi:'1 cm² = 10^{−4} m², et non 10^{−2} m² : c’est le carré de 1 cm = 10^{−2} m.'},
 {t:'Deux condensateurs en série',e:'Deux condensateurs de 4 µF et 12 µF sont montés en série, puis chargés sous 12 V.',q:['1. Calculer la capacité équivalente.','2. Calculer la charge de chaque condensateur.','3. Calculer la tension aux bornes de chacun.'],ind:'En série, les deux condensateurs portent la même charge.',cor:[['{{1//C}} = {{1//4}} + {{1//12}} = {{4//12}}, donc C = 3 µF','Plus petite que la plus petite.'],['q = 3 × 10^{−6} × 12 = 36 µC, sur chacun','Les électrons qui quittent l’un arrivent sur l’autre.'],['U_{1} = {{36//4}} = 9 V et U_{2} = {{36//12}} = 3 V','U = {{q//C}}. Contrôle : 9 + 3 = 12 V.']],pi:'C’est le plus petit condensateur qui reçoit la plus grande tension : U = {{q//C}} avec le même q.'}]
},

aop:{
idee:'L’amplificateur opérationnel **compare** ses deux entrées et ajuste sa sortie jusqu’à les rendre égales. Avec deux résistances, on lui fait multiplier une tension par le nombre que l’on veut.',
blocs:[
{t:'Le composant qui veut l’égalité',p:[
 'Un AOP a deux entrées, E^{+} et E^{−}, et une sortie S. Il amplifie énormément la différence V^{+} − V^{−} : un millionième de volt suffit à faire basculer sa sortie. Son énergie vient de son alimentation, souvent ±15 V.',
 'Si on relie la sortie à l’entrée E^{−} par une résistance, l’AOP se corrige lui-même : dès que V^{−} dépasse V^{+}, la sortie baisse, et inversement. Il se stabilise quand V^{+} = V^{−} : c’est le **régime linéaire**.']},
{t:'Le schéma et les tensions',p:[
 'On représente l’AOP par un triangle, avec E^{+} et E^{−} à gauche et la sortie S à la pointe. Toutes les tensions se mesurent par rapport à la **masse**, le point de référence du montage : u_{e} est la tension d’entrée, u_{s} la tension de sortie. Les fils d’alimentation, souvent ±15 V, ne sont généralement pas dessinés.',
 'Un AOP réel amplifie la différence ε = V^{+} − V^{−} environ 100 000 fois. Pour une sortie de 10 V, il suffit de ε = 0,1 mV : c’est presque zéro. D’où le modèle de l’AOP idéal.'],ol:[
 'Les courants d’entrée sont nuls : i^{+} = i^{−} = 0.',
 'En régime linéaire, ε = 0, donc V^{+} = V^{−}.',
 'La sortie est comprise entre −U_{sat} et +U_{sat}.']},
{t:'Manipule : trois montages',w:'aop',p:[
 'Choisis un montage, puis règle u_{e} et R_{2}. La caractéristique u_{s}(u_{e}) est une droite tant que la sortie reste sous U_{sat} : au-delà, l’AOP sature et la courbe devient un palier.']},
{t:'Pourquoi u_{s} = −{{R_{2}//R_{1}}} u_{e} pour l’inverseur',ol:[
 'E^{+} est relié à la masse : V^{+} = 0. En régime linéaire, V^{−} = V^{+} = 0.',
 'Le courant dans R_{1} vaut i = {{u_{e} − 0//R_{1}}} = {{u_{e}//R_{1}}}.',
 'Aucun courant n’entre dans l’AOP : tout ce courant traverse R_{2}. La tension aux bornes de R_{2} vaut 0 − u_{s} = R_{2} i.',
 'D’où u_{s} = −R_{2} × {{u_{e}//R_{1}}} = −{{R_{2}//R_{1}}} u_{e}. Le signe moins veut dire que la sortie est de signe opposé à l’entrée.']},
{t:'Le non inverseur, démontré',ol:[
 'La tension d’entrée est appliquée sur E^{+} : V^{+} = u_{e}. En régime linéaire, V^{−} = u_{e}.',
 'R_{1} relie E^{−} à la masse : elle est traversée par i = {{u_{e}//R_{1}}}.',
 'Aucun courant n’entre dans E^{−} : le même courant traverse R_{2}, entre S et E^{−}. Donc u_{s} − u_{e} = R_{2} i.',
 'u_{s} = u_{e} + {{R_{2}//R_{1}}} u_{e} = (1 + {{R_{2}//R_{1}}}) u_{e}. La sortie a le même signe que l’entrée, et elle est au moins aussi grande.']},
{t:'Le suiveur et le sommateur',p:[
 'Le **suiveur** relie directement S à E^{−}, et u_{e} est appliquée sur E^{+} : u_{s} = u_{e}. Il n’amplifie pas, mais la source ne fournit aucun courant, puisque i^{+} = 0, alors que la sortie peut en débiter. On l’utilise pour ne pas perturber un capteur fragile.',
 'Le **sommateur inverseur** reçoit plusieurs tensions sur E^{−}, chacune par sa résistance R_{k}. Avec V^{−} = 0, les courants u_{k}/R_{k} s’ajoutent et traversent tous la résistance R du retour : u_{s} = −R ({{u_{1}//R_{1}}} + {{u_{2}//R_{2}}}). Si toutes les résistances sont égales, u_{s} = −(u_{1} + u_{2}).']},
{t:'La saturation : l’AOP n’invente pas d’énergie',p:[
 'La sortie ne peut pas dépasser la tension d’alimentation : elle plafonne à +U_{sat} ou −U_{sat}, un peu moins de 15 V. Si le calcul donne une valeur plus grande, l’AOP est saturé et la formule ne s’applique plus.',
 'Sans boucle de retour, l’AOP sert de **comparateur** : sa sortie vaut +U_{sat} si V^{+} > V^{−}, et −U_{sat} sinon.']},
{t:'Un exemple de saturation',ol:[
 'Montage inverseur avec {{R_{2}//R_{1}}} = 10 et U_{sat} = 14 V.',
 'Pour u_{e} = 1 V : u_{s} = −10 V. |−10| < 14 : le régime est linéaire, le résultat est bon.',
 'Pour u_{e} = 2 V : le calcul donne −20 V. C’est impossible, donc u_{s} = −14 V.',
 'Le montage reste linéaire tant que |u_{e}| < {{14//10}} = 1,4 V. La caractéristique u_{s}(u_{e}) est une droite de pente −10 entre −1,4 V et 1,4 V, puis deux paliers à ±14 V.']}],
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
 {q:'Pour un AOP idéal, les courants qui entrent par E^{+} et E^{−} sont :',ok:'nuls',no:[['égaux au courant de sortie','La sortie peut débiter un courant, les entrées non.'],['très grands','L’AOP idéal a une résistance d’entrée infinie.'],['opposés l’un à l’autre','Ils sont tous les deux nuls.']],ex:'i^{+} = i^{−} = 0 : c’est la première propriété à écrire.'},
 {q:'On peut écrire V^{+} = V^{−} :',p:1,ok:'si une boucle relie la sortie à E^{−} et que l’AOP n’est pas saturé',no:[['dans tous les montages','Sans boucle de retour sur E^{−}, l’AOP sature.'],['seulement quand la sortie est saturée','En saturation, V^{+} et V^{−} sont différents.'],['si la sortie est reliée à E^{+}','Une boucle sur E^{+} fait basculer l’AOP en saturation.']],ex:'C’est le régime linéaire : l’AOP s’ajuste lui-même pour que V^{+} = V^{−}.'},
 {q:'Montage inverseur : R_{1} = 10 kΩ, R_{2} = 47 kΩ, u_{e} = 0,5 V. u_{s} vaut :',ok:'−2,35 V',no:[['2,35 V','Le montage inverseur change le signe.'],['−0,106 V','Le rapport est {{R_{2}//R_{1}}}, pas {{R_{1}//R_{2}}}.'],['−2,85 V','1 + {{R_{2}//R_{1}}} est la formule du non inverseur.']],ex:'u_{s} = −{{47//10}} × 0,5 = −2,35 V.'},
 {q:'Montage non inverseur : R_{1} = 10 kΩ, R_{2} = 20 kΩ, u_{e} = 1 V. u_{s} vaut :',ok:'3 V',no:[['2 V','Il manque le 1 : u_{s} = (1 + {{R_{2}//R_{1}}}) u_{e}.'],['−2 V','C’est le résultat de l’inverseur.'],['1,5 V','Le rapport est {{R_{2}//R_{1}}} = 2, pas {{R_{1}//R_{2}}}.']],ex:'u_{s} = (1 + 2) × 1 = 3 V.'},
 {q:'Un inverseur amplifie par −10, avec U_{sat} = 14 V. Pour u_{e} = 3 V, u_{s} vaut :',p:1,ok:'−14 V',no:[['−30 V','La sortie ne peut pas dépasser U_{sat} : l’AOP est saturé.'],['30 V','Le signe change, et la sortie plafonne à 14 V.'],['14 V','La sortie sature du côté négatif, puisque u_{e} > 0.']],ex:'−10 × 3 = −30 V est impossible : la sortie plafonne à −U_{sat} = −14 V.'},
 {q:'Le montage suiveur sert à :',ok:'transmettre une tension sans prélever de courant à la source',no:[['amplifier la tension 10 fois','u_{s} = u_{e} : l’amplification vaut 1.'],['inverser le signe de la tension','u_{s} = u_{e}, sans changement de signe.'],['créer de l’énergie','L’énergie vient de l’alimentation de l’AOP.']],ex:'i^{+} = 0 : la source ne fournit aucun courant, mais la sortie peut en débiter.'},
 {q:'Un AOP sans boucle de retour a V^{+} = 2 V et V^{−} = 3 V. Sa sortie vaut :',ok:'−U_{sat}',no:[['+U_{sat}','V^{+} < V^{−} : la sortie bascule du côté négatif.'],['−1 V','L’amplification est énorme : la différence de 1 V suffit à saturer.'],['0 V','V^{+} et V^{−} sont différents : la sortie ne peut pas être nulle.']],ex:'En comparateur : u_{s} = +U_{sat} si V^{+} > V^{−}, et −U_{sat} sinon.'},
 {q:'Sommateur inverseur à résistances égales : u_{1} = 1 V et u_{2} = 2 V. u_{s} vaut :',ok:'−3 V',no:[['3 V','Le montage est inverseur.'],['−2 V','Les tensions s’ajoutent, elles ne se multiplient pas.'],['−1,5 V','On ne fait pas la moyenne.']],ex:'u_{s} = −(u_{1} + u_{2}) = −3 V.'},
 {q:'Un montage non inverseur peut-il atténuer une tension, c’est-à-dire donner |u_{s}| < |u_{e}| ?',p:1,ok:'non : son amplification vaut au moins 1',no:[['oui, si R_{2} < R_{1}','1 + {{R_{2}//R_{1}}} reste supérieur à 1.'],['oui, si R_{1} = R_{2}','Cela donne une amplification de 2.'],['oui, si l’on supprime R_{2}','Sans R_{2}, c’est un suiveur : amplification 1.']],ex:'A = 1 + {{R_{2}//R_{1}}} ≥ 1. Pour atténuer, il faut l’inverseur avec R_{2} < R_{1}.'},
 {q:'Montage inverseur : R_{1} = 20 kΩ, R_{2} = 10 kΩ, u_{e} = 4 V. u_{s} vaut :',ok:'−2 V',no:[['−8 V','Le rapport est {{R_{2}//R_{1}}} = 0,5.'],['2 V','Le montage est inverseur.'],['−4 V','L’amplification vaut −0,5, pas −1.']],ex:'u_{s} = −{{10//20}} × 4 = −2 V : l’inverseur peut atténuer.'},
 {q:'La puissance du signal de sortie d’un AOP vient :',ok:'de son alimentation',no:[['du signal d’entrée','Les courants d’entrée sont nuls : l’entrée ne fournit pas d’énergie.'],['de la résistance R_{2}','Une résistance ne fait que consommer de l’énergie.'],['de nulle part : l’AOP crée de l’énergie','Aucun composant ne crée d’énergie.']],ex:'C’est pourquoi la sortie ne peut pas dépasser les tensions d’alimentation.'},
 {q:'Dans le montage inverseur en régime linéaire, le potentiel de l’entrée E^{−} vaut :',ok:'0 V',no:[['u_{e}','u_{e} est appliquée avant R_{1}, pas sur E^{−}.'],['u_{s}','La sortie est séparée de E^{−} par R_{2}.'],['U_{sat}','En régime linéaire, l’AOP n’est pas saturé.']],ex:'V^{−} = V^{+} = 0, car E^{+} est reliée à la masse.'},
 {q:'On veut un inverseur d’amplification −5 avec R_{1} = 2 kΩ. Il faut R_{2} =',ok:'10 kΩ',no:[['8 kΩ','1 + {{R_{2}//R_{1}}} = 5 est la condition du non inverseur.'],['0,4 kΩ','{{R_{2}//R_{1}}} = 5, donc R_{2} = 5 × 2 kΩ.'],['7 kΩ','On multiplie R_{1} par 5, on n’ajoute pas 5.']],ex:'{{R_{2}//R_{1}}} = 5, donc R_{2} = 10 kΩ.'}],
exos:[
 {t:'Concevoir un inverseur',e:'On veut une amplification de −4 avec R_{1} = 5 kΩ. U_{sat} = 13 V.',q:['1. Calculer R_{2}.','2. Calculer u_{s} pour u_{e} = 2 V, puis pour u_{e} = 4 V.','3. Pour quelles valeurs de u_{e} le montage reste-t-il linéaire ?','4. Calculer le courant dans R_{1} pour u_{e} = 2 V.'],ind:'Vérifie chaque résultat par rapport à U_{sat}.',cor:[['R_{2} = 4 × 5 = 20 kΩ','{{R_{2}//R_{1}}} = 4.'],['u_{e} = 2 V : u_{s} = −8 V','|−8| < 13 : régime linéaire.'],['u_{e} = 4 V : le calcul donne −16 V, donc u_{s} = −13 V','Saturation.'],['Linéaire si |u_{e}| < {{13//4}} = 3,25 V','Au-delà, la sortie plafonne.'],['i = {{2//5 000}} = 0,4 mA','V^{−} = 0 : la tension aux bornes de R_{1} vaut u_{e}.']],pi:'Ne garde pas −16 V : la sortie ne peut pas dépasser l’alimentation.'},
 {t:'Le non inverseur',e:'Montage non inverseur : R_{1} = 1 kΩ, R_{2} = 4,7 kΩ, U_{sat} = 14 V.',q:['1. Démontrer la formule de u_{s}.','2. Calculer l’amplification.','3. Calculer u_{s} pour u_{e} = 2 V, puis 3 V.','4. Décrire la caractéristique u_{s}(u_{e}).'],ind:'V^{−} est donné par le pont formé par R_{1} et R_{2}.',cor:[['V^{−} = V^{+} = u_{e}, et le courant dans R_{1} vaut i = {{u_{e}//R_{1}}}','Régime linéaire, i^{−} = 0.'],['Le même courant traverse R_{2} : u_{s} − u_{e} = R_{2} i, donc u_{s} = (1 + {{R_{2}//R_{1}}}) u_{e}','Aucun courant n’entre dans E^{−}.'],['A = 1 + 4,7 = 5,7','Amplification positive.'],['u_{e} = 2 V : u_{s} = 11,4 V. u_{e} = 3 V : 17,1 V > 14 V, donc u_{s} = 14 V','Saturation dans le second cas.'],['Une droite de pente 5,7 pour |u_{e}| < 2,46 V, puis deux paliers à ±14 V','{{14//5,7}} ≈ 2,46 V.']],pi:'Le 1 de la formule compte : sans lui, l’amplification serait 4,7 au lieu de 5,7.'},
 {t:'Le sommateur pondéré',e:'Deux tensions u_{1} et u_{2} arrivent sur E^{−} par R_{1} = 10 kΩ et R_{2} = 20 kΩ. La résistance R = 10 kΩ relie S à E^{−}. E^{+} est à la masse.',q:['1. Exprimer u_{s} en fonction de u_{1} et de u_{2}.','2. Calculer u_{s} pour u_{1} = 2 V et u_{2} = 4 V.'],ind:'V^{−} = 0, et les courants des deux entrées s’ajoutent dans R.',cor:[['i_{1} = {{u_{1}//R_{1}}} et i_{2} = {{u_{2}//R_{2}}}','V^{−} = 0.'],['Tout le courant passe dans R : u_{s} = −R (i_{1} + i_{2})','Loi des nœuds en E^{−}, avec i^{−} = 0.'],['u_{s} = −({{R//R_{1}}} u_{1} + {{R//R_{2}}} u_{2}) = −(u_{1} + 0,5 u_{2})','Chaque tension a son propre coefficient.'],['u_{s} = −(2 + 2) = −4 V','i_{1} = i_{2} = 0,2 mA.']],pi:'Les coefficients ne sont égaux que si les résistances d’entrée sont égales.'}]
},

lent:{
idee:'Une lentille **dévie la lumière** pour former des images. Trois rayons faciles à tracer suffisent pour trouver l’image de n’importe quel objet, et une formule permet de la calculer.',
blocs:[
{t:'Brûler une feuille avec le soleil',p:[
 'Une loupe tenue au soleil concentre la lumière en un petit point brillant qui peut brûler une feuille : c’est le **foyer image** F′. Sa distance à la lentille est la **distance focale** f′.',
 'Une lentille à bords minces est **convergente** : elle rassemble les rayons. Une lentille à bords épais est **divergente** : elle les écarte. Plus la lentille est bombée, plus f′ est petite et plus sa **vergence** C = {{1//f′}} est grande.']},
{t:'Foyers et mesures algébriques',p:[
 'L’**axe optique** passe par le centre optique O, perpendiculairement à la lentille. Le foyer objet F et le foyer image F′ sont symétriques par rapport à O : OF = −OF′.',
 'On oriente l’axe dans le sens de la lumière, en général de gauche à droite. Les **mesures algébriques** portent un signe : OA est négatif si A est avant O, positif s’il est après. Un objet réel devant la lentille a donc OA < 0, et une image réelle derrière la lentille a OA′ > 0.',
 'Pour une lentille convergente, f′ = OF′ > 0. Pour une lentille divergente, f′ < 0 et la vergence C = {{1//f′}} est négative. Une lentille de focale 20 cm a une vergence de 5 δ, avec f′ en mètres.']},
{t:'Manipule : déplace l’objet',w:'lentille',p:[
 'Déplace l’objet et change la focale. Trois rayons se tracent : celui qui passe par le centre n’est pas dévié, celui qui arrive parallèle à l’axe ressort par F′, celui qui passe par F ressort parallèle. L’image est là où ils se croisent.',
 'Rapproche l’objet du foyer : l’image s’éloigne et grandit. Passe entre F et la lentille : les rayons ne se croisent plus derrière, l’image devient virtuelle. C’est la loupe.']},
{t:'Construire une image',ol:[
 'Tracer l’axe, la lentille, O, F et F′. Placer l’objet AB perpendiculaire à l’axe, A sur l’axe.',
 'Tracer le rayon issu de B qui passe par O : il n’est pas dévié.',
 'Tracer le rayon issu de B parallèle à l’axe : il ressort en passant par F′.',
 'B′ est à l’intersection des deux rayons sortants. A′ est sur l’axe, à la verticale de B′.',
 'Si les rayons sortants s’écartent, on prolonge leurs tracés en pointillés vers l’arrière : leur intersection donne une image virtuelle.']},
{t:'Où se forme l’image ?',ol:[
 'Objet très éloigné : image en F′, réelle et très petite. C’est l’appareil photo, ou l’œil qui regarde au loin.',
 'Objet au-delà de 2F : image entre F′ et 2F′, réelle, renversée, plus petite.',
 'Objet en 2F : image en 2F′, réelle, renversée, de même taille, γ = −1.',
 'Objet entre 2F et F : image au-delà de 2F′, réelle, renversée, agrandie. C’est le projecteur.',
 'Objet en F : image à l’infini. Objet entre F et O : image virtuelle, droite, agrandie. C’est la loupe.']},
{t:'Pourquoi la relation de conjugaison',ol:[
 'Les triangles OAB et OA′B′ sont semblables, grâce au rayon qui passe par O : {{A′B′//AB}} = {{OA′//OA}}.',
 'Les triangles F′OI et F′A′B′ le sont aussi, grâce au rayon qui passe par F′ : {{A′B′//OI}} = {{F′A′//OF′}}, avec OI = AB.',
 'On égale les deux rapports, on remplace F′A′ par OA′ − OF′, puis on divise par OA′ : on obtient {{1//OA′}} − {{1//OA}} = {{1//OF′}}.']},
{t:'Utiliser la relation de conjugaison',p:[
 'Une lentille convergente a une focale de 10 cm. On calcule l’image d’un objet de 4 cm pour deux positions.'],ol:[
 'OA = −30 cm : {{1//OA′}} = {{1//10}} + {{1//−30}} = {{3 − 1//30}} = {{2//30}}, donc OA′ = 15 cm.',
 'γ = {{15//−30}} = −0,5 : l’image est réelle, renversée, deux fois plus petite. A′B′ = −2 cm.',
 'OA = −5 cm : {{1//OA′}} = {{1//10}} − {{1//5}} = −{{1//10}}, donc OA′ = −10 cm.',
 'γ = {{−10//−5}} = 2 : l’image est virtuelle, droite, deux fois plus grande. A′B′ = 8 cm.',
 'Le signe de OA′ donne la nature de l’image, celui de γ son sens, et |γ| sa taille.']},
{t:'Réelle ou virtuelle ?',p:[
 'Une image est **réelle** quand les rayons se croisent vraiment : on peut la recueillir sur un écran, comme au cinéma. Avec une seule lentille convergente, elle est alors renversée.',
 'Une image est **virtuelle** quand seuls les prolongements des rayons se croisent : on ne la voit qu’en regardant à travers la lentille. C’est le cas de la loupe, qui donne une image droite et agrandie.']},
{t:'La lentille divergente',p:[
 'Une lentille divergente écarte les rayons : un faisceau parallèle à l’axe semble, après la lentille, venir de son foyer image F′, situé devant elle. Les règles de construction sont les mêmes, avec F′ du côté de la lumière qui arrive.',
 'D’un objet réel, elle donne toujours une image virtuelle, droite et plus petite, placée entre l’objet et la lentille. Regarde à travers les lunettes d’un myope : les objets paraissent plus petits.']},
{t:'Lentilles accolées et œil',p:[
 'Deux lentilles minces accolées se comportent comme une seule lentille dont la vergence est la somme des vergences : C = C_{1} + C_{2}. Une lentille de 5 δ accolée à une lentille de −2 δ équivaut à une lentille de 3 δ, de focale {{1//3}} m ≈ 33 cm.',
 'L’œil se comporte comme une lentille convergente, le cristallin, qui forme l’image sur la rétine. L’œil du **myope** est trop convergent : l’image d’un objet lointain se forme avant la rétine, on corrige avec une lentille divergente. L’œil de l’**hypermétrope** ne l’est pas assez : on corrige avec une lentille convergente.']}],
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
 {q:'Une lentille a une distance focale de 25 cm. Sa vergence vaut :',ok:'4 δ',no:[['0,04 δ','f′ doit être en mètres : 25 cm = 0,25 m.'],['25 δ','C = {{1//f′}}, pas f′.'],['−4 δ','Une lentille convergente a une vergence positive.']],ex:'C = {{1//0,25}} = 4 δ.'},
 {q:'Une lentille a une vergence de −2 δ. Elle est :',ok:'divergente, de focale −50 cm',no:[['convergente, de focale 50 cm','Une vergence négative indique une lentille divergente.'],['divergente, de focale −2 m','f′ = {{1//C}} = {{1//−2}} = −0,5 m.'],['convergente, de focale 2 cm','Le signe et la valeur sont faux : f′ = −0,5 m.']],ex:'f′ = {{1//C}} = −0,5 m = −50 cm.'},
 {q:'Un rayon qui passe par le centre optique O d’une lentille :',ok:'n’est pas dévié',no:[['passe ensuite par F′','C’est le rayon qui arrive parallèle à l’axe.'],['ressort parallèle à l’axe','C’est le rayon qui passe par F.'],['est réfléchi','Une lentille transmet la lumière.']],ex:'Au centre, la lentille se comporte comme une lame à faces parallèles très mince.'},
 {q:'Un rayon qui arrive parallèle à l’axe d’une lentille convergente ressort :',ok:'en passant par le foyer image F′',no:[['en passant par le foyer objet F','F est devant la lentille, du côté de la lumière qui arrive.'],['sans être dévié','Seul le rayon qui passe par O n’est pas dévié.'],['parallèle à l’axe','C’est le rayon qui passe par F qui ressort parallèle.']],ex:'C’est la définition du foyer image : la loupe au soleil concentre la lumière en F′.'},
 {q:'L’axe est orienté dans le sens de la lumière. Un objet réel est placé 30 cm devant la lentille. OA vaut :',p:1,ok:'−30 cm',no:[['30 cm','A est avant O, dans le sens opposé à l’axe : OA est négatif.'],['−3 cm','La distance est de 30 cm.'],['il dépend de la focale','OA ne dépend que de la position de l’objet.']],ex:'Un objet réel placé devant la lentille a toujours OA < 0.'},
 {q:'f′ = 10 cm et OA = −30 cm. OA′ vaut :',p:1,ok:'15 cm',no:[['7,5 cm','Le signe de OA a été oublié : {{1//10}} + {{1//−30}} = {{2//30}}.'],['−15 cm','{{1//OA′}} = {{1//10}} − {{1//30}} est positif : l’image est derrière la lentille.'],['40 cm','On ne fait pas une somme de distances.']],ex:'{{1//OA′}} = {{1//OF′}} + {{1//OA}} = {{3//30}} − {{1//30}} = {{2//30}}, donc OA′ = 15 cm.'},
 {q:'Avec OA = −30 cm et OA′ = 15 cm, l’image est :',ok:'réelle, renversée, 2 fois plus petite',no:[['réelle, droite, 2 fois plus petite','γ = {{15//−30}} = −0,5 est négatif : l’image est renversée.'],['virtuelle, droite, 2 fois plus grande','OA′ > 0 : l’image est réelle.'],['réelle, renversée, 2 fois plus grande','|γ| = 0,5 < 1 : l’image est plus petite.']],ex:'γ = {{OA′//OA}} = −0,5.'},
 {q:'Un objet est placé entre le foyer F et une lentille convergente. Son image est :',ok:'virtuelle, droite et agrandie',no:[['réelle, renversée et agrandie','C’est le cas d’un objet entre F et 2F.'],['à l’infini','C’est le cas d’un objet placé exactement en F.'],['réelle, renversée et plus petite','C’est le cas d’un objet éloigné.']],ex:'C’est la loupe : les rayons ne se croisent pas derrière la lentille, seuls leurs prolongements se croisent.'},
 {q:'Un objet est placé à 2f′ devant une lentille convergente. Son image est :',ok:'réelle, renversée, de même taille',no:[['virtuelle, droite, agrandie','L’objet est au-delà de F : l’image est réelle.'],['à l’infini','L’image est à l’infini seulement si l’objet est en F.'],['réelle, droite, de même taille','Avec une seule lentille, une image réelle est renversée.']],ex:'OA = −2f′ donne OA′ = 2f′ et γ = −1.'},
 {q:'Un objet est placé exactement au foyer objet F. Son image :',p:1,ok:'se forme à l’infini',no:[['se forme en F′','C’est l’image d’un objet très éloigné.'],['est virtuelle et droite','Il faudrait placer l’objet entre F et O.'],['se forme en O','Aucune image ne se forme sur la lentille.']],ex:'Les rayons issus d’un point de F ressortent parallèles : ils ne se croisent jamais.'},
 {q:'Une lentille de 5 δ est accolée à une lentille de −2 δ. L’ensemble a une distance focale d’environ :',ok:'33 cm',no:[['14 cm','Les vergences s’ajoutent avec leur signe : 5 + (−2) = 3 δ.'],['3 cm','3 est la vergence, en dioptries : f′ = {{1//3}} m.'],['20 cm','C’est la focale de la première lentille seule.']],ex:'C = 5 − 2 = 3 δ, donc f′ = {{1//3}} m ≈ 33 cm.'},
 {q:'Un myope voit flou les objets éloignés. On corrige sa vue avec une lentille :',ok:'divergente',no:[['convergente','Son œil converge déjà trop : il faut écarter un peu les rayons.'],['sans vergence','Une lentille sans vergence ne changerait rien.'],['prismatique','Un prisme dévie la lumière sans la faire converger.']],ex:'L’œil du myope fait l’image avant la rétine : une lentille divergente la recule.'},
 {q:'Une lentille divergente donne d’un objet réel une image :',ok:'virtuelle, droite et plus petite',no:[['réelle et renversée','Les rayons s’écartent : ils ne se croisent jamais derrière la lentille.'],['virtuelle, droite et agrandie','C’est la loupe, avec une lentille convergente.'],['réelle et agrandie','Une lentille divergente ne donne pas d’image réelle d’un objet réel.']],ex:'Quelle que soit la position de l’objet, l’image est virtuelle, droite et plus petite.'}],
exos:[
 {t:'Le projecteur',e:'Un projecteur utilise une lentille convergente de focale 10 cm. On veut l’image d’une diapositive de 24 mm de haut sur un écran placé à 3 m de la lentille.',q:['1. Où placer la diapositive ?','2. Calculer le grandissement et la taille de l’image.','3. Comment faut-il placer la diapositive pour que l’image soit à l’endroit ?'],ind:'Ici, c’est OA′ qui est connu : isole {{1//OA}}.',cor:[['OA′ = 300 cm et {{1//OA}} = {{1//OA′}} − {{1//OF′}} = {{1//300}} − {{1//10}} = −{{29//300}}','Relation de conjugaison.'],['OA ≈ −10,3 cm : la diapositive est juste au-delà du foyer objet','OA < 0 : devant la lentille.'],['γ = {{300//−10,3}} = −29, donc A′B′ = 29 × 24 mm ≈ 70 cm','γ = {{OA′//OA}}.'],['γ < 0 : l’image est renversée, il faut placer la diapositive à l’envers','Le haut de la diapositive en bas.']],pi:'Les longueurs dans la même unité : 3 m = 300 cm si f′ est en centimètres.'},
 {t:'La loupe',e:'Une loupe a une vergence de 20 δ. On regarde un timbre de 1 cm placé à 3 cm devant elle.',q:['1. Calculer la distance focale.','2. Calculer la position de l’image.','3. Donner sa nature, son sens et sa taille.'],ind:'f′ = {{1//C}}, puis relation de conjugaison avec OA = −3 cm.',cor:[['f′ = {{1//20}} = 0,05 m = 5 cm','Le timbre est entre F et O.'],['{{1//OA′}} = {{1//5}} + {{1//−3}} = {{3 − 5//15}} = −{{2//15}}, donc OA′ = −7,5 cm','OA′ < 0 : l’image est du côté de l’objet.'],['γ = {{−7,5//−3}} = 2,5','γ > 0 : image droite.'],['Image virtuelle, droite, de 2,5 cm','A′B′ = 2,5 × 1 cm.']],pi:'Une image virtuelle a OA′ < 0 : ne cherche pas à la recueillir sur un écran.'},
 {t:'La lentille divergente',e:'Une lentille divergente a une distance focale de −20 cm. Un objet de 3 cm est placé à 30 cm devant elle.',q:['1. Calculer la position de l’image.','2. Calculer le grandissement et la taille de l’image.','3. Donner la nature de l’image.'],ind:'OF′ = −20 cm : n’oublie pas le signe.',cor:[['{{1//OA′}} = {{1//−20}} + {{1//−30}} = −{{3//60}} − {{2//60}} = −{{5//60}}','Relation de conjugaison.'],['OA′ = −12 cm','L’image est devant la lentille.'],['γ = {{−12//−30}} = 0,4, donc A′B′ = 1,2 cm','Image plus petite.'],['Image virtuelle, droite et plus petite','Comme toujours avec une lentille divergente et un objet réel.']],pi:'Pour une lentille divergente, OF′ est négatif : avec +20 cm, tu trouverais une image réelle, impossible ici.'}]
},

pile:{
idee:'Une pile, c’est une **oxydoréduction à distance** : au lieu de plonger le zinc dans la solution de cuivre, on sépare les deux, et les électrons sont obligés de passer par un fil. Ce courant fait marcher la lampe.',
blocs:[
{t:'Du clou à la pile',p:[
 'Quand on plonge du zinc dans une solution de sulfate de cuivre, les électrons passent directement du zinc aux ions Cu²⁺ : la solution chauffe un peu, mais aucun courant utilisable n’est produit.',
 'Séparons les deux : le zinc dans une solution de Zn²⁺, le cuivre dans une solution de Cu²⁺. Relions les lames par un fil et les solutions par un **pont salin**. Les électrons ne peuvent plus sauter directement : ils prennent le fil. Voilà un courant électrique.']},
{t:'Le rôle de chaque partie',ol:[
 'Pôle − : la lame de zinc. Le zinc s’oxyde, Zn → Zn^{2+} + 2 e^{−}. C’est l’**anode** : elle s’amincit.',
 'Pôle + : la lame de cuivre. Les ions Cu^{2+} sont réduits, Cu^{2+} + 2 e^{−} → Cu. C’est la **cathode** : elle s’épaissit, et la solution bleue pâlit.',
 'Les électrons vont du zinc au cuivre par le fil. Le courant, lui, sort par le pôle + et entre par le pôle − dans le circuit extérieur.',
 'Le **pont salin**, un tube rempli d’un gel de KCl ou de KNO_{3}, ferme le circuit. Ses cations migrent vers la demi-pile du cuivre, où des ions Cu^{2+} disparaissent ; ses anions migrent vers celle du zinc, où des ions Zn^{2+} apparaissent. Les solutions restent neutres.',
 'Sans pont salin, les charges s’accumulent et le courant s’arrête aussitôt.']},
{t:'Manipule : construis une pile',w:'pile',p:[
 'Choisis deux métaux. Le plus réducteur devient le pôle − : il s’use. L’autre devient le pôle + : il grossit. Observe les électrons dans le fil, les ions dans le pont salin, et la tension affichée par le voltmètre. Fais ensuite fonctionner la pile une heure.']},
{t:'Pourquoi E = E°(+) − E°(−)',ol:[
 'On ne peut pas mesurer le potentiel d’un seul couple : un voltmètre mesure toujours une différence entre deux points.',
 'On choisit donc une référence, l’électrode standard à hydrogène, de potentiel 0 V par convention. Le E° d’un couple est la f.é.m. de la pile qu’il forme avec cette électrode.',
 'Pour une pile formée de deux couples quelconques, la f.é.m. est la différence de leurs potentiels : E = E°(+) − E°(−). Le pôle + est le couple de plus grand E°.']},
{t:'Quelques potentiels standard',p:[
 'On mesure le E° de chaque couple contre l’électrode à hydrogène, puis on les range. Plus E° est grand, plus l’oxydant est fort ; plus il est petit, plus le réducteur est fort.'],ol:[
 'Au^{3+}/Au : 1,50 V. Ag^{+}/Ag : 0,80 V. Cu^{2+}/Cu : 0,34 V. H_{3}O^{+}/H_{2} : 0 V.',
 'Pb^{2+}/Pb : −0,13 V. Fe^{2+}/Fe : −0,44 V. Zn^{2+}/Zn : −0,76 V. Al^{3+}/Al : −1,66 V.',
 'Pile zinc-cuivre : E = 0,34 − (−0,76) = 1,10 V. Pile cuivre-argent : E = 0,80 − 0,34 = 0,46 V.',
 'Pile fer-zinc : E = −0,44 − (−0,76) = 0,32 V. Les deux E° sont négatifs, mais seule leur différence compte.']},
{t:'Prévoir une réaction avec les E°',p:[
 'Le classement des couples par leur E° est celui de la règle du gamma, mais chiffré : l’oxydant le plus fort a le plus grand E°, le réducteur le plus fort a le plus petit.',
 'Une réaction se fait spontanément entre l’oxydant du couple de plus grand E° et le réducteur du couple de plus petit E°. Plus l’écart est grand, plus la pile formée a une f.é.m. élevée.']},
{t:'Combien de temps dure une pile ?',p:[
 'Une pile s’arrête quand l’un de ses réactifs est épuisé. La quantité d’électricité qu’elle peut débiter se calcule avec le faraday, F = 96 500 C/mol, la charge d’une mole d’électrons : Q = n(e^{−}) × F.'],ol:[
 'Une pile Daniell contient 6,5 g de zinc, soit 0,1 mol, et des ions Cu^{2+} en excès.',
 'Le zinc peut céder 2 × 0,1 = 0,2 mol d’électrons, soit Q = 0,2 × 96 500 = 19 300 C.',
 'Si elle débite 0,1 A, elle dure t = {{19 300//0,1}} = 193 000 s, soit environ 54 h.',
 'Pendant ce temps, la lame de cuivre gagne 0,1 mol de cuivre, soit 6,35 g.']},
{t:'Les piles de tous les jours',p:[
 'Les piles des télécommandes, salines ou alcalines, utilisent du zinc et du dioxyde de manganèse : elles donnent 1,5 V. Les piles boutons au lithium donnent environ 3 V. Le principe reste celui de la pile Daniell : un réducteur cède ses électrons à un oxydant, à travers le circuit.',
 'Un **accumulateur**, comme la batterie au plomb d’une voiture ou la batterie lithium-ion d’un téléphone, peut être rechargé. Le chargeur force la réaction inverse : c’est une électrolyse, qui reconstitue les réactifs.']}],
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
 {q:'Dans la pile Daniell, le pôle − est :',ok:'la lame de zinc',no:[['la lame de cuivre','Le cuivre est le moins réducteur : c’est le pôle +.'],['le pont salin','Le pont salin relie les solutions, il n’est pas une électrode.'],['la solution de Cu^{2+}','Les pôles sont les lames métalliques.']],ex:'Le zinc, plus réducteur, cède ses électrons : Zn → Zn^{2+} + 2 e^{−}.'},
 {q:'Dans une pile en fonctionnement, les électrons circulent :',ok:'dans le fil, du pôle − vers le pôle +',no:[['dans le pont salin','Aucun électron ne traverse les solutions : ce sont des ions qui s’y déplacent.'],['dans le fil, du pôle + vers le pôle −','C’est le sens conventionnel du courant, opposé à celui des électrons.'],['dans les deux sens, à tour de rôle','En courant continu, le sens ne change pas.']],ex:'Les électrons quittent le zinc qui s’oxyde et vont au cuivre, où Cu^{2+} les capte.'},
 {q:'Le pont salin sert à :',p:1,ok:'fermer le circuit et garder les solutions neutres',no:[['laisser passer les électrons d’une solution à l’autre','Les électrons ne circulent que dans les métaux et les fils.'],['fournir les ions Cu^{2+}','Il contient un sel inerte, comme KCl ou KNO_{3}.'],['mesurer la tension de la pile','C’est le rôle du voltmètre.']],ex:'Ses ions migrent pour compenser les charges créées dans chaque demi-pile.'},
 {q:'E°(Zn^{2+}/Zn) = −0,76 V et E°(Cu^{2+}/Cu) = 0,34 V. La f.é.m. de la pile Daniell vaut :',ok:'1,10 V',no:[['0,42 V','On soustrait les potentiels : 0,34 − (−0,76).'],['−1,10 V','E = E°(+) − E°(−) est toujours positive.'],['0,34 V','C’est seulement le potentiel du pôle +.']],ex:'E = 0,34 − (−0,76) = 1,10 V.'},
 {q:'Une pile cuivre-argent : E°(Cu^{2+}/Cu) = 0,34 V et E°(Ag^{+}/Ag) = 0,80 V. Son pôle + et sa f.é.m. sont :',p:1,ok:'l’argent, 0,46 V',no:[['le cuivre, 0,46 V','Le pôle + est le couple de plus grand E°.'],['l’argent, 1,14 V','On soustrait les potentiels, on ne les additionne pas.'],['l’argent, 0,92 V','On ne multiplie jamais un E° par un coefficient de l’équation.']],ex:'E = 0,80 − 0,34 = 0,46 V, même si le bilan s’écrit Cu + 2 Ag^{+} → Cu^{2+} + 2 Ag.'},
 {q:'E°(Pb^{2+}/Pb) = −0,13 V et E°(Fe^{2+}/Fe) = −0,44 V. La réaction spontanée est :',ok:'Fe + Pb^{2+} → Fe^{2+} + Pb',no:[['Pb + Fe^{2+} → Pb^{2+} + Fe','Le réducteur le plus fort est Fe, de plus petit E°.'],['Fe + Fe^{2+} → 2 Fe','Il faut un oxydant et un réducteur de deux couples différents.'],['aucune, car les deux E° sont négatifs','Seul l’ordre des E° compte, pas leur signe.']],ex:'L’oxydant de plus grand E°, Pb^{2+}, réagit avec le réducteur de plus petit E°, Fe.'},
 {q:'Le potentiel standard du couple H_{3}O^{+}/H_{2} vaut 0 V :',ok:'par convention',no:[['parce que l’hydrogène ne réagit pas','Il réagit : il est même le repère des acides.'],['parce que H_{2} est une molécule neutre','Tous les réducteurs métalliques sont neutres aussi.'],['parce qu’on l’a mesuré égal à 0','Un potentiel seul ne se mesure pas : on choisit une référence.']],ex:'On mesure toujours une différence : on a choisi cette électrode comme zéro.'},
 {q:'Pendant le fonctionnement d’une pile Daniell, la lame de cuivre :',ok:'s’épaissit, et la solution bleue pâlit',no:[['s’amincit','C’est le zinc qui s’use : il s’oxyde.'],['ne change pas','Du cuivre s’y dépose : Cu^{2+} + 2 e^{−} → Cu.'],['se recouvre de zinc','Les ions Zn^{2+} restent dans leur demi-pile.']],ex:'Au pôle +, les ions Cu^{2+} sont réduits en cuivre métal.'},
 {q:'Une pile Daniell a consommé 0,65 g de zinc (M = 65 g/mol). La quantité d’électricité débitée vaut (F = 96 500 C/mol) :',ok:'1 930 C',no:[['965 C','Chaque atome de zinc cède 2 électrons.'],['62 725 C','On multiplie F par la quantité d’électrons, pas par la masse.'],['3 860 C','n(Zn) = 0,01 mol donne 0,02 mol d’électrons, pas 0,04.']],ex:'n(e^{−}) = 2 × 0,01 = 0,02 mol, Q = 0,02 × 96 500 = 1 930 C.'},
 {q:'Dans le pont salin de la pile Daniell, les ions K^{+} se déplacent vers :',p:1,ok:'la demi-pile du cuivre',no:[['la demi-pile du zinc','Là, des ions Zn^{2+} apparaissent : ce sont des anions qu’il faut y apporter.'],['le fil extérieur','Les ions restent dans les solutions et le pont.'],['nulle part : ils restent immobiles','Sans leur migration, les charges s’accumuleraient et la pile s’arrêterait.']],ex:'Côté cuivre, des ions Cu^{2+} disparaissent : les cations K^{+} viennent les remplacer.'},
 {q:'Recharger un accumulateur, c’est :',ok:'réaliser une électrolyse, qui force la réaction inverse',no:[['remplacer les électrodes','On ne démonte rien : on fait passer un courant en sens inverse.'],['ajouter de l’eau','L’eau ne rend pas l’énergie chimique.'],['le laisser au repos','Au repos, il ne se recharge pas.']],ex:'Le chargeur impose un courant qui reconstitue les réactifs.'},
 {q:'Une pile est formée avec les couples Zn^{2+}/Zn (−0,76 V) et Al^{3+}/Al (−1,66 V). Sa f.é.m. vaut :',p:1,ok:'0,90 V',no:[['−0,90 V','On soustrait le plus petit E° du plus grand : la f.é.m. est positive.'],['2,42 V','On soustrait les potentiels, on n’additionne pas leurs valeurs.'],['2,70 V','On ne multiplie pas la f.é.m. par les coefficients du bilan.']],ex:'E = −0,76 − (−1,66) = 0,90 V ; le pôle − est l’aluminium.'},
 {q:'Une pile Daniell cesse de fonctionner quand :',ok:'le zinc ou les ions Cu^{2+} sont épuisés',no:[['le cuivre est entièrement consommé','Le cuivre n’est pas consommé : il se forme.'],['les ions Zn^{2+} sont épuisés','Les ions Zn^{2+} sont produits, pas consommés.'],['le pont salin est sec, quoi qu’il arrive','Un pont sec arrête la pile, mais ce n’est pas la fin normale.']],ex:'La pile s’arrête quand l’un des réactifs a disparu : c’est le réactif limitant.'}],
exos:[
 {t:'La pile zinc-argent',e:'On réalise une pile avec une lame de zinc dans une solution de Zn^{2+} et une lame d’argent dans une solution de Ag^{+}. E°(Zn^{2+}/Zn) = −0,76 V, E°(Ag^{+}/Ag) = 0,80 V.',q:['1. Quelle est la polarité de la pile ?','2. Écrire les demi-équations aux électrodes, puis le bilan.','3. Calculer sa f.é.m.','4. Écrire le schéma conventionnel de la pile.'],ind:'Le pôle + est le couple de plus grand E°.',cor:[['Pôle + : argent ; pôle − : zinc','0,80 V > −0,76 V.'],['Pôle − : Zn → Zn^{2+} + 2 e^{−} ; pôle + : Ag^{+} + e^{−} → Ag','Oxydation au pôle −, réduction au pôle +.'],['Bilan : Zn + 2 Ag^{+} → Zn^{2+} + 2 Ag','On multiplie la seconde demi-équation par 2.'],['E = 0,80 − (−0,76) = 1,56 V','On ne multiplie pas le E° de l’argent par 2.'],['Zn | Zn^{2+} || Ag^{+} | Ag','Pôle − à gauche.']],pi:'Le coefficient 2 sert à équilibrer les électrons, pas à calculer la f.é.m.'},
 {t:'L’usure de la pile',e:'Une pile Daniell débite un courant constant de 0,2 A pendant 2 h. F = 96 500 C/mol, Zn = 65 g/mol, Cu = 63,5 g/mol.',q:['1. Calculer la quantité d’électricité débitée.','2. Calculer la quantité de matière d’électrons.','3. De combien la masse de la lame de zinc diminue-t-elle ?','4. De combien celle de la lame de cuivre augmente-t-elle ?'],ind:'Q = I × t, puis n(e^{−}) = {{Q//F}}.',cor:[['Q = 0,2 × 7 200 = 1 440 C','2 h = 7 200 s.'],['n(e^{−}) = {{1 440//96 500}} ≈ 0,014 9 mol','Le faraday est la charge d’une mole d’électrons.'],['n(Zn) = {{0,014 9//2}} ≈ 0,007 5 mol, soit environ 0,49 g','Chaque Zn cède 2 électrons.'],['n(Cu) ≈ 0,007 5 mol, soit environ 0,47 g','Chaque Cu^{2+} capte 2 électrons.']],pi:'La durée doit être en secondes : avec 2, le résultat serait 3 600 fois trop petit.'},
 {t:'Mesurer des potentiels',e:'Une pile plomb-cuivre a une f.é.m. de 0,47 V, avec le plomb au pôle −. Une pile nickel-cuivre a une f.é.m. de 0,57 V, avec le nickel au pôle −. E°(Cu^{2+}/Cu) = 0,34 V.',q:['1. Calculer E°(Pb^{2+}/Pb) et E°(Ni^{2+}/Ni).','2. Classer les trois couples.','3. Une lame de nickel est plongée dans une solution de Pb^{2+}. Que se passe-t-il ?'],ind:'E = E°(+) − E°(−), avec le cuivre au pôle + dans les deux piles.',cor:[['E°(Pb^{2+}/Pb) = 0,34 − 0,47 = −0,13 V','Le plomb est le pôle −.'],['E°(Ni^{2+}/Ni) = 0,34 − 0,57 = −0,23 V','Même raisonnement.'],['Classement : Cu^{2+}/Cu (0,34 V), Pb^{2+}/Pb (−0,13 V), Ni^{2+}/Ni (−0,23 V)','Du plus fort oxydant au plus fort réducteur.'],['Ni + Pb^{2+} → Ni^{2+} + Pb : du plomb se dépose sur le nickel','Pb^{2+} a le plus grand E°, Ni le plus petit.']],pi:'Le métal au pôle − a le plus petit E° : on retranche la f.é.m. au potentiel du cuivre, on ne l’ajoute pas.'}]
},

elys:{
idee:'Une électrolyse, c’est une **pile que l’on fait marcher à l’envers** : un générateur pousse les électrons dans le sens contraire de la réaction naturelle, et force une transformation qui ne se ferait pas toute seule.',
blocs:[
{t:'Forcer la nature',p:[
 'Une solution de chlorure de cuivre reste bleue indéfiniment : les ions Cu²⁺ et Cl⁻ ne réagissent pas entre eux. C’est l’inverse qui est naturel : le cuivre et le dichlore réagissent spontanément pour former ces ions.',
 'Plonge deux électrodes de graphite dans la solution et relie-les à un générateur. Du cuivre se dépose sur l’une, du dichlore se dégage sur l’autre : le générateur a forcé la réaction inverse de la réaction naturelle, Cu²⁺ + 2 Cl⁻ → Cu + Cl_{2}.']},
{t:'Anode et cathode, sans confusion',ol:[
 'L’**anode** est l’électrode où se produit une **oxydation**. Dans une électrolyse, elle est reliée au pôle + du générateur.',
 'La **cathode** est l’électrode où se produit une **réduction**. Dans une électrolyse, elle est reliée au pôle −.',
 'Pour retenir : anode et oxydation commencent par une voyelle, cathode et réduction par une consonne.',
 'Les cations, comme Cu^{2+}, migrent vers la cathode ; les anions, comme Cl^{−}, vers l’anode.',
 'Attention : dans une pile, l’anode est le pôle −. C’est le lieu de l’oxydation qui définit l’anode, pas le signe du pôle.']},
{t:'Manipule : l’électrolyse du chlorure de cuivre',w:'electrolyse',p:[
 'Règle l’intensité et fais passer le courant. Les ions Cu²⁺ migrent vers la cathode et s’y déposent ; les ions Cl⁻ migrent vers l’anode et y forment des bulles de dichlore. Le compteur calcule la masse de cuivre déposée.']},
{t:'L’électrolyse de l’eau',p:[
 'L’eau pure conduit très mal : on ajoute un peu d’acide sulfurique ou de soude. À la cathode, les ions H^{+} sont réduits : 2 H^{+} + 2 e^{−} → H_{2}. À l’anode, l’eau est oxydée : 2 H_{2}O → O_{2} + 4 H^{+} + 4 e^{−}.',
 'Bilan : 2 H_{2}O → 2 H_{2} + O_{2}. On recueille deux fois plus de dihydrogène que de dioxygène, en volume. Le dihydrogène produit une légère détonation avec une flamme ; le dioxygène rallume une bûchette incandescente.']},
{t:'L’électrolyse à anode soluble',p:[
 'On électrolyse une solution de sulfate de cuivre avec une anode en cuivre. À l’anode, le cuivre métal s’oxyde : Cu → Cu^{2+} + 2 e^{−}. À la cathode, les ions Cu^{2+} se réduisent : Cu^{2+} + 2 e^{−} → Cu.',
 'Il ne se passe globalement qu’un transport de cuivre de l’anode vers la cathode : la concentration de la solution ne change pas. C’est le principe du cuivrage d’un objet placé à la cathode, et de la purification du cuivre : les impuretés de l’anode tombent au fond ou restent en solution.']},
{t:'Pourquoi m = {{M I t//n F}}',ol:[
 'Le générateur fait passer la quantité d’électricité Q = I × t, en coulombs.',
 'Une mole d’électrons porte une charge de 96 500 C : c’est le **faraday** F. La quantité de matière d’électrons est donc n(e⁻) = {{Q//F}}.',
 'Chaque ion Cu²⁺ consomme 2 électrons : n(Cu) = {{n(e⁻)//2}}. Pour un ion M^{n+}, on divise par n.',
 'La masse déposée vaut m = n × M, d’où m = {{M × I × t//n × F}}.']},
{t:'Un calcul complet',ol:[
 'On argente un objet avec un courant de 0,5 A pendant 30 min, soit 1 800 s.',
 'Q = 0,5 × 1 800 = 900 C, donc n(e^{−}) = {{900//96 500}} ≈ 9,3 × 10^{−3} mol.',
 'Ag^{+} + e^{−} → Ag : un électron par atome, n(Ag) ≈ 9,3 × 10^{−3} mol, soit m ≈ 9,3 × 10^{−3} × 108 ≈ 1,0 g.',
 'Avec la même quantité d’électricité dans une solution de Cu^{2+}, on ne déposerait que 4,7 × 10^{−3} mol de cuivre, soit 0,30 g.',
 'Si l’on ne dépose en réalité que 0,9 g d’argent, le rendement de l’électrolyse vaut {{0,9//1,0}} = 90 %.']},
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
 {q:'Dans une électrolyse, l’anode est l’électrode :',p:1,ok:'reliée au pôle +, où a lieu l’oxydation',no:[['reliée au pôle +, où a lieu la réduction','À l’anode, on a toujours une oxydation.'],['reliée au pôle −, où a lieu l’oxydation','Dans une électrolyse, l’anode est reliée au pôle + du générateur.'],['reliée au pôle −, où a lieu la réduction','C’est la cathode.']],ex:'Anode et oxydation commencent par une voyelle, cathode et réduction par une consonne.'},
 {q:'Dans l’électrolyse du chlorure de cuivre, à la cathode :',ok:'du cuivre se dépose',no:[['du dichlore se dégage','Le dichlore se forme à l’anode, par oxydation des ions Cl^{−}.'],['du dihydrogène se dégage','Les ions Cu^{2+} sont réduits avant l’eau.'],['le cuivre se dissout','C’est ce qui arrive à une anode en cuivre, pas à la cathode.']],ex:'Cu^{2+} + 2 e^{−} → Cu : une réduction.'},
 {q:'Pendant l’électrolyse, les ions Cl^{−} migrent vers :',ok:'l’anode',no:[['la cathode','Les anions sont attirés par l’électrode reliée au pôle +.'],['le générateur, à travers les fils','Les ions restent dans la solution.'],['aucune électrode','Le champ électrique entre les électrodes les met en mouvement.']],ex:'À l’anode, ils sont oxydés : 2 Cl^{−} → Cl_{2} + 2 e^{−}.'},
 {q:'Un courant de 2 A passe pendant 10 min. La quantité d’électricité vaut :',ok:'1 200 C',no:[['20 C','La durée doit être en secondes : 600 s.'],['5 C','Q = I × t : on multiplie.'],['2 400 C','2 × 600 = 1 200.']],ex:'Q = 2 × 600 = 1 200 C.'},
 {q:'Une quantité d’électricité de 9 650 C correspond à (F = 96 500 C/mol) :',ok:'0,1 mol d’électrons',no:[['0,05 mol d’électrons','Le facteur 2 est celui du cuivre, pas celui des électrons.'],['10 mol d’électrons','n(e^{−}) = {{Q//F}}, pas {{F//Q}}.'],['9 650 mol d’électrons','Il faut diviser par la charge d’une mole d’électrons.']],ex:'n(e^{−}) = {{9 650//96 500}} = 0,1 mol.'},
 {q:'0,1 mol d’électrons traverse une solution de Cu^{2+}. La masse de cuivre déposé vaut (Cu = 63,5 g/mol) :',p:1,ok:'3,175 g',no:[['6,35 g','Chaque Cu^{2+} consomme 2 électrons : 0,05 mol de cuivre.'],['1,59 g','On divise par 2, pas par 4.'],['0,05 g','0,05 est la quantité de matière, en moles.']],ex:'n(Cu) = {{0,1//2}} = 0,05 mol, m = 0,05 × 63,5 = 3,175 g.'},
 {q:'À courant et durée égaux, une électrolyse dépose :',ok:'deux fois plus de moles d’argent que de moles de cuivre',no:[['autant de moles d’argent que de cuivre','Ag^{+} consomme 1 électron, Cu^{2+} en consomme 2.'],['deux fois moins de moles d’argent','C’est l’inverse : l’argent demande moins d’électrons par atome.'],['la même masse d’argent et de cuivre','Les quantités de matière et les masses molaires diffèrent.']],ex:'Avec les mêmes électrons : n(Ag) = n(e^{−}) et n(Cu) = {{n(e^{−})//2}}.'},
 {q:'Dans l’électrolyse de l’eau, on recueille 20 mL de dihydrogène. Le volume de dioxygène vaut :',ok:'10 mL',no:[['20 mL','Le bilan 2 H_{2}O → 2 H_{2} + O_{2} donne deux fois moins de O_{2}.'],['40 mL','C’est l’inverse : le dihydrogène est le gaz le plus abondant.'],['5 mL','Le rapport est 2, pas 4.']],ex:'Pour 2 H_{2}, il se forme 1 O_{2} : V(O_{2}) = {{20//2}} = 10 mL.'},
 {q:'Dans l’électrolyse de l’eau, le dihydrogène se forme :',ok:'à la cathode',no:[['à l’anode','À l’anode, l’eau est oxydée en dioxygène.'],['dans tout le volume de la solution','Les gaz se forment au contact des électrodes.'],['dans le générateur','Le générateur ne fait que fournir l’énergie.']],ex:'2 H_{3}O^{+} + 2 e^{−} → H_{2} + 2 H_{2}O : une réduction, donc à la cathode.'},
 {q:'On électrolyse une solution de sulfate de cuivre avec une anode en cuivre. La concentration en ions Cu^{2+} :',p:1,ok:'reste constante',no:[['diminue','L’anode en cuivre fournit autant d’ions Cu^{2+} que la cathode en consomme.'],['augmente','Chaque ion formé à l’anode est consommé à la cathode.'],['devient nulle','Le cuivre de l’anode reconstitue sans cesse les ions.']],ex:'C’est une électrolyse à anode soluble : du cuivre passe de l’anode à la cathode.'},
 {q:'Une électrolyse se distingue d’une pile, car :',ok:'elle consomme de l’énergie électrique pour forcer une réaction',no:[['elle produit de l’énergie électrique','C’est la pile qui en produit.'],['elle ne met en jeu aucun transfert d’électrons','C’est aussi une oxydoréduction.'],['elle se fait sans électrodes','Il faut une anode et une cathode.']],ex:'La réaction d’une électrolyse ne se ferait pas spontanément.'},
 {q:'Pour chromer une pièce métallique, on la place :',ok:'à la cathode',no:[['à l’anode','À l’anode, le métal s’oxyde et se dissout.'],['dans le pont salin','Une électrolyse n’a pas de pont salin.'],['hors de la solution, près des électrodes','La pièce doit être une électrode.']],ex:'À la cathode, les ions Cr^{3+} sont réduits et le chrome se dépose sur la pièce.'},
 {q:'Pour déposer 0,635 g de cuivre avec un courant de 0,5 A, il faut (Cu = 63,5 g/mol, F = 96 500 C/mol) :',ok:'3 860 s',no:[['1 930 s','Il faut 2 électrons par ion Cu^{2+} : 0,02 mol d’électrons.'],['965 s','On divise Q par I, on ne multiplie pas.'],['64 s','64 est la durée en minutes, pas en secondes.']],ex:'n(Cu) = 0,01 mol, n(e^{−}) = 0,02 mol, Q = 1 930 C, t = {{1 930//0,5}} = 3 860 s ≈ 64 min.'}],
exos:[
 {t:'L’électrolyse du chlorure de cuivre',e:'On électrolyse une solution de chlorure de cuivre avec un courant de 1,5 A pendant 20 min. F = 96 500 C/mol, Cu = 63,5 g/mol, V_{m} = 24 L/mol.',q:['1. Écrire les réactions aux électrodes et le bilan.','2. Calculer la quantité d’électricité et la quantité d’électrons.','3. Calculer la masse de cuivre déposé.','4. Calculer le volume de dichlore dégagé.'],ind:'Q = I × t, puis n(e^{−}) = {{Q//F}}.',cor:[['Cathode : Cu^{2+} + 2 e^{−} → Cu ; anode : 2 Cl^{−} → Cl_{2} + 2 e^{−} ; bilan : Cu^{2+} + 2 Cl^{−} → Cu + Cl_{2}','Réaction forcée.'],['Q = 1,5 × 1 200 = 1 800 C, n(e^{−}) = {{1 800//96 500}} ≈ 0,018 7 mol','20 min = 1 200 s.'],['n(Cu) ≈ 0,009 3 mol, m ≈ 0,59 g','Deux électrons par ion Cu^{2+}.'],['n(Cl_{2}) ≈ 0,009 3 mol, V ≈ 0,22 L','Deux électrons par molécule de Cl_{2}.']],pi:'Autant de moles de cuivre que de dichlore : chacun échange 2 électrons.'},
 {t:'Argenter une cuillère',e:'On veut déposer une couche d’argent de 10 µm sur une cuillère de 50 cm² de surface, avec un courant de 0,2 A. Masse volumique de l’argent : 10,5 g/cm³, Ag = 108 g/mol, F = 96 500 C/mol.',q:['1. Calculer le volume puis la masse d’argent à déposer.','2. Calculer la quantité d’électrons nécessaire.','3. Calculer la durée de l’électrolyse.','4. À quelle électrode place-t-on la cuillère ?'],ind:'10 µm = 10^{−3} cm.',cor:[['V = 50 × 10^{−3} = 0,05 cm³, m = 0,05 × 10,5 = 0,525 g','Surface × épaisseur.'],['n(Ag) = {{0,525//108}} ≈ 4,9 × 10^{−3} mol = n(e^{−})','Ag^{+} + e^{−} → Ag.'],['Q ≈ 4,9 × 10^{−3} × 96 500 ≈ 470 C, t = {{470//0,2}} ≈ 2 350 s, soit environ 39 min','t = {{Q//I}}.'],['À la cathode','C’est là que les ions Ag^{+} sont réduits.']],pi:'Convertis l’épaisseur en cm, comme la surface : 10 µm = 0,001 cm.'},
 {t:'L’électrolyse de l’eau',e:'On électrolyse de l’eau légèrement acidifiée avec un courant de 2 A pendant 965 s. F = 96 500 C/mol, V_{m} = 24 L/mol.',q:['1. Écrire les réactions aux électrodes et le bilan.','2. Calculer la quantité d’électrons échangés.','3. Calculer les volumes de gaz recueillis.','4. Comment identifier chaque gaz ?'],ind:'La cathode donne H_{2}, l’anode donne O_{2}.',cor:[['Cathode : 2 H^{+} + 2 e^{−} → H_{2} ; anode : 2 H_{2}O → O_{2} + 4 H^{+} + 4 e^{−} ; bilan : 2 H_{2}O → 2 H_{2} + O_{2}','Il faut 4 électrons pour une molécule de O_{2}.'],['Q = 2 × 965 = 1 930 C, n(e^{−}) = 0,02 mol','n = {{Q//F}}.'],['n(H_{2}) = 0,01 mol, soit 0,24 L ; n(O_{2}) = 0,005 mol, soit 0,12 L','Deux fois plus de dihydrogène.'],['H_{2} : légère détonation avec une flamme ; O_{2} : rallume une bûchette incandescente','Les tests habituels.']],pi:'O_{2} demande 4 électrons, H_{2} seulement 2 : c’est ce qui explique le rapport des volumes.'}]
},

vsec:{
idee:'L’oxydoréduction n’a pas besoin de solution : à haute température, un réducteur **arrache l’oxygène** d’un oxyde métallique. C’est ainsi qu’on obtient le fer, le cuivre ou le zinc à partir de leurs minerais.',
blocs:[
{t:'Du minerai au métal',p:[
 'Dans la nature, la plupart des métaux sont combinés à l’oxygène : le minerai de fer, c’est surtout de l’oxyde Fe_{2}O_{3}, comme la rouille. Pour récupérer le métal, il faut lui arracher son oxygène.',
 'On utilise un corps plus avide d’oxygène que le métal : le carbone, le monoxyde de carbone ou l’aluminium. L’oxyde est **réduit**, il perd son oxygène ; le réducteur est **oxydé**, il le gagne.']},
{t:'Réduire un oxyde : des exemples',ol:[
 'Oxyde de cuivre et carbone, chauffés : 2 CuO + C → 2 Cu + CO_{2}. La poudre noire devient rouge, et le gaz trouble l’eau de chaux.',
 'Oxyde de cuivre et dihydrogène : CuO + H_{2} → Cu + H_{2}O.',
 'Oxyde de zinc et carbone : ZnO + C → Zn + CO, à très haute température.',
 'Oxyde de fer et aluminium : Fe_{2}O_{3} + 2 Al → 2 Fe + Al_{2}O_{3}.',
 'La réaction ne se fait que si le réducteur est plus avide d’oxygène que le métal : l’aluminium réduit l’oxyde de fer, mais le fer ne réduit pas l’oxyde d’aluminium.']},
{t:'Manipule : l’aluminothermie',w:'thermite',p:[
 'Mélange de l’oxyde de fer et de la poudre d’aluminium, puis allume. La réaction est si violente qu’elle fait fondre le fer : on s’en sert pour souder les rails de chemin de fer. Regarde les atomes d’oxygène changer de partenaire.']},
{t:'Le nombre d’oxydation, une charge fictive',ol:[
 'Dans les oxydes, on fait comme si chaque atome d’oxygène avait pris 2 électrons : son nombre d’oxydation vaut −II. L’hydrogène vaut +I, et un corps simple vaut 0.',
 'La somme des n.o. d’un édifice vaut sa charge. Dans Fe_{2}O_{3} : 2x + 3 × (−II) = 0, donc le fer est à +III.',
 'Quand un n.o. **augmente**, l’élément est oxydé ; quand il **diminue**, il est réduit. Dans l’aluminothermie, Fe passe de +III à 0 (réduit) et Al de 0 à +III (oxydé).',
 'Les variations se compensent : 2 × (−3) pour le fer, 2 × (+3) pour l’aluminium. C’est une façon d’équilibrer les équations.']},
{t:'Calculer des nombres d’oxydation',ol:[
 'Cu dans CuO : x − 2 = 0, donc +II. Zn dans ZnO : +II. Al dans Al_{2}O_{3} : 2x − 6 = 0, donc +III.',
 'C dans CO : +II. C dans CO_{2} : +IV. C dans CH_{4} : x + 4 = 0, donc −IV.',
 'Dans un ion, la somme vaut sa charge. MnO_{4}^{−} : x − 8 = −1, donc +VII. SO_{4}^{2−} : x − 8 = −2, donc +VI. Cr_{2}O_{7}^{2−} : 2x − 14 = −2, donc +VI.',
 'Fe dans Fe_{3}O_{4} : 3x − 8 = 0, donc +{{8//3}} en moyenne : l’oxyde contient à la fois du fer +II et du fer +III.',
 'Exception : dans l’eau oxygénée H_{2}O_{2}, l’oxygène est à −I.']},
{t:'Équilibrer avec les n.o.',ol:[
 'Repérer les éléments dont le n.o. change. Dans CuO + C → Cu + CO_{2} : le cuivre passe de +II à 0, le carbone de 0 à +IV.',
 'Calculer les variations : −2 pour un cuivre, +4 pour un carbone.',
 'Les rendre égales : 2 cuivres pour 1 carbone. 2 CuO + C → 2 Cu + CO_{2}.',
 'Vérifier les autres atomes : 2 oxygènes de chaque côté.',
 'Avec Fe_{2}O_{3} et CO : le fer perd 3 par atome, soit −6 pour Fe_{2}O_{3} ; le carbone passe de +II à +IV, soit +2. Il faut 3 CO : Fe_{2}O_{3} + 3 CO → 2 Fe + 3 CO_{2}.']},
{t:'Le haut fourneau',fig:'fourneau',p:[
 'Dans un haut fourneau, on verse par le haut du minerai de fer et du coke, c’est-à-dire du carbone. En bas, on souffle de l’air chaud : le coke brûle et donne du monoxyde de carbone CO.',
 'En remontant, CO réduit l’oxyde de fer : Fe_{2}O_{3} + 3 CO → 2 Fe + 3 CO_{2}. Le fer fondu coule au fond et sort par le bas : c’est la fonte, que l’on transforme ensuite en acier.']},
{t:'Les bilans de masse de la sidérurgie',p:[
 'Combien de fer peut-on tirer d’une tonne d’oxyde Fe_{2}O_{3} ? M(Fe_{2}O_{3}) = 160 g/mol, donc 10^{6} g représentent 6 250 mol. Chaque mole d’oxyde donne 2 mol de fer : 12 500 mol, soit 12 500 × 56 = 700 kg de fer.',
 'Il faut pour cela 3 × 6 250 = 18 750 mol de CO, soit 525 kg. La fonte qui sort du haut fourneau contient encore 3 à 4 % de carbone : on la transforme en acier en brûlant une partie de ce carbone par du dioxygène.']}],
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
 {q:'Dans 2 CuO + C → 2 Cu + CO_{2}, le réducteur est :',ok:'le carbone C',no:[['l’oxyde de cuivre CuO','CuO perd son oxygène : il est réduit, c’est l’oxydant.'],['le cuivre Cu','Cu est le produit de la réduction.'],['le dioxyde de carbone CO_{2}','CO_{2} est le produit de l’oxydation du carbone.']],ex:'Le carbone prend l’oxygène : il est oxydé, c’est le réducteur.'},
 {q:'Dans un oxyde métallique, le nombre d’oxydation de l’oxygène vaut :',ok:'−II',no:[['+II','L’oxygène, très électronégatif, est compté comme ayant pris 2 électrons.'],['0','0 est le n.o. de l’oxygène dans le corps simple O_{2}.'],['−I','−I est le cas particulier de l’eau oxygénée H_{2}O_{2}.']],ex:'On fait comme si chaque O avait gagné 2 électrons.'},
 {q:'Le nombre d’oxydation du fer dans Fe_{2}O_{3} vaut :',ok:'+III',no:[['+II','2x − 6 = 0 donne x = +3.'],['+VI','+VI est la somme pour les deux atomes de fer.'],['−III','L’oxygène est négatif : le fer est positif.']],ex:'2x + 3 × (−II) = 0, donc x = +III.'},
 {q:'Le nombre d’oxydation du manganèse dans l’ion MnO_{4}^{−} vaut :',p:1,ok:'+VII',no:[['+VIII','La somme des n.o. vaut la charge de l’ion, −1, et non 0.'],['+VI','x − 8 = −1 donne x = +7.'],['−VII','Le manganèse est lié à des oxygènes : il est positif.']],ex:'x + 4 × (−II) = −1, donc x = +VII.'},
 {q:'Le nombre d’oxydation du carbone dans CO_{2} vaut :',ok:'+IV',no:[['+II','+II est sa valeur dans CO.'],['−IV','−IV est sa valeur dans CH_{4}.'],['0','0 est sa valeur dans le carbone pur.']],ex:'x + 2 × (−II) = 0, donc x = +IV.'},
 {q:'Un élément est oxydé quand son nombre d’oxydation :',ok:'augmente',no:[['diminue','Une diminution indique une réduction.'],['reste le même','S’il ne change pas, l’élément n’est ni oxydé ni réduit.'],['devient négatif','Le signe ne compte pas : c’est le sens de la variation.']],ex:'Perdre des électrons fait monter le n.o.'},
 {q:'Dans Fe_{2}O_{3} + 2 Al → 2 Fe + Al_{2}O_{3}, le fer :',p:1,ok:'est réduit : son n.o. passe de +III à 0',no:[['est oxydé : son n.o. passe de 0 à +III','C’est l’aluminium qui passe de 0 à +III.'],['n’est ni oxydé ni réduit','Son n.o. change : de +III à 0.'],['est réduit : son n.o. passe de +II à 0','Dans Fe_{2}O_{3}, le fer est à +III.']],ex:'Le fer perd son oxygène : son n.o. diminue.'},
 {q:'Dans un haut fourneau, le principal réducteur de l’oxyde de fer est :',ok:'le monoxyde de carbone CO',no:[['le dioxygène de l’air','Le dioxygène oxyde, il ne réduit pas.'],['le dioxyde de carbone CO_{2}','CO_{2} est le produit : le carbone y est déjà à +IV.'],['le fer','Le fer est le produit de la réduction.']],ex:'Fe_{2}O_{3} + 3 CO → 2 Fe + 3 CO_{2}.'},
 {q:'Pour réduire 2 mol de Fe_{2}O_{3} par le monoxyde de carbone, il faut :',ok:'6 mol de CO',no:[['3 mol de CO','3 mol suffisent pour 1 mol de Fe_{2}O_{3} seulement.'],['2 mol de CO','Chaque Fe_{2}O_{3} a 3 atomes d’oxygène à céder.'],['4 mol de CO','Il faut un CO par atome d’oxygène : 2 × 3 = 6.']],ex:'Fe_{2}O_{3} + 3 CO → 2 Fe + 3 CO_{2}, multiplié par 2.'},
 {q:'La réduction complète de 160 g de Fe_{2}O_{3} (M = 160 g/mol) donne une masse de fer de (Fe = 56 g/mol) :',ok:'112 g',no:[['56 g','Chaque Fe_{2}O_{3} contient deux atomes de fer.'],['160 g','L’oxygène part : il reste moins de masse.'],['224 g','1 mol de Fe_{2}O_{3} donne 2 mol de Fe, pas 4.']],ex:'1 mol de Fe_{2}O_{3} donne 2 mol de fer, soit 2 × 56 = 112 g.'},
 {q:'L’aluminium peut réduire l’oxyde de fer, mais le fer ne peut pas réduire l’oxyde d’aluminium, car :',ok:'l’aluminium est plus avide d’oxygène que le fer',no:[['le fer est plus léger que l’aluminium','Le fer est plus dense que l’aluminium, et la masse ne compte pas.'],['l’oxyde d’aluminium n’existe pas','Al_{2}O_{3} est l’alumine, très répandue.'],['le fer ne réagit jamais à haute température','C’est la force réductrice qui compte.']],ex:'Un réducteur prend l’oxygène d’un oxyde si son affinité pour l’oxygène est plus grande.'},
 {q:'Dans Fe_{3}O_{4}, le nombre d’oxydation moyen du fer vaut :',p:1,ok:'+{{8//3}}',no:[['+III','3x = 8 donne x = {{8//3}}, pas 3.'],['+II','Il faut que 3x − 8 = 0.'],['+IV','4 est le nombre d’atomes d’oxygène.']],ex:'3x + 4 × (−II) = 0, donc x = +{{8//3}} : un mélange de Fe(+II) et de Fe(+III).'},
 {q:'Dans 2 CuO + C → 2 Cu + CO_{2}, la diminution totale des n.o. du cuivre vaut :',ok:'4',no:[['2','Il y a deux atomes de cuivre, qui perdent chacun 2 unités.'],['8','Chaque cuivre passe de +II à 0 : 2 × 2 = 4.'],['0','Le cuivre passe de +II à 0 : son n.o. change.']],ex:'Elle compense l’augmentation du carbone, de 0 à +IV.'}],
exos:[
 {t:'La réduction de l’oxyde de cuivre',e:'On chauffe 7,95 g d’oxyde de cuivre CuO avec du carbone en poudre : 2 CuO + C → 2 Cu + CO_{2}. Cu = 63,5, O = 16, C = 12 g/mol, V_{m} = 24 L/mol.',q:['1. Donner les n.o. du cuivre et du carbone avant et après. Qui est oxydé ?','2. Calculer la masse de carbone nécessaire.','3. Calculer la masse de cuivre obtenu.','4. Calculer le volume de CO_{2} dégagé.'],ind:'n(CuO) = {{7,95//79,5}}.',cor:[['Cu : +II → 0, réduit ; C : 0 → +IV, oxydé','Variations : 2 × (−2) et +4.'],['n(CuO) = 0,1 mol, n(C) = 0,05 mol, soit 0,6 g','Deux CuO pour un C.'],['n(Cu) = 0,1 mol, soit 6,35 g','Autant de Cu que de CuO.'],['n(CO_{2}) = 0,05 mol, soit 1,2 L','Il trouble l’eau de chaux.']],pi:'Il faut deux fois moins de carbone que d’oxyde : le carbone prend deux atomes d’oxygène.'},
 {t:'Le haut fourneau',e:'On traite 1 tonne de minerai contenant 80 % en masse de Fe_{2}O_{3}. Fe = 56, O = 16 g/mol, V_{m} = 24 L/mol.',q:['1. Calculer la masse puis la quantité de Fe_{2}O_{3}.','2. Calculer la masse de fer obtenu.','3. Calculer le volume de CO nécessaire.'],ind:'Fe_{2}O_{3} + 3 CO → 2 Fe + 3 CO_{2}.',cor:[['m(Fe_{2}O_{3}) = 800 kg, n = {{800 000//160}} = 5 000 mol','M = 2 × 56 + 3 × 16 = 160 g/mol.'],['n(Fe) = 10 000 mol, soit 560 kg','Deux Fe par Fe_{2}O_{3}.'],['n(CO) = 15 000 mol, V = 15 000 × 24 = 360 000 L, soit 360 m³','Trois CO par Fe_{2}O_{3}.']],pi:'Le minerai ne contient que 80 % d’oxyde : commence par 800 kg, pas 1 000 kg.'},
 {t:'Équilibrer avec les n.o.',e:'Équilibrer à l’aide des nombres d’oxydation : (a) Fe_{2}O_{3} + C → Fe + CO_{2} ; (b) Cr_{2}O_{3} + Al → Cr + Al_{2}O_{3} ; (c) MnO_{2} + Al → Mn + Al_{2}O_{3}.',q:['1. Équilibrer (a).','2. Équilibrer (b).','3. Équilibrer (c).'],ind:'Les diminutions et les augmentations totales des n.o. doivent être égales.',cor:[['(a) Fe : +III → 0, soit −3 par atome ; C : 0 → +IV, soit +4. 4 Fe pour 3 C : 2 Fe_{2}O_{3} + 3 C → 4 Fe + 3 CO_{2}','−12 et +12.'],['(b) Cr : +III → 0 ; Al : 0 → +III. Autant de Cr que de Al : Cr_{2}O_{3} + 2 Al → 2 Cr + Al_{2}O_{3}','−6 et +6.'],['(c) Mn : +IV → 0, soit −4 ; Al : 0 → +III, soit +3. 3 Mn pour 4 Al : 3 MnO_{2} + 4 Al → 3 Mn + 2 Al_{2}O_{3}','−12 et +12 ; vérifier O : 6 = 6.']],pi:'Vérifie toujours les atomes d’oxygène à la fin : c’est le test que l’équation est juste.'}]
}
};
