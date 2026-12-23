var e=`{
  "schemaVersion": 1,
  "id": "TAU-FSKB",
  "name": "Farstalker Kinband",
  "faction": "TAU",
  "archetypes": [
    "Infiltration",
    "Recon"
  ],
  "description": "Farstalker Kinbands operate as scouts for the Kroot species. They range far and wide throughout the galaxy, seeking new and valuable genetic material to return to their Shapers. Farstalker Kinbands contain expert trackers, hunters and guerrilla fighters who are capable of matching far more technologically advanced foes.",
  "composition": "A FARSTALKER KINBAND killteam is composed of:\\n\\n- 1 FARSTALKER KINBAND KILL-BROKER operative with one of the following options:\\n  - Kroot rifle; ritual blade\\n  - Pulse weapon; ritual blade\\n- 11 FARSTALKER KINBAND operatives selected from the following list:\\n  - BOW-HUNTER\\n  - COLD-BLOOD\\n  - CUT-SKIN\\n  - HOUND\\n  - LONG-SIGHT\\n  - PISTOLIER\\n  - STALKER\\n  - TRACKER\\n  - HEAVY GUNNER with one of the following options:\\n    - Dvorgite skinner; blade\\n    - Londaxi tribalest; blade\\n  - WARRIOR with one of the following options:\\n    - Kroot rifle; blade\\n    - Kroot scattergun; blade\\n\\nOther than HOUND and WARRIOR operatives, your kill team can only include each operative on this list once. Your kill team can only include up to two HOUND operatives.",
  "factionRules": [
    {
      "id": "TAU-FSKB-KB-A-FS",
      "name": "Farstalkers",
      "text": "In the Ready step of each Strategy phase, you can change the order of up to three friendly FARSTALKER KINBAND operatives that are not within control range of enemy operatives.\\n\\nWhenever it’s your turn to counteract, you can change the order of one friendly FARSTALKER KINBAND operative that’s not within control range of enemy operatives instead.\\nThis still counts as you counteracting (so activation alternates back to your opponent afterwards), but doesn’t count as that friendly operative’s counteraction for this turning point."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "TAU-FSKB-KB",
      "name": "Kroot Kill-Broker",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 9,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "LEADER",
        "KROOT",
        "KILL-BROKER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "TAU-FSKB-KB-KR",
          "name": "Kroot Rifle",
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
          "id": "TAU-FSKB-KB-PC",
          "name": "Pulse Weapon",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": []
            }
          ]
        },
        {
          "id": "TAU-FSKB-KB-RB",
          "name": "Ritual Blade",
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
        }
      ],
      "abilities": [
        {
          "id": "TAU-FSKB-KB-A-CTK",
          "name": "Call The Kill",
          "text": "**STRATEGIC GAMBIT** if this operative is in the killzone.\\n Select one enemy operative to be your mark for the turning point.\\n Whenever a friendly FARSTALKER KINBAND operative is shooting against, fighting against or retaliating against your mark, that friendly operative’s weapons have the Balanced weapon rule.\\n Whenever your mark is incapacitated, you can select a new enemy operative to be your mark for the turning point (and can continue to do so during this turning point)."
        },
        {
          "id": "TAU-FSKB-KB-A-VS",
          "name": "Victory Shriek",
          "text": "Whenever your mark is incapacitated, you can select one friendly FARSTALKER KINBAND operative within 6\\" of this operative.\\n Until the end of the battle, that operative’s weapons have the Balanced weapon rule. Each friendly operative can only be selected for this rule once per battle."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-KB-KR",
            "TAU-FSKB-KB-RB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "TAU-FSKB-KB-PC",
            "TAU-FSKB-KB-RB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-BH",
      "name": "Kroot Bow-Hunter",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "BOW-HUNTER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-BH-AB",
          "name": "Accelerator Bow",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Fused Arrow",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing 1"
              ]
            },
            {
              "name": "Glide Arrow",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Silent"
              ]
            },
            {
              "name": "Voltaic Arrow",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Blast 1\\""
              ]
            }
          ]
        },
        {
          "id": "TAU-FSKB-BH-BL",
          "name": "Blade",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-FSKB-BH-NRG",
          "name": "Energise",
          "text": "Until the end of the turning point or until this operative has shot with its accelerator bow (whichever comes first), all profiles of its accelerator bow have the Lethal 5+ weapon rule.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-BH-AB",
            "TAU-FSKB-BH-BL"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-CB",
      "name": "Kroot Cold-Blood",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 9,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "COLD-BLOOD"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-CB-KR",
          "name": "Kroot Rifle",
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
          "id": "TAU-FSKB-CB-BL",
          "name": "Blade",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-FSKB-CB-A-CB",
          "name": "Cold-Blooded",
          "text": "Whenever this operative is shooting against, fighting against or retaliating against a wounded enemy operative, this operative’s weapons have the Lethal 5+ weapon rule;\\nif that enemy operative is also injured, this operative’s weapons also have the Rending weapon rule."
        },
        {
          "id": "TAU-FSKB-CB-A-HRD",
          "name": "Hardy",
          "text": "Whenever an attack dice would inflict Critical Dmg on this operative, you can choose for that attack dice to inflict Normal Dmg instead."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-CB-KR",
            "TAU-FSKB-CB-BL"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-CS",
      "name": "Kroot Cut-Skin",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "CUT-SKIN"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-CS-CSB",
          "name": "Cut-Skin's Blades",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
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
          "id": "TAU-FSKB-CS-A-SA",
          "name": "Savage Assault",
          "text": "The first time this operative performs the Fight action during each of its activations, if neither it nor the enemy operative in that sequence is incapacitated,\\nthis operative can immediately perform a free Fight action afterwards, but it can only fight against that enemy operative (and only if it’s still valid to fight against).\\nThis takes precedence over action restrictions."
        },
        {
          "id": "TAU-FSKB-CS-A-VD",
          "name": "Vicious Duellist",
          "text": "Whenever this operative is fighting or retaliating, for each attack dice your opponent discards as a fail, inflict 1 damage on the enemy operative in that sequence."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-CS-CSB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-HGNR",
      "name": "Kroot Heavy Gunner",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "HEAVY GUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-HGNR-DV",
          "name": "Dvorgite Skinner",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\"",
                "Heavy (Reposition only)",
                "Piercing 2",
                "Torrent 2\\""
              ]
            }
          ]
        },
        {
          "id": "TAU-FSKB-HGNR-LT",
          "name": "Londaxi Tribalest",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Heavy (Reposition only)",
                "Piercing 1",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "TAU-FSKB-HGNR-BL",
          "name": "Blade",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-HGNR-DV",
            "TAU-FSKB-HGNR-BL"
          ],
          "choose": []
        },
        {
          "fixed": [
            "TAU-FSKB-HGNR-LT",
            "TAU-FSKB-HGNR-BL"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-HND",
      "name": "Kroot Hound",
      "move": "8\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "HOUND"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-HND-RF",
          "name": "Ripping Fangs",
          "type": "melee",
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
        }
      ],
      "abilities": [
        {
          "id": "TAU-FSKB-HND-A-BT",
          "name": "Bad-Tempered",
          "text": "Whenever an enemy operative performs the Fight action, if this operative is a valid operative to fight against, you can force them to select this operative to fight against instead.\\n Whenever an enemy operative ends the Charge action within control range of another friendly FARSTALKER KINBAND operative within 3\\" of this operative, if this operative isn’t within control range of enemy operatives,\\n this operative can immediately perform a free Charge action (you can change its order to Engage to do so), but must end that move within control range of that enemy operative."
        },
        {
          "id": "TAU-FSKB-HND-A-BST",
          "name": "Beast",
          "text": "This operative cannot perform any actions other than Charge, Dash, Fall Back, Fight, Gather, Guard, Reposition, Pick Up Marker and Place Marker. It cannot use any weapons that aren’t on its datacard."
        },
        {
          "id": "TAU-FSKB-HND-GAT",
          "name": "Gather",
          "text": "Perform a free Dash or Reposition action with this operative. During that move, you can perform a free Pick Up Marker or Place Marker action with this operative (you can determine control during that action to do so),\\nand any remaining move distance it had from the Dash or Reposition action can be used after it does so.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-HND-RF"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-LS",
      "name": "Kroot Long-Sight",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "LONG-SIGHT"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-LS-KHR",
          "name": "Kroot Hunting Rifle",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Concealed",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Heavy",
                "Devastating 3",
                "Silent",
                "*Concealed Position"
              ]
            },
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
                "Heavy",
                "Devastating 3"
              ]
            }
          ]
        },
        {
          "id": "TAU-FSKB-LS-BL",
          "name": "Blade",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-FSKB-LS-A-CP",
          "name": "*Concealed Position",
          "text": "This operative can only use this weapon the first time it’s performing the Shoot action during the battle."
        },
        {
          "id": "TAU-FSKB-LS-LS",
          "name": "Long-Sight",
          "text": "Until the start of this operative’s next activation:\\n\\n- The concealed and stationary profiles of its Kroot hunting rifle have the Lethal 5+ weapon rule.\\n- Whenever it’s shooting with its Kroot hunting rifle, enemy operatives cannot be obscured.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-LS-KHR",
            "TAU-FSKB-LS-BL"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-PST",
      "name": "Kroot Pistolier",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "PISTOLIER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-PST-DKP",
          "name": "Dual Kroot Pistols",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Focused",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\"",
                "Ceaseless",
                "Lethal 5+"
              ]
            },
            {
              "name": "Salvo",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\"",
                "*Salvo"
              ]
            }
          ]
        },
        {
          "id": "TAU-FSKB-PST-BL",
          "name": "Blade",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-FSKB-PST-A-SLV",
          "name": "*Salvo",
          "text": "Select up to two different valid targets that aren't within control ranges of friendly operatives. Shoot with this weapon against both of them in an order of your choice (roll each sequence separately)."
        },
        {
          "id": "TAU-FSKB-PST-A-QD",
          "name": "Quick Draw",
          "text": "Once per turning point, when an enemy operative is performing the Shoot action and this operative is selected as the valid target (or if it will be a secondary target from the Blast weapon rule),\\nif this operative is ready, you can interrupt that action to use this rule.\\nIf you do, this operative can immediately perform a free Shoot action with its dual Kroot pistols (focused) against that enemy operative (you can change its order to Engage to do so),\\nbut that enemy operative must be a valid target."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-PST-DKP",
            "TAU-FSKB-PST-BL"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-STK",
      "name": "Kroot Stalker",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "STALKER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-STK-KSG",
          "name": "Kroot Scattergun",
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
          "id": "TAU-FSKB-STK-SB",
          "name": "Stalker's Blade",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Balanced",
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-FSKB-STK-A-STK",
          "name": "Stalker",
          "text": "This operative can perform the Charge action while it has a Conceal order."
        },
        {
          "id": "TAU-FSKB-STK-SA",
          "name": "Stealth Attack",
          "text": "Perform a free Charge action with this operative, but don’t exceed its Move stat (i.e. don’t add 2\\"). Then immediately perform a free Fight action with this operative.\\nThe first time you strike during that action, you can immediately resolve another of your successes as a strike (before your opponent).\\n\\nThis operative cannot perform this action while it has an Engage order, while within control range of an enemy operative, or if it isn’t within 1\\" of Light or Heavy terrain.",
          "ap": 2
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-STK-KSG",
            "TAU-FSKB-STK-SB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-TRK",
      "name": "Kroot Tracker",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "TRACKER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-TRK-KR",
          "name": "Kroot Rifle",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        },
        {
          "id": "TAU-FSKB-TRK-BL",
          "name": "Blade",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-FSKB-TRK-FTEA",
          "name": "From The Eye Above",
          "text": "**SUPPORT** Select one other friendly FARSTALKER KINBAND operative visible to and within 6\\" of this operative. Until the end of that operative’s next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "TAU-FSKB-TRK-MFTH",
          "name": "Marked For The Hunt",
          "text": "Remove your Pech’ra marker from the killzone (if any). Then place your Pech’ra marker visible to this operative, or on Vantage terrain of a terrain feature that’s visible to this operative.\\nWhenever a friendly FARSTALKER KINBAND operative is shooting an enemy operative that has that marker within its control range, that friendly operative’s ranged weapons have the Seek Light weapon rule.\\n\\nAt the start of this operative’s next activation or if it’s removed from the killzone (whichever comes first), remove your Pech’ra marker from the killzone.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-TRK-KR",
            "TAU-FSKB-TRK-BL"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-FSKB-WAR",
      "name": "Kroot Warrior",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "FARSTALKER KINBAND",
        "T’AU EMPIRE",
        "KROOT",
        "WARRIOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "TAU-FSKB-WAR-KR",
          "name": "Kroot Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        },
        {
          "id": "TAU-FSKB-WAR-KSG",
          "name": "Kroot Scattergun",
          "type": "ranged",
          "default": false,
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
          "id": "TAU-FSKB-WAR-BL",
          "name": "Blade",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-FSKB-WAR-A-RFA",
          "name": "Ready For Anything",
          "text": "Once per turning point, during a friendly WARRIOR operative’s activation, you can use the Meat, Piercing Shot or Toxin Shot rule (see faction equipment) for that operative. Doing so doesn’t count for its once per turning point limit."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-FSKB-WAR-KR",
            "TAU-FSKB-WAR-BL"
          ],
          "choose": []
        },
        {
          "fixed": [
            "TAU-FSKB-WAR-KSG",
            "TAU-FSKB-WAR-BL"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "TAU-FSKB-S-BND",
      "name": "Bound",
      "text": "During each friendly FARSTALKER KINBAND operative’s activation, you can ignore the first vertical distance of 2\\" they move during one climb up.",
      "kind": "strategy"
    },
    {
      "id": "TAU-FSKB-S-CT",
      "name": "Cut-Throats",
      "text": "Add 1 to the Atk stat of friendly FARSTALKER KINBAND operatives' melee weapons (to a maximum of 5).",
      "kind": "strategy"
    },
    {
      "id": "TAU-FSKB-S-PR",
      "name": "Prey",
      "text": "Whenever a friendly FARSTALKER KINBAND operative is shooting during an activation in which it hasn’t performed the Charge, Fall Back or Reposition action, its ranged weapons have the Balanced and Severe weapon rules; if the weapon already has the Balanced weapon rule, it has the Ceaseless and Severe weapon rules instead.\\n Note that operative isn’t restricted from performing those actions after shooting.\\n**Severe:** If you do not retain any critical successes, you can change one of your normal successes to a critical success. Any rules that take effect as a result of retaining a critical success (e.g. Devastating, Piercing Crits, etc.) still do.\\n**Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "TAU-FSKB-S-RG",
      "name": "Rogue",
      "text": "Whenever an operative is shooting a friendly FARSTALKER KINBAND operative:\\n\\n- Ignore the Saturate weapon rule.\\n- If you can retain any cover saves, you can retain one additional cover save, or you can retain one cover save as a critical success instead. This isn’t cumulative with improved cover saves from Vantage terrain.\\n\\n**Saturate:** The defender cannot retain Cover saves.",
      "kind": "strategy"
    },
    {
      "id": "TAU-FSKB-T-PCH",
      "name": "Poach",
      "text": "Use this firefight ploy during a friendly FARSTALKER KINBAND operative’s activation. Until the end of that activation, that operative doesn’t have to control a marker to perform the Pick Up Marker or mission actions that usually require this (taking precedence over that action’s conditions – it only needs to contest the marker).",
      "kind": "firefight"
    },
    {
      "id": "TAU-FSKB-T-SA",
      "name": "Slip Away",
      "text": "Use this firefight ploy during a friendly FARSTALKER KINBAND operative’s activation, before or after it performs an action. During that activation, that operative can perform the Fall Back action for 1 less AP.",
      "kind": "firefight"
    },
    {
      "id": "TAU-FSKB-T-SAMB",
      "name": "Savage Ambush",
      "text": "Use this firefight ploy during the Fight action when a ready friendly FARSTALKER KINBAND operative that has Light or Heavy terrain within its control range is selected to fight against.\\nIn the Resolve Attack Dice step of that sequence, you resolve the first attack dice (i.e. defender instead of attacker).",
      "kind": "firefight"
    },
    {
      "id": "TAU-FSKB-T-VFTKB",
      "name": "Vengeance For The Kinband",
      "text": "Use this firefight ploy when a friendly FARSTALKER KINBAND operative is incapacitated by an enemy operative.\\nUntil the end of the battle, whenever another friendly FARSTALKER KINBAND operative is shooting against, fighting against or retaliating against that enemy operative, that other friendly operative’s weapons have the Relentless weapon rule.\\nYou cannot use this ploy again during the battle until that enemy operative is incapacitated.\\n**Relentless:** Can re-roll any or all Attack dice.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "TAU-FSKB-PS",
      "name": "Piercing Shot",
      "text": "Once per turning point, when a friendly FARSTALKER KINBAND operative is performing the Shoot action and you select a Kroot rifle, Kroot scattergun or dual Kroot pistols (focused), you can use this rule.\\n If you do, until the end of that action, that weapon has the Piercing 1 weapon rule.\\nYou cannot use the Piercing Shot and Toxin Shot rules during the same action."
    },
    {
      "id": "TAU-FSKB-TS",
      "name": "Toxin Shot",
      "text": "Once per turning point, when a friendly FARSTALKER KINBAND operative is performing the Shoot action and you select a Kroot rifle, Kroot scattergun or dual Kroot pistols (focused), you can use this rule.\\n If you do, until the end of that action, that weapon has the Lethal 5+ and Stun weapon rules.\\nYou cannot use the Piercing Shot and Toxin Shot rules during the same action."
    },
    {
      "id": "TAU-FSKB-MEAT",
      "name": "Meat",
      "text": "Once per turning point, when a friendly FARSTALKER KINBAND operative (excluding HOUND) is activated, if it’s not within control range of enemy operatives, you can use this rule. If you do, that friendly operative regains D3+1 lost wounds."
    },
    {
      "id": "TAU-FSKB-TRP",
      "name": "Trophy",
      "text": "Once per battle, during a friendly FARSTALKER KINBAND operative's activation (excluding HOUND), before or after it performs an action, if it’s not within control range of enemy operatives, you can use this rule.\\n If you do, add 1 to that friendly operative’s APL stat until the end of its activation."
    }
  ],
  "repeatable": [
    "HOUND",
    "WARRIOR"
  ],
  "size": 12
}
`;export{e as default};