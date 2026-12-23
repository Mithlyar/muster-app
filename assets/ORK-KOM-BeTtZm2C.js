var e=`{
  "schemaVersion": 1,
  "id": "ORK-KOM",
  "name": "Kommandos",
  "faction": "ORK",
  "archetypes": [
    "Seek And Destroy",
    "Infiltration"
  ],
  "description": "A Kommando is an Ork Boy specialist who prefers to rely on \\"kunning trikz\\" instead of fighting his opponents head-on like most other Greenskins.\\n\\nKommandoz serve as the Orks' infiltrators and saboteurs, and are masters of the arts of stealth, ambush, unconventional tactics and striking at the opponent from a totally unexpected quarter.",
  "composition": "A KOMMANDOS KillTeam is composed of:\\n\\n- 1 KOMMANDO Boss Nob operative with one of the following options:\\n  - Slugga; Big Choppa\\n  - Slugga; Power Klaw\\n- 9 KOMMANDO operatives selected from the following list:\\n  - Bomb Squig (X)\\n  - Boy\\n  - Breacha Boy\\n  - Burna Boy\\n  - Comms Boy\\n  - Dakka Boy\\n  - Grot (X)\\n  - Rokkit Boy\\n  - Slasha Boy\\n  - Snipa Boy\\n\\nOther than BOY operatives, your kill team can only include each operative on this list once.\\n\\n(X) These operatives count as half a selection each, meaning you can select both of them and it's treated as one selection in total.",
  "factionRules": [
    {
      "id": "ORK-KOM-NOB-A-TS",
      "name": "Throat Slittas",
      "text": "Each friendly KOMMANDO operative (excluding BOMB SQUIG) can perform the Charge action while it has a conceal order."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "ORK-KOM-NOB",
      "name": "Kommando Boss Nob",
      "move": "6\\"",
      "apl": 3,
      "save": "5+",
      "wounds": 14,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "BOSS NOB"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "ORK-KOM-NOB-SLG",
          "name": "Slugga",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "ORK-KOM-NOB-BC",
          "name": "Big Choppa",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "5/6",
              "rules": []
            }
          ]
        },
        {
          "id": "ORK-KOM-NOB-PC",
          "name": "Power Claw",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/7",
              "rules": [
                "Brutal",
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-NOB-GID",
          "name": "Get it Dun",
          "text": "**SUPPORT** Select one other friendly KOMMANDO operative (excluding BOMB SQUIG) visible to and within 6\\" of this operative.\\nUntil the end of that operative's next activation add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "ORK-KOM-NOB-KT",
          "name": "Krumpin' Time",
          "text": "This operative can perform two Fight actions during its activation."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-NOB-SLG",
            "ORK-KOM-NOB-BC"
          ],
          "choose": []
        },
        {
          "fixed": [
            "ORK-KOM-NOB-SLG",
            "ORK-KOM-NOB-PC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-BOY",
      "name": "Kommando Boy",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "BOY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "ORK-KOM-BOY-SLG",
          "name": "Slugga",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "ORK-KOM-BOY-CHP",
          "name": "Choppa",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-BOY-A-TWN",
          "name": "Tactical Wot-Notz",
          "text": "You can do one of each of the following once per turning point:\\n\\n - One friendly KOMMANDO BOY can perform the Smoke Grenade action\\n - One friendly KOMMANDO BOY can perform the Stun Grenade action\\n\\n The rules for these actions are found in universal equipment.\\n\\n Performing these actions using this rule does not count towards their action limits (i.e, if you select those grenades from equipment)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-BOY-SLG",
            "ORK-KOM-BOY-CHP"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-GROT",
      "name": "Kommando Grot",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 5,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "GROT"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "ORK-KOM-GROT-GC",
          "name": "Grot Choppa",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "1/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-GROT-GH",
          "name": "Grappling Hook",
          "text": "Selected a visible point on a terrain feature for this operative.\\nRemove this operative from the killzone and set it back up within 1\\" horizontally of that point in a location it can be placed, not within control range of enemy operatives, and with that point visible to it.\\nThe operative cannot perform the Operate Hatch action during this action.\\n\\nThis action is treated as a Reposition action.\\nThis operative cannot perform this action while within control range of an enemy operative, or during an activation in which it performed the Charge or Fall Back action (or vice-versa).",
          "ap": 1
        },
        {
          "id": "ORK-KOM-GROT-A-SZ",
          "name": "Sneaky Zogger",
          "text": "This operative cannot have an Engage order. Whenever this operative is in cover, it cannot be selected as a valid target, taking precedence over all other rules (e.g, Seek, Vantage Terrain) except being within 2\\"."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-GROT-GC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-SLS",
      "name": "Kommando Slasha Boy",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "SLASHA BOY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "ORK-KOM-SLS-TK",
          "name": "Throwing Knives",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/5",
              "rules": [
                "Range 6\\"",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "ORK-KOM-SLS-TC",
          "name": "Twin Choppas",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Ceaseless",
                "Lethal 5+"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-SLS-A-DAYG",
          "name": "Dat All You Got?",
          "text": "After this operative fights or retaliates, if it was not incapacitated, you can inflict 1D3 damage on the enemy operative in that sequence."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-SLS-TK",
            "ORK-KOM-SLS-TC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-BRC",
      "name": "Kommando Breacha Boy",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "BREACHA BOY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "ORK-KOM-BRC-SLG",
          "name": "Slugga",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "ORK-KOM-BRC-RAM",
          "name": "Breacha Ram",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "5/5",
              "rules": [
                "Brutal",
                "Severe",
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-BRC-BRC",
          "name": "Breach",
          "text": "Place one of your Breach markers within this operative's control range as close as possible to a terrain feature within control range of it.\\nWhenever an operative is within 1\\" of that marker, it treats parts of that terrain feature that are no more than 1\\" thick as Accessible Terrain.\\nThis operative can perform this action during the Charge or Reposition action, and it can do so for 1 less AP during those actions.\\nAny remaining move distance can be used after it does so.\\n\\nThis operative cannot perform this action while within control range of an enemy operative or if a terrain feature is not within its control range.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-BRC-SLG",
            "ORK-KOM-BRC-RAM"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-SNP",
      "name": "Kommando Snipa Boy",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "SNIPA BOY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "ORK-KOM-SNP-SBS",
          "name": "Scoped Big Shoota",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Concealed",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/3",
              "rules": [
                "Heavy",
                "Devastating 2",
                "Silent",
                "*Concealed Position"
              ]
            },
            {
              "name": "Stationary",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/3",
              "rules": [
                "Heavy",
                "Devastating 2"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Heavy (Dash only)",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "ORK-KOM-SNP-F ",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-SNP-A-CP",
          "name": "*Concealed Position",
          "text": "This operative can only use this weapon profile the first time it is performing the Shoot action during the battle."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-SNP-SBS",
            "ORK-KOM-SNP-F "
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-DAK",
      "name": "Kommando Dakka Boy",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "DAKKA BOY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "ORK-KOM-DAK-DS",
          "name": "Dakka Shoota",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Short Range",
              "atk": "5",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 9\\"",
                "Ceaseless"
              ]
            },
            {
              "name": "Long Range",
              "atk": "5",
              "hit": "4+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        },
        {
          "id": "ORK-KOM-DAK-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-DAK-DD",
          "name": "Dakka Dash",
          "text": "Perform a free Dash action and a free shoot action with this operative in any order. You can only select a Dakka Shoota for that shoot action.\\n\\nThis operative cannot perform this action while within control range of an enemy operative or while it has a Conceal order.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-DAK-DS",
            "ORK-KOM-DAK-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-COMMS",
      "name": "Kommando Comms Boy",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "COMMS BOY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "ORK-KOM-COMMS-SHO",
          "name": "Shokka",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "6",
              "hit": "4+",
              "dmg": "1/0",
              "rules": [
                "Range 8\\"",
                "Devastating 2",
                "Severe",
                "Stun"
              ]
            }
          ]
        },
        {
          "id": "ORK-KOM-COMMS-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-COMMS-A-IGAPL",
          "name": "I Got A Plan Ladz",
          "text": "Once during each of this operative's activations, it can perform the Place Marker, Pick Up Marker, or a mission action for 1 less AP."
        },
        {
          "id": "ORK-KOM-COMMS-LI",
          "name": "Listen In",
          "text": "**SUPPORT**\\nSelect one other friendly KOMMANDO operative (excluding BOMB SQUIG) visible to and within 6\\" of this operative.\\nUntil the end of that operative's next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-COMMS-SHO",
            "ORK-KOM-COMMS-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-BRN",
      "name": "Kommando Burna Boy",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "BURNA BOY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "ORK-KOM-BRN-BRN",
          "name": "Burna",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Standard",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 8\\"",
                "Saturate",
                "Torrent 2\\""
              ]
            },
            {
              "name": "Deluge",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 4\\"",
                "Saturate",
                "Seek",
                "*Torrent 0\\""
              ]
            }
          ]
        },
        {
          "id": "ORK-KOM-BRN-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-BRN-A-TOR0",
          "name": "*Torrent 0\\"",
          "text": "Note that Torrent 0\\" means you cannot select secondary targets, but this weapon still has the Torren weapon rule for all other rules purposes, e.g. the Condensed Stronghold rule (see Killzone: Volkus)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-BRN-BRN",
            "ORK-KOM-BRN-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-RKT",
      "name": "Kommando Rokkit Boy",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "ROKKIT BOY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "ORK-KOM-RKT-RL",
          "name": "Rokkit Launcha",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Aimed",
              "atk": "6",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Blast 1\\"",
                "Ceaseless",
                "Heavy (Dash only)"
              ]
            },
            {
              "name": "Mobile",
              "atk": "6",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Blast 1\\""
              ]
            }
          ]
        },
        {
          "id": "ORK-KOM-RKT-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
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
            "ORK-KOM-RKT-RL",
            "ORK-KOM-RKT-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "ORK-KOM-SQUIG",
      "name": "Kommando Bomb Squig",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 5,
      "keywords": [
        "KOMMANDO",
        "ORK",
        "BOMB SQUIG"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "ORK-KOM-SQUIG-EXPL",
          "name": "Explosives",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "6",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Blast 1\\"",
                "Limited 1",
                "*Explosive"
              ]
            }
          ]
        },
        {
          "id": "ORK-KOM-SQUIG-BIT",
          "name": "Bite",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "4/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "ORK-KOM-SQUIG-A-EXPL",
          "name": "*Explosive",
          "text": "This operative can perform the shoot action with this weapon while within control range of an enemy operative.\\nDo not select a valid target, instead this operative is always the primary target and cannot be in cover or obscured."
        },
        {
          "id": "ORK-KOM-SQUIG-A-BOOM",
          "name": "Boom!",
          "text": "Whenever this operative is incapacitated during a battle in which it has not used its explosives, roll 1D6, or 2D6 if you wish.\\nIf any result is a 4+, this operative performs a free Shoot action with its explosives before it is removed from the Killzone."
        },
        {
          "id": "ORK-KOM-SQUIG-A-EXP",
          "name": "Expendable",
          "text": "This operative is ignored for your opponent's kill/elimination op (when it is incapacitated, and when determining your starting number of operatives).\\n It is also ignored for victory conditions and scoring VPs that require operatives to \\"escape\\", \\"survive\\", or be incapacitated by enemy operatives (if it escapes/survives/is incapacitated, determining how many operative must escape/survive/ be incapacitated, etc)."
        },
        {
          "id": "ORK-KOM-SQUIG-A-STP",
          "name": "Stoopid",
          "text": "In the Firefight Phase, whenever you determine this operative's order, you cannot select Conceal.\\nThis operative cannot perform any actions other than Charge, Dash, Fight, Reposition and Shoot, or use any weapons that are not on its data card."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "ORK-KOM-SQUIG-EXPL",
            "ORK-KOM-SQUIG-BIT"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "ORK-KOM-S-DD",
      "name": "DAKKA! DAKKA! DAKKA!",
      "text": "Friendly KOMMANDO operatives' ranged weapons have the Punishing weapon Rule.\\n**Punishing:** If you retain any critical successes, you can retain one of your fails as a normal success instead of discarding it.",
      "kind": "strategy"
    },
    {
      "id": "ORK-KOM-S-SA",
      "name": "Skulk About",
      "text": "Whenever an enemy operative is shooting a friendly KOMMANDO operative that has a Conceal order, you can retain one of your defence dice as a normal success without rolling it (in addition to a cover save, if any).",
      "kind": "strategy"
    },
    {
      "id": "ORK-KOM-S-SHHH",
      "name": "SSSSHHHH!",
      "text": "Each friendly KOMMANDO operative that is not a valid target for enemy operatives, or has a conceal order and is more than 6\\" from enemy operatives, can immediately perform a free Dash action. You cannot use this ploy during the first turning point.",
      "kind": "strategy"
    },
    {
      "id": "ORK-KOM-S-WAAGH",
      "name": "WAAAGH!",
      "text": "Friendly KOMMANDO operatives' melee weapons have the Balanced weapon rule.\\n**Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "ORK-KOM-T-JAS",
      "name": "Just A Scratch",
      "text": "Use this firefight ploy when an attack dice inflicts Normal Damage on a friendly KOMMANDO operative (excluding BOMB SQUIG and GROT). Ignore that inflicted damage.",
      "kind": "firefight"
    },
    {
      "id": "ORK-KOM-T-KBB",
      "name": "Kunnin' But Brutal",
      "text": "Use this firefight ploy when a friendly KOMMANDO operative that has a Conceal order is fighting during an activation in which it has performed the Charge action, you're resolving the first attack die and it is a strike with a normal success.\\nTreat that normal success as a critical success instead.",
      "kind": "firefight"
    },
    {
      "id": "ORK-KOM-T-KE",
      "name": "Krump 'Em",
      "text": "Use this firefight ploy at the end of the Firefight phase. Select one friendly KOMMANDO operative. It can immediately perform a free Fight action.",
      "kind": "firefight"
    },
    {
      "id": "ORK-KOM-T-SIO",
      "name": "Shake It Off",
      "text": "Use this firefight ploy when a friendly Kommando operative is activated, or when its APL stat is changed. Until the start of the next turning point, you can ignore any changes to its APL stat.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "ORK-KOM-CHP",
      "name": "Choppas",
      "text": "Friendly KOMMANDO operatives (excluding BOMB SQUIG and GROT) have the following melee weapon. Note that some operatives already have this weapon but with better stats, in that instance, use the better version.\\n\\n|**Name**|**ATK**|**HIT**|**DMG**|\\n|-----|:-----:|:-----:|:-----:|\\n|Choppa|3|3+|4/5|"
    },
    {
      "id": "ORK-KOM-CS",
      "name": "Collapsible Stocks",
      "text": "Remove the Range weapon rule from the following ranged weapons that friendly KOMMANDO operatives have:\\n\\n - Shokka Pistol\\n - Slugga"
    },
    {
      "id": "ORK-KOM-DYN",
      "name": "Dynamite",
      "text": "Once per battle, a friendly KOMMANDO operative (excluding BOMB SQUIG and GROT) can use the following Ranged Weapon:\\n\\n|**Name**|**ATK**|**HIT**|**DMG**|\\n|-----|:-----:|:-----:|:-----:|\\n|Dynamite|5|4+|4/5|\\n|**Weapon Rules**|\\n|Rng 4\\", Blast 1\\", Heavy (RepositionOnly), Saturate|"
    },
    {
      "id": "ORK-KOM-HRP",
      "name": "Harpoon",
      "text": "Once per turning point, a friendly KOMMANDO operative (excluding BOMB SQUIG and GROT) can use the following Ranged Weapon:\\n\\n|**Name**|**ATK**|**HIT**|**DMG**|\\n|-----|:-----:|:-----:|:-----:|\\n|Harpoon|4|4+|4/5|\\n|**Weapon Rules**|\\n|Rng 8\\", Lethal 5+, Stun|"
    }
  ],
  "repeatable": [
    "BOY"
  ]
}
`;export{e as default};