var e=`{
  "schemaVersion": 1,
  "id": "IMP-BC",
  "name": "Battleclade",
  "faction": "IMP",
  "archetypes": [
    "Infiltration",
    "Recon"
  ],
  "description": "*\\"Let nothing dissuade your quest for knowledge. Let none slow your pursuit and acquisition of holy technology. Let none stand between you and the procurement of that which is rightfully the machine god’s due.\\"*\\n- Thusdorius Knoch, Invictus Acquisitor",
  "composition": "A BATTLECLADE KillTeam is composed of:\\n\\n- 1 BATTLECLADE TECHNOARCHEOLOGIST\\n- 1 BATTLECLADE SERVITOR UNDERSEER\\n- 8 BATTLECLADE operatives selected from the following list:\\n  - AUTO-PROXY SERVITOR\\n  - BREACHER SERVITOR\\n  - COMBAT SERVITOR with one of the following options:\\n    - Servo-claw; incendine igniter\\n    - Servo-claw; meltagun\\n    - Servo-claw; phosphor blaster\\n  - GUN SERVITOR with heavy arc rifle and augmetic claw\\n  - GUN SERVITOR with heavy bolter and augmetic claw\\n  - TECHNOMEDIC SERVITOR\\n\\nOther than COMBAT SERVITOR operatives, your kill team can only include each operative on this list once.\\nYour kill team can only include up to one COMBAT SERVITOR operative with meltagun, and it can only include up to three COMBAT SERVITOR operatives with incendine igniter.",
  "factionRules": [
    {
      "id": "IMP-BC-TA-A-NSN",
      "name": "Noospheric Network",
      "text": "Once during each friendly BATTLECLADE SERVITOR operative’s activation, before or after it performs an action, you can spend 1AP to TRANSFER POWER.\\n\\nAfter that activation, you can NETWORK COUNTERACT with one other friendly BATTLECLADE SERVITOR operative before your opponent activates.\\nWhenever you NETWORK COUNTERACT with a friendly operative, first select its order. It can then perform a 1AP action for free, but cannot move more than 2\\" during that action.\\nOnce it’s done so, your opponent then activates as normal.\\nAn operative cannot TRANSFER POWER or NETWORK COUNTERACT if it has an APL stat of less than 2 (e.g. if the stat has been changed to less than 2 by a rule).\\nNETWORK COUNTERACT is a counteraction, but the operative doesn’t need to be expended with an Engage order to do it.\\nThat means if they’re ready when they NETWORK COUNTERACT, they can still be activated as normal later in the turning point.\\n\\nAn operative that does NETWORK COUNTERACT cannot do so again, or counteract, during the same turning point."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "IMP-BC-TA",
      "name": "Battleclade Technoarcheologist",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 9,
      "keywords": [
        "BATTLECLADE",
        "IMPERIUM",
        "ADEPTUS MECHANICUS",
        "TECH-PRIEST",
        "LEADER",
        "TECHNOARCHEOLOGIST"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-BC-TA-EP",
          "name": "Eradication Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/2",
              "rules": [
                "Range 8\\"",
                "1\\" Devastating 3",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-BC-TA-SAC",
          "name": "Servo-Arc Claw",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Severe",
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-BC-TA-OS",
          "name": "Omniscanner",
          "text": "Select one enemy operative visible to or within 8\\" of this operative to gain one of your Omniscanner tokens. Whenever a friendly BATTLECLADE operative is shooting against, fighting against or retaliating against an enemy operative that has one of your Omniscanner tokens, that friendly operative’s weapons have the Ceaseless weapon rule.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-BC-TA-A-SODA",
          "name": "Seeker of Divine Arcana",
          "text": "STRATEGIC GAMBIT. You can immediately change this operative’s order and/or it can immediately perform a free Omniscanner, Fall Back, Place Marker, Pick Up Marker, Reposition or mission action.\\nIf it’s the Fall Back or Reposition action and this operative isn’t carrying a marker, it must end that move either within your drop zone (if this isn’t possible, then as close as possible to it), or with an objective marker or one of your mission markers within its control range."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-BC-TA-EP",
            "IMP-BC-TA-SAC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-BC-APS",
      "name": "Battleclade Auto-proxy Servitor",
      "move": "5\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "BATTLECLADE",
        "IMPERIUM",
        "ADEPTUS MECHANICUS",
        "AUTO-PROXY",
        "SERVITOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-BC-APS-TG",
          "name": "Taser Goad",
          "type": "melee",
          "default": true,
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
          "id": "IMP-BC-APS-A-AE",
          "name": "Achillan Eye",
          "text": "Whenever a friendly BATTLECLADE operative is shooting an enemy operative visible to this operative, that friendly operative’s ranged weapons have the Saturate weapon rule. This rule has no effect if this operative is within control range of an enemy operative."
        },
        {
          "id": "IMP-BC-APS-GOTO",
          "name": "Gaze Of The Omnissiah",
          "text": "Select one enemy operative visible to this operative. Until the end of the turning point, whenever a friendly BATTLECLADE operative is shooting that enemy operative, you can use this effect. If you do:\\n\\n- That friendly operative’s ranged weapons have the Seek Light weapon rule.\\n- That enemy operative cannot be obscured.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-BC-APS-TG"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-BC-BBS",
      "name": "Battleclade Breacher Servitor",
      "move": "5\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "BATTLECLADE",
        "IMPERIUM",
        "ADEPTUS MECHANICUS",
        "BREACHER",
        "SERVITOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-BC-BBS-LC",
          "name": "Lascutter",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Close Range",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Range 2\\"",
                "Lethal 5+",
                "Piercing 2"
              ]
            },
            {
              "name": "Short Range",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Range 6\\"",
                "Lethal 5+"
              ]
            }
          ]
        },
        {
          "id": "IMP-BC-BBS-HPLC",
          "name": "Hydraulic Pincer & Lascutter",
          "type": "melee",
          "default": true,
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
        }
      ],
      "abilities": [
        {
          "id": "IMP-BC-BBS-BR",
          "name": "Breach",
          "text": "Place one of your Breach markers within this operative’s control range as close as possible to a terrain feature within control range of it. Whenever an operative is within 1\\" of that marker, it treats parts of that terrain feature that are no more than 1\\" thick as Accessible terrain.\\n\\nThis operative cannot perform this action while within control range of an enemy operative, or if a terrain feature isn’t within its control range.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-BC-BBS-LC",
            "IMP-BC-BBS-HPLC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-BC-BCS",
      "name": "Battleclade Combat Servitor",
      "move": "5\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "BATTLECLADE",
        "IMPERIUM",
        "ADEPTUS MECHANICUS",
        "COMBAT",
        "SERVITOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-BC-BCS-II",
          "name": "Incendine Igniter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/4",
              "rules": [
                "Range 6\\"",
                "Saturate",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-BC-BCS-MG",
          "name": "Meltagun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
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
          "id": "IMP-BC-BCS-PB",
          "name": "Phosphor Blaster",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Severe",
                "Blast 1\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-BC-BCS-SC",
          "name": "Servo-Claw",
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
      "abilities": [],
      "loadouts": [
        {
          "fixed": [
            "IMP-BC-BCS-SC",
            "IMP-BC-BCS-II"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-BC-BCS-SC",
            "IMP-BC-BCS-MG"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-BC-BCS-SC",
            "IMP-BC-BCS-PB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-BC-BGS",
      "name": "Battleclade Gun Servitor",
      "move": "5\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 11,
      "keywords": [
        "BATTLECLADE",
        "IMPERIUM",
        "ADEPTUS MECHANICUS",
        "GUN",
        "SERVITOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-BC-BGS-HAR",
          "name": "Heavy Arc Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "4+",
              "dmg": "4/6",
              "rules": [
                "Heavy (Dash only)",
                "Piercing 1",
                "Stun"
              ]
            }
          ]
        },
        {
          "id": "IMP-BC-BGS-HB",
          "name": "Heavy Bolter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Heavy (Dash only)",
                "Piercing Crits 1"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Heavy (Dash only)",
                "Piercing Crits 1",
                "Torrent 1\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-BC-BGS-AC",
          "name": "Augmetic Claw",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Brutal"
              ]
            }
          ]
        }
      ],
      "abilities": [],
      "loadouts": [
        {
          "fixed": [
            "IMP-BC-BGS-HAR",
            "IMP-BC-BGS-AC"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-BC-BGS-HB",
            "IMP-BC-BGS-AC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-BC-BSU",
      "name": "Battleclade Servitor Underseer",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 9,
      "keywords": [
        "BATTLECLADE",
        "IMPERIUM",
        "ADEPTUS MECHANICUS",
        "TECH-PRIEST",
        "SERVITOR UNDERSEER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-BC-BSU-MCRP",
          "name": "Master-Crafted Radium Pistol",
          "type": "ranged",
          "default": true,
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
          "id": "IMP-BC-BSU-DS",
          "name": "Dataspikes",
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
          "id": "IMP-BC-BSU-DCA",
          "name": "Datacoronal Accumulator",
          "text": "**SUPPORT**. Determine the friendly BATTLECLADE operatives within 6\\" of this operative and/or a friendly BATTLECLADE AUTO-PROXY operative, then roll one D3.\\nIf the result is equal to or less than the number of objective markers those friendly operatives contest, you gain 1CP.\\nFor the purposes of the Comms Device universal equipment, the operative the distance is being determined from must control your Comms Device marker to add 3\\" to its distance requirement for this rule.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-BC-BSU-NOR",
          "name": "Network Override",
          "text": "SUPPORT. Select one friendly BATTLECLADE SERVITOR operative within 6\\" of either this operative or a friendly BATTLECLADE AUTO-PROXY operative to immediately NETWORK COUNTERACT (you don’t have to TRANSFER POWER to do so) or perform a free Dash action.\\n Continue this operative’s activation after doing so.\\n\\n This operative can perform this action twice during its activation, but cannot perform this action while within control range of an enemy operative. For the purposes of the Comms Device universal equipment, the operative the distance is being determined from must control that marker.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-BC-BSU-MCRP",
            "IMP-BC-BSU-DS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-BC-BTS",
      "name": "Battleclade Technomedic Servitor",
      "move": "5\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "BATTLECLADE",
        "IMPERIUM",
        "ADEPTUS MECHANICUS",
        "MEDIC",
        "TECHNOMEDIC",
        "SERVITOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-BC-BTS-SCC",
          "name": "Servo-Chirurgic Claw",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-BC-BTS-ER",
          "name": "Expedient Repair",
          "text": "Select one friendly BATTLECLADE operative within this operative’s control range to regain up to D3+3 lost wounds. It cannot be an operative that the Mechanosuture Array rule was used on during this turning point.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-BC-BTS-A-MSA",
          "name": "Mechanosuture Array",
          "text": "Once per turning point, when another friendly BATTLECLADE operative would be incapacitated while visible to and within 3\\" of this operative, you can use this rule, providing neither this nor that operative is within control range of an enemy operative. If you do, that friendly operative isn’t incapacitated, has 1 wound remaining and cannot be incapacitated for the remainder of the action.\\nAfter that action, that friendly operative can immediately perform a free Dash action, but must end that move within this operative’s control range.\\nIf this rule was used during that friendly operative’s activation, that activation ends. You cannot use this rule if this operative is incapacitated, or if it’s a Shoot action and this operative would be a primary or secondary target."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-BC-BTS-SCC"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "IMP-BC-S-DOR",
      "name": "Duty Of Reclamation",
      "text": "Once per action, you can use the Command Re-roll firefight ploy for 0CP if the attack or defence dice was rolled for a friendly BATTLECLADE operative that contests an objective marker or one of your mission markers.",
      "kind": "strategy"
    },
    {
      "id": "IMP-BC-S-IOTIS",
      "name": "Incantation Of The Iron Soul",
      "text": "Whenever an attack dice inflicts damage of 3 or more on a friendly BATTLECLADE operative, roll one D6: on a 4+, subtract 1 from that inflicted damage.",
      "kind": "strategy"
    },
    {
      "id": "IMP-BC-S-NSP",
      "name": "Noospheric Possession",
      "text": "SUPPORT. Whenever a friendly BATTLECLADE SERVITOR operative is within 6\\" of a friendly BATTLECLADE AUTO-PROXY or BATTLECLADE SERVITOR UNDERSEER operative, that friendly SERVITOR operative’s weapons have the Accurate 1 weapon rule.\\n\\nFor the purposes of this SUPPORT rule and the Comms Device equipment, the AUTO-PROXY or SERVITOR UNDERSEER operative must control your Comms Device marker to add 3\\" to its distance requirement for this rule.",
      "kind": "strategy"
    },
    {
      "id": "IMP-BC-S-PA",
      "name": "Prioritised Acquisition",
      "text": "Select one objective marker or one of your mission markers.\\n\\n- Whenever determining control of that marker, treat the total APL stat of friendly BATTLECLADE operatives that contest it as 1 higher if at least one friendly BATTLECLADE operative contests that marker. Note this isn’t a change to the APL stat, so any changes are cumulative with this.\\n- Whenever a friendly BATTLECLADE operative is within 3\\" of that marker, add 1 to the Atk stat of its melee weapons (to a maximum of 4).",
      "kind": "strategy"
    },
    {
      "id": "IMP-BC-T-AFS",
      "name": "Auto-ferric Supplication",
      "text": "Use this firefight ploy when an operative is shooting a friendly BATTLECLADE TECH-PRIEST operative, at the start of the Roll Attack Dice step. Until the end of the sequence, ignore the Piercing weapon rule.",
      "kind": "firefight"
    },
    {
      "id": "IMP-BC-T-RA",
      "name": "Remote Access",
      "text": "Use this firefight ploy during a friendly BATTLECLADE TECH-PRIEST operative’s activation. Once during that activation, you can use one of the following rules:\\n\\n- That operative doesn’t require a marker to be within its control range to perform a mission action that usually requires this (this takes precedence over that action’s conditions).\\nInstead, the marker must be within 4\\" of it and no enemy operatives can contest that marker. However, you can ignore enemy operatives within control range of other friendly BATTLECLADE operatives when determining this.\\n- That operative doesn’t require a hatchway’s access point to be within its control range to perform an Operate Hatch action. Instead, that access point must be within 4\\" of it.",
      "kind": "firefight"
    },
    {
      "id": "IMP-BC-T-SE",
      "name": "System Exorcism",
      "text": "Use this firefight ploy when you would activate a friendly BATTLECLADE operative. Remove one rules effect or stat change your opponent has applied to it (e.g. Poison token, -1APL, cannot be activated or perform actions, etc), then activate it. This ploy cannot allow it to regain lost wounds, ignore the effects of being injured, or remove mission pack rules.",
      "kind": "firefight"
    },
    {
      "id": "IMP-BC-T-SS",
      "name": "Servile Surrogacy",
      "text": "Use this firefight ploy when a friendly BATTLECLADE TECH-PRIEST operative is selected as the valid target of a Shoot action or to fight against during the Fight action.\\nSelect one friendly BATTLECLADE SERVITOR operative visible to and within 3\\" of that first friendly operative to become the valid target or to be fought against (as appropriate) instead (even if it wouldn’t normally be valid for this).\\nIf it’s the Fight action, treat that SERVITOR operative as being within the fighting operative’s control range for the duration of that action.\\nIf it’s the Shoot action, that SERVITOR operative is only in cover or obscured if the original target was.\\n\\nThis ploy has no effect if it’s the Shoot action and the ranged weapon has the Blast or Torrent weapon rule.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "IMP-BC-CG",
      "name": "Covert Guises",
      "text": "After revealing this equipment option, roll one D3. As a STRATEGIC GAMBIT in the first turning point, a number of friendly BATTLECLADE operatives equal to the result that are wholly within your drop zone can immediately perform a free Reposition action, but must end that move wholly within 3\\" of your drop zone.\\nYour TECHNOARCHEOLOGIST operative cannot perform more than one Reposition action in the Strategy phase of the first turning point (i.e. as a result of the Seeker of Divine Arcana rule as well)."
    },
    {
      "id": "IMP-BC-EC",
      "name": "Electromantic Capacitors",
      "text": "Friendly BATTLECLADE operatives’ melee weapons have the Shock weapon rule. Whenever a friendly BATTLECLADE operative is retaliating, its melee weapons also have the Severe weapon rule."
    },
    {
      "id": "IMP-BC-CA",
      "name": "Concealed Apparatus",
      "text": "Once per battle, one COMBAT SERVITOR or GUN SERVITOR operative can use another weapon option on its datacard it didn’t select for the battle."
    },
    {
      "id": "IMP-BC-NCRC",
      "name": "Neurocyclic Reserve Cells",
      "text": "Once per turning point, whenever you TRANSFER POWER, you can use this rule. If you do, you can TRANSFER POWER for 0 AP (this takes precedence over the normal Noospheric Network rules)."
    }
  ],
  "repeatable": [
    "COMBAT SERVITOR"
  ],
  "size": 10
}
`;export{e as default};