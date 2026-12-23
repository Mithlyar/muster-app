var e=`{
  "schemaVersion": 1,
  "id": "AEL-BOK",
  "name": "Blades Of Khaine",
  "faction": "AEL",
  "archetypes": [
    "Seek And Destroy",
    "Security",
    "Recon",
    "Infiltration"
  ],
  "description": "Athletic, graceful and utterly lethal, the Aeldari warriors that comprise Blades of Khaine kill teams come together to undertake missions of utmost importance on behalf of their craftworlds. They are dispatched to sever specific strands of fate, ensuring that terrible events they have foreseen never come to pass.",
  "composition": "A BLADES OF KHAINE KillTeam is composed of:\\n\\n- 1 BLADES OF KHAINE operative selected from the following list:\\n  - DIRE AVENGER EXARCH with one of the following options:\\n    - Shuriken catapult; fists\\n      - Twin shuriken catapult; gun butts\\n    Or one option from each of the following:\\n    - Diresword or power weapon\\n      - Shuriken pistol or shimmershield\\n  - HOWLING BANSHEE EXARCH with one of the following options:\\n    - Mirrorswords\\n      - Shuriken pistol; executioner\\n      - Shuriken pistol; power weapon\\n      - Shuriken pistol; triskele\\n      - Triskele; power weapon\\n  - STRIKING SCORPION EXARCH with one of the following options:\\n    - Shuriken pistol; biting blade\\n      - Shuriken pistol; scorpion’s claw & chainsword\\n      - Twin shuriken pistols; twin chainswords\\n- 7 BLADES OF KHAINE operatives selected from the following list:\\n  - DIRE AVENGER WARRIOR\\n  - HOWLING BANSHEE WARRIOR\\n  - STRIKING SCORPION WARRIOR",
  "factionRules": [
    {
      "id": "AEL-BOK-DAX-A-DAAT",
      "name": "Aspect Techniques",
      "text": "- You cannot use more than one ASPECT TECHNIQUE per activation or counteraction.\\n- You cannot use each ASPECT TECHNIQUE more than once per turning point.\\n- If every friendly BLADES OF KHAINE operative selected for deployment has the same Aspect keyword (e.g. STRIKING SCORPION), you cannot use each ASPECT TECHNIQUE more than twice per turning point (instead of once).\\n\\n##### Dire Avenger Aspect Techniques\\n**The Slicing Hurricane**\\n\\nUse this ASPECT TECHNIQUE when a friendly DIRE AVENGER operative is performing the Reposition action.\\nThat operative can perform the Shoot action during that action (it must do so in a location it can be placed, and any remaining move distance it had from that Reposition action can be used after it does so).\\nYou must select its shuriken catapult, shuriken pistol or twin shuriken catapult for that Shoot action.\\n\\n**Death Of A Thousand Blades**\\n\\nUse this ASPECT TECHNIQUE when a friendly DIRE AVENGER operative is performing the Shoot action and you select a shuriken catapult or twin shuriken catapult.\\nUntil the end of that action, that weapon has the Torrent 2\\" weapon rule, but you cannot select more than one secondary target.\\n\\n**Vigilance Of The Avenger**\\n\\nUse this ASPECT TECHNIQUE when a friendly DIRE AVENGER operative is performing the Shoot action and you select a shuriken catapult or twin shuriken catapult. Until the end of that action, that weapon has the Lethal 5+ weapon rule.\\n\\n**Unstinting, Immovable**\\n\\nUse this ASPECT TECHNIQUE when an operative is shooting a friendly DIRE AVENGER operative, and you’ve rolled two or more fails. You can discard one of them to retain the other as a normal success instead.\\n\\n**Raging Heat Of The Dying Flame**\\n\\nUse this ASPECT TECHNIQUE during a friendly DIRE AVENGER operative’s activation. Until the start of that operative’s next activation, you can ignore any changes to its stats from being injured (including its weapons’ stats)."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "AEL-BOK-DAX",
      "name": "Dire Avenger Exarch",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 9,
      "keywords": [
        "BLADES OF KHAINE",
        "ALEDARI",
        "ASURYANI",
        "LEADER",
        "DIRE AVENGER",
        "EXARCH"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-BOK-DAX-SC",
          "name": "Shuriken Catapult",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-DAX-SP",
          "name": "Shuriken Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-DAX-TSC",
          "name": "Twin Shuriken Catapult",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Ceaseless",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-DAX-DS",
          "name": "Diresword",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Lethal 5+",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-DAX-F",
          "name": "Fists",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": []
            }
          ]
        },
        {
          "id": "AEL-BOK-DAX-GB",
          "name": "Gun Butts",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        },
        {
          "id": "AEL-BOK-DAX-PW",
          "name": "Power Weapon",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-BOK-DAX-A-DT",
          "name": "Defence Tactics",
          "text": "Whenever this operative contests an objective marker or one of your mission markers, or whenever it’s shooting an enemy operative that does, this operative’s weapons have the Balanced weapon rule."
        },
        {
          "id": "AEL-BOK-DAX-A-EX",
          "name": "Exarch",
          "text": "This operative can perform two Fight or two Shoot actions during its activation."
        },
        {
          "id": "AEL-BOK-DAX-A-SS",
          "name": "Shimmershield",
          "text": "Whenever an operative is shooting a friendly BLADES OF KHAINE operative that’s visible to and within 2\\" of this operative, ignore the Piercing weapon rule. This operative only has this rule if you select the shimmershield weapon option."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-BOK-DAX-SC",
            "AEL-BOK-DAX-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-BOK-DAX-TSC",
            "AEL-BOK-DAX-GB"
          ],
          "choose": []
        },
        {
          "fixed": [],
          "choose": [
            [
              [
                "AEL-BOK-DAX-DS"
              ],
              [
                "AEL-BOK-DAX-PW"
              ]
            ],
            [
              [
                "AEL-BOK-DAX-SP"
              ],
              []
            ]
          ]
        }
      ]
    },
    {
      "id": "AEL-BOK-HBX",
      "name": "Howling Banshee Exarch",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 9,
      "keywords": [
        "BLADES OF KHAINE",
        "ALEDARI",
        "ASURYANI",
        "LEADER",
        "HOWLING BANSHEE",
        "EXARCH"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-BOK-HBX-SP",
          "name": "Shuriken Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-HBX-TSK",
          "name": "Triskele",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Range 8\\"",
                "Torrent 2\\"",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-HBX-EXE",
          "name": "Executioner",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/7",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-HBX-MS",
          "name": "Mirrorswords",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Lethal 5+",
                "Ceaseless"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-HBX-PW",
          "name": "Power Weapon",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-HBX-TSKM",
          "name": "Triskele",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-BOK-HBX-A-BM",
          "name": "Banshee Mask",
          "text": "Whenever this operative is fighting, worsen the Hit stat of the enemy operative’s melee weapons by 1. This isn’t cumulative with being injured."
        },
        {
          "id": "AEL-BOK-HBX-A-EX",
          "name": "Exarch",
          "text": "This operative can perform two Fight or two Shoot actions during its activation."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-BOK-HBX-MS"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-BOK-HBX-SP",
            "AEL-BOK-HBX-EXE"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-BOK-HBX-SP",
            "AEL-BOK-HBX-PW"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-BOK-HBX-SP",
            "AEL-BOK-HBX-TSK",
            "AEL-BOK-HBX-TSKM"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-BOK-HBX-TSK",
            "AEL-BOK-HBX-TSKM",
            "AEL-BOK-HBX-PW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-BOK-SSX",
      "name": "Striking Scorpion Exarch",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 9,
      "keywords": [
        "BLADES OF KHAINE",
        "ALEDARI",
        "ASURYANI",
        "LEADER",
        "STRIKING SCORPION",
        "EXARCH"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-BOK-SSX-SP",
          "name": "Shuriken Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-SSX-TSP",
          "name": "Twin Shuriken Pistols",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Ceaseless",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-SSX-BB",
          "name": "Biting Blade",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "5/6",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-SSX-TCS",
          "name": "Twin Chainswords",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Ceaseless",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-SSX-SCC",
          "name": "Scorpion's Claw and Chainsword",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Brutal",
                "Lethal 5+"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-BOK-SSX-A-EX",
          "name": "Exarch",
          "text": "This operative can perform two Fight or two Shoot actions during its activation."
        },
        {
          "id": "AEL-BOK-SSX-A-MB",
          "name": "Mandiblasters",
          "text": "Whenever this operative performs the Fight action, at the start of the Roll Attack Dice step, you can use this rule. If you do, inflict 2 damage on the enemy operative in that sequence."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-BOK-SSX-SP",
            "AEL-BOK-SSX-BB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-BOK-SSX-SP",
            "AEL-BOK-SSX-SCC"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-BOK-SSX-TSP",
            "AEL-BOK-SSX-TCS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-BOK-DAW",
      "name": "Dire Avenger Warrior",
      "move": "7\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "BLADES OF KHAINE",
        "ALEDARI",
        "ASURYANI",
        "DIRE AVENGER",
        "WARRIOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-BOK-DAW-SC",
          "name": "Shuriken Catapult",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-DAW-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-BOK-DAW-A-DT",
          "name": "Defence Tactics",
          "text": "Whenever this operative contests an objective marker or one of your mission markers, or whenever it’s shooting an enemy operative that does, this operative’s weapons have the Balanced weapon rule."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-BOK-DAW-SC",
            "AEL-BOK-DAW-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-BOK-HBW",
      "name": "Howling Banshee Warrior",
      "move": "7\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "BLADES OF KHAINE",
        "ALEDARI",
        "ASURYANI",
        "HOWLING BANSHEE",
        "WARRIOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-BOK-HBW-SP",
          "name": "Shuriken Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-HBW-PW",
          "name": "Power Weapon",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-BOK-HBW-A-BM",
          "name": "Banshee Mask",
          "text": "Whenever this operative is fighting, worsen the Hit stat of the enemy operative’s melee weapons by 1. This isn’t cumulative with being injured."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-BOK-HBW-SP",
            "AEL-BOK-HBW-PW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-BOK-SSW",
      "name": "Striking Scorpion Warrior",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "BLADES OF KHAINE",
        "ALEDARI",
        "ASURYANI",
        "STRIKING SCORPION",
        "WARRIOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-BOK-SSW-SP",
          "name": "Shuriken Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-BOK-SSW-CS",
          "name": "Chainsword",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-BOK-SSW-A-MB",
          "name": "Mandiblasters",
          "text": "Whenever this operative performs the Fight action, at the start of the Roll Attack Dice step, you can use this rule. If you do, inflict 2 damage on the enemy operative in that sequence."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-BOK-SSW-SP",
            "AEL-BOK-SSW-CS"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "AEL-BOK-S-DOD",
      "name": "Dance Of Death",
      "text": "Select two friendly BLADES OF KHAINE operatives visible to and within 6\\" of each other. Remove them both from the killzone and set them back up in each other’s previous locations (in other words, swap their positions).",
      "kind": "strategy"
    },
    {
      "id": "AEL-BOK-S-FW",
      "name": "Forewarned",
      "text": "Whenever an operative is shooting a ready friendly BLADES OF KHAINE operative, you can re-roll any of your defence dice results of one result (e.g. results of 2).",
      "kind": "strategy"
    },
    {
      "id": "AEL-BOK-S-KV",
      "name": "Khaine's Vengeance",
      "text": "Whenever a friendly BLADES OF KHAINE operative is shooting an expended enemy operative, that friendly operative’s ranged weapons have the Ceaseless weapon rule.\\n**Ceaseless:** Can re-roll any or all results of one value (e.g. all results of 2)",
      "kind": "strategy"
    },
    {
      "id": "AEL-BOK-S-RP",
      "name": "Ruthless Poise",
      "text": "Whenever a friendly BLADES OF KHAINE operative is fighting a ready enemy operative, that friendly operative’s melee weapons have the Ceaseless weapon rule.\\n**Ceaseless:** Can re-roll any or all results of one value (e.g. all results of 2)",
      "kind": "strategy"
    },
    {
      "id": "AEL-BOK-T-BW",
      "name": "Bladewind",
      "text": "Use this firefight ploy during a friendly BLADES OF KHAINE operative’s activation. During that activation, that operative can perform two Fight actions.",
      "kind": "firefight"
    },
    {
      "id": "AEL-BOK-T-CON",
      "name": "Contempt",
      "text": "Use this firefight ploy when a friendly BLADES OF KHAINE operative is retaliating or an enemy operative is shooting it, after your opponent rolls their attack dice, but before re- rolls.\\nUntil the end of the sequence, your opponent cannot re-roll their attack dice (if your opponent declared the use of any firefight ploys during that sequence that would allow them to re-roll,\\nthat ploy is cancelled and the CP spent on it is refunded).",
      "kind": "firefight"
    },
    {
      "id": "AEL-BOK-T-FL",
      "name": "Fading Light",
      "text": "Use this firefight ploy during a friendly BLADES OF KHAINE operative’s activation, before or after it performs an action. During that activation, that operative can perform the Fall Back action for 1 less AP.",
      "kind": "firefight"
    },
    {
      "id": "AEL-BOK-T-SF",
      "name": "Starfall",
      "text": "Use this firefight ploy during a friendly BLADES OF KHAINE operative’s activation. During that activation, that operative can perform two Shoot actions.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "AEL-BOK-ROP",
      "name": "Rune Of Prophecy",
      "text": "Once per battle, after rolling off to decide initiative, you can add D3 to, or subtract D3 from, your result."
    },
    {
      "id": "AEL-BOK-ROS",
      "name": "Rune Of Shielding",
      "text": "Once per battle, when an attack dice inflicts Normal Dmg on a friendly BLADES OF KHAINE operative, you can ignore that inflicted damage."
    },
    {
      "id": "AEL-BOK-ROF",
      "name": "Rune Of Foresight",
      "text": "When this equipment is revealed, roll one D3. In the Strategy phase of the turning point equal to the result, you gain 1 additional CP."
    },
    {
      "id": "AEL-BOK-WBT",
      "name": "Wraithbone Talisman",
      "text": "Once per turning point, when a friendly BLADES OF KHAINE operative is shooting, fighting or retaliating, if you roll two or more fails, you can discard one of them to retain another as a normal success instead."
    }
  ],
  "size": 8
}
`;export{e as default};