// ===== Moteur de jeu (données pures, sans DOM) =====
const EL={eau:['Eau','#2f7de1'],feu:['Feu','#e24a2b'],terre:['Terre','#a0703a'],vent:['Vent','#3fae8c'],chaos:['Chaos','#b23fb5'],lumiere:['Lumière','#e9b92f'],tenebres:['Ténèbres','#5a468c'],acier:['Acier','#8e9aa8'],glace:['Glace','#7fd3ee'],elec:['Électrique','#e6d21f']};
const BEATS={eau:'feu',feu:'vent',vent:'terre',terre:'eau',lumiere:'tenebres',tenebres:'lumiere'};
const TY={creature:'Créature',ephemere:'Éphémère',enchant:'Enchantement magique',piege:'Piège',rituel:'Rituel',artefact:'Artefact',equip:'Artefact équipement',fusion:'Fusion'};
const KW={gardien:'Gardien',vol:'Vol',celerite:'Célérité',armure:'Armure',drain:'Drain',gel:'Gel',perce:'Percée',riposte:'Riposte'};
const KWT={gardien:'Tant qu\'elle n\'est pas engagée, elle doit être attaquée en premier (sauf par une créature avec Vol).',vol:'Ignore les Gardiens adverses.',celerite:'Pas de mal d\'invocation : peut attaquer dès son arrivée.',armure:'Réduit chaque dégât subi de 1.',drain:'Les dégâts qu\'elle inflige te rendent autant de PV.',gel:'La créature qu\'elle blesse ne peut pas attaquer à son prochain tour.',perce:'Quand elle attaque une créature, les dégâts en trop passent au joueur adverse.',riposte:'Quand elle est attaquée, elle inflige ce nombre de dégâts à l\'attaquante avant le combat.'};
const CARDS={
 salamandre:{n:'Salamandre des braises',st:'Salamandre',t:'creature',el:'feu',c:1,a:2,h:1,r:'c'},
 loup:{n:'Loup de cendre',st:'Bête',t:'creature',el:'feu',c:3,a:3,h:2,tx:'Arrivée : inflige 1 dégât au joueur adverse.',r:'c'},
 ondine:{n:'Ondine du récif',st:'Esprit des eaux',t:'creature',el:'eau',c:2,a:1,h:3,tx:'Arrivée : pioche 1 carte.',r:'c'},
 tortue:{n:'Tortue des glaces',st:'Bête',t:'creature',el:'eau',e2:'glace',c:4,a:2,h:5,kw:{gardien:1,gel:1},r:'c'},
 golem:{n:'Golem de granit',st:'Golem',t:'creature',el:'terre',c:4,a:3,h:5,kw:{gardien:1},r:'c'},
 sanglier:{n:'Sanglier des collines',st:'Bête',t:'creature',el:'terre',c:2,a:3,h:2,r:'c'},
 faucon:{n:'Faucon des rafales',st:'Oiseau',t:'creature',el:'vent',c:2,a:2,h:2,kw:{vol:1},r:'c'},
 esprit:{n:'Esprit d\'orage',st:'Esprit',t:'creature',el:'vent',e2:'elec',c:3,a:3,h:2,kw:{vol:1,celerite:1},r:'u'},
 chevalier:{n:'Chevalier d\'airain',st:'Guerrier',t:'creature',el:'terre',e2:'acier',c:3,a:2,h:4,kw:{armure:1},r:'c'},
 pretresse:{n:'Prêtresse de l\'aube',st:'Mage',t:'creature',el:'eau',e2:'lumiere',c:3,a:2,h:3,tx:'Arrivée : rends 3 PV à ton joueur.',r:'u'},
 rodeur:{n:'Rôdeur d\'ombre',st:'Assassin',t:'creature',el:'vent',e2:'tenebres',c:3,a:3,h:3,kw:{drain:1},r:'u'},
 diablotin:{n:'Diablotin du chaos',st:'Démon',t:'creature',el:'feu',e2:'chaos',c:2,a:2,h:2,tx:'Arrivée : inflige 2 dégâts à une cible au hasard, alliée comprise.',r:'u'},
 anguille:{n:'Anguille foudroyante',st:'Bête',t:'creature',el:'eau',e2:'elec',c:2,a:2,h:2,kw:{celerite:1},r:'c'},
 trait:{n:'Trait de flammes',st:'Sort',t:'ephemere',el:'feu',c:2,tg:'any',tx:'Inflige 3 dégâts à une créature ou au joueur adverse.',r:'c'},
 reflux:{n:'Vague de reflux',st:'Sort',t:'ephemere',el:'eau',c:2,tg:'enemyC',tx:'Renvoie une créature adverse dans la main de son propriétaire.',r:'u'},
 souffle:{n:'Souffle glacial',st:'Sort',t:'ephemere',el:'vent',e2:'glace',c:1,tg:'anyC',tx:'Inflige 1 dégât à une créature et la gèle.',r:'c'},
 eclair:{n:'Éclair en chaîne',st:'Sort',t:'ephemere',el:'vent',e2:'elec',c:4,tx:'Inflige 2 dégâts à toutes les créatures adverses.',r:'r'},
 aura:{n:'Aura ardente',st:'Aura',t:'enchant',el:'feu',c:3,tx:'Tes créatures ont +1 ATK.',r:'r'},
 sanctuaire:{n:'Sanctuaire de l\'aube',st:'Lieu',t:'enchant',el:'terre',e2:'lumiere',c:2,tx:'Au début de ton tour, rends 2 PV à ton joueur.',r:'u'},
 ronces:{n:'Fosse de ronces',st:'Embuscade',t:'piege',el:'terre',c:2,ev:'attack',tx:'Quand une créature adverse attaque : elle subit 3 dégâts. Si elle meurt, l\'attaque est annulée.',r:'u'},
 miroir:{n:'Miroir des marées',st:'Embuscade',t:'piege',el:'eau',c:3,ev:'attack',tx:'Quand une créature adverse attaque : renvoie-la dans la main de son propriétaire, l\'attaque est annulée.',r:'r'},
 voile:{n:'Voile d\'annulation',st:'Contre-sort',t:'piege',el:'vent',e2:'tenebres',c:2,ev:'spell',tx:'Quand l\'adversaire lance un éphémère : il est annulé.',r:'u'},
 embuscade:{n:'Embuscade gelée',st:'Embuscade',t:'piege',el:'eau',e2:'glace',c:1,ev:'summon',tx:'Quand l\'adversaire invoque une créature : elle subit 2 dégâts et est gelée.',r:'c'},
 titan:{n:'Rituel du Titan de magma',st:'Sacrifice',t:'rituel',el:'feu',c:5,tx:'Sacrifie une de tes créatures : invoque un Titan de magma 7/7 avec Gardien.',r:'m'},
 offrande:{n:'Offrande abyssale',st:'Sacrifice',t:'rituel',el:'eau',e2:'tenebres',c:3,tx:'Sacrifie une de tes créatures : détruis la créature adverse qui a la plus forte ATK, puis pioche 1 carte.',r:'r'},
 totem:{n:'Totem des vents',st:'Relique',t:'artefact',el:'vent',c:2,tx:'Au début de ton tour, inflige 1 dégât au joueur adverse.',r:'u'},
 prisme:{n:'Prisme du chaos',st:'Relique',t:'artefact',el:'feu',e2:'chaos',c:3,tx:'Au début de ton tour, au hasard : +1/+1 à une de tes créatures, 2 dégâts à une créature adverse, ou pioche 1 carte.',r:'r'},
 lame:{n:'Lame d\'acier trempé',st:'Arme',t:'equip',el:'terre',e2:'acier',c:2,tx:'Équipe une de tes créatures : +2 ATK et Armure 1.',r:'u'},
 ailes:{n:'Ailes de zéphyr',st:'Parure',t:'equip',el:'vent',c:1,tx:'Équipe une de tes créatures : +1 ATK, +1 PV et Vol.',r:'c'},
 hydre:{n:'Hydre de vapeur',st:'Monstre',t:'fusion',el:'eau',mat:['eau','feu'],c:4,a:5,h:4,tx:'Arrivée : inflige 2 dégâts à toutes les créatures adverses.',r:'r'},
 colosse:{n:'Colosse des tempêtes',st:'Golem',t:'fusion',el:'terre',e2:'elec',mat:['terre','vent'],c:4,a:5,h:6,kw:{gardien:1},r:'r'},
 leviathan:{n:'Léviathan des brumes',st:'Serpent de mer',t:'fusion',el:'vent',e2:'glace',mat:['eau','vent'],c:4,a:4,h:4,kw:{vol:1,gel:1},tx:'Arrivée : pioche 2 cartes.',r:'r'},
 wyverne:{n:'Wyverne de lave',st:'Dragon',t:'fusion',el:'feu',mat:['feu','terre'],c:4,a:6,h:5,kw:{celerite:1},r:'r'},
 phenix:{n:'Phénix de braise',st:'Oiseau',t:'fusion',el:'feu',e2:'lumiere',mat:['feu','vent'],c:4,a:4,h:3,kw:{vol:1},tx:'Arrivée : inflige 2 dégâts au joueur adverse.',r:'r'},
 druide:{n:'Druide des racines',st:'Mage',t:'creature',el:'terre',c:2,a:1,h:2,tx:'Au début de ton tour : soigne 1 PV à chacune de tes créatures.',r:'c'},
 braise:{n:'Cœur de braise',st:'Élémentaire',t:'creature',el:'feu',e2:'chaos',c:3,a:2,h:3,tx:'Au début de ton tour : gagne +1 ATK (jusqu\'à 5 ATK).',r:'u'},
 chaman:{n:'Chaman des marées',st:'Mage',t:'creature',el:'eau',c:3,a:2,h:3,tx:'Activer (1 énergie, une fois par tour, si tu as au moins 4 cartes en énergie) : pioche 1 carte.',r:'u'},
 forge:{n:'Forge des éclats',st:'Relique',t:'artefact',el:'feu',e2:'acier',c:2,tx:'Activer (2 énergie, une fois par tour) : une de tes créatures gagne +1 ATK pour toujours.',r:'r'},
 puits:{n:'Puits d\'énergie',st:'Lieu',t:'artefact',el:'eau',e2:'chaos',c:1,tx:'Activer (une fois par tour, si tu as au moins 4 cartes en énergie) : reprends une carte de ta zone Énergie dans ta main.',r:'r'},
 cercle:{n:'Cercle des sacrifices',st:'Lieu',t:'enchant',el:'feu',e2:'tenebres',c:2,tx:'Activer (une fois par tour) : sacrifie une de tes créatures pour infliger 3 dégâts au joueur adverse.',r:'r'},
 nid:{n:'Nid de salamandres',st:'Lieu',t:'artefact',el:'feu',c:3,tx:'Au début de ton tour : crée un jeton Salamandrin 1/1 (Feu).',r:'r'},
 appel:{n:'Appel de la meute',st:'Invocation',t:'ephemere',el:'terre',e2:'vent',c:4,tx:'Crée deux jetons Loup des steppes 2/2 (Terre).',r:'u'},
 mere:{n:'Mère des essaims',st:'Insecte',t:'creature',el:'vent',c:4,a:1,h:2,tx:'Arrivée : crée deux jetons Essaim 1/1 avec Vol (Vent).',r:'r'},
 sculpteur:{n:'Sculpteur de pierre',st:'Artisan',t:'creature',el:'terre',c:3,a:2,h:2,tx:'Activer (2 énergie, une fois par tour) : crée un jeton Rempart 0/3 avec Gardien (Terre).',r:'u'},
 chef:{n:'Chef de meute',st:'Guerrier',t:'creature',el:'feu',e2:'acier',c:3,a:2,h:3,tx:'Tes jetons ont +1 ATK.',r:'u'},
 pyra:{n:'Pyra, reine des dragons',st:'Dragon',t:'creature',cmd:1,el:'feu',e2:'acier',c:0,a:5,h:5,kw:{vol:1},r:'m',tx:'Arrivée : crée deux jetons Dragonneau 1/1 avec Vol.',ord:'Si tu contrôles au moins 3 Dragons, inflige 1 dégât au joueur adverse.',wk:'Tu contrôles au moins 2 Dragons.'},
 vaelis:{n:'Vaëlis, gardienne des brumes',st:'Sentinelle',t:'creature',cmd:1,el:'eau',e2:'glace',c:0,a:3,h:4,kw:{gel:1},r:'m',tx:'Arrivée : gèle deux créatures adverses au hasard.',ord:'Si une créature adverse est gelée, pioche 1 carte.',wk:'Tu as au moins 6 cartes en énergie.'},
 borak:{n:'Borak, bouclier de l\'aube',st:'Paladin',t:'creature',cmd:1,el:'terre',e2:'lumiere',c:0,a:4,h:6,kw:{gardien:1},r:'m',tx:'Arrivée : crée un jeton Rempart 0/3 avec Gardien.',ord:'Si l\'adversaire a 6 cartes ou plus en main, il défausse une carte au hasard.',wk:'L\'adversaire a 2 cartes ou moins en main.'},
 sylfe:{n:'Sylfe, reine des orages',st:'Esprit',t:'creature',cmd:1,el:'vent',e2:'elec',c:0,a:4,h:4,kw:{vol:1},r:'m',tx:'Arrivée : gagne 2 Charge.',ord:'Gagne 1 Charge.',wk:'Tu as au moins 4 Charge.'},
 rhino:{n:'Rhinocéros de lave',st:'Bête',t:'creature',el:'feu',e2:'terre',c:4,a:4,h:4,kw:{perce:1},r:'u'},
 herisson:{n:'Hérisson des glaces',st:'Bête',t:'creature',el:'eau',e2:'glace',c:2,a:1,h:3,kw:{riposte:1},r:'c'},
 corail:{n:'Gardien de corail',st:'Esprit des eaux',t:'creature',el:'eau',c:3,a:2,h:4,kw:{riposte:1},r:'c'},
 martyr:{n:'Martyr de cendre',st:'Fanatique',t:'creature',el:'feu',e2:'tenebres',c:2,a:2,h:1,tx:'Dernier souffle : inflige 1 dégât au joueur adverse.',r:'c'},
 chrysalide:{n:'Chrysalide',st:'Insecte',t:'creature',el:'vent',c:2,a:1,h:1,tx:'Dernier souffle : crée un jeton Essaim 1/1 avec Vol.',r:'u'},
 ancien:{n:'Ancien du marais',st:'Sylvain',t:'creature',el:'terre',e2:'eau',c:5,a:3,h:5,kw:{gardien:1},tx:'Dernier souffle : pioche 2 cartes.',r:'r'},
 chevaucheur:{n:'Chevaucheur de foudre',st:'Cavalier',t:'creature',el:'vent',e2:'elec',c:3,a:3,h:2,kw:{celerite:1},tx:'Attaque : inflige 1 dégât à une créature adverse au hasard.',r:'u'},
 berserker:{n:'Berserker des braises',st:'Guerrier',t:'creature',el:'feu',c:3,a:2,h:3,tx:'Attaque : gagne +1 ATK pour toujours.',r:'u'},
 lezard:{n:'Lézard des cendres',st:'Reptile',t:'creature',el:'feu',c:1,a:1,h:1,kw:{celerite:1},r:'c'},
 bruleur:{n:'Brûleur de forêts',st:'Pyromane',t:'creature',el:'feu',c:2,a:2,h:1,tx:'Attaque : inflige 1 dégât au joueur adverse.',r:'c'},
 boule:{n:'Boule de feu',st:'Sort',t:'ephemere',el:'feu',c:3,tg:'anyC',tx:'Inflige 4 dégâts à une créature.',r:'c'},
 djinn:{n:'Djinn ardent',st:'Élémentaire',t:'creature',el:'feu',c:5,a:5,h:3,kw:{perce:1},tx:'Arrivée : inflige 1 dégât à chaque créature adverse.',r:'r'},
 crabe:{n:'Crabe des récifs',st:'Crustacé',t:'creature',el:'eau',c:1,a:0,h:2,kw:{gardien:1},r:'c'},
 meduse:{n:'Méduse dérivante',st:'Bête',t:'creature',el:'eau',c:2,a:1,h:2,kw:{riposte:1},tx:'Dernier souffle : pioche 1 carte.',r:'c'},
 maree:{n:'Marée montante',st:'Sort',t:'ephemere',el:'eau',c:3,tx:'Pioche 2 cartes et rends 2 PV à ton joueur.',r:'c'},
 serpent:{n:'Serpent des abysses',st:'Serpent de mer',t:'creature',el:'eau',c:5,a:3,h:4,tx:'Arrivée : renvoie une créature adverse au hasard dans la main de son propriétaire.',r:'r'},
 taupe:{n:'Taupe fouisseuse',st:'Bête',t:'creature',el:'terre',c:1,a:1,h:2,r:'c'},
 ours:{n:'Ours des cavernes',st:'Bête',t:'creature',el:'terre',c:3,a:3,h:4,r:'c'},
 mur:{n:'Mur de pierre',st:'Golem',t:'creature',el:'terre',c:2,a:0,h:4,kw:{gardien:1},r:'c'},
 seisme:{n:'Séisme',st:'Sort',t:'ephemere',el:'terre',c:5,tx:'Inflige 3 dégâts à chaque créature sans Vol, des deux camps.',r:'r'},
 moineau:{n:'Moineau vif',st:'Oiseau',t:'creature',el:'vent',c:1,a:1,h:1,kw:{vol:1},r:'c'},
 harpie:{n:'Harpie des falaises',st:'Harpie',t:'creature',el:'vent',c:3,a:3,h:1,kw:{vol:1,celerite:1},r:'c'},
 rafale:{n:'Rafale',st:'Sort',t:'ephemere',el:'vent',c:1,tg:'anyC',tx:'Inflige 1 dégât à une créature, puis pioche 1 carte.',r:'c'},
 aigle:{n:'Aigle tonnerre',st:'Oiseau',t:'creature',el:'vent',c:5,a:4,h:5,kw:{vol:1},tx:'Arrivée : pioche 1 carte.',r:'r'},
 armurier:{n:'Armurier nain',st:'Artisan',t:'creature',el:'terre',e2:'acier',c:2,a:1,h:3,kw:{armure:1},r:'c'},
 golemacier:{n:'Golem d\'acier fondu',st:'Golem',t:'creature',el:'feu',e2:'acier',c:4,a:4,h:4,kw:{armure:1},r:'u'},
 bouclier:{n:'Bouclier forgé',st:'Armure',t:'equip',el:'terre',e2:'acier',c:1,tx:'Équipe une de tes créatures : +1 PV et Armure 1.',r:'u'},
 loupneige:{n:'Loup des neiges',st:'Bête',t:'creature',el:'vent',e2:'glace',c:2,a:2,h:2,kw:{gel:1},r:'c'},
 prison:{n:'Prison de givre',st:'Embuscade',t:'piege',el:'eau',e2:'glace',c:2,ev:'attack',tx:'Quand une créature adverse attaque : elle est gelée et l\'attaque est annulée.',r:'u'},
 blizzard:{n:'Esprit du blizzard',st:'Esprit',t:'creature',el:'vent',e2:'glace',c:4,a:3,h:4,kw:{vol:1,gel:1},r:'u'},
 clerc:{n:'Clerc de l\'aube',st:'Mage',t:'creature',el:'eau',e2:'lumiere',c:2,a:1,h:3,tx:'Arrivée : rends 2 PV à ton joueur.',r:'c'},
 paladin:{n:'Paladin du soleil',st:'Guerrier',t:'creature',el:'terre',e2:'lumiere',c:4,a:3,h:5,kw:{gardien:1},r:'u'},
 benediction:{n:'Bénédiction',st:'Sort',t:'ephemere',el:'terre',e2:'lumiere',c:2,tg:'ownC',tx:'Une de tes créatures gagne +1 ATK et +2 PV.',r:'u'},
 etincelle:{n:'Étincelle vivante',st:'Élémentaire',t:'creature',el:'feu',e2:'elec',c:1,a:1,h:1,kw:{celerite:1},r:'c'},
 arc:{n:'Arc électrique',st:'Sort',t:'ephemere',el:'vent',e2:'elec',c:2,tx:'Inflige 2 dégâts à deux créatures adverses au hasard.',r:'u'},
 oiseautonnerre:{n:'Oiseau-tonnerre',st:'Oiseau',t:'creature',el:'vent',e2:'elec',c:4,a:3,h:3,kw:{vol:1,celerite:1},tx:'Attaque : inflige 1 dégât à une créature adverse au hasard.',r:'u'},
 follet:{n:'Feu follet du chaos',st:'Esprit',t:'creature',el:'feu',e2:'chaos',c:2,a:2,h:2,tx:'Dernier souffle : inflige 2 dégâts à une cible au hasard.',r:'c'},
 elemvap:{n:'Élémentaire de vapeur',st:'Élémentaire',t:'creature',el:'eau',e2:'feu',c:3,a:3,h:3,tx:'Arrivée : inflige 1 dégât à une créature adverse au hasard.',r:'c'},
 chaudron:{n:'Chaudron du chaos',st:'Relique',t:'artefact',el:'eau',e2:'chaos',c:3,tx:'Au début de ton tour, au hasard : pioche 1 carte, ou inflige 1 dégât à chaque joueur.',r:'u'},
 chacal:{n:'Chacal des ombres',st:'Bête',t:'creature',el:'vent',e2:'tenebres',c:2,a:2,h:2,kw:{drain:1},r:'c'},
 rite:{n:'Rite de la meute',st:'Sacrifice',t:'rituel',el:'terre',e2:'tenebres',c:3,tx:'Sacrifie une de tes créatures : crée deux jetons Loup des steppes 2/2.',r:'u'},
 hurleur:{n:'Hurleur nocturne',st:'Bête',t:'creature',el:'terre',e2:'tenebres',c:3,a:2,h:1,tx:'Dernier souffle : crée un jeton Loup des steppes 2/2.',r:'u'},
 zephine:{n:'Zéphine, alchimiste du chaos',st:'Alchimiste',t:'creature',cmd:1,el:'eau',e2:'chaos',c:0,a:5,h:6,r:'m',tx:'Arrivée : retire toute ta Vapeur et inflige autant de dégâts répartis au hasard entre les créatures adverses.',ord:'Gagne 1 Vapeur.',wk:'Tu as au moins 4 Vapeur.'},
 morvak:{n:'Morvak, seigneur de la meute',st:'Seigneur',t:'creature',cmd:1,el:'terre',e2:'tenebres',c:0,a:4,h:5,kw:{drain:1},r:'m',tx:'Arrivée : ramène sur le terrain la créature de coût 4 ou moins la plus forte de ton cimetière.',ord:'Meule 1.',wk:'Ton cimetière contient au moins 10 cartes.'},
 bouilloire:{n:'Bouilloire vivante',st:'Élémentaire',t:'creature',el:'eau',arch:'zephine',c:2,a:1,h:3,tx:'Au début de ton tour : gagne 1 Vapeur.',r:'c'},
 source:{n:'Source chaude',st:'Lieu',t:'artefact',el:'eau',arch:'zephine',c:2,tx:'Au début de ton tour : gagne 1 Vapeur. Activer (retire 2 Vapeur, une fois par tour) : pioche 1 carte.',r:'u'},
 forgeron:{n:'Forgeron de vapeur',st:'Artisan',t:'creature',el:'feu',arch:'zephine',c:3,a:2,h:3,tx:'Activer (retire 2 Vapeur, une fois par tour) : place un marqueur +1/+1 sur une de tes créatures.',r:'c'},
 golempression:{n:'Golem à pression',st:'Golem',t:'creature',el:'feu',arch:'zephine',c:4,a:3,h:3,tx:'Arrivée : retire toute ta Vapeur. Il reçoit autant de marqueurs +1/+1.',r:'u'},
 jet:{n:'Jet brûlant',st:'Sort',t:'ephemere',el:'feu',arch:'zephine',c:1,tg:'anyC',tx:'Inflige 1 dégât à une créature. Gagne 1 Vapeur.',r:'c'},
 distillation:{n:'Distillation',st:'Sort',t:'ephemere',el:'eau',arch:'zephine',c:1,tx:'Retire jusqu\'à 3 Vapeur : pioche autant de cartes.',r:'c'},
 nuage:{n:'Nuage brûlant',st:'Sort',t:'ephemere',el:'eau',e2:'feu',arch:'zephine',c:3,tx:'Gagne 2 Vapeur, puis inflige 1 dégât à chaque créature adverse.',r:'u'},
 surpression:{n:'Surpression',st:'Sacrifice',t:'rituel',el:'feu',e2:'chaos',arch:'zephine',c:1,tx:'Sacrifie une de tes créatures : gagne 3 Vapeur.',r:'u'},
 chaudiere:{n:'Chaudière ambulante',st:'Machine',t:'creature',el:'eau',e2:'feu',arch:'zephine',c:5,a:4,h:5,tx:'Attaque : si tu as au moins 1 Vapeur, retire-la pour infliger 2 dégâts au joueur adverse.',r:'r'},
 dragonnet:{n:'Dragonnet de braise',st:'Dragon',t:'creature',el:'feu',arch:'pyra',c:2,a:2,h:1,kw:{vol:1},tx:'Arrivée : si tu contrôles un autre Dragon, inflige 1 dégât au joueur adverse.',r:'c'},
 oeuf:{n:'Œuf de dragon',st:'Œuf',t:'creature',el:'terre',arch:'pyra',c:2,a:0,h:2,tx:'Dernier souffle : crée un jeton Dragonneau 1/1 avec Vol.',r:'c'},
 forgedragon:{n:'Dragon des forges',st:'Dragon',t:'creature',el:'feu',e2:'acier',arch:'pyra',c:4,a:3,h:4,kw:{vol:1,armure:1},r:'u'},
 basalte:{n:'Dragon de basalte',st:'Dragon',t:'creature',el:'terre',arch:'pyra',c:4,a:3,h:4,kw:{vol:1,gardien:1},r:'u'},
 matriarche:{n:'Matriarche draconique',st:'Dragon',t:'creature',el:'feu',arch:'pyra',c:5,a:4,h:4,kw:{vol:1},tx:'Tes autres Dragons ont +1 ATK.',r:'r'},
 rugissement:{n:'Rugissement draconique',st:'Sort',t:'ephemere',el:'feu',arch:'pyra',c:2,tx:'Inflige 1 dégât au joueur adverse pour chaque Dragon que tu contrôles.',r:'u'},
 chevaucheuse:{n:'Chevaucheuse de dragon',st:'Guerrier',t:'creature',el:'terre',e2:'acier',arch:'pyra',c:3,a:2,h:3,tx:'Tes Dragons ont Percée.',r:'u'},
 ancienDragon:{n:'Ancien dragon de magma',st:'Dragon',t:'creature',el:'feu',arch:'pyra',c:7,a:6,h:6,kw:{vol:1,perce:1},tx:'Coûte 1 énergie de moins pour chaque autre Dragon que tu contrôles.',r:'r'},
 niddragon:{n:'Aire des dragons',st:'Lieu',t:'artefact',el:'terre',arch:'pyra',c:4,tx:'Au début de ton tour : crée un jeton Dragonneau 1/1 avec Vol.',r:'r'},
 dragonneauTok:{n:'Dragonneau',st:'Dragon',t:'creature',el:'feu',c:0,a:1,h:1,kw:{vol:1},token:1},
 sorciere:{n:'Sorcière des brumes',st:'Mage',t:'creature',el:'eau',arch:'vaelis',c:3,a:2,h:3,tx:'Activer (1 énergie, une fois par tour) : gèle une créature adverse.',r:'u'},
 courant:{n:'Courant glacé',st:'Sort',t:'ephemere',el:'eau',e2:'glace',arch:'vaelis',c:2,tg:'enemyC',tx:'Gèle une créature adverse, puis pioche 1 carte.',r:'c'},
 briseglace:{n:'Brise-glace',st:'Guerrier',t:'creature',el:'vent',e2:'glace',arch:'vaelis',c:3,a:3,h:2,tx:'Inflige 2 dégâts de plus aux créatures gelées.',r:'u'},
 tourbillon:{n:'Tourbillon',st:'Sort',t:'ephemere',el:'vent',arch:'vaelis',c:3,tg:'enemyC',tx:'Renvoie une créature adverse dans la main de son propriétaire. Si elle était gelée, pioche 1 carte.',r:'u'},
 oracle:{n:'Oracle des marées',st:'Mage',t:'creature',el:'eau',arch:'vaelis',c:4,a:2,h:4,tx:'Chaque fois qu\'une créature adverse retourne dans la main de son propriétaire, pioche 1 carte.',r:'r'},
 ventglace:{n:'Esprit du vent glacé',st:'Esprit',t:'creature',el:'vent',e2:'glace',arch:'vaelis',c:2,a:1,h:2,kw:{vol:1},tx:'Arrivée : gèle une créature adverse au hasard.',r:'c'},
 mirage:{n:'Mirage',st:'Embuscade',t:'piege',el:'vent',arch:'vaelis',c:2,ev:'summon',tx:'Quand l\'adversaire invoque une créature : renvoie-la dans la main de son propriétaire.',r:'u'},
 lamegivre:{n:'Lame de givre',st:'Arme',t:'equip',el:'eau',e2:'glace',arch:'vaelis',c:1,tx:'Équipe une de tes créatures : +1 ATK et Gel.',r:'c'},
 sangsue:{n:'Sangsue des marais',st:'Bête',t:'creature',el:'eau',arch:'borak',c:1,a:1,h:2,tx:'Quand elle blesse une créature, place un marqueur −1/−1 dessus.',r:'c'},
 crapaud:{n:'Crapaud putride',st:'Bête',t:'creature',el:'terre',arch:'borak',c:2,a:2,h:2,tx:'Arrivée : place un marqueur −1/−1 sur une créature adverse au hasard.',r:'c'},
 brumetox:{n:'Brume toxique',st:'Sort',t:'ephemere',el:'eau',arch:'borak',c:4,tx:'Place un marqueur −1/−1 sur chaque créature adverse.',r:'u'},
 sorciereMarais:{n:'Sorcière du marais',st:'Mage',t:'creature',el:'terre',arch:'borak',c:3,a:2,h:3,tx:'Arrivée : l\'adversaire défausse une carte au hasard.',r:'c'},
 racines:{n:'Racines étouffantes',st:'Sort',t:'ephemere',el:'terre',arch:'borak',c:2,tg:'enemyC',tx:'Place deux marqueurs −1/−1 sur une créature adverse.',r:'c'},
 pourriture:{n:'Pourriture',st:'Malédiction',t:'enchant',el:'eau',arch:'borak',c:3,tx:'Au début de ton tour : place un marqueur −1/−1 sur une créature adverse au hasard.',r:'r'},
 hydreTourb:{n:'Hydre des tourbières',st:'Monstre',t:'creature',el:'terre',e2:'eau',arch:'borak',c:5,a:4,h:5,tx:'Arrivée : l\'adversaire défausse deux cartes au hasard.',r:'r'},
 murmures:{n:'Murmures de l\'eau noire',st:'Sort',t:'ephemere',el:'eau',arch:'borak',c:2,tx:'L\'adversaire défausse une carte au hasard, puis tu pioches 1 carte.',r:'u'},
 vase:{n:'Golem de vase',st:'Golem',t:'creature',el:'terre',arch:'borak',c:4,a:3,h:4,kw:{gardien:1,riposte:1},r:'c'},
 faucetinc:{n:'Faucon d\'étincelles',st:'Oiseau',t:'creature',el:'vent',e2:'elec',arch:'sylfe',c:1,a:1,h:1,kw:{vol:1,celerite:1},r:'c'},
 coureur:{n:'Coureur des cendres',st:'Élémentaire',t:'creature',el:'feu',arch:'sylfe',c:2,a:3,h:1,kw:{celerite:1},r:'c'},
 decharge:{n:'Décharge',st:'Sort',t:'ephemere',el:'vent',e2:'elec',arch:'sylfe',c:1,tg:'any',tx:'Retire toute ta Charge : inflige autant de dégâts à une créature ou au joueur adverse.',r:'u'},
 conduit:{n:'Conduit d\'orage',st:'Relique',t:'artefact',el:'vent',e2:'elec',arch:'sylfe',c:2,tx:'Au début de ton tour : gagne 1 Charge.',r:'u'},
 foudreboule:{n:'Foudre en boule',st:'Sort',t:'ephemere',el:'feu',arch:'sylfe',c:2,tg:'any',tx:'Inflige 2 dégâts à une créature ou au joueur adverse. Gagne 1 Charge.',r:'c'},
 survolteur:{n:'Survolteur',st:'Guerrier',t:'creature',el:'feu',e2:'elec',arch:'sylfe',c:3,a:3,h:2,kw:{celerite:1},tx:'Attaque : gagne 1 Charge de plus.',r:'u'},
 tempetueuse:{n:'Tempétueuse',st:'Esprit',t:'creature',el:'vent',arch:'sylfe',c:4,a:3,h:3,kw:{vol:1,celerite:1},tx:'Arrivée : retire toute ta Charge. Elle gagne +1 ATK pour toujours par Charge retirée.',r:'r'},
 orage:{n:'Orage final',st:'Sort',t:'ephemere',el:'vent',e2:'elec',arch:'sylfe',c:4,tx:'Retire toute ta Charge : inflige le double en dégâts au joueur adverse.',r:'r'},
 fossoyeur:{n:'Fossoyeur',st:'Goule',t:'creature',el:'terre',e2:'tenebres',arch:'morvak',c:2,a:1,h:2,tx:'Arrivée : meule 3 (les 3 cartes du dessus de ton deck vont au cimetière).',r:'c'},
 charognard:{n:'Charognard',st:'Oiseau',t:'creature',el:'vent',arch:'morvak',c:2,a:2,h:1,kw:{vol:1},tx:'Arrivée : meule 2.',r:'c'},
 necro:{n:'Nécromancien de la meute',st:'Mage',t:'creature',el:'terre',e2:'tenebres',arch:'morvak',c:4,a:2,h:3,tx:'Arrivée : ramène sur le terrain la créature de coût 3 ou moins la plus forte de ton cimetière.',r:'u'},
 tombes:{n:'Appel des tombes',st:'Sort',t:'ephemere',el:'terre',e2:'tenebres',arch:'morvak',c:4,tx:'Ramène une créature au hasard de ton cimetière sur le terrain.',r:'u'},
 loupspectral:{n:'Loup spectral',st:'Bête',t:'creature',el:'vent',e2:'tenebres',arch:'morvak',c:3,a:3,h:2,tx:'Quand il est meulé (envoyé du deck au cimetière) : crée un jeton Loup des steppes 2/2.',r:'u'},
 rodeurTombes:{n:'Rôdeur des tombes',st:'Goule',t:'creature',el:'terre',arch:'morvak',c:3,a:2,h:2,tx:'Arrivée : reçoit un marqueur +1/+1 pour chaque tranche de 4 cartes dans ton cimetière (3 au plus).',r:'c'},
 exhumation:{n:'Exhumation',st:'Sort',t:'ephemere',el:'terre',arch:'morvak',c:2,tx:'Meule 3, puis crée un jeton Loup des steppes 2/2.',r:'c'},
 ossements:{n:'Seigneur des ossements',st:'Seigneur',t:'creature',el:'terre',e2:'tenebres',arch:'morvak',c:6,a:5,h:5,tx:'Arrivée : crée un jeton Loup des steppes 2/2 pour chaque tranche de 2 créatures dans ton cimetière (3 au plus).',r:'r'},
 outretombe:{n:'Hurlement d\'outre-tombe',st:'Sort',t:'ephemere',el:'vent',e2:'tenebres',arch:'morvak',c:6,tx:'Ramène deux créatures au hasard de ton cimetière sur le terrain.',r:'r'},
 machine:{n:'Machine à vapeur',st:'Machine',t:'artefact',el:'feu',arch:'zephine',c:3,tx:'Au début de ton tour : gagne 1 Vapeur. Activer (retire 3 Vapeur, une fois par tour) : inflige 2 dégâts au joueur adverse.',r:'u'},
 piston:{n:'Piston hydraulique',st:'Machine',t:'artefact',el:'eau',arch:'zephine',c:2,tx:'Activer (retire 2 Vapeur, une fois par tour) : place un marqueur +1/+1 sur une de tes créatures.',r:'c'},
 alambic:{n:'Alambic',st:'Machine',t:'artefact',el:'eau',e2:'chaos',arch:'zephine',c:1,tx:'Chaque fois que tu lances un éphémère ou un rituel : gagne 1 Vapeur.',r:'u'},
 apprentie:{n:'Apprentie des vents',st:'Mage',t:'creature',el:'vent',arch:'ilyra',c:2,a:1,h:3,tx:'Chaque fois que tu lances un éphémère ou un rituel : inflige 1 dégât au joueur adverse.',r:'u'},
 etincarc:{n:'Étincelle arcanique',st:'Sort',t:'ephemere',el:'vent',e2:'chaos',arch:'ilyra',c:1,tg:'anyC',tx:'Inflige 2 dégâts à une créature.',r:'c'},
 intuition:{n:'Intuition',st:'Sort',t:'ephemere',el:'vent',arch:'ilyra',c:1,tx:'Pioche 1 carte. Si tu as déjà lancé un éphémère ou un rituel ce tour-ci, pioche 2 cartes à la place.',r:'c'},
 tornade:{n:'Tornade de lames',st:'Sort',t:'ephemere',el:'vent',e2:'chaos',arch:'ilyra',c:2,tx:'Inflige 1 dégât à chaque créature adverse, puis pioche 1 carte.',r:'u'},
 ritTempetes:{n:'Rituel des tempêtes',st:'Sacrifice',t:'rituel',el:'vent',arch:'ilyra',c:2,tx:'Sacrifie une de tes créatures : pioche 3 cartes.',r:'u'},
 dissipation:{n:'Dissipation',st:'Contre-sort',t:'piege',el:'vent',arch:'ilyra',c:2,ev:'spell',tx:'Quand l\'adversaire lance un éphémère : il est annulé.',r:'c'},
 rafalepiegee:{n:'Rafale piégée',st:'Embuscade',t:'piege',el:'vent',arch:'ilyra',c:1,ev:'attack',tx:'Quand une créature adverse attaque : elle subit 2 dégâts. Si elle meurt, l\'attaque est annulée.',r:'c'},
 piegevide:{n:'Piège du vide',st:'Embuscade',t:'piege',el:'vent',e2:'chaos',arch:'ilyra',c:2,ev:'summon',tx:'Quand l\'adversaire invoque une créature : elle subit 3 dégâts.',r:'u'},
 sceau:{n:'Sceau piégé',st:'Sacrifice',t:'rituel',el:'vent',arch:'ilyra',c:1,tx:'Sacrifie une de tes créatures : pose un piège au hasard de ton deck dans ta zone Piège (si elle est vide), puis pioche 1 carte.',r:'u'},
 archimage:{n:'Archimage du chaos',st:'Mage',t:'creature',el:'vent',e2:'chaos',arch:'ilyra',c:5,a:3,h:5,kw:{vol:1},tx:'Arrivée : pioche 1 carte pour chaque éphémère ou rituel lancé ce tour-ci (3 au plus).',r:'r'},
 ventarriere:{n:'Vent arrière',st:'Sort',t:'ephemere',el:'vent',arch:'ilyra',c:1,tg:'ownC',tx:'Une de tes créatures gagne +1 ATK pour toujours. Elle peut attaquer dès ce tour.',r:'c'},
 bourrasque:{n:'Bourrasque',st:'Sort',t:'ephemere',el:'vent',arch:'ilyra',c:2,tg:'enemyC',tx:'Renvoie une créature adverse dans la main de son propriétaire.',r:'c'},
 familier:{n:'Familier des tempêtes',st:'Esprit',t:'creature',el:'vent',arch:'ilyra',c:1,a:1,h:1,tx:'Dernier souffle : pioche 1 carte.',r:'c'},
 eclatchaos:{n:'Éclat du chaos',st:'Sort',t:'ephemere',el:'vent',e2:'chaos',arch:'ilyra',c:2,tx:'Inflige 3 dégâts répartis au hasard entre les créatures adverses.',r:'c'},
 ilyra:{n:'Ilyra, tisseuse d\'arcanes',st:'Mage',t:'creature',cmd:1,el:'vent',e2:'chaos',c:0,a:4,h:4,kw:{vol:1},r:'m',tx:'Arrivée : pose un piège au hasard de ton deck dans ta zone Piège (si elle est vide) et pioche 1 carte.',ord:'Inflige 1 dégât au joueur adverse. Si tu as lancé un éphémère ou un rituel ce tour-ci, pioche aussi 1 carte.',wk:'Ton cimetière contient au moins 5 éphémères ou rituels.'},
 dragonRouille:{n:'Dragonnet de rouille',st:'Dragon',t:'creature',el:'terre',e2:'acier',arch:'pyra',c:1,a:1,h:1,kw:{vol:1},r:'c'},
 dragonCaverne:{n:'Dragon des cavernes',st:'Dragon',t:'creature',el:'terre',arch:'pyra',c:2,a:2,h:2,kw:{vol:1},r:'c'},
 dragonCendres:{n:'Dragon des cendres',st:'Dragon',t:'creature',el:'feu',arch:'pyra',c:3,a:3,h:2,kw:{vol:1},r:'c'},
 drake:{n:'Drake de lave',st:'Dragon',t:'creature',el:'feu',e2:'terre',arch:'pyra',c:3,a:3,h:3,kw:{vol:1},r:'c'},
 gardienDrac:{n:'Gardien draconique',st:'Dragon',t:'creature',el:'terre',arch:'pyra',c:3,a:2,h:3,kw:{vol:1,gardien:1},r:'c'},
 cracheur:{n:'Dragon cracheur',st:'Dragon',t:'creature',el:'feu',arch:'pyra',c:4,a:3,h:3,kw:{vol:1},tx:'Attaque : inflige 1 dégât à une créature adverse au hasard.',r:'u'},
 dragonAirain:{n:'Dragon d\'airain',st:'Dragon',t:'creature',el:'terre',e2:'acier',arch:'pyra',c:5,a:4,h:5,kw:{vol:1,armure:1},r:'u'},
 wyrm:{n:'Wyrm de la forge',st:'Dragon',t:'creature',el:'feu',e2:'acier',arch:'pyra',c:6,a:5,h:5,kw:{vol:1},tx:'Arrivée : tes autres Dragons gagnent +1 ATK pour toujours.',r:'r'},
 couvee:{n:'Couvée',st:'Sort',t:'ephemere',el:'feu',arch:'pyra',c:3,tx:'Crée deux jetons Dragonneau 1/1 avec Vol.',r:'u'},
 turbine:{n:'Turbine',st:'Machine',t:'artefact',el:'eau',arch:'zephine',c:2,tx:'Activer (retire 1 Vapeur, une fois par tour) : inflige 1 dégât à une créature adverse au hasard.',r:'c'},
 ingenieure:{n:'Ingénieure à vapeur',st:'Artisan',t:'creature',el:'feu',arch:'zephine',c:2,a:2,h:2,tx:'Arrivée : gagne 2 Vapeur.',r:'c'},
 automate:{n:'Automate à vapeur',st:'Machine',t:'creature',el:'eau',arch:'zephine',c:3,a:2,h:2,tx:'Au début de ton tour : si tu as au moins 3 Vapeur, il reçoit un marqueur +1/+1.',r:'u'},
 soupape:{n:'Soupape',st:'Sort',t:'ephemere',el:'eau',arch:'zephine',c:1,tx:'Retire 2 Vapeur : pioche 2 cartes.',r:'c'},
 geyser:{n:'Geyser',st:'Sort',t:'ephemere',el:'eau',e2:'feu',arch:'zephine',c:2,tg:'anyC',tx:'Inflige 2 dégâts à une créature. Gagne 1 Vapeur.',r:'c'},
 colosseVap:{n:'Colosse à vapeur',st:'Machine',t:'creature',el:'feu',arch:'zephine',c:6,a:4,h:5,tx:'Arrivée : retire toute ta Vapeur. Il reçoit autant de marqueurs +1/+1.',r:'r'},
 brumechaude:{n:'Brume chaude',st:'Sort',t:'ephemere',el:'eau',arch:'zephine',c:2,tx:'Retire 3 Vapeur : place un marqueur +1/+1 sur chacune de tes créatures.',r:'u'},
 reservoir:{n:'Réservoir',st:'Machine',t:'artefact',el:'eau',arch:'zephine',c:1,tx:'Au début de ton tour : gagne 1 Vapeur.',r:'c'},
 gelure:{n:'Gelure',st:'Sort',t:'ephemere',el:'eau',e2:'glace',arch:'vaelis',c:1,tg:'enemyC',tx:'Gèle une créature adverse. Si elle était déjà gelée, inflige-lui 2 dégâts.',r:'c'},
 brumeuse:{n:'Brumeuse',st:'Esprit',t:'creature',el:'vent',arch:'vaelis',c:2,a:1,h:2,kw:{vol:1},tx:'Arrivée : pioche 1 carte.',r:'c'},
 mareeRenv:{n:'Marée renversante',st:'Sort',t:'ephemere',el:'eau',arch:'vaelis',c:4,tx:'Renvoie toutes les créatures adverses gelées dans la main de leur propriétaire.',r:'r'},
 elemGivre:{n:'Élémentaire de givre',st:'Élémentaire',t:'creature',el:'eau',e2:'glace',arch:'vaelis',c:3,a:2,h:3,kw:{gel:1},tx:'Arrivée : gèle une créature adverse au hasard.',r:'u'},
 voleur:{n:'Voleur de souvenirs',st:'Esprit',t:'creature',el:'vent',arch:'vaelis',c:3,a:2,h:3,tx:'Arrivée : renvoie une créature adverse de coût 2 ou moins dans la main de son propriétaire.',r:'u'},
 cristal:{n:'Cristal de glace',st:'Relique',t:'artefact',el:'eau',e2:'glace',arch:'vaelis',c:3,tx:'Au début de ton tour : gèle une créature adverse au hasard.',r:'u'},
 grele:{n:'Pluie de grêle',st:'Sort',t:'ephemere',el:'vent',e2:'glace',arch:'vaelis',c:3,tx:'Inflige 1 dégât à chaque créature adverse et les gèle.',r:'r'},
 sage:{n:'Sage des marées',st:'Mage',t:'creature',el:'eau',arch:'vaelis',c:2,a:1,h:3,tx:'Activer (1 énergie, une fois par tour, si une créature adverse est gelée) : pioche 1 carte.',r:'u'},
 limace:{n:'Limace des boues',st:'Bête',t:'creature',el:'eau',arch:'borak',c:1,a:1,h:1,tx:'Dernier souffle : l\'adversaire défausse une carte au hasard.',r:'c'},
 champignon:{n:'Champignon toxique',st:'Plante',t:'creature',el:'terre',arch:'borak',c:2,a:0,h:3,kw:{gardien:1},tx:'Arrivée : place un marqueur −1/−1 sur une créature adverse au hasard.',r:'c'},
 maraisDev:{n:'Marais dévorant',st:'Lieu',t:'enchant',el:'terre',arch:'borak',c:3,tx:'Chaque fois que l\'adversaire défausse une carte, il perd 1 PV.',r:'u'},
 ver:{n:'Ver des tourbières',st:'Bête',t:'creature',el:'terre',arch:'borak',c:3,a:3,h:3,tx:'Attaque : si l\'adversaire a au moins 4 cartes en main, il en défausse une au hasard.',r:'u'},
 enlisement:{n:'Enlisement',st:'Sort',t:'ephemere',el:'terre',arch:'borak',c:1,tg:'enemyC',tx:'Place un marqueur −1/−1 sur une créature adverse.',r:'c'},
 espritNoye:{n:'Esprit noyé',st:'Esprit',t:'creature',el:'eau',arch:'borak',c:4,a:3,h:4,tx:'Arrivée : l\'adversaire défausse une carte au hasard, et place un marqueur −1/−1 sur une créature adverse au hasard.',r:'u'},
 soeur:{n:'Sœur de la lumière noyée',st:'Mage',t:'creature',el:'eau',e2:'lumiere',arch:'borak',c:3,a:2,h:4,tx:'Arrivée : rends 2 PV à ton joueur, et l\'adversaire défausse une carte au hasard.',r:'u'},
 reineMarais:{n:'Reine des marais',st:'Monstre',t:'creature',el:'terre',e2:'eau',arch:'borak',c:6,a:4,h:5,tx:'Au début de ton tour : place un marqueur −1/−1 sur chaque créature adverse.',r:'r'},
 eclaireur:{n:'Éclaireur foudroyant',st:'Oiseau',t:'creature',el:'vent',e2:'elec',arch:'sylfe',c:2,a:2,h:1,kw:{vol:1,celerite:1},r:'c'},
 pilleur:{n:'Pilleur des cendres',st:'Guerrier',t:'creature',el:'feu',arch:'sylfe',c:1,a:1,h:1,kw:{celerite:1},tx:'Attaque : gagne 1 Charge de plus.',r:'c'},
 bobine:{n:'Bobine d\'orage',st:'Relique',t:'artefact',el:'vent',e2:'elec',arch:'sylfe',c:1,tx:'Activer (retire 2 Charge, une fois par tour) : inflige 2 dégâts au joueur adverse.',r:'u'},
 arcenfeu:{n:'Arc de feu',st:'Sort',t:'ephemere',el:'feu',arch:'sylfe',c:1,tx:'Inflige 1 dégât au joueur adverse. Gagne 1 Charge.',r:'c'},
 cavaliere:{n:'Cavalière de l\'orage',st:'Cavalier',t:'creature',el:'vent',e2:'elec',arch:'sylfe',c:3,a:3,h:2,kw:{vol:1},tx:'Attaque : inflige 1 dégât au joueur adverse.',r:'u'},
 surcharge:{n:'Surcharge',st:'Sort',t:'ephemere',el:'vent',e2:'elec',arch:'sylfe',c:2,tg:'ownC',tx:'Gagne 2 Charge. Une de tes créatures gagne +1 ATK pour toujours.',r:'c'},
 phenixOrage:{n:'Phénix d\'orage',st:'Oiseau',t:'creature',el:'feu',e2:'elec',arch:'sylfe',c:5,a:4,h:3,kw:{vol:1,celerite:1},tx:'Arrivée : gagne 2 Charge.',r:'r'},
 avalanche:{n:'Avalanche de foudre',st:'Sort',t:'ephemere',el:'vent',arch:'sylfe',c:3,tx:'Retire toute ta Charge : inflige autant de dégâts répartis au hasard entre les créatures adverses, puis pioche 1 carte.',r:'u'},
 alpha:{n:'Louve alpha',st:'Bête',t:'creature',el:'terre',arch:'morvak',c:4,a:3,h:4,tx:'Tes jetons ont +1 ATK.',r:'u'},
 corbeau:{n:'Corbeau des charniers',st:'Oiseau',t:'creature',el:'vent',e2:'tenebres',arch:'morvak',c:1,a:1,h:1,kw:{vol:1},tx:'Arrivée : meule 1.',r:'c'},
 goule:{n:'Goule affamée',st:'Goule',t:'creature',el:'terre',e2:'tenebres',arch:'morvak',c:2,a:2,h:2,tx:'Arrivée : si ton cimetière contient au moins 6 cartes, crée un jeton Loup des steppes 2/2.',r:'c'},
 danse:{n:'Danse macabre',st:'Sort',t:'ephemere',el:'terre',e2:'tenebres',arch:'morvak',c:2,tx:'Meule 2, puis crée un jeton Loup des steppes 2/2.',r:'c'},
 loupgarou:{n:'Loup-garou',st:'Bête',t:'creature',el:'terre',arch:'morvak',c:3,a:2,h:2,tx:'Dernier souffle : crée un jeton Loup des steppes 2/2.',r:'c'},
 lune:{n:'Hurlement de la lune',st:'Sort',t:'ephemere',el:'vent',arch:'morvak',c:3,tx:'Crée un jeton Loup des steppes 2/2 pour chaque tranche de 5 cartes dans ton cimetière (3 au plus).',r:'u'},
 pretresseOs:{n:'Prêtresse des os',st:'Mage',t:'creature',el:'terre',e2:'tenebres',arch:'morvak',c:3,a:1,h:3,tx:'Activer (2 énergie, une fois par tour, si ton cimetière contient au moins 8 cartes) : crée un jeton Loup des steppes 2/2.',r:'u'},
 horde:{n:'Rappel de la horde',st:'Sacrifice',t:'rituel',el:'terre',e2:'tenebres',arch:'morvak',c:4,tx:'Sacrifie une de tes créatures : ramène deux créatures au hasard de ton cimetière sur le terrain.',r:'r'},
 erudit:{n:'Érudit des vents',st:'Mage',t:'creature',el:'vent',arch:'ilyra',c:3,a:2,h:3,tx:'Chaque fois que tu lances un éphémère ou un rituel : il reçoit un marqueur +1/+1.',r:'u'},
 flux:{n:'Flux arcanique',st:'Sort',t:'ephemere',el:'vent',arch:'ilyra',c:0,tx:'Pioche 1 carte.',r:'c'},
 miroirArc:{n:'Miroir arcanique',st:'Contre-sort',t:'piege',el:'vent',e2:'chaos',arch:'ilyra',c:2,ev:'spell',tx:'Quand l\'adversaire lance un éphémère : il est annulé, et tu pioches 1 carte.',r:'u'},
 rune:{n:'Rune explosive',st:'Embuscade',t:'piege',el:'vent',arch:'ilyra',c:2,ev:'attack',tx:'Quand une créature adverse attaque : elle subit 3 dégâts. Si elle meurt, l\'attaque est annulée.',r:'c'},
 famChaos:{n:'Familier du chaos',st:'Esprit',t:'creature',el:'vent',e2:'chaos',arch:'ilyra',c:2,a:1,h:2,kw:{vol:1},tx:'Chaque fois que tu lances un éphémère ou un rituel : inflige 1 dégât à une créature adverse au hasard.',r:'u'},
 ritChaos:{n:'Rituel du chaos',st:'Sacrifice',t:'rituel',el:'vent',e2:'chaos',arch:'ilyra',c:1,tx:'Sacrifie une de tes créatures : inflige 3 dégâts répartis au hasard entre les créatures adverses, puis pioche 1 carte.',r:'c'},
 tempeteSorts:{n:'Tempête de sorts',st:'Sort',t:'ephemere',el:'vent',arch:'ilyra',c:4,tx:'Inflige 1 dégât au joueur adverse pour chaque éphémère ou rituel de ton cimetière (6 au plus).',r:'r'},
 golemRunique:{n:'Golem runique',st:'Golem',t:'creature',el:'vent',arch:'ilyra',c:4,a:3,h:4,tx:'Arrivée : pose un piège au hasard de ton deck dans ta zone Piège (si elle est vide).',r:'u'},
 titanTok:{n:'Titan de magma',st:'Géant',t:'creature',el:'feu',c:0,a:7,h:7,kw:{gardien:1},token:1},
 salamTok:{n:'Salamandrin',st:'Salamandre',t:'creature',el:'feu',c:0,a:1,h:1,token:1},
 loupTok:{n:'Loup des steppes',st:'Bête',t:'creature',el:'terre',c:0,a:2,h:2,token:1},
 essaimTok:{n:'Essaim',st:'Insecte',t:'creature',el:'vent',c:0,a:1,h:1,kw:{vol:1},token:1},
 rempartTok:{n:'Rempart',st:'Golem',t:'creature',el:'terre',c:0,a:0,h:3,kw:{gardien:1},token:1}
};
const DECK_COUNTS={rhino:1,herisson:1,corail:1,martyr:1,chrysalide:1,ancien:1,chevaucheur:1,berserker:1,nid:1,appel:2,mere:2,sculpteur:2,chef:1,salamandre:1,loup:2,ondine:2,tortue:1,golem:1,sanglier:1,faucon:1,esprit:2,chevalier:2,pretresse:2,rodeur:1,diablotin:1,anguille:2,trait:2,reflux:1,souffle:1,eclair:1,aura:1,sanctuaire:1,ronces:1,druide:1,braise:2,chaman:2,forge:1,puits:1,cercle:1,miroir:1,voile:1,embuscade:1,titan:1,offrande:1,totem:1,prisme:1,lame:1,ailes:1};
const EXTRA_COUNTS={hydre:2,colosse:2,leviathan:2,wyverne:2,phenix:2};
const expand=o=>Object.entries(o).flatMap(([k,n])=>Array(n).fill(k));
const CMDS=['pyra','vaelis','borak','sylfe','zephine','morvak','ilyra'];
// Archétype de chaque commandant : deux éléments primaires, dont le sien.
const ARCH={borak:{n:'Marécage',el:['terre','eau'],list:{limace:3,champignon:3,maraisDev:2,ver:2,enlisement:3,espritNoye:2,soeur:2,reineMarais:1,sangsue:3,crapaud:3,brumetox:2,sorciereMarais:3,racines:3,pourriture:1,hydreTourb:1,murmures:2,vase:3,ondine:2,pretresse:2,mur:3,ours:3,clerc:3,paladin:3,corail:3,sanctuaire:2}},pyra:{n:'Coulée de lave',el:['feu','terre'],list:{dragonnet:3,dragonRouille:3,dragonCaverne:3,dragonCendres:3,drake:3,gardienDrac:3,forgedragon:3,basalte:2,cracheur:2,dragonAirain:2,matriarche:1,wyrm:1,ancienDragon:1,oeuf:3,couvee:2,rugissement:3,chevaucheuse:3,niddragon:1,trait:2,boule:2,lame:2,bouclier:2,ronces:2,armurier:2,forge:1,aura:1,seisme:1,titan:1,golemacier:2}},sylfe:{n:'Tempête de cendres',el:['vent','feu'],list:{eclaireur:3,pilleur:3,bobine:2,arcenfeu:3,cavaliere:2,surcharge:3,phenixOrage:1,avalanche:2,faucetinc:3,coureur:3,decharge:3,conduit:2,foudreboule:3,survolteur:3,tempetueuse:1,orage:1,etincelle:3,esprit:3,harpie:3,trait:3,moineau:3,oiseautonnerre:2,bruleur:3,chevaucheur:2}},vaelis:{n:'Brumes',el:['eau','vent'],list:{gelure:3,brumeuse:3,mareeRenv:1,elemGivre:2,voleur:2,cristal:2,grele:1,sage:2,sorciere:2,courant:3,briseglace:3,tourbillon:2,oracle:1,ventglace:3,mirage:2,lamegivre:2,reflux:2,souffle:3,prison:2,embuscade:2,ondine:2,meduse:2,loupneige:3,blizzard:2,tortue:3,herisson:3,aigle:1,moineau:1}},zephine:{n:'Vapeur',el:['eau','feu'],list:{turbine:3,ingenieure:3,automate:2,soupape:2,geyser:3,colosseVap:1,brumechaude:2,reservoir:3,bouilloire:3,source:2,forgeron:3,golempression:2,jet:3,distillation:2,nuage:2,surpression:1,chaudiere:1,machine:2,piston:2,alambic:2,elemvap:3,follet:2,trait:2,boule:2,ondine:2,maree:3,serpent:1,djinn:1}},ilyra:{n:'Arcanes',el:['vent'],list:{erudit:2,flux:3,miroirArc:2,rune:3,famChaos:2,ritChaos:3,tempeteSorts:1,golemRunique:2,apprentie:3,etincarc:3,intuition:3,tornade:2,ritTempetes:2,dissipation:2,rafalepiegee:2,piegevide:2,sceau:2,archimage:1,ventarriere:2,bourrasque:3,familier:3,eclatchaos:3,harpie:3,faucon:3,moineau:3}},morvak:{n:'Meute',el:['terre','vent'],list:{alpha:2,corbeau:3,goule:3,danse:3,loupgarou:3,lune:2,pretresseOs:2,horde:1,fossoyeur:3,charognard:3,necro:2,tombes:2,loupspectral:3,rodeurTombes:3,exhumation:3,ossements:1,outretombe:1,hurleur:3,rite:2,chacal:3,appel:2,ours:3,mur:3,golem:3,sanglier:1}}};
const MAXCOPIES=3;
function deckList(cmd){const A=ARCH[cmd];if(!A)return null;if(A.list)return{...A.list};const pool=Object.keys(CARDS).filter(i=>{const d=CARDS[i];const s2=CARDS[cmd].e2;return!d.arch&&!d.token&&!d.cmd&&d.t!=='fusion'&&A.el.includes(d.el)&&(!d.e2||d.e2===s2||A.el.includes(d.e2))});
 const n={};for(const i of pool)n[i]={c:3,u:2,r:1,m:1}[CARDS[i].r]||1;let tot=()=>Object.values(n).reduce((a,b)=>a+b,0);
 for(const r of['u','r','m'])for(const i of pool){if(tot()>=60)break;if(CARDS[i].r===r&&n[i]<(r==='m'?1:r==='r'?2:MAXCOPIES))n[i]++}
 const order=[...pool].sort((a,b)=>CARDS[b].c-CARDS[a].c);let k=0;while(tot()>60){const i=order[k++%order.length];if(n[i]>1)n[i]--}
 return n}
const DECK=expand(DECK_COUNTS),FUSIONS=expand(EXTRA_COUNTS);

const D=id=>CARDS[id];
const els=d=>[d.el,d.e2].filter(Boolean);
const hasEl=(d,e)=>els(d).includes(e);
const adv=(a,b)=>els(D(a.id)).some(x=>els(D(b.id)).includes(BEATS[x]))?1:0;
const rnd=n=>Math.floor(Math.random()*n);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}

function newPlayer(name,cmd){cmd=cmd||CMDS[rnd(CMDS.length)];const L=deckList(cmd);return{name,arch:ARCH[cmd].n,cmd:{id:cmd,at:'zone',tired:false},hp:20,ink:[],inked:false,en:0,deck:shuffle(L?expand(L):DECK.slice()),hand:[],board:[],arts:[],ench:[],trap:null,grave:[],fusion:FUSIONS.slice()}}
const maxEn=P=>P.ink.length;
const slots=P=>P.board.length+P.arts.length;
function newGame(level,names=['Toi','Bot'],cmds=[]){
 const g={pl:[newPlayer(names[0],cmds[0]),newPlayer(names[1],cmds[1])],turn:0,turnNo:0,over:null,log:[],uid:1,sim:false,level};
 for(const P of g.pl)for(let i=0;i<7;i++)P.hand.push(P.deck.pop());
 g.first=rnd(2);log(g,`${g.pl[g.first].name} commence.`);startTurn(g,g.first);return g}
function log(g,m){if(!g.sim){g.log.push(m);if(g.log.length>80)g.log.shift()}}
function draw(g,p,n=1){const P=g.pl[p];for(let i=0;i<n;i++){
 if(!P.deck.length){log(g,`${P.name} doit piocher dans un deck vide : partie perdue.`);if(g.over==null)g.over=1-p;return}
 const id=P.deck.pop();if(P.hand.length>=10){P.grave.push(id);log(g,`${P.name} a la main pleine : ${D(id).n} est détruite.`)}else P.hand.push(id)}}
function mkC(g,id){const d=D(id);return{u:g.uid++,id,atk:d.a,hp:d.h,max:d.h,arm:(d.kw&&d.kw.armure)||0,kw:{...(d.kw||{})},sick:true,done:false,blk:false,frozen:false,noAtk:false,eq:[]}}
function findC(g,u){for(let p=0;p<2;p++){const c=g.pl[p].board.find(x=>x.u===u);if(c)return[p,c]}return[-1,null]}
const isDragon=c=>D(c.id).st==='Dragon';
function costOf(g,p,id){const d=D(id);if(id==='ancienDragon')return Math.max(0,d.c-g.pl[p].board.filter(isDragon).length);return d.c}
function atkOf(g,p,c){const P=g.pl[p];return c.atk+(D(c.id).token?P.board.filter(x=>x.id==='alpha').length:0)+(isDragon(c)?P.board.filter(x=>x!==c&&x.id==='matriarche').length:0)+P.ench.filter(id=>id==='aura').length+(D(c.id).token?P.board.filter(x=>x.id==='chef').length:0)}
const MAXZ=7; // zones de terrain (créatures, jetons et artefacts)
// Jetons : créatures créées par un effet, hors deck. Un jeton qui quitte le terrain disparaît.
function makeToken(g,p,id,n=1){const P=g.pl[p];let k=0;for(let i=0;i<n;i++){if(slots(P)>=MAXZ)break;const c=mkC(g,id);if(c.kw.celerite)c.sick=false;P.board.push(c);k++}
 if(k)log(g,`${P.name} crée ${k} jeton${k>1?'s':''} ${D(id).n}.`);return k}
const MAXVAP=10;
function gainVap(g,p,n){const P=g.pl[p];P.vap=Math.min(MAXVAP,(P.vap||0)+n);log(g,`${P.name} gagne ${n} Vapeur (${P.vap}).`)}
function wither(g,c,n){c.mk=(c.mk||0)-n;c.atk=Math.max(0,c.atk-n);c.hp-=n;c.max-=n}
function discard(g,p,n){const P=g.pl[p];for(let i=0;i<n&&P.hand.length;i++){const id=P.hand.splice(rnd(P.hand.length),1)[0];P.grave.push(id);log(g,`${P.name} défausse ${D(id).n}.`);for(const e of g.pl[1-p].ench)if(e==='maraisDev'){P.hp-=1;log(g,`Marais dévorant : ${P.name} −1 PV.`)}}}
const MAXCHG=10;
function gainChg(g,p,n){const P=g.pl[p];P.chg=Math.min(MAXCHG,(P.chg||0)+n);log(g,`${P.name} gagne ${n} Charge (${P.chg}).`)}
function mill(g,p,n){const P=g.pl[p];let k=0;for(let i=0;i<n&&P.deck.length>5;i++){const id=P.deck.pop();P.grave.push(id);k++;if(id==='loupspectral')makeToken(g,p,'loupTok',1)}if(k)log(g,`${P.name} meule ${k} carte${k>1?'s':''}.`)}
function reanimate(g,p,f,best){const P=g.pl[p];if(slots(P)>=MAXZ)return;const C=P.grave.map((id,i)=>({id,i})).filter(x=>{const d=D(x.id);return d.t==='creature'&&!d.cmd&&!d.token&&f(d)});if(!C.length)return;
 const x=best?C.reduce((m,y)=>D(y.id).a+D(y.id).h>D(m.id).a+D(m.id).h?y:m):C[rnd(C.length)];P.grave.splice(x.i,1);log(g,`${P.name} ramène ${D(x.id).n} du cimetière !`);summon(g,p,x.id)}
function setTrap(g,p){const P=g.pl[p];if(P.trap)return;const i=P.deck.findIndex(id=>D(id).t==='piege');if(i<0)return;P.trap=P.deck.splice(i,1)[0];shuffle(P.deck);log(g,`${P.name} pose un piège tiré de son deck.`)}
function onSpell(g,p){const P=g.pl[p];P.spT=(P.spT||0)+1;for(const c of P.board)if(c.id==='apprentie'){g.pl[1-p].hp-=1;log(g,`L'Apprentie des vents : ${g.pl[1-p].name} −1 PV.`)}for(const a of P.arts)if(a.id==='alambic')gainVap(g,p,1);for(const c of P.board){if(c.id==='erudit')mark(c,1);if(c.id==='famChaos'){const e=g.pl[1-p].board;if(e.length)hurt(g,1-p,e[rnd(e.length)],1)}}}
function mark(c,n){c.mk=(c.mk||0)+n;c.atk+=n;c.hp+=n;c.max+=n}
function hurt(g,p,c,n){const k=Math.max(0,n-c.arm);c.hp-=k;return k}
function heal(g,p,n){const P=g.pl[p];P.hp=Math.min(30,P.hp+n)}
function cleanup(g){const dead=[];
 for(let p=0;p<2;p++){const P=g.pl[p];P.board=P.board.filter(c=>{if(c.hp>0)return true;if(DEATH[c.id])dead.push([p,c.id]);log(g,`${D(c.id).n} est détruite.`);if(D(c.id).cmd){toZone(P,c);return false}if(!D(c.id).token)P.grave.push(c.id);P.grave.push(...c.eq);return false})}
 for(const[p,id]of dead){log(g,`Dernier souffle : ${D(id).n}.`);DEATH[id](g,p)}if(dead.length)return cleanup(g);
 const[a,b]=g.pl;if(g.over==null&&(a.hp<=0||b.hp<=0))g.over=(a.hp<=0&&b.hp<=0)?1-g.turn:(a.hp<=0?1:0)}
function toZone(P,c){P.grave.push(...c.eq);P.cmd.at='zone';P.cmd.tired=3}
function removeC(g,p,c,where){const P=g.pl[p];P.board=P.board.filter(x=>x!==c);if(where==='hand'){const O=g.pl[1-p];for(const x of O.board)if(x.id==='oracle'){draw(g,1-p);log(g,`L'Oracle des marées : ${O.name} pioche 1 carte.`)}}if(D(c.id).cmd){toZone(P,c);return}P.grave.push(...c.eq);if(D(c.id).token)return;if(where==='hand'&&D(c.id).t==='fusion'){P.fusion.push(c.id);return}if(where==='hand'&&P.hand.length<10)P.hand.push(c.id);else P.grave.push(c.id)}

const CRI={
 mere(g,p){makeToken(g,p,'essaimTok',2)},
 loup(g,p){g.pl[1-p].hp-=1;log(g,`Le Loup de cendre inflige 1 dégât à ${g.pl[1-p].name}.`)},
 ondine(g,p){draw(g,p)},
 pretresse(g,p){heal(g,p,3);log(g,`${g.pl[p].name} récupère 3 PV.`)},
 diablotin(g,p,c){const ts=[{k:'p',p:1-p},...g.pl[1-p].board.map(x=>({k:'c',u:x.u})),...g.pl[p].board.filter(x=>x!==c).map(x=>({k:'c',u:x.u}))];const t=ts[rnd(ts.length)];
  if(t.k==='p'){g.pl[t.p].hp-=2;log(g,`Le Diablotin frappe ${g.pl[t.p].name} (−2 PV).`)}else{const[q,d]=findC(g,t.u);hurt(g,q,d,2);log(g,`Le Diablotin frappe ${D(d.id).n}.`)}},
 hydre(g,p){for(const d of g.pl[1-p].board)hurt(g,1-p,d,2);log(g,'L\'Hydre ébouillante les créatures adverses.')},
 leviathan(g,p){draw(g,p,2)},
 pyra(g,p){makeToken(g,p,'dragonneauTok',2)},
 dragonnet(g,p,c){if(g.pl[p].board.some(x=>x!==c&&isDragon(x))){g.pl[1-p].hp-=1;log(g,`Le Dragonnet crache du feu : ${g.pl[1-p].name} −1 PV.`)}},
 vaelis(g,p){const e=[...g.pl[1-p].board];for(let i=0;i<2&&e.length;i++)e.splice(rnd(e.length),1)[0].frozen=true;log(g,'Vaëlis gèle des créatures adverses.')},
 borak(g,p){makeToken(g,p,'rempartTok',1)},
 sylfe(g,p){gainChg(g,p,2)},
 tempetueuse(g,p,c){const n=g.pl[p].chg||0;g.pl[p].chg=0;if(n){c.atk+=n;log(g,`La Tempétueuse absorbe ${n} Charge : +${n} ATK.`)}},
 djinn(g,p){for(const d of g.pl[1-p].board)hurt(g,1-p,d,1);log(g,'Le Djinn brûle les créatures adverses.')},
 serpent(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];log(g,`Le Serpent renvoie ${D(d.id).n}.`);removeC(g,1-p,d,'hand')},
 aigle(g,p){draw(g,p)},
 clerc(g,p){heal(g,p,2);log(g,`${g.pl[p].name} récupère 2 PV.`)},
 elemvap(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];hurt(g,1-p,d,1);log(g,`La vapeur ébouillante ${D(d.id).n}.`)},
 zephine(g,p){const n=g.pl[p].vap||0;g.pl[p].vap=0;for(let i=0;i<n;i++){const e=g.pl[1-p].board.filter(x=>x.hp>0);if(!e.length)break;hurt(g,1-p,e[rnd(e.length)],1)}log(g,'Zéphine déchaîne le chaos sur les créatures adverses.')},
 morvak(g,p){reanimate(g,p,d=>d.c<=4,true)},
 fossoyeur(g,p){mill(g,p,3)},
 charognard(g,p){mill(g,p,2)},
 necro(g,p){reanimate(g,p,d=>d.c<=3,true)},
 rodeurTombes(g,p,c){const n=Math.min(3,Math.floor(g.pl[p].grave.length/4));if(n){mark(c,n);log(g,`Le Rôdeur des tombes gagne +${n}/+${n}.`)}},
 ossements(g,p){const n=Math.min(3,Math.floor(g.pl[p].grave.filter(id=>D(id).t==='creature').length/2));makeToken(g,p,'loupTok',n)},
 golempression(g,p,c){const n=g.pl[p].vap||0;g.pl[p].vap=0;if(n){mark(c,n);log(g,`Le Golem à pression absorbe ${n} Vapeur : +${n}/+${n}.`)}},
 ventglace(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];d.frozen=true;log(g,`L'Esprit du vent glacé gèle ${D(d.id).n}.`)},
 crapaud(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];wither(g,d,1);log(g,`Le Crapaud affaiblit ${D(d.id).n} (−1/−1).`)},
 sorciereMarais(g,p){discard(g,1-p,1)},
 hydreTourb(g,p){discard(g,1-p,2)},
 archimage(g,p){draw(g,p,Math.min(3,g.pl[p].spT||0))},
 ilyra(g,p){setTrap(g,p);draw(g,p)},
 wyrm(g,p,c){for(const x of g.pl[p].board)if(x!==c&&isDragon(x))x.atk++;log(g,'Le Wyrm de la forge renforce les Dragons.')},
 ingenieure(g,p){gainVap(g,p,2)},
 colosseVap(g,p,c){const n=g.pl[p].vap||0;g.pl[p].vap=0;if(n)mark(c,n)},
 brumeuse(g,p){draw(g,p)},
 elemGivre(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];d.frozen=true},
 voleur(g,p){const e=g.pl[1-p].board.filter(x=>D(x.id).c<=2&&!D(x.id).token);if(!e.length)return;const d=e[rnd(e.length)];removeC(g,1-p,d,'hand')},
 champignon(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];wither(g,d,1)},
 espritNoye(g,p){discard(g,1-p,1);const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];wither(g,d,1)},
 soeur(g,p){heal(g,p,2);discard(g,1-p,1)},
 phenixOrage(g,p){gainChg(g,p,2)},
 corbeau(g,p){mill(g,p,1)},
 goule(g,p){if(g.pl[p].grave.length>=6)makeToken(g,p,'loupTok',1)},
 golemRunique(g,p){setTrap(g,p)},
 phenix(g,p){g.pl[1-p].hp-=2;log(g,`Le Phénix brûle ${g.pl[1-p].name} (−2 PV).`)}
};
const SPELL={
 appel(g,p){makeToken(g,p,'loupTok',2)},
 soupape(g,p){const P=g.pl[p];P.vap-=2;draw(g,p,2)},
 geyser(g,p,t){const[q,d]=findC(g,t.u);hurt(g,q,d,2);gainVap(g,p,1)},
 brumechaude(g,p){g.pl[p].vap-=3;for(const c of g.pl[p].board)mark(c,1)},
 gelure(g,p,t){const[q,d]=findC(g,t.u);if(d.frozen||d.noAtk)hurt(g,q,d,2);d.frozen=true},
 mareeRenv(g,p){for(const d of [...g.pl[1-p].board])if(d.frozen||d.noAtk)removeC(g,1-p,d,'hand')},
 grele(g,p){for(const d of g.pl[1-p].board){hurt(g,1-p,d,1);d.frozen=true}},
 enlisement(g,p,t){const[,d]=findC(g,t.u);wither(g,d,1)},
 arcenfeu(g,p){g.pl[1-p].hp-=1;gainChg(g,p,1)},
 surcharge(g,p,t){gainChg(g,p,2);const[,c]=findC(g,t.u);c.atk++},
 avalanche(g,p){const P=g.pl[p],n=P.chg||0;P.chg=0;for(let i=0;i<n;i++){const e=g.pl[1-p].board.filter(x=>x.hp>0);if(!e.length)break;hurt(g,1-p,e[rnd(e.length)],1)}draw(g,p)},
 danse(g,p){mill(g,p,2);makeToken(g,p,'loupTok',1)},
 lune(g,p){makeToken(g,p,'loupTok',Math.min(3,Math.floor(g.pl[p].grave.length/5)))},
 horde(g,p){reanimate(g,p,()=>true,false);reanimate(g,p,()=>true,false)},
 flux(g,p){draw(g,p)},
 ritChaos(g,p){for(let i=0;i<3;i++){const e=g.pl[1-p].board.filter(x=>x.hp>0);if(!e.length)break;hurt(g,1-p,e[rnd(e.length)],1)}draw(g,p)},
 tempeteSorts(g,p){const n=Math.min(6,g.pl[p].grave.filter(id=>['ephemere','rituel'].includes(D(id).t)).length);g.pl[1-p].hp-=n;log(g,`Tempête de sorts : ${g.pl[1-p].name} −${n} PV.`)},
 couvee(g,p){makeToken(g,p,'dragonneauTok',2)},
 etincarc(g,p,t){const[q,d]=findC(g,t.u);hurt(g,q,d,2)},
 intuition(g,p){draw(g,p,(g.pl[p].spT||0)>=2?2:1)},
 tornade(g,p){for(const d of g.pl[1-p].board)hurt(g,1-p,d,1);draw(g,p)},
 ritTempetes(g,p){draw(g,p,3)},
 sceau(g,p){setTrap(g,p);draw(g,p)},
 ventarriere(g,p,t){const[,c]=findC(g,t.u);c.atk++;c.sick=false},
 bourrasque(g,p,t){const[q,d]=findC(g,t.u);removeC(g,q,d,'hand')},
 eclatchaos(g,p){for(let i=0;i<3;i++){const e=g.pl[1-p].board.filter(x=>x.hp>0);if(!e.length)break;hurt(g,1-p,e[rnd(e.length)],1)}},
 tombes(g,p){reanimate(g,p,()=>true,false)},
 exhumation(g,p){mill(g,p,3);makeToken(g,p,'loupTok',1)},
 outretombe(g,p){reanimate(g,p,()=>true,false);reanimate(g,p,()=>true,false)},
 decharge(g,p,t){const P=g.pl[p],n=P.chg||0;P.chg=0;if(t.k==='p')g.pl[t.p].hp-=n;else{const[q,d]=findC(g,t.u);hurt(g,q,d,n)}log(g,`Décharge : ${n} dégât${n>1?'s':''}.`)},
 foudreboule(g,p,t){if(t.k==='p')g.pl[t.p].hp-=2;else{const[q,d]=findC(g,t.u);hurt(g,q,d,2)}gainChg(g,p,1)},
 orage(g,p){const P=g.pl[p],n=P.chg||0;P.chg=0;g.pl[1-p].hp-=2*n;log(g,`Orage final : ${g.pl[1-p].name} −${2*n} PV.`)},
 brumetox(g,p){for(const d of g.pl[1-p].board)wither(g,d,1)},
 racines(g,p,t){const[,d]=findC(g,t.u);wither(g,d,2)},
 murmures(g,p){discard(g,1-p,1);draw(g,p)},
 courant(g,p,t){const[,d]=findC(g,t.u);d.frozen=true;draw(g,p)},
 tourbillon(g,p,t){const[q,d]=findC(g,t.u);const f=d.frozen||d.noAtk;removeC(g,q,d,'hand');if(f)draw(g,p)},
 rugissement(g,p){const n=g.pl[p].board.filter(isDragon).length;g.pl[1-p].hp-=n;log(g,`Rugissement : ${g.pl[1-p].name} −${n} PV.`)},
 jet(g,p,t){const[q,d]=findC(g,t.u);hurt(g,q,d,1);gainVap(g,p,1)},
 distillation(g,p){const P=g.pl[p],n=Math.min(3,P.vap||0);P.vap-=n;draw(g,p,n);log(g,`Distillation : ${n} Vapeur → ${n} carte${n>1?'s':''}.`)},
 nuage(g,p){gainVap(g,p,2);for(const d of g.pl[1-p].board)hurt(g,1-p,d,1)},
 surpression(g,p){gainVap(g,p,3)},
 boule(g,p,t){const[q,d]=findC(g,t.u);hurt(g,q,d,4)},
 maree(g,p){draw(g,p,2);heal(g,p,2)},
 seisme(g,p){for(let q=0;q<2;q++)for(const d of g.pl[q].board)if(!d.kw.vol)hurt(g,q,d,3)},
 rafale(g,p,t){const[q,d]=findC(g,t.u);hurt(g,q,d,1);draw(g,p)},
 arc(g,p){const e=[...g.pl[1-p].board];for(let i=0;i<2&&e.length;i++){const d=e.splice(rnd(e.length),1)[0];hurt(g,1-p,d,2)}},
 benediction(g,p,t){const[,c]=findC(g,t.u);c.atk++;c.hp+=2;c.max+=2},
 rite(g,p){makeToken(g,p,'loupTok',2)},
 trait(g,p,t){if(t.k==='p')g.pl[t.p].hp-=3;else{const[q,d]=findC(g,t.u);hurt(g,q,d,3)}},
 reflux(g,p,t){const[q,d]=findC(g,t.u);removeC(g,q,d,'hand')},
 souffle(g,p,t){const[q,d]=findC(g,t.u);hurt(g,q,d,1);d.frozen=true},
 eclair(g,p){for(const d of g.pl[1-p].board)hurt(g,1-p,d,2)},
 titan(g,p){summon(g,p,'titanTok')},
 offrande(g,p){const b=g.pl[1-p].board;if(b.length){const d=b.reduce((m,x)=>atkOf(g,1-p,x)>atkOf(g,1-p,m)?x:m);log(g,`${D(d.id).n} est détruite par l'Offrande.`);removeC(g,1-p,d,'grave')}draw(g,p)}
};
const DEATH={
 limace(g,p){discard(g,1-p,1)},
 loupgarou(g,p){makeToken(g,p,'loupTok',1)},
 familier(g,p){draw(g,p)},
 oeuf(g,p){makeToken(g,p,'dragonneauTok',1)},
 meduse(g,p){draw(g,p)},
 follet(g,p){const ts=[{k:'p',p:1-p},{k:'p',p},...g.pl[0].board.filter(x=>x.hp>0).map(x=>({k:'c',u:x.u})),...g.pl[1].board.filter(x=>x.hp>0).map(x=>({k:'c',u:x.u}))];const t=ts[rnd(ts.length)];if(t.k==='p')g.pl[t.p].hp-=2;else{const[q,d]=findC(g,t.u);hurt(g,q,d,2)}},
 hurleur(g,p){makeToken(g,p,'loupTok',1)},
 martyr(g,p){g.pl[1-p].hp-=1},
 chrysalide(g,p){makeToken(g,p,'essaimTok',1)},
 ancien(g,p){draw(g,p,2)}
};
const ONATK={
 ver(g,p){if(g.pl[1-p].hand.length>=4)discard(g,1-p,1)},
 pilleur(g,p){gainChg(g,p,1)},
 cavaliere(g,p){g.pl[1-p].hp-=1;log(g,`La Cavalière foudroie ${g.pl[1-p].name} (−1 PV).`)},
 cracheur(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];hurt(g,1-p,d,1);log(g,`Le Dragon cracheur brûle ${D(d.id).n}.`)},
 survolteur(g,p){gainChg(g,p,1)},
 chaudiere(g,p){const P=g.pl[p];if((P.vap||0)>0){P.vap--;g.pl[1-p].hp-=2;log(g,`La Chaudière crache sa vapeur : ${g.pl[1-p].name} −2 PV.`)}},
 bruleur(g,p){g.pl[1-p].hp-=1;log(g,`Le Brûleur incendie ${g.pl[1-p].name} (−1 PV).`)},
 oiseautonnerre(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];hurt(g,1-p,d,1);log(g,`L'Oiseau-tonnerre foudroie ${D(d.id).n}.`)},
 chevaucheur(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];hurt(g,1-p,d,1);log(g,`Le Chevaucheur foudroie ${D(d.id).n}.`)},
 berserker(g,p,c){c.atk++;log(g,'Le Berserker gagne +1 ATK.')}
};
const START={
 automate(g,p,c){if(c&&(g.pl[p].vap||0)>=3){mark(c,1);log(g,'L\'Automate reçoit un marqueur +1/+1.')}},
 reservoir(g,p){gainVap(g,p,1)},
 cristal(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];d.frozen=true;log(g,`Cristal de glace : ${D(d.id).n} est gelée.`)},
 reineMarais(g,p){for(const d of g.pl[1-p].board)wither(g,d,1);log(g,'La Reine des marais affaiblit les créatures adverses.')},
 machine(g,p){gainVap(g,p,1)},
 conduit(g,p){gainChg(g,p,1)},
 pourriture(g,p){const e=g.pl[1-p].board;if(!e.length)return;const d=e[rnd(e.length)];wither(g,d,1);log(g,`Pourriture : ${D(d.id).n} −1/−1.`)},
 niddragon(g,p){makeToken(g,p,'dragonneauTok',1)},
 bouilloire(g,p){gainVap(g,p,1)},
 source(g,p){gainVap(g,p,1)},
 chaudron(g,p){if(rnd(2)){draw(g,p);log(g,`Chaudron : ${g.pl[p].name} pioche 1 carte.`)}else{g.pl[0].hp--;g.pl[1].hp--;log(g,'Chaudron : chaque joueur perd 1 PV.')}},
 nid(g,p){makeToken(g,p,'salamTok',1)},
 sanctuaire(g,p){heal(g,p,2);log(g,`Sanctuaire : ${g.pl[p].name} +2 PV.`)},
 druide(g,p){for(const c of g.pl[p].board)c.hp=Math.min(c.max,c.hp+1);log(g,'Druide des racines : tes créatures récupèrent 1 PV.')},
 braise(g,p,c){if(c&&c.atk<5){c.atk++;log(g,'Cœur de braise gagne +1 ATK.')}},
 totem(g,p){g.pl[1-p].hp-=1;log(g,`Totem des vents : ${g.pl[1-p].name} −1 PV.`)},
 prisme(g,p){const r=rnd(3),b=g.pl[p].board,e=g.pl[1-p].board;
  if(r===0&&b.length){const c=b[rnd(b.length)];c.atk++;c.hp++;c.max++;log(g,`Prisme : ${D(c.id).n} gagne +1/+1.`)}
  else if(r===1&&e.length){const c=e[rnd(e.length)];hurt(g,1-p,c,2);log(g,`Prisme : 2 dégâts à ${D(c.id).n}.`)}
  else{draw(g,p);log(g,`Prisme : ${g.pl[p].name} pioche 1 carte.`)}}
};
const EQUIP={lamegivre(c){c.atk++;c.kw.gel=1},bouclier(c){c.hp++;c.max++;c.arm+=1},lame(c){c.atk+=2;c.arm+=1},ailes(c){c.atk++;c.hp++;c.max++;c.kw.vol=1}};
const TRAP={
 ronces(g,o,x){hurt(g,x.p,x.c,3);cleanup(g);return x.c.hp<=0},
 miroir(g,o,x){removeC(g,x.p,x.c,'hand');return true},
 voile(){return true},
 miroirArc(g,o){draw(g,o);return true},
 rune(g,o,x){hurt(g,x.p,x.c,3);cleanup(g);return x.c.hp<=0},
 dissipation(){return true},
 rafalepiegee(g,o,x){hurt(g,x.p,x.c,2);cleanup(g);return x.c.hp<=0},
 piegevide(g,o,x){hurt(g,x.p,x.c,3);return false},
 mirage(g,o,x){removeC(g,x.p,x.c,'hand');return true},
 prison(g,o,x){x.c.frozen=true;x.c.noAtk=true;return true},
 embuscade(g,o,x){hurt(g,x.p,x.c,2);x.c.frozen=true;x.c.noAtk=true;return false}
};
let onTrap=null,trapGate=null;
// Le propriétaire du piège décide de l'activer ou non (trapGate pour le joueur humain, botTrapUse pour un bot).
// Un piège se pose sans payer ; son coût est payé au déclenchement, avec l'énergie qui reste au propriétaire.
function trapMatch(g,o,ev){const id=g.pl[o].trap;return !!id&&D(id).ev===ev}
function trapPay(g,o){const id=g.pl[o].trap;return !!id&&costOf(g,o,id)<=g.pl[o].en}
function trapReady(g,o,ev){return trapMatch(g,o,ev)&&trapPay(g,o)}
function botTrapUse(g,o,id,ctx){if(g.level==='facile')return Math.random()<.8;const c=ctx.c,p=ctx.p;
 if(id==='ronces')return Math.max(0,3-c.arm)>=c.hp||atkOf(g,p,c)>=3;
 if(id==='miroir')return cval(g,p,c)>=7||D(c.id).t==='fusion'||!!D(c.id).token||atkOf(g,p,c)>=g.pl[o].hp;
 if(id==='prison')return atkOf(g,p,c)>=2;
 if(id==='mirage')return cval(g,p,c)>=5||D(c.id).c>=3;
 if(id==='dissipation')return D(ctx.id).c>=2;
 if(id==='rafalepiegee')return Math.max(0,2-c.arm)>=c.hp||atkOf(g,p,c)>=3;
 if(id==='piegevide')return Math.max(0,3-c.arm)>=c.hp||cval(g,p,c)>=6;
 if(id==='miroirArc')return D(ctx.id).c>=2;
 if(id==='rune')return Math.max(0,3-c.arm)>=c.hp||atkOf(g,p,c)>=3;
 if(id==='voile')return D(ctx.id).c>=2;
 if(id==='embuscade')return Math.max(0,2-c.arm)>=c.hp||atkOf(g,p,c)>=3;
 return true}
function trap(g,o,ev,ctx){const P=g.pl[o],id=P.trap;if(!trapReady(g,o,ev))return false;
 if(!(trapGate?trapGate(g,o,id,ev,ctx):botTrapUse(g,o,id,ctx)))return false;
 P.en-=costOf(g,o,id);P.trap=null;P.grave.push(id);log(g,`Piège de ${P.name} : ${D(id).n} !`);if(!g.sim&&onTrap)onTrap(id,o);return TRAP[id](g,o,ctx)}

function summon(g,p,id,fus){const c=mkC(g,id);if(fus||c.kw.celerite||D(id).cmd)c.sick=false;g.pl[p].board.push(c);log(g,`${g.pl[p].name} invoque ${D(id).n}.`);
 if(CRI[id])CRI[id](g,p,c);cleanup(g);
 if(g.turn===p&&c.hp>0&&g.pl[p].board.includes(c)){trap(g,1-p,'summon',{c,p});cleanup(g)}return c}

function needT(d){if(d.t==='equip'||d.t==='rituel')return'ownC';return d.tg||null}
function targetsFor(g,p,d){if(d.t==='enchant'){const E=g.pl[p].ench;return E.length<2?[null]:E.map((_,i)=>({k:'e',i}))}const k=needT(d),o=1-p,me=g.pl[p].board.map(c=>({k:'c',u:c.u})),en=g.pl[o].board.map(c=>({k:'c',u:c.u}));
 if(!k)return[null];if(k==='ownC')return me;if(k==='enemyC')return en;if(k==='anyC')return[...en,...me];return[{k:'p',p:o},...en,...me]}
function whyNot(g,p,i){const P=g.pl[p],d=D(P.hand[i]);
 if(g.over!=null)return'Partie terminée';if(g.turn!==p&&d.t!=='ephemere')return'Ce n\'est pas ton tour';if(d.t!=='piege'&&costOf(g,p,P.hand[i])>P.en)return'Pas assez d\'énergie';
 if((d.t==='creature'||d.t==='artefact')&&slots(P)>=MAXZ)return`Plus de place sur le terrain (${MAXZ} zones)`;
 if((P.hand[i]==='decharge'||P.hand[i]==='orage')&&!(P.chg>0))return'Il te faut de la Charge';if(P.hand[i]==='distillation'&&!(P.vap>0))return'Il te faut de la Vapeur';if(P.hand[i]==='soupape'&&!(P.vap>=2))return'Il te faut 2 Vapeur';if(P.hand[i]==='brumechaude'&&!(P.vap>=3))return'Il te faut 3 Vapeur';if(P.hand[i]==='avalanche'&&!(P.chg>0))return'Il te faut de la Charge';
 if(d.t==='piege'&&P.trap)return'Ta zone Piège est occupée tant que ton piège n\'est pas activé';
 if(!targetsFor(g,p,d).length)return needT(d)==='ownC'?'Il te faut une créature':'Aucune cible possible';return''}
function playable(g,p,i){return whyNot(g,p,i)?[]:targetsFor(g,p,D(g.pl[p].hand[i]))}
function play(g,p,i,t){const P=g.pl[p],id=P.hand[i],d=D(id);if(d.t!=='piege')P.en-=costOf(g,p,id);P.hand.splice(i,1);
 if(P.cmd&&P.cmd.id==='zephine'&&!P.vapT){P.tEl=P.tEl||{};for(const e of els(d))P.tEl[e]=1;if(P.tEl.eau&&P.tEl.feu){P.vapT=1;gainVap(g,p,1)}}
 if(d.t==='creature')summon(g,p,id);
 else if(d.t==='piege'){P.trap=id;log(g,`${P.name} pose un piège face cachée.`)}
 else if(d.t==='enchant'){if(t&&t.k==='e'){const old=P.ench.splice(t.i,1)[0];P.grave.push(old);log(g,`${P.name} sacrifie ${D(old).n}.`)}P.ench.push(id);log(g,`${P.name} pose ${d.n}.`)}
 else if(d.t==='artefact'){P.arts.push({u:g.uid++,id});log(g,`${P.name} pose ${d.n} sur le terrain.`)}
 else if(d.t==='equip'){const[,c]=findC(g,t.u);c.eq.push(id);EQUIP[id](c);log(g,`${P.name} équipe ${D(c.id).n} : ${d.n}.`)}
 else if(d.t==='rituel'){onSpell(g,p);const[,c]=findC(g,t.u);log(g,`${P.name} sacrifie ${D(c.id).n} : ${d.n} !`);removeC(g,p,c,'grave');SPELL[id](g,p,t);P.grave.push(id)}
 else{log(g,`${P.name} lance ${d.n}.`);onSpell(g,p);if(trap(g,1-p,'spell',{id}))log(g,`${d.n} est annulé.`);else SPELL[id](g,p,t);P.grave.push(id)}
 cleanup(g)}

function canAtk(g,p,c){return g.over==null&&g.turn===p&&!c.done&&!c.noAtk&&!c.sick&&atkOf(g,p,c)>0}
// On ne peut attaquer que les créatures adverses non engagées (une créature qui a attaqué reste engagée jusqu'à son prochain tour).
function atkTargets(g,p,c){if(!canAtk(g,p,c))return[];const o=1-p,en=g.pl[o].board.filter(x=>!x.done),gu=en.filter(x=>x.kw.gardien);
 if(gu.length&&!c.kw.vol)return gu.map(x=>({k:'c',u:x.u}));return[{k:'p',p:o},...en.map(x=>({k:'c',u:x.u}))]}
// Attaque en deux temps : déclaration (pièges), puis blocage éventuel et résolution.
function canBlock(g,o,b,c){return !b.done&&!b.blk&&!b.frozen&&(!c.kw.vol||!!b.kw.vol)}
function blockersFor(g,o,c){return g.pl[o].board.filter(b=>canBlock(g,o,b,c))}
function preview(g,p,c,o,d){return{x:Math.max(0,atkOf(g,p,c)+adv(c,d)-d.arm),y:Math.max(0,atkOf(g,o,d)+adv(d,c)-c.arm)}}
function fight(g,p,c,o,d,blocked){const nm=D(c.id).n,a1=atkOf(g,p,c)+adv(c,d)+(c.id==='briseglace'&&(d.frozen||d.noAtk)?2:0),a2=atkOf(g,o,d)+adv(d,c),dh=d.hp,x=hurt(g,o,d,a1),y=hurt(g,p,c,a2);
 if(!blocked&&(c.kw.perce||isDragon(c)&&g.pl[p].board.some(z=>z.id==='chevaucheuse'))&&x>dh&&dh>0){g.pl[o].hp-=x-dh;log(g,`Percée : ${g.pl[o].name} −${x-dh} PV.`)}
 log(g,blocked?`${D(d.id).n} bloque ${nm} : ${y} dégât${y>1?'s':''} infligé${y>1?'s':''}, ${x} reçu${x>1?'s':''}.`:`${nm} attaque ${D(d.id).n} : ${x} dégât${x>1?'s':''} infligé${x>1?'s':''}, ${y} reçu${y>1?'s':''}.`);
 if(c.kw.drain)heal(g,p,x);if(d.kw.drain)heal(g,o,y);if(c.id==='sangsue'&&x>0)wither(g,d,1);if(d.id==='sangsue'&&y>0)wither(g,c,1);if(c.kw.gel&&x>0)d.frozen=true;if(d.kw.gel&&y>0)c.frozen=true}
function declareAttack(g,p,u){const[,c]=findC(g,u);if(!c)return false;c.done=true;const stop=trap(g,1-p,'attack',{c,p});cleanup(g);if(!stop&&c.hp>0&&g.pl[p].board.includes(c)){const P=g.pl[p];if(P.cmd&&P.cmd.id==='sylfe'&&(c.kw.vol||c.kw.celerite))gainChg(g,p,1);if(ONATK[c.id]){ONATK[c.id](g,p,c);cleanup(g)}}return !stop&&g.pl[p].board.includes(c)&&c.hp>0&&g.over==null}
function resolveAttack(g,p,u,t,blk){const[,c]=findC(g,u),o=1-p;if(!c||g.over!=null)return;
 if(t.k==='p'){const b=blk!=null?findC(g,blk)[1]:null;
  if(b&&g.pl[o].board.includes(b)&&canBlock(g,o,b,c)){b.blk=true;fight(g,p,c,o,b,true)}
  else{const n=atkOf(g,p,c);g.pl[o].hp-=n;log(g,`${D(c.id).n} attaque ${g.pl[o].name} : −${n} PV.`);if(c.kw.drain)heal(g,p,n)}}
 else{const[,d]=findC(g,t.u);if(d&&d.kw.riposte){const r=hurt(g,p,c,d.kw.riposte);log(g,`Riposte : ${D(d.id).n} inflige ${r} dégât${r>1?'s':''} à ${D(c.id).n}.`);if(c.hp<=0){cleanup(g);return}}if(d)fight(g,p,c,o,d,false)}
 cleanup(g)}
function attack(g,p,u,t,blk){if(!declareAttack(g,p,u))return;const c=findC(g,u)[1];
 if(blk===undefined)blk=t.k==='p'?botBlock(g,1-p,c,p):null;resolveAttack(g,p,u,t,blk)}
// Choix de blocage d'un bot (sert aussi à prévoir la réaction du joueur en simulation).
function botBlock(g,o,c,p){const B=blockersFor(g,o,c);if(!B.length)return null;const L=g.level,O=g.pl[o],dmg=atkOf(g,p,c);
 if(L==='facile')return Math.random()<.35?B[rnd(B.length)].u:null;
 const danger=dmg>=O.hp?100:(L==='difficile'&&O.hp-dmg<=5?4:0);let best=null,bv=1;
 for(const b of B){const{x,y}=preview(g,p,c,o,b);let v=dmg*.8+danger+(y>=c.hp?cval(g,p,c):0)-(x>=b.hp?cval(g,o,b):0);if(L==='normal')v+=Math.random()*1.5;if(v>bv){bv=v;best=b.u}}
 return best}
// « Attaquer avec tout » : prochaine attaque (le joueur si possible, sinon le Gardien le plus fragile).
function nextAllAttack(g,p){for(const c of g.pl[p].board){const T=atkTargets(g,p,c);if(!T.length)continue;
 const pt=T.find(t=>t.k==='p');if(pt)return{u:c.u,t:pt};return{u:c.u,t:T.reduce((m,t)=>findC(g,t.u)[1].hp<findC(g,m.u)[1].hp?t:m)}}return null}

function cval(g,p,c){const k=c.kw;return atkOf(g,p,c)*1.3+c.hp+(k.gardien?1.5:0)+(k.vol?1.2:0)+c.arm*1.5+(k.drain?1:0)+(k.gel?.8:0)+(k.perce?.8:0)+(k.riposte||0)*.8}
function fuseMats(g,p,f){const d=D(f),P=g.pl[p];if(g.over!=null||g.turn!==p||!P.fusion.includes(f)||d.c>P.en)return null;
 const b=[...P.board].sort((x,y)=>cval(g,p,x)-cval(g,p,y));
 for(const a of b)if(hasEl(D(a.id),d.mat[0]))for(const c of b)if(c!==a&&hasEl(D(c.id),d.mat[1]))return[a,c];return null}
function fuse(g,p,f){const m=fuseMats(g,p,f),P=g.pl[p];P.en-=D(f).c;P.fusion.splice(P.fusion.indexOf(f),1);
 log(g,`${P.name} fusionne ${D(m[0].id).n} et ${D(m[1].id).n} !`);for(const c of m)removeC(g,p,c,'grave');summon(g,p,f,true)}

// ===== Effets à activer =====
const ABIL={
 sculpteur:{c:2,why:(g,p)=>slots(g.pl[p])<MAXZ?'':'Plus de place sur le terrain.',run(g,p){makeToken(g,p,'rempartTok',1)}},
 chaman:{c:1,why:(g,p)=>maxEn(g.pl[p])>=4?'':'Il te faut au moins 4 cartes en énergie.',run(g,p){draw(g,p);log(g,`${g.pl[p].name} active le Chaman : pioche 1 carte.`)}},
 forge:{c:2,tg:'ownC',run(g,p,t){const[,c]=findC(g,t.u);c.atk++;log(g,`Forge des éclats : ${D(c.id).n} gagne +1 ATK.`)}},
 puits:{c:0,tg:'ink',why:(g,p)=>maxEn(g.pl[p])>=4?'':'Il te faut au moins 4 cartes en énergie.',run(g,p,t){const P=g.pl[p],id=P.ink.splice(t.i,1)[0];if(P.hand.length<10)P.hand.push(id);else P.grave.push(id);P.en=Math.min(P.en,maxEn(P));log(g,`${P.name} reprend une carte de sa zone Énergie.`)}},
 pyra:{c:0,why:(g,p)=>g.pl[p].board.filter(isDragon).length>=3?'':'Il te faut au moins 3 Dragons.',run(g,p){g.pl[1-p].hp-=1;log(g,`Ordre de Pyra : ${g.pl[1-p].name} −1 PV.`)}},
 vaelis:{c:0,why:(g,p)=>g.pl[1-p].board.some(c=>c.frozen||c.noAtk)?'':'Aucune créature adverse gelée.',run(g,p){draw(g,p);log(g,`Ordre de Vaëlis : ${g.pl[p].name} pioche 1 carte.`)}},
 sorciere:{c:1,tg:'enemyC',run(g,p,t){const[,c]=findC(g,t.u);c.frozen=true;log(g,`La Sorcière gèle ${D(c.id).n}.`)}},
 borak:{c:0,why:(g,p)=>g.pl[1-p].hand.length>=6?'':'L\'adversaire a moins de 6 cartes en main.',run(g,p){discard(g,1-p,1);if(0)log(g,'Ordre de Borak : tes créatures récupèrent 1 PV.')}},
 sylfe:{c:0,run(g,p){gainChg(g,p,1)}},
 zephine:{c:0,run(g,p){gainVap(g,p,1)}},
 source:{c:0,v:2,run(g,p){draw(g,p);log(g,`${g.pl[p].name} retire 2 Vapeur : pioche 1 carte.`)}},
 forgeron:{c:0,v:2,tg:'ownC',run(g,p,t){const[,c]=findC(g,t.u);mark(c,1);log(g,`${D(c.id).n} reçoit un marqueur +1/+1.`)}},
 morvak:{c:0,why:(g,p)=>g.pl[p].deck.length>5?'':'Ton deck est presque vide.',run(g,p){mill(g,p,1)}},
 machine:{c:0,v:3,run(g,p){g.pl[1-p].hp-=2;log(g,`Machine à vapeur : ${g.pl[1-p].name} −2 PV.`)}},
 piston:{c:0,v:2,tg:'ownC',run(g,p,t){const[,c]=findC(g,t.u);mark(c,1);log(g,`Piston : ${D(c.id).n} reçoit un marqueur +1/+1.`)}},
 ilyra:{c:0,run(g,p){g.pl[1-p].hp-=1;if((g.pl[p].spT||0)>0)draw(g,p);log(g,`Ordre d'Ilyra : ${g.pl[1-p].name} −1 PV.`)}},
 turbine:{c:0,v:1,why:(g,p)=>g.pl[1-p].board.length?'':'Aucune créature adverse.',run(g,p){const e=g.pl[1-p].board;const d=e[rnd(e.length)];hurt(g,1-p,d,1);log(g,`Turbine : 1 dégât à ${D(d.id).n}.`)}},
 sage:{c:1,why:(g,p)=>g.pl[1-p].board.some(c=>c.frozen||c.noAtk)?'':'Aucune créature adverse gelée.',run(g,p){draw(g,p)}},
 bobine:{c:0,ch:2,run(g,p){g.pl[1-p].hp-=2;log(g,`Bobine d'orage : ${g.pl[1-p].name} −2 PV.`)}},
 pretresseOs:{c:2,why:(g,p)=>g.pl[p].grave.length>=8?'':'Il faut 8 cartes dans ton cimetière.',run(g,p){makeToken(g,p,'loupTok',1)}},
 cercle:{c:0,tg:'ownC',run(g,p,t){const[,c]=findC(g,t.u);log(g,`${g.pl[p].name} sacrifie ${D(c.id).n} au Cercle : −3 PV pour ${g.pl[1-p].name}.`);removeC(g,p,c,'grave');g.pl[1-p].hp-=3}}
};
function abilSources(g,p){const P=g.pl[p],S=[];if(P.cmd&&P.cmd.at==='zone')S.push({k:'cmd',id:P.cmd.id});for(const c of P.board)if(ABIL[c.id]&&!D(c.id).cmd)S.push({k:'c'+c.u,id:c.id});
 for(const a of P.arts)if(ABIL[a.id])S.push({k:'a'+a.u,id:a.id});P.ench.forEach((id,i)=>{if(ABIL[id])S.push({k:'e'+i,id})});return S}
function abilId(g,p,k){const s=abilSources(g,p).find(x=>x.k===k);return s?s.id:null}
function abilTargets(g,p,k){const A=ABIL[abilId(g,p,k)],P=g.pl[p];if(A.tg==='ownC')return P.board.map(c=>({k:'c',u:c.u}));if(A.tg==='enemyC')return g.pl[1-p].board.filter(c=>!c.frozen).map(c=>({k:'c',u:c.u}));
 if(A.tg==='ink'){const seen=new Set(),T=[];P.ink.forEach((id,i)=>{if(!seen.has(id)){seen.add(id);T.push({k:'i',i})}});return T}return[null]}
function abilWhy(g,p,k){const id=abilId(g,p,k),P=g.pl[p];if(!id)return'Effet introuvable';const A=ABIL[id];
 if(g.over!=null||g.turn!==p)return'Seulement pendant ton tour.';if((P.used||[]).includes(k))return'Déjà activé ce tour-ci.';
 if(A.c>P.en)return'Pas assez d\'énergie.';if(A.v&&(P.vap||0)<A.v)return`Il te faut ${A.v} Vapeur.`;if(A.ch&&(P.chg||0)<A.ch)return`Il te faut ${A.ch} Charge.`;const w=A.why?A.why(g,p):'';if(w)return w;if(!abilTargets(g,p,k).length)return A.tg==='ownC'?'Il te faut une créature.':'Aucune cible possible.';return''}
function activate(g,p,k,t){const id=abilId(g,p,k),A=ABIL[id],P=g.pl[p];P.en-=A.c;if(A.v)P.vap-=A.v;if(A.ch)P.chg-=A.ch;(P.used=P.used||[]).push(k);A.run(g,p,t);cleanup(g)}

const WAKE={pyra:(g,p)=>g.pl[p].board.filter(isDragon).length>=2,vaelis:(g,p)=>maxEn(g.pl[p])>=6,borak:(g,p)=>g.pl[1-p].hand.length<=2,sylfe:(g,p)=>(g.pl[p].chg||0)>=4,zephine:(g,p)=>(g.pl[p].vap||0)>=4,morvak:(g,p)=>g.pl[p].grave.length>=10,ilyra:(g,p)=>g.pl[p].grave.filter(id=>['ephemere','rituel'].includes(D(id).t)).length>=5};
function wakeWhy(g,p){const P=g.pl[p],C=P.cmd;if(!C)return'Pas de commandant.';if(C.at!=='zone')return'Il est déjà sur le terrain.';if(g.over!=null||g.turn!==p)return'Seulement pendant ton tour.';
 if((P.used||[]).includes('cmd'))return'Il est engagé : tu as déjà utilisé son Ordre ce tour-ci.';if(C.tired)return`Il se remet de sa défaite : encore ${C.tired} tour${C.tired>1?'s':''} avant de pouvoir s'éveiller.`;
 if(slots(P)>=MAXZ)return'Plus de place sur le terrain.';if(!WAKE[C.id](g,p))return'Condition d\'éveil pas encore remplie : '+D(C.id).wk;return''}
function wake(g,p){const P=g.pl[p];P.cmd.at='field';(P.used=P.used||[]).push('cmd');log(g,`${P.name} éveille son commandant !`);summon(g,p,P.cmd.id)}
function startTurn(g,p){g.turn=p;g.turnNo++;const P=g.pl[p];P.inked=false;P.en=maxEn(P);if(g.turnNo>1)draw(g,p);if(g.over!=null)return;
 for(const c of P.board){c.sick=false;c.done=false;c.noAtk=c.frozen;c.frozen=false}
 for(const Q of g.pl)for(const c of Q.board)c.blk=false;
 P.used=[];if(P.cmd&&P.cmd.tired)P.cmd.tired--;P.tEl={};P.vapT=0;P.spT=0;
 for(const id of [...P.ench,...P.arts.map(a=>a.id)])if(START[id])START[id](g,p);
 for(const c of [...P.board])if(START[c.id]&&c.hp>0)START[c.id](g,p,c);cleanup(g)}
function canInk(g,p){const P=g.pl[p];return g.over==null&&g.turn===p&&!P.inked&&P.hand.length>0}
function inkCard(g,p,i){const P=g.pl[p],id=P.hand.splice(i,1)[0];P.ink.push(id);P.inked=true;P.en++;log(g,`${P.name} pose une carte en énergie (${maxEn(P)}).`)}
function pickInk(g,p){const P=g.pl[p],m=maxEn(P);let best=0,bv=Infinity;P.hand.forEach((id,i)=>{const d=D(id);let v=Math.random()*.5;
  if(P.hand.filter(x=>x===id).length>1)v-=1.5;if(d.c>m+3)v-=1;if(m>=5&&d.c<=1)v-=1.5;if(d.t==='piege'&&P.trap)v-=1;if(d.t==='enchant'&&P.ench.length>=2)v-=.8;if(d.t==='creature'&&d.c<=m+1)v+=1;
  if(v<bv){bv=v;best=i}});return best}
function endTurn(g){if(g.over==null)startTurn(g,1-g.turn)}

// ===== Bots =====
function evalS(g,p,hard){if(g.over!=null)return g.over===p?1e6:-1e6;const M=g.pl[p],O=g.pl[1-p];
 let s=(M.hp-O.hp)*1.1;
 s+=M.board.reduce((a,c)=>a+cval(g,p,c),0)-O.board.reduce((a,c)=>a+cval(g,1-p,c),0)*1.1;
 s+=M.hand.length*.7-O.hand.length*.3;
 const supV=P=>P.ench.length*3.2+P.arts.length*3.2+(P.trap?2.2:0)+P.ink.length*1.5;s+=supV(M)-supV(O);
 s+=O.board.filter(c=>c.frozen).length*1.2;if(M.trap&&costOf(g,p,M.trap)<=M.en)s+=1.5;s+=((M.vap||0)-(O.vap||0))*.6+((M.chg||0)-(O.chg||0))*.6;
 if(hard){const guard=M.board.some(c=>c.kw.gardien);const threat=O.board.reduce((a,c)=>a+(c.frozen||(guard&&!c.kw.vol)?0:atkOf(g,1-p,c)),0);
  if(threat>=M.hp)s-=60;else s-=threat*.4;
  const mine=M.board.reduce((a,c)=>a+(c.frozen?0:atkOf(g,p,c)),0);if(mine>=O.hp&&!O.board.some(c=>c.kw.gardien))s+=25}
 return s}
function actions(g,p){const P=g.pl[p],A=[],seen=new Set();
 P.hand.forEach((id,i)=>{if(seen.has(id))return;seen.add(id);for(const t of playable(g,p,i))A.push({t:'play',i,tg:t})});
 for(const c of P.board)for(const t of atkTargets(g,p,c))A.push({t:'atk',u:c.u,tg:t});
 for(const f of P.fusion)if(fuseMats(g,p,f))A.push({t:'fuse',f});
 for(const s of abilSources(g,p))if(!abilWhy(g,p,s.k))for(const t of abilTargets(g,p,s.k))A.push({t:'abil',k:s.k,tg:t});if(!wakeWhy(g,p))A.push({t:'wake'});return A}
function act(g,p,a){if(a.t==='ink')inkCard(g,p,a.i);else if(a.t==='play')play(g,p,a.i,a.tg);else if(a.t==='atk')attack(g,p,a.u,a.tg);else if(a.t==='abil')activate(g,p,a.k,a.tg);else if(a.t==='wake')wake(g,p);else fuse(g,p,a.f)}
function simul(g,p,a){const s=structuredClone({...g,log:[]});s.sim=true;s.pl[1-p].trap=null;act(s,p,a);return s}
// Éphémère lancé par un bot pendant le tour adverse (quand on l'attaque, ou à la fin du tour adverse).
function botResponse(g,p,ctx){if(g.over!=null||g.turn===p)return null;const P=g.pl[p],A=[],seen=new Set();
 P.hand.forEach((id,i)=>{if(D(id).t!=='ephemere'||seen.has(id))return;seen.add(id);for(const t of playable(g,p,i))A.push({t:'play',i,tg:t})});
 if(!A.length)return null;if(g.level==='facile')return Math.random()<.25?A[rnd(A.length)]:null;
 const hard=g.level==='difficile',base=evalS(g,p,hard);let best=null,bs=-Infinity;
 for(const a of A){let v=evalS(simul(g,p,a),p,hard);if(!hard)v+=Math.random()*2;if(v>bs){bs=v;best=a}}
 return bs>base+(ctx==='end'?.8:1.5)?best:null}
function choose(g,p){const P=g.pl[p],L=g.level;if(canInk(g,p)&&(maxEn(P)<7||P.hand.length>=4))return{t:'ink',i:L==='facile'?rnd(P.hand.length):pickInk(g,p)};const A=actions(g,p);if(!A.length)return null;
 if(L==='facile'){if(Math.random()<.15)return null;const pl=A.filter(a=>a.t!=='atk'),pool=pl.length&&Math.random()<.6?pl:A;return pool[rnd(pool.length)]}
 const hard=L==='difficile',base=evalS(g,p,hard);let best=null,bs=-Infinity;
 for(const a of A){const s=simul(g,p,a);let v=evalS(s,p,hard);
  if(hard&&s.over==null)for(const b of actions(s,p))v=Math.max(v,evalS(simul(s,p,b),p,hard));
  if(!hard)v+=Math.random()*8;if(v>bs){bs=v;best=a}}
 return bs>base+.3?best:null}
