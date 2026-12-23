var e=`{
  "schemaVersion": 1,
  "id": "AEL-COR",
  "name": "Corsair Voidscarred",
  "faction": "AEL",
  "archetypes": [
    "Infiltration",
    "Recon"
  ],
  "description": "Aeldari Corsairs or Anhrathe are bands of piratical Aeldari Outcasts. They are a constant threat to merchant shipping, though very rarely pose a threat to a major Imperial battlefleet.\\n\\nThere are many bands of so-called Corsairs scattered across the galaxy, and all are savage and deadly raiders. Outcasts from the strict confines of the Craftworlds, the Corsairs live in self-imposed exile, seeking to explore the galaxy and experience the full gamut of emotion and sensation accessible to the Eldar’s sensitive psyche.",
  "composition": "A CORSAIR VOIDSCARRED killteam is composed of:\\n- 1 CORSAIR VOIDSCARRED Felarch operative with one of the following options:\\n  - Shuriken rifle, shuriken pistol, power weapon\\n  - Neuro Disruptor, Power weapon\\n- 8 CORSAIR VOIDSCARRED operatives selected from the following list:\\n  - Fate Dealer\\n  - Gunner with one of the following options:\\n  - Blaster (X), Shuriken pistol, fists\\n    - Shredder, Shuriken pistol, fists\\n  - Heavy Gunner with one of the following options:\\n    - Shuriken Cannon, Shuriken pistol, fists\\n    - Wraithcannon (X), Shuriken pistol, fists\\n  - Kurnathi\\n  - Kurnite Hunter\\n  - Shade Runner\\n  - Soul Weaver\\n  - Starstorm Duelist\\n  - Warrior with one of the following options:\\n    - Shuriken pistol, power weapon\\n  - Shuriken rifle, fists\\n  - Way Seeker\\n\\nOther than Warrior operatives your kill team can only include each operative on this lists once.\\n\\n(X) Your kill team cannot include both a blaster and a wraithcannon.",
  "factionRules": [
    {
      "id": "AEL-COR-FEL-A-AR",
      "name": "Aeldari Raiders",
      "text": "Each friendly CORSAIR VOIDSCARRED operative can perform a free Dash action during their activation."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "AEL-COR-FEL",
      "name": "Voidscarred Felarch",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 9,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "FELARCH",
        "LEADER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-FEL-ND",
          "name": "Neuro Disruptor",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Range 8\\"",
                "Piercing 1",
                "Stun"
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-FEL-SP",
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
          "id": "AEL-COR-FEL-SR",
          "name": "Shuriken Rifle",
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
          "id": "AEL-COR-FEL-PW",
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
          "id": "AEL-COR-FEL-A-OSA",
          "name": "One Step Ahead",
          "text": "Once per battle, after an enemy operative performs an action, if this operative is ready, you can use this rule.\\n If you do so, roll 1D6, if the result is higher than that enemy operative's APL stat, you can interrupt and immediately perform either a free Shoot or a free Fight action with this operative,\\n but other enemy operatives cannot be selected as a valid target or to fight against during that action (Note that secondary targets from the blast weapon rule can still be targeted).\\n After you perform that action, subtract 1 from this operative's APL stat until the end of its next activation."
        },
        {
          "id": "AEL-COR-FEL-A-RFL",
          "name": "Rifles",
          "text": "Whenever a friendly CORSAIR VOIDSCARRED operative is shooting with a shuriken rifle or ranger long rifle during an activation in which it has not performed the Charge, Fall Back or Reposition action,\\nthat operative has the Accurate 1 weapon rule. Note that operative is not restricted from performing those actions after shooting."
        },
        {
          "id": "AEL-COR-FEL-A-VET",
          "name": "Veteran Raider",
          "text": "This operative can perform a 1AP action for free during their activation as a result of the Aeldari Raiders rule (instead of the Dash action)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-COR-FEL-SR",
            "AEL-COR-FEL-SP",
            "AEL-COR-FEL-PW"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-COR-FEL-ND",
            "AEL-COR-FEL-PW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-GNR",
      "name": "Voidscarred Gunner",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "GUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-GNR-BL",
          "name": "Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing 2"
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-GNR-SH",
          "name": "Shredder",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Rending",
                "Torrent 2\\""
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-GNR-SP",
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
          "id": "AEL-COR-GNR-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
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
            "AEL-COR-GNR-BL",
            "AEL-COR-GNR-SP",
            "AEL-COR-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-COR-GNR-SH",
            "AEL-COR-GNR-SP",
            "AEL-COR-GNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-HGNR",
      "name": "Voidscarred Heavy Gunner",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "HEAVY GUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-HGNR-SCP",
          "name": "Shuriken Cannon",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Heavy (Dash only)",
                "Rending"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Heavy (Dash only)",
                "Rending",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-HGNR-WC",
          "name": "Wraithcannon",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "6/3",
              "rules": [
                "Devastating 4",
                "Heavy (Dash only)",
                "Piercing 2"
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-HGNR-SP",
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
          "id": "AEL-COR-HGNR-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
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
            "AEL-COR-HGNR-SCP",
            "AEL-COR-HGNR-SP",
            "AEL-COR-HGNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-COR-HGNR-WC",
            "AEL-COR-HGNR-SP",
            "AEL-COR-HGNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-FD",
      "name": "Voidscarred Fate Dealer",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "FATE DEALER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-FD-RLR",
          "name": "Ranger Long Rifle",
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
                "Devastating 3",
                "Heavy",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-FD-SP",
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
          "id": "AEL-COR-FD-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-COR-FD-A-CAM",
          "name": "Camo Cloak",
          "text": "Whenever an operative is shooting this operative:\\n\\n- Ignore the Saturate weapon rule.\\n- If you can retain any cover saves, you can retain one additional cover save, or you can retain one cover save as a critical success instead.\\n\\nThis is not cumulative with improved cover saves from vantage terrain."
        },
        {
          "id": "AEL-COR-FD-A-RFL",
          "name": "Rifles",
          "text": "Whenever a friendly CORSAIR VOIDSCARRED operative is shooting with a shuriken rifle or ranger long rifle during an activation in which it has not performed the Charge, Fall Back or Reposition action,\\nthat operative has the Accurate 1 weapon rule. Note that operative is not restricted from performing those actions after shooting."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-COR-FD-RLR",
            "AEL-COR-FD-SP",
            "AEL-COR-FD-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-KUR",
      "name": "Voidscarred Kurnathi",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "KURNATHI"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-KUR-SP",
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
          "id": "AEL-COR-KUR-DPW",
          "name": "Dual Power Weapons",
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
                "Lethal 5+"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-COR-KUR-A-BS",
          "name": "Bladed Stance",
          "text": "Whenever this operative is fighting or retaliating, you can resolve one of your successes before the normal order. If you do, that success must be used to block."
        },
        {
          "id": "AEL-COR-KUR-A-BM",
          "name": "Blademaster",
          "text": "This operative can perform the Dash action during an activation in which it has performed the Charge action, but can only use any remaining move distance it had from that Charge action (to a maximum of 3\\")."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-COR-KUR-SP",
            "AEL-COR-KUR-DPW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-HNT",
      "name": "Voidscarred Kurnite Hunter",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "KURNITE HUNTER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-HNT-FAO",
          "name": "Faolchu",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "1/2",
              "rules": [
                "Rending",
                "Saturate",
                "Seek Light",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-HNT-SP",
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
          "id": "AEL-COR-HNT-PW",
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
          "id": "AEL-COR-HNT-A-EH",
          "name": "Erudite Hunter",
          "text": "**STRATEGIC GAMBIT**\\n\\n Select one enemy operative within 9\\" of this operative. Once during this turning point, after that enemy operative performs an action in which it moves, you can interrupt to use this rule. If you do, this operative can immediately perform either a free Reposition action (it cannot end that move further away from that enemy operative), or a free Charge action (you can change its order to do so, and it must end that move within control range of that enemy operative). In a killzone that uses the close quarters rules (e.g. Killzone: Tomb World), ignore Wall terrain when determining further away."
        },
        {
          "id": "AEL-COR-HNT-A-FB",
          "name": "Faolchu's Bond",
          "text": "The first time during each turning point that this operative is retaliating, if it is ready,\\n in the Resolve Attack Dice step of that sequence, you resolve the first attack dice (i.e, defender instead of attacker)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-COR-HNT-FAO",
            "AEL-COR-HNT-SP",
            "AEL-COR-HNT-PW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-SW",
      "name": "Voidscarred Soul Weaver",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "SOUL WEAVER",
        "PSYKER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-SW-SP",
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
          "id": "AEL-COR-SW-PW",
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
          "id": "AEL-COR-SW-SC",
          "name": "Soul Channel",
          "text": "*PSYCHIC*\\n\\nSelect one other friendly CORSAIR VOIDSCARRED operative visible to and within 6\\" of this operative. Until the end of that operative's next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "AEL-COR-SW-SH",
          "name": "Soul Heal",
          "text": "*PSYCHIC*\\n\\nSelect one friendly CORSAIR VOIDSCARRED operative visible to and within 6\\" of this operative. That operative regains 2D3 lost wounds.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-COR-SW-SP",
            "AEL-COR-SW-PW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-SR",
      "name": "Voidscarred Shade Runner",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "SHADE RUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-SR-SP",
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
          "id": "AEL-COR-SR-TB",
          "name": "Throwing Blades",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": [
                "Range 6\\"",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-SR-HB",
          "name": "Hekatarii Blades",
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
          "id": "AEL-COR-SR-A-BP",
          "name": "Blink Pack",
          "text": "Whenever this operative performs the Charge, Fall Back or Reposition action, it can Warp Jump.\\n If it does, do not move it, instead remove it from the Killzone and set it back up wholly within 7\\" of its original location, measuring the Horizontal distance only\\n (in Killzone Gallowdark, this distance can be measured through walls).\\n It must be set up in a location it can be placed, and unless it is the Charge action, it cannot be set up within control range of an enemy operative."
        },
        {
          "id": "AEL-COR-SR-A-SA",
          "name": "Slicing Attack",
          "text": "Whenever this operative performs the Reposition action with a Warp Jump (See Blink Pack), you can use this rule.\\n If you do, after it moves, draw an imaginary line 1mm in diameter and up to 7\\" long between it and its previous location.\\n Note this does not have to be a straight line. Inflict 1D3+2 damage on one enemy operative that line crosses. You cannot inflict damage on an enemy operative that was not visible to this operative at the start of that action. A 28mm round marker can be temporarily placed underneath this operative before it moves to help determine this."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-COR-SR-SP",
            "AEL-COR-SR-TB",
            "AEL-COR-SR-HB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-SD",
      "name": "Voidscarred Starstorm Duellist",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "STARSTORM DUELLIST"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-SD-FP",
          "name": "Fusion Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/3",
              "rules": [
                "Range 3\\"",
                "Devastating 3",
                "Piercing 2"
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-SD-SP",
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
          "id": "AEL-COR-SD-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "3+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-COR-SD-PB",
          "name": "Pistol Barrage",
          "text": "Perform 2 free shoot actions with this operative (this takes precedence over action restrictions). You must select its fusion pistol for one action and its shuriken pistol for the other (in any order).\\n\\n This operative cannot perform this action while it has a Conceal order, or during an activation in which it performed the Shoot action (or vice versa).",
          "ap": 1
        },
        {
          "id": "AEL-COR-SD-A-QOTD",
          "name": "Quick On The Trigger",
          "text": "This operative can perform the Shoot action while within control range of an enemy operative.\\nIf it does, when selecting a valid target, you can only select an enemy operative within this operative's control range, and can do so even if other friendly operatives are within that enemy operative's control range."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-COR-SD-FP",
            "AEL-COR-SD-SP",
            "AEL-COR-SD-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-WS",
      "name": "Voidscarred Way Seeker",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "PSYKER",
        "WAY SEEKER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-WS-FG",
          "name": "Freezing Grasp",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "1/2",
              "rules": [
                "Psychic",
                "Severe",
                "Silent",
                "Stun"
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-WS-LS",
          "name": "Lightning Strike",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/3",
              "rules": [
                "Psychic",
                "2\\" Devastating 2"
              ]
            }
          ]
        },
        {
          "id": "AEL-COR-WS-SP",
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
          "id": "AEL-COR-WS-WS",
          "name": "Witch Staff",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Psychic",
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-COR-WS-WS",
          "name": "Warding Shield",
          "text": "*PSYCHIC*\\n\\n  Select one Friendly CORSAIR VOIDSCARRED operative visible to and within 6\\" of this operative.\\n  Until the start of this operative's next activation, until it is incapacitated, or until it performs this action again (Whichever comes first), the first time an attack dice inflicts normal damage on that friendly operative, ignore that inflicted damage.\\n\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "AEL-COR-WS-WF",
          "name": "Warp Fold",
          "text": "*PSYCHIC*\\n Select 2 Friendly CORSAIR VOIDSCARRED operatives visible to and within 5\\" of this operative. Remove them both from the killzone and set them back up in each other's locations (in other words, swap their positions). If one of them performed a Charge, Fall Back, or Reposition option during this turning point and the other is ready, the other cannot perform any of those actions in its activation during this turning point.\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-COR-WS-FG",
            "AEL-COR-WS-LS",
            "AEL-COR-WS-SP",
            "AEL-COR-WS-WS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-COR-WAR",
      "name": "Voidscarred Warrior",
      "move": "7\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "CORSAIR VOIDSCARRED",
        "AELDARI",
        "ANHRATHE",
        "WARRIOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "AEL-COR-WAR-SP",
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
          "id": "AEL-COR-WAR-SR",
          "name": "Shuriken Rifle",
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
          "id": "AEL-COR-WAR-PW",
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
        },
        {
          "id": "AEL-COR-WAR-F",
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
        }
      ],
      "abilities": [
        {
          "id": "AEL-COR-WAR-A-PR",
          "name": "Prowling Raiders",
          "text": "You can use the Capricious Flight and Light Fingers firefight ploys for 0cp each if a friendly WARRIOR is the specified CORSAIR VOIDSCARRED operative."
        },
        {
          "id": "AEL-COR-WAR-A-RFL",
          "name": "Rifles",
          "text": "Whenever a friendly CORSAIR VOIDSCARRED operative is shooting with a shuriken rifle or ranger long rifle during an activation in which it has not performed the Charge, Fall Back or Reposition action,\\nthat operative has the Accurate 1 weapon rule. Note that operative is not restricted from performing those actions after shooting."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-COR-WAR-SP",
            "AEL-COR-WAR-PW"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-COR-WAR-SR",
            "AEL-COR-WAR-F"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "AEL-COR-S-ME",
      "name": "Mobile Engagement",
      "text": "Whenever an operative is shooting a friendly CORSAIR VOIDSCARRED operative that performed an action in which it moved during this turning point, you can re-roll one of your dice.",
      "kind": "strategy"
    },
    {
      "id": "AEL-COR-S-OC",
      "name": "Outcasts",
      "text": "Whenever a friendly CORSAIR VOIDSCARRED operative is more than 5\\" from other friendly operative, its weapons have the Punishing weapon rule.\\n**Punishing:** If you retain any critical successes, you can retain one of your fails as a normal success instead of discarding it.",
      "kind": "strategy"
    },
    {
      "id": "AEL-COR-S-PL",
      "name": "Plunderers",
      "text": "Up to 1D3 friendly CORSAIR VOIDSCARRED operatives can immediately perform a free Dash action in an order of your choice.\\nThis turning point, each that does so cannot perform the Dash action during their activation. You cannot use this ploy during the first Turning point.",
      "kind": "strategy"
    },
    {
      "id": "AEL-COR-S-PP",
      "name": "Piratical Profiteers",
      "text": "Whenever a friendly CORSAIR VOIDSCARRED operative is shooting, fighting or retaliating, if it or the enemy operative in that sequence contests an objective marker or one of your mission markers, that operative's weapons have the Balanced special rule.\\n**Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "AEL-COR-T-CA",
      "name": "Contemptuous Adventurer",
      "text": "Use this firefight ploy when you activate your first friendly CORSAIR VOIDSCARRED operative during the turning point, if it is more than 5\\" from other friendly operatives.\\nThe first time that operative performs either the Shoot or Fight action during that activation, its weapons have the relentless rule.\\nNote this ploy cannot come into effect more than once per activation (You cannot use it during both the Shoot and Fight action in the same activation).\\n**Relentless:** Can re-roll any or all Attack dice.",
      "kind": "firefight"
    },
    {
      "id": "AEL-COR-T-CF",
      "name": "Capricious Flight",
      "text": "Use this firefight ploy during a friendly CORSAIR VOIDSCARRED operative's activation, before or after it performs an action. During that activation, that operative can perform the Fall Back action for 1 less AP.",
      "kind": "firefight"
    },
    {
      "id": "AEL-COR-T-LF",
      "name": "Light Fingers",
      "text": "Use this firefight ploy during a friendly CORSAIR VOIDSCARRED operative's activation.\\nUntil the end of that activation, having an enemy operative within its control range does not prevent that friendly operative from performing the Pick Up marker or mission actions.",
      "kind": "firefight"
    },
    {
      "id": "AEL-COR-T-OF",
      "name": "Opportunistic Fighters",
      "text": "Use this Firefight ploy when an enemy operative performs the Fall Back action. Before it moves, inflict 2D3 damage on that operative for each friendly CORSAIR VOIDSCARRED operative within its control range.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "AEL-COR-DM",
      "name": "Diuturnal Mantles",
      "text": "Whenever an operative is shooting a friendly CORSAIR VOIDSCARRED operative, if the ranged weapon in that sequence has the Blast or Torrent weapon rule, you can re-roll one of your defence dice.\\nIn addition, friendly CORSAIR VOIDSCARRED operatives are not affected by the X\\" Devastating X weapon rule (i.e, Devastating with a distance) unless they are the target during that sequence."
    },
    {
      "id": "AEL-COR-MF",
      "name": "Mistfield",
      "text": "Once per Turning point, when an operative is shooting a friendly CORSAIR VOIDSCARRED operative more than 3\\" from it, at the start of the Roll Defence Dice step, you can use this rule.\\nIf you do, worsen the X of the piercing weapon rule by 1 (If any) until the end of that sequence. Note that Piercing 1 would therefore be ignored."
    },
    {
      "id": "AEL-COR-ROG",
      "name": "Runes Of Guidance",
      "text": "Once per turning point, whenever a friendly CORSAIR VOIDSCARRED WAY SEEKER or CORSAIR VOIDSCARRED SOUL WEAVER operative is performing a PSYCHIC unique action (excluding Warp Fold),\\nyou can use this rule. If you do, until the end of that action, add 3\\" to its distance requirement. Note this has no effect on PSYCHIC weapons (e.g, the Devastating distance requirement of Lightning Strike)."
    },
    {
      "id": "AEL-COR-SC",
      "name": "Star Charts",
      "text": "**STRATEGIC GAMBIT**\\n\\nRoll 1D3, if the result is higher than the number of current turning point, you gain 1CP and cannot use this STRATEGIC GAMBIT for the rest of the battle."
    }
  ],
  "repeatable": [
    "WARRIOR"
  ],
  "size": 9
}
`;export{e as default};