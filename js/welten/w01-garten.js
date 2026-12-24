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
            // 2: first boulders: under each lies a gem on a little rock shelf, so the way on leads sideways and the boulder plops
            //    down behind the child; the chest lies beside its boulder
            name: 'Plumps!', brauche: 5,
            tipp: 'Steine fallen runter, wenn darunter Platz ist. Lauf seitlich weg!',
            karte: [
                '################',
                '#P...O.......*.#',
                '#....*......O..#',
                '#...##..O......#',
                '#..*....*..O...#',
                '#.O....##..*.O.#',
                '#.*.......##.*.#',
                '#.##..*.E...OT.#',
                '################'
            ]
        },
        {
            // 3: rows of boulders over gems - run along underneath and the boulders plop down behind you, onto the stone edge of the bed
            name: 'Steinregen', brauche: 8,
            tipp: 'Unter den Steinen liegen Kristalle. Lauf unten durch, dann plumpst es hinter dir!',
            karte: [
                '################',
                '#P.............#',
                '#..OOO...OOO...#',
                '#..***.*.***.*.#',
                '#..####.#####..#',
                '#.....O......O.#',
                '#..*..*..*.OT*.#',
                '#...*......E...#',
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
            // 7: zig-zag mole tunnels (already dug) with fresh molehills in the way; at the end the mole's den with the exit and the chest
            name: 'Maulwurfgänge', brauche: 13,
            tipp: 'Der Maulwurf hat Gänge gegraben. Grab dich durch seine Erdhügel von Gang zu Gang!',
            karte: [
                '########################',
                '#P  *..  *  ..  *  ..  #',
                '#..O...............O.. #',
                '#....*.....O*......... #',
                '#..........*.......*.. #',
                '#  ..*  ..  *..  *  .. #',
                '# ......O..............#',
                '# ...*........*.....O..#',
                '# ........*O........*..#',
                '#  ..  *  ..  *..   ...#',
                '#....O............*.*..#',
                '#..*......*.O....*.E.*T#',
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
            // 9: a potato field: ridges at the top, under each ridge a potato nest of gems; stones lie between the nests
            name: 'Kartoffelacker', brauche: 16,
            tipp: 'Unter jeder Pflanze steckt ein Nest voll Kristalle. Grab sie aus wie Kartoffeln!',
            karte: [
                '########################',
                '#P    ..     ..     .. #',
                '#.   ....   ....   ....#',
                '#.. ...... ...... .....#',
                '#......*......*......*.#',
                '#..O..*.*.O..*.*..O.*..#',
                '#......*......*......*.#',
                '#......................#',
                '#...*......*......*....#',
                '#.O*.*...O*.*...O*.*...#',
                '#...*......*......*....#',
                '#......O.E......O......#',
                '#.........T............#',
                '########################'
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
