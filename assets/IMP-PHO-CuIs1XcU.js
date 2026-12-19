var e=`{
  "schemaVersion": 1,
  "id": "IMP-PHO",
  "name": "Phobos Strike Team",
  "faction": "IMP",
  "archetypes": [
    "Infiltration",
    "Recon"
  ],
  "description": "Masters of stealth and subterfuge, Phobos Strike Teams consist of Space Marine Infiltrators, Incursors and Reivers.\\nPossessed of transhuman strength and equipped with a range of explosives, communications equipment and precise weaponry, they are capable of outmanoeuvring and overwhelming enemy forces many times their own size.",
  "composition": "A PHOBOS STRIKE TEAM KillTeam is composed of:\\n\\n- 1 PHOBOS STRIKE TEAM operative selected from the following list:\\n  - INFILTRATOR SERGEANT\\n  - INCURSOR SERGEANT\\n  - REIVER SERGEANT with one of the following options:\\n    - Special issue bolt pistol; combat knife\\n    - Bolt carbine; fists\\n- 5 PHOBOS STRIKE TEAM operatives selected from the following list:\\n  - INFILTRATOR COMMSMAN\\n  - INFILTRATOR HELIX ADEPT\\n  - INFILTRATOR SABOTEUR\\n  - INFILTRATOR VETERAN\\n  - INFILTRATOR VOXBREAKER\\n  - INFILTRATOR WARRIOR\\n  - INCURSOR MARKSMAN\\n  - INCURSOR MINELAYER\\n  - INCURSOR WARRIOR\\n  - REIVER WARRIOR with one of the following options:\\n    - Special issue bolt pistol; combat knife\\n    - Bolt carbine; fists\\n\\nOther than WARRIOR operatives, your kill team can only include each operative on this list once.",
  "factionRules": [
    {
      "id": "IMP-PHO-INFSGT-A-AS",
      "name": "Astartes",
      "text": "During each friendly PHOBOS STRIKE TEAM operative's activation, it can perform either two Shoot actions or two Fight actions.\\nIf it is two Shoot actions, a bolt weapon must be selected for at least one of them.\\nA bolt weapon is any ranged weapon that includes 'bolt' in its name, e.g. marksman bolt carbine, special issue bolt pistol, etc.\\n\\nEach friendly PHOBOS STRIKE TEAM operative can counteract regardless of its order."
    },
    {
      "id": "IMP-PHO-INFSGT-A-OS",
      "name": "Omni-Scrambler",
      "text": "**STRATEGIC GAMBIT** if a friendly INFILTRATOR operative is in the killzone.\\nSelect one enemy operative visible to a friendly INFILTRATOR operative, or within 6\\" of a friendly VOXBREAKER operative.\\nIn the following Firefight phase, that enemy operative cannot be activated or perform actions until one of the following is true:\\n\\n- Your opponent has activated a number of enemy operatives equal to the number of friendly INFILTRATOR operatives in the killzone when this STRATEGIC GAMBIT was used.\\n- It is the last enemy operative to be activated."
    }
  ],
  "options": [
    {
      "id": "IMP-PHO-INFVET-CUST-BAL",
      "name": "Custom - Balanced",
      "text": "Custom Bolt Carbine gains the Balanced weapon rule."
    },
    {
      "id": "IMP-PHO-INFVET-CUST-L5",
      "name": "Custom - Lethal 5+",
      "text": "Custom Bolt Carbine gains the Lethal 5+ weapon rule."
    },
    {
      "id": "IMP-PHO-INFVET-CUST-PC1",
      "name": "Custom - Piercing Crits 1",
      "text": "Custom Bolt Carbine gains the Piercing Crits 1 weapon rule."
    },
    {
      "id": "IMP-PHO-INFVET-CUST-REND",
      "name": "Custom - Rending",
      "text": "Custom Bolt Carbine gains the Rending weapon rule."
    },
    {
      "id": "IMP-PHO-INFVET-CUST-SAT",
      "name": "Custom - Saturate",
      "text": "Custom Bolt Carbine gains the Saturate weapon rule."
    }
  ],
  "operatives": [
    {
      "id": "IMP-PHO-INFSGT",
      "name": "Infiltrator Sergeant",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "LEADER",
        "INFILTRATOR",
        "SERGEANT"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INFSGT-MBC",
          "name": "Marksman Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INFSGT-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INFSGT-A-TA",
          "name": "Tactical Advantage",
          "text": "You can do each of the following once per battle:\\n\\n- When rolling-off to decide initiative, if this operative is in the killzone, you can re-roll your dice.\\n- You can use a firefight ploy for 0CP if this is the specified PHOBOS STRIKE TEAM operative (including Command Re-roll if the attack or defence dice was rolled for this operative),\\nor the Patient Ambush firefight ploy for 0CP if this operative is ready and not within control range of enemy operatives."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INFSGT-MBC",
            "IMP-PHO-INFSGT-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INFCOM",
      "name": "Infiltrator Commsman",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INFILTRATOR",
        "COMMSMAN"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INFCOM-MBC",
          "name": "Marksman Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INFCOM-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INFCOM-A-CA",
          "name": "Comms Array",
          "text": "Once per turning point, during a friendly PHOBOS STRIKE TEAM operative's activation or counteraction, before or after it performs an action,\\nif this operative is in the killzone, you can change one strategy ploy you have used this turning point (it does not cost you any CP to do so)."
        },
        {
          "id": "IMP-PHO-INFCOM-A-SA",
          "name": "Strategic Oversight",
          "text": "In the Ready step of each Strategy phase, when you gain CP, if this operative is in the killzone and not within control range of enemy operatives, you can use this rule.\\nIf you do, roll one D6: on a 4+, you gain one additional CP."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INFCOM-MBC",
            "IMP-PHO-INFCOM-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INFHEL",
      "name": "Infiltrator Helix Adept",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "MEDIC",
        "INFILTRATOR",
        "HELIX ADEPT"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INFHEL-MBC",
          "name": "Marksman Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INFHEL-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INFHEL-HG",
          "name": "Helix Gauntlet",
          "text": "Select one friendly PHOBOS STRIKE TEAM operative within this operative's control range to regain up to 1D3+3 lost wounds.\\nIt cannot be an operative that the Medic! rule was used on during this turning point.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-PHO-INFHEL-A-MDC",
          "name": "Medic!",
          "text": "The first time during each turning point that another friendly PHOBOS STRIKE TEAM operative would be incapacitated while visible to and within 3\\" of this operative,\\n you can use this rule, providing neither this nor that operative is within control range of an enemy operative.\\n If you do, that friendly operative is not incapacitated, has 1D3 wounds remaining, and cannot be incapacitated for the remainder of that action.\\n\\n After that action, that friendly operative can immediately perform a free Dash action, but must end that move with this operative's control range.\\n Subtract 1 from this and that operative's APL stats until the end of their next activations respectively, and if this rule was used during that friendly operative’s activation, that activation ends.\\n\\n You cannot use this rule if this operative is incapacitated, or if it is a Shoot action and this operative would be a primary or secondary target."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INFHEL-MBC",
            "IMP-PHO-INFHEL-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INFSAB",
      "name": "Infiltrator Saboteur",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INFILTRATOR",
        "SABOTEUR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INFSAB-MBC",
          "name": "Marksman Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INFSAB-RD",
          "name": "Remote Detonator",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "5/6",
              "rules": [
                "Heavy (Dash only)",
                "Limited 1",
                "Piercing 1",
                "Silent",
                "*Detonate"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INFSAB-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INFSAB-A-DET",
          "name": "*Detonate",
          "text": "Don’t select a valid target. Instead, shoot against each operative within 2\\" of your Explosives marker, unless Heavy terrain is wholly intervening between that operative and that marker.\\n Each of those operatives cannot be in cover or obscured.\\n Roll each sequence separately in an order of your choice.\\n This weapon cannot be selected if your Explosives marker is not in the killzone.\\n At the end of the action, remove your Explosives marker from the killzone. In a killzone that uses the close quarters rule, this weapon has the Lethal 5+ weapon rule."
        },
        {
          "id": "IMP-PHO-INFSAB-A-PE",
          "name": "Plant Explosives",
          "text": "This operative is carrying your Explosives marker.\\nIt can perform the Pick Up Marker action on that marker, and whenever it performs the Place Marker action on that marker, it can immediately perform a free Dash action."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INFSAB-MBC",
            "IMP-PHO-INFSAB-RD",
            "IMP-PHO-INFSAB-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INFVET",
      "name": "Infiltrator Veteran",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INFILTRATOR",
        "VETERAN"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INFVET-CBC",
          "name": "Custom Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "*Custom"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INFVET-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INFVET-A-CST",
          "name": "*Custom",
          "text": "At the end of the Select Operatives step, if this operative is selected for deployment, select up to two of the following weapon rules for this weapon to have for the battle:\\n\\n- Balanced\\n- Lethal 5+\\n- Piercing Crits 1\\n- Rending\\n- Saturate"
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INFVET-CBC",
            "IMP-PHO-INFVET-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INFVOX",
      "name": "Infiltrator Voxbreaker",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INFILTRATOR",
        "VOXBREAKER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INFVOX-MBC",
          "name": "Marksman Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INFVOX-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INFVOX-SCAN",
          "name": "Auspex Scan",
          "text": "Until the start of this operative's next activation or until it is incapacitated (whichever comes first),\\nwhenever a friendly PHOBOS STRIKE TEAM operative is shooting an enemy operative within 8\\" of this operative,\\nthat enemy operative cannot be obscured; if that friendly operative is an INCURSOR, its ranged weapons also have the Seek Light weapon rule.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-PHO-INFVOX-A-VB",
          "name": "Voxbreak",
          "text": "Whenever an enemy operative is within 6\\" of this operative, your opponent cannot re-roll their attack or defence dice for that operative."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INFVOX-MBC",
            "IMP-PHO-INFVOX-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INFWAR",
      "name": "Infiltrator Warrior",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INFILTRATOR",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INFWAR-MBC",
          "name": "Marksman Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INFWAR-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INFWAR-A-VG",
          "name": "Vanguard",
          "text": "Once per turning point, one friendly PHOBOS STRIKE TEAM operative with this rule can perform the Pick Up Marker or a mission action for 1 less AP."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INFWAR-MBC",
            "IMP-PHO-INFWAR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INCSGT",
      "name": "Incursor Sergeant",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "LEADER",
        "INCURSOR",
        "SERGEANT"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INCSGT-OBC",
          "name": "Occulus Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Saturate"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INCSGT-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INCSGT-A-MSA",
          "name": "Multi-Spectrum Array",
          "text": "Whenever a friendly INCURSOR operative is shooting, enemy operatives cannot be obscured."
        },
        {
          "id": "IMP-PHO-INCSGT-A-TA",
          "name": "Tactical Advantage",
          "text": "You can do each of the following once per battle:\\n\\n- When rolling-off to decide initiative, if this operative is in the killzone, you can re-roll your dice.\\n- You can use a firefight ploy for 0CP if this is the specified PHOBOS STRIKE TEAM operative (including Command Re-roll if the attack or defence dice was rolled for this operative),\\nor the Patient Ambush firefight ploy for 0CP if this operative is ready and not within control range of enemy operatives."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INCSGT-OBC",
            "IMP-PHO-INCSGT-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INCMARK",
      "name": "Incursor Marksman",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INCURSOR",
        "MARKSMAN"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INCMARK-SMBC",
          "name": "Stalker Marksman Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/4",
              "rules": [
                "Lethal 5+",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INCMARK-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INCMARK-A-MSA",
          "name": "Multi-Spectrum Array",
          "text": "Whenever a friendly INCURSOR operative is shooting, enemy operatives cannot be obscured."
        },
        {
          "id": "IMP-PHO-INCMARK-A-TT",
          "name": "Track Target",
          "text": "This operative can perform the Guard action (see close quarters rules, Kill Team Core Book) in any killzone.\\nIt can perform the Guard action while it has a Conceal order, but when you perform the free Shoot or Fight action during the interruption, you must change its order to Engage."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INCMARK-SMBC",
            "IMP-PHO-INCMARK-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INCML",
      "name": "Incursor Minelayer",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INCURSOR",
        "MINELAYER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INCML-OBC",
          "name": "Occulus Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Saturate"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INCML-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INCML-A-HW",
          "name": "Haywire Mine",
          "text": "This operative is carrying your Haywire Mine marker.\\nIt can perform the Pick Up Marker action on that marker, but that marker cannot be placed within an enemy operative's control range\\n(if this operative is incapacitated while carrying that marker and that marker cannot be placed, it is removed with this operative)."
        },
        {
          "id": "IMP-PHO-INCML-A-MSA",
          "name": "Multi-Spectrum Array",
          "text": "Whenever a friendly INCURSOR operative is shooting, enemy operatives cannot be obscured."
        },
        {
          "id": "IMP-PHO-INCML-A-PM",
          "name": "Proximity Mine",
          "text": "The first time your Haywire Mine marker is within another operative's control range,\\nremove that marker, subtract 1 from that operative's APL stat until the end of its next activation, and inflict 2D3+3 damage on it;\\nif it is not incapacitated, end its action (if any), even if that action's effects aren't fulfilled.\\nIf it cannot be placed, move it the minimum amount to do so.\\nNote that this operative is ignored for these effects (i.e. it cannot set it off or take damage from that marker)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INCML-OBC",
            "IMP-PHO-INCML-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-INCWAR",
      "name": "Incursor Warrior",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INCURSOR",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-INCWAR-OBC",
          "name": "Occulus Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Saturate"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-INCWAR-F",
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
      "abilities": [
        {
          "id": "IMP-PHO-INCWAR-A-MSA",
          "name": "Multi-Spectrum Array",
          "text": "Whenever a friendly INCURSOR operative is shooting, enemy operatives cannot be obscured."
        },
        {
          "id": "IMP-PHO-INCWAR-A-VG",
          "name": "Vanguard",
          "text": "Once per turning point, one friendly PHOBOS STRIKE TEAM operative with this rule can perform the Pick Up Marker or a mission action for 1 less AP."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-INCWAR-OBC",
            "IMP-PHO-INCWAR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-RVRSGT",
      "name": "Reiver Sergeant",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "LEADER",
        "REIVER",
        "SERGEANT"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-RVRSGT-BC",
          "name": "Bolt Carbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-RVRSGT-SIBP",
          "name": "Special Issue Bolt Pistol",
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
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-RVRSGT-CK",
          "name": "Combat Knife",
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
          "id": "IMP-PHO-RVRSGT-F",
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
          "id": "IMP-PHO-RVRSGT-A-GCGL",
          "name": "Grav-Chute and Grapnel Launcher",
          "text": "Whenever this operative is climbing up, you can treat the vertical distance as 2\\" (regardless of how far the operative actually moves vertically). Whenever this operative is dropping, ignore the vertical distance."
        },
        {
          "id": "IMP-PHO-RVRSGT-A-TA",
          "name": "Tactical Advantage",
          "text": "You can do each of the following once per battle:\\n\\n- When rolling-off to decide initiative, if this operative is in the killzone, you can re-roll your dice.\\n- You can use a firefight ploy for 0CP if this is the specified PHOBOS STRIKE TEAM operative (including Command Re-roll if the attack or defence dice was rolled for this operative),\\nor the Patient Ambush firefight ploy for 0CP if this operative is ready and not within control range of enemy operatives."
        },
        {
          "id": "IMP-PHO-RVRSGT-A-TER",
          "name": "Terror",
          "text": "Whenever an enemy operative is within 3\\" of friendly REIVER operatives, your opponent must spend 1 additional AP for that enemy operative to perform the Pick Up Marker and mission actions.\\n\\nWhenever determining control of a marker, treat the total APL stat of enemy operatives that contest it as 1 lower if at least one of those enemy operatives is within 3\\" of friendly REIVER operatives.\\nNote this is not a change to the APL stat, so any changes are cumulative with this."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-RVRSGT-SIBP",
            "IMP-PHO-RVRSGT-CK"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-PHO-RVRSGT-BC",
            "IMP-PHO-RVRSGT-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-PHO-RVRWAR",
      "name": "Reiver Warrior",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "PHOBOS STRIKE TEAM",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "REIVER",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-PHO-RVRWAR-BC",
          "name": "Bolt Carbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Accurate 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-RVRWAR-SIBP",
          "name": "Special Issue Bolt Pistol",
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
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-PHO-RVRWAR-CK",
          "name": "Combat Knife",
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
          "id": "IMP-PHO-RVRWAR-F",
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
          "id": "IMP-PHO-RVRWAR-A-GCGL",
          "name": "Grav-Chute and Grapnel Launcher",
          "text": "Whenever this operative is climbing up, you can treat the vertical distance as 2\\" (regardless of how far the operative actually moves vertically). Whenever this operative is dropping, ignore the vertical distance."
        },
        {
          "id": "IMP-PHO-RVRWAR-A-TER",
          "name": "Terror",
          "text": "Whenever an enemy operative is within 3\\" of friendly REIVER operatives, your opponent must spend 1 additional AP for that enemy operative to perform the Pick Up Marker and mission actions.\\n\\nWhenever determining control of a marker, treat the total APL stat of enemy operatives that contest it as 1 lower if at least one of those enemy operatives is within 3\\" of friendly REIVER operatives.\\nNote this is not a change to the APL stat, so any changes are cumulative with this."
        },
        {
          "id": "IMP-PHO-RVRWAR-A-VG",
          "name": "Vanguard",
          "text": "Once per turning point, one friendly PHOBOS STRIKE TEAM operative with this rule can perform the Pick Up Marker or a mission action for 1 less AP."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-PHO-RVRWAR-SIBP",
            "IMP-PHO-RVRWAR-CK"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-PHO-RVRWAR-BC",
            "IMP-PHO-RVRWAR-F"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "IMP-PHO-S-ATSKNF",
      "name": "And They Shall Know No Fear",
      "text": "You can ignore any changes to the stats of friendly PHOBOS STRIKE TEAM operatives from being injured (including their weapons' stats).",
      "kind": "strategy"
    },
    {
      "id": "IMP-PHO-S-DS",
      "name": "Deadly Shots",
      "text": "Whenever a friendly PHOBOS STRIKE TEAM operative is shooting during an activation in which it has not performed the Charge, Fall Back or Reposition action, or against an operative that is not in cover and is more than 6\\" from it,\\n that friendly operative's ranged weapons have the Balanced weapon rule.\\n\\n Note that for the first requirement, that operative is not restricted from performing those actions after shooting.\\n **Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "IMP-PHO-S-GWF",
      "name": "Guerrila Warfare",
      "text": "Friendly PHOBOS STRIKE TEAM operatives can perform the following unique action:\\n\\n **Guerrila Warfare (1 AP):**\\n Change this operative’s order.\\n\\n An operative cannot perform this action while within control range of an enemy operative.",
      "kind": "strategy"
    },
    {
      "id": "IMP-PHO-S-LA",
      "name": "Lethal Assaults",
      "text": "Whenever a friendly PHOBOS STRIKE TEAM operative is fighting, its melee weapons have the Balanced weapon rule.\\nIf that friendly operative is doing so during an activation in which it performed the Charge action, its melee weapons also have the Lethal 5+ weapon rule.\\n**Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "IMP-PHO-T-CS",
      "name": "Critical Shot",
      "text": "Use this firefight ploy when you resolve a critical success for a friendly PHOBOS STRIKE TEAM operative that is shooting with a bolt weapon. Inflict D3 additional damage.",
      "kind": "firefight"
    },
    {
      "id": "IMP-PHO-T-PA",
      "name": "Patient Ambush",
      "text": "Use this firefight ploy when it is your turn to activate a friendly operative. You can skip that activation.",
      "kind": "firefight"
    },
    {
      "id": "IMP-PHO-T-SA",
      "name": "Stealth Assault",
      "text": "Use this firefight ploy when a friendly PHOBOS STRIKE TEAM operative that has a Conceal order is activated, is given an Engage order, performs the Charge and then the Fight action,\\nand you’re resolving your first attack dice from this activation.\\nAfter doing so, you can immediately resolve another of your attack dice (before your opponent). The operative cannot have performed any other actions during this activation (but can do so after resolving this ploy).",
      "kind": "firefight"
    },
    {
      "id": "IMP-PHO-T-TP",
      "name": "Transhuman Physiology",
      "text": "Use this firefight ploy when an operative is shooting a friendly PHOBOS STRIKE TEAM operative, in the Roll Defence Dice step.\\nYou can retain one of your normal successes as a critical success instead.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "IMP-PHO-PS",
      "name": "Purity Seals",
      "text": "Once per turning point, when a friendly PHOBOS STRIKE TEAM operative is shooting, fighting or retaliating, if you roll two or more fails, you can discard one of them to retain another as a normal success instead."
    },
    {
      "id": "IMP-PHO-AUG",
      "name": "Additional Utility Grenades",
      "text": "This equipment allows you to select four utility grenades from the utility grenades equipment (see universal equipment).\\n\\nYou cannot also select that equipment as normal (i.e. to give you six)."
    },
    {
      "id": "IMP-PHO-CB",
      "name": "Combat Blades",
      "text": "Friendly PHOBOS STRIKE TEAM operatives have the following melee weapon:\\n\\n|**Name**|**ATK**|**HIT**|**DMG**|\\n|-----|:-----:|:-----:|:-----:|\\n|Combat Blade|5|3+|3/4|"
    },
    {
      "id": "IMP-PHO-SIA",
      "name": "Special Issue Ammunition",
      "text": "Once per turning point, when a friendly PHOBOS STRIKE TEAM operative is performing the Shoot action and you select a bolt carbine, marksman bolt carbine or occulus bolt carbine,\\nyou can use this rule. If you do, until the end of the turning point, that weapon has the Piercing 1 weapon rule."
    }
  ],
  "repeatable": [
    "WARRIOR"
  ],
  "size": 6
}
`;export{e as default};