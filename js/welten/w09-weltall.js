/* BuddelKING - world 9 "Weltraum": levels. New here: time stop Z. Portals between planets, moon bubbles, UFO orbits.
   Rock is outer space or the hull of a ship, earth is moon dust; every map is a picture (planets, crescent, rocket, comet ...). */
BK.welt({
    id: 'weltall', nr: 9, name: 'Weltraum', thema: 'weltall',
    level: [
        {
            // aha: the clock freezes everything - the gems float over the lava until time runs again
            name: 'Die Zauber-Uhr', brauche: 14,
            tipp: 'Geh zuerst zur Uhr! Dann bleibt alles in der Luft stehen. Schnell die schwebenden Kristalle holen!',
            karte: [
                '############################',
                '#PZ             #...O...*T.#',
                '###  *   O   *  #.*.....O..#',
                '#..    *   *    #.O...*....#',
                '#..  O   *   O  #.....O..*.#',
                '#..%%%%%%%%%%%%%#..*.......#',
                '#..##############.....O....#',
                '#....O.........O......*..O.#',
                '#....*....*..........O.....#',
                '#.O......O.....*........*..#',
                '#......*....O.....*..O.....#',
                '#..*.........E.........*...#',
                '############################'
            ]
        },
        {
            // aha: four round planets and a moon, linked only by portals; the exit waits in the moon in the middle
            name: 'Portal-Planeten', brauche: 30,
            tipp: 'Jedes Portal bringt dich auf einen anderen Planeten. Im Mond in der Mitte wartet ein kleiner Freund!',
            karte: [
                '##################################',
                '####.P.*.################.....####',
                '##.....O...############..     ..##',
                '#..O.*....O.##########.1. *O* .*.#',
                '#.*..O..1.*.##########.*. ... .O.#',
                '#.*.......*.###....###.*.f    .*.#',
                '##.O.2..O.*###.*..*.###..*..3.*.##',
                '####.*...####..O..O..####..*..####',
                '#############*..E..5.#############',
                '####..*..####...F..*.####..*..####',
                '##.O...O..*###O....*###..3.O..*.##',
                '#.*..2..*.O.###.**.###.*.......O.#',
                '#.O.....O.*.##########.4.==X...*.#',
                '#.*.*.O.....##########*..=T=..5..#',
                '##....*.4..############..===.*..##',
                '####.*.*.################..*..####',
                '##################################'
            ]
        },
        {
            // aha: meteors lie in the craters on a moon bubble - push the bubble away and the meteor cools the lava below (or hits the ufo)
            name: 'Mondblasen', brauche: 26,
            tipp: 'Schubs die Mondblase zur Seite und geh wieder weg. Dann plumpst der Stein in die Lava und der Weg nach unten ist frei!',
            karte: [
                '##############################',
                '#P...     ....T.....     ....#',
                '#.*...   .....O......   .*...#',
                '#..O..#O#...*....O.*.#O#..O..#',
                '#.*... ^ ..*...*....* ^ ...*.#',
                '#######%##############%#######',
                '#..*...*..O..#O#..O.*.....*..#',
                '#....O.*....* ^ *......O..*..#',
                '#.*..*.O..*..# #..*..O....O..#',
                '#..O*.                 .*..*.#',
                '#.*....f    ...*...    ...O..#',
                '#....*........O.O...*.....*..#',
                '#.....*...*...*.*...O...*..E.#',
                '##############################'
            ]
        },
        {
            // aha: the clock stops the circling ufos, so you can slip onto their gem islands
            name: 'Ufo-Karussell', brauche: 22,
            tipp: 'Die Ufos fliegen im Kreis. Nimm eine Uhr, dann bleiben sie stehen. Hol den kleinen Freund aus der Mitte!',
            karte: [
                '##############################',
                '#P.......O....*....O.........#',
                '#...     .*..O.O..*.     ..*.#',
                '#..  *O*  ...*...*.  *O*  .O.#',
                '#Z.  ...  .O.....O.  ...  .*.#',
                '#..  ...f ......... f...  ...#',
                '#.*.     ...*...*...     .O..#',
                '#.O...*.....O...O.....*...*.Z#',
                '#.*...O...        ...O.......#',
                '#....*...  .O..O.  ..*...O...#',
                '#.O......  ..F...  ....O.*.O.#',
                '#.*....*.  ......  ....*...*.#',
                '#...O..Z.k ......  .Z..O.....#',
                '#...*.*...        ...*...*...#',
                '#......O...*..E.*..O.......T.#',
                '##############################'
            ]
        },
        {
            // aha: the map is a crescent moon; two tiny stars beside it are reached only by portal and hide the lost babies
            name: 'Dunkle Mondseite', brauche: 26, dunkel: true,
            tipp: 'Hier ist es dunkel. Hol dir zuerst die Laterne! Die Portale bringen dich zu zwei kleinen Freunden auf den Sternen.',
            karte: [
                '################################',
                '##########..*...O..*.###########',
                '#######.*..O.....*....L..P######',
                '#####..O...*..O...*..###########',
                '###.*....O.*..O.################',
                '##..O.*....*.###################',
                '##*.O..1.*..####################',
                '#.......*O.#####.*.#####*.*#####',
                '#.      .*.####*.1.*###.F...####',
                '#.. k   ...####..O..###.O.2.####',
                '#*..*..O..*#####.F.#####.*.#####',
                '##.O...*....####################',
                '##...*...2.O.###################',
                '###.O...*..O.*..################',
                '#####..*..O....*...O.###########',
                '#######.*..O..*...O..*..E#######',
                '##########.T..*....*.###########',
                '################################'
            ]
        },
        {
            // aha: the map is a rocket: engine, tank and cabin are closed by brick walls, falling boulders on fuel crates open them
            name: 'Die große Rakete', brauche: 26,
            tipp: 'Lass einen Stein auf die Kiste plumpsen. Bumm, die nächste Kammer ist offen! Vorne in der Spitze ist das Tor.',
            karte: [
                '####################################',
                '###..P*#############################',
                '####.*....##########################',
                '#####.O...O.*#######################',
                '########*....*=..*....=.....########',
                '#######.O...*O=*.....*=.*.O...######',
                '###%%..O...*..=...O...=..   ..*.####',
                '#%%%%.N..*...X=..*....=.. S ..O..*.#',
                '#%*%%..*.O....=..XXXXX=.*......*.E.#',
                '###*%....*..O.=*......=..O.*..O.####',
                '#######*..O...=. k   .=.*.O.*.######',
                '########..*...=D.*.*..=..O.*########',
                '#####.*..O*.*#######################',
                '####..O.*.##########################',
                '###T.*.#############################',
                '####################################'
            ]
        },
        {
            // aha: the map is a comet with three tails of ice and a hot core; a boulder pushed onto the ice slides on alone and cools the lava over the treasure
            name: 'Der Eis-Komet', brauche: 21,
            tipp: 'Rutsch auf dem Eis bis zum Kometen! Der Kern ist heiß. Lass einen Stein von oben hineinplumpsen.',
            karte: [
                '####################################',
                '####################################',
                '######..*..#########################',
                '####.O..*................###########',
                '###*...OO.O.O..iii*iiii*iiiii#######',
                '##.O............O.*...O..*.O.*.#####',
                '##*...#%%%%#.O...................###',
                '#.*...#*..*#.*..iiiiiiiiiiiiiiO.*.##',
                '#.O...#.E.*#...#%###############..P#',
                '#..*..#*...#.O.#T#..*....O...*..O.*#',
                '#.....######.*..#...............O..#',
                '##.O..............iiiiiiiiikii.#####',
                '##..*.     .O*...............#######',
                '###... f   .....*...O..*..##########',
                '####.*...O.......*.....#############',
                '######.*...#########################',
                '####################################'
            ]
        },
        {
            // aha: a dark space station: a long corridor with four modules, one key opens the way to the next, the fourth module needs the drill
            name: 'Die Raumstation', brauche: 34, dunkel: true,
            tipp: 'Auf der Raumstation ist das Licht aus. Hol die Laterne! Dann such die Schlüssel für die bunten Türen.',
            karte: [
                '##################################',
                '###..*....O.*.######.*..O...*..###',
                '##*..       .O*####..O..*...O.*.##',
                '##..O  *u*  ...####.*..O.E.O..*.##',
                '##*..  ... f.*.####..*..*.*..H..##',
                '###.*.     .D.######.*.O.....*.###',
                '####R####################Y########',
                '##.*...O....*......O...*.....*..##',
                '#..O...*.P.L...O..*....O..*...O..#',
                '#.*..O..*....O.       k..*..O..*.#',
                '##..*...O....*.......O...*..O.r.##',
                '########==###############U########',
                '###..*.....O..######.*..O.B.*..###',
                '##.*.O.*.O..*..####O.===.*..O..*##',
                '##..T..O.*...O.####..=y=X...*.O.##',
                '###.*....*..*.######*===..*....###',
                '##################################'
            ]
        },
        {
            // aha: the map is a planet with a ring; two ufos race around the ring, the exit lies in the middle; meteors above the ring can be dropped on them
            name: 'Der Ringplanet', brauche: 32,
            tipp: 'Auf dem Planetenring sausen Ufos im Kreis. Lass sie vorbei oder wirf einen Stein auf sie! In der Mitte ist das Tor.',
            karte: [
                '####################################',
                '###.P.#########..*...###############',
                '#*.O...*#####.O...*..O.#############',
                '#..*.1..###*.Z.O.1..*..O.###########',
                '###..*####.*O....O....O.*.##########',
                '#######O*..................*O#######',
                '####.*.....             k.....*.####',
                '##.O..      ..*..O.*..O.      ..*.##',
                '#*..  .*..O..*...E...*..O...*.  ...#',
                '#..*  ......*...O...*..*......  *.O#',
                '##.*..      ............      .O*.##',
                '####..*.O..k             ..*..O.####',
                '#######....*...O......*...O..#######',
                '##########.*....O...*..O..####.*.###',
                '###########..O.*..2..*..O###.O..H.*#',
                '#############*.Z..O..*.#####*..2.O.#',
                '###############..*.*.#########.T.###',
                '####################################'
            ]
        },
        {
            // aha: the grand tour: seven heavenly bodies, each with one idea of this world, the exit is inside the sun in the middle
            name: 'Galaxie-Rundflug', brauche: 40,
            tipp: 'Flieg mit den Portalen durch die ganze Galaxie! Rette drei kleine Freunde. Das Tor ist mitten in der Sonne.',
            karte: [
                '########################################',
                '####......#######......#######.O..*.####',
                '##..*..O.*..####.*.#O#.*####*.......O.##',
                '##.O....O..*###..1. ^ .2.###..      .*##',
                '#.*...P*..O..###*..#%#..###.2.  *.  ...#',
                '#..O......1..####..#F#.####.O.  .F  .O.#',
                '##*..*.O...*###############*..  ..  .3.#',
                '##..O.....O.################..f     .*##',
                '####.*..*.#######..*...#####.*.O.7.O..##',
                '###############*.O....O.*#####.*..*.####',
                '##############..*.%..%.*..##############',
                '######O.######.6..%.E%..7.##############',
                '#####.*..#####..O.%..%.O..##*..O..*...##',
                '####.6..*.#####*..%%%%..*##.3.O.*....*.#',
                '##*...*....*#####.*..*.####..*.....O.*.#',
                '#.O.O....O.O.##############.O..====..*.#',
                '#............#####....#####*...=T*=X...#',
                '## k        ####.*..O.*.###..*.====.O..#',
                '##.*..F..*..###..........##.O..*...*.4.#',
                '####.O5.*.####.4iiii*ii.5.#.*....O....*#',
                '#####*..*#######..*...*.####..*....*..##',
                '########################################'
            ]
        }
    ]
});
