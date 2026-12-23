var e=`{
  "schemaVersion": 1,
  "id": "CHAOS-WC",
  "name": "Warp Coven",
  "faction": "CHAOS",
  "archetypes": [
    "Recon",
    "Security"
  ],
  "description": "Many are the dark and terrible secrets of the galaxy, and the Thousand Sons seek to learn them all. Gathering\\nrelentless Rubricae and degenerate mutants, Warpcoven kill teams employ sorcery and savagery alike as they sweep\\naside those who stand in their way.",
  "composition": "A WARP COVEN KillTeam is composed of 5 WARPCOVEN operatives selected from the following list:\\n\\n - SORCERER OF DESTINY *(1)*\\n - SORCERER OF TEMPYRION *(1)*\\n - SORCERER OF WARPFIRE *(1)*\\n - RUBRIC MARINE GUNNER with one of the following options:\\n   - Warpflamer; fists\\n   - Soulreaper cannon *(2)*; fists\\n - RUBRIC MARINE ICON BEARER\\n - RUBRIC MARINE WARRIOR\\n - TZAANGOR CHAMPION *(3)* with one of the following options:\\n   - Greataxe\\n   - Greatblade\\n - TZAANGOR HORN BEARER *(3)*\\n - TZAANGOR ICON BEARER *(3)*\\n - TZAANGOR WARRIOR *(3)* with one of the following options:\\n - Tzaangor blades\\n   - Tzaangor blade & shield\\n   - Autopistol; chainsword\\n\\n **(1):** With force stave, PSYCHIC weapons on their datacard and one of the following options:\\n - Inferno bolt pistol\\n - Prosperine khopesh\\n - Warpflame pistol\\n\\n **(2):** Your kill team can only include up to one warpflame pistol and up to one soulreaper cannon.\\n\\n **(3):** These operatives count as half a selection each.\\n\\n You must select at least one friendly SORCERER operative.\\n\\n Other than WARRIOR your kill team can only include each operative on this list once.",
  "factionRules": [
    {
      "id": "CHAOS-WC-SOD-A-AS",
      "name": "Astartes",
      "text": "During each friendly WARPCOVEN HERETIC ASTARTES operative’s activation, it can perform either two Shoot actions or two Fight actions.\\nIf it’s two Shoot actions and a soulreaper cannon or a warpflamer is selected for both, 1 additional AP must be spent for the second action.\\nYou cannot select the same PSYCHIC ranged weapon more than once per activation.\\nEach friendly WARPCOVEN HERETIC ASTARTES operative can counteract regardless of its order."
    },
    {
      "id": "CHAOS-WC-SOD-A-BOT",
      "name": "Boons Of Tzeentch",
      "text": "Whenever you select a SORCERER operative for the battle, you must select a BOON OF TZEENTCH (below) for it to have for the battle. You cannot select each BOON OF TZEENTCH more than once per battle."
    }
  ],
  "options": [
    {
      "id": "CHAOS-WC-SOD-SOD-LDR",
      "name": "Leader - Destiny",
      "text": "You must select at least one friendly SORCERER operative, and one of your selected SORCERER operatives must have the LEADER keyword for the battle.\\nAdd 1 to that LEADER operative's Wounds stat for the battle."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-IS",
      "name": "[BOT] Incorporeal Sight",
      "text": "This operative’s ranged weapons have\\nthe Saturate weapon rule. Whenever\\nthis operative is shooting, enemy\\noperatives cannot be obscured."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-TW",
      "name": "[BOT] Time-Walk",
      "text": "Add 1\\" to this operative’s Move stat."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-EFTW",
      "name": "[BOT] Echoes From The Warp",
      "text": "Once per battle, when you counteract with this operative, you can change its order, and it can perform an additional 1AP action for free during that counteraction, but both actions must be different."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-WA",
      "name": "[BOT] Warp Swell",
      "text": "Add 1 to the Normal Dmg stat of this operative’s melee weapons."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-IF",
      "name": "[BOT] Immaterial Flight",
      "text": "Once per turning point, when this operative is performing the Charge or Reposition action during its activation, it can FLY.\\nIf it does, don’t move it. Instead, remove it from the killzone and set it back up wholly within a distance equal to its Move stat of its original location, measuring the horizontal distance only.\\nIn a killzone that uses the close quarters rules (e.g. Killzone: Gallowdark), this distance cannot be measured over or through Wall terrain, and that operative cannot be set up on the other side of an access point\\n(in other words, it cannot FLY through an open hatchway).\\n\\nNote that it gains no additional distance when performing the Charge action. It must be set up in a location it can be placed, and unless it’s the Charge action, it cannot be set up within control range of an enemy operative."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-TOF",
      "name": "[BOT] Twist Of Fate",
      "text": "This operative’s PSYCHIC ranged weapons have the Piercing Crits 1 weapon rule."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-MA",
      "name": "[BOT] Mutant Appendage",
      "text": "Having an enemy operative within this operative's control range does not prevent it from performing the Pick Up Marker or mission actions.\\n\\nOnce per activation, this operative can perform the Pick Up Marker, Place Marker or a mission action for 1 less AP."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-AB",
      "name": "[BOT] Astral Bombardment",
      "text": "Select one of this operative's PSYCHIC ranged weapons. That weapon has the Devastating 1 weapon rule. If you select a doombolt, it has the 2\\" Devastating 2 weapon rule instead of Devastating 2.\\nIf you select Firestorm or Mindburn (SORCERER OF WARPFIRE), whenever that operative performs the Shoot action, select the Seek Light or Devastating 1 weapon rule for that weapon to have until the end of the action (it cannot have both)."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-AB-DB",
      "name": "[BOT] Astral Bombardment (Doombolt)",
      "text": "Select one of this operative's PSYCHIC ranged weapons. That weapon has the Devastating 1 weapon rule. If you select a doombolt, it has the 2\\" Devastating 2 weapon rule instead of Devastating 2.\\nIf you select Firestorm or Mindburn (SORCERER OF WARPFIRE), whenever that operative performs the Shoot action, select the Seek Light or Devastating 1 weapon rule for that weapon to have until the end of the action (it cannot have both)."
    },
    {
      "id": "CHAOS-WC-SOD-BOT-MOTI",
      "name": "[BOT] Master Of The Immaterium",
      "text": "Add 3\\" to the distance requirements of this operative’s PSYCHIC actions that have a distance requirement.\\nNote that for the SORCERER OF TEMPYRION’s Temporal Flux action, this boon only affects the distance in the first effect of that rule."
    },
    {
      "id": "CHAOS-WC-SOT-SOT-LDR",
      "name": "Leader - Tempyrion",
      "text": "You must select at least one friendly SORCERER operative, and one of your selected SORCERER operatives must have the LEADER keyword for the battle.\\nAdd 1 to that LEADER operative's Wounds stat for the battle."
    },
    {
      "id": "CHAOS-WC-SOW-SOW-LDR",
      "name": "Leader - Warpfire",
      "text": "You must select at least one friendly SORCERER operative, and one of your selected SORCERER operatives must have the LEADER keyword for the battle.\\nAdd 1 to that LEADER operative's Wounds stat for the battle."
    }
  ],
  "operatives": [
    {
      "id": "CHAOS-WC-SOD",
      "name": "Sorcerer Of Destiny",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "HERETIC ASTARTES",
        "PSYKER",
        "SORCERER",
        "DESTINY"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-SOD-DB",
          "name": "Doombolt",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/2",
              "rules": [
                "Psychic",
                "Devastating 2",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOD-IBP",
          "name": "Inferno Bolt Pistol",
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
          "id": "CHAOS-WC-SOD-WFP",
          "name": "Warpflame Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\"",
                "Piercing 1",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOD-FS",
          "name": "Force Stave",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Psychic",
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOD-PK",
          "name": "Prosperine Khopesh",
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
          "id": "CHAOS-WC-SOD-PBF",
          "name": "Protected By Fate",
          "text": "**PSYCHIC** Select one friendly WARPCOVEN operative visible to this operative. Until the start of this operative’s next activation,\\nuntil it is incapacitated or until this action is performed again by a friendly operative (whichever comes first),\\nwhenever an operative is shooting that selected operative, you can re-roll any of your defence dice.\\n\\nThis operative cannot perform this action while within control range of an\\nenemy operative.",
          "ap": 1
        },
        {
          "id": "CHAOS-WC-SOD-RD",
          "name": "Ravage Destiny",
          "text": "**PSYCHIC** Select one enemy operative visible to and within 9\\" of this operative.\\nUntil the start of this operative’s next activation, until it is incapacitated or until this action is performed again by a friendly operative (whichever comes first),\\nwhenever that enemy operative is shooting, fighting or retaliating, your opponent must re-roll their attack dice results of 6, and whenever determining control of a marker,\\ntreat that enemy operative’s APL stat as 1 lower. Note this is not a change to its APL stat, so\\nany changes are cumulative with this.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-SOD-DB",
            "CHAOS-WC-SOD-IBP",
            "CHAOS-WC-SOD-WFP",
            "CHAOS-WC-SOD-FS",
            "CHAOS-WC-SOD-PK"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-WC-SOT",
      "name": "Sorcerer Of Tempyrion",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "HERETIC ASTARTES",
        "PSYKER",
        "SORCERER",
        "TEMPYRION"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-SOT-FB",
          "name": "Fluxblast",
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
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOT-IBP",
          "name": "Inferno Bolt Pistol",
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
          "id": "CHAOS-WC-SOT-WFP",
          "name": "Warpflame Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\"",
                "Piercing 1",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOT-FS",
          "name": "Force Stave",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Psychic",
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOT-PK",
          "name": "Prosperine Khopesh",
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
          "id": "CHAOS-WC-SOT-RR",
          "name": "Reconstitution Ritual",
          "text": "**PSYCHIC** Select one friendly WARPCOVEN operative visible to and within 6\\" of this operative. That operative regains up to 2D3 lost wounds.\\n\\n This operative cannot perform this action while within control range of an enemy operative, or if a friendly operative has already performed this action during this turning point.",
          "ap": 1
        },
        {
          "id": "CHAOS-WC-SOT-TF",
          "name": "Temporal Flux",
          "text": "**PSYCHIC** Select one friendly WARPCOVEN operative visible to and within 6\\" of this operative and place your Temporal Flux marker within that operative’s control range.\\n\\nAt the end of that operative’s next activation, if it hasn’t been incapacitated and is still wholly within 6\\" of your Temporal Flux marker, remove that operative from the killzone and set it back up in a\\nlocation it can be placed;\\nwhen it is set back up, it must have your Temporal Flux marker within its control range (or as close as possible).\\nThen remove your Temporal Flux marker from the killzone. If that operative is not wholly within 6\\" of your Temporal Flux marker (including if it’s incapacitated), remove that marker from the killzone.\\n\\nThis operative cannot perform this action while within control range of an enemy operative, or if your\\nTemporal Flux marker is currently in the killzone.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-SOT-FB",
            "CHAOS-WC-SOT-IBP",
            "CHAOS-WC-SOT-WFP",
            "CHAOS-WC-SOT-FS",
            "CHAOS-WC-SOT-PK"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-WC-SOW",
      "name": "Sorcerer Of Warpfire",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "HERETIC ASTARTES",
        "PSYKER",
        "SORCERER",
        "WARPFIRE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-SOW-FSTRM",
          "name": "Firestorm",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "4+",
              "dmg": "2/3",
              "rules": [
                "Psychic",
                "Saturate",
                "Seek Light",
                "Torrent 2\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOW-IBP",
          "name": "Inferno Bolt Pistol",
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
          "id": "CHAOS-WC-SOW-MB",
          "name": "Mindburn",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "4+",
              "dmg": "1/1",
              "rules": [
                "Psychic",
                "Lethal 5+",
                "Saturate",
                "Seek Light",
                "*Mindburn"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOW-WFP",
          "name": "Warpflame Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\"",
                "Piercing 1",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOW-FS",
          "name": "Force Stave",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Psychic",
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-SOW-PK",
          "name": "Prosperine Khopesh",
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
          "id": "CHAOS-WC-SOW-A-MB",
          "name": "*Mindburn",
          "text": "In the Resolve Attack Dice step, if you inflict damage with any critical successes, the operative this weapon is being used against gains one of your Mindburn tokens (if it does not already have one)\\nuntil the end of its next activation, until it’s incapacitated or until a friendly operative uses this weapon again (whichever comes first).\\nWhenever an operative has one of your Mindburn tokens, worsen the Hit stat of its weapons by 1 (this is not cumulative with being injured)."
        },
        {
          "id": "CHAOS-WC-SOW-AL",
          "name": "Alight",
          "text": "**PSYCHIC** Select one enemy operative visible to this operative.\\n Until the start of this operative’s next activation, until it is incapacitated or until this action is performed again by a friendly operative (whichever comes first),\\n that enemy operative gains one of your Alight tokens (if it doesn’t already have one).\\n Whenever a friendly WARPCOVEN operative is shooting against, fighting against or retaliating against an enemy operative that has one of your Alight tokens, that friendly operative’s weapons have the Ceaseless weapon rule.\\n\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-SOW-FSTRM",
            "CHAOS-WC-SOW-IBP",
            "CHAOS-WC-SOW-MB",
            "CHAOS-WC-SOW-WFP",
            "CHAOS-WC-SOW-FS",
            "CHAOS-WC-SOW-PK"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-WC-GNR",
      "name": "Rubric Marine Gunner",
      "move": "5\\"",
      "apl": 3,
      "save": "2+",
      "wounds": 14,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "HERETIC ASTARTES",
        "RUBRIC MARINE",
        "GUNNER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-GNR-SRC",
          "name": "Soulreaper Cannon",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing 1"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing 1",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-GNR-WFL",
          "name": "Warpflamer",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/4",
              "rules": [
                "Range 8\\"",
                "Saturate",
                "Piercing 1",
                "Torrent 2\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-GNR-F",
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
          "id": "CHAOS-WC-GNR-A-SA",
          "name": "Sorcerous Automata",
          "text": "Whenever this operative is activated, subtract 1 from its APL stat until the end of that activation, unless a friendly WARPCOVEN SORCERER operative is within 9\\" of it."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-GNR-WFL",
            "CHAOS-WC-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-WC-GNR-SRC",
            "CHAOS-WC-GNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-WC-IB",
      "name": "Rubric Marine Icon Bearer",
      "move": "5\\"",
      "apl": 3,
      "save": "2+",
      "wounds": 14,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "HERETIC ASTARTES",
        "RUBRIC MARINE",
        "ICON BEARER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-IB-IBG",
          "name": "Inferno Boltgun",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-IB-F",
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
          "id": "CHAOS-WC-IB-A-IB",
          "name": "Icon Bearer",
          "text": "Whenever determining control of a marker, treat this operative’s APL stat as 1 higher. Note this isn’t a change to its APL stat, so any changes are cumulative with this."
        },
        {
          "id": "CHAOS-WC-IB-A-SA",
          "name": "Sorcerous Automata",
          "text": "Whenever this operative is activated, subtract 1 from its APL stat until the end of that activation, unless a friendly WARPCOVEN SORCERER operative is within 9\\" of it."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-IB-IBG",
            "CHAOS-WC-IB-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-WC-WAR",
      "name": "Rubric Marine Warrior",
      "move": "5\\"",
      "apl": 3,
      "save": "2+",
      "wounds": 14,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "HERETIC ASTARTES",
        "RUBRIC MARINE",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-WAR-IBG",
          "name": "Inferno Boltgun",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-WAR-F",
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
          "id": "CHAOS-WC-WAR-A-SAP",
          "name": "Slow And Purposeful",
          "text": "Whenever this operative is shooting, if it hasn’t performed the Charge or Reposition action during the activation, or if it is a counteraction, its ranged weapons have the Ceaseless weapon rule.\\nNote this operative isn’t restricted from performing these actions after shooting."
        },
        {
          "id": "CHAOS-WC-WAR-A-SA",
          "name": "Sorcerous Automata",
          "text": "Whenever this operative is activated, subtract 1 from its APL stat until the end of that activation, unless a friendly WARPCOVEN SORCERER operative is within 9\\" of it."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-WAR-IBG",
            "CHAOS-WC-WAR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-WC-TZC",
      "name": "Tzaangor Champion",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "TZAANGOR",
        "CHAMPION"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-TZC-GA",
          "name": "Greataxe",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Brutal",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-TZC-GB",
          "name": "Greatblade",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Lethal 5+",
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-WC-TZC-A-SB",
          "name": "Savage Brutality",
          "text": "The first time this operative performs the Fight action during each of its activations, if it isn’t incapacitated, it can immediately perform a free Fight action afterwards\\n(you do not have to select the same enemy operative to fight against). This takes precedence over action restrictions."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-TZC-GA"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-WC-TZC-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-WC-TZHB",
      "name": "Tzaangor Horn Bearer",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 9,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "TZAANGOR",
        "HORN BEARER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-TZHB-D",
          "name": "Dagger",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-WC-TZHB-BH",
          "name": "Brayhorn",
          "text": "Until the Ready step of the next Strategy phase, add 1\\" to the Move stat of friendly WARPCOVEN TZAANGOR operatives.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 0
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-TZHB-D"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-WC-TZIB",
      "name": "Tzaangor Icon Bearer",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 9,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "TZAANGOR",
        "ICON BEARER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-TZIB-D",
          "name": "Dagger",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-WC-TZIB-A-HB",
          "name": "Herd Banner",
          "text": "Whenever an attack dice inflicts Normal damage of 3 or more on a friendly WARPCOVEN TZAANGOR operative that’s visible to and within 3\\" of this operative, subtract 1 from that inflicted damage."
        },
        {
          "id": "CHAOS-WC-TZIB-A-IB",
          "name": "Icon Bearer",
          "text": "Whenever determining control of a marker, treat this operative’s APL stat as 1 higher. Note this is not a change to its APL stat, so any changes are cumulative with this."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-TZIB-D"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-WC-TZWAR",
      "name": "Tzaangor Warrior",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 9,
      "keywords": [
        "WARPCOVEN",
        "CHAOS",
        "TZAANGOR",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-WC-TZWAR-AP",
          "name": "Autopistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-TZWAR-CS",
          "name": "Chainsword",
          "type": "melee",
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
          "id": "CHAOS-WC-TZWAR-TBS",
          "name": "Tzaangor Blade & Shield",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "*Shield"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-WC-TZWAR-TB",
          "name": "Tzaangor Blades",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Balanced"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-WC-TZWAR-A-SH",
          "name": "*Shield",
          "text": "This operative has a 4+ Save stat, and whenever it's fighting or retaliating with this weapon, each of your blocks can be allocated to block two unresolved successes (instead of one)."
        },
        {
          "id": "CHAOS-WC-TZWAR-A-RH",
          "name": "Relic Hunters",
          "text": "Once per battle, one friendly WARPCOVEN TZAANGOR WARRIOR can perform the Pick Up Marker, Place Marker or a mission action for 1 less AP if that friendly operative is within your opponent's territory."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-WC-TZWAR-TB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-WC-TZWAR-TBS"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-WC-TZWAR-AP",
            "CHAOS-WC-TZWAR-CS"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "CHAOS-WC-S-AW",
      "name": "Aetherial Warding",
      "text": "Whenever an operative is shooting a friendly WARPCOVEN operative, weapons with the Piercing 1 weapon rule have the Piercing Crits 1 weapon rule instead.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-WC-S-BOS",
      "name": "Brotherhood Of Sorcerers",
      "text": "Friendly WARPCOVEN SORCERER operatives' PSYCHIC weapons have the Balanced weapon rule, or Ceaseless instead if another friendly WARPCOVEN SORCERER operative is within 9\\" of that operative.\\n **Ceaseless:** Can re-roll any or all results of one value (e.g. all results of 2)\\n **Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-WC-S-FIIMW",
      "name": "Fate Itself Is My Weapon",
      "text": "Roll 2D6 and reserve them (put them to one side).\\n In the following Firefight phase, whenever an operative is shooting, fighting or retaliating, after you or your opponent roll their attack dice, but before re-rolls,\\n you can use one of your reserved dice to replace one of the D6 rolled for that sequence (yours or your opponent's);\\n that replacement die cannot be re-rolled or retained as a success or critical success if it is not, and is discarded at the end of that sequence.\\n Then, if the combined result of both reserved dice was less than 9, discard the other die.\\n You cannot use more than one reserved dice per sequence. Discard any remaining reserved dice at the end of the turning point.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-WC-S-SH",
      "name": "Savage Herd",
      "text": "Friendly WARPCOVEN TZAANGOR operatives' melee weapons have the Accurate 1 weapon rule.\\nWhenever a friendly WARPCOVEN TZAANGOR operative is assisted by a friendly WARPCOVEN operative, or is fighting while visible to and within 6\\" of a friendly WARPCOVEN SORCERER operative,\\nthat friendly WARPCOVEN TZAANGOR operative's melee weapons also have the Severe weapon rule.\\n**Severe:** If you do not retain any critical successes, you can change one of your normal successes to a critical success. Any rules that take effect as a result of retaining a critical success (e.g. Devastating, Piercing Crits, etc.) still do.\\n**Accurate 1:** You can retain 1 Attack Die as a normal success without rolling it.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-WC-T-AID",
      "name": "All Is Dust",
      "text": "Use this firefight ploy when an attack die inflicts Normal Dmg on a friendly WARPCOVEN RUBRIC MARINE operative. That attack die inflicts 1 damage instead.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-WC-T-CP",
      "name": "Capricious Plan",
      "text": "Use this firefight ploy at the end of a friendly WARPCOVEN SORCERER operative’s activation.\\n That friendly operative can immediately perform a free Dash action (even if it’s performed an action that prevents it from performing the Dash action), or you can change its order instead.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-WC-T-MH",
      "name": "Mutant Herd",
      "text": "Use this firefight ploy when a friendly WARPCOVEN TZAANGOR operative is activated. Select one other ready friendly WARPCOVEN TZAANGOR operative visible to and within 2\\" of it to activate at the same time.\\nComplete their activations action by action in any order.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-WC-T-PB",
      "name": "Psychic Cabal",
      "text": "Use this firefight ploy when a friendly WARPCOVEN SORCERER operative is activated.\\n Select one other friendly WARPCOVEN SORCERER operative visible to and within 9\\" of that operative,\\n then select one of that other friendly operative's PSYCHIC unique actions or PSYCHIC ranged weapons for that first friendly operative to have until the end of its activation.\\nYou cannot select a PSYCHIC ranged weapon that has been used by that other friendly operative during this turning point, and that other friendly operative cannot use the selected weapon during this turning point.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "CHAOS-WC-ER",
      "name": "Ensorcelled Rounds",
      "text": "Friendly WARPCOVEN operatives’ inferno boltguns, inferno bolt pistols and autopistols have the Devastating 1 weapon rule."
    },
    {
      "id": "CHAOS-WC-DMW",
      "name": "Daemonmaw Weapons",
      "text": "Add 1 to the Atk stat of friendly WARPCOVEN RUBRIC MARINE operatives’ melee weapons. Whenever a friendly WARPCOVEN RUBRIC MARINE operative is retaliating, its melee weapons have the Accurate 1 weapon rule."
    },
    {
      "id": "CHAOS-WC-SS",
      "name": "Sorcerous Scrolls",
      "text": "Once per battle, when a friendly WARPCOVEN SORCERER operative is activated or counteracts, you can select a different BOON OF TZEENTCH for it to have until the end of the battle (it loses any it previously had). It cannot be the same BOON OF TZEENTCH any other friendly operative has.\\n Note that if you use this rule when a friendly operative counteracts and you select Echoes from the Warp, it can be used immediately to change the operative’s order and perform a free action during that counteraction."
    },
    {
      "id": "CHAOS-WC-AR",
      "name": "Arcane Robes",
      "text": "Whenever an attack dice would inflict Critical Dmg on a friendly WARPCOVEN SORCERER operative, you can choose for that attack dice to inflict Normal Dmg instead.\\nYou cannot use this rule for each friendly WARPCOVEN SORCERER operative more than once per turning point."
    }
  ]
}
`;export{e as default};