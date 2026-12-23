var e=`{
  "schemaVersion": 1,
  "id": "CHAOS-LEG",
  "name": "Legionaries",
  "faction": "CHAOS",
  "archetypes": [
    "Security",
    "Seek And Destroy"
  ],
  "description": "Legionary kill teams are bitter veterans who possess centuries of combat experience. Some are little more than\\nravening killers who desire only to reave, slaughter and despoil. Others are devoted worshippers of the Dark Gods,\\nseeking to conduct fell rituals in the hope of pleasing their infernal patrons and attaining greater power.",
  "composition": "A LEGIONARIES KillTeam is composed of:\\n\\n- 1 LEGIONARY operative selected from the following list:\\n  - ASPIRING CHAMPION with one option from each of the following:\\n    - Plasma pistol or tainted bolt pistol\\n    - Power fist, power maul, power weapon or tainted chainsword\\n  - CHOSEN with one of the following options:\\n    - Plasma pistol; daemon blade\\n    - Tainted bolt pistol; daemon blade\\n- 5 LEGIONARY operatives selected from the following list:\\n  - ANOINTED\\n  - BALEFIRE ACOLYTE\\n  - BUTCHER\\n  - ICON BEARER with one of the following options:\\n    - Boltgun; fists\\n    - Bolt pistol; chainsword\\n  - SHRIVETALON\\n  - WARRIOR with one of the following options:\\n    - Boltgun; fists\\n    - Bolt pistol; chainsword\\n  - GUNNER with one of the following options:\\n    - Bolt pistol; flamer; fists\\n    - Bolt pistol; meltagun; fists\\n    - Bolt pistol; plasma gun; fists\\n  - HEAVY GUNNER with one of the following options:\\n    - Bolt pistol; heavy bolter; fists\\n    - Bolt pistol; missile launcher; fists\\n    - Bolt pistol; reaper chaincannon; fists\\n\\nOther than WARRIOR operatives, your kill team can only include each operative on this list once.",
  "factionRules": [
    {
      "id": "CHAOS-LEG-AC-A-AS",
      "name": "Astartes",
      "text": "During each friendly LEGIONARY operative's activation, it can perform either two Shoot actions or two Fight actions.\\nIf it is two Shoot actions, a bolt pistol, boltgun or tainted bolt pistol must be selected for at least one of them.\\n\\nEach friendly LEGIONARY operative can counteract regardless of its order."
    },
    {
      "id": "CHAOS-LEG-AC-A-MOC",
      "name": "Mark Of Chaos",
      "text": "Whenever you select a LEGIONARY operative for the battle, you must select one of the following keywords for it to have for that battle: KHORNE, NURGLE, SLAANESH, TZEENTCH, UNDIVIDED.\\nEach operative's keyword can be different, but a BALEFIRE ACOLYTE operative cannot have the KHORNE keyword.\\n\\nFriendly LEGIONARY operatives have an additional rule determined by this keyword. In addition, LEGIONARY ploys have additional benefits for operatives with the relevant keyword."
    }
  ],
  "options": [
    {
      "id": "CHAOS-LEG-AC-MOC-K",
      "name": "Khorne - Wrathful Onslaught",
      "text": "This operative's melee weapons have the Severe weapon rule.\\n**Severe:** If you do not retain any critical successes, you can change one of your normal successes to a critical success. Any rules that take effect as a result of retaining a critical success (e.g. Devastating, Piercing Crits, etc.) still do."
    },
    {
      "id": "CHAOS-LEG-AC-MOC-N",
      "name": "Nurgle - Disgusting Vigour",
      "text": "Whenever Normal Dmg of 3 or more is inflicted on this operative, roll one D6: on a 5+, subtract 1 from that inflicted damage."
    },
    {
      "id": "CHAOS-LEG-AC-MOC-S",
      "name": "Slaanesh - Unnatural Agility",
      "text": "Add 1\\" to this operative’s Move stat."
    },
    {
      "id": "CHAOS-LEG-AC-MOC-T",
      "name": "Tzeentch - Empyreal Guidance",
      "text": "This operative’s ranged weapons have the Severe weapon rule.\\n**Severe:** If you do not retain any critical successes, you can change one of your normal successes to a critical success. Any rules that take effect as a result of retaining a critical success (e.g. Devastating, Piercing Crits, etc.) still do."
    },
    {
      "id": "CHAOS-LEG-AC-MOC-U",
      "name": "Undivided - Vicious Reavers",
      "text": "Whenever this operative is shooting against, fighting against or retaliating against an enemy operative within 6\\" of it, this operative's weapons have the Ceaseless weapon rule."
    }
  ],
  "operatives": [
    {
      "id": "CHAOS-LEG-AC",
      "name": "Legionary Aspiring Champion",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "LEADER",
        "ASPIRING CHAMPION"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-AC-PP",
          "name": "Plasma Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Standard",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\"",
                "Piercing 1"
              ]
            },
            {
              "name": "Supercharge",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Range 8\\"",
                "Hot",
                "Lethal 5+",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-AC-TBP",
          "name": "Tainted Bolt Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\"",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-AC-PF",
          "name": "Power Fist",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "4+",
              "dmg": "5/7",
              "rules": [
                "Brutal"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-AC-PM",
          "name": "Power Maul",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-AC-PW",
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
          "id": "CHAOS-LEG-AC-TCS",
          "name": "Tainted Chainsword",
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
          "id": "CHAOS-LEG-AC-A-ITEOTG",
          "name": "In The Eyes Of The Gods",
          "text": "Once during each of this operative's activations, if it incapacitates an enemy operative, add 1 to its APL stat until the end of that activation."
        }
      ],
      "loadouts": [
        {
          "fixed": [],
          "choose": [
            [
              [
                "CHAOS-LEG-AC-PP"
              ],
              [
                "CHAOS-LEG-AC-TBP"
              ]
            ],
            [
              [
                "CHAOS-LEG-AC-PF"
              ],
              [
                "CHAOS-LEG-AC-PM"
              ],
              [
                "CHAOS-LEG-AC-PW"
              ],
              [
                "CHAOS-LEG-AC-TCS"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "CHAOS-LEG-CHO",
      "name": "Legionary Chosen",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "LEADER",
        "CHOSEN"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-CHO-PP",
          "name": "Plasma Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Standard",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\"",
                "Piercing 1"
              ]
            },
            {
              "name": "Supercharge",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Range 8\\"",
                "Hot",
                "Lethal 5+",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-CHO-TBP",
          "name": "Tainted Bolt Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\"",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-CHO-DB",
          "name": "Daemon Blade",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/7",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-LEG-CHO-A-DA",
          "name": "Daemonic Aura",
          "text": "Whenever an enemy operative performs the Fall Back action while within control range of this operative, you can use this rule.\\nIf you do, roll one D6: on a 3+, that enemy operative cannot perform that action during that activation/counteraction (the AP spent on it is refunded)."
        },
        {
          "id": "CHAOS-LEG-CHO-A-SG",
          "name": "Soul Gorge",
          "text": "After this operative fights or retaliates, if it is not incapacitated, but it incapacitated an enemy operative during that sequence, it regains D3+1 lost wounds."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-LEG-CHO-PP",
            "CHAOS-LEG-CHO-DB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-LEG-CHO-TBP",
            "CHAOS-LEG-CHO-DB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-LEG-ANO",
      "name": "Legionary Anointed",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "ANOINTED"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-ANO-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-ANO-DC",
          "name": "Daemonic Claw",
          "type": "melee",
          "default": true,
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
          "id": "CHAOS-LEG-ANO-A-UD",
          "name": "Unleash Daemon",
          "text": "Once per battle, when this operative is activated, you can use this rule. If you do, until the end of the battle:\\n\\n - This operative cannot perform the Pick Up Marker or mission actions (excluding Operate Hatch). If it’s carrying a marker, it must immediately perform the Place Marker action for 0AP (this takes precedence over all other rules).\\n - Normal and Critical Dmg of 4 or more inflicts 1 less damage on this operative.\\nIf this operative has the NURGLE keyword, you cannot reduce the damage of an attack dice by more than 1. In other words, you cannot use both rules to reduce Normal Dmg of 4 or more by 2.\\n - Its daemonic claw has the Ceaseless and Lethal 5+ weapon rules."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-LEG-ANO-BP",
            "CHAOS-LEG-ANO-DC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-LEG-BA",
      "name": "Legionary Balefire Acolyte",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "PSYKER",
        "BALEFIRE ACOLYTE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-BA-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-BA-FB",
          "name": "Fireblast",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Psychic",
                "Blast 2\\"",
                "1\\" Devastating 1",
                "Saturate"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-BA-LS",
          "name": "Life Syphon",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/3",
              "rules": [
                "Psychic",
                "Saturate",
                "*Siphon Life"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-BA-FD",
          "name": "Fell Dagger",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Psychic",
                "Rending",
                "*Siphon Life"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-LEG-BA-A-SL",
          "name": "*Siphon Life",
          "text": "When you select this weapon, you can use this rule. If you do, at the start of the Resolve Attack Dice step, select one friendly LEGIONARY operative visible to and within 6\\" of this operative.\\n For each attack die you resolve during that step that inflicts damage, that friendly operative regains 1 lost wound, or D3 lost wounds if it was a critical success. You cannot use this weapon rule more than once per Turning Point."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-LEG-BA-BP",
            "CHAOS-LEG-BA-FB",
            "CHAOS-LEG-BA-LS",
            "CHAOS-LEG-BA-FD"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-LEG-BUT",
      "name": "Legionary Butcher",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "BUTCHER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-BUT-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-BUT-DHCA",
          "name": "Double-Handed Chainaxe",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "4+",
              "dmg": "5/7",
              "rules": [
                "Brutal"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-LEG-BUT-A-DOS",
          "name": "Devastating Onslaught",
          "text": "- Whenever this operative is fighting or retaliating, enemy operatives cannot assist.\\n- At the end of each enemy operative’s activation or counteraction, you can select an enemy operative within 2\\" of this operative.\\nThis operative can perform a free Charge action (you can change its order to Engage to do so), but it cannot move more than 2\\" and must end that move within control range of that selected operative."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-LEG-BUT-BP",
            "CHAOS-LEG-BUT-DHCA"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-LEG-GNR",
      "name": "Legionary Gunner",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "GUNNER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-GNR-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-GNR-FL",
          "name": "Flamer",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 8\\"",
                "Saturate",
                "Torrent 2\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-GNR-MG",
          "name": "Meltagun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "6/3",
              "rules": [
                "Range 6\\"",
                "Devastating 4",
                "Piercing 2"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-GNR-PG",
          "name": "Plasma Gun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Standard",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Piercing 1"
              ]
            },
            {
              "name": "Supercharge",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/6",
              "rules": [
                "Hot",
                "Lethal 5+",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-GNR-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-LEG-GNR-BP",
            "CHAOS-LEG-GNR-FL",
            "CHAOS-LEG-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-LEG-GNR-BP",
            "CHAOS-LEG-GNR-MG",
            "CHAOS-LEG-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-LEG-GNR-BP",
            "CHAOS-LEG-GNR-PG",
            "CHAOS-LEG-GNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-LEG-HGNR",
      "name": "Legionary Heavy Gunner",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "HEAVY GUNNER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-HGNR-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-HGNR-HB",
          "name": "Heavy Bolter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Heavy (Reposition only)",
                "Piercing Crits 1"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Heavy (Reposition only)",
                "Piercing Crits 1",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-HGNR-ML",
          "name": "Missile Launcher",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Frag",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Blast 2\\"",
                "Heavy (Reposition only)"
              ]
            },
            {
              "name": "Krak",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/7",
              "rules": [
                "Heavy (Reposition only)",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-HGNR-RCC",
          "name": "Reaper Chaincannon",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Ceaseless",
                "Heavy (Reposition only)",
                "Punishing"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Ceaseless",
                "Heavy (Reposition only)",
                "Punishing",
                "Torrent 2\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-HGNR-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-LEG-HGNR-BP",
            "CHAOS-LEG-HGNR-HB",
            "CHAOS-LEG-HGNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-LEG-HGNR-BP",
            "CHAOS-LEG-HGNR-ML",
            "CHAOS-LEG-HGNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-LEG-HGNR-BP",
            "CHAOS-LEG-HGNR-RCC",
            "CHAOS-LEG-HGNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-LEG-IB",
      "name": "Legionary Icon Bearer",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "ICON BEARER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-IB-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-IB-BG",
          "name": "Boltgun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-LEG-IB-CS",
          "name": "Chainsword",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-LEG-IB-F",
          "name": "Fists",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-LEG-IB-A-FOTDG",
          "name": "Favoured Of The Dark Gods",
          "text": "In the Ready step of each Strategy phase, if this operative controls an objective marker that isn’t tainted, that objective marker is tainted for the battle and you gain 1CP. Note that if any operative (including enemy operatives) has tainted an objective marker, you cannot taint that objective marker."
        },
        {
          "id": "CHAOS-LEG-IB-A-IB",
          "name": "Icon Bearer",
          "text": "Whenever determining control of a marker, treat this operative's APL stat as 1 higher. Note this is not a change to its APL stat, so any changes are cumulative with this."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-LEG-IB-BG",
            "CHAOS-LEG-IB-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-LEG-IB-BP",
            "CHAOS-LEG-IB-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-LEG-STL",
      "name": "Legionary Shrivetalon",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "SHRIVETALON"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-STL-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-STL-FB",
          "name": "Flensing Blades",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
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
          "id": "CHAOS-LEG-STL-GM",
          "name": "Grisly Mark",
          "text": "Place your Grisly marker within this operative’s control range.\\n\\n - Whenever an enemy operative is within 3\\" of your Grisly marker, your opponent must spend 1 additional AP for that enemy operative to perform the Pick Up Marker and mission actions.\\n - Whenever determining control of a marker, treat the total APL stat of enemy operatives that contest it as 1 lower if at least one of those enemy operatives is within 3\\" of your Grisly marker.\\n Note this is not a change to the APL stat, so any changes are cumulative with this.\\n\\n This operative cannot perform this action more than once per battle, and cannot perform this action while within control range of an enemy operative.",
          "ap": 2
        },
        {
          "id": "CHAOS-LEG-STL-A-HDM",
          "name": "Horrifying Dismemberment",
          "text": "Whenever this operative incapacitates an enemy operative while fighting or retaliating, select one other enemy operative visible to and within 3\\" of either this operative or the incapacitated enemy\\noperative. Subtract 1 from that enemy operative’s APL stat until the end of its next activation."
        },
        {
          "id": "CHAOS-LEG-STL-A-VR",
          "name": "Vicious Reflexes",
          "text": "Whenever this operative is retaliating, you resolve the first attack dice (i.e. defender instead of attacker)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-LEG-STL-BP",
            "CHAOS-LEG-STL-FB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-LEG-WAR",
      "name": "Legionary Warrior",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "LEGIONARY",
        "CHAOS",
        "HERETIC ASTARTES",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-LEG-WAR-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-LEG-WAR-BG",
          "name": "Boltgun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-LEG-WAR-CS",
          "name": "Chainsword",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-LEG-WAR-F",
          "name": "Fists",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-LEG-WAR-A-IP",
          "name": "Infernal Pact",
          "text": "Once per battle, when a friendly LEGIONARY WARRIOR operative is activated, you can use this rule. If you do, change that operative’s Marks of Chaos keyword."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-LEG-WAR-BG",
            "CHAOS-LEG-WAR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-LEG-WAR-BP",
            "CHAOS-LEG-WAR-CS"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "CHAOS-LEG-S-BFTBG",
      "name": "Blood For The Blood God",
      "text": "Whenever a friendly LEGIONARY operative (excluding KHORNE) is fighting, the first time you strike during that sequence, inflict 1 additional damage (to a maximum of 7).\\n\\n Add 1 to both Dmg stats of friendly LEGIONARY KHORNE operatives' melee weapons (to a maximum of 7).",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-LEG-S-FF",
      "name": "Fickle Fates",
      "text": "Whenever a friendly LEGIONARY operative is shooting a ready enemy operative, that friendly operative’s ranged weapons have the Balanced weapon rule.\\nWhenever an operative is shooting a ready friendly LEGIONARY TZEENTCH operative, in the Roll Defence Dice step, if you retain any critical successes, you can retain one of your fails as a normal success instead of discarding it.\\n\\n**Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-LEG-S-IMP",
      "name": "Implacable",
      "text": "Whenever an operative is shooting a friendly LEGIONARY operative, weapons with the Piercing 1 weapon rule have the Piercing Crits 1 weapon rule instead.\\n\\nYou can ignore any changes to the stats of friendly LEGIONARY NURGLE operatives from being injured (including their weapons’ stats).",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-LEG-S-QSS",
      "name": "Quicksilver Speed",
      "text": "Whenever a friendly LEGIONARY operative that performed an action in which it moved during this turning point is fighting, worsen the Hit stat of the enemy operative's melee weapons by 1.\\n\\n Whenever an operative is shooting a friendly LEGIONARY SLAANESH operative more than 6\\" from it that performed an action in which it moved during this turning point, worsen the Hit stat of the enemy operative's weapons by 1.\\n\\n In all cases for this ploy, this is not cumulative with being injured.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-LEG-T-MA",
      "name": "Malignant Aura",
      "text": "Use this firefight ploy when a friendly LEGIONARY NURGLE operative is performing the Shoot action, when you select a valid target.\\nUntil the end of that action, whenever that friendly operative is shooting an enemy operative within 3\\" of it (i.e. including secondary targets, if any),\\nthat friendly operative's ranged weapons have the Piercing 1 weapon rule.\\n\\n**Piercing 1:** The defender collects 1 less Defence die.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-LEG-T-MAC",
      "name": "Mutability And Change",
      "text": "Use this firefight ploy when a friendly LEGIONARY TZEENTCH operative is activated. Until the end of that operative’s activation, add 1 to its APL stat, but it cannot perform the same action more than once during that activation.\\n If it’s a WARRIOR operative, that operative’s Marks of Chaos keyword cannot be changed during this turning point (see Infernal Pact additional rule).",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-LEG-T-SC",
      "name": "Sickening Captivation",
      "text": "Use this firefight ploy during a friendly LEGIONARY SLAANESH operative's activation, before or after it performs an action.\\nSelect one enemy operative visible to and within 4\\" of that friendly operative. Until the end of that enemy operative's next activation, subtract 1 from its APL stat.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-LEG-T-UEBS",
      "name": "Unending Bloodshed",
      "text": "Use this firefight ploy when a friendly LEGIONARY KHORNE operative is incapacitated while fighting or retaliating.\\n\\nYou can strike the enemy operative in that sequence with one of your unresolved successes before it’s removed from the killzone.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "CHAOS-LEG-WA",
      "name": "Warded Armour",
      "text": "**STRATEGIC GAMBIT** Select one friendly LEGIONARY operative. Until the Ready step of the next Strategy phase, change that operative’s Save stat to 2+."
    },
    {
      "id": "CHAOS-LEG-MB",
      "name": "Malefic Blades",
      "text": "Friendly LEGIONARY operatives have the following melee weapon for the battle:\\n|**Name**|**ATK**|**HIT**|**DMG**|\\n|-----|:-----:|:-----:|:-----:|\\n|Malefic Blade|5|3+|3/4|"
    },
    {
      "id": "CHAOS-LEG-TR",
      "name": "Tainted Rounds",
      "text": "Once per turning point, when a friendly LEGIONARY operative is performing the Shoot action and you select a bolt pistol or boltgun, you can use this rule.\\nIf you do, until the end of that action, that weapon has the Rending weapon rule."
    },
    {
      "id": "CHAOS-LEG-CT",
      "name": "Chaos Talismans",
      "text": "**STRATEGIC GAMBIT**\\nSelect one Marks of Chaos keyword.\\nOnce during each of their activations, when a friendly LEGIONARY operative that has that keyword is shooting, fighting or retaliating, if you roll two or more fails,\\nyou can inflict D3 damage on that friendly operative to discard one of them and retain the other as a normal success instead.\\nNote that if it is the Shoot action and that damage incapacitates that friendly operative, the action does not end (continue the sequence with your successful attack dice)."
    }
  ],
  "repeatable": [
    "WARRIOR"
  ],
  "size": 6
}
`;export{e as default};