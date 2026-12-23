var e=`{
  "schemaVersion": 1,
  "id": "IMP-SCT",
  "name": "Scout Squad",
  "faction": "IMP",
  "archetypes": [
    "Infiltration",
    "Recon"
  ],
  "description": "Scouts are the new recruits of a Space Marine chapter who have advanced far enough in the early stages of their training and biological transformation to take part in battle with the rest of the Chapter.\\n\\nMore lightly armed and armoured than full Battle brothers, their role is to range ahead of the main Space Marine force, preparing the way for the main advance by infiltrating enemy lines, sabotaging and gathering intelligence — causing as much chaos and disruption as possible.",
  "composition": "A SCOUT SQUAD killteam is composed of:\\n\\n- 1 SCOUT SQUAD Sergeant operative with one of the following options:\\n  - Astartes shotgun, fists\\n  - Boltgun, fists\\n  - Bolt Pistol, Chainsword\\n- 8 SCOUT SQUAD operatives selected from the following list:\\n  - Heavy Gunner with Fists, Bolt Pistol and Heavy Bolter\\n  - Heavy Gunner with Fists, Bolt Pistol and Missile Launcher\\n  - Hunter\\n  - Sniper\\n  - Tracker\\n  - Warrior with one of the following options:\\n    - Astartes Shotgun, fists\\n    - Boltgun, Fists\\n    - Bolt Pistol, Combat Blade\\n\\nOther than Warrior operatives, your Killteam can only include each operative once.",
  "factionRules": [
    {
      "id": "IMP-SCT-SGT-A-AST",
      "name": "Astartes",
      "text": "During this operative's activation, it can perform either 2 shoot actions or 2 fight actions.\\nIf it is 2 shoot actions, an Astartes Shotgun, Bolt Pistol, or Boltgun must be selected for at least one of them.\\nThis operative can counteract regardless of its order."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "IMP-SCT-SGT",
      "name": "Scout Sergeant",
      "move": "6\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 11,
      "keywords": [
        "SCOUT SQUAD",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "LEADER",
        "SERGEANT"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SCT-SGT-ASG",
          "name": "Astartes Shotgun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/4",
              "rules": [
                "Range 6\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-SCT-SGT-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": false,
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
          "id": "IMP-SCT-SGT-BG",
          "name": "Boltgun",
          "type": "ranged",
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
          "id": "IMP-SCT-SGT-CS",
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
          "id": "IMP-SCT-SGT-F",
          "name": "Fists",
          "type": "melee",
          "default": false,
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
          "id": "IMP-SCT-SGT-A-FS",
          "name": "Forward Scouting",
          "text": "At the end of the Set Up Operatives step, you can select and resolve up to six Forward Scouting options.\\n Each option has a number in brackets which is the maximum number of times you can select and resolve it for the battle.\\n For example, your five selections could be Reposition (2), Trip Alarm (1), Booby Trap (1) and Diversion (1).\\n If both players have this rule, alternate resolving selection by selection, starting with the player that has initiative.\\n\\n **BOOBY TRAP (1):**\\n\\n Place one of your Booby Trap markers more than 6\\" from your opponent's drop zone and more than 2\\" from other markers, access points, and Accessible terrain.\\n The first time your Booby Trap marker is within an enemy operative's control range, remove that marker and inflict 2D3 damage on that operative.\\n If it is not incapacitated, end its action (if any), even if that action's effects are not fulfilled.\\n If it cannot be placed, move it the minimum amount to do so.\\n\\n **DESIGNATE TARGET (1):**\\n\\n Select one enemy operative to gain one of your Target tokens.\\n Whenever a friendly SCOUT SQUAD operative is shooting against, fighting against, or retaliating against an enemy operative that has one of your Target tokens, you can re-roll once of your attack dice.\\n\\n **DEVISE PLAN (1):**\\n\\n You gain 1CP.\\n\\n **DIVERSION (1):**\\n\\n Once per battle STRATEGIC GAMBIT. Select one enemy operative within 6\\" of a killzone edge.\\n Until the end of that operative's next activation, subtract 1 from its APL stat.\\n\\n **REDEPLOY (1):**\\n\\n Change the set up of one third of your operatives (Rounding up).\\n\\n **REPOSITION (2):**\\n\\n Perform a free reposition action with one friendly operative that is wholly within your drop zone.\\n It must end that move wholly within 3\\" of your drop zone.\\n\\n **SPY (1):**\\n\\n APPROVED OPS ONLY. Your opponent must reveal their selected tac op.\\n\\n **TRIP ALARM (2):**\\n\\n Place one of your Trip Alarm markers more than 6\\" from your opponent's drop zone.\\n During the first and second turning point, whenever a friendly Scout Squad operative is shooting an enemy that is within 2\\" of that marker, its range weapons have the Seek Weapon rule.\\n In the ready step of the third Strategy phase, remove that marker.\\n\\n **TACTICAL MANOEUVRE (1):**\\n\\n Twice per battle STRATEGIC GAMBIT. Select one friendly operative. Until the end of that operative’s next activation, add 1 to its APL stat."
        },
        {
          "id": "IMP-SCT-SGT-A-GAE",
          "name": "Guidance And Experience",
          "text": "Once during each of this operative's activations, you can select one other friendly SCOUT SQUAD operative in the killzone.\\n Until the end of that operative's next activation, add 1 to its APL stat."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SCT-SGT-ASG",
            "IMP-SCT-SGT-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SCT-SGT-BG",
            "IMP-SCT-SGT-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SCT-SGT-BP",
            "IMP-SCT-SGT-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SCT-HGNR",
      "name": "Scout Heavy Gunner",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 10,
      "keywords": [
        "SCOUT SQUAD",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "HEAVY GUNNER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SCT-HGNR-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": false,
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
          "id": "IMP-SCT-HGNR-HB",
          "name": "Heavy Bolter",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Heavy (Dash only)",
                "Piercing Crits 1"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "3+",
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
          "id": "IMP-SCT-HGNR-ML",
          "name": "Missile Launcher",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Frag",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Heavy (Dash only)",
                "Blast 2\\""
              ]
            },
            {
              "name": "Krak",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/7",
              "rules": [
                "Heavy (Dash only)",
                "Piercing 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-SCT-HGNR-F",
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
          "id": "IMP-SCT-HGNR-HWB",
          "name": "Heavy Weapon Bipod",
          "text": "Whenever this operative is shooting with a weapon from its datacard, if it hasn’t moved during the activation, or if it’s a counteraction,\\nthat weapon has the Ceaseless weapon rule; if the weapon already has that weapon rule (i.e. from the Ambush strategy ploy),\\nit has the Relentless weapon rule instead. Note that this operative isn’t restricted from moving after shooting."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SCT-HGNR-F",
            "IMP-SCT-HGNR-BP",
            "IMP-SCT-HGNR-HB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SCT-HGNR-F",
            "IMP-SCT-HGNR-BP",
            "IMP-SCT-HGNR-ML"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SCT-HNT",
      "name": "Scout Hunter",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 10,
      "keywords": [
        "SCOUT SQUAD",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "HUNTER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SCT-HNT-BP",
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
          "id": "IMP-SCT-HNT-CB",
          "name": "Combat Blade",
          "type": "melee",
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
        }
      ],
      "abilities": [
        {
          "id": "IMP-SCT-HNT-A-GA",
          "name": "Grapnel Assault",
          "text": "Whenever this operative performs the Charge action during its activation, if it climbs, drops, jumps, or its base moves underneath Vantage terrain during that action, its melee weapons have the Lethal 3+ weapon rule until the end of that activation."
        },
        {
          "id": "IMP-SCT-HNT-A-GL",
          "name": "Grapnel Launcher",
          "text": "Whenever this operative is climbing up, you can treat the vertical distance as 2\\" (regardless of how far the operative moves vertically)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SCT-HNT-BP",
            "IMP-SCT-HNT-CB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SCT-SNP",
      "name": "Scout Sniper",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 10,
      "keywords": [
        "SCOUT SQUAD",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "SNIPER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SCT-SNP-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": false,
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
          "id": "IMP-SCT-SNP-SNP",
          "name": "Sniper Rifle",
          "type": "ranged",
          "default": false,
          "profiles": [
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
                "Heavy (Dash only)",
                "Devastating 3",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "IMP-SCT-SNP-F",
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
          "id": "IMP-SCT-SNP-A-CAM",
          "name": "Camo Cloak",
          "text": "Whenever an operative is shooting this operative:\\n\\n- Ignore the Saturate weapon rule.\\n- If you can retain any cover saves, you can retain one additional cover save, or you can retain one cover save as a critical success instead. This is not cumulative with improved cover saves from vantage terrain."
        },
        {
          "id": "IMP-SCT-SNP-OPT",
          "name": "Optics",
          "text": "Until the start of this operative's next activation, whenever it is shooting, enemy operatives cannot be obscured.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SCT-SNP-BP",
            "IMP-SCT-SNP-SNP",
            "IMP-SCT-SNP-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SCT-TRK",
      "name": "Scout Tracker",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 10,
      "keywords": [
        "SCOUT SQUAD",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "TRACKER"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SCT-TRK-BG",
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
          "id": "IMP-SCT-TRK-F",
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
          "id": "IMP-SCT-TRK-AS",
          "name": "Auspex Scan",
          "text": "Until the start of this operative's next activation or until it is Incapacitated (whichever comes first),\\nwhenever a friendly SCOUT SQUAD operative is shooting an enemy operative within 8\\" of this operative,\\nthat enemy operative cannot be obscured.\\nIf that friendly operative is a SNIPER that is currently benefitting from the effects of its Optics action, its ranged weapons also have the Seek Light weapon rule.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-SCT-TRK-TE",
          "name": "Track Enemy",
          "text": "Select one enemy operative within 8\\" of this operative. Until the end of the turning point, whenever a friendly SCOUT SQUAD operative is shooting that enemy operative, its ranged weapons have the Seek Light rule.\\n\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SCT-TRK-BG",
            "IMP-SCT-TRK-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SCT-WAR",
      "name": "Scout Warrior",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 10,
      "keywords": [
        "SCOUT SQUAD",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "WARRIOR"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "IMP-SCT-WAR-ASG",
          "name": "Astartes Shotgun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/4",
              "rules": [
                "Range 6\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-SCT-WAR-BP",
          "name": "Bolt Pistol",
          "type": "ranged",
          "default": false,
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
          "id": "IMP-SCT-WAR-BG",
          "name": "Boltgun",
          "type": "ranged",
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
          "id": "IMP-SCT-WAR-CB",
          "name": "Combat Blade",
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
          "id": "IMP-SCT-WAR-F",
          "name": "Fists",
          "type": "melee",
          "default": false,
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
          "id": "IMP-SCT-WAR-A-AE",
          "name": "Adaptive Equipment",
          "text": "You can do one of each of the following once per turning point.\\n\\n- One friendly SCOUT SQUAD WARRIOR can perform the Smoke Grenade action.\\n- One friendly SCOUT SQUAD WARRIOR can perform the Stun Grenade action.\\n\\nThe rules for these actions are found in universal equipment. Performing these actions using this rule does not count towards their action limits (i.e, if you select those grenades from equipment)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SCT-WAR-ASG",
            "IMP-SCT-WAR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SCT-WAR-BG",
            "IMP-SCT-WAR-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SCT-WAR-BP",
            "IMP-SCT-WAR-CB"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "IMP-SCT-S-ADT",
      "name": "Adaptable Training",
      "text": "You can change the order of up to D3 friendly SCOUT SQUAD operatives that are more than 4\\" from enemy operatives.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SCT-S-GA",
      "name": "Ambush",
      "text": "Whenever a friendly SCOUT SQUAD operative is shooting or fighting during its activation, if its order was changed from Conceal to Engage at the start of that activation, or it was not visible to enemy operatives at the start of that activation:\\n\\n- Its weapons have the Balanced weapon rule.\\n- If the target is expended, its weapons have the Ceaseless weapon rule instead.\\n\\n**Ceaseless:** Can re-roll any or all results of one value (e.g. all results of 2)\\n**Balanced:** Can re-roll one Attack die.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SCT-S-GE",
      "name": "Guerilla Engagement",
      "text": "Whenever an enemy operative is shooting a friendly SCOUT SQUAD operative, if that friendly operative is in cover and more than 6\\" from enemy operatives it is visible to, you can re- roll one of your defence dice.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SCT-S-SR",
      "name": "Stealth Relocation",
      "text": "Up to D3 friendly SCOUT SQUAD operatives that have a Conceal order and are more than 4\\" from enemy operatives can immediately perform a free Dash action. You cannot use this ploy during the first turning point.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SCT-T-AT",
      "name": "Astartes Training",
      "text": "Use this firefight ploy during a friendly SCOUT SQUAD operative’s activation. Until the end of that activation, that operative can do one of the following:\\n- Perform two Fight actions.\\n- Perform two Shoot actions if an Astartes shotgun, bolt pistol or boltgun is selected for at least one of them.\\n- Perform two Shoot actions with a heavy bolter, missile launcher or sniper rifle, but 1 additional AP must be spent for the second action.",
      "kind": "firefight"
    },
    {
      "id": "IMP-SCT-T-CP",
      "name": "Covert Position",
      "text": "Use this firefight ploy during a friendly SCOUT SQUAD operative's activation.\\n Until the start of its next activation, while that operative has a Conceal order and is in cover, it cannot be selected as a valid target, taking precedence over all other rules (e.g. Seek, Vantage terrain) except being within 2\\".",
      "kind": "firefight"
    },
    {
      "id": "IMP-SCT-T-EA",
      "name": "Emboldened Aspirant",
      "text": "Use this firefight ploy when a friendly SCOUT SQUAD operative performs the Fight or Shoot action.\\n If it is the first friendly operative to perform either of those actions during this turning point, or if the enemy operative in that action (Primary target, if relevant) has a higher Wounds stat than that friendly Scout Squad operative, you can retain one of your normal successes as a critical success instead.",
      "kind": "firefight"
    },
    {
      "id": "IMP-SCT-T-RP",
      "name": "Raw Physiology",
      "text": "Use this firefight ploy during a friendly SCOUT SQUAD operative's activation.\\n Until the start of its next activation, add 1\\" to its Move stat and you can ignore any changes to that operative's stats from being injured (including its weapons' stats).",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "IMP-SCT-CC",
      "name": "Camo Cloak",
      "text": "Whenever an operative is shooting a friendly SCOUT SQUAD operative (excluding SNIPER), if you can retain any cover saves, you can retain one additional cover save.\\n\\n This is not cumulative with improved cover saves from vantage terrain."
    },
    {
      "id": "IMP-SCT-CBAK",
      "name": "Combat Blades",
      "text": "Friendly SCOUT SQUAD operatives have the following melee weapon. Note that some operatives already have this weapon but with better stats; in that instance, use the better version.\\n\\n|**Name**|**ATK**|**HIT**|**DMG**|\\n|---|---|---|---|\\n|Combat Blade|3|3+|4/5|"
    },
    {
      "id": "IMP-SCT-TVL",
      "name": "Tactical Vox-Link",
      "text": "Once per turning point, you can use the Astartes Training or Emboldened Aspirant firefight ploy for 0CP if a friendly SERGEANT operative is in the killzone."
    },
    {
      "id": "IMP-SCT-TO",
      "name": "Targeting Oculars",
      "text": "Up to twice per turning point, when a friendly SCOUT SQUAD operative is performing the Shoot action and you are selecting a valid target, you can use this rule. If you do, until the end of that action, its ranged weapons have the Lethal 5+ and Saturate weapon rules.\\n **Saturate:** The defender cannot retain Cover saves."
    }
  ],
  "repeatable": [
    "WARRIOR"
  ],
  "size": 9
}
`;export{e as default};