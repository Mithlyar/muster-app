var e=`{
  "schemaVersion": 1,
  "id": "CHAOS-PM",
  "name": "Plague Marines",
  "faction": "CHAOS",
  "archetypes": [
    "Security",
    "Seek And Destroy"
  ],
  "description": "Corrupted sons of Mortarion, Plague Marines are suffused and bloated with rot and disease. Though compact and slow moving, Plague Marines are horrifyingly resilient, trudging relentlessly towards their objectives while spreading contagion in their wake.",
  "composition": "A PLAGUE MARINES KillTeam is composed of:\\n\\n- 1 PLAGUE MARINE CHAMPION operative\\n- 5 PLAGUE MARINE operatives selected from the following list:\\n  - BOMBARDIER\\n  - FIGHTER\\n  - HEAVY GUNNER\\n  - ICON BEARER\\n  - MALIGNANT PLAGUECASTER\\n  - WARRIOR\\n\\nYour kill team can only include each operative on this list once",
  "factionRules": [
    {
      "id": "CHAOS-PM-CHAMP-A-PSN",
      "name": "*Poison",
      "text": "In the Resolve Attack Dice step, if you inflict damage with any successes, the operative this weapon is being used against (excluding friendly PLAGUE MARINE operatives) gains one of your Poison tokens (if it does not already have one).\\n Whenever an operative that has one of your Poison tokens is activated, inflict 1 damage on it."
    },
    {
      "id": "CHAOS-PM-CHAMP-A-AST",
      "name": "Astartes",
      "text": "During each friendly PLAGUE MARINE operative’s activation, it can perform either two Shoot actions or two Fight actions.\\nIf it is two Shoot actions, a bolt pistol, boltgun or PSYCHIC weapon must be selected for at least one of them.\\nYou cannot select the same PSYCHIC ranged weapon more than once per activation.\\n\\nEach friendly PLAGUE MARINE operative can counteract regardless of its order."
    },
    {
      "id": "CHAOS-PM-CHAMP-A-DR",
      "name": "Disgustingly Resilient",
      "text": "Whenever an attack dice inflicts damage of 3 or more on a friendly PLAGUE MARINE operative, roll one D6: on a 4+, subtract 1 from that inflicted damage."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "CHAOS-PM-CHAMP",
      "name": "Plague Marine Champion",
      "move": "5\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "PLAGUE MARINE",
        "CHAOS",
        "HERETIC ASTARTES",
        "LEADER",
        "CHAMPION"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-PM-CHAMP-PP",
          "name": "Plasma Pistol",
          "type": "ranged",
          "default": true,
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
          "id": "CHAOS-PM-CHAMP-PS",
          "name": "Plague Sword",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Severe",
                "*Poison",
                "*Toxic"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-PM-CHAMP-A-TOX",
          "name": "*Toxic",
          "text": "Whenever this operative is using this weapon against an enemy operative that has one of your Poison tokens, add 1 to both Dmg stats of this weapon."
        },
        {
          "id": "CHAOS-PM-CHAMP-A-GB",
          "name": "Grandfather's Blessing",
          "text": "Whenever an enemy operative that has one of your Poison tokens loses one or more wounds within 7\\" of this operative, this operative regains up to an equal number of lost wounds (to a maximum of 3 lost wounds per turning point,\\n and only if this operative isn’t incapacitated)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-PM-CHAMP-PP",
            "CHAOS-PM-CHAMP-PS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-PM-MAL",
      "name": "Malignant Plaguecaster",
      "move": "5\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "PLAGUE MARINE",
        "CHAOS",
        "HERETIC ASTARTES",
        "PSYKER",
        "MALIGNANT PLAGUECASTER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-PM-MAL-ENT",
          "name": "Entropy",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/7",
              "rules": [
                "Psychic",
                "Range 7\\"",
                "Saturate",
                "Severe",
                "*Poison"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-PM-MAL-PW",
          "name": "Plague Wind",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "6",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Psychic",
                "Saturate",
                "Severe",
                "Torrent 1\\"",
                "*Poison"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-PM-MAL-CS",
          "name": "Corrupted Staff",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Psychic",
                "Severe",
                "Shock",
                "Stun",
                "*Poison"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-PM-MAL-PM",
          "name": "Poisonous Miasma",
          "text": "**PSYCHIC**\\nSelect one enemy operative visible to and within 7\\" of this operative, or one enemy operative that’s a valid target for this operative.\\nThat enemy operative gains one of your Poison tokens (if it does not already have one). If it already has one, inflict 3 damage on that enemy operative instead.\\n\\nAn operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "CHAOS-PM-MAL-PV",
          "name": "Putrescent Vitality",
          "text": "**PSYCHIC**\\n Select one friendly operative visible to and within 3\\" of this operative, then roll 2D6: if the result is 7, the selected operative regains 7 lost wounds; otherwise, the selected operative regains lost wounds equal to the highest D6.\\n\\n An operative cannot perform this action while within control range of an enemy operative, or more than once per Turning Point.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-PM-MAL-ENT",
            "CHAOS-PM-MAL-PW",
            "CHAOS-PM-MAL-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-PM-BOMB",
      "name": "Plague Marine Bombardier",
      "move": "5\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "PLAGUE MARINE",
        "CHAOS",
        "HERETIC ASTARTES",
        "BOMBARDIER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-PM-BOMB-BG",
          "name": "Boltgun",
          "type": "ranged",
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
        },
        {
          "id": "CHAOS-PM-BOMB-BGR",
          "name": "Blight Grenade",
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
                "Blast 2\\"",
                "Saturate",
                "Severe",
                "*Poison",
                "*Toxic"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-PM-BOMB-F",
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
          "id": "CHAOS-PM-BOMB-A-TOX",
          "name": "*Toxic",
          "text": "Whenever this operative is using this weapon against an enemy operative that has one of your Poison tokens, add 1 to both Dmg stats of this weapon."
        },
        {
          "id": "CHAOS-PM-BOMB-A-GRN",
          "name": "Grenadier",
          "text": "This operative can use blight and krak grenades (see faction and universal equipment).\\nDoing so doesn’t count towards any limited uses you have (i.e. if you also select those grenades from equipment for other operatives).\\nWhenever it’s doing so, improve the Hit stat of that weapon by 1 and blight grenades have the Toxic weapon rule."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-PM-BOMB-BG",
            "CHAOS-PM-BOMB-BGR",
            "CHAOS-PM-BOMB-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-PM-FTR",
      "name": "Plague Marine Fighter",
      "move": "5\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "PLAGUE MARINE",
        "CHAOS",
        "HERETIC ASTARTES",
        "FIGHTER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-PM-FTR-BP",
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
          "id": "CHAOS-PM-FTR-FOC",
          "name": "Flail Of Corruption",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Brutal",
                "Severe",
                "Shock",
                "*Poison"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-PM-FTR-FL",
          "name": "Flail",
          "text": "Inflict D3+2 damage on each other operative that iss both visible to and within 2\\" of this operative.\\nRoll separately for each: if it is an enemy operative, if the D3 result is a 3, that enemy operative also gains one of your Poison tokens (if it doesn’t already have one).\\nFor the purposes of action restrictions and the Astartes faction rule, this action is treated as a Fight action.\\nThis operative cannot perform this action while it has a Conceal order.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-PM-FTR-BP",
            "CHAOS-PM-FTR-FOC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-PM-HGNR",
      "name": "Plague Marine Heavy Gunner",
      "move": "5\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "PLAGUE MARINE",
        "CHAOS",
        "HERETIC ASTARTES",
        "HEAVY GUNNER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-PM-HGNR-BP",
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
          "id": "CHAOS-PM-HGNR-PS",
          "name": "Plague Spewer",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 7\\"",
                "Saturate",
                "Severe",
                "Torrent 2\\"",
                "*Poison"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-PM-HGNR-F",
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
            "CHAOS-PM-HGNR-BP",
            "CHAOS-PM-HGNR-PS",
            "CHAOS-PM-HGNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-PM-IB",
      "name": "Plague Marine Icon Bearer",
      "move": "5\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "PLAGUE MARINE",
        "CHAOS",
        "HERETIC ASTARTES",
        "ICON BEARER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-PM-IB-BP",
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
          "id": "CHAOS-PM-IB-PK",
          "name": "Plague Knife",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Severe",
                "*Poison"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-PM-IB-A-IB",
          "name": "Icon Bearer",
          "text": "Whenever determining control of a marker, treat this operative’s APL stat as 1 higher. Note this isn’t a change to its APL stat, so any changes are cumulative with this."
        },
        {
          "id": "CHAOS-PM-IB-A-IOC",
          "name": "Icon Of Contagion",
          "text": "Whenever this operative is within your opponent’s territory, the Contagion strategy ploy costs you 0CP."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-PM-IB-BP",
            "CHAOS-PM-IB-PK"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-PM-WAR",
      "name": "Plague Marine Warrior",
      "move": "5\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "PLAGUE MARINE",
        "CHAOS",
        "HERETIC ASTARTES",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-PM-WAR-BG",
          "name": "Boltgun",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "*Toxic"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-PM-WAR-PK",
          "name": "Plague Knife",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Severe",
                "*Poison"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-PM-WAR-A-TOX",
          "name": "*Toxic",
          "text": "Whenever this operative is using this weapon against an enemy operative that has one of your Poison tokens, add 1 to both Dmg stats of this weapon."
        },
        {
          "id": "CHAOS-PM-WAR-A-RF",
          "name": "Repulsive Fortitude",
          "text": "Whenever an operative is shooting this operative, defence dice results of 5+ are critical successes."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-PM-WAR-BG",
            "CHAOS-PM-WAR-PK"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "CHAOS-PM-S-COF",
      "name": "Cloud Of Flies",
      "text": "Place one of your Cloud of Flies markers in the killzone.\\n Whenever an operative is shooting a friendly PLAGUE MARINE operative that is more than 3\\" from it, if that friendly operative is wholly within 1\\" of that marker,\\n that friendly operative is obscured. In the Ready step of the next Strategy phase, remove that marker.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-PM-S-CONT",
      "name": "Contagion",
      "text": "Subtract 2\\" from the Move stat of an enemy operative and worsen the Hit stat of its weapons by 1 (this is not cumulative with being injured) whenever any of the following are true:\\n\\n - It has one of your Poison tokens and is visible to (or vice versa) and within 3\\" of friendly PLAGUE MARINE operatives.\\n - It is visible to (or vice versa) and within 3\\" of a friendly PLAGUE MARINE ICON BEARER operative.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-PM-S-LD",
      "name": "Lumbering Death",
      "text": "Whenever a friendly PLAGUE MARINE operative is shooting or fighting during an activation in which it has not moved more than 3\\", or whenever it is retaliating, its weapons have the Ceaseless weapon rule.<hr/>\\n**Ceaseless:** Can re-roll any or all results of one value (e.g. all results of 2)",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-PM-S-NURG",
      "name": "Nurglings",
      "text": "Select one enemy operative within 3\\" of a friendly PLAGUE MARINE operative, or one enemy operative that has one of your Poison tokens and is within 7\\" of a friendly PLAGUE MARINE operative.\\nUntil the end of the selected operative’s next activation, subtract 1 from its APL stat.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-PM-T-COR",
      "name": "Curse Of Rot",
      "text": "Use this firefight ploy when a friendly PLAGUE MARINE operative is fighting against or shooting against an enemy operative within 3\\" of it (or within 7\\" of it if that enemy operative has one of your Poison tokens),\\n after your opponent rolls their attack or defence dice. For each result of 3 they roll, inflict 1 damage on that enemy operative, that result cannot be retained as a success, and they cannot re-roll it.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-PM-T-PD",
      "name": "Poisonous Demise",
      "text": "Use this firefight ploy when a friendly PLAGUE MARINE operative is incapacitated, before it is removed from the killzone. Each enemy operative visible to and within 3\\" of that operative gains one of your Poison tokens (if they don’t already have one);\\n for each of those enemy operatives that already has one of your Poison tokens (including if they gained one during this action), inflict 1 damage on them instead.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-PM-T-SR",
      "name": "Sickening Resilience",
      "text": "Use this firefight ploy when an attack dice inflicts damage on a friendly PLAGUE MARINE operative.\\nUntil the end of the activation/counteraction, for the purposes of the Disgustingly Resilient rule for that operative, always subtract 1 from the damage inflicted (to a minimum of 2) – you do not need to roll.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-PM-T-VP",
      "name": "Virulent Poison",
      "text": "Use this firefight ploy during a friendly PLAGUE MARINE operative’s activation or counteraction, before or after it performs an action.\\n One enemy operative within 3\\" of, or visible to and within 7\\" of, that operative gains one of your Poison tokens (if it does not already have one).",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "CHAOS-PM-PB",
      "name": "Plague Bells",
      "text": "You can ignore any changes to the stats of friendly PLAGUE MARINE operatives from being injured (including their weapons’ stats)."
    },
    {
      "id": "CHAOS-PM-BG",
      "name": "Blight Grenades",
      "text": "Friendly PLAGUE MARINE operatives have the following ranged weapon (you cannot select it for use more than twice during the battle):\\n\\n|**Name**|**ATK**|**HIT**|**DMG**|\\n|-----|:-----:|:-----:|:-----:|\\n|Blight Grenade|4|4+|2/4|\\n|**Weapon Rules**|\\n|Range 6\\", Blast 2\\", Saturate, Severe, *Poison|"
    },
    {
      "id": "CHAOS-PM-PR",
      "name": "Plague Rounds",
      "text": "Friendly PLAGUE MARINE operatives' boltguns and bolt pistols have the Poison and Severe weapon rules."
    },
    {
      "id": "CHAOS-PM-PV",
      "name": "Poison Vents",
      "text": "Whenever an enemy operative is activated within 3\\" of a friendly PLAGUE MARINE operative:\\n- If that enemy operative doesn’t have one of your Poison tokens, roll one D3: on a 3, it gains one.\\n- If that enemy operative has one of your Poison tokens, inflict D3 damage on it (instead of 1)."
    }
  ],
  "size": 6
}
`;export{e as default};