/* BuddelKING - world 10 "Königsschloss": levels. The grand finale: castle halls, keys for the treasury, guards in
   their cages, a lava moat and at the end the throne room. Halls are open (' '); earth only where it holds something. */
BK.welt({
    id: 'schloss', nr: 10, name: 'Königsschloss', thema: 'schloss',
    level: [
        {
            // aha: first the key, then the gate - two gates, two keys
            name: 'Das Burgtor', brauche: 18,
            tipp: 'Das Tor ist zu! Hol zuerst den roten Schlüssel. Dann den blauen für die Burg.',
            karte: [
                '############################',
                '#P  *  * = *  *  * = *   T #',
                '#   #  # = #  #  # = #   # #',
                '# O   O  =   O   O =  O  * #',
                '# .   .  =   .   . =  .  # #',
                '#  *  *  = *     * = *   * #',
                '#  #  #  = #     # = #   # #',
                '# *    * =    *    =   *   #',
                '# #    # =    ==   =   #   #',
                '#    ==  R    u*=  U  *    #',
                '#    r*= =    ==   =  #    #',
                '#    ==  = *     * = *   E #',
                '############################'
            ]
        },
        {
            // aha: a boulder on the crate next to a knight armour - BUMM, the guard turns into gems
            name: 'Die Ritterrüstungen', brauche: 24,
            tipp: 'In den Rüstungen stecken Wachen. Lass den Stein auf die Kiste fallen – BUMM, lauter Kristalle!',
            karte: [
                '##############################',
                '#  *   *   *   *   *   *   T #',
                '#  #   #   #   #   #   #   # #',
                '#P                           #',
                '#                            #',
                '#    O      O      O      O  #',
                '#    .      .      .      .  #',
                '#   #X     #X     #X     #X  #',
                '#  =k#    =k#    =k#    =k#  #',
                '#   =      =      =      =   #',
                '# *  *  *  *  *  *  *  *  * E#',
                '##############################'
            ]
        },
        {
            // aha: drop a boulder into the lava moat - it cools down and becomes a bridge
            name: 'Der Burggraben', brauche: 25,
            tipp: 'Lass einen Stein in die Lava plumpsen. Dann kühlt sie ab und du kommst rüber!',
            karte: [
                '################################',
                '#P  *   #  *  * ## *  *  #  * T#',
                '#   #   #  #  # ## #  #  #  # ##',
                '#       O#  *   ##  * #O.#  *  #',
                '#       .#  # O  #  #  = #  #  #',
                '#  *  *  #    ## #  *   %  *  *#',
                '#  #  # %  *    %  #    %  #  ##',
                '# *   * %  #    %   *   % *  * #',
                '# #   # %    *  %   #   % #  # #',
                '#   *   %    #  % *   * %   *  #',
                '#   #   % *    *% #   # %   # E#',
                '# *   * % #    #%  * *  % *    #',
                '################################'
            ]
        },
        {
            // aha: the paintings are secret passages - every portal leads to another chamber
            name: 'Geheimgänge', brauche: 23, dunkel: true,
            tipp: 'Im dunklen Schloss führen geheime Portale von Zimmer zu Zimmer. Nimm die Laterne mit!',
            karte: [
                '##############################',
                '#P L *  *## *  T  *## *  *  *#',
                '#    #  ##4 #  #  ### #  #  ##',
                '# *      1#   *  * #2      * #',
                '# #  O   ##   #  # ##  O   # #',
                '#  * . * ## *    * ## *.   * #',
                '##############5#########3#####',
                '####3#####################5###',
                '#*   *  *## *  *  *##  *   * #',
                '##   #  ### #  #  ###  #   # #',
                '# *    * #1        2# *   *  #',
                '# #  O # 4#  *  O  ## #   #  #',
                '#  * .  *##  #  . *##  *   E*#',
                '##############################'
            ]
        },
        {
            // aha: three keys, one after the other - and behind the yellow door: the treasury!
            name: 'Die Schatzkammer', brauche: 33,
            tipp: 'Rot, Blau, Gelb: jeder Schlüssel öffnet die nächste Tür. Hinten wartet die Schatzkammer!',
            karte: [
                '################################',
                '#P  *  * ## *  *  * ##* * * * T#',
                '#   #  # ## #  #  # ### # # # ##',
                '# *     O R   *   O  # * * * * #',
                '# #     . #   #   .==# # # # # #',
                '#   *  *  # *      u*#* * * * *#',
                '#   #  #  # #      ==## # # # ##',
                '# *     * #####U###### * * * * #',
                '# #     # #  *   *  *# # # # # #',
                '#    *    #  #   #  ##         #',
                '#    #  ==#==   *    Y  *   *  #',
                '# *     r*#*y   #  O #  #   #  #',
                '# #     ==#==  *   . #    E    #',
                '################################'
            ]
        },
        {
            // aha: the magic cauldrons turn boulders into gems; the drill opens the dungeon cells
            name: 'Das Verlies', brauche: 15, dunkel: true,
            tipp: 'Lass die Steine in die Zauberkessel fallen – unten kommt ein Kristall raus! Der Bohrer öffnet die Zellen.',
            karte: [
                '##############################',
                '#P L   *     *     *     * T #',
                '#      #     #     #     # # #',
                '#    O     O     O     O     #',
                '#    .     .     .     .     #',
                '# *     *     *     *     *  #',
                '#####M#####M#####M#####M### ##',
                '#                            #',
                '#                            #',
                '#      ===   ===   ===       #',
                '#  D   =*=   =*=   =*=     E #',
                '# *    ===   ===   ===  *  * #',
                '##############################'
            ]
        },
        {
            // aha: climb the tower floor by floor - every floor has its own surprise
            name: 'Der hohe Turm', brauche: 22,
            tipp: 'Kletter den Turm hinauf, Stockwerk für Stockwerk. Ganz oben wartet das Tor!',
            karte: [
                '######################',
                '#                    #',
                '#   *  *  T  *  *  E #',
                '#  ==================#',
                '#                    #',
                '# H  *  *  *  *  *   #',
                '#==================  #',
                '#                    #',
                '# *  ^  * ^  * ^  *  #',
                '#  ==================#',
                '#                    #',
                '# *iiiiiii*iiiiiii*  #',
                '#==================  #',
                '#  .*.  .*.  .*.     #',
                '#  ...  ...  ...     #',
                '#  ==================#',
                '#                    #',
                '#  *  S  *  V  *  *  #',
                '#==================  #',
                '#                    #',
                '#P  *  *  *  *  *    #',
                '######################'
            ]
        },
        {
            // aha: one boulder lights the fuse - the crates go off one after another and open the cellar
            name: 'Der Festsaal', brauche: 22,
            tipp: 'Lass den Stein auf die erste Kiste fallen. Dann knallt ein Feuerwerk – und der Keller ist offen!',
            karte: [
                '##################################',
                '#P  *  *  *  *  *  *  *  *  *    #',
                '#   #  #  #  #  #  #  #  #  #    #',
                '#                                #',
                '#   O                            #',
                '#   .                            #',
                '#   XXXXXXXXXXXXXXXXXXXXXXXXX    #',
                '#  ===========================   #',
                '#  =*=*=*=*=*=*=T=*=*=*=*=*=*=   #',
                '#  ===========================   #',
                '#                                #',
                '#  *   *   *   *   *   *   *   E #',
                '#  #   #   #   #   #   #   #     #',
                '##################################'
            ]
        },
        {
            // aha: push a boulder over the ice, it drops through the hole onto the magic mirror - out comes a gem
            name: 'Der Spiegelsaal', brauche: 11,
            tipp: 'Schieb die Steine aufs Eis. Sie rutschen zum Loch und fallen auf den Zauberspiegel – ein Kristall!',
            karte: [
                '##################################',
                '##O############################O##',
                '##O############################O##',
                '# Oiiiiiiiiiiiii##iiiiiiiiiiiiiO #',
                '# #====== ======##====== ======# #',
                '# #######M##############M####### #',
                '#                                #',
                '#    *     *      *     *     *  #',
                '#    #     #      #     #     #  #',
                '#  *         *   T  *         *  #',
                '#  #         #   #  #         #  #',
                '#P*iiiiii*iiiiii*iiiiii*iiiiii*E #',
                '##################################'
            ]
        },
        {
            // the finale: every hall one idea - keys, guards, ice, lava, magic, portal - and then the throne room
            name: 'Der Thron des BuddelKING', brauche: 62,
            tipp: 'Das große Finale! Alle Schlüssel, alle Tricks – und im Thronsaal warten die Schätze des BuddelKING.',
            karte: [
                '############################################',
                '#P  *   *   *  # *  *  *  *  #=============#',
                '#   #   #   #  # #  #  #  #  U iii*iii*iii #',
                '#              R   O     O   #============ #',
                '#..............#   .     .   # iii*iii*iii #',
                '#..*.......*...#  #X    #X ==# ============#',
                '#.....*.=......# =k#   =k# u*# iii*iii*iii #',
                '#..*...r*=..*..#  =     =  ==#============ #',
                '########################################## #',
                '# ^  ^  ^  ^   #   O  O  O   #    #O       #',
                '#             1#   .  .  .   # *  #.  *  * #',
                '#  *  *  *  *  # S         N # #  #   #  # #',
                '#==#  #  #  #  #  =M==M==M=    *   %  *  H #',
                '#*             #             # #   %  #    #',
                '#==  *=y=*  *  #1 *  *  *  * # *   %   *   #',
                '#######Y####################################',
                '#                 *  **  *          Z     L#',
                '# * * * * * *     #  ##  #     V  =======  #',
                '# # # # # # #     ========        =*****=  #',
                '#  * * * * *        *T*        D  =*****=  #',
                '#  # # # # #      ========        =======  #',
                '# * * * * * *  E *  *  *  *    B           #',
                '# # # # # # #    #  #  #  #      *  *  *  *#',
                '############################################'
            ]
        }
    ]
});
