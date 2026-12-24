/* BuddelKING - world 2 "Sonnenstrand": levels.
   Still easy, no enemies. New here: boulder piles that roll off each other and off brick walls, pushing boulders
   sideways, and the shield S (level 3). Sizes a little bigger than world 1, level 10 a buried shipwreck. */
BK.welt({
    id: 'strand', nr: 2, name: 'Sonnenstrand', thema: 'strand',
    level: [
        {
            // 1: little stone piles in sand pockets on a low wall: take a gem beside a pile and the top stone rolls down
            name: 'Kullerstrand', brauche: 8,
            tipp: 'Steine kullern von anderen Steinen herunter. Nimm einen Kristall weg und schau zu!',
            karte: [
                '##################',
                '#P...............#',
                '#..  O  ..  O  ..#',
                '#.. *O* .. *O* .*#',
                '#..=====..=====..#',
                '#..*....*....*...#',
                '#...  O  ..  O  .#',
                '#... *OT .. *O* .#',
                '#...=====*.=====.#',
                '#......*.......E.#',
                '##################'
            ]
        },
        {
            // 2: pushing: the way out of the start is blocked by a boulder - push it into the hole;
            //    a second boulder guards the chest at the end of the bottom corridor
            name: 'Schubs!', brauche: 6,
            tipp: 'Lauf gegen einen Stein, dann schiebst du ihn. Schieb ihn ins Loch!',
            karte: [
                '################',
                '#P O  ....*....#',
                '#### #..*...O..#',
                '#### #...*....*#',
                '######.....O...#',
                '######.*....*..#',
                '######.........#',
                '#T O *...E...*.#',
                '## ###........*#',
                '################'
            ]
        },
        {
            // 3: the shield: rows of stones over gems, on low walls; with the shield one falling stone does not hurt
            name: 'Schutzschild', brauche: 7,
            tipp: 'Nimm den Schild! Fällt ein Stein auf dich, tut es dann einmal nicht weh.',
            karte: [
                '####################',
                '#P.S.....*.........#',
                '#...OO..OO..OO...O.#',
                '#...**..**..**..*T.#',
                '#...==..==..==..==.#',
                '#.........*........#',
                '#.  *  ..*..*  *  .#',
                '#..................#',
                '#.*..O..*....O..*..#',
                '#....*.......*.E...#',
                '####################'
            ]
        },
        {
            // 4: a sandcastle: two towers with gems on top and a wall with stones on the battlements; the chest at the top of a tower,
            //    the exit in the castle yard
            name: 'Sandburg', brauche: 7,
            tipp: 'Eine Sandburg! Geh durch das Tor hinein. Oben im Turm liegt der Schatz.',
            karte: [
                '######################',
                '#P...................#',
                '#...*.*...O...*.*....#',
                '#...=.=.......=.=....#',
                '#.*.=.=.O.O.O.=T=....#',
                '#...=.=.=.=.=.=.=.*..#',
                '#...=*=========*=....#',
                '#...=.=..*.*..=.=....#',
                '#...=*..O...O..*=....#',
                '#...=.=...*.E.=.=....#',
                '#...=====...=====....#',
                '#......*..*..........#',
                '######################'
            ]
        },
        {
            // 5: chain reaction: stones and gems wait on a brick staircase; dig the sand plug at the bottom
            name: 'Kettenreaktion', brauche: 8,
            tipp: 'Grab unten an der Treppe das Sand-Loch frei. Dann kullert alles hinunter!',
            karte: [
                '######################',
                '#P...................#',
                '#..* ...........O....#',
                '#..=O ...............#',
                '#.*.=* ..............#',
                '#....=O ....*........#',
                '#.*...=* .*....O.....#',
                '#......=O .*.*.......#',
                '#..*....=*...........#',
                '#...T....=        ...#',
                '#.....*...   E    ...#',
                '######################'
            ]
        },
        {
            // 6: a crab maze of sandy corridors; push the stones into the holes to clear the way, a side loop leads around the first one
            name: 'Krebs-Labyrinth', brauche: 14,
            tipp: 'Buddel dich durch die Krebsgänge. Schieb die Steine in die Löcher, dann ist der Weg frei!',
            karte: [
                '########################',
                '#P..*....*.....*....*..#',
                '#####################.##',
                '#T.*..*..  O....*...*..#',
                '##.###### ##########.###',
                '#*....*..#..*....*....*#',
                '######.###########.#####',
                '#.*....*..O  ...*....*.#',
                '##.######### ########.##',
                '#*...*.....*#*..*....*.#',
                '##############.#########',
                '#..*....*......*....*.E#',
                '########################'
            ]
        },
        {
            // 7: a lighthouse: the door is at the bottom, inside the way goes up in a zig-zag to the lamp room
            name: 'Leuchtturm', brauche: 8,
            tipp: 'Im Leuchtturm geht es im Zickzack nach oben. Ganz oben wartet der Schatz!',
            karte: [
                '##################',
                '#P........OO.....#',
                '#........====....#',
                '#..O....=*T.*=...#',
                '#..*....=....=.O.#',
                '#.......====.=...#',
                '#....*..=  * =...#',
                '#.......= ====...#',
                '#.O.....= *  =.O.#',
                '#.*.....==== =...#',
                '#.....*.=  * =...#',
                '#......*= ====...#',
                '#...*.E..*   =...#',
                '##################'
            ]
        },
        {
            // 8: two pyramids of stones with gems inside, buried in the sand; dig in from below and they tumble apart
            name: 'Steinpyramiden', brauche: 13,
            tipp: 'In den Pyramiden stecken Kristalle. Grab dich von unten hinein, dann purzeln die Steine!',
            karte: [
                '########################',
                '#P.S....*..............#',
                '#.....O...............*#',
                '#....O*O.........O.....#',
                '#...O*.*O.......O*O....#',
                '#..O*...*O.....O*.*O...#',
                '#.O...*...O...O*.T.*O..#',
                '#......................#',
                '#..*.....*...*....*....#',
                '#.....*......E......*..#',
                '########################'
            ]
        },
        {
            // 9: treasure island: cross the lagoon from islet to islet; the chest lies under the stone pile on the big island
            name: 'Schatzinsel', brauche: 10,
            tipp: 'Lauf über die Lagune zur Insel. Unter dem Steinhaufen liegt der Schatz!',
            karte: [
                '##########################',
                '#P..                  ...#',
                '#.*.   .*..           ...#',
                '#...   ..*.           ...#',
                '#.*.                  ...#',
                '#...                  ...#',
                '#...    ....O...      ...#',
                '#.*.    .*.OTO*.      ...#',
                '#...    ...S....  ... ...#',
                '#...    ..*..*..E .*. .*.#',
                '#... .. ........  ... ..*#',
                '#.*. *.               *..#',
                '#...##################...#',
                '##########################'
            ]
        },
        {
            // 10: a shipwreck buried in the sand: gem sails at the masts, cabins below deck, the chest in the captain's cabin
            name: 'Schiffswrack', brauche: 15,
            tipp: 'Ein altes Schiff im Sand! Klettere durch die Luke hinunter in den Bauch des Schiffs.',
            karte: [
                '################################',
                '#P.S.*.........................#',
                '#........O.........O...........#',
                '#.......*=..*.....*=...........#',
                '#......**=.......**=...........#',
                '#.....***=......***=......O....#',
                '#..=============.============..#',
                '#...=     =          =     =...#',
                '#...=                      =...#',
                '#...=*T* *=O* E * O* = *O* =...#',
                '#...========================...#',
                '#..............................#',
                '################################'
            ]
        }
    ]
});
