var e=`{
  "schemaVersion": 1,
  "id": "VOT-HKS",
  "name": "Hearthkyn Salvagers",
  "faction": "VOT",
  "archetypes": [
    "Recon",
    "Security"
  ],
  "description": "Highly adept warriors and explorers of wrecked voidships and abandoned space stations, Hearthkyn Salvagers are tasked with identifying valuable material and marking it for later retrieval.\\nHeavily armed and utterly resolute, Hearthkyn Salvager kill teams seize and defend such claims with the steadfast determination typical of the Kin.",
  "composition": "A HEARTHKYN SALVAGERS KillTeam is composed of:\\n\\n- 1 HEARTHKYN SALVAGER THEYN operative with one option from each of the following:\\n  - Autoch-pattern bolt pistol, Autoch-pattern bolter, bolt revolver, EtaCarn plasma pistol, ion blaster or ion pistol\\n  - Concussion gauntlet or plasma weapon\\n- 9 HEARTHKYN SALVAGER operatives selected from the following list:\\n  - DÔZR\\n  - FIELD MEDIC\\n  - GRENADIER\\n  - JUMP PACK WARRIOR\\n  - KINLYNK*\\n  - KOGNITÂAR*\\n  - LOKÂTR*\\n  - LUGGER*\\n  - WARRIOR*\\n  - GUNNER with one of the following options:\\n    - EtaCarn plasma beamer; fists\\n    - HYLas auto rifle; fists\\n    - HYLas rotary cannon; fists\\n    - L7 missile launcher; fists\\n    - Magna rail rifle; fists\\n\\nOther than GUNNER and WARRIOR operatives, your kill team can only include each operative on this list once.\\n\\nYour kill team can only include up to three GUNNER operatives (each must have a different option).\\n\\n*With one of the following options:\\n\\n- Autoch-pattern bolter; fists\\n- Ion blaster; fists",
  "factionRules": [
    {
      "id": "VOT-HKS-TH-A-GRU",
      "name": "Grudge",
      "text": "Whenever an enemy operative incapacitates a friendly HEARTHKYN SALVAGER operative, that enemy operative gains one of your Grudge tokens for the battle.\\nWhenever a friendly HEARTHKYN SALVAGER operative is shooting against, fighting against or retaliating against an enemy operative,\\nfor each of your Grudge tokens that enemy operative has, you can retain one of your normal successes as a critical success instead (including any normal successes already retained as a result of the Accurate weapon rule).\\nNote that Grudge tokens are not removed when you do this."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "VOT-HKS-TH",
      "name": "Hearthkyn Theyn",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 9,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "LEADER",
        "THEYN"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-TH-APBP",
          "name": "Autoch-Pattern Bolt Pistol",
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
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-TH-APB",
          "name": "Autoch-Pattern Bolter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-TH-BR",
          "name": "Bolt Revolver",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-TH-ECPP",
          "name": "EtaCarn Plasma Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\"",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-TH-IB",
          "name": "Ion Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-TH-IP",
          "name": "Ion Pistol",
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
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-TH-CG",
          "name": "Concussion Gauntlet",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "5/7",
              "rules": [
                "Brutal",
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-TH-PW",
          "name": "Plasma Weapon",
          "type": "melee",
          "default": false,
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
          "id": "VOT-HKS-TH-A-EOTA",
          "name": "Eye Of The Ancestors",
          "text": "**STRATEGIC GAMBIT** if this operative is in the killzone. Select one enemy operative, or up to two enemy operatives if three or more friendly HEARTHKYN SALVAGER operatives are incapacitated.\\n Each of those enemy operatives gains one of your Grudge tokens."
        },
        {
          "id": "VOT-HKS-TH-A-WC",
          "name": "Weavefield Crest",
          "text": "Once per battle, when an attack die inflicts Normal Dmg on this operative, you can ignore that inflicted damage."
        }
      ],
      "loadouts": [
        {
          "fixed": [],
          "choose": [
            [
              [
                "VOT-HKS-TH-APBP"
              ],
              [
                "VOT-HKS-TH-APB"
              ],
              [
                "VOT-HKS-TH-BR"
              ],
              [
                "VOT-HKS-TH-ECPP"
              ],
              [
                "VOT-HKS-TH-IB"
              ],
              [
                "VOT-HKS-TH-IP"
              ]
            ],
            [
              [
                "VOT-HKS-TH-CG"
              ],
              [
                "VOT-HKS-TH-PW"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "VOT-HKS-DO",
      "name": "Hearthkyn Dozr",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "DOZR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-DO-APBP",
          "name": "Autoch-Pattern Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-DO-CK",
          "name": "Concussion Knux",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/4",
              "rules": [
                "Ceaseless",
                "Lethal 5+",
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-DO-A-BR",
          "name": "Brawler",
          "text": "Whenever this operative is fighting or retaliating:\\n\\n- Enemy operatives cannot assist.\\n- If it is incapacitated, you can strike the enemy operative in that sequence with one of your unresolved successes before it’s removed from the killzone.\\n- Normal Dmg of 4 or more inflicts 1 less damage on it."
        },
        {
          "id": "VOT-HKS-DO-KS",
          "name": "Knux Smash",
          "text": "Select one enemy operative within this operative’s control range.\\nYou can move that enemy operative up to 3\\" to a location it can be placed.\\nThen inflict D3+1 damage on it (even if you don’t move it); if the D3 result is a 3, also subtract 1 from that enemy operative’s APL stat until the end of its next activation.\\nThis operative can then immediately perform a free Charge action (even if it’s already performed the Charge action during that activation), but cannot move more than 3\\" during that action.\\n\\nThis operative cannot perform this action unless an enemy operative is within its control range.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "VOT-HKS-DO-APBP",
            "VOT-HKS-DO-CK"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "VOT-HKS-MDC",
      "name": "Hearthkyn Field Medic",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "MEDIC",
        "FIELD MEDIC"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-MDC-BR",
          "name": "Bolt Revolver",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-MDC-PK",
          "name": "Plasma Knife",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/5",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-MDC-A-MDC",
          "name": "Medic!",
          "text": "The first time during each turning point that another friendly HEARTHKYN SALVAGER operative would be incapacitated while visible to and within 3\\" of this operative, you can use this rule, providing neither this nor that operative is within control range of an enemy operative.\\nIf you do, that friendly operative isn’t incapacitated, has 1 wound remaining and cannot be incapacitated for the remainder of the action.\\nAfter that action, that friendly operative can then immediately perform a free Dash action, but must end that move within this operative’s control range.\\nSubtract 1 from this and that operative’s APL stats until the end of their next activations respectively, and if this rule was used during that friendly operative’s activation, that activation ends.\\nYou cannot use this rule if this operative is incapacitated, or if it’s a Shoot action and this operative would be a primary or secondary target."
        },
        {
          "id": "VOT-HKS-MDC-MDK",
          "name": "Medikit",
          "text": "Select one friendly HEARTHKYN SALVAGER operative within this operative’s control range to regain up to 2D3 lost wounds.\\nIt cannot be an operative that the Medic! rule was used on during this turning point.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "VOT-HKS-MDC-BR",
            "VOT-HKS-MDC-PK"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "VOT-HKS-GRN",
      "name": "Hearthkyn Grenadier",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "GRENADIER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-GRN-APBP",
          "name": "Autoch-Pattern Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-GRN-C8HX",
          "name": "C8 HX Charge",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Range 4\\"",
                "Blast 1\\"",
                "Heavy (Reposition only)",
                "Limited 1",
                "Piercing 1",
                "Saturate"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-GRN-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-GRN-V3UG",
          "name": "Bayr-3 Utility Grenade",
          "text": "Place one of your Utility Grenade markers within 6\\" of this operative.\\nIt must be visible to this operative, or on Vantage terrain of a terrain feature that’s visible to this operative.\\nWhenever an operative is within 3\\" of that Utility Grenade marker, its controlling player must spend 1 additional AP for that operative to perform the Pick Up Marker and mission actions.\\n\\nIn the Ready step of the next Strategy phase, roll one D3. Remove that Utility Grenade marker after a number of activations equal to the result have been completed, or at the end of the turning point (whichever comes first).\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "VOT-HKS-GRN-A-GRN",
          "name": "Grenadier",
          "text": "This operative can use frag, krak, smoke and stun grenades (see universal equipment).\\nDoing so doesn’t count towards any limited uses you have (i.e. if you also select those grenades from equipment for other operatives).\\nWhenever this operative is using a frag or krak grenade, improve the Hit stat of that weapon by 1."
        },
        {
          "id": "VOT-HKS-GRN-SMK",
          "name": "Smoke Grenade",
          "text": "- Place one of your Smoke Grenade markers within 6\\" of this operative. It must be visible to this operative,\\n or on Vantage terrain of a terrain feature that is visible to this operative. The marker creates an area of smoke 1\\" horizontally and unlimited height vertically from (but not below) it.\\n - While an operative is wholly within an area of smoke, it is obscured to operatives more than 2\\" from it, and vice versa.\\n In addition, whenever an operative is shooting an enemy operative wholly within an area of smoke, weapons with the Piercing 2 or Piercing Crits 2 weapon rule have the Piercing 1 or Piercing Crits 1 weapon rule (respectively) instead, unless they’re within 2\\" of each other.\\n - In the Ready step of the next Strategy phase, roll one D3. Remove that Smoke Grenade marker after a number of activations equal to that D3 have been completed\\n or at the end of the turning point (whichever comes first).\\n - An operative cannot perform this action while within control range of an enemy operative, or if you have reached the total number of times your kill team can perform it.",
          "ap": 1
        },
        {
          "id": "VOT-HKS-GRN-STN",
          "name": "Stun Grenade",
          "text": "- Select one enemy operative visible to and within 6\\" of this operative. That operative and each other operative within 1\\" of it takes a stun test. For an operative to take a stun test, roll one D6: on a 3+, subtract 1 from its APL stat until the end of its next activation.\\n - An operative cannot perform this action while within control range of an enemy operative, or if you have reached the total number of times your kill team can perform it.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "VOT-HKS-GRN-APBP",
            "VOT-HKS-GRN-C8HX",
            "VOT-HKS-GRN-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "VOT-HKS-GNR",
      "name": "Hearthkyn Gunner",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "GUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-GNR-ECPB",
          "name": "EtaCarn Plasma Beamer",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "5/6",
              "rules": [
                "Piercing 1",
                "*Beam"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-GNR-HLAR",
          "name": "HYLas Auto Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Ceaseless",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-GNR-HLRC",
          "name": "HYLas Rotary Cannon",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Ceaseless",
                "Heavy (Reposition only)",
                "Saturate"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Ceaseless",
                "Heavy (Reposition only)",
                "Saturate",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-GNR-L7ML",
          "name": "L7 Missile Launcher",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Blast",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/5",
              "rules": [
                "Blast 2\\""
              ]
            },
            {
              "name": "Focused",
              "atk": "4",
              "hit": "4+",
              "dmg": "5/6",
              "rules": [
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-GNR-MRR",
          "name": "Magna Rail Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/2",
              "rules": [
                "Devastating 3",
                "Heavy (Dash only)",
                "Piercing 2"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-GNR-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-GNR-A-BM",
          "name": "*Beam",
          "text": "Whenever this operative is shooting with this weapon, each retained critical success immediately inflicts D3 damage on each other operative along one (and only one) beam line (roll separately for each operative),\\nbut the target isn’t affected. An operative is along a beam line if a targeting line can be drawn from this operative to its base, and that line crosses the base of the original target but doesn’t cross Heavy terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "VOT-HKS-GNR-ECPB",
            "VOT-HKS-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "VOT-HKS-GNR-HLAR",
            "VOT-HKS-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "VOT-HKS-GNR-HLRC",
            "VOT-HKS-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "VOT-HKS-GNR-L7ML",
            "VOT-HKS-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "VOT-HKS-GNR-MRR",
            "VOT-HKS-GNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "VOT-HKS-JMP",
      "name": "Hearthkyn Jump Pack Warrior",
      "move": "8\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "FLY",
        "JUMP PACK WARRIOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-JMP-APBP",
          "name": "Autoch-Pattern Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-JMP-PW",
          "name": "Plasma Weapon",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Lethal 5+",
                "*Force Impact"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-JMP-A-FI",
          "name": "*Force Impact",
          "text": "Whenever this operative is fighting with this weapon, if it has performed the Charge action during the activation, this weapon has the Brutal weapon rule."
        },
        {
          "id": "VOT-HKS-JMP-A-JP",
          "name": "Jump Pack",
          "text": "Whenever this operative performs an action in which it moves, it can FLY. If it does, don’t move it.\\nInstead, remove it from the killzone and set it back up wholly within a distance equal to its Move stat (or 3\\" if it was a Dash) of its original location,\\nmeasuring the horizontal distance only (in a killzone that uses the close quarters rules, e.g. Killzone: Gallowdark, this distance cannot be measured over or through Wall terrain,\\nand that operative cannot be set up on the other side of an access point – in other words it cannot FLY through an open hatchway).\\nNote that it gains no additional distance when performing the Charge action.\\nIt must be set up in a location it can be placed, and unless it’s the Charge action, it cannot be set up within control range of an enemy operative."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "VOT-HKS-JMP-APBP",
            "VOT-HKS-JMP-PW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "VOT-HKS-KL",
      "name": "Hearthkyn Kinlynk",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "KINLYNK"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-KL-APB",
          "name": "Autoch-Pattern Bolter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-KL-IB",
          "name": "Ion Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-KL-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-KL-SIG",
          "name": "Signal",
          "text": "**SUPPORT**\\n Select one other friendly HEARTHKYN SALVAGER operative in the killzone. Until the end of that operative’s next activation, add 1 to its APL stat.\\n\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "VOT-HKS-KL-JAM",
          "name": "System Jam",
          "text": "Select one enemy operative that’s a valid target for this operative and that doesn’t have one of your System Jam tokens; it gains one.\\nUntil the end of the battle, whenever an enemy operative has one of your System Jam tokens, it cannot be activated until each enemy operative without one is expended.\\nWhen an enemy operative that has one of your System Jam tokens is activated, remove that token.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "VOT-HKS-KL-APB",
            "VOT-HKS-KL-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "VOT-HKS-KL-IB",
            "VOT-HKS-KL-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "VOT-HKS-KOG",
      "name": "Hearthkyn Kognitaar",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "KOGNITAAR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-KOG-APB",
          "name": "Autoch-Pattern Bolter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-KOG-IB",
          "name": "Ion Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-KOG-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-KOG-AA",
          "name": "Accelerated Appraisal",
          "text": "If your Attack or Defence marker is in the killzone, remove it.\\n\\nPlace your Attack or Defence marker in the killzone.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "VOT-HKS-KOG-A-TAC",
          "name": "Tactician",
          "text": "**STRATEGIC GAMBIT** if this operative is in the killzone.\\n Place either your Attack or Defence marker in the killzone. Whenever a friendly HEARTHKYN SALVAGER operative is shooting against, fighting against or retaliating against an enemy operative\\n that is within 3\\" of your Attack marker, that friendly operative’s weapons have the Balanced weapon rule.\\n Whenever an enemy operative is shooting a friendly HEARTHKYN SALVAGER operative that is within 3\\" of your Defence marker, you can re-roll one of your defence dice.\\n In the Ready step of the next Strategy phase, remove that marker."
        }
      ]
    },
    {
      "id": "VOT-HKS-LOK",
      "name": "Hearthkyn Lokatr",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "LOKATR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-LOK-APB",
          "name": "Autoch-Pattern Bolter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-LOK-IB",
          "name": "Ion Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-LOK-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-LOK-PSS",
          "name": "Pan Spectral Scan",
          "text": "Place your Pan Spectral Scan marker in the killzone.\\nWhenever a friendly HEARTHKYN SALVAGER operative is shooting an enemy operative that’s within 3\\" of that marker, that friendly operative’s ranged weapons have the Accurate 1 and Saturate weapon rules.\\nWhen this operative is next activated, is incapacitated or performs this action again (whichever comes first), remove that marker.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "VOT-HKS-LOK-SPT",
          "name": "Spot",
          "text": "**SUPPORT**\\nSelect one enemy operative visible to this operative. Until the end of the turning point, whenever a friendly HEARTHKYN SALVAGER operative within 3\\" of this operative is shooting that enemy operative you can use this effect.\\nIf you do:\\n\\n- That friendly operative’s ranged weapons have the Seek Light weapon rule.\\n- That enemy operative cannot be obscured.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ]
    },
    {
      "id": "VOT-HKS-LUG",
      "name": "Hearthkyn Lugger",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "LUGGER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-LUG-APB",
          "name": "Autoch-Pattern Bolter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-LUG-IB",
          "name": "Ion Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-LUG-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-LUG-A-IGI",
          "name": "I've Got It",
          "text": "Once during each of this operative’s activations, it can perform a mission action for 1 less AP."
        },
        {
          "id": "VOT-HKS-LUG-A-WS",
          "name": "Well Supplied",
          "text": "You can select one additional equipment option, and in the Ready step of the first Strategy phase, you gain 1 additional CP."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "VOT-HKS-LUG-APB",
            "VOT-HKS-LUG-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "VOT-HKS-LUG-IB",
            "VOT-HKS-LUG-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "VOT-HKS-WAR",
      "name": "Hearthkyn Warrior",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 8,
      "keywords": [
        "HEARTHKYN SALVAGER",
        "VOTANN",
        "WARRIOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "VOT-HKS-WAR-APBP",
          "name": "Autoch-Pattern Bolter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-WAR-IB",
          "name": "Ion Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "VOT-HKS-WAR-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "VOT-HKS-WAR-A-SS",
          "name": "Secure Salvage",
          "text": "Whenever an enemy operative is shooting against, fighting against or retaliating against this operative, if this operative contests an objective marker or one of your mission markers, in the Resolve Attack Dice\\nstep, you can subtract 1 from the damage inflicted on it from one success."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "VOT-HKS-WAR-APBP",
            "VOT-HKS-WAR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "VOT-HKS-WAR-IB",
            "VOT-HKS-WAR-F"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "VOT-HKS-S-NK",
      "name": "Need Keeps",
      "text": "Select one objective marker or one of your mission markers.\\n\\n - Whenever determining control of that marker, treat the total APL stat of friendly HEARTHKYN SALVAGER operatives that contest it as 1 higher if at least one friendly HEARTHKYN SALVAGER operative contests that marker.\\n Note this isn’t a change to the APL stat, so any changes are cumulative with this.\\n - Whenever a friendly HEARTHKYN SALVAGER operative is within 3\\" of that marker, add 1 to the Atk stat of its melee weapons (to a maximum of 4); if the weapon already has an Atk stat of 4, it has the Balanced weapon rule.",
      "kind": "strategy"
    },
    {
      "id": "VOT-HKS-S-PFP",
      "name": "Proximate Firepower",
      "text": "Whenever a friendly HEARTHKYN SALVAGER operative is shooting an enemy operative within 6\\" of it, improve the Hit stat of that friendly operative’s ranged weapons by 1 (to a maximum of 3+). This can allow you to apply or remove the Hit stat change during an action (this takes precedence over the core rules)",
      "kind": "strategy"
    },
    {
      "id": "VOT-HKS-S-TE",
      "name": "Toil Earns",
      "text": "Select one objective marker or one of your mission markers.\\nWhenever an enemy operative is within 3\\" of that marker, treat it as having one additional Grudge token.",
      "kind": "strategy"
    },
    {
      "id": "VOT-HKS-S-WD",
      "name": "Wrought Defence",
      "text": "Whenever an operative is shooting a friendly HEARTHKYN SALVAGER operative, if you rolled one or less successes (including any re-rolls), you can retain one of your fails as a normal success instead of discarding it.",
      "kind": "strategy"
    },
    {
      "id": "VOT-HKS-T-WI",
      "name": "Worth It",
      "text": "Use this firefight ploy when a friendly HEARTHKYN SALVAGER operative is incapacitated. It can perform a free mission action before it’s removed from the killzone.",
      "kind": "firefight"
    },
    {
      "id": "VOT-HKS-T-TAAW",
      "name": "The Ancestors Are Watching",
      "text": "Use this firefight ploy during a friendly HEARTHKYN SALVAGER operative’s activation. Until the end of that activation, that operative can perform either a free Shoot or a free Fight action and you can ignore any changes to that operative’s weapon stats from being injured.",
      "kind": "firefight"
    },
    {
      "id": "VOT-HKS-T-ST",
      "name": "Sturdy",
      "text": "Use this firefight ploy when an operative is shooting a friendly HEARTHKYN SALVAGER operative, when you collect your defence dice. Change the attacker’s retained critical successes to normal successes\\n(any weapon rules they’ve already resolved aren’t affected, e.g. Piercing Crits).",
      "kind": "firefight"
    },
    {
      "id": "VOT-HKS-T-ETA",
      "name": "Engage To Acquire",
      "text": "Use this firefight ploy after rolling your attack dice for a friendly HEARTHKYN SALVAGER operative, if it’s shooting against or fighting against an enemy operative that controls\\nan objective marker or one of your mission markers. You can re-roll any of your attack dice.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "VOT-HKS-PK",
      "name": "Plasma Knives",
      "text": "Friendly HEARTHKYN SALVAGER operatives have the following melee weapon. Note that the FIELD MEDIC operative already has this weapon but with better stats; in that instance, use the better version.\\n\\n|**Name**|**ATK**|**HIT**|**DMG**|\\n|-----|:-----:|:-----:|:-----:|\\n|Plasma Knife|3|4+|3/5|\\n|**Weapon Rules**|\\n|Lethal 5+|"
    },
    {
      "id": "VOT-HKS-CR",
      "name": "Climbing Rigs",
      "text": "During each friendly HEARTHKYN SALVAGER operative’s activation, you can do one of the following:\\n\\n- When that operative is climbing up, you can treat the vertical distance as 2\\" (regardless of how far the operative actually moves vertically).\\n- When that operative is dropping, ignore the vertical distance."
    },
    {
      "id": "VOT-HKS-ET",
      "name": "Excavation Tools",
      "text": "Friendly HEARTHKYN SALVAGER operatives can perform the Pick Up Marker action for 1 less AP, and don’t have to control the marker to do so (taking precedence over that action's conditions – they only need to contest the marker)."
    },
    {
      "id": "VOT-HKS-WOC",
      "name": "Writ Of Claim",
      "text": "Once per battle, if friendly HEARTHKYN SALVAGER operatives contest two or more objective markers, after rolling off to decide initiative, you can re-roll your dice."
    }
  ],
  "repeatable": [
    "GUNNER",
    "WARRIOR"
  ],
  "size": 10
}
`;export{e as default};