var e=`{
  "schemaVersion": 1,
  "id": "NEC-HIER",
  "name": "Hierotek Circle",
  "faction": "NEC",
  "archetypes": [
    "Recon",
    "Security"
  ],
  "description": "Led by ambitious and devious Crypteks, Hierotek Circles employ Necron soldiery and unique Canoptek constructs\\nto further the rise of their own dynasties. They achieve this by learning of their lords’ enemies and undermining the\\npower of these rivals through artifice, sabotage, theft and murder.",
  "composition": "A HIEROTEK CIRCLE KillTeam is composed of:\\n\\n- 1 HIEROTEK CIRCLE operative selected from the following list:\\n  - CHRONOMANCER operative with one of the following options:\\n    - Aeonstave\\n    - Entropic lance\\n  - PSYCHOMANCER\\n  - TECHNOMANCER\\n- 1 PLASMACYTE ACCELERATOR operative\\n- 1 PLASMACYTE REANIMATOR operative\\n- 5 HIEROTEK CIRCLE operatives selected from the following list:\\n  - APPRENTEK\\n  - DEATHMARK\\n  - DESPOTEK with one of the following options:\\n    - Gauss blaster; bayonet\\n    - Tesla carbine; bayonet\\n  - GUARDIAN with one of the following options:\\n    - Gauss blaster; bayonet\\n    - Tesla carbine; bayonet\\n\\nOther than DEATHMARK and GUARDIAN operatives, your kill team can only include each operative on this list once.",
  "factionRules": [
    {
      "id": "NEC-HIER-CHRON-A-MAG",
      "name": "*Magnify",
      "text": "Whenever this operative is performing the Shoot action with this weapon, if the target is visible to this operative, and another friendly HIEROTEK CIRCLE APPRENTEK or HIEROTEK CIRCLE CRYPTEK operative that has an Engage orderand isn't within control range of enemy operatives is visible to this operative, you can use this rule.\\nIf you do, treat that operative as the active operative for the purposes of determining a valid target, cover, and obscured.\\nIf you do, this weapon has the Ceaseless weapon rule until the end of that action."
    },
    {
      "id": "NEC-HIER-CHRON-A-LM",
      "name": "Living Metal",
      "text": "In the Ready step of each Strategy phase, after resolving all other rules in this step (e.g. Reanimation Protocols faction rule), each friendly HIEROTEK CIRCLE operative regains 1D3+1 lost wounds (roll separately for each)."
    },
    {
      "id": "NEC-HIER-CHRON-A-RP",
      "name": "Reanimation Protocols",
      "text": "The first time each friendly HIEROTEK CIRCLE operative is incapacitated, before it’s removed from the killzone, place one of your Reanimation markers within its control range.\\nThen remove it as incapacitated, also removing any tokens and rules effects it had (e.g. CHRONOMANCER operative's Chronometron action, Poison tokens, APL stat changes, being implanted, etc.).\\n\\nIn the Ready step of each Strategy phase, select one of your Reanimation markers and roll one 1D6:\\nOn a 1-2, leave that Reanimation marker in the killzone and repeat this process with a different one of your Reanimation markers (if any);\\non a 3+, an operative is REANIMATED.\\n\\nYou can only select each of your Reanimation markers once per turning point, and once you roll a 3+, you do not select any more for that turning point.\\n\\nWhenever an operative is REANIMATED:\\n\\n- Set up the operative that Reanimation marker was placed for (it’s no longer incapacitated). It must be placed within 3\\" of that Reanimation marker and not within control range of enemy operatives (if you cannot do so, treat the roll as 1-2 instead).\\n- It has 1 Wound remaining.\\n- It has an order of your choice and is ready.\\n- Remove that Reanimation marker.\\n\\nAs REANIMATED operatives are no longer incapacitated, for the purposes of the kill op, this means your opponent’s kill grade can go down during the battle (they lose VP accordingly).\\nHowever, it won’t retroactively change any other VPs your opponent has scored, e.g. from tac ops."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "NEC-HIER-CHRON",
      "name": "Chronomancer",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "HIEROTEK CIRCLE",
        "NECRON",
        "LEADER",
        "CRYPTEK",
        "CHRONOMANCER"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "NEC-HIER-CHRON-ASR",
          "name": "Aeonstave",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/3",
              "rules": [
                "Blast 2\\"",
                "Lethal 5+",
                "Stun",
                "*Magnify"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-CHRON-ELR",
          "name": "Entropic Lance",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/3",
              "rules": [
                "Devastating 3",
                "Piercing 1",
                "*Magnify"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-CHRON-ASM",
          "name": "Aeonstave",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Lethal 5+",
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-CHRON-ELM",
          "name": "Entropic Lance",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/6",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "NEC-HIER-CHRON-CM",
          "name": "Chronometron",
          "text": "**SUPPORT**\\n Select one friendly HIEROTEK CIRCLE operative visible to and within 6\\" of this operative.\\n Until the start of this operative's next activation, until this operative is incapacitated or until this action is performed again by a friendly operative (whichever comes first),\\n subtract 1 from the Atk stat of an operative's weapons whenever it is shooting that selected operative.\\n\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-CHRON-CTNM",
          "name": "Countertemporal Nanomine",
          "text": "Place your Countertemporal Nanomine marker visible to this operative, or on Vantage terrain of a terrain feature that is visible to this operative.\\n Whenever an enemy operative is within 4\\" of your Countertemporal Nanomine marker, subtract 2\\" from its Move stat.\\n When this operative is next activated, is incapacitated or this action is performed again by a friendly operative (whichever comes first), remove that marker.\\n\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-CHRON-ISC",
          "name": "Interstitial Command",
          "text": "**SUPPORT**\\n Select one other friendly HIEROTEK CIRCLE operative (excluding APPRENTEK and CRYPTEK) visible to and within 6\\" of this operative, or within 6\\" of a friendly DESPOTEK operative that is visible to this operative.\\n That selected operative can immediately perform a 1AP action for free; it cannot move more than or be removed and set up more than 2\\" during that action, perform an action it has already performed during this turning point,\\n or perform that action again during this turning point.\\n\\n This operative cannot perform this action while within control range of an enemy operative, or while counteracting.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-CHRON-RS",
          "name": "Timesplinter",
          "text": "**SUPPORT** Select one other expended friendly HIEROTEK CIRCLE operative visible to and within 5\\" of this operative. Remove it from the killzone and set it back up visible to and within 5\\" of this operative, measuring the horizontal distance only, in a location it can be placed. Each friendly operative can only be selected for this rule once per turning point. Note that a Comms device from universal equipment only affects the first distance of this rule.\\n\\n This operative cannot perform this action while within control range of an enemy operative, during the first turning point, or if a friendly operative has already performed this action during this turning point.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "NEC-HIER-CHRON-ASR",
            "NEC-HIER-CHRON-ASM"
          ],
          "choose": []
        },
        {
          "fixed": [
            "NEC-HIER-CHRON-ELR",
            "NEC-HIER-CHRON-ELM"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "NEC-HIER-PSYCH",
      "name": "Psychomancer",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "HIEROTEK CIRCLE",
        "NECRON",
        "LEADER",
        "CRYPTEK",
        "PSYCHOMANCER"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "NEC-HIER-PSYCH-ALR",
          "name": "Abyssal Lance",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "2/2",
              "rules": [
                "Blast 2\\"",
                "2\\" Devastating 1",
                "Piercing 2",
                "*Magnify"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-PSYCH-ALM",
          "name": "Abyssal Lance",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/4",
              "rules": [
                "Devastating 1"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "NEC-HIER-PSYCH-HOD",
          "name": "Harbinger Of Despair",
          "text": "Place your Despair marker visible to this operative, or on Vantage terrain of a terrain feature that is visible to this operative.\\nWhen this operative is next activated, is incapacitated or this action is performed again by a friendly operative (whichever comes first), remove that marker.\\n\\nWhenever an enemy operative is within 2\\" of your Despair marker, your opponent must spend 1 additional AP for that enemy operative to perform the Pick Up Marker and mission actions.\\nWhenever determining control of a marker, treat the total APL stat of enemy operatives that contest it as 1 lower if at least one of those enemy operatives is within 2\\" of your Despair marker.\\nNote this is not a change to the APL stat, so any changes are cumulative with this.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-PSYCH-RS",
          "name": "Interstitial Command",
          "text": "**SUPPORT**\\n Select one other friendly HIEROTEK CIRCLE operative (excluding APPRENTEK and CRYPTEK) visible to and within 6\\" of this operative, or within 6\\" of a friendly DESPOTEK operative that is visible to this operative.\\n That selected operative can immediately perform a 1AP action for free; it cannot move more than or be removed and set up more than 2\\" during that action, perform an action it has already performed during this turning point,\\n or perform that action again during this turning point.\\n\\n This operative cannot perform this action while within control range of an enemy operative, or while counteracting.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-PSYCH-NS",
          "name": "Nightmare Shroud",
          "text": "Until the start of this operative's next activation, until it is incapacitated or until this action is performed again by a friendly operative (whichever comes first),\\n whenever an enemy operative within 4\\" of this operative is shooting, fighting or retaliating, your opponent cannot re-roll their attack dice and cannot retain attack dice results of less than 6 as critical successes (e.g. as a results of the Lethal, Rending, or Severe weapon rules).\\n\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-PSYCH-VOM",
          "name": "Vision Of Madness",
          "text": "Select one enemy operative visible to this operative.\\nUntil the start of this operative’s next activation, until it is incapacitated or until this action is performed again by a friendly operative (whichever comes first),\\nthat selected operative gains one of your Madness tokens.\\n\\nWhenever your opponent would activate an enemy operative that has one of your Madness tokens, you can roll one D6: if the result is equal to or higher than that enemy operative's APL,\\nthey cannot activate it during this activation. If that operative is successfully activated, or there are no other enemy operatives eligible to be activated, remove its Madness token.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "NEC-HIER-PSYCH-ALR",
            "NEC-HIER-PSYCH-ALM"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "NEC-HIER-TECH",
      "name": "Technomancer",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "HIEROTEK CIRCLE",
        "NECRON",
        "LEADER",
        "CRYPTEK",
        "TECHNOMANCER"
      ],
      "base": 50,
      "weapons": [
        {
          "id": "NEC-HIER-TECH-SOLR",
          "name": "Staff Of Light",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "6",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Rending",
                "*Magnify"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-TECH-SOLM",
          "name": "Staff Of Light",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/5",
              "rules": [
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "NEC-HIER-TECH-AW",
          "name": "Augment Weapon",
          "text": "**SUPPORT**\\n Select one friendly HIEROTEK CIRCLE operative visible to and within 6\\" of this operative.\\n Until the start of this operative's next activation, until it is incapacitated or until this action is performed again by a friendly operative (whichever comes first),\\n select two of the following weapon rules for one weapon from that selected operative's datacard to have:\\n\\n Lethal 5+\\n\\n Rending\\n\\n Saturate\\n\\n Severe\\n\\nNote that if you select a staff of light or arcane conduit, you only select the additional weapon rules for either the ranged or melee profile of that weapon.\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-TECH-CR",
          "name": "Canoptek Repair",
          "text": "**SUPPORT**\\n Select one friendly HIEROTEK CIRCLE operative visible to and within 6\\" of this operative to regain up to 2D3 lost wounds.\\n\\n This operative cannot perform this action while within control range of an enemy operative, or if a friendly operative has already performed this action during this turning point.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-TECH-RS",
          "name": "Interstitial Command",
          "text": "**SUPPORT**\\n Select one other friendly HIEROTEK CIRCLE operative (excluding APPRENTEK and CRYPTEK) visible to and within 6\\" of this operative, or within 6\\" of a friendly DESPOTEK operative that is visible to this operative.\\n That selected operative can immediately perform a 1AP action for free; it cannot move more than or be removed and set up more than 2\\" during that action, perform an action it has already performed during this turning point,\\n or perform that action again during this turning point.\\n\\n This operative cannot perform this action while within control range of an enemy operative, or while counteracting.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-TECH-RIM",
          "name": "Reinforce Metal",
          "text": "**SUPPORT**\\nSelect one friendly HIEROTEK CIRCLE operative visible to and within 6\\" of this operative.\\nUntil the start of this operative's next activation, until it is incapacitated or until this action is performed again by a friendly operative (whichever comes first),\\nwhenever an attack dice inflicts damage of 3 or more on that operative, subtract 1 from that inflicted damage.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "NEC-HIER-TECH-SOLR",
            "NEC-HIER-TECH-SOLM"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "NEC-HIER-PA",
      "name": "Plasmacyte Accelerator",
      "move": "7\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 5,
      "keywords": [
        "HIEROTEK CIRCLE",
        "NECRON",
        "PLASMACYTE",
        "ACCELERATOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "NEC-HIER-PA-SP",
          "name": "Spark",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": [
                "Range 4\\"",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-PA-CL",
          "name": "Claws",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "1/2",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "NEC-HIER-PA-ACC",
          "name": "Accelerate",
          "text": "Select one friendly DEATHMARK or IMMORTAL operative visible to and within 6\\" of this operative.\\nUntil the end of that operative's next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-PA-A-SC",
          "name": "Scuttler",
          "text": "- Whenever this operative has a Conceal order and is in cover, it cannot be selected as a valid target, taking precedence over all other rules (e.g. Seek, Vantage terrain) except being within 2\\".\\n - This operative can perform the Fall Back action for 1 less AP.\\n - This operative cannot use any weapons that aren’t on its datacard, or perform unique actions other than Accelerate."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "NEC-HIER-PA-SP",
            "NEC-HIER-PA-CL"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "NEC-HIER-PR",
      "name": "Plasmacyte Reanimator",
      "move": "7\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 5,
      "keywords": [
        "HIEROTEK CIRCLE",
        "NECRON",
        "MEDIC",
        "PLASMACYTE",
        "REANIMATOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "NEC-HIER-PR-AB",
          "name": "Atomiser Beam",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Range 6\\"",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-PR-CL",
          "name": "Claws",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "1/2",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "NEC-HIER-PR-RA",
          "name": "Reanimate",
          "text": "Select one of your Reanimation markers visible to and within 6\\" of this operative.\\nRoll one D6: on a 3+, a friendly operative is REANIMATED; if you spent 1 additional AP, a friendly operative is automatically REANIMATED (you don’t need to roll one D6).\\nAn operative that is REANIMATED from this unique action is set up expended if it was already expended during this turning point.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-PR-A-SC",
          "name": "Scuttler",
          "text": "- Whenever this operative has a Conceal order and is in cover, it cannot be selected as a valid target, taking precedence over all other rules (e.g. Seek, Vantage terrain) except being within 2\\".\\n - This operative can perform the Fall Back action for 1 less AP.\\n - This operative cannot use any weapons that aren’t on its datacard, or perform unique actions other than Reanimate."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "NEC-HIER-PR-AB",
            "NEC-HIER-PR-CL"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "NEC-HIER-APP",
      "name": "Apprentek",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 11,
      "keywords": [
        "HIEROTEK CIRCLE",
        "NECRON",
        "APPRENTEK"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "NEC-HIER-APP-ACR",
          "name": "Arcane Conduit",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing 1",
                "*Magnify"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-APP-ACM",
          "name": "Arcane Conduit",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "3/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "NEC-HIER-APP-A-AA",
          "name": "Apprentek Assistance",
          "text": "This operative has the same unique actions as your CRYPTEK operative selected for the battle, but can only perform one CRYPTEK unique action per turning point."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "NEC-HIER-APP-ACR",
            "NEC-HIER-APP-ACM"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "NEC-HIER-DM",
      "name": "Deathmark",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 10,
      "keywords": [
        "HIEROTEK CIRCLE",
        "NECRON",
        "DEATHMARK"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "NEC-HIER-DM-SD",
          "name": "Synaptic Disintegrator",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/3",
              "rules": [
                "Devastating 2",
                "Heavy (Dash only)",
                "Piercing 1",
                "Severe"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-DM-F",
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
          "id": "NEC-HIER-DM-A-DM",
          "name": "Deathmarked",
          "text": "Whenever this operative ends the Shoot action, the target gains one of your Deathmarked tokens if it was not incapacitated (the primary target, if relevant).\\nWhenever a friendly HIEROTEK CIRCLE DEATHMARK operative is shooting an enemy operative that has one of your Deathmarked tokens, that friendly operative’s ranged weapons have the Seek weapon rule."
        },
        {
          "id": "NEC-HIER-DM-MDV",
          "name": "Multi-Dimensional Vision",
          "text": "Until the start of this operative’s next activation, whenever it is shooting, enemy operatives cannot be obscured.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "NEC-HIER-DM-SD",
            "NEC-HIER-DM-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "NEC-HIER-ID",
      "name": "Immortal Despotek",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 11,
      "keywords": [
        "HIEROTEK CIRCLE",
        "NECRON",
        "IMMORTAL",
        "DESPOTEK"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "NEC-HIER-ID-GB",
          "name": "Gauss Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-ID-TC",
          "name": "Tesla Carbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/3",
              "rules": [
                "2\\" Devastating 1"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-ID-B",
          "name": "Bayonet",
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
          "id": "NEC-HIER-ID-RS",
          "name": "Interstitial Command",
          "text": "**SUPPORT**\\n Select one other friendly HIEROTEK CIRCLE operative (excluding APPRENTEK and CRYPTEK) visible to and within 6\\" of this operative.\\n That selected operative can immediately perform a 1AP action for free (excluding Accelerate); it cannot move more than or be removed and set up more than 2\\" during that action, perform an action it has already performed during this turning point,\\n or perform that action again during this turning point.\\n\\n This operative cannot perform this action while within control range of an enemy operative, or while counteracting.",
          "ap": 1
        },
        {
          "id": "NEC-HIER-ID-A-SF",
          "name": "Steadfast",
          "text": "Whenever determining control of a marker, you can treat this operative’s APL stat as 3. If you do, this takes precedence over all other rules, meaning any changes to its APL stat are ignored for this."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "NEC-HIER-ID-GB",
            "NEC-HIER-ID-B"
          ],
          "choose": []
        },
        {
          "fixed": [
            "NEC-HIER-ID-TC",
            "NEC-HIER-ID-B"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "NEC-HIER-IG",
      "name": "Immortal Guardian",
      "move": "5\\"",
      "apl": 2,
      "save": "3+",
      "wounds": 10,
      "keywords": [
        "HIEROTEK CIRCLE",
        "NECRON",
        "IMMORTAL",
        "GUARDIAN"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "NEC-HIER-IG-GB",
          "name": "Gauss Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-IG-TC",
          "name": "Tesla Carbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/3",
              "rules": [
                "2\\" Devastating 1"
              ]
            }
          ]
        },
        {
          "id": "NEC-HIER-IG-B",
          "name": "Bayonet",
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
          "id": "NEC-HIER-IG-A-SF",
          "name": "Steadfast",
          "text": "Whenever determining control of a marker, you can treat this operative’s APL stat as 3. If you do, this takes precedence over all other rules, meaning any changes to its APL stat are ignored for this."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "NEC-HIER-IG-GB",
            "NEC-HIER-IG-B"
          ],
          "choose": []
        },
        {
          "fixed": [
            "NEC-HIER-IG-TC",
            "NEC-HIER-IG-B"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "NEC-HIER-S-CU",
      "name": "Command Underlings",
      "text": "Select one of the following:\\n\\n- **SUPPORT** Each other friendly HIEROTEK CIRCLE operative visible to and within 6\\" of a friendly CRYPTEK operative can immediately perform a free Dash action in an order of your choice.\\n- **SUPPORT** Each other friendly HIEROTEK CIRCLE operative (excluding CRYPTEK) visible to and within 3\\" of a friendly APPRENTEK operative can immediately perform a free Dash action in an order of your choice.",
      "kind": "strategy"
    },
    {
      "id": "NEC-HIER-S-ME",
      "name": "Methodical Elimination",
      "text": "Friendly HIEROTEK CIRCLE operatives' melee weapons have the Accurate 1 weapon rule.\\nWhenever a friendly HIEROTEK CIRCLE operative is fighting during an activation in which it has not moved more than its Move stat, or whenever it is retaliating, its melee weapons have the Accurate 2 weapon rule instead.\\n**Accurate 1:** You can retain 1 Attack Die as a normal success without rolling it.",
      "kind": "strategy"
    },
    {
      "id": "NEC-HIER-S-ROS",
      "name": "Relentless Onslaught",
      "text": "Whenever a friendly HIEROTEK CIRCLE operative is shooting an operative within 8\\" of it, that friendly operative's ranged weapons have the Balanced weapon rule.\\nNote that when you are using the Magnify weapon rule, this operative must still be within 8\\" of the target to use this rule (not the other friendly operative from which you’re determining a valid target).\\n**Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "NEC-HIER-S-UDA",
      "name": "Undying Androids",
      "text": "Whenever an operative is shooting a friendly HIEROTEK CIRCLE operative, if you cannot retain any cover saves, you can retain one of your defence dice as a normal success without rolling it.",
      "kind": "strategy"
    },
    {
      "id": "NEC-HIER-T-CC",
      "name": "Cortical Control",
      "text": "Use this firefight ploy when a friendly HIEROTEK CIRCLE APPRENTEK or HIEROTEK CIRCLE CRYPTEK operative performs a SUPPORT unique action.\\nUntil the end of that action, for the purposes of selecting another friendly operative, ignore the distance requirement (only visibility is a requirement).",
      "kind": "firefight"
    },
    {
      "id": "NEC-HIER-T-DA",
      "name": "Dimensional Ambush",
      "text": "Use this firefight ploy during a friendly HIEROTEK CIRCLE DEATHMARK operative's activation, if it has a Conceal order.\\nDuring that activation, that operative can perform the Guard action (see close quarters rules, Kill Team Core Book) in any killzone and while it has a Conceal order,\\nbut when you perform the free Fight or Shoot action during the interruption, you must change its order to Engage.",
      "kind": "firefight"
    },
    {
      "id": "NEC-HIER-T-LL",
      "name": "Living Lightning",
      "text": "Use this firefight ploy when a friendly HIEROTEK CIRCLE IMMORTAL operative is performing the Shoot action and you select a tesla carbine.\\nUntil the end of that action, that weapon doesn’t have the 2\\" from its Devastating weapon rule but has the Blast 2\\" weapon rule.",
      "kind": "firefight"
    },
    {
      "id": "NEC-HIER-T-RAF",
      "name": "Reanimated Function",
      "text": "Use this firefight ploy when determining control of a marker.\\n Select one of your Reanimation markers. Until the start of the next turning point, whenever determining control of a marker, treat that Reanimation marker as a friendly HIEROTEK CIRCLE operative that has an APL stat of 1. For the purposes of the Martyrs tac op (Approved Ops 2025), this ploy has no effect.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "NEC-HIER-MC",
      "name": "Magnification Conduits",
      "text": "Once per turning point, when a friendly HIEROTEK CIRCLE APPRENTEK or HIEROTEK CIRCLE CRYPTEK operative is performing the Shoot action, you can use this rule.\\nIf you do, select one other friendly HIEROTEK CIRCLE operative (excluding PLASMACYTE) that has an Engage order and is visible to that friendly operative.\\nUntil the end of that action, that other friendly operative can be treated as the active operative for the Magnify weapon rule."
    },
    {
      "id": "NEC-HIER-PS",
      "name": "Phase Shifter",
      "text": "Once per turning point, when an operative is shooting a friendly CRYPTEK operative, at the start of the Roll Defence Dice step, you can use this rule.\\nIf you do, worsen the x of the Piercing weapon rule by 1 (if any) until the end of that sequence.\\nNote that Piercing 1 would therefore be ignored."
    },
    {
      "id": "NEC-HIER-TC",
      "name": "Tesseract Cube",
      "text": "In the Ready step of each Strategy phase, when you gain CP, if a friendly CRYPTEK operative is not incapacitated, is not within control range of enemy operatives, and has not been REANIMATED this turning point,\\nyou can use this rule.\\nIf you do, roll one D6: on a 1, you cannot use this rule for the rest of the battle; on a 4+, you gain 1CP.\\nOnce you have gained 2CP from this rule, you cannot use it for the rest of the battle."
    },
    {
      "id": "NEC-HIER-TW",
      "name": "Tesla Weave",
      "text": "Once per turning point, when an enemy operative ends the Charge action with friendly HIEROTEK CIRCLE operatives within its control range, you can use this rule. If you do, inflict D3+1 damage on that enemy operative."
    }
  ],
  "repeatable": [
    "DEATHMARK",
    "GUARDIAN"
  ],
  "size": 8
}
`;export{e as default};