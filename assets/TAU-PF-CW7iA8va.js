var e=`{
  "schemaVersion": 1,
  "id": "TAU-PF",
  "name": "Pathfinders",
  "faction": "TAU",
  "archetypes": [
    "Infiltration",
    "Recon"
  ],
  "description": "Specialist reconnaissance infantry, T’au Pathfinders range far ahead of their allies. Pathfinder kill teams are capable\\nof operating independently of the main T’au force, and are equipped for almost any situation. Their advanced wargear\\nand potent weaponry enable them to disrupt communications, perform acts of sabotage and destroy targets.",
  "composition": "A PATHFINDERS KillTeam is composed of:\\n\\n- 1 PATHFINDER SHAS’UI operative\\n- 11 PATHFINDER operatives selected from the following list:\\n  - ASSAULT GRENADIER\\n  - BLOODED\\n  - COMMS SPECIALIST\\n  - DRONE CONTROLLER\\n  - MARKSMAN\\n  - MEDICAL TECHNICIAN\\n  - SHAS’LA\\n  - TRANSPECTRAL INTERFERENCE\\n  - MB3 RECON DRONE (counts as two selections)\\n  - MV31 PULSE ACCELERATOR DRONE\\n  - MV33 GRAV-INHIBITOR DRONE\\n  - MV1 GUN DRONE\\n  - MV4 SHIELD DRONE\\n  - MV7 MARKER DRONE\\n  - WEAPONS EXPERT with one of the following:\\n    - Ion rifle; gun butt\\n    - Rail rifle; gun butt\\n\\nOther than SHAS’LA and WEAPONS EXPERT operatives, your kill team can only include each operative on this list once.\\n\\nYour kill team can only include up to two WEAPONS EXPERT operatives.\\n\\nSome PATHFINDER rules refer to a ‘pulse weapon’. The following weapons are pulse weapons: burst cannon, pulse carbine, suppressed pulse carbine, twin pulse carbine.",
  "factionRules": [
    {
      "id": "TAU-PF-SU-ML",
      "name": "Markerlight",
      "text": "Select one enemy operative visible to this operative. That enemy operative gains one of your Markerlight tokens (to a maximum of four).\\n\\nAn operative cannot perform this action while within control range of an enemy operative.\\nIf an operative (excluding MB3 RECON) would perform the Shoot action (excluding Guard) and this action during the same activation, only the target of that Shoot action can be selected for this action (and vice versa).\\n\\nOnce during each of their activations, whenever an enemy operative that has any of your Markerlight tokens performs the Dash, Charge, Fall Back or Reposition action, remove one of its Markerlight tokens.\\n\\nWhile only some PATHFINDER operatives can perform the Markerlight action, all PATHFINDER operatives can benefit from its effects.\\nWhenever a friendly PATHFINDER operative is shooting with a weapon from its datacard (excluding ASSAULT GRENADIER’S fusion grenade), it has additional rules determined by the number of your Markerlight tokens the target has.\\nThese are cumulative, so if an enemy operative has two of your Markerlight tokens, the friendly operative shooting it has the rules for 1 and 2 tokens during that sequence.\\n\\n|**Tokens**|**Additional Rules**|\\n|:---:|-----|\\n|**1**|Saturate and Balanced weapon rules.|\\n|**2**|Improve the Hit stat of that friendly operative’s ranged weapons by 1 (to a maximum of 3+).|\\n|**3**|The target cannot be obscured.|\\n|**4**|Seek Light weapon rule.|\\n\\n**Saturate:** The defender cannot retain Cover saves.\\n\\n**Balanced:** Can re-roll one Attack die\\n\\n**Seek Light:** When selecting a valid target, operatives cannot use light terrain for cover. While this can allow such operatives to be targeted (assuming they are Visible), it does not remove their Cover save (if any).",
      "ap": 1
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "TAU-PF-SU",
      "name": "Shas'Ui Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "LEADER",
        "SHAS’UI"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-SU-PC",
          "name": "Pulse Carbine",
          "type": "ranged",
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
        },
        {
          "id": "TAU-PF-SU-GB",
          "name": "Gun Butt",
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
          "id": "TAU-PF-SU-A-AOW",
          "name": "Art Of War",
          "text": "STRATEGIC GAMBIT. Select one of the following and apply its rules until the end of the turning point. You cannot select each option more than once per battle:\\n\\n - Mont’ka: Add 1\\" to the Move stat of friendly PATHFINDER operatives.\\n - Kauyon: Friendly PATHFINDER operatives can perform a free Markerlight action during their activation if they have a Conceal order"
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-SU-PC",
            "TAU-PF-SU-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-AG",
      "name": "Assault Grenadier Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "ASSAULT GRENADIER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-AG-FG",
          "name": "Fusion Grenade",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/3",
              "rules": [
                "Range 6\\"",
                "Devastating 2",
                "Limited 1",
                "Piercing 2",
                "Saturate"
              ]
            }
          ]
        },
        {
          "id": "TAU-PF-AG-PC",
          "name": "Pulse Carbine",
          "type": "ranged",
          "default": true,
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
          "id": "TAU-PF-AG-GB",
          "name": "Gun Butt",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-AG-A-GS",
          "name": "Grenadier Specialist",
          "text": "This operative can use frag and krak grenades (see universal equipment).\\nDoing so does not count towards any limited uses you have (i.e. if you also select those grenades from equipment for other operatives).\\nWhenever it is doing so, improve the Hit stat of that weapon by 1."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-AG-FG",
            "TAU-PF-AG-PC",
            "TAU-PF-AG-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-BL",
      "name": "Blooded Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "BLOODED"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-BL-SPC",
          "name": "Suppressed Pulse Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "TAU-PF-BL-BA",
          "name": "Bionic Arm",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-BL-A-VET",
          "name": "Veteran",
          "text": "During a turning point in which you have used a friendly SHAS’UI operative’s Art of War STRATEGIC GAMBIT and you selected Mont’ka, this operative can use Kauyon instead during its activation (and vice versa)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-BL-SPC",
            "TAU-PF-BL-BA"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-COMMS",
      "name": "Comms Specialist Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "COMMS SPECIALIST"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-COMMS-PC",
          "name": "Pulse Carbine",
          "type": "ranged",
          "default": true,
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
          "id": "TAU-PF-COMMS-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-COMMS-SIG",
          "name": "Signal",
          "text": "**SUPPORT**\\nSelect one other friendly PATHFINDER operative visible to and within 6\\" of this operative.\\nUntil the end of that operative’s next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-COMMS-PC",
            "TAU-PF-COMMS-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-DC",
      "name": "Drone Controller Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "DRONE CONTROLLER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-DC-PC",
          "name": "Pulse Carbine",
          "type": "ranged",
          "default": true,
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
          "id": "TAU-PF-DC-GB",
          "name": "Gun Butt",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-DC-A-DC",
          "name": "Drone Controller",
          "text": "Whenever this operative is in the killzone:\\n\\n- Add 2\\" to the Move stat of friendly PATHFINDER DRONE operatives.\\n- The Saviour Protocols firefight ploy costs you 0CP."
        },
        {
          "id": "TAU-PF-DC-RP",
          "name": "Remote Pilot",
          "text": "One friendly PATHFINDER DRONE operative can immediately perform one free action, but it cannot move more than 2\\" during that action.\\nThat action can be one that’s normally restricted by its drone rule (this takes precedence over that rule).\\n\\nThis operative cannot perform this action while within control range of an enemy operative.\\nThis operative can perform this action more than once during its activation, but if it does, the same DRONE operative cannot perform the same free action more than once per activation.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-DC-PC",
            "TAU-PF-DC-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-MARKS",
      "name": "Marksman Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "MARKSMAN"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-MARKS-MRR",
          "name": "Marksman Rail Rifle",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Standard",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/4",
              "rules": [
                "Devastating 2",
                "Lethal 5+",
                "Piercing 1"
              ]
            },
            {
              "name": "Dart Round",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Piercing 1",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "TAU-PF-MARKS-GB",
          "name": "Gun Butt",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-MARKS-A-ID",
          "name": "Inertial Dampener",
          "text": "You can ignore any changes to the Hit stat of this operative’s marksman rail rifle."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-MARKS-MRR",
            "TAU-PF-MARKS-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-MDC",
      "name": "Medical Technician Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "MEDIC",
        "MEDICAL TECHNICIAN"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-MDC-PC",
          "name": "Pulse Carbine",
          "type": "ranged",
          "default": true,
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
          "id": "TAU-PF-MDC-GB",
          "name": "Gun Butt",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-MDC-A-MDC",
          "name": "Medic!",
          "text": "The first time during each turning point that another friendly PATHFINDER operative (excluding DRONE) would be incapacitated while visible to and within 3\\" of this operative,\\n you can use this rule, providing neither this nor that operative is within control range of an enemy operative.\\n If you do, that friendly operative is not incapacitated, has 1 wound remaining, and cannot be incapacitated for the remainder of that action. After that action, that friendly operative can immediately perform a free Dash action, but must end that move within this operative’s control range.\\n Subtract 1 from this and that operative’s APL stats until the end of their next activations respectively, and if this rule was used during that friendly operative’s activation, that activation ends.\\n\\n You cannot use this rule if this operative is incapacitated, or if it is a Shoot action and this operative would be a primary or secondary target."
        },
        {
          "id": "TAU-PF-MDC-MDK",
          "name": "Medikit",
          "text": "Select one friendly PATHFINDER operative (excluding DRONE) within this operative’s control range to regain up to 2D3 lost wounds.\\nIt cannot be an operative that the Medic! rule was used on during this turning point.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-MDC-PC",
            "TAU-PF-MDC-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-SL",
      "name": "Shas'La Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "SHAS’LA"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-SL-PC",
          "name": "Pulse Carbine",
          "type": "ranged",
          "default": true,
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
          "id": "TAU-PF-SL-GB",
          "name": "Gun Butt",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-SL-A-FOTFL",
          "name": "Fearless On The Frontline",
          "text": "This operative can perform the Markerlight action while within control range of an enemy operative (taking precedence over the Markerlight action’s normal conditions).\\nIn addition, this operative can perform the Fall Back action for 1 less AP."
        },
        {
          "id": "TAU-PF-SL-A-GA",
          "name": "Group Activation",
          "text": "Whenever this operative is expended, you must then activate one other ready friendly PATHFINDER SHAS’LA operative (if able) before your opponent activates.\\nWhen that other operative is expended, your opponent then activates as normal (in other words, you cannot activate more than two operatives in succession with this rule)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-SL-PC",
            "TAU-PF-SL-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-TSI",
      "name": "Transpectral Interference Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "TRANSPECTRAL INTERFERENCE"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-TSI-PC",
          "name": "Pulse Carbine",
          "type": "ranged",
          "default": true,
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
          "id": "TAU-PF-TSI-GB",
          "name": "Gun Butt",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-TSI-MDV",
          "name": "Multi-Dimensional Vision",
          "text": "Whenever this operative is shooting, enemy operatives cannot be obscured."
        },
        {
          "id": "TAU-PF-TSI-SJ",
          "name": "System Jam",
          "text": "Select one enemy operative visible to this operative. Until the end of that operative’s next activation, subtract 1 from its APL stat.\\n\\nThis operative cannot perform this action while it has a Conceal order, or while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-TSI-PC",
            "TAU-PF-TSI-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-WE",
      "name": "Weapons Expert Pathfinder",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "WEAPONS EXPERT"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "TAU-PF-WE-IR",
          "name": "Ion Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Standard",
              "atk": "5",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Piercing Crits 1"
              ]
            },
            {
              "name": "Overcharge",
              "atk": "5",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Hot",
                "Lethal 5+",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "TAU-PF-WE-RR",
          "name": "Rail Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/4",
              "rules": [
                "Devastating 2",
                "Lethal 5+",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "TAU-PF-WE-GB",
          "name": "Gun Butt",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": []
    },
    {
      "id": "TAU-PF-MB3",
      "name": "MB3 Recon Drone",
      "move": "6\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 12,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "MB3 RECON",
        "DRONE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "TAU-PF-MB3-BC",
          "name": "Burst Cannon",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "4+",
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
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Ceaseless",
                "Heavy (Reposition only)",
                "Punishing",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "TAU-PF-MB3-R",
          "name": "Ram",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-MB3-A-ANA",
          "name": "Analyse",
          "text": "Whenever this operative performs the Markerlight action, each other enemy operative that’s both visible to this operative and within 3\\" of the enemy operative you selected for that action also gains one of your Markerlight tokens."
        },
        {
          "id": "TAU-PF-MB3-A-DR",
          "name": "Drone",
          "text": "- This operative cannot perform any actions other than Charge, Dash, Fall Back, Fight, Markerlight, Reposition and Shoot. It cannot use any weapons that aren’t on its datacard.\\n- Whenever determining control of an objective marker, treat this operative’s APL stat as 1 lower.\\n- Whenever determining what’s visible to this operative, the round disc at the top of the miniature is its head."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-MB3-BC",
            "TAU-PF-MB3-R"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-MV1",
      "name": "MV1 Gun Drone",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "MV1 GUN",
        "DRONE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "TAU-PF-MV1-TPC",
          "name": "Twin Pulse Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Ceaseless"
              ]
            }
          ]
        },
        {
          "id": "TAU-PF-MV1-R",
          "name": "Ram",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-MV1-A-DR",
          "name": "Drone",
          "text": "- This operative cannot perform any actions other than Charge, Dash, Fall Back, Fight, Markerlight, Reposition and Shoot. It cannot use any weapons that aren’t on its datacard.\\n- Whenever determining control of an objective marker, treat this operative’s APL stat as 1 lower.\\n- Whenever determining what’s visible to this operative, the round disc at the top of the miniature is its head."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-MV1-TPC",
            "TAU-PF-MV1-R"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-MV4",
      "name": "MV4 Shield Drone",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "MV4 SHIELD",
        "DRONE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "TAU-PF-MV4-R",
          "name": "Ram",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-MV4-A-DR",
          "name": "Drone",
          "text": "- This operative cannot perform any actions other than Charge, Dash, Fall Back, Fight, Markerlight, Reposition and Shoot. It cannot use any weapons that aren’t on its datacard.\\n- Whenever determining control of an objective marker, treat this operative’s APL stat as 1 lower.\\n- Whenever determining what’s visible to this operative, the round disc at the top of the miniature is its head."
        },
        {
          "id": "TAU-PF-MV4-A-SG",
          "name": "Shield Generator",
          "text": "- This operative ignores the Piercing weapon rule.\\n- Once per turning point, when an attack dice inflicts Normal Dmg on this operative, you can ignore that inflicted damage.\\n- You can use the Saviour Protocols firefight ploy for 0CP if this is the specified DRONE operative."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-MV4-R"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-MV7",
      "name": "MV7 Marker Drone",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "MV7 MARKER",
        "DRONE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "TAU-PF-MV7-R",
          "name": "Ram",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-MV7-A-DR",
          "name": "Drone",
          "text": "- This operative cannot perform any actions other than Charge, Dash, Fall Back, Fight, Markerlight, Reposition and Shoot. It cannot use any weapons that aren’t on its datacard.\\n- Whenever determining control of an objective marker, treat this operative’s APL stat as 1 lower.\\n- Whenever determining what’s visible to this operative, the round disc at the top of the miniature is its head."
        },
        {
          "id": "TAU-PF-MV7-A-HIML",
          "name": "High-Intensity Markerlight",
          "text": "Whenever this operative performs the Markerlight action, the selected enemy operative gains two of your Markerlight tokens (instead of one)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-MV7-R"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-MV31",
      "name": "MV31 Pulse Accelerator Drone",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "MV31 PULSE ACCELERATOR",
        "DRONE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "TAU-PF-MV31-R",
          "name": "Ram",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-MV31-A-DR",
          "name": "Drone",
          "text": "- This operative cannot perform any actions other than Charge, Dash, Fall Back, Fight, Markerlight, Reposition and Shoot. It cannot use any weapons that aren’t on its datacard.\\n- Whenever determining control of an objective marker, treat this operative’s APL stat as 1 lower.\\n- Whenever determining what’s visible to this operative, the round disc at the top of the miniature is its head."
        },
        {
          "id": "TAU-PF-MV31-PA",
          "name": "Pulse Accelerator",
          "text": "Until the start of this operative’s next activation or until it is incapacitated (whichever comes first),\\nwhenever another friendly PATHFINDER operative is shooting with a pulse weapon within 3\\" of this operative, that weapon has the Lethal 5+ and Severe weapon rules.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-MV31-R"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TAU-PF-MV33",
      "name": "MV33 Grav-Inhibitor Drone",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "PATHFINDER",
        "T'AU EMPIRE",
        "MV33 GRAV-INHIBITOR",
        "DRONE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "TAU-PF-MV33-R",
          "name": "Ram",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TAU-PF-MV33-A-DR",
          "name": "Drone",
          "text": "- This operative cannot perform any actions other than Charge, Dash, Fall Back, Fight, Markerlight, Reposition and Shoot. It cannot use any weapons that aren’t on its datacard.\\n- Whenever determining control of an objective marker, treat this operative’s APL stat as 1 lower.\\n- Whenever determining what’s visible to this operative, the round disc at the top of the miniature is its head."
        },
        {
          "id": "TAU-PF-MV33-A-GI",
          "name": "Grav-Inhibitor",
          "text": "- Whenever an enemy operative performs an action in which it moves (excluding Dash), if it would move visible to and within 6\\" of this operative, treat the distance as an additional 2\\" and ignore the additional distances from the Obstructing and Accessible terrain rules. Note this isn’t a change to the Move stat.\\n - Whenever an enemy operative is fighting or retaliating while visible to and within 6\\" of this operative, worsen the Hit stat of that enemy operative’s melee weapons by 1. This is cumulative with being injured."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TAU-PF-MV33-R"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "TAU-PF-S-BND",
      "name": "Bonded",
      "text": "Whenever a friendly PATHFINDER operative (excluding DRONE) is shooting or retaliating with a ranged weapon (see Point-Blank Fusillade firefight ploy), if it’s within 3\\" of another friendly PATHFINDER operative (excluding DRONE),\\nthat first friendly operative’s ranged weapons have the Accurate 1 weapon rule.\\n**Accurate 1:** You can retain 1 Attack Die as a normal success without rolling it.",
      "kind": "strategy"
    },
    {
      "id": "TAU-PF-S-RS",
      "name": "Recon Sweep",
      "text": "Select one killzone edge (excluding your own). Each friendly PATHFINDER operative that’s wholly within 6\\" of that edge can immediately perform a free Dash action in an order of your choice, but each that does so must end that move wholly within 6\\" of a killzone edge (excluding your own). You cannot use this ploy during the first turning point.",
      "kind": "strategy"
    },
    {
      "id": "TAU-PF-S-SF",
      "name": "Suppressing Fire",
      "text": "Whenever an enemy operative is performing the Shoot action, if the target (the primary target if the weapon has the Blast or Torrent weapon rules) isn’t the closest valid target,\\nyour opponent cannot re-roll their attack dice. Ignore friendly PATHFINDER operatives that have a Conceal order or are obscured when determining this.",
      "kind": "strategy"
    },
    {
      "id": "TAU-PF-S-TC",
      "name": "Take Cover",
      "text": "Whenever an operative is shooting a friendly PATHFINDER operative, if you can retain any cover saves, improve that friendly operative’s Save stat by 1.",
      "kind": "strategy"
    },
    {
      "id": "TAU-PF-T-AWC",
      "name": "A Worthy Cause",
      "text": "Use this firefight ploy at the start of the Firefight phase. One friendly PATHFINDER operative (excluding DRONE) can immediately perform a free mission action.",
      "kind": "firefight"
    },
    {
      "id": "TAU-PF-T-PBF",
      "name": "Point-Blank Fusillade",
      "text": "Use this firefight ploy when a friendly PATHFINDER operative (excluding DRONE) is retaliating, if it wasn’t within control range of enemy operatives at the start of that activation/counteraction.\\n You can use one of its ranged weapons as a melee weapon (excluding a weapon that has the word ‘grenade’ in its name) during that sequence.\\n If you do, you cannot block during that sequence, and the following weapon rules have no effect on its weapons until the end of that sequence: Devastating, Piercing, Torrent.\\nIf that friendly operative is ready, has an Engage order and is retaliating with a pulse weapon, you resolve the first attack dice (i.e. defender instead of attacker).",
      "kind": "firefight"
    },
    {
      "id": "TAU-PF-T-SF2",
      "name": "Supporting Fire",
      "text": "Use this firefight ploy when a friendly PATHFINDER operative is performing the Shoot action and you’re selecting a valid target within 6\\" of it. Having other friendly PATHFINDER\\noperatives within an enemy operative’s control range doesn’t prevent that enemy operative from being selected.",
      "kind": "firefight"
    },
    {
      "id": "TAU-PF-T-SP",
      "name": "Saviour Protocols",
      "text": "Use this firefight ploy when a friendly PATHFINDER operative (excluding DRONE) is selected as the valid target of a Shoot action.\\n Select one friendly PATHFINDER DRONE operative visible to and within 3\\" of that first friendly operative to become the valid target instead (even if it wouldn’t normally be valid for this).\\n That friendly DRONE operative is only in cover if the original target was. This ploy has no effect if the ranged weapon has the Blast or Torrent weapon rule.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "TAU-PF-TAO",
      "name": "Target Analysis Optic",
      "text": "Once per turning point, when a friendly PATHFINDER operative (excluding DRONE) is performing the Shoot action and you’re selecting a valid target, you can use this rule.\\nIf you do, until the end of that action, if the target has at least one of your Markerlight tokens, it is treated as having one more. If the ranged weapon has the Blast or Torrent weapon rule, only the primary target is affected."
    },
    {
      "id": "TAU-PF-OSUL",
      "name": "Orbital Survey Uplink",
      "text": "Once per turning point, when a friendly PATHFINDER operative performs the Markerlight action, you can use this rule.\\nIf you do, you can select one enemy operative in the killzone to gain one of your Markerlight tokens instead (it doesn’t need to be visible).\\nThis is not cumulative with the high-intensity Markerlight or Analyse rules."
    },
    {
      "id": "TAU-PF-HIML",
      "name": "High-Intensity Markerlight",
      "text": "Up to twice per turning point, when a friendly PATHFINDER operative (excluding MV7 MARKER DRONE) performs the Markerlight action, you can use this rule.\\n If you do, the enemy operative you select gains two of your Markerlight tokens (instead of one)."
    },
    {
      "id": "TAU-PF-PG",
      "name": "Photon Grenade",
      "text": "Once per turning point, a friendly PATHFINDER operative that has the Markerlight action on their datacard (excluding DRONE) can perform the following unique action:\\n\\n **PHOTON GRENADE (1 AP):**\\n\\n Select one enemy operative visible to this operative and roll one D6:\\n\\n On a 3+, until the end of that operative’s next activation, subtract 2\\" from its Move stat.\\n An operative cannot perform this action while within control range of an enemy operative."
    }
  ],
  "repeatable": [
    "SHAS’LA",
    "WEAPONS EXPERT"
  ],
  "size": 12
}
`;export{e as default};