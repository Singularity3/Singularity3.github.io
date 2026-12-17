var games = [
    {'number': 1, 'name': 'Barbuta', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.jkt2r7kxs0js", 'levels': -2, 'levelText': "0 LEVELS", 'bosses': 2, 'bossesText': "2 BOSSES (Mimic, End Boss)", 'goldcherry': 3, 'gcText': "Win with 6 eggs for Cherry", 'gift': 3, 'giftText': "Visit 25 rooms"},
    {'number': 2, 'name': 'Bug Hunter', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.4mnyfhtr4n08", 'levels': 1, 'levelText': '∞ LEVELS (Each unique job # counts as 1, repeat clears do NOT give extra credit)', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 2, 'gcText': "Complete Job 3 (6 for Cherry)", 'gift': 3, 'giftText': "Complete Job 1"},
    {'number': 3, 'name': 'Ninpek', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.qlb1g1531mdd", 'levels': 0, 'levelText': '2 LEVELS', 'bosses': 0, 'bossesText': '2 BOSSES', 'goldcherry': 2, 'gcText': "Complete Loop 2 for Cherry", 'gift': 5, 'giftText': "Eat 3 Sandwiches"},
    {'number': 4, 'name': 'Paint Chase', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.7qlqq0vrjdpt", 'levels': 3, 'levelText': '26 LEVELS', 'bosses': -1, 'bossesText': '1 BOSS (Level 26, EVEN-COAT only)', 'goldcherry': 0, 'gcText': "Win with 500+ points for Cherry", 'gift': 1, 'giftText': "Clear Course 12"},
    {'number': 5, 'name': 'Magic Garden', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.tobnu7s1edds", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 4, 'gcText': "Rescue 200 Oppies (with 20,000+ points for Cherry)", 'gift': 5, 'giftText': "Rescue 10+ oppies at once"},
    {'number': 6, 'name': 'Mortol', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.f2nxmzne8rbt", 'levels': 1, 'levelText': '10 LEVELS', 'bosses': -1, 'bossesText': '1 BOSS (Final Boss, OPEN-TOMB only)', 'goldcherry': 0, 'gcText': "Win with 75+ Lives for Cherry", 'gift': 0, 'giftText': "Beat level 2-C"},
    {'number': 7, 'name': 'Velgress', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.er8l8ap4mp8v", 'levels': 3, 'levelText': '4 LEVELS', 'bosses': 3, 'bossesText': '1 BOSS (Charkas, cherry-only)', 'goldcherry': 5, 'gcText': "Collect 3 keys (shoot the bird!) and beat Level 4 for Cherry", 'gift': 4, 'giftText': "Collect 2 keys"},
    {'number': 8, 'name': 'Planet Zoldath', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.o9mvtddoqlg8", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 1, 'gcText': "Win in under 20 minutes for Cherry", 'gift': 3, 'giftText': "Collect 1 Map Piece"},
    {'number': 9, 'name': 'Attactics', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.p8or9vlv6rmj", 'levels': 4, 'levelText': '∞ LEVELS (24 in Campaign, ∞ in Ranked, 31 in SLOW-DOWN)', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 0, 'gcText': "Finish campaign and reach Rank 100 for Cherry", 'gift': 1, 'giftText': "Beat Campaign level 12"},
    {'number': 10, 'name': 'Devilition', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.1sj6xklrq4v1", 'levels': 2, 'levelText': '10 LEVELS', 'bosses': 0, 'bossesText': '1 BOSS (Final Boss)', 'goldcherry': 1, 'gcText': "Beat Round 10 (with 30,000+ points for Cherry)", 'gift': 2, 'giftText': "Beat OR Fail Round 5"},
    {'number': 11, 'name': 'Kick Club', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.gggmjnoces0c", 'levels': 5, 'levelText': '40 LEVELS (10 per world)', 'bosses': 3, 'bossesText': '4 BOSSES (1 per world)', 'goldcherry': 1, 'gcText': "Win with 150,000+ points for Cherry", 'gift': 2, 'giftText': "Beat Track World (World 2)"},
    {'number': 12, 'name': 'Avianos', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.5nwlp2yc0wyb", 'levels': 1, 'levelText': '8 LEVELS (Custom levels don’t count)', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 2, 'gcText': "Beat Adult for Gold, Trial 5 for Cherry", 'gift': 4, 'giftText': "Max out blessings from one Ancestor"},
    {'number': 13, 'name': 'Mooncat', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.a3srexuako59", 'levels': 5, 'levelText': '42 LEVELS (Every screen is a level)', 'bosses': 2, 'bossesText': '3 BOSSES (Green/Red/Yellow Egg Bosses)', 'goldcherry': 4, 'gcText': "Find 1 egg for Gold, 3 for Cherry", 'gift': 4, 'giftText': "Find a warp"},
    {'number': 14, 'name': 'Bushido Ball', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.q5ybus1vvhci", 'levels': 3, 'levelText': '5 LEVELS', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 5, 'gcText': "Beat round 5 (without continues for Cherry, you can change settings and it counts)", 'gift': 4, 'giftText': "Win round 3 (you can change settings)"},
    {'number': 15, 'name': 'Block Koala', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.lufgrauqnmgt", 'levels': 3, 'levelText': '50 LEVELS', 'bosses': -1, 'bossesText': '1 BOSS (Level 50)', 'goldcherry': 0, 'gcText': "Beat Level 50 (complete all levels for Cherry)", 'gift': 5, 'giftText': "Complete a custom level"},
    {'number': 16, 'name': 'Camouflage', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.4iesvmmijxf", 'levels': 4, 'levelText': '15 LEVELS', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 3, 'gcText': "Win with 100% completion for Cherry", 'gift': 2, 'giftText': "Earn 30% Completion"},
    {'number': 17, 'name': 'Campanella', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.na7tpv91wxse", 'levels': 5, 'levelText': '50 LEVELS (10 per world/stage, bonus levels count)', 'bosses': 5, 'bossesText': '5 BOSSES (1 per world/stage)', 'goldcherry': 1, 'gcText': "Win with all coffees for Cherry", 'gift': 3, 'giftText': "Have 15 lives"},
    {'number': 18, 'name': 'Golfaria', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.c6o79vyw2pfw", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': 0, 'bossesText': '1 BOSS (Final Boss)', 'goldcherry': 0, 'gcText': "Win with 100% completion for Cherry", 'gift': 4, 'giftText': "Obtain the Block Buster"},
    {'number': 19, 'name': 'The Big Bell Race', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.wo9rig57jxsb", 'levels': 2, 'levelText': '8 LEVELS (position does not matter)', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 3, 'gcText': "Have the most points after 8 races for Gold, win all 8 races for Cherry", 'gift': 4, 'giftText': "Win 1 race"},
    {'number': 20, 'name': 'Warptank', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.6dggeuskox0i", 'levels': 3, 'levelText': '27 LEVELS', 'bosses': 0, 'bossesText': '2 BOSSES (Renegade, Big Tank)', 'goldcherry': 0, 'gcText': "Defeat Big Tank for Gold, find all coffees and beat Final Sector for Cherry", 'gift': 0, 'giftText': "Defeat Renegade"},
    {'number': 21, 'name': "Waldorf's Journey", 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.cmhg5fw9ie5c", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 5, 'gcText': "Win with 50 shells for Cherry", 'gift': 5, 'giftText': "Reach 50%"},
    {'number': 22, 'name': 'Porgy', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.g4zje2beqh6q", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': 2, 'bossesText': '6 BOSSES (Iku Turso, Lamia, Bakunawa, Neptune, Dracula, Zerzoz)', 'goldcherry': 0, 'gcText': "Win with 100% completion for Cherry", 'gift': 2, 'giftText': "Defeat Lamia (Layer 1 Shark)"},
    {'number': 23, 'name': 'Onion Delivery', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.v83umaynv94a", 'levels': 3, 'levelText': '7 LEVELS', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 2, 'gcText': "Finish Day 7 (with 50+ onions delivered for Cherry)", 'gift': 3, 'giftText': "Complete day 2"},
    {'number': 24, 'name': 'Caramel Caramel', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.k5keixyrutzs", 'levels': 1, 'levelText': '6 LEVELS (5 worlds + cherry boss)', 'bosses': 3, 'bossesText': '6 BOSSES (Cookie + Egg, Frog + Toad, Dino Lord, Cherry boss)', 'goldcherry': 1, 'gcText': "Photograph all three letters and defeat the True Boss for Cherry", 'gift': 3, 'giftText': "Beat the Egg"},
    {'number': 25, 'name': 'Party House', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.qml54ddsi8lb", 'levels': 1, 'levelText': '∞ LEVELS (5 set scenarios + random scenarios)', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 0, 'gcText': "Get a streak of 5 random scenarios for Cherry", 'gift': 3, 'giftText': "Beat 1 non-random scenario"},
    {'number': 26, 'name': 'Hot Foot', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.ikzfrvhormaj", 'levels': 3, 'levelText': '6 LEVELS', 'bosses': 2, 'bossesText': '2 BOSSES (Zobo + Blorg)', 'goldcherry': 3, 'gcText': "Win with 6 blowouts (opponent’s score <10) for Cherry", 'gift': 3, 'giftText': 'Win 3 matches'},
    {'number': 27, 'name': 'Divers', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.bqdxaifkgbg", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': 0, 'bossesText': '2 BOSSES (Guelap + Skeor)', 'goldcherry': 0, 'gcText': "Win with 3 Emblems for Cherry", 'gift': 4, 'giftText': "Open the Parasite Hammer chest"},
    {'number': 28, 'name': 'Rail Heist', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.3ym200efcsj1", 'levels': 2, 'levelText': '20 LEVELS', 'bosses': -1, 'bossesText': '1 BOSS (Sheriff in LV 19 - Vengeance!)', 'goldcherry': 0, 'gcText': "Gold w/ 40+ Total Stars for Cherry", 'gift': 0, 'giftText': 'Beat Daring Duo (LV 10)'},
    {'number': 29, 'name': 'Vainger', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.p0h01k3o6apj", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': 4, 'bossesText': '10 BOSSES (5 Big Crawlers [2 in Theta, 1 in Verde, 1 in Latom, 1 in Central Control], 4 Keycode Bosses, Hooper)', 'goldcherry': 0, 'gcText': "Win with 100% completion for Cherry", 'gift': 3, 'giftText': "Obtain ANY Mod"},
    {'number': 30, 'name': 'Rock On! Island', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.safmsa3auhwk", 'levels': 0, 'levelText': '10 LEVELS (Villages don’t count)', 'bosses': 2, 'bossesText': '14 BOSSES (Final Mammoth of each level + each of The Four Emperors)', 'goldcherry': 0, 'gcText': "Perfect All Levels for Cherry", 'gift': 0, 'giftText': "Reach the Dinosaur Village"},
    {'number': 31, 'name': 'Pingolf', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.vxo0i3xw8exe", 'levels': 5, 'levelText': '18 LEVELS (score does not matter)', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 4, 'gcText': "Finish with lowest score for Gold, 0 or less for Cherry", 'gift': 5, 'giftText': 'Get a Hole-in-one'},
    {'number': 32, 'name': 'Mortol II', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.m9m6ufwm3tfu", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': 5, 'bossesText': '4 BOSSES (Minotaur, Giant Chicken, Scorpion, Dark Hearts)', 'goldcherry': 5, 'gcText': "Win with 50+ lives for Cherry", 'gift': 5, 'giftText': 'Activate a switch'},
    {'number': 33, 'name': 'Fist Hell', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.pnt6jrz039v1", 'levels': 2, 'levelText': '5 LEVELS (Gym waves do not count)', 'bosses': 5, 'bossesText': '5 BOSSES (1 at the end of each scare)', 'goldcherry': 1, 'gcText': "Win with 0 continues for Cherry", 'gift': 2, 'giftText': 'Reach Wave 10 in the gym'},
    {'number': 34, 'name': 'Overbold', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.g0gf3ettg987", 'levels': 5, 'levelText': '8 LEVELS', 'bosses': 2, 'bossesText': '1 BOSS (Weebl at end of Round 8)', 'goldcherry': 3, 'gcText': "Finish with $4500 for Cherry (enter with at least $1300)", 'gift': 4, 'giftText': "Beat a $500+ round"},
    {'number': 35, 'name': 'Campanella 2', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.j6gect1b8145", 'levels': 2, 'levelText': '13 LEVELS (2 per world, Burrows I & II are different levels; 3 in Crepelia)', 'bosses': 0, 'bossesText': '7 BOSSES (Rotondo at the end of all worlds but Temple Grounds, Queen Zu, Klord)', 'goldcherry': 1, 'gcText': "Collect all 3 scrolls and enter the secret door in Crepelia III, then escape for Cherry", 'gift': 2, 'giftText': "Get the Friendship Bracelet"},
    {'number': 36, 'name': 'Hyper Contender', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.l1dljga9ntnq", 'levels': 5, 'levelText': '13 LEVELS (8 in Tournament Mode, 5 in Draft Mode - settings do not matter)', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 3, 'gcText': "Beat Level 8 in Tournament Mode (default settings except difficulty) for Gold, do this with 4 different characters for Cherry", 'gift': 2, 'giftText': "Beat 5 fights in Draft Mode (default settings except difficulty)"},
    {'number': 37, 'name': 'Valbrace', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.oswbbeop6wjz", 'levels': 2, 'levelText': '7 LEVELS (Floor 0 is a level!)', 'bosses': 1, 'bossesText': '3 BOSSES (Phantom Knight at Floor 2, Brood Queen at Floor 4, Abyss Lord at Floor 6)', 'goldcherry': 1, 'gcText': "Win with the Red Star Sword for Cherry", 'gift': 4, 'giftText': "Reach 8 in a stat (use up any throne in one stat)"},
    {'number': 38, 'name': 'Rakshasa', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.s4y9y3te0rz1", 'levels': 1, 'levelText': '3 LEVELS (Stages)', 'bosses': 4, 'bossesText': '6 BOSSES (1 mid-boss and 1 end-boss per stage - whenever boss music plays)', 'goldcherry': 2, 'gcText': "Win with 50,000+ points for Cherry", 'gift': 4, 'giftText': "Beat a 3 skull revival minigame"},
    {'number': 39, 'name': 'Star Waspir', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.7sq8svel24rb", 'levels': 2, 'levelText': '5 LEVELS (Waves)', 'bosses': 5, 'bossesText': '5 BOSSES (1 at the end of each wave; must be killed to count)', 'goldcherry': 3, 'gcText': "Win with 300,000+ points for Cherry", 'gift': 5, 'giftText': 'Obtain a 10x multiplier'},
    {'number': 40, 'name': 'Grimstone', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.teliha388pa5", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': 0, 'bossesText': '20 BOSSES (any encounter against a unique enemy that plays the boss theme)', 'goldcherry': 0, 'gcText': "Win with all posse members alive for Cherry", 'gift': 0, 'giftText': "Reach EXP Level 10"},
    {'number': 41, 'name': 'Lords of Diskonia', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.xbly0d56i1ai", 'levels': 0, 'levelText': '10 LEVELS (Campaign missions)', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 0, 'gcText': "Get a streak of 3 in Streak Mode for Cherry", 'gift': 0, 'giftText': "Beat Level 5"},
    {'number': 42, 'name': 'Night Manor', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.6oosvnywnzjy", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': 2, 'bossesText': '1 BOSS (The Killer)', 'goldcherry': 5, 'gcText': "Use the fungicide on the fungi in the basement for Cherry", 'gift': 5, 'giftText': "Escape the killer once"},
    {'number': 43, 'name': "Elfazar's Hat", 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.svy2u9f6xjbc", 'levels': 1, 'levelText': '6 LEVELS (1 per stage + cherry boss)', 'bosses': 5, 'bossesText': '9 BOSSES (Tree + Josie in Stage I, Tank + Nan Noon in Stage III, Necromancer + Grib + Elfazar in Stage IV, Zalfador in Stage V, Zalcore)', 'goldcherry': 1, 'gcText': "Beat Zalcore with no continues for Cherry", 'gift': 3, 'giftText': "Earn a life at the end of a stage by collecting tickets"},
    {'number': 44, 'name': 'Pilot Quest', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.v5une3hppo7", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': 3, 'bossesText': '6 BOSSES (Big Borlg, Unktomi, 3 Dungeon Bosses, Nozzlo)', 'goldcherry': 0, 'gcText': "Defeat Nozzlo and escape for Cherry (but probably never even attempt this)", 'gift': 2, 'giftText': "Defeat the Spider"},
    {'number': 45, 'name': 'Mini & Max', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.4dzoenuxjg2", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': 4, 'bossesText': '3 BOSSES (Water Bear, Cockroach, Gearface)', 'goldcherry': 1, 'gcText': "Defeat Gearface for Gold, give Pongo 1000 Shinies for Cherry", 'gift': 3, 'giftText': "Collect 100+ Shinies"},
    {'number': 46, 'name': 'Combatants', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.mrza1tvrx37u", 'levels': 2, 'levelText': '13 LEVELS (Nemuru’s way doesn’t count)', 'bosses': -1, 'bossesText': '1 BOSS (This is it!)', 'goldcherry': 0, 'gcText': "Complete This Is It! for Gold, all 12 missions for Cherry", 'gift': 1, 'giftText': "Slay a Spider"},
    {'number': 47, 'name': 'Quibble Race', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.jsgy0uy4djes", 'levels': -2, 'levelText': '0 LEVELS', 'bosses': -2, 'bossesText': '0 BOSSES', 'goldcherry': 5, 'gcText': "Have the most money after a 6 round game for Gold ($10,000+ for Cherry)", 'gift': 4, 'giftText': "Have your sponsored Quibble win a race"},
    {'number': 48, 'name': 'Seaside Drive', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.rhoxzipdrd5k", 'levels': 1, 'levelText': '4 LEVELS (Stages)', 'bosses': 3, 'bossesText': '4 BOSSES (1 per stage)', 'goldcherry': 1, 'gcText': "Win with 300,000+ points for Cherry (must perfect Stage 3)", 'gift': 3, 'giftText': "Collect a coin from a bonus game (beat a stage deathless)"},
    {'number': 49, 'name': 'Campanella 3', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.9yur4dkj6bcv", 'levels': 3, 'levelText': '20 LEVELS (4 waves per world)', 'bosses': 3, 'bossesText': '5 BOSSES (Galbrain, Robopoke, Joe Pulp, Eggsaber, Queen Zu)', 'goldcherry': 0, 'gcText': "Win with 1,500+ points for Cherry", 'gift': 3, 'giftText': "Earn a continue in the bonus game"},
    {'number': 50, 'name': 'Cyber Owls', 'docLink': "https://docs.google.com/document/d/1RK6UH8mte79lF7yobr9yvkdpMHINBRBRV3hjJVb4MIk/edit?tab=t.38ue9vlvgbdd", 'levels': 1, 'levelText': '5 LEVELS (1 per character, Antarctica)', 'bosses': 4, 'bossesText': '8 BOSSES (1 per character, 4 in Antarctica)', 'goldcherry': 0, 'gcText': "Win with no deaths for Cherry", 'gift': 4, 'giftText': "Rescue an owl after failing a mission"}
]

const textReplace = {
    5: '★',
    4: '+',
    3: '●',
    2: '~',
    1: '⁄',
    0: '×',
    '-1': '>',
    '-2': '-'
}

var lastSort = 'number'
var visibleSymbols = true

function regenerate(){
    var baseTable = document.getElementById('games-info')
    var tableBody = document.querySelector('tbody')
    tableBody.remove()
    tableBody = document.createElement('tbody')
    for (var i = 0; i < games.length; i++) {
        const row = document.createElement('tr')

        const outerNum = document.createElement('td')
        const num = document.createElement('div')
        num.innerText = games[i].number
        num.classList.add('cell')
        num.classList.add('number')
        outerNum.appendChild(num)
        row.appendChild(outerNum)

        const outerName = document.createElement('td')
        const nameLink = document.createElement('a')
        nameLink.href = games[i]?.docLink
        nameLink.target = '_blank'
        const name = document.createElement('div')
        name.innerText = games[i].name
        name.classList.add('name')
        nameLink.appendChild(name)
        outerName.appendChild(nameLink)
        row.appendChild(outerName)

        const outerLevels = document.createElement('td')
        const levels = document.createElement('div')
        const levelHelper = document.createElement('div')
        levelHelper.innerText = textReplace[games[i].levels]
        levels.title = games[i]?.levelText
        levels.classList.add('cell')
        levels.classList.add('icon')
        levels.classList.add('s'+games[i].levels)
        levelHelper.classList.add('t'+games[i].levels)
        levelHelper.classList.add('sym')
        if(!visibleSymbols) { levelHelper.classList.add('hidden') }
        levels.appendChild(levelHelper)
        outerLevels.appendChild(levels)
        row.appendChild(outerLevels)

        const outerBosses = document.createElement('td')
        const bosses = document.createElement('div')
        const bossHelper = document.createElement('div')
        bossHelper.innerText = textReplace[games[i].bosses]
        bosses.title = games[i]?.bossesText
        bosses.classList.add('cell')
        bosses.classList.add('icon')
        bosses.classList.add('s'+games[i].bosses)
        bossHelper.classList.add('t'+games[i].bosses)
        bossHelper.classList.add('sym')
        if(!visibleSymbols) { bossHelper.classList.add('hidden') }
        bosses.appendChild(bossHelper)
        outerBosses.appendChild(bosses)
        row.appendChild(outerBosses)

        const outerGC = document.createElement('td')
        const goldcherry = document.createElement('div')
        const gcHelper = document.createElement('div')
        gcHelper.innerText = textReplace[games[i].goldcherry]
        goldcherry.title = games[i]?.gcText
        goldcherry.classList.add('cell')
        goldcherry.classList.add('icon')
        goldcherry.classList.add('s'+games[i].goldcherry)
        gcHelper.classList.add('t'+games[i].goldcherry)
        gcHelper.classList.add('sym')
        if(!visibleSymbols) { gcHelper.classList.add('hidden') }
        goldcherry.appendChild(gcHelper)
        outerGC.appendChild(goldcherry)
        row.appendChild(outerGC)

        const outerGift = document.createElement('td')
        const gift = document.createElement('div')
        const giftHelper = document.createElement('div')
        giftHelper.innerText = textReplace[games[i].gift]
        gift.title = games[i]?.giftText
        gift.classList.add('cell')
        gift.classList.add('icon')
        gift.classList.add('s'+games[i].gift)
        giftHelper.classList.add('t'+games[i].gift)
        giftHelper.classList.add('sym')
        if(!visibleSymbols) { giftHelper.classList.add('hidden') }
        gift.appendChild(giftHelper)
        outerGift.appendChild(gift)
        row.appendChild(outerGift)

        tableBody.appendChild(row)
    }
    baseTable.appendChild(tableBody)

}

function sortGames(key, reversed) {
    if (lastSort == key) {
        reversed = !reversed
        lastSort = 'reverse'
    }
    else {
        lastSort = key
    }
    if (key=='name') {
        games.sort((a, b) => a['name'].localeCompare(b['name']))
        if(reversed){games.reverse()}
    }
    else {
        if(reversed){
            games.sort((a, b) => b[key] - a[key] || a['name'].localeCompare(b['name']))
        }
        else{
            games.sort((a, b) => a[key] - b[key] || a['name'].localeCompare(b['name']))
        }
    }
    console.log("sorted by " + key)
    regenerate()
}

function toggleSymbols() {
    const symbols = document.querySelectorAll(".sym")
    symbols.forEach((item) => {
        item.classList.toggle("hidden")
    })
    visibleSymbols = !visibleSymbols
}

regenerate()

