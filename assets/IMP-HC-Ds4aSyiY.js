var e=`{
  "schemaVersion": 1,
  "id": "IMP-HC",
  "name": "Hunter Clade",
  "faction": "IMP",
  "archetypes": [
    "Recon",
    "Seek And Destroy"
  ],
  "description": "To the techno-zealots of the Adeptus Mechanicus, the galaxy is a complex mechanism, its workings the creation of\\ntheir Machine God. They see the acquisition of knowledge as holy work, and task their cybernetically altered servants\\nwith carrying it out, no matter the cost.",
  "composition": "A HUNTER CLADE killteam is composed of:\\n\\n - 1 HUNTER CLADE operative selected from the following list:\\n   - SICARIAN INFILTRATOR PRINCEPS with one option from each of the following:\\n     - Flechette blaster or stubcarbine\\n     - Power weapon or taser goad\\n   - SICARIAN RUSTSTALKER PRINCEPS\\n   - SKITARII RANGER ALPHA with one of the following options:\\n     - Galvanic rifle; gun butt\\n       - Master-crafted radium pistol; power weapon\\n     Or one option from each of the following:\\n     - Arc pistol or phosphor blast pistol\\n     - Arc maul or taser goad\\n   - SKITARII VANGUARD ALPHA with one of the following options:\\n     - Radium carbine; gun butt\\n     - Master-crafted radium pistol; power weapon\\n     Or one option from each of the following:\\n     - Arc pistol or phosphor blast pistol\\n     - Arc maul or taser goad\\n - 9 HUNTER CLADE operatives selected from the following list:\\n   - SICARIAN INFILTRATOR WARRIOR* with one option from each of the following:\\n     - Flechette blaster or stubcarbine\\n     - Power weapon or taser goad\\n   - SICARIAN RUSTSTALKER WARRIOR* with one of the following options:\\n     - Chordclaw & transonic razor\\n     - Transonic blades\\n   - SKITARII RANGER DIKTAT\\n   - SKITARII RANGER GUNNER* with gun butt and one of the following options:\\n     - Arc rifle, plasma caliver or transuranic arquebus\\n   - SKITARII RANGER SURVEYOR\\n   - SKITARII RANGER WARRIOR\\n   - SKITARII VANGUARD DIKTAT\\n   - SKITARII VANGUARD GUNNER* with gun butt and one of the following options:\\n     - Arc rifle, plasma caliver or transuranic arquebus\\n   - SKITARII VANGUARD SURVEYOR\\n   - SKITARII VANGUARD WARRIOR\\n\\n *You cannot select more than 7 of these operatives combined.\\n\\n Other than GUNNER and WARRIOR operatives, your kill team can only include each operative on this list once.\\n Your kill team can only include up to one DIKTAT operative, up to one SURVEYOR operative and up to five SICARIAN operatives.\\n\\n Your kill team can only include up to one arc rifle, up to one plasma caliver and up to one transuranic arquebus.",
  "factionRules": [
    {
      "id": "IMP-HC-SRSP-A-DI",
      "name": "Doctrina Imperatives",
      "text": "*At the end of the Select Operatives step, select one DOCTRINA IMPERATIVE to be a Primary Mode for your kill team until the end of the battle (note that selecting a Primary Mode doesn’t automatically give you the effects of that DOCTRINA IMPERATIVE for the battle; you must still select it as a STRATEGIC GAMBIT, as below).*\\n**STRATEGIC GAMBIT**\\n\\nSelect a DOCTRINA IMPERATIVE for friendly HUNTER CLADE operatives to have until the Ready step of the next Strategy phase.\\nEach DOCTRINA IMPERATIVE has both an Optimisation and a Deprecation rule. Both are in effect while your kill team has that DOCTRINA IMPERATIVE.\\n\\n**Protector Imperative**\\n- Optimisation: Friendly HUNTER CLADE operatives’ ranged weapons have the Ceaseless weapon rule.\\n- Deprecation: Worsen the Hit stat of friendly HUNTER CLADE operatives’ melee weapons by 1. This isn’t cumulative with being injured.\\n\\n**Conqueror Imperative**\\n- Optimisation: Friendly HUNTER CLADE operatives’ melee weapons have the Ceaseless weapon rule.\\n- Deprecation: Worsen the Hit stat of friendly HUNTER CLADE operatives’ ranged weapons by 1. This isn’t cumulative with being injured.\\n\\n**Bulwark Imperative**\\n- Optimisation: Normal Dmg of 3 or more inflicts 1 less damage on HUNTER CLADE friendly operatives.\\n- Deprecation: Subtract 1\\" from the Move stat of friendly HUNTER CLADE operatives.\\n\\n**Aggressor Imperative**\\n- Optimisation: Add 1\\" to the Move stat of friendly HUNTER CLADE operatives.\\n- Deprecation: Worsen the Save stat of friendly HUNTER CLADE operatives by 1.\\n\\n**Neutral Imperative**\\n- Optimisation: None.\\n- Deprecation: None."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "IMP-HC-SRSP",
      "name": "Sicarian Ruststalker Princeps",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 11,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "LEADER",
        "SICARIAN",
        "RUSTSTALKER",
        "PRINCEPS"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "IMP-HC-SRSP-CCATB",
          "name": "Chordclaw & Transonic Blades",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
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
          "id": "IMP-HC-SRSP-A-COD",
          "name": "Canticle Of Destruction",
          "text": "Whenever a friendly HUNTER CLADE RUSTSTALKER operative within 3\\" of this operative is fighting, the first time you strike with a critical success during that sequence, inflict 1 additional damage."
        },
        {
          "id": "IMP-HC-SRSP-A-CP",
          "name": "Control Protocol",
          "text": "You can use the Command Override firefight ploy for 0CP if the specified friendly HUNTER CLADE operative is visible to this operative."
        },
        {
          "id": "IMP-HC-SRSP-A-WS",
          "name": "Wasteland Stalker",
          "text": "Whenever an operative is shooting this operative, if you\\ncan retain any cover saves, you can retain one additional cover save, or you\\ncan retain one cover save as a critical success instead. This isn’t cumulative\\nwith improved cover saves from Vantage terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SRSP-CCATB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-HC-SIP",
      "name": "Sicarian Infiltrator Princeps",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 11,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "LEADER",
        "SICARIAN",
        "INFILTRATOR",
        "PRINCEPS"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "IMP-HC-SIP-FB",
          "name": "Flechette Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "2/2",
              "rules": [
                "Range 8\\"",
                "Saturate",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SIP-SC",
          "name": "Stubcarbine",
          "type": "ranged",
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
        },
        {
          "id": "IMP-HC-SIP-PW",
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
          "id": "IMP-HC-SIP-TG",
          "name": "Taser Goad",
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
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-HC-SIP-A-COS",
          "name": "Canticle Of Shroudpsalm",
          "text": "Whenever a friendly HUNTER CLADE INFILTRATOR operative is within 3\\" of this operative, has a Conceal order and is in cover, that friendly operative cannot be selected as a valid target, taking precedence over all other rules (e.g. Seek, Vantage terrain) except being within 2\\"."
        },
        {
          "id": "IMP-HC-SIP-A-CP",
          "name": "Control Protocol",
          "text": "You can use the Command Override firefight ploy for 0CP if the specified friendly HUNTER CLADE operative is visible to this operative."
        }
      ],
      "loadouts": [
        {
          "fixed": [],
          "choose": [
            [
              [
                "IMP-HC-SIP-FB"
              ],
              [
                "IMP-HC-SIP-SC"
              ]
            ],
            [
              [
                "IMP-HC-SIP-PW"
              ],
              [
                "IMP-HC-SIP-TG"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "IMP-HC-SRGA",
      "name": "Skitarii Ranger Alpha",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "LEADER",
        "SKITARII",
        "RANGER",
        "ALPHA"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-HC-SRGA-AP",
          "name": "Arc Pistol",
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
          "id": "IMP-HC-SRGA-GR",
          "name": "Galvanic Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Heavy (Reposition only)",
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGA-MCRP",
          "name": "Master-Crafted Radium Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": [
                "Range 8\\"",
                "Balanced",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGA-PBP",
          "name": "Phosphor Blast Pistol",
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
                "Blast 1\\"",
                "Severe"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGA-AM",
          "name": "Arc Maul",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGA-GB",
          "name": "Gun Butt",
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
          "id": "IMP-HC-SRGA-PW",
          "name": "Power Weapon",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/6",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGA-TG",
          "name": "Taser Goad",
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
        }
      ],
      "abilities": [
        {
          "id": "IMP-HC-SRGA-A-COE",
          "name": "Canticle Of Elimination",
          "text": "Whenever a friendly HUNTER CLADE RANGER operative is within 3\\" of this operative, that friendly operative's ranged weapons have the Punishing weapon rule."
        },
        {
          "id": "IMP-HC-SRGA-A-CP",
          "name": "Control Protocol",
          "text": "You can use the Command Override firefight ploy for 0CP if the specified friendly HUNTER CLADE operative is visible to this operative."
        },
        {
          "id": "IMP-HC-SRGA-A-TP",
          "name": "Targeting Protocol",
          "text": "Whenever this operative is shooting, if it hasn’t moved during the activation, or if it’s a counteraction, ranged weapons on its datacard have the Lethal 5+ weapon rule. Note this operative isn’t restricted from moving after shooting."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SRGA-GR",
            "IMP-HC-SRGA-GB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-HC-SRGA-MCRP",
            "IMP-HC-SRGA-PW"
          ],
          "choose": []
        },
        {
          "fixed": [],
          "choose": [
            [
              [
                "IMP-HC-SRGA-AP"
              ],
              [
                "IMP-HC-SRGA-PBP"
              ]
            ],
            [
              [
                "IMP-HC-SRGA-AM"
              ],
              [
                "IMP-HC-SRGA-TG"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "IMP-HC-SVA",
      "name": "Skitarii Vanguard Alpha",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "LEADER",
        "SKITARII",
        "VANGUARD",
        "ALPHA"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-HC-SVA-AP",
          "name": "Arc Pistol",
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
          "id": "IMP-HC-SVA-MCRP",
          "name": "Master-Crafted Radium Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": [
                "Range 8\\"",
                "Balanced",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVA-PBP",
          "name": "Phosphor Blast Pistol",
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
                "Blast 1\\"",
                "Severe"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVA-RC",
          "name": "Radium Carbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVA-AM",
          "name": "Arc Maul",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVA-GB",
          "name": "Gun Butt",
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
          "id": "IMP-HC-SVA-PW",
          "name": "Power Weapon",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/6",
              "rules": [
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVA-TG",
          "name": "Taser Goad",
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
        }
      ],
      "abilities": [
        {
          "id": "IMP-HC-SVA-A-COG",
          "name": "Canticle Of The Glow",
          "text": "Whenever an enemy operative is within 3\\" of this operative, if it is under the effects of the Rad-Saturation rule, also subtract 1 from the Atk stat of that enemy operative’s weapons."
        },
        {
          "id": "IMP-HC-SVA-A-CP",
          "name": "Control Protocol",
          "text": "You can use the Command Override firefight ploy for 0CP if the specified friendly HUNTER CLADE operative is visible to this operative."
        },
        {
          "id": "IMP-HC-SVA-A-RS",
          "name": "Rad-Saturation",
          "text": "Whenever an enemy operative is within 2\\" of friendly HUNTER CLADE VANGUARD operatives, worsen the Hit stat of that enemy operative’s weapons by 1. This isn’t cumulative with being injured."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SVA-RC",
            "IMP-HC-SVA-GB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-HC-SVA-MCRP",
            "IMP-HC-SVA-PW"
          ],
          "choose": []
        },
        {
          "fixed": [],
          "choose": [
            [
              [
                "IMP-HC-SVA-AP"
              ],
              [
                "IMP-HC-SVA-PBP"
              ]
            ],
            [
              [
                "IMP-HC-SVA-AM"
              ],
              [
                "IMP-HC-SVA-TG"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "IMP-HC-SIW",
      "name": "Sicarian Infiltrator Warrior",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 10,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SICARIAN",
        "INFILTRATOR",
        "WARRIOR"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "IMP-HC-SIW-FB",
          "name": "Flechette Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "2/2",
              "rules": [
                "Range 8\\"",
                "Saturate",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SIW-SC",
          "name": "Stubcarbine",
          "type": "ranged",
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
        },
        {
          "id": "IMP-HC-SIW-PW",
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
          "id": "IMP-HC-SIW-TG",
          "name": "Taser Goad",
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
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [],
      "loadouts": [
        {
          "fixed": [],
          "choose": [
            [
              [
                "IMP-HC-SIW-FB"
              ],
              [
                "IMP-HC-SIW-SC"
              ]
            ],
            [
              [
                "IMP-HC-SIW-PW"
              ],
              [
                "IMP-HC-SIW-TG"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "IMP-HC-SRSW",
      "name": "Sicarian Ruststalker Warrior",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 10,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SICARIAN",
        "RUSTSTALKER",
        "WARRIOR"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "IMP-HC-SRSW-CCATB",
          "name": "Chordclaw & Transonic Razor",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Balanced"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRSW-TB",
          "name": "Transonic Blades",
          "type": "melee",
          "default": false,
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
          "id": "IMP-HC-SRSW-A-WS",
          "name": "Wasteland Stalker",
          "text": "Whenever an operative is shooting this operative, if you\\ncan retain any cover saves, you can retain one additional cover save, or you\\ncan retain one cover save as a critical success instead. This isn’t cumulative\\nwith improved cover saves from Vantage terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SRSW-CCATB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-HC-SRSW-TB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-HC-SRGD",
      "name": "Skitarii Ranger Diktat",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SKITARII",
        "RANGER",
        "DIKTAT"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-HC-SRGD-GR",
          "name": "Galvanic Rifle",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Heavy (Reposition only)",
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGD-GB",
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
          "id": "IMP-HC-SRGD-SIG",
          "name": "Signal",
          "text": "**SUPPORT** Select one other friendly HUNTER CLADE operative visible to and within 6\\" of this operative. Until the end of that operative’s next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-HC-SRGD-A-TP",
          "name": "Targeting Protocol",
          "text": "Whenever this operative is shooting, if it hasn’t moved during the activation, or if it’s a counteraction, ranged weapons on its datacard have the Lethal 5+ weapon rule. Note this operative isn’t restricted from moving after shooting."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SRGD-GR",
            "IMP-HC-SRGD-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-HC-SRGG",
      "name": "Skitarii Ranger Gunner",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SKITARII",
        "RANGER",
        "GUNNER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-HC-SRGG-AR",
          "name": "Arc Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing 1",
                "Stun"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGG-PC",
          "name": "Plasma Caliver",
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
          "id": "IMP-HC-SRGG-TA",
          "name": "Transuranic Arquebus",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Mobile",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/3",
              "rules": [
                "Devastating 2",
                "Heavy (Dash only)",
                "Piercing 1"
              ]
            },
            {
              "name": "Stationary",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/3",
              "rules": [
                "Devastating 3",
                "Heavy",
                "Piercing 1",
                "Severe"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGG-GB",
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
          "id": "IMP-HC-SRGG-A-TP",
          "name": "Targeting Protocol",
          "text": "Whenever this operative is shooting, if it hasn’t moved during the activation, or if it’s a counteraction, ranged weapons on its datacard have the Lethal 5+ weapon rule. Note this operative isn’t restricted from moving after shooting."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SRGG-GB",
            "IMP-HC-SRGG-AR"
          ],
          "choose": [
            [
              [
                "IMP-HC-SRGG-PC"
              ],
              [
                "IMP-HC-SRGG-TA"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "IMP-HC-SRGS",
      "name": "Skitarii Ranger Surveyor",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SKITARII",
        "RANGER",
        "SURVEYOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-HC-SRGS-GR",
          "name": "Galvanic Rifle",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Heavy (Reposition only)",
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGS-GB",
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
          "id": "IMP-HC-SRGS-SPT",
          "name": "Spot",
          "text": "**SUPPORT**\\nSelect one enemy operative visible to this operative. Until the end of the turning point, whenever a friendly HUNTER CLADE operative within 3\\" of this operative is shooting that enemy operative, you can use this effect. If you do:\\n\\n- That friendly operative’s ranged weapons have the Seek Light weapon rule.\\n- That enemy operative cannot be obscured.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-HC-SRGS-A-TP",
          "name": "Targeting Protocol",
          "text": "Whenever this operative is shooting, if it hasn’t moved during the activation, or if it’s a counteraction, ranged weapons on its datacard have the Lethal 5+ weapon rule. Note this operative isn’t restricted from moving after shooting."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SRGS-GR",
            "IMP-HC-SRGS-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-HC-SRGW",
      "name": "Skitarii Ranger Warrior",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SKITARII",
        "RANGER",
        "WARRIOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-HC-SRGW-GR",
          "name": "Galvanic Rifle",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Heavy (Reposition only)",
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SRGW-GB",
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
          "id": "IMP-HC-SRGW-A-TP",
          "name": "Targeting Protocol",
          "text": "Whenever this operative is shooting, if it hasn’t moved during the activation, or if it’s a counteraction, ranged weapons on its datacard have the Lethal 5+ weapon rule. Note this operative isn’t restricted from moving after shooting."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SRGW-GR",
            "IMP-HC-SRGW-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-HC-SVD",
      "name": "Skitarii Vanguard Diktat",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SKITARII",
        "VANGUARD",
        "DIKTAT"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-HC-SVD-RC",
          "name": "Radium Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVD-GB",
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
          "id": "IMP-HC-SVD-A-RS",
          "name": "Rad-Saturation",
          "text": "Whenever an enemy operative is within 2\\" of friendly HUNTER CLADE VANGUARD operatives, worsen the Hit stat of that enemy operative’s weapons by 1. This isn’t cumulative with being injured."
        },
        {
          "id": "IMP-HC-SVD-SIG",
          "name": "Signal",
          "text": "**SUPPORT**\\nSelect one other friendly HUNTER CLADE operative visible to and within 6\\" of this operative. Until the end of that operative’s next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SVD-RC",
            "IMP-HC-SVD-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-HC-SVG",
      "name": "Skitarii Vanguard Gunner",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SKITARII",
        "VANGUARD",
        "GUNNER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-HC-SVG-AR",
          "name": "Arc Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing 1",
                "Stun"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVG-PC",
          "name": "Plasma Caliver",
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
          "id": "IMP-HC-SVG-TA",
          "name": "Transuranic Arquebus",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Mobile",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/3",
              "rules": [
                "Devastating 2",
                "Heavy (Dash only)",
                "Piercing 1"
              ]
            },
            {
              "name": "Stationary",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/3",
              "rules": [
                "Devastating 3",
                "Heavy",
                "Piercing 1",
                "Severe"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVG-GB",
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
          "id": "IMP-HC-SVG-A-RS",
          "name": "Rad-Saturation",
          "text": "Whenever an enemy operative is within 2\\" of friendly HUNTER CLADE VANGUARD operatives, worsen the Hit stat of that enemy operative’s weapons by 1. This isn’t cumulative with being injured."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SVG-GB",
            "IMP-HC-SVG-AR"
          ],
          "choose": [
            [
              [
                "IMP-HC-SVG-PC"
              ],
              [
                "IMP-HC-SVG-TA"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "IMP-HC-SVS",
      "name": "Skitarii Vanguard Surveyor",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SKITARII",
        "VANGUARD",
        "SURVEYOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-HC-SVS-RC",
          "name": "Radium Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVS-GB",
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
          "id": "IMP-HC-SVS-A-RS",
          "name": "Rad-Saturation",
          "text": "Whenever an enemy operative is within 2\\" of friendly HUNTER CLADE VANGUARD operatives, worsen the Hit stat of that enemy operative’s weapons by 1. This isn’t cumulative with being injured."
        },
        {
          "id": "IMP-HC-SVS-SPT",
          "name": "Spot",
          "text": "**SUPPORT**\\nSelect one enemy operative visible to this operative. Until the end of the turning point, whenever a friendly HUNTER CLADE operative within 3\\" of this operative is shooting that enemy operative, you can use this effect. If you do:\\n\\n- That friendly operative’s ranged weapons have the Seek Light weapon rule.\\n- That enemy operative cannot be obscured.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SVS-RC",
            "IMP-HC-SVS-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-HC-SVW",
      "name": "Skitarii Vanguard Warrior",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "HUNTER CLADE",
        "ADEPTUS MECHANICUS",
        "SKITARII",
        "VANGUARD",
        "WARRIOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-HC-SVW-RC",
          "name": "Radium Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-HC-SVW-GB",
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
          "id": "IMP-HC-SVW-A-RS",
          "name": "Rad-Saturation",
          "text": "Whenever an enemy operative is within 2\\" of friendly HUNTER CLADE VANGUARD operatives, worsen the Hit stat of that enemy operative’s weapons by 1. This isn’t cumulative with being injured."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-HC-SVW-RC",
            "IMP-HC-SVW-GB"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "IMP-HC-S-AA",
      "name": "Accelerant Agents",
      "text": "During each friendly HUNTER CLADE RUSTSTALKER operative’s activation, it can perform two Fight actions, and one of them can be free.",
      "kind": "strategy"
    },
    {
      "id": "IMP-HC-S-DI",
      "name": "Debilitating Irradiation",
      "text": "Whenever an enemy operative is shooting against, fighting against or retaliating against a friendly HUNTER CLADE VANGUARD operative, if that enemy operative is under the effects of the Rad-Saturation rule\\n(see VANGUARD operatives), subtract 1 from the Normal Dmg stat of its weapons (to a minimum of 3).",
      "kind": "strategy"
    },
    {
      "id": "IMP-HC-S-NSI",
      "name": "Neurostatic Interference",
      "text": "Whenever an enemy operative within 6\\" of a friendly HUNTER CLADE INFILTRATOR operative is shooting, fighting or retaliating, your opponent cannot re-roll their attack dice.",
      "kind": "strategy"
    },
    {
      "id": "IMP-HC-S-SP",
      "name": "Scouting Protocol",
      "text": "Each friendly HUNTER CLADE RANGER operative that has a Conceal order and is more than 6\\" from enemy operatives can immediately perform a free Dash action in an order of your choice. You cannot use this ploy during the first turning point.",
      "kind": "strategy"
    },
    {
      "id": "IMP-HC-T-CE",
      "name": "Control Edict",
      "text": "Use this firefight ploy when it’s your turn to activate a friendly operative. Select one friendly HUNTER CLADE LEADER operative and one other ready friendly HUNTER CLADE operative visible to and within 3\\" of that LEADER operative;\\nactivate one of them as normal. When that first friendly operative you activate is expended, you can activate the other friendly operative before your opponent activates.\\nWhen that other operative is expended, your opponent then activates as normal. Whenever you use this ploy, you cannot select more than one HUNTER CLADE SICARIAN operative.",
      "kind": "firefight"
    },
    {
      "id": "IMP-HC-T-COR",
      "name": "Command Override",
      "text": "Use this firefight ploy when you activate a friendly HUNTER CLADE operative. Select a DOCTRINA IMPERATIVE for that operative to have instead of its current one (if any) until the Ready step of the next Strategy phase.",
      "kind": "firefight"
    },
    {
      "id": "IMP-HC-T-OI",
      "name": "Omnissiah's Imperative",
      "text": "Use this firefight ploy during a friendly HUNTER CLADE operative’s activation. Alternatively, use it when an enemy operative is shooting a friendly HUNTER CLADE operative, at the end of the Roll Attack Dice step. Until the Ready step of the next Strategy phase, that friendly operative has an additional rule determined by its current DOCTRINA IMPERATIVE as follows:\\n <uL>\\n - **Protector:** This operative's ranged weapons have the Severe weapon rule.\\n - **Conqueror:** Whenever this operative is fighting, after resolving your first attack dice during that sequence, you can immediately resolve another (before your opponent).\\n - **Bulwark: Improve this operative’s Save stat by 1. In addition, whenever an operative is shooting this operative, you can collect and roll an additional defence dice. If you use this ploy during a Shoot action, this operative’s Save stat is changed immediately (this takes precedence over the core rules).\\n - **Aggressor: You can ignore the first vertical distance of 2\\" this operative moves during one climb up.\\n - **Neutral: None.\\n\\n Note that you can use this ploy after rolling attack or defence dice for this operative, or before or after retaining or re-rolling those dice.",
      "kind": "firefight"
    },
    {
      "id": "IMP-HC-T-SCO",
      "name": "Scrap Code Overload",
      "text": "Use this firefight ploy when a friendly HUNTER CLADE INFILTRATOR operative is activated. Alternatively, use this firefight ploy when a friendly HUNTER CLADE INFILTRATOR operative, or an enemy operative within 3\\" of that friendly\\noperative, would perform the Pick Up Marker or a mission action (excluding Operate Hatch). Until the start of that friendly operative’s next activation, whenever determining control of a marker, treat the total APL stat of enemy\\noperatives that contest it as 1 lower if at least one of those enemy operatives is within 3\\" of that friendly operative. Note this isn’t a change to the APL stat, so any changes are cumulative with this, and this can change control of a marker before performing the action.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "IMP-HC-RB",
      "name": "Rad Bombardment",
      "text": "Once per battle STRATEGIC GAMBIT in any turning point after the first. Select one objective marker or your opponent’s drop zone.\\nRoll one D6 separately for each enemy operative within control range of that selected objective marker or within that drop zone, and subtract 1 if any part of that enemy operative's base is underneath Vantage terrain:\\n\\non a 4+, subtract 1 from that operative's APL stat until the end of its next activation;\\n\\non a 6, also inflict D3 damage on it (roll separately for each)."
    },
    {
      "id": "IMP-HC-RS",
      "name": "Redundancy Systems",
      "text": "Once per turning point, when a friendly HUNTER CLADE operative is activated, if it’s not within control range of enemy operatives, you can use this rule.\\nIf you do, that friendly operative regains up to D3+2 lost wounds."
    },
    {
      "id": "IMP-HC-RF",
      "name": "Refractor Field",
      "text": "Once per turning point, when an operative is shooting a friendly HUNTER CLADE operative, at the start of the Roll Defence Dice step, you can use this rule.\\nIf you do, worsen the x of the Piercing weapon rule by 1 (if any) until the end of that sequence. Note that Piercing 1 would therefore be ignored."
    },
    {
      "id": "IMP-HC-EML",
      "name": "Extremis Mind-Link",
      "text": "Once per battle, you can use the Control Edict firefight ploy for 0CP, but instead of activating the selected friendly operatives in succession, activate them at the same time.\\nComplete their activations action by action in any order."
    }
  ],
  "repeatable": [
    "GUNNER",
    "WARRIOR"
  ],
  "size": 10
}
`;export{e as default};