/* BuddelKING - world 4 "Dschungel": levels. New here: creatures (k spider, f frog), brick temple walls = and the drill D.
   How the creatures walk decides the maps: k keeps a wall on its left, f on its right. A creature that starts right above a
   pillar or an earth island (or in the middle of an open cave) circles around it and ignores shafts, pits and tunnels the child digs from outside - until a
   boulder or a hole in the island turns it. In a tunnel one cell wide it walks to the end and back, so a boulder dropped
   into the shaft always finds it. Squashing is a bonus (up to 9 gems) and never needed for the exit. */
BK.welt({
    id: 'dschungel', nr: 4, name: 'Dschungel', thema: 'dschungel',
    level: [
        {
            // 1: the spider dances in its cave; digging along under the three boulders drops one after the other - that always hits
            name: 'Hallo, Spinne!', brauche: 6,
            tipp: 'Eine Spinne! Nicht anfassen. Grab unter den drei Steinen entlang: Plumps, dann regnet es Kristalle!',
            karte: [
                '####################',
                '####............####',
                '##P..*........*..###',
                '#......OOO.....O...#',
                '#..*........*..*...#',
                '#......   .........#',
                '#.O.... k ....O..*.#',
                '#...*..   ....*....#',
                '#...........O......#',
                '##..*.......*.T.E.##',
                '####################'
            ]
        },
        {
            // 2: a tree; the frog climbs up and down in the hollow trunk, the boulder in the crown falls right through it
            name: 'Der hohle Baum', brauche: 11,
            tipp: 'Im hohlen Baum klettert ein Frosch. Ganz oben liegt ein Stein genau über dem Loch!',
            karte: [
                '#########################',
                '########.........########',
                '#####......*.*......#####',
                '###P.....*..O..*......###',
                '##...*.............*...##',
                '##.......*.= =.*.......##',
                '###..O.....= =.....O..###',
                '####.*.....= =.....*.####',
                '#######....= =....#######',
                '#########..=f=..#########',
                '#####......= =......#####',
                '##...*..O..= =..O..*...##',
                '#.......*..=T=..*.......#',
                '#..*.................E..#',
                '#########################'
            ]
        },
        {
            // 3: a snail with a brick shell: dig all the way round, or drill straight down to the chest; its face is closed, a drill lies beside it
            name: 'Die Mauerschnecke', brauche: 13,
            tipp: 'Mit dem Bohrer kommst du durch drei Mauern. Oder du gräbst einmal rundherum durch das Schneckenhaus!',
            karte: [
                '#########################',
                '#P.......D..........O...#',
                '#..=============....*...#',
                '#..=.....*.....=..*...*.#',
                '#..=.=========.=..=...=.#',
                '#..=.=*.....*..=..=...=.#',
                '#..=*=...T...=*=..=====.#',
                '#..=.=*.....*=.=..=*.*=.#',
                '#..=.=========.=..=...=.#',
                '#......*.......=.D=***=.#',
                '#..====================.#',
                '#..........*.......*.E..#',
                '#########################'
            ]
        },
        {
            // 4: a snake of tunnel through the whole level, one spider wanders from tail to head
            name: 'Der Schlangengang', brauche: 9,
            tipp: 'Eine Spinne krabbelt durch den langen Schlangengang. Schau, wo sie ist, und husch dann hinüber!',
            karte: [
                '############################',
                '#P....O.......O.....*......#',
                '#..........*..........O....#',
                '#...     ...     .....*....#',
                '#.*. ... ... ... .....   ..#',
                '#... .O. .O. .O. ..... # ..#',
                '#... .*. .*. .*. ..       *#',
                '#... ... ... ... .. .......#',
                '#... ... ... ... .. ..O....#',
                '#... ...     ...    ..*....#',
                '#  k .*.......*..........E.#',
                '#........*.........T.......#',
                '############################'
            ]
        },
        {
            // 5: a big frog face: two frogs run around in the eyes, the mouth is a smile of gems
            name: 'Froschgesicht', brauche: 14,
            tipp: 'Wer grinst denn da? In den Augen rennen Frösche im Kreis. Hol dir das Lächeln aus Kristallen!',
            karte: [
                '############################',
                '###......##########......###',
                '##P.O*O...########...O*O..##',
                '##...........##...........##',
                '#... f .............. f ...#',
                '#... # ....O....O.... # ...#',
                '#...   ....*....*....   ...#',
                '#..........................#',
                '#.*.*........T.........*.*.#',
                '#..*.*................*.*..#',
                '##....*..............*....##',
                '###.....*.*.*..*.*.*.....###',
                '#####........E.........#####',
                '############################'
            ]
        },
        {
            // 6: a round moat with a spider, the friend sits on the island; the shield at the start forgives one bump
            name: 'Die Spinneninsel', brauche: 13,
            tipp: 'Ein kleiner Freund sitzt auf der Insel fest! Nimm den Schild mit und warte, bis die Spinne vorbei ist.',
            karte: [
                '###########################',
                '#P...*...O.....O.....*....#',
                '#..O.....................O#',
                '#.S*.......     .........*#',
                '#........   ...   ........#',
                '#...*.O.. ....... ..O.*...#',
                '#.....*.. .*.F.*. ..*.....#',
                '#........ ....... ........#',
                '#..*.....   .*.   .....*..#',
                '#...O......  k  .......O..#',
                '#...*..................*..#',
                '##......*....O.........E.##',
                '####...*.....T.....*..#####',
                '###########################'
            ]
        },
        {
            // 7: five lianas: three with creatures, two made of gems; digging along the top drops one boulder after the other
            name: 'Lianen', brauche: 13,
            tipp: 'In den Lianen klettern Tiere. Sind sie unten, dann grab oben entlang: Plumps, plumps, plumps!',
            karte: [
                '########################',
                '#P....*........*.......#',
                '#...O...O...O...O...O..#',
                '#......................#',
                '##.. ...*... ...*... .##',
                '##.. .*.*.*. .*.*.*. .##',
                '#... ...*... ...*... ..#',
                '#...k...*... ...*...k..#',
                '#... .*..... .....*. ..#',
                '#####.......f......#####',
                '####........ .......####',
                '##.....#........#.....##',
                '#.*...###.O..O.###..T..#',
                '#....*..#.*..*.#...E...#',
                '########################'
            ]
        },
        {
            // 8: a flower with closed petals; the magnet in its heart pulls all their gems out (a spare magnet lies at its foot)
            name: 'Die Wunderblume', brauche: 21,
            tipp: 'Kletter durch den Stiel in die Blume. In der Mitte wartet ein Magnet. Bleib stehen und staune!',
            karte: [
                '##########################',
                '#P.........==.==......*..#',
                '#...O.....=*=*=*=...O....#',
                '#...*.....**=*=**...*....#',
                '#........=========.......#',
                '#..*......**=N=**.....*..#',
                '#........====.====.......#',
                '#.........**=.=**........#',
                '#...O.O...=*=.=*=...O.O..#',
                '#...........=.=..........#',
                '#... . ...*.=.=.*... . ..#',
                '#... k ............. f ..#',
                '#.*. # ..*.......*.. # .T#',
                '#...   ...N.........   ..#',
                '#... . .....*..E.... . ..#',
                '##########################'
            ]
        },
        {
            // 9: a spider web of tunnels, every creature runs around its own piece of the web; the friend hangs in the middle
            name: 'Das Spinnennetz', brauche: 13,
            tipp: 'Im Spinnennetz hängt ein kleiner Freund! Jedes Tier läuft immer um dasselbe Feld. Husch im richtigen Moment hinüber.',
            karte: [
                '#############################',
                '#P......O.....O.....O.......#',
                '#..*.....................*..#',
                '#.......    k        .......#',
                '#.....   ..... .....   .....#',
                '#...   ..*.... ....*..   ...#',
                '#... .O...      f  ...O. ...#',
                '#.*. ....  .*...*.  .... .*.#',
                '#...     ..O..F..O..  k  ...#',
                '#... ....  .*...*.  .... ...#',
                '#.*. .*...         ...*. .*.#',
                '#...   ..O.... ....O..   ...#',
                '#.....   .*... ...*T   .....#',
                '#..*....             .....E.#',
                '#############################'
            ]
        },
        {
            // 10: the temple: floor by floor up to the exit in the top room; the chest is in a room without a door, a drill lies below it
            name: 'Der Dschungeltempel', brauche: 26,
            tipp: 'Der alte Tempel! Rette deine Freunde und steig nach ganz oben. Die Schatzkammer hat keine Tür, da hilft der Bohrer!',
            karte: [
                '##################################',
                '#P.......*...............*.......#',
                '#............========......O.....#',
                '#...*........=*.E..*=......*..*..#',
                '#......O.....=..F...=............#',
                '#......*=========.========...O...#',
                '#..O....=.O.O........O.O.=...*...#',
                '#..*....=........D.......=.......#',
                '#.......=. . ...**... . .=..O....#',
                '#....O..=. k ...**... f .=..*..*.#',
                '#....*..=. # ...**... # .=.......#',
                '#.......=.   ........   .=.......#',
                '#...==========.====.==========...#',
                '#.H.=.F.=.*....=*T=....*.=.F.=.*.#',
                '#...=*.*=..*...=**=...*..=*.*=...#',
                '#.*.==.====.==========.====.==.*.#',
                '#......*......D......O...*....S..#',
                '##################################'
            ]
        }
    ]
});
