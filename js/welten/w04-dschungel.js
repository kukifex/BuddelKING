/* BuddelKING - world 4 "Dschungel": enemies (k Käfer, f Flitzer), brick walls (=) and the drill (D).
   Every enemy lives in its own closed brick pen and starts on the top side, so a Käfer circles counter-clockwise and
   a Flitzer clockwise and never climbs into the drop shafts above the top corners or the pits below the bottom
   corners. A boulder dropped down a shaft squashes an enemy anywhere in that side column (9 gems); a miss falls
   into the pit and changes nothing. Squashing is a bonus: brauche never needs it. Generated, then hand-checked. */
BK.welt({
    id: 'dschungel', nr: 4, name: 'Dschungel', thema: 'dschungel',
    level: [
        {
            name: 'Achtung, Käfer!', brauche: 4,
            tipp: 'Ein Käfer! Nicht anfassen. Lass einen Stein auf ihn plumpsen, dann wird er zu Kristallen!',
            karte: [
                '####################',
                '#P    *        *   #',
                '#......   O   O.   #',
                '#.....    .   .    #',
                '#.....  #= === =#  #',
                '#..*..  #=  k  =#  #',
                '#.....  #= === =#* #',
                '#.....  #=     =#. #',
                '#.T...  #= === =#  #',
                '#.....  #=======#E #',
                '#    *  ########*  #',
                '####################'
            ]
        },
        {
            name: 'Plumps auf den Käfer', brauche: 6,
            tipp: 'Schubs einen Stein ins Loch, wenn der Käfer darunter krabbelt. Plumps!',
            karte: [
                '########################',
                '#P   *       *      *  #',
                '#    .       .      .  #',
                '#  # O   O #   O       #',
                '# #= ##### =# .*.      #',
                '# #=   k   =#  .   *   #',
                '# #= ===== =# E    .   #',
                '# #=       =#    O     #',
                '# #= ===== =#   .*.    #',
                '# #=========#    .     #',
                '# ###########  T       #',
                '# *                 *  #',
                '########################'
            ]
        },
        {
            name: 'Der Bohrer', brauche: 10,
            tipp: 'Mauern sind hart. Mit dem Bohrer kommst du dreimal durch eine Mauer!',
            karte: [
                '######################',
                '#P.D       =====     #',
                '#..........=*T*=.....#',
                '#..*.......=***=..*..#',
                '#..........=====.....#',
                '#....O..........O....#',
                '#....*..........*....#',
                '#.....=======........#',
                '#.....=*.*.*=....E...#',
                '#.....=======........#',
                '#  *              *  #',
                '######################'
            ]
        },
        {
            name: 'Zwei Krabbelkäfer', brauche: 5,
            tipp: 'Zwei Käfer! Für jeden gibt es Steine. Warte, bis der Käfer genau darunter ist.',
            karte: [
                '############################',
                '#P         *        *  === #',
                '#          . D      .  =T= #',
                '#   O   O    .      .  === #',
                '#   .   .    .   # O O #   #',
                '# #= === =#  .  #= ### =# *#',
                '# #=  k  =#  .  #=  k  =# .#',
                '# #= === =#  .  #= === =#  #',
                '# #=     =#  *  #=     =# *#',
                '# #= === =#  .  #= === =# .#',
                '# #=======#  .  #=======#  #',
                '# #########  .  #########  #',
                '# *      *   E             #',
                '############################'
            ]
        },
        {
            name: 'Steine rollen', brauche: 7,
            tipp: 'Steine rollen von Mauern runter! Grab neben dem Stein, geh zurück, und er rollt los.',
            karte: [
                '##########################',
                '#P    *             *    #',
                '#  D  .             .   E#',
                '#                        #',
                '#       *   O.   .O      #',
                '#       .  == === ==     #',
                '#          #= === =#   * #',
                '#          #=  k  =#   . #',
                '#          #= === =#     #',
                '# =====    #=     =#==== #',
                '# =*T*=    #= === =#=**= #',
                '# =====    #=======#==== #',
                '#        * #########  *  #',
                '##########################'
            ]
        },
        {
            name: 'Der Flitzer', brauche: 5,
            tipp: 'Der Flitzer läuft andersherum als der Käfer. Auch ihn kannst du mit einem Stein erwischen!',
            karte: [
                '##########################',
                '#P          *          * #',
                '#    O   O  .     .    . #',
                '#    .   .     # O O #   #',
                '#  #= === =#  #= ### =#  #',
                '#  #=  f  =#  #=  k  =#  #',
                '# *#= === =#* #= === =#  #',
                '# .#=     =#. #=     =#* #',
                '#  #= === =#  #= === =#. #',
                '#  #=======#  #=======#  #',
                '#  #########  #########  #',
                '#  *        E       *   T#',
                '##########################'
            ]
        },
        {
            name: 'Langer Käfergang', brauche: 6,
            tipp: 'Ein ganz langer Käfergang! Lass den Stein fallen, wenn der Käfer an der Ecke runterkrabbelt.',
            karte: [
                '############################',
                '#P       *      D          #',
                '#        .                *#',
                '#  O         O       .    .#',
                '#  .         .    # O O #  #',
                '##= ========= =# #= ### =# #',
                '##=     k     =# #=  f  =# #',
                '##= ========= =# #= === =# #',
                '##=           =#*#=     =#*#',
                '##= ========= =#.#= === =#.#',
                '##=============# #=======# #',
                '##=====######### ######### #',
                '# =*T*=   *     *         E#',
                '############################'
            ]
        },
        {
            name: 'Magie im Dschungel', brauche: 6,
            tipp: 'Nimm den Magneten und lauf schnell durch den Gang. Die Kristalle fliegen aus den Mauern zu dir!',
            karte: [
                '##############################',
                '#P N                         #',
                '#....===...===...===...===...#',
                '#....=*=...=*=...=*=...=*=...#',
                '#....===...===...===...===...#',
                '# *          ..             D#',
                '# . O   O    ..E     .      .#',
                '#   .   .    ..   # O O #   .#',
                '# #= === =#  ..  #= ### =# *.#',
                '# #=  k  =#  *.  #=  f  =# ..#',
                '# #= === =#  ..  #= === =#  .#',
                '# #=     =#  ..  #=     =#===#',
                '# #= === =#  .*  #= === =#=T=#',
                '# #=======#   .  #=======#===#',
                '##############################'
            ]
        },
        {
            name: 'Dschungelfluss', brauche: 6,
            tipp: 'Drei Käferhöhlen! Fallen, schubsen oder rollen lassen: Du weißt jetzt, wie es geht.',
            karte: [
                '################################',
                '#P                        =====#',
                '#.....*.....*.......*.....=*T*=#',
                '#...............D.........=====#',
                '#               E              #',
                '#   O   O       .      O.   .O #',
                '#   .   .    # O O #  == === ==#',
                '# #= === =# #= ### =# #= === =##',
                '# #=  k  =# #=  f  =# #=  k  =##',
                '# #= === =# #= === =# #= === =##',
                '# #=     =# #=     =# #=     =##',
                '# #= === =# #= === =# #= === =##',
                '# #=======# #=======# #=======##',
                '# ######### ######### ##########',
                '# *       *           *       *#',
                '################################'
            ]
        },
        {
            name: 'Der Dschungeltempel', brauche: 8,
            tipp: 'Der alte Tempel! Ganz oben liegt der Schatz. Bohr dich Stockwerk für Stockwerk hinauf.',
            karte: [
                '##################################',
                '#P           *           *       #',
                '#            .      E    .       #',
                '#             ======             #',
                '#             =*T*.=           * #',
                '#           ==========         . #',
                '# D         =..*..*..=           #',
                '#         ==============         #',
                '#         =...*..D.*...=         #',
                '#    O   O==============  .      #',
                '#    .   .             # O O #   #',
                '#  #= === =#          #= ### =#  #',
                '#  #=  k  =#          #=  f  =#  #',
                '#  #= === =#          #= === =#  #',
                '# *#=     =#    *     #=     =#* #',
                '# .#= === =#    .     #= === =#. #',
                '#  #=======#          #=======#  #',
                '##################################'
            ]
        }
    ]
});
