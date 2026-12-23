/* BuddelKING - world 1 "Gemüsegarten": levels. Reference for the level contract (README).
   The learning world: earth, boulders, gems, treasure, exit; brick walls from level 5; one heart in level 6.
   No enemies, no other elements. Levels 1-3 fit the screen, 4-9 up to 24x13, level 10 a big treasure cave. */
BK.welt({
    id: 'garten', nr: 1, name: 'Gemüsegarten', thema: 'garten',
    level: [
        {
            // 1: corridors only; the chest hides in the wall between two corridors
            name: 'Erster Spatenstich', brauche: 3,
            tipp: 'Grab dich durch die Erde zu den Kristallen. Dann geht das Tor auf!',
            karte: [
                '##############',
                '#P....*......#',
                '#.##########.#',
                '#.*...*....*.#',
                '#.######T###.#',
                '#..*......E..#',
                '##############'
            ]
        },
        {
            // 2: first boulders; the chest lies under a boulder
            name: 'Plumps!', brauche: 5,
            tipp: 'Steine fallen runter, wenn darunter Platz ist. Lauf seitlich weg!',
            karte: [
                '################',
                '#P.....O......*#',
                '#......*...O...#',
                '#..O.......*...#',
                '#..*...O..O....#',
                '#......*..T..O.#',
                '#.O..........*.#',
                '#.*.....E......#',
                '################'
            ]
        },
        {
            // 3: rows of boulders over gems - dig along from the side and the boulders plop down behind you
            name: 'Steinregen', brauche: 6,
            tipp: 'Unter den Steinen liegen Kristalle. Grab von der Seite!',
            karte: [
                '################',
                '#P.............#',
                '#.OOO....OO..*.#',
                '#.***....**....#',
                '#..............#',
                '#....O.....O...#',
                '#....*.*..*T...#',
                '#...........E..#',
                '################'
            ]
        },
        {
            // 4: a rock staircase; behind it a secret garden with the exit and the chest, reached through one gap
            name: 'Gemüsetreppe', brauche: 6,
            tipp: 'Hinter der Treppe liegt ein geheimer Garten mit dem Tor. Findest du die Lücke?',
            karte: [
                '##################',
                '#P..O....*.......#',
                '#...*......*.....#',
                '####......O....O.#',
                '#..###....*.*....#',
                '#..T.###.........#',
                '#......# #.*..O..#',
                '#.*..O.E.###.....#',
                '#....*..*..###...#',
                '#............##..#',
                '##################'
            ]
        },
        {
            // 5: brick walls: three garden beds, open at the bottom; boulders sit on wall pillars
            name: 'Gartenmauer', brauche: 9,
            tipp: 'Rote Mauern sind hart. Grab dich von unten in die Beete!',
            karte: [
                '####################',
                '#P...O......O......#',
                '#....=......=......#',
                '#.===...====...===.#',
                '#*=*=...=**=...=*=.#',
                '#.=*=...=**=...=*=.#',
                '#.=.=...=..=...=.=.#',
                '#..................#',
                '#....*......*......#',
                '#..............*O*.#',
                '#.............*.TE.#',
                '####################'
            ]
        },
        {
            // 6: the gems are planted as a heart, an extra heart in its middle; the chest under a little stone pile
            name: 'Herzbeet', brauche: 12,
            tipp: 'Die Kristalle sind wie ein Herz gepflanzt. In der Mitte wartet ein Extra-Herz!',
            karte: [
                '######################',
                '#P...................#',
                '#...*............O...#',
                '#.......**.**........#',
                '#......*..*..*....O..#',
                '#......*..H..*.......#',
                '#.......*...*........#',
                '#........*.*.....O...#',
                '#.........*...*......#',
                '#.....O..............#',
                '#....OTO..E...*......#',
                '#.......*............#',
                '######################'
            ]
        },
        {
            // 7: zig-zag mole tunnels (already dug); at the end the mole's den with the exit and the chest
            name: 'Maulwurfgänge', brauche: 12,
            tipp: 'Der Maulwurf hat schon Gänge gegraben. Da kannst du ganz schnell laufen!',
            karte: [
                '########################',
                '#P   *    *    *    *  #',
                '#...O........O........ #',
                '#..................... #',
                '#..................... #',
                '#   *    *    *    *   #',
                '# ...........O.........#',
                '# ...........*.........#',
                '# .....................#',
                '#    *    *    * .*..*.#',
                '#...............*.E..T.#',
                '#.................***..#',
                '########################'
            ]
        },
        {
            // 8: towers of gems: take the lowest one, step aside and back, and the rest rains into your hands
            name: 'Kristalltürme', brauche: 12,
            tipp: 'Nimm den untersten Kristall, geh kurz zur Seite und wieder zurück. Dann regnet es Kristalle!',
            karte: [
                '########################',
                '#P...............*...*.#',
                '#..................###.#',
                '#................E.#T#.#',
                '#..*....*.O..*.O.*..*..#',
                '#..*....*.=..*.=...*..*#',
                '#..*....*.=..*.=.......#',
                '#..*....*.=..*.=.......#',
                '#.........=....=.......#',
                '########################'
            ]
        },
        {
            // 9: a cave with floating earth islands; the chest under a boulder on the last island next to the exit
            name: 'Kartoffelinseln', brauche: 10,
            tipp: 'Eine Höhle mit Erd-Inseln! In den Inseln stecken die Kristalle.',
            karte: [
                '######################',
                '#P                   #',
                '# .O..  ..O.  .O..   #',
                '# .*..  ..*.  .*..   #',
                '# ...*  *...  ...*   #',
                '#                    #',
                '#                    #',
                '# ..O.*  .O..  ..O.  #',
                '# .*T*.  .*..  ..*.  #',
                '# *...*  ...*  *...  #',
                '#      E             #',
                '######################'
            ]
        },
        {
            // 10: the big treasure cave: stone rain, gem towers, a root cave, and the vault with a pyramid of gems
            name: 'Schatzhöhle', brauche: 19,
            tipp: 'Die große Schatzhöhle! Ganz unten wartet ein Berg aus Kristallen.',
            karte: [
                '##############################',
                '#P............#..............#',
                '#..OOO..OOO...#..............#',
                '#..***..***.......*...*...*..#',
                '#.............#...*...*...*..#',
                '#.............#...*...*...*..#',
                '#.....=..=....#..............#',
                '#########################.####',
                '#.....O.......#..............#',
                '#.....T.......#......O..*....#',
                '#.           .#...O..*.......#',
                '#.           .#...*..........#',
                '#.   *       .#.*............#',
                '#.  ***        ..............#',
                '#. *****  * E.#..............#',
                '##############################'
            ]
        }
    ]
});
