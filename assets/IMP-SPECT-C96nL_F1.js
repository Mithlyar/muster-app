var e=`{
  "schemaVersion": 1,
  "id": "IMP-SPECT",
  "name": "Spectre Squad",
  "faction": "IMP",
  "archetypes": [
    "Infiltration",
    "Recon"
  ],
  "description": "Spectre Squads wield many of the same weapons borne by rank-and-file Imperial Guardsmen, building on their familiarity with the robust wargear to achieve impressive results. Coupled with their array of highly experienced veteran specialists, this allows Spectre Squads to defeat enemy kill teams that, at first glance, seem far more elite.",
  "composition": "A SPECTRE SQUAD killteam is composed of:\\n- 1 SPECTRE SQUAD VETERAN SERGEANT\\n- 1 SPECTRE SQUAD VOX-RELAY BEACON\\n- 9 SPECTRE SQUAD operatives selected from the following list:\\n\\t- FIELD MEDICAE*\\n\\t- GRENADIER*\\n\\t- GUIDE*\\n\\t- GUNNER with one of the following options:\\n\\t\\t- Meltagun; fists\\n\\t\\t- Plasma gun; fists\\n- HEAVY GUNNER\\n- LOADER\\n- SHARPSHOOTER\\n- STUB-GUNNER\\n- TROOPER*\\n- VOX-OPERATOR*\\n\\nOther than TROOPER operatives, your kill team can only include each operative on this list once.\\n\\n*With one of the following options:\\n- Lasrifle; gun butt\\n- Lascarbine; gun butt",
  "factionRules": [
    {
      "id": "IMP-SPECT-SGT-CC",
      "name": "Camo Cloak",
      "text": "Whenever an operative is shooting a friendly SPECTRE SQUAD operative (excluding VOX-RELAY BEACON), if you can retain any cover saves, you can retain one additional cover save,\\nor you can retain one cover save as a critical success instead. This isn’t cumulative with improved cover saves from Vantage terrain."
    },
    {
      "id": "IMP-SPECT-SGT-EFC",
      "name": "Elite Fieldcraft",
      "text": "In the Ready step of each Strategy phase, you gain 1 Fieldcraft point, or 2 if a friendly SPECTRE SQUAD VOX-OPERATOR operative is in the killzone and isn’t within control range of enemy operatives.\\nAt the end of each turning point, discard your Fieldcraft points. After an enemy operative that has an Engage order performs an action during its activation, you can spend 1 of your Fieldcraft points to interrupt that activation.\\nIf you do, a ready friendly SPECTRE SQUAD operative that isn’t within control range of any other enemy operatives can perform a free Shoot (excluding Guard), Dash or Reposition action.\\n\\nYou cannot interrupt each enemy operative’s activation more than once per activation (including Guard), and each friendly operative cannot perform more than one free action per turning point as a result of this rule.\\n\\nIf it’s the Shoot action, you can change that friendly operative’s order to perform this action. You cannot select any other enemy operative as a valid target during that action.\\nBeing within that enemy operative’s control range (but no others) doesn’t prevent that friendly operative from performing that action, in which case follow the rules for a point-blank shot from the Guard action (see Kill Team Core Book).\\n\\nIf it’s the Reposition action, that friendly operative cannot perform that action again during the turning point.\\n\\nIf it’s the Dash or Reposition action, that friendly operative cannot end this move closer to that enemy operative or your opponent’s drop zone (unless it ends that move wholly within your drop zone).\\n\\nIn a killzone that uses the close quarters rules (e.g. Killzone: Tomb World), ignore Wall terrain when determining closer and you cannot teleport."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "IMP-SPECT-SGT",
      "name": "Veteran Sergeant",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 9,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "LEADER",
        "VETERAN SERGEANT"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-SGT-SLC",
          "name": "Scoped Lascarbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Rending",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-SGT-BA",
          "name": "Bionic Arm",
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
          "id": "IMP-SPECT-SGT-IM",
          "name": "Issue Mission",
          "text": "Select one expended friendly SPECTRE SQUAD operative (excluding VOX-RELAY BEACON) visible to this operative that hasn’t interrupted an enemy operative’s activation with the Elite Fieldcraft faction rule this turning point.\\nUntil the end of the turning point, that friendly operative can do so even though it’s expended (taking precedence over the normal rules). However, if it does, it cannot counteract during the turning point, or perform the Reposition action if it’s already done so this turning point.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 0
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-SGT-SLC",
            "IMP-SPECT-SGT-BA"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-MED",
      "name": "Field Medicae",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "FIELD MEDICAE"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-MED-LC",
          "name": "Lascarbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-MED-LR",
          "name": "Lasrifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Heavy (Reposition only)",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-MED-GB",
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
          "id": "IMP-SPECT-MED-MED",
          "name": "Medic!",
          "text": "The first time during each turning point that another friendly SPECTRE SQUAD operative (excluding VOX-RELAY BEACON) would be incapacitated while visible to and within 3\\" of this operative,\\nyou can use this rule, providing neither this nor that operative is within control range of an enemy operative.\\nIf you do, that friendly operative isn’t incapacitated, has 1 wound remaining and cannot be incapacitated for the remainder of the action.\\nAfter that action, that friendly operative can immediately perform a free Dash action, but must end that move within this operative’s control range.\\nSubtract 1 from this and that operative’s APL stats until the end of their next activations respectively, and if this rule was used during that friendly operative’s activation, that activation ends.\\nYou cannot use this rule if this operative is incapacitated, or if it’s a Shoot action and this operative would be a primary or secondary target."
        },
        {
          "id": "IMP-SPECT-MED-MDK",
          "name": "Medikit",
          "text": "Select one friendly SPECTRE SQUAD operative (excluding VOX-RELAY BEACON) within this operative’s control range to regain up to 2D3 lost wounds. It cannot be an operative that the Medic! rule was used on during this turning point.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 0
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-MED-LR",
            "IMP-SPECT-MED-GB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SPECT-MED-LC",
            "IMP-SPECT-MED-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-GRN",
      "name": "Grenadier",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "GRENADIER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-GRN-LC",
          "name": "Lascarbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-GRN-LR",
          "name": "Lasrifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Heavy (Reposition only)",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-GRN-GB",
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
          "id": "IMP-SPECT-GRN-GRN",
          "name": "Grenadier",
          "text": "This operative can use frag, krak, and smoke grenades (see universal equipment). Doing so doesn’t count towards any limited uses you have (i.e. if you also select those grenades from equipment for other operatives).\\nWhenever this operative is using a frag or krak grenade, improve the Hit stat of that weapon by 1."
        },
        {
          "id": "IMP-SPECT-GRN-MM",
          "name": "Melta Mine",
          "text": "This operative is carrying your Melta Mine marker. It can perform the Pick Up Marker action on that marker, and whenever it performs the Place Marker action on that marker, it can immediately perform a free Dash action.\\nThat marker cannot be placed within an enemy operative’s control range (if this operative is incapacitated while carrying that marker and that marker cannot be placed, it’s removed with this operative)."
        },
        {
          "id": "IMP-SPECT-GRN-PM",
          "name": "Proximity Mine",
          "text": "The first time your Melta Mine marker is within another operative’s control range, remove that marker and inflict 2D6+3 damage on that operative; if it isn’t incapacitated, end its action (if any), even if that action’s effects aren’t fulfilled.\\nIf it cannot be placed, move it the minimum amount to do so. Note that this operative is ignored for these effects (i.e. it cannot set it off or take damage from that marker)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-GRN-LR",
            "IMP-SPECT-GRN-GB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SPECT-GRN-LC",
            "IMP-SPECT-GRN-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-GDE",
      "name": "Guide",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "GUIDE"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-GDE-LC",
          "name": "Lascarbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-GDE-LR",
          "name": "Lasrifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Heavy (Reposition only)",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-GDE-GB",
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
          "id": "IMP-SPECT-GDE-PKZ",
          "name": "Prepared Killzone",
          "text": "You can select one additional equipment option, but it must be an Ammo Cache or an equipment terrain feature (see universal equipment)."
        },
        {
          "id": "IMP-SPECT-GDE-ST",
          "name": "Scout Terrain",
          "text": "Terrain features within your territory or within 3\\" of this operative are scouted for friendly SPECTRE SQUAD operatives. Once in each of their activations, friendly SPECTRE SQUAD operatives can do one of the following:\\n\\n- Ignore the first vertical distance of 2\\" it moves during one climb up if the terrain feature is scouted for friendly SPECTRE SQUAD operatives.\\n- Perform the Operate Hatch action for 1 less AP if the access point is scouted for friendly SPECTRE SQUAD operatives."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-GDE-LR",
            "IMP-SPECT-GDE-GB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SPECT-GDE-LC",
            "IMP-SPECT-GDE-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-GNR",
      "name": "Gunner",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "GUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-GNR-MG",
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
          "id": "IMP-SPECT-GNR-PG",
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
                "Hot",
                "Lethal 5+",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-GNR-GB",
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
      "abilities": []
    },
    {
      "id": "IMP-SPECT-HGNR",
      "name": "Heavy Gunner",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "HEAVY GUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-HGNR-LP",
          "name": "Laspistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-HGNR-ML",
          "name": "Missile Launcher",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Frag",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Blast 2\\"",
                "Heavy"
              ]
            },
            {
              "name": "Krak",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/7",
              "rules": [
                "Heavy",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-HGNR-F",
          "name": "Fists",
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
          "id": "IMP-SPECT-HGNR-WT",
          "name": "Weapons Team",
          "text": "Whenever this operative is activated, if a friendly LOADER operative is within its control range, all profiles of its missile launcher have the Heavy (Dash only) weapon rule instead of the Heavy weapon rule until the end of that activation."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-HGNR-LP",
            "IMP-SPECT-HGNR-ML",
            "IMP-SPECT-HGNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-LDR",
      "name": "Loader",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "LOADER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-LDR-LP",
          "name": "Laspistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-LDR-F",
          "name": "Fists",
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
          "id": "IMP-SPECT-LDR-LW",
          "name": "Load Weapon",
          "text": "Select one friendly SPECTRE SQUAD operative within this operative’s control range and not within 3\\" of enemy operatives. That friendly operative can immediately perform a free Shoot action (excluding Guard), and you can change its order to do so.\\n\\nThis operative cannot perform this action while within control range of an enemy operative, while counteracting, or during an activation in which it performed the Charge, Dash or Shoot action (or vice versa).",
          "ap": 1
        },
        {
          "id": "IMP-SPECT-LDR-WA",
          "name": "Weapon Assist",
          "text": "Whenever another friendly SPECTRE SQUAD operative within control range of this operative is shooting, you can re-roll one of your attack dice."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-LDR-LP",
            "IMP-SPECT-LDR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-SS",
      "name": "Sharpshooter",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "SHARPSHOOTER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-SS-LL",
          "name": "Long-Las",
          "type": "ranged",
          "default": true,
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
          "id": "IMP-SPECT-SS-GB",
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
          "id": "IMP-SPECT-SS-CP",
          "name": "*Concealed Position",
          "text": "This operative can only use this weapon the first time it’s performing the Shoot action during the battle."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-SS-LL",
            "IMP-SPECT-SS-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-STUB",
      "name": "Stub-Gunner",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "STUB-GUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-STUB-AS",
          "name": "Auto-Stubber",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Heavy (Dash only)"
              ]
            },
            {
              "name": "Suppressive",
              "atk": "5",
              "hit": "5+",
              "dmg": "0/0",
              "rules": [
                "Heavy",
                "Lethal 5+",
                "Seek Light",
                "Stun",
                "Torrent 1\\""
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Heavy (Dash only)",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-STUB-F",
          "name": "Fists",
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
          "id": "IMP-SPECT-STUB-SF",
          "name": "*Suppressive Fire",
          "text": "Whenever an enemy operative is visible to and within 3\\" of this operative, if this operative has an Engage order and isn’t within control range of any other enemy operatives, subtract 1 from the Atk stat of that enemy operative’s weapons (to a minimum of 1).\\nThis rule has no effect if this operative performed the Charge action during this turning point."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-STUB-AS",
            "IMP-SPECT-STUB-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-TRP",
      "name": "Trooper",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "TROOPER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-TRP-LC",
          "name": "Lascarbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-TRP-LR",
          "name": "Lasrifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Heavy (Reposition only)",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-TRP-GB",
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
          "id": "IMP-SPECT-TRP-CH",
          "name": "Cool-Headed",
          "text": "Once per turning point, one friendly SPECTRE SQUAD operative with this rule can interrupt an enemy operative’s activation with the Elite Fieldcraft faction rule for 0 Fieldcraft points (taking precedence over the normal rules)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-TRP-LR",
            "IMP-SPECT-TRP-GB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SPECT-TRP-LC",
            "IMP-SPECT-TRP-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-VOX",
      "name": "Vox-Operator",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "VOX-OPERATOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SPECT-VOX-LC",
          "name": "Lascarbine",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-VOX-LR",
          "name": "Lasrifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/3",
              "rules": [
                "Heavy (Reposition only)",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-SPECT-VOX-GB",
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
          "id": "IMP-SPECT-VOX-SIG",
          "name": "Signal",
          "text": "**SUPPORT** Select one other friendly SPECTRE SQUAD operative (excluding VOX-RELAY BEACON) visible to this operative. Until the end of that operative’s next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SPECT-VOX-LR",
            "IMP-SPECT-VOX-GB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SPECT-VOX-LC",
            "IMP-SPECT-VOX-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SPECT-BCN",
      "name": "Vox-Relay Beacon",
      "move": "0\\"",
      "apl": 1,
      "save": "5+",
      "wounds": 3,
      "keywords": [
        "SPECTRE SQUAD",
        "IMPERIUM",
        "ASTRA MILITARUM",
        "VOX-RELAY BEACON"
      ],
      "base": 25,
      "weapons": [],
      "abilities": [
        {
          "id": "IMP-SPECT-BCN-EX",
          "name": "Expendable",
          "text": "This operative cannot perform any actions other than Signal. It cannot counteract, retaliate or assist in a fight.\\n\\nThis operative cannot contest markers or areas of the killzone, and is ignored for your opponent’s kill/elimination op (when it’s incapacitated, and when determining your starting number of operatives).\\nIt’s also ignored for victory conditions and scoring VPs if either require operatives to ‘escape’, ‘survive’ or be incapacitated by enemy operatives (if it escapes/survives/is incapacitated, determining how many operatives must escape/survive/be incapacitated, etc.).\\n\\nOperatives can move through this operative. Your opponent can ignore this operative’s control range at any time.\\nWhenever a friendly SPECTRE SQUAD operative is performing the Shoot action and you’re selecting a valid target, you can ignore this operative’s control range.\\nNote that control range wouldn’t be mutual when ignored."
        },
        {
          "id": "IMP-SPECT-BCN-PD",
          "name": "Pre-Deploy",
          "text": "In the Set Up Operatives step, this operative can be set up outside of your drop zone. It must be set up in a location it can be placed, wholly within your territory and more than 2\\" from markers and equipment terrain features."
        },
        {
          "id": "IMP-SPECT-BCN-SIG",
          "name": "Signal",
          "text": "Select one other friendly SPECTRE SQUAD operative within 6\\" of this operative. Until the end of that operative’s next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "IMP-SPECT-DIS",
      "name": "Disappear",
      "text": "One friendly SPECTRE SQUAD operative can immediately perform a free Reposition action.\\nIt cannot end that move closer to enemy operatives or your opponent’s drop zone (unless it ends that move wholly within your drop zone) and it cannot perform that action again during the turning point.\\nIn a killzone that uses the close quarters rules (e.g. Killzone: Tomb World), ignore Wall terrain when determining closer.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SPECT-HE",
      "name": "Hidden Engagement",
      "text": "Whenever a friendly SPECTRE SQUAD operative is shooting, if it’s in cover from the target’s perspective, that friendly operative’s weapons have the Balanced weapon rule.\\nNote that your opponent still determines the targeting lines for this (i.e. they decide which point of their operative’s base targeting lines are drawn from).",
      "kind": "strategy"
    },
    {
      "id": "IMP-SPECT-AV",
      "name": "Ambushing Volley",
      "text": "Whenever a friendly SPECTRE SQUAD operative is activated, if it’s more than 3\\" from enemy operatives and isn’t a valid target for enemy operatives before determining its order, its ranged weapons (excluding the suppressive profile of an autostubber) have the Devastating 1 weapon rule until the end of that activation.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SPECT-PAT",
      "name": "Patience",
      "text": "In the Firefight phase of this turning point, you can do one of the following:\\n\\n- When it’s your turn to activate a friendly operative, you can skip that activation. You cannot do this until after your opponent’s first activation.\\n- When a friendly SPECTRE SQUAD operative performs the Shoot or Fight action during its activation, if it’s the last friendly operative to be activated during this turning point, its weapons have the Relentless weapon rule for that action.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SPECT-DOD",
      "name": "Dodge",
      "text": "Use this firefight ploy during a friendly SPECTRE SQUAD operative’s activation, before or after it performs an action. During that activation, that operative can perform the Fall Back action for 1 less AP.",
      "kind": "firefight"
    },
    {
      "id": "IMP-SPECT-SK",
      "name": "Silent Killers",
      "text": "Use this firefight ploy during a friendly SPECTRE SQUAD operative’s activation before or after it performs an action, if it has a Conceal order and isn’t a valid target for enemy operatives.\\nUntil the end of that activation, it can perform the Charge action while it has a Conceal order, and the first time it strikes you can inflict 3 additional damage, but cannot resolve any other successes during that sequence.",
      "kind": "firefight"
    },
    {
      "id": "IMP-SPECT-SR",
      "name": "Sharp Reactions",
      "text": "Use this firefight ploy after an enemy operative that has a Conceal order performs an action during its activation, if it’s within 8\\" of a friendly SPECTRE SQUAD operative.\\nYou can use the Elite Fieldcraft faction rule to interrupt that activation with that friendly SPECTRE SQUAD operative regardless of that enemy operative’s order (taking precedence over the normal rules)",
      "kind": "firefight"
    },
    {
      "id": "IMP-SPECT-PD",
      "name": "Prepared Defence",
      "text": "Use this firefight ploy when a friendly SPECTRE SQUAD operative that has a Conceal order or is ready is retaliating. You can do one of the following:\\n\\n- At the start of the Resolve Attack Dice step, you can resolve one of your successes before the normal order. If you do, that success must be used to block.\\n- When you block, that block can be allocated to block two unresolved successes (instead of one).\\n\\nYou cannot use this ploy during an activation in which you’ve interrupted with the Elite Fieldcraft faction rule.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "IMP-SPECT-SO",
      "name": "Sniper Overwatch",
      "text": "Once per turning point, a friendly SPECTRE SQUAD operative can use the following ranged weapon:\\n\\n|**NAME**|**ATK**|**HIT**|**DMG**|\\n|---|---|---|---|\\n|Sniper overwatch|4|3+|3/3|\\n|**WR**|\\n|Devastating 2, Heavy (Dash only), Saturate, Silent|"
    },
    {
      "id": "IMP-SPECT-VID",
      "name": "Vid-Feed Triangulation",
      "text": "Once per turning point, when a friendly SPECTRE SQUAD operative is performing the Shoot action and you’re selecting a valid target, you can use this rule. If you do, that target cannot be obscured if either of the following are true:\\n\\n- It’s also a valid target for another friendly SPECTRE SQUAD operative.\\n- It’s within 6\\" of a friendly VOX-RELAY BEACON operative."
    },
    {
      "id": "IMP-SPECT-SSF",
      "name": "Starshell Flare",
      "text": "**STRATEGIC GAMBIT** One friendly SPECTRE SQUAD operative can immediately perform a free Stun Grenade action (see universal equipment). Performing this action using this rule doesn’t count towards its action limits (i.e. if you also select that grenade from equipment).\\nWhen an enemy operative’s APL stat is changed as a result of this STRATEGIC GAMBIT, you cannot use it for the rest of the battle."
    },
    {
      "id": "IMP-SPECT-AC",
      "name": "Advanced Camouflage",
      "text": "Friendly SPECTRE SQUAD operatives (excluding VOX-RELAY BEACON) can perform the following unique action:\\n\\n**Advanced Camouflage (1 AP):**\\n\\nUntil the start of this operative’s next activation, while it has a Conceal order and is in cover, it cannot be selected as a valid target, taking precedence over all other rules (e.g. Seek, Vantage terrain) except being within 2\\".\\n\\nThis operative cannot perform this action while visible to and within 3\\" of an enemy operative."
    }
  ],
  "repeatable": [
    "TROOPER"
  ],
  "size": 11
}
`;export{e as default};