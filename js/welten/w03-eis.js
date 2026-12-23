/* BuddelKING - world 3 "Eishöhle": ice floor (i) and the magnet (N). No enemies.
   Ice cells are empty floor: the player slides on until something stops him (rock, earth, gem, boulder, chest).
   Gems and boulders still fall, so gems on ice always rest on rock, earth or a pillar. */
BK.welt({
    id: 'eis', nr: 3, name: 'Eishöhle', thema: 'eis',
    level: [
        {
            name: 'Rutschpartie', brauche: 4,
            tipp: 'Auf dem Eis rutschst du, bis etwas im Weg ist. Huiii!',
            karte: [
                '################',
                '#P*.iiiiiiii*..#',
                '##############.#',
                '#..*iiiiiiiii..#',
                '#.##############',
                '#..iiiiiiiii*..#',
                '##############.#',
                '#..E*iiiTiii*..#',
                '################'
            ]
        },
        {
            name: 'Stopp am Stein', brauche: 4,
            tipp: 'Ein Stein bremst dich auf dem Eis. Rutsch hin und hol den Kristall darunter!',
            karte: [
                '#################',
                '#P..iiiiiiiiO#T##',
                '###########*##.##',
                '##Oiiiiiiii..#*##',
                '###*##########.##',
                '###.iiiiiiiii*.##',
                '##############.##',
                '#...E*iiiiii*..##',
                '#################'
            ]
        },
        {
            name: 'Eislaufbahn', brauche: 6,
            tipp: 'Die Kristalle liegen am Rand der Eisbahn. Rutsch hin und her!',
            karte: [
                '######################',
                '#P...................#',
                '###.##################',
                '###iiiiii*iiiiiiiii*##',
                '###iiiiii#iiiiiiiii###',
                '##*iiiiiiiiiii*iiii###',
                '###iiiiiiiiiii.iiii###',
                '###iiiiiiiiiiiiiiii###',
                '##Tii*iiii#i*iiii*i###',
                '##################.###',
                '#    E     *         #',
                '######################'
            ]
        },
        {
            name: 'Plumps ins Loch', brauche: 4,
            tipp: 'Schubs den Stein ins Loch. Unten auf dem Eis wird er deine Bremse!',
            karte: [
                '########################',
                '#......*....... O.*...P#',
                '#.############# ########',
                '#.############# ########',
                '#*############# ########',
                '#.############# ########',
                '#.############# ########',
                '#.iiiiiiiiiiiiii########',
                '##############.#########',
                '#########.*.......*.####',
                '#########T...*...E..####',
                '########################'
            ]
        },
        {
            name: 'Eisstock-Schieben', brauche: 4,
            tipp: 'Schubs den Stein aufs Eis. Er saust weit weg und bremst dich später!',
            karte: [
                '####################',
                '#P.Oiiiiiiiiiiii####',
                '##############*#####',
                '###T##########.#####',
                '##iiiiiiiiiiiO.#####',
                '###*################',
                '###.################',
                '#...iii*iii*iii*i*E#',
                '####################'
            ]
        },
        {
            name: 'Magnetzauber', brauche: 6,
            tipp: 'Nimm den Magneten! Er zieht Kristalle durch die Wand zu dir.',
            karte: [
                '########################',
                '#P.......*.........*...#',
                '#.######################',
                '#N####*#######*#####*###',
                '#.######################',
                '#.iiiiiiiiiiiiiiiiiiii.#',
                '######################.#',
                '##########*######*####N#',
                '######################.#',
                '#....E..T*......*......#',
                '########################'
            ]
        },
        {
            name: 'Steine-Bremse', brauche: 4,
            tipp: 'Zwei Steine, zwei Löcher! Schubs sie hinein. Unten auf dem Eis bremsen sie dich.',
            karte: [
                '########################',
                '########################',
                '#P   *     O     *     #',
                '############ ######### #',
                '############iiiiiiiii* #',
                '#############.##########',
                '#   *    O    ##########',
                '# ###### ###############',
                '# iiiiiii###############',
                '#######*################',
                '#######.################',
                '#..E.*.........*......T#',
                '########################'
            ]
        },
        {
            name: 'Säulenhalle', brauche: 6,
            tipp: 'Die Eissäulen halten dich an. Rutsch geschickt von Säule zu Säule!',
            karte: [
                '##########################',
                '#P.......................#',
                '#.iiiiiiiiiiiiiiiiiiiiii.#',
                '#.iiiiiiiiiiii#iii*iiiii.#',
                '#.iiii*ii*iiiiiiii#iiiii.#',
                '#.iiii#ii#iiiiiiiiiiiiii.#',
                '#.i*iiiiiiiiiiiiiiiiTiii.#',
                '#.i#iiiiiiii*iiiiiii#iii.#',
                '#.iiiiiiiiii#iiiiiiiiiii.#',
                '#.iiiiiiiiiiiiiiiiiiiiii.#',
                '#.ii*iiiiOiiiii*iiOii*ii.#',
                '#....E...................#',
                '##########################'
            ]
        },
        {
            name: 'Gletscherspalte', brauche: 9,
            tipp: 'Steine, Eis und ein Magnet! Nimm den Magneten und rutsch den Eisschacht hoch.',
            karte: [
                '##############################',
                '#P   O    O ###.             #',
                '#    .    . ###i### iiiiiiii #',
                '#  * * .*.* ###i### iiiiiiii #',
                '# ###########*#i### ii*iiiii #',
                '# #############i#*# ii#iiiii #',
                '# #############i### iiiiiiii #',
                '# #############i### iiiii*ii #',
                '# Oiiiiiiiii#*#i### iiiii#ii #',
                '##########T####i### iiiiiiii #',
                '##########* ###i#*# i*iiii*i #',
                '###########   Ni###         E#',
                '##############################'
            ]
        },
        {
            name: 'Palast des Eiskönigs', brauche: 16,
            tipp: 'Der große Eispalast! Eisbahn, Magnet und Steine. Nimm dir Zeit, der Schatz wartet.',
            karte: [
                '####################################',
                '#P  O   O  #            ############',
                '#   .   .    iiiiiiiiii ####*###*###',
                '#   *   *  # ii*iiiii*i ############',
                '# * . * . *# ii#iiiii#i  Niiiiiiii.#',
                '# ########## iiiiii*iii ##########.#',
                '# ########## i*iiii#ii* ##*###*###.#',
                '# ##########            ##########.#',
                '#.################################.#',
                '#                                  #',
                '#                 #                #',
                '#  * # O #*  *    #  *  *   *    * #',
                '#.#### ########## ################.#',
                '#.iiiiiiiiiiiiii. ##iiiiiiiiiiiiiO.#',
                '#####*##########. ###T##############',
                '#####*##########. ##################',
                '################...E################',
                '####################################'
            ]
        }
    ]
});
