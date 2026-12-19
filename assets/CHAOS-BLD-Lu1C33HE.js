var e=`{
  "schemaVersion": 1,
  "id": "CHAOS-BLD",
  "name": "Blooded",
  "faction": "CHAOS",
  "archetypes": [
    "Infiltration",
    "Seek And Destroy"
  ],
  "description": "Many Astra Militarum troops have turned to Chaos over the centuries, including entire regiments of the Astra Militarum's Imperial Army predecessors that followed the Warmaster Horus into battle against the Imperium during the Horus Heresy.\\n\\nThese Traitors represent the primary mortal troops available to the forces of Chaos, now known as the \\"Traitoris Militarum\\" in High Gothic to the defenders of the Imperium. Even ten millennia later, Chaos Lords are known to attract these followers of Chaos into their warbands and personal armies, which vary greatly in both size and strength.",
  "composition": "A BLOODED killteam is composed of:\\n- 1 Blooded Chieftan operative with one of the following options:\\n  - Autopistol or laspistol, chainsword or power weapon\\n  - Bolt Pistol, chainsword\\n  - Boltgun, bayonet\\n  - Plasma pistol, improvised Blade *(2)*\\n- 9 Blooded operatives selected from the following list:\\n  - Brimstone Grenadier\\n  - Butcher\\n  - Commsman\\n  - Corpseman\\n  - Flenser\\n  - Gunner with bayonet and Flamer *(1)*\\n  - Gunner with bayonet and Grenade Launcher *(1)*\\n  - Gunner with bayonet and Meltagun *(1)*\\n  - Gunner with bayonet and plasma gun *(1,2)*\\n  - Sharpshooter *(1)*\\n  - Thug\\n  - Trench Sweeper\\n  - Trooper\\n- 4 Blooded operatives selected from the following list:\\n - Enforcer (counts as two selections)\\n - Ogryn (counts as two selections)\\n - Trooper\\n\\nOther than Trooper operatives your Kill Team can only include each operative on this list once.\\n\\n**(1):** You cannot select more than three of these operatives combined\\n\\n**(2):** You cannot select this option and this operative. In other words you can only have one operative with a plasma weapon.",
  "factionRules": [
    {
      "id": "CHAOS-BLD-CHF-A-BLD",
      "name": "Blooded",
      "text": "You gain one Blooded token:\\n\\n- In the ready step of each strategy phase.\\n- The first time an enemy operative is incapacitated during each turning point.\\n- The first time a friendly operative is incapacitated within 6\\" of an enemy operative during each turning point.\\n\\nAs a strategic gambit, you can assign any of your unassigned blooded tokens to friendly\\nblooded operatives. Each operative cannot have more than one of your blooded tokens.\\n\\nThen, if four or more friendly operatives in the killzone have one of your Blooded tokens,\\nyou can select one of them to be under the GAZE OF THE GODS until the end of the\\nturning point.\\n\\nWhenever a friendly BLOODED operative has one of your Blooded tokens, its weapons\\nhave the accurate 1 weapon rule. If that friendly BLOODED operative is under the GAZE\\nOF THE GODS, you can retain one of your normal successes as a result of the Accurate\\n1 weapon rule as a critical success instead."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "CHAOS-BLD-CHF",
      "name": "Traitor Chieftain",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "CHIEFTAIN",
        "LEADER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-CHF-AP",
          "name": "Autopistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-BLD-CHF-BP",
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
          "id": "CHAOS-BLD-CHF-BG",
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
          "id": "CHAOS-BLD-CHF-LP",
          "name": "Laspistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-BLD-CHF-PP",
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
          "id": "CHAOS-BLD-CHF-BAY",
          "name": "Bayonet",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-BLD-CHF-CS",
          "name": "Chainsword",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-BLD-CHF-IB",
          "name": "Improvised Blade",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-BLD-CHF-PW",
          "name": "Power Weapon",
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
          "id": "CHAOS-BLD-CHF-A-BIC",
          "name": "Blooded Icon",
          "text": "Once per turning point, when a friendly\\nBLOODED operative that has one of your Blooded tokens is\\nincapacitated, if this operative is within 6\\" of it, you can regain\\nthat token."
        },
        {
          "id": "CHAOS-BLD-CHF-A-LWS",
          "name": "Lead With Strength",
          "text": "Whenever this operative has one of your\\n Blooded tokens or is wholly within your opponent's territory\\n treat it as if it is under the GAZE OF THE GODS."
        }
      ]
    },
    {
      "id": "CHAOS-BLD-GRN",
      "name": "Traitor Brimstone Grenadier",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "BRIMSTONE GRENADIER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-GRN-DB",
          "name": "Diabolyk Bomb",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/3",
              "rules": [
                "Range 6\\"",
                "Blast 2\\"",
                "Devastating 2",
                "Limited 1",
                "Heavy (Reposition only)",
                "Piercing 1",
                "Saturate"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-BLD-GRN-LG",
          "name": "Lasgun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-BLD-GRN-BAY",
          "name": "Bayonet",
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
          "id": "CHAOS-BLD-GRN-A-EXD",
          "name": "Explosive Demise",
          "text": "If this operative is incapacitated, before it is removed from the killzone, you can use\\n this rule. If you do, roll 2d6, or 1d6 if this operative is within control\\n range of an enemy operative. If any result is a 4+, inflict d3+2 damage\\n on each operative visible 2 and within 2\\" of this operative. If this\\n operative has not used its Diabolyk Bomb during the battle, inflict\\n d6+2 damage instead."
        },
        {
          "id": "CHAOS-BLD-GRN-A-GRN",
          "name": "Grenadier",
          "text": "This operative can use frag and krak grenades (See\\nuniversal equipment). Doing so does not count towards any limited\\nuses you have (i.e, if you also select those grenades from equipment\\nfor other operatives. Whenever it is doing so, improve the Hit stat of\\nthat weapon by 1."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-GRN-DB",
            "CHAOS-BLD-GRN-LG",
            "CHAOS-BLD-GRN-BAY"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-BUT",
      "name": "Traitor Butcher",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "BUTCHER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-BUT-PWAC",
          "name": "Power Weapon and Cleaver",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Ceaseless",
                "Lethal 5+",
                "*Blood Offering"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-BLD-BUT-A-BLOF",
          "name": "*Blood Offering",
          "text": "Whenever this operative is fighting or retaliating with\\nthis weapon, the first time you strike with a critical success during\\nthat sequence, you gain one Blooded token."
        },
        {
          "id": "CHAOS-BLD-BUT-A-US",
          "name": "Unholy Sustenance",
          "text": "Whenever this operative is fighting or retaliating,\\nif it incapacitates the enemy operative in that sequence, it regains d3\\nlost wounds. This is cumulative with the Symbols of Bloody Worship\\nEquipment."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-BUT-PWAC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-COM",
      "name": "Traitor Commsman",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "COMMSMAN"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-COM-LG",
          "name": "Lasgun",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-BLD-COM-BAY",
          "name": "Bayonet",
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
          "id": "CHAOS-BLD-COM-SACT",
          "name": "Sacrilegeous Actuation",
          "text": "You gain one Blooded token.\\n\\nThis operative cannot perform this action while within control range of an enemy operative, or if it does not have one of your Blooded tokens.",
          "ap": 1
        },
        {
          "id": "CHAOS-BLD-COM-SIG",
          "name": "Signal",
          "text": "**SUPPORT:** Select one other friendly BLOODED operative (excluding OGRYN) visible to and within 6\\" of this operative. Until the end of that operative's next activation add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-COM-LG",
            "CHAOS-BLD-COM-BAY"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-CRPS",
      "name": "Traitor Corpseman",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "CORPSEMAN"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-CRPS-LG",
          "name": "Lasgun",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-BLD-CRPS-BAY",
          "name": "Bayonet",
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
          "id": "CHAOS-BLD-CRPS-SN",
          "name": "Stimm Needle",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "1/4",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-BLD-CRPS-A-RD",
          "name": "Regular Dosage",
          "text": "At the end of the select operative step, if this operative is selected for deployment, you can select one other friendly BLOODED operative to gain a STIMM rule for the battle (Excluding rejuvenated).\\n\\n**Stimm Rules**\\n\\n- Rejuvenated: The operative regains 2d3 lost wounds.\\n- Enraged: The operative's melee weapons have the relentless weapon rule\\n- Fortified: Whenever an attack die inflicts damage of 3 or more on the operative, roll one d6; on a 5+ subtract 1 from the inflicted damage."
        },
        {
          "id": "CHAOS-BLD-CRPS-STM",
          "name": "Stimms",
          "text": "Select one friendly BLOODED operative within this operative' control range, then select the Rejuvenated STIMM RULE or one other STIMM RULE for that operative to have for that battle.\\nYou cannot select each STIMM rule for each operative more than once per battle.\\n\\nThis operative cannot perform this action while within control range of an enemy operative",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-CRPS-LG",
            "CHAOS-BLD-CRPS-BAY",
            "CHAOS-BLD-CRPS-SN"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-ENF",
      "name": "Traitor Enforcer",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 9,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "ENFORCER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-BLD-ENF-BP",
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
          "id": "CHAOS-BLD-ENF-PF",
          "name": "Power Fist",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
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
          "id": "CHAOS-BLD-ENF-ENF",
          "name": "Enforce",
          "text": "Select one other friendly BLOODED operative visible to and within 3\\" of this operative.\\nThat operative can immediately perform a 1AP action for free, but it cannot move more than 2\\" during that action.\\nIf the selected operative is a COMMSMAN, it cannot perform the SACRILIGEOUS ACTUATION or SIGNAL action.\\n\\nThis operative cannot perform this action while within control range of an enemy operative",
          "ap": 1
        },
        {
          "id": "CHAOS-BLD-ENF-A-GD",
          "name": "Grueling Disciplinarian",
          "text": "Whenever a friendly BLOODED operative is within 6\\" of this operative, you can ignore any changes to that operative's stats from being injured (Including its weapons' stats). Whenever a friendly BLOODED operative is activated within 6\\" of this operative, you can ignore any changes to that operative's stats from being injured until the end of its activation (including its weapons' stats)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-ENF-BP",
            "CHAOS-BLD-ENF-PF"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-FLN",
      "name": "Traitor Flenser",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "FLENSER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-FLN-SKB",
          "name": "Skinning Blades",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Ceaseless",
                "*Stalk"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-BLD-FLN-A-ST",
          "name": "*Stalk",
          "text": "Whenever this operative is fighting or retaliating with this weapon, if light or heavy terrain is within its control range, this weapon has the Lethal 5+ rule."
        },
        {
          "id": "CHAOS-BLD-FLN-A-WR",
          "name": "Wretched",
          "text": "This operative can perform the charge action while it has a Conceal order. If this operative is incapacitated during the Fight action, you can strike with one of your unresolved successes before it is removed from the killzone."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-FLN-SKB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-GNR",
      "name": "Traitor Gunner",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "GUNNER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-GNR-FL",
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
          "id": "CHAOS-BLD-GNR-GL",
          "name": "Grenade Launcher",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Frag",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/4",
              "rules": [
                "Blast 2\\""
              ]
            },
            {
              "name": "Krak",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-BLD-GNR-MG",
          "name": "Meltagun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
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
          "id": "CHAOS-BLD-GNR-PG",
          "name": "Plasma Gun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Standard",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/6",
              "rules": [
                "Piercing 1"
              ]
            },
            {
              "name": "Supercharge",
              "atk": "4",
              "hit": "4+",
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
          "id": "CHAOS-BLD-GNR-BAY",
          "name": "Bayonet",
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
      "abilities": [],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-GNR-BAY",
            "CHAOS-BLD-GNR-FL"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-BLD-GNR-BAY",
            "CHAOS-BLD-GNR-GL"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-BLD-GNR-BAY",
            "CHAOS-BLD-GNR-MG"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-BLD-GNR-BAY",
            "CHAOS-BLD-GNR-PG"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-OGR",
      "name": "Traitor Ogryn",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 16,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "OGRYN"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "CHAOS-BLD-OGR-PMAMC",
          "name": "Power Maul and Mutant Claw",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/6",
              "rules": [
                "Rending",
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-BLD-OGR-A-AOM",
          "name": "Avalanche Of Muscle",
          "text": "Whenever this operative endts its move during the Charge action, you can inflict 1D3 damage on one enemy operative within its control range."
        },
        {
          "id": "CHAOS-BLD-OGR-A-BRU",
          "name": "Brute",
          "text": "Whenever an opponent is selecting a valid target, if this operative has a conceal order, it cannot use Light Terrain for cover. While this can allow this operative to be targeted (assuming it is visible) it does not remove its cover save (if any)."
        },
        {
          "id": "CHAOS-BLD-OGR-A-CE",
          "name": "Chem Enhanced",
          "text": "You can ignore any changes to this operatives APL stat and it is not affected by enemy operatives' Shock and Stun rules."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-OGR-PMAMC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-SS",
      "name": "Traitor Sharpshooter",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "SHARPSHOOTER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-SS-LL",
          "name": "Long-Las",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Mobile",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            },
            {
              "name": "Stationary",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Devastating 1",
                "Heavy (Dash only)",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-BLD-SS-BAY",
          "name": "Bayonet",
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
          "id": "CHAOS-BLD-SS-A-ANWIB",
          "name": "A Name Whispered In Blood",
          "text": "**STRATEGIC GAMBIT** in the first turning point.\\n\\nSelect one enemy operative. Whenever this operative is shooting that enemy operative treat this operative as if it has one of your Blooded tokens and is under the GAZE OF THE GODS."
        },
        {
          "id": "CHAOS-BLD-SS-A-CAM",
          "name": "Camo Cloak",
          "text": "Whenever an operative is shooting this operative, if you can retain any cover saves, you can retain one additional cover save. This is not cumulative with improved cover saves from vantage terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-SS-LL",
            "CHAOS-BLD-SS-BAY"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-THUG",
      "name": "Traitor Thug",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "THUG"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-THUG-HC",
          "name": "Heavy Club",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/4",
              "rules": [
                "Brutal"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-BLD-THUG-A-TGH",
          "name": "Tough",
          "text": "Whenever this operative is fighting or retaliating, or an operative is shooting it, normal damage of 3 or more inflicts 1 less damage on it."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-THUG-HC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-TRS",
      "name": "Traitor Trench Sweeper",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 9,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "TRENCH SWEEPER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-TRS-LG",
          "name": "Shotgun",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-BLD-TRS-BAS",
          "name": "Bayonet and Shield",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "*Shield"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-BLD-TRS-A-SHLD",
          "name": "*Shield",
          "text": "Whenever this operative is fighting or retaliating with this weapon, each of your blocks can be allocated to block two unresolved successes (Instead of one)."
        },
        {
          "id": "CHAOS-BLD-TRS-A-SHLDg",
          "name": "Shielding",
          "text": "Whenever this operative is activated, you can use this rule.\\nIf you do, until the start of this operative's next activation:\\n\\n- Subtract 2\\" from its Move stat\\n- Whenever an operative is shooting this operative, you can re-roll any of your defence dice"
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-TRS-LG",
            "CHAOS-BLD-TRS-BAS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-BLD-TRP",
      "name": "Traitor Trooper",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "BLOODED",
        "CHAOS",
        "TROOPER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-BLD-TRP-LG",
          "name": "Lasgun",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-BLD-TRP-BAY ",
          "name": "Bayonet",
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
          "id": "CHAOS-BLD-TRP-A-GA",
          "name": "Group Activation",
          "text": "Whenever this operative is expended, you must then activate any other ready friendly BLOODED TROOPPER operative (if able) before your opponent activates.\\nWhen that other operative is expended, your opponent then activates as normal (in other words, you cannot activate more than two operatives as specified with this rule)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-BLD-TRP-LG",
            "CHAOS-BLD-TRP-BAY "
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "CHAOS-BLD-S-BD",
      "name": "Bitter Demise",
      "text": "Whenever a friendly BLOODED operative is incapacitated, before it is removed from the killzone, roll 1D3;\\n on a 3 (or 2+ if that friendly operative has one of your Blooded tokens), inflict damage equal to the result on one enemy operative visible to and within 2\\" of that friendly operative.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-BLD-S-GK",
      "name": "Glory Kill",
      "text": "Select one enemy operative. Until the end of the turning point, whenever a friendly BLOODED operative is shooting against, fighting against, or retaliating against that enemy operative, its weapons have the Ceaseless weapon rule, or Relentless if that shooting, fighting, or retaliating operative has one of your Blooded tokens.\\n **Ceaseless:** Can re-roll any or all results of one value (e.g. all results of 2)\\n **Relentless:** Can re-roll any or all Attack dice.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-BLD-S-MG",
      "name": "Malevolent Grit",
      "text": "Whenever an operative is shooting a friendly BLOODED operative that has one of your Blooded tokens or is wholly within your opponent's territory, you can re-roll one of your defence dice.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-BLD-S-RA",
      "name": "Reckless Aspirant",
      "text": "Whenever a friendly BLOODED operative that is wholly within your opponent's territory and does not have one of your Blooded tokens is shooting or fighting, its weapons have the Accurate 1 weapon rule.\\n\\nWhenever a friendly BLOODED operative that has one of your blooded tokens is wholly within your opponent's territory, its weapons have the Punishing weapon rule.\\n**Punishing:** If you retain any critical successes, you can retain one of your fails as a normal success instead of discarding it.\\n**Accurate 1:** You can retain 1 Attack Die as a normal success without rolling it.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-BLD-T-CD",
      "name": "Callous Disregard",
      "text": "Use this firefight ploy when a friendly BLOODED operative performs the Shoot action and you are selecting a valid target.\\nHaving other friendly BLOODED operatives within an enemy operative's control range does not prevent that enemy operative from being selected.\\nUntil the end of that action, whenever you discard an attack die as a fail, inflict damage equal to the die result on one friendly operative of your choice within control range of the target.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-BLD-T-DF",
      "name": "Dark Favour",
      "text": "Use this firefight ploy when a friendly BLOODED operative that has one of your Blooded tokens is selected as the valid target of a shoot action or to fight against during the Fight action.\\n Select one other friendly BLOODED operative visible to and within 3\\" of that first friendly operative to become the valid target or to be fought against (as appropriate) instead, even if it normally would not be valid for this.\\n If it is the Fight action, treat that other operative as being within the fighting operative's control range for the duration of that action. If it is the Shoot action, that other operative is only in cover or obscured if the original target was.\\n\\n This ploy has no effect if it is the shoot action and the ranged weapon has the Blast or Torrent special rule.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-BLD-T-MOR",
      "name": "Moment Of Repute",
      "text": "Use this firefight ploy during the activation fo a friendly BLOODED operative that is under the GAZE OF THE GODS before or after it performs an action.\\n\\nUntil the end of that operative's activation, add 1 to its APL stat.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-BLD-T-RE",
      "name": "Reward Earned",
      "text": "Use this firefight ploy when an enemy operative is incapacitated by a friendly BLOODED operative within 2\\" of it that has one of your Blooded tokens.\\n\\nYou gain one Blooded token.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "CHAOS-BLD-CS",
      "name": "Chaos Sigil",
      "text": "The Reward Earned firefight ploy costs you 0 CP."
    },
    {
      "id": "CHAOS-BLD-ST",
      "name": "Sinister Trophies",
      "text": "Whenever an enemy operative is shooting against, fighting against, or retaliating against a friendly BLOODED operative that has one of your Blooded tokens and is within 2\\" of it,\\nyour opponent cannot re-roll their attack dice results of 1."
    },
    {
      "id": "CHAOS-BLD-SOBW",
      "name": "Symbols of Bloody Worship",
      "text": "Whenever a friendly BLOODED operative ends an action, if it was not incapacitated but inflicted damage on any enemy operatives during that action, it regains 1 lost wound."
    },
    {
      "id": "CHAOS-BLD-WB",
      "name": "Wicked Blades",
      "text": "Add 1 to both Dmg stats of each friendly BLOODED operative's bayonet, bayonet and shield, and improvised blade for the battle."
    }
  ],
  "repeatable": [
    "TROOPER"
  ],
  "size": 14
}
`;export{e as default};