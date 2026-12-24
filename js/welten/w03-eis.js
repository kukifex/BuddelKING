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
            // the rink lies between two snow banks: dig, slide, dig; the ways down are at both ends of the rink
            name: 'Eislaufbahn', brauche: 10,
            tipp: 'Grab dich durch den Schnee zur Eisbahn und saus hin und her. Huiii!',
            karte: [
                '######################',
                '#P.....*.....O..*....#',
                '#...*.....*........O.#',
                '#.O.....O......*...*.#',
                '#####.##########.#####',
                '#*iiiiiiiiiiiiiiiiii*#',
                '#.iiiiiiiiiiiiiiiiii.#',
                '#.iii.*.iiiiii.*.iii.#',
                '#.##################.#',
                '#...*....O.*...*.....#',
                '#..*...*.....E...OT*.#',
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
            // three curling lanes between snow layers: push the stone from its end and it slides to the other
            name: 'Eisstock-Schieben', brauche: 11,
            tipp: 'Schubs den Stein aufs Eis. Er saust ganz weit weg!',
            karte: [
                '########################',
                '#P.....*......*....O...#',
                '#...*......O......*....#',
                '#.Oiiiiiiiiiiiiiiiiii.*#',
                '####.#####.######.##.###',
                '#..*....*......*.....*.#',
                '#*...O.......*....*....#',
                '#.*.iiiiiiiiiiiiiiiiO..#',
                '###.##.######.#####.####',
                '#.....*....*.....*.....#',
                '#..*.....T....O......E.#',
                '########################'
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
            // two stones, two holes: each stone drops onto the ice lane below and stops the slide at the way down
            name: 'Steine-Bremse', brauche: 11,
            tipp: 'Schubs die Steine in die Löcher: Unten auf dem Eis bremsen sie dich. Zwei Buddelchen sind eingeschneit!',
            karte: [
                '########################',
                '#P....*......*.....*...#',
                '#..*.....O  ...*.....*.#',
                '########### #########.##',
                '#.*...iiiiiiiiiiiiii...#',
                '###.########.###########',
                '#..*.....*..*..*....F..#',
                '#.F....*...*.  O....*..#',
                '##.########## ##########',
                '#...iiiiiiiiiiiiiiii.*.#',
                '############.########.##',
                '#..*..*...*....*..E...T#',
                '########################'
            ]
        },
        {
            // a hall of pillars: rooms full of snow and rooms of bare ice take turns, long ice lanes between the storeys
            name: 'Säulenhalle', brauche: 12,
            tipp: 'Zwischen den Säulen liegt Schnee oder Eis. Rutsch und grab dich durch die Halle!',
            karte: [
                '##########################',
                '#P....O...*......O...*...#',
                '#...*........*......O..*.#',
                '#..iiiiiiiiiiiiiiiiiiii..#',
                '#.*#.*.#iii#.O.#iii#.*.#.#',
                '#..#.O.#i*i#.*.#i*i#...#*#',
                '#..#...#i.i#...#i.i#.T.#.#',
                '#..iiiiiiiiiiiiiiiiiiii..#',
                '#.*#iii#.*.#iii#.O.#iii#.#',
                '#..#i*i#...#i*i#.*.#i*i#*#',
                '#..#i.i#...#i.i#...#i.i#.#',
                '#..iiiiiiiiiiiiiiiiiiii..#',
                '#....*...O...E...*....*..#',
                '##########################'
            ]
        },
        {
            // two crevasses (vertical ice shafts) between three snow fields: down through the snow, up on the ice
            name: 'Gletscherspalte', brauche: 16,
            tipp: 'Zwei tiefe Spalten im Eis! Rutsch unten hinein und saus bis ganz nach oben.',
            karte: [
                '##############################',
                '#P..*...O.#..*....#......O...#',
                '#.....*...#i#..O..#i#.*....*.#',
                '#.O.......#i#...*.#i#....*...#',
                '#.*..O..*.#i#.....#i#..O.....#',
                '#....*....#i*..*..#i*......*.#',
                '#..*....O.#i#.....#i#..*.....#',
                '#.....*...#i#.O.*.#i#.....O..#',
                '#.O.*.....#i#.....#i#.*......#',
                '#......*..#i#...*.#i#....*.T.#',
                '#.*...O...#i#.*...#i#..O.....#',
                '#....*..N..i#..N...i#....*.E.#',
                '##############################'
            ]
        },
        {
            // the palace: two towers, an ice hall with the throne room above it, two snow chambers below;
            // the ice slide from the throne room ends in the exit
            name: 'Palast des Eiskönigs', brauche: 22,
            tipp: 'Rette die Buddelchen im Palast! Vom Thronsaal führt eine Rutsche hinunter zum Tor.',
            karte: [
                '###################################',
                '#P......*.....O.......O......*....#',
                '#...#.#.#......#.#.#......#.#.#...#',
                '#.*.#.*.#..*...#...#...*..#.*.#.*.#',
                '#...#...#......#*T*#......#...#...#',
                '#.O.#.O.#.#.#.##...##.#.#.#.O.#.O.#',
                '#...#...#########.#########...#...#',
                '#.*.#.*.#iiiiiiii.iiiiiiii#.*.#.*.#',
                '#...#...#iiiiiiiiiiiiiiiii#...#...#',
                '#...#....ii.*.iiiiiii.*.ii....#...#',
                '#.O.#.O.####.####i####.####.O.#.O.#',
                '#...#...#...*...#i#...*...#...#...#',
                '#.*.#.*.#.O...O.#i#.*...*.#.*.#.*.#',
                '#.......#.*.F.*.#i#.O.*.O.#.......#',
                '#...#...#...*...#E#.F...*.#...#...#',
                '#.O.###########################.O.#',
                '#...*.......*.....N.....*.....*...#',
                '###################################'
            ]
        }
    ]
});
