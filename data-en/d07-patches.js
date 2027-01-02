// Crimson-Desert-Wiki — Datenbestand, am 23.08.2026 aus index.html ausgelagert.
// REIHENFOLGE IST TRAGEND: Bloecke referenzieren frueher definierte (TDZ) — nicht umsortieren,
// Datei laedt als klassisches Script-Tag (src) VOR dem Hauptscript in index.html.
// Enthaelt: PATCHES, MINIGAMES, ENEMY_IMGS, ENEMIES, BEST_PH_PAL, NPC_PAL, QLG, NPC_IMGS, NPC_IMGS_CDN, NPCS
const PATCHES=[
  {ver:"2.07.03",kurz:"Winter Festival tree crash fixed.",date:"17.12.2026",tipp:"You can move the Cozy Winter Festival Tree and the Dazzling Winter Festival Tree again. In Housing mode, look under Gardens for the trees and under Boxes for the gift stacks.",size:"Hotfix for all platforms, released on 17.12.2026 at 11:40 UTC per the notice, i.e. 12:40 CET (boardNo 173), just under 12 hours after 2.07.02. 1 bug fix, no new content: a crash when moving the new Winter Festival Trees in the housing system. No download size, no build number.",features:[
    {cat:"Bug fixes",items:[
      "Fixed: In the <b>housing system</b>, the game occasionally crashed when moving the <b>Cozy Winter Festival Tree</b> (<em>Cozy Winter Festival Tree</em>) and the <b>Dazzling Winter Festival Tree</b> (<em>Dazzling Winter Festival Tree</em>). Both trees were only added with 2.07.02."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX, Epic Games Store and Mac App Store: <em>patch available now</em> (state of the notice when retrieved on 02.01.2027; on 18.12. XBOX and Mac App Store were still in preparation). No download size, no build number.",
      "Known issues: The official list (boardNo 68, checked 02.01.2027) no longer lists the Winter Festival Tree crash. Pearl Abyss removed the item without changing the list's timestamp (17.12.2026, 06:40 UTC). Pearl Abyss keeps the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.07.03, Pearl Abyss, 17.12.2026 11:40 UTC (boardNo 173), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.07.02",kurz:"Royal Trading every 3 in-game days.",date:"17.12.2026",tipp:"When Royal Trading opens, check the notice at the court first. It lists the requested goods, the price and the quantity limit. Pack only what you need. Back alley shops also buy unpackaged trade goods.",size:"Hotfix for all platforms, released on 17.12.2026 at 00:00 UTC per the notice, i.e. 01:00 CET (boardNo 172; Steam 06:04 UTC). Despite the hotfix title it brings new features: Royal Trading every 3 days instead of 7 with new unlock conditions, Uriel, Grano and Varke easier to recruit, additional skills for Honorary Greymanes, 5 new back alley shops, Winter Festival decorations and 4 bug fixes. No download size, no build number.",features:[
    {cat:"Royal Trading",items:[
      "New unlock conditions for <b>Royal Trading</b> (<em>Royal Trading</em>), each permanent once met: <b>Varnia</b> after visiting the region for the first time, <b>Hernand</b> after the quest “The End of Greed” (<em>The End of Greed</em>), <b>Demeniss</b> after the quest “Bloodstained Throne” (<em>Bloodstained Throne</em>), <b>Delesyia</b> after the quest “Foreboding Shadow” (<em>Foreboding Shadow</em>).",
      "Royal Trading now opens every <b>3 days instead of 7</b>.",
      "A notification now appears when Royal Trading opens.",
      "Fixed: Royal Trading ended immediately if a quest was completed while it was open."
    ]},
    {cat:"Greymanes, back alley shops and furniture",items:[
      "<b>Uriel</b>, <b>Grano</b> and <b>Varke</b>, who were previously hard to recruit, now appear near the places where their quests end: Uriel in <b>Senia</b> after “Missing Relic” (<em>Missing Relic</em>), Grano at the <b>Redfox Trading Post</b> (<em>Redfox Trading Post</em>) after “Broken Silence” (<em>Broken Silence</em>), Varke at <b>Torchlight Cabin</b> (<em>Torchlight Cabin</em>) after “Legendary Animals” (<em>Legendary Animals</em>).",
      "<b>Honorary Greymanes</b> (<em>Honorary Greymanes</em>) have gained additional skills such as logging and crafting.",
      "<b>Back alley shops</b> (<em>back alley shops</em>) carry new items and now also buy <b>unpackaged trade goods</b>. In addition, there are 5 new back alley shops. <span style='color:var(--gdim)'>The notice does not name their locations; they are on the Vendors page, card \"Five New Back Alley Shops\".</span>",
      "Some furniture shops now sell the <b>Cozy Winter Festival Tree</b> (<em>Cozy Winter Festival Tree</em>), the <b>Dazzling Winter Festival Tree</b> (<em>Dazzling Winter Festival Tree</em>) and <b>Gift Boxes</b> (<em>Gift Boxes</em>) for the housing system. <span style='color:var(--gdim)'>In the game, these are three stacks of gifts for the Winter Festival. Shops and prices are on the DLC page, card \"Winter Festival Furniture\".</span> A crash when moving the two trees was fixed with 2.07.03."
    ]},
    {cat:"Additional bug fixes",items:[
      "Fixed: After taking part in the <b>Darkhooves Grand Prix</b> (<em>Darkhooves Grand Prix</em>), other horse races could no longer be won.",
      "Fixed: “Store selected items” (<em>Store selected items</em>) could not be used in private storage.",
      "Fixed: Bows, guns, ship cannons and similar weapons played no sound effects."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch available now</em>. Mac App Store: <em>currently in preparation</em> (state of the notice when retrieved on 02.01.2027; its successor 2.07.03 is available in the Mac App Store; on 17.12. XBOX was still in preparation). No download size, no build number.",
      "Known issues: The official list (boardNo 68) was updated on 17.12.2026 at 06:40 UTC. New on it: possible crashes when moving the two Winter Festival Trees (fixed with 2.07.03 and since removed from the list) and reef and shop icons that appear too small aboard a ship (DLC). Pearl Abyss keeps the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.07.02, Pearl Abyss, 17.12.2026 00:00 UTC (boardNo 172), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.07.01",kurz:"Crash and shotgun sound fixes.",date:"11.12.2026",tipp:"If the game occasionally crashes or the shotgun sounds off, check your game version. This hotfix addresses both problems.",size:"Hotfix for all platforms, released on 11.12.2026 at 08:40 UTC per the notice, i.e. 09:40 CET (boardNo 168; Steam 08:43 UTC). 2 bug fixes, no new content: occasional crashes and the unnatural sound of the shotgun. No download size, no build number.",features:[
    {cat:"Bug fixes",items:[
      "Fixed: The game occasionally crashed.",
      "Fixed: The sound effects of the <b>shotgun</b> (<em>shotgun</em>) sounded unnatural."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch available now</em>. Mac App Store: <em>currently in preparation</em> (state of the notice when retrieved on 24.12.2026; the later hotfix 2.07.03 is available in the Mac App Store; on 11.12. XBOX was still in preparation). No download size, no build number.",
      "Known issues: The official list (boardNo 68) still shows the state of 10.12.2026, 05:20 UTC (checked 11.12.2026); none of the bugs fixed here were on it. Pearl Abyss keeps the full list in the notice “Crimson Desert Known Issues” (boardNo 68).",
      "Source: official patch notes version 2.07.01, Pearl Abyss, 11.12.2026 08:40 UTC (boardNo 168), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.07.00",kurz:"Castles take 7 in-game days to build.",date:"10.12.2026",tipp:"To claim Flame Knights' Castle, complete “A Memory Beyond Ashes”. Check your construction order after updating. The change in requirements can cancel an order already in progress. Allow 7 in-game days for construction.",size:"Regular patch for all platforms, released on 10.12.2026 at 04:55 UTC per the notice, i.e. 05:55 CET (boardNo 167; Steam 05:02 UTC). Without the title suffix “All Platforms Hotfix”. Around 60 items: important NPCs as wedding guests, castle construction in 7 in-game days, up to 100 Honorary Greymanes, new path tools and many fixes in the housing system and in “Free Building” mode, new sources for furniture, a changed ownership condition for Flame Knights' Castle as well as crash and quest fixes. No download size, no build number.",features:[
    {cat:"New content and improvements",items:[
      "Important NPCs now attend a <b>wedding</b> as guests.",
      "Paths can be placed and demolished in more ways in the <b>housing system</b>.",
      "In <b>“Free Building”</b> mode, the horizontal position of doors and windows can now be adjusted more precisely.",
      "<b>Castle construction</b> now takes 7 in-game days.",
      "The furnishing shop of <b>Drakesfall Castle</b> (<em>Drakesfall Castle</em>) now sells the furniture that was previously sold at Flame Knights' Castle.",
      "<b>Unpacked trade goods</b> obtained on the ocean can now be sold at the <b>Black Market</b> (<em>Trade Goods Black Market</em>).",
      "<b>Wainwrights</b> (<em>Wainwright</em>) that previously sold nothing now carry goods.",
      "New way to obtain <b>knowledge about Thornvine monsters</b> (<em>Thornvine</em>).",
      "World map: The focus on a quest icon is kept when changing the map scale. When the map is opened from the Adventure Journal, the icon is also visible at scales that would otherwise hide it.",
      "When storing items in the <b>Collectibles Storage</b>, the focus now stays on the inventory.",
      "NPCs now move more naturally on ramps and slopes.",
      "The design and presentation of the <b>death notification</b> have been reworked.",
      "The maximum number of <b>Honorary Greymanes</b> (<em>Honorary Greymanes</em>) that can be recruited rises from 30 to <b>100</b>.",
      "Completed <b>bounty notices</b> now show a completion mark via “Examine” or “Details”.",
      "<b>Rare ships</b> now have a yellow frame on the map.",
      "The world map icon of the <b>Southern Quarry</b> is now a quarry icon.",
      "Items registered as housing furniture no longer show a house icon in the inventory and in tooltips."
    ]},
    {cat:"Furniture, Flame Knights' Castle and vendors",items:[
      "Furniture previously sold at the <b>Provisioner's Shop</b> (<em>Provisioner's Shop</em>) is now sold by furniture merchants.",
      "New sources for previously unobtainable furniture: <b>Timberham Wardrobe</b> (<em>Timberham Wardrobe</em>) from Vincent at the Timberham Sawmill furniture shop; <b>Slim-Legged Table</b> and <b>Rustic Wood Table</b> (<em>Slim-Legged Table, Rustic Wood Table</em>) from Eirik at the Beighen Furniture shop (German version: “Erik”); <b>The Sitting Lion</b> (<em>The Sitting Lion</em>) from Barnaby at the Salt Road Trading Post furniture shop.",
      "<b>Pailunese Chalice of Oaths</b> (<em>Pailunese Chalice of Oaths</em>) can be placed in the housing system with the matching knowledge.",
      "New ownership condition for <b>Flame Knights' Castle</b>: instead of the quest “From the Ashes” (<em>From the Ashes</em>), it is now the quest <b>“A Memory Beyond Ashes”</b> (<em>A Memory Beyond Ashes</em>). A castle construction already in progress may be cancelled as a result.",
      "Fixed: The <b>Cannon Blacksmith</b> left Flame Knights' Castle as soon as the housing system became available there, and his wares were then no longer obtainable. While he is at the castle, he sells the <b>Steel Blaster</b> (<em>Steel Blaster</em>) and the <b>Bismuth Two-Handed Cannon</b> (<em>Bismuth Two-Handed Cannon</em>); once the housing system is available, both can be bought at the Greymanes Equipment Shop or the Camp Equipment Shop, which can be placed in the castle."
    ]},
    {cat:"Bug fixes for Housing and Free Construction",items:[
      "Fixed: Fences only appeared in the “All” category of the housing system, not in their own category (English <em>fences</em>, the German version says “walls”).",
      "Fixed: Some placeable items such as shelters did not follow the cursor properly when moved.",
      "Fixed: After changing the room size and repainting the floor, the displayed cost sometimes differed from the amount actually paid.",
      "Fixed: Doors could not be opened properly when a rug was placed right next to them.",
      "Fixed: “Fill Paths” in the regular housing system sometimes placed unnatural paths on tiles overlapping the house.",
      "Fixed (Free Building): “Registration required” notice when selecting a floor or ceiling; paths could not be placed despite sufficient Camp Funds; disappearing paths or an incorrect preview; resizing with the mouse not shown in the preview; valid positions marked red during continuous placement.",
      "Fixed: In some regions such as <b>Estra Island</b>, items placed in “Free Building” mode did not stay fixed in place."
    ]},
    {cat:"Quest and world fixes",items:[
      "Fixed: No loot appeared after defeating <b>Gwen Kraber</b> and liberating <b>Roothold</b> (<em>Roothold</em>).",
      "Fixed: The sub-mission “Build a Small Sailing Ship” of the mission <b>“A Call from Beyond the Horizon”</b> (<em>A Call from Beyond the Horizon</em>) sometimes could not be completed.",
      "Fixed: The quest <b>“Legendary Hunter”</b> did not progress after defeating Gareth and obtaining “Trace of the Legendary Hunter”, not even after raising trust with Gareth.",
      "Fixed: The <b>dice challenge</b> did not appear if the mind games challenge had already been completed.",
      "Fixed: Reaching <b>Trust 100</b> with an NPC gave no reward.",
      "Fixed: Pets at the player residence in the <b>Pailune</b> region disappeared when mounting or dismounting in front of the residence.",
      "Fixed: <b>Mangalica</b> pigs (<em>Mangalica</em>) did not eat feed. In addition, butchering Mangalica pigs now yields more items.",
      "Fixed: Trade routes on the world map did not match the actual routes; in the map filter, some lists stayed expanded after “Collapse All”.",
      "Fixed: Revival could take place at locations with enemies nearby.",
      "Fixed: <b>Weapon Throw</b> did not work properly with the <b>Lumen Sword</b> in the left hand.",
      "Fixed: [Oongka] Oongka's <b>Kuku Rocket Pack</b> swayed unnaturally when riding Blackstar, horses and other mounts."
    ]},
    {cat:"Technical changes, controls and UI",items:[
      "Fixed: [PS5] Crash on the character loading screen when starting the game.",
      "Fixed: [XBOX Series S] Crash caused by memory issues while loading.",
      "Fixed: Save files with far-advanced progress could freeze while loading or interfere with movement and interactions.",
      "Fixed: UI flickering when interacting with NPCs via L1/LB/Ctrl; a weapon could be drawn while on an underwater mount; missing highlighting in Photo Mode.",
      "Partially fixed: The Collectibles Storage also showed items that cannot be stored there.",
      "Fixed: Icons of unlearned skills looked unnatural; iron chains sometimes swung unusually fast.",
      "Fixed localization errors in all languages."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch available now</em>. Mac App Store: <em>currently in preparation</em> (state of the notice when retrieved on 10.12.2026). No download size, no build number.",
      "Known issues: The official list (boardNo 68) was updated on 10.12.2026 at 05:20 UTC, 25 minutes after the patch. Pearl Abyss keeps the full list in the notice “Crimson Desert Known Issues” (boardNo 68).",
      "Source: official patch notes version 2.07.00, Pearl Abyss, 10.12.2026 04:55 UTC (boardNo 167), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.06.01",kurz:"Climbing works again without the DLC.",date:"30.11.2026",tipp:"After sinking a pirate ship, you no longer need to enter the wreck to reach the Drifting Boxes. This fixes the bug that caused the reward to appear inside the ship.",size:"Hotfix for all platforms, released on 30.11.2026 at 12:55 UTC per the notice, i.e. 13:55 CET (boardNo 164; Steam 12:57 UTC). 5 bug fixes, no new content: graphics (yellow tint in shadows, blurry pupils, blurry interaction UI), climbing without the DLC and the Drifting Boxes from pirate ships. No download size, no build number.",features:[
    {cat:"Bug fixes",items:[
      "Fixed: Yellow tones stood out too strongly in <b>shadows</b> (<em>noticeable yellow tint in shaded areas</em>).",
      "Fixed: Without the <b>DLC</b>, characters could not properly <b>climb</b> walls and other terrain objects.",
      "Fixed: The <b>interaction UI</b> was occasionally displayed blurry.",
      "Fixed: Characters' <b>pupils</b> appeared blurry in certain situations.",
      "Fixed: <b>\"Drifting Boxes\"</b> (<em>Drifting Box</em>), the reward for destroying a <b>pirate ship</b>, appeared inside the ship."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX, Epic Games Store and Mac App Store: <em>patch available now</em> (state of the notice when retrieved on 24.12.2026; on 01.12. the Mac App Store was still in preparation). No download size, no build number.",
      "Known issues: The official list (boardNo 68) still shows the status of 26.11.2026, 15:00 UTC (checked 01.12.2026); none of the bugs fixed here were on it. Pearl Abyss keeps the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.06.01, Pearl Abyss, 30.11.2026 12:55 UTC (boardNo 164), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.06.00",kurz:"Place extra furniture with Camp Funds.",date:"26.11.2026",tipp:"Register each furnishing once. You can then spend Camp Funds to place additional copies. Furniture you have already placed is registered automatically.",size:"Regular patch for all platforms, released on 26.11.2026 at 12:20 UTC per the notice, i.e. 13:20 CET (boardNo 163; Steam secondary release not until 14:22 UTC). Without the title suffix \"Hotfix for all platforms\". Approx. 50 items, focused on an overhaul of the housing system: placeable items are registered once and can then be placed any number of times for Camp Funds, placement costs and facility levels were recalculated. Also the Dewhaven Shotgun at the vendor, upgradable cooking utensils, a toned-down Gigantified Titan and 24 bug fixes. No download size, no build number.",features:[
    {cat:"Housing and placeable items",items:[
      "<b>Placeable items</b> can now be placed without owning them: once registered, additional copies can be set up for <b>Camp Funds</b>. Furniture that is already placed is registered automatically.",
      "Anyone who had placed two or more copies of the same furniture gets the purchase price refunded in Camp Funds for all but one.",
      "<b>Rare placeable items</b> that were previously limited to one copy can also be placed multiple times after registration.",
      "Unplaced furniture can be sold at the <b>Furniture Shop</b>.",
      "The <b>placement costs</b> were adjusted. They depend on the management-related values, the size and the value type of the item: the greater the contribution to the management facility, the more expensive.",
      "The cap on <b>placement points</b> of management facilities and the management values of placeable items were adjusted. The requirements for a <b>facility level</b> are now ten times as high, and the management values of items rose in a similar ratio. Placement points, level and daily operating costs may change after the patch, even without any change to your own layout.",
      "Management values of some rare placeable objects and props were adjusted.",
      "New in the regular housing system and in <b>\"Free Build\"</b> mode: the <b>\"Fill Area\"</b> function, which makes it easier to place and remove paths over larger areas.",
      "The <b>\"Simple Wooden Toilet\"</b> (<em>Portable Wooden Toilet</em>) and the <b>\"Storage Depot\"</b> (<em>Supply Storage</em>) can now be used as placeable items.",
      "In the housing system, you can choose the area a <b>wallpaper</b> is applied to.",
      "If the housing system has multiple interaction targets, switch between them with the <b>D-pad</b>."
    ]},
    {cat:"Additional content",items:[
      "Items obtained via <b>Add-ons</b> can now be stored in the <b>Storage</b>.",
      "The <b>Visione items</b> sold in the shop have been recategorized from \"Key Items\" to \"Items\".",
      "The <b>\"Dewhaven Shotgun\"</b> (<em>Dewhaven Shotgun</em>) can now be bought from <b>Cannon Blacksmith Forrex</b> at the Rustfield Scrapyard in Dewhaven (<em>Rustfield Scrapyard, Dewhaven</em>).",
      "<b>Cooking utensil gear</b> received as a management reward can now be upgraded to the next tier.",
      "The remaining time until restock is now shown for the goods of the <b>Wagon Workshop</b>."
    ]},
    {cat:"Controls, combat, graphics and localization",items:[
      "Fixed: The acceleration of the <b>Propulsion Breathing Device</b> (<em>Propulsion Breathing Device</em>) did not adjust when the run button was rebound.",
      "The difficulty of the attack patterns of the <b>Gigantified Titan</b> (<em>Gigantified Titan</em>) was adjusted.",
      "New option: With <b>Frame Generation</b> enabled, the sharpness enhancement can be turned on or off.",
      "Fixed localization errors in all languages, improved translation quality overall."
    ]},
    {cat:"Bug fixes",items:[
      "Fixed: Crew members went to the camp after an <b>Exploration Mission</b> if their number exceeded the ship's capacity.",
      "The unobtainable knowledge <b>\"Wagon Lamp\"</b> (<em>Wagon Lamp</em>) was removed from the knowledge list.",
      "Fixed: Some items appeared to overlap with the character's body.",
      "Fixed: The <b>beard</b> looked unnatural in certain cases when adjusting its length.",
      "Fixed: Contribution was not refunded when building a <b>castle</b> during outpost protection.",
      "Fixed: In the worker list of certain missions, only some Greymanes contribution workers appeared.",
      "Fixed: The quest list of <b>Samora Island</b> was displayed incorrectly.",
      "Fixed: In the <b>Garden of Trials</b> (<em>Garden of Trials</em>), the screen stayed black in certain cases.",
      "Fixed: The health buff from the <b>Rematch with Ludvig</b> stayed active permanently.",
      "[Oongka/Damiane] Fixed: The <b>Greymanes' furnishing shop</b> could not be used.",
      "[Oongka/Damiane] Fixed: The Axiom Bracelet was briefly visible when using <b>\"Nature's Retribution\"</b> (<em>Nature's Retribution</em>).",
      "[Oongka] Fixed: With \"Bare Hands\" in the secondary weapon slot, a Light Attack after an unarmed attack triggered another bare-handed attack regardless of the weapon. <span style='color:var(--gdim)'>Note: The German version describes this as a martial arts attack, the English version as an unarmed one.</span>",
      "[Oongka] Fixed: Appearance looked unnatural when removing the <b>cloak</b> after wearing certain equipment.",
      "[Damiane] Fixed: <b>Tattoos and makeup</b> were reset after defeating Bastier.",
      "When dismounting the <b>A.T.A.G.</b> on the water surface, the character no longer sinks into the water.",
      "When steering the <b>Phantom Ship</b> (<em>Phantom Ship</em>), fog and smoke on deck no longer obstruct the view.",
      "The sails of the <b>Assault Ship of the East</b> (<em>Assault Ship of the East</em>) can no longer be removed after being equipped.",
      "Fixed: In <b>\"Free Build\"</b> mode, whether furniture can be placed was determined incorrectly.",
      "Fixed: When loading \"Free Build\", previously deleted rooms reappeared.",
      "Fixed: The map filter <b>\"Relic Exchange\"</b> did not work.",
      "Fixed: Crew members could not fish in certain cases.",
      "Fixed: In <b>Pailune</b>, a certain NPC occasionally came out of the ground.",
      "A changed <b>voice language</b> only takes effect after quitting and restarting the game.",
      "Fixed: When discovering house plots in <b>Pragma</b> and on <b>Estra Island</b>, the associated outpost was not activated."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX, Epic Games Store and Mac App Store: <em>patch available now</em> (state of the notice when retrieved on 24.12.2026; on 27.11. the Mac App Store was still in preparation). No download size, no build number.",
      "Known issues: The official list (boardNo 68) was updated on 26.11.2026 at 15:00 UTC and counts 14 items in the German version, 13 in the English version. No longer listed are the incorrectly displayed faction quest information (fixed with 2.05.01) and the mount that disappears after the Garden of Trials. Pearl Abyss maintains the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.06.00, Pearl Abyss, 26.11.2026 12:20 UTC (boardNo 163), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.05.01",kurz:"Read treasure maps in your inventory.",date:"19.11.2026",tipp:"Select a treasure map or wanted poster in your inventory, open Details and choose Examine. For books, you need to have acquired the corresponding Knowledge first.",size:"Hotfix for all platforms, released on 19.11.2026 at 05:00 UTC, i.e. 06:00 CET (boardNo 161). 19 items: three improvements and 16 bug fixes, no new content. Focus areas are the inventory, cutscenes and equipment, several stuck quests, Free Build, and the UI display. No download size, no build number.",features:[
    {cat:"Improvements",items:[
      "<b>Treasure maps, wanted posters, books</b> and other items can now be inspected directly in the inventory: \"Details\" > \"Inspect\". Books only if the knowledge of the respective book has already been obtained.",
      "When <b>dyeing</b> and <b>cutting hair</b>, the camera can be rotated by dragging with the mouse across the entire screen, no longer just in a partial area.",
      "The unnatural movement of the <b>upper body when starting to walk</b> was improved."
    ]},
    {cat:"Bug fixes",items:[
      "Fixed: Some <b>underwater vehicles</b> did not accelerate when the control method (Movement) was set to \"Classic\".",
      "[Damiane] Fixed: <b>\"Skystep\"</b> (<em>Skystep</em>) occasionally did not execute properly.",
      "Fixed: <b>Kutum</b> did not attack in certain situations.",
      "Fixed: Equipment other than the main weapon was not re-equipped after a <b>cutscene</b> ended if it had been drawn when the cutscene started.",
      "Fixed: After starting certain quests, it was no longer possible to switch to a different <b>character</b>.",
      "Fixed: In the quest <b>\"Shackles of Fate\"</b> (<em>Shackles of Fate</em>), you occasionally fell while hanging from <b>Blackstar</b> (<em>Blackstar</em>) and performing \"Resist\".",
      "Fixed: During the quest <b>\"Bloodstained Throne\"</b> (<em>Bloodstained Throne</em>), it was not possible to talk to some NPCs.",
      "Fixed: Some <b>quest items</b> could not be obtained while building <b>Flame Knights' Castle</b> (<em>Flame Knights’ Castle</em>) and <b>Drakesfall Castle</b> (<em>Drakesfall Castle</em>).",
      "Fixed: The <b>UI</b> was occasionally displayed incorrectly when selecting \"Show Information\" in certain quests.",
      "Fixed: In <b>\"Free Build\"</b> mode, some items could not be placed.",
      "Fixed: In <b>\"Free Build\"</b> mode, some areas of the <b>housing system</b> were smaller than intended.",
      "Fixed: The <b>upgrade level</b> of key items equipped by Greymanes was displayed incorrectly.",
      "Fixed: When discarding several copies of the same item from the <b>\"Kuku Iron Pot\"</b> (<em>Kuku Pot</em>) at once, only one copy was discarded and the remaining ones disappeared.",
      "Fixed: Some <b>ocean knowledge entries</b> were displayed as \"???\".",
      "Fixed: Certain <b>map icons</b> were occasionally not displayed.",
      "Fixed: The information on <b>faction quests</b> was not displayed properly."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>currently being prepared</em> (status of the notice when retrieved on 20.11.2026). No download size, no build number.",
      "Known issues: The official list (boardNo 68) still shows the status of 13.11.2026, 08:10 UTC, with 15 items in the German version (checked 20.11.2026). One of them, the incorrectly displayed <b>faction quest information</b>, is reported as fixed in this patch and is still listed there. <span style='color:var(--gdim)'>Note: The list apparently was not updated for the patch; this says nothing about the bug itself.</span> Pearl Abyss keeps the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.05.01, Pearl Abyss, 19.11.2026 05:00 UTC (boardNo 161), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.05.00",kurz:"Buy extra Harpoon Guns on the coast.",date:"13.11.2026",tipp:"Once you have acquired your first Harpoon Gun, you can buy more from Fishing Dock Vendors near the sea. After defeating Leviakan, you can also get Leviakan's Scales on Bergel Island.",size:"First larger patch after the hotfix series for the DLC, released on 13.11.2026 at 05:50 UTC, i.e. 06:50 CET (boardNo 157; Steam secondary release 05:59 UTC). Without the title suffix \"Hotfix for all platforms\". The DLC \"Charting the Unknown\" is thus also released for Mac. 69 items: free building and housing system, diving, seafaring, quest blockers, \"Retry\" from the last phase for three bosses, Leviakan's Scales on Bergel Island, the Harpoon Gun at the vendor. No download size, no build number.",features:[
    {cat:"What's new",items:[
      "The DLC <b>\"Charting the Unknown\"</b> is now also available for <b>Mac</b>. It can be purchased and downloaded via the \"Buy DLC\" menu on the title screen."
    ]},
    {cat:"Contents",items:[
      "Fixed: Items equipped by <b>Greymanes</b> were duplicated.",
      "New: After first obtaining it, the <b>Harpoon Gun</b> (<em>Harpoon Gun</em>) can also be bought from the vendor at fishing spots near the sea.",
      "Fixed: The <b>upgrade levels</b> of equipment from the pre-order bonus or the Deluxe Edition were reset when an account without access rights to these items saved and loaded.",
      "The position of <b>Arimazar</b> was changed. <span style='color:var(--gdim)'>Note: The English version spells it <em>Arimuzar Village</em>.</span>",
      "The number of enemy creatures in the <b>Central Waters</b>, the <b>Great Coral Reef</b> and the <b>Great Rocky Reef</b> was reduced (<em>Central Waters, Great Coral Reef, Great Rocky Reef</em>).",
      "Fixed: After the mission \"Return to your comrades\", talking to <b>Torstein</b> was not possible, so the mission \"Investigate the situation before and after Pailune\" could not be continued. <span style='color:var(--gdim)'>Note: The English version calls the mission <em>Check the situation in Pailune</em>.</span>",
      "Fixed: The number of Greymanes was not updated after dismissing an <b>Honorary Greymane</b>.",
      "New: In certain <b>boss fights</b>, \"Retry\" now starts at the last reached phase of the fight. Per the notice (spoiler), this affects: <b>Awakened Ludvig</b>, <b>Lava Myurdin</b> and <b>Awakened Bastier</b>.",
      "New: <b>Canine Charter's Diving Helm</b> and <b>Canine Charter's Diving Suit</b> can be crafted at the workbench (<em>Canine Charter's Diving Helm / Diving Suit</em>).",
      "[Kliff] Fixed: In the quest <b>\"Beyond the Margins\"</b> (<em>Beyond the Margins</em>), the purified state of a waystone was reset after 7 days.",
      "New: After defeating <b>Leviakan</b>, you now receive <b>Leviakan's Scales</b> on <b>Bergel Island</b>.",
      "The unit prices of goods for sale in <b>Management</b> were adjusted.",
      "The material amount for crafting <b>wagon equipment</b> was adjusted.",
      "Fixed: For certain quests, the associated NPCs disappeared when \"Details\" was selected on the map; the quest could not be continued.",
      "Fixed: The puzzle at the <b>Spire of the Sun</b> (<em>Spire of the Sun</em>) was not completed if the last crystal was activated immediately before the final sequence.",
      "Fixed: When moving to the camp in <b>Pailune</b>, furniture previously placed in other residential regions could disappear.",
      "The <b>\"Free Build\"</b> area at the abandoned house south of <b>Thalwynd</b> was changed.",
      "Fixed: When placing paths in the <b>housing system</b>, \"Cancel\" could not be input.",
      "Fixed: In <b>\"Free Build\"</b> mode, the camp resources consumed differed from the amount displayed when wallpaper was applied to walls with windows and doors, or when windows and doors were added to wallpapered walls.",
      "Fixed: Paths at houses could no longer be demolished after teleporting away and returning.",
      "Fixed: In <b>\"Free Build\"</b> mode, a room with many placed items could not be removed.",
      "[Controller] Fixed: The housing system's demolition mode could not be exited with \"Cancel\".",
      "Fixed: The house could not be switched when many items were placed in it.",
      "Fixed: Switching to <b>Shapeshift Mode</b> did not work correctly at certain spots in the castle.",
      "Fixed: In certain save files, ornaments could not be retrieved in <b>\"Free Build\"</b> mode.",
      "Fixed: The screen briefly froze when approaching a house built in \"Free Build\" mode.",
      "Fixed: The framerate became unstable when paths were placed over large areas near the residential building.",
      "New: <b>Abyss Gear</b> (<em>Abyss Gears</em>) is now among the trust rewards of the <b>Witches</b>.",
      "New: Additional <b>ambergris</b> (<em>ambergris</em>) near the giant bones on the seafloor. <span style='color:var(--gdim)'>Note: The English version mentions <em>giant whale bones at Seafloor Plain</em>.</span>"
    ]},
    {cat:"Controls",items:[
      "The <b>Assault Ship of the East</b> (<em>Assault Ship of the East</em>) can now be boarded from the left and right.",
      "In <b>\"Free Build\"</b> mode, the button for placing during house building was changed.",
      "Fixed: While <b>diving</b>, no interactions with objects were possible with certain drawn weapons."
    ]},
    {cat:"Combat / Action",items:[
      "Fixed: Repeated use of <b>Focus</b> while diving made the character move abnormally fast.",
      "Fixed: In some <b>underwater caves</b>, the character was launched into the air when surfacing.",
      "Fixed: Enemies in the <b>Precipice of Truth</b> (<em>Precipice of Truth</em>) did not attack the player.",
      "Fixed: <b>Sea Serpents</b> (<em>Sea Serpent</em>) could not be hit with the harpoon gun.",
      "Fixed: The Abyss Gear <b>\"Parting Gift\"</b> (<em>Parting Gift</em>) did not work properly."
    ]},
    {cat:"UI",items:[
      "New: Items can be gifted to NPCs multiple times in a row without closing the interaction UI.",
      "New: On board, the map shows the actual ship size, as the minimap already does.",
      "Fixed: The detection radius of some enemies was not displayed correctly on the minimap.",
      "New: If the conditions for a <b>development mission</b> via an anchorage's facilities are not met, the map now states the reason.",
      "Fixed: Pressing \"Reset\" right after opening the <b>customization UI</b> crashed the game.",
      "New: When repairing a ship, you are informed about the loss of <b>trade goods</b>.",
      "The visibility of the aiming aid effect for the firing angle of <b>ship cannons</b> was improved.",
      "Fixed: Nine new <b>elixirs</b> were not listed properly in the inventory: Luftis', Fluvas' and Lucaris' Elixir, each as lesser, normal and superior elixir. <span style='color:var(--gdim)'>Note: The English version refers to ungrouped elixirs.</span>"
    ]},
    {cat:"Graphics and settings",items:[
      "[AMD] Fixed: In certain regions, the game crashed in RDNA 4 environments with driver version 26.10.1 or higher when the <b>\"Cinematic\"</b> (<em>Cinematic</em>) option was active. <span style='color:var(--gdim)'>Note: The AMD item has thus been removed from the list of known issues.</span>",
      "Occasional frame drops when falling from a great height on the island were reduced."
    ]},
    {cat:"Localization",items:[
      "Localization errors in all languages were fixed, localization quality improved."
    ]},
    {cat:"Other changes",items:[
      "Fixed: The <b>Constellation Helm</b> (<em>Constellation Helm</em>) could not be unequipped while swimming.",
      "Fixed: When visiting another character's house, their spouse appeared without the customized appearance.",
      "The skill descriptions of Damiane's <b>\"Skystep\"</b> (<em>Skystep</em>) and Oongka's <b>\"Vertical Flight\"</b> (<em>Vertical Flight</em>) were adjusted to match the actual trigger conditions.",
      "Some previously unsellable <b>journals</b> can now be sold.",
      "The borders of inaccessible regions are now loaded without delay when reached.",
      "Fixed: An <b>Ice Arrow</b> shot into water did not create ice.",
      "Fixed: The <b>Windwood Spirit Offin</b> (<em>Windwood Spirit Offin</em>) stopped in place while moving.",
      "Fixed: A key remained under \"Key Item\" in the inventory even though the labyrinth was completed and the player was far away.",
      "The position of equipped items on the ship was improved.",
      "New: <b>\"Furnishing the Throne Room\"</b> (<em>Furnishing the Throne Room</em>) is available at <b>Delesyia</b>'s Relic Shop.",
      "Fixed: An accompanying spouse fainted after some time in the water.",
      "Fixed: The reward of certain <b>treasure chests</b> could be obtained multiple times.",
      "While the <b>Criminal status</b> is active, management menus such as Management, Housing System and Pond can no longer be opened.",
      "Fixed: The opponent in <b>arm wrestling</b> left their spot.",
      "Fixed: On <b>Phragma Island</b> and <b>Estra Island</b>, houses could be built before the development missions were completed.",
      "Fixed: Players pulled into the sandstorm at the <b>Forgotten Altar</b> (<em>Forgotten Altar</em>) did not die but were flung out.",
      "Fixed: The player was revived on a sunken ship.",
      "Fixed: The \"Steal\" option appeared on the <b>Woolly Pig</b> (<em>Mangalica</em>).",
      "Fixed: <b>Blackstar</b> (<em>Blackstar</em>) could be summoned during certain important quests.",
      "New: <b>Mounts</b> can now also be summoned and ridden in housing areas that do not belong to any village."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX, Epic Games Store and Mac App Store: <em>patch available now</em> (state of the notice when retrieved on 24.12.2026; on 13.11. the Mac App Store was still in preparation). No download size, no build number.",
      "XBOX: With 2.05.00, the DLC pre-order bonuses and the Twitch Drops rewards can be claimed (Menu > Misc > Options > Add-on, \"Update\"). The related notice (boardNo 155) has been marked as resolved since 13.11.2026.",
      "Known issues: The official list (boardNo 68) was updated on 13.11.2026 at 08:10 UTC and counts 15 items in the German version and 14 in the English version. The AMD item, the trade goods from Samora Island and the XBOX item are removed; new are incorrectly displayed faction quest information and a mount disappearing after the \"Garden of Trials\". Pearl Abyss keeps the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.05.00, Pearl Abyss, 13.11.2026 05:50 UTC (boardNo 157), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.04.08",hotfix:false,kurz:"New loot from Leviakan.",date:"06.11.2026",tipp:"If you lost control of your character in an underwater cave or could not dive again, try that spot again after updating. Both issues have been fixed.",size:"Patch after the seven DLC hotfixes, released on 06.11.2026 at 09:50 UTC, i.e. 10:50 CET (boardNo 152; Steam secondary release 09:52 UTC). Unlike its predecessors, without the title suffix \"Hotfix for All Platforms\" and with staggered rollout. 26 items under the Patch Details heading: framerate, underwater caves, Free Building and Housing system, sailing, the proposal quest with the witches, Leviakan's Scales as new loot. No download size, no build number.",features:[
    {cat:"Patch details",items:[
      "<b>Framerate drops</b> in certain areas have been reduced. Pearl Abyss continues to work on the drops that occur in certain situations or with some content.",
      "Fixed: The <b>sailing ship's steering wheel</b> did not turn when steering.",
      "[PS5] Fixed: Crashes occurred in some <b>cutscenes</b>.",
      "[Mac] Fixed: A crash after defeating <b>Leviakan</b> prevented further progress.",
      "New: Defeating <b>Leviakan</b> can now drop <b>Leviakan's Scale</b> as loot.",
      "Fixed: The character could no longer be controlled in some <b>underwater caves</b>.",
      "Fixed: It was not possible to dive again in some <b>underwater caves</b>.",
      "Fixed: The house could disappear under certain circumstances in <b>\"Free Build\"</b> mode.",
      "New: A confirmation window now appears when deleting a room in <b>\"Free Building\"</b> mode.",
      "Fixed: After a revive on <b>\"the Drunken Catfish\"</b> (<em>Drunken Catfish</em>), you appeared under the ship.",
      "Fixed: The camera occasionally could not be controlled during <b>pioneering</b> (<em>pioneering</em>).",
      "Fixed: The <b>Golden Striped Marlin</b> (<em>Golden Striped Marlin</em>) could not be removed from the trade goods slot.",
      "Fixed: On the <b>Sea of Silence</b> (<em>Sea of Silence</em>), the <b>Ghost Ship</b> was not encountered when aboard another ghost ship.",
      "Fixed: When loading a save near the anchorage of certain islands, the ship appeared on the island.",
      "Fixed: The <b>proposal quest with the witches</b> was not completed even though the interaction for the proposal (<em>Propose</em>) was completed.",
      "Fixed: Placed interior objects disappeared when selecting \"Undo changes\" in the <b>Housing system</b>.",
      "Fixed: When entering <b>Housing mode</b>, you were under certain circumstances moved to a housing area in a different location.",
      "Fixed: The <b>refinement level of equipment</b> was reset under certain circumstances when multiple accounts played with the same save.",
      "Fixed: Some <b>outfits</b> were displayed unnaturally.",
      "New: The <b>Spotted seal</b> (<em>Spotted seal</em>) can now be fed.",
      "Fixed: Releasing during <b>hanging</b> unintentionally triggered a roll.",
      "Fixed: <b>Karanda's Spheres</b> (<em>Karanda's Spheres</em>) generated projectiles continuously.",
      "Fixed: Monsters with <b>muskets</b> aimed in a strange direction.",
      "[Damiane] Fixed: The <b>\"Ascended Stab\"</b> skill (<em>Ascended Stab</em>) was not applied correctly when using a longsword. <span style='color:var(--gdim)'>Note: The English version says <em>two-handed sword</em>.</span>",
      "Fixed: The game could crash when approaching the <b>castle or administration facilities</b> from a distance after a large number of floor coverings had been placed there.",
      "New: Encountering a <b>school of fish</b> now displays the related help text."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac) and PlayStation: <em>patch now available</em>. XBOX, Epic Games Store and Mac App Store: <em>currently being prepared</em> (status of the notice when retrieved on 07.11.2026). No download size, no build number.",
      "Known issues: The official list (boardNo 68) was not updated for this patch, still as of 05.11.2026, 03:00 UTC, 15 items. Only on 10.11.2026 at 06:00 UTC was an AMD item added (16 items: with driver version 26.10.1 some graphics are displayed incorrectly, Pearl Abyss recommended version 26.8.1 or older until fixed). After 2.05.00 it disappeared from the list again on 13.11.2026. Pearl Abyss keeps the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.04.08, Pearl Abyss, 06.11.2026 09:50 UTC (boardNo 152), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.04.07",kurz:"Nibrak Cloth Armor no longer vanishes.",date:"05.11.2026",tipp:"This hotfix prevents Nibrak Cloth Armor from disappearing. Pearl Abyss does not say whether it restores armor you already lost.",size:"Seventh hotfix after the DLC launch, released on 05.11.2026 at 03:20 UTC at the latest, i.e. 04:20 CET (boardNo 151; Steam secondary release 03:20 UTC; the detail page gives 00:00 UTC in both language versions, i.e. 01:00 CET; the discrepancy is unresolved). A single item under the Patch Details heading, no new content. No download size, no build number.",features:[
    {cat:"Patch details",items:[
      "Fixed: The item <b>German \"Niburak-Stoffrüstung\"</b> (<em>Nibrak Cloth Armor</em>) disappeared. <span style='color:var(--gdim)'>Note: The notice names neither the trigger nor the circumstances and does not say whether disappeared armor comes back.</span>"
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>Patch now available</em>. Mac App Store: <em>currently being prepared</em> (status of the notice when retrieved on 05.11.2026). No download size, no build number. <span style='color:var(--gdim)'>Context: The Mac App Store has lagged behind across all seven hotfixes since the DLC launch.</span>",
      "Known issues: The official list (boardNo 68) was updated on 05.11.2026 at 03:00 UTC and now has 15 items. Removed is the return to the title screen when gifting multiple times, which 2.04.06 reported as fixed. Pearl Abyss keeps the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.04.07, Pearl Abyss, 05.11.2026 00:00 UTC per the detail page (boardNo 151), German and English versions cross-checked; Steam news 05.11.2026 03:20 UTC."
    ]}
  ]},
  {ver:"2.04.06",kurz:"Fixes for stalled pioneering missions.",date:"04.11.2026",tipp:"If a ship near the anchorage or multiple active pioneering missions blocked your progress, check the earlier mission again. Both issues have been fixed.",size:"Sixth hotfix after the DLC launch, released on 04.11.2026 at 05:10 UTC, i.e. 06:10 CET (boardNo 150; Steam secondary release also 05:10 UTC). 24 items under the single heading Patch Details, no new content: crashes, pioneering missions, trade goods, the Lumen one-handed sword, Free Building and several items from the known issues list. No download size, no build number.",features:[
    {cat:"Patch details",items:[
      "[AMD] Fixed: With driver version 26.10.1, the game crashed in the <b>Pailune</b> region when the <b>\"Cinematic\"</b> (<em>Cinematic</em>) option was enabled. <span style='color:var(--gdim)'>Note: The item is thereby removed from the known issues list. An earlier AMD item on 26.10.1 was already considered fixed with 2.04.02 and returned in modified form on 01.11.2026.</span>",
      "<b>Framerate drops</b> in certain areas were reduced. Pearl Abyss continues to work on the drops that occur in certain situations or with some content. <span style='color:var(--gdim)'>Note: The English version initially said <em>Fixed</em> and was corrected to <em>Improved</em> on 04.11.2026.</span>",
      "Fixed: the <b>crew members</b> on board spoke an unnaturally large number of dialogues.",
      "Fixed: When dispatching two or more <b>pioneering missions</b> (<em>pioneering missions</em>), the previous mission could not be completed.",
      "Fixed: A <b>pioneering mission</b> could not be completed if a ship was near the anchorage.",
      "Fixed: The <b>Abyss Cressets</b> (<em>Abyss Cressets</em>) at the secret locations and in ruins in the ocean did not work properly.",
      "Fixed: The effect of the reward item for <b>Renown Lv. 5</b> in Management was not applied to all characters together.",
      "Fixed: <b>Kite Pirates</b> (<em>Kite Pirates</em>) could get inside the <b>Assault Ship of the East</b> (<em>Assault Ship of the East</em>).",
      "Fixed: When <b>diving</b>, some sound effects were not played in certain situations. <span style='color:var(--gdim)'>Note: The known issues list still includes missing sound effects underwater as of 04.11.2026.</span>",
      "Fixed: When diving with <b>Damiane</b>, the game occasionally crashed if Latin American Spanish was set as the game language.",
      "Fixed: The terrain at the entrance of the <b>Knight of Void</b> (<em>Knight of Void</em>) region was displayed unnaturally.",
      "Fixed: When reloading <b>trade goods</b> from the ship onto the wagon, some of them disappeared. <span style='color:var(--gdim)'>Note: As of 04.11.2026, the known issues list still includes an incorrect quantity when loading goods from Samora Island.</span>",
      "Fixed: The <b>\"Camel\"</b> constellation was located in an inaccessible region. <span style='color:var(--gdim)'>Note: As of 04.11.2026, the known issues list still includes the constellation, together with occupied outposts named there that this patch does not mention.</span>",
      "Fixed: The <b>outlaw</b> (<em>outlaws</em>) icons were not displayed on the map and the minimap.",
      "Fixed: After learning an <b>ability</b>, neither the description nor the video was displayed when opening it via the shortcut.",
      "Fixed: When gifting multiple items via <b>\"Gift\"</b>, players were occasionally sent back to the title screen. <span style='color:var(--gdim)'>Note: A follow-up bug of the multi-select introduced with 2.04.03. The known issues list still carried it on 04.11.2026; as of 05.11.2026 (03:00 UTC) the entry is removed.</span>",
      "Fixed: The <b>Lumen one-handed sword</b> (<em>Lumen Sword</em>) could be destroyed under certain circumstances. An already destroyed Lumen Sword can now be restored.",
      "Fixed: The character moved to an incorrect position when leaving a <b>sailing ship or ferry</b>. <span style='color:var(--gdim)'>Note: The English version says <em>ship or a rowboat</em>.</span>",
      "Fixed: The <b>Constellation Helm</b> (<em>Constellation Helm</em>) could not be used while swimming.",
      "[Oongka] Fixed: The <b>\"Ascended Devastation\"</b> ability (<em>Ascended Devastation</em>) was not applied correctly with some weapons.",
      "Fixed: In naval battles, the sound for completed reloading was played multiple times after all ship cannons were fully charged.",
      "When defeating the <b>Ghost Ship</b> and the <b>Drunken Catfish</b>, reward goods are now guaranteed to be granted. <span style='color:var(--gdim)'>Note: The English version says the opposite verbatim (<em>Rewards are not granted</em>), but is also listed under the fixes. The German version is authoritative here.</span>",
      "Fixed: The screen stayed black under certain circumstances after entering <b>\"Free Build\"</b> mode.",
      "Fixed: The game occasionally crashed when approaching a house built in <b>\"Free Build\"</b> mode."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>currently being prepared</em> (status of the notice when retrieved on 05.11.2026). No download size, no build number. <span style='color:var(--gdim)'>Note: On the first retrieval on 04.11.2026, Epic was still listed as \"being prepared\".</span>",
      "Known issues: The official list (boardNo 68) was updated on 04.11.2026 at 06:00 UTC and now has 16 entries. Only the AMD entry is removed. Four topics reported as fixed in this hotfix were still listed there on 04.11.2026: multi-gifting, trade goods when loading, sound effects underwater and the Camel constellation. Multi-gifting has been removed since 05.11.2026 (03:00 UTC); the list still carries the other three there as well. Pearl Abyss keeps the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.04.06, Pearl Abyss, 04.11.2026 05:10 UTC (boardNo 150), German and English versions cross-checked; time confirmed via Steam news (04.11.2026 05:10 UTC)."
    ]}
  ]},
  {ver:"2.04.05",kurz:"Crash during the Ravok fight fixed.",date:"01.11.2026",tipp:"Kliff can continue “Beyond the Margins” without a fishing rod. If the game crashed during the fight with Ravok of the Savage Fangs, try the fight again with this hotfix.",size:"Fifth hotfix after the DLC launch, released on 01.11.2026 shortly before 14:21 UTC, i.e. shortly before 15:21 CET (boardNo 149; Steam second release 14:21 UTC; the detail page incorrectly states 04:28 UTC in both language versions, the time of the previous hotfix). Four items under the single heading Patch Details, bug fixes only, no new content: one crash and three blocked quests. With this hotfix XBOX is up to date again, only the Mac App Store is still pending. No download size, no build number.",features:[
    {cat:"Patch details",items:[
      "Fixed: The game crashed during the fight against <b>Ravok</b>. <span style='color:var(--gdim)'>Note: German \"der Wilde Reißer Ravok\", English <em>Ravok of the Savage Fangs</em>. This refers to the leader of the Savage Fangs faction, documented since the base game, not a new DLC boss. The crash had been on the known issues list since 01.11.2026, 03:00 UTC and is removed from it again with this fix.</span>",
      "Fixed: Damiane's own quest <b>German \"Aus der Asche\"</b> (<em>End and Beginning</em>) could not be continued if the main quest \"End of the Journey\" was completed within a certain time period. <span style='color:var(--gdim)'>Note: Pearl Abyss does not say which time period. The item had been on the known issues list since 01.11.2026, 03:00 UTC. The official German quest name is German \"Aus der Asche\", confirmed by the German version of these patch notes.</span>",
      "Fixed: <b>Quests in which you can propose to some witches</b> could not be continued.",
      "Fixed: Kliff's quest <b>German \"Jenseits der Ränder\"</b> (<em>Beyond the Margins</em>) could not be continued as long as the player did not have a <b>fishing rod</b> in their possession."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>currently being prepared</em>. No download size, no build number. <span style='color:var(--gdim)'>Note: XBOX lagged behind at 2.04.03 and 2.04.04 and is up to date again here. The Mac App Store has lagged behind since the DLC launch across all five hotfixes.</span>",
      "Known issues: The official list (boardNo 68) was updated together with this hotfix on 01.11.2026 at 14:00 UTC. The two items fixed here (Ravok, Damiane's quest) are removed. Two items are new: the <b>return to the title screen</b> when several items are gifted to an NPC at once (a follow-up bug of the multi-select introduced with 2.04.03), and again the <b>AMD driver error 26.10.1</b>, now as a crash in Pailune with the \"Cinematic\" option enabled, with the new workaround of driver version 26.9.1 or older. Pearl Abyss maintains the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.04.05 (hotfix for all platforms), Pearl Abyss, 01.11.2026 (boardNo 149), German and English versions cross-checked; timing per Steam news (01.11.2026 14:21 UTC). <span style='color:var(--gdim)'>Note: The detail page incorrectly states 04:28 UTC in both language versions, the time of the predecessor boardNo 148. The same error already occurred with boardNo 146. For the cleanly dated hotfixes, Steam was 3 to 16 minutes after the board, so the actual release is at approx. 14:05 to 14:21 UTC.</span>"
    ]}
  ]},
  {ver:"2.04.04",kurz:"Gear no longer duplicates on reload.",date:"01.11.2026",tipp:"Key equipment you give a Greymane stays equipped when you reload or log in again. This no longer creates a duplicate in your inventory.",size:"Fourth hotfix after the DLC launch, released on 01.11.2026 at 04:28 UTC, i.e. 05:28 CET (boardNo 148; Steam second release 04:31 UTC). Only three items under the single heading Patch Details, bug fixes only, no new content. The first item is the most serious of the 2.04 series: a duplication bug with equipment that counts as a key item. At release, the patch was not yet available on XBOX and in the Mac App Store. No download size, no build number.",features:[
    {cat:"Patch details",items:[
      "Fixed: <b>Equipment pieces that count as key items</b> were automatically unequipped after loading a save or logging in again and additionally <b>duplicated</b> in the inventory if they had been equipped on a Greymane. <span style='color:var(--gdim)'>Note: Instead of logging in again, the English version mentions restarting the game (<em>restarting the game</em>).</span>",
      "Fixed: Livestock registered at the <b>Livestock Farm</b> disappeared.",
      "Fixed: Some <b>gifting</b> interfaces were displayed in Korean. <span style='color:var(--gdim)'>Note: The English version words it more narrowly, saying <em>some text in the \"Gift\" UI</em> was affected.</span>"
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation and Epic Games Store: <em>patch now available</em>. XBOX and Mac App Store: <em>currently being prepared</em> (state of the notice when retrieved on 01.11.2026). No download size, no build number. <span style='color:var(--gdim)'>Note: XBOX first fell behind with 2.04.03 and stayed behind here; only with 2.04.05 was XBOX up to date again. The Mac App Store has lagged behind since the DLC launch across all hotfixes.</span>",
      "Source: official patch notes version 2.04.04 (hotfix for all platforms), Pearl Abyss, 01.11.2026 04:28 UTC (boardNo 148), German and English versions cross-checked; timing confirmed via Steam news (01.11.2026 04:31 UTC)."
    ]}
  ]},
  {ver:"2.04.03",date:"31.10.2026",size:"Third hotfix after the DLC launch, released on 31.10.2026 at 12:00 UTC, i.e. 13:00 CET (boardNo 147; Steam second release 12:16 UTC). 13 items under the single heading Patch Details, no new content: pioneering missions, the gifting feature, festivals, flying pets, spouse gifts and several display bugs. At release, the patch was not yet available on XBOX and in the Mac App Store. No download size, no build number.",features:[
    {cat:"Patch details",items:[
      "Fixed: Certain <b>pioneering missions</b> (<em>pioneering missions</em>) could not be completed under certain circumstances.",
      "<b>Gifting</b> (<em>Gift</em>): You can now select multiple items at once and set the quantity per item.",
      "Fixed: When <b>gifting</b>, items were returned instead of handed over.",
      "<b>Festivals</b>: The intervals between customer visits no longer get longer at night.",
      "Fixed: <b>Flying pets</b> did not follow the character correctly in certain situations.",
      "Fixed: The <b>spouse</b> did not give gifts as intended after marriage.",
      "Fixed: During certain quest progress stages, the <b>unlock conditions for Kliff</b> could not be viewed.",
      "Fixed: In certain situations, the character was displayed as transparent when <b>switching characters</b>.",
      "Characters' <b>eyes</b> now look clearer.",
      "Fixed: <b>Underwater sound effects</b> could be heard in places that are not underwater, such as the title screen.",
      "Fixed: The <b>Abilities menu</b> of the character not currently being played was displayed incorrectly.",
      "[Keyboard/Mouse] Fixed: <b>Key prompts</b> overlapped during interactions.",
      "Fixed: The player character's <b>arms</b> trembled when facing an enemy."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation and Epic Games Store: <em>patch now available</em>. XBOX and Mac App Store: <em>currently being prepared</em> (status of the notice when retrieved on 01.11.2026). No download size, no build number.",
      "Known issues: The official list (boardNo 68) was updated on 31.10.2026 at 14:00 UTC. New entries include, among others, disappearing <b>livestock on the ranch</b> and Gift menus partly displayed in Korean (per Pearl Abyss fixed with the next patch). The following update on 01.11.2026 at 03:00 UTC added the Damiane quest <b>\"From the Ashes\"</b> (<em>End and Beginning</em>), which cannot be continued if \"End of the Journey\" was completed within a certain time period, and missing movement sounds underwater. Pearl Abyss maintains the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.04.03 (hotfix for all platforms), Pearl Abyss, 31.10.2026 12:00 UTC (boardNo 147), German and English versions cross-checked; time confirmed via Steam news (31.10.2026 12:16 UTC)."
    ]}
  ]},
  {ver:"2.04.02",date:"30.10.2026",size:"Second hotfix after the DLC launch, released on 30.10.2026 (boardNo 146) between 15:00 and 17:00 UTC, i.e. 16:00 to 18:00 CET. 17 items under the single heading Patch Details, no new content; the focus is on the DLC additions spouse, sailing ships, diving and administration facilities. Pearl Abyss never released a version 2.04.01; it seems likely that the 2.04.00 hotfix was called that internally and that 2.04.02 brought the correction of the version display announced there. Pearl Abyss does not confirm this. No download size, no build number.",features:[
    {cat:"Patch details",items:[
      "Fixed: The <b>spouse</b> and the Greymane followed you into the water in certain situations.",
      "Fixed: The <b>spouse</b> repeatedly behaved unusually in combat.",
      "Fixed: <b>Pirates</b> teleported when they fell into the water.",
      "Fixed: The <b>Leviakan</b> stopped moving in certain situations.",
      "Fixed: The <b>sea serpent</b> did not attack properly. <span style='color:var(--gdim)'>Note: The English version says <em>sea serpents would not attack you</em>, i.e. plural and without the qualifying \"properly\".</span>",
      "Fixed: <b>NPCs</b> did not come out again after entering the toilet.",
      "Fixed: Some <b>sailing ships</b> stopped and no longer moved.",
      "Fixed: The <b>crew</b> of some sailing ships did not appear.",
      "Fixed: <b>Rewards</b> for certain quests and challenges were not granted.",
      "Fixed: occasional <b>crashes</b>.",
      "Fixed: <b>Administration revenues</b> increased unusually sharply in certain situations. <span style='color:var(--gdim)'>Note: Affects the facilities introduced with the DLC at liberated outposts (restaurant, sawmill, blacksmith, tailor).</span>",
      "Fixed: <b>Waterfalls</b> were rendered incorrectly.",
      "Fixed: <b>Oongka</b> was invisible in certain situations.",
      "<b>Pioneering</b>: When entering an area that can be developed, a notification now appears in the right menu, from which you can start the mission directly. <span style='color:var(--gdim)'>Note: The English version explicitly words this as an improvement to the pioneering system (<em>pioneering system</em>).</span>",
      "[AMD] Fixed: With driver version <b>26.10.1</b>, some graphics were displayed incorrectly. <span style='color:var(--gdim)'>Note: The entry was on the known issues list for only about twelve hours (added on 30.10. at 03:00 UTC, removed with the update at 15:00 UTC). The workaround listed there, rolling back to driver 26.8.1 or older, is therefore obsolete.</span>",
      "Fixed: Some <b>interactions</b> were not possible when the lantern was switched on while <b>diving</b>.",
      "Fixed: The character caught fire when trying to <b>board a ship</b> and could not board as a result."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>currently being prepared</em>. No download size, no build number.",
      "Source: official patch notes version 2.04.02 (hotfix for all platforms), Pearl Abyss, 30.10.2026 (boardNo 146), German and English versions cross-checked. <span style='color:var(--gdim)'>Note: The detail page gives 00:00 UTC as the release time, the same as for the previous hotfix (boardNo 145). That cannot be right: The patch fixes a bug that was only added to the known issues list at 03:00 UTC, and the post was not yet on the board at 08:40 UTC. A release between 15:00 UTC (known issues list update) and 17:00 UTC (second release on Steam) is verifiable.</span>"
    ]}
  ]},
  {ver:"2.04.00 Hotfix",date:"30.10.2026",size:"First hotfix after the DLC launch, released per the notice on 30.10.2026 at 00:00 UTC, i.e. 01:00 CET, two hours after the DLC patch (boardNo 145; Steam second release 07:26 UTC). Nine bug fixes under the single heading Patch Details, no new content; half of them concern the DLC additions sailing ship, diving and free building. Special note: Per the notes, the in-game version display stayed at 2.04.00 even after the hotfix, the changes took effect anyway, and the display is to be corrected with a later patch per the notes. No download size, no build number.",features:[
    {cat:"Patch details",items:[
      "Fixed: Some <b>Ascend</b> abilities (<em>Ascend</em>) were not applied correctly.",
      "[Damiane] Fixed: <b>Shield Toss</b> (<em>Shield Toss</em>) could be used several times in a row while diving.",
      "Per the English version, the <b>Glowing Seeds</b> (<em>Glowing Seeds</em>) can now be taken out during combat. <span style='color:var(--gdim)'>Note: The language versions contradict each other here. The English version words the change as an improvement (\"can now be taken out during combat\"), the German one as a bug fix with the opposite effect (\"fixed: Glowing Seeds could also be taken out during combat\"). Which direction applies cannot be determined from the notes.</span>",
      "Fixed: The <b>camera distance</b> changed after aiming with the <b>cannon of a sailing ship</b>.",
      "Fixed: The camera moved unnaturally for a moment when <b>boarding a sailing ship</b>.",
      "Fixed: In the <b>housing system</b>, some plants clipped through buildings.",
      "Fixed: In the <b>housing system</b>, items were placed in the wrong position when the monitor resolution differed from the in-game resolution.",
      "The flow of the quest <b>\"Footsteps in Unfamiliar Lands\"</b> (<em>Footsteps in Unfamiliar Lands</em>) was improved so that the mission can be played directly from the starting point.",
      "Fixed: <b>Kliff</b> was revived in a non-enterable region under certain circumstances after dying in the desert."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>currently being prepared</em>. No download size, no build number.",
      "Source: official patch notes version 2.04.00 (hotfix for all platforms), Pearl Abyss, 30.10.2026 00:00 UTC per detail page (boardNo 145), German and English versions cross-checked; Steam second release on 30.10.2026 at 07:26 UTC."
    ]}
  ]},
  {ver:"2.04.00",date:"29.10.2026",size:"The DLC patch: 2.04.00 brings the first DLC <b>\"Charting the Unknown\"</b> (<em>Crimson Desert Enhanced: Charting the Unknown</em>), released on 29.10.2026 at 22:00 UTC, i.e. 23:00 CET (boardNo 140). The notes divide it into four DLC chapters (story, ocean, life in Pywel, new threats), ten points under New, 18 main changes in six areas and ten points under Miscellaneous. Key features are a dedicated quest each for Kliff, Oongka and Damiane after \"Journey's End\", diving with a breath gauge, sailing ships including sea trade, free building in housing, two customizable castles, marriage via extended trust levels and the combat content \"Garden of Trials\". Important for Cross-Save: Saves from an environment with the DLC can neither be loaded without the DLC nor used via Cross-Save. The notes give no download size; on Mac (Steam and Mac App Store) the full game package must be downloaded again once.",features:[
    {cat:"The journey continues",items:[
      "A <b>dedicated quest</b> was added for each of <b>Kliff, Oongka and Damiane</b>. After completing the main quest <b>\"Journey's End\"</b> (<em>Journey's End</em>), you can find them in the \"Journal\" (<em>Journal</em>) menu. <span style='color:var(--gdim)'>Note: The notes announce new stories, ranging from an ominous presence in the desert and a political conflict to an ancient secret beneath the waves.</span>"
    ]},
    {cat:"Explore the ocean",items:[
      "New quest <b>\"A Wider World\"</b> (<em>A Wider World</em>), set at sea. It starts after completing the main quest <b>\"Howling Hill\"</b> (<em>Howling Hill</em>) and sufficiently expanding the <b>Greymane Camp</b>.",
      "<b>Diving</b> with a new <b>breath gauge</b>: The higher the maximum breath capacity, the longer you can dive. Refinement of a <b>diving suit</b> increases the maximum breath capacity, new dishes regenerate it temporarily, and the <b>A.T.A.G.</b> gets sea exploration equipment that lets you dive.",
      "<b>Ships</b> as new means of transport: A <b>sailing ship</b> can be built yourself via a shipbuilding mission (dispatch) or bought from <b>ship managers</b> (<em>fleetmasters</em>) throughout Pywel. The ship managers in <b>Demeniss</b> and <b>Delesyia</b> sell ship equipment for individual outfitting. With the sailing ship you can engage in <b>sea trade</b>, and new trade goods are added for it.",
      "Various <b>underwater animals</b> as means of transport: depending on the species, subdue or feed them to gain <b>trust</b>, then register them as transport. <span style='color:var(--gdim)'>Note: The notes do not name which animal species they are.</span>",
      "Several <b>uncharted islands</b> (<em>uncharted islands</em>) with development missions.",
      "Numerous <b>treasure maps</b> (<em>treasure maps</em>) were added."
    ]},
    {cat:"A richer life in Pywel",items:[
      "The <b>housing system</b> was expanded: design and build your own floor plan, place walls and windows freely (menu \"Decorate\" › \"House Floor Plan\" › \"Free Build\"). Available once the camp at <b>Howling Hill</b> is completed and <b>\"Luke's Request\"</b> (<em>Luke's Request</em>) from the Greymanes faction quests in \"Grounds of the Sunrise\" (<em>Grounds of the Sunrise</em>) is finished.",
      "<b>Two castles</b> you can design yourself: <b>Drakesfall Castle</b> (<em>Drakesfall Castle</em>) after the main quest \"Journey's End\" and liberating the stronghold, <b>Flame Knights' Castle</b> (<em>Flame Knights' Castle</em>) after Damiane's quest \"Politician\" (<em>Politician</em>) and liberating the stronghold. <span style='color:var(--gdim)'>Note: The DLC content overview (boardNo 137) mentions three specific castles, while the patch notes name two. The discrepancy is open.</span>",
      "Strongholds owned by the Greymanes are now shown in <b>blue</b> on the map. <span style='color:var(--gdim)'>Note: The English version says <em>light blue</em>.</span>",
      "New <b>management content</b> for liberated strongholds with its own map tab <b>\"Facilities\"</b> (<em>Facilities</em>): rent strongholds and run a <b>restaurant, sawmill, smithy, or tailor shop</b> there. The facilities keep running even when you are far away, special customers occasionally show up, and there are new rewards.",
      "New mission for a <b>camp festival</b>: For a limited time, NPCs with enough trust visit the camp, where trust rises faster. Certain visitors can be hired as <b>Honorary Greymanes</b> (<em>Honorary Greymanes</em>) and dispatched on missions like regular Greymanes, though some functions are unavailable for them.",
      "The <b>trust levels</b> were expanded: \"Interact\" › \"Flirt\" starts the extended trust level. After flirting, it keeps rising through \"Give Gift\" and \"Talk\" (each interaction only once per day). At 100 on the extended level, a <b>marriage proposal</b> is possible. If a playable character flirts with an NPC, that NPC's trust toward the other playable characters drops. For <b>witches</b>, the Sanctum quests of the respective witch must also be completed. After the wedding: spouse's appearance adjustable at the barber, icon on world map and minimap, \"Travel Together\", and regular gifts. The marriage can be dissolved, but per the notes this \"comes at a price\".",
      "A total of <b>17 new residences</b>, buildable via mission dispatches. The spouse lives in an assigned residence, and the map shows the owner's icon (Kliff, Oongka, or Damiane).",
      "New minigame <b>\"Dice Game\"</b> (<em>Banker's Dice</em>), playable in <b>Demeniss</b> and <b>Delesyia</b>."
    ]},
    {cat:"New threats emerge",items:[
      "New combat content <b>\"Garden of Trials\"</b> (<em>Garden of Trials</em>) after the main quest \"End of the Journey\", <b>10 groups</b> in total. Play alone or with the companions who accompanied you before entering, up to three characters (Kliff, Oongka, Damiane) in freely selectable order. <b>No healing from dishes</b>; if a character is defeated, the next one keeps fighting. Each completed group grants an effect that improves an existing ability. <span style='color:var(--gdim)'>Note: The German version places it \"in the Abyss near the Axiom Archive\", while the English version says <em>near the Axiom Archive Abyss</em>.</span>",
      "New <b>equipment</b>: armor, weapons, gear for mounts and pets, Abyss Gear, and more. <span style='color:var(--gdim)'>Note: The notes do not name individual items.</span>",
      "Several new, powerful <b>bosses</b>; a rematch against some is possible via <b>memory fragments</b>. <span style='color:var(--gdim)'>Note: The notes do not name the bosses.</span>"
    ]},
    {cat:"What's new",items:[
      "<b>Save files from a DLC environment</b> can neither be loaded in a non-DLC environment nor used via <b>Cross-Save</b>.",
      "The <b>NPC interaction</b> was reworked: \"Talk\" and \"Give Gift\" as separate entries, \"Interact\" for general interactions. Through \"Talk\" you share knowledge and gain trust, new books reveal residents' preferences, and the cooldown after a trust-raising interaction is displayed.",
      "Dedicated <b>insect habitat</b>; plus three new <b>legendary insects</b> with sighting reports.",
      "<b>Hairdressers</b> in larger cities, usable independently of the camp.",
      "The <b>Greymanes' outfit</b> can be changed at the \"Greymanes Administration Office\" (English <em>Comrade Dispatch Tent</em>), which costs camp resources.",
      "<b>Everyday tools</b> usable in combat: Frying Pan, Ladle, Frying Pan Lid, Jar Lid and Kitchen Knife.",
      "New <b>housing objects</b>: paths, trees, flower beds, cat watchtowers and dog cushions. Cat watchtowers are sold by the new <b>Cat Watchtower Vendor</b>.",
      "<b>Wagons</b> can be fitted with equipment, plus new wagon-specific equipment.",
      "There is a wagon workshop in <b>port areas</b>.",
      "The <b>maximum stack size</b> of items was increased across the board."
    ]},
    {cat:"Contents",items:[
      "Fixed: When storing or retrieving multiple non-stackable items at once, the action only applied to one.",
      "Fixed: In the mission <b>\"Talk to Grimnir\"</b> (<em>Talk to Grimnir</em>), the \"Wait\" button was occasionally missing.",
      "New objects for the <b>Collectibles Chest</b> (<em>Collectibles Chest</em>).",
      "Fixed: The progress of the challenge <b>\"Bow Aimed at Fate V\"</b> (<em>Bow Aimed at Fate V</em>) was displayed incorrectly.",
      "[Oongka/Damiane] Fixed: NPCs did not react hostilely in the \"Accompany\" state. <span style='color:var(--gdim)'>Note: This does not affect the blocked Greymanes faction quests as Damiane or Oongka, which are still on the known issues list.</span>"
    ]},
    {cat:"Controls",items:[
      "[Kliff] Fixed: <b>\"Aerial Swing\"</b> (<em>Aerial Swing</em>) could not be used in flight while the <b>Axiom Force</b> was connected to an object."
    ]},
    {cat:"Combat / Action",items:[
      "Attack animation and effect of <b>\"Counter\"</b> (<em>Counter</em>) were improved.",
      "The preparation time of Oongka's <b>\"Scatter Shot\"</b> (<em>Scatter Shot</em>) and Damiane's <b>\"Shield Toss\"</b> (<em>Shield Toss</em>) was reduced.",
      "Fixed: Some illusions did not perform a charge in the fight against the <b>Forgotten General</b>."
    ]},
    {cat:"UI",items:[
      "<b>Trade routes</b> are now also visible outside the \"Trading Post\" map tab.",
      "The <b>map</b> can be zoomed out further.",
      "[Controller] L3 (left stick) jumps to the summoned horse, wagon, ship or <b>Black Star</b> on the map.",
      "The \"Summoned\" icon for transportation and pets was changed.",
      "Newly displayed: where vehicles and pets can be summoned: in the air, on land or in the water (EN: <em>underwater</em>).",
      "Icon colors by region status: Occupied red, Rebuilding light red, Incident yellow, Undeveloped gray.",
      "The area in which the <b>fog of war</b> clears on the map now depends on the means of transportation."
    ]},
    {cat:"Graphics and settings",items:[
      "<b>Upscaling and frame generation</b> can be selected separately, for example DLSS upscaling with FSR frame generation."
    ]},
    {cat:"Localization",items:[
      "Localization errors were fixed in all languages and general quality was improved."
    ]},
    {cat:"Other changes",items:[
      "<b>Golden Apple Hedgehogs</b> (<em>Golden Apple Hedgehogs</em>) appear less often.",
      "Abyss Gear <b>\"Efficiency\"</b> (<em>Efficiency</em>): Instead of an n% chance to consume one less crafting material, it now reduces material costs when crafting by n%.",
      "Fixed: Gloves clipped through the book when \"inspecting\" it.",
      "Fixed: Corpses that were flung away occasionally rose into the sky.",
      "Fixed: The <b>\"Runewalker Shield\"</b> (<em>Runewalker Shield</em>) was displayed as dyeable.",
      "Fixed: Frame rate drops when staying on the <b>Ethereal Pathway</b> (<em>Ethereal Pathway</em>) for an extended time.",
      "Fixed: Players arrested in a wagon were taken to prison sitting in the wagon.",
      "Fixed: excessive camera shake in certain situations.",
      "Fixed: The interface for changing the investment strategy was missing when opening a <b>Strongbox</b> (<em>Strongbox</em>) for the first time. <span style='color:var(--gdim)'>Note: a different bank bug from the Bank Investment refreshing timer tracked in the wiki; the notes do not list that one as fixed.</span>",
      "Fixed: The trigger conditions of some Abyss Gear were not applied correctly."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>in preparation</em> (as of 29.10.2026, 22:47 UTC). No download size.",
      "On <b>Steam (Mac)</b> and in the <b>Mac App Store</b>, this patch requires a one-time re-download of the full game package due to technical adjustments to the Mac version. <span style='color:var(--gdim)'>Note: Per the release announcement (boardNo 143), the DLC is also available on the Mac App Store, and the update may appear there somewhat later. Whether the DLC is already playable there is unconfirmed.</span>",
      "Known issues: The notes only link to the official list (boardNo 68), which at release still showed the status of 21.09.2026, 14:00 UTC and contained no DLC entries (checked 29.10.2026). Since 30.10.2026 it also lists DLC items, see the hotfixes above.",
      "Source: official patch notes version 2.04.00, Pearl Abyss, 29.10.2026 22:00 UTC (boardNo 140), German and English versions cross-checked; plus the DLC release announcement (boardNo 143) and the content overview (boardNo 137)."
    ]}
  ]},
  {ver:"2.03.02",date:"23.09.2026",size:"Third patch within a week and second hotfix for 2.03.00, three bug fixes under the single heading Patch Details. Released on 23.09.2026 at 04:45 UTC (boardNo 133). One of the three items, the missing map icons, had only been added to the official known issues list two days earlier.",features:[
    {cat:"Patch details",items:[
      "<b>Grimnir</b> did not appear under certain circumstances during the quest <b>\"The Mysterious Pot\"</b> — fixed. <span style='color:var(--gdim)'>Note: The same quest from the Kilnden workshop was already listed several times in the bug list in earlier patches, see below.</span>",
      "The <b>icons of newly discovered objects</b> were not displayed on the map in some regions — fixed. <span style='color:var(--gdim)'>Note: Pearl Abyss had re-added exactly this bug to the known issues list as of 21.09.2026 and kept it listed there despite the fix. Only with the update of 30.10.2026 (03:00 UTC) did the item disappear from the list.</span>",
      "In the Abyss <b>\"Äthersruh\"</b>, the <b>energy core</b> was not detected and progress was blocked — fixed. <span style='color:var(--gdim)'>Note: The English version mentions one core, the German version several.</span>"
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>in preparation</em>. No download size, no build number.",
      "Source: official patch notes version 2.03.02, Pearl Abyss, 23.09.2026 04:45 UTC (boardNo 133), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.03.01",date:"21.09.2026",size:"First hotfix for 2.03.00, three bug fixes under the single heading Patch Details: lantern aiming with changed controller bindings, the duo minigame in Tommaso, and a crash during NPC interactions. Released on 21.09.2026 at 14:00 UTC (boardNo 132).",features:[
    {cat:"Patch details",items:[
      "If the button for <b>lantern aiming</b> was changed in the controller customization, the action did not work with the new button — fixed.",
      "In <b>Tommaso</b>, the NPCs for <b>Duo</b> (German \"Zweiblatt\") did not appear and the minigame was not playable there — fixed. <span style='color:var(--gdim)'>Note: This makes the notes evidence for Tommaso as another Duo location; the minigame overview has been updated accordingly.</span>",
      "The game crashed in certain situations during <b>interaction with NPCs</b> — fixed."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>in preparation</em>. No download size, no build number.",
      "Source: official patch notes version 2.03.01, Pearl Abyss, 21.09.2026 14:00 UTC (boardNo 132), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.03.00",date:"18.09.2026",size:"Patch 2.03.00 brings 21 items in seven areas: two additions for Water Stride (jumping, and sliding with Dunstläufer), the camera function \"Precise Movement\" in Photo Mode, Silver bundles on restart with a carried-over save, DLSS Ray Reconstruction with the latest Transformer model, and a series of bug fixes, including enemy horses that were too fast in horse racing and skipped waiting times in missions. Released on 18.09.2026 at 01:00 UTC (boardNo 131); in US Pacific time (18:00) it was still 17.09., which MP1st also states (\"Brings Bug Fixes on September 17\"); the official overview shows no date. The notes themselves summarize it as \"various bugs fixed and stabilization work\".",features:[
    {cat:"Contents",items:[
      "When <b>starting a new game with existing save data carried over</b>, Silver from 1,000 units upward is now credited as a stackable <b>Silver bundle</b>. <span style='color:var(--gdim)'>Note: The notes state neither the denomination of the bundles nor what happens to amounts below 1,000.</span>",
      "<b>Photo Mode</b> has a new function, <b>\"Precise Movement\"</b> (German <em>Precise Movement</em>), for finer camera control. <span style='color:var(--gdim)'>Note: after the camera tilt from 2.01.00, the second Photo Mode addition in two weeks.</span>",
      "Enemy horses moved too fast in <b>horse racing</b> — fixed.",
      "Certain <b>missions with a wait time</b> could be continued immediately — fixed. <span style='color:var(--gdim)'>Note: Anyone who could previously skip the wait time now has to wait normally. The notes do not state which missions were affected.</span>",
      "<b>Combat dispatches</b> were canceled if the game was saved and reloaded after dispatching — fixed.",
      "The notice <b>\"Lumberjack Sighting\"</b> now keeps appearing until it has been read.",
      "When retrying the quest <b>\"Secrets Hidden in the Dark\"</b>, the guide NPC appeared in the wrong place — fixed."
    ]},
    {cat:"Controls",items:[
      "The <b>QTE after being grabbed by a Bear</b> behaved differently depending on the button pressed — fixed.",
      "The button for <b>ability details</b> in the stable and pet management was changed. <span style='color:var(--gdim)'>The notes do not state the new binding.</span>",
      "During the quest <b>\"Follow the Mysterious Voice\"</b>, the character could no longer be controlled — fixed.",
      "The character froze when using certain items <b>in the saddle</b> — fixed."
    ]},
    {cat:"Combat / Action",items:[
      "Jumping is now possible during <b>Water Stride</b>. <span style='color:var(--gdim)'>Note: The name is officially confirmed here for the first time (German \"Wasserlauf\"). It does not appear in the 2.00.00 notes; community sources list the ability as one of the eight new Kliff abilities from 2.00.00 (partly as Water Slide).</span>",
      "With <b>Dunstläufer</b> shoes equipped (German \"Dunstläufer\"), sliding is now possible during Water Stride. <span style='color:var(--gdim)'>Note: The notes state only this condition. Whether the shoes previously had other effects beyond their stats is not clear from them.</span>",
      "Enemies knocked back in combat did not fall off cliffs in certain situations — fixed.",
      "Excessive fall damage occurred when dismounting the <b>A.T.A.G.</b> in midair — fixed."
    ]},
    {cat:"UI",items:[
      "Certain UI texts <b>jittered when scrolling</b> — fixed. <span style='color:var(--gdim)'>Note: Jittering UI texts were already on the bug list in 2.02.00, there without reference to scrolling.</span>",
      "Some UI texts were displayed incorrectly — fixed."
    ]},
    {cat:"Graphics and settings",items:[
      "The <b>NVIDIA Streamline SDK</b> was updated to version 2.14.1. As a result, <b>DLSS Ray Reconstruction</b> now uses the latest Transformer model."
    ]},
    {cat:"Localization",items:[
      "Localization errors were fixed in all languages and general quality was improved."
    ]},
    {cat:"Other changes",items:[
      "<b>Image noise on armor</b> was especially noticeable indoors — fixed. <span style='color:var(--gdim)'>Note: The same item appears word for word in the English version of 2.02.00. The German version of 2.02.00 words it differently (grain reduced). The notes do not explain why it had to be fixed a second time.</span>",
      "Horses looked unnatural with certain <b>horse armors</b> — fixed."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>in preparation</em>. No download size, no build number.",
      "Source: official patch notes version 2.03.00, Pearl Abyss, 18.09.2026 01:00 UTC (boardNo 131), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.02.00",date:"11.09.2026",size:"Patch 2.02.00 brings Cross-Save for Mac and twelve bug fixes in six areas. Released on 11.09.2026 at 05:30 UTC (boardNo 130). At release it was available for Steam (PC/Mac), PlayStation, XBOX and Epic; the Mac App Store was still in preparation. Addendum 01.10.2026: The official page now also lists the Mac App Store with <em>Patch now available</em>. In the Mac App Store itself, the corresponding version 2.0.8 (\"adds the cross-save feature for Mac\") is listed per Apple since 16.09.2026 (02:16 UTC); when Pearl Abyss updated the page is not confirmed. The notes give no download size and no build number.",features:[
    {cat:"New feature",items:[
      "[Mac] <b>Cross-Save</b> was added. <span style='color:var(--gdim)'>The notes explain neither the requirements nor the exact scope of the transfer.</span>"
    ]},
    {cat:"Contents",items:[
      "When shining the lantern on an <b>NPC</b>, their owned items were not visible — fixed.",
      "The <b>housing feature</b> was not unlocked when the banner was placed at <b>Howling Hill Camp</b> with a full inventory — fixed.",
      "<b>Dornwallfestung</b> (German \"Dornwallfestung\") could not be liberated — fixed.",
      "After loading certain saves, items occasionally disappeared from the <b>trade goods storage</b> — fixed.",
      "During <b>\"Alustin's Words\"</b>, the letter disappeared under certain circumstances and blocked quest progress — fixed."
    ]},
    {cat:"Controls",items:[
      "Chaining <b>\"Force Palm: Dive\"</b> after <b>\"Force Palm: Jump\"</b> did not work correctly in certain situations — fixed. <span style='color:var(--gdim)'>Note: The German version writes \"Kraftfaust: Springen\" to \"Kraftfaust: Abtauchen\"; the mapping to the English names follows only the order in the sentence; the questlog game data (ability 10373) now confirm it. Community sources list Force Palm: Dive as one of the eight new Kliff abilities from 2.00.00; the 2.00.00 notes name none of them.</span>"
    ]},
    {cat:"UI",items:[
      "UI texts <b>trembled</b> in certain situations — fixed."
    ]},
    {cat:"Graphics and settings",items:[
      "The game could crash when starting a new game with <b>DLSS Frame Generation</b> enabled — fixed."
    ]},
    {cat:"Localization",items:[
      "Localization errors were fixed in all languages and general quality was improved.",
      "Certain <b>Arabic text</b> was not displayed correctly — fixed."
    ]},
    {cat:"Other changes",items:[
      "On armor, <b>image noise</b> was especially noticeable indoors — fixed. <span style='color:var(--gdim)'>Note: The German version says here that the grain was \"reduced\"; the English version reports the item as fixed. It appears again in 2.03.00.</span>",
      "Kliff's appearance looked unnatural with the <b>Crow Cloth Blindfold</b> (German \"Krähen-Stoffaugenbinde\") at certain settings — fixed."
    ]},
    {cat:"Platforms and source",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX, Epic Games Store and Mac App Store: <em>Patch now available</em> (as of 01.10.2026). At release the Mac App Store was still <em>in preparation</em>, see above. No download size, no build number.",
      "Source: official patch notes version 2.02.00, Pearl Abyss, 11.09.2026 05:30 UTC (boardNo 130); post header and platform status of both language versions compared on 01.10.2026."
    ]}
  ]},
  {ver:"2.01.00",date:"04.09.2026",size:"First content patch after the Enhanced rework, released 04.09.2026 04:20 UTC (boardNo 128). The notes themselves summarize it as \"various bug fixes and stabilization measures\", but that understates it: of the 35 items in six categories, 27 are phrased as \"A problem was fixed\" (count of the German version; the English version comes to 28 with \"Fixed\"), the rest are adjustments and three genuine additions — a new dispatch mission, camera tilt in Photo Mode and a tenfold increase of Camp resources when donating Silver. All platforms except the Mac App Store were supplied at the time of release. The download on Steam is around 3.7 GB per vulkk.com; Pearl Abyss itself gives no size, MP1st (console build 1.000.505, 04.09.2026) gives none either, and there is no second source for the 3.7 GB (checked 06.10.2026; vulkk.com was blocked for direct access). The figure therefore remains a single source.",features:[
    {cat:"Contents",items:[
      "In the <b>Greymane Camp</b>, the furniture was loaded but not the house — fixed.",
      "A different mount was summoned in certain situations when <b>summoning Blackstar</b> — fixed. <span style='color:var(--gdim)'>Context: Blackstar was already on the bug list in 2.00.00, where the issue was a missing cooldown. Two patches in a row on the same mount.</span>",
      "The quest <b>\"The Cursed Knight\"</b> was not completed even though all sub-missions had been fulfilled — fixed. <span style='color:var(--gdim)'>Context: a progression blocker. The notes do not say whether affected save files are repaired retroactively or whether the quest has to be restarted.</span>",
      "The value required to complete the <b>Camp donation mission</b> was actually set lower than stated — fixed. <span style='color:var(--gdim)'>Context: the wording leaves open which direction the correction went. Either the display was adjusted to the real value or the requirement was adjusted to the display. Neither the German nor the English version gives a number.</span>",
      "<b>\"Gold Bar Investment Mission\"</b> was added as a new <b>dispatch mission</b> (English <em>Gold Bar Investment Mission</em>). <span style='color:var(--gdim)'>Context: the only new game content in this patch; the other two additions are a convenience change and a balance change. Yield, duration and requirements are not in the notes. A single secondary source gives numbers for it, which are deliberately not adopted here because they could not be cross-checked anywhere.</span>",
      "For quests completed <b>while mounted</b>, the <b>horse's vitality</b> is now also restored on retry.",
      "In the <b>skill menu</b>, a new display shows which skills are unlocked by learning a specific skill knowledge. <span style='color:var(--gdim)'>Context: a direct consequence of the learning system reworked in 2.00.00 — the dependency tree was new there, but invisible.</span>",
      "The camera can now be tilted in <b>Photo Mode</b>.",
      "When <b>donating Silver to the Camp</b>, you now receive <b>ten times the amount of Camp resources</b>. <span style='color:var(--gdim)'>Context: the only quantified balance change of the patch. The rate before the tenfold increase is not in these or earlier notes, so no absolute value can be derived from it. Research has been paid for in Camp resources since 1.18.00; research costs given in Silver from before that are therefore no longer directly transferable. According to the notes, the tenfold increase only affects the Camp resources received when donating Silver.</span>"
    ]},
    {cat:"Combat / Action",items:[
      "Flight was canceled when <b>\"Force Transfer\"</b> was used during flight — fixed.",
      "The attack after using <b>\"Ambush\"</b> was executed in a direction other than toward the target in some situations — fixed.",
      "Characters froze <b>below the water surface</b> when <b>\"Body Slam\"</b> was used in shallow water — fixed.",
      "<b>Spirit</b> was not restored when <b>\"Focus\"</b> was used while hanging — fixed. <span style='color:var(--gdim)'>Note: touches the same mechanic as one of the eight new Kliff abilities from 2.00.00, which per community research is called Serenity and increases Spirit regeneration during Focus. The official notes give no name for this ability.</span>",
      "The <b>Precision Shot</b> was not performed with the <b>musket</b> — fixed.",
      "Your own <b>Greymanes and mounts</b> did not fight enemies in certain situations — fixed."
    ]},
    {cat:"UI",items:[
      "On first game launch, the <b>minimum font size</b> value is now adjusted with a single click on the arrow key.",
      "The bottom UI disappeared when a selection was entered at the same time as switching tabs while equipping or removing <b>Abyss Gear</b> — fixed.",
      "In certain environments, <b>Spanish could not be selected as voice language</b> — fixed. <span style='color:var(--gdim)'>Context: one of the five voice languages added only ten days earlier with 2.00.00.</span>",
      "The user interface was not displayed correctly in certain situations — fixed."
    ]},
    {cat:"Graphics and settings",items:[
      "Noticeable <b>image noise</b> occurred in <b>rainy weather or near puddles</b> — fixed.",
      "[Mac] Interiors appeared very dark on <b>M5 devices</b> due to a lighting rendering error — fixed.",
      "<b>Frame drops</b> occurred near fences when placing outdoor items in <b>Residence Mode</b> — fixed."
    ]},
    {cat:"Localization",items:[
      "Localization errors in all languages were fixed and the overall quality of the localization was improved. <span style='color:var(--gdim)'>Context: same catch-all entry as in 2.00.00, with no information on which languages or which passages.</span>"
    ]},
    {cat:"Other changes",items:[
      "<b>Interaction with NPCs</b> had a delay — fixed.",
      "The available amount for <b>Gold Bar payout</b> was displayed incorrectly when the player owned more items than the inventory could hold — fixed.",
      "The <b>Martial Monk's Cloth Robe</b> (English Martial Monk's Cloth Robe, questlog item 1000319) was categorized as a <b>headgear</b> item — fixed. <span style='color:var(--gdim)'>Context: an incorrect slot assignment in the equipment system, not a pure display error.</span>",
      "<b>Conveyor belts</b> placed in the <b>Chocolate Factory</b> did not work — fixed.",
      "<b>Headgear</b> was temporarily displayed when upgrading a weapon after selecting \"Headgear Display – Show Only in Combat\" — fixed.",
      "<b>Barden Middler</b> disappeared after the Calphade ending sequence as soon as he left the character's field of view — fixed.",
      "The \"Mark Target\" button prompt was not displayed when aiming with a <b>ranged weapon while sliding</b> — fixed.",
      "[Damiane/Oongka] <b>Kliff did not disappear while playing</b> and was still visible on screen — fixed.",
      "Objects overlapped with the <b>terrain</b> when selecting \"Examine\" in some regions — fixed. <span style='color:var(--gdim)'>Context: The English version describes the bug differently: when selecting \"Details\" for certain regions on the map, the terrain could block the camera view.</span>",
      "Occasionally, the player could carry the lantern and move even while a <b>Memory Fragment</b> was playing — fixed.",
      "<b>Scabbards</b> are no longer displayed for <b>unequipped swords</b>.",
      "During the quest <b>\"Thinning Blade\"</b>, the player could only interact with the <b>Stone Tablet</b> while standing on it — fixed."
    ]},
    {cat:"Platforms and source",items:[
      "At the time of release, the patch was available for <b>Steam (PC)</b>, <b>Steam (Mac)</b>, <b>PlayStation</b>, <b>XBOX</b> and the <b>Epic Games Store</b>; for the <b>Mac App Store</b> it was still <b>being prepared</b>. <b>Update 09.09.2026:</b> The official page now lists all six platforms including the <b>Mac App Store</b> with \"Patch now available\" — the lag has therefore been made up. <span style='color:var(--gdim)'>Context: The Mac App Store lagged behind at release. The publisher does not state when Pearl Abyss changed the page; the notice still carries only the release date 04.09.2026. In the Mac App Store itself, version 2.0.6 (\"various bug fixes and stability improvements\") is listed in Apple's version history on 09.09.2026, matching the time of the update. For the previous versions as well, the Mac App Store build arrived only days after the board date according to the version history: 2.00.00 on 27.08.2026, 2.00.01 on 31.08.2026, 2.00.02 on 02.09.2026.</span>",
      "Source: official patch notes version 2.01.00, Pearl Abyss, 04.09.2026 04:20 UTC (boardNo 128), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.00.02",date:"28.08.2026",size:"Second hotfix after the Enhanced overhaul, three items under the single heading Patch Details. The official page lists all six platforms with the status <em>Patch now available</em>; that they were supplied at the same time is not confirmed (in the Mac App Store, the matching version 2.0.5 is listed in the version history on 02.09.2026). The stated date 28.08.2026 is the timestamp of the notice on the official board (00:00 UTC, identical to 2.00.01), not a confirmed release date; indications point to 01.09.2026. There is an unresolved contradiction regarding the date, see the assessment below.",features:[
    {cat:"Patch details",items:[
      "The <b>lip sync</b> of characters was improved in some cutscenes. <span style='color:var(--gdim)'>Assessment: The English version says <em>partially improved</em> here, while the German version omits \"partially\" and therefore sounds like a complete fix. The same difference appears in 2.00.01, so it is not a slip but a pattern of the German version.</span>",
      "<b>Controls</b> were no longer possible when using the <b>small crane at Karin Quarry</b> — fixed.",
      "While <b>riding</b>, the player was forcibly dismounted upon colliding with a <b>wandering vendor</b> — fixed."
    ]},
    {cat:"Platforms and source",items:[
      "All six platforms (Steam PC, Steam Mac, PlayStation, XBOX, Epic Games Store, Mac App Store) are listed individually with the status <em>Patch now available</em>.",
      "<b>Unresolved date contradiction:</b> The official page carries the <b>same</b> timestamp 28.08.2026 00:00 UTC for 2.00.01 and 2.00.02, in both the German and the English version. Two separate hotfixes at the same second are implausible. Further indications point to <b>01.09.2026</b> for 2.00.02: The Steam announcement for the hotfix appeared on 01.09.2026 at 04:53 UTC (the one for 2.00.01 on 28.08.2026 at 13:21 UTC); for the other 46 mirrored patch posts, the Steam announcement comes at most about 23 hours after the board timestamp, here it is over four days. MP1st published its article (console build 1,000,493) on 01.09. with the wording <em>here are the fixes for today</em>, and in the Mac App Store the matching version 2.0.5 is listed on 02.09.2026. <span style='color:var(--gdim)'>We enter the official board date because the primary source takes precedence in this project, and we record the contradiction here instead of silently resolving it. The timestamp 00:00 UTC appears on the board for exactly three patch posts (1.04.02, 2.00.01, 2.00.02) and differs significantly from the Steam post for all three; it looks like a placeholder without a time of day. Console build numbers in the format 1,000,xxx never appear on the Pearl Abyss page and are considered unofficial here.</span>",
      "Source: official patch notes version 2.00.02, Pearl Abyss (boardNo 127), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.00.01",date:"28.08.2026",size:"First hotfix after the Enhanced overhaul, four items under the single heading Patch Details. Two of the four items are directly tied to the new features from 2.00.00: the Arabic text display and the lip sync of the newly voiced cutscenes. The Mac launch and the frame rate stand on their own.",features:[
    {cat:"Patch details",items:[
      "Some <b>texts</b> were displayed incorrectly when the <b>text language was set to Arabic</b> — fixed. <span style='color:var(--gdim)'>Assessment: Arabic was added three days earlier with 2.00.00 as a new interface and subtitle language.</span>",
      "The <b>lip sync</b> of characters was improved in some cutscenes. <span style='color:var(--gdim)'>Assessment: The English version says <em>partially improved</em>, the German version omits \"partially\". The background is probably the five new voice-overs from 2.00.00.</span>",
      "The <b>frame rate</b> dropped in certain situations — fixed.",
      "[Steam Mac] The game could not be launched in certain <b>macOS environments</b> — fixed."
    ]},
    {cat:"Platforms and source",items:[
      "All six platforms (Steam PC, Steam Mac, PlayStation, XBOX, Epic Games Store, Mac App Store) are listed individually with the status <em>Patch now available</em>.",
      "<b>Known Issues page (boardNo 68):</b> The official list of known issues contained an entry about <b>Arabic help texts and key bindings not being displayed</b>, even though this patch reports the faulty Arabic text display as fixed. <span style='color:var(--gdim)'>Assessment: The wordings are not identical, so these may be two different bugs. Comparison on 08.09.2026: Both language versions of the Known Issues page then showed the same update status of 08.09.2026, 06:00 UTC and still listed the Arabic help text bug. Addendum 01.10.2026: The current list (update status 21.09.2026, 14:00 UTC, German and English) no longer contains an Arabic entry; when and why it was removed is not stated by Pearl Abyss. Whether it was identical to the fixed text bug remains open.</span>",
      "Source: official patch notes version 2.00.01, Pearl Abyss, 28.08.2026 00:00 UTC (boardNo 126), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.00.00",date:"25.08.2026",size:"The largest patch since release and the reason for the version jump from 1.18 to 2.0: With it, the game is called <b>Crimson Desert Enhanced</b>. Released 25.08.2026 18:20 UTC (boardNo 123), 49 individual items in seven sections. Key parts are five new voice-overs including an Arabic interface, a reworked skill learning system with the new currency Abyss Link, eight new Kliff skills, additional story scenes and a phased Golden Star boss fight. The update is free for all existing players. The page lists all six platforms with <em>Patch now available</em> (as of 01.10.2026); according to the capture, it still listed the Mac App Store as <em>in preparation</em> on 31.08.2026 at 23:07 UTC, although version 2.0.2 (\"This patch applies the Crimson Desert Enhanced update\") is already listed there on 27.08.2026 according to the Apple version history.",features:[
    {cat:"Core changes in Enhanced",items:[
      "The <b>main story and quests</b> were improved, the <b>comprehensibility of the main story</b> was improved. To deepen the <b>boss stories</b>, <b>lore, items, memory fragments as well as dialogues and conversations</b> were added. <span style='color:var(--gdim)'>Assessment: the most consequential item of the entire patch for a wiki, and at the same time the vaguest. The notes name no boss, no location and no number for this item. Which memory fragments were added and where they are located is therefore open.</span>",
      "<b>Five new voice-over languages</b>: German, French, Spanish, Japanese, Brazilian Portuguese. Also <b>Arabic</b> as a new game language for interface and subtitles. <span style='color:var(--gdim)'>Context: On Steam, PlayStation, Xbox and Epic, the desired language must be selected and downloaded via the platform settings, not in the game menu; Pearl Abyss has published a separate guide (boardNo 124).</span>",
      "<b>\"Abyss Link\"</b> (English: <em>Abyss Link</em>) was added as a new currency for learning skills. When a character learns a skill using an <b>Abyss Artifact</b>, <b>all other playable characters automatically receive Abyss Link equal to the Abyss Artifacts used</b>.",
      "<b>Resetting</b> learned skills is now possible <b>for each character individually</b> instead of only together. Each character spends its own Abyss Link; on reset it is refunded.",
      "<b>Caution on first launch after the update:</b> With the introduction of Abyss Link, <b>previously learned skills are reset</b> and the Abyss Artifacts used as well as other currencies are refunded. <span style='color:var(--gdim)'>Context: This is a one-time mandatory reset, not a bug. Per the notes, the Abyss Artifacts used and other currencies are refunded.</span>",
      "When <b>starting a new game</b>, the <b>currencies and Abyss Link earned in existing save files can be carried over</b>. This feature is available <b>once all main quests are completed</b>. <span style='color:var(--gdim)'>Context: The notes do not mention New Game Plus. Per the wording, currencies and Abyss Link are carried over; skills, gear or quest progress are not mentioned (cross-check 06.10.2026: the accompanying announcement \"Crimson Desert Enhanced Update Now Available\", boardNo 125, does not mention a carry-over either). With 2.03.00, Silver amounts from 1,000 are credited as Silver bundles.</span>",
      "<b>Eight new Kliff abilities</b> were added. They can be learned from a certain point in the main story. <span style='color:var(--gdim)'>The notes name neither the abilities nor the point. Community research lists these eight: <em>Flowing Force Palm</em> (more damage on the first two Force Palm hits, plus an extra hit), <em>Ascending Force Palm</em> (higher jump, improved Force Palm: Jump), <em>Descending Force Palm</em> (plunge attack following Force Palm: Jump), <em>Enraged Parry</em> (parry in the middle of an ongoing action), <em>Serenity</em> (more Spirit regeneration during Focus), <em>Water Stride</em> (walk across water surfaces instead of swimming; the official notes for 2.03.00 mention an ability <em>Water Stride</em>, one source writes <em>Water Slide</em>), <em>Enhanced Flight</em> (dive without fall damage) and <em>Finishing Rush</em> (switch to the next enemy with a light attack after a hit).</span>",
      "<b>On the confirmation status of these eight names:</b> They do not appear in the 2.00.00 notes. A single Western guide site is the original source, several other sites visibly copy from it, partly with their own typos. Independently, a Korean specialist article from 03.09.2026 confirms the number and effects. <span style='color:var(--gdim)'>Deliberately NOT adopted are the circulating figures on Abyss Artifact costs, level requirements and the assignment to the ability trees: the original source contradicts itself on the tree assignment within the same article, and for the costs there is only this one line of data. German names only appear in later official notes: German \"Wasserlauf\" for Water Stride (2.03.00) and, assigned by sentence order, German \"Kraftfaust: Abtauchen\" for Descending Force Palm (2.02.00). For the remaining six, no German names are documented in the notes. Addendum 04.10.2026: The questlog game data now list all eight abilities including German names (among others German \"Kraftfaust: Abtauchen\" for Descending Force Palm, German \"Flug verbessern\" for the official name Enhanced Flight); level requirements and tree assignment per Fextralife are now in the abilities section, and discrepancies between the guides are noted there.</span>",
      "The <b>main quest UI</b> has been improved."
    ]},
    {cat:"Contents",items:[
      "<b>Crafting items at the Kilnden workshop</b> did not work properly — fixed.",
      "The <b>Blackstar</b> could be ridden <b>without a cooldown</b> in certain situations — fixed.",
      "When captured as a wanted outlaw in the <b>war-torn Calphade region</b>, you were locked in the <b>Calphade Castle prison</b> — fixed."
    ]},
    {cat:"Controls",items:[
      "The option <b>\"Flying Mount Controls\"</b> was added, found in the menu \"Misc – Input\". <span style='color:var(--gdim)'>Note: The notes give no examples. The wiki lists the dragons Schwarzstern, Wyvern and Wild Wyvern (temporary) as flying mounts; the hot air balloons (Wolkenpfad Cloud Wagon, Himmelsweg Cloud Wagon) are listed there as vehicles — whether the option affects them too is not confirmed.</span>",
      "With <b>\"Camera\"</b>, the flying mount moves in the direction the camera is facing.",
      "With <b>\"Manual\"</b>, the flying mount's movement does not follow the camera direction; ascending and descending is done via a separate input. <span style='color:var(--gdim)'>Context: In the English version, the verb is missing at exactly this point and the sentence breaks off mid-statement. The German version is complete here and therefore the more reliable source.</span>"
    ]},
    {cat:"Combat / Action",items:[
      "The quest <b>\"Unerwartetes Geschenk\"</b> was changed so that the skill <b>\"Doppelsprung\"</b> is learned as the gift reward from <b>Bilwise</b>. <span style='color:var(--gdim)'>Context: This ties the double jump to a specific quest. The notes do not say how players obtained it before the patch.</span>",
      "<b>Damage taken by companion characters</b> has been reduced.",
      "The <b>Axiom Force</b> could not be used during flight in <b>safe zones</b> — fixed.",
      "You took damage when near the <b>Phantom Knights of the Forgotten General</b> as they appeared — fixed. <span style='color:var(--gdim)'>Context: The German version speaks of multiple Phantom Knights, the English version only of a single one.</span>",
      "The <b>ricochet shot effect of Archer Gloves</b> was not applied when firing <b>special arrows</b> — fixed.",
      "After using the <b>\"Lift\"</b> skill, a character was thrown in a different direction than the throwing motion indicated — fixed.",
      "The boss fight against <b>Golden Star</b> was <b>split into multiple phases</b> and expanded with <b>phase-specific attack patterns</b>. <span style='color:var(--gdim)'>Context: the only item in the patch that reworks a boss fight. The notes state neither the number of phases nor the new patterns. As of 01.10.2026, no documentation of the fight after the patch could be found in the sources checked: the Fextralife page was last edited on 28.04.2026, and a boss guide from 04.09.2026 explicitly relies only on sources from before 25.08.2026. Until then, the available Golden Star strategies describe the state before the patch.</span>"
    ]},
    {cat:"UI",items:[
      "The <b>contribution currency UI</b> occasionally was not hidden during gameplay — fixed.",
      "Certain <b>skill lore entries</b> were displayed in the <b>\"Notifications\"</b> tab — fixed."
    ]},
    {cat:"Localization",items:[
      "Localization errors in all languages were fixed and the overall quality of the localization was improved."
    ]},
    {cat:"Other changes",items:[
      "The <b>afterimage</b> appeared with a delay when a <b>memory fragment was illuminated with the lantern</b> — fixed.",
      "In <b>Chapter 2</b>, the hint text did not disappear when a memory fragment was obtained with the <b>\"Reflect Light\"</b> skill — fixed.",
      "<b>Damiane</b> could use <b>Shield Throw</b> while falling — fixed.",
      "With the <b>musket</b> equipped, its appearance was visible even during minigames such as <b>Two-Leaf</b> — fixed.",
      "The <b>Ghost Knight</b> summoned via the Abyss Gear <b>\"Judgment of the Spirit\"</b> was hit by projectiles — fixed.",
      "In certain situations, the player did not dismount when <b>falling from a great height</b> — fixed.",
      "<b>Trade goods in the stable</b> could not be moved to the <b>horse inventory</b> — fixed.",
      "Some <b>quest and lore images</b> have been improved.",
      "<b>Puzzle hints</b> were obscured by <b>tree roots</b> — fixed.",
      "Some <b>robes</b> were displayed incorrectly — fixed.",
      "The <b>crane</b> was damaged when the iron chain was shot with an <b>element-enhanced bow</b> during the mission \"House Roberts › Land in Turmoil › Sealed in Stone › Bring the Buried Relic to the Surface\" — fixed.",
      "The <b>Demeniss Chainsaw</b> can now be <b>donated at the camp</b>.",
      "Certain <b>terrain objects</b> were displayed incorrectly — fixed.",
      "If <b>Wusa or Maegu</b> dies during the tutorial cutscene in <b>Chapter 9 \"An Unknown Voice\"</b>, it can now be restarted."
    ]},
    {cat:"What Enhanced means for returning players",items:[
      "The update is <b>free</b> and is added automatically with the latest version. It is <b>not a new product</b>: Steam App ID, PlayStation and Xbox product identifiers remain the same as at launch, only the displayed title was changed. A second purchase is not necessary.",
      "<b>Existing save files remain usable.</b> The only restriction is the one-time skill reset with refund described above.",
      "Source: official patch notes version 2.00.00, Pearl Abyss, 25.08.2026 18:20 UTC (boardNo 123), German and English versions cross-checked point by point; plus the accompanying announcements on Enhanced (boardNo 125) and language support (boardNo 124)."
    ]}
  ]},
  {ver:"1.18.02",date:"16.08.2026",size:"Second hotfix of the day, six hours after 1.18.01. Release 10:00 UTC. Four bug fixes under the single heading Patch Details — the notes have no subcategories for this patch. All six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) are listed individually with the status <em>Patch now available</em>. Unlike 1.15.00 through 1.18.00, where the page still lists the Mac App Store as \"in-progress\" to this day, here it is listed as \"available\"; a capture from 20.08.2026 already shows this for 1.18.01. Availability on the Mac App Store at the time of release was therefore not confirmed: its version history lists 1.0.37 on 18.08.2026 and 1.0.38 on 19.08.2026. The focus is on two bugs that affected player holdings: a Greymanes display stuck at 0 and reset Silver",features:[
    {cat:"Patch details",items:[
      "The number of <b>Greymanes</b> was displayed as <b>0</b> in the <b>Camp currency UI</b> — fixed. <span style='color:var(--gdim)'>Context: The notes do not say whether only the display was wrong or the actual amount, and name neither a condition nor the affected saves. The English version speaks of <em>comrades</em> at this point, the German version of <em>Graumähnen</em> — the same fix, just named differently in each language version.</span>",
      "On certain saves, the amount of owned <b>Silver was reset</b> when the quest <b>Secret Deal</b> was completed — fixed. <span style='color:var(--gdim)'>Context: the most serious item of this hotfix, because it destroyed player holdings. The notes do NOT say whether Silver that was already lost will be refunded, which saves were affected, and whether the loss was complete or partial.</span>",
      "The <b>player's movement animations</b> looked choppy or unnatural — fixed. <span style='color:var(--gdim)'>Context: It is not stated whether this was tied to a platform, a frame rate, or a specific type of movement.</span>",
      "In certain situations, the <b>character could no longer be controlled after using the shop</b> — fixed. <span style='color:var(--gdim)'>Context: The triggering situation is not named. The notes also do not say whether reloading helped or whether the save was blocked.</span>"
    ]},
    {cat:"Known Issues (as of 17.08.2026)",items:[
      "The official Known Issues page (boardNo 68) was revised on <b>17.08.2026 at 09:00 UTC</b> and now lists <b>10 items</b> instead of the 13 as of 15.08.2026. <span style='color:var(--gdim)'>Context: This is not an update but a rewrite of the list. The page has no change history, so it cannot be traced which items were removed and which were merged. The patch notes for 1.18.01 and 1.18.02 do not mention the revision at all.</span>",
      "<b>The previously unexplained count discrepancy has resolved itself</b>: On 15.08.2026 the page stated a total of 14 with only 13 items listed. The version from 17.08.2026 has no total at all. <span style='color:var(--gdim)'>Context: So the discrepancy was not corrected; the number was simply removed. Which count was right remains open.</span>",
      "<span style='color:var(--gdim)'>The ten tracked issues: missing interaction with NPCs, mounts and objects (with the official workaround of restarting the game), immobile fish while fishing, blocked Greymanes faction quests as Damiane or Oongka, the dodge key with the <em>Hold</em> setting, NPCs not riding along on legendary mounts for quest progress, two Mac issues (mouse cursor position in housing mode, colorblind filter not applied to the UI), the PlayStation freeze when entering names quickly on the virtual keyboard (with the request to type slowly), the white screen on the GTX 1060 with FSR Upscaling combined with Frame Generation, and the FSR4 rain bug.</span>",
      "<span style='color:var(--gdim)'>Oddity on the official page, deliberately not smoothed over here: The Mac item on the colorblind filter is the only one phrased in the perfect tense (\"a problem was fixed\"), even though it is listed under <em>Known Issues</em>. Either the fix was left in the list by mistake or the wording is an editorial error. This wiki reproduces the wording without interpreting it.</span>"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.18.02 (notice board boardNo 120, release 16.08.2026 10:00 UTC), title <b>Patch Notes Version 1.18.02 (Hotfix for All Platforms)</b>. Primary source retrieved directly in both language versions. Three independent captures agree on all four items and were additionally cross-checked against the full page text.",
      "<span style='color:var(--gdim)'>Negative findings, explicitly checked: The page gives <b>no build number</b> in the format 1.000.xxx — a targeted text search across both language versions returns zero hits. It also has <b>no subcategories</b> such as Content, Bug Fixes, or Others, only the single heading <em>Patch Details</em>; differing structures come from the trade press, not from Pearl Abyss. Under <em>Known Issues</em>, the patch page itself lists no actual items, only a link to boardNo 68.</span>",
      "<span style='color:var(--gdim)'>The \"four items\" figure is this wiki's count, not a quote: There is no introductory sentence before the list under <em>Patch Details</em> on the official page that states a number.</span>"
    ]}
  ]},
  {ver:"1.18.01",date:"16.08.2026",size:"First of two hotfixes on this day, less than 25 hours after the large cumulative patch 1.18.00. Release 04:00 UTC. Four bug fixes under the single heading Patch Details, all six platforms listed individually with the status <em>Patch now available</em>. Notable is less the content than the reference: three of the four items clear up exactly the bugs that had been newly added to the official Known Issues list the day before",features:[
    {cat:"Patch details",items:[
      "With a <b>lit lantern</b>, the <b>interaction menu opened with a delay</b> when talking to an NPC — fixed. <span style='color:var(--gdim)'>Context: This item appeared as a new entry in the official Known Issues list on 15.08.2026 and was thus officially known for about a day. The notes do not say how long the delay was.</span>",
      "Some <b>housing system items</b> placed in <b>version 1.12.00 or earlier</b> were not displayed — fixed. <span style='color:var(--gdim)'>Context: also an item that had been newly added to the Known Issues list the day before. Whether the items were only invisible or actually lost, and whether they return on their own after the patch, is not stated.</span>",
      "The game <b>crashed in certain situations right after connecting</b> — fixed. <span style='color:var(--gdim)'>Context: the most severe of the three Known Issues items rolled back, worded there as unexpected closing after launch. The German version speaks of a crash after connecting, the English one of unexpected closing after launch — same fix, translated differently. Neither version names the triggering situation.</span>",
      "Certain <b>regions on the world map</b> were displayed incorrectly — fixed. <span style='color:var(--gdim)'>Context: the only one of the four items with no precursor in the Known Issues list. Which regions were affected and what the display error was, the notes do not say. A link to the distinction between map areas introduced in 1.18.00 is plausible, but the notes do not make it.</span>"
    ]},
    {cat:"Context",items:[
      "<b>Three of the four new Known Issues from 15.08.2026 are resolved by this hotfix</b>: delayed interaction menu, invisible housing items and the crash after launch. <span style='color:var(--gdim)'>Of this group of four, only the item stating that interactions with NPCs, mounts and certain objects are unavailable in certain situations remains open. It is still listed first in the revised list from 17.08.2026, now supplemented by the official workaround of restarting the game.</span>",
      "<span style='color:var(--gdim)'>This mapping is a comparison made by this wiki, not a statement by Pearl Abyss: the patch notes for 1.18.01 do not mention the Known Issues list and nowhere claim to clear items from it. The wording matches so closely, however, that coincidence is ruled out.</span>"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.18.01 (Notice Board boardNo 119, release 16.08.2026 04:00 UTC), title <b>Patch Notes Version 1.18.01 (Hotfix for All Platforms)</b>. Primary source retrieved directly in both language versions, three independent captures additionally cross-checked against the full page text.",
      "<span style='color:var(--gdim)'>Negative findings, explicitly checked: <b>no build number</b> in the format 1.000.xxx on the page (the only similar-looking number is the version reference 1.12.00 in the body text), <b>no subcategories</b> except <em>Patch Details</em>, and under <em>Known Issues</em> only a reference link instead of items of its own. One of the three captures wrongly counted this link as a fifth patch item — the confirmed count is four.</span>"
    ]}
  ]},
  {ver:"1.18.00",date:"15.08.2026",size:"Large collective patch, rolled out on all platforms per the notes. Steam (PC), Steam (Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store at a later time per the notes (in-progress). Release 03:43 UTC. 42 individual items under the official collective heading Main Improvements in seven categories — in terms of content, the biggest addition is the Knowledge category <b>Quests</b> with 8 subcategories, plus the lock-on camera rotation expanded from two to three levels. The official self-description nonetheless mentions only bug fixes and stability",features:[
    {cat:"Content",items:[
      "The new Knowledge category <b>Quests</b> was added. <span style='color:var(--gdim)'>Context: The notes do not say where the category sits in the menu, whether it has a completion indicator or rewards, or whether collecting has a gameplay effect. Whether existing Knowledge categories were reordered is not stated either.</span>",
      "The new category consists of <b>8 subcategories</b>: main quests, faction quests, investigation quests, research quests, daily-life quests, Guide, archive records and constellations. <span style='color:var(--gdim)'>Context: The notes do not say how many entries exist per subcategory or whether the list will grow later. Caution with <em>Guide</em> — the official German version translates it as <em>Leader</em> (a person), not as a guide in the sense of a manual; which reading is meant in the game is not clear from the notes. <em>Constellations</em> likewise has no stated link to any system.</span>",
      "Certain quest Knowledge entries are granted <b>retroactively</b> if the associated quest has already been completed. <span style='color:var(--gdim)'>Context: The key word is <em>Certain</em>. It explicitly does NOT say that all completed quests are credited retroactively, nor when the credit is applied.</span>",
      "The resource required for <b>Research</b> was changed from <b>Silver</b> to <b>camp funds</b>. <span style='color:var(--gdim)'>Context: The notes give no numerical values — no costs, no conversion rate and no statement on whether Research becomes more or less expensive as a result. Whether Silver already spent is refunded and whether ongoing Research is affected is not stated.</span>",
      "<b>High-quality trade goods</b> could be stacked and loaded in quantities of up to <b>100</b> — fixed. <span style='color:var(--gdim)'>Context: The notes do not say which goods are meant or which limit applies now instead. The word exploit is not used, and whether already loaded stocks are corrected remains open.</span>",
      "In certain situations, no <b>Vendors at trading stalls</b> appeared — fixed. <span style='color:var(--gdim)'>Context: Location, time of day and cause are not stated. The German version specifies <em>road trading posts</em> instead, while the English original says only <em>trading stalls</em>.</span>",
      "The location of the item <b>Baker's Note</b> from the quest <b>Haverson's Request</b> was changed. <span style='color:var(--gdim)'>Assessment: Neither the old nor the new location is named. Whether players with the quest in progress can still find the item at the old location is not stated. Official German names: quest <em>German \"Anfrage von Haverson\"</em>, item <em>German \"Notiz des Bäckers\"</em>.</span>",
      "<b>Animal lore by picking up</b>: Lore about certain animals can now be obtained by picking them up instead of killing them. <span style='color:var(--gdim)'>Note: The notes do not say which animals are affected. They also do not say whether killing still works or was replaced, or whether animals already killed count retroactively.</span>",
      "The wording of certain <b>boss lore entries</b> was improved. <span style='color:var(--gdim)'>Note: Text only. No boss is named, and neither the old nor the new text is shown. The German version adds the assessment that the entries felt <em>inappropriate</em> — this assessment is missing in the English original.</span>",
      "<b>Horse equipment</b> can now be equipped at the <b>stable</b>. <span style='color:var(--gdim)'>Note: The notes do not say which equipment pieces are meant (saddle, bridle, horseshoes, armor), whether this applies to all stables, or how it worked before. Official German term: <em>Pferdegeschirr</em>.</span>",
      "The <b>contemplating statue</b> reverted to its unrepaired state in certain situations during the repair quest in <b>Jijeong Temple</b> — fixed. <span style='color:var(--gdim)'>Note: The German version assigns this to <b>Chapter 9</b>, while the English one names no chapter, so the chapter is only attested on the translation side. The notes do not say whether affected saves repair themselves.</span>",
      "<b>Kilnden Workshop</b>: In the Chapter 4 quest <em>The Price of Knowledge > Mysterious Pot > Kiln Repair</em>, the broken pieces of the kiln can now be reattached with <b>Power Transfer</b>. <span style='color:var(--gdim)'>Assessment: The notes say <em>Improved</em>, not <em>Fixed</em>, so it remains open whether the repair worked at all before and whether the old method still works. Official German names: <em>German \"Der Preis des Wissens > Geheimnisvoller Eisentopf > Brennofen-Reparatur\"</em>, ability <em>German \"Kraftübertragung\"</em>. The German version speaks of the severed part in the singular, the English one of <em>the broken pieces</em> in the plural.</span>",
      "The sub-objective <b>Defeat the enemies around the cabin</b> did not appear near <b>Stonehill House</b>: fixed. <span style='color:var(--gdim)'>Assessment: The notes do not say which main quest the sub-objective belongs to or whether it was a progression blocker. Official German names: <em>German \"Besiege die Feinde rund um die Hütte\"</em> at <em>German \"Haus Steinhügel\"</em>.</span>",
      "The knowledge <b>Mysterious Invitation</b> can now be obtained after completing <b>Read the memory beneath Delesyia Castle</b>. <span style='color:var(--gdim)'>Assessment: The notes say <em>Improved</em>, leaving open whether the knowledge was previously unobtainable (bug) or only obtainable differently (design change). Whether it is granted retroactively is not stated. Official German names: knowledge <em>German \"Geheimnisvolle Einladung\"</em>, prerequisite <em>German \"Sieh dir die Erinnerung in der Burg Delesyia an\"</em>.</span>"
    ]},
    {cat:"Controls",items:[
      "New options for <b>Lock-on Camera Rotation</b> (rotation of the locked-on camera) were added. <span style='color:var(--gdim)'>Note: Heading line of the official notes only; the details are in the following items. The notes do NOT say which option is the default after the patch — this is the most important open question in practice, because it is unclear what the previous on/off setting is mapped to.</span>",
      "<b>Lock-on Camera Rotation</b> under <em>Input</em> in the game settings now has <b>three options</b> — manual, semi-auto and auto — instead of the previous two (enabled and disabled). <span style='color:var(--gdim)'>Note: It is not stated whether the option applies globally, per weapon or per enemy type, or whether it has the same name on console and PC.</span>",
      "<b>Manual</b>: While locked on, the camera can be rotated with the right stick or mouse. <span style='color:var(--gdim)'>Per the notes, explicitly corresponds to the previous setting <em>enabled</em>. It is not stated whether the camera can lose the target in this mode.</span>",
      "<b>Semi-auto</b>: While locked on, the camera can be rotated with the right stick or mouse only within a limited range. <span style='color:var(--gdim)'>Note: This is the only truly new option — it is the only one with no stated previous equivalent. The limited range is not quantified: no angle, no degree value, no indication whether it is configurable. The German version specifies <em>angle range</em>.</span>",
      "<b>Auto</b>: While locked on, the camera cannot be rotated with either the right stick or the mouse. <span style='color:var(--gdim)'>Per the notes, explicitly corresponds to the previous setting <em>disabled</em>. The notes do not say what the camera follows in this mode.</span>",
      "In certain situations, <b>targets could not be locked on while riding with a ranged weapon</b> — fixed. <span style='color:var(--gdim)'>Note: No weapon is named, no mount type, no cause.</span>",
      "The <b>quick select arrow</b> moved unnaturally — fixed. <span style='color:var(--gdim)'>Note: The English original leaves open whether a UI pointer in the quick select wheel or an arrow item is meant; the German version translates <em>arrow</em> as <em>Zeiger</em> (pointer), which supports the UI reading.</span>"
    ]},
    {cat:"Combat/Action",items:[
      "Certain <b>special mounts</b> got stuck when crossing low ledges — improved. <span style='color:var(--gdim)'>Note: The notes deliberately say <em>Improved</em> instead of <em>Fixed</em>, so they explicitly do not claim a complete fix. It is not stated which mounts are meant or what <em>low ledges</em> means in numbers.</span>",
      "The player was <b>unable to climb through windows</b> even though there was no obstacle — fixed. <span style='color:var(--gdim)'>Assessment: No location, no affected window types or buildings, no cause.</span>",
      "<b>Welsmensch</b> repeatedly performed the same action at the same spot under certain circumstances: fixed. <span style='color:var(--gdim)'>Assessment: The notes do not say which action or which spot. That Welsmensch is a boss appears only in the German version (<em>German \"der Boss Welsmensch\"</em>), not in the English original. Whether the fight was impossible to complete because of this remains open. This wiki lists him as an optional faction boss at the pond on the south coast of Hernand (Vellua/Vallua) from the quest <em>Beyond the Silent Waves</em> of the Vellua fishermen's guild; this placement comes from the wiki's existing data, not from the patch notes.</span>"
    ]},
    {cat:"UI",items:[
      "On the <b>map</b>, areas revealed by <b>ringing the bell</b> can now be visually distinguished from areas explored on your own. <span style='color:var(--gdim)'>Assessment: The notes do not describe HOW the distinction looks — no color, no fog effect, no brightness level. A description with darker and lighter fog circulating in trade press reports appears in neither language version and is therefore not confirmed. The German version specifies the world map.</span>"
    ]},
    {cat:"Graphics/Settings",items:[
      "<b>Indoor lighting effects</b> were unstable in certain situations — fixed. <span style='color:var(--gdim)'>Assessment: The notes do not say what <em>unstable</em> means (flickering, dropouts, color jumps); no location and no hardware dependency either.</span>",
      "The <b>camera</b> stuttered or shook when controlled at <b>low FPS</b> — fixed. <span style='color:var(--gdim)'>Assessment: No FPS threshold is given. What was fixed is the camera shake, not the low frame rate itself.</span>",
      "On certain <b>lower-end graphics cards</b>, including the <b>GTX 1060</b>, rendering was displayed incorrectly with <b>FSR Frame Generation</b> or <b>XeSS Frame Generation</b> enabled — fixed. <span style='color:var(--gdim)'>Assessment: The GTX 1060 is the only card named, the others remain open — so the notes do not claim to list all affected cards. DLSS Frame Generation is explicitly not mentioned. What <em>corrupted</em> meant specifically is not stated. For comparison: the Known Issues list previously listed the white screen with FSR Upscaling combined with Frame Generation for the GTX 1060.</span>"
    ]},
    {cat:"Localization",items:[
      "Various localization errors fixed and localization quality improved in all languages. <span style='color:var(--gdim)'>Assessment: Identical catch-all entry as in 1.17.00. No language, no specific text error, no scope is named — it cannot be verified whether German was affected at all.</span>"
    ]},
    {cat:"Others",items:[
      "When <b>reviving at a revival point</b>, the game occasionally returned to the <b>title screen</b> — fixed. <span style='color:var(--gdim)'>Assessment: The notes do not say whether it was a crash or a controlled kick back, whether progress was lost, or which platforms were affected. The German version differs and says <em>Kontrollpunkt</em> (checkpoint).</span>",
      "The <b>voice-over of a help pop-up</b> was also played back sped up when fast-forwarding a cutscene — fixed. <span style='color:var(--gdim)'>Assessment: It is not stated which help pop-up is meant.</span>",
      "<b>Workers</b> did not function properly after loading a save — fixed. <span style='color:var(--gdim)'>Assessment: The notes do not say what <em>workers</em> exactly means (camp workers) or what the malfunction consisted of. The German version narrows it to movement (<em>did not move properly</em>). Whether production failed or losses are compensated remains open.</span>",
      "Ordinary <b>NPCs</b> were placed in <b>blockaded areas</b> — fixed. <span style='color:var(--gdim)'>Assessment: No location. The German version translates <em>blockaded</em> as <em>besetzte Regionen</em> (occupied regions), which suggests something different (militarily occupied instead of sealed off) — which reading is correct cannot be decided from the notes.</span>",
      "The <b>animation of a mounted character</b> looked broken — fixed. <span style='color:var(--gdim)'>Assessment: Neither mount nor character nor the type of display error is named.</span>",
      "The character occasionally ended up in the <b>broken Abyss loop</b> on the <b>Abyss Sky Loop Bridge</b>: fixed. <span style='color:var(--gdim)'>Assessment: Whether the character got stuck there, died or was merely mispositioned is not stated. Official German names: <em>German \"Himmelsschleifenbrücke\"</em> and <em>German \"Zerbrochener Abyss-Ring\"</em>; ring and loop do not match cleanly.</span>",
      "The <b>time-lapse effect</b> was not applied after using <b>Focus Mode</b> — fixed. <span style='color:var(--gdim)'>Assessment: The notes do not explain what the effect does in the game; the German version describes it as an effect for accelerated passage of time. Whether it is a visual effect or a game mechanic remains open.</span>",
      "Certain <b>equipment</b> appeared to <b>clip</b> through the character — fixed. <span style='color:var(--gdim)'>Assessment: No armor piece, no character and no model are named.</span>",
      "<b>Aeserion</b>'s movements looked faulty: fixed. <span style='color:var(--gdim)'>Assessment: The notes do not say who or what Aeserion is or what the faulty movement was. This wiki lists <b>Aeserion the Great Serpent</b> as a boss at the Serpent Shrine in Delesyia (south of Rope Harbor) from the faction <em>Shackled God</em>; this assignment comes from the wiki's existing data, not from the patch notes, and the notes do not explicitly confirm that the same Aeserion is meant.</span>",
      "<b>Progression blocker fixed</b>: Progress was blocked if the player switched to <b>Oongka</b> before meeting <b>Torstein</b> during <b>Time to Face Justice</b>. <span style='color:var(--gdim)'>Assessment: The only bug of this patch explicitly named as a progression blocker. Whether already blocked saves are resolved by the patch or an older save has to be loaded is not stated in the notes. Official German quest name: <em>German \"Zeit, der Gerechtigkeit ins Auge zu blicken\"</em>.</span>",
      "When operating the <b>heater</b>, several <b>oil canisters</b> could be inserted into the same slot, fixed. <span style='color:var(--gdim)'>Context: It does not say whether canisters were lost or whether this was a duplication exploit. The language versions differ: the German one mentions oil barrels, an oil barrel holder, and that they could be attached on top of each other.</span>",
      "In <b>shops</b> and <b>dye houses</b>, with <b>Preview Only Selected</b> active, a shield was displayed after equipping <b>dual weapons</b>, fixed. <span style='color:var(--gdim)'>Context: Purely a preview display bug; the notes do not say that the actual equipment was affected. German option name, translated: <em>Show Selected Items Only</em>. Related in topic, but a different bug than the shield bug from 1.16.03.</span>",
      "Sound effects of <b>Abyss Gear abilities</b> were played even when their volume was set to <b>0</b>, fixed. <span style='color:var(--gdim)'>Context: So too loud, not too quiet. Trade press reports that describe this item as volume being too low reverse the official wording and are wrong. The German version specifies sound effect volume, while the English one only says <em>their volume</em>.</span>"
    ]},
    {cat:"Known Issues (as of 15.08.2026)",items:[
      "The official Known Issues page (boardNo 68) was updated on <b>15.08.2026 at 12:50 UTC</b>, about nine hours AFTER the patch. It now lists <b>13 items</b>, compared to 9 as of the previously documented state of 04.08.2026. <span style='color:var(--gdim)'>Context: The patch notes for 1.18.00 themselves list no known issue at all and do not say whether the list was updated for this patch. The page keeps no change history; the timing suggests a connection, but it is not officially confirmed. Note on the count: a total given on the page said 14, but 13 items were actually listed. <b>Addendum of 21.08.2026:</b> The discrepancy was never corrected. The page was rewritten on 17.08.2026 and has since stated no total at all, with 10 items instead of 13. See the entry for 1.18.02.</span>",
      "<b>New compared to the state of 04.08.2026</b> are four items: The interaction menu opens <b>with a delay</b> when talking to an NPC while the lantern is lit. <span style='color:var(--gold);font-weight:600'>Fixed in Hotfix 1.18.01 on 16.08.2026.</span>",
      "Interactions with <b>NPCs, mounts, and certain objects</b> are unavailable in certain situations. <span style='color:var(--gdim)'>The only one of the four new items still open. It is listed first in the revised list of 17.08.2026, now supplemented by the official workaround of restarting the game.</span>",
      "<b>Housing items</b> placed in version 1.12.00 or earlier are not displayed. <span style='color:var(--gold);font-weight:600'>Fixed in Hotfix 1.18.01 on 16.08.2026.</span>",
      "The game may <b>close unexpectedly</b> after launch in certain situations. <span style='color:var(--gold);font-weight:600'>Fixed in Hotfix 1.18.01 on 16.08.2026.</span> <span style='color:var(--gdim)'>Context: the most severe of the four new items. The list does not state platform, cause, or frequency. It was officially open for just under one day.</span>",
      "<span style='color:var(--gdim)'>The known nine issues remain listed unchanged: immobile fish while fishing, blocked Greymanes faction quests as Damiane or Oongka, the Evasion Control key with the Hold setting, NPCs not riding along on Legendary Animal mounts, two Mac issues (cursor position during furniture placement, colorblind filter not applied to the UI), the PlayStation freeze when typing quickly on the virtual keyboard, the white screen on the GTX 1060 with FSR Upscaling combined with Frame Generation, and the FSR4 rain bug. Noteworthy: The GTX 1060 issue stays on the list although 1.18.00 explicitly fixes a rendering bug with FSR and XeSS Frame Generation for this card, so either these are two different bugs or the list has not been updated at this point.</span>"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.18.00 (notice board boardNo 117, release 15.08.2026 03:43 UTC), English title <b>[Updates] Patch Notes Version 1.18.00</b>. Primary source retrieved directly in both language versions and extracted from the page source, not from search snippets. The official structure is Major Updates / Update Schedule / Update / Patch Details > Main Improvements (Content, Controls, Combat / Action, UI, Graphics / Settings, Localization, Others) / Known Issues. All 42 items under Main Improvements are recorded above; three independent captures of the primary source match item by item.",
      "The official self-description under <b>Major Updates</b> reads in full: this patch brings various bug fixes and stability improvements. <span style='color:var(--gdim)'>Noteworthy: The new knowledge category Quests, in terms of content the biggest change, is NOT highlighted there, but is only listed below under Content. A maintenance window, a download size, and a date for the Mac App Store are not stated.</span>",
      "Console build <b>1.000.457</b>: <b>not officially documented</b>. A regex search for the pattern 1.000.xxx across the complete HTML of both language versions returns zero hits; Pearl Abyss states no build number at all in this notice. The number comes solely from MP1st (\"Crimson Desert Update 1.000.457 Applies Version 1.18.0 on August 15\"); the article text is now accessible (read on 06.10.2026) and says 'Console gamers will see this download as Crimson Desert update 1.000.457' without distinguishing PS5 and Xbox and without a patch size. Which console(s) the number refers to remains unconfirmed.",
      "At the end, the notes refer to the separate notice <b>Crimson Desert Known Issues</b> (boardNo 68), but themselves list no known issue at all and do not say whether the list was updated for this patch.",
      "<span style='color:var(--gdim)'>Typos in the English original, deliberately not silently corrected here: <em>consits</em> instead of consists, <em>obatined</em> instead of obtained, <em>revivival point</em> instead of revival point, <em>volumne</em> instead of volume, and <em>auto., where as</em> instead of auto, whereas.</span>",
      "<span style='color:var(--gdim)'>Differences between the English and German versions that affect the meaning: Only the German version mentions <em>Chapter 9</em> for the Jijeong Temple statue and calls Welsmensch a boss. Further: trading stalls vs. street trading posts, blockaded areas vs. occupied regions, revival point vs. checkpoint, quick slot arrow vs. pointer in the quick access, broken abyss loop vs. broken Abyss ring, oil canisters in one slot vs. oil barrels stacked in one holder, plural broken pieces vs. singular severed part. The German page title is delivered without a space as <em>German \"Patch-Notizen: Version1.18.00\"</em>.</span>",
      "<span style='color:var(--gdim)'>Distinction: boardNo 118 is titled [Notices] Update Highlights and is NOT a patch note, even though its number is higher than the patch's. The boardNo order does not reflect release order: 118 dates to 12.08.2026 13:00 UTC, the newer patch 1.18.00 to 15.08.2026 03:43 UTC.</span>"
    ]}
  ]},
  {ver:"1.17.00",date:"07.08.2026",size:"Bugfix patch, rolled out on all platforms per the notes. Steam (PC), Steam (Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store at a later time per the notes (in-progress). Release 12:30 UTC. Seven fixes under the official collective heading Main Improvements — no new content, no balance changes",features:[
    {cat:"Content",items:[
      "Progress for the <b>Desperate Rescue</b> challenge was not counted correctly — fixed. <span style='color:var(--gdim)'>Classification: pure counting fix. The notes name no change to the challenge's flow, requirements or reward.</span>",
      "When all food assigned to the <b>Quick Slot</b> was used up, an unintended item was assigned to the slot — fixed. <span style='color:var(--gdim)'>Note: The notes do not say which item that was.</span>",
      "The unique effects of <b>special headgear</b> did not activate correctly in certain situations — fixed. <span style='color:var(--gdim)'>Note: The notes name neither specific headgear nor the affected situations. Assigning this to individual helmets on this wiki's Armor page would be unconfirmed.</span>"
    ]},
    {cat:"Combat/Action",items:[
      "Footstep sounds could overlap or animations could stutter while the player was moving — fixed."
    ]},
    {cat:"UI",items:[
      "Icons of <b>unobtainable</b> treasure chests (<b>unobtainable treasure chests</b>) appeared on the map — fixed. <span style='color:var(--gdim)'>Note: The original says <em>unobtainable</em>, meaning no longer obtainable — not <em>unreachable</em> in the sense of a spatial access problem. Only the map display is affected, not the number or contents of chests.</span>",
      "Trade routes (<b>trade routes</b>) were displayed incorrectly on the map — fixed. <span style='color:var(--gdim)'>Note: affects the Trade tab of the map introduced with 1.16.00. The notes do not say what the incorrect display consisted of.</span>"
    ]},
    {cat:"Localization",items:[
      "Various localization errors fixed and localization quality improved in all languages. <span style='color:var(--gdim)'>Note: The official wording is <em>across all languages</em>; no individual languages, regions, or examples are named.</span>"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.17.00 (notice board boardNo 116, release 07.08.2026 12:30 UTC), primary source retrieved directly and checked verbatim: date, UTC time, platform status, and all 7 items in the four categories Content, Combat / Action, UI, and Localization confirmed. Mirrored in the game's Steam news.",
      "Console build <b>1,000,434</b> — <b>not officially documented</b>; the number appears only in the article titles of MP1st and updatecrazy.com, the official page gives no build number. Whether it applies to PS5, Xbox, or both is not confirmed. No checked source gives a patch size.",
      "The official <b>Known Issues list</b> (boardNo 68) still carries the status of 04.08.2026 05:20 UTC and was not updated again for this patch; its 9 items are listed under the 1.16.03 entry.",
      "<span style='color:var(--gdim)'>Deviations in the trade press: DSOGaming dates the patch to 08.08.2026 (probably local time), VULKK and GameRant to 07.08.2026. TwistedVoxel lists its own category <em>Stability</em>; under <em>Main Improvements</em> there is none officially — the notes mention stability only in the intro under <em>Major Updates</em> (\"This patch adds various bug fixes and stability improvements\"), so an editorial summary rather than an official category. The Known Issues listed by MP1st in the same article are not contents of this patch.</span>"
    ]}
  ]},
  {ver:"1.16.04",date:"05.08.2026",size:"Hotfix (All Platforms). Steam (PC), Steam (Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store at a later time per the notes (in-progress). Release 09:00 UTC. A single fix for incorrect equipment quantities after saving and reloading — no new content, no balance changes",features:[
    {cat:"Fixes",items:[
      "<b>Incorrect equipment quantity after saving and loading</b>: Obtaining certain equipment, then saving and reloading the game, could cause the <b>quantity of other equipment</b> to be incorrect — fixed. <span style='color:var(--gdim)'>Note: The official wording is <em>the quantity of other equipment to become incorrect</em>. The notes do not say whether only the display or the actual inventory was affected; the cause and the affected equipment pieces are not named either.</span>"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.16.04 (Notice Board boardNo 115, release 05.08.2026 09:00 UTC), titled <b>Patch Notes Version 1.16.04 (All Platforms Hotfix)</b>. Primary source retrieved directly: the fix above is the only content item. Despite the title <em>All Platforms</em>, the <b>Mac App Store</b> was explicitly not yet supplied at release (Patch available at a later time, in-progress). At the end, the notes refer to the separate notice <b>Crimson Desert Known Issues</b>.",
      "Console build <b>1.000.428</b> — <b>not officially documented</b>; the number appears in the title of the MP1st article (\"Crimson Desert Update 1.000.428 for August 5 Delivers Equipment Fix via Version 1.16.04\", 05.08.2026), whose text is now accessible (read on 06.10.2026) and confirms the console assignment ('Console gamers will see this as Crimson Desert update 1.000.428'). The article does not state a patch size. The aggregator updatecrazy.com was not checked again.",
      "<span style='color:var(--gdim)'>Delimitation: Trade press summaries of build 1.000.428 additionally mention the shield fix and the loading screen fix. Neither belongs to 1.16.04: the shield fix comes from 1.16.03 (boardNo 114), the loading screen fix from 1.16.02 (boardNo 112). The MP1st article itself lists them under \"Previous hotfixes\" as a recap next to the one item of the current hotfix; this suggests a cumulative summary (inferred from the article structure). That the console build technically bundles several hotfixes is not confirmed by the article.</span>"
    ]}
  ]},
  {ver:"1.16.03",date:"04.08.2026",size:"Hotfix (All Platforms). Steam (PC), Steam (Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store at a later time per the notes (in-progress). Release 04:50 UTC. A single fix for disappearing shields — third patch within three days, no new content, no balance changes",features:[
    {cat:"Fixes",items:[
      "<b>Shields</b> when <b>Dual-Wielding</b>: Certain shields disappeared after switching to <b>Dual-Wielded Weapons</b> (wielding two weapons at once), saving and then reloading the save: fixed. <span style='color:var(--gdim)'>Assessment: This is the only substantive item of the official notes; they list it without its own category heading, so filing it under Fixes is an interpretation. Cause, affected shields and possible side effects are not named officially.</span>"
    ]},
    {cat:"Known Issues (as of 04.08.2026)",items:[
      "The official Known Issues page (boardNo 68, Last updated 04.08.2026 05:20 UTC) now lists <b>9 items</b>; as of 02.08.2026, as documented in this wiki, there were 12. Among the removed items is the standalone <b>Ray Regeneration</b> item — fittingly, hotfix 1.16.02 fixes the graphics bug on Radeon RX 9070 XT and higher. <span style='color:var(--gdim)'>Note: The page keeps no change history and gives no reason for removals; the connection is plausible but not officially confirmed. Which two other items were removed cannot be confirmed. The 9 items verbatim:</span>",
      "Fish caught while fishing in certain areas cannot move",
      "<b>Greymane</b> faction quests cannot be continued when playing as <b>Damiane</b> or <b>Oongka</b>",
      "If the <b>Evasion Control</b> option is set to 'Hold', the default dodge key still works even after the key has been changed",
      "NPCs required for quest progress cannot ride along together on <b>Legendary Animal</b> mounts",
      "[Mac] With keyboard and mouse, at certain resolutions the cursor position differs from the actual placement point for furnishings",
      "[Mac] The colorblind filter is not applied to the UI when <b>Colorblind Mode</b> is enabled",
      "[PlayStation] The screen may freeze when typing too fast on the virtual keyboard while naming a pet or horse",
      "[NVIDIA GTX 1060] 'FSR Upscaling' combined with 'Frame Generation' causes a white screen",
      "[FSR4] In rainy environments, the rain disappears or the image becomes blurry or distorted"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.16.03 (Notice Board boardNo 114, release 04.08.2026 04:50 UTC), title <b>Patch Notes Version 1.16.03 (All Platforms Hotfix)</b>. Primary source retrieved directly and checked verbatim; at the end the notes refer to the separate notice <b>Crimson Desert Known Issues</b> (boardNo 68), whose 9 items are listed above.",
      "Console build <b>1.000.426</b> — <b>not officially documented</b>; the assignment comes from the MP1st article title (\"Crimson Desert Update 1.000.426 for Ver. 1.16.03 Released as Third Patch in Three Days\", 04.08.2026), whose text is now accessible (read on 06.10.2026): It names as the latest fix the disappearance of certain shields after switching to dual-wielding, lists the fixes of the earlier hotfix from the same day and carries the Known Issues as of 04.08.2026. No patch size is given there either; DSOGaming, TwistedVoxel and GameRant have no article of their own on 1.16.03.",
      "<span style='color:var(--gdim)'>Search engine warning: AI summaries repeatedly mix the fixes from 1.16.02 (loading screen/black screen, Ray Regeneration, Mac MetalFX) into 1.16.03. Fetching boardNo 114 directly clearly shows only the one shield fix.</span>"
    ]}
  ]},
  {ver:"1.16.02",date:"03.08.2026",size:"Hotfix (All Platforms). Steam (PC), PlayStation, Xbox & Epic Games Store immediately; Steam (Mac) and Mac App Store in progress. Release 14:40 UTC. Four pure bug fixes — no new content, no balance changes",features:[
    {cat:"Fixes",items:[
      "Under certain circumstances, the loading screen got stuck or a black screen appeared when <b>loading a save</b> — fixed.",
      "<b>AMD Radeon RX 9070 XT</b> and higher: graphical glitches with <b>Ray Regeneration</b> enabled fixed. <span style='color:var(--gdim)'>Context: Ray Regeneration is also listed in the official Known Issues list for 1.16.00 — this hotfix covers the AMD part of it. Since the 04.08.2026 update, the Known Issues page lists only 9 items and no longer mentions Ray Regeneration — it gives no reason for the removal.</span>",
      "<b>Mac:</b> Fixed a crash with <b>MetalFX Denoising Upscaler</b> enabled.",
      "In <b>Housing mode</b>, the <b>interior functions</b> were unavailable under certain circumstances — fixed."
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.16.02 (Notice Board boardNo 112, release 03.08.2026 14:40 UTC). Console build 1.000.425 — this number is <b>not officially documented</b> and was only found at MP1st; the official page itself gives no build number."
    ]}
  ]},
  {ver:"1.16.01",date:"02.08.2026",size:"Hotfix (All Platforms). Steam (PC/Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store in progress. Release 01:00 UTC. A single fix — the storage bug that the large trade patch 1.16.00 introduced a day earlier",features:[
    {cat:"Content",items:[
      "After loading trade goods at a <b>regional wagon workshop</b>, the storage interfaces in camp (private storage, feed trough, collectibles chest) sometimes showed the wagon cargo interface instead of their own — fixed. <span style='color:var(--gdim)'>The official text explicitly says only that the <em>interface</em> appeared incorrectly. Whether contents were also swapped is not stated anywhere; corresponding community interpretations are unconfirmed.</span>"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.16.01 (Notice Board boardNo 111, release 02.08.2026 01:00 UTC). Console build 1.000.424 — this number is <b>not officially documented</b> and was found only at MP1st in the trade press checked. No explained intent underlies the wording 'regional wagon workshop'; it linguistically separates it from Brice's workshop in camp."
    ]}
  ]},
  {ver:"1.16.00",date:"01.08.2026",size:"Large trade update (All Platforms). Steam (PC/Mac), PlayStation, Xbox Series X|S & Epic Games Store immediately; Mac App Store in progress (the page still lists it that way to this day; in the Mac App Store, version 1.0.34 with \"Improved trading-related contents\" and \"Improved bank-related contents\" is recorded on 06.08.2026 per the version history). Release 03:30 UTC. Per DSOGaming approx. 5.7 GB and about 150 changes. The biggest intervention in the trade system so far: 133 new trading posts, quadrupled prices at Royal Trading Posts, 7 regional wagon workshops and a bond system at the bank",features:[
    {cat:"New trading posts",items:[
      "<b>133 new trading posts</b> added, explicitly including the Vendor at the <b>Pailune Trading Post</b>",
      "New trading posts appear <b>only after progress</b>: either when existing Merchant Guild quests are completed or the threat in the surrounding area has been eliminated. <span style='color:var(--gdim)'>This sentence appears only in the German and Korean versions of the patch notes — the English version officially breaks off mid-sentence ('quests related to'). Anyone relying on the EN notes will not find the condition.</span>",
      "Adjusted the type and quantity of goods sold at trading posts overall",
      "Posts that are <b>hard to reach by wagon</b> yield higher profits",
      "<b>Dynamic prices:</b> The price of a trade good drops when too much of it has been sold in one location. The old endless grind on a single route is therefore no longer profitable indefinitely",
      "The total profit obtainable through trade has been increased",
      "<b>Wagons no longer disappear</b> after a delivery to a Royal Trading Post (previously the vehicle was gone afterward)",
      "Trade goods prices at <b>Royal Trading Posts quadrupled</b>. <span style='color:var(--gdim)'>No source states what this means in absolute numbers; neither Pearl Abyss nor the trade press or guides list before-and-after prices.</span>"
    ]},
    {cat:"New trade goods",items:[
      "<b>28 new trade goods</b>: 24 high-value and 4 general. <span style='color:var(--gdim)'>The names are not officially listed.</span>",
      "<b>Stack limits changed:</b> packaged trade goods stack up to 10 or 100 depending on price (previously a uniform 50 for all 31 packaged goods), unpackaged up to 5 or 50",
      "Trade goods can now also be <b>sold individually</b> — the old minimum quantity of 25 per good is removed",
      "Trade goods loaded on wagon and horse can be <b>moved between each other</b>",
      "<b>More goods loss</b> when retrieving the horse and when destroying and collecting the wagon. <span style='color:var(--gdim)'>Whether this is meant to target the horse-call fast travel trick recommended by PowerPyx is not stated in the notes; plausible, but not confirmed.</span>"
    ]},
    {cat:"New wagon workshops",items:[
      "<b>7 Wagon Workshops</b> across Pywel as waypoints: <b>Hernand, Demeniss, Delesyia, Pailune, Tommaso, Urd'avah, Varnia</b>",
      "Trade goods can now be <b>packed and loaded</b> at the wagon workshop — packing is no longer tied solely to Carl in Greymane Camp"
    ]},
    {cat:"New map and quality of life features",items:[
      "When riding a wagon, the minimap shows the <b>drivable roads</b>",
      "<b>New Trade tab on the map</b> with Trading Posts, Royal Trading Posts, Wagon Workshops and wagon routes",
      "Filter function for posts that sell a desired good; detail view shows the full market prices",
      "The <b>average purchase price</b> of a trade good is displayed — basis for calculating profit at all",
      "Packaged goods can be transferred to the map's item filter from the horse, wagon, shop and storage screens; when checking on the map, the amount held on horse and wagon is shown",
      "Vendors with goods from ongoing <b>trade events</b> have a separate marker in the trade tab"
    ]},
    {cat:"New banking and bond features",items:[
      "Profit and loss from bank interest are capped at <b>40 Gold Bars maximum</b>. <span style='color:var(--gdim)'>That interest was previously uncapped is stated only in secondary sources and is not officially confirmed.</span>",
      "<b>Bond Bank vault</b> added. An investment starts once <b>10 or more bonds</b> are deposited. <span style='color:var(--gdim)'>The Korean version names the Hernand bank as the location; the English and German versions name none.</span>",
      "Bond ↔ Gold Bar exchange at a ratio of <b>1 to 10</b>. <span style='color:var(--gdim)'>The direction is unclear: the official sentence is grammatically ambiguous, the Korean version reads more like 'bond exchangeable for 10 Gold Bars', Sportskeeda reads it the other way round as a purchase. Until clarified in game, do not derive a buying recommendation from it.</span>",
      "<b>Bond shop</b> added, where rare items can be bought with bonds. <span style='color:var(--gdim)'>Circulating price lists (300–800 gold bars per item) come from unverifiable forum posts and are deliberately not listed here.</span>"
    ]},
    {cat:"Content",items:[
      "Challenge 'The Long Arm of the Law' could not be completed if all outlaws had already been turned in — fixed",
      "Progress of 'Shield of Unyielding Will V' and 'Harmonious Hooves VIII' was not tracked correctly — fixed; 'Overwhelming Strike II' could not be completed — fixed",
      "<b>421 quest-related lore entries</b> that previously did not appear in the lore list are now displayed there",
      "Defeating <b>Karanda</b> now grants Harpy lore; the lore is now guaranteed from the <b>Raging Storms</b>. <span style='color:var(--gdim)'>Whether a boss rematch triggers retroactive granting for already defeated bosses is open — no source confirms it.</span>",
      "<b>Squirrels and similar animals can now be skinned</b> (previously not possible at all, so they were not a Thin Hide source)",
      "Quest 'Shadows Over the River' (Chapter 2) must now be completed to continue with 'Where Misery Gathers'",
      "Count Byron could not be killed in 'Meuchle Graf Byron', which left the quest stuck — fixed",
      "Item renamed: 'Banner Lance of the Vellua Pirates' → <b>'Banner Lance of the Dancing Catfish'</b>",
      "<b>Mushrooms</b> were recategorized from cooking ingredient to <b>alchemy ingredient</b>",
      "Contribution points could exceed 100 — fixed; bombs now stack in units of 10 and can be registered in quick access",
      "Interaction animations with animals added and improved (platypus, forest weasel, armadillo, porcupine, Hedgehog)",
      "Further fixes among others to the Sanctum of Transcendence, Marni's Lab, the door of the Peak of Stars, the Abyss 'Megalith Crown' and the quest 'Outlaw Market' (now continues when a one-horse cart is stolen)"
    ]},
    {cat:"Combat/Action",items:[
      "Wyverns can no longer attack and dodge at the same time",
      "'Precision Shot' with the shotgun used an unusual number of bullets — fixed; 'Precision Shot' can now also be used while running with a ranged weapon",
      "Chain abilities after 'Thrust' with sword, two-handed sword or dagger are easier to execute",
      "Attack pattern of 'Antumbra's Sword' did not cancel despite a successful Lightning Counter — fixed",
      "Numerous Damiane and Oongka fixes (shield abilities, Sky Step, Eye of the Typhoon, gliding after cancel, Focus: Defense)",
      "Bombs from the Bleed Bandits' Alchemy Explosive Pack no longer hit allies"
    ]},
    {cat:"Controls",items:[
      "Special equipment in quick access was not immediately usable after the first load — fixed",
      "Eating dishes on mounts was impossible on 'Hard' difficulty — fixed",
      "Mounting was not possible with a club — fixed; unintended repeated stopping while running corrected"
    ]},
    {cat:"Graphics",items:[
      "[PC] <b>AMD FSR SDK 2.3.0</b> implemented; FSR Upscaling 4.1 is now also supported on <b>Radeon RX 7000 (RDNA 3)</b>; Ray Regeneration updated to 1.2.0",
      "Fixed flickering on window frames and edges; fixed removed objects being invisible in certain areas",
      "<span style='color:var(--gdim)'>Contradicting report: gamegpu reports that the patch worsened image quality on Radeon RX 7000 (Ray Regeneration has no effect, FSR 4.1 blurry, missing raindrops). Pearl Abyss itself lists Ray Regeneration and FSR 4.1 errors as known issues.</span>"
    ]},
    {cat:"Localization",items:[
      "Fixed localization errors in all languages and improved overall quality"
    ]},
    {cat:"Others",items:[
      "Fixed crashes when upgrading Health/Stamina/Spirit abilities, in the map menu, when switching characters with a following companion, and in the fight against the 'Forgotten General'",
      "Nazk Sword was sold at too low a price in the shop — fixed",
      "[Oongka/Damiane] Fixed the Silver increase effect of Abyss Gear not working on items such as the Copper Pouch",
      "Fixed various display errors with weapons, outfits, dyes, and camera handling"
    ]},
    {cat:"Known Issues (as of 02.08.2026)",items:[
      "The official Known Issues page lists 12 items, including errors with Ray Regeneration and FSR 4.1. <b>No longer included</b> is the camp storage/wagon cargo bay bug; accordingly, Hotfix 1.16.01 fixes it",
      "<span style='color:var(--gdim)'>Still open and <b>not</b> caused by 1.16.00: the timer bug in Bank Investment reported since April 2026 (status stays on 'REFRESHING'). It persists after the patch.</span>"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.16.00 (Notice Board boardNo 110, release 01.08.2026 03:30 UTC), evaluated here from the <b>German version</b> because the English one cuts off mid-sentence at the trading posts; disputed passages additionally checked against the Korean version. Size and number of changes from DSOGaming. Console build 1.000.423 is <b>not officially documented</b> and comes from the trade press (MP1st); the dating to 31.07. given there is a time zone artifact of the US editorial team. Secondary sources: PC Gamer, GamesRadar, allthings.how, gamegpu, Steam guides. 298 individual facts collected, 82 of them cross-checked; unconfirmed community figures (Bond Shop prices, wagon stat values, new chest locations) were deliberately not included."
    ]}
  ]},
  {ver:"1.15.00",date:"24.07.2026",size:"Bugfix patch (All Platforms). Steam (PC/Mac), PlayStation, Xbox Series X|S & Epic Games Store immediately; Mac App Store in progress. Release 02:40 UTC (specialist/guide press dates it to 23.07.2026 by local time). Console build 1.000.407 (per MP1st, not officially documented). No new content except the relocation of the 'Mace of Ambition', otherwise pure bug fixes",features:[
    {cat:"Content",items:[
      "'Mace of Ambition' relocated and now regularly reachable: The one-handed weapon (built-in fire attack, comparable to the Electric Mecha Spear/Longsword, but without Abyss Gear socket costs; originally wielded by Inquisitor Bastier) was previously in an inaccessible room near the top of the Clockwork Spire in Demeniss and could only be reached by clipping into the geometry. It is now located a few floors lower in the room with the spinning door",
      "Bosses sometimes appeared transparent in combat — fixed",
      "Crops did not grow or could not be harvested in certain situations — fixed",
      "Fixed the lock status of equipped gear not being saved for Oongka/Damiane",
      "In the quest 'Verteilte Honiggläser', the Bear ridden as a quest objective could not be attacked — attacking while riding is now possible",
      "A large fish disappeared when collected from fish traps — fixed"
    ]},
    {cat:"Combat/Action",items:[
      "Fixed Wyvern summon not being triggerable from the air (summoning in flight/jump now possible)",
      "Distance of 'Krähenansturm' normalized after using 'Luftmanöver'"
    ]},
    {cat:"Controls",items:[
      "The crosshair for 'Macht des Axioms' was also displayed when the target was outside activation range — fixed",
      "Fixed incorrect camera zoom behavior when swimming in certain locations"
    ]},
    {cat:"Graphics",items:[
      "Fixed HDR-related color and transparency anomalies in the UI"
    ]},
    {cat:"Localization",items:[
      "Fixed various localization errors in all languages and improved localization quality"
    ]},
    {cat:"Others",items:[
      "Prevented a crash when loading Cross-Save data (follow-up fix to the 1.14.00 Cross-Save)",
      "Fixed unnatural-looking riding posture of the character on a mount",
      "Improved stability of the escape function with a stolen wagon (wagon disappeared)",
      "Kliff sank into the ground on slopes when using 'Sturmhieb' — fixed"
    ]},
    {cat:"Known Issues (as of 24.07.2026)",items:[
      "Various issues from earlier versions remain open (among others platform-specific cross-save errors on PlayStation, movement restrictions while fishing, and individual UI glitches); the official Known Issues page is maintained separately"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.15.00 (notice board boardNo 109, release 24.07.2026 02:40 UTC), console build 1.000.407 (not officially documented, per MP1st article title). Verified against VULKK, TwistedVoxel, GameRant and MP1st. Pure bugfix patch without new quests, areas or balance changes; the only content-relevant item is the relocation of the 'Mace of Ambition'."
    ]}
  ]},
  {ver:"1.14.00",date:"16.07.2026",size:"Cross-Save update (All Platforms). Steam (PC/Mac), PlayStation, Xbox Series X|S & Epic Games Store immediately; Mac App Store follows later (in progress). Release 09:00 UTC. Addendum 01.10.2026: The page now lists the Mac App Store as <em>Patch available now</em>; captures show <em>in progress</em> as late as 16.07.2026 at 16:14 UTC and <em>available</em> on 29.07.2026 at 21:19 UTC. In the Mac App Store, version 1.0.30 (\"Added a cross-save feature\") is listed in the version history on 20.07.2026.",features:[
    {cat:"New feature",items:[
      "Cross-Save (Cross-Progression) introduced: save files can now be linked across platforms via the Pearl Abyss ID. Supported are PS5, Xbox Series X|S, Steam and Epic Games Store",
      "There is exactly one shared Cross-Save slot per Pearl Abyss ID, shared by all linked accounts",
      "No automatic sync: progress must be uploaded manually to the Cross-Save slot before each platform switch; the most recently uploaded state applies",
      "Activation: Save Game menu → 'Cross-Save Settings' → via link or QR code to the Cross-Save page → link accounts to the Pearl Abyss ID → select 'Refresh' in game → the Cross-Save slot then appears at the bottom right of the Save Game menu",
      "No Cross-Buy: the game must be purchased separately on each desired platform",
      "Paid Deluxe and pre-order cosmetics remain platform-bound. On platforms without your own purchase they appear disabled and may have to be purchased separately there",
      "Platforms: The notes list Cross-Save for PlayStation, XBOX, Steam and Epic Games Store (Steam without distinguishing between PC and Mac; Steam (Mac) was also listed as 'Patch available now') and the later date for the Mac App Store. The official Cross-Save FAQ lists 'PlayStation, XBOX, Steam, Epic Games, and Mac' and as linking accounts PlayStation Network, XBOX, Steam, Epic Games and Apple. For Mac, the notes for 2.02.00 (11.09.2026) say '[Mac] Cross-Save was added', and the Apple description for version 2.0.8 (16.09.2026) says 'adds the cross-save feature for Mac'; which Mac route (Steam or Mac App Store) is meant there remains open",
      "Per official Cross-Save FAQ (as of 06.10.2026): maximum of one account per platform (PlayStation Network, XBOX, Steam, Epic Games, Apple, so at most 5 accounts); if the last linked account is unlinked, all Cross-Save data in the cloud is permanently deleted; if creating a Pearl Abyss ID is not possible in a region, Cross-Save is not usable there"
    ]},
    {cat:"Content",items:[
      "Quest German 'Das Anliegen eines Zwergs' could not be completed — fixed",
      "Character controls blocked when a pet jumped onto the bed during an interaction. Reported as fixed; however, the separately maintained official Known Issues page still lists the bug as an open issue on the same day, including a workaround (unsummon pet), unclear whether only a partial case was fixed"
    ]},
    {cat:"Combat/Action",items:[
      "Damiane's 'Himmelsschritt' now uses the same control input as Oongka's 'Vertikaler Flug' (input unification only, not a balance change)",
      "'Force Palm: Jump' was incorrectly interrupted during free fall — fixed"
    ]},
    {cat:"Localization",items:[
      "Fixed various localization errors in all languages and improved localization quality"
    ]},
    {cat:"Others",items:[
      "Fixed unnatural-looking movement animation of a character on a fast-riding mount",
      "Fixed missing sound effects after the fight against Praevus, the Elder",
      "Sound effects of 'Ators Kugel' kept playing even though the orb had already disappeared — fixed",
      "NPCs could not pass through open wooden gates — fixed"
    ]},
    {cat:"Known Issues (as of 16.07.2026)",items:[
      "[AMD] Crash with driver version 26.6.2 or higher (incl. hotfix 26.6.3). Workaround: driver 26.6.1 or older, or 26.6.4 or newer",
      "[NVIDIA GTX 1060] 'FSR Upscaling' combined with 'Frame Generation' causes a white screen",
      "[FSR4] In rainy environments, the rain disappears or the image becomes blurry or distorted",
      "[PlayStation] Screen freezes when typing too fast on the virtual keyboard. Workaround: type slowly with pauses",
      "Greymanes faction quests cannot be continued when playing as Damiane or Oongka",
      "If Damiane dies immediately after 'Shield Throw', she can no longer use the shield and its associated skills. Workaround: reload the save"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.14.00 (Notice Board boardNo 108, release 16.07.2026 09:00 UTC) as well as the separate Cross-Save guide (boardNo 107, 16.07.2026 10:10 UTC) and the updated Known Issues page (boardNo 68, 16.07.2026 10:30 UTC). Verified against VULKK, GamesRadar+, RPG Site, Noisy Pixel and DSOGaming. The patch notes comprise 10 documented items: 1 new feature (Cross-Save) plus 9 fixes (Content 2, Combat/Action 2, Localization 1, Others 4). No balance changes, no new items, quests or areas."
    ]}
  ]},
  {ver:"1.13.01",date:"08.07.2026",size:"Hotfix (All Platforms): Steam (PC/Mac), PlayStation, Xbox, Epic Games Store & Mac App Store. Follow-up refinement of 1.13.00; no build number in the notes",features:[
    {cat:"Bugfixes",items:[
      "Fixed: occasional crash when riding a Bear",
      "Fixed: characters were sometimes rendered incorrectly on consoles and AMD-based systems (rendering)",
      "Fixed: Oongka did not follow Kliff in certain main quest cutscenes",
      "Fixed: rewards for completing certain challenges were not granted",
      "Fixed: German \"Hohenmark-Ruinen\" could not be liberated",
      "Fixed: the fodder level supply did not decrease even though ranch livestock were eating nearby"
    ]},
    {cat:"Graphics & Performance",items:[
      "Improved: framerate drops in certain environments"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.13.01 'Version 1.13.01 (All Platforms Hotfix)' (notice board boardNo 106, release 08.07.2026 05:51 UTC). The notes cover only Bear riding, rendering, NPC/quest bugs (Oongka follow, Hoenmark Ruins, challenge rewards, ranch feed stand) and performance. NO boss fight fix (a circulating X rumor about one is not backed by the official notes)."
    ]}
  ]},
  {ver:"1.13.00",date:"03.07.2026",size:"Major Update. Steam (PC/Mac), PlayStation, Xbox & Epic Games Store immediately (per the notes, Epic users may need to log in again); per captures of the page, the Mac App Store still showed \"in progress\" from 04 to 06.07.2026, and the page now lists it as \"available\". In the Mac App Store, version 1.0.28 (Abyss access for Oongka and Damiane) is recorded on 07.07.2026 per the version history. Console build 1,000,379 (per mp1st)",features:[
    {cat:"New content",items:[
      "Abyss endgame now also open to Oongka and Damiane",
      "Memory Fragment locations of four rematch bosses were moved as part of the Abyss opening: Corrupted Caliburn, Goyen, Draven the Crowcaller and Clockwork Whitehorn",
      "39 new equipment pieces for Kliff/Oongka: 20 boss equipment pieces from 5 sets (Tarandus, the Ashen 5, Unyielding Hero 5, Knight of Carnage 5, Martial Monk 3, Grand General of Demeniss 2), plus 16 additional armor pieces and 3 headgear pieces",
      "Oongka can now wear most Kliff outfits",
      "6 additional Kuku equipment pieces (separate from the 39): Lightning-Resistant Kuku Armor, Heat-Resistant Kuku Armor, Cold-Resistant Kuku Armor, Kuku Windstep Boots, Rishi's Kuku Boots, Marni's Kuku Laser Helmet. Which characters can now equip them is reported inconsistently: the English notes read '[Kliff/Oongka] They can now equip Kuku equipment', the German ones '[Damiane/Oongka] Kuku-Ausrüstungen können nun getragen werden' (both versions read on 06.10.2026, same piece list). No source resolves the contradiction; the armor page therefore lists both versions",
      "8 new equipment pieces for Damiane per the notes' count; separately, the notes also state that Damiane can now wear boss equipment: 5 pieces Odeck's Protector/Guardian of Odeck, 3 pieces Dark Marksman, 1 piece Masked Liberator (total 9, a different count than the 8 pieces mentioned)",
      "New item 'Hunter's Amulet': makes a bird pet fetch loot and collectibles matching its specialization",
      "New crafting recipes: 4 carpet types as well as the plate armors Lightning Bolt, Scorchflame and Frostcursed",
      "New special attacks added for enemies: Flame Knight, Wyvern Flames, Wild Ripper, Goldscale Bandits",
      "Alchemy Explosive Pack of the Blood Bandits now loses durability with every bomb summon"
    ]},
    {cat:"Characters & Skills",items:[
      "Clockwork Eagle and Phoenix can now equip the 'Amulet of Valor' (for history see older entries: the unlock had been removed in the revised 1.11.00 notice of 12.06., 1.10.01 had only corrected the item description)",
      "Damiane German 'Schwert des Urteils': spear skill (weapon mastery) unlocked",
      "Damiane 'Himmlischer Ruf': movement sequence improved",
      "Damiane: timing of the element-imbued German 'Schwert des Urteils' with 'Erdhieb Abyss Gear' corrected",
      "Damiane 'Flammenfaust': broom swap speed normalized (bug fixed)",
      "Oongka: aerial grab usable with the Kuku Rocket Backpack, target lock-on in flight fixed, Great Hammer finisher hit accuracy improved, charging blocked by enemies fixed, puzzle now solvable with 'Scatter Shot'",
      "Oongka: descriptions of certain Great Hammer skills corrected to match actual behavior (official notes do not name the affected skills)",
      "Oongka: description of the skill 'Ergreifen' adjusted to the equipped weapon",
      "Muskets and pistols can now be used while sliding",
      "Counter Stance: could wrongly be used with a flag equipped — fixed (no longer usable with a flag)",
      "Axiom Force: improved soft lock-on usage; fixed input lock when summoning Black Star during Axiom Force (no input possible except movement/jump)"
    ]},
    {cat:"Quality of Life",items:[
      "Summoned pets now rest together with the character when the character lies down in a bed",
      "Disguise outfits can now be dyed",
      "Most weapons and secondary weapons can now be dyed",
      "Collecting fireflies now yields up to 3 fireflies per node",
      "German 'Tor der Technologie' is now usable even without an equipped Visione"
    ]},
    {cat:"Controls & UI",items:[
      "New option 'Hide Minimap and Status' (Settings > Others > Gameplay): hides the minimap and status HUD",
      "Inventory now closes automatically after using an elixir",
      "Character switch UI for Oongka/Damiane improved",
      "Dye UI (dyes) filters out non-dyeable items",
      "Minimap now shows only the currently tracked quest",
      "Wyvern egg recovery hints restored; Trust notifications are displayed correctly",
      "Fixed the display of Liberation Gauge percentages; character controls are now disabled during loading screens"
    ]},
    {cat:"Graphics & Performance",items:[
      "PS5: occasional stuttering in certain cutscenes fixed",
      "General loading times optimized",
      "Crash when opening the map fixed",
      "Crash during a boss rematch fixed",
      "Error message added for failed engine options"
    ]},
    {cat:"Bugfixes",items:[
      "The official bugfix list includes over 60 individual fixes; here is a selection of the most important ones",
      "Rowboat sank in certain situations — fixed",
      "Wagon disappeared in the quest 'Ein Sack Pfeffer' — fixed",
      "Moren disappeared during combat tracking — fixed",
      "Crime fines are now also enforced during Memory Fragment playback",
      "Furniture buyback menu fixed",
      "Duane mount travel restored in the quest 'Geschick im Bogenschießen'",
      "Fixed anomaly in the increase of the contribution",
      "Jump Attack freeze fixed; slide attacks with certain equipment restored",
      "Wyvern flight animations improved; wyvern no longer gets stuck when it dies",
      "Monster spawns restored in the Herrscher-Einöde",
      "Knowledge entry 'Injured Ludvig' renamed to 'Einarmiger Ludvig'",
      "Wiesenammer: in-game description text updated (wording not specified in the notes)",
      "Knowledge descriptions for salmon and burbot revised",
      "Fixed numerous clipping, silhouette, description and localization errors in all languages"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss patch notes 1.13.00 (Notice Board boardNo 105, release 03.07.2026 03:00 UTC). Verified against VULKK, GamesRadar, GameWatcher and MP1st. Console build 1.000.379 per mp1st (third-party source, not in the official notes). Parts count: 39 (Kliff/Oongka) + 8 (Damiane), the 6 Kuku parts separate; the '47' given by some sources is simply 39+8. The official notes do not state the exact new Memory Fragment locations of the four rematch bosses."
    ]}
  ]},
  {ver:"1.12.02",date:"24.06.2026",size:"Hotfix (All Platforms); Steam (PC/Mac), PlayStation & Xbox immediately, Epic Games Store & Mac App Store to follow later. Page status as of 01.10.2026: Mac App Store <em>Patch now available</em>, Epic Games Store still <em>in preparation</em>.",features:[
    {cat:"Bugfixes",items:[
      "Fixed: crash at 1080p (FHD) with AMD Radeon RX 5000 Series graphics cards",
      "Fixed: crash when using Photo Mode after disabling HDR",
      "Fixed: certain sea areas were incorrectly classified as 'No Fishing Zones' (areas where fishing is prohibited)"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss Notice Board boardNo 102 (Patch Notes 1.12.02, All Platforms Hotfix, 24.06.2026 01:15 UTC). Console build 1.000.358 per third-party source mp1st."
    ]}
  ]},
  {ver:"1.12.01",date:"20.06.2026",size:"Hotfix (All Platforms); Steam (PC/Mac), PlayStation & Xbox immediately, Epic Games Store & Mac App Store to follow later. Page status as of 01.10.2026: Mac App Store <em>Patch now available</em>, Epic Games Store still <em>in preparation</em> (capture from 22.06.2026: both still <em>in preparation</em>).",features:[
    {cat:"Bugfixes",items:[
      "Fixed: house items placed outdoors disappeared in certain situations",
      "Fixed: climbing onto moving objects was not possible in certain situations",
      "Fixed: unnatural lighting on glass materials",
      "Fixed: floating terrain on the way to the Sanctum of Faith repositioned",
      "Fixed: pet 'Skunky' disappeared after being put down in camp"
    ]},
    {cat:"Source",items:[
      "Official Pearl Abyss Notice Board boardNo 101 (Patch Notes 1.12.01, All Platforms Hotfix, 20.06.2026 02:00 UTC). Console build 1.000.354 per third-party source mp1st (not in the official notes)."
    ]}
  ]},
  {ver:"1.12.00",date:"19.06.2026",size:"Steam (PC/Mac), PlayStation & Xbox; Epic Games Store & Mac App Store to follow later. Released on 19.06.2026 at 06:00 UTC (boardNo 100). The page still lists Epic Games Store and Mac App Store as <em>in preparation</em> (five captures from 19.06. to 26.07.2026 and status as of 01.10.2026).",features:[
    {cat:"New content",items:[
      "New feature: The outdoor area around your own house can now be decorated ('Decorate the area outside your house')",
      "Two new crafting workbenches added: Workbench (Greymane Camp, Scheitheim Sawmill) and Loom (Hernand Tailor Shop); the new house items are crafted at them",
      "Workbench function per community guides (NOT in the official notes): workbench for wooden furniture, loom for textiles such as banners and carpets",
      "Added 58 new house items. Breakdown: Facilities (4 Tools, 10 Sotdaes, 7 Fountains, 6 Wells), Lights (8 Braziers, 6 Streetlights), Decorations/pet furniture (4 Carpets, 6 Hanging Planters, 4 Automata Toys, 1 Music Box, 2 Pet Furniture)",
      "Items and their crafting instructions available via shops, Claw Machines, the Flower Basket crafting mission, the Lucky Chest and the Orb Roll Challenge",
      "'Glückskiste' added to the Mysterious Shop: 100 Silver, max. 3 per restock",
      "51 new Knowledge entries added in the category 'Sammelgegenstände - Contract'",
      "Previously unavailable Knowledge entries available again: Exploding Bismuth Spider, Jar Stoneback Crab, Skull Knight Followers, Jarad, Dark Conspirator Ghost Soldier, Giant Stonecutter Warthog"
    ]},
    {cat:"Characters & Skills",items:[
      "Damiane and Oongka can now equip Visiones and read memories",
      "Damiane and Oongka can now use Black Star as a mount",
      "All characters: chain attacks added during sliding for every weapon type",
      "New Kliff head gear: Plate Helm of the Silent Conqueror, Helm of the Persistent Guardian, Helm of the Wilderness Guardian, Helm of the Trust Guardian, Steel Maw Plate Helm",
      "New Kliff armor set: Light Armor of the Greymanes",
      "New Damiane gloves: Cloth Gloves of the Honorary Greymanes",
      "New accessory for all characters: Greymanes Seal",
      "'Force Palm: Jump' can now be used in Safe Zones",
      "'Schleier des Windes' can now be placed in flight and is also learned by Oongka/Damiane",
      "Spear 'Schneller Tausch' skill improved",
      "Damiane: own sitting animation added; range of the unarmed 'Whirl Kick' adjusted",
      "Bismuth Oreback Crab Queen: new attack pattern added"
    ]},
    {cat:"Quality of Life",items:[
      "When retrying a boss fight, the settings from the previous attempt are kept (Knowledge, weapons, element, Quick Slot/Instant items)",
      "Rematches are now also available at Strongholds under reconstruction",
      "Logging improved: high-quality wood now drops when 'Logging Quality Up Lv 2' is active",
      "Kuku Food Storage and Improved Kuku Food Storage can now be sold",
      "Foul conditions of certain skills in All-Out Duels adjusted",
      "'Pets - Tailoring' renamed to 'Pet Shop'"
    ]},
    {cat:"Controls & UI",items:[
      "While an interaction prompt is displayed during aiming, other inputs are now blocked",
      "Control customizing: fixed a bug where the interaction function was triggered incorrectly when a disabled button and the interaction button were mapped to the same input",
      "Key Guide added for 'Explosiver Ausweichschuss'",
      "Collectibles storage: owned and unowned items are now distinguished by slot shading",
      "Settings menu: jumping directly to the top/bottom of the menu is possible",
      "On first launch, a prompt for setting the minimum font size is now displayed"
    ]},
    {cat:"Graphics & Performance",items:[
      "Character loading screen is now also shown when loading as Oongka or Damiane; loading optimized (slightly shorter loading time)",
      "Improved Wyvern dive animation",
      "Fixed performance drop when riding certain mounts",
      "Fixed frame drops when rotating the camera in certain locations",
      "Reduced excessive visual effects on certain furniture"
    ]},
    {cat:"Bugfixes",items:[
      "Eggs no longer disappear when hatching if the maximum pet capacity is reached",
      "Fixed duplication of Kuku bird egg / wyvern egg in Recoverable Items when hatching",
      "Investment strategy no longer changes after saving/loading",
      "Mounts can no longer attack allies while the player is wearing a mask",
      "Fixed crash when switching weapons immediately after 'Phantomschlag'",
      "Fixed socket creation for certain equipment",
      "Memories can no longer be read on moving objects; Memory reading locations placed more naturally",
      "Weapons are no longer automatically sheathed near the Blacksmith and can be drawn again",
      "Camera angle no longer shifts when entering Housing mode",
      "Items can no longer be placed outside the Housing area",
      "Mac: fixed placing house items with keyboard/mouse; furniture is no longer picked up in a non-placeable state",
      "Fusion Reactor Core of the Sanctum of Remorse no longer respawns after completion",
      "Knowledge acquisition after defeating the Witch-Earth Explosive Spider corrected",
      "Pets are no longer unsummoned during certain quests/minigames",
      "Black Star and wyverns now land on the ground again",
      "Automatic acquisition of lumber corrected",
      "Fixed crash when opening the dye/dye agent menu with certain equipment; fixed preview item size in Dyehouse",
      "Quest 'Repair the water tower': water tower repair is now kept after saving/loading",
      "Transit Station no longer disappears when the Iron Crawler passes through",
      "'The Singing Catfish' no longer occasionally sinks underwater when attacked",
      "Crime sound effects now also play correctly without witnesses present",
      "NPC follow behavior restored during required quests; tool removal disabled during NPC conversations",
      "Wagon crafting mission can no longer be executed multiple times",
      "Very large fish (among others Striped Marlin) are no longer caught in fish traps (Fish Traps)",
      "'Lightning Kick' can no longer be used in Safe Zones",
      "Equipped tool no longer switches to another weapon when used",
      "Restored Shotgun fire control while driving a Wagon",
      "Shield throw: shield now returns correctly again when using 'Himmels-Speer'",
      "Wagons can free themselves from terrain/objects they are stuck in without being destroyed",
      "Fixed resource amount discrepancy in Camp Funds donations",
      "Fixed outfit display in certain situations (e.g. when riding a Bear)",
      "Enemy icons are displayed correctly on the minimap again",
      "Upgrading the one-handed sword no longer wrongly completes the crafting challenge ('Artisan's Touch')",
      "Fixed reward payout of the quest 'Followers from Frost'",
      "Fixed progression blocker in St. Halssius's House of Healing",
      "Quest guide text is displayed correctly again in certain situations",
      "Tracking markers on the world map/minimap no longer incorrectly switch to the Bounty Hunt icon; inaccessible shop icon removed from the world map",
      "Fixed update of the Stronghold rebuild timer in the detail view",
      "'Baumhonig' is now displayed in the cooking methods of honey-based recipes",
      "Autosave notice no longer appears in inaccessible areas",
      "Damiane/Oongka: Fixed crash after Camp expansion",
      "Damiane/Oongka: incorrect leaf effects are no longer displayed",
      "Damiane/Oongka: multi-fire of 'Fokus: Präzisionsschuss' in the air corrected",
      "Oongka: 'Streuschuss' fires in the aimed direction outside of combat",
      "Oongka: Grabbing while jumping with the Kuku Rocket Pack works again",
      "Oongka: 'Charge' deals consecutive damage with all weapons",
      "Oongka: Fixed fall damage timing of 'Spinning Strike' from a height"
    ]},
    {cat:"Other changes",items:[
      "Verified against the official Pearl Abyss patch notes 1.12.00 (Notice boardNo 100) as well as VULKK, GameWatcher and DSOGaming. All points officially confirmed; the only exception is the community claim about the workbench function, which is marked as such",
      "Fixed various localization errors and improved localization quality in all languages"
    ]}
  ]},
  {ver:"1.11.00",date:"12.06.2026",size:"Console build 1.000.341 (per MP1st, not officially documented). Released on 12.06.2026 at 03:00 UTC (boardNo 99); the title carries the suffix \"Revised: 2026/06/12\" (time not stated). The English page lists all six platforms with <em>Patch available now</em>, while the German page still lists Xbox as <em>Patch is currently being prepared</em> (as of 01.10.2026).",features:[
    {cat:"New content",items:[
      "4 new pet challenges unlock additional pet slots: max. 100 registrable pets (summon limit in camp stays at 50)",
      "Added reward items to existing pet challenges — anyone who has already completed them receives the rewards retroactively",
      "Baby Wyverns now have their own map icon",
      "Lost rare equipment can be recovered: Shopkeepers collect lost Rare Equipment (from chests, quests, etc.) and offer it for buyback for 7 days, at a higher price than the original value",
      "'Blumenkorb' newly added to the Hernand General Store's stock",
      "New book 'Ranged Weapons of the World - Bows, Vol. I' at the Hernand Equipment Shop",
      "Knowledge entry 'Irkyn' obtainable after completing the Kiln Repair quest"
    ]},
    {cat:"Characters & Skills",items:[
      "Damiane and Oongka can now equip 'Mining Drill' and 'Chainsaw'",
      "Damiane/Oongka: Spirit recovery increase when leveling 'Fokus' did not work correctly — fixed",
      "'Explosive Evasion Shot' and 'Will of the Wind' improved — Special Arrows trigger more reliably",
      "Wyvern can now be mounted directly via 'Axiom Force' (without 'Clamp')",
      "Adjusted attack patterns of Golem monsters",
      "Oongka: cannonball consumption of 'Scatter Shot' while wall-clinging fixed; drill bonus yield while wall-clinging fixed",
      "Stamina cost of the Wyvern ground attack reduced"
    ]},
    {cat:"Quality of Life",items:[
      "Controller: buttons for Inventory, Map, Abilities, Journal and Photo Mode can be freely assigned",
      "Pinball minigame toned down: slower ball, fewer through-wall glitches, adjusted pin positions and portal launches, no more getting stuck in the upper left area",
      "Pet names are now kept on growth",
      "Hard Difficulty: removed double food consumption",
      "Photo Mode: restored option to disable 'Depth of Field'",
      "Mounts are no longer summoned in danger zones",
      "Foul detection in the 'Duel' minigame improved (German notes: \"partially\" improved in the duel minigame). This refers to the duel minigames (boxing, weapon duel, all-out brawl), not the card game Duo — the notes for 1.12.00 mention fouls in All-Out Duels",
      "Animal images, Knowledge entries and guides revised"
    ]},
    {cat:"Bugfixes",items:[
      "'Amulet of Companionship' could not be used in certain situations — fixed",
      "Announced, but removed again in the official notes on the revision day (12.06.): 'Clockwork Eagle and Phoenix can equip the Amulet of Valor' — marked as '(Removed: 2026/06/12)' in the revised notice (Pearl Abyss boardNo 99, 'Revised: 2026/06/12'); per VULKK (community source, not official), a bug prevented equipping it. The item noted in 1.10.00 as 'release date open' therefore remains open",
      "Wyvern summoning in the non-rideable state corrected",
      "Auto-remount after dismounting a Wyvern in mid-air fixed",
      "'Kuku Bird' eggs and Wyvern eggs are no longer stackable",
      "Housing Mode: items stayed movement-locked after being removed — fixed",
      "Livestock Vendor: animal names showed '???' — fixed",
      "Experience UI did not appear after feeding a pet — fixed",
      "Water immersion issues with Blackstar and Wyvern fixed",
      "Various localization errors in all languages corrected"
    ]}
  ]},
  {ver:"1.10.01",date:"06.06.2026",size:"Hotfix, all platforms. Released on 06.06.2026 at 00:05 UTC (boardNo 97). The page lists seven platforms (including Xbox on PC): Mac App Store <em>in preparation</em>, all others <em>Patch available now</em> (as of 01.10.2026).",features:[
    {cat:"Bugfixes",items:[
      "Fixed crash when teleporting to the Abyss Nexus",
      "Fixed crash when an egg hatches at Wyvern's Cradle",
      "Player movement was blocked by small animals — fixed",
      "Certain animals no longer spawned — fixed",
      "Mission Dispatch: filter reset when opening — fixed",
      "Korean system message during Wyvern flight in non-Korean language versions corrected",
      "Amulet of Valor: item description corrected — it falsely claimed the sigil can also be worn by Clockwork Eagle and Phoenix (equipping remains limited to dogs and baby wyverns)"
    ]}
  ]},
  {ver:"1.10.00",date:"05.06.2026",size:"Console build 1.000.327 (per MP1st, not officially documented). Released on 05.06.2026 at 03:30 UTC (boardNo 96). The page lists Steam (PC), Steam (Mac), PlayStation, Xbox and Epic Games Store with <em>Patch available now</em>, and the Mac App Store with <em>in preparation</em> (as of 01.10.2026).",features:[
    {cat:"New content",items:[
      "Re-Blockade revised: new phases 'Battle' and 'Reconstruct' added before and after blockades",
      "Large fortresses: players can request 'Protection' via the Contribution Assessor",
      "Fortress liberation now rewards Contribution, provisions, trade goods, and more items",
      "New minigame 'Pinball' at the Inn near the Delesyian Institute",
      "New 'Marni Coin Exchange': tokens obtained at the pinball machine can be exchanged for items (among others material Lucky Chest, Abyss Artifact, 2 kinds of Artifact chests, a helmet, 13 kinds of furniture, 3 gear crafting recipes)",
      "New minigame 'Ball Belt' at the Great Gate of Urd'avah (items among others material Lucky Chest, Abyss Artifact, 2 kinds of Artifact chests, golden apple, 3 rugs, 3 lights)",
      "New mount 'Wyvern'",
      "New pet 'Kuku Chick'",
      "Kuku Bird chicks and baby wyverns grow by feeding and can be registered as special mounts from a certain growth stage",
      "New mount gear 'Wyvern Saddle'",
      "New pet equipment 'Small Kuku Bird Eggshell' and 'Small Wyvern Aviator Hat'",
      "New decoration category 'Carpet' for house decoration",
      "Carpets added to the stock of some Dyehouses",
      "Added cat tower to the Fellrich Farm in the Azerian estates"
    ]},
    {cat:"Quality of Life",items:[
      "Locked items: Abyss Gear can now be removed from them",
      "Large Harvest Scythe (Farming Scythe) now also yields gatherable items",
      "Element slot or arrow/bullet/cannonball slot switch in boss fights is now kept after death and retry",
      "Arrows: when the refill is used up, normal arrows are used first",
      "Amulet of Valor can now be equipped on dogs and baby wyverns (Clockwork Eagle and Phoenix still cannot wear it — 1.10.01 only corrected the misleading item description)",
      "Map added to the Constellation research journal — constellation locations can be found through it",
      "Feeding animation improved when holding certain wild animals",
      "Carrying poses of some pets changed",
      "Animations for putting live fish into and taking them out of the inventory",
      "Release function: summoned pets can also be released",
      "Movement/posture animations improved (more natural look of outfits and characters)"
    ]},
    {cat:"Characters & Skills",items:[
      "New ground attack skill for Black Star",
      "[Damiane] Unarmed skill damage adjusted (balance — patch notes give no numeric values)",
      "[Damiane] Turn/roll animation added while carrying a musket",
      "[Oongka] 'Devastation' skill effect improved"
    ]},
    {cat:"Controls & UI",items:[
      "[Controller] Basic interaction (Y/Triangle) is no longer a long press in the 'Default' preset",
      "[Controller] Axiom Force: buttons now freely remappable",
      "[Keyboard/Mouse] Save error with secondary key bindings fixed",
      "[Keyboard/Mouse] Archery/shooting competitions: character goes into aiming mode immediately",
      "Mission Dispatch menu: category tabs changed from region-based to mission-based",
      "Journal > Knowledge > Collectibles: added knowledge for 'Dye Colors' and 'Small Tools'",
      "New growth UI in inventory — growth stages of pets and horses can be checked",
      "Photo Mode UI improved",
      "Name of the contribution shop and its manager changed",
      "Fix: missing key guide info at the bottom right in certain situations",
      "Fix: overlapping text UI when buying the Writ of Absolution on 5K monitors"
    ]},
    {cat:"Graphics & Performance",items:[
      "Fix: Power Core temporarily did not work after switching to the 'Fleet of Archives' Abyss",
      "Fix: barrier in the 'Fleet of Archives' Abyss was deactivated when approaching it",
      "Fix: rain appeared indoors",
      "Fix: unstable rendering on wet (rain) terrain in certain areas",
      "Rain effect improved — wet ground is displayed more clearly",
      "Mitigated: brief flash of the previous equipment look when switching",
      "Fix: certain objects sank abnormally into the terrain",
      "Fix: unnatural effects when colliding with certain furniture",
      "Fix: certain tattoo patterns were displayed incorrectly",
      "Look of some outfits and characters made more natural",
      "Circus sign lights now also glow from a distance"
    ]},
    {cat:"Fixes",items:[
      "Rematch: progress no longer reverted to an earlier state after a victory",
      "Some bosses damaged themselves when attacking — fixed",
      "Fixed attack animations being interrupted with Axiom Force / Force Palm on a mount",
      "Double jump triggered despite a single Vault input — fixed",
      "Vault could not be used as a counter — fixed",
      "Fixed incorrect attack power calculation for Kliff's 'Phantom Strike' and Damiane's 'Retribution'",
      "Power transfer did not work correctly in the quest 'Jijeong Temple in Chaos' (mission 'Repair the second pensive statue') — fixed",
      "Homing skills/items no longer target unintended objects",
      "Pet made picked-up items disappear when the inventory was full — fixed",
      "Fixed duplicate Legendary Fish in the pond after reloading",
      "Legendary Fish can no longer be used from quick slots",
      "Knowledge could not be obtained in certain situations — fixed",
      "Map could not be closed in certain situations — fixed",
      "Crashes in the dye menu in certain situations — fixed",
      "Wagons drive more smoothly in some regions (terrain/object placement in passages improved)",
      "Mounted characters were not controllable in certain situations — fixed",
      "Horses in the stable could not be switched in some save files — fixed",
      "Fixed contribution UI appearing when re-entering the game",
      "Fixed permanently persisting effect of Force Palm: Focus",
      "Dismissing Comrades while mounted also dismissed the horse — fixed",
      "Bounty quests did not progress correctly in certain situations — fixed",
      "Fixed overlapping dialogue in the fight against Catfish Man",
      "Fixed bird pets sometimes lifting gimmick elements",
      "Dodging during 'Examine' in the faction quest 'Bandits Riding Wolves' was not possible — fixed",
      "Missing NPCs in the quest 'Swift Delivery, Safe Borders' — fixed",
      "Quest 'Harvest of Greed': fixed vanishing wagon when repeating",
      "Kliff could not be summoned again as a companion after dying — fixed",
      "Fixed camera not following the focused target in focus mode",
      "Abnormal display of Knowledge notifications — fixed",
      "Two alchemy materials were consumed simultaneously on Hard difficulty — fixed",
      "[Damiane] Abnormal Greatsword appearance after giving up during a Rematch — fixed",
      "[Damiane] Fixed abnormally persisting shield visuals after shield throw",
      "Various localization errors fixed, localization quality improved in all languages"
    ]},
    {cat:"Other changes",items:[
      "Known issue: Phoenix and Clockwork Eagle cannot equip the 'Amulet of Valor' — no date set for unlocking it (1.10.01 only corrected the item description)"
    ]}
  ]},
  {ver:"1.09.00",date:"29.05.2026",size:"Published on 29.05.2026 at 06:20 UTC (boardNo 94). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"New content",items:[
      "Controller remapping: freely assignable button mapping for controllers",
      "~30 more small animal species can be registered as pets (in addition to Patch 1.08)",
      "New abilities for Oongka and Damiane — input identical to Kliff's 'Storm Strike' (heavy attack from Reflect Light)",
      "New animations for picking up and putting down certain pets"
    ]},
    {cat:"Quality of Life",items:[
      "Farming: seeds can now be placed on quick slots and used from there",
      "Dispatch UI: companions with the skills required for the mission are shown at the top",
      "'Repeating Mission' appears in the UI when a mission is run repeatedly",
      "Keyboard/mouse: cursor now disappears when viewing documents",
      "Certain 2D assets replaced (better alignment with the art direction)"
    ]},
    {cat:"Characters & Skills",items:[
      "Oongka: stagger buildup of 'Wrath of the Beast' adjusted (balance; patch notes give no damage values)",
      "Kliff fix: 'Evasive Kick' did not consume Spirit when unarmed",
      "Kliff fix: 'Storm Strike' could be used even with insufficient spirit"
    ]},
    {cat:"Content fixes",items:[
      "Checking colors when dyeing/customizing was harder depending on the light source",
      "Legendary fish could be donated",
      "Some challenges were not completed despite having obtained the knowledge",
      "'Pond Management' could not be entered in certain situations",
      "Controls were blocked when dying under damage in the pond management menu",
      "Bears tried to eat fish lying on the ground but failed"
    ]},
    {cat:"Controls & UI fixes",items:[
      "Photo Mode was triggered while viewing items",
      "Tool use: 'Magic Scythe' with a full inventory, 'Scythe' in safe zones, 'Mining Knuckle Drill' on a wall each blocked — fixed",
      "Comrade count was displayed as 0 in the camp resources UI",
      "QTE input icon was missing with customized input options",
      "UI freeze when re-entering after an error-caused return to the title screen",
      "'Clean' was also displayed for fish that cannot be gutted",
      "Equipment unintentionally switched to a different weapon when attacking with certain equipped tools"
    ]},
    {cat:"Graphics & Performance fixes",items:[
      "PC: shadows of distant objects rendered incorrectly with 'Raytraced Sun/Moon Light Shadows'",
      "Mac: 'Raytraced Sun/Moon Light Shadows' was not applied",
      "Equipment appeared transparent when switching the drawn tool",
      "Damiane: fixed effect stacking on Sanctum Cores (elemental attacks) → performance drop",
      "Fixed crash when switching to the 'Branch' crafting tab",
      "Various animation fixes (landing, dodging while falling, putting down a corpse while swimming)"
    ]},
    {cat:"Other changes",items:[
      "Audio played while viewing documents (books, wanted posters) with English voice output",
      "Sound effects were missing when cooking with special cooking tool",
      "Localization: translation corrections and improvements",
      "Available: Steam (PC/Mac), PlayStation, Xbox, Epic Games Store — Mac App Store to follow later"
    ]}
  ]},
  {ver:"1.08.00",date:"22.05.2026",size:"Published on 22.05.2026 at 08:05 UTC (boardNo 93); one item about the raytraced shadows of sun and moon carries the note \"Edited: 2026/05/22\". The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"New content",items:[
      "Tools slot: dedicated equipment slot for tools (wood axe, hammer, shovel, broom, scythe, pickaxe, drill/chainsaw, fan), separate from secondary weapons. Masks & Circlets moved to the Armor tab",
      "Fish Pond: can be built at the pond near Howling Hill + Pailune Camp (completion mission, ~2 in-game days). Fish of the same species breed; Legendary fish stay permanently, cannot be sold or discarded",
      "20 new small animal species as pets + wyvern hatchling (egg in southwest Delesyia, hatches at the nearby nest)"
    ]},
    {cat:"Mounts",items:[
      "Wild Wyverns can be ridden temporarily as a mount after Subduing",
      "Wyvern Hatchling: mount function planned for later"
    ]},
    {cat:"Characters & Skills",items:[
      "Kliff can now use muskets and shotguns",
      "Damiane & Oongka: new skill equivalent to the Crow's Sky Kick",
      "Endless Arrows Abyss Gear now also works with bullets and cannonballs",
      "Silence shackled outlaws during transport"
    ]},
    {cat:"Crafting",items:[
      "Instant Refinement without material selection",
      "Superior Branches via special Tree Branch blueprint; Tree Branches → Rough Tree Branches (stackable)",
      "New missions: mass production of paintings / production of high-quality paintings",
      "Logging/Quarry missions now reward lumber & Stones; fish traps functional"
    ]},
    {cat:"Controls",items:[
      "Secondary keybinds for all inputs (mouse & keyboard)",
      "Photo Mode shortcut (default P)",
      "Black Star: camera improvements + Reflect Light now usable while riding",
      "Pet interaction requires aiming at the pet first"
    ]},
    {cat:"UI",items:[
      "Separate map markers for land vs. Abyss locations + minimap tracking",
      "Weapon type filter in the skill menu (search)",
      "Green checkmarks for completed Knowledge categories"
    ]},
    {cat:"Graphics & Performance",items:[
      "Raytraced Sun/Moon Light Shadows (PC, Settings > Graphics)",
      "Reduced GPU load in 4K+ environments",
      "Fixes for DLSS Frame Generation & Intel XeSS; Metal4 default from macOS 26.5+",
      "Fixed vegetation flickering and glass material smearing"
    ]},
    {cat:"Fixes",items:[
      "Fixed wagon switching at the Wagonmaster",
      "Doors can be opened again after mission reset",
      "Various character-specific animation, position and visual fixes; NPC respawn improved"
    ]}
  ]},
  {ver:"1.07.00",date:"15.05.2026",size:"381 MB (Steam/PC, per VULKK; 3DNews states 380 MB; not official) · Console build 1.000.283 (per MP1st, not officially documented). Published on 15.05.2026 at 04:11 UTC (boardNo 92). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Bosses",items:[
      "5 more rematch bosses via lantern: Muskan (Bonepit), Corrupted Caliburn (Muskete Fortress), Goyen (Peak of the Sun), Draven the Crowcaller (Church of West Demeniss), Clockwork Whitehorn (Gate of Technology)",
      "Abyss bosses are now rematched at land locations"
    ]},
    {cat:"Damiane",items:[
      "Complete Fists skill set (own combat mode in the skill menu)",
      "Movement animations improved"
    ]},
    {cat:"Skills",items:[
      "Jump kick for Damiane + Oongka (air mobility like Kliff)",
      "Oongka Explosion Strike now has a charge phase",
      "Oongka Dual-Wield → Stab chain smoother",
      "Kliff Storm Strike also while unarmed"
    ]},
    {cat:"Mounts",items:[
      "More Wolf and Bear types can be registered as mounts",
      "Reins for more mounts"
    ]},
    {cat:"Fixes",items:[
      "Fixed AMD GPU driver 26.5.1 crash (PC stability)"
    ]}
  ]},
  {ver:"1.06.01",date:"12.05.2026",size:"Hotfix. Released on 12.05.2026 at 08:04 UTC (boardNo 91). The page lists Steam (PC), Steam (Mac), PlayStation, Xbox, and Epic Games Store as <em>Patch now available</em>, and the Mac App Store as <em>in preparation</em> (as of 01.10.2026).",features:[
    {cat:"Bugfixes",items:[
      "Fixed progression blocker in German 'Tür der Rache' Abyss (progress was not possible there)",
      "Known issue documented: Elegant Crimson Leather Armor is bugged (official note in the notes)"
    ]}
  ]},
  {ver:"1.06.00",date:"11.05.2026",size:"Released on 11.05.2026 at 04:48 UTC (boardNo 90); the title carries the suffix \"Revised: 2026/05/11\", and three items (two on outfits and cloak, one on repeatable missions) are marked \"Added: 2026/05/11\". The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) as <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Mounts",items:[
      "Tiger Mount: Peninsula South Crimson Desert, Unnamed Lake near the Research Group watchtower at the Giant's Court",
      "Wild taming: feed meat → 100% Trust → Take In",
      "Note: Legendary White Tiger leads the group — if it dies, there may be no respawn"
    ]},
    {cat:"Skills",items:[
      "Kliff can perform Reflect Light even without a weapon",
      "Oongka complete bare hands/fists skill set"
    ]},
    {cat:"Crafting",items:[
      "Smithy Extraction: 100% artifacts/Aeserion's Scale returned, ~70% ore/Bloodstone",
      "Refinement level is reset to base, item is kept"
    ]},
    {cat:"Minigames",items:[
      "The Laughing Puppet (claw machine, paid with Silver) — 12 lighting items, 1 chair, special headgear, Abyss Artifacts, blueprints for Abyss parts (the notes do not state a price per attempt)"
    ]},
    {cat:"UI",items:[
      "Display Sheath toggle (sword sheath on/off)",
      "Night Tone Mode (graphics option, mutes colors + brightens shadows)"
    ]},
    {cat:"Revision notes (11.05.2026)",items:[
      "Kliff can wear some of Oongka's outfits; the 'Greymanes Cloth Cloak' is now also available to Oongka",
      "Dispatch, exploration, and excavation missions at Strongholds as well as support missions of the dye works can be run repeatedly"
    ]}
  ]},
  {ver:"1.05.01",date:"03.05.2026",size:"Hotfix, all platforms. Released on 03.05.2026 at 04:40 UTC (boardNo 89). The page lists seven platforms (Steam PC, Steam Mac, PlayStation, Xbox, Xbox on PC, Epic Games Store, Mac App Store) as <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Bugfixes",items:[
      "Ongoing dispatch missions were canceled under certain circumstances — fixed (consumed resources/contribution should be refunded with the follow-up patch)",
      "Fixed pets being impossible to summon under certain conditions"
    ]}
  ]},
  {ver:"1.05.00",date:"02.05.2026",size:"Released on 02.05.2026 at 01:30 UTC (boardNo 88); the title carries the suffix \"Revised: 2026/05/02\", and the Re-Block preset is marked \"Edited: 2026/05/02\". The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) as <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Bosses",items:[
      "Boss rematch via lantern + memory fragment at the battle location",
      "Reminisce and Resonate modes",
      "69 bosses starting roster for rematch"
    ]},
    {cat:"Forts",items:[
      "Re-blockade for 23 forts with 3 frequency modes (Stable / Conflict / War)"
    ]}
  ]},
  {ver:"1.04.02",date:"24.04.2026",size:"Hotfix for all platforms, release 24.04.2026 00:00 UTC (boardNo 87; the time looks like a placeholder, the Steam announcement appeared on 24.04.2026 at 11:29 UTC). The most extensive of the previously missing patches: 15 items. Four of them, however, are not fixes of this patch but retroactive clarifications for 1.04.00 that were not documented there, among them the Greymanes contribution shop at Carl and the slightly increased movement speed of the character.",features:[
    {cat:"Patch details",items:[
      "The <b>\"Minimum Font Size\"</b> and <b>\"Subtitle Font Size\"</b> options were improved so that they now apply immediately in game.",
      "An <b>unselected difficulty level</b> was set when the game is restarted while other save files already exist — fixed.",
      "Some entries in the <b>Help UI</b> were disabled — fixed.",
      "Parts of the <b>shop UI at fishing vendors and tanners</b> were displayed incorrectly — fixed.",
      "Changing a <b>pet name</b> in the message about increased trust also changed the name of an <b>untamed animal</b> — fixed.",
      "[Keyboard/Mouse] Key input did not work when adjusting <b>Misc › Settings › Video › HDR</b> — fixed.",
      "The <b>content guide</b> in the background took priority when it overlapped with the \"Additional Rewards List\" UI — fixed.",
      "The <b>fade-out</b> was too slow in some shop cutscenes — fixed.",
      "<b>Dyeing horse tack</b> was not possible — fixed.",
      "[PlayStation 5 Pro] <b>Screen brightness</b> was unstable when the <b>\"PSSR Image Sharpness\"</b> option was enabled — fixed.",
      "Localization errors in all languages were fixed and the overall quality of the localization was improved."
    ]},
    {cat:"Addendum to Patch 1.04.00 (no changes in this patch)",items:[
      "<b>Character movement speed</b> was slightly increased. <span style='color:var(--gdim)'>The notes explicitly state that this change was already applied with Patch 1.04.00 and is only documented here retroactively.</span>",
      "Added the <b>Greymanes Contribution shop</b> to <b>Carl</b> in <b>Greymane Camp</b>. <span style='color:var(--gdim)'>Also already active with 1.04.00, added here retroactively.</span>",
      "With the <b>camper expansion</b>, <b>furniture placed in your house is no longer collected</b>. Note: All placed furniture is returned to the inventory if the house structure is changed directly in Housing mode. <span style='color:var(--gdim)'>Also already active with 1.04.00.</span>",
      "When <b>relocating the Greymane Camp to Pailune</b>, furniture placed in the house is now also transferred automatically. <span style='color:var(--gdim)'>Hidden behind a spoiler dropdown on the official page, also already active with 1.04.00.</span>"
    ]},
    {cat:"Platforms and source",items:[
      "Seven platforms listed, all supported. <span style='color:var(--gdim)'>Quirk of the source: on the German page, of all things, <b>Xbox</b> and <b>Xbox on PC</b> carry the English wording <em>Patch available now</em>, while the other five carry <em>Patch jetzt verfügbar</em>.</span>",
      "Source: official patch notes version 1.04.02 (hotfix for all platforms), Pearl Abyss, 24.04.2026 00:00 UTC (boardNo 87). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki records and was researched afterwards directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.04.01",date:"23.04.2026",size:"Hotfix on the same day as the main patch 1.04.00, release 23.04.2026 14:45 UTC (boardNo 85). 13 items, widely spread from controller mapping to pets to character-specific skills. Contains one of the rare cases where Pearl Abyss provides instructions for recovering lost items.",features:[
    {cat:"Patch details",items:[
      "[Controller] The button for <b>renaming pets and horses</b> was changed from (R3/RS) to (L3/LS).",
      "Some <b>mounts</b> were not shown in the quick access and could not be summoned — fixed.",
      "[PlayStation/Xbox] The <b>\"Switch Preset\"</b> option is now displayed identically to the display on PC devices.",
      "<b>Pets</b> ate wood or ore obtained with a lumberjack axe or pickaxe — fixed.",
      "[Keyboard/Mouse] <b>Placing furniture</b> was not possible in certain situations — fixed.",
      "<b>Crashes</b> occasionally occurred during <b>dyeing or customizing</b> — fixed.",
      "<b>Stamina</b> regenerated by stowing and redrawing certain weapons while sprinting — fixed.",
      "[Damiane] The <b>\"Reflect Light\"</b> ability was canceled in safe zones — fixed.",
      "[Kliff] The <b>flight speed</b> of the skill <b>\"Crow's Skykick\"</b> was incorrectly reduced — fixed.",
      "[Oongka/Damiane] Fixed: during boss fights, it was not possible to target <b>anything other than the boss with ranged weapons</b>.",
      "Players were <b>sent back to the title screen</b> when, with a full inventory, they learned a skill via <b>\"Learning by Observation\"</b> that had already been learned through an Abyss Artifact. <b>Players who did not get Abyss Artifacts back because of this receive them back by resetting all stats.</b> <span style='color:var(--gdim)'>The sentence is grammatically incomplete in the official version, the word \"fixed\" is missing there. The included recovery instructions are unusual, Pearl Abyss rarely does this.</span>",
      "A <b>visual hit effect</b> was displayed even when attempting to attack a non-attackable NPC while wearing a mask — fixed.",
      "A <b>crash</b> occurred when fighting a certain boss with a character with a customized appearance — fixed. <span style='color:var(--gdim)'>The official page hides the boss name behind a spoiler dropdown: it is <b>Umbra</b>.</span>"
    ]},
    {cat:"Platforms and source",items:[
      "Six platforms with the status <em>Patch now available</em>: Steam (PC), Steam (Mac), PlayStation, Xbox, Epic Games Store, Mac App Store. Unlike 1.03.01, <em>Xbox on PC</em> is not listed separately here.",
      "Source: official patch notes version 1.04.01 (hotfix for all platforms), Pearl Abyss, 23.04.2026 14:45 UTC (boardNo 85). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki's records and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.04.00",date:"23.04.2026",size:"Published on 23.04.2026 at 01:48 UTC (boardNo 84); revised on 27.04.2026 (title suffix \"Revised: 2026/04/27\"), individual items carry the addendum notes \"Added: 2026/04/23\" and \"Added: 2026/04/27\". The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"New content",items:[
      "Difficulty levels Easy / Normal / Hard (Easy: longer Lightning Counter/Quick Dodge windows; Hard: stronger enemies, less roll invulnerability, more boss counters)",
      "Massive storage expansion: Sturdy Storage for collectibles (1,000 slots), Kuku food storage, collectibles storage (1,000), wardrobe up to 1,000 outfit slots + 'Select House' layouts",
      "Bird pets throughout Pywel, 5 new cat types, Abyss Heuk-Lang as a pet, pet renaming, pet secret shop in Pororin",
      "New gear: Damiane's 'Star Sword' (quest), Branch / Hard Branch, Kliff's 'Baltheon' armor",
      "World: constabularies in Hernand/Demeniss, livestock Vendor, Cloud Wagon as a permanent mount, item lock function, 13 new tattoos",
      "Revision addenda: mission dispatch menu with separate 'Dispatch' and 'Repeat Mission' buttons (dispatch once or repeatedly; addendum 23.04.); Damiane can also acquire Quick Reload with Abyss Artifacts (addendum 23.04.); a Totem Pole of Binding that disappeared after being placed can be retrieved via Carl's Item Recovery in Greymane Camp (addendum 27.04.)"
    ]},
    {cat:"Combat & Skills",items:[
      "Bosses no longer immune during strong attacks; counter/escape frequency adjusted; elemental damage increased",
      "Pulse fist with three charge levels; Kliff: weapon throw ability; Damiane/Oongka: ambush ability; Oongka: blaster in mid-air",
      "Marni's Mech Horse can sprint and swim"
    ]},
    {cat:"Controls & UI",items:[
      "Preset feature for keyboard/mouse + controller (incl. Classic Preset), expanded keybinding options",
      "Inventory category tabs (All/Documents/Equipment/Food/Materials/Others) with saved sorting",
      "Map: filter/search, customizable markers, Memory Fragment and well icons; shops show owned count + purchase requirements"
    ]},
    {cat:"Graphics & Accessibility",items:[
      "Render quality of distant objects/textures improved; Colorblind Mode, Photosensitive Mode options",
      "Mac: MetalFX Denoising Upscaler (macOS Tahoe+), HDR improvements",
      "Bounty system: high bounties lead to arrest instead of handover cutscene"
    ]},
    {cat:"Hotfixes 1.04.01 / 1.04.02 (23.–24.04.)",items:[
      "1.04.01: pet/horse renaming moved to L3/LS, mount quick slot fix, stamina exploit fixed, crash fixes (dyeing, Umbra boss fight)",
      "1.04.02: Movement speed slightly increased, horse equipment can be dyed, Greymane Contribution Shop at Carl, furniture moves along when relocating the camp"
    ]}
  ]},
  {ver:"1.03.01",date:"12.04.2026",size:"Hotfix for all platforms, released 12.04.2026 02:50 UTC (boardNo 83), one day after the main patch 1.03.00. Three items, two of them concerning the ability \"Veil of Wind\". All seven platforms covered.",features:[
    {cat:"Patch details",items:[
      "<b>Projectiles</b> bounced off or disappeared when the <b>\"Veil of the Wind\"</b> ability was used: fixed. <span style='color:var(--gdim)'>Name note: The English version of the same note calls the ability <em>Nature's Snare</em>. It is the same ability, just localized differently; elsewhere in the wiki it appears under the English name.</span>",
      "[Xbox] When using a <b>wireless controller</b>, the <b>\"Veil of the Wind\"</b> ability sporadically could not be used: fixed.",
      "<b>Loot</b> was occasionally not kept in the <b>private storage</b> when a region was liberated in certain situations: fixed."
    ]},
    {cat:"Platforms and source",items:[
      "Seven platforms with the status <em>Patch now available</em>: Steam (PC), Steam (Mac), PlayStation, Xbox, Xbox on PC, Epic Games Store, Mac App Store.",
      "Source: official patch notes version 1.03.01 (hotfix for all platforms), Pearl Abyss, 12.04.2026 02:50 UTC (boardNo 83). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki records and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.03.00",date:"11.04.2026",size:"Published on 11.04.2026 at 02:50 UTC (boardNo 81); the title carries the suffix \"Revised: 2026/04/11\" (revised on 11.04.2026, time not stated). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Content",items:[
      "Greymane Camp accessibility and NPC placement improved; farm/ranch areas expanded",
      "Fast-forward in normal dialogue scenes; banking services restricted while 'Wanted' status is active; 3 new combat music tracks"
    ]},
    {cat:"Combat & Controls",items:[
      "Teleportation now also possible while mounted, falling, swimming, or climbing",
      "New skill 'Sky Kick of the Crow' (Kliff); Damiane/Oongka receive 'Axiom Force' and 'Veil of Wind'",
      "Boss lock-on distance and mechanics improved"
    ]},
    {cat:"UI & Graphics",items:[
      "Chest/cave/Abyss icons show collection/exploration status; bulk grouping of items",
      "Intel Arc GPU support, Intel XeSS 3.0 + Frame Generation, AMD Anti-Lag 2; Enhanced Raytracing (PS5 Base/Xbox Series X)",
      "New options under \"Accessibility\": minimum font size (Minimum Font Size) and expanded camera options; under \"Language and Gameplay\": fast forward speed up to 4x plus display of the melee weapons and the ranged weapon (Weapon Display)"
    ]},
    {cat:"Hotfix 1.03.01 (12.04.)",items:[
      "Veil of the Wind: fixed projectiles bouncing off/disappearing (among others Xbox wireless controller)",
      "Fixed loot not being stored in the Private Storage after liberation under certain conditions"
    ]}
  ]},
  {ver:"1.02.00",date:"04.04.2026",size:"Published on 04.04.2026 at 01:14 UTC (boardNo 80); revised on 04.04.2026 at 05:00 UTC (title suffix \"Revised\"; the entry on the stuck bank investment display carries the note \"Added: 2026/04/04 05:00 UTC\"). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Content",items:[
      "Private Storage expandable from 240 to max. 1,000 slots via five-stage camp expansion",
      "New Abyss Nexus in Pailune; new cat armor set + helmet; explosive barrels more visible"
    ]},
    {cat:"Controls & Combat",items:[
      "New option 'Movement Controls': 'Basic' (hold to sprint) vs. 'Classic' (press repeatedly)",
      "Flight can be activated by holding jump in the air; jump response after attacks improved",
      "Fixes: lightning counter in focus with two-handed weapon, boss teleport distance, Double Boost, horse speed exploit"
    ]},
    {cat:"Quests & UI",items:[
      "Chapter 6 boss blocker after Save/Load fixed; Chapter 11 key disappearing fixed",
      "Save/Load menus separated with slot numbers; Shop UI prioritizes sellable items",
      "Bank: The investment update display got stuck on 'Refreshing' — fixed (addendum to the revision of 04.04.2026, 05:00 UTC)"
    ]},
    {cat:"Graphics",items:[
      "New option \"Display Headgear\" (Headgear Visibility) with four settings: Always Show, Show in Combat, Hide in Cutscenes, Always Hide",
      "FSR quality improved (FSR SDK 2.2 on PC); PS5 Pro: PSSR Sharpen + Native AA; Xbox Series X: 4K upscaling in Performance Mode"
    ]}
  ]},
  {ver:"1.01.03",date:"31.03.2026",size:"Hotfix for all platforms, released 31.03.2026 03:05 UTC (boardNo 79). Exactly one bug fix, but a significant one: stuck bosses. Seven platforms are listed individually as covered; here <em>Xbox on PC</em> appears as a separate entry next to Xbox.",features:[
    {cat:"Patch details",items:[
      "Some <b>bosses</b> occasionally stopped moving during combat — fixed."
    ]},
    {cat:"Platforms and source",items:[
      "Seven platforms with the status <em>Patch now available</em>: Steam (PC), Steam (Mac), PlayStation, Xbox, Xbox on PC, Epic Games Store, Mac App Store.",
      "Source: official patch notes version 1.01.03 (hotfix for all platforms), Pearl Abyss, 31.03.2026 03:05 UTC (boardNo 79). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki records and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.01.02",date:"30.03.2026",size:"Steam-only hotfix on the same day as 1.01.01, released 30.03.2026 10:05 UTC (boardNo 78). Two items, both about image quality. No update schedule on the page, because the note only concerns Steam.",features:[
    {cat:"Patch details",items:[
      "The image quality of <b>NVIDIA Ray Reconstruction</b> and <b>DLSS</b> has been partially improved. Pearl Abyss announces it will continue to review and optimize this area.",
      "The image looked <b>blurry</b> in certain environments, and <b>flickering</b> occurred at the transitions between <b>sky and clouds</b> and with <b>smoke effects from chimneys</b> when these effects overlapped with surrounding objects — fixed."
    ]},
    {cat:"Platforms and source",items:[
      "<b>Steam</b> only. The page does not keep an update schedule with platform status.",
      "Source: official patch notes version 1.01.02 (Steam Hotfix), Pearl Abyss, 30.03.2026 10:05 UTC (boardNo 78). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki records and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.01.01",date:"30.03.2026",size:"First hotfix after the first major patch, released 30.03.2026 00:20 UTC (boardNo 77). Eight bug fixes, focused on mounts and on Damiane and Oongka being unable to do, or being shown, things they were not supposed to. At the time of release, Xbox was the only platform still in preparation.",features:[
    {cat:"Patch details",items:[
      "The button for using the <b>amulets of the five new mounts</b> was incorrectly displayed for <b>Damiane and Oongka</b> as well — fixed.",
      "The <b>Black Star</b> did not disappear after death but remained standing in the air — fixed.",
      "The <b>A.T.A.G.</b> was not destroyed even when its health dropped to 0 — fixed.",
      "The UI for selecting a <b>Refinement target</b> became unavailable under certain conditions — fixed.",
      "Holding the button to <b>follow NPCs</b> caused unusual horse movement during some quests — fixed.",
      "Fixed: <b>sprinting on the White Bear</b> could not be used.",
      "Controls stopped responding during the <b>\"Examine\" interaction with the Constellation Helm</b> — fixed.",
      "<b>Refinement of equipment</b> was not possible with <b>Damiane and Oongka</b> — fixed."
    ]},
    {cat:"Platforms and source",items:[
      "Six platforms listed: Steam (PC), Steam (Mac), PlayStation, Epic Games Store and Mac App Store with <em>Patch now available</em>; <b>Xbox</b> was the only one set to <em>Patch is currently being prepared</em>. This is the current state of the German version; the English page lists Xbox on 01.10.2026 with <em>Patch available now</em>.",
      "Source: official patch notes version 1.01.01 (hotfix for all platforms), Pearl Abyss, 30.03.2026 00:20 UTC (boardNo 77). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.01.00",date:"28.03.2026",size:"Published on 28.03.2026 at 18:00 UTC (boardNo 76). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Content",items:[
      "5 new summonable mounts: White Bear, Silvertooth, White Deer, Steinhauer Warthog, Eisstoß Mountain Ibex",
      "New item 'Refinement Token' (Tempering up to tier 4); material chests throughout Pywel",
      "'Make Now' (instant cooking/crafting) and 'Store all selected items' (bulk transfer)",
      "Photo Mode: greater camera distance + FOV slider; bank money loss on interest refresh fixed"
    ]},
    {cat:"Controls & Combat",items:[
      "Sprint selectable via hold/tap; flight: lower Stamina consumption, equipment usable in flight",
      "Inventory interaction reworked (click = select, right-click/double-click = use)",
      "Weak point indicators by element; weapon can be drawn at any time in combat"
    ]},
    {cat:"Quests & UI",items:[
      "Progression blockers fixed: 'New Journey' (German 'Neue Reise') (Prologue), 'Missing Companion' (German 'Vermisster Begleiter') (Ch. 2), 'Dance with the Devil' (Ch. 3)",
      "Minimap can be locked to north; Notifications menu with quest/challenge history (2,000 entries); recipes grouped by type"
    ]},
    {cat:"Hotfixes 1.01.01–1.01.03 (30.–31.03.)",items:[
      "1.01.01: mount amulet, Black Star, A.T.A.G. and tempering UI fixes; sprinting on White Bear enabled",
      "1.01.02 (Steam): DLSS/Ray Reconstruction improvements, flicker fixes at sky/cloud borders",
      "1.01.03: Bosses occasionally stopped in combat — fixed"
    ]}
  ]},
  {ver:"1.00.04",date:"23.03.2026",size:"Note: This version number has <b>two separate patch notes</b> under two board numbers, one per platform. The PlayStation hotfix was released on 23.03.2026 at 07:25 UTC (boardNo 74), the Mac Steam hotfix on 24.03.2026 at 16:51 UTC (boardNo 75). Both carry the same version but address different bugs. Here they are combined into one entry and listed separately by platform.",features:[
    {cat:"PlayStation hotfix (23.03.2026, 07:25 UTC)",items:[
      "[PS5 Pro, PS5] <b>Movement and interactions</b> did not work properly after <b>switching from another character to Kliff</b> — fixed."
    ]},
    {cat:"Steam Mac hotfix (24.03.2026, 16:51 UTC)",items:[
      "[Mac Steam] <b>Crashes</b> occasionally occurred when completing quests, launching the game or quitting it — fixed."
    ]},
    {cat:"Source",items:[
      "Official patch notes version 1.00.04 (PlayStation Hotfix), boardNo 74, and version 1.00.04 (Mac Steam Hotfix), boardNo 75, Pearl Abyss. <span style='color:var(--gdim)'>Addendum of 05.09.2026: This version was missing from the wiki and was researched directly on both official notice pages. A version number carrying two platform-specific notes occurs on the official board only for 1.00.04 (as of 01.10.2026: 47 versions in 48 patch posts); the only related case is 1.00.02, whose notes mention that PlayStation receives the patch in two parts (1.00.01 and 1.00.02).</span>"
    ]}
  ]},
  {ver:"1.00.03",date:"23.03.2026",size:"Published on 23.03.2026 at 01:10 UTC (boardNo 73). The title carries the suffix \"2026/03/25 (Revised: 13:30 UTC)\": per the title, the notes were revised on 25.03.2026 at 13:30 UTC, and individual items carry the markers \"Edited\" and \"Added\" dated 24.03.2026 (03:00 and 11:30 UTC). Per the update schedule, PlayStation followed on 23.03.2026 at 02:15 UTC, Xbox at 08:15 UTC and the Epic Games Store on 25.03.2026 at 13:15 UTC (English version; the German one gives each an hour later, also as \"UTC\").",features:[
    {cat:"Quality of Life",items:[
      "More Abyss Nexuses throughout Pywel (faster fast travel); private storage in Hernand lodgings + camp at Howling Hill",
      "Knowledge can be learned faster (skill observation only needed once); ores/collectibles are discovered automatically nearby; after reading Memory Fragment (German \"Erinnerungsspuren\"), Visione automatically equips the lantern and the memory is played",
      "Tree felling made easier; healing effect of ingredients/food increased; Witch shop with daily reset",
      "Food is automatically registered in Quick Slots when obtained; Knowledge/Notifications moved to the journal"
    ]},
    {cat:"Combat & Balance",items:[
      "Health of some early enemies and individual main quest bosses reduced (clarification of the revised notes: health only); T'rukan, the Ascended: attack and health adjusted (addendum 24.03.); Kearush, the Butcher: some attack patterns adjusted (no stat reduction mentioned); Reed Devil ambush easier",
      "Minigames: QTE difficulty lowered for arm wrestling and for holding on to the ground; firearm and bow competition easier; Duo: NPCs no longer caught each other cheating (fixed)",
      "Block stamina cost reduced; more stun buildup on successful parries; boss weak points visible without prior knowledge"
    ]},
    {cat:"Controls & Technical changes",items:[
      "Menu shortcuts I/K/J/M; better default mouse bindings (Guard/Aim/Dodge); more responsive interaction UI",
      "PS5/Xbox: optional 120 Hz output (HDMI 2.1); Mac crash fixes; PS5 map crash fixed; Xbox offline playability fixed",
      "Carl's healing item prices reduced from 10 to 1 Silver; quest fixes (e.g. 'Reunion', 'Mysterious Pot', 'Turnali's Request')"
    ]},
    {cat:"Hotfix 1.00.04 (23.–24.03.)",items:[
      "PlayStation: interactions partly not executable after character switch to Kliff — fixed",
      "Mac (Steam): crashes on quest completion, game start, and game exit fixed"
    ]}
  ]},
  {ver:"1.00.02",date:"19.03.2026",size:"First patch after release. Released on 19.03.2026 at 22:20 UTC (boardNo 72). Per the update schedule, PlayStation and Epic Games Store followed from 20.03.2026, 01:00 UTC, and Xbox from 21.03.2026, 07:00 UTC (the German version gives 08:00 \"UTC\" for Xbox); the Mac App Store was to follow at a later time according to the page. PlayStation received the patch in two parts (1.00.01 and 1.00.02).",features:[
    {cat:"Stability & Balance",items:[
      "Tutorial quest for the Abyss Gear mechanic added in Chapter 3; various quest progression bugs fixed",
      "QTE difficulty on capture now scales gradually; Bear's instant-kill damage removed",
      "Boss balance adjusted (e.g. Riedteufel); bosses no longer attack during the revive animation",
      "New follow-up attacks: Kliff's Flurry of Blows (finisher), Damiane's greatsword thrust/upward slash, Oongka's dual-wield thrust",
      "Tenebrum fight (Ch. 4): puzzle section no longer has to be repeated after death",
      "'Watch and Learn' improved; skill names/descriptions separated by weapon type",
      "UI, localization, and crash fixes on all platforms"
    ]}
  ]}
];
const MINIGAMES=[
 {icon:"🪩",name:"Pinball",patch:"1.10.00",conf:"high",ort:"Inn at the harbor of Delesyia, right next to the Delesyian Institute",start:"Interact with the pinball machine, 1 Silver per round (repeatable as often as desired)",ablauf:"Classic pinball: L2/LT for the left flipper, R2/RT for the right flipper, L3/W shakes the machine. The higher the score, the more Marni Tokens you get for the Token Exchange next door.",belohnung:"Marni Token → Material Box of Fortune, Abyss Artifact, 2 artifact chests, helmet, 13 furniture pieces, 3 gear crafting recipes"},
 {icon:"🎰",name:"Marni Token Exchange",patch:"1.10.00",conf:"high",ort:"Vendor next to the pinball machine (inn near the Delesyian Institute)",start:"Talk to the vendor once you have Marni Tokens",ablauf:"Not a game of its own, but the exchange shop for Pinball: earned Marni Tokens are redeemed here for items.",belohnung:"Material Box of Fortune, Abyss Artifact, artifact chests, helmet, furniture, crafting recipes (for tokens)"},
 {icon:"🎯",name:"Orb Roll",patch:"1.10.00",conf:"high",ort:"Great Gate of Urd'avah (east tower), Crimson Desert — 4 machines",start:"Free; start with 10 attempts, more through 5 collected dice or perfect levels",ablauf:"50 increasingly difficult levels: charge shot power with Square/X, aim the cannon with L1/R1 and roll the ball past obstacles into the red target zone. Every 10 levels there are rewards via the challenge 'Toys' (subtitle 'A Fragment of Forgotten Childhood'; missions The Beauty of Angles, Lively Bounce, Perfect Design, Ethereal Orbit, The World in an Orb).",belohnung:"Level 10: Twilight Lampshade, Abyss Artifact · Level 20: Large Twilight Floral Carpet · Level 30: Twilight Drop Light, Small Artifact Chest, Box of Fortune · Level 40: Large Moonlit Garden Carpet, Box of Fortune, Golden Apple · Level 50: Large Stone Knotted Carpet, Twilight Starcluster Light, Blueprint: Clanging King, Medium Artifact Chest, Box of Fortune, Golden Apple (per questlog no Abyss Gear)"},
 {icon:"🦾",name:"Claw Machine (Greifautomat)",patch:"1.06.00",conf:"high",ort:"'Laughing Marionette', fairground northwest of the City of Demeniss (tent with 3 machines at the Ferris wheel)",start:"Interact with the machine and pay with Silver",ablauf:"Each prize sits in a cage with one open pentagonal side — the grabber must be lowered exactly through this opening to hook the cage from inside. Prizes rotate daily.",belohnung:"Decorative lamps, chair, special headwear, Abyss Artifacts, Abyss Gear"},
 {icon:"✂️",name:"Schere, Stein, Papier",patch:"Release",conf:"high",ort:"Children in all larger cities (Hernand, Demeniss, Delesyia, Tashkalp, Varnia, Pailune)",start:"Talk to a child and challenge them; then ~23 in-game hours cooldown",ablauf:"Best-of-3 Rock-Paper-Scissors. Wins count toward the Mind Games challenge 'A Silent War' (3 wins on different days/locations).",belohnung:"Random insect per win + relationship points with the faction"},
 {icon:"💪",name:"Armdrücken",patch:"Release",conf:"high",ort:"Hernand Inn (City of Hernand), tavern in Calphade (from Chapter 7), Inn in Pailune (from Chapter 8); without challenge also at the Finhold Netmakers (Delesyia)",start:"Challenge a seated resident at the table",ablauf:"Button mashing plus circle QTE: pressing quickly fills the red bar; during the QTE, wait until the pointer lands on the white segment on the left. Guide tip: graphics preset 'Performance' slows down the QTE pointer. Test of Strength challenges 'Hero's Handshake I–III': 3 wins in a row each, then the champion.",belohnung:"Money; per guide, additionally 1 Abyss Artifact for 'Hero's Handshake III'"},
 {icon:"🃏",name:"Duo (Kartenspiel)",patch:"Release",conf:"high",ort:"Upper floor of Hernand Inn (City of Hernand); larger table in Tommaso (Tashkalp, Crimson Desert; per PowerPyx for 3 players, where catching a cheating opponent throws him off the table) — the Duo NPCs did not appear there until patch 2.03.01. Fextralife additionally lists Beighen, other guides place only Five-Card there",start:"Take a seat at the gambling table; stake 15 Silver (Hernand), in Tommaso 300 Silver per guide",ablauf:"Gambling game in the style of Korean Seotda: 2 cards, the highest combination wins the pot (Check, All-in, Half-/Double-Raise, Call, Fold). Watching the opponent's shuffle motion three times (blue outline) unlocks a cheating ability. Mind Games challenge: 'A Bloom of High Stakes' (per PowerPyx already unlocked by taking part in Duo at any location; the earlier statement 'after Hero's Handshake I' is not confirmed, because in questlog 'Hero's Handshake' belongs to the challenge 'Test of Strength'. Task: win streak ×3 and win once each against 1, 2 and 3 opponents; in questlog the mission follows 'A Silent War'). With the Deceiver's Fedora you can see all opponent hands in Duo and Five-Card (PowerPyx). Source per PowerPyx: mineral vendor on the upper floor of the Tommaso arena (appears after the arena quests, trust 100, 97 Silver); the wiki's armor data, however, lists drop from Noble Punter and Vendor Seratien — contradiction unresolved. No checked source names the Duo NPCs in Tommaso.",belohnung:"Money winnings (pot)"},
 {icon:"🂠",name:"Five-Card (Kartenspiel)",patch:"Release",conf:"high",ort:"Gambling den in Beighen (building with orc doorman), Pailune",start:"Per PowerPyx also playable before completing the Odeck questline 'Executioner of Justice'; only afterwards does the challenge 'Key of Destiny' become available (the questline appears after most other Pailune faction quests, at the same time as the Stjar Clan quests). No checked source names the stake or table size",ablauf:"Duo variant with 5 cards per round and the same betting/cheating mechanics; per the questlog description, three cards form the score and the remaining two decide the winner. PowerPyx assigns the game to the Odeck tribe. Best hand: 'Prime Pair' (red 3 + red 8). Mind Games challenge: 'Key of Destiny' (win streak ×3 and win once each against 1, 2 and 3 opponents).",belohnung:"Money winnings"},
 {icon:"🏹",name:"Shot Contest: Bogen",patch:"Release",conf:"high",ort:"Lionmane Manor, Hernand",start:"Sign up with the organizer, 80 Copper entry fee; playable only as Kliff (PowerPyx)",ablauf:"Shooting contest: the first to hit 10 randomly appearing targets wins. L2 draws and aims, releasing fires.",belohnung:"Prize money (increases with the win streak); Shooting challenge 'Hawkeye' (three wins in a row in one session, then the champion 'Bullseye Robin'; reward money and 1x Destruction I)"},
 {icon:"🔫",name:"Shot Contest: Gewehr",patch:"Release",conf:"high",ort:"City of Hernand, north of Lioncrest Manor (PowerPyx); Fextralife: near Lioncrest Manor",start:"Sign up with the organizer, 1 Silver entry fee; only playable as Damiane (PowerPyx: 'can only be participated in while playing as Damiane'; Fextralife: 'exclusive to the Damiane') — whether Kliff may also take part since patch 1.08.00 (Kliff can use muskets) is not confirmed",ablauf:"Like the bow competition, but with a rifle: hit 10 random targets first.",belohnung:"Prize money; Shooting challenge 'Silver Trigger' (three wins in a row in one session, then the champion 'Wick of the High Noon'; reward money and 1x Insight I)"},
 {icon:"🥊",name:"Unarmed Duel: Boxen",patch:"Release",conf:"high",ort:"Goldenfist Arena, Hernand",start:"Compete in the arena, 30 Copper entry fee",ablauf:"Duel with bare fists only — weapons or illegal attacks result in immediate disqualification. Part of the Duel Challenges.",belohnung:"Arena prize money; Duel Challenge 'Steel Fist' (from Chapter 4; 3 wins in a row, then the champion): money and trophy 'Trophy - Unarmed Duel' (furniture)"},
 {icon:"🔱",name:"Weapon Duel: Speer",patch:"Release",conf:"high",ort:"City of Hernand (per PowerPyx northeast of Lioncrest Manor)",start:"Challenge to a spear duel, 45 Copper entry fee",ablauf:"Duel in which only the spear is allowed; rule violations lead to disqualification.",belohnung:"Duel prize money; Duel Challenge 'Dragon's Fang' (3 wins in a row, then the champion): money and trophy 'Trophy - Spear Duel' (furniture)"},
 {icon:"🤼",name:"Ringkampf",patch:"Release",conf:"high",ort:"Kharonso, Hernand (PowerPyx places the competition at the Scholastone Institute in Hernand)",start:"Compete in the arena, 1 Silver; put away all weapons",ablauf:"Pure grappling competition without strikes — victory is decided solely by holds and throws.",belohnung:"Prize money; Duel Challenge 'Indomitable Will' (3 wins in a row, then the champion): money and trophy 'Trophy - Wrestling Match' (furniture)"},
 {icon:"✋",name:"Handdrücken (Hand Wrestling)",patch:"Release",conf:"medium",ort:"South of the city of Delesyia",start:"Talk to the challenger; entry fee not recorded",ablauf:"Standing test of strength: both players grip hands; the winner is whoever breaks the opponent's balance and brings them to the ground (similar to arm wrestling). Test of Strength challenge: 'Freesword's Grasp' (3 wins in a row, then the champion).",belohnung:"Money; per guide, additionally 1 Abyss Artifact for 'Freesword's Grasp'"},
 {icon:"⚔️",name:"Weapon Duel: Schwert",patch:"Release",conf:"medium",ort:"Arena (Bonepit) in Tommaso, Crimson Desert",start:"Only after the missions 'The Bonepit' and 'Duel with the Emperor' (Quest 'Emperor of the Bonepit'); entry fee not recorded",ablauf:"Swordsmanship Contest with sword and shield, similar to the spear duel. Duel challenge: 'Undying Knight' (3 wins in a row, then the champion).",belohnung:"Money and trophy 'Trophy - Sword Duel' (furniture)"},
 {icon:"🥋",name:"All-Out Duel (Mixed Martial Arts)",patch:"Release",conf:"medium",ort:"Tashkalp (Crimson Desert); mapmaster.io names Tommaso",start:"Compete in the arena, bare fists only; entry fee not recorded",ablauf:"Unarmed duel combining boxing and wrestling (questlog: 'Fistfight Duel - Mixed Martial Arts'). Duel challenge: 'Throne of the War God' (3 wins in a row, then the champion).",belohnung:"Money and trophy 'Trophy - All-Out Duel' (furniture)"},
 {icon:"🏇",name:"Pferderennen",patch:"Release",conf:"medium",ort:"Race track next to Breesmans Pasture near Demeniss",start:"After liberating Demeniss (from Chapter 10), at the organizer by the grandstand",ablauf:"3 rounds against an NPC opponent. Managing the horse's stamina is decisive: alternate sprint phases with short recoveries, hold the inside lane. Linked to Racing challenges such as the 'Darkhooves Grand Prix'.",belohnung:"Racing challenge 'Darkhooves Grand Prix' (win against the champion); per mapmaster.io it grants the 'Riding Attire' (armor that makes taming horses easier) — questlog lists it only as Vendor merchandise at Smaya"},
 {icon:"🎣",name:"Angeln",patch:"Release",conf:"medium",ort:"Almost all bodies of water in Pywel (fishing icon: blue crosshair = possible)",start:"With a fishing rod at the shore, hold L2 and aim",ablauf:"Four phases — Cast, Hook, Fight, Reel: cast and move the lure, set the hook with R2 when a fish bites, hold the rod against the fish's swimming direction until it tires, then reel it in.",belohnung:"Fish for quests, cooking, and rare/legendary catches"},
 {icon:"🎲",name:"Banker's Dice (Würfelspiel)",patch:"2.04.00",conf:"medium",ort:"Demeniss and Delesyia (table or NPC not confirmed)",start:"Join in at the dice table; stake and entry fee could not be determined",ablauf:"Three dice roll in a dimly lit corner: the sum of the three rolls is compared, and whoever gets the highest total wins the entire stake. The game files list the Three Eyes challenge (mission_minigame_ceelo) with the objectives win a round, win 3 rounds in a row, and win once each against 1, 2 and 3 opponents (gaming.tools; checked 21.11.2026).",belohnung:"Not publicly documented: The 2.04.00 patch notes mention neither rules nor prices (thegameswiki, senseos; checked 21.11.2026)."}
];
const ENEMY_IMGS={
 "Wolf":"cd_assets/ql/assets/_sprites/cd_mercenary_portrait_domestic_animal_riding_wolf_1.webp",
 "Bear":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_bear_wild_30048.webp",
 "Boar":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_wild_boar.webp",
 "Deer":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_deer_wild_30031.webp",
 "Highland Cow":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_hamish_wild_32223.webp",
 "White-Striped Longhorn":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_longhorn_wild_32246.webp",
 "Fox":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_fox_wild_30046.webp",
 "Goat":"cd_assets/ql/assets/_sprites/cd_mercenary_portrait_domestic_animal_goat_domestic_30027.webp",
 "Sheep":"cd_assets/ql/assets/_sprites/cd_mercenary_portrait_domestic_animal_sheep_domestic_30026.webp",
 "Cow":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_bull_wild_32217.webp",
 "Rhinoceros":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_rhino.webp",
 "Elephant":"cd_assets/ql/assets/_sprites/cd_portraitimage_riding_elephant_1.webp",
 "Hedgehog":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_hedgehog_wild_30045.webp",
 "Wandershrub":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_naturecreature_rush.webp",
 "Bismuth Oreback Crab":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_bismuth_landspider.webp",
 "Stoneback Crab":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_small_landspider.webp",
 "Harpy":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_harpy.webp",
 "Webbed Spider":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_web_spider.webp",
 "Heloderma Lizard":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_hila_lizard_wild_30122.webp",
 // Waran: questlog-Slug "goanna" (Goanna = Varanide) — Bild-QA 2026-07-06: eindeutig grosser Waran, passt zum Eintrag (nicht die blaue lizard- noch die frilled_lizard-Variante). HTTP-200-verifiziert.
 "Monitor Lizard":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_goanna.webp",
 // Krokodil: HTTP-200-verifiziert, Bild-QA 2026-07-06 (In-Game-Screenshot eines Krokodils).
 "Crocodile":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_crocodile.webp",
 "Ogre":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_ogre.webp",
 // Fraktionen (08.11.2026): Das Spiel selbst zeigt fuer Fraktionen nur ihre Festung/ihr Lager. Statt dieser Ortsbilder
 // stehen hier die Wissensbilder der Anfuehrer bzw. Mitglieder aus den Spieldateien (Zuordnung ueber knowledgeinfo +
 // Spieltexte, z. B. Gazrak = "The leader of the Helms"; Eulen = Mitglieder-Szene aus der Muiquun-Mission, H.A.L.L. = Knowledge_AIMarni).
 "Bleed Bandits":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_walter_bliss.webp",
 "Fundamentalist Goblins":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_sizlektheinsatiable.webp",
 "Wolf Trackers":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_wolfpursuer.webp",
 "Southern Bandits":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_bandit1.webp",
 "Hornsplitter's Guards":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_splithornguard.webp",
 "St. Halssius's House of Healing":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_halsius.webp",
 "Reed Devil Minions":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_reeddevil.webp",
 "The Dancing Catfish Pirates":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_croggthecatfishman.webp",
 "Antumbra Order":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_antumbra_missionary.webp",
 "Bastier's Inquisitors":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_basteer.webp",
 "Crow Brothers":"cd_assets/ql/assets/_sprites/cd_questimage_quest_crowman_boss.webp",
 "Flame Knights":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_tristan.webp",
 "Mistwood Hunters":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_enthunter.webp",
 "Black Bears":"cd_assets/ql/assets/_sprites/cd_questimage_quest_mjordin_boss.webp",
 "Lonely Jackals":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_lonelyjackal.webp",
 "The Wyvernflames":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_balthazarwyrmspeaker.webp",
 "The Helms":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_gazrak.webp",
 "The Faceless":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_mask_liberator_leader.webp",
 "Muiquun Outlaws":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_jarad.webp",
 "Sandfang Marauders":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_gobline_rider_boss.webp",
 "The Goldenscale Bandits":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_durnan.webp",
 "The Dusksongs":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_samuel.webp",
 "Savage Fangs":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_troll_rider.webp",
 // Hostile Machines: questlog hat keinen eigenen Sammel-Sprite; Mechanicus Mk.XII (eine von Marnis Kampfmaschinen) als repraesentatives Konstrukt-Bild (HTTP-200-verifiziert, visuell geprueft 2026-06-18).
 "Hostile Machines":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_mechanicusmk12.webp",
 "Hyena":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_hyena_wild_30043.webp",
 "Lightningwalker":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_lightning_golem.webp",
 "Rustwalker":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_scrap_golem.webp",
 "Hexe Earthen Soldier":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_hexe_potsoldier.webp",
 "The Blinding Arrows":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_bridie_gu.webp",
 "The Twilight Messengers":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_qayar.webp",
 "The Mistcloaked Owls":"cd_assets/ql/assets/_sprites/cd_questimage_mission_muiquunvillage_block_owlsofthemist_subnode.webp",
 "Skull Knight Follower":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_skullkinight_follower.webp",
 "Titan's Minion":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_titan_follower.webp",
 "H.A.L.L.":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_marni.webp",
 // Hauptspiel-Tiere (09.11.2026): Lexikonbilder, KI-Mix 2x
 "Antelope":"cd_assets/bestiarium/antelope.webp",
 "Tree Observer":"cd_assets/bestiarium/tree-observer.webp",
 "Beaver":"cd_assets/bestiarium/beaver.webp",
 "Blue Crab":"cd_assets/bestiarium/blue-crab.webp",
 "Blue Whale":"cd_assets/bestiarium/blue-whale.webp",
 "Buffalo":"cd_assets/bestiarium/buffalo.webp",
 "Chameleon":"cd_assets/bestiarium/chameleon.webp",
 "Badger":"cd_assets/bestiarium/badger.webp",
 "Diamondback Rattlesnake":"cd_assets/bestiarium/diamondback-rattlesnake.webp",
 "Mountain Goat":"cd_assets/bestiarium/mountain-goat.webp",
 "Dimensional Wyvern":"cd_assets/bestiarium/dimensional-wyvern.webp",
 "Genyornis":"cd_assets/bestiarium/genyornis.webp",
 "Thorny Vine":"cd_assets/bestiarium/thorny-vine.webp",
 "Red Squirrel":"cd_assets/bestiarium/red-squirrel.webp",
 "Moose":"cd_assets/bestiarium/moose.webp",
 "Meerkat":"cd_assets/bestiarium/meerkat.webp",
 "Donkey":"cd_assets/bestiarium/donkey.webp",
 "Exploding Bismuth Spider":"cd_assets/bestiarium/exploding-bismuth-spider.webp",
 "Rat":"cd_assets/bestiarium/rat.webp",
 "Gazelle":"cd_assets/bestiarium/gazelle.webp",
 "Poison Frog":"cd_assets/bestiarium/poison-frog.webp",
 "Flying Squirrel":"cd_assets/bestiarium/flying-squirrel.webp",
 "Yellow Garden Spider":"cd_assets/bestiarium/yellow-garden-spider.webp",
 "Golden Silk Spider":"cd_assets/bestiarium/golden-silk-spider.webp",
 "Giant White Bison":"cd_assets/bestiarium/giant-white-bison.webp",
 "Green Sea Turtle":"cd_assets/bestiarium/green-sea-turtle.webp",
 "Armadillo":"cd_assets/bestiarium/armadillo.webp",
 "Collared Peccary":"cd_assets/bestiarium/collared-peccary.webp",
 "Rattlesnake":"cd_assets/bestiarium/rattlesnake.webp",
 "Cobra":"cd_assets/bestiarium/cobra.webp",
 "Coyote":"cd_assets/bestiarium/coyote.webp",
 "Frilled-Neck Lizard":"cd_assets/bestiarium/frilled-neck-lizard.webp",
 "Jarback Crab":"cd_assets/bestiarium/jarback-crab.webp",
 "Toad":"cd_assets/bestiarium/toad.webp",
 "Red-Footed Tortoise":"cd_assets/bestiarium/red-footed-tortoise.webp",
 "Longlocked Bison":"cd_assets/bestiarium/longlocked-bison.webp",
 "Fer-de-Lance":"cd_assets/bestiarium/fer-de-lance.webp",
 "Red River Hog":"cd_assets/bestiarium/red-river-hog.webp",
 "Leopard":"cd_assets/bestiarium/leopard.webp",
 "Lion":"cd_assets/bestiarium/lion.webp",
 "Northern Copperhead Viper":"cd_assets/bestiarium/northern-copperhead-viper.webp",
 "Olive Ridley Sea Turtle":"cd_assets/bestiarium/olive-ridley-sea-turtle.webp",
 "Burrowing Salamander":"cd_assets/bestiarium/burrowing-salamander.webp",
 "Leopard Tortoise":"cd_assets/bestiarium/leopard-tortoise.webp",
 "Phoenix":"cd_assets/bestiarium/phoenix.webp",
 "Puma":"cd_assets/bestiarium/puma.webp",
 "Vine Deer":"cd_assets/bestiarium/vine-deer.webp",
 "Rainbow Boa":"cd_assets/bestiarium/rainbow-boa.webp",
 "Roe Deer":"cd_assets/bestiarium/roe-deer.webp",
 "Reindeer":"cd_assets/bestiarium/reindeer.webp",
 "Giant Deer":"cd_assets/bestiarium/giant-deer.webp",
 "Giant Crocodile":"cd_assets/bestiarium/giant-crocodile.webp",
 "Rosehorn Deer":"cd_assets/bestiarium/rosehorn-deer.webp",
 "Red Panda":"cd_assets/bestiarium/red-panda.webp",
 "Red-Feathered Raptor":"cd_assets/bestiarium/red-feathered-raptor.webp",
 "Red-Tailed Boa":"cd_assets/bestiarium/red-tailed-boa.webp",
 "Sandwalk Camel":"cd_assets/bestiarium/sandwalk-camel.webp",
 "Shadow Harpy":"cd_assets/bestiarium/shadow-harpy.webp",
 "Turtle":"cd_assets/bestiarium/turtle.webp",
 "Platypus":"cd_assets/bestiarium/platypus.webp",
 "Snapping Turtle":"cd_assets/bestiarium/snapping-turtle.webp",
 "Snail":"cd_assets/bestiarium/snail.webp",
 "Snowfield Reindeer":"cd_assets/bestiarium/snowfield-reindeer.webp",
 "Snowfield Fox":"cd_assets/bestiarium/snowfield-fox.webp",
 "Snowfield Rabbit":"cd_assets/bestiarium/snowfield-rabbit.webp",
 "Snowfield Weasel":"cd_assets/bestiarium/snowfield-weasel.webp",
 "Black Lion":"cd_assets/bestiarium/black-lion.webp",
 "Black-Tailed Rattlesnake":"cd_assets/bestiarium/black-tailed-rattlesnake.webp",
 "Hexe Brimstoneback Crab":"cd_assets/bestiarium/hexe-brimstoneback-crab.webp",
 "Silver Fang":"cd_assets/bestiarium/silver-fang.webp",
 "Scorpion":"cd_assets/bestiarium/scorpion.webp",
 "Sunglow Boa":"cd_assets/bestiarium/sunglow-boa.webp",
 "Spider":"cd_assets/bestiarium/spider.webp",
 "Porcupine":"cd_assets/bestiarium/porcupine.webp",
 "Ibex":"cd_assets/bestiarium/ibex.webp",
 "Sulcata Tortoise":"cd_assets/bestiarium/sulcata-tortoise.webp",
 "Skunk":"cd_assets/bestiarium/skunk.webp",
 "Freshwater Crab":"cd_assets/bestiarium/freshwater-crab.webp",
 "Tiger":"cd_assets/bestiarium/tiger.webp",
 "Clawed Bear":"cd_assets/bestiarium/clawed-bear.webp",
 "Two-Humped Camel":"cd_assets/bestiarium/two-humped-camel.webp",
 "Loggerhead Sea Turtle":"cd_assets/bestiarium/loggerhead-sea-turtle.webp",
 "Timber Rattlesnake":"cd_assets/bestiarium/timber-rattlesnake.webp",
 "Forest Rabbit":"cd_assets/bestiarium/forest-rabbit.webp",
 "Feathered Weasel":"cd_assets/bestiarium/feathered-weasel.webp",
 "Elk":"cd_assets/bestiarium/elk.webp",
 "Warthog":"cd_assets/bestiarium/warthog.webp",
 "Raccoon":"cd_assets/bestiarium/raccoon.webp",
 "Water Deer":"cd_assets/bestiarium/water-deer.webp",
 "White Elk":"cd_assets/bestiarium/white-elk.webp",
 "White Bear":"cd_assets/bestiarium/white-bear.webp",
 "White Bison":"cd_assets/bestiarium/white-bison.webp",
 "White Moose":"cd_assets/bestiarium/white-moose.webp",
 "Snowwhite Deer":"cd_assets/bestiarium/snowwhite-deer.webp",
 "White Lion":"cd_assets/bestiarium/white-lion.webp",
 "White-Scaled Crocodile":"cd_assets/bestiarium/white-scaled-crocodile.webp",
 "Weasel":"cd_assets/bestiarium/weasel.webp",
 "Meadow Copperhead Viper":"cd_assets/bestiarium/meadow-copperhead-viper.webp",
 "Swift Wolf":"cd_assets/bestiarium/swift-wolf.webp",
 "Wombat":"cd_assets/bestiarium/wombat.webp",
 "Desert Fox":"cd_assets/bestiarium/desert-fox.webp",
 "Desert Rabbit":"cd_assets/bestiarium/desert-rabbit.webp",
 "Desert Cat":"cd_assets/bestiarium/desert-cat.webp",
 "Desert Snake":"cd_assets/bestiarium/desert-snake.webp",
 "Desert Porcupine":"cd_assets/bestiarium/desert-porcupine.webp",
 // Nachtrag 09.11.2026: Spielbilder mit abweichendem Dateinamen (Lexikon, Maulwurf und Spinnenläufer aus Item-Icons), KI-Mix 2x
 "Muskrat":"cd_assets/bestiarium/muskrat.webp",
 "Bison":"cd_assets/bestiarium/bison.webp",
 "Chipmunk":"cd_assets/bestiarium/chipmunk.webp",
 "Pronghorn":"cd_assets/bestiarium/pronghorn.webp",
 "Camel":"cd_assets/bestiarium/camel.webp",
 "Iguana":"cd_assets/bestiarium/iguana.webp",
 "Mole":"cd_assets/bestiarium/mole.webp",
 "Hippopotamus":"cd_assets/bestiarium/hippopotamus.webp",
 "Opossum":"cd_assets/bestiarium/opossum.webp",
 "Snowfield Chipmunk":"cd_assets/bestiarium/snowfield-chipmunk.webp",
 "Goanna":"cd_assets/bestiarium/goanna.webp",
 "White Tiger":"cd_assets/bestiarium/white-tiger.webp",
 "Centipede":"cd_assets/bestiarium/centipede.webp",
 "House Centipede":"cd_assets/bestiarium/house-centipede.webp",
 "Acid Spider":"cd_assets/bestiarium/acid-spider.webp",
 // DLC-Meereskreaturen (09.11.2026): Lexikonbilder aus den Spieldateien (knowledgeimage, eigener PAZ-Leser)
 "Giant Hydrothermal Salamander":"cd_assets/dlc/kreaturen/giant-hydrothermal-salamander.webp",
 "Hydrothermal Salamander":"cd_assets/dlc/kreaturen/hydrothermal-salamander.webp",
 "Giant Manta Ray":"cd_assets/dlc/kreaturen/giant-manta-ray.webp",
 "Angel Shark":"cd_assets/dlc/kreaturen/angel-shark.webp",
 "Hammerhead Shark":"cd_assets/dlc/kreaturen/hammerhead-shark.webp",
 "Eagle Ray":"cd_assets/dlc/kreaturen/eagle-ray.webp",
 "Megalodon":"cd_assets/dlc/kreaturen/megalodon.webp",
 "Sea Serpent":"cd_assets/dlc/boss-sea-serpent.webp",
 "Siren":"cd_assets/dlc/kreaturen/siren.webp",
 "Jellyfish":"cd_assets/dlc/kreaturen/jellyfish.webp",
 "Electric Jellyfish":"cd_assets/dlc/kreaturen/electric-jellyfish.webp",
 "Venomous Jellyfish":"cd_assets/dlc/kreaturen/venomous-jellyfish.webp",
 "Giant Jellyfish":"cd_assets/dlc/kreaturen/giant-jellyfish.webp",
 "Giant Electric Jellyfish":"cd_assets/dlc/kreaturen/giant-electric-jellyfish.webp",
 "Giant Venomous Jellyfish":"cd_assets/dlc/kreaturen/giant-venomous-jellyfish.webp",
 "King Crab":"cd_assets/dlc/kreaturen/king-crab.webp",
 "Snow Crab":"cd_assets/dlc/kreaturen/snow-crab.webp",
 "Coralback Crab":"cd_assets/dlc/kreaturen/coralback-crab.webp",
 "Pearl Moss Crocodile":"cd_assets/dlc/kreaturen/pearl-moss-crocodile.webp",
 "Hydrothermal Turtle":"cd_assets/dlc/kreaturen/hydrothermal-turtle.webp",
 "Pearl Octopus":"cd_assets/dlc/kreaturen/hydrothermal-octopus.webp",
 "Scaly-Foot Snail":"cd_assets/dlc/kreaturen/scaly-foot-snail.webp",
 "Spotted Seal":"cd_assets/dlc/kreaturen/spotted-seal.webp"
};
const ENEMIES={
 wild:[
  {name:"Wolf",de:"Wolf",region:"Westliches Pywel",drops:"Small Bone, Long Fur, Hearty Meat, Fang",note:"Pack hunter with high stamina and intelligence — tests prey for weaknesses first, then attacks in coordination. Used as a mount by the Sandfang Marauders."},
  {name:"Bear",de:"Bear",region:"Ganz Pywel außer Crimson Desert",drops:"Large Bone, Thick Hide, Tough Meat, Fang; rare: Honey, Bear's Gallbladder, Boss Bear Hat, Bear Hide Cloak",tipp:"Fights back hard when farmed — bring provisions. Can be ridden, but not permanently tamed.",note:"Apex predator at the top of Pywel's food chain — despite its cute looks, it dominates the ecosystem."},
  {name:"Boar",de:"Boar",region:"Ganz Pywel außer Crimson Desert",drops:"Small Bone, Long Fur, Hearty Meat, Fang",note:"Boar with long, curved tusks for contests of strength against rivals. The Savage Fangs ride boars as mounts."},
  {name:"Deer",de:"Deer",region:"Ganz Pywel außer Crimson Desert",drops:"Small Bone, Short Fur, Hearty Meat, Long Horn",note:"Non-aggressive herd animal and popular hunting target — males carry multi-pointed antlers."},
  {name:"Fox",de:"Fox",region:"Südliches Pywel",drops:"Small Bone, Thin Fur, Lean Meat",note:"Adaptable predator near settlements (steals livestock); rarely falls into traps thanks to its cunning. Variants: Snowfield Fox, Desert Fox."},
  {name:"Goat",de:"Goat",region:"Ganz Pywel",drops:"Small Bone, Short Fur, Hearty Meat, Short Horn",note:"Survivor in harsh environments — provides milk, meat, wool and leather."},
  {name:"Sheep",de:"Sheep",region:"Ganz Pywel",drops:"Small Bone, Short Fur, Hearty Meat, Short Horn, Wool",note:"Main livestock of Pywel's inhabitants — only wild animal source of Fleece (Skinning)."},
  {name:"Cow",de:"Cow",region:"Ganz Pywel",drops:"Large Bone, Short Fur, Tender Meat, Short Horn",note:"Most common livestock — muscular draft and work animal with distinctive horns."},
  {name:"Highland Cow",de:"Highland Cow",region:"Pailune, Hernand",drops:"Large Bone, Short Fur, Tender Meat, Short Horn",note:"Cattle breed with long forelocks; the dense, wavy coat protects against cold. Gentle despite its long horns and therefore a popular farm animal. Has its own Knowledge entry; not a registrable mount."},
  {name:"White-Striped Longhorn",de:"White-Striped Longhorn",region:"Pailune",drops:"Large Bone, Short Fur, Tender Meat, Short Horn",note:"Bovine with conspicuously curved horns and bright white stripes in its coat; fends off predators with horn thrusts. Has its own Knowledge entry; not a registrable mount."},
  {name:"Rhinoceros",de:"Rhinoceros",region:"Crimson Desert",drops:"Large Bone, Thick Hide, Tough Meat, Ivory",note:"Loner with armor-like skin but a sensitive temperament — protects itself from the sun with mud. Ivory source."},
  {name:"Elephant",de:"Elephant",region:"Demeniss (Wildlife Park)",drops:"Large Bone, Thick Hide, Tough Meat, Ivory",note:"Gentle, highly intelligent large animal from a distant land — remembers places and recognizes people."},
  {name:"Hedgehog",de:"Hedgehog",region:"Hernand",drops:"Small Bone, Thin Fur, Lean Meat",tipp:"Per the item description, only the Hedgehog can see Golden Apples: look at the ground instead of the trees — if a light shimmers on a Hedgehog's back, follow it. Per guides, such Hedgehogs visibly carry the Golden Apple on their back (per one guide among others at Grey Rock Dock on the road and river banks, mostly 16–19 in-game time; Fextralife names only Hernand for all variants, without fixed locations): shoot the Hedgehog with an arrow, then steal the fallen apple while wearing the mask. Golden Apple is an ingredient of the Gold Bar recipe in the Witch's Workshop (1 Golden Apple + 3 Gold Ore).",note:"Small, but well protected by dense spines; when it feeds constantly, fruit sticks to its spines — hence six appearances: normal as well as Apple, Mushroom, Grape, Orange and Golden Apple (Fextralife; questlog lists six Hedgehog records, but without variant names)."},
  {name:"Hyena",de:"Hyena",region:"Crimson Desert (u.a. Hyena Den)",drops:"Small Bone, Long Fur, Hearty Meat, Fang",note:"Cruel predator that rules the desert — often mistaken for a pure scavenger, but hunts for itself far more often; the female is larger and more aggressive and leads the pack. The pack around Skevald the Carrion King (boss) terrorizes the residents of Tommaso; the Helms use Hyenas as battle animals (Helms Hyena)."}
,
 // Hauptspiel-Abgleich 09.11.2026: Tiere mit Lexikoneintrag, die hier fehlten; Notizen in eigenen Worten nach den Lexikontexten, Drops ohne Datensatz.
  {name:"Antelope",de:"Antelope",region:"Crimson Desert (Wüste), Demeniss",drops:"—",note:"Deer species of the dry steppes with such sharp eyesight that it spots moving stones from afar and reacts immediately to danger. White animals are sometimes born. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Beaver",de:"Beaver",region:"Fundort nicht erfasst",drops:"—",note:"Lives on land and in water alike. Its incisors never stop growing, so it gnaws through wood with ease. Its lodges serve other animals as shelter and are said to clean the water. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Muskrat",de:"Muskrat",region:"Fundort nicht erfasst",drops:"—",note:"Rat-like animal with a strong body odor that builds its nests underwater. Its curiosity drives it toward adventures rather than into the nest. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Bison",de:"Bison",region:"Crimson Desert (Wüste)",drops:"—",note:"Bovine that roams the desert in herds, with a huge head, a round shoulder hump and coarse, dense fur. It apparently adjusts its herd size to the season. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Blue Whale",de:"Blue Whale",region:"Fundort nicht erfasst",drops:"—",note:"One of the largest inhabitants of Pywel with a long, streamlined body and bluish-gray skin. Despite its size, it glides gracefully through the water; according to a legend, it understands human language. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Buffalo",de:"Buffalo",region:"Delesyia",drops:"—",note:"Strong, muscular bovine for hot climates and wetlands. It pulls heavy loads and plows fields, so it is used in many ways in farming and daily life. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Chameleon",de:"Chameleon",region:"Fundort nicht erfasst",drops:"—",note:"Lizard that blends into its surroundings. It looks like an ordinary green reptile at first, but has independently moving eyes and can change its skin color. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Badger",de:"Badger",region:"Südliches Pywel",fundort:"Southern Pywel.",drops:"—",note:"Sturdy badger with short legs and black-and-white stripes. It digs widely branching burrows that are inhabited for generations. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Diamondback Rattlesnake",de:"Diamondback Rattlesnake",region:"Fundort nicht erfasst",drops:"—",note:"Largest rattlesnake, which keeps growing with every shedding of its skin. According to a legend, its rattle holds the souls of the victims it has killed. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Mountain Goat",de:"Mountain Goat",region:"Ganz Pywel außer Crimson Desert (Wüste)",drops:"—",note:"Sheep species of barren mountains. The males protect the herd with large, curved horns. Despite the name, it is a species of its own, neither Sheep nor goat. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Genyornis",de:"Genyornis",fundort:"th.gl spawn points, among others x −15868 / z −2786 (17 points, centroid x ≈ −15,800 / z ≈ −3,000).",drops:"—",note:"Massive bird with a broad body, strong legs and a thick, curved beak for hard stalks and fruit. Mostly leisurely, but strikes in a flash as soon as it sees prey. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Red Squirrel",de:"Red Squirrel",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Taciturn forest animal with glossy fur and a bushy tail that lives mostly in trees. It prefers to eat food right away instead of storing it, and is said to swim well. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Moose",de:"Moose",region:"Pailune, Hernand",drops:"—",note:"Deer of the rough, snowy mountains with mighty antlers and hard hooves, whose weak point is the nose. Clever predators aim for it deliberately. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Chipmunk",de:"Chipmunk",region:"Pailune",drops:"—",note:"Lively forest animal that carries many seeds in its stretchable cheeks and buries them in the ground because it cannot eat them all at once. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Meerkat",de:"Meerkat",fundort:"th.gl single spawn x 223 / z −9861.",drops:"—",note:"Scouts out enemies: it lives in burrows it digs itself and rears up on its hind legs at the entrance. The group forages together and keeps watch for predators. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Donkey",de:"Donkey",region:"Ganz Pywel außer Delesyia",drops:"—",note:"Quiet, reliable workhorse, similar to a short-legged horse but with more endurance. It is adaptable, copes well in mountains and deserts, and often carries heavy loads. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Rat",de:"Rat",region:"Hernand",drops:"—",note:"Clever little animal with a surprisingly cute appearance that lives alongside humans in the shadows. Mostly found in narrow, damp places such as the sewers. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Pronghorn",de:"Pronghorn",region:"Crimson Desert (Wüste)",drops:"—",note:"Deer species that escapes predators at high speed. When an animal senses danger, it raises the white hairs of its tail, the herd copies this, and so warns the whole group. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Gazelle",de:"Gazelle",region:"Crimson Desert (Wüste)",drops:"—",note:"Slender, long-legged desert deer species with striking horns. It meets its fluid needs on very little grass and is often mistaken for the antelope. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Poison Frog",de:"Poison Frog",region:"Fundort nicht erfasst",drops:"—",note:"Amphibian with strikingly bright colors that warn of its strong toxicity. Despite its small size the poison is deadly, so few enemies hunt it. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Flying Squirrel",de:"Flying Squirrel",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Glides between trees through the forest by spreading the flight membranes under its armpits. The long tail helps with steering and balancing in flight. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Giant White Bison",de:"Giant White Bison",region:"Pailune",fundort:"Pailune, Silver Wolf Mountain (snow-covered summit area above the P of Pailune, Snowgrass Hearth on the map).",drops:"—",note:"Legendary hunting animal: a bison with almost sacred-looking white fur, said to be the child of snow and wind. Its ground-up horn is said to cure any illness. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Green Sea Turtle",de:"Green Sea Turtle",region:"Lebensraum: Meer (laut Spieltext)",drops:"—",note:"Sea Turtle of warm waters with flipper-like legs that move like wings and a streamlined shell. It reads ocean currents and glides along peacefully. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Armadillo",de:"Armadillo",fundort:"th.gl single spawn x 257 / z −9876.",drops:"—",note:"Armored animal. Its shell does not withstand human weapons, but protects well against natural enemies. When in danger, it rolls into a closed ball. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Collared Peccary",de:"Collared Peccary",fundort:"th.gl spawn points, among others x 203 / z −4004 and x 2617 / z −3797 (152 points).",drops:"—",note:"Sociable, pig-like herd animal, named after its shawl-like markings. Very social, rarely seen without its herd. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Camel",de:"Camel",region:"Crimson Desert (Wüste)",drops:"—",note:"Animal with distinctive humps in which nutrient-rich fat is stored for dry environments. Closable nostrils and long eyelashes protect against sand in the desert. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Rattlesnake",de:"Rattlesnake",region:"Fundort nicht erfasst",drops:"—",note:"Snake that makes a distinctive warning sound with its tail. Thanks to excellent camouflage, it is especially strong in ambush. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Cobra",de:"Cobra",region:"Fundort nicht erfasst",drops:"—",note:"Snake with a crown-like crest and good sight and sense of smell. When threatened, it rises up and spreads the flat crest on its neck. It mainly hunts other snakes. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Coyote",de:"Coyote",region:"Pailune",drops:"—",note:"Slender, agile hunter with a bushy tail and fur whose color varies with the environment. It stalks its prey unnoticed and is considered clever and adaptable. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Frilled-Neck Lizard",de:"Frilled-Neck Lizard",fundort:"th.gl spawn points, among others x −13299 / z −3610 and x −12920 / z −3499 (8 points, centroid x ≈ −13,300 / z ≈ −3,500).",drops:"—",note:"Lizard with a striking neck frill. When threatened, it raises the frill, opens its mouth wide to look bigger, and flees on two legs. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Toad",de:"Toad",fundort:"th.gl spawn points x −3680 / z −10912 and x −3767 / z −10743.",drops:"—",note:"Land-loving amphibian, frog-like but bulkier and duller in color. It hops sluggishly and inflates itself to release poison through its skin and ward off enemies. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Red-Footed Tortoise",de:"Red-Footed Tortoise",region:"Delesyia",drops:"—",note:"Conspicuously colored tortoise with red or orange patterns on its legs and head. Omnivore with a preference for sweet fruit. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Longlocked Bison",de:"Longlocked Bison",region:"Pailune",drops:"—",note:"Bovine of the snowy plains with fur so long and dense that it survives harsh winters. The fur keeps it warm and lets snow slide off. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Fer-de-Lance",de:"Fer-de-Lance",region:"Fundort nicht erfasst",drops:"—",note:"Snake with an intricate, spotted pattern. It nests near human settlements, is aggressive and kills small prey in a flash, so caution is advised. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Red River Hog",de:"Red River Hog",region:"Crimson Desert",fundort:"Crimson Desert (Red Desert).",drops:"—",note:"Legendary hunting animal: a boar regarded as a harbinger of doom. It charges enemies so fast that it hurls them away. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Iguana",de:"Iguana",region:"Crimson Desert (Wüste), Hernand",drops:"—",note:"Shy, colorful lizard with a long tail that climbs branches and rocks well. When in danger, it drops its tail and flees. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Leopard",de:"Leopard",region:"Demeniss (Tierpark)",drops:"—",note:"Deadly predator with a magnificent fur pattern, an excellent climber and mostly a loner. It is said to come from a distant, unknown land. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Lion",de:"Lion",region:"Demeniss (Tierpark)",drops:"—",note:"Powerful predator past its prime. It crushes bones whole. It once ruled the plains, but humans have nearly wiped it out. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Mole",de:"Mole",region:"Fundort nicht erfasst",drops:"—",note:"Digs freely through the underground with shovel-like forepaws. Despite weak eyes, it tracks down prey by smell. Its tunnels aerate the soil. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Hippopotamus",de:"Hippopotamus",region:"Demeniss (Tierpark)",drops:"—",note:"Bulky animal, surprisingly agile in water, resembling a pig in appearance but much more aggressive. It spends most of its time in water and is said to come from a distant, unknown land. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Northern Copperhead Viper",de:"Northern Copperhead Viper",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Venomous snake that kills silently. Its banding camouflages it among foliage and rubble on the forest floor. The venom is comparatively weak, but the bite is still very painful. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Olive Ridley Sea Turtle",de:"Olive Ridley Sea Turtle",region:"Lebensraum: Meer (laut Spieltext)",drops:"—",note:"Turtle with an olive-colored shell that camouflages it in vegetation and shadows underwater. Despite its small, flat body, it dives into deep, dark waters and swims tirelessly. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Burrowing Salamander",de:"Burrowing Salamander",region:"Delesyia (an Regentagen überall)",drops:"—",note:"Amphibian that mostly lives underground, digs through the soil with strong legs and finds prey by touch and smell. It breathes through its moist skin, so its burrow is damp. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Opossum",de:"Opossum",region:"Fundort nicht erfasst",drops:"—",note:"Looks threatening with its long snout and sharp teeth, but is shy and never attacks on its own. When faced with sudden danger, it plays dead. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Leopard Tortoise",de:"Leopard Tortoise",region:"Fundort nicht erfasst",drops:"—",note:"Tortoise with a black-spotted shell reminiscent of leopard fur. It eats only plants and is so gentle that it does not even defend itself against attacks. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Phoenix",de:"Phoenix",region:"Crimson Desert",fundort:"Crimson Desert (Red Desert), flying in the sky.",drops:"—",note:"Legendary hunting animal: a golden bird that, according to legend, never dies for good and shines like the sun when it spreads its wings. Its appearance is said to be a sign of the approaching end of the world. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Puma",de:"Puma",region:"Fundort nicht erfasst",drops:"—",note:"Wild beast that sneaks up on prey and overpowers it with strength. With a flexible body and strong hind legs, it jumps extremely high. A solitary animal that defends a large territory. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Vine Deer",de:"Vine Deer",region:"Demeniss",fundort:"Demeniss: Bowsprit Cape near Southern Eldertree; the Vine Deer moves with the deer herd roaming there.",drops:"—",note:"Legendary hunting animal: a deer said to control the passage of time. The flowers on its antlers change with the seasons as a symbol of the cycle of nature. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Rainbow Boa",de:"Rainbow Boa",region:"Fundort nicht erfasst",drops:"—",note:"Especially magnificent boa whose scales shimmer in rainbow colors in the light because the light is refracted by tiny structures. Like other boas, it is aggressive. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Roe Deer",de:"Roe Deer",region:"Südliches Pywel",fundort:"Southern Pywel (game text: \"Inhabits southern Pywel\").",drops:"—",note:"Deer species with small antlers, even on the males, and small herds. Despite good senses and agility, the curious animal often runs in front of wagons. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Reindeer",de:"Reindeer",region:"Pailune, Hernand",drops:"—",note:"Important livestock animal of cold regions with strikingly beautiful antlers. It provides meat, leather and milk and, when tamed, helps transport people and loads. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Giant Deer",de:"Giant Deer",region:"Kharonso",drops:"—",note:"Massive deer with far larger antlers than other species. Visible from afar, it is overwhelming up close because of its stature. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Giant Crocodile",de:"Giant Crocodile",region:"Crimson Desert (Wüste), Demeniss",drops:"—",note:"Predator and ruler of the wetlands with a mane from back to tail that resembles a sail. Extremely aggressive, it attacks animals and humans even when not hungry. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Rosehorn Deer",de:"Rosehorn Deer",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Gentle forest deer with mighty, pointed antlers. It jumps over high walls, is sure-footed and enduring on mountain paths, and is therefore a very useful mount. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Red Panda",de:"Red Panda",region:"Fundort nicht erfasst",drops:"—",note:"Reddish animal with white facial markings that wraps itself in its thick, ringed tail like a blanket to sleep. This keeps its body warm in the cold. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Red-Tailed Boa",de:"Red-Tailed Boa",region:"Fundort nicht erfasst",drops:"—",note:"The strongest boa. It wraps around the prey's chest and tightens with every exhale until, after two to three repetitions, no air remains. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Sandwalk Camel",de:"Sandwalk Camel",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Adapted to extreme desert heat. The single hump stores fat for a long time without water and food, and the broad hooves prevent sinking into soft dune sand. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Turtle",de:"Turtle",region:"Demeniss, Delesyia",drops:"—",note:"Reptile with a hard bony shell that protects like armor. Depending on the species, the diet ranges from purely plant-based to omnivorous. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Platypus",de:"Platypus",region:"Fundort nicht erfasst",drops:"—",note:"Strange animal with a flat duck bill, webbed feet and a broad tail that propels it in the water. It lays eggs and yet gives milk. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Snapping Turtle",de:"Snapping Turtle",region:"Delesyia",drops:"—",note:"Large, aggressive freshwater turtle with strong jaws, a pointed shell and a worm-like tongue organ that lures fish. Omnivore feeding on aquatic plants, fish and invertebrates. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Snail",de:"Snail",fundort:"Worldwide in Pywel: th.gl lists 417 locations across the whole map; the game text names no single region.",drops:"—",note:"Calm animal with a hard, spiral-shaped shell that protects it from impacts and drying out. It moves slowly on a slimy foot and eats foliage, stems and fruit. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Snowfield Reindeer",de:"Snowfield Reindeer",region:"Pailune, Hernand",drops:"—",note:"Reindeer with white hide that otherwise barely differs from normal reindeer. Its nose warms the air it breathes in before the cold reaches its lungs, so it survives even harsher frost. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Snowfield Fox",de:"Snowfield Fox",region:"Lebensraum: Schneefelder (laut Spieltext)",drops:"—",note:"White Fox of the ice regions, almost invisible in the snow and hunts without a sound. Its dense winter fur lets it survive even the harshest cold. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Snowfield Rabbit",de:"Snowfield Rabbit",region:"Pailune",drops:"—",note:"Rabbit species of cold regions. Large, densely furred hind paws help in the snow and keep it warm. It jumps high and is fast enough to escape predators. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Snowfield Chipmunk",de:"Snowfield Chipmunk",region:"Lebensraum: Schneefelder (laut Spieltext)",drops:"—",note:"Ground squirrel that roams through snowy forests. It hibernates for a long time, lowering its body temperature to nearly freezing, and eats seeds, berries and small plants. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Snowfield Weasel",de:"Snowfield Weasel",region:"Lebensraum: Schneefelder (laut Spieltext)",drops:"—",note:"Weasel of cold regions with white fur as snow camouflage. Nimble in snow and dense undergrowth, a skilled hunter despite its small size. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Black Lion",de:"Black Lion",region:"Demeniss",fundort:"Northern Demeniss, along the Crimson Wall (THE CRIMSON WALL); the location is marked directly by the quest \"Dark Catastrophy\".",drops:"—",note:"Legendary hunting animal: a midnight-black lion with glowing red eyes, said to be a punishment for hunters. It is said to appear and vanish like a ghost. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Black-Tailed Rattlesnake",de:"Black-Tailed Rattlesnake",region:"Fundort nicht erfasst",drops:"—",note:"Most venomous rattlesnake, recognizable by its deep black tail. Its venom kills large animals such as humans, yet it rarely attacks humans. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Silver Fang",de:"Silver Fang",region:"Hernand",fundort:"Hernand, Howling Hollow; the wolf appears there in the cave area with the elite icon, together with other wolves.",drops:"—",note:"Legendary hunting animal: a wolf said to kill intruders in the forest and glowing a pale, ominous light. Its victims are said to turn into poisonous plants in front of its den. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Sunglow Boa",de:"Sunglow Boa",region:"Fundort nicht erfasst",drops:"—",note:"Most radiant boa with almost dazzling colors and patterns. Bright yellow and orange without dark tones give it a light, vivid appearance. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Porcupine",de:"Porcupine",region:"Crimson Desert (Wüste)",drops:"—",note:"Defends itself offensively: when threatened, it strikes back with its spines in a flash, which is dangerous even to predators. Despite its aggressive nature, it rarely attacks humans. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Ibex",de:"Ibex",region:"Pailune",drops:"—",note:"Noble mountain goat with long, curved, ridged horns. Strong legs and firm hooves let it climb steep cliffs and frozen rock with ease. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Sulcata Tortoise",de:"Sulcata Tortoise",region:"Crimson Desert (Wüste)",drops:"—",note:"One of the largest land tortoises, at home in dry, scorching hot regions. Strong spikes on the forelegs help with digging, and it endures extreme drought for a long time. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Skunk",de:"Skunk",region:"Fundort nicht erfasst",drops:"—",note:"Striking black-and-white animal that should not be underestimated. Its teeth and claws are not very sharp, but its strong stench when in danger keeps even predators away before it flees. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Tiger",de:"Tiger",region:"Crimson Desert (Wüste)",drops:"—",note:"Merciless jungle predator with black stripes on golden fur as camouflage in the thicket and explosive power. It is said to have come across the sea from the far east to Pywel. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Clawed Bear",de:"Clawed Bear",region:"Pailune",fundort:"Pailune; there a mount of the Black Bear soldiers (Black Bear), mostly in forts and camps among their garrison.",drops:"—",note:"Huge, immensely strong Bear with deep black, coarse fur that even deflects weapons. It charges forward quickly even with a rider, and its paws make shields useless. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Two-Humped Camel",de:"Two-Humped Camel",region:"Crimson Desert (Wüste)",drops:"—",note:"Camel with two humps and great stamina that covers long distances even under heavy loads. The humps shrink when supplies run out and fill up again as it eats. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Loggerhead Sea Turtle",de:"Loggerhead Sea Turtle",region:"Demeniss",fundort:"Demeniss and Delesyia (game text: \"Inhabits Demeniss and Delesyia\").",drops:"—",note:"Sea Turtle with a powerful jaw that crushes crabs and mollusks. To lay eggs, the females find their way back to their home beach thanks to a strong sense of direction. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Timber Rattlesnake",de:"Timber Rattlesnake",region:"Fundort nicht erfasst",drops:"—",note:"The most reserved rattlesnake, yellow-brown with dark crossbands and therefore barely visible. Per the game text, it is easy to step on by accident. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Forest Rabbit",de:"Forest Rabbit",region:"Hernand, Demeniss",drops:"—",note:"Easy-to-observe hare species with long ears and a fluffy tail, popular with children for its cute appearance. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Feathered Weasel",de:"Feathered Weasel",region:"Fundort nicht erfasst",drops:"—",note:"Unusual weasel with feather-like fur, which makes it easy to mistake for a flying creature. Large ears pick up the slightest movements, sharp claws fend off enemies. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Elk",de:"Elk",region:"Pailune, Hernand",drops:"—",note:"Deer with magnificent antlers and a shawl-like neck mane that, unlike ordinary deer, prefers cool summit regions. It watches over the mountains. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Goanna",de:"Goanna",region:"Crimson Desert (Wüste), Demeniss",drops:"—",note:"Predatory monitor lizard that thrives in many habitats. It tracks prey by scent, climbs steep slopes and is also nimble in the water. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Warthog",de:"Warthog",region:"Crimson Desert (Wüste)",drops:"—",note:"Desert pig that roams in family groups. It is recognizable by its tusks and the hump on its forehead; when foraging, it plows up the ground. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Raccoon",de:"Raccoon",region:"Ganz Pywel",drops:"—",note:"Small, always cautious predator with a black eye mask and a ringed tail. Clever enough to handle objects with its front paws or open latches. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Water Deer",de:"Water Deer",region:"Lebensraum: Feuchtgebiete (laut Spieltext)",drops:"—",note:"Deer without antlers, but with long, pointed canine teeth. Good swimmer, usually lives in wetlands and occasionally damages farmers' fields. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"White Elk",de:"White Elk",region:"Pailune",fundort:"Pailune, directly east of Vat'nholl Fortress.",drops:"—",note:"Legendary hunting animal: a Deer said to have existed for millennia. It is called \"Sage of the Mountains\", and some tribes revere it as a deity. Seeing it is said to sharpen the mind. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"White Bear",de:"White Bear",region:"Pailune",fundort:"Pailune, west of Silver Wolf Mountain, directly south of Frostpierce Cave.",drops:"—",note:"Legendary hunting animal: a giant Bear with white fur. According to legend, it was once a warrior who was betrayed, and neither blades nor shields are said to be able to stand against it. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"White Bison",de:"White Bison",region:"Crimson Desert",fundort:"Crimson Desert: directly north of Baisun-jahr Camp, east of the Great Gate of Urdavah.",drops:"—",note:"Legendary hunting animal: a white bison said to walk between dream and reality, standing out against the red sand. Anyone who inhales its mist-like breath is said to fall into a deep sleep. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"White Moose",de:"White Moose",region:"Pailune",fundort:"Pailune, east of Pailune city in the mountains near the map edge.",drops:"—",note:"Legendary hunting animal: a white Deer said to have been reborn to protect its tribe. It looks impressive in the snowfall; the tribe has long since perished. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Snowwhite Deer",de:"Snowwhite Deer",region:"Pailune",fundort:"Pailune, on the road directly west of Sanctum of Solace.",drops:"—",note:"Legendary hunting animal: a giant Deer with snow-white fur, said to be born from the mist. According to legend, it appears when a peaceful age begins. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"White Lion",de:"White Lion",region:"Crimson Desert",fundort:"Crimson Desert, on the road northeast of Varnia Gate.",drops:"—",note:"Legendary hunting animal: a lion with dazzling white fur and blood-red eyes, said to have once ruled over Pywel. Its roar is said to topple trees. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"White Tiger",de:"White Tiger",region:"Crimson Desert",fundort:"Jungle of the Crimson Desert between Serpenthead Valley and Giant's Yard Watchtower; per IGN, the spot is in the dense jungle near Serpenthead Valley.",drops:"—",note:"Legendary hunting animal: a white tiger with black stripes, said by tradition to have destroyed an entire kingdom. Even other alpha tigers are said to bow before it. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"White-Scaled Crocodile",de:"White-Scaled Crocodile",fundort:"On the river between Sanctum of Renunciation and the Giant Totem.",drops:"—",note:"Legendary hunting animal: a Crocodile said to have once been king of an ancient kingdom and transformed by a curse. It reportedly still guards the ruins of its fortress today. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Weasel",de:"Weasel",fundort:"Six locations; nearest named places: Goldfist Arena, Pailune Camp, Angler's Dock at the Nas, Rocca's Hill Beacon, Torchlight Beacon, Spring Mill.",drops:"—",note:"Whoever underestimates it gets punished: its supple body slips into narrow burrows and crevices to track down rodents, birds, and insects. It even kills big game such as Deer. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Meadow Copperhead Viper",de:"Meadow Copperhead Viper",region:"Fundort nicht erfasst",drops:"—",note:"Only weakly venomous, but bluffs: when provoked, it vibrates its tail and hums. Predators often mistake this for a rattlesnake and flee. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Swift Wolf",de:"Swift Wolf",fundort:"Eleven locations per th.gl map, concentrated around Howling Sand Camp, Hariyah Ram Camp and Dustwind Plateau; as a mount, the Swift Wolf appears in the boss fight against Gristle (Sandtooth Marauders).",drops:"—",note:"Giant wolf that could tear a human's head off with one bite. Hardly tameable, but the worthy may ride it; with a rider it stays agile and runs safely through darkness. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Wombat",de:"Wombat",region:"Pailune",fundort:"One location, right next to Pailune Camp.",drops:"—",note:"Digs long, complex tunnels with its powerful legs and claws. When in danger, it blocks the entrance with its rear end. Its cube-shaped droppings mark its territory. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Desert Fox",de:"Desert Fox",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Fox that hunts through the sand. Large ears dissipate heat and pick up the faintest sounds of prey. Playful and lively, it often lives in groups in branching dens. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Desert Rabbit",de:"Desert Rabbit",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Rabbit of the desert heat with large ears for temperature regulation and desert-colored fur. It is mostly active at night to avoid the daytime heat. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Desert Cat",de:"Desert Cat",region:"Crimson Desert (Wüste)",drops:"—",note:"Cute-looking but deadly desert hunter. It digs deep burrows into the dunes, has sand-colored fur on the soles of its paws, and can go for months without water. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Desert Snake",de:"Desert Snake",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Adaptable, non-venomous snake of dry desert regions, known as the terror of venomous snakes. Thanks to strong venom immunity, it skillfully hunts them. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Desert Porcupine",de:"Desert Porcupine",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Porcupine that withstands desert heat. Its fur color helps with temperature regulation and camouflage. To avoid the daytime heat, it is mostly active at night. Source: encyclopedia text in the game data (character/knowledge.paloc)."}
 ],
 kreaturen:[
  {name:"Wandershrub",de:"Wandershrub",region:"Pywel (u.a. Haunted Hill)",drops:"Core drops: Swift I, Haste I, Ascent I (5% each)",tipp:"Perfectly camouflaged as brush — lies in wait motionless and charges at the last moment. The large lightning variant attacks with electricity; on Haunted Hill they guard the Abyss Nexus.",note:"Plant creature in small/large as well as Dry and Lightning variants."},
  {name:"Bismuth Oreback Crab",de:"Bismuth Oreback Crab",region:"Crimson Desert; Farm-Spot: Drakesfall Castle (N von Hernand)",drops:"Bismuth Ore (100%), Abyss Cell (30%), Destruction I/Insight I (5% each), Destruction II (0.3%)",tipp:"Disguises itself as an inconspicuous lump of metal/ore on the ground — expose it first with Force Palm (R3), then it turns hostile and can be attacked. Contact damage is not to be underestimated, bring healing food. Best early Abyss Cell farming source: Drakesfall Castle (N of Hernand, at Drakesfall Gorge, near an Abyss fast travel point). Only kill the small crabs — killing large ones makes Hernand's soldiers occupy the area and stops respawning. To respawn, travel away and fast travel back, or rest at a campfire.",note:"Grows bismuth crystals on its shell — armor and weapon at once, coveted by collectors."},
  {name:"Stoneback Crab",de:"Stoneback Crab",region:"Pywel-weit (auch Wüsten-Varianten)",drops:"Iron Ore (100%), Abyss Cell (30%), Destruction I/Insight I (5% each), Destruction II (0.3%)",note:"Carries stones of various sizes on its shell and swaps them with others of its kind for better-fitting ones; variants Small/Medium/Large up to the Queen Stoneback Crab."},
  {name:"Harpy",de:"Harpy",region:"Pailune (Karanda-Gebiet)",drops:"Harpy Feather (50%); rare: Dandelion Longsword (1%)",note:"Flying creature with a woman's head and bird wings — relentlessly pursues intruders into the nest, very fast, piercing scream. Also known as Shadow Harpy."},
  {name:"Webbed Spider",de:"Webbed Spider",region:"Hernand (Queen-Spider-Nester)",drops:"Spider Web (100%), Acidic Spider Venom (20%)",note:"Completely wrapped in sticky webs — slows prey and traps attackers; variants: Acid Spider, Golden Silk Spider, Queen Spider (boss)."},
  {name:"Heloderma Lizard",de:"Heloderma Lizard",region:"Crimson Desert, Hernand",drops:"Small Bone, Lean Meat",note:"Lizard of dry regions with a striking black-orange pattern; spends the hot hours in its burrow. Related: Monitor Lizard, Frilled-Neck Lizard."},
  {name:"Monitor Lizard",de:"Monitor Lizard",region:"Crimson Desert (questlog), u.a. Forebearer's Barrens; Guides nennen zusätzlich Nord-Demeniss",drops:"Large Bone, Sturdy Hide, Tough Meat, Poison",conf:"medium",note:"Large monitor lizard, separate from the Heloderma Lizard. Most popular Poison farming source (multiple Poison per animal, fast respawn outside render range) and also a supplier of Sturdy Hide."},
  {name:"Crocodile",de:"Crocodile",region:"Crimson Desert, Demeniss (laut questlog); Guides nennen Flüsse östlich/nördlich von Delesyia und östlich von Demeniss",drops:"Sturdy Hide, Large Bone, Tough Meat",conf:"medium",note:"Aquatic reptile and canonical Sturdy Hide source (one of the five required hide types of the Hunting Challenges). The legendary White-Scaled Crocodile (north of Delesyia) is the hunting target of the challenge 'The End of Myth' (Challenge 10)."},
  {name:"Ogre",de:"Ogre",region:"Crimson Desert (versiegelt)",drops:"—",note:"Colossal, mysterious monster of the desert — makes clothing from animal hides, so it has a certain intelligence. Origin and purpose unknown; Ogre's items (Necklace/Ring) come from other sources."},
  {name:"Hostile Machines",de:"Hostile Machines",region:"Delesyia (um Marnis Labor, SO der Stadt)",drops:"Cogwheel, Small Battery (50% each), Lubricant, Gunpowder (30% each), Mercury (5%)",conf:"medium",note:"Machine constructs that fight at melee and ranged distance. Cogwheels are needed among others for Kuku items from Grimnir's workshop in Hernand. questlog lists machines of this kind under the faction H.A.L.L. (see separate entry under the hostile factions)."},
  {name:"Lightningwalker",de:"Lightningwalker",region:"Fundort nicht erfasst",drops:"Abyss Cell (30%); Core drops tier I (12% each): Destruction, Insight, Vigor, Vitality, Composure, Fortification, Aegis, Fortitude, Swift, Haste, Ascent; rare: Destruction II, Fortification II (1.5% each)",conf:"medium",note:"An Ancient that lost its body and whose soul is bound in lightning — currents constantly surge through it, flashing blue with every movement; its blows shock and paralyze and can fell opponents in one hit. Same attack value (700) and same drop table as the Walker bosses Icewalker, Grave Walker and Crookrock Walker, but without its own boss entry in the wiki."},
  {name:"Rustwalker",de:"Rustwalker",region:"Crimson Desert (Fraktion The Helms)",drops:"Abyss Cell (30%); Core drops tier I (12% each): Destruction, Insight, Vigor, Vitality, Composure, Fortification, Aegis, Fortitude, Swift, Haste, Ascent; rare: Destruction II, Fortification II (1.5% each)",conf:"medium",note:"An Ancient that lost its body and whose soul is bound in scrap — its body consists of bent metal parts, every movement screeches metallically; with its heavy mass it relentlessly rolls forward against enemies. questlog assigns it to the faction The Helms. Attack value (700) and drop table as with the Walker bosses."},
  {name:"Hexe Earthen Soldier",de:"Hexe Earthen Soldier",region:"Demeniss (Hexe Wasteland)",drops:"Ceramic collectibles (1% each, e.g. Freshly Fired Celadon Vase, Medicine Jar, Water Jug); Archer: Bundle of Arrows (10%); Warrior: Garnet, Epidote, Azurite (10% each), Diamond (2%), Abyss Artifact (1%)",note:"Unholy constructs of rough stone and metal shards that guard the Witch Wasteland — variants Soldier, Archer, Spearman, Swordsman and Warrior (with round shield and heavy weapon), plus ambush variants that emerge from the ground or the water. The faction of Hexe Marie also includes the exploding Witch Jar (a jar with a small tree that charges at enemies and blows itself up), Witch's Earthen Worm, Jar Stoneback Crab and Witch's Brimstone Stoneback Crab (drop: Brimstone)."},
  {name:"Titan's Minion",de:"Titan's Minion",region:"Pailune (Windsong Peaks, Fraktion Titan)",drops:"Light Copper Pouch, Small Grilled Fish, Grilled Meat Skewers, Engraved Copper Earring, Recipe: Fruit Punch, Fruit Punch",conf:"medium",note:"A monster formed from huge rocks and earth, which looks as if the land itself had come alive; its cracked body constantly sheds dust and stones and moves as one with the terrain. It looks heavy and slow, but crushes its target with overwhelming mass once it has locked on. Belongs to the questlog faction Titan, whose namesake (the lightning god of the villages around the Windsong Peaks) is listed as a boss in the wiki; the drop table is that of a general enemy. Details of locations and combat are not recorded."}
,
 // Hauptspiel-Abgleich 09.11.2026: Tiere mit Lexikoneintrag, die hier fehlten; Notizen in eigenen Worten nach den Lexikontexten, Drops ohne Datensatz.
  {name:"Tree Observer",de:"Tree Observer",fundort:"Seven locations; nearest named places: Golden Trading Post, Skoghorn, Sanctum of Absolution, Hayscent Farm; three more markers lie away from named places (nearest: Askelund Fortress, several thousand units away).",drops:"—",note:"Strange creature that looks like an ordinary roadside tree and secretly watches its surroundings. Camouflaged and motionless, it waits for a target and suddenly attacks when approached. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Blue Crab",de:"Blue Crab",region:"Fundort nicht erfasst",drops:"—",note:"Crab that buries itself in the sand during the day and hunts at night. In ambush, only its eyes stick out before it snaps up prey at lightning speed. The shell turns red when heated. Source: encyclopedia text in the game data (character/knowledge.paloc)."},
  {name:"Dimensional Wyvern",de:"Dimensional Wyvern",region:"The Abyss, Endkampf gegen Myurdin (Kapitel 12)",drops:"—",note:"Wyvern that scouts for prey high above the clouds and crosses the border between reality and the end of the dimension. Its body blends the material and the ethereal; its nature and purpose are enigmatic. No open-world spawn: per game data, the encyclopedia entry is awarded as a reward for the final battle mission against Myurdin (Umbra); there is no separate trigger condition. Source: encyclopedia text and mission data from the game data (character/knowledge.paloc, missioninfo)."},
  {name:"Thorny Vine",de:"Thorny Vine",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Strange creature indistinguishable from a real thorn vine. Hidden in dense forest or among stones, it watches its surroundings and drives unbreakable thorns into the skin of passersby. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Exploding Bismuth Spider",de:"Exploding Bismuth Spider",region:"Fundort nicht erfasst",drops:"—",note:"Spider covered in iridescent bismuth crystals. It slowly stalks its enemies and strikes in a flash at the decisive moment, so keeping your distance is advisable. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Yellow Garden Spider",de:"Yellow Garden Spider",fundort:"Spread widely across the continent map (406 locations), among others near Windsinger Peak, Whitesand Resting Place, Sunset Valley and Dustwind Plateau.",drops:"—",note:"Tiger-patterned spider that builds large orb webs for flying insects, able to withstand even strong wind. Its venom paralyzes insects but is harmless to humans. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Golden Silk Spider",de:"Golden Silk Spider",fundort:"Spread widely across the continent map (406 locations), among others near Windsinger Peak, Whitesand Resting Place, Sunset Valley and Dustwind Plateau.",drops:"—",note:"Magnificent spider with bright yellow-black stripes as a warning signal. Its sturdy web is complex; prey is wrapped up, poisoned and slowly consumed. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Centipede",de:"Centipede",fundort:"Spread widely across the continent map (408 locations), among others near Windsinger Peak, Whitesand Resting Place, Sunset Valley and Dustwind Plateau.",drops:"—",note:"Fast arthropod with a long, segmented body and many legs that quickly regrow when lost. Its venom is lethal to smaller animals. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Jarback Crab",de:"Jarback Crab",region:"Fundort nicht erfasst",drops:"—",note:"Peculiar crab with a hollow jar on its shell, often holding pebbles, dry grass or insects. Where the jars come from is unknown; on old animals it is weathered. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Red-Feathered Raptor",de:"Red-Feathered Raptor",fundort:"Crimson Mountain Fortress in the southeast of Tashkalp, south of the Crimson Desert; IGN names Manub Fortress and Redsand Helm Cave as alternatives.",drops:"—",note:"Mysterious creature with an iguana-like face, feathers and a fan-shaped headdress that gives it away from afar. Its reddish body camouflages it in the desert sand. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Shadow Harpy",de:"Shadow Harpy",fundort:"Two locations, both near the Iron Fortress.",drops:"—",note:"Pitch-black flying creature that never lets go of a victim once chosen. It moves lightning-fast even on dark nights and locates prey with a deep, shrill call. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Hexe Brimstoneback Crab",de:"Hexe Brimstoneback Crab",fundort:"Two locations, both near the Clay Urn Necropolis.",drops:"—",note:"Crab with sulfur crystals on its shell. Its smell and striking coloring make it recognizable from afar and deter enemies; the sulfur serves as both tool and weapon. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Scorpion",de:"Scorpion",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Armored desert dweller with a venomous stinger on its segmented tail. Instead of laying eggs, it bears live young and carries them on its back until they are independent. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Spider",de:"Spider",fundort:"Spread widely across the continent map (407 locations), among others near Windsinger Peak, Whitesand Resting Place, Dustwind Plateau and outposts in Calphade.",drops:"—",note:"Eight-legged arthropods that weave sticky, tear-resistant webs to catch prey. Some species have dangerous venom. In Pywel there are even spiders as big as humans. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"House Centipede",de:"House Centipede",fundort:"Spread widely across the continent map (409 locations), among others near Windsinger Peak, Whitesand Resting Place, Sunset Valley and Dustwind Plateau.",drops:"—",note:"Slender arthropod with long pairs of legs and weak venom that hunts insects and pests. It lives in humid, shady areas and moves lightning-fast. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Acid Spider",de:"Acid Spider",region:"Fundort nicht erfasst",drops:"—",note:"Large, fluffy spider with white fur and an acid sac on its abdomen. It camouflages itself superbly; anyone who trusts its cute appearance gets hit by the corrosive secretion. Source: encyclopedia text from the game data (character/knowledge.paloc)."},
  {name:"Freshwater Crab",de:"Freshwater Crab",region:"Fundort nicht erfasst",drops:"—",note:"Armored crab with claws and a sideways gait. Very watchful, it quickly disappears into crevices or the ground when in danger. Because of its small size, there is hardly anything edible on it. Source: encyclopedia text from the game data (character/knowledge.paloc)."}
],
 // DLC Charting the Unknown (09.11.2026): Meereskreaturen aus character.dlc_01 + knowledge.dlc_01; Notizen in eigenen Worten nach den Lexikontexten.
 // Drops und genaue Fundorte bewusst nur, wo belegt.
 meer:[
  {name:"Giant Hydrothermal Salamander",de:"Giant Hydrothermal Salamander",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"Giant Hydrothermal Salamander Hide 1 to 2 (100%), Large Bone 5 to 10 (100%), Sturdy Hide 10 to 20 (100%), Tough Meat 5 to 10 (100%), Ancient Relic 1 to 3 (100%), Copper 50 to 100 (10%), Cylindrical Wooden Box 2 to 3 (5%)",note:"Ancient giant of the deep sea with pitch-black skin, bright yellow stripes, spikes and a thick carapace. Its skin is considered an especially heat-resistant material and is needed for shipbuilding in the DLC. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Hydrothermal Salamander",de:"Hydrothermal Salamander",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"—",note:"Smaller relative of the Giant Hydrothermal Salamander with a spiny back. Lives peacefully at the hot springs and camouflages itself almost perfectly with its rock-like skin. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Giant Manta Ray",de:"Giant Manta Ray",region:"Großer Ozean (DLC Charting the Unknown), Tiefen der Großen Korallenregion",drops:"—",note:"Giant ray whose fins are spread out like a cloak. Despite its enormous shadow, gentle per the game text. Not to be confused with the tameable Manta Ray and the Pink Manta Ray (see Mounts). Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Angel Shark",de:"Angel Shark",region:"Großer Ozean (DLC Charting the Unknown), Meeresgrund",drops:"—",note:"In the English game Angel Shark (German Engelhai), in the German game German \"Engelrochen\". Flat fish with wing-like fins: buries itself in the sand, lurks motionless and darts out in a flash when hunting. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Hammerhead Shark",de:"Hammerhead Shark",region:"Großer Ozean (DLC Charting the Unknown)",drops:"—",note:"Shark with a hammer-shaped head full of fine sensory organs. Mostly peaceful, but becomes dangerous when it feels threatened or hunts prey. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Eagle Ray",de:"Eagle Ray",region:"Großer Ozean (DLC Charting the Unknown)",drops:"—",note:"White-spotted ray that glides through the water like a bird of prey. Fends off attackers with the venomous stinger on its tail. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Megalodon",de:"Megalodon",region:"Großer Ozean (DLC Charting the Unknown), finstere Tiefen",drops:"—",note:"Giant shark that was thought to be extinct. Per the game text, no creature has survived its bite. The image is the encyclopedia image \"Giant Shark\" from the game files. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Kraken",de:"Kraken",region:"Großer Ozean (DLC Charting the Unknown), Tiefsee",drops:"—",note:"Massive creature with long arms that lurks in the deep sea. Anyone who dives too deep or past the map boundary is dragged into the depths by a Kraken in a cutscene once the countdown runs out (see DLC page, Diving). Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Sea Serpent",de:"Sea Serpent",region:"Großer Ozean (DLC Charting the Unknown): Seetangwald der Seeschlangengewässer, Korallenriffbeete, Korallenmeer, Felsgebiet, Meer der toten Korallen, Korallenregion und offener Ozean",drops:"Small Bone 1 (100%), Lean Meat 1 to 2 (100%), Poison 2 to 4 (100%)",note:"Serpent-shaped sea creature that winds through the depths like a fish. Mentioned in Hotfix 2.04.02 as an enemy class in the ocean. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Siren",de:"Siren",region:"Großer Ozean (DLC Charting the Unknown)",drops:"—",note:"Legendary sea creature that lures sailors into the depths with its song. Per the game text, hardly any witnesses have survived an encounter. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Jellyfish",de:"Jellyfish",region:"Ozeane von Pywel (DLC)",drops:"Jellyfish Bell 1 (100%), Ancient Relic 1 (5%)",note:"Common jellyfish without bones or organs, also called \"living ghost\" in the game. Jellyfish count among the hazards when diving. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Electric Jellyfish",de:"Electric Jellyfish",region:"Ozeane von Pywel (DLC)",drops:"Shocking Jellyfish Bell 1 (100%), Ancient Relic 1 (5%)",note:"Looks like a normal jellyfish, but discharges electricity through its tentacle tips. Even a light touch deals heavy damage. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Venomous Jellyfish",de:"Venomous Jellyfish",region:"Ozeane von Pywel (DLC)",drops:"Bitter Jellyfish Bell 1 (100%), Poison 1 to 2 (100%), Ancient Relic 1 (5%)",note:"Highly venomous jellyfish, even being near it is dangerous. Properly prepared, a special ingredient per the game text. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Giant Jellyfish",de:"Giant Jellyfish",region:"Seetangwald in der Belcross-See, Seetangwald der Seeschlangengewässer, Korallenregion, Große Korallenregion, Großes Felsgebiet, Großer Tiefseegraben (DLC)",drops:"Giant Jellyfish Skin 1 to 2 (100%), Jellyfish Bell 10 to 20 (100%), Ancient Relic 1 to 3 (30%), Cylindrical Wooden Box 1 (5%), Natural Pearl 1 (1%)",note:"Ancient, giant jellyfish, called \"living giant ghost of the seas\" in the game. The DLC has the material Giant Jellyfish Skin. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Giant Electric Jellyfish",de:"Giant Electric Jellyfish",region:"Tiefseegraben, Großer Tiefseegraben (DLC)",drops:"Giant Jellyfish Skin 1 to 2 (100%), Shocking Jellyfish Bell 10 to 20 (100%), Ancient Relic 1 to 3 (30%), Cylindrical Wooden Box 1 (5%), Natural Pearl 1 (1%)",note:"Much larger than the Electric Jellyfish, with extremely long tentacles. Its electric shocks paralyze sea creatures over a wide radius per the game text. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Giant Venomous Jellyfish",de:"Giant Venomous Jellyfish",region:"Meer der toten Korallen, Großes Felsgebiet (DLC)",drops:"Giant Jellyfish Skin 1 to 2 (100%), Bitter Jellyfish Bell 10 to 20 (100%), Poison 10 to 20 (100%), Ancient Relic 1 to 3 (30%), Cylindrical Wooden Box 1 (5%), Natural Pearl 1 (1%)",note:"Giant venomous jellyfish whose tentacles hang in the water like a deadly net. Even a brief touch can be lethal. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"King Crab",de:"King Crab",region:"Großer Ozean (DLC Charting the Unknown)",drops:"—",note:"Massive crab with a thick shell and huge claws, which it raises threateningly when in danger. Its meat is considered a delicacy. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Snow Crab",de:"Snow Crab",region:"Großer Ozean (DLC Charting the Unknown), kalter Meeresgrund",drops:"—",note:"Orange armored crab with long legs. Usually sluggish, but raises its sharp claws when threatened. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Coralback Crab",de:"Coralback Crab",region:"Großer Ozean (DLC Charting the Unknown), Korallenriffe",drops:"—",note:"Marine relative of the Stoneback Crab: entire coral colonies grow on its shell, making it almost impossible to spot in the reef. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Pearl Moss Crocodile",de:"Pearl Moss Crocodile",fundort:"37 locations on the Pywel map; nearest named places: Marni's Drilling Rig, Spearhead Monolith, Fort Windridge, Thornbriar South Gate, Aeronautical Research Base (distances 264 m to around 3.6 km).",drops:"—",note:"Moss-covered Crocodile with pearl-studded, stone-like skin. Lies in ambush pressed flat against rocks and strikes as soon as prey passes by. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Hydrothermal Turtle",de:"Hydrothermal Turtle",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"—",note:"Turtle with a heat- and pressure-resistant shell, feeds on the small animals at the hot springs. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Pearl Octopus",de:"Pearl Octopus",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"—",note:"Red octopus that hides in warm rock crevices at the hot springs and snatches small crustaceans in a flash. Internal English name Pearl Octopus. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Scaly-Foot Snail",de:"Scaly-Foot Snail",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"—",note:"Deep-sea snail whose foot is armored with hard scales. Withstands extreme heat and high water pressure. Source: DLC game texts (character/knowledge.dlc_01)."},
  {name:"Spotted Seal",de:"Spotted Seal",region:"Großer Ozean (DLC Charting the Unknown), kalte Meere und Küsten",drops:"—",note:"Gray seal with black spots and a thick layer of blubber. Its long whiskers detect even the faintest movements in the dark. Source: DLC game texts (character/knowledge.dlc_01)."}
 ],
 fraktionen:[
  {name:"Bleed Bandits",region:"Hernand (u.a. Außenposten Fort Anvil)",drops:"Cloth Scraps, Pelt, Wool (chance)",note:"Armed bandits who terrorize Hernand: They get victims addicted to the nightmare drug Dreamer's Bliss and enslave them — backed by a powerful mastermind in the shadows. [1.13.00: Alchemy Explosive Pack now loses durability with every bomb summon.]"},
  {name:"Fundamentalist Goblins",region:"Hernand",drops:"Iron Ore, Copper Ore, Fleece, Small Bone; rare: Regglin Plate Helm, Silver Bullet",note:"Goblin scholars, hardly better than common thieves — research without scruples and shrink from no inhuman deed; established institutes do not recognize them."},
  {name:"Wolf Trackers",region:"Hernand",drops:"Iron Ore, Copper Ore, Wool, Small Bone",note:"Battle-obsessed band of hunters — not hunters who give thanks to nature but butchers in search of ever more thrilling prey, currently the legendary wolf. Blocking several posts and mines in Hernand — per Fextralife Arroweye Posthouse, Bellanor Hunting Grounds, Spearhead Posthouse, Stormtalon Ridge Mine and Watchtower, and Vilkom Outpost. Per questlog, the leader is Giath (boss; mask and High Priest jewelry, previously hunted the legendary Black Fang), his deputy is Gwen Kraber. A newer story ('Tale of the Witch's Runt', questlog 1005715) instead names a huntress cast out by the Black Witch as leader of the Wolf Trackers — contradiction, unresolved."},
  {name:"Southern Bandits",region:"Südliches Pywel, v.a. Hernand",drops:"Light Copper Pouch, Poison Arrow, Mask, Liquor Bottle, Cloth Piece, Thin Hide; rare: Tarnished Necklace, Tarnished Ring",note:"Ordinary highwaymen who ambush Vendors and travelers in southern Pywel — less notorious than Bleed Bandits or Fundamentalist Goblins, but they further shake Hernand's fragile peace. In-game the enemies are simply called 'Bandit' (lore entry 'Southern Bandits'); Bandit Ringleader and Slaughterer share the same lore entry."},
  {name:"Hornsplitter's Guards",region:"Hernand",drops:"Bounty Hunter's Cloth Armor, Varnian Gear Blueprint, Gunpowder (chance)",note:"The personal elite guard of Kailok the Hornsplitter (Goldleaf Trade Guild) — only his most trusted people, ready to pay any price for his interests."},
  {name:"St. Halssius's House of Healing",region:"Hernand",drops:"Light Copper Pouch (chance), Cloth Piece, Thin Hide; Chance (10% each): St. Halssius Priest Attire, St. Halssius Priest's Cloak, St. Halssius Priest's Hat, St. Halssius Priest's Leather Boots; Augustine: Light Copper Pouch, Bread",note:"Once an asylum for the mentally ill, now effectively a prison: instead of patients, mainly 'ideologically impure' people from Demeniss are locked away; visits are forbidden."},
  {name:"Reed Devil Minions",region:"Hernand (Schilffelder, Sunset Valley)",drops:"Hay, Battered Grains, Cloth Piece, Thin Hide",tipp:"Keep getting back up no matter how often they are struck down. They are evil spirits in scarecrow bodies.",note:"Servant of the Reed Devil (boss). Paradoxically a symbol of hope for the sick of Sunset Valley."},
  {name:"The Dancing Catfish Pirates",region:"Hernand/Delesyia (Küsten)",drops:"Iron Ore, Fleece, Copper Ore, Cogwheel, Small Battery; rare: A.T.A.G. Plating Mk III",note:"Ruthless pirate crew that fanatically worships its leader Sir Catfish, who emerged from human experiments — wrecks and victims on almost every coast of Pywel."},
  {name:"Antumbra Order",region:"Ganz Pywel",drops:"Cloth Piece, Thin Hide; rare: Sword of Greed, Greymanes' Leather Helm",note:"Dark cult that blasphemes light and life and worships darkness with human sacrifices. Shrines throughout Pywel; promises 'equality and freedom through darkness'."},
  {name:"Bastier's Inquisitors",region:"Demeniss",drops:"Iron Ore, Copper Ore, Fleece, Captive's Cloth Armor; war dogs: Small Bone, Long Hair Hide, Fang",note:"Also known as Righteous Inquisitors (the individual enemies are called \"Righteous Inquisitor\" in questlog). The Righteous Tribunal, once founded to fight corruption, degenerated into Bastier's instrument of power — today it persecutes the people instead of protecting them."},
  {name:"Crow Brothers",region:"Demeniss",drops:"Cloth Piece, Thin Hide; rare: Greymanes' Leather Armor",note:"Followers of Draven, the Crowcaller. They learn his killing techniques, receive a share of his power and cast dark magic; they constantly crave their master's recognition."},
  {name:"Flame Knights",region:"Demeniss (Flame Knights' Castle, West)",drops:"Cloth Piece, Thin Hide, Light Copper Pouch (chance); per questlog drop table additionally: Iron Ore, Fleece, Copper Ore, Small Bone",note:"Fire-obsessed knights under the patronage of Lucian Bastier who occupy Flame Knights' Castle in western Demeniss — they fight with fire-infused weapons and gunpowder; commanded by the optional boss Tristan the Flame Knight. [1.13.00: new special attacks received — details not yet documented.]"},
  {name:"Mistwood Hunters",region:"Pailune (Wayward Woods)",drops:"Sleep Arrow, Arrow Bundle, Packed Salt, Cloth Scraps",note:"Poachers who turn the forest spirits of the Wayward Woods into money — they hunt everything that moves and plunge the order of the forest into chaos."},
  {name:"Black Bears",region:"Pailune (Ashclaw Keep, Steinnfell Fortress u.a.; laut Boss-Einträgen auch im Raum Calphade)",drops:"Cloth Piece, Thin Hide; Chance: Elegant Carmine Helm Blueprint, Elegant Carmine Armor Blueprint, Small Staglord Banner Pike; Black Bear Siege Engine: Cogwheel, Lubricant",note:"Myurdin's faction — once, alongside the Greymanes, one of Pailune's strongest fighting forces, it cowardly murdered Jian and crushed the Greymanes; siege engines and Lava Bears in its arsenal. Officers are called 'Black Bear Vice Captain' in-game (questlog npc 1000303 and 1003110; listed in the wiki as miniboss 'Black Bear Captain', assignment to a specific fight is not confirmed)."},
  {name:"Lonely Jackals",region:"Pailune (Hauptstadt)",drops:"Cloth Piece, Thin Hide, Light Copper Pouch (chance); Paulus additionally: Beer, Jerky, Arrow",note:"Ludvig's faction — once lived alongside the Greymanes, swore allegiance to the Black Bears after the Greymanes were driven out, and has since ruthlessly oppressed the population of the capital."},
  {name:"The Wyvernflames",region:"Delesyia (Fort Windridge)",drops:"Gunpowder, Bundle of Bullets, Cloth Piece; rare: Sonic Resonator, Gear Blueprint: Spirit's Judgment",note:"Unidentified faction that has occupied Fort Windridge — outlaws united by their admiration for the wyvern tamer Balthazar; they plunder the locals to build a home alongside the beasts and command several wyverns, enough to tear down a fortress. [1.13.00: new special attacks added — details not yet documented.]"},
  {name:"The Helms",region:"Crimson Desert (Raids bis Demeniss/Delesyia)",drops:"Bundle of Bullets, Cogwheel, Lubricant, Gunpowder, Full Copper Pouch (chance), Sealed Abyss Artifact; Helms Hyena: Small Bone, Long Hair Hide, Fine Meat, Fang; Siege Engines: Cogwheel; Rustwalker: Abyss Cell (30%), tier I Core drops like Destruction I (12% each)",note:"The most vicious tribe of the desert — the entire tribe operates as a single bandit gang and builds massive war machines from stolen technology."},
  {name:"The Faceless",region:"Crimson Desert",drops:"Cloth Piece, Thin Hide, Modest Copper Pouch (chance); chance: Abyss Artifact Fabricator; Majru: Full Copper Pouch, Wine, Cheese",note:"Anti-noble bandits in flashy uniforms and masks — they follow their leader's call to overthrow the Demenissian nobility and promise to free the common people, but in truth live off raids on the very villages where those people live."},
  {name:"Muiquun Outlaws",region:"Crimson Desert (Muiquun)",drops:"Full Copper Pouch, Wine, Cheese, Cloth Piece (per questlog from Jakril)",conf:"medium",note:"Exiles, notorious criminals and outcasts who have banded together in the desert — in Muiquun neither name nor past counts, only the strength to survive. The only member in questlog is Jakril (npc 1000544): at first glance an elegant noble whose position in Muiquun nobody dares to challenge; even the desert bandits are wary of him, and nobody knows his true intentions. Enemy NPCs of the faction are not recorded in questlog. The icon 'faction_muiquun', on the other hand, belongs to The Mistcloaked Owls (questlog 1000057), not to this faction."},
  {name:"Sandfang Marauders",region:"Crimson Desert (größtes Territorium)",drops:"Bundle of Arrows, Modest Copper Pouch (chance); rare: Explosive Arrow; Swift Wolf: Small Bone, Long Hair Hide, Fine Meat, Fang",note:"The most notorious bandit group of the desert, organized around goblins who tame and ride wild wolves — their goal: to unite the Crimson Desert and establish a kingdom of their own."},
  {name:"The Goldenscale Bandits",region:"Crimson Desert",drops:"Iron Ore, Copper Ore, Bundle of Bullets; rare: Gear Blueprint: Frostward, Kite Shield, Diver's Machine Knuckledrill",note:"Dwarves in full-body armor on giant iguanas — fast-moving, living off raids on trade goods; other gangs sneer at them as petty thieves. [1.13.00: new special attacks added — details not yet documented.]"},
  {name:"The Dusksongs",region:"Crimson Desert (Izvatu Fortress)",drops:"Cloth Piece; rare: Groundsurge, Counterweight Leather Gloves, Autumn Banquet Leather Armor",note:"Bandits made up of musket deserters — trained as professional soldiers, few in number but devastatingly effective with stolen army weapons; presumably deserted after committing crimes."},
  {name:"Savage Fangs",region:"Crimson Desert (Feuchtgebiete)",drops:"Honey Tea, Thin Hide, Full Copper Pouch; rare: Ancient Shell Ring",note:"Nomadic boar riders, many from the peaceful troll village Kharonso — they must water their riding boars and therefore claim a huge territory including wetlands; growing rapidly. [1.13.00: new special attacks added — details not yet documented.]"},
  {name:"The Blinding Arrows",region:"Demeniss (Ländereien von Duke Wells)",drops:"Cloth Piece, Thin Hide, Bundle of Arrows, Light Copper Pouch (chance); rare: Explosive Arrow; chance: Propeller Spear Blueprint",note:"Bandits loyal to Bradie Gu — once active in Duke Wells' territory, they were crushed by Bradie Gu and then made him their leader. They ruthlessly plunder the surrounding land to take everything from Wells; war dogs (Blinding Arrows Warhound Saluki) accompany them."},
  {name:"The Twilight Messengers",region:"Crimson Desert (Crimson Mountains Fortress)",drops:"Cloth Piece, Thin Hide, Bundle of Arrows, Copper Pouch (chance); some: White Bear Helm, A.T.A.G. Laser",conf:"medium",note:"Freesword band that obeys the highest bidder and commits any deed for money — mainly demands tolls from trade guilds crossing the desert. Led by the bandit general Merrick, the Knight of Fortune (Boss)."},
  {name:"The Mistcloaked Owls",region:"Crimson Desert",drops:"Cloth Scraps, Thin Fur, Gunpowder, Copper Pouch (chance)",note:"Bandits with a shiny facade: in finely decorated armor they look like freeswords or knights, but rank among the worst gangs of the desert — they seemingly offer help to poor villages and then rob them of their belongings and their lives."},
  {name:"Skull Knight Follower",region:"Demeniss (u.a. Icewatch Altar)",drops:"Cloth Piece, Thin Hide, Heavy Copper Pouch (chance); Ritualists: Captive's Cloth Armor, Captive's Cloth Cap, Bringer of Balance",note:"Fallen sorcerers who succumbed to Hexe Marie's temptation and betrayed Tariv — they wander the battlefield in tattered cloaks, and the hollow sound of their armor makes one doubt whether anyone is still inside. With Hexe Marie's dark magic they awakened the Skull Knight (Boss); he despises them but seems unable to refuse their orders. Variants: Ritualist, Skull Knight Spectral Soldier; the Skull Knight Specter belongs to the same faction."},
  {name:"H.A.L.L.",region:"Delesyia (Marnis Maschinen; u.a. Marnis Laboratorium und Aeronautical Research Base)",drops:"depends on unit: Lubricant, Cogwheel, Gunpowder, Mercury, Small Battery; H.A.L.L. itself: Light Copper Pouch, Cloth Piece, Thin Hide, Key",conf:"medium",note:"Delesyia's machine army, a separate faction in questlog with Small and Medium Mechas (Mk. series), Marni's Clockwork Ant and Dragonfly, Machina Knights and several bosses (Dreadnought, Thunder Crusher, Storm Crusher, Flying Fortress Orbian). Per the lore entry, H.A.L.L. is a constructed intelligence created by Marni: it was meant to replicate the dark power of the Abyss, but was devoured by it instead, developed its own ego with its own goals and betrayed its creator; when it began to imitate Marni and rule Delesyia is unclear (story spoiler Chapter 11, see NPC Marni). The questlog faction description itself praises Marni as the perfect leader of a perfect city."}
 ]
};
const BEST_PH_PAL={
  wild:['#15110a','rgba(201,162,39,.45)','rgba(201,162,39,.6)'],
  kreaturen:['#0b0e12','rgba(74,138,202,.45)','rgba(120,170,220,.66)'],
  fraktionen:['#160a0a','rgba(180,45,32,.45)','rgba(210,80,70,.66)']
};
const NPC_PAL={
  companions:['linear-gradient(135deg,#1a1407,#0c0c0c)','rgba(201,162,39,.5)','#d9b441'],
  allies:['linear-gradient(135deg,#0b1410,#0c0c0c)','rgba(90,170,120,.45)','#7fc99a'],
  antagonists:['linear-gradient(135deg,#160a0a,#0c0c0c)','rgba(180,45,32,.5)','#d2554a'],
  merchants:['linear-gradient(135deg,#0b1014,#0c0c0c)','rgba(70,140,170,.45)','#6fb3cf']
};
const QLG='cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_';
const NPC_IMGS={
  "Kliff":"cd_assets/npcs/kliff.webp",
  "Damiane":"cd_assets/npcs/damiane.webp",
  "Oongka":"cd_assets/npcs/oongka.webp",
  "Carl":"cd_assets/npcs/carl.webp",
  "Andrew":"cd_assets/npcs/andrew.webp",
  "Alan Serkis":"cd_assets/npcs/alan_serkis.webp",
  "Shakatu":"cd_assets/npcs/shakatu.webp",
  "Charles Celeste":"cd_assets/npcs/charles_celeste.webp",
  "Jian":"cd_assets/npcs/jian.webp",
  "Marius":"cd_assets/npcs/marius.png",
  "Ross":"cd_assets/npcs/ross.webp",
  "Brice":"cd_assets/npcs/brice.webp",
  "Myurdin":"cd_assets/npcs/myurdin.webp",
  "Kailok the Hornsplitter":"cd_assets/npcs/kailok.webp",
  "Ludvig":"cd_assets/npcs/ludvig.webp",
  "Gabriel Caliburn":"cd_assets/npcs/gabriel.webp",
  "Lucian Bastier":"cd_assets/bosses/lucian_bastier.webp",
  "Draven the Crowcaller":"cd_assets/npcs/draven.webp",
  "Walter Lanford":"cd_assets/npcs/walter_lanford.webp",
  "Valgash":"cd_assets/npcs/valgash.webp",
  "Oliver":"cd_assets/npcs/oliver.webp",
  "Ronnie":"cd_assets/npcs/ronnie.webp",
  "Rhett":"cd_assets/npcs/rhett.webp",
  "Patrigio":"cd_assets/npcs/patrigio.webp",
  "Tina":"cd_assets/npcs/tina.webp",
  "Alden":"cd_assets/npcs/alden.webp",
  "Merton":"cd_assets/npcs/merton.webp",
  "Tranan":"cd_assets/npcs/tranan.webp",
  "Barden Middler":"cd_assets/npcs/barden_middler.webp",
  "Naira":"cd_assets/npcs/naira.webp",
  "Stefan Lanford":"cd_assets/npcs/stefan_lanford.webp",
  "Drake Wells":"cd_assets/npcs/drake_wells.webp",
  "Kathor":"cd_assets/npcs/kathor.webp",
  "Temir":"cd_assets/npcs/temir.webp",
  "Quentin":"cd_assets/npcs/quentin.webp",
  "Leore":"cd_assets/npcs/leore.webp",
  "Khron":"cd_assets/npcs/khron.webp",
  "Nork":"cd_assets/npcs/nork.webp",
  "Ronan":"cd_assets/npcs/ronan.webp",
  "Brek":"cd_assets/npcs/brek.webp",
  "Alustin":"cd_assets/npcs/alustin.webp",
  "Beatrice Azerian":"cd_assets/npcs/beatrice_azerian.webp",
  "Dean Grundir":"cd_assets/npcs/dean_grundir.webp",
  "Leon Roberts":"cd_assets/npcs/leon_roberts.webp",
  "Victor Faust":"cd_assets/npcs/victor_faust.webp",
  "Marni":"cd_assets/npcs/marni.webp",
  "Marzu":"cd_assets/npcs/marzu.webp",
  "Gazrak":"cd_assets/npcs/gazrak.webp",
  "Dahlia":"cd_assets/npcs/dahlia.webp",
  "Conrad":"cd_assets/npcs/conrad.webp",
  "Grimnir":"cd_assets/npcs/grimnir.webp"
};
const NPC_IMGS_CDN={
  "Kliff":QLG+"kliff.webp",
  "Damiane":QLG+"demian.webp",
  "Oongka":QLG+"oongka.webp",
  "Carl":QLG+"greyfur_carl.webp",
  "Andrew":QLG+"greyfur_andrew.webp",
  "Alan Serkis":QLG+"alan_serkis.webp",
  "Shakatu":QLG+"shakatu.webp",
  "Charles Celeste":QLG+"charles_selester.webp",
  "Jian":QLG+"ziane.webp",
  "Marius":QLG+"greyfur_marius.webp",
  "Ross":QLG+"greyfur_russo.webp",
  "Brice":QLG+"greyfur_brice.webp",
  "Myurdin":QLG+"myordin.webp",
  "Kailok the Hornsplitter":QLG+"kailokthehornsplitter.webp",
  "Ludvig":QLG+"ludvig.webp",
  "Gabriel Caliburn":QLG+"caliburn.webp",
  "Lucian Bastier":QLG+"basteer.webp",
  "Draven the Crowcaller":QLG+"draven.webp",
  "Walter Lanford":QLG+"walter_bliss.webp",
  "Valgash":QLG+"valgash.webp",
  "Oliver":QLG+"greyfur_oliver.webp",
  "Ronnie":QLG+"greyfur_ronnie.webp",
  "Rhett":QLG+"rhett.webp",
  "Patrigio":QLG+"patrigio.webp",
  "Tina":QLG+"tina.webp",
  "Alden":QLG+"aldun.webp",
  "Merton":QLG+"merton.webp",
  "Tranan":QLG+"greyfur_tranan.webp",
  "Barden Middler":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_barden_midler.webp",
  "Naira":QLG+"nairah.webp",
  "Stefan Lanford":QLG+"unique_stefan_lanford.webp",
  "Drake Wells":QLG+"drake_wells.webp",
  "Kathor":QLG+"kata.webp",
  "Temir":QLG+"timmyr.webp",
  "Quentin":QLG+"quentin.webp",
  "Leore":QLG+"lior.webp",
  "Khron":QLG+"khorn.webp",
  "Nork":QLG+"yjork.webp",
  "Ronan":QLG+"ronan.webp",
  "Brek":QLG+"vrek.webp",
  "Alustin":QLG+"alustin.webp",
  "Beatrice Azerian":QLG+"azureian.webp",
  "Dean Grundir":QLG+"grundir.webp",
  "Leon Roberts":QLG+"roberts.webp",
  "Victor Faust":QLG+"faust.webp",
  "Marni":QLG+"marni.webp",
  "Marzu":QLG+"majru.webp",
  "Gazrak":QLG+"unique_gazrak.webp",
  "Dahlia":QLG+"dahlia.webp",
  "Conrad":QLG+"greyfur_conrad.webp",
  "Grimnir":QLG+"grimnir.webp"
};
const NPCS={
  companions:[
    {name:"Kliff",role:"Protagonist · Greymane fighter",region:"Greymane Camp / Hernand",conf:"high",bio:"Fighter of the Greymanes; per the game description, his cool, calculating judgment earns him the deep trust of his comrades, and he is considered the best swordsman in Pailune. After the death of Pailune leader Jian, the Black Bears hunt the Greymanes; Kliff loses to Myurdin and his men in the prologue, is thrown into the river and presumed dead. He awakens in the Abyss (mission DE 'Reich der Ungewissheit'), returns to Hernand and gathers the scattered Greymanes. Per PlayStation LifeStyle, the Greymanes have no explicit leader; Kliff is described there as one of their pillars."},
    {name:"Damiane",role:"Playable (from Chapter 3) · Guest of the Marquis",region:"Demeniss (Herkunft) / Greymane Camp",conf:"high",bio:"Descendant of the destroyed Spencer family, fled from Demeniss to Hernand. Fights with rapier, greatsword and pistol. Per the game description, a swordmaster took her in after her house fell; after his sudden disappearance, her inquiries drew the attention of dangerous people and she fled to Hernand. Per Fextralife, she is a guest of the Marquis; in DE 'Ein erster Schritt zum Wiederaufbau', she is introduced via cutscene after the talk with Marshal Barden Middler in the new camp on Howling Hill and joins the Greymanes. Per thegameswiki, Middler insists that she stay in the Greymane Camp for her safety. questlog assigns her technically to the Greymanes faction. Who took her in: the questlog lore entry on Beatrice Azerian names the countess of House Azerian as the woman who took Damiane in and raised her like her own child; Damiane's game description, however, mentions a nameless swordmaster who taught her swordsmanship and honor. Whether both are the same person is not confirmed. In DE 'Ein flüchtiger Traum' (Quest 'Traitor'), she marches against Bastier in the name of her swordmaster, per the questlog mission text."},
    {name:"Oongka",role:"Playable (from Chapter 7) · Greymane member",region:"Pailune (Herkunft)",conf:"high",bio:"Orc warrior and Kliff's closest companion, known for exceptional strength and a massive axe. Becomes playable for the first time in Chapter 7 after the fight against Myurdin, is temporarily unavailable afterward and, per game8, becomes permanently available with the Greymanes quest DE 'Worte am Flussufer' (Chapter 8)."}
  ],
  allies:[
    {name:"Carl",role:"Greymane member · Supply keeper",region:"Greymane Camp",conf:"high",bio:"Was caught rummaging through a Greymane bag, was allowed to stay because of his good nature and now manages exactly the supplies he wanted to steal. From Chapter 3 in the camp together with Ross; sells Greymane gear there per questlog, among others (Greymane Cloth Armor, Greymane Light Armor, Greymane Signet). Accepts donations for the resource pool, packs trade goods for transport and keeps lost-and-found items. Own Commission 'Carl's Request' (5 Thick Hides to Totesmith Tannery, Medium Bag)."},
    {name:"Andrew",role:"Greymane fighter (axe) · Quest giver in camp",region:"Greymane Camp / Hernand",conf:"high",bio:"Calm, reliable axe fighter, per the description Oongka's equal; close relationship with Naira. First contact outside the camp in the Reedfield Graves ('Nonhuman'), in the camp from 'Hope After the Draught'. Gives the faction quests 'The Greymanes' New Fangs' (reward Pet Brown Dog) and 'The First Steps of Little Marksmen' there. Not a vendor, no own Commission."},
    {name:"Alan Serkis",role:"Marquis of Hernand · Head of House Serkis",region:"Oakenshield Manor, Hernand",conf:"high",bio:"Per the game description, widely respected for his dedication to the well-being of the region; his lands are currently suffering from bandits and unrest. Close friend of Duke Charles Celeste, the two share deep mutual trust. First important ally: in Chapter 3 (DE 'Ein erster Schritt zum Wiederaufbau'), he receives Kliff at Oakshield Manor and has him escorted to the new camp site on Howling Hill. Also appears in DE 'Demenessische Delegation'."},
    {name:"Shakatu",role:"Trademaster of the Goldleaf Merchant Guild",region:"Goldleaf Tradepost, Hernand",conf:"high",bio:"Goblin with exceptional intellect. Commissions Kliff to kill Kailok and afterward becomes guild leader himself; appears in several main quests."},
    {name:"Charles Celeste",role:"Duke of Hernand · Head of House Celeste",region:"Hernand Castle",conf:"high",bio:"Descendant of the former royal dynasty of Hernand: House Celeste lost the crown after the defeat in the war against Demeniss and was demoted to a ducal house. Per the game description, rules with quiet kindness and earns the people's respect for his dignified bearing. Close friend of Marquis Alan Serkis. Appears among others in the main quest 'News' (Chapter 6)."},
    {name:"Jian",role:"Former leader of Pailune (deceased)",region:"Pailune",conf:"high",bio:"Benevolent, exceptional leader, respected by nearly everyone in Pailune. Maintained close relationships with the Greymanes. His assassination in a surprise attack by the Black Bears (per PlayStation LifeStyle with the help of the Jackals) triggers the main story."},
    {name:"Marius",role:"Greymane member · Informant",region:"Greymane Camp",conf:"high",bio:"Informant of the Greymanes; per the game description good-natured, liked by everyone and strong in both reconnaissance and combat. Kliff meets him again in Chapter 3 in 'Old Friend' in the back alleys of Hernand city; in 'Return of the Comrade', Kliff escorts him from the Scrapfold to the Greymane Camp."},
    {name:"Ross",role:"Greymane member · Dispatch coordinator",region:"Greymane Camp",conf:"high",bio:"Coordinates the dispatch of comrades in the Greymane Camp. Per the game description, an experienced member who can defeat even heavily armored enemies with just a dagger; thanks to his exceptional memory for faces and names, he now supports the comrades from the background instead of on the battlefield."},
    {name:"Brice",role:"Wagon master · Base Camp Wagon Management Office",region:"Greymane Camp / Howling Hill",conf:"high",bio:"Wagon master of the Greymanes; Fextralife describes him as a fatalist who considers the future unchangeable and is therefore often mistaken for a pessimist. First encounter at Glenbright Farm together with Ronnie and Tranan; afterward he runs the Base Camp Wagon Management Office in Howling Hill and thereby unlocks the trading system. His Commission 'Brice's Request' sends Kliff to Timberturner Wainwright; afterward, an Old, Freight or Trading Wagon can be built via dispatch of a comrade with Engineering skill — a wagon holds significantly more packed trade goods than the horse. Reward is a Medium Bag; the item description reads 'A medium bag that provides handy room for three extra items' — the item name and the effect 'Inventar +3' mentioned elsewhere mean the same thing, there is no contradiction. The Medium Bag is also the standard reward of the Greymane requests (Eric's, Oliver's and Morrow's Request also give it). Source: questlog API + game8."},
    {name:"Barden Middler",role:"Marshal of Hernand",region:"Hernand / Howling Hill",conf:"high",bio:"Loyal retainer of Marquis Alan Serkis; as Marshal he puts the peace of the region above everything else, per the game description, and is respected by the residents for it. questlog lists him in the House Celeste faction, Fextralife on the other hand under House Serkis. In Chapter 3 (DE 'Ein erster Schritt zum Wiederaufbau'), he awaits Kliff in the center of the new camp on Howling Hill; there, a cutscene introduces Damiane, who fled from Demeniss and is a guest of the Marquis per Fextralife. Per thegameswiki, Middler insists that she stay in the Greymane Camp for her safety. Fextralife also lists Oakshield Manor, Hernand Castle and the Gate of Calphade as locations; patch 2.01.00 fixed him disappearing after the closing sequence of Calphade. In the epilogue, he gives 'Peace in Hernand' in Hernand city. questlog lists the Solas Plate Cloak as a guaranteed drop. Also appears in Awestruck, DE 'Demenessische Delegation' and DE 'Auf zum Schlachtfeld'."},
    {name:"Valgash",role:"Leader of the Ironflame Orcs · Lord of the Gorthak Ironworks",region:"Gorthak, Delesyia",conf:"high",bio:"Per the game description, one of the three great engineers of Delesyia alongside Marni and Victor Faust, called 'Architect of War' for his mechanical masterpieces; runs the largest ironworks in all of Pywel and has long been building his own power so that neither he nor his people are manipulated by Demeniss or other forces in Delesyia. In Chapter 10, Kliff helps Gorthak against the mechanical insects (among others defending the generator in the A.T.A.G.) and follows Valgash in DE 'Meister des Eisenwerks', DE 'Schlagendes Herz' and DE 'Schattenschleier'; after the main story, Kliff talks with him in DE 'Die ewige Flamme' about the reconstruction."},
    {name:"Naira",role:"Greymane guardian · Archer ('Empress of the Bow')",region:"Greymane Camp / Hernand",conf:"high",bio:"Sentinel of the Greymanes; her archery earned her the epithet 'Empress of the Bow', per the game description. Has spent most of her life in the forest, is a survivalist and speaks as roughly and directly as Yann. Fights at Kliff's side as early as the prologue ('In Ashes'), gives DE 'Geschick im Bogenschießen' in Chapter 4 and waits in Chapter 7 with Andrew in Beighen village (DE 'Verlorenes Vertrauen'). In the camp involved in several Greymanes quests, among others DE 'Die neuen Fänge der Graumähnen' (with Andrew), DE 'Die Stimmung aufhellen' and DE 'Ein Geschmack von Heimat'."},
    {name:"Stefan Lanford",role:"Marquis of Calphade · Head of House Lanford",region:"Calphade Castle, Hernand",conf:"high",bio:"According to the game description, defends the western borderlands between Hernand and Pailune and is among the strongest in Pywel; considered an ideal commander, a longtime friend of Jian and closely tied to the Greymanes. Adoptive father of Walter Lanford. In Chapter 6, Kliff liberates Calphade Castle ('A Thousand Troops', 'All Quiet on the Front'); in Chapter 12, Lanford plans the attack on Fort Musket with him ('Precise Execution'), followed in the Epilogue by 'The Unyielding Shields'."},
    {name:"Drake Wells",role:"Duke of Demeniss · Head of House Wells",region:"Thornbriar Fortress, Demeniss",conf:"high",bio:"Loyal retainer of the royal House Thorel and, according to the game description, one of the few survivors of the Blood Coronation; openly opposes Bastier and Caliburn, who seized power in Demeniss by force. His seat is Thornbriar Fortress, a natural fortress with moats, walls and coastal cliffs. In the quest 'Demeniss Bound', he gets it back after the traitor's end (mission 'Lord of Thornbriar Fortress') and gives Kliff a hint about Myurdin. In the Epilogue, Kliff meets him in Fort Musket ('The Desert's Edge')."},
    {name:"Alustin",role:"Alchemist of Hernand Castle · Keeper of the Axiom Archive (Abyss)",region:"Hernand Castle / Abyss (Axiom Archive)",conf:"high",bio:"According to the game description, one of the four beings who preserve the balance of the Abyss: in Pywel he is known as the alchemist of Hernand Castle, but in truth he is an ancient being with mystic powers and manages the Axiom Archive in the Abyss (the German version calls it German 'Bibliothek der Vorsehung'). According to questlog, the four beings also include White Crow and Master Du; the fourth being is not named in the sources. He seeks out Kliff, whom he has been watching for a long time, and asks him for help restoring the balance between the Abyss and the surface world. Chapter 1: Kliff meets him as a disguised beggar ('Mysterious Man', Shabby Wooden Key); after 'Polar Opposites', he leads him to the Skybridge Gate in the Axiom Archive in 'Abyss Without Balance' (reward Force Palm). Chapter 4: Kliff receives his letter ('The Words of Alustin', Alustin's Letter). Dean Grundir is friends with him but holds a different view on the power of the Abyss. Fextralife additionally mentions the quest 'Crowcaller'. The Archive Records of the Hidden Ending are located in the Axiom Archive; their author remains unnamed, but belongs in terms of content to the Abyss guardians around Alustin and White Crow (see page Secrets & Lore)."},
    {name:"Beatrice Azerian",role:"Countess of House Azerian · Foster mother of Damiane",region:"Demeniss (House Azerian)",conf:"high",bio:"According to the game description, the missing countess of House Azerian: she took in the homeless Damiane and raised her like her own child. As a noble figure, she stood against the reign of terror of Caliburn and Bastier and yielded to neither blackmail nor intrigue; since her disappearance on the day of the Blood Coronation, there has been no trace of her. In the main quest 'Clue' (Chapter 8, after 'The Blood Coronation'), you play Damiane: in the underground prison of Demeniss (questlog mission 'Investigate the underground area', in which the lore entry on Beatrice is unlocked), you find her dead in the last cell according to the main quest entry 'Clue'; the lore entry itself still speaks of her disappearance. The 'swordmaster' mentioned in Damiane's bio is not named there; whether he is the same person as Beatrice is not confirmed. questlog lists her in the faction House Azerian."},
    {name:"Dean Grundir",role:"Dean of the Scholastone Institute",region:"Scholastone Institute, Hernand",conf:"high",bio:"According to the game description, the dean of the Scholastone Institute: an inquisitive scholar who pursues exploration and reflection with academic passion. He is friends with Alustin, but there are ideological tensions between them, because Grundir wants the power of the Abyss to become safely usable for everyone. Chapter 4 ('The Price of Knowledge'): in 'On the Right Path', he waits in a blue-and-white robe on the Institute's bridge (if he refuses to talk, the Scholastone Uniform helps); 'Spire of the Stars' is about the Key to the Spire of the Stars, and 'Casted Shadow' begins as an automatic cutscene conversation after 'Obsession and Madness' (reward 10x Honey Tea). questlog lists him in the faction Scholastone Institute."},
    {name:"Leon Roberts",role:"Count of Hernand · Head of House Roberts",region:"Bluemont Manor, City of Hernand",conf:"high",bio:"According to the game description, count and head of House Roberts, a merchant family with a long tradition. He owns various businesses, including fruit wine warehouses and quarries, and led the family to great prosperity through his management skills; with his resources and trade network, he contributes significantly to the development of the territory. He is the quest giver of the House Roberts faction quests against the Bleed Bandits: 'Troubled Count' (retake the Karin Quarry; Steward Erich), 'The Count's Honor', 'Strange Red Smoke' and 'The Crimson Nightmare' (Fort Perwin); 'Dissipated Smoke' ends with the report to him at the Hook Rapids (details under Factions)."},
    {name:"Victor Faust",role:"Lord of Dewhaven · one of the three great engineers of Delesyia",region:"Dewhaven, Delesyia",conf:"medium",bio:"According to the game description, the lord of Dewhaven and one of the three great engineers who lead Delesyia together with Marni and Valgash: a renowned scholar and inventor who is passionately devoted to research, but firmly convinced that machines are only tools to help people — people must always come first. questlog lists him in the faction Ironwheel of Dewhaven (production and engineering guild, see Factions). A story role of his own is not recorded in the evaluated sources."},
    {name:"Marni",role:"Ruler of Delesyia · Inventor of the Visiones",region:"Delesyia (Strange Manor / Delesyia Castle)",conf:"high",bio:"According to the game description, ruler of Delesyia and one of the three great engineers alongside Faust and Valgash; he advanced Delesyia with astonishing inventions, including the Visiones, but lately showed strange behavior — he concentrated on weapons development and kept himself hidden. Story spoilers (Chapter 11, quest 'Brave New World', chapter name 'Truth and Reality'): in 'The City of Steel', a figure sits on the throne of Delesyia Castle whose escort and soldiers all wear Visiones; it throws Kliff into the dungeon. A mysterious ally makes the escape possible ('At a Crossroads') and asks him to come to the Strange Manor in eastern Delesyia ('Strange Manor', 'Fortress Keys'); there, in 'Truth and Lies', he reveals himself as the real Marni: H.A.L.L., the entity currently ruling Delesyia, is his own cloned consciousness that has gotten out of control. He asks for help destroying H.A.L.L. and explains how to destroy the Flying Fortress Orbian. According to Archive Entry #48, a man named Marni appeared at Kliff's side at some point, introduced too much technology into the world and made the path to Umbra more complicated."}
  ],
  antagonists:[
    {name:"Myurdin",role:"Main antagonist · Leader of the Black Bear Forces",region:"Hills of No Return / Ashclaw Keep",conf:"high",bio:"Cruel attacker with the conviction that only the powerful deserve everything; according to the game description, there are only rumors about his origin. According to PlayStation LifeStyle, his Black Bears killed Jian in a surprise attack; by treacherous means he crushed the Greymanes, and his troops burned down their camp at the Nas River. Appears later as 'Lava Myurdin' (Chapter 7, Ashclaw Keep) and as 'Myurdin, the Avatar of Umbra' (Chapter 12)."},
    {name:"Kailok the Hornsplitter",role:"Tyrant at the head of the Goldleaf Merchant Guild",region:"Goldleaf Guildhouse, Hernand",conf:"high",bio:"According to the game description, as a child he was weak and pale and was therefore bullied, until an artifact he discovered by chance gave him enormous strength — enough to split ox horns with the draft of his sword. Exerts his influence over Hernand in league with corrupt officials and bandits and leads the guild with blood and violence. Shakatu asks Kliff to challenge him to a Rakkash (goblin duel) and kill him — boss fight in the Goldleaf Guildhouse; afterwards Shakatu takes over the guild."},
    {name:"Ludvig",role:"Leader of the Lonely Jackals",region:"Pailune Castle, Pailune",conf:"high",bio:"According to the game description, already notorious as an opportunist before; after Jian's fall he changed drastically, sticks with the strong and dreams of rising to the top over those he betrayed. Fextralife describes him as a barbarian with a vision similar to Myurdin's. Boss in Chapter 7 (Pailune Castle); before the second phase 'Awakened Ludvig', he uses a 'secret power' according to Fextralife. Later fights again as 'One-Armed Ludvig'."},
    {name:"Gabriel Caliburn",role:"Corrupt Duke of Demeniss · Head of House Caliburn",region:"Demeniss",conf:"high",bio:"Came to power through a massacre of King Thorel's loyalists; accompanied by his lieutenant Lucian Bastier. Appears later as 'Corrupted Caliburn' (Chapter 12). Boss."},
    {name:"Lucian Bastier",role:"Grand General of Demeniss · Leader of the Righteous Inquisitors",region:"Demeniss",conf:"high",bio:"Caliburn's loyal confidant. According to the game description, he comes from humble origins and seized power by murdering rivals; Caliburn caught him doing it, but recruited him instead of punishing him. As Grand General, he leads the Righteous Inquisitors and paves Caliburn's way with blood. Boss in Chapter 8 (Spire of Clockwork) with second phase 'Awakened Lucian Bastier'."},
    {name:"Draven the Crowcaller",role:"Leader of the Crow Brothers",region:"Demeniss / The Abyss (Crow's Nest)",conf:"high",bio:"According to the game description, son of Hexe Marie, the 'Black Witch', who took him in as her own child because of his talent; he turned to the power of darkness, but always remained fixated on his mother's love. According to Fextralife, wants to release the evil souls from the sealed 'Heaven's Gate' in order to rule over a world full of fear and chaos. Boss: first encounters at the Muckroot Ranch and in the Church of West Demeniss, final fight in the Crow's Nest in the Abyss (Chapter 5)."},
    {name:"Walter Lanford",role:"Leader of the Bleed Bandits · Adopted son of House Lanford",region:"Hernand - Fort Warspike",conf:"high",bio:"Orphan, adopted by Marquis Stefan Lanford and groomed as heir; out of deep insecurity about his status, he left House Lanford and founded the Bleed Bandits, who serve only him. Master marksman with a double-barreled rifle; boss in the House Serkis questline ('Name Written in Blood', Fort Warspike). Drops among others Dane Shotgun."},
    {name:"Marzu",role:"Herald of the Faceless (German: Majru)",region:"Crimson Desert (The Faceless)",conf:"medium",bio:"Per the game description, the Herald of the Faceless: he speaks only in the name of the Faceless and is not their leader. The Faceless have left their past behind, live nameless and hide their faces behind masks; when his mask fell and his name became known, Majru did not choose death but became their messenger. The faction's leader is The Masked Liberator (boss, Fort Manub) per questlog. In the German game text he is called Majru. Drops per questlog among others Full Copper Pouch, Wine, Cheese, Jade and jewelry; location not recorded."},
    {name:"Gazrak",role:"Leader of the Helms",region:"Crimson Desert (Raids bis Demeniss/Delesyia)",conf:"medium",bio:"Per the game description, leader of the Helms: he raided Demeniss and Delesyia, kidnapped mechanical engineering scholars and stole their technologies, turning the Helms from an ordinary bandit gang into a fearsome organization. He roams the wasteland on the Desert Marauder, the Helms' exclusive weapon. Drops per questlog among others Recipe: Grilled Meat Steak, Lubricant, Gunpowder, Cogwheel and Bundle of Bullets; a fixed location is not recorded (faction see page Enemies: The Helms)."}
  ],
  merchants:[
    {name:"Oliver",role:"Camp dyer (Dyehouse)",region:"Greymane Camp",conf:"high",bio:"Runs the dye stand in the west of Howling Hill near the farm. Comes to the camp through the Greymane questline 'Solid Foundation', specifically through 'A Rumor at the Inksworth Bindery', together with Eric and Connor. Dyes clothing and horse in already found colors. Own commission 'Oliver's Request' (3 Rosemary from the Hernand Highlands, Medium Bag)."},
    // Ronnie am 22.08.2026 nachgetragen (Recherche mit adversarialer Gegenpruefung; Quellen Fextralife, VULKK, game8, camzillasmom, GameRant).
    // Brice steht bei den Verbuendeten und nicht hier, weil er nichts verkauft, sondern das Wagon Management Office fuehrt.
    // Eric bleibt bewusst NICHT eingetragen: Fextralife fuehrt ihn als Dyehouse-Betreiber, game8 als Barbier mit anderem Freischaltweg
    // — echter Widerspruch zwischen zwei etablierten Quellen, nicht durch Vermutung aufloesbar.
    {name:"Ronnie",role:"Cook & Food Shop Vendor (Greymane camp)",region:"Greymane Camp / Howling Hill",conf:"high",bio:"Cook of the Greymanes; per his game description he bears full responsibility for provisions and recently took on a boy named Jonny as an apprentice. First encounter at Glenbright Farm together with Brice and Tranan; afterwards he runs the Base Camp Food Shop at the campfire in the camp. His stand combines the functions of Grocer, Butcher and tavern and can be expanded through a trade contract from Dahlia. Own commission 'Ronnie's Request': after Carl's and Ross's Request, 5× Marbled Meat for a feast, reward Medium Bag plus Trust and Contribution EXP. When moving to Pailune, the Special Cooking Tool replaces his cooking pot (confirmed only at VULKK). Not to be confused with Ronald, a separate NPC with his own request."},
    {name:"Rhett",role:"Weapon & equipment Vendor ('The Artist of Iron')",region:"Hernand Equipment Shop",conf:"high",bio:"Equipment vendor of Hernand; per the game description a gifted master of ironworking from youth ('The Artist of Iron') and constantly searching for high-quality ores. Shop per Fextralife in the City of Hernand, directly in front of Tina's tailor shop. Stock per questlog among others ammunition, ores, Small Bag, Blueprint: Grindstone, weapons (Bekker series, Rhett's Longsword, Jemel Pistol), plate armors (Canta, Baltheon) and the Equipment Supply Contract - Hernand."},
    {name:"Patrigio",role:"Secret traveling Vendor",region:"Hernand (nachts, zufällig)",conf:"high",bio:"Vendor with special wares, hard to find at night; appears among others west of the Kilnden Workshop and near the Springtide Mill."},
    {name:"Tina",role:"Tailor",region:"Hernand Tailor's Shop",conf:"high",bio:"Tailor of Hernand; per the game description, after years in the business she serves traditional as well as modern styles. Shop per Fextralife in the City of Hernand. Stock per questlog among others clothing and caps (Hernandian Attire, Hernandian Cloak, Cloth Caps), leather and cloth armors (Duskfang, Vildyne) and the Outfit Supply Contract - Hernand."},
    {name:"Alden",role:"General goods Vendor (Provisioner)",region:"Hernand Provisioner's Shop",conf:"high",bio:"General goods vendor of the City of Hernand; per the game description sociable and more interested in chatting than selling. Stock per questlog among others Small Bag, tools (Fishing Rod, Shovel, Pickaxe, Logging Axe, Lantern), household goods, blueprints for furnishings and the Provisions Supply Contract - Hernand."},
    {name:"Merton",role:"Stable keeper",region:"Hernand Stable",conf:"high",bio:"Stable master of Hernand; per the game description an outstanding rider who served as a courier for House Celeste in his youth and now, in retirement, runs the stables near Hernand Castle (Hernand Stable in the City of Hernand)."},
    {name:"Tranan",role:"Quartermaster & equipment Vendor (Greymane member)",region:"Greymane Camp / Howling Hill",conf:"high",bio:"Quartermaster of the Greymanes; per the game description his ironwork is among the best in all of Pywel, he is loud, generous and extremely meticulous — anyone who treats a weapon from his forge carelessly will feel his sharp tongue. Per Fextralife he runs the Base Camp Equipment Shop in Greymane Camp on Howling Hill. His stock comprises over 100 items per questlog (ammunition, ores, weapons and armors) and also includes pieces from the shops of regional vendors such as Kathor, Temir, Khron, Leore and Nork. The regional Equipment Supply Contracts (item text: 'permits the purchase of … equipment'; knowledge entry: supplier is the vendor, customer 'The Greymanes') are available per questlog among others from Rhett (Hernand), Temir (Calphade), Kathor (Demeniss), Khron (Tariv), Leore (Delesyia), Nork (Kharonso), Gunter (Pailune) and Helmett (Stronghelm Forge, armor workshop of House Elemore; 1,820 Copper). Further contracts (selection): Dahlia (Food Supply Contract - Hernand), Grana (Food Supply Contract - Kharonso, innkeeper at Kharonso Inn) and Elise (Outfit Supply Contract - Tariv, tailor of Tariv; the contract is also given out for the mission 'Bring the wine'). How exactly the contracts expand Tranan's camp stock is not confirmed verbatim in the sources."},
    {name:"Kathor",role:"Equipment Vendor · Demeniss",region:"Demeniss",conf:"medium",bio:"Equipment vendor of Demeniss; per the game description, thanks to extensive combat experience from before his vendor life, he recommends fitting weapons and occasionally demonstrates his skill. Stock per questlog: ammunition (Arrow, Bullet, Small Cannonball), ores, Leather Armors of the World, Vol. I, Blueprint: Anvil, Demenissian weapons and armors and the Equipment Supply Contract - Demeniss, which per its item description permits the purchase of Demenissian equipment. Per mapmaster.io he stands in front of a building in the middle of the city (guide 'Equipment Shop': 'middle of the city', region Demeniss); the source does not say which city is meant."},
    {name:"Temir",role:"Equipment Vendor · Calphade",region:"Thalwynd, Hernand (Calphade)",conf:"medium",bio:"Equipment vendor of Calphade; per the game description he researches how to make weapons lighter without losing power and likes to display his wares conspicuously. Stock per questlog: ammunition, ores, Shields of the World, Vol. I and II, Unyielding Warrior plate armor, Balton and Thalwynd weapons and shields, Lanford Large Shield, shotguns (Mortimer, Metilbahm) and the Equipment Supply Contract - Calphade. Per mapmaster.io he runs the Thalwynd Equipment Shop in the village of Thalwynd."},
    {name:"Quentin",role:"Equipment Vendor · White Mountains outpost",region:"White Mountains (Außenposten)",conf:"medium",bio:"Equipment vendor at the outpost in the White Mountains; per the game description a master pupil of Rekel, the shield Blacksmith of Calphade. His wanderlust often leaves the shop unattended, and he collects curiosities from the White Mountains. Stock per questlog: ores, shields (Rekel Large Shield, Deer King's Shield, Tardik Shield among others) and equipment of the 'of the Fallen Kingdom' and 'of the Shadows' series. No Supply Contract."},
    {name:"Leore",role:"Equipment Vendor · Delesyia",region:"Delesyia",conf:"medium",bio:"Equipment vendor of Delesyia with a shop in the heart of a machine-shaped city; per the game description convinced he can craft equipment more refined than any machine, and secretly heavily dependent on his friend, the Blacksmith Renier. Stock per questlog: ammunition, ores, Plate Armors of the World, Vol. I, Ferman plate armor, Delesyian weapons (among others Delesyian Musket, Marni Musket, Electro-Mecha weapons) and the Equipment Supply Contract - Delesyia. Per mapmaster.io on the south side of Delesyia."},
    {name:"Khron",role:"Equipment Vendor · Tariv",region:"Tariv, Demeniss",conf:"high",bio:"Equipment vendor in the wizard village of Tariv (per mapmaster.io at the south entrance); per the game description only moderately gifted as a wizard but outstanding as a weaponsmith: he makes equipment for other wizards and holds rites from time to time for those fallen in battle. Stock per questlog: ammunition, ores, Accessories of the World, Vol. II, staves (Shaman's Staff, Dark Worshiper's Staff among others), Icewing and Frostcursed plate armor and the Equipment Supply Contract - Tariv."},
    {name:"Nork",role:"Equipment Vendor · Kharonso",region:"Kharonso, Hernand",conf:"high",bio:"Equipment vendor in the troll village of Kharonso behind the southwestern mountains of Hernand (per mapmaster.io near an excavation site in Hernand); per the game description he combines traditional craftsmanship with academic knowledge, and the beeswax used for refining comes from a nearby apiary. Stock per questlog: ammunition, ores, Ranged Weapons of the World - Guns, Vol. I, Bekker weapons, Scholastone Uniform, Runewalker Shield and the Equipment Supply Contract - Kharonso."},
    {name:"Ronan",role:"Back Alley Vendor · Buyer for the Beggars' Alliance",region:"Hernand - Communal Training Grounds",conf:"medium",bio:"Back-alley vendor at the Communal Training Grounds, a training hall in the slums run by a strict swordsman. Per the game description, the Beggars' Alliance avoids trading in stolen goods so as not to be seen as a criminal organization, but entrusts ownerless antiques to Ronan, who knows how to keep business within limits. Stock per questlog: ammunition (including Poison Arrow), provisions, Key, Mask, Disguise Cloak, Camouflage Outfit, Sunset Reed gear, Hollow Visage and Fine Fishing Rod Blueprint."},
    {name:"Brek",role:"Back Alley Vendor · Demeniss",region:"Demeniss",conf:"medium",bio:"Back-alley vendor in Demeniss; per the game description, he was hunted by the Righteous Inquisitors for unknown reasons but keeps doing business undeterred. Stock per questlog: ammunition (including Explosive Arrow), provisions, Key, Mask, Disguise Cloak, Camouflage Outfit, Alchemy Formula: Astrid's Elixir, Knight-of-Carnage and Condemner plate armor, Mace of Ambition and Caliburn's Mercy Pistol. Per mapmaster.io (Back-Alley Shop list), he stands next to a rock at the castle wall in Demeniss; the town is not named there."},
    {name:"Dahlia",role:"Innkeeper of Hernand Inn · Food shop and recipe vendor",region:"Hernand Inn, City of Hernand",conf:"high",bio:"Innkeeper of Hernand; per the game description, her tavern is always visited by travelers and Freeswords, but where many come and go, there are also people who skip out on their bill, which worries her greatly. Per Fextralife, the Hernand Inn is in the center of the City of Hernand near the tailor, forge and equipment shop. Stock per questlog: Small Bag (50 Copper), basic food (Water, Bread, Beer, Cheese, Jerky, Wine, Fruit Tea, Fruit Juice), hot dishes (among others Braised Fish, Pickled Vegetables, Pan-Fried Rice Cakes, Fish Stew, Bird Soup) and the recipes Pickled Vegetables, Braised Fish and Pan-Fried Rice Cakes. She also sells the Food Supply Contract - Hernand (1,053 Copper); per the item text, it allows the purchase of Hernandian dishes, and the associated knowledge entry names her as the supplier and the Greymanes as customers. Fextralife lists it as Food Trade Agreement, which is only unlocked at maximum trust."},
    {name:"Conrad",role:"Greymane carpenter (furniture maker) and Vendor",region:"Greymane Camp",conf:"medium",bio:"Carpenter of the Greymanes; per the game description, a spirited young man who acts impulsively rather than brooding for long, often causing chaos but not letting himself be discouraged (he is convinced that it will work next time). Own commission 'Conrad's Request': He wants the craft secret of the best bed; Kliff is to ask a scholar at the Scholastone Institute about it and deliver the secret (reward Medium Bag). Stock per questlog (over 25 items): dishes (e.g. Satisfying Fish Porridge, Hearty Steamed Seafood), the finished elixirs Apollonia's and Freya's Elixir (300 Copper each), Recipe: Pickled Vegetables, cloth armor (among others Fundamentalist's, Antumbra and Demenissian Rebel), Blazing Spear (1,300 Copper), Runewalker Shield (1,057 Copper), Spring Green Dye and pet housing. Where exactly in the camp his stand is located is not recorded."},
    {name:"Grimnir",role:"Master craftsman of Kilnden Workshop · Kuku Blacksmith",region:"Kilnden Workshop, Hernand",conf:"high",bio:"Per the game description, a master of the Kilnden Workshop who stands out in Hernand for his Visione, which is rare there: a brilliant engineer who restored the Kuku pot solely from the ancient image in a memory fragment, but whose arrogant and egocentric manner often makes him create obstacles for himself. For repairing the generator and kiln, he promises Kliff an iron pot (mission 'The Mysterious Pot', Chapter 4; unlocks the Kuku workshop). Kuku items and packs are crafted at his workshop and upgraded with Sanctum Cores (details on the page Locations & Bells: Kilnden Workshop); per questlog, he also crafts ammunition (Arrow, Bullet, Small Cannonball, Poison Arrow), jewelry and numerous armors, including The Masked Liberator's, Blackwing and Skyblazer."}
  ]
};
