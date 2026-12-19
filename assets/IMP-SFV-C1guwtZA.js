var e=`{
  "schemaVersion": 1,
  "id": "IMP-SFV",
  "name": "Strike Force Variel",
  "faction": "IMP",
  "archetypes": [
    "Seek And Destroy",
    "Infiltration"
  ],
  "description": "Stoic Sternguard Sergeant Ramus is joined by Infernus Marine Haroth, Assault Intercessor Maphael, Infiltrator Belath, Intercessor Zeradim and Reiver Nahrden. This elite team is led by a mysterious lieutenant of the Chapter.",
  "composition": "A STRIKE FORCE VARIEL killteam is composed of 6 different operatives.",
  "factionRules": [],
  "options": [],
  "operatives": [
    {
      "id": "IMP-SFV-VAR",
      "name": "Lieutenant Variel",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "STRIKE FORCE VARIEL",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "LIEUTENANT VARIEL"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-SFV-VAR-MCSIBP",
          "name": "Master-Crafted Special Issue Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Default",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 8\\"",
                "Lethal 5+",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-SFV-VAR-CK",
          "name": "Combat Knife",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "HBR-vince-1-XCdv-ab-5Njs",
          "name": "Astartes",
          "text": "During this operative's activation, it can perfrom either two Shoot actions or two Fight actions. This operative can counteract regardless of its order."
        },
        {
          "id": "HBR-vince-1-XCdv-ab-PSb4",
          "name": "Headhunter",
          "text": "This operative can perform the Charge action while it has a Conceal order"
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SFV-VAR-MCSIBP",
            "IMP-SFV-VAR-CK"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SFV-RAM",
      "name": "Veteran Sergeant Ramus",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "STRIKE FORCE VARIEL",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "VETERAN SERGEANT RAMUS"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-SFV-RAM-CM",
          "name": "Combi-Melta",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Bolter",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Torrent 1\\""
              ]
            },
            {
              "name": "Melta",
              "atk": "4",
              "hit": "3+",
              "dmg": "6/3",
              "rules": [
                "Range 6\\"",
                "Devastating 4",
                "Limited 1",
                "Piercing 2"
              ]
            }
          ]
        },
        {
          "id": "IMP-SFV-RAM-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "HBR-vince-1-aG9B-ab-J9wp",
          "name": "Astartes",
          "text": "During this operative's activation, it can perfrom either two Shoot actions or two Fight actions. This operative can counteract regardless of its order."
        },
        {
          "id": "HBR-vince-1-aG9B-ab-adD4",
          "name": "Relic of the Chapter",
          "text": "Normal and Critical Dmg of 3 or more inflicts 1 less damage on this operative."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SFV-RAM-CM",
            "IMP-SFV-RAM-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SFV-BEL",
      "name": "Brother Belath",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "STRIKE FORCE VARIEL",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "BROTHER BELATH"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-SFV-BEL-MBC",
          "name": "Marksman Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "IMP-SFV-BEL-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "HBR-vince-1-xuEJ-ab-Mfa8",
          "name": "Astartes",
          "text": "During this operative's activation, it can perfrom either two Shoot actions or two Fight actions. This operative can counteract regardless of its order."
        },
        {
          "id": "HBR-vince-1-xuEJ-ab-swKS",
          "name": "Omni-Scrambler",
          "text": "**STRATEGIC GAMBIT:** Select one enemy operative visible to this operative, then roll 1D3.\\n In the following Firefight phase, that enemy operative cannot be activated or perform actions until one of the following is true:\\n - Your opponent has activated a number of enemy operatives equal to the result of the D3\\n - It's the last enemy operative to be activated"
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SFV-BEL-MBC",
            "IMP-SFV-BEL-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SFV-NAH",
      "name": "Brother Nahrden",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 12,
      "keywords": [
        "STRIKE FORCE VARIEL",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "BROTHER NAHRDEN"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-SFV-NAH-BC",
          "name": "Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "IMP-SFV-NAH-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "HBR-vince-1-nFsk-ab-RYu7",
          "name": "Astartes",
          "text": "During this operative's activation, it can perfrom either two Shoot actions or two Fight actions. This operative can counteract regardless of its order."
        },
        {
          "id": "HBR-vince-1-nFsk-ab-PvTw",
          "name": "Grav-Chute",
          "text": "Whenever this operative is dropping, ignore the vertical distance."
        },
        {
          "id": "HBR-vince-1-nFsk-ab-syMW",
          "name": "Grav-Chute Insertion",
          "text": "**STRATEGIC GAMBIT** in the first Turning Point. If this operative is wholly within your drop zone, it can immediately perform a free Reposition action. It must end that move wholly within 4\\" of your drop zone."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SFV-NAH-BC",
            "IMP-SFV-NAH-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SFV-MAP",
      "name": "Brother Maphael",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "STRIKE FORCE VARIEL",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "BROTHER MAPHAEL"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-SFV-MAP-HBP",
          "name": "Heavy Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "IMP-SFV-MAP-CS",
          "name": "Chainsword",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "HBR-vince-1-nJRK-ab-nKXF",
          "name": "Astartes",
          "text": "During this operative's activation, it can perfrom either two Shoot actions or two Fight actions. This operative can counteract regardless of its order."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SFV-MAP-HBP",
            "IMP-SFV-MAP-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SFV-ZER",
      "name": "Brother Zeradim",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "STRIKE FORCE VARIEL",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "BROTHER ZERADIM"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-SFV-ZER-BR",
          "name": "Bolt Rifle",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "IMP-SFV-ZER-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "HBR-vince-1-ruSj-ab-4TqM",
          "name": "Astartes",
          "text": "During this operative's activation, it can perfrom either two Shoot actions or two Fight actions. This operative can counteract regardless of its order."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SFV-ZER-BR",
            "IMP-SFV-ZER-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SFV-HAR",
      "name": "Brother Haroth",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "STRIKE FORCE VARIEL",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "BROTHER HAROTH"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-SFV-HAR-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "IMP-SFV-HAR-PB",
          "name": "Pyreblaster",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Standard",
              "atk": "5",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 8\\"",
                "Saturate",
                "Torrent 2\\""
              ]
            },
            {
              "name": "Deluge",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 4\\"",
                "Saturate",
                "Seek Light"
              ]
            }
          ]
        },
        {
          "id": "IMP-SFV-HAR-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "Default",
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
          "id": "HBR-vince-1-Zf2D-ab-xkR7",
          "name": "Astartes",
          "text": "During this operative's activation, it can perfrom either two Shoot actions or two Fight actions. If it's two Shoot actions and a Pyreblaster is selected for both, 1 additional AP must be spent for the second action.\\nThis operative can counteract regardless of its order."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SFV-HAR-BP",
            "IMP-SFV-HAR-PB",
            "IMP-SFV-HAR-F"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "HBR-vince-1-p-kSYr",
      "name": "Shock Assault",
      "text": "Use this firefight ploy when a friendly STRIKE FORCE VARIEL operative is performing the Fight action during an activation in which it performed the Charge action, at the start of the Resolve Attack Dice step. Until the end of that action:\\n- Its melee weapon has the Shock weapon rule\\n- The first time your strike during that sequence, inflict 1 additional damage",
      "kind": "firefight"
    },
    {
      "id": "HBR-vince-1-p-TE4R",
      "name": "Wrath Of Vengeance",
      "text": "Use this firefight ploy when a friendly STRIKE FORCE VARIEL operative is counteracting. It can perform an additional 1 AP action for free during that counteraction, but both actions must be different.",
      "kind": "firefight"
    },
    {
      "id": "HBR-vince-1-p-CqNj",
      "name": "Transhuman Physiology",
      "text": "Use this firefight ploy when an operative is shooting a friendly STRIKE FORCE VARIEL operative, in the Roll Defence Dice step. You can retain one of your normal successes as a critical success instead.",
      "kind": "firefight"
    },
    {
      "id": "HBR-vince-1-p-pufm",
      "name": "Combat Doctrine",
      "text": "Select one COMBAT DOCTRINE from those presented below. Whenever a friendly STRIKE FORCE VARIEL operative is \`x\`, its weapons have the Balanced weapon rule. \`x\` is the COMBAT DOCTRINE you selected.\\n\\n- **Devastator Doctrine:** Shooting an operative more than 6\\" from it\\n- **Tactical Doctrine:** Shooting an operative within 6\\" of it\\n- **Assault Doctring:** Fighting or retaliating",
      "kind": "strategy"
    },
    {
      "id": "HBR-vince-1-p-3cYD",
      "name": "And They Shall Know No Fear",
      "text": "You can ignore any changes to the stats of friendly STRIKE FORCE VARIEL operatives from being injured (including their weapons' stats).",
      "kind": "strategy"
    },
    {
      "id": "HBR-vince-1-p-2gWB",
      "name": "Grim Resolve",
      "text": "Whenever determining control of a marker, treat the total APL stat of friendly STRIKE FORCE VARIEL operatives that contest it as 1 higher if friendly operatives controlled that marker at the start of the Firefight phase. Note this isn't a change to the APL stat, so any changes are cumulative with this.",
      "kind": "strategy"
    },
    {
      "id": "HBR-vince-1-p-W9r7",
      "name": "Indomitus",
      "text": "Whenever an operative is shooting a friendly STRIKE FORCE VARIEL operative, if you roll two or more fails, you can discard one of them to retain another as a normal success instead.",
      "kind": "strategy"
    }
  ],
  "equipment": [],
  "size": 6
}
`;export{e as default};