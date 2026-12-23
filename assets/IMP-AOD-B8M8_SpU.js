var e=`{
  "schemaVersion": 1,
  "id": "IMP-AOD",
  "name": "Angels Of Death",
  "faction": "IMP",
  "archetypes": [
    "Security",
    "Seek And Destroy"
  ],
  "description": "Genetically modified transhuman warriors, Space Marines are amongst Humanity’s most elite fighting forces.\\nAngels of Death kill teams are composed of elite specialists trained in myriad forms of combat, who are capable of overcoming almost any foe.",
  "composition": "An ANGELS OF DEATH KillTeam is composed of:\\n\\n - 1 ANGEL OF DEATH operative selected from the following list:\\n   - ASSAULT INTERCESSOR SERGEANT with one option from each of the following:\\n     - Hand flamer or heavy bolt pistol\\n     - Chainsword, power fist, power weapon or thunder hammer\\n     - Or the following option:\\n       - Plasma pistol; chainsword\\n   - INTERCESSOR SERGEANT with one option  from each of the following:\\n     - Auto bolt rifle, bolt rifle or stalker bolt rifle\\n     - Chainsword, fists, power fist, power weapon or thunder hammer\\n   - SPACE MARINE CAPTAIN\\n - 5 ANGEL OF DEATH operatives selected from the following list:\\n   - ASSAULT INTERCESSOR GRENADIER\\n   - ASSAULT INTERCESSOR WARRIOR\\n   - ELIMINATOR SNIPER\\n   - HEAVY INTERCESSOR GUNNER\\n   - INTERCESSOR GUNNER with auxiliary grenade launcher and one of the following options:\\n     - Auto bolt rifle; fists\\n     - Bolt rifle; fists\\n     - Stalker bolt rifle; fists\\n   - INTERCESSOR WARRIOR with one of the following options:\\n     - Auto bolt rifle; fists\\n     - Bolt rifle; fists\\n     - Stalker bolt rifle; fists\\n\\n Other than WARRIOR operatives, your kill team can only include each operative on this list once.\\n\\n Some ANGEL OF DEATH rules refer to a 'bolt weapon'. This is a ranged weapon that includes 'bolt' in its name, e.g. stalker bolt rifle, heavy bolt pistol, etc.\\n\\n ---\\n\\n **Chapter Tactics:**\\n When selecting your kill team, select a primary and secondary CHAPTER TACTIC for friendly ANGEL OF DEATH operatives to gain for the battle. Multiple instances of the same CHAPTER TACTIC are not cumulative.",
  "factionRules": [
    {
      "id": "IMP-AOD-CPT-A-AS",
      "name": "Astartes",
      "text": "During each friendly ANGEL OF DEATH operative's activation, it can perform either two Shoot actions or two Fight actions.\\nIf it's two Shoot actions, a bolt weapon must be selected for at least one of them, and if it's a bolt sniper rifle or heavy bolter, 1 additional AP must be spent for the second action if both actions are using that weapon.\\n\\nEach friendly ANGEL OF DEATH operative can counteract regardless of its order."
    }
  ],
  "options": [
    {
      "id": "IMP-AOD-CPT-CT-AGG",
      "name": "[CT] Aggressive",
      "text": "*When selecting your kill team, select a primary and secondary CHAPTER TACTIC for friendly ANGEL OF DEATH operatives to gain for the battle. Multiple instances of the same CHAPTER TACTIC are not cumulative.*\\nThis operative’s melee weapons have the Rending weapon rule.\\n\\n**Rending:** If you retain any critical hits, retain 1 normal hit as a critical hit instead."
    },
    {
      "id": "IMP-AOD-CPT-CT-DUE",
      "name": "[CT] Dueller",
      "text": "*When selecting your kill team, select a primary and secondary CHAPTER TACTIC for friendly ANGEL OF DEATH operatives to gain for the battle. Multiple instances of the same CHAPTER TACTIC are not cumulative.*\\n\\nWhenever this operative is fighting or retaliating, each of your normal successes can block one unresolved critical success (unless the enemy operative’s weapon has the Brutal weapon rule)."
    },
    {
      "id": "IMP-AOD-CPT-CT-HRD",
      "name": "[CT] Hardy",
      "text": "*When selecting your kill team, select a primary and secondary CHAPTER TACTIC for friendly ANGEL OF DEATH operatives to gain for the battle. Multiple instances of the same CHAPTER TACTIC are not cumulative.*\\nWhenever an operative is shooting this operative, defence dice results of 5+ are critical successes.\\nWhenever this operative is retaliating, the first time an attack dice inflicts Normal Dmg of 3 or more on this operative during that sequence, that dice inflicts 1 less damage on it."
    },
    {
      "id": "IMP-AOD-CPT-CT-MOB",
      "name": "[CT] Mobile",
      "text": "*When selecting your kill team, select a primary and secondary CHAPTER TACTIC for friendly ANGEL OF DEATH operatives to gain for the battle. Multiple instances of the same CHAPTER TACTIC are not cumulative.*\\n\\n- This operative can perform the Fall Back action for 1 less AP.\\n- This operative can perform the Charge action while within control range of an enemy operative, and can leave that operative's control range to do so (but then normal requirements for that move apply)."
    },
    {
      "id": "IMP-AOD-CPT-CT-RES",
      "name": "[CT] Resolute",
      "text": "*When selecting your kill team, select a primary and secondary CHAPTER TACTIC for friendly ANGEL OF DEATH operatives to gain for the battle. Multiple instances of the same CHAPTER TACTIC are not cumulative.*\\n\\n You can ignore any changes to this operative's APL stat and it is not affected by enemy operatives' Shock weapon rule."
    },
    {
      "id": "IMP-AOD-CPT-CT-SHRP",
      "name": "[CT] Sharpshooter",
      "text": "*When selecting your kill team, select a primary and secondary CHAPTER TACTIC for friendly ANGEL OF DEATH operatives to gain for the battle. Multiple instances of the same CHAPTER TACTIC are not cumulative.*\\nWhenever this operative is shooting during an activation in which it has not performed the Charge, Fall Back or Reposition action, its bolt weapons have the Accurate 1 and Severe weapon rules."
    },
    {
      "id": "IMP-AOD-CPT-CT-SS",
      "name": "[CT] Siege Specialist",
      "text": "*When selecting your kill team, select a primary and secondary CHAPTER TACTIC for friendly ANGEL OF DEATH operatives to gain for the battle. Multiple instances of the same CHAPTER TACTIC are not cumulative.*\\nThis operative's ranged weapons have the Saturate weapon rule.\\nWhenever this operative is fighting or retaliating, enemy operatives cannot assist."
    },
    {
      "id": "IMP-AOD-CPT-CT-ST",
      "name": "[CT] Stealthy",
      "text": "*When selecting your kill team, select a primary and secondary CHAPTER TACTIC for friendly ANGEL OF DEATH operatives to gain for the battle. Multiple instances of the same CHAPTER TACTIC are not cumulative.*\\n\\nWhenever an operative is shooting this operative, if you can retain any cover saves, you can retain one additional cover save, or you can retain one cover save as a critical success.\\nThis is not cumulative with improved cover saves from Vantage terrain."
    }
  ],
  "operatives": [
    {
      "id": "IMP-AOD-CPT",
      "name": "Space Marine Captain",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "ANGEL OF DEATH",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "LEADER",
        "SPACE MARINE CAPTAIN"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "IMP-AOD-CPT-PP",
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
          "id": "IMP-AOD-CPT-PF",
          "name": "Power Fist",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "5/7",
              "rules": [
                "Brutal"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-AOD-CPT-A-HL",
          "name": "Heroic Leader",
          "text": "Once per turning point, you can do one of the following:\\n- Use a firefight ploy for 0CP if this is the specified ANGEL OF DEATH operative (excluding Command Re-roll).\\n- Use the Combat Doctrine strategy ploy when you activate a friendly ANGEL OF DEATH operative if this operative is in the killzone and isn’t within control range of enemy operatives (pay its CP cost as normal). Note that you cannot do so if you’ve already used that ploy during this turning point.\\n- Use the Adjust Doctrine firefight ploy for 0CP if this operative is in the killzone and isn’t within control range of enemy operatives."
        },
        {
          "id": "IMP-AOD-CPT-A-IH",
          "name": "Iron Halo",
          "text": "Once per battle, when an attack die inflicts Normal Damage on this operative, you can ignore that inflicted damage."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-AOD-CPT-PP",
            "IMP-AOD-CPT-PF"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-AOD-ASGT",
      "name": "Assault Intercessor Sergeant",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "ANGEL OF DEATH",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "LEADER",
        "ASSAULT INTERCESSOR",
        "SERGEANT"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-AOD-ASGT-HFL",
          "name": "Hand Flamer",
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
                "Saturate",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-ASGT-HBP",
          "name": "Heavy Bolt Pistol",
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
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-ASGT-PP",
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
                "Hot",
                "Lethal 5+",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-ASGT-CS",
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
          "id": "IMP-AOD-ASGT-PF",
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
          "id": "IMP-AOD-ASGT-PW",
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
        },
        {
          "id": "IMP-AOD-ASGT-TH",
          "name": "Thunder Hammer",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "4+",
              "dmg": "5/6",
              "rules": [
                "Shock",
                "Stun"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-AOD-ASGT-A-CVET",
          "name": "Chapter Veteran",
          "text": "At the end of the Select Operatives step, if this operative is selected for deployment, select one additional CHAPTER TACTIC for it to have for the battle.\\nUnlike primary and secondary CHAPTER TACTICS, you don't have to select the same one for each battle in a campaign or tournament."
        },
        {
          "id": "IMP-AOD-ASGT-A-DW",
          "name": "Doctrine Warfare",
          "text": "You can do each of the following once per battle:\\n\\n- Whenever you would use the Combat Doctrine strategy ploy and then select Assault, if this operative is in the killzone, it costs you 0CP.\\n- Whenever you would use the Combat Doctrine strategy ploy and then select Tactical, if this operative is in the killzone, it costs you 0CP."
        }
      ],
      "loadouts": [
        {
          "fixed": [],
          "choose": [
            [
              [
                "IMP-AOD-ASGT-HFL"
              ],
              [
                "IMP-AOD-ASGT-HBP"
              ]
            ],
            [
              [
                "IMP-AOD-ASGT-CS"
              ],
              [
                "IMP-AOD-ASGT-PF"
              ],
              [
                "IMP-AOD-ASGT-PW"
              ],
              [
                "IMP-AOD-ASGT-TH"
              ]
            ]
          ]
        },
        {
          "fixed": [
            "IMP-AOD-ASGT-PP",
            "IMP-AOD-ASGT-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-AOD-ISGT",
      "name": "Intercessor Sergeant",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "ANGEL OF DEATH",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "LEADER",
        "INTERCESSOR",
        "SERGEANT"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-AOD-ISGT-ABR",
          "name": "Auto Bolt Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-ISGT-BR",
          "name": "Bolt Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-ISGT-SBR",
          "name": "Stalker Bolt Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Heavy",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Heavy (Dash only)",
                "Lethal 5+",
                "Piercing Crits 1"
              ]
            },
            {
              "name": "Mobile",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        },
        {
          "id": "IMP-AOD-ISGT-CS",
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
          "id": "IMP-AOD-ISGT-F",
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
        },
        {
          "id": "IMP-AOD-ISGT-PF",
          "name": "Power Fist",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "5/7",
              "rules": [
                "Brutal"
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-ISGT-PW",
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
          "id": "IMP-AOD-ISGT-TH",
          "name": "Thunder Hammer",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "5/6",
              "rules": [
                "Shock",
                "Stun"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-AOD-ISGT-A-CVET",
          "name": "Chapter Veteran",
          "text": "At the end of the Select Operatives step, if this operative is selected for deployment, select one additional CHAPTER TACTIC for it to have for the battle.\\nUnlike primary and secondary CHAPTER TACTICS, you don't have to select the same one for each battle in a campaign or tournament."
        },
        {
          "id": "IMP-AOD-ISGT-A-DW",
          "name": "Doctrine Warfare",
          "text": "You can do each of the following once per battle:\\n\\n- Whenever you would use the Combat Doctrine strategy ploy and then select Devastator, if this operative is in the killzone, it costs you 0CP.\\n- Whenever you would use the Combat Doctrine strategy ploy and then select Tactical, if this operative is in the killzone, it costs you 0CP."
        }
      ],
      "loadouts": [
        {
          "fixed": [],
          "choose": [
            [
              [
                "IMP-AOD-ISGT-ABR"
              ],
              [
                "IMP-AOD-ISGT-BR"
              ],
              [
                "IMP-AOD-ISGT-SBR"
              ]
            ],
            [
              [
                "IMP-AOD-ISGT-CS"
              ],
              [
                "IMP-AOD-ISGT-F"
              ],
              [
                "IMP-AOD-ISGT-PF"
              ],
              [
                "IMP-AOD-ISGT-PW"
              ],
              [
                "IMP-AOD-ISGT-TH"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "IMP-AOD-SNP",
      "name": "Eliminator Sniper",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "ANGEL OF DEATH",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "ELIMINATOR",
        "SNIPER"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "IMP-AOD-SNP-BP",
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
          "id": "IMP-AOD-SNP-BSR",
          "name": "Bolt Sniper Rifle",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Executioner",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/4",
              "rules": [
                "Heavy (Dash only)",
                "Saturate",
                "Seek Light",
                "Silent"
              ]
            },
            {
              "name": "Hyperfrag",
              "atk": "4",
              "hit": "2+",
              "dmg": "2/4",
              "rules": [
                "Blast 1\\"",
                "Heavy (Dash only)",
                "Silent"
              ]
            },
            {
              "name": "Mortis",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Devastating 3",
                "Heavy (Dash only)",
                "Piercing 1",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-SNP-F",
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
          "id": "IMP-AOD-SNP-A-CC",
          "name": "Camo Cloak",
          "text": "Whenever an operative is shooting this operative, ignore the Saturate weapon rule.\\nThis operative has the Stealthy CHAPTER TACTIC. If you selected that CHAPTER TACTIC, you can do both of its options (i.e. retain two cover saves – one normal and one critical success)."
        },
        {
          "id": "IMP-AOD-SNP-OPT",
          "name": "Optics",
          "text": "Until the start of this operative's next activation, whenever it is shooting, enemy operatives cannot be obscured.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-AOD-SNP-A-ST",
          "name": "Stealthy",
          "text": "Whenever an operative is shooting this operative, if you can retain any cover saves, you can retain one additional cover save, or you can retain one cover save as a critical success.\\nThis is not cumulative with improved cover saves from Vantage terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-AOD-SNP-BP",
            "IMP-AOD-SNP-BSR",
            "IMP-AOD-SNP-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-AOD-GRN",
      "name": "Assault Intercessor Grenadier",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "ANGEL OF DEATH",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "ASSAULT INTERCESSOR",
        "GRENADIER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-AOD-GRN-HBP",
          "name": "Heavy Bolt Pistol",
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
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-GRN-CS",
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
          "id": "IMP-AOD-GRN-A-GRN",
          "name": "Grenadier",
          "text": "This operative can use frag and krak grenades (see universal equipment).\\nDoing so does not count towards any limited uses you have (i.e. if you also select those grenades from equipment for other operatives).\\nWhenever it is doing so, improve the Hit stat of that weapon by 1."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-AOD-GRN-HBP",
            "IMP-AOD-GRN-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-AOD-AWAR",
      "name": "Assault Intercessor Warrior",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "ANGEL OF DEATH",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "ASSAULT INTERCESSOR",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-AOD-AWAR-HBP",
          "name": "Heavy Bolt Pistol",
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
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-AWAR-CS",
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
      "abilities": [],
      "loadouts": [
        {
          "fixed": [
            "IMP-AOD-AWAR-HBP",
            "IMP-AOD-AWAR-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-AOD-HGNR",
      "name": "Heavy Intercessor Gunner",
      "move": "5\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 18,
      "keywords": [
        "ANGEL OF DEATH",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "HEAVY INTERCESSOR",
        "GUNNER"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "IMP-AOD-HGNR-BP",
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
          "id": "IMP-AOD-HGNR-HB",
          "name": "Heavy Bolter",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing Crits 1"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Piercing Crits 1",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-HGNR-F",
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
            "IMP-AOD-HGNR-BP",
            "IMP-AOD-HGNR-HB",
            "IMP-AOD-HGNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-AOD-GNR",
      "name": "Intercessor Gunner",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "ANGEL OF DEATH",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INTERCESSOR",
        "GUNNER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-AOD-GNR-ABR",
          "name": "Auto Bolt Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-GNR-GL",
          "name": "Auxiliary Grenade Launcher",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Frag",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/4",
              "rules": [
                "Blast 2\\""
              ]
            },
            {
              "name": "Krak",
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
          "id": "IMP-AOD-GNR-BR",
          "name": "Bolt Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-GNR-SBR",
          "name": "Stalker Bolt Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Heavy",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Heavy (Dash only)",
                "Lethal 5+",
                "Piercing Crits 1"
              ]
            },
            {
              "name": "Mobile",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        },
        {
          "id": "IMP-AOD-GNR-F",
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
            "IMP-AOD-GNR-GL",
            "IMP-AOD-GNR-ABR",
            "IMP-AOD-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-AOD-GNR-GL",
            "IMP-AOD-GNR-BR",
            "IMP-AOD-GNR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-AOD-GNR-GL",
            "IMP-AOD-GNR-SBR",
            "IMP-AOD-GNR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-AOD-WAR",
      "name": "Intercessor Warrior",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "ANGEL OF DEATH",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "INTERCESSOR",
        "WARRIOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-AOD-WAR-ABR",
          "name": "Auto Bolt Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-WAR-BR",
          "name": "Bolt Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-AOD-WAR-SBR",
          "name": "Stalker Bolt Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Heavy",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Heavy (Dash only)",
                "Lethal 5+",
                "Piercing Crits 1"
              ]
            },
            {
              "name": "Mobile",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": []
            }
          ]
        },
        {
          "id": "IMP-AOD-WAR-F",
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
            "IMP-AOD-WAR-ABR",
            "IMP-AOD-WAR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-AOD-WAR-BR",
            "IMP-AOD-WAR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-AOD-WAR-SBR",
            "IMP-AOD-WAR-F"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "IMP-AOD-S-ADT",
      "name": "Adaptive Tactics",
      "text": "Change your secondary CHAPTER TACTIC. Note this ploy only lasts until the end of the turning point, at which point your original secondary CHAPTER TACTIC returns.",
      "kind": "strategy"
    },
    {
      "id": "IMP-AOD-S-ATSKNF",
      "name": "And They Shall Know No Fear",
      "text": "You can ignore any changes to the stats of friendly ANGEL OF DEATH operatives from being injured.",
      "kind": "strategy"
    },
    {
      "id": "IMP-AOD-S-CD",
      "name": "Combat Doctrine",
      "text": "Select one COMBAT DOCTRINE from those presented below. Whenever a friendly ANGEL OF DEATH operative is x, its weapons have the Balanced weapon rule. X is the COMBAT DOCTRINE you selected.\\n\\n- **Devastator Doctrine:** Shooting an operative more than 6\\" from it.\\n- **Tactical Doctrine:** Shooting an operative within 6\\" of it.\\n- **Assault Doctrine:** Fighting or retaliating.\\n\\n**Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "IMP-AOD-S-IND",
      "name": "Indomitus",
      "text": "Whenever an operative is shooting a friendly ANGEL OF DEATH operative, if you roll two or more fails, you can discard one of them to retain another as a normal success instead.",
      "kind": "strategy"
    },
    {
      "id": "IMP-AOD-T-ADJT",
      "name": "Adjust Doctrine",
      "text": "Use this firefight ploy during a friendly ANGEL OF DEATH operative's activation, before or after it performs an action. If you have used the Combat Doctrine strategy ploy during this turning point, change the COMBAT DOCTRINE you selected.",
      "kind": "firefight"
    },
    {
      "id": "IMP-AOD-T-SA",
      "name": "Shock Assault",
      "text": "Use this firefight ploy when a friendly ANGEL OF DEATH operative is performing the Fight action during an activation in which it has performed the Charge action, at the start of the Resolve Attack Dice step.\\nUntil the end of that action:\\n\\n- Its melee weapon has the Shock weapon rule.\\n- The first time you strike during that sequence, inflict 1 additional damage (to a maximum of 7).\\n\\n**Shock:** The first time you strike with a critical success in each sequence, also discard one of your opponent's unresolved normal successes (or a critical success if there are none).",
      "kind": "firefight"
    },
    {
      "id": "IMP-AOD-T-TP",
      "name": "Transhuman Physiology",
      "text": "Use this firefight ploy when an operative is shooting a friendly ANGEL OF DEATH operative, in the Roll Defence Dice step.\\nYou can retain one of your normal successes as a critical success instead.",
      "kind": "firefight"
    },
    {
      "id": "IMP-AOD-T-WOV",
      "name": "Wrath Of Vengeance",
      "text": "Use this firefight ploy when a friendly ANGEL OF DEATH operative is counteracting. It can perform an additional 1AP action for free during that counteraction, but both actions must be different.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "IMP-AOD-CR",
      "name": "Chapter Reliquaries",
      "text": "You can use the Wrath of Vengeance firefight ploy for 0CP if the specified friendly operative has an Engage order."
    },
    {
      "id": "IMP-AOD-PS",
      "name": "Purity Seals",
      "text": "Once per turning point, when a friendly ANGEL OF DEATH operative is shooting, fighting or retaliating, if you roll two or more fails, you can discard one of them to retain another as a normal success instead."
    },
    {
      "id": "IMP-AOD-TS",
      "name": "Tilting Shields",
      "text": "Once per turning point, when a friendly ANGEL OF DEATH operative is fighting or retaliating, after your opponent rolls their attack dice, but before re-rolls, you can use this rule.\\n If you do, your opponent cannot retain attack dice results of less than 6 as critical successes during that sequence (e.g. as a result of the Lethal, Rending or Severe weapon rules)."
    },
    {
      "id": "IMP-AOD-AUS",
      "name": "Auspex",
      "text": "Once per turning point, when a friendly ANGEL OF DEATH operative performs the Shoot action and you’re selecting a valid target, you can use this rule.\\nIf you do, until the end of the activation (or counteraction), enemy operatives within 8\\" of it cannot be obscured."
    }
  ],
  "repeatable": [
    "WARRIOR"
  ],
  "size": 6
}
`;export{e as default};