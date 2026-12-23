var e=`{
  "schemaVersion": 1,
  "id": "IMP-TEMPAQ",
  "name": "Tempestus Aquilon",
  "faction": "IMP",
  "archetypes": [
    "Recon",
    "Seek And Destroy"
  ],
  "description": "\\"It doesn't matter who or what the enemy are. If they stand between us and following our orders, they'll die for it.\\"\\n\\n*--Tempestus Aquilon Therka Drayv, prior to the Ossinium Drop*",
  "composition": "A TEMPESTUS AQUILON KillTeam is composed of:\\n\\n- 1 TEMPESTUS AQUILON TEMPESTOR operative with one of the following options:\\n  - Hot-Shot Laspistol; Power Weapon\\n  - Relic Bolt Pistol; Chainsword\\n  - Hot-Shot Lascarbine; Fists\\n- 1 SERVO-SENTRY with one of the following options:\\n  - Flamer\\n  - Grenade Launcher\\n  - Hot-Shot Volley Gun\\n- 9 TEMPESTUS AQUILON operatives selected from the following list:\\n  - GRENADIER\\n  - GUNFIGHTER\\n  - GUNNER with Melta Carbine and Fists\\n  - GUNNER with Plasma Carbine and Fists\\n  - MARKSMAN\\n  - PRECURSOR\\n  - TROOPER\\n\\nOther than TROOPER operatives, your killteam can only include each operative above once.",
  "factionRules": [
    {
      "id": "IMP-TEMPAQ-TEMP-A-DI",
      "name": "Drop Insertion",
      "text": "When setting up a TEMPESTUS AQUILON kill team before the battle, the first third of your kill team must be set up as normal.\\nEach third thereafter can be set up above: place them to one side instead of in the killzone.\\nFor each third that is set up above, you must set up the whole third in this way (not some of them), then place your Drop markers wholly within your drop zone.\\n\\nAs a STRATEGIC GAMBIT in the first and second Turning Point, you can move your Drop markers up to 4\\", measuring the horizontal distance only. In close quarters, this can be measured and moved through walls.\\n\\nDuring the Firefight Phase, friendly TEMPESTUS AQUILON operatives set up above are activated as normal.\\nWhen you do, you can either expend or land that operative. If it lands, set it up in the killzone in a location it can be placed as follows (it is no longer set up above):\\n\\n- Within 3\\" of one of your Drop markers, measuring the horizontal distance only, or wholly within your drop zone.\\n- Not within Control range of an enemy operative (unless you're setting up a PRECURSOR operative, which can be set up within Control range of an enemy operative)\\n- With no part of its base underneath Vantage terrain\\n- With an order of your choice\\n\\nThe operative is treated as performing the Reposition action (spent the AP accordingly), then continue its activation as normal. It is Obscured until the end of the next Activation or the end of the Turning Point (whichever comes first).\\n\\nLess than half of your operatives can be set up above by the end of the first Turning Point. In other words, by the end of the first Turning Point, more than half of your operatives must have been set up in the killzone during the battle.\\n\\nWhen readying your operatives during the second and third Turning Points, remove one of your Drop markers. This means operatives still set up above are incapacitated at the end of the second Turning Point."
    },
    {
      "id": "IMP-TEMPAQ-TEMP-A-GC",
      "name": "Grav Chute",
      "text": "Whenever a friendly TEMPESTUS AQUILON operative is dropping, ignore the vertical distance."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "IMP-TEMPAQ-TEMP",
      "name": "Aquilon Tempestor",
      "move": "6\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 9,
      "keywords": [
        "TEMPESTUS AQUILON",
        "IMPERIUM",
        "LEADER",
        "TEMPESTOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-TEMPAQ-TEMP-HSLC",
          "name": "Hot-Shot Lascarbine",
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
          "id": "IMP-TEMPAQ-TEMP-HSLP",
          "name": "Hot-Shot Laspistol",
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
          "id": "IMP-TEMPAQ-TEMP-RBP",
          "name": "Relic Bolt Pistol",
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
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-TEMPAQ-TEMP-CS",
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
          "id": "IMP-TEMPAQ-TEMP-F",
          "name": "Fists",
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
          "id": "IMP-TEMPAQ-TEMP-PW",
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
          "id": "IMP-TEMPAQ-TEMP-CMD",
          "name": "Command",
          "text": "**Support:** Select one friendly TEMPESTUS AQUILON operative (excluding SERVO-SENTRY) Visible To and within 6\\" of this operative. Until the end of that operative's next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within Control Range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-TEMPAQ-TEMP-A-VET",
          "name": "Tempestus Veteran",
          "text": "Once per battle, you can either use a Firefight Ploy for 0 CP if this is the specific TEMPESTUS AQUILON operative, or the Command Re-Roll Firefight Ploy for 0 CP if this is the operative the attack or defence die was rolled for."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-TEMPAQ-TEMP-HSLP",
            "IMP-TEMPAQ-TEMP-PW"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-TEMPAQ-TEMP-RBP",
            "IMP-TEMPAQ-TEMP-CS"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-TEMPAQ-TEMP-HSLC",
            "IMP-TEMPAQ-TEMP-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-TEMPAQ-GRN",
      "name": "Aquilon Grenadier",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "TEMPESTUS AQUILON",
        "IMPERIUM",
        "GRENADIER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-TEMPAQ-GRN-HSLP",
          "name": "Hot-Shot Laspistol",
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
          "id": "IMP-TEMPAQ-GRN-MB",
          "name": "Melta Bomb",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/3",
              "rules": [
                "Range 3\\"",
                "Devastating 3",
                "Heavy (Reposition only)",
                "Limited 1",
                "Piercing 2"
              ]
            }
          ]
        },
        {
          "id": "IMP-TEMPAQ-GRN-F",
          "name": "Fists",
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
        }
      ],
      "abilities": [
        {
          "id": "IMP-TEMPAQ-GRN-A-GRN",
          "name": "Grenadier",
          "text": "This operative can use Frag, Krak, Smoke, and Stun Grenades (see universal equipment). Doing so does not count towards any limited uses you have (i.e. if you also select those grenades from equipment for other operatives).\\n Whenever this operative is using a Frag or Krak Grenade, improve the HIT stat of that weapon by 1."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-TEMPAQ-GRN-HSLP",
            "IMP-TEMPAQ-GRN-MB",
            "IMP-TEMPAQ-GRN-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-TEMPAQ-GF",
      "name": "Aquilon Gunfighter",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "TEMPESTUS AQUILON",
        "IMPERIUM",
        "GUNFIGHTER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-TEMPAQ-GF-HSLP",
          "name": "Hot-Shot Laspistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Focused",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Ceaseless",
                "Rending"
              ]
            },
            {
              "name": "Salvo",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "*Salvo"
              ]
            }
          ]
        },
        {
          "id": "IMP-TEMPAQ-GF-HSLPPB",
          "name": "Hot-Shot Laspistol (Point Blank)",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Ceaseless"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-TEMPAQ-GF-A-SLV",
          "name": "*Salvo",
          "text": "Select up to two valid targets. Shoot this weapon against both of them in an order of your choice (roll each sequence separately)."
        },
        {
          "id": "IMP-TEMPAQ-GF-A-GF",
          "name": "Gunfight",
          "text": "Whenever an enemy operative within 8\\" of this operative shoots this operative, keep track of each Attack die that is discarded as a fail.\\nAfter the action, before incapacitated operatives are removed (including this one, if relevant), this operative can perform a free Shoot action (change its order to Engage to do so), but it can only target that enemy operative with its Hot-Shot Laspistols (Focused), and you only roll a number of Attack dice equal to the opponent's discarded Attack dice plus one (to a maximum of four)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-TEMPAQ-GF-HSLP",
            "IMP-TEMPAQ-GF-HSLPPB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-TEMPAQ-GNR",
      "name": "Aquilon Gunner",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "TEMPESTUS AQUILON",
        "IMPERIUM",
        "GUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-TEMPAQ-GNR-MC",
          "name": "Melta Carbine",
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
          "id": "IMP-TEMPAQ-GNR-PC",
          "name": "Plasma Carbine",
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
          "id": "IMP-TEMPAQ-GNR-F",
          "name": "Fists",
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
        }
      ],
      "abilities": [],
      "loadouts": [
        {
          "fixed": [
            "IMP-TEMPAQ-GNR-MC",
            "IMP-TEMPAQ-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-TEMPAQ-GNR-PC",
            "IMP-TEMPAQ-GNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-TEMPAQ-MRK",
      "name": "Aquilon Marksman",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "TEMPESTUS AQUILON",
        "IMPERIUM",
        "MARKSMAN"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-TEMPAQ-MRK-HSLL",
          "name": "Hot-Shot Longlas",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Concealed",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Devastating 3",
                "Heavy",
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
                "Devastating 3",
                "Heavy"
              ]
            }
          ]
        },
        {
          "id": "IMP-TEMPAQ-MRK-F",
          "name": "Fists",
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
        }
      ],
      "abilities": [
        {
          "id": "IMP-TEMPAQ-MRK-A-CONC",
          "name": "*Concealed Position",
          "text": "This operative can only use this weapon the first time it is performing the Shoot action during the battle."
        },
        {
          "id": "IMP-TEMPAQ-MRK-A-SNPVANT",
          "name": "Sniper's Vantage",
          "text": "Whenever this operative is on Vantage terrain and is shooting an operative that has an Engage order and is at least 2\\" lower than it, all profiles of its Hot-Shot Long-Las have the Severe weapon rule."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-TEMPAQ-MRK-HSLL",
            "IMP-TEMPAQ-MRK-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-TEMPAQ-PRE",
      "name": "Aquilon Precursor",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "TEMPESTUS AQUILON",
        "IMPERIUM",
        "PRECURSOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-TEMPAQ-PRE-HSLP",
          "name": "Hot-Shot Laspistol",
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
          "id": "IMP-TEMPAQ-PRE-TD",
          "name": "Tempestus Dagger",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Lethal 5+",
                "Ceaseless"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-TEMPAQ-PRE-A-DYN",
          "name": "Dynamic",
          "text": "Whenever this operative performs the Fight or Shoot action, it can immediately perform a free Dash action afterwards. It can do so even if it performed the Charge action during this activation, but can only use the remaining distance it had from that Charge action (to a maximum of 3\\")."
        },
        {
          "id": "IMP-TEMPAQ-PRE-A-VKF",
          "name": "Vicious Knife Fighter",
          "text": "Whenever this operative is fighting, after resolving your first Attack die, you can immediately resolve another (before your opponent)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-TEMPAQ-PRE-HSLP",
            "IMP-TEMPAQ-PRE-TD"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-TEMPAQ-SS",
      "name": "Aquilon Servo-Sentry",
      "move": "4\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 10,
      "keywords": [
        "TEMPESTUS AQUILON",
        "IMPERIUM",
        "SERVO-SENTRY"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "IMP-TEMPAQ-SS-FL",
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
          "id": "IMP-TEMPAQ-SS-GL",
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
          "id": "IMP-TEMPAQ-SS-HSVG",
          "name": "Hot-Shot Volley Gun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1",
                "Torrent 1\\""
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-TEMPAQ-SS-A-MAC",
          "name": "Machine",
          "text": "This operative cannot perform any actions other than Dash, Fall Back, Reposition, and Shoot. It cannot retaliate, assist in a fight, or use any weapons that are not on its datacard."
        },
        {
          "id": "IMP-TEMPAQ-SS-A-TUR",
          "name": "Turret",
          "text": "This operative can perform two Shoot actions during its activation."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-TEMPAQ-SS-FL"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-TEMPAQ-SS-GL"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-TEMPAQ-SS-HSVG"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-TEMPAQ-TRP",
      "name": "Aquilon Trooper",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "TEMPESTUS AQUILON",
        "IMPERIUM",
        "TROOPER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-TEMPAQ-TRP-HSLC",
          "name": "Hot-Shot Lascarbine",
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
          "id": "IMP-TEMPAQ-TRP-F",
          "name": "Fists",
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
        }
      ],
      "abilities": [
        {
          "id": "IMP-TEMPAQ-TRP-A-RAP",
          "name": "Rapid Insertion",
          "text": "STRATEGIC GAMBIT in the first Strategy Phase. Each friendly TEMPESTUS AQUILON TROOPER operative wholly within your drop zone can immediately perform a free Reposition action, but must finish that action wholly within 3\\" of your drop zone."
        },
        {
          "id": "IMP-TEMPAQ-TRP-A-SWL",
          "name": "Swift Landing",
          "text": "When this operative lands, you can set it up within 4\\" of one of your Drop markers (measuring horizontal distance only), taking precedence over the normal distance requirement."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-TEMPAQ-TRP-HSLC",
            "IMP-TEMPAQ-TRP-F"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "IMP-TEMPAQ-S-DAS",
      "name": "Drop And Secure",
      "text": "Select one marker.\\n\\n - Until the Ready step of the next Turning Point, when determining control of that marker, treat the total APL stat of friendly TEMPESTUS AQUILON operatives that contest it as 1 higher, as long as at least one friendly TEMPESTUS AQUILON operative actually contests it.\\n - Whenever a friendly TEMPESTUS AQUILON operative is within 3\\" of that marker, add 1 to the Atk stat of its Melee weapons (to a maximum of 4).",
      "kind": "strategy"
    },
    {
      "id": "IMP-TEMPAQ-S-EA",
      "name": "Eye Above",
      "text": "Select one enemy operative. That operative and all other enemy operatives within 3\\" of it gain one of your Detected tokens until the end of the Turning Point.\\nWhenever an enemy operative with a Detected token:\\n\\n- Is shooting a friendly TEMPESTUS AQUILON operative, you can re-roll one of your Defence Dice.\\n- Is fighting or retaliating against a friendly TEMPESTUS AQUILON operative, one of your blocks can be allocated to block two unresolved successes (instead of one).",
      "kind": "strategy"
    },
    {
      "id": "IMP-TEMPAQ-S-MM",
      "name": "Maintain Momentum",
      "text": "Whenever a friendly TEMPESTUS AQUILON operative is shooting against or fighting against a ready enemy operative, its weapons have the Severe weapon rule.\\n**Severe:** If you do not retain any critical successes, you can change one of your normal successes to a critical success. Any rules that take effect as a result of retaining a critical success (e.g. Devastating, Piercing Crits, etc.) still do.",
      "kind": "strategy"
    },
    {
      "id": "IMP-TEMPAQ-S-SO",
      "name": "Sudden Offensive",
      "text": "Count the number of friendly TEMPESTUS AQUILON operatives that are not incapacitated, then halve the result (rounding up) to give you x.\\nUntil the end of their activation, friendly TEMPESTUS AQUILON operatives' weapons have the Balanced weapon rule if they are the first friendly operatives activated this Turning Point equal to x.\\nFor example if you have five operatives, the first three activated will benefit.\\n**Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "IMP-TEMPAQ-T-AC",
      "name": "Adjust Coordinates",
      "text": "Use this Firefight Ploy when a friendly TEMPESTUS AQUILON operative lands. You can set it up within 5\\" of one of your Drop markers (measuring horizontal distance only), taking precedence over the normal distance requirement.\\nIt cannot perform the Dash, Fight, or Shoot actions during this Turning Point.",
      "kind": "firefight"
    },
    {
      "id": "IMP-TEMPAQ-T-HD",
      "name": "Hot Drop",
      "text": "Use this Firefight Ploy after rolling Attack Dice for a friendly TEMPESTUS AQUILON operative that is wholly within your opponent's territory, or either landed or dropped from Vantage terrain at least 2\\" higher than the killzone floor during this activation. If the target is within 6\\" of it, you can re-roll any of your Attack Dice.",
      "kind": "firefight"
    },
    {
      "id": "IMP-TEMPAQ-T-PRO",
      "name": "Progena",
      "text": "Use this Firefight Ploy when a friendly TEMPESTUS AQUILON operative (excluding SERVO-SENTRY) is activated.\\nIt regains 2D3 lost Wounds, and during that activation you can ignore any changes to its APL stat.",
      "kind": "firefight"
    },
    {
      "id": "IMP-TEMPAQ-T-TE",
      "name": "Tempestus Exemplars",
      "text": "Use this Firefight Ploy during a friendly TEMPESTUS AQUILON operative's activation (excluding SERVO-SENTRY and any operative with an APL stat greater than 2).\\nDuring that activation, it can perform the Pick Up Marker, Place Marker, or a mission action for 1 less AP.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "IMP-TEMPAQ-TD",
      "name": "Tempestus Dagger",
      "text": "Friendly Tempestus Aquilon operatives (excluding SERVO-SENTRY) have the following Melee weapon:\\n\\n|**Name**|**ATK**|**HIT**|**DMG**|\\n|-----|:-----:|:-----:|:-----:|\\n|Tempestus Dagger|3|4+|3/4|"
    },
    {
      "id": "IMP-TEMPAQ-CS",
      "name": "Combat Stimms",
      "text": "You can ignore any changes to the Move stat of friendly TEMPESTUS AQUILON operatives from being injured."
    },
    {
      "id": "IMP-TEMPAQ-DA",
      "name": "Drop Augury",
      "text": "Once during the battle, when a friendly TEMPESTUS AQUILON operative that is set up above is activated, before expending or landing that operative, you can move one of your Drop markers again.\\n However, it cannot be moved closer to your opponent's drop zone."
    },
    {
      "id": "IMP-TEMPAQ-ROS",
      "name": "Remote Overseer",
      "text": "Once during the battle, when rolling off to decide initiative, you can re-roll your D6."
    }
  ],
  "repeatable": [
    "TROOPER"
  ],
  "size": 11
}
`;export{e as default};