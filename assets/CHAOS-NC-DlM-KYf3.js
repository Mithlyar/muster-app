var e=`{
  "schemaVersion": 1,
  "id": "CHAOS-NC",
  "name": "Nemesis Claw",
  "faction": "CHAOS",
  "archetypes": [
    "Infiltration",
    "Seek And Destroy"
  ],
  "description": "The Night Lords are synonymous with terror and murder, for their favoured mode of warfare is the unfettered application of brutal, overwhelming force. They show no mercy whatsoever, eschewing all subtlety and guile for wanton bloodshed and destruction.\\n\\nThe Night Lords do not worship any of the four major Chaos Gods individually, but acknowledge them equally in the form of Chaos Undivided as they ruthlessly spread terror and fear amongst the galaxy's inhabitants. The Night Lords are experts in the use of terror tactics to win battles and demoralise their foes before the main combat even begins.",
  "composition": "A NEMESIS CLAW KillTeam is composed of:\\n\\n- 1 NEMESIS CLAW Visionary with one of the following options:\\n  - Bolt pistol, power fist\\n  - Bolt pistol, power maul\\n  - Bolt pistol, power weapon\\n  - Plasma Pistol, Nostraman Chainblade\\n- 5 Nemesis Claw operatives selected from the following list:\\n  - Fearmonger\\n  - Gunner with one of the following options:\\n    - Bolt Pistol, Flamer, Fists\\n      - Bolt Pistol, Meltagun, Fists\\n      - Bolt Pistol, Plasma Gun, Fists\\n  - Heavy Gunner with one of the following options:\\n    - Bolt Pistol, Heavy Bolter, Fists\\n    - Bolt Pistol, Missile Launcher, Fists\\n  - Screecher\\n  - Skinthief\\n  - Ventrilokar\\n  - Warrior with one of the following options:\\n    - Bolt pistol, Chainsword\\n    - Boltgun, Fists",
  "factionRules": [
    {
      "id": "CHAOS-NC-VIS-A-AST",
      "name": "Astartes",
      "text": "During each friendly NEMESIS CLAW operative's activation, it can perform either 2 Shoot actions or 2 Fight actions.\\nIf it is 2 shoot actions, a bolt pistol, boltgun or scoped bolt pistol must be selected for at least one of them.\\nEach friendly NEMESIS CLAW operative can counteract regardless of its order."
    },
    {
      "id": "CHAOS-NC-VIS-A-IMC",
      "name": "In Midnight Clad",
      "text": "Whenever an enemy operative is shooting a friendly NEMESIS CLAW operative, that friendly operative is obscured if both of the following are true:\\n\\n- It is more than 8\\" from enemy operatives it is visible to.\\n- t’s within 1\\" of Heavy terrain that’s not lower than it, or any part of its base is underneath Vantage terrain."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "CHAOS-NC-VIS",
      "name": "Night Lord Visionary",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "NEMESIS CLAW",
        "CHAOS",
        "HERETIC ASTARTES",
        "LEADER",
        "PSYKER",
        "VISIONARY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-NC-VIS-BP",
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
          "id": "CHAOS-NC-VIS-PP",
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
                "Piercing 1",
                "Hot",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-NC-VIS-NCB",
          "name": "Nostraman Chainblade",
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
        },
        {
          "id": "CHAOS-NC-VIS-PF",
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
          "id": "CHAOS-NC-VIS-PM",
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
          "id": "CHAOS-NC-VIS-PW",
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
          "id": "CHAOS-NC-VIS-PREM",
          "name": "Premonition",
          "text": "*PSYCHIC* Spend 1 of your Prescience points to gain 1CP.\\n\\nThis operative cannot perform this action while within control range of an enemy operative, or more than once per turning point.",
          "ap": 1
        },
        {
          "id": "CHAOS-NC-VIS-A-PRE",
          "name": "Prescience",
          "text": "*PSYCHIC*\\n\\n In the ready step of each Strategy phase, you gain 1D3 Prescience points.\\n At the end of each turning point, discard your Prescience points. You can spend your Prescience points in the Firefight phase as follows (you cannot use each of the following rules more than once per turning point).\\n\\n - Foreboding: *PSYCHIC* Whenever it is your turn to activate a friendly operative, you can spend 1 of your Prescience points to skip that activation.\\n - Portent: *PSYCHIC* Whenever an attack dice inflicts normal damage on this operative, you can spend 1 of your Prescience points to ignore that inflicted damage.\\n\\n You cannot gain or spend your Prescience points if this operative is incapacitated."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-NC-VIS-BP",
            "CHAOS-NC-VIS-PF"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-NC-VIS-BP",
            "CHAOS-NC-VIS-PM"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-NC-VIS-BP",
            "CHAOS-NC-VIS-PW"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-NC-VIS-PP",
            "CHAOS-NC-VIS-NCB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-NC-FRM",
      "name": "Night Lord Fearmonger",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "NEMESIS CLAW",
        "CHAOS",
        "HERETIC ASTARTES",
        "FEARMONGER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-NC-FRM-SCP",
          "name": "Scoped Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Short Range",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Lethal 5+"
              ]
            },
            {
              "name": "Long Range",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        },
        {
          "id": "CHAOS-NC-FRM-TCV",
          "name": "Terrorchem Vial",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "2/0",
              "rules": [
                "Range 6\\"",
                "Blast 2\\"",
                "Devastating 3",
                "Limited 1",
                "Saturate",
                "*Terrorchem"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-NC-FRM-TB",
          "name": "Tainted Blade",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "*Terrorchem"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-NC-FRM-A-TC",
          "name": "*Terrorchem",
          "text": "In the Resolve Attack Dice step, if you inflict damage with any Critical successes (including as a result of the Devastating weapon rule), the operative this weapon is being used against gains one of your Terrorchem tokens (if it does not already have one)."
        },
        {
          "id": "CHAOS-NC-FRM-PO",
          "name": "Poison Objective",
          "text": "Select one objective marker this operative controls to gain one of your Terrorchem tokens.\\nIt cannot be an objective marker within control range of an enemy operative, or one that already has one of your Terrorchem tokens.\\nThe first time that objective marker is within control range of an enemy operative that does not have one of your Terrorchem tokens, that operative gains that Terrorchem token, then inflicts 2D3 damage on it\\n(if it is during an action, at the end of that action).",
          "ap": 1
        },
        {
          "id": "CHAOS-NC-FRM-A-TCP",
          "name": "Terrochem Poison",
          "text": "Whenever an operative that has one of your Terrorchem tokens is activated, inflict 1D3 damage on it."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-NC-FRM-SCP",
            "CHAOS-NC-FRM-TCV",
            "CHAOS-NC-FRM-TB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-NC-GNR",
      "name": "Night Lord Gunner",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "NEMESIS CLAW",
        "CHAOS",
        "HERETIC ASTARTES",
        "GUNNER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-NC-GNR-BP",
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
          "id": "CHAOS-NC-GNR-FL",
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
          "id": "CHAOS-NC-GNR-MG",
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
          "id": "CHAOS-NC-GNR-PG",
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
                "Piercing 1",
                "Hot",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-NC-GNR-F",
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
            "CHAOS-NC-GNR-BP",
            "CHAOS-NC-GNR-FL",
            "CHAOS-NC-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-NC-GNR-BP",
            "CHAOS-NC-GNR-MG",
            "CHAOS-NC-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-NC-GNR-BP",
            "CHAOS-NC-GNR-PG",
            "CHAOS-NC-GNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-NC-HGNR",
      "name": "Night Lord Heavy Gunner",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "NEMESIS CLAW",
        "CHAOS",
        "HERETIC ASTARTES",
        "HEAVY GUNNER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-NC-HGNR-BP",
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
          "id": "CHAOS-NC-HGNR-HB",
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
          "id": "CHAOS-NC-HGNR-ML",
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
                "Heavy (Reposition only)",
                "Blast 2\\""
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
          "id": "CHAOS-NC-HGNR-F",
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
            "CHAOS-NC-HGNR-BP",
            "CHAOS-NC-HGNR-HB",
            "CHAOS-NC-HGNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-NC-HGNR-BP",
            "CHAOS-NC-HGNR-ML",
            "CHAOS-NC-HGNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-NC-SCR",
      "name": "Night Lord Screecher",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "NEMESIS CLAW",
        "CHAOS",
        "HERETIC ASTARTES",
        "SCREECHER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-NC-SCR-LC",
          "name": "Lightning Claws",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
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
          "id": "CHAOS-NC-SCR-A-AFC",
          "name": "Appetite For Cruelty",
          "text": "Whenever this operative is fighting against a wounded enemy operative, this operative's lightning claws gain the Lethal 4+ weapon Rule."
        },
        {
          "id": "CHAOS-NC-SCR-A-SCR",
          "name": "Screecher",
          "text": "Whenever an enemy operative within 3\\" of this operative is shooting, fighting or retaliating, your opponent cannot re-roll their attack dice."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-NC-SCR-LC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-NC-SKT",
      "name": "Night Lord Skinthief",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "NEMESIS CLAW",
        "CHAOS",
        "HERETIC ASTARTES",
        "SKINTHIEF"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-NC-SKT-BP",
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
          "id": "CHAOS-NC-SKT-NCG",
          "name": "Nostraman Chainglaive",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-NC-SKT-A-FTA",
          "name": "Flay Them Alive",
          "text": "Once per turning point, when this operative incapacitates an enemy operative within its control range, you can select one other enemy operative visible to and within 6\\" of either this operative or the incapacitated operative.\\nUntil the start of the next turning point, that other enemy operative cannot control markers or perform the Pick Up Marker or mission actions."
        },
        {
          "id": "CHAOS-NC-SKT-A-TOTSP",
          "name": "Tyrant Of The Skinning Pits",
          "text": "Whenever this operative is fighting or retaliating, Normal and Critical damage of 3 or more inflicts 1 less damage on it."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-NC-SKT-BP",
            "CHAOS-NC-SKT-NCG"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-NC-VEN",
      "name": "Night Lord Ventrilokar",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "NEMESIS CLAW",
        "CHAOS",
        "HERETIC ASTARTES",
        "PSYKER",
        "VENTRILOKAR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-NC-VEN-BP",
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
          "id": "CHAOS-NC-VEN-CS",
          "name": "Chainsword",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-NC-VEN-DCM",
          "name": "Disconcerting Mimicry",
          "text": "*PSYCHIC*\\n\\nSelect one enemy operative within 6\\" of this operative, then select one of the following for that enemy operative (you can only select each option once per battle):\\n\\n- Until the end of the next activation, subtract 1 from its APL stat\\n- Change its order\\n- Perform a free dash with it (specify the location for your opponent to move it to)\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "CHAOS-NC-VEN-A-IB",
          "name": "Icon Bearer",
          "text": "Whenever determining control of a marker, treat this operative's APL stat as 1 higher. Note this is not a change to its APL stat, so any changes are cumulative with this."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-NC-VEN-BP",
            "CHAOS-NC-VEN-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-NC-WAR",
      "name": "Night Lord Warrior",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "NEMESIS CLAW",
        "CHAOS",
        "HERETIC ASTARTES",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-NC-WAR-BP",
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
          "id": "CHAOS-NC-WAR-BG",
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
          "id": "CHAOS-NC-WAR-CS",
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
          "id": "CHAOS-NC-WAR-F",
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
          "id": "CHAOS-NC-WAR-A-CT",
          "name": "Cruel Tormentor",
          "text": "Whenever this operative is shooting against, fighting against, or retaliating against an injured enemy operative, or an enemy operative that has a wounds stat of 7 or less, its weapons have the Lethal 5+ rule."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-NC-WAR-BP",
            "CHAOS-NC-WAR-CS"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-NC-WAR-BG",
            "CHAOS-NC-WAR-F"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "CHAOS-NC-S-PS",
      "name": "Preysight",
      "text": "Whenever a friendly NEMESIS CLAW operative performs the Shoot action, you can use this rule. If you do, until the end of that action, that friendly operative’s ranged weapons have the Range 6” and Seek Light weapon rules.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-NC-S-RTD",
      "name": "Return To Darkness",
      "text": "One friendly NEMESIS CLAW operative can immediately perform a free Fall Back or Reposition action, but it must end that move with Heavy terrain within its Control range, or any part of its base underneath Vantage terrain.\\n In addition, it cannot move more than 4\\" during that action and it cannot end that move closer to enemy operatives (in a killzone that uses the close quarters rules, e.g. Killzone: Gallowdark, ignore Wall terrain when determining this).",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-NC-S-TBH",
      "name": "The Black Hunt",
      "text": "Whenever a friendly NEMESIS CLAW operative is shooting against, fighting against or retaliating against a wounded enemy operative, you can re-roll one of your attack dice.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-NC-S-WHCFY",
      "name": "We Have Come For You",
      "text": "Whenever a friendly NEMESIS CLAW operative is activated, if the first action it performs during that activation is the Charge action, when it ends its move during that action, you can inflict D3 damage on one enemy operative within its control range.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-NC-T-DF",
      "name": "Dirty Fighter",
      "text": "Use this firefight ploy when a friendly NEMESIS CLAW operative is retaliating, at the start of the Resolve Attack Dice step.\\nYou can resolve one of your successes before the normal order. If you do you cannot resolve any other successes during that sequence.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-NC-T-DTTFE",
      "name": "Death To The False Emperor",
      "text": "Use this firefight ploy after rolling your attack dice for a friendly NEMESIS CLAW operative, if it’s shooting against, fighting against or retaliating against an enemy operative that has the IMPERIUM keyword. That friendly operative's weapons have the Ceaseless weapon rule until the end of the sequence; if that enemy operative also has the Adeptus Astartes keyword, that friendly operative's weapons have the Relentless weapon rule until the end of that sequence instead.\\n**Ceaseless:** Can re-roll any or all results of one value (e.g. all results of 2)\\n**Relentless:** Can re-roll any or all Attack dice.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-NC-T-PFM",
      "name": "Proclivity For Murder",
      "text": "Use this firefight ploy after a friendly NEMESIS CLAW operative incapacitates an enemy operative whin its control range.\\nThat friendly operative can immediately perform a free Charge or Dash action (for the former, it cannot move more than 3\\") even if it has performed an action that prevents it from performing the Charge or Dash action.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-NC-T-VS",
      "name": "Vox Scream",
      "text": "Use this firefight ploy when your opponent would activate an enemy operative that is visible to a friendly NEMESIS CLAW operative. Roll one D6; if the result is higher than that enemy operative's APL stat, your opponent cannot activate it during this activation; if the result is less than or equal to that enemy operative's APL stat, this ploy is not used, the CP spent on it is refunded and you cannot use this ploy again during this turning point. If there are no other enemy operatives eligible to be activated, this ploy has no effect.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "CHAOS-NC-CS",
      "name": "Chain Snare",
      "text": "Whenever an enemy operative would perform the Fall Back action while within control range of a friendly NEMESIS CLAW operative, if no other enemy operatives are within that friendly operative's control range, you can use this rule.\\n If you do, roll 2D6, or 1D6 if that enemy operative has a higher Wounds stat than that friendly operative.\\n If any result is a 4+, that enemy operative cannot perform that action during that activation or counteraction (No AP are spent on it), and you cannot use this rule again during this turning point."
    },
    {
      "id": "CHAOS-NC-CJ",
      "name": "Comms Jammer",
      "text": "Whenever an enemy operative is within 3\\" of a friendly NEMESIS CLAW operative, that enemy operative's APL stat cannot be added to. Note that this does not affect APL stats that have already been changed."
    },
    {
      "id": "CHAOS-NC-FS",
      "name": "Flayed Skin",
      "text": "Whenever an enemy operative is shooting against, fighting against or retaliating against a friendly NEMESIS CLAW operative within 2\\" of it, your opponent cannot re-roll their attack dice results of 1."
    },
    {
      "id": "CHAOS-NC-GT",
      "name": "Grisly Trophy",
      "text": "Once per Battle, when a friendly NEMESIS CLAW operative incapacitates an enemy operative within 2\\" of it, you can use this rule.\\nIf you do, that friendly operative gains one of your Grisly Trophy tokens (if it does not already have one).\\nWhenever a friendly NEMESIS CLAW operative that has one of your Grisly Trophy tokens is visible to and within 2\\" of an enemy operative, subtract 1 from the ATK stat of that enemy operative's weapons."
    }
  ],
  "size": 6
}
`;export{e as default};