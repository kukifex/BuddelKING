/* BuddelKING - world 9 "Weltraum": levels. New here: time stop Z. Portals between planets, dark nebulae, moon bubbles.
   Empty tunnels (' ') are "open space": the main routes, so the child sees the way and the checker's search stays small. */
BK.welt({
    id: 'weltall', nr: 9, name: 'Weltraum', thema: 'weltall',
    level: [
        {
            // aha: the clock freezes everything - the gems float over the lava until time runs again
            name: 'Die Zauber-Uhr', brauche: 11,
            tipp: 'Geh zuerst zur Uhr! Dann bleibt alles in der Luft stehen. Schnell die schwebenden Kristalle holen!',
            karte: [
                '##########################',
                '#PZ  *  *  *  *   #.....T#',
                '###               #.O..O.#',
                '#..   O     O     #.*..*.#',
                '#..               .......#',
                '#..%%%%%%%%%%%%%%%#......#',
                '#..###############.......#',
                '#..*..O..*...O..*..O...*.#',
                '#.....*......*.....*.....#',
                '#..*..........E.......*..#',
                '#........................#',
                '##########################'
            ]
        },
        {
            // aha: four planets and a moon, linked only by portals
            name: 'Portal-Planeten', brauche: 22,
            tipp: 'Jeder Planet hat ein Portal. Lauf hinein und du kommst auf einem anderen Planeten raus!',
            karte: [
                '################################',
                '#P  *  O ############## O  *  *#',
                '#  O. *. ############## .* . O.#',
                '# *.  .* 1############1 *. O*. #',
                '# .*  O. ######4###########*.  #',
                '# *.  .*####      ###  *   .  ##',
                '####4##### *  T ##########2#####',
                '############*  O  ##############',
                '#####2######.* *  ##############',
                '#    * O  ############ *  O  * #',
                '# O  * . *3##########3 . *.  O #',
                '# *  O  *.############  *.  *. #',
                '# .  *  . ############        E#',
                '################################'
            ]
        },
        {
            // aha: a moon bubble holds up a boulder - push the bubble away and the boulder cools the lava
            name: 'Mondblasen', brauche: 26,
            tipp: 'Schubs die Mondblase zur Seite. Dann plumpst der Stein in die Lava und der Weg ist frei!',
            karte: [
                '############################',
                '#P  *  # ^  ^ #  *   # *  T#',
                '# O .O #      # O. O # O * #',
                '# *  * # *  * # *  * # .*. #',
                '# .  . # .  . # .  . #  .  #',
                '#  O   # *  O #* O  *# * O #',
                '#  * * # O  * #. *  .# . * #',
                '#  . .#O#.* .#O# .  #O#  . #',
                '#*     ^  .   ^   *  ^     #',
                '#  *   %  *  *%*   E %*    #',
                '# *. O # *. *.#.* O  #.*   #',
                '# . *. # . O. # . .* # . * #',
                '############################'
            ]
        },
        {
            // aha: the clock stops the circling ufos, so you can slip into their gem islands
            name: 'Ufo-Karussell', brauche: 20,
            tipp: 'Die Ufos fliegen im Kreis. Nimm eine Uhr, dann bleiben sie stehen. Aber nicht anfassen!',
            karte: [
                '##############################',
                '#P.......O....*....O.........#',
                '#........*.........*.........#',
                '#..f    ......O.......    f..#',
                '#Z. *O* ......*....... *.* ..#',
                '#.. *.* .....O........ .*. ..#',
                '#..     .*........Z...     ..#',
                '#.*...O.....    k.....*....O.#',
                '#...*....... *O* ..O.....*..Z#',
                '#.O......... *.* ..*.........#',
                '#.*.........     .......*....#',
                '#...*.....................*.T#',
                '#.........E..........*.......#',
                '##############################'
            ]
        },
        {
            // aha: dark side of the moon - find the lantern, then hop through the crater portals
            name: 'Dunkle Mondseite', brauche: 23, dunkel: true,
            tipp: 'Hier ist es dunkel. Hol dir zuerst die Laterne! Die Portale bringen dich zu anderen Kratern.',
            karte: [
                '##############################',
                '#P   *    # *      #   T     #',
                '# O  LO   # O  *             #',
                '# *   *   # . O.*  # O  *    #',
                '# . O .   #   . 1  # *  .O   #',
                '#  *. *        *   # .  2.*  #',
                '#  .  .* # O   .* ## O    *  #',
                '#    O . # . *  O ## *  * .  #',
                '########################### ##',
                '#  O    *     O       *      #',
                '#  *    .     *    O  . O    #',
                '#  . *   O    .    *    .*   #',
                '#   2.   *     O   . * 1 .   #',
                '# *     *.    E.     .*      #',
                '#                            #',
                '##############################'
            ]
        },
        {
            // aha: each shaft hides shooting-star gems under a boulder - keep running or freeze time
            name: 'Sternschnuppen', brauche: 23,
            tipp: 'In den Schächten warten Kristalle. Oben liegt ein Stein: lauf schnell wieder runter – oder nimm die Uhr!',
            karte: [
                '################################',
                '#P   #####################     #',
                '# Z  #O##O##O##O##O##O##O# O   #',
                '#    #*##*##*##*##*##*##*# *  T#',
                '# O  #*##*##*##*##*##*##*# . * #',
                '# *  #.##.##.##.##.##.##.#  O. #',
                '# .  # ## ## ## ## ## ## #  * Z#',
                '#                           .  #',
                '# *                         *  #',
                '# .O *  *  *  O  *  *  O  * .  #',
                '# *. .  . *.  .  .* .  .  *  E #',
                '################################'
            ]
        },
        {
            // aha: a boulder pushed onto the ice slides on its own - and drops through the hole into the lava
            name: 'Kometen-Eisbahn', brauche: 23,
            tipp: 'Auf dem Eis rutschst du bis zum nächsten Halt. Schieb den Stein aufs Eis – plumps, die Lava ist weg!',
            karte: [
                '##############################',
                '#P *    ii*iiiii*iiii   *    #',
                '# O#   ############### O#    #',
                '# *  O  iiiii*iiiiiii  *  *  #',
                '# #  . ############### #O #* #',
                '# V    Oiiiiiiiiiiii #  *  # #',
                '#  *   ############# # O# *  #',
                '## #################%#### ####',
                '# *  O   *   *   #***# O   * #',
                '# #* .  *#   #   #*T*# *   * #',
                '#  #  * #        ##### # E # #',
                '#  *  # O       *  .    *    #',
                '##############################'
            ]
        },
        {
            // aha: keys open the airlocks, a boulder on the fuel crate blasts the vault open
            name: 'Raumstation', brauche: 28,
            tipp: 'Schlüssel öffnen die Schleusen. Ein Stein auf der Kiste macht BUMM – und der Bohrer bohrt durch Mauern!',
            karte: [
                '##################################',
                '#P  *      # *   O    #  *  O    #',
                '# O #O  *  # # * .====# O#  .*   #',
                '# *  *     # O # X=u*=# . *  *   #',
                '# # r#     # .    ====#   #  #   #',
                '#          R          U       1  #',
                '#  *  O  * # O  *   * # *  *   O #',
                '##################################',
                '#  *    O  # *  O  *  # O  *   O #',
                '# O# *  .  # # *.  #  # .*   * . #',
                '# *  1     =#O #    * Y *#   # * #',
                '# #       D=y**  O  # # # *  O # #',
                '# *   O  * ##*#  .  * # * #  .*  #',
                '# # * .  # # #      #E# #       T#',
                '##################################'
            ]
        },
        {
            // aha: the magnet pulls star dust even out of solid rock
            name: 'Sternennebel', brauche: 27, dunkel: true,
            tipp: 'Im Nebel ist es dunkel – nimm die Laterne. Der Magnet holt Kristalle sogar aus dem Felsen!',
            karte: [
                '####################################',
                '#P L     *      O     *      O    *#',
                '#   N  #### * . . .   . O    .    .#',
                '# *    #**# . ^   ^   ^ .*     *   #',
                '# .    ####              .O    *   #',
                '# O                       . *  .   #',
                '# *            * * * *      .      #',
                '# .            . . . .   ######    #',
                '#  *              *      #****#    #',
                '#                      N ######    #',
                '##### ######### ################ ###',
                '# *          *        *      *    E#',
                '# . ####  N  .  *     .##### . O   #',
                '#   #**#        .      #***#   .   #',
                '#   ####     O         #####   *   #',
                '# *          *          *    T .   #',
                '# .    O     .   *      .          #',
                '####################################'
            ]
        },
        {
            // finale of space: portals everywhere, caged ufos for bombs, a frozen ufo ring
            name: 'Galaxie-Rundflug', brauche: 42,
            tipp: 'Flieg durch alle Portale! Lass die Steine auf die Kisten fallen – dann werden die gefangenen Ufos zu Kristallen!',
            karte: [
                '########################################',
                '#P   *   O  ##  *   O   * ## *  *  * * #',
                '# O  # * .  ## O# * .   #    #  #  # # #',
                '# *  O #   *## . *# O     ##   *  *    #',
                '# #  .     ##3  *#  .     ##   #  #  O #',
                '#                         ## *       . #',
                '# *   *   * ## *  *      *## #  * *  * #',
                '####### #########################2######',
                '####### ###########2####################',
                '# ^ .*  ^  T## *  O  O  * ##  *  *  *  #',
                '#   ^#  *   ## #  .  .  # ##  #  #  #  #',
                '# *  O      3#   #X  X#   ## *  *  *  *#',
                '# # *.   *  ##  =f#  #f=  ## #  #  #  ##',
                '# O #    *  ## * =    =  *             #',
                '###################4####################',
                '##############################4#########',
                '###############   O   *          * O   #',
                '###############   .*  =====     *# . * #',
                '############### *  #*  * *      #O  *# #',
                '############### #  *#  # * E     *  #  #',
                '###############                        #',
                '########################################'
            ]
        }
    ]
});
